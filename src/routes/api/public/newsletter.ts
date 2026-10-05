import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  renderArticleNewsletterHtml,
  sendEmailViaResend,
  type ArticleForNewsletter,
} from "@/lib/newsletterMailer";
import {
  d1SubscribeNewsletter,
  d1UnsubscribeNewsletter,
  d1GetNewsletterCount,
  d1GetNewsletterSubscribers,
} from "@/lib/d1";


/**
 * Safely get a Supabase client without throwing if SUPABASE_SERVICE_ROLE_KEY is absent
 */
async function getSafeSupabaseClient() {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.SUPABASE_URL) {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      return supabaseAdmin;
    } catch (e) {
      console.warn("[Newsletter] Admin client not available, using standard client:", e);
    }
  }
  const { supabase } = await import("@/integrations/supabase/client");
  return supabase;
}

const subscribeSchema = z.object({
  action: z.literal("subscribe").optional().default("subscribe"),
  email: z.string().trim().email().max(255),
  target_notification: z.string().optional(),
});

const broadcastSchema = z.object({
  action: z.literal("broadcast"),
  api_key: z.string().optional(),
  from_email: z.string().optional(),
  subscribers: z.array(z.string()).optional(),
  article: z.object({
    id: z.string().optional(),
    title_bn: z.string().min(1),
    title_en: z.string().nullable().optional(),
    slug: z.string().min(1),
    excerpt_bn: z.string().nullable().optional(),
    excerpt_en: z.string().nullable().optional(),
    cover_image_url: z.string().nullable().optional(),
    authorName: z.string().nullable().optional(),
    tags: z.array(z.string()).nullable().optional(),
  }),
});

const testSchema = z.object({
  action: z.literal("test"),
  api_key: z.string().optional(),
  from_email: z.string().optional(),
  target_email: z.string().trim().email(),
  article: z.object({
    id: z.string().optional(),
    title_bn: z.string().min(1),
    title_en: z.string().nullable().optional(),
    slug: z.string().min(1),
    excerpt_bn: z.string().nullable().optional(),
    excerpt_en: z.string().nullable().optional(),
    cover_image_url: z.string().nullable().optional(),
    authorName: z.string().nullable().optional(),
    tags: z.array(z.string()).nullable().optional(),
  }),
});

const countSchema = z.object({
  action: z.literal("count"),
});

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export const Route = createFileRoute("/api/public/newsletter")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async ({ request }) => {
        const url = new URL(request.url);
        const unsubscribeEmail = url.searchParams.get("unsubscribe");

        if (unsubscribeEmail) {
          try {
            const cleanEmail = decodeURIComponent(unsubscribeEmail).trim().toLowerCase();

            // 1. Delete from Cloudflare D1 first
            await d1UnsubscribeNewsletter(cleanEmail);

            // 2. Also delete from Supabase
            try {
              const client = await getSafeSupabaseClient();
              await client
                .from("newsletter_subscribers")
                .delete()
                .eq("email", cleanEmail);
            } catch {}

            const html = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>আনসাবস্ক্রিপশন সম্পন্ন হয়েছে - কুরআন অন্বেষা</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f9fafb; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 16px; }
    .card { background: #ffffff; max-width: 480px; width: 100%; border-radius: 12px; padding: 32px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); text-align: center; border: 1px solid #e5e7eb; }
    .icon { font-size: 40px; margin-bottom: 12px; }
    h1 { color: #064e3b; font-size: 22px; margin: 0 0 10px 0; }
    p { color: #4b5563; font-size: 14px; line-height: 1.6; margin: 0 0 20px 0; }
    .badge { display: inline-block; background: #f3f4f6; color: #374151; font-size: 13px; font-weight: 600; padding: 4px 12px; border-radius: 6px; margin-bottom: 20px; }
    a.btn { display: inline-block; background: #059669; color: #fff; text-decoration: none; padding: 10px 24px; border-radius: 6px; font-weight: 600; font-size: 14px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">✅</div>
    <h1>সফলভাবে আনসাবস্ক্রাইব করা হয়েছে</h1>
    <div class="badge">${cleanEmail}</div>
    <p>আপনার ইমেইলটি আমাদের নিউজলেটার তালিকা থেকে অপসারণ করা হয়েছে। ভবিষ্যতে আপনি আর স্বয়ংক্রিয় নোটিফিকেশন ইমেইল পাবেন না।</p>
    <a href="https://wooniche.com" class="btn">কুরআন অন্বেষায় ফিরে যান</a>
  </div>
</body>
</html>`;

            return new Response(html, {
              status: 200,
              headers: { "Content-Type": "text/html; charset=utf-8" },
            });
          } catch (err: any) {
            return Response.json({ ok: false, error: err.message }, { status: 500, headers: CORS_HEADERS });
          }
        }

        return Response.json({ ok: true, status: "newsletter_api_active" }, { headers: CORS_HEADERS });
      },

      POST: async ({ request }) => {
        try {
          const body = await request.json().catch(() => ({}));
          const action = body?.action || "subscribe";

          // Sub-case 1: Subscriber count (D1-First)
          if (action === "count") {
            const d1Count = await d1GetNewsletterCount();
            if (typeof d1Count === "number") {
              return Response.json({ ok: true, count: d1Count }, { headers: CORS_HEADERS });
            }

            const client = await getSafeSupabaseClient();
            const { count, error } = await client
              .from("newsletter_subscribers")
              .select("*", { count: "exact", head: true });
            if (error) {
              return Response.json({ ok: true, count: 0 }, { headers: CORS_HEADERS });
            }
            return Response.json({ ok: true, count: count ?? 0 }, { headers: CORS_HEADERS });
          }

          // Sub-case 2: Subscribe (D1-First)
          if (action === "subscribe") {
            const parsed = subscribeSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json({ ok: false, error: "invalid_email" }, { status: 400, headers: CORS_HEADERS });
            }

            const cleanEmail = parsed.data.email.trim().toLowerCase();

            // 1. Cloudflare D1 First (Instant Edge insert, 0-2ms)
            await d1SubscribeNewsletter(cleanEmail);

            // 2. Sync to Supabase in parallel/fallback
            try {
              const client = await getSafeSupabaseClient();
              try {
                const { data: rpcRes, error: rpcErr } = await (client.rpc as any)("subscribe_newsletter", {
                  p_email: cleanEmail,
                });
                if (!rpcErr && rpcRes?.success) {
                  return Response.json({ ok: true, subscribed: true, email: cleanEmail }, { headers: CORS_HEADERS });
                }
              } catch {}

              await client
                .from("newsletter_subscribers")
                .upsert({ email: cleanEmail }, { onConflict: "email" });
            } catch (sbErr) {
              console.warn("[Newsletter] Supabase sync fallback notice:", sbErr);
            }

            return Response.json({ ok: true, subscribed: true, email: cleanEmail }, { headers: CORS_HEADERS });
          }

          // Sub-case 3: Broadcast Article to Subscribers
          if (action === "broadcast") {
            const parsed = broadcastSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json(
                { ok: false, error: "invalid_article_payload", details: parsed.error.issues },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const { article, api_key, from_email, subscribers } = parsed.data;
            let apiKey = (api_key || "").trim() || (process.env.RESEND_API_KEY || "").trim();
            let fromEmail = (from_email || "").trim();
            let adminNotifyEmail = "";

            const client = await getSafeSupabaseClient();

            // If apiKey not provided in body, load from site_settings (D1 First)
            if (!apiKey) {
              try {
                const { d1GetSiteSettings } = await import("@/lib/d1");
                const d1Settings = await d1GetSiteSettings(["newsletter_settings"]);
                const settingsVal = (d1Settings["newsletter_settings"] ?? {}) as Record<string, any>;
                apiKey = (settingsVal.resend_api_key ? String(settingsVal.resend_api_key).trim() : "") || (process.env.RESEND_API_KEY || "").trim();
                if (!fromEmail) {
                  fromEmail = settingsVal.from_email || "Quran Explore <onboarding@resend.dev>";
                }
                adminNotifyEmail = String(settingsVal.to_email || "newslater+notabene.inc@gmail.com").trim().toLowerCase();
              } catch {}

              if (!apiKey) {
                try {
                  const { data: settingsData } = await client
                    .from("site_settings")
                    .select("key, value")
                    .eq("key", "newsletter_settings")
                    .maybeSingle();

                  const settingsVal = (settingsData?.value ?? {}) as Record<string, any>;
                  apiKey = (settingsVal.resend_api_key ? String(settingsVal.resend_api_key).trim() : "") || (process.env.RESEND_API_KEY || "").trim();
                  if (!fromEmail) {
                    fromEmail = settingsVal.from_email || "Quran Explore <onboarding@resend.dev>";
                  }
                  adminNotifyEmail = String(settingsVal.to_email || "newslater+notabene.inc@gmail.com").trim().toLowerCase();
                } catch {}
              }
            }

            if (!apiKey) {
              return Response.json(
                {
                  ok: false,
                  error: "missing_api_key",
                  message: "Resend API Key কনফিগার করা নেই। অনুগ্রহ করে অ্যাডমিন সেটিংস থেকে Resend API Key যুক্ত করুন।",
                },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            if (!fromEmail) {
              fromEmail = "Quran Explore <onboarding@resend.dev>";
            }

            // Gather recipient email list
            const emailSet = new Set<string>();

            if (Array.isArray(subscribers) && subscribers.length > 0) {
              subscribers.forEach((em) => {
                if (em && em.includes("@")) emailSet.add(em.trim().toLowerCase());
              });
            } else {
              // 1. D1 First (0-2ms latency)
              const d1Subscribers = await d1GetNewsletterSubscribers();
              if (d1Subscribers.length > 0) {
                d1Subscribers.forEach((em) => {
                  if (em && em.includes("@")) emailSet.add(em.trim().toLowerCase());
                });
              } else {
                // 2. Supabase Fallback
                const { data: dbSubscribers } = await client
                  .from("newsletter_subscribers")
                  .select("email");

                (dbSubscribers || []).forEach((s: any) => {
                  if (s.email && s.email.includes("@")) {
                    emailSet.add(s.email.trim().toLowerCase());
                  }
                });
              }
            }

            if (adminNotifyEmail && adminNotifyEmail.includes("@")) {
              emailSet.add(adminNotifyEmail);
            }

            const recipientList = Array.from(emailSet);

            if (recipientList.length === 0) {
              return Response.json(
                { ok: true, sentCount: 0, totalSubscribers: 0, message: "কোনো সক্রিয় গ্রাহক পাওয়া যায়নি" },
                { headers: CORS_HEADERS }
              );
            }

            // Dispatch emails
            const subject = `[কুরআন অন্বেষা] নতুন প্রবন্ধ: ${article.title_bn}`;
            let sentCount = 0;
            const chunkSize = 50;

            for (let i = 0; i < recipientList.length; i += chunkSize) {
              const chunk = recipientList.slice(i, i + chunkSize);
              const html = renderArticleNewsletterHtml(article as ArticleForNewsletter);

              const result = await sendEmailViaResend({
                apiKey,
                from: fromEmail,
                to: chunk,
                subject,
                html,
              });

              if (result.success) {
                sentCount += chunk.length;
              } else {
                console.error("[Newsletter API] Broadcast chunk error:", result.error);
                if (sentCount === 0 && chunk.length === recipientList.length) {
                  return Response.json(
                    { ok: false, error: result.error, totalSubscribers: recipientList.length, sentCount: 0 },
                    { status: 500, headers: CORS_HEADERS }
                  );
                }
              }
            }

            return Response.json(
              {
                ok: true,
                sentCount,
                totalSubscribers: recipientList.length,
                title: article.title_bn,
              },
              { headers: CORS_HEADERS }
            );
          }

          // Sub-case 4: Test email
          if (action === "test") {
            const parsed = testSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json(
                { ok: false, error: "invalid_test_payload", details: parsed.error.issues },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const { article, target_email, api_key, from_email } = parsed.data;
            let apiKey = (api_key || "").trim() || (process.env.RESEND_API_KEY || "").trim();
            let fromEmail = (from_email || "").trim();

            if (!apiKey) {
              const client = await getSafeSupabaseClient();
              const { data: settingsData } = await client
                .from("site_settings")
                .select("key, value")
                .eq("key", "newsletter_settings")
                .maybeSingle();

              const settingsVal = (settingsData?.value ?? {}) as Record<string, any>;
              apiKey = (settingsVal.resend_api_key ? String(settingsVal.resend_api_key).trim() : "") || (process.env.RESEND_API_KEY || "").trim();
              if (!fromEmail) {
                fromEmail = settingsVal.from_email || "Quran Explore <onboarding@resend.dev>";
              }
            }

            if (!apiKey) {
              return Response.json(
                {
                  ok: false,
                  error: "missing_api_key",
                  message: "Resend API Key কনফিগার করা নেই। অনুগ্রহ করে অ্যাডমিন সেটিংস থেকে Resend API Key যুক্ত করুন।",
                },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            if (!fromEmail) {
              fromEmail = "Quran Explore <onboarding@resend.dev>";
            }

            const subject = `[টেস্ট নোটিফিকেশন] ${article.title_bn}`;
            const html = renderArticleNewsletterHtml(article as ArticleForNewsletter, target_email);

            const result = await sendEmailViaResend({
              apiKey,
              from: fromEmail,
              to: target_email,
              subject,
              html,
            });

            if (!result.success) {
              return Response.json({ ok: false, error: result.error }, { status: 500, headers: CORS_HEADERS });
            }

            return Response.json({ ok: true, sentTo: target_email }, { headers: CORS_HEADERS });
          }

          return Response.json({ ok: false, error: `unknown_action: ${action}` }, { status: 400, headers: CORS_HEADERS });
        } catch (err: any) {
          console.error("[Newsletter API Error]:", err);
          return Response.json({ ok: false, error: err?.message || String(err) }, { status: 500, headers: CORS_HEADERS });
        }
      },
    },
  },
});

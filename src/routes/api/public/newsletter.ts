import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import type { ArticleForNewsletter } from "@/lib/newsletterMailer";
import {
  renderArticleNewsletterHtml,
  renderArticleNewsletterText,
} from "@/lib/newsletterMailer";
import {
  notifySubscribersOfNewArticle,
  resolveNoReplySender,
  sendPlatformEmail,
  sendSubscriberWelcomeEmail,
  setEmailSender,
} from "@/lib/emailSender";
import {
  d1SubscribeNewsletter,
  d1UnsubscribeNewsletter,
  d1GetNewsletterCount,
  d1GetSiteSettings,
  setD1Database,
} from "@/lib/d1";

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
        const reqAny = request as any;
        const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
        if (cfEnv?.DB) setD1Database(cfEnv.DB);
        if (cfEnv?.EMAIL) setEmailSender(cfEnv.EMAIL);

        const url = new URL(request.url);
        const unsubscribeEmail = url.searchParams.get("unsubscribe");

        if (unsubscribeEmail) {
          try {
            const cleanEmail = decodeURIComponent(unsubscribeEmail).trim().toLowerCase();
            await d1UnsubscribeNewsletter(cleanEmail);

            const html = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>আনসাবস্ক্রিপশন সম্পন্ন হয়েছে - কুরআন অন্বেষা</title>
  <style>
    @font-face { font-family: 'Bornomala'; src: url('/fonts/Bornomala-Regular.woff2') format('woff2'); font-weight: 100 500; font-display: swap; unicode-range: U+0951-0952, U+0964-0965, U+0980-09FE, U+200C-200D, U+20B9, U+25CC; }
    @font-face { font-family: 'Bornomala'; src: url('/fonts/Bornomala-Bold.woff2') format('woff2'); font-weight: 600 900; font-display: swap; unicode-range: U+0951-0952, U+0964-0965, U+0980-09FE, U+200C-200D, U+20B9, U+25CC; }
    body { font-family: 'Bornomala', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f9fafb; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 16px; }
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
    <a href="https://www.quraan.bd" class="btn">কুরআন অন্বেষায় ফিরে যান</a>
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
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          if (cfEnv?.DB) setD1Database(cfEnv.DB);
          if (cfEnv?.EMAIL) setEmailSender(cfEnv.EMAIL);

          // RFC 8058 One-Click Unsubscribe POST handler
          const unsubscribeQuery = new URL(request.url).searchParams.get("unsubscribe");
          if (unsubscribeQuery) {
            const cleanEmail = decodeURIComponent(unsubscribeQuery).trim().toLowerCase();
            await d1UnsubscribeNewsletter(cleanEmail);
            return Response.json(
              { ok: true, unsubscribed: true, email: cleanEmail },
              { headers: CORS_HEADERS }
            );
          }

          const body = await request.json().catch(() => ({}));
          const action = body?.action || "subscribe";

          // Sub-case 1: Subscriber count (D1)
          if (action === "count") {
            const d1Count = await d1GetNewsletterCount();
            return Response.json({ ok: true, count: d1Count ?? 0 }, { headers: CORS_HEADERS });
          }

          // Sub-case 2: Subscribe (D1) + send confirmation welcome email from no-reply@quraan.bd
          if (action === "subscribe") {
            const parsed = subscribeSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json({ ok: false, error: "invalid_email" }, { status: 400, headers: CORS_HEADERS });
            }

            const cleanEmail = parsed.data.email.trim().toLowerCase();
            const subRes = await d1SubscribeNewsletter(cleanEmail);

            let welcomeSent = false;
            let welcomeProvider: string = "none";
            if (!subRes.alreadySubscribed) {
              const welcomeRes = await sendSubscriberWelcomeEmail({
                email: cleanEmail,
                env: cfEnv,
              });
              welcomeSent = welcomeRes.sent;
              welcomeProvider = welcomeRes.provider;
            }

            return Response.json(
              {
                ok: true,
                subscribed: true,
                alreadySubscribed: subRes.alreadySubscribed,
                email: cleanEmail,
                welcomeSent,
                welcomeProvider,
              },
              { headers: CORS_HEADERS }
            );
          }

          // Sub-case 3: Broadcast Article to Subscribers via Cloudflare Email Service (no-reply@quraan.bd)
          if (action === "broadcast") {
            const parsed = broadcastSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json(
                { ok: false, error: "invalid_article_payload", details: parsed.error.issues },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const { article, api_key, from_email, subscribers } = parsed.data;
            const dispatch = await notifySubscribersOfNewArticle({
              article: article as ArticleForNewsletter,
              ...(subscribers ? { recipients: subscribers } : {}),
              ...(api_key ? { apiKey: api_key } : {}),
              ...(from_email ? { configuredFrom: from_email } : {}),
              includeAdminCopy: true,
              respectAutoSend: false,
              env: cfEnv,
            });

            if (dispatch.totalSubscribers > 0 && dispatch.sentCount === 0) {
              return Response.json(
                {
                  ok: false,
                  error: dispatch.errors?.[0] || "Failed to dispatch emails",
                  totalSubscribers: dispatch.totalSubscribers,
                  sentCount: 0,
                  provider: dispatch.provider,
                },
                { status: 500, headers: CORS_HEADERS }
              );
            }

            return Response.json(
              {
                ok: true,
                sentCount: dispatch.sentCount,
                totalSubscribers: dispatch.totalSubscribers,
                provider: dispatch.provider,
                from: dispatch.from,
                title: article.title_bn,
              },
              { headers: CORS_HEADERS }
            );
          }

          // Sub-case 4: Test email via Cloudflare Email Service (no-reply@quraan.bd primary, Resend fallback)
          if (action === "test") {
            const parsed = testSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json(
                { ok: false, error: "invalid_test_payload", details: parsed.error.issues },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const { article, target_email, api_key, from_email } = parsed.data;
            let resendKey =
              (api_key || "").trim() ||
              String((cfEnv as Record<string, any> | undefined)?.["RESEND_API_KEY"] || "").trim() ||
              (process.env?.["RESEND_API_KEY"] || "").trim();
            let configuredFrom = (from_email || "").trim();

            try {
              const d1Settings = await d1GetSiteSettings(["newsletter_settings"]);
              const settingsVal = (d1Settings["newsletter_settings"] ?? {}) as Record<string, any>;
              if (!resendKey) {
                resendKey =
                  (settingsVal["resend_api_key"] ? String(settingsVal["resend_api_key"]).trim() : "") ||
                  String((cfEnv as Record<string, any> | undefined)?.["RESEND_API_KEY"] || "").trim() ||
                  (process.env?.["RESEND_API_KEY"] || "").trim();
              }
              if (!configuredFrom) {
                configuredFrom = String(settingsVal["from_email"] || "").trim();
              }
            } catch {}

            const sender = resolveNoReplySender(configuredFrom);
            const subject = `[টেস্ট নোটিফিকেশন] ${article.title_bn}`;
            const html = renderArticleNewsletterHtml(article as ArticleForNewsletter, target_email);
            const text = renderArticleNewsletterText(article as ArticleForNewsletter, target_email);

            const result = await sendPlatformEmail({
              to: target_email,
              subject,
              html,
              text,
              fromEmail: sender.email,
              fromName: sender.name,
              replyTo: { email: "contact@quraan.bd", name: sender.name },
              headers: {
                "List-Unsubscribe": `<https://www.quraan.bd/api/public/newsletter?unsubscribe=${encodeURIComponent(target_email)}>`,
                "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
                "X-Origin-Site": "https://www.quraan.bd",
              },
              env: cfEnv,
              resendApiKey: resendKey,
              ...(configuredFrom ? { resendFrom: configuredFrom } : {}),
            });

            if (!result.sent) {
              return Response.json(
                { ok: false, error: result.error || "Failed to send test email", provider: result.provider },
                { status: 500, headers: CORS_HEADERS }
              );
            }

            return Response.json(
              { ok: true, sentTo: target_email, provider: result.provider, from: sender.email },
              { headers: CORS_HEADERS }
            );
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

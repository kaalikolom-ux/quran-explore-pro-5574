import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { d1GetSiteSettings, d1SaveSiteSetting, d1Execute, d1QueryOne } from "@/lib/d1";
import { generateRandomToken } from "@/lib/edgeCrypto";
import { isSuperAdminEmail } from "@/lib/auth";

const bodySchema = z.object({
  action: z.enum(["send", "verify"]),
  email: z.string().trim().email().max(255),
  code: z.string().trim().max(10).optional(),
  resetMfa: z.boolean().optional().default(false),
});

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

// In-memory rate limiting map for edge resilience
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export const Route = createFileRoute("/api/public/auth-otp")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const email = (url.searchParams.get("email") || "").toLowerCase().trim();
          const action = url.searchParams.get("action") || "check-reset";
          if (!email) {
            return Response.json({ ok: false, error: "email_required" }, { status: 400, headers: CORS_HEADERS });
          }

          const resetKey = `2fa_device_reset:${email}`;
          if (action === "clear-reset") {
            await d1Execute("DELETE FROM site_settings WHERE key = ?", [resetKey]);
            return Response.json({ ok: true, cleared: true }, { headers: CORS_HEADERS });
          }

          const settings = await d1GetSiteSettings([resetKey]);
          const resetData = settings[resetKey];
          const isReset = Boolean(resetData && resetData.resetAt);

          return Response.json(
            { ok: true, isReset, resetAt: resetData?.resetAt || null },
            { headers: CORS_HEADERS }
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Internal error" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const json = await request.json().catch(() => ({}));
          const parsed = bodySchema.safeParse(json);
          if (!parsed.success) {
            return Response.json(
              { ok: false, error: "invalid_input", details: parsed.error.issues },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          const { action, email, code, resetMfa } = parsed.data;
          const cleanEmail = email.toLowerCase().trim();
          const ip = request.headers.get("cf-connecting-ip") || "unknown";

          // 1. ACTION: SEND EMAIL OTP
          if (action === "send") {
            // Rate limit: max 4 requests per 10 minutes per IP/email
            const rateKey = `${ip}:${cleanEmail}`;
            const now = Date.now();
            const currentLimit = rateLimitMap.get(rateKey);

            if (currentLimit && currentLimit.resetAt > now) {
              if (currentLimit.count >= 4) {
                return Response.json(
                  {
                    ok: false,
                    error: "rate_limit_exceeded",
                    message: "অল্প সময়ে অনেক বেশি কোড অনুরোধ করা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।",
                  },
                  { status: 429, headers: CORS_HEADERS }
                );
              }
              currentLimit.count++;
            } else {
              rateLimitMap.set(rateKey, { count: 1, resetAt: now + 10 * 60 * 1000 });
            }

            // Generate cryptographically secure 6-digit numeric OTP
            const array = new Uint32Array(1);
            crypto.getRandomValues(array);
            const generatedOtp = String(100000 + (array[0] % 900000));
            const expiresAt = now + 10 * 60 * 1000; // 10 minutes validity

            // Store in Cloudflare D1
            const otpStorageKey = `2fa_backup_otp:${cleanEmail}`;
            await d1SaveSiteSetting(otpStorageKey, {
              code: generatedOtp,
              expiresAt,
              attempts: 0,
            });

            // Retrieve Resend configuration
            const settings = await d1GetSiteSettings(["newsletter_settings"]);
            const newsletterConfig = settings["newsletter_settings"] || {};
            const apiKey =
              (newsletterConfig.resend_api_key ? String(newsletterConfig.resend_api_key).trim() : "") ||
              (process.env.RESEND_API_KEY || "").trim();

            if (!apiKey) {
              return Response.json(
                {
                  ok: false,
                  error: "missing_mailer_config",
                  message: "ইমেইল সার্ভিস কনফিগার করা নেই। অনুগ্রহ করে অ্যাডমিন সেটিংস থেকে Resend API Key যুক্ত করুন।",
                },
                { status: 500, headers: CORS_HEADERS }
              );
            }

            const fromEmail = newsletterConfig.from_email || "Quran Explore Security <onboarding@resend.dev>";
            const subject = `[কুরআন অন্বেষা] আপনার জরুরি ২-ফ্যাক্টর ব্যাকআপ কোড: ${generatedOtp}`;

            const html = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f9fafb; margin: 0; padding: 24px; color: #1f2937; }
    .card { max-width: 500px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 32px; border: 1px solid #e5e7eb; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
    .header { text-align: center; border-bottom: 1px solid #f3f4f6; padding-bottom: 20px; margin-bottom: 24px; }
    .logo { font-size: 28px; }
    .title { font-size: 20px; font-weight: 700; color: #064e3b; margin: 8px 0 0 0; }
    .code-box { background: #f0fdf4; border: 2px dashed #16a34a; border-radius: 12px; padding: 20px; text-align: center; margin: 24px 0; }
    .code { font-family: monospace; font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #166534; }
    .notice { font-size: 13px; color: #4b5563; line-height: 1.6; margin: 0 0 16px 0; }
    .warning { font-size: 12px; color: #dc2626; background: #fef2f2; border: 1px solid #fee2e2; border-radius: 8px; padding: 12px; margin-top: 20px; line-height: 1.5; }
    .footer { text-align: center; font-size: 11px; color: #9ca3af; margin-top: 28px; border-top: 1px solid #f3f4f6; padding-top: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="logo">🛡️</div>
      <h1 class="title">জরুরি ২-ফ্যাক্টর ব্যাকআপ ভেরিফিকেশন</h1>
    </div>
    
    <p class="notice">
      আপনার <strong>কুরআন অন্বেষা (Quran Explore)</strong> সুপার অ্যাডমিন অ্যাকাউন্টে প্রবেশের জন্য জরুরি ব্যাকআপ ওটিপি কোড নিচে দেওয়া হলো:
    </p>

    <div class="code-box">
      <div class="code">${generatedOtp}</div>
    </div>

    <p class="notice" style="text-align: center; font-weight: 600; color: #047857;">
      ⏱️ এই কোডটি আগামী ১০ মিনিটের জন্য কার্যকর থাকবে।
    </p>

    <div class="warning">
      ⚠️ <strong>সতর্কতা:</strong> আপনার মোবাইল হারিয়ে গেলে বা অথেনটিকেশন অ্যাপ না থাকলে এই কোডটি ব্যবহার করে প্রবেশ করতে পারবেন। আপনি এই অনুরোধ না করে থাকলে অবিলম্বে আপনার পাসওয়ার্ড পরিবর্তন করুন।
    </div>

    <div class="footer">
      কুরআন অন্বেষা (Quran Explore Pro) • সুরক্ষিত স্বয়ংক্রিয় ২FA নিরাপত্তা বার্তা
    </div>
  </div>
</body>
</html>`;

            const { sendEmailViaResend } = await import("@/lib/newsletterMailer");
            const emailResult = await sendEmailViaResend({
              apiKey,
              from: fromEmail,
              to: cleanEmail,
              subject,
              html,
            });

            if (!emailResult.success) {
              console.error("[2FA Email OTP] Send error:", emailResult.error);
              return Response.json(
                { ok: false, error: "email_send_failed", details: emailResult.error },
                { status: 500, headers: CORS_HEADERS }
              );
            }

            return Response.json(
              {
                ok: true,
                message: "আপনার ইমেইলে ৬ সংখ্যার জরুরি ব্যাকআপ কোড পাঠানো হয়েছে।",
                expiresInSeconds: 600,
              },
              { headers: CORS_HEADERS }
            );
          }

          // 2. ACTION: VERIFY EMAIL OTP
          if (action === "verify") {
            if (!code || code.trim().length !== 6) {
              return Response.json(
                { ok: false, error: "invalid_code_format", message: "৬ সংখ্যার সঠিক ওটিপি কোড লিখুন।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const otpStorageKey = `2fa_backup_otp:${cleanEmail}`;
            const settings = await d1GetSiteSettings([otpStorageKey]);
            const storedOtp = settings[otpStorageKey];

            if (!storedOtp || !storedOtp.code) {
              return Response.json(
                { ok: false, error: "no_otp_found", message: "কোনো সক্রিয় ওটিপি কোড পাওয়া যায়নি। অনুগ্রহ করে নতুন কোড পাঠান।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const now = Date.now();
            if (storedOtp.expiresAt < now) {
              return Response.json(
                { ok: false, error: "otp_expired", message: "ওটিপি কোডটির মেয়াদ শেষ হয়ে গেছে। অনুগ্রহ করে নতুন কোড পাঠান।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            if ((storedOtp.attempts || 0) >= 5) {
              return Response.json(
                { ok: false, error: "max_attempts_exceeded", message: "সর্বোচ্চ চেষ্টার সীমা অতিক্রম হয়েছে। অনুগ্রহ করে নতুন কোড পাঠান।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            if (storedOtp.code.trim() !== code.trim()) {
              // Increment failed attempt count
              await d1SaveSiteSetting(otpStorageKey, {
                ...storedOtp,
                attempts: (storedOtp.attempts || 0) + 1,
              });
              return Response.json(
                { ok: false, error: "code_mismatch", message: "ভুল ওটিপি কোড! অনুগ্রহ করে আপনার ইমেইল চেক করে পুনরায় চেষ্টা করুন।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            // SUCCESS! Invalidate OTP immediately so it cannot be reused
            await d1Execute("DELETE FROM site_settings WHERE key = ?", [otpStorageKey]);

            if (resetMfa) {
              const resetKey = `2fa_device_reset:${cleanEmail}`;
              await d1SaveSiteSetting(resetKey, {
                resetAt: Date.now(),
                byEmail: cleanEmail,
              });
              // Also disable TOTP in users table if requested
              await d1Execute("UPDATE users SET totp_enabled = 0, totp_secret = NULL WHERE email = ?", [cleanEmail]);
            }

            // Create 30-day edge session
            const sessionToken = generateRandomToken(32);
            const sessionId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken(16);
            let user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [cleanEmail]);
            const isSuperAdmin = isSuperAdminEmail(cleanEmail);
            if (!user && isSuperAdmin) {
              user = { id: "admin_01", email: cleanEmail, name: "Alam M.", role: "admin", isAdmin: true };
            }

            if (user) {
              try {
                await d1Execute(
                  `INSERT INTO sessions (id, user_id, token, expires_at, created_at)
                   VALUES (?, ?, ?, datetime('now', '+30 days'), datetime('now'))`,
                  [sessionId, user.id, sessionToken]
                );
              } catch {}
            }

            return Response.json(
              {
                ok: true,
                verified: true,
                resetMfaRequested: Boolean(resetMfa),
                session: user
                  ? {
                      token: sessionToken,
                      access_token: sessionToken,
                      user: {
                        id: user.id,
                        email: user.email,
                        name: user.name || "Alam M.",
                        role: isSuperAdmin ? "admin" : user.role || "user",
                        isAdmin: isSuperAdmin || user.role === "admin",
                        totp_enabled: Boolean(user.totp_enabled),
                      },
                    }
                  : null,
                message: resetMfa
                  ? "২-ফ্যাক্টর ব্যাকআপ ওটিপি যাচাই হয়েছে এবং ডিভাইস রিসেট সক্রিয় করা হয়েছে।"
                  : "২-ফ্যাক্টর ব্যাকআপ ওটিপি সফলভাবে যাচাই হয়েছে।",
              },
              {
                headers: {
                  ...CORS_HEADERS,
                  "Set-Cookie": `quran_anwesha_token=${sessionToken}; Path=/; Max-Age=${3600 * 24 * 30}; SameSite=Lax; Secure`,
                },
              }
            );
          }

          return Response.json({ ok: false, error: "unknown_action" }, { status: 400, headers: CORS_HEADERS });
        } catch (err: any) {
          console.error("[Auth OTP API Error]:", err);
          return Response.json(
            { ok: false, error: err?.message || "Internal server error" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});

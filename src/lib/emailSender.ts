import { d1GetSiteSettings } from "@/lib/d1";
import { sendEmailViaResend } from "@/lib/newsletterMailer";

export interface EmailAddressInput {
  email: string;
  name: string;
}

export interface EmailMessagePayload {
  to: string | EmailAddressInput | (string | EmailAddressInput)[];
  from: string | EmailAddressInput;
  subject: string;
  html?: string;
  text?: string;
  replyTo?: string | EmailAddressInput;
  headers?: Record<string, string>;
}

export interface SendEmailBinding {
  send(message: EmailMessagePayload): Promise<{ messageId?: string }>;
}

export const DEFAULT_CONTACT_RECEIVER = "contact@quraan.bd";
export const DEFAULT_CONTACT_DELIVERY_GMAIL = "www.quraan.bd@gmail.com";

let _emailBinding: SendEmailBinding | null = null;

/**
 * Cache the Cloudflare `EMAIL` send_email binding at module/global scope.
 */
export function setEmailSender(email: SendEmailBinding | null) {
  if (email && typeof email.send === "function") {
    _emailBinding = email;
    (globalThis as Record<string, unknown>)["__CF_EMAIL__"] = email;
  }
}

/**
 * Resolve the Cloudflare `EMAIL` send_email binding from local cache or runtime globals.
 */
export function getEmailSender(explicitEnv?: unknown): SendEmailBinding | null {
  const envObj = explicitEnv as Record<string, unknown> | undefined;
  const direct = envObj?.["EMAIL"] as SendEmailBinding | undefined;
  if (direct && typeof direct.send === "function") {
    setEmailSender(direct);
    return direct;
  }
  if (_emailBinding && typeof _emailBinding.send === "function") {
    return _emailBinding;
  }
  if (typeof globalThis !== "undefined") {
    const g = globalThis as Record<string, any>;
    const candidates = [
      g["__env__"]?.["EMAIL"],
      g["__CF_EMAIL__"],
      g["EMAIL"],
      g["env"]?.["EMAIL"],
    ];
    for (const candidate of candidates) {
      if (candidate && typeof candidate.send === "function") {
        _emailBinding = candidate as SendEmailBinding;
        return _emailBinding;
      }
    }
  }
  return null;
}

function escapeHtml(text: string): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return String(value || "")
    .replace(/[\r\n]+/g, " ")
    .trim();
}

export interface ContactNotificationInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
  env?: unknown;
  d1Settings?: Record<string, any>;
}

export interface ContactNotificationResult {
  sent: boolean;
  provider: "cloudflare" | "resend" | "none";
  to: string;
  from: string;
  messageId?: string;
  error?: string;
}

/**
 * Deliver website contact form submissions through Cloudflare Email Service (`contact@quraan.bd`)
 * to the configured verified destination Gmail (`www.quraan.bd@gmail.com`).
 */
export async function sendContactNotificationEmail(
  input: ContactNotificationInput,
): Promise<ContactNotificationResult> {
  const settings: Record<string, any> =
    input.d1Settings ??
    (await d1GetSiteSettings(["contact", "newsletter_settings"]).catch(
      () => ({}) as Record<string, any>,
    ));
  const contactCfg = (settings["contact"] ?? {}) as Record<string, any>;
  const newsletterCfg = (settings["newsletter_settings"] ?? {}) as Record<string, any>;

  const rawTo = String(contactCfg["to_email"] ?? "").trim();
  const toEmail =
    !rawTo || rawTo.toLowerCase() === "contact+notabene.inc@gmail.com"
      ? DEFAULT_CONTACT_DELIVERY_GMAIL
      : rawTo;

  const rawFrom = String(contactCfg["from_email"] ?? "").trim();
  const fromEmail = rawFrom && rawFrom.includes("@") ? rawFrom : DEFAULT_CONTACT_RECEIVER;

  const cleanName = sanitizeHeaderValue(input.name);
  const cleanEmail = sanitizeHeaderValue(input.email);
  const cleanSubject = sanitizeHeaderValue(input.subject || "");
  const cleanMessage = String(input.message || "").trim();

  const subjectLine = `[Quraan.bd Contact] ${cleanSubject || "নতুন যোগাযোগ বার্তা"} — ${cleanName}`;
  const submittedUtc = new Date().toISOString();
  const submittedBst = new Date(Date.now() + 6 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 19)
    .replace("T", " ") + " BST";

  const textBody = [
    "কুরআন অন্বেষা (quraan.bd) — নতুন যোগাযোগ বার্তা",
    "================================================",
    `রিসিভিং ইমেইল: ${fromEmail}`,
    `ডেলিভারি ঠিকানা: ${toEmail}`,
    `প্রেরকের নাম: ${cleanName}`,
    `প্রেরকের ইমেইল: ${cleanEmail}`,
    `বিষয়: ${cleanSubject || "(বিষয় উল্লেখ নেই)"}`,
    `সময়: ${submittedBst} (${submittedUtc})`,
    "",
    "বার্তা:",
    cleanMessage,
    "",
    "------------------------------------------------",
    "উত্তর দিতে সরাসরি Reply বাটনে ক্লিক করুন অথবা অ্যাডমিন প্যানেল দেখুন: https://www.quraan.bd/admin",
  ].join("\n");

  const htmlBody = `<!DOCTYPE html>
<html lang="bn">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:20px;background-color:#f5f0e6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans Bengali',sans-serif;color:#17201c;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #d9cbb3;border-radius:14px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,0.06);">
    <div style="background:#000000;color:#e0ceba;padding:20px 24px;border-bottom:2px solid #d4af37;">
      <div style="font-size:12px;letter-spacing:0.6px;text-transform:uppercase;color:#d4af37;font-weight:700;">QURAAN.BD • কুরআন অন্বেষা</div>
      <h1 style="margin:6px 0 0;font-size:18px;line-height:1.4;color:#ffffff;">ওয়েবসাইট কন্টাক্ট ফর্ম থেকে নতুন বার্তা এসেছে</h1>
    </div>
    <div style="padding:22px 24px;font-size:14px;line-height:1.65;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">
        <tr>
          <td style="padding:7px 0;color:#5a6560;width:140px;vertical-align:top;"><strong>প্রেরকের নাম:</strong></td>
          <td style="padding:7px 0;color:#17201c;">${escapeHtml(cleanName)}</td>
        </tr>
        <tr>
          <td style="padding:7px 0;color:#5a6560;vertical-align:top;"><strong>প্রেরকের ইমেইল:</strong></td>
          <td style="padding:7px 0;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color:#0b4c3f;font-weight:600;text-decoration:none;">${escapeHtml(cleanEmail)}</a></td>
        </tr>
        <tr>
          <td style="padding:7px 0;color:#5a6560;vertical-align:top;"><strong>বিষয়:</strong></td>
          <td style="padding:7px 0;color:#17201c;font-weight:600;">${escapeHtml(cleanSubject || "বিষয় উল্লেখ নেই")}</td>
        </tr>
        <tr>
          <td style="padding:7px 0;color:#5a6560;vertical-align:top;"><strong>রিসিভিং চ্যানেল:</strong></td>
          <td style="padding:7px 0;font-family:monospace;font-size:13px;color:#0b4c3f;">${escapeHtml(fromEmail)} &rarr; ${escapeHtml(toEmail)}</td>
        </tr>
        <tr>
          <td style="padding:7px 0;color:#5a6560;vertical-align:top;"><strong>সময়:</strong></td>
          <td style="padding:7px 0;color:#5a6560;font-size:13px;">${escapeHtml(submittedBst)}</td>
        </tr>
      </table>

      <div style="background:#fbf8f2;border-left:4px solid #0b4c3f;border-radius:8px;padding:16px 18px;white-space:pre-wrap;color:#17201c;font-size:15px;">${escapeHtml(cleanMessage)}</div>

      <div style="margin-top:20px;padding-top:14px;border-top:1px solid #eadfcd;font-size:12px;color:#5a6560;">
        সরাসরি এই বার্তার উত্তর দিতে জিমেইলের <strong>Reply</strong> বাটনে ক্লিক করুন (Reply-To: ${escapeHtml(cleanEmail)}) অথবা
        <a href="https://www.quraan.bd/admin" style="color:#0b4c3f;font-weight:600;">অ্যাডমিন প্যানেল</a> দেখুন।
      </div>
    </div>
  </div>
</body>
</html>`;

  const emailBinding = getEmailSender(input.env);
  if (emailBinding) {
    try {
      const result = await emailBinding.send({
        to: toEmail,
        from: {
          email: fromEmail,
          name: "কুরআন অন্বেষা Contact",
        },
        replyTo: {
          email: cleanEmail,
          name: cleanName,
        },
        subject: subjectLine,
        html: htmlBody,
        text: textBody,
        headers: {
          "X-Contact-Receiver": fromEmail,
          "X-Origin-Site": "https://www.quraan.bd",
        },
      });
      return {
        sent: true,
        provider: "cloudflare",
        to: toEmail,
        from: fromEmail,
        ...(result?.messageId ? { messageId: result.messageId } : {}),
      };
    } catch (err: any) {
      const code = err && typeof err === "object" && "code" in err ? String(err.code) : "";
      const errMsg = `${code ? `${code}: ` : ""}${err?.message || String(err)}`;
      console.error("[ContactEmail] Cloudflare EMAIL.send failed:", errMsg);

      const resendKey =
        String(newsletterCfg["resend_api_key"] ?? "").trim() ||
        (typeof process !== "undefined" ? String(process.env?.["RESEND_API_KEY"] ?? "").trim() : "");
      if (resendKey) {
        const resendFrom =
          String(newsletterCfg["from_email"] ?? "").trim() || "Quran Explore <onboarding@resend.dev>";
        const fallbackRes = await sendEmailViaResend({
          apiKey: resendKey,
          from: resendFrom,
          to: toEmail,
          subject: subjectLine,
          html: htmlBody,
        });
        if (fallbackRes.success) {
          return {
            sent: true,
            provider: "resend",
            to: toEmail,
            from: resendFrom,
            ...(fallbackRes.data?.id ? { messageId: String(fallbackRes.data.id) } : {}),
          };
        }
      }

      return {
        sent: false,
        provider: "cloudflare",
        to: toEmail,
        from: fromEmail,
        error: errMsg,
      };
    }
  }

  // Fallback to Resend if configured and EMAIL binding is unavailable
  const resendKey =
    String(newsletterCfg["resend_api_key"] ?? "").trim() ||
    (typeof process !== "undefined" ? String(process.env?.["RESEND_API_KEY"] ?? "").trim() : "");
  if (resendKey) {
    const resendFrom =
      String(newsletterCfg["from_email"] ?? "").trim() || "Quran Explore <onboarding@resend.dev>";
    const resendRes = await sendEmailViaResend({
      apiKey: resendKey,
      from: resendFrom,
      to: toEmail,
      subject: subjectLine,
      html: htmlBody,
    });
    if (resendRes.success) {
      return {
        sent: true,
        provider: "resend",
        to: toEmail,
        from: resendFrom,
        ...(resendRes.data?.id ? { messageId: String(resendRes.data.id) } : {}),
      };
    }
    return {
      sent: false,
      provider: "resend",
      to: toEmail,
      from: resendFrom,
      ...(resendRes.error ? { error: resendRes.error } : {}),
    };
  }

  return {
    sent: false,
    provider: "none",
    to: toEmail,
    from: fromEmail,
    error: "No EMAIL binding or email provider available in current runtime",
  };
}

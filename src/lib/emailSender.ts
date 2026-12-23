import { d1GetNewsletterSubscribers, d1GetSiteSettings } from "@/lib/d1";
import { SURAH_META_MAP } from "@/lib/surahMeta";
import {
  getUnsubscribeUrl,
  renderArticleNewsletterHtml,
  renderArticleNewsletterText,
  renderVerseTranslationEmail,
  renderWelcomeSubscriberEmail,
  sendEmailViaResend,
  type ArticleForNewsletter,
} from "@/lib/newsletterMailer";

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
export const DEFAULT_NOREPLY_SENDER = "no-reply@quraan.bd";
export const DEFAULT_NOREPLY_NAME = "কুরআন অন্বেষা — Qur'an Explorer";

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

function resolveResendApiKey(
  explicitKey?: string,
  newsletterCfg?: Record<string, any>,
  env?: unknown
): string {
  const fromExplicit = String(explicitKey || "").trim();
  if (fromExplicit) return fromExplicit;
  const fromCfg = String(newsletterCfg?.["resend_api_key"] || "").trim();
  if (fromCfg) return fromCfg;
  const fromBinding = String((env as Record<string, any> | undefined)?.["RESEND_API_KEY"] || "").trim();
  if (fromBinding) return fromBinding;
  if (typeof process !== "undefined") {
    return String(process.env?.["RESEND_API_KEY"] || "").trim();
  }
  return "";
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

      const resendKey = resolveResendApiKey(undefined, newsletterCfg, input.env);
      if (resendKey) {
        const resendFrom =
          String(newsletterCfg["from_email"] ?? "").trim() || `কুরআন অন্বেষা Contact <${fromEmail}>`;
        const fallbackRes = await sendEmailViaResend({
          apiKey: resendKey,
          from: resendFrom,
          to: toEmail,
          subject: subjectLine,
          html: htmlBody,
          text: textBody,
          replyTo: cleanEmail,
          headers: {
            "X-Contact-Receiver": fromEmail,
            "X-Origin-Site": "https://www.quraan.bd",
          },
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
  const resendKey = resolveResendApiKey(undefined, newsletterCfg, input.env);
  if (resendKey) {
    const resendFrom =
      String(newsletterCfg["from_email"] ?? "").trim() || `কুরআন অন্বেষা Contact <${fromEmail}>`;
    const resendRes = await sendEmailViaResend({
      apiKey: resendKey,
      from: resendFrom,
      to: toEmail,
      subject: subjectLine,
      html: htmlBody,
      text: textBody,
      replyTo: cleanEmail,
      headers: {
        "X-Contact-Receiver": fromEmail,
        "X-Origin-Site": "https://www.quraan.bd",
      },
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

function htmlToPlainText(html: string): string {
  return String(html || "")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Parse a configured "Name <email>" sender into a Cloudflare-verified @quraan.bd sender,
 * defaulting to no-reply@quraan.bd when unset or using a third-party domain like @resend.dev.
 */
export function resolveNoReplySender(configuredFrom?: string): EmailAddressInput {
  const raw = String(configuredFrom || "").trim();
  const angleMatch = raw.match(/^(.*?)<([^<>]+)>$/);
  const candidateEmail = (angleMatch?.[2] ?? (raw.includes("@") ? raw : "")).trim().toLowerCase();
  const candidateName = sanitizeHeaderValue(
    (angleMatch?.[1] ?? "").replace(/^["']|["']$/g, "").trim()
  );

  const isVerifiedDomain = candidateEmail.endsWith("@quraan.bd");
  return {
    email: isVerifiedDomain ? candidateEmail : DEFAULT_NOREPLY_SENDER,
    name: candidateName || DEFAULT_NOREPLY_NAME,
  };
}

/**
 * Keep Worker alive during background email dispatches via execution context waitUntil when available.
 */
export function scheduleWaitUntil(ctx: unknown, task: Promise<unknown>): void {
  const safeTask = task.catch((err) => {
    console.warn("[BackgroundEmailTask Error]:", err?.message || err);
  });
  const waitUntilFn = (ctx as any)?.waitUntil;
  if (typeof waitUntilFn === "function") {
    try {
      waitUntilFn.call(ctx, safeTask);
    } catch {
      // Fallback: promise still runs unawaited with catch handler above
    }
  }
}

export interface PlatformEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  fromEmail?: string;
  fromName?: string;
  replyTo?: string | EmailAddressInput;
  headers?: Record<string, string>;
  env?: unknown;
  resendApiKey?: string;
  resendFrom?: string;
}

export interface PlatformEmailResult {
  sent: boolean;
  provider: "cloudflare" | "resend" | "none";
  messageId?: string;
  error?: string;
}

/**
 * Unified outbound platform email sender (Cloudflare Email Service primary, Resend fallback).
 */
export async function sendPlatformEmail(
  opts: PlatformEmailOptions
): Promise<PlatformEmailResult> {
  const cleanTo = sanitizeHeaderValue(opts.to).toLowerCase();
  if (!cleanTo || !cleanTo.includes("@")) {
    return { sent: false, provider: "none", error: "Invalid recipient email" };
  }

  const fromEmail = sanitizeHeaderValue(opts.fromEmail || DEFAULT_NOREPLY_SENDER);
  const fromName = sanitizeHeaderValue(opts.fromName || DEFAULT_NOREPLY_NAME);
  const cleanSubject = sanitizeHeaderValue(opts.subject);
  const plainText = opts.text?.trim() || htmlToPlainText(opts.html);
  const replyToString =
    typeof opts.replyTo === "string"
      ? sanitizeHeaderValue(opts.replyTo)
      : opts.replyTo?.email
        ? opts.replyTo.name
          ? `${sanitizeHeaderValue(opts.replyTo.name)} <${sanitizeHeaderValue(opts.replyTo.email)}>`
          : sanitizeHeaderValue(opts.replyTo.email)
        : "";

  const emailBinding = getEmailSender(opts.env);
  if (emailBinding) {
    try {
      const res = await emailBinding.send({
        to: cleanTo,
        from: { email: fromEmail, name: fromName },
        subject: cleanSubject,
        html: opts.html,
        text: plainText,
        ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
        ...(opts.headers ? { headers: opts.headers } : {}),
      });
      return {
        sent: true,
        provider: "cloudflare",
        ...(res?.messageId ? { messageId: res.messageId } : {}),
      };
    } catch (cfErr: any) {
      const code = cfErr && typeof cfErr === "object" && "code" in cfErr ? String(cfErr.code) : "";
      const errMsg = `${code ? `${code}: ` : ""}${cfErr?.message || String(cfErr)}`;
      console.error("[PlatformEmail] Cloudflare EMAIL.send failed:", cleanTo, errMsg);

      if (opts.resendApiKey) {
        const fb = await sendEmailViaResend({
          apiKey: opts.resendApiKey,
          from: opts.resendFrom || `${fromName} <${fromEmail}>`,
          to: cleanTo,
          subject: cleanSubject,
          html: opts.html,
          text: plainText,
          ...(replyToString ? { replyTo: replyToString } : {}),
          ...(opts.headers ? { headers: opts.headers } : {}),
        });
        if (fb.success) {
          return {
            sent: true,
            provider: "resend",
            ...(fb.data?.id ? { messageId: String(fb.data.id) } : {}),
          };
        }
        if (fb.error) {
          console.error("[PlatformEmail] Resend fallback failed:", cleanTo, fb.error);
          return { sent: false, provider: "resend", error: `${errMsg} | Resend: ${fb.error}` };
        }
      }

      return { sent: false, provider: "cloudflare", error: errMsg };
    }
  }

  if (opts.resendApiKey) {
    const resendRes = await sendEmailViaResend({
      apiKey: opts.resendApiKey,
      from: opts.resendFrom || `${fromName} <${fromEmail}>`,
      to: cleanTo,
      subject: cleanSubject,
      html: opts.html,
      text: plainText,
      ...(replyToString ? { replyTo: replyToString } : {}),
      ...(opts.headers ? { headers: opts.headers } : {}),
    });
    if (resendRes.success) {
      return {
        sent: true,
        provider: "resend",
        ...(resendRes.data?.id ? { messageId: String(resendRes.data.id) } : {}),
      };
    }
    return { sent: false, provider: "resend", ...(resendRes.error ? { error: resendRes.error } : {}) };
  }

  return {
    sent: false,
    provider: "none",
    error: "Cloudflare EMAIL binding unavailable in current runtime",
  };
}

export interface SubscriberDispatchResult {
  skipped?: boolean;
  totalSubscribers: number;
  sentCount: number;
  provider: "cloudflare" | "resend" | "none";
  from: string;
  errors?: string[];
}

async function dispatchToSubscribers(params: {
  recipients?: string[];
  includeAdminCopy?: boolean;
  respectAutoSend?: boolean;
  configuredFrom?: string;
  apiKey?: string;
  env?: unknown;
  buildEmail: (recipientEmail: string) => { subject: string; html: string; text: string };
}): Promise<SubscriberDispatchResult> {
  const settingsMap = await d1GetSiteSettings(["newsletter_settings"]).catch(
    () => ({}) as Record<string, any>
  );
  const newsletterCfg = (settingsMap["newsletter_settings"] ?? {}) as Record<string, any>;

  if (params.respectAutoSend && newsletterCfg["auto_send_on_publish"] === false) {
    return {
      skipped: true,
      totalSubscribers: 0,
      sentCount: 0,
      provider: "none",
      from: DEFAULT_NOREPLY_SENDER,
    };
  }

  const emailSet = new Set<string>();
  if (Array.isArray(params.recipients) && params.recipients.length > 0) {
    for (const r of params.recipients) {
      const clean = String(r || "").trim().toLowerCase();
      if (clean.includes("@")) emailSet.add(clean);
    }
  } else {
    const dbSubscribers = await d1GetNewsletterSubscribers().catch(() => []);
    for (const sub of dbSubscribers) {
      const clean = String(sub || "").trim().toLowerCase();
      if (clean.includes("@")) emailSet.add(clean);
    }
  }

  if (params.includeAdminCopy) {
    const adminCopy = String(newsletterCfg["to_email"] || "").trim().toLowerCase();
    if (adminCopy && adminCopy.includes("@")) {
      emailSet.add(adminCopy);
    }
  }

  const recipientList = Array.from(emailSet);
  const sender = resolveNoReplySender(params.configuredFrom || newsletterCfg["from_email"]);
  const resendKey = resolveResendApiKey(params.apiKey, newsletterCfg, params.env);

  if (recipientList.length === 0) {
    return {
      totalSubscribers: 0,
      sentCount: 0,
      provider: getEmailSender(params.env) ? "cloudflare" : resendKey ? "resend" : "none",
      from: sender.email,
    };
  }

  let sentCount = 0;
  let lastProvider: "cloudflare" | "resend" | "none" = "none";
  const errors: string[] = [];
  const batchSize = 6;

  for (let i = 0; i < recipientList.length; i += batchSize) {
    const batch = recipientList.slice(i, i + batchSize);
    const settled = await Promise.allSettled(
      batch.map(async (recipientEmail) => {
        const rendered = params.buildEmail(recipientEmail);
        const unsubUrl = getUnsubscribeUrl(recipientEmail);
        return sendPlatformEmail({
          to: recipientEmail,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
          fromEmail: sender.email,
          fromName: sender.name,
          replyTo: { email: DEFAULT_CONTACT_RECEIVER, name: sender.name },
          headers: {
            "List-Unsubscribe": `<${unsubUrl}>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
            "X-Origin-Site": "https://www.quraan.bd",
          },
          env: params.env,
          resendApiKey: resendKey,
          ...(String(newsletterCfg["from_email"] || "").trim() ? { resendFrom: String(newsletterCfg["from_email"]).trim() } : {}),
        });
      })
    );

    for (const outcome of settled) {
      if (outcome.status === "fulfilled") {
        if (outcome.value.provider !== "none") lastProvider = outcome.value.provider;
        if (outcome.value.sent) {
          sentCount += 1;
        } else if (outcome.value.error) {
          errors.push(outcome.value.error);
        }
      } else {
        errors.push(String(outcome.reason || "Dispatch error"));
      }
    }
  }

  return {
    totalSubscribers: recipientList.length,
    sentCount,
    provider: lastProvider,
    from: sender.email,
    ...(errors.length > 0 ? { errors: errors.slice(0, 5) } : {}),
  };
}

/**
 * Send instant subscription confirmation email from no-reply@quraan.bd.
 */
export async function sendSubscriberWelcomeEmail(params: {
  email: string;
  env?: unknown;
}): Promise<PlatformEmailResult> {
  const settingsMap = await d1GetSiteSettings(["newsletter_settings"]).catch(
    () => ({}) as Record<string, any>
  );
  const newsletterCfg = (settingsMap["newsletter_settings"] ?? {}) as Record<string, any>;
  const sender = resolveNoReplySender(newsletterCfg["from_email"]);
  const resendKey = resolveResendApiKey(undefined, newsletterCfg, params.env);

  const rendered = renderWelcomeSubscriberEmail(params.email);
  const unsubUrl = getUnsubscribeUrl(params.email);

  return sendPlatformEmail({
    to: params.email,
    subject: rendered.subject,
    html: rendered.html,
    text: rendered.text,
    fromEmail: sender.email,
    fromName: sender.name,
    replyTo: { email: DEFAULT_CONTACT_RECEIVER, name: sender.name },
    headers: {
      "List-Unsubscribe": `<${unsubUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      "X-Origin-Site": "https://www.quraan.bd",
    },
    env: params.env,
    resendApiKey: resendKey,
  });
}

/**
 * Notify all subscribers from no-reply@quraan.bd when a new post is published.
 */
export async function notifySubscribersOfNewArticle(params: {
  article: ArticleForNewsletter;
  recipients?: string[];
  includeAdminCopy?: boolean;
  respectAutoSend?: boolean;
  configuredFrom?: string;
  apiKey?: string;
  env?: unknown;
}): Promise<SubscriberDispatchResult> {
  return dispatchToSubscribers({
    ...(params.recipients ? { recipients: params.recipients } : {}),
    includeAdminCopy: params.includeAdminCopy ?? true,
    respectAutoSend: params.respectAutoSend ?? true,
    ...(params.configuredFrom ? { configuredFrom: params.configuredFrom } : {}),
    ...(params.apiKey ? { apiKey: params.apiKey } : {}),
    env: params.env,
    buildEmail: (recipientEmail) => ({
      subject: `[কুরআন অন্বেষা] নতুন প্রবন্ধ: ${params.article.title_bn}`,
      html: renderArticleNewsletterHtml(params.article, recipientEmail),
      text: renderArticleNewsletterText(params.article, recipientEmail),
    }),
  });
}

/**
 * Notify all subscribers from no-reply@quraan.bd when a Surah Ayah's
 * "কুরআন অন্বেষা / Qur'an Explorer" translation is added or updated.
 */
export async function notifySubscribersOfExplorerTranslation(params: {
  surah: number;
  ayah: number;
  ayahArabic?: string;
  modernBn?: string;
  modernEn?: string;
  isNew?: boolean;
  respectAutoSend?: boolean;
  env?: unknown;
}): Promise<SubscriberDispatchResult> {
  const meta = SURAH_META_MAP[params.surah];
  const surahNameBn = meta?.name_bn || `সূরা ${params.surah}`;
  const surahNameEn = meta?.name_en || `Surah ${params.surah}`;
  const surahNameAr = meta?.name_ar || "";

  let ayahArabic = params.ayahArabic ? String(params.ayahArabic).trim() : "";
  if (!ayahArabic) {
    try {
      const assetsBinding = (params.env as any)?.ASSETS;
      if (assetsBinding && typeof assetsBinding.fetch === "function") {
        const res = await assetsBinding.fetch(
          new Request(`https://www.quraan.bd/data/quran/surahs/init/${params.surah}.json`)
        );
        if (res.ok) {
          const data = (await res.json()) as { ayahs?: Array<{ ayah: number; text_uthmani?: string }> };
          const found = data?.ayahs?.find((a) => Number(a.ayah) === params.ayah);
          if (found?.text_uthmani) {
            ayahArabic = found.text_uthmani;
          }
        }
      }
    } catch {}
  }

  return dispatchToSubscribers({
    includeAdminCopy: true,
    respectAutoSend: params.respectAutoSend ?? true,
    env: params.env,
    buildEmail: (recipientEmail) =>
      renderVerseTranslationEmail({
        surah: params.surah,
        ayah: params.ayah,
        surahNameBn,
        surahNameEn,
        surahNameAr,
        ...(ayahArabic ? { ayahArabic } : {}),
        ...(params.modernBn ? { modernBn: params.modernBn } : {}),
        ...(params.modernEn ? { modernEn: params.modernEn } : {}),
        ...(typeof params.isNew === "boolean" ? { isNew: params.isNew } : {}),
        recipientEmail,
      }),
  });
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { usePrefs } from "@/lib/prefs";
import { useTurnstileConfig } from "@/lib/site";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "যোগাযোগ — কুরআন অন্বেষা | Contact — Quran Explorer" },
      {
        name: "description",
        content:
          "কুরআন অন্বেষা সম্পর্কে প্রশ্ন, অনুবাদ সংশোধনের প্রস্তাব বা মতামত পাঠান — আমরা প্রতিটি বার্তার উত্তর দিই।",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.quraan.bd/contact" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "যোগাযোগ — কুরআন অন্বেষা | Contact — Quran Explorer" },
      {
        property: "og:description",
        content: "প্রশ্ন, পরামর্শ বা অনুবাদ সংশোধনের প্রস্তাব পাঠাতে যোগাযোগ করুন।",
      },
      { property: "og:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:secure_url", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "পবিত্র কুরআন — বুঝে পড়ুন | কুরআন অন্বেষা" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/contact" }
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Invalid email address").max(255),
  subject: z.string().trim().max(200),
  message: z.string().trim().min(1, "Message is required").max(4000),
});

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove?: (id: string) => void;
    };
  }
}

function TurnstileWidget({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (token: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    let isMounted = true;

    const id = "cf-turnstile-script";
    if (!document.getElementById(id)) {
      const s = document.createElement("script");
      s.id = id;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      document.head.appendChild(s);
    }

    const tryRender = () => {
      if (!isMounted || !ref.current || !window.turnstile) return;
      if (widgetIdRef.current) return;

      try {
        ref.current.innerHTML = "";
        const wId = window.turnstile.render(ref.current, {
          sitekey: siteKey,
          theme: "auto",
          callback: (token: string) => {
            if (isMounted) onToken(token);
          },
          "expired-callback": () => {
            if (isMounted) onToken("");
          },
          "error-callback": () => {
            if (isMounted) onToken("");
          },
        });
        widgetIdRef.current = wId;
        if (timer) window.clearInterval(timer);
      } catch (err) {
        console.warn("Turnstile render error:", err);
      }
    };

    if (window.turnstile) {
      tryRender();
    } else {
      timer = window.setInterval(tryRender, 150);
    }

    return () => {
      isMounted = false;
      if (timer) window.clearInterval(timer);
      if (widgetIdRef.current && window.turnstile?.remove) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {}
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, onToken]);

  return (
    <div className="min-h-[70px] my-2 flex items-center justify-start overflow-hidden">
      <div ref={ref} />
    </div>
  );
}

function ContactPage() {
  const { t, lang } = usePrefs();
  const turnstile = useTurnstileConfig();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [token, setToken] = useState("");
  const [sending, setSending] = useState(false);

  const captchaOn = Boolean(turnstile.data?.enabled && turnstile.data.site_key);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? t("error"));
      return;
    }
    if (captchaOn && !token) {
      toast.error(t("captchaRequired"));
      return;
    }
    setSending(true);
    try {
      // D1 Edge API কল
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, token }),
      });

      if (!res.ok) {
        throw new Error(t("contactFailed"));
      }

      toast.success(t("contactSent"));
      setForm({ name: "", email: "", subject: "", message: "" });
      setToken("");
      window.turnstile?.reset();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      {/* হিরো ব্যানার সেকশন */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border">
        <PageHeroBackground alt="যোগাযোগ — কুরআন অন্বেষা" fadeBottom />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5c4d]/25 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:text-[#e0ceba] px-3.5 py-1 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-md mb-2.5 transition-colors">
            <Mail className="size-3.5 text-[#0f5c4d] dark:text-[#e0ceba]" />
            <span>{t("contact")}</span>
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
            {t("contact")}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed font-normal">
            {t("contactIntro")}
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10 space-y-6">
        <div className="card-soft space-y-3 p-6">
          <div className="flex items-center gap-2 text-primary">
            <Mail className="size-5" />
            <span className="text-sm font-semibold">{t("contactIntroTitle")}</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("contactIntro")}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="mailto:contact@quraan.bd"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs font-mono font-semibold text-primary hover:border-primary/50 hover:bg-primary/10 transition-colors"
            >
              <Mail className="size-3.5" />
              <span>contact@quraan.bd</span>
            </a>
          </div>
          <SocialLinks className="pt-1 [&_a]:border-border [&_a]:text-muted-foreground [&_a:hover]:bg-primary/10 [&_a:hover]:text-primary" />
        </div>

        <form className="card-soft space-y-4 p-6" onSubmit={submit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="c-name">{t("yourName")}</Label>
            <Input
              id="c-name"
              maxLength={120}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="c-email">{t("email")}</Label>
            <Input
              id="c-email"
              type="email"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-subject">{t("subject")}</Label>
          <Input
            id="c-subject"
            maxLength={200}
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-message">{t("messageLabel")}</Label>
          <Textarea
            id="c-message"
            rows={6}
            maxLength={4000}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />
        </div>

        {captchaOn && (
          <TurnstileWidget siteKey={turnstile.data!.site_key} onToken={setToken} />
        )}

        <Button type="submit" disabled={sending}>
          <Send className="size-4" /> {sending ? t("sending") : t("sendMessage")}
        </Button>
        <p className="text-xs text-muted-foreground">
          {lang === "en"
            ? "We usually reply within a few days."
            : "সাধারণত কয়েক দিনের মধ্যেই উত্তর দেওয়া হয়।"}
        </p>
      </form>
      </div>
    </div>
  );
}

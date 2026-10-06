import { Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { Send, CheckCircle2, BookOpen, Download } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { usePrefs } from "@/lib/prefs";
import { useMenuItems } from "@/lib/menu";
import { useFooterSettings, useSocialMediaSettings } from "@/lib/site";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { formatNumberBn } from "@/lib/visitorTracker";

const footerLinkClass =
  "w-fit rounded-md border border-transparent px-3 py-1.5 text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground hover:translate-x-1 font-medium";

const emailSchema = z.string().trim().email("সঠিক ইমেইল এড্রেস লিখুন");

export function SiteFooter() {
  const { t, lang } = usePrefs();
  const { data: footerSettings } = useFooterSettings();
  const { data: socialSettings } = useSocialMediaSettings();
  const menu = useMenuItems("footer");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      toast.error(lang === "en" ? "Please enter a valid email address" : "সঠিক ইমেইল এড্রেস দিন");
      return;
    }

    setLoading(true);
    const cleanEmail = parsed.data.trim().toLowerCase();

    try {
      let handled = false;

      // Tier 1: Try Cloudflare Edge / D1 API
      try {
        const res = await fetch("/api/public/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "subscribe",
            email: cleanEmail,
            target_notification: "newslater+notabene.inc@gmail.com",
          }),
        });
        const resJson = await res.json().catch(() => ({}));
        if (res.ok && resJson?.ok) {
          handled = true;
        } else if (resJson?.error?.toLowerCase().includes("duplicate") || resJson?.code === "23505") {
          toast.info(
            lang === "en"
              ? "You are already subscribed!"
              : "আপনি ইতিমধ্যে সাবস্ক্রাইব করেছেন!"
          );
          setSubscribed(true);
          return;
        }
      } catch {
        // Fall through to next tier
      }

      // Tier 2: Dynamic Supabase fallback
      if (!handled) {
        try {
          const { supabase } = await import("@/integrations/supabase/client");
          const { data: rpcData, error: rpcError } = await (supabase.rpc as any)("subscribe_newsletter", {
            p_email: cleanEmail,
          });
          if (!rpcError && rpcData?.success) {
            handled = true;
          } else {
            const { error: insertError } = await supabase
              .from("newsletter_subscribers")
              .insert({ email: cleanEmail });
            if (!insertError) {
              handled = true;
            } else if (insertError.code === "23505" || insertError.message?.toLowerCase().includes("duplicate")) {
              toast.info(
                lang === "en"
                  ? "You are already subscribed!"
                  : "আপনি ইতিমধ্যে সাবস্ক্রাইব করেছেন!"
              );
              setSubscribed(true);
              return;
            } else {
              throw new Error(insertError.message);
            }
          }
        } catch (subErr: any) {
          throw new Error(subErr.message || "Failed to subscribe");
        }
      }

      setSubscribed(true);
      setEmail("");
      toast.success(
        lang === "en"
          ? "Thank you for subscribing to our newsletter!"
          : "নিউজলেটারে সাবস্ক্রাইব করার জন্য ধন্যবাদ!"
      );
    } catch (err: any) {
      toast.error(err.message || "সাবস্ক্রিপশন ব্যর্থ হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  const showFooterSocial =
    footerSettings?.showFooterSocialIcons !== false &&
    socialSettings?.showFooterSocial !== false;

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 pt-10 pb-32 sm:py-12 sm:grid-cols-3">
        
        {/* ১. পরিচিতি ও সর্ব বামের কলামের সোশ্যাল আইকনসমূহ */}
        <div className="flex flex-col">
          <Link to="/" className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-80 select-none shrink-0">
            <QuranLogoBadge className="h-8 w-8 rounded-none" iconClassName="size-4.5" />
            <div className="flex flex-col leading-none min-w-0">
              <QuranExplorerLogo size="md" className="h-6 sm:h-7" />
              <span className="mt-1 text-[11px] text-muted-foreground font-medium tracking-wide whitespace-nowrap">
                {lang === "bn" ? "শব্দে শব্দে কুরআন অন্বেষা" : "Word by Word Exploration"}
              </span>
            </div>
          </Link>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground font-normal">
            {footerSettings?.aboutText || t("tagline")}
          </p>

          {/* ফুটারের সর্ব বামের কলামের নিচে সোশ্যাল মিডিয়া আইকন এড/প্রদর্শন */}
          {showFooterSocial && (
            <div className="mt-5">
              <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                {lang === "en" ? "Connect With Us" : "সোশ্যাল মিডিয়া"}
              </div>
              <SocialLinks />
            </div>
          )}
        </div>

        {/* ২. গুরুত্বপূর্ণ লিংকসমূহ (মাঝের কলাম) */}
        {footerSettings?.showMenuLinks !== false ? (
          <nav className="flex flex-col gap-1 text-sm">
            <div className="mb-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#125b68] dark:bg-[#b88e58] text-white dark:text-[#0b0f13] font-bold text-xs shadow-xs select-none">
                <BookOpen className="size-3.5" />
                <span>{lang === "en" ? "Menu Links" : "মেনু লিংক"}</span>
              </span>
            </div>
            <Link to="/" className={footerLinkClass}>
              {t("home")}
            </Link>
            <Link to="/about" className={footerLinkClass}>
              {lang === "en" ? "About Us" : "আমাদের সম্পর্কে"}
            </Link>
            <Link to="/readme" className={footerLinkClass}>
              {lang === "en" ? "Readme / Explore" : "অন্বেষা (Readme)"}
            </Link>
            <Link to="/surah/$id" params={{ id: "1" }} className={footerLinkClass}>
              {t("readQuran")}
            </Link>
            <Link to="/articles" className={footerLinkClass}>
              {t("articles")}
            </Link>
            <Link
              to="/download"
              className={`${footerLinkClass} text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5`}
              title="কুরআন অ্যান্ড্রয়েড অ্যাপ (১০০% অফলাইন APK v3.3.0)"
            >
              <Download className="size-3.5" />
              <span>{lang === "en" ? "Android App (Offline APK)" : "অ্যান্ড্রয়েড অ্যাপ (অফলাইন APK)"}</span>
            </Link>
            {menu.data?.map((m) => (
              <a key={m.id} href={m.href} className={footerLinkClass}>
                {lang === "en" && m.label_en ? m.label_en : m.label_bn}
              </a>
            ))}
            <Link to="/privacy" className={footerLinkClass}>
              {lang === "en" ? "Privacy Policy" : "প্রাইভেসি পলিসি"}
            </Link>
            <Link to="/contact" className={footerLinkClass}>
              {t("contact")}
            </Link>
          </nav>
        ) : (
          <div />
        )}

        {/* ৩. নিউজলেটার সাবস্ক্রিপশন ও কপিরাইট ক্রেডিট (ডান পাশের কলাম) */}
        <div className="space-y-4 text-sm text-muted-foreground">
          {footerSettings?.showNewsletter !== false && (
            <>
              <div>
                <p className="font-semibold text-foreground">
                  {lang === "en" ? "Subscribe to Newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {lang === "en"
                    ? "Get updates on new articles and scientific Quran translations."
                    : "নতুন আর্টিকেল এবং বিজ্ঞানভিত্তিক অনুবাদের আপডেট সরাসরি ইমেইলে পান।"}
                </p>
              </div>

              {subscribed ? (
                <div className="flex items-center gap-2 rounded-xl bg-secondary p-3 text-xs text-foreground border border-border">
                  <CheckCircle2 className="size-4 text-[#1c5576] dark:text-[#3a8fa8]" />
                  <span>{lang === "en" ? "Subscribed successfully!" : "সফলভাবে সাবস্ক্রাইব করা হয়েছে!"}</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <Input
                    type="email"
                    placeholder={lang === "en" ? "Your email address..." : "আপনার ইমেইল অ্যাড্রেস..."}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-10 rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground text-xs"
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    aria-label={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                    title={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                    className="h-10 rounded-xl px-4 text-xs shrink-0 bg-[#2A6F97] hover:bg-[#2A6F97]/90 text-white font-semibold shadow-xs"
                  >
                    {loading ? "..." : <Send className="size-3.5" aria-hidden="true" />}
                    <span className="sr-only">{lang === "en" ? "Subscribe" : "সাবস্ক্রাইব করুন"}</span>
                  </Button>
                </form>
              )}
            </>
          )}

          {/* কপিরাইট ও ডেভেলপার ব্র্যান্ডিং */}
          <div className="pt-3.5 mt-1 text-xs text-muted-foreground border-t border-border space-y-1.5">
            <p className="flex items-center gap-1.5 flex-wrap">
              <span>© {lang === "bn" ? formatNumberBn(new Date().getFullYear()) : new Date().getFullYear()}</span>
              <span className="font-logo text-[15px] font-semibold text-[#115360] dark:text-[#38d9c2] tracking-wide select-none">
                Qur'an Explorer
              </span>
              <span>— {lang === "en" ? "All rights reserved." : "সর্বস্বত্ব সংরক্ষিত।"}</span>
            </p>
            <p className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <span>Designed by</span>
              <a
                href="https://www.upwork.com/freelancers/~01e6f18d96f1c7294f"
                target="_blank"
                rel="noopener noreferrer"
                title="Alam M — Upwork Profile"
                className="font-logo text-[15px] font-bold text-[#115360] dark:text-[#38d9c2] hover:underline hover:opacity-90 transition-opacity tracking-wide inline-flex items-center gap-1"
              >
                Alam M
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
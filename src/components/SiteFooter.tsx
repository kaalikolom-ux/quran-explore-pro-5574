import { Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { Send, CheckCircle2, BookOpen, Download, Mail } from "lucide-react";
import { toast } from "sonner";

import { usePrefs } from "@/lib/prefs";
import { useMenuItems } from "@/lib/menu";
import { useFooterSettings, useSocialMediaSettings } from "@/lib/site";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { formatNumberBn } from "@/lib/visitorTracker";
import { scrollToHero } from "@/lib/utils";

const footerLinkClass =
  "w-fit rounded-md border border-transparent px-3 py-1.5 text-[#5c4a38] dark:text-muted-foreground transition-all duration-200 hover:bg-[#b88e58]/15 dark:hover:bg-primary/15 hover:text-foreground hover:translate-x-1 font-medium";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || cleanEmail.length > 255 || !EMAIL_REGEX.test(cleanEmail)) {
      toast.error(lang === "en" ? "Please enter a valid email address" : "সঠিক ইমেইল এড্রেস দিন");
      return;
    }

    setLoading(true);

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
    <footer className="relative overflow-hidden border-t border-[#c4aa82]/40 dark:border-primary/20 bg-[var(--gradient-hero)] text-foreground contain-paint transition-colors duration-300">
      <PageHeroBackground alt="কুরআন অন্বেষা ফুটার আবহ" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 px-4 pt-10 pb-32 sm:py-12 sm:grid-cols-3">
        
        {/* ১. পরিচিতি ও সর্ব বামের কলামের সোশ্যাল আইকনসমূহ */}
        <div className="flex flex-col">
          <Link 
            to="/" 
            resetScroll={true}
            onClick={(e) => {
              if (typeof window !== "undefined" && window.location.pathname === "/") {
                e.preventDefault();
                scrollToHero();
              }
            }}
            className="group inline-flex items-center gap-3 transition-opacity hover:opacity-90 select-none shrink-0 cursor-pointer"
          >
            <QuranLogoBadge className="h-9.5 w-9.5 rounded-[5px]" iconClassName="size-5" />
            <QuranExplorerLogo size="md" />
          </Link>

          <p className="mt-3 text-sm leading-relaxed text-[#4b3c2e]/90 dark:text-muted-foreground font-normal">
            {footerSettings?.aboutText || t("tagline")}
          </p>

          {/* ফুটারের সর্ব বামের কলামের নিচে সোশ্যাল মিডিয়া আইকন এড/প্রদর্শন */}
          {showFooterSocial && (
            <div className="mt-5">
              <div className="text-[11px] font-semibold text-[#6d553b] dark:text-muted-foreground uppercase tracking-wider mb-2">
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
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#b88e58] text-[#0b0f13] font-bold text-xs shadow-xs select-none">
                <BookOpen className="size-3.5" />
                <span>{lang === "en" ? "Menu Links" : "মেনু লিংক"}</span>
              </span>
            </div>
            <Link 
              to="/" 
              resetScroll={true}
              onClick={(e) => {
                if (typeof window !== "undefined" && window.location.pathname === "/") {
                  e.preventDefault();
                  scrollToHero();
                }
              }}
              className={footerLinkClass}
            >
              {t("home")}
            </Link>
            <Link to="/readme" className={footerLinkClass}>
              {lang === "en" ? "Onnesha (Explore)" : "অন্বেষা"}
            </Link>
            <Link to="/surah/$id" params={{ id: "1" }} className={footerLinkClass}>
              {t("readQuran")}
            </Link>
            <Link to="/articles" className={footerLinkClass}>
              {t("articles")}
            </Link>
            <Link
              to="/download"
              className={`${footerLinkClass} text-[#b88e58] dark:text-[#ecd599] font-semibold flex items-center gap-1.5`}
              title="কুরআন অ্যান্ড্রয়েড অ্যাপ (১০০% অফলাইন APK)"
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
            <Link
              to="/speedtest"
              className={`${footerLinkClass} text-[#b88e58] dark:text-[#ecd599] font-bold`}
              title="স্পিড টেস্ট ও পারফরম্যান্স হাব"
            >
              {lang === "en" ? "Speed Test Hub" : "স্পিড টেস্ট হাব"}
            </Link>
            <a
              href="https://testmynet.quraan.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className={footerLinkClass}
              title={lang === "en" ? "Internet Speed Test (TestMyNet)" : "ইন্টারনেট স্পিড টেস্ট"}
            >
              {lang === "en" ? "Internet Speed Test" : "ইন্টারনেট স্পিড টেস্ট"}
            </a>
            <a
              href="https://pagespeed.quraan.bd/?url=https://www.quraan.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className={footerLinkClass}
              title={lang === "en" ? "Google Pagespeed Inside (This Site)" : "গুগুল পেইজস্পিড ইন্সাইড (এই সাইট)"}
            >
              {lang === "en" ? "Pagespeed (This Site)" : "পেইজস্পিড (এই সাইট)"}
            </a>
            <a
              href="https://sitecheck.quraan.bd/scan/4b374b0f-ec7a"
              target="_blank"
              rel="noopener noreferrer"
              className={footerLinkClass}
              title={lang === "en" ? "Sitecheck Security Scan (This Site)" : "সাইট চেক (এই সাইট)"}
            >
              {lang === "en" ? "Sitecheck (This Site)" : "সাইট চেক (এই সাইট)"}
            </a>
            <a href="/sitemap.xml" className="sr-only">
              XML Sitemap
            </a>
          </nav>
        ) : (
          <div />
        )}

        {/* ৩. নিউজলেটার সাবস্ক্রিপশন ও কপিরাইট ক্রেডিট (ডান পাশের কলাম) */}
        <div className="space-y-4 text-sm text-muted-foreground">
          {footerSettings?.showNewsletter !== false && (
            <div className="relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all duration-300 bg-gradient-to-b from-[#ffffff]/95 via-[#fbf7f0]/90 to-[#f3e9db]/95 dark:from-[#171e28]/95 dark:via-[#111721]/92 dark:to-[#0b1017]/98 border border-[#d4af37]/35 dark:border-[#d4af37]/30 shadow-[0_12px_28px_-6px_rgba(184,142,88,0.22),0_4px_10px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] dark:shadow-[0_16px_32px_-6px_rgba(0,0,0,0.7),0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(212,175,55,0.35),inset_0_-1px_1px_rgba(0,0,0,0.8)] backdrop-blur-md">
              {/* 3D Ambient Top Light Reflection Glow */}
              <div
                className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-gradient-to-br from-[#d4af37]/25 to-transparent blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded-lg bg-gradient-to-b from-[#d4af37] to-[#9a7313] shadow-[0_2px_6px_rgba(212,175,55,0.4),inset_0_1px_1px_rgba(255,255,255,0.6)]">
                      <Mail className="size-3.5 text-[#1a1202] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]" aria-hidden="true" />
                    </span>
                    <p className="font-bold text-foreground text-sm tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      {lang === "en" ? "Subscribe to Newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs text-[#5c4a38] dark:text-muted-foreground leading-relaxed">
                    {lang === "en"
                      ? "Get updates on new articles and scientific Quran translations."
                      : "নতুন আর্টিকেল এবং বিজ্ঞানভিত্তিক অনুবাদের আপডেট সরাসরি ইমেইলে পান।"}
                  </p>
                </div>

                {subscribed ? (
                  <div className="flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#d4af37]/15 via-primary/10 to-transparent p-3 text-xs text-foreground border border-[#d4af37]/40 shadow-[0_4px_12px_rgba(212,175,55,0.2),inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(212,175,55,0.25)]">
                    <CheckCircle2 className="size-4.5 text-[#b88e58] dark:text-[#ecd599] shrink-0 drop-shadow-[0_2px_4px_rgba(212,175,55,0.4)]" />
                    <span className="font-medium">{lang === "en" ? "Subscribed successfully! Welcome aboard." : "সফলভাবে সাবস্ক্রাইব করা হয়েছে! ধন্যবাদ।"}</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2 pt-0.5">
                    {/* 3D Inset / Recessed Input Slot */}
                    <div className="relative flex-1">
                      <Input
                        type="email"
                        id="footer-newsletter-email"
                        name="email"
                        aria-label={lang === "en" ? "Your email address" : "আপনার ইমেইল অ্যাড্রেস"}
                        placeholder={lang === "en" ? "Your email address..." : "আপনার ইমেইল অ্যাড্রেস..."}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-11 w-full rounded-xl border border-[#c4aa82]/60 dark:border-black/60 bg-[#efe6d8]/90 dark:bg-[#0a0f16]/95 text-foreground placeholder:text-[#847260] dark:placeholder:text-muted-foreground/70 text-xs px-3.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(0,0,0,0.16),0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[inset_0_3px_6px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.06)] focus-visible:ring-2 focus-visible:ring-[#d4af37]/60 focus-visible:border-[#d4af37] transition-all"
                      />
                    </div>

                    {/* 3D Extruded Metallic Golden Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      aria-label={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                      title={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                      className="group relative h-11 px-4 rounded-xl flex items-center justify-center shrink-0 cursor-pointer font-bold text-xs select-none transition-all duration-150 ease-out bg-gradient-to-b from-[#f5dfa2] via-[#d4af37] to-[#a37915] border-t border-[#fff1cd] border-x border-[#8b650e] border-b-[3px] border-b-[#5c4203] shadow-[0_5px_12px_rgba(0,0,0,0.35),0_2px_4px_rgba(212,175,55,0.3),inset_0_1px_1px_rgba(255,255,255,0.7)] hover:brightness-105 hover:-translate-y-0.5 hover:shadow-[0_7px_16px_rgba(0,0,0,0.4),0_3px_6px_rgba(212,175,55,0.4),inset_0_1px_2px_rgba(255,255,255,0.8)] active:translate-y-0.5 active:border-b-[1px] active:shadow-[0_2px_4px_rgba(0,0,0,0.5),inset_0_2px_4px_rgba(0,0,0,0.35)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {loading ? (
                        <span className="size-4 rounded-full border-2 border-[#1f1503] border-t-transparent animate-spin" />
                      ) : (
                        <Send className="size-4 text-[#241703] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]" aria-hidden="true" />
                      )}
                      <span className="sr-only">{lang === "en" ? "Subscribe" : "সাবস্ক্রাইব করুন"}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* কপিরাইট ও ডেভেলপার ব্র্যান্ডিং */}
          <div className="pt-3.5 mt-1 text-xs text-[#5c4a38] dark:text-muted-foreground border-t border-[#c4aa82]/30 dark:border-border/80 space-y-1.5">
            <p className="flex items-center gap-1.5 flex-wrap">
              <span>© {lang === "bn" ? formatNumberBn(new Date().getFullYear()) : new Date().getFullYear()}</span>
              <span className="font-logo text-[15px] font-semibold text-[#b88e58] dark:text-[#ecd599] tracking-wide select-none">
                Qur'an Explorer
              </span>
              <span>— {lang === "en" ? "All rights reserved." : "সর্বস্বত্ব সংরক্ষিত।"}</span>
            </p>
            <p className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <span>Designed by</span>
              <Link
                to="/authors/$id"
                params={{ id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1" }}
                title="Alam M — Author Profile"
                className="font-logo text-[15px] font-bold text-[#b88e58] dark:text-[#ecd599] hover:underline hover:opacity-90 transition-opacity tracking-wide inline-flex items-center gap-1"
              >
                Alam M
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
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
  "w-fit max-w-full rounded-md border border-transparent px-2 sm:px-2.5 py-1.5 text-muted-foreground leading-snug transition-all duration-200 hover:bg-[#0f5c4d]/10 dark:hover:bg-[#e0ceba]/10 hover:text-[#0f5c4d] dark:hover:text-[#e0ceba] hover:translate-x-0.5 font-medium";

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
    <footer className="relative overflow-hidden border-t border-border dark:border-white/15 bg-card/90 dark:bg-black backdrop-blur-sm text-foreground contain-paint transition-colors duration-300 section-deferred">
      <div className="dark:hidden">
        <PageHeroBackground alt="কুরআন অন্বেষা ফুটার আবহ" intensity="subtle" />
      </div>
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
            <QuranLogoBadge className="h-9.5 w-9.5 rounded-xl" iconClassName="size-5" />
            <QuranExplorerLogo size="md" />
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
          <nav className="flex flex-col gap-2 text-xs sm:text-[13px] min-w-0">
            <div className="mb-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0f5c4d] text-white dark:bg-white/10 dark:text-[#e0ceba] dark:border dark:border-[#e0ceba]/25 font-bold text-xs shadow-xs select-none">
                <BookOpen className="size-3.5" />
                <span>{lang === "en" ? "Menu Links" : "মেনু লিংক"}</span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-2 sm:gap-x-3 gap-y-1 items-start">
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
              className={`${footerLinkClass} text-[#0f5c4d] dark:text-[#e0ceba] font-semibold flex items-center gap-1.5`}
              title="কুরআন অ্যান্ড্রয়েড অ্যাপ (১০০% অফলাইন APK)"
            >
              <Download className="size-3.5 shrink-0" />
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
              className={`${footerLinkClass} text-[#0f5c4d] dark:text-[#e0ceba] font-bold`}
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
            </div>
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
            <div className="relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all duration-300 bg-card dark:bg-[#111111] border border-border dark:border-white/15 shadow-sm backdrop-blur-md">
              <div className="relative z-10 space-y-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded-lg bg-[#0f5c4d] text-white dark:bg-[#3b3b3a] dark:text-[#e0ceba] dark:border dark:border-[#e0ceba]/30 shadow-xs">
                      <Mail className="size-3.5" aria-hidden="true" />
                    </span>
                    <p className="font-bold text-foreground text-sm tracking-wide">
                      {lang === "en" ? "Subscribe to Newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                    {lang === "en"
                      ? "Get updates on new articles and scientific Quran translations."
                      : "নতুন আর্টিকেল এবং বিজ্ঞানভিত্তিক অনুবাদের আপডেট সরাসরি ইমেইলে পান।"}
                  </p>
                </div>

                {subscribed ? (
                  <div className="flex items-center gap-2.5 rounded-xl bg-primary/10 p-3 text-xs text-foreground border border-border">
                    <CheckCircle2 className="size-4.5 text-primary shrink-0" />
                    <span className="font-medium">{lang === "en" ? "Subscribed successfully! Welcome aboard." : "সফলভাবে সাবস্ক্রাইব করা হয়েছে! ধন্যবাদ।"}</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2 pt-0.5">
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
                        className="h-11 w-full rounded-xl border border-border dark:border-white/15 bg-background dark:bg-black text-foreground placeholder:text-muted-foreground text-xs px-3.5 focus-visible:ring-2 focus-visible:ring-ring transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      aria-label={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                      title={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                      className="btn-cta h-11 px-4 rounded-xl cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                      ) : (
                        <Send className="size-4 transition-transform duration-200" aria-hidden="true" />
                      )}
                      <span className="sr-only">{lang === "en" ? "Subscribe" : "সাবস্ক্রাইব করুন"}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* কপিরাইট ও ডেভেলপার ব্র্যান্ডিং */}
          <div className="pt-3.5 mt-1 text-xs text-muted-foreground border-t border-border space-y-1.5">
            <p className="flex items-center gap-1.5 flex-wrap">
              <span>© {lang === "bn" ? formatNumberBn(new Date().getFullYear()) : new Date().getFullYear()}</span>
              <span className="font-logo text-[15px] font-semibold text-primary tracking-wide select-none">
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
                className="font-logo text-[15px] font-bold text-primary hover:underline hover:opacity-90 transition-opacity tracking-wide inline-flex items-center gap-1"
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
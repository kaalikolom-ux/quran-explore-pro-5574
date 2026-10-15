import { Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { Send, CheckCircle2, BookOpen, Download } from "lucide-react";
import { toast } from "sonner";

import { usePrefs } from "@/lib/prefs";
import { useMenuItems } from "@/lib/menu";
import { useFooterSettings, useSocialMediaSettings } from "@/lib/site";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { QuranAnweshaMastheadLogo } from "@/components/QuranAnweshaMastheadLogo";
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
            className="group inline-flex items-center transition-transform hover:scale-[1.02] select-none shrink-0 cursor-pointer"
          >
            <QuranAnweshaMastheadLogo
              variant="adaptive"
              size="md"
              withTagline={true}
              tornPaper={true}
              className="h-14 sm:h-16 w-auto"
            />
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
              className={`${footerLinkClass} text-[#b88e58] dark:text-[#ecd599] font-semibold flex items-center gap-1.5`}
              title="কুরআন অ্যান্ড্রয়েড অ্যাপ (১০০% অফলাইন APK v3.3.7)"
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
            <>
              <div>
                <p className="font-semibold text-foreground">
                  {lang === "en" ? "Subscribe to Newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                </p>
                <p className="mt-1 text-xs text-[#5c4a38] dark:text-muted-foreground">
                  {lang === "en"
                    ? "Get updates on new articles and scientific Quran translations."
                    : "নতুন আর্টিকেল এবং বিজ্ঞানভিত্তিক অনুবাদের আপডেট সরাসরি ইমেইলে পান।"}
                </p>
              </div>

              {subscribed ? (
                <div className="flex items-center gap-2 rounded-xl bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 backdrop-blur-xs p-3 text-xs text-foreground border border-[#c4aa82]/40 dark:border-border/80">
                  <CheckCircle2 className="size-4 text-[#b88e58] dark:text-[#ecd599]" />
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
                    className="h-10 rounded-xl border-[#c4aa82]/50 dark:border-border/80 bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 text-foreground placeholder:text-muted-foreground text-xs backdrop-blur-xs focus-visible:border-primary"
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    aria-label={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                    title={lang === "en" ? "Subscribe to newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                    className="h-10 rounded-xl px-4 text-xs shrink-0 bg-[#b88e58] hover:bg-[#c99f66] text-[#0b0f13] font-bold shadow-xs cursor-pointer"
                  >
                    {loading ? "..." : <Send className="size-3.5 text-[#0b0f13]" aria-hidden="true" />}
                    <span className="sr-only">{lang === "en" ? "Subscribe" : "সাবস্ক্রাইব করুন"}</span>
                  </Button>
                </form>
              )}
            </>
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
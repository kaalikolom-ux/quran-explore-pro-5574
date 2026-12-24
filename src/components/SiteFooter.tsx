import { Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { Send, CheckCircle2, BookOpen, Download, Mail, Bug, Gauge, ExternalLink } from "lucide-react";
import { toast } from "sonner";

import { usePrefs } from "@/lib/prefs";
import { getSurahSlugParam } from "@/lib/quranSlugs";
import { useMenuItems } from "@/lib/menu";
import { DEFAULT_FOOTER_SETTINGS, useFooterSettings, useSocialMediaSettings } from "@/lib/site";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { formatNumberBn } from "@/lib/visitorTracker";
import { scrollToHero } from "@/lib/utils";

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
    <footer
      data-site-footer="true"
      className="relative overflow-hidden border-t border-white/15 bg-black backdrop-blur-sm text-[#e0ceba] contain-paint transition-colors duration-300 section-deferred"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl lg:max-w-7xl px-4 sm:px-6 pt-8 pb-28 sm:pt-10 lg:pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[0.95fr_1.10fr_0.95fr_1.24fr] gap-y-7 gap-x-6 lg:gap-4 xl:gap-6 items-start lg:items-stretch">
        
        {/* ১. পরিচিতি ও সর্ব বামের কলামের সোশ্যাল আইকনসমূহ */}
        <div className="flex flex-col lg:h-full lg:justify-between">
          <div>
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
              <QuranLogoBadge className="h-9.5 w-9.5 shrink-0" iconClassName="size-5.5" />
              <QuranExplorerLogo size="md" onDarkSurface />
            </Link>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300 font-normal">
              {lang === "en"
                ? footerSettings?.aboutText_en ||
                  (footerSettings?.aboutText && !/[\u0980-\u09FF]/.test(footerSettings.aboutText)
                    ? footerSettings.aboutText
                    : DEFAULT_FOOTER_SETTINGS.aboutText_en || t("tagline"))
                : footerSettings?.aboutText || DEFAULT_FOOTER_SETTINGS.aboutText || t("tagline")}
            </p>
          </div>

          {/* ফুটারের সর্ব বামের কলামের নিচে সোশ্যাল মিডিয়া আইকন এড/প্রদর্শন */}
          {showFooterSocial && (
            <div className="mt-5 lg:mt-4">
              <div className="text-[11px] font-semibold text-[#e0ceba]/75 uppercase tracking-wider mb-2">
                {lang === "en" ? "Connect With Us" : "সোশ্যাল মিডিয়া"}
              </div>
              <SocialLinks onDarkSurface />
            </div>
          )}
        </div>

        {/* ২. গুরুত্বপূর্ণ লিংকসমূহ (মাঝের কলাম — নিউজলেটারের মতো বক্সের ভেতরে CTA বাটন স্টাইলে) */}
        {footerSettings?.showMenuLinks !== false ? (
          <nav
            aria-label={lang === "en" ? "Menu Links" : "মেনু লিংক"}
            className="flex flex-col lg:h-full min-w-0"
          >
            <div className="relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all duration-300 bg-[#111111] border border-white/15 shadow-sm backdrop-blur-md lg:h-full lg:flex lg:flex-col lg:justify-between">
              <div className="relative z-10 flex flex-col gap-3 lg:h-full lg:justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-lg bg-[#0f5c4d] text-white dark:bg-[#3b3b3a] dark:text-[#e0ceba] border border-white/15 dark:border-[#e0ceba]/30 shadow-xs">
                    <BookOpen className="size-3.5" aria-hidden="true" />
                  </span>
                  <p className="font-bold text-[#e0ceba] text-sm tracking-wide">
                    {lang === "en" ? "Menu Links" : "মেনু লিংক"}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11.5px] xl:text-xs items-stretch lg:flex-1 lg:auto-rows-fr">
                  <Link to="/surah/$id" params={{ id: getSurahSlugParam(1) }} className="footer-cta-link">
                    <span>{t("readQuran")}</span>
                  </Link>
                  <Link to="/articles" className="footer-cta-link">
                    <span>{t("articles")}</span>
                  </Link>
                  <Link to="/contact" className="footer-cta-link">
                    <span>{t("contact")}</span>
                  </Link>
                  <Link to="/privacy" className="footer-cta-link">
                    <span>{lang === "en" ? "Privacy Policy" : "প্রাইভেসি পলিসি"}</span>
                  </Link>
                  <Link to="/readme" className="footer-cta-link">
                    <span>{lang === "en" ? "Onnesha" : "অন্বেষা"}</span>
                  </Link>
                  <a
                    href="/downloads/QURAAN-BD-v7.0.10.apk"
                    download="QURAAN-BD-v7.0.10.apk"
                    className="footer-cta-link text-[#e0ceba]"
                    title={lang === "en" ? "Download QURAAN-BD-v7.0.10.apk (1.20 MB)" : "QURAAN-BD-v7.0.10.apk ডাউনলোড করুন (১.২০ MB)"}
                  >
                    <Download className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{lang === "en" ? "Android APK (v7.0.10)" : "অ্যান্ড্রয়েড APK (v7.0.10)"}</span>
                  </a>
                  {menu.data
                    ?.filter(
                      (m) => m.href !== "/" && m.label_bn !== "হোম" && m.label_en !== "Home"
                    )
                    .map((m) => (
                      <a key={m.id} href={m.href} className="footer-cta-link">
                        <span>{lang === "en" && m.label_en ? m.label_en : m.label_bn}</span>
                      </a>
                    ))}
                </div>
              </div>
              <a href="/sitemap.xml" className="sr-only">
                XML Sitemap
              </a>
            </div>
          </nav>
        ) : (
          <div />
        )}

        {/* ৩. নিউজলেটার সাবস্ক্রিপশন (ডান পাশের কলাম) */}
        <div className="flex flex-col lg:h-full text-sm text-zinc-300">
          {footerSettings?.showNewsletter !== false && (
            <div className="relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all duration-300 bg-[#111111] border border-white/15 shadow-sm backdrop-blur-md lg:h-full lg:flex lg:flex-col lg:justify-between">
              <div className="relative z-10 flex flex-col gap-3 lg:h-full lg:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded-lg bg-[#0f5c4d] text-white dark:bg-[#3b3b3a] dark:text-[#e0ceba] border border-white/15 dark:border-[#e0ceba]/30 shadow-xs">
                      <Mail className="size-3.5" aria-hidden="true" />
                    </span>
                    <p className="font-bold text-[#e0ceba] text-sm tracking-wide">
                      {lang === "en" ? "Subscribe to Newsletter" : "নিউজলেটার সাবস্ক্রাইব করুন"}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-300 leading-relaxed">
                    {lang === "en"
                      ? "Get updates on new articles and scientific Quran translations."
                      : "নতুন আর্টিকেল এবং বিজ্ঞানভিত্তিক অনুবাদের আপডেট সরাসরি ইমেইলে পান।"}
                  </p>
                </div>

                {subscribed ? (
                  <div className="flex items-center gap-2.5 rounded-xl bg-emerald-500/15 p-3 text-xs text-white border border-emerald-400/30">
                    <CheckCircle2 className="size-4.5 text-emerald-400 shrink-0" />
                    <span className="font-medium">{lang === "en" ? "Subscribed successfully! Welcome aboard." : "সফলভাবে সাবস্ক্রাইব করা হয়েছে! ধন্যবাদ।"}</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleNewsletterSubmit}
                    toolname="subscribe_footer_newsletter"
                    tooldescription="Subscribe via the footer form to receive email updates on new quraan.bd research articles and translations."
                    className="flex items-center gap-2 pt-0.5"
                  >
                    <div className="relative flex-1">
                      <Input
                        type="email"
                        id="footer-newsletter-email"
                        name="email"
                        aria-label={lang === "en" ? "Your email address" : "আপনার ইমেইল অ্যাড্রেস"}
                        title={lang === "en" ? "Valid email address for newsletter updates" : "নিউজলেটারের জন্য সঠিক ইমেইল অ্যাড্রেস"}
                        toolparamdescription="Valid email address to subscribe for new articles and Quran translation updates."
                        placeholder={lang === "en" ? "Your email address..." : "আপনার ইমেইল অ্যাড্রেস..."}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-11 w-full rounded-xl border border-white/15 bg-black text-white placeholder:text-zinc-400 text-xs px-3.5 focus-visible:ring-2 focus-visible:ring-[#e0ceba]/40 transition-all"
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
        </div>
        {/* ৪. কুরআন অন্বেষা ইকোসিস্টেম টুলস ও ডায়াগনস্টিক পোর্টালসমূহ (ডেস্কটপে ১ম সারির ৪র্থ কলাম, মোবাইলে ২য় সারি) */}
        <div className="sm:col-span-3 lg:col-span-1 pt-5 border-t border-white/10 lg:pt-0 lg:border-t-0 min-w-0 lg:h-full">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 lg:h-full gap-2.5 sm:gap-3 lg:gap-2">
            {/* 1. SiteCheck Security Scanner */}
            <a
              href="https://sitecheck.quraan.bd/"
              target="_blank"
              rel="noopener noreferrer"
              title="SiteCheck — Remote Malware, Virus, Blacklist & Threat Inspection"
              className="group flex items-center gap-3 lg:gap-2.5 xl:gap-3 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:border-emerald-400/50 px-3 lg:px-2.5 xl:px-3 py-2.5 lg:py-2 transition-all duration-200 min-w-0 cursor-pointer"
            >
              <span
                className="flex size-9 lg:size-8 xl:size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] text-white shadow-xs border border-emerald-300/25 group-hover:scale-105 transition-transform"
                aria-hidden="true"
              >
                <Bug className="size-4.5 stroke-[2.2]" />
              </span>
              <span className="min-w-0 flex-1 flex flex-col">
                <span className="flex items-center gap-1.5 min-w-0">
                  <span className="font-bold text-sm lg:text-[13px] xl:text-sm text-white tracking-tight shrink-0">
                    SiteCheck
                  </span>
                  <span className="px-1.5 py-0.5 rounded border border-emerald-400/40 bg-emerald-500/15 text-[9px] lg:text-[7.5px] xl:text-[9px] font-bold uppercase tracking-wider text-emerald-300 leading-none shrink-0">
                    SECURITY SCANNER
                  </span>
                </span>
                <span className="text-[11px] text-zinc-400 truncate mt-0.5">
                  Remote Malware, Virus, Blacklist &amp; Threat Inspection
                </span>
              </span>
              <ExternalLink
                className="size-3.5 text-zinc-500 group-hover:text-emerald-300 transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            {/* 2. PageSpeed Insights */}
            <a
              href="https://pagespeed.quraan.bd/"
              target="_blank"
              rel="noopener noreferrer"
              title="PageSpeed Insights — Cloudflare Edge & Lighthouse Diagnostics"
              className="group flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:border-[#e0ceba]/50 px-3 py-2.5 lg:py-2 transition-all duration-200 min-w-0 cursor-pointer"
            >
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#1c2026] border border-white/25 shadow-inner group-hover:scale-105 transition-transform"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none">
                  <path
                    d="M4.2 16.5A8.5 8.5 0 0 1 7.6 5.9"
                    stroke="#ef4444"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9.1 5.05A8.5 8.5 0 0 1 14.9 5.05"
                    stroke="#f59e0b"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16.4 5.9A8.5 8.5 0 0 1 19.8 16.5"
                    stroke="#10b981"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 14.5L16 9.5"
                    stroke="#e0ceba"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="14.5" r="1.4" fill="#e0ceba" />
                </svg>
              </span>
              <span className="min-w-0 flex-1 flex flex-col">
                <span className="font-bold text-sm text-[#e0ceba] tracking-tight truncate">
                  PageSpeed Insights
                </span>
                <span className="text-[11px] text-zinc-400 truncate mt-0.5">
                  Cloudflare Edge &amp; Lighthouse Diagnostics
                </span>
              </span>
              <ExternalLink
                className="size-3.5 text-zinc-500 group-hover:text-[#e0ceba] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            {/* 3. TestMyNet Speedtest */}
            <a
              href="https://testmynet.quraan.bd/"
              target="_blank"
              rel="noopener noreferrer"
              title="TestMyNet — Cloudflare Edge Speedtest"
              className="group flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:border-cyan-400/50 px-3 py-2.5 lg:py-2 transition-all duration-200 min-w-0 cursor-pointer"
            >
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22d3ee] via-[#3b82f6] to-[#7c3aed] text-white shadow-xs border border-white/20 group-hover:scale-105 transition-transform"
                aria-hidden="true"
              >
                <Gauge className="size-4.5 stroke-[2.2]" />
              </span>
              <span className="min-w-0 flex-1 flex flex-col">
                <span className="font-bold text-sm text-white tracking-tight truncate">
                  TestMy<span className="text-[#22d3ee]">Net</span>
                </span>
                <span className="text-[11px] text-zinc-400 truncate mt-0.5">
                  Cloudflare Edge Speedtest
                </span>
              </span>
              <ExternalLink
                className="size-3.5 text-zinc-500 group-hover:text-cyan-300 transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
        </div>

        {/* কপিরাইট ও ডেভেলপার ব্র্যান্ডিং (ফুটারের শেষ সারি) */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-zinc-400 sm:pr-12 2xl:pr-0">
          <p className="flex items-center gap-1.5 flex-wrap">
            <span>© {lang === "bn" ? formatNumberBn(new Date().getFullYear()) : new Date().getFullYear()}</span>
            <span className="font-logo text-[15px] font-semibold text-[#e0ceba] tracking-wide select-none">
              Qur'an Explorer
            </span>
            <span>— {lang === "en" ? "All rights reserved." : "সর্বস্বত্ব সংরক্ষিত।"}</span>
          </p>
          <p className="flex items-center gap-1.5 flex-wrap">
            <span>Designed &amp; Developed by</span>
            <Link
              to="/authors/$id"
              params={{ id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1" }}
              title="Alam M — Author Profile"
              className="font-logo text-[15px] font-bold text-[#e0ceba] hover:underline hover:opacity-90 transition-opacity tracking-wide inline-flex items-center gap-1"
            >
              Alam M
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
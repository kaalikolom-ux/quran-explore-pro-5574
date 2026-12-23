import { createFileRoute, Link } from "@tanstack/react-router";
import React from "react";
import { ShieldCheck, Lock, EyeOff, Database, Bell, Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "গোপনীয়তা নীতি (Privacy Policy) — কুরআন অন্বেষা | Quran Explorer" },
      {
        name: "description",
        content: "কুরআন অন্বেষা প্ল্যাটফর্মের গোপনীয়তা নীতি এবং ব্যবহারকারীর তথ্যের সুরক্ষা সংক্রান্ত বিস্তারিত বিবরণ।",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.quraan.bd/privacy" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "গোপনীয়তা নীতি (Privacy Policy) — কুরআন অন্বেষা | Quran Explorer" },
      { property: "og:description", content: "কুরআন অন্বেষা প্ল্যাটফর্মের গোপনীয়তা নীতি এবং ব্যবহারকারীর তথ্যের সুরক্ষা সংক্রান্ত বিস্তারিত বিবরণ।" },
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
      { rel: "canonical", href: "https://www.quraan.bd/privacy" }
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  const { lang } = usePrefs();
  const isEn = lang === "en";
  const lastUpdated = isEn ? "August 16, 2026" : "১৬ আগস্ট, ২০২৬";

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      {/* হিরো ব্যানার সেকশন */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border">
        <PageHeroBackground alt={isEn ? "Privacy Policy — Quran Explorer" : "গোপনীয়তা নীতি — কুরআন অন্বেষা"} fadeBottom />

        <div className="relative z-10 mx-auto max-w-4xl px-4">
          <Button asChild variant="ghost" size="sm" className="h-8 px-2 text-xs text-primary hover:text-foreground mb-4">
            <Link to="/">
              <ArrowLeft className="size-3.5 mr-1.5" /> {isEn ? "Back to Home" : "হোমে ফিরুন"}
            </Link>
          </Button>

          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5c4d]/25 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:text-[#e0ceba] px-3.5 py-1 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-md mb-2.5 transition-colors">
              <ShieldCheck className="size-3.5 text-[#0f5c4d] dark:text-[#e0ceba]" />
              <span>{isEn ? "Data Protection & Transparency" : "তথ্য সুরক্ষা ও স্বচ্ছতা"}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
              {isEn ? "Privacy Policy" : "গোপনীয়তা নীতি (Privacy Policy)"}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 font-normal">
              {isEn ? `Last updated: ${lastUpdated}` : `সর্বশেষ পরিমার্জন: ${lastUpdated}`}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-12 space-y-8">

      {/* মূল কনটেন্ট */}
      <div className="space-y-8 text-sm sm:text-base leading-relaxed text-foreground/90 font-sans">
        
        {/* পরিচিতি */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground flex items-center gap-2">
            {isEn ? "1. Our Commitment & Identity" : "১. আমাদের অঙ্গীকার ও সত্তা"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {isEn ? (
              <>
                <strong>Qur&apos;an Explorer (quraan.bd)</strong> is published and maintained by <strong>quraan bd</strong> as a non-profit Islamic &amp; Quranic research platform. Protecting your privacy while studying the Noble Qur&apos;an is a core priority. We do not run commercial tracking, third-party ads, or collect unnecessary personal data.
              </>
            ) : (
              <>
                <strong>কুরআন অন্বেষা (Quran Explorer)</strong> অ্যাপ্লিকেশন ও ওয়েব প্ল্যাটফর্মটি <strong>quraan bd</strong> কর্তৃক প্রকাশিত ও পরিচালিত। এটি একটি সম্পূর্ণ অলাভজনক ও দ্বীনি গবেষণাধর্মী প্ল্যাটফর্ম। পবিত্র কুরআন অনুধাবন ও তাদাব্বুরের এই যাত্রায় ব্যবহারকারীর গোপনীয়তা এবং তথ্য সুরক্ষা আমাদের অন্যতম প্রধান অগ্রাধিকার। আমরা কোনো প্রকার বাণিজ্যিক ট্র্যাকিং, থার্ড-পার্টি বিজ্ঞাপন বা অপ্রয়োজনীয় ব্যক্তিগত ডাটা সংগ্রহ করি না।
              </>
            )}
          </p>
        </section>

        {/* আমরা কী তথ্য সংগ্রহ করি */}
        <section className="space-y-4 rounded-2xl border border-border/70 bg-card p-5 sm:p-6 shadow-xs">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground flex items-center gap-2">
            <Database className="size-5 text-primary" />
            {isEn ? "2. Information Collection & Usage" : "২. তথ্যের সংগ্রহ ও ব্যবহার"}
          </h2>
          <ul className="space-y-3 text-sm text-muted-foreground pl-1">
            <li className="flex items-start gap-2.5">
              <span className="size-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>
                {isEn ? (
                  <>
                    <strong className="text-foreground">Personal Notes &amp; Bookmarks:</strong> Your saved bookmarks, reading progress, and personal Tadabbur notes are stored locally in your browser (<code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">LocalStorage</code>) unless you explicitly sign in to sync across devices.
                  </>
                ) : (
                  <>
                    <strong className="text-foreground">ব্যক্তিগত নোট ও বুকমার্ক:</strong> আপনার সংরক্ষিত বুকমার্ক, পঠিত আয়াতের ট্র্যাকিং এবং ব্যক্তিগত তাদাব্বুর নোটসমূহ সম্পূর্ণভাবে আপনার ব্রাউজারের নিজস্ব মেমোরিতে (<code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">LocalStorage</code>) সংরক্ষিত থাকে। এই তথ্য আমাদের সার্ভারে পাঠানো হয় না।
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="size-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>
                {isEn ? (
                  <>
                    <strong className="text-foreground">Account Info (Optional):</strong> When you sign in, only your email and account preferences are stored securely for authentication and cross-device sync.
                  </>
                ) : (
                  <>
                    <strong className="text-foreground">অ্যাকাউন্ট তথ্য (ঐচ্ছিক):</strong> আপনি যদি প্ল্যাটফর্মে সাইন-ইন করেন, তবে কেবল আপনার ইমেইল ঠিকানা অ্যাকাউন্ট পরিচালনার জন্য সুরক্ষিত ডাটাবেজে সংরক্ষিত থাকে।
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="size-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>
                {isEn ? (
                  <>
                    <strong className="text-foreground">Contact Form Messages:</strong> Any message submitted via our Contact page is used solely to respond to your inquiry or evaluate feedback.
                  </>
                ) : (
                  <>
                    <strong className="text-foreground">যোগাযোগ ফর্ম ও বার্তা:</strong> আমাদের সাথে যোগাযোগ পেজের মাধ্যমে পাঠানো যেকোনো বার্তা কেবল প্রশ্নের উত্তর বা মতামত মূল্যায়নের কাজেই ব্যবহৃত হয়।
                  </>
                )}
              </span>
            </li>
          </ul>
        </section>

        {/* কুকিজ ও লোকাল ক্যাশিং */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground flex items-center gap-2">
            <Lock className="size-5 text-primary" />
            {isEn ? "3. Cookies & Offline Caching (PWA)" : "৩. কুকিজ ও অফলাইন ক্যাশিং (PWA)"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {isEn
              ? "To keep Qur'an Explorer ultra-fast and readable offline, we use Progressive Web App (PWA) caching and Service Workers to temporarily cache translations and audio locally on your device. Zero advertising or tracking cookies are used."
              : "কুরআন অন্বেষা ওয়েবসাইটটিকে বিদ্যুৎগতির এবং অফলাইনে পাঠযোগ্য করার জন্য আমরা প্রগ্রেসিভ ওয়েব অ্যাপ (PWA) এবং সার্ভিস ওয়ার্কার প্রযুক্তি ব্যবহার করি। এর মাধ্যমে ১১৪টি সূরার অনুবাদ ও অডিও ফাইল আপনার ডিভাইসের লোকাল ক্যাশে সাময়িকভাবে সংরক্ষিত হয়। কোনো প্রকার ট্র্যাকিং কুকি ব্যবহার করা হয় না।"}
          </p>
        </section>

        {/* থার্ড পার্টি সার্ভিস ও অডিও রিসোর্স */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground flex items-center gap-2">
            <EyeOff className="size-5 text-primary" />
            {isEn ? "4. External Audio & Font Resources" : "৪. বাহ্যিক রিসোর্স ও থার্ড-পার্টি"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {isEn
              ? "For authentic Qur'an recitations we stream from open audio CDNs (such as EveryAyah CDN), alongside self-hosted webfonts delivered over Cloudflare Edge under strict privacy and security headers."
              : "পবিত্র কুরআনের নির্ভরযোগ্য তেলাওয়াত প্লে করার জন্য আমরা উন্মুক্ত অডিও রিপোজিটরি (যেমন: EveryAyah CDN) এবং ফন্ট পরিবেশনের জন্য Google Fonts ব্যবহার করি। এই সেবাগুলো তাদের নিজস্ব স্ট্যান্ডার্ড প্রোটোকল অনুযায়ী পরিচালিত হয়।"}
          </p>
        </section>

        {/* ডেটা মুছে ফেলা বা নিয়ন্ত্রণ */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground flex items-center gap-2">
            <Bell className="size-5 text-primary" />
            {isEn ? "5. Your Control Over Your Data" : "৫. আপনার তথ্যের ওপর আপনার নিয়ন্ত্রণ"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {isEn
              ? "Because your local preferences, notes, and caches stay in your browser, you can clear browser storage or reset data in Settings at any time with a single click."
              : "যেহেতু আপনার ব্যক্তিগত নোট ও সেটিংস ব্রাউজারে থাকে, তাই যেকোনো সময় ব্রাউজারের হিস্ট্রি/ক্যাশ ক্লিয়ার করে বা অ্যাপের সেটিংস থেকে সমস্ত ডাটা এক ক্লিকে মুছে ফেলতে পারেন।"}
          </p>
        </section>

        {/* যোগাযোগ */}
        <section className="space-y-3 rounded-2xl border border-primary/20 bg-primary/[0.03] p-5 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground flex items-center gap-2">
            <Mail className="size-5 text-primary" />
            {isEn ? "6. Contact & Inquiries" : "৬. যোগাযোগ ও মতামত"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {isEn
              ? "If you have questions, suggestions, or privacy concerns, reach out directly to our team:"
              : "আমাদের গোপনীয়তা নীতি সম্পর্কিত কোনো প্রশ্ন, মতামত বা তথ্যের বিষয়ে জানতে সরাসরি আমাদের ডেভেলপমেন্ট টিমের সাথে যোগাযোগ করতে পারেন:"}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
            <a href="mailto:support@notabene.com" className="text-primary font-mono font-medium hover:underline">
              support@notabene.com
            </a>
            <span>•</span>
            <a href="mailto:contact@quraan.bd" className="text-primary font-mono font-medium hover:underline">
              contact@quraan.bd
            </a>
            <span>•</span>
            <Button asChild variant="outline" size="sm" className="h-7 text-xs">
              <Link to="/contact">{isEn ? "Contact Page" : "যোগাযোগ পেজ"}</Link>
            </Button>
          </div>
        </section>

      </div>
      </div>
    </div>
  );
}

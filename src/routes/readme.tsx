import { createFileRoute, Link } from "@tanstack/react-router";
import { getSurahSlugParam } from "@/lib/quranSlugs";
import React, { useState } from "react";
import { 
  BookOpen, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Cpu, 
  Compass, 
  Database, 
  Globe, 
  Server, 
  HardDrive, 
  Smartphone, 
  Download, 
  Check, 
  Copy, 
  ExternalLink, 
  Terminal, 
  Sliders, 
  CheckCircle2, 
  Activity, 
  Lock, 
  GitBranch, 
  Archive, 
  BookA, 
  Palette, 
  ArrowRight,
  Clock,
  Code2,
  Languages,
  FileText,
  Eye
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { toast } from "sonner";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { useIsAdmin } from "@/lib/auth";
import { formatNumberBn } from "@/lib/visitorTracker";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { Button } from "@/components/ui/button";
import { buildAboutPageSchema, buildBreadcrumbSchema } from "@/lib/seoSchema";

export const Route = createFileRoute("/readme")({
  head: () => ({
    meta: [
      { title: "অন্বেষা — প্ল্যাটফর্ম পরিচিতি, গবেষণা ও প্রযুক্তি ম্যানিফেস্টো | কুরআন অন্বেষা (Quran Explorer)" },
      {
        name: "description",
        content:
          "কুরআন অন্বেষার দর্শন, ১০টি ডিসপ্লে লেয়ার, প্রচলিত ও আধুনিক বিজ্ঞানভিত্তিক অনুবাদ, ৫-স্তরের ক্যাশিং এবং উচ্চগতির এজ আর্কিটেকচার রূপরেখা।",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.quraan.bd/readme" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "অন্বেষা — প্ল্যাটফর্ম পরিচিতি ও গবেষণা রূপরেখা" },
      {
        property: "og:description",
        content:
          "১০টি ডিসপ্লে লেয়ার, বিজ্ঞানভিত্তিক অনুবাদ, শব্দে শব্দে অর্থ ও ৫-স্তরের ক্যাশিং আর্কিটেকচার সম্বলিত কুরআন অন্বেষার পূর্ণাঙ্গ রূপরেখা।",
      },
      { property: "og:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:secure_url", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/readme" }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildAboutPageSchema({
            url: "https://www.quraan.bd/readme",
            name: "অন্বেষা — প্ল্যাটফর্ম পরিচিতি, গবেষণা ও প্রযুক্তি ম্যানিফেস্টো | কুরআন অন্বেষা",
            description:
              "কুরআন অন্বেষার দর্শন, ১০টি ডিসপ্লে লেয়ার, প্রচলিত ও আধুনিক বিজ্ঞানভিত্তিক অনুবাদ এবং এজ আর্কিটেকচার রূপরেখা।",
          })
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbSchema([
            { name: "হোম", url: "https://www.quraan.bd" },
            { name: "প্ল্যাটফর্ম পরিচিতি (অন্বেষা)", url: "https://www.quraan.bd/readme" },
          ])
        ),
      },
    ],
  }),
  component: ReadmePage,
});

function ReadmePage() {
  const { lang } = usePrefs();
  const { isAdmin } = useIsAdmin();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTier, setActiveTier] = useState<number>(1);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success(lang === "bn" ? "ক্লিপবোর্ডে কপি হয়েছে!" : "Copied to clipboard!");
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  // ১০টি ডিসপ্লে লেয়ার তালিকা (পরিচিতি ও অন্বেষা সমন্বিত)
  const layersList = [
    {
      num: "০১",
      num_en: "01",
      title_bn: "আরবি টেক্সট (Arabic Mushaf)",
      title_en: "Arabic Mushaf Text",
      desc_bn: "স্পষ্ট আরবি ফন্ট ও স্বাধীন ফন্ট সাইজ নিয়ন্ত্রণসহ মূল কুরআন পাঠ।",
      desc_en: "Crystal-clear Arabic script with independent font scaling.",
      badge: "কোর ভিত্তি",
      badge_en: "Core Foundation",
      icon: BookOpen,
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
    },
    {
      num: "০২",
      num_en: "02",
      title_bn: "শব্দে শব্দে অর্থ (Word-by-Word)",
      title_en: "Word by Word Meaning",
      desc_bn: "প্রতিটি শব্দের নিচে স্বতন্ত্র বাংলা অর্থ ও উচ্চারণ যাতে আরবি বোঝা সহজ হয়।",
      desc_en: "Precise word-by-word Bengali meanings and phonetics under each word.",
      badge: "শব্দকোষ",
      badge_en: "Lexicon",
      icon: BookA,
      color: "from-blue-500/20 to-cyan-500/10 border-blue-500/30",
    },
    {
      num: "০৩",
      num_en: "03",
      title_bn: "উচ্চারণ (Transliteration)",
      title_en: "Bengali Transliteration",
      desc_bn: "সহজে ও নির্ভুলভাবে পড়ার জন্য আয়াতের প্রমিত বাংলা উচ্চারণ নির্দেশিকা।",
      desc_en: "Standard transliteration for beginner readers.",
      badge: "সহায়ক",
      badge_en: "Companion",
      icon: Languages,
      color: "from-indigo-500/20 to-blue-500/10 border-indigo-500/30",
    },
    {
      num: "০৪",
      num_en: "04",
      title_bn: "১. ইসলামিক ফাউন্ডেশন অনুবাদ",
      title_en: "1. Islamic Foundation Translation",
      desc_bn: "ইসলামিক ফাউন্ডেশন বাংলাদেশ ভিত্তিক নির্ভরযোগ্য ও প্রমিত বাংলা অনুবাদ।",
      desc_en: "Authentic and standard Bengali translation by Islamic Foundation Bangladesh.",
      badge: "বাংলা মানদণ্ড",
      badge_en: "Bangla Standard",
      icon: CheckCircle2,
      color: "from-amber-500/20 to-yellow-500/10 border-amber-500/30",
    },
    {
      num: "০৫",
      num_en: "05",
      title_bn: "২. Marmaduke Pickthall অনুবাদ",
      title_en: "2. Marmaduke Pickthall Translation",
      desc_bn: "মুহাম্মদ মারমাডিউক পিকথল (Marmaduke Pickthall) রচিত বিশ্বখ্যাত প্রমিত ইংরেজি অনুবাদ।",
      desc_en: "World-renowned authentic English translation by Muhammad Marmaduke Pickthall.",
      badge: "পিকথল মানদণ্ড",
      badge_en: "Pickthall Standard",
      icon: Globe,
      color: "from-slate-500/20 to-zinc-500/10 border-slate-500/30",
    },
    {
      num: "০৬",
      num_en: "06",
      title_bn: "৩. আধুনিক বাংলা অনুবাদ",
      title_en: "3. Modern Bengali Translation",
      desc_bn: "আমাদের প্রাঞ্জল, সমসাময়িক ও সহজবোধ্য আধুনিক বাংলা অনুবাদ।",
      desc_en: "Contemporary, refined and highly accessible modern Bengali translation.",
      badge: "আধুনিক গবেষণা",
      badge_en: "Modern Research",
      icon: Sparkles,
      color: "from-teal-500/20 to-emerald-500/10 border-teal-500/30",
    },
    {
      num: "০৭",
      num_en: "07",
      title_bn: "৪. Modern English",
      title_en: "4. Modern English Translation",
      desc_bn: "আধুনিক ইংরেজি ভাষাভাষী পাঠকদের জন্য সমসাময়িক অনুবাদ ও ব্যাখ্যা।",
      desc_en: "Contemporary English translation optimized for modern context.",
      badge: "গবেষণা",
      badge_en: "Research",
      icon: FileText,
      color: "from-sky-500/20 to-blue-500/10 border-sky-500/30",
    },
    {
      num: "০৮",
      num_en: "08",
      title_bn: "অভিধান / Lexicon",
      title_en: "Quranic Lexicon & Roots",
      desc_bn: "শব্দকোষ, মূল ধাতু (Root Word) ও ব্যাকরণগত পূর্ণাঙ্গ ভাষাতাত্ত্বিক বিশ্লেষণ।",
      desc_en: "Comprehensive root word analysis and linguistic grammar breakdown.",
      badge: "ভাষাতত্ত্ব",
      badge_en: "Linguistics",
      icon: BookA,
      color: "from-purple-500/20 to-violet-500/10 border-purple-500/30",
    },
    {
      num: "০৯",
      num_en: "09",
      title_bn: "বিজ্ঞানভিত্তিক অর্থ ও গবেষণা",
      title_en: "Scientific Insights & Context",
      desc_bn: "অভিধানে মূল ধাতুর আধুনিক বিজ্ঞানভিত্তিক ব্যাখ্যা ও ঐতিহাসিক প্রেক্ষাপট।",
      desc_en: "Scientific perspectives and contextual discoveries linked to root words.",
      badge: "বিজ্ঞানভিত্তিক",
      badge_en: "Scientific",
      icon: Cpu,
      color: "from-pink-500/20 to-rose-500/10 border-pink-500/30",
    },
    {
      num: "১০",
      num_en: "10",
      title_bn: "আয়াত মেটা ডাটা (Topic Tags)",
      title_en: "Ayah Meta Data & Topics",
      desc_bn: "প্রতিটি আয়াতের নম্বরের পাশে বিষয়ভিত্তিক মেটা ডাটা ও প্রাসঙ্গিক টপিক ট্যাগ।",
      desc_en: "Contextual topic tags and thematic categorizations for every verse.",
      badge: "মেটা ডাটা",
      badge_en: "Metadata",
      icon: Sliders,
      color: "from-emerald-500/20 to-green-500/10 border-emerald-500/30",
    },
  ];

  const cachingTiers = [
    {
      tier: 1,
      badge: lang === "bn" ? "স্তর ১" : "Tier 1",
      name_bn: "ব্রাউজার মেমোরি / React Query RAM",
      name_en: "Browser Memory / React Query RAM",
      location_bn: "ক্লায়েন্ট র‍্যাম (Client RAM)",
      location_en: "Client RAM",
      latency: lang === "bn" ? "< ১ ms" : "< 1 ms",
      desc_bn: "যেকোনো সুরা বা পেজে ইতিপূর্বে ক্লিক করা থাকলে ব্রাউজার মেমোরি থেকে তাৎক্ষণিক ০ মিলিসেকেন্ডে বিদ্যুৎগতিতে রেন্ডার হয়।",
      desc_en: "Zero-latency in-memory cache for loaded data, ensuring immediate screen transitions.",
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
      icon: Zap,
    },
    {
      tier: 2,
      badge: lang === "bn" ? "স্তর ২" : "Tier 2",
      name_bn: "লোকাল স্টোরেজ / IndexedDB অফলাইন ক্যাশ",
      name_en: "Local Storage / IndexedDB Offline Cache",
      location_bn: "ক্লায়েন্ট ডিস্ক (Client Disk)",
      location_en: "Client Disk Storage",
      latency: lang === "bn" ? "~১ - ৩ ms" : "~1 - 3 ms",
      desc_bn: "ইন্টারনেট না থাকলেও ১১৪টি সুরার আরবি ও মৌলিক অর্থ ব্রাউজারের IndexedDB ডেটাবেজে সুরক্ষিত সংরক্ষিত থাকে।",
      desc_en: "Persistent offline storage keeping all 114 surahs available even when completely disconnected.",
      color: "from-blue-500/20 to-cyan-500/10 border-blue-500/40 text-blue-600 dark:text-blue-400",
      icon: HardDrive,
    },
    {
      tier: 3,
      badge: lang === "bn" ? "স্তর ৩" : "Tier 3",
      name_bn: "ক্লাউডফ্লেয়ার এজ CDN / Edge Workers",
      name_en: "Cloudflare Edge CDN / Edge Workers",
      location_bn: "বিশ্বব্যাপী ৩০০+ ডেটাসেন্টার",
      location_en: "300+ Edge Data Centers Globally",
      latency: lang === "bn" ? "~১০ - ২০ ms" : "~10 - 20 ms",
      desc_bn: "ব্যবহারকারীর নিকটবর্তী ক্লাউডফ্লেয়ার এজ সার্ভার থেকে স্ট্যাটিক ফাইল, প্রাক-রেন্ডার করা সুরা JSON ও অডিও ফাইল ডেলিভার করা হয়।",
      desc_en: "Globally distributed Nitro SSR and static asset cache near the user for blazing-fast TTFB.",
      color: "from-amber-500/20 to-orange-500/10 border-amber-500/40 text-amber-600 dark:text-amber-400",
      icon: Globe,
    },
    {
      tier: 4,
      badge: lang === "bn" ? "স্তর ৪" : "Tier 4",
      name_bn: "ক্লাউডফ্লেয়ার ডি১ (Cloudflare D1 SQLite Edge Database)",
      name_en: "Cloudflare D1 SQLite Edge Database",
      location_bn: "গ্লোবাল এজ নেটওয়ার্ক (0-2 ms)",
      location_en: "Global Edge Network (0-2 ms)",
      latency: lang === "bn" ? "~০ - ৫ ms" : "~0 - 5 ms",
      desc_bn: "মূল আর্টিকেল, ক্যাটাগরি, লেখক, নিউজলেটার ও সাইট কনফিগারেশন সরাসরি ক্লাউডফ্লেয়ার এজ D1 রিলেশনাল ডেটাবেজে সংরক্ষিত থাকে।",
      desc_en: "Ultra-fast serverless relational SQLite database running directly on Cloudflare Edge with zero cold start.",
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
      icon: Database,
    },
    {
      tier: 5,
      badge: lang === "bn" ? "স্তর ৫" : "Tier 5",
      name_bn: "আপস্ট্যাশ রেডিস ও ক্লাউড মিরর (Cache & Sync)",
      name_en: "Upstash Redis & Cloud Sync Mirror",
      location_bn: "সার্ভারলেস ইন-মেমোরি ও ক্লাউড ব্যাকআপ",
      location_en: "Serverless In-Memory REST & Backup Mirror",
      latency: lang === "bn" ? "~১৫ - ৫০ ms" : "~15 - 50 ms",
      desc_bn: "সার্ভারলেস কি-ভ্যালু ইন-মেমোরি ক্যাশ এবং ক্লাউড সুরক্ষার জন্য নির্ভরযোগ্য ব্যাকআপ স্তর।",
      desc_en: "Serverless key-value in-memory layer and resilient secondary cloud backup layer.",
      color: "from-purple-500/20 to-pink-500/10 border-purple-500/40 text-purple-600 dark:text-purple-400",
      icon: Server,
    },
  ];

  const dbTables = [
    { name: "public.profiles", desc_bn: "ব্যবহারকারী ও অ্যাডমিনদের সুরক্ষিত প্রোফাইল ডেটা", desc_en: "User & admin profile details" },
    { name: "public.user_roles", desc_bn: "অ্যাডমিন ও ইউজার রোল কন্ট্রোল (app_role enum)", desc_en: "RBAC role management" },
    { name: "public.verse_translations", desc_bn: "সুরা, আয়াত, ভাষা ও বিজ্ঞানভিত্তিক অনুবাদ ও নোট", desc_en: "Translations & research notes" },
    { name: "public.articles", desc_bn: "ব্লগ ও গবেষণা প্রবন্ধ (বহুভাষিক কন্টেন্ট)", desc_en: "Articles & scholarly posts" },
    { name: "public.comments", desc_bn: "আর্টিকেল কমেন্ট ও অনুমোদন স্ট্যাটাস", desc_en: "Comments with approval workflow" },
    { name: "public.bookmarks", desc_bn: "ব্যবহারকারীর নিজস্ব সংরক্ষিত বুকমার্কসমূহ", desc_en: "Personal verse bookmarks" },
    { name: "public.newsletter_subscribers", desc_bn: "নিউজলেটার সাবস্ক্রাইবার তালিকা", desc_en: "Newsletter subscriptions" },
    { name: "public.site_settings", desc_bn: "সাইট কনফিগারেশন (হেডার, ফুটার, সোশ্যাল, ক্যাশ ইত্যাদি)", desc_en: "Global site JSONB settings" },
    { name: "public.social_links", desc_bn: "সক্রিয় সোশ্যাল মিডিয়া প্রোফাইল লিংকসমূহ", desc_en: "Active social media channels" },
    { name: "public.quran_chapters", desc_bn: "১১৪ সুরার প্রামাণিক আরবি ও বাংলা মেটাডাটা", desc_en: "114 Surah meta registry" },
    { name: "public.quran_verses", desc_bn: "৬২৩৬ আয়াতের আরবি, উচ্চারণ ও মূল অনুবাদ", desc_en: "6236 verses corpus" },
    { name: "public.quran_words", desc_bn: "শব্দভিত্তিক ব্যুৎপত্তি, শব্দমূল ও ডিকশনারি ডেটা", desc_en: "Word-by-word lexical lexicon" },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-12 space-y-12 sm:space-y-16">
      
      {/* ১. শীর্ষ নোটিশ ও অন্বেষা দর্শন বক্স */}
      <div className="relative w-full max-w-4xl mx-auto rounded-3xl">
        <div
          className="sparkle-notice-card relative z-0 rounded-3xl border p-6 sm:p-8 text-center backdrop-blur-md transition-all duration-200 space-y-3.5"
          style={{
            borderColor: "var(--sparkle-border)",
            background: "var(--sparkle-bg)",
            boxShadow: "0 2px 16px var(--sparkle-glow)",
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold border border-primary/25 font-sans">
            <Compass className="size-3.5 text-primary" />
            <span>{lang === "bn" ? "অন্বেষা ম্যানিফেস্টো • ONNESHA & ARCHITECTURE" : "ONNESHA MANIFESTO • SYSTEM OVERVIEW"}</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center justify-center gap-2.5 font-sans"
            style={{ color: "var(--sparkle-text)" }}
          >
            <Sparkles className="size-6 shrink-0" style={{ color: "var(--sparkle-text)" }} />
            <span>{lang === "bn" ? "কুরআন অন্বেষা — প্ল্যাটফর্ম ও গবেষণা ম্যানিফেস্টো" : "Quran Explorer — Platform & Research Manifesto"}</span>
            <Sparkles className="size-6 shrink-0" style={{ color: "var(--sparkle-accent)" }} />
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-normal max-w-3xl mx-auto">
            {lang === "bn"
              ? "কুরআন অন্বেষা (quraan.bd) হলো আধুনিক বিজ্ঞান, ভাষাতাত্ত্বিক শব্দমূল (Root Words), শব্দে শব্দে ইন্টারলিনিয়ার অর্থ ও ক্লাউডফ্লেয়ার এজ আর্কিটেকচারে পরিচালিত একটি দ্রুতগতির উন্মুক্ত কুরআন গবেষণা প্ল্যাটফর্ম।"
              : "Quran Explorer (quraan.bd) is an ultra-fast, modern Quranic research platform built on Cloudflare Edge Workers, Upstash Serverless Redis, and Cloudflare D1 with scientific interlinear analysis."}
          </p>
        </div>
      </div>

      {/* ২. হিরো সেকশন ও লাইভ মেট্রিক ব্যাজ */}
      <div className="card-soft relative overflow-hidden rounded-3xl border border-border bg-card contain-paint transition-colors duration-300 p-6 sm:p-10 shadow-sm space-y-6">
        <PageHeroBackground alt="কুরআন অন্বেষা আর্কিটেকচার" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <QuranLogoBadge className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" iconClassName="size-8 sm:size-9" />
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight font-display">
                  {lang === "bn" ? "কুরআন অন্বেষা — Quran Explorer" : "Quran Explorer Platform"}
                </h1>
                <p className="text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 mt-0.5 font-medium">
                  {lang === "bn" 
                    ? "বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ ও কুরআন অন্বেষা প্ল্যাটফর্ম" 
                    : "A Scientific Research, Word-by-Word Interlinear & Qur'an Explorer Digital Platform"}
                </p>
              </div>
            </div>

            {/* লাইভ অ্যাকশন বাটনসমূহ */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to="/surah/$id"
                params={{ id: getSurahSlugParam(1) }}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition-all"
              >
                <BookOpen className="size-4" />
                <span>{lang === "bn" ? "কুরআন পাঠ" : "Read Quran"}</span>
              </Link>
              <Link
                to="/lexicon"
                className="inline-flex items-center gap-2 rounded-xl border border-[#c4aa82]/60 dark:border-border bg-card/90 px-3.5 py-2 text-xs sm:text-sm font-semibold text-foreground hover:bg-secondary transition-all"
              >
                <BookA className="size-4 text-primary" />
                <span>{lang === "bn" ? "শব্দকোষ" : "Lexicon"}</span>
              </Link>
              {isAdmin && (
                <a
                  href="https://github.com/kaalikolom-ux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-card/90 px-3 py-2 text-xs font-semibold text-primary hover:text-foreground hover:bg-secondary transition-all"
                  title={lang === "bn" ? "GitHub প্রোফাইল (শুধুমাত্র অ্যাডমিন)" : "GitHub Profile (Admin Only)"}
                >
                  <Code2 className="size-4 text-primary" />
                  <span>GitHub</span>
                  <ExternalLink className="size-3 opacity-60" />
                </a>
              )}
            </div>
          </div>

          {/* ব্যাজ ম্যাট্রিক্স */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 border-t border-border/60">
            <div className="rounded-xl border border-border/80 bg-card/90 dark:bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Domain</div>
              <div className="text-xs font-bold text-[#b88e58] dark:text-[#ecd599] truncate">quraan.bd</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/90 dark:bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">GTmetrix</div>
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Grade A (100%)</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/90 dark:bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Edge CDN</div>
              <div className="text-xs font-bold text-amber-600 dark:text-amber-400">Cloudflare 300+</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/90 dark:bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Redis Cache</div>
              <div className="text-xs font-bold text-purple-600 dark:text-purple-400">Upstash REST</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/90 dark:bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Database</div>
              <div className="text-xs font-bold text-teal-600 dark:text-teal-400">Cloudflare D1</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/90 dark:bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Runtime</div>
              <div className="text-xs font-bold text-blue-600 dark:text-blue-400">React 19 + Bun</div>
            </div>
          </div>
        </div>
      </div>

      {/* ৩. অনুবাদ পরিমার্জন ও ৪:৮২ সামঞ্জস্য নীতি */}
      <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-6 sm:p-8 space-y-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Sparkles className="size-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              {lang === "bn" ? "অনুবাদ পরিমার্জন ও ৪:৮২ সামঞ্জস্য নীতি" : "Translation Refinement & 4:82 Consistency Principle"}
            </h2>
            <span className="text-[11px] text-muted-foreground">
              {lang === "bn" ? "কুরআনের সার্বজনীন মানদণ্ড ও সামঞ্জস্য নীতি" : "Universal Quranic Criterion & Consistency Policy"}
            </span>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {lang === "bn"
            ? "আধুনিক ও বিজ্ঞানভিত্তিক এই অনুবাদগুলোর কাজ এখনও চলমান। আমাদের বিশ্বাস, পরিমার্জন, সংশোধন ও উন্নতির এই প্রক্রিয়া ভবিষ্যতেও অব্যাহত থাকবে। যদি কোনো অনুবাদ কুরআনের ৪:৮২ আয়াতের মূলভাবের সঙ্গে সাংঘর্ষিক হয়, তাহলে সেই অনুবাদ গ্রহণযোগ্য বলে বিবেচিত হবে না। এই বিষয়ে আপনার জ্ঞানভিত্তিক ও চিন্তাশীল পরামর্শ সবসময়ই আমরা সাদরে গ্রহণ করি।"
            : "The work on these modern, science-based translations is still ongoing. We believe that this process of revision, refinement, and improvement will continue over time. If any translation contradicts the core essence of verse 4:82 [of the Quran], it will be considered invalid. In this regard, your thoughtful, knowledge-based suggestions and feedback are always warmly welcomed."}
        </p>
      </div>

      {/* ৪. ১০টি স্বাধীন ডিসপ্লে লেয়ার গ্যালারি */}
      <div className="space-y-6">
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
            <Layers className="size-3.5" />
            <span>{lang === "bn" ? "১০টি ডিসপ্লে লেয়ার" : "10 Display Layers"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center justify-center gap-2.5">
            <Layers className="size-6 text-primary" />
            <span>{lang === "bn" ? "১০টি স্বাধীন ডিসপ্লে লেয়ার গ্যালারি" : "10 Independent Display Layers"}</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {lang === "bn"
              ? "আপনার প্রয়োজন ও পছন্দ অনুযায়ী প্রতিটি অংশকে স্বাধীনভাবে চালু বা বন্ধ করে পড়ার পূর্ণ স্বাধীনতা।"
              : "Customize your reading experience by toggling independent display layers."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {layersList.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.num}
                className={`relative flex flex-col justify-between rounded-2xl border p-4 sm:p-5 bg-card hover:shadow-md transition-all duration-200 ${layer.color}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center size-7 rounded-lg bg-accent/85 dark:bg-background/80 font-mono text-xs font-bold text-foreground border border-border/60">
                      {lang === "en" ? layer.num_en : layer.num}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {lang === "en" ? layer.badge_en : layer.badge}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                      <Icon className="size-4 text-primary shrink-0" />
                      <span>{lang === "bn" ? layer.title_bn : layer.title_en}</span>
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {lang === "bn" ? layer.desc_bn : layer.desc_en}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ৫. অনুবাদ ও গবেষণা কাঠামোর তুলনামূলক বিশ্লেষণ */}
      <div className="space-y-6">
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold border border-amber-500/20">
            <BookOpen className="size-3.5" />
            <span>{lang === "bn" ? "অনুবাদ গবেষণা" : "Translation Framework"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center justify-center gap-2.5">
            <BookOpen className="size-6 text-primary" />
            <span>{lang === "bn" ? "অনুবাদ ও গবেষণা কাঠামোর তুলনা" : "Translation & Research Matrix"}</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {lang === "bn"
              ? "প্রচলিত অনুবাদের পাশাপাশি আমাদের আধুনিক ও বিজ্ঞানভিত্তিক গবেষণার তুলনামূলক রূপরেখা।"
              : "Comparison between classical standards and our contemporary scientific research."}
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/60 text-foreground font-bold">
                  <th className="p-3.5 sm:p-4">{lang === "bn" ? "লেয়ারের নাম" : "Layer"}</th>
                  <th className="p-3.5 sm:p-4">{lang === "bn" ? "অনুবাদ শৈলী ও বৈশিষ্ট্য" : "Style & Focus"}</th>
                  <th className="p-3.5 sm:p-4">{lang === "bn" ? "উৎস / মানদণ্ড" : "Source Reference"}</th>
                  <th className="p-3.5 sm:p-4">{lang === "bn" ? "উপযুক্ত পাঠক" : "Target Audience"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-muted-foreground">
                <tr className="hover:bg-muted/20 transition-colors">
                  <td className="p-3.5 sm:p-4 font-semibold text-foreground flex items-center gap-2">
                    <span className="size-2 rounded-full bg-amber-500" />
                    {lang === "bn" ? "ইসলামিক ফাউন্ডেশন / Marmaduke Pickthall" : "Islamic Foundation / Marmaduke Pickthall"}
                  </td>
                  <td className="p-3.5 sm:p-4 leading-relaxed">
                    {lang === "bn"
                      ? "শব্দার্থের ঐতিহ্যবাহী আক্ষরিক রূপ ও ক্লাসিক্যাল প্রমিত বাক্যবিন্যাস।"
                      : "Traditional literal phrasing and classical scholarship."}
                  </td>
                  <td className="p-3.5 sm:p-4 font-medium text-foreground">
                    {lang === "en" ? "Islamic Foundation Bangladesh / Marmaduke Pickthall" : "ইসলামিক ফাউন্ডেশন বাংলাদেশ / Marmaduke Pickthall"}
                  </td>
                  <td className="p-3.5 sm:p-4">
                    {lang === "bn" ? "সাধারণ তিলাওয়াত ও ঐতিহ্যগত পাঠ" : "General recitation & traditional study"}
                  </td>
                </tr>

                <tr className="hover:bg-muted/20 transition-colors bg-primary/2">
                  <td className="p-3.5 sm:p-4 font-semibold text-primary flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    {lang === "bn" ? "কুরআন অন্বেষা" : "Qur'an Explorer"}
                  </td>
                  <td className="p-3.5 sm:p-4 leading-relaxed text-foreground">
                    {lang === "bn"
                      ? "সহজ, প্রাঞ্জল ও গতিশীল বাক্য যা সমসাময়িক ভাষায় কুরআনের মূল বার্তা স্পষ্ট করে।"
                      : "Fluid, contemporary language making core messages crystal clear."}
                  </td>
                  <td className="p-3.5 sm:p-4 font-medium text-foreground">
                    {lang === "bn" ? "আলম এম. (Alam M)" : "Alam M"}
                  </td>
                  <td className="p-3.5 sm:p-4 font-medium text-emerald-600 dark:text-emerald-400">
                    {lang === "bn" ? "নতুন প্রজন্ম ও গভীর ভাবার্থ সন্ধানকারী" : "Next generation & conceptual readers"}
                  </td>
                </tr>

                <tr className="hover:bg-muted/20 transition-colors">
                  <td className="p-3.5 sm:p-4 font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-2">
                    <span className="size-2 rounded-full bg-purple-500" />
                    {lang === "bn" ? "বিজ্ঞানভিত্তিক অর্থ (Scientific)" : "Scientific Meanings"}
                  </td>
                  <td className="p-3.5 sm:p-4 leading-relaxed">
                    {lang === "bn"
                      ? "মূল আরবি ধাতুর বৈজ্ঞানিক, মহাজাগতিক ও জীববৈচিত্র্যমূলক গভীর অর্থ বিশ্লেষণ।"
                      : "Root word cosmological, biological, and natural science alignments."}
                  </td>
                  <td className="p-3.5 sm:p-4 font-medium text-foreground">
                    {lang === "en" ? "Quranic Lexicon & Modern Research" : "কুরআনিক লেক্সিকন ও আধুনিক গবেষণা"}
                  </td>
                  <td className="p-3.5 sm:p-4">
                    {lang === "bn" ? "গবেষক, চিন্তাবিদ ও বিজ্ঞানমনস্ক পাঠক" : "Researchers, scholars & rational thinkers"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ৬. ৫-স্তরের ক্যাশিং আর্কিটেকচার (Interactive 5-Tier Caching Visualizer) */}
      <div className="space-y-6">
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
            <Activity className="size-3.5" />
            <span>{lang === "bn" ? "গতি ও অপ্টিমাইজেশন মডেল" : "Ultra-Low Latency Pipeline"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center justify-center gap-2">
            <Zap className="size-6 text-amber-500" />
            <span>{lang === "bn" ? "৫-স্তরের সমন্বিত ক্যাশিং আর্কিটেকচার" : "5-Tier Multi-Level Caching Architecture"}</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {lang === "bn"
              ? "সাইটের সর্বোচ্চ গতি ও ডেটাবেজ ওভারহেড শূন্যে নামাতে ৫টি ধাপে ডেটা ক্যাশ ও পরিবেশন করা হয়।"
              : "Five interconnected caching layers guaranteeing ~15-30ms global latency and zero database saturation."}
          </p>
        </div>

        {/* ইন্টারঅ্যাক্টিভ লেয়ার কার্ডস */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {cachingTiers.map((tier) => {
            const Icon = tier.icon;
            const isSelected = activeTier === tier.tier;
            return (
              <button
                key={tier.tier}
                type="button"
                onClick={() => setActiveTier(tier.tier)}
                className={`text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "border-primary shadow-md bg-primary/5 ring-2 ring-primary/30"
                    : "border-border/80 bg-card hover:border-border hover:bg-muted/40"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {tier.badge}
                    </span>
                    <Icon className="size-4 text-primary" />
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm text-foreground line-clamp-2">
                    {lang === "bn" ? tier.name_bn : tier.name_en}
                  </h3>
                </div>
                <div className="pt-3 border-t border-border/50 mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground font-medium">
                    {lang === "en" ? "Latency:" : "লেটেন্সি:"}
                  </span>
                  <span className="text-xs font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                    {tier.latency}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* নির্বাচিত লেয়ারের বিস্তারিত ডায়াগ্রাম বক্স */}
        {(() => {
          const current = cachingTiers.find((t) => t.tier === activeTier) || cachingTiers[0];
          const CurrentIcon = current.icon;
          return (
            <div className={`rounded-2xl border bg-linear-to-r ${current.color} p-5 sm:p-6 transition-all duration-300 card-hover-transparent`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="size-11 rounded-xl bg-background/90 shadow-xs border border-border flex items-center justify-center shrink-0">
                    <CurrentIcon className="size-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary flex items-center gap-1.5">
                      <span>{current.badge}</span>
                      <span>•</span>
                      <span>{lang === "bn" ? current.location_bn : current.location_en}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-foreground">
                      {lang === "bn" ? current.name_bn : current.name_en}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-background/90 px-3.5 py-1.5 rounded-xl border border-border shrink-0 shadow-xs">
                  <Clock className="size-4 text-emerald-500" />
                  <span className="text-xs font-semibold text-muted-foreground">{lang === "bn" ? "প্রত্যাশিত গতি:" : "Latency:"}</span>
                  <span className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">{current.latency}</span>
                </div>
              </div>

              <p className="mt-3.5 text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                {lang === "bn" ? current.desc_bn : current.desc_en}
              </p>
            </div>
          );
        })()}

        {/* ক্যাশিং টেবিল সামারি */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs">
          <div className="px-4 py-3 bg-muted/50 border-b border-border text-xs font-bold text-foreground flex items-center justify-between">
            <span>{lang === "bn" ? "ক্যাশিং লেয়ার সারসংক্ষেপ ও অবস্থান" : "Caching Layers Technical Summary"}</span>
            <span className="text-[11px] font-normal text-muted-foreground">{lang === "bn" ? "৫টি সমন্বিত স্তর" : "5 Integrated Tiers"}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-muted/30 text-muted-foreground border-b border-border">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">{lang === "bn" ? "লেয়ার" : "Tier"}</th>
                  <th className="px-4 py-2.5 font-semibold">{lang === "bn" ? "অবস্থান" : "Location"}</th>
                  <th className="px-4 py-2.5 font-semibold">{lang === "bn" ? "লেটেন্সি" : "Latency"}</th>
                  <th className="px-4 py-2.5 font-semibold">{lang === "bn" ? "ভূমিকা" : "Core Role"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {cachingTiers.map((t) => (
                  <tr key={t.tier} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-2.5 font-bold text-foreground">{lang === "bn" ? t.name_bn : t.name_en}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{lang === "bn" ? t.location_bn : t.location_en}</td>
                    <td className="px-4 py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">{t.latency}</td>
                    <td className="px-4 py-2.5 text-foreground/80">{lang === "bn" ? t.desc_bn : t.desc_en}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ৭. আমাদের কোর নীতি ও সিকিউরিটি */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5 space-y-2.5 shadow-xs">
          <div className="size-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="size-5" />
          </div>
          <h3 className="text-base font-bold text-foreground">
            {lang === "bn" ? "ডেটা নির্ভুলতার গ্যারান্টি" : "Immutable Data Integrity"}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "bn"
              ? "১১৪টি সুরার মূল পাঠ্য গিট-ব্যাকড স্ট্যাটিক সোর্সে সংরক্ষিত। ডাটাবেজের যেকোনো পরিস্থিতিতেও কুরআনের মূল টেক্সট অক্ষত থাকে।"
              : "Core Quran text is backed by version-controlled static structures guaranteeing zero corruption."}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 space-y-2.5 shadow-xs">
          <div className="size-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Zap className="size-5" />
          </div>
          <h3 className="text-base font-bold text-foreground">
            {lang === "bn" ? "১.০০ সেকেন্ডে আল্ট্রাফাস্ট স্পিড" : "Edge-Accelerated Speed"}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "bn"
              ? "ক্লাউডফ্লেয়ার এজ নেটওয়ার্কের মাধ্যমে পরিচালিত হওয়ায় পৃথিবীর যেকোনো প্রান্ত থেকে গড়ে ১.০০ সেকেন্ডের মধ্যে দ্রুততম পেজ লোড সম্পন্ন হয়।"
              : "Delivered via Cloudflare Global Edge CDN ensuring instantaneous page loads within ~1.00 second."}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 space-y-2.5 shadow-xs">
          <div className="size-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
            <Eye className="size-5" />
          </div>
          <h3 className="text-base font-bold text-foreground">
            {lang === "bn" ? "চক্ষু-বান্ধব পাঠাভিজ্ঞতা" : "Reader-Centric Design"}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "bn"
              ? "মুসহাফ সেপিয়া ও ডীপ চারকোল ডার্ক মোডের মাধ্যমে দীর্ঘ সময় একটানা পড়ার পূর্ণ স্বাচ্ছন্দ্য।"
              : "Eye-comfort themes including Mushaf Sepia and Deep Charcoal for effortless study."}
          </p>
        </div>
      </div>

      {/* ৮. প্রধান সুবিধাসমূহ ও ফিচার ম্যাট্রিক্স (Features Matrix) */}
      <div className="space-y-6">
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold border border-blue-500/20">
            <Sparkles className="size-3.5" />
            <span>{lang === "bn" ? "প্ল্যাটফর্ম ফিচারসমূহ" : "Platform Feature Suite"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center justify-center gap-2">
            <Layers className="size-6 text-blue-500" />
            <span>{lang === "bn" ? "প্রধান সুবিধাসমূহ ও ফিচার ম্যাট্রিক্স" : "Key Facilities & Feature Matrix"}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* কার্ড ১: আধুনিক কুরআন স্টাডি ও রিডিং সিস্টেম */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-3.5 shadow-xs hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <BookOpen className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {lang === "bn" ? "১. আধুনিক কুরআন স্টাডি ও রিডিং স্যুট" : "1. Quran Study & Reading Suite"}
                </h3>
                <span className="text-[11px] text-muted-foreground">Quran Study Suite (114 Surahs, 6236 Verses)</span>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "শব্দে শব্দে অর্থ (Word-by-Word)" : "Word-by-Word Interlinear"}</strong>: {lang === "en" ? "Grammatical role, root word, and contextual meaning for every Arabic word." : "প্রতিটি স্বতন্ত্র শব্দের ব্যাকরণগত অবস্থান, শব্দমূল ও শব্দভিত্তিক অর্থ।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "বিজ্ঞানভিত্তিক ভাবার্থ" : "Scientific Meanings"}</strong>: {lang === "en" ? "Refined cosmic & scientific meanings grounded in modern linguistic research." : "আধুনিক বিজ্ঞান ও সমসাময়িক গবেষণার আলোকে অন্তর্নিহিত ভাবার্থ।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "১৫টি ডিসপ্লে লেয়ার পারমিশন সুইচ" : "15 Display Layers"}</strong>: {lang === "en" ? "Independently toggle Arabic, translations, transliteration, notes, and lexicon layers." : "আরবি, অনুবাদ, উচ্চারণ, নোট ও লেক্সিকন পৃথকভাবে অন/অফ নিয়ন্ত্রণ।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "দ্বৈত অডিও প্লেয়ার ও সিঙ্কড হাইলাইটার" : "Dual Audio Sync Player"}</strong>: {lang === "en" ? "Auto-scrolling verse-by-verse recitation sync with Mishary Alafasy & Bengali audio." : "মিশারি রশিদ আল-আফাসি ও বাংলা পাঠের আয়াত-বাই-আয়াত অটো-স্ক্রোল।"}</span>
              </li>
            </ul>
          </div>

          {/* কার্ড ২: আরবি শব্দকোষ ও লেক্সিকন ইঞ্জিন */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-3.5 shadow-xs hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                <BookA className="size-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {lang === "bn" ? "২. আরবি শব্দকোষ ও লেক্সিকন ইঞ্জিন" : "2. Arabic Lexicon & Root Engine"}
                </h3>
                <span className="text-[11px] text-muted-foreground">1700+ Quranic Roots & Morphology (/lexicon)</span>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-purple-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "১৭০০+ কুরআনিক শব্দমূল (Roots)" : "1700+ Roots"}</strong>: {lang === "en" ? "Alphabetical Arabic trilateral root dictionary with detailed morphology." : "কুরআনে ব্যবহৃত মূল ধাতুর বর্ণানুক্রমিক ব্যাকরণগত ডিকশনারি।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-purple-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "রূপতাত্ত্বিক ডেরিভেটিভস" : "Morphological Forms"}</strong>: {lang === "en" ? "Derived verbs, nouns, and grammatical patterns analyzed for each root." : "প্রতিটি শব্দমূল থেকে গঠিত বিভিন্ন ক্রিয়াপদ ও বিশেষ্য রূপের বিশ্লেষণ।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-purple-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "আয়াত ক্রস-রেফারেন্সিং" : "Verse Cross-References"}</strong>: {lang === "en" ? "Full concordance mapping of every verse where a root appears across the Quran." : "পুরো কুরআনে কোন শব্দমূল কতবার ব্যবহৃত হয়েছে তার পূর্ণাঙ্গ ম্যাপিং।"}</span>
              </li>
            </ul>
          </div>

          {/* কার্ড ৩: ওয়ার্ডপ্রেস-গ্রেড অ্যাডমিন ড্যাশবোর্ড */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-3.5 shadow-xs hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0">
                <Sliders className="size-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {lang === "bn" ? "৩. ওয়ার্ডপ্রেস-গ্রেড অ্যাডমিন ড্যাশবোর্ড" : "3. WordPress-Grade Admin CMS"}
                </h3>
                <span className="text-[11px] text-muted-foreground">Full Administrative Control (/admin)</span>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-teal-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "হেডার ও ফুটার সেটিংস" : "Header & Footer Settings"}</strong>: {lang === "en" ? "Manage site titles, sticky header, announcement bar, and footer social links." : <>শিরোনাম, ট্যাগলাইন, স্টিকি হেডার, ঘোষণা বার ও <strong>ফুটার বাম কলামে সোশ্যাল আইকন প্রদর্শন সুইচ</strong>।</>}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-teal-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "সোশ্যাল মিডিয়া সেটিংস" : "Social Media Settings"}</strong>: {lang === "en" ? "Post sharing toggles, footer social toggles, and 10+ social channel links." : "পোস্টের নিচে শেয়ার টগল, ফুটার সোশ্যাল টগল ও ১০টি প্ল্যাটফর্মের লিংক রিপিটার।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-teal-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "ইন-লাইন আয়াত এডিটর ও সিএমএস" : "Inline Editor & CMS"}</strong>: {lang === "en" ? "Direct in-page Ayah translation editor modal and TipTap rich-text publishing CMS." : "পেজ থেকেই সরাসরি আয়াত অনুবাদ এডিটের সুরক্ষিত মোডাল ও TipTap রিচ টেক্সট এডিটর।"}</span>
              </li>
            </ul>
          </div>

          {/* কার্ড ৪: পোস্ট সোশ্যাল শেয়ার ও ২টি থিম */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-3.5 shadow-xs hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
                <Palette className="size-5 text-rose-600 dark:text-rose-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {lang === "bn" ? "৪. পোস্ট সোশ্যাল শেয়ার ও ২টি রিডার থিম" : "4. Social Sharing & 2 Reading Themes"}
                </h3>
                <span className="text-[11px] text-muted-foreground">SocialShareBar, Themes & Search</span>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "পোস্ট সোশ্যাল শেয়ার বার" : "Social Sharing Bar"}</strong>: {lang === "en" ? "Share directly to Facebook, X, WhatsApp, Telegram, LinkedIn, Web Share API & Copy Link." : "Facebook, X, WhatsApp, Telegram, LinkedIn, Web Share API ও কপি লিংক।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "২টি বিশেষায়িত রিডার থিম" : "2 Reader Themes"}</strong>: {lang === "en" ? "Champagne Gold Light & Obsidian Black Dark." : "Mushaf Sepia ও Deep Charcoal।"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "স্মার্ট গ্লোবাল সার্চ (⌘K)" : "Global Search (⌘K)"}</strong>: {lang === "en" ? "Instant fuzzy search across Surahs, Ayahs, roots, and articles." : "সুরা, আয়াত ও আর্টিকেলের মুহূর্তের মধ্যে ফাজি সার্চ।"}</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ৯. অ্যান্ড্রয়েড অ্যাপ ও অফলাইন সাপোর্ট (PWA & APK v7.0.10) */}
      <div className="rounded-3xl border border-emerald-500/30 bg-linear-to-r from-emerald-500/10 via-teal-500/5 to-background p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm card-hover-transparent">
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400">
            <Smartphone className="size-7" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
              <span>QURAAN.BD APK v7.0.10</span>
              <span>•</span>
              <span>PWA Ready</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              {lang === "bn" ? "মোবাইল ও অ্যান্ড্রয়েড অ্যাপ সাপোর্ট (QURAAN.BD)" : "Android Native App & PWA (QURAAN.BD)"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {lang === "bn"
                ? "কোন ইন্টারনেট ছাড়াই ১১৪ সূরার গোপন অফলাইন অডিও ভল্ট ও কাস্টম অডিও ইম্পোর্ট সুবিধাসহ QURAAN-BD-v7.0.10.apk এবং ব্রাউজার PWA।"
                : "Install directly from browser as a PWA, or download QURAAN-BD-v7.0.10.apk (1.20 MB, Android 5–17)."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="/downloads/QURAAN-BD-v7.0.10.apk"
            download="QURAAN-BD-v7.0.10.apk"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all"
          >
            <Download className="size-4" />
            <span>{lang === "bn" ? "QURAAN.BD APK (v7.0.10)" : "Download APK (v7.0.10)"}</span>
          </a>
          <Link
            to="/download"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:bg-secondary transition-all"
          >
            <span>{lang === "bn" ? "ডাউনলোড সেন্টার" : "Download Center"}</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      {/* ১০. ডেটাবেজ স্কিমা ও সিকিউরিটি মডেল (RLS) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-border pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
              <Lock className="size-5 text-emerald-500" />
              <span>{lang === "bn" ? "ডেটাবেজ স্কিমা ও সিকিউরিটি মডেল (RLS)" : "Database Schema & Security (Supabase RLS)"}</span>
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {lang === "bn" 
                ? "পোস্টগ্রেস ডেটাবেজের প্রতিটি টেবিল কঠোর Row-Level Security পলিসির আওতায় সম্পূর্ণ সুরক্ষিত।" 
                : "All database tables are governed by strict PostgreSQL Row-Level Security policies."}
            </p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            {lang === "bn" ? "১২টি সুরক্ষিত টেবিল" : "12 Protected Tables"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {dbTables.map((table) => (
            <div key={table.name} className="rounded-xl border border-border bg-card p-3.5 space-y-1 card-hover-transparent">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-primary truncate">{table.name}</span>
                <ShieldCheck className="size-3.5 text-emerald-500 shrink-0" />
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                {lang === "bn" ? table.desc_bn : table.desc_en}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ১১. প্রযুক্তিগত স্ট্যাক (Technology Stack) */}
      <div className="space-y-4">
        <div className="border-b border-border pb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            <Cpu className="size-5 text-primary" />
            <span>{lang === "bn" ? "প্রযুক্তিগত স্ট্যাক (Technology Stack)" : "Technology Stack & Tooling"}</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Framework</span>
            <div className="font-bold text-foreground">React 19 + Vite</div>
            <p className="text-[11px] text-muted-foreground">Frontend core & bundler</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">SSR & Router</span>
            <div className="font-bold text-foreground">TanStack Start + Nitro</div>
            <p className="text-[11px] text-muted-foreground">Server-side rendering</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">State & Cache</span>
            <div className="font-bold text-foreground">TanStack Query v5</div>
            <p className="text-[11px] text-muted-foreground">IndexedDB persister</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Styling</span>
            <div className="font-bold text-foreground">Tailwind CSS 4</div>
            <p className="text-[11px] text-muted-foreground">Utility-first styling</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">In-Memory Cache</span>
            <div className="font-bold text-foreground">Upstash Redis</div>
            <p className="text-[11px] text-muted-foreground">REST-based serverless</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Database</span>
            <div className="font-bold text-foreground">Cloudflare D1 + Supabase</div>
            <p className="text-[11px] text-muted-foreground">Dual relational engines</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Edge CDN</span>
            <div className="font-bold text-foreground">Cloudflare Workers</div>
            <p className="text-[11px] text-muted-foreground">Global Edge Network</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1 card-hover-transparent">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Rich Text Editor</span>
            <div className="font-bold text-foreground">TipTap + ProseMirror</div>
            <p className="text-[11px] text-muted-foreground">Markdown & HTML CMS</p>
          </div>
        </div>
      </div>

      {/* ১২. লোকাল সেটআপ ও ব্যাকআপ পাইপলাইন (Admin Only) */}
      {isAdmin && (
        <div className="space-y-4 rounded-3xl border border-primary/25 bg-card/60 p-5 sm:p-7 shadow-sm">
          <div className="border-b border-border pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                  <Terminal className="size-5 text-primary" />
                  <span>{lang === "bn" ? "লোকাল রান ও স্বয়ংক্রিয় ব্যাকআপ পলিসি" : "Local Development & Backup Pipeline"}</span>
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 inline-flex items-center gap-1">
                  <Lock className="size-2.5" />
                  <span>{lang === "bn" ? "শুধুমাত্র অ্যাডমিন ভিউ (ভিজিটরদের জন্য সম্পূর্ণ লুকানো)" : "Admin Privileged • Hidden from Visitors"}</span>
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                Unified Backups (.bundle & .zip)
              </span>
            </div>
          </div>

          {/* টার্মিনাল কোড ব্লক */}
          <div className="rounded-2xl border border-border bg-[#18181b] text-[#f4f4f5] p-4 sm:p-5 font-mono text-xs space-y-3 relative shadow-md">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="size-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="size-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-[11px] text-white/50 ml-2">bash terminal</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(`git clone https://github.com/kaalikolom-ux/quran-explore-pro-5574.git\ncd quran-explore-pro-5574\nbun install\nbun run dev`, "setup-cmd")}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] transition-colors cursor-pointer"
              >
                {copiedKey === "setup-cmd" ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
                <span>{copiedKey === "setup-cmd" ? (lang === "bn" ? "কপি হয়েছে" : "Copied") : (lang === "bn" ? "কমান্ড কপি" : "Copy Command")}</span>
              </button>
            </div>

            <div className="space-y-1.5 text-emerald-400">
              <div><span className="text-white/40">{lang === "en" ? "# 1. Clone the repository" : "# ১. রিপোজিটরি ক্লোন করুন"}</span></div>
              <div className="text-white">git clone https://github.com/kaalikolom-ux/quran-explore-pro-5574.git</div>
              <div className="text-white">cd quran-explore-pro-5574</div>
              <div className="pt-2"><span className="text-white/40">{lang === "en" ? "# 2. Install dependencies & start server" : "# ২. ডিপেন্ডেন্সি ইনস্টল ও সার্ভার চালু করুন"}</span></div>
              <div className="text-white">bun install</div>
              <div className="text-white">bun run dev</div>
              <div className="pt-2"><span className="text-white/40">{lang === "en" ? "# 3. Deploy to Cloudflare Edge" : "# ৩. ক্লাউডফ্লেয়ার এজে ডেপ্লয় করুন"}</span></div>
              <div className="text-white">node ./scripts/deploy-cloudflare.mjs</div>
            </div>
          </div>

          {/* ব্যাকআপ পলিসি কার্ড */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5 card-hover-transparent">
              <div className="flex items-center gap-2 text-primary font-bold text-xs">
                <GitBranch className="size-4" />
                <span>Git Remote Branch</span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                {lang === "bn"
                  ? <>প্রতিটি বিল্ডের সময় <code>cf-build-&lt;build&gt;-&lt;day&gt;-&lt;date&gt;_&lt;time&gt;</code> ফরম্যাটে রিমোট গিট ব্রাঞ্চ সংরক্ষণ।</>
                  : <>Remote git branch preserved on each build matching <code>cf-build-&lt;build&gt;-&lt;day&gt;-&lt;date&gt;_&lt;time&gt;</code>.</>}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5 card-hover-transparent">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                <Archive className="size-4" />
                <span>Git Bundle Archive (.bundle)</span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                {lang === "bn"
                  ? "সম্পূর্ণ গিট ইতিহাস ও সব কমিট একক ফাইলেই অফলাইনে রিস্টোরযোগ্য বান্ডল হিসেবে ব্যাকআপ।"
                  : "Full offline git bundle archive preserving all commit history in a single standalone file."}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5 card-hover-transparent">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs">
                <Download className="size-4" />
                <span>Source Code Zip (.zip)</span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                {lang === "bn"
                  ? "ডাটাবেজ স্কিমা, সিড ও সম্পূর্ণ সোর্স কোডের কম্প্রেসড পোর্টেবল জিপ আর্কাইভ।"
                  : "Compressed portable ZIP archive of schema, seeds, and source code."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ১৩. কল টু অ্যাকশন ও প্ল্যাটফর্ম সমাপনী */}
      <div className="rounded-3xl border border-border bg-linear-to-r from-card via-muted/30 to-card p-6 sm:p-10 text-center space-y-5 shadow-xs card-hover-transparent">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
          {lang === "bn" ? "আজই শুরু হোক আপনার কুরআন অন্বেষা" : "Begin Your Quranic Journey Today"}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
          {lang === "bn"
            ? "আপনার সুবিধামতো সুরার তালিকা ব্রাউজ করুন অথবা সেটিংস থেকে ডিসপ্লে লেয়ারগুলো নিজের মতো সাজিয়ে নিন।"
            : "Browse surahs with full translation control or customize your display layers in settings."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button asChild size="default" className="text-xs h-9 px-5">
            <Link to="/">
              <BookOpen className="size-4 mr-1.5" />
              {lang === "bn" ? "কুরআন পাঠ শুরু করুন" : "Explore Quran"}
            </Link>
          </Button>
          <Button asChild variant="outline" size="default" className="text-xs h-9 px-5">
            <Link to="/settings">
              <Sliders className="size-4 mr-1.5" />
              {lang === "bn" ? "সেটিংস কাস্টমাইজ করুন" : "Customize Settings"}
            </Link>
          </Button>
          <Button asChild variant="ghost" size="default" className="text-xs h-9 px-5">
            <Link to="/contact">
              {lang === "bn" ? "যোগাযোগ ও মতামত" : "Contact Us"}
              <ArrowRight className="size-3.5 ml-1.5" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="default" className="text-xs h-9 px-5 border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20">
            <Link to="/download">
              <Download className="size-3.5 mr-1.5" />
              {lang === "bn" ? "অফলাইন অ্যাপ (APK)" : "Offline App (APK)"}
            </Link>
          </Button>
        </div>

        {/* অ্যাপ ক্রিয়েটর, ডেভেলপার ও প্রকাশনা তথ্য */}
        <div className="pt-5 border-t border-border/60 flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 font-medium">
            <span>App: <strong className="text-foreground">{lang === "en" ? "Quran Explorer" : "কুরআন অন্বেষা (Quran Explorer)"}</strong></span>
            <span>•</span>
            <span>Developer & Publisher: <strong className="text-foreground">quraan bd</strong></span>
            <span>•</span>
            <span>Creator: <Link to="/authors/$id" params={{ id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1" }} className="text-primary hover:underline font-bold">Alam M</Link></span>
            <span>•</span>
            <span>Package: <code className="bg-muted px-1.5 py-0.5 rounded text-[11px] font-mono text-primary">com.notabene.quranexplorer</code></span>
            <span>•</span>
            <span>Version: <strong className="text-foreground">{lang === "en" ? "4.0.0 (Dual Support)" : "4.0.0 (ডুয়েল সাপোর্ট)"}</strong></span>
          </div>
          <div className="text-[11px] text-muted-foreground pt-1">
            © {new Date().getFullYear()} <strong>quraan bd</strong>. All rights reserved. Developed by quraan bd • Support: <a href="mailto:contact@quraan.bd" className="text-primary hover:underline">contact@quraan.bd</a>
          </div>
        </div>
      </div>

    </div>
  );
}

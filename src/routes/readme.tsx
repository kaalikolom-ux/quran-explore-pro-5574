import { createFileRoute, Link } from "@tanstack/react-router";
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
  Share2, 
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
  FileText, 
  PenTool, 
  BookA, 
  Palette, 
  Search, 
  ArrowRight,
  Info,
  Clock,
  Code2
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { toast } from "sonner";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { useIsAdmin } from "@/lib/auth";
import { formatNumberBn } from "@/lib/visitorTracker";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/readme")({
  head: () => ({
    meta: [
      { title: "অন্বেষা ও প্ল্যাটফর্ম নির্দেশিকা — কুরআন অন্বেষা | Readme & System Architecture" },
      {
        name: "description",
        content:
          "কুরআন অন্বেষা প্ল্যাটফর্মের পূর্ণাঙ্গ রূপরেখা, বিজ্ঞানভিত্তিক অনুবাদ পদ্ধতি, ৫-স্তরের ক্যাশিং আর্কিটেকচার ও আধুনিক টেক স্ট্যাক নির্দেশিকা।",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://wooniche.com/readme" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "অন্বেষা ও প্ল্যাটফর্ম নির্দেশিকা — কুরআন অন্বেষা | Readme" },
      {
        property: "og:description",
        content:
          "বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ, ৫-স্তরের ক্যাশিং ও আধুনিক আর্কিটেকচার সম্বলিত কুরআন অন্বেষার সম্পূর্ণ নির্দেশিকা।",
      },
      { property: "og:image", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:secure_url", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://wooniche.com/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://wooniche.com/readme" }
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

  const cachingTiers = [
    {
      tier: 1,
      badge: lang === "bn" ? "স্তর ১" : "Tier 1",
      name_bn: "ব্রাউজার মেমোরি / React Query RAM",
      name_en: "Browser Memory / React Query RAM",
      location_bn: "ক্লায়েন্ট র‍্যাম (Client RAM)",
      location_en: "Client RAM",
      latency: "< ১ ms",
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
      latency: "~১ - ৩ ms",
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
      latency: "~১০ - ২০ ms",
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
      latency: "~০ - ৫ ms",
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
      latency: "~১৫ - ৫০ ms",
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
      
      {/* ১. শীর্ষ নোটিশ ও দর্শন বক্স (Theme Still Sparkle Banner) */}
      <div className="relative w-full max-w-4xl mx-auto rounded-3xl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 -top-2 select-none z-10 text-sm font-bold opacity-90 transition-none"
          style={{ color: "var(--sparkle-star1)" }}
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-2 select-none z-10 text-sm font-bold opacity-90 transition-none"
          style={{ color: "var(--sparkle-star2)" }}
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 -bottom-2 select-none z-10 text-sm font-bold opacity-90 transition-none"
          style={{ color: "var(--sparkle-star3)" }}
        >
          ★
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -bottom-2 select-none z-10 text-sm font-bold opacity-90 transition-none"
          style={{ color: "var(--sparkle-star4)" }}
        >
          ★
        </span>

        <div
          className="relative z-0 rounded-3xl border p-6 sm:p-8 text-center backdrop-blur-md transition-colors duration-200 space-y-3.5"
          style={{
            borderColor: "var(--sparkle-border)",
            background: "var(--sparkle-bg)",
            boxShadow: "0 2px 16px var(--sparkle-glow)",
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold border border-primary/25 font-sans">
            <Compass className="size-3.5 text-primary" />
            <span>{lang === "bn" ? "অন্বেষা ম্যানিফেস্টো • README & ARCHITECTURE" : "ONNESHA MANIFESTO • SYSTEM README"}</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center justify-center gap-2.5 font-sans"
            style={{ color: "var(--sparkle-text)" }}
          >
            <Sparkles className="size-6 shrink-0" style={{ color: "var(--sparkle-text)" }} />
            <span>{lang === "bn" ? "কুরআন অন্বেষা — প্ল্যাটফর্ম ও প্রযুক্তি ম্যানিফেস্টো" : "Quran Explorer — Platform & Technology Manifesto"}</span>
            <Sparkles className="size-6 shrink-0" style={{ color: "var(--sparkle-accent)" }} />
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-normal max-w-3xl mx-auto">
            {lang === "bn"
              ? "কুরআন অন্বেষা (wooniche.com) হলো আধুনিক বিজ্ঞান, ভাষাতাত্ত্বিক শব্দমূল (Root Words), শব্দে শব্দে ইন্টারলিনিয়ার অর্থ ও ক্লাউডফ্লেয়ার এজ আর্কিটেকচারে পরিচালিত একটি দ্রুতগতির উন্মুক্ত কুরআন গবেষণা প্ল্যাটফর্ম।"
              : "Quran Explorer (wooniche.com) is an ultra-fast, modern Quranic research platform built on Cloudflare Edge Workers, Upstash Serverless Redis, and Supabase PostgreSQL with scientific interlinear analysis."}
          </p>
        </div>
      </div>

      {/* ২. হিরো সেকশন ও লাইভ মেট্রিক ব্যাজ */}
      <div className="relative overflow-hidden rounded-3xl border border-[#c4aa82]/40 dark:border-primary/20 bg-[var(--gradient-hero)] contain-paint transition-colors duration-300 p-6 sm:p-10 shadow-sm space-y-6">
        <PageHeroBackground alt="কুরআন অন্বেষা আর্কিটেকচার" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <QuranLogoBadge className="h-14 w-14 sm:h-16 sm:w-16 rounded-[8px] shadow-md shrink-0" iconClassName="size-7 sm:size-8" />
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
                params={{ id: "1" }}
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
                  href="https://github.com/kaalikolom-ux/quran-explore-pro-5574"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-card/90 px-3 py-2 text-xs font-semibold text-primary hover:text-foreground hover:bg-secondary transition-all"
                  title={lang === "bn" ? "GitHub রিপোজিটরি (শুধুমাত্র অ্যাডমিন)" : "GitHub Repository (Admin Only)"}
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
            <div className="rounded-xl border border-border/80 bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Domain</div>
              <div className="text-xs font-bold text-[#b88e58] dark:text-[#ecd599] truncate">wooniche.com</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">GTmetrix</div>
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Grade A (100%)</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Edge CDN</div>
              <div className="text-xs font-bold text-amber-600 dark:text-amber-400">Cloudflare 300+</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Redis Cache</div>
              <div className="text-xs font-bold text-purple-600 dark:text-purple-400">Upstash REST</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Database</div>
              <div className="text-xs font-bold text-teal-600 dark:text-teal-400">Postgres RLS</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-background/80 p-2.5 text-center">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Runtime</div>
              <div className="text-xs font-bold text-blue-600 dark:text-blue-400">React 19 + Bun</div>
            </div>
          </div>
        </div>
      </div>

      {/* ৩. ৫-স্তরের ক্যাশিং আর্কিটেকচার (Interactive 5-Tier Caching Visualizer) */}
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
                  <span className="text-[11px] text-muted-foreground font-medium">লেটেন্সি:</span>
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
            <div className={`rounded-2xl border bg-linear-to-r ${current.color} p-5 sm:p-6 transition-all duration-300`}>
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

      {/* ৪. প্রধান সুবিধাসমূহ ও ফিচার ম্যাট্রিক্স (Features Matrix) */}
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
                <span><strong>{lang === "bn" ? "শব্দে শব্দে অর্থ (Word-by-Word)" : "Word-by-Word Interlinear"}</strong>: প্রতিটি স্বতন্ত্র শব্দের ব্যাকরণগত অবস্থান, শব্দমূল ও শব্দভিত্তিক অর্থ।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "বিজ্ঞানভিত্তিক ভাবার্থ" : "Scientific Meanings"}</strong>: আধুনিক বিজ্ঞান ও সমসাময়িক গবেষণার আলোকে অন্তর্নিহিত ভাবার্থ।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "১৫টি ডিসপ্লে লেয়ার পারমিশন সুইচ" : "15 Display Layers"}</strong>: আরবি, অনুবাদ, উচ্চারণ, নোট ও লেক্সিকন পৃথকভাবে অন/অফ নিয়ন্ত্রণ।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "দ্বৈত অডিও প্লেয়ার ও সিঙ্কড হাইলাইটার" : "Dual Audio Sync Player"}</strong>: মিশারি রশিদ আল-আফাসি ও বাংলা পাঠের আয়াত-বাই-আয়াত অটো-স্ক্রোল।</span>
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
                <span><strong>{lang === "bn" ? "১৭০০+ কুরআনিক শব্দমূল (Roots)" : "1700+ Roots"}</strong>: কুরআনে ব্যবহৃত মূল ধাতুর বর্ণানুক্রমিক ব্যাকরণগত ডিকশনারি।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-purple-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "রূপতাত্ত্বিক ডেরিভেটিভস" : "Morphological Forms"}</strong>: প্রতিটি শব্দমূল থেকে গঠিত বিভিন্ন ক্রিয়াপদ ও বিশেষ্য রূপের বিশ্লেষণ।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-purple-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "আয়াত ক্রস-রেফারেন্সিং" : "Verse Cross-References"}</strong>: পুরো কুরআনে কোন শব্দমূল কতবার ব্যবহৃত হয়েছে তার পূর্ণাঙ্গ ম্যাপিং।</span>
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
                <span><strong>{lang === "bn" ? "হেডার ও ফুটার সেটিংস" : "Header & Footer Settings"}</strong>: শিরোনাম, ট্যাগলাইন, স্টিকি হেডার, ঘোষণা বার ও <strong>ফুটার বাম কলামে সোশ্যাল আইকন প্রদর্শন সুইচ</strong>।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-teal-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "সোশ্যাল মিডিয়া সেটিংস" : "Social Media Settings"}</strong>: পোস্টের নিচে শেয়ার টগল, ফুটার সোশ্যাল টগল ও ১০টি প্ল্যাটফর্মের লিংক রিপিটার।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-teal-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "ইন-লাইন আয়াত এডিটর ও সিএমএস" : "Inline Editor & CMS"}</strong>: পেজ থেকেই সরাসরি আয়াত অনুবাদ এডিটের সুরক্ষিত মোডাল ও TipTap রিচ টেক্সট এডিটর।</span>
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
                <span><strong>{lang === "bn" ? "পোস্ট সোশ্যাল শেয়ার বার" : "Social Sharing Bar"}</strong>: Facebook, X, WhatsApp, Telegram, LinkedIn, Web Share API ও কপি লিংক।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "২টি বিশেষায়িত রিডার থিম" : "2 Reader Themes"}</strong>: Mushaf Sepia ও Deep Charcoal।</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>{lang === "bn" ? "স্মার্ট গ্লোবাল সার্চ (⌘K)" : "Global Search (⌘K)"}</strong>: সুরা, আয়াত ও আর্টিকেলের মুহূর্তের মধ্যে ফাজি সার্চ।</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ৫. অ্যান্ড্রয়েড অ্যাপ ও অফলাইন সাপোর্ট (PWA & Offline APK v3.2.8) */}
      <div className="rounded-3xl border border-emerald-500/30 bg-linear-to-r from-emerald-500/10 via-teal-500/5 to-background p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400">
            <Smartphone className="size-7" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
              <span>১০০% অফলাইন APK v3.3.7</span>
              <span>•</span>
              <span>PWA Ready</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              {lang === "bn" ? "মোবাইল ও অ্যান্ড্রয়েড অ্যাপ সাপোর্ট (১০০% অফলাইন)" : "Android Native App & PWA (100% Offline)"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {lang === "bn"
                ? "কোন ইন্টারনেট ছাড়াই সম্পূর্ণ ১১৪ সূরা পাঠের সুবিধাসম্পন্ন নেটিভ অফলাইন অ্যান্ড্রয়েড APK এবং যেকোনো ব্রাউজারে ইনস্টলযোগ্য PWA।"
                : "Install directly from browser as a PWA, or download the 100% Offline Android Native APK (v3.3.7 by Alam M)."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="/downloads/Quran-Explorer-Offline-v3.3.7.apk"
            download="Quran-Explorer-Offline-v3.3.7.apk"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all"
          >
            <Download className="size-4" />
            <span>{lang === "bn" ? "অফলাইন APK (v3.3.7)" : "Download Offline APK (v3.3.7)"}</span>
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

      {/* ৬. ডেটাবেজ স্কিমা ও সিকিউরিটি মডেল (RLS) */}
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
            12 Protected Tables
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {dbTables.map((table) => (
            <div key={table.name} className="rounded-xl border border-border bg-card p-3.5 space-y-1">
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

      {/* ৭. প্রযুক্তিগত স্ট্যাক (Technology Stack) */}
      <div className="space-y-4">
        <div className="border-b border-border pb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            <Cpu className="size-5 text-primary" />
            <span>{lang === "bn" ? "প্রযুক্তিগত স্ট্যাক (Technology Stack)" : "Technology Stack & Tooling"}</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Framework</span>
            <div className="font-bold text-foreground">React 19 + Vite</div>
            <p className="text-[11px] text-muted-foreground">Frontend core & bundler</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">SSR & Router</span>
            <div className="font-bold text-foreground">TanStack Start + Nitro</div>
            <p className="text-[11px] text-muted-foreground">Server-side rendering</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">State & Cache</span>
            <div className="font-bold text-foreground">TanStack Query v5</div>
            <p className="text-[11px] text-muted-foreground">IndexedDB persister</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Styling</span>
            <div className="font-bold text-foreground">Tailwind CSS 4</div>
            <p className="text-[11px] text-muted-foreground">Utility-first styling</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">In-Memory Cache</span>
            <div className="font-bold text-foreground">Upstash Redis</div>
            <p className="text-[11px] text-muted-foreground">REST-based serverless</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Database</span>
            <div className="font-bold text-foreground">Supabase PostgreSQL</div>
            <p className="text-[11px] text-muted-foreground">RLS + Auth + Realtime</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Edge CDN</span>
            <div className="font-bold text-foreground">Cloudflare Workers</div>
            <p className="text-[11px] text-muted-foreground">Dual worker (apex + www)</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">Rich Text Editor</span>
            <div className="font-bold text-foreground">TipTap + ProseMirror</div>
            <p className="text-[11px] text-muted-foreground">Markdown & HTML CMS</p>
          </div>
        </div>
      </div>

      {/* ৮. লোকাল সেটআপ ও ব্যাকআপ পাইপলাইন (Developer & Backup Pipeline - শুধুমাত্র অ্যাডমিনদের জন্য দৃশ্যমান, সাধারণ ভিজিটরদের থেকে সম্পূর্ণ লুকানো) */}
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
              <div><span className="text-white/40"># ১. রিপোজিটরি ক্লোন করুন</span></div>
              <div className="text-white">git clone https://github.com/kaalikolom-ux/quran-explore-pro-5574.git</div>
              <div className="text-white">cd quran-explore-pro-5574</div>
              <div className="pt-2"><span className="text-white/40"># ২. ডিপেন্ডেন্সি ইনস্টল ও সার্ভার চালু করুন</span></div>
              <div className="text-white">bun install</div>
              <div className="text-white">bun run dev</div>
              <div className="pt-2"><span className="text-white/40"># ৩. ক্লাউডফ্লেয়ার এজে ডেপ্লয় করুন</span></div>
              <div className="text-white">node ./scripts/deploy-cloudflare.mjs</div>
            </div>
          </div>

          {/* ব্যাকআপ পলিসি কার্ড */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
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
            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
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
            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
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

      {/* ৯. ক্রেডিট ও ফুটার নোট */}
      <div className="rounded-3xl border border-border/80 bg-muted/30 p-6 sm:p-8 text-center space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-foreground">
          {lang === "bn" ? "কুরআন অন্বেষা — Quran Explorer" : "Quran Explorer Platform"}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
          {lang === "bn"
            ? `ডেভেলপমেন্ট ও প্রকাশনা: notabene inc. • গবেষণা ও পরিকল্পনা: Alam M • প্যাকেজ: com.notabene.quranexplorer • ওয়েবসাইট: wooniche.com • সর্বস্বত্ব সংরক্ষিত © ${formatNumberBn(new Date().getFullYear())}।`
            : `Development & Publishing by notabene inc. • Research & Concept: Alam M • Package: com.notabene.quranexplorer • Website: wooniche.com • All Rights Reserved © ${new Date().getFullYear()}.`}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="https://www.upwork.com/freelancers/~01e6f18d96f1c7294f"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-semibold"
          >
            <span>Alam M (Upwork Profile)</span>
            <ExternalLink className="size-3" />
          </a>
          <span className="text-muted-foreground">•</span>
          <Link to="/about" className="text-xs text-muted-foreground hover:text-foreground">
            {lang === "bn" ? "পরিচিতি (About)" : "About"}
          </Link>
          <span className="text-muted-foreground">•</span>
          <Link to="/contact" className="text-xs text-muted-foreground hover:text-foreground">
            {lang === "bn" ? "যোগাযোগ (Contact)" : "Contact"}
          </Link>
        </div>
      </div>

    </div>
  );
}

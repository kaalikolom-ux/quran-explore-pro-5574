import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { 
  Gauge, 
  Zap, 
  ShieldCheck, 
  Wifi, 
  Activity, 
  ExternalLink, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Copy, 
  Check, 
  HelpCircle,
  Globe2,
  Lock,
  Layers,
  BarChart3
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { toast } from "sonner";

export const Route = createFileRoute("/speedtest")({
  head: () => ({
    meta: [
      { 
        title: "স্পিড টেস্ট ও পারফরম্যান্স হাব | ইন্টারনেট গতি, পেজস্পিড ও সিকিউরিটি চেক — কুরআন অন্বেষা" 
      },
      {
        name: "description",
        content: "কুরআন অন্বেষা স্পিড টেস্ট হাবে আপনার ইন্টারনেট গতি (Download, Upload Bandwidth, Ping, Jitter) পরীক্ষা করুন, গুগল পেজস্পিড ইনসাইটস (Core Web Vitals) দ্বারা ওয়েবসাইটের পারফরম্যান্স মাপুন এবং সাইটচেক দিয়ে ম্যালওয়্যার ও সিকিউরিটি স্ক্যান করুন।",
      },
      {
        name: "keywords",
        content: "স্পিড টেস্ট, ইন্টারনেট স্পিড টেস্ট, গুগল পেজস্পিড ইনসাইটস, সাইট চেক, speed test, internet speed test, testmynet, google pagespeed insights, sitecheck, website security scanner, core web vitals, quraan bd",
      },
      { 
        property: "og:title", 
        content: "স্পিড টেস্ট ও পারফরম্যান্স হাব | কুরআন অন্বেষা (Quraan.BD)" 
      },
      { 
        property: "og:description", 
        content: "বিনামূল্যে ইন্টারনেট স্পিড টেস্ট, গুগল পেজস্পিড ইনসাইটস ও ওয়েবসাইট সিকিউরিটি স্ক্যান করুন এক ক্লিকে।" 
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.quraan.bd/speedtest" },
      { property: "og:image", content: "https://www.quraan.bd/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/speedtest" },
    ],
  }),
  component: SpeedTestHubPage,
});

function SpeedTestHubPage() {
  const { lang } = usePrefs();
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://www.quraan.bd/speedtest");
    setCopied(true);
    toast.success(lang === "bn" ? "হাবের লিংক কপি করা হয়েছে!" : "Speed Test Hub link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs = [
    {
      q_bn: "ইন্টারনেট স্পিড টেস্টে ডাউনলোড, আপলোড, পিং ও জিটার কী বোঝায়?",
      q_en: "What do Download, Upload, Ping, and Jitter mean in an Internet Speed Test?",
      a_bn: "ডাউনলোড স্পিড বোঝায় ইন্টারনেট থেকে আপনার ডিভাইসে কত দ্রুত ফাইল বা ডেটা আসে। আপলোড স্পিড বোঝায় আপনার ডিভাইস থেকে ইন্টারনেটে কত দ্রুত ডেটা যায়। পিং (Ping/Latency) হলো ডেটা সার্ভারে গিয়ে ফেরত আসার সময় (মিলিসেকেন্ডে)। আর জিটার (Jitter) হলো পিংয়ের তারতম্য বা স্থিতিশীলতা—ভিডিও কল ও গেমিংয়ের জন্য কম পিং ও শূন্য জিটার দরকার।",
      a_en: "Download speed is how fast data reaches your device from the web. Upload speed is how fast your device sends data to the web. Ping (Latency) measures round-trip delay in milliseconds. Jitter measures latency stability—lower jitter and ping ensure smoother video calls and gaming.",
    },
    {
      q_bn: "গুগল পেজস্পিড ইনসাইটসের স্কোর কীভাবে কাজ করে এবং ভালো স্কোর কত?",
      q_en: "How does Google PageSpeed Insights score work, and what is a good score?",
      a_bn: "গুগল পেজস্পিড ইনসাইটস লাইটহাউস অডিট এবং রিয়েল ইউজার কোর ওয়েব ভাইটালস (Core Web Vitals যেমন LCP, INP, CLS) বিশ্লেষণ করে ০ থেকে ১০০ পর্যন্ত স্কোর দেয়। ৯০ থেকে ১০০ হলো 'সবুজ' বা সেরা পারফরম্যান্স, ৫০ থেকে ৮৯ মাঝারি, এবং ৫০ এর নিচে স্লো।",
      a_en: "Google PageSpeed Insights evaluates Lighthouse audits and Core Web Vitals (LCP, INP, CLS) from 0 to 100. A score of 90-100 is 'Good' (Green), 50-89 needs improvement, and below 50 is poor.",
    },
    {
      q_bn: "সাইট চেক (Sitecheck) দিয়ে কোন কোন সিকিউরিটি পরীক্ষা করা হয়?",
      q_en: "What security aspects are tested with Sitecheck?",
      a_bn: "সাইটচেক রিমোটলি ওয়েবসাইটের সোর্সকোড স্ক্যান করে লুকানো ম্যালওয়্যার, ক্ষতিকারক স্ক্রিপ্ট, স্প্যাম ইনজেকশন, গুগল সেফ ব্রাউজিং ব্ল্যাকলিস্ট স্ট্যাটাস, এসএসএল (SSL/TLS) সার্টিফিকেটের মেয়াদ ও সিকিউরিটি হেডার (HSTS, CSP ইত্যাদি) নিখুঁতভাবে যাচাই করে।",
      a_en: "Sitecheck remotely audits websites for malware, defacements, spam injections, Google Safe Browsing blacklist status, SSL certificate validity, and security headers.",
    },
    {
      q_bn: "কুরআন অন্বেষা (quraan.bd) ওয়েবসাইট কীভাবে ০ মিলিসেকেন্ডে লোড হয়?",
      q_en: "How does Quran Explore Pro (quraan.bd) achieve instant zero-millisecond load speed?",
      a_bn: "কুরআন অন্বেষা সম্পূর্ণ ক্লাউডফ্লেয়ার গ্লোবাল এজ নেটওয়ার্ক, ডি১ এসকিউলাইট এবং স্ট্যাটিক অ্যাসেট সিডিএন ব্যবহার করে পরিবেশিত হয়। ঢাকার এজ সার্ভার থেকে সরাসরি কনটেন্ট ক্যাশ সার্ভ হওয়ায় এটি আন্তর্জাতিকভাবে সর্বোচ্চ ৯৯-১০০ পেজস্পিড স্কোর অর্জন করেছে।",
      a_en: "Quran Explore Pro is deployed globally across Cloudflare Edge with D1 SQLite and localized Dhaka Edge caching, consistently scoring 99-100 on Google PageSpeed Insights.",
    },
  ];

  // Schema.org Structured Data
  const schemaStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://www.quraan.bd/speedtest#app",
        "name": "স্পিড টেস্ট ও পারফরম্যান্স হাব (Speed Test & Performance Hub)",
        "url": "https://www.quraan.bd/speedtest",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "description": "ইন্টারনেট স্পিড টেস্ট, গুগল পেজস্পিড ইনসাইটস কোর ওয়েব ভাইটালস অডিট এবং ওয়েবসাইট ম্যালওয়্যার সিকিউরিটি স্ক্যানার হাব।",
        "publisher": {
          "@type": "Organization",
          "name": "কুরআন অন্বেষা (Quran Explore Pro)",
          "url": "https://www.quraan.bd",
          "logo": "https://www.quraan.bd/favicon.svg"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "হোম (Home)",
            "item": "https://www.quraan.bd"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "স্পিড টেস্ট (Speed Test Hub)",
            "item": "https://www.quraan.bd/speedtest"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q_bn,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a_bn
          }
        }))
      },
      {
        "@type": "SiteNavigationElement",
        "name": "ইন্টারনেট স্পিড টেস্ট (Internet Speed Test)",
        "url": "https://testmynet.quraan.bd/",
        "description": "লাইভ ক্লাউডফ্লেয়ার ঢাকা এজ ইন্টারনেট স্পিড ও ব্যান্ডউইথ পরিমাপ"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "গুগল পেজস্পিড ইনসাইটস (Google PageSpeed Insights)",
        "url": "https://pagespeed.quraan.bd/",
        "description": "গুগল কোর ওয়েব ভাইটালস ও মোবাইল/ডেস্কটপ পারফরম্যান্স অডিট"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "সাইট চেক (Sitecheck)",
        "url": "https://sitecheck.quraan.bd/",
        "description": "ওয়েবসাইট ম্যালওয়্যার ও সাইবার সিকিউরিটি স্ক্যানার"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaStructuredData) }}
      />

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="size-3 opacity-60" />
          <span className="text-[#a16e03] dark:text-[#b88e58] font-semibold">
            {lang === "bn" ? "স্পিড টেস্ট ও পারফরম্যান্স হাব" : "Speed Test & Performance Hub"}
          </span>
        </nav>

        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-[#c4aa82]/40 dark:border-primary/20 bg-[var(--gradient-hero)] p-6 sm:p-12 text-center shadow-xl backdrop-blur-xl">
          <PageHeroBackground alt="স্পিড টেস্ট ও পারফরম্যান্স হাব" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c4aa82] bg-[#fbf7ee]/95 dark:border-[#b88e58]/35 dark:bg-[#12171f]/90 text-[#a16e03] dark:text-[#ecd599] px-4 py-1.5 text-xs font-semibold shadow-xs mb-6">
              <Sparkles className="size-3.5 animate-pulse text-[#a16e03] dark:text-[#b88e58]" />
              <span>{lang === "bn" ? "অফিসিয়াল পারফরম্যান্স ও সিকিউরিটি স্যুট" : "Official Performance & Security Suite"}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold font-serif tracking-tight text-foreground leading-tight">
              {lang === "bn" ? "স্পিড টেস্ট ও পারফরম্যান্স হাব" : "Speed Test & Performance Hub"}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5c4a38] dark:text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "আপনার ইন্টারনেট গতি পরীক্ষা করুন, গুগল পেজস্পিড ইনসাইটস দিয়ে ওয়েবসাইট অপ্টিমাইজেশন যাচাই করুন এবং সাইটচেক দিয়ে ম্যালওয়্যার ও সিকিউরিটি স্ক্যান করুন।"
                : "Test real-time internet bandwidth, inspect Google PageSpeed Insights & Core Web Vitals, and scan website security & malware with zero latency."}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyLink}
                className="gap-2 rounded-full border-[#c4aa82] hover:bg-[#b88e58] hover:text-black transition-all"
              >
                {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
                <span>{lang === "bn" ? "হাবের লিংক শেয়ার করুন" : "Share Hub Link"}</span>
              </Button>
              <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                <span>{lang === "bn" ? "৩টি টুলই ১০০% ফ্রি ও সক্রিয়" : "All 3 Tools Live & 100% Free"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Tools Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border/50 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-foreground">
                {lang === "bn" ? "প্রধান তিনটি পারফরম্যান্স টুল" : "Three Core Performance Tools"}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {lang === "bn" ? "সরাসরি যেকোনো টুলে ক্লিক করে নতুন ট্যাবে টেস্ট শুরু করুন" : "Click any tool to launch the test in a new tab"}
              </p>
            </div>
            <Activity className="size-5 text-[#a16e03] dark:text-[#b88e58]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tool 1: Internet Speed Test */}
            <div className="rounded-2xl border border-amber-500/30 bg-card p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    <Gauge className="size-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    {lang === "bn" ? "১ নম্বর টুল" : "Tool #1"}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {lang === "bn" ? "ইন্টারনেট স্পিড টেস্ট" : "Internet Speed Test"}
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground mt-0.5">testmynet.quraan.bd</p>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {lang === "bn"
                    ? "ডাউনলোড ও আপলোড ব্যান্ডউইথ, পিং (Latency), জিটার ও বাফারব্লোট পরিমাপ করুন। ক্লাউডফ্লেয়ার ঢাকা এজ সার্ভার সাপোর্ট।"
                    : "Measure uncompressed download, upload bandwidth, ping latency, jitter, and bufferbloat across global Cloudflare edge."}
                </p>

                <div className="space-y-1.5 pt-2 text-[11px] text-foreground/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "ডাউনলোড ও আপলোড গতি" : "Download & Upload Speeds"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "রিয়েল-টাইম পিং ও জিটার" : "Real-time Ping & Jitter"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "বাফারব্লোট ও এজ গেজ" : "Bufferbloat & Edge Telemetry"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/40 space-y-2">
                <a
                  href="https://testmynet.quraan.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs transition-all shadow-xs"
                >
                  <span>{lang === "bn" ? "স্পিড টেস্ট শুরু করুন" : "Start Speed Test"}</span>
                  <ExternalLink className="size-3.5" />
                </a>
                <a
                  href="https://fast.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-secondary/60 hover:bg-secondary text-foreground text-[11px] font-medium transition-colors"
                  title="Netflix Fast.com এ স্পিড টেস্ট"
                >
                  <span>{lang === "bn" ? "অন্য সাইটে (Fast.com) যাচাই" : "Compare on Fast.com"}</span>
                  <ExternalLink className="size-3 opacity-60" />
                </a>
              </div>
            </div>

            {/* Tool 2: Google PageSpeed Insights */}
            <div className="rounded-2xl border border-emerald-500/30 bg-card p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <Zap className="size-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {lang === "bn" ? "২ নম্বর টুল" : "Tool #2"}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {lang === "bn" ? "গুগুল পেইজস্পিড ইন্সাইড" : "Google PageSpeed Insights"}
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground mt-0.5">pagespeed.quraan.bd</p>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {lang === "bn"
                    ? "গুগল লাইটহাউস v5 ইঞ্জিন দ্বারা মোবাইল ও ডেস্কটপ পারফরম্যান্স, Core Web Vitals (LCP, INP, CLS) ও এসইও স্কোর অডিট।"
                    : "Audit mobile and desktop Core Web Vitals, accessibility, SEO, and performance scores powered by Google Lighthouse v5."}
                </p>

                <div className="space-y-1.5 pt-2 text-[11px] text-foreground/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "কোর ওয়েব ভাইটালস (LCP, CLS)" : "Core Web Vitals Metrics"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "মোবাইল ও ডেস্কটপ আলাদা স্কোর" : "Mobile & Desktop Breakdowns"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "অ্যাক্সেসিবিলিটি ও এসইও অডিট" : "SEO & Accessibility Audits"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/40 space-y-2">
                <a
                  href="https://pagespeed.quraan.bd/?url=https://www.quraan.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-xs"
                >
                  <span>{lang === "bn" ? "এই সাইটের (quraan.bd) স্কোর" : "View Quraan.BD Score"}</span>
                  <ExternalLink className="size-3.5" />
                </a>
                <a
                  href="https://pagespeed.quraan.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-secondary/60 hover:bg-secondary text-foreground text-[11px] font-medium transition-colors"
                >
                  <span>{lang === "bn" ? "যেকোনো সাইট পরীক্ষা করুন" : "Analyze Any Website"}</span>
                  <ExternalLink className="size-3 opacity-60" />
                </a>
              </div>
            </div>

            {/* Tool 3: SiteCheck */}
            <div className="rounded-2xl border border-sky-500/30 bg-card p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
                    <ShieldCheck className="size-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    {lang === "bn" ? "৩ নম্বর টুল" : "Tool #3"}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                    {lang === "bn" ? "সাইট চেক (সিকিউরিটি স্ক্যানার)" : "Sitecheck Security Scanner"}
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground mt-0.5">sitecheck.quraan.bd</p>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {lang === "bn"
                    ? "ওয়েবসাইট ম্যালওয়্যার, ভাইরাস, গুগল ব্ল্যাকলিস্ট স্ট্যাটাস, এসএসএল (SSL) সার্টিফিকেট ও সিকিউরিটি হেডার্স স্ক্যান করুন।"
                    : "Remote website security scanner for malware, defacements, blacklists, SSL certificates, and security header hardening."}
                </p>

                <div className="space-y-1.5 pt-2 text-[11px] text-foreground/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "ম্যালওয়্যার ও ক্ষতিকর কোড স্ক্যান" : "Malware & Virus Scan"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "গুগল ব্ল্যাকলিস্ট ভেরিফিকেশন" : "Google Safe Browsing Status"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
                    <span>{lang === "bn" ? "এসএসএল ও হেডার সুরক্ষা" : "SSL & Security Headers"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/40 space-y-2">
                <a
                  href="https://sitecheck.quraan.bd/scan/4b374b0f-ec7a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-all shadow-xs"
                >
                  <span>{lang === "bn" ? "এই সাইটের সিকিউরিটি রিপোর্ট" : "View Quraan.BD Report"}</span>
                  <ExternalLink className="size-3.5" />
                </a>
                <a
                  href="https://sitecheck.quraan.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-secondary/60 hover:bg-secondary text-foreground text-[11px] font-medium transition-colors"
                >
                  <span>{lang === "bn" ? "অন্য ওয়েবসাইট স্ক্যান করুন" : "Scan Any Other Site"}</span>
                  <ExternalLink className="size-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Knowledge Base / SEO Guide */}
        <div className="rounded-3xl border border-border/60 bg-secondary/20 p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-serif text-foreground">
              {lang === "bn" ? "স্পিড টেস্ট ও পারফরম্যান্স নির্দেশিকা" : "Speed Test & Performance Guide"}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "ডিজিটাল যুগে ওয়েবসাইটের লোডিং গতি এবং ব্রডব্যান্ড ইন্টারনেটের কোয়ালিটি অত্যন্ত জরুরি। নিচে কীভাবে এই টুলগুলো দিয়ে সেরা ফলাফল যাচাই করবেন তা তুলে ধরা হলো:"
                : "Learn how internet speed, Core Web Vitals, and website security impact your digital experience."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-muted-foreground leading-relaxed">
            <div className="space-y-3 p-4 rounded-2xl bg-card border border-border/40">
              <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                <Wifi className="size-4 text-amber-500" />
                <span>{lang === "bn" ? "১. ব্যান্ডউইথ ও লেটেন্সি" : "1. Bandwidth & Latency"}</span>
              </div>
              <p>
                {lang === "bn"
                  ? "শুধুমাত্র মেগাবিট পার সেকেন্ড (Mbps) দিয়ে ভালো ইন্টারনেট নিশ্চিত হয় না। লো-পিং (Latency < 20ms) এবং লো-জিটার নিশ্চিত করে ভিডিও স্ট্রিমিং ও কল নিরবচ্ছিন্ন থাকা।"
                  : "Bandwidth alone doesn't guarantee smooth connections. Low ping (< 20ms) and low jitter ensure stable voice, video, and live streaming."}
              </p>
            </div>

            <div className="space-y-3 p-4 rounded-2xl bg-card border border-border/40">
              <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                <BarChart3 className="size-4 text-emerald-500" />
                <span>{lang === "bn" ? "২. কোর ওয়েব ভাইটালস" : "2. Core Web Vitals"}</span>
              </div>
              <p>
                {lang === "bn"
                  ? "গুগল সার্চ র‍্যাংকিংয়ের মূল ভিত্তি হলো LCP (বড় উপাদান লোড সময়), INP (ইন্টারেকশন রেসপন্স) এবং CLS (লেআউট শিফট)। এই স্কোর ১০০-তে রাখা গুগলের প্রথম পাতায় আসার মূল চাবিকাঠি।"
                  : "Core Web Vitals (LCP, INP, CLS) are crucial ranking factors for Google Search. High Lighthouse scores directly elevate search visibility."}
              </p>
            </div>

            <div className="space-y-3 p-4 rounded-2xl bg-card border border-border/40">
              <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                <Lock className="size-4 text-sky-500" />
                <span>{lang === "bn" ? "৩. সাইবার ও এসএসএল সুরক্ষা" : "3. Cyber & SSL Security"}</span>
              </div>
              <p>
                {lang === "bn"
                  ? "ম্যালওয়্যার বা ব্ল্যাকলিস্টেড ওয়েবসাইট ভিজিটরদের জন্য বিপজ্জনক। নিয়মিত সাইটচেক স্ক্যানের মাধ্যমে সাইবার আক্রমণ থেকে ওয়েবসাইট ও ব্যবহারকারীদের নিরাপদে রাখা যায়।"
                  : "Regular security audits protect against malware, defacements, and search engine blacklisting, ensuring safe browsing for all users."}
              </p>
            </div>
          </div>
        </div>

        {/* SEO FAQ Accordion */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-border/50 pb-3">
            <HelpCircle className="size-5 text-[#a16e03] dark:text-[#b88e58]" />
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-foreground">
              {lang === "bn" ? "বহুল জিজ্ঞাসিত প্রশ্ন ও উত্তর (FAQ)" : "Frequently Asked Questions (FAQ)"}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border/50 bg-card overflow-hidden transition-all shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-xs sm:text-sm font-bold text-foreground hover:bg-secondary/40 transition-colors"
                >
                  <span>{lang === "bn" ? faq.q_bn : faq.q_en}</span>
                  <ChevronRight
                    className={`size-4 text-muted-foreground transition-transform duration-200 shrink-0 ml-2 ${
                      openFaq === idx ? "rotate-90 text-[#a16e03] dark:text-[#b88e58]" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/30 bg-secondary/10">
                    <p>{lang === "bn" ? faq.a_bn : faq.a_en}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA to Return Home or Explore Articles */}
        <div className="text-center pt-6 pb-12 space-y-4">
          <p className="text-xs text-muted-foreground">
            {lang === "bn"
              ? "পবিত্র কুরআনের আয়াত, তাফসির ও গবেষণামূলক প্রবন্ধ পড়তে অন্বেষণ করুন:"
              : "Explore authentic Quranic verses, tafsir, and scholarly research articles:"}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/surah/$id"
              params={{ id: "1" }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#b88e58] hover:bg-[#a16e03] text-black font-bold text-xs shadow-md transition-all"
            >
              <span>{lang === "bn" ? "কুরআন পড়ুন" : "Read Quran"}</span>
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-xs border border-border/50 transition-colors"
            >
              <span>{lang === "bn" ? "ইসলামিক গবেষণামূলক প্রবন্ধ" : "Research Articles"}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

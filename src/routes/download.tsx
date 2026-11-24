import { createFileRoute } from "@tanstack/react-router";
import { 
  Download, 
  Smartphone, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Info,
  Package,
  Archive,
  CheckCircle2,
  Lock,
  Apple,
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "কুরআন অ্যান্ড্রয়েড অ্যাপ (ডুয়েল সাপোর্ট APK v3.3.7) — quraan bd" },
      {
        name: "description",
        content: "Download official কুরআন Dual Support Android App APK installer (Version 3.3.7). Published by quraan bd, Created by Alam M. Package: com.notabene.quranexplorer. 100% Offline + Automatic Online Cloud Sync.",
      },
      { property: "og:title", content: "কুরআন অ্যান্ড্রয়েড অ্যাপ (ডুয়েল সাপোর্ট APK v3.3.7) — quraan bd" },
      { property: "og:description", content: "Download official কুরআন Dual Support Android App APK installer (Version 3.3.7). Published by quraan bd, Created by Alam M. Package: com.notabene.quranexplorer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/download" },
    ],
  }),
  component: DownloadPage,
});

function DownloadPage() {
  const { lang } = usePrefs();
  const { isAdmin } = useIsAdmin();

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-10">
        
        {/* হিরো সেকশন */}
        <div className="relative overflow-hidden rounded-3xl border border-[#c4aa82]/40 dark:border-primary/20 bg-[var(--gradient-hero)] contain-paint transition-colors duration-300 p-6 sm:p-10 text-center shadow-xl backdrop-blur-xl">
          <PageHeroBackground alt="কুরআন অ্যান্ড্রয়েড অ্যাপ ডাউনলোড" />

          <div className="relative z-10">
            {/* ব্যাজ */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c4aa82] bg-[#fbf7ee]/95 hover:bg-[#ffffff] text-[#a16e03] dark:border-[#8a6137]/35 dark:bg-[#12171f]/90 dark:text-[#f5ebd7] px-3.5 py-1 text-xs font-semibold shadow-xs backdrop-blur-md mb-6 transition-colors">
              <Sparkles className="size-3.5 animate-pulse text-[#a16e03] dark:text-[#d8b184]" />
              <span>{lang === "bn" ? "ডুয়েল সাপোর্ট: অফলাইন + অটো-সিঙ্ক + quraan bd (v3.3.7)" : "Dual Support: Offline + Auto-Sync + quraan bd (v3.3.7)"}</span>
            </div>

            {/* অ্যাপ আইকন */}
            <div className="relative mx-auto mb-5 flex items-center justify-center">
              <QuranLogoBadge 
                className="size-24 sm:size-28 rounded-3xl shadow-2xl border-2 border-[#d4af6a]/80"
                iconClassName="size-14 sm:size-16"
              />
            </div>

            {/* অ্যাপের নাম */}
            <h1 className="text-3xl sm:text-5xl font-extrabold font-serif tracking-tight text-foreground leading-tight">
              <span>কুরআন</span>
            </h1>

            <p className="mt-2 text-xs sm:text-sm font-semibold text-[#a16e03] dark:text-[#f5ebd7]">
              Published by quraan bd • Created by Alam M
            </p>

            <p className="mt-3 text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 max-w-md mx-auto leading-relaxed font-medium">
              {lang === "bn" 
                ? "সম্পূর্ণ ১০০% অফলাইন ও অনলাইন অটো-সিঙ্ক — ইন্টারনেট ছাড়াই ১১৪টি সূরার পূর্ণাঙ্গ পাঠ, শব্দে শব্দে অর্থ ও অনুবাদ এবং অনলাইনে গেলেই স্বয়ংক্রিয় ব্যাকগ্রাউন্ড সিঙ্ক্রোনাইজেশন।"
                : "100% Offline + Online Auto-Sync — Read all 114 Surahs, word-by-word meanings, verified translations completely offline, with seamless automatic background synchronization when connected."}
            </p>

            {/* মেটাডাটা ব্যাজ গ্রিড */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs">
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                🏷️ Version: <strong className="text-[#a16e03] dark:text-[#f5ebd7] font-bold">3.3.7</strong>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                🏢 Publisher: <strong className="text-foreground font-bold">quraan bd</strong>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                📦 Package: <code className="text-[#a16e03] dark:text-[#f5ebd7] font-mono font-bold">com.notabene.quranexplorer</code>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                👤 Creator: <strong className="text-foreground font-bold">Alam M</strong>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                ⚡ All 114 Surahs Offline
              </span>
            </div>

            {/* ডাউনলোড অ্যাকশন বাটন */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button asChild size="lg" className="w-full sm:w-auto h-12 px-8 text-sm font-bold rounded-2xl bg-[#573c22] hover:bg-[#6b4b2c] text-[#f5ebd7] shadow-lg shadow-[rgba(184,142,88,0.35)] cursor-pointer">
                <a href="/downloads/Quran-Explorer-Offline-v3.3.7.apk" download="Quran-Explorer-Offline-v3.3.7.apk">
                  <Download className="size-4.5 mr-2 text-[#0b0f13]" />
                  <span>{lang === "bn" ? "অ্যান্ড্রয়েড APK ডাউনলোড (v3.3.7)" : "Download Android APK (v3.3.7)"}</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-12 px-6 text-sm font-bold rounded-2xl border-[#c4aa82]/60 dark:border-border bg-card/80 hover:bg-secondary/80 text-foreground cursor-pointer shadow-sm">
                <a href="#ios-guide">
                  <Apple className="size-4.5 mr-2 text-foreground" />
                  <span>{lang === "bn" ? "iPhone / iPad এ ইনস্টল" : "Install on iPhone / iPad"}</span>
                </a>
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              <span className="text-[#a16e03] dark:text-[#f5ebd7] font-medium">
                ✓ {lang === "bn" ? "১০০% অফলাইন + অনলাইন অটো-সিঙ্ক" : "100% Offline + Online Auto-Sync"}
              </span>
              <span>•</span>
              <span className="text-foreground font-medium">
                © {new Date().getFullYear()} quraan bd. All rights reserved.
              </span>
            </div>

            <p className="mt-3 text-[11px] text-muted-foreground/80">
              {lang === "bn" 
                ? "✓ সরাসরি ডিভাইসে ইনস্টলযোগ্য • ভাইরাস ও ম্যালওয়্যার মুক্ত অফিসিয়াল রিলিজ"
                : "✓ Direct installable • Safe & verified official release"}
            </p>
          </div>
        </div>

        {/* অ্যাপের বিশেষ বৈশিষ্ট্যসমূহ */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-[#573c22]/10 border border-[#8a6137]/20 flex items-center justify-center text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7]">
              <Smartphone className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "১০০% অফলাইন কুরআন" : "100% Fully Offline"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "কোনো ওয়াইফাই বা মোবাইল ইন্টারনেট কানেকশনের প্রয়োজন নেই। ১১৪টি সূরার সম্পূর্ণ ডাটাবেজ, শব্দে শব্দে অর্থ ও অনুবাদ অ্যাপের সাথে যুক্ত।"
                : "Zero internet required. Full 114 Surahs dataset, word-by-word meanings, translations and lexicon bundled right in the app."}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Cpu className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "সহজ নাম: কুরআন" : "Clean App Name: কুরআন"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "মোবাইলের হোমস্ক্রিন বা অ্যাপ ড্রয়ারে অ্যাপটির নাম অত্যন্ত সুন্দর ও সংক্ষিপ্তভাবে 'কুরআন' হিসেবে দেখাবে।"
                : "Clean and concise app title displayed directly on Android launchers as 'কুরআন'."}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <ShieldCheck className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "অ্যান্ড্রয়েড ও iOS (iPhone) সাপোর্ট" : "Android & iOS Supported"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "অ্যান্ড্রয়েডের জন্য ১০০% অফলাইন নেটিভ APK এবং iPhone/iPad এর জন্য সাফারি Add to Home Screen (PWA)।"
                : "100% Offline Native APK for Android and Safari Add to Home Screen (PWA) for iPhone / iPad."}
            </p>
          </div>
        </div>

        {/* অ্যান্ড্রয়েড ইনস্টলেশন গাইড */}
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Info className="size-5 text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7]" />
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              {lang === "bn" ? "অ্যান্ড্রয়েড: সহজ ৩ ধাপে কীভাবে ইনস্টল করবেন?" : "Android: Easy 3-Step Installation Guide"}
            </h2>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#573c22]/15 border border-[#8a6137]/30 flex items-center justify-center text-xs font-bold text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0 mt-0.5">
                ১
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "APK ডাউনলোড করুন:" : "Download APK:"}</strong>{" "}
                {lang === "bn"
                  ? "উপরের 'অ্যান্ড্রয়েড APK ডাউনলোড' বাটনে চাপ দিয়ে ফাইলটি আপনার মোবাইলে সেভ করুন।"
                  : "Click the download button above to save the .apk file on your phone."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#573c22]/15 border border-[#8a6137]/30 flex items-center justify-center text-xs font-bold text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0 mt-0.5">
                ২
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "ইনস্টলেশন অনুমতি দিন:" : "Allow Unknown Apps:"}</strong>{" "}
                {lang === "bn"
                  ? "নোটিফিকেশন বার থেকে ফাইলে ট্যাপ করুন। ব্রাউজার থেকে প্রথমবার ইনস্টল করতে চাইলে 'Settings' এ গিয়ে 'Allow from this source' চালু করুন।"
                  : "Tap on the downloaded file. If prompted, enable 'Allow from this source' for your browser."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#573c22]/15 border border-[#8a6137]/30 flex items-center justify-center text-xs font-bold text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0 mt-0.5">
                ৩
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "অ্যাপ উপভোগ করুন:" : "Open & Enjoy:"}</strong>{" "}
                {lang === "bn"
                  ? "ইনস্টলেশন সম্পন্ন হলে হোমস্ক্রিনের 'কুরআন' আইকনটিতে ট্যাপ করে নিরবচ্ছিন্ন কুরআন পাঠ শুরু করুন।"
                  : "Once installed, launch the 'কুরআন' app from your home screen."}
              </p>
            </div>
          </div>

          {/* সিকিউরিটি ও স্ক্যানিং নোটিশ */}
          <div className="rounded-2xl border border-[#8a6137]/25 bg-[#573c22]/5 p-4 text-xs text-muted-foreground leading-relaxed space-y-1">
            <p className="font-semibold text-foreground flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7]" />
              <span>{lang === "bn" ? "নিরাপত্তা ও ভাইরাস স্ক্যান (Security Scan):" : "Security & Malware Scan:"}</span>
            </p>
            <p>
              {lang === "bn"
                ? "অ্যান্ড্রয়েডে গুগল প্লে প্রোটেক্ট (Play Protect) অথবা শাওমি/স্যামসাং সিকিউরিটি স্ক্যানার এই ভার্সন (v3.3.7) ইনস্টলের সময় স্বয়ংক্রিয়ভাবে 'Scan app' বা 'অ্যাপ স্ক্যান করুন' প্রম্পট দেখায়। এতে কোনো ঝুঁকি নেই, নিরাপদে স্ক্যান সম্পন্ন করে অ্যাপটি ইনস্টল করুন।"
                : "Google Play Protect and OEM security scanners automatically run 'Scan app before install' on this release (v3.3.7). This release is fully verified, virus-free, and safe to install."}
            </p>
          </div>
        </div>

        {/* iPhone ও iPad (iOS) ইনস্টলেশন গাইড */}
        <div id="ios-guide" className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs scroll-mt-24">
          <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-border">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-xl bg-slate-500/10 border border-slate-500/20 flex items-center justify-center text-foreground">
                <Apple className="size-4.5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  {lang === "bn" ? "iPhone ও iPad এ যেভাবে ইনস্টল করবেন (PWA)" : "How to Install on iPhone & iPad (PWA)"}
                </h2>
                <span className="text-[11px] text-muted-foreground">
                  {lang === "bn" ? "কোনো অ্যাপ স্টোর বা কম্পিউটার ছাড়াই সরাসরি সাফারি থেকে ইনস্টলেশন" : "Direct installation from Safari without App Store or PC"}
                </span>
              </div>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#573c22]/10 text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] border border-[#8a6137]/20">
              iOS 14+ Ready
            </span>
          </div>

          {/* ব্যাখ্যা নোট */}
          <div className="rounded-2xl border border-[#8a6137]/20 bg-[#573c22]/5 p-4 text-xs text-muted-foreground leading-relaxed">
            <p className="font-medium text-foreground mb-1">
              💡 {lang === "bn" ? "আইফোনে কেন PWA ইনস্টলেশন সেরা উপায়?" : "Why PWA is the Best Way on iPhone?"}
            </p>
            <p>
              {lang === "bn"
                ? "Apple-এর সিকিউরিটি নিয়মের কারণে আইফোনে অ্যান্ড্রয়েডের মতো সরাসরি ব্রাউজার থেকে কোনো .ipa ফাইল ইনস্টল করা যায় না। তবে Apple অফিশিয়ালি PWA (Progressive Web App) সাপোর্ট করে, যার মাধ্যমে কোনো ঝামেলা বা অতিরিক্ত সফটওয়্যার ছাড়াই সরাসরি হোমস্ক্রিনে ফুল-স্ক্রিন নেটিভ অ্যাপের মতো কুরআন ইনস্টল করা যায়।"
                : "Apple does not allow direct .ipa package installations via browser like Android APKs. However, Apple officially supports Progressive Web Apps (PWA), which install directly to your home screen with zero fees, providing a full-screen, offline-capable native app experience."}
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#573c22]/15 border border-[#8a6137]/30 flex items-center justify-center text-xs font-bold text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0 mt-0.5">
                ১
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "Safari ব্রাউজারে খুলুন:" : "Open in Safari:"}</strong>{" "}
                {lang === "bn"
                  ? "আপনার iPhone বা iPad এর ডিফল্ট Safari ব্রাউজারে এই ওয়েবসাইটটি খুলুন (অন্যান্য ব্রাউজারে 'Add to Home Screen' সীমাবদ্ধ থাকতে পারে)।"
                  : "Open this website in your iPhone or iPad's default Safari browser."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#573c22]/15 border border-[#8a6137]/30 flex items-center justify-center text-xs font-bold text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0 mt-0.5">
                ২
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "Share (শেয়ার) আইকনে চাপুন:" : "Tap the Share Icon:"}</strong>{" "}
                {lang === "bn"
                  ? "Safari ব্রাউজারের নিচের মেনুবারে থাকা 'Share' আইকনে (একটি চারকোনা বক্সের ওপর ওপরমুখী তীর চিহ্ন ⬆️) ট্যাপ করুন।"
                  : "Tap the 'Share' icon (a square with an upward arrow ⬆️) located on Safari's bottom toolbar."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#573c22]/15 border border-[#8a6137]/30 flex items-center justify-center text-xs font-bold text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0 mt-0.5">
                ৩
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "'Add to Home Screen' বেছে নিন:" : "Select 'Add to Home Screen':"}</strong>{" "}
                {lang === "bn"
                  ? "শেয়ার অপশনের তালিকা থেকে নিচের দিকে স্ক্রোল করে 'Add to Home Screen' (হোম স্ক্রিনে যোগ করুন) অপশনে চাপ দিন এবং উপরে ডানপাশে 'Add' বাটনে ট্যাপ করুন।"
                  : "Scroll down in the share sheet, tap 'Add to Home Screen', then tap 'Add' in the top-right corner."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#573c22]/15 border border-[#8a6137]/30 flex items-center justify-center text-xs font-bold text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0 mt-0.5">
                ৪
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "ফুল-স্ক্রিনে কুরআন পাঠ উপভোগ করুন:" : "Enjoy Full-Screen App:"}</strong>{" "}
                {lang === "bn"
                  ? "আপনার আইফোনের হোমস্ক্রিনে 'কুরআন' আইকনটি তৈরি হয়ে যাবে। সেখানে ট্যাপ করলেই ব্রাউজারের কোনো অ্যাড্রেস বার বা ফ্রেম ছাড়াই একটি খাঁটি নেটিভ অ্যাপের মতো ফুলস্ক্রিনে কুরআন ওপেন হবে।"
                  : "The 'কুরআন' app icon is now on your home screen. Launch it anytime to read the Quran in full-screen mode without browser bars."}
              </p>
            </div>
          </div>
        </div>

        {/* গুগল প্লে স্টোর পাবলিশিং কিট (শুধুমাত্র অ্যাডমিনদের জন্য দৃশ্যমান, সাধারণ ভিজিটরদের থেকে সম্পূর্ণ লুকানো) */}
        {isAdmin && (
          <div className="rounded-3xl border border-[#8a6137]/30 bg-gradient-to-b from-card via-card to-[#b88e58]/5 p-6 sm:p-8 space-y-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border/80">
              <div className="flex items-center gap-2.5">
                <Package className="size-5 text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] shrink-0" />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base sm:text-lg font-bold text-foreground">
                      {lang === "bn" ? "Google Play Store পাবলিশিং কিট (Play Console Ready)" : "Google Play Store Submission Package"}
                    </h2>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 inline-flex items-center gap-1">
                      <Lock className="size-2.5" />
                      <span>{lang === "bn" ? "শুধুমাত্র অ্যাডমিন ভিউ (ভিজিটরদের জন্য লুকানো)" : "Admin Privileged • Hidden from Visitors"}</span>
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {lang === "bn" 
                      ? "প্লে স্টোরে প্রকাশের জন্য গুগল কর্তৃক বাধ্যতামূলক Android App Bundle (.aab), গ্রাফিক্স ও লিস্টিং কনটেন্ট।"
                      : "Google-mandated Android App Bundle (.aab), 1024x500 feature graphic, 512px icon, and store listing metadata."}
                  </p>
                </div>
              </div>
            </div>

            {/* প্লে স্টোর ফিচার গ্রাফিক প্রিভিউ */}
            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-black/40">
              <img 
                src="/downloads/playstore/feature-graphic-1024x500.png" 
                alt="Google Play Feature Graphic"
                className="w-full h-auto object-cover max-h-56"
              />
              <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[10px] text-white/90 border border-white/10">
                1024 × 500 Feature Graphic
              </div>
            </div>

            {/* প্লে স্টোর ফাইল ডাউনলোড কার্ড গ্রিড */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card/80 p-4 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="size-7 rounded-lg bg-[#573c22]/10 flex items-center justify-center text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7]">
                      <Smartphone className="size-4" />
                    </div>
                    <h3 className="text-sm font-bold text-foreground">
                      {lang === "bn" ? "Android App Bundle (.aab)" : "Android App Bundle (.aab)"}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {lang === "bn"
                      ? "গুগল প্লে কনসোলে রিলিজ আপলোডের মূল ফাইল (v3.2.8 • সাইজ: ~৮৮ KB)। ২০২১ সালের আগস্ট থেকে প্লে স্টোরে AAB বাধ্যতামূলক।"
                      : "The official binary required by Google Play Console (v3.2.8 • Size: ~88 KB). Mandatory format for Play Store releases."}
                  </p>
                </div>
                <Button asChild size="sm" className="w-full h-10 text-xs font-bold rounded-xl bg-[#573c22] hover:bg-[#6b4b2c] text-[#f5ebd7] cursor-pointer">
                  <a href="/quran.aab" download="quran-v3.2.8.aab">
                    <Download className="size-3.5 mr-1.5" />
                    {lang === "bn" ? "AAB বান্ডেল ডাউনলোড (.aab)" : "Download AAB Bundle (.aab)"}
                  </a>
                </Button>
              </div>

              <div className="rounded-2xl border border-border bg-card/80 p-4 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="size-7 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Archive className="size-4" />
                    </div>
                    <h3 className="text-sm font-bold text-foreground">
                      {lang === "bn" ? "সম্পূর্ণ পাবলিশিং কিট (.zip)" : "Full Play Store Kit (.zip)"}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {lang === "bn"
                      ? "এক ক্লিকে সবকিছু: AAB বান্ডেল, 512px আইকন, 1024x500 ব্যানার, স্ক্রিনশট এবং রেডি-টু-পেস্ট লিস্টিং টেক্সট।"
                      : "All-in-one ZIP: AAB binary, 512px icon, 1024x500 banner, screenshots, and ready-to-paste store-listing.txt."}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full h-10 text-xs font-bold rounded-xl border-[#8a6137]/40 text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7] hover:bg-[#573c22]/10 cursor-pointer">
                  <a href="/quran-playstore-package.zip" download="quran-playstore-package.zip">
                    <Download className="size-3.5 mr-1.5" />
                    {lang === "bn" ? "সম্পূর্ণ কিট ডাউনলোড (.zip)" : "Download Full Package (.zip)"}
                  </a>
                </Button>
              </div>
            </div>

            {/* প্লে স্টোরে সাবমিশনের সহজ ধাপ */}
            <div className="pt-2 border-t border-border/60 space-y-3">
              <h3 className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-[#8a6137] dark:text-[#d8b184] dark:text-[#f5ebd7]" />
                <span>{lang === "bn" ? "গুগল প্লে কনসোলে আপলোডের ৪টি সহজ ধাপ:" : "4 Steps to Publish in Google Play Console:"}</span>
              </h3>
              <ul className="text-xs text-muted-foreground space-y-2 list-none">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">১.</span>
                  <span>
                    <strong>play.google.com/console</strong>-এ লগইন করে <strong>"Create app"</strong> বাটনে চাপুন (App Name: <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">কুরআন — Quran Explorer</code>, Package: <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground font-mono">com.notabene.quranexplorer</code>)।
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">২.</span>
                  <span>
                    <strong>"Production"</strong> বা <strong>"Testing"</strong> মেনু থেকে <strong>"Create new release"</strong>-এ ক্লিক করে রিলিজ APK/AAB আপলোড করুন।
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">৩.</span>
                  <span>
                    <strong>"Main store listing"</strong>-এ গিয়ে টাইটেল, শর্ট ও ফুল ডেসক্রিপশন পেস্ট করুন এবং ডেসক্রিপশনের নিচে কপিরাইট নোটিশ দিন: <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground text-[11px]">© {new Date().getFullYear()} quraan bd. All rights reserved. Developed by quraan bd.</code>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">৪.</span>
                  <span>
                    <strong>Developer / Store settings:</strong> Support Email হিসেবে <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">support@notabene.com</code> (অথবা <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">contact@quraan.bd</code>), Website: <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">https://www.quraan.bd</code> এবং Privacy policy: <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">https://www.quraan.bd/privacy</code> যুক্ত করে রিভিউয়ের জন্য জমা দিন!
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

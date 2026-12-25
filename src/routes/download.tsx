import { createFileRoute } from "@tanstack/react-router";
import {
  Download,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Cpu,
  Info,
  CheckCircle2,
  Apple,
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "কুরআন অ্যান্ড্রয়েড অ্যাপ (QURAAN.BD v7.0.11 APK) — quraan bd" },
      {
        name: "description",
        content:
          "Download official QURAAN.BD Android App APK installer (Version 7.0.11, 1.20 MB, Android 5.0–17 with Hidden 114-Surah Offline Audio Vault). Published by quraan bd.",
      },
      { property: "og:title", content: "কুরআন অ্যান্ড্রয়েড অ্যাপ (QURAAN.BD v7.0.11 APK) — quraan bd" },
      {
        property: "og:description",
        content:
          "Download official QURAAN.BD Android App APK installer (Version 7.0.11, 1.20 MB, Android 5.0–17 with Hidden 114-Surah Offline Audio Vault). Published by quraan bd.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.quraan.bd/download" }],
  }),
  component: DownloadPage,
});

function DownloadPage() {
  const { lang } = usePrefs();

  return (
    <div className="min-h-screen bg-transparent text-foreground py-12 px-4 sm:px-6 overflow-x-hidden">
      <div className="max-w-3xl mx-auto space-y-10 min-w-0">
        {/* হিরো সেকশন */}
        <div className="card-soft card-hover-transparent relative overflow-hidden rounded-3xl border border-border bg-card contain-paint transition-colors duration-300 p-6 sm:p-10 text-center shadow-xl">
          <PageHeroBackground alt="কুরআন অ্যান্ড্রয়েড অ্যাপ ডাউনলোড" />

          <div className="relative z-10">
            {/* ব্যাজ */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0f5c4d]/25 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:text-[#e0ceba] px-3.5 py-1 text-xs font-semibold shadow-xs backdrop-blur-md mb-6 transition-colors">
              <Sparkles className="size-3.5 animate-pulse text-[#0f5c4d] dark:text-[#e0ceba]" />
              <span>
                {lang === "bn"
                  ? "অফিশিয়াল অ্যান্ড্রয়েড ইনস্টলার: QURAAN.BD v7.0.11"
                  : "Official Android Installer: QURAAN.BD v7.0.11"}
              </span>
            </div>

            {/* অ্যাপ আইকন */}
            <div className="relative mx-auto mb-5 flex items-center justify-center">
              <QuranLogoBadge
                className="size-24 sm:size-28 shadow-2xl"
                iconClassName="size-14 sm:size-16"
              />
            </div>

            {/* অ্যাপের নাম */}
            <h1 className="text-3xl sm:text-5xl font-extrabold font-serif tracking-tight text-foreground leading-tight">
              <span>QURAAN.BD</span>
            </h1>

            <p className="mt-2 text-xs sm:text-sm font-semibold text-[#a16e03] dark:text-[#ecd599]">
              Published by quraan bd • Created by Alam M
            </p>

            <p className="mt-3 text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 max-w-md mx-auto leading-relaxed font-medium">
              {lang === "bn"
                ? "হালকা ১.২০ MB (১,২২৯ KB) ইনস্টলার — Android ৫.০ থেকে ১৭ পর্যন্ত সম্পূর্ণ সমর্থিত এবং ১১৪টি সূরার গোপন অফলাইন অডিও ভল্ট ও কাস্টম অডিও ইম্পোর্ট সুবিধাসহ।"
                : "Lightweight 1.20 MB (1,229 KB) installer — Android 5.0 to 17 ready, featuring a Hidden 114-Surah Offline Audio Vault and custom audio import."}
            </p>

            {/* মেটাডাটা ব্যাজ গ্রিড */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs">
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                🚀 Version: <strong className="text-[#a16e03] dark:text-[#ecd599] font-bold">v7.0.11</strong>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                💾 Size: <strong className="text-foreground font-bold">1.20 MB APK</strong>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                🤖 Android: <strong className="text-foreground font-bold">5.0 – 17 Ready</strong>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                📦 Package: <code className="text-[#a16e03] dark:text-[#ecd599] font-mono font-bold">com.notabene.quraanbd</code>
              </span>
              <span className="px-3 py-1 rounded-xl bg-card/80 text-foreground border border-border/80 font-medium">
                🔊 Hidden 114-Surah Vault
              </span>
            </div>

            {/* ডাউনলোড অ্যাকশন বাটন */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-12 h-auto py-3 px-6 sm:px-8 text-sm font-bold rounded-2xl bg-[#b88e58] hover:bg-[#c99f66] text-[#0b0f13] shadow-lg shadow-[rgba(184,142,88,0.35)] cursor-pointer whitespace-normal text-center"
              >
                <a href="/downloads/QURAAN-BD-v7.0.11.apk" download="QURAAN-BD-v7.0.11.apk">
                  <Download className="size-4.5 mr-2 text-[#0b0f13] shrink-0" />
                  <span>{lang === "bn" ? "ডাউনলোড QURAAN-BD-v7.0.11.apk (১.২০ MB)" : "Download QURAAN-BD-v7.0.11.apk (1.20 MB)"}</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-12 h-auto py-3 px-6 text-sm font-bold rounded-2xl border-[#c4aa82]/60 dark:border-border bg-card/80 hover:bg-secondary/80 text-foreground cursor-pointer shadow-sm whitespace-normal text-center"
              >
                <a href="#ios-guide">
                  <Apple className="size-4.5 mr-2 text-foreground shrink-0" />
                  <span>{lang === "bn" ? "iPhone / iPad এ ইনস্টল" : "Install on iPhone / iPad"}</span>
                </a>
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              <span className="text-[#a16e03] dark:text-[#ecd599] font-medium">
                ✓ {lang === "bn" ? "অফলাইন অডিও ভল্ট + লাইভ quraan.bd সিঙ্ক" : "Offline Audio Vault + Live quraan.bd Sync"}
              </span>
              <span>•</span>
              <span className="text-foreground font-medium">
                © {new Date().getFullYear()} quraan bd. All rights reserved.
              </span>
            </div>

            <p className="mt-3 text-[11px] font-mono text-muted-foreground/80 break-all">
              SHA-256: F9FF99B123ED7177C4DE3D120CFCD34B5ABE21001A0E8C0584732CF1B1FEB318
            </p>
          </div>
        </div>

        {/* QURAAN.BD v7.0.11 ইনস্টলার কার্ড */}
        <div className="min-w-0 rounded-3xl border-2 border-[#b88e58]/50 bg-gradient-to-br from-[#b88e58]/10 via-card to-card p-5 sm:p-7 space-y-5 shadow-md card-hover-transparent">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#b88e58] text-[#0b0f13]">
              <Sparkles className="size-3.5 shrink-0" />
              <span>{lang === "bn" ? "অফিশিয়াল APK ইনস্টলার • v7.0.11" : "Official APK Installer • v7.0.11"}</span>
            </span>
            <span className="text-xs font-mono font-semibold text-muted-foreground">1,258,860 bytes (1.20 MB / 1,229 KB)</span>
          </div>

          <div className="min-w-0 space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              {lang === "bn" ? "QURAAN-BD-v7.0.11.apk — মূল বৈশিষ্ট্যসমূহ" : "QURAAN-BD-v7.0.11.apk — Key Capabilities"}
            </h2>
            <p className="text-xs text-muted-foreground font-mono break-all">
              Package: com.notabene.quraanbd • Android 5.0 (minSdk 21) – Android 17 (targetSdk 37)
            </p>
          </div>

          <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed list-none pl-0">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="size-4 text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5" />
              <span>
                {lang === "bn"
                  ? "গোপন অফলাইন ১১৪ সূরা অডিও ভল্ট (.quraan_audio_vault + .nomedia) — গ্যালারি বা মিউজিক অ্যাপ থেকে সম্পূর্ণ আলাদা ও নিরাপদ"
                  : "Hidden app-private 114-Surah offline audio vault (.quraan_audio_vault + .nomedia) kept private from media scanners"}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="size-4 text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5" />
              <span>
                {lang === "bn"
                  ? "একক সূরা, ১১৪ সূরা ব্যাকগ্রাউন্ড ডাউনলোড এবং কাস্টম অডিও ফাইল ইম্পোর্ট (MP3 / M4A / OGG / AAC / FLAC)"
                  : "Single-Surah and all-114 Surah background downloader plus custom user audio import (MP3/M4A/OGG/AAC/FLAC)"}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="size-4 text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5" />
              <span>
                {lang === "bn"
                  ? "SHA-256 ও ১-টু-১ সূরা যাচাইকরণ (Audit Vault) সহ HTTP 206 বাইট-রেঞ্জ তাৎক্ষণিক অফলাইন প্লেব্যাক"
                  : "SHA-256 and 1-to-1 Surah vault parity verification with instant HTTP 206 byte-range offline streaming & seeking"}
              </span>
            </li>
          </ul>
        </div>

        {/* অ্যাপের বিশেষ বৈশিষ্ট্যসমূহ */}
        <div className="grid gap-4 sm:grid-cols-3 min-w-0">
          <div className="min-w-0 rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-[#b88e58]/10 border border-[#b88e58]/20 flex items-center justify-center text-[#b88e58] dark:text-[#ecd599]">
              <Smartphone className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "হালকা ও দ্রুত v7.0.11 APK" : "Lightweight v7.0.11 APK"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "মাত্র ১.২০ MB ইনস্টলার—হালকা সাইজে ১১৪টি সূরার অফলাইন অডিও ভল্ট ও সম্পূর্ণ quraan.bd অভিজ্ঞতা।"
                : "Only 1.20 MB installer delivering the full quraan.bd experience and private 114-Surah offline audio vault."}
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Cpu className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "সহজ নাম: QURAAN.BD" : "Clean App Name: QURAAN.BD"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "মোবাইলের হোমস্ক্রিন বা অ্যাপ ড্রয়ারে পরিচ্ছন্নভাবে QURAAN.BD নামে প্রদর্শিত হবে এবং সরাসরি লাইভ quraan.bd-এর সাথে যুক্ত থাকবে।"
                : "Displays cleanly as QURAAN.BD on your launcher with native audio bridge integration for quraan.bd."}
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <ShieldCheck className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "অ্যান্ড্রয়েড ও iOS সাপোর্ট" : "Android & iOS Supported"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "অ্যান্ড্রয়েডের জন্য QURAAN-BD-v7.0.11.apk এবং iPhone/iPad এর জন্য সাফারি Add to Home Screen (PWA)।"
                : "QURAAN-BD-v7.0.11.apk for Android and Safari Add to Home Screen (PWA) for iPhone / iPad."}
            </p>
          </div>
        </div>

        {/* অ্যান্ড্রয়েড ইনস্টলেশন গাইড */}
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs card-hover-transparent">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Info className="size-5 text-[#b88e58] dark:text-[#ecd599]" />
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              {lang === "bn" ? "অ্যান্ড্রয়েড: সহজ ৩ ধাপে কীভাবে ইনস্টল করবেন?" : "Android: Easy 3-Step Installation Guide"}
            </h2>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/30 flex items-center justify-center text-xs font-bold text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5">
                {lang === "en" ? "1" : "১"}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "APK ডাউনলোড করুন:" : "Download APK:"}</strong>{" "}
                {lang === "bn"
                  ? "উপরের 'ডাউনলোড QURAAN-BD-v7.0.11.apk' বাটনে চাপ দিয়ে ফাইলটি আপনার মোবাইলে সেভ করুন।"
                  : "Click the download button above to save QURAAN-BD-v7.0.11.apk on your phone."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/30 flex items-center justify-center text-xs font-bold text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5">
                {lang === "en" ? "2" : "২"}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "ইনস্টলেশন অনুমতি দিন:" : "Allow Unknown Apps:"}</strong>{" "}
                {lang === "bn"
                  ? "নোটিফিকেশন বার থেকে ফাইলে ট্যাপ করুন। ব্রাউজার থেকে প্রথমবার ইনস্টল করতে চাইলে 'Settings' এ গিয়ে 'Allow from this source' চালু করুন।"
                  : "Tap on the downloaded file. If prompted, enable 'Allow from this source' for your browser."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/30 flex items-center justify-center text-xs font-bold text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5">
                {lang === "en" ? "3" : "৩"}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "অ্যাপ উপভোগ করুন:" : "Open & Enjoy:"}</strong>{" "}
                {lang === "bn"
                  ? "ইনস্টলেশন সম্পন্ন হলে হোমস্ক্রিনের 'QURAAN.BD' আইকনটিতে ট্যাপ করে কুরআন পাঠ ও অফলাইন অডিও শুরু করুন।"
                  : "Once installed, launch the 'QURAAN.BD' app from your home screen."}
              </p>
            </div>
          </div>

          {/* সিকিউরিটি ও স্ক্যানিং নোটিশ */}
          <div className="rounded-2xl border border-[#b88e58]/25 bg-[#b88e58]/5 p-4 text-xs text-muted-foreground leading-relaxed space-y-1">
            <p className="font-semibold text-foreground flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-[#b88e58] dark:text-[#ecd599]" />
              <span>{lang === "bn" ? "নিরাপত্তা ও ভাইরাস স্ক্যান (Security Scan):" : "Security & Malware Scan:"}</span>
            </p>
            <p>
              {lang === "bn"
                ? "অ্যান্ড্রয়েডে গুগল প্লে প্রোটেক্ট (Play Protect) অথবা শাওমি/স্যামসাং সিকিউরিটি স্ক্যানার এই রিলিজ (v7.0.11) ইনস্টলের সময় স্বয়ংক্রিয়ভাবে 'Scan app' বা 'অ্যাপ স্ক্যান করুন' প্রম্পট দেখায়। এতে কোনো ঝুঁকি নেই, নিরাপদে স্ক্যান সম্পন্ন করে অ্যাপটি ইনস্টল করুন।"
                : "Google Play Protect and OEM security scanners automatically run 'Scan app before install' on QURAAN.BD v7.0.11. This release is signed, verified, and safe to install."}
            </p>
          </div>
        </div>

        {/* iPhone ও iPad (iOS) ইনস্টলেশন গাইড */}
        <div id="ios-guide" className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs scroll-mt-24 card-hover-transparent">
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
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
              iOS 14+ Ready
            </span>
          </div>

          <div className="rounded-2xl border border-[#b88e58]/20 bg-[#b88e58]/5 p-4 text-xs text-muted-foreground leading-relaxed">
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
              <div className="size-6 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/30 flex items-center justify-center text-xs font-bold text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5">
                {lang === "en" ? "1" : "১"}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "Safari ব্রাউজারে খুলুন:" : "Open in Safari:"}</strong>{" "}
                {lang === "bn"
                  ? "আপনার iPhone বা iPad এর ডিফল্ট Safari ব্রাউজারে এই ওয়েবসাইটটি খুলুন (অন্যান্য ব্রাউজারে 'Add to Home Screen' সীমাবদ্ধ থাকতে পারে)।"
                  : "Open this website in your iPhone or iPad's default Safari browser."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/30 flex items-center justify-center text-xs font-bold text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5">
                {lang === "en" ? "2" : "২"}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "Share (শেয়ার) আইকনে চাপুন:" : "Tap the Share Icon:"}</strong>{" "}
                {lang === "bn"
                  ? "Safari ব্রাউজারের নিচের মেনুবারে থাকা 'Share' আইকনে (একটি চারকোনা বক্সের ওপর ওপরমুখী তীর চিহ্ন ⬆️) ট্যাপ করুন।"
                  : "Tap the 'Share' icon (a square with an upward arrow ⬆️) located on Safari's bottom toolbar."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/30 flex items-center justify-center text-xs font-bold text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5">
                {lang === "en" ? "3" : "৩"}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "'Add to Home Screen' বেছে নিন:" : "Select 'Add to Home Screen':"}</strong>{" "}
                {lang === "bn"
                  ? "শেয়ার অপশনের তালিকা থেকে নিচের দিকে স্ক্রোল করে 'Add to Home Screen' (হোম স্ক্রিনে যোগ করুন) অপশনে চাপ দিন এবং উপরে ডানপাশে 'Add' বাটনে ট্যাপ করুন।"
                  : "Scroll down in the share sheet, tap 'Add to Home Screen', then tap 'Add' in the top-right corner."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/30 flex items-center justify-center text-xs font-bold text-[#b88e58] dark:text-[#ecd599] shrink-0 mt-0.5">
                {lang === "en" ? "4" : "৪"}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "ফুল-স্ক্রিনে কুরআন পাঠ উপভোগ করুন:" : "Enjoy Full-Screen App:"}</strong>{" "}
                {lang === "bn"
                  ? "আপনার আইফোনের হোমস্ক্রিনে 'কুরআন' আইকনটি তৈরি হয়ে যাবে। সেখানে ট্যাপ করলেই ব্রাউজারের কোনো অ্যাড্রেস বার বা ফ্রেম ছাড়াই একটি খাঁটি নেটিভ অ্যাপের মতো ফুলস্ক্রিনে কুরআন ওপেন হবে।"
                  : "The QURAAN.BD app icon is now on your home screen. Launch it anytime to read the Quran in full-screen mode without browser bars."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

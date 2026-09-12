import { createFileRoute } from "@tanstack/react-router";
import { 
  Download, 
  Smartphone, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Info,
  ExternalLink,
  Package,
  Archive,
  CheckCircle2,
  FileText,
  Lock,
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "কুরআন অ্যান্ড্রয়েড অ্যাপ (১০০% অফলাইন APK v3.0.4) — অফিসিয়াল ইনস্টলার" },
      {
        name: "description",
        content: "Download official কুরআন 100% Offline Android App APK installer (Version 3.0.4). Created by Alam M. 114 Surahs pre-installed, word-by-word meanings, zero internet required.",
      },
      { property: "og:title", content: "কুরআন অ্যান্ড্রয়েড অ্যাপ (১০০% অফলাইন APK v3.0.4)" },
      { property: "og:description", content: "Download official কুরআন 100% Offline Android App APK installer (Version 3.0.4). Created by Alam M. Works completely offline without internet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-card via-card/90 to-card p-6 sm:p-10 text-center shadow-xl backdrop-blur-xl">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

          {/* ব্যাজ */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-6">
            <Sparkles className="size-3.5 animate-pulse" />
            <span>{lang === "bn" ? "১০০% অফলাইন অ্যান্ড্রয়েড ইনস্টলার (v3.0.4)" : "100% Offline Android Installer (v3.0.4)"}</span>
          </div>

          {/* অ্যাপ আইকন */}
          <div className="relative mx-auto size-24 sm:size-28 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 p-3 shadow-2xl flex items-center justify-center mb-5">
            <img 
              src="/favicon.png" 
              alt="কুরআন অ্যাপ আইকন" 
              className="size-full object-contain rounded-2xl drop-shadow-md" 
            />
          </div>

          {/* অ্যাপের নাম */}
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif tracking-tight text-foreground leading-tight">
            <span>কুরআন</span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed font-medium">
            {lang === "bn" 
              ? "সম্পূর্ণ ১০০% অফলাইন — কোন ইন্টারনেট সংযোগ ছাড়াই ১১৪টি সূরার পূর্ণাঙ্গ পাঠ, শব্দে শব্দে অর্থ, ১০টি ডিসপ্লে লেয়ার, একাধিক প্রমিত ও আধুনিক অনুবাদ এবং বিজ্ঞানভিত্তিক গবেষণার সমন্বিত অ্যান্ড্রয়েড অ্যাপ।"
              : "100% Offline — Read all 114 Surahs, word-by-word meanings, 10 display layers, verified translations, and comprehensive scientific notes without any internet connection."}
          </p>

          {/* মেটাডাটা ব্যাজ গ্রিড */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs">
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              🏷️ Version: <strong className="text-primary font-bold">3.0.4 (অফলাইন)</strong>
            </span>
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              👤 Creator: <strong className="text-foreground font-bold">Alam M</strong>
            </span>
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              📦 Size: <strong className="text-foreground font-bold">~২৪.২ MB</strong>
            </span>
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              ⚡ All 114 Surahs Pre-bundled
            </span>
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              🛡️ Signed & Verified (Release APK)
            </span>
          </div>

          {/* ডাউনলোড অ্যাকশন বাটন */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button asChild size="lg" className="w-full sm:w-auto h-12 px-7 text-sm font-bold rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/30 cursor-pointer">
              <a href="/downloads/Quran-Explorer-Offline-v3.0.4.apk" download="Quran-Explorer-Offline-v3.0.4.apk">
                <Download className="size-4.5 mr-2" />
                <span>{lang === "bn" ? "অফলাইন APK ডাউনলোড করুন (v3.0.4)" : "Download Offline APK (v3.0.4)"}</span>
              </a>
            </Button>

            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-12 px-6 text-sm font-semibold rounded-2xl">
              <a 
                href="https://github.com/kaalikolom-ux/quran-explore-pro-5574/releases/download/v3.0.4-offline-apk/Quran-Explorer-Offline-v3.0.4.apk" 
                target="_blank" 
                rel="noreferrer"
              >
                <span>{lang === "bn" ? "GitHub হাই-স্পিড মিরর লিংক" : "GitHub High-Speed Mirror"}</span>
                <ExternalLink className="size-3.5 ml-1.5 opacity-70" />
              </a>
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
            <span>
              {lang === "bn" ? "বিকল্প সরাসরি লিংক:" : "Direct alternate link:"}{" "}
              <a href="/quran.apk" download="Quran-Explorer-Offline-v3.0.4.apk" className="text-emerald-600 dark:text-emerald-400 font-semibold underline underline-offset-2">
                /quran.apk
              </a>
            </span>
            <span>•</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">
              ✓ {lang === "bn" ? "১০০% অফলাইন • ইন্টারনেট ছাড়াই সরাসরি চলে" : "100% Offline • Works with zero internet"}
            </span>
          </div>

          <p className="mt-3 text-[11px] text-muted-foreground/80">
            {lang === "bn" 
              ? "✓ সরাসরি ডিভাইসে ইনস্টলযোগ্য • ভাইরাস ও ম্যালওয়্যার মুক্ত অফিসিয়াল রিলিজ"
              : "✓ Direct Android installable • Safe & verified official release"}
          </p>
        </div>

        {/* অ্যাপের বিশেষ বৈশিষ্ট্যসমূহ */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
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
              {lang === "bn" ? "অ্যান্ড্রয়েড ৭+ সাপোর্ট" : "Android 7.0 - 15"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "লোকাল অ্যাসেট ম্যানেজার স্ট্রিমিং ও আধুনিক ক্রোম WebView আর্কিটেকচার দ্বারা সকল স্মার্টফোনে সর্বোচ্চ গতির পারফরম্যান্স।"
                : "Native AssetManager streaming and modern WebView architecture ensure blazing-fast performance across Nougat through Android 15."}
            </p>
          </div>
        </div>

        {/* ইনস্টলেশন গাইড */}
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Info className="size-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              {lang === "bn" ? "সহজ ৩ ধাপে কীভাবে ইনস্টল করবেন?" : "Easy 3-Step Installation Guide"}
            </h2>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                ১
              </div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lang === "bn" ? "APK ডাউনলোড করুন:" : "Download APK:"}</strong>{" "}
                {lang === "bn"
                  ? "উপরের 'APK ডাউনলোড করুন' বাটনে চাপ দিয়ে ফাইলটি আপনার মোবাইলে সেভ করুন।"
                  : "Click the download button above to save the .apk file on your phone."}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="size-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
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
              <div className="size-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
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
        </div>

        {/* গুগল প্লে স্টোর পাবলিশিং কিট (শুধুমাত্র অ্যাডমিনদের জন্য দৃশ্যমান, সাধারণ ভিজিটরদের থেকে সম্পূর্ণ লুকানো) */}
        {isAdmin && (
          <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-card via-card to-emerald-950/10 p-6 sm:p-8 space-y-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border/80">
              <div className="flex items-center gap-2.5">
                <Package className="size-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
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
                    <div className="size-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <Smartphone className="size-4" />
                    </div>
                    <h3 className="text-sm font-bold text-foreground">
                      {lang === "bn" ? "Android App Bundle (.aab)" : "Android App Bundle (.aab)"}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {lang === "bn"
                      ? "গুগল প্লে কনসোলে রিলিজ আপলোডের মূল ফাইল (v3.0.1 • সাইজ: ~৮৮ KB)। ২০২১ সালের আগস্ট থেকে প্লে স্টোরে AAB বাধ্যতামূলক।"
                      : "The official binary required by Google Play Console (v3.0.1 • Size: ~88 KB). Mandatory format for Play Store releases."}
                  </p>
                </div>
                <Button asChild size="sm" className="w-full h-10 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white">
                  <a href="/quran.aab" download="quran-v3.0.1.aab">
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
                <Button asChild variant="outline" size="sm" className="w-full h-10 text-xs font-semibold rounded-xl border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10">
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
                <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "bn" ? "গুগল প্লে কনসোলে আপলোডের ৪টি সহজ ধাপ:" : "4 Steps to Publish in Google Play Console:"}</span>
              </h3>
              <ul className="text-xs text-muted-foreground space-y-2 list-none">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">১.</span>
                  <span>
                    <strong>play.google.com/console</strong>-এ লগইন করে <strong>"Create app"</strong> বাটনে চাপুন (App Name: <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">কুরআন — Quran Explorer</code>)।
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">২.</span>
                  <span>
                    <strong>"Production"</strong> বা <strong>"Testing"</strong> মেনু থেকে <strong>"Create new release"</strong>-এ ক্লিক করে ডাউনলোডকৃত <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">quran-v3.0.1.aab</code> ফাইলটি আপলোড করুন।
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">৩.</span>
                  <span>
                    <strong>"Main store listing"</strong>-এ গিয়ে প্যাকেজের <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">store-listing.txt</code> থেকে টাইটেল, শর্ট ও ফুল ডেসক্রিপশন পেস্ট করুন এবং 512x512 আইকন ও 1024x500 ব্যানার আপলোড করুন।
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-foreground shrink-0">৪.</span>
                  <span>
                    <strong>Privacy policy</strong> ফিল্ডে আমাদের লাইভ লিংক <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground">https://wooniche.com/privacy</code> পেস্ট করুন এবং অ্যাপটি রিভিউয়ের জন্য জমা দিন!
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

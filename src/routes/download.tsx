import { createFileRoute } from "@tanstack/react-router";
import { 
  Download, 
  Smartphone, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Info,
  ExternalLink
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Qur'an Explorer Android App (APK v3.0.0) — কুরআন অন্বেষা" },
      {
        name: "description",
        content: "Download official Qur'an Explorer Android App APK installer (Version 3.0.0). Created by Alam M. Fast, lightweight and seamless Quran reading.",
      },
      { property: "og:title", content: "Qur'an Explorer Android App (APK v3.0.0)" },
      { property: "og:description", content: "Download official Qur'an Explorer Android App APK installer (Version 3.0.0). Created by Alam M." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DownloadPage,
});

function DownloadPage() {
  const { lang } = usePrefs();

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-10">
        
        {/* হিরো সেকশন */}
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-card via-card/90 to-card p-6 sm:p-10 text-center shadow-xl backdrop-blur-xl">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

          {/* ব্যাজ */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-6">
            <Sparkles className="size-3.5 animate-pulse" />
            <span>{lang === "bn" ? "অফিসিয়াল অ্যান্ড্রয়েড ইনস্টলার" : "Official Android Installer"}</span>
          </div>

          {/* অ্যাপ আইকন */}
          <div className="relative mx-auto size-24 sm:size-28 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 p-3 shadow-2xl flex items-center justify-center mb-5">
            <img 
              src="/favicon.png" 
              alt="Qur'an Explorer Icon" 
              className="size-full object-contain rounded-2xl drop-shadow-md" 
            />
          </div>

          {/* দুই লাইনে সাজানো অ্যাপের নাম */}
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif tracking-tight text-foreground leading-tight">
            <span>Qur'an</span>
            <br />
            <span className="text-emerald-600 dark:text-emerald-400">Explorer</span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed font-medium">
            {lang === "bn" 
              ? "শব্দে শব্দে অর্থ, ১০টি ডিসপ্লে লেয়ার, একাধিক প্রমিত ও আধুনিক অনুবাদ এবং বিজ্ঞানভিত্তিক গবেষণার সমন্বিত পূর্ণাঙ্গ অ্যান্ড্রয়েড অ্যাপ।"
              : "Word by word meanings, 10 display layers, verified translations, and comprehensive scientific notes."}
          </p>

          {/* মেটাডাটা ব্যাজ গ্রিড */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs">
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              🏷️ Version: <strong className="text-primary font-bold">3.0.0</strong>
            </span>
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              👤 Creator: <strong className="text-foreground font-bold">Alam M</strong>
            </span>
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              📦 Size: <strong className="text-foreground font-bold">~99 KB</strong>
            </span>
            <span className="px-3 py-1 rounded-xl bg-secondary text-foreground border border-border/80 font-medium">
              🛡️ Signed & Verified (v2 + v3)
            </span>
          </div>

          {/* ডাউনলোড অ্যাকশন বাটন */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button asChild size="lg" className="w-full sm:w-auto h-12 px-7 text-sm font-bold rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/30 cursor-pointer">
              <a href="/quran-explorer.apk" download="quran-explorer-v3.0.0.apk">
                <Download className="size-4.5 mr-2" />
                <span>{lang === "bn" ? "APK ডাউনলোড করুন (v3.0.0)" : "Download APK (v3.0.0)"}</span>
              </a>
            </Button>

            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-12 px-6 text-sm font-semibold rounded-2xl">
              <a href="/downloads/quran-explorer-v3.0.0.apk" download="quran-explorer-v3.0.0.apk">
                <span>{lang === "bn" ? "মিরর ডাউনলোড লিংক" : "Mirror Download Link"}</span>
                <ExternalLink className="size-3.5 ml-1.5 opacity-70" />
              </a>
            </Button>
          </div>

          <p className="mt-3 text-[11px] text-muted-foreground/80">
            {lang === "bn" 
              ? "✓ সরাসরি ডিভাইসে ইনস্টলযোগ্য • ভাইরাস ও ম্যালওয়্যার মুক্ত রিলিজ"
              : "✓ Direct Android installable • Safe & verified release"}
          </p>
        </div>

        {/* অ্যাপের বিশেষ বৈশিষ্ট্যসমূহ */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Smartphone className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "দুই লাইনে অ্যাপের নাম" : "Two-Line App Label"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "মোবাইলের হোমস্ক্রিন বা অ্যাপ ড্রয়ারে 'Qur'an' ও 'Explorer' দুই লাইনে স্পষ্ট দৃশ্যমান থাকবে, কোনো লেখা কেটে যাবে না।"
                : "The app name cleanly wraps into two lines on Android launcher so 'Explorer' never gets truncated."}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-xs">
            <div className="size-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Cpu className="size-4" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              {lang === "bn" ? "আল্ট্রা-লাইট মাত্র ৯৯ KB" : "Ultra-Light 99 KB"}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "কোনো অতিরিক্ত ব্লটওয়্যার বা ব্যাকগ্রাউন্ড ব্যাটারি খরচ ছাড়া সেকেন্ডের মধ্যে ডাউনলোড ও ইনস্টল হয়।"
                : "Zero bloatware, minimal battery footprint, installs instantaneously with minimal storage."}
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
                ? "Target SDK 33 এবং আধুনিক ক্রোম WebView আর্কিটেকচার দ্বারা সকল আধুনিক ও পূর্ববর্তী ফোনে সর্বোচ্চ পারফরম্যান্স।"
                : "Full hardware acceleration and edge-to-edge support across Nougat through Android 15."}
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
                  ? "ইনস্টলেশন সম্পন্ন হলে হোমস্ক্রিনে দুই লাইনে সাজানো পরিপাটি Qur'an Explorer আইকনটিতে ট্যাপ করে নিরবচ্ছিন্ন কুরআন পাঠ শুরু করুন।"
                  : "Once installed, launch the cleanly wrapped Qur'an Explorer icon from your home screen."}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

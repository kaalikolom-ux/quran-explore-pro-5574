import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { 
  Sliders, 
  SlidersHorizontal,
  Users,
  Download, 
  Check, 
  Type, 
  HardDrive, 
  RefreshCw,
  Layers,
  Database,
  Eye,
  Sun,
  Moon,
  Sparkles,
  Globe,
  ShieldCheck,
  Lock,
  Headphones,
} from "lucide-react";
import { toast } from "sonner";

import { usePrefs, type Prefs, type ThemeMode, type TranslationAudioPermissions } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { saveSurahOffline } from "@/lib/offline";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const LAYER_TO_TRACK_MAP: Record<string, keyof TranslationAudioPermissions> = {
  showConventionalBn: "conventional_bn",
  showConventionalEn: "conventional_en",
  showCoreMeaningBn: "core_meaning_bn",
  showCoreMeaningEn: "core_meaning_en",
  showModernBn: "modern_bn",
  showModernEn: "modern_en",
  showArabic: "arabic",
};

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { isAdmin } = useIsAdmin();
  const {
    prefs,
    publicPermissions,
    userPermissions,
    updatePref,
    updatePublicPermission,
    translationAudioPermissions,
    updateTranslationAudioPermission,
    isTranslationAudioAllowed,
    isLayerAllowed,
    lang,
    themeMode,
    setThemeMode,
  } = usePrefs();

  const [downloadingSurahs, setDownloadingSurahs] = useState(false);
  const [downloadingAyahs, setDownloadingAyahs] = useState(false);
  const [surahProgress, setSurahProgress] = useState<number | null>(null);
  const [ayahProgress, setAyahProgress] = useState<number | null>(null);

  const handleDownloadAllSurahs = async () => {
    setDownloadingSurahs(true);
    setSurahProgress(0);
    try {
      for (let i = 1; i <= 114; i++) {
        const url = `/data/quran/surahs/${i}.json`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          await saveSurahOffline(i, data);
        }
        setSurahProgress(Math.round((i / 114) * 100));
      }
      toast.success(lang === "bn" ? "১১৪টি সুরার ডাটা অফলাইনে সম্পূর্ণ সংরক্ষিত হয়েছে!" : "All 114 surahs cached offline successfully!");
    } catch (e) {
      console.error(e);
      toast.error(lang === "bn" ? "ডাউনলোডে সমস্যা হয়েছে, ইন্টারনেট চেক করুন" : "Download failed, check connection");
    } finally {
      setDownloadingSurahs(false);
      setTimeout(() => setSurahProgress(null), 3000);
    }
  };

  const handleDownloadAllAyahs = async () => {
    setDownloadingAyahs(true);
    setAyahProgress(0);
    try {
      for (let i = 1; i <= 114; i++) {
        const url = `/data/quran/surahs/${i}.json`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          await saveSurahOffline(i, data);
        }
        setAyahProgress(Math.round((i / 114) * 100));
      }
      toast.success(lang === "bn" ? "৬২৩৬টি আয়াত ও শব্দকোষ অফলাইনে সম্পূর্ণ সংরক্ষিত!" : "All 6236 ayahs & roots saved offline!");
    } catch (e) {
      console.error(e);
      toast.error(lang === "bn" ? "সংরক্ষণে ত্রুটি হয়েছে" : "Failed to save offline");
    } finally {
      setDownloadingAyahs(false);
      setTimeout(() => setAyahProgress(null), 3000);
    }
  };

  const displayLayers: { key: keyof Prefs; title: string; desc: string }[] = [
    {
      key: "showSurahScientificMeaning",
      title: lang === "bn" ? "১. সুরার নামের প্রচলিত ও আধুনিক অর্থ" : "1. Surah Names: Conventional & Modern Meaning",
      desc: lang === "bn" ? "প্রতিটি সুরার শীর্ষে প্রচলিত অর্থ ও আধুনিক বিজ্ঞানভিত্তিক গবেষণামূলক অর্থ প্রদর্শন" : "Display conventional and modern contextual meanings in surah headers",
    },
    {
      key: "showMetaData",
      title: lang === "bn" ? "২. মেটাডাটা (Meta Data)" : "2. Ayah Meta Data",
      desc: lang === "bn" ? "প্রতিটি আয়াতের নম্বরের পাশে বিষয়ভিত্তিক মেটা ডাটা ও টপিক ট্যাগ প্রদর্শন" : "Display contextual topic and metadata next to ayah numbers",
    },
    {
      key: "showWordByWord",
      title: lang === "bn" ? "৩. শব্দে শব্দে অর্থ" : "3. Word by Word Meaning",
      desc: lang === "bn" ? "প্রতিটি শব্দের নিচে স্বতন্ত্র অর্থ ও উচ্চারণ" : "Meaning & transliteration under each word",
    },
    {
      key: "showTransliteration",
      title: lang === "bn" ? "৪. উচ্চারণ (Transliteration)" : "4. Ayah Transliteration",
      desc: lang === "bn" ? "সহজে পড়ার জন্য আয়াতের উচ্চারণ নির্দেশিকা" : "Full ayah phonetic reading guide",
    },
    {
      key: "showConventionalBn",
      title: lang === "bn" ? "৫. আক্ষরিক অনুবাদ" : "5. Literal Translation",
      desc: lang === "bn" ? "মুহিউদ্দীন খান / তাইসিরুল কুরআন (Greentech)" : "Literal Bengali translation",
    },
    {
      key: "showConventionalEn",
      title: lang === "bn" ? "৬. Surface Translation" : "6. Surface Translation",
      desc: lang === "bn" ? "সহীহ ইন্টারন্যাশনাল স্ট্যান্ডার্ড অনুবাদ (Greentech)" : "Sahih International translation",
    },
    {
      key: "showCoreMeaningBn",
      title: lang === "bn" ? "৭. অন্তর্গত অনুবাদ" : "7. Interlinear Translation (Bangla)",
      desc: lang === "bn" ? "আয়াতের অন্তর্গত ভাবার্থ ও মূল বার্তা" : "Inherent contextual translation in Bangla",
    },
    {
      key: "showCoreMeaningEn",
      title: lang === "bn" ? "৮. Interlinear Translation" : "8. Interlinear Translation",
      desc: lang === "bn" ? "আয়াতের ইন্টারলিনিয়ার ইংরেজি ভাবার্থ ও মূল বার্তা" : "Interlinear contextual translation in English",
    },
    {
      key: "showModernBn",
      title: lang === "bn" ? "৯. বৈজ্ঞানিক অনুবাদ" : "9. Scientific Translation (Bangla)",
      desc: lang === "bn" ? "আমাদের আধুনিক ও সমসাময়িক বিজ্ঞানভিত্তিক বাংলা অনুবাদ" : "Contemporary scientific Bengali translation",
    },
    {
      key: "showModernEn",
      title: lang === "bn" ? "১০. বৈজ্ঞানিক অনুবাদ (ইংরেজি)" : "10. Scientific Translation (English)",
      desc: lang === "bn" ? "আমাদের সমসাময়িক বিজ্ঞানভিত্তিক ইংরেজি অনুবাদ" : "Contemporary scientific English translation",
    },
    {
      key: "showLexicon",
      title: lang === "bn" ? "১১. অভিধান / Lexicon" : "11. Lexicon / Vocabulary",
      desc: lang === "bn" ? "শব্দকোষ, মূল ধাতু (Root) ও ব্যাকরণগত বিশ্লেষণ" : "Vocabulary, Arabic roots and grammatical notes",
    },
    {
      key: "showLexiconScientific",
      title: lang === "bn" ? "১২. লেক্সিকন নোট (Lexicon Notes)" : "12. Lexicon Notes & Research",
      desc: lang === "bn" ? "অভিধানে আধুনিক বিজ্ঞানভিত্তিক ব্যাখ্যা, প্রেক্ষাপট ও বিস্তারিত নোট প্রদর্শন" : "Show scientific insights, contextual notes, and deep research in lexicon",
    },
    {
      key: "showLogicalConsistency",
      title: lang === "bn" ? "১৩. লজিক্যাল কন্সিসট্যান্সি (৪:৮২)" : "13. Logical Consistency Framework (4:82)",
      desc: lang === "bn" ? "কুরআনের সার্বজনীন ইনফরমেশন আর্কিটেকচার ও অভ্যন্তরীণ সামঞ্জস্য বিশ্লেষণ" : "Display internal non-contradiction & universal systemic harmony analysis",
    },
    {
      key: "showAudioPlayback",
      title: lang === "bn" ? "১৪. সুরার অডিও প্লেব্যাক (Audio Playback)" : "14. Audio Playback & Recitation",
      desc: lang === "bn" ? "আরবী তেলাওয়াত ও বহুভাষিক AI অনুবাদ পাঠের অডিও প্লেয়ার ও অডিও কন্ট্রোল" : "Arabic recitation and multilingual AI translation audio playback controls",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 space-y-8">
      <div className="flex items-center justify-between border-b border-border/60 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Sliders className="size-6 text-primary" />
            {lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings & Preferences"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {lang === "bn"
              ? "অফলাইন ডাটা, ফন্ট সাইজ এবং ডিসপ্লে লেয়ার কাস্টমাইজ করুন"
              : "Manage offline data, font scaling and customize display layers"}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
          <Check className="size-3" />
          {lang === "bn" ? "স্বয়ংক্রিয় সংরক্ষিত" : "Auto saved"}
        </span>
      </div>

      {/* ১. চক্ষু-বান্ধব থিম ও আলোর তীব্রতা (Eye-Comfort & Theme Selection) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Eye className="size-4 text-primary" />
            <span>{lang === "bn" ? "চক্ষু-বান্ধব থিম ও ব্যাকগ্রাউন্ড কালার" : "Eye-Comfort Themes & Color Tone"}</span>
          </div>
          <span className="text-[11px] text-muted-foreground font-medium hidden sm:inline">
            {lang === "bn" ? "পড়ার স্বাচ্ছন্দ্যের জন্য নিজের মতো সাজিয়ে নিন" : "Personalize for relaxed reading"}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          {/* Option 1: Mushaf Sepia (Warm Paper) */}
          <button
            type="button"
            onClick={() => setThemeMode("sepia")}
            className={`group relative flex flex-col justify-between rounded-xl border-2 p-3 sm:p-3.5 text-left transition-all cursor-pointer bg-[#fbf7ee] ${
              themeMode === "sepia"
                ? "border-[#1f6f43] ring-2 ring-[#1f6f43]/40 shadow-md scale-[1.01]"
                : "border-[#e2d3bb] hover:border-[#1f6f43]/60 shadow-xs"
            }`}
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#2c231b]">
                  <span className="size-3 sm:size-3.5 rounded-full bg-[#f4ecdc] border border-[#e2d3bb] inline-block shadow-xs shrink-0" />
                  {lang === "bn" ? "মুসহাফ সেপিয়া" : "Mushaf Sepia"}
                </span>
                <span className="self-start sm:self-auto rounded-full bg-[#ede2cf] px-1.5 py-0.5 text-[8px] sm:text-[9px] font-bold text-[#1f6f43] border border-[#e2d3bb]">
                  {lang === "bn" ? "চোখের প্রশান্তি" : "Eye Comfort"}
                </span>
              </div>
              <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] text-[#796c5c] leading-relaxed">
                {lang === "bn"
                  ? "মুদ্রিত কুরআনের মতো উষ্ণ ক্রিম পেপার টোন। চোখে আলো লাগে না।"
                  : "Warm parchment cream tone with zero harsh glare."}
              </p>
            </div>
            <div className="mt-2.5 sm:mt-3 flex items-center justify-between border-t border-[#e2d3bb] pt-1.5 sm:pt-2 text-[10px] sm:text-[11px]">
              <span className="font-mono text-[#1f6f43] font-bold">
                {themeMode === "sepia" ? "✓ " + (lang === "bn" ? "সক্রিয়" : "Active") : (lang === "bn" ? "নির্বাচন করুন" : "Select")}
              </span>
            </div>
          </button>

          {/* Option 2: Soft Slate / Mist (Blue Filter) */}
          <button
            type="button"
            onClick={() => setThemeMode("slate")}
            className={`group relative flex flex-col justify-between rounded-xl border-2 p-3 sm:p-3.5 text-left transition-all cursor-pointer bg-[#f1f5f9] ${
              themeMode === "slate"
                ? "border-[#2563eb] ring-2 ring-[#2563eb]/40 shadow-md scale-[1.01]"
                : "border-[#cbd5e1] hover:border-[#2563eb]/60 shadow-xs"
            }`}
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#1e293b]">
                  <span className="size-3 sm:size-3.5 rounded-full bg-[#e2e8f0] border border-[#cbd5e1] inline-block shadow-xs shrink-0" />
                  {lang === "bn" ? "নরম স্লেট" : "Soft Slate"}
                </span>
                <span className="self-start sm:self-auto rounded-full bg-[#dbeafe] px-1.5 py-0.5 text-[8px] sm:text-[9px] font-bold text-[#1e40af] border border-[#bfdbfe]">
                  {lang === "bn" ? "ব্লু-ফিল্টার" : "Blue Filter"}
                </span>
              </div>
              <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] text-[#64748b] leading-relaxed">
                {lang === "bn"
                  ? "নরম কুল পেপার টোন। অতিরিক্ত নীল আলোর ক্লান্তি দূর করে।"
                  : "Cool pastel slate background, reducing fatigue."}
              </p>
            </div>
            <div className="mt-2.5 sm:mt-3 flex items-center justify-between border-t border-[#cbd5e1] pt-1.5 sm:pt-2 text-[10px] sm:text-[11px]">
              <span className="font-mono text-[#2563eb] font-bold">
                {themeMode === "slate" ? "✓ " + (lang === "bn" ? "সক্রিয়" : "Active") : (lang === "bn" ? "নির্বাচন করুন" : "Select")}
              </span>
            </div>
          </button>

          {/* Option 3: Midnight Dark */}
          <button
            type="button"
            onClick={() => setThemeMode("dark")}
            className={`group relative flex flex-col justify-between rounded-xl border-2 p-3 sm:p-3.5 text-left transition-all cursor-pointer bg-[#141414] ${
              themeMode === "dark"
                ? "border-[#4a90e2] ring-2 ring-[#4a90e2]/40 shadow-md scale-[1.01]"
                : "border-white/15 hover:border-[#4a90e2]/60 shadow-xs"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#f4f4f5]">
                  <span className="size-3 sm:size-3.5 rounded-full bg-[#1c1c1f] border border-white/25 inline-block shadow-xs shrink-0" />
                  {lang === "bn" ? "মিডনাইট ডার্ক" : "Midnight Dark"}
                </span>
                <Moon className="size-3.5 text-[#4a90e2]" />
              </div>
              <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] text-[#a1a1aa] leading-relaxed">
                {lang === "bn"
                  ? "গভীর ডার্ক ব্যাকগ্রাউন্ড। রাতে পড়ার জন্য ও ওলেড ডিসপ্লেতে চমৎকার।"
                  : "Deep dark background, optimal for night reading."}
              </p>
            </div>
            <div className="mt-2.5 sm:mt-3 flex items-center justify-between border-t border-white/15 pt-1.5 sm:pt-2 text-[10px] sm:text-[11px]">
              <span className="font-mono text-[#4a90e2] font-bold">
                {themeMode === "dark" ? "✓ " + (lang === "bn" ? "সক্রিয়" : "Active") : (lang === "bn" ? "নির্বাচন করুন" : "Select")}
              </span>
            </div>
          </button>

          {/* Option 4: Pure Light */}
          <button
            type="button"
            onClick={() => setThemeMode("light")}
            className={`group relative flex flex-col justify-between rounded-xl border-2 p-3 sm:p-3.5 text-left transition-all cursor-pointer bg-[#ffffff] ${
              themeMode === "light"
                ? "border-[#2a6f97] ring-2 ring-[#2a6f97]/40 shadow-md scale-[1.01]"
                : "border-[#dee2e6] hover:border-[#2a6f97]/60 shadow-xs"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#18181b]">
                  <span className="size-3 sm:size-3.5 rounded-full bg-[#f8f9fa] border border-[#dee2e6] inline-block shadow-xs shrink-0" />
                  {lang === "bn" ? "স্বাভাবিক লাইট" : "Classic Light"}
                </span>
                <Sun className="size-3.5 text-[#f59e0b]" />
              </div>
              <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] text-[#52525b] leading-relaxed">
                {lang === "bn"
                  ? "দিনের আলো ও সর্বোচ্চ স্পষ্টতার জন্য স্বাভাবিক সাদা মোড।"
                  : "Crisp white background for daylight environments."}
              </p>
            </div>
            <div className="mt-2.5 sm:mt-3 flex items-center justify-between border-t border-[#dee2e6] pt-1.5 sm:pt-2 text-[10px] sm:text-[11px]">
              <span className="font-mono text-[#2a6f97] font-bold">
                {themeMode === "light" ? "✓ " + (lang === "bn" ? "সক্রিয়" : "Active") : (lang === "bn" ? "নির্বাচন করুন" : "Select")}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* ২. ফন্ট সাইজ সেটিংস */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Type className="size-4 text-primary" />
          <span>{lang === "bn" ? "ফন্ট সাইজ সেটিংস" : "Font Size Settings"}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold text-foreground">
                {lang === "bn" ? "আরবি ফন্ট সাইজ" : "Arabic Font Size"}
              </Label>
              <span className="font-mono text-xs text-primary font-bold">{prefs.arabicFontSize}px</span>
            </div>
            <Slider
              value={[prefs.arabicFontSize]}
              min={20}
              max={52}
              step={1}
              onValueChange={(val) => updatePref("arabicFontSize", val[0])}
              className="py-1 cursor-pointer"
            />
            <div className="text-center pt-2 border-t border-border/40">
              <p className="arabic text-foreground font-normal leading-relaxed" style={{ fontSize: `${prefs.arabicFontSize}px` }}>
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold text-foreground">
                {lang === "bn" ? "অনুবাদ ফন্ট সাইজ" : "Translation Font Size"}
              </Label>
              <span className="font-mono text-xs text-primary font-bold">{prefs.translationFontSize}px</span>
            </div>
            <Slider
              value={[prefs.translationFontSize]}
              min={12}
              max={28}
              step={1}
              onValueChange={(val) => updatePref("translationFontSize", val[0])}
              className="py-1 cursor-pointer"
            />
            <div className="text-center pt-3 border-t border-border/40">
              <p className="text-muted-foreground leading-relaxed" style={{ fontSize: `${prefs.translationFontSize}px` }}>
                পরম করুণাময় অতি দয়ালু আল্লাহর নামে
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* অফলাইন ডাউনলোড */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Database className="size-4 text-primary" />
          <span>{lang === "bn" ? "অফলাইন ডাউনলোড ম্যানেজমেন্ট" : "Offline Data Management"}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3 shadow-xs">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {lang === "bn" ? "১. সুরা ডাউনলোড (১১৪টি)" : "1. Download Surahs (114)"}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {lang === "bn" ? "সম্পূর্ণ ১১৪টি সূরার লোকাল ডাটা ক্যাশ করুন" : "Cache all 114 surahs for full offline access"}
                </p>
              </div>
              <HardDrive className="size-5 text-muted-foreground" />
            </div>

            {surahProgress !== null && (
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>ডাউনলোড হচ্ছে...</span>
                  <span>{surahProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-300" style={{ width: `${surahProgress}%` }} />
                </div>
              </div>
            )}

            <Button
              size="sm"
              variant="outline"
              disabled={downloadingSurahs}
              onClick={handleDownloadAllSurahs}
              className="w-full text-xs h-8 cursor-pointer"
            >
              {downloadingSurahs ? (
                <>
                  <RefreshCw className="size-3.5 mr-1.5 animate-spin" />
                  ডাউনলোড হচ্ছে ({surahProgress}%)
                </>
              ) : (
                <>
                  <Download className="size-3.5 mr-1.5" />
                  ১১৪টি সুরা ডাউনলোড করুন
                </>
              )}
            </Button>
          </div>

          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3 shadow-xs">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {lang === "bn" ? "২. আয়াত ডাউনলোড (৬২৩৬টি)" : "2. Download Ayahs (6236)"}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {lang === "bn" ? "শব্দে শব্দে অর্থ ও রুটসহ অফলাইন ডাটা সেভ করুন" : "Save all ayahs with words and roots"}
                </p>
              </div>
              <Download className="size-5 text-muted-foreground" />
            </div>

            {ayahProgress !== null && (
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>সংরক্ষণ হচ্ছে...</span>
                  <span>{ayahProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 transition-all duration-300" style={{ width: `${ayahProgress}%` }} />
                </div>
              </div>
            )}

            <Button
              size="sm"
              variant="outline"
              disabled={downloadingAyahs}
              onClick={handleDownloadAllAyahs}
              className="w-full text-xs h-8 cursor-pointer"
            >
              {downloadingAyahs ? (
                <>
                  <RefreshCw className="size-3.5 mr-1.5 animate-spin" />
                  সংরক্ষণ হচ্ছে ({ayahProgress}%)
                </>
              ) : (
                <>
                  <Download className="size-3.5 mr-1.5" />
                  ৬২৩৬টি আয়াত অফলাইন সেভ করুন
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* ডিসপ্লে লেয়ার সেটিংস */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Layers className="size-4 text-primary" />
            <span>{lang === "bn" ? "প্রদর্শন সেটিংস (Display Layers)" : "Display Layers"}</span>
          </div>

          {isAdmin && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
              <ShieldCheck className="size-3.5" />
              {lang === "bn" ? "এডমিন মোড: ভিজিটর অনুমোদন সক্রিয়" : "Admin Mode: Visitor Access Control"}
            </span>
          )}
        </div>

        {isAdmin && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10 p-4 text-xs text-muted-foreground space-y-3">
            <div className="flex items-start gap-2.5">
              <Globe className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed flex-1">
                <span className="font-semibold text-foreground">
                  {lang === "bn" ? "এডমিন মাস্টার কন্ট্রোল:" : "Admin Master Control:"}
                </span>{" "}
                {lang === "bn"
                  ? "আপনি যেভাবে অনুমোদন দেবেন, সাধারণ ভিজিটররা ঠিক ততটুকুই দেখতে পাবে। কোনো অনুবাদ বা মেটা ডাটা অপশন প্রস্তুতাধীন থাকলে তার নিচের ভিজিটর সুইচটি বন্ধ করে রাখুন—এতে সাধারণ ভিজিটর তা দেখতে পাবে না, কিন্তু এডমিন হিসেবে আপনি সবসময় দেখতে ও এডিট করতে পারবেন।"
                  : "You control exactly what public visitors see. Turn off public access for work-in-progress layers so visitors won't see them, while you as admin can always view and edit."}
              </div>
            </div>

            <div className="pt-2 border-t border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <span className="text-[11px] text-foreground font-medium flex items-center gap-1.5">
                <SlidersHorizontal className="size-3.5 text-emerald-600" />
                {lang === "bn"
                  ? "নির্দিষ্ট গ্রাহকের পারমিশন বা ১১৪টি সুরার স্বতন্ত্র অডিও কন্ট্রোল করতে চান?"
                  : "Want to grant specific user access or configure per-surah audio controls?"}
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <Button asChild size="sm" variant="outline" className="h-7 text-xs px-3 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer shrink-0">
                  <Link to="/admin" search={{ tab: "surah-audio" }}>
                    <Headphones className="size-3.5 mr-1.5" />
                    {lang === "bn" ? "সুরার অডিও কন্ট্রোল" : "Surah Audio Panel"}
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="h-7 text-xs px-3 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer shrink-0">
                  <Link to="/admin" search={{ tab: "subs" }}>
                    <Users className="size-3.5 mr-1.5" />
                    {lang === "bn" ? "ইউজার পারমিশন প্যানেল" : "User Access Panel"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayLayers.map((layer) => {
            const isChecked = prefs[layer.key] === true;
            const isPublicAllowed = publicPermissions[layer.key] ?? true;
            const isAllowedForMe = isLayerAllowed(layer.key, isAdmin);
            const isRestrictedForVisitor = !isAdmin && !isAllowedForMe;

            return (
              <div
                key={layer.key}
                className={`flex flex-col justify-between rounded-xl border p-4 shadow-xs transition-all ${
                  isRestrictedForVisitor
                    ? "border-border/40 bg-muted/20 opacity-70"
                    : "border-border/70 bg-card hover:border-border"
                }`}
              >
                {/* শীর্ষ অংশ: লেয়ারের নাম ও ইউজারের নিজস্ব ডিসপ্লে টগল */}
                <div
                  className="flex items-start justify-between gap-3 cursor-pointer select-none"
                  onClick={() => {
                    if (!isRestrictedForVisitor) {
                      updatePref(layer.key, !isChecked);
                    }
                  }}
                >
                  <div className="space-y-1 select-none flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-foreground cursor-pointer">
                        {layer.title}
                      </span>
                      {isRestrictedForVisitor && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
                          <Lock className="size-2.5" />
                          {lang === "bn" ? "প্রস্তুতাধীন" : "Work in Progress"}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {layer.desc}
                    </p>
                  </div>

                  <div onClick={(e) => e.stopPropagation()}>
                    <Switch
                      id={layer.key}
                      disabled={isRestrictedForVisitor}
                      checked={isChecked}
                      onCheckedChange={(val) => updatePref(layer.key, val)}
                    />
                  </div>
                </div>

                {/* এডমিন মাস্টার অংশ: ভিজিটরদের জন্য গ্লোবাল অনুমতি টগল সুইচ */}
                {isAdmin && (
                  <div 
                    className="mt-3.5 pt-3 border-t border-border/50 flex items-center justify-between gap-2 cursor-pointer hover:opacity-90 transition-opacity select-none"
                    onClick={async () => {
                      const nextVal = !isPublicAllowed;
                      await updatePublicPermission(layer.key, nextVal);
                      toast.success(
                        lang === "bn" 
                          ? `"${layer.title}" সাধারণ ভিজিটরদের জন্য ${nextVal ? "উন্মুক্ত" : "লুকানো/স্থগিত"} করা হয়েছে`
                          : `"${layer.title}" is now ${nextVal ? "visible" : "hidden"} for public visitors`
                      );
                    }}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Globe className={`size-3.5 shrink-0 ${isPublicAllowed ? "text-emerald-500" : "text-amber-500"}`} />
                      <span className="text-xs font-semibold text-foreground/90 truncate">
                        {lang === "bn" ? "ভিজিটর অনুমোদন:" : "Visitor Access:"}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                        isPublicAllowed 
                          ? "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400" 
                          : "text-amber-600 bg-amber-500/10 dark:text-amber-400"
                      }`}>
                        {isPublicAllowed 
                          ? (lang === "bn" ? "উন্মুক্ত" : "Allowed") 
                          : (lang === "bn" ? "লুকানো (Hidden)" : "Restricted")}
                      </span>
                    </div>

                    <div onClick={(e) => e.stopPropagation()}>
                      <Switch
                        id={`admin-perm-${layer.key}`}
                        checked={isPublicAllowed}
                        onCheckedChange={async (val) => {
                          await updatePublicPermission(layer.key, val);
                          toast.success(
                            lang === "bn" 
                              ? `"${layer.title}" সাধারণ ভিজিটরদের জন্য ${val ? "উন্মুক্ত" : "লুকানো/স্থগিত"} করা হয়েছে`
                              : `"${layer.title}" is now ${val ? "visible" : "hidden"} for public visitors`
                          );
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* এডমিন অংশ: সুনির্দিষ্ট অনুবাদের অডিও প্লেব্যাক অনুমতি সুইচ */}
                {isAdmin && LAYER_TO_TRACK_MAP[layer.key] && (
                  <div 
                    className="mt-2.5 pt-2.5 border-t border-dashed border-border/50 flex items-center justify-between gap-2 cursor-pointer hover:opacity-90 transition-opacity select-none"
                    onClick={async () => {
                      const trackId = LAYER_TO_TRACK_MAP[layer.key];
                      const isAudioAllowed = isTranslationAudioAllowed(trackId, false);
                      const nextVal = !isAudioAllowed;
                      await updateTranslationAudioPermission(trackId, nextVal);
                      toast.success(
                        lang === "bn" 
                          ? `এই অনুবাদের অডিও প্লেব্যাক সাধারণ ভিজিটরদের জন্য ${nextVal ? "উন্মুক্ত" : "লুকানো/স্থগিত"} করা হয়েছে`
                          : `Audio playback for this translation is now ${nextVal ? "allowed" : "restricted"} for visitors`
                      );
                    }}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Headphones className={`size-3.5 shrink-0 ${isTranslationAudioAllowed(LAYER_TO_TRACK_MAP[layer.key], false) ? "text-emerald-500" : "text-amber-500"}`} />
                      <span className="text-xs font-semibold text-foreground/90 truncate">
                        {lang === "bn" ? "ভিজিটর অডিও প্লেব্যাক:" : "Visitor Audio Access:"}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                        isTranslationAudioAllowed(LAYER_TO_TRACK_MAP[layer.key], false)
                          ? "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400" 
                          : "text-amber-600 bg-amber-500/10 dark:text-amber-400"
                      }`}>
                        {isTranslationAudioAllowed(LAYER_TO_TRACK_MAP[layer.key], false)
                          ? (lang === "bn" ? "উন্মুক্ত" : "Allowed") 
                          : (lang === "bn" ? "লুকানো (Hidden)" : "Restricted")}
                      </span>
                    </div>

                    <div onClick={(e) => e.stopPropagation()}>
                      <Switch
                        id={`admin-trans-audio-${layer.key}`}
                        checked={isTranslationAudioAllowed(LAYER_TO_TRACK_MAP[layer.key], false)}
                        onCheckedChange={async (val) => {
                          const trackId = LAYER_TO_TRACK_MAP[layer.key];
                          await updateTranslationAudioPermission(trackId, val);
                          toast.success(
                            lang === "bn" 
                              ? `এই অনুবাদের অডিও প্লেব্যাক সাধারণ ভিজিটরদের জন্য ${val ? "উন্মুক্ত" : "লুকানো/স্থগিত"} করা হয়েছে`
                              : `Audio playback for this translation is now ${val ? "allowed" : "restricted"} for visitors`
                          );
                        }}
                      />
                    </div>
                  </div>
                )}

                {isAdmin && layer.key === "showAudioPlayback" && (
                  <div className="mt-2.5 pt-2.5 border-t border-dashed border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-[11px] text-muted-foreground">
                      {lang === "bn" ? "সুনির্দিষ্ট অনুবাদের অডিও ও ১১৪টি সুরার পৃথক অডিও কন্ট্রোল:" : "Translation & Per-surah audio controls:"}
                    </span>
                    <Button asChild size="sm" variant="ghost" className="h-6 text-[11px] px-2 text-primary hover:bg-primary/10 self-end sm:self-auto">
                      <Link to="/admin" search={{ tab: "surah-audio" }}>
                        <Headphones className="size-3 mr-1" />
                        {lang === "bn" ? "এডমিন কন্ট্রোল প্যানেল →" : "Admin Panel →"}
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import React, { useState, useEffect } from "react";
import { 
  Sliders, 
  Type, 
  HardDrive, 
  RefreshCw,
  Layers,
  Database,
  Sun,
  Moon,
  Check,
  Download,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

import { usePrefs, type Prefs, type ThemeMode } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { saveSurahOffline } from "@/lib/offline";
import { supabase } from "@/integrations/supabase/client";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { isAdmin } = useIsAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin) {
      navigate({ to: "/admin", search: { tab: "settings-general" } });
    }
  }, [isAdmin, navigate]);
  const {
    prefs,
    updatePref,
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

  const [isSyncingAll, setIsSyncingAll] = useState(false);
  const [syncProgress, setSyncProgress] = useState<number | null>(null);

  const handleSyncAllFromCloud = async () => {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      toast.error(
        lang === "bn"
          ? "ইন্টারনেট সংযোগ নেই! সিঙ্ক করার জন্য ইন্টারনেট প্রয়োজন।"
          : "No internet connection! Internet is required to sync."
      );
      return;
    }

    setIsSyncingAll(true);
    setSyncProgress(0);
    toast.info(
      lang === "bn"
        ? "ক্লাউড থেকে সর্বশেষ অনুবাদ ও মেটাডাটা সিঙ্ক শুরু হয়েছে..."
        : "Starting cloud sync for translations and metadata..."
    );

    try {
      const [transRes, verseRes] = await Promise.all([
        (supabase as any).from("verse_translations").select("surah, ayah, lang, text, note"),
        (supabase as any).from("quran_verses").select("surah, ayah, conventional_bn, conventional_en, core_meaning_bn, core_meaning_en, modern_translation_bn, modern_translation_en, lexicon_modern_notes, meta_bn, meta_en"),
      ]);

      const transRows = transRes.data || [];
      const verseRows = verseRes.data || [];

      const surahsToSync = new Set<number>();
      for (const r of transRows) if (r.surah) surahsToSync.add(r.surah);
      for (const r of verseRows) if (r.surah) surahsToSync.add(r.surah);

      // If specific surahs have overrides, sync those + always ensure Surah 1 and Surah 114 are checked
      surahsToSync.add(1);
      surahsToSync.add(114);
      const list = Array.from(surahsToSync).sort((a, b) => a - b);
      const totalToSync = list.length;
      let count = 0;

      const isCapacitor =
        typeof window !== "undefined" &&
        (window.location.origin.startsWith("capacitor://") ||
          window.location.origin.startsWith("ionic://") ||
          window.location.origin.startsWith("file:") ||
          (window as any).Capacitor !== undefined);
      const baseUrl = isCapacitor ? "https://wooniche.com" : "";

      for (const sId of list) {
        count++;
        setSyncProgress(Math.round((count / totalToSync) * 100));
        try {
          const res = await fetch(`${baseUrl}/data/quran/surahs/${sId}.json?v=${Date.now()}`, {
            cache: "no-store",
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.ayahs) {
              const surahVerseRows = verseRows.filter((r: any) => r.surah === sId);
              for (const cv of surahVerseRows) {
                const a = data.ayahs.find((item: any) => item.ayah === cv.ayah);
                if (a) {
                  if (cv.conventional_bn) { a.conventional_bn = cv.conventional_bn.trim(); (a as any).translation_bn = a.conventional_bn; (a as any).bn_text = a.conventional_bn; }
                  if (cv.conventional_en) { a.conventional_en = cv.conventional_en.trim(); (a as any).translation_en = a.conventional_en; (a as any).en_text = a.conventional_en; }
                  if (cv.core_meaning_bn) a.core_meaning_bn = cv.core_meaning_bn.trim();
                  if (cv.core_meaning_en) a.core_meaning_en = cv.core_meaning_en.trim();
                  if (cv.modern_translation_bn) a.modern_translation_bn = cv.modern_translation_bn.trim();
                  if (cv.modern_translation_en) a.modern_translation_en = cv.modern_translation_en.trim();
                  if (cv.lexicon_modern_notes) a.lexicon_modern_notes = cv.lexicon_modern_notes.trim();
                }
              }
              const surahTransRows = transRows.filter((r: any) => r.surah === sId);
              for (const tr of surahTransRows) {
                const a = data.ayahs.find((item: any) => item.ayah === tr.ayah);
                if (a && tr.text && typeof tr.text === "string" && tr.text.trim()) {
                  const tTrim = tr.text.trim();
                  if (tr.lang === "bn_std" || tr.lang === "conventional_bn") { a.conventional_bn = tTrim; (a as any).translation_bn = tTrim; (a as any).bn_text = tTrim; }
                  else if (tr.lang === "en_std" || tr.lang === "conventional_en") { a.conventional_en = tTrim; (a as any).translation_en = tTrim; (a as any).en_text = tTrim; }
                  else if (tr.lang === "core_bn" || tr.lang === "core_meaning_bn") a.core_meaning_bn = tTrim;
                  else if (tr.lang === "core_en" || tr.lang === "core_meaning_en") a.core_meaning_en = tTrim;
                  else if (tr.lang === "bn" || tr.lang === "modern_bn" || tr.lang === "modern_translation_bn") a.modern_translation_bn = tTrim;
                  else if (tr.lang === "en" || tr.lang === "modern_en" || tr.lang === "modern_translation_en") a.modern_translation_en = tTrim;
                }
              }
            }
            await saveSurahOffline(sId, data);
          }
        } catch (e) {
          console.warn("Failed to sync surah", sId, e);
        }
      }

      setSyncProgress(100);
      toast.success(
        lang === "bn"
          ? "ক্লাউডের সকল নতুন ও সংশোধিত অনুবাদ সফলভাবে সিঙ্ক ও অফলাইনে সেভ হয়েছে!"
          : "All cloud translations synced and saved offline successfully!"
      );
    } catch (err) {
      console.error("Sync all cloud translations error:", err);
      toast.error(
        lang === "bn"
          ? "ক্লাউড সিঙ্ক করতে সমস্যা হয়েছে, ইন্টারনেট সংযোগ চেক করুন"
          : "Failed to sync from cloud, check internet connection"
      );
    } finally {
      setIsSyncingAll(false);
      setTimeout(() => setSyncProgress(null), 3500);
    }
  };

  const displayLayers: { key: keyof Prefs; title: string; desc: string }[] = [
    {
      key: "showSurahScientificMeaning",
      title: lang === "bn" ? "সুরার নামের প্রচলিত ও আধুনিক অর্থ" : "Surah Names: Conventional & Modern Meaning",
      desc: lang === "bn" ? "প্রতিটি সুরার শীর্ষে প্রচলিত অর্থ ও আধুনিক বিজ্ঞানভিত্তিক গবেষণামূলক অর্থ প্রদর্শন" : "Display conventional and modern contextual meanings in surah headers",
    },
    {
      key: "showMetaData",
      title: lang === "bn" ? "মেটাডাটা (Meta Data)" : "Ayah Meta Data",
      desc: lang === "bn" ? "প্রতিটি আয়াতের নম্বরের পাশে বিষয়ভিত্তিক মেটা ডাটা ও টপিক ট্যাগ প্রদর্শন" : "Display contextual topic and metadata next to ayah numbers",
    },
    {
      key: "showWordByWord",
      title: lang === "bn" ? "শব্দে শব্দে অর্থ" : "Word by Word Meaning",
      desc: lang === "bn" ? "প্রতিটি শব্দের নিচে স্বতন্ত্র অর্থ ও উচ্চারণ" : "Meaning & transliteration under each word",
    },
    {
      key: "showTransliteration",
      title: lang === "bn" ? "উচ্চারণ (Transliteration)" : "Ayah Transliteration",
      desc: lang === "bn" ? "সহজে পড়ার জন্য আয়াতের উচ্চারণ নির্দেশিকা" : "Full ayah phonetic reading guide",
    },
    {
      key: "showConventionalBn",
      title: lang === "bn" ? "আক্ষরিক অনুবাদ" : "Literal Translation",
      desc: lang === "bn" ? "মুহিউদ্দীন খান / তাইসিরুল কুরআন (Greentech)" : "Literal Bengali translation",
    },
    {
      key: "showSahih",
      title: "Sahih International",
      desc: lang === "bn" ? "Corpus Quran স্ট্যান্ডার্ড সহীহ ইন্টারন্যাশনাল ইংরেজি অনুবাদ" : "Saheeh International standard English translation",
    },
    {
      key: "showPickthall",
      title: "Pickthall",
      desc: lang === "bn" ? "মারমাডিউক পিকথলের প্রামাণ্য ইংরেজি অনুবাদ" : "Marmaduke Pickthall classical English translation",
    },
    {
      key: "showYusufAli",
      title: "Yusuf Ali",
      desc: lang === "bn" ? "আব্দুল্লাহ ইউসুফ আলীর ঐতিহ্যবাহী ইংরেজি অনুবাদ" : "Abdullah Yusuf Ali literary English translation",
    },
    {
      key: "showShakir",
      title: "Shakir",
      desc: lang === "bn" ? "এম. এইচ. শাকিরের প্রাঞ্জল ইংরেজি অনুবাদ" : "M. H. Shakir clear English translation",
    },
    {
      key: "showSarwar",
      title: "Muhammad Sarwar",
      desc: lang === "bn" ? "শেখ মুহাম্মদ সারওয়ারের আধুনিক ইংরেজি অনুবাদ" : "Muhammad Sarwar institutional English translation",
    },
    {
      key: "showMohsinKhan",
      title: "Mohsin Khan",
      desc: lang === "bn" ? "ড. মুহসিন খান ও ড. হিলালীর ইংরেজি অনুবাদ" : "Al-Hilali & Muhsin Khan English translation",
    },
    {
      key: "showArberry",
      title: "Arberry",
      desc: lang === "bn" ? "এ. জে. আর্বেরির ছন্দময় ইংরেজি অনুবাদ" : "Arthur John Arberry (The Koran Interpreted)",
    },
    {
      key: "showCoreMeaningBn",
      title: lang === "bn" ? "সংশোধিত অনুবাদ" : "Revised Translation (Bangla)",
      desc: lang === "bn" ? "আয়াতের সংশোধিত ভাবার্থ ও অনুবাদ" : "Revised translation in Bangla",
    },
    {
      key: "showCoreMeaningEn",
      title: lang === "bn" ? "Revised Translation" : "Revised Translation",
      desc: lang === "bn" ? "আয়াতের সংশোধিত ইংরেজি ভাবার্থ ও অনুবাদ" : "Revised contextual translation in English",
    },
    {
      key: "showModernBn",
      title: lang === "bn" ? "আধুনিক অনুবাদ (আলম এম)" : "Modern Translation (Alam M)",
      desc: lang === "bn" ? "আমাদের সমসাময়িক আধুনিক বাংলা অনুবাদ (আলম এম)" : "Contemporary modern Bengali translation (Alam M)",
    },
    {
      key: "showModernEn",
      title: lang === "bn" ? "Modern Translation (Alam M)" : "Modern Translation (Alam M)",
      desc: lang === "bn" ? "আমাদের সমসাময়িক আধুনিক ইংরেজি অনুবাদ (Alam M)" : "Contemporary modern English translation (Alam M)",
    },
    {
      key: "showLexicon",
      title: lang === "bn" ? "অভিধান / Lexicon" : "Lexicon / Vocabulary",
      desc: lang === "bn" ? "শব্দকোষ, মূল ধাতু (Root) ও ব্যাকরণগত বিশ্লেষণ" : "Vocabulary, Arabic roots and grammatical notes",
    },
    {
      key: "showLexiconScientific",
      title: lang === "bn" ? "লেক্সিকন নোট (Lexicon Notes)" : "Lexicon Notes & Research",
      desc: lang === "bn" ? "অভিধানে আধুনিক বিজ্ঞানভিত্তিক ব্যাখ্যা, প্রেক্ষাপট ও বিস্তারিত নোট প্রদর্শন" : "Show scientific insights, contextual notes, and deep research in lexicon",
    },
    {
      key: "showLogicalConsistency",
      title: lang === "bn" ? "লজিক্যাল কন্সিসট্যান্সি (৪:৮২)" : "Logical Consistency Framework (4:82)",
      desc: lang === "bn" ? "কুরআনের সার্বজনীন ইনফরমেশন আর্কিটেকচার ও অভ্যন্তরীণ সামঞ্জস্য বিশ্লেষণ" : "Display internal non-contradiction & universal systemic harmony analysis",
    },
    {
      key: "showAudioPlayback",
      title: lang === "bn" ? "সুরার অডিও প্লেব্যাক (Audio Playback)" : "Audio Playback & Recitation",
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

      {/* অফলাইন টেক্সট ও অনুবাদ ডাটা */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Database className="size-4 text-primary" />
            <span>{lang === "bn" ? "অফলাইন টেক্সট ও অনুবাদ ডাটা" : "Offline Text & Translation Data"}</span>
          </div>
          <span className="text-[11px] text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-md font-normal">
            {lang === "bn" ? "শুধুমাত্র টেক্সট ও অনুবাদ (অডিও নয়)" : "Text & translation only (No audio)"}
          </span>
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground leading-relaxed">
          <p>
            {lang === "bn" 
              ? "💡 তথ্য: পবিত্র কুরআনের ১১৪টি সূরার আরবি, বাংলা অনুবাদ ও তাফসির ডাটা অ্যাপটিতে ডিফল্টভাবেই অন্তর্ভুক্ত থাকে। অডিও/MP3 কখনোই সব একসাথে ডাউনলোড হয় না (১-৩ জিবি সাশ্রয় করতে)। আপনি যে সূরায় প্রবেশ করে [MP3] বাটনে ক্লিক করবেন, শুধুমাত্র সেই সূরার অডিও ফাইলটি ব্যাকগ্রাউন্ডে এককভাবে সেভ হবে।"
              : "Note: All 114 surahs' Arabic and translations are already offline. Audio is never downloaded all at once. Only the surah you choose will download its individual MP3 on demand."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3 shadow-xs">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {lang === "bn" ? "১. সুরা টেক্সট ডাটা (১১৪টি)" : "1. Surah Text Data (114)"}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {lang === "bn" ? "১১৪টি সূরার টেক্সট ও অনুবাদ ক্যাশ রিফ্রেশ করুন" : "Cache all 114 surahs text & translations"}
                </p>
              </div>
              <HardDrive className="size-5 text-muted-foreground" />
            </div>

            {surahProgress !== null && (
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>সংরক্ষণ হচ্ছে...</span>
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
                  সংরক্ষণ হচ্ছে ({surahProgress}%)
                </>
              ) : (
                <>
                  <Download className="size-3.5 mr-1.5" />
                  ১১৪টি সূরার টেক্সট সেভ করুন (অডিও নয়)
                </>
              )}
            </Button>
          </div>

          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3 shadow-xs">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {lang === "bn" ? "২. আয়াত টেক্সট ডাটা (৬২৩৬টি)" : "2. Ayahs Text Data (6236)"}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {lang === "bn" ? "শব্দে শব্দে অর্থ ও রুটসহ টেক্সট ডাটা সেভ করুন" : "Save all ayahs with words and roots"}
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
                  ৬২৩৬টি আয়াত টেক্সট সেভ করুন (অডিও নয়)
                </>
              )}
            </Button>
          </div>

          {/* ৩. ক্লাউড থেকে সব অনুবাদ সিঙ্ক (Sync Now) */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.04] p-4 space-y-3 shadow-xs col-span-1 sm:col-span-2">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                  <RefreshCw className="size-4 text-emerald-500" />
                  <span>{lang === "bn" ? "৩. ক্লাউড থেকে সব অনুবাদ সিঙ্ক (Sync Now)" : "3. Cloud Sync (Sync Now)"}</span>
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {lang === "bn"
                    ? "ডেস্কটপ এডমিন থেকে যুক্ত বা এডিট করা নতুন অনুবাদ ও সংশোধিত অর্থ এক ক্লিকে সিঙ্ক করে মোবাইলে স্থায়ী অফলাইন হিসেবে সংরক্ষণ করুন।"
                    : "Sync latest translations and edits from the cloud database and save them permanently offline on your device."}
                </p>
              </div>
            </div>

            {syncProgress !== null && (
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>সিঙ্ক হচ্ছে...</span>
                  <span>{syncProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${syncProgress}%` }} />
                </div>
              </div>
            )}

            <Button
              size="sm"
              variant="default"
              disabled={isSyncingAll}
              onClick={handleSyncAllFromCloud}
              className="w-full text-xs h-9 font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shadow-xs"
            >
              {isSyncingAll ? (
                <>
                  <RefreshCw className="size-3.5 mr-1.5 animate-spin" />
                  {lang === "bn" ? `ক্লাউড থেকে সিঙ্ক হচ্ছে (${syncProgress}%)...` : `Syncing from cloud (${syncProgress}%)...`}
                </>
              ) : (
                <>
                  <RefreshCw className="size-3.5 mr-1.5" />
                  {lang === "bn" ? "ক্লাউড থেকে সর্বশেষ অনুবাদ সিঙ্ক করুন (১-ক্লিক সিঙ্ক)" : "Sync Latest Translations from Cloud (1-Click)"}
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
            <Link
              to="/admin"
              search={{ tab: "settings-reading" }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline self-start sm:self-auto"
            >
              <Sliders className="size-3.5" />
              <span>{lang === "bn" ? "ওয়ার্ডপ্রেস ড্যাশবোর্ড সেটিংস →" : "WordPress Dashboard Settings →"}</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayLayers
            .filter((layer) => isLayerAllowed(layer.key, isAdmin))
            .map((layer) => {
              const isChecked = prefs[layer.key] === true;

              return (
                <div
                  key={layer.key}
                  className="flex flex-col justify-between rounded-xl border border-border/70 bg-card hover:border-border p-4 shadow-xs transition-all"
                >
                  <div
                    className="flex items-start justify-between gap-3 cursor-pointer select-none"
                    onClick={() => updatePref(layer.key, !isChecked)}
                  >
                    <div className="space-y-1 select-none flex-1">
                      <span className="text-sm font-semibold text-foreground cursor-pointer">
                        {layer.title}
                      </span>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {layer.desc}
                      </p>
                    </div>

                    <div onClick={(e) => e.stopPropagation()}>
                      <Switch
                        id={layer.key}
                        checked={isChecked}
                        onCheckedChange={(val) => updatePref(layer.key, val)}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* অ্যাপ, ডেভেলপার ও কপিরাইট পরিচিতি (notabene inc.) */}
        <div className="rounded-2xl border border-border/70 bg-card/60 p-5 space-y-3 mt-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-bold text-foreground">কুরআন অন্বেষা — Quran Explorer</span>
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
              v3.2.2 (ডুয়েল সাপোর্ট)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground pt-1">
            <div>
              <span className="block font-medium text-foreground">ডেভেলপার ও প্রকাশনা:</span>
              <span className="text-primary font-bold">notabene inc.</span> (Created by Alam M)
            </div>
            <div>
              <span className="block font-medium text-foreground">অ্যান্ড্রয়েড প্যাকেজ নেম:</span>
              <code className="text-primary font-mono bg-muted px-1.5 py-0.5 rounded text-[11px]">com.notabene.quranexplorer</code>
            </div>
            <div>
              <span className="block font-medium text-foreground">সাপোর্ট ও যোগাযোগ:</span>
              <a href="mailto:support@notabene.com" className="text-primary hover:underline">support@notabene.com</a> / <a href="mailto:contact@wooniche.com" className="text-primary hover:underline">contact@wooniche.com</a>
            </div>
            <div>
              <span className="block font-medium text-foreground">অফিসিয়াল ওয়েবসাইট:</span>
              <a href="https://wooniche.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">wooniche.com</a>
            </div>
          </div>

          <div className="border-t border-border/50 pt-2.5 text-[11px] text-muted-foreground flex items-center justify-between flex-wrap gap-2">
            <span>© 2026 notabene inc. All rights reserved. Developed by notabene inc.</span>
            <span>১০০% অফলাইন + ক্লাউড অটো-সিঙ্ক</span>
          </div>
        </div>
      </div>
    </div>
  );
}
import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { 
  Sliders, 
  Type, 
  HardDrive, 
  RefreshCw,
  Layers,
  Database,
  Moon,
  Sun,
  Check,
  Download,
  Eye,
  ShieldCheck,
  User,
  Globe,
  Smartphone,
  Sparkles,
  Palette,
} from "lucide-react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { usePrefs, type Prefs, type ThemeMode } from "@/lib/prefs";
import { useIsAdmin, useSession } from "@/lib/auth";
import { saveSurahOffline } from "@/lib/offline";
import { supabase } from "@/integrations/supabase/client";
import { triggerDualSync } from "@/lib/dualSupportSync";
import { useAppDesignSettings, syncAppDesignSettings } from "@/lib/designSync";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "পঠন সেটিংস ও ডিসপ্লে কাস্টমাইজেশন — কুরআন অন্বেষা | Quran Explorer" },
      {
        name: "description",
        content: "কুরআন অন্বেষায় আরবী ফন্ট সাইজ, থিম (ডার্ক/সেপিয়া), অনুবাদ লেয়ার ও অফলাইন ডাটা ডাউনলোড সেটিংস কাস্টমাইজ করুন।",
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/settings" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const queryClient = useQueryClient();
  const { user } = useSession();
  const { isAdmin } = useIsAdmin();
  const { settings: designSettings, updateSettings: updateDesignSettings } = useAppDesignSettings();
  const {
    prefs,
    updatePref,
    publicPermissions,
    updatePublicPermission,
    bulkUpdatePublicPermissions,
    isLayerAllowed,
    lang,
    themeMode,
    setThemeMode,
    cloudPrefStatus,
    saveUserPrefsToCloud,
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
    setSyncProgress(5);
    toast.info(
      lang === "bn"
        ? "সার্বিক ক্লাউড সিঙ্ক (অনুবাদ, আর্টিক্যাল ও ডিজাইন সেটিংস) শুরু হয়েছে..."
        : "Starting All-in-One cloud sync (translations, articles & design settings)..."
    );

    try {
      // ১. আর্টিক্যাল, ক্যাটাগরি ও ডিজাইন সেটিংস ক্লাউড থেকে সিঙ্ক
      try {
        await Promise.allSettled([
          triggerDualSync(queryClient),
          syncAppDesignSettings(),
        ]);
      } catch (dualErr) {
        console.warn("Dual/design sync step notice:", dualErr);
      }
      setSyncProgress(20);

      // ২. সুরা অনুবাদ ও আয়াত মেটাডাটা সিঙ্ক (ঐচ্ছিক ক্লাউড ওভাররাইড)
      let transRows: any[] = [];
      let verseRows: any[] = [];
      try {
        const [transRes, verseRes] = await Promise.all([
          (supabase as any).from("verse_translations").select("surah, ayah, lang, text, note"),
          (supabase as any).from("quran_verses").select("surah, ayah, conventional_bn, conventional_en, modern_translation_bn, modern_translation_en, lexicon_modern_notes, meta_bn, meta_en"),
        ]);
        transRows = transRes.data || [];
        verseRows = verseRes.data || [];
      } catch (cloudErr) {
        console.warn("Notice: Cloud verse sync skipped:", cloudErr);
      }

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
      const baseUrl = isCapacitor ? "https://www.quraan.bd" : "";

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
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("quran:verses-synced", {
            detail: { surahs: list },
          })
        );
      }
      toast.success(
        lang === "bn"
          ? "অনুবাদ, সকল নতুন আর্টিক্যাল ও লেটেস্ট ডিজাইন সেটিংস সফলভাবে সিঙ্ক ও অফলাইনে সেভ হয়েছে!"
          : "All translations, articles, and latest design settings synced and saved offline successfully!"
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
      title: lang === "bn" ? "১. সুরার নামের প্রচলিত ও আধুনিক বিজ্ঞানভিত্তিক অর্থ" : "1. Surah Names: Conventional & Modern Meaning",
      desc: lang === "bn" ? "প্রতিটি সুরার শীর্ষে প্রচলিত অর্থ ও আধুনিক বিজ্ঞানভিত্তিক গবেষণামূলক অর্থ প্রদর্শন" : "Display conventional and modern contextual meanings in surah headers",
    },
    {
      key: "showArabic",
      title: lang === "bn" ? "২. মূল আরবি পাঠ (Original Arabic)" : "2. Original Arabic Text",
      desc: lang === "bn" ? "প্রতিটি আয়াতের মূল নূরানী/উসমানি আরবি হরফ ও পাঠ প্রদর্শন" : "Display authentic Arabic Quran script for all ayahs",
    },
    {
      key: "showMetaData",
      title: lang === "bn" ? "৩. আয়াত মেটাডাটা ও বিষয়ভিত্তিক ট্যাগ" : "3. Ayah Metadata & Topic Tags",
      desc: lang === "bn" ? "প্রতিটি আয়াতের নম্বরের পাশে বিষয়ভিত্তিক মেটা ডাটা ও টপিক ট্যাগ প্রদর্শন" : "Display contextual topic and metadata next to ayah numbers",
    },
    {
      key: "showWordByWord",
      title: lang === "bn" ? "৪. শব্দে শব্দে অর্থ" : "4. Word by Word Meaning",
      desc: lang === "bn" ? "প্রতিটি শব্দের নিচে স্বতন্ত্র অর্থ ও উচ্চারণ" : "Meaning & transliteration under each word",
    },
    {
      key: "showTransliteration",
      title: lang === "bn" ? "৫. উচ্চারণ নির্দেশিকা" : "5. Ayah Transliteration",
      desc: lang === "bn" ? "সহজে পড়ার জন্য আয়াতের উচ্চারণ নির্দেশিকা" : "Full ayah phonetic reading guide",
    },
    {
      key: "showModernBn",
      title: lang === "bn" ? "৬. কুরআন অন্বেষা (আধুনিক বাংলা অনুবাদ)" : "6. Qur'an Explore (Modern Bengali)",
      desc: lang === "bn" ? "আমাদের সমসাময়িক আধুনিক বাংলা অনুবাদ (কুরআন অন্বেষা)" : "Contemporary Modern Bengali translation",
    },
    {
      key: "showModernEn",
      title: lang === "bn" ? "৭. Qur'an Explorer (আধুনিক ইংরেজি অনুবাদ)" : "7. Qur'an Explorer (Modern English)",
      desc: lang === "bn" ? "আমাদের সমসাময়িক Modern English translation" : "Contemporary Modern English translation",
    },
    {
      key: "showScientificBn",
      title: lang === "bn" ? "৮. বৈজ্ঞানিক অনুবাদ (বাংলা)" : "8. Scientific Translation (Bengali)",
      desc: lang === "bn" ? "মহাবিশ্ব, প্রকৃতি ও বিজ্ঞানভিত্তিক আধুনিক বাংলা অনুবাদ" : "Scientific & cosmological Bengali translation",
    },
    {
      key: "showScientificEn",
      title: lang === "bn" ? "৯. বৈজ্ঞানিক অনুবাদ (ইংরেজি)" : "9. Scientific Translation (English)",
      desc: lang === "bn" ? "বিজ্ঞানভিত্তিক আধুনিক ইংরেজি অনুবাদ" : "Scientific & analytical English translation",
    },
    {
      key: "showConventionalBn",
      title: lang === "bn" ? "১০. আক্ষরিক বাংলা অনুবাদ" : "10. Literal Bengali Translation",
      desc: lang === "bn" ? "মুহিউদ্দীন খান / তাইসিরুল কুরআন (Greentech)" : "Literal Bengali translation (Muhiddin Khan / Taisirul)",
    },
    {
      key: "showSahih",
      title: "১১.১ Sahih International (সহীহ ইন্টারন্যাশনাল)",
      desc: lang === "bn" ? "Corpus Quran স্ট্যান্ডার্ড সহীহ ইন্টারন্যাশনাল ইংরেজি অনুবাদ" : "Saheeh International standard English translation",
    },
    {
      key: "showPickthall",
      title: "১১.২ Marmaduke Pickthall (মোহাম্মদ মারমাডিউক পিকথল)",
      desc: lang === "bn" ? "মারমাডিউক পিকথলের প্রামাণ্য ইংরেজি অনুবাদ" : "Marmaduke Pickthall classical English translation",
    },
    {
      key: "showYusufAli",
      title: "১১.৩ Abdullah Yusuf Ali (আব্দুল্লাহ ইউসুফ আলী)",
      desc: lang === "bn" ? "আব্দুল্লাহ ইউসুফ আলীর ঐতিহ্যবাহী ইংরেজি অনুবাদ" : "Abdullah Yusuf Ali literary English translation",
    },
    {
      key: "showShakir",
      title: "১১.৪ M. H. Shakir (মোহাম্মদ হাবিব শাকির)",
      desc: lang === "bn" ? "এম. এইচ. শাকিরের প্রাঞ্জল ইংরেজি অনুবাদ" : "M. H. Shakir clear English translation",
    },
    {
      key: "showSarwar",
      title: "১১.৫ Muhammad Sarwar (শেখ মুহাম্মদ সারওয়ার)",
      desc: lang === "bn" ? "শেখ মুহাম্মদ সারওয়ারের আধুনিক ইংরেজি অনুবাদ" : "Muhammad Sarwar institutional English translation",
    },
    {
      key: "showMohsinKhan",
      title: "১১.৬ Al-Hilali & Mohsin Khan (মুহসিন খান ও আল-হিলালী)",
      desc: lang === "bn" ? "ড. মুহসিন খান ও ড. হিলালীর ইংরেজি অনুবাদ" : "Al-Hilali & Mohsin Khan English translation",
    },
    {
      key: "showArberry",
      title: "১১.৭ Arthur John Arberry (আর্থার জন আর্বেরি)",
      desc: lang === "bn" ? "এ. জে. আর্বেরির ছন্দময় ইংরেজি অনুবাদ" : "Arthur John Arberry (The Koran Interpreted)",
    },
    {
      key: "showLexicon",
      title: lang === "bn" ? "১২.১ প্রচলিত আক্ষরিক অভিধান ও শব্দকোষ" : "12.1 Conventional Lexicon & Vocabulary",
      desc: lang === "bn" ? "শব্দকোষ, মূল ধাতু (Root) ও ব্যাকরণগত বিশ্লেষণ" : "Vocabulary, Arabic roots and grammatical notes",
    },
    {
      key: "showLexiconModern",
      title: lang === "bn" ? "১২.২ কুরআন অন্বেষা আধুনিক অভিধান" : "12.2 Qur'an Explorer Modern Lexicon",
      desc: lang === "bn" ? "গবেষণাধর্মী সমসাময়িক পারিভাষিক অর্থ ও আধুনিক ভাবার্থ" : "Contemporary contextual lexicon and thematic meanings",
    },
    {
      key: "showLexiconScientific",
      title: lang === "bn" ? "১২.৩ বিজ্ঞানভিত্তিক অভিধান ও লেক্সিকন নোট" : "12.3 Scientific Lexicon & Research Notes",
      desc: lang === "bn" ? "অভিধানে আধুনিক বিজ্ঞানভিত্তিক ব্যাখ্যা, প্রেক্ষাপট ও বিস্তারিত নোট প্রদর্শন" : "Show scientific insights, contextual notes, and deep research in lexicon",
    },
    {
      key: "showLogicalConsistency",
      title: lang === "bn" ? "১৪. লজিক্যাল কন্সিসট্যান্সি ফ্রেমওয়ার্ক (৪:৮২)" : "14. Logical Consistency Framework (4:82)",
      desc: lang === "bn" ? "কুরআনের সার্বজনীন ইনফরমেশন আর্কিটেকচার ও অভ্যন্তরীণ সামঞ্জস্য বিশ্লেষণ" : "Display internal non-contradiction & universal systemic harmony analysis",
    },
    {
      key: "showAudioPlayback",
      title: lang === "bn" ? "১৫. সুরার অডিও প্লেব্যাক ও কন্ট্রোল" : "15. Audio Playback & Recitation",
      desc: lang === "bn" ? "মূল আরবী তেলাওয়াত ও শব্দ-অডিও প্লেয়ার কন্ট্রোল" : "Original Arabic recitation player and word audio controls",
    },
  ];

  const handleBulkMyView = (show: boolean) => {
    displayLayers.forEach((layer) => {
      updatePref(layer.key, show);
    });
    toast.success(
      lang === "bn"
        ? `সবগুলো লেয়ার আপনার পড়ার ভিউতে ${show ? "সক্রিয়" : "লুকানো"} করা হয়েছে`
        : `All layers ${show ? "shown" : "hidden"} in your reading view`
    );
  };

  const handleBulkLayerPermissions = async (allow: boolean) => {
    await bulkUpdatePublicPermissions(allow);
    toast.success(
      lang === "bn"
        ? `ভিজিটরদের জন্য সবগুলো লেয়ার ${allow ? "উন্মুক্ত" : "স্থগিত"} করা হয়েছে`
        : `All layers ${allow ? "unlocked" : "locked"} for visitors`
    );
  };

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      {/* হিরো ব্যানার সেকশন */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border">
        <PageHeroBackground alt="সেটিংস ও পছন্দসমূহ — কুরআন অন্বেষা" fadeBottom />

        <div className="relative z-10 mx-auto max-w-4xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5c4d]/25 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:text-[#e0ceba] px-3.5 py-1 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-md mb-2.5 transition-colors">
                <Sliders className="size-3.5 text-[#0f5c4d] dark:text-[#e0ceba]" />
                <span>কনফিগারেশন</span>
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
                {lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings & Preferences"}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 max-w-xl leading-relaxed font-normal">
                {lang === "bn"
                  ? "অফলাইন ডাটা, ফন্ট সাইজ এবং ডিসপ্লে লেয়ার কাস্টমাইজ করুন"
                  : "Manage offline data, font scaling and customize display layers"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 shadow-xs">
                <Check className="size-3.5" />
                {user
                  ? cloudPrefStatus === "saving"
                    ? lang === "bn"
                      ? "অ্যাকাউন্টে সেভ হচ্ছে..."
                      : "Saving to account..."
                    : lang === "bn"
                    ? "অ্যাকাউন্টে সংরক্ষিত"
                    : "Saved to account"
                  : lang === "bn"
                  ? "স্বয়ংক্রিয় সংরক্ষিত"
                  : "Auto saved"}
              </span>

              {user && (
                <>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      const ok = await saveUserPrefsToCloud();
                      if (ok) {
                        toast.success(
                          lang === "bn"
                            ? "আপনার ব্যক্তিগত সেটিংস প্রোফাইলে সংরক্ষিত হয়েছে"
                            : "Settings saved to your profile account"
                        );
                      }
                    }}
                    className="h-7 gap-1.5 text-xs cursor-pointer bg-card/85"
                  >
                    <Check className="size-3 text-primary" />
                    <span>{lang === "bn" ? "প্রোফাইলে সেভ করুন" : "Save to Profile"}</span>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="h-7 gap-1 text-xs bg-card/85">
                    <Link to="/profile">
                      <User className="size-3 text-primary" />
                      <span>{lang === "bn" ? "প্রোফাইল" : "Profile"}</span>
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl px-4 py-8 space-y-8">

      {/* অ্যাডমিন কন্ট্রোল ব্যানার (Admin Banner) */}
      {isAdmin && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-card to-card dark:from-amber-950/30 dark:via-[#1e1e1e] dark:to-[#1e1e1e] shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="size-9 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-sm text-foreground">
                  {lang === "bn" ? "অ্যাডমিন নিয়ন্ত্রণ সক্রিয় (Admin Control Active)" : "Admin Control Active"}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  {lang === "bn" ? "সার্বজনীন পারমিশন নিয়ন্ত্রণ" : "Global Site Permissions"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {lang === "bn"
                  ? "আপনি অ্যাডমিন হিসেবে সাধারণ ভিজিটরদের জন্য সাইটের ডিসপ্লে লেয়ার এক্সেস সরাসরি এখান থেকেই নিয়ন্ত্রণ করতে পারবেন।"
                  : "As an admin, you can control what visitors can or cannot see across the site directly from here."}
              </p>
            </div>
          </div>

          <Button
            asChild
            size="sm"
            variant="outline"
            className="h-8 text-xs border-amber-500/40 text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 cursor-pointer shrink-0 self-start sm:self-auto gap-1.5"
          >
            <Link to="/admin" search={{ tab: "settings-general" } as any}>
              <Sliders className="size-3.5" />
              <span>{lang === "bn" ? "ওয়ার্ডপ্রেস ড্যাশবোর্ড সেটিংস →" : "WordPress Dashboard Settings →"}</span>
            </Link>
          </Button>
        </div>
      )}

      {/* ১. চক্ষু-বান্ধব থিম ও আলোর তীব্রতা (Eye-Comfort & Theme Selection — শুধুমাত্র ডেস্কটপ ভিউ) */}
      <div className="hidden lg:block space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Eye className="size-4 text-primary" />
            <span>{lang === "bn" ? "চক্ষু-বান্ধব থিম ও ব্যাকগ্রাউন্ড কালার" : "Eye-Comfort Themes & Color Tone"}</span>
          </div>
          <span className="text-[11px] text-muted-foreground font-medium hidden sm:inline">
            {lang === "bn" ? "পড়ার স্বাচ্ছন্দ্যের জন্য নিজের মতো সাজিয়ে নিন" : "Personalize for relaxed reading"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl">
          {/* Option 1: Warm Parchment & Emerald Light */}
          <button
            type="button"
            onClick={() => setThemeMode("sepia")}
            className={`group relative flex flex-col justify-between rounded-xl border-2 p-3.5 sm:p-4 text-left transition-all cursor-pointer bg-[#e0ceba] ${
              themeMode === "sepia"
                ? "border-[#0f5c4d] ring-2 ring-[#0f5c4d]/35 shadow-md scale-[1.01]"
                : "border-[#5c4328]/30 hover:border-[#0f5c4d]/60 shadow-xs"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#17201c]">
                  <span className="size-3.5 rounded-full bg-[#b8a186] border border-[#0f5c4d] inline-block shadow-xs shrink-0" />
                  {lang === "bn" ? "লাইট মোড (ডিফল্ট • স্যামপেইন ও এমারেল্ড)" : "Champagne Sand & Emerald Light (Default)"}
                </span>
                <Sun className="size-4 text-[#0f5c4d]" />
              </div>
              <p className="mt-2 text-[11px] sm:text-xs text-[#3a4741] leading-relaxed">
                {lang === "bn"
                  ? "উষ্ণ স্যামপেইন স্যান্ড (#E0CEBA) ব্যাকগ্রাউন্ড ও এমারেল্ড গ্রিন অ্যাকসেন্ট — চোখে আরামদায়ক ও স্পষ্ট।"
                  : "Warm champagne sand (#E0CEBA) tone with deep emerald accents and zero harsh glare."}
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[#5c4328]/25 pt-2 text-[11px]">
              <span className="font-mono text-[#0f5c4d] font-bold">
                {themeMode === "sepia" ? "✓ " + (lang === "bn" ? "সক্রিয়" : "Active") : (lang === "bn" ? "নির্বাচন করুন" : "Select")}
              </span>
            </div>
          </button>

          {/* Option 2: Matte Charcoal & Champagne Sand Dark */}
          <button
            type="button"
            onClick={() => setThemeMode("dark")}
            className={`group relative flex flex-col justify-between rounded-xl border-2 p-3.5 sm:p-4 text-left transition-all cursor-pointer bg-[#434342] ${
              themeMode === "dark"
                ? "border-[#e0ceba] ring-2 ring-[#e0ceba]/35 shadow-md scale-[1.01]"
                : "border-[#e0ceba]/25 hover:border-[#e0ceba]/60 shadow-xs"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#e0ceba]">
                  <span className="size-3.5 rounded-full bg-[#363635] border border-[#e0ceba] inline-block shadow-xs shrink-0" />
                  {lang === "bn" ? "ডার্ক মোড (গ্রাফাইট ও স্যান্ড)" : "Graphite & Sand Dark"}
                </span>
                <Moon className="size-4 text-[#e0ceba]" />
              </div>
              <p className="mt-2 text-[11px] sm:text-xs text-[#e0ceba]/80 leading-relaxed">
                {lang === "bn"
                  ? "ম্যাট গ্রাফাইট ব্যাকগ্রাউন্ড ও উষ্ণ শ্যাম্পেইন স্যান্ড অ্যাকসেন্ট — শান্ত ও মার্জিত পাঠ অভিজ্ঞতা।"
                  : "Matte graphite finish with warm champagne-sand honeycomb accents for relaxed reading."}
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[#e0ceba]/25 pt-2 text-[11px]">
              <span className="font-mono text-[#e0ceba] font-bold">
                {themeMode === "dark" ? "✓ " + (lang === "bn" ? "সক্রিয়" : "Active") : (lang === "bn" ? "নির্বাচন করুন" : "Select")}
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

          {/* ৩. ক্লাউড থেকে সার্বিক সিঙ্ক (All-in-One Cloud Sync) */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.04] p-4 space-y-3.5 shadow-xs col-span-1 sm:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5 flex-wrap">
                  <RefreshCw className="size-4 text-emerald-500" />
                  <span>{lang === "bn" ? "৩. ক্লাউড থেকে সার্বিক সিঙ্ক (All-in-One Auto Sync)" : "3. All-in-One Cloud Sync (Zero Reinstall)"}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    OTA Live Update
                  </span>
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {lang === "bn"
                    ? "অনুবাদ, সকল নতুন প্রকাশিত আর্টিক্যাল ও মোবাইল সেটিংস ১-ক্লিকে সিঙ্ক করে মোবাইলে স্থায়ীভাবে সেভ করুন। বারবার APK আপডেট বা রি-ইনস্টল করা লাগবে না।"
                    : "Sync latest translations, newly published articles, and mobile settings in 1-click. Zero APK reinstallations required."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto shrink-0">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-background/80 border border-border/70 text-foreground">
                  📖 ১১৪ সূরা
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-background/80 border border-border/70 text-foreground">
                  📝 সকল আর্টিক্যাল
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-background/80 border border-border/70 text-foreground">
                  🎨 ডিজাইন ও লেআউট
                </span>
              </div>
            </div>

            {/* ডিজাইন সেটিংস কুইক টগল কার্ড */}
            <div className="pt-2 border-t border-border/40 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-background/60 border border-border/60 max-w-sm">
                <div className="space-y-0.5 pr-2">
                  <div className="flex items-center gap-1.5 font-semibold text-[11px] text-foreground">
                    <Smartphone className="size-3.5 text-primary" />
                    <span>মোবাইল ভাসমান পপআপ</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground block">
                    {designSettings.mobileFloatingPopupEnabled ? "চালু (ON)" : "বন্ধ (পড়ার সুবিধা)"}
                  </span>
                </div>
                <Switch
                  checked={designSettings.mobileFloatingPopupEnabled}
                  onCheckedChange={(checked) => {
                    updateDesignSettings({ mobileFloatingPopupEnabled: checked });
                    toast.success(checked ? "মোবাইল পপআপ চালু করা হয়েছে" : "মোবাইল পপআপ বন্ধ করা হয়েছে");
                  }}
                  aria-label="মোবাইল পপআপ অন বা অফ করুন"
                />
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
                  {lang === "bn" ? `ক্লাউড থেকে সার্বিক সিঙ্ক হচ্ছে (${syncProgress}%)...` : `All-in-One Cloud Sync in progress (${syncProgress}%)...`}
                </>
              ) : (
                <>
                  <RefreshCw className="size-3.5 mr-1.5" />
                  {lang === "bn" ? "অনুবাদ, আর্টিক্যাল ও ডিজাইন সার্বিক সিঙ্ক করুন (১-ক্লিক সিঙ্ক)" : "Sync All (Translations, Articles & Design) from Cloud"}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* ডিসপ্লে লেয়ার সেটিংস */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Layers className="size-4 text-primary" />
              <span>{lang === "bn" ? "প্রদর্শন সেটিংস (Display Layers)" : "Display Layers"}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isAdmin
                ? (lang === "bn"
                    ? "ব্যক্তিগত পড়ার ভিউ এবং সাধারণ ভিজিটরদের জন্য সাইটের সার্বজনীন এক্সেস উভয়ই এখান থেকে নিয়ন্ত্রণ করুন।"
                    : "Manage your personal reading view and public visitor access permissions.")
                : (lang === "bn"
                    ? "পড়ার সুবিধার জন্য আপনার প্রয়োজনীয় অনুবাদ ও লেয়ারগুলো সক্রিয় করুন।"
                    : "Enable or disable display layers for your reading comfort.")}
            </p>
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Bulk Personal View Controls */}
              <div className="flex items-center gap-1 p-1 bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-800/40 rounded-lg shadow-2xs text-xs">
                <span className="text-[10px] font-bold text-blue-950 dark:text-blue-300 px-1.5 flex items-center gap-1 shrink-0">
                  <User className="size-3 text-blue-600 dark:text-blue-400" />
                  <span>{lang === "bn" ? "আমার ভিউ:" : "My View:"}</span>
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleBulkMyView(true)}
                  className="h-6 text-[11px] px-2 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/40 cursor-pointer font-medium"
                >
                  {lang === "bn" ? "সব দেখান" : "Show All"}
                </Button>
                <span className="text-blue-300 dark:text-blue-700">|</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleBulkMyView(false)}
                  className="h-6 text-[11px] px-2 text-slate-600 dark:text-slate-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 cursor-pointer font-medium"
                >
                  {lang === "bn" ? "সব লুকান" : "Hide All"}
                </Button>
              </div>

              {/* Bulk Public Permission Controls */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/60 border border-border/80 rounded-lg shadow-2xs text-xs">
                <span className="text-[10px] font-bold text-foreground px-1.5 flex items-center gap-1 shrink-0">
                  <Globe className="size-3 text-emerald-600 dark:text-emerald-400" />
                  <span>{lang === "bn" ? "ভিজিটর এক্সেস:" : "Visitor Access:"}</span>
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleBulkLayerPermissions(true)}
                  className="h-6 text-[11px] px-2 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 cursor-pointer font-medium"
                >
                  {lang === "bn" ? "সব উন্মুক্ত" : "Unlock All"}
                </Button>
                <span className="text-border">|</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleBulkLayerPermissions(false)}
                  className="h-6 text-[11px] px-2 text-amber-700 dark:text-amber-400 hover:bg-amber-500/10 cursor-pointer font-medium"
                >
                  {lang === "bn" ? "সব স্থগিত" : "Lock All"}
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayLayers
            .filter((layer) => isLayerAllowed(layer.key, isAdmin))
            .map((layer) => {
              const myPref = prefs[layer.key] === true;
              const isAllowed = publicPermissions[layer.key] ?? true;

              if (isAdmin) {
                return (
                  <div
                    key={layer.key}
                    className="flex flex-col justify-between rounded-xl border border-border/70 bg-card hover:border-border p-4 shadow-xs transition-all space-y-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-foreground">
                          {layer.title}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1 shrink-0 ${
                            myPref
                              ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                              : "bg-slate-500/10 text-slate-500 dark:text-slate-400 border border-slate-500/20"
                          }`}
                        >
                          <User className="size-2.5" />
                          {myPref ? (lang === "bn" ? "আমার ভিউ: সক্রিয়" : "My View: Active") : (lang === "bn" ? "আমার ভিউ: লুকানো" : "My View: Hidden")}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1 shrink-0 ${
                            isAllowed
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                          }`}
                        >
                          <Globe className="size-2.5" />
                          {isAllowed ? (lang === "bn" ? "ভিজিটর: উন্মুক্ত" : "Visitors: Public") : (lang === "bn" ? "ভিজিটর: স্থগিত" : "Visitors: Locked")}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {layer.desc}
                      </p>
                    </div>

                    
                    {/* Word-by-Word Mode Selector */}
                    {layer.key === "showWordByWord" && myPref && (
                      <div className="mt-2.5 pt-2 border-t border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-foreground flex items-center gap-1.5">
                          <span>শব্দার্থের ধরণ (Word-by-Word Mode):</span>
                        </span>
                        <select
                          value={prefs.wordByWordMode || "conventional"}
                          onChange={(e) => updatePref("wordByWordMode", e.target.value as any)}
                          className="h-7 text-xs rounded-lg border border-border bg-background px-2.5 font-medium text-foreground cursor-pointer shadow-2xs"
                        >
                          <option value="conventional">📜 প্রচলিত আক্ষরিক (Conventional)</option>
                          <option value="modern">🔍 কুরআন অন্বেষা (Modern Explorer)</option>
                          <option value="scientific">⚛️ বিজ্ঞানভিত্তিক (Scientific / Cosmic)</option>
                        </select>
                      </div>
                    )}

                    {/* Dual Controls for Admin */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-border/50">
                      {/* Control 1: Admin's Personal View */}
                      <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/40 shadow-2xs">
                        <div className="flex flex-col">
                          <span className="text-[11px] font-bold text-blue-950 dark:text-blue-200 flex items-center gap-1">
                            <User className="size-3 text-blue-600 dark:text-blue-400" />
                            <span>{lang === "bn" ? "আমার ভিউ" : "My View"}</span>
                          </span>
                          <span className="text-[10px] text-blue-700/80 dark:text-blue-300/80 font-medium">
                            {myPref ? (lang === "bn" ? "দেখান" : "Show") : (lang === "bn" ? "লুকান" : "Hide")}
                          </span>
                        </div>
                        <Switch
                          id={`mypref-${layer.key}`}
                          checked={myPref}
                          onCheckedChange={(val) => {
                            updatePref(layer.key, val);
                            toast.success(
                              lang === "bn"
                                ? `আপনার পড়ার ভিউতে "${layer.title}" ${val ? "সক্রিয়" : "লুকানো"} করা হয়েছে`
                                : `"${layer.title}" ${val ? "shown" : "hidden"} in your view`
                            );
                          }}
                        />
                      </div>

                      {/* Control 2: Public Visitor Permission */}
                      <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-border/80 shadow-2xs">
                        <div className="flex flex-col">
                          <span className="text-[11px] font-bold text-foreground flex items-center gap-1">
                            <Globe className="size-3 text-emerald-600 dark:text-emerald-400" />
                            <span>{lang === "bn" ? "ভিজিটর এক্সেস" : "Visitor Access"}</span>
                          </span>
                          <span className="text-[10px] text-muted-foreground font-medium">
                            {isAllowed ? (lang === "bn" ? "উন্মুক্ত" : "Public") : (lang === "bn" ? "স্থগিত" : "Locked")}
                          </span>
                        </div>
                        <Switch
                          id={`public-perm-${layer.key}`}
                          checked={isAllowed}
                          onCheckedChange={async (val) => {
                            await updatePublicPermission(layer.key, val);
                            toast.success(
                              lang === "bn"
                                ? `ভিজিটরদের জন্য "${layer.title}" ${val ? "উন্মুক্ত" : "লুকানো/স্থগিত"} করা হয়েছে`
                                : `"${layer.title}" ${val ? "unlocked" : "locked"} for visitors`
                            );
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              }

              // Normal single switch for Visitors
              return (
                <div
                  key={layer.key}
                  className="flex flex-col justify-between rounded-xl border border-border/70 bg-card hover:border-border p-4 shadow-xs transition-all"
                >
                  <div
                    className="flex items-start justify-between gap-3 cursor-pointer select-none"
                    onClick={() => updatePref(layer.key, !myPref)}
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
                        checked={myPref}
                        onCheckedChange={(val) => updatePref(layer.key, val)}
                      />
                    </div>
                  </div>
                  {layer.key === "showWordByWord" && myPref && (
                    <div className="mt-2.5 pt-2 border-t border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-foreground flex items-center gap-1.5">
                        <span>শব্দার্থের ধরণ (Word-by-Word Mode):</span>
                      </span>
                      <select
                        value={prefs.wordByWordMode || "conventional"}
                        onChange={(e) => updatePref("wordByWordMode", e.target.value as any)}
                        className="h-7 text-xs rounded-lg border border-border bg-background px-2.5 font-medium text-foreground cursor-pointer shadow-2xs"
                      >
                        <option value="conventional">📜 প্রচলিত আক্ষরিক (Conventional)</option>
                        <option value="modern">🔍 কুরআন অন্বেষা (Modern Explorer)</option>
                        <option value="scientific">⚛️ বিজ্ঞানভিত্তিক (Scientific / Cosmic)</option>
                      </select>
                    </div>
                  )}
                </div>
              );
            })}
        </div>

        {/* অ্যাপ, ডেভেলপার ও কপিরাইট পরিচিতি (quraan bd) */}
        <div className="rounded-2xl border border-border/70 bg-card/60 p-5 space-y-3 mt-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-bold text-foreground">কুরআন অন্বেষা — Quran Explorer</span>
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
              v4.0.0 (ডুয়েল সাপোর্ট)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground pt-1">
            <div>
              <span className="block font-medium text-foreground">ডেভেলপার ও প্রকাশনা:</span>
              <span className="text-primary font-bold">quraan bd</span> (Created by Alam M)
            </div>
            <div>
              <span className="block font-medium text-foreground">অ্যান্ড্রয়েড প্যাকেজ নেম:</span>
              <code className="text-primary font-mono bg-muted px-1.5 py-0.5 rounded text-[11px]">com.notabene.quranexplorer</code>
            </div>
            <div>
              <span className="block font-medium text-foreground">সাপোর্ট ও যোগাযোগ:</span>
              <a href="mailto:contact@quraan.bd" className="text-primary hover:underline">contact@quraan.bd</a>
            </div>
            <div>
              <span className="block font-medium text-foreground">অফিসিয়াল ওয়েবসাইট:</span>
              <a href="https://www.quraan.bd" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">quraan.bd</a>
            </div>
          </div>

          <div className="border-t border-border/50 pt-2.5 text-[11px] text-muted-foreground flex items-center justify-between flex-wrap gap-2">
            <span>© {new Date().getFullYear()} quraan bd. All rights reserved. Developed by quraan bd.</span>
            <span>১০০% অফলাইন + ক্লাউড অটো-সিঙ্ক</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
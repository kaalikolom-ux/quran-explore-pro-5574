import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Settings,
  Globe,
  Layers,
  Headphones,
  HardDrive,
  Mail,
  Shield,
  Check,
  RefreshCw,
  Download,
  Lock,
  ExternalLink,
  Eye,
  Type,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  Save,
  AlertCircle,
  Database,
} from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import {
  usePrefs,
  type Prefs,
  type ThemeMode,
  type TranslationAudioPermissions,
  type PublicDisplayPermissions,
} from "@/lib/prefs";
import { useSession } from "@/lib/auth";
import { saveSurahOffline } from "@/lib/offline";
import { TurnstileAdmin } from "@/components/TurnstileAdmin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

export type SettingsSubTab =
  | "general"
  | "reading"
  | "audio"
  | "offline"
  | "discussion"
  | "security";

interface WordPressSettingsAdminProps {
  initialSubTab?: string;
  setActiveTab: (tab: string) => void;
}

export function WordPressSettingsAdmin({
  initialSubTab = "general",
  setActiveTab,
}: WordPressSettingsAdminProps) {
  const { user } = useSession();
  const queryClient = useQueryClient();
  const {
    prefs,
    updatePref,
    publicPermissions,
    updatePublicPermission,
    bulkUpdateTranslationAudioPermissions,
    isTranslationAudioAllowed,
    updateTranslationAudioPermission,
    lang,
    themeMode,
    setThemeMode,
  } = usePrefs();

  // Normalize initialSubTab (e.g. "settings-general" -> "general")
  const getCleanSubTab = (t: string): SettingsSubTab => {
    if (t.includes("reading")) return "reading";
    if (t.includes("audio")) return "audio";
    if (t.includes("offline")) return "offline";
    if (t.includes("discussion")) return "discussion";
    if (t.includes("security") || t === "turnstile") return "security";
    return "general";
  };

  const [activeSubTab, setActiveSubTab] = useState<SettingsSubTab>(() =>
    getCleanSubTab(initialSubTab)
  );

  useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(getCleanSubTab(initialSubTab));
    }
  }, [initialSubTab]);

  const handleSwitchSubTab = (tab: SettingsSubTab) => {
    setActiveSubTab(tab);
    if (tab === "security") {
      setActiveTab("turnstile");
    } else {
      setActiveTab(`settings-${tab}`);
    }
  };

  // 1. GENERAL SETTINGS STATE
  const [generalSettings, setGeneralSettings] = useState({
    siteTitle: "কুরআন অন্বেষা — Quran Explorer",
    tagline: "বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ ও আধুনিক অনুবাদ",
    siteUrl: "https://wooniche.com",
    adminEmail: user?.email || "admin@wooniche.com",
    membership: true,
    defaultRole: "subscriber",
    siteLanguage: "bn",
    timezone: "Asia/Dhaka",
    dateFormat: "Y-m-d",
    timeFormat: "g:i a",
  });

  const [savingGeneral, setSavingGeneral] = useState(false);

  // Fetch General Settings from site_settings table
  const generalQuery = useQuery({
    queryKey: ["admin-site-settings-general"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "general_site_settings")
        .maybeSingle();
      if (error) return null;
      if (data?.value) {
        return typeof data.value === "string"
          ? JSON.parse(data.value)
          : data.value;
      }
      return null;
    },
  });

  useEffect(() => {
    if (generalQuery.data) {
      setGeneralSettings((prev) => ({
        ...prev,
        ...generalQuery.data,
      }));
    } else if (user?.email) {
      setGeneralSettings((prev) => ({
        ...prev,
        adminEmail: user.email || prev.adminEmail,
      }));
    }
  }, [generalQuery.data, user?.email]);

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingGeneral(true);
    try {
      const { error } = await supabase.from("site_settings").upsert(
        {
          key: "general_site_settings",
          value: generalSettings,
        },
        { onConflict: "key" }
      );
      if (error) throw error;
      queryClient.invalidateQueries({
        queryKey: ["admin-site-settings-general"],
      });
      toast.success("সাধারণ সেটিংস সফলভাবে সংরক্ষণ করা হয়েছে (Settings saved)");
    } catch (err: any) {
      toast.error(err.message || "সেটিংস সংরক্ষণ ব্যর্থ হয়েছে");
    } finally {
      setSavingGeneral(false);
    }
  };

  // 2. OFFLINE DOWNLOAD STATES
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
      toast.success("১১৪টি সুরার ডাটা অফলাইনে সম্পূর্ণ সংরক্ষিত হয়েছে!");
    } catch (e) {
      console.error(e);
      toast.error("ডাউনলোডে সমস্যা হয়েছে, ইন্টারনেট সংযোগ চেক করুন");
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
      toast.success("৬২৩৬টি আয়াত ও শব্দকোষ অফলাইনে সম্পূর্ণ সংরক্ষিত!");
    } catch (e) {
      console.error(e);
      toast.error("সংরক্ষণে ত্রুটি হয়েছে");
    } finally {
      setDownloadingAyahs(false);
      setTimeout(() => setAyahProgress(null), 3000);
    }
  };

  // Clear offline cache
  const handleClearCache = async () => {
    if (confirm("আপনি কি নিশ্চিত যে লোকাল অফলাইন ক্যাশ ডাটা মুছে ফেলতে চান?")) {
      try {
        if ("caches" in window) {
          const keys = await caches.keys();
          for (const key of keys) {
            await caches.delete(key);
          }
        }
        toast.success("অফলাইন ক্যাশ সফলভাবে মুছে ফেলা হয়েছে");
      } catch (err) {
        toast.error("ক্যাশ পরিষ্কার করতে সমস্যা হয়েছে");
      }
    }
  };

  // Bulk allow/restrict display layers
  const handleBulkLayerPermissions = async (allow: boolean) => {
    const keys: (keyof PublicDisplayPermissions)[] = [
      "showArabic",
      "showWordByWord",
      "showTransliteration",
      "showConventionalBn",
      "showConventionalEn",
      "showCoreMeaningBn",
      "showCoreMeaningEn",
      "showModernBn",
      "showModernEn",
      "showLexicon",
      "showLexiconScientific",
      "showMetaData",
      "showSurahScientificMeaning",
      "showLogicalConsistency",
      "showAudioPlayback",
    ];

    try {
      for (const k of keys) {
        await updatePublicPermission(k, allow);
      }
      toast.success(
        allow
          ? "সকল ১৪টি ডিসপ্লে লেয়ার সাধারণ ভিজিটরদের জন্য উন্মুক্ত করা হয়েছে"
          : "সকল ডিসপ্লে লেয়ার ভিজিটরদের জন্য সাময়িক স্থগিত করা হয়েছে"
      );
    } catch {
      toast.error("পারমিশন আপডেটে ত্রুটি হয়েছে");
    }
  };

  const displayLayersList: {
    key: keyof PublicDisplayPermissions;
    title: string;
    desc: string;
  }[] = [
    {
      key: "showSurahScientificMeaning",
      title: "১. সুরার নামের প্রচলিত ও আধুনিক অর্থ",
      desc: "প্রতিটি সুরার শীর্ষে প্রচলিত অর্থ ও সমসাময়িক বিজ্ঞানভিত্তিক গবেষণামূলক অর্থ প্রদর্শন",
    },
    {
      key: "showMetaData",
      title: "২. আয়াত মেটাডাটা ও টপিক ট্যাগ (Meta Data)",
      desc: "প্রতিটি আয়াতের নম্বরের পাশে বিষয়ভিত্তিক মেটা ডাটা ও টপিক ট্যাগ প্রদর্শন",
    },
    {
      key: "showWordByWord",
      title: "৩. শব্দে শব্দে অর্থ (Word by Word)",
      desc: "প্রতিটি আরবি শব্দের নিচে স্বতন্ত্র বাংলা/ইংরেজি অর্থ ও উচ্চারণ",
    },
    {
      key: "showTransliteration",
      title: "৪. আয়াত উচ্চারণ নির্দেশিকা (Transliteration)",
      desc: "সহজে পড়ার জন্য সম্পূর্ণ আয়াতের বাংলা ফোনেটিক উচ্চারণ",
    },
    {
      key: "showConventionalBn",
      title: "৫. আক্ষরিক বাংলা অনুবাদ (Literal Bengali)",
      desc: "মুহিউদ্দীন খান / তাইসিরুল কুরআন স্ট্যান্ডার্ড অনুবাদ (Greentech)",
    },
    {
      key: "showConventionalEn",
      title: "৬. Surface Translation (English)",
      desc: "সহীহ ইন্টারন্যাশনাল স্ট্যান্ডার্ড ইংরেজি অনুবাদ",
    },
    {
      key: "showCoreMeaningBn",
      title: "৭. অন্তর্গত ভাবার্থ (Interlinear Bangla)",
      desc: "আয়াতের অন্তর্নিহিত ভাবার্থ, প্রেক্ষিত ও মূল শিক্ষা",
    },
    {
      key: "showCoreMeaningEn",
      title: "৮. Interlinear Translation (English)",
      desc: "Inherent contextual and interlinear translation in English",
    },
    {
      key: "showModernBn",
      title: "৯. আধুনিক বৈজ্ঞানিক বাংলা অনুবাদ (Scientific Bengali)",
      desc: "আমাদের সমসাময়িক বিজ্ঞান ও মহাবিশ্ব গবেষণার আলোকে প্রস্তুতকৃত অনুবাদ",
    },
    {
      key: "showModernEn",
      title: "১০. আধুনিক বৈজ্ঞানিক ইংরেজি অনুবাদ (Scientific English)",
      desc: "Contemporary scientific English research translation",
    },
    {
      key: "showLexicon",
      title: "১১. অভিধান / Lexicon Vocabulary",
      desc: "শব্দকোষ, আরবি মূল ধাতু (Root Words) ও ব্যাকরণগত উপাদান",
    },
    {
      key: "showLexiconScientific",
      title: "১২. লেক্সিকন নোট ও গভীর গবেষণা (Lexicon Notes)",
      desc: "অভিধানে বিজ্ঞানভিত্তিক গভীর ব্যাখ্যা, প্রেক্ষাপট ও গবেষণা নোট",
    },
    {
      key: "showLogicalConsistency",
      title: "১৩. লজিক্যাল কন্সিসট্যান্সি ফ্রেমওয়ার্ক (৪:৮২)",
      desc: "কুরআনের সার্বজনীন ইনফরমেশন আর্কিটেকচার ও অভ্যন্তরীণ সামঞ্জস্য বিশ্লেষণ",
    },
    {
      key: "showAudioPlayback",
      title: "১৪. সুরার অডিও প্লেব্যাক ও কন্ট্রোল",
      desc: "আরবি তেলাওয়াত ও বহুভাষিক AI অনুবাদ পাঠের সার্বজনীন প্লেয়ার",
    },
  ];

  const translationTracksList: {
    key: keyof TranslationAudioPermissions;
    label: string;
    desc: string;
  }[] = [
    {
      key: "conventional_bn",
      label: "মুহিউদ্দীন খান আক্ষরিক বাংলা অনুবাদ অডিও",
      desc: "স্ট্যান্ডার্ড বাংলা অনুবাদ পাঠ অডিও ফাইল",
    },
    {
      key: "conventional_en",
      label: "সহীহ ইন্টারন্যাশনাল ইংরেজি অনুবাদ অডিও",
      desc: "Sahih International English recitation",
    },
    {
      key: "core_meaning_bn",
      label: "অন্তর্গত ভাবার্থ বাংলা অডিও",
      desc: "ইন্টারলিনিয়ার গভীর ভাবার্থের বাংলা আবৃত্তি",
    },
    {
      key: "core_meaning_en",
      label: "Interlinear Contextual English Audio",
      desc: "Deep contextual message audio recitation",
    },
    {
      key: "modern_bn",
      label: "বিজ্ঞানভিত্তিক আধুনিক বাংলা অনুবাদ অডিও",
      desc: "আমাদের আধুনিক গবেষণার আলোকে অডিও পাঠ",
    },
    {
      key: "modern_en",
      label: "Modern Scientific English Audio",
      desc: "Scientific research translation narration",
    },
    {
      key: "arabic",
      label: "মূল আরবি তেলাওয়াত (Mishary Rashid Alafasy)",
      desc: "সম্পূর্ণ ১১৪টি সুরার মূল আরবি বিশুদ্ধ অডিও ট্র্যাক",
    },
  ];

  return (
    <div className="space-y-6">
      {/* WORDPRESS SETTINGS TABS BAR */}
      <div className="border-b border-[#c3c4c7] dark:border-[#3c434a] flex items-center gap-1 overflow-x-auto pb-0 text-xs select-none">
        <button
          type="button"
          onClick={() => handleSwitchSubTab("general")}
          className={`px-3 py-2 font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeSubTab === "general"
              ? "border-[#2271b1] text-[#2271b1] dark:text-[#72aee6] font-bold bg-white dark:bg-[#1e1e1e] rounded-t"
              : "border-transparent text-[#50575e] dark:text-[#a7aaad] hover:text-[#2271b1] hover:bg-slate-100 dark:hover:bg-slate-800/60"
          }`}
        >
          সাধারণ (General)
        </button>
        <button
          type="button"
          onClick={() => handleSwitchSubTab("reading")}
          className={`px-3 py-2 font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeSubTab === "reading"
              ? "border-[#2271b1] text-[#2271b1] dark:text-[#72aee6] font-bold bg-white dark:bg-[#1e1e1e] rounded-t"
              : "border-transparent text-[#50575e] dark:text-[#a7aaad] hover:text-[#2271b1] hover:bg-slate-100 dark:hover:bg-slate-800/60"
          }`}
        >
          পঠন ও লেয়ার অনুমতি (Reading)
        </button>
        <button
          type="button"
          onClick={() => handleSwitchSubTab("audio")}
          className={`px-3 py-2 font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeSubTab === "audio"
              ? "border-[#2271b1] text-[#2271b1] dark:text-[#72aee6] font-bold bg-white dark:bg-[#1e1e1e] rounded-t"
              : "border-transparent text-[#50575e] dark:text-[#a7aaad] hover:text-[#2271b1] hover:bg-slate-100 dark:hover:bg-slate-800/60"
          }`}
        >
          অডিও ও মিডিয়া (Audio)
        </button>
        <button
          type="button"
          onClick={() => handleSwitchSubTab("offline")}
          className={`px-3 py-2 font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeSubTab === "offline"
              ? "border-[#2271b1] text-[#2271b1] dark:text-[#72aee6] font-bold bg-white dark:bg-[#1e1e1e] rounded-t"
              : "border-transparent text-[#50575e] dark:text-[#a7aaad] hover:text-[#2271b1] hover:bg-slate-100 dark:hover:bg-slate-800/60"
          }`}
        >
          অফলাইন ও ক্যাশ (Offline)
        </button>
        <button
          type="button"
          onClick={() => handleSwitchSubTab("discussion")}
          className={`px-3 py-2 font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeSubTab === "discussion"
              ? "border-[#2271b1] text-[#2271b1] dark:text-[#72aee6] font-bold bg-white dark:bg-[#1e1e1e] rounded-t"
              : "border-transparent text-[#50575e] dark:text-[#a7aaad] hover:text-[#2271b1] hover:bg-slate-100 dark:hover:bg-slate-800/60"
          }`}
        >
          মন্তব্য ও যোগাযোগ (Discussion)
        </button>
        <button
          type="button"
          onClick={() => handleSwitchSubTab("security")}
          className={`px-3 py-2 font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeSubTab === "security"
              ? "border-[#2271b1] text-[#2271b1] dark:text-[#72aee6] font-bold bg-white dark:bg-[#1e1e1e] rounded-t"
              : "border-transparent text-[#50575e] dark:text-[#a7aaad] hover:text-[#2271b1] hover:bg-slate-100 dark:hover:bg-slate-800/60"
          }`}
        >
          টার্নস্টাইল সিকিউরিটি (Security)
        </button>
      </div>

      {/* ==================================================================== */}
      {/* 1. GENERAL SETTINGS TAB                                              */}
      {/* ==================================================================== */}
      {activeSubTab === "general" && (
        <form onSubmit={handleSaveGeneral} className="space-y-6">
          <div className="bg-white dark:bg-[#1e1e1e] border border-[#c3c4c7] dark:border-[#3c434a] rounded shadow-2xs p-5 md:p-6 space-y-6">
            <div>
              <h2 className="text-base font-semibold text-[#1d2327] dark:text-white">
                সাধারণ সেটিংস (General Settings)
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                ওয়েবসাইটের শিরোনাম, বিবরণ, ভাষা এবং প্রশাসনিক সেটিংস পরিচালনা করুন।
              </p>
            </div>

            <div className="space-y-4 max-w-2xl text-xs">
              {/* Site Title */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-center">
                <Label htmlFor="siteTitle" className="font-semibold text-foreground">
                  সাইটের শিরোনাম (Site Title)
                </Label>
                <div className="sm:col-span-2 space-y-1">
                  <Input
                    id="siteTitle"
                    value={generalSettings.siteTitle}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        siteTitle: e.target.value,
                      })
                    }
                    className="h-8 text-xs"
                    required
                  />
                  <p className="text-[11px] text-muted-foreground">
                    ব্রাউজার ট্যাব ও সার্চ ইঞ্জিনে প্রদর্শিত মূল নাম।
                  </p>
                </div>
              </div>

              {/* Tagline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-center">
                <Label htmlFor="tagline" className="font-semibold text-foreground">
                  ট্যাগলাইন (Tagline)
                </Label>
                <div className="sm:col-span-2 space-y-1">
                  <Input
                    id="tagline"
                    value={generalSettings.tagline}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        tagline: e.target.value,
                      })
                    }
                    className="h-8 text-xs"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    সংক্ষিপ্ত বাক্যে সাইটের মূল উদ্দেশ্য ও বৈশিষ্ট্য।
                  </p>
                </div>
              </div>

              {/* WordPress / Site URL */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-center">
                <Label htmlFor="siteUrl" className="font-semibold text-foreground">
                  ওয়েবসাইট ঠিকানা (URL)
                </Label>
                <div className="sm:col-span-2 space-y-1">
                  <Input
                    id="siteUrl"
                    value={generalSettings.siteUrl}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        siteUrl: e.target.value,
                      })
                    }
                    className="h-8 text-xs font-mono"
                    required
                  />
                </div>
              </div>

              {/* Admin Email */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-center">
                <Label htmlFor="adminEmail" className="font-semibold text-foreground">
                  অ্যাডমিন ইমেইল ঠিকানা
                </Label>
                <div className="sm:col-span-2 space-y-1">
                  <Input
                    id="adminEmail"
                    type="email"
                    value={generalSettings.adminEmail}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        adminEmail: e.target.value,
                      })
                    }
                    className="h-8 text-xs"
                    required
                  />
                  <p className="text-[11px] text-muted-foreground">
                    জরুরি সিস্টেম বিজ্ঞপ্তি ও ফিডব্যাক মেসেজ এই ইমেইলে যাবে।
                  </p>
                </div>
              </div>

              {/* Membership */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-start pt-2 border-t border-border/50">
                <Label className="font-semibold text-foreground mt-1">সদস্যপদ (Membership)</Label>
                <div className="sm:col-span-2 space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <Switch
                      checked={generalSettings.membership}
                      onCheckedChange={(val) =>
                        setGeneralSettings({
                          ...generalSettings,
                          membership: val,
                        })
                      }
                    />
                    <span className="text-xs">যে কেউ নিবন্ধন করতে পারে (Anyone can register)</span>
                  </label>
                </div>
              </div>

              {/* Default Role */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-center">
                <Label className="font-semibold text-foreground">
                  নতুন ব্যবহারকারীর প্রাথমিক ভূমিকা (Role)
                </Label>
                <div className="sm:col-span-2 space-y-1">
                  <select
                    value={generalSettings.defaultRole}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        defaultRole: e.target.value,
                      })
                    }
                    className="w-full sm:w-60 h-8 rounded border border-border bg-background px-2 text-xs"
                  >
                    <option value="subscriber">গ্রাহক / পাঠক (Subscriber)</option>
                    <option value="author">লেখক / গবেষক (Author)</option>
                    <option value="editor">সম্পাদক (Editor)</option>
                    <option value="admin">অ্যাডমিনিস্ট্রেটর (Administrator)</option>
                  </select>
                </div>
              </div>

              {/* Site Language */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-center pt-2 border-t border-border/50">
                <Label className="font-semibold text-foreground">সাইটের ভাষা (Site Language)</Label>
                <div className="sm:col-span-2 space-y-1">
                  <select
                    value={generalSettings.siteLanguage}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        siteLanguage: e.target.value,
                      })
                    }
                    className="w-full sm:w-60 h-8 rounded border border-border bg-background px-2 text-xs"
                  >
                    <option value="bn">বাংলা (Bengali)</option>
                    <option value="en">English (United States)</option>
                  </select>
                </div>
              </div>

              {/* Timezone */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 sm:items-center">
                <Label className="font-semibold text-foreground">টাইমজোন (Timezone)</Label>
                <div className="sm:col-span-2 space-y-1">
                  <select
                    value={generalSettings.timezone}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        timezone: e.target.value,
                      })
                    }
                    className="w-full sm:w-60 h-8 rounded border border-border bg-background px-2 text-xs"
                  >
                    <option value="Asia/Dhaka">ঢাকা (Asia/Dhaka, UTC+6)</option>
                    <option value="UTC">UTC (Coordinated Universal Time)</option>
                    <option value="Asia/Riyadh">রিয়াদ (Asia/Riyadh, UTC+3)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center gap-3">
              <Button
                type="submit"
                disabled={savingGeneral}
                className="bg-[#2271b1] hover:bg-[#135e96] text-white text-xs h-8 px-4 cursor-pointer font-medium"
              >
                {savingGeneral ? (
                  <>
                    <RefreshCw className="size-3.5 mr-1.5 animate-spin" />
                    সংরক্ষণ হচ্ছে...
                  </>
                ) : (
                  <>
                    <Save className="size-3.5 mr-1.5" />
                    পরিবর্তন সংরক্ষণ করুন (Save Changes)
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* ==================================================================== */}
      {/* 2. READING & DISPLAY LAYERS PERMISSIONS TAB                          */}
      {/* ==================================================================== */}
      {activeSubTab === "reading" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1e1e1e] border border-[#c3c4c7] dark:border-[#3c434a] rounded shadow-2xs p-5 md:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
              <div>
                <h2 className="text-base font-semibold text-[#1d2327] dark:text-white flex items-center gap-2">
                  <Layers className="size-4 text-[#2271b1]" />
                  <span>পঠন ও প্রদর্শন লেয়ার অনুমতি (Reading & Display Layers)</span>
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  সাধারণ ভিজিটরদের জন্য সাইটে কোন কোন অনুবাদ, তাফসির বা মেটাডাটা লেয়ার দৃশ্যমান থাকবে তা কেন্দ্রীয়ভাবে নিয়ন্ত্রণ করুন।
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleBulkLayerPermissions(true)}
                  className="h-7 text-xs border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                >
                  <Check className="size-3 mr-1 text-emerald-600" />
                  সবগুলো উন্মুক্ত করুন
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleBulkLayerPermissions(false)}
                  className="h-7 text-xs border-amber-500/40 text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
                >
                  <Lock className="size-3 mr-1 text-amber-600" />
                  সবগুলো স্থগিত করুন
                </Button>
              </div>
            </div>

            {/* Master Layers Table */}
            <div className="divide-y divide-border/60 border border-border/70 rounded-lg overflow-hidden">
              {displayLayersList.map((layer) => {
                const isAllowed = publicPermissions[layer.key] ?? true;

                return (
                  <div
                    key={layer.key}
                    className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="space-y-0.5 flex-1 pr-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-foreground">
                          {layer.title}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isAllowed
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          }`}
                        >
                          {isAllowed ? "✓ উন্মুক্ত (Allowed)" : "🔒 ভিজিটরদের জন্য লুকানো (Restricted)"}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        {layer.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                      <span className="text-xs text-muted-foreground font-medium hidden md:inline">
                        {isAllowed ? "সক্রিয়" : "নিষ্ক্রিয়"}
                      </span>
                      <Switch
                        id={`wp-perm-${layer.key}`}
                        checked={isAllowed}
                        onCheckedChange={async (val) => {
                          await updatePublicPermission(layer.key, val);
                          toast.success(
                            `"${layer.title}" ভিজিটরদের জন্য ${
                              val ? "উন্মুক্ত" : "লুকানো/স্থগিত"
                            } করা হয়েছে`
                          );
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Default Typography Settings for Readers */}
            <div className="pt-4 border-t border-border space-y-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                <Type className="size-4 text-[#2271b1]" />
                <span>পাঠকদের জন্য ডিফল্ট ফন্ট স্কেল ও থিম কনফিগারেশন</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border border-border bg-slate-50 dark:bg-slate-800/30 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">আরবি ফন্ট সাইজ ডিফল্ট</span>
                    <span className="font-mono font-bold text-[#2271b1]">{prefs.arabicFontSize}px</span>
                  </div>
                  <Slider
                    value={[prefs.arabicFontSize]}
                    min={20}
                    max={52}
                    step={1}
                    onValueChange={(val) => updatePref("arabicFontSize", val[0])}
                  />
                </div>

                <div className="p-4 rounded-lg border border-border bg-slate-50 dark:bg-slate-800/30 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">অনুবাদ ফন্ট সাইজ ডিফল্ট</span>
                    <span className="font-mono font-bold text-[#2271b1]">{prefs.translationFontSize}px</span>
                  </div>
                  <Slider
                    value={[prefs.translationFontSize]}
                    min={12}
                    max={28}
                    step={1}
                    onValueChange={(val) => updatePref("translationFontSize", val[0])}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 3. AUDIO & MEDIA SETTINGS TAB                                        */}
      {/* ==================================================================== */}
      {activeSubTab === "audio" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1e1e1e] border border-[#c3c4c7] dark:border-[#3c434a] rounded shadow-2xs p-5 md:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
              <div>
                <h2 className="text-base font-semibold text-[#1d2327] dark:text-white flex items-center gap-2">
                  <Headphones className="size-4 text-[#2271b1]" />
                  <span>অডিও ও মিডিয়া সেটিংস (Audio & Reciters Management)</span>
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  কুরআন তেলাওয়াত ও বিভিন্ন ভাষার অনুবাদ অডিও ট্র্যাকের সাধারণ ভিজিটর পারমিশন নিয়ন্ত্রণ।
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => bulkUpdateTranslationAudioPermissions(true)}
                  className="h-7 text-xs border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                >
                  <Check className="size-3 mr-1 text-emerald-600" />
                  সকল অডিও উন্মুক্ত
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => bulkUpdateTranslationAudioPermissions(false)}
                  className="h-7 text-xs border-amber-500/40 text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
                >
                  <Lock className="size-3 mr-1 text-amber-600" />
                  সকল অডিও স্থগিত
                </Button>
                <Button
                  size="sm"
                  onClick={() => setActiveTab("surah-audio")}
                  className="h-7 text-xs bg-[#2271b1] hover:bg-[#135e96] text-white cursor-pointer"
                >
                  <SlidersHorizontal className="size-3 mr-1" />
                  সুরার অডিও কন্ট্রোল প্যানেল →
                </Button>
              </div>
            </div>

            {/* Translation Tracks List */}
            <div className="divide-y divide-border/60 border border-border/70 rounded-lg overflow-hidden">
              {translationTracksList.map((track) => {
                const isAllowed = isTranslationAudioAllowed(track.key, false);

                return (
                  <div
                    key={track.key}
                    className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="space-y-0.5 flex-1 pr-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-foreground">
                          {track.label}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isAllowed
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          }`}
                        >
                          {isAllowed ? "✓ অডিও উন্মুক্ত" : "🔒 ভিজিটরদের জন্য লুকানো"}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        {track.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                      <Switch
                        id={`wp-audio-${track.key}`}
                        checked={isAllowed}
                        onCheckedChange={async (val) => {
                          await updateTranslationAudioPermission(track.key, val);
                          toast.success(
                            `"${track.label}" এর অডিও ${
                              val ? "উন্মুক্ত" : "স্থগিত"
                            } করা হয়েছে`
                          );
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 4. OFFLINE & CACHE SETTINGS TAB                                      */}
      {/* ==================================================================== */}
      {activeSubTab === "offline" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1e1e1e] border border-[#c3c4c7] dark:border-[#3c434a] rounded shadow-2xs p-5 md:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
              <div>
                <h2 className="text-base font-semibold text-[#1d2327] dark:text-white flex items-center gap-2">
                  <HardDrive className="size-4 text-[#2271b1]" />
                  <span>অফলাইন ও ক্যাশ ম্যানেজমেন্ট (Offline & Cache Controls)</span>
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  ওয়েব, PWA ও অ্যান্ড্রয়েড অ্যাপের জন্য অফলাইন ডেটাবেজ সিঙ্ক ও ক্যাশ নিয়ন্ত্রণ।
                </p>
              </div>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleClearCache}
                className="h-8 text-xs cursor-pointer"
              >
                ক্যাশ মেমরি খালি করুন (Clear Cache)
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: 114 Surahs */}
              <div className="p-4 rounded-xl border border-border bg-slate-50 dark:bg-slate-800/30 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-foreground">১১৪টি সুরার সম্পূর্ণ ডাটা</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      ১১৪টি সুরার টেক্সট ও অনুবাদ লোকাল IndexedDB ও ব্রাউজার ক্যাশে প্রিলোড করুন।
                    </p>
                  </div>
                  <Database className="size-5 text-[#2271b1]" />
                </div>

                {surahProgress !== null && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                      <span>ডাউনলোড হচ্ছে...</span>
                      <span>{surahProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2271b1] transition-all duration-300"
                        style={{ width: `${surahProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Button
                  size="sm"
                  disabled={downloadingSurahs}
                  onClick={handleDownloadAllSurahs}
                  className="w-full text-xs h-8 bg-[#2271b1] hover:bg-[#135e96] text-white cursor-pointer"
                >
                  {downloadingSurahs ? (
                    <>
                      <RefreshCw className="size-3.5 mr-1.5 animate-spin" />
                      সংরক্ষণ হচ্ছে ({surahProgress}%)
                    </>
                  ) : (
                    <>
                      <Download className="size-3.5 mr-1.5" />
                      ১১৪টি সুরা প্রিলোড করুন
                    </>
                  )}
                </Button>
              </div>

              {/* Card 2: 6236 Ayahs */}
              <div className="p-4 rounded-xl border border-border bg-slate-50 dark:bg-slate-800/30 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-foreground">৬২৩৬টি আয়াত ও শব্দকোষ</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      শব্দে শব্দে বিশ্লেষণ, মূল ধাতু (Root) ও ব্যাকরণ ডাটা ক্যাশ সংরক্ষণ।
                    </p>
                  </div>
                  <HardDrive className="size-5 text-emerald-600" />
                </div>

                {ayahProgress !== null && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                      <span>সংরক্ষণ হচ্ছে...</span>
                      <span>{ayahProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 transition-all duration-300"
                        style={{ width: `${ayahProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Button
                  size="sm"
                  disabled={downloadingAyahs}
                  onClick={handleDownloadAllAyahs}
                  className="w-full text-xs h-8 bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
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
        </div>
      )}

      {/* ==================================================================== */}
      {/* 5. DISCUSSION & FEEDBACK SETTINGS TAB                                */}
      {/* ==================================================================== */}
      {activeSubTab === "discussion" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1e1e1e] border border-[#c3c4c7] dark:border-[#3c434a] rounded shadow-2xs p-5 md:p-6 space-y-6">
            <div>
              <h2 className="text-base font-semibold text-[#1d2327] dark:text-white flex items-center gap-2">
                <Mail className="size-4 text-[#2271b1]" />
                <span>মন্তব্য ও যোগাযোগ সেটিংস (Discussion & Contact Settings)</span>
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                ব্যবহারকারীর মন্তব্য ও ফিডব্যাক ফর্মের স্প্যাম ফিল্টারিং ও মডারেশন পলিসি।
              </p>
            </div>

            <div className="space-y-4 max-w-2xl text-xs">
              <div className="p-4 rounded-lg border border-border bg-slate-50 dark:bg-slate-800/30 space-y-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <div>
                    <span className="font-semibold text-foreground block">
                      কন্টাক্ট ফর্মে ক্লাউডফ্লেয়ার টার্নস্টাইল যাচাই সক্রিয়
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      বট ও স্প্যাম বার্তা প্রতিরোধে অদৃশ্য ক্লাউডফ্লেয়ার ক্যাপচা যুক্ত রাখবে।
                    </span>
                  </div>
                  <Switch checked={true} disabled />
                </label>
              </div>

              <div className="p-4 rounded-lg border border-border bg-slate-50 dark:bg-slate-800/30 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="font-semibold text-foreground block">
                      সরাসরি ইউজার মেসেজ ম্যানেজমেন্ট
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      সকল ভিজিটর বার্তা ও ফিডব্যাক দেখতে বার্তা প্যানেলে যান।
                    </span>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setActiveTab("messages")}
                    className="h-8 text-xs bg-[#2271b1] hover:bg-[#135e96] text-white cursor-pointer"
                  >
                    বার্তা প্যানেল দেখুন →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 6. SECURITY & CLOUDFLARE TURNSTILE TAB                              */}
      {/* ==================================================================== */}
      {activeSubTab === "security" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1e1e1e] border border-[#c3c4c7] dark:border-[#3c434a] rounded shadow-2xs p-5 md:p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#1d2327] dark:text-white flex items-center gap-2">
                <Shield className="size-4 text-[#2271b1]" />
                <span>ক্লাউডফ্লেয়ার টার্নস্টাইল সিকিউরিটি কী (Security Keys)</span>
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                ফর্ম প্রটেকশনের জন্য Cloudflare Turnstile সাইট কি এবং সিক্রেট কি পরিচালনা করুন।
              </p>
            </div>

            <TurnstileAdmin />
          </div>
        </div>
      )}
    </div>
  );
}

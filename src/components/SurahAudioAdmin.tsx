import React, { useState, useMemo, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { getSurahSlugParam } from "@/lib/quranSlugs";
import {
  Headphones,
  Globe,
  Lock,
  CheckCircle2,
  Search,
  ExternalLink,
  ShieldCheck,
  Volume2,
  VolumeX,
  Play,
  Square,
  BookOpen,
} from "lucide-react";
import { toast } from "sonner";

import { usePrefs } from "@/lib/prefs";
import { SURAH_META_MAP, type SurahMeta } from "@/lib/surahMeta";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SurahAudioAdmin() {
  const {
    publicPermissions,
    updatePublicPermission,
    surahAudioPermissions,
    updateSurahAudioPermission,
    bulkUpdateSurahAudioPermissions,
    lang,
  } = usePrefs();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState<"all" | "allowed" | "restricted">("all");
  const [isBulkProcessing, setIsBulkProcessing] = useState(false);

  // Arabic sample preview state
  const [isPlayingSample, setIsPlayingSample] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Global switch
  const isGlobalAudioAllowed = publicPermissions.showAudioPlayback !== false;

  // Stop audio preview
  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsPlayingSample(false);
  };

  // Play Arabic recitation preview sample (Al-Fatihah 1:1)
  const handlePlayArabicSample = () => {
    if (isPlayingSample) {
      stopAudio();
      return;
    }
    stopAudio();

    const audio = new Audio("https://everyayah.com/data/Alafasy_128kbps/001001.mp3");
    audioRef.current = audio;
    setIsPlayingSample(true);
    audio.onended = () => setIsPlayingSample(false);
    audio.onerror = () => {
      toast.error(lang === "bn" ? "তিলাওয়াত অডিও লোড করা যায়নি" : "Failed to load recitation sample");
      setIsPlayingSample(false);
    };
    audio.play().catch(() => setIsPlayingSample(false));
  };

  // Build 114 surahs array
  const surahsList = useMemo(() => {
    const list: Array<{ id: number } & SurahMeta> = [];
    for (let i = 1; i <= 114; i++) {
      const meta = SURAH_META_MAP[i] || {
        name_bn: `সুরা ${i}`,
        name_ar: "",
        type: "মাক্কী",
        total: 0,
      };
      list.push({ id: i, ...meta });
    }
    return list;
  }, []);

  // Filtered surahs
  const filteredSurahs = useMemo(() => {
    return surahsList.filter((s) => {
      const isAllowed = isGlobalAudioAllowed && surahAudioPermissions[s.id] !== false;

      // Status filter
      if (filterMode === "allowed" && !isAllowed) return false;
      if (filterMode === "restricted" && isAllowed) return false;

      // Search filter
      if (!searchTerm.trim()) return true;
      const term = searchTerm.trim().toLowerCase();
      const matchId = String(s.id) === term;
      const matchBn = s.name_bn.toLowerCase().includes(term);
      const matchAr = s.name_ar.includes(term);
      return matchId || matchBn || matchAr;
    });
  }, [surahsList, isGlobalAudioAllowed, surahAudioPermissions, filterMode, searchTerm]);

  // Statistics for Surahs
  const surahStats = useMemo(() => {
    let allowedCount = 0;
    let restrictedCount = 0;
    for (let i = 1; i <= 114; i++) {
      if (isGlobalAudioAllowed && surahAudioPermissions[i] !== false) {
        allowedCount++;
      } else {
        restrictedCount++;
      }
    }
    return { allowedCount, restrictedCount };
  }, [isGlobalAudioAllowed, surahAudioPermissions]);

  const handleGlobalToggle = async (val: boolean) => {
    await updatePublicPermission("showAudioPlayback", val);
    toast.success(
      val
        ? (lang === "bn" ? "ভিজিটরদের জন্য সম্পূর্ণ কুরআনের অডিও প্লেব্যাক উন্মুক্ত করা হয়েছে" : "Global audio playback is now visible to public visitors")
        : (lang === "bn" ? "ভিজিটরদের জন্য সম্পূর্ণ কুরআনের অডিও প্লেব্যাক স্থগিত করা হয়েছে" : "Global audio playback is now restricted for public visitors")
    );
  };

  const handleSurahToggle = async (surahId: number, currentAllowed: boolean) => {
    const nextVal = !currentAllowed;
    await updateSurahAudioPermission(surahId, nextVal);
    const surahMeta = SURAH_META_MAP[surahId];
    toast.success(
      lang === "bn"
        ? `সুরা ${surahMeta?.name_bn || surahId} এর অডিও ভিজিটরদের জন্য ${nextVal ? "উন্মুক্ত" : "লুকানো/স্থগিত"} করা হয়েছে`
        : `Surah ${surahMeta?.name_bn || surahId} audio is now ${nextVal ? "allowed" : "restricted"} for visitors`
    );
  };

  const handleBulkToggleAllSurahs = async (allow: boolean) => {
    setIsBulkProcessing(true);
    try {
      await bulkUpdateSurahAudioPermissions(allow);
      toast.success(
        allow
          ? lang === "bn"
            ? "সকল ১১৪টি সুরার অডিও ভিজিটরদের জন্য উন্মুক্ত করা হয়েছে"
            : "Audio for all 114 surahs is now allowed for visitors"
          : lang === "bn"
            ? "সকল ১১৪টি সুরার অডিও ভিজিটরদের জন্য স্থগিত করা হয়েছে"
            : "Audio for all 114 surahs is now restricted for visitors"
      );
    } catch {
      toast.error(lang === "bn" ? "আপডেট করতে সমস্যা হয়েছে" : "Failed to update permissions");
    } finally {
      setIsBulkProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* হেডার ও সার্বিক পরিচিতি */}
      <div className="rounded-xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Headphones className="size-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <span>{lang === "bn" ? "আরবি তেলাওয়াত ও সুরার অডিও কন্ট্রোল" : "Arabic Audio Recitation & Access Control"}</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="size-3.5" />
                  {lang === "bn" ? "এডমিন মাস্টার মোড" : "Admin Master"}
                </span>
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {lang === "bn"
                  ? "সাধারণ ভিজিটরদের জন্য মূল আরবি তেলাওয়াত (মিশারী রাশিদ আল-আফাসী) ও ১১৪টি সুরার অডিও প্লেব্যাক নিয়ন্ত্রণ করুন।"
                  : "Control visitor Arabic Quran recitation playback across all 114 surahs."}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePlayArabicSample}
            className={`h-8 px-3 text-xs shrink-0 cursor-pointer ${
              isPlayingSample
                ? "border-primary bg-primary text-primary-foreground font-semibold"
                : "hover:bg-muted/70 text-foreground"
            }`}
          >
            {isPlayingSample ? (
              <>
                <Square className="size-3 mr-1.5 fill-current" />
                <span>{lang === "bn" ? "প্রিভিউ থামান" : "Stop Sample"}</span>
              </>
            ) : (
              <>
                <Play className="size-3 mr-1.5 fill-current" />
                <span>{lang === "bn" ? "তিলাওয়াত নমুনা শুনুন" : "Test Arabic Audio"}</span>
              </>
            )}
          </Button>
        </div>

        {/* গ্লোবাল মাস্টার সুইচ কার্ড */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 dark:bg-primary/10 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Globe className={`size-4 shrink-0 mt-0.5 ${isGlobalAudioAllowed ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500"}`} />
              <div>
                <span className="text-sm font-semibold text-foreground">
                  {lang === "bn" ? "সার্বিক অডিও প্লেব্যাক (Global Master Switch):" : "Global Audio Playback Master:"}
                </span>{" "}
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ml-1.5 ${
                  isGlobalAudioAllowed
                    ? "text-emerald-700 bg-emerald-500/20 dark:text-emerald-300"
                    : "text-amber-700 bg-amber-500/20 dark:text-amber-300"
                }`}>
                  {isGlobalAudioAllowed
                    ? (lang === "bn" ? "🌐 উন্মুক্ত (Allowed)" : "Allowed")
                    : (lang === "bn" ? "🔒 সম্পূর্ণ সাইটে স্থগিত (Restricted)" : "Restricted")}
                </span>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {lang === "bn"
                    ? "এই গ্লোবাল সুইচটি বন্ধ থাকলে কোনো ভিজিটর সমগ্র সাইটের কোনো সুরায় আরবী তেলাওয়াত শুনতে পাবে না। এডমিন হিসেবে আপনি সবসময় সম্পূর্ণ অডিও পরীক্ষা ও শুনতে পারবেন।"
                    : "When turned off, audio playback is disabled sitewide for public visitors, while administrators can always listen."}
                </p>
              </div>
            </div>

            <div className="shrink-0 self-end sm:self-center">
              <Switch
                id="global-audio-master-switch"
                checked={isGlobalAudioAllowed}
                onCheckedChange={handleGlobalToggle}
              />
            </div>
          </div>
        </div>

        {/* ১১৪টি সুরার পৃথক অডিও কন্ট্রোল */}
        <div className="space-y-4 pt-1 border-t border-border/50">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <BookOpen className="size-4 text-primary" />
              <span>{lang === "bn" ? "১১৪টি সুরার আরবী অডিও নিয়ন্ত্রণ" : "Per-Surah Arabic Audio (114)"}</span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkToggleAllSurahs(true)}
                disabled={isBulkProcessing}
                className="h-8 text-xs border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
              >
                <Volume2 className="size-3.5 mr-1 text-emerald-600" />
                {lang === "bn" ? "সব সুরায় চালু" : "Enable All"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkToggleAllSurahs(false)}
                disabled={isBulkProcessing}
                className="h-8 text-xs border-amber-500/40 text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
              >
                <VolumeX className="size-3.5 mr-1 text-amber-600" />
                {lang === "bn" ? "সব সুরায় স্থগিত" : "Disable All"}
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {/* ফিল্টার ও সার্চ বার */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[180px] max-w-sm">
                <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={lang === "bn" ? "সুরা খুঁজুন (নম্বর বা নাম)..." : "Search surah (number or name)..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 h-8 text-xs bg-background"
                />
              </div>

              <div className="flex items-center rounded-lg border border-border/70 p-0.5 bg-muted/40 text-xs">
                <button
                  type="button"
                  onClick={() => setFilterMode("all")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    filterMode === "all" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lang === "bn" ? "সবগুলো (১১৪)" : "All (114)"}
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("allowed")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                    filterMode === "allowed" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <CheckCircle2 className="size-3 text-emerald-600" />
                  {lang === "bn" ? `উন্মুক্ত (${surahStats.allowedCount})` : `Allowed (${surahStats.allowedCount})`}
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("restricted")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                    filterMode === "restricted" ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Lock className="size-3 text-amber-600" />
                  {lang === "bn" ? `স্থগিত (${surahStats.restrictedCount})` : `Restricted (${surahStats.restrictedCount})`}
                </button>
              </div>
            </div>

            {/* ১১৪টি সুরার কার্ড গ্রিড */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredSurahs.map((surah) => {
                const isSurahAllowed = isGlobalAudioAllowed && surahAudioPermissions[surah.id] !== false;

                return (
                  <div
                    key={surah.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 shadow-xs transition-all ${
                      !isSurahAllowed
                        ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                        : "border-border/70 bg-card hover:border-border"
                    }`}
                  >
                    {/* শীর্ষ অংশ: সুরার পরিচিতি ও টেস্ট লিংক */}
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="size-6 rounded-md bg-muted flex items-center justify-center text-xs font-bold text-foreground shrink-0 border border-border/60">
                            {surah.id}
                          </span>
                          <span className="text-sm font-bold text-foreground truncate">
                            {surah.name_bn}
                          </span>
                          <span className="text-xs font-serif text-muted-foreground">
                            ({surah.name_ar})
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground flex items-center gap-2">
                          <span>{surah.total}টি আয়াত</span>
                          <span>•</span>
                          <span className="rounded bg-muted/60 px-1.5 py-0.2 text-[10px] font-medium text-foreground">
                            {surah.type}
                          </span>
                        </p>
                      </div>

                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
                        title="সুরার অডিও টেস্ট করুন"
                      >
                        <Link to="/surah/$id" params={{ id: getSurahSlugParam(surah.id) }} target="_blank">
                          <ExternalLink className="size-3.5" />
                        </Link>
                      </Button>
                    </div>

                    {/* নিচের অংশ: স্ক্রিনশটের হুবহু ডিজাইনে ভিজিটর অনুমোদন টগল */}
                    <div
                      className="mt-3.5 pt-3 border-t border-border/50 flex items-center justify-between gap-2 cursor-pointer hover:opacity-90 transition-opacity select-none"
                      onClick={() => handleSurahToggle(surah.id, isSurahAllowed)}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Globe
                          className={`size-3.5 shrink-0 ${
                            isSurahAllowed ? "text-emerald-500" : "text-amber-500"
                          }`}
                        />
                        <span className="text-xs font-semibold text-foreground/90 truncate">
                          {lang === "bn" ? "ভিজিটর অনুমোদন:" : "Visitor Access:"}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                            isSurahAllowed
                              ? "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400"
                              : "text-amber-600 bg-amber-500/10 dark:text-amber-400"
                          }`}
                        >
                          {isSurahAllowed
                            ? (lang === "bn" ? "উন্মুক্ত" : "Allowed")
                            : (lang === "bn" ? "লুকানো (Hidden)" : "Restricted")}
                        </span>
                      </div>

                      <div onClick={(e) => e.stopPropagation()}>
                        <Switch
                          id={`surah-audio-perm-${surah.id}`}
                          checked={isSurahAllowed}
                          onCheckedChange={() => handleSurahToggle(surah.id, isSurahAllowed)}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredSurahs.length === 0 && (
              <div className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground text-xs">
                {lang === "bn"
                  ? "কোনো সুরা খুঁজে পাওয়া যায়নি। ভিন্ন নম্বর বা নাম লিখে চেষ্টা করুন।"
                  : "No surahs found matching your filter criteria."}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Zap,
  Download,
  Copy,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Sliders,
  Palette,
  Loader2,
  Smartphone,
  Square,
  RectangleHorizontal,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Square as SquareIcon,
  Globe,
  Type,
} from "lucide-react";
import { toast } from "sonner";
import { toPng, toBlob } from "html-to-image";
import { ALL_SURAHS_DATABASE, type SurahMeta } from "@/lib/quranSearchEngine";
import { localNumber } from "@/lib/quran";
import { getSurahOffline } from "@/lib/offline";
import type { QuranAyah } from "@/routes/surah.$id";
import {
  AyahPhotoCardLite,
  type LitePhotocardOptions,
  type LitePhotocardTheme,
  type LitePhotocardRatio,
  type LiteTranslationMode,
} from "./AyahPhotoCardLite";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AyahPhotoCardLiteGeneratorProps {
  initialSurah?: number;
  initialAyah?: number;
  initialAyahsData?: QuranAyah[];
  onClose?: () => void;
  isDialogMode?: boolean;
  onSwitchToPro?: () => void;
}

// Popular Quick Reference Presets for 1-click loading
const QUICK_PRESETS = [
  { label: "আয়াতুল কুরসি ২:২৫৫", surah: 2, ayah: 255 },
  { label: "কষ্টের সাথে স্বস্তি ৯৪:৬", surah: 94, ayah: 6 },
  { label: "রব্বানা আতিনা ২:২০১", surah: 2, ayah: 201 },
  { label: "সূরা ফাতিহা ১:২", surah: 1, ayah: 2 },
  { label: "সূরা নিসা ৪:১৪২", surah: 4, ayah: 142 },
  { label: "সূরা ইখলাস ১১২:১", surah: 112, ayah: 1 },
  { label: "সূরা আসর ১০৩:১", surah: 103, ayah: 1 },
  { label: "বাকারার শেষ আয়াত ২:২৮৬", surah: 2, ayah: 286 },
  { label: "সূরা আর-রহমান ৫৫:১৩", surah: 55, ayah: 13 },
  { label: "সূরা মুলক ৬৭:২", surah: 67, ayah: 2 },
];

export function AyahPhotoCardLiteGenerator({
  initialSurah = 2,
  initialAyah = 255,
  initialAyahsData,
  onClose,
  isDialogMode = false,
  onSwitchToPro,
}: AyahPhotoCardLiteGeneratorProps) {
  // 1. Surah and Ayah Selection State
  const [selectedSurahId, setSelectedSurahId] = useState<number>(initialSurah);
  const [selectedAyahNum, setSelectedAyahNum] = useState<number>(initialAyah);
  const [referenceInput, setReferenceInput] = useState<string>(`${initialSurah}:${initialAyah}`);

  // Sync if props change
  useEffect(() => {
    if (initialSurah) setSelectedSurahId(initialSurah);
    if (initialAyah) setSelectedAyahNum(initialAyah);
    if (initialSurah && initialAyah) {
      setReferenceInput(`${initialSurah}:${initialAyah}`);
    }
  }, [initialSurah, initialAyah]);

  // 2. Surah Data State
  const [surahAyahs, setSurahAyahs] = useState<QuranAyah[]>(initialAyahsData || []);
  const [isLoadingAyahs, setIsLoadingAyahs] = useState<boolean>(false);

  // 3. Export Status State
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [copiedImage, setCopiedImage] = useState<boolean>(false);

  // 4. Lite Customization Options
  const [options, setOptions] = useState<LitePhotocardOptions>({
    theme: "obsidian",
    ratio: "square", // Default is square 1:1 for social feed
    fontSize: "md",
    arabicFontSize: 28,
    banglaFontSize: 16,
    englishFontSize: 14,
    showArabic: true, // Arabic Ayah toggle (default ON)
    showTranslation: true, // Guaranteed ON by default
    translationMode: "conventional", // Default is conventional/Ibn Kathir (100% available on all ayahs)
    showEnglishAlso: false,
    showBismillah: true,
    showTransliteration: false,
    showWatermark: true,
  });

  const cardRef = useRef<HTMLDivElement>(null);

  // Resolved active Surah metadata
  const currentSurahMeta: SurahMeta = useMemo(() => {
    return (
      ALL_SURAHS_DATABASE.find((s) => s.id === selectedSurahId) ||
      ALL_SURAHS_DATABASE[0]
    );
  }, [selectedSurahId]);

  // Load Ayahs when selectedSurahId changes
  useEffect(() => {
    let isCancelled = false;

    async function loadSurah() {
      setIsLoadingAyahs(true);
      try {
        let ayahsList: any[] = [];
        if (
          initialAyahsData &&
          initialAyahsData.length > 0 &&
          initialAyahsData[0].surah === selectedSurahId &&
          initialAyahsData.length >= currentSurahMeta.total_verses
        ) {
          ayahsList = JSON.parse(JSON.stringify(initialAyahsData));
        } else {
          // 1. Try local offline cache first (0ms)
          const cached = await getSurahOffline(selectedSurahId);
          if (cached?.ayahs && Array.isArray(cached.ayahs) && cached.ayahs.length > 0) {
            ayahsList = cached.ayahs;
          } else {
            // 2. Fetch full static JSON
            const res = await fetch(`/data/quran/surahs/${selectedSurahId}.json`);
            if (res.ok) {
              const data = await res.json();
              if (data?.ayahs) ayahsList = data.ayahs;
            }
          }
        }

        // 3. Fetch Cloudflare D1 Edge translations overrides if available
        try {
          const d1Res = await fetch(`/api/public/verse-translations?surah=${selectedSurahId}`);
          if (d1Res.ok) {
            const d1Data = await d1Res.json();
            if (d1Data?.byAyah && Array.isArray(ayahsList)) {
              for (const a of ayahsList) {
                const row = d1Data.byAyah[a.ayah];
                if (row) {
                  if (row.modern_translation_bn) a.modern_translation_bn = row.modern_translation_bn;
                  if (row.modern_translation_en) a.modern_translation_en = row.modern_translation_en;
                  if (row.scientific_translation_bn) a.scientific_translation_bn = row.scientific_translation_bn;
                  if (row.scientific_translation_en) a.scientific_translation_en = row.scientific_translation_en;
                  if (row.conventional_bn) a.conventional_bn = row.conventional_bn;
                  if (row.text_uthmani) a.text_uthmani = row.text_uthmani;
                }
              }
            }
          }
        } catch {}

        if (!isCancelled) {
          setSurahAyahs(ayahsList);
        }
      } catch (err) {
        console.error("Failed to load surah ayahs:", err);
        if (!isCancelled) toast.error("সূরার আয়াত লোড করতে সমস্যা হয়েছে।");
      } finally {
        if (!isCancelled) setIsLoadingAyahs(false);
      }
    }

    loadSurah();

    return () => {
      isCancelled = true;
    };
  }, [selectedSurahId, initialAyahsData, currentSurahMeta.total_verses]);

  // Active Ayah resolved from loaded list
  const activeAyah: QuranAyah | null = useMemo(() => {
    if (!surahAyahs || surahAyahs.length === 0) return null;
    return surahAyahs.find((a) => a.ayah === selectedAyahNum) || surahAyahs[0];
  }, [surahAyahs, selectedAyahNum]);

  // Parse reference input like "2:255" or "114:1"
  const handleParseReference = (input: string) => {
    const clean = input.trim().replace(/[\u09E6-\u09EF]/g, (d) =>
      String("০১২৩৪৫৬৭৮৯".indexOf(d))
    );
    const match = clean.match(/^(\d{1,3}):(\d{1,3})$/);
    if (match) {
      const sId = parseInt(match[1], 10);
      const aNum = parseInt(match[2], 10);

      const targetMeta = ALL_SURAHS_DATABASE.find((s) => s.id === sId);
      if (!targetMeta) {
        toast.error("১ থেকে ১১৪-এর মধ্যে সঠিক সূরা নম্বর দিন।");
        return;
      }

      if (aNum < 1 || aNum > targetMeta.total_verses) {
        toast.error(`সূরা ${targetMeta.name_bn}-এ আয়াত রয়েছে ১ থেকে ${targetMeta.total_verses} পর্যন্ত।`);
        return;
      }

      setSelectedSurahId(sId);
      setSelectedAyahNum(aNum);
      setReferenceInput(`${sId}:${aNum}`);
      toast.success(`${targetMeta.name_bn} ${sId}:${aNum} লোড হয়েছে`);
    } else {
      toast.error("সঠিক ফরম্যাটে লিখুন, যেমন: ২:২৫৫ বা ৪:১৪২");
    }
  };

  // Stepper handlers
  const handlePrevAyah = () => {
    if (selectedAyahNum > 1) {
      const next = selectedAyahNum - 1;
      setSelectedAyahNum(next);
      setReferenceInput(`${selectedSurahId}:${next}`);
    } else if (selectedSurahId > 1) {
      const prevSurah = selectedSurahId - 1;
      const prevMeta = ALL_SURAHS_DATABASE.find((s) => s.id === prevSurah);
      const lastAyah = prevMeta?.total_verses || 1;
      setSelectedSurahId(prevSurah);
      setSelectedAyahNum(lastAyah);
      setReferenceInput(`${prevSurah}:${lastAyah}`);
    }
  };

  const handleNextAyah = () => {
    if (selectedAyahNum < currentSurahMeta.total_verses) {
      const next = selectedAyahNum + 1;
      setSelectedAyahNum(next);
      setReferenceInput(`${selectedSurahId}:${next}`);
    } else if (selectedSurahId < 114) {
      const nextSurah = selectedSurahId + 1;
      setSelectedSurahId(nextSurah);
      setSelectedAyahNum(1);
      setReferenceInput(`${nextSurah}:1`);
    }
  };

  // Random Ayah selector
  const handleRandomAyah = () => {
    const randomSurah = ALL_SURAHS_DATABASE[Math.floor(Math.random() * ALL_SURAHS_DATABASE.length)];
    const randomAyahNum = Math.floor(Math.random() * randomSurah.total_verses) + 1;
    setSelectedSurahId(randomSurah.id);
    setSelectedAyahNum(randomAyahNum);
    setReferenceInput(`${randomSurah.id}:${randomAyahNum}`);
    toast.success(`দৈবচয়ন: ${randomSurah.name_bn} ${randomSurah.id}:${randomAyahNum}`);
  };

  // High-Resolution PNG Export (Retina 2x)
  const handleDownloadImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    const toastId = toast.loading("ফটোকার্ড হাই-রেজোলিউশন ইমেজ তৈরি হচ্ছে...");

    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "transparent",
      });

      const filename = `Quran-Explore-${currentSurahMeta.slug}-Ayah-${selectedAyahNum}-${options.ratio}.png`;
      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();

      toast.success("ফটোকার্ড ডাউনলোড সফল হয়েছে!", { id: toastId });
    } catch (err) {
      console.error("Export error:", err);
      toast.error("ইমেজ ডাউনলোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।", { id: toastId });
    } finally {
      setIsExporting(false);
    }
  };

  // Clipboard Copy (Direct Image to Clipboard)
  const handleCopyImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    const toastId = toast.loading("ছবি ক্লিপবোর্ডে কপি হচ্ছে...");

    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        const blob = await toBlob(cardRef.current, {
          pixelRatio: 2,
          cacheBust: true,
          backgroundColor: "transparent",
        });

        if (blob) {
          const item = new ClipboardItem({ "image/png": blob });
          await navigator.clipboard.write([item]);
          setCopiedImage(true);
          setTimeout(() => setCopiedImage(false), 3000);
          toast.success("ছবি ক্লিপবোর্ডে কপি হয়েছে! মেসেঞ্জারে পেস্ট (Ctrl+V) করুন।", {
            id: toastId,
          });
          return;
        }
      }
      handleDownloadImage();
    } catch (err) {
      console.warn("Clipboard error, falling back to download:", err);
      handleDownloadImage();
    } finally {
      setIsExporting(false);
    }
  };

  // Share using Web Share API
  const handleShare = async () => {
    if (!cardRef.current) return;
    const shareText = `পবিত্র কুরআন — ${currentSurahMeta.name_bn} (${selectedSurahId}:${selectedAyahNum})\nকুরআন অন্বেষা: https://www.quraan.bd/photocard?surah=${selectedSurahId}&ayah=${selectedAyahNum}`;

    if (navigator.share) {
      try {
        const blob = await toBlob(cardRef.current, { pixelRatio: 2 });
        if (blob && navigator.canShare && navigator.canShare({ files: [new File([blob], "ayah.png", { type: "image/png" })] })) {
          const file = new File([blob], `ayah-${selectedSurahId}-${selectedAyahNum}.png`, { type: "image/png" });
          await navigator.share({
            title: `${currentSurahMeta.name_bn} ${selectedSurahId}:${selectedAyahNum} ফটোকার্ড`,
            text: shareText,
            files: [file],
          });
          return;
        }
        await navigator.share({
          title: `${currentSurahMeta.name_bn} ${selectedSurahId}:${selectedAyahNum} ফটোকার্ড`,
          text: shareText,
          url: `https://www.quraan.bd/photocard?surah=${selectedSurahId}&ayah=${selectedAyahNum}`,
        });
      } catch (err: any) {
        if (err.name !== "AbortError") {
          handleCopyImage();
        }
      }
    } else {
      handleCopyImage();
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-4 space-y-6">
      {/* 1. TOP MODE SWITCHER HEADER */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#d4af37]/15 text-[#b88e58] dark:text-[#ecd599] border border-[#d4af37]/30">
              <Zap className="size-5" />
            </span>
            <span>সহজ ফটোকার্ড (Lite)</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            ৫ সেকেন্ডে সোশ্যাল মিডিয়ার জন্য পরিচ্ছন্ন, দ্রুত ও দৃষ্টিনন্দন কুরআন আয়াত ফটোকার্ড
          </p>
        </div>

        {/* Switch to Pro Studio Button */}
        {onSwitchToPro && (
          <Button
            variant="outline"
            size="sm"
            onClick={onSwitchToPro}
            className="group flex items-center gap-2 border-[#d4af37]/40 hover:border-[#d4af37] bg-card hover:bg-[#d4af37]/10 text-foreground transition-all cursor-pointer"
          >
            <Sliders className="size-3.5 text-[#b88e58] group-hover:rotate-45 transition-transform" />
            <span className="font-semibold text-xs">প্রো ফটোকার্ড (Pro Studio)</span>
            <ArrowRight className="size-3 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
          </Button>
        )}
      </div>

      {/* 2. MAIN 2-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* === LEFT COLUMN: CONTROLS (5 cols on lg) === */}
        <div className="lg:col-span-5 space-y-5">
          {/* A. Reference & Ayah Navigator Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                ১. আয়াত নির্বাচন
              </span>
              <Button
                variant="ghost"
                size="xs"
                onClick={handleRandomAyah}
                className="text-xs text-[#b88e58] hover:text-[#c99f66] flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="size-3" />
                <span>দৈবচয়ন আয়াত</span>
              </Button>
            </div>

            {/* Quick Reference Input + Stepper */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Input
                  value={referenceInput}
                  onChange={(e) => setReferenceInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleParseReference(referenceInput)}
                  placeholder="যেমন: ২:২৫৫"
                  className="h-10 text-center font-bold text-base tracking-wider rounded-xl border-border bg-background"
                />
              </div>
              <Button
                type="button"
                onClick={() => handleParseReference(referenceInput)}
                className="h-10 px-4 rounded-xl bg-[#b88e58] hover:bg-[#c99f66] text-black font-bold text-xs cursor-pointer shadow-xs"
              >
                লোড
              </Button>
              <div className="flex items-center border border-border rounded-xl overflow-hidden bg-background">
                <button
                  type="button"
                  onClick={handlePrevAyah}
                  title="পূর্ববর্তী আয়াত"
                  className="p-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextAyah}
                  title="পরবর্তী আয়াত"
                  className="p-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors border-l border-border cursor-pointer"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>

            {/* Surah Dropdown Picker */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">সূরা</Label>
                <select
                  value={selectedSurahId}
                  onChange={(e) => {
                    const nextId = parseInt(e.target.value, 10);
                    setSelectedSurahId(nextId);
                    setSelectedAyahNum(1);
                    setReferenceInput(`${nextId}:1`);
                  }}
                  className="w-full h-9 px-2 text-xs rounded-lg border border-border bg-background font-medium text-foreground cursor-pointer focus:outline-hidden"
                >
                  {ALL_SURAHS_DATABASE.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id}. {s.name_bn} ({s.name_ar})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">
                  আয়াত নম্বর (সর্বোচ্চ {currentSurahMeta.total_verses})
                </Label>
                <select
                  value={selectedAyahNum}
                  onChange={(e) => {
                    const nextNum = parseInt(e.target.value, 10);
                    setSelectedAyahNum(nextNum);
                    setReferenceInput(`${selectedSurahId}:${nextNum}`);
                  }}
                  className="w-full h-9 px-2 text-xs rounded-lg border border-border bg-background font-medium text-foreground cursor-pointer focus:outline-hidden"
                >
                  {Array.from({ length: currentSurahMeta.total_verses }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      আয়াত {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Presets Pills */}
            <div className="pt-2 border-t border-border/50">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
                জনপ্রিয় আয়াতসমূহ (১-ক্লিক):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setSelectedSurahId(p.surah);
                      setSelectedAyahNum(p.ayah);
                      setReferenceInput(`${p.surah}:${p.ayah}`);
                    }}
                    className={`text-[11px] px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                      selectedSurahId === p.surah && selectedAyahNum === p.ayah
                        ? "bg-[#b88e58] text-black font-bold border-[#b88e58] shadow-xs"
                        : "bg-muted/40 hover:bg-muted text-foreground/80 border-border/80"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* B. Visual Customization Panel */}
          <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                ২. বিষয়বস্তু ও অনুবাদ নির্বাচন
              </span>
              {/* Show/Hide Switches for Arabic Ayah & Translation */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Arabic Ayah Switch */}
                <button
                  type="button"
                  onClick={() => {
                    if (options.showArabic && !options.showTranslation) {
                      toast.warning("কমপক্ষে আরবি আয়াত অথবা অনুবাদ যেকোনো একটি চালু রাখতে হবে");
                      return;
                    }
                    const nextVal = !options.showArabic;
                    setOptions((prev) => ({ ...prev, showArabic: nextVal }));
                    toast.success(nextVal ? "আরবি আয়াত প্রদর্শন চালু করা হয়েছে" : "আরবি আয়াত প্রদর্শন বন্ধ করা হয়েছে");
                  }}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    options.showArabic
                      ? "bg-[#d4af37]/20 border-[#d4af37]/60 text-foreground shadow-2xs"
                      : "bg-muted border-border text-muted-foreground"
                  }`}
                  title="ফটোকার্ডে আরবি আয়াত প্রদর্শন চালু বা বন্ধ করুন"
                >
                  {options.showArabic ? <CheckSquare className="size-3.5 text-[#d4af37]" /> : <SquareIcon className="size-3.5" />}
                  <span>আরবি: {options.showArabic ? "চালু" : "বন্ধ"}</span>
                </button>

                {/* Translation Switch */}
                <button
                  type="button"
                  onClick={() => {
                    if (options.showTranslation && !options.showArabic) {
                      toast.warning("কমপক্ষে আরবি আয়াত অথবা অনুবাদ যেকোনো একটি চালু রাখতে হবে");
                      return;
                    }
                    const nextVal = !options.showTranslation;
                    setOptions((prev) => ({ ...prev, showTranslation: nextVal }));
                    toast.success(nextVal ? "অনুবাদ প্রদর্শন চালু করা হয়েছে" : "অনুবাদ প্রদর্শন বন্ধ করা হয়েছে");
                  }}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    options.showTranslation
                      ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shadow-2xs"
                      : "bg-muted border-border text-muted-foreground"
                  }`}
                  title="ফটোকার্ডে বাংলা অনুবাদ প্রদর্শন চালু বা বন্ধ করুন"
                >
                  {options.showTranslation ? <CheckSquare className="size-3.5 text-emerald-500" /> : <SquareIcon className="size-3.5" />}
                  <span>অনুবাদ: {options.showTranslation ? "চালু" : "বন্ধ"}</span>
                </button>
              </div>
            </div>

            {/* Translation Selection Pills */}
            <div>
              <Label className="text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-[#b88e58]" />
                <span>অনুবাদ ধরন (ক্লিক করলেই কার্ডে প্রদর্শিত হবে):</span>
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    id: "conventional",
                    label: "প্রচলিত বাংলা",
                    sub: "তাফসীর ইবনে কাসীর (১০০% উপস্থিত)",
                    badge: "ডিফল্ট",
                  },
                  {
                    id: "modern",
                    label: "আধুনিক বাংলা",
                    sub: "কুরআন অন্বেষা বিশ্লেষণ",
                    badge: "সহজ",
                  },
                  {
                    id: "scientific",
                    label: "বিজ্ঞানভিত্তিক",
                    sub: "Cosmic & Scientific Context",
                    badge: "গবেষণা",
                  },
                  {
                    id: "english",
                    label: "English (Sahih)",
                    sub: "Sahih International",
                    badge: "English",
                  },
                ].map((item) => {
                  const isActive = options.showTranslation && options.translationMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setOptions((prev) => ({
                          ...prev,
                          showTranslation: true,
                          translationMode: item.id as LiteTranslationMode,
                        }));
                        toast.success(`${item.label} সিলেক্ট করা হয়েছে`);
                      }}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer relative ${
                        isActive
                          ? "border-[#d4af37] bg-[#d4af37]/20 text-foreground shadow-xs ring-1 ring-[#d4af37]"
                          : "border-border hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold leading-tight">{item.label}</span>
                        {isActive && <Check className="size-3.5 text-[#d4af37]" />}
                      </div>
                      <div className="text-[10px] opacity-75 mt-0.5 truncate">{item.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* Secondary English toggle */}
              <div className="mt-2.5 pt-2 border-t border-border/50 flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Globe className="size-3.5 text-[#b88e58]" />
                  <span>সাথে ইংরেজি অনুবাদও যোগ করুন</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setOptions((prev) => ({
                      ...prev,
                      showEnglishAlso: !prev.showEnglishAlso,
                    }))
                  }
                  className={`text-xs px-2.5 py-1 rounded-md border font-semibold transition-colors cursor-pointer ${
                    options.showEnglishAlso
                      ? "bg-primary/20 border-primary text-foreground"
                      : "bg-muted border-border text-muted-foreground"
                  }`}
                >
                  {options.showEnglishAlso ? "যুক্ত আছে ✓" : "যুক্ত করুন +"}
                </button>
              </div>
            </div>

            {/* Social Aspect Ratio Tabs */}
            <div>
              <Label className="text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                <Smartphone className="size-3.5 text-[#b88e58]" />
                <span>সোশ্যাল মিডিয়া সাইজ:</span>
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    id: "square",
                    label: "১:১ পোস্ট",
                    sub: "Facebook / Insta",
                    icon: Square,
                  },
                  {
                    id: "story",
                    label: "৯:১৬ স্টোরি",
                    sub: "Status / Reels",
                    icon: Smartphone,
                  },
                  {
                    id: "landscape",
                    label: "১৬:৯ ব্যানার",
                    sub: "Cover / Desktop",
                    icon: RectangleHorizontal,
                  },
                ].map((r) => {
                  const Icon = r.icon;
                  const isActive = options.ratio === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() =>
                        setOptions((prev) => ({ ...prev, ratio: r.id as LitePhotocardRatio }))
                      }
                      className={`p-2 rounded-xl border flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#b88e58] text-black font-bold border-[#b88e58] shadow-xs"
                          : "border-border hover:bg-muted/40 text-foreground"
                      }`}
                    >
                      <Icon className="size-4 mb-1" />
                      <span className="text-xs">{r.label}</span>
                      <span className="text-[9px] opacity-75">{r.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Themes Swatches */}
            <div>
              <Label className="text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
                <Palette className="size-3.5 text-[#b88e58]" />
                <span>কালার থিম:</span>
              </Label>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { id: "obsidian", label: "লাক্সারি", color: "#181c24", border: "#d4af37" },
                  { id: "emerald", label: "এমেরাল্ড", color: "#06281e", border: "#cba358" },
                  { id: "parchment", label: "মুসহাফ", color: "#f5eedc", border: "#9a7336" },
                  { id: "midnight", label: "মিডনাইট", color: "#0c1b33", border: "#e0b868" },
                  { id: "minimal", label: "হোয়াইট", color: "#ffffff", border: "#b89047" },
                ].map((th) => {
                  const isActive = options.theme === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() =>
                        setOptions((prev) => ({ ...prev, theme: th.id as LitePhotocardTheme }))
                      }
                      title={th.label}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                        isActive
                          ? "ring-2 ring-[#d4af37] border-transparent scale-105"
                          : "border-border hover:border-muted-foreground/50"
                      }`}
                    >
                      <span
                        className="size-6 rounded-full border shadow-inner"
                        style={{ backgroundColor: th.color, borderColor: th.border }}
                      />
                      <span className="text-[10px] font-medium leading-none truncate">{th.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Font Size & Fine-tuning */}
            <div className="space-y-3 pt-2 border-t border-border/50">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <Type className="size-3.5 text-[#b88e58]" />
                  <span>ফন্ট সাইজ স্কেলিং:</span>
                </Label>
                <div className="flex border border-border rounded-lg overflow-hidden bg-background">
                  {(["sm", "md", "lg"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        const sizes = {
                          sm: { arabic: 22, bangla: 14, english: 12 },
                          md: { arabic: 28, bangla: 16, english: 14 },
                          lg: { arabic: 36, bangla: 19, english: 16 },
                        }[s];
                        setOptions((prev) => ({
                          ...prev,
                          fontSize: s,
                          arabicFontSize: sizes.arabic,
                          banglaFontSize: sizes.bangla,
                          englishFontSize: sizes.english,
                        }));
                        toast.success(`ফন্ট সাইজ ${s === "sm" ? "ছোট" : s === "md" ? "মাঝারি" : "বড়"} সেট করা হয়েছে`);
                      }}
                      className={`px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                        options.fontSize === s
                          ? "bg-[#b88e58] text-black"
                          : "hover:bg-muted text-muted-foreground"
                      }`}
                    >
                      {s === "sm" ? "ছোট" : s === "md" ? "মাঝারি" : "বড়"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Individual Font Sliders for Arabic, Bengali & English */}
              <div className="space-y-2.5 p-3 rounded-xl bg-muted/30 border border-border/70">
                {/* 1. Arabic Font Slider */}
                {options.showArabic && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-[#d4af37]" />
                        <span>আরবি ফন্ট</span>
                        <span className="text-[11px] font-mono text-muted-foreground">({options.arabicFontSize || 28}px)</span>
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setOptions((prev) => ({
                              ...prev,
                              arabicFontSize: Math.max(18, (prev.arabicFontSize || 28) - 2),
                            }))
                          }
                          className="size-5 rounded border border-border flex items-center justify-center text-xs font-bold hover:bg-muted cursor-pointer"
                          title="আরবি ফন্ট ছোট করুন"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOptions((prev) => ({
                              ...prev,
                              arabicFontSize: Math.min(48, (prev.arabicFontSize || 28) + 2),
                            }))
                          }
                          className="size-5 rounded border border-border flex items-center justify-center text-xs font-bold hover:bg-muted cursor-pointer"
                          title="আরবি ফন্ট বড় করুন"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={18}
                      max={48}
                      step={1}
                      value={options.arabicFontSize || 28}
                      onChange={(e) =>
                        setOptions((prev) => ({
                          ...prev,
                          arabicFontSize: Number(e.target.value),
                        }))
                      }
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-[#b88e58]"
                    />
                  </div>
                )}

                {/* 2. Bengali Font Slider */}
                {options.showTranslation && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-emerald-500" />
                        <span>বাংলা অনুবাদ ফন্ট</span>
                        <span className="text-[11px] font-mono text-muted-foreground">({options.banglaFontSize || 16}px)</span>
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setOptions((prev) => ({
                              ...prev,
                              banglaFontSize: Math.max(12, (prev.banglaFontSize || 16) - 1),
                            }))
                          }
                          className="size-5 rounded border border-border flex items-center justify-center text-xs font-bold hover:bg-muted cursor-pointer"
                          title="বাংলা ফন্ট ছোট করুন"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOptions((prev) => ({
                              ...prev,
                              banglaFontSize: Math.min(28, (prev.banglaFontSize || 16) + 1),
                            }))
                          }
                          className="size-5 rounded border border-border flex items-center justify-center text-xs font-bold hover:bg-muted cursor-pointer"
                          title="বাংলা ফন্ট বড় করুন"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={12}
                      max={28}
                      step={1}
                      value={options.banglaFontSize || 16}
                      onChange={(e) =>
                        setOptions((prev) => ({
                          ...prev,
                          banglaFontSize: Number(e.target.value),
                        }))
                      }
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                  </div>
                )}

                {/* 3. English Font Slider */}
                {(options.showEnglishAlso || options.translationMode === "english") && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-sky-500" />
                        <span>ইংরেজি অনুবাদ ফন্ট</span>
                        <span className="text-[11px] font-mono text-muted-foreground">({options.englishFontSize || 14}px)</span>
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setOptions((prev) => ({
                              ...prev,
                              englishFontSize: Math.max(10, (prev.englishFontSize || 14) - 1),
                            }))
                          }
                          className="size-5 rounded border border-border flex items-center justify-center text-xs font-bold hover:bg-muted cursor-pointer"
                          title="ইংরেজি ফন্ট ছোট করুন"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOptions((prev) => ({
                              ...prev,
                              englishFontSize: Math.min(24, (prev.englishFontSize || 14) + 1),
                            }))
                          }
                          className="size-5 rounded border border-border flex items-center justify-center text-xs font-bold hover:bg-muted cursor-pointer"
                          title="ইংরেজি ফন্ট বড় করুন"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={24}
                      step={1}
                      value={options.englishFontSize || 14}
                      onChange={(e) =>
                        setOptions((prev) => ({
                          ...prev,
                          englishFontSize: Number(e.target.value),
                        }))
                      }
                      className="w-full h-1.5 bg-muted-foreground/20 rounded-lg appearance-none cursor-pointer accent-sky-500"
                    />
                  </div>
                )}
              </div>

              {/* Elements On/Off toggles */}
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">উপাদানসমূহ (অন / অফ)</Label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (options.showArabic && !options.showTranslation) {
                        toast.warning("কমপক্ষে আরবি অথবা অনুবাদ চালু রাখতে হবে");
                        return;
                      }
                      setOptions((prev) => ({ ...prev, showArabic: !prev.showArabic }));
                    }}
                    className={`py-1 px-1.5 text-[11px] font-medium rounded-lg border transition-all cursor-pointer ${
                      options.showArabic
                        ? "bg-[#d4af37]/20 border-[#d4af37]/60 text-foreground font-bold"
                        : "border-border text-muted-foreground hover:bg-muted/40"
                    }`}
                  >
                    আরবি আয়াত {options.showArabic ? "✓" : "✗"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (options.showTranslation && !options.showArabic) {
                        toast.warning("কমপক্ষে আরবি অথবা অনুবাদ চালু রাখতে হবে");
                        return;
                      }
                      setOptions((prev) => ({ ...prev, showTranslation: !prev.showTranslation }));
                    }}
                    className={`py-1 px-1.5 text-[11px] font-medium rounded-lg border transition-all cursor-pointer ${
                      options.showTranslation
                        ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-600 dark:text-emerald-400 font-bold"
                        : "border-border text-muted-foreground hover:bg-muted/40"
                    }`}
                  >
                    অনুবাদ {options.showTranslation ? "✓" : "✗"}
                  </button>
                  <button
                    type="button"
                    disabled={!options.showArabic}
                    onClick={() =>
                      setOptions((prev) => ({ ...prev, showBismillah: !prev.showBismillah }))
                    }
                    className={`py-1 px-1.5 text-[11px] font-medium rounded-lg border transition-all cursor-pointer ${
                      !options.showArabic
                        ? "opacity-40 cursor-not-allowed border-border text-muted-foreground"
                        : options.showBismillah
                        ? "bg-primary/20 border-primary/50 text-foreground font-bold"
                        : "border-border text-muted-foreground hover:bg-muted/40"
                    }`}
                  >
                    বিসমিল্লাহ {options.showBismillah && options.showArabic ? "✓" : "✗"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOptions((prev) => ({
                        ...prev,
                        showTransliteration: !prev.showTransliteration,
                      }))
                    }
                    className={`py-1 px-1.5 text-[11px] font-medium rounded-lg border transition-all cursor-pointer ${
                      options.showTransliteration
                        ? "bg-primary/20 border-primary/50 text-foreground font-bold"
                        : "border-border text-muted-foreground hover:bg-muted/40"
                    }`}
                  >
                    উচ্চারণ {options.showTransliteration ? "✓" : "✗"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action Export Buttons */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/10 to-transparent border border-[#d4af37]/40 shadow-xs flex flex-wrap items-center gap-2">
            <Button
              type="button"
              onClick={handleDownloadImage}
              disabled={isExporting || isLoadingAyahs || !activeAyah}
              className="flex-1 h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md cursor-pointer"
            >
              {isExporting ? (
                <>
                  <Loader2 className="size-4 mr-2 animate-spin" />
                  <span>তৈরি হচ্ছে...</span>
                </>
              ) : (
                <>
                  <Download className="size-4 mr-2" />
                  <span>ডাউনলোড (PNG)</span>
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopyImage}
              disabled={isExporting || isLoadingAyahs || !activeAyah}
              className="h-11 px-4 rounded-xl border-border bg-card cursor-pointer"
            >
              {copiedImage ? (
                <Check className="size-4 text-emerald-500" />
              ) : (
                <Copy className="size-4" />
              )}
              <span className="ml-1.5 text-xs font-semibold">কপি ছবি</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleShare}
              disabled={isExporting || isLoadingAyahs || !activeAyah}
              className="h-11 px-4 rounded-xl border-border bg-card cursor-pointer"
            >
              <Share2 className="size-4" />
              <span className="ml-1.5 text-xs font-semibold">শেয়ার</span>
            </Button>
          </div>

          {/* Friendly Pro Studio Callout */}
          {onSwitchToPro && (
            <div className="p-4 rounded-xl bg-muted/40 border border-border/80 text-xs text-muted-foreground flex items-center justify-between gap-3">
              <div>
                <span className="font-bold text-foreground block">
                  শব্দে-শব্দে ব্যাকরণ ও বিস্তারিত সেটিংস চান?
                </span>
                <span>প্রো ফটোকার্ডে শব্দের রুট, তিনটি অনুবাদ একসাথে ও বিস্তারিত টিক-মার্ক রয়েছে।</span>
              </div>
              <Button
                size="xs"
                variant="secondary"
                onClick={onSwitchToPro}
                className="shrink-0 font-bold cursor-pointer"
              >
                প্রো মোড →
              </Button>
            </div>
          )}
        </div>

        {/* === RIGHT COLUMN: LIVE PHOTO CARD PREVIEW (7 cols on lg) === */}
        <div className="lg:col-span-7 flex flex-col items-center justify-start p-3 sm:p-6 bg-muted/20 border border-border/60 rounded-3xl min-h-[560px]">
          {isLoadingAyahs ? (
            <div className="py-24 flex flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="size-8 animate-spin text-[#d4af37]" />
              <p className="text-sm font-medium">আয়াত লোড হচ্ছে...</p>
            </div>
          ) : activeAyah ? (
            <div className="w-full flex items-center justify-center py-2 overflow-x-auto">
              <AyahPhotoCardLite
                ref={cardRef}
                surahMeta={currentSurahMeta}
                ayah={activeAyah}
                options={options}
              />
            </div>
          ) : (
            <div className="py-24 text-center text-muted-foreground">
              <p className="text-sm">কোনো আয়াত পাওয়া যায়নি।</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

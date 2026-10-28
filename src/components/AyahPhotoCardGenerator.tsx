import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Sparkles,
  Download,
  Copy,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Shuffle,
  Eye,
  Sliders,
  Type,
  Palette,
  ExternalLink,
  Layers,
  Image as ImageIcon,
  Loader2,
  CheckSquare,
  Square,
  RectangleHorizontal,
  RectangleVertical,
} from "lucide-react";
import { toast } from "sonner";
import { toPng, toBlob } from "html-to-image";
import { ALL_SURAHS_DATABASE, type SurahMeta } from "@/lib/quranSearchEngine";
import { localNumber } from "@/lib/quran";
import { getSurahOffline } from "@/lib/offline";
import type { QuranAyah } from "@/routes/surah.$id";
import {
  AyahPhotoCard,
  type PhotocardOptions,
  type PhotocardTheme,
} from "./AyahPhotoCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AyahPhotoCardGeneratorProps {
  initialSurah?: number;
  initialAyah?: number;
  initialToAyah?: number;
  initialAyahsData?: QuranAyah[];
  onClose?: () => void;
  isDialogMode?: boolean;
  onSwitchToLite?: () => void;
}

// Popular Quick Reference Presets matching shobdequran screenshot
const POPULAR_PRESETS = [
  { label: "সূরা ফাতিহা ১:২", surah: 1, from: 2, to: 2 },
  { label: "রব্বানা আতিনা ২:২০১", surah: 2, from: 201, to: 201 },
  { label: "আয়াতুল কুরসি ২:২৫৫", surah: 2, from: 255, to: 255 },
  { label: "বাকারার শেষ আয়াত ২:২৮৬", surah: 2, from: 286, to: 286 },
  { label: "সূরা নিসা ৪:১৪২", surah: 4, from: 142, to: 142 },
  { label: "কষ্টের সাথে স্বস্তি ৯৪:৬", surah: 94, from: 6, to: 6 },
  { label: "সূরা বালাদ ৯০:১-৪", surah: 90, from: 1, to: 4 },
  { label: "সূরা নাসর ১১০:১-৩", surah: 110, from: 1, to: 3 },
  { label: "সূরা ইখলাস ১১২:১-৪", surah: 112, from: 1, to: 4 },
  { label: "পূর্ণ সূরা আসর ১০৩:১-৩", surah: 103, from: 1, to: 3 },
];

export function AyahPhotoCardGenerator({
  initialSurah = 4,
  initialAyah = 142,
  initialToAyah,
  initialAyahsData,
  onClose,
  isDialogMode = false,
  onSwitchToLite,
}: AyahPhotoCardGeneratorProps) {
  // 1. Surah and Ayah Selection State
  const [selectedSurahId, setSelectedSurahId] = useState<number>(initialSurah);
  const [fromAyah, setFromAyah] = useState<number>(initialAyah);
  const [toAyah, setToAyah] = useState<number>(initialToAyah || initialAyah);
  const [referenceInput, setReferenceInput] = useState<string>(
    `${initialSurah}:${initialAyah}${initialToAyah && initialToAyah !== initialAyah ? `-${initialToAyah}` : ""}`
  );

  // Sync state if props change (e.g. navigation via URL query params)
  useEffect(() => {
    if (initialSurah) setSelectedSurahId(initialSurah);
    if (initialAyah) setFromAyah(initialAyah);
    if (initialToAyah) setToAyah(initialToAyah);
    else if (initialAyah) setToAyah(initialAyah);
    if (initialSurah && initialAyah) {
      setReferenceInput(
        `${initialSurah}:${initialAyah}${initialToAyah && initialToAyah !== initialAyah ? `-${initialToAyah}` : ""}`
      );
    }
  }, [initialSurah, initialAyah, initialToAyah]);

  // 2. Surah Data State
  const [surahAyahs, setSurahAyahs] = useState<QuranAyah[]>(initialAyahsData || []);
  const [isLoadingAyahs, setIsLoadingAyahs] = useState<boolean>(false);

  // 3. Export Status State
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [copiedImage, setCopiedImage] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // 4. Customization Options with Checkmarks (টিক মার্ক)
  const [options, setOptions] = useState<PhotocardOptions>({
    theme: "emerald",
    layout: "wide", // Default is wide / পাশাপাশি চওড়া
    wordByWordMode: "conventional",
    fontSize: "md",
    arabicFontSize: 28,
    banglaFontSize: 16,
    englishFontSize: 14,
    showBismillah: true,
    showArabicSurahBadge: true,
    showSurahTitle: true,
    showFullArabic: false,
    showWbw: true,
    showWbwBn: true,
    showWbwEn: true,
    showWbwIndex: true,
    showTransliteration: false,
    showConventionalBn: true,
    showModernBn: false,
    showScientificBn: false,
    showScientificEn: false,
    showEnglishSahih: false,
    showThemeMeta: false,
    showWatermark: true,
    showSignature: true,
    signatureText: "কুরআন অন্বেষা — quraan.bd",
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

        // 3. Fetch Cloudflare D1 Edge translations & word-by-word overrides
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
                  if (row.words && Array.isArray(a.words)) {
                    for (const w of a.words) {
                      const wPos = w.position ?? w.word ?? w.id;
                      const d1Word = row.words[wPos];
                      if (d1Word) {
                        if (d1Word.scientific_bn) (w as any).scientific_bn = d1Word.scientific_bn;
                        if (d1Word.modern_bn) (w as any).modern_bn = d1Word.modern_bn;
                        if (d1Word.conventional_bn) {
                          (w as any).conventional_bn = d1Word.conventional_bn;
                          (w as any).translation_bn = d1Word.conventional_bn;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        } catch (d1Err) {
          console.warn("Photocard D1 sync notice:", d1Err);
        }

        if (!isCancelled && ayahsList.length > 0) {
          setSurahAyahs(ayahsList);
        }
      } catch (err) {
        console.warn("Photocard ayah load warning:", err);
      } finally {
        if (!isCancelled) setIsLoadingAyahs(false);
      }
    }

    loadSurah();

    return () => {
      isCancelled = true;
    };
  }, [selectedSurahId, currentSurahMeta.total_verses, initialAyahsData]);

  // Clamp Ayah range safely
  useEffect(() => {
    const max = currentSurahMeta.total_verses || 7;
    if (fromAyah > max) setFromAyah(1);
    if (toAyah > max) setToAyah(1);
    if (toAyah < fromAyah) setToAyah(fromAyah);
  }, [selectedSurahId, currentSurahMeta.total_verses, fromAyah, toAyah]);

  // Filter selected ayahs
  const selectedAyahs = useMemo(() => {
    if (!surahAyahs || surahAyahs.length === 0) return [];
    return surahAyahs.filter((a) => {
      const num = Number(a.ayah ?? (a as any).verse_number ?? (a as any).id);
      return num >= fromAyah && num <= toAyah;
    });
  }, [surahAyahs, fromAyah, toAyah]);

  // Pre-computed options for Ayah comboboxes
  const fromAyahOptions = useMemo(() => {
    const total = currentSurahMeta.total_verses || 7;
    return Array.from({ length: total }, (_, i) => {
      const a = i + 1;
      return {
        value: a,
        label: `${localNumber(a, "bn")} (${a})`,
      };
    });
  }, [currentSurahMeta.total_verses]);

  const toAyahOptions = useMemo(() => {
    const total = currentSurahMeta.total_verses || 7;
    const count = Math.min(7, total - fromAyah + 1);
    return Array.from({ length: Math.max(1, count) }, (_, i) => {
      const a = fromAyah + i;
      const span = a - fromAyah + 1;
      return {
        value: a,
        label: `${localNumber(a, "bn")} (${a})`,
        secondary: span === 1 ? "১টি আয়াত" : `${localNumber(span, "bn")}টি আয়াত`,
      };
    });
  }, [currentSurahMeta.total_verses, fromAyah]);

  // Parse Reference input (e.g. "4:142" or "4:142-144" or "৪:১৪২")
  const handleParseReference = (text: string) => {
    setReferenceInput(text);
    // Convert Bengali numerals to English numerals
    const normalized = text
      .replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))
      .trim();

    // Match formats: "4:142", "4:142-144", "4 142", "4,142"
    const match = normalized.match(/^(\d+)[-:\s,]+(\d+)(?:[-:\s]+(\d+))?$/);
    if (match) {
      const sId = parseInt(match[1], 10);
      const aFrom = parseInt(match[2], 10);
      const aTo = match[3] ? parseInt(match[3], 10) : aFrom;

      if (sId >= 1 && sId <= 114) {
        const meta = ALL_SURAHS_DATABASE.find((s) => s.id === sId);
        const max = meta?.total_verses || 286;
        setSelectedSurahId(sId);
        const validFrom = Math.max(1, Math.min(aFrom, max));
        const validTo = Math.max(validFrom, Math.min(aTo, max));
        setFromAyah(validFrom);
        setToAyah(validTo);
        toast.success(`সুরা ${meta?.name_bn} আয়াত ${validFrom}${validTo !== validFrom ? `–${validTo}` : ""} লোড হয়েছে`);
      }
    }
  };

  // Preset Selection
  const applyPreset = (preset: typeof POPULAR_PRESETS[0]) => {
    setSelectedSurahId(preset.surah);
    setFromAyah(preset.from);
    setToAyah(preset.to);
    setReferenceInput(
      `${preset.surah}:${preset.from}${preset.to !== preset.from ? `-${preset.to}` : ""}`
    );
  };

  // Previous / Next / Random navigation
  const handlePrev = () => {
    if (fromAyah > 1) {
      const next = fromAyah - 1;
      setFromAyah(next);
      setToAyah(next);
      setReferenceInput(`${selectedSurahId}:${next}`);
    } else if (selectedSurahId > 1) {
      const prevSurah = selectedSurahId - 1;
      const meta = ALL_SURAHS_DATABASE.find((s) => s.id === prevSurah);
      setSelectedSurahId(prevSurah);
      setFromAyah(meta?.total_verses || 1);
      setToAyah(meta?.total_verses || 1);
      setReferenceInput(`${prevSurah}:${meta?.total_verses || 1}`);
    }
  };

  const handleNext = () => {
    if (toAyah < (currentSurahMeta.total_verses || 7)) {
      const next = toAyah + 1;
      setFromAyah(next);
      setToAyah(next);
      setReferenceInput(`${selectedSurahId}:${next}`);
    } else if (selectedSurahId < 114) {
      const nextSurah = selectedSurahId + 1;
      setSelectedSurahId(nextSurah);
      setFromAyah(1);
      setToAyah(1);
      setReferenceInput(`${nextSurah}:1`);
    }
  };

  const handleRandom = () => {
    const randomSurah = Math.floor(Math.random() * 114) + 1;
    const meta = ALL_SURAHS_DATABASE.find((s) => s.id === randomSurah);
    const maxAyah = meta?.total_verses || 1;
    const randomAyah = Math.floor(Math.random() * maxAyah) + 1;

    setSelectedSurahId(randomSurah);
    setFromAyah(randomAyah);
    setToAyah(randomAyah);
    setReferenceInput(`${randomSurah}:${randomAyah}`);
    toast.info(`যেকোনো আয়াত: সুরা ${meta?.name_bn} (${randomSurah}:${randomAyah})`);
  };

  // Toggle option helper
  const toggleOption = (key: keyof PhotocardOptions) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // --- IMAGE EXPORT HANDLERS ---

  // 1. Download High-Res PNG
  const handleDownloadImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    const toastId = toast.loading("হাই-রেজোলিউশন ফটোকার্ড তৈরি হচ্ছে...");

    try {
      // 2x Retina pixel ratio for ultra-sharp poster printing
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "transparent",
      });

      const link = document.createElement("a");
      const filename = `quran-photocard-${currentSurahMeta.name_en.toLowerCase().replace(/\s+/g, "-")}-${selectedSurahId}-${fromAyah}${toAyah !== fromAyah ? `-${toAyah}` : ""}.png`;
      link.download = filename;
      link.href = dataUrl;
      link.click();

      toast.success("ফটোকার্ড সফলভাবে ডাউনলোড হয়েছে!", { id: toastId });
    } catch (err: any) {
      console.error("Export error:", err);
      toast.error("ফটোকার্ড রেন্ডার করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।", { id: toastId });
    } finally {
      setIsExporting(false);
    }
  };

  // 2. Direct Clipboard Copy (Copy Image)
  const handleCopyImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    const toastId = toast.loading("ছবি ক্লিপবোর্ডে কপি হচ্ছে...");

    try {
      const blob = await toBlob(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
      });

      if (!blob) throw new Error("Could not generate image blob");

      if (navigator.clipboard && (window as any).ClipboardItem) {
        await navigator.clipboard.write([
          new (window as any).ClipboardItem({
            "image/png": blob,
          }),
        ]);
        setCopiedImage(true);
        toast.success("ছবি ক্লিপবোর্ডে কপি হয়েছে! সরাসরি পেস্ট করুন।", { id: toastId });
        setTimeout(() => setCopiedImage(false), 2500);
      } else {
        // Fallback: download
        handleDownloadImage();
      }
    } catch (err: any) {
      console.warn("Clipboard error, falling back to download:", err);
      handleDownloadImage();
    } finally {
      setIsExporting(false);
    }
  };

  // 3. Web Share API
  const handleShareCard = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    const toastId = toast.loading("শেয়ার উইন্ডো প্রস্তুত হচ্ছে...");

    try {
      const blob = await toBlob(cardRef.current, { pixelRatio: 2 });
      if (!blob) throw new Error("Could not generate image blob");

      const file = new File(
        [blob],
        `quran-${selectedSurahId}-${fromAyah}.png`,
        { type: "image/png" }
      );

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `সুরা ${currentSurahMeta.name_bn} (আয়াত ${fromAyah}${toAyah !== fromAyah ? `–${toAyah}` : ""}) ফটোকার্ড`,
          text: `পবিত্র কুরআনের আয়াত ফটোকার্ড — কুরআন অন্বেষা (quraan.bd)`,
          files: [file],
        });
        toast.success("সফলভাবে শেয়ার হয়েছে!", { id: toastId });
      } else {
        // Fallback: copy image
        handleCopyImage();
      }
    } catch (err: any) {
      if (err.name !== "AbortError") {
        toast.error("শেয়ার করা সম্ভব হয়নি। ছবি ডাউনলোড করুন।", { id: toastId });
      } else {
        toast.dismiss(toastId);
      }
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground py-6 px-3 sm:px-6 lg:px-8">
      {/* Top Header & Page Title */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/70 pb-5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Sparkles className="size-3.5" />
              <span>প্রো স্টুডিও • শব্দে শব্দে ও বিস্তারিত বিশ্লেষণ</span>
            </div>
            {onSwitchToLite && (
              <Button
                variant="ghost"
                size="xs"
                onClick={onSwitchToLite}
                className="text-xs text-[#b88e58] hover:text-[#c99f66] flex items-center gap-1 font-bold cursor-pointer"
              >
                <span>⚡ সহজ ফটোকার্ডে যান (Lite)</span>
                <ChevronRight className="size-3" />
              </Button>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
            <span>প্রো ফটোকার্ড জেনারেটর (Pro Studio)</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            যেকোনো আয়াত নির্বাচন করুন এবং শব্দে-শব্দে অর্থ, আধুনিক ও বিজ্ঞানভিত্তিক অনুবাদসহ পূর্ণ কাস্টমাইজেশন করুন।
          </p>
        </div>

        {/* Global Action Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyImage}
            disabled={isExporting || isLoadingAyahs || selectedAyahs.length === 0}
            className="h-9 px-3.5 text-xs font-medium cursor-pointer"
          >
            {copiedImage ? (
              <>
                <Check className="size-4 mr-1.5 text-emerald-500" />
                <span>কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Copy className="size-4 mr-1.5" />
                <span>ছবি কপি</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleShareCard}
            disabled={isExporting || isLoadingAyahs || selectedAyahs.length === 0}
            className="h-9 px-3.5 text-xs font-medium cursor-pointer"
          >
            <Share2 className="size-4 mr-1.5" />
            <span>শেয়ার</span>
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={handleDownloadImage}
            disabled={isExporting || isLoadingAyahs || selectedAyahs.length === 0}
            className="h-9 px-4 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md cursor-pointer"
          >
            {isExporting ? (
              <>
                <Loader2 className="size-4 mr-1.5 animate-spin" />
                <span>তৈরি হচ্ছে...</span>
              </>
            ) : (
              <>
                <Download className="size-4 mr-1.5" />
                <span>ছবি ডাউনলোড (HD)</span>
              </>
            )}
          </Button>

          {onClose && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-9 px-3 text-xs"
            >
              বন্ধ করুন
            </Button>
          )}
        </div>
      </div>

      {/* Main Grid: Controls on Left, Live Preview on Right */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* ============================================================== */}
        {/* LEFT COLUMN: CONTROLS & CHECKBOXES (LG: 5, XL: 4 COLUMNS)      */}
        {/* ============================================================== */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-5">
          {/* [SELECTION BOX] আয়াত খুঁজুন ও রেফারেন্স নির্বাচন */}
          <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border/60">
              <div className="flex items-center gap-2">
                <Sliders className="size-4 text-primary" />
                <h3 className="text-sm font-bold text-foreground">আয়াত রেফারেন্স ও নির্বাচন</h3>
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                {currentSurahMeta.name_bn} ({selectedSurahId}:{fromAyah}{toAyah !== fromAyah ? `-${toAyah}` : ""})
              </span>
            </div>

            {/* Quick reference text input */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                আয়াত রেফারেন্স (যেমন: 4:142 বা ৪:১৪২)
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  value={referenceInput}
                  onChange={(e) => setReferenceInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleParseReference(referenceInput);
                  }}
                  placeholder="যেমন: 4:142"
                  className="h-10 text-sm font-medium bg-background"
                />
                <Button
                  type="button"
                  onClick={() => handleParseReference(referenceInput)}
                  className="h-10 px-4 text-xs font-semibold shrink-0 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  তৈরি করুন
                </Button>
              </div>
            </div>

            {/* Surah, Ayah, To Ayah Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
              {/* Surah dropdown */}
              <div className="sm:col-span-6 space-y-1">
                <Label className="text-[11px] font-medium text-muted-foreground">সূরা</Label>
                <select
                  value={selectedSurahId}
                  onChange={(e) => {
                    const id = Number(e.target.value);
                    setSelectedSurahId(id);
                    setFromAyah(1);
                    setToAyah(1);
                    setReferenceInput(`${id}:1`);
                  }}
                  className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-medium text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
                >
                  {ALL_SURAHS_DATABASE.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id}. {s.name_bn} ({s.name_en})
                    </option>
                  ))}
                </select>
              </div>

              {/* From Ayah (Typeable & Selectable Combobox) */}
              <div className="sm:col-span-3">
                <AyahCombobox
                  label="আয়াত (শুরু)"
                  value={fromAyah}
                  min={1}
                  max={currentSurahMeta.total_verses || 7}
                  placeholder="যেমন: ৩৪"
                  onChange={(newFrom) => {
                    const wasSingleAyah = toAyah === fromAyah;
                    setFromAyah(newFrom);
                    let newTo = toAyah;
                    if (wasSingleAyah || newFrom > toAyah) {
                      newTo = newFrom;
                      setToAyah(newFrom);
                    } else if (toAyah > newFrom + 6) {
                      newTo = newFrom + 6;
                      setToAyah(newTo);
                    }
                    setReferenceInput(
                      newTo !== newFrom
                        ? `${selectedSurahId}:${newFrom}-${newTo}`
                        : `${selectedSurahId}:${newFrom}`
                    );
                  }}
                  options={fromAyahOptions}
                />
              </div>

              {/* To Ayah (Typeable & Selectable Combobox) */}
              <div className="sm:col-span-3">
                <AyahCombobox
                  label="পর্যন্ত (শেষ)"
                  value={toAyah}
                  min={fromAyah}
                  max={Math.min(currentSurahMeta.total_verses || 7, fromAyah + 6)}
                  placeholder="যেমন: ৩৪"
                  onChange={(newTo) => {
                    const clampedTo = Math.max(
                      fromAyah,
                      Math.min(newTo, currentSurahMeta.total_verses || 7)
                    );
                    setToAyah(clampedTo);
                    setReferenceInput(
                      clampedTo !== fromAyah
                        ? `${selectedSurahId}:${fromAyah}-${clampedTo}`
                        : `${selectedSurahId}:${fromAyah}`
                    );
                  }}
                  options={toAyahOptions}
                />
              </div>
            </div>

            {/* Quick Navigation: Prev, Random, Next */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePrev}
                className="h-8 px-3 text-xs cursor-pointer flex-1"
              >
                <ChevronLeft className="size-3.5 mr-1" />
                <span>আগের</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRandom}
                className="h-8 px-3 text-xs cursor-pointer flex-1"
              >
                <Shuffle className="size-3.5 mr-1 text-amber-500" />
                <span>যেকোনো আয়াত</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleNext}
                className="h-8 px-3 text-xs cursor-pointer flex-1"
              >
                <span>পরের</span>
                <ChevronRight className="size-3.5 ml-1" />
              </Button>
            </div>

            {/* Popular Presets Chips */}
            <div className="space-y-1.5 pt-2">
              <Label className="text-[11px] font-medium text-muted-foreground">জনপ্রিয় রেফারেন্সসমূহ:</Label>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_PRESETS.map((p) => {
                  const isActive =
                    selectedSurahId === p.surah && fromAyah === p.from && toAyah === p.to;
                  return (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => applyPreset(p)}
                      className={`text-[11px] px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                        isActive
                          ? "bg-emerald-600 text-white border-emerald-600 font-semibold shadow-2xs"
                          : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border-border/60"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* [CUSTOMIZATION OPTIONS] ফটোকার্ডে কি কি থাকবে (টিক মার্ক) */}
          <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border/60">
              <div className="flex items-center gap-2">
                <CheckSquare className="size-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm font-bold text-foreground">ফটোকার্ডে কি কি থাকবে (টিক মার্ক)</h3>
              </div>
              <span className="text-[10px] text-muted-foreground">ক্লিক করে সক্রিয়/নিষ্ক্রিয় করুন</span>
            </div>

            {/* SECTION 1: HEADER & BISMILLAH */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                ১. হেডার ও শিরোনাম
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showBismillah}
                    onChange={() => toggleOption("showBismillah")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>বিসমিল্লাহ শরীফ</span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showArabicSurahBadge}
                    onChange={() => toggleOption("showArabicSurahBadge")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>সুরার আরবি ক্যালিগ্রাফি ব্যাজ</span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={options.showSurahTitle}
                    onChange={() => toggleOption("showSurahTitle")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>সুরা ও আয়াত রেফারেন্স শিরোনাম (বাংলা ও ইংরেজি)</span>
                </label>
              </div>
            </div>

            {/* SECTION 2: ARABIC & WORD BY WORD */}
            <div className="space-y-2 pt-2 border-t border-border/50">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                  ২. আরবি ও শব্দে শব্দে গ্রিড
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const allArabicOff = !options.showWbw && !options.showFullArabic;
                    if (allArabicOff) {
                      setOptions((prev) => ({ ...prev, showFullArabic: true, showWbw: true }));
                      toast.success("আরবি আয়াত ও গ্রিড প্রদর্শন চালু করা হয়েছে");
                    } else {
                      setOptions((prev) => ({ ...prev, showFullArabic: false, showWbw: false }));
                      toast.success("আরবি আয়াত ও গ্রিড প্রদর্শন বন্ধ করা হয়েছে");
                    }
                  }}
                  className={`text-[10px] px-2 py-0.5 rounded border font-semibold cursor-pointer transition-colors ${
                    options.showWbw || options.showFullArabic
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-400"
                      : "bg-muted border-border text-muted-foreground"
                  }`}
                  title="আরবি টেক্সট ও শব্দে-শব্দে বক্স দ্রুত চালু বা বন্ধ করুন"
                >
                  আরবি: {options.showWbw || options.showFullArabic ? "চালু" : "বন্ধ"}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showWbw}
                    onChange={() => toggleOption("showWbw")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    শব্দে শব্দে বক্স (Word by Word)
                  </span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showFullArabic}
                    onChange={() => toggleOption("showFullArabic")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>পুরো আরবি আয়াত টেক্সট</span>
                </label>

                {options.showWbw && (
                  <div className="space-y-1 sm:col-span-2 pt-1 pb-1">
                    <div className="flex items-center justify-between">
                      <Label className="text-[11px] font-semibold text-foreground">শব্দার্থের ধরণ (Word-by-Word Mode)</Label>
                      <span className="text-[10px] text-muted-foreground font-medium">
                        {options.wordByWordMode === "scientific"
                          ? "⚛️ বিজ্ঞানভিত্তিক"
                          : options.wordByWordMode === "modern"
                          ? "🔍 কুরআন অন্বেষা"
                          : "📜 প্রচলিত"}
                      </span>
                    </div>
                    <select
                      value={options.wordByWordMode || "conventional"}
                      onChange={(e) => setOptions({ ...options, wordByWordMode: e.target.value as any })}
                      className="h-8.5 w-full rounded-xl border border-input bg-background px-3 text-xs font-semibold text-foreground cursor-pointer shadow-2xs focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      <option value="conventional">📜 প্রচলিত আক্ষরিক শব্দার্থ (Conventional / Classical)</option>
                      <option value="modern">🔍 কুরআন অন্বেষা আধুনিক অর্থ (Qur'an Explorer Modern)</option>
                      <option value="scientific">⚛️ বিজ্ঞানভিত্তিক শব্দার্থ (Scientific / Cosmic Context)</option>
                    </select>
                  </div>
                )}

                {options.showWbw && (
                  <>
                    <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium pl-6">
                      <input
                        type="checkbox"
                        checked={options.showWbwBn}
                        onChange={() => toggleOption("showWbwBn")}
                        className="size-4 rounded accent-emerald-600 cursor-pointer"
                      />
                      <span>শব্দে শব্দে বাংলা অর্থ</span>
                    </label>

                    <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium pl-6">
                      <input
                        type="checkbox"
                        checked={options.showWbwEn}
                        onChange={() => toggleOption("showWbwEn")}
                        className="size-4 rounded accent-emerald-600 cursor-pointer"
                      />
                      <span>শব্দে শব্দে ইংরেজি অর্থ</span>
                    </label>

                    <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium pl-6 sm:col-span-2">
                      <input
                        type="checkbox"
                        checked={options.showWbwIndex}
                        onChange={() => toggleOption("showWbwIndex")}
                        className="size-4 rounded accent-emerald-600 cursor-pointer"
                      />
                      <span>শব্দের ক্রমিক নম্বর (Word Sequence Index)</span>
                    </label>
                  </>
                )}
              </div>
            </div>

            {/* SECTION 3: TRANSLATIONS (অনুবাদসমূহ) */}
            <div className="space-y-2 pt-2 border-t border-border/50">
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                ৩. অনুবাদসমূহ
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showConventionalBn}
                    onChange={() => toggleOption("showConventionalBn")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>প্রচলিত ও তাফসীর ইবনে কাসীর অনুবাদ</span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showModernBn}
                    onChange={() => toggleOption("showModernBn")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>কুরআন অন্বেষা আধুনিক অনুবাদ</span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-teal-500/40 bg-teal-500/5 hover:bg-teal-500/10 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showScientificBn}
                    onChange={() => toggleOption("showScientificBn")}
                    className="size-4 rounded accent-teal-600 cursor-pointer"
                  />
                  <span className="font-semibold text-teal-700 dark:text-teal-300">
                    ⚛️ বিজ্ঞানভিত্তিক অনুবাদ (বাংলা)
                  </span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-teal-500/40 bg-teal-500/5 hover:bg-teal-500/10 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showScientificEn}
                    onChange={() => toggleOption("showScientificEn")}
                    className="size-4 rounded accent-teal-600 cursor-pointer"
                  />
                  <span className="font-semibold text-teal-700 dark:text-teal-300">
                    🔬 Scientific Translation (English)
                  </span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showTransliteration}
                    onChange={() => toggleOption("showTransliteration")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>উচ্চারণ (Transliteration)</span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showEnglishSahih}
                    onChange={() => toggleOption("showEnglishSahih")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>English (Sahih International)</span>
                </label>

                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={options.showThemeMeta}
                    onChange={() => toggleOption("showThemeMeta")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>আয়াতের বিষয়বস্তু / তাদাব্বুর থিম</span>
                </label>
              </div>
            </div>

            {/* SECTION 4: FOOTER, WATERMARK & CUSTOM SIGNATURE */}
            <div className="space-y-3 pt-2 border-t border-border/50">
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                ৪. ফুটার ও কাস্টম সিগনেচার
              </span>
              <div className="space-y-2.5">
                <label className="flex items-center gap-2.5 p-2 rounded-xl border border-border/50 hover:bg-muted/40 cursor-pointer select-none text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={options.showWatermark}
                    onChange={() => toggleOption("showWatermark")}
                    className="size-4 rounded accent-emerald-600 cursor-pointer"
                  />
                  <span>রেফারেন্স ও উৎস ক্রেডিট (quraan.bd)</span>
                </label>

                <div className="rounded-xl border border-border/60 p-2.5 space-y-2">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={options.showSignature}
                      onChange={() => toggleOption("showSignature")}
                      className="size-4 rounded accent-emerald-600 cursor-pointer"
                    />
                    <span>কাস্টম সিগনেচার / লেখকের নাম যুক্ত করুন</span>
                  </label>
                  {options.showSignature && (
                    <Input
                      value={options.signatureText}
                      onChange={(e) =>
                        setOptions({ ...options, signatureText: e.target.value })
                      }
                      placeholder="যেমন: Mohammad Ahshan Habib"
                      className="h-8 text-xs bg-background"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* [APPEARANCE CONTROLS] লেআউট, থিম ও ফন্ট সাইজ */}
          <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-border/60">
              <Palette className="size-4 text-primary" />
              <h3 className="text-sm font-bold text-foreground">কার্ডের ভিজ্যুয়াল লেআউট, থিম ও ফন্ট</h3>
            </div>

            {/* Layout / Orientation Selector (মাপ ও ওরিয়েন্টেশন) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold text-foreground">কার্ডের লেআউট ও সাইজ</Label>
                <span className="text-[10px] text-muted-foreground font-medium">
                  {options.layout === "wide"
                    ? "↔️ পাশাপাশি চওড়া (ডিফল্ট)"
                    : options.layout === "portrait"
                    ? "📱 লম্বা (স্টোরি)"
                    : "⏹️ বর্গাকার (পোস্ট)"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {/* 1. Wide / Landscape */}
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, layout: "wide" })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    options.layout === "wide" || !options.layout
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold ring-2 ring-emerald-500/25"
                      : "border-border/60 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <RectangleHorizontal className="size-5 mb-1 text-current" />
                  <span className="text-xs font-bold">চওড়া</span>
                  <span className="text-[9px] opacity-75">ল্যান্ডস্কেপ (কম লম্বা)</span>
                </button>

                {/* 2. Portrait */}
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, layout: "portrait" })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    options.layout === "portrait"
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold ring-2 ring-emerald-500/25"
                      : "border-border/60 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <RectangleVertical className="size-5 mb-1 text-current" />
                  <span className="text-xs font-bold">লম্বা</span>
                  <span className="text-[9px] opacity-75">পোর্ট্রেট (স্টোরি)</span>
                </button>

                {/* 3. Square */}
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, layout: "square" })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    options.layout === "square"
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold ring-2 ring-emerald-500/25"
                      : "border-border/60 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Square className="size-5 mb-1 text-current" />
                  <span className="text-xs font-bold">বর্গাকার</span>
                  <span className="text-[9px] opacity-75">১:১ সোশ্যাল পোস্ট</span>
                </button>
              </div>
            </div>

            {/* Theme Picker */}
            <div className="space-y-2 pt-1 border-t border-border/40">
              <Label className="text-xs font-medium text-muted-foreground">কালার থিম</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {/* 1. Emerald */}
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, theme: "emerald" })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    options.theme === "emerald"
                      ? "border-emerald-500 bg-emerald-950/20 ring-2 ring-emerald-500/30"
                      : "border-border/60 hover:border-emerald-500/40"
                  }`}
                >
                  <div className="size-6 rounded-full bg-gradient-to-br from-[#0d382c] to-[#031b14] border border-[#d4af37] shadow-xs mb-1" />
                  <span className="text-[11px] font-semibold text-foreground">রয়াল এমারেল্ড</span>
                  <span className="text-[9px] text-muted-foreground">গোল্ডেন বর্ডার</span>
                </button>

                {/* 2. Midnight */}
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, theme: "midnight" })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    options.theme === "midnight"
                      ? "border-blue-500 bg-blue-950/20 ring-2 ring-blue-500/30"
                      : "border-border/60 hover:border-blue-500/40"
                  }`}
                >
                  <div className="size-6 rounded-full bg-gradient-to-br from-[#0f223d] to-[#040c17] border border-[#93c5fd] shadow-xs mb-1" />
                  <span className="text-[11px] font-semibold text-foreground">মিডনাইট ব্লু</span>
                  <span className="text-[9px] text-muted-foreground">সিলভার বর্ডার</span>
                </button>

                {/* 3. Parchment */}
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, theme: "parchment" })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    options.theme === "parchment"
                      ? "border-amber-600 bg-amber-500/10 ring-2 ring-amber-600/30"
                      : "border-border/60 hover:border-amber-600/40"
                  }`}
                >
                  <div className="size-6 rounded-full bg-gradient-to-br from-[#fbf8f0] to-[#ebe0cd] border border-[#966f33] shadow-xs mb-1" />
                  <span className="text-[11px] font-semibold text-foreground">পার্চমেন্ট</span>
                  <span className="text-[9px] text-muted-foreground">ব্রোঞ্জ বর্ডার</span>
                </button>

                {/* 4. Obsidian */}
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, theme: "obsidian" })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    options.theme === "obsidian"
                      ? "border-amber-500 bg-zinc-900/40 ring-2 ring-amber-500/30"
                      : "border-border/60 hover:border-amber-500/40"
                  }`}
                >
                  <div className="size-6 rounded-full bg-gradient-to-br from-[#18181b] to-[#050507] border border-[#f59e0b] shadow-xs mb-1" />
                  <span className="text-[11px] font-semibold text-foreground">অবসিডিয়ান</span>
                  <span className="text-[9px] text-muted-foreground">ডার্ক অ্যাম্বার</span>
                </button>
              </div>
            </div>

            {/* Font size control */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                  <Type className="size-3.5 text-primary" />
                  <span>ফন্ট সাইজ স্কেল</span>
                </Label>
                <div className="flex items-center gap-1">
                  {(["sm", "md", "lg"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        const sizes = {
                          sm: { arabic: 22, bangla: 14, english: 12 },
                          md: { arabic: 28, bangla: 16, english: 14 },
                          lg: { arabic: 36, bangla: 19, english: 16 },
                        }[sz];
                        setOptions({
                          ...options,
                          fontSize: sz,
                          arabicFontSize: sizes.arabic,
                          banglaFontSize: sizes.bangla,
                          englishFontSize: sizes.english,
                        });
                        toast.success(`ফন্ট সাইজ ${sz === "sm" ? "ছোট" : sz === "md" ? "সাধারণ" : "বড়"} সেট করা হয়েছে`);
                      }}
                      className={`px-2 py-1 rounded-md border text-[11px] font-semibold cursor-pointer transition-all ${
                        options.fontSize === sz
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-muted/40 hover:bg-muted text-foreground border-border/60"
                      }`}
                    >
                      {sz === "sm" ? "ছোট" : sz === "md" ? "সাধারণ" : "বড়"}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3 Independent Font Sliders for Arabic, Bengali, English */}
              <div className="space-y-2.5 p-3 rounded-xl bg-muted/30 border border-border/70">
                {/* 1. Arabic Font Slider */}
                {(options.showFullArabic || options.showWbw) && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-[#d4af37]" />
                        <span>আরবি ফন্ট সাইজ</span>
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
                {(options.showConventionalBn || options.showModernBn || options.showScientificBn || options.showWbwBn) && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-emerald-500" />
                        <span>বাংলা অনুবাদ ফন্ট সাইজ</span>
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
                {(options.showEnglishSahih || options.showScientificEn || options.showWbwEn) && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-sky-500" />
                        <span>ইংরেজি অনুবাদ ফন্ট সাইজ</span>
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
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: LIVE PHOTO CARD PREVIEW (LG: 7, XL: 8 COLUMNS)    */}
        {/* ============================================================== */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col items-center space-y-4 lg:sticky lg:top-20">
          <div className="w-full flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <Eye className="size-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-bold text-foreground">লাইভ ফটোকার্ড প্রিভিউ</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/25">
                {options.layout === "wide" || !options.layout
                  ? "↔️ চওড়া (ল্যান্ডস্কেপ)"
                  : options.layout === "portrait"
                  ? "📱 লম্বা (স্টোরি)"
                  : "⏹️ বর্গাকার (পোস্ট)"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-muted-foreground">HD 2X ক্রিস্প এক্সপোর্ট</span>
            </div>
          </div>

          {/* Card Viewport Container */}
          <div className="w-full overflow-x-auto p-2 sm:p-5 md:p-6 rounded-3xl bg-muted/20 border border-border/70 flex items-center justify-center min-h-[500px]">
            {isLoadingAyahs ? (
              <div className="flex flex-col items-center justify-center p-12 text-center space-y-3">
                <Loader2 className="size-8 text-primary animate-spin" />
                <p className="text-xs text-muted-foreground">আয়াতের তথ্য ও শব্দকোষ লোড হচ্ছে...</p>
              </div>
            ) : selectedAyahs.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 text-center space-y-2">
                <ImageIcon className="size-10 text-muted-foreground/50" />
                <p className="text-sm font-semibold text-foreground">কোনো আয়াত নির্বাচন করা হয়নি</p>
                <p className="text-xs text-muted-foreground">বামপাশের প্যানেল থেকে সূরা ও আয়াত নির্বাচন করুন।</p>
              </div>
            ) : (
              <AyahPhotoCard
                ref={cardRef}
                surahMeta={currentSurahMeta}
                ayahs={selectedAyahs}
                options={options}
              />
            )}
          </div>

          {/* Quick Action Buttons Under Card Preview */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            {isDialogMode ? (
              <button
                type="button"
                onClick={() => {
                  onClose?.();
                  if (typeof window !== "undefined") {
                    window.location.href = `/surah/${selectedSurahId}?ayah=${fromAyah}`;
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-medium cursor-pointer"
              >
                <ExternalLink className="size-3.5" />
                <span>সুরা রিডারে এই আয়াতটি পড়ুন</span>
              </button>
            ) : (
              <a
                href={`/surah/${selectedSurahId}?ayah=${fromAyah}`}
                className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-medium"
              >
                <ExternalLink className="size-3.5" />
                <span>সুরা রিডারে এই আয়াতটি পড়ুন</span>
              </a>
            )}

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyImage}
                disabled={isExporting || isLoadingAyahs || selectedAyahs.length === 0}
                className="h-8 px-3 text-xs cursor-pointer"
              >
                {copiedImage ? <Check className="size-3.5 mr-1 text-emerald-500" /> : <Copy className="size-3.5 mr-1" />}
                <span>ছবি কপি</span>
              </Button>

              <Button
                type="button"
                size="sm"
                onClick={handleDownloadImage}
                disabled={isExporting || isLoadingAyahs || selectedAyahs.length === 0}
                className="h-8 px-3.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-xs"
              >
                <Download className="size-3.5 mr-1" />
                <span>ডাউনলোড (PNG)</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AyahCombobox: Allows both direct numeric typing (34 or ৩৪) and dropdown selection
// ---------------------------------------------------------------------------
interface AyahComboboxProps {
  label: string;
  value: number;
  min?: number;
  max: number;
  onChange: (val: number) => void;
  options: { value: number; label: string; secondary?: string }[];
  placeholder?: string;
}

function AyahCombobox({
  label,
  value,
  min = 1,
  max,
  onChange,
  options,
  placeholder,
}: AyahComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState<string>(String(value));
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync internal input value when external value changes
  useEffect(() => {
    setInputValue(String(value));
  }, [value]);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setInputValue(String(value));
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value]);

  // Auto-scroll to selected item when opened
  useEffect(() => {
    if (isOpen && listRef.current) {
      const activeEl = listRef.current.querySelector("[data-active='true']");
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [isOpen]);

  const handleInputChange = (rawText: string) => {
    // Convert Bengali digits to English
    const normalized = rawText.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
    const cleanDigits = normalized.replace(/\D/g, "");
    setInputValue(cleanDigits);

    if (cleanDigits) {
      const parsed = parseInt(cleanDigits, 10);
      if (!isNaN(parsed) && parsed >= min) {
        const clamped = Math.min(parsed, max);
        onChange(clamped);
      }
    }
  };

  const handleInputBlur = () => {
    if (!inputValue) {
      setInputValue(String(value));
      return;
    }
    const normalized = inputValue.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
    const parsed = parseInt(normalized, 10);
    if (isNaN(parsed) || parsed < min) {
      onChange(min);
      setInputValue(String(min));
    } else if (parsed > max) {
      onChange(max);
      setInputValue(String(max));
    } else {
      onChange(parsed);
      setInputValue(String(parsed));
    }
  };

  const handleSelect = (val: number) => {
    onChange(val);
    setInputValue(String(val));
    setIsOpen(false);
  };

  const filteredOptions = useMemo(() => {
    if (!inputValue.trim()) return options;
    const clean = inputValue.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d))).trim();
    const filtered = options.filter(
      (opt) =>
        String(opt.value).startsWith(clean) ||
        String(opt.value) === clean ||
        opt.label.includes(inputValue) ||
        opt.label.includes(clean)
    );
    return filtered.length > 0 ? filtered : options;
  }, [options, inputValue]);

  return (
    <div className="space-y-1 relative" ref={containerRef}>
      <div className="flex items-center justify-between">
        <Label className="text-[11px] font-medium text-muted-foreground">{label}</Label>
        <span className="text-[10px] text-amber-500/90 dark:text-amber-400/90 font-mono font-bold">
          {localNumber(value, "bn")}
        </span>
      </div>
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={(e) => {
            setIsOpen(true);
            e.target.select();
          }}
          onBlur={handleInputBlur}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleInputBlur();
              setIsOpen(false);
            } else if (e.key === "ArrowDown") {
              setIsOpen(true);
            } else if (e.key === "Escape") {
              setIsOpen(false);
            }
          }}
          placeholder={placeholder || "১"}
          className="h-9 w-full rounded-lg border border-input bg-background pl-2.5 pr-8 text-xs font-bold text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-xs"
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setIsOpen((prev) => !prev)}
          className="absolute right-0 top-0 bottom-0 px-2 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          title="ড্রপডাউন তালিকা খুলুন বা বন্ধ করুন"
        >
          <ChevronDown
            className={`size-3.5 transition-transform duration-150 ${
              isOpen ? "rotate-180 text-primary" : ""
            }`}
          />
        </button>
      </div>

      {isOpen && (
        <div
          ref={listRef}
          className="absolute left-0 right-0 top-full mt-1 max-h-56 overflow-y-auto rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl z-50 py-1 text-xs"
        >
          {filteredOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                data-active={isSelected ? "true" : "false"}
                onClick={() => handleSelect(opt.value)}
                className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-primary/15 text-primary font-bold"
                    : "hover:bg-muted text-foreground"
                }`}
              >
                <span>{opt.label}</span>
                {opt.secondary && (
                  <span className="text-[10px] text-muted-foreground ml-1.5">{opt.secondary}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

import React, { useState, useMemo, useEffect } from "react";
import {
  Share2,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  Layers,
  FileText,
  SlidersHorizontal,
  Send,
  MessageCircle,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { localNumber } from "@/lib/quran";
import { ALL_SURAHS_DATABASE } from "@/lib/quranSearchEngine";
import { AyahPhotoCardDialog } from "@/components/AyahPhotoCardDialog";
import type { QuranAyah } from "@/components/SurahReaderClient";

interface ShareAyahDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  surahId: number;
  surahNameBn?: string;
  surahNameEn?: string;
  totalAyahs: number;
  initialAyah: number;
  ayahs: QuranAyah[];
}

export function ShareAyahDialog({
  open,
  onOpenChange,
  surahId,
  surahNameBn,
  surahNameEn,
  totalAyahs,
  initialAyah,
  ayahs,
}: ShareAyahDialogProps) {
  const surahMeta = useMemo(() => {
    return ALL_SURAHS_DATABASE.find((s) => s.id === surahId);
  }, [surahId]);

  const resolvedSurahNameBn = surahNameBn || surahMeta?.name_bn || `সুরা ${surahId}`;
  const resolvedSurahNameEn =
    (surahNameEn && surahNameEn !== "undefined" ? surahNameEn : "") ||
    surahMeta?.name_en ||
    "";

  // 1. Range State
  const [fromAyah, setFromAyah] = useState<number>(initialAyah || 1);
  const [toAyah, setToAyah] = useState<number>(initialAyah || 1);
  const [fullAyahs, setFullAyahs] = useState<QuranAyah[]>(ayahs || []);
  const [isLoadingFull, setIsLoadingFull] = useState(false);

  // 2. Selected Row / Content Toggles (As requested by user)
  const [showArabic, setShowArabic] = useState(true);
  const [showWbw, setShowWbw] = useState(true);
  const [showTransliteration, setShowTransliteration] = useState(false);
  const [showConventionalBn, setShowConventionalBn] = useState(true); // আক্ষরিক অনুবাদ
  const [showAnweshaBn, setShowAnweshaBn] = useState(true); // কুরআন অন্বেষা
  const [showLexiconNotes, setShowLexiconNotes] = useState(false); // লেক্সিকন ও তাদাব্বুর নোট
  const [showSahih, setShowSahih] = useState(false); // Sahih International
  const [showPickthall, setShowPickthall] = useState(false); // Pickthall
  const [showYusufAli, setShowYusufAli] = useState(false); // Yusuf Ali
  const [showShakir, setShowShakir] = useState(false); // Shakir
  const [showMetaData, setShowMetaData] = useState(false); // মেটা ডাটা
  const [showSourceRef, setShowSourceRef] = useState(true); // রেফারেন্স ও লিংক

  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showPhotoCardModal, setShowPhotoCardModal] = useState(false);

  // Reset or initialize range whenever dialog opens with initialAyah
  useEffect(() => {
    if (open) {
      const init = Math.max(1, Math.min(initialAyah || 1, totalAyahs));
      setFromAyah(init);
      setToAyah(init);
    }
  }, [open, initialAyah, totalAyahs]);

  // Load full surah data if the provided ayahs list is only a partial subset
  useEffect(() => {
    if (!open) return;

    if (ayahs && ayahs.length >= totalAyahs) {
      setFullAyahs(ayahs);
      return;
    }

    let isMounted = true;
    setIsLoadingFull(true);

    fetch(`/data/quran/surahs/${surahId}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (isMounted && data?.ayahs && Array.isArray(data.ayahs)) {
          setFullAyahs(data.ayahs);
        }
      })
      .catch((err) => {
        console.warn("Could not load full surah data for share modal:", err);
        if (isMounted && ayahs?.length) {
          setFullAyahs(ayahs);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoadingFull(false);
      });

    return () => {
      isMounted = false;
    };
  }, [open, surahId, totalAyahs, ayahs]);

  // Helper to clamp values safely
  const handleSetFrom = (val: number) => {
    const clamped = Math.max(1, Math.min(val, totalAyahs));
    setFromAyah(clamped);
    if (clamped > toAyah) {
      setToAyah(clamped);
    }
  };

  const handleSetTo = (val: number) => {
    const clamped = Math.max(fromAyah, Math.min(val, totalAyahs));
    setToAyah(clamped);
  };

  // Quick preset ranges
  const applyPreset = (type: "single" | "plus3" | "plus5" | "plus10" | "all") => {
    if (type === "single") {
      setToAyah(fromAyah);
    } else if (type === "plus3") {
      setToAyah(Math.min(totalAyahs, fromAyah + 2));
    } else if (type === "plus5") {
      setToAyah(Math.min(totalAyahs, fromAyah + 4));
    } else if (type === "plus10") {
      setToAyah(Math.min(totalAyahs, fromAyah + 9));
    } else if (type === "all") {
      setFromAyah(1);
      setToAyah(totalAyahs);
    }
  };

  // Preset row bundles
  const setAllRows = (enabled: boolean) => {
    setShowArabic(enabled);
    setShowWbw(enabled);
    setShowTransliteration(enabled);
    setShowConventionalBn(enabled);
    setShowAnweshaBn(enabled);
    setShowLexiconNotes(enabled);
    setShowSahih(enabled);
    setShowPickthall(enabled);
    setShowYusufAli(enabled);
    setShowShakir(enabled);
    setShowMetaData(enabled);
    setShowSourceRef(enabled);
  };

  const setDefaultRows = () => {
    setShowArabic(true);
    setShowWbw(true);
    setShowTransliteration(false);
    setShowConventionalBn(true);
    setShowAnweshaBn(true);
    setShowLexiconNotes(false);
    setShowSahih(false);
    setShowPickthall(false);
    setShowYusufAli(false);
    setShowShakir(false);
    setShowMetaData(false);
    setShowSourceRef(true);
  };

  // Filter selected ayahs in ascending order
  const selectedAyahs = useMemo(() => {
    if (!fullAyahs || !fullAyahs.length) return [];
    return fullAyahs
      .filter((a) => a.ayah >= fromAyah && a.ayah <= toAyah)
      .sort((a, b) => a.ayah - b.ayah);
  }, [fullAyahs, fromAyah, toAyah]);

  const cleanText = (str?: string) => {
    if (!str) return "";
    return str
      .replace(/<[^>]*>/g, " ")
      .replace(/\[\d+\]/g, "")
      .replace(/[\{\}\[\]\<\>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  };

  // Share URL for the selected range
  const shareUrl = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://www.quraan.bd";
    if (fromAyah === toAyah) {
      return `${origin}/surah/${surahId}?ayah=${fromAyah}`;
    }
    return `${origin}/surah/${surahId}?from=${fromAyah}&to=${toAyah}`;
  }, [surahId, fromAyah, toAyah]);

  // Generate the formatted text
  const formattedShareText = useMemo(() => {
    if (!selectedAyahs.length) {
      if (isLoadingFull) return "সুরার পূর্ণ তথ্য লোড হচ্ছে...";
      return "কোনো আয়াত পাওয়া যায়নি।";
    }

    const rangeBn =
      fromAyah === toAyah
        ? localNumber(fromAyah, "bn")
        : `${localNumber(fromAyah, "bn")}–${localNumber(toAyah, "bn")}`;

    const isWholeSurah = fromAyah === 1 && toAyah === totalAyahs;
    const enTitle = resolvedSurahNameEn ? ` (${resolvedSurahNameEn})` : "";

    let out = "";
    if (isWholeSurah) {
      out += `📖 সুরা ${resolvedSurahNameBn}${enTitle} [পূর্ণাঙ্গ সুরা — ১–${localNumber(totalAyahs, "bn")} আয়াত]\n\n`;
    } else {
      out += `📖 সুরা ${resolvedSurahNameBn}${enTitle} (${localNumber(surahId, "bn")}:${rangeBn})\n\n`;
    }

    selectedAyahs.forEach((ay, idx) => {
      const isMulti = selectedAyahs.length > 1;
      if (isMulti) {
        out += `─────── [ আয়াত ${localNumber(ay.ayah, "bn")} ] ───────\n`;
      }

      // 1. পুরো আরবি আয়াত
      const arabicText =
        (ay.text_uthmani && ay.text_uthmani.trim()) ||
        (ay.words && ay.words.length > 0
          ? ay.words
              .map((w: any) => (w.text_uthmani || w.arabic || w.text || "").trim())
              .filter(Boolean)
              .join(" ")
              .trim()
          : "");

      if (showArabic && arabicText) {
        out += `${arabicText}\n\n`;
      }

      // 2. শব্দে শব্দে অর্থ
      if (showWbw && ay.words && ay.words.length > 0) {
        const wbwParts = ay.words
          .filter((w: any) => {
            const isMarker =
              w.grammar_bn === "মার্কার" ||
              w.char_type_name === "end" ||
              /^[\u0660-\u0669\d]+$/.test((w.text_uthmani || "").trim());
            return !isMarker;
          })
          .map((w: any) => {
            const ar = (w.text_uthmani || (w as any).arabic || (w as any).text || "").trim();
            const bn = cleanText(w.translation_bn || w.translation_en || "");
            if (!ar) return "";
            return bn ? `${ar} (${bn})` : ar;
          })
          .filter(Boolean);

        if (wbwParts.length > 0) {
          out += `[শব্দে শব্দে অর্থ]:\n${wbwParts.join(" | ")}\n\n`;
        }
      }

      // 3. উচ্চারণ
      const tr = cleanText(ay.transliteration);
      if (showTransliteration && tr) {
        out += `[উচ্চারণ]:\n${tr}\n\n`;
      }

      // 4. আক্ষরিক অনুবাদ
      const literalBn = cleanText(ay.conventional_bn || (ay as any).translation_bn || (ay as any).bn_text);
      if (showConventionalBn && literalBn) {
        out += `[আক্ষরিক অনুবাদ]:\n${literalBn}\n\n`;
      }

      // 5. আধুনিক অনুবাদ (কুরআন অন্বেষা)
      const anweshaBn = cleanText(ay.modern_translation_bn);
      if (showAnweshaBn && anweshaBn) {
        out += `[আধুনিক অনুবাদ]:\n${anweshaBn}\n\n`;
      }

      // 5.1 বৈজ্ঞানিক অনুবাদ
      const scientificBn = cleanText((ay as any).scientific_translation_bn);
      if (scientificBn) {
        out += `[বৈজ্ঞানিক অনুবাদ]:\n${scientificBn}\n\n`;
      }

      const scientificEn = cleanText((ay as any).scientific_translation_en);
      if (scientificEn) {
        out += `[Scientific Translation]:\n${scientificEn}\n\n`;
      }

      // 5.1 লেক্সিকন নোট (যদি আলাদাভাবে সিলেক্ট করা হয়)
      const lexiconNote = cleanText(ay.lexicon_modern_notes || (ay as any).metadata?.lexicon_modern_notes);
      if (showLexiconNotes && lexiconNote) {
        out += `[লেক্সিকন নোট]:\n${lexiconNote}\n\n`;
      }

      // 6. English: Sahih International
      const sahih = cleanText(
        ay.english_translations?.sahih_international ||
        (ay as any).translation_en ||
        (ay as any).conventional_en
      );
      if (showSahih && sahih) {
        out += `[Sahih International]:\n${sahih}\n\n`;
      }

      // 7. English: Pickthall
      const pickthall = cleanText(ay.english_translations?.pickthall);
      if (showPickthall && pickthall) {
        out += `[Pickthall]:\n${pickthall}\n\n`;
      }

      // 8. English: Yusuf Ali
      const yusuf = cleanText(ay.english_translations?.yusuf_ali);
      if (showYusufAli && yusuf) {
        out += `[Yusuf Ali]:\n${yusuf}\n\n`;
      }

      // 9. English: Shakir
      const shakir = cleanText(ay.english_translations?.shakir);
      if (showShakir && shakir) {
        out += `[Shakir]:\n${shakir}\n\n`;
      }

      // 10. মেটা ডাটা / আয়াত প্রসঙ্গ
      const metaText = cleanText(ay.meta_bn || (ay as any).metadata?.theme || ay.meta_en);
      if (showMetaData && metaText) {
        out += `[মেটা ডাটা / প্রসঙ্গ]:\n${metaText}\n\n`;
      }

      if (isMulti && idx < selectedAyahs.length - 1) {
        out += `\n`;
      }
    });

    // Footer Reference & Link
    if (showSourceRef) {
      out += `— কুরআন অন্বেষা: ${shareUrl}`;
    }

    return out.trim();
  }, [
    selectedAyahs,
    isLoadingFull,
    fromAyah,
    toAyah,
    totalAyahs,
    resolvedSurahNameBn,
    resolvedSurahNameEn,
    surahId,
    showArabic,
    showWbw,
    showTransliteration,
    showConventionalBn,
    showAnweshaBn,
    showLexiconNotes,
    showSahih,
    showPickthall,
    showYusufAli,
    showShakir,
    showMetaData,
    showSourceRef,
    shareUrl,
  ]);

  // Actions
  const handleCopyText = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(formattedShareText);
      setCopiedText(true);
      toast.success(
        fromAyah === toAyah
          ? `সুরা ${resolvedSurahNameBn} আয়াত ${localNumber(fromAyah, "bn")} এর বিবরণ কপি হয়েছে!`
          : `সুরা ${resolvedSurahNameBn} আয়াত ${localNumber(fromAyah, "bn")}–${localNumber(toAyah, "bn")} এর বিবরণ কপি হয়েছে!`
      );
      setTimeout(() => setCopiedText(false), 2500);
    }
  };

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      toast.success("আয়াতের সরাসরি লিংক কপি করা হয়েছে!");
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `সুরা ${resolvedSurahNameBn} (${localNumber(surahId, "bn")}:${localNumber(fromAyah, "bn")}${
            fromAyah !== toAyah ? `–${localNumber(toAyah, "bn")}` : ""
          })`,
          text: formattedShareText,
          url: shareUrl,
        });
        toast.success("শেয়ার সম্পন্ন হয়েছে");
      } catch (err: any) {
        if (err.name !== "AbortError") {
          handleCopyText();
        }
      }
    } else {
      handleCopyText();
    }
  };

  // Social Share URLs
  const encodedText = encodeURIComponent(formattedShareText);
  const encodedUrl = encodeURIComponent(shareUrl);

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedText}`;
  const telegramUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(
    `সুরা ${resolvedSurahNameBn} (${localNumber(surahId, "bn")}:${localNumber(fromAyah, "bn")}${
      fromAyah !== toAyah ? `–${localNumber(toAyah, "bn")}` : ""
    })\n\n` + formattedShareText.slice(0, 300) + "..."
  )}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `সুরা ${resolvedSurahNameBn} (${localNumber(surahId, "bn")}:${localNumber(fromAyah, "bn")}${
      fromAyah !== toAyah ? `–${localNumber(toAyah, "bn")}` : ""
    }) — কুরআন অন্বেষা\n${shareUrl}`
  )}`;

  const selectedCount = Math.max(0, toAyah - fromAyah + 1);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl w-[95vw] max-h-[92vh] flex flex-col p-4 sm:p-6 overflow-hidden bg-card border-border shadow-xl">
        {/* Header */}
        <DialogHeader className="text-left shrink-0 pb-3 border-b border-border/70">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                <Share2 className="size-4.5" />
              </div>
              <div>
                <DialogTitle className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                  <span>আয়াত বা সুরা শেয়ার করুন</span>
                  {isLoadingFull && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-normal text-muted-foreground">
                      <Loader2 className="size-3 animate-spin text-primary" />
                      ডাটা সিঙ্ক হচ্ছে...
                    </span>
                  )}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                  সুরা {resolvedSurahNameBn}
                  {resolvedSurahNameEn ? ` (${resolvedSurahNameEn})` : ""} &bull; মোট {localNumber(totalAyahs, "bn")}টি আয়াত
                </DialogDescription>
              </div>
            </div>

            <Badge variant="outline" className="hidden sm:inline-flex bg-primary/5 text-primary border-primary/20 text-xs px-2.5 py-0.5">
              {fromAyah === toAyah
                ? `আয়াত: ${localNumber(fromAyah, "bn")}`
                : `আয়াত: ${localNumber(fromAyah, "bn")} – ${localNumber(toAyah, "bn")}`}
            </Badge>
          </div>
        </DialogHeader>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto space-y-4 py-3 pr-1 text-sm">
          {/* Quick Photo Card Banner */}
          <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-gradient-to-r from-emerald-500/15 to-teal-500/10 border border-emerald-500/30 text-xs shadow-2xs">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
              <Sparkles className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>এই আয়াতের দৃষ্টিনন্দন ফটোকার্ড (ইমেজ) তৈরি করতে চান?</span>
            </div>
            <button
              type="button"
              onClick={() => setShowPhotoCardModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition-colors shrink-0 cursor-pointer"
            >
              <Sparkles className="size-3.5" />
              <span>ফটোকার্ড পপ-আপ খুলুন</span>
            </button>
          </div>
          {/* 1. Range Selection Card */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-muted/40 border border-border space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-semibold text-xs text-foreground">
                <SlidersHorizontal className="size-3.5 text-primary" />
                <span>আয়াত নম্বর ও রেঞ্জ নির্ধারণ করুন:</span>
              </div>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                {localNumber(selectedCount, "bn")}টি আয়াত নির্বাচিত
              </span>
            </div>

            {/* From - To Steppers */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-muted-foreground">শুরুর আয়াত (From)</label>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 text-xs shrink-0 cursor-pointer"
                    disabled={fromAyah <= 1}
                    onClick={() => handleSetFrom(fromAyah - 1)}
                  >
                    -
                  </Button>
                  <input
                    type="number"
                    min={1}
                    max={totalAyahs}
                    value={fromAyah}
                    onChange={(e) => handleSetFrom(Number(e.target.value))}
                    className="h-8 w-full text-center rounded-md border border-input bg-background text-xs font-bold text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 text-xs shrink-0 cursor-pointer"
                    disabled={fromAyah >= totalAyahs}
                    onClick={() => handleSetFrom(fromAyah + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-medium text-muted-foreground">শেষ আয়াত (To)</label>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 text-xs shrink-0 cursor-pointer"
                    disabled={toAyah <= fromAyah}
                    onClick={() => handleSetTo(toAyah - 1)}
                  >
                    -
                  </Button>
                  <input
                    type="number"
                    min={fromAyah}
                    max={totalAyahs}
                    value={toAyah}
                    onChange={(e) => handleSetTo(Number(e.target.value))}
                    className="h-8 w-full text-center rounded-md border border-input bg-background text-xs font-bold text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 text-xs shrink-0 cursor-pointer"
                    disabled={toAyah >= totalAyahs}
                    onClick={() => handleSetTo(toAyah + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Preset Chips */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-border/50 text-xs">
              <span className="text-[11px] text-muted-foreground font-medium mr-1">কুইক সিলেক্ট:</span>
              <button
                type="button"
                onClick={() => applyPreset("single")}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                  fromAyah === toAyah
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background border-border text-foreground hover:bg-muted"
                }`}
              >
                শুধু আয়াত {localNumber(fromAyah, "bn")}
              </button>

              <button
                type="button"
                onClick={() => applyPreset("plus3")}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium border border-border bg-background text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                +৩ আয়াত
              </button>

              <button
                type="button"
                onClick={() => applyPreset("plus5")}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium border border-border bg-background text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                +৫ আয়াত
              </button>

              <button
                type="button"
                onClick={() => applyPreset("plus10")}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium border border-border bg-background text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                +১০ আয়াত
              </button>

              <button
                type="button"
                onClick={() => applyPreset("all")}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                  fromAyah === 1 && toAyah === totalAyahs
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
                }`}
                title="সম্পূর্ণ সুরার সমস্ত আয়াত নির্বাচন করুন"
              >
                পুরো সুরা (১–{localNumber(totalAyahs, "bn")})
              </button>
            </div>
          </div>

          {/* 2. Row / Content Checkbox Matrix (User requested checkboxes) */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-semibold text-xs text-foreground">
                <Layers className="size-3.5 text-primary" />
                <span>শেয়ারে কোন কোন সারি (Row) বা অনুবাদ অন্তর্ভুক্ত করবেন?</span>
              </div>
              <div className="flex items-center gap-1 text-[11px]">
                <button
                  type="button"
                  onClick={setDefaultRows}
                  className="text-primary hover:underline cursor-pointer font-medium"
                >
                  ডিফল্ট
                </button>
                <span>&bull;</span>
                <button
                  type="button"
                  onClick={() => setAllRows(true)}
                  className="text-primary hover:underline cursor-pointer font-medium"
                >
                  সবগুলো
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {/* Option 1: Arabic */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showArabic ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showArabic}
                  onChange={(e) => setShowArabic(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">পুরো আরবি আয়াত</span>
                  <span className="text-[10px] text-muted-foreground block truncate">উসমানী আরবি হরফ ও তাশকিল</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 font-arabic shrink-0">عربي</Badge>
              </label>

              {/* Option 2: Word By Word */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showWbw ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showWbw}
                  onChange={(e) => setShowWbw(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">শব্দে শব্দে অর্থ</span>
                  <span className="text-[10px] text-muted-foreground block truncate">প্রতিটি শব্দের অর্থ বন্ধনীসহ</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0">শব্দার্থ</Badge>
              </label>

              {/* Option 3: Literal / Conventional Bn */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showConventionalBn ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showConventionalBn}
                  onChange={(e) => setShowConventionalBn(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">আক্ষরিক অনুবাদ</span>
                  <span className="text-[10px] text-muted-foreground block truncate">তাওহীদ ট্রাস্ট / প্রচলিত বাংলা</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0">বাংলা</Badge>
              </label>

              {/* Option 4: Quran Anwesha */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showAnweshaBn ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showAnweshaBn}
                  onChange={(e) => setShowAnweshaBn(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">কুরআন অন্বেষা</span>
                  <span className="text-[10px] text-muted-foreground block truncate">কুরআন অন্বেষা বাংলা অনুবাদ</span>
                </div>
                <Badge className="bg-primary/15 text-primary text-[10px] px-1.5 py-0 shrink-0 border border-primary/30">অন্বেষা</Badge>
              </label>

              {/* Option 4.1: Lexicon Notes */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showLexiconNotes ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showLexiconNotes}
                  onChange={(e) => setShowLexiconNotes(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">লেক্সিকন নোট</span>
                  <span className="text-[10px] text-muted-foreground block truncate">শব্দমূল ও ভাষাতাত্ত্বিক বিশ্লেষণ</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0">লেক্সিকন</Badge>
              </label>

              {/* Option 5: Transliteration */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showTransliteration ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showTransliteration}
                  onChange={(e) => setShowTransliteration(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">উচ্চারণ (Transliteration)</span>
                  <span className="text-[10px] text-muted-foreground block truncate">রোমান হরফে উচ্চারণ</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0">উচ্চারণ</Badge>
              </label>

              {/* Option 6: Sahih International */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showSahih ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showSahih}
                  onChange={(e) => setShowSahih(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">Sahih International</span>
                  <span className="text-[10px] text-muted-foreground block truncate">English Translation</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0 font-mono">EN</Badge>
              </label>

              {/* Option 7: Pickthall */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showPickthall ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showPickthall}
                  onChange={(e) => setShowPickthall(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">Pickthall</span>
                  <span className="text-[10px] text-muted-foreground block truncate">Marmaduke Pickthall (EN)</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0 font-mono">EN</Badge>
              </label>

              {/* Option 8: Yusuf Ali */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showYusufAli ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showYusufAli}
                  onChange={(e) => setShowYusufAli(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">Yusuf Ali</span>
                  <span className="text-[10px] text-muted-foreground block truncate">Abdullah Yusuf Ali (EN)</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0 font-mono">EN</Badge>
              </label>

              {/* Option 9: Shakir */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showShakir ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showShakir}
                  onChange={(e) => setShowShakir(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">Shakir</span>
                  <span className="text-[10px] text-muted-foreground block truncate">M. H. Shakir (EN)</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0 font-mono">EN</Badge>
              </label>

              {/* Option 10: Meta Data */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors ${
                  showMetaData ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showMetaData}
                  onChange={(e) => setShowMetaData(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">মেটা ডাটা / প্রসঙ্গ</span>
                  <span className="text-[10px] text-muted-foreground block truncate">পাদটীকা ও আয়াতের প্রসঙ্গ</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0">নোট</Badge>
              </label>

              {/* Option 11: Source Ref & Link */}
              <label
                className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-colors sm:col-span-2 ${
                  showSourceRef ? "bg-primary/5 border-primary/40 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={showSourceRef}
                  onChange={(e) => setShowSourceRef(e.target.checked)}
                  className="size-4 rounded-sm border-primary text-primary accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-semibold block text-foreground">উৎস ও ওয়েবসাইট রেফারেন্স লিংক</span>
                  <span className="text-[10px] text-muted-foreground block truncate">
                    সরাসরি এই আয়াতের লিংক যুক্ত থাকবে: {shareUrl}
                  </span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1 py-0 shrink-0">লিংক</Badge>
              </label>
            </div>
          </div>

          {/* 3. Live Preview Card */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <FileText className="size-3.5 text-primary" />
                <span>শেয়ার প্রিভিউ (লাইভ টেক্সট):</span>
              </span>
              <span className="font-mono text-[11px]">
                {formattedShareText.length} অক্ষর
              </span>
            </div>

            <div className="relative rounded-xl border border-border bg-muted/30 p-3.5 max-h-56 overflow-y-auto font-sans text-xs leading-relaxed text-foreground select-text whitespace-pre-wrap shadow-inner">
              {formattedShareText}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-border shrink-0 space-y-2.5">
          {/* Main Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              type="button"
              onClick={handleCopyText}
              className="flex-1 min-w-[140px] h-9 gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 font-medium cursor-pointer shadow-xs transition-all active:scale-95"
            >
              {copiedText ? (
                <>
                  <Check className="size-4 text-emerald-300" />
                  <span>কপি সম্পন্ন হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  <span>টেক্সট কপি করুন</span>
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleNativeShare}
              className="flex-1 min-w-[140px] h-9 gap-1.5 border-border hover:bg-muted text-foreground font-medium cursor-pointer transition-all active:scale-95"
            >
              <Share2 className="size-4 text-primary" />
              <span>শেয়ার করুন</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="h-9 px-3 border-border hover:bg-muted text-xs cursor-pointer shrink-0"
              title="সরাসরি এই আয়াতের লিংক কপি করুন"
            >
              {copiedLink ? <Check className="size-3.5 text-emerald-600" /> : <ExternalLink className="size-3.5" />}
              <span className="ml-1 hidden sm:inline">{copiedLink ? "কপি হয়েছে" : "লিংক কপি"}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowPhotoCardModal(true)}
              className="h-9 px-3 gap-1.5 border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-medium text-xs cursor-pointer transition-all shrink-0 shadow-2xs"
              title="এই আয়াতের দৃষ্টিনন্দন ফটোকার্ড (ইমেজ) তৈরি করুন"
            >
              <Sparkles className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>ফটোকার্ড</span>
            </Button>
          </div>

          {/* Social Media 1-Click Sharing Row */}
          <div className="flex items-center justify-between gap-1.5 pt-1 text-xs">
            <span className="text-[11px] text-muted-foreground font-medium shrink-0 hidden sm:inline">
              সোশ্যাল মাধ্যমে পাঠান:
            </span>

            <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#128C7E] dark:text-[#25D366] font-medium text-xs border border-[#25D366]/30 transition-colors"
                title="হোয়াটসঅ্যাপে শেয়ার করুন"
              >
                <MessageCircle className="size-3.5" />
                <span>WhatsApp</span>
              </a>

              {/* Telegram */}
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0088cc]/15 hover:bg-[#0088cc]/25 text-[#0088cc] font-medium text-xs border border-[#0088cc]/30 transition-colors"
                title="টেলিগ্রামে শেয়ার করুন"
              >
                <Send className="size-3.5" />
                <span>Telegram</span>
              </a>

              {/* Facebook */}
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2 py-1 rounded-md bg-[#1877F2]/10 hover:bg-[#1877F2]/20 text-[#1877F2] font-medium text-xs border border-[#1877F2]/30 transition-colors"
                title="ফেসবুকে শেয়ার করুন"
              >
                <span>Facebook</span>
              </a>

              {/* Twitter / X */}
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2 py-1 rounded-md bg-foreground/5 hover:bg-foreground/10 text-foreground font-medium text-xs border border-border transition-colors"
                title="X (টুইটারে) শেয়ার করুন"
              >
                <span>X</span>
              </a>
            </div>
          </div>
        </div>
      
        {showPhotoCardModal && (
          <AyahPhotoCardDialog
            open={showPhotoCardModal}
            onOpenChange={setShowPhotoCardModal}
            surahId={surahId}
            initialAyah={fromAyah}
            initialToAyah={toAyah}
            ayahsData={fullAyahs}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

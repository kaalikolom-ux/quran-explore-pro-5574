import React, { forwardRef } from "react";
import type { SurahMeta } from "@/lib/quranSearchEngine";
import type { QuranAyah } from "@/components/SurahReaderClient";
import { localNumber } from "@/lib/quran";
import { resolveWordMeaning, type WordByWordMode } from "@/lib/wordMeaningHelper";

export type PhotocardTheme = "emerald" | "midnight" | "parchment" | "obsidian";
export type PhotocardLayout = "wide" | "portrait" | "square";

export interface PhotocardOptions {
  theme: PhotocardTheme;
  layout?: PhotocardLayout;
  fontSize: "sm" | "md" | "lg";
  arabicFontSize?: number;
  banglaFontSize?: number;
  englishFontSize?: number;
  wordByWordMode?: WordByWordMode;
  // Checkbox (টিক মার্ক) toggles
  showBismillah: boolean;
  showArabicSurahBadge: boolean;
  showSurahTitle: boolean;
  showFullArabic: boolean;
  showWbw: boolean;
  showWbwBn: boolean;
  showWbwEn: boolean;
  showWbwIndex: boolean;
  showTransliteration: boolean;
  showConventionalBn: boolean;
  showModernBn: boolean;
  showScientificBn: boolean;
  showScientificEn: boolean;
  showEnglishSahih: boolean;
  showThemeMeta: boolean;
  showWatermark: boolean;
  showSignature: boolean;
  signatureText: string;
}

export interface AyahPhotoCardProps {
  surahMeta: SurahMeta;
  ayahs: QuranAyah[];
  options: PhotocardOptions;
  scale?: number;
}

// Color schemes locked to high-contrast photo card aesthetics
const THEME_STYLES: Record<
  PhotocardTheme,
  {
    bgGradient: string;
    outerBorder: string;
    innerBorder: string;
    cornerColor: string;
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    bismillahColor: string;
    titlePrimary: string;
    titleSecondary: string;
    dividerColor: string;
    wordCardBg: string;
    wordCardBorder: string;
    wordArabic: string;
    wordEnglish: string;
    wordBengali: string;
    wordIndexColor: string;
    fullArabicColor: string;
    transliterationColor: string;
    translationLabel: string;
    translationBody: string;
    scientificCardBg: string;
    scientificCardBorder: string;
    scientificLabel: string;
    scientificBody: string;
    footerText: string;
    signatureColor: string;
    watermarkOpacity: number;
  }
> = {
  emerald: {
    bgGradient: "radial-gradient(ellipse at 50% 25%, #0d382c 0%, #06281e 55%, #031b14 100%)",
    outerBorder: "#cba358",
    innerBorder: "rgba(203, 163, 88, 0.45)",
    cornerColor: "#d8b467",
    badgeBg: "rgba(7, 48, 36, 0.9)",
    badgeBorder: "rgba(216, 180, 103, 0.7)",
    badgeText: "#fef3c7",
    bismillahColor: "#fef9e7",
    titlePrimary: "#fdf8e2",
    titleSecondary: "#d6bc7f",
    dividerColor: "rgba(203, 163, 88, 0.4)",
    wordCardBg: "rgba(6, 38, 29, 0.82)",
    wordCardBorder: "rgba(216, 180, 103, 0.35)",
    wordArabic: "#fffdfa",
    wordEnglish: "#c5dfd4",
    wordBengali: "#fef9e7",
    wordIndexColor: "#a38038",
    fullArabicColor: "#fffef9",
    transliterationColor: "#ecd599",
    translationLabel: "#d8b467",
    translationBody: "#f5fdf9",
    scientificCardBg: "rgba(13, 56, 44, 0.65)",
    scientificCardBorder: "rgba(45, 212, 191, 0.45)",
    scientificLabel: "#5eead4",
    scientificBody: "#ccfbf1",
    footerText: "rgba(214, 188, 127, 0.75)",
    signatureColor: "#f3d999",
    watermarkOpacity: 0.04,
  },
  midnight: {
    bgGradient: "radial-gradient(ellipse at 50% 25%, #0f223d 0%, #09172a 55%, #040c17 100%)",
    outerBorder: "#93c5fd",
    innerBorder: "rgba(147, 197, 253, 0.4)",
    cornerColor: "#bfdbfe",
    badgeBg: "rgba(15, 34, 61, 0.9)",
    badgeBorder: "rgba(147, 197, 253, 0.65)",
    badgeText: "#eff6ff",
    bismillahColor: "#f8fafc",
    titlePrimary: "#f8fafc",
    titleSecondary: "#93c5fd",
    dividerColor: "rgba(147, 197, 253, 0.35)",
    wordCardBg: "rgba(10, 26, 49, 0.85)",
    wordCardBorder: "rgba(147, 197, 253, 0.32)",
    wordArabic: "#ffffff",
    wordEnglish: "#bfdbfe",
    wordBengali: "#f1f5f9",
    wordIndexColor: "#60a5fa",
    fullArabicColor: "#ffffff",
    transliterationColor: "#93c5fd",
    translationLabel: "#60a5fa",
    translationBody: "#f8fafc",
    scientificCardBg: "rgba(14, 43, 77, 0.65)",
    scientificCardBorder: "rgba(56, 189, 248, 0.5)",
    scientificLabel: "#7dd3fc",
    scientificBody: "#e0f2fe",
    footerText: "rgba(147, 197, 253, 0.75)",
    signatureColor: "#bfdbfe",
    watermarkOpacity: 0.05,
  },
  parchment: {
    bgGradient: "radial-gradient(ellipse at 50% 25%, #fbf8f0 0%, #f4ede0 55%, #ebe0cd 100%)",
    outerBorder: "#966f33",
    innerBorder: "rgba(150, 111, 51, 0.45)",
    cornerColor: "#845e28",
    badgeBg: "rgba(244, 237, 224, 0.95)",
    badgeBorder: "rgba(150, 111, 51, 0.7)",
    badgeText: "#523c1b",
    bismillahColor: "#382711",
    titlePrimary: "#291c0b",
    titleSecondary: "#785623",
    dividerColor: "rgba(150, 111, 51, 0.4)",
    wordCardBg: "rgba(255, 253, 247, 0.88)",
    wordCardBorder: "rgba(168, 131, 75, 0.38)",
    wordArabic: "#1c1409",
    wordEnglish: "#5c431d",
    wordBengali: "#261909",
    wordIndexColor: "#966f33",
    fullArabicColor: "#1c1409",
    transliterationColor: "#785623",
    translationLabel: "#785623",
    translationBody: "#1c150c",
    scientificCardBg: "rgba(235, 224, 205, 0.75)",
    scientificCardBorder: "rgba(15, 118, 110, 0.5)",
    scientificLabel: "#0f766e",
    scientificBody: "#134e4a",
    footerText: "rgba(120, 86, 35, 0.8)",
    signatureColor: "#523c1b",
    watermarkOpacity: 0.04,
  },
  obsidian: {
    bgGradient: "radial-gradient(ellipse at 50% 25%, #18181b 0%, #0d0d0f 60%, #050507 100%)",
    outerBorder: "#f59e0b",
    innerBorder: "rgba(245, 158, 11, 0.4)",
    cornerColor: "#fbbf24",
    badgeBg: "rgba(24, 24, 27, 0.95)",
    badgeBorder: "rgba(245, 158, 11, 0.65)",
    badgeText: "#fef3c7",
    bismillahColor: "#ffffff",
    titlePrimary: "#fafafa",
    titleSecondary: "#fbbf24",
    dividerColor: "rgba(245, 158, 11, 0.35)",
    wordCardBg: "rgba(24, 24, 27, 0.85)",
    wordCardBorder: "rgba(245, 158, 11, 0.35)",
    wordArabic: "#ffffff",
    wordEnglish: "#e4e4e7",
    wordBengali: "#fef3c7",
    wordIndexColor: "#d97706",
    fullArabicColor: "#ffffff",
    transliterationColor: "#fbbf24",
    translationLabel: "#f59e0b",
    translationBody: "#f4f4f5",
    scientificCardBg: "rgba(20, 24, 28, 0.75)",
    scientificCardBorder: "rgba(20, 184, 166, 0.5)",
    scientificLabel: "#2dd4bf",
    scientificBody: "#ccfbf1",
    footerText: "rgba(251, 191, 36, 0.75)",
    signatureColor: "#fde68a",
    watermarkOpacity: 0.05,
  },
};

// Font size scaling factors
const FONT_SCALES = {
  sm: {
    arabic: "text-xl sm:text-2xl",
    fullArabic: "text-2xl sm:text-3xl",
    wbwEn: "text-[10px] sm:text-[11px]",
    wbwBn: "text-[11px] sm:text-xs",
    translation: "text-xs sm:text-sm",
    bismillah: "text-2xl sm:text-3xl",
  },
  md: {
    arabic: "text-2xl sm:text-3xl",
    fullArabic: "text-3xl sm:text-4xl",
    wbwEn: "text-[11px] sm:text-xs",
    wbwBn: "text-xs sm:text-sm",
    translation: "text-sm sm:text-base",
    bismillah: "text-3xl sm:text-4xl",
  },
  lg: {
    arabic: "text-3xl sm:text-4xl",
    fullArabic: "text-4xl sm:text-5xl",
    wbwEn: "text-xs sm:text-sm",
    wbwBn: "text-sm sm:text-base",
    translation: "text-base sm:text-lg",
    bismillah: "text-4xl sm:text-5xl",
  },
};

export const AyahPhotoCard = forwardRef<HTMLDivElement, AyahPhotoCardProps>(
  ({ surahMeta, ayahs, options, scale = 1 }, ref) => {
    const s = THEME_STYLES[options.theme] || THEME_STYLES.emerald;
    const fonts = FONT_SCALES[options.fontSize] || FONT_SCALES.md;

    // Resolved specific pixel font sizes for Arabic, Bengali, English
    const arabicPx =
      options.arabicFontSize ||
      (options.fontSize === "sm" ? 22 : options.fontSize === "lg" ? 34 : 28);
    const banglaPx =
      options.banglaFontSize ||
      (options.fontSize === "sm" ? 14 : options.fontSize === "lg" ? 18 : 16);
    const englishPx =
      options.englishFontSize ||
      (options.fontSize === "sm" ? 12 : options.fontSize === "lg" ? 15 : 13);

    const layout = options.layout || "wide";
    const isWide = layout === "wide";
    const isSquare = layout === "square";
    const isPortrait = layout === "portrait";

    const fromAyah = ayahs.length > 0 ? ayahs[0].ayah : 1;
    const toAyah = ayahs.length > 0 ? ayahs[ayahs.length - 1].ayah : 1;
    const isMultiAyah = ayahs.length > 1;

    const ayahRangeBn =
      fromAyah === toAyah
        ? localNumber(fromAyah, "bn")
        : `${localNumber(fromAyah, "bn")}–${localNumber(toAyah, "bn")}`;

    const ayahRangeEn = fromAyah === toAyah ? `${fromAyah}` : `${fromAyah}-${toAyah}`;

    // Clean html markup if any
    const sanitize = (text?: string) => {
      if (!text) return "";
      return text
        .replace(/<[^>]*>/g, "")
        .replace(/\[\d+\]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    };

    return (
      <div
        ref={ref}
        style={{
          background: s.bgGradient,
          borderColor: s.outerBorder,
          fontFamily: "'Quran Sans Latin', 'Bornomala', 'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: "top center",
        }}
        className={`relative w-full mx-auto shadow-2xl overflow-hidden select-none ${
          isWide
            ? "max-w-[1080px] rounded-[24px] sm:rounded-[28px] border-[3px] sm:border-[3.5px] px-4 sm:px-7 md:px-9 py-4 sm:py-5 md:py-6"
            : isSquare
            ? "max-w-[820px] rounded-[28px] border-[3.5px] p-5 sm:p-7 md:p-8"
            : "max-w-[760px] rounded-[28px] border-[3.5px] p-5 sm:p-8 md:p-10"
        }`}
      >
        {/* Subtle Islamic Circular Concentric Geometry Watermark Background */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{ opacity: s.watermarkOpacity }}
        >
          <svg className="w-[1000px] h-[1000px]" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.35" />
            <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1.5 2" />
            <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.35" strokeDasharray="1 2" />
            <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="0.45" />
            <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 1.5" />
          </svg>
        </div>

        {/* Inner Decorative Gold Border with Offset */}
        <div
          style={{ borderColor: s.innerBorder }}
          className={`pointer-events-none absolute rounded-[18px] sm:rounded-[22px] border-[1.2px] ${
            isWide ? "inset-2.5 sm:inset-3 md:inset-4" : "inset-3 sm:inset-4 md:inset-5"
          }`}
        />

        {/* Corner 1: Top-Left */}
        <svg
          style={{ color: s.cornerColor }}
          className={`pointer-events-none absolute ${
            isWide
              ? "top-3 sm:top-3.5 md:top-4 left-3 sm:left-3.5 md:left-4 size-6 sm:size-7 md:size-8"
              : "top-4 sm:top-5 md:top-6 left-4 sm:left-5 md:left-6 size-7 sm:size-9"
          }`}
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M4 36 L4 8 Q4 4 8 4 L36 4 M4 16 Q16 16 16 4 M4 24 Q24 24 24 4 M10 10 L14 6 M6 14 L10 10" />
          <circle cx="7" cy="7" r="2" fill="currentColor" />
        </svg>

        {/* Corner 2: Top-Right */}
        <svg
          style={{ color: s.cornerColor }}
          className={`pointer-events-none absolute ${
            isWide
              ? "top-3 sm:top-3.5 md:top-4 right-3 sm:right-3.5 md:right-4 size-6 sm:size-7 md:size-8"
              : "top-4 sm:top-5 md:top-6 right-4 sm:right-5 md:right-6 size-7 sm:size-9"
          }`}
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M36 36 L36 8 Q36 4 32 4 L4 4 M36 16 Q24 16 24 4 M36 24 Q16 24 16 4 M30 10 L26 6 M34 14 L30 10" />
          <circle cx="33" cy="7" r="2" fill="currentColor" />
        </svg>

        {/* Corner 3: Bottom-Left */}
        <svg
          style={{ color: s.cornerColor }}
          className={`pointer-events-none absolute ${
            isWide
              ? "bottom-3 sm:bottom-3.5 md:bottom-4 left-3 sm:left-3.5 md:left-4 size-6 sm:size-7 md:size-8"
              : "bottom-4 sm:bottom-5 md:bottom-6 left-4 sm:left-5 md:left-6 size-7 sm:size-9"
          }`}
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M4 4 L4 32 Q4 36 8 36 L36 36 M4 24 Q16 24 16 36 M4 16 Q24 16 24 36 M10 30 L14 34 M6 26 L10 30" />
          <circle cx="7" cy="33" r="2" fill="currentColor" />
        </svg>

        {/* Corner 4: Bottom-Right */}
        <svg
          style={{ color: s.cornerColor }}
          className={`pointer-events-none absolute ${
            isWide
              ? "bottom-3 sm:bottom-3.5 md:bottom-4 right-3 sm:right-3.5 md:right-4 size-6 sm:size-7 md:size-8"
              : "bottom-4 sm:bottom-5 md:bottom-6 right-4 sm:right-5 md:right-6 size-7 sm:size-9"
          }`}
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M36 4 L36 32 Q36 36 32 36 L4 36 M36 24 Q24 24 24 36 M36 16 Q16 16 16 36 M30 30 L26 34 M34 26 L30 30" />
          <circle cx="33" cy="33" r="2" fill="currentColor" />
        </svg>

        {/* CARD CONTENT BODY */}
        <div
          className={`relative z-10 flex flex-col items-center text-center ${
            isWide
              ? "space-y-3 sm:space-y-3.5 px-1 sm:px-2 pt-0.5 pb-0.5"
              : isSquare
              ? "space-y-4 sm:space-y-5 px-1 sm:px-3 pt-1 pb-1"
              : "space-y-6 sm:space-y-7 px-1 sm:px-3 pt-2 pb-1"
          }`}
        >
          {/* [1] TOP BANNER: ARABIC SURAH PILL */}
          {options.showArabicSurahBadge && (
            <div
              style={{
                backgroundColor: s.badgeBg,
                borderColor: s.badgeBorder,
                color: s.badgeText,
              }}
              className={
                isWide
                  ? "inline-flex items-center gap-2 px-5 sm:px-6 py-1 rounded-full border shadow-xs font-arabic text-base sm:text-lg tracking-wide select-none"
                  : "inline-flex items-center gap-3 px-6 sm:px-8 py-1.5 sm:py-2 rounded-full border shadow-md font-arabic text-xl sm:text-2xl tracking-wide select-none"
              }
            >
              <span className="text-xs opacity-75">❖</span>
              <span>
                {surahMeta.name_ar?.startsWith("سُورَة")
                  ? surahMeta.name_ar
                  : `سُورَةُ ${surahMeta.name_ar || ""}`}
              </span>
              <span className="text-xs opacity-75">❖</span>
            </div>
          )}

          {/* [2] BISMILLAH SHARIF */}
          {options.showBismillah && (
            <div className={isWide ? "pt-0" : "pt-1"}>
              <p
                style={{
                  color: s.bismillahColor,
                  fontSize: options.arabicFontSize ? `${Math.round(arabicPx * 0.9)}px` : undefined,
                }}
                className={`font-arabic font-normal tracking-wide drop-shadow-sm ${
                  !options.arabicFontSize
                    ? isWide
                      ? "leading-snug text-xl sm:text-2xl md:text-3xl"
                      : `leading-relaxed ${fonts.bismillah}`
                    : ""
                }`}
                dir="rtl"
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
            </div>
          )}

          {/* [3] SURAH & AYAH REFERENCE TITLE */}
          {options.showSurahTitle && (
            <div className={isWide ? "space-y-0.5" : "space-y-1"}>
              <h2
                style={{ color: s.titlePrimary }}
                className={
                  isWide
                    ? "text-sm sm:text-base md:text-lg font-bold tracking-tight drop-shadow-xs"
                    : "text-base sm:text-xl font-bold tracking-tight drop-shadow-xs"
                }
              >
                {surahMeta.name_bn} • আয়াত {ayahRangeBn}
              </h2>
              <p
                style={{ color: s.titleSecondary }}
                className={
                  isWide
                    ? "text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase font-mono"
                    : "text-[11px] sm:text-xs font-semibold tracking-wider uppercase font-mono"
                }
              >
                {surahMeta.name_en} {surahMeta.id}:{ayahRangeEn} • {surahMeta.type === "Meccan" ? "MECCAN" : "MEDINAN"}
              </p>
            </div>
          )}

          {/* TOP DECORATIVE DIVIDER */}
          <div
            className={`flex items-center justify-center gap-3 ${
              isWide ? "w-2/5 max-w-xs py-0.5" : "w-4/5 max-w-md py-1"
            }`}
          >
            <div style={{ backgroundColor: s.dividerColor }} className="h-[1px] flex-1" />
            <span style={{ color: s.cornerColor }} className="text-xs">✦ ❖ ✦</span>
            <div style={{ backgroundColor: s.dividerColor }} className="h-[1px] flex-1" />
          </div>

          {/* [4] AYAHS CONTENT */}
          <div
            className={`w-full ${
              isWide
                ? "space-y-3 sm:space-y-3.5"
                : isSquare
                ? "space-y-4 sm:space-y-5"
                : "space-y-7 sm:space-y-8"
            }`}
          >
            {ayahs.map((ayah, aIdx) => {
              const words = (ayah.words || []).filter((w: any) => {
                const isMarker =
                  w.grammar_bn === "মার্কার" ||
                  w.char_type_name === "end" ||
                  /^[\u0660-\u0669\d]+$/.test((w.text_uthmani || "").trim());
                return !isMarker;
              });

              const arabicFullText =
                ayah.text_uthmani ||
                ayah.words?.map((w) => w.text_uthmani).join(" ") ||
                "";

              return (
                <div key={ayah.ayah} className={isWide ? "space-y-2.5 sm:space-y-3" : "space-y-5"}>
                  {/* Multi-ayah divider badge if more than 1 ayah */}
                  {isMultiAyah && (
                    <div className="flex items-center justify-center gap-2">
                      <span
                        style={{
                          backgroundColor: s.badgeBg,
                          borderColor: s.badgeBorder,
                          color: s.titleSecondary,
                        }}
                        className="text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full border"
                      >
                        আয়াত {localNumber(ayah.ayah, "bn")}
                      </span>
                    </div>
                  )}

                  {/* 4.A Full Arabic Verse (পুরো আরবি আয়াত) */}
                  {options.showFullArabic && arabicFullText && (
                    <div className={`w-full ${isWide ? "px-2 sm:px-6 max-w-4xl mx-auto" : "px-2 sm:px-6"}`}>
                      <p
                        dir="rtl"
                        style={{
                          color: s.fullArabicColor,
                          fontSize: options.arabicFontSize ? `${arabicPx}px` : undefined,
                          lineHeight: options.arabicFontSize ? `${Math.round(arabicPx * 1.82)}px` : undefined,
                        }}
                        className={`font-arabic text-center font-normal tracking-wide ${
                          !options.arabicFontSize
                            ? isWide
                              ? "leading-relaxed text-2xl sm:text-3xl"
                              : `leading-loose ${fonts.fullArabic}`
                            : ""
                        }`}
                      >
                        {arabicFullText}
                        <span
                          style={{
                            color: s.cornerColor,
                            fontSize: options.arabicFontSize ? `${Math.round(arabicPx * 0.75)}px` : undefined,
                          }}
                          className="inline-flex items-center justify-center mx-2 size-6 sm:size-7 text-xs sm:text-sm rounded-full border border-current font-arabic align-middle"
                        >
                          {localNumber(ayah.ayah, "ar") || ayah.ayah}
                        </span>
                      </p>
                    </div>
                  )}

                  {/* 4.B Word by Word Cards Grid (শব্দে শব্দে গ্রিড) */}
                  {options.showWbw && words.length > 0 && (
                    <div
                      dir="rtl"
                      className={`flex flex-wrap items-stretch justify-center ${
                        isWide
                          ? "gap-1.5 sm:gap-2 md:gap-2.5 py-0.5 max-w-5xl mx-auto"
                          : "gap-2 sm:gap-2.5 md:gap-3 py-1"
                      }`}
                    >
                      {words.map((w: any, wIdx: number) => {
                        const ar = (w.text_uthmani || w.arabic || w.text || "").trim();
                        const resolvedMeaning = resolveWordMeaning(w, ayah, options.wordByWordMode || "conventional", "bn");
                        const en = sanitize(w.translation_en || "");
                        const bn = sanitize(resolvedMeaning.text || w.translation_bn || "");

                        return (
                          <div
                            key={w.position || wIdx}
                            style={{
                              backgroundColor: s.wordCardBg,
                              borderColor: s.wordCardBorder,
                            }}
                            className={
                              isWide
                                ? "relative flex flex-col items-center justify-between text-center rounded-lg border px-2 sm:px-2.5 py-1.5 sm:py-2 shadow-2xs min-w-[62px] sm:min-w-[74px] max-w-[125px] transition-all"
                                : "relative flex flex-col items-center justify-between text-center rounded-xl border px-3 sm:px-3.5 py-2 sm:py-2.5 shadow-sm min-w-[70px] sm:min-w-[85px] max-w-[150px] transition-all"
                            }
                          >
                            {/* Word Index Indicator */}
                            {options.showWbwIndex && (
                              <span
                                style={{ color: s.wordIndexColor }}
                                className={`absolute font-mono font-semibold opacity-70 ${
                                  isWide
                                    ? "top-0.5 left-1 text-[8px] sm:text-[9px]"
                                    : "top-1 left-1.5 text-[9px]"
                                }`}
                                dir="ltr"
                              >
                                {w.position || wIdx + 1}
                              </span>
                            )}

                            {/* Arabic Word Script */}
                            <span
                              style={{
                                color: s.wordArabic,
                                fontSize: options.arabicFontSize ? `${Math.max(16, Math.round(arabicPx * 0.78))}px` : undefined,
                              }}
                              className={`font-arabic font-bold ${
                                !options.arabicFontSize
                                  ? isWide
                                    ? "leading-tight pb-0.5 text-xl sm:text-2xl"
                                    : `leading-normal pb-1 ${fonts.arabic}`
                                  : "pb-1"
                              }`}
                            >
                              {ar}
                            </span>

                            {/* English Word Meaning */}
                            {options.showWbwEn && en && (
                              <span
                                dir="ltr"
                                style={{
                                  color: s.wordEnglish,
                                  fontSize: options.englishFontSize ? `${Math.max(10, Math.round(englishPx * 0.85))}px` : undefined,
                                }}
                                className={`font-sans font-medium line-clamp-2 leading-tight tracking-tight pt-0.5 ${
                                  !options.englishFontSize
                                    ? isWide ? "text-[9px] sm:text-[10px]" : fonts.wbwEn
                                    : ""
                                }`}
                              >
                                {en}
                              </span>
                            )}

                            {/* Bengali Word Meaning */}
                            {options.showWbwBn && bn && (
                              <span
                                dir="ltr"
                                style={{
                                  color:
                                    (options.wordByWordMode === "scientific" || resolvedMeaning.mode === "scientific")
                                      ? (s.isDark ? "#38bdf8" : "#0284c7")
                                      : (options.wordByWordMode === "modern" || resolvedMeaning.mode === "modern")
                                      ? (s.isDark ? "#fbbf24" : "#d97706")
                                      : s.wordBengali,
                                  fontSize: options.banglaFontSize ? `${Math.max(11, Math.round(banglaPx * 0.85))}px` : undefined,
                                }}
                                className={`font-medium line-clamp-2 leading-tight ${
                                  !options.banglaFontSize
                                    ? isWide ? "pt-0.5 text-[10px] sm:text-[11px]" : `pt-1 ${fonts.wbwBn}`
                                    : "pt-0.5"
                                }`}
                              >
                                {bn}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 4.C Transliteration (উচ্চারণ) */}
                  {options.showTransliteration && ayah.transliteration && (
                    <div className={`px-4 ${isWide ? "py-0.5 max-w-4xl mx-auto" : "py-1"}`}>
                      <p
                        style={{ color: s.transliterationColor }}
                        className={`font-serif italic text-center tracking-wide leading-relaxed ${
                          isWide ? "text-[11px] sm:text-xs" : "text-xs sm:text-sm"
                        }`}
                      >
                        "{sanitize(ayah.transliteration)}"
                      </p>
                    </div>
                  )}

                  {/* 4.D Conventional Translation (প্রচলিত বা আক্ষরিক অনুবাদ) */}
                  {options.showConventionalBn && (ayah.conventional_bn || (ayah as any).translation_bn) && (
                    <div className={`space-y-1 ${isWide ? "px-3 sm:px-10 max-w-4xl mx-auto" : "space-y-1.5 px-3 sm:px-6"}`}>
                      <div className="flex items-center justify-center gap-2">
                        <span
                          style={{ color: s.translationLabel }}
                          className="text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase"
                        >
                          অনুবাদ • তাফসীর ইবনে কাসীর ও প্রচলিত
                        </span>
                      </div>
                      <p
                        style={{
                          color: s.translationBody,
                          fontSize: options.banglaFontSize ? `${banglaPx}px` : undefined,
                          lineHeight: options.banglaFontSize ? `${Math.round(banglaPx * 1.62)}px` : undefined,
                        }}
                        className={`font-serif text-center font-normal drop-shadow-2xs ${
                          !options.banglaFontSize
                            ? isWide ? "text-xs sm:text-sm leading-relaxed" : `leading-relaxed ${fonts.translation}`
                            : ""
                        }`}
                      >
                        "{sanitize(ayah.conventional_bn || (ayah as any).translation_bn)}"
                      </p>
                    </div>
                  )}

                  {/* 4.E Modern Translation (কুরআন অন্বেষা আধুনিক অনুবাদ) */}
                  {options.showModernBn && ayah.modern_translation_bn && (
                    <div className={`space-y-1 ${isWide ? "px-3 sm:px-10 max-w-4xl mx-auto" : "space-y-1.5 px-3 sm:px-6"}`}>
                      <div className="flex items-center justify-center gap-2">
                        <span
                          style={{ color: s.translationLabel }}
                          className="text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase"
                        >
                          অনুবাদ • কুরআন অন্বেষা
                        </span>
                      </div>
                      <p
                        style={{
                          color: s.translationBody,
                          fontSize: options.banglaFontSize ? `${banglaPx}px` : undefined,
                          lineHeight: options.banglaFontSize ? `${Math.round(banglaPx * 1.62)}px` : undefined,
                        }}
                        className={`text-center font-normal drop-shadow-2xs ${
                          !options.banglaFontSize
                            ? isWide ? "text-xs sm:text-sm leading-relaxed" : `leading-relaxed ${fonts.translation}`
                            : ""
                        }`}
                      >
                        "{sanitize(ayah.modern_translation_bn)}"
                      </p>
                    </div>
                  )}

                  {/* 4.F Scientific Translation (বৈজ্ঞানিক অনুবাদ - বাংলা) */}
                  {options.showScientificBn && (ayah as any).scientific_translation_bn && (
                    <div
                      style={{
                        backgroundColor: s.scientificCardBg,
                        borderColor: s.scientificCardBorder,
                      }}
                      className={
                        isWide
                          ? "rounded-xl border p-2 sm:p-2.5 text-center space-y-1 mx-2 sm:mx-8 shadow-xs max-w-4xl w-full"
                          : "rounded-2xl border p-3.5 sm:p-4 text-center space-y-1.5 mx-2 sm:mx-6 shadow-md"
                      }
                    >
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="text-xs">⚛️</span>
                        <span
                          style={{ color: s.scientificLabel }}
                          className="text-[10px] sm:text-[11px] font-bold tracking-wide"
                        >
                          বিজ্ঞানভিত্তিক অনুবাদ (Cosmic & Scientific Context)
                        </span>
                      </div>
                      <p
                        style={{
                          color: s.scientificBody,
                          fontSize: options.banglaFontSize ? `${banglaPx}px` : undefined,
                          lineHeight: options.banglaFontSize ? `${Math.round(banglaPx * 1.62)}px` : undefined,
                        }}
                        className={`text-center italic ${
                          !options.banglaFontSize
                            ? isWide ? "text-xs sm:text-sm leading-relaxed" : `leading-relaxed ${fonts.translation}`
                            : ""
                        }`}
                      >
                        "{sanitize((ayah as any).scientific_translation_bn)}"
                      </p>
                    </div>
                  )}

                  {/* 4.G Scientific Translation (English) */}
                  {options.showScientificEn && (ayah as any).scientific_translation_en && (
                    <div
                      style={{
                        backgroundColor: s.scientificCardBg,
                        borderColor: s.scientificCardBorder,
                      }}
                      className={
                        isWide
                          ? "rounded-xl border p-2 sm:p-2.5 text-center space-y-1 mx-2 sm:mx-8 shadow-xs max-w-4xl w-full font-sans"
                          : "rounded-2xl border p-3.5 sm:p-4 text-center space-y-1.5 mx-2 sm:mx-6 shadow-md font-sans"
                      }
                    >
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="text-xs">🔬</span>
                        <span
                          style={{ color: s.scientificLabel }}
                          className="text-[10px] sm:text-[11px] font-bold tracking-wide uppercase"
                        >
                          Scientific Translation (English)
                        </span>
                      </div>
                      <p
                        style={{
                          color: s.scientificBody,
                          fontSize: options.englishFontSize ? `${englishPx}px` : undefined,
                          lineHeight: options.englishFontSize ? `${Math.round(englishPx * 1.55)}px` : undefined,
                        }}
                        className={`text-center italic ${
                          !options.englishFontSize
                            ? isWide ? "text-xs sm:text-sm leading-relaxed" : `leading-relaxed ${fonts.translation}`
                            : ""
                        }`}
                      >
                        "{sanitize((ayah as any).scientific_translation_en)}"
                      </p>
                    </div>
                  )}

                  {/* 4.H English: Sahih International */}
                  {options.showEnglishSahih && (ayah.english_translations?.sahih_international || (ayah as any).translation_en) && (
                    <div className={`space-y-1 ${isWide ? "px-3 sm:px-10 max-w-4xl mx-auto font-sans" : "px-3 sm:px-6 font-sans"}`}>
                      <div className="flex items-center justify-center gap-2">
                        <span
                          style={{ color: s.translationLabel }}
                          className="text-[10px] font-semibold tracking-wider uppercase font-mono"
                        >
                          Sahih International
                        </span>
                      </div>
                      <p
                        style={{
                          color: s.translationBody,
                          fontSize: options.englishFontSize ? `${englishPx}px` : undefined,
                          lineHeight: options.englishFontSize ? `${Math.round(englishPx * 1.55)}px` : undefined,
                        }}
                        className={`text-center font-normal ${
                          !options.englishFontSize
                            ? isWide ? "text-xs sm:text-sm leading-relaxed" : `leading-relaxed ${fonts.translation}`
                            : ""
                        }`}
                      >
                        "{sanitize(ayah.english_translations?.sahih_international || (ayah as any).translation_en)}"
                      </p>
                    </div>
                  )}

                  {/* 4.I Meta Theme Context */}
                  {options.showThemeMeta && (ayah.meta_bn || (ayah as any).metadata?.theme) && (
                    <div className="flex items-center justify-center gap-2 text-center">
                      <span
                        style={{ color: s.cornerColor }}
                        className="text-[10px] sm:text-[11px] font-medium opacity-90"
                      >
                        ✦ বিষয়বস্তু: {sanitize(ayah.meta_bn || (ayah as any).metadata?.theme)}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* BOTTOM DECORATIVE DIVIDER */}
          <div
            className={`flex items-center justify-center gap-3 ${
              isWide ? "w-2/5 max-w-xs pt-0.5" : "w-4/5 max-w-md pt-2"
            }`}
          >
            <div style={{ backgroundColor: s.dividerColor }} className="h-[1px] flex-1" />
            <span style={{ color: s.cornerColor }} className="text-xs">❖ ─── ✦ ─── ❖</span>
            <div style={{ backgroundColor: s.dividerColor }} className="h-[1px] flex-1" />
          </div>

          {/* [5] FOOTER: WEBSITE WATERMARK & SIGNATURE */}
          <div
            className={`w-full flex flex-col sm:flex-row items-center justify-between gap-2 ${
              isWide ? "pt-0.5 px-3 sm:px-6" : "pt-1 px-4 sm:px-6"
            }`}
          >
            {/* Left Watermark / Website source */}
            {options.showWatermark ? (
              <div
                style={{ color: s.footerText }}
                className="flex items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-wide"
              >
                <span>শব্দার্থ ও অনুবাদ: quraan.bd</span>
              </div>
            ) : (
              <div />
            )}

            {/* Right Signature / Custom Name */}
            {options.showSignature && options.signatureText && (
              <div
                style={{
                  color: s.signatureColor,
                  fontFamily: "'Playfair Display', 'Brush Script MT', Georgia, cursive",
                }}
                className={
                  isWide
                    ? "text-sm sm:text-base font-bold italic tracking-wide select-none"
                    : "text-base sm:text-lg font-bold italic tracking-wide select-none"
                }
              >
                {options.signatureText}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

AyahPhotoCard.displayName = "AyahPhotoCard";

import React, { forwardRef } from "react";
import type { SurahMeta } from "@/lib/quranSearchEngine";
import type { QuranAyah } from "@/routes/surah.$id";
import { localNumber } from "@/lib/quran";

export type LitePhotocardTheme = "obsidian" | "emerald" | "parchment" | "midnight" | "minimal";
export type LitePhotocardRatio = "story" | "square" | "landscape";
export type LiteTranslationMode = "modern" | "conventional" | "scientific" | "english";

export interface LitePhotocardOptions {
  theme: LitePhotocardTheme;
  ratio: LitePhotocardRatio;
  fontSize: "sm" | "md" | "lg";
  translationMode: LiteTranslationMode;
  showBismillah: boolean;
  showTransliteration: boolean;
  showWatermark: boolean;
}

export interface AyahPhotoCardLiteProps {
  surahMeta: SurahMeta;
  ayah: QuranAyah;
  options: LitePhotocardOptions;
  scale?: number;
}

// Visual themes for the Lite photocard
const LITE_THEMES: Record<
  LitePhotocardTheme,
  {
    name: string;
    bgGradient: string;
    outerBorder: string;
    innerBorder: string;
    cornerColor: string;
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    bismillahColor: string;
    surahTitleColor: string;
    ayahNumberColor: string;
    arabicTextColor: string;
    arabicGlow?: string;
    transliterationColor: string;
    translationTextColor: string;
    translationTagColor: string;
    translationTagBg: string;
    footerTextColor: string;
    footerBorderColor: string;
    watermarkOpacity: number;
    isDark: boolean;
  }
> = {
  obsidian: {
    name: "লাক্সারি গোল্ড",
    bgGradient: "radial-gradient(circle at 50% 25%, #181c24 0%, #0d1017 55%, #050608 100%)",
    outerBorder: "#d4af37",
    innerBorder: "rgba(212, 175, 55, 0.4)",
    cornerColor: "#e6c86e",
    badgeBg: "rgba(24, 28, 36, 0.9)",
    badgeBorder: "rgba(212, 175, 55, 0.6)",
    badgeText: "#fef3c7",
    bismillahColor: "#ecd599",
    surahTitleColor: "#fafafa",
    ayahNumberColor: "#e6c86e",
    arabicTextColor: "#ffffff",
    arabicGlow: "drop-shadow(0 2px 8px rgba(212,175,55,0.25))",
    transliterationColor: "#e0c78a",
    translationTextColor: "#f4f4f5",
    translationTagColor: "#d4af37",
    translationTagBg: "rgba(212, 175, 55, 0.12)",
    footerTextColor: "rgba(212, 175, 55, 0.85)",
    footerBorderColor: "rgba(212, 175, 55, 0.25)",
    watermarkOpacity: 0.05,
    isDark: true,
  },
  emerald: {
    name: "এমেরাল্ড গ্রিন",
    bgGradient: "radial-gradient(circle at 50% 25%, #0d382c 0%, #06281e 55%, #021711 100%)",
    outerBorder: "#cba358",
    innerBorder: "rgba(203, 163, 88, 0.45)",
    cornerColor: "#d8b467",
    badgeBg: "rgba(7, 48, 36, 0.9)",
    badgeBorder: "rgba(216, 180, 103, 0.65)",
    badgeText: "#fef3c7",
    bismillahColor: "#fef9e7",
    surahTitleColor: "#fdf8e2",
    ayahNumberColor: "#d6bc7f",
    arabicTextColor: "#ffffff",
    arabicGlow: "drop-shadow(0 2px 8px rgba(203,163,88,0.2))",
    transliterationColor: "#e6d5a8",
    translationTextColor: "#f5fdf9",
    translationTagColor: "#d8b467",
    translationTagBg: "rgba(203, 163, 88, 0.15)",
    footerTextColor: "rgba(203, 163, 88, 0.85)",
    footerBorderColor: "rgba(203, 163, 88, 0.25)",
    watermarkOpacity: 0.05,
    isDark: true,
  },
  parchment: {
    name: "মুসহাফ সেপিয়া",
    bgGradient: "radial-gradient(circle at 50% 25%, #fdf9f0 0%, #f6efe0 55%, #eae0ca 100%)",
    outerBorder: "#9a7336",
    innerBorder: "rgba(154, 115, 54, 0.4)",
    cornerColor: "#9a7336",
    badgeBg: "rgba(253, 249, 240, 0.95)",
    badgeBorder: "rgba(154, 115, 54, 0.55)",
    badgeText: "#422e11",
    bismillahColor: "#674818",
    surahTitleColor: "#261909",
    ayahNumberColor: "#785623",
    arabicTextColor: "#1c1409",
    transliterationColor: "#6c4d1d",
    translationTextColor: "#1c150c",
    translationTagColor: "#785623",
    translationTagBg: "rgba(120, 86, 35, 0.1)",
    footerTextColor: "rgba(103, 72, 24, 0.8)",
    footerBorderColor: "rgba(154, 115, 54, 0.25)",
    watermarkOpacity: 0.04,
    isDark: false,
  },
  midnight: {
    name: "রয়্যাল মিডনাইট",
    bgGradient: "radial-gradient(circle at 50% 25%, #0f1f38 0%, #091322 55%, #030810 100%)",
    outerBorder: "#e0b868",
    innerBorder: "rgba(224, 184, 104, 0.4)",
    cornerColor: "#ebd08f",
    badgeBg: "rgba(15, 31, 56, 0.9)",
    badgeBorder: "rgba(224, 184, 104, 0.6)",
    badgeText: "#fef8ea",
    bismillahColor: "#faedd0",
    surahTitleColor: "#ffffff",
    ayahNumberColor: "#ebd08f",
    arabicTextColor: "#ffffff",
    arabicGlow: "drop-shadow(0 2px 8px rgba(224,184,104,0.25))",
    transliterationColor: "#e6cf9c",
    translationTextColor: "#f1f5f9",
    translationTagColor: "#e0b868",
    translationTagBg: "rgba(224, 184, 104, 0.15)",
    footerTextColor: "rgba(224, 184, 104, 0.85)",
    footerBorderColor: "rgba(224, 184, 104, 0.25)",
    watermarkOpacity: 0.05,
    isDark: true,
  },
  minimal: {
    name: "মিনিমাল হোয়াইট",
    bgGradient: "radial-gradient(circle at 50% 20%, #ffffff 0%, #fcfbf9 60%, #f4f2ee 100%)",
    outerBorder: "#b89047",
    innerBorder: "rgba(184, 144, 71, 0.35)",
    cornerColor: "#b89047",
    badgeBg: "#ffffff",
    badgeBorder: "rgba(184, 144, 71, 0.5)",
    badgeText: "#3f3f46",
    bismillahColor: "#856024",
    surahTitleColor: "#18181b",
    ayahNumberColor: "#856024",
    arabicTextColor: "#09090b",
    transliterationColor: "#52525b",
    translationTextColor: "#27272a",
    translationTagColor: "#856024",
    translationTagBg: "rgba(133, 96, 36, 0.08)",
    footerTextColor: "rgba(113, 113, 122, 0.9)",
    footerBorderColor: "rgba(184, 144, 71, 0.2)",
    watermarkOpacity: 0.03,
    isDark: false,
  },
};

// Font size scales for Lite card
const FONT_SIZES = {
  sm: {
    bismillah: "text-xl sm:text-2xl",
    arabic: "text-2xl sm:text-3xl",
    transliteration: "text-xs sm:text-sm",
    translation: "text-sm sm:text-base",
  },
  md: {
    bismillah: "text-2xl sm:text-3xl",
    arabic: "text-3xl sm:text-4xl",
    transliteration: "text-sm sm:text-base",
    translation: "text-base sm:text-lg",
  },
  lg: {
    bismillah: "text-3xl sm:text-4xl",
    arabic: "text-4xl sm:text-5xl",
    transliteration: "text-base sm:text-lg",
    translation: "text-lg sm:text-xl",
  },
};

// Clean helper to sanitize html and footnote brackets
function cleanText(text?: string): string {
  if (!text) return "";
  return text
    .replace(/<[^>]*>/g, "")
    .replace(/\[\d+\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const AyahPhotoCardLite = forwardRef<HTMLDivElement, AyahPhotoCardLiteProps>(
  ({ surahMeta, ayah, options, scale = 1 }, ref) => {
    const t = LITE_THEMES[options.theme] || LITE_THEMES.obsidian;
    const fonts = FONT_SIZES[options.fontSize] || FONT_SIZES.md;

    // Full Arabic Text
    const arabicText =
      ayah.text_uthmani ||
      ayah.words?.map((w) => w.text_uthmani).join(" ") ||
      "";

    // Determine Translation Content & Label
    let translationBody = "";
    let translationLabel = "অনুবাদ • কুরআন অন্বেষা";

    switch (options.translationMode) {
      case "conventional":
        translationBody = cleanText(ayah.conventional_bn || (ayah as any).translation_bn);
        translationLabel = "অনুবাদ • তাফসীর ইবনে কাসীর ও প্রচলিত";
        break;
      case "scientific":
        translationBody = cleanText(
          (ayah as any).scientific_translation_bn ||
            ayah.modern_translation_bn ||
            ayah.conventional_bn
        );
        translationLabel = "বিজ্ঞানভিত্তিক অনুবাদ ও তাদাব্বুর";
        break;
      case "english":
        translationBody = cleanText(
          (ayah as any).english_translations?.sahih_international ||
            (ayah as any).translation_en ||
            ayah.conventional_en
        );
        translationLabel = "English Translation • Sahih International";
        break;
      case "modern":
      default:
        translationBody = cleanText(
          ayah.modern_translation_bn || ayah.conventional_bn || (ayah as any).translation_bn
        );
        translationLabel = "অনুবাদ • কুরআন অন্বেষা";
        break;
    }

    // Ratio container dimensions
    let containerRatioClasses = "max-w-[720px] aspect-square";
    let paddingClasses = "p-7 sm:p-10 md:p-12";
    if (options.ratio === "story") {
      containerRatioClasses = "max-w-[540px] aspect-[9/16]";
      paddingClasses = "p-6 sm:p-9 md:p-10";
    } else if (options.ratio === "landscape") {
      containerRatioClasses = "max-w-[960px] aspect-[16/9]";
      paddingClasses = "p-6 sm:p-8 md:p-10";
    }

    const ayahNumBn = localNumber(ayah.ayah, "bn");
    const surahIdBn = localNumber(surahMeta.id, "bn");

    return (
      <div
        ref={ref}
        style={{
          background: t.bgGradient,
          borderColor: t.outerBorder,
          fontFamily:
            "'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: "top center",
        }}
        className={`relative w-full mx-auto shadow-2xl overflow-hidden select-none rounded-[28px] sm:rounded-[32px] border-[3.5px] sm:border-[4px] flex flex-col justify-between ${containerRatioClasses} ${paddingClasses}`}
      >
        {/* Subtle Islamic 8-Point Star Geometry Watermark Background */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{ opacity: t.watermarkOpacity }}
        >
          <svg className="w-[1000px] h-[1000px]" viewBox="0 0 100 100" fill="currentColor">
            <polygon points="50,0 63,35 100,50 63,65 50,100 37,65 0,50 37,35" />
            <polygon points="50,5 61,37 95,50 61,63 50,95 39,63 5,50 39,37" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Inner Decorative Gold Frame */}
        <div
          style={{ borderColor: t.innerBorder }}
          className="pointer-events-none absolute inset-3 sm:inset-4 md:inset-5 rounded-[20px] sm:rounded-[24px] border-[1.2px]"
        />

        {/* Corner 1: Top-Left */}
        <svg
          style={{ color: t.cornerColor }}
          className="pointer-events-none absolute top-4 sm:top-5 left-4 sm:left-5 size-7 sm:size-9"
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
          style={{ color: t.cornerColor }}
          className="pointer-events-none absolute top-4 sm:top-5 right-4 sm:right-5 size-7 sm:size-9"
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
          style={{ color: t.cornerColor }}
          className="pointer-events-none absolute bottom-4 sm:bottom-5 left-4 sm:left-5 size-7 sm:size-9"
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
          style={{ color: t.cornerColor }}
          className="pointer-events-none absolute bottom-4 sm:bottom-5 right-4 sm:right-5 size-7 sm:size-9"
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M36 4 L36 32 Q36 36 32 36 L4 36 M36 24 Q24 24 24 36 M36 16 Q16 16 16 36 M30 30 L26 34 M34 26 L30 30" />
          <circle cx="33" cy="33" r="2" fill="currentColor" />
        </svg>

        {/* 1. TOP HEADER: Surah Metadata & Badge */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center text-center pt-1 sm:pt-2">
          {/* Surah Name in Arabic & Bengali */}
          <div
            style={{
              backgroundColor: t.badgeBg,
              borderColor: t.badgeBorder,
            }}
            className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full border shadow-sm backdrop-blur-sm"
          >
            <span
              style={{ color: t.surahTitleColor }}
              className="text-xs sm:text-sm font-bold tracking-tight"
            >
              {surahMeta.name_bn}
            </span>
            <span style={{ color: t.cornerColor }} className="text-xs opacity-60">
              •
            </span>
            <span
              style={{ color: t.ayahNumberColor }}
              className="font-arabic font-bold text-base sm:text-lg leading-none"
              dir="rtl"
            >
              {surahMeta.name_ar}
            </span>
            <span style={{ color: t.cornerColor }} className="text-xs opacity-60">
              •
            </span>
            <span
              style={{ color: t.badgeText }}
              className="text-xs sm:text-sm font-semibold font-mono"
            >
              {surahIdBn}:{ayahNumBn}
            </span>
          </div>

          {/* Optional Bismillah */}
          {options.showBismillah && (
            <div className="mt-3 sm:mt-4 text-center">
              <p
                style={{ color: t.bismillahColor }}
                className={`font-arabic font-normal tracking-wide drop-shadow-xs ${fonts.bismillah}`}
                dir="rtl"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            </div>
          )}
        </div>

        {/* 2. CENTER BODY: Arabic Verse & Translation */}
        <div className="relative z-10 my-auto py-4 sm:py-6 flex flex-col items-center justify-center text-center space-y-4 sm:space-y-6">
          {/* Full Arabic Ayah */}
          <div className="w-full px-2 sm:px-6">
            <p
              dir="rtl"
              style={{
                color: t.arabicTextColor,
                filter: t.arabicGlow,
              }}
              className={`font-arabic text-center font-normal leading-[1.8] sm:leading-[1.9] tracking-wide ${fonts.arabic}`}
            >
              {arabicText}
              <span
                style={{ color: t.ayahNumberColor }}
                className="inline-block mx-2 font-arabic text-2xl sm:text-3xl align-middle"
              >
                ۝{localNumber(ayah.ayah, "ar")}
              </span>
            </p>
          </div>

          {/* Optional Transliteration */}
          {options.showTransliteration && ayah.transliteration && (
            <div className="w-full max-w-xl px-4">
              <p
                style={{ color: t.transliterationColor }}
                className={`font-serif italic text-center font-medium tracking-wide leading-relaxed ${fonts.transliteration}`}
              >
                "{cleanText(ayah.transliteration)}"
              </p>
            </div>
          )}

          {/* Translation Tag & Body */}
          {translationBody && (
            <div className="w-full max-w-2xl px-2 sm:px-6 space-y-2">
              <div className="flex items-center justify-center">
                <span
                  style={{
                    color: t.translationTagColor,
                    backgroundColor: t.translationTagBg,
                    borderColor: t.innerBorder,
                  }}
                  className="text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-full border"
                >
                  {translationLabel}
                </span>
              </div>
              <p
                style={{ color: t.translationTextColor }}
                className={`font-serif text-center font-normal leading-relaxed drop-shadow-2xs ${fonts.translation}`}
              >
                "{translationBody}"
              </p>
            </div>
          )}
        </div>

        {/* 3. BOTTOM FOOTER: Clean Minimal Watermark */}
        <div
          style={{ borderColor: t.footerBorderColor }}
          className="relative z-10 w-full pt-2.5 sm:pt-3 border-t flex items-center justify-between text-xs font-sans px-1"
        >
          <div className="flex items-center gap-1.5">
            <span
              style={{ color: t.cornerColor }}
              className="size-5 rounded-full border border-current flex items-center justify-center font-bold text-[10px]"
            >
              ق
            </span>
            <span
              style={{ color: t.footerTextColor }}
              className="font-semibold tracking-tight text-[11px] sm:text-xs"
            >
              কুরআন অন্বেষা
            </span>
          </div>

          <span
            style={{ color: t.footerTextColor }}
            className="font-mono text-[10px] sm:text-[11px] opacity-80"
          >
            quraan.bd
          </span>
        </div>
      </div>
    );
  }
);

AyahPhotoCardLite.displayName = "AyahPhotoCardLite";

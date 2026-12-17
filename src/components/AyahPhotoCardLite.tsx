import React, { forwardRef } from "react";
import type { SurahMeta } from "@/lib/quranSearchEngine";
import type { QuranAyah } from "@/components/SurahReaderClient";
import { localNumber } from "@/lib/quran";

export type LitePhotocardTheme = "obsidian" | "emerald" | "parchment" | "midnight" | "minimal";
export type LitePhotocardRatio = "story" | "square" | "landscape";
export type LiteTranslationMode = "modern" | "conventional" | "scientific" | "english";

export interface LitePhotocardOptions {
  theme: LitePhotocardTheme;
  ratio: LitePhotocardRatio;
  fontSize: "sm" | "md" | "lg";
  arabicFontSize?: number;
  banglaFontSize?: number;
  englishFontSize?: number;
  showArabic: boolean;
  showTranslation: boolean;
  translationMode: LiteTranslationMode;
  showEnglishAlso: boolean;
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
    translationCardBg: string;
    translationCardBorder: string;
    translationTextColor: string;
    translationTagColor: string;
    translationTagBg: string;
    englishTextColor: string;
    footerTextColor: string;
    footerBorderColor: string;
    watermarkOpacity: number;
    isDark: boolean;
  }
> = {
  obsidian: {
    name: "লাক্সারি গোল্ড",
    bgGradient: "radial-gradient(ellipse at 50% 20%, #171b22 0%, #0d1017 55%, #050608 100%)",
    outerBorder: "#d4af37",
    innerBorder: "rgba(212, 175, 55, 0.4)",
    cornerColor: "#e6c86e",
    badgeBg: "rgba(24, 28, 36, 0.95)",
    badgeBorder: "rgba(212, 175, 55, 0.6)",
    badgeText: "#fef3c7",
    bismillahColor: "#ecd599",
    surahTitleColor: "#fafafa",
    ayahNumberColor: "#e6c86e",
    arabicTextColor: "#ffffff",
    arabicGlow: "drop-shadow(0 2px 8px rgba(212,175,55,0.25))",
    transliterationColor: "#e0c78a",
    translationCardBg: "rgba(23, 27, 34, 0.65)",
    translationCardBorder: "rgba(212, 175, 55, 0.3)",
    translationTextColor: "#f4f4f5",
    translationTagColor: "#d4af37",
    translationTagBg: "rgba(212, 175, 55, 0.15)",
    englishTextColor: "#d1d5db",
    footerTextColor: "rgba(212, 175, 55, 0.9)",
    footerBorderColor: "rgba(212, 175, 55, 0.3)",
    watermarkOpacity: 0.05,
    isDark: true,
  },
  emerald: {
    name: "এমেরাল্ড গ্রিন",
    bgGradient: "radial-gradient(ellipse at 50% 20%, #0d382c 0%, #06281e 55%, #021711 100%)",
    outerBorder: "#cba358",
    innerBorder: "rgba(203, 163, 88, 0.45)",
    cornerColor: "#d8b467",
    badgeBg: "rgba(7, 48, 36, 0.95)",
    badgeBorder: "rgba(216, 180, 103, 0.65)",
    badgeText: "#fef3c7",
    bismillahColor: "#fef9e7",
    surahTitleColor: "#fdf8e2",
    ayahNumberColor: "#d6bc7f",
    arabicTextColor: "#ffffff",
    arabicGlow: "drop-shadow(0 2px 8px rgba(203,163,88,0.2))",
    transliterationColor: "#e6d5a8",
    translationCardBg: "rgba(6, 40, 30, 0.65)",
    translationCardBorder: "rgba(216, 180, 103, 0.3)",
    translationTextColor: "#f5fdf9",
    translationTagColor: "#d8b467",
    translationTagBg: "rgba(203, 163, 88, 0.18)",
    englishTextColor: "#cbd5e1",
    footerTextColor: "rgba(203, 163, 88, 0.9)",
    footerBorderColor: "rgba(203, 163, 88, 0.3)",
    watermarkOpacity: 0.05,
    isDark: true,
  },
  parchment: {
    name: "মুসহাফ সেপিয়া",
    bgGradient: "radial-gradient(ellipse at 50% 20%, #fdf9f0 0%, #f6efe0 55%, #eae0ca 100%)",
    outerBorder: "#9a7336",
    innerBorder: "rgba(154, 115, 54, 0.4)",
    cornerColor: "#9a7336",
    badgeBg: "rgba(253, 249, 240, 0.98)",
    badgeBorder: "rgba(154, 115, 54, 0.55)",
    badgeText: "#422e11",
    bismillahColor: "#674818",
    surahTitleColor: "#261909",
    ayahNumberColor: "#785623",
    arabicTextColor: "#1c1409",
    transliterationColor: "#6c4d1d",
    translationCardBg: "rgba(245, 237, 220, 0.7)",
    translationCardBorder: "rgba(154, 115, 54, 0.3)",
    translationTextColor: "#1c150c",
    translationTagColor: "#785623",
    translationTagBg: "rgba(120, 86, 35, 0.12)",
    englishTextColor: "#4b3619",
    footerTextColor: "rgba(103, 72, 24, 0.85)",
    footerBorderColor: "rgba(154, 115, 54, 0.3)",
    watermarkOpacity: 0.04,
    isDark: false,
  },
  midnight: {
    name: "রয়্যাল মিডনাইট",
    bgGradient: "radial-gradient(ellipse at 50% 20%, #0f1f38 0%, #091322 55%, #030810 100%)",
    outerBorder: "#e0b868",
    innerBorder: "rgba(224, 184, 104, 0.4)",
    cornerColor: "#ebd08f",
    badgeBg: "rgba(15, 31, 56, 0.95)",
    badgeBorder: "rgba(224, 184, 104, 0.6)",
    badgeText: "#fef8ea",
    bismillahColor: "#faedd0",
    surahTitleColor: "#ffffff",
    ayahNumberColor: "#ebd08f",
    arabicTextColor: "#ffffff",
    arabicGlow: "drop-shadow(0 2px 8px rgba(224,184,104,0.25))",
    transliterationColor: "#e6cf9c",
    translationCardBg: "rgba(12, 25, 45, 0.65)",
    translationCardBorder: "rgba(224, 184, 104, 0.3)",
    translationTextColor: "#f1f5f9",
    translationTagColor: "#e0b868",
    translationTagBg: "rgba(224, 184, 104, 0.18)",
    englishTextColor: "#cbd5e1",
    footerTextColor: "rgba(224, 184, 104, 0.9)",
    footerBorderColor: "rgba(224, 184, 104, 0.3)",
    watermarkOpacity: 0.05,
    isDark: true,
  },
  minimal: {
    name: "মিনিমাল হোয়াইট",
    bgGradient: "radial-gradient(ellipse at 50% 20%, #ffffff 0%, #fcfbf9 60%, #f4f2ee 100%)",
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
    translationCardBg: "rgba(244, 242, 238, 0.7)",
    translationCardBorder: "rgba(184, 144, 71, 0.25)",
    translationTextColor: "#27272a",
    translationTagColor: "#856024",
    translationTagBg: "rgba(133, 96, 36, 0.1)",
    englishTextColor: "#4b5563",
    footerTextColor: "rgba(113, 113, 122, 0.9)",
    footerBorderColor: "rgba(184, 144, 71, 0.25)",
    watermarkOpacity: 0.03,
    isDark: false,
  },
};

// Font size scales for Lite card
const FONT_SIZES = {
  sm: {
    bismillah: "text-lg sm:text-xl",
    arabic: "text-xl sm:text-2xl",
    transliteration: "text-xs sm:text-sm",
    translation: "text-xs sm:text-sm",
  },
  md: {
    bismillah: "text-xl sm:text-2xl",
    arabic: "text-2xl sm:text-3xl",
    transliteration: "text-xs sm:text-sm",
    translation: "text-sm sm:text-base",
  },
  lg: {
    bismillah: "text-2xl sm:text-3xl",
    arabic: "text-3xl sm:text-4xl",
    transliteration: "text-sm sm:text-base",
    translation: "text-base sm:text-lg",
  },
};

// Clean helper to sanitize html and footnote brackets
function cleanText(text?: any): string {
  if (!text || typeof text !== "string") return "";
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

    // Full Arabic Text
    const arabicText =
      cleanText(ayah.text_uthmani) ||
      ayah.words?.map((w) => w.text_uthmani).filter(Boolean).join(" ") ||
      "";

    // 1. Resolve All Translations with 100% Guaranteed Fallbacks
    const conventionalText =
      cleanText(ayah.conventional_bn) || cleanText((ayah as any).translation_bn);

    const modernText = cleanText(ayah.modern_translation_bn);
    const scientificText = cleanText((ayah as any).scientific_translation_bn);

    const englishText =
      cleanText((ayah as any).english_translations?.sahih_international) ||
      cleanText((ayah as any).translation_en) ||
      cleanText(ayah.conventional_en);

    // 2. Select primary translation body & label
    let translationBody = "";
    let translationLabel = "অনুবাদ • কুরআন অন্বেষা";

    switch (options.translationMode) {
      case "conventional":
        translationBody = conventionalText;
        translationLabel = "অনুবাদ • তাফসীর ইবনে কাসীর ও প্রচলিত";
        break;
      case "scientific":
        if (scientificText) {
          translationBody = scientificText;
          translationLabel = "বিজ্ঞানভিত্তিক অনুবাদ ও তাদাব্বুর";
        } else if (modernText) {
          translationBody = modernText;
          translationLabel = "অনুবাদ • কুরআন অন্বেষা (বিজ্ঞানভিত্তিক সংস্করণ অপ্রতুল)";
        } else {
          translationBody = conventionalText;
          translationLabel = "অনুবাদ • প্রচলিত (বিজ্ঞানভিত্তিক সংস্করণ অপ্রতুল)";
        }
        break;
      case "english":
        translationBody = englishText;
        translationLabel = "English Translation • Sahih International";
        break;
      case "modern":
      default:
        if (modernText) {
          translationBody = modernText;
          translationLabel = "অনুবাদ • কুরআন অন্বেষা";
        } else {
          translationBody = conventionalText;
          translationLabel = "অনুবাদ • তাফসীর ইবনে কাসীর ও প্রচলিত";
        }
        break;
    }

    // Secondary English translation if requested
    const showSecondaryEnglish =
      options.showEnglishAlso &&
      options.translationMode !== "english" &&
      Boolean(englishText);

    // Dynamic Sizing Constraints: NEVER rigidly clip with overflow-hidden
    // We use min-h with auto height so all text is 100% visible and unclipped
    let containerClasses = "max-w-[700px] min-h-[520px]";
    let paddingClasses = "p-5 sm:p-7 md:p-8";

    if (options.ratio === "story") {
      containerClasses = "max-w-[500px] min-h-[720px]";
      paddingClasses = "p-6 sm:p-8 md:p-9";
    } else if (options.ratio === "landscape") {
      containerClasses = "max-w-[880px] min-h-[440px]";
      paddingClasses = "p-5 sm:p-7 md:p-8";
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
            "'Quran Sans Latin', 'Bornomala', 'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: "top center",
        }}
        className={`relative w-full mx-auto shadow-2xl select-none rounded-[28px] sm:rounded-[32px] border-[3.5px] sm:border-[4px] flex flex-col justify-between h-auto gap-4 sm:gap-6 ${containerClasses} ${paddingClasses}`}
      >
        {/* Subtle Islamic Circular Concentric Geometry Watermark Background */}
        {options.showWatermark && (
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            style={{ opacity: t.watermarkOpacity }}
          >
            <svg className="w-[900px] h-[900px]" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.35" />
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1.5 2" />
              <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.35" strokeDasharray="1 2" />
              <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="0.45" />
              <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 1.5" />
            </svg>
          </div>
        )}

        {/* Inner Decorative Gold Frame */}
        <div
          style={{ borderColor: t.innerBorder }}
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 md:inset-4 rounded-[20px] sm:rounded-[24px] border-[1.2px]"
        />

        {/* Corner 1: Top-Left */}
        <svg
          style={{ color: t.cornerColor }}
          className="pointer-events-none absolute top-3 sm:top-4 left-3 sm:left-4 size-6 sm:size-7"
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
          className="pointer-events-none absolute top-3 sm:top-4 right-3 sm:right-4 size-6 sm:size-7"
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
          className="pointer-events-none absolute bottom-3 sm:bottom-4 left-3 sm:left-4 size-6 sm:size-7"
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
          className="pointer-events-none absolute bottom-3 sm:bottom-4 right-3 sm:right-4 size-6 sm:size-7"
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M36 4 L36 32 Q36 36 32 36 L4 36 M36 24 Q24 24 24 36 M36 16 Q16 16 16 36 M30 30 L26 34 M34 26 L30 30" />
          <circle cx="33" cy="33" r="2" fill="currentColor" />
        </svg>

        {/* 1. TOP HEADER: Surah Metadata & Badge */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center text-center pt-1">
          {/* Surah Name in Arabic & Bengali */}
          <div
            style={{
              backgroundColor: t.badgeBg,
              borderColor: t.badgeBorder,
            }}
            className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full border shadow-sm backdrop-blur-sm"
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
          {options.showBismillah && (options.showArabic !== false) && (
            <div className="mt-2.5 sm:mt-3 text-center">
              <p
                style={{
                  color: t.bismillahColor,
                  fontSize: `${Math.round(arabicPx * 0.82)}px`,
                }}
                className="font-arabic font-normal tracking-wide drop-shadow-xs"
                dir="rtl"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰনِ الرَّحِيمِ
              </p>
            </div>
          )}
        </div>

        {/* 2. CENTER BODY: Arabic Verse & Translation */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center text-center space-y-3.5 sm:space-y-4 my-auto">
          {/* Full Arabic Ayah */}
          {(options.showArabic !== false) && (
            <div className="w-full px-2 sm:px-4">
              <p
                dir="rtl"
                style={{
                  color: t.arabicTextColor,
                  filter: t.arabicGlow,
                  fontSize: `${arabicPx}px`,
                  lineHeight: `${Math.round(arabicPx * 1.82)}px`,
                }}
                className="font-arabic text-center font-normal tracking-wide"
              >
                {arabicText}
                <span
                  style={{
                    color: t.ayahNumberColor,
                    fontSize: `${Math.round(arabicPx * 0.9)}px`,
                  }}
                  className="inline-block mx-2 font-arabic align-middle select-none"
                >
                  ۝{localNumber(ayah.ayah, "ar")}
                </span>
              </p>
            </div>
          )}

          {/* Optional Transliteration */}
          {options.showTransliteration && cleanText(ayah.transliteration) && (
            <div className="w-full max-w-xl px-2">
              <p
                style={{
                  color: t.transliterationColor,
                  fontSize: `${Math.max(12, Math.round(banglaPx * 0.88))}px`,
                }}
                className="font-serif italic text-center font-medium tracking-wide leading-relaxed"
              >
                "{cleanText(ayah.transliteration)}"
              </p>
            </div>
          )}

          {/* Translation Box (If Enabled) */}
          {options.showTranslation && translationBody && (
            <div
              style={{
                backgroundColor: t.translationCardBg,
                borderColor: t.translationCardBorder,
              }}
              className={`w-full max-w-2xl px-3 sm:px-6 py-3.5 rounded-2xl border backdrop-blur-xs space-y-2.5 shadow-xs ${
                options.showArabic === false ? "my-auto py-5 sm:py-6" : ""
              }`}
            >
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
                style={{
                  color: t.translationTextColor,
                  fontSize:
                    options.translationMode === "english"
                      ? `${englishPx}px`
                      : options.showArabic === false
                      ? `${Math.round(banglaPx * 1.15)}px`
                      : `${banglaPx}px`,
                  lineHeight:
                    options.translationMode === "english"
                      ? `${Math.round(englishPx * 1.55)}px`
                      : options.showArabic === false
                      ? `${Math.round(banglaPx * 1.8)}px`
                      : `${Math.round(banglaPx * 1.62)}px`,
                }}
                className="font-serif text-center font-normal leading-relaxed drop-shadow-2xs"
              >
                "{translationBody}"
              </p>

              {/* Secondary English Translation if enabled */}
              {showSecondaryEnglish && (
                <div
                  style={{ borderColor: t.innerBorder }}
                  className="pt-2 border-t mt-2 text-center"
                >
                  <span
                    style={{ color: t.translationTagColor }}
                    className="text-[9px] uppercase tracking-wider block opacity-75 mb-0.5 font-sans"
                  >
                    English (Sahih International)
                  </span>
                  <p
                    style={{
                      color: t.englishTextColor,
                      fontSize: `${englishPx}px`,
                      lineHeight: `${Math.round(englishPx * 1.5)}px`,
                    }}
                    className="font-sans italic leading-relaxed text-center"
                  >
                    "{englishText}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 3. BOTTOM FOOTER: Clean Minimal Watermark */}
        <div
          style={{ borderColor: t.footerBorderColor }}
          className="relative z-10 w-full pt-2 sm:pt-2.5 border-t flex items-center justify-between text-xs font-sans px-1"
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

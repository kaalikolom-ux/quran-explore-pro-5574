import React, { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Quote, BookOpen } from "lucide-react";

interface ArticleDisclaimerBoxProps {
  lang?: string;
  className?: string;
  customBn?: string;
  customEn?: string;
}

export const BANGLA_DISCLAIMER =
  "কুরআনে কোনো বৈসদৃশ্য নেই—সূরা আন-নিসার ৪:৮২ আয়াতের এই শ্বাশত সত্যকে সামনে রেখেই প্রতিটি নিবন্ধ সাজানো হয়েছে। তবে আমাদের কোনো অসচেতনতা বা তথ্যগত সীমাবদ্ধতার কারণে কোথাও কোনো ভুল থেকে যেতে পারে। তাই কোনো সিদ্ধান্ত নেওয়ার আগে প্রতিটি লেখা সতর্কতার সাথে মিলিয়ে দেখার এবং নিজে থেকে আরও গভীরভাবে গবেষণা করার জন্য পাঠকদের বিনীতভাবে অনুরোধ করছি।";

export const ENGLISH_DISCLAIMER =
  "Every article on this website has been curated in strict adherence to the eternal truth of Surah An-Nisa (4:82)—that there is no inconsistency or contradiction within the Qur'an. However, due to human limitations or inadvertent oversights, errors may occur. Therefore, readers are sincerely requested to approach these writings with careful discernment and to pursue their own deep, independent Quranic research before drawing definitive conclusions.";

/**
 * Extracts custom disclaimer settings embedded in article HTML content
 */
export function parseArticleDisclaimer(content: string | null | undefined): {
  enabled: boolean;
  bn: string;
  en: string;
} {
  if (!content) {
    return { enabled: true, bn: BANGLA_DISCLAIMER, en: ENGLISH_DISCLAIMER };
  }
  const match = content.match(/<!--\s*disclaimer:\s*(\{.*?\})\s*-->/);
  if (match) {
    try {
      const parsed = JSON.parse(match[1]);
      return {
        enabled: parsed.enabled !== false,
        bn: typeof parsed.bn === "string" && parsed.bn.trim() ? parsed.bn : BANGLA_DISCLAIMER,
        en: typeof parsed.en === "string" && parsed.en.trim() ? parsed.en : ENGLISH_DISCLAIMER,
      };
    } catch {}
  }
  return { enabled: true, bn: BANGLA_DISCLAIMER, en: ENGLISH_DISCLAIMER };
}

/**
 * Strips the hidden disclaimer comment marker from rendered content
 */
export function stripArticleDisclaimerComment(content: string | null | undefined): string {
  if (!content) return "";
  return content.replace(/\n*<!--\s*disclaimer:\s*\{.*?\}\s*-->\s*/g, "").trimEnd();
}

/**
 * Injects disclaimer options into article content as clean trailing metadata
 */
export function injectArticleDisclaimer(
  content: string,
  options: { enabled: boolean; bn: string; en: string }
): string {
  const clean = stripArticleDisclaimerComment(content);
  const isCustomBn = options.bn.trim() !== BANGLA_DISCLAIMER.trim();
  const isCustomEn = options.en.trim() !== ENGLISH_DISCLAIMER.trim();

  // If disabled, or if custom text is provided, embed metadata marker
  if (!options.enabled || isCustomBn || isCustomEn) {
    const payload = JSON.stringify({
      enabled: options.enabled,
      ...(isCustomBn ? { bn: options.bn.trim() } : {}),
      ...(isCustomEn ? { en: options.en.trim() } : {}),
    });
    return `${clean}\n\n<!-- disclaimer: ${payload} -->`;
  }

  return clean;
}

export function ArticleDisclaimerBox({
  lang = "bn",
  className = "",
  customBn,
  customEn,
}: ArticleDisclaimerBoxProps) {
  const [activeView, setActiveView] = useState<"bn" | "en" | "both">(() =>
    lang === "en" ? "en" : "bn"
  );

  const textBn = customBn?.trim() || BANGLA_DISCLAIMER;
  const textEn = customEn?.trim() || ENGLISH_DISCLAIMER;

  // Sync default view when site language changes
  useEffect(() => {
    setActiveView(lang === "en" ? "en" : "bn");
  }, [lang]);

  return (
    <aside
      aria-label="কুরআনিক ঘোষণা ও পাঠকদের প্রতি বিনীত অনুরোধ"
      className={`my-8 rounded-2xl border border-red-500/30 bg-gradient-to-br from-red-500/[0.08] via-red-500/[0.03] to-transparent dark:from-red-950/35 dark:via-red-950/20 dark:to-transparent p-5 sm:p-7 border-l-[6px] border-l-red-600 dark:border-l-red-500 shadow-xs relative overflow-hidden not-prose ${className}`}
    >
      {/* Decorative background quote watermark */}
      <Quote
        className="size-24 text-red-500/10 dark:text-red-500/[0.08] absolute -right-3 -bottom-3 pointer-events-none select-none rotate-180"
        aria-hidden="true"
      />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 relative z-10 border-b border-red-500/20 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-xl bg-red-500/15 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0 border border-red-500/25">
            <Quote className="size-4 rotate-180" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-red-700 dark:text-red-300 font-serif leading-none">
              {activeView === "en"
                ? "Quranic Principle & Note to Readers"
                : "কুরআনিক ঘোষণা ও পাঠকদের প্রতি বিনীত অনুরোধ"}
            </h4>
            <span className="inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-700 dark:text-red-300 font-sans">
              {activeView === "en" ? "Surah An-Nisa (4:82)" : "সূরা আন-নিসা (৪:৮২)"}
            </span>
          </div>
        </div>

        {/* Language selector: [ বাংলা | English | উভয়টি ] */}
        <div className="inline-flex items-center rounded-lg bg-red-500/10 p-0.5 border border-red-500/20 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveView("bn")}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              activeView === "bn"
                ? "bg-red-600 text-white font-bold shadow-xs"
                : "text-red-700 dark:text-red-300 hover:bg-red-500/15"
            }`}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setActiveView("en")}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              activeView === "en"
                ? "bg-red-600 text-white font-bold shadow-xs"
                : "text-red-700 dark:text-red-300 hover:bg-red-500/15"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setActiveView("both")}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              activeView === "both"
                ? "bg-red-600 text-white font-bold shadow-xs"
                : "text-red-700 dark:text-red-300 hover:bg-red-500/15"
            }`}
          >
            উভয়টি (Both)
          </button>
        </div>
      </div>

      {/* Content Block */}
      <div className="space-y-4 relative z-10">
        {(activeView === "bn" || activeView === "both") && (
          <div className="space-y-1.5">
            {activeView === "both" && (
              <div className="text-[11px] font-bold text-red-600 dark:text-red-400 tracking-wider uppercase">
                [ বাংলা সংস্করণ ]
              </div>
            )}
            <blockquote className="border-none p-0 m-0">
              <p className="text-sm sm:text-base leading-relaxed text-foreground/95 dark:text-foreground/90 font-serif italic selection:bg-red-500/20">
                “{textBn}”
              </p>
            </blockquote>
          </div>
        )}

        {activeView === "both" && (
          <div className="border-t border-red-500/20" />
        )}

        {(activeView === "en" || activeView === "both") && (
          <div className="space-y-1.5">
            {activeView === "both" && (
              <div className="text-[11px] font-bold text-red-600 dark:text-red-400 tracking-wider uppercase">
                [ English Version ]
              </div>
            )}
            <blockquote className="border-none p-0 m-0">
              <p className="text-sm sm:text-base leading-relaxed text-foreground/95 dark:text-foreground/90 font-serif italic selection:bg-red-500/20">
                “{textEn}”
              </p>
            </blockquote>
          </div>
        )}
      </div>

      {/* Footer Navigation Link to Ayah 4:82 */}
      <div className="mt-4 pt-3.5 border-t border-red-500/20 flex flex-wrap items-center justify-between gap-2 text-xs relative z-10">
        <Link
          to="/surah/$id"
          params={{ id: "4" }}
          search={{ ayah: 82 } as any}
          className="inline-flex items-center gap-1.5 font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:underline transition-colors"
        >
          <BookOpen className="size-3.5" />
          <span>
            {activeView === "en"
              ? "Read Surah An-Nisa (4:82) with translation & word-by-word meaning →"
              : "পবিত্র কুরআনে সূরা আন-নিসা (৪:৮২) আয়াতটি পড়ুন ও গবেষণা করুন →"}
          </span>
        </Link>
      </div>
    </aside>
  );
}

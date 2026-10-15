// src/components/ArticleCardCover.tsx
import React, { useId, useMemo } from "react";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { useAppDesignSettings } from "@/lib/designSync";
import { cn } from "@/lib/utils";

interface ArticleCardCoverProps {
  coverUrl?: string | null;
  src?: string | null;
  title?: string;
  alt?: string;
  slugOrId?: string | null;
  slug?: string | null;
  categories?: any[];
  categoryName?: string | null;
  aspectClass?: string;
  className?: string;
  lang?: "bn" | "en";
  showTitle?: boolean;
  showCategories?: boolean;
}

export function ArticleCardCover({
  coverUrl,
  src,
  title,
  alt,
  slugOrId,
  slug,
  categories,
  categoryName,
  aspectClass,
  className,
  lang = "bn",
  showTitle,
  showCategories,
}: ArticleCardCoverProps) {
  const { settings } = useAppDesignSettings();
  const rawId = useId();
  const geomPatternId = rawId.replace(/:/g, "_");
  const finalCoverUrl = coverUrl || src || null;
  const displayTitle = title || alt || "";
  const effectiveAspect = aspectClass || settings.articleCardCoverAspect || "aspect-[16/11] min-h-[195px] sm:min-h-[210px]";
  const showHeroBg = settings.articleCoverHeroBg !== false;
  const showFullTitleInCover = showTitle !== undefined ? showTitle : settings.articleCardShowFullTitle !== false;
  const shouldShowCategories = showCategories !== undefined ? showCategories : true;

  const categoriesList: any[] = useMemo(() => {
    if (Array.isArray(categories) && categories.length > 0) return categories;
    if (categoryName) return [{ name_bn: categoryName, name_en: categoryName }];
    return [];
  }, [categories, categoryName]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden flex items-center justify-center border-b border-[#c4aa82]/40 dark:border-primary/20 select-none",
        effectiveAspect,
        className
      )}
    >
      {finalCoverUrl ? (
        <div className="relative w-full h-full">
          <img
            src={finalCoverUrl}
            alt={displayTitle || "কুরআন অন্বেষা"}
            title={displayTitle || "কুরআন অন্বেষা"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {showFullTitleInCover && displayTitle && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex items-end p-4">
              <h3 className="text-xs sm:text-sm md:text-base font-bold text-white font-serif leading-snug line-clamp-3 sm:line-clamp-4">
                {displayTitle}
              </h3>
            </div>
          )}
        </div>
      ) : (
        <div
          className="h-full w-full relative flex items-center justify-center text-center px-3.5 sm:px-5 py-4 overflow-hidden transition-all duration-500 bg-[var(--gradient-hero)]"
        >
          {/* ১. হোম পেইজের হিরো সেকশনের আদলে পূর্ণাঙ্গ ব্যাকগ্রাউন্ড আবহ ও সেপিয়া টিঙ্ক (লাইট ও ডার্ক উভয়ের জন্য অপ্টিমাইজড) */}
          {showHeroBg && (
            <PageHeroBackground
              alt={displayTitle || "কুরআন অন্বেষা"}
              loading="lazy"
              className="transition-transform duration-700 group-hover:scale-105"
            />
          )}

          {/* ২. সেন্টার অ্যাম্বিয়েন্ট সফট রেডিয়াল গ্লো */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-70 bg-[radial-gradient(ellipse_at_center,rgba(225,175,95,0.28)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(184,142,88,0.22)_0%,transparent_70%)]"
          />

          {/* ৩. সূক্ষ্ম ইসলামিক জ্যামিতিক স্টার ল্যাটিস ওয়াটারমার্ক */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.05] dark:opacity-[0.09] text-[#a16e03] dark:text-[#ecd599] transition-transform duration-700 group-hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
          >
            <defs>
              <pattern id={`islamic-geom-${geomPatternId}`} width="48" height="48" patternUnits="userSpaceOnUse">
                {/* ৮ কোণ বিশিষ্ট ইসলামিক জ্যামিতি */}
                <path
                  d="M24 6 L30 18 L42 24 L30 30 L24 42 L18 30 L6 24 L18 18 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <rect
                  x="14"
                  y="14"
                  width="20"
                  height="20"
                  transform="rotate(45 24 24)"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
                <circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#islamic-geom-${geomPatternId})`} />
          </svg>

          {/* ৪. ইসলামিক পাণ্ডুলিপি ডাবল ফ্রেম বর্ডার */}
          <div
            aria-hidden="true"
            className="absolute inset-2 sm:inset-2.5 rounded-xl border pointer-events-none transition-all duration-300 group-hover:inset-1.5 border-[#c4aa82]/60 dark:border-[#b88e58]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-3 sm:inset-3.5 rounded-lg border border-dashed pointer-events-none opacity-50 dark:opacity-40 transition-all duration-300 border-[#b88e58]/40 dark:border-[#b88e58]/25"
          />

          {/* ৫. চার কোণায় সোনালী ডায়মন্ড অ্যাকসেন্ট */}
          <span aria-hidden="true" className="absolute top-3 left-3 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>
          <span aria-hidden="true" className="absolute top-3 right-3 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>
          <span aria-hidden="true" className="absolute bottom-3 left-3 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>
          <span aria-hidden="true" className="absolute bottom-3 right-3 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>

          {/* ৬. সেন্ট্রাল কন্টেন্ট: বিসমিল্লাহির রাহমানির রাহিম এবং এর ঠিক নীচে সম্পূর্ণ শিরোনাম */}
          <div
            className={cn(
              "relative z-10 flex flex-col items-center justify-center text-center w-full max-w-[92%] mx-auto",
              showFullTitleInCover ? "pt-6 pb-2" : "py-3"
            )}
          >
            {/* আরবি ক্যালিগ্রাফি */}
            <span
              aria-hidden="true"
              className={cn(
                "font-arabic font-bold tracking-wider transition-transform duration-500 group-hover:scale-105 text-[#6c440b] dark:text-[#f3e5c0] drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)] dark:drop-shadow-[0_2px_10px_rgba(184,142,88,0.55)] leading-relaxed",
                showFullTitleInCover ? "text-lg sm:text-xl mb-2" : "text-xl sm:text-2xl"
              )}
            >
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </span>

            {/* বিসমিল্লাহর নীচে পোষ্টের পুরো শিরোনাম */}
            {showFullTitleInCover && displayTitle && (
              <h3
                className="font-serif font-bold text-xs sm:text-sm md:text-[15px] leading-snug sm:leading-normal text-foreground group-hover:text-primary transition-colors text-center line-clamp-3 sm:line-clamp-4 px-1"
                title={displayTitle}
              >
                {displayTitle}
              </h3>
            )}
          </div>
        </div>
      )}

      {/* ৭. শীর্ষ ডানদিকের ক্যাটাগরি ব্যাজ (হিরো থিমের সাথে মানানসই গ্লাস ও বর্ডার) */}
      {shouldShowCategories && categoriesList.length > 0 && (
        <div className="absolute top-2.5 right-2.5 flex flex-wrap gap-1 justify-end max-w-[85%] z-20">
          {categoriesList.map((c: any) => {
            const cName = lang === "en" && c.name_en ? c.name_en : c.name_bn;
            if (!cName) return null;
            return (
              <span
                key={c.id || c.slug || cName}
                className="rounded-md bg-[#fbf7ee]/95 dark:bg-[#12171f]/90 text-[#4b3c2e] dark:text-[#ecd599] border border-[#c4aa82]/60 dark:border-[#b88e58]/35 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold shadow-xs"
              >
                {cName}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

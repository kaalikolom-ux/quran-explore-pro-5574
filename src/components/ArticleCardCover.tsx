// src/components/ArticleCardCover.tsx
import React, { useId, useMemo } from "react";
import { PageHeroBackground } from "@/components/PageHeroBackground";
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
  aspectClass = "aspect-[16/10]",
  className,
  lang = "bn",
}: ArticleCardCoverProps) {
  const rawId = useId();
  const geomPatternId = rawId.replace(/:/g, "_");
  const finalCoverUrl = coverUrl || src || null;
  const displayTitle = title || alt || "কুরআন অন্বেষা";

  const categoriesList: any[] = useMemo(() => {
    if (Array.isArray(categories) && categories.length > 0) return categories;
    if (categoryName) return [{ name_bn: categoryName, name_en: categoryName }];
    return [];
  }, [categories, categoryName]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden flex items-center justify-center border-b border-[#c4aa82]/40 dark:border-primary/20 select-none",
        aspectClass,
        className
      )}
    >
      {finalCoverUrl ? (
        <img
          src={finalCoverUrl}
          alt={displayTitle}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className="h-full w-full relative flex items-center justify-center text-center px-4 overflow-hidden transition-all duration-500 bg-[var(--gradient-hero)]"
          aria-hidden="true"
        >
          {/* ১. হোম পেইজের হিরো সেকশনের আদলে পূর্ণাঙ্গ ব্যাকগ্রাউন্ড আবহ ও সেপিয়া টিঙ্ক (লাইট ও ডার্ক উভয়ের জন্য অপ্টিমাইজড) */}
          <PageHeroBackground
            alt={displayTitle}
            loading="lazy"
            className="transition-transform duration-700 group-hover:scale-105"
          />

          {/* ২. সেন্টার অ্যাম্বিয়েন্ট সফট রেডিয়াল গ্লো */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-70 bg-[radial-gradient(ellipse_at_center,rgba(225,175,95,0.28)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(184,142,88,0.22)_0%,transparent_70%)]"
          />

          {/* ৩. সূক্ষ্ম ইসলামিক জ্যামিতিক স্টার ল্যাটিস ওয়াটারমার্ক */}
          <svg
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
            className="absolute inset-2.5 sm:inset-3 rounded-xl border pointer-events-none transition-all duration-300 group-hover:inset-2 border-[#c4aa82]/60 dark:border-[#b88e58]/35"
          />
          <div
            className="absolute inset-3.5 sm:inset-4 rounded-lg border border-dashed pointer-events-none opacity-50 dark:opacity-40 transition-all duration-300 border-[#b88e58]/40 dark:border-[#b88e58]/25"
          />

          {/* ৫. চার কোণায় সোনালী ডায়মন্ড অ্যাকসেন্ট */}
          <span className="absolute top-3.5 left-3.5 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>
          <span className="absolute top-3.5 right-3.5 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>
          <span className="absolute bottom-3.5 left-3.5 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>
          <span className="absolute bottom-3.5 right-3.5 text-[9px] leading-none select-none text-[#a16e03]/75 dark:text-[#ecd599]/70">✦</span>

          {/* ৬. রাজকীয় আরবি ক্যালিগ্রাফি: বিসমিল্লাহির রাহমানির রাহিম (লাইট ও ডার্ক থিমের জন্য উচ্চ কন্ট্রাস্ট ও গ্লো) */}
          <span
            className="font-arabic text-xl sm:text-2xl font-bold tracking-wider relative z-10 transition-transform duration-500 group-hover:scale-105 text-[#6c440b] dark:text-[#f3e5c0] drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)] dark:drop-shadow-[0_2px_10px_rgba(184,142,88,0.55)]"
          >
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </span>
        </div>
      )}

      {/* ৭. শীর্ষ ডানদিকের ক্যাটাগরি ব্যাজ (হিরো থিমের সাথে মানানসই গ্লাস ও বর্ডার) */}
      {categoriesList.length > 0 && (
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

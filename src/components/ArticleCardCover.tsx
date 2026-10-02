// src/components/ArticleCardCover.tsx
import React, { useMemo } from "react";
import { getArticleCoverPalette } from "@/lib/cardGradients";
import { cn } from "@/lib/utils";

interface ArticleCardCoverProps {
  coverUrl?: string | null;
  title: string;
  slugOrId?: string | null;
  categories?: any[];
  categoryName?: string | null;
  aspectClass?: string;
  className?: string;
  lang?: "bn" | "en";
}

export function ArticleCardCover({
  coverUrl,
  title,
  slugOrId,
  categories,
  categoryName,
  aspectClass = "aspect-[16/10]",
  className,
  lang = "bn",
}: ArticleCardCoverProps) {
  const palette = useMemo(() => {
    return getArticleCoverPalette(slugOrId || title);
  }, [slugOrId, title]);

  const categoriesList: any[] = useMemo(() => {
    if (Array.isArray(categories) && categories.length > 0) return categories;
    if (categoryName) return [{ name_bn: categoryName, name_en: categoryName }];
    return [];
  }, [categories, categoryName]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden flex items-center justify-center border-b border-border/40 select-none",
        aspectClass,
        className
      )}
    >
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className={cn(
            "h-full w-full relative flex items-center justify-center text-center px-4 overflow-hidden transition-all duration-500",
            palette.bgGradient
          )}
          aria-hidden="true"
        >
          {/* 1. Ambient Radial Glow Orb */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-80"
            style={{ background: palette.glowColor }}
          />

          {/* 2. Islamic Geometric 8-Pointed Star Lattice Pattern */}
          <svg
            className={cn(
              "absolute inset-0 w-full h-full pointer-events-none opacity-[0.09] dark:opacity-[0.16] transition-transform duration-700 group-hover:scale-105",
              palette.accentClass
            )}
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
          >
            <defs>
              <pattern id={`islamic-geom-${palette.id}`} width="48" height="48" patternUnits="userSpaceOnUse">
                {/* 8-pointed star geometry */}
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
            <rect width="100%" height="100%" fill={`url(#islamic-geom-${palette.id})`} />
          </svg>

          {/* 3. Decorative Double Islamic Manuscript Border */}
          <div
            className={cn(
              "absolute inset-2.5 sm:inset-3 rounded-xl border pointer-events-none transition-all duration-300 group-hover:inset-2",
              palette.borderClass
            )}
          />
          <div
            className={cn(
              "absolute inset-3.5 sm:inset-4 rounded-lg border border-dashed pointer-events-none opacity-45 transition-all duration-300",
              palette.innerBorderClass
            )}
          />

          {/* 4. Four Delicate Corner Diamond Accents */}
          <span className={cn("absolute top-3.5 left-3.5 text-[9px] leading-none select-none", palette.accentClass)}>✦</span>
          <span className={cn("absolute top-3.5 right-3.5 text-[9px] leading-none select-none", palette.accentClass)}>✦</span>
          <span className={cn("absolute bottom-3.5 left-3.5 text-[9px] leading-none select-none", palette.accentClass)}>✦</span>
          <span className={cn("absolute bottom-3.5 right-3.5 text-[9px] leading-none select-none", palette.accentClass)}>✦</span>

          {/* 5. Majestic Arabic Calligraphy: Bismillah */}
          <span
            className={cn(
              "font-arabic text-xl sm:text-2xl font-bold tracking-wider relative z-10 transition-transform duration-500 group-hover:scale-108",
              palette.calligraphyClass
            )}
          >
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </span>
        </div>
      )}

      {/* 6. Top Right Category Badges */}
      {categoriesList.length > 0 && (
        <div className="absolute top-2.5 right-2.5 flex flex-wrap gap-1 justify-end max-w-[85%] z-20">
          {categoriesList.map((c: any) => {
            const cName = lang === "en" && c.name_en ? c.name_en : c.name_bn;
            if (!cName) return null;
            return (
              <span
                key={c.id || c.slug || cName}
                className="rounded-md bg-background/90 dark:bg-background/85 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-foreground shadow-xs border border-border/40"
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

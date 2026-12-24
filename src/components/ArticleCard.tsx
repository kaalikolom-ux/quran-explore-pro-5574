// src/components/ArticleCard.tsx
import React from "react";
import { Link, useNavigate } from "@tanstack/react-router";

export interface ArticleCardProps {
  article: {
    id?: string | number;
    slug?: string | null;
    title_bn?: string | null;
    title_en?: string | null;
    title?: string | null;
    author?: any;
    author_id?: string | null;
    category?: any;
    category_id?: string | null;
    categories?: any[];
    published_at?: string | null;
    created_at?: string | null;
    excerpt_bn?: string | null;
    excerpt_en?: string | null;
    excerpt?: string | null;
    content_bn?: string | null;
    content_en?: string | null;
  };
  lang?: "bn" | "en";
  onCategoryClick?: (categorySlug: string) => void;
  className?: string;
}

export function ArticleCard({
  article,
  lang = "bn",
  onCategoryClick,
  className = "",
}: ArticleCardProps) {
  if (!article) return null;

  const navigate = useNavigate();
  const slug = article.slug || String(article.id || "");
  const title =
    lang === "en" && article.title_en
      ? article.title_en
      : article.title_bn || article.title || "";

  // Author extraction
  let authorName: string | null = null;
  let authorId: string | null = null;
  if (article.author) {
    authorName =
      lang === "en" && article.author.name_en
        ? article.author.name_en
        : article.author.name_bn || article.author.name;
    authorId = article.author.id || article.author.slug || article.author_id || null;
  }
  if (!authorName) {
    authorName = lang === "en" ? "Alam M" : "আলম এম.";
  }
  if (!authorId && article.author_id) {
    authorId = String(article.author_id);
  }

  // Category extraction
  let categoryName: string | null = null;
  let categorySlug: string | null = null;

  if (Array.isArray(article.categories) && article.categories.length > 0) {
    const firstCat = article.categories[0];
    categoryName =
      lang === "en" && firstCat.name_en
        ? firstCat.name_en
        : firstCat.name_bn || firstCat.name;
    categorySlug = firstCat.slug || firstCat.name_bn || firstCat.name;
  } else if (article.category) {
    categoryName =
      lang === "en" && article.category.name_en
        ? article.category.name_en
        : article.category.name_bn || article.category.name;
    categorySlug = article.category.slug || article.category.name_bn;
  }
  if (!categoryName) {
    categoryName = lang === "en" ? "Quranic Insights" : "কুরআনিক গবেষণা";
    categorySlug = "quranic-insights";
  }

  // Excerpt extraction with robust fallbacks
  let excerpt = "";
  if (lang === "en") {
    excerpt = article.excerpt_en || article.excerpt_bn || article.excerpt || "";
  } else {
    excerpt = article.excerpt_bn || article.excerpt_en || article.excerpt || "";
  }

  if (!excerpt) {
    const rawContent =
      (lang === "en"
        ? article.content_en || article.content_bn
        : article.content_bn || article.content_en) || "";
    if (rawContent) {
      excerpt = rawContent
        .replace(/<[^>]*>/g, " ")
        .replace(/[#*`_\[\]()>-]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 140);
      if (rawContent.length > 140) excerpt += "...";
    }
  }

  if (!excerpt) {
    excerpt =
      lang === "en"
        ? "Explore deep reflections, linguistic morphology, and insights from this article."
        : "কুরআনের তাফসির, মূল শব্দার্থ ও চিন্তাশীল বিশ্লেষণের গভীর পর্যবেক্ষণ।";
  }

  const handleCategoryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onCategoryClick && categorySlug) {
      onCategoryClick(categorySlug);
    } else if (categorySlug) {
      navigate({
        to: "/articles",
        search: { category: categorySlug },
      });
    }
  };

  const handleAuthorClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (authorId) {
      navigate({
        to: "/authors/$id",
        params: { id: authorId },
      });
    } else {
      navigate({
        to: "/articles",
        search: { author: authorName },
      });
    }
  };

  const rawPostDate = (article as any).published_at || (article as any).created_at;
  const formattedDate = (() => {
    if (!rawPostDate) return "";
    const d = new Date(rawPostDate);
    if (Number.isNaN(d.getTime())) return "";
    const dhaka = new Date(d.getTime() + 6 * 3600_000);
    const yr = dhaka.getUTCFullYear();
    const mo = dhaka.getUTCMonth();
    const dy = dhaka.getUTCDate();
    if (lang === "en") {
      const enMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return `${enMonths[mo]} ${dy}, ${yr}`;
    }
    const bnMonths = ["জানু", "ফেব্রু", "মার্চ", "এপ্রি", "মে", "জুন", "জুলাই", "আগ", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
    const toBn = (n: number) => String(n).replace(/\d/g, (ch) => "০১২৩৪৫৬৭৮৯"[Number(ch)] || ch);
    return `${toBn(dy)} ${bnMonths[mo]}, ${toBn(yr)}`;
  })();

  return (
    <Link
      to="/articles/$slug"
      params={{ slug }}
      className={`group article-card relative flex flex-col justify-between p-0 rounded-none border border-[#8e7456]/45 dark:border-white/25 bg-card dark:bg-black hover:border-[#0f5c4d]/55 dark:hover:border-white hover:shadow-xl hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-300 cursor-pointer overflow-hidden contain-paint text-left ${className}`}
    >
      {/* উপরের অংশ: ডার্ক থিমে সলিড কালো হেডার ও সাদা টেক্সট, লাইট থিমে শার্প ম্যাট স্যান্ড */}
      <div className="article-card-header relative z-10 flex flex-col justify-between p-4 sm:p-5 sm:min-h-[124px] rounded-none bg-transparent dark:bg-[#050506] border-b border-[#17201c]/15 dark:border-white/10">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            role="button"
            tabIndex={0}
            onClick={handleCategoryClick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleCategoryClick(e as any);
              }
            }}
            title={categoryName}
            className="inline-flex items-center gap-1 rounded-none px-2.5 py-1 text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-wider text-[#0b473b] bg-[#0f5c4d]/12 border border-[#0f5c4d]/30 hover:bg-[#0f5c4d] hover:text-white dark:bg-white dark:text-black dark:border-white dark:hover:bg-neutral-200 dark:hover:text-black active:scale-95 transition-all select-none cursor-pointer truncate max-w-[54%]"
          >
            <span className="truncate">{categoryName}</span>
          </span>

          {formattedDate && (
            <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-medium text-[#17201c]/75 dark:text-neutral-300 shrink-0 whitespace-nowrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3 shrink-0 opacity-85"
                aria-hidden="true"
              >
                <rect width="18" height="18" x="3" y="4" rx="0" />
                <line x1="16" x2="16" y1="2" y2="6" />
                <line x1="8" x2="8" y1="2" y2="6" />
                <line x1="3" x2="21" y1="10" y2="10" />
              </svg>
              <span>{formattedDate}</span>
            </span>
          )}
        </div>

        {/* শিরোনাম */}
        <h3 className="article-card-title text-base sm:text-[17px] font-bold text-[#17201c] dark:text-white group-hover:text-[#08382e] dark:group-hover:text-white transition-colors leading-snug line-clamp-3">
          {title}
        </h3>
      </div>

      {/* নিচের অংশ: ডার্ক থিমে সাদা বডি ও কালো Read More CTA, লাইট থিমে শার্প ম্যাট স্যান্ড */}
      <div className="article-card-body relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5 rounded-none bg-transparent dark:bg-white">
        {/* সংক্ষিপ্ত বিবরণ (Excerpt) */}
        <p className="text-xs sm:text-[12.5px] text-[#28312c] dark:text-neutral-700 leading-relaxed line-clamp-3">
          {excerpt}
        </p>

        {/* নিচের ফুটার সারি: বামে লেখক, ডানে Read More CTA */}
        <div className="mt-4 pt-3.5 border-t border-[#17201c]/15 dark:border-neutral-200 flex items-center justify-between gap-2">
          <span
            role="button"
            tabIndex={0}
            onClick={handleAuthorClick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleAuthorClick(e as any);
              }
            }}
            title={authorName}
            className="inline-flex items-center gap-1.5 rounded-none px-2 py-1 text-[11px] font-semibold text-[#0b473b] bg-[#0f5c4d]/10 border border-[#0f5c4d]/25 hover:bg-[#0f5c4d] hover:text-white dark:bg-transparent dark:text-neutral-700 dark:border-neutral-300 dark:hover:bg-black dark:hover:text-white dark:hover:border-black active:scale-95 transition-all select-none cursor-pointer truncate max-w-[52%]"
          >
            <span className="opacity-85 shrink-0">✍️</span>
            <span className="truncate">{authorName}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-none px-3 py-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#0f5c4d] text-white group-hover:bg-[#08382e] dark:bg-black dark:text-white dark:group-hover:bg-neutral-800 transition-colors shrink-0 whitespace-nowrap">
            <span>{lang === "en" ? "Read More" : "আরও পড়ুন"}</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

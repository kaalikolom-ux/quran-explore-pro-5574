// src/components/ArticleCard.tsx
import React from "react";
import { Link } from "@tanstack/react-router";
import { PageHeroBackground } from "@/components/PageHeroBackground";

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

  const slug = article.slug || String(article.id || "");
  const title =
    lang === "en" && article.title_en
      ? article.title_en
      : article.title_bn || article.title || "";

  // Author extraction
  let authorName: string | null = null;
  if (article.author) {
    authorName =
      lang === "en" && article.author.name_en
        ? article.author.name_en
        : article.author.name_bn;
  }
  if (!authorName) {
    authorName = lang === "en" ? "Alam M" : "আলম এম.";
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

  const handleCategoryClick = (e: React.MouseEvent) => {
    if (categorySlug || categoryName) {
      e.preventDefault();
      e.stopPropagation();
      if (onCategoryClick) {
        onCategoryClick(categorySlug || categoryName || "");
      }
    }
  };

  return (
    <Link
      to="/articles/$slug"
      params={{ slug }}
      className={`group relative flex flex-col justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer min-h-[110px] sm:min-h-[118px] h-full w-full overflow-hidden contain-paint text-left ${className}`}
    >
      {/* হোম পেইজের হিরো সেকশনের মতো ব্র্যান্ড ব্যাকগ্রাউন্ড আবহ ও সূক্ষ্ম আর্টওয়ার্ক */}
      <PageHeroBackground
        alt={title}
        intensity="subtle"
        loading="lazy"
      />

      {/* গোল্ডেন অ্যাম্বিয়েন্ট আভা (Golden Ambient Glow) */}
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
      />

      {/* ওপরের ডানদিকের কোনায় সোনালী ছোট অক্ষরে বাটনের মতো হোভার ইফেক্ট ক্যাটাগরী */}
      <div className="relative z-10 flex items-center justify-end w-full mb-1.5 shrink-0">
        {categoryName && (
          <span
            onClick={handleCategoryClick}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 hover:bg-white dark:hover:bg-[#181f2a] hover:border-[#b88e58] hover:text-[#b07818] dark:hover:text-[#f3e5ab] transition-all cursor-pointer shadow-2xs shrink-0 select-none ml-auto"
            title={categoryName}
          >
            {categoryName}
          </span>
        )}
      </div>

      {/* মাঝে: শুধু পোষ্টের সম্পূর্ণ শিরোনাম — বোল্ড ছাড়া মার্জিত মিডিয়াম ফন্টে পুরো শিরোনাম দৃশ্যমান */}
      <div className="relative z-10 flex-1 flex items-center my-1 pr-0.5">
        <h3 className="font-serif font-medium sm:font-semibold text-xs sm:text-[13.5px] leading-[1.48] text-stone-900 dark:text-white group-hover:text-[#8e5a07] dark:group-hover:text-[#ecd599] transition-colors break-words w-full">
          {title}
        </h3>
      </div>

      {/* নীচের ডানদিকের কোনায় লেখকের নাম */}
      <div className="relative z-10 mt-2 pt-1.5 flex items-center justify-end w-full text-[11px] sm:text-xs border-t border-[#c4aa82]/35 dark:border-white/10 shrink-0">
        <span className="text-[11px] sm:text-xs text-[#5c4936] dark:text-stone-300 font-medium group-hover:text-stone-900 dark:group-hover:text-white transition-colors shrink-0 ml-auto flex items-center gap-1">
          <span className="opacity-75">✍️</span>
          <span>{authorName}</span>
        </span>
      </div>
    </Link>
  );
}

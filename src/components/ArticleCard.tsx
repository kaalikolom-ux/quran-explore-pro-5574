// src/components/ArticleCard.tsx
import React from "react";
import { Link } from "@tanstack/react-router";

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
      className={`card-soft progressive-article-card group relative flex flex-col justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-border/80 dark:border-border/60 bg-[#0c141f]/95 dark:bg-[#0b131e]/90 hover:border-[#b88e58]/70 dark:hover:border-[#b88e58]/60 hover:shadow-[0_4px_22px_rgba(184,142,88,0.18)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer min-h-[110px] sm:min-h-[118px] h-full w-full overflow-hidden text-left ${className}`}
    >
      {/* ওপরের ডানদিকের কোনায় সোনালী ছোট অক্ষরে বাটনের মতো হোভার ইফেক্ট ক্যাটাগরী */}
      <div className="flex items-center justify-end w-full mb-1.5 shrink-0">
        {categoryName && (
          <span
            onClick={handleCategoryClick}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#b88e58] dark:text-[#ecd599] border border-[#c4aa82]/40 dark:border-[#b88e58]/35 bg-[#b88e58]/10 hover:bg-[#b88e58]/25 hover:border-[#b88e58]/75 hover:text-[#d4af6a] dark:hover:text-[#f3e5ab] transition-all cursor-pointer shadow-2xs shrink-0 select-none ml-auto"
            title={categoryName}
          >
            {categoryName}
          </span>
        )}
      </div>

      {/* মাঝে: শুধু পোষ্টের সম্পূর্ণ শিরোনাম — বোল্ড ছাড়া মার্জিত মিডিয়াম ফন্টে পুরো শিরোনাম দৃশ্যমান */}
      <div className="flex-1 flex items-center my-1 pr-0.5">
        <h3 className="font-serif font-medium sm:font-semibold text-xs sm:text-[13.5px] leading-[1.48] text-white group-hover:text-[#d4af6a] dark:group-hover:text-[#ecd599] transition-colors break-words w-full">
          {title}
        </h3>
      </div>

      {/* নীচের ডানদিকের কোনায় লেখকের নাম */}
      <div className="mt-2 pt-1.5 flex items-center justify-end w-full text-[11px] sm:text-xs border-t border-white/10 shrink-0">
        <span className="text-[11px] sm:text-xs text-stone-300 dark:text-stone-300 font-medium group-hover:text-stone-100 transition-colors shrink-0 ml-auto flex items-center gap-1">
          <span className="opacity-75">✍️</span>
          <span>{authorName}</span>
        </span>
      </div>
    </Link>
  );
}

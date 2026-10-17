// src/components/ArticleCard.tsx
import React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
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

  return (
    <Link
      to="/articles/$slug"
      params={{ slug }}
      className={`group article-card relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden contain-paint text-left ${className}`}
    >
      {/* ১. হোম পেইজের হিরো সেকশনের মতো ব্র্যান্ড ব্যাকগ্রাউন্ড আর্ট ও আবহ */}
      <PageHeroBackground alt={title} intensity="subtle" loading="lazy" />

      {/* ২. গোল্ডেন অ্যাম্বিয়েন্ট আভা (Golden Ambient Glow) */}
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none group-hover:bg-[#b88e58]/25 transition-all duration-300"
      />
      <div
        aria-hidden="true"
        className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none group-hover:bg-[#b88e58]/20 transition-all duration-300"
      />

      <div className="relative z-10 flex flex-col justify-between h-full w-full">
        <div>
          {/* শিরোনাম: স্বাভাবিক অবস্থায় সাদা, হোভার করলে সোনালী */}
          <h3 className="article-card-title text-base sm:text-[17px] font-bold text-white group-hover:text-[#ecd599] transition-colors leading-snug">
            {title}
          </h3>

          {/* সংক্ষিপ্ত বিবরণ (Excerpt): ২ লাইন ক্ল্যাম্প */}
          <p className="mt-1.5 text-xs text-[#5c4936] dark:text-stone-300 leading-relaxed line-clamp-2">
            {excerpt}
          </p>
        </div>

        {/* নীচের দিকে হালকা সোনালী সরলরেখা দিয়ে ডিভাইড করা অংশ: বামে ক্যাটাগরি, ডানে লেখক (সোনালী বাটনের মতো ও ক্লিকএবল) */}
        <div className="mt-4 pt-3 border-t border-[#c4aa82]/40 dark:border-[#b88e58]/30 flex items-center justify-between gap-2">
          {/* বামদিকে ক্যাটাগরীর নাম — সোনালী বাটনের মতো ও ক্লিকএবল */}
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
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 sm:py-1 text-[10.5px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/70 dark:border-[#b88e58]/50 bg-[#fbf7ee]/95 dark:bg-[#12171f]/95 hover:bg-[#b88e58] hover:text-black hover:border-[#b88e58] dark:hover:bg-[#b88e58] dark:hover:text-black dark:hover:border-[#b88e58] active:scale-95 transition-all shadow-2xs select-none cursor-pointer truncate max-w-[48%]"
          >
            <span className="truncate">{categoryName}</span>
          </span>

          {/* ডানদিকে লেখকের নাম — সোনালী বাটনের মতো ও ক্লিকএবল */}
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
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 sm:py-1 text-[10.5px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/70 dark:border-[#b88e58]/50 bg-[#fbf7ee]/95 dark:bg-[#12171f]/95 hover:bg-[#b88e58] hover:text-black hover:border-[#b88e58] dark:hover:bg-[#b88e58] dark:hover:text-black dark:hover:border-[#b88e58] active:scale-95 transition-all shadow-2xs select-none cursor-pointer truncate max-w-[48%]"
          >
            <span className="opacity-80 shrink-0">✍️</span>
            <span className="truncate">{authorName}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

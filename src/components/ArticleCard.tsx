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
      className={`group article-card relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-border bg-card backdrop-blur-sm hover:border-[#0f5c4d]/50 dark:hover:border-[#e0ceba]/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden contain-paint text-left ${className}`}
    >
      {/* হিরো সেকশনের আদলে সাবলীল ব্র্যান্ড আবহ */}
      <PageHeroBackground alt={title} intensity="subtle" loading="lazy" />

      <div className="relative z-10 flex flex-col justify-between h-full w-full">
        <div>
          {/* শিরোনাম */}
          <h3 className="article-card-title text-base sm:text-[17px] font-bold text-[#17201c] dark:text-[#e0ceba] group-hover:text-[#0f5c4d] dark:group-hover:text-white transition-colors leading-snug">
            {title}
          </h3>

          {/* সংক্ষিপ্ত বিবরণ (Excerpt): ২ লাইন ক্ল্যাম্প */}
          <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {excerpt}
          </p>
        </div>

        {/* নীচের ডিভাইডার অংশ: বামে ক্যাটাগরি, ডানে লেখক */}
        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2">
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
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 sm:py-1 text-[10.5px] sm:text-[11px] font-semibold text-[#0b473b] bg-[#0f5c4d]/10 border border-[#0f5c4d]/25 hover:bg-[#0f5c4d] hover:text-white dark:text-[#e0ceba] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:hover:bg-[#e0ceba] dark:hover:text-[#26292e] active:scale-95 transition-all shadow-2xs select-none cursor-pointer truncate max-w-[48%]"
          >
            <span className="truncate">{categoryName}</span>
          </span>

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
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 sm:py-1 text-[10.5px] sm:text-[11px] font-semibold text-[#0b473b] bg-[#0f5c4d]/10 border border-[#0f5c4d]/25 hover:bg-[#0f5c4d] hover:text-white dark:text-[#e0ceba] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:hover:bg-[#e0ceba] dark:hover:text-[#26292e] active:scale-95 transition-all shadow-2xs select-none cursor-pointer truncate max-w-[48%]"
          >
            <span className="opacity-80 shrink-0">✍️</span>
            <span className="truncate">{authorName}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

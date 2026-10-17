// src/components/ArticleCard.tsx
import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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
      className={`group relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden contain-paint text-left ${className}`}
    >
      {/* হোম পেইজের হিরো সেকশনের মতো ব্র্যান্ড ব্যাকগ্রাউন্ড আবহ ও সূক্ষ্ম আর্টওয়ার্ক */}
      <PageHeroBackground alt={title} intensity="subtle" loading="lazy" />

      {/* গোল্ডেন অ্যাম্বিয়েন্ট আভা (Golden Ambient Glow) */}
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
      />

      <div className="relative z-10 flex flex-col justify-between h-full w-full">
        <div>
          {/* ওপরের সারি: বামে ক্যাটাগরি পিল, ডানে লেখকের নাম */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            {categoryName ? (
              <span
                onClick={handleCategoryClick}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 hover:bg-white dark:hover:bg-[#181f2a] transition-all shadow-2xs shrink-0 select-none cursor-pointer"
                title={categoryName}
              >
                {categoryName}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 shadow-2xs shrink-0">
                {lang === "en" ? "Quranic Insights" : "কুরআনিক গবেষণা"}
              </span>
            )}

            <span className="text-[11px] text-[#5c4936] dark:text-stone-300 font-medium truncate max-w-[140px] text-right">
              ✍️ {authorName}
            </span>
          </div>

          {/* শিরোনাম: বোল্ড ও প্রিমিয়াম কনট্রাস্ট */}
          <h3 className="text-base font-bold text-stone-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {title}
          </h3>

          {/* সংক্ষিপ্ত বিবরণ (Excerpt): ২ লাইন ক্ল্যাম্প */}
          <p className="mt-1.5 text-xs text-[#5c4936] dark:text-stone-300 leading-relaxed line-clamp-2">
            {excerpt}
          </p>
        </div>

        {/* নিচের অ্যাকশন ফুটার: ডিভাইডার ও অ্যারো */}
        <div className="mt-4 pt-3 border-t border-[#c4aa82]/40 dark:border-[#b88e58]/30 flex items-center justify-between text-xs font-semibold text-primary">
          <span>{lang === "bn" ? "সম্পূর্ণ প্রবন্ধ পড়ুন" : "Read Full Article"}</span>
          <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

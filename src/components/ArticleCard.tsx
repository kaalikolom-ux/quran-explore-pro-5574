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
  className = "",
}: ArticleCardProps) {
  if (!article) return null;

  const slug = article.slug || String(article.id || "");
  const title =
    lang === "en" && article.title_en
      ? article.title_en
      : article.title_bn || article.title || "";

  return (
    <Link
      to="/articles/$slug"
      params={{ slug }}
      className={`group article-card relative flex flex-col justify-center p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58] hover:shadow-[0_8px_28px_rgba(184,142,88,0.32)] hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden contain-paint text-left min-h-[120px] sm:min-h-[140px] ${className}`}
    >
      {/* হোম পেইজের হিরো সেকশনের মতো ব্র্যান্ড ব্যাকগ্রাউন্ড আবহ ও সূক্ষ্ম আর্টওয়ার্ক */}
      <PageHeroBackground alt={title} intensity="subtle" loading="lazy" />

      {/* গোল্ডেন অ্যাম্বিয়েন্ট আভা (Golden Ambient Glow) */}
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none group-hover:bg-[#b88e58]/35 group-hover:scale-125 transition-all duration-300"
      />
      <div
        aria-hidden="true"
        className="absolute -left-8 -bottom-8 w-28 h-28 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none group-hover:bg-[#b88e58]/30 group-hover:scale-125 transition-all duration-300"
      />

      {/* সূক্ষ্ম গোল্ডেন হোভার ওভারলে */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#b88e58]/0 group-hover:bg-[#b88e58]/[0.06] transition-colors duration-300 pointer-events-none"
      />

      {/* আর্টিক্যাল কার্ডে শুধু পোষ্টের সম্পূর্ণ শিরোনাম (কোনো লাইন-ক্ল্যাম্প ছাড়া) */}
      <div className="relative z-10 flex flex-col justify-center w-full my-auto">
        <h3 className="article-card-title text-base sm:text-lg font-bold text-stone-900 dark:text-white group-hover:text-[#b88e58] dark:group-hover:text-[#ecd599] leading-snug transition-colors duration-250">
          {title}
        </h3>
      </div>
    </Link>
  );
}

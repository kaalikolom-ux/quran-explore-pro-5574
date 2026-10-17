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
      className={`group article-card relative flex flex-col items-center justify-center p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58] hover:shadow-[0_8px_30px_rgba(184,142,88,0.35)] hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden contain-paint text-center min-h-[130px] sm:min-h-[150px] ${className}`}
    >
      {/* ১. হোম পেইজের হিরো সেকশনের মতো ব্র্যান্ড ব্যাকগ্রাউন্ড আবহ ও সূক্ষ্ম আর্টওয়ার্ক */}
      <PageHeroBackground alt={title} intensity="subtle" loading="lazy" />

      {/* ২. সেন্টার অ্যাম্বিয়েন্ট সফট রেডিয়াল গ্লো */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-60 bg-[radial-gradient(ellipse_at_center,rgba(225,175,95,0.24)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(184,142,88,0.22)_0%,transparent_70%)]"
      />

      {/* ৩. পাণ্ডুলিপি অভ্যন্তরীণ ফ্রেম বর্ডার */}
      <div
        aria-hidden="true"
        className="absolute inset-2 sm:inset-2.5 rounded-xl border border-[#c4aa82]/40 dark:border-[#b88e58]/25 pointer-events-none transition-all duration-300 group-hover:border-[#b88e58]/60 group-hover:inset-1.5"
      />

      {/* ৪. চার কোণায় সোনালী ডায়মন্ড স্টার অ্যাকসেন্ট */}
      <span aria-hidden="true" className="absolute top-2.5 left-2.5 text-[9px] leading-none select-none text-[#a16e03]/60 dark:text-[#ecd599]/60 group-hover:text-[#ecd599] transition-colors">✦</span>
      <span aria-hidden="true" className="absolute top-2.5 right-2.5 text-[9px] leading-none select-none text-[#a16e03]/60 dark:text-[#ecd599]/60 group-hover:text-[#ecd599] transition-colors">✦</span>
      <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 text-[9px] leading-none select-none text-[#a16e03]/60 dark:text-[#ecd599]/60 group-hover:text-[#ecd599] transition-colors">✦</span>
      <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 text-[9px] leading-none select-none text-[#a16e03]/60 dark:text-[#ecd599]/60 group-hover:text-[#ecd599] transition-colors">✦</span>

      {/* ৫. আর্টিক্যাল কার্ডে শুধু পোষ্টের সম্পূর্ণ শিরোনাম ("বিসমিল্লাহ"-এর স্থানে কেন্দ্রায়িত পুরো শিরোনাম: স্বাভাবিক অবস্থায় সর্বদা সাদা, হোভার করলে সোনালী) */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-[92%] mx-auto my-auto py-2">
        <h3 className="article-card-title text-sm sm:text-base md:text-[16.5px] font-bold text-white group-hover:text-[#ecd599] leading-relaxed transition-colors duration-200">
          {title}
        </h3>
      </div>
    </Link>
  );
}

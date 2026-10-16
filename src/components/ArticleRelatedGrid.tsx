// src/components/ArticleRelatedGrid.tsx
import React, { useMemo, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight } from "lucide-react";
import { findRelatedArticles, TargetArticleInfo } from "@/lib/relatedArticles";
import { ArticleCard } from "@/components/ArticleCard";
import { Pagination } from "@/components/ui/pagination";
import { useResponsivePageSize } from "@/hooks/use-mobile";

interface ArticleRelatedGridProps {
  currentArticle: TargetArticleInfo;
  currentSlug?: string;
  lang?: "bn" | "en";
  limit?: number;
}

export function ArticleRelatedGrid({
  currentArticle,
  currentSlug,
  lang = "bn",
  limit = 48,
}: ArticleRelatedGridProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = useResponsivePageSize(8, 6);

  // Reset page when switching articles
  useEffect(() => {
    setCurrentPage(1);
  }, [currentSlug, currentArticle?.id, currentArticle?.slug]);

  const relatedArticles = useMemo(() => {
    return findRelatedArticles(currentArticle, limit, currentSlug);
  }, [currentArticle, limit, currentSlug]);

  if (!relatedArticles || relatedArticles.length === 0) {
    return null;
  }

  const totalPages = Math.max(1, Math.ceil(relatedArticles.length / itemsPerPage));
  const activePage = Math.min(currentPage, totalPages);
  const paginatedArticles = relatedArticles.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    const el = document.getElementById("related-articles-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="related-articles-section"
      aria-label={lang === "en" ? "Related Articles" : "সম্পর্কিত আর্টিকেলসমূহ"}
      className="mt-12 pt-10 border-t border-[#c4aa82]/35 dark:border-border/70 scroll-mt-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-2.5">
            <Sparkles className="size-3.5" />
            <span>{lang === "en" ? "Recommended For You" : "আপনার জন্য নির্বাচিত"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-foreground tracking-tight">
            {lang === "en" ? "Related Research & Insights" : "সম্পর্কিত গবেষণা ও প্রাসঙ্গিক বিষয়সমূহ"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground font-serif mt-1.5 max-w-2xl leading-relaxed">
            {lang === "en"
              ? "Further deep reflections and Quranic thematic studies connected to this topic"
              : "এই বিষয়ের সাথে সরাসরি সংশ্লিষ্ট আরও কিছু গভীর আলোচনা ও কুরআনভিত্তিক অনুসন্ধান"}
          </p>
        </div>

        <Link
          to="/articles"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline shrink-0 group"
        >
          <span>{lang === "en" ? "View all articles" : "সকল প্রবন্ধ দেখুন"}</span>
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* সাইডবারযুক্ত পেইজের জন্য ২-কলামের কমপ্যাক্ট আর্টিকেল গ্রিড (৮টি ডেস্কটপ, ৬টি মোবাইল/অ্যাপ) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
        {paginatedArticles.map((article) => (
          <ArticleCard
            key={article.id || article.slug}
            article={article}
            lang={lang}
          />
        ))}
      </div>

      {/* পেজিনেশন (যদি মোট আর্টিকেল পেজ সাইজের চেয়ে বেশি হয়) */}
      {totalPages > 1 && (
        <Pagination
          currentPage={activePage}
          totalPages={totalPages}
          totalItems={relatedArticles.length}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          scrollToId="related-articles-section"
        />
      )}
    </section>
  );
}

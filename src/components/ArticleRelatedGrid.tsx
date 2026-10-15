// src/components/ArticleRelatedGrid.tsx
import React, { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight, Clock, BookOpen } from "lucide-react";
import { findRelatedArticles, TargetArticleInfo } from "@/lib/relatedArticles";
import { ArticleCardCover } from "@/components/ArticleCardCover";
import { Badge } from "@/components/ui/badge";
import { formatNumberBn } from "@/lib/visitorTracker";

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
  limit = 3,
}: ArticleRelatedGridProps) {
  const relatedArticles = useMemo(() => {
    return findRelatedArticles(currentArticle, limit, currentSlug);
  }, [currentArticle, limit, currentSlug]);

  if (!relatedArticles || relatedArticles.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={lang === "en" ? "Related Articles" : "সম্পর্কিত আর্টিকেলসমূহ"}
      className="mt-12 pt-10 border-t border-border/80"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 mb-2">
            <Sparkles className="size-3.5" />
            <span>{lang === "en" ? "Recommended For You" : "আপনার জন্য নির্বাচিত"}</span>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold font-serif text-foreground tracking-tight">
            {lang === "en" ? "Related Research & Insights" : "সম্পর্কিত গবেষণা ও প্রাসঙ্গিক বিষয়সমূহ"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground font-serif mt-1">
            {lang === "en"
              ? "Further deep reflections and Quranic thematic studies connected to this topic"
              : "এই বিষয়ের সাথে সরাসরি সংশ্লিষ্ট আরও কিছু গভীর আলোচনা ও কুরআনভিত্তিক অনুসন্ধান"}
          </p>
        </div>

        <Link
          to="/articles"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0"
        >
          <span>{lang === "en" ? "View all articles" : "সকল প্রবন্ধ দেখুন"}</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {/* 3-Column Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
        {relatedArticles.map((article) => {
          const title = lang === "en" && article.title_en ? article.title_en : article.title_bn;
          const excerpt = lang === "en" && article.excerpt_en ? article.excerpt_en : article.excerpt_bn;
          const categoryName = article.category
            ? lang === "en" && (article.category as any).name_en
              ? (article.category as any).name_en
              : (article.category as any).name_bn
            : null;

          // Estimate read time based on excerpt length + average word count
          const wordCount = excerpt ? excerpt.split(/\s+/).length : 50;
          const estimatedMinutes = Math.max(3, Math.min(12, Math.ceil(wordCount / 20)));
          const timeText = lang === "bn" ? `~${formatNumberBn(estimatedMinutes)} মিনিট পাঠ` : `~${estimatedMinutes} min read`;

          return (
            <Link
              key={article.id}
              to="/articles/$slug"
              params={{ slug: article.slug }}
              className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-card hover:border-primary/50 hover:bg-card/95 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1 overflow-hidden cursor-pointer"
            >
              <div className="flex flex-col">
                {/* Clean Cover without duplicate title and redundant badges */}
                <ArticleCardCover
                  coverUrl={article.cover_image_url}
                  title={title}
                  slug={article.slug}
                  categoryName={categoryName}
                  aspectClass="aspect-[16/7] min-h-[115px] sm:min-h-[130px]"
                  showTitle={false}
                  showCategories={false}
                  lang={lang}
                />

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  {/* Category & Read Time meta */}
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
                    {categoryName ? (
                      <Badge
                        variant="secondary"
                        className="text-[11px] font-medium px-2.5 py-0.5 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                      >
                        {categoryName}
                      </Badge>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                      <Clock className="size-3 text-muted-foreground" />
                      <span>{timeText}</span>
                    </span>
                  </div>

                  {/* Single, crisp, prominent Article Title */}
                  <h3 className="font-serif font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2.5">
                    {title}
                  </h3>

                  {/* Excerpt */}
                  {excerpt && (
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed font-serif">
                      {excerpt}
                    </p>
                  )}
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3.5 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-primary group-hover:underline">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground group-hover:text-primary text-xs">
                  <BookOpen className="size-3.5" />
                  <span>{lang === "en" ? "Full Research" : "পূর্ণাঙ্গ গবেষণা"}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span>{lang === "en" ? "Read" : "পড়ুন"}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

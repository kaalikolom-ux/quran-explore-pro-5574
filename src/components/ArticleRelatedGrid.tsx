// src/components/ArticleRelatedGrid.tsx
import React, { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight, Clock } from "lucide-react";
import { findRelatedArticles, TargetArticleInfo } from "@/lib/relatedArticles";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { QafIcon } from "@/components/QuranLogoBadge";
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
  limit = 5,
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
      className="mt-12 pt-10 border-t border-[#c4aa82]/35 dark:border-border/70"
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

      {/* পরপর ৫টি পোস্ট (লেখক পরিচিতি কার্ডের সাইজ ও ডিজাইনে অনুভূমিক স্ট্রিপ) */}
      <div className="flex flex-col gap-3.5 sm:gap-4">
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
              className="group relative flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] p-5 sm:p-6 hover:border-[#b88e58]/80 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden contain-paint cursor-pointer text-center sm:text-left"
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
                className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#b88e58]/20 blur-2xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -left-8 -bottom-8 w-28 h-28 rounded-full bg-[#b88e58]/15 blur-2xl pointer-events-none"
              />

              {/* বাম পাশের আইকন / কভার থাম্বনেইল (সাইজ ১৬, গোল্ডেন বর্ডার) */}
              {article.cover_image_url ? (
                <img
                  src={article.cover_image_url}
                  alt={title}
                  className="size-16 rounded-full object-cover border-2 border-[#b88e58]/50 shrink-0 shadow-md relative z-10 transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#b07818]/15 dark:bg-[#b88e58]/25 text-[#b07818] dark:text-[#ecd599] border-2 border-[#b88e58]/50 relative z-10 shadow-md transition-transform duration-300 group-hover:scale-105">
                  <QafIcon className="size-8 shrink-0 text-[#b07818] dark:text-[#ecd599]" />
                </div>
              )}

              {/* ডান পাশের মূল কন্টেন্ট */}
              <div className="space-y-1.5 flex-1 min-w-0 relative z-10 w-full">
                <div className="flex items-center justify-center sm:justify-between gap-3">
                  {/* পোস্টের মূল শিরোনাম */}
                  <h3 className="text-sm sm:text-base md:text-[17px] font-bold text-foreground font-serif group-hover:text-[#8e5a07] dark:group-hover:text-[#ecd599] transition-colors leading-snug line-clamp-1 sm:line-clamp-2">
                    {title}
                  </h3>

                  {/* অ্যাকশন লিংক */}
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#8e5a07] dark:text-[#ecd599] shrink-0 group-hover:underline">
                    <span>{lang === "en" ? "Read Article" : "প্রবন্ধটি পড়ুন"}</span>
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>

                {/* পোস্টের ভূমিকা / এক্সার্পট */}
                {excerpt && (
                  <p className="text-xs text-foreground/85 dark:text-muted-foreground leading-relaxed font-serif line-clamp-2">
                    {excerpt}
                  </p>
                )}

                {/* মেটাডাটা ও মোবাইল রিড লিংক */}
                <div className="flex items-center justify-center sm:justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    {categoryName && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] font-semibold px-2 py-0.5 bg-[#b07818]/10 dark:bg-[#b88e58]/20 text-[#8e5a07] dark:text-[#ecd599] border border-[#b88e58]/35"
                      >
                        {categoryName}
                      </Badge>
                    )}
                    <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
                      <Clock className="size-3 text-muted-foreground" />
                      <span>{timeText}</span>
                    </span>
                  </div>

                  <span className="sm:hidden inline-flex items-center gap-1 text-xs font-semibold text-[#8e5a07] dark:text-[#ecd599]">
                    <span>{lang === "en" ? "Read" : "পড়ুন"}</span>
                    <ArrowRight className="size-3" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// src/lib/relatedArticles.ts
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import type { StaticArticleMeta } from "@/lib/staticCategories";

export interface TargetArticleInfo {
  id?: string;
  slug?: string;
  tags?: string[] | null;
  category_id?: string | null;
  category_ids?: string[] | null;
  author_id?: string | null;
  title_bn?: string;
  title_en?: string | null;
}

/**
 * Calculates high-relevance related articles for a given article based on:
 * 1. Tag overlap (highest weight)
 * 2. Category matching
 * 3. Author continuity
 * 4. Title keywords
 * Backfills with latest posts in same category/all posts to ensure requested limit is met.
 */
export function findRelatedArticles(
  currentArticle: TargetArticleInfo | null | undefined,
  limit: number = 3
): StaticArticleMeta[] {
  if (!currentArticle) {
    return STATIC_ARTICLES_META.filter((a) => a.published !== false).slice(0, limit);
  }

  const currentId = currentArticle.id || "";
  const currentSlug = currentArticle.slug || "";

  // Normalize current article tags
  const currentTags = new Set(
    (currentArticle.tags || [])
      .map((t) => (typeof t === "string" ? t.trim().toLowerCase().replace(/^#/, "") : ""))
      .filter((t) => t.length > 0)
  );

  // Normalize category IDs
  const targetCategoryIds = new Set<string>();
  if (currentArticle.category_id) targetCategoryIds.add(currentArticle.category_id);
  if (Array.isArray(currentArticle.category_ids)) {
    currentArticle.category_ids.forEach((cid) => {
      if (cid) targetCategoryIds.add(cid);
    });
  }

  // Current title words for thematic relevance
  const titleWords = (currentArticle.title_bn || "")
    .split(/[\s,।:;-]+/)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w.length >= 3);

  // Score candidate articles
  interface ScoredArticle {
    article: StaticArticleMeta;
    score: number;
    publishedTime: number;
  }

  const candidates: ScoredArticle[] = [];

  for (const article of STATIC_ARTICLES_META) {
    // Exclude current article & unpublished
    if (article.published === false) continue;
    if (currentId && article.id === currentId) continue;
    if (currentSlug && article.slug === currentSlug) continue;

    let score = 0;

    // 1. Tag matches (high relevance)
    if (Array.isArray(article.tags) && currentTags.size > 0) {
      for (const t of article.tags) {
        const clean = typeof t === "string" ? t.trim().toLowerCase().replace(/^#/, "") : "";
        if (clean && currentTags.has(clean)) {
          score += 10;
        }
      }
    }

    // 2. Category match
    if (targetCategoryIds.size > 0) {
      if (article.category_id && targetCategoryIds.has(article.category_id)) {
        score += 6;
      }
      const candidateCatIds = (article as any).category_ids;
      if (Array.isArray(candidateCatIds)) {
        for (const cid of candidateCatIds) {
          if (cid && targetCategoryIds.has(cid)) {
            score += 3;
            break;
          }
        }
      }
    }

    // 3. Author continuity
    if (currentArticle.author_id && article.author_id === currentArticle.author_id) {
      score += 2;
    }

    // 4. Title keyword matches
    if (titleWords.length > 0 && article.title_bn) {
      const candidateTitle = article.title_bn.toLowerCase();
      for (const word of titleWords) {
        if (candidateTitle.includes(word)) {
          score += 2;
        }
      }
    }

    const publishedTime = article.published_at ? new Date(article.published_at).getTime() : 0;
    candidates.push({ article, score, publishedTime });
  }

  // Sort by score descending, then by publication time descending
  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.publishedTime - a.publishedTime;
  });

  return candidates.slice(0, limit).map((c) => c.article);
}

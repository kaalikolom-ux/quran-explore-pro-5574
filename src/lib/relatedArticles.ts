// src/lib/relatedArticles.ts
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import { SLUG_ALIASES } from "@/lib/slugAliases";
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
  excerpt_bn?: string | null;
  excerpt_en?: string | null;
}

export interface RelatedArticlesOptions {
  currentSlug?: string;
  excludeSlugs?: string[];
  excludeIds?: string[];
}

/**
 * Common broad tags that should receive minimal weighting so they don't drown
 * out specific, highly relevant topical tags.
 */
const GENERIC_TAGS = new Set([
  "কুরআনিক",
  "কুরআন অন্বেষা",
  "কুরআনিক গবেষণা",
  "গবেষণা",
  "রূট বিশ্লেষণ",
  "রুট বিশ্লেষণ",
  "শব্দমূল বিশ্লেষণ",
  "শব্দমূল",
  "শব্দতত্ত্ব",
  "ভাষাতত্ত্ব",
  "তাদাব্বুর",
  "৪:৮২ ফিল্টার",
  "আলম এম.",
  "এম. লিয়াকত",
  "alam m",
  "alam m.",
  "quraan.bd",
  "quran explorer",
  "quranic",
  "research",
  "root analysis",
  "কুরআন",
  "ইসলাম",
]);

/**
 * Common Bengali/English stop words to avoid artificial title matches on generic glue words.
 */
const TITLE_STOP_WORDS = new Set([
  "কুরআন",
  "কুরআনের",
  "কুরআনিক",
  "আয়াত",
  "আয়াতে",
  "আয়াতের",
  "সূরা",
  "সূরার",
  "একটি",
  "নাকি",
  "হলো",
  "হচ্ছে",
  "হবে",
  "হলে",
  "থেকে",
  "বনাম",
  "এবং",
  "কোনো",
  "কিভাবে",
  "কেন",
  "কী",
  "কি",
  "এই",
  "সেই",
  "এর",
  "ও",
  "বা",
  "পর",
  "আলোকে",
  "আলোচনা",
  "বিশ্লেষণ",
  "দৃষ্টিভঙ্গি",
  "তাত্ত্বিক",
  "প্রায়োগিক",
  "দর্শন",
  "বিশেষ",
  "অনুবাদ",
  "অর্থ",
  "পাঠ",
  "পর্ব",
]);

const EN_TITLE_STOP_WORDS = new Set([
  "quran",
  "quranic",
  "surah",
  "ayah",
  "verse",
  "analysis",
  "study",
  "perspective",
  "light",
  "modern",
  "scientific",
  "linguistic",
  "meaning",
  "concept",
  "from",
  "with",
  "about",
  "that",
  "this",
  "what",
  "into",
  "over",
]);

function normalizeString(str?: string | null): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}\p{M}]+/gu, "")
    .trim();
}

function getCanonicalSlug(slug?: string | null): string {
  if (!slug) return "";
  let clean = slug.trim();
  try {
    clean = decodeURIComponent(clean);
  } catch {}
  return SLUG_ALIASES[clean] || clean;
}

function extractVerseCitations(txt?: string | null): string[] {
  if (!txt) return [];
  const matches = txt.match(/(\d+[:：]\d+|[০-৯]+[:：][০-৯]+)/g) || [];
  return matches.map((m) =>
    m.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d).toString()).replace("：", ":")
  );
}

/**
 * Calculates high-relevance related articles for a given article based on:
 * 1. Specific topical tag matches (highest weight)
 * 2. Meaningful title keyword alignment
 * 3. Primary/secondary category matching
 * 4. Author continuity
 *
 * Guaranteed Strict Exclusion:
 * - Excludes current article regardless of slug aliases, URL variations, D1 vs static ID differences
 * - Excludes historical duplicates and articles with identical verse citation + topic words
 */
export function findRelatedArticles(
  currentArticle: TargetArticleInfo | null | undefined,
  limit: number = 3,
  currentSlugOrOptions?: string | RelatedArticlesOptions
): StaticArticleMeta[] {
  if (!currentArticle) {
    return STATIC_ARTICLES_META.filter((a) => a.published !== false).slice(0, limit);
  }

  const extraSlug =
    typeof currentSlugOrOptions === "string"
      ? currentSlugOrOptions
      : currentSlugOrOptions?.currentSlug;
  const optExcludeSlugs =
    typeof currentSlugOrOptions === "object" && Array.isArray(currentSlugOrOptions.excludeSlugs)
      ? currentSlugOrOptions.excludeSlugs
      : [];
  const optExcludeIds =
    typeof currentSlugOrOptions === "object" && Array.isArray(currentSlugOrOptions.excludeIds)
      ? currentSlugOrOptions.excludeIds
      : [];

  // 1. Build comprehensive set of excluded slugs (including all aliases both forward and reverse)
  const rawSlugs = [currentArticle.slug, extraSlug, ...optExcludeSlugs].filter(
    (s): s is string => Boolean(s && s.trim().length > 0)
  );
  const excludedSlugs = new Set<string>(rawSlugs);
  for (const s of rawSlugs) {
    const c = getCanonicalSlug(s);
    if (c) excludedSlugs.add(c);
  }
  for (const [k, v] of Object.entries(SLUG_ALIASES)) {
    if (excludedSlugs.has(v)) excludedSlugs.add(k);
    if (excludedSlugs.has(k)) excludedSlugs.add(v);
  }

  // 2. Build set of excluded IDs
  const excludedIds = new Set<string>(
    [currentArticle.id, ...optExcludeIds].filter((id): id is string => Boolean(id && id.trim().length > 0))
  );

  // 3. Normalization for duplicate and topic exclusion
  const currentBnNorm = normalizeString(currentArticle.title_bn);
  const currentEnNorm = normalizeString(currentArticle.title_en);
  const currVerses = extractVerseCitations(currentArticle.title_bn);

  // 4. Normalize current article tags (split specific vs generic)
  const currentTags = (currentArticle.tags || [])
    .map((t) => (typeof t === "string" ? t.trim().toLowerCase().replace(/^#/, "") : ""))
    .filter((t) => t.length > 0);
  const specificTags = new Set<string>(currentTags.filter((t) => !GENERIC_TAGS.has(t)));
  const genericTags = new Set<string>(currentTags.filter((t) => GENERIC_TAGS.has(t)));

  // 5. Target category IDs
  const targetCategoryIds = new Set<string>();
  if (currentArticle.category_id) targetCategoryIds.add(currentArticle.category_id);
  if (Array.isArray(currentArticle.category_ids)) {
    currentArticle.category_ids.forEach((cid) => {
      if (cid) targetCategoryIds.add(cid);
    });
  }

  // 6. Meaningful title words (>= 3 chars and not in stop words, stripping quotes/brackets)
  const titleWords = (currentArticle.title_bn || "")
    .split(/[\s,।:;—\-'"‘’“”()\[\]?!]+/)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w.length >= 3 && !TITLE_STOP_WORDS.has(w));

  const englishWords = (currentArticle.title_en || "")
    .split(/[^a-zA-Z0-9]+/)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w.length >= 4 && !GENERIC_TAGS.has(w) && !EN_TITLE_STOP_WORDS.has(w));

  interface ScoredArticle {
    article: StaticArticleMeta;
    score: number;
    publishedTime: number;
  }

  const candidates: ScoredArticle[] = [];

  for (const article of STATIC_ARTICLES_META) {
    // Basic validity
    if (article.published === false) continue;

    // Strict ID & Slug exclusions
    if (article.id && excludedIds.has(article.id)) continue;
    if (article.slug && excludedSlugs.has(article.slug)) continue;

    const candCanonical = getCanonicalSlug(article.slug);
    if (candCanonical && excludedSlugs.has(candCanonical)) continue;

    // Strict Normalized Title match (catches duplicates with slight punctuation/spacing differences)
    const candBnNorm = normalizeString(article.title_bn);
    if (candBnNorm && currentBnNorm && candBnNorm === currentBnNorm) continue;

    const candEnNorm = normalizeString(article.title_en);
    if (candEnNorm && currentEnNorm && candEnNorm === currentEnNorm) continue;

    // Verse citation match + shared words (e.g. historical revisions of same ayah study)
    const candVerses = extractVerseCitations(article.title_bn);
    if (currVerses.length > 0 && candVerses.length > 0) {
      if (currVerses.some((v) => candVerses.includes(v))) {
        const candWords = (article.title_bn || "")
          .split(/[\s,।:;—\-'"‘’“”()\[\]?!]+/)
          .map((w) => w.trim().toLowerCase())
          .filter((w) => w.length >= 3 && !TITLE_STOP_WORDS.has(w));
        const currTitle = currentArticle.title_bn || "";
        const commonWordCount = candWords.filter((w) => currTitle.includes(w)).length;
        if (commonWordCount >= 2) continue;
      }
    }

    let score = 0;
    let specificTagMatches = 0;

    // 1. Tag matching: High weight for specific topical tags, low weight for generic markers
    if (Array.isArray(article.tags)) {
      for (const t of article.tags) {
        const clean = typeof t === "string" ? t.trim().toLowerCase().replace(/^#/, "") : "";
        if (!clean) continue;
        if (specificTags.has(clean)) {
          score += 12;
          specificTagMatches++;
        } else if (genericTags.has(clean)) {
          score += 1;
        }
      }
    }
    // Thematic tag resonance bonus
    if (specificTagMatches >= 2) {
      score += 10;
    }

    // 2. Meaningful title & excerpt keyword matches
    if (titleWords.length > 0 && (article.title_bn || article.excerpt_bn)) {
      const candTitleLower = (article.title_bn || "").toLowerCase();
      const candExcerptLower = (article.excerpt_bn || "").toLowerCase();
      let matchedWords = 0;
      for (const word of titleWords) {
        if (candTitleLower.includes(word)) {
          score += 6;
          matchedWords++;
        } else if (candExcerptLower.includes(word)) {
          score += 3;
          matchedWords++;
        }
      }
      if (matchedWords >= 2) {
        score += 8;
      }
    }

    if (englishWords.length > 0 && (article.title_en || article.excerpt_en)) {
      const candEnTitle = (article.title_en || "").toLowerCase();
      const candEnExcerpt = (article.excerpt_en || "").toLowerCase();
      for (const word of englishWords) {
        if (candEnTitle.includes(word)) {
          score += 5;
        } else if (candEnExcerpt.includes(word)) {
          score += 2;
        }
      }
    }

    // 3. Category matching
    if (targetCategoryIds.size > 0) {
      if (article.category_id && targetCategoryIds.has(article.category_id)) {
        score += 4;
      }
      const candidateCatIds = (article as any).category_ids;
      if (Array.isArray(candidateCatIds)) {
        for (const cid of candidateCatIds) {
          if (cid && targetCategoryIds.has(cid)) {
            score += 2;
            break;
          }
        }
      }
    }

    // 4. Author continuity (gentle weight)
    if (currentArticle.author_id && article.author_id === currentArticle.author_id) {
      score += 1;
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

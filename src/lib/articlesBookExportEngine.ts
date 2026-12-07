// src/lib/articlesBookExportEngine.ts
// Print-Ready Book, Vector PDF, Standalone HTML & EPUB 3.0 Engine for Rich-Text Articles

import JSZip from "jszip";
import { formatArticleContent } from "@/lib/contentFormatter";
import {
  BANGLA_DISCLAIMER,
  ENGLISH_DISCLAIMER,
  parseArticleDisclaimer,
  stripArticleDisclaimerComment,
} from "@/components/ArticleDisclaimerBox";
import { ArticleExportItem, resolveAuthorMeta } from "@/lib/postExportImportEngine";
import { getCachedDynamicArticles } from "@/lib/dualSupportSync";

export type ArticleBookScope =
  | "all"
  | "single-post"
  | "single-author"
  | "multi-author"
  | "category";

export type ArticleBookPageSize = "A4" | "A5" | "book-55x85";
export type ArticleBookLang = "bn" | "en" | "bilingual";
export type ArticleBookSort =
  | "newest"
  | "oldest"
  | "title-asc"
  | "by-category"
  | "by-author";
export type ArticleBookTheme = "print-white" | "classic-cream";

export interface ArticleBookOptions {
  bookTitle: string;
  bookSubtitle: string;
  compilerName: string;
  forewordNote: string;
  language: ArticleBookLang;
  pageSize: ArticleBookPageSize;
  theme: ArticleBookTheme;
  fontSize: "sm" | "base" | "lg";
  includeCover: boolean;
  includeForeword: boolean;
  includeToc: boolean;
  includeMeta: boolean;
  includeExcerpt: boolean;
  includeDisclaimer: boolean;
  pageBreakPerArticle: boolean;
  mirrorMarginsForPrint: boolean;
  groupChaptersByCategory: boolean;
  showFreeDistributionNotice: boolean;
  originUrl?: string;
}

export interface ArticleBookFilterParams {
  scope: ArticleBookScope;
  singlePostId?: string;
  singleAuthorId?: string;
  multiAuthorIds?: string[];
  categoryIds?: string[];
  includeDrafts?: boolean;
  sortBy?: ArticleBookSort;
  searchQuery?: string;
}

export function createDefaultArticleBookOptions(
  overrides: Partial<ArticleBookOptions> = {}
): ArticleBookOptions {
  return {
    bookTitle: "কুরআন অন্বেষা — প্রবন্ধ সংকলন",
    bookSubtitle: "কুরআন অন্বেষা (quraan.bd) প্রকাশিত নির্বাচিত প্রবন্ধাবলি",
    compilerName: "কুরআন অন্বেষা (quraan.bd)",
    forewordNote: "",
    language: "bn",
    pageSize: "A4",
    theme: "print-white",
    fontSize: "base",
    includeCover: true,
    includeForeword: false,
    includeToc: true,
    includeMeta: true,
    includeExcerpt: true,
    includeDisclaimer: true,
    pageBreakPerArticle: true,
    mirrorMarginsForPrint: false,
    groupChaptersByCategory: false,
    showFreeDistributionNotice: true,
    ...overrides,
  };
}

export function getCanonicalAuthorKey(article: Partial<ArticleExportItem>): {
  key: string;
  nameBn: string;
  nameEn: string;
} {
  const meta = resolveAuthorMeta(article.author, article.author_id);
  return {
    key: meta.id || meta.slug || meta.name_bn,
    nameBn: meta.name_bn || article.author?.name_bn || "আলম এম.",
    nameEn: meta.name_en || article.author?.name_en || "Alam M",
  };
}

export function getArticleCategoryKeys(article: Partial<ArticleExportItem>): string[] {
  const keys = new Set<string>();
  if (article.category_id) keys.add(String(article.category_id));
  if (article.category?.id) keys.add(String(article.category.id));
  if (article.category?.slug) keys.add(String(article.category.slug));
  if (Array.isArray(article.category_ids)) {
    for (const cid of article.category_ids) {
      if (cid) keys.add(String(cid));
    }
  }
  if (Array.isArray(article.categories)) {
    for (const c of article.categories) {
      if (c?.id) keys.add(String(c.id));
      if (c?.slug) keys.add(String(c.slug));
    }
  }
  return Array.from(keys);
}

export function getPrimaryCategoryLabel(
  article: Partial<ArticleExportItem>,
  categoriesList: any[] = [],
  lang: "bn" | "en" = "bn"
): string {
  if (Array.isArray(article.categories) && article.categories.length > 0) {
    const first = article.categories[0];
    if (first) {
      return lang === "en" && first.name_en ? first.name_en : first.name_bn || first.name_en || "সাধারণ";
    }
  }
  if (article.category) {
    return lang === "en" && article.category.name_en
      ? article.category.name_en
      : article.category.name_bn || article.category.name_en || "সাধারণ";
  }
  const cid = article.category_id || article.category_ids?.[0];
  if (cid && Array.isArray(categoriesList)) {
    const found = categoriesList.find((c) => c.id === cid || c.slug === cid);
    if (found) {
      return lang === "en" && found.name_en ? found.name_en : found.name_bn || found.name_en || "সাধারণ";
    }
  }
  return lang === "en" ? "Quranic Research" : "কুরআনিক গবেষণা";
}

export function filterArticlesForBook(
  articles: ArticleExportItem[],
  params: ArticleBookFilterParams,
  categoriesList: any[] = []
): ArticleExportItem[] {
  let filtered = articles.filter((a) => !a.deleted_at);

  if (!params.includeDrafts) {
    filtered = filtered.filter((a) => a.published !== false && (a as any).published !== 0);
  }

  if (params.scope === "single-post") {
    if (!params.singlePostId) {
      filtered = [];
    } else {
      filtered = filtered.filter(
        (a) => a.id === params.singlePostId || a.slug === params.singlePostId
      );
    }
  } else if (params.scope === "single-author") {
    if (!params.singleAuthorId) {
      filtered = [];
    } else {
      filtered = filtered.filter((a) => {
        const canonical = getCanonicalAuthorKey(a);
        return (
          canonical.key === params.singleAuthorId ||
          a.author_id === params.singleAuthorId ||
          a.author?.id === params.singleAuthorId
        );
      });
    }
  } else if (params.scope === "multi-author") {
    const selected = new Set(params.multiAuthorIds || []);
    if (selected.size === 0) {
      filtered = [];
    } else {
      filtered = filtered.filter((a) => {
        const canonical = getCanonicalAuthorKey(a);
        return (
          selected.has(canonical.key) ||
          (a.author_id ? selected.has(a.author_id) : false) ||
          (a.author?.id ? selected.has(a.author.id) : false)
        );
      });
    }
  } else if (params.scope === "category") {
    const selectedCats = new Set(params.categoryIds || []);
    if (selectedCats.size === 0) {
      filtered = [];
    } else {
      // Also match category slugs cleanly if IDs or slugs are passed
      for (const cat of categoriesList) {
        if (selectedCats.has(cat.id) && cat.slug) selectedCats.add(cat.slug);
        if (cat.slug && selectedCats.has(cat.slug) && cat.id) selectedCats.add(cat.id);
      }
      filtered = filtered.filter((a) => {
        const keys = getArticleCategoryKeys(a);
        return keys.some((k) => selectedCats.has(k));
      });
    }
  }

  const q = (params.searchQuery || "").trim().toLowerCase();
  if (q && params.scope !== "single-post") {
    filtered = filtered.filter((a) => {
      const authorMeta = getCanonicalAuthorKey(a);
      const catLabel = getPrimaryCategoryLabel(a, categoriesList, "bn");
      return (
        (a.title_bn || "").toLowerCase().includes(q) ||
        (a.title_en || "").toLowerCase().includes(q) ||
        (a.slug || "").toLowerCase().includes(q) ||
        authorMeta.nameBn.toLowerCase().includes(q) ||
        authorMeta.nameEn.toLowerCase().includes(q) ||
        catLabel.toLowerCase().includes(q)
      );
    });
  }

  const sortBy = params.sortBy || "newest";
  filtered.sort((a, b) => {
    if (sortBy === "oldest") {
      return (
        new Date(a.published_at || a.created_at || 0).getTime() -
        new Date(b.published_at || b.created_at || 0).getTime()
      );
    }
    if (sortBy === "title-asc") {
      return (a.title_bn || a.title_en || "").localeCompare(b.title_bn || b.title_en || "", "bn");
    }
    if (sortBy === "by-category") {
      const catA = getPrimaryCategoryLabel(a, categoriesList, "bn");
      const catB = getPrimaryCategoryLabel(b, categoriesList, "bn");
      const cmp = catA.localeCompare(catB, "bn");
      if (cmp !== 0) return cmp;
      return (
        new Date(b.published_at || b.created_at || 0).getTime() -
        new Date(a.published_at || a.created_at || 0).getTime()
      );
    }
    if (sortBy === "by-author") {
      const auA = getCanonicalAuthorKey(a).nameBn;
      const auB = getCanonicalAuthorKey(b).nameBn;
      const cmp = auA.localeCompare(auB, "bn");
      if (cmp !== 0) return cmp;
      return (
        new Date(b.published_at || b.created_at || 0).getTime() -
        new Date(a.published_at || a.created_at || 0).getTime()
      );
    }
    return (
      new Date(b.published_at || b.created_at || 0).getTime() -
      new Date(a.published_at || a.created_at || 0).getTime()
    );
  });

  return filtered;
}

function hasRichHtmlMarkup(html?: string | null): boolean {
  if (!html) return false;
  return html.includes("<div class=") || html.includes("<table") || html.includes("class=");
}

/**
 * Hydrates full rich-text content_bn & content_en for each selected article,
 * combining STATIC_ARTICLES, IndexedDB cache, and D1 API (/api/public/articles?slug=...)
 */
export async function hydrateArticlesFullContent(
  articles: ArticleExportItem[],
  onProgress?: (loaded: number, total: number, currentTitle: string) => void
): Promise<ArticleExportItem[]> {
  if (articles.length === 0) return [];

  let staticMap = new Map<string, any>();
  try {
    const { STATIC_ARTICLES } = await import("@/lib/staticArticlesData");
    for (const sa of STATIC_ARTICLES) {
      if (sa.id) staticMap.set(String(sa.id), sa);
      if (sa.slug) staticMap.set(String(sa.slug), sa);
    }
  } catch (err) {
    console.warn("Could not load staticArticlesData for book export:", err);
  }

  let cachedMap = new Map<string, any>();
  try {
    const cached = await getCachedDynamicArticles();
    if (Array.isArray(cached)) {
      for (const ca of cached) {
        if (ca?.id) cachedMap.set(String(ca.id), ca);
        if (ca?.slug) cachedMap.set(String(ca.slug), ca);
      }
    }
  } catch {}

  const hydrated: ArticleExportItem[] = new Array(articles.length);
  const total = articles.length;
  let completed = 0;

  const CONCURRENCY = 6;
  let cursor = 0;

  const worker = async () => {
    while (cursor < total) {
      const idx = cursor++;
      const art = articles[idx];
      if (!art) continue;
      const staticMatch =
        staticMap.get(String(art.slug || "")) || staticMap.get(String(art.id || ""));
      const cachedMatch =
        cachedMap.get(String(art.slug || "")) || cachedMap.get(String(art.id || ""));

      let contentBn = art.content_bn || cachedMatch?.content_bn || "";
      let contentEn = art.content_en || cachedMatch?.content_en || "";

      // Fetch fresh D1/API body when not yet loaded or if article isn't in static data
      if ((!contentBn || contentBn.trim().length < 25 || !staticMatch) && (art.slug || art.id)) {
        try {
          const slugOrId = encodeURIComponent(art.slug || art.id);
          const res = await fetch(`/api/public/articles?slug=${slugOrId}`, {
            headers: { Accept: "application/json" },
          });
          if (res.ok) {
            const fullJson = await res.json();
            if (fullJson && typeof fullJson === "object") {
              if (fullJson.content_bn && fullJson.content_bn.trim().length > 20) {
                contentBn = fullJson.content_bn;
              }
              if (fullJson.content_en && fullJson.content_en.trim().length > 20) {
                contentEn = fullJson.content_en;
              }
            }
          }
        } catch {}
      }

      // Preserve rich HTML version from static bundle if DB stripped rich classes (matches article reader logic)
      if (staticMatch?.content_bn) {
        if (!contentBn || contentBn.trim().length < 25) {
          contentBn = staticMatch.content_bn;
        } else if (
          hasRichHtmlMarkup(staticMatch.content_bn) &&
          (!hasRichHtmlMarkup(contentBn) || staticMatch.content_bn.length > contentBn.length * 1.3)
        ) {
          contentBn = staticMatch.content_bn;
        }
      }
      if (staticMatch?.content_en && (!contentEn || contentEn.trim().length < 25)) {
        contentEn = staticMatch.content_en;
      }

      const resolvedAuthor = art.author || staticMatch?.author || cachedMatch?.author || null;
      const resolvedCategory = art.category || staticMatch?.category || cachedMatch?.category || null;
      const resolvedCategories = art.categories ?? staticMatch?.categories ?? cachedMatch?.categories;
      const resolvedCategoryIds = art.category_ids ?? staticMatch?.category_ids ?? cachedMatch?.category_ids;

      hydrated[idx] = {
        ...art,
        author: resolvedAuthor,
        category: resolvedCategory,
        ...(resolvedCategories ? { categories: resolvedCategories } : {}),
        ...(resolvedCategoryIds ? { category_ids: resolvedCategoryIds } : {}),
        content_bn: contentBn || "",
        content_en: contentEn || "",
      };

      completed++;
      onProgress?.(completed, total, art.title_bn || art.title_en || art.slug || "");
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, total) }, () => worker())
  );

  return hydrated;
}

function escapeHtml(str?: string | null): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toBengaliDigits(val: number | string): string {
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(val).replace(/\d/g, (d) => bnDigits[Number(d)] ?? d);
}

function formatDateBn(dateVal?: string | null): string {
  if (!dateVal) return "";
  try {
    const d = new Date(dateVal);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function sanitizeBookFilename(title: string, fallback = "quran-explore-book"): string {
  const ascii = (title || "")
    .toLowerCase()
    .replace(/[^\w\s-]+/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const date = new Date().toISOString().slice(0, 10);
  return `${ascii || fallback}-${date}`;
}

function buildArticleBodyHtml(
  article: ArticleExportItem,
  options: ArticleBookOptions
): { bnHtml: string; enHtml: string; disclaimerBn: string; disclaimerEn: string; showDisclaimer: boolean } {
  const title = article.title_bn || article.title_en || "";
  const rawBn = article.content_bn || "";
  const rawEn = article.content_en || "";

  const disc = parseArticleDisclaimer(rawBn || rawEn);
  const cleanBn = stripArticleDisclaimerComment(rawBn);
  const cleanEn = stripArticleDisclaimerComment(rawEn);

  const bnHtml = cleanBn ? formatArticleContent(cleanBn, title) : "";
  const enHtml = cleanEn ? formatArticleContent(cleanEn, article.title_en || title) : "";

  return {
    bnHtml,
    enHtml,
    disclaimerBn: disc.bn || BANGLA_DISCLAIMER,
    disclaimerEn: disc.en || ENGLISH_DISCLAIMER,
    showDisclaimer: options.includeDisclaimer && disc.enabled,
  };
}

function getPageCssRules(options: ArticleBookOptions): string {
  const sizeDecl =
    options.pageSize === "A5"
      ? "A5 portrait"
      : options.pageSize === "book-55x85"
      ? "5.5in 8.5in"
      : "A4 portrait";

  const marginDecl = options.mirrorMarginsForPrint
    ? options.pageSize === "A4"
      ? "18mm 16mm 20mm 16mm"
      : "14mm 13mm 16mm 13mm"
    : options.pageSize === "A4"
    ? "18mm"
    : "14mm";

  const leftRightBinding = options.mirrorMarginsForPrint
    ? `
    @page :left {
      margin-left: ${options.pageSize === "A4" ? "14mm" : "11mm"};
      margin-right: ${options.pageSize === "A4" ? "22mm" : "18mm"};
    }
    @page :right {
      margin-left: ${options.pageSize === "A4" ? "22mm" : "18mm"};
      margin-right: ${options.pageSize === "A4" ? "14mm" : "11mm"};
    }`
    : "";

  const origin = options.originUrl || (typeof window !== "undefined" ? window.location.origin : "https://www.quraan.bd");

  const fontSizePx = options.fontSize === "sm" ? "14px" : options.fontSize === "lg" ? "17.5px" : "15.5px";
  const printFontSizePt = options.fontSize === "sm" ? "9.8pt" : options.fontSize === "lg" ? "11.8pt" : "10.8pt";
  const bg = options.theme === "classic-cream" ? "#fbf7ef" : "#ffffff";
  const surface = options.theme === "classic-cream" ? "#f4ecdc" : "#f7faf9";

  return `
  @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');
  @font-face {
    font-family: 'Bornomala';
    src: url('${origin}/fonts/Bornomala-Regular.woff2') format('woff2');
    font-weight: 100 500;
    font-style: normal;
    font-display: swap;
    unicode-range: U+0951-0952, U+0964-0965, U+0980-09FE, U+200C-200D, U+20B9, U+25CC;
  }
  @font-face {
    font-family: 'Bornomala';
    src: url('${origin}/fonts/Bornomala-Bold.woff2') format('woff2');
    font-weight: 600 900;
    font-style: normal;
    font-display: swap;
    unicode-range: U+0951-0952, U+0964-0965, U+0980-09FE, U+200C-200D, U+20B9, U+25CC;
  }
  @font-face {
    font-family: 'Quran Sans Latin';
    src: url('${origin}/fonts/noto-sans-bengali-latin-v33.woff2') format('woff2');
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
    unicode-range: U+0000-00FF, U+2000-206F, U+20AC, U+2122;
  }
  @font-face {
    font-family: 'Noto Sans Bengali';
    src: url('${origin}/fonts/noto-sans-bengali-v33.woff2') format('woff2');
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
  }

  @page {
    size: ${sizeDecl};
    margin: ${marginDecl};
    @top-center {
      content: "${escapeHtml(options.bookTitle).replace(/"/g, '\\"')}";
      font-family: 'Quran Sans Latin', 'Bornomala', 'Noto Sans Bengali', sans-serif;
      font-size: 8.5pt;
      color: #64748b;
    }
    @bottom-center {
      content: counter(page);
      font-family: 'Quran Sans Latin', 'Bornomala', 'Noto Sans Bengali', sans-serif;
      font-size: 9pt;
      font-weight: 600;
      color: #0f5c4d;
    }
  }
  @page :first {
    @top-center { content: none; }
    @bottom-center { content: none; }
  }
  ${leftRightBinding}

  :root {
    --book-bg: ${bg};
    --book-surface: ${surface};
    --book-ink: #17201c;
    --book-muted: #4b5563;
    --book-primary: #0f5c4d;
    --book-gold: #8b6826;
    --book-border: #d5ddd9;
    --font-bn: 'Quran Sans Latin', 'Bornomala', 'Noto Sans Bengali', 'Kalpurush', 'SolaimanLipi', system-ui, sans-serif;
    --font-sans: 'Quran Sans Latin', 'Bornomala', 'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-ar: 'Amiri', 'Scheherazade New', 'Traditional Arabic', serif;
  }

  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: var(--book-bg);
    color: var(--book-ink);
    font-family: var(--font-bn);
    font-size: ${fontSizePx};
    line-height: 1.78;
    -webkit-font-smoothing: antialiased;
  }

  .toolbar {
    position: sticky;
    top: 0;
    z-index: 100;
    background: #0f5c4d;
    color: #ffffff;
    padding: 10px 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-family: var(--font-sans);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.14);
  }
  .toolbar-meta {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .toolbar-title {
    font-size: 0.95rem;
    font-weight: 700;
  }
  .toolbar-hint {
    font-size: 0.78rem;
    opacity: 0.9;
  }
  .toolbar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .toolbar-btn {
    border: 1px solid rgba(255, 255, 255, 0.35);
    background: rgba(255, 255, 255, 0.14);
    color: #ffffff;
    padding: 7px 14px;
    border-radius: 8px;
    font-family: var(--font-sans);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
  }
  .toolbar-btn-primary {
    background: #ffffff;
    color: #0f5c4d;
    border-color: #ffffff;
  }

  .book-shell {
    max-width: ${options.pageSize === "A5" ? "640px" : options.pageSize === "book-55x85" ? "660px" : "820px"};
    margin: 0 auto;
    padding: 28px 24px 64px;
  }

  .cover-page {
    min-height: 78vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: center;
    padding: 48px 34px;
    border: 2px solid var(--book-primary);
    outline: 6px solid var(--book-surface);
    border-radius: 14px;
    background: radial-gradient(circle at top, rgba(15, 92, 77, 0.06), transparent 65%), var(--book-bg);
    margin-bottom: 42px;
    page-break-after: always;
    break-after: page;
  }
  .cover-top-bismillah {
    font-family: var(--font-ar);
    font-size: 1.7rem;
    color: var(--book-primary);
    margin-bottom: 12px;
  }
  .cover-badge {
    display: inline-block;
    padding: 5px 16px;
    border-radius: 999px;
    border: 1px solid rgba(15, 92, 77, 0.35);
    background: rgba(15, 92, 77, 0.08);
    color: var(--book-primary);
    font-family: var(--font-sans);
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    margin-bottom: 18px;
  }
  .cover-title {
    font-size: 2.05rem;
    font-weight: 800;
    line-height: 1.32;
    color: #0b473b;
    margin: 0 0 14px;
  }
  .cover-subtitle {
    font-size: 1.08rem;
    color: var(--book-muted);
    max-width: 580px;
    margin: 0 auto 24px;
    line-height: 1.6;
  }
  .cover-divider {
    width: 110px;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--book-primary), transparent);
    margin: 18px auto 26px;
  }
  .cover-stats {
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    font-family: var(--font-sans);
    font-size: 0.84rem;
    margin-bottom: 18px;
  }
  .cover-stat-pill {
    padding: 6px 14px;
    border-radius: 8px;
    background: var(--book-surface);
    border: 1px solid var(--book-border);
    color: var(--book-ink);
  }
  .cover-footer {
    border-top: 1px dashed var(--book-border);
    padding-top: 18px;
    font-family: var(--font-sans);
    font-size: 0.84rem;
    color: var(--book-muted);
    line-height: 1.7;
  }
  .cover-footer strong { color: var(--book-primary); }

  .foreword-page, .toc-page {
    padding: 28px;
    border: 1px solid var(--book-border);
    border-radius: 12px;
    background: var(--book-surface);
    margin-bottom: 36px;
    page-break-after: always;
    break-after: page;
  }
  .section-heading-bar {
    font-family: var(--font-sans);
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--book-primary);
    border-bottom: 2px solid var(--book-primary);
    padding-bottom: 8px;
    margin: 0 0 18px;
  }
  .toc-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .toc-group-header {
    font-family: var(--font-sans);
    font-size: 0.92rem;
    font-weight: 800;
    color: var(--book-gold);
    background: rgba(139, 104, 38, 0.08);
    border-left: 3px solid var(--book-gold);
    padding: 6px 12px;
    margin: 14px 0 8px;
    border-radius: 0 6px 6px 0;
  }
  .toc-item {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 4px;
    border-bottom: 1px dotted var(--book-border);
    font-size: 0.93rem;
  }
  .toc-item a {
    color: var(--book-ink);
    text-decoration: none;
    font-weight: 600;
    flex: 1;
  }
  .toc-item a:hover { color: var(--book-primary); text-decoration: underline; }
  .toc-meta {
    font-family: var(--font-sans);
    font-size: 0.78rem;
    color: var(--book-muted);
    white-space: nowrap;
  }

  .chapter-part-banner {
    margin: 30px 0 18px;
    padding: 18px 22px;
    border: 1px solid rgba(15, 92, 77, 0.35);
    border-left: 5px solid var(--book-primary);
    background: rgba(15, 92, 77, 0.06);
    border-radius: 10px;
    page-break-after: avoid;
    break-after: avoid;
  }
  .chapter-part-label {
    font-family: var(--font-sans);
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--book-primary);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .chapter-part-title {
    margin: 4px 0 0;
    font-size: 1.35rem;
    font-weight: 800;
    color: #0b473b;
  }

  .article-chapter {
    margin-bottom: 44px;
    padding-bottom: 28px;
    border-bottom: 1px solid var(--book-border);
    ${options.pageBreakPerArticle ? "page-break-before: always; break-before: page;" : ""}
  }
  .article-chapter:first-of-type {
    page-break-before: auto;
    break-before: auto;
  }
  .article-header {
    margin-bottom: 20px;
    padding-bottom: 14px;
    border-bottom: 2px solid var(--book-border);
    page-break-after: avoid;
    break-after: avoid;
  }
  .article-kicker {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-family: var(--font-sans);
    font-size: 0.78rem;
    color: var(--book-primary);
    font-weight: 700;
    margin-bottom: 8px;
  }
  .article-chip {
    display: inline-block;
    padding: 2px 9px;
    border-radius: 999px;
    background: rgba(15, 92, 77, 0.09);
    border: 1px solid rgba(15, 92, 77, 0.25);
    color: #0b473b;
  }
  .article-title {
    margin: 0 0 8px;
    font-size: 1.52rem;
    font-weight: 800;
    line-height: 1.35;
    color: #0b473b;
  }
  .article-title-en {
    margin: 0 0 10px;
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--book-muted);
    line-height: 1.45;
  }
  .article-byline {
    font-family: var(--font-sans);
    font-size: 0.82rem;
    color: var(--book-muted);
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .article-excerpt {
    margin: 12px 0 0;
    padding: 10px 14px;
    background: var(--book-surface);
    border-left: 3px solid var(--book-gold);
    border-radius: 0 8px 8px 0;
    font-size: 0.93rem;
    color: #374151;
  }

  /* Rich-Text Content Print & Typography Fidelity */
  .article-body {
    color: var(--book-ink) !important;
    word-break: break-word;
    overflow-wrap: anywhere;
  }
  .article-body * {
    max-width: 100%;
    color: inherit;
  }
  /* Neutralize dark-mode hardcoded Tailwind classes cleanly for paper/PDF */
  .article-body [class*="text-gray-"],
  .article-body [class*="text-slate-"],
  .article-body [class*="text-zinc-"],
  .article-body [class*="text-neutral-"],
  .article-body [class*="text-white"],
  .article-body [class*="text-foreground"] {
    color: var(--book-ink) !important;
  }
  .article-body [class*="text-emerald"],
  .article-body [class*="text-teal"],
  .article-body [class*="text-primary"] {
    color: #0f5c4d !important;
  }
  .article-body [class*="text-amber"],
  .article-body [class*="text-[#d4af37]"],
  .article-body [class*="text-[#b88e58]"] {
    color: #7c5812 !important;
  }
  .article-body [class*="bg-"] {
    background-color: var(--book-surface) !important;
    background-image: none !important;
  }
  .article-body [class*="bg-primary/10"],
  .article-body [class*="bg-emerald"] {
    background-color: #f1f7f5 !important;
  }
  .article-body [class*="bg-amber"] {
    background-color: #fefaf0 !important;
  }
  .article-body p {
    margin: 0 0 0.85em;
    text-align: justify;
  }
  .article-body h1,
  .article-body h2,
  .article-body h3,
  .article-body h4 {
    color: #0b473b !important;
    font-weight: 800;
    line-height: 1.38;
    margin: 1.35em 0 0.55em;
    page-break-after: avoid;
    break-after: avoid;
  }
  .article-body h2 {
    font-size: 1.24rem;
    border-bottom: 1px solid var(--book-border);
    padding-bottom: 4px;
  }
  .article-body h3 { font-size: 1.1rem; }
  .article-body h4 { font-size: 1rem; }
  .article-body ul, .article-body ol {
    margin: 0.6em 0 1em;
    padding-left: 1.45em;
  }
  .article-body li {
    margin-bottom: 0.4em;
  }
  .article-body blockquote {
    position: relative;
    margin: 1.1em 0;
    padding: 12px 16px;
    border: 1px solid rgba(15, 92, 77, 0.25);
    border-left: 4px solid var(--book-primary) !important;
    background: #f3f8f6 !important;
    border-radius: 8px;
    font-style: italic;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .article-body table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.1em 0;
    font-size: 0.9em;
    font-family: var(--font-sans);
  }
  .article-body th, .article-body td {
    border: 1px solid #cbd5e1 !important;
    padding: 8px 10px;
    text-align: left;
    vertical-align: top;
  }
  .article-body th {
    background: #eaf3f0 !important;
    color: #0b473b !important;
    font-weight: 700;
  }
  .article-body tr {
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .article-body .font-arabic,
  .article-body .arabic,
  .article-body [dir="rtl"] {
    font-family: var(--font-ar) !important;
    direction: rtl;
    text-align: right;
    color: #0b473b !important;
    font-size: 1.28em;
    line-height: 2.05;
  }
  .article-body [class*="border-l-"] {
    border-left-width: 4px !important;
    border-left-style: solid !important;
    border-left-color: var(--book-primary) !important;
  }
  .article-body [class*="rounded-"] {
    border-radius: 8px;
  }
  .article-body [class*="border"] {
    border-color: var(--book-border);
  }
  .article-body [class*="p-4"],
  .article-body [class*="p-5"],
  .article-body [class*="p-6"] {
    padding: 12px 15px;
    margin: 10px 0;
  }
  .article-body [class*="grid"] {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 10px;
  }
  .article-body [class*="space-y-"] > * + * {
    margin-top: 10px;
  }
  .article-body a {
    color: #0f5c4d !important;
    text-decoration: underline;
  }
  .article-body hr {
    border: 0;
    border-top: 1px solid var(--book-border);
    margin: 18px 0;
  }
  .bilingual-divider {
    margin: 22px 0 14px;
    padding: 6px 12px;
    background: var(--book-surface);
    border-left: 3px solid var(--book-gold);
    font-family: var(--font-sans);
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--book-gold);
  }

  .article-disclaimer {
    margin-top: 20px;
    padding: 12px 15px;
    border: 1px solid rgba(139, 104, 38, 0.35);
    border-left: 4px solid var(--book-gold);
    background: #fcf8ef;
    border-radius: 8px;
    font-size: 0.85rem;
    line-height: 1.65;
    color: #374151;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .article-disclaimer-title {
    font-family: var(--font-sans);
    font-weight: 700;
    color: var(--book-gold);
    margin-bottom: 4px;
    font-size: 0.82rem;
  }

  .search-box {
    width: 100%;
    padding: 10px 14px;
    border: 1px solid var(--book-border);
    border-radius: 8px;
    font-family: var(--font-sans);
    font-size: 0.92rem;
    margin-bottom: 24px;
    background: #ffffff;
  }

  .book-colophon {
    margin-top: 36px;
    padding: 20px;
    border-top: 2px solid var(--book-primary);
    background: var(--book-surface);
    border-radius: 8px;
    text-align: center;
    font-family: var(--font-sans);
    font-size: 0.84rem;
    color: var(--book-muted);
    line-height: 1.7;
  }

  @media print {
    html, body {
      background: #ffffff !important;
      color: #000000 !important;
      font-size: ${printFontSizePt};
    }
    .toolbar, .search-box, .no-print {
      display: none !important;
    }
    .book-shell {
      max-width: 100% !important;
      padding: 0 !important;
      margin: 0 !important;
    }
    .cover-page {
      min-height: 92vh;
      box-shadow: none !important;
      outline: none !important;
    }
    .article-body p {
      orphans: 3;
      widows: 3;
    }
    a {
      text-decoration: none !important;
    }
  }`;
}

export function generateArticlesHtmlBook(
  options: ArticleBookOptions,
  articles: ArticleExportItem[],
  categoriesList: any[] = [],
  includeToolbar = true
): string {
  const dateBn = new Date().toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const uniqueAuthors = Array.from(
    new Set(articles.map((a) => getCanonicalAuthorKey(a).nameBn).filter(Boolean))
  );

  // Build grouped or flat TOC
  let lastTocCat = "";
  const tocItemsHtml = articles
    .map((art, idx) => {
      const catLabel = getPrimaryCategoryLabel(art, categoriesList, options.language === "en" ? "en" : "bn");
      const authorMeta = getCanonicalAuthorKey(art);
      const chapterTitle =
        options.language === "en"
          ? art.title_en || art.title_bn
          : art.title_bn || art.title_en;

      let groupHeader = "";
      if (options.groupChaptersByCategory && catLabel !== lastTocCat) {
        lastTocCat = catLabel;
        groupHeader = `<li class="toc-group-header">${escapeHtml(catLabel)}</li>`;
      }

      const numLabel =
        options.language === "en" ? `${idx + 1}.` : `${toBengaliDigits(idx + 1)}।`;

      return `${groupHeader}
      <li class="toc-item">
        <a href="#article-${idx + 1}">${numLabel} ${escapeHtml(chapterTitle)}</a>
        <span class="toc-meta">${escapeHtml(
          options.language === "en" ? authorMeta.nameEn : authorMeta.nameBn
        )}</span>
      </li>`;
    })
    .join("\n");

  let lastPartCat = "";
  const chaptersHtml = articles
    .map((art, idx) => {
      const authorMeta = getCanonicalAuthorKey(art);
      const catLabel = getPrimaryCategoryLabel(
        art,
        categoriesList,
        options.language === "en" ? "en" : "bn"
      );
      const dateStr = formatDateBn(art.published_at || art.created_at);
      const titlePrimary =
        options.language === "en"
          ? art.title_en || art.title_bn
          : art.title_bn || art.title_en;
      const titleSecondary =
        options.language === "bilingual" && art.title_en && art.title_en !== art.title_bn
          ? art.title_en
          : "";

      const excerptText =
        options.language === "en"
          ? art.excerpt_en || art.excerpt_bn || ""
          : art.excerpt_bn || art.excerpt_en || "";

      const body = buildArticleBodyHtml(art, options);

      let partBanner = "";
      if (options.groupChaptersByCategory && catLabel !== lastPartCat) {
        lastPartCat = catLabel;
        partBanner = `
        <div class="chapter-part-banner">
          <div class="chapter-part-label">${
            options.language === "en" ? "Category Section" : "বিষয়ভিত্তিক অধ্যায়"
          }</div>
          <h2 class="chapter-part-title">${escapeHtml(catLabel)}</h2>
        </div>`;
      }

      const numBadge =
        options.language === "en"
          ? `Article ${idx + 1}`
          : `প্রবন্ধ ${toBengaliDigits(idx + 1)}`;

      let contentSection = "";
      if (options.language === "bn") {
        contentSection = `<div class="article-body">${body.bnHtml || body.enHtml || "<p>বিষয়বস্তু পাওয়া যায়নি।</p>"}</div>`;
      } else if (options.language === "en") {
        contentSection = `<div class="article-body" lang="en">${body.enHtml || body.bnHtml || "<p>Content unavailable.</p>"}</div>`;
      } else {
        contentSection = `
          ${body.bnHtml ? `<div class="article-body">${body.bnHtml}</div>` : ""}
          ${
            body.enHtml
              ? `<div class="bilingual-divider">English Version</div><div class="article-body" lang="en">${body.enHtml}</div>`
              : ""
          }`;
      }

      const disclaimerBlock = body.showDisclaimer
        ? `<div class="article-disclaimer">
            <div class="article-disclaimer-title">${
              options.language === "en"
                ? "Quranic Principle (Surah An-Nisa 4:82)"
                : "কুরআনিক ঘোষণা ও পাঠকদের প্রতি বিনীত অনুরোধ (সূরা আন-নিসা ৪:৮২)"
            }</div>
            <div>${escapeHtml(options.language === "en" ? body.disclaimerEn : body.disclaimerBn)}</div>
          </div>`
        : "";

      return `${partBanner}
      <article id="article-${idx + 1}" class="article-chapter">
        <header class="article-header">
          ${
            options.includeMeta
              ? `<div class="article-kicker">
                  <span class="article-chip">${numBadge}</span>
                  <span class="article-chip">${escapeHtml(catLabel)}</span>
                </div>`
              : ""
          }
          <h1 class="article-title">${escapeHtml(titlePrimary)}</h1>
          ${titleSecondary ? `<div class="article-title-en">${escapeHtml(titleSecondary)}</div>` : ""}
          ${
            options.includeMeta
              ? `<div class="article-byline">
                  <span>✍️ <strong>${escapeHtml(
                    options.language === "en" ? authorMeta.nameEn : authorMeta.nameBn
                  )}</strong></span>
                  ${dateStr ? `<span>📅 ${escapeHtml(dateStr)}</span>` : ""}
                  ${art.slug ? `<span>🔗 quraan.bd/articles/${escapeHtml(art.slug)}</span>` : ""}
                </div>`
              : ""
          }
          ${
            options.includeExcerpt && excerptText
              ? `<div class="article-excerpt">${escapeHtml(excerptText)}</div>`
              : ""
          }
        </header>
        ${contentSection}
        ${disclaimerBlock}
      </article>`;
    })
    .join("\n");

  const forewordHtml =
    options.includeForeword && options.forewordNote.trim()
      ? `<section class="foreword-page">
          <h2 class="section-heading-bar">প্রকাশকের কথা ও ভূমিকা</h2>
          <p style="white-space: pre-line; margin: 0;">${escapeHtml(options.forewordNote)}</p>
        </section>`
      : "";

  const colophonHtml = options.showFreeDistributionNotice
    ? `<footer class="book-colophon">
        <strong>${escapeHtml(options.bookTitle)}</strong><br/>
        সংকলন ও প্রকাশনা: <strong>${escapeHtml(options.compilerName)}</strong> &bull; ওয়েবসাইট: <strong>https://www.quraan.bd</strong><br/>
        কুরআনের জ্ঞান প্রচার ও প্রসারের উদ্দেশ্যে এই সংস্করণটি সম্পূর্ণ বিনামূল্যে পাঠযোগ্য, মুদ্রণযোগ্য ও বিতরণযোগ্য।
      </footer>`
    : "";

  const sizeLabel =
    options.pageSize === "A5"
      ? "A5 (বই সাইজ)"
      : options.pageSize === "book-55x85"
      ? '5.5" × 8.5" (মুদ্রণযোগ্য বই)'
      : "A4 (PDF ডকুমেন্ট)";

  return `<!DOCTYPE html>
<html lang="${options.language === "en" ? "en" : "bn"}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(sanitizeBookFilename(options.bookTitle))}</title>
  <style>${getPageCssRules(options)}</style>
</head>
<body>
  ${
    includeToolbar
      ? `<div class="toolbar no-print">
          <div class="toolbar-meta">
            <span class="toolbar-title">📖 ${escapeHtml(options.bookTitle)}</span>
            <span class="toolbar-hint">টিপস: প্রিন্ট ডায়ালগে Destination = "Save as PDF" দিলে ভেক্টর বাংলা PDF সেভ হবে &bull; পেজ: ${sizeLabel}</span>
          </div>
          <div class="toolbar-actions">
            <button type="button" class="toolbar-btn toolbar-btn-primary" onclick="window.print()">🖨️ প্রিন্ট / Save as PDF</button>
          </div>
        </div>`
      : ""
  }

  <main class="book-shell">
    ${
      options.includeCover
        ? `<section class="cover-page">
            <div>
              <div class="cover-top-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>
              <div class="cover-badge">কুরআন অন্বেষা গ্রন্থমালা • QURAAN.BD</div>
            </div>
            <div>
              <h1 class="cover-title">${escapeHtml(options.bookTitle)}</h1>
              ${
                options.bookSubtitle
                  ? `<p class="cover-subtitle">${escapeHtml(options.bookSubtitle)}</p>`
                  : ""
              }
              <div class="cover-divider"></div>
              <div class="cover-stats">
                <span class="cover-stat-pill">📚 মোট প্রবন্ধ: <strong>${toBengaliDigits(articles.length)}টি</strong></span>
                <span class="cover-stat-pill">✍️ লেখক: <strong>${escapeHtml(
                  uniqueAuthors.length === 1
                    ? uniqueAuthors[0]
                    : `${toBengaliDigits(uniqueAuthors.length)} জন`
                )}</strong></span>
                <span class="cover-stat-pill">📄 সংস্করণ: <strong>${dateBn}</strong></span>
              </div>
            </div>
            <div class="cover-footer">
              <div><strong>সংকলন ও প্রকাশক:</strong> ${escapeHtml(options.compilerName)}</div>
              <div><strong>সূত্র:</strong> https://www.quraan.bd</div>
              ${
                options.showFreeDistributionNotice
                  ? `<div>কুরআন প্রচার ও গবেষণার স্বার্থে সম্পূর্ণ বিনামূল্যে পাঠ ও বিতরণের জন্য উন্মুক্ত</div>`
                  : ""
              }
            </div>
          </section>`
        : ""
    }

    ${forewordHtml}

    ${
      options.includeToc && articles.length > 1
        ? `<section class="toc-page">
            <h2 class="section-heading-bar">📑 সূচিপত্র (Table of Contents)</h2>
            <ul class="toc-list">
              ${tocItemsHtml}
            </ul>
          </section>`
        : ""
    }

    <input
      type="search"
      id="bookSearchInput"
      class="search-box no-print"
      placeholder="🔍 বইয়ের ভেতর শিরোনাম বা শব্দ খুঁজুন..."
      oninput="(function(q){var s=q.toLowerCase().trim();document.querySelectorAll('.article-chapter').forEach(function(el){el.style.display=!s||el.textContent.toLowerCase().indexOf(s)!==-1?'':'none';});})(this.value)"
    />

    ${chaptersHtml}
    ${colophonHtml}
  </main>
</body>
</html>`;
}

/**
 * Opens clean vector print / Save-as-PDF window after fonts finish loading
 */
export function openArticlesPrintPdfWindow(
  options: ArticleBookOptions,
  articles: ArticleExportItem[],
  categoriesList: any[] = []
): void {
  const html = generateArticlesHtmlBook(options, articles, categoriesList, true);
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("পপ-আপ উইন্ডো ব্লক করা রয়েছে। অনুগ্রহ করে ব্রাউজারে পপ-আপ অনুমোদন করে আবার চেষ্টা করুন।");
    return;
  }

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  const triggerPrint = async () => {
    try {
      if ((printWindow.document as any).fonts?.ready) {
        await (printWindow.document as any).fonts.ready;
      }
    } catch {}
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 350);
  };

  printWindow.onload = () => {
    void triggerPrint();
  };
}

function htmlFragmentToXhtml(htmlFragment: string): string {
  if (typeof DOMParser === "undefined") {
    return htmlFragment
      .replace(/<br\s*>/gi, "<br/>")
      .replace(/<hr\s*>/gi, "<hr/>")
      .replace(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[\da-fA-F]+;)/g, "&amp;");
  }
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div class="article-body">${htmlFragment}</div>`, "text/html");
    const root = doc.body.firstElementChild;
    if (!root) return `<div class="article-body"></div>`;
    return new XMLSerializer().serializeToString(root);
  } catch {
    return `<div class="article-body"></div>`;
  }
}

/**
 * Generates standard EPUB 3.0 e-book containing rich-text chapters cleanly serialized to XHTML
 */
export async function generateArticlesEpub(
  options: ArticleBookOptions,
  articles: ArticleExportItem[],
  categoriesList: any[] = []
): Promise<Blob> {
  const zip = new JSZip();
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });

  zip.file(
    "META-INF/container.xml",
    `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml" />
  </rootfiles>
</container>`
  );

  const epubCss = `
body { font-family: 'Bornomala', 'Noto Serif Bengali', 'Noto Sans Bengali', serif; line-height: 1.75; margin: 5%; color: #17201c; }
h1, h2, h3, h4 { color: #0b473b; line-height: 1.35; }
.cover { text-align: center; padding: 12% 5%; }
.title { font-size: 1.8em; font-weight: bold; color: #0f5c4d; margin-bottom: 0.4em; }
.subtitle { font-size: 1.1em; color: #4b5563; margin-bottom: 1.5em; }
.meta-bar { font-size: 0.85em; color: #4b5563; border-bottom: 1px solid #d5ddd9; padding-bottom: 0.8em; margin-bottom: 1.2em; }
.excerpt { padding: 0.7em 1em; border-left: 3px solid #8b6826; background: #f8f5ee; margin: 1em 0; }
.font-arabic, .arabic, [dir="rtl"] { font-family: 'Amiri', serif; direction: rtl; text-align: right; color: #0f5c4d; font-size: 1.25em; line-height: 2; }
blockquote { border-left: 4px solid #0f5c4d; background: #f3f8f6; padding: 0.8em 1em; font-style: italic; margin: 1em 0; }
table { width: 100%; border-collapse: collapse; margin: 1em 0; font-size: 0.9em; }
th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
th { background: #eaf3f0; color: #0b473b; }
.disclaimer { margin-top: 1.5em; padding: 0.8em 1em; border-left: 4px solid #8b6826; background: #fcf8ef; font-size: 0.85em; }
`;
  zip.file("OEBPS/style.css", epubCss);

  const manifestItems: string[] = [
    `<item id="style" href="style.css" media-type="text/css"/>`,
    `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
    `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
  ];
  const spineItems: string[] = [];
  const navLiItems: string[] = [];
  const ncxNavPoints: string[] = [];
  let playOrder = 1;

  if (options.includeCover) {
    const coverXhtml = `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="bn" lang="bn">
<head><title>${escapeHtml(options.bookTitle)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body>
  <div class="cover">
    <p style="color:#0f5c4d;font-weight:bold;">কুরআন অন্বেষা গ্রন্থমালা • QURAAN.BD</p>
    <h1 class="title">${escapeHtml(options.bookTitle)}</h1>
    ${options.bookSubtitle ? `<p class="subtitle">${escapeHtml(options.bookSubtitle)}</p>` : ""}
    <p><strong>সংকলক / প্রকাশক:</strong> ${escapeHtml(options.compilerName)}</p>
    <p><strong>মোট প্রবন্ধ:</strong> ${articles.length}টি</p>
    ${
      options.includeForeword && options.forewordNote.trim()
        ? `<div style="margin-top:2em;text-align:left;border-top:1px solid #d5ddd9;padding-top:1em;"><p>${escapeHtml(
            options.forewordNote
          )}</p></div>`
        : ""
    }
  </div>
</body>
</html>`;
    zip.file("OEBPS/cover.xhtml", coverXhtml);
    manifestItems.push(`<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>`);
    spineItems.push(`<itemref idref="cover"/>`);
    navLiItems.push(`<li><a href="cover.xhtml">প্রচ্ছদ</a></li>`);
    ncxNavPoints.push(
      `<navPoint id="nav-cover" playOrder="${playOrder++}"><navLabel><text>প্রচ্ছদ</text></navLabel><content src="cover.xhtml"/></navPoint>`
    );
  }

  articles.forEach((art, idx) => {
    const fileId = `ch_${idx + 1}`;
    const fileName = `chapter_${idx + 1}.xhtml`;
    const authorMeta = getCanonicalAuthorKey(art);
    const catLabel = getPrimaryCategoryLabel(art, categoriesList, options.language === "en" ? "en" : "bn");
    const chapterTitle =
      options.language === "en" ? art.title_en || art.title_bn : art.title_bn || art.title_en;

    const body = buildArticleBodyHtml(art, options);
    const rawHtml =
      options.language === "en"
        ? body.enHtml || body.bnHtml
        : options.language === "bilingual"
        ? `${body.bnHtml}${body.enHtml ? `<hr/><h3>English Version</h3>${body.enHtml}` : ""}`
        : body.bnHtml || body.enHtml;

    const xhtmlBody = htmlFragmentToXhtml(rawHtml || "<p></p>");

    const chapterXhtml = `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="bn" lang="bn">
<head>
  <title>${escapeHtml(chapterTitle)}</title>
  <link rel="stylesheet" type="text/css" href="style.css"/>
</head>
<body>
  <article>
    <h1>${escapeHtml(chapterTitle)}</h1>
    ${
      options.includeMeta
        ? `<div class="meta-bar">${escapeHtml(
            options.language === "en" ? authorMeta.nameEn : authorMeta.nameBn
          )} • ${escapeHtml(catLabel)}</div>`
        : ""
    }
    ${
      options.includeExcerpt && (art.excerpt_bn || art.excerpt_en)
        ? `<div class="excerpt">${escapeHtml(
            (options.language === "en" ? art.excerpt_en || art.excerpt_bn : art.excerpt_bn || art.excerpt_en) || ""
          )}</div>`
        : ""
    }
    ${xhtmlBody}
    ${
      body.showDisclaimer
        ? `<div class="disclaimer"><strong>সূরা আন-নিসা (৪:৮২):</strong> ${escapeHtml(
            options.language === "en" ? body.disclaimerEn : body.disclaimerBn
          )}</div>`
        : ""
    }
  </article>
</body>
</html>`;

    zip.file(`OEBPS/${fileName}`, chapterXhtml);
    manifestItems.push(`<item id="${fileId}" href="${fileName}" media-type="application/xhtml+xml"/>`);
    spineItems.push(`<itemref idref="${fileId}"/>`);
    navLiItems.push(`<li><a href="${fileName}">${escapeHtml(chapterTitle)}</a></li>`);
    ncxNavPoints.push(
      `<navPoint id="nav-${idx + 1}" playOrder="${playOrder++}"><navLabel><text>${escapeHtml(
        chapterTitle
      )}</text></navLabel><content src="${fileName}"/></navPoint>`
    );
  });

  const navXhtml = `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="bn" lang="bn">
<head><title>সূচিপত্র</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body>
  <nav epub:type="toc" id="toc">
    <h2>সূচিপত্র</h2>
    <ol>${navLiItems.join("\n")}</ol>
  </nav>
</body>
</html>`;
  zip.file("OEBPS/nav.xhtml", navXhtml);

  const uid = `urn:uuid:quraan-bd-articles-${Date.now()}`;
  const ncx = `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="${uid}"/>
    <meta name="dtb:depth" content="1"/>
  </head>
  <docTitle><text>${escapeHtml(options.bookTitle)}</text></docTitle>
  <navMap>${ncxNavPoints.join("\n")}</navMap>
</ncx>`;
  zip.file("OEBPS/toc.ncx", ncx);

  const opf = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="3.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="BookId">${uid}</dc:identifier>
    <dc:title>${escapeHtml(options.bookTitle)}</dc:title>
    <dc:creator>${escapeHtml(options.compilerName)}</dc:creator>
    <dc:language>${options.language === "en" ? "en" : "bn"}</dc:language>
    <dc:publisher>quraan.bd</dc:publisher>
    <meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d+Z$/, "Z")}</meta>
  </metadata>
  <manifest>${manifestItems.join("\n")}</manifest>
  <spine toc="ncx">${spineItems.join("\n")}</spine>
</package>`;
  zip.file("OEBPS/content.opf", opf);

  return zip.generateAsync({ type: "blob", mimeType: "application/epub+zip" });
}

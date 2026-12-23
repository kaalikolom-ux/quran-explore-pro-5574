import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Calendar, 
  User, 
  Layers, 
  Tag as TagIcon, 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  BookmarkCheck, 
  Check, 
  BookOpen,
  Lock,
  LogIn,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Shield,
  Edit3,
  Eye,
  EyeOff,
  AlertTriangle,
  Settings,
  ExternalLink,
  Trash2,
  Loader2,
  RotateCcw,
  BarChart3,
  Smartphone,
} from "lucide-react";
import React, { useState, useMemo, useEffect, lazy, Suspense } from "react";
import { toast } from "sonner";

let _sbClient: any = null;
async function getSupabase() {
  if (!_sbClient) {
    const mod = await import("@/integrations/supabase/client");
    _sbClient = mod.supabase;
  }
  return _sbClient;
}

import { d1FindArticle } from "@/lib/d1";
import { STATIC_CATEGORIES } from "@/lib/staticCategories";
import { usePrefs } from "@/lib/prefs";
import { useCategoryAccess } from "@/lib/accessControl";
import { useIsAdmin } from "@/lib/auth";
import { useAppDesignSettings } from "@/lib/designSync";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { formatArticleContent } from "@/lib/contentFormatter";
import { dispatchNotificationsUpdated } from "@/lib/notifications";

const LazyCommentsSection = React.lazy(() =>
  import("@/components/CommentsSection").then((m) => ({ default: m.CommentsSection }))
);
import {
  ArticleDisclaimerBox,
  parseArticleDisclaimer,
  stripArticleDisclaimerComment,
} from "@/components/ArticleDisclaimerBox";
import type { ArticleNavItem } from "@/lib/allArticlesNav";

let _allArticlesNavCache: ArticleNavItem[] = [];
let _sortedBaseNavList: ArticleNavItem[] = [];
async function ensureAllArticlesNav(): Promise<ArticleNavItem[]> {
  if (_allArticlesNavCache.length === 0) {
    try {
      const mod = await import("@/lib/allArticlesNav");
      _allArticlesNavCache = mod.ALL_ARTICLES_NAV || [];
      _sortedBaseNavList = _allArticlesNavCache
        .filter((a) => a && (a.slug || a.id))
        .map((a) => ({
          id: a.id,
          slug: SLUG_ALIASES[a.slug] || a.slug,
          title_bn: a.title_bn,
          title_en: a.title_en || null,
          published_at: (a as any).published_at,
          category_id: (a as any).category_id,
        }))
        .sort((a, b) => {
          const timeA = a.published_at ? new Date(a.published_at).getTime() : 0;
          const timeB = b.published_at ? new Date(b.published_at).getTime() : 0;
          return timeB - timeA;
        });
    } catch {}
  }
  return _allArticlesNavCache;
}

let _precompiledDbSlugMapCache: Record<string, string> = {};
async function ensurePrecompiledDbSlugMap(): Promise<Record<string, string>> {
  if (Object.keys(_precompiledDbSlugMapCache).length === 0) {
    try {
      const mod = await import("@/lib/precompiledDbSlugMap");
      _precompiledDbSlugMapCache = mod.PRECOMPILED_DB_SLUG_MAP || {};
    } catch {}
  }
  return _precompiledDbSlugMapCache;
}

import { SocialShareBar } from "@/components/SocialShareBar";
const LazyArticleReactionBar = React.lazy(() =>
  import("@/components/ArticleReactionBar").then((m) => ({
    default: m.ArticleReactionBar,
  }))
);
const ArticleInlineEditorModal = React.lazy(() =>
  import("@/components/ArticleInlineEditorModal").then((m) => ({
    default: m.ArticleInlineEditorModal,
  }))
);
const LazyArticleVisitorStatsWidget = React.lazy(() =>
  import("@/components/ArticleVisitorStatsWidget").then((m) => ({
    default: m.ArticleVisitorStatsWidget,
  }))
);
import { ArticleReadingProgressBar } from "@/components/ArticleReadingProgressBar";
const LazyArticleRelatedGrid = React.lazy(() =>
  import("@/components/ArticleRelatedGrid").then((m) => ({
    default: m.ArticleRelatedGrid,
  }))
);
const LazyArticleNextReadSlideIn = React.lazy(() =>
  import("@/components/ArticleNextReadSlideIn").then((m) => ({
    default: m.ArticleNextReadSlideIn,
  }))
);
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { isUuid } from "@/lib/utils";
import {
  isArticlePermanentlyDeleted,
  isArticleTrashed,
  moveArticleToTrash,
  restoreArticleFromTrash,
  permanentlyDeleteArticle,
} from "@/lib/articleDeletion";
import {
  getCachedArticleBySlug,
  saveArticleToOfflineCache,
  fetchAndCacheArticle,
} from "@/lib/dualSupportSync";
import { DEFAULT_FB_APP_ID, useSocialMediaSettings } from "@/lib/site";
import { SLUG_ALIASES } from "@/lib/slugAliases";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  resolveCanonicalAuthorId,
} from "@/lib/seoSchema";
import {
  translateBengaliHtml,
  getCachedArticleTranslation,
  setCachedArticleTranslation,
  fetchStaticEnglishArticle,
  hasBengaliCharacters,
} from "@/lib/articleTranslation";

export function getNavArticles(
  currentSlugOrId?: string | null,
  currentArticle?: any,
  additionalArticles?: any[]
): { prev: ArticleNavItem | null; next: ArticleNavItem | null } {
  if (!currentSlugOrId && !currentArticle) return { prev: null, next: null };

  let cleanSlug = currentSlugOrId || "";
  try {
    cleanSlug = decodeURIComponent(cleanSlug);
  } catch {}
  const effectiveSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[currentSlugOrId || ""] || cleanSlug;
  const targetId = currentArticle?.id || (isUuid(currentSlugOrId || "") ? currentSlugOrId : null);

  // Fast O(N) path when no dynamic additionalArticles are merged
  if (!additionalArticles || additionalArticles.length === 0) {
    let curIdx = _sortedBaseNavList.findIndex((a) => {
      if (targetId && a.id === targetId) return true;
      if (a.slug === effectiveSlug || a.slug === cleanSlug || a.slug === currentSlugOrId) return true;
      if (SLUG_ALIASES[a.slug] === effectiveSlug || SLUG_ALIASES[a.slug] === cleanSlug) return true;
      if (
        currentArticle?.slug &&
        (a.slug === currentArticle.slug || a.slug === (SLUG_ALIASES[currentArticle.slug] || currentArticle.slug))
      )
        return true;
      return false;
    });
    if (curIdx === -1 && currentArticle?.title_bn) {
      const cleanTitle = currentArticle.title_bn.trim();
      curIdx = _sortedBaseNavList.findIndex((a) => a.title_bn.trim() === cleanTitle);
    }
    if (curIdx === -1) return { prev: null, next: null };
    return {
      prev: curIdx < _sortedBaseNavList.length - 1 ? _sortedBaseNavList[curIdx + 1] : null,
      next: curIdx > 0 ? _sortedBaseNavList[curIdx - 1] : null,
    };
  }

  // Master list combines ALL_ARTICLES_NAV and any dynamically passed articles
  const map = new Map<string, ArticleNavItem>();

  // 1. First add from ALL_ARTICLES_NAV (primary navigation source)
  for (const a of _allArticlesNavCache) {
    if (a && (a.slug || a.id)) {
      const key = a.slug || a.id;
      map.set(key, {
        id: a.id,
        slug: SLUG_ALIASES[a.slug] || a.slug,
        title_bn: a.title_bn,
        title_en: a.title_en || null,
        published_at: (a as any).published_at,
        category_id: (a as any).category_id,
      });
    }
  }

  // 3. Add any dynamically passed additionalArticles from DB or cache
  if (additionalArticles && additionalArticles.length > 0) {
    for (const item of additionalArticles) {
      if (item && (item.slug || item.id) && item.published !== false && !item.deleted_at) {
        const key = item.slug || item.id;
        if (!map.has(key)) {
          map.set(key, {
            id: item.id,
            slug: SLUG_ALIASES[item.slug] || item.slug,
            title_bn: item.title_bn,
            title_en: item.title_en || null,
            published_at: item.published_at || item.created_at,
            category_id: item.category_id,
          });
        }
      }
    }
  }

  // 4. If currentArticle is passed and not in map, also register it
  if (currentArticle && (currentArticle.slug || currentArticle.id)) {
    const key = currentArticle.slug || currentArticle.id;
    if (!map.has(key)) {
      map.set(key, {
        id: currentArticle.id || key,
        slug: SLUG_ALIASES[currentArticle.slug] || currentArticle.slug || key,
        title_bn: currentArticle.title_bn,
        title_en: currentArticle.title_en || null,
        published_at: currentArticle.published_at || currentArticle.created_at,
        category_id: currentArticle.category_id,
      });
    }
  }

  // Sort descending by publication date (Newest to Oldest)
  const fullList = Array.from(map.values()).sort((a, b) => {
    const timeA = a.published_at ? new Date(a.published_at).getTime() : 0;
    const timeB = b.published_at ? new Date(b.published_at).getTime() : 0;
    return timeB - timeA;
  });

  // Find index of current article
  let curIdx = fullList.findIndex((a) => {
    if (targetId && a.id === targetId) return true;
    if (a.slug === effectiveSlug || a.slug === cleanSlug || a.slug === currentSlugOrId) return true;
    if (SLUG_ALIASES[a.slug] === effectiveSlug || SLUG_ALIASES[a.slug] === cleanSlug) return true;
    if (
      currentArticle?.slug &&
      (a.slug === currentArticle.slug || a.slug === (SLUG_ALIASES[currentArticle.slug] || currentArticle.slug))
    )
      return true;
    return false;
  });

  if (curIdx === -1 && currentArticle?.title_bn) {
    const cleanTitle = currentArticle.title_bn.trim();
    curIdx = fullList.findIndex((a) => a.title_bn.trim() === cleanTitle);
  }

  if (curIdx === -1) {
    return { prev: null, next: null };
  }

  // In descending list (Newest -> Oldest):
  // - "পূর্ববর্তী আর্টিকেল" (Previous Article / earlier in time): curIdx + 1
  // - "পরবর্তী আর্টিকেল" (Next Article / later in time): curIdx - 1
  const prev = curIdx < fullList.length - 1 ? fullList[curIdx + 1] : null;
  const next = curIdx > 0 ? fullList[curIdx - 1] : null;

  return { prev, next };
}

function sliceCleanSsrPreview(html: string, targetChars = 65000, hardMaxChars = 78000): string {
  if (!html || html.length <= hardMaxChars) return html;
  const searchSlice = html.slice(targetChars, hardMaxChars);
  const blockEndMatch = searchSlice.match(/<\/(?:p|div|section|table|tr|li|blockquote|ul|ol)>\s*|\r?\n\r?\n/);
  const cutIdx = blockEndMatch?.index !== undefined
    ? targetChars + blockEndMatch.index + blockEndMatch[0].length
    : targetChars;
  return html.slice(0, cutIdx);
}

function trimArticleForSsr(art: any) {
  if (!art || typeof window !== "undefined") return art;
  const SSR_MAX_CONTENT_CHARS = 120_000;
  const bnLen = typeof art.content_bn === "string" ? art.content_bn.length : 0;
  const enLen = typeof art.content_en === "string" ? art.content_en.length : 0;
  if (bnLen <= SSR_MAX_CONTENT_CHARS && enLen <= SSR_MAX_CONTENT_CHARS) {
    return art;
  }
  return {
    ...art,
    _ssrTruncated: true,
    content_bn: bnLen > SSR_MAX_CONTENT_CHARS ? sliceCleanSsrPreview(art.content_bn) : art.content_bn,
    content_en: enLen > SSR_MAX_CONTENT_CHARS ? sliceCleanSsrPreview(art.content_en) : art.content_en,
  };
}

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    await ensureAllArticlesNav();
    let cleanSlug = params.slug;
    try {
      cleanSlug = decodeURIComponent(params.slug);
    } catch {}
    const effectiveSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[params.slug] || cleanSlug;

    const reverseAliases: string[] = [];
    for (const [k, v] of Object.entries(SLUG_ALIASES)) {
      if (v === effectiveSlug || v === cleanSlug || v === params.slug) {
        reverseAliases.push(k);
      }
    }

    const slugCandidates = Array.from(
      new Set([effectiveSlug, params.slug, cleanSlug, ...reverseAliases].filter(Boolean))
    );

    // 1. Direct Cloudflare D1 Edge Query first (sub-1ms on Cloudflare SSR without loading 14.7MB static bundle)
    for (const candidate of slugCandidates) {
      try {
        const d1Art = await d1FindArticle(candidate);
        if (d1Art) {
          if (d1Art.deleted_at) {
            return { article: null, navArticles: getNavArticles(params.slug, null) };
          }
          if (
            d1Art.published !== false &&
            d1Art.published !== 0 &&
            ((d1Art.content_bn && d1Art.content_bn.trim().length > 20) ||
             (d1Art.content_en && d1Art.content_en.trim().length > 20))
          ) {
            const safeArt = trimArticleForSsr(d1Art);
            return { article: safeArt, navArticles: getNavArticles(params.slug, safeArt) };
          }
        }
      } catch {}
    }

    // 1.5 Check IndexedDB offline cache (0ms instant offline load on client browser)
    try {
      const cached = (await getCachedArticleBySlug(effectiveSlug)) || (await getCachedArticleBySlug(cleanSlug || params.slug));
      if (
        cached &&
        !cached.deleted_at &&
        cached.published !== false &&
        ((cached.content_bn && cached.content_bn.trim().length > 20) ||
         (cached.content_en && cached.content_en.trim().length > 20))
      ) {
        return { article: cached, navArticles: getNavArticles(params.slug, cached) };
      }
    } catch {}

    // 2. Fallback to STATIC_ARTICLES bundle ONLY on client browser (15.7MB module must never be loaded into Cloudflare Worker SSR RAM)
    let staticMatch: any = null;
    if (typeof window !== "undefined") {
      try {
        const { STATIC_ARTICLES } = await import("@/lib/staticArticlesData");
        staticMatch = STATIC_ARTICLES.find(
          (a) =>
            a.slug === params.slug ||
            a.slug === cleanSlug ||
            a.slug === effectiveSlug ||
            a.id === params.slug ||
            a.id === cleanSlug
        );
      } catch (e) {
        console.warn("Failed to load static articles data:", e);
      }
    }
    if (
      staticMatch &&
      ((staticMatch.content_bn && staticMatch.content_bn.trim().length > 20) ||
       (staticMatch.content_en && staticMatch.content_en.trim().length > 20))
    ) {
      const art = { ...staticMatch, deleted_at: null, published: true };
      return { article: art, navArticles: getNavArticles(params.slug, art) };
    }

    // 3. Query Edge API (client only) or single-row Supabase lookup
    try {
      // B. Edge Public API fetch (client browser / offline APK only)
      if (typeof window !== "undefined") {
        try {
          const isLocalOrApp =
            window.location.hostname.includes("androidplatform.net") ||
            window.location.hostname === "localhost" ||
            window.location.protocol === "file:";
          const baseUrl = isLocalOrApp ? "https://www.quraan.bd" : "";
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 4000);
          const res = await fetch(`${baseUrl}/api/public/articles?slug=${encodeURIComponent(effectiveSlug)}&t=${Date.now()}`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          });
          clearTimeout(timeout);
          if (res.ok) {
            const apiArt = await res.json();
            if (
              apiArt &&
              !apiArt.error &&
              !apiArt.deleted_at &&
              apiArt.published !== false &&
              ((apiArt.content_bn && apiArt.content_bn.trim().length > 20) ||
               (apiArt.content_en && apiArt.content_en.trim().length > 20))
            ) {
              return { article: apiArt, navArticles: getNavArticles(params.slug, apiArt) };
            }
          }
        } catch {}
      }

      // 3. Fallback to Supabase Database (if not found in D1)
      const supabase = await getSupabase();
      for (const candidate of slugCandidates) {
        const { data } = await supabase
          .from("articles")
          .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted)")
          .eq("slug", candidate)
          .maybeSingle();
        if (
          data &&
          ((data.content_bn && data.content_bn.trim().length > 20) ||
           (data.content_en && data.content_en.trim().length > 20))
        ) {
          return { article: data, navArticles: getNavArticles(params.slug, data) };
        }
      }

      // 3. Try by UUID if valid
      if (isUuid(cleanSlug) || isUuid(params.slug)) {
        const targetId = isUuid(cleanSlug) ? cleanSlug : params.slug;
        const { data: dataId } = await supabase
          .from("articles")
          .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted)")
          .eq("id", targetId)
          .maybeSingle();
        if (
          dataId &&
          ((dataId.content_bn && dataId.content_bn.trim().length > 20) ||
           (dataId.content_en && dataId.content_en.trim().length > 20))
        ) {
          return { article: dataId, navArticles: getNavArticles(params.slug, dataId) };
        }
      }

      // 4. Try PRECOMPILED_DB_SLUG_MAP reverse lookup
      const precompiledSlugMap = await ensurePrecompiledDbSlugMap();
      for (const [id, s] of Object.entries(precompiledSlugMap)) {
        if (s === effectiveSlug || s === cleanSlug || s === params.slug) {
          const { data: dataMapped } = await supabase
            .from("articles")
            .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted)")
            .eq("id", id)
            .maybeSingle();
          if (
            dataMapped &&
            ((dataMapped.content_bn && dataMapped.content_bn.trim().length > 20) ||
             (dataMapped.content_en && dataMapped.content_en.trim().length > 20))
          ) {
            return { article: dataMapped, navArticles: getNavArticles(params.slug, dataMapped) };
          }
        }
      }

      // 5. Fallback keyword scan ONLY on client (never fetch 100 full articles inside Worker SSR)
      if (typeof window !== "undefined") {
        const slugTokens = cleanSlug.split("-").filter((t) => t.length > 3);
        if (slugTokens.length > 0) {
          const { data: dbAll } = await supabase
            .from("articles")
            .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted)")
            .limit(100);
          if (Array.isArray(dbAll)) {
            const match = dbAll.find((a) => {
              const aSlug = (a.slug || "").toLowerCase();
              return slugTokens.filter((tok) => aSlug.includes(tok.toLowerCase())).length >= Math.min(2, slugTokens.length);
            });
            if (
              match &&
              ((match.content_bn && match.content_bn.trim().length > 20) ||
               (match.content_en && match.content_en.trim().length > 20))
            ) {
              return { article: match, navArticles: getNavArticles(params.slug, match) };
            }
          }
        }
      }

    } catch (err) {
      console.warn("Route loader article fetch error:", err);
    }

    return { article: null, navArticles: getNavArticles(params.slug) };
  },
  head: ({ params, loaderData }) => {
    let cleanSlug = params.slug;
    try {
      cleanSlug = decodeURIComponent(params.slug);
    } catch {}
    const effectiveSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[params.slug] || cleanSlug;

    const meta =
      loaderData?.article ||
      _allArticlesNavCache.find(
        (a) =>
          a.slug === params.slug ||
          a.slug === cleanSlug ||
          a.slug === effectiveSlug ||
          a.id === params.slug ||
          a.id === cleanSlug
      );

    const postTitle = meta?.title_bn || meta?.title_en;
    const pageTitle = postTitle
      ? `${postTitle} | কুরআন অন্বেষা`
      : "কুরআন অন্বেষা — আর্টিকেল | Quran Explorer";
    const socialTitle = postTitle || pageTitle;
    const pageDesc = meta?.excerpt_bn || meta?.excerpt_en || "পবিত্র কুরআনের গভীর গবেষণা ও সমসাময়িক প্রবন্ধ।";

    const canonicalSlug = meta?.slug || effectiveSlug || cleanSlug || params.slug;
    const articleUrl = `https://www.quraan.bd/articles/${canonicalSlug}`;
    const authorName = meta?.author?.name_bn || meta?.author?.name_en || "আলম এম.";
    let rawImage = meta?.cover_image_url || `https://www.quraan.bd/og/articles/${canonicalSlug}.png`;
    if (rawImage.startsWith("//")) {
      rawImage = `https:${rawImage}`;
    } else if (rawImage.startsWith("/")) {
      rawImage = `https://www.quraan.bd${rawImage}`;
    } else if (!rawImage.startsWith("http://") && !rawImage.startsWith("https://")) {
      rawImage = `https://www.quraan.bd/${rawImage}`;
    }
    const articleImage = rawImage.replace(/^https?:\/\/(?:www\.)?quraan\.bd/, "https://www.quraan.bd").replace(/\?v=[^&]+/, "");
    const publishDate = meta?.published_at || meta?.created_at || new Date().toISOString();
    const modifiedDate = meta?.updated_at || meta?.published_at || meta?.created_at || new Date().toISOString();

    const canonicalAuthorId = resolveCanonicalAuthorId(meta?.author?.id || meta?.author_id);
    const authorBio = meta?.author?.bio_bn || meta?.author?.bio_en || undefined;
    const categoryName = meta?.category?.name_bn || meta?.category?.name_en || undefined;
    const hasEn = Boolean(
      (meta?.title_en && String(meta.title_en).trim()) ||
      (meta?.content_en && String(meta.content_en).trim().length > 20)
    );
    const artTags = Array.isArray(meta?.tags) ? meta.tags : [];

    const articleJsonLd = buildArticleSchema({
      url: articleUrl,
      headline: postTitle || pageTitle,
      alternativeHeadline: meta?.title_en || undefined,
      description: pageDesc,
      images: [articleImage],
      datePublished: publishDate,
      dateModified: modifiedDate,
      authorName,
      authorId: canonicalAuthorId,
      authorBio,
      inLanguage: hasEn ? ["bn-BD", "en"] : ["bn-BD"],
      keywords: [
        "কুরআন অন্বেষা",
        "Quran Explorer",
        ...(categoryName ? [categoryName] : []),
        ...artTags,
      ],
      articleSection: categoryName,
      readingTimeMinutes: meta?.reading_time_minutes,
    });

    const breadcrumbJsonLd = buildBreadcrumbSchema([
      { name: "হোম", url: "https://www.quraan.bd" },
      { name: "আর্টিকেল", url: "https://www.quraan.bd/articles" },
      { name: postTitle || "আর্টিকেল", url: articleUrl },
    ]);

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: pageDesc },
        ...(!meta ? [{ name: "robots", content: "noindex, nofollow" }] : []),
        { property: "og:type", content: "article" },
        { property: "og:url", content: articleUrl },
        { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
        ...(DEFAULT_FB_APP_ID ? [{ property: "fb:app_id", content: DEFAULT_FB_APP_ID }] : []),
        { property: "og:title", content: socialTitle },
        { property: "og:description", content: pageDesc },
        { property: "og:image", content: articleImage },
        { property: "og:image:url", content: articleImage },
        { property: "og:image:secure_url", content: articleImage },
        { property: "og:image:type", content: articleImage.endsWith(".png") ? "image/png" : "image/jpeg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: socialTitle },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: socialTitle },
        { name: "twitter:description", content: pageDesc },
        { name: "twitter:image", content: articleImage },
        { name: "twitter:image:src", content: articleImage },
        { name: "thumbnail", content: articleImage },
        { itemProp: "image", content: articleImage },
      ],
      links: [
        { rel: "canonical", href: articleUrl },
        { rel: "image_src", href: articleImage },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(articleJsonLd),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd),
        },
      ],
    };
  },
  component: SingleArticlePage,
  errorComponent: SingleArticleErrorComponent,
});


function SingleArticleErrorComponent({ error, reset }: { error: any; reset: () => void }) {
  const { lang } = usePrefs();
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center space-y-4">
      <div className="mx-auto size-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 text-xl font-bold">
        !
      </div>
      <h2 className="text-lg font-bold text-foreground font-serif">
        {lang === "en" ? "Unable to load article" : "আর্টিকেলটি লোড করা সম্ভব হয়নি"}
      </h2>
      <p className="text-xs text-muted-foreground leading-relaxed">
        {error?.message || (lang === "en" ? "An unexpected error occurred while loading this article." : "আর্টিকেলটি প্রদর্শনে অপ্রত্যাশিত কোনো সমস্যা হয়েছে।")}
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-2.5">
        <Button variant="default" size="sm" onClick={() => reset()} className="cursor-pointer">
          {lang === "en" ? "Try Again" : "আবার চেষ্টা করুন"}
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/articles">
            <ArrowLeft className="size-3.5 mr-1.5" />
            {lang === "en" ? "All Articles" : "সকল আর্টিকেল"}
          </Link>
        </Button>
      </div>
    </div>
  );
}

interface ArticleAdminQuickManageCardProps {
  article: any;
  categoryName: string | null;
  authorName: string | null;
  isCategoryRestricted: boolean;
  togglePublishMutation: any;
  trashMutation: any;
  onOpenEditModal: () => void;
  onOpenDeleteDialog: () => void;
  onMinimize?: () => void;
  isFloating?: boolean;
  isMobileFloatingEnabled?: boolean;
  onToggleMobileFloating?: (enabled: boolean) => void;
}

function ArticleAdminQuickManageCard({
  article,
  categoryName,
  authorName,
  isCategoryRestricted,
  togglePublishMutation,
  trashMutation,
  onOpenEditModal,
  onOpenDeleteDialog,
  onMinimize,
  isFloating = false,
  isMobileFloatingEnabled = false,
  onToggleMobileFloating,
}: ArticleAdminQuickManageCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/35 bg-[var(--gradient-hero)] p-5 shadow-xl contain-paint transition-colors duration-300 space-y-4 ${
        isFloating ? "shadow-2xl ring-1 ring-[#b88e58]/40" : ""
      }`}
    >
      <PageHeroBackground intensity="subtle" fadeBottom={false} />
      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[#c4aa82]/30 dark:border-[#b88e58]/25 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#b07818] to-[#b88e58] text-white shadow-xs">
              <Shield className="size-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-stone-900 dark:text-stone-100 block">অ্যাডমিন কন্ট্রোল</span>
              <span className="text-[10px] text-[#8e5a07] dark:text-[#ecd599] block font-mono font-medium">Quick Manage</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={togglePublishMutation.isPending}
              onClick={() => togglePublishMutation.mutate()}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer hover:scale-105 active:scale-95 shadow-xs backdrop-blur-xs ${
                article.published
                  ? "bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                  : "bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 border-amber-500/30"
              }`}
              title={article.published ? "ক্লিক করে পোস্টটি খসড়া করুন" : "ক্লিক করে পোস্টটি লাইভ প্রকাশ করুন"}
            >
              {togglePublishMutation.isPending ? (
                <Loader2 className="size-3 animate-spin" />
              ) : article.published ? (
                <>
                  <Eye className="size-3 text-emerald-600 dark:text-emerald-400" />
                  <span>লাইভ</span>
                </>
              ) : (
                <>
                  <EyeOff className="size-3 text-amber-600 dark:text-amber-400" />
                  <span>খসড়া</span>
                </>
              )}
            </button>
            {onMinimize && (
              <button
                type="button"
                onClick={onMinimize}
                className="p-1 rounded-md text-stone-600 dark:text-stone-400 hover:text-[#8e5a07] dark:hover:text-[#ecd599] hover:bg-white/40 dark:hover:bg-white/10 cursor-pointer transition-colors"
                title="মিনিমাইজ করুন"
              >
                <ChevronDown className="size-4" />
              </button>
            )}
          </div>
        </div>

        {isCategoryRestricted && (
          <div className="inline-flex items-center gap-1.5 w-full px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25">
            <Lock className="size-3 shrink-0" />
            <span>রেস্ট্রিকটেড ক্যাটাগরি</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2">
          {/* Edit On-Page Modal */}
          <Button
            type="button"
            onClick={onOpenEditModal}
            className="w-full justify-between h-9 text-xs font-semibold bg-gradient-to-r from-[#b07818] to-[#b88e58] hover:from-[#9e6912] hover:to-[#a87d46] text-white shadow-md cursor-pointer hover:scale-[1.01] active:scale-95 transition-all border border-[#dfc7a5]/40"
          >
            <span className="flex items-center gap-2">
              <Edit3 className="size-3.5" />
              <span>এই পেজেই এডিট</span>
            </span>
            <kbd className="rounded bg-black/25 px-1.5 py-0.5 text-[9px] font-mono text-white/90">
              Ctrl+E
            </kbd>
          </Button>

          {/* 1-click Toggle Visibility */}
          <Button
            type="button"
            variant="outline"
            disabled={togglePublishMutation.isPending}
            onClick={() => togglePublishMutation.mutate()}
            className={`w-full justify-start h-9 text-xs font-semibold cursor-pointer border backdrop-blur-md transition-all hover:scale-[1.01] active:scale-95 bg-white/45 dark:bg-[#12171f]/60 ${
              article.published
                ? "hover:bg-amber-500/15 hover:border-amber-500 text-amber-700 dark:text-amber-300 border-amber-500/40"
                : "hover:bg-emerald-500/15 hover:border-emerald-500 text-emerald-700 dark:text-emerald-300 border-emerald-500/40"
            }`}
          >
            {togglePublishMutation.isPending ? (
              <Loader2 className="size-3.5 mr-2 animate-spin" />
            ) : article.published ? (
              <>
                <EyeOff className="size-3.5 mr-2 text-amber-500" />
                <span>ভিজিটর থেকে লুকান (খসড়া)</span>
              </>
            ) : (
              <>
                <Eye className="size-3.5 mr-2 text-emerald-500" />
                <span>লাইভ প্রকাশ করুন</span>
              </>
            )}
          </Button>

          {/* Open in Admin Panel */}
          <Button
            asChild
            variant="outline"
            className="w-full justify-start h-9 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-[#8e5a07] dark:hover:text-[#ecd599] cursor-pointer border-[#c4aa82]/60 dark:border-[#b88e58]/35 hover:border-[#b88e58] bg-white/45 dark:bg-[#12171f]/60 backdrop-blur-md transition-all"
          >
            <Link to="/admin" search={{ tab: "articles" } as any} target="_blank">
              <Settings className="size-3.5 mr-2 text-[#b07818] dark:text-[#ecd599]" />
              <span>অ্যাডমিন ড্যাশবোর্ড</span>
              <ExternalLink className="size-3 ml-auto opacity-60" />
            </Link>
          </Button>

          {/* Delete / Move to Trash */}
          <Button
            type="button"
            variant="outline"
            disabled={trashMutation.isPending}
            onClick={onOpenDeleteDialog}
            className="w-full justify-start h-9 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/15 hover:border-red-500/50 border-red-500/30 bg-white/45 dark:bg-[#12171f]/60 backdrop-blur-md cursor-pointer hover:scale-[1.01] active:scale-95 transition-all"
          >
            <Trash2 className="size-3.5 mr-2" />
            <span>মুছে ট্র্যাশে পাঠান</span>
          </Button>
        </div>

        {/* মোবাইল ভাসমান পপআপ নিয়ন্ত্রণ টগল (Toggle ON/OFF) */}
        {onToggleMobileFloating !== undefined && (
          <div className="pt-2 border-t border-[#c4aa82]/30 dark:border-[#b88e58]/25">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/45 dark:bg-[#12171f]/60 backdrop-blur-md border border-[#c4aa82]/60 dark:border-[#b88e58]/35 hover:border-[#b88e58] transition-colors shadow-xs">
              <div className="space-y-0.5 pr-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-900 dark:text-stone-100">
                  <Smartphone className="size-3.5 text-[#b07818] dark:text-[#ecd599]" />
                  <span>মোবাইল ভাসমান পপআপ</span>
                </div>
                <p className="text-[10px] text-stone-500 dark:text-stone-400 leading-tight">
                  {isMobileFloatingEnabled
                    ? "চালু: স্ক্রল করার সময় নিচে পপআপ দেখাবে"
                    : "বন্ধ: কোনো পপআপ আসবে না (পড়ার সুবিধা)"}
                </p>
              </div>
              <Switch
                checked={!!isMobileFloatingEnabled}
                onCheckedChange={(checked) => onToggleMobileFloating(checked)}
                aria-label="মোবাইলে ভাসমান পপআপ অন বা অফ করুন"
              />
            </div>
          </div>
        )}

        {/* Quick Article Meta / Slug info */}
        <div className="pt-3 border-t border-[#c4aa82]/30 dark:border-[#b88e58]/25 text-[11px] text-stone-600 dark:text-stone-400 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-medium">স্লাগ:</span>
            <span className="font-mono text-[10px] truncate max-w-[170px] text-stone-800 dark:text-stone-300" title={article.slug}>
              {article.slug}
            </span>
          </div>
          {categoryName && (
            <div className="flex items-center justify-between">
              <span className="font-medium">ক্যাটাগরি:</span>
              <span className="font-semibold text-stone-900 dark:text-stone-100">{categoryName}</span>
            </div>
          )}
          {authorName && (
            <div className="flex items-center justify-between">
              <span className="font-medium">লেখক:</span>
              <span className="font-semibold text-stone-900 dark:text-stone-100">{authorName}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SingleArticlePage() {
  const { slug } = Route.useParams();
  const loaderData = Route.useLoaderData();
  const navigate = useNavigate();
  const { lang } = usePrefs();
  const { isLoggedIn, canAccessCategory, isLoading: accessLoading } = useCategoryAccess();
  const { isAdmin } = useIsAdmin();
  const queryClient = useQueryClient();
  const [copied, setCopied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isClientMounted, setIsClientMounted] = useState(false);
  useEffect(() => {
    setIsClientMounted(true);
  }, []);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isScrolledForAdmin, setIsScrolledForAdmin] = useState(false);
  const [isAdminFloatingMinimized, setIsAdminFloatingMinimized] = useState(false);
  const [showStatsWhileScrolled, setShowStatsWhileScrolled] = useState(false);
  const { settings: designSettings, updateSettings: updateDesignSettings } = useAppDesignSettings();
  const isMobileFloatingEnabled = designSettings.mobileFloatingPopupEnabled;

  const handleToggleMobileFloating = (enabled: boolean) => {
    updateDesignSettings({ mobileFloatingPopupEnabled: enabled });
    toast.success(
      enabled
        ? "মোবাইলে ভাসমান পপআপ চালু ও ক্লাউডে সিঙ্ক করা হয়েছে"
        : "মোবাইলে ভাসমান পপআপ বন্ধ ও ক্লাউডে সিঙ্ক করা হয়েছে (পড়ার সুবিধা নিশ্চিত)"
    );
  };

  // স্ক্রল লিসেনার: শুরুতে 'ভিজিটর স্ট্যাটিক্স' স্টিকি থাকবে, নিচে নামার সাথে সাথে (scrollY > scrollThreshold)
  // স্টিকি আইটেমের অবস্থান বদলে যাবে - 'এডমিন এডিটর' সামনে চলে আসবে আর 'ভিজিটর স্ট্যাটিক্স' ওপরের দিকে চলে যাবে।
  useEffect(() => {
    if (!isAdmin || typeof window === "undefined") return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
          const threshold = designSettings.mobilePopupScrollThreshold || 620;
          const isScrolled = scrollY > threshold;
          setIsScrolledForAdmin(isScrolled);
          if (!isScrolled) {
            setShowStatsWhileScrolled(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isAdmin]);

  // Keyboard shortcut: Ctrl+E or Alt+E to edit article on page
  useEffect(() => {
    if (!isAdmin) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey || e.altKey) && e.key.toLowerCase() === "e") {
        e.preventDefault();
        setIsEditModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAdmin]);

  // পুরানো বা বাংলিশ লিংকে কেউ প্রবেশ করলে স্বয়ংক্রিয়ভাবে ব্রাউজারের অ্যাড্রেসবারে নতুন সংক্ষিপ্ত ইংরেজি পার্মালিঙ্ক প্রদর্শন করা
  useEffect(() => {
    let cleanSlug = slug;
    try {
      cleanSlug = decodeURIComponent(slug);
    } catch {}
    const effectiveSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[slug];
    if (effectiveSlug && effectiveSlug !== slug && effectiveSlug !== cleanSlug && typeof window !== "undefined") {
      window.history.replaceState(null, "", `/articles/${effectiveSlug}`);
    }
  }, [slug]);

  // Dynamic sync for Facebook Open Graph App ID & Pages ID from site settings
  const socialQuery = useSocialMediaSettings();
  useEffect(() => {
    const appId = socialQuery.data?.facebookAppId || DEFAULT_FB_APP_ID;
    if (appId && typeof document !== "undefined") {
      let meta = document.querySelector('meta[property="fb:app_id"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", "fb:app_id");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", appId);
    }
    const pageId = socialQuery.data?.facebookPageId;
    if (pageId && typeof document !== "undefined") {
      let pageMeta = document.querySelector('meta[property="fb:pages"]');
      if (!pageMeta) {
        pageMeta = document.createElement("meta");
        pageMeta.setAttribute("property", "fb:pages");
        document.head.appendChild(pageMeta);
      }
      pageMeta.setAttribute("content", pageId);
    }
  }, [socialQuery.data?.facebookAppId, socialQuery.data?.facebookPageId]);

  // স্ট্যাটিক আর্টিকেলের তাৎক্ষণিক সমাধান (0ms লোড - প্রথম ৬-৭ ইঞ্চি সাথে সাথে রেন্ডার)
  const isArticleComplete = (a: any) =>
    Boolean(
      a &&
      ((a.content_bn && (typeof a.content_bn === "string" ? a.content_bn.trim().length > 20 : true)) ||
       (a.content_en && (typeof a.content_en === "string" ? a.content_en.trim().length > 20 : true)))
    );

  const initialStaticArticle = isArticleComplete(loaderData?.article) ? loaderData.article : null;

  const [initialCachedArticle, setInitialCachedArticle] = useState<any>(
    () => initialStaticArticle
  );

  useEffect(() => {
    if (!initialStaticArticle) {
      getCachedArticleBySlug(slug).then((cached) => {
        if (cached && isArticleComplete(cached) && !isArticlePermanentlyDeleted(cached.slug || cached.id)) {
          if (isAdmin || !isArticleTrashed(cached)) {
            setInitialCachedArticle(cached);
          }
        }
      });
    } else if (!initialStaticArticle._ssrTruncated) {
      // যদি স্ট্যাটিক আর্টিকেল কোডে থাকে, ব্রাউজারের অফলাইন ক্যাশকে সাথে সাথে আপডেট করে দেওয়া যাতে পুরনো ক্যাশ মুছে যায়
      saveArticleToOfflineCache(initialStaticArticle).catch(() => {});
    }
  }, [slug, initialStaticArticle, isAdmin]);

  // ১. সিঙ্গেল আর্টিকেল বিস্তারিত ফেচ (১০০% নিরাপদ, ডুয়েল ক্যাশ ও নির্ভরযোগ্য কুয়েরি)
  const { data: article, isLoading } = useQuery({
    queryKey: ["article-single-detail", slug],
    initialData: isArticleComplete(initialStaticArticle)
      ? initialStaticArticle
      : isArticleComplete(initialCachedArticle)
      ? initialCachedArticle
      : undefined,
    staleTime: initialStaticArticle?._ssrTruncated ? 0 : 1000 * 15,
    refetchOnMount: initialStaticArticle?._ssrTruncated ? "always" : true,
    queryFn: async () => {
      let cleanSlug = slug;
      try {
        cleanSlug = decodeURIComponent(slug);
      } catch {}
      const effectiveSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[slug] || cleanSlug;

      if (isArticlePermanentlyDeleted(slug) || isArticlePermanentlyDeleted(cleanSlug) || isArticlePermanentlyDeleted(effectiveSlug)) {
        return null;
      }

      // ১. অফলাইন ডায়নামিক ক্যাশ চেক করা (IndexedDB / LocalStorage)
      const cached = (await getCachedArticleBySlug(effectiveSlug)) || (await getCachedArticleBySlug(cleanSlug || slug));

      // ২. quraan.bd Edge D1 API থেকে সরাসরি ফেচ করা (যাতে অ্যাপে ও ওয়েবে সাথে সাথে রিয়েল-টাইম চলে আসে)
      let onlineArt: any = null;
      try {
        onlineArt = (await fetchAndCacheArticle(effectiveSlug)) || (await fetchAndCacheArticle(cleanSlug || slug));
      } catch (netErr) {
        console.warn("Direct online article fetch failed:", netErr);
      }

      // ৩. লোকাল স্ট্যাটিক বান্ডেল মেলানো (কেবল প্রয়োজন হলে ১৪.৭ মেগাবাইট মডিউল লোড করা হবে)
      let staticMatch = loaderData?.article?._ssrTruncated ? null : loaderData?.article;
      if (!isArticleComplete(staticMatch) && !isArticleComplete(onlineArt) && !isArticleComplete(cached)) {
        try {
          const { STATIC_ARTICLES } = await import("@/lib/staticArticlesData");
          staticMatch = STATIC_ARTICLES.find(
            (a) => a.slug === slug || a.slug === cleanSlug || a.slug === effectiveSlug || a.id === slug || a.id === cleanSlug
          );
        } catch {}
      }

      // ৪. ডাটাবেজ (Supabase) ফলব্যাক চেক করা (কেবল তখনই যখন D1 Edge API বা স্ট্যাটিক ডেটাতে পাওয়া যায়নি)
      let dbArt: any = null;
      if (!isArticleComplete(onlineArt) && !isArticleComplete(staticMatch)) {
        try {
          const reverseAliases: string[] = [];
          for (const [k, v] of Object.entries(SLUG_ALIASES)) {
            if (v === effectiveSlug || v === cleanSlug || v === slug) {
              reverseAliases.push(k);
            }
          }

          const supabase = await getSupabase();
          const slugCandidates = Array.from(
            new Set([effectiveSlug, slug, cleanSlug, ...reverseAliases].filter(Boolean))
          );
          for (const candidate of slugCandidates) {
            const { data } = await supabase
              .from("articles")
              .select("*")
              .eq("slug", candidate)
              .maybeSingle();
            if (data) {
              dbArt = data;
              break;
            }
          }

          if (!dbArt && (isUuid(cleanSlug) || isUuid(slug))) {
            const targetId = isUuid(cleanSlug) ? cleanSlug : slug;
            const { data: dbArtById } = await supabase
              .from("articles")
              .select("*")
              .eq("id", targetId)
              .maybeSingle();
            if (dbArtById) dbArt = dbArtById;
          }

          // Try PRECOMPILED_DB_SLUG_MAP reverse lookup
          if (!dbArt) {
            const precompiledSlugMap = await ensurePrecompiledDbSlugMap();
            for (const [id, s] of Object.entries(precompiledSlugMap)) {
              if (s === effectiveSlug || s === cleanSlug || s === slug) {
                const { data: dataMapped } = await supabase
                  .from("articles")
                  .select("*")
                  .eq("id", id)
                  .maybeSingle();
                if (dataMapped) {
                  dbArt = dataMapped;
                  break;
                }
              }
            }
          }

          // Fallback: match by title keywords or partial slug
          if (!dbArt) {
            const slugTokens = cleanSlug.split("-").filter((t) => t.length > 3);
            if (slugTokens.length > 0) {
              const { data: dbAll } = await supabase
                .from("articles")
                .select("*")
                .limit(100);
              if (Array.isArray(dbAll)) {
                const match = dbAll.find((a) => {
                  const aSlug = (a.slug || "").toLowerCase();
                  return (
                    slugTokens.filter((tok) => aSlug.includes(tok.toLowerCase())).length >=
                    Math.min(2, slugTokens.length)
                  );
                });
                if (match) {
                  dbArt = match;
                }
              }
            }
          }
        } catch (dbErr) {
          console.warn("Supabase query error in articles.$slug:", dbErr);
        }
      }

      // ৫. একাধিক উৎসের মধ্যে সর্বশেষ ও পূর্ণাঙ্গ সংস্করণ বাছাই
      // যদি staticMatch উপস্থিত থাকে এবং কোনো DB আপডেট না থাকে, তবে কোডবেসের staticMatch সর্বদা লোকাল ক্যাশের চেয়ে প্রাধান্য পাবে
      let effectiveCached = cached && isArticleComplete(cached) ? cached : null;
      if (staticMatch && effectiveCached && !dbArt && !onlineArt) {
        // স্ট্যাটিক আর্টিকেলের ক্ষেত্রে কোডবেসের ভার্সনটিই মূল সত্য, লোকাল ব্রাউজারের পুরনো স্ন্যাপশট নয়
        effectiveCached = null;
      }

      const candidates = [onlineArt, dbArt, staticMatch, effectiveCached].filter(Boolean);
      if (candidates.length === 0) {
        return null;
      }

      // কন্টেন্ট সহ প্রার্থীদের সর্বাগ্রে প্রাধান্য দেওয়া
      const candidatesWithContent = candidates.filter((c) => isArticleComplete(c));
      const pool = candidatesWithContent.length > 0 ? candidatesWithContent : candidates;

      pool.sort((a, b) => {
        const tA = new Date(a.updated_at || a.created_at || 0).getTime();
        const tB = new Date(b.updated_at || b.created_at || 0).getTime();
        return tB - tA;
      });

      let art: any = { ...pool[0] };

      // নিশ্চিত করা যে কন্টেন্ট মিসিং না হয়
      if (!isArticleComplete(art)) {
        const withContent = candidates.find((c) => isArticleComplete(c));
        if (withContent) {
          art.content_bn = withContent.content_bn;
          art.content_en = withContent.content_en || art.content_en;
        }
      }

      // নিশ্চিত করা যে রিচ টেক্সট ফরম্যাট ও স্টাইলিং অক্ষুণ্ণ থাকে:
      // যদি staticMatch-এ রিচ ফরম্যাটেড কন্টেন্ট (div class, table, badge ইত্যাদি) থাকে
      // কিন্তু নির্বাচিত সংস্করণে তা মিসিং বা প্লেইন টেক্সটে স্ট্রিপড হয়ে থাকে,
      // তবে সর্বদা কোডবেসের পূর্ণাঙ্গ রিচ সংস্করণটিই প্রাধান্য পাবে।
      const staticHasRich = Boolean(
        staticMatch?.content_bn &&
          (staticMatch.content_bn.includes("<div class=") ||
            staticMatch.content_bn.includes("<table") ||
            staticMatch.content_bn.includes("class="))
      );
      const artHasRich = Boolean(
        art.content_bn &&
          (art.content_bn.includes("<div class=") ||
            art.content_bn.includes("<table") ||
            art.content_bn.includes("class="))
      );

      if (staticHasRich && (!artHasRich || (staticMatch.content_bn?.length || 0) > (art.content_bn?.length || 0) * 1.3)) {
        art.content_bn = staticMatch.content_bn;
        if (staticMatch.content_en) {
          art.content_en = staticMatch.content_en;
        }
      }

      // ট্র্যাশ বা ডিলিট ফ্ল্যাগ নিশ্চিত করা
      if (staticMatch && staticMatch.published !== false && (staticMatch.content_bn?.length || 0) > 100) {
        art.deleted_at = null;
        art.published = true;
      } else {
        const hasDeleted = candidates.some((c) => c.deleted_at) || isArticleTrashed(art) || isArticleTrashed(staticMatch);
        if (hasDeleted) {
          art.deleted_at = art.deleted_at || candidates.find((c) => c.deleted_at)?.deleted_at || new Date().toISOString();
        }
      }

      // যদি staticMatch উপস্থিত থাকে এবং তা প্রকাশিত হয় (published !== false),
      // তবে প্রকাশিত স্ট্যাটিক সংস্করণটির ভিজিবিলিটি বজায় থাকবে (যদি না তা অ্যাডমিন কর্তৃক ট্র্যাশ করা হয়ে থাকে)
      if (staticMatch && staticMatch.published !== false) {
        art.published = true;
        art.deleted_at = null;
      }

      const isActuallyDeleted = Boolean(art.deleted_at) || isArticleTrashed(art);

      // অফলাইনে ভবিষ্যতে যাতে ইন্টারনেট ছাড়াই খোলা যায় সেজন্য ক্যাশে সংরক্ষণ (যদি ট্র্যাশ বা পার্মানেন্ট ডিলিট না হয় এবং কন্টেন্ট থাকে)
      if (!art._ssrTruncated && isArticleComplete(art) && !isActuallyDeleted && !isArticlePermanentlyDeleted(art.slug || art.id)) {
        saveArticleToOfflineCache(art).catch(() => {});
      }


      // লেখক ফেচ (যদি author_id থাকে ও তা বৈধ UUID হয় এবং art.author অবজেক্ট না থাকে)
      let author = art.author || null;
      if (!author && art.author_id && isUuid(art.author_id)) {
        const { data: authData } = await supabase
          .from("authors")
          .select("id, name_bn, name_en, image_url, bio_bn, bio_en")
          .eq("id", art.author_id)
          .maybeSingle();
        if (authData) author = authData;
      }

      // ক্যাটাগরি ফেচ (যদি category_id থাকে ও তা বৈধ UUID হয় এবং art.category অবজেক্ট না থাকে)
      let category = art.category || null;
      if (!category && art.category_id && isUuid(art.category_id)) {
        const { data: catData } = await supabase
          .from("categories")
          .select("*")
          .eq("id", art.category_id)
          .maybeSingle();
        if (catData) category = catData;
      }

      return {
        ...art,
        author: author || null,
        category: category || null,
      };
    },
  });

  // অটো-হিলিং: কোনো কারণে আর্টিকেলের মূল বডি খালি থাকলে তাৎক্ষণিক ব্যাকগ্রাউন্ড/অনলাইন রিফেচ ও স্টেট আপডেট
  useEffect(() => {
    if (article && !isArticleComplete(article) && slug) {
      let isCurrent = true;
      fetchAndCacheArticle(slug).then((fullArt) => {
        if (isCurrent && isArticleComplete(fullArt)) {
          queryClient.setQueryData(["article-single-detail", slug], fullArt);
        }
      });
      return () => {
        isCurrent = false;
      };
    }
  }, [article, slug, queryClient]);

  // ব্রাউজার ট্যাব টাইটেল ডায়নামিক সিঙ্ক (প্রবন্ধের শিরোনাম প্রথমে থাকবে)
  useEffect(() => {
    if (article && typeof document !== "undefined") {
      const artTitle = lang === "en" && article.title_en ? article.title_en : article.title_bn || article.title_en;
      if (artTitle) {
        document.title = lang === "en" ? `${artTitle} | Qur'an Explorer` : `${artTitle} | কুরআন অন্বেষা`;
      }
    }
  }, [article?.title_bn, article?.title_en, lang]);

  // প্রাথমিক নেভিগেশন (0ms লোড - সকল ২৪৫ আর্টিকেলের জন্য তাৎক্ষণিক রেন্ডার)
  const initialNavArticles = useMemo(() => {
    if (loaderData?.navArticles) return loaderData.navArticles;
    return getNavArticles(slug, article || initialStaticArticle);
  }, [loaderData?.navArticles, slug, article, initialStaticArticle]);

  // ২. পূর্ববর্তী ও পরবর্তী আর্টিকেল ফেচ (Next & Prev Article Navigation - ১০০% নির্ভরযোগ্য ও পূর্ণাঙ্গ তালিকা)
  const { data: navArticles } = useQuery({
    queryKey: ["article-prev-next-nav", article?.id, slug],
    initialData: initialNavArticles,
    enabled: Boolean(article?.id || slug),
    queryFn: async () => {
      await ensureAllArticlesNav();
      let rawDb: any[] = [];
      try {
        const supabase = await getSupabase();
        const { data: dbArticles } = await supabase
          .from("articles")
          .select("id, slug, title_bn, title_en, created_at, published_at")
          .eq("published", true)
          .is("deleted_at", null)
          .order("created_at", { ascending: false })
          .limit(300);
        if (Array.isArray(dbArticles)) rawDb = dbArticles;
      } catch (err) {
        console.warn("Error fetching articles for navigation:", err);
      }

      return getNavArticles(slug, article, rawDb);
    },
  });

  const prevArticle = navArticles?.prev;
  const nextArticle = navArticles?.next;

  // শেয়ার হ্যান্ডলার
  const handleShare = () => {
    const postUrl = `https://www.quraan.bd/articles/${article.slug}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(postUrl);
      setCopied(true);
      toast.success(lang === "en" ? "Article link copied to clipboard!" : "আর্টিকেলের লিংক ক্লিপবোর্ডে কপি হয়েছে!");
      setTimeout(() => setCopied(false), 2500);
    }
    if (article?.slug && typeof fetch !== "undefined") {
      fetch("/api/public/shares", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ slug: article.slug, channel: "copy" }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data) {
            queryClient.setQueryData(["article-shares", article.slug], {
              facebook: Number(data.facebook) || 0,
              whatsapp: Number(data.whatsapp) || 0,
              x: Number(data.x) || 0,
              telegram: Number(data.telegram) || 0,
              email: Number(data.email) || 0,
              copy: Number(data.copy) || 0,
              total: Number(data.total) || 0,
            });
          }
        })
        .catch(() => {});
    }
  };

  // বুকমার্ক টগল
  const toggleBookmark = () => {
    if (!isLoggedIn) {
      toast.error(lang === "en" ? "Please log in to save bookmarks" : "বুকমার্ক সংরক্ষণের জন্য লগইন করুন");
      return;
    }
    setIsBookmarked(!isBookmarked);
    toast.success(
      isBookmarked 
        ? (lang === "en" ? "Removed from bookmarks" : "বুকমার্ক থেকে সরানো হয়েছে")
        : (lang === "en" ? "Saved to bookmarks" : "বুকমার্কে সংরক্ষণ করা হয়েছে")
    );
  };

  // ১-ক্লিক ভিজিটর ভিজিবিলিটি টগল মিউটেশন (Published <-> Draft)
  const togglePublishMutation = useMutation({
    mutationFn: async () => {
      if (!article) {
        throw new Error("পোস্টের তথ্য পাওয়া যায়নি");
      }
      const newStatus = !article.published;

      // 1. Update Cloudflare D1 directly via Edge API
      let d1Updated = false;
      try {
        const token = (await import("@/lib/auth")).getStoredAuthToken();
        const res = await fetch("/api/public/articles", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            action: "toggle_publish",
            id: article.id || article.slug,
            published: newStatus,
            published_at: newStatus ? (article.published_at || new Date().toISOString()) : null,
          }),
        });
        if (res.ok) {
          const json = await res.json();
          if (json.ok) d1Updated = true;
        }
      } catch (err) {
        console.warn("Notice: Cloudflare D1 toggle publish notice:", err);
      }

      // 2. Non-blocking mirror to Supabase
      try {
        const supabase = await getSupabase();
        let dbMatch: any = null;
        if (article.slug) {
          const { data } = await supabase
            .from("articles")
            .select("id, slug")
            .eq("slug", article.slug)
            .maybeSingle();
          dbMatch = data;
        }
        if (!dbMatch && isUuid(article.id)) {
          const { data } = await supabase
            .from("articles")
            .select("id, slug")
            .eq("id", article.id)
            .maybeSingle();
          dbMatch = data;
        }

        const updateData = {
          published: newStatus,
          published_at: newStatus ? (article.published_at || new Date().toISOString()) : null,
          updated_at: new Date().toISOString(),
        };

        if (dbMatch) {
          void supabase.from("articles").update(updateData).eq("id", dbMatch.id);
        } else {
          const insertPayload: any = {
            title_bn: article.title_bn,
            title_en: article.title_en || null,
            slug: article.slug,
            excerpt_bn: article.excerpt_bn || null,
            excerpt_en: article.excerpt_en || null,
            content_bn: article.content_bn || null,
            content_en: article.content_en || null,
            cover_image_url: article.cover_image_url || null,
            published: newStatus,
            published_at: newStatus ? (article.published_at || new Date().toISOString()) : null,
            author_id: isUuid(article.author_id) ? article.author_id : (isUuid(article.author?.id) ? article.author.id : null),
            category_id: isUuid(article.category_id) ? article.category_id : (isUuid(article.category?.id) ? article.category.id : null),
            tags: Array.isArray(article.tags) ? article.tags : [],
            updated_at: new Date().toISOString(),
          };
          if (isUuid(article.id)) {
            insertPayload.id = article.id;
          }
          void supabase.from("articles").insert(insertPayload);
        }
      } catch {}

      return newStatus;
    },
    onSuccess: (newStatus) => {
      queryClient.invalidateQueries({ queryKey: ["article-single-detail", slug] });
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      queryClient.invalidateQueries({ queryKey: ["article-prev-next-nav"] });
      dispatchNotificationsUpdated();
      toast.success(
        newStatus
          ? "পোস্টটি সফলভাবে প্রকাশ (Publish) করা হয়েছে! ভিজিটররা এখন এটি দেখতে পাবেন।"
          : "পোস্টটি খসড়া (Draft) করা হয়েছে! সাধারণ ভিজিটরদের থেকে এটি লুকানো হয়েছে।"
      );
    },
    onError: (err: any) => {
      toast.error(err?.message || "স্ট্যাটাস পরিবর্তন ব্যর্থ হয়েছে");
    },
  });

  // আর্টিকেল ট্র্যাশে পাঠানো
  const trashMutation = useMutation({
    mutationFn: async () => {
      if (!article) return;
      await moveArticleToTrash(article);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      queryClient.invalidateQueries({ queryKey: ["article-single-detail", slug] });
      toast.success("আর্টিকেলটি সফলভাবে ট্র্যাশ বক্সে পাঠানো হয়েছে");
      setIsDeleteDialogOpen(false);
      navigate({ to: "/articles" });
    },
    onError: (err: any) => {
      toast.error(err?.message || "আর্টিকেল ট্র্যাশে পাঠানো ব্যর্থ হয়েছে");
    },
  });

  // ট্র্যাশ থেকে আর্টিকেল পুনরুদ্ধার
  const restoreMutation = useMutation({
    mutationFn: async () => {
      if (!article) return;
      await restoreArticleFromTrash(article);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      queryClient.invalidateQueries({ queryKey: ["article-single-detail", slug] });
      toast.success("আর্টিকেলটি সফলভাবে পুনরুদ্ধার (Restore) করা হয়েছে");
    },
    onError: (err: any) => {
      toast.error(err?.message || "আর্টিকেল পুনরুদ্ধার ব্যর্থ হয়েছে");
    },
  });

  // চিরতরে মুছে ফেলা
  const permanentDeleteMutation = useMutation({
    mutationFn: async () => {
      if (!article) return;
      await permanentlyDeleteArticle(article);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      queryClient.invalidateQueries({ queryKey: ["article-single-detail", slug] });
      toast.success("আর্টিকেলটি চিরতরে মুছে ফেলা হয়েছে");
      navigate({ to: "/articles" });
    },
    onError: (err: any) => {
      toast.error(err?.message || "আর্টিকেল মুছে ফেলা ব্যর্থ হয়েছে");
    },
  });

  // ইন-আর্টিকেল ইন্টারঅ্যাক্টিভ উইজেট হ্যান্ডলার (ক্যাপচার ফেজ গ্লোবাল ডেলিগেশন)
  useEffect(() => {
    if (typeof window === "undefined") return;

    (window as any).__executeGlossaryFilter = (btn: HTMLButtonElement, cat: string) => {
      const root = document.getElementById("article-content-root") || document;
      const buttons = root.querySelectorAll<HTMLButtonElement>(".glossary-cat-btn, .cat-btn");
      const searchInput = root.querySelector<HTMLInputElement>("#glossary-search-input");
      const countEl = root.querySelector<HTMLElement>("#visible-term-count");
      const rows = root.querySelectorAll<HTMLTableRowElement>(".glossary-row");

      const targetCat = cat || btn?.getAttribute("data-cat") || "all";

      buttons.forEach((b) => {
        const bCat = b.getAttribute("data-cat") || "all";
        if (bCat === targetCat) {
          b.classList.add("active");
          b.setAttribute("aria-pressed", "true");
          b.style.setProperty("background", "linear-gradient(135deg, #065f46 0%, #059669 100%)", "important");
          b.style.setProperty("color", "#ffffff", "important");
          b.style.setProperty("border-color", "#047857", "important");
          b.style.setProperty("box-shadow", "0 3px 8px rgba(5, 150, 105, 0.35)", "important");
          const badge = b.querySelector<HTMLElement>(".badge-count");
          if (badge) {
            badge.style.setProperty("background-color", "rgba(255, 255, 255, 0.25)", "important");
            badge.style.setProperty("color", "#ffffff", "important");
          }
        } else {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
          b.style.removeProperty("background");
          b.style.removeProperty("color");
          b.style.removeProperty("border-color");
          b.style.removeProperty("box-shadow");
          const badge = b.querySelector<HTMLElement>(".badge-count");
          if (badge) {
            badge.style.removeProperty("background-color");
            badge.style.removeProperty("color");
          }
        }
      });

      const query = (searchInput?.value || "").trim().toLowerCase();
      let visibleCount = 0;

      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const rowCat = row.getAttribute("data-category");
        const catMatches = targetCat === "all" || rowCat === targetCat;

        if (!catMatches) {
          row.style.display = "none";
          continue;
        }

        if (!query) {
          row.style.display = "";
          visibleCount++;
        } else {
          const text = (row.textContent || "").toLowerCase();
          if (text.indexOf(query) !== -1) {
            row.style.display = "";
            visibleCount++;
          } else {
            row.style.display = "none";
          }
        }
      }

      if (countEl) {
        countEl.textContent = visibleCount.toLocaleString("bn-BD");
      }
    };

    (window as any).__executeGlossarySearch = (queryStr: string) => {
      const root = document.getElementById("article-content-root") || document;
      const activeBtn = root.querySelector<HTMLButtonElement>(".glossary-cat-btn.active, .cat-btn.active");
      const targetCat = activeBtn?.getAttribute("data-cat") || "all";
      const rows = root.querySelectorAll<HTMLTableRowElement>(".glossary-row");
      const countEl = root.querySelector<HTMLElement>("#visible-term-count");

      const q = (queryStr || "").trim().toLowerCase();
      let visibleCount = 0;

      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const rowCat = row.getAttribute("data-category");
        const catMatches = targetCat === "all" || rowCat === targetCat;

        if (!catMatches) {
          row.style.display = "none";
          continue;
        }

        if (!q) {
          row.style.display = "";
          visibleCount++;
        } else {
          const text = (row.textContent || "").toLowerCase();
          if (text.indexOf(q) !== -1) {
            row.style.display = "";
            visibleCount++;
          } else {
            row.style.display = "none";
          }
        }
      }

      if (countEl) {
        countEl.textContent = visibleCount.toLocaleString("bn-BD");
      }
    };

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLButtonElement>(".glossary-cat-btn, .cat-btn");
      if (btn) {
        e.preventDefault();
        const cat = btn.getAttribute("data-cat") || "all";
        (window as any).__executeGlossaryFilter(btn, cat);
      }
    };

    const onDocInput = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.id === "glossary-search-input") {
        (window as any).__executeGlossarySearch((target as HTMLInputElement).value);
      }
    };

    document.addEventListener("click", onDocClick, { capture: true });
    document.addEventListener("input", onDocInput, { capture: true });

    return () => {
      document.removeEventListener("click", onDocClick, { capture: true });
      document.removeEventListener("input", onDocInput, { capture: true });
    };
  }, []);

  // Check if article has genuine manual English content (not Bengali text accidentally stored in content_en)
  const hasValidEnglishContent = Boolean(
    article?.content_en &&
    article.content_en.trim().length > 50 &&
    !hasBengaliCharacters(article.content_en.slice(0, 1000))
  );

  // Automated/Precompiled English Translation for articles without manual content_en
  const [autoTranslatedContent, setAutoTranslatedContent] = useState<string | null>(() => {
    return getCachedArticleTranslation(article?.slug || article?.id || slug);
  });
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationProgress, setTranslationProgress] = useState(0);
  const [showOriginalBengali, setShowOriginalBengali] = useState(false);

  useEffect(() => {
    const targetSlug = article?.slug || slug;
    if (!targetSlug) return;

    // 1. Instant Static Pre-translated / Cache Lookup (0ms)
    const cached = getCachedArticleTranslation(targetSlug);
    if (cached) {
      setAutoTranslatedContent(formatArticleContent(cached));
    } else {
      // Check static pre-translated JSON file (/data/articles_en/${slug}.json)
      fetchStaticEnglishArticle(targetSlug).then((staticData) => {
        if (staticData?.content_en) {
          setAutoTranslatedContent(formatArticleContent(staticData.content_en));
        }
      });
    }

    // 2. When lang is English and article needs translation
    if (lang === "en" && article && !hasValidEnglishContent && article.content_bn && !showOriginalBengali) {
      if (cached) {
        setAutoTranslatedContent(formatArticleContent(cached));
        return;
      }

      let isCancelled = false;
      setIsTranslating(true);
      setTranslationProgress(10);

      // Fast streaming translation with progressive block updates
      translateBengaliHtml(
        article.content_bn,
        (progress) => {
          if (!isCancelled) setTranslationProgress(progress);
        },
        (partialHtml) => {
          if (!isCancelled && partialHtml) {
            setAutoTranslatedContent(partialHtml);
          }
        }
      )
        .then((translated) => {
          if (!isCancelled && translated) {
            const richFormatted = formatArticleContent(translated);
            setAutoTranslatedContent(richFormatted);
            setCachedArticleTranslation(targetSlug, richFormatted);
          }
        })
        .catch((err) => {
          console.warn("Automated article translation failed:", err);
        })
        .finally(() => {
          if (!isCancelled) setIsTranslating(false);
        });

      return () => {
        isCancelled = true;
      };
    } else if (lang === "bn" && article && !hasValidEnglishContent && article.content_bn) {
      // 3. BACKGROUND PRE-TRANSLATION (IDLE PRE-FETCH):
      // When user is reading in Bengali, prepare English version in background!
      // When they click the Language toggle "BN -> EN", it's ALREADY 100% READY AND INSTANT!
      if (!cached) {
        const timer = setTimeout(() => {
          fetchStaticEnglishArticle(targetSlug).then((staticData) => {
            if (staticData?.content_en) {
              setAutoTranslatedContent(formatArticleContent(staticData.content_en));
            } else {
              // Pre-translate silently in background
              translateBengaliHtml(article.content_bn).then((translated) => {
                if (translated) {
                  setCachedArticleTranslation(targetSlug, translated);
                }
              }).catch(() => {});
            }
          });
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [lang, article?.id, article?.slug, article?.content_en, article?.content_bn, showOriginalBengali, slug, hasValidEnglishContent]);

  // রেস্ট্রিকটেড ক্যাটাগরি পারমিশন চেক
  const isCategoryRestricted = Boolean(article?.category?.is_restricted);
  const hasCategoryAccess = canAccessCategory(article?.category);

  // লোডিং স্টেট: যদি আর্টিকেল এখনো লোড না হয়ে থাকে অথবা ক্যাটাগরি রেস্ট্রিকটেড কিন্তু পারমিশন লোডিং অবস্থায় থাকে
  if ((!article && (isLoading || accessLoading)) || (article && isCategoryRestricted && accessLoading)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14 animate-pulse space-y-6">
        <div className="h-6 w-28 bg-muted/60 rounded-md" />
        <div className="space-y-3">
          <div className="h-9 sm:h-12 w-4/5 bg-muted/80 rounded-xl" />
          <div className="h-5 w-3/5 bg-muted/50 rounded-md" />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <div className="size-10 rounded-full bg-muted/70" />
          <div className="space-y-1">
            <div className="h-4 w-24 bg-muted/70 rounded" />
            <div className="h-3 w-16 bg-muted/40 rounded" />
          </div>
        </div>
        <div className="h-48 rounded-3xl bg-muted/25 border border-border/60 p-6 space-y-3">
          <div className="h-4 w-full bg-muted/50 rounded" />
          <div className="h-4 w-5/6 bg-muted/40 rounded" />
          <div className="h-4 w-4/6 bg-muted/30 rounded" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center space-y-4">
        <BookOpen className="mx-auto size-12 text-muted-foreground/40" />
        <h2 className="text-lg font-bold text-foreground">আর্টিকেলটি খুঁজে পাওয়া যায়নি</h2>
        <p className="text-xs text-muted-foreground">পোস্টটি মুছে ফেলা হয়ে থাকতে পারে অথবা লিংকটি ভুল।</p>
        <Button asChild variant="outline" size="sm">
          <Link to="/articles">
            <ArrowLeft className="size-3.5 mr-1.5" /> সকল আর্টিকেল
          </Link>
        </Button>
      </div>
    );
  }

  // যদি ক্যাটাগরিটি রেস্ট্রিকটেড হয় এবং ইউজারের অ্যাক্সেস না থাকে -> সম্পূর্ণ হিডেন গার্ড
  if (isCategoryRestricted && !hasCategoryAccess) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center space-y-4">
        <div className="mx-auto size-14 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
          <Lock className="size-6" />
        </div>
        <h2 className="text-lg font-bold text-foreground">অ্যাক্সেস সংরক্ষিত / রেস্ট্রিকটেড</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          এই ক্যাটাগরির আর্টিকেলটি আপনার অ্যাকাউন্টের জন্য উন্মুক্ত নয়। আপনার প্রয়োজনীয় অনুমতি বা সহায়তার জন্য অ্যাডমিনের সাথে যোগাযোগ করুন।
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Button asChild variant="outline" size="sm">
            <Link to="/articles">
              <ArrowLeft className="size-3.5 mr-1.5" /> সকল আর্টিকেল
            </Link>
          </Button>
          {!isLoggedIn && (
            <Button asChild size="sm">
              <Link to="/auth" search={{ redirect: `/articles/${slug}` }}>
                <LogIn className="size-3.5 mr-1.5" /> লগইন করুন
              </Link>
            </Button>
          )}
        </div>
      </div>
    );
  }

  // মুছে ফেলা / ট্র্যাশ পোস্ট চেক: সাধারণ ভিজিটরদের জন্য সম্পূর্ণ হিডেন
  const isDeleted = isArticlePermanentlyDeleted(slug) || isArticleTrashed(article);
  if (isDeleted && !isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center space-y-4">
        <div className="mx-auto size-14 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center text-destructive">
          <Trash2 className="size-6" />
        </div>
        <h2 className="text-lg font-bold text-foreground font-serif">আর্টিকেলটি মুছে ফেলা হয়েছে</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          এই আর্টিকেলটি আর উপলব্ধ নেই অথবা প্রশাসক কর্তৃক অপসারণ করা হয়েছে।
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Button asChild variant="outline" size="sm">
            <Link to="/articles">
              <ArrowLeft className="size-3.5 mr-1.5" /> সকল প্রকাশিত আর্টিকেল
            </Link>
          </Button>
        </div>
        {(prevArticle || nextArticle) && (
          <nav
            aria-label="আর্টিকেল নেভিগেশন"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-border/70 text-left"
          >
            {prevArticle && (
              <Link
                to="/articles/$slug"
                params={{ slug: prevArticle.slug }}
                className="group relative flex flex-col justify-between p-3.5 rounded-2xl border border-border/70 bg-card hover:bg-card/90 hover:border-primary/50 transition-all duration-200"
              >
                <div className="flex items-center gap-1 text-xs font-semibold text-primary mb-1">
                  <ChevronLeft className="size-3.5" />
                  <span>{lang === "en" ? "Previous Article" : "পূর্ববর্তী আর্টিকেল"}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {lang === "en" && prevArticle.title_en ? prevArticle.title_en : prevArticle.title_bn}
                </h3>
              </Link>
            )}
            {nextArticle && (
              <Link
                to="/articles/$slug"
                params={{ slug: nextArticle.slug }}
                className="group relative flex flex-col justify-between p-3.5 rounded-2xl border border-border/70 bg-card hover:bg-card/90 hover:border-primary/50 transition-all duration-200 text-left sm:text-right"
              >
                <div className="flex items-center sm:justify-end gap-1 text-xs font-semibold text-primary mb-1">
                  <span>{lang === "en" ? "Next Article" : "পরবর্তী আর্টিকেল"}</span>
                  <ChevronRight className="size-3.5" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {lang === "en" && nextArticle.title_en ? nextArticle.title_en : nextArticle.title_bn}
                </h3>
              </Link>
            )}
          </nav>
        )}
      </div>
    );
  }

  // ড্রাফট / খসড়া পোস্ট চেক: সাধারণ ভিজিটরদের জন্য সম্পূর্ণ হিডেন
  if (article.published === false && !isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center space-y-4">
        <div className="mx-auto size-14 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
          <EyeOff className="size-6" />
        </div>
        <h2 className="text-lg font-bold text-foreground font-serif">পোস্টটি বর্তমানে অপ্রকাশিত / খসড়া রয়েছে</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          এই আর্টিকেলটি বর্তমানে খসড়া (Draft) হিসেবে সংরক্ষিত রয়েছে এবং সাধারণ পাঠকদের জন্য এখনও উন্মুক্ত নয়।
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Button asChild variant="outline" size="sm">
            <Link to="/articles">
              <ArrowLeft className="size-3.5 mr-1.5" /> সকল প্রকাশিত আর্টিকেল
            </Link>
          </Button>
        </div>
        {(prevArticle || nextArticle) && (
          <nav
            aria-label="আর্টিকেল নেভিগেশন"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-border/70 text-left"
          >
            {prevArticle && (
              <Link
                to="/articles/$slug"
                params={{ slug: prevArticle.slug }}
                className="group relative flex flex-col justify-between p-3.5 rounded-2xl border border-border/70 bg-card hover:bg-card/90 hover:border-primary/50 transition-all duration-200"
              >
                <div className="flex items-center gap-1 text-xs font-semibold text-primary mb-1">
                  <ChevronLeft className="size-3.5" />
                  <span>{lang === "en" ? "Previous Article" : "পূর্ববর্তী আর্টিকেল"}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {lang === "en" && prevArticle.title_en ? prevArticle.title_en : prevArticle.title_bn}
                </h3>
              </Link>
            )}
            {nextArticle && (
              <Link
                to="/articles/$slug"
                params={{ slug: nextArticle.slug }}
                className="group relative flex flex-col justify-between p-3.5 rounded-2xl border border-border/70 bg-card hover:bg-card/90 hover:border-primary/50 transition-all duration-200 text-left sm:text-right"
              >
                <div className="flex items-center sm:justify-end gap-1 text-xs font-semibold text-primary mb-1">
                  <span>{lang === "en" ? "Next Article" : "পরবর্তী আর্টিকেল"}</span>
                  <ChevronRight className="size-3.5" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {lang === "en" && nextArticle.title_en ? nextArticle.title_en : nextArticle.title_bn}
                </h3>
              </Link>
            )}
          </nav>
        )}
      </div>
    );
  }

  const title = lang === "en"
    ? (article.title_en && !hasBengaliCharacters(article.title_en)
        ? article.title_en
        : (article.title_en || article.title_bn))
    : (article.title_bn || article.title_en);

  const excerpt = lang === "en"
    ? (article.excerpt_en && !hasBengaliCharacters(article.excerpt_en)
        ? article.excerpt_en
        : (article.excerpt_en || article.excerpt_bn))
    : (article.excerpt_bn || article.excerpt_en);
  
  let content = article.content_bn;
  if (lang === "en") {
    if (hasValidEnglishContent) {
      content = article.content_en;
    } else if (!showOriginalBengali && autoTranslatedContent) {
      content = autoTranslatedContent;
    } else {
      content = article.content_bn;
    }
  }

  const articleDisclaimer = useMemo(() => {
    return parseArticleDisclaimer(article?.content_bn || article?.content_en);
  }, [article?.content_bn, article?.content_en]);

  const cleanContent = useMemo(() => {
    return stripArticleDisclaimerComment(content || "");
  }, [content]);

  const formattedHtml = useMemo(() => {
    return cleanContent ? formatArticleContent(cleanContent, title) : "";
  }, [cleanContent, title]);

  const formatArticleDate = (dateVal: any, l: "bn" | "en") => {
    if (!dateVal) return null;
    try {
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return null;
      return d.toLocaleDateString(l === "en" ? "en-US" : "bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return null;
    }
  };
  const author = article.author;
  const authorName = author
    ? lang === "en" && author.name_en ? author.name_en : author.name_bn
    : null;

  const category = article.category;
  const categoriesList: any[] = useMemo(() => {
    if (Array.isArray(article.categories) && article.categories.length > 0) {
      return article.categories;
    }
    if (Array.isArray(article.category_ids) && article.category_ids.length > 0) {
      const resolved = article.category_ids
        .map((cid: any) => {
          if (category && (category.id === cid || category.slug === cid)) return category;
          return STATIC_CATEGORIES.find((sc) => sc.id === cid || sc.slug === cid);
        })
        .filter(Boolean);
      if (resolved.length > 0) return resolved;
    }
    return category ? [category] : [];
  }, [article.categories, article.category_ids, category]);
  const categoryName = category
    ? lang === "en" && category.name_en ? category.name_en : category.name_bn
    : null;

  const tagsList: string[] = Array.isArray(article.tags) ? article.tags : [];
  const isWideArticle = article.slug === "quranic-scientific-glossary-master-lexicon" || article.id === "c7b5a1f2-4e89-4b21-9a3d-8e5f2a1b9c34";
  const articleShareUrl = `https://www.quraan.bd/articles/${article.slug}`;
  const articleShareTitle =
    lang === "en" && article.title_en
      ? `Qur'an Explorer — ${article.title_en}`
      : `কুরআন অন্বেষা — ${article.title_bn || ""}`;
  const articleShareSummary =
    lang === "en" && article.excerpt_en ? article.excerpt_en : article.excerpt_bn;

  return (
    <>
      {isClientMounted && (
        <ArticleReadingProgressBar
          targetContentId="article-content-root"
          content={cleanContent || ""}
          lang={lang}
        />
      )}
      {isClientMounted && (
        <React.Suspense fallback={null}>
          <LazyArticleNextReadSlideIn
            currentArticle={article}
            currentSlug={slug}
            targetContentId="article-content-root"
            lang={lang}
            fallbackNextArticle={nextArticle}
          />
        </React.Suspense>
      )}
      <div className="min-h-screen w-full bg-background text-foreground">
        <div
          className={`mx-auto px-4 py-10 sm:py-14 transition-all duration-300 ${
          isWideArticle
            ? "max-w-7xl xl:max-w-[1480px]"
            : "max-w-5xl lg:max-w-[1120px] xl:max-w-[1280px]"
        }`}
      >
      <div className={!isWideArticle ? "lg:flex lg:gap-6 xl:gap-8 lg:items-start" : "lg:flex lg:gap-6 xl:gap-8 lg:items-start lg:justify-center"}>
        {/* ডেস্কটপ ভিউ: প্রতিটি পোস্টের হেডিং বরাবর উলম্ব ফ্লোটিং শেয়ার বার */}
        <aside
          aria-label={lang === "en" ? "Floating Social Share Bar" : "পোস্ট শেয়ার বার"}
          className="hidden lg:block w-[84px] shrink-0 sticky top-24 mt-14 z-20"
        >
          <SocialShareBar
            slug={article.slug}
            url={articleShareUrl}
            title={articleShareTitle}
            summary={articleShareSummary}
            lang={lang}
            variant="floating-vertical"
          />
        </aside>

        <article className={`min-w-0 w-full ${!isWideArticle ? "flex-1 max-w-3xl" : "flex-1 max-w-5xl"}`}>
      {isWideArticle && (
        <style>{`
          @media (min-width: 1024px) {
            #article-content-root #master-glossary-table {
              table-layout: fixed !important;
              width: 100% !important;
            }
            #article-content-root .glossary-slim-scroll {
              overflow-x: hidden !important;
            }
          }
        `}</style>
      )}


      {/* ট্র্যাশ সতর্কবার্তা ব্যানার (যদি অ্যাডমিন ট্র্যাশ পোস্ট প্রিভিউ করেন) */}
      {isAdmin && isDeleted && (
        <div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 p-3.5 sm:p-4 text-destructive flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-medium">
            <Trash2 className="size-4 shrink-0 text-destructive" />
            <span>
              <strong>ট্র্যাশ প্রিভিউ মোড (In Trash):</strong> এই আর্টিকেলটি বর্তমানে মুছে ফেলা / ট্র্যাশ বক্সে রয়েছে। সাধারণ পাঠকদের কাছে এটি সম্পূর্ণ অদৃশ্য।
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant="outline"
              disabled={restoreMutation.isPending}
              onClick={() => restoreMutation.mutate()}
              className="h-7 text-xs bg-card hover:bg-emerald-500/10 hover:text-emerald-600 border-border cursor-pointer gap-1"
            >
              {restoreMutation.isPending ? <Loader2 className="size-3 animate-spin" /> : <RotateCcw className="size-3" />}
              পুনরুদ্ধার করুন
            </Button>
            <Button
              size="sm"
              variant="destructive"
              disabled={permanentDeleteMutation.isPending}
              onClick={() => {
                if (window.confirm("আপনি কি নিশ্চিত যে এই আর্টিকেলটি চিরতরে মুছে ফেলতে চান? এটি আর কোনোভাবেই ফিরিয়ে আনা যাবে না।")) {
                  permanentDeleteMutation.mutate();
                }
              }}
              className="h-7 text-xs cursor-pointer gap-1"
            >
              {permanentDeleteMutation.isPending ? <Loader2 className="size-3 animate-spin" /> : <Trash2 className="size-3" />}
              চিরতরে মুছুন
            </Button>
          </div>
        </div>
      )}

      {/* খসড়া সতর্কবার্তা ব্যানার (যদি অ্যাডমিন খসড়া পোস্ট প্রিভিউ করেন) */}
      {isAdmin && !isDeleted && article.published === false && (
        <div className="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 sm:p-4 text-amber-800 dark:text-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium">
            <AlertTriangle className="size-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              <strong>খসড়া প্রিভিউ মোড (Draft Preview):</strong> এই আর্টিকেলটি বর্তমানে খসড়া অবস্থায় আছে। সাধারণ ভিজিটররা এই পেজটি দেখতে পাচ্ছেন না।
            </span>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => togglePublishMutation.mutate()}
            disabled={togglePublishMutation.isPending}
            className="h-7 text-xs bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shrink-0 cursor-pointer shadow-xs transition-all"
          >
            <Eye className="size-3.5 mr-1" /> এখনই প্রকাশ করুন
          </Button>
        </div>
      )}
      {/* Automated English Translation Notice Banner */}
      {lang === "en" && !hasValidEnglishContent && (
        <div className="mb-6 rounded-2xl border border-primary/30 bg-primary/5 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-xs">
          <div className="flex items-center gap-2.5">
            <Sparkles className="size-4 text-primary shrink-0 animate-pulse" />
            <div>
              <span className="font-semibold text-foreground">
                {isTranslating
                  ? `Generating automated English translation (${translationProgress}%)...`
                  : showOriginalBengali
                  ? "Viewing original Bengali article."
                  : "Viewing automated English translation."}
              </span>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {showOriginalBengali
                  ? "This article was published in Bengali. Click below to switch to English."
                  : "Translated automatically from Bengali. Preserves Arabic verses, citations, and terminology."}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isTranslating ? (
              <div className="flex items-center gap-1.5 text-primary font-medium text-xs bg-primary/10 px-2.5 py-1 rounded-lg">
                <Loader2 className="size-3.5 animate-spin" />
                <span>Translating {translationProgress}%</span>
              </div>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowOriginalBengali((prev) => !prev)}
                className="h-7 text-xs border-primary/40 hover:bg-primary/10 text-primary cursor-pointer"
              >
                {showOriginalBengali ? "View English Translation" : "View Original Bengali"}
              </Button>
            )}
          </div>
        </div>
      )}

      {/* ব্যাক বাটন ও ক্যাটাগরি */}
      <div className="mb-6 flex items-center justify-between gap-3 text-xs">
        <Button asChild variant="ghost" size="sm" className="-ml-2 text-xs">
          <Link to="/articles">
            <ArrowLeft className="size-3.5 mr-1" /> সকল আর্টিকেল
          </Link>
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          {categoriesList.map((cat: any) => {
            const catRestricted = Boolean(cat?.is_restricted);
            const cName = lang === "en" && cat?.name_en ? cat.name_en : cat?.name_bn;
            if (!cName) return null;
            return (
              <Link
                key={cat.id || cat.slug}
                to="/articles"
                search={{ category: cat.slug }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline bg-primary/10 px-2.5 py-1 rounded-md"
              >
                <Layers className="size-3" />
                <span>{cName}</span>
                {catRestricted && (
                  <Lock className="size-3 text-amber-500 ml-0.5" title="রেস্ট্রিকটেড ক্যাটাগরি" />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* আর্টিকেল হেডার কার্ড (ক্লিন ও পড়ার উপযোগী ব্যাকগ্রাউন্ড) */}
      <header className="relative overflow-hidden text-foreground mb-8 rounded-2xl sm:rounded-3xl border border-border bg-card dark:bg-[#363635] p-5 sm:p-8 shadow-xs transition-colors duration-300">
        <div className="relative z-10 space-y-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground font-serif leading-tight">
            {title}
          </h1>

          {/* লেখক, তারিখ ও অ্যাকশন বার */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#c4aa82]/30 dark:border-border/60 py-3 text-xs text-muted-foreground">
            <div className="flex flex-wrap items-center gap-4">
              {author && (
                <Link
                  to="/authors/$id"
                  params={{ id: author.id }}
                  className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary transition-colors cursor-pointer group"
                  title={`${authorName} এর সকল লেখা দেখুন`}
                >
                  {author.image_url ? (
                    <img
                      src={author.image_url}
                      alt={authorName || ""}
                      className="size-6 rounded-full object-cover border border-[#c4aa82]/50 dark:border-border"
                    />
                  ) : (
                    <User className="size-4 text-primary group-hover:scale-110 transition-transform" />
                  )}
                  <span className="underline decoration-muted-foreground/40 underline-offset-4 group-hover:decoration-primary">
                    {authorName}
                  </span>
                </Link>
              )}

              {article.published_at && formatArticleDate(article.published_at, lang) && (
                <span className="inline-flex items-center gap-1 text-[#4b3c2e]/80 dark:text-muted-foreground">
                  <Calendar className="size-3.5" />
                  {formatArticleDate(article.published_at, lang)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-end">
              {isClientMounted && (
                <React.Suspense fallback={null}>
                  <LazyArticleReactionBar
                    slug={article.slug}
                    articleId={article.id}
                    lang={lang}
                    variant="compact"
                  />
                </React.Suspense>
              )}

              <button
                type="button"
                onClick={toggleBookmark}
                className="inline-flex items-center gap-1 rounded-md border border-[#c4aa82]/40 dark:border-border bg-background/80 px-2.5 py-1 text-xs hover:bg-secondary transition-colors cursor-pointer shadow-xs"
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="size-3.5 text-primary fill-primary" />
                    <span className="text-primary font-semibold">{lang === "en" ? "Saved" : "সংরক্ষিত"}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="size-3.5" />
                    <span>{lang === "en" ? "Save" : "বুকমার্ক"}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1 rounded-md border border-[#c4aa82]/40 dark:border-border bg-background/80 px-2.5 py-1 text-xs hover:bg-secondary transition-colors cursor-pointer shadow-xs"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-primary" />
                    <span className="text-primary font-semibold">{lang === "en" ? "Copied" : "কপি হয়েছে"}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="size-3.5" />
                    <span>{lang === "en" ? "Share" : "শেয়ার"}</span>
                  </>
                )}
              </button>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(true)}
                  className="inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 text-primary px-2.5 py-1 text-xs hover:bg-primary/20 transition-colors cursor-pointer shadow-xs font-semibold"
                  title="এই পেজেই আর্টিকেল এডিট করুন (Ctrl+E)"
                >
                  <Edit3 className="size-3.5" />
                  <span>এডিট</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>


      {/* মূল লেখার বিষয়বস্তু */}
      {(!cleanContent || cleanContent.trim().length === 0) ? (
        <div className="py-16 my-8 flex flex-col items-center justify-center gap-3 text-muted-foreground rounded-2xl border border-dashed border-border/60 bg-muted/20 animate-pulse">
          <Loader2 className="size-6 animate-spin text-primary" />
          <span className="text-sm font-sans font-medium">
            {lang === "en" ? "Loading full article content..." : "সম্পূর্ণ লেখাটি লোড হচ্ছে..."}
          </span>
        </div>
      ) : (
        <div
          id="article-content-root"
          className="prose prose-base sm:prose-lg dark:prose-invert max-w-none leading-relaxed font-serif break-words mb-10"
          onClick={(e) => {
            const target = e.target as HTMLElement | null;
            const btn = target?.closest<HTMLButtonElement>(".glossary-cat-btn, .cat-btn");
            if (btn) {
              e.preventDefault();
              const cat = btn.getAttribute("data-cat") || "all";
              (window as any).__executeGlossaryFilter?.(btn, cat);
            }
          }}
          onInput={(e) => {
            const target = e.target as HTMLElement | null;
            if (target?.id === "glossary-search-input") {
              (window as any).__executeGlossarySearch?.((target as HTMLInputElement).value);
            }
          }}
          dangerouslySetInnerHTML={{ __html: formattedHtml }}
        />
      )}

      {article?._ssrTruncated && (
        <div className="my-6 flex items-center justify-center gap-2.5 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-xs font-medium text-primary">
          <Loader2 className="size-4 animate-spin" />
          <span>{lang === "en" ? "Loading full entries..." : "সম্পূর্ণ তালিকা লোড হচ্ছে..."}</span>
        </div>
      )}

      {/* 🔴 লাল কোটেশন বক্স: ৪:৮২ কুরআনিক শ্বাশত সত্য ও পাঠকদের প্রতি নিবেদন */}
      {articleDisclaimer.enabled && (
        <ArticleDisclaimerBox
          lang={lang}
          customBn={articleDisclaimer.bn}
          customEn={articleDisclaimer.en}
        />
      )}

      {/* 👍❤️👎 পাঠক প্রতিক্রিয়া বার (Like, Love, Dislike Reactions) */}
      {isClientMounted && (
        <div className="mt-8">
          <React.Suspense fallback={null}>
            <LazyArticleReactionBar
              slug={article.slug}
              articleId={article.id}
              lang={lang}
              variant="full"
            />
          </React.Suspense>
        </div>
      )}

      {/* ট্যাগসমূহ */}
      {tagsList.length > 0 && (
        <div className="mt-8 pt-6 border-t border-border/60 flex flex-wrap items-center gap-2">
          <TagIcon className="size-3.5 text-muted-foreground mr-1" />
          {tagsList.map((tag: any, index: number) => {
            const cleanTag = typeof tag === "string" ? tag.trim().replace(/^#/, "") : String(tag || "").trim().replace(/^#/, "");
            if (!cleanTag) return null;
            return (
              <Link
                key={index}
                to="/articles"
                search={{ tag: cleanTag } as any}
                className="inline-block transition-transform duration-150 hover:scale-105 active:scale-95"
              >
                <Badge
                  variant="secondary"
                  className="text-[11px] font-normal hover:bg-primary/20 hover:text-primary transition-colors cursor-pointer border border-transparent hover:border-primary/30"
                >
                  #{cleanTag}
                </Badge>
              </Link>
            );
          })}
        </div>
      )}

      {/* মোবাইল ও ট্যাবলেট ভিউ: পোস্টের শেষে সোশ্যাল ও ইমেইল শেয়ার বার */}
      <div className="mt-8 lg:hidden">
        <SocialShareBar
          slug={article.slug}
          url={articleShareUrl}
          title={articleShareTitle}
          summary={articleShareSummary}
          lang={lang}
          variant="mobile-bottom"
        />
      </div>

      {/* পোস্ট ভিজিটর পরিসংখ্যান (মোবাইল ভিউ: পোস্টের শেষে, লেখক পরিচিতির আগে - সাধারণ ভিজিটর ও অ্যাডমিন উভয়ের জন্য) */}
      {isClientMounted && (
        <div className="lg:hidden mt-8">
          <React.Suspense fallback={null}>
            <LazyArticleVisitorStatsWidget slug={article.slug} lang={lang} />
          </React.Suspense>
        </div>
      )}

      {/* অ্যাডমিন সেকশন (মোবাইল ভিউ: শুধুমাত্র অ্যাডমিনদের জন্য - পোস্টের নিচে স্বাভাবিকভাবে প্রদর্শিত হবে) */}
      {isAdmin && (
        <div className="lg:hidden mt-6 space-y-4">
          <ArticleAdminQuickManageCard
            article={article}
            categoryName={categoryName}
            authorName={authorName}
            isCategoryRestricted={isCategoryRestricted}
            togglePublishMutation={togglePublishMutation}
            trashMutation={trashMutation}
            onOpenEditModal={() => setIsEditModalOpen(true)}
            onOpenDeleteDialog={() => setIsDeleteDialogOpen(true)}
            isMobileFloatingEnabled={isMobileFloatingEnabled}
            onToggleMobileFloating={handleToggleMobileFloating}
          />
        </div>
      )}

      {/* লেখক পরিচিতি বক্স (যদি থাকে) */}
      {author && (
        <div className="mt-10 rounded-2xl border border-border bg-card dark:bg-[#363635] p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left relative overflow-hidden shadow-md transition-all duration-300">

          {author.image_url ? (
            <img
              src={author.image_url}
              alt={authorName || ""}
              className="size-16 rounded-full object-cover border-2 border-[#0f5c4d]/35 dark:border-[#e0ceba]/45 shrink-0 shadow-md relative z-10"
            />
          ) : (
            <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#0f5c4d]/12 dark:bg-[#e0ceba]/15 text-[#0f5c4d] dark:text-[#e0ceba] border border-[#0f5c4d]/30 dark:border-[#e0ceba]/35 relative z-10 shadow-sm">
              <User className="size-8" />
            </div>
          )}
          <div className="space-y-1.5 flex-1 min-w-0 relative z-10">
            <div className="flex items-center justify-center sm:justify-between">
              <h2 className="text-sm sm:text-base font-bold text-foreground font-serif">
                {authorName}
              </h2>
              <Link
                to="/authors/$id"
                params={{ id: author.id }}
                className="hidden sm:inline-block text-xs font-semibold text-[#0f5c4d] dark:text-[#e0ceba] hover:underline"
              >
                লেখকের সকল লেখা →
              </Link>
            </div>
            {author.bio_bn && (
              <p className="text-xs text-foreground/85 dark:text-muted-foreground leading-relaxed font-serif">
                {lang === "en" && author.bio_en ? author.bio_en : author.bio_bn}
              </p>
            )}
            <div className="pt-1 sm:hidden">
              <Link
                to="/authors/$id"
                params={{ id: author.id }}
                className="text-xs font-semibold text-[#0f5c4d] dark:text-[#e0ceba] hover:underline"
              >
                লেখকের সকল লেখা →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* আগের ও পরের পোস্ট নেভিগেশন (Prev / Next Article Navigation Cards) */}
      {(prevArticle || nextArticle || article) && (
        <nav
          aria-label="আর্টিকেল নেভিগেশন"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#c4aa82]/35 dark:border-border/70"
        >
          {/* Previous Article Card */}
          {prevArticle ? (
            <Link
              to="/articles/$slug"
              params={{ slug: prevArticle.slug }}
              className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-border bg-card dark:bg-black hover:border-[#0f5c4d]/50 dark:hover:border-[#e0ceba]/55 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-0.5 text-left cursor-pointer overflow-hidden"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0f5c4d] dark:text-[#e0ceba] mb-2 relative z-10">
                <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                <span>{lang === "en" ? "Previous Article" : "পূর্ববর্তী আর্টিকেল"}</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-[#0f5c4d] dark:group-hover:text-white transition-colors font-serif line-clamp-2 leading-snug relative z-10">
                {lang === "en" && prevArticle.title_en ? prevArticle.title_en : prevArticle.title_bn}
              </h3>
            </Link>
          ) : (
            <Link
              to="/articles"
              className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-dashed border-border bg-card/90 dark:bg-black/95 hover:border-[#0f5c4d]/50 dark:hover:border-[#e0ceba]/55 transition-all duration-300 text-left cursor-pointer overflow-hidden"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0f5c4d] dark:text-[#e0ceba] mb-2 relative z-10">
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                <span>{lang === "en" ? "Beginning of Archive" : "প্রথম আর্টিকেল • সকল আর্টিকেল"}</span>
              </div>
              <h3 className="text-xs sm:text-sm font-medium text-foreground/80 dark:text-muted-foreground group-hover:text-foreground transition-colors font-serif line-clamp-2 leading-snug relative z-10">
                {lang === "en" ? "You have reached the first article. Browse all posts →" : "এটি আর্কাইভের সূচনা পর্ব। সকল প্রকাশিত প্রবন্ধ দেখুন →"}
              </h3>
            </Link>
          )}

          {/* Next Article Card */}
          {nextArticle ? (
            <Link
              to="/articles/$slug"
              params={{ slug: nextArticle.slug }}
              className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-border bg-card dark:bg-black hover:border-[#0f5c4d]/50 dark:hover:border-[#e0ceba]/55 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-0.5 text-left sm:text-right cursor-pointer overflow-hidden"
            >
              <div className="flex items-center sm:justify-end gap-1.5 text-xs font-semibold text-[#0f5c4d] dark:text-[#e0ceba] mb-2 relative z-10">
                <span>{lang === "en" ? "Next Article" : "পরবর্তী আর্টিকেল"}</span>
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-[#0f5c4d] dark:group-hover:text-white transition-colors font-serif line-clamp-2 leading-snug relative z-10">
                {lang === "en" && nextArticle.title_en ? nextArticle.title_en : nextArticle.title_bn}
              </h3>
            </Link>
          ) : (
            <Link
              to="/articles"
              className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-dashed border-border bg-card/90 dark:bg-black/95 hover:border-[#0f5c4d]/50 dark:hover:border-[#e0ceba]/55 transition-all duration-300 text-left sm:text-right cursor-pointer overflow-hidden"
            >
              <div className="flex items-center sm:justify-end gap-1.5 text-xs font-semibold text-[#0f5c4d] dark:text-[#e0ceba] mb-2 relative z-10">
                <span>{lang === "en" ? "Latest Article • Browse All" : "সর্বশেষ আর্টিকেল • সকল আর্টিকেল"}</span>
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
              <h3 className="text-xs sm:text-sm font-medium text-foreground/80 dark:text-muted-foreground group-hover:text-foreground transition-colors font-serif line-clamp-2 leading-snug relative z-10">
                {lang === "en" ? "You are reading the latest article. Browse all posts →" : "আপনি সর্বশেষ প্রকাশিত আর্টিকেলে আছেন। সকল প্রবন্ধ দেখুন →"}
              </h3>
            </Link>
          )}
        </nav>
      )}

      {/* সম্পর্কিত গবেষণা ও প্রাসঙ্গিক বিষয়সমূহ গ্রিড (Smart Related Articles Grid) */}
      {isClientMounted && (
        <React.Suspense fallback={null}>
          <LazyArticleRelatedGrid
            currentArticle={article}
            currentSlug={slug}
            lang={lang}
            limit={48}
          />
        </React.Suspense>
      )}

      {/* মন্তব্য সেকশন */}
      {isClientMounted && (
        <div className="mt-12 pt-8 border-t border-border/60">
          <React.Suspense fallback={null}>
            <LazyCommentsSection articleId={article.id} />
          </React.Suspense>
        </div>
      )}

      {/* অ্যাডমিন ইন-লাইন এডিটর মোডাল (এই পেজ থেকেই সরাসরি এডিটের জন্য) */}
      {isAdmin && article && isEditModalOpen && (
        <React.Suspense fallback={null}>
          <ArticleInlineEditorModal
            article={article}
            open={isEditModalOpen}
            onOpenChange={setIsEditModalOpen}
          />
        </React.Suspense>
      )}

      {/* মুছে ফেলার নিশ্চিতকরণ ডায়ালগ */}
      {isAdmin && article && (
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-destructive">
                <Trash2 className="size-5" />
                <span>আর্টিকেল মুছে ফেলা নিশ্চিত করুন</span>
              </DialogTitle>
              <DialogDescription className="pt-2 text-sm leading-relaxed text-foreground/80">
                আপনি কি নিশ্চিত যে এই আর্টিকেলটি মুছে ফেলতে চান?
                <br />
                <strong className="text-foreground mt-1 inline-block">"{article.title_bn}"</strong>
                <br />
                <span className="text-xs text-muted-foreground mt-2 block">
                  এটি ট্র্যাশ বক্সে স্থানান্তরিত হবে এবং সাধারণ পাঠকদের জন্য সম্পূর্ণ অদৃশ্য হয়ে যাবে। অ্যাডমিন প্যানেল থেকে যেকোনো সময় এটি পুনরুদ্ধার বা চিরতরে মুছে ফেলা যাবে।
                </span>
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex flex-row justify-end gap-2 pt-4">
              <Button variant="outline" size="sm" onClick={() => setIsDeleteDialogOpen(false)} className="cursor-pointer">
                বাতিল করুন
              </Button>
              <Button
                variant="destructive"
                size="sm"
                disabled={trashMutation.isPending}
                onClick={() => trashMutation.mutate()}
                className="gap-1.5 cursor-pointer"
              >
                {trashMutation.isPending ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <Trash2 className="size-3.5" />
                )}
                <span>হ্যাঁ, ট্র্যাশে পাঠান</span>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
      </article>

      {/* রাইট সাইডবার (ডেস্কটপ ভিউ: ভিজিটর পরিসংখ্যান এবং অ্যাডমিন এডিটর) */}
      {!isWideArticle && (
        <aside id="article-right-sidebar" className="hidden lg:block w-72 xl:w-80 shrink-0 sticky top-24 space-y-4">
          {/* ১. পোস্ট ভিজিটর পরিসংখ্যান (প্রথম আইটেম: পেজ লোড ও শুরুতে স্টিকি থাকবে; আরেকটু নিচে স্ক্রল করার পর ওপরের দিকে চলে যাবে) */}
          {isClientMounted && (
            <div
              id="article-sidebar-stats-card"
              className={`transition-all duration-700 ease-in-out transform ${
                isAdmin && isScrolledForAdmin && !showStatsWhileScrolled
                  ? "-translate-y-6 opacity-0 max-h-0 overflow-hidden pointer-events-none mb-0 scale-95"
                  : "translate-y-0 opacity-100 max-h-[1400px] pointer-events-auto mb-4 scale-100"
              }`}
            >
              <React.Suspense fallback={null}>
                <LazyArticleVisitorStatsWidget slug={article.slug} lang={lang} />
              </React.Suspense>
            </div>
          )}

          {/* ২. অ্যাডমিন কন্ট্রোল কুইক ম্যানেজ কার্ড (দ্বিতীয় আইটেম: শুরুতে নিচে থাকবে; স্ক্রল করে নামার পর ওপরের দিকে উঠে সামনে স্টিকি হবে) */}
          {isAdmin && (
            <div
              id="article-sidebar-admin-card"
              className={`transition-all duration-700 ease-in-out transform ${
                isScrolledForAdmin
                  ? "translate-y-0 opacity-100"
                  : "translate-y-0 opacity-95"
              }`}
            >
              {isScrolledForAdmin && (
                <div className="flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-[var(--gradient-hero)] border border-[#c4aa82]/60 dark:border-[#b88e58]/35 text-xs font-medium text-[#8e5a07] dark:text-[#ecd599] mb-2 shadow-md backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center gap-1.5">
                    <Shield className="size-3.5 text-[#b07818] dark:text-[#ecd599]" />
                    <span className="font-bold">এডমিন এডিটর (স্টিকি)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowStatsWhileScrolled((prev) => !prev)}
                    className="text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] hover:underline cursor-pointer flex items-center gap-1"
                    title={showStatsWhileScrolled ? "ভিজিটর পরিসংখ্যান লুকান" : "ভিজিটর পরিসংখ্যান দেখুন"}
                  >
                    <BarChart3 className="size-3" />
                    <span>{showStatsWhileScrolled ? "স্ট্যাটস লুকান" : "স্ট্যাটস দেখুন"}</span>
                  </button>
                </div>
              )}

              <ArticleAdminQuickManageCard
                article={article}
                categoryName={categoryName}
                authorName={authorName}
                isCategoryRestricted={isCategoryRestricted}
                togglePublishMutation={togglePublishMutation}
                trashMutation={trashMutation}
                onOpenEditModal={() => setIsEditModalOpen(true)}
                onOpenDeleteDialog={() => setIsDeleteDialogOpen(true)}
                isMobileFloatingEnabled={isMobileFloatingEnabled}
                onToggleMobileFloating={handleToggleMobileFloating}
              />
            </div>
          )}
        </aside>
      )}
      </div>
    </div>
    </div>

    {/* ফ্লোটিং অ্যাডমিন কন্ট্রোল প্যানেল (মোবাইল/ট্যাবলেট ও ওয়াইড আর্টিকেলে স্ক্রল করার পরপরই ভেসে উঠবে - শুধুমাত্র টগল চালু থাকলে) */}
    {isAdmin && (isWideArticle || isMobileFloatingEnabled) && (
      <aside
        aria-label="অ্যাডমিন কুইক কন্ট্রোল"
        className={`${
          isWideArticle
            ? (isMobileFloatingEnabled ? "block" : "hidden lg:block")
            : (isMobileFloatingEnabled ? "lg:hidden block" : "hidden")
        } fixed bottom-16 right-3 sm:bottom-20 sm:right-6 z-50 max-w-[340px] w-[calc(100vw-24px)] transition-all duration-300 ease-out select-none ${
          isScrolledForAdmin
            ? "opacity-100 translate-y-0 pointer-events-auto scale-100"
            : "opacity-0 translate-y-8 pointer-events-none scale-95"
        }`}
      >
        {isAdminFloatingMinimized ? (
          <button
            type="button"
            onClick={() => setIsAdminFloatingMinimized(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/35 bg-[var(--gradient-hero)] text-stone-800 dark:text-stone-200 backdrop-blur-md shadow-2xl hover:border-[#b88e58] cursor-pointer active:scale-95 transition-all ml-auto"
          >
            <div className="flex size-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#b07818] to-[#b88e58] text-white shadow-xs">
              <Shield className="size-3.5" />
            </div>
            <span className="text-xs font-bold text-stone-900 dark:text-stone-100">অ্যাডমিন কন্ট্রোল</span>
            <span
              className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
                article.published
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30"
              }`}
            >
              {article.published ? "🟢 লাইভ" : "🟡 খসড়া"}
            </span>
            <ChevronUp className="size-3.5 text-[#8e5a07] dark:text-[#ecd599] ml-0.5" />
          </button>
        ) : (
          <ArticleAdminQuickManageCard
            article={article}
            categoryName={categoryName}
            authorName={authorName}
            isCategoryRestricted={isCategoryRestricted}
            togglePublishMutation={togglePublishMutation}
            trashMutation={trashMutation}
            onOpenEditModal={() => setIsEditModalOpen(true)}
            onOpenDeleteDialog={() => setIsDeleteDialogOpen(true)}
            onMinimize={() => setIsAdminFloatingMinimized(true)}
            isFloating={true}
            isMobileFloatingEnabled={isMobileFloatingEnabled}
            onToggleMobileFloating={handleToggleMobileFloating}
          />
        )}
      </aside>
    )}
  </>
);
}

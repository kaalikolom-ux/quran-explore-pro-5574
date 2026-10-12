import { createFileRoute, Link, useSearch, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect, useMemo } from "react";
import { FileText, User, X, Lock, Sparkles, Tag as TagIcon, Layers } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { usePrefs } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { useCategoryAccess } from "@/lib/accessControl";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { useResponsivePageSize } from "@/hooks/use-mobile";
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import { STATIC_CATEGORIES, STATIC_AUTHORS, isArticleInCategory, isArticleInVisibleCategory } from "@/lib/staticCategories";
import { isTagMatch } from "@/lib/tagHelper";
import { isArticleInTopic, getTopicBySlug } from "@/lib/articleTopics";
import { getPermanentlyDeletedKeys, getTrashedArticleKeys } from "@/lib/articleDeletion";
import { getCachedDynamicArticles, getSyncCachedArticles, getSyncCachedCategories } from "@/lib/dualSupportSync";
import { hasBengaliCharacters } from "@/lib/articleTranslation";
import { ArticleCardCover } from "@/components/ArticleCardCover";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { useAppDesignSettings } from "@/lib/designSync";

export const Route = createFileRoute("/articles/")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search.category === "string" ? search.category : undefined,
    author: typeof search.author === "string" ? search.author : undefined,
    q: typeof search.q === "string" ? search.q : undefined,
    tag: typeof search.tag === "string" ? search.tag : undefined,
    topic: typeof search.topic === "string" ? search.topic : undefined,
    page: search.page ? Math.max(1, Math.floor(Number(search.page) || 1)) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "কুরআন অন্বেষা — কুরআনের প্রবন্ধ ও গবেষণা | Quran Explorer" },
      {
        name: "description",
        content: "পবিত্র কুরআন সম্পর্কিত তথ্যবহুল প্রবন্ধ, গবেষণা ও আধুনিক তাদাব্বুর।",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://wooniche.com/articles" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "কুরআন অন্বেষা — কুরআনের প্রবন্ধ ও গবেষণা | Quran Explorer" },
      {
        property: "og:description",
        content: "পবিত্র কুরআনের গভীর আলোচনা ও বিষয়ভিত্তিক বিশ্লেষণ।",
      },
      { property: "og:image", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:secure_url", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "পবিত্র কুরআন — বুঝে পড়ুন | কুরআন অন্বেষা" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "কুরআন অন্বেষা — কুরআনের প্রবন্ধ ও গবেষণা | Quran Explorer" },
      { name: "twitter:description", content: "পবিত্র কুরআনের গভীর আলোচনা ও বিষয়ভিত্তিক বিশ্লেষণ।" },
      { name: "twitter:image", content: "https://wooniche.com/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://wooniche.com/articles" },
    ],
  }),
  component: ArticlesIndexPage,
});

function getCleanExcerpt(excerpt?: string | null, body?: string | null, maxLength = 120): string {
  if (excerpt && excerpt.trim().length > 0) return excerpt.trim();
  if (!body) return "বিস্তারিত প্রবন্ধটি পড়তে ক্লিক করুন...";
  const clean = body.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
  return clean.length > maxLength ? `${clean.slice(0, maxLength)}...` : clean;
}

function ArticlesIndexPage() {
  const queryClient = useQueryClient();
  const { lang, t } = usePrefs();
  const { isAdmin } = useIsAdmin();
  const { canAccessCategory, isLoggedIn, isLoading: accessLoading } = useCategoryAccess();
  const { settings: designSettings } = useAppDesignSettings();
  const searchParams = useSearch({ from: "/articles/" });
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(searchParams.category || null);
  const [selectedAuthor, setSelectedAuthor] = useState<string | null>(searchParams.author || null);
  const [searchQuery, setSearchQuery] = useState<string | null>(searchParams.q || null);
  const [selectedTag, setSelectedTag] = useState<string | null>(searchParams.tag || null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(searchParams.topic || null);
  const [showDraftsOnly, setShowDraftsOnly] = useState(false);
  const [adminVisitorPreview, setAdminVisitorPreview] = useState(false);

  useEffect(() => {
    setSelectedAuthor(searchParams.author || null);
    setSelectedCategory(searchParams.category || null);
    setSearchQuery(searchParams.q || null);
    setSelectedTag(searchParams.tag || null);
    setSelectedTopic(searchParams.topic || null);
  }, [searchParams.author, searchParams.category, searchParams.q, searchParams.tag, searchParams.topic]);

  // সরাসরি ক্যাটাগরি ফেচ করা (ইনিশিয়াল স্ট্যাটিক ডাটা দিয়ে ইনস্ট্যান্ট রেন্ডার এবং লাইভ সিঙ্ক)
  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    initialData: () => {
      const cached = getSyncCachedCategories();
      return cached.length > 0 ? (cached as any) : (STATIC_CATEGORIES as any);
    },
    initialDataUpdatedAt: 0,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    refetchInterval: 15 * 1000,
    queryFn: async () => {
      // ১. পাবলিক API থেকে দ্রুত ক্যাটাগরি ফেচ করার চেষ্টা করা (online / mobile app)
      try {
        const isLocalOrApp =
          typeof window !== "undefined" &&
          (window.location.hostname.includes("androidplatform.net") ||
            window.location.hostname === "localhost" ||
            window.location.protocol === "file:");
        const baseUrl = isLocalOrApp ? "https://wooniche.com" : "";
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(`${baseUrl}/api/public/articles?t=${Date.now()}`, {
          cache: "no-store",
          signal: controller.signal,
          headers: { Accept: "application/json", "Cache-Control": "no-cache" },
        });
        clearTimeout(timeout);
        if (res.ok) {
          const json = await res.json();
          if (json && Array.isArray(json.categories) && json.categories.length > 0) {
            return json.categories;
          }
        }
      } catch (e) {
        // Fall through to direct Supabase
      }

      // ২. সরাসরি সুপাবেস কুয়েরি
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error || !data || data.length === 0) return STATIC_CATEGORIES;
      return data;
    },
  });

  // লেখক তালিকা ফেচ (ইনিশিয়াল স্ট্যাটিক ডাটা দিয়ে ইনস্ট্যান্ট রেন্ডার)
  const authorsQuery = useQuery({
    queryKey: ["authors-list"],
    initialData: () =>
      Object.values(STATIC_AUTHORS).map((a) => ({
        id: a.id,
        name_bn: a.name_bn,
        name_en: a.name_en,
      })),
    staleTime: 1000 * 60 * 10,
    queryFn: async () => {
      try {
        const res = await fetch("/api/public/authors");
        if (res.ok) {
          const list = await res.json();
          if (Array.isArray(list) && list.length > 0) return list;
        }
      } catch {}

      try {
        const { data, error } = await supabase
          .from("authors")
          .select("id, name_bn, name_en");
        if (!error && data) return data;
      } catch {}
      return [];
    },
  });

  // আর্টিকেল ফেচ (১০০% নিরাপদ ও সুরক্ষিত কুয়েরি - স্ট্যাটিক ইনিশিয়াল ডাটা দিয়ে ০ms লোড এবং ব্যাকগ্রাউন্ডে সাথে সাথে রিফ্রেশ)
  const query = useQuery({
    queryKey: ["articles", isAdmin],
    initialData: () => {
      const permanentlyDeleted = getPermanentlyDeletedKeys();
      const trashedKeys = getTrashedArticleKeys();
      const cached = getSyncCachedArticles();
      const combined = new Map<string, any>();
      for (const item of STATIC_ARTICLES_META) {
        const key = item.slug || item.id;
        if (key) combined.set(key, item);
      }
      for (const item of cached) {
        const key = item.slug || item.id;
        if (key) combined.set(key, item);
      }
      return Array.from(combined.values()).filter(
        (sa) =>
          !permanentlyDeleted.has(sa.id.toLowerCase()) &&
          !permanentlyDeleted.has(sa.slug.toLowerCase()) &&
          (isAdmin || (!trashedKeys.has(sa.id.toLowerCase()) && !trashedKeys.has(sa.slug.toLowerCase())))
      ) as any;
    },
    initialDataUpdatedAt: 0,
    staleTime: 1000 * 15,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    refetchInterval: 30 * 1000,
    queryFn: async () => {
      // ১. পাবলিক API থেকে দ্রুত মেটাডাটা সহ সব আর্টিকেল ফেচ করার চেষ্টা করা (online / mobile app)
      let apiArticles: any[] = [];
      try {
        const isLocalOrApp =
          typeof window !== "undefined" &&
          (window.location.hostname.includes("androidplatform.net") ||
            window.location.hostname === "localhost" ||
            window.location.protocol === "file:");
        const baseUrl = isLocalOrApp ? "https://wooniche.com" : "";
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);
        const res = await fetch(`${baseUrl}/api/public/articles?t=${Date.now()}`, {
          cache: "no-store",
          signal: controller.signal,
          headers: { Accept: "application/json", "Cache-Control": "no-cache" },
        });
        clearTimeout(timeout);
        if (res.ok) {
          const json = await res.json();
          if (json && Array.isArray(json.articles)) {
            apiArticles = json.articles;
            // Background cache dynamic articles for offline viewing
            cacheDynamicArticles(json.articles).catch(() => {});
          }
        }
      } catch (e) {
        // Fall through to Supabase
      }

      // ২. সুপাবেস ডাটাবেজ ফলব্যাক (যদি API-তে আর্টিকেল না পাওয়া যায়)
      let dbData: any[] = [];
      if (apiArticles.length === 0) {
        try {
          let q = supabase
            .from("articles")
            .select("*, author:authors(id, name_bn, name_en), category:categories(id, name_bn, name_en, slug)")
            .order("created_at", { ascending: false });

          if (!isAdmin) {
            q = q.eq("published", true);
          }

          const { data, error } = await q;
          dbData = data || [];
          if (error || dbData.length === 0) {
            let fallbackQ = supabase
              .from("articles")
              .select("*")
              .order("created_at", { ascending: false });
            if (!isAdmin) {
              fallbackQ = fallbackQ.eq("published", true);
            }
            const fallbackRes = await fallbackQ;
            dbData = fallbackRes.data || [];
          }
        } catch {}
      }

      // ৩. API ও ডাটাবেজের ফলাফল একত্রিত করা
      const combinedMap = new Map<string, any>();
      for (const item of dbData) {
        const key = item.slug || item.id;
        if (key) combinedMap.set(key, item);
      }
      for (const item of apiArticles) {
        const key = item.slug || item.id;
        if (key) {
          if (!combinedMap.has(key)) {
            combinedMap.set(key, item);
          } else {
            const cur = combinedMap.get(key);
            const curT = new Date(cur.updated_at || cur.created_at || 0).getTime();
            const newT = new Date(item.updated_at || item.created_at || 0).getTime();
            if (newT >= curT) combinedMap.set(key, item);
          }
        }
      }
      return Array.from(combinedMap.values());
    },
  });

  const [offlineDynamicArticles, setOfflineDynamicArticles] = useState<any[]>(() => getSyncCachedArticles());

  useEffect(() => {
    getCachedDynamicArticles().then((cached) => {
      if (Array.isArray(cached) && cached.length > 0) {
        setOfflineDynamicArticles(cached);
      }
    });

    const handleSync = () => {
      getCachedDynamicArticles().then((cached) => {
        if (Array.isArray(cached) && cached.length > 0) {
          setOfflineDynamicArticles(cached);
        }
      });
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["categories-list"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    };

    window.addEventListener("quran:articles-synced", handleSync);
    return () => window.removeEventListener("quran:articles-synced", handleSync);
  }, [queryClient]);


  // Merge live query data with offline dynamic articles to ensure no articles are lost
  const rawDbArticles = useMemo(() => {
    const map = new Map<string, any>();

    // Helper to merge an article while preserving genuine English metadata
    const mergeItem = (item: any) => {
      const key = String(item.slug || item.id || "").toLowerCase();
      if (!key) return;

      const existing = map.get(key);
      const staticMatch = STATIC_ARTICLES_META.find(
        (s) => s.slug?.toLowerCase() === key || s.id?.toLowerCase() === key
      );

      // Preserve English title if current item has Bengali characters or missing English title
      const itemTitleEnValid = item.title_en && !hasBengaliCharacters(item.title_en);
      const existingTitleEnValid = existing?.title_en && !hasBengaliCharacters(existing.title_en);
      const finalTitleEn = itemTitleEnValid
        ? item.title_en
        : (existingTitleEnValid ? existing.title_en : (staticMatch?.title_en || item.title_en));

      // Preserve English excerpt if current item is missing it
      const finalExcerptEn = item.excerpt_en || existing?.excerpt_en || staticMatch?.excerpt_en || null;

      map.set(key, {
        ...(existing || {}),
        ...item,
        title_en: finalTitleEn,
        excerpt_en: finalExcerptEn,
      });
    };

    // 1. Add static articles metadata first
    for (const item of STATIC_ARTICLES_META) {
      const key = String(item.slug || item.id || "").toLowerCase();
      if (key) map.set(key, item);
    }

    // 2. Add offline dynamic articles (from IndexedDB / localStorage)
    if (Array.isArray(offlineDynamicArticles)) {
      for (const item of offlineDynamicArticles) {
        mergeItem(item);
      }
    }

    // 3. Add live query data (from API / Supabase)
    if (Array.isArray(query.data)) {
      for (const item of query.data) {
        mergeItem(item);
      }
    }

    return Array.from(map.values());
  }, [query.data, offlineDynamicArticles]);

  const permanentlyDeleted = getPermanentlyDeletedKeys();
  const trashedKeys = getTrashedArticleKeys();

  const staticRemaining = STATIC_ARTICLES_META.filter(
    (sa) => {
      if (permanentlyDeleted.has(sa.id.toLowerCase()) || permanentlyDeleted.has(sa.slug.toLowerCase())) return false;
      if (!isAdmin && (trashedKeys.has(sa.id.toLowerCase()) || trashedKeys.has(sa.slug.toLowerCase()))) return false;
      const dbMatch = rawDbArticles.find((da: any) => da.slug === sa.slug || da.id === sa.id);
      if (dbMatch) {
        if (!isAdmin && (dbMatch.deleted_at || dbMatch.published === false)) {
          // The DB row is deleted or draft, but we have an active published static article!
          return true;
        }
        return false;
      }
      return true;
    }
  );
  // নতুন প্রকাশিত বা ড্রাফট আর্টিকেল সবার উপরে ক্রমানুসারে (created_at descending) দেখানোর জন্য সর্টিং
  const allArticles = [
    ...rawDbArticles.filter((da: any) => {
      if (!isAdmin && (da.deleted_at || da.published === false)) {
        const hasStatic = STATIC_ARTICLES_META.some((sa) => sa.slug === da.slug || sa.id === da.id);
        if (hasStatic) return false;
      }
      return true;
    }),
    ...staticRemaining,
  ]
    .filter((a: any) => {
      if (permanentlyDeleted.has(a.id?.toLowerCase()) || permanentlyDeleted.has(a.slug?.toLowerCase())) return false;
      if (!isAdmin && (a.deleted_at || trashedKeys.has(a.id?.toLowerCase()) || trashedKeys.has(a.slug?.toLowerCase()))) return false;
      return true;
    })
    .sort((a: any, b: any) => {
      const timeA = new Date(a.created_at || a.published_at || 0).getTime();
      const timeB = new Date(b.created_at || b.published_at || 0).getTime();
      return timeB - timeA;
    });

  const rawDbCategories = Array.isArray(categoriesQuery.data) ? categoriesQuery.data : [];
  const categories = [
    ...STATIC_CATEGORIES.filter(
      (sc) => !rawDbCategories.some((dc: any) => dc.slug === sc.slug || dc.id === sc.id)
    ),
    ...rawDbCategories,
  ];

  const rawDbAuthors = Array.isArray(authorsQuery.data) ? authorsQuery.data : [];
  const authors = [
    ...Object.values(STATIC_AUTHORS).filter(
      (sa) => !rawDbAuthors.some((da: any) => da.id === sa.id)
    ),
    ...rawDbAuthors,
  ];

  const publicVisibleArticles = useMemo(() => {
    return allArticles.filter((art: any) => isArticleInVisibleCategory(art, categories));
  }, [allArticles, categories]);

  // ক্যাটাগরি ও লেখক ফিল্টারিং
  const filteredArticles = allArticles.filter((art: any) => {
    // ১. ড্রাফট ফিল্টার
    if (isAdmin && showDraftsOnly && art.published) return false;

    // ২. নির্দিষ্ট ক্যাটাগরি ফিল্টার (বাংলা নাম, ইংরেজি স্লাগ বা আইডি দিয়ে শতভাগ নির্ভুল ম্যাচিং)
    if (selectedCategory) {
      const decodedCat = decodeURIComponent(selectedCategory).trim().toLowerCase();
      const catObj = categories.find(
        (c) =>
          c.slug?.toLowerCase() === decodedCat ||
          c.name_bn?.toLowerCase() === decodedCat ||
          (c.name_en && c.name_en.toLowerCase() === decodedCat) ||
          c.id === selectedCategory
      );

      if (catObj) {
        if (!isArticleInCategory(art, catObj)) {
          return false;
        }
      } else {
        const artCatSlug = (art.category?.slug || "").toLowerCase();
        const artCatNameBn = (art.category?.name_bn || "").toLowerCase();
        const artCatNameEn = (art.category?.name_en || "").toLowerCase();
        const matchesDirect = artCatSlug === decodedCat || artCatNameBn === decodedCat || artCatNameEn === decodedCat;
        const matchesTags = Array.isArray(art.tags) && art.tags.some((t: string) => {
          const clean = String(t).trim().toLowerCase();
          return clean === decodedCat;
        });
        const isUncategorized =
          !art.category_id &&
          !art.category?.id &&
          (!Array.isArray(art.category_ids) || art.category_ids.length === 0);
        const matchesUncategorized =
          isUncategorized &&
          (decodedCat === "quranic" || decodedCat === "কুরআনিক" || decodedCat === "research" || decodedCat === "গবেষণা");
        if (!matchesDirect && !matchesTags && !matchesUncategorized) {
          return false;
        }
      }
    } else {
      // সাধারণ 'সকল' ভিউ:
      // অ্যাডমিন ডিফল্টভাবে সবসময় সব পোস্ট দেখতে পাবেন।
      // শুধুমাত্র যদি অ্যাডমিন "ভিজিটর ভিউ প্রিভিউ" মোড চালু করেন, তবেই ভিজিটরদের মতো ফিল্টার হবে।
      if (isAdmin) {
        if (adminVisitorPreview && !isArticleInVisibleCategory(art, categories)) {
          return false;
        }
      } else {
        // সাধারণ ভিজিটরদের জন্য: লুকানো ক্যাটাগরির কোনো পোস্ট সাধারণ ফিডে প্রদর্শিত হবে না!
        if (!isArticleInVisibleCategory(art, categories)) {
          return false;
        }
      }
    }

    // ৩. নির্দিষ্ট লেখক ফিল্টার
    if (selectedAuthor) {
      const isAlamM = selectedAuthor === "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1";
      const matchesAuthor =
        art.author_id === selectedAuthor ||
        art.author?.id === selectedAuthor ||
        (isAlamM && !art.author_id && !art.author?.id);
      if (!matchesAuthor) {
        return false;
      }
    }

    // ৪. রেস্ট্রিকটেড ক্যাটাগরি ফিল্টার
    const articleCategory = categories.find((c) => c.id === art.category_id) || art.category;
    if (!canAccessCategory(articleCategory)) {
      return false;
    }

    // ৫. ট্যাগ ফিল্টার (?tag=...) - ইংরেজি স্লাগ বা বাংলা নাম উভয়ের মাধ্যমে শতভাগ নির্ভুল ম্যাচিং
    if (selectedTag) {
      const cleanTarget = decodeURIComponent(selectedTag).trim().toLowerCase().replace(/^#/, "");
      const tags: string[] = Array.isArray(art.tags) ? art.tags : [];
      const hasTag = tags.some((t: string) => isTagMatch(t, cleanTarget));
      if (!hasTag) return false;
    }

    // ৫.৫ বিষয়ভিত্তিক (Topic) ফিল্টার (?topic=...)
    if (selectedTopic) {
      const topicObj = getTopicBySlug(selectedTopic);
      if (topicObj && !isArticleInTopic(art, topicObj)) {
        return false;
      }
    }

    // ৬. সার্চ কোয়েরি ফিল্টার (?q=...)
    if (searchQuery && searchQuery.trim()) {
      const qLower = decodeURIComponent(searchQuery).trim().toLowerCase();
      const titleBn = (art.title_bn || "").toLowerCase();
      const titleEn = (art.title_en || "").toLowerCase();
      const excerptBn = (art.excerpt_bn || "").toLowerCase();
      const catNameBn = (art.category?.name_bn || "").toLowerCase();
      const catSlug = (art.category?.slug || "").toLowerCase();
      const tagsMatch = Array.isArray(art.tags) && art.tags.some((t: string) => String(t).toLowerCase().includes(qLower));
      
      const matches = 
        titleBn.includes(qLower) || 
        titleEn.includes(qLower) || 
        excerptBn.includes(qLower) || 
        catNameBn.includes(qLower) ||
        catSlug.includes(qLower) ||
        tagsMatch;

      if (!matches) return false;
    }

    return true;
  });

  const postsPerPage = useResponsivePageSize(12, 9);
  const rawPage = searchParams.page ? Math.max(1, Number(searchParams.page)) : 1;
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / postsPerPage));
  const currentPage = Math.min(rawPage, totalPages);
  const paginatedArticles = filteredArticles.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  useEffect(() => {
    if (rawPage > totalPages && totalPages > 0) {
      navigate({
        to: "/articles",
        search: (prev) => ({
          ...prev,
          page: totalPages === 1 ? undefined : totalPages,
        }),
        replace: true,
      });
    }
  }, [rawPage, totalPages, navigate]);

  const handlePageChange = (newPage: number) => {
    navigate({
      to: "/articles",
      search: (prev) => ({
        ...prev,
        page: newPage === 1 ? undefined : newPage,
      }),
    });
    const el = document.getElementById("articles-list-top");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeAuthorObj = authors.find((a) => a.id === selectedAuthor);
  const activeTopicObj = useMemo(() => {
    return selectedTopic ? getTopicBySlug(selectedTopic) : null;
  }, [selectedTopic]);

  const activeDisplayTag = useMemo(() => {
    if (!selectedTag) return "";
    const cleanTarget = decodeURIComponent(selectedTag).trim().toLowerCase().replace(/^#/, "");
    for (const art of allArticles) {
      if (Array.isArray(art.tags)) {
        for (const t of art.tags) {
          if (isTagMatch(t, cleanTarget)) {
            const cleanT = String(t).trim().replace(/^#/, "");
            if (cleanT.toLowerCase() !== cleanTarget) {
              return `${cleanT} (${cleanTarget})`;
            }
            return cleanT;
          }
        }
      }
    }
    return cleanTarget;
  }, [selectedTag, allArticles]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* হিরো ব্যানার সেকশন — হোম পেইজের আদলে লাইট ও ডার্ক মোডের পূর্ণাঙ্গ লাক্সারি থিম */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border/40">
        <PageHeroBackground alt="কুরআন অন্বেষা — প্রবন্ধ ও গবেষণা" fadeBottom />

        <div className="relative z-10 mx-auto max-w-5xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c4aa82] bg-[#fbf7ee]/95 hover:bg-[#ffffff] text-[#a16e03] dark:border-[#b88e58]/35 dark:bg-[#12171f]/90 dark:text-[#ecd599] px-3.5 py-1 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-md mb-2.5 transition-colors">
                <FileText className="size-3.5 text-[#a16e03] dark:text-[#b88e58]" />
                <span>{lang === "bn" ? "কুরআনিক গবেষণা ও প্রবন্ধমালা" : "Quranic Research Articles"}</span>
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
                {t("articles")}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 max-w-2xl leading-relaxed font-normal">
                {lang === "bn"
                  ? "পবিত্র কুরআনের গভীর আলোচনা, ভাষাতাত্ত্বিক বিশ্লেষণ ও আধুনিক তাদাব্বুর প্রবন্ধসমূহ।"
                  : "Deep Tadabbur, linguistic reflections, and Quranic research articles."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button asChild variant="outline" size="sm" className="text-xs cursor-pointer border-[#c4aa82]/60 dark:border-border bg-background/80 backdrop-blur-xs">
                <Link to="/articles/topics">
                  <Layers className="size-3.5 mr-1.5 text-primary" />
                  <span>{lang === "bn" ? "বিষয়ভিত্তিক প্রবন্ধ" : "By Topic"}</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="text-xs cursor-pointer border-[#c4aa82]/60 dark:border-border bg-background/80 backdrop-blur-xs">
                <Link to="/authors">
                  <User className="size-3.5 mr-1.5" />
                  <span>{lang === "bn" ? "লেখক ও গবেষকবৃন্দ" : "Authors"}</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
        <div id="articles-list-top" className="scroll-mt-6" />

      {/* যদি নির্দিষ্ট সার্চ কোয়েরি থাকে (?q=...) */}
      {searchQuery && (
        <div className="mb-6 flex items-center justify-between p-3 rounded-xl border border-primary/30 bg-primary/5 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <span>অনুসন্ধান ফলাফল: <strong>"{decodeURIComponent(searchQuery)}"</strong></span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery(null);
              navigate({ to: "/articles", search: (prev) => ({ ...prev, q: undefined, page: undefined }) });
            }}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="size-3.5" /> সার্চ মুছুন
          </button>
        </div>
      )}

      {/* যদি নির্দিষ্ট লেখক দ্বারা ফিল্টার হয়ে থাকে */}
      {selectedAuthor && activeAuthorObj && (
        <div className="mb-6 flex items-center justify-between p-3 rounded-xl border border-primary/30 bg-primary/5 text-xs">
          <div className="flex items-center gap-2">
            <User className="size-4 text-primary" />
            <span>লেখক ফিল্টার: <strong>{lang === "en" && activeAuthorObj.name_en ? activeAuthorObj.name_en : activeAuthorObj.name_bn}</strong></span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedAuthor(null);
              navigate({ to: "/articles", search: (prev) => ({ ...prev, author: undefined, page: undefined }) });
            }}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="size-3.5" /> ফিল্টার মুছুন
          </button>
        </div>
      )}

      {/* যদি নির্দিষ্ট বিষয়ভিত্তিক ফিল্টার হয়ে থাকে (?topic=...) */}
      {selectedTopic && activeTopicObj && (
        <div className="mb-6 flex items-center justify-between p-3 rounded-xl border border-primary/30 bg-primary/5 text-xs">
          <div className="flex items-center gap-2">
            <Layers className="size-4 text-primary" />
            <span>বিষয় ফিল্টার: <strong className="text-primary font-semibold">{lang === "en" && activeTopicObj.name_en ? activeTopicObj.name_en : activeTopicObj.name_bn}</strong></span>
            <Link to="/articles/topics" className="ml-2 text-primary hover:underline font-medium">
              ({lang === "bn" ? "সব বিষয় দেখুন →" : "View All Topics →"})
            </Link>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedTopic(null);
              navigate({ to: "/articles", search: (prev) => ({ ...prev, topic: undefined, page: undefined }) });
            }}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive cursor-pointer transition-colors"
          >
            <X className="size-3.5" /> বিষয় ফিল্টার মুছুন
          </button>
        </div>
      )}

      {/* যদি নির্দিষ্ট ট্যাগ দ্বারা ফিল্টার হয়ে থাকে (?tag=...) */}
      {selectedTag && (
        <div className="mb-6 flex items-center justify-between p-3 rounded-xl border border-primary/30 bg-primary/5 text-xs">
          <div className="flex items-center gap-2">
            <TagIcon className="size-4 text-primary" />
            <span>ট্যাগ ফিল্টার: <strong className="text-primary font-semibold">#{activeDisplayTag}</strong></span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedTag(null);
              navigate({ to: "/articles", search: (prev) => ({ ...prev, tag: undefined, page: undefined }) });
            }}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive cursor-pointer transition-colors"
          >
            <X className="size-3.5" /> ট্যাগ ফিল্টার মুছুন
          </button>
        </div>
      )}

      {/* ক্যাটাগরি পিলস (যদি ক্যাটাগরি থাকে) */}
      {categories.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(null);
              navigate({ to: "/articles", search: (prev) => ({ ...prev, category: undefined, page: undefined }) });
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === null
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            সকল ({isAdmin && !adminVisitorPreview ? allArticles.length : publicVisibleArticles.length})
          </button>
          {categories
            .filter(
              (cat) =>
                canAccessCategory(cat) &&
                ((isAdmin && !adminVisitorPreview) || Boolean(cat.show_in_menu) || selectedCategory === cat.slug || selectedCategory === cat.name_bn)
            )
            .map((cat) => {
              const name = lang === "en" && cat.name_en ? cat.name_en : cat.name_bn;
              const isSelected = selectedCategory === cat.slug || selectedCategory === cat.name_bn;
              const count = allArticles.filter((a: any) => isArticleInCategory(a, cat)).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    const nextCat = isSelected ? undefined : cat.slug;
                    setSelectedCategory(nextCat || null);
                    navigate({ to: "/articles", search: (prev) => ({ ...prev, category: nextCat, page: undefined }) });
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <span>{name}</span>
                  {cat.is_restricted && <Lock className="size-3 text-amber-500" />}
                  <span className="text-[10px] opacity-70">({count})</span>
                </button>
              );
            })}

          <Button asChild variant="outline" size="sm" className="rounded-full text-xs h-7 px-3 border-dashed hover:border-primary/80 transition-colors">
            <Link to="/articles/topics">
              <Layers className="size-3.5 mr-1.5 text-primary" />
              <span>{lang === "bn" ? "বিষয়ভিত্তিক সূচী 📂" : "Topics Index 📂"}</span>
            </Link>
          </Button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setAdminVisitorPreview((prev) => !prev)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ml-auto ${
                adminVisitorPreview
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold"
                  : "border-border/60 text-muted-foreground hover:text-foreground"
              }`}
              title="ভিজিটর ভিউ প্রিভিউ মোড"
            >
              {adminVisitorPreview ? "👁️ অ্যাডমিন: ভিজিটর প্রিভিউ চলছে" : "👁️ অ্যাডমিন: ভিজিটর প্রিভিউ দেখুন"}
            </button>
          )}
        </div>
      )}

      {/* আর্টিকেল গ্রিড */}
      {query.isLoading ? (
        <div className="py-24 text-center text-xs text-muted-foreground">
          আর্টিকেল লোড হচ্ছে...
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/80 p-12 text-center space-y-3">
          <FileText className="mx-auto size-10 text-muted-foreground/40" />
          <h2 className="text-base font-bold text-foreground">কোনো আর্টিকেল পাওয়া যায়নি</h2>
          <p className="text-xs text-muted-foreground">
            এই ফিল্টারের অধীনে কোনো পোস্ট এখনো প্রকাশিত হয়নি।
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {paginatedArticles.map((art: any) => {
              const staticMatch = STATIC_ARTICLES_META.find(
                (s) => s.slug === art.slug || s.id === art.id
              );
              const title = lang === "en"
                ? (art.title_en && !hasBengaliCharacters(art.title_en)
                    ? art.title_en
                    : (staticMatch?.title_en || art.title_en || art.title_bn))
                : (art.title_bn || art.title_en);
              const excerpt = getCleanExcerpt(
                lang === "en"
                  ? (art.excerpt_en && !hasBengaliCharacters(art.excerpt_en) ? art.excerpt_en : (staticMatch?.excerpt_en || art.excerpt_en))
                  : art.excerpt_bn,
                lang === "en" ? art.content_en : art.content_bn
              );
              const author = authors.find((a) => a.id === art.author_id) || art.author;
              const authorName = author
                ? lang === "en" && author.name_en ? author.name_en : author.name_bn
                : null;
              const category = categories.find((c) => c.id === art.category_id) || art.category;
              const artCategoriesList: any[] = Array.isArray(art.categories) && art.categories.length > 0
                ? art.categories
                : (category ? [category] : []);

              return (
                <div
                  key={art.id}
                  className="card-soft article-card-progressive group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl border border-border/80 hover:border-primary/40 rounded-2xl"
                >
                  <Link
                    to="/articles/$slug"
                    params={{ slug: art.slug }}
                    aria-label={title}
                    className="cursor-pointer block relative overflow-hidden"
                  >
                    <ArticleCardCover
                      coverUrl={art.cover_image_url}
                      title={title}
                      slugOrId={art.slug || art.id}
                      categories={artCategoriesList}
                      lang={lang}
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      {designSettings.articleCardShowBottomTitle && (
                        <h3 className="font-serif font-bold text-sm text-foreground mb-2 leading-snug line-clamp-2">
                          {title}
                        </h3>
                      )}
                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {excerpt}
                      </p>
                      {Array.isArray(art.tags) && art.tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1 items-center">
                          {art.tags.slice(0, 3).map((t: string, tidx: number) => {
                            const cleanT = String(t).trim().replace(/^#/, "");
                            return (
                              <button
                                key={tidx}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTag(cleanT);
                                  navigate({ to: "/articles", search: (prev) => ({ ...prev, tag: cleanT, page: undefined }) });
                                }}
                                className="inline-flex items-center text-[10px] text-muted-foreground hover:text-primary bg-secondary/60 hover:bg-primary/10 px-1.5 py-0.5 rounded transition-colors cursor-pointer"
                              >
                                #{cleanT}
                              </button>
                            );
                          })}
                          {art.tags.length > 3 && (
                            <span className="text-[10px] text-muted-foreground font-medium px-1">
                              +{art.tags.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/50 text-[11px] text-muted-foreground flex items-center justify-between">
                      <span>
                        {authorName ? (
                          <span className="font-semibold text-foreground/80">{authorName}</span>
                        ) : (
                          art.published_at ? new Date(art.published_at).toLocaleDateString(lang === "en" ? "en-US" : "bn-BD") : ""
                        )}
                      </span>
                      <Link
                        to="/articles/$slug"
                        params={{ slug: art.slug }}
                        className="font-medium text-primary hover:underline"
                      >
                        পড়ুন →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredArticles.length}
            itemsPerPage={postsPerPage}
            onPageChange={handlePageChange}
            getPageHref={(p) => (p <= 1 ? "/articles" : `/articles?page=${p}`)}
            scrollToId="articles-list-top"
          />

          {/* সম্পূর্ণ আর্টিকেল আর্কাইভ ও SEO ইন্ডেক্স ডিরেক্টরি — যাতে গুগলবট ও পাঠক এক ক্লিকেই সব প্রবন্ধের পূর্ণ শিরোনাম ও লিংক পায় */}
          <details className="mt-12 rounded-2xl border border-border/70 bg-card/40 p-4 sm:p-6">
            <summary className="cursor-pointer select-none text-xs sm:text-sm font-bold text-foreground hover:text-primary transition-colors flex items-center justify-between">
              <span>
                {lang === "en"
                  ? `Complete Articles Archive Directory (${publicVisibleArticles.length} Articles)`
                  : `সকল প্রকাশিত প্রবন্ধের সম্পূর্ণ সূচী (${publicVisibleArticles.length}টি প্রবন্ধ)`}
              </span>
              <span className="text-xs font-normal text-primary">
                {lang === "en" ? "Expand Index ↓" : "তালিকা দেখুন ↓"}
              </span>
            </summary>
            <nav
              aria-label={lang === "en" ? "Complete Articles Archive" : "সকল প্রবন্ধের সম্পূর্ণ সূচী"}
              className="mt-4 pt-4 border-t border-border/50 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm"
            >
              {publicVisibleArticles.map((art: any, idx: number) => {
                const itemTitle =
                  lang === "en" && art.title_en && !hasBengaliCharacters(art.title_en)
                    ? art.title_en
                    : art.title_bn || art.title_en;
                if (!art.slug || !itemTitle) return null;
                return (
                  <Link
                    key={art.id || art.slug || idx}
                    to="/articles/$slug"
                    params={{ slug: art.slug }}
                    className="py-1 text-muted-foreground hover:text-primary hover:underline transition-colors line-clamp-1 font-serif"
                  >
                    {idx + 1}. {itemTitle}
                  </Link>
                );
              })}
            </nav>
          </details>
        </>
      )}
      </div>
    </div>
  );
}

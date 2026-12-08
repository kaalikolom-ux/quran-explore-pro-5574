// src/components/ArticlesBookExportAdmin.tsx
// Admin Publisher Studio: Compile Rich-Text Articles into Print-Ready Books, Vector PDFs, EPUB 3.0 & Offline HTML Books

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BookOpen,
  Printer,
  Download,
  Eye,
  FileText,
  FileCode,
  User,
  Users,
  FolderKanban,
  Layers,
  Search,
  CheckSquare,
  Square,
  Loader2,
  Sparkles,
  BookMarked,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { getStoredAuthToken } from "@/lib/auth";
import { useCategories } from "@/lib/menu";
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import { getPermanentlyDeletedKeys, getTrashedArticleKeys } from "@/lib/articleDeletion";
import { getCachedDynamicArticles } from "@/lib/dualSupportSync";
import { ArticleExportItem, KNOWN_AUTHORS_MAP, downloadBlob, downloadFile } from "@/lib/postExportImportEngine";
import {
  ArticleBookLang,
  ArticleBookOptions,
  ArticleBookPageSize,
  ArticleBookScope,
  ArticleBookSort,
  ArticleBookTheme,
  createDefaultArticleBookOptions,
  filterArticlesForBook,
  generateArticlesEpub,
  generateArticlesHtmlBook,
  getArticleCategoryKeys,
  getCanonicalAuthorKey,
  getPrimaryCategoryLabel,
  hydrateArticlesFullContent,
  openArticlesPrintPdfWindow,
  sanitizeBookFilename,
} from "@/lib/articlesBookExportEngine";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";

const SCOPE_CARDS: Array<{
  id: ArticleBookScope;
  title: string;
  desc: string;
  icon: any;
}> = [
  {
    id: "all",
    title: "সকল পোস্ট",
    desc: "সাইটের সকল প্রবন্ধ একত্র করে পূর্ণাঙ্গ গ্রন্থ",
    icon: Layers,
  },
  {
    id: "single-author",
    title: "একক লেখক",
    desc: "নির্দিষ্ট ১ জন লেখকের সব পোস্ট সমগ্র",
    icon: User,
  },
  {
    id: "multi-author",
    title: "বিভিন্ন লেখক",
    desc: "একাধিক লেখকের পোস্ট নিয়ে যৌথ সংকলন",
    icon: Users,
  },
  {
    id: "category",
    title: "ক্যাটাগরি আকারে",
    desc: "১ বা একাধিক বিষয়/ক্যাটাগরির বই",
    icon: FolderKanban,
  },
  {
    id: "single-post",
    title: "একক পোস্ট",
    desc: "যেকোনো ১টি নির্দিষ্ট প্রবন্ধের PDF বুকলেট",
    icon: FileText,
  },
];

export function ArticlesBookExportAdmin() {
  const categoriesQuery = useCategories();

  // Load merged admin articles (D1 + Supabase + IndexedDB + Static Meta)
  const articlesQuery = useQuery({
    queryKey: ["admin-articles"],
    queryFn: async () => {
      let rawDbArticles: any[] = [];
      const token = getStoredAuthToken();
      try {
        const res = await fetch("/api/public/articles?admin=1", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (res.ok) {
          rawDbArticles = await res.json();
        }
      } catch {}

      if (!Array.isArray(rawDbArticles) || rawDbArticles.length === 0) {
        try {
          const { data } = await supabase
            .from("articles")
            .select(
              "id, slug, title_bn, title_en, excerpt_bn, excerpt_en, cover_image_url, published, published_at, created_at, updated_at, deleted_at, author_id, category_id, category_ids, tags"
            )
            .order("created_at", { ascending: false });
          if (data) rawDbArticles = data;
        } catch {}
      }

      if (rawDbArticles.length === 0) {
        const cached = await getCachedDynamicArticles();
        if (Array.isArray(cached) && cached.length > 0) {
          rawDbArticles = cached;
        }
      }

      const permanentlyDeleted = getPermanentlyDeletedKeys();
      const trashedKeys = getTrashedArticleKeys();

      const staticRemaining = STATIC_ARTICLES_META.filter((sa) => {
        if (permanentlyDeleted.has(sa.id.toLowerCase()) || permanentlyDeleted.has(sa.slug.toLowerCase())) {
          return false;
        }
        return !rawDbArticles.some((da: any) => da.slug === sa.slug || da.id === sa.id);
      }).map((sa) => {
        if (trashedKeys.has(sa.id.toLowerCase()) || trashedKeys.has(sa.slug.toLowerCase())) {
          return { ...sa, deleted_at: (sa as any).deleted_at || new Date().toISOString(), published: false };
        }
        return sa;
      });

      return [...rawDbArticles, ...staticRemaining].sort((a: any, b: any) => {
        const timeA = new Date(a.created_at || a.published_at || 0).getTime();
        const timeB = new Date(b.created_at || b.published_at || 0).getTime();
        return timeB - timeA;
      }) as ArticleExportItem[];
    },
  });

  const authorsQuery = useQuery({
    queryKey: ["authors"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/public/authors");
        if (res.ok) {
          const list = await res.json();
          if (Array.isArray(list) && list.length > 0) return list;
        }
      } catch {}
      const { data } = await supabase.from("authors").select("id, name_bn, name_en").order("name_bn");
      return data || [];
    },
  });

  // 1. Scope & Filter State
  const [scope, setScope] = useState<ArticleBookScope>("all");
  const [singlePostId, setSinglePostId] = useState<string>("");
  const [singleAuthorId, setSingleAuthorId] = useState<string>("");
  const [multiAuthorIds, setMultiAuthorIds] = useState<string[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [includeDrafts, setIncludeDrafts] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<ArticleBookSort>("newest");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [excludedPostIds, setExcludedPostIds] = useState<Set<string>>(new Set());

  // 2. Book Metadata & Typography Options
  const [bookTitle, setBookTitle] = useState<string>("কুরআন অন্বেষা — নির্বাচিত প্রবন্ধ সমগ্র");
  const [hasCustomTitle, setHasCustomTitle] = useState<boolean>(false);
  const [bookSubtitle, setBookSubtitle] = useState<string>(
    "শব্দমূল, তাফসির ও কুরআন ৪:৮২ সামঞ্জস্যের আলোকে চিন্তাশীল প্রবন্ধ সংকলন"
  );
  const [compilerName, setCompilerName] = useState<string>("কুরআন অন্বেষা (quraan.bd)");
  const [forewordNote, setForewordNote] = useState<string>(
    "বিসমিল্লাহির রাহমানির রাহিম।\nকুরআনের বাণী ও গবেষণালব্ধ প্রবন্ধসমূহ সাধারণ পাঠকদের হাতে সহজলভ্য করতে ও মুদ্রণযোগ্য বই হিসেবে সংরক্ষণ করতে এই ডিজিটাল সংস্করণটি প্রস্তুত করা হয়েছে। জ্ঞান অন্বেষণ ও দ্বীনের প্রচারে এটি সম্পূর্ণ বিনামূল্যে পাঠ ও বিতরণযোগ্য।"
  );
  const [language, setLanguage] = useState<ArticleBookLang>("bn");
  const [pageSize, setPageSize] = useState<ArticleBookPageSize>("A4");
  const [theme, setTheme] = useState<ArticleBookTheme>("print-white");
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [includeCover, setIncludeCover] = useState<boolean>(true);
  const [includeForeword, setIncludeForeword] = useState<boolean>(false);
  const [includeToc, setIncludeToc] = useState<boolean>(true);
  const [includeMeta, setIncludeMeta] = useState<boolean>(true);
  const [includeExcerpt, setIncludeExcerpt] = useState<boolean>(true);
  const [includeDisclaimer, setIncludeDisclaimer] = useState<boolean>(true);
  const [pageBreakPerArticle, setPageBreakPerArticle] = useState<boolean>(true);
  const [mirrorMarginsForPrint, setMirrorMarginsForPrint] = useState<boolean>(false);
  const [groupChaptersByCategory, setGroupChaptersByCategory] = useState<boolean>(false);
  const [showFreeDistributionNotice, setShowFreeDistributionNotice] = useState<boolean>(true);

  // 3. Processing & Live Preview State
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [progressText, setProgressText] = useState<string>("");
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);

  const categoriesList = categoriesQuery.data || [];

  // Aggregate unique canonical authors with counts across non-trashed articles
  const authorOptions = useMemo(() => {
    const map = new Map<string, { id: string; nameBn: string; nameEn: string; count: number }>();

    for (const k of Object.values(KNOWN_AUTHORS_MAP)) {
      if (!map.has(k.id)) {
        map.set(k.id, { id: k.id, nameBn: k.name_bn, nameEn: k.name_en, count: 0 });
      }
    }
    for (const dbA of authorsQuery.data || []) {
      const canonical = getCanonicalAuthorKey({ author: dbA, author_id: dbA.id });
      if (!map.has(canonical.key)) {
        map.set(canonical.key, {
          id: canonical.key,
          nameBn: canonical.nameBn,
          nameEn: canonical.nameEn,
          count: 0,
        });
      }
    }

    const baseArticles = (articlesQuery.data || []).filter(
      (a) => !a.deleted_at && (includeDrafts || (a.published !== false && (a as any).published !== 0))
    );
    for (const art of baseArticles) {
      const canonical = getCanonicalAuthorKey(art);
      const entry = map.get(canonical.key) || {
        id: canonical.key,
        nameBn: canonical.nameBn,
        nameEn: canonical.nameEn,
        count: 0,
      };
      entry.count += 1;
      map.set(canonical.key, entry);
    }

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [articlesQuery.data, authorsQuery.data, includeDrafts]);

  // Aggregate category counts
  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    const baseArticles = (articlesQuery.data || []).filter(
      (a) => !a.deleted_at && (includeDrafts || (a.published !== false && (a as any).published !== 0))
    );
    for (const art of baseArticles) {
      const keys = new Set(getArticleCategoryKeys(art));
      for (const cat of categoriesList) {
        if (keys.has(cat.id) || (cat.slug && keys.has(cat.slug))) {
          counts.set(cat.id, (counts.get(cat.id) || 0) + 1);
        }
      }
    }
    return categoriesList.map((cat: any) => ({
      ...cat,
      articleCount: counts.get(cat.id) || 0,
    }));
  }, [articlesQuery.data, categoriesList, includeDrafts]);

  // Filtered candidate list for the chosen scope
  const scopedArticles = useMemo(() => {
    return filterArticlesForBook(
      articlesQuery.data || [],
      {
        scope,
        singlePostId,
        singleAuthorId,
        multiAuthorIds,
        categoryIds: selectedCategoryIds,
        includeDrafts,
        sortBy,
        searchQuery,
      },
      categoriesList
    );
  }, [
    articlesQuery.data,
    scope,
    singlePostId,
    singleAuthorId,
    multiAuthorIds,
    selectedCategoryIds,
    includeDrafts,
    sortBy,
    searchQuery,
    categoriesList,
  ]);

  // Final articles excluding manually unchecked posts
  const selectedArticles = useMemo(() => {
    if (scope === "single-post") return scopedArticles.slice(0, 1);
    return scopedArticles.filter((a) => !excludedPostIds.has(a.id));
  }, [scopedArticles, excludedPostIds, scope]);

  // Single-post picker list (all available posts filtered only by searchQuery & includeDrafts)
  const singlePostCandidates = useMemo(() => {
    return filterArticlesForBook(
      articlesQuery.data || [],
      {
        scope: "all",
        includeDrafts,
        sortBy: "newest",
        searchQuery,
      },
      categoriesList
    );
  }, [articlesQuery.data, includeDrafts, searchQuery, categoriesList]);

  // Auto-select convenient defaults when switching scopes
  useEffect(() => {
    setExcludedPostIds(new Set());
    const firstAuthor = authorOptions[0];
    if (scope === "single-author" && !singleAuthorId && firstAuthor) {
      setSingleAuthorId(firstAuthor.id);
    }
    if (scope === "category" && selectedCategoryIds.length === 0 && categoryOptions.length > 0) {
      const firstWithPosts = categoryOptions.find((c: any) => c.articleCount > 0) || categoryOptions[0];
      if (firstWithPosts) setSelectedCategoryIds([firstWithPosts.id]);
    }
    const firstPost = singlePostCandidates[0];
    if (scope === "single-post" && !singlePostId && firstPost) {
      setSinglePostId(firstPost.id);
    }
  }, [scope, authorOptions.length, categoryOptions.length, singlePostCandidates.length]);

  // Auto-suggest book title unless user customized it
  const suggestedBookTitle = useMemo(() => {
    if (scope === "single-post" && selectedArticles[0]) {
      return selectedArticles[0].title_bn || selectedArticles[0].title_en || "একক প্রবন্ধ";
    }
    if (scope === "single-author" && singleAuthorId) {
      const au = authorOptions.find((a) => a.id === singleAuthorId);
      if (au) return `${au.nameBn} — নির্বাচিত প্রবন্ধসমগ্র`;
    }
    if (scope === "multi-author" && multiAuthorIds.length > 0) {
      const names = authorOptions
        .filter((a) => multiAuthorIds.includes(a.id))
        .slice(0, 3)
        .map((a) => a.nameBn);
      return `${names.join(", ")}${multiAuthorIds.length > 3 ? " ও অন্যান্য" : ""} — যৌথ প্রবন্ধ সংকলন`;
    }
    if (scope === "category" && selectedCategoryIds.length > 0) {
      const catNames = categoryOptions
        .filter((c: any) => selectedCategoryIds.includes(c.id))
        .slice(0, 2)
        .map((c: any) => c.name_bn);
      return `${catNames.join(" ও ")}${selectedCategoryIds.length > 2 ? " ইত্যাদি" : ""} — প্রবন্ধ সংকলন`;
    }
    return "কুরআন অন্বেষা — সম্পূর্ণ প্রবন্ধ সমগ্র";
  }, [scope, selectedArticles, singleAuthorId, multiAuthorIds, selectedCategoryIds, authorOptions, categoryOptions]);

  useEffect(() => {
    if (!hasCustomTitle) {
      setBookTitle(suggestedBookTitle);
    }
  }, [suggestedBookTitle, hasCustomTitle]);

  const toggleMultiAuthor = (id: string) => {
    setMultiAuthorIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCategory = (id: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePostExclusion = (id: string) => {
    setExcludedPostIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const buildBookOptions = (): ArticleBookOptions =>
    createDefaultArticleBookOptions({
      bookTitle: bookTitle.trim() || suggestedBookTitle,
      bookSubtitle: bookSubtitle.trim(),
      compilerName: compilerName.trim() || "কুরআন অন্বেষা (quraan.bd)",
      forewordNote,
      language,
      pageSize,
      theme,
      fontSize,
      includeCover,
      includeForeword,
      includeToc,
      includeMeta,
      includeExcerpt,
      includeDisclaimer,
      pageBreakPerArticle,
      mirrorMarginsForPrint,
      groupChaptersByCategory,
      showFreeDistributionNotice,
    });

  const executeBookOutput = async (mode: "preview" | "pdf" | "html" | "epub") => {
    if (selectedArticles.length === 0) {
      toast.error("বই বা PDF তৈরির জন্য কমপক্ষে ১টি পোস্ট নির্বাচন করুন!");
      return;
    }

    setIsProcessing(true);
    setProgressPercent(5);
    setProgressText(`মোট ${selectedArticles.length}টি প্রবন্ধের পূর্ণাঙ্গ রিচ-টেক্সট ডেটা সংগ্রহ শুরু হচ্ছে...`);

    try {
      const fullArticles = await hydrateArticlesFullContent(selectedArticles, (loaded, total, title) => {
        const pct = Math.max(8, Math.round((loaded / total) * 90));
        setProgressPercent(pct);
        setProgressText(`লোড হচ্ছে (${loaded}/${total}): ${title.slice(0, 48)}`);
      });

      setProgressPercent(96);
      setProgressText("বইয়ের বিন্যাস ও মুদ্রণ লেআউট তৈরি হচ্ছে...");

      const opts = buildBookOptions();
      if (mode === "preview") {
        setPreviewHtml(generateArticlesHtmlBook(opts, fullArticles, categoriesList, false));
        setPreviewOpen(true);
      } else if (mode === "pdf") {
        openArticlesPrintPdfWindow(opts, fullArticles, categoriesList);
        toast.success("প্রিন্ট ও ভেক্টর PDF উইন্ডো চালু হয়েছে! Destination হিসেবে 'Save as PDF' বা প্রিন্টার বেছে নিন।");
      } else if (mode === "html") {
        const html = generateArticlesHtmlBook(opts, fullArticles, categoriesList, true);
        downloadFile(html, `${sanitizeBookFilename(opts.bookTitle)}.html`, "text/html;charset=utf-8");
        toast.success(`অফলাইন ওয়েব বই ডাউনলোড হয়েছে (${fullArticles.length}টি প্রবন্ধ)!`);
      } else if (mode === "epub") {
        const epubBlob = await generateArticlesEpub(opts, fullArticles, categoriesList);
        downloadBlob(epubBlob, `${sanitizeBookFilename(opts.bookTitle)}.epub`);
        toast.success(`EPUB 3.0 ই-বুক (.epub) ডাউনলোড সম্পন্ন হয়েছে (${fullArticles.length}টি প্রবন্ধ)!`);
      }
      setProgressPercent(100);
    } catch (err: any) {
      toast.error("বই প্রস্তুত করতে সমস্যা হয়েছে: " + (err?.message || String(err)));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOpenPreview = () => void executeBookOutput("preview");
  const handlePrintPdf = () => void executeBookOutput("pdf");
  const handleDownloadHtml = () => void executeBookOutput("html");
  const handleDownloadEpub = () => void executeBookOutput("epub");

  return (
    <div className="space-y-6">
      {/* HERO HEADER */}
      <div className="rounded-xl border border-border bg-gradient-to-br from-emerald-500/10 via-card to-amber-500/5 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <BookMarked className="size-3.5" />
              <span>বই মুদ্রণ ও ডিজিটাল PDF পাবলিশার</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
              আর্টিকেল বই ও PDF তৈরি (Rich-Text Book Publisher)
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
              সকল পোস্ট, একক লেখক, বিভিন্ন লেখকের যৌথ সংকলন, ক্যাটাগরি কিংবা যেকোনো একক প্রবন্ধকে বই আকারে ছাপানোর উপযোগী{" "}
              <strong className="text-foreground">ভেক্টর PDF</strong>, <strong className="text-foreground">EPUB 3.0 ই-বুক</strong> এবং{" "}
              <strong className="text-foreground">অফলাইন HTML বই</strong> হিসেবে তৈরি করুন।
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <Button
              type="button"
              variant="outline"
              onClick={handleOpenPreview}
              disabled={isProcessing || selectedArticles.length === 0}
              className="gap-1.5 text-xs cursor-pointer"
            >
              <Eye className="size-4" />
              <span>বই প্রিভিউ ({selectedArticles.length})</span>
            </Button>
            <Button
              type="button"
              onClick={handlePrintPdf}
              disabled={isProcessing || selectedArticles.length === 0}
              className="bg-[#0f5c4d] hover:bg-[#0b473b] text-white gap-1.5 text-xs font-bold cursor-pointer shadow-xs"
            >
              {isProcessing ? <Loader2 className="size-4 animate-spin" /> : <Printer className="size-4" />}
              <span>PDF / প্রিন্ট প্রস্তুত ({selectedArticles.length}টি)</span>
            </Button>
          </div>
        </div>
      </div>

      {/* PROGRESS BAR */}
      {isProcessing && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-primary">
            <span className="flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              {progressText || "প্রস্তুত হচ্ছে..."}
            </span>
            <span className="font-mono">{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>
      )}

      {/* STEP 1: SELECTION SCOPE & FILTERS */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <span>১. কোন কোন পোস্ট নিয়ে বই/PDF তৈরি করবেন তা বেছে নিন</span>
          </h3>
          <span className="text-xs text-muted-foreground font-mono">
            সর্বমোট পাওয়া গেছে: {articlesQuery.data?.filter((a) => !a.deleted_at).length || 0}টি পোস্ট
          </span>
        </div>

        {/* 5 Scope Option Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SCOPE_CARDS.map((card) => {
            const Icon = card.icon;
            const active = scope === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setScope(card.id)}
                className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                  active
                    ? "border-[#0f5c4d] bg-[#0f5c4d]/8 ring-1 ring-[#0f5c4d] dark:border-[#e0ceba] dark:bg-[#e0ceba]/10 dark:ring-[#e0ceba]"
                    : "border-border bg-muted/20 hover:border-primary/40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`size-7 rounded-lg flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-[#0f5c4d] text-white dark:bg-[#e0ceba] dark:text-[#343433]"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="size-3.5" />
                  </div>
                  <span className="text-xs font-bold text-foreground">{card.title}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-2 leading-snug">{card.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Dynamic Scope Sub-Controls */}
        {scope === "single-author" && (
          <div className="p-4 rounded-xl border border-border bg-muted/25 space-y-2">
            <Label className="text-xs font-bold text-foreground block">একজন লেখক নির্বাচন করুন:</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {authorOptions.map((au) => {
                const active = singleAuthorId === au.id;
                return (
                  <button
                    key={au.id}
                    type="button"
                    onClick={() => setSingleAuthorId(au.id)}
                    className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between cursor-pointer transition-all ${
                      active
                        ? "border-[#0f5c4d] bg-[#0f5c4d] text-white font-bold"
                        : "border-border bg-background hover:bg-muted text-foreground"
                    }`}
                  >
                    <span className="truncate">{au.nameBn}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        active ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {au.count}টি
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {scope === "multi-author" && (
          <div className="p-4 rounded-xl border border-border bg-muted/25 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label className="text-xs font-bold text-foreground">
                একাধিক লেখক নির্বাচন করুন ({multiAuthorIds.length} জন নির্বাচিত):
              </Label>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 text-[11px] cursor-pointer"
                  onClick={() => setMultiAuthorIds(authorOptions.map((a) => a.id))}
                >
                  সব লেখক নিন
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 text-[11px] cursor-pointer"
                  onClick={() => setMultiAuthorIds([])}
                >
                  রিসেট
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {authorOptions.map((au) => {
                const checked = multiAuthorIds.includes(au.id);
                return (
                  <button
                    key={au.id}
                    type="button"
                    onClick={() => toggleMultiAuthor(au.id)}
                    className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between cursor-pointer transition-all ${
                      checked
                        ? "border-[#0f5c4d] bg-[#0f5c4d]/10 text-foreground font-semibold ring-1 ring-[#0f5c4d]/40"
                        : "border-border bg-background hover:bg-muted text-muted-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {checked ? (
                        <CheckSquare className="size-3.5 text-[#0f5c4d] shrink-0" />
                      ) : (
                        <Square className="size-3.5 shrink-0" />
                      )}
                      <span className="truncate">{au.nameBn}</span>
                    </span>
                    <span className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded">{au.count}টি</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {scope === "category" && (
          <div className="p-4 rounded-xl border border-border bg-muted/25 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label className="text-xs font-bold text-foreground">
                ১ বা একাধিক ক্যাটাগরি নির্বাচন করুন ({selectedCategoryIds.length}টি নির্বাচিত):
              </Label>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 text-[11px] cursor-pointer"
                  onClick={() => setSelectedCategoryIds(categoryOptions.map((c: any) => c.id))}
                >
                  সব ক্যাটাগরি
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 text-[11px] cursor-pointer"
                  onClick={() => setSelectedCategoryIds([])}
                >
                  রিসেট
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
              {categoryOptions.map((cat: any) => {
                const checked = selectedCategoryIds.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between cursor-pointer transition-all ${
                      checked
                        ? "border-[#0f5c4d] bg-[#0f5c4d]/10 text-foreground font-semibold ring-1 ring-[#0f5c4d]/40"
                        : "border-border bg-background hover:bg-muted text-muted-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {checked ? (
                        <CheckSquare className="size-3.5 text-[#0f5c4d] shrink-0" />
                      ) : (
                        <Square className="size-3.5 shrink-0" />
                      )}
                      <span className="truncate">{cat.name_bn}</span>
                    </span>
                    <span className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded">
                      {cat.articleCount}টি
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter Bar + Interactive Post Checklist */}
        <div className="space-y-3 pt-2 border-t border-border/60">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
            <div className="relative md:col-span-1">
              <Search className="size-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="পোস্ট, লেখক বা ক্যাটাগরি খুঁজুন..."
                className="h-9 pl-8 text-xs"
              />
            </div>

            <div className="flex items-center gap-2">
              <Label className="text-xs text-muted-foreground shrink-0">ক্রম:</Label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as ArticleBookSort)}
                className="h-9 flex-1 rounded-md border border-border bg-background px-2.5 text-xs"
              >
                <option value="newest">সর্বশেষ প্রকাশিত (নতুন → পুরানো)</option>
                <option value="oldest">ধারাবাহিক (পুরানো → নতুন)</option>
                <option value="title-asc">শিরোনামের বর্ণানুক্রমে</option>
                <option value="by-category">ক্যাটাগরি অনুযায়ী গ্রুপ করে</option>
                <option value="by-author">লেখক অনুযায়ী গ্রুপ করে</option>
              </select>
            </div>

            <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-border bg-muted/20 text-xs cursor-pointer">
              <span className="font-medium text-foreground">খসড়া (Draft) পোস্টও দেখান</span>
              <Switch checked={includeDrafts} onCheckedChange={setIncludeDrafts} />
            </label>
          </div>

          {scope === "single-post" ? (
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-muted/40 px-3.5 py-2 border-b border-border flex items-center justify-between text-xs">
                <span className="font-bold text-foreground">
                  ১টি একক পোস্ট নির্বাচন করুন ({singlePostCandidates.length}টির মধ্যে)
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-border/50">
                {singlePostCandidates.map((art) => {
                  const isSelected = singlePostId === art.id || singlePostId === art.slug;
                  const au = getCanonicalAuthorKey(art).nameBn;
                  const cat = getPrimaryCategoryLabel(art, categoriesList, "bn");
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setSinglePostId(art.id)}
                      className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#0f5c4d]/10 text-foreground font-semibold"
                          : "hover:bg-muted/30 text-foreground/90"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="radio"
                          checked={isSelected}
                          readOnly
                          className="accent-[#0f5c4d] shrink-0"
                        />
                        <span className="truncate">{art.title_bn || art.title_en}</span>
                      </span>
                      <span className="text-[11px] text-muted-foreground shrink-0 hidden sm:inline">
                        {au} • {cat}
                      </span>
                    </button>
                  );
                })}
                {singlePostCandidates.length === 0 && (
                  <p className="p-4 text-xs text-center text-muted-foreground">কোনো পোস্ট পাওয়া যায়নি।</p>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-muted/40 px-3.5 py-2 border-b border-border flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-foreground">
                  বইয়ে অন্তর্ভুক্ত পোস্ট তালিকা ({selectedArticles.length} / {scopedArticles.length}টি নির্বাচিত)
                </span>
                {scopedArticles.length > 0 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExcludedPostIds(new Set())}
                      className="text-[11px] text-[#0f5c4d] dark:text-[#e0ceba] font-semibold hover:underline cursor-pointer"
                    >
                      সব টিক দিন
                    </button>
                    <span className="text-muted-foreground">|</span>
                    <button
                      type="button"
                      onClick={() => setExcludedPostIds(new Set(scopedArticles.map((a) => a.id)))}
                      className="text-[11px] text-muted-foreground hover:underline cursor-pointer"
                    >
                      সব আনচেক করুন
                    </button>
                  </div>
                )}
              </div>
              <div className="max-h-56 overflow-y-auto divide-y divide-border/50">
                {scopedArticles.map((art, i) => {
                  const checked = !excludedPostIds.has(art.id);
                  const au = getCanonicalAuthorKey(art).nameBn;
                  const cat = getPrimaryCategoryLabel(art, categoriesList, "bn");
                  return (
                    <label
                      key={art.id}
                      className="px-3.5 py-2 flex items-center justify-between gap-3 text-xs cursor-pointer hover:bg-muted/25"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePostExclusion(art.id)}
                          className="accent-[#0f5c4d] rounded shrink-0"
                        />
                        <span className="font-mono text-[10px] text-muted-foreground w-6 shrink-0">
                          {i + 1}.
                        </span>
                        <span className={`truncate ${checked ? "text-foreground font-medium" : "text-muted-foreground line-through"}`}>
                          {art.title_bn || art.title_en}
                        </span>
                      </span>
                      <span className="text-[11px] text-muted-foreground shrink-0 hidden sm:inline">
                        {au} • {cat}
                      </span>
                    </label>
                  );
                })}
                {scopedArticles.length === 0 && (
                  <p className="p-4 text-xs text-center text-muted-foreground">
                    উপরে লেখক বা ক্যাটাগরি নির্বাচন করুন অথবা সার্চ ফিল্টার পরিবর্তন করুন।
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STEP 2: BOOK & PRINT CUSTOMIZATION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-xl border border-border bg-card p-5 space-y-4 shadow-xs">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border/60 pb-2.5">
            <BookOpen className="size-4 text-primary" />
            <span>২. বইয়ের শিরোনাম, কভার ও ভূমিকা</span>
          </h3>

          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label className="text-xs text-muted-foreground">বইয়ের শিরোনাম</Label>
                {hasCustomTitle && (
                  <button
                    type="button"
                    onClick={() => {
                      setHasCustomTitle(false);
                      setBookTitle(suggestedBookTitle);
                    }}
                    className="text-[11px] text-primary hover:underline cursor-pointer"
                  >
                    স্বয়ংক্রিয় নাম ব্যবহার করুন
                  </button>
                )}
              </div>
              <Input
                value={bookTitle}
                onChange={(e) => {
                  setHasCustomTitle(true);
                  setBookTitle(e.target.value);
                }}
                className="h-9 text-xs font-semibold"
              />
            </div>

            <div>
              <Label className="text-xs text-muted-foreground block mb-1">উপ-শিরোনাম (Subtitle)</Label>
              <Input
                value={bookSubtitle}
                onChange={(e) => setBookSubtitle(e.target.value)}
                className="h-9 text-xs"
              />
            </div>

            <div>
              <Label className="text-xs text-muted-foreground block mb-1">সংকলক / প্রকাশক</Label>
              <Input
                value={compilerName}
                onChange={(e) => setCompilerName(e.target.value)}
                className="h-9 text-xs"
              />
            </div>

            <div>
              <Label className="text-xs text-muted-foreground block mb-1">ভাষা (Language Edition)</Label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as ArticleBookLang)}
                className="h-9 w-full rounded-md border border-border bg-background px-2.5 text-xs"
              >
                <option value="bn">বাংলা সংস্করণ (Bengali Book / PDF)</option>
                <option value="en">ইংরেজি সংস্করণ (English Edition)</option>
                <option value="bilingual">দ্বিভাষিক (বাংলা ও ইংরেজি একসাথে)</option>
              </select>
            </div>

            {includeForeword && (
              <div>
                <Label className="text-xs text-muted-foreground block mb-1">প্রকাশকের কথা / ভূমিকা</Label>
                <textarea
                  value={forewordNote}
                  onChange={(e) => setForewordNote(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-border bg-background p-2.5 text-xs leading-relaxed"
                />
              </div>
            )}
          </div>
        </div>

        {/* Print Size, Typography & Structure Switches */}
        <div className="lg:col-span-6 rounded-xl border border-border bg-card p-5 space-y-4 shadow-xs">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border/60 pb-2.5">
            <SlidersHorizontal className="size-4 text-primary" />
            <span>৩. মুদ্রণ (Print) ও পেজ লেআউট সেটিংস</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <Label className="text-xs text-muted-foreground block mb-1">কাগজের মাপ</Label>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value as ArticleBookPageSize)}
                className="h-9 w-full rounded-md border border-border bg-background px-2 text-xs"
              >
                <option value="A4">A4 (PDF ও অফিস প্রিন্ট)</option>
                <option value="A5">A5 (পকেট / হ্যান্ডি বই)</option>
                <option value="book-55x85">5.5"×8.5" (ছাপা বই / ডিমাই)</option>
              </select>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground block mb-1">প্রিন্ট/রিডার থিম</Label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as ArticleBookTheme)}
                className="h-9 w-full rounded-md border border-border bg-background px-2 text-xs"
              >
                <option value="print-white">খাঁটি সাদা (ছাপানোর উপযোগী)</option>
                <option value="classic-cream">ক্রিম পেপার (ই-রিডিং আরাম)</option>
              </select>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground block mb-1">ফন্টের আকার</Label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value as any)}
                className="h-9 w-full rounded-md border border-border bg-background px-2 text-xs"
              >
                <option value="sm">ছোট (কম্প্যাক্ট বই)</option>
                <option value="base">মাঝারি (আদর্শ)</option>
                <option value="lg">বড় (স্বাচ্ছন্দ্যময়)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>প্রচ্ছদ পৃষ্ঠা (Cover Page)</span>
              <Switch checked={includeCover} onCheckedChange={setIncludeCover} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>সূচিপত্র (Table of Contents)</span>
              <Switch checked={includeToc} onCheckedChange={setIncludeToc} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>প্রকাশকের কথা / ভূমিকা</span>
              <Switch checked={includeForeword} onCheckedChange={setIncludeForeword} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>প্রতি প্রবন্ধ নতুন পৃষ্ঠা থেকে</span>
              <Switch checked={pageBreakPerArticle} onCheckedChange={setPageBreakPerArticle} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>বই বাঁধাই মিরর মার্জিন (Gutter)</span>
              <Switch checked={mirrorMarginsForPrint} onCheckedChange={setMirrorMarginsForPrint} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>ক্যাটাগরি অনুযায়ী অধ্যায় ভাগ</span>
              <Switch checked={groupChaptersByCategory} onCheckedChange={setGroupChaptersByCategory} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>লেখক ও তারিখ মেটাডেটা</span>
              <Switch checked={includeMeta} onCheckedChange={setIncludeMeta} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer">
              <span>৪:৮২ কুরআনিক ঘোষণা বক্স</span>
              <Switch checked={includeDisclaimer} onCheckedChange={setIncludeDisclaimer} />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg border border-border bg-muted/20 cursor-pointer sm:col-span-2">
              <span>বইয়ের শেষে "বিনামূল্যে বিতরণযোগ্য" প্রকাশনা নোটিশ যুক্ত করুন</span>
              <Switch checked={showFreeDistributionNotice} onCheckedChange={setShowFreeDistributionNotice} />
            </label>
          </div>
        </div>
      </div>

      {/* STEP 3: OUTPUT FORMAT CARDS */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Download className="size-4 text-primary" />
            <span>৪. বই ডাউনলোড ও PDF তৈরি করুন</span>
          </h3>
          <span className="text-xs text-muted-foreground">
            নির্বাচিত প্রবন্ধ: <strong className="text-foreground">{selectedArticles.length}টি</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Vector PDF / Print Book */}
          <div className="rounded-xl border border-[#0f5c4d]/35 bg-[#0f5c4d]/5 p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0f5c4d] dark:text-[#e0ceba]">
                <Printer className="size-4" />
                <span>প্রিন্ট-রেডি বই / ভেক্টর PDF</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                বাংলা যুক্তবর্ণ ও আরবি আয়াত একদম নিখুঁত রাখতে ব্রাউজারের ভেক্টর প্রিন্টার / "Save as PDF" দিয়ে{" "}
                <strong>{selectedArticles.length}টি</strong> প্রবন্ধ বই আকারে সংরক্ষণ বা ছাপান।
              </p>
            </div>
            <Button
              type="button"
              onClick={handlePrintPdf}
              disabled={isProcessing || selectedArticles.length === 0}
              className="w-full bg-[#0f5c4d] hover:bg-[#0b473b] text-white text-xs font-bold cursor-pointer"
            >
              <Printer className="size-3.5 mr-1.5" /> PDF ডাউনলোড / বই প্রিন্ট
            </Button>
          </div>

          {/* Standard EPUB 3.0 */}
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/5 p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-400">
                <BookOpen className="size-4" />
                <span>EPUB 3.0 ই-বুক (.epub)</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Kindle, Apple Books, Google Play Books ও মোবাইলে পড়ার এবং ভবিষ্যতে{" "}
                <code>/download</code> পেজে পাঠকদের দেওয়ার জন্য স্ট্যান্ডার্ড <code>.epub</code> বই।
              </p>
            </div>
            <Button
              type="button"
              onClick={handleDownloadEpub}
              disabled={isProcessing || selectedArticles.length === 0}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
            >
              <Download className="size-3.5 mr-1.5" /> EPUB (.epub) ডাউনলোড
            </Button>
          </div>

          {/* Standalone Offline HTML Book */}
          <div className="rounded-xl border border-border bg-muted/25 p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <FileCode className="size-4" />
                <span>অফলাইন ওয়েব বই (.html)</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                সার্চ বার, সূচিপত্র ও ডাইরেক্ট প্রিন্ট বাটনসহ একক <code>.html</code> ফাইল — যেকোনো কম্পিউটার বা মোবাইলে অফলাইনে পড়ার জন্য।
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={handleDownloadHtml}
              disabled={isProcessing || selectedArticles.length === 0}
              className="w-full text-xs font-bold cursor-pointer"
            >
              <Download className="size-3.5 mr-1.5" /> HTML বই (.html) ডাউনলোড
            </Button>
          </div>
        </div>
      </div>

      {/* LIVE BOOK PREVIEW MODAL */}
      {previewOpen && previewHtml && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-xs">
          <div className="w-full max-w-5xl rounded-2xl border border-border bg-card shadow-2xl flex flex-col h-[92vh]">
            <div className="flex items-center justify-between border-b border-border p-3.5 sm:p-4 bg-muted/30">
              <div className="flex items-center gap-2 min-w-0">
                <Eye className="size-4 text-primary shrink-0" />
                <h3 className="font-bold text-xs sm:text-sm text-foreground truncate">
                  লাইভ বই প্রিভিউ — {bookTitle}
                </h3>
                <span className="text-xs text-muted-foreground shrink-0">
                  ({selectedArticles.length}টি প্রবন্ধ)
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  type="button"
                  size="sm"
                  onClick={handlePrintPdf}
                  className="bg-[#0f5c4d] hover:bg-[#0b473b] text-white text-xs cursor-pointer"
                >
                  <Printer className="size-3.5 mr-1.5" /> Save as PDF / প্রিন্ট
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setPreviewOpen(false)}
                  className="text-xs cursor-pointer"
                >
                  <X className="size-3.5 mr-1" /> বন্ধ করুন
                </Button>
              </div>
            </div>
            <div className="flex-1 p-2 overflow-hidden bg-slate-200 dark:bg-slate-900">
              <iframe
                title="Articles Book Preview"
                srcDoc={previewHtml}
                className="w-full h-full rounded-xl border border-border bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

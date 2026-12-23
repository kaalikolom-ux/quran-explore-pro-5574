import React, { useState, useEffect, useMemo, useRef, useDeferredValue } from "react";
import { useNavigate } from "@tanstack/react-router";
import { getSurahSlugParam } from "@/lib/quranSlugs";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  BookOpen,
  Sparkles,
  FileText,
  ArrowRight,
  X,
  Flame,
  HelpCircle,
  Loader2,
  BookA,
} from "lucide-react";

import { usePrefs } from "@/lib/prefs";
import { localNumber } from "@/lib/quran";
import { supabase } from "@/integrations/supabase/client";
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import { matchArticleSearch } from "@/lib/articleSearch";
import { QURAN_THEMATIC_DATABASE, searchQuranTopics } from "@/lib/quranThematicData";
import {
  searchQuranSurahs,
  normalizeQuranQuery,
  ALL_SURAHS_DATABASE,
  SearchMatchedSurah
} from "@/lib/quranSearchEngine";
import {
  formatRootSpaced,
  hasArabicScript,
} from "@/lib/arabicTokenizer";
import {
  buildGreentechSummaryHits,
  fetchSearchDictionary,
  QuranSearchDictionary,
} from "@/lib/quranLexiconSearchEngine";
import {
  ConcordanceTarget,
  QuranConcordanceDialog,
} from "@/components/QuranConcordanceDialog";
import type { TadabburAiResult } from "@/lib/cloudflare-ai";
import {
  Dialog,
  DialogContent
} from "@/components/ui/dialog";

interface GlobalSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialQuery?: string;
}

export function GlobalSearchDialog({
  open,
  onOpenChange,
  initialQuery = "",
}: GlobalSearchDialogProps) {
  const { lang, t } = usePrefs();
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const [activeTab, setActiveTab] = useState<"all" | "ai" | "lexicon" | "articles" | "topics" | "surahs">("all");
  const [concordanceTarget, setConcordanceTarget] = useState<ConcordanceTarget | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const shouldLoadDict = open && (activeTab === "lexicon" || hasArabicScript(query) || query.trim().length >= 2);
  const { data: searchDict, isFetching: isDictLoading } = useQuery<QuranSearchDictionary>({
    queryKey: ["quran-search-dictionary-v1"],
    queryFn: fetchSearchDictionary,
    staleTime: Infinity,
    enabled: shouldLoadDict,
  });

  // Sync initial query when opened
  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open, initialQuery]);

  // Global Ctrl+K / Cmd+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  // Articles search query
  const articlesQuery = useQuery({
    queryKey: ["global-search-articles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("id, title_bn, title_en, slug, excerpt_bn, excerpt_en, cover_image_url, published_at, created_at, tags, category_id, category:categories(name_bn, name_en), author:profiles(id, full_name)")
        .eq("published", true)
        .is("deleted_at", null)
        .order("created_at", { ascending: false });
      const rawDb = data || [];
      const permDeleted = typeof window !== "undefined" ? (JSON.parse(localStorage.getItem("quran_permanently_deleted_articles_v1") || "[]")) : [];
      const trashed = typeof window !== "undefined" ? (JSON.parse(localStorage.getItem("quran_trashed_articles_v1") || "[]")) : [];
      const permSet = new Set((Array.isArray(permDeleted) ? permDeleted : []).map((x: string) => String(x).toLowerCase()));
      const trashSet = new Set((Array.isArray(trashed) ? trashed : []).map((x: string) => String(x).toLowerCase()));

      const staticRemaining = STATIC_ARTICLES_META.filter(
        (sa) => {
          if (permSet.has(sa.id.toLowerCase()) || permSet.has(sa.slug.toLowerCase())) return false;
          if (trashSet.has(sa.id.toLowerCase()) || trashSet.has(sa.slug.toLowerCase())) return false;
          return !rawDb.some((da: any) => da.slug === sa.slug || da.id === sa.id);
        }
      ).map((sa) => ({
        id: sa.id,
        title_bn: sa.title_bn,
        title_en: sa.title_en,
        slug: sa.slug,
        excerpt_bn: sa.excerpt_bn,
        excerpt_en: sa.excerpt_en,
        cover_image_url: sa.cover_image_url,
        published_at: sa.published_at,
        created_at: sa.created_at,
        tags: (sa as any).tags || [],
        category: (sa as any).category || ((sa as any).categories && (sa as any).categories[0]) || null,
        categories: (sa as any).categories || ((sa as any).category ? [(sa as any).category] : []),
        author: (sa as any).author || null,
      }));
      return [...rawDb, ...staticRemaining].sort((a: any, b: any) => {
        const timeA = new Date(a.created_at || a.published_at || 0).getTime();
        const timeB = new Date(b.created_at || b.published_at || 0).getTime();
        return timeB - timeA;
      });
    },
    staleTime: 30 * 1000,
    initialDataUpdatedAt: 0,
    refetchOnMount: true,
  });

  const cleanQ = query.trim().toLowerCase();

  // সুরহ বা আয়াতের কুয়েরি কিনা তাৎক্ষণিক যাচাই (০ms রেসপন্সের জন্য)
  const normalizedInfo = useMemo(() => {
    return normalizeQuranQuery(query);
  }, [query]);

  const isVerseOrSurahQuery = Boolean(
    normalizedInfo.isAyahQuery ||
    normalizedInfo.targetAyah ||
    normalizedInfo.isPartialAyahQuery ||
    normalizedInfo.targetSurah
  );

  // 1. Topic search matches
  const matchedTopics = useMemo(() => {
    if (!cleanQ) return QURAN_THEMATIC_DATABASE.slice(0, 4);
    return searchQuranTopics(query);
  }, [cleanQ, query]);

  // 2. Surah & Ayah reference matches (query থেকে সরাসরি সিনক্রোনাসলি ০ms এ সম্পন্ন)
  const { matchedSurahs, didYouMean, isDirectAyahMatch } = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return {
        matchedSurahs: ALL_SURAHS_DATABASE.slice(0, 6) as SearchMatchedSurah[],
        didYouMean: undefined,
        isDirectAyahMatch: false,
      };
    }
    const searchRes = searchQuranSurahs(trimmed);
    return {
      matchedSurahs: searchRes.matches,
      didYouMean: searchRes.didYouMean,
      isDirectAyahMatch: Boolean(searchRes.isDirectAyahMatch),
    };
  }, [query]);

  // 3. Articles & Posts matches (Never suppressed by surah queries; robust multi-token & quote-insensitive matching)
  const matchedArticles = useMemo(() => {
    const list = articlesQuery.data || [];
    if (!cleanQ) return list.slice(0, 3);
    return list.filter((a: any) => matchArticleSearch(a, query));
  }, [cleanQ, query, articlesQuery.data]);

  // 4. AI Tadabbur & Semantic Search query
  const aiSearchQuery = useQuery({
    queryKey: ["global-ai-search", deferredQuery.trim(), lang],
    queryFn: async () => {
      const q = deferredQuery.trim();
      if (!q) return null;
      const res = await fetch(`/api/public/ai-search?q=${encodeURIComponent(q)}&lang=${lang}`);
      if (!res.ok) throw new Error("AI search failed");
      return (await res.json()) as TadabburAiResult;
    },
    // CRITICAL: শুধুমাত্র ইউজার স্পষ্টভাবে "তাদাব্বুর এআই" ট্যাবে গেলে তবেই এটি চলবে। সাধারণ সার্চে কোনো ব্যাকএন্ড এআই রিকোয়েস্ট যাবে না (০ms রেজাল্ট)।
    enabled: !!deferredQuery.trim() && activeTab === "ai",
    staleTime: 5 * 60 * 1000,
  });

  const renderFormattedInsight = (text: string) => {
    return text.split("\n\n").map((para, i) => {
      return (
        <p key={i} className="text-sm leading-relaxed text-foreground/90 whitespace-pre-line">
          {para.split(/(\*\*.*?\*\*)/g).map((part, j) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong key={j} className="font-bold text-foreground">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  const aiPromptSuggestions = lang === "en"
    ? [
        { label: "Creation & Expansion of the Universe", q: "মহাবিশ্ব সৃষ্টি ও রূপান্তর" },
        { label: "Mystery & Science of Iron Descent", q: "লোহা অবতীর্ণের রহস্য" },
        { label: "Deep Sea Darkness & Internal Waves", q: "সমুদ্রের অন্ধকার ও তরঙ্গ" },
        { label: "Patience & Spiritual Peace", q: "ধৈর্য ও মানসিক প্রশান্তি" },
        { label: "Human Creation & Embryology Stages", q: "মানব সৃষ্টি ও ভ্রূণতত্ত্ব" },
        { label: "Cosmic Balance of Heavens & Earth", q: "আকাশ ও পৃথিবীর ভারসাম্য" },
      ]
    : [
        { label: "মহাবিশ্ব সৃষ্টি ও রূপান্তর", q: "মহাবিশ্ব সৃষ্টি ও রূপান্তর" },
        { label: "লোহা অবতীর্ণের রহস্য ও বিজ্ঞান", q: "লোহা অবতীর্ণের রহস্য" },
        { label: "সমুদ্রের অন্ধকার ও অভ্যন্তরীণ তরঙ্গ", q: "সমুদ্রের অন্ধকার ও তরঙ্গ" },
        { label: "ধৈর্য ও আত্মিক প্রশান্তি", q: "ধৈর্য ও মানসিক প্রশান্তি" },
        { label: "মানব সৃষ্টি ও ভ্রূণতত্ত্বের ধাপ", q: "মানব সৃষ্টি ও ভ্রূণতত্ত্ব" },
        { label: "আকাশ ও পৃথিবীর নিখুঁত ভারসাম্য", q: "আকাশ ও পৃথিবীর ভারসাম্য" },
      ];

  // 3.5. Greentech Root / Lemma / Exact Word concordance matches
  const lexiconHits = useMemo(() => {
    if (!searchDict || !cleanQ) return { lemmas: [], words: [], roots: [] };
    return buildGreentechSummaryHits(query, searchDict, 6);
  }, [searchDict, cleanQ, query]);

  const totalLexiconHits =
    lexiconHits.roots.length + lexiconHits.lemmas.length + lexiconHits.words.length;

  const totalResults =
    (cleanQ ? matchedArticles.length : 0) +
    (cleanQ ? matchedTopics.length : 0) +
    (cleanQ ? matchedSurahs.length : 0) +
    (cleanQ ? totalLexiconHits : 0);

  const renderLexiconSection = () => {
    if (activeTab !== "all" && activeTab !== "lexicon") return null;
    if (activeTab === "all" && !hasArabicScript(query) && totalLexiconHits === 0) return null;
    if (activeTab === "lexicon" && !cleanQ && !searchDict) {
      return (
        <div className="py-10 text-center text-xs text-muted-foreground flex flex-col items-center gap-2">
          <Loader2 className="size-5 animate-spin text-primary" />
          <span>{lang === "en" ? "Loading Quranic roots & lexicon..." : "কুরআনিক রূট ও মূল শব্দভাণ্ডার লোড হচ্ছে..."}</span>
        </div>
      );
    }
    if (activeTab === "all" && totalLexiconHits === 0) return null;

    const lemmaList = activeTab === "lexicon" && !cleanQ && searchDict
      ? searchDict.lemmas.slice(0, 6)
      : lexiconHits.lemmas;
    const wordList = activeTab === "lexicon" && !cleanQ && searchDict
      ? searchDict.words.slice(0, 6)
      : lexiconHits.words;
    const rootList = lexiconHits.roots;

    if (rootList.length === 0 && lemmaList.length === 0 && wordList.length === 0) {
      if (activeTab === "lexicon") {
        return (
          <div className="py-10 text-center space-y-2 text-xs text-muted-foreground">
            {isDictLoading ? (
              <>
                <Loader2 className="size-5 animate-spin text-primary mx-auto" />
                <span>{lang === "en" ? "Searching Quranic lexicon..." : "কুরআনিক শব্দভাণ্ডার অনুসন্ধান করা হচ্ছে..."}</span>
              </>
            ) : (
              <p>
                {lang === "en"
                  ? `No root or Arabic word found for "${query}".`
                  : `"${query}" এর জন্য কোনো রূট বা আরবি শব্দ পাওয়া যায়নি।`}
              </p>
            )}
          </div>
        );
      }
      return null;
    }

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
            <BookA className="size-3.5 text-primary" />{" "}
            {lang === "en" ? "Quranic Roots & Exact Words (No Tafsir)" : "কুরআনিক রূট, মূল শব্দ ও হুবহু শব্দ"}
          </p>
          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              navigate({
                to: "/lexicon",
                search: {
                  q: query.trim() || undefined,
                  mode: hasArabicScript(query) ? "lemma" : "root",
                  letter: undefined,
                },
              });
            }}
            className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
          >
            {lang === "en" ? "Open Full Lexicon →" : "পূর্ণাঙ্গ শব্দকোষে যান →"}
          </button>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {rootList.map((r) => (
            <button
              key={`r-${r.id}`}
              type="button"
              onClick={() =>
                setConcordanceTarget({
                  mode: "root",
                  arabicText: r.rootFormatted,
                  root: r.rootNorm,
                  lemma: r.lemma,
                  meaningBn: r.meaningBn,
                  meaningEn: r.meaningEn,
                })
              }
              className="flex items-center justify-between p-3 rounded-xl border border-[#b88e58]/40 bg-[#b88e58]/5 hover:bg-[#b88e58]/15 text-left transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase text-[#8a6212] dark:text-[#ecd599] block">
                  {lang === "en" ? "Root Concordance" : "রূট (Root Concordance)"}
                </span>
                <span className="arabic text-xl font-bold text-foreground">
                  {formatRootSpaced(r.rootNorm)}
                </span>
                {r.meaningBn && (
                  <span className="block text-[11px] text-muted-foreground truncate mt-0.5">
                    {r.meaningBn}
                  </span>
                )}
              </div>
              <ArrowRight className="size-4 text-primary shrink-0 ml-2" />
            </button>
          ))}

          {lemmaList.map((l) => (
            <button
              key={`l-${l.id}`}
              type="button"
              onClick={() =>
                setConcordanceTarget({
                  mode: "lemma",
                  arabicText: l.lemma,
                  lemma: l.lemma,
                  root: l.rootNorm || undefined,
                  grammar: l.grammar,
                  transliteration: l.transliteration,
                  meaningBn: l.meaningBn,
                  meaningEn: l.meaningEn,
                })
              }
              className="flex items-center justify-between p-3 rounded-xl border border-border/75 bg-card hover:border-primary/50 hover:bg-primary/5 text-left transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                    {lang === "en" ? "Lemma" : "মূল শব্দ"}
                  </span>
                  {l.rootFormatted && (
                    <span className="text-[10px] text-muted-foreground arabic">
                      ({l.rootFormatted})
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="arabic text-lg font-bold text-foreground">{l.lemma}</span>
                  {l.transliteration && (
                    <span className="text-[11px] italic font-mono text-muted-foreground">
                      [{l.transliteration}]
                    </span>
                  )}
                </div>
                {l.meaningBn && (
                  <span className="block text-[11px] text-muted-foreground truncate">
                    {l.meaningBn} · {localNumber(l.ayahsCount, lang)} {lang === "en" ? "ayahs" : "আয়াত"} ({localNumber(l.count, lang)} {lang === "en" ? "times" : "বার"})
                  </span>
                )}
              </div>
              <ArrowRight className="size-4 text-primary shrink-0 ml-2" />
            </button>
          ))}

          {wordList.slice(0, 4).map((w) => (
            <button
              key={`w-${w.id}`}
              type="button"
              onClick={() =>
                setConcordanceTarget({
                  mode: "exact",
                  arabicText: w.word,
                  root: w.rootNorm || undefined,
                  grammar: w.grammar,
                  transliteration: w.transliteration,
                  meaningBn: w.meaningBn,
                  meaningEn: w.meaningEn,
                })
              }
              className="flex items-center justify-between p-3 rounded-xl border border-border/75 bg-card hover:border-emerald-500/40 hover:bg-emerald-500/5 text-left transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    {lang === "en" ? "Exact Word" : "হুবহু শব্দ"}
                  </span>
                  {w.rootFormatted && (
                    <span className="text-[10px] text-muted-foreground arabic">
                      ({w.rootFormatted})
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="arabic text-lg font-bold text-foreground">{w.word}</span>
                  {w.transliteration && (
                    <span className="text-[11px] italic font-mono text-muted-foreground">
                      [{w.transliteration}]
                    </span>
                  )}
                </div>
                <span className="block text-[11px] text-muted-foreground truncate">
                  {w.meaningBn ? `${w.meaningBn} · ` : ""}
                  {localNumber(w.ayahsCount, lang)} {lang === "en" ? "ayahs" : "আয়াত"} ({localNumber(w.count, lang)} {lang === "en" ? "times" : "বার"})
                </span>
              </div>
              <ArrowRight className="size-4 text-primary shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const handleSelectSurah = (surahId: number, targetAyah?: number) => {
    onOpenChange(false);
    const sParam = getSurahSlugParam(surahId);
    if (targetAyah) {
      navigate({
        to: "/surah/$id/$ayah",
        params: { id: sParam, ayah: String(targetAyah) },
      });
    } else {
      navigate({
        to: "/surah/$id",
        params: { id: sParam },
      });
    }
  };

  const handleSelectArticle = (slug: string) => {
    onOpenChange(false);
    navigate({
      to: "/articles/$slug",
      params: { slug },
    });
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      // সুরহ বা নির্দিষ্ট আয়াতে তাত্ক্ষণিক গমন
      if (matchedSurahs.length > 0 && query.trim()) {
        handleSelectSurah(matchedSurahs[0].id, matchedSurahs[0].targetAyah);
        return;
      }
      if (matchedArticles.length > 0 && query.trim()) {
        handleSelectArticle(matchedArticles[0].slug);
        return;
      }
    }
  };

  const popularSuggestions = [
    { label: "পিতা-মাতার অধিকার", q: "পিতা মাতা" },
    { label: "মহাবিশ্ব সৃষ্টি ও বিজ্ঞান", q: "মহাবিশ্ব" },
    { label: "ভ্রূণতত্ত্ব ও মানব সৃষ্টি", q: "ভ্রূণ" },
    { label: "ব্যবসা ও সুদের বিধান", q: "সুদ" },
    { label: "ধৈর্য ও কষ্টের পর স্বস্তি", q: "ধৈর্য" },
    { label: "রোজা ও রমজান", q: "রোজা" },
    { label: "হযরত মূসা (আঃ)", q: "মুসা" },
  ];

  const renderSurahsSection = () => {
    if ((activeTab !== "all" && activeTab !== "surahs") || matchedSurahs.length === 0) return null;
    return (
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <BookOpen className="size-3.5 text-primary" /> {lang === "en" ? "Surahs & Verses" : "সুরা ও আয়াত"} ({matchedSurahs.length})
        </p>

        <div className="grid gap-2 sm:grid-cols-3">
          {matchedSurahs.map((s: SearchMatchedSurah) => (
            <button
              key={s.id}
              onClick={() => handleSelectSurah(s.id, s.targetAyah)}
              className="flex items-center justify-between p-3 rounded-xl border border-border/70 bg-card hover:bg-muted/50 hover:border-primary/40 transition-all text-left group cursor-pointer"
            >
              <div className="min-w-0 flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-lg bg-accent text-xs font-bold text-accent-foreground shrink-0">
                  {localNumber(s.id, lang)}
                </span>
                <div className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {lang === "bn" ? s.name_bn : s.name_en}
                    {s.targetAyah && (
                      <span className="ml-1 text-xs font-bold text-primary">
                        ({localNumber(s.targetAyah, lang)} নং আয়াত)
                      </span>
                    )}
                  </span>
                  <span className="block text-[11px] text-muted-foreground truncate">
                    {lang === "bn" ? s.meaning_bn : s.meaning_en} · {localNumber(s.total_verses, lang)} আয়াত
                  </span>
                </div>
              </div>
              <span className="arabic text-sm text-primary/80 shrink-0 ml-2">
                {s.name_arabic}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderArticlesSection = () => {
    if ((activeTab !== "all" && activeTab !== "articles") || matchedArticles.length === 0) return null;
    return (
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
          <FileText className="size-3.5 text-primary" /> {lang === "en" ? "Articles & Posts" : "আর্টিক্যাল ও পোস্ট"} ({matchedArticles.length})
        </p>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {matchedArticles.map((a: any) => {
            const title = lang === "en" && a.title_en ? a.title_en : a.title_bn;
            const excerpt = lang === "en" && a.excerpt_en ? a.excerpt_en : a.excerpt_bn;

            return (
              <div
                key={a.id}
                onClick={() => handleSelectArticle(a.slug)}
                className="group flex gap-3 p-3 rounded-xl border border-border/70 bg-card hover:bg-primary/5 hover:border-primary/50 transition-all cursor-pointer"
              >
                {a.cover_image_url && (
                  <img
                    src={a.cover_image_url}
                    alt={title}
                    className="size-16 rounded-lg object-cover shrink-0 border border-border/40"
                  />
                )}
                <div className="min-w-0 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                      {a.category?.name_bn || "আর্টিকেল"}
                    </span>
                    <h4 className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 mt-1">
                      {title}
                    </h4>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">
                      {excerpt || "বিস্তারিত পড়তে ক্লিক করুন..."}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderTopicsSection = () => {
    if ((activeTab !== "all" && activeTab !== "topics") || matchedTopics.length === 0) return null;
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-amber-400" /> বিষয়ভিত্তিক ভাবার্থ ও বিজ্ঞান ({matchedTopics.length})
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {matchedTopics.map((topic) => (
            <div
              key={topic.id}
              className="group flex flex-col justify-between rounded-xl border border-border/70 bg-card p-3.5 transition-all hover:border-primary/50 hover:bg-primary/5 hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-semibold text-primary/90 bg-primary/10 px-2 py-0.5 rounded-md">
                    {lang === "en" ? topic.category_en : topic.category_bn}
                  </span>
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {topic.references.length}টি রেফারেন্স
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {lang === "en" ? topic.title_en : topic.title_bn}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                  {lang === "en" ? topic.description_en : topic.description_bn}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-border/40 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {topic.references.slice(0, 2).map((ref, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectSurah(ref.surah, ref.ayahs[0])}
                      className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground hover:bg-primary hover:text-white transition-all cursor-pointer"
                    >
                      <span>সুরা {ref.surah_name_bn} ({ref.ayah_range})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
    <Dialog open={open && !concordanceTarget} onOpenChange={onOpenChange}>
      <DialogContent 
        hideCloseButton={true}
        className="w-[calc(100vw-1.25rem)] sm:w-full max-w-3xl p-0 gap-0 border border-border/80 bg-card shadow-2xl overflow-hidden rounded-2xl max-h-[85vh] sm:max-h-[88vh] flex flex-col"
      >
        
        {/* সার্চ হেডার ইনপুট বার */}
        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3.5 border-b border-border/70 bg-muted/20 shrink-0">
          <Search className="size-4.5 sm:size-5 text-primary shrink-0 animate-pulse" />
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            aria-label={
              lang === "bn"
                ? "কুরআন, সুরা, আয়াত বা বিষয় খুঁজুন"
                : "Search Quran, Surahs, Ayahs or Topics"
            }
            placeholder={
              lang === "bn"
                ? "কুরআন, সুরা, আয়াত বা বিষয় খুঁজুন..."
                : "Search Quran, Surahs, Ayahs or Topics..."
            }
            className="min-w-0 flex-1 bg-transparent text-sm sm:text-base md:text-lg text-foreground placeholder:text-muted-foreground outline-none border-none font-medium pr-1"
          />

          {/* ইনপুট ক্লিয়ার বাটন (যদি টেক্সট থাকে) */}
          {query && (
            <button
              type="button"
              aria-label={lang === "bn" ? "অনুসন্ধান মুছুন" : "Clear search"}
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              title={lang === "bn" ? "মুছুন" : "Clear"}
              className="size-7 sm:size-7.5 rounded-full bg-muted/80 hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center shrink-0 cursor-pointer transition-colors active:scale-95"
            >
              <X className="size-3.5 sm:size-4" />
            </button>
          )}

          {/* ডেস্কটপে ESC কি-বোর্ড শর্টকাট ইন্ডিকেটর */}
          <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-border bg-muted/60 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-muted-foreground shrink-0 select-none">
            ESC
          </kbd>

          {/* নিবেদিত ডায়ালগ ক্লোজ বাটন — মোবাইলে ১০০% দৃশ্যমান ও সহজে ট্যাপযোগ্য */}
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            title={lang === "bn" ? "বন্ধ করুন" : "Close"}
            aria-label={lang === "bn" ? "সার্চ ডায়ালগ বন্ধ করুন" : "Close search dialog"}
            className="size-8 sm:size-8.5 rounded-xl border border-border/80 bg-muted/70 hover:bg-muted text-foreground hover:text-primary flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-95 shadow-2xs hover:border-primary/40"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {/* ফিল্টার ট্যাব বার (ডায়ালগে সব ট্যাব ক্লিপ ছাড়াই দৃশ্যমান রাখতে flex-wrap) */}
        <div className="flex flex-wrap items-center gap-1 px-4 py-2 border-b border-border/50 bg-background/50">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              activeTab === "all"
                ? "bg-primary text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            সব ফলাফল {cleanQ && `(${totalResults})`}
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              activeTab === "ai"
                ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-xs font-bold"
                : "text-amber-600 dark:text-amber-400 hover:bg-amber-500/10"
            }`}
          >
            <Sparkles className="size-3 animate-pulse text-amber-400" /> তাদাব্বুর এআই
          </button>
          <button
            onClick={() => setActiveTab("articles")}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              activeTab === "articles"
                ? "bg-primary text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            <FileText className="size-3" /> আর্টিক্যাল ও পোস্ট ({matchedArticles.length})
          </button>
          <button
            onClick={() => setActiveTab("topics")}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              activeTab === "topics"
                ? "bg-primary text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            <Sparkles className="size-3 text-amber-400" /> {lang === "en" ? "Topics" : "বিষয়ভিত্তিক অন্বেষা"} ({matchedTopics.length})
          </button>
          <button
            onClick={() => setActiveTab("surahs")}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              activeTab === "surahs"
                ? "bg-primary text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            <BookOpen className="size-3" /> {lang === "en" ? "Surahs & Ayahs" : "সুরা ও আয়াত"} ({matchedSurahs.length})
          </button>
          <button
            onClick={() => setActiveTab("lexicon")}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              activeTab === "lexicon"
                ? "bg-[#b88e58] text-[#0b0f13] shadow-xs font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            <BookA className="size-3" /> {lang === "en" ? "Roots & Words" : "রূট ও শব্দ"} {cleanQ && totalLexiconHits > 0 ? `(${totalLexiconHits})` : ""}
          </button>
        </div>

        {/* সার্চ রেজাল্ট বডি */}
        <div className="max-h-[62vh] overflow-y-auto p-4 space-y-6">
          
          {/* যদি স্পেলিং ভুল থাকে তবে Did you mean সাজেশন ব্যানার */}
          {didYouMean && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-foreground">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-amber-500 shrink-0" />
                <span className="text-muted-foreground">
                  {lang === "en" ? "Did you mean?" : "আপনি কি এটি খুঁজছেন?"}
                </span>
                <button
                  onClick={() => setQuery(didYouMean)}
                  className="font-bold text-primary hover:underline cursor-pointer"
                >
                  "{didYouMean}"
                </button>
              </div>
              <button
                onClick={() => setQuery(didYouMean)}
                className="text-[11px] font-semibold bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded cursor-pointer transition-colors"
              >
                {lang === "en" ? "Apply" : "প্রয়োগ করুন"}
              </button>
            </div>
          )}

          {/* ০ মিলিসেকেন্ডে সরাসরি আয়াত ফলাফল কার্ড */}
          {cleanQ && matchedSurahs.length > 0 && matchedSurahs[0].targetAyah && (
            <div className="p-4 rounded-2xl border-2 border-[#b88e58]/80 bg-gradient-to-r from-[#b88e58]/20 via-amber-500/10 to-primary/10 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-[#b88e58] text-[#0b0f13] font-bold text-base shadow-sm shrink-0">
                    {localNumber(matchedSurahs[0].id, lang)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-[#b88e58] uppercase tracking-wider">
                        {lang === "bn" ? "তাৎক্ষণিক আয়াত ফলাফল" : "Direct Verse Jump"}
                      </span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full">
                        {lang === "en" ? "0ms instant" : "০ms instant"}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {lang === "bn" ? matchedSurahs[0].name_bn : matchedSurahs[0].name_en} —{" "}
                      <span className="text-[#b88e58] font-serif">
                        {lang === "en"
                          ? `Ayah ${matchedSurahs[0].targetAyah}`
                          : `${localNumber(matchedSurahs[0].targetAyah, lang)} নং আয়াত`}
                      </span>
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {lang === "bn" ? matchedSurahs[0].meaning_bn : matchedSurahs[0].meaning_en} · মোট {localNumber(matchedSurahs[0].total_verses, lang)} আয়াত
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectSurah(matchedSurahs[0].id, matchedSurahs[0].targetAyah)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#b88e58] hover:bg-[#c99f66] text-[#0b0f13] font-bold text-sm shadow-md transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <span>{lang === "bn" ? "আয়াতে যান" : "Go to Verse"}</span>
                  <ArrowRight className="size-4" />
                  <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 text-[10px] font-mono rounded bg-black/15 text-[#0b0f13]">
                    Enter ↵
                  </kbd>
                </button>
              </div>
            </div>
          )}

          {/* যদি কিছু না লেখা থাকে এবং activeTab !== 'ai': পপুলার সাজেশন চিপস */}
          {!cleanQ && activeTab !== "ai" && (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Flame className="size-3.5 text-amber-500" /> জনপ্রিয় অনুসন্ধানের বিষয়সমূহ
              </p>
              <div className="flex flex-wrap gap-1.5">
                {popularSuggestions.map((item) => (
                  <button
                    key={item.q}
                    onClick={() => setQuery(item.q)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-all cursor-pointer"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* AI ভাবনা অপশন (যদি ইউজার এই বিষয়ে এআই বিশ্লেষণ দেখতে চান) */}
          {activeTab === "all" && cleanQ && !isVerseOrSurahQuery && (
            <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-500/5 flex items-center justify-between gap-2 shadow-xs">
              <div className="flex items-center gap-2 text-xs">
                <Sparkles className="size-4 text-amber-500 shrink-0" />
                <span className="text-foreground/80">
                  "{query.trim()}" বিষয়ে তাদাব্বুর ও গভীর এআই ভাবনা দেখতে চান?
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("ai")}
                className="shrink-0 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>এআই বিশ্লেষণ</span>
                <ArrowRight className="size-3" />
              </button>
            </div>
          )}

          {/* তাদাব্বুর এআই পূর্ণাঙ্গ সেকশন (যখন activeTab === "ai") */}
          {activeTab === "ai" && (
            <div className="space-y-4">
              {!cleanQ ? (
                <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-card to-primary/5 p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0 text-amber-500">
                      <Sparkles className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        কুরআন অন্বেষা তাদাব্বুর এআই সহকারী
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        কুরআনের যেকোনো বিষয়, শব্দমূল বা মহাজাগতিক নিদর্শন সম্পর্কে চিন্তাভাবনা ও তাদাব্বুর করতে পারেন। Cloudflare Workers AI ও গভীর শব্দতাত্ত্বিক গবেষণার সমন্বয়ে এটি আয়াত ও নিবন্ধ নির্দেশ করে।
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                      <Flame className="size-3.5 text-amber-500" /> যেকোনো বিষয়ে ক্লিক করে শুরু করুন:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {aiPromptSuggestions.map((item) => (
                        <button
                          key={item.q}
                          onClick={() => setQuery(item.q)}
                          className="flex items-center justify-between p-2.5 rounded-xl border border-border/70 bg-card hover:bg-amber-500/10 hover:border-amber-500/40 text-left transition-all group cursor-pointer"
                        >
                          <span className="text-xs font-medium text-foreground group-hover:text-primary">
                            {item.label}
                          </span>
                          <ArrowRight className="size-3 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {aiSearchQuery.isFetching ? (
                    <div className="py-12 flex flex-col items-center justify-center space-y-3">
                      <Loader2 className="size-8 animate-spin text-amber-500" />
                      <p className="text-sm font-semibold text-foreground">
                        Workers AI বিশ্লেষণ প্রস্তুত হচ্ছে...
                      </p>
                      <p className="text-xs text-muted-foreground">
                        কুরআনের আয়াত ও বিষয়ভিত্তিক তথ্য সমন্বয় করা হচ্ছে
                      </p>
                    </div>
                  ) : aiSearchQuery.data ? (
                    <div className="space-y-4">
                      {/* AI উত্তর কার্ড */}
                      <div className="rounded-2xl border border-amber-500/30 bg-card p-4 sm:p-5 space-y-3 shadow-xs">
                        <div className="flex items-center justify-between pb-3 border-b border-border/50">
                          <div className="flex items-center gap-2">
                            <Sparkles className="size-4 text-amber-500" />
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                              তাদাব্বুর এআই অন্তর্দৃষ্টি
                            </span>
                          </div>
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                            {aiSearchQuery.data.source === "cloudflare-workers-ai" ? "Cloudflare Workers AI (Llama 3.1)" : "বুদ্ধিমান সিন্থেসাইজার"}
                          </span>
                        </div>

                        <div className="space-y-2">
                          {renderFormattedInsight(aiSearchQuery.data.insight_bn)}
                        </div>
                      </div>

                      {/* প্রাসঙ্গিক আয়াতসমূহ */}
                      {aiSearchQuery.data.matchedVerses && aiSearchQuery.data.matchedVerses.length > 0 && (
                        <div className="space-y-2.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                            <BookOpen className="size-3.5 text-primary" /> নির্দেশক কুরআনিক আয়াতসমূহ
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {aiSearchQuery.data.matchedVerses.map((v, i) => (
                              <button
                                key={i}
                                onClick={() => handleSelectSurah(v.surahNumber, typeof v.verseNumber === "number" ? v.verseNumber : undefined)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary hover:text-white transition-all text-xs font-medium text-primary cursor-pointer group"
                              >
                                <BookOpen className="size-3" />
                                <span>{v.refText}</span>
                                <ArrowRight className="size-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* সম্পর্কিত গবেষণা নিবন্ধ */}
                      {aiSearchQuery.data.matchedArticles && aiSearchQuery.data.matchedArticles.length > 0 && (
                        <div className="space-y-2.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                            <FileText className="size-3.5 text-primary" /> সম্পর্কিত প্ল্যাটফর্ম গবেষণা নিবন্ধ
                          </p>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {aiSearchQuery.data.matchedArticles.map((art) => (
                              <div
                                key={art.id}
                                onClick={() => handleSelectArticle(art.slug)}
                                className="p-3 rounded-xl border border-border/70 bg-card hover:bg-primary/5 hover:border-primary/40 transition-all cursor-pointer group"
                              >
                                <h4 className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                                  {art.title_bn}
                                </h4>
                                <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1">
                                  {art.excerpt_bn}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* প্রস্তাবিত বিষয়সমূহ */}
                      {aiSearchQuery.data.suggestedTopics && aiSearchQuery.data.suggestedTopics.length > 0 && (
                        <div className="space-y-2 pt-2">
                          <p className="text-xs font-semibold text-muted-foreground">
                            সম্পর্কিত বিষয়বস্তু:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {aiSearchQuery.data.suggestedTopics.map((top, idx) => (
                              <button
                                key={idx}
                                onClick={() => setQuery(top)}
                                className="text-xs px-2.5 py-1 rounded-lg border border-border/80 bg-muted/40 hover:bg-muted text-foreground transition-all cursor-pointer"
                              >
                                #{top}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          )}

          {/* ফলাফল সেকশনসমূহ - সুরহ/আয়াত সার্চে সবার আগে সুরা ও আয়াত দৃশ্যমান */}
          {activeTab !== "ai" && (
            <>
              {hasArabicScript(query) || activeTab === "lexicon" ? (
                <>
                  {renderLexiconSection()}
                  {renderSurahsSection()}
                  {renderArticlesSection()}
                  {renderTopicsSection()}
                </>
              ) : isVerseOrSurahQuery ? (
                <>
                  {renderSurahsSection()}
                  {renderLexiconSection()}
                  {renderArticlesSection()}
                  {renderTopicsSection()}
                </>
              ) : (
                <>
                  {renderLexiconSection()}
                  {renderArticlesSection()}
                  {renderTopicsSection()}
                  {renderSurahsSection()}
                </>
              )}
            </>
          )}

          {/* ফলাফল পাওয়া না গেলে */}
          {cleanQ && activeTab !== "ai" && activeTab !== "lexicon" && matchedTopics.length === 0 && matchedSurahs.length === 0 && matchedArticles.length === 0 && totalLexiconHits === 0 && (
            <div className="py-12 text-center space-y-3">
              <HelpCircle className="size-10 text-muted-foreground mx-auto opacity-50" />
              <p className="text-sm font-semibold text-foreground">
                "{query}" এর জন্য কোনো ফলাফল পাওয়া যায়নি
              </p>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                অন্য কোনো প্রতিশব্দ দিয়ে চেষ্টা করুন বা সরাসরি সুরার নাম (যেমন: বাকারা), নম্বর (যেমন: ২/২৫৫, ২ঃ২৫৫, বাকারা ২৫৫, 2:183) অথবা সাধারণ বিষয় (যেমন: বিজ্ঞান, পিতা-মাতা, সুদ) লিখে সার্চ করুন। অথবা <button onClick={() => setActiveTab("ai")} className="text-primary font-bold hover:underline cursor-pointer">তাদাব্বুর এআই</button> দিয়ে খুঁজুন।
              </p>
            </div>
          )}

        </div>

        {/* ফুটার টিপস */}
        <div className="px-4 py-2.5 border-t border-border/50 bg-muted/30 flex items-center justify-between text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3 flex-wrap">
            <span>💡 <strong>টিপ:</strong> আয়াতে যেতে <code className="bg-muted px-1 rounded">২:২৫৫</code> এবং রূট/শব্দ খুঁজতে <code className="bg-muted px-1 rounded">كتب</code> বা <code className="bg-muted px-1 rounded">الحمد</code> লিখুন</span>
          </div>
          <span className="hidden sm:inline shrink-0">Quran Explorer Search</span>
        </div>
      </DialogContent>
    </Dialog>

      {/* Direct Concordance Preview from Global Search (Zero Tafsir) */}
      <QuranConcordanceDialog
        target={concordanceTarget}
        onClose={() => setConcordanceTarget(null)}
        onNavigateAyah={() => {
          setConcordanceTarget(null);
          onOpenChange(false);
        }}
      />
    </>
  );
}

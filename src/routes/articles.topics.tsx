// src/routes/articles.topics.tsx
// Dedicated Thematic / Topic-wise Articles Explorer Page

import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { 
  Sparkles, 
  BookOpen, 
  Atom, 
  Flame, 
  Users, 
  ShieldCheck, 
  Compass, 
  Clock, 
  HelpCircle,
  FileText,
  Search,
  ArrowRight,
  Filter,
  CheckCircle2,
  Layers,
  ChevronRight,
  BookA
} from "lucide-react";

import { usePrefs } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ARTICLE_TOPICS,
  isArticleInTopic,
  getTopicsWithCounts 
} from "@/lib/articleTopics";
import { 
  STATIC_ARTICLES_META 
} from "@/lib/staticArticlesMeta";
import { getSyncCachedArticles } from "@/lib/dualSupportSync";
import { getPermanentlyDeletedKeys, getTrashedArticleKeys } from "@/lib/articleDeletion";
import { hasBengaliCharacters } from "@/lib/articleTranslation";
import { ArticleCardCover } from "@/components/ArticleCardCover";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { formatNumberBn } from "@/lib/visitorTracker";

export const Route = createFileRoute("/articles/topics")({
  validateSearch: (search: Record<string, unknown>) => ({
    t: typeof search.t === "string" ? search.t : undefined,
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "বিষয়ভিত্তিক কুরআন গবেষণা ও প্রবন্ধমালা | কুরআন অন্বেষা — Quran Explorer" },
      {
        name: "description",
        content: "পবিত্র কুরআনের মূল বিষয়ভিত্তিক গবেষণা, তাওহীদ, শব্দতত্ত্ব, কসমিক ওএস ও বিজ্ঞান, সালাত, সমাজনীতি ও জীবনদর্শনের সুবিন্যস্ত প্রবন্ধমালা।",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://wooniche.com/articles/topics" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "বিষয়ভিত্তিক কুরআন গবেষণা ও প্রবন্ধমালা | কুরআন অন্বেষা" },
      {
        property: "og:description",
        content: "পবিত্র কুরআনের মূল বিষয়ভিত্তিক গবেষণা, তাওহীদ, শব্দতত্ত্ব, কসমিক ওএস ও বিজ্ঞান, সালাত, সমাজনীতি ও জীবনদর্শনের সুবিন্যস্ত প্রবন্ধমালা।",
      },
      { property: "og:image", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:secure_url", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "বিষয়ভিত্তিক কুরআন গবেষণা ও প্রবন্ধমালা | কুরআন অন্বেষা" },
      { name: "twitter:description", content: "পবিত্র কুরআনের মূল বিষয়ভিত্তিক গবেষণা ও প্রবন্ধমালা।" },
      { name: "twitter:image", content: "https://wooniche.com/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://wooniche.com/articles/topics" },
    ],
  }),
  component: ArticlesTopicsPage,
});

function getCleanExcerpt(excerpt?: string | null, body?: string | null, maxLength = 110): string {
  if (excerpt && excerpt.trim().length > 0) return excerpt.trim();
  if (!body) return "বিস্তারিত প্রবন্ধটি পড়তে ক্লিক করুন...";
  const clean = body.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
  return clean.length > maxLength ? `${clean.slice(0, maxLength)}...` : clean;
}

const TOPIC_ICONS: Record<string, any> = {
  Sparkles,
  BookOpen,
  Atom,
  Flame,
  Users,
  ShieldCheck,
  Compass,
  Clock,
  HelpCircle,
};

function ArticlesTopicsPage() {
  const { lang } = usePrefs();
  const { isAdmin } = useIsAdmin();
  const searchParams = useSearch({ from: "/articles/topics" });
  const navigate = useNavigate();

  const [activeTopicSlug, setActiveTopicSlug] = useState<string | null>(searchParams.t || null);
  const [topicFilterQuery, setTopicFilterQuery] = useState<string>(searchParams.q || "");

  // Load articles with static + dynamic support
  const query = useQuery({
    queryKey: ["articles-topics-list", isAdmin],
    initialData: () => {
      const permanentlyDeleted = getPermanentlyDeletedKeys();
      const trashedKeys = getTrashedArticleKeys();
      const cached = getSyncCachedArticles();
      const map = new Map<string, any>();
      for (const item of STATIC_ARTICLES_META) {
        const key = item.slug || item.id;
        if (key) map.set(key, item);
      }
      for (const item of cached) {
        const key = item.slug || item.id;
        if (key) map.set(key, item);
      }
      return Array.from(map.values()).filter(
        (sa) =>
          !permanentlyDeleted.has(sa.id?.toLowerCase()) &&
          !permanentlyDeleted.has(sa.slug?.toLowerCase()) &&
          (isAdmin || (!trashedKeys.has(sa.id?.toLowerCase()) && !trashedKeys.has(sa.slug?.toLowerCase())))
      ) as any[];
    },
    staleTime: 1000 * 30,
    queryFn: async () => {
      try {
        const res = await fetch(`/api/public/articles?t=${Date.now()}`);
        if (res.ok) {
          const json = await res.json();
          if (json && Array.isArray(json.articles)) {
            return json.articles;
          }
        }
      } catch (e) {
        // Fallback to static
      }
      return STATIC_ARTICLES_META;
    },
  });

  const allArticles = useMemo(() => {
    const list = Array.isArray(query.data) ? query.data : STATIC_ARTICLES_META;
    return list.filter((art: any) => {
      if (!art || !art.published) return isAdmin;
      return true;
    });
  }, [query.data, isAdmin]);

  // Topics with live article counts
  const topicsWithCounts = useMemo(() => {
    return getTopicsWithCounts(allArticles);
  }, [allArticles]);

  // Selected topic object
  const activeTopic = useMemo(() => {
    if (!activeTopicSlug) return null;
    return ARTICLE_TOPICS.find((t) => t.slug === activeTopicSlug || t.id === activeTopicSlug) || null;
  }, [activeTopicSlug]);

  // Articles belonging to the selected topic (or all topics if none selected)
  const topicArticles = useMemo(() => {
    if (!activeTopic) return [];
    return allArticles.filter((art) => isArticleInTopic(art, activeTopic));
  }, [activeTopic, allArticles]);

  // Filter topics by search query
  const filteredTopics = useMemo(() => {
    if (!topicFilterQuery.trim()) return topicsWithCounts;
    const q = topicFilterQuery.toLowerCase().trim();
    return topicsWithCounts.filter((t) => {
      const bnMatch = t.name_bn.toLowerCase().includes(q) || t.description_bn.toLowerCase().includes(q);
      const enMatch = t.name_en.toLowerCase().includes(q) || t.description_en.toLowerCase().includes(q);
      const subMatch = t.subtopics.some(
        (s) => s.name_bn.toLowerCase().includes(q) || s.name_en.toLowerCase().includes(q)
      );
      return bnMatch || enMatch || subMatch;
    });
  }, [topicsWithCounts, topicFilterQuery]);

  const handleSelectTopic = (slug: string | null) => {
    setActiveTopicSlug(slug);
    navigate({
      to: "/articles/topics",
      search: (prev) => ({
        ...prev,
        t: slug || undefined,
      }),
    });
    if (slug) {
      setTimeout(() => {
        const el = document.getElementById("topic-posts-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* হিরো ব্যানার সেকশন — হোম পেইজের আদলে লাইট ও ডার্ক মোডের পূর্ণাঙ্গ লাক্সারি থিম */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border/40">
        <PageHeroBackground alt="বিষয়ভিত্তিক প্রবন্ধমালা" fadeBottom />

        <div className="relative z-10 mx-auto max-w-6xl px-4">
          {/* ব্রেডক্রাম্ব */}
          <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#4b3c2e]/80 dark:text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">
              {lang === "bn" ? "হোম" : "Home"}
            </Link>
            <ChevronRight className="size-3" />
            <Link to="/articles" className="hover:text-primary transition-colors">
              {lang === "bn" ? "আর্টিকেল" : "Articles"}
            </Link>
            <ChevronRight className="size-3" />
            <span className="text-foreground font-semibold">
              {lang === "bn" ? "বিষয়ভিত্তিক সূচী" : "Thematic Index"}
            </span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c4aa82] bg-[#fbf7ee]/95 hover:bg-[#ffffff] text-[#a16e03] dark:border-[#b88e58]/35 dark:bg-[#12171f]/90 dark:text-[#ecd599] px-3.5 py-1 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-md mb-2.5 transition-colors">
                <Layers className="size-3.5 text-[#a16e03] dark:text-[#b88e58]" />
                <span>{lang === "bn" ? "বিষয়ভিত্তিক গবেষণা ও সূচী" : "Thematic Quranic Index"}</span>
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
                {lang === "bn" ? "বিষয়ভিত্তিক প্রবন্ধমালা" : "Articles by Topic"}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 max-w-2xl leading-relaxed font-normal">
                {lang === "bn"
                  ? "পবিত্র কুরআনের মূল বিষয়ভিত্তিক অনুপুঙ্খ আলোচনা, শব্দতত্ত্ব, মহাজাগতিক দর্শন, সালাত ও জীবনবিধানের ৯টি মৌলিক ধারায় সাজানো গবেষণামূলক প্রবন্ধসমূহ।"
                  : "Explore Quranic research organized systematically into 9 core thematic clusters."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <Button asChild variant="outline" size="sm" className="text-xs cursor-pointer border-[#c4aa82]/60 dark:border-border bg-background/80 backdrop-blur-xs">
                <Link to="/articles">
                  <FileText className="size-3.5 mr-1.5 text-primary" />
                  <span>{lang === "bn" ? "সকল পোস্ট দেখুন" : "View All Posts"}</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="text-xs cursor-pointer border-[#c4aa82]/60 dark:border-border bg-background/80 backdrop-blur-xs">
                <Link to="/lexicon">
                  <BookA className="size-3.5 mr-1.5" />
                  <span>{lang === "bn" ? "কুরআনিক অভিধান" : "Quranic Lexicon"}</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">

      {/* বিষয় খোঁজার দ্রুত সার্চ বক্স */}
      <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            value={topicFilterQuery}
            onChange={(e) => setTopicFilterQuery(e.target.value)}
            placeholder={lang === "bn" ? "বিষয় বা কি-ওয়ার্ড খুঁজুন (যেমন: তাওহীদ, সালাত, বিজ্ঞান...)" : "Search topic or theme..."}
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-border/80 bg-background/80 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all placeholder:text-muted-foreground/60"
          />
          {topicFilterQuery && (
            <button
              type="button"
              onClick={() => setTopicFilterQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
          )}
        </div>

        <div className="text-xs text-muted-foreground flex items-center gap-2 self-end sm:self-center">
          <Filter className="size-3.5" />
          <span>
            {lang === "bn"
              ? `মোট ৯টি মূল বিষয় (${formatNumberBn(allArticles.length)}টি প্রবন্ধ)`
              : `9 Thematic Clusters (${allArticles.length} articles)`}
          </span>
        </div>
      </div>

      {/* ৯টি মূল বিষয়ের ইন্টারঅ্যাক্টিভ গ্রিড কার্ডস */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {filteredTopics.map((topic) => {
          const IconComponent = TOPIC_ICONS[topic.iconName] || Layers;
          const isSelected = activeTopicSlug === topic.slug;

          return (
            <div
              key={topic.id}
              onClick={() => handleSelectTopic(isSelected ? null : topic.slug)}
              className={`group cursor-pointer relative flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:shadow-lg ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/30"
                  : "border-border/70 bg-card hover:border-primary/50 hover:bg-secondary/20"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className={`p-2.5 rounded-xl border ${topic.bgLightClass}`}>
                    <IconComponent className={`size-5 ${topic.colorClass}`} />
                  </div>
                  <Badge
                    variant={isSelected ? "default" : "secondary"}
                    className="text-[11px] font-mono font-bold px-2 py-0.5"
                  >
                    {lang === "bn" ? formatNumberBn(topic.articleCount) : topic.articleCount}টি পোস্ট
                  </Badge>
                </div>

                <h3 className="font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5">
                  <span>{lang === "en" && topic.name_en ? topic.name_en : topic.name_bn}</span>
                </h3>

                <p className="mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {lang === "en" && topic.description_en ? topic.description_en : topic.description_bn}
                </p>

                {/* সাব-টপিক পিলস */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {topic.subtopics.slice(0, 3).map((sub) => (
                    <span
                      key={sub.id}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-muted/80 text-muted-foreground font-medium border border-border/40"
                    >
                      {lang === "en" && sub.name_en ? sub.name_en : sub.name_bn}
                    </span>
                  ))}
                  {topic.subtopics.length > 3 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md text-muted-foreground/70 font-mono">
                      +{topic.subtopics.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold">
                <span className={isSelected ? "text-primary font-bold" : "text-muted-foreground group-hover:text-primary"}>
                  {isSelected
                    ? (lang === "bn" ? "✓ নির্বাচিত বিষয় (নীচে দেখুন)" : "✓ Selected (See Below)")
                    : (lang === "bn" ? "পোস্টগুলো দেখুন" : "Explore Posts")}
                </span>
                <ArrowRight className={`size-3.5 transition-transform ${isSelected ? "rotate-90 text-primary" : "group-hover:translate-x-1"}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* নির্বাচিত বিষয়ের পোস্টসমূহ (অথবা কোনো বিষয় নির্বাচন না করা থাকলে নোটিস) */}
      <div id="topic-posts-section" className="scroll-mt-8">
        {activeTopic ? (
          <div className="rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 backdrop-blur-xs">
            {/* সেকশন হেডার */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60 mb-6">
              <div className="flex items-center gap-3">
                {(() => {
                  const IconComp = TOPIC_ICONS[activeTopic.iconName] || Layers;
                  return (
                    <div className={`p-3 rounded-2xl border ${activeTopic.bgLightClass} shrink-0`}>
                      <IconComp className={`size-6 ${activeTopic.colorClass}`} />
                    </div>
                  );
                })()}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {lang === "bn" ? "নির্বাচিত বিষয়" : "Selected Topic"}
                    </span>
                    <Badge variant="outline" className="text-[10px] font-mono">
                      {lang === "bn" ? formatNumberBn(topicArticles.length) : topicArticles.length}টি নিবন্ধ
                    </Badge>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                    {lang === "en" && activeTopic.name_en ? activeTopic.name_en : activeTopic.name_bn}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  asChild
                  variant="default"
                  size="sm"
                  className="text-xs"
                >
                  <Link to="/articles" search={{ topic: activeTopic.slug }}>
                    <span>{lang === "bn" ? "আর্টিকেল ফিডে ফিল্টার করুন" : "Open in Main Feed"}</span>
                    <ArrowRight className="size-3.5 ml-1.5" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectTopic(null)}
                  className="text-xs"
                >
                  {lang === "bn" ? "বন্ধ করুন ✕" : "Close ✕"}
                </Button>
              </div>
            </div>

            {/* উপ-বিষয়গুলোর বিস্তারিত তালিকা */}
            <div className="mb-6 p-4 rounded-xl bg-secondary/30 border border-border/50 text-xs">
              <span className="font-semibold text-foreground mr-2">
                {lang === "bn" ? "এই বিষয়ের আওতাভুক্ত উপ-বিষয়সমূহ:" : "Covered Subtopics:"}
              </span>
              <div className="inline-flex flex-wrap gap-1.5 mt-1.5 sm:mt-0">
                {activeTopic.subtopics.map((sub) => (
                  <span
                    key={sub.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-background text-foreground font-medium border border-border/60 shadow-2xs"
                  >
                    <CheckCircle2 className="size-3 text-emerald-500" />
                    <span>{lang === "en" && sub.name_en ? sub.name_en : sub.name_bn}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* এই বিষয়ের আর্টিকেল গ্রিড */}
            {topicArticles.length === 0 ? (
              <div className="py-12 text-center text-xs text-muted-foreground">
                {lang === "bn" ? "এই বিষয়ে কোনো নিবন্ধ পাওয়া যায়নি।" : "No articles found under this topic."}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {topicArticles.map((art: any) => {
                  const staticMatch = STATIC_ARTICLES_META.find(
                    (s) => s.slug === art.slug || s.id === art.id
                  );
                  const title = lang === "en"
                    ? (art.title_en && !hasBengaliCharacters(art.title_en)
                        ? art.title_en
                        : (staticMatch?.title_en || art.title_en || art.title_bn))
                    : (art.title_bn || staticMatch?.title_bn || art.title);

                  const excerpt = lang === "en" && art.excerpt_en
                    ? art.excerpt_en
                    : getCleanExcerpt(art.excerpt_bn || staticMatch?.excerpt_bn, art.body_bn);

                  const authorName = art.author
                    ? (lang === "en" && art.author.name_en ? art.author.name_en : art.author.name_bn)
                    : (staticMatch?.author
                        ? (lang === "en" && staticMatch.author.name_en ? staticMatch.author.name_en : staticMatch.author.name_bn)
                        : "আলম এম.");

                  return (
                    <article
                      key={art.id || art.slug}
                      className="group flex flex-col justify-between rounded-xl border border-border/80 bg-card overflow-hidden transition-all duration-200 hover:border-primary/50 hover:shadow-md"
                    >
                      <Link
                        to="/articles/$slug"
                        params={{ slug: art.slug }}
                        className="block w-full overflow-hidden relative cursor-pointer"
                      >
                        <ArticleCardCover
                          src={art.cover_image_url || staticMatch?.cover_image_url}
                          title={title}
                          alt={title}
                          slug={art.slug}
                          lang={lang}
                        />
                      </Link>

                      <div className="flex flex-1 flex-col p-4">
                        <div className="mb-2 flex items-center justify-between text-[11px] text-muted-foreground">
                          <span className="font-medium text-foreground">{authorName}</span>
                          <span>
                            {new Date(art.published_at || art.created_at || Date.now()).toLocaleDateString(
                              lang === "bn" ? "bn-BD" : "en-US",
                              { year: "numeric", month: "short", day: "numeric" }
                            )}
                          </span>
                        </div>

                        <p className="line-clamp-3 text-xs text-muted-foreground leading-relaxed">
                          {excerpt}
                        </p>

                        <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-xs">
                          <Link
                            to="/articles/$slug"
                            params={{ slug: art.slug }}
                            className="font-medium text-primary hover:underline inline-flex items-center gap-1"
                          >
                            <span>{lang === "bn" ? "সম্পূর্ণ পড়ুন" : "Read More"}</span>
                            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                          {art.reading_time_minutes && (
                            <span className="text-[10px] text-muted-foreground font-mono">
                              {lang === "bn" ? formatNumberBn(art.reading_time_minutes) : art.reading_time_minutes} মিনিট
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-2xl border border-dashed border-border/80 p-6 sm:p-8 text-center bg-card/40">
              <Layers className="mx-auto size-10 text-primary/40 mb-2.5" />
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                {lang === "bn" ? "যেকোনো একটি বিষয় নির্বাচন করুন অথবা নিচের সম্পূর্ণ সূচী দেখুন" : "Select a Topic Card Above or Browse the Complete Thematic Index Below"}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto mt-1 leading-relaxed">
                {lang === "bn"
                  ? "উপরের ৯টি বিষয়ের যেকোনো কার্ডে ক্লিক করে ফিল্টার করতে পারেন, অথবা নিচে বিষয়ভিত্তিক সকল গবেষণামূলক প্রবন্ধের পূর্ণাঙ্গ তালিকা থেকে সরাসরি পড়তে পারেন।"
                  : "Click on any topic card above to filter, or browse the complete thematic directory of all research articles below."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTopics.map((topic) => {
                const tArticles = allArticles.filter((art) => isArticleInTopic(art, topic));
                if (tArticles.length === 0) return null;
                return (
                  <section
                    key={topic.id}
                    className="rounded-2xl border border-border/70 bg-card/50 p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                      <h3 className="font-bold text-sm sm:text-base text-foreground">
                        {lang === "en" && topic.name_en ? topic.name_en : topic.name_bn}
                      </h3>
                      <Badge variant="secondary" className="text-[10px] font-mono">
                        {lang === "bn" ? `${formatNumberBn(tArticles.length)}টি প্রবন্ধ` : `${tArticles.length} posts`}
                      </Badge>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm font-serif">
                      {tArticles.map((art: any) => {
                        const tTitle =
                          lang === "en" && art.title_en && !hasBengaliCharacters(art.title_en)
                            ? art.title_en
                            : art.title_bn || art.title_en;
                        if (!art.slug || !tTitle) return null;
                        return (
                          <li key={art.id || art.slug}>
                            <Link
                              to="/articles/$slug"
                              params={{ slug: art.slug }}
                              className="text-muted-foreground hover:text-primary hover:underline transition-colors line-clamp-1 block py-0.5"
                            >
                              • {tTitle}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, Search, Sparkles, ArrowUpRight } from "lucide-react";
import { loadLexiconForRoute, type LexiconRootEntry } from "@/lib/quranSsrData";
import { toBnDigits } from "@/lib/quranSlugs";
import {
  buildBreadcrumbSchema,
  buildCollectionSchema,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seoSchema";
import { usePrefs } from "@/lib/prefs";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { Input } from "@/components/ui/input";
import { PopularLinksBlock } from "@/components/PopularLinksBlock";

const CANONICAL_URL = `${SITE_URL}/dictionary`;
const PAGE_TITLE =
  "কুরআনিক শব্দমূল অভিধান (১,৬৪২+ রুট ওয়ার্ড ও পরিভাষা) — বাংলা অর্থ ও আয়াত সূচি | কুরআন অন্বেষা";
const PAGE_DESC =
  "পবিত্র কুরআনের ১,৬৪২টি আরবি মূলধাতু (Root Word), গঠিত শব্দরূপ, ব্যাকরণ, আধুনিক বিজ্ঞানভিত্তিক বিশ্লেষণ এবং প্রতিটি শব্দের প্রাসঙ্গিক আয়াত লিংক পড়ুন।";

export const Route = createFileRoute("/dictionary/")({
  loader: async () => {
    const entries = await loadLexiconForRoute();
    const compact = entries.map((e) => ({
      root: e.root,
      root_formatted: e.root_formatted,
      first_letter: e.first_letter,
      total_occurrences: e.total_occurrences,
      ayahs_count: e.ayahs_count,
      primary_meanings_bn: e.primary_meanings_bn,
      grammar_types: e.grammar_types?.slice(0, 3) || [],
      slug: e.slug || "",
      sample_tr: e.derived_words?.[0]?.transliteration || "",
      sample_word: e.derived_words?.[0]?.text_uthmani || "",
    }));
    return { entries: compact, total: compact.length };
  },
  head: () => {
    const breadcrumb = buildBreadcrumbSchema([
      { name: "হোম", url: `${SITE_URL}/` },
      { name: "কুরআনিক শব্দমূল অভিধান", url: CANONICAL_URL },
    ]);
    const collection = buildCollectionSchema({
      url: CANONICAL_URL,
      name: PAGE_TITLE,
      description: PAGE_DESC,
    });
    return {
      meta: [
        { title: PAGE_TITLE },
        { name: "description", content: PAGE_DESC },
        {
          name: "keywords",
          content:
            "কুরআনিক শব্দকোষ, আরবি শব্দমূল, Root Word Dictionary Bangla, Quran Dictionary, শব্দে শব্দে কুরআন, কুরআন অন্বেষা",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: CANONICAL_URL },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:title", content: PAGE_TITLE },
        { property: "og:description", content: PAGE_DESC },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: PAGE_TITLE },
        { name: "twitter:description", content: PAGE_DESC },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: CANONICAL_URL }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([breadcrumb, collection]),
        },
      ],
    };
  },
  component: DictionaryIndexPage,
});

function DictionaryIndexPage() {
  const { entries, total } = Route.useLoaderData();
  const { lang } = usePrefs();
  const [query, setQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState<string>("all");

  const letters = useMemo(() => {
    const set = new Set<string>();
    for (const e of entries) {
      if (e.first_letter) set.add(e.first_letter);
    }
    return Array.from(set);
  }, [entries]);

  const sortedByFreq = useMemo(() => {
    return [...entries].sort(
      (a, b) => (b.total_occurrences || 0) - (a.total_occurrences || 0)
    );
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedByFreq.filter((item) => {
      if (selectedLetter !== "all" && item.first_letter !== selectedLetter) {
        return false;
      }
      if (!q) return true;
      return (
        item.root.includes(q) ||
        (item.root_formatted || "").includes(q) ||
        (item.primary_meanings_bn || "").toLowerCase().includes(q) ||
        (item.sample_tr || "").toLowerCase().includes(q) ||
        item.slug.includes(q)
      );
    });
  }, [sortedByFreq, selectedLetter, query]);

  const featuredSlice = filtered.slice(0, 120);
  const tailSlice = filtered.slice(120);

  return (
    <div className="mx-auto w-full max-w-6xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <header className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-card px-5 py-6 sm:px-8 sm:py-8 shadow-sm">
        <PageHeroBackground alt="কুরআনিক শব্দমূল অভিধান" fadeBottom />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5c4d]/30 bg-[#0f5c4d]/10 px-3 py-0.5 text-xs font-bold text-[#0f5c4d] dark:border-[#e0ceba]/30 dark:bg-white/10 dark:text-[#e0ceba]">
            <BookOpen className="size-3.5" />
            <span>
              {lang === "en"
                ? `${total} Quranic Root Words`
                : `মোট ${toBnDigits(total)}টি আরবি শব্দমূল (Root Dictionary)`}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-foreground">
            {lang === "en"
              ? "Quranic Arabic Root Dictionary & Terminology Index"
              : "কুরআনিক শব্দমূল অভিধান ও পরিভাষা কোষ"}
          </h1>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {lang === "en"
              ? "Explore every Arabic trilateral root word in the Holy Quran with derived forms, grammatical categories, scientific analysis, and direct verse links."
              : "পবিত্র কুরআনের প্রতিটি আরবি শব্দমূল (Root Word), ব্যুৎপত্তি, ব্যাকরণ, আধুনিক বিজ্ঞানভিত্তিক বিশ্লেষণ এবং সংশ্লিষ্ট সকল আয়াতের সরাসরি লিংক পড়ুন।"}
          </p>

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <div className="relative flex-1">
              <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Search root, transliteration or Bengali meaning..."
                    : "রুট, উচ্চারণ বা বাংলা অর্থ দিয়ে খুঁজুন (যেমন: রব, কুলুব, ইলম, رت ق)..."
                }
                className="pl-9 bg-background/90"
              />
            </div>
            <Link
              to="/lexicon"
              search={{}}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold text-primary hover:bg-primary/15 transition-colors shrink-0"
            >
              <Sparkles className="size-3.5" />
              <span>{lang === "en" ? "Master Lexicon App" : "ইন্টারেক্টিভ মাস্টার লেক্সিকন"}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Alphabet Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedLetter("all")}
          className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
            selectedLetter === "all"
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-card border-border hover:border-primary/40"
          }`}
        >
          {lang === "en" ? `All (${total})` : `সকল (${toBnDigits(total)})`}
        </button>
        {letters.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setSelectedLetter(l)}
            className={`arabic px-2.5 py-1 rounded-full text-sm font-bold border transition-colors cursor-pointer ${
              selectedLetter === l
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border hover:border-primary/40"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_280px] gap-6 items-start">
        <div className="space-y-6 min-w-0">
          {/* Primary Rich Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {featuredSlice.map((item) => (
              <Link
                key={item.root}
                to="/dictionary/$slug"
                params={{ slug: item.slug }}
                className="group rounded-2xl border border-border/80 bg-card/90 p-4 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between gap-2"
              >
                <div className="flex items-start justify-between gap-2 border-b border-border/40 pb-2">
                  <div>
                    <span className="arabic text-2xl font-bold text-primary block leading-tight">
                      {item.root_formatted || item.root}
                    </span>
                    {item.sample_tr && (
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {item.sample_tr}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary shrink-0">
                    {lang === "en" ? `${item.total_occurrences} times` : `${toBnDigits(item.total_occurrences)} বার`}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] font-medium text-foreground/90 line-clamp-2">
                  {item.primary_meanings_bn || (lang === "en" ? "Quranic Root Analysis" : "কুরআনিক শব্দমূল বিশ্লেষণ")}
                </p>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
                  <span>{lang === "en" ? `${item.ayahs_count} verses` : `${toBnDigits(item.ayahs_count)}টি আয়াত`}</span>
                  <span className="inline-flex items-center gap-0.5 text-primary font-semibold group-hover:translate-x-0.5 transition-transform">
                    {lang === "en" ? "Details" : "বিস্তারিত"} <ArrowUpRight className="size-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Complete SSR Directory for Remaining Roots so Search Engines Crawl Every Root Page */}
          {tailSlice.length > 0 && (
            <section
              aria-label="সকল কুরআনিক শব্দমূলের সম্পূর্ণ তালিকা"
              className="rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5 space-y-3"
            >
              <h2 className="text-sm font-bold text-foreground border-b border-border/50 pb-2">
                {lang === "en"
                  ? `Complete Root Index (${tailSlice.length} more terms)`
                  : `অবশিষ্ট কুরআনিক শব্দমূল সূচি (${toBnDigits(tailSlice.length)}টি)`}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {tailSlice.map((item) => (
                  <Link
                    key={`tail-${item.root}`}
                    to="/dictionary/$slug"
                    params={{ slug: item.slug }}
                    title={`${item.root_formatted || item.root} — ${item.primary_meanings_bn || ""}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/70 bg-background/70 hover:border-primary/50 hover:bg-primary/5 text-xs transition-colors"
                  >
                    <span className="arabic font-bold text-sm text-primary">
                      {item.root}
                    </span>
                    <span className="text-muted-foreground truncate max-w-[140px]">
                      {item.primary_meanings_bn || item.sample_tr}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="w-full xl:sticky xl:top-24 space-y-4">
          <PopularLinksBlock lang={lang} variant="sidebar" activePath="/dictionary" />
        </div>
      </div>
    </div>
  );
}

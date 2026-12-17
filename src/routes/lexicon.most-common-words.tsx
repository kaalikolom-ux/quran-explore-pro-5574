// src/routes/lexicon.most-common-words.tsx
// কুরআনের সর্বাধিক ব্যবহৃত শব্দকোষ ও বিশ্লেষণ (Most Common Quranic Words & Analysis)

import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getSurahSlugParam, resolveCanonicalDictionarySlug } from "@/lib/quranSlugs";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  BookOpen,
  X,
  ExternalLink,
  Sparkles,
  ChevronRight,
  Hash,
  BarChart3,
  Loader2,
  ArrowLeft,
  BookA,
  BookMarked,
  Info,
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { QURAN_COMMON_WORDS, QuranCommonWord } from "@/lib/quranCommonWordsData";
import {
  DEFAULT_OG_IMAGE,
  buildDefinedTermSetSchema,
  buildBreadcrumbSchema,
} from "@/lib/seoSchema";

export const Route = createFileRoute("/lexicon/most-common-words")({
  head: () => ({
    meta: [
      {
        title:
          "কুরআনের সর্বাধিক ব্যবহৃত শব্দসমূহ ও বিশ্লেষণ — Quran Most Common Words | কুরআন অন্বেষা",
      },
      {
        name: "description",
        content:
          "পবিত্র কুরআনের সর্বোচ্চ পুনরাবৃত্ত শব্দসমূহ, ব্যাকরণিক বিশ্লেষণ (ইসম, ফি'ল, হরফ), মূল ধাতু ও আয়াতের উদাহরণসহ পূর্ণাঙ্গ শব্দকোষ।",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      {
        property: "og:title",
        content: "কুরআনের সর্বাধিক ব্যবহৃত শব্দসমূহ — কুরআন অন্বেষা",
      },
      {
        property: "og:description",
        content:
          "পবিত্র কুরআনের সর্বোচ্চ পুনরাবৃত্ত শব্দসমূহ, ব্যাকরণিক বিশ্লেষণ ও মূল ধাতুসহ পূর্ণাঙ্গ শব্দকোষ।",
      },
      {
        property: "og:url",
        content: "https://www.quraan.bd/lexicon/most-common-words",
      },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:secure_url", content: DEFAULT_OG_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "কুরআনের সর্বাধিক ব্যবহৃত শব্দসমূহ — কুরআন অন্বেষা",
      },
      {
        name: "twitter:description",
        content:
          "পবিত্র কুরআনের সর্বোচ্চ পুনরাবৃত্ত শব্দসমূহ ও ব্যাকরণিক বিশ্লেষণ।",
      },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/lexicon/most-common-words" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildDefinedTermSetSchema({
            url: "https://www.quraan.bd/lexicon/most-common-words",
            name: "কুরআনের সর্বাধিক ব্যবহৃত শব্দসমূহ — Quran Most Common Words",
            description:
              "পবিত্র কুরআনের সর্বাধিক পুনরাবৃত্ত আরবি শব্দ, উচ্চারণ, বাংলা ও ইংরেজি অর্থ এবং মূল ধাতু বিশ্লেষণ।",
            terms: QURAN_COMMON_WORDS.slice(0, 20).map((w) => ({
              name: `${w.arabic_word} (${w.transliteration}) — ${w.meaning_bn}`,
              description: `${w.meaning_bn} (${w.meaning_en}). Frequency: ${w.frequency} occurrences.`,
              termCode: w.root_word || w.transliteration,
              url: `https://www.quraan.bd/surah/${w.example_surah}?ayah=${w.example_ayah}`,
            })),
          })
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbSchema([
            { name: "হোম", url: "https://www.quraan.bd" },
            { name: "শব্দকোষ", url: "https://www.quraan.bd/lexicon" },
            { name: "সর্বাধিক ব্যবহৃত শব্দ", url: "https://www.quraan.bd/lexicon/most-common-words" },
          ])
        ),
      },
    ],
  }),
  component: MostCommonWordsPage,
});

function MostCommonWordsPage() {
  const { lang } = usePrefs();
  const [search, setSearch] = useState("");
  const [selectedPos, setSelectedPos] = useState<"all" | "noun" | "verb" | "particle">("all");
  const [activeModalWord, setActiveModalWord] = useState<QuranCommonWord | null>(null);

  // ১. Cloudflare D1 Worker API থেকে ফেচ (ফলব্যাক: QURAN_COMMON_WORDS)
  const { data, isLoading } = useQuery<{ success: boolean; data: QuranCommonWord[] }>({
    queryKey: ["lexicon-common-words-list", selectedPos],
    queryFn: async () => {
      try {
        const url = new URL("/api/public/common-words", window.location.origin);
        if (selectedPos !== "all") url.searchParams.set("pos", selectedPos);
        url.searchParams.set("limit", "300");

        const res = await fetch(url.toString());
        if (res.ok) {
          const json = await res.json();
          if (json?.data && Array.isArray(json.data) && json.data.length > 0) {
            return json;
          }
        }
      } catch (err) {
        console.warn("Fallback to client dataset:", err);
      }
      // অফলাইন ও নিরাপদ ক্লায়েন্ট ফলব্যাক
      let fallback = [...QURAN_COMMON_WORDS];
      if (selectedPos !== "all") {
        fallback = fallback.filter((w) => w.pos_type === selectedPos);
      }
      return { success: true, data: fallback };
    },
    initialData: {
      success: true,
      data: selectedPos === "all" ? QURAN_COMMON_WORDS : QURAN_COMMON_WORDS.filter((w) => w.pos_type === selectedPos),
    },
    staleTime: 1000 * 60 * 60,
  });

  const words = data?.data || QURAN_COMMON_WORDS;

  // ২. ইনস্ট্যান্ট লাইভ সার্চ ফিল্টারিং
  const filteredWords = useMemo(() => {
    if (!search.trim()) return words;
    const q = search.trim().toLowerCase();
    return words.filter(
      (w) =>
        w.arabic_word.includes(q) ||
        w.meaning_bn.toLowerCase().includes(q) ||
        (w.meaning_en && w.meaning_en.toLowerCase().includes(q)) ||
        (w.transliteration && w.transliteration.toLowerCase().includes(q)) ||
        (w.pronunciation_bn && w.pronunciation_bn.includes(q)) ||
        (w.root_word && w.root_word.includes(q))
    );
  }, [words, search]);

  const posBadge = (pos: string) => {
    switch (pos) {
      case "noun":
        return {
          bn: "ইসম (বিশেষ্য)",
          en: "Noun",
          color: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
        };
      case "verb":
        return {
          bn: "ফি'ল (ক্রিয়া)",
          en: "Verb",
          color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        };
      case "particle":
        return {
          bn: "হরফ (অব্যয়)",
          en: "Particle",
          color: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
        };
      default:
        return {
          bn: "অন্যান্য",
          en: "Other",
          color: "bg-muted text-muted-foreground border-border",
        };
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-foreground pb-24">
      {/* ব্রেডক্রাম্ব ও টপ ন্যাভিগেশন বার */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="size-3.5 opacity-60" />
          <Link to="/lexicon" className="hover:text-foreground transition-colors">
            {lang === "bn" ? "অভিধান" : "Lexicon"}
          </Link>
          <ChevronRight className="size-3.5 opacity-60" />
          <span className="font-semibold text-foreground">
            {lang === "bn" ? "শব্দকোষ ও বিশ্লেষণ" : "Most Common Words"}
          </span>
        </nav>
      </div>

      {/* হিরো ব্যানার */}
      <section className="relative overflow-hidden border-b border-border/60 bg-linear-to-b from-primary/10 via-background to-background py-8 sm:py-12 px-4 sm:px-6 mt-3">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/35 text-[#b88e58] text-xs font-semibold shadow-2xs">
            <Sparkles className="size-3.5" />
            <span>{lang === "bn" ? "কুরআনিক শব্দকোষ ও ব্যাকরণগত বিশ্লেষণ" : "Quranic High Frequency Vocabulary"}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-sans text-foreground">
            {lang === "bn" ? "কুরআনের সর্বাধিক ব্যবহৃত শব্দসমূহ" : "Most Common Words in the Quran"}
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {lang === "bn"
              ? "পবিত্র কুরআনে প্রায় ৭৭,৪৩০টি শব্দের পুনরাবৃত্তি ঘটেছে। শীর্ষ ১০০টি সর্বাধিক ব্যবহৃত শব্দ আয়াত বোঝার প্রায় ৬৫% পথ সুগম করে দেয়। নিচে শব্দগুলো তাদের ব্যাকরণগত পদ, পুনরাবৃত্তি সংখ্যা ও আয়াতের উদাহরণসহ সাজানো হলো।"
              : "Explore the 100 most frequently occurring words in the Holy Quran along with their grammatical classification (Noun, Verb, Particle), frequency, and real contextual Ayah references."}
          </p>

          {/* স্ট্যাটস ব্যাজ গ্রিড */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 max-w-3xl mx-auto">
            <div className="p-3 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-bold font-mono text-primary">{words.length}টি</span>
              <p className="text-[11px] text-muted-foreground">{lang === "bn" ? "শীর্ষ মৌলিক শব্দ" : "Core Vocabulary"}</p>
            </div>
            <div className="p-3 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-bold font-mono text-amber-500">~৬৫%</span>
              <p className="text-[11px] text-muted-foreground">{lang === "bn" ? "কুরআন কভারেজ" : "Quranic Coverage"}</p>
            </div>
            <div className="p-3 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-500">৩টি পদ</span>
              <p className="text-[11px] text-muted-foreground">{lang === "bn" ? "ইসম, ফি'ল ও হরফ" : "POS Types"}</p>
            </div>
            <div className="p-3 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs">
              <span className="text-xl sm:text-2xl font-bold font-mono text-[#b88e58]">১০০%</span>
              <p className="text-[11px] text-muted-foreground">{lang === "bn" ? "আয়াতের রেফারেন্স" : "Ayah Context"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* মূল কন্টেন্ট ও ফিল্টার বার */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* সার্চ ও ফিল্টার কন্ট্রোল বার */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-card border border-border/80 p-3 sm:p-4 rounded-2xl shadow-xs">
          {/* সার্চ ইনপুট */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === "bn" ? "আরবি, বাংলা অর্থ বা রুট দিয়ে খুঁজুন..." : "Search Arabic, meaning or root..."}
              className="w-full pl-9 pr-8 py-2 rounded-xl text-xs sm:text-sm bg-background border border-border/80 focus:outline-hidden focus:ring-2 focus:ring-[#b88e58]"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* ব্যাকরণ ফিল্টার বাটনসমূহ */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {[
              { id: "all", bn: "সকল শব্দ", en: "All" },
              { id: "particle", bn: "হরফ (অব্যয়)", en: "Particles" },
              { id: "noun", bn: "ইসম (বিশেষ্য)", en: "Nouns" },
              { id: "verb", bn: "ফি'ল (ক্রিয়া)", en: "Verbs" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedPos(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedPos === tab.id
                    ? "bg-[#b88e58] text-black font-bold shadow-xs"
                    : "bg-secondary/70 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {lang === "bn" ? tab.bn : tab.en}
              </button>
            ))}
          </div>
        </div>

        {/* হেডার স্ট্যাটাস */}
        <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
          <span>
            {lang === "bn" ? "প্রদর্শিত শব্দ:" : "Displaying words:"}{" "}
            <strong className="text-foreground">{filteredWords.length}</strong>{" "}
            {lang === "bn"
              ? `টি ${filteredWords.length !== words.length ? `(মোট ${words.length} টির মধ্যে)` : ""}`
              : `items ${filteredWords.length !== words.length ? `(of ${words.length})` : ""}`}
          </span>
          <span className="text-[11px]">
            {lang === "bn" ? "ক্রম: সর্বাধিক পুনরাবৃত্তি থেকে নিম্নগামী" : "Sorted by highest frequency"}
          </span>
        </div>

        {/* লোডিং ইন্ডিকেটর (যদি কোনো সময় ক্যাশ না থাকে) */}
        {isLoading && (
          <div className="flex items-center justify-center py-12 gap-2 text-muted-foreground">
            <Loader2 className="size-5 text-[#b88e58] animate-spin" />
            <span className="text-xs">{lang === "bn" ? "শব্দকোষ লোড হচ্ছে..." : "Loading words..."}</span>
          </div>
        )}

        {/* শব্দ কার্ড গ্রিড */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredWords.map((item, idx) => {
            const badge = posBadge(item.pos_type);
            return (
              <div
                key={item.id}
                onClick={() => setActiveModalWord(item)}
                className="group relative flex flex-col justify-between p-4 rounded-2xl border border-border/80 bg-card hover:border-[#b88e58]/70 hover:shadow-lg transition-all cursor-pointer active:scale-[0.99]"
              >
                {/* টপ বার: ক্রমিক ও ফ্রিকোয়েন্সি */}
                <div className="flex items-center justify-between mb-2">
                  <span className="flex items-center justify-center size-6 rounded-full bg-secondary text-[11px] font-mono text-muted-foreground">
                    {idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20">
                    <Hash className="size-3" />
                    {item.frequency.toLocaleString(lang === "bn" ? "bn-BD" : "en-US")}{" "}
                    {lang === "bn" ? "বার" : "times"}
                  </span>
                </div>

                {/* আরবি শব্দ ও উচ্চারণ */}
                <div className="text-center py-2 space-y-1">
                  <div
                    dir="rtl"
                    className="font-arabic text-3xl sm:text-4xl font-bold text-foreground group-hover:text-[#b88e58] transition-colors leading-relaxed"
                  >
                    {item.arabic_word}
                  </div>
                  <div className="text-xs font-medium text-muted-foreground font-mono">
                    {item.pronunciation_bn} ({item.transliteration})
                  </div>
                </div>

                {/* অর্থ ও পদ ব্যাজ */}
                <div className="border-t border-border/60 pt-3 mt-2 flex items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-foreground/90 truncate" title={item.meaning_bn}>
                    {lang === "bn" ? item.meaning_bn : item.meaning_en}
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium shrink-0 ${badge.color}`}>
                    {lang === "bn" ? badge.bn : badge.en}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* নো-রেজাল্ট স্টেট */}
        {filteredWords.length === 0 && (
          <div className="text-center py-16 bg-card border border-border rounded-2xl p-6">
            <BookOpen className="size-10 mx-auto text-muted-foreground/40 mb-2" />
            <p className="text-muted-foreground text-sm">
              {lang === "bn" ? "কোনো শব্দ খুঁজে পাওয়া যায়নি।" : "No words found matching your search."}
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedPos("all");
              }}
              className="mt-3 px-4 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-xs font-semibold"
            >
              {lang === "bn" ? "ফিল্টার রিসেট করুন" : "Reset Filters"}
            </button>
          </div>
        )}
      </main>

      {/* বিস্তারিত পপআপ মডাল */}
      {activeModalWord && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setActiveModalWord(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-border/80 bg-background dark:bg-card p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ক্লোজ বাটন */}
            <button
              onClick={() => setActiveModalWord(null)}
              aria-label="Close dialog"
              className="absolute right-4 top-4 p-1.5 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>

            {/* হেডার */}
            <div className="text-center space-y-1.5 border-b border-border/60 pb-4">
              <span
                className={`inline-block text-[11px] px-2.5 py-0.5 rounded-full border font-semibold ${
                  posBadge(activeModalWord.pos_type).color
                }`}
              >
                {lang === "bn" ? posBadge(activeModalWord.pos_type).bn : posBadge(activeModalWord.pos_type).en}
              </span>
              <h3 dir="rtl" className="font-arabic text-4xl sm:text-5xl font-extrabold text-[#b88e58]">
                {activeModalWord.arabic_word}
              </h3>
              <p className="text-sm font-mono text-muted-foreground">
                {activeModalWord.pronunciation_bn} • {activeModalWord.transliteration}
              </p>
              <p className="text-base font-bold text-foreground pt-1">
                {lang === "bn" ? activeModalWord.meaning_bn : activeModalWord.meaning_en}
              </p>
            </div>

            {/* মেটাডাটা ও পরিসংখ্যান */}
            <div className="grid grid-cols-2 gap-3 bg-secondary/40 p-3.5 rounded-2xl border border-border/50">
              <div className="text-center space-y-0.5">
                <span className="text-[11px] text-muted-foreground font-medium">
                  {lang === "bn" ? "কুরআনে মোট ব্যবহার" : "Quranic Frequency"}
                </span>
                <p className="text-lg font-bold font-mono text-primary">
                  {activeModalWord.frequency.toLocaleString(lang === "bn" ? "bn-BD" : "en-US")}{" "}
                  {lang === "bn" ? "বার" : "times"}
                </p>
              </div>
              <div className="text-center space-y-0.5">
                <span className="text-[11px] text-muted-foreground font-medium">
                  {lang === "bn" ? "মূল ধাতু (Root)" : "Root Word"}
                </span>
                <p dir="rtl" className="text-lg font-arabic font-bold text-foreground">
                  {activeModalWord.root_word && resolveCanonicalDictionarySlug(activeModalWord.root_word) ? (
                    <Link
                      to="/dictionary/$slug"
                      params={{ slug: resolveCanonicalDictionarySlug(activeModalWord.root_word)! }}
                      className="text-primary hover:underline"
                    >
                      {activeModalWord.root_word}
                    </Link>
                  ) : (
                    activeModalWord.root_word || "—"
                  )}
                </p>
              </div>
            </div>

            {/* আয়াতের উদাহরণ কার্ড */}
            {activeModalWord.example_arabic && (
              <div className="space-y-2 rounded-2xl border border-[#b88e58]/35 bg-[#b88e58]/5 p-4">
                <div className="flex items-center justify-between text-xs text-[#b88e58] font-bold">
                  <span>{lang === "bn" ? "কুরআনিক আয়াতের উদাহরণ" : "Ayah Context"}</span>
                  {activeModalWord.example_surah && (
                    <Link
                      to="/surah/$id/$ayah"
                      params={{
                        id: getSurahSlugParam(Number(activeModalWord.example_surah)),
                        ayah: String(activeModalWord.example_ayah || 1),
                      }}
                      className="inline-flex items-center gap-1 hover:underline text-[#b88e58]"
                    >
                      <span>
                        {lang === "bn" ? "সূরা" : "Surah"} {activeModalWord.example_surah}:{activeModalWord.example_ayah}
                      </span>
                      <ExternalLink className="size-3" />
                    </Link>
                  )}
                </div>
                <p
                  dir="rtl"
                  className="font-arabic text-xl sm:text-2xl text-foreground font-semibold leading-relaxed text-right pt-1"
                >
                  {activeModalWord.example_arabic}
                </p>
                <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-serif pt-1">
                  {activeModalWord.example_translation_bn}
                </p>
              </div>
            )}

            {/* ক্লোজ বাটন */}
            <div className="flex justify-end pt-1">
              <button
                onClick={() => setActiveModalWord(null)}
                className="w-full py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-bold text-xs transition-colors cursor-pointer"
              >
                {lang === "bn" ? "বন্ধ করুন" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileText,
  Sparkles,
} from "lucide-react";
import { QURAN_THEMATIC_DATABASE } from "@/lib/quranThematicData";
import {
  getSurahSlugParam,
  resolveCanonicalDictionarySlug,
  toBnDigits,
} from "@/lib/quranSlugs";
import { extractArabicVerseText, loadRawSurahJson } from "@/lib/quranSsrData";
import { d1Query } from "@/lib/d1";
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seoSchema";
import { usePrefs } from "@/lib/prefs";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { PopularLinksBlock } from "@/components/PopularLinksBlock";
import { ArticleCard } from "@/components/ArticleCard";

export const Route = createFileRoute("/topics/$slug")({
  loader: async ({ params }) => {
    const topicIdx = QURAN_THEMATIC_DATABASE.findIndex((t) => t.id === params.slug);
    const topic = topicIdx >= 0 ? QURAN_THEMATIC_DATABASE[topicIdx] : undefined;
    if (!topic) {
      throw notFound();
    }

    // Hydrate all topic verses with Arabic, Bengali & Scientific translation + Arabic Roots
    const refPairs: Array<{
      surah: number;
      ayah: number;
      surahNameBn: string;
      surahNameEn: string;
      ayahRange: string;
      highlightTextBn?: string | undefined;
    }> = [];

    for (const ref of topic.references) {
      const targetAyahs = (ref.ayahs || []).slice(0, 6);
      for (const aNum of targetAyahs) {
        refPairs.push({
          surah: ref.surah,
          ayah: aNum,
          surahNameBn: ref.surah_name_bn,
          surahNameEn: ref.surah_name_en,
          ayahRange: ref.ayah_range,
          ...(ref.highlight_text_bn ? { highlightTextBn: ref.highlight_text_bn } : {}),
        });
      }
    }

    // Group references by surah and hydrate sequentially so Worker memory stays < 25MB
    const refsBySurah = new Map<number, typeof refPairs>();
    for (const rp of refPairs.slice(0, 12)) {
      if (!refsBySurah.has(rp.surah)) refsBySurah.set(rp.surah, []);
      refsBySurah.get(rp.surah)!.push(rp);
    }

    const hydratedRefs: Array<{
      surah: number;
      ayah: number;
      surahNameBn: string;
      surahNameEn: string;
      ayahRange: string;
      highlightTextBn?: string | undefined;
      sParam: string;
      arabicText: string;
      transliteration: string;
      translationBn: string;
      scientificBn: string;
      metaBn: string;
      roots: Array<{ root: string; slug: string; arabicWord: string; meaningBn: string }>;
    }> = [];

    for (const [sId, items] of refsBySurah.entries()) {
      const sData = await loadRawSurahJson(sId);
      const sParam = getSurahSlugParam(sId);
      for (const rp of items) {
        const ayahObj = sData?.ayahs?.find((a: any) => Number(a.ayah) === Number(rp.ayah));
        const seenRoots = new Set<string>();
        const roots: Array<{ root: string; slug: string; arabicWord: string; meaningBn: string }> =
          [];

        for (const w of ayahObj?.words || []) {
          const r = String(w?.root || "").trim();
          if (!r || seenRoots.has(r)) continue;
          const slug = resolveCanonicalDictionarySlug(r);
          if (!slug) continue;
          seenRoots.add(r);
          roots.push({
            root: r,
            slug,
            arabicWord: w?.text_uthmani || r,
            meaningBn: w?.scientific_bn || w?.modern_bn || w?.translation_bn || "",
          });
        }

        hydratedRefs.push({
          ...rp,
          sParam,
          arabicText: extractArabicVerseText(ayahObj),
          transliteration: ayahObj?.transliteration || "",
          translationBn:
            ayahObj?.translation_bn || ayahObj?.conventional_bn || rp.highlightTextBn || "",
          scientificBn: ayahObj?.scientific_translation_bn || "",
          metaBn: ayahObj?.meta_bn || "",
          roots: roots.slice(0, 10),
        });
      }
    }

    // Match related articles via lightweight D1 query on SSR (avoids importing 1.46MB staticArticlesMeta in Worker isolate)
    const kwLower = (topic.keywords || []).map((k) => k.toLowerCase());
    let candidateArticles: any[] = [];
    if (typeof window === "undefined") {
      candidateArticles = await d1Query<any>(
        `SELECT a.id, a.slug, a.title_bn, a.title_en, a.excerpt_bn, a.excerpt_en, a.published_at, a.created_at, a.author_id, a.category_id,
          json_object('id', au.id, 'name_bn', au.name_bn, 'name_en', au.name_en) as author,
          json_object('id', c.id, 'name_bn', c.name_bn, 'name_en', c.name_en, 'slug', c.slug) as category
         FROM articles a
         LEFT JOIN authors au ON a.author_id = au.id
         LEFT JOIN categories c ON a.category_id = c.id
         WHERE a.published = 1 AND a.deleted_at IS NULL
         ORDER BY a.published_at DESC LIMIT 120`
      ).catch(() => []);
      for (const item of candidateArticles) {
        if (typeof item.author === "string") {
          try { item.author = JSON.parse(item.author); } catch {}
        }
        if (typeof item.category === "string") {
          try { item.category = JSON.parse(item.category); } catch {}
        }
      }
    } else {
      try {
        const res = await fetch("/api/public/articles?limit=120");
        if (res.ok) {
          const json = await res.json();
          candidateArticles = Array.isArray(json?.articles) ? json.articles : [];
        }
      } catch {}
    }

    const relatedArticles = candidateArticles
      .map((a: any) => {
        const haystack = `${a.title_bn || ""} ${a.title_en || ""} ${a.excerpt_bn || ""}`.toLowerCase();
        let score = 0;
        for (const kw of kwLower) {
          if (kw.length >= 2 && haystack.includes(kw)) score++;
        }
        return { article: a, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((x) => ({
        id: x.article.id,
        slug: x.article.slug,
        title_bn: x.article.title_bn,
        title_en: x.article.title_en,
        excerpt_bn: x.article.excerpt_bn,
        excerpt_en: x.article.excerpt_en,
        published_at: x.article.published_at,
        created_at: x.article.created_at,
        author_id: x.article.author_id,
        category_id: x.article.category_id,
        author: x.article.author,
        category: x.article.category,
      }));

    const prevItem = topicIdx > 0 ? QURAN_THEMATIC_DATABASE[topicIdx - 1] : undefined;
    const nextItem =
      topicIdx < QURAN_THEMATIC_DATABASE.length - 1
        ? QURAN_THEMATIC_DATABASE[topicIdx + 1]
        : undefined;

    return {
      topic,
      hydratedRefs,
      relatedArticles,
      prevTopic: prevItem ? { id: prevItem.id, title_bn: prevItem.title_bn, title_en: prevItem.title_en } : null,
      nextTopic: nextItem ? { id: nextItem.id, title_bn: nextItem.title_bn, title_en: nextItem.title_en } : null,
    };
  },
  head: ({ loaderData, params }) => {
    const topic = (loaderData?.topic ||
      QURAN_THEMATIC_DATABASE.find((t) => t.id === params.slug) ||
      QURAN_THEMATIC_DATABASE[0])!;
    const canonicalUrl = `${SITE_URL}/topics/${topic.id}`;
    const title = `${topic.title_bn} — কুরআনের আয়াত, শব্দমূল ও বৈজ্ঞানিক অনুবাদ | কুরআন অন্বেষা`;
    const description = `${topic.description_bn} কুরআনের প্রাসঙ্গিক আয়াত, আরবি শব্দমূল (Root Word) ও আধুনিক বিজ্ঞানভিত্তিক বিশ্লেষণ পড়ুন।`;

    const breadcrumb = buildBreadcrumbSchema([
      { name: "হোম", url: `${SITE_URL}/` },
      { name: "বিষয়ভিত্তিক কুরআন", url: `${SITE_URL}/topics` },
      { name: topic.title_bn, url: canonicalUrl },
    ]);

    const creativeWork = buildCreativeWorkSchema({
      url: canonicalUrl,
      name: topic.title_bn,
      headline: title,
      description,
      inLanguage: "bn",
      isPartOfUrl: `${SITE_URL}/topics`,
      keywords: [...(topic.keywords || []), "কুরআন অন্বেষা", "বৈজ্ঞানিক অনুবাদ"],
    });

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: [...(topic.keywords || []), topic.category_bn, "কুরআন অন্বেষা"].join(", ") },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([breadcrumb, creativeWork]),
        },
      ],
    };
  },
  component: TopicHubDetailPage,
});

function TopicHubDetailPage() {
  const { topic, hydratedRefs, relatedArticles, prevTopic, nextTopic } = Route.useLoaderData();
  const { lang } = usePrefs();

  // Deduplicate root dictionary terms across the topic hub for a contextual glossary summary bar
  const uniqueTopicRoots = new Map<string, { root: string; slug: string; meaningBn: string }>();
  for (const hr of hydratedRefs) {
    for (const r of hr.roots) {
      if (!uniqueTopicRoots.has(r.root)) {
        uniqueTopicRoots.set(r.root, { root: r.root, slug: r.slug, meaningBn: r.meaningBn });
      }
    }
  }
  const glossaryChips = Array.from(uniqueTopicRoots.values()).slice(0, 18);

  return (
    <div className="mx-auto w-full max-w-6xl px-3 sm:px-4 py-4 sm:py-6">
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_280px] gap-6 items-start">
        <div className="space-y-6 min-w-0">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">{lang === "en" ? "Home" : "হোম"}</Link>
            <span>/</span>
            <Link to="/topics" className="hover:text-primary">{lang === "en" ? "Topics" : "বিষয়ভিত্তিক কুরআন"}</Link>
            <span>/</span>
            <span className="font-semibold text-foreground">{lang === "en" ? topic.title_en : topic.title_bn}</span>
          </nav>

          {/* Hero */}
          <header className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-card p-5 sm:p-7 shadow-sm space-y-3">
            <PageHeroBackground alt={topic.title_bn} fadeBottom />
            <div className="relative z-10 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f5c4d]/10 dark:bg-white/10 border border-[#0f5c4d]/30 dark:border-[#e0ceba]/30 px-3 py-0.5 text-xs font-bold text-[#0f5c4d] dark:text-[#e0ceba]">
                <Sparkles className="size-3.5" />
                <span>{lang === "en" ? topic.category_en : topic.category_bn}</span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold font-serif text-foreground leading-snug">
                {lang === "en" ? topic.title_en : topic.title_bn}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {lang === "en" ? topic.description_en : topic.description_bn}
              </p>
            </div>
          </header>

          {/* Verses with Direct Contextual Links */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold font-serif text-foreground border-b border-border/60 pb-2 flex items-center gap-2">
              <BookOpen className="size-4 text-primary" />
              <span>
                {lang === "en"
                  ? `Relevant Quranic Verses & Scientific Insights (${hydratedRefs.length})`
                  : `প্রাসঙ্গিক কুরআনিক আয়াত ও বৈজ্ঞানিক ব্যাখ্যা (${toBnDigits(hydratedRefs.length)}টি)`}
              </span>
            </h2>

            {hydratedRefs.map((item) => (
              <article
                key={`${item.surah}:${item.ayah}`}
                className="rounded-2xl border border-border/80 bg-card/90 p-5 space-y-3 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/surah/$id/$ayah"
                      params={{ id: item.sParam, ayah: String(item.ayah) }}
                      className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                    >
                      <span>
                        {lang === "en"
                          ? `Surah ${item.surahNameEn} (${item.surah}:${item.ayah})`
                          : `সূরা ${item.surahNameBn} (${toBnDigits(item.surah)}:${toBnDigits(item.ayah)})`}
                      </span>
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                    {item.metaBn && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                        {item.metaBn}
                      </span>
                    )}
                  </div>

                  <Link
                    to="/surah/$id"
                    params={{ id: item.sParam }}
                    className="text-xs text-muted-foreground hover:text-primary"
                  >
                    {lang === "en" ? "Read Full Surah →" : "সম্পূর্ণ সূরা পড়ুন →"}
                  </Link>
                </div>

                {item.arabicText && (
                  <p dir="rtl" lang="ar" className="arabic text-2xl sm:text-[26px] leading-loose text-right font-serif text-foreground">
                    {item.arabicText}
                  </p>
                )}

                {item.transliteration && (
                  <p className="text-xs sm:text-sm text-muted-foreground italic leading-relaxed">
                    {item.transliteration}
                  </p>
                )}

                {item.translationBn && (
                  <p className="text-sm text-foreground/95 leading-relaxed">
                    <span className="font-bold mr-1 text-primary">
                      {lang === "en" ? "Standard Meaning (BN):" : "প্রচলিত অর্থ:"}
                    </span>
                    {item.translationBn}
                  </p>
                )}

                {item.scientificBn && item.scientificBn !== "—" && (
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5 text-sm text-foreground/95 leading-relaxed">
                    <span className="font-bold text-emerald-700 dark:text-emerald-300 block mb-1 text-xs">
                      {lang === "en"
                        ? "Scientific Translation:"
                        : "আধুনিক বিজ্ঞানভিত্তিক অনুবাদ (Scientific Translation):"}
                    </span>
                    {item.scientificBn}
                  </div>
                )}

                {item.roots.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                    <span className="text-muted-foreground font-semibold">
                      {lang === "en" ? "Verse Root Words:" : "আয়াতের শব্দমূল:"}
                    </span>
                    {item.roots.map((r) => (
                      <Link
                        key={`topic-root-${item.surah}-${item.ayah}-${r.root}`}
                        to="/dictionary/$slug"
                        params={{ slug: r.slug }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-border/70 bg-background/70 hover:border-primary/50 hover:text-primary"
                      >
                        <span className="arabic font-bold text-primary">{r.root}</span>
                        {r.meaningBn && (
                          <span className="text-[11px] text-muted-foreground truncate max-w-[120px]">
                            ({r.meaningBn})
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </section>

          {/* Glossary Terms Strip */}
          {glossaryChips.length > 0 && (
            <section className="rounded-2xl border border-border/80 bg-card/85 p-5 space-y-3">
              <h2 className="text-sm sm:text-base font-bold text-foreground">
                {lang === "en"
                  ? "Related Quranic Terminology & Root Words"
                  : "এই অধ্যায়ের সম্পর্কিত কুরআনিক পরিভাষা ও শব্দমূল অভিধান"}
              </h2>
              <div className="flex flex-wrap gap-2">
                {glossaryChips.map((g) => (
                  <Link
                    key={g.root}
                    to="/dictionary/$slug"
                    params={{ slug: g.slug }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/70 bg-background/70 hover:border-primary/50 hover:text-primary text-xs font-medium"
                  >
                    <span className="arabic text-base font-bold text-primary">{g.root}</span>
                    {g.meaningBn && <span className="text-muted-foreground">· {g.meaningBn}</span>}
                    <ArrowUpRight className="size-3 opacity-60" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <FileText className="size-4 text-primary" />
                <span>{lang === "en" ? "Related Research Articles" : "সম্পর্কিত গবেষণামূলক আর্টিকেল"}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedArticles.map((art) => (
                  <ArticleCard
                    key={art.slug}
                    article={art}
                    lang={lang}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Prev / Next Topic Hub */}
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border/60">
            {prevTopic ? (
              <Link
                to="/topics/$slug"
                params={{ slug: prevTopic.id }}
                className="flex items-center gap-3 p-3.5 rounded-2xl border border-border/80 bg-card/90 hover:border-primary/50 transition-all"
              >
                <ArrowLeft className="size-4 text-primary shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground">
                    {lang === "en" ? "Previous Topic" : "পূর্ববর্তী বিষয়"}
                  </p>
                  <p className="text-sm font-bold text-foreground truncate">
                    {lang === "en" && prevTopic.title_en ? prevTopic.title_en : prevTopic.title_bn}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextTopic ? (
              <Link
                to="/topics/$slug"
                params={{ slug: nextTopic.id }}
                className="flex items-center justify-end gap-3 p-3.5 rounded-2xl border border-border/80 bg-card/90 hover:border-primary/50 text-right transition-all"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground">
                    {lang === "en" ? "Next Topic" : "পরবর্তী বিষয়"}
                  </p>
                  <p className="text-sm font-bold text-foreground truncate">
                    {lang === "en" && nextTopic.title_en ? nextTopic.title_en : nextTopic.title_bn}
                  </p>
                </div>
                <ArrowRight className="size-4 text-primary shrink-0" />
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </div>

        <div className="w-full xl:sticky xl:top-24 space-y-4">
          <PopularLinksBlock lang={lang} variant="sidebar" activePath={`/topics/${topic.id}`} />
          <div className="rounded-2xl border border-border/80 bg-card/90 p-4 space-y-2 text-xs">
            <Link
              to="/topics"
              className="flex items-center justify-between px-2.5 py-2 rounded-xl border border-border/60 bg-background/60 hover:border-primary/40 hover:text-primary font-medium"
            >
              <span>{lang === "en" ? "All 23 Thematic Hubs" : "সকল ২৩টি বিষয়ভিত্তিক হাব"}</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link
              to="/dictionary"
              className="flex items-center justify-between px-2.5 py-2 rounded-xl border border-border/60 bg-background/60 hover:border-primary/40 hover:text-primary font-medium"
            >
              <span>শব্দমূল অভিধান (১,৬৪২+)</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

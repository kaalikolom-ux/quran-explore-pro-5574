import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Microscope,
  Sparkles,
} from "lucide-react";
import { loadDictionaryTermForRoute } from "@/lib/quranSsrData";
import {
  getDictionaryCanonicalUrl,
  getSurahPath,
  resolveCanonicalDictionarySlug,
  toBnDigits,
} from "@/lib/quranSlugs";
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seoSchema";
import { SURAH_META_MAP } from "@/lib/surahMeta";
import { usePrefs } from "@/lib/prefs";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { PopularLinksBlock } from "@/components/PopularLinksBlock";

export const Route = createFileRoute("/dictionary/$slug")({
  beforeLoad: ({ params }) => {
    const resolved = resolveCanonicalDictionarySlug(params.slug);
    if (resolved && resolved !== params.slug) {
      throw redirect({
        to: "/dictionary/$slug",
        params: { slug: resolved },
        replace: true,
      });
    }
  },
  loader: async ({ params }) => {
    const data = await loadDictionaryTermForRoute(params.slug);
    if (!data) {
      throw notFound();
    }
    if (!data.isCanonical && data.canonicalSlug !== params.slug) {
      throw redirect({
        to: "/dictionary/$slug",
        params: { slug: data.canonicalSlug },
        replace: true,
      });
    }
    return data;
  },
  head: ({ loaderData, params }) => {
    const entry = loaderData?.entry;
    const slug = loaderData?.canonicalSlug || params.slug;
    const canonicalUrl = getDictionaryCanonicalUrl(slug);
    const rootDisplay = entry?.root_formatted || entry?.root || slug;
    const meanings = entry?.primary_meanings_bn || "কুরআনিক পরিভাষা ও শব্দমূল";
    const sampleTr = entry?.derived_words?.[0]?.transliteration || "";
    const occBn = entry ? toBnDigits(entry.total_occurrences) : "";

    const title = entry
      ? `কুরআনিক শব্দমূল ${rootDisplay}${sampleTr ? ` (${sampleTr})` : ""} — ${meanings} | কুরআন অন্বেষা`
      : `কুরআনিক শব্দমূল অভিধান | কুরআন অন্বেষা`;

    const description = entry
      ? `পবিত্র কুরআনে আরবি মূলধাতু "${rootDisplay}"-এর ${occBn}টি ব্যবহার, গঠিত শব্দরূপ, ব্যাকরণ, অর্থ (${meanings}) ও সংশ্লিষ্ট আয়াতের বৈজ্ঞানিক ব্যাখ্যা পড়ুন।`
      : "কুরআনিক আরবি শব্দমূল, ব্যুৎপত্তি ও বাংলা অর্থ পড়ুন।";

    const breadcrumb = buildBreadcrumbSchema([
      { name: "হোম", url: `${SITE_URL}/` },
      { name: "শব্দমূল অভিধান", url: `${SITE_URL}/dictionary` },
      { name: `${rootDisplay} (${meanings})`, url: canonicalUrl },
    ]);

    const creativeWork = buildCreativeWorkSchema({
      url: canonicalUrl,
      name: `শব্দমূল ${rootDisplay} — ${meanings}`,
      headline: title,
      description,
      inLanguage: "bn",
      isPartOfUrl: `${SITE_URL}/dictionary`,
      keywords: [
        rootDisplay,
        entry?.root || "",
        sampleTr,
        meanings,
        "Arabic Root Word",
        "কুরআনিক শব্দকোষ",
        "কুরআন অন্বেষা",
      ].filter(Boolean),
      ...(entry
        ? {
            about: [
              {
                "@type": "DefinedTerm",
                name: `${rootDisplay} (${meanings})`,
                description,
              },
            ],
          }
        : {}),
    });

    return {
      meta: [
        { title },
        { name: "description", content: description },
        {
          name: "keywords",
          content: `${rootDisplay}, ${entry?.root || ""}, ${sampleTr}, ${meanings}, Arabic root lexicon, কুরআনিক শব্দকোষ, কুরআন অন্বেষা`,
        },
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
  component: DictionaryTermPage,
});

function DictionaryTermPage() {
  const data = Route.useLoaderData();
  const { lang } = usePrefs();
  const { entry, canonicalSlug, scientificNotes, prevTerm, nextTerm, sampleVerses } = data;
  const allAyahRefs = Array.isArray(entry.all_ayahs) ? entry.all_ayahs.slice(0, 80) : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-3 sm:px-4 py-4 sm:py-6">
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_280px] gap-6 items-start">
        <div className="space-y-6 min-w-0">
          {/* Breadcrumb Trail */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              {lang === "en" ? "Home" : "হোম"}
            </Link>
            <span>/</span>
            <Link to="/dictionary" className="hover:text-primary">
              {lang === "en" ? "Dictionary" : "শব্দমূল অভিধান"}
            </Link>
            <span>/</span>
            <span className="font-semibold text-foreground arabic text-sm">
              {entry.root_formatted || entry.root}
            </span>
          </nav>

          {/* Hero Section */}
          <header className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-card p-5 sm:p-7 shadow-sm space-y-4">
            <PageHeroBackground alt={`শব্দমূল ${entry.root_formatted || entry.root}`} fadeBottom />
            <div className="relative z-10 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0f5c4d]/10 dark:bg-white/10 border border-[#0f5c4d]/30 dark:border-[#e0ceba]/30 px-3 py-0.5 font-bold text-[#0f5c4d] dark:text-[#e0ceba]">
                  <BookOpen className="size-3.5" />
                  <span>{lang === "en" ? "Quranic Arabic Root Word" : "কুরআনিক আরবি মূলধাতু (Root Word)"}</span>
                </span>
                <span className="rounded-full bg-primary/10 text-primary px-3 py-0.5 font-bold">
                  {lang === "en" ? `Total occurrences: ${entry.total_occurrences}` : `মোট ব্যবহার: ${toBnDigits(entry.total_occurrences)} বার`}
                </span>
                <span className="rounded-full bg-muted px-3 py-0.5 font-medium text-foreground">
                  {lang === "en" ? `Appears in ${entry.ayahs_count} verses` : `${toBnDigits(entry.ayahs_count)}টি আয়াতে উপস্থিত`}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-serif flex items-center gap-3 flex-wrap">
                    <span className="arabic text-4xl sm:text-5xl text-primary tracking-wider">
                      {entry.root_formatted || entry.root}
                    </span>
                    <span className="text-lg sm:text-2xl text-foreground/90 font-sans">
                      — {entry.primary_meanings_bn || (lang === "en" ? "Quranic Term" : "কুরআনিক পরিভাষা")}
                    </span>
                  </h1>
                </div>
              </div>

              {entry.grammar_types && entry.grammar_types.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-xs font-semibold text-muted-foreground mr-1">
                    {lang === "en" ? "Grammar forms:" : "ব্যাকরণিক রূপ:"}
                  </span>
                  {entry.grammar_types.map((g, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-md border border-border/70 bg-background/80 text-foreground"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* Scientific & Contextual Analysis from D1 */}
          {scientificNotes.length > 0 && (
            <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-5 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
                <Microscope className="size-4" />
                <h2>{lang === "en" ? "Scientific & Contextual Terminology Analysis" : "বিজ্ঞানভিত্তিক ও সমসাময়িক পরিভাষা বিশ্লেষণ (Scientific Analysis)"}</h2>
              </div>
              <div className="space-y-3">
                {scientificNotes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-emerald-500/20 bg-card/80 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-foreground">
                        {note.title_bn || note.meaning_bn || entry.root_formatted}
                      </h3>
                      {note.surah && note.ayah ? (
                        <Link
                          to="/surah/$id/$ayah"
                          params={{
                            id: `${note.surah}-${SURAH_META_MAP[note.surah]?.name_en.toLowerCase().replace(/['’`]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || ""}`,
                            ayah: String(note.ayah),
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                        >
                          <span>
                            {lang === "en"
                              ? `${SURAH_META_MAP[note.surah]?.name_en} (${note.surah}:${note.ayah})`
                              : `${SURAH_META_MAP[note.surah]?.name_bn} (${toBnDigits(note.surah)}:${toBnDigits(note.ayah)})`}
                          </span>
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      ) : null}
                    </div>
                    {note.meaning_bn && (
                      <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
                        {note.meaning_bn}
                      </p>
                    )}
                    {note.details_bn && (
                      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                        {note.details_bn}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Derived Words */}
          {entry.derived_words && entry.derived_words.length > 0 && (
            <section className="rounded-2xl border border-border/80 bg-card/90 p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border/50 pb-2.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-primary" />
                  <h2 className="text-base font-bold text-foreground">
                    {lang === "en"
                      ? `Derived Word Forms in the Quran (${entry.derived_words.length})`
                      : `কুরআনে ব্যবহৃত গঠিত শব্দরূপসমূহ (${toBnDigits(entry.derived_words.length)}টি)`}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {entry.derived_words.slice(0, 24).map((w, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border/70 bg-background/70 p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="arabic text-xl font-bold text-foreground block">
                          {w.text_uthmani}
                        </span>
                        {w.transliteration && (
                          <span className="text-xs font-mono text-muted-foreground">
                            {w.transliteration}
                          </span>
                        )}
                      </div>
                      {w.count ? (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-muted text-foreground">
                          {lang === "en" ? `${w.count}x` : `${toBnDigits(w.count)} বার`}
                        </span>
                      ) : null}
                    </div>
                    {w.pronunciation_bn && (
                      <p className="text-xs font-semibold text-[#b88e58] dark:text-[#ecd599]">
                        {lang === "en" ? "Pronunciation:" : "উচ্চারণ:"} {w.pronunciation_bn}
                      </p>
                    )}
                    {w.meaning_bn && (
                      <p className="text-xs sm:text-sm text-foreground/90 font-medium">
                        {lang === "en" ? "Meaning:" : "অর্থ:"} {w.meaning_bn}
                      </p>
                    )}
                    {w.sampleAyahs && w.sampleAyahs.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {w.sampleAyahs.slice(0, 4).map((sRef, i) => {
                          const sPath = getSurahPath(sRef.surah).replace("/surah/", "");
                          return (
                            <Link
                              key={i}
                              to="/surah/$id/$ayah"
                              params={{ id: sPath, ayah: String(sRef.ayah) }}
                              className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md border border-border/70 bg-card hover:border-primary/50 hover:text-primary text-[11px] font-semibold"
                            >
                              <span>{sRef.surah}:{sRef.ayah}</span>
                              <ArrowUpRight className="size-2.5" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Contextual Sample Verses */}
          {sampleVerses.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-foreground border-b border-border/60 pb-2">
                {lang === "en"
                  ? "Key Verses Containing This Root Word"
                  : "এই শব্দমূল সম্বলিত প্রধান আয়াত ও অনুবাদ"}
              </h2>
              <div className="space-y-3">
                {sampleVerses.map((sv) => {
                  const sParam = getSurahPath(sv.surah).replace("/surah/", "");
                  return (
                    <article
                      key={`${sv.surah}:${sv.ayah}`}
                      className="rounded-2xl border border-border/80 bg-card/90 p-4 sm:p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-2">
                        <Link
                          to="/surah/$id/$ayah"
                          params={{ id: sParam, ayah: String(sv.ayah) }}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline"
                        >
                          <span>
                            {lang === "en"
                              ? `Surah ${SURAH_META_MAP[sv.surah]?.name_en || sv.surah} (${sv.surah}:${sv.ayah})`
                              : `সূরা ${sv.surahNameBn} (${toBnDigits(sv.surah)}:${toBnDigits(sv.ayah)})`}
                          </span>
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                        <Link
                          to="/surah/$id"
                          params={{ id: sParam }}
                          className="text-[11px] text-muted-foreground hover:text-primary"
                        >
                          {lang === "en" ? "Read Full Surah →" : "সম্পূর্ণ সূরা পড়ুন →"}
                        </Link>
                      </div>
                      {sv.arabicText && (
                        <p dir="rtl" lang="ar" className="arabic text-xl sm:text-2xl text-right font-serif leading-loose text-foreground">
                          {sv.arabicText}
                        </p>
                      )}
                      {sv.translationBn && (
                        <p className="text-xs sm:text-sm text-foreground/95 leading-relaxed">
                          {sv.translationBn}
                        </p>
                      )}
                      {sv.scientificBn && sv.scientificBn !== "—" && (
                        <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 bg-emerald-500/5 rounded-xl p-2.5 border border-emerald-500/20 leading-relaxed">
                          <span className="font-bold mr-1">
                            {lang === "en" ? "Scientific Translation:" : "বৈজ্ঞানিক অনুবাদ:"}
                          </span>
                          {sv.scientificBn}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Complete Verses Index */}
          {allAyahRefs.length > 0 && (
            <section className="rounded-2xl border border-border/80 bg-card/85 p-4 sm:p-5 space-y-3">
              <h2 className="text-sm font-bold text-foreground">
                {lang === "en"
                  ? `All Occurrences Index (${entry.ayahs_count} verses)`
                  : `সকল প্রাসঙ্গিক আয়াতের লিংক (${toBnDigits(entry.ayahs_count)}টি আয়াত)`}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {allAyahRefs.map(([sId, aNum]) => {
                  const sParam = getSurahPath(sId).replace("/surah/", "");
                  return (
                    <Link
                      key={`all-ref-${sId}:${aNum}`}
                      to="/surah/$id/$ayah"
                      params={{ id: sParam, ayah: String(aNum) }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border/70 bg-background/70 hover:border-primary/50 hover:text-primary text-xs font-semibold transition-colors"
                    >
                      <span>
                        {lang === "en"
                          ? `${SURAH_META_MAP[sId]?.name_en || sId} ${sId}:${aNum}`
                          : `${SURAH_META_MAP[sId]?.name_bn || sId} ${toBnDigits(sId)}:${toBnDigits(aNum)}`}
                      </span>
                      <ArrowUpRight className="size-3 opacity-60" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Prev / Next Term Navigation */}
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border/60">
            {prevTerm ? (
              <Link
                to="/dictionary/$slug"
                params={{ slug: prevTerm.slug }}
                className="flex items-center gap-3 p-3.5 rounded-2xl border border-border/80 bg-card/90 hover:border-primary/50 transition-all"
              >
                <ArrowLeft className="size-4 text-primary shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground">
                    {lang === "en" ? "Previous Root Term" : "পূর্ববর্তী শব্দমূল"}
                  </p>
                  <p className="text-sm font-bold text-foreground truncate">
                    <span className="arabic mr-1.5 text-primary">{prevTerm.root}</span>
                    {prevTerm.meaning_bn || ""}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextTerm ? (
              <Link
                to="/dictionary/$slug"
                params={{ slug: nextTerm.slug }}
                className="flex items-center justify-end gap-3 p-3.5 rounded-2xl border border-border/80 bg-card/90 hover:border-primary/50 text-right transition-all"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground">
                    {lang === "en" ? "Next Root Term" : "পরবর্তী শব্দমূল"}
                  </p>
                  <p className="text-sm font-bold text-foreground truncate">
                    <span className="arabic mr-1.5 text-primary">{nextTerm.root}</span>
                    {nextTerm.meaning_bn || ""}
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
          <PopularLinksBlock
            lang={lang}
            variant="sidebar"
            activePath={`/dictionary/${canonicalSlug}`}
          />
          <div className="rounded-2xl border border-border/80 bg-card/90 p-4 space-y-2 text-xs">
            <p className="font-bold text-foreground">
              {lang === "en" ? "Dictionary & Topic Explorer" : "অভিধান ও বিষয়ভিত্তিক অন্বেষা"}
            </p>
            <Link
              to="/dictionary"
              className="flex items-center justify-between px-2.5 py-2 rounded-xl border border-border/60 bg-background/60 hover:border-primary/40 hover:text-primary font-medium"
            >
              <span>{lang === "en" ? "All Root Words (1,642+)" : "সকল শব্দমূল (১,৬৪২+)"}</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link
              to="/topics"
              className="flex items-center justify-between px-2.5 py-2 rounded-xl border border-border/60 bg-background/60 hover:border-primary/40 hover:text-primary font-medium"
            >
              <span>বিজ্ঞান ও বিষয়ভিত্তিক হাব</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

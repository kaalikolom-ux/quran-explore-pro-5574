import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Sparkles, BookOpen } from "lucide-react";
import { QURAN_THEMATIC_DATABASE } from "@/lib/quranThematicData";
import { getAyahPath, toBnDigits } from "@/lib/quranSlugs";
import {
  buildBreadcrumbSchema,
  buildCollectionSchema,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seoSchema";
import { usePrefs } from "@/lib/prefs";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { PopularLinksBlock } from "@/components/PopularLinksBlock";

const CANONICAL_URL = `${SITE_URL}/topics`;
const PAGE_TITLE =
  "কুরআনের বিষয়ভিত্তিক ও বিজ্ঞানভিত্তিক অধ্যায়সমূহ (Topic Hubs) | কুরআন অন্বেষা";
const PAGE_DESC =
  "মহাবিশ্ব সম্প্রসারণ, বিগ ব্যাং, ভ্রূণতত্ত্ব, পর্বতের ভূমিকা, সমুদ্রের অদৃশ্য প্রাচীর, লোহার উৎপত্তি, পরিবার ও জীবনব্যবস্থাসহ ২৩টি কুরআনিক থিম্যাটিক হাব এবং আয়াত-শব্দমূল বিশ্লেষণ।";

export const Route = createFileRoute("/topics/")({
  head: () => {
    const breadcrumb = buildBreadcrumbSchema([
      { name: "হোম", url: `${SITE_URL}/` },
      { name: "বিষয়ভিত্তিক কুরআন", url: CANONICAL_URL },
    ]);
    const collection = buildCollectionSchema({
      url: CANONICAL_URL,
      name: PAGE_TITLE,
      description: PAGE_DESC,
      items: QURAN_THEMATIC_DATABASE.map((t) => ({
        name: t.title_bn,
        url: `${SITE_URL}/topics/${t.id}`,
        description: t.description_bn,
      })),
    });

    return {
      meta: [
        { title: PAGE_TITLE },
        { name: "description", content: PAGE_DESC },
        {
          name: "keywords",
          content:
            "মহাবিশ্ব সম্প্রসারণ, বিগ ব্যাং, ভ্রূণতত্ত্ব, কুরআন ও বিজ্ঞান, বিষয়ভিত্তিক কুরআন, Quran Topic Hubs, কুরআন অন্বেষা",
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
  component: TopicsDirectoryPage,
});

function TopicsDirectoryPage() {
  const { lang } = usePrefs();

  const grouped = QURAN_THEMATIC_DATABASE.reduce<Record<string, typeof QURAN_THEMATIC_DATABASE>>(
    (acc, topic) => {
      const cat = lang === "en" ? topic.category_en : topic.category_bn;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(topic);
      return acc;
    },
    {}
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <header className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-card px-5 py-6 sm:px-8 sm:py-8 shadow-sm">
        <PageHeroBackground alt="কুরআনের বিষয়ভিত্তিক ও বিজ্ঞানভিত্তিক অধ্যায়" fadeBottom />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5c4d]/30 bg-[#0f5c4d]/10 px-3 py-0.5 text-xs font-bold text-[#0f5c4d] dark:border-[#e0ceba]/30 dark:bg-white/10 dark:text-[#e0ceba]">
            <Compass className="size-3.5" />
            <span>
              {lang === "en"
                ? `${QURAN_THEMATIC_DATABASE.length} Thematic Hubs`
                : `মোট ${toBnDigits(QURAN_THEMATIC_DATABASE.length)}টি বিষয়ভিত্তিক ও বৈজ্ঞানিক হাব`}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-foreground">
            {lang === "en"
              ? "Thematic & Scientific Quranic Topic Hubs"
              : "কুরআনের বিষয়ভিত্তিক ও বিজ্ঞানভিত্তিক জ্ঞানভাণ্ডার"}
          </h1>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {lang === "en"
              ? "Explore curated thematic Quranic guides with direct links to word-by-word verse translations, Arabic root lexicon terms, and research articles."
              : "মহাবিশ্ব সম্প্রসারণ, বিগ ব্যাং, ভ্রূণতত্ত্ব, ভূতত্ত্ব, সমুদ্রবিজ্ঞান ও জীবনব্যবস্থার মূলনীতিসমূহের প্রাসঙ্গিক আয়াত, আরবি শব্দমূল এবং আধুনিক বৈজ্ঞানিক ব্যাখ্যা পড়ুন।"}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              to="/articles/topics"
              search={{}}
              className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary hover:bg-primary/15"
            >
              <BookOpen className="size-3.5" />
              <span>{lang === "en" ? "Explore Research Topics ↗" : "গবেষণামূলক আর্টিকেল টপিকস ↗"}</span>
            </Link>
            <Link
              to="/dictionary"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3.5 py-1.5 text-xs font-semibold hover:border-primary/40 hover:text-primary"
            >
              <Sparkles className="size-3.5 text-primary" />
              <span>{lang === "en" ? "Root Dictionary (1,642+)" : "শব্দমূল অভিধান (১,৬৪২+)"}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_280px] gap-6 items-start">
        <div className="space-y-8 min-w-0">
          {Object.entries(grouped).map(([category, items]) => (
            <section key={category} className="space-y-3">
              <h2 className="text-lg font-bold font-serif text-foreground border-b border-border/60 pb-2">
                {category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {items.map((topic) => (
                  <div
                    key={topic.id}
                    className="rounded-2xl border border-border/80 bg-card/90 p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-primary/50 hover:shadow-md transition-all"
                  >
                    <div className="space-y-1.5">
                      <Link
                        to="/topics/$slug"
                        params={{ slug: topic.id }}
                        className="text-base font-bold font-serif text-foreground hover:text-primary transition-colors block"
                      >
                        {lang === "en" ? topic.title_en : topic.title_bn}
                      </Link>
                      <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                        {lang === "en" ? topic.description_en : topic.description_bn}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/40">
                      <div className="flex flex-wrap gap-1">
                        {topic.references.slice(0, 3).map((r) => {
                          const firstAyah = r.ayahs?.[0] || 1;
                          const ayahPath = getAyahPath(r.surah, firstAyah);
                          const [, , sParam, aParam] = ayahPath.split("/");
                          return (
                            <Link
                              key={`${topic.id}-${r.surah}-${firstAyah}`}
                              to="/surah/$id/$ayah"
                              params={{ id: sParam || "1-al-fatihah", ayah: aParam || "1" }}
                              className="px-2 py-0.5 rounded-md border border-border/70 bg-background/70 hover:border-primary/50 hover:text-primary text-[11px] font-semibold"
                            >
                              {r.ayah_range}
                            </Link>
                          );
                        })}
                      </div>

                      <Link
                        to="/topics/$slug"
                        params={{ slug: topic.id }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline shrink-0"
                      >
                        <span>{lang === "en" ? "Explore Hub" : "হাব পড়ুন"}</span>
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="w-full xl:sticky xl:top-24 space-y-4">
          <PopularLinksBlock lang={lang} variant="sidebar" activePath="/topics" />
        </div>
      </div>
    </div>
  );
}

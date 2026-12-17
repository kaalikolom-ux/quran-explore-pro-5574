import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { SurahReaderClient, type SurahData } from "@/components/SurahReaderClient";
import {
  buildSurahSeoMeta,
  getSurahCanonicalUrl,
  parseAyahParam,
  parseSurahParam,
  toBnDigits,
} from "@/lib/quranSlugs";
import { loadSurahForRoute, trimSurahForSsrPayload } from "@/lib/quranSsrData";
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seoSchema";
import { SURAH_META_MAP } from "@/lib/surahMeta";

type SurahSearchParams = {
  ayah?: number | undefined;
};

export const Route = createFileRoute("/surah/$id/")({
  validateSearch: (search: Record<string, unknown>): SurahSearchParams => ({
    ayah: search["ayah"] ? Number(search["ayah"]) : undefined,
  }),
  beforeLoad: ({ params, search }) => {
    const parsed = parseSurahParam(params.id);
    if (!parsed) {
      throw notFound();
    }
    if (search.ayah) {
      const parsedAyah = parseAyahParam(parsed.surahId, search.ayah);
      if (parsedAyah) {
        throw redirect({
          to: "/surah/$id/$ayah",
          params: {
            id: parsed.canonicalParam,
            ayah: String(parsedAyah.ayahNum),
          },
          replace: true,
        });
      }
    }
    if (!parsed.isCanonical) {
      throw redirect({
        to: "/surah/$id",
        params: { id: parsed.canonicalParam },
        replace: true,
      });
    }
    return { surahId: parsed.surahId, canonicalParam: parsed.canonicalParam };
  },
  loader: async ({ params }) => {
    const parsed = parseSurahParam(params.id);
    if (!parsed) {
      throw notFound();
    }
    const rawSurahData = await loadSurahForRoute(parsed.surahId);
    const surahData = trimSurahForSsrPayload(rawSurahData, 12);
    return {
      surahId: parsed.surahId,
      canonicalParam: parsed.canonicalParam,
      surahData,
    };
  },
  head: ({ params }) => {
    const parsed = parseSurahParam(params.id);
    const sId = parsed?.surahId || 1;
    const meta = (SURAH_META_MAP[sId] || SURAH_META_MAP[1])!;
    const seo = buildSurahSeoMeta(sId);
    const canonicalUrl = getSurahCanonicalUrl(sId);
    const sIdBn = toBnDigits(sId);

    const breadcrumbSchema = buildBreadcrumbSchema([
      { name: "হোম", url: `${SITE_URL}/` },
      { name: "সূরাসমূহ", url: `${SITE_URL}/#surahs` },
      { name: `সূরা ${meta.name_bn} (${meta.name_en})`, url: canonicalUrl },
    ]);

    const creativeWorkSchema = buildCreativeWorkSchema({
      url: canonicalUrl,
      name: `সূরা ${meta.name_bn} (${meta.name_en})`,
      headline: seo.title,
      alternativeHeadline: `سورة ${meta.name_ar} — Surah ${meta.name_en}`,
      description: seo.description,
      inLanguage: "bn",
      keywords: [
        `সূরা ${meta.name_bn}`,
        `Surah ${meta.name_en}`,
        `সূরা ${sIdBn}`,
        `Surah ${sId}`,
        "শব্দে শব্দে কুরআন",
        "বৈজ্ঞানিক অনুবাদ",
        "Scientific Translation",
        "কুরআন অন্বেষা",
      ],
    });

    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        {
          name: "keywords",
          content: `সূরা ${meta.name_bn}, Surah ${meta.name_en}, সূরা ${sIdBn}, Surah ${sId}, বাংলা উচ্চারণ, শব্দে শব্দে অর্থ, বৈজ্ঞানিক অনুবাদ, কুরআন অন্বেষা`,
        },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:title", content: seo.ogTitle },
        { property: "og:description", content: seo.description },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { property: "og:image:secure_url", content: DEFAULT_OG_IMAGE },
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: seo.ogTitle },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: seo.ogTitle },
        { name: "twitter:description", content: seo.description },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([breadcrumbSchema, creativeWorkSchema]),
        },
      ],
    };
  },
  component: SurahHubPage,
});

function SurahHubPage() {
  const { surahId, surahData } = Route.useLoaderData();
  const search = Route.useSearch();
  return (
    <SurahReaderClient
      surahId={surahId}
      targetAyah={search.ayah}
      initialSurahData={(surahData as unknown as SurahData) || undefined}
    />
  );
}

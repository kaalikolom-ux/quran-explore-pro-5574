import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { SurahReaderClient, type SurahData } from "@/components/SurahReaderClient";
import {
  buildAyahSeoMeta,
  getAyahCanonicalUrl,
  getSurahCanonicalUrl,
  parseAyahParam,
  parseSurahParam,
  toBnDigits,
} from "@/lib/quranSlugs";
import { extractArabicVerseText, loadSingleAyahForRoute } from "@/lib/quranSsrData";
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seoSchema";
import { SURAH_META_MAP } from "@/lib/surahMeta";

export const Route = createFileRoute("/surah/$id/$ayah")({
  beforeLoad: ({ params }) => {
    const parsedSurah = parseSurahParam(params.id);
    if (!parsedSurah) {
      throw notFound();
    }
    const parsedAyah = parseAyahParam(parsedSurah.surahId, params.ayah);
    if (!parsedAyah) {
      throw notFound();
    }
    if (!parsedSurah.isCanonical || !parsedAyah.isCanonical) {
      throw redirect({
        to: "/surah/$id/$ayah",
        params: {
          id: parsedSurah.canonicalParam,
          ayah: String(parsedAyah.ayahNum),
        },
        replace: true,
      });
    }
    return {
      surahId: parsedSurah.surahId,
      ayahNum: parsedAyah.ayahNum,
      canonicalParam: parsedSurah.canonicalParam,
    };
  },
  loader: async ({ params }) => {
    const parsedSurah = parseSurahParam(params.id);
    if (!parsedSurah) throw notFound();
    const parsedAyah = parseAyahParam(parsedSurah.surahId, params.ayah);
    if (!parsedAyah) throw notFound();

    const data = await loadSingleAyahForRoute(parsedSurah.surahId, parsedAyah.ayahNum);
    if (!data) {
      throw notFound();
    }
    return data;
  },
  head: ({ params, loaderData }) => {
    const parsedSurah = parseSurahParam(params.id);
    const sId = parsedSurah?.surahId || 1;
    const parsedAyah = parseAyahParam(sId, params.ayah);
    const aNum = parsedAyah?.ayahNum || 1;

    const meta = (SURAH_META_MAP[sId] || SURAH_META_MAP[1])!;
    const seo = buildAyahSeoMeta(sId, aNum);
    const canonicalUrl = getAyahCanonicalUrl(sId, aNum);
    const surahCanonicalUrl = getSurahCanonicalUrl(sId);
    const ayahBn = toBnDigits(aNum);

    const ayahObj = (loaderData as any)?.ayah;
    const arabicSnippet = extractArabicVerseText(ayahObj);

    const breadcrumbSchema = buildBreadcrumbSchema([
      { name: "হোম", url: `${SITE_URL}/` },
      { name: `সূরা ${meta.name_bn} (${meta.name_en})`, url: surahCanonicalUrl },
      { name: `আয়াত ${ayahBn} (${sId}:${aNum})`, url: canonicalUrl },
    ]);

    const creativeWorkSchema = buildCreativeWorkSchema({
      url: canonicalUrl,
      name: `সূরা ${meta.name_bn} আয়াত ${ayahBn} (${sId}:${aNum})`,
      headline: seo.title,
      alternativeHeadline: `Surah ${meta.name_en} Ayah ${aNum} (${sId}:${aNum})`,
      description: seo.description,
      inLanguage: "bn",
      isPartOfUrl: surahCanonicalUrl,
      ...(arabicSnippet ? { text: arabicSnippet } : {}),
      keywords: [
        `সূরা ${meta.name_bn} আয়াত ${ayahBn}`,
        `${sId}:${aNum}`,
        `Surah ${meta.name_en} ${sId}:${aNum}`,
        "শব্দে শব্দে অর্থ",
        "শব্দমূল",
        "বৈজ্ঞানিক অনুবাদ",
        "কুরআন অন্বেষা",
      ],
    });

    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        {
          name: "keywords",
          content: `সূরা ${meta.name_bn} আয়াত ${ayahBn}, ${sId}:${aNum}, Surah ${meta.name_en} ${sId}:${aNum}, শব্দে শব্দে অর্থ, আরবি শব্দমূল, বৈজ্ঞানিক অনুবাদ, কুরআন অন্বেষা`,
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
  component: SingleAyahPage,
});

function SingleAyahPage() {
  const data = Route.useLoaderData();
  const initialSurahData: SurahData = {
    surah: data.surahId,
    ayahs: [data.ayah],
  };

  return (
    <SurahReaderClient
      surahId={data.surahId}
      focusedAyah={data.ayahNum}
      targetAyah={data.ayahNum}
      initialSurahData={initialSurahData}
    />
  );
}

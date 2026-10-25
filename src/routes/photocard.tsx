import { createFileRoute } from "@tanstack/react-router";
import { AyahPhotoCardGenerator } from "@/components/AyahPhotoCardGenerator";

interface PhotocardSearchParams {
  surah?: number;
  ayah?: number;
  from?: number;
  to?: number;
}

export const Route = createFileRoute("/photocard")({
  validateSearch: (search: Record<string, unknown>): PhotocardSearchParams => {
    const surah = search.surah ? Math.max(1, Math.min(114, Number(search.surah))) : undefined;
    const ayah = search.ayah ? Math.max(1, Number(search.ayah)) : undefined;
    const from = search.from ? Math.max(1, Number(search.from)) : undefined;
    const to = search.to ? Math.max(1, Number(search.to)) : undefined;

    return {
      surah,
      ayah,
      from,
      to,
    };
  },
  head: () => ({
    meta: [
      {
        title: "কুরআন আয়াত ফটোকার্ড জেনারেটর — শব্দে শব্দে ও সম্পূর্ণ অনুবাদ | কুরআন অন্বেষা",
      },
      {
        name: "description",
        content:
          "পবিত্র কুরআনের যেকোনো সুরার নির্দিষ্ট আয়াত বা আয়াতসমূহের দৃষ্টিনন্দন ফটোকার্ড তৈরি করুন। শব্দে শব্দে অর্থ, প্রচলিত, আধুনিক ও বিজ্ঞানভিত্তিক অনুবাদ টিক মার্ক করে হাই-রেজোলিউশন ইমেজ ডাউনলোড ও শেয়ার করুন।",
      },
      {
        property: "og:title",
        content: "কুরআন আয়াত ফটোকার্ড জেনারেটর — কুরআন অন্বেষা (Quran Explorer)",
      },
      {
        property: "og:description",
        content:
          "পবিত্র কুরআনের যেকোনো আয়াতের শব্দে শব্দে এবং সম্পূর্ণ অনুবাদের দৃষ্টিনন্দন ফটোকার্ড তৈরি করুন।",
      },
      { property: "og:url", content: "https://quraan.bd/photocard" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://quraan.bd/og/photocard-preview.jpg?v=mockup-ui-20261025" },
      { property: "og:image:secure_url", content: "https://quraan.bd/og/photocard-preview.jpg?v=mockup-ui-20261025" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "কুরআন আয়াত ফটোকার্ড জেনারেটর — কুরআন অন্বেষা" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "কুরআন আয়াত ফটোকার্ড জেনারেটর — কুরআন অন্বেষা" },
      {
        name: "twitter:description",
        content:
          "পবিত্র কুরআনের যেকোনো আয়াতের শব্দে শব্দে এবং সম্পূর্ণ অনুবাদের দৃষ্টিনন্দন ফটোকার্ড তৈরি করুন।",
      },
      { name: "twitter:image", content: "https://quraan.bd/og/photocard-preview.jpg?v=mockup-ui-20261025" },
    ],
    links: [{ rel: "canonical", href: "https://quraan.bd/photocard" }],
  }),
  component: PhotocardRouteComponent,
});

function PhotocardRouteComponent() {
  const search = Route.useSearch();
  const surahId = search.surah || 4; // Default Surah An-Nisa (4:142 as shown in user reference)
  const ayahFrom = search.from || search.ayah || 142;
  const ayahTo = search.to || ayahFrom;

  return (
    <AyahPhotoCardGenerator
      initialSurah={surahId}
      initialAyah={ayahFrom}
      initialToAyah={ayahTo}
    />
  );
}

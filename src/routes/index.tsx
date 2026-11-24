import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import React, { useMemo, useState, useDeferredValue, useEffect } from "react";
import {
  ArrowRight,
  BookOpen,
  BookA,
  FileText,
  Search,
  Settings,
  Sparkles,
  Compass,
  LayoutGrid,
  X,
} from "lucide-react";

import { chaptersQuery, localNumber } from "@/lib/quran";
import { usePrefs } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Typewriter } from "@/components/Typewriter";
const GlobalSearchDialog = React.lazy(() =>
  import("@/components/GlobalSearchDialog").then((m) => ({
    default: m.GlobalSearchDialog,
  })),
);
import { searchQuranSurahs, ALL_SURAHS_DATABASE } from "@/lib/quranSearchEngine";
import { SparkleCtaNotice } from "@/components/SparkleCtaNotice";
import { STATIC_CATEGORIES, isArticleInVisibleCategory } from "@/lib/staticCategories";
import { STATIC_HOME_ARTICLES } from "@/lib/staticHomeArticles";
import { useCategories } from "@/lib/menu";
import { Pagination } from "@/components/ui/pagination";
import { useResponsivePageSize } from "@/hooks/use-mobile";
import {
  getCachedDynamicArticles,
  cacheDynamicArticles,
  getSyncCachedArticles,
} from "@/lib/dualSupportSync";
import { SocialShareBar } from "@/components/SocialShareBar";
import { hasBengaliCharacters } from "@/lib/articleTranslation";
import { ArticleCard } from "@/components/ArticleCard";
import { PageHeroBackground } from "@/components/PageHeroBackground";

const HOME_FEATURED_TOPICS = [
  {
    id: "universe-expansion",
    title_bn: "মহাবিশ্ব সম্প্রসারণ (Expanding Universe)",
    title_en: "Expanding Universe & Cosmology",
    category_bn: "বিজ্ঞান ও সৃষ্টিতত্ত্ব",
    category_en: "Science & Cosmology",
    description_bn:
      "মহাবিশ্ব যে প্রতিনিয়ত সম্প্রসারিত হচ্ছে সে সম্পর্কে কুরআনের বৈজ্ঞানিক নিদর্শন।",
    description_en: "Scientific Quranic verses about the continuous expansion of the universe.",
    refCount: 1,
  },
  {
    id: "big-bang-creation",
    title_bn: "বিগ ব্যাং ও সৃষ্টিতত্ত্ব (Big Bang & Origins)",
    title_en: "The Big Bang & Origins of Life",
    category_bn: "বিজ্ঞান ও সৃষ্টিতত্ত্ব",
    category_en: "Science & Cosmology",
    description_bn:
      "আসমান ও জমিনের একত্রিত অবস্থা থেকে বিস্ফোরণ এবং পানি থেকে সমস্ত প্রাণের সৃষ্টি।",
    description_en:
      "The heavens and the earth joined together, split apart, and life created from water.",
    refCount: 1,
  },
  {
    id: "embryology-human-development",
    title_bn: "ভ্রূণতত্ত্ব ও মানব সৃষ্টি (Embryology)",
    title_en: "Human Embryology & Biology",
    category_bn: "বিজ্ঞান ও সৃষ্টিতত্ত্ব",
    category_en: "Science & Biology",
    description_bn: "মায়ের গর্ভে পর্যায়ক্রমে মানব ভ্রূণ বিকাশের নিখুঁত বিবরণ।",
    description_en: "Precise biological stages of human embryonic development in the womb.",
    refCount: 2,
  },
  {
    id: "mountains-pegs-geology",
    title_bn: "পর্বতের ভূমিকা ও ভূতত্ত্ব (Mountains as Pegs)",
    title_en: "Geology & Mountains as Stabilizers",
    category_bn: "বিজ্ঞান ও সৃষ্টিতত্ত্ব",
    category_en: "Science & Geology",
    description_bn: "পৃথিবীর ভূত্বককে স্থিতিশীল রাখতে পেরেকের মতো পর্বতের গভীর শিকড় ও ভূমিকা।",
    description_en: "Mountains acting as stabilizing pegs to prevent the shaking of Earth's crust.",
    refCount: 2,
  },
  {
    id: "seas-barrier-oceanography",
    title_bn: "সমুদ্রের অদৃশ্য প্রাচীর (Barrier between Oceans)",
    title_en: "Oceanography & Marine Barriers",
    category_bn: "বিজ্ঞান ও সৃষ্টিতত্ত্ব",
    category_en: "Science & Oceanography",
    description_bn: "মিষ্টি ও নোনা পানির এবং দুই সমুদ্রের মিলনস্থলে অদৃশ্য ঘনত্বের প্রাচীর।",
    description_en:
      "The invisible barrier between meeting seas preventing them from transgressing.",
    refCount: 2,
  },
  {
    id: "iron-sent-down",
    title_bn: "লোহার উৎপত্তি ও মহাজাগতিক অবতরণ (Iron Origin)",
    title_en: "Origin of Iron & Astronomy",
    category_bn: "বিজ্ঞান ও সৃষ্টিতত্ত্ব",
    category_en: "Science & Astronomy",
    description_bn:
      "লোহা পৃথিবীতে তৈরি হয়নি বরং মহাকাশ থেকে সুপারনোভার মাধ্যমে নাযিল বা প্রেরিত হয়েছে।",
    description_en: "Iron was sent down from space with great power and immense human benefit.",
    refCount: 1,
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ | Qur'an Explorer: Quran Scientific Translation",
      },
      {
        name: "description",
        content:
          "কুরআন অন্বেষা (Qur'an Explorer): পবিত্র কুরআনের প্রতিটি আয়াতের শব্দে শব্দে অর্থ, সহজ বাংলা অনুবাদ, আধুনিক ভাবানুবাদ ও বিজ্ঞানভিত্তিক মহাজাগতিক অনুবাদ (Scientific Translation)। ১১৪টি সূরা, শব্দকোষ ও গবেষণামূলক প্রবন্ধ।",
      },
      {
        name: "keywords",
        content:
          "কুরআন অন্বেষা, Quran Explorer, Qur'an Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, কুরআনের বৈজ্ঞানিক অনুবাদ, Quran Scientific Translation, আধুনিক ভাবানুবাদ, শব্দে শব্দে কুরআন, তাদাব্বুর, তাফসীর, বাংলা কুরআন, আল কুরআন",
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "author", content: "আলম এম., কুরআন অন্বেষা" },
      { name: "publisher", content: "কুরআন অন্বেষা — Quran Explorer" },
      { httpEquiv: "content-language", content: "bn" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.quraan.bd/" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:locale", content: "bn_BD" },
      { property: "og:locale:alternate", content: "en_US" },
      {
        property: "og:title",
        content:
          "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ | Qur'an Explorer",
      },
      {
        property: "og:description",
        content:
          "কুরআন অন্বেষা (Qur'an Explorer): পবিত্র কুরআনের প্রতিটি আয়াতের শব্দে শব্দে অর্থ, সহজ বাংলা অনুবাদ, আধুনিক ভাবানুবাদ ও বিজ্ঞানভিত্তিক মহাজাগতিক অনুবাদ (Scientific Translation)।",
      },
      { property: "og:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:secure_url", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "কুরআন অন্বেষা — Qur'an Explorer: Quran Scientific Translation",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "কুরআন অন্বেষা — আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ | Qur'an Explorer",
      },
      {
        name: "twitter:description",
        content:
          "কুরআন অন্বেষা (Qur'an Explorer): পবিত্র কুরআনের প্রতিটি আয়াতের শব্দে শব্দে অর্থ, সহজ বাংলা অনুবাদ, আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ (Scientific Translation)।",
      },
      { name: "twitter:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/" },
      { rel: "alternate", hrefLang: "bn", href: "https://www.quraan.bd/" },
      { rel: "alternate", hrefLang: "bn-BD", href: "https://www.quraan.bd/" },
      { rel: "alternate", hrefLang: "en", href: "https://www.quraan.bd/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.quraan.bd/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "কুরআন অন্বেষা প্ল্যাটফর্মের মূল উদ্দেশ্য কী?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "কুরআন অন্বেষা (Quran Explorer) হলো পবিত্র কুরআনের প্রতিটি শব্দের মূলধাতু (Root Word), ব্যাকরণিক রূপ ও বাংলা অর্থসহ ১১৪টি সূরার আধুনিক তাদাব্বুর ও গবেষণামূলক ডিজিটাল প্ল্যাটফর্ম।",
              },
            },
            {
              "@type": "Question",
              name: "কুরআন অন্বেষায় কি বৈজ্ঞানিক শব্দকোষ ও গবেষণামূলক প্রবন্ধ রয়েছে?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "হ্যাঁ, এতে ৮০০+ কুরআনিক পরিভাষার প্রামাণ্য ও বিজ্ঞানভিত্তিক গ্লোসারি (Master Lexicon) এবং সূরা ৪:৮২ এর মেথডোলজি অনুসারে রচিত সমসাময়িক গবেষণামূলক প্রবন্ধ নিয়মিত প্রকাশিত হয়।",
              },
            },
            {
              "@type": "Question",
              name: "কুরআন অন্বেষা কি অফলাইনে ও মোবাইল ফোনে ব্যবহার করা যায়?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "হ্যাঁ, কুরআন অন্বেষা একটি প্রগ্রেসিভ ওয়েব অ্যাপ (PWA) এবং এর রয়েছে ডেডিকেটেড অ্যান্ড্রয়েড এভারগ্রিন হাইব্রিড অ্যাপ (APK), যা ইন্টারনেট ছাড়াও অফলাইনে সম্পূর্ণ ১১৪টি সূরা পড়ার সুবিধা দেয়।",
              },
            },
            {
              "@type": "Question",
              name: "এখানে কীভাবে শব্দে শব্দে অনুসন্ধান করা যায়?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "যেকোনো পাতার গ্লোবাল সার্চ (⌘K / Ctrl+K) ডায়ালগ ব্যবহার করে বাংলা অর্থ, আরবী শব্দ বা ইংরেজি উচ্চারণ দিয়ে তাৎক্ষণিকভাবে সমগ্র কুরআনের প্রাসঙ্গিক আয়াত ও প্রবন্ধ খুঁজে নেওয়া যায়।",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

function getCleanExcerpt(excerpt?: string | null, body?: string | null, maxLength = 130): string {
  if (excerpt && excerpt.trim().length > 0) {
    return excerpt.trim();
  }
  if (!body) return "বিস্তারিত প্রবন্ধটি পড়তে ক্লিক করুন...";
  const clean = body
    .replace(/<[^>]*>?/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  return clean.length > maxLength ? `${clean.slice(0, maxLength)}...` : clean;
}

function HomePage() {
  const { t, lang } = usePrefs();
  const { isAdmin } = useIsAdmin();
  const categoriesQuery = useCategories();
  const [term, setTerm] = useState("");
  const deferredTerm = useDeferredValue(term);
  const [searchDialogOpen, setSearchDialogOpen] = useState(false);
  const [searchDialogQuery, setSearchDialogQuery] = useState("");
  const [homeArticlePage, setHomeArticlePage] = useState(1);
  const chapters = useQuery({
    ...chaptersQuery(lang),
    initialData: () =>
      (ALL_SURAHS_DATABASE || []).map((s) => ({
        id: s.id,
        name_simple: s.name_en,
        name_arabic: s.name_arabic,
        verses_count: s.total_verses,
        revelation_place: s.type === "Meccan" ? "makkah" : "madinah",
        translated_name: { name: lang === "bn" ? s.meaning_bn : s.meaning_en },
      })),
  });
  const navigate = useNavigate();

  const handleOpenSearchWith = (q: string) => {
    setSearchDialogQuery(q);
    setSearchDialogOpen(true);
  };

  const articles = useQuery({
    queryKey: ["articles", "published", "home"],
    initialData: () => {
      const syncCached = getSyncCachedArticles();
      if (syncCached.length > 0) {
        return syncCached;
      }
      return STATIC_HOME_ARTICLES as any;
    },
    initialDataUpdatedAt: 0,
    refetchOnMount: true,
    staleTime: 15 * 1000,
    queryFn: async () => {
      try {
        let apiArticles: any[] = [];
        try {
          const isLocalOrApp =
            typeof window !== "undefined" &&
            (window.location.hostname.includes("androidplatform.net") ||
              window.location.hostname === "localhost" ||
              window.location.protocol === "file:");
          const baseUrl = isLocalOrApp ? "https://www.quraan.bd" : "";
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 6000);
          const res = await fetch(`${baseUrl}/api/public/articles?t=${Date.now()}`, {
            cache: "no-store",
            signal: controller.signal,
            headers: { Accept: "application/json", "Cache-Control": "no-cache" },
          });
          clearTimeout(timeout);
          if (res.ok) {
            const json = await res.json();
            if (json && Array.isArray(json.articles)) {
              apiArticles = json.articles;
              cacheDynamicArticles(json.articles).catch(() => {});
            }
          }
        } catch {
          // Ignore API fetch error
        }

        let dbArticles: any[] = [];
        if (apiArticles.length === 0) {
          try {
            const { supabase } = await import("@/integrations/supabase/client");
            const { data } = await supabase
              .from("articles")
              .select(
                "*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted, show_in_menu)",
              )
              .eq("published", true)
              .order("created_at", { ascending: false });
            if (data) dbArticles = data;
          } catch {}
        }
        const cachedArticles = (await getCachedDynamicArticles().catch(() => [])) || [];
        const combinedMap = new Map<string, any>();

        const mergeItem = (item: any) => {
          const key = item.slug || item.id;
          if (!key) return;
          const existing = combinedMap.get(key);
          const staticMatch = STATIC_HOME_ARTICLES.find((s) => s.slug === key || s.id === key);
          const itemTitleEnValid = item.title_en && !hasBengaliCharacters(item.title_en);
          const existingTitleEnValid =
            existing?.title_en && !hasBengaliCharacters(existing.title_en);
          const finalTitleEn = itemTitleEnValid
            ? item.title_en
            : existingTitleEnValid
              ? existing.title_en
              : staticMatch?.title_en || item.title_en;
          const finalExcerptEn =
            item.excerpt_en || existing?.excerpt_en || staticMatch?.excerpt_en || null;

          combinedMap.set(key, {
            ...(existing || {}),
            ...item,
            title_en: finalTitleEn,
            excerpt_en: finalExcerptEn,
          });
        };

        for (const item of STATIC_HOME_ARTICLES) {
          const key = item.slug || item.id;
          if (key) combinedMap.set(key, item);
        }

        for (const item of cachedArticles) {
          mergeItem(item);
        }

        for (const item of dbArticles) {
          mergeItem(item);
        }

        for (const item of apiArticles) {
          mergeItem(item);
        }

        const sorted = Array.from(combinedMap.values()).sort((a: any, b: any) => {
          const timeA = new Date(a.created_at || a.published_at || 0).getTime();
          const timeB = new Date(b.created_at || b.published_at || 0).getTime();
          return timeB - timeA;
        });

        return sorted;
      } catch {
        const syncCached = getSyncCachedArticles();
        if (syncCached.length > 0) return syncCached;
        return STATIC_HOME_ARTICLES;
      }
    },
  });

  useEffect(() => {
    const handleSync = () => {
      articles.refetch();
      categoriesQuery.refetch();
    };
    window.addEventListener("quran:articles-synced", handleSync);
    return () => window.removeEventListener("quran:articles-synced", handleSync);
  }, [articles, categoriesQuery]);

  useEffect(() => {
    const handleScrollHero = () => {
      const el = document.getElementById("hero-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("scroll-to-hero", handleScrollHero);
    return () => window.removeEventListener("scroll-to-hero", handleScrollHero);
  }, []);

  const { filtered, searchAyahTarget, homeDidYouMean } = useMemo(() => {
    const list = chapters.data ?? [];
    const trimmed = term.trim();
    if (!trimmed) {
      return {
        filtered: list,
        searchAyahTarget: null,
        homeDidYouMean: undefined,
      };
    }

    const { matches, didYouMean } = searchQuranSurahs(trimmed);
    const chapterMap = new Map(list.map((c) => [c.id, c]));

    const matchedList = matches.map((m) => {
      const existing = chapterMap.get(m.id);
      if (existing) {
        return { ...existing, targetAyah: m.targetAyah };
      }
      return {
        id: m.id,
        name_simple: m.name_en,
        name_arabic: m.name_arabic,
        verses_count: m.total_verses,
        translated_name: { name: m.meaning_bn },
        targetAyah: m.targetAyah,
      };
    });

    const targetAyah = matches.find((m) => m.targetAyah)?.targetAyah;

    return {
      filtered: matchedList,
      searchAyahTarget: targetAyah ? { surah: matches[0]?.id, ayah: targetAyah } : null,
      homeDidYouMean: didYouMean,
    };
  }, [chapters.data, term]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rawTerm = term.trim();
    if (!rawTerm) return;

    // তাৎক্ষণিক সিনক্রোনাস সুরহ ও আয়াত ম্যাচ বের করা
    const { matches } = searchQuranSurahs(rawTerm);
    if (matches.length > 0) {
      const topMatch = matches[0];
      navigate({
        to: "/surah/$id",
        params: { id: String(topMatch.id) },
        search: topMatch.targetAyah ? { ayah: topMatch.targetAyah } : undefined,
      });
      return;
    }

    // সরাসরি সুরার সাথে না মিললে গ্লোবাল সার্চ ডায়ালগ ওপেন করা
    handleOpenSearchWith(rawTerm);
  };

  const homePostsPerPage = useResponsivePageSize(18, 10);
  const categoriesList = categoriesQuery.data || STATIC_CATEGORIES;
  const homeArticlesList = useMemo(() => {
    const list = articles.data || [];
    if (isAdmin) return list;

    return list.filter((art: any) => isArticleInVisibleCategory(art, categoriesList));
  }, [articles.data, categoriesList, isAdmin]);
  const homeTotalPages = Math.max(1, Math.ceil(homeArticlesList.length / homePostsPerPage));
  const safeHomeArticlePage = Math.min(homeArticlePage, homeTotalPages);
  const displayedHomeArticles = homeArticlesList.slice(
    (safeHomeArticlePage - 1) * homePostsPerPage,
    safeHomeArticlePage * homePostsPerPage,
  );

  return (
    <div>
      {/* হিরো সেকশন */}
      <section
        id="hero-section"
        className="relative overflow-hidden text-foreground pb-6 sm:pb-16 min-h-0 sm:min-h-[500px] contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 scroll-mt-16 sm:scroll-mt-20"
      >
        {/* শুধুমাত্র পিওর ব্যাকগ্রাউন্ড ইমেজ (মোবাইলে লাইটওয়েট ১৩KB ওয়েবপি, ডেস্কে পূর্ণাঙ্গ) */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <picture className="w-full h-full">
            <source
              media="(max-width: 640px)"
              srcSet="/images/hero-bg-sm.webp"
              width="480"
              height="320"
            />
            <source
              media="(max-width: 1024px)"
              srcSet="/images/hero-bg-mobile.webp"
              width="720"
              height="480"
            />
            <img
              src="/images/hero-bg.webp"
              alt="কুরআন অন্বেষা — শব্দে শব্দে বাংলা অনুবাদ ও গবেষণা | Quran Explorer"
              title="কুরআন অন্বেষা — শব্দে শব্দে বাংলা অনুবাদ ও গবেষণা | Quran Explorer"
              width="1024"
              height="682"
              className="w-full h-full object-cover object-center -scale-x-100 select-none pointer-events-none opacity-30 sm:opacity-35 mix-blend-multiply filter sepia-[0.9] contrast-[1.25] dark:opacity-40 dark:mix-blend-normal dark:filter-none transition-all duration-300"
              loading="eager"
              decoding="async"
            />
          </picture>
          {/* Sepia warm radiant ambient tint overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#d3b88e]/35 via-transparent to-[#f1e2cb]/80 dark:hidden pointer-events-none" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-3 sm:pt-10 md:pt-12 flex flex-col items-center text-center sm:items-start sm:text-left">
          {/* স্ক্রিন রিডার ও এসইও ক্রলারদের জন্য অ্যাক্সেসিবল H1 */}
          <h1 className="sr-only">
            {lang === "bn"
              ? "কুরআন বুঝে পড়ুন — কুরআন অন্বেষা (শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | Quran Explorer)"
              : "The Holy Quran — Quran Explorer (Word by Word Translation & Scientific Research)"}
          </h1>

          {/* ডেস্কটপ ও ট্যাবলেটে দৃশ্যমান হিরো কনটেন্ট (মোবাইলে ব্যবহারকারীর চাহিদা অনুযায়ী লুকায়িত — শুরু হবে ৪টি বাটন দিয়ে) */}
          <div className="hidden sm:flex flex-col items-center text-center sm:items-start sm:text-left w-full">
            {/* শীর্ষ স্থির স্পার্কল নোটিশ বার (লগইন নোটিশ) */}
            <div className="w-full max-w-xl mb-3 sm:mb-3.5 mx-auto sm:mx-0">
              <SparkleCtaNotice variant="hero" />
            </div>

            {/* কম্প্যাক্ট 3D ট্রান্সপারেন্ট ম্যানিফেস্টো (মোবাইলে সেন্ট্রাল, ডেস্কটপে লেফট-অ্যালাইন্ড) */}
            <div className="hero-3d-compact-card w-full max-w-xl p-3 sm:py-2.5 sm:px-4 mb-3 sm:mb-4 text-center sm:text-left mx-auto sm:mx-0">
              {/* লাইন ১: কুরআনকে কুরআনের ভাষায় */}
              <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1 font-bold text-xs sm:text-sm text-[#a16e03] dark:text-[#ecd599] tracking-wide font-serif">
                <Sparkles className="size-3.5 sm:size-4 shrink-0 text-[#b07818] dark:text-[#b88e58]" />
                <span>
                  {lang === "bn"
                    ? "কুরআনকে কুরআনের ভাষায়"
                    : "The Qur’an in the Language of the Qur’an"}
                </span>
                <Sparkles className="size-3.5 sm:size-4 shrink-0 text-[#a16e03] dark:text-[#ecd599]" />
              </div>

              {/* লাইন ২: শব্দমূল • ব্যাকরণ • শাব্দিক অর্থ • ভাবানুবাদ • কুরআন অন্বেষা */}
              <p className="text-[11px] sm:text-xs font-medium text-[#4b3c2e] dark:text-[#f4f4f6]/90 leading-normal mb-1">
                {lang === "bn"
                  ? "শব্দমূল • ব্যাকরণ • শাব্দিক অর্থ • ভাবানুবাদ • কুরআন অন্বেষা"
                  : "Roots • Grammar • Literal Meaning • Interpretive Meaning • Qur'an Explorer"}
              </p>

              {/* লাইন ৩: “তারা কি কুরআন নিয়ে চিন্তা করে না? এতে কোনো বৈপরীত্য থাকত না।” — ৪:৮২ */}
              <p className="text-[11px] sm:text-xs font-serif italic text-[#8a5d10] dark:text-[#ecd599] leading-snug mb-1.5">
                {lang === "bn"
                  ? "“তারা কি কুরআন নিয়ে চিন্তা করে না? এতে কোনো বৈপরীত্য থাকত না।” — ৪:৮২"
                  : "“Do they not reflect upon the Qur’an? Had it been from other than Allah, they would have found in it much inconsistency.” — 4:82"}
              </p>

              {/* লাইন ৪: অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড। */}
              <div className="pt-1.5 border-t border-[#c4aa82] dark:border-[#b88e58]/25 flex items-center justify-center sm:justify-start gap-1.5">
                <span className="size-1.5 rounded-full bg-[#a16e03] dark:bg-[#b88e58] shadow-[0_0_8px_rgba(161,110,3,0.6)] dark:shadow-[0_0_8px_rgba(184,142,88,0.8)] shrink-0" />
                <p className="text-[11px] sm:text-xs font-semibold text-[#1e150f] dark:text-[#f4f4f6] tracking-wide">
                  {lang === "bn"
                    ? "অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড।"
                    : "Translation is our endeavor; the Qur’an is our standard."}
                </p>
              </div>
            </div>

            {/* max-w-4xl ও whitespace ফিক্স যাতে ইংরেজি লাইন না ভাঙ্গে */}
            <div className="mt-3 sm:mt-4 max-w-4xl">
              <h2 className="text-3xl font-bold leading-normal text-[#1e150f] dark:text-white sm:text-4xl md:text-5xl font-serif">
                {lang === "bn" ? (
                  <>
                    কুরআন বুঝে পড়ুন — কুরআন অন্বেষা
                    <span className="sr-only">
                      {" "}
                      (শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | Quran Explorer — Scientific
                      Translation)
                    </span>
                  </>
                ) : (
                  <span>
                    The Holy Quran —{" "}
                    <span className="inline-block sm:inline whitespace-nowrap">understand it</span>
                  </span>
                )}
              </h2>

              {/* ফিক্সড মিনিমাম হাইট দিয়ে লেআউট শিফট প্রতিরোধ */}
              <div className="mt-3 sm:mt-4 min-h-[40px] sm:min-h-[48px] text-xl font-bold sm:text-2xl md:text-3xl font-serif flex items-center justify-center sm:justify-start text-[#a16e03] dark:text-[#ecd599]">
                <Typewriter
                  words={
                    lang === "bn"
                      ? [
                          "শব্দে শব্দে অর্থসহ",
                          "বিজ্ঞানভিত্তিক ব্যাখ্যায়",
                          "সহজ বাংলা অনুবাদে",
                          "প্রামাণ্য তথ্যসূত্রসহ",
                        ]
                      : [
                          "word by word",
                          "with scientific context",
                          "in clear translation",
                          "with authentic notes",
                        ]
                  }
                  delayBetweenWords={4500}
                  className="text-[#a16e03] dark:text-[#ecd599] drop-shadow-none dark:drop-shadow-md"
                />
              </div>
            </div>

            <p className="mt-3 sm:mt-4 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed text-[#4b3c2e] dark:text-white/80 font-medium">
              {lang === "bn" ? (
                <>
                  পবিত্র কুরআন বুঝে পড়ুন <strong className="font-medium">সহজ বাংলা অনুবাদ</strong> ও
                  গবেষণা সহ।<span className="sr-only">. </span>
                  <strong className="font-medium">কুরআন অন্বেষা</strong> প্ল্যাটফর্মে প্রতিটি আয়াতের{" "}
                  <strong className="font-medium">শব্দে শব্দে অর্থ</strong> ও নির্ভরযোগ্য তাফসির
                  জানুন।<span className="sr-only">. </span>যেকোনো অংশ টগল করে দেখুন বা লুকান।
                  <span className="sr-only">.</span>
                </>
              ) : (
                t("heroSub")
              )}
            </p>
          </div>

          {/* ৪টি সমান সাইজের বাটন (মোবাইলে সরাসরি এই বাটনগুলো দিয়ে শুরু হবে) */}
          <div className="mt-1 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-xl w-full mx-auto sm:mx-0">
            {/* ১. প্রধান অ্যাকশন বাটন: সলিড ওয়ার্ম গোল্ডেন (Warm Bronze/Gold #b88e58) */}
            <Button
              asChild
              size="lg"
              className="h-11 sm:h-12 w-full rounded-xl border border-[#b88e58] bg-[#b88e58] hover:bg-[#c99f66] text-black hover:text-black hover:border-[#c99f66] shadow-[0_4px_16px_rgba(184,142,88,0.35)] hover:shadow-[0_6px_20px_rgba(184,142,88,0.45)] font-bold backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2 px-3 text-sm sm:text-base cursor-pointer group"
            >
              <a
                href="#surah-list-section"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("surah-list-section");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className="flex items-center justify-center gap-2 text-black hover:text-black"
              >
                <BookOpen className="size-4 shrink-0 text-black group-hover:text-black" />
                <span className="text-black group-hover:text-black font-bold">
                  {lang === "bn" ? "কুরআন পাঠ" : "Read Quran"}
                </span>
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-11 sm:h-12 w-full rounded-xl border border-[#dbcebb] hover:border-[#b88e58] bg-[#fff9ef]/95 hover:bg-[#b88e58] text-[#2c231b] hover:text-black shadow-xs hover:shadow-md dark:border-[#b88e58]/35 dark:bg-[#12171f]/85 dark:text-[#f4f4f6] dark:hover:bg-[#b88e58] dark:hover:text-black dark:hover:border-[#b88e58] backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2 px-3 text-sm sm:text-base font-semibold cursor-pointer group"
            >
              <Link
                to="/lexicon"
                className="flex items-center justify-center gap-2 group-hover:text-black"
              >
                <BookA className="size-4 shrink-0 text-[#a16e03] dark:text-[#b88e58] group-hover:text-black transition-colors" />
                <span className="group-hover:text-black font-semibold transition-colors">
                  {lang === "bn" ? "অভিধান" : "Lexicon"}
                </span>
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-11 sm:h-12 w-full rounded-xl border border-[#dbcebb] hover:border-[#b88e58] bg-[#fff9ef]/95 hover:bg-[#b88e58] text-[#2c231b] hover:text-black shadow-xs hover:shadow-md dark:border-[#b88e58]/35 dark:bg-[#12171f]/85 dark:text-[#f4f4f6] dark:hover:bg-[#b88e58] dark:hover:text-black dark:hover:border-[#b88e58] backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2 px-3 text-sm sm:text-base font-semibold cursor-pointer group"
            >
              <a
                href="#latest-articles-section"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("latest-articles-section");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                    setTimeout(() => {
                      const rect = el.getBoundingClientRect();
                      const headerOffset = window.innerWidth < 1024 ? 100 : 64;
                      if (Math.abs(rect.top - headerOffset) > 40) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }, 450);
                  }
                }}
                className="flex items-center justify-center gap-2 group-hover:text-black"
              >
                <FileText className="size-4 shrink-0 text-[#a16e03] dark:text-[#b88e58] group-hover:text-black transition-colors" />
                <span className="group-hover:text-black font-semibold transition-colors">
                  {lang === "bn" ? "আর্টিকেল" : "Articles"}
                </span>
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-11 sm:h-12 w-full rounded-xl border border-[#dbcebb] hover:border-[#b88e58] bg-[#fff9ef]/95 hover:bg-[#b88e58] text-[#2c231b] hover:text-black shadow-xs hover:shadow-md dark:border-[#b88e58]/35 dark:bg-[#12171f]/85 dark:text-[#f4f4f6] dark:hover:bg-[#b88e58] dark:hover:text-black dark:hover:border-[#b88e58] backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2 px-3 text-sm sm:text-base font-semibold cursor-pointer group"
            >
              <Link
                to={isAdmin ? "/admin" : "/settings"}
                className="flex items-center justify-center gap-2 group-hover:text-black"
              >
                {isAdmin ? (
                  <>
                    <LayoutGrid className="size-4 shrink-0 text-[#a16e03] dark:text-[#b88e58] group-hover:text-black transition-colors" />
                    <span className="group-hover:text-black font-semibold transition-colors">
                      {lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}
                    </span>
                  </>
                ) : (
                  <>
                    <Settings className="size-4 shrink-0 text-[#a16e03] dark:text-[#b88e58] group-hover:text-black transition-colors" />
                    <span className="group-hover:text-black font-semibold transition-colors">
                      {lang === "bn" ? "সেটিংস" : "Settings"}
                    </span>
                  </>
                )}
              </Link>
            </Button>
          </div>

          {/* সোশ্যাল মিডিয়া শেয়ারিং অপশনস */}
          <div className="mt-4 max-w-xl w-full mx-auto sm:mx-0 hidden sm:block">
            <SocialShareBar lang={lang} className="justify-center sm:justify-start" />
          </div>
        </div>

        {/* নিচের সেকশনের সাথে গ্র্যাডিয়েন্ট জয়েন্ট */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 bg-gradient-to-b from-transparent via-[var(--background)]/60 to-[var(--background)]" />
      </section>

      {/* সুরা তালিকা ও সার্চ */}
      <section
        id="surah-list-section"
        className="mx-auto w-full max-w-6xl px-3 sm:px-4 py-8 sm:py-14 scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="w-full min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h2 className="text-2xl font-semibold text-foreground">
              {t("surahs")}{" "}
              <span className="text-muted-foreground">({localNumber(114, lang)})</span>
              <span className="sr-only">
                {lang === "bn"
                  ? " — পবিত্র কুরআনের পূর্ণাঙ্গ সুরা তালিকা"
                  : " — Complete Quran Chapters"}
              </span>
            </h2>

            <div className="w-full max-w-sm space-y-1.5 relative">
              <form
                onSubmit={handleSearchSubmit}
                className="relative flex items-center rounded-xl border border-border bg-card px-3 py-1.5 shadow-xs focus-within:border-foreground/60 transition-all"
              >
                <Search className="size-4 text-muted-foreground shrink-0 mr-2" />
                <input
                  type="text"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  placeholder={
                    lang === "bn" ? "সুরা খুঁজুন... / আয়াত খুঁজুন..." : "Search Surah... / Ayah..."
                  }
                  className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground pr-7"
                />
                {term && (
                  <button
                    type="button"
                    onClick={() => setTerm("")}
                    className="mr-2 text-muted-foreground hover:text-foreground p-0.5 rounded cursor-pointer"
                    title="মুছুন"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label={lang === "bn" ? "সুরা বা আয়াত খুঁজুন" : "Search surah or ayah"}
                  className="rounded-lg bg-[#b88e58] hover:bg-[#c99f66] text-[#0b0f13] font-bold px-3 py-1 text-xs transition-colors shrink-0 cursor-pointer shadow-xs"
                >
                  যান
                </button>
              </form>

              {/* তাত্ক্ষণিক ০ms ভাসমান রেজাল্ট ড্রপডাউন (২/২৫৫, ২ঃ২৫৫ সাথে সাথে দৃশ্যমান হবে) */}
              {term.trim() && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border-2 border-[#b88e58]/80 bg-card/95 backdrop-blur-md shadow-2xl p-2.5 space-y-2 animate-in fade-in zoom-in-95 duration-100">
                  {searchAyahTarget && filtered.length > 0 ? (
                    <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#b88e58]/20 via-amber-500/10 to-primary/10 border border-[#b88e58]/60 flex items-center justify-between gap-2.5">
                      <div className="min-w-0 flex items-center gap-2.5">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-[#b88e58] text-[#0b0f13] font-bold text-sm shrink-0 shadow-xs">
                          {localNumber(filtered[0].id, lang)}
                        </span>
                        <div className="min-w-0 truncate">
                          <p className="text-xs font-bold text-foreground truncate">
                            {filtered[0].name_simple} —{" "}
                            <span className="text-[#b88e58] font-bold">
                              {localNumber(searchAyahTarget.ayah, lang)} নং আয়াত
                            </span>
                          </p>
                          <p className="text-[11px] text-muted-foreground truncate">
                            {filtered[0].translated_name?.name || ""} · তাত্ক্ষণিক জাম্প
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigate({
                            to: "/surah/$id",
                            params: { id: String(filtered[0].id) },
                            search: { ayah: searchAyahTarget.ayah },
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#b88e58] hover:bg-[#c99f66] text-[#0b0f13] font-bold text-xs shadow-sm transition-transform active:scale-95 shrink-0 cursor-pointer"
                      >
                        <span>যান</span>
                        <ArrowRight className="size-3.5" />
                        <kbd className="hidden sm:inline-block ml-0.5 text-[9px] opacity-80">↵</kbd>
                      </button>
                    </div>
                  ) : filtered.length > 0 ? (
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-1">
                        সুরা ফলাফল ({filtered.length})
                      </p>
                      <div className="max-h-48 overflow-y-auto space-y-1">
                        {filtered.slice(0, 4).map((c: any) => (
                          <Link
                            key={c.id}
                            to="/surah/$id"
                            params={{ id: String(c.id) }}
                            className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/80 transition-colors text-left group cursor-pointer"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="flex size-6 items-center justify-center rounded-md bg-muted text-[11px] font-bold text-muted-foreground group-hover:bg-[#b88e58] group-hover:text-[#0b0f13]">
                                {localNumber(c.id, lang)}
                              </span>
                              <span className="text-xs font-semibold text-foreground truncate group-hover:text-primary">
                                {c.name_simple}
                              </span>
                            </div>
                            <span className="text-[11px] font-serif text-muted-foreground shrink-0">
                              {c.name_arabic}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 text-center space-y-2">
                      <p className="text-xs text-muted-foreground">সরাসরি সুরা বা আয়াত মেলেনি</p>
                      <button
                        type="button"
                        onClick={() => handleOpenSearchWith(term)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-semibold cursor-pointer"
                      >
                        <Search className="size-3" />
                        <span>গ্লোবাল সার্চে খুঁজুন</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <p className="text-xs leading-normal text-muted-foreground px-1 font-medium">
                {lang === "bn"
                  ? "💡 সুরা খুঁজতে নাম বা নম্বর (৩৩ বা 33) লিখুন। আয়াত খুঁজতে ৩৩ঃ৪০ বা 33:40 লিখে ইন্টার চাপুন।"
                  : "💡 Search surah by name or no. (33). Search ayah like 33:40 and press Enter."}
              </p>
            </div>
          </div>

          {/* অনুবাদ উন্নয়ন ও ৪:৮২ সম্পর্কিত নোটিশ বক্স (মোবাইলে ব্যবহারকারীর নির্দেশনা অনুযায়ী লুকায়িত, ডেস্কে দৃশ্যমান) */}
          <div className="relative mt-6 w-full rounded-2xl hidden sm:block">
            <div
              className="relative z-0 rounded-2xl border p-4 sm:p-5 text-center backdrop-blur-md transition-colors duration-200"
              style={{
                borderColor: "var(--sparkle-border)",
                background: "var(--sparkle-bg)",
                boxShadow: "0 2px 14px var(--sparkle-glow)",
              }}
            >
              <div
                className="flex items-center justify-center gap-2 mb-2 font-bold text-sm sm:text-base font-sans"
                style={{ color: "var(--sparkle-text)" }}
              >
                <Sparkles className="size-4 shrink-0" style={{ color: "var(--sparkle-text)" }} />
                <span>
                  {lang === "bn"
                    ? "অনুবাদ পরিমার্জন ও ৪:৮২ সামঞ্জস্য নীতি"
                    : "Translation Refinement & 4:82 Consistency Principle"}
                </span>
                <Sparkles className="size-4 shrink-0" style={{ color: "var(--sparkle-accent)" }} />
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 dark:text-foreground/90 leading-relaxed font-normal">
                {lang === "bn" ? (
                  <>
                    আধুনিক ও বিজ্ঞানভিত্তিক এই অনুবাদগুলোর কাজ এখনও চলমান।
                    <span className="sr-only">. </span>আমাদের বিশ্বাস, পরিমার্জন, সংশোধন ও উন্নতির
                    এই প্রক্রিয়া ভবিষ্যতেও অব্যাহত থাকবে।<span className="sr-only">. </span>যদি কোনো
                    অনুবাদ কুরআনের ৪:৮২ আয়াতের মূলভাবের সঙ্গে সাংঘর্ষিক হয়, তাহলে সেই অনুবাদ
                    গ্রহণযোগ্য বলে বিবেচিত হবে না।<span className="sr-only">. </span>এই বিষয়ে আপনার
                    জ্ঞানভিত্তিক ও চিন্তাশীল পরামর্শ সবসময়ই আমরা সাদরে গ্রহণ করি।
                    <span className="sr-only">.</span>
                  </>
                ) : (
                  "The work on these modern, science-based translations is still ongoing. We believe that this process of revision, refinement, and improvement will continue over time. If any translation contradicts the core essence of verse 4:82 [of the Quran], it will be considered invalid. In this regard, your thoughtful, knowledge-based suggestions and feedback are always warmly welcomed."
                )}
              </p>
            </div>
          </div>

          {chapters.isLoading ? (
            <p className="mt-8 text-sm text-muted-foreground">{t("loading")}</p>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full min-w-0">
              {filtered.map((c: any) => {
                const targetAyah =
                  c.targetAyah ||
                  (searchAyahTarget && searchAyahTarget.surah === c.id
                    ? searchAyahTarget.ayah
                    : undefined);

                return (
                  <Link
                    key={c.id}
                    to="/surah/$id"
                    params={{ id: String(c.id) }}
                    search={targetAyah ? { ayah: targetAyah } : undefined}
                    rel={targetAyah ? "nofollow" : undefined}
                    className="card-soft progressive-surah-card group flex items-center justify-between gap-2.5 sm:gap-4 p-3 sm:p-4 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] cursor-pointer w-full min-w-0 max-w-full overflow-hidden"
                  >
                    <span className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-xs sm:text-sm font-semibold text-accent-foreground">
                      {localNumber(c.id, lang)}
                    </span>
                    <span className="min-w-0 flex-1 overflow-hidden pr-1">
                      <span className="block truncate font-medium text-sm sm:text-base text-foreground">
                        {c.name_simple}
                        {targetAyah && (
                          <span className="ml-1.5 text-xs font-semibold text-[#b88e58] dark:text-[#ecd599]">
                            ({localNumber(targetAyah, lang)} নং আয়াত)
                          </span>
                        )}
                      </span>
                      <span className="block truncate text-[11px] sm:text-xs text-muted-foreground font-medium">
                        {c.translated_name.name} · {localNumber(c.verses_count, lang)} {t("verses")}
                      </span>
                    </span>
                    <span className="arabic text-base sm:text-lg text-primary shrink-0 text-right select-none pl-1">
                      {c.name_arabic}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* বিষয়ভিত্তিক কুরআন ও গবেষণা অন্বেষা (Thematic & Scientific Quran Explorer) */}
      <section className="border-t border-border bg-gradient-to-b from-card/60 to-background py-14 section-deferred">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md mb-2">
                <Sparkles className="size-3.5 text-amber-500" />
                {lang === "bn" ? "ভাবার্থ ও বিষয়ভিত্তিক অন্বেষা" : "Thematic & Conceptual Explorer"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
                {lang === "bn"
                  ? "কুরআনের বিষয়ভিত্তিক জ্ঞানভাণ্ডার"
                  : "Thematic Quranic Knowledge Base"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
                {lang === "bn"
                  ? "বিজ্ঞান, সৃষ্টিতত্ত্ব, পারিবারিক অধিকার, অর্থনীতি, আত্মশুদ্ধি ও নবীদের জীবনী সম্পর্কিত আয়াতসমূহ সরাসরি অনুসন্ধান করুন।"
                  : "Explore verses on science, cosmology, family ethics, economics, inner peace, and prophetic stories."}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleOpenSearchWith("")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#b88e58] hover:bg-[#c99f66] text-[#0b0f13] font-bold px-4 py-2 text-xs shadow-xs transition-all cursor-pointer shrink-0"
            >
              <Search className="size-3.5 text-[#0b0f13]" />
              <span>
                {lang === "bn" ? "সকল বিষয় ও আর্টিকেল সার্চ" : "Search All Topics & Articles"}
              </span>
            </button>
          </div>

          {/* থিমেটিক টপিক গ্রিড */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full min-w-0">
            {HOME_FEATURED_TOPICS.map((topic) => (
              <div
                key={topic.id}
                onClick={() => handleOpenSearchWith(topic.title_bn.split(" ")[0])}
                className="group relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden contain-paint text-left"
              >
                {/* হোম পেইজের হিরো সেকশনের মতো ব্যাকগ্রাউন্ড আর্ট ও আবহ */}
                <PageHeroBackground
                  alt={lang === "en" ? topic.title_en : topic.title_bn}
                  intensity="subtle"
                  loading="lazy"
                />

                {/* গোল্ডেন অ্যাম্বিয়েন্ট আভা (Golden Ambient Glow) */}
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
                />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 hover:bg-white dark:hover:bg-[#181f2a] transition-all shadow-2xs">
                        {lang === "en" ? topic.category_en : topic.category_bn}
                      </span>
                      <span className="text-[11px] text-[#5c4936] dark:text-stone-300 font-medium">
                        {localNumber(topic.refCount, lang)}টি রেফারেন্স
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-stone-900 dark:text-white group-hover:text-primary transition-colors">
                      {lang === "en" ? topic.title_en : topic.title_bn}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5c4936] dark:text-stone-300 leading-relaxed line-clamp-2">
                      {lang === "en" ? topic.description_en : topic.description_bn}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#c4aa82]/40 dark:border-[#b88e58]/30 flex items-center justify-between text-xs font-semibold text-primary">
                    <span>
                      {lang === "bn" ? "আয়াতসমূহ ও তাফসির দেখুন" : "View Verses & Insights"}
                    </span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* আর্টিকেল সেকশন */}
      <section
        id="latest-articles-section"
        className="border-t border-border bg-secondary/40 scroll-mt-24 lg:scroll-mt-16 section-deferred"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">{t("latestArticles")}</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {lang === "bn"
                  ? "কুরআনের গবেষণা, তাফসির ও সমসাময়িক প্রবন্ধসমূহ"
                  : "Quranic research, reflections, and contemporary articles"}
              </p>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 rounded-xl border border-[#b88e58] bg-[#b88e58] hover:bg-[#c99f66] hover:border-[#c99f66] text-[#0b0f13] font-bold px-4 py-2 text-xs sm:text-sm shadow-[0_4px_14px_rgba(184,142,88,0.3)] hover:shadow-[0_6px_18px_rgba(184,142,88,0.45)] transition-all duration-200 hover:scale-[1.02] active:scale-95 shrink-0 cursor-pointer"
            >
              <span>{lang === "bn" ? "সকল প্রবন্ধ" : "All Articles"}</span>
              <ArrowRight className="size-4 shrink-0 text-[#0b0f13]" />
            </Link>
          </div>
          {homeArticlesList.length > 0 ? (
            <>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 w-full min-w-0 items-stretch">
                {displayedHomeArticles.map((a: any) => (
                  <ArticleCard key={a.id || a.slug} article={a} lang={lang} />
                ))}
              </div>

              {homeTotalPages > 1 && (
                <div className="mt-8">
                  <Pagination
                    currentPage={safeHomeArticlePage}
                    totalPages={homeTotalPages}
                    totalItems={homeArticlesList.length}
                    itemsPerPage={homePostsPerPage}
                    onPageChange={(p) => {
                      setHomeArticlePage(p);
                      const el = document.getElementById("latest-articles-section");
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    scrollToId="latest-articles-section"
                  />
                </div>
              )}
            </>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground font-medium">{t("noArticles")}</p>
          )}
        </div>
      </section>

      {/* কুরআন অন্বেষা পরিচিতি ও তাদাব্বুর গাইডলাইন (SEO & Educational Overview Section) */}
      <section
        id="about-quran-explore"
        className="border-t border-border bg-gradient-to-b from-background via-card/40 to-background py-16 scroll-mt-6 section-deferred"
      >
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-md mb-3">
              <BookOpen className="size-3.5 text-primary" />
              {lang === "bn"
                ? "কুরআনিক দর্শন ও প্ল্যাটফর্ম নির্দেশিকা"
                : "Platform Overview & Philosophy"}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-foreground tracking-tight">
              {lang === "bn"
                ? "কুরআন অন্বেষা — প্রতিটি শব্দের গভীর অর্থ ও কুরআনিক তাদাব্বুর"
                : "Quran Explorer — In-depth Word-by-Word Study & Tadabbur"}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed font-serif">
              {lang === "bn" ? (
                <>
                  কুরআন কেবল তিলাওয়াতের জন্য নয়, বরং গভীর চিন্তা, শব্দমূলের অনুসন্ধান ও জীবনের
                  বাস্তবতায় প্রয়োগের ঐশ্বরিক হেদায়েত।{" "}
                  <strong className="font-normal">কুরআন অন্বেষা (Quran Explorer)</strong> প্রথাগত
                  অনুবাদের গণ্ডি পেরিয়ে প্রতিটি আরবি শব্দের নিজস্ব মূলধাতু (Root Word) ও সামগ্রিক
                  কুরআনিক সামঞ্জস্যের আলোকে পাঠকদের জন্য উন্মোচন করে এক অনন্য জ্ঞানভাণ্ডার।
                </>
              ) : (
                "A modern digital sanctuary for deep contemplation, word-by-word linguistic morphology, and scientific analysis of the Noble Quran."
              )}
            </p>
          </div>

          {/* ৪টি মূল স্তম্ভ (4 Pillars of Quran Explorer) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            <div className="group relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden contain-paint">
              <PageHeroBackground
                alt={lang === "bn" ? "শব্দে শব্দে অর্থ ও উচ্চারণ" : "Word-by-Word Breakdown"}
                intensity="subtle"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
              />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center font-bold text-lg mb-3 border border-[#c4aa82]/50 dark:border-[#b88e58]/40 shadow-xs">
                    <BookA className="size-5" />
                  </div>
                  <h3 className="font-bold text-base text-stone-900 dark:text-white mb-1.5 font-serif">
                    {lang === "bn" ? "শব্দে শব্দে অর্থ ও উচ্চারণ" : "Word-by-Word Breakdown"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5c4936] dark:text-stone-300 leading-relaxed font-serif">
                    {lang === "bn"
                      ? "প্রতিটি আয়াতের প্রতিটি শব্দের আরবী বানান, আন্তর্জাতিক ফোনেটিক উচ্চারণ এবং প্রাসঙ্গিক বাংলা অর্থ পাশাপাশি সাজানো।"
                      : "Grammatical roots, transliteration, and precise Bengali meanings for every single word."}
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden contain-paint">
              <PageHeroBackground
                alt={
                  lang === "bn" ? "সূরা ৪:৮২ এর তাদাব্বুর ফিল্টার" : "Surah 4:82 Tadabbur Filter"
                }
                intensity="subtle"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
              />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center font-bold text-lg mb-3 border border-[#c4aa82]/50 dark:border-[#b88e58]/40 shadow-xs">
                    <Compass className="size-5" />
                  </div>
                  <h3 className="font-bold text-base text-stone-900 dark:text-white mb-1.5 font-serif">
                    {lang === "bn"
                      ? "সূরা ৪:৮২ এর তাদাব্বুর ফিল্টার"
                      : "Surah 4:82 Tadabbur Filter"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5c4936] dark:text-stone-300 leading-relaxed font-serif">
                    {lang === "bn"
                      ? "কুরআনে কোনো বৈপরীত্য নেই—এই মূলনীতির ভিত্তিতে শব্দতাত্ত্বিক আন্তঃপাঠ ও যৌক্তিক সুসংগতি বিশ্লেষণ।"
                      : "Exploring the profound internal consistency and non-contradiction principle of the Quran."}
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden contain-paint">
              <PageHeroBackground
                alt={lang === "bn" ? "বিজ্ঞান ও পরিভাষা শব্দকোষ" : "Scientific Quranic Lexicon"}
                intensity="subtle"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
              />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center font-bold text-lg mb-3 border border-[#c4aa82]/50 dark:border-[#b88e58]/40 shadow-xs">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="font-bold text-base text-stone-900 dark:text-white mb-1.5 font-serif">
                    {lang === "bn" ? "বিজ্ঞান ও পরিভাষা শব্দকোষ" : "Scientific Quranic Lexicon"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5c4936] dark:text-stone-300 leading-relaxed font-serif">
                    {lang === "bn"
                      ? "৮০০+ কুরআনিক পরিভাষার ৩-কলাম বিশিষ্ট পূর্ণাঙ্গ বিজ্ঞানভিত্তিক মাস্টার গ্লোসারি ও ফিল্টারিং সুবিধা।"
                      : "Over 800+ Quranic terms analyzed with classical morphology and modern scientific concordance."}
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative flex flex-col justify-between p-5 rounded-xl sm:rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] hover:border-[#b88e58] dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden contain-paint">
              <PageHeroBackground
                alt={lang === "bn" ? "অফলাইন এভারগ্রিন অ্যাপ" : "Offline Evergreen Hybrid App"}
                intensity="subtle"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
              />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center font-bold text-lg mb-3 border border-[#c4aa82]/50 dark:border-[#b88e58]/40 shadow-xs">
                    <FileText className="size-5" />
                  </div>
                  <h3 className="font-bold text-base text-stone-900 dark:text-white mb-1.5 font-serif">
                    {lang === "bn" ? "অফলাইন এভারগ্রিন অ্যাপ" : "Offline Evergreen Hybrid App"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5c4936] dark:text-stone-300 leading-relaxed font-serif">
                    {lang === "bn"
                      ? "মোবাইল ও ব্রাউজারে সম্পূর্ণ অফলাইনে ১১৪টি সূরার তিলাওয়াত, অডিও ও বুকমার্ক সংরক্ষণের নির্ভরযোগ্য ব্যবস্থা।"
                      : "Zero-reinstall evergreen architecture for live updates with 100% offline fallback."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* সাধারণ প্রশ্নোত্তর (Frequently Asked Questions - FAQ) */}
          <div className="group relative max-w-4xl mx-auto rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] p-6 sm:p-8 overflow-hidden contain-paint">
            <PageHeroBackground
              alt={lang === "bn" ? "প্রয়োজনীয় প্রশ্নোত্তর" : "Frequently Asked Questions"}
              intensity="subtle"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 w-36 h-36 rounded-full bg-[#b88e58]/15 blur-2xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -left-12 -bottom-12 w-36 h-36 rounded-full bg-[#b88e58]/10 blur-2xl pointer-events-none"
            />

            <div className="relative z-10">
              <div className="mb-6 text-center sm:text-left">
                <h3 className="text-lg sm:text-xl font-bold font-serif text-stone-900 dark:text-white">
                  {lang === "bn" ? "প্রয়োজনীয় প্রশ্নোত্তর (FAQ)" : "Frequently Asked Questions"}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c4936] dark:text-stone-300 mt-1">
                  {lang === "bn"
                    ? "কুরআন অন্বেষা ব্যবহারের পদ্ধতি ও সুবিধা সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর:"
                    : "Common answers about using Quran Explorer:"}
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-[#dbcebb]/80 dark:border-[#b88e58]/30 bg-[#fff9ef]/90 dark:bg-[#12171f]/85 p-4 backdrop-blur-xs">
                  <h4 className="font-semibold text-sm sm:text-base text-primary font-serif">
                    {lang === "bn"
                      ? "১. শব্দে শব্দে অর্থ পড়ার সুবিধা কী?"
                      : "1. What is the benefit of word-by-word reading?"}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed font-serif">
                    {lang === "bn" ? (
                      <>
                        প্রথাগত ভাবানুবাদে অনেক সময় মূল আরবী শব্দের সূক্ষ্ম ভাব হারিয়ে যায়।{" "}
                        <strong className="font-normal">শব্দে শব্দে বাংলা অনুবাদ</strong> ও মূলধাতু
                        জানার মাধ্যমে কুরআনের প্রতিটি শব্দের প্রকৃত ব্যঞ্জনা ও ব্যাকরণিক অবস্থান
                        পরিষ্কার হয়।
                      </>
                    ) : (
                      "Word-by-word breakdown reveals the nuances of root words, allowing direct connection to the divine text without losing semantic subtleties."
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-[#dbcebb]/80 dark:border-[#b88e58]/30 bg-[#fff9ef]/90 dark:bg-[#12171f]/85 p-4 backdrop-blur-xs">
                  <h4 className="font-semibold text-sm sm:text-base text-primary font-serif">
                    {lang === "bn"
                      ? "২. কুরআন অন্বেষা কি অফলাইনে কাজ করে?"
                      : "2. Does Quran Explorer work offline?"}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed font-serif">
                    {lang === "bn"
                      ? "হ্যাঁ, সম্পূর্ণ ১১৪টি সূরার আরবী, অর্থ, উচ্চারণ এবং বুকমার্ক সিস্টেম ডিভাইসে অফলাইন ক্যাশড থাকে। এছাড়া অ্যান্ড্রয়েডের ডেডিকেটেড APK-এর মাধ্যমে ইন্টারনেট ছাড়াও নির্বিঘ্নে পড়া যায়।"
                      : "Yes, all 114 surahs with phonetic transliteration and translation are cached locally for complete offline reading."}
                  </p>
                </div>

                <div className="rounded-xl border border-[#dbcebb]/80 dark:border-[#b88e58]/30 bg-[#fff9ef]/90 dark:bg-[#12171f]/85 p-4 backdrop-blur-xs">
                  <h4 className="font-semibold text-sm sm:text-base text-primary font-serif">
                    {lang === "bn"
                      ? "৩. আমি কীভাবে নির্দিষ্ট বিষয় বা আয়াত অনুসন্ধান করব?"
                      : "3. How do I search for specific topics or verses?"}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed font-serif">
                    {lang === "bn"
                      ? "হিরো সেকশনের সার্চ বারে অথবা কীবোর্ডের ⌘K / Ctrl+K চেপে যেকোনো বাংলা শব্দ, আরবী পরিভাষা কিংবা সূরার নাম লিখলেই ইনস্ট্যান্ট ফিল্টারিং ফলাফল পাওয়া যাবে।"
                      : "Use the instant omni-search dialog (⌘K / Ctrl+K) or the hero search bar to query by Arabic, Bengali keywords, or Surah numbers."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* নিউজলেটার */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16">
        <div className="group relative rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[var(--gradient-hero)] p-8 text-center overflow-hidden contain-paint shadow-xs">
          <PageHeroBackground alt={t("newsletter")} intensity="subtle" loading="lazy" />
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -left-10 -bottom-10 w-32 h-32 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none"
          />

          <div className="relative z-10">
            <h2 className="text-xl font-bold text-stone-900 dark:text-white font-serif">
              {t("newsletter")}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5c4936] dark:text-stone-300 font-medium">
              {t("newsletterSub")}
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>

      {/* গ্লোবাল অমনিসার্চ ডায়ালগ (অন-ডিমান্ড লেজি লোড) */}
      {searchDialogOpen && (
        <React.Suspense fallback={null}>
          <GlobalSearchDialog
            open={searchDialogOpen}
            onOpenChange={setSearchDialogOpen}
            initialQuery={searchDialogQuery}
          />
        </React.Suspense>
      )}
    </div>
  );
}

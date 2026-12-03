// src/lib/featuredArticles.ts
// Hook and utilities for dynamically loading the Top 15 Most-Read Featured Articles
// Backed by live visitor session analytics with instant 0ms precompiled fallback

import { useQuery } from "@tanstack/react-query";
import { getAnalyticsEndpoint } from "./visitorTracker";

export interface FeaturedArticleItem {
  slug: string;
  title_bn: string;
  title_en?: string | null;
  views: number;
  durationSeconds: number;
}

const DEFAULT_FEATURED: FeaturedArticleItem[] = [
  {
    slug: "primordial-element-of-creation-and-the-throne-hud-11-7",
    title_bn: "সৃষ্টির আদি উপাদান ও আরশ: সূরা হূদ ১১:৭-এর একটি কুরআনভিত্তিক ভাষাতাত্ত্বিক বিশ্লেষণ",
    title_en: "The Primordial Element of Creation and the Throne: A Quranic Linguistic Analysis of Surah Hud 11:7",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "zoroastrianism-history-theology-and-ancient-iranian-thought",
    title_bn: "জরাথুস্ট্রবাদ: ইতিহাস, ধর্মতত্ত্ব ও প্রাচীন ইরানি চিন্তার একটি একাডেমিক পাঠ",
    title_en: "Zoroastrianism: History, Theology, and an Academic Reading of Ancient Iranian Thought",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "namaz-salat-and-ancient-zoroastrian-prayer",
    title_bn: "নামাজ কি কুরআনের বিষয়? সালাত, সালাওয়াত এবং প্রাচীন জরথুস্ত্রীয় প্রার্থনার একটি তুলনামূলক পাঠ",
    title_en: "Is Namaz a Subject of the Quran? A Comparative Reading of Salat, Salawat, and Ancient Zoroastrian Prayer",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "animals-in-the-quran",
    title_bn: "কুরআনে প্রাণী: সৃষ্টিজগত, উপমা ও মানবচেতনার আয়না",
    title_en: "Animals in the Quran: Creation, Parables, and the Mirror of Human Consciousness",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "salat-two-spellings-two-meanings",
    title_bn: "সালাত: দুই বানান, দুই অর্থ?",
    title_en: "Salat: Two Spellings, Two Meanings?",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "nature-universe-and-creation-signs-in-quranic-verses",
    title_bn: "কুরআনের আয়াতে প্রকৃতি, মহাবিশ্ব ও সৃষ্টির নিদর্শন",
    title_en: "Nature, Universe and Signs of Creation in Quranic Verses",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "inviolability-of-revelation-surah-yunus-10-94-rhetorical-analysis",
    title_bn: "ওহীর অলঙ্ঘনীয়তা ও সূরা ইউনুসের ৯৪ নম্বর আয়াত: একটি অলংকারিক শর্তের মনস্তাত্ত্বিক বিশ্লেষণ",
    title_en: "Inviolability of Revelation and Surah Yunus Verse 94: Rhetorical Analysis",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-11-al-ahqaf-to-an-nas-grand-finale",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-১১ — মহাসমাপ্তি)",
    title_en: "Qul (Say) - Part 11: Al-Ahqaf to An-Nas (Grand Finale - Verses 301 to 332)",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-10-sad-az-zumar-to-al-jathiyah",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-১০)",
    title_en: "Qul (Say) - Part 10: Sad, Az-Zumar to Al-Jathiyah (Verses 271 to 300)",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-9-al-ankabut-ar-rum-to-as-saffat",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-৯)",
    title_en: "Qul (Say) - Part 9: Al-Ankabut, Ar-Rum to As-Saffat (Verses 241 to 270)",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-8-al-muminun-an-nur-to-al-ankabut",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-৮)",
    title_en: "Qul (Say) - Part 8: Al-Mu'minun, An-Nur to Al-Ankabut (Verses 211 to 240)",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-7-al-isra-al-kahf-to-al-muminun",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-৭)",
    title_en: "Qul (Say) - Part 7: Al-Isra, Al-Kahf to Al-Mu'minun (Verses 181 to 210)",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-6-hud-yusuf-ar-rad-to-al-isra",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-৬)",
    title_en: "Qul (Say) - Part 6: Hud, Yusuf, Ar-Ra'd to Al-Isra (Verses 151 to 180)",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-5-at-tawbah-yunus-and-hud",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-৫)",
    title_en: "Qul (Say) - Part 5: At-Tawbah, Yunus and Hud (Verses 121 to 150)",
    views: 0,
    durationSeconds: 0,
  },
  {
    slug: "qul-say-part-4-al-anam-al-araf-al-anfal-and-at-tawbah",
    title_bn: "قُلْ অর্থাৎ ‘বলুন’ বা ‘বল’ (পর্ব-৪)",
    title_en: "Qul (Say) - Part 4: Al-An'am, Al-A'raf, Al-Anfal and At-Tawbah (Verses 91 to 120)",
    views: 0,
    durationSeconds: 0,
  },
];

export function useFeaturedArticles() {
  return useQuery<FeaturedArticleItem[]>({
    queryKey: ["featured-articles-top15"],
    queryFn: async () => {
      try {
        const endpoint = getAnalyticsEndpoint();
        const res = await fetch(`${endpoint}?type=featured`, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Failed to fetch featured articles");
        const json = await res.json();
        if (Array.isArray(json?.topArticles) && json.topArticles.length > 0) {
          return json.topArticles.slice(0, 15);
        }
        return DEFAULT_FEATURED;
      } catch {
        return DEFAULT_FEATURED;
      }
    },
    initialData: DEFAULT_FEATURED,
    staleTime: 5 * 60 * 1000, // 5 minutes fresh time so initial load doesn't double-fetch
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchInterval: 5 * 60 * 1000, // Background poll every 5 minutes
  });
}

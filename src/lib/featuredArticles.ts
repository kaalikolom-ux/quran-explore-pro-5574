// src/lib/featuredArticles.ts
// Hook and utilities for dynamically loading the Top 15 Most-Read Featured Articles
// Backed by live visitor session analytics with instant 0ms precompiled fallback

import { useQuery } from "@tanstack/react-query";
import { ALL_ARTICLES_NAV } from "./allArticlesNav";
import { getAnalyticsEndpoint } from "./visitorTracker";

export interface FeaturedArticleItem {
  slug: string;
  title_bn: string;
  title_en?: string | null;
  views: number;
  durationSeconds: number;
}

const DEFAULT_FEATURED: FeaturedArticleItem[] = ALL_ARTICLES_NAV.slice(0, 15).map((a) => ({
  slug: a.slug,
  title_bn: a.title_bn,
  title_en: a.title_en || null,
  views: 0,
  durationSeconds: 0,
}));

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
    staleTime: 60 * 1000, // 1 minute fresh time
    refetchInterval: 5 * 60 * 1000, // Background poll every 5 minutes
  });
}

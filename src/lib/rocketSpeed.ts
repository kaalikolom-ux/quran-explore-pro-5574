import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface RocketSettings {
  enabled: boolean;
  instantHoverPreload: boolean;
  delayJsExecution: boolean;
  delayJsTimeoutSeconds: number;
  dnsPreconnect: boolean;
  lazyLoadMedia: boolean;
  criticalCssEnabled: boolean;
  lastWarmedAt?: string;
  warmedUrlsCount?: number;
}

export const DEFAULT_ROCKET_SETTINGS: RocketSettings = {
  enabled: true,
  instantHoverPreload: true,
  delayJsExecution: false,
  delayJsTimeoutSeconds: 3,
  dnsPreconnect: true,
  lazyLoadMedia: true,
  criticalCssEnabled: true,
};

const STORAGE_KEY = "quran_rocket_speed_settings";

export function getLocalRocketSettings(): RocketSettings {
  if (typeof window === "undefined") return DEFAULT_ROCKET_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_ROCKET_SETTINGS, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_ROCKET_SETTINGS;
}

export function saveLocalRocketSettings(settings: RocketSettings) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {}
}

export function useRocketSettings() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["site-settings-rocket-speed"],
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<RocketSettings> => {
      try {
        const { data, error } = await supabase
          .from("site_settings")
          .select("value")
          .eq("key", "rocket_speed_settings")
          .maybeSingle();

        if (!error && data?.value) {
          const val = typeof data.value === "string" ? JSON.parse(data.value) : data.value;
          const merged = { ...DEFAULT_ROCKET_SETTINGS, ...val };
          saveLocalRocketSettings(merged);
          return merged;
        }
      } catch {}
      return getLocalRocketSettings();
    },
  });

  const mutation = useMutation({
    mutationFn: async (newSettings: RocketSettings) => {
      saveLocalRocketSettings(newSettings);
      try {
        await supabase
          .from("site_settings")
          .upsert(
            { key: "rocket_speed_settings", value: newSettings as any },
            { onConflict: "key" }
          );
      } catch {}
      return newSettings;
    },
    onSuccess: (saved) => {
      queryClient.setQueryData(["site-settings-rocket-speed"], saved);
    },
  });

  return {
    settings: query.data || getLocalRocketSettings(),
    isLoading: query.isLoading,
    saveSettings: mutation.mutateAsync,
    isSaving: mutation.isPending,
  };
}

/**
 * WP-Rocket Instant Page Engine (Hover Preloading)
 * When enabled, hovering over any internal link prefetches the route in background
 */
export function initInstantPageEngine() {
  if (typeof window === "undefined") return () => {};

  const settings = getLocalRocketSettings();
  if (!settings.enabled || !settings.instantHoverPreload) return () => {};

  const prefetchedUrls = new Set<string>();

  const prefetchUrl = (url: string) => {
    if (prefetchedUrls.has(url)) return;
    prefetchedUrls.add(url);

    try {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = url;
      link.as = "document";
      document.head.appendChild(link);
    } catch {}
  };

  let hoverTimer: any = null;

  const handleMouseOver = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest("a");
    if (!anchor || !anchor.href) return;

    try {
      const parsed = new URL(anchor.href, window.location.origin);
      if (parsed.origin !== window.location.origin) return;
      if (parsed.pathname === window.location.pathname) return;
      if (parsed.pathname.startsWith("/admin")) return;
      if (anchor.dataset.noPreload !== undefined) return;

      // Wait 65ms of hover intent before prefetching to avoid bandwidth waste on quick sweeps
      hoverTimer = setTimeout(() => {
        prefetchUrl(parsed.href);
      }, 65);
    } catch {}
  };

  const handleMouseOut = () => {
    if (hoverTimer) {
      clearTimeout(hoverTimer);
      hoverTimer = null;
    }
  };

  const handleTouchStart = (e: TouchEvent) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest("a");
    if (!anchor || !anchor.href) return;

    try {
      const parsed = new URL(anchor.href, window.location.origin);
      if (parsed.origin === window.location.origin && parsed.pathname !== window.location.pathname) {
        prefetchUrl(parsed.href);
      }
    } catch {}
  };

  document.addEventListener("mouseover", handleMouseOver, { passive: true });
  document.addEventListener("mouseout", handleMouseOut, { passive: true });
  document.addEventListener("touchstart", handleTouchStart, { passive: true });

  return () => {
    document.removeEventListener("mouseover", handleMouseOver);
    document.removeEventListener("mouseout", handleMouseOut);
    document.removeEventListener("touchstart", handleTouchStart);
  };
}

/**
 * WP-Rocket Sitemap Preloader & Cache Warmer
 * Concurrently warms up URLs from sitemap.xml to prime Cloudflare Edge and Redis caches
 */
export async function warmupSitemapCache(
  onProgress?: (progress: { current: number; total: number; currentUrl: string; status: "warming" | "done" | "error" }) => void
): Promise<{ total: number; successful: number; failed: number; durationMs: number }> {
  const startTime = performance.now();
  let urls: string[] = [];

  try {
    const sitemapRes = await fetch("/sitemap.xml");
    const xmlText = await sitemapRes.text();
    const locMatches = [...xmlText.matchAll(/<loc>([^<]+)<\/loc>/g)];
    urls = locMatches.map((m) => m[1].trim()).filter((u) => u.startsWith("http"));
  } catch (err) {
    console.error("Failed to parse sitemap.xml for warmup", err);
  }

  // Fallback to essential core pages if sitemap is unreachable
  if (urls.length === 0) {
    urls = [
      "https://wooniche.com/",
      "https://wooniche.com/about",
      "https://wooniche.com/readme",
      "https://wooniche.com/articles",
      "https://wooniche.com/download",
      "https://wooniche.com/surah/1",
      "https://wooniche.com/surah/2",
      "https://wooniche.com/surah/36",
      "https://wooniche.com/surah/67",
      "https://wooniche.com/surah/114",
    ];
  }

  const total = urls.length;
  let successful = 0;
  let failed = 0;
  const concurrency = 6; // Warm 6 URLs in parallel for gentle edge priming

  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (url, idx) => {
        const itemIndex = i + idx + 1;
        onProgress?.({
          current: Math.min(itemIndex, total),
          total,
          currentUrl: url,
          status: "warming",
        });

        try {
          // Send request with special cache-warming header
          await fetch(url, {
            method: "GET",
            headers: {
              "X-Purpose": "cache-warmup",
              "Accept": "text/html,application/xhtml+xml",
            },
            mode: "no-cors",
          });
          successful++;
        } catch {
          failed++;
        }
      })
    );
  }

  const durationMs = Math.round(performance.now() - startTime);

  onProgress?.({
    current: total,
    total,
    currentUrl: "All URLs warmed successfully!",
    status: "done",
  });

  return { total, successful, failed, durationMs };
}

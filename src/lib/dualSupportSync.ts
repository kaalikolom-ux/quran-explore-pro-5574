import { useEffect, useState, useCallback, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { get, set } from "idb-keyval";

const SYNC_STORAGE_KEY = "quran_offline_dynamic_articles_v1";
const SYNC_TIMESTAMP_KEY = "quran_last_synced_at_v1";
const PENDING_QUEUE_KEY = "quran_pending_sync_queue_v1";

export interface PendingSyncItem {
  id: string;
  type: "create_article" | "update_article" | "trash_article";
  payload: any;
  createdAt: string;
}

export interface DualSyncStatus {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncedAt: string | null;
  pendingCount: number;
}

// Global in-memory listener set for sync state
type Listener = (status: DualSyncStatus) => void;
const listeners = new Set<Listener>();

let currentStatus: DualSyncStatus = {
  isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
  isSyncing: false,
  lastSyncedAt: null,
  pendingCount: 0,
};

function notifyListeners() {
  listeners.forEach((l) => l({ ...currentStatus }));
}

/** Get cached dynamic articles from IndexedDB / LocalStorage for instant offline view */
export async function getCachedDynamicArticles(): Promise<any[]> {
  try {
    const idbData = await get<any[]>(SYNC_STORAGE_KEY);
    if (Array.isArray(idbData) && idbData.length > 0) return idbData;

    if (typeof window !== "undefined") {
      const local = localStorage.getItem(SYNC_STORAGE_KEY);
      if (local) return JSON.parse(local);
    }
  } catch (e) {
    console.warn("Error reading cached dynamic articles:", e);
  }
  return [];
}

/** Cache dynamic articles to IndexedDB and LocalStorage for offline durability */
export async function cacheDynamicArticles(articles: any[]) {
  try {
    await set(SYNC_STORAGE_KEY, articles);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(articles.slice(0, 50)));
      } catch {}
    }
  } catch (e) {
    console.warn("Error caching dynamic articles:", e);
  }
}

/** Get a specific cached article by its slug or ID from IndexedDB */
export async function getCachedArticleBySlug(slug: string): Promise<any | null> {
  if (!slug) return null;
  try {
    let cleanSlug = slug;
    try {
      cleanSlug = decodeURIComponent(slug);
    } catch {}

    // 1. Check direct individual article key in IndexedDB
    const directSlug = await get<any>(`quran_offline_art_${slug}`);
    if (directSlug) return directSlug;

    if (cleanSlug !== slug) {
      const directClean = await get<any>(`quran_offline_art_${cleanSlug}`);
      if (directClean) return directClean;
    }

    // 2. Check in dynamic articles collection
    const list = await getCachedDynamicArticles();
    if (Array.isArray(list)) {
      const found = list.find(
        (a) => a.slug === slug || a.slug === cleanSlug || a.id === slug || a.id === cleanSlug
      );
      if (found) return found;
    }
  } catch (e) {
    console.warn("Error reading cached article by slug:", e);
  }
  return null;
}

/** Save an article to offline cache (both individual key and merged dynamic list) */
export async function saveArticleToOfflineCache(article: any): Promise<void> {
  if (!article) return;
  try {
    if (article.slug) {
      await set(`quran_offline_art_${article.slug}`, article);
    }
    if (article.id) {
      await set(`quran_offline_art_${article.id}`, article);
    }

    const list = await getCachedDynamicArticles();
    const idx = list.findIndex(
      (a) => (article.slug && a.slug === article.slug) || (article.id && a.id === article.id)
    );
    let updatedList: any[];
    if (idx >= 0) {
      updatedList = [...list];
      updatedList[idx] = { ...list[idx], ...article };
    } else {
      updatedList = [article, ...list];
    }
    await cacheDynamicArticles(updatedList);
  } catch (e) {
    console.warn("Error saving article to offline cache:", e);
  }
}

/** Fetch an article online from wooniche.com API and immediately cache it for offline reading */
export async function fetchAndCacheArticle(slug: string): Promise<any | null> {
  if (!slug || typeof navigator === "undefined" || !navigator.onLine) return null;
  try {
    let cleanSlug = slug;
    try {
      cleanSlug = decodeURIComponent(slug);
    } catch {}

    const isLocalOrApp =
      typeof window !== "undefined" &&
      (window.location.hostname.includes("androidplatform.net") ||
        window.location.hostname === "localhost" ||
        window.location.protocol === "file:");

    const baseUrl = isLocalOrApp ? "https://wooniche.com" : "";
    const apiUrl = `${baseUrl}/api/public/articles?slug=${encodeURIComponent(cleanSlug)}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(apiUrl, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    clearTimeout(timeout);

    if (res.ok) {
      const art = await res.json();
      if (art && !art.error) {
        await saveArticleToOfflineCache(art);
        return art;
      }
    }
  } catch (err) {
    console.warn("fetchAndCacheArticle network fetch error:", err);
  }
  return null;
}

/** Queue an action for when the app comes back online */
export async function queuePendingSync(item: Omit<PendingSyncItem, "id" | "createdAt">) {
  try {
    const queue = (await get<PendingSyncItem[]>(PENDING_QUEUE_KEY)) || [];
    const newItem: PendingSyncItem = {
      ...item,
      id: `queue-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    queue.push(newItem);
    await set(PENDING_QUEUE_KEY, queue);
    currentStatus.pendingCount = queue.length;
    notifyListeners();
  } catch (e) {
    console.warn("Error queuing pending sync item:", e);
  }
}

/** Flush and push all queued actions to Supabase when network is restored */
export async function flushPendingSyncQueue(): Promise<number> {
  let flushed = 0;
  try {
    const queue = (await get<PendingSyncItem[]>(PENDING_QUEUE_KEY)) || [];
    if (queue.length === 0) return 0;

    const remaining: PendingSyncItem[] = [];

    for (const item of queue) {
      try {
        if (item.type === "create_article") {
          const { error } = await supabase.from("articles").insert(item.payload);
          if (error) throw error;
          flushed++;
        } else if (item.type === "update_article") {
          const { error } = await supabase
            .from("articles")
            .update(item.payload.data)
            .eq("id", item.payload.id);
          if (error) throw error;
          flushed++;
        } else if (item.type === "trash_article") {
          const { error } = await supabase
            .from("articles")
            .update({ deleted_at: new Date().toISOString() })
            .eq("id", item.payload.id);
          if (error) throw error;
          flushed++;
        }
      } catch (err) {
        console.warn("Failed to sync item:", item, err);
        remaining.push(item);
      }
    }

    await set(PENDING_QUEUE_KEY, remaining);
    currentStatus.pendingCount = remaining.length;
    notifyListeners();
  } catch (e) {
    console.warn("Error flushing pending sync queue:", e);
  }
  return flushed;
}

/** Perform full bidirectional sync with wooniche.com API and Supabase */
export async function performDualSync(queryClient?: any): Promise<boolean> {
  if (currentStatus.isSyncing) return false;
  if (!navigator.onLine) {
    currentStatus.isOnline = false;
    notifyListeners();
    return false;
  }

  currentStatus.isSyncing = true;
  notifyListeners();

  try {
    // 1. Flush any pending offline changes
    await flushPendingSyncQueue();

    // 2. Fetch fresh published articles from wooniche.com public API (contains all static + DB articles)
    let apiArticles: any[] = [];
    try {
      const isLocalOrApp =
        typeof window !== "undefined" &&
        (window.location.hostname.includes("androidplatform.net") ||
          window.location.hostname === "localhost" ||
          window.location.protocol === "file:");

      const baseUrl = isLocalOrApp ? "https://wooniche.com" : "";
      const apiUrl = `${baseUrl}/api/public/articles?full=1`;

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);

      const res = await fetch(apiUrl, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      clearTimeout(timeout);

      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.articles)) {
          apiArticles = json.articles;
        }
      }
    } catch (apiErr) {
      console.warn("Dual sync: API fetch error, will fallback to Supabase:", apiErr);
    }

    // 3. Fetch fresh published and dynamic articles directly from Supabase
    let dbArticles: any[] = [];
    try {
      const { data, error } = await supabase
        .from("articles")
        .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted)")
        .order("created_at", { ascending: false });

      if (!error && Array.isArray(data)) {
        dbArticles = data;
      }
    } catch (dbErr) {
      console.warn("Dual sync: Supabase query error:", dbErr);
    }

    // 4. Merge API articles and DB articles cleanly (deduplicating by slug/id, latest timestamp wins)
    const combinedMap = new Map<string, any>();
    for (const art of dbArticles) {
      const key = art.slug || art.id;
      if (key) combinedMap.set(key, art);
    }
    for (const art of apiArticles) {
      const key = art.slug || art.id;
      if (key) {
        const existing = combinedMap.get(key);
        if (existing) {
          const tExist = new Date(existing.updated_at || existing.created_at || 0).getTime();
          const tNew = new Date(art.updated_at || art.created_at || 0).getTime();
          if (tNew >= tExist) combinedMap.set(key, art);
        } else {
          combinedMap.set(key, art);
        }
      }
    }

    const mergedArticles = Array.from(combinedMap.values());

    if (mergedArticles.length > 0) {
      // 5. Cache them locally for offline persistence
      await cacheDynamicArticles(mergedArticles);

      // Pre-cache individual top articles into IndexedDB for instant offline opening
      for (const art of mergedArticles.slice(0, 30)) {
        if (art.slug) {
          await set(`quran_offline_art_${art.slug}`, art).catch(() => {});
        }
        if (art.id) {
          await set(`quran_offline_art_${art.id}`, art).catch(() => {});
        }
      }

      const timestamp = new Date().toISOString();
      currentStatus.lastSyncedAt = timestamp;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(SYNC_TIMESTAMP_KEY, timestamp);
        } catch {}
      }
    }

    // 6. Invalidate TanStack Query caches so UI updates everywhere
    if (queryClient) {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      queryClient.invalidateQueries({ queryKey: ["article-single-detail"] });
      queryClient.invalidateQueries({ queryKey: ["article-prev-next-nav"] });
      queryClient.invalidateQueries({ queryKey: ["wp-admin-articles-summary"] });
      queryClient.invalidateQueries({ queryKey: ["global-search-articles"] });
      queryClient.invalidateQueries({ queryKey: ["categories-list"] });
      queryClient.invalidateQueries({ queryKey: ["authors-list"] });
    }

    currentStatus.isOnline = true;
    currentStatus.isSyncing = false;
    notifyListeners();
    return true;
  } catch (err) {
    console.warn("Dual sync error:", err);
    currentStatus.isSyncing = false;
    notifyListeners();
    return false;
  }
}

/**
 * Main React Hook for Dual Support (Offline + Online Sync)
 * Can be used in components to display sync status or trigger manual sync.
 */
export function useDualSupportSync() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<DualSyncStatus>(currentStatus);
  const isInitialMount = useRef(true);

  const handleSyncNow = useCallback(async () => {
    toast.promise(performDualSync(queryClient), {
      loading: "সার্ভারের সাথে সিঙ্ক হচ্ছে...",
      success: "ডাটা সফলভাবে সিঙ্ক সম্পন্ন হয়েছে!",
      error: "সিঙ্ক করতে ব্যর্থ হয়েছে (ইন্টারনেট কানেকশন চেক করুন)",
    });
  }, [queryClient]);

  useEffect(() => {
    // Register listener for global status updates
    listeners.add(setStatus);

    // Read stored last sync time
    if (typeof window !== "undefined") {
      const storedTime = localStorage.getItem(SYNC_TIMESTAMP_KEY);
      if (storedTime) {
        currentStatus.lastSyncedAt = storedTime;
        setStatus((s) => ({ ...s, lastSyncedAt: storedTime }));
      }
    }

    const onOnline = async () => {
      currentStatus.isOnline = true;
      notifyListeners();
      toast.info("ইন্টারনেটে সংযুক্ত হয়েছে — ক্লাউড ডাটা সিঙ্ক হচ্ছে...");
      const success = await performDualSync(queryClient);
      if (success) {
        toast.success("সবশেষ ডাটা স্বয়ংক্রিয়ভাবে সিঙ্ক সম্পন্ন হয়েছে!");
      }
    };

    const onOffline = () => {
      currentStatus.isOnline = false;
      notifyListeners();
      toast.warning("অফলাইন মোড সক্রিয় — স্থানীয় সংরক্ষিত ডাটা ব্যবহৃত হচ্ছে");
    };

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    // Initial check on mount: if online, perform background sync once
    if (isInitialMount.current && navigator.onLine) {
      isInitialMount.current = false;
      performDualSync(queryClient).catch(() => {});
    }

    return () => {
      listeners.delete(setStatus);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [queryClient]);

  return {
    ...status,
    syncNow: handleSyncNow,
  };
}

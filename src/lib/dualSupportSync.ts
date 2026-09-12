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

/** Perform full bidirectional sync with Supabase */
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

    // 2. Fetch fresh published and dynamic articles from Supabase
    const { data: dbArticles, error } = await supabase
      .from("articles")
      .select("*, author:authors(id, name_bn, name_en), category:categories(id, name_bn, name_en, slug)")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(dbArticles)) {
      // 3. Cache them locally for offline persistence
      await cacheDynamicArticles(dbArticles);

      const timestamp = new Date().toISOString();
      currentStatus.lastSyncedAt = timestamp;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(SYNC_TIMESTAMP_KEY, timestamp);
        } catch {}
      }
    }

    // 4. Invalidate TanStack Query caches so UI updates everywhere
    if (queryClient) {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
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

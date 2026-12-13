// src/lib/notifications.ts
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { scheduleOnFirstInteractionOrIdle } from "@/lib/utils";

export type NotificationKind = "post" | "translation";
export type NotificationAction = "added" | "updated";

export interface SiteNotificationItem {
  id: string;
  kind: NotificationKind;
  action: NotificationAction;
  title_bn: string;
  title_en: string;
  subtitle_bn: string;
  subtitle_en: string;
  preview_bn?: string | null;
  preview_en?: string | null;
  href: string;
  slug?: string;
  surah?: number;
  ayah?: number;
  langs?: string[];
  badge_bn: string;
  badge_en: string;
  timestamp: string;
  timestamp_ms: number;
}

export interface NotificationsFeedResponse {
  ok: boolean;
  items: SiteNotificationItem[];
  counts: {
    all: number;
    post: number;
    translation: number;
  };
  latest_ms: number;
  generated_at: string;
}

export const NOTIFICATIONS_DEFAULT_LIMIT = 50;
export const NOTIFICATIONS_LAST_SEEN_KEY = "quran_anwesha_notifications_last_seen_ms";
export const NOTIFICATIONS_READ_KEYS_STORAGE = "quran_anwesha_notifications_read_keys_v1";
export const NOTIFICATIONS_CACHE_STORAGE = "quran_anwesha_notifications_cache_v1";
export const NOTIFICATIONS_UPDATED_EVENT = "quran:notifications-updated";
export const NOTIFICATIONS_SEEN_EVENT = "quran:notifications-seen";
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBnDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatNotificationBadgeCount(count: number, lang: "bn" | "en"): string {
  if (count <= 0) return "";
  if (count > 99) return lang === "bn" ? "৯৯+" : "99+";
  return lang === "bn" ? toBnDigits(count) : String(count);
}

export function getNotificationVersionKey(item: Pick<SiteNotificationItem, "id" | "timestamp_ms">): string {
  return `${item.id}@${item.timestamp_ms}`;
}

export function getStoredNotificationsLastSeenMs(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_LAST_SEEN_KEY);
    if (!raw) return 0;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function getStoredReadNotificationKeys(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_READ_KEYS_STORAGE);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((v): v is string => typeof v === "string" && v.length > 0));
  } catch {
    return new Set();
  }
}

export function markNotificationVersionRead(
  item: Pick<SiteNotificationItem, "id" | "timestamp_ms">
): void {
  if (typeof window === "undefined") return;
  try {
    const key = getNotificationVersionKey(item);
    const current = getStoredReadNotificationKeys();
    if (current.has(key)) return;
    current.add(key);
    const trimmed = Array.from(current).slice(-120);
    window.localStorage.setItem(NOTIFICATIONS_READ_KEYS_STORAGE, JSON.stringify(trimmed));
    window.dispatchEvent(new CustomEvent(NOTIFICATIONS_SEEN_EVENT));
  } catch {}
}

export function setStoredNotificationsLastSeenMs(ms: number): void {
  if (typeof window === "undefined" || !Number.isFinite(ms) || ms <= 0) return;
  try {
    const current = getStoredNotificationsLastSeenMs();
    const next = Math.max(current, Math.floor(ms));
    window.localStorage.setItem(NOTIFICATIONS_LAST_SEEN_KEY, String(next));
    window.localStorage.removeItem(NOTIFICATIONS_READ_KEYS_STORAGE);
    window.dispatchEvent(new CustomEvent(NOTIFICATIONS_SEEN_EVENT, { detail: { lastSeenMs: next } }));
  } catch {}
}

export function resolveNotificationBaselineMs(
  items: SiteNotificationItem[],
  lastSeenMs: number,
  referenceNowMs?: number
): number {
  if (lastSeenMs > 0) return lastSeenMs;
  if (!Array.isArray(items) || items.length === 0) return 0;
  const anchorMs = referenceNowMs && referenceNowMs > 0 ? referenceNowMs : Date.now();
  const cutoff = anchorMs - THIRTY_DAYS_MS;
  const hasRecent = items.some((item) => item.timestamp_ms > cutoff);
  if (hasRecent) return cutoff;
  // Fallback when all recent updates are older than 30 days: highlight latest 5 items
  const fifthItem = items[Math.min(items.length - 1, 4)];
  return fifthItem ? Math.max(0, fifthItem.timestamp_ms - 1) : 0;
}

export function isNotificationUnread(
  item: SiteNotificationItem,
  baselineMs: number,
  readKeys: Set<string>
): boolean {
  if (!item || !item.timestamp_ms) return false;
  if (readKeys.has(getNotificationVersionKey(item))) return false;
  return item.timestamp_ms > baselineMs;
}

export function countUnreadNotifications(
  items: SiteNotificationItem[],
  lastSeenMs: number,
  readKeys: Set<string> = new Set(),
  referenceNowMs?: number
): number {
  if (!Array.isArray(items) || items.length === 0) return 0;
  const baselineMs = resolveNotificationBaselineMs(items, lastSeenMs, referenceNowMs);
  return items.filter((item) => isNotificationUnread(item, baselineMs, readKeys)).length;
}

function getCachedNotificationsSnapshot(): NotificationsFeedResponse | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_CACHE_STORAGE);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as NotificationsFeedResponse;
    if (parsed && Array.isArray(parsed.items)) return parsed;
    return undefined;
  } catch {
    return undefined;
  }
}

function saveCachedNotificationsSnapshot(data: NotificationsFeedResponse): void {
  if (typeof window === "undefined" || !data?.ok || !Array.isArray(data.items)) return;
  try {
    window.localStorage.setItem(NOTIFICATIONS_CACHE_STORAGE, JSON.stringify(data));
  } catch {}
}

export function dispatchNotificationsUpdated(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
}

export async function fetchSiteNotifications(
  limit = NOTIFICATIONS_DEFAULT_LIMIT,
  fresh = false
): Promise<NotificationsFeedResponse> {
  const safeLimit = Math.min(100, Math.max(10, Math.floor(limit)));
  const url = fresh
    ? `/api/public/notifications?limit=${safeLimit}&fresh=1&_t=${Date.now()}`
    : `/api/public/notifications?limit=${safeLimit}`;

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Notifications request failed (${res.status})`);
  }
  const data = (await res.json()) as NotificationsFeedResponse;
  saveCachedNotificationsSnapshot(data);
  return data;
}

export function useSiteNotifications(lang: "bn" | "en") {
  const queryClient = useQueryClient();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifReady, setNotifReady] = useState(false);
  const [isManualSyncing, setIsManualSyncing] = useState(false);
  const isSyncingFromDrawerRef = useRef(false);
  const [lastSeenMs, setLastSeenMs] = useState<number>(0);
  const [readKeys, setReadKeys] = useState<Set<string>>(() => new Set());
  const [cachedFallback, setCachedFallback] = useState<NotificationsFeedResponse | undefined>(undefined);

  useEffect(() => {
    setLastSeenMs(getStoredNotificationsLastSeenMs());
    setReadKeys(getStoredReadNotificationKeys());
    setCachedFallback(getCachedNotificationsSnapshot());

    const triggerReady = () => setNotifReady(true);
    const cleanupIdle = scheduleOnFirstInteractionOrIdle(triggerReady, 30000);
    // Also activate swiftly on desktop mouse movement or mobile touch without blocking initial PSI load
    const onPassiveMove = () => triggerReady();
    window.addEventListener("pointermove", onPassiveMove, { passive: true, once: true });
    window.addEventListener("touchstart", onPassiveMove, { passive: true, once: true });

    const syncSeenState = () => {
      setLastSeenMs(getStoredNotificationsLastSeenMs());
      setReadKeys(getStoredReadNotificationKeys());
    };
    const onStorage = (e: StorageEvent) => {
      if (
        e.key === NOTIFICATIONS_LAST_SEEN_KEY ||
        e.key === NOTIFICATIONS_READ_KEYS_STORAGE ||
        e.key === null
      ) {
        syncSeenState();
      }
    };
    window.addEventListener(NOTIFICATIONS_SEEN_EVENT, syncSeenState);
    window.addEventListener("storage", onStorage);

    return () => {
      cleanupIdle();
      window.removeEventListener("pointermove", onPassiveMove);
      window.removeEventListener("touchstart", onPassiveMove);
      window.removeEventListener(NOTIFICATIONS_SEEN_EVENT, syncSeenState);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const notificationsQuery = useQuery({
    queryKey: ["site-notifications", NOTIFICATIONS_DEFAULT_LIMIT],
    queryFn: () => fetchSiteNotifications(NOTIFICATIONS_DEFAULT_LIMIT, false),
    enabled: notifReady || notifOpen,
    initialData: cachedFallback,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    const handleContentUpdated = () => {
      if (isSyncingFromDrawerRef.current) return;
      setNotifReady(true);
      void queryClient.fetchQuery({
        queryKey: ["site-notifications", NOTIFICATIONS_DEFAULT_LIMIT],
        queryFn: () => fetchSiteNotifications(NOTIFICATIONS_DEFAULT_LIMIT, true),
        staleTime: 0,
      });
    };
    window.addEventListener("quran:verses-synced", handleContentUpdated);
    window.addEventListener("quran:articles-synced", handleContentUpdated);
    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, handleContentUpdated);
    return () => {
      window.removeEventListener("quran:verses-synced", handleContentUpdated);
      window.removeEventListener("quran:articles-synced", handleContentUpdated);
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, handleContentUpdated);
    };
  }, [queryClient]);

  const activeData = notificationsQuery.data ?? cachedFallback;
  const generatedAtMs = activeData?.generated_at ? Date.parse(activeData.generated_at) : undefined;
  const baselineMs = useMemo(
    () =>
      resolveNotificationBaselineMs(
        activeData?.items ?? [],
        lastSeenMs,
        generatedAtMs && Number.isFinite(generatedAtMs) ? generatedAtMs : undefined
      ),
    [activeData?.items, lastSeenMs, generatedAtMs]
  );

  const unreadCount = useMemo(
    () =>
      (activeData?.items ?? []).filter((item) =>
        isNotificationUnread(item, baselineMs, readKeys)
      ).length,
    [activeData?.items, baselineMs, readKeys]
  );

  const openNotifications = useCallback(() => {
    setNotifReady(true);
    setNotifOpen(true);
  }, []);

  const markItemRead = useCallback((item: SiteNotificationItem) => {
    markNotificationVersionRead(item);
    setReadKeys(getStoredReadNotificationKeys());
  }, []);

  const markAllRead = useCallback(() => {
    const latestMs = activeData?.latest_ms || Date.now();
    setStoredNotificationsLastSeenMs(latestMs);
    setLastSeenMs(latestMs);
    setReadKeys(new Set());
  }, [activeData?.latest_ms]);

  const refreshAndSync = useCallback(async () => {
    if (isManualSyncing) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      toast.warning(
        lang === "bn"
          ? "অফলাইন মোড সক্রিয় — ইন্টারনেট সংযোগ পেলে সিঙ্ক হবে"
          : "Offline mode active — will sync when online"
      );
      return;
    }

    setIsManualSyncing(true);
    isSyncingFromDrawerRef.current = true;
    const syncTask = (async () => {
      const freshPromise = queryClient.fetchQuery({
        queryKey: ["site-notifications", NOTIFICATIONS_DEFAULT_LIMIT],
        queryFn: () => fetchSiteNotifications(NOTIFICATIONS_DEFAULT_LIMIT, true),
        staleTime: 0,
      });

      const dualSyncPromise = import("@/lib/dualSupportSync")
        .then(({ performDualSync }) => performDualSync(queryClient))
        .catch(() => false);

      const [freshData] = await Promise.all([freshPromise, dualSyncPromise]);
      return freshData;
    })();

    try {
      await toast.promise(syncTask, {
        loading:
          lang === "bn"
            ? "নোটিফিকেশন, আর্টিকেল ও অনুবাদ সিঙ্ক হচ্ছে..."
            : "Syncing notifications, articles & translations...",
        success:
          lang === "bn"
            ? "সর্বশেষ নোটিফিকেশন, আর্টিকেল ও অনুবাদ সিঙ্ক সম্পন্ন হয়েছে!"
            : "Notifications, articles & translations synced!",
        error:
          lang === "bn"
            ? "সিঙ্ক করতে সমস্যা হয়েছে — আবার চেষ্টা করুন"
            : "Sync failed — please try again",
      });
    } catch {
      // toast.promise handles error state cleanly
    } finally {
      isSyncingFromDrawerRef.current = false;
      setIsManualSyncing(false);
    }
  }, [isManualSyncing, lang, queryClient]);

  return {
    notifOpen,
    setNotifOpen,
    data: activeData,
    isLoading: notificationsQuery.isLoading && !activeData,
    isFetching: notificationsQuery.isFetching || isManualSyncing,
    error: notificationsQuery.error instanceof Error ? notificationsQuery.error : null,
    unreadCount,
    baselineMs,
    readKeys,
    openNotifications,
    markItemRead,
    markAllRead,
    refreshAndSync,
  };
}

const BN_MONTHS = [
  "জানু",
  "ফেব্রু",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টে",
  "অক্টো",
  "নভে",
  "ডিসে",
];

const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatNotificationTimeLabel(timestampMs: number, lang: "bn" | "en"): string {
  if (!Number.isFinite(timestampMs) || timestampMs <= 0) {
    return lang === "bn" ? "সাম্প্রতিক" : "Recent";
  }

  const diffMs = Math.max(0, Date.now() - timestampMs);
  const diffMin = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffMs / 86_400_000);

  if (diffMin < 2) {
    return lang === "bn" ? "এইমাত্র" : "Just now";
  }
  if (diffMin < 60) {
    return lang === "bn" ? `${toBnDigits(diffMin)} মিনিট আগে` : `${diffMin}m ago`;
  }
  if (diffHours < 24) {
    return lang === "bn" ? `${toBnDigits(diffHours)} ঘণ্টা আগে` : `${diffHours}h ago`;
  }
  if (diffDays === 1) {
    return lang === "bn" ? "গতকাল" : "Yesterday";
  }
  if (diffDays < 7) {
    return lang === "bn" ? `${toBnDigits(diffDays)} দিন আগে` : `${diffDays}d ago`;
  }

  const d = new Date(timestampMs);
  const day = d.getDate();
  const monthIdx = d.getMonth();
  const year = d.getFullYear();

  if (lang === "bn") {
    return `${toBnDigits(day)} ${BN_MONTHS[monthIdx] || ""} ${toBnDigits(year)}`;
  }
  return `${EN_MONTHS[monthIdx] || ""} ${day}, ${year}`;
}

// src/lib/notifications.ts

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

export const NOTIFICATIONS_LAST_SEEN_KEY = "quran_anwesha_notifications_last_seen_ms";
export const NOTIFICATIONS_UPDATED_EVENT = "quran:notifications-updated";
export const NOTIFICATIONS_SEEN_EVENT = "quran:notifications-seen";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBnDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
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

export function setStoredNotificationsLastSeenMs(ms: number): void {
  if (typeof window === "undefined" || !Number.isFinite(ms) || ms <= 0) return;
  try {
    const current = getStoredNotificationsLastSeenMs();
    const next = Math.max(current, Math.floor(ms));
    window.localStorage.setItem(NOTIFICATIONS_LAST_SEEN_KEY, String(next));
    window.dispatchEvent(new CustomEvent(NOTIFICATIONS_SEEN_EVENT, { detail: { lastSeenMs: next } }));
  } catch {}
}

export function countUnreadNotifications(
  items: SiteNotificationItem[],
  lastSeenMs: number,
  nowMs = Date.now()
): number {
  if (!Array.isArray(items) || items.length === 0) return 0;
  if (lastSeenMs > 0) {
    return items.filter((item) => item.timestamp_ms > lastSeenMs).length;
  }
  const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  const recentCount = items.filter((item) => nowMs - item.timestamp_ms <= thirtyDaysMs).length;
  return recentCount > 0 ? recentCount : Math.min(items.length, 5);
}

export function dispatchNotificationsUpdated(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
}

export async function fetchSiteNotifications(
  limit = 35,
  fresh = false
): Promise<NotificationsFeedResponse> {
  const safeLimit = Math.min(50, Math.max(10, Math.floor(limit)));
  const url = fresh
    ? `/api/public/notifications?limit=${safeLimit}&fresh=1&_t=${Date.now()}`
    : `/api/public/notifications?limit=${safeLimit}`;

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Notifications request failed (${res.status})`);
  }
  return (await res.json()) as NotificationsFeedResponse;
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

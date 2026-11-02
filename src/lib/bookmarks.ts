// src/lib/bookmarks.ts
import { useEffect, useState } from "react";
import { getStoredAuthToken, onAuthChange } from "@/lib/auth";

export type BookmarkTarget =
  | { kind: "surah"; surah: number; label: string; slug?: never; ayah?: never }
  | { kind: "ayah"; surah: number; ayah: number; label: string; slug?: never }
  | { kind: "article"; slug: string; label: string; surah?: never; ayah?: never };

const KEY = "quran_anwesha_bookmarks_v1";

export function getBookmarks(): BookmarkTarget[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isBookmarked(target: BookmarkTarget): boolean {
  const all = getBookmarks();
  return all.some((b) => {
    if (b.kind === "article" && target.kind === "article") {
      return b.slug === target.slug;
    }
    if (b.kind === "surah" && target.kind === "surah") {
      return b.surah === target.surah;
    }
    if (b.kind === "ayah" && target.kind === "ayah") {
      return b.surah === target.surah && b.ayah === target.ayah;
    }
    return false;
  });
}

// Background sync with Cloudflare D1
function syncBookmarkWithD1(action: "toggle" | "clear" | "sync", target?: BookmarkTarget, list?: BookmarkTarget[]) {
  if (typeof window === "undefined") return;
  const token = getStoredAuthToken();
  if (!token) return;

  fetch("/api/public/bookmarks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ action, target, bookmarks: list }),
  }).catch(() => {});
}

// Background fetch from Cloudflare D1 on user login
let _syncedWithD1 = false;

if (typeof window !== "undefined") {
  onAuthChange(() => {
    _syncedWithD1 = false;
  });
}
export function syncCloudBookmarks() {
  if (typeof window === "undefined" || _syncedWithD1) return;
  const token = getStoredAuthToken();
  if (!token) return;
  _syncedWithD1 = true;

  fetch("/api/public/bookmarks", {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.ok && Array.isArray(data.bookmarks) && data.bookmarks.length > 0) {
        const local = getBookmarks();
        // Merge cloud bookmarks with local
        const merged = [...local];
        for (const cb of data.bookmarks) {
          const exists = merged.some((lb) => {
            if (lb.kind === "article" && cb.kind === "article") return lb.slug === cb.slug;
            if (lb.kind === "surah" && cb.kind === "surah") return lb.surah === cb.surah;
            if (lb.kind === "ayah" && cb.kind === "ayah") return lb.surah === cb.surah && lb.ayah === cb.ayah;
            return false;
          });
          if (!exists) merged.push(cb);
        }
        localStorage.setItem(KEY, JSON.stringify(merged));
        window.dispatchEvent(new Event("bookmarks-updated"));
      } else {
        // Push local bookmarks to cloud
        const local = getBookmarks();
        if (local.length > 0) {
          syncBookmarkWithD1("sync", undefined, local);
        }
      }
    })
    .catch(() => {});
}

export function toggleBookmark(target: BookmarkTarget): boolean {
  const all = getBookmarks();
  const exists = isBookmarked(target);
  let updated: BookmarkTarget[];

  if (exists) {
    updated = all.filter((b) => {
      if (b.kind === "article" && target.kind === "article") {
        return b.slug !== target.slug;
      }
      if (b.kind === "surah" && target.kind === "surah") {
        return b.surah !== target.surah;
      }
      if (b.kind === "ayah" && target.kind === "ayah") {
        return !(b.surah === target.surah && b.ayah === target.ayah);
      }
      return true;
    });
  } else {
    updated = [target, ...all];
  }

  localStorage.setItem(KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("bookmarks-updated"));

  // Fire D1 sync in background
  syncBookmarkWithD1("toggle", target);

  return !exists;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkTarget[]>(getBookmarks);

  useEffect(() => {
    syncCloudBookmarks();
    const handler = () => setBookmarks(getBookmarks());
    window.addEventListener("bookmarks-updated", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("bookmarks-updated", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  return {
    bookmarks,
    isBookmarked: (target: BookmarkTarget) =>
      bookmarks.some((b) => {
        if (b.kind === "article" && target.kind === "article") {
          return b.slug === target.slug;
        }
        if (b.kind === "surah" && target.kind === "surah") {
          return b.surah === target.surah;
        }
        if (b.kind === "ayah" && target.kind === "ayah") {
          return b.surah === target.surah && b.ayah === target.ayah;
        }
        return false;
      }),
    toggle: (target: BookmarkTarget) => toggleBookmark(target),
    removeBookmark: (target: BookmarkTarget) => toggleBookmark(target),
    clearBookmarks: () => {
      localStorage.removeItem(KEY);
      window.dispatchEvent(new Event("bookmarks-updated"));
      syncBookmarkWithD1("clear");
    },
  };
}
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { fetchPublicSettings } from "@/lib/site";

export type DisplayLayers = {
  showArabic: boolean;
  showWordByWord: boolean;
  showTransliteration: boolean;
  showConventionalBn: boolean;
  showConventionalEn: boolean;
  // 7 Renowned English Translations (Corpus Quran Standards)
  showSahih: boolean;
  showPickthall: boolean;
  showYusufAli: boolean;
  showShakir: boolean;
  showSarwar: boolean;
  showMohsinKhan: boolean;
  showArberry: boolean;
  showModernBn: boolean;
  showModernEn: boolean;
  showScientificBn: boolean;
  showScientificEn: boolean;
  showLexicon: boolean;
  showLexiconModern: boolean;
  showLexiconScientific: boolean;
  showMetaData: boolean;
  showSurahScientificMeaning: boolean;
  showLogicalConsistency: boolean;
  showAudioPlayback: boolean;
};

export type ThemeMode = "dark" | "sepia";

export type WordByWordMode = "conventional" | "modern" | "scientific";

export type Prefs = DisplayLayers & {
  lang: "bn" | "en";
  dark: boolean;
  themeMode?: ThemeMode;
  _themeLuxuryGoldV1?: boolean;
  _themeLightDefaultV2?: boolean;
  _themeViewportDefaultV3?: boolean;
  _themeAlwaysResetV4?: boolean;
  _themeUserSelected?: boolean;
  arabicFontSize: number;
  translationFontSize: number;
  wordByWordMode: WordByWordMode;
};

export function isMobileViewport(): boolean {
  if (typeof window === "undefined") return true;
  return Boolean(
    window.innerWidth < 1024 ||
      (window as any).QuranNative ||
      (typeof navigator !== "undefined" && navigator.userAgent.includes("QuranExplorer"))
  );
}

export const USER_THEME_STORAGE_KEY = "quran_explorer_user_theme_v1";

// In-memory cache of active theme mode within the live visit
let sessionThemeOverride: ThemeMode | null = null;

export function getSavedUserThemeChoice(): ThemeMode | null {
  if (typeof window === "undefined") return null;
  try {
    const direct = localStorage.getItem(USER_THEME_STORAGE_KEY);
    if (direct === "dark" || direct === "sepia") return direct;
    const raw = localStorage.getItem("quran_explorer_unified_prefs_v1");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        parsed._themeUserSelected === true &&
        (parsed.themeMode === "dark" || parsed.themeMode === "sepia")
      ) {
        return parsed.themeMode;
      }
    }
  } catch {}
  return null;
}

export function getViewportDefaultThemeMode(): ThemeMode {
  return isMobileViewport() ? "sepia" : "dark";
}

export const DEFAULT_PREFS: Prefs = {
  lang: "bn",
  dark: false,
  themeMode: "sepia",
  arabicFontSize: 22,
  translationFontSize: 12,
  wordByWordMode: "conventional",
  showArabic: true,
  showWordByWord: true,
  showTransliteration: true,
  showConventionalBn: true,
  showConventionalEn: true,
  // 7 Renowned English Translations
  showSahih: true,
  showPickthall: true,
  showYusufAli: true,
  showShakir: true,
  showSarwar: true,
  showMohsinKhan: true,
  showArberry: true,
  showModernBn: true,
  showModernEn: true,
  showScientificBn: true,
  showScientificEn: true,
  showLexicon: true,
  showLexiconModern: true,
  showLexiconScientific: true,
  showMetaData: true,
  showSurahScientificMeaning: true,
  showLogicalConsistency: true,
  showAudioPlayback: true,
};

export type PublicDisplayPermissions = {
  showArabic: boolean;
  showWordByWord: boolean;
  showTransliteration: boolean;
  showConventionalBn: boolean;
  showConventionalEn: boolean;
  // 7 Renowned English Translations
  showSahih: boolean;
  showPickthall: boolean;
  showYusufAli: boolean;
  showShakir: boolean;
  showSarwar: boolean;
  showMohsinKhan: boolean;
  showArberry: boolean;
  showModernBn: boolean;
  showModernEn: boolean;
  showScientificBn: boolean;
  showScientificEn: boolean;
  showLexicon: boolean;
  showLexiconModern: boolean;
  showLexiconScientific: boolean;
  showMetaData: boolean;
  showSurahScientificMeaning: boolean;
  showLogicalConsistency: boolean;
  showAudioPlayback: boolean;
};

export const DEFAULT_PUBLIC_PERMISSIONS: PublicDisplayPermissions = {
  showArabic: true,
  showWordByWord: true,
  showTransliteration: true,
  showConventionalBn: true,
  showConventionalEn: false,
  // 7 Renowned English Translations
  showSahih: true,
  showPickthall: true,
  showYusufAli: true,
  showShakir: true,
  showSarwar: true,
  showMohsinKhan: true,
  showArberry: true,
  showModernBn: true,
  showModernEn: true,
  showScientificBn: true,
  showScientificEn: true,
  showLexicon: true,
  showLexiconModern: true,
  showLexiconScientific: true,
  showMetaData: true,
  showSurahScientificMeaning: true,
  showLogicalConsistency: true,
  showAudioPlayback: true,
};

export function getBaseApiUrl(): string {
  if (typeof window === "undefined") return "";
  const origin = window.location.origin || "";
  const hostname = window.location.hostname || "";
  const isMobile =
    hostname.includes("androidplatform.net") ||
    origin.startsWith("capacitor://") ||
    origin.startsWith("ionic://") ||
    origin.startsWith("file:") ||
    (typeof window !== "undefined" && (window as any).Capacitor !== undefined);
  return isMobile ? "https://www.quraan.bd" : "";
}

export const STORAGE_KEY = "quran_explorer_unified_prefs_v1";
export const USER_PREFS_OWNER_KEY = "quran_explorer_prefs_owner_v1";
export const GUEST_PREFS_BACKUP_KEY = "quran_explorer_guest_prefs_v1";
export const PUBLIC_PERMS_STORAGE_KEY = "quran_explorer_public_display_permissions_v1";
export const SURAH_AUDIO_PERMS_STORAGE_KEY = "quran_explorer_surah_audio_permissions_v1";

export type CloudPrefStatus = "idle" | "loading" | "saving" | "saved" | "error";

const SYNCABLE_LAYER_KEYS: (keyof DisplayLayers)[] = [
  "showArabic",
  "showWordByWord",
  "showTransliteration",
  "showConventionalBn",
  "showConventionalEn",
  "showSahih",
  "showPickthall",
  "showYusufAli",
  "showShakir",
  "showSarwar",
  "showMohsinKhan",
  "showArberry",
  "showModernBn",
  "showModernEn",
  "showScientificBn",
  "showScientificEn",
  "showLexicon",
  "showLexiconModern",
  "showLexiconScientific",
  "showMetaData",
  "showSurahScientificMeaning",
  "showLogicalConsistency",
  "showAudioPlayback",
];

function extractSyncableAccountPrefs(p: Prefs): Partial<Prefs> {
  const out: Partial<Prefs> = {
    lang: p.lang,
    arabicFontSize: p.arabicFontSize,
    translationFontSize: p.translationFontSize,
    wordByWordMode: p.wordByWordMode,
  };
  for (const key of SYNCABLE_LAYER_KEYS) {
    out[key] = Boolean(p[key]);
  }
  return out;
}

function getUserPrefsCacheKey(userId: string) {
  return `quran_explorer_user_prefs_${userId}`;
}

export type SurahAudioPermissions = Record<number, boolean>;

export function getStoredSurahAudioPermissions(): SurahAudioPermissions {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(SURAH_AUDIO_PERMS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function getStoredPrefs(): Prefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  const mobileVp = isMobileViewport();
  const savedUserChoice = mobileVp ? null : getSavedUserThemeChoice();
  const vpDefaultMode = getViewportDefaultThemeMode();
  const activeMode: ThemeMode = mobileVp
    ? "sepia"
    : savedUserChoice ?? sessionThemeOverride ?? vpDefaultMode;
  const vpFallback: Prefs = {
    ...DEFAULT_PREFS,
    themeMode: activeMode,
    dark: activeMode === "dark",
    _themeLuxuryGoldV1: true,
    _themeLightDefaultV2: true,
    _themeViewportDefaultV3: true,
    _themeUserSelected: Boolean(savedUserChoice),
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return vpFallback;
    const parsed = JSON.parse(raw);
    if (parsed.arabicFontSize === 28) parsed.arabicFontSize = 22;
    if (parsed.translationFontSize === 15) parsed.translationFontSize = 12;
    if (parsed.showAudioPlayback === undefined) parsed.showAudioPlayback = true;

    // Auto-migrate: Ensure all translation layers and metadata are active by default
    if (!parsed._layersMigratedV4) {
      if (parsed.showSahih === undefined) parsed.showSahih = true;
      if (parsed.showPickthall === undefined) parsed.showPickthall = true;
      if (parsed.showYusufAli === undefined) parsed.showYusufAli = true;
      if (parsed.showShakir === undefined) parsed.showShakir = true;
      if (parsed.showSarwar === undefined) parsed.showSarwar = true;
      if (parsed.showMohsinKhan === undefined) parsed.showMohsinKhan = true;
      if (parsed.showArberry === undefined) parsed.showArberry = true;
      if (parsed.showModernBn === undefined) parsed.showModernBn = true;
      if (parsed.showModernEn === undefined) parsed.showModernEn = true;
      if (parsed.showScientificBn === undefined) parsed.showScientificBn = true;
      if (parsed.showScientificEn === undefined) parsed.showScientificEn = true;
      if (parsed.showLexicon === undefined) parsed.showLexicon = true;
      if (parsed.showLexiconModern === undefined) parsed.showLexiconModern = true;
      if (parsed.showLexiconScientific === undefined || parsed.showLexiconScientific === false) parsed.showLexiconScientific = true;
      if (parsed.showMetaData === undefined || parsed.showMetaData === false) parsed.showMetaData = true;
      if (parsed.showSurahScientificMeaning === undefined || parsed.showSurahScientificMeaning === false) parsed.showSurahScientificMeaning = true;
      if (parsed.showLogicalConsistency === undefined || parsed.showLogicalConsistency === false) parsed.showLogicalConsistency = true;
      if (parsed.showAudioPlayback === undefined) parsed.showAudioPlayback = true;
      parsed._layersMigratedV4 = true;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      } catch {}
    }

    // Honor any user-selected Light/Dark theme permanently; only use viewport default when unset.
    if (!savedUserChoice && (parsed.themeMode !== vpDefaultMode || parsed.dark !== (vpDefaultMode === "dark"))) {
      parsed.themeMode = vpDefaultMode;
      parsed.dark = vpDefaultMode === "dark";
      parsed._themeLuxuryGoldV1 = true;
      parsed._themeLightDefaultV2 = true;
      parsed._themeViewportDefaultV3 = true;
      parsed._themeUserSelected = false;
    }

    return {
      ...DEFAULT_PREFS,
      ...parsed,
      themeMode: activeMode,
      dark: activeMode === "dark",
      _themeUserSelected: Boolean(savedUserChoice),
    };
  } catch {
    return vpFallback;
  }
}

export function savePrefs(newPrefs: Prefs) {
  if (typeof window === "undefined") return;
  const mobileVp = isMobileViewport();
  const savedChoice = getSavedUserThemeChoice();
  const explicitFromNew: ThemeMode | null =
    !mobileVp &&
    newPrefs._themeUserSelected === true &&
    (newPrefs.themeMode === "dark" || newPrefs.themeMode === "sepia")
      ? newPrefs.themeMode
      : null;
  const effectiveUserChoice = explicitFromNew ?? savedChoice;
  const resolvedMode: ThemeMode = mobileVp
    ? "sepia"
    : effectiveUserChoice ?? getViewportDefaultThemeMode();
  const persistedPrefs: Prefs = {
    ...newPrefs,
    themeMode: resolvedMode,
    dark: resolvedMode === "dark",
    _themeViewportDefaultV3: true,
    _themeUserSelected: Boolean(effectiveUserChoice),
  };
  if (effectiveUserChoice && !mobileVp) {
    try {
      localStorage.setItem(USER_THEME_STORAGE_KEY, effectiveUserChoice);
    } catch {}
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persistedPrefs));
  window.dispatchEvent(new Event("prefs-updated"));
}

export function getStoredPublicPermissions(): PublicDisplayPermissions {
  if (typeof window === "undefined") return DEFAULT_PUBLIC_PERMISSIONS;
  try {
    const raw = localStorage.getItem(PUBLIC_PERMS_STORAGE_KEY);
    if (!raw) return DEFAULT_PUBLIC_PERMISSIONS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PUBLIC_PERMISSIONS,
      ...parsed,
    };
  } catch {
    return DEFAULT_PUBLIC_PERMISSIONS;
  }
}

type PrefsContextType = {
  prefs: Prefs;
  publicPermissions: PublicDisplayPermissions;
  userPermissions: PublicDisplayPermissions | null;
  surahAudioPermissions: SurahAudioPermissions;
  lang: "bn" | "en";
  dark: boolean;
  themeMode: ThemeMode;
  setDark: (dark: boolean) => void;
  setThemeMode: (mode: ThemeMode) => void;
  toggleLang: () => void;
  updatePref: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void;
  updatePrefs: (patch: Partial<Prefs>) => void;
  cloudPrefStatus: CloudPrefStatus;
  lastCloudSavedAt: string | null;
  saveUserPrefsToCloud: (explicitPrefs?: Prefs) => Promise<boolean>;
  resetUserPrefs: () => Promise<boolean>;
  updatePublicPermission: (key: keyof PublicDisplayPermissions, value: boolean) => Promise<void>;
  bulkUpdatePublicPermissions: (allowed: boolean) => Promise<void>;
  updateSurahAudioPermission: (surahId: number, allowed: boolean) => Promise<void>;
  bulkUpdateSurahAudioPermissions: (allowed: boolean) => Promise<void>;
  isLayerAllowed: (layerKey: keyof PublicDisplayPermissions, isAdmin?: boolean) => boolean;
  isSurahAudioAllowed: (surahId: number, isAdmin?: boolean) => boolean;
  t: (key: string) => string;
};

const PrefsContext = createContext<PrefsContextType | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  // Always start with SSR-matching defaults during initial hydration pass so
  // Desktop dark mode / stored client prefs never cause React hydration mismatch (#418).
  // The pre-paint <head> script already sets html.dark / .theme-sepia at 0ms.
  const [prefs, setPrefsState] = useState<Prefs>(DEFAULT_PREFS);
  const [mobileViewport, setMobileViewport] = useState<boolean>(false);
  const [publicPermissions, setPublicPermissions] = useState<PublicDisplayPermissions>(DEFAULT_PUBLIC_PERMISSIONS);
  const [surahAudioPermissions, setSurahAudioPermissions] = useState<SurahAudioPermissions>({});
  const [userPermissions, setUserPermissions] = useState<PublicDisplayPermissions | null>(null);
  const [cloudPrefStatus, setCloudPrefStatus] = useState<CloudPrefStatus>("idle");
  const [lastCloudSavedAt, setLastCloudSavedAt] = useState<string | null>(null);
  const activeUserIdRef = useRef<string | null>(null);
  const cloudSaveTimerRef = useRef<number | null>(null);
  const lastLocalPrefMutationRef = useRef<number>(0);
  const hasSyncedClientPrefsRef = useRef(false);

  useEffect(() => {
    const syncIfChanged = <T,>(setter: React.Dispatch<React.SetStateAction<T>>, nextVal: T) => {
      setter((prev) => (JSON.stringify(prev) === JSON.stringify(nextVal) ? prev : nextVal));
    };
    const handleUpdate = () => {
      setMobileViewport(isMobileViewport());
      syncIfChanged(setPrefsState, getStoredPrefs());
      syncIfChanged(setPublicPermissions, getStoredPublicPermissions());
      syncIfChanged(setSurahAudioPermissions, getStoredSurahAudioPermissions());
    };
    hasSyncedClientPrefsRef.current = true;
    handleUpdate();
    window.addEventListener("prefs-updated", handleUpdate);
    window.addEventListener("public-perms-updated", handleUpdate);
    window.addEventListener("surah-audio-perms-updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("prefs-updated", handleUpdate);
      window.removeEventListener("public-perms-updated", handleUpdate);
      window.removeEventListener("surah-audio-perms-updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  // Sync public permissions from fast Redis-backed /api/public/settings endpoint or direct Supabase fallback
  useEffect(() => {
    let isCancelled = false;

    const applyPublicData = (data: any) => {
      if (!data || isCancelled) return;
      if (data.public_display_permissions) {
        const merged = {
          ...DEFAULT_PUBLIC_PERMISSIONS,
          ...data.public_display_permissions,
        };
        setPublicPermissions((prev) => (JSON.stringify(prev) === JSON.stringify(merged) ? prev : merged));
        try {
          localStorage.setItem(PUBLIC_PERMS_STORAGE_KEY, JSON.stringify(merged));
        } catch {}
      }
      if (data.surah_audio_permissions) {
        const nextSurahAudio = data.surah_audio_permissions;
        setSurahAudioPermissions((prev) =>
          JSON.stringify(prev) === JSON.stringify(nextSurahAudio) ? prev : nextSurahAudio
        );
        try {
          localStorage.setItem(
            SURAH_AUDIO_PERMS_STORAGE_KEY,
            JSON.stringify(nextSurahAudio)
          );
        } catch {}
      }
    };

    const syncFromSupabaseDirectly = async () => {
      try {
        const { supabase } = await import("@/integrations/supabase/client");
        const { data: rows } = await supabase
          .from("site_settings")
          .select("key, value")
          .in("key", [
            "public_display_permissions",
            "surah_audio_permissions",
          ]);

        if (rows && rows.length > 0) {
          const directData: Record<string, any> = {};
          for (const r of rows) {
            try {
              directData[r.key] = typeof r.value === "string" ? JSON.parse(r.value) : r.value;
            } catch {
              directData[r.key] = r.value;
            }
          }
          applyPublicData(directData);
        }
      } catch {
        // Keep current cache on connection failure
      }
    };

    const syncPublicSettings = async (forceRefresh = false) => {
      const baseUrl = getBaseApiUrl();
      try {
        let data: any = null;
        if (!baseUrl) {
          data = await fetchPublicSettings(forceRefresh);
        } else {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 6000);
          const url = forceRefresh
            ? `${baseUrl}/api/public/settings?_t=${Date.now()}`
            : `${baseUrl}/api/public/settings`;
          const res = await fetch(url, {
            ...(forceRefresh ? { cache: "no-store" as RequestCache } : {}),
            signal: controller.signal,
          });
          clearTimeout(timeoutId);
          if (res.ok) {
            data = await res.json();
          }
        }
        if (data && (data.public_display_permissions || data.surah_audio_permissions)) {
          applyPublicData(data);
          return;
        }
        await syncFromSupabaseDirectly();
      } catch {
        await syncFromSupabaseDirectly();
      }
    };

    syncPublicSettings(false);

    const handleVisibility = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        syncPublicSettings(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      isCancelled = true;
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // 2. Individual user permissions if logged in (only loads vendor-supabase when user is signed in)
  useEffect(() => {
    let isCancelled = false;
    let unsubscribeAuth: (() => void) | undefined;

    const syncForUser = async (uid: string | undefined) => {
      const isUuid =
        typeof uid === "string" &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(uid);
      if (!isUuid) {
        if (!isCancelled) setUserPermissions(null);
        return;
      }
      try {
        const { supabase } = await import("@/integrations/supabase/client");
        const { data } = await supabase
          .from("user_display_permissions" as any)
          .select("permissions")
          .eq("user_id", uid)
          .maybeSingle();
        if (!isCancelled) {
          if (data && (data as any).permissions) {
            setUserPermissions((data as any).permissions);
          } else {
            setUserPermissions(null);
          }
        }
      } catch {
        if (!isCancelled) setUserPermissions(null);
      }
    };

    const syncUserAccountPrefs = async (uid: string | undefined) => {
      if (cloudSaveTimerRef.current !== null && typeof window !== "undefined") {
        window.clearTimeout(cloudSaveTimerRef.current);
        cloudSaveTimerRef.current = null;
      }

      if (!uid) {
        const prevUid = activeUserIdRef.current;
        activeUserIdRef.current = null;
        if (typeof window !== "undefined") {
          const storedOwner = localStorage.getItem(USER_PREFS_OWNER_KEY);
          if (prevUid || storedOwner) {
            try {
              const guestRaw = localStorage.getItem(GUEST_PREFS_BACKUP_KEY);
              const guestPatch = guestRaw ? JSON.parse(guestRaw) : {};
              const current = getStoredPrefs();
              const restored: Prefs = {
                ...DEFAULT_PREFS,
                ...guestPatch,
                themeMode: current.themeMode || "sepia",
                dark: current.dark,
              };
              setPrefsState(restored);
              savePrefs(restored);
            } catch {}
            localStorage.removeItem(USER_PREFS_OWNER_KEY);
          }
        }
        if (!isCancelled) {
          setCloudPrefStatus("idle");
          setLastCloudSavedAt(null);
        }
        return;
      }

      activeUserIdRef.current = uid;
      if (typeof window === "undefined") return;

      const prevOwner = localStorage.getItem(USER_PREFS_OWNER_KEY);
      if (!prevOwner) {
        try {
          const guestSnapshot = extractSyncableAccountPrefs(getStoredPrefs());
          localStorage.setItem(GUEST_PREFS_BACKUP_KEY, JSON.stringify(guestSnapshot));
        } catch {}
      }

      let cachedForUser: Partial<Prefs> | null = null;
      try {
        const rawUserCache = localStorage.getItem(getUserPrefsCacheKey(uid));
        if (rawUserCache) {
          cachedForUser = JSON.parse(rawUserCache);
        }
      } catch {}

      if (prevOwner !== uid) {
        localStorage.setItem(USER_PREFS_OWNER_KEY, uid);
        const current = getStoredPrefs();
        const themeModeResolved = current.themeMode || "sepia";
        const baseline: Prefs = cachedForUser
          ? { ...DEFAULT_PREFS, ...cachedForUser, themeMode: themeModeResolved, dark: current.dark }
          : { ...DEFAULT_PREFS, themeMode: themeModeResolved, dark: current.dark };
        setPrefsState(baseline);
        savePrefs(baseline);
      }

      try {
        const { getStoredAuthToken } = await import("./auth");
        const token = getStoredAuthToken();
        if (!token || isCancelled) return;
        setCloudPrefStatus("loading");
        const baseUrl = getBaseApiUrl();
        const syncRequestedAt = Date.now();
        const res = await fetch(`${baseUrl}/api/public/user-prefs?_t=${syncRequestedAt}`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        if (!res.ok || isCancelled) {
          if (!isCancelled) setCloudPrefStatus("error");
          return;
        }
        const data = await res.json();
        if (isCancelled || activeUserIdRef.current !== uid) return;

        if (data?.ok && data.prefs) {
          // Do not overwrite edits made locally while the initial GET request was in flight
          if (lastLocalPrefMutationRef.current <= syncRequestedAt) {
            const current = getStoredPrefs();
            const merged: Prefs = {
              ...current,
              ...data.prefs,
              themeMode: current.themeMode || "sepia",
              dark: current.dark,
            };
            setPrefsState(merged);
            savePrefs(merged);
            try {
              localStorage.setItem(getUserPrefsCacheKey(uid), JSON.stringify(extractSyncableAccountPrefs(merged)));
            } catch {}
          }
          setCloudPrefStatus("saved");
          setLastCloudSavedAt(data.updated_at || new Date().toISOString());
        } else if (data?.ok && data.prefs === null) {
          const initialSnapshot = extractSyncableAccountPrefs(getStoredPrefs());
          try {
            localStorage.setItem(getUserPrefsCacheKey(uid), JSON.stringify(initialSnapshot));
          } catch {}
          const postRes = await fetch(`${baseUrl}/api/public/user-prefs`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ action: "save", prefs: initialSnapshot }),
          });
          if (postRes.ok && !isCancelled) {
            const postData = await postRes.json().catch(() => null);
            setCloudPrefStatus("saved");
            setLastCloudSavedAt(postData?.updated_at || new Date().toISOString());
          } else if (!isCancelled) {
            setCloudPrefStatus("idle");
          }
        }
      } catch {
        if (!isCancelled) setCloudPrefStatus("error");
      }
    };

    import("./auth").then(({ getCachedSession, onAuthChange }) => {
      if (isCancelled) return;
      const current = getCachedSession();
      if (current?.user?.id) {
        syncForUser(current.user.id);
        void syncUserAccountPrefs(current.user.id);
      }
      unsubscribeAuth = onAuthChange((session) => {
        const uid = session?.user?.id;
        syncForUser(uid);
        void syncUserAccountPrefs(uid);
      });
    }).catch(() => {});

    return () => {
      isCancelled = true;
      if (cloudSaveTimerRef.current !== null && typeof window !== "undefined") {
        window.clearTimeout(cloudSaveTimerRef.current);
      }
      unsubscribeAuth?.();
    };
  }, []);

  const themeMode: ThemeMode = mobileViewport
    ? "sepia"
    : prefs.themeMode === "dark"
      ? "dark"
      : "sepia";

  useEffect(() => {
    if (!hasSyncedClientPrefsRef.current) return;
    const root = document.documentElement;
    root.classList.remove("dark", "theme-sepia");

    if (themeMode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.add("theme-sepia");
    }

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", themeMode === "dark" ? "#222220" : "#cfb89e");
    }
  }, [themeMode]);

  // Enforce strict light mode on mobile (< 1024px) while preserving user-selected desktop theme across resizes and bfcache returns
  useEffect(() => {
    const syncViewportTheme = () => {
      const mobileVp = isMobileViewport();
      setMobileViewport((prev) => (prev === mobileVp ? prev : mobileVp));
      const savedChoice = mobileVp ? null : getSavedUserThemeChoice();
      const resolved: ThemeMode = mobileVp
        ? "sepia"
        : savedChoice ?? sessionThemeOverride ?? getViewportDefaultThemeMode();
      const current = getStoredPrefs();
      if (current.themeMode !== resolved || current.dark !== (resolved === "dark")) {
        setPrefsState({
          ...current,
          themeMode: resolved,
          dark: resolved === "dark",
          _themeUserSelected: Boolean(savedChoice),
        });
      }
      const root = document.documentElement;
      root.classList.remove("dark", "theme-sepia");
      root.classList.add(resolved === "dark" ? "dark" : "theme-sepia");
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        metaThemeColor.setAttribute("content", resolved === "dark" ? "#222220" : "#cfb89e");
      }
    };
    const mql =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(max-width: 1023px)")
        : null;
    mql?.addEventListener?.("change", syncViewportTheme);
    window.addEventListener("resize", syncViewportTheme);
    window.addEventListener("pageshow", syncViewportTheme);
    return () => {
      mql?.removeEventListener?.("change", syncViewportTheme);
      window.removeEventListener("resize", syncViewportTheme);
      window.removeEventListener("pageshow", syncViewportTheme);
    };
  }, []);

  const saveUserPrefsToCloud = async (explicitPrefs?: Prefs): Promise<boolean> => {
    const uid = activeUserIdRef.current;
    if (!uid || typeof window === "undefined") return false;
    if (cloudSaveTimerRef.current !== null) {
      window.clearTimeout(cloudSaveTimerRef.current);
      cloudSaveTimerRef.current = null;
    }

    const targetPrefs = explicitPrefs || getStoredPrefs();
    const snapshot = extractSyncableAccountPrefs(targetPrefs);
    try {
      localStorage.setItem(getUserPrefsCacheKey(uid), JSON.stringify(snapshot));
    } catch {}

    setCloudPrefStatus("saving");
    try {
      const { getStoredAuthToken } = await import("./auth");
      const token = getStoredAuthToken();
      if (!token) {
        setCloudPrefStatus("error");
        return false;
      }
      const baseUrl = getBaseApiUrl();
      const res = await fetch(`${baseUrl}/api/public/user-prefs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action: "save", prefs: snapshot }),
      });
      if (!res.ok) {
        setCloudPrefStatus("error");
        return false;
      }
      const data = await res.json().catch(() => null);
      setCloudPrefStatus("saved");
      setLastCloudSavedAt(data?.updated_at || new Date().toISOString());
      return Boolean(data?.ok);
    } catch {
      setCloudPrefStatus("error");
      return false;
    }
  };

  const resetUserPrefs = async (): Promise<boolean> => {
    const current = getStoredPrefs();
    const resetState: Prefs = {
      ...DEFAULT_PREFS,
      themeMode: current.themeMode || "sepia",
      dark: current.dark,
      _themeUserSelected: current._themeUserSelected,
    };
    lastLocalPrefMutationRef.current = Date.now();
    setPrefsState(resetState);
    savePrefs(resetState);

    const uid = activeUserIdRef.current;
    if (!uid || typeof window === "undefined") return true;
    try {
      localStorage.removeItem(getUserPrefsCacheKey(uid));
      const { getStoredAuthToken } = await import("./auth");
      const token = getStoredAuthToken();
      if (!token) return false;
      const baseUrl = getBaseApiUrl();
      const res = await fetch(`${baseUrl}/api/public/user-prefs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action: "reset" }),
      });
      setCloudPrefStatus(res.ok ? "saved" : "error");
      setLastCloudSavedAt(res.ok ? new Date().toISOString() : null);
      return res.ok;
    } catch {
      setCloudPrefStatus("error");
      return false;
    }
  };

  const updatePrefs = (patch: Partial<Prefs>) => {
    const { themeMode: nextThemeMode, dark: nextDark, ...restPatch } = patch;
    if (nextThemeMode !== undefined) {
      setThemeMode(nextThemeMode === "dark" ? "dark" : "sepia");
    } else if (nextDark !== undefined) {
      setDark(Boolean(nextDark));
    }
    if (Object.keys(restPatch).length === 0) return;
    lastLocalPrefMutationRef.current = Date.now();
    const current = getStoredPrefs();
    const updated = { ...current, ...restPatch };
    setPrefsState(updated);
    savePrefs(updated);

    const uid = activeUserIdRef.current;
    if (uid && typeof window !== "undefined") {
      try {
        localStorage.setItem(getUserPrefsCacheKey(uid), JSON.stringify(extractSyncableAccountPrefs(updated)));
      } catch {}
      setCloudPrefStatus("saving");
      if (cloudSaveTimerRef.current !== null) {
        window.clearTimeout(cloudSaveTimerRef.current);
      }
      cloudSaveTimerRef.current = window.setTimeout(() => {
        void saveUserPrefsToCloud(updated);
      }, 650);
    }
  };

  const updatePref = <K extends keyof Prefs>(key: K, value: Prefs[K]) => {
    updatePrefs({ [key]: value } as Partial<Prefs>);
  };

  const syncSettingsWithBackend = async (key: string, value: any) => {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      await supabase.from("site_settings").upsert({
        key,
        value: typeof value === "string" ? value : JSON.stringify(value),
        is_public: true,
        updated_at: new Date().toISOString(),
      }, { onConflict: "key" });
    } catch {}

    try {
      const baseUrl = getBaseApiUrl();
      await fetch(`${baseUrl}/api/public/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
    } catch {}
  };

  const updatePublicPermission = async (key: keyof PublicDisplayPermissions, value: boolean) => {
    const current = getStoredPublicPermissions();
    const updated: PublicDisplayPermissions = { ...current, [key]: value };
    setPublicPermissions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(PUBLIC_PERMS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("public-perms-updated"));
    }
    await syncSettingsWithBackend("public_display_permissions", updated);
  };

  const bulkUpdatePublicPermissions = async (allowed: boolean) => {
    const updated: PublicDisplayPermissions = {
      showArabic: allowed,
      showWordByWord: allowed,
      showTransliteration: allowed,
      showConventionalBn: allowed,
      showConventionalEn: allowed,
      showSahih: allowed,
      showPickthall: allowed,
      showYusufAli: allowed,
      showShakir: allowed,
      showSarwar: allowed,
      showMohsinKhan: allowed,
      showArberry: allowed,
      showModernBn: allowed,
      showModernEn: allowed,
      showScientificBn: allowed,
      showScientificEn: allowed,
      showLexicon: allowed,
      showLexiconModern: allowed,
      showLexiconScientific: allowed,
      showMetaData: allowed,
      showSurahScientificMeaning: allowed,
      showLogicalConsistency: allowed,
      showAudioPlayback: allowed,
    };
    setPublicPermissions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(PUBLIC_PERMS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("public-perms-updated"));
    }
    await syncSettingsWithBackend("public_display_permissions", updated);
  };

  const updateSurahAudioPermission = async (surahId: number, allowed: boolean) => {
    const current = getStoredSurahAudioPermissions();
    const updated: SurahAudioPermissions = { ...current, [surahId]: allowed };
    setSurahAudioPermissions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(SURAH_AUDIO_PERMS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("surah-audio-perms-updated"));
    }
    await syncSettingsWithBackend("surah_audio_permissions", updated);
  };

  const bulkUpdateSurahAudioPermissions = async (allowed: boolean) => {
    const updated: SurahAudioPermissions = {};
    for (let i = 1; i <= 114; i++) {
      updated[i] = allowed;
    }
    setSurahAudioPermissions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(SURAH_AUDIO_PERMS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("surah-audio-perms-updated"));
    }
    await syncSettingsWithBackend("surah_audio_permissions", updated);
  };

  const toggleLang = () => {
    updatePref("lang", prefs.lang === "bn" ? "en" : "bn");
  };

  const applyExplicitTheme = (newMode: ThemeMode) => {
    const mobileVp = isMobileViewport();
    const effectiveMode: ThemeMode = mobileVp ? "sepia" : newMode;
    const isDark = effectiveMode === "dark";
    if (!mobileVp) {
      sessionThemeOverride = effectiveMode;
      try {
        localStorage.setItem(USER_THEME_STORAGE_KEY, effectiveMode);
      } catch {}
    }
    lastLocalPrefMutationRef.current = Date.now();
    const current = getStoredPrefs();
    const updated: Prefs = {
      ...current,
      dark: isDark,
      themeMode: effectiveMode,
      _themeViewportDefaultV3: true,
      _themeUserSelected: !mobileVp,
    };
    setPrefsState(updated);
    savePrefs(updated);
  };

  const setDark = (dark: boolean) => {
    applyExplicitTheme(dark ? "dark" : "sepia");
  };

  const setThemeMode = (mode: ThemeMode) => {
    applyExplicitTheme(mode === "dark" ? "dark" : "sepia");
  };

  const t = (key: string) => {
    const dict: Record<string, { bn: string; en: string }> = {
      // General & Layout
      siteName: { bn: "কুরআন অন্বেষা", en: "Quran Explorer" },
      home: { bn: "হোম", en: "Home" },
      readQuran: { bn: "কুরআন পড়ুন", en: "Read Quran" },
      articles: { bn: "আর্টিকেল", en: "Articles" },
      contact: { bn: "যোগাযোগ", en: "Contact" },
      settings: { bn: "সেটিংস", en: "Settings" },
      bookmarks: { bn: "বুকমার্ক", en: "Bookmarks" },
      admin: { bn: "অ্যাডমিন", en: "Admin" },
      adminOnly: { bn: "শুধুমাত্র অনুমোদিত অ্যাডমিন প্রবেশ করতে পারবেন।", en: "Access restricted to administrators only." },
      signOut: { bn: "লগআউট", en: "Sign Out" },
      signIn: { bn: "লগইন", en: "Sign In" },
      createAccount: { bn: "অ্যাকাউন্ট তৈরি করুন", en: "Create Account" },
      haveAccount: { bn: "ইতিমধ্যে অ্যাকাউন্ট আছে? লগইন করুন", en: "Already have an account? Sign in" },
      noAccount: { bn: "নতুন ব্যবহারকারী? অ্যাকাউন্ট খুলুন", en: "Don't have an account? Sign up" },
      signInPrompt: { bn: "আপনার পছন্দের আয়াত ও আর্টিকেল সংরক্ষণ করতে সাইন ইন করুন", en: "Sign in to save and manage your bookmarks and notes" },
      forgotPassword: { bn: "পাসওয়ার্ড ভুলে গেছেন?", en: "Forgot your password?" },
      resetPassword: { bn: "পাসওয়ার্ড রিসেট", en: "Reset Password" },
      sendResetLink: { bn: "রিসেট লিংক পাঠান", en: "Send Reset Link" },
      backToSignIn: { bn: "লগইনে ফিরে যান", en: "Back to Sign In" },
      resetSent: { bn: "পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।", en: "Password reset link has been sent to your email." },
      email: { bn: "ইমেইল", en: "Email" },
      Email: { bn: "ইমেইল এড্রেস", en: "Email Address" },
      password: { bn: "পাসওয়ার্ড", en: "Password" },
      error: { bn: "কিছু সমস্যা হয়েছে, আবার চেষ্টা করুন", en: "Something went wrong, please try again" },
      darkMode: { bn: "ডার্ক মোড", en: "Dark Mode" },
      language: { bn: "ভাষা", en: "Language" },
      tagline: { 
        bn: "কুরআনকে কুরআনের ভাষায় — অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড।", 
        en: "The Qur’an in the Language of the Qur’an — Translation is our endeavor; the Qur’an is our standard." 
      },
      heroSub: { bn: "কুরআনের প্রতিটি শব্দের ব্যাকরণগত ব্যুৎপত্তি, শাব্দিক ও ভাবানুবাদ একই পাতায়।", en: "Grammatical breakdown, word meaning, and translations in one place." },
      surahs: { bn: "সুরাসমূহ", en: "Surahs" },
      verses: { bn: "আয়াত", en: "Verses" },
      loading: { bn: "লোড হচ্ছে...", en: "Loading..." },
      latestArticles: { bn: "সাম্প্রতিক আর্টিকেল", en: "Latest Articles" },
      noArticles: { bn: "কোনো আর্টিকেল পাওয়া যায়নি।", en: "No articles found." },
      newsletter: { bn: "আমাদের নিউজলেটার সাবস্ক্রাইব করুন", en: "Subscribe to our Newsletter" },
      newsletterSub: { bn: "কুরআনের গভীর তাদাব্বুর ও নতুন গবেষণামূলক আর্টিকেল সরাসরি আপনার ইনবক্সে পান।", en: "Get Quranic tadabbur and new analytical articles directly in your inbox." },
      subscribe: { bn: "সাবস্ক্রাইব করুন", en: "Subscribe" },
      thanks: { bn: "ধন্যবাদ! সফলভাবে সাবস্ক্রাইব করা হয়েছে।", en: "Thank you for subscribing!" },
      menuLinks: { bn: "মেনু লিংক", en: "Menu Links" },
      rights: { bn: "সর্বস্বত্ব সংরক্ষিত।", en: "All rights reserved." },
      allCategories: { bn: "সকল ক্যাটাগরি", en: "All Categories" },
      dashboard: { bn: "ড্যাশবোর্ড", en: "Dashboard" },
      dashboardSub: { bn: "কন্টেন্ট, সেটিংস ও ওয়েবসাইট ব্যবস্থাপনা প্যানেল", en: "Content, settings and website management panel" },
      save: { bn: "সংরক্ষণ করুন", en: "Save" },
      saving: { bn: "সংরক্ষণ হচ্ছে...", en: "Saving..." },
      saved: { bn: "সফলভাবে সংরক্ষিত হয়েছে", en: "Saved successfully" },
      cancel: { bn: "বাতিল", en: "Cancel" },
      delete: { bn: "মুছে ফেলা হয়েছে", en: "Deleted" },
      edit: { bn: "সম্পাদনা", en: "Edit" },
      draft: { bn: "খসড়া (Draft)", en: "Draft" },
      published: { bn: "প্রকাশিত", en: "Published" },
      visible: { bn: "প্রদর্শন", en: "Visible" },
      sortOrder: { bn: "ক্রমিক নম্বর (Sort Order)", en: "Sort Order" },

      // Contact Form Specific
      contactIntroTitle: { bn: "আমাদের সাথে সরাসরি যোগাযোগ করুন", en: "Get in touch with us directly" },
      contactIntro: { bn: "কুরআন অন্বেষা সম্পর্কিত যেকোনো প্রশ্ন, মতামত, বা পরামর্শ পাঠাতে নিচের ফর্মটি পূরণ করুন।", en: "Fill out the form below for any questions, feedback, or suggestions regarding Quran Explorer." },
      yourName: { bn: "আপনার নাম", en: "Your Name" },
      subject: { bn: "বিষয় (Subject)", en: "Subject" },
      messageLabel: { bn: "আপনার বার্তা / মন্তব্য", en: "Your Message" },
      sendMessage: { bn: "বার্তা পাঠান", en: "Send Message" },
      sending: { bn: "বার্তা পাঠানো হচ্ছে...", en: "Sending..." },
      messageSent: { bn: "আপনার বার্তা সফলভাবে পাঠানো হয়েছে!", en: "Your message has been sent successfully!" },

      // Main Navigation Tabs
      translationsTab: { bn: "কুরআন অনুবাদ", en: "Verse Translations" },
      postSettings: { bn: "লেখক ও পোস্ট সেটিংস", en: "Post & Author Settings" },
      authorsTab: { bn: "লেখকবৃন্দ", en: "Authors" },
      categoriesTab: { bn: "ক্যাটাগরি", en: "Categories" },
      menuTab: { bn: "নেভিগেশন মেনু", en: "Menu Settings" },
      pagesTab: { bn: "পেইজসমূহ", en: "Pages" },
      socialTab: { bn: "সোশ্যাল মিডিয়া লিংক", en: "Social Links" },
      turnstileTab: { bn: "টার্নস্টাইল সিকিউরিটি ও ইমেইল", en: "Turnstile Security" },
      messagesTab: { bn: "ব্যবহারকারীর বার্তা / ফিডব্যাক", en: "Messages" },
      offlineTab: { bn: "অফলাইন ডেটা সিঙ্ক ও ক্যাশ", en: "Offline Sync" },
      subscribersTab: { bn: "সাবস্ক্রাইবার তালিকা", en: "Subscribers" },

      // Articles
      newArticle: { bn: "নতুন আর্টিকেল", en: "New Article" },
      editArticle: { bn: "আর্টিকেল এডিট করুন", en: "Edit Article" },
      slug: { bn: "স্লাগ (URL)", en: "Slug (URL)" },
      titleBn: { bn: "বাংলা শিরোনাম", en: "Bangla Title" },
      titleEn: { bn: "ইংরেজি শিরোনাম", en: "English Title" },
      excerptBn: { bn: "বাংলা সংক্ষিপ্ত বিবরণ", en: "Bangla Excerpt" },
      excerptEn: { bn: "ইংরেজি সংক্ষিপ্ত বিবরণ", en: "English Excerpt" },
      contentBn: { bn: "বাংলা মূল বিষয়বস্তু", en: "Bangla Content" },
      contentEn: { bn: "ইংরেজি মূল বিষয়বস্তু", en: "English Content" },
      coverImage: { bn: "কভার ছবির URL", en: "Cover Image URL" },
      coverImageUrl: { bn: "কভার ছবির URL", en: "Cover Image URL" },
      category: { bn: "ক্যাটাগরি", en: "Category" },
      noCategory: { bn: "কোনো ক্যাটাগরি নেই", en: "No Category" },
      author: { bn: "লেখক", en: "Author" },
      noAuthor: { bn: "কোনো নির্দিষ্ট লেখক নেই", en: "No Author" },

      // Authors
      newAuthor: { bn: "নতুন লেখক যুক্ত করুন", en: "Add New Author" },
      authorNameBn: { bn: "লেখকের নাম (বাংলা)", en: "Author Name (Bangla)" },
      authorNameEn: { bn: "লেখকের নাম (English)", en: "Author Name (English)" },
      authorImage: { bn: "লেখকের ছবি (URL)", en: "Author Photo (URL)" },
      authorBioBn: { bn: "লেখকের পরিচিতি (বাংলা)", en: "Author Bio (Bangla)" },
      authorBioEn: { bn: "লেখকের পরিচিতি (English)", en: "Author Bio (English)" },

      // Categories
      newCategory: { bn: "নতুন ক্যাটাগরি তৈরি করুন", en: "New Category" },
      categoryNameBn: { bn: "ক্যাটাগরির নাম (বাংলা)", en: "Category Name (Bangla)" },
      categoryNameEn: { bn: "ক্যাটাগরির নাম (English)", en: "Category Name (English)" },
      showInMenu: { bn: "হেডার মেনুতে প্রদর্শন করুন", en: "Show in Menu" },

      // Pages
      newPage: { bn: "নতুন পেজ তৈরি করুন", en: "Create New Page" },
      pageTitleBn: { bn: "পেজের শিরোনাম (বাংলা)", en: "Page Title (Bangla)" },
      pageTitleEn: { bn: "পেজের শিরোনাম (English)", en: "Page Title (English)" },
      pageSlug: { bn: "পেজ স্লাগ (URL Slug)", en: "Page Slug (URL)" },
      pageContentBn: { bn: "পেজের বিষয়বস্তু (বাংলা)", en: "Page Content (Bangla)" },
      pageContentEn: { bn: "পেজের বিষয়বস্তু (English)", en: "Page Content (English)" },
      metaDescriptionBn: { bn: "মেটা বিবরণ (বাংলা)", en: "Meta Description (Bangla)" },
      metaDescriptionEn: { bn: "মেটা বিবরণ (English)", en: "Meta Description (English)" },
      addToHeaderMenu: { bn: "হেডার মেনুতে যুক্ত করুন", en: "Add to Header Menu" },
      addToFooterMenu: { bn: "ফুটার মেনুতে যুক্ত করুন", en: "Add to Footer Menu" },

      // Menu
      newMenuItem: { bn: "নতুন মেনু আইটেম", en: "New Menu Item" },
      menuLabelBn: { bn: "মেনুর নাম (বাংলা)", en: "Menu Label (Bangla)" },
      menuLabelEn: { bn: "মেনুর নাম (English)", en: "Menu Label (English)" },
      menuLink: { bn: "মেনু লিংক (URL/Path)", en: "Menu Link (URL)" },
      menuLocation: { bn: "মেনুর অবস্থান", en: "Menu Location" },
      headerMenu: { bn: "হেডার মেনু", en: "Header Menu" },
      footerMenu: { bn: "ফুটার মেনু", en: "Footer Menu" },

      // Social Links & Platforms
      newSocialLink: { bn: "নতুন সোশ্যাল মিডিয়া লিংক", en: "New Social Link" },
      platform: { bn: "প্ল্যাটফর্ম", en: "Platform" },
      labelOptional: { bn: "লেবেল / নাম (ঐচ্ছিক)", en: "Label (Optional)" },
      link: { bn: "প্রোফাইল লিংক (URL)", en: "Profile Link (URL)" },
      facebook: { bn: "Facebook", en: "Facebook" },
      instagram: { bn: "Instagram", en: "Instagram" },
      twitter: { bn: "Twitter", en: "Twitter" },
      x: { bn: "X (Twitter)", en: "X (Twitter)" },
      youtube: { bn: "YouTube", en: "YouTube" },
      linkedin: { bn: "LinkedIn", en: "LinkedIn" },
      github: { bn: "GitHub", en: "GitHub" },
      telegram: { bn: "Telegram", en: "Telegram" },
      whatsapp: { bn: "WhatsApp", en: "WhatsApp" },
      website: { bn: "Website", en: "Website" },

      // Messages
      noMessages: { bn: "কোনো নতুন বার্তা বা ফিডব্যাক নেই।", en: "No messages found." },

      // Turnstile & Security & Email
      turnstileHint: { bn: "Cloudflare Turnstile ও ইমেইল নোটিফিকেশন কনফিগারেশন সেট করুন।", en: "Configure Cloudflare Turnstile and email notifications." },
      turnstileSiteKey: { bn: "Turnstile সাইট কী (Site Key)", en: "Turnstile Site Key" },
      turnstileSecretKey: { bn: "Turnstile সিক্রেট কী (Secret Key)", en: "Turnstile Secret Key" },
      contactFromEmail: { bn: "কন্টাক্ট সেন্ডার ইমেইল", en: "Contact Sender Email" },
      contactSenderDomain: { bn: "ভেরিফায়েড সেন্ডার ডোমেইন", en: "Sender Domain" },

      // Offline Sync & Audio Mirror
      offlineSync: { bn: "কুরআন অফলাইন ডেটা সিঙ্ক", en: "Quran Offline Sync" },
      offlineSyncHint: { bn: "ইন্টারনেট ছাড়া পড়ার জন্য কুরআনের সমস্ত সূরা ও অনুবাদ লোকাল ক্যাশে সংরক্ষণ করুন।", en: "Cache all Surahs and translations locally for offline reading." },
      syncedSurahs: { bn: "সিঙ্ককৃত সূরা", en: "Synced Surahs" },
      syncAll: { bn: "সব সূরা সিঙ্ক করুন", en: "Sync All Surahs" },
      syncFirstTen: { bn: "প্রথম ১০টি সূরা সিঙ্ক করুন", en: "Sync First 10 Surahs" },
      audioMirror: { bn: "অডিও ফাইল মিররিং ও ক্যাশিং", en: "Audio Mirroring & Cache" },
      audioMirrorHint: { bn: "দ্রুত লোডিং ও অফলাইন শোনার সুবিধার্থে অডিও ফাইল ক্যাশ করুন।", en: "Mirror audio files for fast loading and offline playback." },
      audioMirrorProgress: { bn: "অডিও সিঙ্ক অগ্রগতি", en: "Audio Mirror Progress" },
      audioMirrorStart: { bn: "অডিও মিররিং শুরু করুন", en: "Start Audio Mirroring" },

      // Verse Translation
      surahNumber: { bn: "সূরা নম্বর", en: "Surah Number" },
      ayahNumber: { bn: "আয়াত নম্বর", en: "Ayah Number" },
      translationType: { bn: "অনুবাদ টাইপ", en: "Translation Type" },
      translationText: { bn: "অনুবাদ টেক্সট", en: "Translation Text" },
      note: { bn: "বিশেষ টীকা / নোট", en: "Special Note" },
      sciBn: { bn: "কুরআন অন্বেষা", en: "Qur'an Explorer" },
      sciEn: { bn: "Qur'an Explorer", en: "Qur'an Explorer" },
      stdBn: { bn: "আক্ষরিক অনুবাদ", en: "Literal Translation" },
      stdEn: { bn: "Surface Translation", en: "Surface Translation" },
    };
    return dict[key]?.[prefs.lang] || key;
  };

  const isLayerAllowed = (layerKey: keyof PublicDisplayPermissions, isAdminUser: boolean = false): boolean => {
    if (isAdminUser) return true;
    if (userPermissions && userPermissions[layerKey] !== undefined) {
      return userPermissions[layerKey];
    }
    return publicPermissions[layerKey] ?? true;
  };

  const isSurahAudioAllowed = (surahId: number, isAdminUser: boolean = false): boolean => {
    if (isAdminUser) return true;
    if (publicPermissions.showAudioPlayback === false) return false;
    if (surahAudioPermissions[surahId] === false) return false;
    return true;
  };

  return (
    <PrefsContext.Provider
      value={{
        prefs,
        publicPermissions,
        userPermissions,
        surahAudioPermissions,
        lang: prefs.lang,
        dark: themeMode === "dark",
        themeMode,
        setDark,
        setThemeMode,
        toggleLang,
        updatePref,
        updatePrefs,
        cloudPrefStatus,
        lastCloudSavedAt,
        saveUserPrefsToCloud,
        resetUserPrefs,
        updatePublicPermission,
        bulkUpdatePublicPermissions,
        updateSurahAudioPermission,
        bulkUpdateSurahAudioPermissions,
        isLayerAllowed,
        isSurahAudioAllowed,
        t,
      }}
    >
      {children}
    </PrefsContext.Provider>
  );
}

export function usePrefs() {
  const context = useContext(PrefsContext);
  if (!context) {
    const fallbackPrefs = getStoredPrefs();
    const fallbackPublicPerms = getStoredPublicPermissions();
    const fallbackSurahAudio = getStoredSurahAudioPermissions();
    const fallbackMode: ThemeMode = fallbackPrefs.themeMode === "dark" ? "dark" : "sepia";
    return {
      prefs: fallbackPrefs,
      publicPermissions: fallbackPublicPerms,
      userPermissions: null,
      surahAudioPermissions: fallbackSurahAudio,
      lang: fallbackPrefs.lang,
      dark: fallbackPrefs.dark,
      themeMode: fallbackMode,
      setDark: () => {},
      setThemeMode: () => {},
      toggleLang: () => {},
      updatePref: () => {},
      updatePrefs: () => {},
      cloudPrefStatus: "idle" as CloudPrefStatus,
      lastCloudSavedAt: null as string | null,
      saveUserPrefsToCloud: async () => false,
      resetUserPrefs: async () => false,
      updatePublicPermission: async () => {},
      bulkUpdatePublicPermissions: async () => {},
      updateSurahAudioPermission: async () => {},
      bulkUpdateSurahAudioPermissions: async () => {},
      isLayerAllowed: (layerKey: keyof PublicDisplayPermissions, isAdminUser: boolean = false) => {
        if (isAdminUser) return true;
        return fallbackPublicPerms[layerKey] ?? false;
      },
      isSurahAudioAllowed: (surahId: number, isAdminUser: boolean = false) => {
        if (isAdminUser) return true;
        if (fallbackPublicPerms.showAudioPlayback === false) return false;
        if (fallbackSurahAudio[surahId] === false) return false;
        return true;
      },
      t: (key: string) => key,
    };
  }
  return context;
}
import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage, renderResilientFallbackPage } from "./lib/error-page";
import { SLUG_ALIASES } from "./lib/slugAliases";
import { ALL_SURAHS_DATABASE } from "./lib/quranSearchEngine";
import { STATIC_AUTHORS } from "./lib/staticCategories";
import { ARTICLE_TOPICS } from "./lib/articleTopics";
import { setD1Database, getD1Database, d1FindArticle, d1Query, d1QueryOne } from "./lib/d1";
import { setCloudflareAI } from "./lib/cloudflare-ai";
import { setEmailSender } from "./lib/emailSender";
import {
  buildRootGraphSchema,
  buildArticleSchema,
  buildBreadcrumbSchema,
  getArdManifestJson,
  resolveCanonicalAuthorId,
} from "./lib/seoSchema";
import {
  getAyahCanonicalUrl,
  getAyahPath,
  getSurahCanonicalUrl,
  getSurahPath,
  parseAyahParam,
  parseSurahParam,
  resolveCanonicalDictionarySlug,
  toAsciiDigits,
  toBnDigits,
} from "./lib/quranSlugs";
import { SURAH_META_MAP } from "./lib/surahMeta";

function cleanTextForSeo(str?: string | null): string {
  if (!str) return "";
  return String(str)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

interface SlimSeoWord {
  text_uthmani?: string;
  transliteration?: string;
  translation_bn?: string;
  translation_en?: string;
  root?: string;
  grammar_bn?: string;
}

interface SlimSeoAyah {
  ayah: number;
  text_uthmani?: string;
  transliteration?: string;
  meta_bn?: string;
  meta_en?: string;
  conventional_bn?: string;
  translation_bn?: string;
  modern_translation_bn?: string;
  scientific_translation_bn?: string;
  conventional_en?: string;
  translation_en?: string;
  modern_translation_en?: string;
  scientific_translation_en?: string;
  lexicon_modern_notes?: string;
  words?: SlimSeoWord[];
}

interface SlimSeoSurah {
  surah: number;
  ayahs: SlimSeoAyah[];
}

// Memory-optimized slim cache (each surah ~20KB, max 6 surahs with 60s TTL for fresh D1 edits)
const SURAH_SEO_CACHE = new Map<number, { data: SlimSeoSurah; cachedAt: number }>();
const SURAH_SEO_CACHE_TTL_MS = 60 * 1000;
const SUPABASE_ANON_KEY = "sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp";
const SUPABASE_REST_BASE = "https://djoshusyzfsndnmwpoxd.supabase.co/rest/v1";

async function applyCloudSeoOverrides(
  sId: number,
  data: SlimSeoSurah,
  env?: unknown
): Promise<void> {
  if (!data || !Array.isArray(data.ayahs) || data.ayahs.length === 0) return;
  try {
    const effectiveEnv = (env || (globalThis as any).__env__ || (globalThis as any).env) as any;
    if (effectiveEnv?.DB) {
      setD1Database(effectiveEnv.DB);
    }
    const db = effectiveEnv?.DB || getD1Database();

    let transRes: any[] = [];
    let metaRes: any[] = [];

    // 1. Primary: Cloudflare D1 Edge SQLite (<1ms, Zero-Egress)
    if (db) {
      const [d1Trans, d1Meta] = await Promise.all([
        d1Query<any>(
          "SELECT ayah, lang, text, note FROM verse_translations WHERE surah = ?",
          [sId]
        ).catch(() => []),
        d1Query<any>(
          "SELECT ayah, meta_bn, meta_en FROM ayah_metadata WHERE surah = ?",
          [sId]
        ).catch(() => []),
      ]);
      transRes = Array.isArray(d1Trans) ? d1Trans : [];
      metaRes = Array.isArray(d1Meta) ? d1Meta : [];
    } else {
      // 2. Fallback: Supabase REST only when D1 binding is unavailable (e.g. local Vite dev)
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 600);
      const headers = {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Accept: "application/json",
      };
      try {
        const [sbTrans, sbMeta] = await Promise.all([
          fetch(`${SUPABASE_REST_BASE}/verse_translations?surah=eq.${sId}&select=ayah,lang,text,note`, {
            signal: controller.signal,
            headers,
          })
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []),
          fetch(`${SUPABASE_REST_BASE}/ayah_metadata?surah=eq.${sId}&select=ayah,meta_bn,meta_en`, {
            signal: controller.signal,
            headers,
          })
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []),
        ]);
        transRes = Array.isArray(sbTrans) ? sbTrans : [];
        metaRes = Array.isArray(sbMeta) ? sbMeta : [];
      } finally {
        clearTimeout(timer);
      }
    }

    // Build O(1) lookup by ayah number instead of repeated linear scans
    const ayahByNum = new Map<number, SlimSeoAyah>();
    for (const item of data.ayahs) {
      if (item && Number(item.ayah) > 0) {
        ayahByNum.set(Number(item.ayah), item);
      }
    }

    // Apply metadata overrides
    for (const m of metaRes) {
      if (!m || !m.ayah) continue;
      const a = ayahByNum.get(Number(m.ayah));
      if (!a) continue;
      if (m.meta_bn && typeof m.meta_bn === "string" && m.meta_bn.trim().length > 0) {
        a.meta_bn = m.meta_bn.trim();
      }
      if (m.meta_en && typeof m.meta_en === "string" && m.meta_en.trim().length > 0) {
        a.meta_en = m.meta_en.trim();
      }
    }

    // Apply translation overrides
    for (const row of transRes) {
      if (!row || !row.ayah || !row.lang) continue;
      const a = ayahByNum.get(Number(row.ayah));
      if (!a) continue;

      const textTrim = typeof row.text === "string" ? row.text.trim() : "";
      const noteTrim = typeof row.note === "string" ? row.note.trim() : "";

      if (noteTrim && noteTrim.length > 0) {
        if ((row.lang === "bn_std" || row.lang === "bn") && !a.meta_bn) {
          a.meta_bn = noteTrim;
        } else if ((row.lang === "en_std" || row.lang === "en") && !a.meta_en) {
          a.meta_en = noteTrim;
        }
      }

      if (!textTrim || textTrim === "—") continue;

      if (row.lang === "bn" || row.lang === "modern_bn" || row.lang === "modern_translation_bn") {
        a.modern_translation_bn = textTrim;
      } else if (
        row.lang === "en" ||
        row.lang === "modern_en" ||
        row.lang === "modern_translation_en"
      ) {
        a.modern_translation_en = textTrim;
      } else if (row.lang === "scientific_bn" || row.lang === "scientific_translation_bn") {
        a.scientific_translation_bn = textTrim;
      } else if (row.lang === "scientific_en" || row.lang === "scientific_translation_en") {
        a.scientific_translation_en = textTrim;
      } else if (row.lang === "bn_std" || row.lang === "conventional_bn") {
        a.conventional_bn = textTrim;
      } else if (row.lang === "en_std" || row.lang === "conventional_en") {
        a.conventional_en = textTrim;
      }
    }
  } catch {
    // Fail silently so crawl requests never hang or error
  }
}

async function getSurahSeoData(sId: number, env: unknown): Promise<SlimSeoSurah> {
  const cachedEntry = SURAH_SEO_CACHE.get(sId);
  if (cachedEntry && Date.now() - cachedEntry.cachedAt < SURAH_SEO_CACHE_TTL_MS) {
    return cachedEntry.data;
  }

  const surahMeta = ALL_SURAHS_DATABASE.find((s) => s.id === sId);
  const fallbackSurah: SlimSeoSurah = {
    surah: sId,
    ayahs: Array.from({ length: surahMeta?.total_verses || 1 }, (_, i) => ({
      ayah: i + 1,
      text_uthmani: "",
      conventional_bn: surahMeta ? `সূরা ${surahMeta.name_bn} আয়াত ${toBnDigits(i + 1)}` : "",
    })),
  };

  try {
    const effectiveEnv = (env || (globalThis as any).__env__ || (globalThis as any).env) as any;
    const assetsBinding = effectiveEnv?.ASSETS;
    let res: Response | null = null;

    if (typeof assetsBinding?.fetch === "function") {
      try {
        const assetReq = new Request(`https://www.quraan.bd/data/quran/surahs/${sId}.json`);
        res = await assetsBinding.fetch(assetReq);
      } catch {}
    }

    if (res && res.ok) {
      const json = await res.json();
      if (json && Array.isArray(json.ayahs) && json.ayahs.length > 0) {
        const slimAyahs: SlimSeoAyah[] = json.ayahs.map((a: any) => ({
          ayah: Number(a.ayah) || 1,
          text_uthmani: a.text_uthmani || "",
          transliteration: a.transliteration || "",
          meta_bn: a.meta_bn || a.metadata?.theme || "",
          meta_en: a.meta_en || a.metadata?.meta_en || "",
          conventional_bn: a.conventional_bn || a.translation_bn || "",
          translation_bn: a.translation_bn || "",
          modern_translation_bn: a.modern_translation_bn || "",
          scientific_translation_bn: a.scientific_translation_bn || "",
          conventional_en:
            a.conventional_en ||
            a.translation_en ||
            a.english_translations?.sahih_international ||
            "",
          translation_en: a.translation_en || "",
          modern_translation_en: a.modern_translation_en || "",
          scientific_translation_en: a.scientific_translation_en || "",
          lexicon_modern_notes:
            typeof a.lexicon_modern_notes === "string" ? a.lexicon_modern_notes : "",
          words: Array.isArray(a.words)
            ? a.words
                .filter((w: any) => w && w.grammar_bn !== "মার্কার")
                .map((w: any) => ({
                  text_uthmani: w.text_uthmani || "",
                  transliteration: w.transliteration || "",
                  translation_bn: w.translation_bn || "",
                  translation_en: w.translation_en || "",
                  root: w.root || "",
                  grammar_bn: w.grammar_bn || "",
                }))
            : [],
        }));

        const slimSurah: SlimSeoSurah = {
          surah: sId,
          ayahs: slimAyahs,
        };

        await applyCloudSeoOverrides(sId, slimSurah, effectiveEnv);
        SURAH_SEO_CACHE.delete(sId);
        if (SURAH_SEO_CACHE.size >= 6) {
          const oldestSurah = SURAH_SEO_CACHE.keys().next().value;
          if (oldestSurah !== undefined) SURAH_SEO_CACHE.delete(oldestSurah);
        }
        SURAH_SEO_CACHE.set(sId, { data: slimSurah, cachedAt: Date.now() });
        return slimSurah;
      }
    }
  } catch (err) {
    console.warn(`[getSurahSeoData fallback used for Surah ${sId}]:`, err);
  }

  return fallbackSurah;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

export function buildCsp(
  nonce?: string,
  isEmbed: boolean = false,
  isAuthOrAdmin: boolean = false,
): string {
  if (isEmbed) {
    return "default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' https:; style-src 'self' 'unsafe-inline' https:; font-src 'self' https: data:; img-src 'self' https: data: blob:; connect-src 'self' https:; frame-ancestors *;";
  }
  if (isAuthOrAdmin) {
    return "default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:; style-src 'self' 'unsafe-inline' https:; font-src 'self' https: data:; img-src 'self' https: data: blob:; connect-src 'self' https: wss:; media-src 'self' https: data: blob:; object-src 'none'; base-uri 'self'; frame-src 'self' https:; frame-ancestors 'self' https://www.quraan.bd https://quraan.bd https://wooniche.com;";
  }
  const scriptDirectives = nonce
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' https: blob:`
    : `'self' https: blob:`;
  return `default-src 'self' https: data: blob:; script-src ${scriptDirectives}; style-src 'self' 'unsafe-inline' https:; font-src 'self' https: data:; img-src 'self' https: data: blob:; connect-src 'self' https: wss:; media-src 'self' https: data: blob:; object-src 'none'; base-uri 'self'; frame-src 'self' https:; frame-ancestors 'self' https://www.quraan.bd https://quraan.bd https://wooniche.com;`;
}

export const STANDARD_CSP = buildCsp();

export function applySecurityHeaders(
  headers: Headers,
  isHtmlOrDocument: boolean = true,
  isEmbed: boolean = false,
  nonce?: string,
  isAuthOrAdmin: boolean = false,
): void {
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");

  if (isEmbed) {
    headers.delete("X-Frame-Options");
    if (isHtmlOrDocument) {
      headers.set("Content-Security-Policy", buildCsp(undefined, true));
    }
  } else {
    headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    if (!headers.has("X-Frame-Options")) {
      headers.set("X-Frame-Options", "SAMEORIGIN");
    }
    if (isHtmlOrDocument) {
      headers.set("Content-Security-Policy", buildCsp(nonce, false, isAuthOrAdmin));
    }
  }
}

// Infallible Catastrophic SSR Recovery:
// If an SSR error occurs, NEVER return HTTP 500 to search crawlers (which triggers GSC alerts).
// Instead, return an edge-recovered 200 OK HTML response with canonical links so crawlers and users succeed.
async function normalizeCatastrophicSsrResponse(
  response: Response,
  request?: Request,
): Promise<Response> {
  if (response.status < 500) return response;

  let path = "/";
  try {
    if (request?.url) {
      path = new URL(request.url).pathname;
    }
  } catch {}
  if (path.startsWith("/api/")) return response;

  const accept = request?.headers.get("accept") ?? "";
  const isHtml = accept.includes("text/html") || !request || request.method === "GET";

  if (isHtml) {
    console.error(`[Catastrophic SSR Recovered with 200 OK for ${path}]`);
    const h = new Headers({
      "content-type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Edge-Fallback": "SSR-RECOVERED",
    });
    applySecurityHeaders(h, true, false);
    return new Response(renderResilientFallbackPage(path), {
      status: 200,
      headers: h,
    });
  }

  return response;
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

declare const __BUILD_ID__: string | undefined;
const BUILD_VERSION = typeof __BUILD_ID__ !== "undefined" ? __BUILD_ID__ : "v" + Date.now();
let cacheEpoch = 0;

let _staticArticlesMetaCache: any[] | null = null;
let _staticMetaMapCache: Map<string, any> | null = null;

async function getStaticArticlesMetaList() {
  if (!_staticArticlesMetaCache) {
    const { STATIC_ARTICLES_META } = await import("./lib/staticArticlesMeta");
    _staticArticlesMetaCache = STATIC_ARTICLES_META;
  }
  return _staticArticlesMetaCache;
}

async function getStaticMetaMap() {
  if (!_staticMetaMapCache) {
    const list = await getStaticArticlesMetaList();
    const m = new Map<string, any>();
    for (const item of list) {
      if (item.slug) m.set(item.slug, item);
      if (item.id) m.set(item.id, item);
    }
    _staticMetaMapCache = m;
  }
  return _staticMetaMapCache;
}

function replaceInHead(html: string, transform: (headHtml: string) => string): string {
  const headCloseIdx = html.indexOf("</head>");
  if (headCloseIdx === -1) return transform(html);
  const splitAt = headCloseIdx + 7;
  return transform(html.slice(0, splitAt)) + html.slice(splitAt);
}

// Module-level cached critical CSS for `/` loaded once per isolate from ASSETS
let cachedCriticalHomeCss: string | null = null;

async function getCriticalHomeCss(env: any, origin: string): Promise<string> {
  if (cachedCriticalHomeCss !== null) return cachedCriticalHomeCss;
  try {
    const assetsBinding = env?.ASSETS;
    if (assetsBinding && typeof assetsBinding.fetch === "function") {
      const res = await assetsBinding.fetch(new Request(new URL("/critical-home.css", origin).toString()));
      if (res && res.ok) {
        const text = await res.text();
        if (text && text.length > 500) {
          cachedCriticalHomeCss = text;
          return text;
        }
      }
    }
  } catch {
    // Fallback cleanly to standard stylesheet if asset unavailable
  }
  return "";
}

function injectScriptNonce(html: string, nonce: string): string {
  const re = /<script\b/gi;
  let match: RegExpExecArray | null;
  let out = "";
  let last = 0;
  while ((match = re.exec(html)) !== null) {
    const end = html.indexOf(">", match.index + 7);
    if (end === -1) break;
    const tagAttrs = html.slice(match.index + 7, end);
    if (!tagAttrs.includes("nonce=") && !tagAttrs.toLowerCase().includes("nonce=")) {
      out += html.slice(last, match.index + 7) + ` nonce="${nonce}"`;
      last = match.index + 7;
    }
  }
  return last === 0 ? html : out + html.slice(last);
}

interface MemoryCacheEntry {
  body: Uint8Array;
  status: number;
  statusText: string;
  headers: [string, string][];
  expiresAt: number;
}

// L1 In-Memory RAM Cache inside Worker Isolate (strictly bounded to protect 128MB heap limit)
const MEMORY_CACHE = new Map<string, MemoryCacheEntry>();
const MEMORY_CACHE_MAX_ENTRIES = 24;
const MEMORY_CACHE_MAX_BYTES = 140_000;
const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      env =
        env ||
        (request as any)?.runtime?.cloudflare?.env ||
        (globalThis as any).__env__ ||
        (globalThis as any).env;
      ctx = ctx || (request as any)?.runtime?.cloudflare?.context;
      if (env) {
        (globalThis as any).__env__ = env;
        (globalThis as any).env = env;
      }
      if ((env as any)?.DB) {
        setD1Database((env as any).DB);
        (globalThis as any).__D1_DB__ = (env as any).DB;
      }
      if ((env as any)?.AI) {
        setCloudflareAI((env as any).AI);
        (globalThis as any).__CF_AI__ = (env as any).AI;
      }
      if ((env as any)?.EMAIL) {
        setEmailSender((env as any).EMAIL);
        (globalThis as any).__CF_EMAIL__ = (env as any).EMAIL;
      }

      const effectiveBuildVersion = `${(env as any)?.BUILD_TIMESTAMP || BUILD_VERSION}-${cacheEpoch}`;
      const url = new URL(request.url);

      // Canonical Primary Domain & Protocol Redirect:
      // Permanent (301 Moved Permanently) redirect from www.quraan.bd, wooniche.com, www.wooniche.com, quran.wooniche.com to https://www.quraan.bd
      // Unconditionally applies to all browsers, crawlers, and in-app WebViews (Facebook, Messenger, Android, iOS, etc.)
      // Preserves full pathname, query parameters and fragments so 100% SEO equity transfers to https://www.quraan.bd
      const host = url.hostname.toLowerCase();
      const isApexOrAltHost =
        host === "quraan.bd" ||
        (host.endsWith(".quraan.bd") && host !== "www.quraan.bd") ||
        host.endsWith(".workers.dev") ||
        host === "wooniche.com" ||
        host === "www.wooniche.com" ||
        host === "quran.wooniche.com" ||
        host.endsWith(".wooniche.com");

      if (isApexOrAltHost || (host === "www.quraan.bd" && url.protocol === "http:")) {
        url.protocol = "https:";
        url.hostname = "www.quraan.bd";
        return new Response(null, {
          status: 301,
          headers: {
            Location: url.toString(),
            "Cache-Control": "public, max-age=31536000, immutable",
            "CDN-Cache-Control": "public, max-age=31536000, immutable",
            "Cloudflare-CDN-Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      }

      // Malformed URL Sanitization:
      // Catch broken external backlinks or typos like https://www.quraan.bd/& or /&fbclid=... or /&amp;
      // Permanently 301-redirect to clean canonical URL to prevent Google Search Console 404 indexing alerts
      if (
        url.pathname === "/&" ||
        url.pathname.startsWith("/&") ||
        url.pathname.includes("/&") ||
        url.pathname === "/&amp;" ||
        url.pathname === "/&amp"
      ) {
        const cleanPath = url.pathname.replace(/\/&(?:amp;?)?.*$/, "") || "/";
        const queryPart = url.search || "";
        const target = `https://www.quraan.bd${cleanPath}${queryPart}`;
        return new Response(null, {
          status: 301,
          headers: {
            Location: target,
            "Cache-Control": "public, max-age=31536000, immutable",
            "CDN-Cache-Control": "public, max-age=31536000, immutable",
            "Cloudflare-CDN-Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      }

      if (url.pathname === "/login") {
        const target = `/auth${url.search || ""}`;
        return new Response(null, {
          status: 302,
          headers: {
            Location: target,
          },
        });
      }

      // APK Downloads Redirect: Route any legacy .apk path cleanly to the sole official QURAAN-BD-v7.2.11.apk
      const currentApkPath = "/downloads/QURAAN-BD-v7.2.11.apk";
      if (
        (url.pathname.startsWith("/downloads/") || url.pathname.startsWith("/")) &&
        url.pathname.endsWith(".apk") &&
        url.pathname !== currentApkPath
      ) {
        url.pathname = currentApkPath;
        return Response.redirect(url.toString(), 302);
      }

      // Explicitly serve fresh OG social share images with anti-stale cache controls
      if (
        url.pathname === "/og-preview-v3.jpg" ||
        url.pathname === "/og-preview-v3.png" ||
        url.pathname === "/og-preview-v2.jpg" ||
        url.pathname === "/og-preview-v2.png" ||
        url.pathname === "/og-preview-golden.jpg" ||
        url.pathname === "/og-preview-golden.png" ||
        url.pathname === "/og-image.jpg" ||
        url.pathname === "/og-image.png"
      ) {
        try {
          const effectiveEnv = (env ||
            (globalThis as any).__env__ ||
            (globalThis as any).env) as any;
          const assetsBinding = effectiveEnv?.ASSETS;
          if (assetsBinding && typeof assetsBinding.fetch === "function") {
            // Map legacy golden and v2 URLs to clean v3 asset to bypass any sticky edge cache
            const targetAssetPath =
              url.pathname.includes("golden") || url.pathname.includes("v2")
                ? url.pathname.replace("golden", "v3").replace("v2", "v3")
                : url.pathname;
            const assetReq = new Request(new URL(targetAssetPath, url.origin).toString(), {
              headers: { Accept: "image/*,*/*" },
            });
            const assetRes = await assetsBinding.fetch(assetReq);
            if (assetRes && assetRes.ok) {
              const h = new Headers(assetRes.headers);
              h.set("Cache-Control", "public, max-age=0, must-revalidate");
              h.set("Cloudflare-CDN-Cache-Control", "no-cache");
              h.set("Access-Control-Allow-Origin", "*");
              return new Response(assetRes.body, {
                status: 200,
                headers: h,
              });
            }
          }
        } catch {}
      }

      // Serve official APK with compliant Android MIME type and Content-Disposition to trigger Package Installer & Play Protect scan
      if (url.pathname.endsWith(".apk")) {
        try {
          const effectiveEnv = (env ||
            (globalThis as any).__env__ ||
            (globalThis as any).env) as any;
          const assetsBinding = effectiveEnv?.ASSETS;
          if (assetsBinding && typeof assetsBinding.fetch === "function") {
            const assetRes = await assetsBinding.fetch(request);
            if (assetRes && assetRes.ok) {
              const h = new Headers(assetRes.headers);
              h.set("Content-Type", "application/vnd.android.package-archive");
              const apkFilename =
                url.pathname.split("/").pop() || "QURAAN-BD-v7.2.11.apk";
              h.set("Content-Disposition", `attachment; filename="${apkFilename}"`);
              h.set("Cache-Control", "public, max-age=86400, must-revalidate");
              h.set("X-Content-Type-Options", "nosniff");
              return new Response(assetRes.body, {
                status: assetRes.status,
                statusText: assetRes.statusText,
                headers: h,
              });
            }
          }
        } catch {}
      }

      // Guard missing hashed build assets so stale chunk requests return 404 no-store instead of HTML SPA fallback
      const isHashedBuildAsset =
        url.pathname.startsWith("/assets/") &&
        /\.(?:js|mjs|css|map|woff2?|ttf|wasm|svg|png|jpe?g|webp|avif|json)$/i.test(url.pathname);
      if (isHashedBuildAsset) {
        try {
          const effectiveEnv = (env ||
            (globalThis as any).__env__ ||
            (globalThis as any).env) as any;
          const assetsBinding = effectiveEnv?.ASSETS;
          if (assetsBinding && typeof assetsBinding.fetch === "function") {
            const assetRes = await assetsBinding.fetch(request);
            const assetCt = (assetRes?.headers?.get("content-type") || "").toLowerCase();
            if (assetRes && assetRes.ok && !assetCt.includes("text/html")) {
              const h = new Headers(assetRes.headers);
              h.set("Cache-Control", "public, max-age=31536000, immutable");
              h.set("Expires", "Thu, 31 Dec 2037 23:59:59 GMT");
              h.set("Cloudflare-CDN-Cache-Control", "max-age=31536000");
              h.set("CDN-Cache-Control", "max-age=31536000");
              h.set("Access-Control-Allow-Origin", "*");
              applySecurityHeaders(h, false, false);
              return new Response(assetRes.body, {
                status: assetRes.status,
                statusText: assetRes.statusText,
                headers: h,
              });
            }
          }
        } catch {}
        const notFoundHeaders = new Headers({
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Cloudflare-CDN-Cache-Control": "no-store",
          "CDN-Cache-Control": "no-store",
          "X-Asset-Missing": "1",
        });
        applySecurityHeaders(notFoundHeaders, false, false);
        return new Response("Asset Not Found", {
          status: 404,
          headers: notFoundHeaders,
        });
      }

      if (url.pathname === "/sitemap_index.xml" || url.pathname === "/wp-sitemap.xml") {
        url.pathname = "/sitemap.xml";
        return Response.redirect(url.toString(), 301);
      }

      if (url.pathname === "/llms-full.txt" || url.pathname === "/llms-full.md") {
        const memKey = `llms-full:${effectiveBuildVersion}`;
        const memCached = MEMORY_CACHE.get(memKey);
        if (memCached && memCached.expiresAt > Date.now()) {
          const h = new Headers(memCached.headers);
          h.set("X-Edge-Cache", "HIT");
          return new Response(memCached.body.slice().buffer, { status: 200, headers: h });
        }

        const mergedArticles = new Map<string, any>();
        const staticArticlesMeta = await getStaticArticlesMetaList();
        for (const a of staticArticlesMeta) {
          if (a && a.published !== false && a.slug) {
            const cSlug = SLUG_ALIASES[a.slug] || a.slug;
            mergedArticles.set(cSlug, { ...a, slug: cSlug });
          }
        }
        try {
          if ((env as any)?.DB) {
            const d1Rows = await d1Query<any>(
              "SELECT slug, title_bn, title_en, excerpt_bn, excerpt_en, author_id FROM articles WHERE published = 1 AND deleted_at IS NULL ORDER BY published_at DESC LIMIT 600",
            );
            for (const row of d1Rows) {
              if (row?.slug) {
                const cSlug = SLUG_ALIASES[row.slug] || row.slug;
                const prev = mergedArticles.get(cSlug);
                mergedArticles.set(cSlug, { ...prev, ...row, slug: cSlug });
              }
            }
          }
        } catch {}

        const uniqueAuthors = Array.from(
          new Map(Object.values(STATIC_AUTHORS).map((au) => [au.id, au])).values(),
        );

        const lines: string[] = [
          "# কুরআন অন্বেষা — Quran Explorer Full Knowledge Index",
          "",
          "> Complete structured directory of all 114 Surahs, contributing Qur'anic researchers, thematic research topics, and published bilingual articles on https://www.quraan.bd/.",
          "",
          `Canonical site: https://www.quraan.bd/ | Summary index: https://www.quraan.bd/llms.txt | Sitemap: https://www.quraan.bd/sitemap.xml`,
          "",
          "## All 114 Surahs of the Holy Quran (6,236 Ayahs)",
          ...ALL_SURAHS_DATABASE.map(
            (s) =>
              `- Surah ${s.id}: ${s.name_bn} / ${s.name_en} (${s.name_arabic}) — ${s.total_verses} verses | ${getSurahCanonicalUrl(s.id)}`,
          ),
          "",
          "## Thematic Research Topics",
          ...ARTICLE_TOPICS.map(
            (t) =>
              `- ${t.name_bn} (${t.name_en}): ${t.description_en || t.description_bn} | https://www.quraan.bd/topics`,
          ),
          "",
          "## Authors & Researchers",
          ...uniqueAuthors.map(
            (au) =>
              `- ${au.name_bn} (${au.name_en}) | https://www.quraan.bd/authors/${au.id} — ${(au.bio_en || au.bio_bn || "").replace(/\s+/g, " ").trim()}`,
          ),
          "",
          `## Published Research Articles (${mergedArticles.size})`,
          ...Array.from(mergedArticles.values()).map((art) => {
            const title = [art.title_bn, art.title_en].filter(Boolean).join(" / ") || art.slug;
            const summary = cleanTextForSeo(art.excerpt_en || art.excerpt_bn).slice(0, 240);
            return `- [${title}](https://www.quraan.bd/articles/${art.slug})${summary ? `: ${summary}` : ""}`;
          }),
          "",
        ];

        const txt = lines.join("\n");
        const bytes = new TextEncoder().encode(txt);
        const h = new Headers({
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
          "Access-Control-Allow-Origin": "*",
          "X-Robots-Tag": "all",
        });
        applySecurityHeaders(h, false, false);
        MEMORY_CACHE.set(memKey, {
          body: bytes,
          status: 200,
          statusText: "OK",
          headers: Array.from(h.entries()),
          expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
        });
        return new Response(bytes, { status: 200, headers: h });
      }

      if (
        url.pathname === "/.well-known/ai-catalog.json" ||
        url.pathname === "/.well-known/ard.json"
      ) {
        const h = new Headers({
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
          "Access-Control-Allow-Origin": "*",
          "X-Robots-Tag": "all",
        });
        applySecurityHeaders(h, false, false);
        return new Response(getArdManifestJson(), { status: 200, headers: h });
      }

      if (url.pathname === "/.well-known/security.txt") {
        const h = new Headers({
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
        });
        applySecurityHeaders(h, false, false);
        return new Response(
          [
            "Contact: mailto:kaali.kolom@gmail.com",
            "Expires: 2027-11-29T00:00:00.000Z",
            "Preferred-Languages: en, bn",
            "Canonical: https://www.quraan.bd/.well-known/security.txt",
            "",
          ].join("\n"),
          { status: 200, headers: h },
        );
      }

      // 301 Redirect: 'পরিচিতি' (/about) এবং /onnesha পেজ 'অন্বেষা' (/readme)-তে মার্জ করা হয়েছে
      if (url.pathname === "/about" || url.pathname === "/about/" || url.pathname === "/onnesha" || url.pathname === "/onnesha/") {
        return Response.redirect("https://www.quraan.bd/readme", 301);
      }

      // 301 Redirect: /speed-test -> /speedtest
      if (url.pathname === "/speed-test" || url.pathname === "/speed-test/") {
        return Response.redirect("https://www.quraan.bd/speedtest", 301);
      }

      // Legacy cPanel suspendedpage.cgi (Soft 404 cleanup from July 2026)
      if (url.pathname.startsWith("/cgi-sys/")) {
        return Response.redirect("https://www.quraan.bd/", 301);
      }

      // Legacy WordPress Surah URLs at root path (e.g. /37-surah-as-saffat-1-30-out-of-182-3)
      const wpSurahMatch = url.pathname.match(/^\/(\d{1,3})-surah-[^/]+\/?$/i);
      if (wpSurahMatch) {
        const wpSurahId = Number(wpSurahMatch[1]);
        if (wpSurahId >= 1 && wpSurahId <= 114) {
          return Response.redirect(`https://www.quraan.bd${getSurahPath(wpSurahId)}`, 301);
        }
      }

      // Short-link Ayah 301 Redirects: /2/255, /2:255, /২/২৫৫, /২:২৫৫, /২ঃ২৫৫ -> /surah/2-al-baqarah/255
      const shortAyahRaw = (() => {
        try {
          return decodeURIComponent(url.pathname);
        } catch {
          return url.pathname;
        }
      })();
      const shortAyahMatch = toAsciiDigits(shortAyahRaw).match(
        /^\/(\d{1,3})(?:\/(\d{1,3})|[:：ঃ](\d{1,3}))\/?$/,
      );
      if (shortAyahMatch) {
        const sId = Number(shortAyahMatch[1]);
        const aNum = Number(shortAyahMatch[2] || shortAyahMatch[3]);
        const maxTotal = SURAH_META_MAP[sId]?.total || 0;
        if (sId >= 1 && sId <= 114 && maxTotal > 0 && aNum >= 1 && aNum <= maxTotal) {
          return Response.redirect(`https://www.quraan.bd${getAyahPath(sId, aNum)}`, 301);
        }
      }

      // Canonical 301 Redirects for /surah/* (handles legacy /surah/1, /surah/2?ayah=255, /surah/2/255, wrong slugs)
      if (url.pathname.startsWith("/surah/")) {
        const parts = url.pathname.slice("/surah/".length).split("/").filter(Boolean);
        const parsedSurah = parseSurahParam(parts[0]);
        if (parsedSurah) {
          const queryAyahRaw = url.searchParams.get("ayah");
          const parsedQueryAyah = queryAyahRaw
            ? parseAyahParam(parsedSurah.surahId, queryAyahRaw)
            : null;
          if (parsedQueryAyah) {
            return Response.redirect(
              `https://www.quraan.bd${getAyahPath(parsedSurah.surahId, parsedQueryAyah.ayahNum)}`,
              301,
            );
          }
          if (parts.length === 1) {
            if (!parsedSurah.isCanonical || url.pathname.endsWith("/")) {
              return Response.redirect(
                `https://www.quraan.bd${getSurahPath(parsedSurah.surahId)}`,
                301,
              );
            }
          } else if (parts.length === 2) {
            const parsedAyah = parseAyahParam(parsedSurah.surahId, parts[1]);
            if (parsedAyah && (!parsedSurah.isCanonical || !parsedAyah.isCanonical || url.pathname.endsWith("/"))) {
              return Response.redirect(
                `https://www.quraan.bd${getAyahPath(parsedSurah.surahId, parsedAyah.ayahNum)}`,
                301,
              );
            }
          }
        }
      }

      // Canonical 301 Redirects for /dictionary/* (handles raw Arabic roots like /dictionary/وسع -> /dictionary/wasiun-wse)
      if (url.pathname.startsWith("/dictionary/")) {
        const dictSeg = url.pathname.slice("/dictionary/".length).replace(/\/+$/, "");
        if (dictSeg && !dictSeg.includes("/")) {
          const canonicalDictSlug = resolveCanonicalDictionarySlug(dictSeg);
          let decodedSeg = dictSeg;
          try {
            decodedSeg = decodeURIComponent(dictSeg);
          } catch {}
          if (canonicalDictSlug && canonicalDictSlug !== decodedSeg) {
            return Response.redirect(
              `https://www.quraan.bd/dictionary/${canonicalDictSlug}`,
              301,
            );
          }
        }
      }

      // 301 Canonical Slug Redirect for legacy / Banglish / alias article URLs
      if (url.pathname.startsWith("/articles/")) {
        const rawSlug = url.pathname.slice("/articles/".length).replace(/\/+$/, "");
        if (rawSlug && !rawSlug.includes("/")) {
          let cleanSlug = rawSlug;
          try {
            cleanSlug = decodeURIComponent(rawSlug);
          } catch {}
          const canonicalSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[rawSlug];
          if (canonicalSlug && canonicalSlug !== rawSlug && canonicalSlug !== cleanSlug) {
            url.pathname = `/articles/${canonicalSlug}`;
            return Response.redirect(url.toString(), 301);
          }
        }
      } else {
        // Legacy WordPress root-level article URLs (/<slug> -> /articles/<canonicalSlug>)
        const rootMatch = url.pathname.match(/^\/([^/.]+)\/?$/);
        if (rootMatch) {
          const rawRootSlug = rootMatch[1];
          let cleanRootSlug = rawRootSlug;
          try {
            cleanRootSlug = decodeURIComponent(rawRootSlug);
          } catch {}
          // Skip top-level app routes cleanly so /auth, /profile, /settings, etc. never load 1.45MB staticArticlesMeta
          const KNOWN_APP_ROOT_PATHS = new Set([
            "auth",
            "admin",
            "bookmarks",
            "contact",
            "download",
            "onnesha",
            "privacy",
            "profile",
            "readme",
            "reset-password",
            "settings",
            "speedtest",
            "topics",
            "articles",
            "authors",
            "lexicon",
            "dictionary",
            "photocard",
            "surah",
            "embed",
            "p",
            "login",
            "offline",
          ]);
          if (!KNOWN_APP_ROOT_PATHS.has(cleanRootSlug.toLowerCase())) {
            let canonicalSlug =
              SLUG_ALIASES[cleanRootSlug] ||
              SLUG_ALIASES[rawRootSlug];
            if (!canonicalSlug && (env as any)?.DB) {
              const d1RootArt = await d1QueryOne<{ slug: string }>(
                "SELECT slug FROM articles WHERE slug = ? AND deleted_at IS NULL AND published = 1 LIMIT 1",
                [cleanRootSlug],
              );
              canonicalSlug = d1RootArt?.slug;
            }
            if (!canonicalSlug && !(env as any)?.DB) {
              canonicalSlug =
                (await getStaticMetaMap()).get(cleanRootSlug)?.slug ||
                (await getStaticMetaMap()).get(rawRootSlug)?.slug;
            }
            if (canonicalSlug) {
              return Response.redirect(`https://www.quraan.bd/articles/${canonicalSlug}`, 301);
            }
          }
        }
      }

      const dispatchWaitUntil = (promise: Promise<unknown>) => {
        try {
          if (typeof (ctx as any)?.waitUntil === "function") {
            (ctx as any).waitUntil(promise);
            return;
          }
          if (typeof (request as any)?.waitUntil === "function") {
            (request as any).waitUntil(promise);
            return;
          }
          const cfContext = (request as any)?.runtime?.cloudflare?.context;
          if (typeof cfContext?.waitUntil === "function") {
            cfContext.waitUntil(promise);
            return;
          }
        } catch {
          // ignore
        }
        promise.catch(() => {});
      };

      // Check Cloudflare Edge Worker Cache (caches.default)
      const cfCache =
        typeof caches !== "undefined" && (caches as any).default ? (caches as any).default : null;

      // 0. Supabase Edge Reverse Proxy with Global Edge Caching
      // Bypasses ISP IPv4 routing issues and caches public GET queries right at Cloudflare Edge
      if (url.pathname.startsWith("/api/supabase")) {
        const origin = request.headers.get("origin") || url.origin;
        const corsHeaders: Record<string, string> = {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Credentials": "true",
          "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD",
          "Access-Control-Allow-Headers":
            request.headers.get("access-control-request-headers") ||
            "authorization, apikey, content-type, x-client-info, prefer, range",
          "Access-Control-Expose-Headers":
            "content-range, x-total-count, content-length, range, location",
          "Access-Control-Max-Age": "86400",
        };

        if (request.method === "OPTIONS") {
          return new Response(null, {
            status: 204,
            headers: corsHeaders,
          });
        }

        const targetPath = url.pathname.replace(/^\/api\/supabase/, "") || "/";
        const upstreamHost = "djoshusyzfsndnmwpoxd.supabase.co";
        const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
        const targetUrl = `https://${upstreamHost}${targetPath}${url.search}`;

        const authHeader = request.headers.get("authorization") || "";
        const hasPersonalUserToken = Boolean(
          request.headers.get("cookie")?.includes("sb-access-token") ||
          (authHeader.startsWith("Bearer ") &&
            !authHeader.includes("anon") &&
            authHeader.length > 50 &&
            !request.headers.get("apikey")),
        );
        const isGetMethod = request.method === "GET" || request.method === "HEAD";
        const isPublicRead =
          isGetMethod &&
          !hasPersonalUserToken &&
          !targetPath.startsWith("/auth/v1/") &&
          !url.searchParams.has("fresh");

        // A. Check L1 In-Memory RAM Cache for instant sub-millisecond response
        const sbMemKey = `sb:${targetPath}?${url.searchParams.toString()}`;
        if (isPublicRead) {
          const memCached = MEMORY_CACHE.get(sbMemKey);
          if (memCached && memCached.expiresAt > Date.now()) {
            const h = new Headers(memCached.headers);
            h.set("CF-Cache-Status", "HIT");
            h.set("X-Edge-Cache", "HIT");
            h.set("X-Cache-Level", "L1-MEMORY");
            for (const [k, v] of Object.entries(corsHeaders)) {
              h.set(k, v);
            }
            return new Response(memCached.body, {
              status: memCached.status,
              statusText: memCached.statusText,
              headers: h,
            });
          }
        }

        // B. Check L2 Cloudflare Edge Cache (caches.default)
        const sbCacheUrlString = `https://${url.hostname || "quraan.bd"}/api/supabase${targetPath}${url.search ? url.search + "&" : "?"}__cf_v=${effectiveBuildVersion}`;
        const sbCacheKey = new Request(sbCacheUrlString, { method: "GET" });
        if (isPublicRead && cfCache) {
          try {
            const edgeCached = await cfCache.match(sbCacheKey);
            if (edgeCached) {
              const bodyBuffer = await edgeCached.arrayBuffer();
              const h = new Headers(edgeCached.headers);
              h.set("CF-Cache-Status", "HIT");
              h.set("X-Edge-Cache", "HIT");
              h.set("X-Cache-Level", "L2-EDGE");
              for (const [k, v] of Object.entries(corsHeaders)) {
                h.set(k, v);
              }

              // Populate L1 cache
              if (MEMORY_CACHE.size >= MEMORY_CACHE_MAX_ENTRIES) {
                const oldest = MEMORY_CACHE.keys().next().value;
                if (oldest) MEMORY_CACHE.delete(oldest);
              }
              MEMORY_CACHE.set(sbMemKey, {
                body: new Uint8Array(bodyBuffer),
                status: edgeCached.status,
                statusText: edgeCached.statusText,
                headers: Array.from(h.entries()),
                expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
              });

              return new Response(bodyBuffer, {
                status: edgeCached.status,
                statusText: edgeCached.statusText,
                headers: h,
              });
            }
          } catch {
            // ignore cache lookup error and fall through
          }
        }

        const forwardHeaders = new Headers(request.headers);
        forwardHeaders.delete("host");
        forwardHeaders.delete("connection");
        forwardHeaders.delete("cf-connecting-ip");
        forwardHeaders.delete("cf-ray");
        forwardHeaders.delete("cf-ipcountry");
        forwardHeaders.delete("cf-visitor");
        forwardHeaders.set("Host", upstreamHost);

        let body: BodyInit | null | undefined = undefined;
        if (!isGetMethod) {
          body = await request.arrayBuffer();
        }

        let upstreamResponse: Response;
        try {
          upstreamResponse = await fetch(targetUrl, {
            method: request.method,
            headers: forwardHeaders,
            body,
            redirect: "manual",
          });
        } catch (fetchErr) {
          if (isLocal) {
            try {
              const fallbackEdgeUrl = `https://www.quraan.bd/api/supabase${targetPath}${url.search}`;
              forwardHeaders.set("Host", "quraan.bd");
              upstreamResponse = await fetch(fallbackEdgeUrl, {
                method: request.method,
                headers: forwardHeaders,
                body,
                redirect: "manual",
              });
            } catch {
              return new Response(JSON.stringify([]), {
                status: 200,
                headers: { ...corsHeaders, "Content-Type": "application/json" },
              });
            }
          } else {
            return new Response(JSON.stringify([]), {
              status: 200,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
          }
        }

        // If Supabase is paused (HTTP 503), return graceful empty json
        if (upstreamResponse.status === 503) {
          return new Response(JSON.stringify([]), {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }

        const resHeaders = new Headers(upstreamResponse.headers);
        for (const [key, val] of Object.entries(corsHeaders)) {
          resHeaders.set(key, val);
        }

        // On mutation (POST, PUT, PATCH, DELETE) purge memory cache so updates appear instantly
        if (!isGetMethod && upstreamResponse.status < 400) {
          MEMORY_CACHE.clear();
          cacheEpoch++;
        }

        // C. Cache public Supabase read queries at Cloudflare Edge
        if (isPublicRead && upstreamResponse.status === 200) {
          resHeaders.set(
            "Cache-Control",
            "public, max-age=120, s-maxage=3600, stale-while-revalidate=86400",
          );
          resHeaders.set(
            "Cloudflare-CDN-Cache-Control",
            "max-age=3600, stale-while-revalidate=86400",
          );
          resHeaders.set("CDN-Cache-Control", "max-age=3600, stale-while-revalidate=86400");
          resHeaders.set("CF-Cache-Status", "MISS");
          resHeaders.set("X-Edge-Cache", "MISS");
          resHeaders.set("X-Cache-Level", "ORIGIN-SUPABASE");

          const bodyBuffer = await upstreamResponse.arrayBuffer();
          const uint8 = new Uint8Array(bodyBuffer);

          // Populate L1 Memory Cache
          if (MEMORY_CACHE.size >= MEMORY_CACHE_MAX_ENTRIES) {
            const oldest = MEMORY_CACHE.keys().next().value;
            if (oldest) MEMORY_CACHE.delete(oldest);
          }
          MEMORY_CACHE.set(sbMemKey, {
            body: uint8,
            status: upstreamResponse.status,
            statusText: upstreamResponse.statusText,
            headers: Array.from(resHeaders.entries()),
            expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
          });

          // Populate L2 Edge Cache (caches.default)
          if (cfCache) {
            try {
              const cacheResponse = new Response(bodyBuffer, {
                status: upstreamResponse.status,
                statusText: upstreamResponse.statusText,
                headers: resHeaders,
              });
              dispatchWaitUntil(cfCache.put(sbCacheKey, cacheResponse));
            } catch {
              // ignore cache put error
            }
          }

          return new Response(bodyBuffer, {
            status: upstreamResponse.status,
            statusText: upstreamResponse.statusText,
            headers: resHeaders,
          });
        }

        return new Response(upstreamResponse.body, {
          status: upstreamResponse.status,
          statusText: upstreamResponse.statusText,
          headers: resHeaders,
        });
      }

      const isGet = request.method === "GET" || request.method === "HEAD";
      const isBarePublicAuthGet =
        isGet &&
        url.pathname === "/auth" &&
        !url.search &&
        !request.headers.get("authorization") &&
        !request.headers.get("cookie")?.includes("sb-access-token") &&
        !request.headers.get("cookie")?.includes("quran_anwesha_token");
      const isFeaturedAnalyticsGet =
        isGet &&
        url.pathname === "/api/public/analytics" &&
        url.searchParams.get("type") === "featured";

      const isDynamic =
        url.searchParams.has("fresh") ||
        url.searchParams.has("preview") ||
        url.searchParams.has("_t") ||
        url.searchParams.get("admin") === "1" ||
        url.pathname === "/admin" ||
        url.pathname.startsWith("/admin/") ||
        (!isBarePublicAuthGet && (url.pathname === "/auth" || url.pathname.startsWith("/auth/"))) ||
        url.pathname.startsWith("/api/admin") ||
        url.pathname.startsWith("/api/public/auth") ||
        url.pathname.startsWith("/api/public/2fa") ||
        url.pathname.startsWith("/api/public/auth-otp") ||
        (url.pathname.startsWith("/api/public/settings") && request.method !== "GET") ||
        url.pathname.startsWith("/api/public/contact") ||
        (!isFeaturedAnalyticsGet && url.pathname.startsWith("/api/public/analytics")) ||
        Boolean(request.headers.get("authorization")) ||
        Boolean(request.headers.get("cookie")?.includes("sb-access-token")) ||
        Boolean(request.headers.get("cookie")?.includes("quran_anwesha_token"));

      // Clean query parameters to avoid cache fragmentation
      const cleanParams = new URLSearchParams(url.searchParams);
      const trackingParams = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
        "fbclid",
        "gclid",
        "_speed_test",
        "_t",
        "ref",
      ];
      for (const p of trackingParams) {
        cleanParams.delete(p);
      }
      if (url.pathname !== "/articles/topics") {
        cleanParams.delete("t");
      }
      cleanParams.sort();
      const queryString = cleanParams.toString();
      const normalizedPath = url.pathname === "/" ? "/" : url.pathname.replace(/\/+$/, "");
      const cachePathKey = queryString ? `${normalizedPath}?${queryString}` : normalizedPath;

      // 1. L1 In-Memory Cache Lookup (Sub-millisecond response)
      if (isGet && !isDynamic) {
        const memCached = MEMORY_CACHE.get(cachePathKey);
        if (memCached && memCached.expiresAt > Date.now()) {
          const h = new Headers(memCached.headers);
          h.set("CF-Cache-Status", "HIT");
          h.set("X-Edge-Cache", "HIT");
          h.set("X-Cache-Level", "L1-MEMORY");
          return new Response(memCached.body, {
            status: memCached.status,
            statusText: memCached.statusText,
            headers: h,
          });
        }
      }

      const cacheUrlString = `https://${url.hostname || "quraan.bd"}${cachePathKey}${queryString ? "&" : "?"}__cf_v=${effectiveBuildVersion}`;
      const cacheKey = new Request(cacheUrlString, { method: "GET" });

      // 2. L2 Cloudflare Worker Cache Lookup (caches.default)
      if (cfCache && isGet && !isDynamic) {
        try {
          const edgeCached = await cfCache.match(cacheKey);
          if (edgeCached) {
            const bodyBuffer = await edgeCached.arrayBuffer();
            const h = new Headers(edgeCached.headers);
            if ((h.get("content-type") || "").includes("text/html")) {
              h.set(
                "Cache-Control",
                normalizedPath === "/auth"
                  ? "private, no-cache, no-store, must-revalidate"
                  : "public, max-age=0, must-revalidate",
              );
              h.set("Cloudflare-CDN-Cache-Control", "no-cache");
              h.set("CDN-Cache-Control", "no-cache");
            }
            h.set("CF-Cache-Status", "HIT");
            h.set("X-Edge-Cache", "HIT");
            h.set("X-Cache-Level", "L2-EDGE");

            // Populate L1 cache only for compact responses to prevent V8 heap exhaustion (Error 1102)
            if (bodyBuffer.byteLength <= MEMORY_CACHE_MAX_BYTES) {
              if (MEMORY_CACHE.size >= MEMORY_CACHE_MAX_ENTRIES) {
                const oldest = MEMORY_CACHE.keys().next().value;
                if (oldest) MEMORY_CACHE.delete(oldest);
              }
              MEMORY_CACHE.set(cachePathKey, {
                body: new Uint8Array(bodyBuffer),
                status: edgeCached.status,
                statusText: edgeCached.statusText,
                headers: Array.from(h.entries()),
                expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
              });
            }

            return new Response(bodyBuffer, {
              status: edgeCached.status,
              statusText: edgeCached.statusText,
              headers: h,
            });
          }
        } catch {
          // ignore cache lookup error and fall through
        }
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response, request);

      // Purge L1 & L2 caches immediately when any admin/content mutation (POST/PUT/PATCH/DELETE) succeeds
      const isVisitorBeacon =
        url.pathname.startsWith("/api/public/analytics") ||
        url.pathname.startsWith("/api/public/contact") ||
        url.pathname.startsWith("/api/public/shares") ||
        url.pathname.startsWith("/api/public/reactions");
      if (!isGet && !isVisitorBeacon && normalized.status < 400) {
        const prevVersion = effectiveBuildVersion;
        MEMORY_CACHE.clear();
        cacheEpoch++;
        if (cfCache) {
          const host = url.hostname || "quraan.bd";
          const pathsToPurge = [
            "/",
            "/articles",
            "/api/public/articles",
            "/api/public/notifications",
            "/api/public/notifications?limit=50",
            "/api/public/notifications?limit=35",
            "/api/public/categories",
            "/api/public/settings",
          ];
          dispatchWaitUntil(
            Promise.allSettled(
              pathsToPurge.map((p) => {
                const sep = p.includes("?") ? "&" : "?";
                return cfCache.delete(
                  new Request(`https://${host}${p}${sep}__cf_v=${prevVersion}`, { method: "GET" }),
                );
              }),
            ),
          );
        }
      }

      if (isDynamic) {
        const h = new Headers(normalized.headers);
        h.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
        const isEmbed = url.pathname.startsWith("/embed/");
        const isAuthOrAdmin =
          url.pathname === "/auth" ||
          url.pathname.startsWith("/auth/") ||
          url.pathname === "/admin" ||
          url.pathname.startsWith("/admin/");
        const ct = h.get("content-type") || "";
        const isDoc = ct.includes("text/html") || ct.includes("application/xhtml") || !ct;

        if (isDoc) {
          if (isAuthOrAdmin) {
            applySecurityHeaders(h, true, isEmbed, undefined, true);
            return new Response(normalized.body, {
              status: normalized.status,
              statusText: normalized.statusText,
              headers: h,
            });
          }
          const nonce =
            typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
              ? crypto.randomUUID().replace(/-/g, "")
              : Math.random().toString(36).substring(2) + Date.now().toString(36);
          let bodyText = await normalized.text();
          const normalizedDynPath = url.pathname.replace(/\/+$/, "") || "/";
          if (normalizedDynPath === "/") {
            const dynamicAssetsEnv = env || (globalThis as any).__env__ || (globalThis as any).env;
            const criticalHomeCss = await getCriticalHomeCss(dynamicAssetsEnv, url.origin);
            if (criticalHomeCss) {
              bodyText = replaceInHead(bodyText, (head) =>
                head.replace(
                  /<style\b[^>]*\bid=["']critical-home-css["'][^>]*>[\s\S]*?<\/style>/i,
                  `<style id="critical-home-css">${criticalHomeCss}</style>`,
                ),
              );
            }
            h.append("Link", "</fonts/Bornomala-Regular.woff2>; rel=preload; as=font; type=font/woff2; crossorigin");
            h.append("Link", "</fonts/Bornomala-Bold.woff2>; rel=preload; as=font; type=font/woff2; crossorigin");
          }
          bodyText = injectScriptNonce(bodyText, nonce);
          applySecurityHeaders(h, true, isEmbed, nonce, false);
          return new Response(bodyText, {
            status: normalized.status,
            statusText: normalized.statusText,
            headers: h,
          });
        }

        applySecurityHeaders(h, isDoc, isEmbed, undefined, isAuthOrAdmin);
        return new Response(normalized.body, {
          status: normalized.status,
          statusText: normalized.statusText,
          headers: h,
        });
      }

      if (isGet && normalized.status === 200) {
        const h = new Headers(normalized.headers);
        const contentType = (h.get("content-type") || "").toLowerCase();
        const isAssetFileExt =
          /\.(?:ico|png|jpg|jpeg|webp|svg|gif|avif|woff2|woff|ttf|css|js|mjs|wasm|map|webmanifest)$/i.test(
            url.pathname,
          );

        // Never allow an HTML SPA fallback for a missing static asset file to be cached or treated as JS/CSS
        if (contentType.includes("text/html") && (url.pathname.startsWith("/assets/") || isAssetFileExt)) {
          const notFoundHeaders = new Headers({
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store, no-cache, must-revalidate",
            "Cloudflare-CDN-Cache-Control": "no-store",
            "CDN-Cache-Control": "no-store",
          });
          applySecurityHeaders(notFoundHeaders, false, false);
          return new Response("Asset Not Found", {
            status: 404,
            headers: notFoundHeaders,
          });
        }

        // Static Assets: Long 1-year immutable caching for Lighthouse 100% score
        const isStaticAsset =
          url.pathname.startsWith("/assets/") ||
          url.pathname.startsWith("/fonts/") ||
          url.pathname.startsWith("/data/") ||
          url.pathname.startsWith("/og/") ||
          url.pathname.startsWith("/images/") ||
          url.pathname.startsWith("/illustrations/") ||
          url.pathname.startsWith("/icons/") ||
          contentType.startsWith("image/") ||
          contentType.startsWith("font/") ||
          isAssetFileExt;

        if (isStaticAsset) {
          h.set("Cache-Control", "public, max-age=31536000, immutable");
          h.set("Expires", "Thu, 31 Dec 2037 23:59:59 GMT");
          h.set("Cloudflare-CDN-Cache-Control", "max-age=31536000");
          h.set("CDN-Cache-Control", "max-age=31536000");
          h.set("Access-Control-Allow-Origin", "*");
          applySecurityHeaders(h, false, false);
          return new Response(normalized.body, {
            status: normalized.status,
            statusText: normalized.statusText,
            headers: h,
          });
        }

        // Public HTML documents: Ensure HTML is never pinned to obsolete JS bundles at Cloudflare Edge
        if (contentType.includes("text/html")) {
          h.set("Cache-Control", "public, max-age=0, must-revalidate");
          h.set("Cloudflare-CDN-Cache-Control", "no-cache");
          h.set("CDN-Cache-Control", "no-cache");
          h.set("X-Edge-Cache", "MISS");

          let bodyBuffer = await normalized.arrayBuffer();
          let html = new TextDecoder().decode(bodyBuffer);
          let canonicalUrl =
            normalizedPath === "/"
              ? "https://www.quraan.bd/"
              : `https://www.quraan.bd${normalizedPath}`;

          // Extract existing canonical URL if present in SSR <head> output (avoid scanning multi-MB body)
          const headEndForCanonical = html.indexOf("</head>");
          const headSlice = headEndForCanonical !== -1 ? html.slice(0, headEndForCanonical + 7) : html.slice(0, 32000);
          const existingCanonicalMatch =
            headSlice.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i) ||
            headSlice.match(/<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i);
          if (existingCanonicalMatch?.[1]) {
            canonicalUrl = existingCanonicalMatch[1].replace(
              /https?:\/\/(?:www\.)?wooniche\.com/gi,
              "https://www.quraan.bd",
            );
          }

          if (normalizedPath.startsWith("/embed/")) {
            if (normalizedPath.startsWith("/embed/surah/")) {
              const parsedEmbedSurah = parseSurahParam(normalizedPath.slice("/embed/surah/".length));
              if (parsedEmbedSurah) {
                canonicalUrl = getSurahCanonicalUrl(parsedEmbedSurah.surahId);
              }
            }
            html = replaceInHead(html, (head) =>
              head
                .replace(/<meta\s+name=["']robots["'][^>]*>/gi, "")
                .replace(/<\/title>/i, `</title><meta name="robots" content="noindex, follow" />`),
            );
          }

          // Edge HTML meta fallback for Homepage (/) — preserve SSR head ordering before critical CSS when already present
          if (normalizedPath === "/") {
            const headEndIdx = html.indexOf("</head>");
            const headSlice = headEndIdx !== -1 ? html.slice(0, headEndIdx) : html;
            const alreadyHasHomeMeta =
              /<meta\s+[^>]*name=["']description["']/i.test(headSlice) &&
              /<meta\s+[^>]*name=["']keywords["']/i.test(headSlice) &&
              /<meta\s+[^>]*property=["']og:image["']/i.test(headSlice);

            if (!alreadyHasHomeMeta) {
              const pageTitle =
                "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ | Qur'an Explorer: Quran Scientific Translation";
              const pageDesc =
                "কুরআন অন্বেষা (Qur'an Explorer): পবিত্র কুরআনের প্রতিটি আয়াতের শব্দে শব্দে অর্থ, সহজ বাংলা অনুবাদ, আধুনিক ভাবানুবাদ ও বিজ্ঞানভিত্তিক মহাজাগতিক অনুবাদ (Scientific Translation)। ১১৪টি সূরা, শব্দকোষ ও গবেষণামূলক প্রবন্ধ।";
              const homeUrl = "https://www.quraan.bd/";
              const ogImage = "https://www.quraan.bd/og-preview-v3.jpg";
              const pageKeywords =
                "কুরআন অন্বেষা, Quran Explorer, Qur'an Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, কুরআনের বৈজ্ঞানিক অনুবাদ, Quran Scientific Translation, আধুনিক ভাবানুবাদ, শব্দে শব্দে কুরআন, তাদাব্বুর, তাফসীর";

              if (html.includes("<title>")) {
                html = html.replace(
                  /<title>[^<]*<\/title>/i,
                  `<title>${escapeHtml(pageTitle)}</title>`,
                );
              } else {
                html = html.replace("<head>", `<head><title>${escapeHtml(pageTitle)}</title>`);
              }

              html = html.replace(
                /<meta\s+property=["']og:(url|title|description|image|image:secure_url|image:type|image:width|image:height|image:alt|type)["'][^>]*>/gi,
                "",
              );
              html = html.replace(
                /<meta\s+name=["']twitter:(card|title|description|image)["'][^>]*>/gi,
                "",
              );
              html = html.replace(/<meta\s+name=["']description["'][^>]*>/gi, "");
              html = html.replace(/<meta\s+name=["']keywords["'][^>]*>/gi, "");

              const hasRootGraphSchema = html.includes("https://www.quraan.bd/#website");
              const websiteJsonLd = hasRootGraphSchema ? "" : JSON.stringify(buildRootGraphSchema());

              const metaTags = `
    <meta name="description" content="${escapeHtml(pageDesc)}" />
    <meta name="keywords" content="${escapeHtml(pageKeywords)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${homeUrl}" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(pageDesc)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:secure_url" content="${ogImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(pageDesc)}" />
    <meta name="twitter:image" content="${ogImage}" />${
                websiteJsonLd
                  ? `\n    <script type="application/ld+json">${websiteJsonLd}</script>`
                  : ""
              }`;

              html = html.replace("</head>", `${metaTags}\n  </head>`);
            }
          }

          // Edge HTML meta, schema & resilient SSR body injection for /articles/:slug routes
          // Ensures search crawlers, AI assistants (ChatGPT/Gemini/Perplexity), and social debuggers
          // receive exact OG tags, canonical URL, Article JSON-LD, and full article text even for fresh D1 posts.
          if (normalizedPath.startsWith("/articles/") && normalizedPath !== "/articles/topics") {
            const rawSlug = normalizedPath.slice("/articles/".length);
            if (rawSlug && !rawSlug.includes("/")) {
              let cleanSlug = rawSlug;
              try {
                cleanSlug = decodeURIComponent(rawSlug);
              } catch {}
              const effectiveSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[rawSlug] || cleanSlug;

              const artHeadEnd = html.indexOf("</head>");
              const artHeadSlice = artHeadEnd !== -1 ? html.slice(0, artHeadEnd + 7) : html;
              const artBodyPreview =
                artHeadEnd !== -1 ? html.slice(artHeadEnd + 7, artHeadEnd + 85000) : html.slice(0, 85000);
              const isNoindexArticle = /<meta\s+[^>]*name=["']robots["'][^>]*noindex/i.test(artHeadSlice);
              const hasRouteArticleSeo =
                !isNoindexArticle &&
                artHeadSlice.includes('content="article"') &&
                (artHeadSlice.includes('"@type":"Article"') || artHeadSlice.includes('"@type": "Article"'));
              const hasRenderedArticleH1 =
                artBodyPreview.includes('id="ssr-article-seo-content"') ||
                /<h1[^>]*font-serif/i.test(artBodyPreview);

              // When TanStack SSR already rendered full article head + schema + H1, skip redundant D1 query & multi-MB <head> regex passes
              if (!isNoindexArticle && (!hasRouteArticleSeo || !hasRenderedArticleH1)) {
                let d1Art: any = null;
                if ((env as any)?.DB) {
                  d1Art =
                    (await d1FindArticle(effectiveSlug)) ||
                    (cleanSlug !== effectiveSlug ? await d1FindArticle(cleanSlug) : null);
                }
                const staticArt =
                  d1Art
                    ? null
                    : (await getStaticMetaMap()).get(effectiveSlug) ||
                      (await getStaticMetaMap()).get(cleanSlug) ||
                      (await getStaticMetaMap()).get(rawSlug);
                const art: any =
                  d1Art && !d1Art.deleted_at && d1Art.published !== 0 && d1Art.published !== false
                    ? d1Art
                    : staticArt;
                if (art) {
                  const canonicalSlug = art.slug || effectiveSlug || cleanSlug;
                  const articleUrl = `https://www.quraan.bd/articles/${canonicalSlug}`;
                  canonicalUrl = articleUrl;
                  const postTitle = art.title_bn || art.title_en || "";
                  const pageTitle = postTitle
                    ? `${postTitle} | কুরআন অন্বেষা`
                    : "কুরআন অন্বেষা — আর্টিকেল | Quran Explorer";
                  const socialTitle = postTitle || pageTitle;
                  const pageDesc =
                    art.excerpt_bn ||
                    art.excerpt_en ||
                    "পবিত্র কুরআনের গভীর গবেষণা ও সমসাময়িক প্রবন্ধ।";
                  let rawOg =
                    art.cover_image_url || `https://www.quraan.bd/og/articles/${canonicalSlug}.png`;
                  if (rawOg.startsWith("//")) {
                    rawOg = `https:${rawOg}`;
                  } else if (rawOg.startsWith("/")) {
                    rawOg = `https://www.quraan.bd${rawOg}`;
                  } else if (!rawOg.startsWith("http://") && !rawOg.startsWith("https://")) {
                    rawOg = `https://www.quraan.bd/${rawOg}`;
                  }
                  const ogImage = rawOg
                    .replace(/^https?:\/\/(?:www\.)?quraan\.bd/, "https://www.quraan.bd")
                    .replace(/\?v=[^&]+/, "");

                  const canonicalAuthorId = resolveCanonicalAuthorId(art.author?.id || art.author_id);
                  const staticAuthor = canonicalAuthorId ? STATIC_AUTHORS[canonicalAuthorId] : undefined;
                  const authorName =
                    art.author?.name_bn ||
                    art.author?.name_en ||
                    staticAuthor?.name_bn ||
                    staticAuthor?.name_en ||
                    "আলম এম.";
                  const authorBio =
                    art.author?.bio_bn ||
                    art.author?.bio_en ||
                    staticAuthor?.bio_bn ||
                    staticAuthor?.bio_en ||
                    undefined;
                  const catName = art.category?.name_bn || art.category?.name_en || undefined;
                  const hasEn = Boolean(
                    (art.title_en && String(art.title_en).trim()) ||
                    (art.content_en && String(art.content_en).trim().length > 20),
                  );
                  const artTags = Array.isArray(art.tags) ? art.tags : [];

                  if (!hasRouteArticleSeo) {
                    const articleSchemaJson =
                      !artHeadSlice.includes('"@type":"Article"') && !artHeadSlice.includes('"@type": "Article"')
                        ? `<script type="application/ld+json">${JSON.stringify(
                            buildArticleSchema({
                              url: articleUrl,
                              headline: socialTitle,
                              alternativeHeadline: art.title_en || undefined,
                              description: pageDesc,
                              images: [ogImage],
                              datePublished: art.published_at || art.created_at || new Date().toISOString(),
                              dateModified:
                                art.updated_at || art.published_at || art.created_at || new Date().toISOString(),
                              authorName,
                              authorId: canonicalAuthorId || art.author?.id || art.author_id,
                              authorBio,
                              inLanguage: hasEn ? ["bn-BD", "en"] : ["bn-BD"],
                              keywords: [
                                "কুরআন অন্বেষা",
                                "Quran Explorer",
                                ...(catName ? [catName] : []),
                                ...artTags,
                              ],
                              articleSection: catName,
                              readingTimeMinutes: art.reading_time_minutes,
                            }),
                          )}</script><script type="application/ld+json">${JSON.stringify(
                            buildBreadcrumbSchema([
                              { name: "হোম", url: "https://www.quraan.bd" },
                              { name: "আর্টিকেল", url: "https://www.quraan.bd/articles" },
                              { name: postTitle || "আর্টিকেল", url: articleUrl },
                            ]),
                          )}</script>`
                        : "";

                    const metaTags = `
    <meta name="description" content="${escapeHtml(pageDesc)}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${articleUrl}" />
    <meta property="og:title" content="${escapeHtml(socialTitle)}" />
    <meta property="og:description" content="${escapeHtml(pageDesc)}" />
    <meta property="og:site_name" content="কুরআন অন্বেষা — Quran Explorer" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:url" content="${ogImage}" />
    <meta property="og:image:secure_url" content="${ogImage}" />
    <meta property="og:image:type" content="${ogImage.endsWith(".png") ? "image/png" : "image/jpeg"}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(socialTitle)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(socialTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(pageDesc)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:src" content="${ogImage}" />
    <meta name="thumbnail" content="${ogImage}" />
    <meta itemprop="image" content="${ogImage}" />
    <link rel="image_src" href="${ogImage}" />
    ${articleSchemaJson}`;

                    html = replaceInHead(html, (head) => {
                      let nextHead = head.includes("<title>")
                        ? head.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(pageTitle)}</title>`)
                        : head.replace("<head>", `<head><title>${escapeHtml(pageTitle)}</title>`);
                      nextHead = nextHead
                        .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>/gi, "")
                        .replace(/<meta\s+name=["'](twitter:[^"']+|description|thumbnail)["'][^>]*>/gi, "")
                        .replace(/<meta\s+itemprop=["']image["'][^>]*>/gi, "")
                        .replace(/<link\s+rel=["']image_src["'][^>]*>/gi, "");
                      return nextHead.replace("</head>", `${metaTags}\n  </head>`);
                    });
                  }

                  // Ensure raw-HTML crawlers & AI search bots receive structured article text if route SSR fell back
                  if (!hasRenderedArticleH1) {
                    const bnBodyText = cleanTextForSeo(art.content_bn);
                    const enBodyText = cleanTextForSeo(art.content_en);
                    const ssrArticleBlock = `<article id="ssr-article-seo-content" class="sr-only">
  <h1>${escapeHtml(postTitle || socialTitle)}${art.title_en ? ` | ${escapeHtml(art.title_en)}` : ""}</h1>
  <p><strong>লেখক (Author):</strong> <a href="https://www.quraan.bd/authors/${escapeHtml(canonicalAuthorId || "")}">${escapeHtml(authorName)}</a>${catName ? ` • <strong>বিভাগ:</strong> ${escapeHtml(catName)}` : ""}</p>
  <section class="article-key-takeaways"><h2>মূল সারসংক্ষেপ (Key Summary)</h2><p>${escapeHtml(pageDesc)}</p>${art.excerpt_en ? `<p lang="en">${escapeHtml(art.excerpt_en)}</p>` : ""}</section>
  ${bnBodyText ? `<div class="article-body-bn"><p>${escapeHtml(bnBodyText.slice(0, 18000))}</p></div>` : ""}
  ${enBodyText ? `<div class="article-body-en" lang="en"><p>${escapeHtml(enBodyText.slice(0, 18000))}</p></div>` : ""}
  <nav aria-label="সম্পর্কিত বিভাগ"><a href="https://www.quraan.bd/articles">সকল প্রবন্ধ</a> | <a href="https://www.quraan.bd/articles/topics">বিষয়ভিত্তিক প্রবন্ধমালা</a> | <a href="https://www.quraan.bd/lexicon">কুরআনিক শব্দকোষ</a></nav>
</article>`;
                    const bodyCloseIdx = html.lastIndexOf("</body>");
                    if (bodyCloseIdx !== -1) {
                      html = html.slice(0, bodyCloseIdx) + `${ssrArticleBlock}\n` + html.slice(bodyCloseIdx);
                    }
                  }
                }
              }
            }
          }

          // Edge HTML meta injection for /photocard
          if (normalizedPath === "/photocard") {
            const pageTitle =
              "কুরআন আয়াত ফটোকার্ড জেনারেটর — শব্দে শব্দে ও সম্পূর্ণ অনুবাদ | কুরআন অন্বেষা";
            const socialTitle = "কুরআন আয়াত ফটোকার্ড জেনারেটর — কুরআন অন্বেষা (Quran Explorer)";
            const pageDesc =
              "পবিত্র কুরআনের যেকোনো সুরার নির্দিষ্ট আয়াতের শব্দে শব্দে অর্থ ও বিজ্ঞানভিত্তিক অনুবাদের দৃষ্টিনন্দন ফটোকার্ড তৈরি করুন এবং হাই-রেজোলিউশন ইমেজ ডাউনলোড ও শেয়ার করুন।";
            const photocardUrl = "https://www.quraan.bd/photocard";
            const ogImage = "https://www.quraan.bd/og/photocard-preview.jpg?v=mockup-ui-20261025";

            if (html.includes("<title>")) {
              html = html.replace(
                /<title>[^<]*<\/title>/i,
                `<title>${escapeHtml(pageTitle)}<\/title>`,
              );
            } else {
              html = html.replace("<head>", `<head><title>${escapeHtml(pageTitle)}<\/title>`);
            }

            html = html.replace(
              /<meta\s+property=["']og:(url|title|description|image|image:secure_url|image:type|image:width|image:height|image:alt|type)["'][^>]*>/gi,
              "",
            );
            html = html.replace(
              /<meta\s+name=["']twitter:(card|title|description|image)["'][^>]*>/gi,
              "",
            );
            html = html.replace(/<meta\s+name=["']description["'][^>]*>/gi, "");

            const metaTags = `
    <meta name="description" content="${escapeHtml(pageDesc)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${photocardUrl}" />
    <meta property="og:title" content="${escapeHtml(socialTitle)}" />
    <meta property="og:description" content="${escapeHtml(pageDesc)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:secure_url" content="${ogImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(socialTitle)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(socialTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(pageDesc)}" />
    <meta name="twitter:image" content="${ogImage}" />`;

            html = html.replace("</head>", `${metaTags}\n  </head>`);
          }

          // Edge HTML meta & full SSR content injection for /surah/:id and /surah/:id?ayah=:ayah
          // Ensures Googlebot indexes every surah AND every individual ayah (all 6,236 verses) with
          // full Arabic text, transliteration, Bengali/English translations, word-by-word roots, and canonical links.
          if (normalizedPath.startsWith("/surah/")) {
            const surahSegments = normalizedPath.slice("/surah/".length).split("/").filter(Boolean);
            const parsedSurahSeg = parseSurahParam(surahSegments[0]);
            const sId = parsedSurahSeg?.surahId || Number(surahSegments[0]);
            const parsedAyahSeg =
              parsedSurahSeg && surahSegments[1]
                ? parseAyahParam(parsedSurahSeg.surahId, surahSegments[1])
                : null;
            if (parsedSurahSeg) {
              canonicalUrl = parsedAyahSeg
                ? getAyahCanonicalUrl(parsedSurahSeg.surahId, parsedAyahSeg.ayahNum)
                : getSurahCanonicalUrl(parsedSurahSeg.surahId);
            }
            const alreadySsrRendered =
              html.includes("ayah-card-container") &&
              html.includes("application/ld+json");
            const surahMeta = !alreadySsrRendered
              ? ALL_SURAHS_DATABASE.find((s) => s.id === sId)
              : undefined;
            if (surahMeta) {
              const surahData = await getSurahSeoData(sId, env);
              const rawAyah = Number(
                parsedAyahSeg?.ayahNum || cleanParams.get("ayah") || url.searchParams.get("ayah") || "0",
              );
              const isValidAyah = rawAyah >= 1 && rawAyah <= surahMeta.total_verses;
              const sIdBn = toBnDigits(sId);

              const extractAyahFields = (ayahObj: any) => {
                const words: any[] = Array.isArray(ayahObj?.words) ? ayahObj.words : [];
                const arabicText =
                  cleanTextForSeo(ayahObj?.text_uthmani) ||
                  words
                    .filter((w) => w?.grammar_bn !== "মার্কার")
                    .map((w) => w?.text_uthmani || "")
                    .filter(Boolean)
                    .join(" ");
                const translit = cleanTextForSeo(ayahObj?.transliteration);
                const metaBn = cleanTextForSeo(ayahObj?.meta_bn);
                const metaEn = cleanTextForSeo(ayahObj?.meta_en);
                const bnText = cleanTextForSeo(ayahObj?.conventional_bn || ayahObj?.translation_bn);
                const modernBn = cleanTextForSeo(ayahObj?.modern_translation_bn);
                const scientificBn = cleanTextForSeo(ayahObj?.scientific_translation_bn);
                const conventionalEn = cleanTextForSeo(
                  ayahObj?.conventional_en ||
                    ayahObj?.translation_en ||
                    ayahObj?.english_translations?.sahih_international,
                );
                const modernEn = cleanTextForSeo(ayahObj?.modern_translation_en);
                const scientificEn = cleanTextForSeo(ayahObj?.scientific_translation_en);
                const notes =
                  typeof ayahObj?.lexicon_modern_notes === "string"
                    ? cleanTextForSeo(ayahObj.lexicon_modern_notes)
                    : "";
                return {
                  arabicText,
                  translit,
                  metaBn,
                  metaEn,
                  bnText,
                  modernBn,
                  scientificBn,
                  conventionalEn,
                  modernEn,
                  scientificEn,
                  notes,
                  words,
                };
              };

              if (isValidAyah) {
                const ayahBn = toBnDigits(rawAyah);
                const ayahUrl = getAyahCanonicalUrl(sId, rawAyah);
                canonicalUrl = ayahUrl;

                const targetAyahObj = surahData?.ayahs?.find(
                  (a: any) => Number(a.ayah) === rawAyah,
                );
                const {
                  arabicText,
                  translit,
                  metaBn,
                  metaEn,
                  bnText,
                  modernBn,
                  scientificBn,
                  conventionalEn,
                  modernEn,
                  scientificEn,
                  notes,
                  words,
                } = extractAyahFields(targetAyahObj);

                const primaryBn = modernBn || scientificBn || bnText;
                const shortBn = metaBn
                  ? metaBn
                  : primaryBn
                    ? primaryBn.length > 65
                      ? primaryBn.slice(0, 65) + "..."
                      : primaryBn
                    : "বাংলা অনুবাদ, উচ্চারণ ও শব্দে শব্দে অর্থ";
                const pageTitle = metaBn
                  ? `সূরা ${surahMeta.name_bn} আয়াত ${ayahBn} (${sIdBn}:${ayahBn}) — ${metaBn} | কুরআন অন্বেষা ও বৈজ্ঞানিক অনুবাদ | Surah ${surahMeta.name_en} ${sId}:${rawAyah} — Qur'an Explorer & Scientific Translation`
                  : `সূরা ${surahMeta.name_bn} আয়াত ${ayahBn} (${sIdBn}:${ayahBn}) — কুরআন অন্বেষা ও বৈজ্ঞানিক অনুবাদ | Surah ${surahMeta.name_en} ${sId}:${rawAyah} — Qur'an Explorer & Scientific Translation`;
                const pageDesc = [
                  `সূরা ${surahMeta.name_bn} আয়াত ${ayahBn} (${sIdBn}:${ayahBn})`,
                  metaBn ? `বিষয়: ${metaBn}` : "",
                  arabicText,
                  translit ? `উচ্চারণ: ${translit}` : "",
                  modernBn ? `কুরআন অন্বেষা: ${modernBn}` : bnText ? `অনুবাদ: ${bnText}` : "",
                  scientificBn ? `বৈজ্ঞানিক অনুবাদ: ${scientificBn}` : "",
                  modernEn
                    ? `Qur'an Explorer: ${modernEn}`
                    : conventionalEn
                      ? `English: ${conventionalEn}`
                      : "",
                  scientificEn ? `Scientific Translation: ${scientificEn}` : "",
                ]
                  .filter(Boolean)
                  .join(" — ")
                  .slice(0, 320);

                const pageKeywords = [
                  `সূরা ${surahMeta.name_bn} আয়াত ${ayahBn}`,
                  `${sIdBn}:${ayahBn}`,
                  `${sId}:${rawAyah}`,
                  `সুরা ${sIdBn} আয়াত ${ayahBn}`,
                  `Surah ${surahMeta.name_en} ${sId}:${rawAyah}`,
                  "কুরআন অন্বেষা",
                  "Qur'an Explorer",
                  "Quran Explorer",
                  "বৈজ্ঞানিক অনুবাদ",
                  "Scientific Translation",
                  "কুরআনের বৈজ্ঞানিক অনুবাদ",
                  "Quran Scientific Translation",
                  `সূরা ${surahMeta.name_bn} বৈজ্ঞানিক অনুবাদ`,
                  `Surah ${surahMeta.name_en} Scientific Translation`,
                  metaBn || "",
                  metaEn || "",
                ]
                  .filter(Boolean)
                  .join(", ");

                if (html.includes("<title>")) {
                  html = html.replace(
                    /<title>[^<]*<\/title>/i,
                    `<title>${escapeHtml(pageTitle)}</title>`,
                  );
                } else {
                  html = html.replace("<head>", `<head><title>${escapeHtml(pageTitle)}</title>`);
                }

                html = html.replace(
                  /<meta\s+property=["']og:(url|title|description|image|image:secure_url|image:type|image:width|image:height|image:alt|type)["'][^>]*>/gi,
                  "",
                );
                html = html.replace(
                  /<meta\s+name=["']twitter:(card|title|description|image)["'][^>]*>/gi,
                  "",
                );
                html = html.replace(/<meta\s+name=["']description["'][^>]*>/gi, "");
                html = html.replace(/<meta\s+name=["']keywords["'][^>]*>/gi, "");

                const ayahJsonLd = JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Article",
                  mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": canonicalUrl,
                  },
                  headline: `সূরা ${surahMeta.name_bn} আয়াত ${ayahBn} (${sIdBn}:${ayahBn}) — কুরআন অন্বেষা ও বৈজ্ঞানিক অনুবাদ`,
                  alternativeHeadline: `Surah ${surahMeta.name_en} Verse ${sId}:${rawAyah} — Qur'an Explorer & Scientific Translation`,
                  description: pageDesc,
                  inLanguage: ["bn-BD", "ar", "en"],
                  keywords: [
                    "কুরআন অন্বেষা",
                    "Qur'an Explorer",
                    "Quran Explorer",
                    "বৈজ্ঞানিক অনুবাদ",
                    "Scientific Translation",
                    "কুরআনের বৈজ্ঞানিক অনুবাদ",
                    "Quran Scientific Translation",
                    `সূরা ${surahMeta.name_bn}`,
                    `Surah ${surahMeta.name_en}`,
                  ],
                  about: [
                    "কুরআন অন্বেষা",
                    "Qur'an Explorer",
                    "বৈজ্ঞানিক অনুবাদ",
                    "Scientific Translation",
                  ],
                  isPartOf: {
                    "@type": "Chapter",
                    name: `সূরা ${surahMeta.name_bn} (${surahMeta.name_arabic}) — Surah ${surahMeta.name_en}`,
                    url: `https://www.quraan.bd/surah/${sId}`,
                  },
                  articleBody: [
                    metaBn ? `বিষয়বস্তু (মেটা ডাটা): ${metaBn}` : "",
                    metaEn ? `Theme (Metadata): ${metaEn}` : "",
                    arabicText,
                    translit ? `উচ্চারণ: ${translit}` : "",
                    modernBn ? `কুরআন অন্বেষা (বাংলা ভাবানুবাদ): ${modernBn}` : "",
                    scientificBn
                      ? `বৈজ্ঞানিক অনুবাদ (মহাজাগতিক ও বিজ্ঞানভিত্তিক অনুবাদ): ${scientificBn}`
                      : "",
                    bnText ? `প্রচলিত বাংলা অনুবাদ: ${bnText}` : "",
                    modernEn ? `Qur'an Explorer (Modern Translation): ${modernEn}` : "",
                    scientificEn
                      ? `Scientific Translation (Quranic Scientific Meaning): ${scientificEn}`
                      : "",
                    conventionalEn ? `Conventional English Translation: ${conventionalEn}` : "",
                    notes ? `শব্দ ও রূট বিশ্লেষণ: ${notes}` : "",
                  ]
                    .filter(Boolean)
                    .join("\n\n"),
                });

                const ayahMetaTags = `
    <meta name="description" content="${escapeHtml(pageDesc)}" />
    <meta name="keywords" content="${escapeHtml(pageKeywords)}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${ayahUrl}" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(pageDesc)}" />
    <meta property="og:image" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <meta property="og:image:secure_url" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(pageDesc)}" />
    <meta name="twitter:image" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <script type="application/ld+json">${ayahJsonLd}</script>`;

                html = html.replace("</head>", `${ayahMetaTags}\n  </head>`);

                const wordsHtml = words
                  .filter((w) => w?.grammar_bn !== "মার্কার")
                  .map(
                    (w) =>
                      `<li><span lang="ar" dir="rtl">${escapeHtml(w.text_uthmani || "")}</span> (${escapeHtml(w.transliteration || "")}) — ${escapeHtml(w.translation_bn || "")} / ${escapeHtml(w.translation_en || "")}${w.root && w.root !== "—" ? ` [রূট: ${escapeHtml(w.root)}]` : ""}</li>`,
                  )
                  .join("");

                const allAyahLinksHtml = Array.from(
                  { length: surahMeta.total_verses },
                  (_, idx) => {
                    const num = idx + 1;
                    return `<a href="${getAyahCanonicalUrl(sId, num)}">সূরা ${escapeHtml(surahMeta.name_bn)} ${sIdBn}:${toBnDigits(num)}</a>`;
                  },
                ).join(" | ");

                const ssrAyahBlock = `<article id="ssr-ayah-seo-content" class="sr-only">
  <h1>সূরা ${escapeHtml(surahMeta.name_bn)} আয়াত ${ayahBn} (${sIdBn}:${ayahBn}) — কুরআন অন্বেষা ও বৈজ্ঞানিক অনুবাদ | Surah ${escapeHtml(surahMeta.name_en)} Verse ${sId}:${rawAyah} — Qur'an Explorer & Scientific Translation</h1>
  ${metaBn ? `<section class="seo-meta-bn"><h2>বিষয়ভিত্তিক মেটা ডাটা: ${escapeHtml(metaBn)}</h2></section>` : ""}
  ${metaEn ? `<section class="seo-meta-en"><h2>Ayah Theme / Metadata: ${escapeHtml(metaEn)}</h2></section>` : ""}
  <p lang="ar" dir="rtl">${escapeHtml(arabicText)}</p>
  ${translit ? `<p><strong>উচ্চারণ:</strong> ${escapeHtml(translit)}</p>` : ""}
  ${modernBn ? `<section class="translation-layer modern-bn"><h3>কুরআন অন্বেষা (বাংলা ভাবানুবাদ)</h3><p>${escapeHtml(modernBn)}</p></section>` : ""}
  ${scientificBn ? `<section class="translation-layer scientific-bn"><h3>বৈজ্ঞানিক অনুবাদ (মহাজাগতিক ও বিজ্ঞানভিত্তিক অনুবাদ)</h3><p>${escapeHtml(scientificBn)}</p></section>` : ""}
  ${bnText ? `<section class="translation-layer conventional-bn"><h3>প্রচলিত বাংলা অনুবাদ</h3><p>${escapeHtml(bnText)}</p></section>` : ""}
  ${modernEn ? `<section class="translation-layer modern-en"><h3 lang="en">Qur'an Explorer (Modern Translation)</h3><p lang="en">${escapeHtml(modernEn)}</p></section>` : ""}
  ${scientificEn ? `<section class="translation-layer scientific-en"><h3 lang="en">Scientific Translation (Quranic Scientific Meaning)</h3><p lang="en">${escapeHtml(scientificEn)}</p></section>` : ""}
  ${conventionalEn ? `<section class="translation-layer conventional-en"><h3 lang="en">Conventional English Translation</h3><p lang="en">${escapeHtml(conventionalEn)}</p></section>` : ""}
  ${notes ? `<section class="lexicon-notes"><h3>শব্দ ও রূট বিশ্লেষণ:</h3><p>${escapeHtml(notes)}</p></section>` : ""}
  ${wordsHtml ? `<h2>শব্দে শব্দে অর্থ (Word by Word Meaning ${sId}:${rawAyah})</h2><ul>${wordsHtml}</ul>` : ""}
  <nav aria-label="সূরা ${escapeHtml(surahMeta.name_bn)}-এর সকল আয়াত">${allAyahLinksHtml}</nav>
</article>`;

                html = html.replace("</body>", `${ssrAyahBlock}\n</body>`);
              } else if (surahData?.ayahs && Array.isArray(surahData.ayahs)) {
                canonicalUrl = getSurahCanonicalUrl(sId);
                const surahTitle = `সূরা ${surahMeta.name_bn} (${surahMeta.name_en}) — বাংলা উচ্চারণ, শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | কুরআন অন্বেষা`;
                const surahDesc = `পবিত্র কুরআনের সূরা ${surahMeta.name_bn}-এর (${toBnDigits(surahMeta.total_verses)} আয়াত) আরবি, বাংলা উচ্চারণ, শব্দে শব্দে অর্থ, শব্দমূল (Root Word) ও আধুনিক বিজ্ঞানভিত্তিক অনুবাদ পড়ুন।`;
                const surahKeywords = `সূরা ${surahMeta.name_bn}, Surah ${surahMeta.name_en}, সুরা ${sIdBn}, Surah ${sId}, কুরআন অন্বেষা, Qur'an Explorer, Quran Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, কুরআনের বৈজ্ঞানিক অনুবাদ, Quran Scientific Translation, সূরা ${surahMeta.name_bn} বৈজ্ঞানিক অনুবাদ, Surah ${surahMeta.name_en} Scientific Translation, শব্দে শব্দে কুরআন, তাদাব্বুর`;

                if (html.includes("<title>")) {
                  html = html.replace(
                    /<title>[^<]*<\/title>/i,
                    `<title>${escapeHtml(surahTitle)}</title>`,
                  );
                } else {
                  html = html.replace("<head>", `<head><title>${escapeHtml(surahTitle)}</title>`);
                }

                html = html.replace(
                  /<meta\s+property=["']og:(url|title|description|image|image:secure_url|image:type|image:width|image:height|image:alt|type)["'][^>]*>/gi,
                  "",
                );
                html = html.replace(
                  /<meta\s+name=["']twitter:(card|title|description|image)["'][^>]*>/gi,
                  "",
                );
                html = html.replace(/<meta\s+name=["']description["'][^>]*>/gi, "");
                html = html.replace(/<meta\s+name=["']keywords["'][^>]*>/gi, "");

                const surahJsonLd = JSON.stringify({
                  "@context": "https://schema.org",
                  "@graph": [
                    {
                      "@type": "BreadcrumbList",
                      itemListElement: [
                        {
                          "@type": "ListItem",
                          position: 1,
                          name: "হোম",
                          item: "https://www.quraan.bd",
                        },
                        {
                          "@type": "ListItem",
                          position: 2,
                          name: "কুরআন",
                          item: "https://www.quraan.bd/#surahs",
                        },
                        {
                          "@type": "ListItem",
                          position: 3,
                          name: `সূরা ${surahMeta.name_bn} (Surah ${surahMeta.name_en})`,
                          item: canonicalUrl,
                        },
                      ],
                    },
                    {
                      "@type": "Chapter",
                      "@id": `${canonicalUrl}#chapter`,
                      url: canonicalUrl,
                      name: `সূরা ${surahMeta.name_bn} (${surahMeta.name_arabic}) — Surah ${surahMeta.name_en}`,
                      headline: surahTitle,
                      description: surahDesc,
                      inLanguage: ["bn-BD", "ar", "en"],
                      keywords: [
                        "কুরআন অন্বেষা",
                        "Qur'an Explorer",
                        "Quran Explorer",
                        "বৈজ্ঞানিক অনুবাদ",
                        "Scientific Translation",
                        "কুরআনের বৈজ্ঞানিক অনুবাদ",
                        "Quran Scientific Translation",
                        `সূরা ${surahMeta.name_bn}`,
                        `Surah ${surahMeta.name_en}`,
                      ],
                      about: [
                        "কুরআন অন্বেষা",
                        "Qur'an Explorer",
                        "বৈজ্ঞানিক অনুবাদ",
                        "Scientific Translation",
                      ],
                      isPartOf: {
                        "@type": "Book",
                        "@id": "https://www.quraan.bd/#quran",
                        name: "পবিত্র আল-কুরআন — কুরআন অন্বেষা ও বৈজ্ঞানিক অনুবাদ (Qur'an Explorer & Scientific Translation)",
                        url: "https://www.quraan.bd/",
                      },
                    },
                  ],
                });

                const surahMetaTags = `
    <meta name="description" content="${escapeHtml(surahDesc)}" />
    <meta name="keywords" content="${escapeHtml(surahKeywords)}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(surahTitle)}" />
    <meta property="og:description" content="${escapeHtml(surahDesc)}" />
    <meta property="og:image" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <meta property="og:image:secure_url" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(surahTitle)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(surahTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(surahDesc)}" />
    <meta name="twitter:image" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <script type="application/ld+json">${surahJsonLd}</script>`;

                html = html.replace("</head>", `${surahMetaTags}\n  </head>`);

                const ayahsList = Array.isArray(surahData?.ayahs)
                  ? surahData.ayahs.filter(Boolean)
                  : [];
                const allAyahArticlesHtml = ayahsList
                  .map((a: any) => {
                    if (!a) return "";
                    const aNum = Number(a.ayah) || 1;
                    const aBn = toBnDigits(aNum);
                    const {
                      arabicText,
                      translit,
                      metaBn,
                      metaEn,
                      bnText,
                      modernBn,
                      scientificBn,
                      conventionalEn,
                      modernEn,
                      scientificEn,
                    } = extractAyahFields(a);
                    return `<article id="seo-ayah-${sId}-${aNum}">
  <h2><a href="${getAyahCanonicalUrl(sId, aNum)}">সূরা ${escapeHtml(surahMeta.name_bn)} আয়াত ${aBn} (${sIdBn}:${aBn})${metaBn ? ` — ${escapeHtml(metaBn)}` : ""} — Surah ${escapeHtml(surahMeta.name_en)} ${sId}:${aNum}</a></h2>
  ${metaBn ? `<p><strong>বিষয়বস্তু:</strong> ${escapeHtml(metaBn)}</p>` : ""}
  ${metaEn ? `<p lang="en"><strong>Theme:</strong> ${escapeHtml(metaEn)}</p>` : ""}
  <p lang="ar" dir="rtl">${escapeHtml(arabicText)}</p>
  ${translit ? `<p><strong>উচ্চারণ:</strong> ${escapeHtml(translit)}</p>` : ""}
  ${modernBn ? `<section class="translation-layer modern-bn"><h3>কুরআন অন্বেষা (বাংলা ভাবানুবাদ)</h3><p>${escapeHtml(modernBn)}</p></section>` : ""}
  ${scientificBn ? `<section class="translation-layer scientific-bn"><h3>বৈজ্ঞানিক অনুবাদ (মহাজাগতিক ও বিজ্ঞানভিত্তিক অনুবাদ)</h3><p>${escapeHtml(scientificBn)}</p></section>` : ""}
  ${bnText ? `<section class="translation-layer conventional-bn"><h3>প্রচলিত বাংলা অনুবাদ</h3><p>${escapeHtml(bnText)}</p></section>` : ""}
  ${modernEn ? `<section class="translation-layer modern-en"><h3 lang="en">Qur'an Explorer (Modern Translation)</h3><p lang="en">${escapeHtml(modernEn)}</p></section>` : ""}
  ${scientificEn ? `<section class="translation-layer scientific-en"><h3 lang="en">Scientific Translation (Quranic Scientific Meaning)</h3><p lang="en">${escapeHtml(scientificEn)}</p></section>` : ""}
  ${conventionalEn ? `<section class="translation-layer conventional-en"><h3 lang="en">Conventional English Translation</h3><p lang="en">${escapeHtml(conventionalEn)}</p></section>` : ""}
</article>`;
                  })
                  .filter(Boolean)
                  .join("\n");

                const ssrSurahBlock = `<section id="ssr-surah-seo-content" class="sr-only">
  <h1>সূরা ${escapeHtml(surahMeta.name_bn)} (${escapeHtml(surahMeta.name_arabic)}) — Surah ${escapeHtml(surahMeta.name_en)} (মোট আয়াত ${toBnDigits(surahMeta.total_verses)})</h1>
  ${allAyahArticlesHtml}
</section>`;

                html = html.replace("</body>", `${ssrSurahBlock}\n</body>`);
              }
            }
          }

          // Guarantee a single <link rel="canonical"> and <link rel="sitemap"> right at the top of <head> (immediately after </title>)
          // Operating strictly on <head> avoids scanning multi-MB article HTML bodies.
          const effectiveAssetsEnv = env || (globalThis as any).__env__ || (globalThis as any).env;
          const criticalHomeCss =
            normalizedPath === "/" ? await getCriticalHomeCss(effectiveAssetsEnv, url.origin) : "";

          const topSeoLinks = `<link rel="canonical" href="${canonicalUrl}" /><link rel="sitemap" type="application/xml" title="Sitemap" href="https://www.quraan.bd/sitemap.xml" /><link rel="alternate" type="text/plain" title="LLMs Context" href="https://www.quraan.bd/llms.txt" /><link rel="ai-catalog" type="application/ai-catalog+json" title="Agentic Resource Discovery Catalog" href="https://www.quraan.bd/.well-known/ai-catalog.json" /><link rel="ard" type="application/ai-catalog+json" title="Agentic Resource Discovery Manifest" href="https://www.quraan.bd/.well-known/ard.json" />`;
          html = replaceInHead(html, (head) => {
            let nextHead = head
              .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>/gi, "")
              .replace(/<link\s+[^>]*rel=["']sitemap["'][^>]*>/gi, "");

            if (normalizedPath === "/" && criticalHomeCss) {
              nextHead = nextHead.replace(
                /<style\b[^>]*\bid=["']critical-home-css["'][^>]*>[\s\S]*?<\/style>/i,
                `<style id="critical-home-css">${criticalHomeCss}</style>`,
              );
            }

            if (/<\/title>/i.test(nextHead)) {
              return nextHead.replace(/<\/title>/i, `</title>${topSeoLinks}`);
            }
            return nextHead.replace(/<head>/i, `<head>${topSeoLinks}`);
          });

          h.set("Link", `<${canonicalUrl}>; rel="canonical"`);
          h.append("Link", '<https://www.quraan.bd/.well-known/ai-catalog.json>; rel="ai-catalog"');
          h.append("Link", '<https://www.quraan.bd/.well-known/ard.json>; rel="ard"');
          if (normalizedPath === "/") {
            h.append("Link", "</fonts/Bornomala-Regular.woff2>; rel=preload; as=font; type=font/woff2; crossorigin");
            h.append("Link", "</fonts/Bornomala-Bold.woff2>; rel=preload; as=font; type=font/woff2; crossorigin");
          }
          if (html.indexOf("://quraan.bd") !== -1 || html.indexOf("http://www.quraan.bd") !== -1) {
            html = html
              .replace(/https?:\/\/quraan\.bd(?=[/"'<&\s]|$)/g, "https://www.quraan.bd")
              .replaceAll("http://www.quraan.bd", "https://www.quraan.bd");
          }

          const isAuthRoute = normalizedPath === "/auth" || normalizedPath.startsWith("/auth/");
          if (isAuthRoute) {
            h.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
            applySecurityHeaders(h, true, false, undefined, true);
          } else {
            const nonce =
              typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
                ? crypto.randomUUID().replace(/-/g, "")
                : Math.random().toString(36).substring(2) + Date.now().toString(36);
            html = injectScriptNonce(html, nonce);
            applySecurityHeaders(h, true, url.pathname.startsWith("/embed/"), nonce);
          }

          bodyBuffer = new TextEncoder().encode(html).buffer as ArrayBuffer;

          const uint8 = new Uint8Array(bodyBuffer);

          // Populate L1 Memory Cache only for compact payloads (protect Worker 128MB memory limit)
          if (uint8.byteLength <= MEMORY_CACHE_MAX_BYTES) {
            if (MEMORY_CACHE.size >= MEMORY_CACHE_MAX_ENTRIES) {
              const oldest = MEMORY_CACHE.keys().next().value;
              if (oldest) MEMORY_CACHE.delete(oldest);
            }
            MEMORY_CACHE.set(cachePathKey, {
              body: uint8,
              status: normalized.status,
              statusText: normalized.statusText,
              headers: Array.from(h.entries()),
              expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
            });
          }

          // Populate L2 Edge Cache (caches.default) for 30m (key includes __cf_v so deploys & edits purge instantly)
          if (cfCache) {
            try {
              const edgeHeaders = new Headers(h);
              edgeHeaders.set("Cache-Control", "public, max-age=1800, s-maxage=1800");
              edgeHeaders.delete("Cloudflare-CDN-Cache-Control");
              edgeHeaders.delete("CDN-Cache-Control");
              const cacheResponse = new Response(bodyBuffer, {
                status: normalized.status,
                statusText: normalized.statusText,
                headers: edgeHeaders,
              });
              dispatchWaitUntil(cfCache.put(cacheKey, cacheResponse));
            } catch {
              // ignore cache put error
            }
          }

          return new Response(bodyBuffer, {
            status: normalized.status,
            statusText: normalized.statusText,
            headers: h,
          });
        }

        // Cache public JSON data at Cloudflare Edge
        if (contentType.includes("application/json")) {
          h.set("Cache-Control", "public, max-age=60, s-maxage=3600, stale-while-revalidate=86400");
          h.set("Cloudflare-CDN-Cache-Control", "max-age=3600");
          h.set("CDN-Cache-Control", "max-age=3600");
          h.set("X-Edge-Cache", "MISS");

          const bodyBuffer = await normalized.arrayBuffer();
          const uint8 = new Uint8Array(bodyBuffer);

          // Populate L1 Memory Cache (bounded)
          if (uint8.byteLength <= MEMORY_CACHE_MAX_BYTES) {
            if (MEMORY_CACHE.size >= MEMORY_CACHE_MAX_ENTRIES) {
              const oldest = MEMORY_CACHE.keys().next().value;
              if (oldest) MEMORY_CACHE.delete(oldest);
            }
            MEMORY_CACHE.set(cachePathKey, {
              body: uint8,
              status: normalized.status,
              statusText: normalized.statusText,
              headers: Array.from(h.entries()),
              expiresAt: Date.now() + 60 * 1000,
            });
          }

          // Populate L2 Edge Cache (caches.default)
          if (cfCache) {
            try {
              const cacheResponse = new Response(bodyBuffer, {
                status: normalized.status,
                statusText: normalized.statusText,
                headers: h,
              });
              dispatchWaitUntil(cfCache.put(cacheKey, cacheResponse));
            } catch {
              // ignore cache put error
            }
          }

          return new Response(bodyBuffer, {
            status: normalized.status,
            statusText: normalized.statusText,
            headers: h,
          });
        }
      }

      const fallbackHeaders = new Headers(normalized.headers);
      const isEmbed = url.pathname.startsWith("/embed/");
      const isAuthOrAdmin =
        url.pathname === "/auth" ||
        url.pathname.startsWith("/auth/") ||
        url.pathname === "/admin" ||
        url.pathname.startsWith("/admin/");
      const ct = fallbackHeaders.get("content-type") || "";
      const isDoc =
        ct.includes("text/html") ||
        ct.includes("application/xhtml") ||
        ct.includes("text/plain") ||
        !ct;
      applySecurityHeaders(fallbackHeaders, isDoc, isEmbed, undefined, isAuthOrAdmin);
      return new Response(normalized.body, {
        status: normalized.status,
        statusText: normalized.statusText,
        headers: fallbackHeaders,
      });
    } catch (error) {
      console.error("[CRITICAL_RECOVERED_EDGE_EXCEPTION]:", error);
      let isApiRoute = false;
      try {
        const url = new URL(request.url);
        isApiRoute = url.pathname.startsWith("/api/");
        const accept = request.headers.get("accept") || "";
        const isHtml =
          !isApiRoute &&
          request.method === "GET" &&
          (accept.includes("text/html") || !accept.includes("application/json"));

        if (isHtml) {
          const isAuthOrAdmin =
            url.pathname === "/auth" ||
            url.pathname.startsWith("/auth/") ||
            url.pathname === "/admin" ||
            url.pathname.startsWith("/admin/");
          const h = new Headers({
            "content-type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=0, must-revalidate",
            "X-Edge-Fallback": "TOP-LEVEL-RECOVERED",
          });
          applySecurityHeaders(h, true, url.pathname.startsWith("/embed/"), undefined, isAuthOrAdmin);
          return new Response(renderResilientFallbackPage(url.pathname), {
            status: 200,
            headers: h,
          });
        }
      } catch {}

      const h = new Headers({ "content-type": "application/json", "Cache-Control": "no-store" });
      applySecurityHeaders(h, false, false);
      return new Response(
        JSON.stringify({ ok: false, error: "Service temporarily busy, please retry" }),
        {
          status: isApiRoute ? 500 : 200,
          headers: h,
        },
      );
    }
  },
};

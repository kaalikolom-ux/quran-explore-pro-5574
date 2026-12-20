// src/routes/api/public/notifications.ts
import { createFileRoute } from "@tanstack/react-router";
import { d1Query, getD1Database } from "@/lib/d1";
import { SURAH_META_MAP } from "@/lib/surahMeta";
import { toBnDigits, type SiteNotificationItem } from "@/lib/notifications";
import { getAyahPath } from "@/lib/quranSlugs";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

const CACHE_HEADERS: Record<string, string> = {
  ...CORS_HEADERS,
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=15, s-maxage=60, stale-while-revalidate=300",
  "Cloudflare-CDN-Cache-Control": "max-age=60, stale-while-revalidate=300",
  "CDN-Cache-Control": "max-age=60, stale-while-revalidate=300",
};

const NO_STORE_HEADERS: Record<string, string> = {
  ...CORS_HEADERS,
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "private, no-cache, no-store, must-revalidate",
};

function parseUtcTimestamp(raw?: string | null): { iso: string; ms: number } {
  if (!raw || typeof raw !== "string") return { iso: "", ms: 0 };
  const s = raw.trim();
  if (!s) return { iso: "", ms: 0 };
  // SQLite datetime('now') yields "YYYY-MM-DD HH:MM:SS" in UTC without Z
  const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/.test(s)
    ? s.replace(" ", "T") + (s.endsWith("Z") ? "" : "Z")
    : s;
  const ms = Date.parse(normalized);
  if (!Number.isFinite(ms) || ms <= 0) return { iso: "", ms: 0 };
  return { iso: new Date(ms).toISOString(), ms };
}

function cleanSnippet(raw?: string | null, maxLen = 125): string | null {
  if (!raw || typeof raw !== "string") return null;
  const stripped = raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!stripped || stripped === "—") return null;
  if (stripped.length <= maxLen) return stripped;
  return `${stripped.slice(0, maxLen - 1).trimEnd()}…`;
}

const LANG_CODE_LABELS: Record<string, { bn: string; en: string }> = {
  bn: { bn: "আধুনিক (বাং)", en: "Modern (BN)" },
  modern_bn: { bn: "আধুনিক (বাং)", en: "Modern (BN)" },
  modern_translation_bn: { bn: "আধুনিক (বাং)", en: "Modern (BN)" },
  en: { bn: "আধুনিক (En)", en: "Modern (EN)" },
  modern_en: { bn: "আধুনিক (En)", en: "Modern (EN)" },
  modern_translation_en: { bn: "আধুনিক (En)", en: "Modern (EN)" },
  scientific_bn: { bn: "বিজ্ঞানভিত্তিক (বাং)", en: "Scientific (BN)" },
  scientific_translation_bn: { bn: "বিজ্ঞানভিত্তিক (বাং)", en: "Scientific (BN)" },
  scientific_en: { bn: "বিজ্ঞানভিত্তিক (En)", en: "Scientific (EN)" },
  scientific_translation_en: { bn: "বিজ্ঞানভিত্তিক (En)", en: "Scientific (EN)" },
  bn_std: { bn: "আক্ষরিক (বাং)", en: "Literal (BN)" },
  conventional_bn: { bn: "আক্ষরিক (বাং)", en: "Literal (BN)" },
  en_std: { bn: "আক্ষরিক (En)", en: "Literal (EN)" },
  conventional_en: { bn: "আক্ষরিক (En)", en: "Literal (EN)" },
};

const WORD_MODE_LABELS: Record<string, { bn: string; en: string }> = {
  conventional: { bn: "শব্দার্থ (আক্ষরিক)", en: "Word Meaning (Literal)" },
  explorer: { bn: "শব্দার্থ (অন্বেষা)", en: "Word Meaning (Modern)" },
  modern: { bn: "শব্দার্থ (আধুনিক)", en: "Word Meaning (Modern)" },
  scientific: { bn: "শব্দার্থ (বিজ্ঞান)", en: "Word Meaning (Scientific)" },
};

interface TranslationAggregate {
  surah: number;
  ayah: number;
  langs: Set<string>;
  scopesBn: Set<string>;
  scopesEn: Set<string>;
  hasTranslationRows: boolean;
  firstVtMs: number;
  latestMs: number;
  latestIso: string;
  previewBn: string | null;
  previewEn: string | null;
}

function getOrCreateTranslationBucket(
  map: Map<string, TranslationAggregate>,
  surah: number,
  ayah: number
): TranslationAggregate {
  const key = `${surah}:${ayah}`;
  let existing = map.get(key);
  if (!existing) {
    existing = {
      surah,
      ayah,
      langs: new Set<string>(),
      scopesBn: new Set<string>(),
      scopesEn: new Set<string>(),
      hasTranslationRows: false,
      firstVtMs: 0,
      latestMs: 0,
      latestIso: "",
      previewBn: null,
      previewEn: null,
    };
    map.set(key, existing);
  }
  return existing;
}

async function buildNotificationsFromD1(): Promise<{
  posts: SiteNotificationItem[];
  translations: SiteNotificationItem[];
}> {
  const [articleRows, vtRows, metaRows, wordRows, lexiconRows] = await Promise.all([
    d1Query<any>(
      `SELECT
        a.id,
        a.slug,
        a.title_bn,
        a.title_en,
        a.excerpt_bn,
        a.excerpt_en,
        a.created_at,
        a.updated_at,
        a.published_at,
        COALESCE(c.name_bn, '') as category_name_bn,
        COALESCE(c.name_en, '') as category_name_en,
        COALESCE(au.name_bn, '') as author_name_bn,
        COALESCE(au.name_en, '') as author_name_en,
        unixepoch(replace(substr(COALESCE(a.updated_at, a.published_at, a.created_at), 1, 19), 'T', ' ')) as event_ts
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN authors au ON a.author_id = au.id
      WHERE a.published = 1 AND a.deleted_at IS NULL
        AND COALESCE(a.updated_at, a.published_at, a.created_at) IS NOT NULL
      ORDER BY replace(substr(COALESCE(a.updated_at, a.published_at, a.created_at), 1, 19), 'T', ' ') DESC
      LIMIT 40`
    ),
    d1Query<any>(
      `SELECT
        surah,
        ayah,
        GROUP_CONCAT(DISTINCT lang) as langs,
        MIN(created_at) as first_at,
        MAX(COALESCE(updated_at, created_at)) as last_at,
        MAX(CASE WHEN lang IN ('bn', 'modern_bn', 'modern_translation_bn') THEN text END) as modern_bn_text,
        MAX(CASE WHEN lang IN ('scientific_bn', 'scientific_translation_bn') THEN text END) as scientific_bn_text,
        MAX(CASE WHEN lang IN ('bn_std', 'conventional_bn') THEN text END) as std_bn_text,
        MAX(CASE WHEN lang IN ('en', 'modern_en', 'modern_translation_en') THEN text END) as modern_en_text,
        MAX(CASE WHEN lang IN ('scientific_en', 'scientific_translation_en') THEN text END) as scientific_en_text,
        MAX(CASE WHEN lang IN ('en_std', 'conventional_en') THEN text END) as std_en_text,
        unixepoch(replace(substr(MAX(COALESCE(updated_at, created_at)), 1, 19), 'T', ' ')) as event_ts
      FROM verse_translations
      GROUP BY surah, ayah
      ORDER BY event_ts DESC
      LIMIT 50`
    ),
    d1Query<any>(
      `SELECT
        surah,
        ayah,
        meta_bn,
        meta_en,
        updated_at,
        unixepoch(replace(substr(updated_at, 1, 19), 'T', ' ')) as event_ts
      FROM ayah_metadata
      WHERE updated_at IS NOT NULL
      ORDER BY replace(substr(updated_at, 1, 19), 'T', ' ') DESC
      LIMIT 30`
    ),
    d1Query<any>(
      `SELECT
        surah,
        ayah,
        GROUP_CONCAT(DISTINCT mode) as modes,
        MAX(updated_at) as last_at,
        unixepoch(replace(substr(MAX(updated_at), 1, 19), 'T', ' ')) as event_ts
      FROM word_translations
      WHERE updated_at IS NOT NULL
      GROUP BY surah, ayah
      ORDER BY event_ts DESC
      LIMIT 25`
    ),
    d1Query<any>(
      `SELECT
        surah,
        ayah,
        GROUP_CONCAT(DISTINCT mode) as modes,
        MAX(updated_at) as last_at,
        unixepoch(replace(substr(MAX(updated_at), 1, 19), 'T', ' ')) as event_ts
      FROM ayah_lexicon_rows
      WHERE updated_at IS NOT NULL
      GROUP BY surah, ayah
      ORDER BY event_ts DESC
      LIMIT 25`
    ).catch(() => []),
  ]);

  const posts: SiteNotificationItem[] = [];
  for (const row of articleRows || []) {
    if (!row?.slug || !row?.title_bn) continue;
    const { iso, ms } = parseUtcTimestamp(row.updated_at || row.published_at || row.created_at);
    if (!ms) continue;

    const createdMs = parseUtcTimestamp(row.created_at).ms;
    const publishedMs = parseUtcTimestamp(row.published_at).ms;
    const baselineMs = Math.max(createdMs, publishedMs);
    const isEdited = baselineMs > 0 && ms - baselineMs > 5 * 60 * 1000;

    const subtitleBn =
      [row.category_name_bn, row.author_name_bn].filter(Boolean).join(" • ") ||
      "কুরআন অন্বেষা প্রবন্ধ";
    const subtitleEn =
      [row.category_name_en, row.author_name_en].filter(Boolean).join(" • ") ||
      "Quran Explorer Article";

    posts.push({
      id: `post:${row.slug}`,
      kind: "post",
      action: isEdited ? "updated" : "added",
      title_bn: row.title_bn,
      title_en: row.title_en || row.title_bn,
      subtitle_bn: subtitleBn,
      subtitle_en: subtitleEn,
      preview_bn: cleanSnippet(row.excerpt_bn, 120),
      preview_en: cleanSnippet(row.excerpt_en, 120),
      href: `/articles/${row.slug}`,
      slug: row.slug,
      badge_bn: isEdited ? "পোস্ট এডিট" : "নতুন পোস্ট",
      badge_en: isEdited ? "Post Updated" : "New Post",
      timestamp: iso,
      timestamp_ms: ms,
    });
  }

  const transMap = new Map<string, TranslationAggregate>();

  for (const row of vtRows || []) {
    const surah = Number(row.surah);
    const ayah = Number(row.ayah);
    if (!surah || !ayah) continue;
    const lastParsed = parseUtcTimestamp(row.last_at);
    if (!lastParsed.ms) continue;
    const firstParsed = parseUtcTimestamp(row.first_at);

    const bucket = getOrCreateTranslationBucket(transMap, surah, ayah);
    bucket.hasTranslationRows = true;
    bucket.firstVtMs = firstParsed.ms || lastParsed.ms;
    if (lastParsed.ms >= bucket.latestMs) {
      bucket.latestMs = lastParsed.ms;
      bucket.latestIso = lastParsed.iso;
    }

    const langs = String(row.langs || "")
      .split(",")
      .map((l) => l.trim())
      .filter(Boolean);
    for (const code of langs) {
      bucket.langs.add(code);
      const label = LANG_CODE_LABELS[code];
      if (label) {
        bucket.scopesBn.add(label.bn);
        bucket.scopesEn.add(label.en);
      }
    }

    bucket.previewBn =
      cleanSnippet(row.modern_bn_text || row.scientific_bn_text || row.std_bn_text, 120) ||
      bucket.previewBn;
    bucket.previewEn =
      cleanSnippet(row.modern_en_text || row.scientific_en_text || row.std_en_text, 120) ||
      bucket.previewEn;
  }

  for (const m of metaRows || []) {
    const surah = Number(m.surah);
    const ayah = Number(m.ayah);
    if (!surah || !ayah) continue;
    const parsed = parseUtcTimestamp(m.updated_at);
    if (!parsed.ms) continue;
    const bucket = getOrCreateTranslationBucket(transMap, surah, ayah);
    if (parsed.ms >= bucket.latestMs) {
      bucket.latestMs = parsed.ms;
      bucket.latestIso = parsed.iso;
    }
    bucket.scopesBn.add("আয়াত মেটাডাটা");
    bucket.scopesEn.add("Ayah Metadata");
    if (!bucket.previewBn && m.meta_bn) bucket.previewBn = cleanSnippet(m.meta_bn, 120);
    if (!bucket.previewEn && m.meta_en) bucket.previewEn = cleanSnippet(m.meta_en, 120);
  }

  for (const w of wordRows || []) {
    const surah = Number(w.surah);
    const ayah = Number(w.ayah);
    if (!surah || !ayah) continue;
    const parsed = parseUtcTimestamp(w.last_at);
    if (!parsed.ms) continue;
    const bucket = getOrCreateTranslationBucket(transMap, surah, ayah);
    if (parsed.ms >= bucket.latestMs) {
      bucket.latestMs = parsed.ms;
      bucket.latestIso = parsed.iso;
    }
    const modes = String(w.modes || "")
      .split(",")
      .map((x) => x.trim().toLowerCase())
      .filter(Boolean);
    for (const mode of modes) {
      const label = WORD_MODE_LABELS[mode];
      bucket.scopesBn.add(label ? label.bn : "শব্দে শব্দে অর্থ");
      bucket.scopesEn.add(label ? label.en : "Word Meaning");
    }
  }

  for (const lx of lexiconRows || []) {
    const surah = Number(lx.surah);
    const ayah = Number(lx.ayah);
    if (!surah || !ayah) continue;
    const parsed = parseUtcTimestamp(lx.last_at);
    if (!parsed.ms) continue;
    const bucket = getOrCreateTranslationBucket(transMap, surah, ayah);
    if (parsed.ms >= bucket.latestMs) {
      bucket.latestMs = parsed.ms;
      bucket.latestIso = parsed.iso;
    }
    bucket.scopesBn.add("শব্দকোষ লেক্সিকন");
    bucket.scopesEn.add("Ayah Lexicon");
  }

  const translations: SiteNotificationItem[] = [];
  for (const b of transMap.values()) {
    if (!b.latestMs) continue;
    const meta = SURAH_META_MAP[b.surah];
    const surahNameBn = meta?.name_bn || `সুরা ${toBnDigits(b.surah)}`;
    const surahNameEn = meta?.name_en || meta?.name_bn || `Surah ${b.surah}`;

    const isEdited =
      (b.hasTranslationRows && b.firstVtMs > 0 && b.latestMs - b.firstVtMs > 5 * 60 * 1000) ||
      !b.hasTranslationRows;

    const scopesBnList = Array.from(b.scopesBn);
    const scopesEnList = Array.from(b.scopesEn);

    translations.push({
      id: `translation:${b.surah}:${b.ayah}`,
      kind: "translation",
      action: isEdited ? "updated" : "added",
      title_bn: `সুরা ${surahNameBn} (${toBnDigits(b.surah)}:${toBnDigits(b.ayah)})`,
      title_en: `Surah ${surahNameEn} (${b.surah}:${b.ayah})`,
      subtitle_bn:
        scopesBnList.length > 0
          ? scopesBnList.slice(0, 4).join(" • ")
          : "আয়াতের অনুবাদ সংস্করণ",
      subtitle_en:
        scopesEnList.length > 0
          ? scopesEnList.slice(0, 4).join(" • ")
          : "Ayah translation update",
      preview_bn: b.previewBn,
      preview_en: b.previewEn,
      href: getAyahPath(b.surah, b.ayah),
      surah: b.surah,
      ayah: b.ayah,
      langs: Array.from(b.langs),
      badge_bn: isEdited ? "অনুবাদ এডিট" : "নতুন অনুবাদ",
      badge_en: isEdited ? "Translation Edited" : "New Translation",
      timestamp: b.latestIso,
      timestamp_ms: b.latestMs,
    });
  }

  return { posts, translations };
}

async function buildFallbackNotifications(): Promise<{
  posts: SiteNotificationItem[];
  translations: SiteNotificationItem[];
}> {
  const posts: SiteNotificationItem[] = [];
  const translations: SiteNotificationItem[] = [];

  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const [artRes, vtRes] = await Promise.all([
      supabase
        .from("articles")
        .select("id, slug, title_bn, title_en, excerpt_bn, excerpt_en, created_at, updated_at, published_at")
        .eq("published", true)
        .is("deleted_at", null)
        .order("updated_at", { ascending: false })
        .limit(20),
      (supabase as any)
        .from("verse_translations")
        .select("surah, ayah, lang, text, updated_at")
        .order("updated_at", { ascending: false })
        .limit(40),
    ]);

    for (const row of artRes.data || []) {
      const parsed = parseUtcTimestamp(row.updated_at || row.published_at || row.created_at);
      if (!parsed.ms || !row.slug || !row.title_bn) continue;
      const baseMs = Math.max(parseUtcTimestamp(row.created_at).ms, parseUtcTimestamp(row.published_at).ms);
      const isEdited = baseMs > 0 && parsed.ms - baseMs > 5 * 60 * 1000;
      posts.push({
        id: `post:${row.slug}`,
        kind: "post",
        action: isEdited ? "updated" : "added",
        title_bn: row.title_bn,
        title_en: row.title_en || row.title_bn,
        subtitle_bn: "কুরআন অন্বেষা প্রবন্ধ",
        subtitle_en: "Quran Explorer Article",
        preview_bn: cleanSnippet(row.excerpt_bn, 120),
        preview_en: cleanSnippet(row.excerpt_en, 120),
        href: `/articles/${row.slug}`,
        slug: row.slug,
        badge_bn: isEdited ? "পোস্ট এডিট" : "নতুন পোস্ট",
        badge_en: isEdited ? "Post Updated" : "New Post",
        timestamp: parsed.iso,
        timestamp_ms: parsed.ms,
      });
    }

    const grouped = new Map<string, { surah: number; ayah: number; langs: string[]; ms: number; iso: string; preview: string | null }>();
    for (const vt of vtRes.data || []) {
      const surah = Number(vt.surah);
      const ayah = Number(vt.ayah);
      const parsed = parseUtcTimestamp(vt.updated_at);
      if (!surah || !ayah || !parsed.ms) continue;
      const key = `${surah}:${ayah}`;
      const prev = grouped.get(key);
      if (!prev) {
        grouped.set(key, {
          surah,
          ayah,
          langs: vt.lang ? [vt.lang] : [],
          ms: parsed.ms,
          iso: parsed.iso,
          preview: cleanSnippet(vt.text, 120),
        });
      } else {
        if (vt.lang && !prev.langs.includes(vt.lang)) prev.langs.push(vt.lang);
        if (parsed.ms > prev.ms) {
          prev.ms = parsed.ms;
          prev.iso = parsed.iso;
        }
      }
    }

    for (const g of grouped.values()) {
      const meta = SURAH_META_MAP[g.surah];
      const surahNameBn = meta?.name_bn || `সুরা ${toBnDigits(g.surah)}`;
      const surahNameEn = meta?.name_en || meta?.name_bn || `Surah ${g.surah}`;
      translations.push({
        id: `translation:${g.surah}:${g.ayah}`,
        kind: "translation",
        action: "updated",
        title_bn: `সুরা ${surahNameBn} (${toBnDigits(g.surah)}:${toBnDigits(g.ayah)})`,
        title_en: `Surah ${surahNameEn} (${g.surah}:${g.ayah})`,
        subtitle_bn: g.langs.map((l) => LANG_CODE_LABELS[l]?.bn || l).slice(0, 4).join(" • "),
        subtitle_en: g.langs.map((l) => LANG_CODE_LABELS[l]?.en || l).slice(0, 4).join(" • "),
        preview_bn: g.preview,
        href: getAyahPath(g.surah, g.ayah),
        surah: g.surah,
        ayah: g.ayah,
        langs: g.langs,
        badge_bn: "অনুবাদ আপডেট",
        badge_en: "Translation Updated",
        timestamp: g.iso,
        timestamp_ms: g.ms,
      });
    }
  } catch {}

  if (posts.length === 0) {
    try {
      const { STATIC_ARTICLES_META } = await import("@/lib/staticArticlesMeta");
      for (const sa of STATIC_ARTICLES_META.slice(0, 15)) {
        const parsed = parseUtcTimestamp((sa as any).updated_at || sa.published_at || sa.created_at);
        if (!parsed.ms || !sa.slug || !sa.title_bn) continue;
        posts.push({
          id: `post:${sa.slug}`,
          kind: "post",
          action: "added",
          title_bn: sa.title_bn,
          title_en: sa.title_en || sa.title_bn,
          subtitle_bn: sa.category?.name_bn || "কুরআন অন্বেষা প্রবন্ধ",
          subtitle_en: sa.category?.name_en || "Quran Explorer Article",
          preview_bn: cleanSnippet(sa.excerpt_bn, 120),
          preview_en: cleanSnippet(sa.excerpt_en, 120),
          href: `/articles/${sa.slug}`,
          slug: sa.slug,
          badge_bn: "নতুন পোস্ট",
          badge_en: "New Post",
          timestamp: parsed.iso,
          timestamp_ms: parsed.ms,
        });
      }
    } catch {}
  }

  return { posts, translations };
}

export const Route = createFileRoute("/api/public/notifications")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS_HEADERS }),

      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const fresh = url.searchParams.has("fresh") || url.searchParams.has("_t");
          const limit = Math.min(100, Math.max(10, parseInt(url.searchParams.get("limit") || "50", 10) || 50));

          const hasD1 = Boolean(getD1Database());
          const rawData = hasD1
            ? await buildNotificationsFromD1()
            : await buildFallbackNotifications();

          const merged = [...rawData.posts, ...rawData.translations].sort(
            (a, b) => b.timestamp_ms - a.timestamp_ms
          );
          const items = merged.slice(0, limit);
          const counts = {
            all: items.length,
            post: items.filter((i) => i.kind === "post").length,
            translation: items.filter((i) => i.kind === "translation").length,
          };
          const latest_ms = items[0]?.timestamp_ms ?? 0;

          const json = JSON.stringify({
            ok: true,
            items,
            counts,
            latest_ms,
            generated_at: new Date().toISOString(),
          });

          return new Response(json, {
            status: 200,
            headers: fresh ? NO_STORE_HEADERS : CACHE_HEADERS,
          });
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to load notifications", items: [] },
            { status: 500, headers: NO_STORE_HEADERS }
          );
        }
      },
    },
  },
});

import { d1Query } from "@/lib/d1";
import {
  buildDictionarySlug,
  findDictionaryEntryBySlug,
  getAyahPath,
} from "@/lib/quranSlugs";
import { SURAH_META_MAP } from "@/lib/surahMeta";

export interface LexiconDerivedWord {
  text_uthmani: string;
  lemma?: string;
  transliteration?: string;
  pronunciation_bn?: string;
  meaning_bn?: string;
  count?: number;
  sampleAyahs?: Array<{ surah: number; ayah: number }>;
}

export interface LexiconRootEntry {
  root: string;
  root_formatted?: string;
  first_letter?: string;
  total_occurrences: number;
  ayahs_count: number;
  primary_meanings_bn?: string;
  grammar_types?: string[];
  unique_words_count?: number;
  derived_words?: LexiconDerivedWord[];
  all_ayahs?: Array<[number, number]>;
  slug?: string;
}

export interface ScientificLexiconNote {
  id: string;
  root: string;
  arabic_word?: string | null;
  mode?: string | null;
  title_bn?: string | null;
  title_en?: string | null;
  meaning_bn?: string | null;
  meaning_en?: string | null;
  details_bn?: string | null;
  references_text?: string | null;
  surah?: number | null;
  ayah?: number | null;
}

export interface SurahRouteData {
  surah: number;
  ayahs: any[];
  consistency_4_82?: any;
  scientific_concluding_statement?: any;
}

// Only cache full parsed surahs in browser memory; on Cloudflare Worker (128MB RAM limit),
// ASSETS.fetch already reads from colocated edge storage in <1ms so letting V8 GC immediately prevents 503 OOM.
const MAX_SURAH_CACHE = 2;
const surahCache = new Map<number, { data: SurahRouteData; ts: number }>();
let lexiconCache: { entries: LexiconRootEntry[]; ts: number } | null = null;
const CACHE_TTL_MS = 3 * 60 * 1000;

export function trimSurahForSsrPayload(
  data: SurahRouteData | null,
  interactiveLimit = 12
): SurahRouteData | null {
  if (!data || !Array.isArray(data.ayahs)) return data;
  const effectiveLimit = data.ayahs.length <= 35 ? data.ayahs.length : interactiveLimit;
  if (data.ayahs.length <= effectiveLimit) return data;

  return {
    ...data,
    is_trimmed: true,
    ayahs: data.ayahs.map((a: any, idx: number) => {
      if (idx < effectiveLimit) return a;
      const arabicText = extractArabicVerseText(a);
      const seenRoots = new Set<string>();
      const ssrRoots: string[] = [];
      for (const w of a.words || []) {
        const r = String(w?.root || "").trim();
        if (r && !seenRoots.has(r)) {
          seenRoots.add(r);
          ssrRoots.push(r);
        }
      }
      return {
        surah: a.surah,
        ayah: a.ayah,
        text_uthmani: arabicText,
        transliteration: a.transliteration || "",
        translation_bn: a.translation_bn || a.conventional_bn || "",
        conventional_bn: a.conventional_bn || "",
        modern_translation_bn: a.modern_translation_bn || "",
        scientific_translation_bn: a.scientific_translation_bn || "",
        meta_bn: a.meta_bn || "",
        ssr_roots: ssrRoots,
      };
    }),
  } as SurahRouteData;
}

function getEffectiveEnv(): any {
  if (typeof globalThis === "undefined") return null;
  return (globalThis as any).__env__ || (globalThis as any).env || null;
}

export async function loadStaticAssetJson<T>(assetPath: string): Promise<T | null> {
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;

  // Browser environment
  if (typeof window !== "undefined") {
    try {
      const res = await fetch(normalized);
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    }
  }

  // Server / Cloudflare Worker environment: prefer env.ASSETS.fetch
  const env = getEffectiveEnv();
  if (env?.ASSETS && typeof env.ASSETS.fetch === "function") {
    try {
      const req = new Request(`https://www.quraan.bd${normalized}`);
      const res = await env.ASSETS.fetch(req);
      if (res.ok) {
        return (await res.json()) as T;
      }
    } catch {
      // Fallback below
    }
  }

  // Fallback HTTP fetch (e.g. if ASSETS binding unavailable during local Node SSR/scripts)
  try {
    const res = await fetch(`https://www.quraan.bd${normalized}`);
    if (res.ok) {
      return (await res.json()) as T;
    }
  } catch {
    // Ignore
  }

  return null;
}

async function fetchD1SurahOverrides(surahId: number, ayahNum?: number): Promise<Record<number, any>> {
  const byAyah: Record<number, any> = {};

  // Browser fallback uses /api/public/verse-translations
  if (typeof window !== "undefined") {
    try {
      const qs = ayahNum
        ? `/api/public/verse-translations?surah=${surahId}&ayah=${ayahNum}`
        : `/api/public/verse-translations?surah=${surahId}`;
      const res = await fetch(qs);
      if (res.ok) {
        const json = await res.json();
        return json?.byAyah || {};
      }
    } catch {
      // Fallback empty
    }
    return {};
  }

  // Server SSR queries Cloudflare D1 directly
  try {
    let transSql =
      "SELECT ayah, lang, text, note FROM verse_translations WHERE surah = ?";
    let metaSql =
      "SELECT ayah, meta_bn, meta_en FROM ayah_metadata WHERE surah = ?";
    let wordSql =
      "SELECT ayah, word_position, mode, meaning, notes FROM word_translations WHERE surah = ?";
    let lexiconSql =
      "SELECT ayah, word_position, root, mode, meaning_bn, meaning_en, grammar_note, scientific_note FROM ayah_lexicon_rows WHERE surah = ?";
    const params: any[] = [surahId];
    if (ayahNum && Number.isFinite(ayahNum)) {
      transSql += " AND ayah = ?";
      metaSql += " AND ayah = ?";
      wordSql += " AND ayah = ?";
      lexiconSql += " AND ayah = ?";
      params.push(ayahNum);
    }

    const [translations, metadata, wordTranslations, lexiconRows] = await Promise.all([
      d1Query<any>(transSql, params).catch(() => []),
      d1Query<any>(metaSql, params).catch(() => []),
      d1Query<any>(wordSql, params).catch(() => []),
      d1Query<any>(lexiconSql, params).catch(() => []),
    ]);

    for (const m of metadata || []) {
      const a = Number(m.ayah);
      if (!byAyah[a]) byAyah[a] = { ayah: a };
      if (m.meta_bn) byAyah[a].meta_bn = m.meta_bn;
      if (m.meta_en) byAyah[a].meta_en = m.meta_en;
    }

    for (const t of translations || []) {
      const a = Number(t.ayah);
      if (!byAyah[a]) byAyah[a] = { ayah: a };
      const cleanText = typeof t.text === "string" ? t.text.trim() : "";
      if (!cleanText || cleanText === "—") continue;
      if (t.lang === "bn" || t.lang === "modern_bn" || t.lang === "modern_translation_bn") {
        byAyah[a].modern_translation_bn = cleanText;
      } else if (t.lang === "en" || t.lang === "modern_en" || t.lang === "modern_translation_en") {
        byAyah[a].modern_translation_en = cleanText;
      } else if (t.lang === "scientific_bn" || t.lang === "scientific_translation_bn") {
        byAyah[a].scientific_translation_bn = cleanText;
      } else if (t.lang === "scientific_en" || t.lang === "scientific_translation_en") {
        byAyah[a].scientific_translation_en = cleanText;
      } else if (t.lang === "bn_std" || t.lang === "conventional_bn") {
        byAyah[a].conventional_bn = cleanText;
      } else if (t.lang === "en_std" || t.lang === "conventional_en") {
        byAyah[a].conventional_en = cleanText;
      }
      if (t.note) {
        byAyah[a].lexicon_modern_notes = t.note;
      }
    }

    for (const w of wordTranslations || []) {
      const a = Number(w.ayah);
      const wPos = Number(w.word_position);
      if (!byAyah[a]) byAyah[a] = { ayah: a };
      if (!byAyah[a].words) byAyah[a].words = {};
      if (!byAyah[a].words[wPos]) byAyah[a].words[wPos] = {};
      const m = String(w.mode || "scientific").toLowerCase();
      if (m === "scientific") byAyah[a].words[wPos].scientific_bn = w.meaning;
      else if (m === "explorer" || m === "modern") byAyah[a].words[wPos].modern_bn = w.meaning;
      else if (m === "conventional") byAyah[a].words[wPos].conventional_bn = w.meaning;
      if (w.notes) byAyah[a].words[wPos][`${m}_notes`] = w.notes;
    }

    for (const lx of lexiconRows || []) {
      const a = Number(lx.ayah);
      const wPos = Number(lx.word_position);
      if (!byAyah[a]) byAyah[a] = { ayah: a };
      if (!byAyah[a].words) byAyah[a].words = {};
      if (!byAyah[a].words[wPos]) byAyah[a].words[wPos] = {};
      const m = String(lx.mode || "conventional").toLowerCase();
      if (m === "scientific") {
        byAyah[a].words[wPos].scientific_bn = lx.meaning_bn;
        if (lx.meaning_en) byAyah[a].words[wPos].scientific_en = lx.meaning_en;
      } else if (m === "explorer" || m === "modern") {
        byAyah[a].words[wPos].modern_bn = lx.meaning_bn;
        if (lx.meaning_en) byAyah[a].words[wPos].modern_en = lx.meaning_en;
      } else if (m === "conventional") {
        byAyah[a].words[wPos].conventional_bn = lx.meaning_bn;
        if (lx.meaning_en) byAyah[a].words[wPos].conventional_en = lx.meaning_en;
      }
      if (lx.root) byAyah[a].words[wPos].root = lx.root;
      if (lx.grammar_note) byAyah[a].words[wPos].grammar_note = lx.grammar_note;
      if (lx.scientific_note) byAyah[a].words[wPos].scientific_note = lx.scientific_note;
    }
  } catch {
    // Graceful degradation to static JSON
  }

  return byAyah;
}

export function mergeCloudOverrideIntoAyah(ayahObj: any, ov: any): any {
  if (!ov || !ayahObj) return ayahObj;
  const merged = { ...ayahObj };
  if (ov.meta_bn) merged.meta_bn = ov.meta_bn;
  if (ov.meta_en) merged.meta_en = ov.meta_en;
  if (ov.modern_translation_bn) merged.modern_translation_bn = ov.modern_translation_bn;
  if (ov.modern_translation_en) merged.modern_translation_en = ov.modern_translation_en;
  if (ov.scientific_translation_bn) merged.scientific_translation_bn = ov.scientific_translation_bn;
  if (ov.scientific_translation_en) merged.scientific_translation_en = ov.scientific_translation_en;
  if (ov.conventional_bn) merged.conventional_bn = ov.conventional_bn;
  if (ov.conventional_en) merged.conventional_en = ov.conventional_en;
  if (ov.lexicon_modern_notes) merged.lexicon_modern_notes = ov.lexicon_modern_notes;

  if (ov.words && Array.isArray(merged.words)) {
    merged.words = merged.words.map((w: any, idx: number) => {
      const pos = w.position || idx + 1;
      const wOv = ov.words[pos] || ov.words[String(pos)];
      if (!wOv) return w;
      return {
        ...w,
        ...(wOv.scientific_bn ? { scientific_bn: wOv.scientific_bn } : {}),
        ...(wOv.scientific_en ? { scientific_en: wOv.scientific_en } : {}),
        ...(wOv.modern_bn ? { modern_bn: wOv.modern_bn } : {}),
        ...(wOv.modern_en ? { modern_en: wOv.modern_en } : {}),
        ...(wOv.conventional_bn ? { conventional_bn: wOv.conventional_bn } : {}),
        ...(wOv.conventional_en ? { conventional_en: wOv.conventional_en } : {}),
        ...(wOv.root ? { root: wOv.root } : {}),
        ...(wOv.grammar_note ? { grammar_note: wOv.grammar_note } : {}),
        ...(wOv.scientific_note ? { scientific_note: wOv.scientific_note } : {}),
      };
    });
  }
  return merged;
}

export function extractArabicVerseText(ayah: any): string {
  if (!ayah) return "";
  if (typeof ayah.text_uthmani === "string" && ayah.text_uthmani.trim()) {
    return ayah.text_uthmani.trim();
  }
  if (typeof ayah.arabic === "string" && ayah.arabic.trim()) {
    return ayah.arabic.trim();
  }
  if (Array.isArray(ayah.words)) {
    return ayah.words
      .map((w: any) => String(w?.text_uthmani || w?.arabic || "").trim())
      .filter(Boolean)
      .join(" ");
  }
  return "";
}

export async function loadRawSurahJson(surahId: number): Promise<SurahRouteData | null> {
  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) return null;

  const now = Date.now();
  const cached = surahCache.get(surahId);
  if (cached && now - cached.ts < CACHE_TTL_MS) {
    // Refresh LRU order
    surahCache.delete(surahId);
    surahCache.set(surahId, cached);
    return cached.data;
  }

  const raw = await loadStaticAssetJson<any>(`/data/quran/surahs/${surahId}.json`);
  if (!raw) return null;

  const normalized: SurahRouteData = Array.isArray(raw)
    ? { surah: surahId, ayahs: raw }
    : {
        surah: raw.surah || surahId,
        ayahs: Array.isArray(raw.ayahs) ? raw.ayahs : [],
        consistency_4_82: raw.consistency_4_82,
        scientific_concluding_statement: raw.scientific_concluding_statement,
      };

  // Cache only in browser; keep Worker V8 heap lean on SSR
  if (typeof window !== "undefined") {
    if (surahCache.size >= MAX_SURAH_CACHE) {
      const oldestKey = surahCache.keys().next().value;
      if (oldestKey !== undefined) surahCache.delete(oldestKey);
    }
    surahCache.set(surahId, { data: normalized, ts: now });
  }

  return normalized;
}

export async function loadSurahForRoute(surahId: number): Promise<SurahRouteData | null> {
  const [raw, cloudOverrides] = await Promise.all([
    loadRawSurahJson(surahId),
    fetchD1SurahOverrides(surahId),
  ]);
  if (!raw) return null;

  return {
    ...raw,
    ayahs: raw.ayahs.map((a: any) =>
      mergeCloudOverrideIntoAyah(a, cloudOverrides[a.ayah] || cloudOverrides[String(a.ayah)])
    ),
  };
}

export async function loadSingleAyahForRoute(surahId: number, ayahNum: number) {
  const [raw, cloudOverrides] = await Promise.all([
    loadRawSurahJson(surahId),
    fetchD1SurahOverrides(surahId, ayahNum),
  ]);
  if (!raw) return null;

  const targetRaw = raw.ayahs.find((a: any) => Number(a.ayah) === Number(ayahNum));
  if (!targetRaw) return null;

  const ayah = mergeCloudOverrideIntoAyah(
    targetRaw,
    cloudOverrides[ayahNum] || cloudOverrides[String(ayahNum) as any]
  );

  const meta = SURAH_META_MAP[surahId];
  const prevSurahMeta = surahId > 1 ? SURAH_META_MAP[surahId - 1] : undefined;
  const nextSurahMeta = surahId < 114 ? SURAH_META_MAP[surahId + 1] : undefined;

  const prevRef =
    ayahNum > 1
      ? { surahId, ayahNum: ayahNum - 1, name_bn: meta?.name_bn || "" }
      : prevSurahMeta
        ? {
            surahId: surahId - 1,
            ayahNum: prevSurahMeta.total,
            name_bn: prevSurahMeta.name_bn,
          }
        : null;

  const totalAyahs = meta?.total || raw.ayahs.length;
  const nextRef =
    ayahNum < totalAyahs
      ? { surahId, ayahNum: ayahNum + 1, name_bn: meta?.name_bn || "" }
      : nextSurahMeta
        ? {
            surahId: surahId + 1,
            ayahNum: 1,
            name_bn: nextSurahMeta.name_bn,
          }
        : null;

  return {
    surahId,
    ayahNum,
    meta,
    ayah,
    prevRef,
    nextRef,
    consistency_4_82: raw.consistency_4_82,
    scientific_concluding_statement: raw.scientific_concluding_statement,
  };
}

export async function loadLexiconForRoute(): Promise<LexiconRootEntry[]> {
  const now = Date.now();
  if (lexiconCache && now - lexiconCache.ts < CACHE_TTL_MS * 5) {
    return lexiconCache.entries;
  }

  const raw = await loadStaticAssetJson<LexiconRootEntry[]>("/data/quran/lexicon.json");
  if (!Array.isArray(raw)) return [];

  const entries = raw.map((e) => ({
    ...e,
    slug: buildDictionarySlug(e),
  }));

  lexiconCache = { entries, ts: now };
  return entries;
}

export async function loadDictionaryTermForRoute(slugOrRoot: string): Promise<{
  entry: LexiconRootEntry;
  canonicalSlug: string;
  isCanonical: boolean;
  scientificNotes: ScientificLexiconNote[];
  prevTerm: { root: string; slug: string; meaning_bn?: string } | null;
  nextTerm: { root: string; slug: string; meaning_bn?: string } | null;
  sampleVerses: Array<{
    surah: number;
    ayah: number;
    surahNameBn: string;
    surahNameEn: string;
    path: string;
    arabicText: string;
    translationBn: string;
    scientificBn: string;
  }>;
  totalEntriesCount: number;
} | null> {
  const entries = await loadLexiconForRoute();
  if (!entries.length) return null;

  const found = findDictionaryEntryBySlug(entries, slugOrRoot);
  if (!found) return null;

  const { entry, canonicalSlug, isCanonical } = found;
  const idx = entries.findIndex((e) => e.root === entry.root);
  const prev = idx > 0 ? entries[idx - 1] : null;
  const next = idx >= 0 && idx < entries.length - 1 ? entries[idx + 1] : null;

  // Fetch scientific notes from D1 (on server) or public API (on browser)
  let scientificNotes: ScientificLexiconNote[] = [];
  if (typeof window === "undefined") {
    scientificNotes = await d1Query<ScientificLexiconNote>(
      "SELECT id, root, arabic_word, mode, title_bn, title_en, meaning_bn, meaning_en, details_bn, references_text, surah, ayah FROM lexicon_entries WHERE root = ? ORDER BY mode ASC, surah ASC, ayah ASC",
      [entry.root]
    ).catch(() => []);
  } else {
    try {
      const res = await fetch(
        `/api/public/lexicon-entries?root=${encodeURIComponent(entry.root)}`
      );
      if (res.ok) {
        const json = await res.json();
        scientificNotes = Array.isArray(json?.entries) ? json.entries : [];
      }
    } catch {
      scientificNotes = [];
    }
  }

  // Enrich up to 8 sample ayah occurrences sequentially so Worker V8 heap stays tiny
  const refsRaw: Array<[number, number]> = Array.isArray(entry.all_ayahs)
    ? entry.all_ayahs.slice(0, 8)
    : [];

  const uniqueSurahIds = Array.from(new Set(refsRaw.map((r) => r[0]))).slice(0, 4);
  const sampleVerses: Array<{
    surah: number;
    ayah: number;
    surahNameBn: string;
    surahNameEn: string;
    path: string;
    arabicText: string;
    translationBn: string;
    scientificBn: string;
  }> = [];

  for (const sId of uniqueSurahIds) {
    const sData = await loadRawSurahJson(sId);
    const meta = SURAH_META_MAP[sId];
    for (const [refSurah, aNum] of refsRaw) {
      if (refSurah !== sId) continue;
      const v = sData?.ayahs?.find((x: any) => Number(x.ayah) === Number(aNum));
      sampleVerses.push({
        surah: sId,
        ayah: aNum,
        surahNameBn: meta?.name_bn || `সূরা ${sId}`,
        surahNameEn: meta?.name_en || `Surah ${sId}`,
        path: getAyahPath(sId, aNum),
        arabicText: extractArabicVerseText(v),
        translationBn: v?.translation_bn || v?.conventional_bn || "",
        scientificBn: v?.scientific_translation_bn || "",
      });
    }
  }

  return {
    entry,
    canonicalSlug,
    isCanonical,
    scientificNotes,
    prevTerm: prev
      ? {
          root: prev.root,
          slug: prev.slug || buildDictionarySlug(prev),
          meaning_bn: prev.primary_meanings_bn || "",
        }
      : null,
    nextTerm: next
      ? {
          root: next.root,
          slug: next.slug || buildDictionarySlug(next),
          meaning_bn: next.primary_meanings_bn || "",
        }
      : null,
    sampleVerses,
    totalEntriesCount: entries.length,
  };
}

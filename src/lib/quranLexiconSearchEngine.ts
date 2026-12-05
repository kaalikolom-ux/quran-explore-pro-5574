// src/lib/quranLexiconSearchEngine.ts
// Unified GreentechApps Al-Quran Style Root, Lemma & Exact Word Concordance Engine

import {
  cleanArabicForDisplay,
  cleanUthmaniForExactDiacritics,
  formatRootSpaced,
  hasArabicScript,
  normalizeArabicGreentech,
  normalizeArabicToken,
  normalizeRootLetters,
  tokenizeArabicQuery,
} from "@/lib/arabicTokenizer";

export type RawWordRef = [number, number, number] | [number, number, number, number];

export interface SearchLemmaItem {
  id: number;
  lemma: string;
  lemmaNorm: string;
  rootNorm: string;
  rootFormatted: string;
  grammar: string;
  transliteration: string;
  meaningBn: string;
  meaningEn: string;
  count: number;
  ayahsCount: number;
  wordIds: number[];
}

export interface SearchWordItem {
  id: number;
  word: string;
  wordNorm: string;
  lemmaId: number;
  rootNorm: string;
  rootFormatted: string;
  grammar: string;
  transliteration: string;
  meaningBn: string;
  meaningEn: string;
  variants: string[];
  refs: RawWordRef[];
  count: number;
  ayahsCount: number;
}

export interface QuranSearchDictionary {
  totalWords: number;
  totalAyahs: number;
  rootsCount: number;
  lemmasCount: number;
  wordsCount: number;
  lemmas: SearchLemmaItem[];
  words: SearchWordItem[];
  lemmaByNorm: Map<string, SearchLemmaItem>;
  wordByNorm: Map<string, SearchWordItem>;
  wordsByRoot: Map<string, SearchWordItem[]>;
  lemmasByRoot: Map<string, SearchLemmaItem[]>;
}

export interface ConcordanceDerivedForm {
  word: string;
  wordNorm: string;
  lemma: string;
  transliteration: string;
  meaningBn: string;
  meaningEn: string;
  grammar: string;
  count: number;
  variants: string[];
  refs: [number, number, number][];
}

export interface ConcordanceAyahRef {
  surah: number;
  ayah: number;
  positions: number[];
}

export interface ConcordanceResult {
  mode: "root" | "lemma" | "exact";
  titleArabic: string;
  titleSub?: string | undefined;
  grammar?: string | undefined;
  rootNorm?: string | undefined;
  rootFormatted?: string | undefined;
  lemmaClean?: string | undefined;
  meaningBn?: string | undefined;
  meaningEn?: string | undefined;
  totalOccurrences: number;
  ayahsCount: number;
  derivedLemmas?: SearchLemmaItem[] | undefined;
  derivedForms: ConcordanceDerivedForm[];
  ayahRefs: ConcordanceAyahRef[];
  matchDiacriticsUsed?: boolean | undefined;
}

const SEARCH_DICT_CACHE_NAME = "quran-search-dict-v1";
const SEARCH_DICT_URL = "/data/quran/search-dictionary.json";

let _memoryDict: QuranSearchDictionary | null = null;
let _pendingDictPromise: Promise<QuranSearchDictionary> | null = null;

function hydrateDictionary(raw: any): QuranSearchDictionary {
  const rawLemmas: any[] = Array.isArray(raw?.lemmas) ? raw.lemmas : [];
  const rawWords: any[] = Array.isArray(raw?.words) ? raw.words : [];

  const lemmas: SearchLemmaItem[] = new Array(rawLemmas.length);
  const lemmaByNorm = new Map<string, SearchLemmaItem>();
  const lemmasByRoot = new Map<string, SearchLemmaItem[]>();

  for (let i = 0; i < rawLemmas.length; i++) {
    const row = rawLemmas[i];
    const rootNorm = row[3] || "";
    const item: SearchLemmaItem = {
      id: row[0],
      lemma: cleanArabicForDisplay(row[1] || ""),
      lemmaNorm: row[2] || "",
      rootNorm,
      rootFormatted: rootNorm ? formatRootSpaced(rootNorm) : "",
      grammar: row[4] || "",
      transliteration: row[5] || "",
      meaningBn: row[6] || "",
      meaningEn: row[7] || "",
      count: Number(row[8] || 0),
      ayahsCount: Number(row[9] || 0),
      wordIds: Array.isArray(row[10]) ? row[10] : [],
    };
    lemmas[i] = item;
    if (item.lemmaNorm && !lemmaByNorm.has(item.lemmaNorm)) {
      lemmaByNorm.set(item.lemmaNorm, item);
    }
    if (rootNorm) {
      let arr = lemmasByRoot.get(rootNorm);
      if (!arr) {
        arr = [];
        lemmasByRoot.set(rootNorm, arr);
      }
      arr.push(item);
    }
  }

  const words: SearchWordItem[] = new Array(rawWords.length);
  const wordByNorm = new Map<string, SearchWordItem>();
  const wordsByRoot = new Map<string, SearchWordItem[]>();

  for (let i = 0; i < rawWords.length; i++) {
    const row = rawWords[i];
    const refs: RawWordRef[] = Array.isArray(row[10]) ? row[10] : [];
    const rootNorm = row[4] || "";
    const uniqueAyahs = new Set<number>();
    for (let r = 0; r < refs.length; r++) {
      const refTuple = refs[r];
      if (!refTuple) continue;
      uniqueAyahs.add((refTuple[0] << 10) | refTuple[1]);
    }

    const item: SearchWordItem = {
      id: row[0],
      word: cleanArabicForDisplay(row[1] || ""),
      wordNorm: row[2] || "",
      lemmaId: Number(row[3] ?? -1),
      rootNorm,
      rootFormatted: rootNorm ? formatRootSpaced(rootNorm) : "",
      grammar: row[5] || "",
      transliteration: row[6] || "",
      meaningBn: row[7] || "",
      meaningEn: row[8] || "",
      variants: Array.isArray(row[9]) ? row[9] : [row[1] || ""],
      refs,
      count: refs.length,
      ayahsCount: uniqueAyahs.size,
    };
    words[i] = item;
    if (item.wordNorm && !wordByNorm.has(item.wordNorm)) {
      wordByNorm.set(item.wordNorm, item);
    }
    if (rootNorm) {
      let arr = wordsByRoot.get(rootNorm);
      if (!arr) {
        arr = [];
        wordsByRoot.set(rootNorm, arr);
      }
      arr.push(item);
    }
  }

  return {
    totalWords: Number(raw?.totalWords || 0),
    totalAyahs: Number(raw?.totalAyahs || 6236),
    rootsCount: Number(raw?.rootsCount || wordsByRoot.size),
    lemmasCount: lemmas.length,
    wordsCount: words.length,
    lemmas,
    words,
    lemmaByNorm,
    wordByNorm,
    wordsByRoot,
    lemmasByRoot,
  };
}

/**
 * Fetches & caches the full-Quran Word/Lemma/Root concordance index (~1.35 MB gzipped once, 0ms cached).
 */
export async function fetchSearchDictionary(): Promise<QuranSearchDictionary> {
  if (_memoryDict) return _memoryDict;
  if (_pendingDictPromise) return _pendingDictPromise;

  _pendingDictPromise = (async () => {
    try {
      if (typeof window !== "undefined" && "caches" in window) {
        try {
          const cache = await caches.open(SEARCH_DICT_CACHE_NAME);
          const cached = await cache.match(SEARCH_DICT_URL);
          if (cached) {
            const raw = await cached.json();
            if (raw && Array.isArray(raw.words)) {
              _memoryDict = hydrateDictionary(raw);
              return _memoryDict;
            }
          }
        } catch {}
      }

      const res = await fetch(SEARCH_DICT_URL);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const raw = await res.json();

      if (typeof window !== "undefined" && "caches" in window && raw && Array.isArray(raw.words)) {
        try {
          const cache = await caches.open(SEARCH_DICT_CACHE_NAME);
          await cache.put(
            SEARCH_DICT_URL,
            new Response(JSON.stringify(raw), {
              headers: { "Content-Type": "application/json" },
            })
          );
        } catch {}
      }

      _memoryDict = hydrateDictionary(raw);
      return _memoryDict;
    } finally {
      _pendingDictPromise = null;
    }
  })();

  return _pendingDictPromise;
}

function aggregateRefsToAyahs(rawTuples: [number, number, number][]): ConcordanceAyahRef[] {
  const byKey = new Map<number, ConcordanceAyahRef>();
  for (let i = 0; i < rawTuples.length; i++) {
    const tup = rawTuples[i];
    if (!tup) continue;
    const [surah, ayah, pos] = tup;
    const key = (surah << 10) | ayah;
    let entry = byKey.get(key);
    if (!entry) {
      entry = { surah, ayah, positions: [pos] };
      byKey.set(key, entry);
    } else if (!entry.positions.includes(pos)) {
      entry.positions.push(pos);
    }
  }
  const list = Array.from(byKey.values());
  list.sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
  return list;
}

/**
 * Builds complete Root Concordance across all 77,429 Quranic words.
 */
export function buildRootConcordance(
  rootQuery: string,
  dict: QuranSearchDictionary,
  extraMeta?: { meaningBn?: string | undefined; meaningEn?: string | undefined }
): ConcordanceResult {
  const rootNorm = normalizeRootLetters(rootQuery);
  const matchedWords = dict.wordsByRoot.get(rootNorm) || [];
  const matchedLemmas = dict.lemmasByRoot.get(rootNorm) || [];

  const allTuples: [number, number, number][] = [];
  const derivedForms: ConcordanceDerivedForm[] = matchedWords.map((w) => {
    const refs: [number, number, number][] = w.refs.map((r) => [r[0], r[1], r[2]]);
    for (let i = 0; i < refs.length; i++) {
      const refItem = refs[i];
      if (refItem) allTuples.push(refItem);
    }
    const lemmaObj = w.lemmaId >= 0 ? dict.lemmas[w.lemmaId] : undefined;
    return {
      word: w.word,
      wordNorm: w.wordNorm,
      lemma: lemmaObj?.lemma || "",
      transliteration: w.transliteration,
      meaningBn: w.meaningBn,
      meaningEn: w.meaningEn,
      grammar: w.grammar,
      count: w.count,
      variants: w.variants,
      refs,
    };
  });

  derivedForms.sort((a, b) => b.count - a.count);
  const ayahRefs = aggregateRefsToAyahs(allTuples);

  return {
    mode: "root",
    titleArabic: formatRootSpaced(rootNorm) || rootQuery,
    rootNorm,
    rootFormatted: formatRootSpaced(rootNorm),
    meaningBn: extraMeta?.meaningBn || matchedLemmas[0]?.meaningBn || derivedForms[0]?.meaningBn || "",
    meaningEn: extraMeta?.meaningEn || matchedLemmas[0]?.meaningEn || derivedForms[0]?.meaningEn || "",
    totalOccurrences: allTuples.length,
    ayahsCount: ayahRefs.length,
    derivedLemmas: matchedLemmas,
    derivedForms,
    ayahRefs,
  };
}

/**
 * Builds complete Lemma (Base Dictionary Word / মূল শব্দ) Concordance.
 * Finds every grammatical inflection / suffix / prefix sharing the same Quranic lemma.
 */
export function buildLemmaConcordance(
  lemmaQuery: string,
  dict: QuranSearchDictionary,
  fallbackRootNorm?: string
): ConcordanceResult {
  const norm = normalizeArabicToken(lemmaQuery);
  const lemmaObj =
    dict.lemmaByNorm.get(norm) ||
    dict.lemmas.find((l) => l.lemmaNorm === norm) ||
    (dict.wordByNorm.get(norm)?.lemmaId !== undefined && dict.wordByNorm.get(norm)!.lemmaId >= 0
      ? dict.lemmas[dict.wordByNorm.get(norm)!.lemmaId]
      : undefined);

  if (!lemmaObj) {
    return {
      mode: "lemma",
      titleArabic: cleanArabicForDisplay(lemmaQuery),
      rootNorm: fallbackRootNorm || "",
      rootFormatted: fallbackRootNorm ? formatRootSpaced(fallbackRootNorm) : "",
      lemmaClean: cleanArabicForDisplay(lemmaQuery),
      totalOccurrences: 0,
      ayahsCount: 0,
      derivedForms: [],
      ayahRefs: [],
    };
  }

  const allTuples: [number, number, number][] = [];
  const derivedForms: ConcordanceDerivedForm[] = [];

  for (const wid of lemmaObj.wordIds) {
    const w = dict.words[wid];
    if (!w) continue;
    const refs: [number, number, number][] = w.refs.map((r) => [r[0], r[1], r[2]]);
    for (let i = 0; i < refs.length; i++) {
      const refItem = refs[i];
      if (refItem) allTuples.push(refItem);
    }
    derivedForms.push({
      word: w.word,
      wordNorm: w.wordNorm,
      lemma: lemmaObj.lemma,
      transliteration: w.transliteration,
      meaningBn: w.meaningBn,
      meaningEn: w.meaningEn,
      grammar: w.grammar,
      count: w.count,
      variants: w.variants,
      refs,
    });
  }

  derivedForms.sort((a, b) => b.count - a.count);
  const ayahRefs = aggregateRefsToAyahs(allTuples);

  return {
    mode: "lemma",
    titleArabic: lemmaObj.lemma,
    titleSub: lemmaObj.transliteration ? `[${lemmaObj.transliteration}]` : undefined,
    grammar: lemmaObj.grammar,
    rootNorm: lemmaObj.rootNorm,
    rootFormatted: lemmaObj.rootFormatted,
    lemmaClean: lemmaObj.lemma,
    meaningBn: lemmaObj.meaningBn,
    meaningEn: lemmaObj.meaningEn,
    totalOccurrences: allTuples.length,
    ayahsCount: ayahRefs.length,
    derivedForms,
    ayahRefs,
  };
}

/**
 * Builds Exact Arabic Word Concordance.
 * Supports:
 * - Greentech Diacritic-Insensitive Normalized Exact Token (`matchDiacritics: false`)
 * - Strict Tashkeel-Exact Match (`matchDiacritics: true`)
 * - Substring / Partial Arabic match fallback when user searches a stem fragment
 */
export function buildExactWordConcordance(
  wordQuery: string,
  dict: QuranSearchDictionary,
  options: {
    matchDiacritics?: boolean;
    allowSubstringFallback?: boolean;
  } = {}
): ConcordanceResult {
  const { matchDiacritics = false, allowSubstringFallback = true } = options;
  const cleanTargetExact = cleanUthmaniForExactDiacritics(wordQuery);
  const normTarget = normalizeArabicToken(wordQuery);

  if (!normTarget) {
    return {
      mode: "exact",
      titleArabic: wordQuery,
      totalOccurrences: 0,
      ayahsCount: 0,
      derivedForms: [],
      ayahRefs: [],
      matchDiacriticsUsed: matchDiacritics,
    };
  }

  const exactNormEntry = dict.wordByNorm.get(normTarget);
  const matchingItems: SearchWordItem[] = exactNormEntry
    ? [exactNormEntry]
    : allowSubstringFallback
    ? dict.words.filter((w) => w.wordNorm.includes(normTarget))
    : [];

  const allTuples: [number, number, number][] = [];
  const derivedForms: ConcordanceDerivedForm[] = [];

  for (const w of matchingItems) {
    let filteredRefs: [number, number, number][];

    if (matchDiacritics && w.variants.length > 0) {
      const targetVIdx = w.variants.findIndex(
        (v) => cleanUthmaniForExactDiacritics(v) === cleanTargetExact
      );
      if (targetVIdx === -1) {
        filteredRefs = [];
      } else if (w.variants.length === 1) {
        filteredRefs = w.refs.map((r) => [r[0], r[1], r[2]]);
      } else {
        filteredRefs = w.refs
          .filter((r) => (r.length >= 4 ? r[3] === targetVIdx : true))
          .map((r) => [r[0], r[1], r[2]]);
      }
    } else {
      filteredRefs = w.refs.map((r) => [r[0], r[1], r[2]]);
    }

    if (filteredRefs.length === 0) continue;
    for (let i = 0; i < filteredRefs.length; i++) {
      const refItem = filteredRefs[i];
      if (refItem) allTuples.push(refItem);
    }

    const lemmaObj = w.lemmaId >= 0 ? dict.lemmas[w.lemmaId] : undefined;
    derivedForms.push({
      word: matchDiacritics ? cleanTargetExact || w.word : w.word,
      wordNorm: w.wordNorm,
      lemma: lemmaObj?.lemma || "",
      transliteration: w.transliteration,
      meaningBn: w.meaningBn,
      meaningEn: w.meaningEn,
      grammar: w.grammar,
      count: filteredRefs.length,
      variants: w.variants,
      refs: filteredRefs,
    });
  }

  derivedForms.sort((a, b) => b.count - a.count);
  const ayahRefs = aggregateRefsToAyahs(allTuples);
  const headItem = matchingItems[0];
  const headLemma = headItem && headItem.lemmaId >= 0 ? dict.lemmas[headItem.lemmaId] : undefined;

  return {
    mode: "exact",
    titleArabic: matchDiacritics ? cleanArabicForDisplay(wordQuery) : headItem?.word || cleanArabicForDisplay(wordQuery),
    titleSub: headItem?.transliteration ? `[${headItem.transliteration}]` : undefined,
    grammar: headItem?.grammar,
    rootNorm: headItem?.rootNorm,
    rootFormatted: headItem?.rootFormatted,
    lemmaClean: headLemma?.lemma,
    meaningBn: headItem?.meaningBn,
    meaningEn: headItem?.meaningEn,
    totalOccurrences: allTuples.length,
    ayahsCount: ayahRefs.length,
    derivedForms,
    ayahRefs,
    matchDiacriticsUsed: matchDiacritics,
  };
}

/**
 * Greentech-compatible Root Filter for /lexicon's 1,642 root cards.
 * Supports diacritic-insensitive Arabic root/word matching, spaced/compact root matching,
 * transliteration, Bengali meanings, phonetics, and scientific notes.
 */
export function filterRootEntriesGreentech<
  T extends {
    root: string;
    root_formatted: string;
    first_letter: string;
    primary_meanings_bn: string;
    derived_words: Array<{
      text_uthmani: string;
      lemma?: string;
      transliteration: string;
      pronunciation_bn: string;
      meaning_bn: string;
    }>;
  }
>(
  entries: T[],
  query: string,
  scientificMap: Record<string, { summary?: string; details?: string }>,
  selectedLetter = "সব"
): T[] {
  let list = entries;

  if (selectedLetter !== "সব") {
    const normLetter = normalizeArabicToken(selectedLetter);
    list = list.filter((item) => normalizeArabicToken(item.first_letter) === normLetter);
  }

  const trimmed = (query || "").trim();
  if (!trimmed) return list;

  const qLower = trimmed.toLowerCase();
  const isArabic = hasArabicScript(trimmed);
  const normTokenQ = isArabic ? normalizeArabicToken(trimmed) : "";
  const normRootQ = isArabic ? normalizeRootLetters(trimmed) : "";

  const matched = list.filter((item) => {
    const sci = scientificMap[item.root];

    if (isArabic) {
      const itemRootNorm = normalizeRootLetters(item.root);
      if (itemRootNorm === normRootQ || itemRootNorm.includes(normRootQ)) return true;

      return item.derived_words.some((w) => {
        const wNorm = normalizeArabicToken(w.text_uthmani);
        const lNorm = normalizeArabicToken(w.lemma || "");
        return (
          wNorm === normTokenQ ||
          wNorm.includes(normTokenQ) ||
          lNorm === normTokenQ ||
          lNorm.includes(normTokenQ)
        );
      });
    }

    const matchMeaning = (item.primary_meanings_bn || "").toLowerCase().includes(qLower);
    const matchSci =
      sci &&
      ((sci.summary || "").toLowerCase().includes(qLower) ||
        (sci.details || "").toLowerCase().includes(qLower));
    const matchWords = item.derived_words.some(
      (w) =>
        (w.pronunciation_bn || "").toLowerCase().includes(qLower) ||
        (w.transliteration || "").toLowerCase().includes(qLower) ||
        (w.meaning_bn || "").toLowerCase().includes(qLower)
    );

    return matchMeaning || matchSci || matchWords;
  });

  if (isArabic && normRootQ) {
    matched.sort((a, b) => {
      const aExactRoot = normalizeRootLetters(a.root) === normRootQ ? 1 : 0;
      const bExactRoot = normalizeRootLetters(b.root) === normRootQ ? 1 : 0;
      if (aExactRoot !== bExactRoot) return bExactRoot - aExactRoot;
      const aWordExact = a.derived_words.some((w) => normalizeArabicToken(w.text_uthmani) === normTokenQ) ? 1 : 0;
      const bWordExact = b.derived_words.some((w) => normalizeArabicToken(w.text_uthmani) === normTokenQ) ? 1 : 0;
      return bWordExact - aWordExact;
    });
  }

  return matched;
}

/**
 * Searches across all 4,369 Lemmas (মূল শব্দ / ডিকশনারি রূপ) using Greentech Arabic tokenizer + meanings.
 */
export function searchLemmasInDictionary(
  query: string,
  dict: QuranSearchDictionary,
  selectedLetter = "সব"
): SearchLemmaItem[] {
  let list = dict.lemmas;

  if (selectedLetter !== "সব") {
    const normLetter = normalizeArabicToken(selectedLetter);
    list = list.filter((item) => {
      const target = item.rootNorm || item.lemmaNorm;
      return target.startsWith(normLetter);
    });
  }

  const trimmed = (query || "").trim();
  if (!trimmed) return list;

  const qLower = trimmed.toLowerCase();
  const isArabic = hasArabicScript(trimmed);
  const normTokenQ = isArabic ? normalizeArabicToken(trimmed) : "";

  const matches = list.filter((item) => {
    if (isArabic) {
      return (
        item.lemmaNorm === normTokenQ ||
        item.lemmaNorm.includes(normTokenQ) ||
        item.rootNorm === normTokenQ ||
        item.wordIds.some((wid) => {
          const w = dict.words[wid];
          return w && (w.wordNorm === normTokenQ || w.wordNorm.includes(normTokenQ));
        })
      );
    }

    return (
      item.meaningBn.toLowerCase().includes(qLower) ||
      item.meaningEn.toLowerCase().includes(qLower) ||
      item.transliteration.toLowerCase().includes(qLower) ||
      item.grammar.toLowerCase().includes(qLower)
    );
  });

  if (isArabic && normTokenQ) {
    matches.sort((a, b) => {
      const aExact = a.lemmaNorm === normTokenQ ? 2 : a.rootNorm === normTokenQ ? 1 : 0;
      const bExact = b.lemmaNorm === normTokenQ ? 2 : b.rootNorm === normTokenQ ? 1 : 0;
      if (aExact !== bExact) return bExact - aExact;
      return b.count - a.count;
    });
  }

  return matches;
}

/**
 * Searches across all 14,637 normalized Quranic surface words (মূল/হুবহু শব্দ).
 */
export function searchExactWordsInDictionary(
  query: string,
  dict: QuranSearchDictionary,
  options: { selectedLetter?: string; matchDiacritics?: boolean } = {}
): SearchWordItem[] {
  const { selectedLetter = "সব", matchDiacritics = false } = options;
  let list = dict.words;

  if (selectedLetter !== "সব") {
    const normLetter = normalizeArabicToken(selectedLetter);
    list = list.filter((item) => {
      const strippedDef = item.wordNorm.startsWith("ال") && item.wordNorm.length > 3
        ? item.wordNorm.slice(2)
        : item.wordNorm;
      return item.wordNorm.startsWith(normLetter) || strippedDef.startsWith(normLetter);
    });
  }

  const trimmed = (query || "").trim();
  if (!trimmed) return list;

  const qLower = trimmed.toLowerCase();
  const isArabic = hasArabicScript(trimmed);
  const normTokenQ = isArabic ? normalizeArabicToken(trimmed) : "";
  const exactCleanQ = isArabic ? cleanUthmaniForExactDiacritics(trimmed) : "";

  const matches = list.filter((item) => {
    if (isArabic) {
      if (matchDiacritics) {
        return item.variants.some((v) => {
          const cv = cleanUthmaniForExactDiacritics(v);
          return cv === exactCleanQ || cv.includes(exactCleanQ);
        });
      }
      return item.wordNorm === normTokenQ || item.wordNorm.includes(normTokenQ) || item.rootNorm === normTokenQ;
    }

    return (
      item.meaningBn.toLowerCase().includes(qLower) ||
      item.meaningEn.toLowerCase().includes(qLower) ||
      item.transliteration.toLowerCase().includes(qLower)
    );
  });

  if (isArabic && normTokenQ) {
    matches.sort((a, b) => {
      const aExact = a.wordNorm === normTokenQ ? 1 : 0;
      const bExact = b.wordNorm === normTokenQ ? 1 : 0;
      if (aExact !== bExact) return bExact - aExact;
      return b.count - a.count;
    });
  }

  return matches;
}

/**
 * Performs multi-word phrase or single-token search directly across hydrated Surahs only when needed,
 * OR instant single-word/multi-token intersection across the pre-built SearchDictionary!
 */
export function searchArabicPhraseRefs(
  query: string,
  dict: QuranSearchDictionary
): ConcordanceAyahRef[] {
  const tokens = tokenizeArabicQuery(query);
  if (tokens.length === 0) return [];

  if (tokens.length === 1) {
    const t = tokens[0] || "";
    if (!t) return [];
    const exact = dict.wordByNorm.get(t);
    const items = exact ? [exact] : dict.words.filter((w) => w.wordNorm.includes(t)).slice(0, 40);
    const allRefs: [number, number, number][] = [];
    for (const item of items) {
      for (const r of item.refs) allRefs.push([r[0], r[1], r[2]]);
    }
    return aggregateRefsToAyahs(allRefs);
  }

  // Multi-word Arabic query: intersect ayahs that contain consecutive tokens
  const candidateLists = tokens.map((tok) => {
    const exact = dict.wordByNorm.get(tok);
    const matches = exact ? [exact] : dict.words.filter((w) => w.wordNorm.includes(tok)).slice(0, 20);
    const ayahMap = new Map<number, number[]>();
    for (const m of matches) {
      for (const r of m.refs) {
        const key = (r[0] << 10) | r[1];
        const arr = ayahMap.get(key) || [];
        arr.push(r[2]);
        ayahMap.set(key, arr);
      }
    }
    return ayahMap;
  });

  const firstMap = candidateLists[0];
  if (!firstMap) return [];
  const matchedAyahs: ConcordanceAyahRef[] = [];

  for (const [key, firstPositions] of firstMap.entries()) {
    const matchedPosSet = new Set<number>();
    for (const startPos of firstPositions) {
      let chainOk = true;
      for (let idx = 1; idx < candidateLists.length; idx++) {
        const nextPositions = candidateLists[idx]?.get(key);
        if (!nextPositions || !nextPositions.includes(startPos + idx)) {
          chainOk = false;
          break;
        }
      }
      if (chainOk) {
        for (let idx = 0; idx < candidateLists.length; idx++) {
          matchedPosSet.add(startPos + idx);
        }
      }
    }
    if (matchedPosSet.size > 0) {
      matchedAyahs.push({
        surah: key >> 10,
        ayah: key & 1023,
        positions: Array.from(matchedPosSet).sort((a, b) => a - b),
      });
    }
  }

  return matchedAyahs.sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
}

// Lightweight Surah cache for concordance page hydration (avoids re-fetching same Surah across clicks)
const _surahJsonCache = new Map<number, any>();
const _surahPendingMap = new Map<number, Promise<any>>();

export async function fetchSurahJsonCached(surahId: number): Promise<any | null> {
  if (_surahJsonCache.has(surahId)) return _surahJsonCache.get(surahId);
  if (_surahPendingMap.has(surahId)) return _surahPendingMap.get(surahId)!;

  const p = (async () => {
    try {
      const res = await fetch(`/data/quran/surahs/${surahId}.json`);
      if (!res.ok) return null;
      const data = await res.json();
      _surahJsonCache.set(surahId, data);
      return data;
    } catch {
      return null;
    } finally {
      _surahPendingMap.delete(surahId);
    }
  })();

  _surahPendingMap.set(surahId, p);
  return p;
}

export interface HydratedConcordanceAyah {
  surah: number;
  ayah: number;
  positions: number[];
  words: any[];
  translationBn: string;
  translationEn: string;
}

/**
 * Hydrates ONLY the ayahs in the requested page slice (e.g. 20 ayahs max -> max 20 Surah JSONs, cached).
 */
export async function hydrateConcordancePage(
  refs: ConcordanceAyahRef[],
  page = 1,
  pageSize = 20
): Promise<HydratedConcordanceAyah[]> {
  const start = Math.max(0, (page - 1) * pageSize);
  const slice = refs.slice(start, start + pageSize);
  if (slice.length === 0) return [];

  const uniqueSurahs = Array.from(new Set(slice.map((r) => r.surah)));
  await Promise.all(uniqueSurahs.map((s) => fetchSurahJsonCached(s)));

  return slice.map((r) => {
    const surahData = _surahJsonCache.get(r.surah);
    const ayahObj = Array.isArray(surahData?.ayahs)
      ? surahData.ayahs.find((a: any) => Number(a.ayah) === r.ayah)
      : null;

    return {
      surah: r.surah,
      ayah: r.ayah,
      positions: r.positions,
      words: Array.isArray(ayahObj?.words) ? ayahObj.words : [],
      translationBn:
        (ayahObj?.conventional_bn || ayahObj?.translation_bn || "").trim(),
      translationEn:
        (ayahObj?.conventional_en || ayahObj?.translation_en || "").trim(),
    };
  });
}

/**
 * Helper for GlobalSearchDialog: finds top Root, Lemma & Word hits in normalized Arabic or transliteration.
 */
export function buildGreentechSummaryHits(
  query: string,
  dict: QuranSearchDictionary,
  limitPerGroup = 6
) {
  const trimmed = (query || "").trim();
  if (!trimmed) {
    return {
      lemmas: dict.lemmas.slice(0, limitPerGroup),
      words: dict.words.slice(0, limitPerGroup),
      roots: [] as SearchLemmaItem[],
    };
  }

  const isArabic = hasArabicScript(trimmed);
  const normToken = isArabic ? normalizeArabicToken(trimmed) : "";
  const normRoot = isArabic ? normalizeRootLetters(trimmed) : "";

  const matchedLemmas = searchLemmasInDictionary(trimmed, dict).slice(0, limitPerGroup);
  const matchedWords = searchExactWordsInDictionary(trimmed, dict).slice(0, limitPerGroup);

  const rootHits: SearchLemmaItem[] = [];
  const seenRoots = new Set<string>();
  if (isArabic && normRoot) {
    const rootLemmas = dict.lemmasByRoot.get(normRoot);
    if (rootLemmas && rootLemmas.length > 0 && rootLemmas[0]) {
      seenRoots.add(normRoot);
      rootHits.push(rootLemmas[0]);
    }
    if (normToken.length >= 2 && rootHits.length < limitPerGroup) {
      for (const [rNorm, rLemmas] of dict.lemmasByRoot.entries()) {
        if (seenRoots.has(rNorm)) continue;
        if (rNorm.includes(normRoot) && rLemmas[0]) {
          seenRoots.add(rNorm);
          rootHits.push(rLemmas[0]);
          if (rootHits.length >= limitPerGroup) break;
        }
      }
    }
  }

  return {
    lemmas: matchedLemmas,
    words: matchedWords,
    roots: rootHits,
  };
}

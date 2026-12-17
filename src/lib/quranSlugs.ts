import { SURAH_META_MAP, type SurahMeta } from "@/lib/surahMeta";
import { SITE_URL } from "@/lib/seoSchema";
import { DICTIONARY_ROOT_SLUG_MAP } from "@/lib/dictionarySlugMap";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const AR_INDIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export function toBnDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function toAsciiDigits(input: string): string {
  let out = String(input || "");
  for (let i = 0; i < 10; i++) {
    const bnD = BN_DIGITS[i];
    const arD = AR_INDIC_DIGITS[i];
    if (bnD) out = out.split(bnD).join(String(i));
    if (arD) out = out.split(arD).join(String(i));
  }
  return out;
}

export function getSurahSlug(surahId: number): string {
  const meta = SURAH_META_MAP[surahId];
  if (!meta) return `surah-${surahId}`;
  return meta.name_en
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getSurahSlugParam(surahId: number): string {
  return `${surahId}-${getSurahSlug(surahId)}`;
}

export function getSurahPath(surahId: number): string {
  if (!Number.isFinite(surahId) || surahId < 1 || surahId > 114) {
    return "/surah/1-al-fatihah";
  }
  return `/surah/${getSurahSlugParam(Math.floor(surahId))}`;
}

export function getSurahCanonicalUrl(surahId: number): string {
  return `${SITE_URL}${getSurahPath(surahId)}`;
}

export function getAyahPath(surahId: number, ayahNum: number): string {
  const sId = Math.max(1, Math.min(114, Math.floor(Number(surahId) || 1)));
  const maxAyah = SURAH_META_MAP[sId]?.total || 286;
  const aNum = Math.max(1, Math.min(maxAyah, Math.floor(Number(ayahNum) || 1)));
  return `/surah/${getSurahSlugParam(sId)}/${aNum}`;
}

export function getAyahCanonicalUrl(surahId: number, ayahNum: number): string {
  return `${SITE_URL}${getAyahPath(surahId, ayahNum)}`;
}

export function parseSurahParam(rawParam: string | number | undefined | null): {
  surahId: number;
  meta: SurahMeta;
  canonicalParam: string;
  isCanonical: boolean;
} | null {
  if (rawParam === undefined || rawParam === null) return null;
  const trimmed = decodeURIComponent(String(rawParam)).trim();
  if (!trimmed) return null;

  const ascii = toAsciiDigits(trimmed);
  const leadingMatch = ascii.match(/^(\d{1,3})(?:-(.+))?$/);
  let surahId = 0;

  if (leadingMatch) {
    surahId = Number(leadingMatch[1]);
  } else {
    const cleanTarget = ascii.toLowerCase().replace(/^surah-/, "").replace(/^-+|-+$/g, "");
    for (const [idStr] of Object.entries(SURAH_META_MAP)) {
      const id = Number(idStr);
      if (getSurahSlug(id) === cleanTarget) {
        surahId = id;
        break;
      }
    }
  }

  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    return null;
  }

  const meta = SURAH_META_MAP[surahId];
  if (!meta) return null;
  const canonicalParam = getSurahSlugParam(surahId);
  return {
    surahId,
    meta,
    canonicalParam,
    isCanonical: trimmed === canonicalParam,
  };
}

export function parseAyahParam(
  surahId: number,
  rawAyah: string | number | undefined | null
): {
  ayahNum: number;
  isCanonical: boolean;
} | null {
  if (rawAyah === undefined || rawAyah === null) return null;
  const trimmed = decodeURIComponent(String(rawAyah)).trim();
  if (!trimmed) return null;
  const ascii = toAsciiDigits(trimmed);
  if (!/^\d{1,3}$/.test(ascii)) return null;
  const ayahNum = Number(ascii);
  const maxTotal = SURAH_META_MAP[surahId]?.total || 286;
  if (!Number.isInteger(ayahNum) || ayahNum < 1 || ayahNum > maxTotal) {
    return null;
  }
  return {
    ayahNum,
    isCanonical: trimmed === String(ayahNum),
  };
}

/**
 * Bijective, prefix-free Arabic root -> ASCII slug code (`v` and `x` are strictly terminators).
 * Guarantees 0 collisions across all 1,642 roots in public/data/quran/lexicon.json.
 */
const AR_ROOT_CODE: Record<string, string> = {
  "ا": "a",
  "أ": "av",
  "إ": "iv",
  "آ": "uv",
  "ء": "ov",
  "ؤ": "pv",
  "ئ": "yv",
  "ى": "wv",
  "ب": "b",
  "ت": "t",
  "ة": "px",
  "ث": "tv",
  "ج": "j",
  "ح": "hx",
  "خ": "kx",
  "د": "d",
  "ذ": "dv",
  "ر": "r",
  "ز": "z",
  "س": "s",
  "ش": "sx",
  "ص": "sv",
  "ض": "dx",
  "ط": "tx",
  "ظ": "zx",
  "ع": "e",
  "غ": "g",
  "ف": "f",
  "ق": "q",
  "ك": "k",
  "ل": "l",
  "م": "m",
  "ن": "n",
  "ه": "h",
  "و": "w",
  "ي": "y",
};

const CODE_TO_AR: Record<string, string> = Object.fromEntries(
  Object.entries(AR_ROOT_CODE).map(([ar, code]) => [code, ar])
);

export function encodeArabicRootCode(root: string): string {
  return [...String(root || "").trim()]
    .filter((ch) => !/\s/.test(ch))
    .map((ch) => AR_ROOT_CODE[ch] || ch.codePointAt(0)?.toString(36) || "")
    .join("");
}

export function decodeRootCodeToArabic(code: string): string | null {
  const clean = String(code || "").toLowerCase().trim();
  if (!clean) return null;
  let i = 0;
  let res = "";
  while (i < clean.length) {
    if (i + 1 < clean.length && (clean[i + 1] === "x" || clean[i + 1] === "v")) {
      const pair = clean.slice(i, i + 2);
      const ar = CODE_TO_AR[pair];
      if (!ar) return null;
      res += ar;
      i += 2;
    } else {
      const single = clean.charAt(i);
      const ar = CODE_TO_AR[single];
      if (!ar) return null;
      res += ar;
      i += 1;
    }
  }
  return res || null;
}

function slugifyTranslitWord(text: string): string {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’`ʿʾʻ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
}

export interface DictionarySlugInput {
  root: string;
  derived_words?: Array<{ transliteration?: string }>;
}

export function buildDictionarySlug(entry: DictionarySlugInput | string): string {
  if (typeof entry === "string") {
    const cleanRoot = entry.replace(/\s+/g, "").trim();
    const mapped = DICTIONARY_ROOT_SLUG_MAP[cleanRoot];
    if (mapped) return mapped;
    return encodeArabicRootCode(cleanRoot);
  }
  const mappedObj = DICTIONARY_ROOT_SLUG_MAP[entry.root];
  if (mappedObj) return mappedObj;
  const rc = encodeArabicRootCode(entry.root);
  const trRaw = entry.derived_words?.[0]?.transliteration || "";
  const tr = slugifyTranslitWord(trRaw);
  return tr ? `${tr}-${rc}` : rc;
}

export function resolveCanonicalDictionarySlug(slugOrRoot: string): string | null {
  const decodedRaw = decodeURIComponent(String(slugOrRoot || "")).trim();
  if (!decodedRaw) return null;
  const arNorm = decodedRaw.replace(/\s+/g, "");
  if (DICTIONARY_ROOT_SLUG_MAP[arNorm]) {
    return DICTIONARY_ROOT_SLUG_MAP[arNorm];
  }
  const lower = decodedRaw.toLowerCase();
  const tail = lower.split("-").filter(Boolean).pop() || lower;
  const decodedTail = decodeRootCodeToArabic(tail) || decodeRootCodeToArabic(lower);
  if (decodedTail && DICTIONARY_ROOT_SLUG_MAP[decodedTail]) {
    return DICTIONARY_ROOT_SLUG_MAP[decodedTail];
  }
  return null;
}

export function getDictionaryPath(entryOrSlug: DictionarySlugInput | string): string {
  if (typeof entryOrSlug === "string") {
    const cleaned = entryOrSlug.trim();
    const resolved = resolveCanonicalDictionarySlug(cleaned);
    if (resolved) {
      return `/dictionary/${resolved}`;
    }
    if (/[\u0600-\u06FF]/.test(cleaned)) {
      return `/dictionary/${encodeArabicRootCode(cleaned)}`;
    }
    return `/dictionary/${encodeURIComponent(cleaned.toLowerCase())}`;
  }
  return `/dictionary/${buildDictionarySlug(entryOrSlug)}`;
}

export function getDictionaryCanonicalUrl(entryOrSlug: DictionarySlugInput | string): string {
  return `${SITE_URL}${getDictionaryPath(entryOrSlug)}`;
}

export function findDictionaryEntryBySlug<T extends DictionarySlugInput>(
  entries: T[],
  slugOrRoot: string
): { entry: T; canonicalSlug: string; isCanonical: boolean } | null {
  const decodedRaw = decodeURIComponent(String(slugOrRoot || "")).trim();
  if (!decodedRaw) return null;
  const lower = decodedRaw.toLowerCase();

  // 1. Exact slug match
  for (const entry of entries) {
    const canonicalSlug = buildDictionarySlug(entry);
    if (canonicalSlug === lower) {
      return {
        entry,
        canonicalSlug,
        isCanonical: decodedRaw === canonicalSlug,
      };
    }
  }

  // 2. Raw Arabic root match (e.g. /dictionary/وسع -> redirect to /dictionary/wasiun-wse)
  const arNorm = decodedRaw.replace(/\s+/g, "");
  for (const entry of entries) {
    if (entry.root === decodedRaw || entry.root === arNorm) {
      const canonicalSlug = buildDictionarySlug(entry);
      return {
        entry,
        canonicalSlug,
        isCanonical: false,
      };
    }
  }

  // 3. Tail rootCode match (e.g. /dictionary/wse or wrong translit prefix)
  const parts = lower.split("-").filter(Boolean);
  const tailCode = parts[parts.length - 1] || lower;
  const decodedFromTail = decodeRootCodeToArabic(tailCode) || decodeRootCodeToArabic(lower);
  if (decodedFromTail) {
    const matched = entries.find((e) => e.root === decodedFromTail);
    if (matched) {
      const canonicalSlug = buildDictionarySlug(matched);
      return {
        entry: matched,
        canonicalSlug,
        isCanonical: decodedRaw === canonicalSlug,
      };
    }
  }

  return null;
}

export interface PopularQuranLink {
  id: string;
  title_bn: string;
  title_en: string;
  badge: string;
  to: string;
  surahId: number;
  ayah?: number;
}

export const POPULAR_QURAN_LINKS: PopularQuranLink[] = [
  {
    id: "ayatul-kursi",
    title_bn: "আয়াতুল কুরসি (২:২৫৫)",
    title_en: "Ayatul Kursi (2:255)",
    badge: "2:255",
    to: getAyahPath(2, 255),
    surahId: 2,
    ayah: 255,
  },
  {
    id: "surah-ya-sin",
    title_bn: "সূরা ইয়াসিন (৩৬)",
    title_en: "Surah Ya-Sin (36)",
    badge: "36",
    to: getSurahPath(36),
    surahId: 36,
  },
  {
    id: "surah-al-mulk",
    title_bn: "সূরা আল-মুলক (৬৭)",
    title_en: "Surah Al-Mulk (67)",
    badge: "67",
    to: getSurahPath(67),
    surahId: 67,
  },
  {
    id: "surah-ar-rahman",
    title_bn: "সূরা আর-রাহমান (৫৫)",
    title_en: "Surah Ar-Rahman (55)",
    badge: "55",
    to: getSurahPath(55),
    surahId: 55,
  },
  {
    id: "surah-al-waqiah",
    title_bn: "সূরা আল-ওয়াকিয়াহ (৫৬)",
    title_en: "Surah Al-Waqi'ah (56)",
    badge: "56",
    to: getSurahPath(56),
    surahId: 56,
  },
  {
    id: "surah-al-kahf",
    title_bn: "সূরা আল-কাহফ (১৮)",
    title_en: "Surah Al-Kahf (18)",
    badge: "18",
    to: getSurahPath(18),
    surahId: 18,
  },
  {
    id: "baqarah-last-two",
    title_bn: "সূরা আল-বাকারা শেষ দুই আয়াত (২:২৮৫-২৮৬)",
    title_en: "Al-Baqarah Last 2 Ayahs (2:285-286)",
    badge: "2:285-286",
    to: getAyahPath(2, 285),
    surahId: 2,
    ayah: 285,
  },
  {
    id: "surah-al-ikhlas",
    title_bn: "সূরা আল-ইখলাস (১১২)",
    title_en: "Surah Al-Ikhlas (112)",
    badge: "112",
    to: getSurahPath(112),
    surahId: 112,
  },
];

export function buildSurahSeoMeta(surahId: number) {
  const meta = (SURAH_META_MAP[surahId] || SURAH_META_MAP[1])!;
  const canonicalUrl = getSurahCanonicalUrl(surahId);
  return {
    title: `সূরা ${meta.name_bn} (${meta.name_en}) — বাংলা উচ্চারণ, শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | কুরআন অন্বেষা`,
    description: `পবিত্র কুরআনের সূরা ${meta.name_bn}-এর (${toBnDigits(meta.total)} আয়াত) আরবি, বাংলা উচ্চারণ, শব্দে শব্দে অর্থ, শব্দমূল (Root Word) ও আধুনিক বিজ্ঞানভিত্তিক অনুবাদ পড়ুন।`,
    canonicalUrl,
    ogTitle: `সূরা ${meta.name_bn} (${meta.name_en}) — শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | কুরআন অন্বেষা`,
  };
}

export function buildAyahSeoMeta(surahId: number, ayahNum: number) {
  const meta = (SURAH_META_MAP[surahId] || SURAH_META_MAP[1])!;
  const canonicalUrl = getAyahCanonicalUrl(surahId, ayahNum);
  const ayahBn = toBnDigits(ayahNum);
  return {
    title: `সূরা ${meta.name_bn} আয়াত ${ayahBn} (${surahId}:${ayahNum}) — শব্দে শব্দে অর্থ, শব্দমূল ও বৈজ্ঞানিক অনুবাদ | কুরআন অন্বেষা`,
    description: `সূরা ${meta.name_bn} (${meta.name_en})-এর ${ayahBn} নং আয়াতের আরবি পাঠ, বাংলা উচ্চারণ, শব্দে শব্দে অর্থ, আরবি শব্দমূল (Root Word) ও আধুনিক বিজ্ঞানভিত্তিক অনুবাদ পড়ুন।`,
    canonicalUrl,
    ogTitle: `সূরা ${meta.name_bn} (${surahId}:${ayahNum}) — শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | কুরআন অন্বেষা`,
  };
}

// src/lib/arabicTokenizer.ts
// Arabic Text Normalizer & Tokenizer inspired by GreentechApps/sqlite3-arabic-tokenizer
// Supports both diacritic-stripped normalized matching and strict diacritic-sensitive exact matching.

/**
 * Removes Arabic diacritics (tashkeel), Quranic annotation marks, tatweel (kashida),
 * invisible bidi/zero-width chars, and stray Buckwalter caret/newline artifacts,
 * while keeping the base Arabic consonant & vowel letters intact.
 */
export function stripArabicDiacritics(input: string | null | undefined): string {
  if (!input) return "";
  return String(input)
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, "")
    .replace(/[\r\n\t^]/g, "")
    // Remove tatweel / kashida (0x0640)
    .replace(/\u0640/g, "")
    // Remove Arabic extended signs (0610-061A), harakat/tashkeel (064B-065F), superscript alef (0670), Quranic stop/annotation marks (06D6-06ED)
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    // Remove Arabic punctuation marks (comma 060C, semicolon 061B, question 061F, etc.)
    .replace(/[\u060C\u061B\u061F\u066A-\u066D\u06D4]/g, "")
    .replace(/[?!#*~`"><)(+=$\/\\|,:\[\]{}_.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * GreentechApps sqlite3-arabic-tokenizer compatible normalizer:
 * 1. Strips all tashkeel, tatweel, and Quranic stop marks.
 * 2. Unifies Alef forms (أ إ آ ٱ ٲ ٳ) -> ا
 * 3. Unifies Alif Maqsura (ى) & Ya-Hamza (ئ) -> ي
 * 4. Unifies Ta Marbuta (ة) -> ه
 * 5. Unifies Waw-Hamza (ؤ) -> و
 */
export function normalizeArabicGreentech(input: string | null | undefined): string {
  if (!input) return "";
  return stripArabicDiacritics(input)
    .replace(/[ٱأإآٲٳ]/g, "ا")
    .replace(/[ىئ]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Single Arabic token normalizer (strips spaces too) for fast exact word / lemma matching.
 */
export function normalizeArabicToken(input: string | null | undefined): string {
  return normalizeArabicGreentech(input).replace(/\s+/g, "");
}

/**
 * Normalizes an Arabic root string so both spaced ("ك ت ب") and compact ("كتب") match identically.
 */
export function normalizeRootLetters(input: string | null | undefined): string {
  if (!input) return "";
  const cleaned = String(input).trim();
  if (!cleaned || cleaned === "—") return "";
  return normalizeArabicToken(cleaned);
}

/**
 * Formats a compact Arabic root ("كتب") as spaced canonical letters ("ك ت ب").
 */
export function formatRootSpaced(root: string | null | undefined): string {
  const norm = normalizeRootLetters(root);
  if (!norm) return "";
  return Array.from(norm).join(" ");
}

/**
 * Preserves Tashkeel for display/exact-diacritics matching while fixing source encoding glitches
 * such as trailing `\r`, newlines, and Buckwalter caret `^` markers inside lemmas (e.g. `سَمَا^ء` -> `سَمَاء`, `ا^خِر` -> `آخِر`).
 */
export function cleanArabicForDisplay(input: string | null | undefined): string {
  if (!input) return "";
  return String(input)
    .replace(/[\r\n\t]/g, "")
    .replace(/^ا\^/g, "آ")
    .replace(/\^/g, "")
    .trim();
}

/**
 * Tokenizes a query into normalized Arabic tokens.
 */
export function tokenizeArabicQuery(query: string | null | undefined): string[] {
  const norm = normalizeArabicGreentech(query);
  if (!norm) return [];
  return norm.split(" ").filter(Boolean);
}

/**
 * Detects whether a string contains Arabic characters.
 */
export function hasArabicScript(input: string | null | undefined): boolean {
  if (!input) return false;
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(input);
}

/**
 * Detects if a Surah JSON word token is merely a verse-end Arabic numeral marker (١, ٢, ١٢...).
 */
export function isVerseEndMarkerToken(word: { text_uthmani?: string; grammar_bn?: string } | null | undefined): boolean {
  if (!word) return true;
  if (word.grammar_bn === "মার্কার") return true;
  const raw = (word.text_uthmani || "").trim();
  if (!raw) return true;
  return /^[٠-٩0-9\u0660-\u0669\u06F0-\u06F9]+$/.test(raw);
}

/**
 * Extracts ONLY authentic annotated root letters from a Quran word object.
 * Never fabricates roots for pronouns/prepositions/particles — particles use Lemma & Exact Word lookup instead.
 */
export function extractAuthenticRoot(wordObj: { root?: string | null } | null | undefined): string {
  if (!wordObj || !wordObj.root) return "";
  const norm = normalizeRootLetters(wordObj.root);
  return norm;
}

/**
 * Strict Tashkeel-aware comparison helper (cleans stray Quran stop marks/carets & `\r` while keeping harakat).
 */
export function cleanUthmaniForExactDiacritics(input: string | null | undefined): string {
  if (!input) return "";
  return String(input)
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF\r\n\t^]/g, "")
    // Strip end-of-ayah waqf/pause marks (06D6-06DC, 06DF-06E8, 06EA-06ED) while preserving vowel harakat & shadda & sukun
    .replace(/[\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g, "")
    .trim();
}

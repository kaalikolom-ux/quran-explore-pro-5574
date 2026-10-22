// src/lib/wordMeaningHelper.ts
// Intelligent multi-mode word-by-word translation & dynamic lexicon engine

export type WordByWordMode = "conventional" | "modern" | "scientific";

export interface ResolvedWordMeaning {
  text: string;
  isCustom: boolean;
  mode: WordByWordMode;
  source: "word_direct" | "extracted_ayah" | "conventional_fallback";
}

export interface DynamicLexiconEntry {
  id: string;
  arabic: string;
  arabic_normalized: string;
  root?: string;
  term_bn: string;
  term_en?: string;
  surah: number;
  ayah: number;
  surah_name_bn?: string;
  mode: "scientific" | "modern";
  category?: string;
  context_snippet?: string;
}

// Normalize Arabic script for reliable matching across Uthmani, simple Arabic, and search forms
export function normalizeArabic(text?: string): string {
  if (!text) return "";
  return text
    // Remove Quranic recitation signs & annotations
    .replace(/[\u06D6-\u06ED\u08F0-\u08FE]/g, "")
    // Remove Tashkeel (harakat, tanween, sukun, shaddah, dagger alif)
    .replace(/[\u064B-\u065F\u0670]/g, "")
    // Normalize Alefs (أ, إ, آ, ٱ -> ا)
    .replace(/[أإآٱ]/g, "ا")
    // Normalize Yeh / Alef Maksura (ى, ي -> ي)
    .replace(/[يى]/g, "ي")
    // Normalize Teh Marbuta (ة -> ه)
    .replace(/ة/g, "ه")
    // Remove tatweel/kashida
    .replace(/ـ/g, "")
    // Collapse whitespaces
    .replace(/\s+/g, " ")
    .trim();
}

// Clean extracted Bengali/English terminology
function cleanExtractedTerm(raw: string): string {
  if (!raw) return "";
  let t = raw.trim();

  // Split on punctuation or clause delimiters if long
  const clauseSplit = t.split(/[,।;!?\n\r]/);
  if (clauseSplit.length > 1) {
    t = clauseSplit[clauseSplit.length - 1].trim();
  }

  // Remove common Bengali postpositions and prepositions
  const postpositionSplit = t.split(
    /(?:-এর|এর\s+|দিয়ে\s+|দিয়ে\s+|দ্বারা\s+|হতে\s+|থেকে\s+|হিসেবে\s+|হিসাবে\s+|জন্য\s+|করে\s+|হয়ে\s+|হয়ে\s+|বলতে\s+|অর্থাৎ\s+|বা\s+|র\s+|–|-)/
  );
  if (postpositionSplit.length > 1) {
    t = postpositionSplit[postpositionSplit.length - 1].trim();
  }

  // Remove leading conjunctions or pronouns
  t = t.replace(
    /^(এবং|ও|আর|যে|তা|বা|যখন|যদি|আমি|তুমি|সে|তারা|এই|সেই|তার|তাদের|এর|ওপর|মধ্যে|উপর|প্রতি)\s+/i,
    ""
  );

  // Clean brackets and quotes
  t = t.replace(/^[‘"'\s\[({<]+|[’"'\s\])}>]+$/g, "").trim();

  // Limit length to maximum 4 words for a concise word-by-word box
  const words = t.split(/\s+/).filter(Boolean);
  if (words.length > 4) {
    t = words.slice(-4).join(" ");
  }

  return t;
}

// Cache for extracted translation maps to ensure sub-millisecond lookups
const TRANSLATION_MAP_CACHE = new Map<string, Map<string, string>>();

/**
 * Extracts mapped vocabulary from an ayah's scientific or modern translation text.
 * Pattern: `... পরিভাষা (عربي) ...`
 */
export function extractMappedTerms(translationText?: string): Map<string, string> {
  if (!translationText || typeof translationText !== "string") {
    return new Map();
  }

  const cached = TRANSLATION_MAP_CACHE.get(translationText);
  if (cached) return cached;

  const map = new Map<string, string>();
  // Match phrase before parenthesis containing Arabic text
  const regex = /([\u0980-\u09FFa-zA-Z0-9\s\-_/,]+)\s*\(([\u0600-\u06FF\s\u0670-\u06D3\u064B-\u065F]+)\)/gu;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(translationText)) !== null) {
    const rawTerm = match[1];
    const rawAr = match[2];
    const cleaned = cleanExtractedTerm(rawTerm);
    const normalizedAr = normalizeArabic(rawAr);

    if (cleaned && normalizedAr) {
      map.set(normalizedAr, cleaned);
    }
  }

  // Prevent memory explosion in long sessions
  if (TRANSLATION_MAP_CACHE.size > 2000) {
    TRANSLATION_MAP_CACHE.clear();
  }
  TRANSLATION_MAP_CACHE.set(translationText, map);
  return map;
}

/**
 * Resolves the display meaning for a word based on the chosen Word-by-Word Mode.
 */
export function resolveWordMeaning(
  word: any,
  ayah?: any,
  mode: WordByWordMode = "conventional",
  lang: "bn" | "en" = "bn"
): ResolvedWordMeaning {
  const conventionalBn = (word.translation_bn || "").trim();
  const conventionalEn = (word.translation_en || "").trim();
  const defaultText = lang === "en" ? (conventionalEn || conventionalBn) : (conventionalBn || conventionalEn);

  if (mode === "conventional") {
    return {
      text: defaultText,
      isCustom: false,
      mode: "conventional",
      source: "conventional_fallback",
    };
  }

  // 1. Direct word-level field check
  if (mode === "scientific") {
    if (lang === "en" && word.scientific_en && String(word.scientific_en).trim()) {
      return {
        text: String(word.scientific_en).trim(),
        isCustom: true,
        mode: "scientific",
        source: "word_direct",
      };
    }
    if (word.scientific_bn && String(word.scientific_bn).trim()) {
      return {
        text: String(word.scientific_bn).trim(),
        isCustom: true,
        mode: "scientific",
        source: "word_direct",
      };
    }
  } else if (mode === "modern") {
    if (lang === "en" && word.modern_en && String(word.modern_en).trim()) {
      return {
        text: String(word.modern_en).trim(),
        isCustom: true,
        mode: "modern",
        source: "word_direct",
      };
    }
    if (word.modern_bn && String(word.modern_bn).trim()) {
      return {
        text: String(word.modern_bn).trim(),
        isCustom: true,
        mode: "modern",
        source: "word_direct",
      };
    }
  }

  // 2. Intelligent extraction from ayah's translation text
  if (ayah) {
    const translationText =
      mode === "scientific"
        ? (lang === "en" ? (ayah.scientific_translation_en || ayah.scientific_translation_bn) : ayah.scientific_translation_bn)
        : (lang === "en" ? (ayah.modern_translation_en || ayah.modern_translation_bn) : ayah.modern_translation_bn);

    if (translationText && typeof translationText === "string") {
      const termMap = extractMappedTerms(translationText);
      const wordNorm = normalizeArabic(word.text_uthmani || word.arabic || word.text);

      if (wordNorm) {
        // Direct match
        if (termMap.has(wordNorm)) {
          return {
            text: termMap.get(wordNorm)!,
            isCustom: true,
            mode,
            source: "extracted_ayah",
          };
        }

        // Substring / compound phrase match (e.g., word is part of "بهذا البلد")
        for (const [arPhrase, term] of termMap.entries()) {
          const phraseWords = arPhrase.split(" ");
          if (phraseWords.includes(wordNorm) || arPhrase.includes(wordNorm)) {
            return {
              text: term,
              isCustom: true,
              mode,
              source: "extracted_ayah",
            };
          }
        }
      }
    }
  }

  // 3. Graceful fallback to conventional meaning
  return {
    text: defaultText,
    isCustom: false,
    mode,
    source: "conventional_fallback",
  };
}

/**
 * Dynamically harvests Lexicon Glossary entries from all ayahs of a surah.
 * This feeds https://quraan.bd/lexicon with real-time updates.
 */
export function extractLexiconEntriesFromSurah(
  surahData: any,
  surahMeta?: { id: number; name_bn?: string; name_en?: string }
): DynamicLexiconEntry[] {
  if (!surahData?.ayahs || !Array.isArray(surahData.ayahs)) return [];

  const results: DynamicLexiconEntry[] = [];
  const seen = new Set<string>();
  const surahId = surahMeta?.id || surahData.id || 1;
  const surahNameBn = surahMeta?.name_bn || "";

  for (const ayah of surahData.ayahs) {
    const ayahNum = ayah.ayah;

    // A. Scientific translation entries
    if (ayah.scientific_translation_bn) {
      const sciMap = extractMappedTerms(ayah.scientific_translation_bn);
      for (const [arNorm, term] of sciMap.entries()) {
        const key = `sci-${surahId}-${arNorm}`;
        if (!seen.has(key)) {
          seen.add(key);
          results.push({
            id: key,
            arabic: arNorm,
            arabic_normalized: arNorm,
            term_bn: term,
            surah: surahId,
            ayah: ayahNum,
            surah_name_bn: surahNameBn,
            mode: "scientific",
            context_snippet: ayah.scientific_translation_bn.slice(0, 160),
          });
        }
      }
    }

    // B. Modern translation entries
    if (ayah.modern_translation_bn) {
      const modMap = extractMappedTerms(ayah.modern_translation_bn);
      for (const [arNorm, term] of modMap.entries()) {
        const key = `mod-${surahId}-${arNorm}`;
        if (!seen.has(key)) {
          seen.add(key);
          results.push({
            id: key,
            arabic: arNorm,
            arabic_normalized: arNorm,
            term_bn: term,
            surah: surahId,
            ayah: ayahNum,
            surah_name_bn: surahNameBn,
            mode: "modern",
            context_snippet: ayah.modern_translation_bn.slice(0, 160),
          });
        }
      }
    }
  }

  return results;
}

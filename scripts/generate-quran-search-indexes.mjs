// scripts/generate-quran-search-indexes.mjs
// Builds compact, GreentechApps Al-Quran compatible Root, Lemma & Exact-Word concordance indexes
// in public/data/quran/search-dictionary.json directly from surahs/1..114.json.

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

function stripArabicDiacritics(input) {
  if (!input) return "";
  return String(input)
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, "")
    .replace(/[\r\n\t^]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[\u060C\u061B\u061F\u066A-\u066D\u06D4]/g, "")
    .replace(/[?!#*~`"><)(+=$\/\\|,:\[\]{}_.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeArabicToken(input) {
  return stripArabicDiacritics(input)
    .replace(/[ٱأإآٲٳ]/g, "ا")
    .replace(/[ىئ]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/\s+/g, "");
}

function cleanArabicForDisplay(input) {
  if (!input) return "";
  return String(input)
    .replace(/[\r\n\t]/g, "")
    .replace(/^ا\^/g, "آ")
    .replace(/\^/g, "")
    .trim();
}

function cleanUthmaniForExactDiacritics(input) {
  if (!input) return "";
  return String(input)
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF\r\n\t^]/g, "")
    .replace(/[\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g, "")
    .trim();
}

function isVerseEndMarkerToken(word) {
  if (!word) return true;
  if (word.grammar_bn === "মার্কার") return true;
  const raw = (word.text_uthmani || "").trim();
  if (!raw) return true;
  return /^[٠-٩0-9\u0660-\u0669\u06F0-\u06F9]+$/.test(raw);
}

function main() {
  const surahsDir = path.resolve("public/data/quran/surahs");
  const outPath = path.resolve("public/data/quran/search-dictionary.json");

  if (!fs.existsSync(surahsDir)) {
    throw new Error(`Surahs directory not found: ${surahsDir}`);
  }

  console.log("🔍 Indexing all 114 Surahs for Root, Lemma & Exact Word Search...");

  // Key: lemmaNorm (grouped with primary script), or fallback token norm
  const lemmaMap = new Map();
  // Key: wordNorm
  const wordMap = new Map();
  const rootSet = new Set();

  let totalWords = 0;
  let totalAyahs = 0;

  for (let s = 1; s <= 114; s++) {
    const filePath = path.join(surahsDir, `${s}.json`);
    if (!fs.existsSync(filePath)) continue;

    const surahData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const ayahs = Array.isArray(surahData.ayahs) ? surahData.ayahs : [];
    totalAyahs += ayahs.length;

    for (const a of ayahs) {
      const ayahNum = Number(a.ayah);
      const words = Array.isArray(a.words) ? a.words : [];

      for (const w of words) {
        if (isVerseEndMarkerToken(w)) continue;

        const rawUthmani = cleanArabicForDisplay(w.text_uthmani);
        const normWord = normalizeArabicToken(rawUthmani);
        if (!normWord) continue;

        totalWords++;

        const exactDiacritic = cleanUthmaniForExactDiacritics(rawUthmani);
        const rootNorm = w.root && w.root !== "—" ? normalizeArabicToken(w.root) : "";
        if (rootNorm) rootSet.add(rootNorm);

        const lemmaClean = cleanArabicForDisplay(w.lemma || rawUthmani);
        const lemmaNorm = normalizeArabicToken(lemmaClean) || normWord;

        // 1. Register / update Lemma entry
        let lemmaEntry = lemmaMap.get(lemmaNorm);
        if (!lemmaEntry) {
          lemmaEntry = {
            id: -1,
            l: lemmaClean,
            ln: lemmaNorm,
            r: rootNorm,
            g: (w.grammar_bn || "").trim(),
            t: (w.transliteration || "").trim(),
            bn: (w.translation_bn || "").trim(),
            en: (w.translation_en || "").trim(),
            c: 0,
            ayahSet: new Set(),
            wordKeys: new Set(),
          };
          lemmaMap.set(lemmaNorm, lemmaEntry);
        } else {
          if (!lemmaEntry.r && rootNorm) lemmaEntry.r = rootNorm;
          if (!lemmaEntry.bn && w.translation_bn) lemmaEntry.bn = w.translation_bn.trim();
          if (!lemmaEntry.en && w.translation_en) lemmaEntry.en = w.translation_en.trim();
          if (!lemmaEntry.t && w.transliteration) lemmaEntry.t = w.transliteration.trim();
        }
        lemmaEntry.c++;
        lemmaEntry.ayahSet.add((s << 10) | ayahNum);
        lemmaEntry.wordKeys.add(normWord);

        // 2. Register / update Normalized Surface Word entry
        let wordEntry = wordMap.get(normWord);
        if (!wordEntry) {
          wordEntry = {
            id: -1,
            w: rawUthmani,
            wn: normWord,
            lemmaNorm,
            r: rootNorm,
            g: (w.grammar_bn || "").trim(),
            t: (w.transliteration || "").trim(),
            bn: (w.translation_bn || "").trim(),
            en: (w.translation_en || "").trim(),
            variantsMap: new Map(), // exactDiacritic -> idx
            variants: [],           // exactDiacritic[]
            refs: [],               // [surah, ayah, position, variantIdx]
          };
          wordMap.set(normWord, wordEntry);
        } else {
          if (!wordEntry.r && rootNorm) wordEntry.r = rootNorm;
          if (!wordEntry.bn && w.translation_bn) wordEntry.bn = w.translation_bn.trim();
          if (!wordEntry.en && w.translation_en) wordEntry.en = w.translation_en.trim();
        }

        let vIdx = wordEntry.variantsMap.get(exactDiacritic);
        if (vIdx === undefined) {
          vIdx = wordEntry.variants.length;
          wordEntry.variantsMap.set(exactDiacritic, vIdx);
          wordEntry.variants.push(exactDiacritic);
        }

        wordEntry.refs.push([s, ayahNum, Number(w.position), vIdx]);
      }
    }
  }

  // Sort lemmas by frequency descending so popular words appear first on browse
  const sortedLemmas = Array.from(lemmaMap.values()).sort((a, b) => b.c - a.c);
  const lemmaIndexByNorm = new Map();
  sortedLemmas.forEach((entry, idx) => {
    entry.id = idx;
    lemmaIndexByNorm.set(entry.ln, idx);
  });

  // Sort words by frequency descending
  const sortedWords = Array.from(wordMap.values()).sort((a, b) => b.refs.length - a.refs.length);
  const wordIndexByNorm = new Map();
  sortedWords.forEach((entry, idx) => {
    entry.id = idx;
    wordIndexByNorm.set(entry.wn, idx);
  });

  // Compact Tuple Format to minimize JSON payload & gzip size:
  // lemmas: [id, lemma, lemmaNorm, rootNorm, grammar, translit, bn, en, count, ayahsCount, wordIds[]]
  const compactLemmas = sortedLemmas.map((e) => [
    e.id,
    e.l,
    e.ln,
    e.r,
    e.g,
    e.t,
    e.bn,
    e.en,
    e.c,
    e.ayahSet.size,
    Array.from(e.wordKeys).map((wk) => wordIndexByNorm.get(wk)),
  ]);

  // words: [id, sampleUthmani, normText, lemmaId, rootNorm, grammar, translit, bn, en, variants[], refs[]]
  // Each ref: [surah, ayah, pos] if variants.length === 1 else [surah, ayah, pos, variantIdx]
  const compactWords = sortedWords.map((e) => {
    const hasMultiVariants = e.variants.length > 1;
    const refs = hasMultiVariants
      ? e.refs
      : e.refs.map(([s, a, p]) => [s, a, p]);
    return [
      e.id,
      e.w,
      e.wn,
      lemmaIndexByNorm.get(e.lemmaNorm),
      e.r,
      e.g,
      e.t,
      e.bn,
      e.en,
      e.variants,
      refs,
    ];
  });

  const payload = {
    v: 1,
    totalWords,
    totalAyahs,
    rootsCount: rootSet.size,
    lemmasCount: compactLemmas.length,
    wordsCount: compactWords.length,
    lemmas: compactLemmas,
    words: compactWords,
  };

  const jsonStr = JSON.stringify(payload);
  fs.writeFileSync(outPath, jsonStr, "utf-8");

  const gzSize = zlib.gzipSync(jsonStr).length;
  console.log(`✅ Generated ${outPath}`);
  console.log(
    `   Words Indexed: ${totalWords} | Roots: ${rootSet.size} | Lemmas: ${compactLemmas.length} | Unique Normalized Forms: ${compactWords.length}`
  );
  console.log(
    `   Raw Size: ${(jsonStr.length / 1024 / 1024).toFixed(2)} MB | Gzip Size: ${(gzSize / 1024).toFixed(1)} KB`
  );
}

main();

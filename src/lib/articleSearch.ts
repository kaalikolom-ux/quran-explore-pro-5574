/**
 * src/lib/articleSearch.ts
 * High-performance, normalized multi-token search for Quranic articles and research posts.
 * Supports Bengali unicode variations, curly/straight quotes, punctuation stripping,
 * multi-keyword tokenization, tag matching, category matching, author matching,
 * and semantic concept/synonym expansion (e.g. "ফ্ল্যাট আর্থ" -> "সমতল পৃথিবী", "পৃথিবীর ঘূর্ণন").
 */

export function normalizeArticleSearchText(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035']/g, "")
    .replace(/[\u201C\u201D\u201E\u201F\u2033\u2036"]/g, "")
    .replace(/\u09AF\u09BC/g, "\u09DF") // য + ় -> য়
    .replace(/\u09A1\u09BC/g, "\u09DC") // ড + ় -> ড়
    .replace(/\u09A2\u09BC/g, "\u09DD") // ঢ + ় -> ঢ়
    .replace(/[\s\-_—–:;,\.।!?'"\\/()\[\]{}#*~`^%+=<>]+/g, " ")
    .trim();
}

const TOKEN_SYNONYMS: Record<string, string[]> = {
  "ফ্ল্যাট": ["সমতল", "flat", "চ্যাপ্টা", "ভূ-পৃষ্ঠ"],
  "flat": ["ফ্ল্যাট", "সমতল", "চ্যাপ্টা"],
  "আর্থ": ["পৃথিবী", "earth", "জমিন", "আরদ", "গ্রহ"],
  "earth": ["আর্থ", "পৃথিবী", "আরদ", "জমিন"],
  "সমতল": ["ফ্ল্যাট", "flat", "চ্যাপ্টা"],
  "সাইন্স": ["বিজ্ঞান", "science"],
  "science": ["বিজ্ঞান", "সাইন্স"],
  "কসমোলজি": ["মহাবিশ্ব", "cosmology", "জ্যোতির্বিজ্ঞান"],
  "কসমস": ["মহাবিশ্ব", "cosmos", "মহাকাশ"],
  "বিবর্তন": ["evolution", "ডারউইনবাদ"],
  "evolution": ["বিবর্তন", "সৃষ্টিতত্ত্ব"],
};

const CONCEPT_EXPANSIONS: { terms: string[]; synonyms: string[] }[] = [
  {
    terms: ["ফ্ল্যাট আর্থ", "ফ্ল্যাটআর্থ", "flat earth", "flatearth", "সমতল পৃথিবী", "পৃথিবী সমতল", "পৃথিবীর আকৃতি", "পৃথিবীর আকার"],
    synonyms: [
      "সমতল পৃথিবী", "পৃথিবী সমতল", "পৃথিবীর ঘূর্ণন", "পৃথিবীর আকার",
      "পৃথিবীর আকৃতি", "flat earth", "earth rotation", "আল আরদ", "দুনিয়া কি পৃথিবী"
    ],
  },
  {
    terms: ["বিগ ব্যাং", "বিগব্যাং", "big bang", "bigbang"],
    synonyms: ["বিগ ব্যাং", "সৃষ্টিতত্ত্ব", "মহাবিশ্ব সৃষ্টি", "big bang", "creation of universe"],
  },
  {
    terms: ["ব্ল্যাক হোল", "ব্ল্যাকহোল", "black hole", "blackhole"],
    synonyms: ["কৃষ্ণগহ্বর", "ব্ল্যাক হোল", "black hole", "মহাজাগতিক"],
  },
  {
    terms: ["ভ্রূণতত্ত্ব", "মানব সৃষ্টি", "embryology"],
    synonyms: ["ভ্রূণতত্ত্ব", "মানব সৃষ্টি", "গর্ভ", "embryology", "fetus"],
  },
];

function containsTokenOrPhrase(text: string, target: string, textWords?: Set<string>): boolean {
  if (!text || !target) return false;
  const norm = normalizeArticleSearchText(target);
  if (!norm) return false;
  if (norm.includes(" ")) {
    return text.includes(norm);
  }
  // Short single word boundary protection (e.g. preventing "আর্থ" from falsely matching "আর্থিক")
  if (norm.length <= 4) {
    if (textWords) return textWords.has(norm);
    return text.split(" ").includes(norm);
  }
  return text.includes(norm);
}

export function matchArticleSearch(art: any, rawQuery: string): boolean {
  if (!art) return false;
  const normQ = normalizeArticleSearchText(rawQuery);
  if (!normQ) return true;

  const qTokens = normQ.split(" ").filter(Boolean);
  if (qTokens.length === 0) return true;

  const categoriesText = Array.isArray(art.categories)
    ? art.categories.map((c: any) => `${c?.name_bn || ""} ${c?.name_en || ""}`).join(" ")
    : "";

  const tagsText = Array.isArray(art.tags) ? art.tags.join(" ") : "";

  const searchFields = [
    art.title_bn,
    art.title_en,
    art.excerpt_bn,
    art.excerpt_en,
    tagsText,
    art.category?.name_bn,
    art.category?.name_en,
    categoriesText,
    art.author?.name_bn,
    art.author?.name_en,
    art.author?.full_name,
    art.slug,
  ]
    .filter(Boolean)
    .map((s) => normalizeArticleSearchText(String(s)))
    .join(" ");

  const textWords = new Set(searchFields.split(" ").filter(Boolean));

  // 1. Exact phrase match (highest weight)
  if (searchFields.includes(normQ)) return true;

  // 2. Semantic concept expansion (e.g. "ফ্ল্যাট আর্থ" -> matches "সমতল পৃথিবী" / "পৃথিবীর ঘূর্ণন")
  for (const c of CONCEPT_EXPANSIONS) {
    const queryMatchesConcept = c.terms.some((t) => normQ.includes(normalizeArticleSearchText(t)));
    if (queryMatchesConcept) {
      const artMatchesConcept = c.synonyms.some((s) => containsTokenOrPhrase(searchFields, s, textWords));
      if (artMatchesConcept) return true;
    }
  }

  // 3. Multi-token match with synonym expansion
  const tokensMatch = qTokens.every((token) => {
    if (containsTokenOrPhrase(searchFields, token, textWords)) return true;
    const syns = TOKEN_SYNONYMS[token];
    if (syns && syns.some((s) => containsTokenOrPhrase(searchFields, s, textWords))) return true;
    return false;
  });

  return tokensMatch;
}

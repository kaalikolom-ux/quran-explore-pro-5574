/**
 * src/lib/articleSearch.ts
 * High-performance, normalized multi-token search for Quranic articles and research posts.
 * Supports Bengali unicode variations, curly/straight quotes, punctuation stripping,
 * multi-keyword tokenization, tag matching, category matching, and author matching.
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

  // 1. Exact phrase match (highest weight)
  if (searchFields.includes(normQ)) return true;

  // 2. Multi-token match (all words in search query must appear somewhere in the article)
  return qTokens.every((token) => searchFields.includes(token));
}

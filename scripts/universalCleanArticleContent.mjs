// Normalizer helper
export const cleanStr = (s) =>
  (s || "")
    .replace(/<[^>]+>/g, "")
    .replace(/['‘’"“”`–—\-:\s#*🟩🌟📌✨🔴✦•]/g, "")
    .trim()
    .toLowerCase();

/**
 * Universal cleaner for leading metadata and duplicate title in article content
 */
export function cleanLeadingMetadataAndTitle(html, titleBn, titleEn) {
  if (!html || typeof html !== "string") return "";

  let text = html.trim();
  const normTitleBn = cleanStr(titleBn);
  const normTitleEn = cleanStr(titleEn);

  // 1. First, strip any Hero Lead Cards / Lead Hero / article-lead / introduction banners if present
  // Handle Hero Lead Cards (extracting thesis if any)
  text = text.replace(
    /(?:<!--\s*(?:Hero Lead|Lead Hero)[^>]*-->\s*)?<div[^>]*class="[^"]*my-6[^"]*"[^>]*>\s*<div[^>]*class="[^"]*(?:bg-gradient-to-r|rounded-2xl)[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi,
    (match, inner) => {
      const hasH = /<h[12][^>]*>([\s\S]*?)<\/h[12]>/i.test(inner);
      const innerNorm = cleanStr(inner);
      const isTitleMatch = hasH || (normTitleBn && innerNorm.includes(normTitleBn.slice(0, Math.min(20, normTitleBn.length))));

      if (!isTitleMatch) return match;

      const thesisMatch = inner.match(/<div[^>]*class="[^"]*(?:bg-card|border-[#d4af37]|border-primary)[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
      if (thesisMatch) {
        return `\n<div class="my-6">\n  <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-xs">\n    ${thesisMatch[1].trim()}\n  </div>\n</div>\n`;
      }

      const pMatches = Array.from(inner.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi));
      const meaningfulP = pMatches.find((m) => {
        const t = m[1].replace(/<[^>]+>/g, "").trim();
        return t.length > 30 && !t.includes("কুরআনিক") && !t.includes("লেখক:");
      });

      if (meaningfulP) {
        return `\n<div class="my-6">\n  <div class="p-4 sm:p-5 rounded-2xl bg-primary/5 border-l-4 border-primary text-base sm:text-lg text-foreground/90 leading-relaxed shadow-xs font-serif">\n    ${meaningfulP[0].trim()}\n  </div>\n</div>\n`;
      }

      return "";
    }
  );

  // Handle article-lead wrapper (strip badges and author/category row)
  if (text.startsWith('<div class="article-lead') || text.includes('class="article-lead')) {
    text = text.replace(
      /<div class="article-lead[\s\S]*?(?=(?:<p class="lead|<p class="text|<blockquote|<section|<h2[^>]*class="[^"]*text-primary|<h2[^>]*class="[^"]*text-foreground|<div class="border-b[^>]*>\s*<h[23]))/i,
      ""
    );
  }

  // Handle Introduction / Core thesis banner
  text = text.replace(
    /(?:<!--\s*ইন্ট্রোডাকশন[^\n>]*-->\s*)?<div class="rounded-3xl border-2 border-primary\/20 bg-linear-to-br[^"]*"[^>]*>([\s\S]*?)<\/div>\s*(?=<(?:div|section|p|h2))/i,
    (match, inner) => {
      const thesisMatch = inner.match(/<p class="border-l-4 border-primary pl-4 sm:pl-6 py-1 italic font-medium[^"]*">([\s\S]*?)<\/p>/i);
      if (thesisMatch) {
        return `\n<div class="my-6">\n  <div class="p-5 sm:p-6 rounded-2xl bg-primary/5 border-l-4 border-primary text-base sm:text-lg italic font-medium text-foreground/90 shadow-xs leading-relaxed">\n    ${thesisMatch[1].trim()}\n  </div>\n</div>\n`;
      }
      return "";
    }
  );

  // Also clean any dangling closing divs or spans from previous split/wrapper removals
  text = text.replace(/^(?:\s*<\/div>|\s*<\/span>|\s*<span>[^<]*<\/span>)+/gi, "");

  // Clean author & category row if still present at the very beginning
  text = text.replace(/^\s*<div class="flex items-center gap-3[^"]*"[^>]*>[\s\S]*?<\/div>/gi, "");

  // 2. Loop to strip any leading metadata/title paragraphs or headings (up to 8 leading tags)
  // e.g. <p>কুরআনিক</p>, <p>গবেষণা</p>, <p>লেখক: আলম এম.</p>, <p>শিরোনাম: ...</p>, <h1>[Title]</h1>, <p>[Title]</p>
  let maxIterations = 8;
  while (maxIterations-- > 0) {
    const trimmed = text.trim();
    // Match the very first HTML block: <p...>, <h1...>, <h2...>, <h3...>, <blockquote...>, <div...>
    const blockMatch = trimmed.match(/^<(p|h1|h2|h3|blockquote|div)(?:\s+class="[^"]*")?[^>]*>([\s\S]*?)<\/\1>/i);
    if (!blockMatch) break;

    const fullBlock = blockMatch[0];
    const tagName = blockMatch[1].toLowerCase();
    const rawInner = blockMatch[2];
    const cleanText = rawInner.replace(/<[^>]+>/g, "").trim();
    const normText = cleanStr(cleanText);

    if (!cleanText) {
      // Empty block, remove
      text = trimmed.slice(fullBlock.length);
      continue;
    }

    // Check if it is a category/badge residue:
    const isBadgeResidue =
      cleanText.length < 80 &&
      !cleanText.includes("।") &&
      !cleanText.includes("?") &&
      (cleanText === "কুরআনিক" ||
        cleanText === "গবেষণা" ||
        cleanText === "প্রবন্ধ" ||
        cleanText === "মুক্তমত" ||
        cleanText === "কুরআনিক ও ভাষাতাত্ত্বিক গবেষণা" ||
        cleanText === "কুরআনিক গবেষণা" ||
        cleanText === "ভাষাতাত্ত্বিক গবেষণা" ||
        cleanText === "কসমোলজি ও জীবজগৎ" ||
        cleanText === "কুরআনিক তাদাব্বুর" ||
        cleanText.startsWith("কুরআনিক") ||
        cleanText.startsWith("কুরআন ও") ||
        cleanText.startsWith("কুরআনকেন্দ্রিক") ||
        cleanText.startsWith("বিজ্ঞানভিত্তিক ও কুরআনিক") ||
        cleanText.startsWith("ঐশী বাণীমালা") ||
        cleanText.startsWith("ঐশী অনুশাসন") ||
        cleanText.startsWith("গবেষণা পত্র") ||
        cleanText.startsWith("মৌলিক গবেষণা") ||
        cleanText.startsWith("ক্যাটাগরি") ||
        cleanText.startsWith("বিষয়") ||
        cleanText.startsWith("বিষয়") ||
        cleanText.startsWith("Category") ||
        cleanText.startsWith("Topic") ||
        /^(?:কুরআনিক|কুরআন ও বিজ্ঞান|ঐশী অনুশাসন|ঐশী বাণীমালা|গবেষণা পত্র|সূরা\s+[^\n]{1,30}\s+\(\d+:\d+\))\s*(?:•|[•\-])?/i.test(cleanText));

    // Check if it is author note residue:
    const isAuthorResidue =
      cleanText.length < 60 &&
      (/^(?:লেখক|গবেষক|অনুবাদক)\s*[:ঃ]/i.test(cleanText) ||
        /^(?:—|–)\s*আলম\s*এম/i.test(cleanText) ||
        cleanText === "আলম এম." ||
        cleanText === "তাওফিক উসমানি" ||
        cleanText === "আব্দুর রহমান" ||
        cleanText === "এম. লিয়াকত" ||
        cleanText === "এআর প্রধান");

    // Check if it is date residue:
    const isDateResidue =
      cleanText.length < 50 &&
      /^\d{1,2}\s+(?:জানুয়ারি|ফেব্রুয়ারি|মার্চ|এপ্রিল|মে|জুন|জুলাই|আগস্ট|সেপ্টেম্বর|অক্টোবর|নভেম্বর|ডিসেম্বর)\s+\d{4}/i.test(cleanText);

    // Check if it is title duplication:
    const hasTitlePrefix = /^(?:শিরোনাম|Title)\s*[:：]/i.test(cleanText);
    const matchesTitleBn =
      normTitleBn &&
      (normText === normTitleBn ||
        normTitleBn.includes(normText) ||
        (normText.length >= 12 && normTitleBn.startsWith(normText.slice(0, 12))) ||
        (normTitleBn.length >= 12 && normText.startsWith(normTitleBn.slice(0, 12))));

    const matchesTitleEn =
      normTitleEn &&
      (normText === normTitleEn ||
        normTitleEn.includes(normText) ||
        (normText.length >= 12 && normTitleEn.startsWith(normText.slice(0, 12))) ||
        (normTitleEn.length >= 12 && normText.startsWith(normTitleEn.slice(0, 12))));

    // Safety guard: If it's a long paragraph (>80 chars) and ends with a full stop '।', it is a real sentence, NOT a title tag!
    const isRealSentence = cleanText.length > 80 && cleanText.includes("।") && !hasTitlePrefix;

    const isTitleDuplication =
      (hasTitlePrefix || tagName === "h1" || matchesTitleBn || matchesTitleEn) && !isRealSentence;

    if (isBadgeResidue || isAuthorResidue || isDateResidue || isTitleDuplication) {
      // Remove this block!
      text = trimmed.slice(fullBlock.length);
      continue;
    }

    // If none matched, break loop - this is the real beginning of the article content
    break;
  }

  // 3. Clean up any leading empty tags or whitespace
  text = text.replace(/^(\s*<div[^>]*>\s*<\/div>\s*)+/, "").trim();

  return text;
}

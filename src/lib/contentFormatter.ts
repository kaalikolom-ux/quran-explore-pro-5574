import { sanitizeHtmlContent } from "./sanitizer";

/**
 * ফেসবুক, ওয়ার্ড, চ্যাটজিপিটি বা নোটপ্যাড থেকে কপি করা মার্কডাউন টেক্সট
 * (**bold**, *italic*, > blockquote) এবং আন-পার্সড HTML কে ক্লিন ও সুন্দর ফরম্যাটেড HTML-এ রূপান্তর
 * এবং ক্ষতিকর স্ক্রিপ্ট (XSS, onload/onerror) সম্পূর্ণ স্যানিটাইজ করা
 */

function formatInlineText(str: string): string {
  if (!str || (!str.includes("*") && !str.includes("_") && !str.includes("]("))) {
    return str;
  }
  let out = str;
  if (out.includes("*")) {
    // **bold** বা * * bold * * (অনুবাদক কর্তৃক ইনসার্ট করা স্পেস সহ: ** text **)
    if (out.includes("**")) {
      out = out.replace(/\*\*\s*([\s\S]*?)\s*\*\*/g, "<strong>$1</strong>");
    }
    if (out.includes("* *")) {
      out = out.replace(/\*\s+\*\s*([\s\S]*?)\s*\*\s+\*/g, "<strong>$1</strong>");
    }
    if (out.includes("*")) {
      out = out.replace(/(^|[^*])\*\s*([^*\n\r]+?)\s*\*([^*]|$)/g, "$1<em>$2</em>$3");
    }
  }
  if (out.includes("_")) {
    if (out.includes("__")) {
      out = out.replace(/__\s*([\s\S]*?)\s*__/g, "<strong>$1</strong>");
    }
    if (out.includes("_")) {
      out = out.replace(/(^|[^_])_\s*([^_\n\r]+?)\s*_([^_]|$)/g, "$1<em>$2</em>$3");
    }
  }
  // [text](url) -> <a>
  if (out.includes("](")) {
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary underline">$1</a>');
  }
  return out;
}

/**
 * HTML ট্যাগের বাইরের টেক্সট নোডে নিরাপদে ইনলাইন মার্কডাউন (bold, italic) প্রয়োগ করা,
 * যাতে <img>, <a> এর src/href লিঙ্ক ও অ্যাট্রিবিউট সুরক্ষিত থাকে।
 */
function safeFormatInlineTextInHtml(html: string): string {
  if (!html || (!html.includes("*") && !html.includes("_") && !html.includes("]("))) {
    return html;
  }
  const parts: string[] = [];
  let changed = false;
  let last = 0;
  const len = html.length;
  while (last < len) {
    const lt = html.indexOf("<", last);
    if (lt === -1) {
      const tail = html.slice(last);
      const formattedTail = formatInlineText(tail);
      if (formattedTail !== tail) changed = true;
      parts.push(formattedTail);
      break;
    }
    if (lt > last) {
      const textSeg = html.slice(last, lt);
      if (textSeg.includes("*") || textSeg.includes("_") || textSeg.includes("](")) {
        const formatted = formatInlineText(textSeg);
        if (formatted !== textSeg) changed = true;
        parts.push(formatted);
      } else {
        parts.push(textSeg);
      }
    }
    const gt = html.indexOf(">", lt + 1);
    if (gt === -1) {
      parts.push(html.slice(lt));
      break;
    }
    parts.push(html.slice(lt, gt + 1));
    last = gt + 1;
  }
  return changed ? parts.join("") : html;
}

/**
 * পোস্টের ভেতরে থাকা ডুপ্লিকেট/রিডান্ডেন্ট লেখক পরিচিতি কার্ড, সিগনেচার ও অথর ব্যাজ ফিল্টার করা।
 * পোস্টের শেষে অলরেডি অফিশিয়াল ডায়নামিক অথর প্রোফাইল কম্পোনেন্ট প্রদর্শিত হয়।
 */
export function stripRedundantAuthorCards(html: string): string {
  if (!html || typeof html !== "string") return "";

  const hasAuthorMarker =
    html.includes("i_am_alam.webp") ||
    html.includes("গবেষক ও লেখক") ||
    html.includes("নিবন্ধ বিভাগ") ||
    html.includes("✍️") ||
    html.includes("আলম এম.") ||
    html.includes("Author Note") ||
    html.includes("Author Signature");
  if (!hasAuthorMarker) return html;

  let cleaned = html;

  // ১. "Author Note & Signature Card" ব্লক (i_am_alam.webp / আলম এম. (Alam M) / কুরআন অন্বেষা)
  if ((cleaned.includes("i_am_alam.webp") || cleaned.includes("কুরআন অন্বেষা")) && cleaned.includes("চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে")) {
    cleaned = cleaned.replace(
      /(?:<!--\s*Author Note[^\n>]*-->\s*)?<div[^>]*class="[^"]*(?:bg-card|bg-muted)[^"]*"[^>]*>[\s\S]*?(?:i_am_alam\.webp|গবেষক ও লেখক,\s*কুরআন অন্বেষা)[\s\S]*?চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে[\s\S]*?<\/p>\s*<\/div>/gi,
      ""
    );
  }

  // ২. "Author Signature Badge" ব্লক (<span>আলম</span> / গবেষক ও লেখক / নিবন্ধ বিভাগ)
  if ((cleaned.includes("<span>আলম</span>") || cleaned.includes("গবেষক ও লেখক")) && cleaned.includes("নিবন্ধ বিভাগ")) {
    cleaned = cleaned.replace(
      /(?:<!--\s*Author Signature[^\n>]*-->\s*)?<div[^>]*class="[^"]*(?:bg-card|bg-muted)[^"]*"[^>]*>[\s\S]*?(?:<span>আলম<\/span>|গবেষক ও লেখক)[\s\S]*?নিবন্ধ বিভাগ[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/gi,
      ""
    );
  }

  // ৩. "✍️ লেখক ও গবেষক:" পিল ব্যাজ ব্লক
  if (cleaned.includes("✍️")) {
    cleaned = cleaned.replace(
      /<div[^>]*class="[^"]*(?:pt-[0-9]+|flex\s+justify-center)[^"]*"[^>]*>\s*<div[^>]*class="[^"]*inline-flex\s+items-center[^"]*"[^>]*>[\s\S]*?✍️\s*লেখক ও গবেষক:[\s\S]*?<\/div>\s*<\/div>/gi,
      ""
    );
  }

  // ৪. ট্রেইলিং সাইন-অফ "— আলম এম." বক্স
  if (cleaned.includes("আলম এম.")) {
    cleaned = cleaned.replace(
      /<div[^>]*class="[^"]*border-primary\/20[^"]*"[^>]*>\s*—\s*আলম এম\.[\s\S]*?<\/div>/gi,
      ""
    );
  }

  // ৫. অতিরিক্ত কমেন্ট ট্যাগ দূর করা
  if (cleaned.includes("Author Note")) {
    cleaned = cleaned.replace(/<!--\s*Author Note[^\n>]*-->/gi, "");
  }
  if (cleaned.includes("Author Signature")) {
    cleaned = cleaned.replace(/<!--\s*Author Signature[^\n>]*-->/gi, "");
  }

  return cleaned;
}

/**
 * আর্টিকেলের ভেতর থেকে অপ্রয়োজনীয় ছবি (Blogger images, img tags, linked image wrappers) সম্পূর্ণ দূর করা
 */
export function stripArticleImages(html: string): string {
  if (!html || typeof html !== "string") return "";

  const hasImg = html.includes("<img") || html.includes("<IMG");
  const hasMdImg = html.includes("![");
  const hasSep = html.includes("separator");
  const hasAnchor = html.includes("<a") || html.includes("<A");
  if (!hasImg && !hasMdImg && !hasSep && !hasAnchor) return html;

  let cleaned = html;

  // ১. ব্লগারে যুক্ত করা ছবির সেপারেটর কন্টেইনার (<div class="separator">...<img ...>...</div>)
  if (hasSep && hasImg) {
    cleaned = cleaned.replace(/<div[^>]*class="[^"]*separator[^"]*"[^>]*>[\s\S]*?<\/div>/gi, (match) => {
      return /<img\b/i.test(match) ? "" : match;
    });
  }

  // ২. লিঙ্কে মোড়ানো ছবি (<a ...><img ...></a>)
  if (hasAnchor && hasImg) {
    cleaned = cleaned.replace(/<a[^>]*>[\s\S]*?<img[^>]*>[\s\S]*?<\/a>/gi, "");
  }

  // ৩. সাধারণ যেকোনো <img> ট্যাগ
  if (hasImg) {
    cleaned = cleaned.replace(/<img\b[^>]*\/?>/gi, "");
  }

  // ৪. মার্কডাউন ছবি: ![alt](url)
  if (hasMdImg) {
    cleaned = cleaned.replace(/!\[[^\]]*\]\([^)]+\)/gi, "");
  }

  // ৫. ইমেজ লিঙ্কের অবশিষ্টাংশ বা টেক্সটবিহীন খালি <a> ট্যাগ
  if (hasAnchor) {
    cleaned = cleaned.replace(/<a\b[^>]*href="[^"]*(?:\.(?:jpe?g|png|webp|gif|svg)|googleusercontent\.com|blogspot\.com)[^"]*"[^>]*>\s*(?:https?:\/\/[^\s<]+)?\s*<\/a>/gi, "");
    cleaned = cleaned.replace(/<a\b[^>]*>\s*<\/a>/gi, "");
  }

  // ৬. ছবি সরানোর পর খালি হয়ে যাওয়া <p></p> বা অতিরিক্ত <br>
  if (hasImg || hasMdImg || hasSep) {
    cleaned = cleaned.replace(/<p>\s*(?:<br\s*\/?>)?\s*<\/p>/gi, "");
  }

  return cleaned;
}

/**
 * পোস্টের বডি থেকে ডুপ্লিকেট শিরোনাম, অতিরিক্ত <h1> ট্যাগ এবং রিডান্ডেন্ট হিরো/লিড ব্যানার ফিল্টার করা।
 * পেজের মূল ব্যানারে (Page Hero) ইতিমধ্যে মূল শিরোনাম (<h1>), লেখক, তারিখ ও ক্যাটাগরি স্বয়ংক্রিয়ভাবে থাকে।
 */
export function stripDuplicateTitleAndHeroCards(html: string, articleTitle?: string): string {
  if (!html || typeof html !== "string") return "";

  let cleaned = html;
  const normalize = (s: string) => (s || "").replace(/['‘’"“”`–—\-:]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  const cleanTitle = normalize(articleTitle || "");

  // ১. Format 1: <!-- Hero Lead Card --> / <!-- Hero Lead & ভূমিকা --> / <!-- Lead Hero Header Card -->
  // Hero/lead cards always sit near the top of the document; scan only head slice on very large bodies
  const headCheck = cleaned.length > 16000 ? cleaned.slice(0, 12000) : cleaned;
  if (
    headCheck.includes("my-6") &&
    (headCheck.includes("bg-gradient-to-r") || headCheck.includes("rounded-2xl") || headCheck.includes("Hero Lead") || headCheck.includes("Lead Hero"))
  ) {
    const heroRegex = /(?:<!--\s*(?:Hero Lead|Lead Hero)[^>]*-->\s*)?<div[^>]*class="[^"]*my-6[^"]*"[^>]*>\s*<div[^>]*class="[^"]*(?:bg-gradient-to-r|rounded-2xl)[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi;
    const replaceHero = (match: string, inner: string) => {
      const hasH = /<h[12][^>]*>([\s\S]*?)<\/h[12]>/i.test(inner);
      const innerNorm = normalize(inner);
      const isTitleMatch = hasH || (cleanTitle && innerNorm.includes(cleanTitle.slice(0, Math.min(20, cleanTitle.length))));

      if (!isTitleMatch) return match;

      // Check if there is a "মূল প্রতিপাদ্য" box inside
      const thesisMatch = inner.match(/<div[^>]*class="[^"]*(?:bg-card|border-[#d4af37]|border-primary)[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
      if (thesisMatch) {
        return `\n<div class="my-6">\n  <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-xs">\n    ${thesisMatch[1].trim()}\n  </div>\n</div>\n`;
      }

      // Check if there is a meaningful lead paragraph inside
      const pMatches = Array.from(inner.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi));
      const meaningfulP = pMatches.find((m: any) => {
        const text = m[1].replace(/<[^>]+>/g, "").trim();
        return text.length > 30 && !text.includes("কুরআনিক") && !text.includes("লেখক:");
      });

      if (meaningfulP) {
        return `\n<div class="my-6">\n  <div class="p-4 sm:p-5 rounded-2xl bg-primary/5 border-l-4 border-primary text-base sm:text-lg text-foreground/90 leading-relaxed shadow-xs font-serif">\n    ${meaningfulP[0].trim()}\n  </div>\n</div>\n`;
      }

      return "";
    };
    if (cleaned.length > 16000) {
      cleaned = headCheck.replace(heroRegex, replaceHero) + cleaned.slice(12000);
    } else {
      cleaned = cleaned.replace(heroRegex, replaceHero);
    }
  }

  // ২. Format 2: <div class="article-lead ..."> (ব্যাজ ও মেটাডাটা সহ অপ্রয়োজনীয় লিড কন্টেইনার সম্পূর্ণ পরিষ্কার করা)
  if (cleaned.startsWith('<div class="article-lead') || cleaned.includes('class="article-lead')) {
    cleaned = cleaned.replace(
      /<div class="article-lead[\s\S]*?(?=(?:<p class="lead|<p class="text|<blockquote|<section|<h2[^>]*class="[^"]*text-primary|<h2[^>]*class="[^"]*text-foreground|<div class="border-b[^>]*>\s*<h[23]))/i,
      ""
    );
  }

  // অবশিষ্ট অতিরিক্ত ড্যাংলিং ট্যাগ পরিষ্কার করা
  cleaned = cleaned.replace(/^(?:\s*<\/div>|\s*<\/span>|\s*<span>[^<]*<\/span>)+/gi, "");
  cleaned = cleaned.replace(/^\s*<div class="flex items-center gap-3[^"]*"[^>]*>[\s\S]*?<\/div>/gi, "");

  // ৩. Format 3: <!-- ইন্ট্রোডাকশন ব্যানার --> / <!-- ইন্ট্রোডাকশন ও কোর থিসিস কার্ড -->
  if (cleaned.includes("rounded-3xl border-2")) {
    cleaned = cleaned.replace(
      /(?:<!--\s*ইন্ট্রোডাকশন[^\n>]*-->\s*)?<div class="rounded-3xl border-2 border-primary\/20 bg-linear-to-br[^"]*"[^>]*>([\s\S]*?)<\/div>\s*(?=<(?:div|section|p|h2))/i,
      (match, inner) => {
        const thesisMatch = inner.match(/<p class="border-l-4 border-primary pl-4 sm:pl-6 py-1 italic font-medium[^"]*">([\s\S]*?)<\/p>/i);
        if (thesisMatch) {
          return `\n<div class="my-6">\n  <div class="p-5 sm:p-6 rounded-2xl bg-primary/5 border-l-4 border-primary text-base sm:text-lg italic font-medium text-foreground/90 shadow-xs leading-relaxed">\n    ${thesisMatch[1].trim()}\n  </div>\n</div>\n`;
        }
        return "";
      }
    );
  }

  // ৪. Any remaining <h1...> tag in the article body (article body should never have <h1>)
  if (cleaned.includes("<h1") || cleaned.includes("<H1")) {
    cleaned = cleaned.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (match, inner) => {
      const cleanH1 = normalize(inner);
      if (!cleanTitle || cleanH1.includes(cleanTitle.slice(0, 15)) || cleanTitle.includes(cleanH1.slice(0, 15)) || cleanH1.length > 30) {
        return ""; // It's a duplicate title header, remove it
      }
      return `<h2>${inner}</h2>`;
    });
  }

  // ৫. If plain text starts with # Title or ## Title matching the title
  if (cleaned.trimStart().startsWith("#")) {
    cleaned = cleaned.replace(/^\s*#{1,2}\s+[^\n]+\n+/m, (m) => {
      const line = m.replace(/^#+\s*/, "").trim();
      if (!cleanTitle || normalize(line).includes(cleanTitle.slice(0, 15))) {
        return "";
      }
      return m;
    });
  }

  // ৬. আর্টিকেলের শুরুতে থাকা রিডান্ডেন্ট মেটাডাটা প্যারাগ্রাফ বা ডুপ্লিকেট শিরোনাম দূর করা
  // (যেমন: <p>কুরআনিক</p>, <p>গবেষণা</p>, <p>লেখক: আলম এম.</p>, <p>শিরোনাম: ...</p>, <p>🟩 বিশেষ আলোচনা!</p> ইত্যাদি)
  const cleanStrHelper = (s: string) => (s || "").replace(/<[^>]+>/g, "").replace(/['‘’"“”`–—\-:\s#*🟩🌟📌✨🔴✦•]/g, "").trim().toLowerCase();
  const normTitle = cleanStrHelper(articleTitle || "");

  let maxIterations = 8;
  while (maxIterations-- > 0) {
    const trimmed = cleaned.trim();
    const blockMatch = trimmed.match(/^<(p|h1|h2|h3|blockquote|div)(?:\s+class="[^"]*")?[^>]*>([\s\S]*?)<\/\1>/i);
    if (!blockMatch) break;

    const fullBlock = blockMatch[0];
    const tagName = blockMatch[1].toLowerCase();
    const rawInner = blockMatch[2];
    const cleanText = rawInner.replace(/<[^>]+>/g, "").trim();
    const normText = cleanStrHelper(cleanText);

    if (!cleanText) {
      cleaned = trimmed.slice(fullBlock.length);
      continue;
    }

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

    const isAuthorResidue =
      cleanText.length < 60 &&
      (/^(?:লেখক|গবেষক|অনুবাদক)\s*[:ঃ]/i.test(cleanText) ||
        /^(?:—|–)\s*আলম\s*এম/i.test(cleanText) ||
        cleanText === "আলম এম." ||
        cleanText === "তাওফিক উসমানি" ||
        cleanText === "আব্দুর রহমান" ||
        cleanText === "এম. লিয়াকত" ||
        cleanText === "এআর প্রধান");

    const isDateResidue =
      cleanText.length < 50 &&
      /^\d{1,2}\s+(?:জানুয়ারি|ফেব্রুয়ারি|মার্চ|এপ্রিল|মে|জুন|জুলাই|আগস্ট|সেপ্টেম্বর|অক্টোবর|নভেম্বর|ডিসেম্বর)\s+\d{4}/i.test(cleanText);

    const hasTitlePrefix = /^(?:শিরোনাম|Title)\s*[:：]/i.test(cleanText);
    const matchesTitle =
      normTitle &&
      (normText === normTitle ||
        normTitle.includes(normText) ||
        (normText.length >= 12 && normTitle.startsWith(normText.slice(0, 12))) ||
        (normTitle.length >= 12 && normText.startsWith(normTitle.slice(0, 12))));

    const isRealSentence = cleanText.length > 80 && cleanText.includes("।") && !hasTitlePrefix;
    const isTitleDuplication = (hasTitlePrefix || tagName === "h1" || matchesTitle) && !isRealSentence;

    if (isBadgeResidue || isAuthorResidue || isDateResidue || isTitleDuplication) {
      cleaned = trimmed.slice(fullBlock.length);
      continue;
    }

    break;
  }

  // ৭. শুরুতে থাকা খালি div দূর করা
  cleaned = cleaned.replace(/^(\s*<div[^>]*>\s*<\/div>\s*)+/, "");

  return cleaned.trim();
}

/**
 * ব্লগার (Blogger), ফেসবুক বা ওয়ার্ডপ্রেস থেকে ইম্পোর্ট করা আন-ফরম্যাটেড বা স্টাইলযুক্ত পোস্টগুলোকে
 * একটি প্রমিত, পরিষ্কার রিচ-টেক্সট (Semantic Rich Text) ফরম্যাটে রূপান্তর করা।
 * এতে কোনো ছবি, কন্টেইনার স্টাইল, ক্ষতিকর ফেসবুক ক্লাস বা ইনলাইন কালার থাকবে না।
 */
// Regex for detecting Arabic script
const ARABIC_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

function isArabicLine(str: string): boolean {
  const trimmed = str.trim();
  // যদি কোনো লিস্ট মার্কার, বুলেট পয়েন্ট বা শব্দার্থের ক্রমিক নম্বর দিয়ে শুরু হয়
  if (/^[০-৯\d]+[\.\)\-]|^[-•*]\s+/.test(trimmed)) return false;
  // যদি ইংরেজি বর্ণ বা ট্রান্সলিটারেশন থাকে এবং দৈর্ঘ্য অপেক্ষাকৃত কম হয়
  if (/[a-zA-Z]/.test(trimmed) && trimmed.length < 80) return false;
  // যদি ড্যাশ দিয়ে শব্দার্থ বা অনুবাদ নির্দেশ করে (যেমন: أَشْرَقَتْ (ashraqat) — আলোকিত হবে)
  if (/[—–-]/.test(trimmed) && trimmed.length < 60) return false;

  const clean = trimmed.replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g, "");
  const words = trimmed.split(/\s+/).filter(Boolean);
  // অন্তত ১৫টি আরবি হরফ এবং অন্তত ২টি শব্দ থাকতে হবে, যা একটি পূর্ণ কুরআনিক আয়াতের সাধারণ বৈশিষ্ট্য
  return clean.length >= 15 && words.length >= 2 && clean.length > trimmed.length * 0.35;
}

function isSurahCitation(str: string): boolean {
  return (
    /(?:সূরা|সুরা|সুরাহ)\s+([^\n\r,:(]+)(?:\s*\(?\s*(\d+)\s*\)?)?\s*[,:।]?\s*(?:আয়াত|আয়াত|আয়াতসমূহ|ভার্স|verse)?\s*(\d+(?:[-–—:]\d+)?)/i.test(str) ||
    /^(?:সূরা|সুরা)\s+[\u0980-\u09FF\w\s‘’-]+(?:\s*\d+[:：]\d+)?/i.test(str) ||
    /^\s*আয়াত\s*[\d০-৯]+[:：][\d০-৯]+/i.test(str)
  );
}

function cleanLineText(text: string): string {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E]/g, "")
    .trim();
}

/**
 * ব্লগার (Blogger), ফেসবুক বা ওয়ার্ডপ্রেস থেকে ইম্পোর্ট করা আন-ফরম্যাটেড বা স্টাইলযুক্ত পোস্টগুলোকে
 * একটি প্রমিত, আকর্ষণীয় কুরআনিক রিচ-টেক্সট (Semantic Quranic Rich Text) ফরম্যাটে রূপান্তর করা।
 * এতে কোনো ছবি, কন্টেইনার স্টাইল, ক্ষতিকর ফেসবুক ক্লাস বা ইনলাইন কালার থাকবে না।
 */
export function cleanBloggerImportToRichText(rawHtml: string): string {
  if (!rawHtml || typeof rawHtml !== "string") return "";

  let html = rawHtml;

  // ১. ডকটাইপ, html, head, meta ইত্যাদি ট্যাগ সরানো
  html = html.replace(/<!DOCTYPE[^>]*>/gi, "");
  html = html.replace(/<\/?(?:html|head|body|meta|title)[^>]*>/gi, "");

  // ২. ইনলাইন <style> এবং <script> ব্লক সম্পূর্ণ মুছে ফেলা
  html = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

  // ৩. এইচটিএমএল কমেন্ট মুছে ফেলা
  html = html.replace(/<!--[\s\S]*?-->/g, "");

  // ৪. সব ধরনের ইমেজ ও ইমেজ কন্টেইনার সম্পূর্ণ অপসারণ
  html = stripArticleImages(html);

  // ৫. যদি ইতোমধ্যে কাস্টম রিচ কুরআনিক স্ট্রাকচার থাকে, শুধু ছবি ও স্টাইল ক্লিন করে সরাসরি রিটার্ন
  if (
    html.includes("<table") ||
    html.includes("<!-- আয়াত কার্ড") ||
    (html.includes("<section") && html.includes("<h2")) ||
    (html.includes("space-y-") && html.includes("<h2")) ||
    (html.includes("grid-cols-") && html.includes("<h2")) ||
    (html.includes("font-arabic") && (html.includes("bg-secondary") || html.includes("bg-card")) && html.includes("<h2"))
  ) {
    html = html.replace(/style="[^"]*background-color:\s*white[^"]*"/gi, "");
    return html.trim();
  }

  // ৬. ফেসবুক / ব্লগার ট্যাগসমূহকে লাইনে রূপান্তর
  html = html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/div>/gi, "\n\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<\/?(?:b|strong)\b[^>]*>/gi, "**")
    .replace(/<\/?(?:i|em)\b[^>]*>/gi, "*");

  // বাকি ক্ষতিকর এইচটিএমএল ট্যাগ বাদ দিয়ে লাইন আলাদা করা
  html = html.replace(/<[^>]+>/g, " ");

  const rawLines = html
    .split(/\r?\n/)
    .map((l) => cleanLineText(l))
    .filter(Boolean);

  const outputBlocks: string[] = [];
  let currentList: string[] = [];

  const flushList = () => {
    if (currentList.length > 0) {
      const itemsHtml = currentList
        .map((item) => `<li class="leading-relaxed">${formatInlineText(item)}</li>`)
        .join("\n    ");
      outputBlocks.push(`
<ul class="list-disc pl-6 space-y-2 my-4 text-base sm:text-lg font-serif text-foreground/90">
    ${itemsHtml}
</ul>`.trim());
      currentList = [];
    }
  };

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];

    // লিস্ট আইটেম চেক (- item, • item, * item, ১) item)
    if (/^[-•*]\s+/.test(line) || /^[০-৯\d]+\)\s+/.test(line)) {
      const cleanItem = line.replace(/^[-•*]\s+/, "").replace(/^[০-৯\d]+\)\s+/, "");
      currentList.push(cleanItem);
      continue;
    } else {
      flushList();
    }

    // সুরার উদ্ধৃতি + আরবি আয়াত (কুরআনিক আয়াত কার্ড)
    if (isSurahCitation(line) && i + 1 < rawLines.length) {
      let arabicText = "";
      let transliteration = "";
      let translationText = "";
      let advance = 0;

      const line1 = rawLines[i + 1] || "";
      const line2 = rawLines[i + 2] || "";
      const line3 = rawLines[i + 3] || "";
      const line4 = rawLines[i + 4] || "";

      if (isArabicLine(line1)) {
        arabicText = line1;
        advance = 1;

        // Check line2 for transliteration or translation
        const isTranslitHeader = /^(?:Transliteration|উচ্চারণ)\s*[:：]?\s*$/i.test(line2);
        const hasTranslitPrefix = /^(?:Transliteration|উচ্চারণ)\s*[:：]\s*.+/i.test(line2);

        if (isTranslitHeader && line3 && !isSurahCitation(line3) && !/^[১-৯\d]+\./.test(line3)) {
          transliteration = line3;
          advance = 3;
          if (line4 && !isSurahCitation(line4) && !/^[১-৯\d]+\./.test(line4)) {
            const isTransHeader = /^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(line4);
            if (isTransHeader && rawLines[i + 5]) {
              translationText = rawLines[i + 5];
              advance = 5;
            } else {
              translationText = line4;
              advance = 4;
            }
          }
        } else if (hasTranslitPrefix) {
          transliteration = line2.replace(/^(?:Transliteration|উচ্চারণ)\s*[:：]\s*/i, "");
          advance = 2;
          if (line3 && !isSurahCitation(line3) && !/^[১-৯\d]+\./.test(line3)) {
            const isTransHeader = /^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(line3);
            if (isTransHeader && line4) {
              translationText = line4;
              advance = 4;
            } else {
              translationText = line3;
              advance = 3;
            }
          }
        } else if (/^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(line2) && line3) {
          translationText = line3;
          advance = 3;
        } else if (line2 && !isSurahCitation(line2) && !/^[১-৯\d]+\./.test(line2)) {
          translationText = line2;
          advance = 2;
        }
      } else if (line2 && isArabicLine(line2)) {
        transliteration = line1.replace(/^(?:Transliteration|উচ্চারণ)\s*[:：]\s*/i, "");
        arabicText = line2;
        advance = 2;

        if (line3 && !isSurahCitation(line3) && !/^[১-৯\d]+\./.test(line3)) {
          const isTransHeader = /^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(line3);
          if (isTransHeader && line4) {
            translationText = line4;
            advance = 4;
          } else {
            translationText = line3;
            advance = 3;
          }
        }
      }

      if (arabicText) {
        i += advance;
        const cleanTranslit = transliteration
          .replace(/^(?:Transliteration|উচ্চারণ)\s*[:：]?\s*/i, "")
          .trim();
        const isArtho = /^(?:অর্থ|বঙ্গানুবাদ)\s*[:：]?\s*/i.test(translationText);
        const cleanTrans = translationText
          .replace(/^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*/i, "")
          .trim();
        const transLabel = isArtho ? "অর্থ" : "অনুবাদ";

        outputBlocks.push(`
<div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
  <div class="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-primary">
    <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
    ${line.replace(/^[✓❌\-•\s]+/, "")}
  </div>

  <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2 select-all" dir="rtl">
    ${arabicText.replace(/^[>&;]+\s*/, "")}
  </p>
  ${cleanTranslit ? `
  <div class="border-t border-border/40 pt-2">
    <p class="text-xs sm:text-sm text-muted-foreground italic font-sans">
      <strong class="not-italic text-foreground/80">Transliteration:</strong> ${formatInlineText(cleanTranslit)}
    </p>
  </div>` : ""}
  ${cleanTrans ? `
  <div class="border-t border-border/80 pt-4 space-y-2">
    <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed">
      <strong>${transLabel}:</strong> ${formatInlineText(cleanTrans)}
    </p>
  </div>` : ""}
</div>`.trim());
        continue;
      }
    }

    // একক আরবি আয়াত (কুরআনিক আয়াত কার্ড)
    if (isArabicLine(line)) {
      outputBlocks.push(`
<div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
  <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2 select-all" dir="rtl">
    ${line.replace(/^[>&;]+\s*/, "")}
  </p>
</div>`.trim());
      continue;
    }

    // প্রধান অধ্যায় হেডিং (১., ২., ৩. ইত্যাদি অথবা জাহেরি অর্থ/বাতিনী অর্থ/সারমর্ম)
    const sectionMatch = line.match(/^([১-৯\d]{1,2}[\.\/\-]\s*|\[[১-৯\d]{1,2}\]\s*|\([১-৯\d]{1,2}\)\s*)(.+)$/);
    const keywordHeaderMatch = line.match(/^(জাহেরি অর্থ|বাতিনী অর্থ|সারমর্ম|মূল বিষয়বস্তু|ঐতিহাসিক পটভূমি|কুরআনিক দর্শন|শব্দার্থ ও বিশ্লেষণ|পটভূমি ও শানে নুজুল)\s*[:：]?\s*(.*)$/i);

    if (sectionMatch && sectionMatch[2].length < 120 && !sectionMatch[2].includes("</")) {
      outputBlocks.push(`
<section class="my-8 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
      <span class="inline-block size-2.5 rounded-full bg-primary"></span>
      <span>${formatInlineText(sectionMatch[1] + sectionMatch[2])}</span>
    </h2>
  </div>
</section>`.trim());
      continue;
    }

    if (keywordHeaderMatch) {
      outputBlocks.push(`
<section class="my-8 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
      <span class="inline-block size-2.5 rounded-full bg-primary"></span>
      <span>${formatInlineText(keywordHeaderMatch[1] + (keywordHeaderMatch[2] ? ": " + keywordHeaderMatch[2] : ""))}</span>
    </h2>
  </div>
</section>`.trim());
      continue;
    }

    // উপ-শিরোনাম (ক., খ., গ., ঘ. ইত্যাদি)
    const subMatch = line.match(/^([ক-হa-d][\.\/\-]\s*|\([ক-হa-d]\)\s*)(.+)$/);
    if (subMatch && subMatch[2].length < 120 && !subMatch[2].includes("</")) {
      outputBlocks.push(`
<div class="p-5 sm:p-6 rounded-xl border border-border/60 bg-muted/20 space-y-2 my-4">
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground/95 flex items-center gap-2">
    <span class="inline-block size-2 rounded-full bg-primary/70"></span>
    <span>${formatInlineText(subMatch[1] + subMatch[2])}</span>
  </h3>
</div>`.trim());
      continue;
    }

    // সারসংক্ষেপ ও সতর্কবার্তা কলআউট (💡, সংক্ষেপে, সারসংক্ষেপ, নোট, ❌, ইত্যাদি)
    const calloutMatch = line.match(/^(?:💡\s*|সংক্ষেপে\s*[-:：]|সারসংক্ষেপ\s*[-:：]|নোট\s*[-:：]|মূল শিক্ষা\s*[-:：]|উপসংহার\s*[-:：]|সতর্কতা\s*[-:：]|❌\s*)(.+)$/i);
    if (calloutMatch) {
      const isWarn = /^(?:সতর্কতা|❌)/i.test(line);
      outputBlocks.push(`
<div class="my-6 p-5 sm:p-6 rounded-xl ${isWarn ? "bg-amber-500/10 border-l-4 border-amber-500" : "bg-primary/10 border-l-4 border-primary"} space-y-2">
  <div class="flex items-center gap-2 ${isWarn ? "text-amber-600 dark:text-amber-400" : "text-primary"} font-bold text-base font-serif">
    <span>${isWarn ? "⚠️" : "💡"}</span>
    <span>${isWarn ? "সতর্কতা ও দিকনির্দেশনা" : "সারসংক্ষেপ ও মূল বার্তা"}</span>
  </div>
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ${formatInlineText(calloutMatch[1])}
  </p>
</div>`.trim());
      continue;
    }

    // সাধারণ প্যারাগ্রাফ
    outputBlocks.push(`
<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-3.5">
  ${formatInlineText(line)}
</p>`.trim());
  }

  flushList();

  return outputBlocks.join("\n\n").trim();
}

export function formatArticleContent(rawHtml: string, articleTitle?: string): string {
  if (!rawHtml || typeof rawHtml !== "string") return "";

  // ০. আর্টিকেলের বডি থেকে রিডান্ডেন্ট লেখক পরিচিতি ও ছবি সম্পূর্ণ ফিল্টার করা
  let text = stripRedundantAuthorCards(rawHtml);
  text = stripArticleImages(text);
  text = stripDuplicateTitleAndHeroCards(text, articleTitle);

  // ০.১. সনাক্তকরণ: পোস্টটি কি ইতোমধ্যে প্রমিত রিচ-টেক্সট (Semantic Rich Text) নাকি আন-ফরম্যাটেড ব্লগার/ফেসবুক ইম্পোর্ট?
  const isAlreadyRich =
    text.includes("<table") ||
    text.includes("<table ") ||
    (text.includes("<section") && text.includes("<h2")) ||
    text.includes("space-y-") ||
    text.includes("<!-- আয়াত কার্ড") ||
    text.includes("grid-cols-") ||
    (text.includes("font-arabic") && (text.includes("bg-secondary") || text.includes("bg-card"))) ||
    (text.includes("<div") && text.includes("<h2") && (text.includes("rounded-") || text.includes("border"))) ||
    (text.includes("text-foreground/90") && (text.includes("my-3.5") || text.includes("my-6") || text.includes("leading-relaxed"))) ||
    text.includes("bg-secondary/50") ||
    text.includes("bg-primary/5") ||
    text.includes("bg-primary/10") ||
    text.includes('<ul class="list-disc');

  const hasBloggerJunk =
    text.includes("<style") ||
    text.includes("<!DOCTYPE") ||
    text.includes('class="separator"') ||
    /class="[^"]*(?:xdj266r|html-h[1-6]|separator)/i.test(text) ||
    /background-color:\s*white|font-family:/i.test(text);

  if (!isAlreadyRich || hasBloggerJunk) {
    text = cleanBloggerImportToRichText(text);
  }

  // ১. জিরো-উইডথ ও অদৃশ্য ক্ষতিকর চিহ্ন দূর করা
  if (/[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E\u00A0]/.test(text)) {
    text = text
      .replace(/[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E]/g, "")
      .replace(/\u00A0/g, " ");
  }

  // ২. যদি টেক্সটটি প্লেইন টেক্সট বা পিওর মার্কডাউন হয় (কোনো HTML ট্যাগ ছাড়া)
  if (!text.includes("<p") && !text.includes("<div") && !text.includes("<blockquote") && !text.includes("<h")) {
    const rawBlocks = text.split(/\r?\n\r?\n+/);
    const htmlBlocks: string[] = [];

    for (let block of rawBlocks) {
      block = block.trim();
      if (!block) continue;

      const lines = block.split(/\r?\n/);

      // প্রথম লাইন হেডিং কিনা চেক করা
      const firstLine = lines[0].trim();
      let headingLevel = 0;
      if (firstLine.startsWith("### ")) headingLevel = 3;
      else if (firstLine.startsWith("## ")) headingLevel = 2;
      else if (firstLine.startsWith("# ")) headingLevel = 1;

      if (headingLevel > 0) {
        const headingText = firstLine.replace(/^#{1,3}\s+/, "");
        htmlBlocks.push(`<h${headingLevel}>${formatInlineText(headingText)}</h${headingLevel}>`);
        const remainingLines = lines.slice(1).map((l) => l.trim()).filter(Boolean);
        if (remainingLines.length > 0) {
          htmlBlocks.push(`<p>${remainingLines.map(formatInlineText).join("<br>")}</p>`);
        }
        continue;
      }

      // ব্লককোট হ্যান্ডলিং (> "...")
      if (block.startsWith(">") || block.startsWith("&gt;")) {
        const quoteLines = lines
          .map((l) => formatInlineText(l.replace(/^(?:&gt;|>)\s*/, "").trim()))
          .filter(Boolean)
          .join("<br>");
        htmlBlocks.push(`<blockquote><p>${quoteLines}</p></blockquote>`);
        continue;
      }

      // লিস্ট হ্যান্ডলিং (- আইটেম বা * আইটেম)
      if (/^[-*•]\s+/.test(firstLine)) {
        const items = lines
          .map((l) => l.replace(/^[-*•]\s+/, "").trim())
          .filter(Boolean)
          .map((l) => `<li>${formatInlineText(l)}</li>`)
          .join("");
        htmlBlocks.push(`<ul>${items}</ul>`);
        continue;
      }

      // সাধারণ প্যারাগ্রাফ
      const linesFormatted = lines
        .map((l) => formatInlineText(l.trim()))
        .join("<br>");
      htmlBlocks.push(`<p>${linesFormatted}</p>`);
    }

    return sanitizeHtmlContent(htmlBlocks.join(""));
  }

  // ৩. যদি টেক্সটের ভেতরে HTML থাকে কিন্তু আন-পার্সড মার্কডাউন চিহ্ন থাকে
  let html = text;
  let hasNewHeadingFromMarkdown = false;
  if (html.includes("<p>")) {
    if (html.includes("#")) {
      hasNewHeadingFromMarkdown = html.includes("<p>#") || html.includes("<p> #");
      html = html
        .replace(/<p>\s*###\s+([\s\S]*?)<\/p>/gi, "<h3>$1</h3>")
        .replace(/<p>\s*##\s+([\s\S]*?)<\/p>/gi, "<h2>$1</h2>")
        .replace(/<p>\s*#\s+([\s\S]*?)<\/p>/gi, "<h1>$1</h1>");
    }
    if (html.includes(">") || html.includes("&gt;")) {
      html = html.replace(/<p>\s*(?:&gt;|>)\s*([\s\S]*?)<\/p>/gi, "<blockquote><p>$1</p></blockquote>");
    }
    if (html.includes("-") || html.includes("*") || html.includes("•")) {
      html = html.replace(/<p>\s*[-*•]\s+([\s\S]*?)<\/p>/gi, "<ul><li>$1</li></ul>");
      if (html.includes("</ul>")) {
        html = html.replace(/<\/ul>\s*<ul>/gi, "");
      }
    }
  }

  // **bold** ও *italic* রূপান্তর (ট্যাগের ভেতরের URL অক্ষত রেখে শুধু টেক্সট নোডে কার্যকর)
  html = safeFormatInlineTextInHtml(html);

  // যেকোনো অবশিষ্ট ডুপ্লিকেট শিরোনাম বা ব্যাজ রেজ্যিডিও দূর করা (শুধু প্রয়োজনে)
  if (hasNewHeadingFromMarkdown) {
    html = stripDuplicateTitleAndHeroCards(html, articleTitle);
  }

  return sanitizeHtmlContent(html);
}

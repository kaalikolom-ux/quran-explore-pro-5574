import { sanitizeHtmlContent } from "./sanitizer";

/**
 * ফেসবুক, ওয়ার্ড, চ্যাটজিপিটি বা নোটপ্যাড থেকে কপি করা মার্কডাউন টেক্সট
 * (**bold**, *italic*, > blockquote) এবং আন-পার্সড HTML কে ক্লিন ও সুন্দর ফরম্যাটেড HTML-এ রূপান্তর
 * এবং ক্ষতিকর স্ক্রিপ্ট (XSS, onload/onerror) সম্পূর্ণ স্যানিটাইজ করা
 */

function formatInlineText(str: string): string {
  return str
    // **bold** বা __bold__ (অনুবাদক কর্তৃক ইনসার্ট করা স্পেস সহ: ** text **)
    .replace(/\*\*\s*([\s\S]*?)\s*\*\*/g, "<strong>$1</strong>")
    .replace(/\*\s+\*\s*([\s\S]*?)\s*\*\s+\*/g, "<strong>$1</strong>")
    .replace(/__\s*([\s\S]*?)\s*__/g, "<strong>$1</strong>")
    // *italic* বা _italic_
    .replace(/(^|[^*])\*\s*([^*\n\r]+?)\s*\*([^*]|$)/g, "$1<em>$2</em>$3")
    .replace(/(^|[^_])_\s*([^_\n\r]+?)\s*_([^_]|$)/g, "$1<em>$2</em>$3")
    // [text](url) -> <a>
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary underline">$1</a>');
}

/**
 * HTML ট্যাগের বাইরের টেক্সট নোডে নিরাপদে ইনলাইন মার্কডাউন (bold, italic) প্রয়োগ করা,
 * যাতে <img>, <a> এর src/href লিঙ্ক ও অ্যাট্রিবিউট সুরক্ষিত থাকে।
 */
function safeFormatInlineTextInHtml(html: string): string {
  return html
    .split(/(<[^>]+>)/g)
    .map((part) => {
      if (part.startsWith("<") && part.endsWith(">")) {
        return part;
      }
      return formatInlineText(part);
    })
    .join("");
}

/**
 * পোস্টের ভেতরে থাকা ডুপ্লিকেট/রিডান্ডেন্ট লেখক পরিচিতি কার্ড, সিগনেচার ও অথর ব্যাজ ফিল্টার করা।
 * পোস্টের শেষে অলরেডি অফিশিয়াল ডায়নামিক অথর প্রোফাইল কম্পোনেন্ট প্রদর্শিত হয়।
 */
export function stripRedundantAuthorCards(html: string): string {
  if (!html || typeof html !== "string") return "";

  let cleaned = html;

  // ১. "Author Note & Signature Card" ব্লক (i_am_alam.webp / আলম এম. (Alam M) / কুরআন অন্বেষা)
  cleaned = cleaned.replace(
    /(?:<!--\s*Author Note[^\n>]*-->\s*)?<div[^>]*class="[^"]*(?:bg-card|bg-muted)[^"]*"[^>]*>[\s\S]*?(?:i_am_alam\.webp|গবেষক ও লেখক,\s*কুরআন অন্বেষা)[\s\S]*?চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে[\s\S]*?<\/p>\s*<\/div>/gi,
    ""
  );

  // ২. "Author Signature Badge" ব্লক (<span>আলম</span> / গবেষক ও লেখক / নিবন্ধ বিভাগ)
  cleaned = cleaned.replace(
    /(?:<!--\s*Author Signature[^\n>]*-->\s*)?<div[^>]*class="[^"]*(?:bg-card|bg-muted)[^"]*"[^>]*>[\s\S]*?(?:<span>আলম<\/span>|গবেষক ও লেখক)[\s\S]*?নিবন্ধ বিভাগ[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/gi,
    ""
  );

  // ৩. "✍️ লেখক ও গবেষক:" পিল ব্যাজ ব্লক
  cleaned = cleaned.replace(
    /<div[^>]*class="[^"]*(?:pt-[0-9]+|flex\s+justify-center)[^"]*"[^>]*>\s*<div[^>]*class="[^"]*inline-flex\s+items-center[^"]*"[^>]*>[\s\S]*?✍️\s*লেখক ও গবেষক:[\s\S]*?<\/div>\s*<\/div>/gi,
    ""
  );

  // ৪. ট্রেইলিং সাইন-অফ "— আলম এম." বক্স
  cleaned = cleaned.replace(
    /<div[^>]*class="[^"]*border-primary\/20[^"]*"[^>]*>\s*—\s*আলম এম\.[\s\S]*?<\/div>/gi,
    ""
  );

  // ৫. অতিরিক্ত কমেন্ট ট্যাগ দূর করা
  cleaned = cleaned.replace(/<!--\s*Author Note[^\n>]*-->/gi, "");
  cleaned = cleaned.replace(/<!--\s*Author Signature[^\n>]*-->/gi, "");

  return cleaned;
}

/**
 * আর্টিকেলের ভেতর থেকে অপ্রয়োজনীয় ছবি (Blogger images, img tags, linked image wrappers) সম্পূর্ণ দূর করা
 */
export function stripArticleImages(html: string): string {
  if (!html || typeof html !== "string") return "";

  let cleaned = html;

  // ১. ব্লগারে যুক্ত করা ছবির সেপারেটর কন্টেইনার (<div class="separator">...<img ...>...</div>)
  cleaned = cleaned.replace(/<div[^>]*class="[^"]*separator[^"]*"[^>]*>[\s\S]*?<\/div>/gi, (match) => {
    return /<img\b/i.test(match) ? "" : match;
  });

  // ২. লিঙ্কে মোড়ানো ছবি (<a ...><img ...></a>)
  cleaned = cleaned.replace(/<a[^>]*>[\s\S]*?<img[^>]*>[\s\S]*?<\/a>/gi, "");

  // ৩. সাধারণ যেকোনো <img> ট্যাগ
  cleaned = cleaned.replace(/<img\b[^>]*\/?>/gi, "");

  // ৪. মার্কডাউন ছবি: ![alt](url)
  cleaned = cleaned.replace(/!\[[^\]]*\]\([^)]+\)/gi, "");

  // ৫. ইমেজ লিঙ্কের অবশিষ্টাংশ বা টেক্সটবিহীন খালি <a> ট্যাগ
  cleaned = cleaned.replace(/<a\b[^>]*href="[^"]*(?:\.(?:jpe?g|png|webp|gif|svg)|googleusercontent\.com|blogspot\.com)[^"]*"[^>]*>\s*(?:https?:\/\/[^\s<]+)?\s*<\/a>/gi, "");
  cleaned = cleaned.replace(/<a\b[^>]*>\s*<\/a>/gi, "");

  // ৬. ছবি সরানোর পর খালি হয়ে যাওয়া <p></p> বা অতিরিক্ত <br>
  cleaned = cleaned.replace(/<p>\s*(?:<br\s*\/?>)?\s*<\/p>/gi, "");

  return cleaned;
}

/**
 * ব্লগার (Blogger), ফেসবুক বা ওয়ার্ডপ্রেস থেকে ইম্পোর্ট করা আন-ফরম্যাটেড বা স্টাইলযুক্ত পোস্টগুলোকে
 * একটি প্রমিত, পরিষ্কার রিচ-টেক্সট (Semantic Rich Text) ফরম্যাটে রূপান্তর করা।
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

  // ৫. ফেসবুক / ব্লগার থেকে কপি হওয়া টক্সিক ক্লাস ও ইনলাইন স্টাইল ক্লিন করা
  html = html.replace(/<([a-zA-Z0-9]+)([^>]*)>/gi, (match, tagName, attrs) => {
    const tag = tagName.toLowerCase();

    if (tag === "font" || tag === "center") return "";

    let keepAttrs = "";

    // আরবি বা ডান-থেকে-বাম পাঠের জন্য dir="rtl" সংরক্ষণ
    if (/dir=["']?rtl["']?/i.test(attrs) || /arabic|quran/i.test(attrs)) {
      keepAttrs += ' dir="rtl"';
    }

    // হাইপারলিঙ্ক হ্যান্ডলিং: কেবল বৈধ ওয়েব লিঙ্ক রাখা, ইমেজের লিঙ্ক নয়
    if (tag === "a") {
      const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
      if (hrefMatch) {
        const href = hrefMatch[1];
        if (
          !/\.(?:jpe?g|png|webp|gif|svg|bmp)(?:\?[^"']*)?$/i.test(href) &&
          !href.includes("blogger.googleusercontent.com") &&
          !href.includes("bp.blogspot.com")
        ) {
          keepAttrs += ` href="${href}" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline font-medium"`;
        }
      }
    }

    // টেবিল সেল হ্যান্ডলিং: colspan / rowspan রাখা
    if (tag === "th" || tag === "td") {
      const colspan = attrs.match(/colspan=["']([0-9]+)["']/i);
      const rowspan = attrs.match(/rowspan=["']([0-9]+)["']/i);
      if (colspan) keepAttrs += ` colspan="${colspan[1]}"`;
      if (rowspan) keepAttrs += ` rowspan="${rowspan[1]}"`;
    }

    // ব্লককোট ট্যাগের ক্ষেত্রে প্রমিত স্টাইলিং ক্লাস রাখা
    if (tag === "blockquote") {
      keepAttrs += ' class="border-l-4 border-primary/60 pl-4 py-1 italic my-4 text-foreground/90 font-serif"';
    }

    return `<${tag}${keepAttrs}>`;
  });

  html = html.replace(/<\/(?:font|center)>/gi, "");

  // ৬. অর্থহীন <span> ট্যাগ আনর‍্যাপ করা
  for (let i = 0; i < 3; i++) {
    html = html.replace(/<span\s*>([\s\S]*?)<\/span>/gi, "$1");
    html = html.replace(/<span>([\s\S]*?)<\/span>/gi, "$1");
  }

  // ৭. খালি <div> গুলোকে প্যারাগ্রাফে রূপান্তর বা আনর‍্যাপ করা
  html = html.replace(/<div>([\s\S]*?)<\/div>/gi, (match, inner) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    if (/^<(?:p|h[1-6]|ul|ol|blockquote|table|hr)\b/i.test(trimmed)) {
      return inner;
    }
    return `<p>${inner}</p>`;
  });

  // ৮. অতিরিক্ত ও খালি প্যারাগ্রাফ/ট্যাগ ক্লিন করা
  html = html.replace(/<p\b[^>]*>\s*(?:&nbsp;|<br\s*\/?>)*\s*<\/p>/gi, "");
  html = html.replace(/<a\b[^>]*>\s*<\/a>/gi, "");

  // ৯. অতিরিক্ত ফাঁকা <br> কে প্যারাগ্রাফে রূপান্তর
  html = html.replace(/(?:<br\s*\/?>\s*){2,}/gi, "</p><p>");

  // ১০. শুরুর বা শেষের খালি <br> বা খালি <p> বাদ দেওয়া
  html = html.replace(/^(?:\s*<br\s*\/?>|\s*<p>\s*<\/p>)+/gi, "");
  html = html.replace(/(?:\s*<br\s*\/?>|\s*<p>\s*<\/p>)+$/gi, "");

  return html.trim();
}

export function formatArticleContent(rawHtml: string): string {
  if (!rawHtml || typeof rawHtml !== "string") return "";

  // ০. আর্টিকেলের বডি থেকে রিডান্ডেন্ট লেখক পরিচিতি ও ছবি সম্পূর্ণ ফিল্টার করা
  let text = stripRedundantAuthorCards(rawHtml);
  text = stripArticleImages(text);

  // ০.১. ব্লগার/ফেসবুক ইম্পোর্ট বা ইনলাইন স্টাইলযুক্ত পোস্টকে স্বয়ংক্রিয়ভাবে ক্লিন রিচ-টেক্সটে রূপান্তর
  if (
    text.includes("<style") ||
    text.includes("<!DOCTYPE") ||
    text.includes('class="separator"') ||
    /class="[^"]*(?:xdj266r|html-h[1-6]|separator)/i.test(text) ||
    /background-color:\s*white|font-family:/i.test(text)
  ) {
    text = cleanBloggerImportToRichText(text);
  }

  // ১. জিরো-উইডথ ও অদৃশ্য ক্ষতিকর চিহ্ন দূর করা
  text = text
    .replace(/[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E]/g, "")
    .replace(/\u00A0/g, " ");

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
  let html = text
    // হেডিং রূপান্তর (এমনকি প্যারাগ্রাফের ভেতরে থাকলেও)
    .replace(/<p>\s*###\s+([\s\S]*?)<\/p>/gi, "<h3>$1</h3>")
    .replace(/<p>\s*##\s+([\s\S]*?)<\/p>/gi, "<h2>$1</h2>")
    .replace(/<p>\s*#\s+([\s\S]*?)<\/p>/gi, "<h1>$1</h1>")
    // প্যারাগ্রাফের ভেতরে থাকা > বা &gt; কে blockquote এ রূপান্তর
    .replace(/<p>\s*(?:&gt;|>)\s*([\s\S]*?)<\/p>/gi, "<blockquote><p>$1</p></blockquote>")
    // লিস্ট আইটেম রূপান্তর: <p>- item</p> বা <p>* item</p>
    .replace(/<p>\s*[-*•]\s+([\s\S]*?)<\/p>/gi, "<ul><li>$1</li></ul>")
    // ধারাবাহিক <ul> ট্যাগ মার্জ করা
    .replace(/<\/ul>\s*<ul>/gi, "");

  // **bold** ও *italic* রূপান্তর (ট্যাগের ভেতরের URL অক্ষত রেখে শুধু টেক্সট নোডে কার্যকর)
  html = safeFormatInlineTextInHtml(html);

  return sanitizeHtmlContent(html);
}

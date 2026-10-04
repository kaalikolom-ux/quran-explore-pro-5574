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

export function formatArticleContent(rawHtml: string): string {
  if (!rawHtml || typeof rawHtml !== "string") return "";

  // ১. জিরো-উইডথ ও অদৃশ্য ক্ষতিকর চিহ্ন দূর করা
  let text = rawHtml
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

  // **bold** ও *italic* রূপান্তর
  html = formatInlineText(html);

  return sanitizeHtmlContent(html);
}

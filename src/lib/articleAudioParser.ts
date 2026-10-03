// src/lib/articleAudioParser.ts
/**
 * Utility to extract clean, voice-friendly reading chunks from article HTML content
 * for the AI Audio Reader (Web Speech API).
 */

function stripHtml(html: string): string {
  if (!html) return "";
  // Strip script, style, svg tags and their content
  let clean = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, " ");
  clean = clean.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, " ");
  clean = clean.replace(/<svg\b[^<]*(?:(?!<\/svg>)<[^<]*)*<\/svg>/gi, " ");
  // Replace br and p closings with newlines
  clean = clean.replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|li|tr|blockquote)>/gi, "\n");
  clean = clean.replace(/<(br|hr)\s*\/?>/gi, "\n");
  // Remove all other HTML tags
  clean = clean.replace(/<[^>]+>/g, " ");
  // Decode common HTML entities
  clean = clean
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–");

  // Remove multiple spaces and empty lines
  return clean.replace(/[ \t]+/g, " ").trim();
}

/**
 * Splits text into natural sentence-sized audio chunks (<= 180 chars)
 * to avoid browser SpeechSynthesis length limits and voice cutoff bugs.
 */
function splitIntoSentences(text: string): string[] {
  if (!text) return [];
  // Split on Bengali and English sentence delimiters
  const rawParts = text.split(/(?<=[।?!.\n])\s+/);
  const chunks: string[] = [];
  let current = "";

  for (const part of rawParts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    // Skip purely numeric, symbols, or unpronounceable markers
    if (/^[—–\-–\s•*#=_~|<>]+$/.test(trimmed)) continue;

    if (current && (current.length + trimmed.length > 180)) {
      chunks.push(current.trim());
      current = trimmed;
    } else {
      current = current ? `${current} ${trimmed}` : trimmed;
    }
  }

  if (current.trim()) {
    chunks.push(current.trim());
  }

  return chunks;
}

/**
 * Parses article data into an ordered list of speech-ready text chunks.
 */
export function extractReadableArticleChunks(
  title?: string | null,
  excerpt?: string | null,
  htmlContent?: string | null,
  lang: "bn" | "en" = "bn"
): string[] {
  const allChunks: string[] = [];

  // 1. Title chunk
  if (title && title.trim()) {
    const prefix = lang === "en" ? "Article title: " : "নিবন্ধের শিরোনাম: ";
    allChunks.push(`${prefix}${title.trim()}`);
  }

  // 2. Excerpt chunk
  if (excerpt && excerpt.trim()) {
    const cleanExcerpt = stripHtml(excerpt);
    if (cleanExcerpt) {
      const excerptSentences = splitIntoSentences(cleanExcerpt);
      allChunks.push(...excerptSentences);
    }
  }

  // 3. Body content chunks
  if (htmlContent && htmlContent.trim()) {
    // If running in browser with DOMParser, do intelligent extraction
    if (typeof window !== "undefined" && typeof DOMParser !== "undefined") {
      try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlContent, "text/html");

        // Remove hidden/disclaimer/script/style elements
        doc.querySelectorAll("script, style, svg, .sr-only, [aria-hidden='true']").forEach((el) => el.remove());

        // Extract headings, blockquotes, paragraphs, and lists in document order
        const contentElements = doc.body.querySelectorAll("h1, h2, h3, h4, p, blockquote, li");
        
        contentElements.forEach((el) => {
          // If the element has an Ayah card, prefer translation over raw untranscribed text
          const clone = el.cloneNode(true) as HTMLElement;
          
          // If paragraph is inside another parsed container, avoid duplicate text
          if (el.parentElement && ["BLOCKQUOTE", "LI"].includes(el.parentElement.tagName)) {
            return;
          }

          let text = clone.textContent || "";
          text = text.replace(/[ \t\n]+/g, " ").trim();

          // Skip if empty or contains only non-speech characters
          if (!text || text.length < 3 || /^[—–\-–\s•*#=_~|<>]+$/.test(text)) {
            return;
          }

          const sentences = splitIntoSentences(text);
          allChunks.push(...sentences);
        });

        if (allChunks.length > 2) {
          return allChunks;
        }
      } catch (e) {
        // Fallback to regex parser below
      }
    }

    // Fallback: Regex text stripping
    const cleanText = stripHtml(htmlContent);
    const bodySentences = splitIntoSentences(cleanText);
    allChunks.push(...bodySentences);
  }

  return allChunks.filter((c) => c && c.length > 2);
}

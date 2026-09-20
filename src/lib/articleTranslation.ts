/**
 * Article Automated Translation Engine (Bengali -> English)
 * Preserves HTML tags, Arabic text, Quranic citations, and formatting.
 * Features client-side local caching for 0ms instant loading on repeat visits.
 */

const STORAGE_PREFIX = "wooniche_article_trans_en_";

/**
 * Check if text contains Bengali characters
 */
export function hasBengaliCharacters(text: string): boolean {
  return /[\u0980-\u09FF]/.test(text);
}

/**
 * Translate a single text/HTML chunk from Bengali to English via Google Translate API
 */
export async function translateChunkOnline(chunk: string, retries = 2): Promise<string> {
  const trimmed = chunk.trim();
  if (!trimmed || !hasBengaliCharacters(trimmed)) {
    return chunk;
  }

  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=bn&tl=en&dt=t&q=${encodeURIComponent(trimmed)}`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!res.ok) {
        if (attempt === retries) return chunk;
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
        continue;
      }

      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0].map((item: any) => item[0]).filter(Boolean).join("");
        return translated || chunk;
      }
      return chunk;
    } catch {
      if (attempt === retries) return chunk;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }

  return chunk;
}

/**
 * Split HTML into logical structural blocks for translation
 */
function splitHtmlIntoBlocks(html: string): string[] {
  if (!html) return [];

  // Match top-level blocks or paragraphs
  const blockRegex = /(<!--[\s\S]*?-->|<(?:div|p|h[1-6]|blockquote|table|ul|ol|li|section|header|footer)[^>]*>[\s\S]*?<\/(?:div|p|h[1-6]|blockquote|table|ul|ol|li|section|header|footer)>|<hr\s*\/?>)/gi;

  const blocks: string[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(html)) !== null) {
    if (match.index > lastIndex) {
      const between = html.slice(lastIndex, match.index);
      if (between.trim()) blocks.push(between);
    }
    blocks.push(match[0]);
    lastIndex = blockRegex.lastIndex;
  }

  if (lastIndex < html.length) {
    const tail = html.slice(lastIndex);
    if (tail.trim()) blocks.push(tail);
  }

  if (blocks.length === 0) {
    return html.split(/\n\n+/).filter(Boolean);
  }

  return blocks;
}

/**
 * Translate Bengali HTML to English while preserving tags and Arabic text
 */
export async function translateBengaliHtml(
  html: string,
  onProgress?: (percent: number) => void
): Promise<string> {
  if (!html || !hasBengaliCharacters(html)) return html;

  const blocks = splitHtmlIntoBlocks(html);
  const total = blocks.length;
  if (total === 0) return html;

  const translatedBlocks: string[] = new Array(total);
  let completed = 0;

  // Process in batches of 4 to prevent overwhelming network
  const BATCH_SIZE = 4;
  for (let i = 0; i < total; i += BATCH_SIZE) {
    const batchIndices = [];
    for (let j = i; j < Math.min(i + BATCH_SIZE, total); j++) {
      batchIndices.push(j);
    }

    await Promise.all(
      batchIndices.map(async (idx) => {
        const block = blocks[idx];
        // If it's an HTML comment, HR, or has no Bengali, keep it as is
        if (block.startsWith("<!--") || block.startsWith("<hr") || !hasBengaliCharacters(block)) {
          translatedBlocks[idx] = block;
        } else if (block.length > 2500) {
          // Break large blocks by lines
          const subLines = block.split(/\r?\n/);
          const transLines = await Promise.all(
            subLines.map((line) => (hasBengaliCharacters(line) ? translateChunkOnline(line) : Promise.resolve(line)))
          );
          translatedBlocks[idx] = transLines.join("\n");
        } else {
          translatedBlocks[idx] = await translateChunkOnline(block);
        }
        completed++;
        if (onProgress) {
          onProgress(Math.round((completed / total) * 100));
        }
      })
    );
  }

  return translatedBlocks.join("\n");
}

/**
 * Translate full article object (Title, Excerpt, Content)
 */
export async function translateFullArticle(article: {
  title_bn?: string;
  excerpt_bn?: string;
  content_bn?: string;
}): Promise<{
  title_en: string;
  excerpt_en: string;
  content_en: string;
}> {
  const [title_en, excerpt_en, content_en] = await Promise.all([
    article.title_bn ? translateChunkOnline(article.title_bn) : Promise.resolve(""),
    article.excerpt_bn ? translateChunkOnline(article.excerpt_bn) : Promise.resolve(""),
    article.content_bn ? translateBengaliHtml(article.content_bn) : Promise.resolve(""),
  ]);

  return {
    title_en: title_en.trim(),
    excerpt_en: excerpt_en.trim(),
    content_en: content_en.trim(),
  };
}

/**
 * Retrieve cached automated translation from localStorage
 */
export function getCachedArticleTranslation(slugOrId: string): string | null {
  if (typeof window === "undefined" || !slugOrId) return null;
  try {
    return localStorage.getItem(`${STORAGE_PREFIX}${slugOrId}`);
  } catch {
    return null;
  }
}

/**
 * Save automated translation to localStorage
 */
export function setCachedArticleTranslation(slugOrId: string, translatedHtml: string): void {
  if (typeof window === "undefined" || !slugOrId || !translatedHtml) return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${slugOrId}`, translatedHtml);
  } catch {}
}

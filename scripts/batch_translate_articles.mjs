import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const rootDir = path.resolve('.');
const envPath = path.join(rootDir, '.env');
const env = {};
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const [k, ...v] = line.split('=');
    if (k && v.length) {
      env[k.trim()] = v.join('=').trim().replace(/^["']|["']$/g, '');
    }
  });
}

const SUPABASE_URL = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
const SUPABASE_KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('❌ Missing Supabase credentials in .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// --- Rich Text Formatting Logic ---

function formatInlineText(str) {
  return str
    .replace(/\*\*\s*([\s\S]*?)\s*\*\*/g, '<strong>$1</strong>')
    .replace(/\*\s+\*\s*([\s\S]*?)\s*\*\s+\*/g, '<strong>$1</strong>')
    .replace(/__\s*([\s\S]*?)\s*__/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*\s*([^*\n\r]+?)\s*\*([^*]|$)/g, '$1<em>$2</em>$3')
    .replace(/(^|[^_])_\s*([^_\n\r]+?)\s*_([^_]|$)/g, '$1<em>$2</em>$3')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary underline">$1</a>');
}

export function formatArticleContent(rawHtml) {
  if (!rawHtml || typeof rawHtml !== 'string') return '';

  let text = rawHtml
    .replace(/[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E]/g, '')
    .replace(/\u00A0/g, ' ');

  if (!text.includes('<p') && !text.includes('<div') && !text.includes('<blockquote') && !text.includes('<h')) {
    const rawBlocks = text.split(/\r?\n\r?\n+/);
    const htmlBlocks = [];

    for (let block of rawBlocks) {
      block = block.trim();
      if (!block) continue;

      const lines = block.split(/\r?\n/);
      const firstLine = lines[0].trim();
      let headingLevel = 0;
      if (firstLine.startsWith('### ')) headingLevel = 3;
      else if (firstLine.startsWith('## ')) headingLevel = 2;
      else if (firstLine.startsWith('# ')) headingLevel = 1;

      if (headingLevel > 0) {
        const headingText = firstLine.replace(/^#{1,3}\s+/, '');
        htmlBlocks.push(`<h${headingLevel}>${formatInlineText(headingText)}</h${headingLevel}>`);
        const remainingLines = lines.slice(1).map(l => l.trim()).filter(Boolean);
        if (remainingLines.length > 0) {
          htmlBlocks.push(`<p>${remainingLines.map(formatInlineText).join('<br>')}</p>`);
        }
        continue;
      }

      if (block.startsWith('>') || block.startsWith('&gt;')) {
        const quoteLines = lines
          .map(l => formatInlineText(l.replace(/^(?:&gt;|>)\s*/, '').trim()))
          .filter(Boolean)
          .join('<br>');
        htmlBlocks.push(`<blockquote><p>${quoteLines}</p></blockquote>`);
        continue;
      }

      if (/^[-*•]\s+/.test(firstLine)) {
        const items = lines
          .map(l => l.replace(/^[-*•]\s+/, '').trim())
          .filter(Boolean)
          .map(l => `<li>${formatInlineText(l)}</li>`)
          .join('');
        htmlBlocks.push(`<ul>${items}</ul>`);
        continue;
      }

      const linesFormatted = lines
        .map(l => formatInlineText(l.trim()))
        .join('<br>');
      htmlBlocks.push(`<p>${linesFormatted}</p>`);
    }

    return htmlBlocks.join('');
  }

  let html = text
    .replace(/<p>\s*###\s+([\s\S]*?)<\/p>/gi, '<h3>$1</h3>')
    .replace(/<p>\s*##\s+([\s\S]*?)<\/p>/gi, '<h2>$1</h2>')
    .replace(/<p>\s*#\s+([\s\S]*?)<\/p>/gi, '<h1>$1</h1>')
    .replace(/<p>\s*(?:&gt;|>)\s*([\s\S]*?)<\/p>/gi, '<blockquote><p>$1</p></blockquote>')
    .replace(/<p>\s*[-*•]\s+([\s\S]*?)<\/p>/gi, '<ul><li>$1</li></ul>')
    .replace(/<\/ul>\s*<ul>/gi, '');

  html = formatInlineText(html);

  // Fix Google Translate artifacts with HTML tags
  html = html
    .replace(/<\s*\/\s*([a-z0-9]+)\s*>/gi, '</$1>')
    .replace(/<\s*([a-z0-9]+)\s+([^>]*?)>/gi, '<$1 $2>')
    .replace(/<\s*([a-z0-9]+)\s*>/gi, '<$1>');

  return html;
}

// --- Translation Engine ---

function hasBengaliCharacters(text) {
  return /[\u0980-\u09FF]/.test(text);
}

function isPredominantlyBengali(text) {
  if (!text) return false;
  const bnMatches = text.match(/[\u0980-\u09FF]/g) || [];
  const enMatches = text.match(/[a-zA-Z]/g) || [];
  return bnMatches.length > 50 && bnMatches.length > enMatches.length * 0.3;
}

async function translateChunkOnline(chunk, retries = 3) {
  const trimmed = chunk.trim();
  if (!trimmed || !hasBengaliCharacters(trimmed)) {
    return chunk;
  }

  const primaryUrl = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=bn&tl=en&q=${encodeURIComponent(trimmed)}`;
  const fallbackUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=bn&tl=en&dt=t&q=${encodeURIComponent(trimmed)}`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(primaryUrl, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && typeof data[0] === 'string' && data[0]) {
          return data[0];
        }
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const translated = data[0].map(item => (typeof item === 'string' ? item : item[0])).filter(Boolean).join('');
          if (translated) return translated;
        }
      }
    } catch {}

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(fallbackUrl, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const translated = data[0].map(item => item[0]).filter(Boolean).join('');
          if (translated) return translated;
        }
      }
    } catch {}

    if (attempt < retries) {
      await new Promise(r => setTimeout(r, 600 * (attempt + 1)));
    }
  }

  return chunk;
}

function splitHtmlIntoBlocks(html) {
  if (!html) return [];
  if (!/<[a-z][\s\S]*>/i.test(html)) {
    return html.split(/\r?\n\r?\n+/).filter(b => Boolean(b.trim()));
  }

  const blocks = [];
  const tagRegex = /<!--[\s\S]*?-->|<(\/?)([a-z0-9]+)(?:\s+[^>]*)?>/gi;
  let lastIndex = 0;
  let depth = 0;
  let blockStartIndex = 0;
  let match;

  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

  while ((match = tagRegex.exec(html)) !== null) {
    const [fullTag, isClosing, tagName] = match;
    const tagLower = (tagName || '').toLowerCase();

    if (fullTag.startsWith('<!--')) {
      if (depth === 0) {
        if (match.index > lastIndex) {
          const between = html.slice(lastIndex, match.index).trim();
          if (between) blocks.push(between);
        }
        blocks.push(fullTag);
        lastIndex = tagRegex.lastIndex;
        blockStartIndex = tagRegex.lastIndex;
      }
      continue;
    }

    if (voidTags.has(tagLower)) {
      if (depth === 0) {
        if (match.index > lastIndex) {
          const between = html.slice(lastIndex, match.index).trim();
          if (between) blocks.push(between);
        }
        blocks.push(fullTag);
        lastIndex = tagRegex.lastIndex;
        blockStartIndex = tagRegex.lastIndex;
      }
      continue;
    }

    if (!isClosing) {
      if (depth === 0) {
        if (match.index > lastIndex) {
          const between = html.slice(lastIndex, match.index).trim();
          if (between) blocks.push(between);
        }
        blockStartIndex = match.index;
      }
      depth++;
    } else {
      depth = Math.max(0, depth - 1);
      if (depth === 0) {
        const fullBlock = html.slice(blockStartIndex, tagRegex.lastIndex);
        blocks.push(fullBlock);
        lastIndex = tagRegex.lastIndex;
      }
    }
  }

  if (lastIndex < html.length) {
    const tail = html.slice(lastIndex).trim();
    if (tail) blocks.push(tail);
  }

  return blocks.length > 0 ? blocks : html.split(/\r?\n\r?\n+/).filter(b => Boolean(b.trim()));
}

async function translateBengaliHtml(html) {
  if (!html || !hasBengaliCharacters(html)) return formatArticleContent(html);

  const blocks = splitHtmlIntoBlocks(html);
  const total = blocks.length;
  if (total === 0) return formatArticleContent(html);

  const translatedBlocks = new Array(total);
  const BATCH_SIZE = 3;

  for (let i = 0; i < total; i += BATCH_SIZE) {
    const batchIndices = [];
    for (let j = i; j < Math.min(i + BATCH_SIZE, total); j++) {
      batchIndices.push(j);
    }

    await Promise.all(
      batchIndices.map(async idx => {
        const block = blocks[idx];
        if (block.startsWith('<!--') || block.startsWith('<hr') || !hasBengaliCharacters(block)) {
          translatedBlocks[idx] = block;
        } else if (block.length > 2500) {
          const subLines = block.split(/\r?\n/);
          const transLines = await Promise.all(
            subLines.map(line => (hasBengaliCharacters(line) ? translateChunkOnline(line) : Promise.resolve(line)))
          );
          translatedBlocks[idx] = transLines.join('\n');
        } else {
          translatedBlocks[idx] = await translateChunkOnline(block);
        }
      })
    );

    // Polite delay between block batches
    if (i + BATCH_SIZE < total) {
      await new Promise(r => setTimeout(r, 250));
    }
  }

  const joined = translatedBlocks.join('\n\n');
  return formatArticleContent(joined);
}

// --- Main Batch Processing ---

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes('--dry-run');
  const isForce = args.includes('--force');
  const limitArgIdx = args.indexOf('--limit');
  const limit = limitArgIdx !== -1 ? parseInt(args[limitArgIdx + 1], 10) : null;
  const slugArgIdx = args.indexOf('--slug');
  const targetSlug = slugArgIdx !== -1 ? args[slugArgIdx + 1] : null;

  console.log('====================================================');
  console.log('🌐 BATCH ARTICLE RICH TEXT ENGLISH TRANSLATION');
  console.log(`Modes: DryRun=${isDryRun}, Force=${isForce}, Limit=${limit || 'All'}, Slug=${targetSlug || 'All'}`);
  console.log('====================================================\n');

  console.log('🔍 Fetching articles from Supabase...');
  let query = supabase
    .from('articles')
    .select('id, slug, title_bn, title_en, excerpt_bn, excerpt_en, content_bn, content_en')
    .is('deleted_at', null)
    .order('created_at', { ascending: false });

  if (targetSlug) {
    query = query.eq('slug', targetSlug);
  }

  const { data: dbArticles, error } = await query;
  if (error) {
    console.error('❌ Error fetching articles:', error.message);
    process.exit(1);
  }

  console.log(`📊 Total articles retrieved: ${dbArticles.length}`);

  // Filter articles needing English version
  const candidates = dbArticles.filter(a => {
    if (!a.content_bn || a.content_bn.trim().length === 0) return false;
    if (isForce) return true;
    if (!a.content_en || a.content_en.trim().length === 0) return true;
    if (isPredominantlyBengali(a.content_en)) return true;
    return false;
  });

  console.log(`🎯 Articles needing English translation: ${candidates.length}`);

  const toProcess = limit ? candidates.slice(0, limit) : candidates;
  console.log(`🚀 Processing ${toProcess.length} articles...\n`);

  let successCount = 0;
  let errorCount = 0;

  for (let idx = 0; idx < toProcess.length; idx++) {
    const art = toProcess[idx];
    const startTime = Date.now();
    console.log(`----------------------------------------------------`);
    console.log(`[${idx + 1}/${toProcess.length}] Processing: "${art.title_bn}" (${art.slug})`);

    try {
      // 1. Title EN
      let titleEn = art.title_en;
      if (!titleEn || hasBengaliCharacters(titleEn) || isForce) {
        console.log(`   - Translating title...`);
        titleEn = await translateChunkOnline(art.title_bn);
      }

      // 2. Content EN
      console.log(`   - Translating and formatting rich text content (${art.content_bn.length} chars)...`);
      const formattedBn = formatArticleContent(art.content_bn);
      const translatedEn = await translateBengaliHtml(formattedBn);
      const contentEn = formatArticleContent(translatedEn);

      // 3. Excerpt EN
      let excerptEn = art.excerpt_en;
      if (!excerptEn || hasBengaliCharacters(excerptEn) || isForce) {
        if (art.excerpt_bn && hasBengaliCharacters(art.excerpt_bn)) {
          excerptEn = await translateChunkOnline(art.excerpt_bn);
        } else {
          // Auto excerpt from English content text
          excerptEn = contentEn
            .replace(/<[^>]*>?/gm, '')
            .replace(/\s+/g, ' ')
            .slice(0, 160)
            .trim();
        }
      }

      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`   ✅ Translation completed in ${elapsed}s.`);
      console.log(`   - Title EN: "${titleEn}"`);
      console.log(`   - Content EN length: ${contentEn.length} chars`);
      console.log(`   - Content EN preview: ${contentEn.slice(0, 120).replace(/\n/g, ' ')}...`);

      if (!isDryRun) {
        const updatePayload = {
          title_en: titleEn,
          excerpt_en: excerptEn,
          content_en: contentEn,
          updated_at: new Date().toISOString(),
        };

        const { error: updateErr } = await supabase
          .from('articles')
          .update(updatePayload)
          .eq('id', art.id);

        if (updateErr) {
          console.error(`   ❌ Supabase update error:`, updateErr.message);
          errorCount++;
        } else {
          console.log(`   💾 Supabase record updated successfully!`);
          successCount++;
        }
      } else {
        console.log(`   [DryRun] Skipping database save.`);
        successCount++;
      }
    } catch (err) {
      console.error(`   ❌ Failed to translate article [${art.slug}]:`, err.message);
      errorCount++;
    }

    // Rate-limit pause between articles
    if (idx < toProcess.length - 1) {
      await new Promise(r => setTimeout(r, 800));
    }
  }

  console.log('\n====================================================');
  console.log(`🎉 BATCH TRANSLATION COMPLETED!`);
  console.log(`✅ Success: ${successCount}`);
  console.log(`❌ Errors: ${errorCount}`);
  console.log('====================================================');
}

main().catch(err => {
  console.error('Fatal batch translation error:', err);
  process.exit(1);
});

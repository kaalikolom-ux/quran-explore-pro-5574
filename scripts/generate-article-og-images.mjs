// scripts/generate-article-og-images.mjs
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

function escapeXml(unsafe) {
  if (!unsafe) return '';
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapTitle(text, maxCharsPerLine = 34, maxLines = 3) {
  if (!text) return [];
  const words = text.trim().split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    if (!currentLine) {
      currentLine = word;
    } else if ((currentLine + ' ' + word).length <= maxCharsPerLine) {
      currentLine += ' ' + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }
  if (currentLine && lines.length < maxLines) {
    const remainingWords = words.slice(words.indexOf(currentLine.split(' ')[0]));
    lines.push(remainingWords.join(' '));
  }

  if (lines.length >= maxLines && words.length > lines.join(' ').split(' ').length) {
    lines[lines.length - 1] = lines[lines.length - 1].replace(/[.,;:!?]+$/, '') + '...';
  }

  return lines;
}

function wrapSubtitle(text, maxCharsPerLine = 66, maxLines = 2) {
  if (!text) return [];
  // Strip any markdown or html tags
  const clean = text.replace(/<[^>]*>/g, '').replace(/[*_#`]/g, '').trim();
  const words = clean.split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    if (!currentLine) {
      currentLine = word;
    } else if ((currentLine + ' ' + word).length <= maxCharsPerLine) {
      currentLine += ' ' + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (currentLine && lines.length < maxLines) {
    lines.push(currentLine);
  }
  if (lines.length >= maxLines && words.length > lines.join(' ').split(' ').length) {
    lines[lines.length - 1] = lines[lines.length - 1].replace(/[.,;:!?]+$/, '') + '...';
  }
  return lines;
}

export function generateArticleOgSvg({
  title,
  excerpt = '',
  categoryName = 'কুরআনিক ও গবেষণা',
  authorName = 'আলম এম.',
  domain = 'wooniche.com'
}) {
  const titleLines = wrapTitle(title, 32, 3);
  const subtitleLines = wrapSubtitle(excerpt, 66, 2);

  let titleFontSize = 52;
  let titleLineHeight = 74;
  if (titleLines.length === 3) {
    titleFontSize = 44;
    titleLineHeight = 64;
  } else if (titleLines.length === 1) {
    titleFontSize = 58;
    titleLineHeight = 80;
  }

  const titleBlockHeight = titleLines.length * titleLineHeight;
  const subtitleBlockHeight = subtitleLines.length > 0 ? (subtitleLines.length * 36 + 40) : 0;
  const totalContentHeight = titleBlockHeight + subtitleBlockHeight;
  const contentStartY = Math.max(160, Math.floor(140 + (380 - totalContentHeight) / 2));

  const titleSvgElements = titleLines
    .map((line, idx) => {
      const y = contentStartY + (idx * titleLineHeight);
      return `<text x="90" y="${y}" font-family="Nirmala UI, Noto Sans Bengali, Vrinda, sans-serif" font-size="${titleFontSize}" font-weight="bold" fill="#ffffff" filter="url(#textGlow)">${escapeXml(line)}</text>`;
    })
    .join('\n    ');

  const dividerY = contentStartY + titleBlockHeight - 15;
  const subtitleStartY = dividerY + 45;

  const subtitleSvgElements = subtitleLines
    .map((line, idx) => {
      const y = subtitleStartY + (idx * 34);
      return `<text x="90" y="${y}" font-family="Nirmala UI, Noto Sans Bengali, Vrinda, sans-serif" font-size="22" font-weight="normal" fill="#99f6e4" opacity="0.88">${escapeXml(line)}</text>`;
    })
    .join('\n    ');

  // Short author initials for badge
  const authorInitials = authorName.replace(/[^অ-হa-zA-Z]/g, '').slice(0, 3) || 'আলম';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <!-- Background Gradient -->
    <radialGradient id="bgGrad" cx="30%" cy="20%" r="90%">
      <stop offset="0%" stop-color="#0e3a44" />
      <stop offset="45%" stop-color="#062228" />
      <stop offset="85%" stop-color="#021013" />
      <stop offset="100%" stop-color="#01080a" />
    </radialGradient>

    <!-- Glowing Accent Gradient -->
    <radialGradient id="topAura" cx="85%" cy="15%" r="50%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.22" />
      <stop offset="50%" stop-color="#0d9488" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="bottomAura" cx="15%" cy="85%" r="45%">
      <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.18" />
      <stop offset="60%" stop-color="#0f766e" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <!-- Pill Badge Gradient -->
    <linearGradient id="pillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#0d9488" stop-opacity="0.12" />
    </linearGradient>

    <!-- Accent Divider Line Gradient -->
    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.8" />
      <stop offset="50%" stop-color="#14b8a6" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#0d9488" stop-opacity="0" />
    </linearGradient>

    <!-- Soft Text Drop Shadow Filter -->
    <filter id="textGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.6" />
    </filter>

    <!-- Card Inner Glow Border -->
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.4" />
      <stop offset="40%" stop-color="#14b8a6" stop-opacity="0.15" />
      <stop offset="80%" stop-color="#0f766e" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.5" />
    </linearGradient>
  </defs>

  <!-- Background Base -->
  <rect width="1200" height="630" fill="url(#bgGrad)" />
  <rect width="1200" height="630" fill="url(#topAura)" />
  <rect width="1200" height="630" fill="url(#bottomAura)" />

  <!-- Subtle Islamic Geometric / Star Motifs (Low Opacity Ambient) -->
  <g opacity="0.04" stroke="#5eead4" stroke-width="1.5" fill="none">
    <g transform="translate(1020, 110)">
      <polygon points="0,-70 20,-20 70,0 20,20 0,70 -20,20 -70,0 -20,-20" />
      <polygon points="-50,-50 0,-30 50,-50 30,0 50,50 0,30 -50,50 -30,0" />
      <circle r="85" />
      <circle r="45" />
    </g>
    <g transform="translate(1100, 480)">
      <polygon points="0,-90 26,-26 90,0 26,26 0,90 -26,26 -90,0 -26,-26" />
      <circle r="110" />
    </g>
    <g transform="translate(110, 60)">
      <circle r="40" stroke-dasharray="4,6" />
    </g>
  </g>

  <!-- Outer Rounded Decorative Card Frame -->
  <rect x="30" y="30" width="1140" height="570" rx="24" fill="none" stroke="url(#borderGrad)" stroke-width="1.8" />
  <rect x="36" y="36" width="1128" height="558" rx="18" fill="none" stroke="#2dd4bf" stroke-opacity="0.08" stroke-width="1" />

  <!-- Corner Flourishes -->
  <path d="M 50 70 A 20 20 0 0 1 70 50" fill="none" stroke="#2dd4bf" stroke-width="2.5" opacity="0.7" />
  <path d="M 1150 70 A 20 20 0 0 0 1130 50" fill="none" stroke="#2dd4bf" stroke-width="2.5" opacity="0.7" />
  <path d="M 50 560 A 20 20 0 0 0 70 580" fill="none" stroke="#2dd4bf" stroke-width="2.5" opacity="0.7" />
  <path d="M 1150 560 A 20 20 0 0 1 1130 580" fill="none" stroke="#2dd4bf" stroke-width="2.5" opacity="0.7" />

  <!-- ==================== HEADER ==================== -->
  <g transform="translate(90, 85)">
    <circle cx="22" cy="0" r="22" fill="#0d9488" fill-opacity="0.3" stroke="#2dd4bf" stroke-width="1.5" />
    <text x="22" y="8" font-family="Traditional Arabic, Amiri, Arial" font-size="24" font-weight="bold" fill="#2dd4bf" text-anchor="middle">ق</text>
    
    <text x="56" y="-3" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="20" font-weight="bold" fill="#f0fdfa" letter-spacing="0.5">কুরআন অন্বেষা</text>
    <text x="58" y="17" font-family="sans-serif" font-size="12" font-weight="600" fill="#2dd4bf" letter-spacing="2">QURAN EXPLORER PRO</text>
  </g>

  <!-- Category Pill Badge (Top Right) -->
  <g transform="translate(1110, 85)">
    <rect x="-260" y="-18" width="260" height="38" rx="19" fill="url(#pillGrad)" stroke="#2dd4bf" stroke-opacity="0.4" stroke-width="1" />
    <text x="-130" y="6" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="14" font-weight="bold" fill="#5eead4" text-anchor="middle">
      📖 ${escapeXml(categoryName)}
    </text>
  </g>

  <!-- ==================== BODY (TITLE + SUBTITLE) ==================== -->
  <g>
    ${titleSvgElements}
  </g>

  <!-- Glowing Gradient Divider -->
  <g transform="translate(90, ${dividerY})">
    <rect x="0" y="0" width="380" height="3" rx="1.5" fill="url(#lineGrad)" />
    <polygon points="12,-5 17,0 12,5 7,0" fill="#5eead4" />
  </g>

  <!-- Subtitle / Excerpt -->
  <g>
    ${subtitleSvgElements}
  </g>

  <!-- ==================== FOOTER ==================== -->
  <g transform="translate(90, 545)">
    <circle cx="18" cy="0" r="18" fill="#115e59" stroke="#2dd4bf" stroke-width="1.2" />
    <text x="18" y="5" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">${escapeXml(authorInitials)}</text>
    
    <text x="46" y="-2" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="15" font-weight="bold" fill="#ffffff">লেখক: ${escapeXml(authorName)}</text>
    <text x="46" y="16" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="12" fill="#99f6e4" opacity="0.8">কুরআনিক শব্দতত্ত্ব ও বৈজ্ঞানিক গবেষণা</text>
  </g>

  <!-- Domain & Quality Stamp (Right Footer) -->
  <g transform="translate(1110, 545)">
    <rect x="-180" y="-16" width="180" height="34" rx="17" fill="#042f2e" fill-opacity="0.6" stroke="#14b8a6" stroke-opacity="0.3" stroke-width="1" />
    <circle cx="-158" cy="1" r="5" fill="#2dd4bf" />
    <text x="-85" y="6" font-family="sans-serif" font-size="14" font-weight="bold" fill="#ccfbf1" letter-spacing="0.5" text-anchor="middle">${escapeXml(domain)}</text>
  </g>
</svg>`;
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force') || args.includes('-f');
  const targetSlug = args.find(a => !a.startsWith('-'));

  const outputDir = path.resolve('public/og/articles');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('🖼️  Generating article Open Graph (og-image) banners...');

  const { STATIC_ARTICLES_META, STATIC_AUTHORS } = await import('../src/lib/staticArticlesMeta.ts');
  const total = STATIC_ARTICLES_META.length;
  console.log(`Found ${total} articles in STATIC_ARTICLES_META.`);

  let generatedCount = 0;
  let skippedCount = 0;

  for (let i = 0; i < total; i++) {
    const art = STATIC_ARTICLES_META[i];
    if (!art || !art.slug) continue;

    if (targetSlug && art.slug !== targetSlug) {
      continue;
    }

    const outPath = path.join(outputDir, `${art.slug}.png`);
    if (fs.existsSync(outPath) && !force && !targetSlug) {
      skippedCount++;
      continue;
    }

    const title = art.title_bn || art.title_en || 'কুরআন অন্বেষা';
    const excerpt = art.excerpt_bn || art.excerpt_en || '';
    
    // Resolve Author
    const authorName = art.author?.name_bn || art.author?.name_en || (art.author_id && STATIC_AUTHORS[art.author_id]?.name_bn) || 'আলম এম.';
    
    // Resolve Category
    let categoryName = 'কুরআনিক ও গবেষণা';
    if (Array.isArray(art.categories) && art.categories.length > 0) {
      categoryName = art.categories.map(c => c.name_bn).join(' • ');
    } else if (art.category?.name_bn) {
      categoryName = art.category.name_bn;
    } else if (Array.isArray(art.tags) && art.tags.length > 0) {
      const catTags = art.tags.filter(t => ['কুরআনিক', 'গবেষণা', 'ভাষাতত্ত্ব', 'বিজ্ঞান'].includes(t));
      if (catTags.length > 0) categoryName = catTags.join(' • ');
    }

    try {
      const svg = generateArticleOgSvg({
        title,
        excerpt,
        categoryName,
        authorName,
        domain: 'wooniche.com'
      });

      await sharp(Buffer.from(svg))
        .png({ quality: 95, compressionLevel: 8 })
        .toFile(outPath);

      generatedCount++;
      if (generatedCount % 25 === 0 || targetSlug) {
        console.log(`   [${i + 1}/${total}] Generated: ${art.slug}.png`);
      }
    } catch (err) {
      console.error(`❌ Failed to generate OG image for ${art.slug}:`, err.message);
    }
  }

  console.log(`✅ OG Image Generation Complete! Generated: ${generatedCount}, Cached/Skipped: ${skippedCount}.`);
  console.log(`   Output Directory: public/og/articles/`);
}

main().catch(err => {
  console.error('Fatal error in generate-article-og-images:', err);
  process.exit(1);
});

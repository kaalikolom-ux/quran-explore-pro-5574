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

function wrapTitle(text, maxCharsPerLine = 32, maxLines = 3) {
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
  domain = 'quraan.bd'
}) {
  const titleLines = wrapTitle(title, 30, 3);
  const subtitleLines = wrapSubtitle(excerpt, 64, 2);

  let titleFontSize = 50;
  let titleLineHeight = 72;
  if (titleLines.length === 3) {
    titleFontSize = 42;
    titleLineHeight = 62;
  } else if (titleLines.length === 1) {
    titleFontSize = 56;
    titleLineHeight = 78;
  }

  const titleBlockHeight = titleLines.length * titleLineHeight;
  const subtitleBlockHeight = subtitleLines.length > 0 ? (subtitleLines.length * 34 + 35) : 0;
  const totalContentHeight = titleBlockHeight + subtitleBlockHeight;
  const contentStartY = Math.max(165, Math.floor(140 + (375 - totalContentHeight) / 2));

  const titleSvgElements = titleLines
    .map((line, idx) => {
      const y = contentStartY + (idx * titleLineHeight);
      return `<text x="85" y="${y}" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="${titleFontSize}" font-weight="800" fill="#ffffff" filter="url(#textGlow)">${escapeXml(line)}</text>`;
    })
    .join('\n    ');

  const dividerY = contentStartY + titleBlockHeight - 12;
  const subtitleStartY = dividerY + 44;

  const subtitleSvgElements = subtitleLines
    .map((line, idx) => {
      const y = subtitleStartY + (idx * 32);
      return `<text x="85" y="${y}" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="20" font-weight="400" fill="#cbd5e1">${escapeXml(line)}</text>`;
    })
    .join('\n    ');

  // Short author initials for badge
  const authorInitials = authorName.replace(/[^অ-হa-zA-Z]/g, '').slice(0, 3) || 'আলম';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <!-- Background Cosmic Obsidian Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#05070a" />
      <stop offset="45%" stop-color="#0b1017" />
      <stop offset="85%" stop-color="#101722" />
      <stop offset="100%" stop-color="#090d14" />
    </linearGradient>

    <!-- Warm Golden Radial Core Glow -->
    <radialGradient id="centerGlow" cx="40%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.20" />
      <stop offset="45%" stop-color="#916528" stop-opacity="0.08" />
      <stop offset="85%" stop-color="#b88e58" stop-opacity="0.02" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="topAura" cx="85%" cy="15%" r="50%">
      <stop offset="0%" stop-color="#dfb76c" stop-opacity="0.16" />
      <stop offset="50%" stop-color="#b88e58" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <!-- Deep Luxury Bronze Leather Gradient -->
    <linearGradient id="goldSurface" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#573c22" />
      <stop offset="30%" stop-color="#48331e" />
      <stop offset="70%" stop-color="#3b2c1c" />
      <stop offset="100%" stop-color="#2a2117" />
    </linearGradient>

    <!-- Bronze Highlight Bevel -->
    <linearGradient id="goldBevel" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#8a6137" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#1c140d" stop-opacity="0.6" />
    </linearGradient>

    <!-- Radiant Bronze/Ivory Text Gradient -->
    <linearGradient id="goldTextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f5ebd7" />
      <stop offset="50%" stop-color="#dfb782" />
      <stop offset="100%" stop-color="#c49a68" />
    </linearGradient>

    <!-- Glass Pill Gradient -->
    <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.16" />
      <stop offset="100%" stop-color="#141c26" stop-opacity="0.65" />
    </linearGradient>

    <!-- Divider Gold Line Gradient -->
    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0" />
      <stop offset="25%" stop-color="#dfb76c" stop-opacity="0.85" />
      <stop offset="50%" stop-color="#f5e1a4" stop-opacity="1" />
      <stop offset="75%" stop-color="#dfb76c" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#b88e58" stop-opacity="0" />
    </linearGradient>

    <!-- Soft Drop Shadows -->
    <filter id="textGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.65" />
    </filter>

    <filter id="shadowBox" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000000" flood-opacity="0.55" />
    </filter>

    <filter id="glyphShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.5" />
    </filter>
  </defs>

  <!-- Base Solid Background -->
  <rect width="1200" height="630" fill="url(#bgGrad)" />

  <!-- Center Golden Radial Atmosphere -->
  <rect width="1200" height="630" fill="url(#centerGlow)" />
  <rect width="1200" height="630" fill="url(#topAura)" />

  <!-- Subtle Celestial Grid Lines & Motifs -->
  <g opacity="0.06" stroke="#dfb76c" stroke-width="1" fill="none">
    <circle cx="1060" cy="180" r="140" stroke-dasharray="4,8" />
    <circle cx="1060" cy="180" r="80" stroke-dasharray="2,6" />
    <polygon points="1060,100 1085,155 1140,180 1085,205 1060,260 1035,205 980,180 1035,155" />
    <line x1="80" y1="315" x2="1120" y2="315" stroke-dasharray="2,14" />
  </g>

  <!-- Elegant Inner Golden Border Frame -->
  <rect x="24" y="24" width="1152" height="582" rx="20" fill="none" stroke="#b88e58" stroke-opacity="0.32" stroke-width="1.5" />
  <rect x="30" y="30" width="1140" height="570" rx="16" fill="none" stroke="#dfb76c" stroke-opacity="0.12" stroke-width="1" />

  <!-- Luxury Corner Brackets -->
  <g stroke="#dfb76c" stroke-width="2.5" fill="none" opacity="0.85">
    <path d="M 44 64 L 44 44 L 64 44" />
    <circle cx="44" cy="44" r="3" fill="#dfb76c" />
    <path d="M 1156 64 L 1156 44 L 1136 44" />
    <circle cx="1156" cy="44" r="3" fill="#dfb76c" />
    <path d="M 44 566 L 44 586 L 64 586" />
    <circle cx="44" cy="586" r="3" fill="#dfb76c" />
    <path d="M 1156 566 L 1156 586 L 1136 586" />
    <circle cx="1156" cy="586" r="3" fill="#dfb76c" />
  </g>

  <!-- ==================== HEADER ==================== -->
  <g transform="translate(68, 62)">
    <!-- Golden Qaf Logo Square Badge (54x54) -->
    <g filter="url(#shadowBox)">
      <rect width="54" height="54" rx="12" fill="url(#goldSurface)" />
      <rect x="2" y="2" width="50" height="50" rx="10" fill="none" stroke="url(#goldBevel)" stroke-width="1.5" />
      <g transform="translate(5, 5) scale(0.086)" filter="url(#glyphShadow)">
        <path d="M 355.3 76 L 334.8 105.2 L 365.6 132.2 L 384.5 104.1 L 385 101.9 Z M 300.7 79.3 L 285.7 100.8 L 280.8 109 L 311.1 135.5 L 329.9 107.4 L 330.5 105.2 Z M 333.5 193.3 L 323.6 195.5 L 319.3 197.6 L 311.6 203.1 L 302.1 213.2 L 293.4 225.7 L 283.5 245.4 L 277 265 L 273.7 281.4 L 273.7 287.4 L 273.2 287.9 L 273.7 296.1 L 274.8 299.9 L 278.1 305.4 L 285.5 312.7 L 295.8 318.7 L 303.5 321.5 L 320.4 324.2 L 366.7 324.2 L 368.1 329.4 L 368.1 336.5 L 359.1 345.5 L 353.1 350.4 L 342.7 358 L 334.5 362.9 L 322 369.5 L 307.3 375.5 L 287.1 381.5 L 261.5 385.8 L 247.8 386.4 L 247.3 386.9 L 227.1 386.9 L 226.5 386.4 L 218.9 386.4 L 203.6 384.2 L 188.9 380.4 L 179.6 376.5 L 166 367.8 L 157 358.8 L 153.2 353.9 L 150.5 349.5 L 145.5 338.6 L 142.3 326.1 L 141.7 316.3 L 141.2 315.7 L 141.2 304.3 L 141.7 303.7 L 141.2 302.1 L 141.7 301.5 L 141.7 292.3 L 142.3 291.7 L 142.8 281.9 L 145.5 266.1 L 148.3 255.7 L 148 254.4 L 144.7 253.3 L 132.5 278.1 L 126.5 295.5 L 121 321.2 L 120.5 329.9 L 119.9 330.5 L 119.4 349 L 119.9 349.5 L 120.5 361 L 122.1 369.7 L 128.6 388.8 L 136.8 401.4 L 146.4 411.5 L 155.1 418 L 168.2 425.1 L 179.6 429.5 L 194.4 433.3 L 205.3 434.9 L 223.8 435.5 L 224.4 436 L 246.2 435.5 L 246.7 434.9 L 254.4 434.9 L 254.9 434.4 L 266.9 433.3 L 282.7 430 L 306.2 422.9 L 317.1 418.5 L 334.5 409.8 L 347.6 401.6 L 356.4 395.1 L 366.2 386.9 L 374.6 378.5 L 380.6 366.5 L 386.6 351.2 L 390.5 337.5 L 392.1 328.8 L 392.1 324.5 L 392.6 323.9 L 392.6 294.5 L 392.1 293.9 L 392.1 286.3 L 391.5 285.7 L 391 276.5 L 388.3 259.5 L 385 246.5 L 379.5 230.1 L 375.2 220.8 L 367.5 209.4 L 360.7 202.5 L 351.5 196.5 L 342.2 193.8 Z M 319.5 236.1 L 325.3 235.8 L 333.5 238.5 L 338.9 242.4 L 347.4 250.8 L 352.3 257.9 L 356.6 266.6 L 359.4 275.9 L 359.1 279.5 L 331.3 279.5 L 330.7 278.9 L 325.3 278.9 L 318.2 277.8 L 308.9 275.1 L 304.5 272.9 L 301.3 270.7 L 296.6 266.1 L 293.9 260.1 L 293.9 253.5 L 296.1 249.2 L 299.1 245.6 L 306.7 240.2 L 314.4 236.9 Z" fill="#f5ebd7" fill-rule="evenodd" />
      </g>
    </g>

    <!-- Brand Typography -->
    <text x="70" y="26" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="0.5">কুরআন অন্বেষা</text>
    <text x="71" y="45" font-family="Montserrat, Cinzel, Segoe UI, sans-serif" font-size="11.5" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="3">QUR&apos;AN EXPLORER PRO</text>
  </g>

  <!-- Category Pill Badge (Top Right) -->
  <g transform="translate(1132, 74)">
    <rect x="-290" y="-18" width="290" height="38" rx="19" fill="url(#glassGrad)" stroke="#b88e58" stroke-width="1.3" />
    <circle cx="-268" cy="1" r="4.5" fill="#dfb76c" />
    <text x="-140" y="6" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="13.5" font-weight="700" fill="#f5e1a4" text-anchor="middle">
      ${escapeXml(categoryName)}
    </text>
  </g>

  <!-- ==================== BODY (TITLE + SUBTITLE) ==================== -->
  <g>
    ${titleSvgElements}
  </g>

  <!-- Glowing Gold Divider with Diamond -->
  <g transform="translate(85, ${dividerY})">
    <rect x="0" y="0" width="460" height="2.5" rx="1.25" fill="url(#lineGrad)" />
    <polygon points="18,-4 23,1 18,6 13,1" fill="#f5e1a4" />
  </g>

  <!-- Subtitle / Excerpt -->
  <g>
    ${subtitleSvgElements}
  </g>

  <!-- ==================== FOOTER ==================== -->
  <g transform="translate(85, 550)">
    <!-- Author Avatar Badge -->
    <circle cx="18" cy="0" r="18" fill="url(#goldSurface)" />
    <circle cx="18" cy="0" r="17" fill="none" stroke="url(#goldBevel)" stroke-width="1.2" />
    <text x="18" y="5" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="12" font-weight="bold" fill="#0b0f13" text-anchor="middle">${escapeXml(authorInitials)}</text>
    
    <text x="48" y="-2" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="15" font-weight="bold" fill="#ffffff">লেখক: ${escapeXml(authorName)}</text>
    <text x="48" y="16" font-family="Nirmala UI, Noto Sans Bengali, sans-serif" font-size="12" fill="#dfb76c">কুরআনিক শব্দতত্ত্ব ও বৈজ্ঞানিক গবেষণা</text>
  </g>

  <!-- Domain Badge (Right Footer) -->
  <g transform="translate(1132, 550)">
    <rect x="-260" y="-16" width="260" height="34" rx="17" fill="#0d141d" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.2" />
    <circle cx="-242" cy="1" r="4.5" fill="#10b981" />
    <text x="-120" y="6" font-family="Montserrat, Segoe UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc" text-anchor="middle" letter-spacing="0.5">
      quraan.bd <tspan fill="#dfb76c">•</tspan> wooniche.com
    </text>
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

  const distOutputDir = path.resolve('.output/public/og/articles');
  if (fs.existsSync(path.resolve('.output/public')) && !fs.existsSync(distOutputDir)) {
    fs.mkdirSync(distOutputDir, { recursive: true });
  }

  console.log('🖼️  Generating luxury golden article Open Graph (og-image) banners...');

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
        domain: 'quraan.bd'
      });

      await sharp(Buffer.from(svg))
        .png({ quality: 95, compressionLevel: 8 })
        .toFile(outPath);

      if (fs.existsSync(distOutputDir)) {
        fs.copyFileSync(outPath, path.join(distOutputDir, `${art.slug}.png`));
      }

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

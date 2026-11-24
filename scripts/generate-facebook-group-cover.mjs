// scripts/generate-facebook-group-cover.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const imagesDir = path.join(publicDir, 'images');

if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Load and base64 encode self-hosted NotoSansBengali-Bold to ensure 100% portable, flawless rendering on any Linux/Cloudflare CI or Windows server
const fontPath = path.join(publicDir, 'fonts', 'NotoSansBengali-Bold.ttf');
let bengaliFontBase64 = '';
if (fs.existsSync(fontPath)) {
  bengaliFontBase64 = fs.readFileSync(fontPath).toString('base64');
}

const fontStyleDef = bengaliFontBase64 ? `
    <style>
      @font-face {
        font-family: 'Noto Sans Bengali';
        src: url('data:font/truetype;charset=utf-8;base64,${bengaliFontBase64}') format('truetype');
        font-weight: 700;
        font-style: normal;
      }
      .bn-font {
        font-family: 'Noto Sans Bengali', sans-serif;
      }
    </style>` : `
    <style>
      .bn-font {
        font-family: 'Noto Sans Bengali', 'Nirmala UI', sans-serif;
      }
    </style>`;

// 1. Generate 1640x856 (Official Facebook Group Recommended Size)
export function generateFbGroupCover1640Svg() {
  const width = 1640;
  const height = 856;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    ${fontStyleDef}

    <!-- Background Cosmic Obsidian Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#040609" />
      <stop offset="35%" stop-color="#0a0f18" />
      <stop offset="70%" stop-color="#0f1724" />
      <stop offset="100%" stop-color="#05080c" />
    </linearGradient>

    <!-- Warm Golden Radial Core Glow -->
    <radialGradient id="centerGlow" cx="50%" cy="48%" r="62%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.28" />
      <stop offset="38%" stop-color="#916528" stop-opacity="0.14" />
      <stop offset="75%" stop-color="#b88e58" stop-opacity="0.04" />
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
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#141c26" stop-opacity="0.75" />
    </linearGradient>

    <!-- Divider Gold Line Gradient -->
    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0" />
      <stop offset="25%" stop-color="#dfb76c" stop-opacity="0.9" />
      <stop offset="50%" stop-color="#f5e1a4" stop-opacity="1" />
      <stop offset="75%" stop-color="#dfb76c" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#b88e58" stop-opacity="0" />
    </linearGradient>

    <!-- Filters -->
    <filter id="textGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#000000" flood-opacity="0.75" />
    </filter>
    <filter id="shadowBox" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="12" flood-color="#000000" flood-opacity="0.6" />
    </filter>
    <filter id="glyphShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.5" />
    </filter>
  </defs>

  <!-- Base Background -->
  <rect width="${width}" height="${height}" fill="url(#bgGrad)" />

  <!-- Center Golden Radial Atmosphere -->
  <rect width="${width}" height="${height}" fill="url(#centerGlow)" />

  <!-- Celestial Grid Lines -->
  <g opacity="0.08" stroke="#dfb76c" stroke-width="1.2" fill="none">
    <circle cx="820" cy="428" r="220" stroke-dasharray="4,8" />
    <circle cx="820" cy="428" r="420" stroke-dasharray="2,10" />
    <circle cx="820" cy="428" r="650" stroke-dasharray="6,12" />
    <line x1="820" y1="50" x2="820" y2="806" stroke-dasharray="2,14" />
    <line x1="100" y1="428" x2="1540" y2="428" stroke-dasharray="2,14" />
  </g>

  <!-- Inner Golden Border Frame -->
  <rect x="36" y="36" width="${width - 72}" height="${height - 72}" rx="24" fill="none" stroke="#b88e58" stroke-opacity="0.35" stroke-width="1.8" />
  <rect x="44" y="44" width="${width - 88}" height="${height - 88}" rx="20" fill="none" stroke="#dfb76c" stroke-opacity="0.14" stroke-width="1.2" />

  <!-- Luxury Corner Brackets -->
  <g stroke="#dfb76c" stroke-width="3" fill="none" opacity="0.85">
    <path d="M 56 82 L 56 56 L 82 56" />
    <circle cx="56" cy="56" r="3.5" fill="#dfb76c" />
    <path d="M ${width - 56} 82 L ${width - 56} 56 L ${width - 82} 56" />
    <circle cx="${width - 56}" cy="56" r="3.5" fill="#dfb76c" />
    <path d="M 56 ${height - 82} L 56 ${height - 56} L 82 ${height - 56}" />
    <circle cx="56" cy="${height - 56}" r="3.5" fill="#dfb76c" />
    <path d="M ${width - 56} ${height - 82} L ${width - 56} ${height - 56} L ${width - 82} ${height - 56}" />
    <circle cx="${width - 56}" cy="${height - 56}" r="3.5" fill="#dfb76c" />
  </g>

  <!-- ==================== TOP BRAND HEADER ==================== -->
  <g transform="translate(90, 84)">
    <!-- Golden Qaf Logo Square Badge (64x64) -->
    <g filter="url(#shadowBox)">
      <rect width="64" height="64" rx="14" fill="url(#goldSurface)" />
      <rect x="2.5" y="2.5" width="59" height="59" rx="11.5" fill="none" stroke="url(#goldBevel)" stroke-width="1.8" />
      <g transform="translate(6, 6) scale(0.1)" filter="url(#glyphShadow)">
        <path d="M 355.3 76 L 334.8 105.2 L 365.6 132.2 L 384.5 104.1 L 385 101.9 Z M 300.7 79.3 L 285.7 100.8 L 280.8 109 L 311.1 135.5 L 329.9 107.4 L 330.5 105.2 Z M 333.5 193.3 L 323.6 195.5 L 319.3 197.6 L 311.6 203.1 L 302.1 213.2 L 293.4 225.7 L 283.5 245.4 L 277 265 L 273.7 281.4 L 273.7 287.4 L 273.2 287.9 L 273.7 296.1 L 274.8 299.9 L 278.1 305.4 L 285.5 312.7 L 295.8 318.7 L 303.5 321.5 L 320.4 324.2 L 366.7 324.2 L 368.1 329.4 L 368.1 336.5 L 359.1 345.5 L 353.1 350.4 L 342.7 358 L 334.5 362.9 L 322 369.5 L 307.3 375.5 L 287.1 381.5 L 261.5 385.8 L 247.8 386.4 L 247.3 386.9 L 227.1 386.9 L 226.5 386.4 L 218.9 386.4 L 203.6 384.2 L 188.9 380.4 L 179.6 376.5 L 166 367.8 L 157 358.8 L 153.2 353.9 L 150.5 349.5 L 145.5 338.6 L 142.3 326.1 L 141.7 316.3 L 141.2 315.7 L 141.2 304.3 L 141.7 303.7 L 141.2 302.1 L 141.7 301.5 L 141.7 292.3 L 142.3 291.7 L 142.8 281.9 L 145.5 266.1 L 148.3 255.7 L 148 254.4 L 144.7 253.3 L 132.5 278.1 L 126.5 295.5 L 121 321.2 L 120.5 329.9 L 119.9 330.5 L 119.4 349 L 119.9 349.5 L 120.5 361 L 122.1 369.7 L 128.6 388.8 L 136.8 401.4 L 146.4 411.5 L 155.1 418 L 168.2 425.1 L 179.6 429.5 L 194.4 433.3 L 205.3 434.9 L 223.8 435.5 L 224.4 436 L 246.2 435.5 L 246.7 434.9 L 254.4 434.9 L 254.9 434.4 L 266.9 433.3 L 282.7 430 L 306.2 422.9 L 317.1 418.5 L 334.5 409.8 L 347.6 401.6 L 356.4 395.1 L 366.2 386.9 L 374.6 378.5 L 380.6 366.5 L 386.6 351.2 L 390.5 337.5 L 392.1 328.8 L 392.1 324.5 L 392.6 323.9 L 392.6 294.5 L 392.1 293.9 L 392.1 286.3 L 391.5 285.7 L 391 276.5 L 388.3 259.5 L 385 246.5 L 379.5 230.1 L 375.2 220.8 L 367.5 209.4 L 360.7 202.5 L 351.5 196.5 L 342.2 193.8 Z M 319.5 236.1 L 325.3 235.8 L 333.5 238.5 L 338.9 242.4 L 347.4 250.8 L 352.3 257.9 L 356.6 266.6 L 359.4 275.9 L 359.1 279.5 L 331.3 279.5 L 330.7 278.9 L 325.3 278.9 L 318.2 277.8 L 308.9 275.1 L 304.5 272.9 L 301.3 270.7 L 296.6 266.1 L 293.9 260.1 L 293.9 253.5 L 296.1 249.2 L 299.1 245.6 L 306.7 240.2 L 314.4 236.9 Z" fill="#f5ebd7" fill-rule="evenodd" />
      </g>
    </g>

    <!-- Brand Typography -->
    <text x="82" y="30" class="bn-font" font-size="28" font-weight="700" fill="#ffffff" letter-spacing="0.5">কুরআন অন্বেষা</text>
    <text x="84" y="52" font-family="Montserrat, Cinzel, Segoe UI, sans-serif" font-size="13" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="3.5">QUR&apos;AN EXPLORER PRO</text>
  </g>

  <!-- Top-Right Badge: অফিসিয়াল ফেসবুক গ্রুপ • quraan.bd -->
  <g transform="translate(${width - 90}, 98)">
    <rect x="-380" y="0" width="380" height="42" rx="21" fill="url(#glassGrad)" stroke="#b88e58" stroke-width="1.4" />
    <circle cx="-356" cy="21" r="5" fill="#dfb76c" />
    <text x="-336" y="27" class="bn-font" font-size="15" font-weight="700" fill="#f5e1a4" letter-spacing="0.5">
      অফিসিয়াল ফেসবুক কমিউনিটি • quraan.bd
    </text>
  </g>

  <!-- ==================== CENTER HERO SECTION ==================== -->
  <g transform="translate(820, 275)" text-anchor="middle">
    <!-- Sub-Pill Tagline -->
    <rect x="-290" y="-20" width="580" height="38" rx="19" fill="#b88e58" fill-opacity="0.16" stroke="#dfb76c" stroke-opacity="0.5" stroke-width="1.2" />
    <text x="0" y="5" class="bn-font" font-size="15" font-weight="700" fill="#dfb76c" letter-spacing="0.6">
      কুরআনকে কুরআনের ভাষায় • শব্দমূল • ব্যাকরণ • বিজ্ঞানভিত্তিক তাদাব্বুর
    </text>

    <!-- Main Majestic Title: Domain Brand -->
    <text x="0" y="90" font-family="Montserrat, Segoe UI, sans-serif" font-size="76" font-weight="900" fill="#ffffff" letter-spacing="0.5" filter="url(#textGlow)">
      quraan.bd
    </text>

    <!-- Bengali Identity Title in Gold -->
    <text x="0" y="152" class="bn-font" font-size="34" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="0.4">
      কুরআন অন্বেষা — অনুধাবন ও গবেষণার প্ল্যাটফর্ম
    </text>

    <!-- Luminous Divider with Golden Diamond -->
    <g transform="translate(-280, 180)">
      <rect x="0" y="0" width="560" height="2" fill="url(#lineGrad)" />
      <polygon points="280,-6 287,1 280,8 273,1" fill="#f5e1a4" />
    </g>

    <!-- Core Description Lines -->
    <text x="0" y="224" class="bn-font" font-size="20" font-weight="700" fill="#e2e8f0" letter-spacing="0.3">
      শব্দে শব্দে বাংলা অর্থ, প্রামাণ্য অনুবাদ, বৈজ্ঞানিক তাদাব্বুর ও দৃষ্টিনন্দন ফটোকার্ড
    </text>
    <text x="0" y="258" class="bn-font" font-size="17" font-weight="700" fill="#94a3b8" letter-spacing="0.3">
      কুরআনের আলোয় জ্ঞান অর্জন ও সত্য অন্বেষণে একতাবদ্ধ মুসলিম কমিউনিটি
    </text>
  </g>

  <!-- ==================== 4 LUXURY FEATURE MODULE CARDS ==================== -->
  <g transform="translate(90, 610)">
    <!-- 1. শব্দে শব্দে কুরআন -->
    <g transform="translate(0, 0)">
      <rect width="344" height="72" rx="16" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.4" />
      <circle cx="32" cy="36" r="6" fill="#dfb76c" />
      <text x="54" y="32" class="bn-font" font-size="16.5" font-weight="700" fill="#ffffff">শব্দে শব্দে কুরআন</text>
      <text x="54" y="54" class="bn-font" font-size="13" font-weight="700" fill="#dfb76c">প্রতিটি শব্দের অর্থ ও ব্যাকরণিক রূপ</text>
    </g>

    <!-- 2. বিজ্ঞানভিত্তিক অনুবাদ -->
    <g transform="translate(372, 0)">
      <rect width="344" height="72" rx="16" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.4" />
      <circle cx="32" cy="36" r="6" fill="#dfb76c" />
      <text x="54" y="32" class="bn-font" font-size="16.5" font-weight="700" fill="#ffffff">বিজ্ঞানভিত্তিক অনুবাদ</text>
      <text x="54" y="54" class="bn-font" font-size="13" font-weight="700" fill="#dfb76c">মহাজাগতিক নিদর্শন ও ৪:৮২ ফিল্টার</text>
    </g>

    <!-- 3. আয়াত ফটোকার্ড জেনারেটর -->
    <g transform="translate(744, 0)">
      <rect width="344" height="72" rx="16" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.4" />
      <circle cx="32" cy="36" r="6" fill="#dfb76c" />
      <text x="54" y="32" class="bn-font" font-size="16.5" font-weight="700" fill="#ffffff">আয়াত ফটোকার্ড জেনারেটর</text>
      <text x="54" y="54" class="bn-font" font-size="13" font-weight="700" fill="#dfb76c">HD পোস্টার ও সোশ্যাল শেয়ারিং</text>
    </g>

    <!-- 4. গবেষণামূলক প্রবন্ধ ও তাদাব্বুর -->
    <g transform="translate(1116, 0)">
      <rect width="344" height="72" rx="16" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.4" />
      <circle cx="32" cy="36" r="6" fill="#dfb76c" />
      <text x="54" y="32" class="bn-font" font-size="16.5" font-weight="700" fill="#ffffff">গবেষণামূলক প্রবন্ধ</text>
      <text x="54" y="54" class="bn-font" font-size="13" font-weight="700" fill="#dfb76c">কুরআনিক জীবনদর্শন ও তাফসীর</text>
    </g>
  </g>

  <!-- ==================== BOTTOM FOOTER BAR ==================== -->
  <g transform="translate(90, 755)">
    <!-- Left Quote -->
    <text x="0" y="24" class="bn-font" font-size="14.5" font-weight="700" fill="#94a3b8" letter-spacing="0.3">
      “অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড” — সূরা আন-নিসা (৪:৮২)
    </text>

    <!-- Right Website URL Badge -->
    <g transform="translate(1460, 4)">
      <rect x="-310" y="0" width="310" height="34" rx="17" fill="#06090f" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="-290" cy="17" r="4.5" fill="#10b981" />
      <text x="-272" y="22" font-family="Montserrat, Segoe UI, sans-serif" font-size="13.5" font-weight="700" fill="#f5e1a4" letter-spacing="0.8">
        quraan.bd • quraan.bd/photocard
      </text>
    </g>
  </g>
</svg>`;
}

// 2. Generate 1200x630 (Standard Open Graph & Alternative Facebook Cover)
export function generateFbGroupCover1200Svg() {
  const width = 1200;
  const height = 630;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    ${fontStyleDef}

    <!-- Background Cosmic Obsidian Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#040609" />
      <stop offset="35%" stop-color="#0a0f18" />
      <stop offset="70%" stop-color="#0f1724" />
      <stop offset="100%" stop-color="#05080c" />
    </linearGradient>

    <!-- Warm Golden Radial Core Glow -->
    <radialGradient id="centerGlow" cx="50%" cy="48%" r="60%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.28" />
      <stop offset="38%" stop-color="#916528" stop-opacity="0.14" />
      <stop offset="75%" stop-color="#b88e58" stop-opacity="0.04" />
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
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#141c26" stop-opacity="0.75" />
    </linearGradient>

    <!-- Divider Gold Line Gradient -->
    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0" />
      <stop offset="25%" stop-color="#dfb76c" stop-opacity="0.9" />
      <stop offset="50%" stop-color="#f5e1a4" stop-opacity="1" />
      <stop offset="75%" stop-color="#dfb76c" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#b88e58" stop-opacity="0" />
    </linearGradient>

    <!-- Filters -->
    <filter id="textGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.7" />
    </filter>
    <filter id="shadowBox" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000000" flood-opacity="0.55" />
    </filter>
    <filter id="glyphShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.5" />
    </filter>
  </defs>

  <!-- Base Background -->
  <rect width="${width}" height="${height}" fill="url(#bgGrad)" />

  <!-- Center Golden Radial Atmosphere -->
  <rect width="${width}" height="${height}" fill="url(#centerGlow)" />

  <!-- Celestial Grid Lines -->
  <g opacity="0.08" stroke="#dfb76c" stroke-width="1" fill="none">
    <circle cx="600" cy="315" r="160" stroke-dasharray="4,8" />
    <circle cx="600" cy="315" r="300" stroke-dasharray="2,10" />
    <circle cx="600" cy="315" r="480" stroke-dasharray="6,12" />
    <line x1="600" y1="40" x2="600" y2="590" stroke-dasharray="2,14" />
    <line x1="80" y1="315" x2="1120" y2="315" stroke-dasharray="2,14" />
  </g>

  <!-- Inner Golden Border Frame -->
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="20" fill="none" stroke="#b88e58" stroke-opacity="0.32" stroke-width="1.5" />
  <rect x="30" y="30" width="${width - 60}" height="${height - 60}" rx="16" fill="none" stroke="#dfb76c" stroke-opacity="0.12" stroke-width="1" />

  <!-- Luxury Corner Brackets -->
  <g stroke="#dfb76c" stroke-width="2.5" fill="none" opacity="0.85">
    <path d="M 44 64 L 44 44 L 64 44" />
    <circle cx="44" cy="44" r="3" fill="#dfb76c" />
    <path d="M ${width - 44} 64 L ${width - 44} 44 L ${width - 64} 44" />
    <circle cx="${width - 44}" cy="44" r="3" fill="#dfb76c" />
    <path d="M 44 ${height - 64} L 44 ${height - 44} L 64 ${height - 44}" />
    <circle cx="44" cy="${height - 44}" r="3" fill="#dfb76c" />
    <path d="M ${width - 44} ${height - 64} L ${width - 44} ${height - 44} L ${width - 64} ${height - 44}" />
    <circle cx="${width - 44}" cy="${height - 44}" r="3" fill="#dfb76c" />
  </g>

  <!-- ==================== TOP BRAND HEADER ==================== -->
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
    <text x="70" y="26" class="bn-font" font-size="24" font-weight="700" fill="#ffffff" letter-spacing="0.5">কুরআন অন্বেষা</text>
    <text x="71" y="45" font-family="Montserrat, Cinzel, Segoe UI, sans-serif" font-size="11.5" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="3">QUR&apos;AN EXPLORER PRO</text>
  </g>

  <!-- Top-Right Badge: অফিসিয়াল ফেসবুক গ্রুপ -->
  <g transform="translate(${width - 68}, 74)">
    <rect x="-310" y="0" width="310" height="36" rx="18" fill="url(#glassGrad)" stroke="#b88e58" stroke-width="1.2" />
    <circle cx="-290" cy="18" r="4" fill="#dfb76c" />
    <text x="-274" y="23" class="bn-font" font-size="13" font-weight="700" fill="#f5e1a4" letter-spacing="0.3">
      অফিসিয়াল ফেসবুক গ্রুপ • quraan.bd
    </text>
  </g>

  <!-- ==================== CENTER HERO SECTION ==================== -->
  <g transform="translate(600, 195)" text-anchor="middle">
    <!-- Sub-Pill Tagline -->
    <rect x="-240" y="-18" width="480" height="34" rx="17" fill="#b88e58" fill-opacity="0.16" stroke="#dfb76c" stroke-opacity="0.5" stroke-width="1" />
    <text x="0" y="4" class="bn-font" font-size="13" font-weight="700" fill="#dfb76c" letter-spacing="0.5">
      কুরআনকে কুরআনের ভাষায় • শব্দমূল • ব্যাকরণ • বিজ্ঞানভিত্তিক তাদাব্বুর
    </text>

    <!-- Main Majestic Title -->
    <text x="0" y="72" font-family="Montserrat, Segoe UI, sans-serif" font-size="52" font-weight="900" fill="#ffffff" letter-spacing="0.5" filter="url(#textGlow)">
      quraan.bd
    </text>

    <!-- Bengali Identity -->
    <text x="0" y="122" class="bn-font" font-size="26" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="0.3">
      কুরআন অন্বেষা — অনুধাবন ও গবেষণার প্ল্যাটফর্ম
    </text>

    <!-- Luminous Divider with Golden Diamond -->
    <g transform="translate(-230, 146)">
      <rect x="0" y="0" width="460" height="2" fill="url(#lineGrad)" />
      <polygon points="230,-5 236,1 230,7 224,1" fill="#f5e1a4" />
    </g>

    <!-- Core Description Lines -->
    <text x="0" y="182" class="bn-font" font-size="16" font-weight="700" fill="#e2e8f0" letter-spacing="0.2">
      শব্দে শব্দে বাংলা অর্থ, প্রামাণ্য অনুবাদ, বৈজ্ঞানিক তাদাব্বুর ও দৃষ্টিনন্দন ফটোকার্ড
    </text>
    <text x="0" y="210" class="bn-font" font-size="14" font-weight="700" fill="#94a3b8" letter-spacing="0.2">
      কুরআনের আলোয় জ্ঞান অর্জন ও সত্য অন্বেষণে একতাবদ্ধ মুসলিম কমিউনিটি
    </text>
  </g>

  <!-- ==================== 4 LUXURY FEATURE MODULE CARDS ==================== -->
  <g transform="translate(68, 455)">
    <!-- 1. শব্দে শব্দে কুরআন -->
    <g transform="translate(0, 0)">
      <rect width="250" height="56" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="24" cy="28" r="5" fill="#dfb76c" />
      <text x="42" y="26" class="bn-font" font-size="13.5" font-weight="700" fill="#ffffff">শব্দে শব্দে কুরআন</text>
      <text x="42" y="44" class="bn-font" font-size="10.5" font-weight="700" fill="#dfb76c">অর্থ ও ব্যাকরণিক রূপ</text>
    </g>

    <!-- 2. বিজ্ঞানভিত্তিক অনুবাদ -->
    <g transform="translate(272, 0)">
      <rect width="250" height="56" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="24" cy="28" r="5" fill="#dfb76c" />
      <text x="42" y="26" class="bn-font" font-size="13.5" font-weight="700" fill="#ffffff">বিজ্ঞানভিত্তিক অনুবাদ</text>
      <text x="42" y="44" class="bn-font" font-size="10.5" font-weight="700" fill="#dfb76c">মহাজাগতিক নিদর্শন ও তাদাব্বুর</text>
    </g>

    <!-- 3. আয়াত ফটোকার্ড জেনারেটর -->
    <g transform="translate(544, 0)">
      <rect width="250" height="56" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="24" cy="28" r="5" fill="#dfb76c" />
      <text x="42" y="26" class="bn-font" font-size="13.5" font-weight="700" fill="#ffffff">আয়াত ফটোকার্ড</text>
      <text x="42" y="44" class="bn-font" font-size="10.5" font-weight="700" fill="#dfb76c">HD পোস্টার ও সোশ্যাল শেয়ার</text>
    </g>

    <!-- 4. গবেষণামূলক প্রবন্ধ -->
    <g transform="translate(816, 0)">
      <rect width="248" height="56" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="24" cy="28" r="5" fill="#dfb76c" />
      <text x="42" y="26" class="bn-font" font-size="13.5" font-weight="700" fill="#ffffff">গবেষণামূলক প্রবন্ধ</text>
      <text x="42" y="44" class="bn-font" font-size="10.5" font-weight="700" fill="#dfb76c">কুরআনিক জীবনদর্শন ও তাফসীর</text>
    </g>
  </g>

  <!-- ==================== BOTTOM FOOTER BAR ==================== -->
  <g transform="translate(68, 560)">
    <!-- Left Quote -->
    <text x="0" y="20" class="bn-font" font-size="12" font-weight="700" fill="#94a3b8" letter-spacing="0.2">
      “অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড” — সূরা আন-নিসা (৪:৮২)
    </text>

    <!-- Right Website URL Badge -->
    <g transform="translate(1064, 4)">
      <rect x="-240" y="0" width="240" height="28" rx="14" fill="#06090f" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1" />
      <circle cx="-224" cy="14" r="4" fill="#10b981" />
      <text x="-210" y="18" font-family="Montserrat, Segoe UI, sans-serif" font-size="11.5" font-weight="700" fill="#f5e1a4" letter-spacing="0.5">
        quraan.bd • quraan.bd/photocard
      </text>
    </g>
  </g>
</svg>`;
}

async function run() {
  const sampleCover = path.join(imagesDir, 'quraan-bd-facebook-cover-1200x630.jpg');
  const force = process.argv.includes('--force') || process.env.FORCE_GENERATE_OG === 'true';

  function syncToOutputPublic() {
    const outputImagesDir = path.join(rootDir, '.output', 'public', 'images');
    if (!fs.existsSync(outputImagesDir)) return;
    const pngPath1640 = path.join(imagesDir, 'facebook-group-cover-1640x856.png');
    const jpgPath1640 = path.join(imagesDir, 'facebook-group-cover-1640x856.jpg');
    const newJpgPath1640 = path.join(imagesDir, 'quraan-bd-facebook-cover-1640x856.jpg');
    const newPngPath1640 = path.join(imagesDir, 'quraan-bd-facebook-cover-1640x856.png');
    const pngPath1200 = path.join(imagesDir, 'facebook-group-cover-1200x630.png');
    const jpgPath1200 = path.join(imagesDir, 'facebook-group-cover-1200x630.jpg');
    const newJpgPath1200 = path.join(imagesDir, 'quraan-bd-facebook-cover-1200x630.jpg');
    const newPngPath1200 = path.join(imagesDir, 'quraan-bd-facebook-cover-1200x630.png');

    if (fs.existsSync(pngPath1640)) fs.copyFileSync(pngPath1640, path.join(outputImagesDir, 'facebook-group-cover-1640x856.png'));
    if (fs.existsSync(jpgPath1640)) fs.copyFileSync(jpgPath1640, path.join(outputImagesDir, 'facebook-group-cover-1640x856.jpg'));
    if (fs.existsSync(newPngPath1640)) fs.copyFileSync(newPngPath1640, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1640x856.png'));
    if (fs.existsSync(newJpgPath1640)) fs.copyFileSync(newJpgPath1640, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1640x856.jpg'));

    if (fs.existsSync(pngPath1200)) fs.copyFileSync(pngPath1200, path.join(outputImagesDir, 'facebook-group-cover-1200x630.png'));
    if (fs.existsSync(jpgPath1200)) fs.copyFileSync(jpgPath1200, path.join(outputImagesDir, 'facebook-group-cover-1200x630.jpg'));
    if (fs.existsSync(newPngPath1200)) fs.copyFileSync(newPngPath1200, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1200x630.png'));
    if (fs.existsSync(newJpgPath1200)) fs.copyFileSync(newJpgPath1200, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1200x630.jpg'));
    console.log('✅ Synced to .output/public/images/*');
  }

  if (fs.existsSync(sampleCover) && !force) {
    console.log('⚡ Facebook group covers already exist. Preserving typography and syncing to .output/public...');
    syncToOutputPublic();
    return;
  }

  console.log('🎨 Generating Official Facebook Group Cover Photos with Embedded TTF Font...');

  // 1. Generate 1640x856 (Facebook Group Standard)
  const svg1640 = generateFbGroupCover1640Svg();
  const buf1640 = Buffer.from(svg1640);

  const pngPath1640 = path.join(imagesDir, 'facebook-group-cover-1640x856.png');
  const jpgPath1640 = path.join(imagesDir, 'facebook-group-cover-1640x856.jpg');
  const newJpgPath1640 = path.join(imagesDir, 'quraan-bd-facebook-cover-1640x856.jpg');
  const newPngPath1640 = path.join(imagesDir, 'quraan-bd-facebook-cover-1640x856.png');

  await sharp(buf1640)
    .png({ quality: 95, compressionLevel: 7 })
    .toFile(pngPath1640);
  fs.copyFileSync(pngPath1640, newPngPath1640);

  await sharp(buf1640)
    .jpeg({ quality: 94, mozjpeg: true })
    .toFile(jpgPath1640);
  fs.copyFileSync(jpgPath1640, newJpgPath1640);
  console.log('✅ Generated 1640x856 (PNG & JPG)');

  // 2. Generate 1200x630 (Alternative 1.91:1)
  const svg1200 = generateFbGroupCover1200Svg();
  const buf1200 = Buffer.from(svg1200);

  const pngPath1200 = path.join(imagesDir, 'facebook-group-cover-1200x630.png');
  const jpgPath1200 = path.join(imagesDir, 'facebook-group-cover-1200x630.jpg');
  const newJpgPath1200 = path.join(imagesDir, 'quraan-bd-facebook-cover-1200x630.jpg');
  const newPngPath1200 = path.join(imagesDir, 'quraan-bd-facebook-cover-1200x630.png');

  await sharp(buf1200)
    .png({ quality: 95, compressionLevel: 7 })
    .toFile(pngPath1200);
  fs.copyFileSync(pngPath1200, newPngPath1200);

  await sharp(buf1200)
    .jpeg({ quality: 94, mozjpeg: true })
    .toFile(jpgPath1200);
  fs.copyFileSync(jpgPath1200, newJpgPath1200);
  console.log('✅ Generated 1200x630 (PNG & JPG)');

  // Also sync to .output/public/images/ if it exists
  const outputImagesDir = path.join(rootDir, '.output', 'public', 'images');
  if (fs.existsSync(outputImagesDir)) {
    fs.copyFileSync(pngPath1640, path.join(outputImagesDir, 'facebook-group-cover-1640x856.png'));
    fs.copyFileSync(jpgPath1640, path.join(outputImagesDir, 'facebook-group-cover-1640x856.jpg'));
    fs.copyFileSync(newPngPath1640, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1640x856.png'));
    fs.copyFileSync(newJpgPath1640, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1640x856.jpg'));

    fs.copyFileSync(pngPath1200, path.join(outputImagesDir, 'facebook-group-cover-1200x630.png'));
    fs.copyFileSync(jpgPath1200, path.join(outputImagesDir, 'facebook-group-cover-1200x630.jpg'));
    fs.copyFileSync(newPngPath1200, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1200x630.png'));
    fs.copyFileSync(newJpgPath1200, path.join(outputImagesDir, 'quraan-bd-facebook-cover-1200x630.jpg'));
    console.log('✅ Synced to .output/public/images/*');
  }

  console.log('🎉 All Facebook Group Cover Photos with Embedded Fonts generated successfully!');
}

run().catch((err) => {
  console.error('❌ Error generating group covers:', err);
  process.exit(1);
});

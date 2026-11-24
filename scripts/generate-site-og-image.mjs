// scripts/generate-site-og-image.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const ogDir = path.join(publicDir, 'og');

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

export function generateSiteOgSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    ${fontStyleDef}
    <!-- Background Cosmic Obsidian Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#05070a" />
      <stop offset="45%" stop-color="#0b1017" />
      <stop offset="85%" stop-color="#101722" />
      <stop offset="100%" stop-color="#090d14" />
    </linearGradient>

    <!-- Warm Golden Radial Core Glow -->
    <radialGradient id="centerGlow" cx="50%" cy="46%" r="58%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.22" />
      <stop offset="40%" stop-color="#916528" stop-opacity="0.10" />
      <stop offset="75%" stop-color="#b88e58" stop-opacity="0.03" />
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

  <!-- Subtle Celestial Grid Lines -->
  <g opacity="0.08" stroke="#dfb76c" stroke-width="1" fill="none">
    <circle cx="600" cy="315" r="160" stroke-dasharray="4,8" />
    <circle cx="600" cy="315" r="300" stroke-dasharray="2,10" />
    <circle cx="600" cy="315" r="480" stroke-dasharray="6,12" />
    <line x1="600" y1="40" x2="600" y2="590" stroke-dasharray="2,14" />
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

  <!-- ==================== TOP HEADER ==================== -->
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
    <text x="70" y="26" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="0.5">কুরআন অন্বেষা</text>
    <text x="71" y="45" font-family="Montserrat, Cinzel, Segoe UI, sans-serif" font-size="11.5" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="3">QUR&apos;AN EXPLORER PRO</text>
  </g>

  <!-- Top-Right Badge: ৪:৮২ ফিল্টার টেস্ট ও বৈজ্ঞানিক অনুবাদ -->
  <g transform="translate(1132, 74)">
    <rect x="-330" y="0" width="330" height="36" rx="18" fill="url(#glassGrad)" stroke="#b88e58" stroke-width="1.2" />
    <circle cx="-308" cy="18" r="4" fill="#dfb76c" />
    <text x="-292" y="23" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f5e1a4">
      ৪:৮২ ফিল্টার টেস্ট ও বিজ্ঞানভিত্তিক গবেষণা
    </text>
  </g>

  <!-- ==================== CENTER HERO SECTION ==================== -->
  <g transform="translate(600, 205)" text-anchor="middle">
    <!-- Tagline Sub-Pill -->
    <rect x="-230" y="-18" width="460" height="34" rx="17" fill="#b88e58" fill-opacity="0.14" stroke="#dfb76c" stroke-opacity="0.45" stroke-width="1" />
    <text x="0" y="4" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13.5" font-weight="600" fill="#dfb76c" letter-spacing="0.5">
      কুরআনকে কুরআনের ভাষায় • শব্দমূল • ব্যাকরণ • ভাবানুবাদ
    </text>

    <!-- Main Majestic Title -->
    <text x="0" y="70" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="48" font-weight="800" fill="#ffffff" letter-spacing="-0.5" filter="url(#textGlow)">
      কুরআন বুঝে পড়ুন — কুরআন অন্বেষা
    </text>

    <!-- Sub-Headline in Radiant Gold -->
    <text x="0" y="118" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="24" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="0.2">
      সহজ বাংলা, শব্দে শব্দে অর্থ ও বিজ্ঞানভিত্তিক অনুবাদ
    </text>

    <!-- Luminous Divider with Golden Diamond -->
    <g transform="translate(-220, 142)">
      <rect x="0" y="0" width="440" height="2" fill="url(#lineGrad)" />
      <polygon points="220,-5 226,1 220,7 214,1" fill="#f5e1a4" />
    </g>

    <!-- Core Description Lines -->
    <text x="0" y="176" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="16.5" font-weight="400" fill="#cbd5e1" letter-spacing="0.2">
      পবিত্র কুরআনের প্রতিটি শব্দের ব্যাকরণগত ব্যুৎপত্তি, শাব্দিক ও সহজ ভাবানুবাদ, নির্ভরযোগ্য তাফসীর
    </text>
    <text x="0" y="206" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="16" font-weight="400" fill="#94a3b8" letter-spacing="0.2">
      এবং কুরআনের সার্বজনীন ইনফরমেশন আর্কিটেকচার ও ৪:৮২ ফিল্টার টেস্ট সমন্বিত পূর্ণাঙ্গ গবেষণা প্ল্যাটফর্ম।
    </text>
  </g>

  <!-- ==================== 4 FEATURE MODULE CARDS ==================== -->
  <g transform="translate(68, 460)">
    <!-- 1. কুরআন পাঠ ও অনুবাদ -->
    <g transform="translate(0, 0)">
      <rect width="250" height="50" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.38" stroke-width="1.2" />
      <circle cx="24" cy="25" r="5" fill="#dfb76c" />
      <text x="40" y="24" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc">কুরআন পাঠ ও অডিও</text>
      <text x="40" y="40" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="10.5" font-weight="400" fill="#dfb76c">সহজ ভাবানুবাদ ও তাফসীর</text>
    </g>

    <!-- 2. শব্দে শব্দে অভিধান -->
    <g transform="translate(272, 0)">
      <rect width="250" height="50" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.38" stroke-width="1.2" />
      <circle cx="24" cy="25" r="5" fill="#dfb76c" />
      <text x="40" y="24" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc">শব্দে শব্দে অভিধান</text>
      <text x="40" y="40" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="10.5" font-weight="400" fill="#dfb76c">শব্দমূল ও ব্যাকরণিক রূপ</text>
    </g>

    <!-- 3. বিজ্ঞানভিত্তিক গবেষণা -->
    <g transform="translate(544, 0)">
      <rect width="250" height="50" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.38" stroke-width="1.2" />
      <circle cx="24" cy="25" r="5" fill="#dfb76c" />
      <text x="40" y="24" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc">বিজ্ঞানভিত্তিক অনুবাদ</text>
      <text x="40" y="40" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="10.5" font-weight="400" fill="#dfb76c">মহাজাগতিক ও সাইবারনেটিক্স</text>
    </g>

    <!-- 4. ৪:৮২ ফিল্টার টেস্ট -->
    <g transform="translate(816, 0)">
      <rect width="248" height="50" rx="14" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.38" stroke-width="1.2" />
      <circle cx="24" cy="25" r="5" fill="#dfb76c" />
      <text x="40" y="24" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc">৪:৮২ ফিল্টার টেস্ট</text>
      <text x="40" y="40" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="10.5" font-weight="400" fill="#dfb76c">লজিক্যাল নন-কন্ট্রাডিকশন</text>
    </g>
  </g>

  <!-- ==================== FOOTER ==================== -->
  <g transform="translate(68, 560)">
    <text x="0" y="8" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">
      “অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড” — সূরা আন-নিসা (৪:৮২)
    </text>

    <!-- Domains Badge (Right) -->
    <g transform="translate(1064, 0)">
      <rect x="-260" y="-14" width="260" height="32" rx="16" fill="#0d141d" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1" />
      <circle cx="-242" cy="2" r="4.5" fill="#10b981" />
      <text x="-120" y="7" font-family="Montserrat, Segoe UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc" text-anchor="middle" letter-spacing="0.5">
        quraan.bd <tspan fill="#dfb76c">•</tspan> wooniche.com
      </text>
    </g>
  </g>
</svg>`;
}

export function generatePhotocardOgSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    ${fontStyleDef}
    <!-- Background Cosmic Obsidian Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#05070a" />
      <stop offset="45%" stop-color="#0b1017" />
      <stop offset="85%" stop-color="#101722" />
      <stop offset="100%" stop-color="#090d14" />
    </linearGradient>

    <!-- Warm Golden Radial Core Glow -->
    <radialGradient id="centerGlow" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#b88e58" stop-opacity="0.25" />
      <stop offset="40%" stop-color="#916528" stop-opacity="0.10" />
      <stop offset="80%" stop-color="#b88e58" stop-opacity="0.02" />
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

  <!-- Subtle Celestial Grid Lines & Motifs -->
  <g opacity="0.07" stroke="#dfb76c" stroke-width="1" fill="none">
    <circle cx="600" cy="315" r="240" stroke-dasharray="4,8" />
    <circle cx="600" cy="315" r="420" stroke-dasharray="2,10" />
    <polygon points="600,100 635,280 815,315 635,350 600,530 565,350 385,315 565,280" />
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
    <text x="70" y="26" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="0.5">কুরআন অন্বেষা</text>
    <text x="71" y="45" font-family="Montserrat, Cinzel, Segoe UI, sans-serif" font-size="11.5" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="3">QUR&apos;AN EXPLORER PRO</text>
  </g>

  <!-- Top-Right Category Badge -->
  <g transform="translate(1132, 74)">
    <rect x="-240" y="0" width="240" height="36" rx="18" fill="url(#glassGrad)" stroke="#b88e58" stroke-width="1.2" />
    <circle cx="-218" cy="18" r="4" fill="#dfb76c" />
    <text x="-202" y="23" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f5e1a4">
      ফটোকার্ড জেনারেটর
    </text>
  </g>

  <!-- ==================== MAIN CONTENT ==================== -->
  <g transform="translate(600, 210)" text-anchor="middle">
    <!-- Feature Tagline Pill -->
    <rect x="-190" y="-18" width="380" height="34" rx="17" fill="#b88e58" fill-opacity="0.14" stroke="#dfb76c" stroke-opacity="0.45" stroke-width="1" />
    <text x="0" y="4" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13.5" font-weight="600" fill="#dfb76c" letter-spacing="0.5">
      শব্দে শব্দে ও পূর্ণাঙ্গ আয়াতের সোশ্যাল কার্ড
    </text>

    <!-- Main Majestic Title -->
    <text x="0" y="72" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="48" font-weight="800" fill="#ffffff" filter="url(#textGlow)">
      কুরআন আয়াত ফটোকার্ড জেনারেটর
    </text>

    <!-- Sub-Headline -->
    <text x="0" y="122" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="24" font-weight="700" fill="url(#goldTextGrad)">
      দৃষ্টিনন্দন সোশ্যাল ইমেজ তৈরি ও হাই-রেজোলিউশন ডাউনলোড
    </text>

    <!-- Divider Line with Diamond -->
    <g transform="translate(-200, 148)">
      <rect x="0" y="0" width="400" height="2" fill="url(#lineGrad)" />
      <polygon points="200,-5 206,1 200,7 194,1" fill="#f5e1a4" />
    </g>

    <!-- Description -->
    <text x="0" y="180" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="17" font-weight="400" fill="#cbd5e1">
      পবিত্র কুরআনের যেকোনো সুরার নির্দিষ্ট আয়াত নির্বাচন করুন, শব্দে শব্দে অর্থ ও বিজ্ঞানভিত্তিক অনুবাদ যুক্ত করুন
    </text>
    <text x="0" y="210" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="16" font-weight="400" fill="#94a3b8">
      এবং ফেসবুক, হোয়াটসঅ্যাপ ও ইনস্টাগ্রামের জন্য ইনস্ট্যান্ট প্রিমিয়াম ফটোকার্ড বানিয়ে শেয়ার করুন।
    </text>
  </g>

  <!-- ==================== 3 FEATURE PILLS ==================== -->
  <g transform="translate(150, 480)">
    <!-- Pill 1 -->
    <g transform="translate(0, 0)">
      <rect width="270" height="42" rx="21" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.38" stroke-width="1.2" />
      <circle cx="22" cy="21" r="5" fill="#dfb76c" />
      <text x="36" y="26" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc">
        শব্দে শব্দে বাংলা অর্থ
      </text>
    </g>

    <!-- Pill 2 -->
    <g transform="translate(315, 0)">
      <rect width="270" height="42" rx="21" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.38" stroke-width="1.2" />
      <circle cx="22" cy="21" r="5" fill="#dfb76c" />
      <text x="36" y="26" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc">
        আধুনিক ও বিজ্ঞানভিত্তিক অনুবাদ
      </text>
    </g>

    <!-- Pill 3 -->
    <g transform="translate(630, 0)">
      <rect width="270" height="42" rx="21" fill="url(#glassGrad)" stroke="#b88e58" stroke-opacity="0.38" stroke-width="1.2" />
      <circle cx="22" cy="21" r="5" fill="#dfb76c" />
      <text x="36" y="26" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc">
        এইচডি ইমেজ সেভ ও শেয়ার
      </text>
    </g>
  </g>

  <!-- ==================== FOOTER ==================== -->
  <g transform="translate(68, 564)">
    <text x="0" y="8" font-family="Noto Sans Bengali, Nirmala UI, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">
      কুরআন অন্বেষা — Quran Explorer | পবিত্র কুরআনের আয়াত ফটোকার্ড মেকার
    </text>

    <!-- Domains Badge -->
    <g transform="translate(1064, 0)">
      <rect x="-240" y="-14" width="240" height="32" rx="16" fill="#0d141d" stroke="#b88e58" stroke-opacity="0.45" stroke-width="1" />
      <circle cx="-222" cy="2" r="4.5" fill="#10b981" />
      <text x="-110" y="7" font-family="Montserrat, Segoe UI, sans-serif" font-size="13" font-weight="700" fill="#f8fafc" text-anchor="middle" letter-spacing="0.5">
        quraan.bd/photocard
      </text>
    </g>
  </g>
</svg>`;
}

export async function generatePhotocardMockupOg(outPngPath, outJpgPath) {
  const userImgPath = path.join(publicDir, 'images', 'photocard-ui-source.png');
  if (!fs.existsSync(userImgPath)) {
    const photocardSvg = generatePhotocardOgSvg();
    const photocardSvgBuffer = Buffer.from(photocardSvg);
    await sharp(photocardSvgBuffer)
      .png({ quality: 95, compressionLevel: 8 })
      .toFile(outPngPath);
    await sharp(photocardSvgBuffer)
      .jpeg({ quality: 92, mozjpeg: true })
      .toFile(outJpgPath);
    return;
  }

  const meta = await sharp(userImgPath).metadata();
  const cropped = await sharp(userImgPath)
    .extract({
      left: 0,
      top: 0,
      width: meta.width,
      height: meta.height - 8
    })
    .toBuffer();

  const targetWidth = 1140;
  const resizedShot = await sharp(cropped)
    .resize({ width: targetWidth })
    .toBuffer();

  const shotMeta = await sharp(resizedShot).metadata();
  const shotHeight = shotMeta.height;
  const titlebarHeight = 36;
  const totalWindowHeight = shotHeight + titlebarHeight;

  const titlebarSvg = Buffer.from(
    `<svg width="${targetWidth}" height="${titlebarHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tbGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#141c26" />
          <stop offset="100%" stop-color="#0d131c" />
        </linearGradient>
      </defs>
      <rect width="${targetWidth}" height="${titlebarHeight}" rx="14" fill="url(#tbGrad)" />
      <rect y="18" width="${targetWidth}" height="18" fill="url(#tbGrad)" />
      <circle cx="24" cy="18" r="5" fill="#ef4444" opacity="0.85" />
      <circle cx="40" cy="18" r="5" fill="#eab308" opacity="0.85" />
      <circle cx="56" cy="18" r="5" fill="#10b981" opacity="0.85" />
      <rect x="${Math.floor((targetWidth - 300) / 2)}" y="6" width="300" height="24" rx="12" fill="#06090e" stroke="#b88e58" stroke-opacity="0.35" stroke-width="1" />
      <circle cx="${Math.floor((targetWidth - 300) / 2) + 16}" cy="18" r="3.5" fill="#10b981" />
      <text x="${Math.floor(targetWidth / 2)}" y="22" font-family="Montserrat, Segoe UI, sans-serif" font-size="11.5" font-weight="600" fill="#dfb76c" text-anchor="middle" letter-spacing="0.5">
        🔒 quraan.bd/photocard
      </text>
      <line x1="0" y1="${titlebarHeight}" x2="${targetWidth}" y2="${titlebarHeight}" stroke="#b88e58" stroke-opacity="0.3" stroke-width="1" />
    </svg>`
  );

  const windowComposite = await sharp({
    create: {
      width: targetWidth,
      height: totalWindowHeight,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([
      { input: titlebarSvg, top: 0, left: 0 },
      { input: resizedShot, top: titlebarHeight, left: 0 }
    ])
    .png()
    .toBuffer();

  const maskSvg = Buffer.from(
    `<svg width="${targetWidth}" height="${totalWindowHeight}">
      <rect width="${targetWidth}" height="${totalWindowHeight}" rx="14" fill="#fff" />
    </svg>`
  );

  const roundedWindow = await sharp(windowComposite)
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const outerBorderSvg = Buffer.from(
    `<svg width="${targetWidth + 2}" height="${totalWindowHeight + 2}">
      <rect x="1" y="1" width="${targetWidth}" height="${totalWindowHeight}" rx="14" fill="none" stroke="#b88e58" stroke-width="1.8" stroke-opacity="0.55" />
    </svg>`
  );

  const topOffset = Math.floor((630 - totalWindowHeight) / 2);
  const leftOffset = Math.floor((1200 - targetWidth) / 2);

  const bgSvg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#040609" />
        <stop offset="40%" stop-color="#090f18" />
        <stop offset="70%" stop-color="#0e1622" />
        <stop offset="100%" stop-color="#05070b" />
      </linearGradient>
      <radialGradient id="centerGlow" cx="50%" cy="48%" r="60%">
        <stop offset="0%" stop-color="#b88e58" stop-opacity="0.32" />
        <stop offset="50%" stop-color="#8a5c20" stop-opacity="0.10" />
        <stop offset="85%" stop-color="#b88e58" stop-opacity="0.02" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bgGrad)" />
    <rect width="1200" height="630" fill="url(#centerGlow)" />
    <rect x="10" y="10" width="1180" height="610" rx="16" fill="none" stroke="#b88e58" stroke-opacity="0.22" stroke-width="1.2" />
    <rect x="14" y="14" width="1172" height="602" rx="13" fill="none" stroke="#dfb76c" stroke-opacity="0.08" stroke-width="1" />
    <g stroke="#dfb76c" stroke-width="2" fill="none" opacity="0.75">
      <path d="M 22 36 L 22 22 L 36 22" />
      <path d="M 1178 36 L 1178 22 L 1164 22" />
      <path d="M 22 594 L 22 608 L 36 608" />
      <path d="M 1178 594 L 1178 608 L 1164 608" />
    </g>
  </svg>`;

  const bgBuffer = await sharp(Buffer.from(bgSvg)).png().toBuffer();

  const finalPng = await sharp(bgBuffer)
    .composite([
      { input: roundedWindow, top: topOffset, left: leftOffset },
      { input: outerBorderSvg, top: topOffset - 1, left: leftOffset - 1 }
    ])
    .png({ quality: 95, compressionLevel: 7, palette: false })
    .toBuffer();

  fs.writeFileSync(outPngPath, finalPng);

  await sharp(finalPng)
    .jpeg({ quality: 94, mozjpeg: true })
    .toFile(outJpgPath);
}

export async function generateSiteOgImages() {
  if (!fs.existsSync(ogDir)) {
    fs.mkdirSync(ogDir, { recursive: true });
  }

  const pngPath = path.join(publicDir, 'og-image.png');
  const jpgPath = path.join(publicDir, 'og-image.jpg');
  const previewPngPath = path.join(publicDir, 'og-preview.png');
  const previewJpgPath = path.join(publicDir, 'og-preview.jpg');
  const goldenPngPath = path.join(publicDir, 'og-preview-golden.png');
  const goldenJpgPath = path.join(publicDir, 'og-preview-golden.jpg');
  const v2PngPath = path.join(publicDir, 'og-preview-v2.png');
  const v2JpgPath = path.join(publicDir, 'og-preview-v2.jpg');
  const v3PngPath = path.join(publicDir, 'og-preview-v3.png');
  const v3JpgPath = path.join(publicDir, 'og-preview-v3.jpg');

  const photocardPngPath = path.join(ogDir, 'photocard.png');
  const photocardJpgPath = path.join(ogDir, 'photocard.jpg');
  const photocardPreviewPngPath = path.join(ogDir, 'photocard-preview.png');
  const photocardPreviewJpgPath = path.join(ogDir, 'photocard-preview.jpg');

  function syncToOutputPublic() {
    const outputPublic = path.join(rootDir, '.output', 'public');
    if (!fs.existsSync(outputPublic)) return;

    const filesToSync = [
      [pngPath, 'og-image.png'],
      [jpgPath, 'og-image.jpg'],
      [previewPngPath, 'og-preview.png'],
      [previewJpgPath, 'og-preview.jpg'],
      [goldenPngPath, 'og-preview-golden.png'],
      [goldenJpgPath, 'og-preview-golden.jpg'],
      [v2PngPath, 'og-preview-v2.png'],
      [v2JpgPath, 'og-preview-v2.jpg'],
      [v3PngPath, 'og-preview-v3.png'],
      [v3JpgPath, 'og-preview-v3.jpg'],
      [photocardPngPath, 'og/photocard.png'],
      [photocardJpgPath, 'og/photocard.jpg'],
      [photocardPreviewPngPath, 'og/photocard-preview.png'],
      [photocardPreviewJpgPath, 'og/photocard-preview.jpg'],
    ];

    for (const [src, relDest] of filesToSync) {
      if (fs.existsSync(src)) {
        const dest = path.join(outputPublic, relDest);
        const destDir = path.dirname(dest);
        if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
        fs.copyFileSync(src, dest);
      }
    }
    console.log('✅ Synced pristine golden OG images to .output/public');
  }

  const force = process.argv.includes('--force') || process.env.FORCE_GENERATE_OG === 'true';

  // Safeguard: Never regenerate and overwrite crisp typography on headless Linux CI
  // where Bengali font rendering falls back to tofu / hex boxes.
  if (fs.existsSync(v3JpgPath) && !force) {
    console.log('⚡ Pristine golden OG images already exist. Preserving typography and syncing...');
    syncToOutputPublic();
    return;
  }

  console.log('🎨 Generating Brand New Golden Site Open Graph Images (og-image.jpg / og-preview.jpg / photocard.png)...');

  // 1. Root Site OG Images
  const siteSvg = generateSiteOgSvg();
  const siteSvgBuffer = Buffer.from(siteSvg);

  await sharp(siteSvgBuffer)
    .png({ quality: 95, compressionLevel: 8 })
    .toFile(pngPath);
  fs.copyFileSync(pngPath, previewPngPath);
  fs.copyFileSync(pngPath, goldenPngPath);
  fs.copyFileSync(pngPath, v2PngPath);
  fs.copyFileSync(pngPath, v3PngPath);
  console.log('✅ Generated public/og-image.png, og-preview.png, og-preview-golden.png, v2 & v3 (1200x630)');

  await sharp(siteSvgBuffer)
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(jpgPath);
  fs.copyFileSync(jpgPath, previewJpgPath);
  fs.copyFileSync(jpgPath, goldenJpgPath);
  fs.copyFileSync(jpgPath, v2JpgPath);
  fs.copyFileSync(jpgPath, v3JpgPath);
  console.log('✅ Generated public/og-image.jpg, og-preview.jpg, og-preview-golden.jpg, v2 & v3 (1200x630)');

  // 2. Dedicated Photocard OG Image (Ultra Mockup)
  await generatePhotocardMockupOg(photocardPngPath, photocardJpgPath);
  fs.copyFileSync(photocardPngPath, photocardPreviewPngPath);
  fs.copyFileSync(photocardJpgPath, photocardPreviewJpgPath);
  console.log('✅ Generated public/og/photocard.png & photocard.jpg & photocard-preview.jpg (1200x630)');

  // 3. Sync to .output/public if it exists
  syncToOutputPublic();

  console.log('✨ All Site & Photocard Open Graph Images generated successfully!');
}

// Run directly if invoked from CLI
if (process.argv[1] && process.argv[1].endsWith('generate-site-og-image.mjs')) {
  generateSiteOgImages().catch(err => {
    console.error('❌ Failed to generate site OG images:', err);
    process.exit(1);
  });
}

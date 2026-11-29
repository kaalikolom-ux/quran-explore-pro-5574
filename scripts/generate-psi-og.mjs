import sharp from "sharp";
import fs from "fs";
import path from "path";

// 1200x630 Open Graph Image generator for Google PageSpeed Insights (pagespeed.quraan.bd)
const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradients -->
    <radialGradient id="bgGlowCyan" cx="15%" cy="20%" r="50%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#080e1a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgGlowEmerald" cx="85%" cy="20%" r="45%">
      <stop offset="0%" stop-color="#059669" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#080e1a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgGlowGold" cx="50%" cy="85%" r="60%">
      <stop offset="0%" stop-color="#d97706" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#080e1a" stop-opacity="0"/>
    </radialGradient>

    <!-- Gauge Ring Gradients -->
    <linearGradient id="ringGreen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>

    <!-- Card Background -->
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#131e33" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#0a1221" stop-opacity="0.95"/>
    </linearGradient>

    <!-- Badge Gold Gradient -->
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>

  <!-- Deep Dark Luxury Background -->
  <rect width="1200" height="630" fill="#070c16"/>
  <rect width="1200" height="630" fill="url(#bgGlowCyan)"/>
  <rect width="1200" height="630" fill="url(#bgGlowEmerald)"/>
  <rect width="1200" height="630" fill="url(#bgGlowGold)"/>

  <!-- Subtle Cyber Grid Lines -->
  <g stroke="#38bdf8" stroke-opacity="0.05" stroke-width="1">
    <line x1="0" y1="100" x2="1200" y2="100"/>
    <line x1="0" y1="200" x2="1200" y2="200"/>
    <line x1="0" y1="300" x2="1200" y2="300"/>
    <line x1="0" y1="400" x2="1200" y2="400"/>
    <line x1="0" y1="500" x2="1200" y2="500"/>
    <line x1="200" y1="0" x2="200" y2="630"/>
    <line x1="400" y1="0" x2="400" y2="630"/>
    <line x1="600" y1="0" x2="600" y2="630"/>
    <line x1="800" y1="0" x2="800" y2="630"/>
    <line x1="1000" y1="0" x2="1000" y2="630"/>
  </g>

  <!-- Outer Border Frame -->
  <rect x="24" y="24" width="1152" height="582" rx="28" fill="none" stroke="#38bdf8" stroke-opacity="0.25" stroke-width="1.5"/>

  <!-- TOP BAR -->
  <!-- PSI Icon Badge -->
  <g transform="translate(60, 56)">
    <!-- Icon Box -->
    <rect width="52" height="52" rx="14" fill="#0b1628" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1.5"/>
    <!-- PageSpeed Gauge SVG -->
    <g transform="translate(10, 10)">
      <path d="M16 6a10 10 0 0 0-10 10c0 2.55.95 4.88 2.52 6.65" stroke="#ef4444" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M16 6a10 10 0 0 1 7.07 2.93" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M25.66 12.34A10 10 0 0 1 26 16c0 2.55-.95 4.88-2.52 6.65" stroke="#10b981" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M16 16l4-5" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="16" cy="16" r="2.5" fill="#38bdf8"/>
    </g>
    <!-- Brand Title -->
    <text x="68" y="27" font-family="'Segoe UI', -apple-system, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">Google PageSpeed Insights</text>
    <text x="68" y="47" font-family="'Segoe UI', -apple-system, Arial, sans-serif" font-size="13" font-weight="600" fill="#38bdf8" letter-spacing="1">CORE WEB VITALS • LIGHTHOUSE V5</text>
  </g>

  <!-- Top Right: Quran Explore Pro Badge -->
  <g transform="translate(860, 56)">
    <rect width="280" height="52" rx="14" fill="#151b1e" stroke="#f59e0b" stroke-opacity="0.5" stroke-width="1.5"/>
    <circle cx="28" cy="26" r="12" fill="#d97706" fill-opacity="0.2"/>
    <text x="28" y="31" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="bold" fill="#fbbf24" text-anchor="middle">ق</text>
    <text x="48" y="25" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="14" font-weight="700" fill="#fbbf24">কুরআন অন্বেষা</text>
    <text x="48" y="42" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="500" fill="#cbd5e1">quraan.bd/speedtest</text>
  </g>

  <!-- CENTER HERO TITLE -->
  <g transform="translate(60, 160)">
    <text x="0" y="40" font-family="'Segoe UI', 'Nirmala UI', -apple-system, Arial, sans-serif" font-size="40" font-weight="800" fill="#ffffff">গুগল পেজস্পিড ইনসাইটস ও পারফরম্যান্স অডিট</text>
    <text x="0" y="78" font-family="'Segoe UI', -apple-system, Arial, sans-serif" font-size="19" font-weight="500" fill="#94a3b8">Real-Time Mobile &amp; Desktop Core Web Vitals, Diagnostics &amp; SEO Health</text>
  </g>

  <!-- 4 LIGHTHOUSE SCORE GAUGES -->
  <g transform="translate(60, 275)">
    <!-- Container Card -->
    <rect width="1080" height="185" rx="20" fill="url(#cardGrad)" stroke="#38bdf8" stroke-opacity="0.2" stroke-width="1.5"/>

    <!-- 1. Performance Gauge -->
    <g transform="translate(135, 92)">
      <!-- Track Circle -->
      <circle cx="0" cy="0" r="54" fill="none" stroke="#064e3b" stroke-width="9"/>
      <!-- Active Progress Circle (98%) -->
      <circle cx="0" cy="0" r="54" fill="none" stroke="#10b981" stroke-width="9" stroke-dasharray="339.29" stroke-dashoffset="6.78" stroke-linecap="round" transform="rotate(-90)"/>
      <text x="0" y="11" font-family="'Segoe UI', Arial, sans-serif" font-size="34" font-weight="800" fill="#10b981" text-anchor="middle">98</text>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">পারফরম্যান্স</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="500" fill="#64748b" text-anchor="middle">Performance</text>
    </g>

    <!-- 2. Accessibility Gauge -->
    <g transform="translate(405, 92)">
      <circle cx="0" cy="0" r="54" fill="none" stroke="#064e3b" stroke-width="9"/>
      <circle cx="0" cy="0" r="54" fill="none" stroke="#10b981" stroke-width="9" stroke-dasharray="339.29" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90)"/>
      <text x="0" y="11" font-family="'Segoe UI', Arial, sans-serif" font-size="34" font-weight="800" fill="#10b981" text-anchor="middle">100</text>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">অ্যাক্সেসিবিলিটি</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="500" fill="#64748b" text-anchor="middle">Accessibility</text>
    </g>

    <!-- 3. Best Practices Gauge -->
    <g transform="translate(675, 92)">
      <circle cx="0" cy="0" r="54" fill="none" stroke="#064e3b" stroke-width="9"/>
      <circle cx="0" cy="0" r="54" fill="none" stroke="#10b981" stroke-width="9" stroke-dasharray="339.29" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90)"/>
      <text x="0" y="11" font-family="'Segoe UI', Arial, sans-serif" font-size="34" font-weight="800" fill="#10b981" text-anchor="middle">100</text>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">বেস্ট প্র্যাকটিস</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="500" fill="#64748b" text-anchor="middle">Best Practices</text>
    </g>

    <!-- 4. SEO Gauge -->
    <g transform="translate(945, 92)">
      <circle cx="0" cy="0" r="54" fill="none" stroke="#064e3b" stroke-width="9"/>
      <circle cx="0" cy="0" r="54" fill="none" stroke="#10b981" stroke-width="9" stroke-dasharray="339.29" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90)"/>
      <text x="0" y="11" font-family="'Segoe UI', Arial, sans-serif" font-size="34" font-weight="800" fill="#10b981" text-anchor="middle">100</text>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">এসইও স্কোর</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="500" fill="#64748b" text-anchor="middle">SEO Health</text>
    </g>
  </g>

  <!-- BOTTOM METRICS & FOOTER BAR -->
  <g transform="translate(60, 480)">
    <!-- Metric Pill 1: LCP -->
    <g transform="translate(0, 0)">
      <rect width="250" height="42" rx="10" fill="#0b1626" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">LCP: <tspan fill="#10b981" font-weight="800">0.8 s</tspan> (Good)</text>
    </g>

    <!-- Metric Pill 2: INP -->
    <g transform="translate(270, 0)">
      <rect width="250" height="42" rx="10" fill="#0b1626" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">INP: <tspan fill="#10b981" font-weight="800">42 ms</tspan> (Good)</text>
    </g>

    <!-- Metric Pill 3: CLS -->
    <g transform="translate(540, 0)">
      <rect width="250" height="42" rx="10" fill="#0b1626" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">CLS: <tspan fill="#10b981" font-weight="800">0.001</tspan> (Good)</text>
    </g>

    <!-- Metric Pill 4: TTFB -->
    <g transform="translate(810, 0)">
      <rect width="270" height="42" rx="10" fill="#0b1626" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">TTFB: <tspan fill="#10b981" font-weight="800">85 ms</tspan> (Fast)</text>
    </g>

    <!-- Bottom URL and Edge info -->
    <g transform="translate(0, 78)">
      <text x="0" y="16" font-family="'Courier New', monospace" font-size="20" font-weight="700" fill="#38bdf8" letter-spacing="1">https://pagespeed.quraan.bd/</text>
      <text x="1080" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="#64748b" text-anchor="end">Cloudflare Dhaka Edge • Free Instant Report • Powered by Quraan.BD</text>
    </g>
  </g>
</svg>
`;

async function main() {
  const destDir = "C:/google-pagespeed-inside/public";
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const svgBuffer = Buffer.from(svg);

  // Generate og-image.jpg
  const jpgPath = path.join(destDir, "og-image.jpg");
  await sharp(svgBuffer)
    .jpeg({ quality: 92, chromaSubsampling: "4:2:0" })
    .toFile(jpgPath);

  // Generate og-image.png
  const pngPath = path.join(destDir, "og-image.png");
  await sharp(svgBuffer)
    .png({ compressionLevel: 8 })
    .toFile(pngPath);

  console.log("Successfully generated:");
  console.log(" -", jpgPath, fs.statSync(jpgPath).size, "bytes");
  console.log(" -", pngPath, fs.statSync(pngPath).size, "bytes");
}

main().catch(err => {
  console.error("Error generating OG image:", err);
  process.exit(1);
});

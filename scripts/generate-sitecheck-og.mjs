import sharp from "sharp";
import fs from "fs";
import path from "path";

// 1200x630 Open Graph Image generator for Sitecheck (sitecheck.quraan.bd)
const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradients -->
    <radialGradient id="bgGlowEmerald" cx="20%" cy="20%" r="55%">
      <stop offset="0%" stop-color="#059669" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#060c14" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgGlowCyan" cx="80%" cy="20%" r="50%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#060c14" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgGlowGold" cx="50%" cy="85%" r="60%">
      <stop offset="0%" stop-color="#d97706" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#060c14" stop-opacity="0"/>
    </radialGradient>

    <!-- Card Background -->
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0f1d2e" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#09131f" stop-opacity="0.95"/>
    </linearGradient>
  </defs>

  <!-- Deep Dark Luxury Background -->
  <rect width="1200" height="630" fill="#060a12"/>
  <rect width="1200" height="630" fill="url(#bgGlowEmerald)"/>
  <rect width="1200" height="630" fill="url(#bgGlowCyan)"/>
  <rect width="1200" height="630" fill="url(#bgGlowGold)"/>

  <!-- Subtle Cyber Grid Lines -->
  <g stroke="#10b981" stroke-opacity="0.05" stroke-width="1">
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
  <rect x="24" y="24" width="1152" height="582" rx="28" fill="none" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.5"/>

  <!-- TOP BAR -->
  <!-- Shield Icon Badge -->
  <g transform="translate(60, 56)">
    <rect width="52" height="52" rx="14" fill="#061f1a" stroke="#10b981" stroke-opacity="0.5" stroke-width="1.5"/>
    <!-- Shield Check Icon -->
    <g transform="translate(14, 14)">
      <path d="M12 2L3 6v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V6l-9-4z" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M9 12l2 2 4-4" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </g>
    <!-- Brand Title -->
    <text x="68" y="27" font-family="'Segoe UI', -apple-system, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">SiteCheck Security Scanner</text>
    <text x="68" y="47" font-family="'Segoe UI', -apple-system, Arial, sans-serif" font-size="13" font-weight="600" fill="#10b981" letter-spacing="1">MALWARE • BLACKLIST • SSL/TLS • HEADERS</text>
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
    <text x="0" y="40" font-family="'Segoe UI', 'Nirmala UI', -apple-system, Arial, sans-serif" font-size="40" font-weight="800" fill="#ffffff">সাইট চেক — ওয়েবসাইট ম্যালওয়্যার ও সিকিউরিটি স্ক্যানার</text>
    <text x="0" y="78" font-family="'Segoe UI', -apple-system, Arial, sans-serif" font-size="19" font-weight="500" fill="#94a3b8">Free Instant Website Malware Scan, SSL Audit &amp; Domain Reputation Check</text>
  </g>

  <!-- 4 SECURITY FEATURE CARDS -->
  <g transform="translate(60, 275)">
    <!-- Container Card -->
    <rect width="1080" height="185" rx="20" fill="url(#cardGrad)" stroke="#10b981" stroke-opacity="0.25" stroke-width="1.5"/>

    <!-- 1. Malware Scan -->
    <g transform="translate(135, 92)">
      <circle cx="0" cy="0" r="48" fill="#062e24" stroke="#10b981" stroke-width="2"/>
      <path d="M-12 0l8 8 16-16" stroke="#10b981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">ম্যালওয়্যার স্ক্যান</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="600" fill="#10b981" text-anchor="middle">Clean &amp; Safe</text>
    </g>

    <!-- 2. Blacklist Check -->
    <g transform="translate(405, 92)">
      <circle cx="0" cy="0" r="48" fill="#062e24" stroke="#10b981" stroke-width="2"/>
      <path d="M-12 0l8 8 16-16" stroke="#10b981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">ব্ল্যাকলিস্ট চেক</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="600" fill="#10b981" text-anchor="middle">9/9 Clean</text>
    </g>

    <!-- 3. SSL / TLS Security -->
    <g transform="translate(675, 92)">
      <circle cx="0" cy="0" r="48" fill="#062e24" stroke="#10b981" stroke-width="2"/>
      <path d="M-12 0l8 8 16-16" stroke="#10b981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">এসএসএল ভেরিফাই</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="600" fill="#10b981" text-anchor="middle">Valid &amp; Trusted</text>
    </g>

    <!-- 4. Security Headers -->
    <g transform="translate(945, 92)">
      <circle cx="0" cy="0" r="48" fill="#062e24" stroke="#10b981" stroke-width="2"/>
      <path d="M-12 0l8 8 16-16" stroke="#10b981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <text x="0" y="76" font-family="'Segoe UI', 'Nirmala UI', sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">সিকিউরিটি হেডার্স</text>
      <text x="0" y="94" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="600" fill="#10b981" text-anchor="middle">HSTS &amp; CSP Ready</text>
    </g>
  </g>

  <!-- BOTTOM METRICS & FOOTER BAR -->
  <g transform="translate(60, 480)">
    <!-- Metric Pill 1 -->
    <g transform="translate(0, 0)">
      <rect width="250" height="42" rx="10" fill="#081814" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">Virus &amp; Malware: <tspan fill="#10b981">None</tspan></text>
    </g>

    <!-- Metric Pill 2 -->
    <g transform="translate(270, 0)">
      <rect width="250" height="42" rx="10" fill="#081814" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">Google Safe Browsing: <tspan fill="#10b981">OK</tspan></text>
    </g>

    <!-- Metric Pill 3 -->
    <g transform="translate(540, 0)">
      <rect width="250" height="42" rx="10" fill="#081814" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">SSL Certificate: <tspan fill="#10b981">Active</tspan></text>
    </g>

    <!-- Metric Pill 4 -->
    <g transform="translate(810, 0)">
      <rect width="270" height="42" rx="10" fill="#081814" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.2"/>
      <circle cx="20" cy="21" r="5" fill="#10b981"/>
      <text x="35" y="26" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#cbd5e1">Security Headers: <tspan fill="#10b981">Hardened</tspan></text>
    </g>

    <!-- Bottom URL and Edge info -->
    <g transform="translate(0, 78)">
      <text x="0" y="16" font-family="'Courier New', monospace" font-size="20" font-weight="700" fill="#10b981" letter-spacing="1">https://sitecheck.quraan.bd/</text>
      <text x="1080" y="16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="#64748b" text-anchor="end">Cloudflare Dhaka Edge • Free Remote Cyber Audit • Quraan.BD</text>
    </g>
  </g>
</svg>
`;

async function main() {
  const destDir = "C:/sitecheck/public";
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

  console.log("Successfully generated SiteCheck OG images:");
  console.log(" -", jpgPath, fs.statSync(jpgPath).size, "bytes");
  console.log(" -", pngPath, fs.statSync(pngPath).size, "bytes");
}

main().catch(err => {
  console.error("Error generating OG image:", err);
  process.exit(1);
});

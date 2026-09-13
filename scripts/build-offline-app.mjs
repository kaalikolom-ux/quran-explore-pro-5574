import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const androidAssetsDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'assets');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirect = res.headers.location;
        if (redirect.startsWith('/')) redirect = 'https://wooniche.com' + redirect;
        return fetchUrl(redirect).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

async function main() {
  console.log("==================================================");
  console.log("🚀 BUILDING 100% PRE-RENDERED OFFLINE BUNDLE");
  console.log("==================================================");

  // 1. Fetch live homepage HTML (full pre-rendered DOM with cache-busting)
  console.log("🌐 Downloading live pre-rendered HTML from https://wooniche.com...");
  let html = '';
  try {
    const rawHtmlBuffer = await fetchUrl(`https://wooniche.com/?_cb=${Date.now()}`);
    html = rawHtmlBuffer.toString('utf-8');
  } catch (err) {
    console.warn("⚠️ Network fetch failed, reading from local .output/public/index.html:", err.message);
    const localPublic = path.join(rootDir, '.output', 'public', 'index.html');
    if (fs.existsSync(localPublic)) {
      html = fs.readFileSync(localPublic, 'utf-8');
    } else {
      const fallbackHtml = path.join(androidAssetsDir, 'index.html');
      html = fs.readFileSync(fallbackHtml, 'utf-8');
    }
  }

  // Strip any accidental stale sync text badges from pre-rendered DOM
  html = html.replace(/<span[^>]*select-none font-semibold[^>]*>(?:অনলাইন \(সিঙ্কড\)|অফলাইন মোড|Online \(Synced\)|Offline Mode)<\/span>/gi, '');
  html = html.replace(/<div[^>]*border-amber-500\/30[^>]*>[\s\S]*?<\/div>/gi, '');

  // Strip external analytics & challenge scripts
  html = html.replace(/<script[^>]*static\.cloudflareinsights\.com[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<script[^>]*challenge-platform[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<script>\(function\(\)\{function c\(\)[\s\S]*?challenge-platform[\s\S]*?<\/script>/gi, '');

  // 2. Discover all assets recursively from index.html and its imported dependency graph
  const allAssetUrls = new Set();
  const queue = [];

  // Find initial assets linked in index.html
  const htmlMatches = html.match(/\/assets\/[a-zA-Z0-9_\-\.]+\.(?:js|css)/g) || [];
  for (const m of htmlMatches) {
    if (!allAssetUrls.has(m)) {
      allAssetUrls.add(m);
      queue.push(m);
    }
  }

  // Also include any assets from local build output directory
  const localOutputAssets = path.join(rootDir, '.output', 'public', 'assets');
  if (fs.existsSync(localOutputAssets)) {
    for (const f of fs.readdirSync(localOutputAssets)) {
      const p = `/assets/${f}`;
      if (!allAssetUrls.has(p)) {
        allAssetUrls.add(p);
        queue.push(p);
      }
    }
  }

  console.log(`🔍 Crawling and discovering all transitive chunks from module dependency graph...`);
  const scannedJs = new Set();

  while (queue.length > 0) {
    const assetPath = queue.shift();
    if (!assetPath.endsWith('.js') || scannedJs.has(assetPath)) continue;
    scannedJs.add(assetPath);

    let jsContent = '';
    const filename = path.basename(assetPath);
    const localSrc = path.join(localOutputAssets, filename);

    if (fs.existsSync(localSrc)) {
      jsContent = fs.readFileSync(localSrc, 'utf-8');
    } else {
      try {
        const buf = await fetchUrl(`https://wooniche.com${assetPath}`);
        jsContent = buf.toString('utf-8');
      } catch (e) {
        // Ignored
      }
    }

    if (jsContent) {
      const chunkMatches = jsContent.match(/assets\/[a-zA-Z0-9_\-\.]+\.(?:js|css)/g) || [];
      for (const m of chunkMatches) {
        const normalized = '/' + m.replace(/^\/+/, '');
        if (!allAssetUrls.has(normalized)) {
          allAssetUrls.add(normalized);
          queue.push(normalized);
          console.log(`  🔗 Discovered transitive route chunk: ${normalized}`);
        }
      }
    }
  }

  console.log(`📋 Total discovered asset chunks: ${allAssetUrls.size}`);

  // 3. Prepare target directories (clean old obsolete chunks first)
  const targetAssetsDir = path.join(androidAssetsDir, 'assets');
  if (fs.existsSync(targetAssetsDir)) {
    fs.rmSync(targetAssetsDir, { recursive: true, force: true });
  }
  fs.mkdirSync(targetAssetsDir, { recursive: true });

  // 4. Save the full pre-rendered index.html
  fs.writeFileSync(path.join(androidAssetsDir, 'index.html'), html, 'utf-8');
  console.log(`✅ Saved full pre-rendered index.html (${(html.length / 1024).toFixed(1)} KB)`);

  // 5. Download / copy each asset chunk
  let downloadCount = 0;
  let copyCount = 0;
  for (const assetPath of allAssetUrls) {
    const filename = path.basename(assetPath);
    const dest = path.join(targetAssetsDir, filename);

    const localSrc = path.join(localOutputAssets, filename);
    if (fs.existsSync(localSrc)) {
      fs.copyFileSync(localSrc, dest);
      copyCount++;
      continue;
    }

    try {
      const data = await fetchUrl(`https://wooniche.com${assetPath}`);
      fs.writeFileSync(dest, data);
      downloadCount++;
      console.log(`  📥 Downloaded chunk: ${filename}`);
    } catch (e) {
      console.warn(`  ⚠️ Skipped ${filename} (${e.message})`);
    }
  }
  console.log(`📦 Assets packaged: ${copyCount} local, ${downloadCount} downloaded. Total in APK: ${allAssetUrls.size}`);

  // 6. Copy typography fonts (Bengali & Arabic)
  console.log("🔤 Copying fonts (Noto Sans Bengali & Arabic)...");
  copyDirRecursive(path.join(rootDir, 'public', 'fonts'), path.join(androidAssetsDir, 'fonts'));

  // 7. Copy images, icons, logos, manifest
  console.log("🖼️ Copying icons and images...");
  copyDirRecursive(path.join(rootDir, 'public', 'images'), path.join(androidAssetsDir, 'images'));
  const rootPublicFiles = [
    'favicon.png',
    'favicon.svg',
    'apple-touch-icon.png',
    'qaf-favicon.png',
    'qaf-favicon.svg',
    'manifest.webmanifest',
    'logo-dark.png',
    'logo-light.png'
  ];
  for (const f of rootPublicFiles) {
    const src = path.join(rootDir, 'public', f);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(androidAssetsDir, f));
    }
  }

  // 8. Copy all 114 Surahs, Lexicon, and Meanings
  console.log("📖 Bundling all 114 Surahs, Lexicon, and Meanings...");
  copyDirRecursive(path.join(rootDir, 'public', 'data'), path.join(androidAssetsDir, 'data'));

  const surahFiles = fs.readdirSync(path.join(androidAssetsDir, 'data', 'quran', 'surahs'))
    .filter(f => f.endsWith('.json')).length;

  console.log("==================================================");
  console.log(`🎉 Complete Offline Bundle Built!`);
  console.log(`   Surahs Packaged: ${surahFiles} / 114`);
  console.log(`   Assets Chunks  : ${fs.readdirSync(targetAssetsDir).length}`);
  console.log(`   HTML Shell     : Full Pre-rendered (${(html.length / 1024).toFixed(1)} KB)`);
  console.log("==================================================");
}

main().catch(err => {
  console.error("Build failed:", err);
  process.exit(1);
});

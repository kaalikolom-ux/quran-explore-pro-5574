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
        if (redirect.startsWith('/')) redirect = 'https://quraan.bd' + redirect;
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

  // 1. Discover local built assets from .output/public/assets
  const localOutputAssets = path.join(rootDir, '.output', 'public', 'assets');
  if (!fs.existsSync(localOutputAssets)) {
    throw new Error("Local build assets directory (.output/public/assets) not found! Run 'npm run build' first.");
  }

  const localAssetFiles = fs.readdirSync(localOutputAssets);
  console.log(`📦 Found ${localAssetFiles.length} freshly built local assets in .output/public/assets`);

  const cssFile = localAssetFiles.find(f => f.startsWith('styles-') && f.endsWith('.css'));
  const indexJsFile = localAssetFiles.find(f => f.startsWith('index-') && f.endsWith('.js'));
  const rolldownJsFile = localAssetFiles.find(f => f.startsWith('rolldown-runtime-') && f.endsWith('.js'));
  const routesJsFile = localAssetFiles.find(f => f.startsWith('routes-') && f.endsWith('.js'));
  const iconsJsFile = localAssetFiles.find(f => f.startsWith('vendor-icons-') && f.endsWith('.js'));

  console.log("🔑 Detected Entry Chunks:", {
    css: cssFile,
    index: indexJsFile,
    rolldown: rolldownJsFile,
    routes: routesJsFile,
    icons: iconsJsFile
  });

  // 2. Prepare target android assets directory (clean old obsolete chunks)
  const targetAssetsDir = path.join(androidAssetsDir, 'assets');
  if (fs.existsSync(targetAssetsDir)) {
    fs.rmSync(targetAssetsDir, { recursive: true, force: true });
  }
  fs.mkdirSync(targetAssetsDir, { recursive: true });

  // Copy all fresh assets to android target
  for (const filename of localAssetFiles) {
    fs.copyFileSync(path.join(localOutputAssets, filename), path.join(targetAssetsDir, filename));
  }
  console.log(`✅ Copied ${localAssetFiles.length} fresh assets to android/app/src/main/assets/assets/`);

  // 3. Update HTML shell with fresh chunk hashes and rebranded names
  console.log("🌐 Updating HTML shell for 100% offline bundle...");
  const fallbackHtml = path.join(androidAssetsDir, 'index.html');
  let html = fs.readFileSync(fallbackHtml, 'utf-8');

  if (cssFile) {
    html = html.replace(/\/assets\/styles-[a-zA-Z0-9_\-]+\.css/g, `/assets/${cssFile}`);
  }
  if (indexJsFile) {
    html = html.replace(/\/assets\/index-[a-zA-Z0-9_\-]+\.js/g, `/assets/${indexJsFile}`);
  }
  if (rolldownJsFile) {
    html = html.replace(/\/assets\/rolldown-runtime-[a-zA-Z0-9_\-]+\.js/g, `/assets/${rolldownJsFile}`);
  }
  if (routesJsFile) {
    html = html.replace(/\/assets\/routes-[a-zA-Z0-9_\-]+\.js/g, `/assets/${routesJsFile}`);
  }
  if (iconsJsFile) {
    html = html.replace(/\/assets\/vendor-icons-[a-zA-Z0-9_\-]+\.js/g, `/assets/${iconsJsFile}`);
  }

  // Strip any accidental stale sync text badges from pre-rendered DOM
  html = html.replace(/<span[^>]*select-none font-semibold[^>]*>(?:অনলাইন \(সিঙ্কড\)|অফলাইন মোড|Online \(Synced\)|Offline Mode)<\/span>/gi, '');
  html = html.replace(/<div[^>]*border-amber-500\/30[^>]*>[\s\S]*?<\/div>/gi, '');

  // Strip external analytics & challenge scripts
  html = html.replace(/<script[^>]*static\.cloudflareinsights\.com[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<script[^>]*challenge-platform[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<script>\(function\(\)\{function c\(\)[\s\S]*?challenge-platform[\s\S]*?<\/script>/gi, '');

  // Update branding & domain in pre-rendered HTML
  html = html.replace(/https:\/\/wooniche\.com/g, 'https://quraan.bd');
  html = html.replace(/https:\/\/www\.wooniche\.com/g, 'https://quraan.bd');
  html = html.replace(/আধুনিক অনুবাদ \(আলম এম\)/g, 'কুরআন অন্বেষা');
  html = html.replace(/Modern Translation \(Alam M\)/g, "Qur'an Explorer");
  html = html.replace(/আধুনিক অনুবাদ/g, 'কুরআন অন্বেষা');
  html = html.replace(/Modern Translation/g, "Qur'an Explorer");

  // Inject safe public display permissions bootstrap so first-launch offline visitors see modern rows
  const permsBootstrap = `<script>try{var k="quran_explorer_public_display_permissions_v1";if(!localStorage.getItem(k)){localStorage.setItem(k,JSON.stringify({showArabic:true,showWordByWord:true,showTransliteration:true,showConventionalBn:true,showConventionalEn:false,showSahih:false,showPickthall:false,showYusufAli:false,showShakir:false,showSarwar:false,showMohsinKhan:false,showArberry:false,showModernBn:true,showModernEn:true,showLexicon:true,showLexiconScientific:false,showMetaData:false,showSurahScientificMeaning:false,showLogicalConsistency:false,showAudioPlayback:true}));}}catch(e){}</script>`;
  if (!html.includes('quran_explorer_public_display_permissions_v1')) {
    html = html.replace('</head>', `${permsBootstrap}</head>`);
  }

  // Save updated index.html
  fs.writeFileSync(path.join(androidAssetsDir, 'index.html'), html, 'utf-8');
  console.log(`✅ Saved updated pre-rendered index.html (${(html.length / 1024).toFixed(1)} KB)`);

  // 6. Copy typography fonts (Bengali & Arabic)
  console.log("🔤 Copying fonts (Bornomala, Noto Sans Bengali & Arabic)...");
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

  // Clean redundant or duplicate large files from android bundle to keep APK light and under 25 MiB
  const redundantJson = path.join(androidAssetsDir, 'data', 'quran', 'english_translations.json');
  if (fs.existsSync(redundantJson)) fs.rmSync(redundantJson, { force: true });
  const engTransDir = path.join(androidAssetsDir, 'data', 'quran', 'english_translations');
  if (fs.existsSync(engTransDir)) fs.rmSync(engTransDir, { recursive: true, force: true });
  const initDir = path.join(androidAssetsDir, 'data', 'quran', 'surahs', 'init');
  if (fs.existsSync(initDir)) fs.rmSync(initDir, { recursive: true, force: true });
  const engArticlesDir = path.join(androidAssetsDir, 'data', 'articles_en');
  if (fs.existsSync(engArticlesDir)) fs.rmSync(engArticlesDir, { recursive: true, force: true });

  // Exclude web admin chunks from mobile offline assets
  if (fs.existsSync(targetAssetsDir)) {
    for (const filename of fs.readdirSync(targetAssetsDir)) {
      if (filename.startsWith('admin-')) {
        fs.rmSync(path.join(targetAssetsDir, filename), { force: true });
      }
    }
  }

  // Minify lexicon.json to save ~1-2 MB
  const lexiconJson = path.join(androidAssetsDir, 'data', 'quran', 'lexicon.json');
  if (fs.existsSync(lexiconJson)) {
    try {
      const content = fs.readFileSync(lexiconJson, 'utf-8');
      fs.writeFileSync(lexiconJson, JSON.stringify(JSON.parse(content)));
    } catch (e) {
      console.warn('Warning: could not minify lexicon.json:', e.message);
    }
  }

  // Minify JSON files inside androidAssetsDir/data/quran/surahs to shave whitespace and keep APK under Cloudflare limit
  const surahsDir = path.join(androidAssetsDir, 'data', 'quran', 'surahs');
  if (fs.existsSync(surahsDir)) {
    for (const file of fs.readdirSync(surahsDir)) {
      if (file.endsWith('.json')) {
        const filePath = path.join(surahsDir, file);
        try {
          const content = fs.readFileSync(filePath, 'utf-8');
          const minified = JSON.stringify(JSON.parse(content));
          if (minified.length !== content.length) {
            fs.writeFileSync(filePath, minified);
          }
        } catch {
          try {
            await new Promise((r) => setTimeout(r, 100));
            const content = fs.readFileSync(filePath, 'utf-8');
            fs.writeFileSync(filePath, JSON.stringify(JSON.parse(content)));
          } catch (err) {
            console.warn(`Warning: skipped minifying ${file}: ${err.message}`);
          }
        }
      }
    }
  }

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

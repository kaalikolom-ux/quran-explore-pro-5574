import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const outputPublicDir = path.join(rootDir, ".output", "public");
const androidAssetsDir = path.join(rootDir, "android", "app", "src", "main", "assets");

console.log("==================================================");
console.log("📱 QURAN EXPLORER OFFLINE ASSET PACKAGER");
console.log("==================================================");

// 1. Verify or trigger build
if (!fs.existsSync(path.join(outputPublicDir, "assets"))) {
  console.log("⚙️  Compiled web assets not found. Running npm run build...");
  execSync("npm run build", { cwd: rootDir, stdio: "inherit" });
}

// 2. Locate index-*.js and styles-*.css
const assetFiles = fs.readdirSync(path.join(outputPublicDir, "assets"));
const indexJsFile = assetFiles.find((f) => f.startsWith("index-") && f.endsWith(".js"));
const stylesCssFile = assetFiles.find((f) => f.startsWith("styles-") && f.endsWith(".css"));

if (!indexJsFile || !stylesCssFile) {
  throw new Error(`Could not locate index-*.js or styles-*.css in ${path.join(outputPublicDir, "assets")}`);
}

console.log(`✅ Located Client JS Bundle : /assets/${indexJsFile}`);
console.log(`✅ Located Client CSS Bundle: /assets/${stylesCssFile}`);

// 3. Prepare android assets directory
if (fs.existsSync(androidAssetsDir)) {
  fs.rmSync(androidAssetsDir, { recursive: true, force: true });
}
fs.mkdirSync(androidAssetsDir, { recursive: true });

// 4. Generate standalone index.html
const indexHtmlContent = `<!DOCTYPE html>
<html lang="bn" class="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
  <title>কুরআন অন্বেষা — শব্দে শব্দে অর্থসহ কুরআন | Quran Explorer</title>
  <meta name="description" content="পবিত্র কুরআনের শব্দে শব্দে বাংলা অর্থ, প্রামাণ্য অনুবাদ ও আধুনিক শব্দ বিশ্লেষণ একই পাতায়।" />
  <meta name="theme-color" content="#020817" />
  <link rel="stylesheet" href="/assets/${stylesCssFile}" data-precedence="default" />
  <link rel="preload" href="/fonts/noto-sans-bengali-v33.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <script>
    (function() {
      try {
        var p = JSON.parse(localStorage.getItem("quran_explorer_unified_prefs_v1") || "{}");
        var m = p.themeMode || (p.dark === false ? "sepia" : "dark");
        document.documentElement.classList.remove("dark", "theme-sepia", "theme-slate", "theme-light");
        if (m === "dark") document.documentElement.classList.add("dark");
        else if (m === "sepia") document.documentElement.classList.add("theme-sepia");
        else if (m === "slate") document.documentElement.classList.add("theme-slate");
        else if (m === "light") document.documentElement.classList.add("theme-light");
        else document.documentElement.classList.add("dark");
      } catch (e) {
        document.documentElement.classList.add("dark");
      }
    })();
  </script>
</head>
<body class="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/20 selection:text-primary">
  <div id="root"></div>
  <script>
    (self.$R = self.$R || {})["tsr"] = [];
    self.$_TSR = {
      h() { this.hydrated = true; this.c && this.c(); },
      e() { this.streamEnded = true; this.c && this.c(); },
      c() {
        if (this.hydrated && this.streamEnded) {
          // Client router active
        }
      }
    };
  </script>
  <script type="module" src="/assets/${indexJsFile}"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(androidAssetsDir, "index.html"), indexHtmlContent, "utf-8");
console.log("✅ Generated offline index.html app shell");

// Helper function to recursively copy directories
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

// 5. Copy client assets (JS chunks, CSS)
console.log("📦 Copying compiled JS/CSS assets...");
copyDirRecursive(path.join(outputPublicDir, "assets"), path.join(androidAssetsDir, "assets"));

// 6. Copy fonts
console.log("🔤 Copying typography fonts (Bengali & Arabic)...");
copyDirRecursive(path.join(rootDir, "public", "fonts"), path.join(androidAssetsDir, "fonts"));

// 7. Copy images, icons, manifest
console.log("🖼️  Copying icons, images, and manifest...");
copyDirRecursive(path.join(rootDir, "public", "images"), path.join(androidAssetsDir, "images"));
const rootPublicFiles = [
  "favicon.png",
  "favicon.svg",
  "apple-touch-icon.png",
  "qaf-favicon.png",
  "qaf-favicon.svg",
  "manifest.webmanifest",
  "logo-dark.png",
  "logo-light.png"
];
for (const file of rootPublicFiles) {
  const p = path.join(rootDir, "public", file);
  if (fs.existsSync(p)) {
    fs.copyFileSync(p, path.join(androidAssetsDir, file));
  }
}

// 8. Copy all Quran data (114 Surahs, lexicon, meanings)
console.log("📖 Bundling all 114 Surahs, Lexicon, and Meanings...");
copyDirRecursive(path.join(rootDir, "public", "data"), path.join(androidAssetsDir, "data"));

// 9. Verification check
const bundledSurahsDir = path.join(androidAssetsDir, "data", "quran", "surahs");
let surahCount = 0;
if (fs.existsSync(bundledSurahsDir)) {
  surahCount = fs.readdirSync(bundledSurahsDir).filter((f) => f.endsWith(".json")).length;
}

let totalSize = 0;
function calcDirSize(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) calcDirSize(full);
    else totalSize += fs.statSync(full).size;
  }
}
calcDirSize(androidAssetsDir);

console.log("==================================================");
console.log(`🎉 Offline Asset Bundle Successfully Created!`);
console.log(`   Surahs Packaged : ${surahCount} / 114 Surahs`);
console.log(`   Lexicon Present : ${fs.existsSync(path.join(androidAssetsDir, "data", "quran", "lexicon.json")) ? "YES" : "NO"}`);
console.log(`   Total Size      : ${(totalSize / (1024 * 1024)).toFixed(2)} MB`);
console.log(`   Target Directory: ${androidAssetsDir}`);
console.log("==================================================");

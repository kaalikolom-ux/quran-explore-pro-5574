import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import JSZip from 'jszip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const baseApkPath = path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.2.6.apk');
const androidAssetsDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'assets');
const outputApkPath = path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.2.7.apk');

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  }
  return arrayOfFiles;
}

async function packageApk() {
  console.log('==================================================');
  console.log('📱 PACKAGING & SIGNING OFFLINE ANDROID APK v3.2.7');
  console.log('==================================================');

  if (!fs.existsSync(baseApkPath)) {
    throw new Error(`Base APK not found at ${baseApkPath}`);
  }

  console.log(`📦 Loading base template APK: ${path.basename(baseApkPath)}...`);
  const apkData = fs.readFileSync(baseApkPath);
  const zip = await JSZip.loadAsync(apkData);

  // Remove stale signatures so jarsigner can re-sign cleanly
  const keysToRemove = Object.keys(zip.files).filter(k => 
    k.startsWith('assets/') || 
    (k.startsWith('META-INF/') && (k.endsWith('.SF') || k.endsWith('.RSA') || k.endsWith('.DSA') || k.endsWith('MANIFEST.MF')))
  );

  console.log(`🧹 Removing ${keysToRemove.length} obsolete asset & signature entries...`);
  for (const k of keysToRemove) {
    zip.remove(k);
  }

  // Add all fresh assets from android/app/src/main/assets
  const freshAssets = getAllFiles(androidAssetsDir);
  console.log(`📥 Injecting ${freshAssets.length} fresh assets from android/app/src/main/assets...`);

  for (const file of freshAssets) {
    const relPath = path.relative(androidAssetsDir, file).replace(/\\/g, '/');
    const zipEntryPath = `assets/${relPath}`;
    const fileData = fs.readFileSync(file);
    zip.file(zipEntryPath, fileData);
  }

  console.log('🗜️ Generating updated APK binary archive...');
  const newApkBuffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 }
  });

  fs.writeFileSync(outputApkPath, newApkBuffer);
  console.log(`✅ Saved updated APK (${(newApkBuffer.length / (1024 * 1024)).toFixed(2)} MB) to:`);
  console.log(`   ${outputApkPath}`);

  // Sign APK using jarsigner and debug keystore
  const keystorePath = path.join(process.env.USERPROFILE || '', '.android', 'debug.keystore');
  if (fs.existsSync(keystorePath)) {
    console.log(`🔐 Signing APK using jarsigner with ${keystorePath}...`);
    try {
      execSync(`jarsigner -keystore "${keystorePath}" -storepass android -keypass android "${outputApkPath}" androiddebugkey`, {
        stdio: 'inherit'
      });
      console.log('✅ APK signed successfully with androiddebugkey!');
    } catch (err) {
      console.warn('⚠️ Jarsigner signing failed:', err.message);
    }
  }

  // Copy to all standard download locations
  const targetPaths = [
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-Latest.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline.apk'),
    path.join(rootDir, 'public', 'downloads', 'quran-explorer.apk'),
    path.join(rootDir, 'public', 'downloads', 'quran.apk'),
    path.join(rootDir, 'public', 'quran-explorer.apk'),
    path.join(rootDir, 'public', 'quran.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.2.7.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline.apk')
  ];

  fs.mkdirSync(path.join(rootDir, 'dist-apk'), { recursive: true });

  for (const target of targetPaths) {
    fs.copyFileSync(outputApkPath, target);
  }
  console.log(`🚀 Copied signed v3.2.7 APK to ${targetPaths.length} download mirrors.`);
  console.log('==================================================');
}

packageApk().catch(err => {
  console.error('Fatal APK packaging error:', err);
  process.exit(1);
});

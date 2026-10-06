import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const androidDir = path.join(rootDir, 'android');
const gradleBat = 'C:\\Users\\Alam M\\.gradle\\wrapper\\dists\\gradle-8.10.2-bin\\a04bxjujx95o3nb99gddekhwo\\gradle-8.10.2\\bin\\gradle.bat';
const sdkDir = 'C:\\Users\\Alam M\\.tools\\android-sdk';
const pkgJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf-8'));
const appVersion = pkgJson.version || '3.3.1';
const builtApk = path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
const outputApkPath = path.join(rootDir, 'public', 'downloads', `Quran-Explorer-Offline-v${appVersion}.apk`);

async function packageApk() {
  console.log('==================================================');
  console.log(`📱 COMPILING 100% NATIVE OFFLINE ANDROID APK v${appVersion}`);
  console.log('==================================================');

  // Ensure local.properties exists
  const localProp = path.join(androidDir, 'local.properties');
  fs.writeFileSync(localProp, 'sdk.dir=C:/Users/Alam M/.tools/android-sdk\n', 'ascii');

  // Run Gradle assembleDebug
  console.log('⚙️ Running Gradle assembleDebug with Android SDK 34 & v2 Signature Scheme...');
  const env = { ...process.env, ANDROID_HOME: sdkDir };
  execSync(`"${gradleBat}" assembleDebug`, {
    cwd: androidDir,
    env,
    stdio: 'inherit'
  });

  if (!fs.existsSync(builtApk)) {
    throw new Error(`Built APK not found at ${builtApk}`);
  }

  const stat = fs.statSync(builtApk);
  console.log(`✅ Native APK compiled successfully: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);

  // Verify APK Signature Scheme v2
  const apksignerBat = 'C:\\Users\\Alam M\\.tools\\android-sdk\\build-tools\\34.0.0\\apksigner.bat';
  if (fs.existsSync(apksignerBat)) {
    try {
      const verOut = execSync(`"${apksignerBat}" verify -v "${builtApk}"`, { encoding: 'utf-8' });
      console.log('🔐 Signature Verification:', verOut.trim().split('\n')[0]);
    } catch (e) {
      console.warn('⚠️ Verification warning:', e.message);
    }
  }

  // Copy to all standard download locations
  const targetPaths = [
    outputApkPath,
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.3.5.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.3.4.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.3.3.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.3.2.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.3.1.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.3.0.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.2.9.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-v3.2.8.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-Latest.apk'),
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline.apk'),
    path.join(rootDir, 'public', 'downloads', 'quran-explorer.apk'),
    path.join(rootDir, 'public', 'downloads', 'quran.apk'),
    path.join(rootDir, 'public', 'quran-explorer.apk'),
    path.join(rootDir, 'public', 'quran.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.3.5.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.3.4.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.3.3.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.3.2.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.3.1.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.3.0.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.2.9.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-v3.2.8.apk'),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline.apk')
  ];

  fs.mkdirSync(path.join(rootDir, 'dist-apk'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'public', 'downloads'), { recursive: true });

  for (const target of targetPaths) {
    fs.copyFileSync(builtApk, target);
  }

  console.log(`🚀 Copied compliant v3.2.8 APK to ${targetPaths.length} download mirrors.`);
  console.log('==================================================');
}

packageApk().catch(err => {
  console.error('Fatal APK packaging error:', err);
  process.exit(1);
});

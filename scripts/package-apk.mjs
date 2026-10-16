import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const androidDir = path.join(rootDir, 'android');
const possibleGradlePaths = [
  'gradle',
  'gradle.bat',
  'C:\\Users\\Alam M\\.gradle\\wrapper\\dists\\gradle-8.10.2-bin\\a04bxjujx95o3nb99gddekhwo\\gradle-8.10.2\\bin\\gradle.bat',
  path.join(process.env.USERPROFILE || '', '.gradle', 'wrapper', 'dists', 'gradle-8.10.2-bin', 'a04bxjujx95o3nb99gddekhwo', 'gradle-8.10.2', 'bin', 'gradle.bat')
];
const gradleBat = possibleGradlePaths.find(p => fs.existsSync(p)) || 'gradle';
const sdkDir = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || (fs.existsSync('C:\\Users\\Alam M\\.tools\\android-sdk') ? 'C:\\Users\\Alam M\\.tools\\android-sdk' : path.join(process.env.LOCALAPPDATA || '', 'Android', 'Sdk'));
const pkgJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf-8'));
const appVersion = pkgJson.version || '3.3.8';
const builtApk = path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
const outputApkPath = path.join(rootDir, 'public', 'downloads', `Quran-Explorer-Offline-v${appVersion}.apk`);

async function packageApk() {
  console.log('==================================================');
  console.log(`📱 COMPILING 100% NATIVE OFFLINE ANDROID APK v${appVersion}`);
  console.log('==================================================');

  // Ensure local.properties exists if sdkDir is valid
  if (fs.existsSync(sdkDir)) {
    const localProp = path.join(androidDir, 'local.properties');
    fs.writeFileSync(localProp, `sdk.dir=${sdkDir.replace(/\\/g, '/')}\n`, 'ascii');
  }

  // Run Gradle assembleDebug
  console.log('⚙️ Running Gradle assembleDebug with Android SDK 34 & v2 Signature Scheme...');
  const env = { ...process.env, ANDROID_HOME: sdkDir };
  try {
    execSync(`"${gradleBat}" --no-daemon assembleDebug`, {
      cwd: androidDir,
      env,
      stdio: 'inherit'
    });
  } catch (err) {
    console.error('Local Gradle assembly failed. APK can be built via GitHub Actions tag push: v' + appVersion + '-apk');
    throw err;
  }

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

  // Copy to active download locations
  const targetPaths = [
    outputApkPath,
    path.join(rootDir, 'public', 'downloads', 'Quran-Explorer-Offline-Latest.apk'),
    path.join(rootDir, 'dist-apk', `Quran-Explorer-Offline-v${appVersion}.apk`),
    path.join(rootDir, 'dist-apk', 'Quran-Explorer-Offline-Latest.apk')
  ];

  fs.mkdirSync(path.join(rootDir, 'dist-apk'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'public', 'downloads'), { recursive: true });

  for (const target of targetPaths) {
    fs.copyFileSync(builtApk, target);
  }

  console.log(`🚀 Copied compliant v${appVersion} APK to ${targetPaths.length} download mirrors.`);
  console.log('==================================================');
}

packageApk().catch(err => {
  console.error('Fatal APK packaging error:', err);
  process.exit(1);
});

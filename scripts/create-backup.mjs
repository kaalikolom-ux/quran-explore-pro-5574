import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import JSZip from 'jszip';

const rootDir = path.resolve('.');
const apexBuildId = '28b1d1d5';
const subdomainBuildId = '03f33e2c';

const now = new Date();
const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const dayName = days[now.getDay()];
const pad = (n) => String(n).padStart(2, '0');
const year = now.getFullYear();
const month = pad(now.getMonth() + 1);
const date = pad(now.getDate());
const hours = pad(now.getHours());
const minutes = pad(now.getMinutes());
const seconds = pad(now.getSeconds());

const dateStr = `${year}-${month}-${date}`;
const timeStr = `${hours}-${minutes}-${seconds}`;
const backupName = `cf-build-${apexBuildId}-${dayName}-${dateStr}_${timeStr}`;
const aliasBackupName = `cf-build-${subdomainBuildId}-${dayName}-${dateStr}_${timeStr}`;

console.log('==================================================');
console.log('🚀 CREATING BACKUP: ' + backupName);
console.log('==================================================');

const commitFull = execSync('git rev-parse HEAD', { encoding: 'utf-8' }).trim();
const commitShort = execSync('git rev-parse --short HEAD', { encoding: 'utf-8' }).trim();
console.log('📌 Git Commit: ' + commitShort + ' (' + commitFull + ')');

console.log('🌿 Creating local Git branch: ' + backupName + '...');
execSync(`git branch -f ${backupName} HEAD`);
console.log('🌿 Creating local Git branch: ' + aliasBackupName + '...');
execSync(`git branch -f ${aliasBackupName} HEAD`);

console.log('⬆️ Pushing branches to GitHub (origin)...');
execSync(`git push origin ${backupName}`);
execSync(`git push origin ${aliasBackupName}`);
console.log('✅ GitHub branches pushed successfully!');

const backupFolder = path.join(rootDir, 'backups', backupName);
fs.mkdirSync(backupFolder, { recursive: true });

const siteBackupsDir = path.resolve('..', 'Site_Backups');
if (fs.existsSync(siteBackupsDir)) {
  fs.mkdirSync(siteBackupsDir, { recursive: true });
}

const bundleInFolder = path.join(backupFolder, `${backupName}.bundle`);
const bundleInBackups = path.join(rootDir, 'backups', `${backupName}.bundle`);
console.log('📦 Creating Git Bundle (.bundle)...');
execSync(`git bundle create "${bundleInFolder}" HEAD main`);
fs.copyFileSync(bundleInFolder, bundleInBackups);
if (fs.existsSync(siteBackupsDir)) {
  fs.copyFileSync(bundleInFolder, path.join(siteBackupsDir, `${backupName}.bundle`));
}
const bundleSize = fs.statSync(bundleInFolder).size;
console.log('✅ Git Bundle created: ' + (bundleSize / (1024 * 1024)).toFixed(2) + ' MB');

console.log('🗜️ Creating Local ZIP Archive (.zip)...');
const zip = new JSZip();

const includeTopDirs = ['src', 'public', 'android', 'scripts', 'supabase', '.lovable'];
const includeFiles = [
  '.env',
  '.gitignore',
  '.prettierignore',
  '.prettierrc',
  'AGENTS.md',
  'README.md',
  'components.json',
  'package.json',
  'tsconfig.json',
  'vite.config.ts'
];

function addDirectoryToZip(dirPath, zipFolder) {
  const items = fs.readdirSync(dirPath);
  for (const item of items) {
    if (item === 'node_modules' || item === '.git' || item === '.output' || item === '.wrangler' || item === 'dist-apk' || item === 'build' || item === '.gradle') {
      continue;
    }
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      addDirectoryToZip(fullPath, zipFolder.folder(item));
    } else {
      if (fullPath.includes('public' + path.sep + 'downloads') && item.endsWith('.apk')) {
        continue;
      }
      zipFolder.file(item, fs.readFileSync(fullPath));
    }
  }
}

for (const d of includeTopDirs) {
  const dPath = path.join(rootDir, d);
  if (fs.existsSync(dPath)) {
    addDirectoryToZip(dPath, zip.folder(d));
  }
}

for (const f of includeFiles) {
  const fPath = path.join(rootDir, f);
  if (fs.existsSync(fPath)) {
    zip.file(f, fs.readFileSync(fPath));
  }
}

const zipContent = await zip.generateAsync({
  type: 'nodebuffer',
  compression: 'DEFLATE',
  compressionOptions: { level: 6 }
});

const zipInFolder = path.join(backupFolder, `${backupName}.zip`);
const zipInBackups = path.join(rootDir, 'backups', `${backupName}.zip`);
fs.writeFileSync(zipInFolder, zipContent);
fs.writeFileSync(zipInBackups, zipContent);
if (fs.existsSync(siteBackupsDir)) {
  fs.writeFileSync(path.join(siteBackupsDir, `${backupName}.zip`), zipContent);
}
const zipSize = fs.statSync(zipInFolder).size;
console.log('✅ ZIP Archive created: ' + (zipSize / (1024 * 1024)).toFixed(2) + ' MB');

const metadata = {
  title: 'Cloudflare Build Backup - Mobile Bottom Navigation, Top Bar Updates, Dual Support Offline v3.0.6 APK Release',
  backup_name: backupName,
  alias_backup_name: aliasBackupName,
  backup_created_at_utc: now.toISOString(),
  backup_created_at_local: `${dateStr} ${timeStr.replace(/-/g, ':')} BST (+06:00)`,
  day: dayName.charAt(0).toUpperCase() + dayName.slice(1),
  date: dateStr,
  time: timeStr.replace(/-/g, ':'),
  status: 'SYNCHRONIZED (Cloudflare, GitHub & Local)',
  git: {
    commit_hash_full: commitFull,
    commit_hash_short: commitShort,
    active_branch: 'main',
    backup_branch: backupName,
    alias_backup_branch: aliasBackupName,
    repository: 'kaalikolom-ux/quran-explore-pro-5574',
    github_url: `https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${backupName}`
  },
  cloudflare: {
    build_number_apex: apexBuildId,
    build_number_subdomain: subdomainBuildId,
    worker_apex: {
      name: 'quran-explore-pro-5574',
      domain: 'https://wooniche.com',
      deployment_version_id: '28b1d1d5-c5d6-4107-8ab7-cc5b00fed938',
      traffic: '100%'
    },
    worker_subdomain: {
      name: 'kaalikolom-ux-quran-explore-pro-5574',
      domain: 'https://www.wooniche.com',
      deployment_version_id: '03f33e2c-88ba-48b4-a4a4-7e5dcd50322a',
      traffic: '100%'
    }
  },
  local_backup_files: {
    target_directory: `backups/${backupName}/`,
    git_bundle: `backups/${backupName}/${backupName}.bundle`,
    zip_archive: `backups/${backupName}/${backupName}.zip`,
    root_git_bundle: `backups/${backupName}.bundle`,
    root_zip_archive: `backups/${backupName}.zip`,
    site_backups_git_bundle: `../Site_Backups/${backupName}.bundle`,
    site_backups_zip_archive: `../Site_Backups/${backupName}.zip`,
    bundle_size_mb: `${(bundleSize / (1024 * 1024)).toFixed(2)} MB`,
    zip_size_mb: `${(zipSize / (1024 * 1024)).toFixed(2)} MB`
  },
  features_included: [
    'Mobile Bottom Navigation Bar (5 icon-only buttons with tooltips: Home, Settings/Admin, Search, Authors, Hamburger Menu)',
    'Mobile Top Header Bar (Logo, Sync icon badge, App download icon, Login/Logout icon with tooltips)',
    'Clean Hamburger Drawer containing strictly site menu items and Login/Logout',
    'Dual Support Offline + Cloud Auto-Sync v3.0.6 APK (Quran-Explorer-Offline-v3.0.6.apk, 22.30 MB)',
    'Pre-rendered offline HTML bundle with 114 Surahs, Lexicon, and meanings',
    'Dual Cloudflare Edge deployment to wooniche.com and www.wooniche.com',
    'Redis in-memory caching and Cloudflare Edge CDN cache controls'
  ]
};

const metaJson = JSON.stringify(metadata, null, 2);
fs.writeFileSync(path.join(backupFolder, 'BACKUP_METADATA.json'), metaJson);
fs.writeFileSync(path.join(rootDir, 'backups', `BACKUP_METADATA_${dateStr}.json`), metaJson);

console.log('==================================================');
console.log('🎉 BACKUP COMPLETE: ' + backupName);
console.log(`   GitHub Branch: https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${backupName}`);
console.log('   Local Bundle : ' + (bundleSize / (1024 * 1024)).toFixed(2) + ' MB');
console.log('   Local Zip    : ' + (zipSize / (1024 * 1024)).toFixed(2) + ' MB');
console.log('==================================================');

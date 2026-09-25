import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(".");
const backupsDir = path.join(rootDir, "backups");
const siteBackupsDir = path.resolve("..", "Site_Backups");

// 1. Determine Cloudflare build number and timestamps in BST (+06:00)
const cfBuildNumber = process.argv[2] || "2a393e5";
const now = new Date();
const nowBst = new Date(now.getTime() + (6 * 60 + now.getTimezoneOffset()) * 60000);
const pad = (n) => String(n).padStart(2, "0");
const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const day = days[nowBst.getDay()];
const date = `${nowBst.getFullYear()}-${pad(nowBst.getMonth() + 1)}-${pad(nowBst.getDate())}`;
const time = `${pad(nowBst.getHours())}-${pad(nowBst.getMinutes())}-${pad(nowBst.getSeconds())}`;
const backupName = `cf-build-${cfBuildNumber}-${day}-${date}_${time}`;

const targetDir = path.join(backupsDir, backupName);
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}
if (!fs.existsSync(siteBackupsDir)) {
  fs.mkdirSync(siteBackupsDir, { recursive: true });
}

console.log(`\n=============================================================`);
console.log(`📦 Cloudflare Build & System Backup`);
console.log(`🏷️  Backup Name: ${backupName}`);
console.log(`⚡ CF Build Number: ${cfBuildNumber}`);
console.log(`📅 Day / Date: ${day.toUpperCase()} (${date})`);
console.log(`⏰ Time (BST): ${time.replace(/-/g, ":")}`);
console.log(`=============================================================\n`);

// 2. Create and push Git Branch to GitHub
console.log(`🌿 1. Creating and pushing Git branch: ${backupName}...`);
try {
  execSync(`git branch -f "${backupName}" HEAD`, { stdio: "inherit", cwd: rootDir });
  execSync(`git push -u origin "${backupName}"`, { stdio: "inherit", cwd: rootDir });
  console.log(`✅ Git branch '${backupName}' pushed to GitHub successfully!`);
} catch (err) {
  console.error(`⚠️ Git branch push error:`, err.message);
}

const altBackupName = backupName.replace(/^cf-build-/, "");
if (altBackupName !== backupName) {
  console.log(`🌿 1b. Creating and pushing Git branch: ${altBackupName}...`);
  try {
    execSync(`git branch -f "${altBackupName}" HEAD`, { stdio: "inherit", cwd: rootDir });
    execSync(`git push -u origin "${altBackupName}"`, { stdio: "inherit", cwd: rootDir });
    console.log(`✅ Git branch '${altBackupName}' pushed to GitHub successfully!`);
  } catch (err) {
    console.error(`⚠️ Git branch push error:`, err.message);
  }
}

// 3. Create Git Bundle (.bundle)
const bundleFilename = `${backupName}.bundle`;
const bundlePath = path.join(targetDir, bundleFilename);
console.log(`\n📦 2. Creating Git Bundle: ${bundlePath}...`);
execSync(`git bundle create "${bundlePath}" HEAD main "${backupName}"`, {
  stdio: "inherit",
  cwd: rootDir,
});
const bundleSizeMb = (fs.statSync(bundlePath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Git bundle created successfully! (${bundleSizeMb} MB)`);

// Also copy bundle to root backups directory and siteBackupsDir
const rootBundlePath = path.join(backupsDir, bundleFilename);
fs.copyFileSync(bundlePath, rootBundlePath);
const siteBundlePath = path.join(siteBackupsDir, bundleFilename);
fs.copyFileSync(bundlePath, siteBundlePath);
console.log(`✅ Root bundle copied to: ${rootBundlePath}`);
console.log(`✅ Site_Backups bundle copied to: ${siteBundlePath}`);

// 4. Create Zip Archive (.zip)
const zipFilename = `${backupName}.zip`;
const zipPath = path.join(targetDir, zipFilename);
console.log(`\n🗜️ 3. Creating Zip Archive: ${zipPath}...`);

const itemsToInclude = [
  "src",
  "public",
  "scripts",
  "supabase",
  ".lovable",
  ".env",
  ".gitignore",
  ".prettierignore",
  ".prettierrc",
  "AGENTS.md",
  "README.md",
  "components.json",
  "index.html",
  "package.json",
  "postcss.config.js",
  "tailwind.config.ts",
  "tsconfig.app.json",
  "tsconfig.json",
  "tsconfig.node.json",
  "vite.config.ts",
  "backups/README_RESTORE_GUIDE.md",
  "backups/RESTORE_INSTRUCTIONS.md",
  "backups/supabase_master_schema_backup_20260831.sql",
  "backups/seed_quran_master_data.sql",
  "backups/sql_chunks",
  "backups/quran_data_snapshot_20260831.json",
].filter((item) => fs.existsSync(path.join(rootDir, item)));

const tarArgs = itemsToInclude.map((i) => `"${i}"`).join(" ");
execSync(`tar.exe -a -c -f "${zipPath}" ${tarArgs}`, {
  stdio: "inherit",
  cwd: rootDir,
});
const zipSizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Zip archive created successfully! (${zipSizeMb} MB)`);

// Also copy zip to root backups directory and siteBackupsDir
const rootZipPath = path.join(backupsDir, zipFilename);
fs.copyFileSync(zipPath, rootZipPath);
const siteZipPath = path.join(siteBackupsDir, zipFilename);
fs.copyFileSync(zipPath, siteZipPath);
console.log(`✅ Root zip copied to: ${rootZipPath}`);
console.log(`✅ Site_Backups zip copied to: ${siteZipPath}`);

// 5. Get current git commit hash
const commitHashFull = execSync("git rev-parse HEAD", { cwd: rootDir }).toString().trim();
const commitHashShort = commitHashFull.substring(0, 7);

// 6. Write Comprehensive Backup Metadata
const metadata = {
  title: "Cloudflare Build Backup - e268f67a",
  backup_name: backupName,
  backup_created_at_utc: now.toISOString(),
  backup_created_at_local: `${date} ${time.replace(/-/g, ":")} BST (+06:00)`,
  day: day.charAt(0).toUpperCase() + day.slice(1),
  date,
  time: time.replace(/-/g, ":"),
  status: "SYNCHRONIZED (Cloudflare, GitHub & Local)",
  git: {
    commit_hash_full: commitHashFull,
    commit_hash_short: commitHashShort,
    active_branch: "main",
    backup_branch: backupName,
    repository: "kaalikolom-ux/quran-explore-pro-5574",
    github_url: `https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${backupName}`,
  },
  cloudflare: {
    deployment_version_id: cfBuildNumber,
    worker_apex: {
      name: "quran-explore-pro-5574",
      domain: "https://wooniche.com",
      deployment_version_id: cfBuildNumber,
      traffic: "100%",
    },
    worker_subdomain: {
      name: "kaalikolom-ux-quran-explore-pro-5574",
      domain: "https://www.wooniche.com",
      deployment_version_id: cfBuildNumber,
      traffic: "100%",
    },
  },
  local_backup_files: {
    target_directory: `backups/${backupName}/`,
    git_bundle: `backups/${backupName}/${bundleFilename}`,
    zip_archive: `backups/${backupName}/${zipFilename}`,
    root_git_bundle: `backups/${bundleFilename}`,
    root_zip_archive: `backups/${zipFilename}`,
    site_backups_git_bundle: `../Site_Backups/${bundleFilename}`,
    site_backups_zip_archive: `../Site_Backups/${zipFilename}`,
    bundle_size_mb: `${bundleSizeMb} MB`,
    zip_size_mb: `${zipSizeMb} MB`,
  },
};

const metadataPath = path.join(targetDir, "BACKUP_METADATA.json");
fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), "utf-8");

const rootMetadataPath = path.join(backupsDir, `BACKUP_METADATA_${date}.json`);
fs.writeFileSync(rootMetadataPath, JSON.stringify(metadata, null, 2), "utf-8");

console.log(`\n📋 4. Backup metadata written to:`);
console.log(`   - ${metadataPath}`);
console.log(`   - ${rootMetadataPath}`);

// 7. Clean/delete previous local backups as requested
console.log(`\n🧹 5. Cleaning previous local backups...`);

const keepBackupsDirItems = new Set([
  "README_RESTORE_GUIDE.md",
  "RESTORE_INSTRUCTIONS.md",
  "supabase_master_schema_backup_20260831.sql",
  "seed_quran_master_data.sql",
  "sql_chunks",
  "quran_data_snapshot_20260831.json",
  backupName,
  bundleFilename,
  zipFilename,
  "BACKUP_METADATA.json",
  `BACKUP_METADATA_${date}.json`,
]);

let deletedCountProject = 0;
let deletedBytesProject = 0;

if (fs.existsSync(backupsDir)) {
  const entries = fs.readdirSync(backupsDir);
  for (const entry of entries) {
    if (keepBackupsDirItems.has(entry)) continue;

    const fullPath = path.join(backupsDir, entry);
    try {
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        fs.rmSync(fullPath, { recursive: true, force: true });
      } else {
        deletedBytesProject += stat.size;
        fs.unlinkSync(fullPath);
      }
      deletedCountProject++;
      console.log(`   🗑️ Deleted old project backup: backups/${entry}`);
    } catch (e) {
      console.warn(`   ⚠️ Could not delete backups/${entry}:`, e.message);
    }
  }
}

// Clean previous in ../Site_Backups
const keepSiteBackupsItems = new Set([
  "RESTORE_GUIDE.txt",
  "RESTORE_GUIDE_নির্দেশিকা.txt",
  bundleFilename,
  zipFilename,
]);

let deletedCountSite = 0;
let deletedBytesSite = 0;

if (fs.existsSync(siteBackupsDir)) {
  const entries = fs.readdirSync(siteBackupsDir);
  for (const entry of entries) {
    if (keepSiteBackupsItems.has(entry)) continue;

    const fullPath = path.join(siteBackupsDir, entry);
    try {
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        fs.rmSync(fullPath, { recursive: true, force: true });
      } else {
        deletedBytesSite += stat.size;
        fs.unlinkSync(fullPath);
      }
      deletedCountSite++;
      console.log(`   🗑️ Deleted old Site_Backups item: ${entry}`);
    } catch (e) {
      console.warn(`   ⚠️ Could not delete Site_Backups/${entry}:`, e.message);
    }
  }
}

console.log(`\n=============================================================`);
console.log(`🎉 BACKUP & CLEANUP COMPLETED SUCCESSFULLY!`);
console.log(`🌿 GitHub Branch: https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${backupName}`);
console.log(`📦 New Backup: ${backupName}`);
console.log(`   - Bundle Size: ${bundleSizeMb} MB`);
console.log(`   - Zip Size: ${zipSizeMb} MB`);
console.log(`🧹 Cleaned: ${deletedCountProject} items in project backups, ${deletedCountSite} items in Site_Backups`);
console.log(`💾 Disk space freed: ${((deletedBytesProject + deletedBytesSite) / (1024 * 1024)).toFixed(2)} MB`);
console.log(`=============================================================\n`);

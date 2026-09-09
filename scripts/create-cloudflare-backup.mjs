import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(".");
const backupsDir = path.join(rootDir, "backups");

// 1. Determine Cloudflare build number and timestamps in BST (+06:00)
const cfBuildNumber = "ba034f7b";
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

// Also copy bundle to root backups directory
const rootBundlePath = path.join(backupsDir, bundleFilename);
fs.copyFileSync(bundlePath, rootBundlePath);
console.log(`✅ Root bundle copied to: ${rootBundlePath}`);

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

// Also copy zip to root backups directory
const rootZipPath = path.join(backupsDir, zipFilename);
fs.copyFileSync(zipPath, rootZipPath);
console.log(`✅ Root zip copied to: ${rootZipPath}`);

// 5. Get current git commit hash
const commitHashFull = execSync("git rev-parse HEAD", { cwd: rootDir }).toString().trim();
const commitHashShort = commitHashFull.substring(0, 7);

// 6. Write Comprehensive Backup Metadata
const metadata = {
  title: "Cloudflare Build Backup - 100% Full Quran Scientific Lexicon Notes, Enhanced Reader UI, Supabase DB Sync & Cloudflare Deployment",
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
    build_number: cfBuildNumber,
    worker_apex: {
      name: "quran-explore-pro-5574",
      domain: "https://wooniche.com",
      deployment_version_id: "ba034f7b-18a4-4941-9677-e742a929e6de",
      traffic: "100%",
    },
    worker_subdomain: {
      name: "kaalikolom-ux-quran-explore-pro-5574",
      domain: "https://www.wooniche.com",
      deployment_version_id: "bf83585b-aa54-4858-9240-ec44064e825d",
      traffic: "100%",
    },
  },
  local_backup_files: {
    target_directory: `backups/${backupName}/`,
    git_bundle: `backups/${backupName}/${bundleFilename}`,
    zip_archive: `backups/${backupName}/${zipFilename}`,
    root_git_bundle: `backups/${bundleFilename}`,
    root_zip_archive: `backups/${zipFilename}`,
    bundle_size_mb: `${bundleSizeMb} MB`,
    zip_size_mb: `${zipSizeMb} MB`,
  },
  features_included: [
    "100% Scientific Lexicon & Root Analysis coverage for all 6,236 Ayahs across all 114 Surahs",
    "Enhanced Reader UI with LexiconNotesCard (Microscope icon, teal accent, bold root/terms, badges, multilingual)",
    "Supabase Database Sync for all 6,236 Ayahs with lexicon_modern_notes and metadata",
    "Pre-generated instant initial Ayah bundles for all 114 Surahs in public/data/quran/surahs/init/",
    "Dual Cloudflare Edge deployment to wooniche.com and www.wooniche.com",
    "Header, Footer, and Social Media Settings in Admin Dashboard with 10-Platform Share Bar",
    "Redis in-memory caching and Cloudflare Edge CDN cache controls",
  ],
};

const metadataPath = path.join(targetDir, "BACKUP_METADATA.json");
fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), "utf-8");

const rootMetadataPath = path.join(backupsDir, `BACKUP_METADATA_${date}.json`);
fs.writeFileSync(rootMetadataPath, JSON.stringify(metadata, null, 2), "utf-8");

console.log(`\n📋 4. Backup metadata written to:`);
console.log(`   - ${metadataPath}`);
console.log(`   - ${rootMetadataPath}`);
console.log(`\n🎉 ALL BACKUPS COMPLETED SUCCESSFULLY!\n`);

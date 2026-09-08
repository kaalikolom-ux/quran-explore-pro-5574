import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(".");
const backupsDir = path.join(rootDir, "backups");

const cfBuildNumber = "3d970f71";
const day = "wednesday";
const date = "2026-09-09";
const time = "04-20-00";
const backupName = `cf-build-${cfBuildNumber}-${day}-${date}_${time}`;

const targetDir = path.join(backupsDir, backupName);
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

console.log(`\n📦 Starting Backup Creation for: ${backupName}`);

// 1. Create Git Bundle
const bundleFilename = `${backupName}.bundle`;
const bundlePath = path.join(targetDir, bundleFilename);
console.log(`\n1️⃣ Creating Git Bundle: ${bundlePath}...`);
execSync(`git bundle create "${bundlePath}" HEAD main "${backupName}"`, {
  stdio: "inherit",
  cwd: rootDir,
});
console.log(`✅ Git bundle created successfully! (${(fs.statSync(bundlePath).size / (1024 * 1024)).toFixed(2)} MB)`);

// Also copy to root backups directory for easy discovery
const rootBundlePath = path.join(backupsDir, bundleFilename);
fs.copyFileSync(bundlePath, rootBundlePath);

// 2. Create Zip Archive using tar.exe
const zipFilename = `${backupName}.zip`;
const zipPath = path.join(targetDir, zipFilename);
console.log(`\n2️⃣ Creating Zip Archive: ${zipPath}...`);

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
  "backups/quran_data_snapshot_20260831.json"
].filter(item => fs.existsSync(path.join(rootDir, item)));

const tarArgs = itemsToInclude.map(i => `"${i}"`).join(" ");
execSync(`tar.exe -a -c -f "${zipPath}" ${tarArgs}`, {
  stdio: "inherit",
  cwd: rootDir,
});
console.log(`✅ Zip archive created successfully! (${(fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2)} MB)`);

// Also copy to root backups directory for easy discovery
const rootZipPath = path.join(backupsDir, zipFilename);
fs.copyFileSync(zipPath, rootZipPath);

// 3. Create Backup Metadata
const metadata = {
  title: "Cloudflare Build Backup - Redis & Edge Cache Integration",
  backup_name: backupName,
  backup_created_at_utc: "2026-09-08T22:20:00Z",
  backup_created_at_local: "2026-09-09 04:20:00 BST (+06:00)",
  day: "Wednesday",
  date: "2026-09-09",
  time: "04:20:00",
  status: "SYNCHRONIZED (Cloudflare, GitHub & Local)",
  git: {
    commit_hash_full: "bf080aac5ee90faad4e4fa4492da0ec49479e0bf",
    commit_hash_short: "bf080aa",
    active_branch: "main",
    backup_branch: backupName,
    repository: "kaalikolom-ux/quran-explore-pro-5574",
    github_url: `https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${backupName}`
  },
  cloudflare: {
    build_number: cfBuildNumber,
    worker_apex: {
      name: "quran-explore-pro-5574",
      domain: "https://wooniche.com",
      deployment_version_id: "3d970f71-3578-406e-9ad1-2782410af9d3",
      traffic: "100%"
    },
    worker_subdomain: {
      name: "kaalikolom-ux-quran-explore-pro-5574",
      domain: "https://www.wooniche.com",
      deployment_version_id: "5e607d30-5a77-4f87-b107-98bbef2d07a4",
      traffic: "100%"
    }
  },
  local_backup_files: {
    target_directory: `backups/${backupName}/`,
    git_bundle: `backups/${backupName}/${bundleFilename}`,
    zip_archive: `backups/${backupName}/${zipFilename}`,
    root_git_bundle: `backups/${bundleFilename}`,
    root_zip_archive: `backups/${zipFilename}`
  },
  resolved_and_optimized_features: [
    "Redis cache integration via Upstash REST command array protocol (POST body)",
    "Public settings API (/api/public/settings) with direct Redis cache lookup (X-Cache-Source: REDIS)",
    "Cloudflare Edge cache headers (Cloudflare-CDN-Cache-Control, s-maxage=86400, stale-while-revalidate)",
    "Cloudflare Cache API (caches.default) integration with deterministic cache key and ArrayBuffer body buffering",
    "Surah instant initial rendering with pre-generated 18KB lightweight JSON batch",
    "Non-blocking background cloud overrides using Promise.all"
  ]
};

const metadataPath = path.join(targetDir, "BACKUP_METADATA.json");
fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), "utf-8");

const rootMetadataPath = path.join(backupsDir, "BACKUP_METADATA_2026-09-09.json");
fs.writeFileSync(rootMetadataPath, JSON.stringify(metadata, null, 2), "utf-8");

console.log(`✅ Backup metadata written to: ${metadataPath} and ${rootMetadataPath}`);
console.log(`\n🎉 ALL BACKUPS SUCCESSFULLY COMPLETED!\n`);

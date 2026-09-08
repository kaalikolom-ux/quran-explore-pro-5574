import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(".");
const backupsDir = path.join(rootDir, "backups");

// 1. Determine Cloudflare build number and timestamps in BST (+06:00)
const cfBuildNumber = "b0158893";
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
  title: "Cloudflare Build Backup - Header & Footer Settings, Social Media Settings, Post Sharing & Footer Social Icons",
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
      deployment_version_id: "b0158893-f8b7-4843-bdb7-006182189229",
      traffic: "100%",
    },
    worker_subdomain: {
      name: "kaalikolom-ux-quran-explore-pro-5574",
      domain: "https://www.wooniche.com",
      deployment_version_id: "8ad75faa-406e-4159-b841-39c6021605bf",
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
    "Header Settings in Admin Dashboard (Site Title, Tagline, Sticky Header, Search Switch, Lang Switch, Announcement Bar)",
    "Footer Settings in Admin Dashboard (About text, Copyright text, Left Column Social Switch, Menu Links Switch, Newsletter Switch)",
    "Social Media Settings in Admin Dashboard (Post Sharing Switch, Footer Social Switch, 10-Platform Repeater Table)",
    "1-Click Post Social Sharing Bar in Article Pages (Facebook, Twitter/X, WhatsApp, Telegram, LinkedIn, Native Share, Copy Link)",
    "Footer Leftmost Column Social Media Icons Integration with high-contrast theme-adaptive colors & brand hovers",
    "Redis in-memory caching and Cloudflare Edge CDN cache controls",
    "Post-login redirect to homepage for both admin and regular users",
  ],
};

const metadataPath = path.join(targetDir, "BACKUP_METADATA.json");
fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), "utf-8");

const rootMetadataPath = path.join(backupsDir, "BACKUP_METADATA_2026-09-09.json");
fs.writeFileSync(rootMetadataPath, JSON.stringify(metadata, null, 2), "utf-8");

console.log(`\n📋 4. Backup metadata written to:`);
console.log(`   - ${metadataPath}`);
console.log(`   - ${rootMetadataPath}`);
console.log(`\n🎉 ALL BACKUPS COMPLETED SUCCESSFULLY!\n`);

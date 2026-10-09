import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(".");
const backupsDir = path.join(rootDir, "backups");
const siteBackupsDir = path.resolve("..", "Site_Backups");

if (!fs.existsSync(backupsDir)) {
  fs.mkdirSync(backupsDir, { recursive: true });
}

console.log(`\n=============================================================`);
console.log(`🧹 1. Cleaning up previous local backups in ${backupsDir}...`);
console.log(`=============================================================`);

// Delete all existing previous local backup files and directories in backups/
const existingFiles = fs.readdirSync(backupsDir);
for (const file of existingFiles) {
  const filePath = path.join(backupsDir, file);
  try {
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      fs.rmSync(filePath, { recursive: true, force: true });
      console.log(`🗑️ Deleted directory: ${file}`);
    } else {
      fs.unlinkSync(filePath);
      console.log(`🗑️ Deleted previous backup file: ${file}`);
    }
  } catch (err) {
    console.error(`⚠️ Could not remove ${file}:`, err.message);
  }
}
console.log(`✅ Previous local backups deleted successfully!\n`);

// 2. Commit ID
const commitHashFull = execSync("git rev-parse HEAD", { cwd: rootDir }).toString().trim();
const commitHashShort = commitHashFull.substring(0, 7);

// 3. Cloudflare Deployment ID (Active production worker version)
function getLatestWorkerVersion(workerName, fallbackId) {
  try {
    const raw = execSync(`bun x wrangler deployments list --name ${workerName} --json`, {
      encoding: "utf-8",
      cwd: rootDir,
      stdio: ["pipe", "pipe", "ignore"],
    });
    const list = JSON.parse(raw);
    if (Array.isArray(list) && list.length > 0) {
      const latest = list[list.length - 1];
      if (latest?.versions?.[0]?.version_id) {
        return latest.versions[0].version_id;
      }
    }
  } catch (err) {
    console.warn(`⚠️ Could not query wrangler deployments for ${workerName}, using fallback:`, fallbackId);
  }
  return fallbackId;
}

const apexVersionFull = getLatestWorkerVersion("quran-explore-pro-5574", "294bbc09-da5e-4947-9fa4-6373f09af295");
const subdomainVersionFull = getLatestWorkerVersion("kaalikolom-ux-quran-explore-pro-5574", "17d41413-686b-46fd-9c94-d89665477cf8");
const cfBuildNumber = apexVersionFull.substring(0, 8);

// 4. Timestamps in BST (+06:00)
const now = new Date();
const nowBst = new Date(now.getTime() + (6 * 60 + now.getTimezoneOffset()) * 60000);
const pad = (n) => String(n).padStart(2, "0");
const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const day = days[nowBst.getDay()];
const date = `${nowBst.getFullYear()}-${pad(nowBst.getMonth() + 1)}-${pad(nowBst.getDate())}`;
const time = `${pad(nowBst.getHours())}-${pad(nowBst.getMinutes())}-${pad(nowBst.getSeconds())}`;

// Filename format: cloudflareID+GithubCommitID+Day+Date+Time
const backupPlusName = `${cfBuildNumber}+${commitHashShort}+${day}+${date}+${time}`;

console.log(`=============================================================`);
console.log(`📦 Creating Backup & Branch`);
console.log(`🏷️  Backup Name         : ${backupPlusName}`);
console.log(`⚡ Cloudflare ID       : ${cfBuildNumber}`);
console.log(`📌 Git Commit Short    : ${commitHashShort}`);
console.log(`📅 Day / Date          : ${day.toUpperCase()} (${date})`);
console.log(`⏰ Time (BST)          : ${time.replace(/-/g, ":")}`);
console.log(`=============================================================\n`);

// 5. Create Git branch and push to GitHub
console.log(`🌿 Creating and pushing Git branch: ${backupPlusName}...`);
try {
  execSync(`git branch -f "${backupPlusName}" HEAD`, { stdio: "inherit", cwd: rootDir });
  execSync(`git push -u origin "${backupPlusName}"`, { stdio: "inherit", cwd: rootDir });
  console.log(`✅ Git branch '${backupPlusName}' pushed to GitHub successfully!\n`);
} catch (err) {
  console.error(`⚠️ Git branch push error for ${backupPlusName}:`, err.message);
}

// 6. Create Git Bundle (.bundle) in backups/
const bundleFilename = `${backupPlusName}.bundle`;
const bundlePath = path.join(backupsDir, bundleFilename);
console.log(`📦 2. Creating Git Bundle: ${bundlePath}...`);
execSync(`git bundle create "${bundlePath}" HEAD main "${backupPlusName}"`, {
  stdio: "inherit",
  cwd: rootDir,
});
const bundleSizeMb = (fs.statSync(bundlePath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Git bundle created successfully! (${bundleSizeMb} MB)`);

// If Site_Backups exists, copy there too
if (fs.existsSync(siteBackupsDir)) {
  try {
    fs.copyFileSync(bundlePath, path.join(siteBackupsDir, bundleFilename));
    console.log(`✅ Copied bundle to ${siteBackupsDir}`);
  } catch (e) {
    console.warn("Could not copy to Site_Backups:", e.message);
  }
}

// 7. Create Zip Archive (.zip) in backups/
const zipFilename = `${backupPlusName}.zip`;
const zipPath = path.join(backupsDir, zipFilename);
console.log(`\n🗜️ 3. Creating Zip Archive: ${zipPath}...`);

const itemsToInclude = [
  "src",
  "public",
  "scripts",
  "supabase",
  "android",
  ".env",
  ".gitignore",
  ".prettierignore",
  ".prettierrc",
  "AGENTS.md",
  "README.md",
  "bun.lock",
  "bunfig.toml",
  "components.json",
  "eslint.config.js",
  "index.html",
  "package.json",
  "package-lock.json",
  "postcss.config.js",
  "schema_d1.sql",
  "seed_base.sql",
  "tailwind.config.ts",
  "tsconfig.app.json",
  "tsconfig.json",
  "tsconfig.node.json",
  "vite.config.ts",
  "wrangler.json"
].filter((item) => fs.existsSync(path.join(rootDir, item)));

const tarArgs = itemsToInclude.map((i) => `"${i}"`).join(" ");
const excludeArgs = [
  '--exclude="node_modules"',
  '--exclude=".git"',
  '--exclude=".output"',
  '--exclude=".wrangler"',
  '--exclude="dist-apk"',
  '--exclude="backups"',
  '--exclude="android/.gradle"',
  '--exclude="android/app/build"',
  '--exclude="android/build"',
  '--exclude="*.apk"'
].join(" ");

execSync(`tar.exe -a -c -f "${zipPath}" ${excludeArgs} ${tarArgs}`, {
  stdio: "inherit",
  cwd: rootDir,
});
const zipSizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Zip archive created successfully! (${zipSizeMb} MB)`);

// If Site_Backups exists, copy there too
if (fs.existsSync(siteBackupsDir)) {
  try {
    fs.copyFileSync(zipPath, path.join(siteBackupsDir, zipFilename));
    console.log(`✅ Copied zip archive to ${siteBackupsDir}`);
  } catch (e) {
    console.warn("Could not copy to Site_Backups:", e.message);
  }
}

// 8. Write BACKUP_METADATA.json in backups/
const metadata = {
  backup_name: backupPlusName,
  created_at_utc: now.toISOString(),
  created_at_local: `${date} ${time.replace(/-/g, ":")} BST (+06:00)`,
  day,
  date,
  time: time.replace(/-/g, ":"),
  git: {
    commit_hash_full: commitHashFull,
    commit_hash_short: commitHashShort,
    active_branch: "main",
    backup_branch: backupPlusName,
    repository: "kaalikolom-ux/quran-explore-pro-5574",
    github_url: `https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${backupPlusName}`
  },
  cloudflare: {
    deployment_id: cfBuildNumber,
    worker_apex: {
      name: "quran-explore-pro-5574",
      domain: "https://wooniche.com",
      version_id: apexVersionFull
    },
    worker_subdomain: {
      name: "kaalikolom-ux-quran-explore-pro-5574",
      domain: "https://www.wooniche.com",
      version_id: subdomainVersionFull
    }
  },
  files: {
    git_bundle: bundleFilename,
    bundle_size_mb: `${bundleSizeMb} MB`,
    zip_archive: zipFilename,
    zip_size_mb: `${zipSizeMb} MB`
  }
};

fs.writeFileSync(path.join(backupsDir, "BACKUP_METADATA.json"), JSON.stringify(metadata, null, 2), "utf8");
console.log(`✅ Metadata written to backups/BACKUP_METADATA.json`);
console.log(`\n🎉 Backup process successfully finished!`);

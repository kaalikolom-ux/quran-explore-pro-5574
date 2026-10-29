import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(".");
const backupsRootDir = path.join(rootDir, "backups");
const siteBackupsDir = path.resolve("..", "Site_Backups");

if (!fs.existsSync(backupsRootDir)) {
  fs.mkdirSync(backupsRootDir, { recursive: true });
}

// 1. Timestamps in BST (+06:00)
const now = new Date();
const nowBst = new Date(now.getTime() + (6 * 60 + now.getTimezoneOffset()) * 60000);
const pad = (n) => String(n).padStart(2, "0");
const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const monthsShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = days[nowBst.getDay()];
const date = `${nowBst.getFullYear()}-${pad(nowBst.getMonth() + 1)}-${pad(nowBst.getDate())}`;
const time = `${pad(nowBst.getHours())}-${pad(nowBst.getMinutes())}-${pad(nowBst.getSeconds())}`;
const dateFolderName = `${pad(nowBst.getDate())}-${monthsShort[nowBst.getMonth()]}-${nowBst.getFullYear()}`;
const backupsDir = path.join(backupsRootDir, dateFolderName);

if (!fs.existsSync(backupsDir)) {
  fs.mkdirSync(backupsDir, { recursive: true });
}

console.log(`\n=============================================================`);
console.log(`🧹 1. Cleaning up old loose files in ${backupsRootDir} (preserving cloudflare D1 SQLite)...`);
console.log(`=============================================================`);

// Clean loose files in backupsRootDir and previous files in backupsDir (except cloudflare D1 SQLite)
for (const file of fs.readdirSync(backupsRootDir)) {
  if (file.toLowerCase() === "cloudflare d1 sqlite" || file === dateFolderName) continue;
  const filePath = path.join(backupsRootDir, file);
  try {
    const stat = fs.statSync(filePath);
    if (!stat.isDirectory()) {
      fs.unlinkSync(filePath);
      console.log(`🗑️ Deleted old loose backup file: ${file}`);
    }
  } catch (err) {
    console.error(`⚠️ Could not remove ${file}:`, err.message);
  }
}

for (const file of fs.readdirSync(backupsDir)) {
  if (file.endsWith(".lock")) {
    const filePath = path.join(backupsDir, file);
    try {
      fs.rmSync(filePath, { force: true });
    } catch {}
  }
}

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

const apexVersionFull = getLatestWorkerVersion("quran-explore-pro-5574", "bbbac0ed-4841-4e15-8cb7-2469dd226e4c");
const cfBuildNumber = apexVersionFull.substring(0, 8);
const githubId = "kaalikolom-ux";

// Filename format: cf_build_ID + GidHub_ID & Commit + Day + Date + Time
const backupNameAmp = `${cfBuildNumber}+${githubId}&${commitHashShort}+${day}+${date}+${time}`;
const backupNamePlus = `${cfBuildNumber}+${githubId}+${commitHashShort}+${day}+${date}+${time}`;
const backupName = backupNameAmp;
const branchName = `${cfBuildNumber}_${githubId}_${commitHashShort}_${day}_${date}_${time}`;

console.log(`=============================================================`);
console.log(`📦 Creating Backup & GitHub Branch`);
console.log(`📂 Target Directory    : ${backupsDir}`);
console.log(`🏷️  Backup Name (Amp)   : ${backupNameAmp}`);
console.log(`🏷️  Backup Name (Plus)  : ${backupNamePlus}`);
console.log(`⚡ Cloudflare ID       : ${cfBuildNumber}`);
console.log(`📌 Git Commit Short    : ${commitHashShort}`);
console.log(`📅 Day / Date          : ${day.toUpperCase()} (${date})`);
console.log(`⏰ Time (BST)          : ${time.replace(/-/g, ":")}`);
console.log(`=============================================================\n`);

// 4. Create Git branch and push to GitHub
console.log(`🌿 Creating and pushing Git branches: ${backupNameAmp}, ${backupNamePlus}, ${branchName}...`);
try {
  execSync(`git branch -f "${backupNameAmp}" HEAD`, { stdio: "inherit", cwd: rootDir });
  execSync(`git branch -f "${backupNamePlus}" HEAD`, { stdio: "inherit", cwd: rootDir });
  execSync(`git branch -f "${branchName}" HEAD`, { stdio: "inherit", cwd: rootDir });
  execSync(`git push -u origin main "${backupNameAmp}" "${backupNamePlus}" "${branchName}"`, {
    stdio: "inherit",
    cwd: rootDir,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
  });
  console.log(`✅ Git branches '${backupNameAmp}', '${backupNamePlus}', and '${branchName}' pushed to GitHub successfully!\n`);
} catch (err) {
  console.error(`⚠️ Git branch push error:`, err.message);
}

// 5. Create Git Bundle (.bundle) in backups/<DD-MMM-YYYY>/
const bundleFilename = `${backupNameAmp}.bundle`;
const bundlePath = path.join(backupsDir, bundleFilename);
const bundlePathPlus = path.join(backupsDir, `${backupNamePlus}.bundle`);

if (fs.existsSync(bundlePath) && fs.statSync(bundlePath).size > 1000000) {
  console.log(`📦 Git Bundle already exists: ${bundlePath} (${(fs.statSync(bundlePath).size / (1024 * 1024)).toFixed(2)} MB)`);
} else {
  console.log(`📦 2. Creating Git Bundle: ${bundlePath}...`);
  execSync(`git bundle create "${bundlePath}" HEAD main "${backupNameAmp}" "${backupNamePlus}"`, {
    stdio: "inherit",
    cwd: rootDir,
  });
}

try {
  fs.copyFileSync(bundlePath, bundlePathPlus);
  console.log(`✅ Mirrored bundle to: ${bundlePathPlus}`);
} catch (e) {
  console.warn("Could not copy plus variant of bundle:", e.message);
}

const bundleSizeMb = (fs.statSync(bundlePath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Git bundle ready! (${bundleSizeMb} MB)`);

if (fs.existsSync(siteBackupsDir)) {
  try {
    fs.copyFileSync(bundlePath, path.join(siteBackupsDir, bundleFilename));
    fs.copyFileSync(bundlePathPlus, path.join(siteBackupsDir, `${backupNamePlus}.bundle`));
    console.log(`✅ Copied bundles to ${siteBackupsDir}`);
  } catch (e) {
    console.warn("Could not copy to Site_Backups:", e.message);
  }
}

// 6. Create Zip Archive (.zip) in backups/<DD-MMM-YYYY>/
const zipFilename = `${backupNameAmp}.zip`;
const zipPath = path.join(backupsDir, zipFilename);
const zipPathPlus = path.join(backupsDir, `${backupNamePlus}.zip`);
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

try {
  fs.copyFileSync(zipPath, zipPathPlus);
  console.log(`✅ Mirrored zip to: ${zipPathPlus}`);
} catch (e) {
  console.warn("Could not copy plus variant of zip:", e.message);
}

const zipSizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Zip archive created successfully! (${zipSizeMb} MB)`);

if (fs.existsSync(siteBackupsDir)) {
  try {
    fs.copyFileSync(zipPath, path.join(siteBackupsDir, zipFilename));
    fs.copyFileSync(zipPathPlus, path.join(siteBackupsDir, `${backupNamePlus}.zip`));
    console.log(`✅ Copied zip archives to ${siteBackupsDir}`);
  } catch (e) {
    console.warn("Could not copy to Site_Backups:", e.message);
  }
}

// 7. Write BACKUP_METADATA.json in backups/<DD-MMM-YYYY>/
const metadata = {
  backup_name: backupNameAmp,
  backup_name_alt: backupNamePlus,
  backup_directory: backupsDir,
  created_at_utc: now.toISOString(),
  created_at_local: `${date} ${time.replace(/-/g, ":")} BST (+06:00)`,
  day,
  date,
  time: time.replace(/-/g, ":"),
  git: {
    commit_hash_full: commitHashFull,
    commit_hash_short: commitHashShort,
    active_branch: "main",
    backup_branches: [backupNameAmp, backupNamePlus, branchName],
    repository: "kaalikolom-ux/quran-explore-pro-5574",
    github_url: `https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${encodeURIComponent(backupNameAmp)}`
  },
  cloudflare: {
    deployment_id: cfBuildNumber,
    worker_apex: {
      name: "quran-explore-pro-5574",
      domain: "https://quraan.bd",
      version_id: apexVersionFull
    }
  },
  files: {
    git_bundle: bundleFilename,
    git_bundle_alt: `${backupNamePlus}.bundle`,
    bundle_size_mb: `${bundleSizeMb} MB`,
    zip_archive: zipFilename,
    zip_archive_alt: `${backupNamePlus}.zip`,
    zip_size_mb: `${zipSizeMb} MB`
  }
};

fs.writeFileSync(path.join(backupsDir, "BACKUP_METADATA.json"), JSON.stringify(metadata, null, 2), "utf8");
console.log(`✅ Metadata written to ${path.join(backupsDir, "BACKUP_METADATA.json")}`);
console.log(`\n🎉 Backup process successfully finished!`);

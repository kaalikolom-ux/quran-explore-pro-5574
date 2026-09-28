import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(".");
const backupsDir = path.join(rootDir, "backups");
if (!fs.existsSync(backupsDir)) {
  fs.mkdirSync(backupsDir, { recursive: true });
}

// 1. Get commit ID
const commitHashFull = execSync("git rev-parse HEAD", { cwd: rootDir }).toString().trim();
const commitHashShort = commitHashFull.substring(0, 7);

// 2. Cloudflare Deployment ID
const cfBuildNumber = "bffc44f7";

// 3. Timestamps in BST (+06:00)
const now = new Date();
const nowBst = new Date(now.getTime() + (6 * 60 + now.getTimezoneOffset()) * 60000);
const pad = (n) => String(n).padStart(2, "0");
const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const day = days[nowBst.getDay()];
const date = `${nowBst.getFullYear()}-${pad(nowBst.getMonth() + 1)}-${pad(nowBst.getDate())}`;
const time = `${pad(nowBst.getHours())}-${pad(nowBst.getMinutes())}-${pad(nowBst.getSeconds())}`;

// Filename style: CloudflareDeploymentID-GiyHubComitID-Day-Date_Time
const backupBaseName = `${cfBuildNumber}-${commitHashShort}-${day}-${date}_${time}`;
const cfBackupName = `cf-build-${backupBaseName}`;

console.log(`\n=============================================================`);
console.log(`📦 Creating Backup & Branch`);
console.log(`🏷️  Backup Base Name: ${backupBaseName}`);
console.log(`🌿 Branch Name: ${backupBaseName}`);
console.log(`=============================================================\n`);

// 4. Create Git branches and push to GitHub
console.log(`🌿 1. Creating and pushing Git branch: ${backupBaseName}...`);
try {
  execSync(`git branch -f "${backupBaseName}" HEAD`, { stdio: "inherit", cwd: rootDir });
  execSync(`git push -u origin "${backupBaseName}"`, { stdio: "inherit", cwd: rootDir });
  console.log(`✅ Git branch '${backupBaseName}' pushed to GitHub successfully!`);
} catch (err) {
  console.error(`⚠️ Git branch push error:`, err.message);
}

try {
  execSync(`git branch -f "${cfBackupName}" HEAD`, { stdio: "inherit", cwd: rootDir });
  execSync(`git push -u origin "${cfBackupName}"`, { stdio: "inherit", cwd: rootDir });
  console.log(`✅ Git branch '${cfBackupName}' pushed to GitHub successfully!`);
} catch (err) {
  console.error(`⚠️ Git branch push error:`, err.message);
}

// 5. Create Git Bundle (.bundle) in backups/
const bundleFilename = `${backupBaseName}.bundle`;
const bundlePath = path.join(backupsDir, bundleFilename);
console.log(`\n📦 2. Creating Git Bundle: ${bundlePath}...`);
execSync(`git bundle create "${bundlePath}" HEAD main "${backupBaseName}"`, {
  stdio: "inherit",
  cwd: rootDir,
});
const bundleSizeMb = (fs.statSync(bundlePath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Git bundle created successfully! (${bundleSizeMb} MB)`);

// 6. Create Zip Archive (.zip) in backups/
const zipFilename = `${backupBaseName}.zip`;
const zipPath = path.join(backupsDir, zipFilename);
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
  "vite.config.ts"
].filter((item) => fs.existsSync(path.join(rootDir, item)));

const tarArgs = itemsToInclude.map((i) => `"${i}"`).join(" ");
execSync(`tar.exe -a -c -f "${zipPath}" ${tarArgs}`, {
  stdio: "inherit",
  cwd: rootDir,
});
const zipSizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Zip archive created successfully! (${zipSizeMb} MB)`);

// 7. Write BACKUP_METADATA.json in backups/
const metadata = {
  backup_name: backupBaseName,
  cf_backup_name: cfBackupName,
  created_at_utc: now.toISOString(),
  created_at_local: `${date} ${time.replace(/-/g, ":")} BST (+06:00)`,
  day,
  date,
  time: time.replace(/-/g, ":"),
  git: {
    commit_hash_full: commitHashFull,
    commit_hash_short: commitHashShort,
    active_branch: "main",
    backup_branches: [backupBaseName, cfBackupName],
    repository: "kaalikolom-ux/quran-explore-pro-5574",
    github_url: `https://github.com/kaalikolom-ux/quran-explore-pro-5574/tree/${backupBaseName}`
  },
  cloudflare: {
    deployment_id: cfBuildNumber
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

import { execSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const rootDir = path.resolve(".");
const args = process.argv.slice(2);

const commitOnly = args.includes("--commit-only");
const skipDeploy = args.includes("--skip-deploy");
const skipBuild = args.includes("--skip-build");

let customMessage = "";
for (let i = 0; i < args.length; i++) {
  if ((args[i] === "--msg" || args[i] === "-m") && args[i + 1]) {
    customMessage = args[i + 1].trim();
    i++;
  } else if (!args[i].startsWith("-") && !customMessage) {
    customMessage = args[i].trim();
  }
}

function commandExists(cmd) {
  const probe = spawnSync(
    process.platform === "win32" ? "where.exe" : "which",
    [cmd],
    { stdio: "ignore", windowsHide: true }
  );
  return probe.status === 0;
}

function findWranglerJs() {
  const candidates = [
    path.join(rootDir, "node_modules", "wrangler", "bin", "wrangler.js"),
    "C:\\amilussalihat\\node_modules\\wrangler\\bin\\wrangler.js",
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  const npxCache = path.join(os.homedir(), "AppData", "Local", "npm-cache", "_npx");
  if (fs.existsSync(npxCache)) {
    for (const entry of fs.readdirSync(npxCache)) {
      const candidate = path.join(npxCache, entry, "node_modules", "wrangler", "bin", "wrangler.js");
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

function findNpmJs() {
  const nodeDir = path.dirname(process.execPath);
  const candidates = [
    path.join(nodeDir, "node_modules", "npm", "bin", "npm-cli.js"),
    "C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js",
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function findNpxJs() {
  const nodeDir = path.dirname(process.execPath);
  const candidates = [
    path.join(nodeDir, "node_modules", "npm", "bin", "npx-cli.js"),
    "C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npx-cli.js",
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function setupRuntimeEnv() {
  const env = { ...process.env };
  let tempShimDir = null;

  if (!commandExists("bun")) {
    tempShimDir = fs.mkdtempSync(path.join(os.tmpdir(), "quraan-bun-"));
    const wranglerJs = findWranglerJs();
    const npmCli = findNpmJs();
    const npxCli = findNpxJs();

    const shimJs = `
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const WRANGLER_JS = ${JSON.stringify(wranglerJs)};
const NPM_CLI = ${JSON.stringify(npmCli)};
const NPX_CLI = ${JSON.stringify(npxCli)};

function runNode(target, targetArgs) {
  const res = spawnSync(process.execPath, [target, ...targetArgs], {
    stdio: "inherit",
    windowsHide: true,
  });
  process.exit(res.status ?? 1);
}

if (args[0] === "x") {
  if (args[1] === "wrangler" && WRANGLER_JS && fs.existsSync(WRANGLER_JS)) {
    runNode(WRANGLER_JS, args.slice(2));
  } else if (NPX_CLI && fs.existsSync(NPX_CLI)) {
    runNode(NPX_CLI, ["--yes", ...args.slice(1)]);
  } else {
    const res = spawnSync("npx.cmd", ["--yes", ...args.slice(1)], { stdio: "inherit", shell: true });
    process.exit(res.status ?? 1);
  }
} else if (args[0] === "run") {
  const localVite = path.resolve("node_modules/vite/bin/vite.js");
  if (args[1] === "vite" && fs.existsSync(localVite)) {
    runNode(localVite, args.slice(2));
  } else if (NPM_CLI && fs.existsSync(NPM_CLI)) {
    runNode(NPM_CLI, ["run", ...args.slice(1)]);
  } else {
    const res = spawnSync("npm.cmd", ["run", ...args.slice(1)], { stdio: "inherit", shell: true });
    process.exit(res.status ?? 1);
  }
} else if (NPM_CLI && fs.existsSync(NPM_CLI)) {
  runNode(NPM_CLI, args);
} else {
  const res = spawnSync("npm.cmd", args, { stdio: "inherit", shell: true });
  process.exit(res.status ?? 1);
}
`;
    const shimMjsPath = path.join(tempShimDir, "bun-shim.mjs");
    const shimCmdPath = path.join(tempShimDir, "bun.cmd");
    fs.writeFileSync(shimMjsPath, shimJs, "utf-8");
    fs.writeFileSync(
      shimCmdPath,
      `@echo off\r\n"${process.execPath}" "${shimMjsPath}" %*\r\n`,
      "utf-8"
    );
    env.PATH = `${tempShimDir}${path.delimiter}${env.PATH || ""}`;
    console.log("ℹ️ System PATH-এ bun পাওয়া যায়নি; স্বয়ংক্রিয় Node রানার সক্রিয় করা হয়েছে।");
  }

  return {
    env,
    cleanup: () => {
      if (tempShimDir) {
        try {
          fs.rmSync(tempShimDir, { recursive: true, force: true });
        } catch {}
      }
    },
  };
}

function run(cmd, env) {
  execSync(cmd, { cwd: rootDir, env, stdio: "inherit" });
}

function ensureGitIdentityAndPush(env) {
  console.log("\n🐙 GitHub Commit ও Push যাচাই চলছে...");

  try {
    const curName = execSync("git config --local --get user.name", { cwd: rootDir, encoding: "utf-8" }).trim();
    if (!curName) throw new Error("empty");
  } catch {
    execSync('git config --local user.name "kaalikolom-ux"', { cwd: rootDir });
  }

  try {
    const curEmail = execSync("git config --local --get user.email", { cwd: rootDir, encoding: "utf-8" }).trim();
    if (!curEmail) throw new Error("empty");
  } catch {
    execSync('git config --local user.email "kaali.kolom@gmail.com"', { cwd: rootDir });
  }

  const branch = execSync("git branch --show-current", { cwd: rootDir, encoding: "utf-8" }).trim() || "main";
  const remoteUrl = execSync("git remote get-url origin", { cwd: rootDir, encoding: "utf-8" }).trim();
  const gitUser = execSync("git config --get user.name", { cwd: rootDir, encoding: "utf-8" }).trim();
  const gitEmail = execSync("git config --get user.email", { cwd: rootDir, encoding: "utf-8" }).trim();

  console.log(`   Remote : ${remoteUrl}`);
  console.log(`   Branch : ${branch}`);
  console.log(`   Author : ${gitUser} <${gitEmail}>`);

  const statusBefore = execSync("git status --porcelain", { cwd: rootDir, encoding: "utf-8" }).trim();
  if (statusBefore) {
    console.log("\n📦 পরিবর্তিত ফাইলগুলো স্টেজ (git add -A) করা হচ্ছে...");
    run("git add -A", env);

    const nowBst = new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 19).replace("T", " ");
    const msg =
      customMessage ||
      (commitOnly
        ? `chore(sync): auto-commit quraan.bd updates (${nowBst} BST)`
        : `deploy(cf): build, deploy and sync quraan.bd (${nowBst} BST)`);

    const commitRes = spawnSync("git", ["commit", "-m", msg], {
      cwd: rootDir,
      env,
      stdio: "inherit",
    });
    if (commitRes.status !== 0) {
      throw new Error("git commit ব্যর্থ হয়েছে। অনুগ্রহ করে git status দেখুন।");
    }
    console.log(`✅ Git Commit সম্পন্ন: ${msg}`);
  } else {
    console.log("ℹ️ লোকাল ওয়ার্কিং ট্রিতে কোনো নতুন অসংরক্ষিত পরিবর্তন নেই।");
  }

  let aheadCount = 0;
  try {
    aheadCount = Number(
      execSync(`git rev-list --count origin/${branch}..HEAD`, { cwd: rootDir, encoding: "utf-8" }).trim() || "0"
    );
  } catch {
    aheadCount = 1;
  }

  if (aheadCount > 0 || statusBefore) {
    console.log(`\n🚀 GitHub-এ push হচ্ছে (origin/${branch}, ${aheadCount || 1} commit)...`);
    const pushRes = spawnSync("git", ["push", "-u", "origin", branch], {
      cwd: rootDir,
      env,
      stdio: "inherit",
    });
    if (pushRes.status !== 0) {
      throw new Error(
        `git push ব্যর্থ হয়েছে। রিমোটে নতুন কমিট থাকলে আগে 'git pull --rebase origin ${branch}' চালান অথবা GitHub লগইন চেক করুন।`
      );
    }
    console.log("✅ GitHub Push সফলভাবে সম্পন্ন হয়েছে!");
  } else {
    console.log("✅ GitHub (origin/main) আগে থেকেই সম্পূর্ণ আপ-টু-ডেট আছে।");
  }
}

function main() {
  const { env, cleanup } = setupRuntimeEnv();
  try {
    if (!commitOnly) {
      console.log("🔍 1/3 Cloudflare সেশন যাচাই চলছে...");
      try {
        const who = execSync("bun x wrangler whoami", { cwd: rootDir, env, encoding: "utf-8" });
        if (who.toLowerCase().includes("notabene.inc@gmail.com")) {
          console.log("✅ Cloudflare Account: notabene.inc@gmail.com (সঠিক)");
        } else {
          console.warn("⚠️ সতর্কতা: বর্তমানে Cloudflare-এ notabene.inc@gmail.com সক্রিয় দেখাচ্ছে না।");
        }
      } catch {
        console.warn("⚠️ wrangler whoami চেক করা যায়নি; ডিপ্লয়ে প্রবেশ করা হচ্ছে...");
      }

      if (!skipBuild) {
        console.log("\n🔨 2/3 প্রোডাকশন বিল্ড চলছে (bun run build)...");
        run("bun run build", env);
      }

      if (!skipDeploy) {
        console.log("\n🚀 3/3 Cloudflare Workers-এ ডিপ্লয় চলছে...");
        run("node ./scripts/deploy-cloudflare.mjs", env);
      }
    }

    ensureGitIdentityAndPush(env);
  } finally {
    cleanup();
  }
}

try {
  main();
} catch (err) {
  console.error("\n❌ Error:", err?.message || err);
  process.exit(1);
}

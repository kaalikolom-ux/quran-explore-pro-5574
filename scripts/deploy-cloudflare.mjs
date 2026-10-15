import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { normalizeHeadersFile } from "./normalize-headers.mjs";

normalizeHeadersFile(path.resolve(".output/public/_headers"));
normalizeHeadersFile(path.resolve("public/_headers"));

const wranglerConfigPath = path.resolve(".output/server/wrangler.json");
const targetWorkers = [
  "quran-explore-pro-5574", // Powers quraan.bd (Primary) & wooniche.com (301 Permanent Redirect)
];

for (const workerName of targetWorkers) {
  console.log(`\n🚀 Deploying to Cloudflare Edge (Worker: ${workerName})...`);
  if (fs.existsSync(wranglerConfigPath)) {
    const config = JSON.parse(fs.readFileSync(wranglerConfigPath, "utf-8"));
    config.name = workerName;
    const utcDate = new Date().toISOString().slice(0, 10);
    config.compatibility_date = utcDate;
    config.d1_databases = [
      {
        binding: "DB",
        database_name: "quran-explore-db",
        database_id: "e973f275-f733-432b-8e61-85ad15dbd013"
      }
    ];
    config.ai = {
      binding: "AI"
    };
    config.vars = {
      ...(config.vars || {}),
      BUILD_TIMESTAMP: String(Date.now())
    };
    fs.writeFileSync(wranglerConfigPath, JSON.stringify(config, null, 2), "utf-8");
  }
  const wranglerBin = path.resolve("node_modules/wrangler/bin/wrangler.js");
  const deployCmd = fs.existsSync(wranglerBin)
    ? `"${process.execPath}" "${wranglerBin}" deploy --config .output/server/wrangler.json`
    : `bun x wrangler deploy --config .output/server/wrangler.json`;
  execSync(deployCmd, { stdio: "inherit" });
  console.log(`✅ Successfully deployed to Worker: ${workerName}!`);
}

console.log(`\n🎉 Full deployment completed for quraan.bd (Primary) & wooniche.com (301 Permanent Redirect)!`);

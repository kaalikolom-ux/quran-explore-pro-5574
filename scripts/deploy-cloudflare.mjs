import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { normalizeHeadersFile } from "./normalize-headers.mjs";

normalizeHeadersFile(path.resolve(".output/public/_headers"));
normalizeHeadersFile(path.resolve("public/_headers"));

const rootWranglerPath = path.resolve("wrangler.json");
const wranglerConfigPath = path.resolve(".output/server/wrangler.json");
const rootConfig = fs.existsSync(rootWranglerPath)
  ? JSON.parse(fs.readFileSync(rootWranglerPath, "utf-8"))
  : {};

const customRoutes = Array.isArray(rootConfig.routes)
  ? rootConfig.routes
  : [
      { pattern: "www.quraan.bd", custom_domain: true },
      { pattern: "quraan.bd", custom_domain: true },
      { pattern: "wooniche.com", custom_domain: true },
      { pattern: "www.wooniche.com", custom_domain: true },
    ];

const targetWorkers = [
  rootConfig.name || "quran-explore-pro-5574", // Powers quraan.bd, www.quraan.bd, wooniche.com, www.wooniche.com
];

for (const workerName of targetWorkers) {
  console.log(`\n🚀 Deploying to Cloudflare Edge (Worker: ${workerName})...`);
  if (fs.existsSync(wranglerConfigPath)) {
    const config = JSON.parse(fs.readFileSync(wranglerConfigPath, "utf-8"));
    config.name = workerName;
    const utcDate = new Date().toISOString().slice(0, 10);
    config.compatibility_date = utcDate;
    config.d1_databases = rootConfig.d1_databases || [
      {
        binding: "DB",
        database_name: "quran-explore-db",
        database_id: "e973f275-f733-432b-8e61-85ad15dbd013"
      }
    ];
    config.ai = rootConfig.ai || {
      binding: "AI"
    };
    config.send_email = rootConfig.send_email || [
      {
        name: "EMAIL"
      }
    ];
    config.workers_dev = rootConfig.workers_dev ?? true;
    config.preview_urls = rootConfig.preview_urls ?? true;
    if (rootConfig.observability) {
      config.observability = rootConfig.observability;
    }
    config.routes = customRoutes;
    config.vars = {
      ...(config.vars || {}),
      BUILD_TIMESTAMP: String(Date.now())
    };
    fs.writeFileSync(wranglerConfigPath, JSON.stringify(config, null, 2), "utf-8");
  }
  const wranglerBin = path.resolve("node_modules/wrangler/bin/wrangler.js");
  const deployCmd = fs.existsSync(wranglerBin)
    ? `"${process.execPath}" "${wranglerBin}" deploy --config .output/server/wrangler.json --keep-vars`
    : `bun x wrangler deploy --config .output/server/wrangler.json --keep-vars`;
  execSync(deployCmd, { stdio: "inherit" });
  const domainNames = customRoutes.map((r) => r.pattern).join(", ");
  console.log(`✅ Successfully deployed to Worker: ${workerName}!`);
  console.log(`🌐 Bound Custom Domains: ${domainNames} (Canonical 301 -> https://www.quraan.bd)`);
}

console.log(`\n🎉 Full deployment completed for quraan.bd!`);

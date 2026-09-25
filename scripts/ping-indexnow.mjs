import fs from "node:fs";
import path from "node:path";

const HOST = "wooniche.com";
const KEY = "c7e48b3f2a1d6e9a0c2e5b7f1d4a8e3c";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), "public", "sitemap.xml");

async function pingIndexNow() {
  console.log("⚡ Starting IndexNow instant ping for Bing, Copilot, Yahoo & Yandex...");

  let urlList = [
    `https://${HOST}/`,
    `https://${HOST}/articles`,
    `https://${HOST}/lexicon`,
    `https://${HOST}/download`,
    `https://${HOST}/about`,
  ];

  if (fs.existsSync(SITEMAP_PATH)) {
    const sitemapContent = fs.readFileSync(SITEMAP_PATH, "utf8");
    const matches = sitemapContent.matchAll(/<loc>(https:\/\/wooniche\.com[^<]+)<\/loc>/g);
    const parsedUrls = [];
    for (const match of matches) {
      if (match[1]) parsedUrls.push(match[1]);
    }
    if (parsedUrls.length > 0) {
      urlList = parsedUrls;
    }
  }

  console.log(`📋 Found ${urlList.length} URLs to submit to IndexNow.`);

  // Submit in chunks of 500 URLs
  const chunkSize = 500;
  for (let i = 0; i < urlList.length; i += chunkSize) {
    const chunk = urlList.slice(i, i + chunkSize);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: chunk,
    };

    try {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      console.log(`📡 Submitted batch ${Math.floor(i / chunkSize) + 1} (${chunk.length} URLs) -> Status: ${res.status} (${res.statusText || "OK"})`);
    } catch (err) {
      console.error(`❌ Failed to ping IndexNow batch ${i}:`, err.message);
    }
  }

  console.log("✅ IndexNow instant submission completed!");
}

pingIndexNow();

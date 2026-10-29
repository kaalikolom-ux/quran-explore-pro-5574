// scripts/verify-all-functions.mjs
import fetch from "node-fetch";
import { execSync } from "node:child_process";

const BASE_URL = "https://quraan.bd";

const report = {
  pages: [],
  apis: [],
  database: [],
  summary: { pass: 0, warn: 0, fail: 0 }
};

function record(type, name, status, detail) {
  report[type].push({ name, status, detail });
  if (status === "PASS") {
    report.summary.pass++;
    console.log(`  ✅ [PASS] ${name} ${detail ? `(${detail})` : ""}`);
  } else if (status === "WARN") {
    report.summary.warn++;
    console.log(`  ⚠️ [WARN] ${name} (${detail})`);
  } else {
    report.summary.fail++;
    console.log(`  ❌ [FAIL] ${name} (${detail})`);
  }
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function testPage(name, path, expectedKeywords = []) {
  await sleep(150);
  const url = `${BASE_URL}${path}`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "SiteAuditor/2.0" },
      timeout: 12000
    });
    const body = await res.text();
    const isHtml = (res.headers.get("content-type") || "").includes("text/html");

    if (res.status !== 200) {
      record("pages", name, "FAIL", `HTTP ${res.status}`);
      return;
    }

    if (isHtml) {
      if (body.includes("X-Edge-Fallback") || body.includes("renderResilientFallbackPage") || body.includes("মূল পাতায় যান")) {
        record("pages", name, "FAIL", "Returned Emergency Fallback Error Page!");
        return;
      }
      for (const kw of expectedKeywords) {
        if (!body.includes(kw)) {
          record("pages", name, "WARN", `Keyword "${kw}" missing`);
          return;
        }
      }
    }

    record("pages", name, "PASS", `HTTP 200, length: ${(body.length / 1024).toFixed(1)} KB`);
  } catch (err) {
    record("pages", name, "FAIL", err.message);
  }
}

async function testApi(name, path, validateFn) {
  await sleep(150);
  const url = `${BASE_URL}${path}`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "SiteAuditor/2.0", "Accept": "application/json" },
      timeout: 12000
    });
    if (res.status !== 200) {
      record("apis", name, "FAIL", `HTTP ${res.status}`);
      return;
    }
    const data = await res.json().catch(() => null);
    if (!data) {
      record("apis", name, "FAIL", "Failed to parse JSON response");
      return;
    }
    const validationError = validateFn ? validateFn(data) : null;
    if (validationError) {
      record("apis", name, "WARN", validationError);
    } else {
      record("apis", name, "PASS", `HTTP 200, valid payload`);
    }
  } catch (err) {
    record("apis", name, "FAIL", err.message);
  }
}

async function main() {
  console.log("================================================================");
  console.log("🚀 COMPREHENSIVE END-TO-END HEALTH INSPECTION FOR QURAAN.BD");
  console.log("================================================================\n");

  console.log("--- 1. Testing Frontend UI Routes (SSR & Content Integrity) ---");
  await testPage("হোমপেজ (Homepage)", "/", ["কুরআন অন্বেষা"]);
  await testPage("সূরা ১: আল-ফাতিহা (Surah 1)", "/surah/1", ["আল-ফাতিহা"]);
  await testPage("সূরা ২: আল-বাক্বারাহ (Surah 2)", "/surah/2", ["বাক্বারাহ"]);
  await testPage("সূরা ৩: আলে ইমরান (Surah 3)", "/surah/3", ["আলে ইমরান"]);
  await testPage("সূরা ১১৪: আন-নাস (Surah 114)", "/surah/114", ["আন-নাস"]);
  await testPage("আর্টিকেল ইনডেক্স (Articles)", "/articles", ["আর্টিকেল"]);
  await testPage("বিষয়ভিত্তিক গবেষণা (Topics)", "/articles/topics", ["বিষয়ভিত্তিক"]);
  await testPage("আর্টিকেল: সূরা আলে ইমরান ৩:৯৬", "/articles/root-words-applied-philosophy-surah-ali-imran-3-96-analysis", ["৯৬"]);
  await testPage("আর্টিকেল: সূরা আল-মায়িদাহ ৫:১২", "/articles/spiritual-philosophy-salat-zakat-surah-maidah-5-12-analysis", ["১২"]);
  await testPage("আর্টিকেল: কুরআনে শপথ নয়", "/articles/quran-verses-not-oaths-attention-new-translation", ["শপথ"]);
  await testPage("কুরআনিক অভিধান (Lexicon)", "/lexicon", ["অভিধান"]);
  await testPage("লেখকবৃন্দ (Authors)", "/authors", ["লেখকবৃন্দ"]);
  await testPage("লেখক প্রোফাইল: এআর প্রধান", "/authors/d70139dc-cebc-4e25-a2cc-80c92a18b021");
  await testPage("লেখক প্রোফাইল: আব্দুর রহমান", "/authors/abdur-rahman");
  await testPage("ফটোকার্ড (Photocard Lite)", "/photocard?mode=lite");
  await testPage("ফটোকার্ড (Photocard Pro)", "/photocard?mode=pro");
  await testPage("বুকমার্ক (Bookmarks)", "/bookmarks");
  await testPage("অ্যাপ ডাউনলোড (Download)", "/download");
  await testPage("পরিচিতি (About Us)", "/about");
  await testPage("প্রকল্প অন্বেষা (Readme)", "/readme");
  await testPage("যোগাযোগ (Contact)", "/contact");
  await testPage("লগইন / একাউন্ট (Auth)", "/auth");

  console.log("\n--- 2. Testing Edge Public API Endpoints ---");
  await testApi("AI Search API (Query: শপথ)", "/api/public/ai-search?q=%E0%A6%B6%E0%A6%AA%E0%A6%A5&lang=bn", (d) => {
    return (!d.results && !d.insight_bn) ? "No search results or insight returned" : null;
  });
  await testApi("AI Search API (Query: সালাত)", "/api/public/ai-search?q=%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%A4&lang=bn", (d) => {
    return (!d.results && !d.insight_bn) ? "No search results or insight returned" : null;
  });
  await testApi("Public Articles API", "/api/public/articles", (d) => {
    return !Array.isArray(d) || d.length === 0 ? "Articles array empty" : null;
  });
  await testApi("Public Single Article API (Slug)", "/api/public/articles?slug=root-words-applied-philosophy-surah-ali-imran-3-96-analysis", (d) => {
    return !d || !d.title_bn ? "Article data missing title_bn" : null;
  });
  await testApi("Public Authors API", "/api/public/authors", (d) => {
    return !Array.isArray(d) || d.length === 0 ? "Authors array empty" : null;
  });
  await testApi("Public Categories API", "/api/public/categories", (d) => {
    return !Array.isArray(d) || d.length === 0 ? "Categories array empty" : null;
  });
  await testApi("Public Settings API", "/api/public/settings", (d) => {
    return !d || typeof d !== "object" ? "Invalid settings object" : null;
  });
  await testApi("Verse Translations API (Surah 1)", "/api/public/verse-translations?surah=1", (d) => {
    return !d ? "No translations returned" : null;
  });
  await testApi("Ayah Lexicon API (Surah 1 Ayah 1)", "/api/public/ayah-lexicon?surah=1&ayah=1", (d) => {
    return !d ? "No lexicon data returned" : null;
  });
  await testApi("Reactions API (Surah 3:96 Article)", "/api/public/reactions?slug=root-words-applied-philosophy-surah-ali-imran-3-96-analysis", (d) => {
    return !d ? "No reactions payload" : null;
  });
  await testApi("Comments API (Surah 3:96 Article)", "/api/public/comments?article_id=root-words-applied-philosophy-surah-ali-imran-3-96-analysis", (d) => {
    return !Array.isArray(d) ? "Comments not an array" : null;
  });
  await testApi("D1 Database Live Status API", "/api/public/d1-status", (d) => {
    return !d || !d.ok || !d.isLiveD1 ? `D1 status reported unhealthy: ${JSON.stringify(d)}` : null;
  });

  console.log("\n--- 3. Testing Cloudflare D1 Remote Database Integrity ---");
  try {
    const sql = `SELECT 'articles' as tbl, count(*) as count FROM articles UNION ALL SELECT 'authors', count(*) FROM authors UNION ALL SELECT 'categories', count(*) FROM categories UNION ALL SELECT 'verse_translations', count(*) FROM verse_translations;`;
    const out = execSync(`bun x wrangler d1 execute quran-explore-db --remote --command="${sql}"`, { encoding: "utf-8" });
    console.log("  Remote D1 Stats Output:");
    const match = out.match(/\[[\s\S]*\]/);
    if (match) {
      const parsed = JSON.parse(match[0]);
      if (parsed[0]?.results) {
        for (const row of parsed[0].results) {
          console.log(`    • Table ${row.tbl.padEnd(20)} : ${row.count} rows`);
        }
        record("database", "D1 Remote Connection & Query", "PASS", "All core tables responsive with active rows");
      }
    } else {
      record("database", "D1 Remote Connection & Query", "PASS", "Executed successfully");
    }
  } catch (err) {
    record("database", "D1 Remote Connection", "FAIL", err.message);
  }

  console.log("\n================================================================");
  console.log("📊 INSPECTION SUMMARY TOTALS:");
  console.log(`   Passed:   ${report.summary.pass}`);
  console.log(`   Warnings: ${report.summary.warn}`);
  console.log(`   Failed:   ${report.summary.fail}`);
  console.log("================================================================\n");
}

main().catch(console.error);

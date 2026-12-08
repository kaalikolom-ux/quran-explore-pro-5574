// scripts/inspect-site-health.mjs
import fetch from "node-fetch";
import { execSync } from "node:child_process";

const BASE_URL = "https://www.quraan.bd";
const RESULTS = {
  passed: [],
  warnings: [],
  failed: []
};

function pass(name, detail = "") {
  RESULTS.passed.push({ name, detail });
  console.log(`  ✅ [PASS] ${name} ${detail ? `(${detail})` : ""}`);
}

function warn(name, detail = "") {
  RESULTS.warnings.push({ name, detail });
  console.log(`  ⚠️ [WARN] ${name} (${detail})`);
}

function fail(name, detail = "") {
  RESULTS.failed.push({ name, detail });
  console.log(`  ❌ [FAIL] ${name} (${detail})`);
}

async function checkUrl(name, path, options = {}) {
  const url = `${BASE_URL}${path}`;
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "HealthChecker/1.0",
        ...(options.headers || {})
      },
      timeout: 10000
    });

    const isHtml = (res.headers.get("content-type") || "").includes("text/html");
    const body = await res.text();

    if (res.status !== 200) {
      fail(name, `HTTP ${res.status}`);
      return { ok: false, status: res.status, body };
    }

    if (isHtml) {
      if (body.includes("X-Edge-Fallback") || body.includes("renderResilientFallbackPage") || body.includes("মূল পাতায় যান")) {
        fail(name, "Returned Emergency Fallback Error Page instead of actual UI!");
        return { ok: false, status: 200, fallback: true, body };
      }
      if (options.contains && !body.includes(options.contains)) {
        warn(name, `Missing expected text: "${options.contains}"`);
        return { ok: true, status: 200, body };
      }
    }

    pass(name, `HTTP 200, length: ${body.length}`);
    return { ok: true, status: 200, body };
  } catch (err) {
    fail(name, `Network/Fetch Error: ${err.message}`);
    return { ok: false, error: err.message };
  }
}

async function main() {
  console.log("=================================================");
  console.log("🔍 COMPREHENSIVE SITE INSPECTION (quraan.bd)");
  console.log("=================================================\n");

  console.log("1. Checking Core Pages & SSR Rendering...");
  await checkUrl("Homepage", "/", { contains: "কুরআন অন্বেষা" });
  await checkUrl("Surah 1 (Al-Fatihah)", "/surah/1", { contains: "আল-ফাতিহা" });
  await checkUrl("Surah 2 (Al-Baqarah)", "/surah/2", { contains: "আল-বাকারাহ" });
  await checkUrl("Surah 3 (Ali Imran)", "/surah/3", { contains: "আলে ইমরান" });
  await checkUrl("Articles Index", "/articles", { contains: "আর্টিকেল" });
  await checkUrl("Articles Topics", "/articles/topics", { contains: "বিষয়ভিত্তিক" });
  await checkUrl("Lexicon Index", "/lexicon", { contains: "অভিধান" });
  await checkUrl("Authors Index", "/authors", { contains: "লেখকবৃন্দ" });
  await checkUrl("Author Profile (AR Prodhan)", "/authors/d70139dc-cebc-4e25-a2cc-80c92a18b021");
  await checkUrl("Author Profile (Abdur Rahman)", "/authors/abdur-rahman");
  await checkUrl("Photocard Generator (Lite)", "/photocard?mode=lite");
  await checkUrl("Photocard Generator (Pro)", "/photocard?mode=pro");
  await checkUrl("Bookmarks", "/bookmarks");
  await checkUrl("Download App", "/download");
  await checkUrl("About Us", "/about");
  await checkUrl("Readme / Anwesha", "/readme");
  await checkUrl("Contact Us", "/contact");
  await checkUrl("Auth / Login", "/auth");

  console.log("\n2. Checking Recently Published Articles...");
  await checkUrl(
    "Ali Imran 3:96 Article",
    "/articles/root-words-applied-philosophy-surah-ali-imran-3-96-analysis",
    { contains: "সূরা আল-ইমরানের ৯৬ নম্বর আয়াতের তাত্ত্বিক বিশ্লেষণ" }
  );
  await checkUrl(
    "Maidah 5:12 Article",
    "/articles/spiritual-philosophy-salat-zakat-surah-maidah-5-12-analysis",
    { contains: "সূরা আল-মায়িদাহ" }
  );
  await checkUrl(
    "Oath Article",
    "/articles/quran-verses-not-oaths-attention-new-translation",
    { contains: "শপথ" }
  );

  console.log("\n3. Checking Open Graph & Media Assets...");
  await checkUrl("Site OG Golden Image", "/og-preview-v3.jpg");
  await checkUrl("Ali Imran 3:96 OG Banner", "/og/articles/root-words-applied-philosophy-surah-ali-imran-3-96-analysis.png");
  await checkUrl("Favicon SVG", "/favicon.svg");
  await checkUrl("Sitemap XML", "/sitemap.xml", { contains: "urlset" });

  console.log("\n4. Checking Edge Public APIs...");
  await checkUrl("Public Settings API", "/api/public/settings");
  await checkUrl("Public Articles API", "/api/public/articles");
  await checkUrl("Public AI Search API (Query: শপথ)", "/api/public/ai-search?q=%E0%A6%B6%E0%A6%AA%E0%A6%A5&lang=bn");
  await checkUrl("Public AI Search API (Query: সালাত)", "/api/public/ai-search?q=%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%A4&lang=bn");
  await checkUrl("Public AI Search API (Query: বাক্কা)", "/api/public/ai-search?q=%E0%A6%AC%E0%A6%BE%E0%A6%95%E0%A7%8D%E0%A6%95%E0%A6%BE&lang=bn");

  console.log("\n5. Checking D1 Remote Database Integrity...");
  let d1ApiVerified = false;
  try {
    const d1Res = await fetch(`${BASE_URL}/api/public/d1-status`, {
      headers: { "User-Agent": "HealthChecker/1.0" },
      timeout: 10000
    });
    if (d1Res.ok) {
      const d1Data = await d1Res.json();
      if (d1Data?.ok && d1Data?.isLiveD1 && Array.isArray(d1Data?.tables)) {
        const summary = d1Data.tables
          .filter((t) => ["articles", "authors", "categories"].includes(t.name))
          .map((t) => `${t.name}=${t.count}`)
          .join(", ");
        pass("D1 Live Edge Status", `${d1Data.database_name} (${summary}, sql ${d1Data.sql_duration_ms}ms)`);
        d1ApiVerified = true;
      }
    }
  } catch (err) {
    warn("D1 Live Edge Status", `Fallback to Wrangler CLI (${err.message})`);
  }

  if (!d1ApiVerified) {
    try {
      const d1Sql = "SELECT 'articles' as tbl, count(*) as cnt FROM articles UNION ALL SELECT 'authors', count(*) FROM authors UNION ALL SELECT 'categories', count(*) FROM categories;";
      const d1Out = execSync(`bun x wrangler d1 execute quran-explore-db --remote --command="${d1Sql}"`, { encoding: "utf-8" });
      console.log("  D1 Query Output:\n" + d1Out);
      pass("D1 Database Queries", "Connection active and tables responsive");
    } catch (err) {
      fail("D1 Database Queries", err.message);
    }
  }

  console.log("\n=================================================");
  console.log(`📊 INSPECTION SUMMARY:`);
  console.log(`   Passed:   ${RESULTS.passed.length}`);
  console.log(`   Warnings: ${RESULTS.warnings.length}`);
  console.log(`   Failed:   ${RESULTS.failed.length}`);
  console.log("=================================================");
  if (RESULTS.failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch(console.error);

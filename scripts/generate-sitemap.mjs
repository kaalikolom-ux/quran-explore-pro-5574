import fs from "node:fs";
import path from "node:path";

const BASE_URL = "https://www.quraan.bd";
const SUPABASE_KEY = "sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp";
const SUPABASE_REST_URL =
  "https://djoshusyzfsndnmwpoxd.supabase.co/rest/v1/articles?select=slug,published_at,updated_at,created_at&published=eq.true&deleted_at=is.null&order=published_at.desc";

async function main() {
  console.log("🗺️ Generating production sitemap for quraan.bd...");

  // 1. Static Core Pages
  const corePages = [
    { url: `${BASE_URL}/`, priority: "1.0", changefreq: "daily" },
    { url: `${BASE_URL}/speedtest`, priority: "0.95", changefreq: "daily" },
    { url: `${BASE_URL}/photocard`, priority: "0.9", changefreq: "weekly" },
    { url: `${BASE_URL}/articles`, priority: "0.9", changefreq: "daily" },
    { url: `${BASE_URL}/articles/topics`, priority: "0.85", changefreq: "weekly" },
    { url: `${BASE_URL}/lexicon`, priority: "0.9", changefreq: "weekly" },
    { url: `${BASE_URL}/download`, priority: "0.8", changefreq: "weekly" },
    { url: `${BASE_URL}/authors`, priority: "0.8", changefreq: "weekly" },
    { url: `${BASE_URL}/readme`, priority: "0.8", changefreq: "weekly" },
    { url: `${BASE_URL}/contact`, priority: "0.5", changefreq: "monthly" },
    { url: `${BASE_URL}/privacy`, priority: "0.3", changefreq: "monthly" },
  ];

  // 2. All 114 Surahs (Canonical Surah Pages)
  // Note: Individual query-param URLs (?ayah=X) are excluded from the sitemap to prevent
  // Google Search Console "Duplicate, Google chose different canonical than user" indexing errors.
  const surahPages = [];
  for (let s = 1; s <= 114; s++) {
    surahPages.push({
      url: `${BASE_URL}/surah/${s}`,
      priority: "0.9",
      changefreq: "weekly",
    });
  }

  // 3. Articles (Static + Supabase Database)
  const articlesMap = new Map();
  let slugAliases = {};
  try {
    const aliasMod = await import("../src/lib/slugAliases.ts");
    slugAliases = aliasMod.SLUG_ALIASES || {};
  } catch {}

  const normalizeSlug = (s) => {
    if (!s) return "";
    let clean = String(s).trim();
    try {
      clean = decodeURIComponent(clean);
    } catch {}
    return slugAliases[clean] || slugAliases[s] || clean;
  };

  // Load from staticArticlesMeta.ts
  try {
    const metaMod = await import("../src/lib/staticArticlesMeta.ts");
    const staticList = metaMod.STATIC_ARTICLES_META || [];
    for (const a of staticList) {
      if (a.published !== false && a.slug) {
        const canonicalSlug = normalizeSlug(a.slug);
        if (canonicalSlug && canonicalSlug !== "topics") {
          articlesMap.set(canonicalSlug, {
            url: `${BASE_URL}/articles/${canonicalSlug}`,
            priority: "0.8",
            changefreq: "weekly",
            lastmod: (a.updated_at || a.published_at || a.created_at || "").slice(0, 10),
          });
        }
      }
    }
  } catch (err) {
    console.warn("⚠️ Warning reading staticArticlesMeta:", err.message);
  }

  // Fetch from Cloudflare D1 database (Production Source of Truth)
  try {
    const { execSync } = await import("node:child_process");
    const d1Raw = execSync(
      `bun x wrangler d1 execute quran-explore-db --remote --json --command="SELECT slug, published_at, updated_at, created_at FROM articles WHERE published = 1;"`,
      { encoding: "utf-8", maxBuffer: 50 * 1024 * 1024 }
    );
    const d1Rows = JSON.parse(d1Raw)[0]?.results || [];
    for (const a of d1Rows) {
      if (a.slug) {
        const canonicalSlug = normalizeSlug(a.slug);
        if (canonicalSlug && canonicalSlug !== "topics" && !articlesMap.has(canonicalSlug)) {
          articlesMap.set(canonicalSlug, {
            url: `${BASE_URL}/articles/${canonicalSlug}`,
            priority: "0.8",
            changefreq: "weekly",
            lastmod: (a.updated_at || a.published_at || a.created_at || "").slice(0, 10),
          });
        }
      }
    }
    console.log(`✅ Loaded ${d1Rows.length} published articles from Cloudflare D1.`);
  } catch (err) {
    console.warn("⚠️ D1 sitemap fetch notice (continuing with static/supabase):", err.message);
  }

  // Fetch from Supabase
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const res = await fetch(SUPABASE_REST_URL, {
      signal: controller.signal,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });
    clearTimeout(timeout);

    if (res.ok) {
      const dbArticles = await res.json();
      if (Array.isArray(dbArticles)) {
        for (const a of dbArticles) {
          if (a.slug) {
            const canonicalSlug = normalizeSlug(a.slug);
            if (canonicalSlug && canonicalSlug !== "topics" && !articlesMap.has(canonicalSlug)) {
              articlesMap.set(canonicalSlug, {
                url: `${BASE_URL}/articles/${canonicalSlug}`,
                priority: "0.8",
                changefreq: "weekly",
                lastmod: (a.updated_at || a.published_at || a.created_at || "").slice(0, 10),
              });
            }
          }
        }
      }
    }
  } catch (err) {
    console.warn("⚠️ Supabase sitemap fetch notice (continuing with static articles):", err.message);
  }

  const allArticles = Array.from(articlesMap.values());
  const allUrls = [...corePages, ...surahPages, ...allArticles];

  // 4. Build clean XML output without non-ASCII comments or multi-line urlset attributes
  const today = new Date().toISOString().slice(0, 10);
  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const page of corePages) {
    xmlLines.push("  <url>");
    xmlLines.push(`    <loc>${page.url}</loc>`);
    xmlLines.push(`    <lastmod>${today}</lastmod>`);
    xmlLines.push(`    <changefreq>${page.changefreq}</changefreq>`);
    xmlLines.push(`    <priority>${page.priority}</priority>`);
    xmlLines.push("  </url>");
  }

  for (const surah of surahPages) {
    xmlLines.push("  <url>");
    xmlLines.push(`    <loc>${surah.url}</loc>`);
    xmlLines.push(`    <lastmod>${today}</lastmod>`);
    xmlLines.push(`    <changefreq>${surah.changefreq}</changefreq>`);
    xmlLines.push(`    <priority>${surah.priority}</priority>`);
    xmlLines.push("  </url>");
  }

  for (const art of allArticles) {
    xmlLines.push("  <url>");
    xmlLines.push(`    <loc>${art.url}</loc>`);
    xmlLines.push(`    <lastmod>${art.lastmod || today}</lastmod>`);
    xmlLines.push(`    <changefreq>${art.changefreq}</changefreq>`);
    xmlLines.push(`    <priority>${art.priority}</priority>`);
    xmlLines.push("  </url>");
  }

  xmlLines.push("</urlset>");
  const xmlContent = xmlLines.join("\n") + "\n";

  const sitemapPath = path.resolve("public/sitemap.xml");
  fs.writeFileSync(sitemapPath, xmlContent, "utf-8");

  console.log(`✅ Generated ${sitemapPath}`);
  console.log(`   - Core Pages : ${corePages.length}`);
  console.log(`   - Surahs     : ${surahPages.length}`);
  console.log(`   - Articles   : ${allArticles.length}`);
  console.log(`   - Total URLs : ${allUrls.length} (100% Canonical)`);

  // 5. Generate Secondary Tools / Speed Test Sitemap (sitemap2.xml)
  const toolPages = [
    {
      url: `${BASE_URL}/speedtest`,
      priority: "0.95",
      changefreq: "daily",
    },
    {
      url: "https://testmynet.quraan.bd/",
      priority: "0.85",
      changefreq: "daily",
    },
    {
      url: "https://pagespeed.quraan.bd/",
      priority: "0.85",
      changefreq: "daily",
    },
    {
      url: "https://pagespeed.quraan.bd/?url=https://www.quraan.bd/",
      priority: "0.80",
      changefreq: "weekly",
    },
    {
      url: "https://sitecheck.quraan.bd/",
      priority: "0.85",
      changefreq: "daily",
    },
    {
      url: "https://sitecheck.quraan.bd/scan/4b374b0f-ec7a",
      priority: "0.80",
      changefreq: "weekly",
    },
  ];

  const xml2Lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const page of toolPages) {
    xml2Lines.push("  <url>");
    xml2Lines.push(`    <loc>${page.url}</loc>`);
    xml2Lines.push(`    <lastmod>${today}</lastmod>`);
    xml2Lines.push(`    <changefreq>${page.changefreq}</changefreq>`);
    xml2Lines.push(`    <priority>${page.priority}</priority>`);
    xml2Lines.push("  </url>");
  }

  xml2Lines.push("</urlset>");
  const xml2Content = xml2Lines.join("\n") + "\n";
  const sitemap2Path = path.resolve("public/sitemap2.xml");
  fs.writeFileSync(sitemap2Path, xml2Content, "utf-8");

  console.log(`✅ Generated ${sitemap2Path} (${toolPages.length} Tool URLs)`);
}

main().catch((e) => {
  console.error("❌ Sitemap generation failed:", e);
  process.exit(1);
});

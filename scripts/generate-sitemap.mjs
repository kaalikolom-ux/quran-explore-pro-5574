import fs from "node:fs";
import path from "node:path";
import { SURAH_META_MAP } from "../src/lib/surahMeta.ts";
import { DICTIONARY_ROOT_SLUG_MAP } from "../src/lib/dictionarySlugMap.ts";
import { QURAN_THEMATIC_DATABASE } from "../src/lib/quranThematicData.ts";

const BASE_URL = "https://www.quraan.bd";
const SUPABASE_KEY = "sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp";
const SUPABASE_REST_URL =
  "https://djoshusyzfsndnmwpoxd.supabase.co/rest/v1/articles?select=slug,title_bn,title_en,excerpt_bn,excerpt_en,published_at,updated_at,created_at&published=eq.true&deleted_at=is.null&order=published_at.desc";

function getSurahSlug(id) {
  const meta = SURAH_META_MAP[id];
  if (!meta) return `surah-${id}`;
  return meta.name_en
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getSurahSlugParam(id) {
  return `${id}-${getSurahSlug(id)}`;
}

async function main() {
  console.log("🗺️ Generating scalable Sitemap Index & child sitemaps for quraan.bd...");

  const today = new Date().toISOString().slice(0, 10);

  // 1. Static Public Core Pages
  const corePages = [
    { url: `${BASE_URL}/`, priority: "1.0", changefreq: "daily" },
    { url: `${BASE_URL}/topics`, priority: "0.95", changefreq: "weekly" },
    { url: `${BASE_URL}/dictionary`, priority: "0.95", changefreq: "weekly" },
    { url: `${BASE_URL}/lexicon`, priority: "0.9", changefreq: "weekly" },
    { url: `${BASE_URL}/lexicon/most-common-words`, priority: "0.85", changefreq: "weekly" },
    { url: `${BASE_URL}/photocard`, priority: "0.9", changefreq: "weekly" },
    { url: `${BASE_URL}/articles`, priority: "0.9", changefreq: "daily" },
    { url: `${BASE_URL}/articles/topics`, priority: "0.85", changefreq: "weekly" },
    { url: `${BASE_URL}/download`, priority: "0.8", changefreq: "weekly" },
    { url: `${BASE_URL}/authors`, priority: "0.8", changefreq: "weekly" },
    { url: `${BASE_URL}/readme`, priority: "0.8", changefreq: "weekly" },
    { url: `${BASE_URL}/contact`, priority: "0.5", changefreq: "monthly" },
    { url: `${BASE_URL}/privacy`, priority: "0.3", changefreq: "monthly" },
  ];

  // 2. Tier 1 — All 114 Canonical Surah Hubs (/surah/[num]-[slug])
  const surahPages = [];
  for (let s = 1; s <= 114; s++) {
    surahPages.push({
      url: `${BASE_URL}/surah/${getSurahSlugParam(s)}`,
      priority: "0.95",
      changefreq: "weekly",
    });
  }

  // 3. Phase 4 — All Thematic Topic Hubs (/topics/[slug])
  const topicHubPages = (QURAN_THEMATIC_DATABASE || []).map((t) => ({
    url: `${BASE_URL}/topics/${t.id}`,
    priority: "0.85",
    changefreq: "weekly",
  }));

  // 4. Tier 3 — All 1,642 Quranic Dictionary Root Pages (/dictionary/[term-slug])
  const dictionaryPages = Object.values(DICTIONARY_ROOT_SLUG_MAP).map((slug) => ({
    url: `${BASE_URL}/dictionary/${slug}`,
    priority: "0.75",
    changefreq: "monthly",
  }));

  // 5. Articles (Static + Cloudflare D1 + Supabase Database)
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

  const registerArticle = (a) => {
    if (!a || !a.slug) return;
    const canonicalSlug = normalizeSlug(a.slug);
    if (!canonicalSlug || canonicalSlug === "topics") return;
    const prev = articlesMap.get(canonicalSlug);
    const lastmod = (a.updated_at || a.published_at || a.created_at || "").slice(0, 10);
    articlesMap.set(canonicalSlug, {
      slug: canonicalSlug,
      url: `${BASE_URL}/articles/${canonicalSlug}`,
      priority: "0.85",
      changefreq: "weekly",
      lastmod: lastmod || prev?.lastmod || "",
      title_bn: a.title_bn || prev?.title_bn || "",
      title_en: a.title_en || prev?.title_en || "",
      excerpt_bn: a.excerpt_bn || prev?.excerpt_bn || "",
      excerpt_en: a.excerpt_en || prev?.excerpt_en || "",
    });
  };

  const d1AuthorsMap = new Map();
  let hasD1ArticlesTruth = false;
  try {
    const { execSync } = await import("node:child_process");
    const d1Raw = execSync(
      `bun x wrangler d1 execute quran-explore-db --remote --json --command="SELECT slug, title_bn, title_en, excerpt_bn, excerpt_en, published_at, updated_at, created_at FROM articles WHERE published = 1 AND (deleted_at IS NULL OR deleted_at = '');"`,
      { encoding: "utf-8", maxBuffer: 50 * 1024 * 1024 }
    );
    const d1Rows = JSON.parse(d1Raw)[0]?.results || [];
    for (const a of d1Rows) {
      registerArticle(a);
    }
    if (d1Rows.length > 0) {
      hasD1ArticlesTruth = true;
    }
    console.log(`✅ Loaded ${d1Rows.length} published articles from Cloudflare D1.`);

    const d1AuthorsRaw = execSync(
      `bun x wrangler d1 execute quran-explore-db --remote --json --command="SELECT id, name_bn, name_en, bio_bn, bio_en FROM authors WHERE is_active = 1;"`,
      { encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 }
    );
    const d1AuthorRows = JSON.parse(d1AuthorsRaw)[0]?.results || [];
    for (const au of d1AuthorRows) {
      if (au?.id) d1AuthorsMap.set(au.id, au);
    }
  } catch (err) {
    console.warn("⚠️ D1 sitemap fetch notice (continuing with static/supabase):", err.message);
  }

  if (hasD1ArticlesTruth) {
    try {
      const metaMod = await import("../src/lib/staticArticlesMeta.ts");
      for (const a of metaMod.STATIC_ARTICLES_META || []) {
        const cSlug = normalizeSlug(a.slug);
        if (cSlug && articlesMap.has(cSlug)) {
          const prev = articlesMap.get(cSlug);
          if (!prev.title_en && a.title_en) prev.title_en = a.title_en;
          if (!prev.excerpt_en && a.excerpt_en) prev.excerpt_en = a.excerpt_en;
        }
      }
    } catch {}
  } else {
    try {
      const metaMod = await import("../src/lib/staticArticlesMeta.ts");
      const staticList = metaMod.STATIC_ARTICLES_META || [];
      for (const a of staticList) {
        if (a.published !== false && a.slug) {
          registerArticle(a);
        }
      }
    } catch (err) {
      console.warn("⚠️ Warning reading staticArticlesMeta:", err.message);
    }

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
            registerArticle(a);
          }
        }
      }
    } catch (err) {
      console.warn("⚠️ Supabase sitemap fetch notice:", err.message);
    }
  }

  // Canonical Authors
  const LEGACY_AUTHOR_IDS = new Set([
    "13fa3770-af74-4052-8c49-60570fa6edb0",
    "5b11dcbc-f2c6-4be7-ad4e-e4da21823f93",
  ]);
  const authorsById = new Map();
  try {
    const catMod = await import("../src/lib/staticCategories.ts");
    for (const au of Object.values(catMod.STATIC_AUTHORS || {})) {
      if (au?.id && !LEGACY_AUTHOR_IDS.has(au.id)) {
        authorsById.set(au.id, au);
      }
    }
  } catch {}
  for (const [id, au] of d1AuthorsMap.entries()) {
    if (!LEGACY_AUTHOR_IDS.has(id) && !authorsById.has(id)) {
      authorsById.set(id, au);
    }
  }
  const authorsList = Array.from(authorsById.values());
  const authorPages = authorsList.map((au) => ({
    url: `${BASE_URL}/authors/${au.id}`,
    priority: "0.75",
    changefreq: "weekly",
  }));

  const allArticles = Array.from(articlesMap.values());

  // 6. Tier 2 — 6,236 Individual Ayah URLs split cleanly into two sitemaps:
  //    - sitemap-ayahs-1.xml (Surahs 1–30)
  //    - sitemap-ayahs-2.xml (Surahs 31–114)
  const ayahsBatch1 = [];
  const ayahsBatch2 = [];
  for (let s = 1; s <= 114; s++) {
    const total = SURAH_META_MAP[s]?.total || 0;
    const sParam = getSurahSlugParam(s);
    const target = s <= 30 ? ayahsBatch1 : ayahsBatch2;
    for (let a = 1; a <= total; a++) {
      target.push({
        url: `${BASE_URL}/surah/${sParam}/${a}`,
        priority: s === 2 && a === 255 ? "0.95" : "0.7",
        changefreq: "monthly",
      });
    }
  }

  const writeUrlsetSitemap = (filePath, entries) => {
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ];
    for (const entry of entries) {
      lines.push("  <url>");
      lines.push(`    <loc>${entry.url}</loc>`);
      lines.push(`    <lastmod>${entry.lastmod || today}</lastmod>`);
      lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      lines.push(`    <priority>${entry.priority}</priority>`);
      lines.push("  </url>");
    }
    lines.push("</urlset>");
    fs.writeFileSync(path.resolve(filePath), lines.join("\n") + "\n", "utf-8");
  };

  // Write modular child sitemaps
  const mainUrls = [
    ...corePages,
    ...surahPages,
    ...topicHubPages,
    ...allArticles,
    ...authorPages,
    ...dictionaryPages,
  ];
  writeUrlsetSitemap("public/sitemap-main.xml", mainUrls);
  writeUrlsetSitemap("public/sitemap-ayahs-1.xml", ayahsBatch1);
  writeUrlsetSitemap("public/sitemap-ayahs-2.xml", ayahsBatch2);

  // Secondary Tools / Speed Test Sitemap (sitemap2.xml)
  const toolPages = [
    { url: `${BASE_URL}/speedtest`, priority: "0.9", changefreq: "daily" },
    { url: "https://testmynet.quraan.bd/", priority: "0.85", changefreq: "daily" },
    { url: "https://pagespeed.quraan.bd/", priority: "0.85", changefreq: "daily" },
    { url: "https://sitecheck.quraan.bd/", priority: "0.85", changefreq: "daily" },
  ];
  writeUrlsetSitemap("public/sitemap2.xml", toolPages);

  // Master Sitemap Index at /sitemap.xml (core sitemaps, secondary tools sitemap, and subdomain sitemaps)
  const childSitemaps = [
    `${BASE_URL}/sitemap-main.xml`,
    `${BASE_URL}/sitemap-ayahs-1.xml`,
    `${BASE_URL}/sitemap-ayahs-2.xml`,
    `${BASE_URL}/sitemap2.xml`,
    "https://sitecheck.quraan.bd/sitemap.xml",
    "https://pagespeed.quraan.bd/sitemap.xml",
    "https://testmynet.quraan.bd/sitemap.xml",
  ];
  const indexLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...childSitemaps.flatMap((loc) => [
      "  <sitemap>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      "  </sitemap>",
    ]),
    "</sitemapindex>",
  ];
  fs.writeFileSync(path.resolve("public/sitemap.xml"), indexLines.join("\n") + "\n", "utf-8");

  console.log("✅ Generated Scalable Sitemap Index & Child Sitemaps:");
  console.log(`   - sitemap.xml (Index)  : ${childSitemaps.length} child sitemaps`);
  console.log(
    `   - sitemap-main.xml     : ${mainUrls.length} URLs (Core=${corePages.length}, Surahs=${surahPages.length}, Topics=${topicHubPages.length}, Articles=${allArticles.length}, Authors=${authorPages.length}, Dictionary=${dictionaryPages.length})`
  );
  console.log(`   - sitemap-ayahs-1.xml  : ${ayahsBatch1.length} Ayah URLs (Surahs 1–30)`);
  console.log(`   - sitemap-ayahs-2.xml  : ${ayahsBatch2.length} Ayah URLs (Surahs 31–114)`);
  console.log(`   - sitemap2.xml         : ${toolPages.length} Tool URLs`);

  // 7. Generate /llms.txt for AI Search Assistants
  let topicsList = [];
  try {
    const topicMod = await import("../src/lib/articleTopics.ts");
    topicsList = topicMod.ARTICLE_TOPICS || [];
  } catch {}

  const llmsLines = [
    "# কুরআন অন্বেষা — Quran Explorer (www.quraan.bd)",
    "",
    "> Independent Bengali and English Qur'anic research platform featuring word-by-word Arabic root analysis, a 1,642-root Qur'anic lexicon dictionary, conventional, modern, and scientific translations across all 114 Surahs (6,236 ayahs), thematic topic hubs, and peer-reviewed research essays.",
    "",
    "## Core Platform Sections",
    `- [Homepage & Full 114 Surah Index](${BASE_URL}/): Browse all 114 Surahs with quick jump search (⌘K / Ctrl+K) by Arabic, Bengali, transliteration, or verse number.`,
    `- [Qur'anic Root Dictionary (১,৬৪২+ শব্দমূল)](${BASE_URL}/dictionary): Individual crawlable pages for 1,642 Arabic root words with grammar forms, derived words, scientific notes, and direct verse links.`,
    `- [Thematic & Scientific Topic Hubs (২৩টি বিষয়ভিত্তিক অধ্যায়)](${BASE_URL}/topics): Dedicated hubs covering Cosmology (Expanding Universe, Big Bang), Embryology, Geology, Marine Barriers, Iron Origin, Family, and Ethics.`,
    `- [Master Qur'anic Lexicon (শব্দকোষ)](${BASE_URL}/lexicon): Interactive morphological dictionary and root concordance.`,
    `- [Most Common Quranic Words](${BASE_URL}/lexicon/most-common-words): Frequency-ordered glossary of nouns, verbs, and particles with verse citations.`,
    `- [Research Articles Archive](${BASE_URL}/articles): In-depth linguistic, scientific, and thematic essays in Bengali and English.`,
    `- [Article Research Topics](${BASE_URL}/articles/topics): Curated topical essay index across 9 core research clusters.`,
    `- [Authors & Researchers](${BASE_URL}/authors): Profiles and bibliographies of contributing Qur'anic researchers.`,
    `- [Platform Methodology & Architecture](${BASE_URL}/readme): Intra-Qur'anic (Surah 4:82) methodology, multi-layer display architecture.`,
    `- [Verse Photocard Generator](${BASE_URL}/photocard): Create shareable bilingual Qur'anic ayah cards with word-by-word meaning.`,
    `- [Offline Android App](${BASE_URL}/download): Download offline APK & PWA support.`,
    `- [Contact & Editorial Corrections](${BASE_URL}/contact): Reader questions, translation feedback, and scholarly inquiry form.`,
    "",
    "## Canonical URL Patterns",
    `- Full Surah Hubs: \`${BASE_URL}/surah/{number}-{slug}\` (e.g. \`${BASE_URL}/surah/1-al-fatihah\`, \`${BASE_URL}/surah/36-ya-sin\`)`,
    `- Individual Ayah Pages (all 6,236 verses): \`${BASE_URL}/surah/{number}-{slug}/{ayah}\` (e.g. \`${BASE_URL}/surah/2-al-baqarah/255\`, \`${BASE_URL}/surah/51-adh-dhariyat/47\`)`,
    `- Dictionary Root Pages (all 1,642 roots): \`${BASE_URL}/dictionary/{term-slug}\` (e.g. \`${BASE_URL}/dictionary/wasiun-wse\`)`,
    `- Thematic Topic Hubs: \`${BASE_URL}/topics/{topic-slug}\` (e.g. \`${BASE_URL}/topics/universe-expansion\`)`,
    `- Sitemap Index: ${BASE_URL}/sitemap.xml`,
    `- Full Machine Index: ${BASE_URL}/llms-full.txt`,
    "",
  ];

  if (topicsList.length > 0) {
    llmsLines.push("## Article Research Topics");
    for (const topic of topicsList) {
      llmsLines.push(
        `- [${topic.name_bn} — ${topic.name_en}](${BASE_URL}/articles/topics?t=${encodeURIComponent(topic.slug)}): ${topic.description_en || topic.description_bn}`
      );
    }
    llmsLines.push("");
  }

  if (authorsList.length > 0) {
    llmsLines.push("## Authors & Researchers");
    for (const au of authorsList) {
      const bio = (au.bio_en || au.bio_bn || "").replace(/\s+/g, " ").trim();
      llmsLines.push(
        `- [${au.name_bn} (${au.name_en})](${BASE_URL}/authors/${au.id}): ${bio}`
      );
    }
    llmsLines.push("");
  }

  llmsLines.push(`## Recent & Featured Research Articles (${allArticles.length} total published)`);
  for (const art of allArticles.slice(0, 45)) {
    const title = [art.title_bn, art.title_en].filter(Boolean).join(" / ") || art.slug;
    const desc = (art.excerpt_en || art.excerpt_bn || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 220);
    llmsLines.push(`- [${title}](${art.url})${desc ? `: ${desc}` : ""}`);
  }
  llmsLines.push("");

  const llmsPath = path.resolve("public/llms.txt");
  fs.writeFileSync(llmsPath, llmsLines.join("\n"), "utf-8");
  console.log(`✅ Generated ${llmsPath} (Last updated: ${today})`);

  // Emit identical canonical ARD manifests at both standard well-known paths
  try {
    const seoSchemaMod = await import("../src/lib/seoSchema.ts");
    const ardJson = seoSchemaMod.getArdManifestJson();
    const wellKnownDir = path.resolve("public/.well-known");
    fs.mkdirSync(wellKnownDir, { recursive: true });
    fs.writeFileSync(path.join(wellKnownDir, "ai-catalog.json"), ardJson, "utf-8");
    fs.writeFileSync(path.join(wellKnownDir, "ard.json"), ardJson, "utf-8");
    console.log("✅ Generated public/.well-known/ai-catalog.json & ard.json");
  } catch (ardErr) {
    console.warn("⚠️ Could not generate static ARD manifests:", ardErr?.message || ardErr);
  }
}

main().catch((e) => {
  console.error("❌ Sitemap generation failed:", e);
  process.exit(1);
});

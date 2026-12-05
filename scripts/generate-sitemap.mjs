import fs from "node:fs";
import path from "node:path";

const BASE_URL = "https://www.quraan.bd";
const SUPABASE_KEY = "sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp";
const SUPABASE_REST_URL =
  "https://djoshusyzfsndnmwpoxd.supabase.co/rest/v1/articles?select=slug,title_bn,title_en,excerpt_bn,excerpt_en,published_at,updated_at,created_at&published=eq.true&deleted_at=is.null&order=published_at.desc";

async function main() {
  console.log("🗺️ Generating production sitemap and llms.txt for quraan.bd...");

  // 1. Static Core Pages
  const corePages = [
    { url: `${BASE_URL}/`, priority: "1.0", changefreq: "daily" },
    { url: `${BASE_URL}/speedtest`, priority: "0.95", changefreq: "daily" },
    { url: `${BASE_URL}/photocard`, priority: "0.9", changefreq: "weekly" },
    { url: `${BASE_URL}/articles`, priority: "0.9", changefreq: "daily" },
    { url: `${BASE_URL}/articles/topics`, priority: "0.85", changefreq: "weekly" },
    { url: `${BASE_URL}/lexicon`, priority: "0.9", changefreq: "weekly" },
    { url: `${BASE_URL}/lexicon/most-common-words`, priority: "0.85", changefreq: "weekly" },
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

  // 3. Articles (Static + Cloudflare D1 + Supabase Database)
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
      priority: "0.8",
      changefreq: "weekly",
      lastmod: lastmod || prev?.lastmod || "",
      title_bn: a.title_bn || prev?.title_bn || "",
      title_en: a.title_en || prev?.title_en || "",
      excerpt_bn: a.excerpt_bn || prev?.excerpt_bn || "",
      excerpt_en: a.excerpt_en || prev?.excerpt_en || "",
    });
  };

  // Fetch from Cloudflare D1 database FIRST (Production Source of Truth for SSR)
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

  // Enrich existing D1 articles with static title_en/excerpt_en for llms.txt,
  // or fall back to staticArticlesMeta.ts + Supabase ONLY if D1 was unreachable
  // (prevents unpublished/deleted D1 slugs that return SSR `noindex` from entering sitemap.xml)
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
      console.warn("⚠️ Supabase sitemap fetch notice (continuing with static articles):", err.message);
    }
  }

  // Canonical Authors (Static + active D1, skipping legacy redirected IDs)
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
  const allUrls = [...corePages, ...authorPages, ...surahPages, ...allArticles];

  // 4. Build clean XML output without non-ASCII comments or multi-line urlset attributes
  const today = new Date().toISOString().slice(0, 10);
  const appendUrlEntries = (lines, entries) => {
    for (const entry of entries) {
      lines.push("  <url>");
      lines.push(`    <loc>${entry.url}</loc>`);
      lines.push(`    <lastmod>${entry.lastmod || today}</lastmod>`);
      lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      lines.push(`    <priority>${entry.priority}</priority>`);
      lines.push("  </url>");
    }
  };

  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];
  appendUrlEntries(xmlLines, allUrls);
  xmlLines.push("</urlset>");
  const xmlContent = xmlLines.join("\n") + "\n";

  const sitemapPath = path.resolve("public/sitemap.xml");
  fs.writeFileSync(sitemapPath, xmlContent, "utf-8");

  console.log(`✅ Generated ${sitemapPath}`);
  console.log(`   - Core Pages : ${corePages.length}`);
  console.log(`   - Authors    : ${authorPages.length}`);
  console.log(`   - Surahs     : ${surahPages.length}`);
  console.log(`   - Articles   : ${allArticles.length}`);
  console.log(`   - Total URLs : ${allUrls.length} (100% Canonical)`);

  // 5. Generate Secondary Tools / Speed Test Sitemap (sitemap2.xml — strictly canonical URLs)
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
      url: "https://sitecheck.quraan.bd/",
      priority: "0.85",
      changefreq: "daily",
    },
  ];

  const xml2Lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];
  appendUrlEntries(xml2Lines, toolPages);
  xml2Lines.push("</urlset>");
  const xml2Content = xml2Lines.join("\n") + "\n";
  const sitemap2Path = path.resolve("public/sitemap2.xml");
  fs.writeFileSync(sitemap2Path, xml2Content, "utf-8");

  console.log(`✅ Generated ${sitemap2Path} (${toolPages.length} Tool URLs)`);

  // 6. Generate /llms.txt for AI Search Assistants (ChatGPT, Gemini, Perplexity, Claude)
  let topicsList = [];
  try {
    const topicMod = await import("../src/lib/articleTopics.ts");
    topicsList = topicMod.ARTICLE_TOPICS || [];
  } catch {}

  const llmsLines = [
    "# কুরআন অন্বেষা — Quran Explorer (www.quraan.bd)",
    "",
    "> Independent Bengali and English Qur'anic research platform featuring word-by-word Arabic root analysis, a 1,600+ root Qur'anic lexicon, conventional, modern, and scientific translations across all 114 Surahs (6,236 ayahs), and peer-reviewed thematic essays.",
    "",
    "## Core Sections",
    `- [Home & Full Quran Index](${BASE_URL}/): Interactive 114-Surah explorer with global Bengali, Arabic root, and English search.`,
    `- [Quranic Root Lexicon](${BASE_URL}/lexicon): Morphological dictionary covering 1,600+ Qur'anic Arabic roots, pronunciations, and scientific semantic notes.`,
    `- [Most Common Quranic Words](${BASE_URL}/lexicon/most-common-words): Frequency-ordered glossary of nouns, verbs, and particles with verse citations.`,
    `- [Research Articles Archive](${BASE_URL}/articles): In-depth linguistic, scientific, and thematic essays in Bengali and English.`,
    `- [Thematic Research Topics](${BASE_URL}/articles/topics): Curated topical index (Tawheed, Linguistics, Cosmology & Science, Salah, History, Ethics).`,
    `- [Authors & Researchers](${BASE_URL}/authors): Profiles and bibliographies of contributing Qur'anic researchers.`,
    `- [Platform Methodology & Architecture](${BASE_URL}/readme): Intra-Qur'anic (Surah 4:82) methodology, 10 display layers, and Cloudflare Edge architecture.`,
    `- [Verse Photocard Generator](${BASE_URL}/photocard): Create shareable bilingual Qur'anic ayah cards with word-by-word meaning.`,
    `- [Offline Android App](${BASE_URL}/download): Download offline APK & PWA support.`,
    `- [Internet & Web Performance Diagnostics](${BASE_URL}/speedtest): Cloudflare Edge speed test & Core Web Vitals tools.`,
    `- [Contact & Editorial Corrections](${BASE_URL}/contact): Reader questions, translation feedback, and scholarly inquiry form.`,
    "",
    "## Translation Layers & URL Patterns",
    `- Full Surah pages: \`${BASE_URL}/surah/{1..114}\` (each page includes Uthmani Arabic, Bengali transliteration, Word-by-Word roots, Conventional Bengali/English, Modern Explorative 'Quran Explorer' Bengali/English, and Scientific Translation Bengali/English).`,
    `- Specific Verse deep links: \`${BASE_URL}/surah/{surah}?ayah={ayah}\` (for direct citation, e.g. \`${BASE_URL}/surah/2?ayah=255\`).`,
    `- Full Machine Index of all 114 Surahs & Articles: ${BASE_URL}/llms-full.txt`,
    `- Canonical Sitemaps: ${BASE_URL}/sitemap.xml and ${BASE_URL}/sitemap2.xml`,
    "",
  ];

  if (topicsList.length > 0) {
    llmsLines.push("## Thematic Research Topics");
    for (const topic of topicsList) {
      llmsLines.push(
        `- [${topic.name_bn} — ${topic.name_en}](${BASE_URL}/articles/topics?t=${encodeURIComponent(topic.slug)}): ${topic.description_en || topic.description_bn}`,
      );
    }
    llmsLines.push("");
  }

  if (authorsList.length > 0) {
    llmsLines.push("## Authors & Researchers");
    for (const au of authorsList) {
      const bio = (au.bio_en || au.bio_bn || "").replace(/\s+/g, " ").trim();
      llmsLines.push(
        `- [${au.name_bn} (${au.name_en})](${BASE_URL}/authors/${au.id}): ${bio}`,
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
}

main().catch((e) => {
  console.error("❌ Sitemap generation failed:", e);
  process.exit(1);
});

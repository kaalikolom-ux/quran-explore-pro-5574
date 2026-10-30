// scripts/batch-clean-all-posts.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { STATIC_ARTICLES } from "../src/lib/staticArticlesData.ts";
import { stripDuplicateTitleAndHeroCards } from "../src/lib/contentFormatter.ts";

console.log("🚀 Starting batch clean of duplicate titles across all website posts...");

// 1. Clean STATIC_ARTICLES
let staticCleanedCount = 0;
const updatedStaticArticles = STATIC_ARTICLES.map((article) => {
  let changed = false;
  let newContentBn = article.content_bn;
  let newContentEn = article.content_en;

  if (newContentBn) {
    const cleanedBn = stripDuplicateTitleAndHeroCards(newContentBn, article.title_bn);
    if (cleanedBn !== newContentBn) {
      newContentBn = cleanedBn;
      changed = true;
    }
  }

  if (newContentEn) {
    const cleanedEn = stripDuplicateTitleAndHeroCards(newContentEn, article.title_en || article.title_bn);
    if (cleanedEn !== newContentEn) {
      newContentEn = cleanedEn;
      changed = true;
    }
  }

  if (changed) {
    staticCleanedCount++;
  }

  return {
    ...article,
    content_bn: newContentBn,
    content_en: newContentEn
  };
});

console.log(`✅ Cleaned ${staticCleanedCount} / ${STATIC_ARTICLES.length} static articles.`);

// Write back to src/lib/staticArticlesData.ts
const dataPath = path.resolve("src/lib/staticArticlesData.ts");
const fileHeader = `// src/lib/staticArticlesData.ts\n// Auto-generated full static articles payload (Duplicates cleaned)\n\nexport const STATIC_ARTICLES = `;
fs.writeFileSync(dataPath, fileHeader + JSON.stringify(updatedStaticArticles, null, 2) + ";\n", "utf-8");
console.log("✅ Successfully updated src/lib/staticArticlesData.ts");

// 2. Fetch all articles from Cloudflare D1 Remote Database and update them
console.log("\n📥 Fetching all articles from remote D1 database...");
const queryResultJson = execSync(
  `bun x wrangler d1 execute quran-explore-db --remote --json --command="SELECT id, slug, title_bn, title_en, content_bn, content_en FROM articles;"`,
  { encoding: "utf-8", maxBuffer: 100 * 1024 * 1024 }
);

let d1Rows = [];
try {
  const parsed = JSON.parse(queryResultJson);
  d1Rows = parsed[0]?.results || [];
} catch (e) {
  console.error("Failed to parse D1 JSON response:", e);
}

console.log(`Fetched ${d1Rows.length} articles from D1.`);

const escapeSql = (str) => {
  if (str === null || str === undefined) return "NULL";
  return "'" + String(str).replace(/'/g, "''") + "'";
};

let d1Updates = [];
for (const row of d1Rows) {
  let changed = false;
  let newBn = row.content_bn;
  let newEn = row.content_en;

  if (newBn) {
    const cleanedBn = stripDuplicateTitleAndHeroCards(newBn, row.title_bn);
    if (cleanedBn !== newBn) {
      newBn = cleanedBn;
      changed = true;
    }
  }

  if (newEn) {
    const cleanedEn = stripDuplicateTitleAndHeroCards(newEn, row.title_en || row.title_bn);
    if (cleanedEn !== newEn) {
      newEn = cleanedEn;
      changed = true;
    }
  }

  if (changed) {
    d1Updates.push({
      id: row.id,
      slug: row.slug,
      content_bn: newBn,
      content_en: newEn
    });
  }
}

console.log(`Found ${d1Updates.length} D1 articles needing update.`);

if (d1Updates.length > 0) {
  // Batch updates into chunks of 20 to avoid exceeding SQL statement size limits
  const CHUNK_SIZE = 25;
  const sqlChunks = [];

  for (let i = 0; i < d1Updates.length; i += CHUNK_SIZE) {
    const chunk = d1Updates.slice(i, i + CHUNK_SIZE);
    const sqlStatements = chunk.map((u) => {
      return `UPDATE articles SET content_bn = ${escapeSql(u.content_bn)}, content_en = ${escapeSql(u.content_en)} WHERE id = ${escapeSql(u.id)};`;
    }).join("\n");
    sqlChunks.push(sqlStatements);
  }

  console.log(`Split into ${sqlChunks.length} SQL batch files for execution.`);

  for (let c = 0; c < sqlChunks.length; c++) {
    const chunkFile = path.resolve(`scripts/d1_clean_batch_${c}.sql`);
    fs.writeFileSync(chunkFile, sqlChunks[c], "utf-8");
    console.log(`⚡ Executing batch ${c + 1} of ${sqlChunks.length} on remote D1...`);
    execSync(`bun x wrangler d1 execute quran-explore-db --remote --file="${chunkFile}"`, {
      stdio: "inherit"
    });
    fs.unlinkSync(chunkFile);
    console.log(`✅ Batch ${c + 1} completed.`);
  }

  console.log(`🎉 All ${d1Updates.length} D1 articles successfully updated in remote database!`);
} else {
  console.log("All D1 articles are already clean!");
}

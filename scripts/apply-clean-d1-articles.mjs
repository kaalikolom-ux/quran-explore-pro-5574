import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { cleanLeadingMetadataAndTitle } from "./universalCleanArticleContent.mjs";

console.log("📥 Loading all articles from remote D1 database...");
const jsonStr = execSync(
  `bun x wrangler d1 execute quran-explore-db --remote --json --command="SELECT id, slug, title_bn, title_en, content_bn, content_en FROM articles;"`,
  { encoding: "utf-8", maxBuffer: 100 * 1024 * 1024 }
);

const rows = JSON.parse(jsonStr)[0]?.results || [];
console.log(`Loaded ${rows.length} articles from D1.`);

function escapeSql(str) {
  if (str === null || str === undefined) return "NULL";
  return "'" + String(str).replace(/'/g, "''") + "'";
}

const updates = [];

rows.forEach((row) => {
  const origBn = row.content_bn || "";
  const cleanedBn = cleanLeadingMetadataAndTitle(origBn, row.title_bn, row.title_en);

  const origEn = row.content_en || "";
  let cleanedEn = origEn;
  if (origEn) {
    cleanedEn = cleanLeadingMetadataAndTitle(origEn, row.title_bn, row.title_en);
  }

  const bnChanged = cleanedBn !== origBn;
  const enChanged = cleanedEn !== origEn;

  if (bnChanged || enChanged) {
    const setClauses = [];

    if (bnChanged) {
      if (origBn.endsWith(cleanedBn)) {
        const removedLen = origBn.length - cleanedBn.length;
        setClauses.push(`content_bn = SUBSTR(content_bn, ${removedLen + 1})`);
      } else {
        setClauses.push(`content_bn = ${escapeSql(cleanedBn)}`);
      }
    }

    if (enChanged) {
      if (origEn.endsWith(cleanedEn)) {
        const removedLen = origEn.length - cleanedEn.length;
        setClauses.push(`content_en = SUBSTR(content_en, ${removedLen + 1})`);
      } else {
        setClauses.push(`content_en = ${escapeSql(cleanedEn)}`);
      }
    }

    setClauses.push(`updated_at = datetime('now')`);

    const sql = `UPDATE articles SET ${setClauses.join(", ")} WHERE id = ${escapeSql(row.id)};`;
    updates.push({
      id: row.id,
      slug: row.slug,
      sql
    });
  }
});

console.log(`\nFound ${updates.length} articles needing update in D1!`);

if (updates.length === 0) {
  console.log("✅ All articles in D1 are already completely clean!");
  process.exit(0);
}

// Batch into chunks of 25 statements per SQL file
const CHUNK_SIZE = 25;
const tempDir = path.resolve(process.cwd(), "scripts", ".d1_clean_chunks");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

const totalChunks = Math.ceil(updates.length / CHUNK_SIZE);
console.log(`Splitting ${updates.length} updates into ${totalChunks} SQL chunk files...`);

for (let i = 0; i < totalChunks; i++) {
  const chunk = updates.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
  const sqlStatements = chunk.map((item) => item.sql);

  const chunkFilePath = path.join(tempDir, `chunk_${i + 1}_of_${totalChunks}.sql`);
  fs.writeFileSync(chunkFilePath, sqlStatements.join("\n\n"), "utf8");
  console.log(`Wrote ${chunk.length} statements to ${chunkFilePath}`);
}

console.log("\n🚀 Executing SQL chunks on remote D1...");
for (let i = 0; i < totalChunks; i++) {
  const chunkFilePath = path.join(tempDir, `chunk_${i + 1}_of_${totalChunks}.sql`);
  console.log(`Executing chunk ${i + 1}/${totalChunks}...`);
  try {
    execSync(`bun x wrangler d1 execute quran-explore-db --remote --file="${chunkFilePath}"`, {
      stdio: "inherit"
    });
    console.log(`✅ Chunk ${i + 1}/${totalChunks} applied successfully!`);
  } catch (err) {
    console.error(`❌ Failed on chunk ${i + 1}:`, err);
    process.exit(1);
  }
}

// Clean up tempDir
fs.rmSync(tempDir, { recursive: true, force: true });
console.log("\n✨ All D1 articles have been cleaned and updated successfully!");

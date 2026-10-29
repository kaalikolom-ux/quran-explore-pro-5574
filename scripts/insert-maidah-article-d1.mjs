// scripts/insert-maidah-article-d1.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { STATIC_ARTICLES } from "../src/lib/staticArticlesData.ts";

const article = STATIC_ARTICLES.find(
  (a) => a.slug === "spiritual-philosophy-salat-zakat-surah-maidah-5-12-analysis"
);

if (!article) {
  console.error("Article not found in STATIC_ARTICLES!");
  process.exit(1);
}

const escapeSql = (str) => {
  if (str === null || str === undefined) return "NULL";
  return "'" + String(str).replace(/'/g, "''") + "'";
};

const AUTHOR_ID = "8294f018-d8df-470b-a7ed-312dff34be4e";
const CATEGORY_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015";
const CATEGORY_IDS = JSON.stringify([
  "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "e5a19d08-41fb-489d-905e-88c9f52a71b2"
]);
const TAGS_JSON = JSON.stringify(article.tags || []);

const sql = `INSERT OR REPLACE INTO articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
  cover_image_url,
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  category_ids,
  views_count,
  reading_time_minutes,
  featured,
  tags
) VALUES (
  ${escapeSql(article.id)},
  ${escapeSql(article.slug)},
  ${escapeSql(article.title_bn)},
  ${escapeSql(article.title_en)},
  ${escapeSql(article.excerpt_bn)},
  ${escapeSql(article.excerpt_en)},
  ${escapeSql(article.content_bn)},
  NULL,
  ${escapeSql(article.cover_image_url)},
  1,
  ${escapeSql(article.published_at)},
  ${escapeSql(article.published_at)},
  ${escapeSql(new Date().toISOString())},
  ${escapeSql(AUTHOR_ID)},
  ${escapeSql(CATEGORY_ID)},
  ${escapeSql(CATEGORY_IDS)},
  0,
  8,
  0,
  ${escapeSql(TAGS_JSON)}
);
`;

const sqlFilePath = path.resolve("scripts/insert-article-maidah-5-12.sql");
fs.writeFileSync(sqlFilePath, sql, "utf-8");
console.log("✅ Wrote D1 SQL script to:", sqlFilePath);

// scripts/clean_all_imported_articles.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://djoshusyzfsndnmwpoxd.supabase.co";
const SUPABASE_KEY = "sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

/**
 * Clean Blogger images, img tags, linked image wrappers
 */
export function stripArticleImages(html) {
  if (!html || typeof html !== "string") return "";

  let cleaned = html;

  // 1. Blogger separator container (<div class="separator">...<img ...>...</div>)
  cleaned = cleaned.replace(/<div[^>]*class=["'][^"']*separator[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, (match) => {
    return /<img\b/i.test(match) ? "" : match;
  });

  // 2. Linked image (<a ...><img ...></a>)
  cleaned = cleaned.replace(/<a[^>]*>[\s\S]*?<img[^>]*>[\s\S]*?<\/a>/gi, "");

  // 3. Any <img> tag
  cleaned = cleaned.replace(/<img\b[^>]*\/?>/gi, "");

  // 4. Markdown image: ![alt](url)
  cleaned = cleaned.replace(/!\[[^\]]*\]\([^)]+\)/gi, "");

  // 5. Image link wrapper without content or with just image URL
  cleaned = cleaned.replace(/<a\b[^>]*href=["'][^"']*(?:\.(?:jpe?g|png|webp|gif|svg)|googleusercontent\.com|blogspot\.com)[^"']*["'][^>]*>\s*(?:https?:\/\/[^\s<]+)?\s*<\/a>/gi, "");
  cleaned = cleaned.replace(/<a\b[^>]*>\s*<\/a>/gi, "");

  // 6. Empty paragraphs or breaks left by images
  cleaned = cleaned.replace(/<p>\s*(?:<br\s*\/?>)?\s*<\/p>/gi, "");

  return cleaned;
}

/**
 * Convert Blogger/Facebook/dirty HTML into clean, semantic Rich Text HTML
 */
export function cleanToRichText(rawHtml) {
  if (!rawHtml || typeof rawHtml !== "string") return "";

  let html = rawHtml;

  // 1. Remove doctype, html, head, meta
  html = html.replace(/<!DOCTYPE[^>]*>/gi, "");
  html = html.replace(/<\/?(?:html|head|body|meta|title)[^>]*>/gi, "");

  // 2. Remove style and script blocks entirely
  html = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

  // 3. Remove HTML comments
  html = html.replace(/<!--[\s\S]*?-->/g, "");

  // 4. Remove all images & image wrappers
  html = stripArticleImages(html);

  // 5. Remove toxic styles & classes, normalize tags
  html = html.replace(/<([a-zA-Z0-9]+)([^>]*)>/gi, (match, tagName, attrs) => {
    const tag = tagName.toLowerCase();

    if (tag === "font" || tag === "center") return "";

    let keepAttrs = "";

    // Preserve Arabic RTL direction
    if (/dir=["']?rtl["']?/i.test(attrs) || /arabic|quran/i.test(attrs)) {
      keepAttrs += ' dir="rtl"';
    }

    // Preserve non-image links
    if (tag === "a") {
      const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
      if (hrefMatch) {
        const href = hrefMatch[1];
        if (
          !/\.(?:jpe?g|png|webp|gif|svg|bmp)(?:\?[^"']*)?$/i.test(href) &&
          !href.includes("blogger.googleusercontent.com") &&
          !href.includes("bp.blogspot.com")
        ) {
          keepAttrs += ` href="${href}" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline font-medium"`;
        }
      }
    }

    // Preserve table layout attributes
    if (tag === "th" || tag === "td") {
      const colspan = attrs.match(/colspan=["']([0-9]+)["']/i);
      const rowspan = attrs.match(/rowspan=["']([0-9]+)["']/i);
      if (colspan) keepAttrs += ` colspan="${colspan[1]}"`;
      if (rowspan) keepAttrs += ` rowspan="${rowspan[1]}"`;
    }

    // Preserve clean blockquote styling
    if (tag === "blockquote") {
      keepAttrs += ' class="border-l-4 border-primary/60 pl-4 py-1 italic my-4 text-foreground/90 font-serif"';
    }

    return `<${tag}${keepAttrs}>`;
  });

  html = html.replace(/<\/(?:font|center)>/gi, "");

  // 6. Unwrap plain spans
  for (let i = 0; i < 3; i++) {
    html = html.replace(/<span\s*>([\s\S]*?)<\/span>/gi, "$1");
    html = html.replace(/<span>([\s\S]*?)<\/span>/gi, "$1");
  }

  // 7. Convert divs to paragraphs or unwrap if containing block elements
  html = html.replace(/<div>([\s\S]*?)<\/div>/gi, (match, inner) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    if (/^<(?:p|h[1-6]|ul|ol|blockquote|table|hr)\b/i.test(trimmed)) {
      return inner;
    }
    return `<p>${inner}</p>`;
  });

  // 8. Clean empty paragraphs and links
  html = html.replace(/<p\b[^>]*>\s*(?:&nbsp;|<br\s*\/?>)*\s*<\/p>/gi, "");
  html = html.replace(/<a\b[^>]*>\s*<\/a>/gi, "");

  // 9. Collapse multiple line breaks into paragraphs
  html = html.replace(/(?:<br\s*\/?>\s*){2,}/gi, "</p><p>");

  // 10. Trim leading and trailing breaks/paragraphs
  html = html.replace(/^(?:\s*<br\s*\/?>|\s*<p>\s*<\/p>)+/gi, "");
  html = html.replace(/(?:\s*<br\s*\/?>|\s*<p>\s*<\/p>)+$/gi, "");

  return html.trim();
}

/**
 * Generate a clean text excerpt free of HTML and CSS
 */
export function generateCleanExcerpt(contentHtml, maxLen = 220) {
  if (!contentHtml) return "";
  const text = contentHtml
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trim() + "...";
}

function escapeSql(str) {
  if (str === null || str === undefined) return "NULL";
  return `'${String(str).replace(/'/g, "''")}'`;
}

async function main() {
  console.log("Fetching all articles from Supabase...");
  const { data: articles, error } = await supabase
    .from("articles")
    .select("id, slug, title_bn, title_en, content_bn, content_en, excerpt_bn, excerpt_en, cover_image_url");

  if (error) {
    console.error("Error fetching articles:", error);
    return;
  }

  console.log(`Loaded ${articles.length} articles.`);

  const modifiedArticles = [];

  for (const a of articles) {
    const full = (a.content_bn || "") + " " + (a.content_en || "");
    const exBn = a.excerpt_bn || "";
    const exEn = a.excerpt_en || "";

    const hasImg = /<img\b|!\[[^\]]*\]\([^)]+\)/i.test(full) || !!a.cover_image_url;
    const hasBlogger = /blogger\.googleusercontent\.com|blogspot\.com|class=["']separator["']/i.test(full);
    const hasStyle = /<style\b/i.test(full);
    const hasFb = /xdj266r|html-h[1-6]|background-color:\s*white/i.test(full);
    const hasCorruptExcerpt = /max-width|\.article-|\.sura-|\.ayah-|\/\*|\.rahman/i.test(exBn + " " + exEn);

    if (hasImg || hasBlogger || hasStyle || hasFb || hasCorruptExcerpt) {
      const cleanContentBn = cleanToRichText(a.content_bn);
      const cleanContentEn = cleanToRichText(a.content_en);

      let newExcerptBn = a.excerpt_bn;
      if (hasCorruptExcerpt || !newExcerptBn || newExcerptBn.length < 20) {
        newExcerptBn = generateCleanExcerpt(cleanContentBn);
      }

      let newExcerptEn = a.excerpt_en;
      if (hasCorruptExcerpt || !newExcerptEn || newExcerptEn.length < 20) {
        newExcerptEn = cleanContentEn ? generateCleanExcerpt(cleanContentEn) : newExcerptBn;
      }

      modifiedArticles.push({
        id: a.id,
        slug: a.slug,
        title_bn: a.title_bn,
        content_bn: cleanContentBn,
        content_en: cleanContentEn || null,
        excerpt_bn: newExcerptBn,
        excerpt_en: newExcerptEn || null,
        cover_image_url: null
      });
    }
  }

  console.log(`Cleaned ${modifiedArticles.length} articles to pure Rich Text format.`);

  // 1. Generate SQL migration for Supabase
  const sqlLines = [
    "-- Migration: Convert Blogger/Imported articles to standard Rich Text format",
    "-- Generated on " + new Date().toISOString(),
    ""
  ];

  for (const a of modifiedArticles) {
    sqlLines.push(`
UPDATE public.articles
SET 
  content_bn = ${escapeSql(a.content_bn)},
  content_en = ${escapeSql(a.content_en)},
  excerpt_bn = ${escapeSql(a.excerpt_bn)},
  excerpt_en = ${escapeSql(a.excerpt_en)},
  cover_image_url = NULL,
  updated_at = NOW()
WHERE id = ${escapeSql(a.id)} OR slug = ${escapeSql(a.slug)};
`.trim());
  }

  const migrationPath = path.resolve("supabase/migrations/20261017160000_clean_blogger_imported_articles.sql");
  fs.writeFileSync(migrationPath, sqlLines.join("\n\n"), "utf8");
  console.log(`✅ Supabase SQL migration saved: ${migrationPath}`);

  // 2. Generate D1 SQL update for Cloudflare D1
  const d1SqlLines = [
    "-- Cloudflare D1 Update: Clean excerpts, remove cover images, and update content",
    ""
  ];

  for (const a of modifiedArticles) {
    d1SqlLines.push(`
UPDATE articles
SET 
  excerpt_bn = ${escapeSql(a.excerpt_bn)},
  excerpt_en = ${escapeSql(a.excerpt_en)},
  cover_image_url = NULL,
  updated_at = datetime('now')
WHERE id = ${escapeSql(a.id)} OR slug = ${escapeSql(a.slug)};
`.trim());
  }

  const d1SqlPath = path.resolve("temp_d1_clean_articles.sql");
  fs.writeFileSync(d1SqlPath, d1SqlLines.join("\n\n"), "utf8");
  console.log(`✅ D1 SQL script saved: ${d1SqlPath}`);

  // 3. Update staticArticlesMeta.ts
  console.log("Updating staticArticlesMeta.ts with clean excerpts and null cover images...");
  const metaFilePath = path.resolve("src/lib/staticArticlesMeta.ts");
  let metaFileContent = fs.readFileSync(metaFilePath, "utf8");

  let metaUpdatedCount = 0;
  for (const a of modifiedArticles) {
    // Replace excerpt_bn and cover_image_url for this article
    const idRegex = new RegExp(`({\\s*"id":\\s*"${a.id}"[\\s\\S]*?"slug":\\s*"[^"]*"[\\s\\S]*?)(})`, "g");
    metaFileContent = metaFileContent.replace(idRegex, (fullMatch) => {
      let updated = fullMatch;
      if (a.excerpt_bn) {
        updated = updated.replace(/"excerpt_bn":\s*"[^"]*"/, `"excerpt_bn": ${JSON.stringify(a.excerpt_bn)}`);
      }
      if (a.excerpt_en) {
        updated = updated.replace(/"excerpt_en":\s*"[^"]*"/, `"excerpt_en": ${JSON.stringify(a.excerpt_en)}`);
      }
      updated = updated.replace(/"cover_image_url":\s*(?:"[^"]*"|null)/, `"cover_image_url": null`);
      metaUpdatedCount++;
      return updated;
    });
  }

  fs.writeFileSync(metaFilePath, metaFileContent, "utf8");
  console.log(`✅ Updated ${metaUpdatedCount} articles in staticArticlesMeta.ts.`);

  // 4. Update allArticlesNav.ts if present
  const navFilePath = path.resolve("src/lib/allArticlesNav.ts");
  if (fs.existsSync(navFilePath)) {
    let navContent = fs.readFileSync(navFilePath, "utf8");
    for (const a of modifiedArticles) {
      if (a.excerpt_bn) {
        const r = new RegExp(`("id":\\s*"${a.id}"[\\s\\S]*?"excerpt_bn":\\s*)"[^"]*"`);
        navContent = navContent.replace(r, `$1${JSON.stringify(a.excerpt_bn)}`);
      }
    }
    fs.writeFileSync(navFilePath, navContent, "utf8");
    console.log("✅ Updated allArticlesNav.ts.");
  }
}

main().catch(console.error);

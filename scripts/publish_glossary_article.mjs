import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// Parse .env manually
function loadEnv() {
  const envPath = path.resolve('.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    lines.forEach(line => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || '';
        if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
        if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
        process.env[key] = value.trim();
      }
    });
  }
}

loadEnv();

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const htmlContentPath = path.resolve('scripts/generated_glossary_content.html');
if (!fs.existsSync(htmlContentPath)) {
  console.error('❌ generated_glossary_content.html not found! Run generate_glossary_article.cjs first.');
  process.exit(1);
}

const htmlContent = fs.readFileSync(htmlContentPath, 'utf8');

const articleId = "c7b5a1f2-4e89-4b21-9a3d-8e5f2a1b9c34";
const articleSlug = "quranic-scientific-glossary-master-lexicon";

const fullArticle = {
  id: articleId,
  slug: articleSlug,
  title_bn: "পবিত্র কুরআনের বৈজ্ঞানিক পরিভাষা অভিধান — ৩-কলাম বিশিষ্ট পূর্ণাঙ্গ বিজ্ঞানভিত্তিক গ্লোসারি (Scrolling System)",
  title_en: "The Quranic Scientific Lexicon — Comprehensive 3-Column Master Glossary",
  excerpt_bn: "সূরা আন-নিসা (৪:৮২)-এর মূলনীতি অনুসারে কুরআনে কোনো লজিক্যাল বৈপরীত্য নেই। মালাক/মালাইকা, জ্বীন, ইবলিস, শয়তান, সালাত, রুকু, সিজদা, আদম, হাত, পা, চেহারা সহ কুরআনের বৈজ্ঞানিক পরিভাষাসমূহের ৩-কলাম বিশিষ্ট পূর্ণাঙ্গ সংকলন (আরবী শব্দ, প্রচলিত অর্থ ও আধুনিক বিজ্ঞানভিত্তিক অর্থ) এবং স্ক্রোলিং ও ইনস্ট্যান্ট সার্চ ব্যবস্থা।",
  excerpt_en: "A comprehensive 3-column scientific lexicon and scrolling glossary of Quranic terminology (including Mala'ikah, Jinn, Iblis, Shaytan, Salat, Ruku, Sujud, Adam) aligned with Surah 4:82 root-level coherence, featuring instant search and category filtering.",
  content_bn: htmlContent,
  content_en: null,
  cover_image_url: null,
  published: true,
  published_at: "2026-09-08T00:00:00.000Z",
  created_at: "2026-09-08T00:00:00.000Z",
  updated_at: "2026-09-08T00:00:00.000Z",
  author_id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  category_id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  tags: [
    "কুরআনিক",
    "গ্লোসারি",
    "বিজ্ঞানভিত্তিক অর্থ",
    "৪:৮২",
    "মালাইকা",
    "জ্বীন",
    "ইবলিস",
    "শয়তান",
    "সালাত",
    "সিজদা",
    "আদম",
    "আলম এম."
  ],
  author: {
    id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    name_bn: "আলম এম.",
    name_en: "Alam M",
    bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  category: {
    id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    name_bn: "কুরআনিক",
    name_en: "Quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
    sort_order: 2,
    is_restricted: false
  }
};

const metaArticle = {
  id: articleId,
  slug: articleSlug,
  title_bn: fullArticle.title_bn,
  title_en: fullArticle.title_en,
  excerpt_bn: fullArticle.excerpt_bn,
  excerpt_en: fullArticle.excerpt_en,
  cover_image_url: fullArticle.cover_image_url,
  published: fullArticle.published,
  published_at: fullArticle.published_at,
  created_at: fullArticle.created_at,
  updated_at: fullArticle.updated_at,
  author_id: fullArticle.author_id,
  category_id: fullArticle.category_id,
  tags: fullArticle.tags,
  author: fullArticle.author,
  category: fullArticle.category
};

// 1. Update src/lib/staticArticlesMeta.ts
console.log('Updating src/lib/staticArticlesMeta.ts...');
const metaFilePath = path.resolve('src/lib/staticArticlesMeta.ts');
let metaContent = fs.readFileSync(metaFilePath, 'utf8');

// We find the array declaration: export const STATIC_ARTICLES_META: StaticArticleMeta[] = [
const metaArrayMarker = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
const metaIdx = metaContent.indexOf(metaArrayMarker);
if (metaIdx === -1) {
  console.error('❌ Could not find STATIC_ARTICLES_META marker!');
  process.exit(1);
}

// Remove old occurrence if present
const metaRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
metaContent = metaContent.replace(metaRegex, '');

// Re-find marker after replacement
const newMetaIdx = metaContent.indexOf(metaArrayMarker);
const metaFormatted = JSON.stringify(metaArticle, null, 2);
const indentedMeta = metaFormatted.split('\n').map(l => '  ' + l).join('\n');

metaContent = metaContent.slice(0, newMetaIdx + metaArrayMarker.length) + '\n' + indentedMeta + ',\n' + metaContent.slice(newMetaIdx + metaArrayMarker.length).trimStart();
fs.writeFileSync(metaFilePath, metaContent, 'utf8');
console.log('✅ src/lib/staticArticlesMeta.ts updated successfully.');

// 2. Update src/lib/staticArticlesData.ts
console.log('Updating src/lib/staticArticlesData.ts...');
const dataFilePath = path.resolve('src/lib/staticArticlesData.ts');
let dataContent = fs.readFileSync(dataFilePath, 'utf8');

const dataArrayMarker = 'export const STATIC_ARTICLES: StaticArticle[] = [';
const dataIdx = dataContent.indexOf(dataArrayMarker);
if (dataIdx === -1) {
  console.error('❌ Could not find STATIC_ARTICLES marker!');
  process.exit(1);
}

// Remove old occurrence if present
const dataRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
dataContent = dataContent.replace(dataRegex, '');

// Re-find marker after replacement
const newDataIdx = dataContent.indexOf(dataArrayMarker);
const dataFormatted = JSON.stringify(fullArticle, null, 2);
const indentedData = dataFormatted.split('\n').map(l => '  ' + l).join('\n');

dataContent = dataContent.slice(0, newDataIdx + dataArrayMarker.length) + '\n' + indentedData + ',\n' + dataContent.slice(newDataIdx + dataArrayMarker.length).trimStart();
fs.writeFileSync(dataFilePath, dataContent, 'utf8');
console.log('✅ src/lib/staticArticlesData.ts updated successfully.');

// 3. Upsert to Supabase
if (SUPABASE_URL && SUPABASE_KEY) {
  console.log('Syncing to remote Supabase articles table...');
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

  const dbPayload = {
    id: fullArticle.id,
    slug: fullArticle.slug,
    title_bn: fullArticle.title_bn,
    title_en: fullArticle.title_en,
    excerpt_bn: fullArticle.excerpt_bn,
    excerpt_en: fullArticle.excerpt_en,
    content_bn: fullArticle.content_bn,
    content_en: fullArticle.content_en,
    cover_image_url: fullArticle.cover_image_url,
    published: fullArticle.published,
    published_at: fullArticle.published_at,
    created_at: fullArticle.created_at,
    updated_at: fullArticle.updated_at,
    author_id: fullArticle.author_id,
    category_id: fullArticle.category_id,
    tags: fullArticle.tags
  };

  const { data, error } = await supabase.from('articles').upsert(dbPayload, { onConflict: 'id' });
  if (error) {
    console.warn('⚠️ Supabase upsert returned error (static files still work 100%):', error.message);
  } else {
    console.log('✅ Successfully synced to Supabase articles table!');
  }
} else {
  console.log('ℹ️ Supabase credentials not found in env, static files updated.');
}

console.log('🎉 Master Quranic Scientific Glossary published!');

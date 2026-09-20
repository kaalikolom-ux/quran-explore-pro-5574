import fs from 'fs';
import { createClient } from '@supabase/supabase-js';
import { generateEnglishSlug, bnToEnSlug } from '../src/lib/slugHelper.ts';
import { STATIC_ARTICLES_META } from '../src/lib/staticArticlesMeta.ts';

const supabaseUrl = 'https://djoshusyzfsndnmwpoxd.supabase.co';
const supabaseKey = 'sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp';
const supabase = createClient(supabaseUrl, supabaseKey);

async function preview() {
  console.log('--- 1. Fetching DB Articles ---');
  const { data: dbArticles, error } = await supabase
    .from('articles')
    .select('id, slug, title_bn, title_en, published')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching DB articles:', error);
    return;
  }
  console.log(`Fetched ${dbArticles.length} DB articles.`);

  console.log('\n--- 2. Processing Static Articles (85) ---');
  const staticSlugMapping = [];
  const usedSlugs = new Set();

  for (const art of STATIC_ARTICLES_META) {
    const oldSlug = art.slug;
    let newSlug = await generateEnglishSlug(art.title_bn, art.title_en, String(art.id).slice(0, 6));
    if (!newSlug) {
      newSlug = bnToEnSlug(art.title_bn, String(art.id).slice(0, 6));
    }

    // Ensure uniqueness
    let finalSlug = newSlug;
    let counter = 2;
    while (usedSlugs.has(finalSlug)) {
      finalSlug = `${newSlug}-${counter}`;
      counter++;
    }
    usedSlugs.add(finalSlug);

    staticSlugMapping.push({
      id: art.id,
      title_bn: art.title_bn,
      title_en: art.title_en,
      oldSlug,
      newSlug: finalSlug,
    });
  }

  console.log('\nSample 10 Static Articles Slugs:');
  staticSlugMapping.slice(0, 10).forEach((m, idx) => {
    console.log(`${idx + 1}. [${m.oldSlug}] -> [${m.newSlug}]`);
    console.log(`   Title: ${m.title_bn}`);
  });

  console.log('\n--- 3. Processing DB Articles (172) ---');
  const dbSlugMapping = [];
  const dbUsedSlugs = new Set();

  for (const art of dbArticles) {
    const oldSlug = art.slug;
    let newSlug = await generateEnglishSlug(art.title_bn, art.title_en, String(art.id).slice(0, 6));
    if (!newSlug) {
      newSlug = bnToEnSlug(art.title_bn, String(art.id).slice(0, 6));
    }

    // Ensure uniqueness
    let finalSlug = newSlug;
    let counter = 2;
    while (dbUsedSlugs.has(finalSlug)) {
      finalSlug = `${newSlug}-${counter}`;
      counter++;
    }
    dbUsedSlugs.add(finalSlug);

    dbSlugMapping.push({
      id: art.id,
      title_bn: art.title_bn,
      title_en: art.title_en,
      oldSlug,
      newSlug: finalSlug,
    });
  }

  console.log('\nSample 10 DB Articles Slugs:');
  dbSlugMapping.slice(0, 10).forEach((m, idx) => {
    console.log(`${idx + 1}. [${m.oldSlug}] -> [${m.newSlug}]`);
    console.log(`   Title: ${m.title_bn}`);
  });

  // Save mappings to json for inspection
  fs.writeFileSync('./scripts/static_slug_mapping.json', JSON.stringify(staticSlugMapping, null, 2));
  fs.writeFileSync('./scripts/db_slug_mapping.json', JSON.stringify(dbSlugMapping, null, 2));
  console.log('\nSaved mappings to scripts/static_slug_mapping.json and scripts/db_slug_mapping.json');
}

preview().catch(console.error);

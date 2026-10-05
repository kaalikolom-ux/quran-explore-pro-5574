// scripts/sync-article-to-supabase.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const rootDir = path.resolve('.');
const envPath = path.join(rootDir, '.env');
const env = {};
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const [k, ...v] = line.split('=');
    if (k && v.length) {
      env[k.trim()] = v.join('=').trim().replace(/^["']|["']$/g, '');
    }
  });
}

const SUPABASE_URL = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
const SUPABASE_KEY = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SERVICE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function main() {
  const { STATIC_ARTICLES } = await import('../src/lib/staticArticlesData.ts');
  const target = STATIC_ARTICLES.find(a => a.slug === '17-topics-quran-nature-and-modern-science');

  if (!target) {
    console.error('Target article not found in STATIC_ARTICLES!');
    return;
  }

  console.log('Found article:', target.title_bn);

  const payload = {
    id: target.id,
    slug: target.slug,
    title_bn: target.title_bn,
    title_en: target.title_en,
    excerpt_bn: target.excerpt_bn,
    excerpt_en: target.excerpt_en,
    content_bn: target.content_bn,
    content_en: target.content_en,
    cover_image_url: target.cover_image_url,
    published: true,
    published_at: target.published_at,
    created_at: target.created_at,
    updated_at: target.updated_at,
    author_id: target.author_id,
    category_id: target.category_id
  };

  const { data, error } = await supabase
    .from('articles')
    .upsert(payload, { onConflict: 'id' })
    .select();

  if (error) {
    console.warn('Supabase upsert notice:', error.message);
  } else {
    console.log('✅ Supabase upsert successful:', data?.[0]?.slug);
  }
}

main().catch(err => {
  console.warn('Sync notice:', err.message);
});

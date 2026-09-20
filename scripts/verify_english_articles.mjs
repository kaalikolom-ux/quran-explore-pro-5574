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
const SUPABASE_KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function main() {
  const targetSlug = process.argv[2] || 'bigganbhittik-quranic-onubade-shobder-proyog-o-porimitibodh';
  const { data, error } = await supabase
    .from('articles')
    .select('slug, title_bn, title_en, excerpt_en, content_en')
    .eq('slug', targetSlug)
    .single();

  if (error) {
    console.error('Error:', error.message);
    return;
  }

  console.log('Slug:', data.slug);
  console.log('Title BN:', data.title_bn);
  console.log('Title EN:', data.title_en);
  console.log('Excerpt EN:', data.excerpt_en);
  console.log('Content EN Length:', data.content_en?.length);
  console.log('Content EN Full:');
  console.log(data.content_en);
}

main().catch(console.error);

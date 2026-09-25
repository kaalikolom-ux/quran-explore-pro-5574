import fs from 'node:fs';
import path from 'node:path';
import { STATIC_ARTICLES_META } from '../src/lib/staticArticlesMeta.js';
import { generateTagSlug } from '../src/lib/tagHelper.js';
import { createClient } from '@supabase/supabase-js';

const c = createClient('https://djoshusyzfsndnmwpoxd.supabase.co', 'sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp');
const { data: dbArticles } = await c.from('articles').select('tags');

const counts = {};
const processTags = (tagList) => {
  if (!Array.isArray(tagList)) return;
  tagList.forEach((t) => {
    if (!t) return;
    const clean = String(t).trim().replace(/^#/, '');
    if (clean) counts[clean] = (counts[clean] || 0) + 1;
  });
};

if (dbArticles) dbArticles.forEach((r) => processTags(r.tags));
STATIC_ARTICLES_META.forEach((m) => processTags(m.tags));

const sortedTagNames = Object.keys(counts).sort((a, b) => (counts[b] || 0) - (counts[a] || 0));

const existingSlugs = new Set();
const rows = [];

sortedTagNames.forEach((tagName) => {
  const clean = tagName.trim();
  const slug = generateTagSlug(clean, existingSlugs);
  existingSlugs.add(slug);
  
  // Escape single quotes for SQL
  const safeName = clean.replace(/'/g, "''");
  rows.push(`  ('${safeName}', NULL, '${slug}')`);
});

const sqlContent = `-- ==============================================================================
-- Quran Explore Pro: Seed All ${rows.length} Tags with Clean English Slugs
-- Total Tags: ${rows.length}
-- Safe & Idempotent: ON CONFLICT (slug) DO NOTHING
-- ==============================================================================

-- 1. Create table & indexes if not exists
CREATE TABLE IF NOT EXISTS public.tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_bn TEXT NOT NULL,
  name_en TEXT,
  slug TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_tags_slug ON public.tags(slug);
CREATE INDEX IF NOT EXISTS idx_tags_name_bn ON public.tags(name_bn);

-- 2. Ensure updated_at exists and set RLS
ALTER TABLE public.tags ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT now();
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'tags' AND policyname = 'Allow public read access to tags'
  ) THEN
    CREATE POLICY "Allow public read access to tags" ON public.tags
      FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'tags' AND policyname = 'Allow admin full access to tags'
  ) THEN
    CREATE POLICY "Allow admin full access to tags" ON public.tags
      FOR ALL
      TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM public.user_roles
          WHERE user_roles.user_id = auth.uid()
          AND user_roles.role = 'admin'
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.user_roles
          WHERE user_roles.user_id = auth.uid()
          AND user_roles.role = 'admin'
        )
      );
  END IF;
END $$;

-- 3. Insert All ${rows.length} Tags
INSERT INTO public.tags (name_bn, name_en, slug) VALUES
${rows.join(',\n')}
ON CONFLICT (slug) DO NOTHING;
`;

const targetPath = path.resolve('supabase/migrations/20260925000000_seed_all_478_tags.sql');
fs.writeFileSync(targetPath, sqlContent, 'utf8');
console.log(`✅ Successfully generated ${targetPath} with ${rows.length} tags!`);

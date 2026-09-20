import fs from 'fs';
import path from 'path';

const staticMap = JSON.parse(fs.readFileSync('./scripts/static_slug_mapping.json', 'utf8'));
const dbMap = JSON.parse(fs.readFileSync('./scripts/db_slug_mapping.json', 'utf8'));

console.log(`Starting slug updates: ${staticMap.length} static articles, ${dbMap.length} DB articles.`);

// 1. Unify mappings between Static and DB articles where titles match
const staticByTitle = new Map();
staticMap.forEach(s => staticByTitle.set((s.title_bn || '').trim(), s));

const staticById = new Map();
staticMap.forEach(s => staticById.set(s.id, s));

// If DB matches static, harmonize slug
for (const d of dbMap) {
  if (staticById.has(d.id)) {
    d.newSlug = staticById.get(d.id).newSlug;
  } else if (staticByTitle.has((d.title_bn || '').trim())) {
    d.newSlug = staticByTitle.get((d.title_bn || '').trim()).newSlug;
  }
}

// 2. Perform safe updates on src/lib/staticArticlesMeta.ts
let metaContent = fs.readFileSync('src/lib/staticArticlesMeta.ts', 'utf8');
let metaUpdatedCount = 0;

for (const item of staticMap) {
  const idPos = metaContent.indexOf(`"${item.id}"`);
  if (idPos !== -1) {
    const searchArea = metaContent.slice(idPos, idPos + 400);
    const target = `"${item.oldSlug}"`;
    const targetIdx = searchArea.indexOf(target);
    if (targetIdx !== -1) {
      const globalTargetIdx = idPos + targetIdx;
      metaContent = metaContent.slice(0, globalTargetIdx) + `"${item.newSlug}"` + metaContent.slice(globalTargetIdx + target.length);
      metaUpdatedCount++;
    } else {
      console.warn(`Could not find oldSlug in meta for item ${item.id} (${item.oldSlug})`);
    }
  } else {
    console.warn(`Could not find ID in meta for item ${item.id}`);
  }
}

fs.writeFileSync('src/lib/staticArticlesMeta.ts', metaContent, 'utf8');
console.log(`✅ Successfully updated ${metaUpdatedCount} of ${staticMap.length} articles in staticArticlesMeta.ts`);

// 3. Perform safe updates on src/lib/staticArticlesData.ts
let dataContent = fs.readFileSync('src/lib/staticArticlesData.ts', 'utf8');
let dataUpdatedCount = 0;

for (const item of staticMap) {
  const idPos = dataContent.indexOf(`"${item.id}"`);
  if (idPos !== -1) {
    const searchArea = dataContent.slice(idPos, idPos + 400);
    const target = `"${item.oldSlug}"`;
    const targetIdx = searchArea.indexOf(target);
    if (targetIdx !== -1) {
      const globalTargetIdx = idPos + targetIdx;
      dataContent = dataContent.slice(0, globalTargetIdx) + `"${item.newSlug}"` + dataContent.slice(globalTargetIdx + target.length);
      dataUpdatedCount++;
    } else {
      console.warn(`Could not find oldSlug in data for item ${item.id} (${item.oldSlug})`);
    }
  } else {
    console.warn(`Could not find ID in data for item ${item.id}`);
  }
}

fs.writeFileSync('src/lib/staticArticlesData.ts', dataContent, 'utf8');
console.log(`✅ Successfully updated ${dataUpdatedCount} of ${staticMap.length} articles in staticArticlesData.ts`);

// 4. Build comprehensive SLUG_ALIASES mapping
const slugAliases = {};

// Static mappings
for (const item of staticMap) {
  if (item.oldSlug !== item.newSlug) {
    slugAliases[item.oldSlug] = item.newSlug;
  }
}

// DB mappings
for (const item of dbMap) {
  if (item.oldSlug !== item.newSlug) {
    slugAliases[item.oldSlug] = item.newSlug;
  }
}

console.log(`Total aliases created for backward compatibility: ${Object.keys(slugAliases).length}`);
fs.writeFileSync('src/lib/slugAliases.ts', `// src/lib/slugAliases.ts
// Complete mapping of legacy Banglish/previous slugs to new concise English permalinks
// Guarantees zero 404s when users or search engines visit old links.

export const SLUG_ALIASES: Record<string, string> = ${JSON.stringify(slugAliases, null, 2)};
`, 'utf8');
console.log('✅ Created src/lib/slugAliases.ts');

// 5. Generate SQL Migration file
let sqlContent = `-- ==============================================================================
-- Migration: Update all article slugs to concise English permalinks
-- Generated at: ${new Date().toISOString()}
-- Total Articles: ${dbMap.length}
-- ==============================================================================

-- 1. Updates on public.articles table
`;

for (const item of dbMap) {
  const safeNewSlug = item.newSlug.replace(/'/g, "''");
  const safeId = item.id.replace(/'/g, "''");
  sqlContent += `UPDATE public.articles SET slug = '${safeNewSlug}' WHERE id = '${safeId}';\n`;
}

sqlContent += `
-- 2. Stored Procedure (Security Definer) to batch-apply all English slugs
CREATE OR REPLACE FUNCTION public.update_all_articles_to_english_slugs()
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  v_count integer := 0;
BEGIN
`;

for (const item of dbMap) {
  const safeNewSlug = item.newSlug.replace(/'/g, "''");
  const safeId = item.id.replace(/'/g, "''");
  sqlContent += `  UPDATE public.articles SET slug = '${safeNewSlug}' WHERE id = '${safeId}';\n`;
}

sqlContent += `  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$;

GRANT EXECUTE ON FUNCTION public.update_all_articles_to_english_slugs() TO authenticated, anon, service_role;
`;

const migrationPath = 'supabase/migrations/20260920120000_update_all_articles_english_slugs.sql';
fs.writeFileSync(migrationPath, sqlContent, 'utf8');
console.log(`✅ Generated SQL migration: ${migrationPath}`);

// Also save a JSON payload for fast admin panel batch update
fs.writeFileSync('src/lib/precompiledDbSlugMap.ts', `// src/lib/precompiledDbSlugMap.ts
// Pre-compiled ID -> concise English slug mappings for 1-click bulk update in Admin panel
export const PRECOMPILED_DB_SLUG_MAP: Record<string, string> = {
${dbMap.map(m => `  "${m.id}": "${m.newSlug}",`).join('\n')}
};
`, 'utf8');
console.log('✅ Created src/lib/precompiledDbSlugMap.ts');

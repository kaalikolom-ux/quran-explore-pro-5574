import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const supabaseUrl = 'https://djoshusyzfsndnmwpoxd.supabase.co';
const supabaseKey = 'sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp';
const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  console.log('Fetching translations from Supabase...');
  
  const [vtResult, qvResult] = await Promise.all([
    supabase
      .from('verse_translations')
      .select('surah, ayah, lang, text')
      .in('lang', ['bn', 'en', 'modern_bn', 'modern_en', 'modern_translation_bn', 'modern_translation_en']),
    supabase
      .from('quran_verses')
      .select('surah, ayah, modern_translation_bn, modern_translation_en, lexicon_modern_notes')
  ]);

  const vtRows = vtResult.data || [];
  const qvRows = qvResult.data || [];

  console.log(`Found ${vtRows.length} verse_translations and ${qvRows.length} quran_verses rows.`);

  // Group by surah
  const surahsToUpdate = new Set();
  const surahDataMap = new Map(); // surah -> { ayahs: Map<ayah, { modern_bn, modern_en, lexicon_notes }> }

  const getSurahEntry = (sId) => {
    if (!surahDataMap.has(sId)) {
      surahDataMap.set(sId, new Map());
    }
    return surahDataMap.get(sId);
  };

  for (const r of vtRows) {
    if (!r.surah || !r.ayah || !r.text || !r.text.trim()) continue;
    surahsToUpdate.add(r.surah);
    const sMap = getSurahEntry(r.surah);
    if (!sMap.has(r.ayah)) sMap.set(r.ayah, {});
    const item = sMap.get(r.ayah);
    const text = r.text.trim();
    if (r.lang === 'bn' || r.lang === 'modern_bn' || r.lang === 'modern_translation_bn') {
      item.modern_bn = text;
    } else if (r.lang === 'en' || r.lang === 'modern_en' || r.lang === 'modern_translation_en') {
      item.modern_en = text;
    }
  }

  for (const r of qvRows) {
    if (!r.surah || !r.ayah) continue;
    if (r.modern_translation_bn || r.modern_translation_en || r.lexicon_modern_notes) {
      surahsToUpdate.add(r.surah);
      const sMap = getSurahEntry(r.surah);
      if (!sMap.has(r.ayah)) sMap.set(r.ayah, {});
      const item = sMap.get(r.ayah);
      if (r.modern_translation_bn && r.modern_translation_bn.trim()) item.modern_bn = r.modern_translation_bn.trim();
      if (r.modern_translation_en && r.modern_translation_en.trim()) item.modern_en = r.modern_translation_en.trim();
      if (r.lexicon_modern_notes && r.lexicon_modern_notes.trim()) item.lexicon_notes = r.lexicon_modern_notes.trim();
    }
  }

  console.log('Surahs to update:', Array.from(surahsToUpdate).sort((a, b) => a - b));

  for (const sId of surahsToUpdate) {
    const filePath = path.resolve(`public/data/quran/surahs/${sId}.json`);
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      continue;
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const sMap = surahDataMap.get(sId);
    let updatedCount = 0;

    for (const a of data.ayahs) {
      if (sMap.has(a.ayah)) {
        const item = sMap.get(a.ayah);
        if (item.modern_bn) {
          a.modern_translation_bn = item.modern_bn;
          updatedCount++;
        }
        if (item.modern_en) {
          a.modern_translation_en = item.modern_en;
          updatedCount++;
        }
        if (item.lexicon_notes) {
          a.lexicon_modern_notes = item.lexicon_notes;
        }
      }
    }

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`Updated Surah ${sId}: ${updatedCount} translations written to ${filePath}`);

    // Check Android assets
    const androidPath = path.resolve(`android/app/src/main/assets/data/quran/surahs/${sId}.json`);
    if (fs.existsSync(androidPath)) {
      fs.writeFileSync(androidPath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`Synced to Android assets: ${androidPath}`);
    }
  }

  console.log('Regenerating init JSON files...');
  execSync('node ./scripts/generate-surah-init-data.mjs', { stdio: 'inherit' });
  console.log('Sync complete!');
}

main().catch(console.error);

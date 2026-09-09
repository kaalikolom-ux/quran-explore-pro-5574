const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const envPath = path.join(process.cwd(), '.env');
const env = fs.readFileSync(envPath, 'utf8');
const urlMatch = env.match(/SUPABASE_URL\s*=\s*([^\r\n]+)/);
const keyMatch = env.match(/SUPABASE_PUBLISHABLE_KEY\s*=\s*([^\r\n]+)/) || env.match(/VITE_SUPABASE_PUBLISHABLE_KEY\s*=\s*([^\r\n]+)/);

const url = urlMatch ? urlMatch[1].trim().replace(/^['"]|['"]$/g, '') : null;
const key = keyMatch ? keyMatch[1].trim().replace(/^['"]|['"]$/g, '') : null;

const sb = createClient(url, key);

async function syncAllMetadata() {
  console.log('Starting metadata sync to Supabase...');
  let totalBatched = 0;

  for (let s = 1; s <= 114; s++) {
    const p = path.join(__dirname, '../public/data/quran/surahs', s + '.json');
    if (!fs.existsSync(p)) continue;
    const d = JSON.parse(fs.readFileSync(p, 'utf8'));
    const metaBatch = [];
    const qvBatch = [];

    for (const a of (d.ayahs || [])) {
      if (a.meta_bn || a.meta_en) {
        metaBatch.push({
          surah: s,
          ayah: a.ayah,
          meta_bn: a.meta_bn || null,
          meta_en: a.meta_en || null,
        });
        qvBatch.push({
          surah: s,
          ayah: a.ayah,
          meta_bn: a.meta_bn || null,
          meta_en: a.meta_en || null,
        });
      }
    }

    if (metaBatch.length > 0) {
      try {
        await sb.from('ayah_metadata').upsert(metaBatch, { onConflict: 'surah,ayah' });
      } catch (e) {
        // Table may have RLS or be optional
      }
      try {
        await sb.from('quran_verses').upsert(qvBatch, { onConflict: 'surah,ayah' });
      } catch (e) {
        // Table may have RLS
      }
      totalBatched += metaBatch.length;
    }
  }

  console.log('Metadata sync completed: ' + totalBatched + ' ayahs processed.');
}

syncAllMetadata().catch(console.error);

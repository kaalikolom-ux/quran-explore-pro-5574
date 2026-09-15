import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Read .env
const envPath = path.join(rootDir, '.env');
let supabaseUrl = 'https://djoshusyzfsndnmwpoxd.supabase.co';
let supabaseKey = 'sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp';

if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('SUPABASE_URL=')) {
      supabaseUrl = trimmed.split('=')[1].replace(/["']/g, '').trim();
    }
    if (trimmed.startsWith('SUPABASE_SERVICE_ROLE_KEY=') || trimmed.startsWith('SUPABASE_KEY=')) {
      supabaseKey = trimmed.split('=')[1].replace(/["']/g, '').trim();
    }
  }
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const jsonPath = path.join(rootDir, 'public', 'data', 'quran', 'english_translations.json');
  if (!fs.existsSync(jsonPath)) {
    console.error('File not found:', jsonPath);
    process.exit(1);
  }

  const full = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  // Also generate the SQL dump
  function escapeSql(str) {
    if (!str) return 'NULL';
    return "'" + str.replace(/'/g, "''") + "'";
  }

  console.log('Generating supabase/seed_quran_english_translations.sql...');
  let sql = '-- ==============================================================================\n';
  sql += '-- SEED DATA: 7 ENGLISH TRANSLATIONS (6,236 Verses)\n';
  sql += '-- ==============================================================================\n\n';

  const rows = [];
  const allRows = [];

  for (let s = 1; s <= 114; s++) {
    const ayahs = full[s.toString()];
    if (!ayahs) continue;
    const aNums = Object.keys(ayahs).map(Number).sort((a, b) => a - b);
    for (const a of aNums) {
      const row = ayahs[a.toString()];
      const item = {
        surah: s,
        ayah: a,
        sahih_international: row.sahih_international || null,
        pickthall: row.pickthall || null,
        yusuf_ali: row.yusuf_ali || null,
        shakir: row.shakir || null,
        muhammad_sarwar: row.muhammad_sarwar || null,
        mohsin_khan: row.mohsin_khan || null,
        arberry: row.arberry || null,
      };
      allRows.push(item);
      rows.push(`(${s}, ${a}, ${escapeSql(row.sahih_international)}, ${escapeSql(row.pickthall)}, ${escapeSql(row.yusuf_ali)}, ${escapeSql(row.shakir)}, ${escapeSql(row.muhammad_sarwar)}, ${escapeSql(row.mohsin_khan)}, ${escapeSql(row.arberry)})`);
    }
  }

  // Split SQL inserts into chunks of 300 rows to prevent SQL parser overflow in Supabase
  const chunkSize = 300;
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    sql += 'INSERT INTO public.quran_english_translations (surah, ayah, sahih_international, pickthall, yusuf_ali, shakir, muhammad_sarwar, mohsin_khan, arberry)\nVALUES\n';
    sql += chunk.join(',\n');
    sql += '\nON CONFLICT (surah, ayah) DO UPDATE SET\n' +
      '  sahih_international = EXCLUDED.sahih_international,\n' +
      '  pickthall = EXCLUDED.pickthall,\n' +
      '  yusuf_ali = EXCLUDED.yusuf_ali,\n' +
      '  shakir = EXCLUDED.shakir,\n' +
      '  muhammad_sarwar = EXCLUDED.muhammad_sarwar,\n' +
      '  mohsin_khan = EXCLUDED.mohsin_khan,\n' +
      '  arberry = EXCLUDED.arberry,\n' +
      '  updated_at = now();\n\n';
  }

  const sqlPath = path.join(rootDir, 'supabase', 'seed_quran_english_translations.sql');
  fs.writeFileSync(sqlPath, sql, 'utf8');
  console.log(`✅ Created SQL seed file: ${sqlPath} (${(fs.statSync(sqlPath).size / 1024 / 1024).toFixed(2)} MB)`);

  // Now attempt batch upsert via Supabase API in chunks of 200 rows
  console.log(`Starting Supabase API upsert for ${allRows.length} verses...`);
  let successCount = 0;
  const batchSize = 200;

  for (let i = 0; i < allRows.length; i += batchSize) {
    const batch = allRows.slice(i, i + batchSize);
    try {
      const { error } = await supabase
        .from('quran_english_translations')
        .upsert(batch, { onConflict: 'surah,ayah' });

      if (error) {
        console.warn(`Batch ${i / batchSize + 1} notice:`, error.message);
        // If table doesn't exist yet, user can run the SQL file
        if (error.code === 'PGRST205' || error.message.includes('Could not find the table')) {
          console.log('ℹ️ Table not yet detected in Supabase PostgREST cache. Please execute supabase/migrations/20260915_quran_english_translations.sql in Supabase SQL editor.');
          break;
        }
      } else {
        successCount += batch.length;
        if (successCount % 1000 === 0 || successCount === allRows.length) {
          console.log(`  Uploaded ${successCount} / ${allRows.length} verses to Supabase...`);
        }
      }
    } catch (err) {
      console.warn(`Batch error:`, err.message);
      break;
    }
  }

  if (successCount > 0) {
    console.log(`🎉 Successfully seeded ${successCount} verses into Supabase!`);
  }
}

main().catch(console.error);

// scripts/export-supabase-data.mjs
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

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Supabase credentials missing in .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const TABLES = [
  'categories',
  'authors',
  'menu_items',
  'bookmarks',
  'contact_messages',
  'articles'
];

async function main() {
  console.log('🔄 Connecting to Supabase to export all existing data...');
  const backup = {
    exported_at: new Date().toISOString(),
    supabase_url: SUPABASE_URL,
    tables: {}
  };

  for (const table of TABLES) {
    try {
      const { data, error } = await supabase.from(table).select('*');
      if (error) {
        console.warn(`⚠️ Warning fetching table "${table}":`, error.message);
        backup.tables[table] = { error: error.message, rows: [] };
      } else {
        backup.tables[table] = { count: data.length, rows: data };
        console.log(`✅ Table "${table}": successfully exported ${data.length} rows.`);
      }
    } catch (err) {
      console.warn(`❌ Error querying "${table}":`, err.message);
      backup.tables[table] = { error: err.message, rows: [] };
    }
  }

  const backupDir = path.join(rootDir, 'scripts', 'backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFile = path.join(backupDir, `supabase_backup_${timestamp}.json`);
  fs.writeFileSync(backupFile, JSON.stringify(backup, null, 2), 'utf8');

  console.log(`\n🎉 Full backup saved to: ${backupFile}`);
}

main().catch(err => {
  console.error('Fatal backup error:', err);
  process.exit(1);
});

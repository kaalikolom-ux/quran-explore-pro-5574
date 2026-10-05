// scripts/check-supabase-profiles.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const rootDir = path.resolve('.');
const envContent = fs.readFileSync(path.join(rootDir, '.env'), 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [k, ...v] = line.split('=');
  if (k && v.length) env[k.trim()] = v.join('=').trim().replace(/^["']|["']$/g, '');
});

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY);

async function main() {
  const { data: profiles, error: pErr } = await supabase.from('profiles').select('*');
  console.log('Profiles:', profiles, pErr?.message);
  const { data: roles, error: rErr } = await supabase.from('user_roles').select('*');
  console.log('Roles:', roles, rErr?.message);
}

main();

const fs = require('fs');
const { execSync } = require('child_process');
const { cleanArticleText } = require('./clean_article_lib.cjs');

const raw = JSON.parse(fs.readFileSync('scratch/d1_articles_clean.json', 'utf8'));
const articles = raw[0].results || raw;

const targetSlugs = [
  'surah-ar-rahman-13-33-physics',
  'sujud-ruku-oos-memory-rules',
  'latent-desires-negativity-4-82-malaika-jinn-iblis-shaitan',
  'siyam-hajj-qurban-are-quranic-concepts-broader-than-conventional-rituals',
  'bani-israil-is-it-merely-a-lineage-identity-in-the-quran',
  'rasul-ulil-amr-obedience-linguistic-analysis-surah-nisa-4-59',
  'quranic-words-in-quranic-light-zawj-hur-shirk-tathir-tasbih',
  'scientific-construction-verse-13-surah',
  'surah-al-alaq-96',
  'jinns-and-humans'
];

function sqlEscape(val) {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

let sqlUpdates = [];

for (const slug of targetSlugs) {
  const art = articles.find(a => a.slug === slug);
  if (!art) continue;

  let sets = [];
  if (art.content_bn) {
    const clnBn = cleanArticleText(art.content_bn);
    if (clnBn !== art.content_bn) {
      sets.push(`content_bn = ${sqlEscape(clnBn)}`);
    }
  }
  if (art.content_en) {
    const clnEn = cleanArticleText(art.content_en);
    if (clnEn !== art.content_en) {
      sets.push(`content_en = ${sqlEscape(clnEn)}`);
    }
  }

  if (sets.length > 0) {
    sqlUpdates.push(`UPDATE articles SET ${sets.join(', ')} WHERE slug = ${sqlEscape(slug)};`);
  }
}

console.log(`Generated ${sqlUpdates.length} SQL update statements.`);

const updateSqlFile = 'scratch/update_d1_articles.sql';
fs.writeFileSync(updateSqlFile, sqlUpdates.join('\n\n'), 'utf8');
console.log(`Saved ${updateSqlFile}`);

// Execute on D1 remote
console.log('Executing updates on Cloudflare D1 remote database...');
const cmd = `bun x wrangler d1 execute quran-explore-db --remote --file=${updateSqlFile}`;
execSync(cmd, { stdio: 'inherit' });
console.log('Successfully updated remote D1 database!');

const fs = require('fs');
const path = require('path');
const { cleanReferences } = require('./clean_refs_lib.cjs');

const targetSurahDirs = [
  path.join(__dirname, '..', 'public', 'data', 'quran', 'surahs'),
  path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets', 'data', 'quran', 'surahs')
];

const articlesDir = path.join(__dirname, '..', 'public', 'data', 'articles_en');

const refRegex = /\[[০-৯0-9\s,、\-–]+\]/g;
let totalSurahEdits = 0;
let totalArticleEdits = 0;

for (const surahsDir of targetSurahDirs) {
  if (!fs.existsSync(surahsDir)) continue;
  const files = fs.readdirSync(surahsDir).filter(f => f.endsWith('.json') && !isNaN(parseInt(f.replace('.json', ''))));

  for (const file of files) {
    const filePath = path.join(surahsDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let fileChanged = false;

    if (data.ayahs && Array.isArray(data.ayahs)) {
      data.ayahs.forEach(a => {
        const textFields = [
          'scientific_translation_bn',
          'scientific_translation_en',
          'meta_bn',
          'meta_en',
          'lexicon_modern_notes',
          'translation_bn',
          'translation_en',
          'conventional_bn',
          'conventional_en'
        ];

        for (const field of textFields) {
          if (a[field] && typeof a[field] === 'string' && refRegex.test(a[field])) {
            const before = a[field];
            const after = cleanReferences(before);
            if (before !== after) {
              a[field] = after;
              fileChanged = true;
              totalSurahEdits++;
              console.log(`[Surah ${file.replace('.json', '')}:${a.ayah}] Cleaned field '${field}'`);
            }
          }
        }
      });
    }

    if (fileChanged) {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`Saved updated file: ${filePath}`);
    }
  }
}

// Clean articles
if (fs.existsSync(articlesDir)) {
  const articleFiles = fs.readdirSync(articlesDir).filter(f => f.endsWith('.json'));
  for (const file of articleFiles) {
    const filePath = path.join(articlesDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let changed = false;

    for (const key of ['content_en', 'excerpt_en', 'title_en']) {
      if (data[key] && typeof data[key] === 'string' && refRegex.test(data[key])) {
        // Only if it's not a tailwind class like leading-[2]
        const hasActualRef = /(?<![a-zA-Z0-9_\-])\[([০-৯0-9\s,、\-–]+)\]/.test(data[key]);
        if (hasActualRef) {
          const before = data[key];
          const after = cleanReferences(before);
          if (before !== after) {
            data[key] = after;
            changed = true;
            totalArticleEdits++;
            console.log(`[Article ${file}] Cleaned key '${key}'`);
          }
        }
      }
    }

    if (changed) {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`Saved updated article: ${filePath}`);
    }
  }
}

console.log(`\n=== Summary ===`);
console.log(`Total Surah fields cleaned: ${totalSurahEdits}`);
console.log(`Total Article fields cleaned: ${totalArticleEdits}`);

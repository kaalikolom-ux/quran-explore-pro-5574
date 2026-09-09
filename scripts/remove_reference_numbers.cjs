const fs = require('fs');
const path = require('path');

const surahsDir = path.join(__dirname, '../public/data/quran/surahs');

function cleanRef(text) {
  if (typeof text !== 'string') return text;
  // Match [৪], [4], [৪,৫], [4,5], etc. (brackets containing strictly digits, commas, hyphens, and whitespace)
  let cleaned = text.replace(/\s*\[[০-৯0-9,\s\-–]+\](?=[\s;।.,!?:—–\-]|$)/g, '');
  cleaned = cleaned.replace(/\s*\[[০-৯0-9,\s\-–]+\]/g, '');
  cleaned = cleaned.replace(/[ ]{2,}/g, ' ');
  return cleaned;
}

let modifiedSurahsCount = 0;
let modifiedAyahsCount = 0;
let totalReplacements = 0;
const report = {};

for (let sId = 1; sId <= 114; sId++) {
  const filePath = path.join(surahsDir, `${sId}.json`);
  if (!fs.existsSync(filePath)) continue;

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let surahModified = false;
  let surahRepCount = 0;

  for (const a of data.ayahs) {
    let ayahModified = false;

    const fieldsToClean = [
      'modern_translation_bn',
      'modern_translation_en',
      'lexicon_modern_notes',
      'core_meaning_bn',
      'core_meaning_en',
      'meta_bn',
      'meta_en',
      'translation_bn',
      'translation_en',
      'conventional_bn',
      'conventional_en'
    ];

    for (const f of fieldsToClean) {
      if (a[f] && typeof a[f] === 'string') {
        const cleaned = cleanRef(a[f]);
        if (cleaned !== a[f]) {
          const matchCount = (a[f].match(/\[[০-৯0-9,\s\-–]+\]/g) || []).length;
          surahRepCount += matchCount;
          totalReplacements += matchCount;
          a[f] = cleaned;
          ayahModified = true;
        }
      }
    }

    if (a.metadata) {
      const metaFields = ['lexicon_modern_notes', 'core_meaning_bn', 'core_meaning_en', 'theme'];
      for (const mf of metaFields) {
        if (a.metadata[mf] && typeof a.metadata[mf] === 'string') {
          const cleaned = cleanRef(a.metadata[mf]);
          if (cleaned !== a.metadata[mf]) {
            a.metadata[mf] = cleaned;
            ayahModified = true;
          }
        }
      }
    }

    if (ayahModified) {
      surahModified = true;
      modifiedAyahsCount++;
    }
  }

  if (surahModified) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    modifiedSurahsCount++;
    report[sId] = surahRepCount;
  }
}

console.log(`✅ Reference numbers removal completed!`);
console.log(`📊 Summary:`);
console.log(`- Surahs modified: ${modifiedSurahsCount}`);
console.log(`- Ayahs modified: ${modifiedAyahsCount}`);
console.log(`- Total reference markers removed: ${totalReplacements}`);
console.log(`- Breakdown per Surah:`, JSON.stringify(report, null, 2));

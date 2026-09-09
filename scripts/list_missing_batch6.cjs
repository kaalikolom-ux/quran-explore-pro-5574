const fs = require('fs');
const path = require('path');

const surahs = [51, 52, 53, 54, 55, 56, 57, 58, 59, 60];

console.log('=== Batch 6 Missing Root Terms Ayah List ===');
for (const s of surahs) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${s}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const missing = [];
  data.ayahs.forEach(a => {
    const hasRoot = a.modern_translation_bn && a.modern_translation_bn.includes('(') && a.modern_translation_bn.includes('-');
    if (!hasRoot) {
      missing.push(a.ayah);
    }
  });
  console.log(`Surah ${s} (${data.ayahs.length} total) - Missing Root in BN: ${missing.length} -> [${missing.join(', ')}]`);
}

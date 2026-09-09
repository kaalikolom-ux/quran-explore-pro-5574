const fs = require('fs');
const path = require('path');

const surahNum = process.argv[2] || 61;
const filePath = path.join(__dirname, `../public/data/quran/surahs/${surahNum}.json`);
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

console.log(`=== Surah ${surahNum} (${data.ayahs.length} ayahs) ===`);
data.ayahs.forEach(a => {
  console.log(`\n[Ayah ${a.ayah}]`);
  console.log(`AR: ${a.words.map(w => w.text_uthmani).join(' ')}`);
  console.log(`BN: ${a.modern_translation_bn}`);
  console.log(`EN: ${a.modern_translation_en}`);
});

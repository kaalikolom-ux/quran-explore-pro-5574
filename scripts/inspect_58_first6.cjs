const fs = require('fs');
const path = require('path');

const d58 = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/data/quran/surahs/58.json'), 'utf8'));
for (let i = 0; i < 6; i++) {
  const a = d58.ayahs[i];
  console.log(`\n--- 58:${a.ayah} ---`);
  console.log(`AR: ${a.words.map(w => w.text_uthmani).join(' ')}`);
  console.log(`BN: ${a.modern_translation_bn}`);
  console.log(`EN: ${a.modern_translation_en}`);
}

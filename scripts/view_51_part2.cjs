const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/data/quran/surahs/51.json'), 'utf8'));

for (let i = 45; i < 60; i++) {
  const a = data.ayahs[i];
  console.log(`--- Ayah ${a.ayah} ---`);
  console.log(`Arabic: ${a.words.map(w => w.text_uthmani).join(' ')}`);
  console.log(`Current BN: ${a.modern_translation_bn}`);
  console.log(`Current EN: ${a.modern_translation_en}`);
}

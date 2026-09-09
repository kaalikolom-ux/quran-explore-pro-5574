const fs = require('fs');
const path = require('path');

const d58 = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/data/quran/surahs/58.json'), 'utf8'));
const list = [1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 13];
list.forEach(ayahNum => {
  const a = d58.ayahs.find(x => x.ayah === ayahNum);
  console.log(`\n--- 58:${a.ayah} ---`);
  console.log(`AR: ${a.words.map(w => w.text_uthmani).join(' ')}`);
  console.log(`BN: ${a.modern_translation_bn}`);
  console.log(`EN: ${a.modern_translation_en}`);
});

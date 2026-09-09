const fs = require('fs');
const path = require('path');

console.log('=== Surah 58 Target Ayahs ===');
const d58 = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/data/quran/surahs/58.json'), 'utf8'));
const list58 = [1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 13, 14, 15, 16, 18, 19, 20, 21];
d58.ayahs.filter(a => list58.includes(a.ayah)).forEach(a => {
  console.log(`\n--- 58:${a.ayah} ---`);
  console.log(`AR: ${a.words.map(w => w.text_uthmani).join(' ')}`);
  console.log(`BN: ${a.modern_translation_bn}`);
  console.log(`EN: ${a.modern_translation_en}`);
});

console.log('\n=== Surah 59 Target Ayah 12 ===');
const d59 = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/data/quran/surahs/59.json'), 'utf8'));
const a12 = d59.ayahs.find(a => a.ayah === 12);
console.log(`AR: ${a12.words.map(w => w.text_uthmani).join(' ')}`);
console.log(`BN: ${a12.modern_translation_bn}`);
console.log(`EN: ${a12.modern_translation_en}`);

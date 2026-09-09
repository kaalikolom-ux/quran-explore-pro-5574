const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/56.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const missing = [3, 23, 26, 28, 30, 37, 44, 47, 48, 49, 54, 55, 56, 57, 58, 59, 60, 62, 63, 64, 65, 66, 67, 68, 70, 71, 72, 74, 76, 77, 78, 80, 81, 83, 84, 85, 86, 87, 89, 91, 92, 93, 94, 95, 96];

console.log(`=== Surah 56 Target Ayahs (${missing.length} ayahs) ===`);
data.ayahs.filter(a => missing.includes(a.ayah)).slice(0, 15).forEach(a => {
  console.log(`Ayah ${a.ayah}:`);
  console.log(`  AR: ${a.words.map(w => w.text_uthmani).join(' ')}`);
  console.log(`  BN: ${a.modern_translation_bn}`);
  console.log(`  EN: ${a.modern_translation_en}`);
});

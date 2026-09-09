const fs = require('fs');
const path = require('path');

const targets = {
  52: [1, 3, 4, 5, 6],
  53: [1, 2, 41, 43, 44, 56, 60, 62],
  54: [5, 16, 21, 30, 39, 50],
  55: [1, 7, 20, 27, 58, 62, 74, 76]
};

for (const [s, list] of Object.entries(targets)) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${s}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  console.log(`\n=== Surah ${s} Targets ===`);
  data.ayahs.filter(a => list.includes(a.ayah)).forEach(a => {
    console.log(`Ayah ${a.ayah}:`);
    console.log(`  AR: ${a.words.map(w => w.text_uthmani).join(' ')}`);
    console.log(`  BN: ${a.modern_translation_bn}`);
    console.log(`  EN: ${a.modern_translation_en}`);
  });
}

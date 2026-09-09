const fs = require('fs');
const path = require('path');

for (const s of [51, 52, 53, 54, 55, 56, 57, 58, 59, 60]) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${s}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const sample = data.ayahs.slice(0, 3).map(a => ({
    ayah: a.ayah,
    bn: a.modern_translation_bn,
    en: a.modern_translation_en
  }));
  console.log(`\n--- Surah ${s} Samples ---`);
  sample.forEach(x => {
    console.log(`Ayah ${x.ayah} BN: ${x.bn}`);
    console.log(`Ayah ${x.ayah} EN: ${x.en}`);
  });
}

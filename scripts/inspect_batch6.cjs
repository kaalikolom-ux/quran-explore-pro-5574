const fs = require('fs');
const path = require('path');

const surahs = [51, 52, 53, 54, 55, 56, 57, 58, 59, 60];

console.log('=== Batch 6 Initial Audit (Surahs 51-60) ===');
let totalAyahs = 0;
let total482 = 0;
let totalBracketBN = 0;
let totalBracketEN = 0;

for (const s of surahs) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${s}.json`);
  if (!fs.existsSync(filePath)) {
    console.log(`Surah ${s} not found!`);
    continue;
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const ayahs = data.ayahs;
  totalAyahs += ayahs.length;

  let count482 = 0;
  let bBn = 0;
  let bEn = 0;

  for (const a of ayahs) {
    if (a.metadata && a.metadata.consistency_4_82) count482++;
    if (a.modern_translation_bn && (a.modern_translation_bn.includes('[') || a.modern_translation_bn.includes(']'))) bBn++;
    if (a.modern_translation_en && (a.modern_translation_en.includes('[') || a.modern_translation_en.includes(']'))) bEn++;
  }

  total482 += count482;
  totalBracketBN += bBn;
  totalBracketEN += bEn;

  console.log(`Surah ${s}: ${ayahs.length} ayahs | 4:82 verified: ${count482} | Brackets BN: ${bBn}, EN: ${bEn}`);
}

console.log(`\nTOTAL Batch 6: ${totalAyahs} ayahs | 4:82: ${total482} | Brackets BN: ${totalBracketBN}, EN: ${totalBracketEN}`);

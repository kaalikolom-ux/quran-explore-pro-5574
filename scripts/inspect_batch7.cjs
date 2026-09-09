const fs = require('fs');
const path = require('path');

const surahs = [61, 62, 63, 64, 65, 66, 67, 68, 69, 70];

console.log('=== Batch 7 Initial Audit (Surahs 61-70) ===');
let totalAyahs = 0;
let total482 = 0;
let totalBracketBN = 0;
let totalBracketEN = 0;
let totalRoots = 0;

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
  let roots = 0;

  for (const a of ayahs) {
    if (a.metadata && a.metadata.consistency_4_82) count482++;
    if (a.modern_translation_bn && (a.modern_translation_bn.includes('[') || a.modern_translation_bn.includes(']'))) bBn++;
    if (a.modern_translation_en && (a.modern_translation_en.includes('[') || a.modern_translation_en.includes(']'))) bEn++;
    if (a.modern_translation_bn && a.modern_translation_bn.includes('(') && a.modern_translation_bn.includes('-')) roots++;
  }

  total482 += count482;
  totalBracketBN += bBn;
  totalBracketEN += bEn;
  totalRoots += roots;

  console.log(`Surah ${s}: ${ayahs.length} ayahs | 4:82 verified: ${count482} | Roots: ${roots}/${ayahs.length} | Brackets BN: ${bBn}, EN: ${bEn}`);
}

console.log(`\nTOTAL Batch 7: ${totalAyahs} ayahs | 4:82: ${total482} | Roots: ${totalRoots}/${totalAyahs} | Brackets BN: ${totalBracketBN}, EN: ${totalBracketEN}`);

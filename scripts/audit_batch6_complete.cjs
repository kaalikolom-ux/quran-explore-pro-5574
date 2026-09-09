const fs = require('fs');
const path = require('path');

const surahs = [51, 52, 53, 54, 55, 56, 57, 58, 59, 60];

console.log('=== Batch 6 Full Comprehensive Audit (Surahs 51-60) ===');
let totalAyahs = 0;
let totalMissingBN = 0;
let totalMissingEN = 0;
let totalBracketsBN = 0;
let totalBracketsEN = 0;
let totalWithRoot = 0;
let totalConsistency = 0;

const bracketViolations = [];

for (const s of surahs) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${s}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const ayahs = data.ayahs;
  totalAyahs += ayahs.length;

  let mBn = 0, mEn = 0, bBn = 0, bEn = 0, roots = 0, c482 = 0;

  for (const a of ayahs) {
    if (!a.modern_translation_bn || a.modern_translation_bn.trim() === '') mBn++;
    if (!a.modern_translation_en || a.modern_translation_en.trim() === '') mEn++;
    if (a.modern_translation_bn && (a.modern_translation_bn.includes('[') || a.modern_translation_bn.includes(']'))) {
      bBn++;
      bracketViolations.push({ surah: s, ayah: a.ayah, lang: 'bn', text: a.modern_translation_bn });
    }
    if (a.modern_translation_en && (a.modern_translation_en.includes('[') || a.modern_translation_en.includes(']'))) {
      bEn++;
      bracketViolations.push({ surah: s, ayah: a.ayah, lang: 'en', text: a.modern_translation_en });
    }
    if (a.modern_translation_bn && a.modern_translation_bn.includes('(') && a.modern_translation_bn.includes('-')) {
      roots++;
    }
    if (a.metadata && a.metadata.consistency_4_82) {
      c482++;
    }
  }

  totalMissingBN += mBn;
  totalMissingEN += mEn;
  totalBracketsBN += bBn;
  totalBracketsEN += bEn;
  totalWithRoot += roots;
  totalConsistency += c482;

  console.log(`Surah ${s.toString().padStart(2)}: ${ayahs.length.toString().padStart(2)} ayahs | Missing BN: ${mBn}, EN: ${mEn} | Brackets BN: ${bBn}, EN: ${bEn} | Roots: ${roots.toString().padStart(2)}/${ayahs.length} | 4:82: ${c482}`);
}

console.log('\n=========================================');
console.log(`TOTAL Ayahs in Batch 6: ${totalAyahs}`);
console.log(`Missing BN: ${totalMissingBN}, Missing EN: ${totalMissingEN}`);
console.log(`Square Brackets BN: ${totalBracketsBN}, Square Brackets EN: ${totalBracketsEN}`);
console.log(`With Root Terms: ${totalWithRoot}/${totalAyahs}`);
console.log(`4:82 Verified: ${totalConsistency}/${totalAyahs}`);
console.log('=========================================');

if (bracketViolations.length > 0) {
  console.log('\nBracket Violations Found:');
  console.log(JSON.stringify(bracketViolations, null, 2));
} else {
  console.log('\n🎉 ZERO BRACKET VIOLATIONS! 100% CLEAN!');
}

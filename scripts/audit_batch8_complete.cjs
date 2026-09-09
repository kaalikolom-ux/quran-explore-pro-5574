const fs = require('fs');
const path = require('path');

const surahs = [71, 72, 73, 74, 75, 76, 77, 78, 79, 80];
let totalAyahs = 0;
let errors = [];
let bracketErrors = [];
let missingBn = [];
let missingEn = [];
let missingRootTranslit = [];
let jargonFlags = [];
let consistencyErrors = [];

const rawJargonRegex = /(নোড|সিস্টেম আর্কিটেক্ট|হার্ডওয়্যার শাটডাউন|ডাটা-প্রসেসর|কোর প্রসেসর|মাস্টার ইভেন্ট|ডেটা-প্রসেসর|ডেটা-কানেকশন)/i;

surahs.forEach(sNum => {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${sNum}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  data.ayahs.forEach(a => {
    totalAyahs++;
    const key = `${sNum}:${a.ayah}`;

    // 1. Missing check
    if (!a.modern_translation_bn || a.modern_translation_bn.trim() === '') missingBn.push(key);
    if (!a.modern_translation_en || a.modern_translation_en.trim() === '') missingEn.push(key);

    // 2. Bracket check
    if (a.modern_translation_bn && (a.modern_translation_bn.includes('[') || a.modern_translation_bn.includes(']'))) {
      bracketErrors.push(`BN bracket in ${key}: ${a.modern_translation_bn}`);
    }
    if (a.modern_translation_en && (a.modern_translation_en.includes('[') || a.modern_translation_en.includes(']'))) {
      bracketErrors.push(`EN bracket in ${key}: ${a.modern_translation_en}`);
    }

    // 3. Root transliteration check in BN
    // Expecting parentheses with Bengali and English/Latin transliteration e.g. (শব্দ - translit)
    if (a.modern_translation_bn && !/\([^\)]+-[^\)]+\)/.test(a.modern_translation_bn)) {
      missingRootTranslit.push(`${key}: ${a.modern_translation_bn.slice(-60)}`);
    }

    // 4. Raw IT jargon check
    if (a.modern_translation_bn && rawJargonRegex.test(a.modern_translation_bn)) {
      const match = a.modern_translation_bn.match(rawJargonRegex)[0];
      jargonFlags.push(`BN jargon (${match}) in ${key}`);
    }

    // 5. 4:82 consistency
    if (!a.metadata || a.metadata.consistency_4_82 !== true) {
      consistencyErrors.push(`4:82 consistency not true in ${key}`);
    }
  });
});

console.log('=== BATCH 8 COMPLETE AUDIT REPORT ===');
console.log(`Surahs Audited: 71 to 80`);
console.log(`Total Ayahs Audited: ${totalAyahs}`);
console.log(`Missing BN: ${missingBn.length}`);
console.log(`Missing EN: ${missingEn.length}`);
console.log(`Bracket Violations: ${bracketErrors.length}`);
console.log(`Missing Root Transliteration: ${missingRootTranslit.length}`);
console.log(`Raw IT Jargon Violations: ${jargonFlags.length}`);
console.log(`Consistency 4:82 Flags: ${consistencyErrors.length}`);

if (bracketErrors.length > 0) {
  console.log('\nBracket Details:\n', bracketErrors.slice(0, 10));
}
if (missingRootTranslit.length > 0) {
  console.log('\nMissing Root Transliteration Details:\n', missingRootTranslit.slice(0, 10));
}
if (jargonFlags.length > 0) {
  console.log('\nJargon Details:\n', jargonFlags.slice(0, 10));
}
if (consistencyErrors.length > 0) {
  console.log('\nConsistency Details:\n', consistencyErrors.slice(0, 10));
}

if (
  missingBn.length === 0 &&
  missingEn.length === 0 &&
  bracketErrors.length === 0 &&
  missingRootTranslit.length === 0 &&
  jargonFlags.length === 0 &&
  consistencyErrors.length === 0
) {
  console.log('\n>>> AUDIT PASSED 100%! ALL 381 AYAHS OF BATCH 8 ARE PERFECT! <<<');
} else {
  console.log('\n>>> AUDIT FOUND ISSUES TO FIX! <<<');
}

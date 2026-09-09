const fs = require('fs');
const path = require('path');

const surahsDir = path.join(__dirname, '../public/data/quran/surahs');

let totalAyahs = 0;
let errors = [];

const rawJargonRegex = /নোড|সিস্টেম আর্কিটেক্ট|হার্ডওয়্যার শাটডাউন|ডাটা-প্রসেসর/i;

for (let s = 96; s <= 114; s++) {
  const filePath = path.join(surahsDir, `${s}.json`);
  if (!fs.existsSync(filePath)) {
    errors.push(`Surah ${s}: File does not exist.`);
    continue;
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const ayahs = data.ayahs || [];
  
  ayahs.forEach(ayah => {
    totalAyahs++;
    const num = `${s}:${ayah.numberInSurah}`;
    
    // Check Bengali
    if (!ayah.modern_translation_bn || ayah.modern_translation_bn.trim() === '') {
      errors.push(`${num}: Missing modern_translation_bn`);
    } else {
      if (/\[|\]/.test(ayah.modern_translation_bn)) {
        errors.push(`${num}: Bracket violation in Bengali: "${ayah.modern_translation_bn}"`);
      }
      if (rawJargonRegex.test(ayah.modern_translation_bn)) {
        errors.push(`${num}: Raw jargon detected in Bengali: "${ayah.modern_translation_bn}"`);
      }
      if (!/\([^\)]+-[^\)]+\)/.test(ayah.modern_translation_bn)) {
        errors.push(`${num}: Missing root term with transliteration (term - translit) in Bengali: "${ayah.modern_translation_bn}"`);
      }
    }
    
    // Check English
    if (!ayah.modern_translation_en || ayah.modern_translation_en.trim() === '') {
      errors.push(`${num}: Missing modern_translation_en`);
    } else {
      if (/\[|\]/.test(ayah.modern_translation_en)) {
        errors.push(`${num}: Bracket violation in English: "${ayah.modern_translation_en}"`);
      }
    }
    
    // Check consistency flag
    if (!ayah.metadata || ayah.metadata.consistency_4_82 !== true) {
      errors.push(`${num}: consistency_4_82 is not true`);
    }
  });
}

console.log(`Audited Surahs 96-114: Total Ayahs = ${totalAyahs}`);
if (errors.length === 0) {
  console.log('✅ Batch 10 (Surahs 96-114) PASSED all audit checks with 0 errors!');
} else {
  console.log(`❌ Batch 10 FAILED with ${errors.length} errors:`);
  errors.slice(0, 30).forEach(e => console.log('  -', e));
  if (errors.length > 30) console.log(`  ...and ${errors.length - 30} more.`);
  process.exit(1);
}

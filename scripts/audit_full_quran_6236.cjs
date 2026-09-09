const fs = require('fs');
const path = require('path');

const surahsDir = path.join(__dirname, '../public/data/quran/surahs');

let totalAyahs = 0;
let errors = [];
const rawJargonRegex = /নোড|সিস্টেম আর্কিটেক্ট|হার্ডওয়্যার শাটডাউন|ডাটা-প্রসেসর/i;

for (let s = 1; s <= 114; s++) {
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

console.log(`Audited Entire Quran (Surahs 1-114):`);
console.log(`Total Ayahs Counted: ${totalAyahs} / 6236`);

if (totalAyahs !== 6236) {
  errors.push(`Total Ayahs mismatch! Expected 6236, got ${totalAyahs}`);
}

if (errors.length === 0) {
  console.log('🎉 GLORIOUS SUCCESS: 100% of the Quran (6,236 / 6,236 Ayahs) passed all audit criteria with 0 ERRORS!');
} else {
  console.log(`❌ Full Quran audit detected ${errors.length} errors:`);
  errors.slice(0, 30).forEach(e => console.log('  -', e));
  if (errors.length > 30) console.log(`  ...and ${errors.length - 30} more.`);
  process.exit(1);
}

const fs = require('fs');
const path = require('path');

console.log("=== COMPREHENSIVE BATCH 7 AUDIT (SURAHS 61-70) ===");

let totalAyahs = 0;
let missingBn = 0;
let missingEn = 0;
let bracketIssues = 0;
let rawJargonIssues = 0;
let missingRoots = 0;
let consistencyIssues = 0;

for (let s = 61; s <= 70; s++) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${s}.json`);
  if (!fs.existsSync(filePath)) {
    console.error(`Missing file for Surah ${s}`);
    continue;
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  console.log(`Checking Surah ${s} (${data.ayahs.length} ayahs)...`);
  
  data.ayahs.forEach(a => {
    totalAyahs++;
    
    // Check translations exist
    if (!a.modern_translation_bn || a.modern_translation_bn.trim() === '') {
      console.error(`  Surah ${s}:${a.ayah} missing modern_translation_bn`);
      missingBn++;
    }
    if (!a.modern_translation_en || a.modern_translation_en.trim() === '') {
      console.error(`  Surah ${s}:${a.ayah} missing modern_translation_en`);
      missingEn++;
    }
    
    // Check brackets
    if (/[\[\]]/.test(a.modern_translation_bn || '') || /[\[\]]/.test(a.modern_translation_en || '')) {
      console.error(`  Surah ${s}:${a.ayah} has brackets!`);
      console.error(`    BN: ${a.modern_translation_bn}`);
      console.error(`    EN: ${a.modern_translation_en}`);
      bracketIssues++;
    }
    
    // Check raw jargon
    if (/(পরম সোর্স কোড|সিস্টেম আর্কিটেক্ট|হার্ডওয়্যার শাটডাউন|প্রসেসর নোড)/.test(a.modern_translation_bn || '')) {
      console.error(`  Surah ${s}:${a.ayah} has raw jargon: ${a.modern_translation_bn}`);
      rawJargonIssues++;
    }
    
    // Check roots
    if (!/\([^\)]+-[^\)]+\)/.test(a.modern_translation_bn || '')) {
      console.error(`  Surah ${s}:${a.ayah} missing root terms`);
      missingRoots++;
    }
    
    // Check consistency 4:82
    if (!a.metadata || !a.metadata.consistency_4_82) {
      console.error(`  Surah ${s}:${a.ayah} missing consistency_4_82`);
      consistencyIssues++;
    }
  });
}

console.log("\n================ AUDIT SUMMARY ================");
console.log(`Total Ayahs Audited: ${totalAyahs}`);
console.log(`Missing BN: ${missingBn}`);
console.log(`Missing EN: ${missingEn}`);
console.log(`Bracket Issues: ${bracketIssues}`);
console.log(`Raw Jargon Issues: ${rawJargonIssues}`);
console.log(`Missing Roots: ${missingRoots}`);
console.log(`Consistency 4:82 Issues: ${consistencyIssues}`);

if (missingBn === 0 && missingEn === 0 && bracketIssues === 0 && rawJargonIssues === 0 && missingRoots === 0 && consistencyIssues === 0) {
  console.log("\n>>> BATCH 7 AUDIT PASSED 100% WITH ZERO DEFECTS! <<<");
} else {
  console.error("\n>>> BATCH 7 AUDIT FAILED! Issues need fixing. <<<");
  process.exit(1);
}

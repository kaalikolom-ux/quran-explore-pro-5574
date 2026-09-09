const fs = require('fs');
const path = require('path');

const surahs = [51, 52, 53, 54, 55, 56, 57, 58, 59, 60];

for (const s of surahs) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${s}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const ayahs = data.ayahs;
  
  let rootTermsCount = 0;
  let lexiconNotesCount = 0;
  let brackets = [];

  ayahs.forEach(a => {
    if (a.modern_translation_bn && a.modern_translation_bn.includes('(') && a.modern_translation_bn.includes('-')) {
      rootTermsCount++;
    }
    if (a.lexicon_modern_notes && a.lexicon_modern_notes.length > 0) {
      lexiconNotesCount++;
    }
    if (a.modern_translation_bn && (a.modern_translation_bn.includes('[') || a.modern_translation_bn.includes(']'))) {
      brackets.push({ ayah: a.ayah, lang: 'bn', text: a.modern_translation_bn });
    }
    if (a.modern_translation_en && (a.modern_translation_en.includes('[') || a.modern_translation_en.includes(']'))) {
      brackets.push({ ayah: a.ayah, lang: 'en', text: a.modern_translation_en });
    }
  });

  console.log(`Surah ${s}: ${ayahs.length} ayahs | With Root Terms: ${rootTermsCount} | With Lexicon Notes: ${lexiconNotesCount} | Brackets: ${brackets.length}`);
  if (brackets.length > 0) {
    console.log('   Bracket details:', JSON.stringify(brackets));
  }
}

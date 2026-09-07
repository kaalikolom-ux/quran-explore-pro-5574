import fs from 'fs';
import path from 'path';

const surahsDir = path.resolve('public/data/quran/surahs');

const forbiddenJargon = [
  'OOS', 'Data-node', 'IP Spoofing', 'Firewall', 'CPU', 'ম্যালওয়্যার',
  'রুট ডিরেক্টরি', 'সার্ভার', 'ট্র্যাশ ডাটা', 'হ্যাকার নোড', 'ওওএস',
  'ডাটা-প্যাকেট', 'ডাটা-নোড', 'ডাটা-ব্লিসিং', 'ফলস সিগন্যাল ইনজেকশন'
];

export function validateAllSurahs() {
  let totalAyahs = 0;
  let emptyModernBn = 0;
  let identicalToConvBn = 0;
  let englishCharAyahs = [];
  let jargonAyahs = [];

  for (let i = 1; i <= 114; i++) {
    const filePath = path.join(surahsDir, `${i}.json`);
    if (!fs.existsSync(filePath)) {
      console.error(`Surah file missing: ${filePath}`);
      continue;
    }
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    for (const a of data.ayahs) {
      totalAyahs++;
      const modBn = (a.modern_translation_bn || '').trim();
      const convBn = (a.conventional_bn || '').trim();

      if (!modBn || modBn.length < 5) {
        emptyModernBn++;
      }
      if (modBn === convBn) {
        identicalToConvBn++;
      }
      if (/[a-zA-Z]/.test(modBn)) {
        englishCharAyahs.push({ surah: i, ayah: a.ayah, text: modBn.substring(0, 60) });
      }
      for (const j of forbiddenJargon) {
        if (modBn.toLowerCase().includes(j.toLowerCase())) {
          jargonAyahs.push({ surah: i, ayah: a.ayah, jargon: j, text: modBn.substring(0, 60) });
          break;
        }
      }
    }
  }

  return {
    totalAyahs,
    emptyModernBn,
    identicalToConvBn,
    englishCharCount: englishCharAyahs.length,
    jargonCount: jargonAyahs.length,
    englishCharAyahs: englishCharAyahs.slice(0, 10),
    jargonAyahs: jargonAyahs.slice(0, 10)
  };
}

if (process.argv[1] && process.argv[1].endsWith('validate_scientific_translations.mjs')) {
  const res = validateAllSurahs();
  console.log('=== Validation Summary ===');
  console.log(`Total Ayahs: ${res.totalAyahs}`);
  console.log(`Empty modern_translation_bn: ${res.emptyModernBn}`);
  console.log(`Identical to conventional_bn: ${res.identicalToConvBn}`);
  console.log(`Containing English characters: ${res.englishCharCount}`);
  console.log(`Containing forbidden pseudo-IT jargon: ${res.jargonCount}`);
  if (res.englishCharAyahs.length > 0) {
    console.log('\nSample English character ayahs:', res.englishCharAyahs);
  }
  if (res.jargonAyahs.length > 0) {
    console.log('\nSample forbidden jargon ayahs:', res.jargonAyahs);
  }
}

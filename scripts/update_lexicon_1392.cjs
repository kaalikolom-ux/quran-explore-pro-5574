const fs = require('fs');
const path = require('path');

const lexPath = path.join(__dirname, '../public/data/quran/lexicon.json');
const lex = JSON.parse(fs.readFileSync(lexPath, 'utf8'));

const e = lex['1392'];
if (e) {
  e.primary_meanings_bn = "মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহ ও কোয়ান্টাম চালিকাশক্তি, সার্বভৌম কসমিক শাসন কর্তৃত্ব, পরম নিয়ন্ত্রক ও কার্যকর এখতিয়ার";
  
  if (e.derived_words && Array.isArray(e.derived_words)) {
    e.derived_words.forEach(dw => {
      if (dw.meaning_bn) {
        dw.meaning_bn = dw.meaning_bn
          .replace(/ফেরেশতারাও/g, 'প্রাকৃতিক বলসমূহও')
          .replace(/ফেরেশতাদের উদ্দেশে/g, 'প্রাকৃতিক বলসমূহের প্রতি')
          .replace(/ফেরেশতাদেরকে/g, 'প্রাকৃতিক বলসমূহকে')
          .replace(/ফেরেশতাদের/g, 'প্রাকৃতিক বলসমূহের')
          .replace(/ফেরেশতারা/g, 'প্রাকৃতিক বলসমূহ (মালাইকা)')
          .replace(/ফেরেশতা/g, 'প্রাকৃতিক বল (মালাইকা)');
      }
    });
  }

  fs.writeFileSync(lexPath, JSON.stringify(lex, null, 2), 'utf8');
  console.log('✅ Updated lexicon.json entry 1392 with modern scientific meanings!');
}

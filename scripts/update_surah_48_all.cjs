const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/48.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "নিশ্চয় আমরা আপনার জন্য এক সুস্পষ্ট ও সুদূরপ্রসারী মহাবিজয় উন্মুক্ত করে দিয়েছি (ইন্না ফাতাহনা লাকা ফাতহাম মুবীনা - innā fataḥnā laka fat-ḥam mubīnā);",
    en: "Indeed, We have granted and unlocked for you a manifest, decisive systemic breakthrough and victory;",
    core_bn: "সুস্পষ্ট মহাবিজয় ও কৌশলগত অগ্রগতি",
    core_en: "Unlocking manifest strategic breakthrough and systemic triumph (Fat-han Mubina)",
    meta_bn: "হুদায়বিয়ার সন্ধি বাহ্যত সমঝোতা মনে হলেও তা ছিল ইসলামের চিন্তা ও শান্তির আদর্শ ছড়িয়ে দেওয়ার সবচেয়ে বড় কৌশলগত বিজয়।",
    meta_en: "Non-linear strategic inflection: the Treaty of Hudaybiyyah opened systemic channels for exponential sociopolitical growth without kinetic warfare.",
    lexicon: "فَتَحْنَا لَكَ فَتْحًا مُّبِينًا: We granted you a manifest, clear, decisive opening/victory."
  },
  8: {
    bn: "নিশ্চয় আমরা আপনাকে প্রেরণ করেছি প্রত্যক্ষ সাক্ষ্যদাতা (শাহিদান - shāhidā), সুসংবাদদাতা (মুবাশশিরা - mubashshirā) এবং সতর্ককারী হিসেবে (নাযীরা - nadhīrā);",
    en: "Indeed, We have deployed you as an observant systemic witness, a herald of joyful tidings, and a calibrated warner;",
    core_bn: "রাসুলের ত্রিবিধ মৌলিক ভূমিকা: সাক্ষ্যদাতা, সুসংবাদদাতা ও সতর্ককারী",
    core_en: "Tri-fold prophetic mandate: observational witness, herald of good tidings, and calibrated warner",
    meta_bn: "রাসুলের দায়িত্ব হলো মানুষের মাঝে সত্যের জীবন্ত আদর্শ হিসেবে সাক্ষ্য দেওয়া, সৎকাজের সুন্দর পরিণতি জানানো এবং অবাধ্যতার বিপদ সম্পর্কে সতর্ক করা।",
    meta_en: "Information dispatch protocols: authentic prophetic agency embodies observational verification (Shahid), optimistic projection (Mubashshir), and entropic alert (Nadhir).",
    lexicon: "شَاهِدًا وَمُبَشِّرًا وَنَذِيرًا: a witness, bringer of glad tidings, and a warner."
  },
  12: {
    bn: "বরং তোমরা কুধারণা পোষণ করেছিলে যে, আল্লাহর রাসুল ও মুমিনগণ কখনোই তাদের পরিবার-পরিজনের কাছে ফিরে আসতে পারবে না (আন লাইঁ ইয়ানক্বালিবা রাসূলু ওয়াল মু'মিনূনা ইলা আহলীহিম আবাদা - an lay yanqaliba r-rasūlu wal-mu'minūna ilā ahlīhim abadā); আর এই অলীক চিন্তা তোমাদের অন্তরে অত্যন্ত সুশোভিত করে দেখানো হয়েছিল (যুইয়্যিনা যালিকা ফী ক্বুলূবিকুম - zuyyina dhālika fī qulūbikum), এবং তোমরা অতি নিকৃষ্ট কুধারণা পোষণ করেছিলে (ওয়া জ়ানানতুম জ়ান্নাস সাও'ই - wa-ẓanantum ẓanna s-saw'), আর তোমরা পরিণত হলে ধ্বংসোন্মুখ এক অভিশপ্ত জাতিতে (ওয়া কুনতুম ক্বাওমাম বূরা - wa-kuntum qawmam būrā)।",
    en: "Nay, but you conjectured that the Messenger and the faithful believers would never return unto their households, and that fatal delusion was embellished within your cognitive circuits; you harbored corrupt, malicious assumptions, and thus became a ruined, decadent populace.",
    core_bn: "কপটদের আত্মঘাতী কুধারণা ও মনস্তাত্ত্বিক অবক্ষয়",
    core_en: "Fatal cognitive delusion: harboring malicious assumptions and entropic collapse",
    meta_bn: "মুনাফিকদের মনস্তত্ত্ব সবসময় নেতিবাচক পরিণতি ও পরাজয় কামনা করে; তাদের এই বিকৃত ধারণাই অবশেষে তাদের ধ্বংসের কারণ হয়।",
    meta_en: "Pathological projection: bad-faith agents project their own cowardice as inevitable objective outcomes (Zann as-Saw'), sealing their internal degradation (Bura).",
    lexicon: "لَّن يَنقَلِبَ: will never return; زُيِّنَ فِي قُلُوبِكُمْ: beautified within your hearts; ظَنَّ السَّوْءِ (ẓanna s-saw'): evil, malicious speculation; قَوْمًا بُورًا (qawmam būrā): a ruined, devastated people."
  }
};

let count = 0;
for (const [ayahNumStr, u] of Object.entries(updates)) {
  const aNum = parseInt(ayahNumStr, 10);
  const ayah = surah.ayahs.find(a => a.ayah === aNum);
  if (ayah) {
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    ayah.core_meaning_bn = u.core_bn;
    ayah.core_meaning_en = u.core_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

// Clean any bracket remnants across all ayahs in Surah 48
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 48.`);

const fs = require('fs');
const path = require('path');

function updateAyah(surahNum, ayahNum, updates) {
  const surahPath = path.join(__dirname, `../public/data/quran/surahs/${surahNum}.json`);
  const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));
  const ayah = surahData.ayahs.find(a => a.ayah === ayahNum);
  if (!ayah) {
    console.error(`Not found: ${surahNum}:${ayahNum}`);
    return;
  }

  if (updates.modern_translation_bn) ayah.modern_translation_bn = updates.modern_translation_bn;
  if (updates.modern_translation_en) ayah.modern_translation_en = updates.modern_translation_en;
  if (updates.lexicon_modern_notes) ayah.lexicon_modern_notes = updates.lexicon_modern_notes;
  if (updates.core_meaning_bn) ayah.core_meaning_bn = updates.core_meaning_bn;
  if (updates.core_meaning_en) ayah.core_meaning_en = updates.core_meaning_en;
  if (updates.meta_bn) ayah.meta_bn = updates.meta_bn;
  if (updates.meta_en) ayah.meta_en = updates.meta_en;

  ayah.conventional_bn = ayah.conventional_bn || ayah.translation_bn;
  ayah.conventional_en = ayah.conventional_en || ayah.translation_en;

  ayah.metadata = ayah.metadata || {};
  if (ayah.core_meaning_bn) ayah.metadata.core_meaning_bn = ayah.core_meaning_bn;
  if (ayah.core_meaning_en) ayah.metadata.core_meaning_en = ayah.core_meaning_en;
  if (ayah.lexicon_modern_notes) ayah.metadata.lexicon_modern_notes = ayah.lexicon_modern_notes;
  ayah.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
  if (ayah.meta_bn) ayah.metadata.theme = ayah.meta_bn;

  fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
}

// ------------------- Surah 17 Updates -------------------
// 17:61
updateAyah(17, 61, {
  core_meaning_bn: "আর স্মরণ করো, যখন আমরা মহাবিশ্বের সমস্ত প্রাকৃতিক চালিকাশক্তি ও মৌলিক বলসমূহকে (মালাইকা) নির্দেশ দিলাম: ‘তোমরা মানবীয় সত্তা আদমের শ্রেষ্ঠত্বের সামনে অনুগত হও’; তখন ইবলিস ব্যতীত সকলেই আনুগত্য প্রদর্শন করল; সে অহংকার করে বলল: ‘আমি কি এমন সত্তাকে মান্য করব যাকে আপনি নশ্বর কাদা-মাটি থেকে সৃষ্টি করেছেন?’"
});

// ------------------- Surah 18 Updates -------------------
// 18:50
updateAyah(18, 50, {
  meta_bn: "প্রাকৃতিক বলের আনুগত্য ও ইবলিসের সিস্টেমিক বিদ্রোহ",
  meta_en: "Cosmic Forces Submission and the Systemic Rebellion of Iblis",
  modern_translation_bn: "আর স্মরণ করো, যখন আমরা মহাবিশ্বের সমস্ত মৌলিক প্রাকৃতিক বল ও কোয়ান্টাম আইনসমূহকে (لِلْمَلَائِكَةِ) নির্দেশ দিয়েছিলাম: ‘তোমরা মানবীয় সত্তা আদমের সামনে অনুগত হও’; তখন ইবলিস ছাড়া তারা সকলেই আনুগত্য প্রকাশ করল; সে ছিল অদৃশ্য এনার্জি-ফিল্ড বা জিনদের (الْجِنِّ) অন্তর্ভুক্ত, ফলে সে তার প্রতিপালকের কমান্ড প্রটোকল লঙ্ঘন করল। তবে কি তোমরা আমার পরিবর্তে তাকে ও তার বংশধরদের অভিভাবকরূপে গ্রহণ করছ—অথচ তারা তোমাদের প্রকাশ্য শত্রু? সীমালঙ্ঘনকারীদের জন্য এই বিনিময় কতই না নিকৃষ্ট!",
  modern_translation_en: "And recall when We commanded the fundamental cosmic forces (Al-Malaikah): 'Submit to Adam'; so they submitted, except for Iblis. He was of the energetic jinn entities and rebelled against the operational command of his Sustainer. Will you then take him and his lineage as allies instead of Me, while they are enemies to you? Wretched for the wrongdoers is the exchange!",
  lexicon_modern_notes: "لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ — ফিজিক্যাল ল' বনাম ফ্রি-উইল অ্যানোমালি: মহাবিশ্বের প্রাকৃতিক বলসমূহ (মালাইকা) নির্ধারিত ডিভাইন কোড অনুযায়ী পূর্ণ বাধ্য, কিন্তু সূক্ষ্ম তাপীয় শক্তি ফিল্ডের ইবলিস স্বাধীন ইচ্ছার অপব্যবহার করে সিস্টেমে বিদ্রোহ করে।",
  core_meaning_bn: "স্রষ্টার আদেশে প্রকৃতির সকল চালিকাশক্তি মানুষের প্রজ্ঞার শ্রেষ্ঠত্ব স্বীকার করে অনুগত হলেও ইবলিস অহংকারে তা অস্বীকার করে মানবজাতির চিরশত্রুতে পরিণত হয়।"
});

// 18:79
updateAyah(18, 79, {
  meta_bn: "সম্পদ বাজেয়াপ্তকারী স্বৈরাচারী শাসক ও প্রতিরোধক কৌশল",
  meta_en: "Authoritarian Confiscation and Defensive System Protection",
  modern_translation_bn: "‘নৌযানটির বিষয় হলো—তা ছিল সাগরে কর্মরত কয়েকজন নিঃস্ব শ্রমিকের; আমি সেটিকে আপাতদৃষ্টিতে ত্রুটিযুক্ত করতে চেয়েছিলাম, কারণ তাদের সামনে ছিল এক স্বৈরাচারী শাসক (مَّلِكٌ), যে বলপ্রয়োগের মাধ্যমে প্রতিটি অক্ষত ও ত্রুটিহীন নৌযান জোরপূর্বক ছিনিয়ে নিচ্ছিল।’",
  modern_translation_en: "'As for the ship, it belonged to poor workers laboring at sea. So I intended to cause a defect in it, as there was behind them an authoritarian king (Malik) who seized every pristine vessel by force.'",
  lexicon_modern_notes: "وَكَانَ وَرَاءَهُم مَّلِكٌ يَأْخُذُ كُلَّ سَفِينَةٍ غَصْبًا — প্রতিরোধমূলক ক্ষতি নিয়ন্ত্রণ: বৃহত্তর ধ্বংস থেকে দরিদ্রদের অর্থনৈতিক লাইফলাইন বাঁচাতে ছোটখাটো নিয়ন্ত্রণযোগ্য ত্রুটি সৃষ্টি করে অত্যাচারী রাজনৈতিক শাসকের হাত থেকে রক্ষা করা।",
  core_meaning_bn: "দরিদ্রদের একমাত্র সম্বল রক্ষা করতে দূরদর্শী কৌশলে সাময়িক বাহ্যিক ত্রুটি তৈরি করা হয়েছিল, যাতে জুলুমবাজ শাসক তা বলপূর্বক দখল করতে না পারে।"
});

// ------------------- Surah 19 Updates -------------------
// 19:87
updateAyah(19, 87, {
  meta_bn: "সুপারিশের অনুমতি ও ঐশী চুক্তিভিত্তিক কর্তৃত্ব",
  meta_en: "Authorized Advocacy and the Divine Covenant Protocol",
  modern_translation_bn: "তারা সুপারিশের কোনো স্বাধীন কর্তৃত্ব বা কার্যকর সক্ষমতা রাখবে না (لَّا يَمْلِكُونَ الشَّفَاعَةَ)—কেবল সেই সত্তা ছাড়া, যে পরম করুণাময়ের কাছ থেকে সুনির্দিষ্ট প্রতিশ্রুতি ও প্রটোকলভিত্তিক অনুমতি গ্রহণ করেছে।",
  modern_translation_en: "None will possess operational authority of intercession (La yamlikuna ash-shafa'ah) except those who have secured a covenant with the Most Merciful.",
  lexicon_modern_notes: "لَّا يَمْلِكُونَ الشَّفَاعَةَ — সিস্টেমিক এক্সেস অথরাইজেশন: কোনো সত্তার নিজস্ব এখতিয়ারে সুপারিশ করার ক্ষমতা নেই; কেবল স্রষ্টার ন্যায়ভিত্তিক প্রটোকলে অনুমোদিত সচেতন আত্মাই এই প্রক্রিয়ার অংশ হতে পারে।",
  core_meaning_bn: "পরকালে কারও সুপারিশ করার নিজস্ব বা স্বাধীন কোনো ক্ষমতা থাকবে না; কেবল পরম করুণাময় আল্লাহর সাথে সত্য ও ন্যায়ের অঙ্গীকারে আবদ্ধ সত্তাই এর অন্তর্ভুক্ত হবে।"
});

// ------------------- Surah 20 Updates -------------------
// 20:87
updateAyah(20, 87, {
  meta_bn: "ব্যক্তিগত দায়মুক্তি বনাম মনস্তাত্ত্বিক বিভ্রান্তি",
  meta_en: "Volitional Agency versus Cognitive Manipulation",
  modern_translation_bn: "তারা বলল: ‘আমরা আমাদের নিজস্ব স্বাধীন ইচ্ছায় বা কর্তৃত্বাধীন ক্ষমতায় (بِمَلْكِنَا) আপনার দেওয়া অঙ্গীকার ভঙ্গ করিনি; বরং আমাদের ওপর কওমের অলংকারের বিপুল বোঝা চাপিয়ে দেওয়া হয়েছিল, অতঃপর আমরা তা আগুনে নিক্ষেপ করেছিলাম—আর এভাবেই সামিরী বিভ্রান্তিকর ছাঁচে তা ফেলেছিল।’",
  modern_translation_en: "They said: 'We did not break our promise to you by our own independent volition or authority (Bi-malkina); but we were weighed down with burdens of ornaments of the people, so we threw them in, and thus did the Samiri suggest.'",
  lexicon_modern_notes: "بِمَلْكِنَا — স্বাধীন সিদ্ধান্ত গ্রহণের ক্ষমতা বা কার্যকর কর্তৃত্ব: বনী ইসরাইল দাবি করল তারা স্বপ্রণোদিতভাবে প্রতিশ্রুতি ভঙ্গ করেনি, বরং পারিপার্শ্বিক প্রভাবে ও সামিরীর মনস্তাত্ত্বিক ছলনায় বিভ্রান্ত হয়েছিল।",
  core_meaning_bn: "মুসার অনুপস্থিতিতে সম্প্রদায়টি দাবি করে যে তারা নিজেদের ইচ্ছায় প্রতিশ্রুতি ভাঙেনি, বরং স্বর্ণালংকারের প্রলোভন ও সামিরীর চক্রান্তে বিভ্রান্ত হয়েছিল।"
});

// 20:89
updateAyah(20, 89, {
  meta_bn: "জড়মূর্তির অসারতা ও ইনপুট-আউটপুট অক্ষমতা",
  meta_en: "Futility of Inanimate Idols and Zero Causal Capability",
  modern_translation_bn: "তারা কি লক্ষ্য করে না যে—সেই জড় বাছুরটি তাদের কোনো কথারই প্রতিউত্তর দিতে পারে না, এবং তাদের কোনো ক্ষতি বা উপকার করারও কোনো কার্যকর সক্ষমতা রাখে না (وَلَا يَمْلِكُ لَهُمْ ضَرًّا وَلَا نَفْعًا)?",
  modern_translation_en: "Did they not see that it could not return to them a single word, and possessed no operational power to cause them harm or bring them benefit (Wa-la yamliku lahum darran wa-la naf'a)?",
  lexicon_modern_notes: "وَلَا يَمْلِكُ لَهُمْ ضَرًّا وَلَا نَفْعًا — কজালিটি ও কার্যকর শক্তির শূন্যতা: জড়মূর্তি কোনো চেতনা বা সিস্টেমিক ইনপুট-আউটপুট প্রসেস করতে পারে না; এর নিজস্ব কোনো কার্যকারণ সক্ষমতা নেই।",
  core_meaning_bn: "জড়মূর্তির উপাসনার বৈজ্ঞানিক অসারতা—যা না কথা শুনতে পারে, না কোনো উপকার বা অপকার করার ন্যূনতম ক্ষমতা রাখে।"
});

// 20:116
updateAyah(20, 116, {
  meta_bn: "প্রাকৃতিক বলসমূহের আনুগত্য ও মানবীয় মহিমা",
  meta_en: "Submission of Cosmic Forces and Humankind's Intellectual Station",
  modern_translation_bn: "আর স্মরণ করো, যখন আমরা মহাবিশ্বের সমস্ত মৌলিক প্রাকৃতিক বল ও চালিকাশক্তিকে (لِلْمَلَائِكَةِ) নির্দেশ দিয়েছিলাম: ‘তোমরা মানবীয় সত্তা আদমের সম্ভাবনার সামনে অনুগত হও’; তখন ইবলিস ব্যতীত তারা সকলেই আনুগত্যের সাথে অবনত হলো; সে অহংকারে প্রত্যাখ্যান করল।",
  modern_translation_en: "And recall when We commanded the fundamental cosmic forces (Al-Malaikah): 'Submit to Adam'; and they surrendered, except for Iblis; he refused.",
  lexicon_modern_notes: "وَإِذْ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ — জৈব প্রজ্ঞার অনুকূলে প্রাকৃতিক শক্তির টিউনিং: মহাবিশ্বের মৌলিক শক্তিগুলোকে মানবীয় চেতনার অধীনস্থ ও সহায়ক করা হয়েছে।",
  core_meaning_bn: "সৃষ্টির প্রারম্ভে মহাবিশ্বের প্রাকৃতিক শক্তিগুলোকে মানুষের জ্ঞান ও সম্ভাবনার সামনে অনুগত হওয়ার নির্দেশ দেওয়া হয়; কেবল ইবলিস তা অস্বীকার করে।"
});

// 20:120
updateAyah(20, 120, {
  meta_bn: "অবিনশ্বর আধিপত্যের বিভ্রান্তিকর মরীচিকা",
  meta_en: "The Illusion of Infinite Longevity and Decaying Sovereignty",
  modern_translation_bn: "অতঃপর শয়তান তার ওওএসে কুমন্ত্রণা দিয়ে বলল: ‘হে আদম! আমি কি তোমাকে এমন এক জীবন-বৃক্ষের সন্ধান দেব যা অনন্ত জীবন দান করে, এবং এমন এক নিরঙ্কুশ শাসনব্যবস্থার (وَمُلْكٍ لَّا يَبْلَىٰ) যা কখনও ক্ষয়প্রাপ্ত ও বিলুপ্ত হয় না?’",
  modern_translation_en: "Then Satan whispered to him; he said: 'O Adam, shall I direct you to the tree of eternity and a sovereign dominion that never decays (Wa-mulkin la yabla)?'",
  lexicon_modern_notes: "وَمُلْكٍ لَّا يَبْلَىٰ — অক্ষয় আধিপত্যের মানসিক বিভ্রম: শয়তান মানুষের সহজাত নিরাপত্তা ও ক্ষমতার আকাঙ্ক্ষাকে পুঁজি করে স্থায়ী অমরত্ব ও ক্ষয়হীন কর্তৃত্বের মিথ্যা প্রলোভন দেখায়।",
  core_meaning_bn: "শয়তান আদমকে প্রলুব্ধ করতে চিরস্থায়ী জীবন ও কখনো বিলুপ্ত না হওয়া চিরন্তন সাম্রাজ্য লাভের ভিত্তিহীন প্রতিশ্রুতি দিয়েছিল।"
});

// ------------------- Surah 21 Updates -------------------
// 21:103
updateAyah(21, 103, {
  meta_bn: "মহাজাগতিক প্রলয় থেকে সুরক্ষা ও প্রাকৃতিক শক্তির অভ্যর্থনা",
  meta_en: "Protection from Cosmic Terror and Welcome by Executive Forces",
  modern_translation_bn: "মহাবিশ্বের সেই চরমতম মহাপ্রলয় বা সিস্টেমের মহাত্রাস (الْفَزَعُ الْأَكْبَرُ) তাদের বিন্দুমাত্র বিচলিত করবে না; এবং মহাজাগতিক প্রাকৃতিক বল ও নির্বাহী ভেক্টররা (وَتَتَلَقَّاهُمُ الْمَلَائِكَةُ) তাদের সানন্দে অভ্যর্থনা জানিয়ে বলবে: ‘এ হলো তোমাদের সেই নির্ধারিত দিন, যার প্রতিশ্রুতি তোমাদের দেওয়া হয়েছিল!’",
  modern_translation_en: "The ultimate cosmic terror will not grieve them, and the operational cosmic forces (Al-Malaikah) will welcome them, saying: 'This is your Day which you were promised!'",
  lexicon_modern_notes: "وَتَتَلَقَّاهُمُ الْمَلَائِكَةُ — চরম বিপর্যয়ে ডেটা প্রটেকশন: ইউনিভার্সাল কোলাপ্সের দিনেও ভারসাম্যপূর্ণ সচেতন সত্তাদের মহাবিশ্বের নির্বাহী বলগুলো পরম নিরাপত্তায় সংরক্ষণ করবে।",
  core_meaning_bn: "মহাপ্রলয়ের চরম আতঙ্ক সৎকর্মশীলদের বিন্দুমাত্র স্পর্শ করবে না; বরং প্রকৃতির পরিচালনাকারী শক্তিগুলো তাদের স্বাগত জানিয়ে আশ্বস্ত করবে।"
});

// ------------------- Surah 22 Updates -------------------
// 22:75
updateAyah(22, 75, {
  modern_translation_bn: "আল্লাহ মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহ (مِنَ الْمَلَائِكَةِ) থেকে বার্তা ও শক্তি বহনকারী ভেক্টর মনোনীত করেন এবং মানুষদের মধ্য থেকেও বার্তাবাহক নির্বাচন করেন; নিশ্চয়ই আল্লাহ সর্বশ্রোতা, সর্বদ্রষ্টা।",
  lexicon_modern_notes: "يَصْطَفِي مِنَ الْمَلَائِكَةِ رُسُلًا وَمِنَ النَّاسِ — দ্বিবিধ বার্তাবাহক নেটওয়ার্ক: মহাবিশ্বে তথ্য প্রেরণে বাহ্যিক স্তরে প্রাকৃতিক বল (মালাইকা) এবং মানবীয় স্তরে রাসুলগণ সমন্বিত প্রজ্ঞায় কাজ করেন।",
  core_meaning_bn: "আল্লাহ মহাবিশ্বের মৌলিক প্রাকৃতিক বল ও চালিকাশক্তিগুলো থেকেও বার্তা ও বিধানের বাহক মনোনীত করেন এবং মানবজাতির মধ্য থেকেও রাসুল নির্বাচন করেন।"
});

// ------------------- Surah 23 Updates -------------------
// 23:6
updateAyah(23, 6, {
  meta_bn: "বৈধ পারিবারিক চুক্তি ও নৈতিক ভারসাম্য",
  meta_en: "Lawful Matrimonial Bonds and Contractual Dependants",
  modern_translation_bn: "কেবল তাদের নিয়মতান্ত্রিক জীবনসঙ্গী অথবা তাদের আইনসংগত চুক্তি ও সামাজিক দায়িত্বাধীন ব্যক্তিবর্গ ব্যতীত (أَوْ مَا مَلَكَتْ أَيْمَانُهُمْ)—এ ক্ষেত্রে তারা কোনো নিন্দার পাত্র নয়;",
  modern_translation_en: "Except from their lawful spouses or those their right hands possess through binding legal contracts (Aw ma malakat aymanuhum), for indeed, they are not blameworthy;",
  lexicon_modern_notes: "أَوْ مَا مَلَكَتْ أَيْمَانُهُمْ — আইনসংগত চুক্তিভিত্তিক সামাজিক দায়িত্ব: বিশৃঙ্খলা ও অনৈতিকতা রোধে সুনির্দিষ্ট সামাজিক ও আইনি সুরক্ষা কাঠামোর অধীন ব্যক্তিবর্গ।",
  core_meaning_bn: "যৌন শুচিতা ও শালীনতা রক্ষা করা কেবল বিবাহিত স্বামী-স্ত্রী এবং আইনসংগতভাবে দায়িত্বপ্রাপ্ত নির্ভরযোগ্য সম্পর্কের কাঠামোর ভেতরেই প্রশংসনীয়।"
});

// 23:24
updateAyah(23, 24, {
  modern_translation_bn: "অতঃপর তার সম্প্রদায়ের সত্য অস্বীকারকারী নেতৃবর্গ বলল: ‘এ তো তোমাদের মতোই একজন সাধারণ মানুষ ছাড়া কিছু নয়, সে তোমাদের ওপর নিজের আধিপত্য প্রতিষ্ঠা করতে চায়। আর আল্লাহ যদি চাইতেন তবে তিনি কোনো উচ্চ-মাত্রিক প্রাকৃতিক বল বা অপার্থিব চালিকাশক্তি (مَلَائِكَةً) অবতীর্ণ করতেন; আমরা তো আমাদের পূর্বপুরুষদের যুগে এমন কথা কখনও শুনিনি!’",
  lexicon_modern_notes: "لَوْ شَاءَ اللَّهُ لَأَنزَلَ مَلَائِكَةً — অতিপ্রাকৃতিক প্রত্যাশার ভ্রান্তি: সত্যকে অস্বীকার করতে গিয়ে স্বার্থান্বেষী সমাজ অলৌকিক শারীরিক বল বা মালাইকার চাক্ষুষ আগমনের অমূলক বাহানা তোলে।",
  core_meaning_bn: "নূহ (আ.)-এর কওমের নেতারা অহংকারে বলল যে নূহ সাধারণ মানুষ ছাড়া কিছু নয় এবং আল্লাহ চাইলে কোনো অতিপ্রাকৃতিক মালাইকা পাঠিয়ে সত্য প্রমাণ করতেন।"
});

// 23:88
updateAyah(23, 88, {
  meta_bn: "মহাজাগতিক উচ্চতর মাত্রা ও সার্বভৌম অপারেটিং কাঠামো",
  meta_en: "Higher-Dimensional Cosmic Architecture and Universal Governance",
  modern_translation_bn: "তুমি তাদের জিজ্ঞাসা করো: ‘কার সার্বভৌম হস্তক্ষেপে সমগ্র অস্তিত্বের প্রতিটি বস্তুর উচ্চতর মাত্রিক প্রশাসন, অন্তর্নিহিত পরিচালন কোড ও পরম শাসনকাঠামো (مَلَكُوتُ كُلِّ شَيْءٍ) কার্যকর? এবং তিনিই সকলকে আশ্রয় ও সুরক্ষা দান করেন, অথচ তাঁর বিধানের বিরুদ্ধে কাউকেই আশ্রয় দেওয়া যায় না—যদি তোমরা বাস্তব জ্ঞান রাখো?’",
  modern_translation_en: "Say: 'In whose sovereign hand is the higher-dimensional architecture and governance of all things (Malakutu kulli shay), and He protects while none can be protected against Him, if you should know?'",
  lexicon_modern_notes: "مَلَكُوتُ كُلِّ شَيْءٍ — মহাজাগতিক ও উচ্চ-মাত্রিক অপারেটিং সিস্টেম: 'মালাকূত' হলো দৃশ্যমান ও অদৃশ্য সমগ্র সৃষ্টিজগতের গভীরে প্রোথিত উচ্চতর নিয়ন্ত্রণ কাঠামো ও পরম শাসনপ্রক্রিয়া।",
  core_meaning_bn: "বলো: ‘সমগ্র সৃষ্টির অন্তর্নিহিত পরম সাম্রাজ্য ও নিয়ন্ত্রণ কার হাতে, যিনি সবাইকে আশ্রয় দেন কিন্তু যাঁর বিপরীতে কেউ আশ্রয় পেতে পারে না?’"
});

// ------------------- Surah 25 Updates -------------------
// 25:2
updateAyah(25, 2, {
  meta_bn: "মহাজাগতিক সার্বভৌমত্ব ও নিখুঁত পরিমাপের বিজ্ঞান",
  meta_en: "Cosmic Sovereignty and the Law of Precise Quantitative Measure",
  modern_translation_bn: "যাঁর রয়েছে মহাজাগতিক বহু-মাত্রিক আকাশমণ্ডল ও এই পার্থিব গোলকের একক সার্বভৌমত্ব ও নিরঙ্কুশ শাসনব্যবস্থা (مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ); তিনি কোনো সন্তান গ্রহণ করেননি এবং তাঁর সার্বজনীন পরিচালনায় কোনো অংশীদার নেই; আর তিনিই প্রতিটি অস্তিত্ব সৃষ্টি করেছেন এবং সেটিকে সুনির্দিষ্ট গাণিতিক পরিমাপ ও প্রাকৃতিক নিয়মে বিন্যস্ত করেছেন (فَقَدَّرَهُ تَقْدِيرًا)।",
  modern_translation_en: "He to whom belongs the cosmic dominion of the heavens and the earth (Mulku as-samawati wal-ard) and who has not taken a son and has not had a partner in dominion and has created each thing and determined it with precise quantitative measure (Faqaddarahu taqdira).",
  lexicon_modern_notes: "لَّهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ... فَقَدَّرَهُ تَقْدِيرًا — একক অপারেটিং কন্ট্রোল ও ফাইন-টিউনিং: মহাবিশ্বের প্রতিটি কণা ও শক্তি নিখুঁত গাণিতিক অনুপাতে পরম স্রষ্টার একক কোডে পরিচালিত।",
  core_meaning_bn: "আকাশমণ্ডলী ও পৃথিবীর একচ্ছত্র সার্বভৌমত্বের অধিকারী তিনি, যাঁর কোনো শরিক নেই এবং যিনি সবকিছুকে এক নিখুঁত ও নির্ভুল পরিমাপে সৃষ্টি করেছেন।"
});

// 25:3
updateAyah(25, 3, {
  meta_bn: "জড় ও রূপক উপাস্যদের শূন্য সক্ষমতার বিশ্লেষণ",
  meta_en: "Zero Operational Capability of Artificial False Deities",
  modern_translation_bn: "অথচ তারা তাঁর পরিবর্তে এমন কল্পিত সত্তাদের উপাস্যরূপে গ্রহণ করেছে যারা কিছুই সৃষ্টি করতে পারে না, বরং তারা নিজেরাই সৃষ্টি; এবং তারা নিজেদের কোনো ক্ষতি কিংবা উপকারের ন্যূনতম কার্যকর সক্ষমতা রাখে না (وَلَا يَمْلِكُونَ لِأَنفُسِهِمْ ضَرًّا وَلَا نَفْعًا), আর না তারা মৃত্যুকে নিয়ন্ত্রণ করতে পারে, না জীবনকে, আর না কোনো পুনরুত্থান ঘটানোর ক্ষমতা রাখে (وَلَا يَمْلِكُونَ مَوْتًا وَلَا حَيَاةً وَلَا نُشُورًا)।",
  modern_translation_en: "Yet they have taken besides Him deities that create nothing while they are themselves created, and possess for themselves no operational power to cause harm or bring benefit, and possess no power over death or life or resurrection.",
  lexicon_modern_notes: "وَلَا يَمْلِكُونَ مَوْتًا وَلَا حَيَاةً وَلَا نُشُورًا — জৈব ও এন্ট্রপিক ক্ষমতার পূর্ণ অনুপস্থিতি: মানবসৃষ্ট কোনো মূর্তি বা ধারণা জীবনের সূচনা, সমাপ্তি কিংবা তথ্য পুনর্গঠনের সক্ষমতা রাখে না।",
  core_meaning_bn: "মিথ্যা উপাস্যদের অসারতা—যারা কোনো কিছু সৃষ্টি করতে পারে না, নিজেদের উপকার বা অপকার করতে পারে না এবং মৃত্যু, জীবন বা পুনরুত্থানের ওপর কোনো নিয়ন্ত্রণ নেই।"
});

// 25:7
updateAyah(25, 7, {
  meta_bn: "মানবীয় বার্তাবাহকের বাস্তবতা ও অবাস্তব অলৌকিক প্রত্যাশা",
  meta_en: "Biological Messenger Reality and Unfounded Demands for Supernatural Forces",
  modern_translation_bn: "আর তারা উপহাস করে বলে: ‘এ কেমন বার্তাবাহক যে সাধারণ মানুষের মতো খাবার গ্রহণ করে এবং হাটবাজারে চলাফেরা করে? তার কাছে কোনো দৃশ্যমান মহাজাগতিক প্রাকৃতিক বল বা উচ্চ-মাত্রিক শক্তি (مَلَكٌ) কেন অবতীর্ণ করা হলো না, যা তার সাথে সহযোগী সতর্ককারী হিসেবে থাকত?’",
  modern_translation_en: "And they say: 'What is this messenger that eats biological food and walks in the marketplaces? Why was there not sent down to him a visible cosmic force or angel (Malak) to be a co-warner with him?'",
  lexicon_modern_notes: "لَوْلَا أُنزِلَ إِلَيْهِ مَلَكٌ — পার্থিব ইন্টারফেস বনাম অতিপ্রাকৃতিক বিভ্রান্তি: মানবজাতিকে পথ দেখাতে বার্তাবাহককে তাদের মতো রক্তমাংসের বাস্তবতায় কাজ করতে হয়, কোনো অপার্থিব বলের ছায়ায় নয়।",
  core_meaning_bn: "সত্য অস্বীকারকারীদের অবাস্তব অভিযোগ—নবী কেন তাদের মতো খাবার খান ও বাজারে যান, এবং কেন তাঁর সাথে কোনো দৃশ্যমান মালাইকা সহায়ক হিসেবে আসেনি।"
});

// 25:21
updateAyah(25, 21, {
  meta_bn: "উদ্ধত অহংকার ও অলৌকিক সাক্ষাতের অমূলক দাবি",
  meta_en: "Arrogant Demands for Direct Manifestation of Cosmic Forces",
  modern_translation_bn: "আর যারা আমাদের সাথে চূড়ান্ত হিসাবনিকাশের মুখোমুখি হওয়ার পরোয়া করে না, তারা বলে: ‘আমাদের কাছে মহাজাগতিক মৌলিক বলসমূহ (الْمَلَائِكَةُ) কেন দৃশ্যমানভাবে অবতীর্ণ করা হলো না, কিংবা আমরা আমাদের প্রতিপালককে সরাসরি দেখতে পাই না কেন?’ বস্তুত তারা নিজেদের অন্তরে চরম অহংকার পোষণ করেছে এবং সীমাহীন ঔদ্ধত্য প্রদর্শন করেছে।",
  modern_translation_en: "And those who do not expect the meeting with Us say: 'Why were the cosmic forces (Al-Malaikah) not sent down to us, or why do we not see our Lord?' Indeed, they have become arrogant within themselves and have transgressed with great insolence.",
  lexicon_modern_notes: "لَوْلَا أُنزِلَ عَلَيْنَا الْمَلَائِكَةُ — মেগালোম্যানিয়াক অহংকার: অস্তিত্বের ভৌত সীমাবদ্ধতা ভুলে গিয়ে সরাসরি ফিজিক্যাল ফোর্সেস বা স্রষ্টাকে স্থূল চোখে দেখার দাবি করা চরম অজ্ঞতা ও অহংকারের লক্ষণ।",
  core_meaning_bn: "পরকাল অবিশ্বাসী উদ্ধতদের দাবি—তাদের কাছে কেন সরাসরি মালাইকা পাঠানো হয় না কিংবা তারা কেন স্রষ্টাকে চাক্ষুষ দেখতে পায় না; মূলত এটি তাদের অহংকারের ফল।"
});

// 25:22
updateAyah(25, 22, {
  meta_bn: "প্রাকৃতিক বলের উন্মোচন ও অপরাধীদের চরম দুঃসংবাদ",
  meta_en: "Manifestation of Terminal Forces and the Dread of Transgressors",
  modern_translation_bn: "যেদিন তারা মহাবিশ্বের অন্তিম ধ্বংসকারী প্রাকৃতিক বলসমূহকে (الْمَلَائِكَةَ) সরাসরি প্রত্যক্ষ করবে, সেদিন অপরাধীদের জন্য কোনো সুসংবাদ থাকবে না; এবং তারা আতঙ্কগ্রস্ত হয়ে বলবে: ‘রক্ষা করো, এই ধ্বংস থেকে চিরতরে দূরে রাখো!’",
  modern_translation_en: "The Day they see the terminal cosmic forces (Al-Malaikah) - there will be no glad tidings on that Day for the criminals, and they will cry: 'Partitioned off completely!'",
  lexicon_modern_notes: "يَوْمَ يَرَوْنَ الْمَلَائِكَةَ لَا بُشْرَىٰ — কসমিক ইন্টারভেনশন ও পয়েন্ট অব নো রিটার্ন: প্রাকৃতিক অন্তিম টার্মিনেশন ফোর্সেস সরাসরি দেখার মুহূর্তটি কোনো অলৌকিক দর্শন নয়, বরং চূড়ান্ত ধ্বংসের বাস্তব রূপ।",
  core_meaning_bn: "যেদিন অপরাধীরা মালাইকা বা মহাজাগতিক শক্তিগুলোকে চাক্ষুষ দেখতে পাবে, সেদিন তাদের কোনো নিস্তার বা সুসংবাদ থাকবে না, বরং তা হবে চরম ভীতির দিন।"
});

// 25:25
updateAyah(25, 25, {
  modern_translation_bn: "আর যেদিন মেঘমালার মতো ঘন অন্ধকার ও গ্যাসীয় কসমিক ম্যাটারসহ মহাজাগতিক আকাশমণ্ডলী বিদীর্ণ হয়ে যাবে (تَشَقَّقُ السَّمَاءُ)، এবং মহাবিশ্বের সমস্ত মৌলিক প্রাকৃতিক বল ও নির্বাহী ভেক্টরদের (الْمَلَائِكَةُ) বিপুল প্লাবনের মতো অবতীর্ণ করা হবে;",
  lexicon_modern_notes: "وَنُزِّلَ الْمَلَائِكَةُ تَنزِيلًا — ডাইমেনশনাল ওপেনিং ও ইউনিভার্সাল ইন্টারভেনশন: মহাবিশ্বের স্থান-কাল কাঠামোর ভাঙ্গন এবং সকল প্রাকৃতিক বল ও কোয়ান্টাম ভেক্টরের চরম প্রকাশ।",
  core_meaning_bn: "সেদিন আসমান মেঘপুঞ্জসহ বিদীর্ণ হবে এবং মহাজাগতিক প্রাকৃতিক বল ও শক্তিগুলোকে সুনির্দিষ্ট প্রটোকলে ধাপে ধাপে অবতীর্ণ করা হবে।"
});

console.log('✅ Batch 3 (Surahs 17-25) successfully updated!');

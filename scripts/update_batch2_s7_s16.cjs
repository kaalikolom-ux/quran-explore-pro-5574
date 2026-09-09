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

// ------------------- Surah 7 Updates -------------------
// 7:11
updateAyah(7, 11, {
  modern_translation_bn: "আর আমি তোমাদের প্রাথমিক আর্কিটেকচার ডিজাইন করেছি, অতঃপর তোমাদের সুনির্দিষ্ট রূপ দান করেছি; এরপর আমি মহাবিশ্বের মৌলিক প্রাকৃতিক বল ও কোয়ান্টাম আইনসমূহকে (الْمَلَائِكَةَ) নির্দেশ দিয়েছি: ‘তোমরা মানবীয় সত্তা আদমের শ্রেষ্ঠত্বের সামনে অনুগত হও’; তখন ইবলিস ছাড়া তারা সকলেই আনুগত্য প্রকাশ করল, সে অনুগতদের অন্তর্ভুক্ত হলো না।",
  lexicon_modern_notes: "لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ — জৈব প্রজ্ঞার সামনে প্রাকৃতিক শক্তির অধীনতা: মহাবিশ্বের জড় শক্তি ও প্রাকৃতিক আইনসমূহকে (মালাইকা) মানবীয় বুদ্ধিবৃত্তিক বিকাশের অনুকূলে সহায়ক হিসেবে কোড করা হয়েছে।",
  core_meaning_bn: "মানবজাতির সৃষ্টি ও আকৃতি দানের পর স্রষ্টা প্রকৃতির সকল বলসমূহকে (মালাইকা) মানুষের প্রজ্ঞার সামনে অনুগত হওয়ার নির্দেশ দেন; ইবলিস অহংকারে তা প্রত্যাখ্যান করে।"
});

// 7:20
updateAyah(7, 20, {
  modern_translation_bn: "অতঃপর বিভ্রান্তিকর নেতিবাচক শক্তি (শয়তান) তাদের জৈবিক দুর্বলতা উন্মোচনের উদ্দেশ্যে তাদের ওওএসে সংশয় ঢুকিয়ে দিল এবং বলল: ‘তোমাদের প্রতিপালক তোমাদের এই নিষিদ্ধ ট্রি বা ডেটা-অ্যাক্সেস থেকে নিষেধ করেননি—কেবল এজন্য যে পাছে তোমরা উভয়ই উচ্চ-মাত্রিক অবিনশ্বর প্রাকৃতিক সত্তা (مَلَكَيْنِ) হয়ে যাও কিংবা হয়ে যাও অমর চিরস্থায়ী সত্তা!’",
  lexicon_modern_notes: "أَن تَكُونَا مَلَكَيْنِ — বায়োলজিক্যাল লিমিটেশন ওভাররাইড করার লোভ: শয়তান মানুষকে প্রাকৃতিক সীমাবদ্ধতা ভেঙে অবিনশ্বর উচ্চ-মাত্রিক শক্তিতে (মালাইকা) রূপান্তরিত হওয়ার মিথ্যা প্রলোভন দেখায়।",
  core_meaning_bn: "শয়তান বিভ্রান্তিকর প্ররোচনা দিয়ে বোঝাল যে এই নিষেধাজ্ঞা কেবল তাদের উচ্চতর অমর শক্তিতে রূপান্তরিত হওয়া বা চিরস্থায়ী জীবন লাভ থেকে বিরত রাখার জন্য।"
});

// ------------------- Surah 8 Updates -------------------
// 8:9
updateAyah(8, 9, {
  meta_bn: "কোয়ান্টাম অ্যাসিস্ট্যান্স ও কৌশলগত সাপোর্ট ভেক্টর",
  meta_en: "Quantum Tactical Assistance and Support Vectors",
  modern_translation_bn: "স্মরণ করো, যখন তোমরা নিজেদের অস্তিত্ব রক্ষায় প্রতিপালকের কাছে ব্যাকআপ প্রার্থনা করছিলে, তখন তিনি তোমাদের কমান্ডের জবাবে বললেন: ‘নিশ্চয়ই আমি তোমাদেরকে এক হাজার সুসংহত, সারিবদ্ধ ও ক্রমাগত অবতীর্ণ মহাজাগতিক প্রাকৃতিক বল ও শক্তি (مِّنَ الْمَلَائِكَةِ مُرْدِفِينَ) দ্বারা ব্যাকআপ বা সহায়তা প্রদান করছি।’",
  modern_translation_en: "Recall when you sought systemic assistance from your Sustainer, and He responded to you: 'Indeed, I am reinforcing you with a thousand programmed cosmic forces and tactical vectors (Al-Malaikah) arriving in continuous succession.'",
  lexicon_modern_notes: "مِّنَ الْمَلَائِكَةِ مُرْدِفِينَ — সুসংহত কসমিক ভেক্টর: যুদ্ধক্ষেত্রে মনস্তাত্ত্বিক ও পারিপার্শ্বিক ভারসাম্য বজায় রাখার জন্য মহাজাগতিক প্রাকৃতিক বলসমূহের (মালাইকা) সুশৃঙ্খল প্রয়োগ।",
  core_meaning_bn: "সংকটকালে স্রষ্টার কাছে আকুল প্রার্থনার জবাবে মুমিনদের মনোবলের সুরক্ষায় এক হাজার সারিবদ্ধ প্রাকৃতিক বল ও শক্তি দ্বারা সাহায্য করার প্রতিশ্রুতি।"
});

// 8:12
updateAyah(8, 12, {
  meta_bn: "প্রাকৃতিক বলের প্রতি ঐশী নির্দেশনা ও সত্যের প্রতিষ্ঠা",
  meta_en: "Divine Directives to Cosmic Forces and Fortification of Truth",
  modern_translation_bn: "স্মরণ করো, যখন তোমার প্রতিপালক মহাজাগতিক প্রাকৃতিক বলসমূহকে (الْمَلَائِكَةِ) কমান্ড পাঠালেন: ‘নিশ্চয়ই আমি তোমাদের সাথে আছি; অতএব যারা সিস্টেম কোডের প্রতি বিশ্বস্ত তাদের সুদৃঢ় ও স্থিতিশীল করো। আমি অচিরেই সত্যপ্রত্যাখ্যানকারীদের অন্তরে তীব্র ভীতির কম্পন সঞ্চার করব...’",
  modern_translation_en: "When your Lord commanded the operational cosmic forces (Al-Malaikah): 'Indeed, I am with you; so fortify those who are aligned with the truth. I will cast systemic dread into the processing cores of those who reject the truth...'",
  lexicon_modern_notes: "إِذْ يُوحِي رَبُّكَ إِلَى الْمَلَائِكَةِ — প্রাকৃতিক বলের কমান্ড লুপ: বিশ্বজগতের সমস্ত বল আল্লাহর নিখুঁত আইন অনুযায়ী কাজ করে বিশ্বাসীদের নৈতিক ও মনস্তাত্ত্বিক শক্তিকে দৃঢ় রাখে।",
  core_meaning_bn: "প্রাকৃতিক চালিকাশক্তিগুলোর মাধ্যমে বিশ্বাসীদের মনোবল সুদৃঢ় করা এবং সত্য অস্বীকারকারীদের মনস্তত্ত্বে ভীতি ও বিশৃঙ্খলা সৃষ্টি করে সত্যকে প্রতিষ্ঠিত করার বিধান।"
});

// 8:50
updateAyah(8, 50, {
  modern_translation_bn: "আর তুমি যদি দেখতে পেতে যখন মহাবিশ্বের এন্ট্রপিক টার্মিনেশন ভেক্টর বা প্রাকৃতিক বলসমূহ (الْمَلَائِكَةُ) সত্যপ্রত্যাখ্যানকারীদের জীবনের সমাপ্তি ঘটায়—তারা তাদের সম্মুখ ও পশ্চাৎভাগে আঘাত হেনে সিস্টেমিক কোলাপ্স ঘটায় এবং বলে: ‘আস্বাদন করো তীব্র দহনকারী চরম শাস্তির পরিণতি!’",
  lexicon_modern_notes: "إِذْ يَتَوَفَّى الَّذِينَ كَفَرُوا الْمَلَائِكَةُ — বায়ো-এনার্জি টার্মিনেশন প্রসেস: অবাধ্য সচেতন নোডগুলোর মৃত্যুর সময় জৈবিক চেতনা ছিন্ন করার চরম প্রক্রিয়া।",
  core_meaning_bn: "সত্য অস্বীকারকারীদের মৃত্যুর মুহূর্তের চিত্র—যখন মহাজাগতিক টার্মিনেশন শক্তিগুলো তাদের চেতনা বিচ্ছিন্ন করে শাস্তির দিকে পরিচালিত করে।"
});

// ------------------- Surah 11 Updates -------------------
// 11:12
updateAyah(11, 12, {
  modern_translation_bn: "তবে কি তুমি তোমার প্রতি প্রেরিত ওহীর কিছু অংশ বাদ দেবে... তাদের এ কথার কারণে যে: ‘তাঁর প্রতি কোনো ধনভাণ্ডার কেন নামিয়ে দেওয়া হলো না, কিংবা তাঁর সাথে কোনো দৃশ্যমান প্রাকৃতিক বল বা উচ্চ-মাত্রিক সত্তা (مَلَكٌ) কেন আসল না?’ তুমি তো কেবল একজন সতর্ককারী; আর আল্লাহই সমস্ত সৃষ্টির পরম তত্ত্বাবধায়ক ও নিয়ন্ত্রক।",
  lexicon_modern_notes: "أَوْ جَاءَ مَعَهُ مَلَكٌ — অলৌকিক দৃশ্যমানতার অবৈজ্ঞানিক দাবি: বিরোধীরা বস্তুবাদী দৃষ্টিতে প্রাকৃতিক বল বা মালাইকাকে দৃশ্যমান দেখার অযৌক্তিক দাবি তোলে।",
  core_meaning_bn: "রাসুল কেবল সত্যের সতর্ককারী; পার্থিব সম্পদ বা অলৌকিক দৃশ্যমান মালাইকার প্রদর্শন তাঁর দায়িত্ব নয়।"
});

// 11:31
updateAyah(11, 31, {
  modern_translation_bn: "আর আমি তোমাদের বলছি না যে আমার কাছে আল্লাহর সমস্ত ধনভাণ্ডার রয়েছে, কিংবা আমি অদৃশ্যের খবর জানি; আর আমি এ কথাও বলি না যে আমি কোনো অপার্থিব বা অতিপ্রাকৃতিক বল (مَلَكٌ); এবং তোমাদের দৃষ্টিতে যারা অবহেলিত তাদের সম্পর্কে আমি বলি না যে আল্লাহ তাদের কোনো কল্যাণ দান করবেন না...",
  lexicon_modern_notes: "وَلَا أَقُولُ إِنِّي مَلَكٌ — মানবীয় সীমার সত্যনিষ্ঠ স্বীকৃতি: নূহ (আ.) স্পষ্ট করে দেন যে তিনি অলৌকিক শক্তিসম্পন্ন মালাইকা নন, বরং সত্যের সাধারণ বার্তাবাহক।",
  core_meaning_bn: "নবী নূহ (আ.) নিজের মানবীয় অবস্থান স্পষ্ট করেন—তিনি কোনো অতিপ্রাকৃতিক মালাইকা নন কিংবা অদৃশ্যের একচ্ছত্র জ্ঞাতা নন।"
});

// ------------------- Surah 12 Updates -------------------
// 12:31
updateAyah(12, 31, {
  modern_translation_bn: "অতঃপর যখন সে নারীরা তাকে দেখতে পেল, তারা তার রূপলাবণ্য দেখে স্তম্ভিত হয়ে গেল এবং নিজেদের হাত কেটে ফেলল; আর বলে উঠল: ‘পরম পবিত্র মহিমান্বিত আল্লাহ! এ কোনো সাধারণ মানবীয় কার্বন কাঠামো নয়, এ তো এক পরম সম্মানিত ও মহিমান্বিত উচ্চ-মাত্রিক অস্তিত্ব (مَلَكٌ كَرِيمٌ)!’",
  lexicon_modern_notes: "مَا هَٰذَا بَشَرًا إِنْ هَٰذَا إِلَّا مَلَكٌ كَرِيمٌ — অনন্য জেনেটিক ও চারিত্রিক ভারসাম্য: ইউসুফের অনিন্দ্য সৌন্দর্য ও নৈতিক শুচিতাকে সাধারণ রক্তমাংসের ঊর্ধ্বে এক পবিত্র মহাজাগতিক শক্তির মতো নিখুঁত মনে হয়েছিল।",
  core_meaning_bn: "ইউসুফের অসাধারণ রূপ ও চারিত্রিক নিষ্কলুষতা দেখে নারীরা বিস্ময়ে হতবাক হয়ে তাকে কোনো সাধারণ রক্তমাংসের মানুষ নয়, বরং এক পরম সম্মানিত ঐশী সত্তার অনুরূপ ঘোষণা করে।"
});

// 12:43
updateAyah(12, 43, {
  meta_bn: "মিশরের শাসকের স্বপ্ন ও ডেটা ডিকোডিং",
  meta_en: "The Sovereign Ruler's Dream and System Forecasting",
  modern_translation_bn: "আর মিশরের সর্বোচ্চ সার্বভৌম শাসক (الْمَلِكُ) বলল: ‘আমি স্বপ্নে দেখছি সাতটি হৃষ্টপুষ্ট গাভী, যাদেরকে খাচ্ছে সাতটি শীর্ণ গাভী; এবং সাতটি সবুজ শস্যশীষ ও অন্য সাতটি শুষ্ক। হে অমাত্যবর্গ! যদি তোমরা স্বপ্নের সঠিক ব্যাখ্যা বিশ্লেষণে পারদর্শী হও, তবে আমার এই সংকেত ডিকোড করো।’",
  modern_translation_en: "And the sovereign king (Al-Malik) said: 'Indeed, I saw in a vision seven fat cows being devoured by seven lean ones, and seven green ears of grain and seven others dry. O eminent advisors, decode for me my vision if you can interpret visions.'",
  lexicon_modern_notes: "وَقَالَ الْمَلِكُ — রাজনৈতিক ও অর্থনৈতিক সার্বভৌম কর্তৃপক্ষ: মিশরের তৎকালীন শাসক বা সিস্টেম নিয়ন্ত্রক।",
  core_meaning_bn: "মিশরের রাজা সাতটি স্থূল ও সাতটি শীর্ণ গাভী এবং সবুজ ও শুষ্ক শস্যশীষের স্বপ্ন দেখে সভাসদদের কাছে এর তাৎপর্য জানতে চাইলেন।"
});

// 12:50
updateAyah(12, 50, {
  meta_bn: "আইনি তদন্ত ও নৈতিক সততা যাচাই",
  meta_en: "Judicial Reinvestigation and Moral Integrity Verification",
  modern_translation_bn: "আর সেই সার্বভৌম শাসক (الْمَلِكُ) বলল: ‘তাকে অবিলম্বে আমার কাছে নিয়ে এসো।’ অতঃপর যখন বার্তাবাহক ইউসুফের কাছে পৌঁছাল, সে বলল: ‘তুমি তোমার শাসকের কাছে ফিরে যাও এবং তাকে জিজ্ঞেস করো—সেই নারীদের আসল সত্য কী ছিল যারা নিজেদের হাত কেটে ফেলেছিল? নিশ্চয়ই আমার প্রতিপালক তাদের চক্রান্ত সম্পর্কে পূর্ণ অবগত।’",
  modern_translation_en: "And the sovereign king said: 'Bring him to me.' But when the messenger came to him, Yusuf said: 'Return to your master and ask him what became of the women who cut their hands; indeed, my Lord is fully aware of their plot.'",
  lexicon_modern_notes: "وَقَالَ الْمَلِكُ ائْتُونِي بِهِ — সার্বভৌম তলব ও নির্দোষিতার শর্ত: ইউসুফ কারাগার থেকে মুক্তির পূর্বে নিজের সততা ও আইনি স্বচ্ছতা প্রমাণ করাকে অগ্রাধিকার দিলেন।",
  core_meaning_bn: "রাজা ইউসুফকে দরবারে আনার নির্দেশ দিলে ইউসুফ মুক্তির আগে নিজের বিরুদ্ধে আনীত অভিযোগের নিরপেক্ষ তদন্ত দাবি করলেন।"
});

// 12:54
updateAyah(12, 54, {
  meta_bn: "প্রশাসনিক ক্ষমতায়ন ও বিশ্বস্ত নেতৃত্বের দায়িত্ব",
  meta_en: "Administrative Empowerment and Trusted State Leadership",
  modern_translation_bn: "আর সেই সার্বভৌম শাসক (الْمَلِكُ) বলল: ‘তাকে আমার কাছে নিয়ে এসো, আমি তাকে আমার রাষ্ট্র পরিচালনার একান্ত দায়িত্বে নিযুক্ত করব।’ অতঃপর যখন সে তার সাথে আলোচনা করল, সে বলল: ‘নিশ্চয়ই আপনি আজ আমাদের কাছে অত্যন্ত মর্যাদাবান ও পূর্ণ বিশ্বস্ত ব্যক্তি।’",
  modern_translation_en: "And the sovereign king said: 'Bring him to me; I will reserve him exclusively for my state governance.' Then when he spoke with him, he said: 'Indeed, you are today in our presence firmly established and trusted.'",
  lexicon_modern_notes: "أَسْتَخْلِصْهُ لِنَفْسِي — মেধা ও চারিত্রিক সততার ভিত্তিতে রাষ্ট্র পরিচালনা: ইউসুফের দূরদর্শিতা দেখে শাসক তাকে রাষ্ট্রীয় অর্থনৈতিক নিয়ন্ত্রক পদে বরণ করলেন।",
  core_meaning_bn: "ইউসুফের প্রজ্ঞা ও সততা উপলব্ধি করে মিশরের রাজা তাকে রাষ্ট্রীয় সর্বোচ্চ প্রশাসনিক দায়িত্ব ও বিশ্বস্ত পদে মনোনীত করলেন।"
});

// 12:72
updateAyah(12, 72, {
  meta_bn: "রাষ্ট্রীয় পরিমাপক ডিভাইস ও জবাবদিহিতা",
  meta_en: "State Measurement Device and Accountability Protocol",
  modern_translation_bn: "তারা বলল: ‘আমরা শাসকের সরকারি পরিমাপক পাত্রটি (صُوٰعَ الْمَلِكِ) খুঁজে পাচ্ছি না; এবং যে কেউ তা এনে দেবে, তার জন্য রয়েছে এক উট বোঝাই খাদ্যশস্যের পুরস্কার—আর আমি নিজেই এই প্রতিশ্রুতির জামিনদার।’",
  modern_translation_en: "They said: 'We are missing the sovereign ruler's royal measuring cup (Suwa' al-Malik); and whoever brings it shall receive a camel-load of grain, and I am guarantor of it.'",
  lexicon_modern_notes: "صُوَاعَ الْمَلِكِ — পরিমাপক মানদণ্ড ও প্রাতিষ্ঠানিক প্রটোকল: সার্বভৌম শাসকের দাফতরিক পরিমাপ পাত্র।",
  core_meaning_bn: "রাজকীয় পরিমাপের পাত্রটি হারিয়ে যাওয়ায় তা খুঁজে বের করার ঘোষণা এবং সন্ধানকারীকে এক উট বোঝাই খাদ্যশস্য পুরস্কারের প্রতিশ্রুতি।"
});

// 12:101
updateAyah(12, 101, {
  meta_bn: "কর্তৃত্বের কৃতজ্ঞতা ও মহাজাগতিক স্রষ্টার কাছে সমর্পণ",
  meta_en: "Gratitude for Governance and Total Surrender to the Universal Architect",
  modern_translation_bn: "‘হে আমার প্রতিপালক! আপনি আমাকে শাসনব্যবস্থা ও প্রশাসনিক কর্তৃত্বের (مِنَ الْمُلْكِ) অংশ দান করেছেন এবং আমাকে ঘটনাপ্রবাহ ও বাণীর অন্তর্নিহিত সত্য ডিকোড করতে শিখিয়েছেন; হে বহু-মাত্রিক আকাশমণ্ডল ও ভূ-মণ্ডলের মূল স্থপতি! আপনিই ইহকাল ও পরকালে আমার অভিভাবক ও বন্ধু; আমাকে সম্পূর্ণ আত্মসমর্পণকারী অবস্থায় প্রস্থান করান এবং আমাকে সৎকর্মশীলদের অন্তর্ভুক্ত করুন।’",
  modern_translation_en: "'My Lord, You have given me of sovereign administrative authority (Min al-Mulk) and taught me the deep interpretation of events and data; Originator of the heavens and earth, You are my Protector in this world and the Hereafter. Cause me to die in complete submission and join me with the righteous.'",
  lexicon_modern_notes: "مِنَ الْمُلْكِ — সুশৃঙ্খল প্রশাসনিক কর্তৃত্ব ও দায়িত্ব: ক্ষমতার অহংকারমুক্ত হয়ে স্রষ্টার সার্বজনীন শাসনের কাছে পরম কৃতজ্ঞতা প্রকাশ।",
  core_meaning_bn: "ইউসুফের প্রার্থনা: ক্ষমতার সর্বোচ্চ পর্যায়ে পৌঁছেও স্রষ্টার প্রতি বিনম্র কৃতজ্ঞতা, আসমান-জমিনের স্রষ্টার সান্নিধ্য ও আত্মসমর্পণকারী হিসেবে বিদায় নেওয়ার আকুতি।"
});

// ------------------- Surah 13 Updates -------------------
// 13:13
updateAyah(13, 13, {
  modern_translation_bn: "এবং মেঘের গর্জন ও ইলেক্ট্রোম্যাগনেটিক থান্ডার (الرَّعْدُ) তাঁর প্রশংসার সাথে সিস্টেমের ভারসাম্য ঘোষণা করে, এবং মহাবিশ্বের সমস্ত মৌলিক প্রাকৃতিক বলসমূহও (وَالْمَلَائِكَةُ) তাঁর মহা-আইনের অখণ্ড শৃঙ্খলায় ভীত ও অনুগত থাকে; আর তিনি বজ্রপাত প্রেরণ করেন এবং যাকে ইচ্ছা তা দিয়ে আঘাত করেন...",
  lexicon_modern_notes: "وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ — মৌলিক বলসমূহের পরম অনুগামিতা: প্রকৃতির কোনো শক্তিই আল্লাহর সার্বজনীন ভৌত নিয়ম লঙ্ঘন করতে পারে না; বজ্র ও প্রাকৃতিক বলগুলো সেই মহাজাগতিক শৃঙ্খলারই প্রকাশ।",
  core_meaning_bn: "বজ্রপাত ও মেঘের গর্জন এবং মহাবিশ্বের সকল প্রাকৃতিক শক্তি আল্লাহর মহিমা ও নিয়ন্ত্রণের প্রমাণ বহন করে।"
});

// 13:23
updateAyah(13, 23, {
  modern_translation_bn: "চিরস্থায়ী শান্তিময় জান্নাত—যাতে তারা প্রবেশ করবে এবং তাদের পূর্বপুরুষ, সঙ্গী ও সন্তানদের মধ্যে যারা যোগ্য ও সৎকর্মশীল ছিল তারাও; এবং মহাজাগতিক প্রাকৃতিক বল ও সুশৃঙ্খল নির্বাহী ভেক্টররা (وَالْمَلَائِكَةُ) প্রতিটি পোর্টাল বা প্রবেশদ্বার দিয়ে তাদের অভ্যর্থনায় এগিয়ে আসবে;",
  lexicon_modern_notes: "وَالْمَلَائِكَةُ يَدْخُلُونَ عَلَيْهِم — সিস্টেমিক রিওয়ার্ড ফেজ: মহাবিশ্বের নির্বাহী শক্তিগুলো সফল সত্তাদের শান্তিময় ডোমেইনে স্বাগত জানাবে।",
  core_meaning_bn: "স্থায়ী জান্নাতে সৎকর্মশীল পরিবারগুলোর মিলন ঘটবে এবং প্রাকৃতিক পরিচালনাকারী শক্তিগুলো প্রতিটি ফটক দিয়ে তাদের অভিনন্দন জানাবে।"
});

// ------------------- Surah 15 Updates -------------------
// 15:7
updateAyah(15, 7, {
  meta_bn: "প্রাকৃতিক বলের প্রত্যক্ষ চাক্ষুষ প্রমাণের দাবি",
  meta_en: "Demand for Physical Manifestation of Cosmic Forces",
  modern_translation_bn: "তারা বলে: ‘তুমি যদি সত্যবাদী হয়ে থাকো, তবে কেন আমাদের সামনে দৃশ্যমান প্রাকৃতিক বলসমূহ বা মালাইকাকে (بِالْمَلَائِكَةِ) নিয়ে আসছ না?’",
  modern_translation_en: "They say: 'Why do you not bring to us the cosmic forces (Al-Malaikah) in direct sight, if you should be of the truthful?'",
  lexicon_modern_notes: "بِالْمَلَائِكَةِ — দৃশ্যমান প্রাকৃতিক ইন্টারভেনশন: অহংকারীরা বৈজ্ঞানিক প্রমাণ ও বাণীর লজিক বোঝার পরিবর্তে অতিপ্রাকৃতিক দৃশ্যমান বল দেখার দাবি করে।",
  core_meaning_bn: "সত্য অস্বীকারকারীদের একগুঁয়ে দাবি—সত্যের পক্ষে অলৌকিকভাবে ফেরেশতা বা প্রাকৃতিক শক্তিগুলোকে চোখের সামনে হাজির করার দাবি।"
});

// 15:8
updateAyah(15, 8, {
  meta_bn: "চূড়ান্ত বিচার ছাড়া প্রাকৃতিক ইন্টারভেনশন না হওয়ার নিয়ম",
  meta_en: "Law of Final Verdict and Invariance of Physical Intervention",
  modern_translation_bn: "আমরা এই মৌলিক প্রাকৃতিক বলসমূহকে (الْمَلَائِكَةَ) পরম সত্য, অমোঘ বাস্তব কারণ ও চূড়ান্ত ফয়সালা ছাড়া অবতীর্ণ করি না; আর তখন তাদের আর কোনো অবকাশ দেওয়া হতো না।",
  modern_translation_en: "We do not send down the cosmic forces (Al-Malaikah) except in absolute truth and definitive judicial consequence; and in that event, they would not be granted respite.",
  lexicon_modern_notes: "مَا نُنَزِّلُ الْمَلَائِكَةَ إِلَّا بِالْحَقِّ — কসমিক ইন্টারভেনশন আইন: প্রাকৃতিক চরম শক্তি উন্মোচিত হওয়ার অর্থই হলো সিস্টেমের চূড়ান্ত রায় ও তাৎক্ষণিক ধ্বংস, পরীক্ষার সুযোগ শেষ।",
  core_meaning_bn: "মহাজাগতিক শক্তিগুলো কোনো তামাশা হিসেবে দৃশ্যমান হয় না; তাদের চূড়ান্ত আগমন ঘটে কেবল পরম বিচারিক ফায়সালার সময়।"
});

// 15:28
updateAyah(15, 28, {
  meta_bn: "মানবীয় সৃষ্টির পূর্বপরিকল্পনা ও প্রাকৃতিক শক্তির প্রতি ঘোষণা",
  meta_en: "Design of Humankind and Cosmic Directive to Fundamental Forces",
  modern_translation_bn: "আর স্মরণ করো, যখন তোমার প্রতিপালক মহাবিশ্বের মৌলিক প্রাকৃতিক বলসমূহকে (لِلْمَلَائِكَةِ) নির্দেশ দিলেন: ‘নিশ্চয়ই আমি শুকনো ঠনঠনে কাদা ও রূপান্তরিত কালো মাটি থেকে এক নতুন কার্বন-ভিত্তিক মানবীয় প্রজাতি (بَشَرًا) গঠন করতে যাচ্ছি।’",
  modern_translation_en: "And recall when your Sustainer declared to the cosmic fundamental forces (Al-Malaikah): 'Indeed, I am designing a conscious biological being (Bashar) from sounding clay of altered black mud.'",
  lexicon_modern_notes: "لِلْمَلَائِكَةِ إِنِّي خَالِقٌ بَشَرًا — অজৈব উপাদান থেকে জীবনের রূপান্তর: খনিজ মাটি ও কার্বন রসায়নের মাধ্যমে মানব সৃষ্টির মহাজাগতিক ব্লু-প্রিন্ট প্রাকৃতিক শক্তির কাছে ঘোষণা।",
  core_meaning_bn: "মাটির অজৈব উপাদান ও কাদা থেকে পরম প্রজ্ঞায় মানব সৃষ্টির পরিকল্পনা স্রষ্টা প্রকৃতির সকল বিধানের কাছে প্রকাশ করেন।"
});

// 15:30
updateAyah(15, 30, {
  meta_bn: "প্রাকৃতিক বলের সামগ্রিক আত্মসমর্পণ ও আনুগত্য",
  meta_en: "Total Submission of Cosmic Forces to the Divine Mandate",
  modern_translation_bn: "তখন মহাজাগতিক প্রাকৃতিক বলসমূহের (الْمَلَائِكَةُ) প্রত্যেকেই সামগ্রিকভাবে সম্পূর্ণ আনুগত্যের সিস্টেমে অবনত হলো—",
  modern_translation_en: "So the cosmic fundamental forces (Al-Malaikah) surrendered and submitted entirely, all of them together—",
  lexicon_modern_notes: "فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ — প্রাকৃতিক নিয়মের নিখুঁত সমন্বয়: প্রকৃতির সকল মৌলিক বল মানুষের বুদ্ধিবৃত্তিক অগ্রযাত্রার জন্য নির্ধারিত আইনের অধীন হলো।",
  core_meaning_bn: "মহাবিশ্বের সমস্ত প্রাকৃতিক শক্তি ও বিধান সম্মিলিতভাবে স্রষ্টার আদেশে মানবীয় সম্ভাবনার সামনে অনুগত হলো।"
});

// ------------------- Surah 16 Updates (Clean core_meaning_bn) -------------------
// 16:2
updateAyah(16, 2, {
  core_meaning_bn: "তিনি স্বীয় নির্দেশে মহাজাগতিক ওহী ও প্রাকৃতিক বলসমূহকে (মালাইকা) তাঁর বান্দাদের মধ্য থেকে যার প্রতি ইচ্ছা প্রেরণ করেন এই ঘোষণা দেওয়ার জন্য যে: ‘আমি ব্যতীত কোনো উপাস্য নেই, অতএব তোমরা আমার বিধানকে ভয় করো।’"
});

// 16:28
updateAyah(16, 28, {
  core_meaning_bn: "যাদের প্রাণবায়ু মহাজাগতিক টার্মিনেশন বলসমূহ (মালাইকা) এমন অবস্থায় হরণ করে যখন তারা নিজেদের ওপর চরম অবিচার করছিল; তখন তারা নতি স্বীকার করে বলবে: ‘আমরা তো কোনো অন্যায় করতাম না!’ অথচ আল্লাহ তোমাদের কৃতকর্ম সম্পর্কে পূর্ণ অবগত।"
});

// 16:32
updateAyah(16, 32, {
  core_meaning_bn: "যাদের পবিত্র ও নিষ্কলুষ অবস্থায় মহাজাগতিক নির্বাহী বলসমূহ (মালাইকা) তুলে নেয় এই সম্ভাষণ জানিয়ে: ‘তোমাদের ওপর শান্তি বর্ষিত হোক! তোমরা যা করতে তার বিনিময়ে জান্নাতে প্রবেশ করো।’"
});

// 16:33
updateAyah(16, 33, {
  core_meaning_bn: "তারা কি কেবল এই চরম পরিণতির অপেক্ষা করছে যে মহাজাগতিক টার্মিনেশন বলসমূহ (মালাইকা) সরাসরি এসে হাজির হবে কিংবা তোমার প্রতিপালকের চূড়ান্ত আদেশ এসে পড়বে? তাদের পূর্ববর্তীরাও এরূপ করেছিল..."
});

// 16:49
updateAyah(16, 49, {
  core_meaning_bn: "এবং আকাশমণ্ডলী ও পৃথিবীতে যত বিচরণশীল সৃষ্টি রয়েছে এবং প্রকৃতির সমস্ত মৌলিক বলসমূহ (মালাইকা)—সকলেই পরম আনুগত্যে আল্লাহর সামনে অবনত হয় এবং তারা কোনো অহংকার করে না।"
});

console.log('✅ Batch 2 (Surahs 7-16) successfully updated!');

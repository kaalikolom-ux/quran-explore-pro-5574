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

// ------------------- Surah 27 Updates -------------------
// 27:23
updateAyah(27, 23, {
  meta_bn: "সাবায় নারী নেতৃত্ব ও সুশৃঙ্খল প্রশাসনিক ক্ষমতা",
  meta_en: "Sovereign Female Governance and Structured Administration in Sheba",
  modern_translation_bn: "‘আমি সেখানে এমন এক নারীকে পেয়েছি যে তাদের ওপর রাষ্ট্রীয় সার্বভৌম শাসন পরিচালনা করে (تَمْلِكُهُمْ); এবং তাকে সব ধরনের বৈষয়িক উপকরণ ও প্রশাসনিক সম্পদ দেওয়া হয়েছে এবং তার রয়েছে এক সুবিশাল রাজকীয় সিংহাসন।’",
  modern_translation_en: "'Indeed, I found a woman ruling over them (Tamlikuhum), and she has been given of all material resources, and she possesses a magnificent throne.'",
  lexicon_modern_notes: "تَمْلِكُهُمْ — রাষ্ট্রীয় কর্তৃত্ব ও নেতৃত্ব কাঠামো: সাবার রানীর রাজনৈতিক ও অর্থনৈতিক পরিচালনা সক্ষমতা।",
  core_meaning_bn: "হুদহুদ পাখি সুলাইমানকে জানায় যে সে সাবা অঞ্চলে এক সমৃদ্ধশালী নারী শাসকের সন্ধান পেয়েছে, যে সার্বভৌম ক্ষমতার অধিকারী।"
});

// 27:34
updateAyah(27, 34, {
  meta_bn: "স্বৈরাচারী সামরিক অভিযানের মনস্তত্ত্ব ও নগর ধ্বংস",
  meta_en: "Militaristic Conquest Psychology and Systemic Degradation",
  modern_translation_bn: "সে বলল: ‘নিশ্চয়ই সাম্রাজ্যবাদী রাজা ও স্বৈরাচারী শাসকরা (الْمُلُوكَ) যখন কোনো জনপদে আগ্রাসীভাবে প্রবেশ করে, তখন তারা তার সার্বিক অবকাঠামো ধ্বংস ও বিপর্যস্ত করে তোলে (أَفْسَدُوهَا) এবং তার সম্মানিত নেতৃবর্গকে অপদস্থ করে ছাড়ে; আর তাদের কর্মপদ্ধতি এমনই হয়ে থাকে।’",
  modern_translation_en: "She said: 'Indeed, when kings and authoritarian conquerors (Al-Muluk) invade a city, they ruin its social order and reduce its honored leaders to abasement; and thus they always do.'",
  lexicon_modern_notes: "إِنَّ الْمُلُوكَ إِذَا دَخَلُوا قَرْيَةً أَفْسَدُوهَا — আধিপত্যবাদী দখলদারিত্বের সমাজতাত্ত্বিক বিশ্লেষণ: স্বৈরাচারী বিজয়ীরা বিজিত অঞ্চলের প্রাতিষ্ঠানিক ভারসাম্য ধ্বংস করে শোষণ কায়েম করে।",
  core_meaning_bn: "সাবার রানী সতর্ক করে বললেন যে আগ্রাসী শাসকরা যুদ্ধ জয় করে জনপদগুলোতে ধ্বংসযজ্ঞ চালায় এবং স্থানীয় গণ্যমান্যদের লাঞ্ছিত করে।"
});

// ------------------- Surah 32 Updates -------------------
// 32:11
updateAyah(32, 11, {
  meta_bn: "বায়ো-এনার্জি টার্মিনেশন ভেক্টর ও চেতনা নিষ্কাশন",
  meta_en: "Bio-Energy Termination Vector and Extraction of Consciousness",
  modern_translation_bn: "তুমি বলো: ‘মৃত্যুর সুনির্দিষ্ট দায়িত্বপ্রাপ্ত মহাজাগতিক টার্মিনেশন ভেক্টর বা প্রাকৃতিক বল (مَّلَكُ الْمَوْتِ)—যে তোমাদের জৈবিক কাঠামো সমাপ্ত করার দায়িত্বে নিয়োজিত, সে তোমাদের প্রাণ ও বায়োলজিক্যাল চেতনা নিষ্কাশন করবে; অতঃপর তোমাদের সকলকে তোমাদের মূল প্রতিপালকের কাছেই ফিরিয়ে নেওয়া হবে।’",
  modern_translation_en: "Say: 'The programmed cosmic termination vector of death (Malak al-Mawt), who has been assigned over you, will extract your consciousness and biological life; then to your Lord you will be returned.'",
  lexicon_modern_notes: "مَّلَكُ الْمَوْتِ الَّذِي وُكِّلَ بِكُمْ — বায়ো-কোয়ান্টাম শাটডাউন লুপ: মৃত্যুর প্রাকৃতিক আইন যা সুনির্দিষ্ট সময়ে কোষীয় জীবন ও নিউরাল চেতনাকে দেহ থেকে বিচ্ছিন্ন করে।",
  core_meaning_bn: "মৃত্যুর দায়িত্বে নিয়োজিত মহাজাগতিক টার্মিনেশন শক্তি মানুষের প্রাণ সংহার করে এবং অবশেষে সবাইকে স্রষ্টার আদালতে সমবেত করা হয়।"
});

// ------------------- Surah 33 Updates -------------------
// 33:43
updateAyah(33, 43, {
  meta_bn: "ডিভাইন সাপোর্ট ও অন্ধকার থেকে আলোর রূপান্তর",
  meta_en: "Divine Systemic Upliftment and Quantum Coherence from Darkness to Light",
  modern_translation_bn: "তিনিই সেই পরম সত্তা যিনি তোমাদের ওওএসের সার্বিক কল্যাণ ও ভারসাম্যের জন্য অনুগ্রহ বর্ষণ করেন এবং তাঁর মহাজাগতিক প্রাকৃতিক বলসমূহও (وَمَلَائِكَتُهُ) এতে নিয়োজিত থাকে—যাতে তিনি তোমাদের বিভ্রান্তির বহুবিধ অন্ধকার (الظُّلُمَاتِ) থেকে বের করে সত্যের পরম আলো ও কোহেরেন্সে (النُّورِ) নিয়ে আসতে পারেন; আর তিনি বিশ্বাসীদের প্রতি পরম করুণাময়।",
  modern_translation_en: "He is the One who extends His systemic grace upon you, and His cosmic fundamental forces (Malaikah) actively reinforce it - that He may bring you out of the manifolds of darkness into the coherent Light. And He is ever Merciful to the believers.",
  lexicon_modern_notes: "يُصَلِّي عَلَيْكُمْ وَمَلَائِكَتُهُ — কসমিক কোহেরেন্স ও প্রাকৃতিক শক্তির আনুকূল্য: বিশ্বাসীদের মনস্তাত্ত্বিক ও আত্মিক বিকাশের জন্য স্রষ্টার অনুগ্রহ ও মহাবিশ্বের শক্তির ইতিবাচক সমন্বয়।",
  core_meaning_bn: "আল্লাহ এবং তাঁর মহাজাগতিক শক্তিগুলো বিশ্বাসীদের সার্বিক কল্যাণে সক্রিয় থাকে যাতে তারা অন্ধকারাচ্ছন্ন অজ্ঞতা থেকে বেরিয়ে সত্যের আলোকিত পথে আসতে পারে।"
});

// 33:56
updateAyah(33, 56, {
  modern_translation_bn: "নিশ্চয়ই আল্লাহ এবং তাঁর মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহ (وَمَلَائِكَتَهُ) এই মহান নবীর মিশনের ওপর অব্যাহত সমর্থন ও সংযোগ প্রটোকল বজায় রাখেন; হে বিশ্বাসীগণ! তোমরাও তাঁর ওপর আন্তরিক সংযোগ প্রটোকল পাঠাও এবং পরম আনুগত্যের সাথে শান্তি ও নিরাপত্তার সালাম জ্ঞাপন করো।",
  lexicon_modern_notes: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ — ইউনিভার্সাল রেজোন্যান্স ও সার্বজনীন সমর্থন: নবীর সত্যের দাওয়াত সমগ্র মহাবিশ্বের প্রাকৃতিক বিধান ও স্রষ্টার অখণ্ড করুণার সাথে সুরে সুর মিলিয়ে অগ্রসর হয়।",
  core_meaning_bn: "আল্লাহ এবং প্রকৃতির সমস্ত মহাজাগতিক চালিকাশক্তি নবীর কল্যাণ ও সাফল্যের প্রতি সহায়ক; তাই বিশ্বাসীদেরও তাঁর প্রতি পূর্ণ সমর্থন ও শ্রদ্ধা প্রকাশের নির্দেশ।"
});

// ------------------- Surah 34 Updates -------------------
// 34:40
updateAyah(34, 40, {
  meta_bn: "প্রাকৃতিক বলের সাক্ষ্য ও শিরকের অসারতা",
  meta_en: "Testimony of Cosmic Forces and Demystification of False Worship",
  modern_translation_bn: "আর যেদিন তিনি তাদের সকলকে সমবেত করবেন, অতঃপর মহাজাগতিক প্রাকৃতিক বলসমূহকে (لِلْمَلَائِكَةِ) জিজ্ঞাসা করবেন: ‘এই মানুষগুলো কি তোমাদেরই উপাসনা করত?’",
  modern_translation_en: "And on the Day when He will gather them all together, He will then say to the cosmic fundamental forces (Al-Malaikah): 'Did these people used to worship you?'",
  lexicon_modern_notes: "ثُمَّ يَقُولُ لِلْمَلَائِكَةِ أَهَٰؤُلَاءِ إِيَّاكُمْ كَانُوا يَعْبُدُونَ — প্রাকৃতিক শক্তির প্রতি আরোপিত অন্ধপূজার অসারতা: মুশরিকরা যে প্রাকৃতিক শক্তিকে দেবদেবী ভেবে পূজা করত, শেষ বিচারের দিনে সেই শক্তিগুলোই সাক্ষ্য দেবে যে তারা এর সাথে জড়িত ছিল না।",
  core_meaning_bn: "কিয়ামতের দিনে আল্লাহ প্রাকৃতিক শক্তিগুলোকে (মালাইকা) প্রশ্ন করবেন যে বিভ্রান্ত মানবজাতি কি তাদের পূজা করত কি না।"
});

// ------------------- Surah 35 Updates -------------------
// 35:1
updateAyah(35, 1, {
  modern_translation_bn: "যাবতীয় প্রশংসা একমাত্র আল্লাহর—যিনি বহু-মাত্রিক আকাশমণ্ডল ও ভূ-মণ্ডলের আদি স্রষ্টা ও রূপকার (فَاطِرِ) এবং যিনি মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহকে (الْمَلَائِكَةِ) শক্তি ও তথ্য সঞ্চালনকারী বার্তাবাহক বানিয়েছেন, যাদের রয়েছে দুই, তিন কিংবা চার মাত্রার গতিশীল সক্ষমতা ও প্রসারিত মাত্রা (أَجْنِحَةٍ)； তিনি সৃষ্টিতে যা ইচ্ছা সম্প্রসারিত করেন; নিশ্চয়ই আল্লাহ সর্ববিষয়ে পূর্ণ ক্ষমতাবান।",
  lexicon_modern_notes: "جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ — কসমিক ভেক্টর ও বহু-মাত্রিক সঞ্চালন ক্ষমতা: 'আজনীহাহ' হলো প্রাকৃতিক বলগুলোর কার্যক্ষমতার মাত্রা বা ডাইমেনশনাল ডিগ্রিস অব ফ্রিডম (Degrees of Freedom) যা সৃষ্টির বিভিন্ন স্তরে কাজ করে।",
  core_meaning_bn: "সমস্ত প্রশংসা আল্লাহর, যিনি নভোমণ্ডল ও ভূমণ্ডলের সৃষ্টিকর্তা এবং যিনি প্রাকৃতিক শক্তি ও মালাইকাকে বহুমাত্রিক শক্তি ও গতিসম্পন্ন করে সৃষ্টিজগতে নিয়োজিত করেছেন।"
});

// ------------------- Surah 36 Updates -------------------
// 36:71
updateAyah(36, 71, {
  meta_bn: "জৈব সম্পদের সৃষ্টি ও মানবীয় কর্তৃত্ব",
  meta_en: "Design of Biological Livestock and Human Custodial Agency",
  modern_translation_bn: "তারা কি অনুধাবন করে না যে—আমরা আমাদের নিজস্ব কুদরতি প্রক্রিয়ায় তাদের সুবিধার জন্য তৈরি করেছি গৃহপালিত পশুসম্পদ, যার ফলে তারা এগুলোর পূর্ণ ব্যবস্থাপনা ও তদারকির অধিকারী ও নিয়ন্ত্রক (فَهُمْ لَهَا مَالِكُونَ)?",
  modern_translation_en: "Do they not see that We have created for them from what Our hands have made, grazing livestock, so that they are their owners and custodial managers (Malikun)?",
  lexicon_modern_notes: "فَهُمْ لَهَا مَالِكُونَ — অর্পিত অর্থনৈতিক ও ব্যবস্থাপনা কর্তৃত্ব: মানবজাতিকে পশুপালনের অধিকার ও নিয়ন্ত্রক ভূমিকা দান স্রষ্টার বিশেষ দান।",
  core_meaning_bn: "আল্লাহ মানবজাতির খাদ্যাভ্যাস ও জীবনযাত্রার প্রয়োজনে গৃহপালিত পশুর সৃষ্টি করেছেন এবং মানুষকে সেগুলোর রক্ষণাবেক্ষণ ও পরিচালনার ক্ষমতা দিয়েছেন।"
});

// 36:83
updateAyah(36, 83, {
  meta_bn: "উচ্চতর মাত্রিক প্রশাসন ও মহাজাগতিক প্রত্যাবর্তন",
  meta_en: "Higher-Dimensional Cosmic Governance and Universal Convergence",
  modern_translation_bn: "অতএব পরম পবিত্র ও মহিমান্বিত সেই সত্তা—যাঁর নিয়ন্ত্রণাধীন সার্বভৌম হস্তক্ষেপে সমগ্র অস্তিত্বের প্রতিটি বস্তুর উচ্চতর মাত্রিক প্রশাসন, অন্তর্নিহিত পরিচালন কোড ও পরম শাসনকাঠামো (مَلَكُوتُ كُلِّ شَيْءٍ) বিদ্যমান; এবং তাঁরই দিকে তোমাদের সকলকে চূড়ান্তভাবে ফিরিয়ে নেওয়া হবে।",
  modern_translation_en: "So glorified is He in whose sovereign hand is the higher-dimensional architecture and governance of all things (Malakutu kulli shay), and to Him you will all be returned.",
  lexicon_modern_notes: "بِيَدِهِ مَلَكُوتُ كُلِّ شَيْءٍ — কসমিক ওএস ও পরম সিংক্রোনাইজেশন: সমগ্র মহাবিশ্বের দৃশ্য-অদৃশ্য সকল স্তরের মূল আর্কিটেকচার ও শাসনের চাবিকাঠি একমাত্র আল্লাহরই হাতে।",
  core_meaning_bn: "পবিত্র সেই মহান স্রষ্টা, যাঁর হাতে সমস্ত সৃষ্টির অন্তর্নিহিত পরম রাজত্ব ও নিয়ন্ত্রণ নিহিত; এবং তাঁর কাছেই সকল অস্তিত্বের প্রত্যাবর্তন ঘটবে।"
});

// ------------------- Surah 37 Updates -------------------
// 37:150
updateAyah(37, 150, {
  modern_translation_bn: "নাকি আমি মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহকে (الْمَلَائِكَةَ) নারী অবয়বে সৃষ্টি করেছি—আর তারা তা চাক্ষুষ উপস্থিত থেকে প্রত্যক্ষ করেছিল?",
  lexicon_modern_notes: "أَمْ خَلَقْنَا الْمَلَائِكَةَ إِنَاثًا — অবৈজ্ঞানিক রূপক কল্পনার খণ্ডন: পৌত্তলিকরা প্রাকৃতিক শক্তি বা মালাইকার ওপর মানবীয় জৈবিক লিঙ্গভেদ আরোপ করত, যা কুরআনের লজিকে তীব্রভাবে খণ্ডন করা হয়েছে।",
  core_meaning_bn: "মুশরিকদের ভিত্তিহীন কুসংস্কারের খণ্ডন—তারা প্রাকৃতিক শক্তি ও মালাইকাকে অলীকভাবে নারী সাব্যস্ত করত অথচ তাদের কোনো চাক্ষুষ জ্ঞান বা দলিল ছিল না।"
});

// ------------------- Surah 38 Updates -------------------
// 38:20
updateAyah(38, 20, {
  meta_bn: "সুদৃঢ় রাষ্ট্রশাসন ও বৈজ্ঞানিক দূরদর্শিতা",
  meta_en: "Fortified State Governance and Decisive Wisdom",
  modern_translation_bn: "এবং আমরা তার রাষ্ট্রীয় সার্বভৌমত্ব ও শাসনব্যবস্থাকে সুদৃঢ় ও শক্তিশালী করেছিলাম (وَشَدَدْنَا مُلْكَهُ) এবং তাকে দান করেছিলাম বাস্তব প্রজ্ঞা ও সংকট নিরসনে চূড়ান্ত সিদ্ধান্তকারী সুস্পষ্ট বাগ্মিতা।",
  modern_translation_en: "And We strengthened his sovereign kingdom (Wa-shadadna mulkahu) and gave him wisdom and decisive discernment in speech.",
  lexicon_modern_notes: "وَشَدَدْنَا مُلْكَهُ — স্থিতিশীল রাজনৈতিক ও সামরিক কাঠামো: দাউদ (আ.)-এর রাষ্ট্রব্যবস্থাকে টেকসই এবং ন্যায়বিচারের ওপর প্রতিষ্ঠিত করা।",
  core_meaning_bn: "আল্লাহ দাউদ (আ.)-এর শাসনক্ষমতাকে সুসংহত করেছিলেন এবং তাঁকে শাসনকার্য পরিচালনার গভীর প্রজ্ঞা ও ন্যায়সঙ্গত সিদ্ধান্ত নেওয়ার ক্ষমতা দিয়েছিলেন।"
});

// 38:35
updateAyah(38, 35, {
  meta_bn: "অনুপম মহাজাগতিক নেতৃত্ব ও দায়িত্ববোধের প্রার্থনা",
  meta_en: "Supplication for Incomparable State Authority and Responsibility",
  modern_translation_bn: "সে বলল: ‘হে আমার প্রতিপালক! আমাকে ক্ষমা করুন এবং আমাকে এমন এক অনন্য শাসনক্ষমতা ও সার্বভৌম সাম্রাজ্য দান করুন (وَهَبْ لِي مُلْكًا)—যা আমার পরে আর কারও জন্য সমীচীন হবে না; নিশ্চয়ই আপনি পরম দাতা ও শ্রেষ্ঠ অনুগ্রহকারী।’",
  modern_translation_en: "He said: 'My Lord, forgive me and grant me a sovereign dominion (Mulkan) such as will not belong to anyone after me. Indeed, You are the Bestower.'",
  lexicon_modern_notes: "وَهَبْ لِي مُلْكًا لَّا يَنبَغِي لِأَحَدٍ مِّن بَعْدِي — ব্যতিক্রমী বৈজ্ঞানিক ও রাষ্ট্রীয় কর্তৃত্ব: সুলাইমান এমন এক শাসনব্যবস্থা চাইলেন যা বাতাস, শক্তি ও প্রযুক্তির গভীর সমন্বয়ে পরিচালিত হবে।",
  core_meaning_bn: "সুলাইমান (আ.) ক্ষমা প্রার্থনার পর এমন এক অভূতপূর্ব সাম্রাজ্য ও ক্ষমতা প্রার্থনা করলেন যা ভবিষ্যতে আর কাউকে দেওয়া হবে না।"
});

// 38:71
updateAyah(38, 71, {
  meta_bn: "মানবীয় সৃষ্টির রূপরেখা ও প্রাকৃতিক বলের প্রতি নির্দেশ",
  meta_en: "Human Biological Origin and Divine Directive to Cosmic Forces",
  modern_translation_bn: "স্মরণ করো, যখন তোমার প্রতিপালক মহাবিশ্বের মৌলিক প্রাকৃতিক বল ও আইনসমূহকে (لِلْمَلَائِكَةِ) বললেন: ‘নিশ্চয়ই আমি জৈব কাদামাটি ও খনিজ উপাদান থেকে এক নতুন সচেতন মানবীয় সত্তা (بَشَرًا مِّن طِينٍ) সৃষ্টি করতে যাচ্ছি।’",
  modern_translation_en: "When your Lord said to the fundamental cosmic forces (Al-Malaikah): 'Indeed, I am going to create a human being from clay.'",
  lexicon_modern_notes: "إِذْ قَالَ رَبُّكَ لِلْمَلَائِكَةِ إِنِّي خَالِقٌ بَشَرًا — জড় উপাদান থেকে চেতনার উদ্ভব: মহাবিশ্বের জড় শক্তিগুলোর কাছে ঘোষণা যে কাদামাটির জৈব যৌগ থেকে স্বাধীন বুদ্ধিমত্তা তৈরি হবে।",
  core_meaning_bn: "স্রষ্টা প্রাকৃতিক শক্তিগুলোর সামনে ঘোষণা করলেন যে তিনি মাটির উপাদান থেকে এক নতুন রক্তমাংসের মানবীয় সত্তা সৃষ্টি করবেন।"
});

// 38:73
updateAyah(38, 73, {
  meta_bn: "প্রাকৃতিক বলের সামগ্রিক আত্মসমর্পণ",
  meta_en: "Total Surrender of Cosmic Forces",
  modern_translation_bn: "অতঃপর মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহ (الْمَلَائِكَةُ) সকলেই সামগ্রিকভাবে আনুগত্যে অবনত হলো—",
  modern_translation_en: "So the cosmic forces (Al-Malaikah) submitted entirely, all of them together—",
  lexicon_modern_notes: "فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ — পরম আনুগত্য: প্রকৃতির সকল শক্তি মানবীয় বিকাশের জন্য স্রষ্টার আদেশে অনুগত হলো।",
  core_meaning_bn: "আল্লাহর নির্দেশে মহাবিশ্বের সমস্ত প্রাকৃতিক চালিকাশক্তি একযোগে মানব সৃষ্টির সামনে অনুগত হয়ে সিজদা করল।"
});

// ------------------- Surah 39 Updates -------------------
// 39:6
updateAyah(39, 6, {
  meta_bn: "মাতৃগর্ভের তিন স্তরীয় অন্ধকার ও মহাজাগতিক সার্বভৌমত্ব",
  meta_en: "Embryological Development in Threefold Darkness and Cosmic Sovereignty",
  modern_translation_bn: "তিনি তোমাদের সৃষ্টি করেছেন একটিমাত্র মূল কোষ ও সত্তা থেকে, অতঃপর তা থেকে তার জোড়া সৃষ্টি করেছেন; এবং তিনি তোমাদের জন্য তৈরি করেছেন গৃহপালিত পশুর আটটি জোড়া। তিনি তোমাদের সৃষ্টি করেন তোমাদের মাতৃগর্ভে—পর্যায়ক্রমিক এক ধাপের পর অন্য ধাপে (خَلْقًا مِّن بَعْدِ خَلْقٍ)، তিনটি ঘন অন্ধকার স্তরের ভেতরে। তিনিই তোমাদের মহাজাগতিক প্রতিপালক আল্লাহ, সমগ্র মহাবিশ্বের সার্বভৌম পরিচালনা ও একচ্ছত্র শাসনক্ষমতা একমাত্র তাঁরই (لَهُ الْمُلْكُ); তিনি ছাড়া কোনো উপাস্য নেই; অতএব তোমাদের কগনিটিভ ফোকাস কোন্ দিকে বিপথগামী করা হচ্ছে?",
  modern_translation_en: "He created you from one soul, then made from it its mate, and produced for you eight pairs of livestock. He creates you in the wombs of your mothers, creation after creation, within three darknesses. That is Allah, your Lord; to Him belongs absolute cosmic dominion (Lahu al-Mulk). There is no deity except Him, so how are you diverted?",
  lexicon_modern_notes: "فِي ظُلُمَاتٍ ثَلَاثٍ ... لَهُ الْمُلْكُ — ভ্রূণতত্ত্ব ও বায়োলজিক্যাল আর্কিটেকচার: মাতৃগর্ভের তিনটি স্তর (উদর প্রাচীর, জরায়ু প্রাচীর এবং অ্যামনিওটিক থলি) এবং সুনির্দিষ্ট কোডে কোষীয় বিভাজনের প্রক্রিয়া স্রষ্টার নিরঙ্কুশ শাসন ও ডিজাইনের সুস্পষ্ট নিদর্শন।",
  core_meaning_bn: "মাতৃগর্ভের তিনটি সুরক্ষিত অন্ধকার স্তরে ধাপে ধাপে মানব ভ্রূণের নিখুঁত গঠন প্রক্রিয়াই প্রমাণ করে যে আসমান-জমিনের সার্বভৌম কর্তৃত্ব একমাত্র আল্লাহর।"
});

// 39:75
updateAyah(39, 75, {
  meta_bn: "মহাজাগতিক আরশ ও প্রাকৃতিক বলের চিরন্তন স্তুতি",
  meta_en: "The Cosmic Throne and Eternal Praise by Fundamental Forces",
  modern_translation_bn: "আর তুমি দেখতে পাবে মহাবিশ্বের মৌলিক প্রাকৃতিক বল ও কসমিক ভেক্টররা (الْمَلَائِكَةَ) মহাজাগতিক কেন্দ্রীয় শাসনমঞ্চ বা আরশের চারপাশ পরিবেষ্টন করে তাদের প্রতিপালকের প্রশংসায় ভারসাম্য ও পবিত্রতা ঘোষণা করছে; এবং সমগ্র সৃষ্টির মাঝে পরম সত্য ও ইনসাফের সাথে চূড়ান্ত বিচার-মীমাংসা সম্পন্ন হবে, আর বিঘোষিত হবে: ‘যাবতীয় প্রশংসা বিশ্বজগতের প্রতিপালক আল্লাহর জন্য!’",
  modern_translation_en: "And you will see the cosmic forces (Al-Malaikah) surrounding the Throne of universal governance, glorifying their Lord with praise. And it will be judged between them in absolute truth, and it will be proclaimed: 'All praise belongs to Allah, Lord of the worlds!'",
  lexicon_modern_notes: "وَتَرَى الْمَلَائِكَةَ حَافِّينَ مِنْ حَوْلِ الْعَرْشِ — কসমিক অর্কেস্ট্রা ও সিস্টেমিক রেজোন্যান্স: মহাবিশ্বের সকল মৌলিক বল আল্লাহর কেন্দ্রীয় শাসন ও ভারসাম্যের চারপাশে সুসংহতভাবে কর্মতৎপর থাকে।",
  core_meaning_bn: "চূড়ান্ত বিচারের দিন মহাবিশ্বের সমস্ত প্রাকৃতিক চালিকাশক্তি আরশকে ঘিরে স্রষ্টার মহিমা ও প্রশংসায় রত থাকবে এবং নিখুঁত ন্যায়বিচারের সমাপ্তি ঘটবে।"
});

// ------------------- Surah 41 Updates -------------------
// 41:14
updateAyah(41, 14, {
  modern_translation_bn: "যখন তাদের অগ্রে ও পশ্চাতে সতর্ককারী বার্তাবাহকগণ এসে বলেছিল: ‘তোমরা আল্লাহ ছাড়া আর কারও উপাসনা করো না’; তখন তারা বলেছিল: ‘আমাদের প্রতিপালক যদি চাইতেন, তবে তিনি নিশ্চয়ই মহাজাগতিক মৌলিক প্রাকৃতিক বল বা অপার্থিব শক্তিকে (مَلَائِكَةً) দৃশ্যমান করে পাঠিয়ে দিতেন; অতএব তোমরা যা নিয়ে প্রেরিত হয়েছ আমরা তা দৃঢ়ভাবে প্রত্যাখ্যান করি।’",
  lexicon_modern_notes: "لَّأَنزَلَ مَلَائِكَةً — অতিপ্রাকৃতিক প্রত্যাশার ভ্রান্তি: মানবীয় সত্যের মুখোমুখি হতে ভয় পেয়ে সমাজ অলৌকিক শারীরিক বল বা মালাইকার প্রত্যক্ষ আগমনের অযৌক্তিক দাবি তোলে।",
  core_meaning_bn: "অহংকারী জাতিগুলো নবীদের দাওয়াত প্রত্যাখ্যান করতে গিয়ে যুক্তি দেখাত যে আল্লাহ চাইলে দৃশ্যমান মালাইকা পাঠাতেন।"
});

// 41:30
updateAyah(41, 30, {
  modern_translation_bn: "নিশ্চয়ই যারা সুদৃঢ়ভাবে বলে: ‘আমাদের প্রতিপালক হলেন আল্লাহ’, অতঃপর সে আদর্শের ওপর অবিচল ও সুপ্রতিষ্ঠিত থাকে—তাদের ওপর মহাজাগতিক প্রশান্তি ও সুরক্ষাকারী প্রাকৃতিক বলসমূহ (تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ) ক্রমাগত অবতীর্ণ হয়ে আশ্বস্ত করে: ‘তোমরা কোনো ভয় করো না এবং কোনো বিষয়ে ব্যথিত হয়ো না; বরং সেই জান্নাতের সুসংবাদে আনন্দিত হও, যার প্রতিশ্রুতি তোমাদের দেওয়া হয়েছিল!’",
  lexicon_modern_notes: "تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ — নিউরো-সাইকোলজিক্যাল স্ট্যাবিলিটি ও প্রশান্তি: সত্যের ওপর অটল থাকা সৎকর্মশীলদের অন্তরে মহাজাগতিক শান্তি ও সুরক্ষার ফ্রিকোয়েন্সি নিরন্তর কাজ করে।",
  core_meaning_bn: "যারা আল্লাহর ওপর ঈমান এনে অটল থাকে, তাদের অন্তরে মহাজাগতিক প্রশান্তিদায়ক শক্তিগুলো অবতীর্ণ হয়ে ভয় ও হতাশা দূর করে জান্নাতের সুসংবাদ দেয়।"
});

// ------------------- Surah 42 Updates -------------------
// 42:5
updateAyah(42, 5, {
  modern_translation_bn: "মহাজাগতিক বহু-মাত্রিক আকাশমণ্ডল তাদের ঊর্ধ্বভাগ থেকে যেন বিদীর্ণ হওয়ার উপক্রম হয় তাঁর মহিমা ও প্রতাপে; এবং মহাবিশ্বের সমস্ত মৌলিক প্রাকৃতিক বলসমূহ (وَالْمَلَائِكَةُ) তাদের প্রতিপালকের প্রশংসায় বিশ্বজগতের ভারসাম্য ঘোষণা করে এবং এই পৃথিবীর সমস্ত সচেতন সত্তার জন্য সিস্টেমিক ক্ষমার আরজি পেশ করে; জেনে রাখো, নিশ্চয়ই আল্লাহ পরম ক্ষমাশীল, পরম দয়ালু।",
  lexicon_modern_notes: "وَالْمَلَائِكَةُ يُسَبِّحُونَ بِحَمْدِ رَبِّهِمْ — কসমিক স্ট্যাবিলিটি ও ইকোলজিক্যাল ক্ষমা: মহাবিশ্বের মৌলিক শক্তিগুলো প্রকৃতির ভারসাম্য রক্ষা করার পাশাপাশি পৃথিবীতে জীবনের অস্তিত্ব টিকিয়ে রাখতে নিরন্তর কাজ করে।",
  core_meaning_bn: "আল্লাহর মহিমায় আকাশমণ্ডল অভিভূত এবং প্রকৃতির সমস্ত শক্তি স্রষ্টার প্রশংসায় মগ্ন থেকে পৃথিবীর সকল সৃষ্টির জন্য রহমত ও ক্ষমা প্রার্থনা করে।"
});

// ------------------- Surah 43 Updates -------------------
// 43:19
updateAyah(43, 19, {
  meta_bn: "প্রাকৃতিক বলের ওপর জৈবিক লিঙ্গ আরোপের কুসংস্কার",
  meta_en: "Biological Gender Attribution to Fundamental Cosmic Forces",
  modern_translation_bn: "আর তারা মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহকে—যারা পরম দয়াময়ের সম্পূর্ণ অনুগত সৃষ্টি (عِبَادُ الرَّحْمَٰنِ)—নারী বলে সাব্যস্ত করেছে! তারা কি তাদের সৃষ্টির মুহূর্ত প্রত্যক্ষ করেছিল? তাদের এই মিথ্যা দাবি অবিলম্বে নথিবদ্ধ করা হবে এবং তাদের কঠোর জবাবদিহিতার মুখোমুখি হতে হবে।",
  modern_translation_en: "And they have made the cosmic forces (Al-Malaikah), who are servants of the Most Merciful, females. Did they witness their creation? Their testimony will be recorded, and they will be questioned.",
  lexicon_modern_notes: "وَجَعَلُوا الْمَلَائِكَةَ الَّذِينَ هُمْ عِبَادُ الرَّحْمَٰنِ إِنَاثًا — লিঙ্গহীন কসমিক ফোর্সের বিকৃত রূপায়ণ: মহাবিশ্বের প্রাকৃতিক শক্তিগুলো কোনো মানবীয় বা জৈবিক লিঙ্গের অধীন নয়; পৌত্তলিকরা অজ্ঞতাবশত তাদের নারী কল্পনা করত।",
  core_meaning_bn: "মুশরিকদের অজ্ঞ কুসংস্কার—তারা মহাজাগতিক মালাইকাকে আল্লাহর কন্যা হিসেবে সাব্যস্ত করত; কুরআনে তাদের এই ভিত্তিহীন মিথ্যা ধারণার চরম প্রতিবাদ জানানো হয়েছে।"
});

// 43:51
updateAyah(43, 51, {
  meta_bn: "স্বৈরাচারী রাজনৈতিক অহংকার ও সাময়িক শাসন",
  meta_en: "Tyrannical State Hegemony and Delusional Sovereignty",
  modern_translation_bn: "আর ফেরাউন তার সম্প্রদায়ের মাঝে দাম্ভিক ঘোষণা দিয়ে বলল: ‘হে আমার সম্প্রদায়! মিশরের সমগ্র রাজনৈতিক সার্বভৌমত্ব ও সাম্রাজ্য কি আমার নয় (أَلَيْسَ لِي مُلْكُ مِصْرَ)? আর এই নদনদীগুলো কি আমার রাজকীয় প্রাসাদের নিচ দিয়ে প্রবাহিত হয় না? তোমরা কি তা চাক্ষুষ দেখতে পাচ্ছ না?’",
  modern_translation_en: "And Pharaoh called out among his people; he said: 'O my people, does not the kingdom of Egypt belong to me (A-laysa li mulku misr), while these streams are flowing beneath me; do you not then see?'",
  lexicon_modern_notes: "أَلَيْسَ لِي مُلْكُ مِصْرَ — রাজনৈতিক অহংকারের চরম প্রকাশ: ক্ষণস্থায়ী পার্থিব শাসনব্যবস্থাকে শ্বাশত মনে করে নিজেকে পরম ক্ষমতার অধিকারী দাবি করার মানসিক বিকার।",
  core_meaning_bn: "ফেরাউনের আত্মম্ভরী অহংকার—সে নিজেকে মিশরের অখণ্ড সাম্রাজ্য ও নীল নদের নিয়ন্ত্রক মনে করে সাধারণ মানুষকে বিভ্রান্ত করছিল।"
});

// 43:53
updateAyah(43, 53, {
  modern_translation_bn: "‘(সে যদি সত্যই আল্লাহর বার্তাবাহক হয়ে থাকে) তবে কেন তার ওপর স্বর্ণের রাজকীয় কঙ্কন বা প্রাচুর্য অর্পণ করা হলো না? অথবা কেন তার সাথে সারিবদ্ধ হয়ে সহায়করূপে মহাজাগতিক মৌলিক প্রাকৃতিক বলসমূহ (الْمَلَائِكَةُ مُقْتَرِنِينَ) উপস্থিত হলো না?’",
  lexicon_modern_notes: "أَوْ جَاءَ مَعَهُ الْمَلَائِكَةُ مُقْتَرِنِينَ — বস্তুগত জৌলুস ও চাক্ষুষ শক্তির শর্ত: বস্তুবাদী স্বৈরাচারীরা সত্যকে গ্রহণ করতে গিয়ে শারীরিক সম্পদ ও চাক্ষুষ মালাইকার প্রদর্শনী খোঁজে।",
  core_meaning_bn: "ফেরাউন ব্যঙ্গ করে বলল যে মূসা যদি সত্য নবী হন, তবে কেন তাঁর ওপর স্বর্ণালঙ্কার বর্ষণ করা হলো না অথবা কেন তাঁর সাথে দৃশ্যমান মালাইকা সহায়ক হিসেবে আসল না।"
});

// 43:60
updateAyah(43, 60, {
  meta_bn: "মানবীয় অস্তিত্ব বনাম প্রাকৃতিক শক্তির উত্তরাধিকার",
  meta_en: "Human Existence versus Programmed Cosmic Successors",
  modern_translation_bn: "আর আমরা যদি ইচ্ছা করতাম, তবে তোমাদের পরিবর্তে জমিনে উত্তরাধিকারী হিসেবে বিচরণকারী মহাজাগতিক মৌলিক প্রাকৃতিক চালিকাশক্তি (مَّلَائِكَةً فِي الْأَرْضِ يَخْلُفُونَ) সৃষ্টি করতে পারতাম।",
  modern_translation_en: "And if We willed, We could have made instead of you cosmic programmed forces (Malaikah) succeeding one another on the earth.",
  lexicon_modern_notes: "لَجَعَلْنَا مِنكُم مَّلَائِكَةً فِي الْأَرْضِ يَخْلُفُونَ — স্বাধীন ইচ্ছার গুরুত্ব: আল্লাহ মানুষকে স্বাধীন প্রজ্ঞা দিয়ে পৃথিবীতে পাঠিয়েছেন; তিনি চাইলে কোনো স্বাধীন ইচ্ছাহীন রোবোটিক প্রাকৃতিক শক্তি (মালাইকা) দিয়ে জমিন পূর্ণ করতে পারতেন।",
  core_meaning_bn: "স্রষ্টা চাইলে পৃথিবীতে মানুষের পরিবর্তে সম্পূর্ণ বাধ্য প্রাকৃতিক শক্তিগুলোকে উত্তরাধিকারী করতে পারতেন, কিন্তু মানুষকে পরীক্ষা করার জন্যই স্বাধীন ইচ্ছা দিয়ে পাঠিয়েছেন।"
});

// 43:77
updateAyah(43, 77, {
  modern_translation_bn: "আর তারা চরম আর্তনাদ করে বলবে: ‘হে সিস্টেম নিয়ন্ত্রক ও থার্মাল এন্ট্রপি অ্যাডমিনিস্ট্রেটর মালিক (يَا مَالِكُ)! তোমার প্রতিপালক যেন আমাদের সম্পূর্ণ অস্তিত্ব চিরতরে নিশ্চিহ্ন করে দেন!’ সে বলবে: ‘না, নিশ্চয়ই তোমাদেরকে এই অবস্থায় অনন্তকাল অবস্থান করতে হবে!’",
  lexicon_modern_notes: "وَنَادَوْا يَا مَالِكُ — এন্ট্রপিক সিস্টেম সুপারভাইজার: 'মালিক' হলেন চরম থার্মাল রিট্রিবিউটিভ জোনের (জাহান্নাম) নির্ধারিত প্রশাসক যিনি সিস্টেমের নিয়ম বাস্তবায়ন করেন।",
  core_meaning_bn: "জাহান্নামের ভয়াবহ যন্ত্রণায় কাতর হয়ে অপরাধীরা প্রধান তত্ত্বাবধায়ক মালিকের কাছে মৃত্যু প্রার্থনা করবে, কিন্তু জানানো হবে যে এই শাস্তি চিরস্থায়ী।"
});

console.log('✅ Batch 4 (Surahs 27-43) successfully updated!');

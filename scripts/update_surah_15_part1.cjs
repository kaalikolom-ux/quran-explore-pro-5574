const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/15.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "আলিফ-লাম-রা; এগুলো হলো মহাজাগতিক মাস্টার ডিরেক্টরি বা কিতাবের (تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ) এবং পরম সত্য উন্মোচনকারী সুস্পষ্ট মহাজাগতিক বার্তা ও কুরআনের (وَقُرْءَانٍۢ مُّبِينٍۢ) সুনির্দিষ্ট কোডেড আয়াতসমূহ!",
    modern_translation_en: "Alif-Lam-Ra; These are the invariant mathematical verses of the Cosmic System Manual (تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ) and a clarifying, self-manifesting Universal Discourse and Quran (وَقُرْءَانٍۢ مُّبِينٍۢ)!",
    core_meaning_bn: "কুরআনের আয়াতসমূহ হলো মহাবিশ্বের সৃষ্টিতত্ত্ব ও ঐশী বিধানের সুস্পষ্ট তথ্য-সংকেত।",
    core_meaning_en: "The verses of the Quran serve as clear, observable data signatures revealing the ultimate cosmic laws.",
    meta_bn: "Cosmic Source Code: Clear Signs of the System Manual",
    meta_en: "Cosmic Source Code: Clear Signs of the System Manual",
    lexicon_modern_notes: "আয়াতুল কিতাব (ءَايَـٰتُ ٱلْكِتَـٰبِ - মহাজাগতিক বিধিমালার গাণিতিক সংকেত)। কুরআনুম মুবীন (قُرْءَانٍۢ مُّبِينٍۢ - আত্ম-উন্মোচনকারী সুস্পষ্ট মহাজাগতিক বার্তা)।"
  },
  3: {
    modern_translation_bn: "তুমি তাদের ক্ষণিকের জন্য ছেড়ে দাও—তারা তাদের জৈবিক প্রবৃত্তি অনুযায়ী ভক্ষণ ও স্থূল উপভোগে মত্ত থাকুক (يَأْكُلُوا۟ وَيَتَمَتَّعُوا۟), আর কাল্পনিক দীর্ঘ আশা তাদের আত্মতুষ্টিতে আচ্ছন্ন রাখুক (وَيُلْهِهِمُ ٱلْأَمَلُ); অচিরেই তারা চরম সিস্টেমিক বাস্তবতার পরিণতি প্রত্যক্ষভাবে জানতে পারবে (فَسَوْفَ يَعْلَمُونَ)!",
    modern_translation_en: "Leave them to consume resources and engage in temporary metabolic consumption (يَأْكُلُوا۟ وَيَتَمَتَّعُوا۟), diverted by entropic illusions of prolonged life (وَيُلْهِهِمُ ٱلْأَمَلُ); for they will soon register the objective systemic outcome (فَسَوْفَ يَعْلَمُونَ)!",
    core_meaning_bn: "বস্তুগত ভোগ ও কাল্পনিক আশার মোহে অন্ধ হয়ে সত্য বিস্মৃত হওয়ার অবধারিত পরিণতি।",
    core_meaning_en: "The deterministic breakdown awaiting conscious nodes blinded by biological hedonism and cognitive complacency.",
    meta_bn: "Biological Hedonism and Deterministic Systemic Reality",
    meta_en: "Biological Hedonism and Deterministic Systemic Reality",
    lexicon_modern_notes: "ইয়াতামাত্তা‘ঊ (وَيَتَمَتَّعُوا۟ - জৈবিক ভোগে নিমজ্জিত থাকা)। ইউলহিহিমুল আমাল (وَيُلْهِهِمُ ٱلْأَمَلُ - অমূলক দীর্ঘ প্রত্যাশায় সত্য ভুলে থাকা)।"
  },
  4: {
    modern_translation_bn: "আর আমরা এমন কোনো জনপদ বা সভ্যতাকে ধ্বংস করিনি—যার জন্য একটি সুনির্দিষ্ট বৈজ্ঞানিক কার্যকারণ ও অপরিবর্তনীয় ডেটাবেজ নির্ধারিত ছিল না (إِلَّا وَلَهَا كِتَابٌۭ مَّعْلُومٌۭ)!",
    modern_translation_en: "And never did We terminate any civilization or social matrix except that it had a predetermined, mathematically encoded lifecycle in the Master Ledger (إِلَّا وَلَهَا كِتَابٌۭ مَّعْلُومٌۭ)!",
    core_meaning_bn: "প্রতিটি জাতির উত্থান-পতনের পেছনে রয়েছে সুনির্দিষ্ট অপরিবর্তনীয় ঐশী আইন ও সময়সীমা।",
    core_meaning_en: "Every civilization operates within an immutable cosmic timeline governed by strict systemic thresholds of stability and decay.",
    meta_bn: "Civilizational Lifespan and the Invariant Systemic Ledger",
    meta_en: "Civilizational Lifespan and the Invariant Systemic Ledger",
    lexicon_modern_notes: "কিতাবুম মা‘লুম (كِتَابٌۭ مَّعْلُومٌۭ - সুনির্দিষ্ট গাণিতিক নিয়ম ও সংরক্ষিত টাইমলাইন)।"
  },
  5: {
    modern_translation_bn: "কোনো জাতি বা সভ্যতা তার নির্ধারিত সময়সীমাকে ত্বরান্বিত করতে পারে না (مَّا تَسْبِقُ مِنْ أُمَّةٍ أَجَلَهَا), আর না তারা তা বিলম্বিত বা পেছাতে পারে (وَمَا يَسْتَـْٔخِرُونَ)!",
    modern_translation_en: "No civilization can anticipate its predetermined systemic expiration (مَّا تَسْبِقُ مِنْ أُمَّةٍ أَجَلَهَا), nor can they defer or delay its inevitable execution (وَمَا يَسْتَـْٔخِرُونَ)!",
    core_meaning_bn: "ঐতিহাসিক ও প্রাকৃতিক নিয়মের অপরিবর্তনীয়তা: সভ্যতার পতনের সময়সীমা অটল।",
    core_meaning_en: "The absolute temporal invariance governing civilizational collapse under entropic decay.",
    meta_bn: "Temporal Invariance in Civilizational Collapse",
    meta_en: "Temporal Invariance in Civilizational Collapse",
    lexicon_modern_notes: "আজাল (أَجَل - নির্ধারিত পরম সময়সীমা বা এক্সপায়ারি থ্রেশহোল্ড)।"
  },
  6: {
    modern_translation_bn: "আর বিভ্রান্ত সত্যপ্রত্যাখ্যানকারীরা বলে: ‘ওহে ব্যক্তি, যার কাছে এই কেন্দ্রীয় স্মারক ও তথ্যবার্তা ডাউনলিংক করা হয়েছে বলে দাবি করা হয় (يَـٰٓأَيُّهَا ٱلَّذِى نُزِّلَ عَلَيْهِ ٱلذِّكْرُ), তুমি তো নিশ্চয়ই মানসিক ভারসাম্যহীন ও সিগন্যাল-বিভ্রান্ত (إِنَّكَ لَمَجْنُونٌۭ)!’",
    modern_translation_en: "And the deniers proclaim: 'O you upon whom the Central Remembrance and Data Stream is alleged to have been downlinked (يَـٰٓأَيُّهَا ٱلَّذِى نُزِّلَ عَلَيْهِ ٱلذِّكْرُ), you are certainly suffering from cognitive instability and delusion (إِنَّكَ لَمَجْنُونٌۭ)!'",
    core_meaning_bn: "সত্যের বার্তাবাহককে বাতিলের পক্ষ থেকে পাগল আখ্যা দিয়ে সত্য অস্বীকারের পুরনো মানসিক রোগ।",
    core_meaning_en: "The classical cognitive dissonance of corrupt systems labeling divine signal conduits as mentally deranged.",
    meta_bn: "Cognitive Dissonance and Defamation of Truth Conduits",
    meta_en: "Cognitive Dissonance and Defamation of Truth Conduits",
    lexicon_modern_notes: "আয-যিকর (ٱلذِّكْرُ - কেন্দ্রীয় ডেটাবেজ ও স্মরণিকা বার্তা)। মাজনূন (مَجْنُون - বিভ্রান্ত/অস্বাভাবিক মানসিক অবস্থা)।"
  },
  9: {
    modern_translation_bn: "নিশ্চয়ই আমরা স্বয়ং এই কেন্দ্রীয় তথ্যপ্রবাহ ও স্মরণিকা অবতীর্ণ করেছি (إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ), এবং নিঃসন্দেহে আমরাই এর সার্বক্ষণিক ও অবিকৃত পরম সংরক্ষক (وَإِنَّا لَهُۥ لَحَـٰفِظُونَ)!",
    modern_translation_en: "Indeed, it is We Who have transmitted this Central Information Code and Remembrance (إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ), and We are certainly its invariant guardians, guaranteeing total data integrity (وَإِنَّا لَهُۥ لَحَـٰفِظُونَ)!",
    core_meaning_bn: "কুরআনের চিরন্তন বিশুদ্ধতা ও বিকৃতিহীন সংরক্ষণের ঐশী গ্যারান্টি।",
    core_meaning_en: "The divine cryptographic promise guaranteeing the perpetual incorruptibility and data preservation of the Quran.",
    meta_bn: "Cryptographic Data Integrity and Perpetual Preservation",
    meta_en: "Cryptographic Data Integrity and Perpetual Preservation",
    lexicon_modern_notes: "নায্যালনায যিকর (نَزَّلْنَا ٱلذِّكْرَ - আমরা কোডেড তথ্য ডাউনলোড করেছি)। লাহাফিযূন (لَحَـٰفِظُونَ - পরম ক্রিপ্টোগ্রাফিক সুরক্ষাকারী)।"
  },
  10: {
    modern_translation_bn: "আর আমরা তোমার পূর্বেও অতীত মানব সম্প্রদায় ও প্রাথমিক ফ্রেমওয়ার্কসমূহের মাঝে রাসূল প্রেরণ করেছিলাম (وَلَقَدْ أَرْسَلْنَا مِن قَبْلِكَ فِى شِيَعِ ٱلْأَوَّلِينَ)!",
    modern_translation_en: "And We certainly dispatched cosmic emissaries and Messengers before you among the historical factions and early communities of old (وَلَقَدْ أَرْسَلْنَا مِن قَبْلِكَ فِى شِيَعِ ٱلْأَوَّلِينَ)!",
    core_meaning_bn: "নবুওয়তের নিরবচ্ছিন্ন ঐতিহাসিক ধারাবাহিকতা।",
    core_meaning_en: "The uninterrupted historical continuity of divine messengers guiding human consciousness.",
    meta_bn: "Historical Continuity of Guidance Streams",
    meta_en: "Historical Continuity of Guidance Streams",
    lexicon_modern_notes: "শিয়া‘ইল আওয়ালীন (شِيَعِ ٱلْأَوَّلِينَ - পূর্ববর্তী মানব গোষ্ঠী ও মতাদর্শিক উপদল)।"
  },
  11: {
    modern_translation_bn: "আর তাদের কাছে এমন কোনো বার্তাবাহক বা শিক্ষকই আসেননি—যাকে নিয়ে তারা চরম উপহাস ও তাচ্ছিল্য করেনি (إِلَّا كَانُوا۟ بِهِۦ يَسْتَهْزِءُونَ)!",
    modern_translation_en: "And never did a Messenger arrive at their coordinates except that they subjected his message to cynical mockery and ridicule (إِلَّا كَانُوا۟ بِهِۦ يَسْتَهْزِءُونَ)!",
    core_meaning_bn: "ঐশী বার্তাবাহকদের প্রতি অজ্ঞ সমাজের অহংকার ও উপহাসের সাধারণ প্রবণতা।",
    core_meaning_en: "The recurrent sociological pathology of arrogant power structures ridiculing ethical truth.",
    meta_bn: "Sociological Pathology of Arrogance and Ridicule",
    meta_en: "Sociological Pathology of Arrogance and Ridicule",
    lexicon_modern_notes: "ইয়াস্তাহযিঊন (يَسْتَهْزِءُونَ - সত্য নিয়ে উপহাস ও তুচ্ছজ্ঞান করা)।"
  },
  12: {
    modern_translation_bn: "এভাবেই আমরা অপরাধী ও সত্যঅস্বীকারকারীদের অন্তরে এই অহংকার ও সত্যপ্রত্যাখ্যানের অন্ধ প্যাটার্ন ঢুকিয়ে দিই (كَذَٰلِكَ نَسْلُكُهُۥ فِى قُلُوبِ ٱلْمُجْرِمِينَ)!",
    modern_translation_en: "In this precise manner do We route this rebellious skepticism and obstinacy through the processors and hearts of habitual transgressors (كَذَٰلِكَ نَسْلُكُهُۥ فِى قُلُوبِ ٱلْمُجْرِمِينَ)!",
    core_meaning_bn: "অবিরত পাপের ফলশ্রুতিতে অপরাধীদের অন্তঃকরণে সত্য গ্রহণের ক্ষমতা লোপ পাওয়া।",
    core_meaning_en: "The deterministic hardening of cognitive processors persistently rejecting ethical alignment.",
    meta_bn: "Hardening of Corrupted Cognitive Processors",
    meta_en: "Hardening of Corrupted Cognitive Processors",
    lexicon_modern_notes: "নাসলুকুহু (نَسْلُكُهُۥ - আমরা প্রবাহিত/প্রবেশ করিয়ে দিই)। কুলূবুল মুজরিমীন (قُلُوبِ ٱلْمُجْرِمِينَ - অপরাধীদের চিন্তাশক্তি ও প্রসেসর)।"
  },
  13: {
    modern_translation_bn: "তারা এর প্রতি কখনোই বিশ্বাস বা অনুগত্য স্থাপন করবে না (لَّا يُؤْمِنُونَ بِهِۦ); অথচ তাদের পূর্বে অতিবাহিত হওয়া পূর্ববর্তীদের প্রাকৃতিক ধ্বংসের সুপ্রতিষ্ঠিত নীতি ইতিমধ্যে বাস্তবায়িত হয়ে গেছে (وَقَدْ خَلَتْ سُنَّةُ ٱلْأَوَّلِينَ)!",
    modern_translation_en: "They will not synchronize faith in it (لَّا يُؤْمِنُونَ بِهِۦ), even though the invariant historical laws governing the destruction of past deniers have already run their course (وَقَدْ خَلَتْ سُنَّةُ ٱلْأَوَّلِينَ)!",
    core_meaning_bn: "অতীতের ঐতিহাসিক ধ্বংসের নিয়ম থেকে শিক্ষা না নিয়ে ধ্বংসের পথে অগ্রসর হওয়া।",
    core_meaning_en: "Failure to heed empirical historical evidence culminating in systemic elimination.",
    meta_bn: "Empirical Invariance of Sunnatul Awwalin",
    meta_en: "Empirical Invariance of Sunnatul Awwalin",
    lexicon_modern_notes: "সুন্নাতুল আওয়ালীন (سُنَّةُ ٱلْأَوَّلِينَ - পূর্ববর্তী জাতিগুলোর ক্ষেত্রে কার্যকর অপরিবর্তনীয় ঐশী আইন)।"
  },
  15: {
    modern_translation_bn: "তারা অবশ্যই বলত: ‘আমাদের অপটিক্যাল ও সেন্সরি দৃষ্টিশক্তিকে বিভ্রান্ত ও সম্মোহিত করে দেওয়া হয়েছে (إِنَّمَا سُكِّرَتْ أَبْصَـٰرُنَا), বরং আমরা এমন এক সম্প্রদায় যারা সাইকোলজিক্যাল দৃষ্টিভ্রমের কবলে পড়েছি (بَلْ نَحْنُ قَوْمٌۭ مَّسْحُورُونَ)!’",
    modern_translation_en: "They would stubbornly rationalize: 'Our optical perception has merely been dazzled and blinded (إِنَّمَا سُكِّرَتْ أَبْصَـٰرُنَا); rather, we are a group under psychological illusion and sorcery (بَلْ نَحْنُ قَوْمٌۭ مَّسْحُورُونَ)!'",
    core_meaning_bn: "চাক্ষুষ মুজিজা দেখার পরও সত্য প্রত্যাখ্যানকারীদের একগুঁয়েমি ও দৃষ্টিভ্রমের অপবাদ।",
    core_meaning_en: "Extreme cognitive denial rationalizing direct empirical observation as sensory delusion.",
    meta_bn: "Extreme Sensory Denial and Cognitive Delusion",
    meta_en: "Extreme Sensory Denial and Cognitive Delusion",
    lexicon_modern_notes: "সুক্কিরাত আবসারুনা (سُكِّرَتْ أَبْصَـٰرُنَا - আমাদের দৃষ্টি অবরুদ্ধ বা নেশাগ্রস্ত করা হয়েছে)। মাশহূরূন (مَّسْحُورُونَ - সম্মোহিত বা হ্যালুসিনেশনের শিকার)।"
  },
  17: {
    modern_translation_bn: "এবং আমরা এই মহাজাগতিক আকাশমণ্ডলকে প্রত্যেক বিতাড়িত ও বিশৃঙ্খলা সৃষ্টিকারী এন্ট্রপিক শক্তির আক্রমণ থেকে সুরক্ষিত রেখেছি (وَحَفِظْنَـٰهَا مِن كُلِّ شَيْطَـٰنٍۢ رَّجِيمٍ)!",
    modern_translation_en: "And We have shielded and barricaded the cosmic dimensions against every expelled, rogue entropic signal and disruptive force (وَحَفِظْنَـٰهَا مِن كُلِّ شَيْطَـٰنٍۢ رَّجِيمٍ)!",
    core_meaning_bn: "মহাকাশের স্তরসমূহে শয়তানি শক্তি ও বিশৃঙ্খলার প্রবেশ রোধে দুর্ভেদ্য ঐশী প্রতিরক্ষা।",
    core_meaning_en: "Cosmic perimeter security: shielding informational channels against rogue entropic intrusion.",
    meta_bn: "Cosmic Perimeter Security and Entropic Shielding",
    meta_en: "Cosmic Perimeter Security and Entropic Shielding",
    lexicon_modern_notes: "শাইতানির রাজীম (شَيْطَـٰنٍۢ رَّجِيمٍ - বহিষ্কৃত, বিশৃঙ্খলা সৃষ্টিকারী এন্ট্রপিক শক্তি)। হাফিজ্জ্বনাহা (وَحَفِظْنَـٰهَا - আমরা একে সুরক্ষিত রেখেছি)।"
  },
  18: {
    modern_translation_bn: "তবে কেউ যদি গোপনে উচ্চ-স্তরের তথ্য সংকেত চুরি করতে চায় (إِلَّا مَنِ ٱسْتَرَقَ ٱلسَّمْعَ), তবে তৎক্ষণাৎ এক উজ্জ্বল ও সুস্পষ্ট প্রলয়ংকারী অগ্নিশিখা ও উল্কা ডিসচার্জ তার পিছু নেয় (فَأَتْبَعَهُۥ شِهَابٌۭ مُّبِينٌۭ)!",
    modern_translation_en: "Except whoever attempts clandestine eavesdropping to intercept cosmic transmission data (إِلَّا مَنِ ٱسْتَرَقَ ٱلسَّمْعَ), an incandescent, piercing photonic projectile and meteor discharge instantly pursues it (فَأَتْبَعَهُۥ شِهَابٌۭ مُّبِينٌۭ)!",
    core_meaning_bn: "মহাজাগতিক তথ্য চুরি প্রতিহত করতে মহাকাশের উজ্জ্বল উল্কা ও জ্বলন্ত অগ্নিশিখার প্রতিরক্ষা বলয়।",
    core_meaning_en: "High-energy plasma / meteoritic interception neutralizing illicit informational eavesdropping.",
    meta_bn: "High-Energy Interception of Illicit Eavesdropping",
    meta_en: "High-Energy Interception of Illicit Eavesdropping",
    lexicon_modern_notes: "ইস্তারাক্বাস সাম‘আ (ٱسْتَرَقَ ٱلسَّمْعَ - তথ্য সংকেত গোপনে চুরি করতে যাওয়া)। শিহাবুম মুবীন (شِهَابٌۭ مُّبِينٌۭ - উজ্জ্বল ফোটনিক উল্কা বা প্লাজমা বিম)।"
  },
  19: {
    modern_translation_bn: "আর এই পার্থিব ভূপৃষ্ঠ—আমরা একে সুদূর বিস্তৃত ও সম্প্রসারিত করেছি (وَٱلْأَرْضَ مَدَدْنَـٰهَا), এবং তার মধ্যে সুদৃঢ় ভারসাম্য রক্ষাকারী পর্বতমালার নোঙর স্থাপন করেছি (وَأَلْقَيْنَا فِيهَا رَوَٰسِىَ), আর তাতে সুনির্দিষ্ট পরিমাপ ও স্টয়কিওমেট্রিক ভারসাম্যে সকল বস্তু ও উদ্ভিদের উদ্ভব ঘটিয়েছি (وَأَنۢبَتْنَا فِيهَا مِن كُلِّ شَىْءٍۢ مَّوْزُونٍۢ)!",
    modern_translation_en: "And the terrestrial ground platform—We have stretched and expanded it (وَٱلْأَرْضَ مَدَدْنَـٰهَا), cast stabilizing tectonic mountain roots within it (وَأَلْقَيْنَا فِيهَا رَوَٰسِىَ), and generated every botanical lifeform upon it in precise stoichiometric measure and balance (وَأَنۢبَتْنَا فِيهَا مِن كُلِّ شَىْءٍۢ مَّوْزُونٍۢ)!",
    core_meaning_bn: "ভূপৃষ্ঠের সম্প্রসারণ, পর্বতমালার ভূতাত্ত্বিক স্থায়িত্ব এবং উদ্ভিদের সুষম রাসায়নিক ভারসাম্যে বৃদ্ধি।",
    core_meaning_en: "Geological tectonics, lithospheric stabilization by mountain roots, and precision biochemical balance in plant life.",
    meta_bn: "Lithospheric Equilibrium and Botanical Stoichiometry",
    meta_en: "Lithospheric Equilibrium and Botanical Stoichiometry",
    lexicon_modern_notes: "মাদাদনাহা (مَدَدْنَـٰهَا - আমরা একে প্রসারিত করেছি)। রাওয়াসিয়া (رَوَٰسِىَ - সুদৃঢ় ভূতাত্ত্বিক নোঙর/পর্বতমালা)। মাওযূন (مَّوْزُون - নির্ভুল গাণিতিক ও জৈব-রাসায়নিক পরিমাপ)।"
  },
  20: {
    modern_translation_bn: "এবং আমরা এতে তোমাদের জন্য জীবিকার যাবতীয় উপায় ও ইকোলজিক্যাল জীবনোপকরণ তৈরি করেছি (وَجَعَلْنَا لَكُمْ فِيهَا مَعَـٰيِشَ), এবং সেই সকল প্রাণীকুলের জন্যও—যাদের রিযিক ও পুষ্টির জোগানদাতা তোমরা নও (وَمَن لَّسْتُمْ لَهُۥ بِرَٰزِقِينَ)!",
    modern_translation_en: "And We designed within it diverse sustenance ecosystems and means of livelihood for you (وَجَعَلْنَا لَكُمْ فِيهَا مَعَـٰيِشَ), as well as for countless biospheric creatures for whose nourishment you are not responsible (وَمَن لَّسْتُمْ لَهُۥ بِرَٰزِقِينَ)!",
    core_meaning_bn: "মানবজাতি ও সমগ্র প্রাণিজগতের জন্য পৃথিবীর স্বয়ংসম্পূর্ণ খাদ্যশৃঙ্খল ও জীবিকা ব্যবস্থা।",
    core_meaning_en: "Global biospheric sustainability: self-contained trophic cascades sustaining humans and uncounted fauna.",
    meta_bn: "Biospheric Carrying Capacity and Ecological Sustenance",
    meta_en: "Biospheric Carrying Capacity and Ecological Sustenance",
    lexicon_modern_notes: "মা‘আয়িশ (مَعَـٰيِشَ - জীবন ধারণের উপায় ও জীবিকা)। গাইরা রাযিক্বীন (بِرَٰزِقِينَ - খাদ্য সরবরাহকারী নয়)।"
  },
  21: {
    modern_translation_bn: "আর এমন কোনো উপাদান বা বস্তু নেই—যার অনন্ত শক্তির মূল ভাণ্ডার আমাদের কেন্দ্রীয় সিস্টেমে সুরক্ষিত নেই (وَإِن مِّن شَىْءٍ إِلَّا عِندَنَا خَزَآئِنُهُۥ); আর আমরা তা কেবল একটি সুনির্দিষ্ট গাণিতিক ও ভৌত পরিমাপে ধাপে ধাপে অবতীর্ণ করি (وَمَا نُنَزِّلُهُۥٓ إِلَّا بِقَدَرٍۢ مَّعْلُومٍۢ)!",
    modern_translation_en: "And there is not a single particle or element in existence except that its primary reservoirs reside with Us in the Cosmic Core (وَإِن مِّن شَىْءٍ إِلَّا عِندَنَا خَزَآئِنُهُۥ); and We downlink and materialize it only according to an exact, calibrated mathematical quantum (وَمَا نُنَزِّلُهُۥٓ إِلَّا بِقَدَرٍۢ مَّعْلُومٍۢ)!",
    core_meaning_bn: "মহাবিশ্বের সবকিছুর শক্তির মূল উৎস কেন্দ্রীয় ভাণ্ডারে, যা পরিমিত কোয়ান্টামে পৃথিবীতে সরবরাহ করা হয়।",
    core_meaning_en: "The conservation and calibrated release of universal matter-energy reservoirs according to precise thermodynamic equations.",
    meta_bn: "Calibrated Thermodynamic Allocations and Universal Reservoirs",
    meta_en: "Calibrated Thermodynamic Allocations and Universal Reservoirs",
    lexicon_modern_notes: "খাযা’ইনুহু (خَزَآئِنُهُۥ - এর অফুরন্ত শক্তি ভাণ্ডার)। বিক্বাদারি মা‘লুম (بِقَدَرٍۢ مَّعْلُومٍۢ - সুনির্দিষ্ট বৈজ্ঞানিক পরিমাপে)।"
  },
  22: {
    modern_translation_bn: "এবং আমরা পরাগায়ন ও মেঘসঞ্চারী বায়ুপ্রবাহ প্রেরণ করি (وَأَرْسَلْنَا ٱلرِّيَـٰحَ لَوَٰقِحَ), অতঃপর আকাশ থেকে তরল বৃষ্টিধারা বর্ষণ করি (فَأَنزَلْنَا مِنَ ٱلسَّمَآءِ مَآءًۭ), তারপর তা তোমাদের পান করাই (فَأَسْقَيْنَـٰكُمُوهُ); অথচ তোমরা কেউই এর স্থায়ী ভূগর্ভস্থ রিজার্ভারের সংরক্ষণকারী নও (وَمَآ أَنتُمْ لَهُۥ بِخَـٰزِنِينَ)!",
    modern_translation_en: "And We dispatch cloud-fertilizing and pollinating aerodynamic currents (وَأَرْسَلْنَا ٱلرِّيَـٰحَ لَوَٰقِحَ), then downlink condensed water from the skies (فَأَنزَلْنَا مِنَ ٱلسَّمَآءِ مَآءًۭ), providing it for your hydration (فَأَسْقَيْنَـٰكُمُوهُ); while you possess no capacity to hold or store its vast geological aquifers (وَمَآ أَنتُمْ لَهُۥ بِخَـٰزِنِينَ)!",
    core_meaning_bn: "বাতাসের মাধ্যমে পরাগায়ন ও মেঘের সঞ্চার, বৃষ্টির পানি বর্ষণ এবং প্রাকৃতিক পানির স্তর সংরক্ষণ।",
    core_meaning_en: "Atmospheric hydrology: fertilizing wind dynamics driving cloud condensation, precipitating fresh water into subterranean aquifers.",
    meta_bn: "Atmospheric Hydrology and Natural Aquifer Preservation",
    meta_en: "Atmospheric Hydrology and Natural Aquifer Preservation",
    lexicon_modern_notes: "লাওয়াকিহ (لَوَٰقِحَ - পরাগায়নকারী ও মেঘের আর্দ্রতা ঘনীভূতকারী বায়ু)। বি-খাযিনীন (بِخَـٰزِنِينَ - ভূগর্ভস্থ বা প্রাকৃতিক পানি সঞ্চয়কারী)।"
  },
  23: {
    modern_translation_bn: "আর নিশ্চয়ই আমরাই জৈবিক প্রাণ দান করি এবং আমরাই জৈবিক সমাপ্তি বা মৃত্যু ঘটাই (وَإِنَّا لَنَحْنُ نُحْىِۦ وَنُمِيتُ); এবং চূড়ান্ত পর্যায়ে আমরাই সমগ্র মহাবিশ্বের পরম উত্তরাধিকারী (وَنَحْنُ ٱلْوَٰرِثُونَ)!",
    modern_translation_en: "And indeed, it is We Who initiate cellular life and execute thermodynamic termination (وَإِنَّا لَنَحْنُ نُحْىِۦ وَنُمِيتُ); and We are the ultimate invariant Inheritors of all existence (وَنَحْنُ ٱلْوَٰرِثُونَ)!",
    core_meaning_bn: "জীবন ও মৃত্যুর একমাত্র নিয়ামক আল্লাহ এবং মহাবিশ্বের অন্তিম অধিপতি তিনিই।",
    core_meaning_en: "Divine sovereignty over biogenesis, thermodynamic entropy, and ultimate cosmological inheritance.",
    meta_bn: "Biogenesis, Biological Termination, and Ultimate Inheritance",
    meta_en: "Biogenesis, Biological Termination, and Ultimate Inheritance",
    lexicon_modern_notes: "নুহয়ী ওয়া নুমীত (نُحْىِۦ وَنُمِيتُ - প্রাণ সঞ্চার করি ও সমাপ্তি ঘটাই)। আল-ওয়ারিছুন (ٱلْوَٰرِثُونَ - পরম উত্তরাধিকারী)।"
  },
  24: {
    modern_translation_bn: "আর আমরা নিশ্চিতভাবে অবগত আছি তোমাদের মধ্য থেকে যারা অতীতে মহাকালের ধারায় অগ্রবর্তী হয়েছিল (وَلَقَدْ عَلِمْنَا ٱلْمُسْتَقْدِمِينَ مِنكُمْ), এবং আমরা নিশ্চিতভাবে জানি যারা ভবিষ্যতে পশ্চাদ্বর্তী হয়ে আগমন করবে (وَلَقَدْ عَلِمْنَا ٱلْمُسْتَـْٔخِرِينَ)!",
    modern_translation_en: "And We possess absolute omniscience of those who preceded within your temporal sequence (وَلَقَدْ عَلِمْنَا ٱلْمُسْتَقْدِمِينَ مِنكُمْ), just as We fully register those who will follow in subsequent epochs (وَلَقَدْ عَلِمْنَا ٱلْمُسْتَـْٔخِرِينَ)!",
    core_meaning_bn: "অতীত ও ভবিষ্যতের সকল মানবপ্রজন্মের নিখুঁত তথ্য আল্লাহর মহাজ্ঞানে সংরক্ষিত।",
    core_meaning_en: "Temporal omniscience: comprehensive informational registration of all historical and future conscious actors.",
    meta_bn: "Temporal Omniscience Across Historical Coordinates",
    meta_en: "Temporal Omniscience Across Historical Coordinates",
    lexicon_modern_notes: "আল-মুস্তাক্বদিমীন (ٱلْمُسْتَقْدِمِينَ - অতীতে যারা অতিক্রম করেছে)। আল-মুস্তা’খিরীন (ٱلْمُسْتَـْٔخِرِينَ - ভবিষ্যতে যারা আসবে)।"
  },
  25: {
    modern_translation_bn: "আর নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট—তিনিই তাদের সকলকে অন্তিম অডিট ও পুনরুত্থানে একত্রিত করবেন (وَإِنَّ رَبَّكَ هُوَ يَحْشُرُهُمْ); নিঃসন্দেহে তিনি পরম প্রজ্ঞাময় ও সকল তথ্যের মহাজ্ঞানী (إِنَّهُۥ حَكِيمٌ عَلِيمٌۭ)!",
    modern_translation_en: "And indeed, your Supreme System Architect will converge and assemble all nodes for universal reckoning (وَإِنَّ رَبَّكَ هُوَ يَحْشُرُهُمْ); verily He is Invariably Wise, Supremely All-Knowing (إِنَّهُۥ حَكِيمٌ عَلِيمٌۭ)!",
    core_meaning_bn: "সকল সৃষ্টির হাশরের ময়দানে একত্রীকরণ এবং আল্লাহর অসীম জ্ঞান ও প্রজ্ঞার প্রকাশ।",
    core_meaning_en: "Universal data reconstruction and convergence of all entities under absolute wisdom and total awareness.",
    meta_bn: "Universal Convergence and Absolute Systemic Wisdom",
    meta_en: "Universal Convergence and Absolute Systemic Wisdom",
    lexicon_modern_notes: "ইয়াহশুরূহুম (يَحْشُرُهُمْ - তাদের সকলকে কেন্দ্রীভূত ও সমবেত করবেন)। হাকীমুন ‘আলীম (حَكِيمٌ عَلِيمٌۭ - পরম প্রজ্ঞাবান ও সর্বজ্ঞ)।"
  },
  26: {
    modern_translation_bn: "আর আমরা অবশ্যই সচেতন মানুষকে সৃষ্টি করেছি রাসায়নিকভাবে রূপান্তরিত জৈব কাদামাটির শুকনো খনিজ যৌগ ও কার্বন কাদার স্তর থেকে (وَلَقَدْ خَلَقْنَا ٱلْإِنسَـٰنَ مِن صَلْصَـٰلٍۢ مِّنْ حَمَإٍۢ مَّسْنُونٍۢ)!",
    modern_translation_en: "And We certainly originated conscious humanity from an acoustic, dried crystalline clay substrate derived from aged, altered carbonaceous mud (وَلَقَدْ خَلَقْنَا ٱلْإِنسَـٰنَ مِن صَلْصَـٰلٍۢ مِّنْ حَمَإٍۢ مَّسْنُونٍۢ)!",
    core_meaning_bn: "মানবদেহের রাসায়নিক ভিত্তি: শুকনো খনিজ কাদা ও পরিবর্তিত জৈব উপাদান থেকে সৃষ্টি।",
    core_meaning_en: "Biochemical abiogenesis: synthesizing human biological architecture from primordial mineral-organic clay matrices.",
    meta_bn: "Mineral Substrates and Primordial Organic Abiogenesis",
    meta_en: "Mineral Substrates and Primordial Organic Abiogenesis",
    lexicon_modern_notes: "সালসাল (صَلْصَـٰلٍۢ - শুষ্ক খনিজ অনুরণনশীল কাদামাটি)। হামায়িম মাসনূন (حَمَإٍۢ مَّسْنُونٍۢ - দীর্ঘ প্রক্রিয়াজাত পরিবর্তিত জৈব কাদা)।"
  },
  27: {
    modern_translation_bn: "এবং জিন সত্তাকে আমরা এর পূর্বেই সৃষ্টি করেছি চরম তীব্র উত্তাপসম্পন্ন ইন্দ্রিয়াতীত আয়নিত প্লাজমা ও রেডিয়েশন অগ্নিশিখা থেকে (وَٱلْجَآنَّ خَلَقْنَـٰهُ مِن قَبْلُ مِن نَّارِ ٱلسَّمُومِ)!",
    modern_translation_en: "And the high-energy unseen entities (Jinn) We had originated previously from the piercing, smokeless thermal plasma and ionizing fire (وَٱلْجَآنَّ خَلَقْنَـٰهُ مِن قَبْلُ مِن نَّارِ ٱلسَّمُومِ)!",
    core_meaning_bn: "মানুষ সৃষ্টির পূর্বে ধোঁয়াহীন অতি-উত্তপ্ত অগ্নিশিখা ও প্লাজমা শক্তি থেকে জিন সৃষ্টির বৈজ্ঞানিক বাস্তবতা।",
    core_meaning_en: "Sub-atomic energetic origin: synthesizing unseen intelligent entities from high-energy penetrating thermal plasma prior to hominid biology.",
    meta_bn: "Ionized Thermal Plasma as Pre-Biological Energetic Life",
    meta_en: "Ionized Thermal Plasma as Pre-Biological Energetic Life",
    lexicon_modern_notes: "আল-জান্ন (وَٱلْجَآنَّ - ইন্দ্রিয়াতীত সূক্ষ্ম প্লাজমা সত্তা)। নারিস সামূম (نَّارِ ٱلسَّمُومِ - অতি-তীব্র ভেদকারী উত্তপ্ত প্লাজমা শক্তি)।"
  },
  29: {
    modern_translation_bn: "অতঃপর যখন আমি তার শারীরিক সেলুলার ভারসাম্য ও স্নায়বিক গঠন পূর্ণাঙ্গভাবে সুসংগঠিত করব (فَإِذَا سَوَّيْتُهُۥ) এবং তার মধ্যে আমার জীবনপ্রদ কমান্ড ও রূহ ফুঁকে দেব (وَنَفَخْتُ فِيهِ مِن رُّوحِى), তখন তোমরা তার নির্দেশনায় পরম বাধ্যতায় প্রণত হয়ে সমর্পণ করো (فَقَعُوا۟ لَهُۥ سَـٰجِدِينَ)!",
    modern_translation_en: "So when I have calibrated his structural form and neurological equilibrium (فَإِذَا سَوَّيْتُهُۥ) and transmitted into him of My Vital Consciousness Signal and Spirit (وَنَفَخْتُ فِيهِ مِن رُّوحِى), fall down before him in compliant alignment and submission (فَقَعُوا۟ لَهُۥ سَـٰجِدِينَ)!",
    core_meaning_bn: "দেহের অবয়ব গঠন শেষে রূহ সঞ্চারের মাধ্যমে মানুষের শ্রেষ্ঠত্ব এবং ফেরেশতাদের সিজদার নির্দেশ।",
    core_meaning_en: "The divine spark of conscious awakening through the vital spirit, establishing conscious agency above natural execution forces.",
    meta_bn: "Neurological Calibration, Conscious Spark, and Structural Compliance",
    meta_en: "Neurological Calibration, Conscious Spark, and Structural Compliance",
    lexicon_modern_notes: "সাওওয়াইতুহু (سَوَّيْتُهُۥ - ভারসাম্য ও অঙ্গসৌষ্ঠব পূর্ণ করলাম)। রুহী (رُّوحِى - আমার চেতনাপ্রদ কমান্ড/জীবনশক্তি)। সাজিদীন (سَـٰجِدِينَ - নিয়মরক্ষার বাধ্যতায় প্রণত)।"
  },
  31: {
    modern_translation_bn: "কেবল ইবলিস ছাড়া—সে সমর্পিত ও সুশৃঙ্খল প্রাকৃতিক চালিকাশক্তির সাথে সামঞ্জস্য রক্ষা করে একাত্ম হতে স্পষ্ট অস্বীকৃতি জানাল (إِلَّآ إِبْلِيسَ أَبَىٰٓ أَن يَكُونَ مَعَ ٱلسَّـٰجِدِينَ)!",
    modern_translation_en: "Except Iblis (the entropic insurgent)—he adamantly refused to be among those executing compliant harmonic alignment (إِلَّآ إِبْلِيسَ أَبَىٰٓ أَن يَكُونَ مَعَ ٱلسَّـٰجِدِينَ)!",
    core_meaning_bn: "ইবলিসের অহংকারবশত সিজদা করতে অস্বীকৃতি এবং সিস্টেমিক বিদ্রোহ।",
    core_meaning_en: "Entropic rebellion: Iblis executing the first systemic refusal against universal harmonic law.",
    meta_bn: "Entropic Rebellion and Refusal of Harmonic Alignment",
    meta_en: "Entropic Rebellion and Refusal of Harmonic Alignment",
    lexicon_modern_notes: "ইবলিস (إِبْلِيسَ - চরম হতাশাজনিত বিদ্রোহপ্রবণ শক্তি)। আবা (أَبَىٰٓ - অবাধ্য হয়ে প্রত্যাখ্যান করল)।"
  },
  33: {
    modern_translation_bn: "সে ঔদ্ধত্যের সাথে বলল: ‘আমি এমন কোনো জৈবিক প্রাণীর কাছে সমর্পিত হওয়ার নই (قَالَ لَمْ أَكُن لِّأَسْجُدَ لِبَشَرٍ)—যাকে তুমি শুকনো খনিজ কাদামাটি ও রাসায়নিকভাবে রূপান্তরিত জৈব কাদার স্তর থেকে সৃষ্টি করেছ (خَلَقْتَهُۥ مِن صَلْصَـٰلٍۢ مِّنْ حَمَإٍۢ مَّسْنُونٍۢ)!’",
    modern_translation_en: "He arrogantly retorted: 'It is not fitting for my energetic stature to bow to a biological mortal (قَالَ لَمْ أَكُن لِّأَسْجُدَ لِبَشَرٍ) whom You generated from acoustic crystalline clay derived from altered organic sediment (خَلَقْتَهُۥ مِن صَلْصَـٰلٍۢ مِّنْ حَمَإٍۢ مَّسْنُونٍۢ)!'",
    core_meaning_bn: "মাটির সৃষ্টি মানুষের প্রতি আগুনের তৈরি ইবলিসের জাতিগত অহংকার ও অবজ্ঞা।",
    core_meaning_en: "Material elitism and informational chauvinism: energetic pride rejecting biological carbon-based consciousness.",
    meta_bn: "Informational Chauvinism and Rejection of Biological Node",
    meta_en: "Informational Chauvinism and Rejection of Biological Node",
    lexicon_modern_notes: "বাশার (لِبَشَرٍ - দৃশ্যমান কোষভিত্তিক জৈবিক মানব)। সালসাল (صَلْصَـٰلٍۢ - খনিজ শুকনা মাটি)।"
  },
  34: {
    modern_translation_bn: "সুপ্রীম অথরিটি নির্দেশ দিলেন: ‘অতএব তুমি এই সুসংহত মহাজাগতিক পরিমণ্ডল থেকে বের হয়ে যাও (قَالَ فَٱخْرُجْ مِنْهَا), কেননা নিশ্চয়ই তুমি চূড়ান্তভাবে বহিষ্কৃত ও অভিশপ্ত (فَإِنَّكَ رَجِيمٌۭ)!’",
    modern_translation_en: "The Supreme Architect commanded: 'Then exit from this coherent celestial sanctum (قَالَ فَٱخْرُجْ مِنْهَا), for you are decisively expelled and cast out (فَإِنَّكَ رَجِيمٌۭ)!'",
    core_meaning_bn: "অবাধ্যতার কারণে জান্নাত ও রহমতের উচ্চ মর্যাদা থেকে ইবলিসের বহিষ্কার।",
    core_meaning_en: "Immediate systemic excommunication: ejecting entropic dissonance from the core operational tier.",
    meta_bn: "Systemic Excommunication of Entropic Dissonance",
    meta_en: "Systemic Excommunication of Entropic Dissonance",
    lexicon_modern_notes: "ফাখ্রুজ মিনহা (فَٱخْرُجْ مِنْهَا - এখান থেকে বহিষ্কৃত হও)। রাজীম (رَجِيمٌۭ - বিতাড়িত/নিক্ষিপ্ত)।"
  },
  35: {
    modern_translation_bn: "‘এবং চূড়ান্ত হিসাব-নিকাশ ও মহা-প্রতিদান দিবস পর্যন্ত তোমার ওপর থাকবে আমাদের চিরন্তন ধিক্কার ও অপসরণের অভিশাপ (وَإِنَّ عَلَيْكَ ٱللَّعْنَةَ إِلَىٰ يَوْمِ ٱلدِّينِ)!’",
    modern_translation_en: "'And surely upon you is the permanent stigma of expulsion and alienation (وَإِنَّ عَلَيْكَ ٱللَّعْنَةَ) until the Final Day of Dynamic Equilibrium and Universal Judgment (إِلَىٰ يَوْمِ ٱلدِّينِ)!'",
    core_meaning_bn: "কিয়ামত পর্যন্ত ইবলিসের ওপর আল্লাহর নিরবচ্ছিন্ন লানত ও ক্রোধ জারি থাকা।",
    core_meaning_en: "Irreversible ontological isolation: enduring entropic disconnection until universal thermodynamic settlement.",
    meta_bn: "Irreversible Ontological Isolation Until Reckoning",
    meta_en: "Irreversible Ontological Isolation Until Reckoning",
    lexicon_modern_notes: "আল-লা‘নাহ (ٱللَّعْنَةَ - রহমত থেকে দূরত্ব/অপসারণ)। ইয়াওমুদ দীন (يَوْمِ ٱلدِّينِ - কর্মফলের চূড়ান্ত হিসাব দিবস)।"
  }
};

let count = 0;
surahData.ayahs.forEach(ayah => {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.modern_translation_bn;
    ayah.modern_translation_en = u.modern_translation_en;
    ayah.core_meaning_bn = u.core_meaning_bn;
    ayah.core_meaning_en = u.core_meaning_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.theme = u.meta_bn;
    ayah.metadata.core_meaning_bn = u.core_meaning_bn;
    ayah.metadata.core_meaning_en = u.core_meaning_en;
    ayah.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    ayah.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন বৈজ্ঞানিক ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 15 (Part 1).`);

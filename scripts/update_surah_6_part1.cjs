const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/6.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  11: {
    modern_translation_bn: "বলো: ‘তোমরা এই পার্থিব জীবমণ্ডলে (فِى ٱلْأَرْضِ) বৈজ্ঞানিক অনুসন্ধান ও পরিভ্রমণ চালাও (سِيرُوا۟), অতঃপর পর্যবেক্ষণ করো (ٱنظُرُوا۟) বস্তুনিষ্ঠ সত্য ও সার্বজনীন সিস্টেম কোড ডিনাই করা আউটলায়ারদের চূড়ান্ত পরিণতি (عَـٰقِبَةُ ٱلْمُكَذِّبِينَ) সিস্টেম ফিজিক্সের নিয়মে কেমন ধ্বংসাত্মক দাঁড়িয়েছিল!’",
    modern_translation_en: "Say: 'Execute empirical research and traverse across the terrestrial biosphere (فِى ٱلْأَرْضِ), then rigorously observe (ٱنظُرُوا۟) what was the catastrophic terminal outcome of those outlier nodes who denied objective truth and systemic code (عَـٰقِبَةُ ٱلْمُكَذِّبِينَ) under the deterministic laws of system physics!'",
    core_meaning_bn: "ভূতাত্ত্বিক ও প্রত্নতাত্ত্বিক অনুসন্ধানের মাধ্যমে অতীতের সত্যপ্রত্যাখ্যানকারী সভ্যতাসমূহের ধ্বংসের কারণ বিশ্লেষণ করার আহ্বান।",
    core_meaning_en: "Empirical geological and archaeological inquiry into the systemic collapse of past civilizations that denied fundamental truth.",
    meta_bn: "Empirical Exploration & Collapse of Truth-Denying Civilizations",
    meta_en: "Empirical Exploration & Collapse of Truth-Denying Civilizations",
    lexicon_modern_notes: "সীরূ (سِيرُوا - ভ্রমণ/অনুসন্ধান): বস্তুনিষ্ঠ বৈজ্ঞানিক পর্যবেক্ষণ। আরদ্ব (ٱلْأَرْضِ - পার্থিব জীবমণ্ডল)। মুকাযযিবীন (ٱلْمُكَذِّبِينَ - সত্যের কোড ডিনাইকারী আউটলায়ার)।"
  },
  13: {
    modern_translation_bn: "এবং মহাজাগতিক টাইম-সাইকেলে রাত ও দিনের পরিক্রমায় (فِى ٱلَّيْلِ وَٱلنَّهَارِ) যা কিছু স্থিতি বা গতিশীল অবস্থায় বিদ্যমান (مَا سَكَنَ), তার সমস্ত কিছুই একমাত্র তাঁরই নিয়ন্ত্রণাধীন; আর তিনি সকল সিগন্যাল গ্রহণকারী সুপ্রীম রিসিভার (ٱلسَّمِيعُ) এবং প্রতিটি কোয়ান্টাম স্টেট সম্পর্কে সর্বজ্ঞানী সিস্টেম অ্যানালিস্ট (ٱلْعَلِيمُ)।",
    modern_translation_en: "And to Him belongs whatever rests or exists in stability within the diurnal and nocturnal cycles of night and day (فِى ٱلَّيْلِ وَٱلنَّهَارِ); and He is the Supreme Signal-Receiver (ٱلسَّمِيعُ) and the Omniscient System Analyst (ٱلْعَلِيمُ) of every quantum state.",
    core_meaning_bn: "দিবারাত্রির পরিক্রমায় স্থিতিশীল সমস্ত বস্তুর ওপর পরম নিয়ন্ত্রকের একচ্ছত্র মালিকানা ও সার্বক্ষণিক তথ্য-পর্যবেক্ষণ।",
    core_meaning_en: "Absolute ownership and continuous quantum telemetry of all entities resting within diurnal and nocturnal temporal cycles.",
    meta_bn: "Diurnal Temporal Cycles & Omniscient Signal Monitoring",
    meta_en: "Diurnal Temporal Cycles & Omniscient Signal Monitoring",
    lexicon_modern_notes: "সাকানা (سَكَنَ - স্থিতি/বিশ্রাম): সিস্টেমিক স্ট্যাবিলিটি। সামী‘ (ٱلسَّمِيعُ - পরম রিসিভার)। ‘আলীম (ٱلْعَلِيمُ - সর্বজ্ঞানী অ্যানালিস্ট)।"
  },
  15: {
    modern_translation_bn: "বলো: ‘নিশ্চয়ই আমি যদি আমার সুপ্রীমিক সিস্টেম আর্কিটেক্ট ও প্রতিপালকের ইউনিভার্সাল কোড অমান্য বা সিস্টেম ইনসাবঅর্ডিনেশন (عَصَيْتُ) করি, তবে আমি মহাপ্রলয় ও চূড়ান্ত এন্ট্রপির মহাদিবসের (يَوْمٍ عَظِيمٍ) ধ্বংসাত্মক সিস্টেমিক আউটপুট বা আযাবের তীব্র আশঙ্কাবোধ করছি।’",
    modern_translation_en: "Say: 'Indeed, if I were to commit systemic insubordination or violate the cosmic code (عَصَيْتُ) of my Supreme System Architect and Sustainer, I dread the catastrophic corrective punishment (عَذَابَ) of a monumental Day of terminal entropy (يَوْمٍ عَظِيمٍ).'",
    core_meaning_bn: "সিস্টেম আর্কিটেক্টের সার্বজনীন প্রাকৃতিক বিধান লঙ্ঘনের অনিবার্য ধ্বংসাত্মক পরিণতি সম্পর্কে সচেতনতা।",
    core_meaning_en: "Profound realization of the destructive thermodynamic and systemic repercussions of disobeying the cosmic laws.",
    meta_bn: "Systemic Insubordination & Catastrophic Corrective Thresholds",
    meta_en: "Systemic Insubordination & Catastrophic Corrective Thresholds",
    lexicon_modern_notes: "আসাইতু (عَصَيْتُ - নিয়ম লঙ্ঘন/ইনসাবঅর্ডিনেশন)। ইয়াউমুন আজীম (يَوْمٍ عَظِيمٍ - মহাদিবস/টার্মিনাল এন্ট্রপি ইভেন্ট)।"
  },
  16: {
    modern_translation_bn: "সেই চূড়ান্ত লগিং দিবসে যার ডাটা-ফাইল থেকে এই ধ্বংসাত্মক ক্র্যাশ বা শাস্তি সরিয়ে রাখা বা বাইপাস করা হবে (يُصْرَفْ عَنْهُ), নিশ্চয়ই তিনি তার উপর তাঁর পরম অনুকম্পা ও সুরক্ষা অ্যালগরিদম (رَحِمَهُۥ) জারি করলেন; এবং এটিই হলো পরম সুস্পষ্ট সফলতা ও অপ্টিমাল সিস্টেম ইকুইলিব্রিয়াম (ٱلْفَوْزُ ٱلْمُبِينُ)।",
    modern_translation_en: "Whomever that catastrophic crash or corrective punishment is diverted from on that Day (يُصْرَفْ عَنْهُ), He has indeed granted him His supreme mercy and protection algorithm (رَحِمَهُۥ); and that is the manifest supreme triumph and optimal system equilibrium (ٱلْفَوْزُ ٱلْمُبِينُ).",
    core_meaning_bn: "চূড়ান্ত হিসাব দিবসে শাস্তি থেকে নিষ্কৃতি পাওয়া পরম করুণা এবং জীবনের সর্বোচ্চ ভারসাম্যপূর্ণ সাফল্য।",
    core_meaning_en: "Aversion of corrective destruction on the audit day is the pinnacle of divine grace and system success.",
    meta_bn: "Harm Aversion & Optimal Systemic Equilibrium",
    meta_en: "Harm Aversion & Optimal Systemic Equilibrium",
    lexicon_modern_notes: "ইউসরাফ (يُصْرَفْ - সরিয়ে নেওয়া/বাইপাস)। রাহিমাহু (رَحِمَهُ - সুরক্ষা অ্যালগরিদম/রহমত)। ফাউযুল মুবীন (ٱلْفَوْزُ ٱلْمُبِينُ - সুস্পষ্ট ভারসাম্যপূর্ণ বিজয়)।"
  },
  18: {
    modern_translation_bn: "এবং তিনিই তাঁর সমগ্র নেটওয়ার্ক নোড ও দাসদের (عِبَادِهِۦ) ওপর পরম সার্বভৌম ক্ষমতাবান ও বলপ্রয়োগকারী সুপ্রীম কন্ট্রোলার (ٱلْقَاهِرُ); আর তিনিই পরম বিজ্ঞানময় সিস্টেম আর্কিটেক্ট (ٱلْحَكِيمُ) এবং প্রতিটি সাব-সিস্টেমের অভ্যন্তরীণ ডেটা সম্পর্কে পূর্ণ অবহিত (ٱلْخَبِيرُ)।",
    modern_translation_en: "And He holds absolute dominant sovereignty and deterministic control (ٱلْقَاهِرُ) over all His servient network nodes (عِبَادِهِۦ); and He is the All-Wise System Architect (ٱلْحَكِيمُ), the Omniscient Entity fully acquainted with every internal data-state (ٱلْخَبِيرُ).",
    core_meaning_bn: "সমগ্র সৃষ্টিজগতের ওপর স্রষ্টার অপ্রতিরোধ্য সার্বভৌম আধিপত্য ও প্রতিটি সূক্ষ্ম বিষয়ের গভীর বিজ্ঞানসম্মত পরিচালনা।",
    core_meaning_en: "The Supreme Creator's absolute deterministic dominance over all entities, guided by infinite wisdom and telemetry.",
    meta_bn: "Deterministic Sovereignty & Infinite System Architecture",
    meta_en: "Deterministic Sovereignty & Infinite System Architecture",
    lexicon_modern_notes: "আল-ক্বাহির (ٱلْقَاهِرُ - অপ্রতিরোধ্য পরাক্রমশালী/ডমিন্যান্ট কন্ট্রোলার)। হাকীম (ٱلْحَكِيمُ - পরম প্রজ্ঞাবান)। খাবীর (ٱلْخَبِيرُ - অডিট ট্রেইলে অভিজ্ঞ)।"
  },
  20: {
    modern_translation_bn: "যাদেরকে আমরা মূল সিস্টেম ম্যানুয়াল বা কিতাব প্রদান করেছি (ءَاتَيْنَـٰهُمُ ٱلْكِتَـٰبَ), তারা এই অবজেক্টিভ সত্যকে ঠিক তেমনই নিখুঁতভাবে শনাক্ত করতে পারে যেমন তারা তাদের নিজস্ব বংশধর বা সন্তানদের শনাক্ত করে; অথচ যারা নিজেদের আত্মিক হার্ডওয়্যার ও সম্ভাবনাকে স্থায়ীভাবে ধ্বংস ও ক্ষতিগ্রস্ত করেছে (خَسِرُوٓا۟ أَنفُسَهُمْ), তারা কখনোই সত্যের সিস্টেমে বিশ্বাস বা রেজোন্যান্ট কানেকশন (لَا يُؤْمِنُونَ) স্থাপন করবে না।",
    modern_translation_en: "Those to whom We granted the core System Manual or Book (ءَاتَيْنَـٰهُمُ ٱلْكِتَـٰبَ) recognize this objective truth just as unmistakably as they recognize their own offspring; yet those who have permanently corrupted and lost their own soul-hardware (خَسِرُوٓا۟ أَنفُسَهُمْ), will never establish resonance or alignment (لَا يُؤْمِنُونَ) with the truth.",
    core_meaning_bn: "পূর্ববর্তী কিতাবধারীদের দ্বারা সত্যের নির্ভুল পরিচিতি ও নিজস্ব সম্ভাবনা বিনষ্টকারী অন্ধ অস্বীকারকারীদের পরিণতি।",
    core_meaning_en: "Unmistakable cognitive recognition of revelation by previous scriptural scholars contrasted with self-destructive denial.",
    meta_bn: "Cognitive Truth Recognition vs Self-Inflicted Core Destruction",
    meta_en: "Cognitive Truth Recognition vs Self-Inflicted Core Destruction",
    lexicon_modern_notes: "আল-কিতাব (ٱلْكِتَـٰبَ - মৌলিক সিস্টেম ম্যানুয়াল)। খাসিরূ আনফুসাহুম (خَسِرُوٓا۟ أَنفُسَهُمْ - নিজস্ব কোর ক্যাপাসিটি ধ্বংস)।"
  },
  22: {
    modern_translation_bn: "আর যেদিন আমরা সমস্ত নোড ও মানুষকে কেন্দ্রীয় অডিট ট্রেইলে একত্রিত করব (نَحْشُرُهُمْ جَمِيعًۭا), অতঃপর যারা মূল সুপ্রীম সোর্সের সাথে কাল্পনিক অংশীদার বা ডামি সাব-সিস্টেম স্থাপন করেছিল (أَشْرَكُوا۟) তাদের লক্ষ্য করে বলা হবে: ‘কোথায় তোমাদের সেই স্বঘোষিত সহযোগী কন্ট্রোলাররা (شُرَكَآؤُكُمُ) যাদের তোমরা সমকক্ষ বলে কাল্পনিক দাবী করতে (تَزْعُمُونَ)?’",
    modern_translation_en: "And on the Day We gather all entities and nodes collectively (نَحْشُرُهُمْ جَمِيعًۭا), We will say to those who attributed false partners and dummy sub-systems to the Source (أَشْرَكُوا۟): 'Where are your alleged partners (شُرَكَآؤُكُمُ) whom you used to delusionally claim alongside Him (تَزْعُمُونَ)?'",
    core_meaning_bn: "মহাজাগতিক মহা-সমাবেশে অংশীদার স্থাপনকারীদের ভ্রান্ত বিশ্বাস ও কল্পিত উপাস্যদের অস্তিত্বহীনতার মুখোশ উন্মোচন।",
    core_meaning_en: "Universal assembly where all polycentric architectural illusions and fabricated entities are exposed as null.",
    meta_bn: "Universal Audit Assembly & Deconstruction of Polycentric Illusions",
    meta_en: "Universal Audit Assembly & Deconstruction of Polycentric Illusions",
    lexicon_modern_notes: "নাহশুরূহুম (نَحْشُرُهُمْ - কেন্দ্রীয় অ্যাসেম্বলি)। আশরাকূ (أَشْرَكُوا - ডামি সাব-সিস্টেম সংযুক্তকারী)। শুরাকা (شُرَكَآؤُكُمُ - কাল্পনিক সহযোগী)।"
  },
  24: {
    modern_translation_bn: "পর্যবেক্ষণ করো (ٱنظُرْ), তারা কীভাবে স্বয়ং নিজেদেরই প্রসেসরের বিপরীতে মিথ্যা তথ্য জেনারেট করেছিল (كَذَبُوا۟ عَلَىٰٓ أَنفُسِهِمْ); এবং তাদের মস্তিষ্কপ্রসূত যাবতীয় কাল্পনিক ডামি ঈশ্বর ও বানোয়াট উপাস্যসমূহ (مَّا كَانُوا۟ يَفْتَرُونَ) তাদের কাছ থেকে সম্পূর্ণ হারিয়ে ও ভ্যানিশ হয়ে গেল!",
    modern_translation_en: "Observe (ٱنظُرْ) how they generated false data against their own processors (كَذَبُوا۟ عَلَىٰٓ أَنفُسِهِمْ); and how all that they used to invent and fabricate (مَّا كَانُوا۟ يَفْتَرُونَ) has vanished and abandoned them completely!",
    core_meaning_bn: "মিথ্যাচারীদের আত্মপ্রবঞ্চনার উন্মোচন এবং তাদের উদ্ভাবিত সমস্ত ভিত্তিহীন ধারণার চূড়ান্ত নিঃশেষ।",
    core_meaning_en: "Self-delusion of truth-deniers exposed as all their fabricated ideologies evaporate into non-existence.",
    meta_bn: "Cognitive Self-Deception & Annihilation of Fabricated Ideologies",
    meta_en: "Cognitive Self-Deception & Annihilation of Fabricated Ideologies",
    lexicon_modern_notes: "কাযাবূ আলা আনফুসিহিম (كَذَبُوا۟ عَلَىٰٓ أَنفُسِهِمْ - আত্মপ্রতারণামূলক মিথ্যাচার)। ইফতারউন (يَفْتَرُونَ - ভিত্তিহীন কাল্পনিক কোড তৈরি)।"
  },
  26: {
    modern_translation_bn: "আর তারা অন্যান্য নেটওয়ার্ক নোডকে সত্যের এই লাইভ ব্যান্ডউইথ থেকে বিরত রাখে (يَنْهَوْنَ عَنْهُ) এবং নিজেরাও এর সিগন্যাল থেকে বহু দূরে সরে থাকে (وَيَنْـَٔوْنَ عَنْهُ); প্রকৃতপক্ষে তারা স্বয়ং নিজেদের আত্মিক অস্তিত্ব ছাড়া অন্য কাউকে ধ্বংস করছে না (وَإِن يُهْلِكُونَ إِلَّآ أَنفُسَهُمْ), অথচ তাদের সেন্সর তা উপলব্ধি করতেই পারছে না (وَمَا يَشْعُرُونَ)।",
    modern_translation_en: "And they forbid others from this live transmission of truth (يَنْهَوْنَ عَنْهُ) while distancing themselves far from it (وَيَنْـَٔوْنَ عَنْهُ); yet they destroy none other than their own soul-nodes (وَإِن يُهْلِكُونَ إِلَّآ أَنفُسَهُمْ), though their sensors fail to perceive it (وَمَا يَشْعُرُونَ).",
    core_meaning_bn: "সত্যের প্রচার রুদ্ধ করতে চাওয়া অপশক্তির আত্মবিনাশী অজ্ঞতা ও সংবেদনহীনতা।",
    core_meaning_en: "Suppression of truth ultimately recoils upon the suppressors, destroying their own existential core unconsciously.",
    meta_bn: "Information Suppression & Unconscious Self-Destruction",
    meta_en: "Information Suppression & Unconscious Self-Destruction",
    lexicon_modern_notes: "য়ানহাওনা (يَنْهَوْنَ - সিগন্যাল ব্লকিং)। ইয়ানআওনা (يَنْـَٔوْنَ - দূরে অবস্থান)। ইউহলিকূনা (يُهْلِكُونَ - আত্মবিনাশ)।"
  },
  28: {
    modern_translation_bn: "বরং পূর্বে তারা তাদের অভ্যন্তরীণ মেমোরি ও ওওএস ড্রাইভে যা কিছু গোপন রাখত (مَّا كَانُوا۟ يُخْفُونَ), তা এখন তাদের সামনে সম্পূর্ণ উন্মোচিত হয়ে পড়েছে; আর যদি তাদেরকে পার্থিব সিমুলেশনে পুনরায় ফেরতও পাঠানো হতো (وَلَوْ رُدُّوا۟), তবুও তারা সেই একই নিষিদ্ধ ধ্বংসাত্মক ত্রুটির দিকে ফিরে যেত যা থেকে তাদের নিষেধ করা হয়েছিল; এবং নিশ্চয়ই তারা চরম অসত্য ও অসঙ্গতিপূর্ণ ডেটা জেনারেটর (لَكَـٰذِبُونَ)।",
    modern_translation_en: "Rather, that which they used to conceal previously within their memory drives (مَّا كَانُوا۟ يُخْفُونَ) has now become fully exposed before them; and even if they were sent back into the worldly simulation (وَلَوْ رُدُّوا۟), they would inevitably relapse into that which was forbidden to them; for indeed they are ingrained falsifiers of data (لَكَـٰذِبُونَ).",
    core_meaning_bn: "অন্তরের লুকায়িত কুপ্রবৃত্তির প্রকাশ এবং সুযোগ পেলেও পুনরাবৃত্তিমূলক অবাধ্যতায় ফিরে যাওয়ার চরম মানসিক ব্যাধি।",
    core_meaning_en: "Exposure of buried hypocrisy; chronic pathological inclination to relapse into rebellion even if reset into reality.",
    meta_bn: "Data De-crypting & Pathological Behavioral Relapse",
    meta_en: "Data De-crypting & Pathological Behavioral Relapse",
    lexicon_modern_notes: "ইউখফূনা (يُخْفُونَ - মেমোরিতে গোপন রাখা)। রুদ্দূ (رُدُّوا - রিবুট/পুনরায় পাঠানো)। কাযিবূন (لَكَـٰذِبُونَ - ইনভ্যারিয়েন্ট ফলসিফায়ার)।"
  },
  29: {
    modern_translation_bn: "এবং তারা অহংকারভরে বলেছিল: ‘আমাদের এই পার্থিব বায়োলজিক্যাল জীবনের (حَيَاتُنَا ٱلدُّنْيَا) বাইরে আর কোনো অস্তিত্ব নেই, এবং মৃত্যুর পর আমাদের ডেটা রিকনস্ট্রাকশন বা পুনরুত্থান (بِمَبْعُوثِينَ) কখনোই সম্ভব নয়।’",
    modern_translation_en: "And they claim: 'There is nothing beyond this transient worldly biological lifespan (حَيَاتُنَا ٱلدُّنْيَا), and we shall never undergo data reconstruction or resurrection (بِمَبْعُوثِينَ).'",
    core_meaning_bn: "জড়বাদী বস্তুবাদী দর্শনের সংকীর্ণতা যা আখেরাত ও পুনরুত্থানের মহাজাগতিক সত্যকে অস্বীকার করে।",
    core_meaning_en: "Reductionist materialist denial of the post-biological data reconstruction and quantum resurrection.",
    meta_bn: "Materialistic Reductionism & Rejection of Quantum Resurrection",
    meta_en: "Materialistic Reductionism & Rejection of Quantum Resurrection",
    lexicon_modern_notes: "হায়াতুনাদ দুনয়া (حَيَاتُنَا ٱلدُّنْيَا - নিম্ন পার্থিব বায়োলজিক্যাল লাইফ)। মাব‘ঊসীন (بِمَبْعُوثِينَ - পুনরুত্থিত ডেটাসেট)।"
  },
  30: {
    modern_translation_bn: "আর তুমি যদি সেই দৃশ্য প্রত্যক্ষ করতে যখন তাদেরকে তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের কেন্দ্রীয় অডিট টার্মিনালে দাঁড় করানো হবে (وُقِفُوا۟ عَلَىٰ رَبِّهِمْ)! তিনি বলবেন: ‘এই পুনরুত্থান ও মহাজাগতিক হিসাব কি অকাট্য পরম সত্য ও অবজেক্টিভ রিয়ালিটি (بِٱلْحَقِّ) নয়?’ তারা বাধ্য হয়ে স্বীকার করবে: ‘হ্যাঁ, আমাদের প্রতিপালকের শপথ, এটিই পরম সত্য!’ তিনি বলবেন: ‘তবে তোমরা যে অবিরতভাবে সত্যের লাইভ সিগন্যাল ডিনাই ও ব্লক করতে (تَكْفُرُونَ), তার অনিবার্য আউটপুট হিসেবে এই সিস্টেমিক ধ্বংস ও শাস্তি ভোগ করো (فَذُوقُوا۟ ٱلْعَذَابَ)!’",
    modern_translation_en: "If only you could see when they are made to stand before their Supreme System Architect (وُقِفُوا۟ عَلَىٰ رَبِّهِمْ)! He will say: 'Is not this resurrection and cosmic audit the absolute objective truth (بِٱلْحَقِّ)?' They will confess: 'Yes, by our Lord!' He will decree: 'Then experience the corrective torment (فَذُوقُوا۟ ٱلْعَذَابَ) for having persistently suppressed and blocked the signal of truth (تَكْفُرُونَ)!'",
    core_meaning_bn: "চূড়ান্ত হিসাব দিবসে সত্যের মুখোমুখি হয়ে অস্বীকারকারীদের স্বীকারোক্তি ও শাস্তির অমোঘ বাস্তবতা।",
    core_meaning_en: "Inevitability of acknowledging objective reality at the terminal audit, followed by deterministic consequences of denial.",
    meta_bn: "Terminal Confrontation with Absolute Objective Reality",
    meta_en: "Terminal Confrontation with Absolute Objective Reality",
    lexicon_modern_notes: "উকিফূ (وُقِفُوا - অডিটে দণ্ডায়মান)। আল-হাক্ব (بِٱلْحَقِّ - অবজেক্টিভ রিয়ালিটি)। তাকফুরূন (تَكْفُرُونَ - সিগন্যাল ব্লকিং)।"
  },
  32: {
    modern_translation_bn: "আর এই ক্ষণস্থায়ী পার্থিব জীবন (ٱلْحَيَوٰةُ ٱلدُّنْيَآ) একটি স্বল্পমেয়াদী খেলা ও দৃষ্টিবিভ্রমকারী সিমুলেশন (لَعِبٌۭ وَلَهْوٌۭ) বৈ কিছু নয়; আর যারা সার্বক্ষণিক সতর্কতা ও সিস্টেমিক প্রটেকশন বা তাকওয়া (يَتَّقُونَ) বজায় রাখে, তাদের জন্য আখিরাতের চূড়ান্ত স্থায়ী ডোমেন (وَلَلدَّارُ ٱلْـَٔاخِرَةُ) বহুগুণ শ্রেষ্ঠ ও স্থায়ী; তবুও কি তোমরা তোমাদের বিচারবুদ্ধি ও কগনিটিভ প্রসেসর প্রয়োগ করবে না (أَفَلَا تَعْقِلُونَ)?",
    modern_translation_en: "And this worldly biological existence (ٱلْحَيَوٰةُ ٱلدُّنْيَآ) is nothing but a temporary simulation and sensory distraction (لَعِبٌۭ وَلَهْوٌۭ); while the eternal realm of the Hereafter (وَلَلدَّارُ ٱلْـَٔاخِرَةُ) is incomparably superior for those who maintain operational caution and systemic alignment or Taqwa (يَتَّقُونَ); will you not then utilize your cognitive intellect (أَفَلَا تَعْقِلُونَ)?",
    core_meaning_bn: "পার্থিব সিমুলেশনের ক্ষণস্থায়িত্বের তুলনায় আখিরাতের অনন্ত জীবনের শ্রেষ্ঠত্ব এবং বিবেক-বুদ্ধি প্রয়োগের তাগিদ।",
    core_meaning_en: "Transience of earthly simulation versus the permanence of the eternal realm, demanding rigorous intellectual contemplation.",
    meta_bn: "Sensory Simulation vs Eternal Reality & Cognitive Intellect",
    meta_en: "Sensory Simulation vs Eternal Reality & Cognitive Intellect",
    lexicon_modern_notes: "লা‘ইবুন ওয়া লাহবুন (لَعِبٌۭ وَلَهْوٌۭ - ক্ষণস্থায়ী সিমুলেশন ও বিনোদন)। আদ-দারুল আখিরাহ (ٱلْـَٔاخِرَةُ - স্থায়ী ডোমেন)। তা‘ক্বিলূন (تَعْقِلُونَ - কগনিটিভ প্রসেসিং)।"
  },
  38: {
    modern_translation_bn: "আর এই গ্রহীয় জীবমণ্ডল বা পৃথিবীতে (فِى ٱلْأَرْضِ) বিচরণশীল এমন কোনো জৈবিক প্রাণী নেই এবং ডানায় ভর করে বায়ুমণ্ডলে উড্ডয়নশীল কোনো পাখি নেই—যারা তোমাদের মতো সুসংগঠিত জৈবিক প্রজাতি বা কমিউনিটি (أُمَمٌ أَمْثَالُكُم) নয়! এই মহাজাগতিক মাস্টার ব্লুপ্রিন্ট ও কিতাবে (فِى ٱلْكِتَـٰبِ) আমরা কোনো একটি ক্ষুদ্রাতিক্ষুদ্র ডাটাও বাদ বা অসঙ্গত রাখিনি; অতঃপর তাদের সকলকেই তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের দিকে সেন্ট্রালি একত্রিত ও সমাবেশ (يُحْشَرُونَ) করা হবে।",
    modern_translation_en: "And there is no biological creature crawling upon the earth (فِى ٱلْأَرْضِ), nor any bird navigating the atmosphere with its wings, except that they constitute organized species and communities (أُمَمٌ أَمْثَالُكُم) like yourselves. We have not omitted or neglected a single datum within the master cosmic blueprint or Register (فِى ٱلْكِتَـٰبِ); then unto their Supreme System Architect they shall all be gathered (يُحْشَرُونَ).",
    core_meaning_bn: "সমস্ত জীব ও পাখির সুসংহত জাতিগত সংগঠন, মহাজাগতিক কিতাবের সামগ্রিকতা এবং চূড়ান্ত সমাবেশের জৈবিক বিধান।",
    core_meaning_en: "Ecosystemic organization of all species as social communities; completeness of the cosmic ledger and ultimate convergence.",
    meta_bn: "Biological Taxonomy, Ecosystemic Sociometry & Complete Cosmic Ledger",
    meta_en: "Biological Taxonomy, Ecosystemic Sociometry & Complete Cosmic Ledger",
    lexicon_modern_notes: "উমামুন আমছালুকুম (أُمَمٌ أَمْثَالُكُم - তোমাদের মতো সুসংগঠিত জৈবিক প্রজাতি)। আল-কিতাব (ٱلْكِتَـٰبِ - মহাজাগতিক সেন্ট্রাল ডেটাবেজ)।"
  },
  41: {
    modern_translation_bn: "বরং চরম বিপর্যয় বা ক্র্যাশের মুহূর্তে তোমরা কেবলমাত্র তাঁরই কেন্দ্রীয় সোর্সে কল বা সিগন্যাল পাঠাও (إِيَّاهُ تَدْعُونَ); অতঃপর তিনি যদি তাঁর ইউনিভার্সাল ল অনুযায়ী চান তবে যে ক্রাইসিসের জন্য তোমরা তাঁর কাছে ডাকো তা সমাধান করে দেন, আর তোমরা তাঁর সমকক্ষ বানানো কাল্পনিক ডামি সাব-সিস্টেমদের (مَا تُشْرِكُونَ) সম্পূর্ণ ভুলে যাও!",
    modern_translation_en: "Nay, it is exclusively to His central Source that you transmit distress signals (إِيَّاهُ تَدْعُونَ); then, if His universal laws decree, He relieves that crisis for which you petitioned Him, and you completely forget those dummy sub-systems you had associated alongside Him (مَا تُشْرِكُونَ)!",
    core_meaning_bn: "চরম সংকটে মানুষের সহজাত একত্ববাদী প্রবৃত্তি জাগ্রত হওয়া এবং কৃত্রিম উপাস্যদের নিষ্ফলতার প্রমাণ।",
    core_meaning_en: "Instinctive singular reliance on the primordial Source during catastrophic emergencies, exposing the impotence of idols.",
    meta_bn: "Emergency Distress Telemetry & Evaporation of Polytheistic Subsystems",
    meta_en: "Emergency Distress Telemetry & Evaporation of Polytheistic Subsystems",
    lexicon_modern_notes: "তাদ‘ঊন (تَدْعُونَ - বিপদে সিগন্যাল প্রেরণ)। তনসাওনা মা তুশরিকূন (تَنسَوْنَ مَا تُشْرِكُونَ - কৃত্রিম সাবসিস্টেম বিস্মরণ)।"
  },
  42: {
    modern_translation_bn: "আর তোমার পূর্বেও আমরা অতীতে বহু মানব সম্প্রদায় ও প্রজন্মের কাছে সতর্ককারী মেসেঞ্জার ও ওওএস গাইড পাঠিয়েছিলাম; অতঃপর যখন তারা নিয়ম লঙ্ঘন করল, আমরা তাদের চরম অভাব-অনটন ও জৈবিক বিপর্যয় দিয়ে পাকড়াও করলাম (فَأَخَذْنَـٰهُم بِٱلْبَأْسَآءِ وَٱلضَّرَّآءِ), যেন তারা নিজেদের অহংকার ভেঙে সিস্টেমিক বিনয় ও সমর্পণের প্রটোকলে (يَتَضَرَّعُونَ) ফিরে আসে।",
    modern_translation_en: "And We certainly dispatched warning messengers and system manuals to civilizations before you; then, when they transgressed, We disciplined them through severe scarcity, hardship, and affliction (فَأَخَذْنَـٰهُم بِٱلْبَأْسَآءِ وَٱلضَّرَّآءِ) so that they might break their systemic arrogance and humble themselves in compliance (يَتَضَرَّعُونَ).",
    core_meaning_bn: "বিপদের মাধ্যমে অহংকার চূর্ণ করে পরম শক্তির প্রতি বিনীত হওয়ার ঐশী পরীক্ষাপদ্ধতি।",
    core_meaning_en: "Tribulation and adversity applied as corrective pressure to break cognitive pride and cultivate humble surrender.",
    meta_bn: "Adversity as Corrective Systemic Calibration",
    meta_en: "Adversity as Corrective Systemic Calibration",
    lexicon_modern_notes: "বা’সা ওয়া দাররা (بِٱلْبَأْسَآءِ وَٱلضَّرَّآءِ - কাঠিন্য ও জৈবিক সংকট)। ইয়াতাদাররা‘ঊন (يَتَضَرَّعُونَ - বিনয়ী সমর্পণ)।"
  },
  43: {
    modern_translation_bn: "অতএব যখন তাদের ওপর আমাদের সিস্টেমিক কারেক্টিভ ফোর্স বা শাস্তি নেমে এল, তখন তারা কেন বিনয় ও সমর্পণে অবনত হলো না? বরং তাদের কগনিটিভ কোর ও হৃদয় আরও কঠিন এবং পাথুরে হয়ে গেল (قَسَتْ قُلُوبُهُمْ), আর বিশৃঙ্খলাকারী এন্ট্রপিক ফোর্স শয়তান (ٱلشَّيْطَـٰنُ) তাদের ধ্বংসাত্মক ও ভুল অপকর্মসমূহকে তাদের মস্তিষ্কে মনোরম ও আকর্ষণীয় আকারে উপস্থাপন করল!",
    modern_translation_en: "Why then, when Our corrective systemic impact struck them, did they not humble themselves? Instead, their cognitive cores and hearts grew hardened (قَسَتْ قُلُوبُهُمْ), and the entropic force of Shaytan (ٱلشَّيْطَـٰنُ) beautified and made alluring to them the corrupt algorithms they were executing!",
    core_meaning_bn: "হৃদয় কঠিন হওয়া এবং শয়তানি বিভ্রান্তিতে মন্দ কাজকে ভালো মনে করার মনস্তাত্ত্বিক ভ্রান্তি।",
    core_meaning_en: "Hardening of the cognitive core; cognitive distortion where entropic noise embellishes destructive behaviors.",
    meta_bn: "Hardening of Cognitive Core & Entropic Aesthetic Distortion",
    meta_en: "Hardening of Cognitive Core & Entropic Aesthetic Distortion",
    lexicon_modern_notes: "ক্বাসাত ক্বুলূবুহুম (قَسَتْ قُلُوبُهُمْ - কগনিটিভ কোরের অনড় কাঠিন্য)। আশ-শায়ত্বান (ٱلشَّيْطَـٰنُ - বিভ্রান্তিকর এন্ট্রপিক ড্রাইভ)।"
  },
  44: {
    modern_translation_bn: "অতঃপর তাদেরকে যে সিস্টেমিক সতর্কর্তাবার্তা স্মরণ করিয়ে দেওয়া হয়েছিল তারা যখন তা পুরোপুরি ভুলে মেমোরি থেকে মুছে ফেলল, তখন আমরা তাদের পরীক্ষার জন্য সমস্ত পার্থিব প্রাচুর্য ও সম্ভাবনার প্রবেশদ্বার উন্মুক্ত করে দিলাম (فَتَحْنَا عَلَيْهِمْ أَبْوَٰبَ كُلِّ شَىْءٍ); অবশেষে তাদের যা দেওয়া হয়েছিল তা নিয়ে যখন তারা অহংকারী আনন্দে মেতে উঠল, তখন হঠাৎ করে আকস্মিক ক্র্যাশে আমরা তাদের পাকড়াও করলাম (أَخَذْنَـٰهُم بَغْتَةًۭ); তখন তারা চরম হতাশা ও স্থবিরতায় (مُّبْلِسُونَ) স্তব্ধ হয়ে গেল!",
    modern_translation_en: "Then, when they deliberately forgot and erased the algorithmic warnings they had been reminded of, We opened wide for them the floodgates of all worldly abundance (فَتَحْنَا عَلَيْهِمْ أَبْوَٰبَ كُلِّ شَىْءٍ); until, just as they were rejoicing arrogantly in what they were granted, We seized them in an abrupt catastrophic crash (أَخَذْنَـٰهُم بَغْتَةًۭ), whereupon they were plunged into absolute entropic despair and paralysis (مُّبْلِسُونَ)!",
    core_meaning_bn: "অবাধ্যতায় মেতে থাকা জাতির ওপর আকস্মিক ধ্বংস নামার পূর্বে প্রাচুর্যের পরীক্ষা ও চরম নিরাশার পতন।",
    core_meaning_en: "Temporary worldly surplus as a systemic stress-test before an abrupt, irreversible collapse into utter despair.",
    meta_bn: "Abundance Stress-Testing & Sudden Catastrophic System Crash",
    meta_en: "Abundance Stress-Testing & Sudden Catastrophic System Crash",
    lexicon_modern_notes: "বাগদাতান (بَغْتَةً - আকস্মিক ক্র্যাশ)। মুববিসূন (مُّبْلِسُونَ - চরম এন্ট্রপিক নিরাশা ও প্যারালিসিস)।"
  },
  45: {
    modern_translation_bn: "অতঃপর যে জাতি সিস্টেমিক ভারসাম্য বিনষ্ট ও চরম অবিচার (ظَلَمُوا۟) করেছিল, তাদের অস্তিত্বের মূল শিকড় পুরোপুরি কেটে নির্মূল করে দেওয়া হলো (فَقُطِعَ دَابِرُ ٱلْقَوْمِ); আর সমস্ত পজিটিভ এনার্জি ফিডব্যাক ও কৃতজ্ঞতা (وَٱلْحَمْدُ) একমাত্র আল্লাহ—সমগ্র বিশ্বজগতের সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালকের জন্য!",
    modern_translation_en: "Thus the very roots of the population who committed systemic injustice and entropy (ظَلَمُوا۟) were severed and eliminated (فَقُطِعَ دَابِرُ ٱلْقَوْمِ); and all positive energy feedback and praise (وَٱلْحَمْدُ) belongs exclusively to Allah, the Sustainer and Architect of all cosmic domains!",
    core_meaning_bn: "অন্যায়ের মূলোৎপাটন এবং বিশ্বজগতের প্রতিপালকের পরম ইনসাফের জয়গান।",
    core_meaning_en: "Systemic extirpation of unjust nodes, restoring cosmic equilibrium with universal praise to the Architect.",
    meta_bn: "Extirpation of Systemic Injustice & Universal Equilibrium Praise",
    meta_en: "Extirpation of Systemic Injustice & Universal Equilibrium Praise",
    lexicon_modern_notes: "দাবির (دَابِرُ - মূল শিকড়)। জালামূ (ظَلَمُوا - এন্ট্রপি ও অবিচার)। আল-হামদু (وَٱلْحَمْدُ - পজিটিভ ফিডব্যাক)।"
  },
  48: {
    modern_translation_bn: "আর আমরা মেসেঞ্জার ও ওওএস গাইডদের কেবল শুভসংবাদের অপ্টিমাইজেশন প্রেরক (مُبَشِّرِينَ) এবং সিস্টেম ক্র্যাশের সতর্ককারী (مُنذِرِينَ) হিসেবেই প্রেরণ করি; অতএব যে কেউ সত্যে রেজোন্যান্ট বিশ্বাস স্থাপন করবে (ءَامَنَ) এবং নিজের ত্রুটি সংশোধন ও ওওএস সংস্কার করবে (وَأَصْلَحَ), তাদের কোনো সিস্টেমেটিক ভীতি নেই (فَلَا خَوْفٌ عَلَيْهِمْ) এবং তারা কখনোই কোনো এন্ট্রপিক বিষাদে নিমজ্জিত হবে না (وَلَا هُمْ يَحْزَنُونَ)।",
    modern_translation_en: "And We do not send the warning messengers except as carriers of optimizing glad tidings (مُبَشِّرِينَ) and announcers of systemic crash warnings (مُنذِرِينَ); so whoever establishes resonant alignment (ءَامَنَ) and reforms his operational algorithms (وَأَصْلَحَ), there shall be no systemic fear upon them (فَلَا خَوْفٌ عَلَيْهِمْ), nor shall they ever endure entropic grief (وَلَا هُمْ يَحْزَنُونَ).",
    core_meaning_bn: "রাসূলগণের দায়িত্ব হলো সুসংবাদ ও সতর্কবার্তা দেওয়া; আর যারা নিজেদের সংশোধন করে তাদের কোনো ভয় ও হতাশা থাকে না।",
    core_meaning_en: "Messengers dispatched as optimistic optimizers and systemic monitors; zero dread or grief for self-correcting nodes.",
    meta_bn: "Messengers as Telemetric Calibrators & Immunity of Reformed Nodes",
    meta_en: "Messengers as Telemetric Calibrators & Immunity of Reformed Nodes",
    lexicon_modern_notes: "মুবাসসিরীন (مُبَشِّرِينَ - সুসংবাদের অপটিমাইজার)। মুনযিরীন (مُنذِرِينَ - ক্র্যাশ ওয়ার্নার)। আসলাহা (أَصْلَحَ - ওওএস সংস্কার)।"
  },
  49: {
    modern_translation_bn: "আর যারা আমাদের সৃষ্টিতাত্ত্বিক প্রমাণ, গাণিতিক নিদর্শন ও আয়াতসমূহকে মিথ্যা প্রতিপন্ন ও ডিলিট করে দিয়েছে (كَذَّبُوا۟ بِـَٔايَـٰتِنَا), তাদের অবাধ্যতা ও সত্য লঙ্ঘনের (يَفْسُقُونَ) প্রাকৃতিক প্রতিক্রিয়া হিসেবে তাদের স্পর্শ করবে অনিবার্য শাস্তির এন্ট্রপিক ফিল্ড (يَمَسُّهُمُ ٱلْعَذَابُ)।",
    modern_translation_en: "And those who deny, falsify, and erase Our cosmological proofs and mathematical signs (كَذَّبُوا۟ بِـَٔايَـٰتِنَا), the entropic field of corrective torment shall inevitably strike them (يَمَسُّهُمُ ٱلْعَذَابُ) because of their chronic systemic disobedience and rule-breaking (يَفْسُقُونَ).",
    core_meaning_bn: "আল্লাহর নিদর্শনসমূহ অস্বীকার করা এবং সত্যের সীমা অতিক্রমের অনিবার্য শাস্তি।",
    core_meaning_en: "Rejection of cosmic signs and operational rebellion inevitably activates the corrective feedback loop of punishment.",
    meta_bn: "Sign Denial & Inevitable Feedback of Systemic Corruption",
    meta_en: "Sign Denial & Inevitable Feedback of Systemic Corruption",
    lexicon_modern_notes: "কাযযাবূ (كَذَّبُوا - অস্বীকার/মুছে ফেলা)। ইয়াফসূকূন (يَفْسُقُونَ - সিস্টেমের সীমা অতিক্রম)।"
  },
  51: {
    modern_translation_bn: "আর এই কোরআন ও ওওএস ম্যানুয়ালের মাধ্যমে তুমি কেবল তাদেরই সতর্ক করো—যাদের প্রসেসরে তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের কেন্দ্রীয় অডিটে একত্রিত হওয়ার যৌক্তিক সতর্কতা ও ভীতি রয়েছে (يَخَافُونَ أَن يُحْشَرُوٓا۟ إِلَىٰ رَبِّهِمْ); তাঁর নিয়ন্ত্রণাধীনে তাদের কোনো নিজস্ব সুরক্ষাকারী নেই এবং কোনো সুপারিশকারীও নেই (لَيْسَ لَهُم مِّن دُونِهِۦ وَلِىٌّۭ وَلَا شَفِيعٌۭ)—যেন তারা সার্বক্ষণিক সিস্টেমিক প্রটেকশন বা তাকওয়া (يَتَّقُونَ) অর্জন করতে পারে।",
    modern_translation_en: "And warn with this Quranic system manual those who maintain conscious awareness of being gathered before their Supreme System Architect (يَخَافُونَ أَن يُحْشَرُوٓا۟ إِلَىٰ رَبِّهِمْ); besides Him, they have neither a shielding protector nor any intercessor (لَيْسَ لَهُم مِّن دُونِهِۦ وَلِىٌّۭ وَلَا شَفِيعٌۭ)—so that they may cultivate operational vigilance and Taqwa (يَتَّقُونَ).",
    core_meaning_bn: "কুরআনের মাধ্যমে পরকালের জবাবদিহিতা সম্পর্কে সতর্কীকরণ এবং আল্লাহর একক আশ্রয়ের প্রতি আহ্বান।",
    core_meaning_en: "Warning directed at those conscious of the ultimate convergence before the Architect, devoid of false intercessors.",
    meta_bn: "Telemetric Warning for Conscientious Observers & Zero Proxy Arbiters",
    meta_en: "Telemetric Warning for Conscientious Observers & Zero Proxy Arbiters",
    lexicon_modern_notes: "ইউহশারূ (يُحْشَرُوٓا - সেন্ট্রাল অ্যাসেম্বলি)। শাফী‘ (شَفِيعٌ - মধ্যস্থতাকারী/ইন্টারসেসর)। ইয়াত্তাখূন (يَتَّقُونَ - সিস্টেমিক প্রটেকশন)।"
  },
  52: {
    modern_translation_bn: "আর যারা সকাল-সন্ধ্যায় তাদের সুপ্রীমিক সিস্টেম আর্কিটেক্টের সান্নিধ্য চেয়ে তাঁর কাছে আকুল আবেদন বা সিগন্যাল পাঠায় (يَدْعُونَ رَبَّهُم بِٱلْغَدَوٰةِ وَٱلْعَشِىِّ يُرِيدُونَ وَجْهَهُۥ), তুমি কখনোই তাদের তোমার নেটওয়ার্ক সার্কেল থেকে বিতাড়িত করো না; তাদের কোনো অডিট লগের দায়িত্ব তোমার ওপর নেই, আর তোমার কোনো অডিটের দায়ও তাদের ওপর নেই; অতএব তুমি যদি তাদের বহিষ্কার করো তবে তুমি নিজেই সিস্টেমিক সুবিচার লঙ্ঘনকারীদের (ٱلظَّـٰلِمِينَ) দলভুক্ত হয়ে পড়বে।",
    modern_translation_en: "And do not turn away or expel those network nodes who invoke their Supreme System Architect morning and evening, seeking His supreme presence (يَدْعُونَ رَبَّهُم بِٱلْغَدَوٰةِ وَٱلْعَشِىِّ يُرِيدُونَ وَجْهَهُۥ); you are not accountable for their audit telemetry, nor are they accountable for yours; so if you were to expel them, you would yourself become among the violators of systemic justice (ٱلظَّـٰلِمِينَ).",
    core_meaning_bn: "নিষ্ঠাবান প্রার্থনাকারী দুর্বল ও বঞ্চিতদের সমাজ থেকে দূরে না ঠেলার নির্দেশ এবং ব্যক্তিগত জবাবদিহিতার বিধান।",
    core_meaning_en: "Prohibition against disenfranchising humble, dedicated nodes seeking the Source; strict delineation of individual telemetry.",
    meta_bn: "Preservation of Sincere Devotional Nodes & Delineation of Telemetry",
    meta_en: "Preservation of Sincere Devotional Nodes & Delineation of Telemetry",
    lexicon_modern_notes: "গাদাত ওয়া আশী (بِٱلْغَدَوٰةِ وَٱلْعَشِىِّ - সকাল-সন্ধ্যা/ক্রমাগত সাইকেল)। ওয়াজহাহু (وَجْهَهُ - পরম ফেস/দিকনির্দেশনা)। জালিমীন (ٱلظَّـٰلِمِينَ - সুবিচার লঙ্ঘনকারী)।"
  },
  55: {
    modern_translation_bn: "আর এভাবেই আমরা আমাদের সৃষ্টিতাত্ত্বিক প্রমাণ ও আয়াতসমূহকে অত্যন্ত সুস্পষ্ট ও বিস্তারিতভাবে ডিকোড করি (نُفَصِّلُ ٱلْـَٔايَـٰتِ), যাতে করে অপরাধী ও সিস্টেম লঙ্ঘনকারীদের পথ (سَبِيلُ ٱلْمُجْرِمِينَ) পুরোপুরি উন্মোচিত ও স্পষ্টভাবে চিহ্নিত হয়ে যায়!",
    modern_translation_en: "And thus do We distinctly detail and decode Our cosmological signs and verses (نُفَصِّلُ ٱلْـَٔايَـٰتِ), so that the deceptive trajectory and destructive path of the system offenders (سَبِيلُ ٱلْمُجْرِمِينَ) may become fully exposed and recognized!",
    core_meaning_bn: "আয়াতসমূহের স্পষ্ট ব্যাখ্যার উদ্দেশ্য হলো অপরাধী ও সত্যবিরোধীদের পথকে সুস্পষ্টভাবে চিহ্নিত করা।",
    core_meaning_en: "Comprehensive articulation of divine verses designed to expose and isolate the malicious trajectories of criminal nodes.",
    meta_bn: "Decoding Verses to Expose Malicious Systemic Trajectories",
    meta_en: "Decoding Verses to Expose Malicious Systemic Trajectories",
    lexicon_modern_notes: "নুফাসসিলু (نُفَصِّلُ - বিস্তারিত ডিকোড করা)। সাবীলুল মুজরিমীন (سَبِيلُ ٱلْمُجْرِمِينَ - অপরাধীদের ধ্বংসাত্মক ট্র্যাক)।"
  },
  59: {
    modern_translation_bn: "আর তাঁরই নিয়ন্ত্রণাধীনে রয়েছে সমগ্র ইন্দ্রিয়াতীত ও অদৃশ্য ইউনিভার্সের যাবতীয় মাস্টার কি বা চাবিকাঠি (مَفَاتِحُ ٱلْغَيْبِ), যা তিনি ব্যতীত অন্য কোনো সত্তা জানতে পারে না; এবং তিনি ভূপৃষ্ঠ ও মহাসমুদ্রের অতল গহ্বরে (فِى ٱلْبَرِّ وَٱلْبَحْرِ) যা কিছু রয়েছে তার প্রতিটি অণু সম্পর্কে সম্যক অবগত; এমনকি এমন কোনো গাছের পাতাও ঝরে পড়ে না (مَا تَسْقُطُ مِن وَرَقَةٍ) যা তাঁর জ্ঞাতসারে ঘটে না, আর পৃথিবীর অন্ধকার মাটির স্তরে এমন কোনো ক্ষুদ্রাতিক্ষুদ্র বীজ (حَبَّةٍۢ فِى ظُلُمَـٰتِ ٱلْأَرْضِ) কিংবা কোনো আর্দ্র বা শুষ্ক বস্তু (رَطْبٍۢ وَلَا يَابِسٍ) নেই—যা একটি সুস্পষ্ট মহাজাগতিক মাস্টার ডেটাবেজ বা কিতাবে (كِتَـٰبٍۢ مُّبِينٍ) লিপিবদ্ধ নেই!",
    modern_translation_en: "And with Him are the master encryption keys of the unseen universe (مَفَاتِحُ ٱلْغَيْبِ)—none knows them except Him; and He knows every particle throughout the terrestrial landscape and deep oceanic depths (فِى ٱلْبَرِّ وَٱلْبَحْرِ); not a single leaf drops from a branch (مَا تَسْقُطُ مِن وَرَقَةٍ) except that He has telemetry of it, nor is there any microscopic seed within the dark subterranean layers of earth (حَبَّةٍۢ فِى ظُلُمَـٰتِ ٱلْأَرْضِ), nor anything moist or dry (رَطْبٍۢ وَلَا يَابِسٍ), except that it is documented in an unambiguous master cosmic register (كِتَـٰبٍۢ مُّبِينٍ)!",
    core_meaning_bn: "গায়েবের চাবিকাঠি ও জল-স্থলের প্রতিটি অণু-পরমাণুর ওপর বিশ্বস্রষ্টার নিখুঁত সর্বব্যাপী জ্ঞান ও মহাজাগতিক রেকর্ডের বিস্ময়কর প্রমাণ।",
    core_meaning_en: "Omniscient quantum telemetry over all unseen matrices, terrestrial ecologies, subterranean seeds, and botanical events in the universal ledger.",
    meta_bn: "Omniscient Quantum Telemetry & The Unseen Master Ledger",
    meta_en: "Omniscient Quantum Telemetry & The Unseen Master Ledger",
    lexicon_modern_notes: "মাফাতিহুল গায়ব (مَفَاتِحُ ٱلْغَيْبِ - অদৃশ্য জগতের এনক্রিপশন কি)। কিতাবুম মুবীন (كِتَـٰبٍۢ مُّبِينٍ - সুস্পষ্ট সেন্ট্রাল কসমিক ডেটাবেজ)।"
  },
  60: {
    modern_translation_bn: "আর তিনিই সেই সুপ্রীম আর্কিটেক্ট—যিনি রাতের অন্ধকারে বিশ্রামের সময় তোমাদের বায়োলজিক্যাল কনশাসনেস বা চেতনা সাময়িকভাবে সাসপেন্ড বা প্রত্যাহার করে নেন (يَتَوَفَّىٰكُم بِٱلَّيْلِ) এবং দিনের বেলায় তোমরা তোমাদের কর্মপ্রবাহে যা কিছু উপার্জন করো (مَا جَرَحْتُم بِٱلنَّهَارِ) তা পরিপূর্ণভাবে জানেন; অতঃপর দিনের আলোয় তোমাদের পুনরায় জাগিয়ে তোলেন (يَبْعَثُكُمْ فِيهِ) যাতে তোমাদের নির্ধারিত অপারেশনাল লাইফ-উইন্ডো (أَجَلٌۭ مُّسَمًّى) পূর্ণ হয়; পরিশেষে তাঁরই সেন্ট্রাল সার্ভারে তোমাদের ফাইনাল রিটার্ন (مَرْجِعُكُمْ), অতঃপর তিনি তোমাদের আজীবনের প্রসেসিং করা সমস্ত আমল ও ডেটা তোমাদের সামনে স্পষ্ট করে তুলে ধরবেন।",
    modern_translation_en: "And He is the Supreme Architect who temporarily suspends your biological consciousness during the night cycle (يَتَوَفَّىٰكُم بِٱلَّيْلِ) and fully knows whatever you execute during the day (مَا جَرَحْتُم بِٱلنَّهَارِ); then He reactivates you therein so that your decreed operational runtime window (أَجَلٌۭ مُّسَمًّى) may be fulfilled; ultimately unto His central server is your final return (مَرْجِعُكُمْ), whereafter He will disclose to you the complete analytics of what you used to process.",
    core_meaning_bn: "নিদ্রাকালে চেতনার সাময়িক প্রত্যাহার, দিবসের কর্মকাণ্ডের নিখুঁত লগ এবং জীবনের নির্ধারিত মেয়াদ শেষে আল্লাহর কাছে প্রত্যাবর্তনের বিধান।",
    core_meaning_en: "Biological sleep as temporary suspension of consciousness, awake state as computational runtime until the specified expiration window.",
    meta_bn: "Circadian Consciousness Suspension & Deterministic Runtime Expiration",
    meta_en: "Circadian Consciousness Suspension & Deterministic Runtime Expiration",
    lexicon_modern_notes: "ইয়াতাওয়াফ্ফাকুম বিল-লাইল (يَتَوَفَّىٰكُم بِٱلَّيْلِ - রাত্রিকালে চেতনার সাময়িক সাসপেনশন)। আজালুম মুসাম্মা (أَجَلٌۭ مُّسَمًّى - নির্ধারিত লাইফ-স্প্যান)।"
  },
  61: {
    modern_translation_bn: "আর তিনিই তাঁর দাসদের ওপর পরম সার্বভৌম কর্তৃত্বের অধিকারী (ٱلْقَاهِرُ فَوْقَ عِبَادِهِۦ); এবং তিনি তোমাদের ওপর সার্বক্ষণিক তথ্য-সংগ্রাহক প্রাকৃতিক গার্ড ও ডেটা-লগিং ফোর্স (حَفَظَةً) নিয়োজিত রাখেন; অবশেষে যখন তোমাদের কারো চূড়ান্ত জৈবিক মেয়াদ বা মৃত্যু সমাগত হয় (جَآءَ أَحَدَكُمُ ٱلْمَوْتُ), তখন আমাদের প্রেরিত নির্বাহী প্রাকৃতিক বলসমূহ (মালাইকা বা দূতগণ) (رُسُلُنَا) তার জীবন-প্রবাহের সংযোগ বিচ্ছিন্ন করে দেয় (تَوَفَّتْهُ), আর তারা তাদের নির্ধারিত প্রোগ্রামিং পালনে সামান্যতম ত্রুটি বা বিলম্ব (لَا يُفَرِّطُونَ) করে না!",
    modern_translation_en: "And He holds absolute sovereign dominance over all His servient nodes (ٱلْقَاهِرُ فَوْقَ عِبَادِهِۦ); and He dispatches over you persistent telemetric monitoring forces and data-recording guardians (حَفَظَةً); until when the biological termination of death arrives upon one of you (جَآءَ أَحَدَكُمُ ٱلْمَوْتُ), Our dispatched execution operators and messengers (forces of nature) (رُسُلُنَا) disconnect his operational life-stream (تَوَفَّتْهُ), and they never fail nor lag in executing their deterministic code (لَا يُفَرِّطُونَ)!",
    core_meaning_bn: "বান্দাদের ওপর আল্লাহর সার্বভৌম ক্ষমতা, সার্বক্ষণিক হিফাজতকারী বলসমূহের নিয়োজিত থাকা এবং মৃত্যুর সময় প্রাকৃতিক বিধানের নির্ভুল বাস্তবায়ন।",
    core_meaning_en: "Absolute divine sovereignty executing continuous environmental monitoring and unflinching biological termination protocols via natural agents.",
    meta_bn: "Continuous Telemetric Guardianship & Biological Termination Protocol",
    meta_en: "Continuous Telemetric Guardianship & Biological Termination Protocol",
    lexicon_modern_notes: "হাফাযাহ (حَفَظَةً - তথ্য সংগ্রহকারী প্রহরী/লগার বল)। রুসুলুনা (رُسُلُنَا - আমাদের প্রেরিত নির্বাহী প্রাকৃতিক চালিকাশক্তি)। লা ইউফাররিতূন (لَا يُفَرِّطُونَ - শূন্য ত্রুটি/বিলম্বহীন)।"
  },
  62: {
    modern_translation_bn: "অতঃপর তাদের সকলকে তাদের প্রকৃত অভিভাবক ও সত্যের পরম সোর্স Allah-এর কাছে ফিরিয়ে আনা হবে (رُدُّوٓا۟ إِلَى ٱللَّهِ مَوْلَىٰهُمُ ٱلْحَقِّ); জেনে রাখো, চূড়ান্ত বিচার ও এক্সিকিউটিভ আদেশের একক অধিকার একমাত্র তাঁরই (أَلَا لَهُ ٱلْحُكْمُ); আর তিনি হিসাব গ্রহণ ও ডেটা প্রসেসিংয়ে সর্বাপেক্ষা দ্রুততম ও নিখুঁত সিস্টেম (أَسْرَعُ ٱلْحَـٰسِبِينَ)!",
    modern_translation_en: "Then they are all returned to Allah, their true Master and the Source of absolute objective reality (رُدُّوٓا۟ إِلَى ٱللَّهِ مَوْلَىٰهُمُ ٱلْحَقِّ); unarguably, the ultimate judicial decree and executive prerogative belongs exclusively to Him (أَلَا لَهُ ٱلْحُكْمُ); and He is the swiftest and most instantaneous of all computational auditors (أَسْرَعُ ٱلْحَـٰسِبِينَ)!",
    core_meaning_bn: "প্রকৃত মালিকের কাছে প্রত্যাবর্তন এবং চূড়ান্ত ফয়সালায় দ্রুততম নিখুঁত বিচারকের বিচারিক সার্বভৌমত্ব।",
    core_meaning_en: "Ultimate reconvergence to the true Sovereign; instantaneous and flawless computational auditing of all accounts.",
    meta_bn: "Reconvergence to the True Source & Instantaneous Computational Audit",
    meta_en: "Reconvergence to the True Source & Instantaneous Computational Audit",
    lexicon_modern_notes: "মাওলাহুমুল হাক্ক (مَوْلَىٰهُمُ ٱلْحَقِّ - তাদের পরম সত্য অভিভাবক)। আসরা‘উল হাসিহীন (أَسْرَعُ ٱلْحَـٰسِبِينَ - দ্রুততম হিসাব গ্রহণকারী প্রসেসর)।"
  },
  63: {
    modern_translation_bn: "বলো: ‘কে তোমাদের পার্থিব স্থলভাগ ও গভীর সমুদ্রের দিকভ্রান্তকারী অন্ধকার ও সংকটসমূহ (ظُلُمَـٰتِ ٱلْبَرِّ وَٱلْبَحْرِ) থেকে উদ্ধার করে, যখন তোমরা চরম আকুলতায় প্রকাশ্যে এবং নিভৃতে অত্যন্ত বিনম্র কণ্ঠে তাঁর সেন্ট্রাল সোর্সে প্রার্থনা পাঠাও (تَدْعُونَهُۥ تَضَرُّعًۭا وَخُفْيَةًۭ) যে: “তিনি যদি আমাদের এই মহা-বিপর্যয় থেকে বাঁচিয়ে দেন, তবে আমরা অবশ্যই পরম কৃতজ্ঞ ও অনুগত নোড (ٱلشَّـٰكِرِينَ) হিসেবে পরিচালিত হব”?’",
    modern_translation_en: "Say: 'Who delivers you from the perils and disorienting darknesses of the land and sea (ظُلُمَـٰتِ ٱلْبَرِّ وَٱلْبَحْرِ) when you petition His central Source humbly and in utmost privacy (تَدْعُونَهُۥ تَضَرُّعًۭا وَخُفْيَةًۭ), pledging: \"If He delivers us from this crisis, we shall surely be among the grateful and aligned nodes (ٱلشَّـٰكِرِينَ)\"?'",
    core_meaning_bn: "স্থল ও জলের অন্ধকার সংকটে একমাত্র আল্লাহর করুণার ওপর নির্ভরতা এবং উদ্ধার পাওয়ার পর মানুষের কৃতজ্ঞ থাকার প্রতিশ্রুতি।",
    core_meaning_en: "Deliverance from ecological and navigational perils granted solely by the Creator upon desperate humble supplication.",
    meta_bn: "Navigational Perils & Crisis Telemetry of Grateful Alignment",
    meta_en: "Navigational Perils & Crisis Telemetry of Grateful Alignment",
    lexicon_modern_notes: "জুলুমাতুল বাররি ওয়াল-বাহর (ظُلُمَـٰتِ ٱلْبَرِّ وَٱلْبَحْرِ - স্থল ও সমুদ্রের চরম অন্ধকার সংকটের স্তর)। শাকিরীন (ٱلشَّـٰكِرِينَ - কৃতজ্ঞ ও সুবিন্যস্ত নোড)।"
  },
  65: {
    modern_translation_bn: "বলো: ‘তিনি তোমাদের মাথার উপর থেকে মহাজাগতিক প্রাকৃতিক বিপর্যয় (عَذَابًۭا مِّن فَوْقِكُمْ) কিংবা তোমাদের পদতলের টেকটনিক ফল্ট ও ভূগর্ভস্থ কম্পন (مِن تَحْتِ أَرْجُلِكُمْ) থেকে ধ্বংসাত্মক আযাব প্রেরণ করতে সম্পূর্ণ সক্ষম; অথবা তোমাদের পারস্পরিক মতানৈক্যে বিভিন্ন বিভ্রান্ত উপদলে বিভক্ত করে এক দলকে অন্য দলের হানাহানি ও সিস্টেমিক ধ্বংসের স্বাদ গ্রহণ করাতে পরম ক্ষমতাবান!’ লক্ষ্য করো, আমরা কীভাবে সৃষ্টিতাত্ত্বিক প্রমাণ ও নিদর্শনগুলোকে বহুমুখী দৃষ্টিকোণ থেকে বিশদভাবে ডিকোড করছি (نُصَرِّفُ ٱلْـَٔايَـٰتِ), যাতে তারা এর গভীর বিজ্ঞান অনুধাবন করতে পারে (يَفْقَهُونَ)।",
    modern_translation_en: "Say: 'He is fully Capable of unleashing destructive forces upon you from above your heads (atmospheric and celestial catastrophes) (عَذَابًۭا مِّن فَوْقِكُمْ) or from beneath your feet (tectonic and seismic ruptures) (مِن تَحْتِ أَرْجُلِكُمْ), or confusing you into conflicting factions and making you taste each other's violent chaos!' Observe how We articulate and diversify the cosmological signs (نُصَرِّفُ ٱلْـَٔايَـٰتِ) so that they may deeply comprehend (يَفْقَهُونَ).",
    core_meaning_bn: "ঊর্ধ্বমুখী মহাজাগতিক ও নিম্নমুখী ভূতাত্ত্বিক বিপর্যয় এবং অভ্যন্তরীণ হানাহানির মাধ্যমে জাতিকে শাস্তি দেওয়ার ঐশী সামর্থ্য।",
    core_meaning_en: "Vulnerability to multi-vector geophysical, atmospheric, and societal disintegrative forces orchestrated under cosmic laws.",
    meta_bn: "Multi-Vector Geophysical & Societal Entropic Disintegration",
    meta_en: "Multi-Vector Geophysical & Societal Entropic Disintegration",
    lexicon_modern_notes: "মিন ফাওক্বিকুম (مِّن فَوْقِكُمْ - ঊর্ধ্বাকাশের বিপর্যয়)। মিন তাহতি আরজুলিকুম (مِن تَحْتِ أَرْجُلِكُمْ - ভূগর্ভস্থ টেকটনিক বিপর্যয়)। ইয়াফক্বাহূন (يَفْقَهُونَ - বোধগম্য হওয়া)।"
  },
  66: {
    modern_translation_bn: "আর তোমার জাতি এই অবজেক্টিভ সত্য ও সতর্কবার্তাকে ডিনাই করেছে (كَذَّبَ بِهِۦ قَوْمُكَ), অথচ এটিই হলো অকাট্য পরম সত্য ও বাস্তবিক সিস্টেম ম্যানুয়াল (وَهُوَ ٱلْحَقُّ); বলো: ‘আমি তোমাদের নিজস্ব পছন্দ ও কাজের ওপর কোনো জোরজবরদস্তিকারী নিয়ন্ত্রক বা অভিভাবক নই (لَّسْتُ عَلَيْكُم بِوَكِيلٍ)।’",
    modern_translation_en: "And your people have rejected and falsified this warning (كَذَّبَ بِهِۦ قَوْمُكَ), even though it is the absolute objective reality and truth (وَهُوَ ٱلْحَقُّ); Say: 'I am not an appointed custodian or enforcer over your autonomous choices (لَّسْتُ عَلَيْكُم بِوَكِيلٍ).'",
    core_meaning_bn: "সত্যকে অস্বীকার করলেও তা পরম বাস্তব; রাসূল মানুষের কর্মনিয়ন্ত্রণকারী নন বরং কেবল সতর্ককারী।",
    core_meaning_en: "Objective reality remains immutable despite rejection; the messenger is a telemetric conduit, not an authoritarian custodian.",
    meta_bn: "Objective Truth Immutable to Rejection & Autonomous Will",
    meta_en: "Objective Truth Immutable to Rejection & Autonomous Will",
    lexicon_modern_notes: "হুওয়াল হাক্ক (وَهُوَ ٱلْحَقُّ - পরম অবজেক্টিভ রিয়ালিটি)। ওয়াকীল (بِوَكِيلٍ - স্বায়ত্তশাসন লঙ্ঘনকারী অভিভাবক)।"
  },
  67: {
    modern_translation_bn: "প্রতিটি ভবিষ্যদ্বাণী ও সিস্টেমিক ইভেন্টের জন্য একটি সুনির্দিষ্ট চূড়ান্ত ফ্রেম ও সময়সীমা নির্ধারিত রয়েছে (لِّكُلِّ نَبَإٍۢ مُّسْتَقَرٌّۭ); এবং খুব শীঘ্রই তোমরা তা নিজেদের চাক্ষুষ বাস্তবতায় প্রত্যক্ষ ও অবগত হবে (وَسَوْفَ تَعْلَمُونَ)।",
    modern_translation_en: "For every telemetric prophecy and systemic notification there is an immutable timeline and fixed culmination point (لِّكُلِّ نَبَإٍۢ مُّسْتَقَرٌّۭ); and very soon you will come to know and experience it empirically (وَسَوْفَ تَعْلَمُونَ).",
    core_meaning_bn: "প্রতিটি বাণীর বাস্তবায়ন একটি নির্দিষ্ট প্রাকৃতিক সময়কাঠামো দ্বারা নির্ধারিত, যা শীঘ্রই স্পষ্ট হবে।",
    core_meaning_en: "Every algorithmic forecast possesses a deterministic temporal convergence which will inevitably manifest empirically.",
    meta_bn: "Deterministic Temporal Convergence of Forecasted Events",
    meta_en: "Deterministic Temporal Convergence of Forecasted Events",
    lexicon_modern_notes: "মুস্তাক্বারর (مُّسْتَقَرٌّ - নির্ধারিত চূড়ান্ত স্থিতি/পয়েন্ট)। সাওফা তা‘লামূন (وَسَوْفَ تَعْلَمُونَ - অচিরেই চাক্ষুষ প্রমাণ প্রত্যক্ষ করবে)।"
  },
  69: {
    modern_translation_bn: "আর যারা সার্বক্ষণিক সিস্টেমিক প্রটেকশন ও তাকওয়া অবলম্বন করে (ٱلَّذِينَ يَتَّقُونَ), তাদের ওপর অস্বীকারকারীদের কর্ম ও অডিটের কোনো দায় নেই; তবে তাদের দায়িত্ব হলো সত্যের অ্যালগরিদম স্মরণ করিয়ে দেওয়া (وَلَـٰكِن ذِكْرَىٰ), যাতে ওরাও পথভ্রষ্টতা থেকে বেঁচে সতর্ক ও সুশৃঙ্খল (يَتَّقُونَ) হতে পারে।",
    modern_translation_en: "And those who maintain systemic vigilance and Taqwa (ٱلَّذِينَ يَتَّقُونَ) bear no accountability for the telemetry of the deniers; their sole role is to provide operational remembrance and reminder (وَلَـٰكِن ذِكْرَىٰ), so that they too may cultivate caution and systemic alignment (يَتَّقُونَ).",
    core_meaning_bn: "মুত্তাকীদের ওপর পথভ্রষ্টদের কর্মের দায় নেই; তবে সত্য স্মরণ করিয়ে দেওয়া আবশ্যক যাতে তারাও সংশোধিত হয়।",
    core_meaning_en: "Vigilant nodes are immune from the moral liability of transgressors, tasked solely with broadcasting corrective reminders.",
    meta_bn: "Telemetry Liability Boundaries & Educational Transmission",
    meta_en: "Telemetry Liability Boundaries & Educational Transmission",
    lexicon_modern_notes: "য়াত্তাকূন (يَتَّقُونَ - সিস্টেমিক তাকওয়া/সচেতনতা)। যিকরা (ذِكْرَىٰ - অ্যালগরিদমিক রিমাইন্ডার)।"
  },
  72: {
    modern_translation_bn: "এবং আমাদের আরও নির্দেশ দেওয়া হয়েছে: ‘তোমরা মহাজাগতিক যোগাযোগ প্রোটোকল ও সংযোগ রক্ষা করো অর্থাৎ সালাত কায়েম করো (أَقِيمُوا۟ ٱلصَّلَوٰةَ) এবং তাঁর সৃষ্টিগত নিয়মের প্রতি সার্বক্ষণিক সতর্কতা অবলম্বন করো; আর তিনিই সেই সুপ্রীম সোর্স—যাঁর কেন্দ্রীয় অডিট ট্রেইলে তোমাদের সকলকে একত্রিত করা হবে (إِلَيْهِ تُحْشَرُونَ)।’",
    modern_translation_en: "And we are commanded: 'Establish the operational resonance cycle and communication protocol of Salah (أَقِيمُوا۟ ٱلصَّلَوٰةَ) and maintain systemic awareness of Him; and He is the Supreme Source unto Whose central audit register you all will be assembled (إِلَيْهِ تُحْشَرُونَ).'",
    core_meaning_bn: "সালাত কায়েমের মাধ্যমে সিস্টেমিক যোগাযোগ রক্ষা ও আল্লাহর কাছে চূড়ান্ত জবাবদিহিতার প্রস্তুতি।",
    core_meaning_en: "Command to execute the resonance protocol of Salah and maintain reverence before the inevitable final assembly.",
    meta_bn: "Resonant Communication Protocol & Final Assembly Telemetry",
    meta_en: "Resonant Communication Protocol & Final Assembly Telemetry",
    lexicon_modern_notes: "আক্বীমূস সালাহ (أَقِيمُوا۟ ٱلصَّلَوٰةَ - সালাতের সিস্টেমিক সংযোগ প্রতিষ্ঠা)। তুহশারূন (تُحْشَرُونَ - সেন্ট্রাল অ্যাসেম্বলি)।"
  },
  74: {
    modern_translation_bn: "আর স্মরণ করো, যখন ইবরাহীম তার পিতা আজরকে কগনিটিভ যুক্তির সাথে জিজ্ঞাসা করেছিল: ‘তুমি কি জড় পদার্থের তৈরি প্রাণহীন মূর্তিসমূহকে সুপ্রীম ক্ষমতার নিয়ন্ত্রক বা উপাস্য (أَصْنَامًا ءَالِهَةً) হিসেবে গ্রহণ করছ? নিশ্চয়ই আমি তোমাকে ও তোমার জাতিকে সুস্পষ্ট ভ্রষ্টতা ও লজিক্যাল পথভ্রষ্টতার গভীর অন্ধকারে নিমজ্জিত দেখতে পাচ্ছি।’",
    modern_translation_en: "And remember when Ibrahim questioned his father Azar with rigorous cognitive logic: 'Do you take inanimate physical idols as controlling deities (أَصْنَامًا ءَالِهَةً)? Indeed, I observe you and your society immersed in manifest intellectual error and systemic deviation.'",
    core_meaning_bn: "মূর্তিপূজার অযৌক্তিকতা খণ্ডন এবং ইবরাহীমের বৈজ্ঞানিক ও যৌক্তিক একত্ববাদী দৃষ্টিভঙ্গি।",
    core_meaning_en: "Ibrahim's rigorous cognitive deconstruction of idol-worship, exposing cultural idolatry as sheer irrational entropy.",
    meta_bn: "Cognitive Deconstruction of Inanimate Idolatry",
    meta_en: "Cognitive Deconstruction of Inanimate Idolatry",
    lexicon_modern_notes: "আসনান (أَصْنَامًا - জড় মূর্তি/ডামি আইডল)। দালালীম মুবীন (ضَلَـٰلٍۢ مُّبِينٍۢ - সুস্পষ্ট বুদ্ধিবৃত্তিক ভ্রষ্টতা)।"
  },
  76: {
    modern_translation_bn: "অতঃপর রাতের মহাজাগতিক অন্ধকার যখন তাকে আচ্ছন্ন করল, তখন সে আকাশে একটি উজ্জ্বল নক্ষত্র প্রত্যক্ষ করল (رَءَا كَوْكَبًۭا); সে পর্যবেক্ষণমূলকভাবে বলল: ‘এটি কি আমার প্রতিপালক?’ কিন্তু যখন নক্ষত্রটি তার নিজস্ব অরবিটাল গতিপথে অস্তমিত ও অপসৃত হলো (أَفَلَ), তখন সে যৌক্তিকভাবে বলল: ‘যা কিছু গতিশীলতার নিয়মে উদিত হয়ে অস্তমিত ও বিলীন হয়ে যায় (ٱلْـَٔافِلِينَ), আমি তাদের কখনোই সুপ্রীম রব বা পরিচালকরূপে গ্রহণ করতে পারি না।’",
    modern_translation_en: "So when the nocturnal darkness enveloped him, he observed a luminous celestial body (رَءَا كَوْكَبًۭا); he remarked inquiry-wise: 'Is this my Sustainer?' But when it set and vanished along its orbital trajectory (أَفَلَ), he logically deduced: 'I cannot align myself with entities that are subject to vanishing and decay (ٱلْـَٔافِلِينَ).'",
    core_meaning_bn: "নক্ষত্র পর্যবেক্ষণের মাধ্যমে ইবরাহীমের মহাজাগতিক বিশ্লেষণ ও পরিবর্তনশীল বস্তুর স্রষ্টা হওয়ার সম্ভাবনা নাকচ।",
    core_meaning_en: "Empirical astronomical observation of stellar bodies; logical deduction that transient, orbital matter cannot be the Prime Source.",
    meta_bn: "Empirical Astronomy & Deduction of Celestial Transience",
    meta_en: "Empirical Astronomy & Deduction of Celestial Transience",
    lexicon_modern_notes: "কাওকাব (كَوْكَبًۭا - উজ্জ্বল নক্ষত্র/গ্রহ)। আফালা (أَفَلَ - অরবিটে অপসৃত/অস্তমিত হওয়া)। আফিলীন (ٱلْـَٔافِلِينَ - ট্রানজিয়েন্ট ক্ষণস্থায়ী বস্তু)।"
  },
  77: {
    modern_translation_bn: "অতঃপর সে যখন সৌরজগতের উপগ্রহ চাঁদকে আলোকচ্ছটা ছড়িয়ে উদিত হতে দেখল (رَءَا ٱلْقَمَرَ بَازِغًۭا), তখন বলল: ‘এটি কি আমার প্রতিপালক?’ কিন্তু যখন সেটিও মহাকর্ষীয় পরিক্রমায় অদৃশ্য হয়ে গেল (أَفَلَ), তখন সে যুক্তিনিষ্ঠ প্রার্থনায় বলল: ‘আমার সুপ্রীম সিস্টেম আর্কিটেক্ট যদি আমাকে সঠিক বৈজ্ঞানিক গাইডেন্স ও সিগন্যাল না দিতেন (لَّئِن لَّمْ يَهْدِنِى رَبِّى), তবে আমি নিশ্চিতভাবেই প্রাকৃতিক সত্য অস্বীকারকারী বিভ্রান্ত জনগোষ্ঠীর (ٱلْقَوْمِ ٱلضَّآلِّينَ) অন্তর্ভুক্ত হয়ে পড়তাম।’",
    modern_translation_en: "Then when he observed the moon ascending in brightness (رَءَا ٱلْقَمَرَ بَازِغًۭا), he said: 'Is this my Sustainer?' But when it too declined along its gravitational orbit (أَفَلَ), he deduced in prayer: 'Unless my Supreme System Architect had guided me with coherent truth (لَّئِن لَّمْ يَهْدِنِى رَبِّى), I would surely have become among the intellectually lost and deviated populace (ٱلْقَوْمِ ٱلضَّآلِّينَ).'",
    core_meaning_bn: "চন্দ্রের উদয় ও অস্ত পর্যবেক্ষণের মাধ্যমে মহাজাগতিক সৃষ্টির পরিবর্তনশীলতা এবং স্রষ্টার হিদায়াতের অনিবার্য প্রয়োজনীয়তা উপলব্ধি।",
    core_meaning_en: "Observation of the lunar phase cycle reinforcing the transience of celestial bodies and the necessity of divine guidance.",
    meta_bn: "Lunar Orbital Telemetry & The Need for Algorithmic Truth",
    meta_en: "Lunar Orbital Telemetry & The Need for Algorithmic Truth",
    lexicon_modern_notes: "আল-ক্বামার (ٱلْقَمَرَ - চন্দ্র/উপগ্রহ)। বাযিগান (بَازِغًۭا - আলো ছড়িয়ে উদিত)। আল-ক্বাওমিদ দ্বাল্লীন (ٱلْقَوْمِ ٱلضَّآلِّينَ - পথভ্রষ্ট জনগোষ্ঠী)।"
  }
};

let count = 0;
surahData.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.core_meaning_bn = u.core_meaning_bn;
    a.core_meaning_en = u.core_meaning_en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;

    a.metadata = a.metadata || {};
    a.metadata.core_meaning_bn = u.core_meaning_bn;
    a.metadata.core_meaning_en = u.core_meaning_en;
    a.metadata.meta_bn = u.meta_bn;
    a.metadata.meta_en = u.meta_en;
    a.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    a.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    a.metadata.theme = u.meta_bn;
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 6 Part 1.`);

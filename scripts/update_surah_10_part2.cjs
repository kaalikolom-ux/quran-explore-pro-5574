const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/10.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  56: {
    modern_translation_bn: "একমাত্র তিনিই জীবন সঞ্চার করেন ও প্রাণবন্ত করেন (يُحْىِۦ) এবং তিনিই জৈবিক জীবনের পরিসমাপ্তি বা মৃত্যু ঘটান (وَيُمِيتُ); আর পরিশেষে তাঁরই সেন্ট্রাল সার্ভারে তোমাদের সকলকে একত্রিত ও ফিরিয়ে আনা হবে (وَإِلَيْهِ تُرْجَعُونَ)।",
    modern_translation_en: "It is He alone who initializes biological life (يُحْىِۦ) and terminates life-cycles into death (وَيُمِيتُ); and ultimately unto His central server will you all be reconverged and returned (وَإِلَيْهِ تُرْجَعُونَ).",
    core_meaning_bn: "জীবন ও মৃত্যুর একমাত্র মালিক আল্লাহ এবং পরিণামে তাঁর কাছেই ফিরে যেতে হবে।",
    core_meaning_en: "Absolute divine monopoly over biological genesis and termination, culminating in universal reconvergence.",
    meta_bn: "Biological Genesis, Termination & Universal Reconvergence",
    meta_en: "Biological Genesis, Termination & Universal Reconvergence",
    lexicon_modern_notes: "ইউহয়ী ওয়া ইউমীত (يُحْىِۦ وَيُمِيتُ - জীবন ও মৃত্যু নিয়ন্ত্রণকারী)। তুরজা‘ঊন (تُرْجَعُونَ - সেন্ট্রাল সার্ভারে প্রত্যাবর্তন)।"
  },
  57: {
    modern_translation_bn: "হে মানবজাতি! নিশ্চয়ই তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে তোমাদের নিকট পৌঁছেছে একটি পরম উপদেশ ও সংশোধনকারী ম্যানুয়াল (مَّوْعِظَةٌۭ مِّن رَّبِّكُمْ), এবং অন্তরের অভ্যন্তরীণ মানসিক দ্বন্দ্ব ও কগনিটিভ ত্রুটির নিরাময় ও আরোগ্য (وَشِفَآءٌۭ لِّمَا فِى ٱلصُّدُورِ), এবং সত্যে বিশ্বাসী অপটিমাইজড নোডদের জন্য সঠিক দিকনির্দেশনা ও রহমত (وَهُدًۭى وَرَحْمَةٌۭ لِّلْمُؤْمِنِينَ)।",
    modern_translation_en: "O mankind! There has certainly reached you a profound systemic calibration and manual from your Supreme System Architect (مَّوْعِظَةٌۭ مِّن رَّبِّكُمْ), and a therapeutic cure for the cognitive conflicts and disorders latent within your perceptual chests (وَشِفَآءٌۭ لِّمَا فِى ٱلصُّدُورِ), as well as guidance and protective mercy for the resonant believing nodes (وَهُدًۭى وَرَحْمَةٌۭ لِّلْمُؤْمِنِينَ).",
    core_meaning_bn: "কুরআন মানবজাতির জন্য এক সামগ্রিক উপদেশ, অন্তরের ব্যাধির নিরাময় এবং মুমিনদের জন্য পথনির্দেশ ও রহমত।",
    core_meaning_en: "The Quran as comprehensive therapeutic calibration resolving psychological entropy and optimizing aligned nodes.",
    meta_bn: "Systemic Psychological Calibration & Cognitive Healing",
    meta_en: "Systemic Psychological Calibration & Cognitive Healing",
    lexicon_modern_notes: "মাও‘ইজাহ (مَّوْعِظَةٌ - সিস্টেমিক উপদেশ)। শিফাউন লিমা ফিস-সুদূর (وَشِفَآءٌۭ لِّمَا فِى ٱلصُّدُورِ - অন্তরের বিভ্রান্তির থেরাপিউটিক নিরাময়)।"
  },
  61: {
    modern_translation_bn: "আর তুমি যেকোনো অবস্থায় থাকো না কেন, এবং এই মহাজাগতিক কিতাব বা কোরআনের যা কিছুই পাঠ করো না কেন, আর তোমরা মানুষরা যেকোনো কর্মপ্রবাহই পরিচালনা করো না কেন—আমরা তোমাদের সার্বক্ষণিক লাইভ পর্যবেক্ষক ও সাক্ষী থাকি (إِلَّا كُنَّا عَلَيْكُمْ شُهُودًا) যখন তোমরা তাতে নিমগ্ন থাকো; আর পৃথিবী বা মহাকাশের উচ্চতর স্তরসমূহের মধ্যে (فِى ٱلْأَرْضِ وَلَا فِى ٱلسَّمَآءِ) একটি ধূলিকণা বা আণবিক ওজন পরিমাণ ক্ষুদ্রাতিক্ষুদ্র উপাদানও (مِثْقَالَ ذَرَّةٍۢ) তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের টেলিমেট্রি থেকে গোপন থাকে না; এমনকি তার চেয়েও অতিক্ষুদ্র সাব-অ্যাটোমিক কণা (أَصْغَرَ مِن ذَٰلِكَ) কিংবা তার চেয়েও বিশাল কোনো ম্যাক্রো উপাদান নেই—যা একটি সুস্পষ্ট মহাজাগতিক ডেটাবেজ ও কিতাবে (كِتَـٰبٍۢ مُّبِينٍ) লিপিবদ্ধ নেই!",
    modern_translation_en: "And in whatever state you may be, and whatever portion of this cosmic recitation you recite, and whatever deeds you human nodes execute—We are persistent real-time witnesses and telemetry monitors over you (إِلَّا كُنَّا عَلَيْكُمْ شُهُودًا) as you are engaged therein; and not an atom's weight or subatomic particle across the earth or within the higher celestial strata (فِى ٱلْأَرْضِ وَلَا فِى ٱلسَّمَآءِ) escapes your Supreme System Architect; nor is there anything smaller than that (أَصْغَرَ مِن ذَٰلِكَ) or greater, except that it is permanently cataloged in an unambiguous master cosmic ledger (كِتَـٰبٍۢ مُّبِينٍ)!",
    core_meaning_bn: "মানুষের প্রতিটি কাজের ওপর আল্লাহর সার্বক্ষণিক প্রত্যক্ষ পর্যবেক্ষণ এবং অণু-পরমাণুর প্রতিটি কণার মহাজাগতিক রেকর্ডের বিস্ময়কর সর্বব্যাপী জ্ঞান।",
    core_meaning_en: "Real-time quantum surveillance over all human operations; total telemetric cataloging of every subatomic and macroscopic particle in the master ledger.",
    meta_bn: "Real-Time Quantum Telemetry & The Subatomic Master Ledger",
    meta_en: "Real-Time Quantum Telemetry & The Subatomic Master Ledger",
    lexicon_modern_notes: "শুহূদ (شُهُودًا - লাইভ সাক্ষী ও পর্যবেক্ষক)। মিছক্বালা যাররাহ (مِثْقَالَ ذَرَّةٍۢ - পরমাণু পরিমাণ ওজন)। কিতাবুম মুবীন (كِتَـٰبٍۢ مُّبِينٍ - সুস্পষ্ট সেন্ট্রাল কসমিক রেজিস্টার)।"
  },
  63: {
    modern_translation_bn: "যারা সত্যে রেজোন্যান্ট বিশ্বাস ও অ্যালাইনমেন্ট স্থাপন করেছে (ٱلَّذِينَ ءَامَنُوا۟) এবং সার্বক্ষণিক সিস্টেমিক প্রটেকশন ও তাকওয়া (وَكَانُوا۟ يَتَّقُونَ) বজায় রেখে পরিচালিত হয়;",
    modern_translation_en: "Those who establish resonant alignment with truth (ٱلَّذِينَ ءَامَنُوا۟) and continuously maintain systemic vigilance and Taqwa (وَكَانُوا۟ يَتَّقُونَ);",
    core_meaning_bn: "আল্লাহর বন্ধু হওয়ার জন্য ঈমান এবং সার্বক্ষণিক তাকওয়া অবলম্বনের আবশ্যকতা।",
    core_meaning_en: "Resonant faith combined with persistent operational vigilance (Taqwa) as the defining criteria of divine alliance.",
    meta_bn: "Resonant Faith & Persistent Operational Vigilance",
    meta_en: "Resonant Faith & Persistent Operational Vigilance",
    lexicon_modern_notes: "আমানূ (ءَامَنُوا - রেজোন্যান্ট বিশ্বাসী)। ইয়াত্তাখূন (يَتَّقُونَ - সিস্টেমিক সচেতনতা ও তাকওয়া)।"
  },
  67: {
    modern_translation_bn: "তিনিই সেই সুপ্রীম সত্তা—যিনি তোমাদের জন্য রাতকে তৈরি করেছেন বিশ্রামের স্থিতিস্থল হিসেবে (لِّتَسْكُنُوا۟ فِيهِ) এবং দিনকে বানিয়েছেন দৃশ্যমান কর্মচাঞ্চল্যের আলোকোজ্জ্বল ফ্রেম (مُبْصِرًا); নিশ্চয়ই এতে গভীর পর্যবেক্ষণ ও শ্রবণ ক্ষমতাসম্পন্ন চিন্তাশীল বিজ্ঞানীদের জন্য (لِّقَوْمٍۢ يَسْمَعُونَ) অকাট্য সৃষ্টিতাত্ত্বিক প্রমাণ রয়েছে!",
    modern_translation_en: "He is the Supreme Architect who engineered the night for you to experience thermodynamic rest and stabilization therein (لِّتَسْكُنُوا۟ فِيهِ), and the day as a luminous illuminated matrix for active vision and work (مُبْصِرًا); indeed in that are indisputable cosmological proofs for a community that attunes their sensors to listen (لِّقَوْمٍۢ يَسْمَعُونَ)!",
    core_meaning_bn: "রাত ও দিনের সৃষ্টিতে বিশ্রাম ও কর্মময়তার প্রাকৃতিক ভারসাম্য এবং চিন্তাশীল মানুষের জন্য উপদেশ।",
    core_meaning_en: "Duality of circadian rhythms: nocturnal rest and diurnal illumination engineered as empirical proofs for receptive nodes.",
    meta_bn: "Circadian Dual Matrix & Receptive Sensory Calibration",
    meta_en: "Circadian Dual Matrix & Receptive Sensory Calibration",
    lexicon_modern_notes: "লিতাসকুনূ ফীহি (لِّتَسْكُنُوا۟ فِيهِ - যেন তাতে থার্মোডাইনামিক বিশ্রাম নিতে পারো)। মুবসিরা (مُبْصِرًا - দৃশ্যমান আলোকোজ্জ্বল)। ইয়াসমা‘ঊন (يَسْمَعُونَ - সিগন্যাল গ্রহণকারী)।"
  },
  70: {
    modern_translation_bn: "এটি ক্ষণস্থায়ী পার্থিব বায়োলজিক্যাল জীবনের সামান্য ভোগসামগ্রী মাত্র (مَتَـٰعٌۭ فِى ٱلدُّنْيَا); অতঃপর আমাদের সেন্ট্রাল সার্ভারেই তাদের চূড়ান্ত প্রত্যাবর্তন (مَرْجِعُهُمْ); পরিশেষে তারা যে সত্যের লাইভ সিগন্যাল ডিনাই ও ব্লক করত (كَانُوا۟ يَكْفُرُونَ), তার অনিবার্য প্রতিক্রিয়া হিসেবে আমরা তাদের তীব্রতম কারেক্টিভ শাস্তি ও আযাবের স্বাদ আস্বাদন করাব!",
    modern_translation_en: "It is merely a transient utility within the worldly biological simulation (مَتَـٰعٌۭ فِى ٱلدُّنْيَا); then unto Our central server is their final reconvergence (مَرْجِعُهُمْ); whereupon We will make them taste severe corrective agony as a deterministic reaction for having persistently denied and blocked the truth (كَانُوا۟ يَكْفُرُونَ)!",
    core_meaning_bn: "পার্থিব ক্ষণস্থায়ী ভোগের অবসান এবং কুফরির অনিবার্য পরিণতি হিসেবে জাহান্নামের কঠিন শাস্তি।",
    core_meaning_en: "Transience of worldly hedonism preceding terminal reconvergence and deterministic retribution for chronic truth suppression.",
    meta_bn: "Worldly Utility vs Terminal Retribution for Signal Suppression",
    meta_en: "Worldly Utility vs Terminal Retribution for Signal Suppression",
    lexicon_modern_notes: "মাতা‘উন ফিদ-দুনয়া (مَتَـٰعٌۭ فِى ٱلدُّنْيَا - পার্থিব সামান্য ইউটিলিটি)। মারজি‘উহুম (مَرْجِعُهُمْ - চূড়ান্ত সেন্ট্রাল রিটার্ন)। ইয়াকফুরূন (يَكْفُرُونَ - সিগন্যাল ব্লকিং)।"
  },
  73: {
    modern_translation_bn: "কিন্তু তারা তাকে মিথ্যা প্রতিপন্ন ও ডিনাই করল (فَكَذَّبُوهُ); ফলে আমরা তাকে এবং তার সাথে ভাসমান জলযানে থাকা সকল সহযাত্রীকে পূর্ণ সুরক্ষা দিয়ে উদ্ধার করলাম (فَنَجَّيْنَـٰهُ وَمَن مَّعَهُۥ فِى ٱلْفُلْكِ) এবং তাদেরকেই পৃথিবীর বুকে স্থলাভিষিক্ত বা খলীফা বানালাম (وَجَعَلْنَـٰهُمْ خَلَـٰٓئِفَ); আর যারা আমাদের সৃষ্টিতাত্ত্বিক প্রমাণ ও আয়াতসমূহকে মিথ্যা প্রতিপন্ন করেছিল তাদের প্লাবনের তরলে নিমজ্জিত করে বিলুপ্ত করে দিলাম; অতএব পর্যবেক্ষণ করো—যাদের সতর্ক করা হয়েছিল তাদের চূড়ান্ত ধ্বংসাবস্থা কেমন দাঁড়িয়েছিল!",
    modern_translation_en: "Yet they falsified and rejected him (فَكَذَّبُوهُ); so We delivered him and those with him inside the ark with full systemic protection (فَنَجَّيْنَـٰهُ وَمَن مَّعَهُۥ فِى ٱلْفُلْكِ) and established them as the surviving stewards and vicegerents across the earth (وَجَعَلْنَـٰهُمْ خَلَـٰٓئِفَ); while We drowned and dissolved those who denied Our cosmological signs and verses; so observe the catastrophic fate of those who were warned!",
    core_meaning_bn: "নূহ (আঃ)-এর জাতির অবাধ্যতা, বিশ্বাসীদের জলযানে রক্ষা পেয়ে স্থলাভিষিক্ত হওয়া এবং অস্বীকারকারীদের সলিল সমাধি।",
    core_meaning_en: "Deliverance of the coherent remnant within the hydrodynamic vessel to inherit terrestrial stewardship, while persistent deniers are drowned.",
    meta_bn: "Hydrodynamic Vessel Deliverance & Planetary Vicegerency",
    meta_en: "Hydrodynamic Vessel Deliverance & Planetary Vicegerency",
    lexicon_modern_notes: "আল-ফুলক (ٱلْفُلْكِ - ভাসমান জলযান/জাহাজ)। খালায়িফ (خَلَـٰٓئِفَ - উত্তরাধিকারী খলীফা/স্টুয়ার্ড)।"
  },
  74: {
    modern_translation_bn: "অতঃপর তার পরে আমরা তাদের নিজ নিজ সম্প্রদায়ের কাছে আরও বহু সতর্ককারী রাসূল প্রেরণ করেছিলাম; তারা তাদের কাছে সুস্পষ্ট বৈজ্ঞানিক প্রমাণ ও নিদর্শন নিয়ে এসেছিল (بِٱلْبَيِّنَـٰتِ); কিন্তু অতীতে তারা প্রথমবার যে সত্যকে মিথ্যা প্রতিপন্ন করেছিল তাতে পুনরায় বিশ্বাস স্থাপন করতে তারা প্রস্তুত ছিল না; আর এভাবেই আমরা সীমালঙ্ঘনকারী আউটলায়ারদের কগনিটিভ প্রসেসর ও অন্তরে সিলগালা এঁটে দিই (نَطْبَعُ عَلَىٰ قُلُوبِ ٱلْمُعْتَدِينَ)।",
    modern_translation_en: "Then after him We dispatched messengers to their respective civilizations, who arrived with clear empirical proofs and signs (بِٱلْبَيِّنَـٰتِ); but they were not inclined to believe in that which they had already falsified beforehand; thus do We seal the cognitive cores of the defiant transgressors (نَطْبَعُ عَلَىٰ قُلُوبِ ٱلْمُعْتَدِينَ).",
    core_meaning_bn: "পূর্ববর্তী জাতিসমূহের ধারাবাহিক সত্যপ্রত্যাখ্যান এবং অবাধ্যতার দরুন অন্তরে সিলমোহর পড়ার প্রাকৃতিক নিয়ম।",
    core_meaning_en: "Systemic hardening of human receptors: persistent rejection of empirical proofs crystallizes into cognitive sealing.",
    meta_bn: "Cognitive Sealing as Systematic Feedback for Rejection",
    meta_en: "Cognitive Sealing as Systematic Feedback for Rejection",
    lexicon_modern_notes: "নাতবা‘উ (نَطْبَعُ - সিলগালা/লক করা)। ক্বুলূবিল মু‘তাদীন (قُلُوبِ ٱلْمُعْتَدِينَ - সীমালঙ্ঘনকারীদের কগনিটিভ প্রসেসর)।"
  },
  75: {
    modern_translation_bn: "অতঃপর তাদের অবসানের পর আমরা মূসা ও হারূনকে আমাদের সৃষ্টিতাত্ত্বিক প্রমাণ ও স্পষ্ট নিদর্শনাবলী সহকারে (بِـَٔايَـٰتِنَا) ফেরাউন ও তার শাসক চক্রের নিকট প্রেরণ করেছিলাম; কিন্তু তারা অহংকার প্রদর্শন করল (فَٱسْتَكْبَرُوا۟), আর তারা ছিল চরম দুর্নীতিগ্রস্ত এক অপরাধী জাতি (قَوْمًۭا مُّجْرِمِينَ)।",
    modern_translation_en: "Then after them We dispatched Musa and Harun with Our cosmological proofs and signs (بِـَٔايَـٰتِنَا) unto Pharaoh and his ruling elite; but they displayed systemic arrogance (فَٱسْتَكْبَرُوا۟), and they were a deeply entrenched criminal community (قَوْمًۭا مُّجْرِمِينَ).",
    core_meaning_bn: "মূসা ও হারূনের দাওয়াত এবং ফেরাউন ও তার পারিষদবর্গের অহংকার ও পাপাচার।",
    core_meaning_en: "Dispatch of the Mosaic mission to the Egyptian power elite, who responded with entrenched institutional arrogance and criminality.",
    meta_bn: "Institutional Arrogance & Rejection of Prophetic Infiltration",
    meta_en: "Institutional Arrogance & Rejection of Prophetic Infiltration",
    lexicon_modern_notes: "ইসতাকবারূ (فَٱسْتَكْبَرُوا - অহংকার করল)। ক্বাওমাম মুজরিমীন (قَوْمًۭا مُّجْرِمِينَ - অপরাধী সম্প্রদায়)।"
  },
  76: {
    modern_translation_bn: "অতঃপর যখন তাদের কাছে আমাদের পক্ষ থেকে অবজেক্টিভ সত্য ও স্পষ্ট নিদর্শন পৌঁছাল (جَآءَهُمُ ٱلْحَقُّ مِنْ عِندِنَا), তখন তারা অন্ধ প্রোপাগান্ডা চালিয়ে বলল: ‘নিশ্চয়ই এটি এক সুস্পষ্ট প্রতারণামূলক যাদুবিদ্যা (إِنَّ هَـٰذَا لَسِحْرٌۭ مُّبِينٌۭ)!’",
    modern_translation_en: "So when the objective truth reached them from Our presence (جَآءَهُمُ ٱلْحَقُّ مِنْ عِندِنَا), they reacted with cognitive dismissal: 'This is nothing but manifest deception and sorcery (إِنَّ هَـٰذَا لَسِحْرٌۭ مُّبِينٌۭ)!'",
    core_meaning_bn: "সত্যকে সরাসরি প্রত্যাখ্যান করে তাকে যাদু বলে মিথ্যা অপবাদ দেওয়ার ফেরাউনি অপকৌশল।",
    core_meaning_en: "Cognitive deflection tactic: labeling empirical truth as sorcery to discredit revolutionary signs.",
    meta_bn: "Cognitive Deflection & False Attribution to Sorcery",
    meta_en: "Cognitive Deflection & False Attribution to Sorcery",
    lexicon_modern_notes: "আল-হাক্ক (ٱلْحَقُّ - অবজেক্টিভ সত্য)। সিহরুম মুবীন (سِحْرٌۭ مُّبِينٌ - স্পষ্ট যাদু/দৃষ্টিবিভ্রমকারী প্রোপাগান্ডা)।"
  },
  77: {
    modern_translation_bn: "মূসা বলল: ‘তোমাদের কাছে যখন অবজেক্টিভ সত্য পৌঁছাল তখন কি তোমরা তার ব্যাপারে এমন অবাস্তব কথা বলছ? এটি কি যাদু হতে পারে? অথচ যারা বিভ্রম সৃষ্টিকারী যাদু বা প্রতারণা করে (ٱلسَّـٰحِرُونَ), তারা কখনোই চূড়ান্ত সাফল্য ও ভারসাম্য অর্জন করতে পারে না!’",
    modern_translation_en: "Musa retorted: 'Do you utter such irrationality regarding the objective truth when it has arrived unto you? Can this be sorcery? Yet practitioners of illusion and deceit (ٱلسَّـٰحِرُونَ) can never attain optimal success or systemic victory!'",
    core_meaning_bn: "হযরত মূসার বলিষ্ঠ প্রতিবাদ: সত্যের শক্তি চিরন্তন, যাদুকর বা প্রতারকরা কখনো সফল হয় না।",
    core_meaning_en: "Musa's rational rebuttal: deceptive optical illusions can never match the structural durability of divine truth.",
    meta_bn: "Rational Rebuttal & Structural Durability of Truth",
    meta_en: "Rational Rebuttal & Structural Durability of Truth",
    lexicon_modern_notes: "আসিহরুন হাযা (أَسِحْرٌ هَـٰذَا - এটা কি যাদু হতে পারে)। লা ইউফলিহুস সাহিরূন (لَا يُفْلِحُ ٱلسَّـٰحِرُونَ - যাদুকররা সফল হয় না)।"
  },
  78: {
    modern_translation_bn: "তারা বলল: ‘আমাদের পূর্বপুরুষদের যে ট্র্যাডিশন ও কালচারে পেয়েছিলাম তুমি কি আমাদের তা থেকে বিচ্যুত করতে এসেছ (لِتَلْفِتَنَا عَمَّا وَجَدْنَا عَلَيْهِ ءَابَآءَنَا), যাতে এই ভূখণ্ডের রাজনৈতিক ও সামাজিক নেতৃত্ব তোমাদের দুজনের হাতে চলে যায় (وَتَكُونَ لَكُمَا ٱلْكِبْرِيَآءُ فِى ٱلْأَرْضِ)? আমরা তোমাদের দুজনের প্রতি কখনোই বিশ্বাস স্থাপন করব না!’",
    modern_translation_en: "They replied: 'Have you arrived to divert us from the cultural traditions and algorithms we found our forebears executing (لِتَلْفِتَنَا عَمَّا وَجَدْنَا عَلَيْهِ ءَابَآءَنَا), and in order that political supremacy across the land should belong to you two (وَتَكُونَ لَكُمَا ٱلْكِبْرِيَآءُ فِى ٱلْأَرْضِ)? We shall never place faith in either of you!'",
    core_meaning_bn: "ঐতিহ্য ও ক্ষমতার দোহাই দিয়ে সত্যকে প্রতিহত করার শাসকগোষ্ঠীর হীন স্বার্থান্বেষী মানসিকতা।",
    core_meaning_en: "Vested elite interest defending hereditary customs and political hegemony against transformative truth.",
    meta_bn: "Defense of Hereditary Algorithms & Political Hegemony",
    meta_en: "Defense of Hereditary Algorithms & Political Hegemony",
    lexicon_modern_notes: "লিতালফিতানা (لِتَلْفِتَنَا - আমাদের বিচ্যুত করার জন্য)। আল-কিবরিয়াউ ফিল আরদ্ব (ٱلْكِبْرِيَآءُ فِى ٱلْأَرْضِ - জমিনের বুকে শ্রেষ্ঠত্ব ও কর্তৃত্ব)।"
  },
  79: {
    modern_translation_bn: "আর ফেরাউন নির্দেশ দিল: ‘আমার কাছে প্রতিটি দক্ষ ও প্রবীণ তথ্য-বিভ্রমকারী বিশেষজ্ঞকে অর্থাৎ যাদুকরদের (كُلَّ سَـٰحِرٍ عَلِيمٍۢ) সমবেত করো!’",
    modern_translation_en: "And Pharaoh commanded: 'Bring unto me every highly skilled, master illusionist and expert in information manipulation (كُلَّ سَـٰحِرٍ عَلِيمٍۢ)!'",
    core_meaning_bn: "সত্যকে দমন করতে রাষ্ট্রশক্তি কর্তৃক কুশলী যাদুকর ও অপপ্রচারকারীদের সমাবেশ।",
    core_meaning_en: "State mobilization of deceptive informational specialists to counter the empirical revelation of truth.",
    meta_bn: "Mobilization of Specialized Illusionist Experts",
    meta_en: "Mobilization of Specialized Illusionist Experts",
    lexicon_modern_notes: "সাহিরিন ‘আলীম (سَـٰحِرٍ عَلِيمٍۢ - দক্ষ তথ্যবিভ্রমকারী/প্রাজ্ঞ যাদুকর)।"
  },
  80: {
    modern_translation_bn: "অতঃপর যখন সেই বিভ্রান্তি সৃষ্টিকারী যাদুকররা উপস্থিত হলো, তখন মূসা তাদের আহ্বান করে বলল: ‘তোমাদের যা কিছু নিক্ষেপ ও প্রদর্শন করার আছে তা নিক্ষেপ করো (أَلْقُوا۟ مَآ أَنتُم مُّلْقُونَ)!’",
    modern_translation_en: "So when the illusionists arrived, Musa challenged them: 'Cast forth whatever optical illusions and devices you are going to cast (أَلْقُوا۟ مَآ أَنتُم مُّلْقُونَ)!'",
    core_meaning_bn: "হযরত মূসার নির্ভীকতা এবং মিথ্যার অস্ত্রকে প্রথমে প্রদর্শন করার সুযোগ দিয়ে তা পর্যুদস্ত করার রণকৌশল।",
    core_meaning_en: "Musa's strategic confidence allowing deceptive models to fully manifest before unleashing the transformative proof of truth.",
    meta_bn: "Strategic Permittance of Deceptive Display Before Refutation",
    meta_en: "Strategic Permittance of Deceptive Display Before Refutation",
    lexicon_modern_notes: "আলক্বূ মা আনতুম মূলক্বূন (أَلْقُوا۟ مَآ أَنتُم مُّلْقُونَ - নিক্ষেপ করো যা নিক্ষেপ করবে)।"
  },
  83: {
    modern_translation_bn: "কিন্তু মূসার প্রতি তার স্বজাতির অল্প কয়েকজন তরুণ বংশধর ছাড়া আর কেউ প্রকাশ্যে বিশ্বাস স্থাপন করল না (فَمَآ ءَامَنَ لِمُوسَىٰٓ إِلَّا ذُرِّيَّةٌۭ مِّن قَوْمِهِۦ)—কারণ তাদের মনে ফেরাউন ও তার শাসকগোষ্ঠীর পক্ষ থেকে চরম নির্যাতন ও ট্র্যাকিংয়ের ভয় ছিল; আর নিশ্চয়ই ফেরাউন ছিল এই ভূখণ্ডের বুকে চরম উদ্ধত স্বৈরাচারী (عَالٍۢ فِى ٱلْأَرْضِ), এবং সে ছিল সীমা লঙ্ঘনকারী চরম অত্যাচারীদের (ٱلْمُسْرِفِينَ) অন্তর্ভুক্ত।",
    modern_translation_en: "Yet none placed resonant faith in Musa except a youth vanguard from among his people (فَمَآ ءَامَنَ لِمُوسَىٰٓ إِلَّا ذُرِّيَّةٌۭ مِّن قَوْمِهِۦ)—out of intense fear of persecution from Pharaoh and his surveillance apparatus; for Pharaoh was indeed an arrogant tyrant in the land (عَالٍۢ فِى ٱلْأَرْضِ), and truly among the extreme systemic transgressors (ٱلْمُسْرِفِينَ).",
    core_meaning_bn: "স্বৈরশাসনের ভয়ে অধিকাংশ মানুষের নীরবতা এবং তরুণ প্রজন্মের সাহসী ঈমানি জাগরণ।",
    core_meaning_en: "Totalitarian surveillance suppressing public alignment, contrasted with the courageous resonance of a youthful vanguard.",
    meta_bn: "Totalitarian Intimidation & The Resonant Youth Vanguard",
    meta_en: "Totalitarian Intimidation & The Resonant Youth Vanguard",
    lexicon_modern_notes: "যুররিয়্যাতুন মিন ক্বাওমিহ (ذُرِّيَّةٌۭ مِّن قَوْمِهِۦ - তার জাতির একদল তরুণ প্রজন্ম)। ‘আলিন ফিল আরদ্ব (عَالٍۢ فِى ٱلْأَرْضِ - জমিনের বুকে চরম উদ্ধত)। আল-মুসরিফীন (ٱلْمُسْرِفِينَ - সীমালঙ্ঘনকারী)।"
  },
  87: {
    modern_translation_bn: "আর আমরা মূসা ও তার ভাই হারূনের প্রসেসরে ওহীর মাধ্যমে নির্দেশ দিলাম: ‘তোমরা তোমাদের জাতির জন্য মিসরের নিরাপদ জায়গায় আবাসিক কেন্দ্র ও ঘরবাড়ি নির্ধারণ করো (تَبَوَّءَا لِقَوْمِكُمَا بِمِصْرَ بُيُوتًۭا), এবং তোমাদের ঘরবাড়িগুলোকে মহাজাগতিক যোগাযোগের কেন্দ্র বা কিবলা বানাও (وَٱجْعَلُوا۟ بُيُوتَكُمْ قِبْلَةًۭ), এবং সালাতের রেজোন্যান্স সিস্টেম কায়েম রাখো (وَأَقِيمُوا۟ ٱلصَّلَوٰةَ); আর বিশ্বাসী মুমিনদের অপটিমাইজড বিজয়ের সুসংবাদ দাও!’",
    modern_translation_en: "And We downlinked inspiration unto Musa and his brother: 'Settle your community securely in domestic habitation bases in Egypt (تَبَوَّءَا لِقَوْمِكُمَا بِمِصْرَ بُيُوتًۭا), transform your homes into centers of directional resonance and focus or Qiblah (وَٱجْعَلُوا۟ بُيُوتَكُمْ قِبْلَةًۭ), and establish the operational prayer protocol of Salah (وَأَقِيمُوا۟ ٱلصَّلَوٰةَ); and announce triumphant glad tidings to the resonant believers!'",
    core_meaning_bn: "সংকটকালে গৃহকে ইবাদত ও ঐক্যের কেন্দ্র বানানোর নির্দেশনা এবং সালাতের মাধ্যমে আত্মিক প্রতিরোধ গড়ে তোলা।",
    core_meaning_en: "Transforming domestic spaces into synchronized spiritual focal hubs (Qiblah) and maintaining the Salah protocol during persecution.",
    meta_bn: "Domestic Focal Hubs & Strategic Spiritual Resilience",
    meta_en: "Domestic Focal Hubs & Strategic Spiritual Resilience",
    lexicon_modern_notes: "বুয়ূতাহুম কিবলাতান (بُيُوتَكُمْ قِبْلَةًۭ - বাসস্থানসমূহকে দিকনির্দেশনামূলক ফোকাস বা কেন্দ্র বানানো)। আক্বীমূস সালাহ (أَقِيمُوا۟ ٱلصَّلَوٰةَ - সালাতের সংযোগ কায়েম রাখা)।"
  },
  90: {
    modern_translation_bn: "আর আমরা বনী ইসরাঈলকে সমুদ্র পার করিয়ে নিরাপদে নিয়ে গেলাম (جَـٰوَزْنَا بِبَنِىٓ إِسْرَٰٓءِيلَ ٱلْبَحْرَ); অতঃপর ফেরাউন ও তার সুসজ্জিত সেনাবাহিনী শত্রুতা ও জুলুমের উদ্দেশ্যে তাদের পেছনে ধাওয়া করল (فَأَتْبَعَهُمْ فِرْعَوْنُ وَجُنُودُهُۥ بَغْيًۭا وَعَدْوًا); অবশেষে যখন তার চারপাশ থেকে প্লাবনের পানির স্রোত তাকে ডুবিয়ে দিতে লাগল (أَدْرَكَهُ ٱلْغَرَقُ), তখন সে চিৎকার করে বলল: ‘আমি বিশ্বাস স্থাপন করলাম যে, বনী ইসরাঈল যার প্রতি বিশ্বাস এনেছে তিনি ব্যতীত প্রকৃত কোনো ইলাহ নেই, এবং আমিও সমর্পিত মুসলিমদের (ٱلْمُسْلِمِينَ) অন্তর্ভুক্ত!’",
    modern_translation_en: "And We safely transported the Children of Israel across the sea (جَـٰوَزْنَا بِبَنِىٓ إِسْرَٰٓءِيلَ ٱلْبَحْرَ); but Pharaoh and his armed forces pursued them with relentless hostility and aggression (فَأَتْبَعَهُمْ فِرْعَوْنُ وَجُنُودُهُۥ بَغْيًۭا وَعَدْوًا); until, when the catastrophic drowning waters overtook him (أَدْرَكَهُ ٱلْغَرَقُ), he cried out: 'I believe that there is no true deity except the One in Whom the Children of Israel believe, and I am among those who submit in total compliance (ٱلْمُسْلِمِينَ)!'",
    core_meaning_bn: "সমুদ্র পারাপারের অলৌকিক ঘটনা, ফেরাউনের ডুবন্ত অবস্থায় অন্তিম ঈমানের ব্যর্থ দাবি।",
    core_meaning_en: "Hydrodynamic safe passage of Israel and the catastrophic drowning of Pharaoh, terminating in an invalid deathbed confession.",
    meta_bn: "Hydrodynamic Passage & Invalid Terminal Confession",
    meta_en: "Hydrodynamic Passage & Invalid Terminal Confession",
    lexicon_modern_notes: "আদবাকাহুল গারাক্ব (أَدْرَكَهُ ٱلْغَرَقُ - সলিল সমাধি যখন তাকে ঘিরে ধরল)। আল-মুসলিমীন (ٱلْمُسْلِمِينَ - পরম সমর্পিত নোড)।"
  },
  91: {
    modern_translation_bn: "এখন স্বীকার করছ (ءَآلْـَٔـٰنَ)? অথচ ইতিপূর্বে তো তুমি আজীবন চরম অবাধ্যতা ও সত্য অস্বীকার করে এসেছ (عَصَيْتَ قَبْلُ), আর তুমি ছিলে সমাজের শান্তি বিনষ্টকারী চরম এন্ট্রপিক ফাসাদ সৃষ্টিকারীদের (ٱلْمُفْسِدِينَ) অন্তর্ভুক্ত!",
    modern_translation_en: "Now you concede (ءَآلْـَٔـٰنَ)? While previously you persistently engaged in systemic rebellion (عَصَيْتَ قَبْلُ), and were among the corrupt, entropic destabilizers (ٱلْمُفْسِدِينَ)!",
    core_meaning_bn: "মৃত্যুর মুখোমুখি হয়ে সত্য স্বীকারের নিষ্ফলতা এবং অতীতের দীর্ঘ অবাধ্যতার জন্য ধিক্কার।",
    core_meaning_en: "Nullity of terminal-state surrender after an entire lifetime of systemic rebellion and socio-environmental corruption.",
    meta_bn: "Nullity of Terminal-State Confession",
    meta_en: "Nullity of Terminal-State Confession",
    lexicon_modern_notes: "আল-আ-না (ءَآلْـَٔـٰنَ - এত দেরিতে এখন)। আসাইতা ক্বাবলু (عَصَيْتَ قَبْلُ - ইতিপূর্বে অবাধ্যতা করেছিলে)। আল-মুফসিদীন (ٱلْمُفْسِدِينَ - বিশৃঙ্খলা সৃষ্টিকারী)।"
  },
  92: {
    modern_translation_bn: "অতএব আজ আমরা তোমার নিথর বায়োলজিক্যাল দেহকে অক্ষত অবস্থায় সংরক্ষণ করে রক্ষা করব (فَٱلْيَوْمَ نُنَجِّيكَ بِبَدَنِكَ)—যাতে তুমি তোমার পরবর্তী অনাগত প্রজন্মের জন্য একটি স্থায়ী ঐতিহাসিক ও বৈজ্ঞানিক নিদর্শন (ءَايَةًۭ) হয়ে থাকো; যদিও মানুষের এক বিরাট অংশ আমাদের সৃষ্টিতাত্ত্বিক প্রমাণ ও নিদর্শনাবলী সম্পর্কে সম্পূর্ণ অসচেতন ও সংবেদনহীন (عَنْ ءَايَـٰتِنَا لَغَـٰفِلُونَ)!",
    modern_translation_en: "So today We preserve and salvage your biological body intact (فَٱلْيَوْمَ نُنَجِّيكَ بِبَدَنِكَ)—so that you may serve as an enduring historical and empirical proof-marker (ءَايَةًۭ) for succeeding generations; though indeed a great multitude of humanity remain thoroughly oblivious and uncalibrated to Our cosmological signs (عَنْ ءَايَـٰتِنَا لَغَـٰفِلُونَ)!",
    core_meaning_bn: "ফেরাউনের মৃতদেহ সংরক্ষণ যা পরবর্তী প্রজন্মের জন্য এক চিরন্তন ঐতিহাসিক ও বৈজ্ঞানিক নিদর্শন।",
    core_meaning_en: "Biological preservation of Pharaoh's corpse as an archaeological and empirical marker for future generations.",
    meta_bn: "Biological Preservation of Pharaoh's Corpse as Empirical Archetype",
    meta_en: "Biological Preservation of Pharaoh's Corpse as Empirical Archetype",
    lexicon_modern_notes: "নুনাজ্জীকা বিবাদানিকা (نُنَجِّيكَ بِبَدَنِكَ - তোমার ভৌত শরীর অক্ষত সংরক্ষণ করব)। আয়াতান (ءَايَةًۭ - বৈজ্ঞানিক প্রমাণ/নিদর্শন)। গাফিলূন (لَغَـٰفِلُونَ - অসচেতন)।"
  },
  94: {
    modern_translation_bn: "অতএব আমরা তোমার প্রতি যা কিছু ডাউনলিংক করেছি সে সম্পর্কে তোমার মনে যদি সামান্যতম সংশয় থাকে, তবে যারা তোমার পূর্ব থেকে মৌলিক সিস্টেম ম্যানুয়াল পাঠ করে আসছে তাদের তুমি জিজ্ঞেস করো; নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে তোমার নিকট পরম অবজেক্টিভ সত্য পৌঁছেছে; সুতরাং তুমি কখনোই দ্বিধাগ্রস্ত বা সংশয় পোষণকারীদের (ٱلْمُمْتَرِينَ) অন্তর্ভুক্ত হয়ো না!",
    modern_translation_en: "So if you are in any doubt regarding what We have downlinked unto you, inquire of those who have been reading the System Manual before you; surely the absolute objective truth has arrived unto you from your Supreme System Architect; so never be among those who generate doubt and cognitive oscillations (ٱلْمُمْتَرِينَ)!",
    core_meaning_bn: "কুরআনের সত্যতার ব্যাপারে পূর্ববর্তী কিতাবধারীদের সাক্ষ্য এবং যেকোনো প্রকার সংশয় থেকে মুক্ত থাকার নির্দেশ।",
    core_meaning_en: "Cross-referencing historical revelatory datasets to confirm objective truth, eradicating cognitive oscillation and doubt.",
    meta_bn: "Cross-Referencing Historical Datasets & Eradicating Doubt",
    meta_en: "Cross-Referencing Historical Datasets & Eradicating Doubt",
    lexicon_modern_notes: "জাক্ক (شَكٍّۢ - সন্দেহ/ফ্রিকোয়েন্সি ফ্ল্যাকচুয়েশন)। আল-হাক্কু মির রাব্বিকা (ٱلْحَقُّ مِن رَّبِّكَ - তোমার রবের পক্ষ থেকে পরম সত্য)। আল-মুমতারীন (ٱلْمُمْتَرِينَ - সংশয়বাদী)।"
  },
  96: {
    modern_translation_bn: "নিশ্চয়ই যাদের ব্যাপারে তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের প্রাকৃতিক নিয়ম ও নীতি অবধারিত হয়ে গেছে (حَقَّتْ عَلَيْهِمْ كَلِمَتُ رَبِّكَ), তারা কখনোই সত্যে বিশ্বাস স্থাপন বা রেজোন্যান্স আনবে না (لَا يُؤْمِنُونَ);",
    modern_translation_en: "Indeed, those upon whom the deterministic decree and principle of your Supreme System Architect has been actualized (حَقَّتْ عَلَيْهِمْ كَلِمَتُ رَبِّكَ) will never establish resonant alignment or faith (لَا يُؤْمِنُونَ);",
    core_meaning_bn: "চিরন্তন অবাধ্যতার কারণে যাদের ওপর আল্লাহর ফয়সালা চূড়ান্ত হয়ে গেছে তাদের আর হেদায়াত না পাওয়া।",
    core_meaning_en: "Deterministic finality: nodes whose chronic defiance has triggered irreversible systemic decrees are incapable of resonance.",
    meta_bn: "Deterministic Finality of Systemic Condemnation",
    meta_en: "Deterministic Finality of Systemic Condemnation",
    lexicon_modern_notes: "হাক্কাত আলাইহিম কালিমাতু রাব্বিকা (حَقَّتْ عَلَيْهِمْ كَلِمَتُ رَبِّكَ - তোমার রবের বাণী তাদের ওপর চূড়ান্ত হয়েছে)।"
  },
  97: {
    modern_translation_bn: "এমনকি যদি তাদের সামনে মহাবিশ্বের প্রতিটি সৃষ্টিতাত্ত্বিক প্রমাণ ও নিদর্শন হাজির করা হয় (كُلُّ ءَايَةٍ), যতক্ষণ না তারা সেই তীব্র যন্ত্রণাদায়ক কারেক্টিভ শাস্তি চাক্ষুষ প্রত্যক্ষ করবে (يَرَوُا۟ ٱلْعَذَابَ ٱلْأَلِيمَ)!",
    modern_translation_en: "Even if every conceivable cosmological proof and sign were to arrive unto them (كُلُّ ءَايَةٍ), until they empirically behold the agonizing corrective retribution (يَرَوُا۟ ٱلْعَذَابَ ٱلْأَلِيمَ)!",
    core_meaning_bn: "অন্ধ অহংকারীদের সমস্ত নিদর্শন দেখেও ঈমান না আনা এবং কেবল শাস্তি দেখার পরই বাস্তবতা অনুধাবন করা।",
    core_meaning_en: "Pathological obstinacy refusing all evidentiary data until the empirical impact of catastrophic collapse.",
    meta_bn: "Pathological Obstinacy Against Evidentiary Data",
    meta_en: "Pathological Obstinacy Against Evidentiary Data",
    lexicon_modern_notes: "কুল্লু আয়াত (كُلُّ ءَايَةٍ - সমস্ত বৈজ্ঞানিক নিদর্শন)। আল-আযাবাল আলীম (ٱلْعَذَابَ ٱلْأَلِيمَ - যন্ত্রণাদায়ক কারেক্টিভ শাস্তি)।"
  },
  98: {
    modern_translation_bn: "তবে কেন ইউনূসের সম্প্রদায় ছাড়া এমন কোনো জনপদ হলো না যারা যথাসময়ে সত্যে বিশ্বাস স্থাপন করেছে এবং তাদের সেই বিশ্বাস তাদের সার্বিক সুরক্ষা দিয়েছে (فَنَفَعَهَآ إِيمَـٰنُهَآ)? যখন তারা যথাসময়ে সতর্ক হয়ে বিশ্বাস স্থাপন করল, তখন আমরা তাদের ওপর থেকে পার্থিব জীবনের অপমানজনক শাস্তি সরিয়ে নিলাম (كَشَفْنَا عَنْهُمْ عَذَابَ ٱلْخِزْىِ فِى ٱلْحَيَوٰةِ ٱلدُّنْيَا) এবং তাদের একটি নির্দিষ্ট সময় পর্যন্ত সমৃদ্ধ জীবন উপভোগ করতে দিলাম!",
    modern_translation_en: "Why was there not a single community that established faith in time and whose faith yielded systemic protection and rescue (فَنَفَعَهَآ إِيمَـٰنُهَآ)—except the people of Yunus? When they aligned and believed before the threshold of doom, We lifted from them the humiliating punishment in the worldly simulation (كَشَفْنَا عَنْهُمْ عَذَابَ ٱلْخِزْىِ فِى ٱلْحَيَوٰةِ ٱلدُّنْيَا) and granted them flourishing utility for a specified term!",
    core_meaning_bn: "ইউনূস (আঃ)-এর জাতির যথাসময়ে তওবা করার কারণে শাস্তি থেকে মুক্তি পাওয়ার অনন্য ঐতিহাসিক দৃষ্টান্ত।",
    core_meaning_en: "The historic anomaly of the people of Yunus: timely repentance prior to catastrophic collapse resulting in averted destruction.",
    meta_bn: "Pre-Collapse Timely Repentance & Aversion of Destruction",
    meta_en: "Pre-Collapse Timely Repentance & Aversion of Destruction",
    lexicon_modern_notes: "নাফা‘আহা ঈমানুহা (فَنَفَعَهَآ إِيمَـٰنُهَآ - তাদের বিশ্বাস তাদের উপকারে এসেছিল)। কাশাফনা আনহুম (كَشَفْنَا عَنْهُمْ - আমরা তাদের থেকে সরিয়ে নিলাম)।"
  },
  99: {
    modern_translation_bn: "আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট যদি মানুষকে প্রোগ্রাম করে বাধ্য করতে চাইতেন (وَلَوْ شَآءَ رَبُّكَ), তবে পৃথিবীর বুকে যত মানুষ রয়েছে তারা সকলেই একসাথে ঈমান আনত (لَـَٔامَنَ مَن فِى ٱلْأَرْضِ كُلُّهُمْ جَمِيعًا); তবে কি তুমি মানুষের ওপর জবরদস্তি বা জোর প্রয়োগ করবে যাতে তারা বাধ্য হয়ে বিশ্বাসী হয়ে যায় (أَفَأَنتَ تُكْرِهُ ٱلنَّاسَ حَتَّىٰ يَكُونُوا۟ مُؤْمِنِينَ)?",
    modern_translation_en: "And had your Supreme System Architect willed to program them deterministically (وَلَوْ شَآءَ رَبُّكَ), all entities across the terrestrial sphere would have believed collectively (لَـَٔامَنَ مَن فِى ٱلْأَرْضِ كُلُّهُمْ جَمِيعًا); will you then compel and coerce human nodes until they become believers (أَفَأَنتَ تُكْرِهُ ٱلنَّاسَ حَتَّىٰ يَكُونُوا۟ مُؤْمِنِينَ)?",
    core_meaning_bn: "বিশ্বাসে কোনো জবরদস্তি নেই; আল্লাহ মানুষকে স্বাধীন ইচ্ছা দিয়েছেন, জোর করে কাউকে বিশ্বাসী বানানো সমীচীন নয়।",
    core_meaning_en: "Divine preservation of autonomous volition: rejection of coercive algorithmic programming in favor of free-will resonance.",
    meta_bn: "Preservation of Autonomous Volition & Prohibition of Coercion",
    meta_en: "Preservation of Autonomous Volition & Prohibition of Coercion",
    lexicon_modern_notes: "লা-আমানা মান ফিল আরদ্বি কুল্লুহুম (لَـَٔامَنَ مَن فِى ٱلْأَرْضِ كُلُّهُمْ - জমিনের সবাই বাধ্য হয়ে বিশ্বাস করত)। তুকরিহুন্নাছ (تُكْرِهُ ٱلنَّاسَ - মানুষের ওপর জবরদস্তি করা)।"
  },
  101: {
    modern_translation_bn: "বলো: ‘তোমরা মহাজাগতিক উচ্চতর স্তরবিন্যাস ও এই পার্থিব জীবমণ্ডলের মধ্যে যা কিছু ভৌত ও সৃষ্টিতাত্ত্বিক বিস্ময় রয়েছে তা গভীরভাবে পর্যবেক্ষণ ও গবেষণা করো (ٱنظُرُوا۟ مَاذَا فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ)!’ অথচ যারা সত্যের সিগন্যাল ডিনাই করতে বদ্ধপরিকর (لَّا يُؤْمِنُونَ)—কোনো প্রমাণ বা সতর্ককারী তাদের সামান্যতম উপকারে আসে না!",
    modern_translation_en: "Say: 'Observe and empirically investigate whatever exists within the cosmic multiversal strata and across this terrestrial biosphere (ٱنظُرُوا۟ مَاذَا فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ)!' Yet neither cosmological signs nor telemetric warnings yield benefit to a population resolute in non-resonance (لَّا يُؤْمِنُونَ)!",
    core_meaning_bn: "আকাশমণ্ডলী ও পৃথিবীর প্রাকৃতিক নিদর্শনসমূহ বৈজ্ঞানিকভাবে পর্যবেক্ষণের নির্দেশ এবং অন্ধ বিরোধীদের জন্য তা নিষ্ফল হওয়ার বাস্তবতা।",
    core_meaning_en: "Universal mandate for astronomical, physical, and ecological investigation, though evidentiary proofs are futile upon biased minds.",
    meta_bn: "Mandate for Empirical Astrophysical & Terrestrial Inquiry",
    meta_en: "Mandate for Empirical Astrophysical & Terrestrial Inquiry",
    lexicon_modern_notes: "উনজুরূ মাযা ফিস-সামাওয়াতি ওয়াল আরদ্ব (ٱنظُرُوا۟ مَاذَا فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ - আকাশ ও জমিনের রহস্যসমূহ বৈজ্ঞানিক পর্যবেক্ষণ করো)।"
  },
  102: {
    modern_translation_bn: "তবে কি তারা তাদের অতীত হয়ে যাওয়া জাতিসমূহের সেই ভয়াবহ বিপর্যয়ের দিনগুলোর মতো ধ্বংসেরই অপেক্ষা করছে (هَلْ يَنتَظِرُونَ إِلَّا مِثْلَ أَيَّامِ ٱلَّذِينَ خَلَوْا۟ مِن قَبْلِهِمْ)? বলো: ‘তোমরা অপেক্ষায় থাকো, নিশ্চয়ই আমিও তোমাদের সাথে পর্যবেক্ষক হিসেবে অপেক্ষায় রইলাম!’",
    modern_translation_en: "Do they then await anything except the recurrence of the catastrophic collapse days of those civilizations who passed away before them (هَلْ يَنتَظِرُونَ إِلَّا مِثْلَ أَيَّامِ ٱلَّذِينَ خَلَوْا۟ مِن قَبْلِهِمْ)? Say: 'Wait then; indeed I am waiting along with you as an observer!'",
    core_meaning_bn: "অতীতের ধ্বংসপ্রাপ্ত জাতিসমূহের মতো শাস্তির প্রতীক্ষা এবং অবাধ্যদের প্রতি স্পষ্ট সতর্কবাণী।",
    core_meaning_en: "Skeptics awaiting the historical recurrence of civilizational collapse; mutual observation of incoming deterministic consequences.",
    meta_bn: "Historical Recurrence of Civilizational Collapse",
    meta_en: "Historical Recurrence of Civilizational Collapse",
    lexicon_modern_notes: "আইয়্যামিল্লাযীনা খালাও (أَيَّامِ ٱلَّذِينَ خَلَوْا۟ - পূর্ববর্তী ধ্বংসপ্রাপ্ত জাতিসমূহের দিনগুলি)। ইনতাজিরূ (ٱنتَظِرُوٓا۟ - অপেক্ষা করো)।"
  },
  103: {
    modern_translation_bn: "অতঃপর আমরা আমাদের বার্তাবাহক ও পথপ্রদর্শকদের এবং যারা সত্যে রেজোন্যান্ট বিশ্বাস স্থাপন করেছে তাদের পূর্ণ সুরক্ষা দিয়ে উদ্ধার করি (نُنَجِّى رُسُلَنَا وَٱلَّذِينَ ءَامَنُوا۟); এভাবেই বিশ্বাসী মুমিনদের সুরক্ষা ও উদ্ধার করা আমাদের ওপর একটি অপরিবর্তনীয় সিস্টেমিক কর্তব্য ও হক্ব (حَقًّا عَلَيْنَا نُنجِ ٱلْمُؤْمِنِينَ)!",
    modern_translation_en: "Then We rescue and deliver Our warning messengers and those who have established resonant faith (نُنَجِّى رُسُلَنَا وَٱلَّذِينَ ءَامَنُوا۟); thus it is an invariant systemic obligation upon Us to deliver the coherent believers (حَقًّا عَلَيْنَا نُنجِ ٱلْمُؤْمِنِينَ)!",
    core_meaning_bn: "আল্লাহর প্রতিশ্রুত বিধান: রাসূল এবং বিশ্বাসী মুমিনদের তিনি অবশ্যই বিপদ থেকে উদ্ধার ও সুরক্ষা প্রদান করেন।",
    core_meaning_en: "Inviolable divine operational covenant guaranteeing the systematic salvation and shielding of coherent believing nodes.",
    meta_bn: "Inviolable Systemic Covenant of Deliverance for Believers",
    meta_en: "Inviolable Systemic Covenant of Deliverance for Believers",
    lexicon_modern_notes: "নুনার্জী রুসুলানা (نُنَجِّى رُسُلَنَا - আমাদের বার্তাবাহকদের উদ্ধার করি)। হাক্কান ‘আলাইনা (حَقًّا عَلَيْنَا - আমাদের ওপর সুনির্ধারিত নীতি)।"
  },
  105: {
    modern_translation_bn: "এবং এই নির্দেশ দেওয়া হয়েছে: ‘তুমি তোমার কগনিটিভ ফেস ও মনোযোগকে একনিষ্ঠভাবে বিশুদ্ধ জীবনব্যবস্থা বা দ্বীনের দিকে স্থির রাখো (أَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًۭا), এবং কখনোই কাল্পনিক অংশীদার স্থাপনকারী মুশরিকদের অন্তর্ভুক্ত হয়ো না!’",
    modern_translation_en: "And directed: 'Orient your cognitive focus and purpose with uncompromising monotheism toward the upright life protocol (أَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًۭا), and never be among those who associate false sub-systems with Him!'",
    core_meaning_bn: "একনিষ্ঠভাবে দ্বীনের ওপর অবিচল থাকার এবং শিরক থেকে সম্পূর্ণ দূরে থাকার কঠোর নির্দেশনা।",
    core_meaning_en: "Unyielding cognitive orientation toward the upright monotheistic protocol, rejecting all polycentric system distortions.",
    meta_bn: "Unyielding Cognitive Orientation & Monotheistic Purity",
    meta_en: "Unyielding Cognitive Orientation & Monotheistic Purity",
    lexicon_modern_notes: "আক্বিম ওয়াজহাকা লিদ্-দীনী হানীফা (أَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًۭا - বিশুদ্ধ জীবনব্যবস্থার দিকে তোমার মনোযোগ স্থির রাখো)।"
  },
  108: {
    modern_translation_bn: "বলো: ‘হে মানবজাতি! নিশ্চয়ই তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে তোমাদের নিকট অবজেক্টিভ সত্য পৌঁছে গেছে (قَدْ جَآءَكُمُ ٱلْحَقُّ مِن رَّبِّكُمْ); অতএব যে ব্যক্তি সঠিক সিস্টেমিক গাইডেন্স গ্রহণ করবে (فَمَنِ ٱهْتَدَىٰ) তা কেবল তারই নিজের অস্তিত্বের পরম সুরক্ষার জন্য উপকারে আসবে, আর যে ব্যক্তি পথভ্রষ্ট হবে (وَمَن ضَلَّ) তার ভ্রষ্টতার ধ্বংস কেবল তারই নিজের ওপর বর্তাবে; আর আমি তোমাদের কোনো জবরদস্তিকারী অভিভাবক বা নিয়ন্ত্রক নই (وَمَآ أَنَا۠ عَلَيْكُم بِوَكِيلٍۢ)!’",
    modern_translation_en: "Say: 'O mankind! The absolute objective truth has arrived unto you from your Supreme System Architect (قَدْ جَآءَكُمُ ٱلْحَقُّ مِن رَّبِّكُمْ); so whoever adopts optimal guidance (فَمَنِ ٱهْتَدَىٰ) does so strictly for the preservation of his own soul, and whoever deviates into entropy (وَمَن ضَلَّ) only deviates to his own detriment; and I am not an authoritarian enforcer over you (وَمَآ أَنَا۠ عَلَيْكُم بِوَكِيلٍۢ)!'",
    core_meaning_bn: "সত্যের আগমন এবং হেদায়েত গ্রহণ বা বর্জনের ব্যক্তিগত ফলাফল; রাসুল কারও কর্মের জবরদস্তিকারী নন।",
    core_meaning_en: "Arrival of objective truth sealing autonomous responsibility: personal harvesting of guidance versus self-inflicted deviation.",
    meta_bn: "Autonomous Accountability Before the Universal Paradigm of Truth",
    meta_en: "Autonomous Accountability Before the Universal Paradigm of Truth",
    lexicon_modern_notes: "জা-আকুমুল হাক্ক (جَآءَكُمُ ٱلْحَقُّ - অবজেক্টিভ সত্য পৌঁছেছে)। মানিহতাদা (فَمَنِ ٱهْتَدَىٰ - যে হেদায়াত গ্রহণ করে)। ওয়াকীল (بِوَكِيلٍۢ - জবরদস্তিকারী নিয়ন্ত্রক)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 10 Part 2.`);

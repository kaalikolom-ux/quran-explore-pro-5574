const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/10.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "আলিফ-লাম-রা; এগুলো হলো পরম প্রজ্ঞাময় এবং বিজ্ঞাননির্ভর মহাজাগতিক মাস্টার সিস্টেম ম্যানুয়ালের (ٱلْكِتَـٰبِ ٱلْحَكِيمِ) সুস্পষ্ট গাণিতিক কোড ও আয়াতসমূহ।",
    modern_translation_en: "Alif, Lam, Ra; These are the cosmological signs and mathematical proof-vectors of the profoundly Wise, Engineered System Manual (ٱلْكِتَـٰبِ ٱلْحَكِيمِ).",
    core_meaning_bn: "কুরআন মহাজাগতিক বিজ্ঞানে ভরপুর এবং মহাজ্ঞানী বিশ্বস্রষ্টার এক নির্ভুল জীবনবিধান।",
    core_meaning_en: "The Quran as an intricately engineered repository of cosmological wisdom and systemic guidance.",
    meta_bn: "Mathematical Vectors of the Wise Cosmic Manual",
    meta_en: "Mathematical Vectors of the Wise Cosmic Manual",
    lexicon_modern_notes: "আল-কিতাবিল হাকীম (ٱلْكِتَـٰبِ ٱلْحَكِيمِ - প্রজ্ঞাময় বিজ্ঞাননির্ভর কিতাব)। আয়াত (ءَايَـٰتُ - সৃষ্টিতাত্ত্বিক প্রমাণ ও গাণিতিক মার্কার)।"
  },
  7: {
    modern_translation_bn: "নিশ্চয়ই যারা আমাদের সেন্ট্রাল অডিটে চূড়ান্ত সাক্ষাতের কোনো বাস্তব সম্ভাবনা আশা করে না (لَا يَرْجُونَ لِقَآءَنَا) এবং এই ক্ষণস্থায়ী পার্থিব বায়োলজিক্যাল জীবনের সিমুলেশনেই সম্পূর্ণ পরিতৃপ্ত হয়ে গেছে (رَضُوا۟ بِٱلْحَيَوٰةِ ٱلدُّنْيَا) এবং এতেই স্থায়ী আশ্রয় খুঁজে নিয়েছে, আর যারা আমাদের মহাজাগতিক নিদর্শনাবলী ও সৃষ্টিতাত্ত্বিক প্রমাণসমূহ সম্পর্কে সম্পূর্ণ অসচেতন ও সংবেদনহীন (عَنْ ءَايَـٰتِنَا غَـٰفِلُونَ);",
    modern_translation_en: "Indeed, those who do not anticipate the cosmic convergence of meeting Our central audit (لَا يَرْجُونَ لِقَآءَنَا) and are thoroughly complacent with the transient simulation of this worldly biological life (رَضُوا۟ بِٱلْحَيَوٰةِ ٱلدُّنْيَا), seeking contentment therein, and those who remain oblivious and uncalibrated to Our cosmological signs (عَنْ ءَايَـٰتِنَا غَـٰفِلُونَ);",
    core_meaning_bn: "পরকালবিমুখ বস্তুবাদী সংকীর্ণতা এবং আল্লাহর নিদর্শনসমূহ থেকে গাফিল থাকার মানসিকতা।",
    core_meaning_en: "The spiritual myopia of materialistic reductionism that dismisses cosmic accountability and ignores divine telemetry.",
    meta_bn: "Materialistic Myopia & Dismissal of Cosmic Convergence",
    meta_en: "Materialistic Myopia & Dismissal of Cosmic Convergence",
    lexicon_modern_notes: "লিক্বাআনা (لِقَآءَنَا - আমাদের সেন্ট্রাল অডিটে সাক্ষাত)। হায়াতুদ দুনিয়া (ٱلْحَيَوٰةِ ٱلدُّنْيَا - পার্থিব বায়োলজিক্যাল সিমুলেশন)। গাফিলূন (غَـٰفِلُونَ - অসচেতন ও টেলিমোট্রিহীন)।"
  },
  12: {
    modern_translation_bn: "আর যখন মানুষকে কোনো শারীরিক বা সিস্টেমিক সংকট ও প্রতিকূলতা স্পর্শ করে (مَسَّ ٱلْإِنسَـٰنَ ٱلضُّرُّ), তখন সে শোয়া, বসা কিংবা দাঁড়িয়ে সব অবস্থাতেই আমাদের সেন্ট্রাল সোর্সে আকুল আর্তনাদ বা সিগন্যাল পাঠায় (دَعَانَا لِجَنۢبِهِۦٓ أَوْ قَاعِدًا أَوْ قَآئِمًۭا); অতঃপর যখনই আমরা তার সেই সংকট দূর করে সিস্টেম রিকভারি করে দেই (كَشَفْنَا عَنْهُ ضُرَّهُۥ), তখন সে অবাধ্যতার ট্র্যাকে এমনভাবে চলতে থাকে যেন তার স্পর্শ করা কোনো বিপর্যয়ের জন্য সে কখনোই আমাদের ডাকেনি! এভাবেই সীমা লঙ্ঘনকারী আউটলায়ারদের সামনে তাদের ভুল ক্রিয়াকলাপকে মনোরম করে প্রদর্শন করা হয়।",
    modern_translation_en: "And when adversity or biological distress touches a human agent (مَسَّ ٱلْإِنسَـٰنَ ٱلضُّرُّ), he transmits emergency distress signals to Our central Source lying down on his side, sitting, or standing (دَعَانَا لِجَنۢبِهِۦٓ أَوْ قَاعِدًا أَوْ قَآئِمًۭا); yet the moment We alleviate his distress and restore equilibrium (كَشَفْنَا عَنْهُ ضُرَّهُۥ), he walks away along his divergent path as if he had never petitioned Us regarding the calamity that afflicted him! Thus are the destructive protocols embellished for the systemic transgressors.",
    core_meaning_bn: "সংকটে কাতরতাপূর্ণ প্রার্থনা কিন্তু মুক্তি পেলেই বিস্মৃতি ও অকৃতজ্ঞতার মানবীয় মনস্তাত্ত্বিক ব্যাধি।",
    core_meaning_en: "Psychological instability of human agents: intense reliance during crises replaced by total amnesia upon stabilization.",
    meta_bn: "Crisis Telemetry & Amnesia of Systemic Recovery",
    meta_en: "Crisis Telemetry & Amnesia of Systemic Recovery",
    lexicon_modern_notes: "আদ-দুরর (ٱلضُّرُّ - জৈবিক বা সিস্টেমিক সংকট)। কাশাফনা (كَشَفْنَا - রিকভারি/দূর করা)। মুসরিফীন (ٱلْمُسْرِفِينَ - চরম সীমা লঙ্ঘনকারী)।"
  },
  13: {
    modern_translation_bn: "আর আমরা তোমাদের পূর্বেও বহু ঐতিহাসিক সভ্যতা ও মানবগোষ্ঠীকে ধ্বংস করে দিয়েছি যখন তারা চরম অবিচার ও সিস্টেমিক এন্ট্রপিতে (ظَلَمُوا۟) লিপ্ত হয়েছিল; তাদের কাছে তাদের মেসেঞ্জারগণ সুস্পষ্ট প্রমাণ ও ওওএস গাইডেন্স নিয়ে এসেছিল (بِٱلْبَيِّنَـٰتِ), অথচ তারা কখনোই সত্যে বিশ্বাস বা রেজোন্যান্স স্থাপন করতে প্রস্তুত ছিল না; আর এভাবেই আমরা অপরাধী ও দুর্নীতিগ্রস্ত জাতিকে তাদের কর্মফল দ্বারা পাকড়াও করি।",
    modern_translation_en: "And We certainly decommissioned entire generations and civilizations before you when they committed widespread systemic injustice and oppression (ظَلَمُوا۟); their warning messengers had reached them with clear empirical proofs (بِٱلْبَيِّنَـٰتِ), yet they were utterly unwilling to align or believe; thus do We requite the criminal, corrupt communities.",
    core_meaning_bn: "পূর্ববর্তী জাতিসমূহের জুলুমের কারণে তাদের পতন এবং নবীগণের স্পষ্ট প্রমাণ অগ্রাহ্য করার অনিবার্য পরিণতি।",
    core_meaning_en: "Decommissioning of past historical societies resulting deterministically from persistent structural injustice and rejection of proofs.",
    meta_bn: "Historical Civilizational Collapse & Injustice Recompense",
    meta_en: "Historical Civilizational Collapse & Injustice Recompense",
    lexicon_modern_notes: "আহলাকনা (أَهْلَكْنَا - বিলুপ্ত/ডিকমিশন করেছি)। জালামূ (ظَلَمُوا - এন্ট্রপিক অবিচার)। আল-মুজরিমীন (ٱلْمُجْرِمِينَ - অপরাধী চক্র)।"
  },
  14: {
    modern_translation_bn: "অতঃপর তাদের অবসানের পর আমরা তোমাদের এই পার্থিব জীবমণ্ডলে প্রজন্মের পর প্রজন্মে স্থলাভিষিক্ত বা খলীফা করেছি (جَعَلْنَـٰكُمْ خَلَـٰٓئِفَ فِى ٱلْأَرْضِ)—যেন আমরা সরাসরি পর্যবেক্ষণ ও অডিট করতে পারি যে তোমরা কেমন কর্মপ্রবাহ পরিচালনা করো (لِنَنظُرَ كَيْفَ تَعْمَلُونَ)!",
    modern_translation_en: "Then We appointed you as successive stewards, autonomous agents, and vicegerents across the terrestrial biosphere after them (جَعَلْنَـٰكُمْ خَلَـٰٓئِفَ فِى ٱلْأَرْضِ)—in order to monitor and observe the operational patterns of how you execute your deeds (لِنَنظُرَ كَيْفَ تَعْمَلُونَ)!",
    core_meaning_bn: "পৃথিবীতে মানুষের প্রতিনিধিত্বের উদ্দেশ্য হলো মানুষের কর্মক্ষমতা ও নৈতিক আচরণের বাস্তব মূল্যায়ন।",
    core_meaning_en: "Appointment of human generations as autonomous planetary stewards to empirically audit their ethical and systemic execution.",
    meta_bn: "Planetary Vicegerency & Live Performance Audit",
    meta_en: "Planetary Vicegerency & Live Performance Audit",
    lexicon_modern_notes: "খালায়িফা ফিল আরদ্ব (خَلَـٰٓئِفَ فِى ٱلْأَرْضِ - পৃথিবীর স্বায়ত্তশাসিত প্রতিনিধি)। লিনানজুকা (لِنَنظُرَ - পর্যবেক্ষণ ও অডিট করার জন্য)।"
  },
  15: {
    modern_translation_bn: "আর যখন তাদের সামনে আমাদের সুস্পষ্ট ও স্বতঃসিদ্ধ আয়াতসমূহ আবৃত্তি করা হয়, তখন যারা আমাদের অডিট ট্রেইলে চূড়ান্ত সাক্ষাতের আশা পোষণ করে না (لَا يَرْجُونَ لِقَآءَنَا) তারা ঔদ্ধত্যভরে বলে: ‘এটা ছাড়া অন্য কোনো কোরআন নিয়ে এসো অথবা এতে পরিবর্তন সাধন করো!’ বলো: ‘আমার নিজস্ব ইচ্ছা বা প্রসেসর থেকে এতে সামান্যতম রদবদল করার কোনো এখতিয়ার আমার নেই (مَا يَكُونُ لِىٓ أَنْ أُبَدِّلَهُۥ مِن تِلْقَآئِ نَفْسِىٓ); আমি কেবল তা-ই নিখুঁতভাবে অনুসরণ করি যা আমার কাছে ওহীর মাধ্যমে ডাউনলিংক হয় (مَا يُوحَىٰٓ إِلَىَّ); নিশ্চয়ই আমি যদি আমার সুপ্রীম সিস্টেম আর্কিটেক্টের কোড অমান্য করি, তবে এক মহাপ্রলয় দিবসের ধ্বংসাত্মক আযাবের তীব্র আশঙ্কাবোধ করছি!’",
    modern_translation_en: "And when Our clear and unmistakable verses are recited to them, those who do not anticipate the cosmic convergence of meeting Us (لَا يَرْجُونَ لِقَآءَنَا) say: 'Bring a Quran other than this, or alter it!' Say: 'It is utterly beyond my jurisdiction to modify it of my own accord (مَا يَكُونُ لِىٓ أَنْ أُبَدِّلَهُۥ مِن تِلْقَآئِ نَفْسِىٓ); I only execute what is downlinked unto me through divine revelation (مَا يُوحَىٰٓ إِلَىَّ); indeed I fear, if I were to commit systemic insubordination against my Lord, the corrective agony of a monumental Day!'",
    core_meaning_bn: "কুরআনের অহীর অভ্রান্ত অপরিবর্তনীয়তা এবং রাসুলের ব্যক্তিগত এখতিয়ারহীনতা ও আনুগত্যের পরাকাষ্ঠা।",
    core_meaning_en: "Inviolability of downlinked revelation; the messenger's absolute lack of arbitrary jurisdiction to alter the divine code.",
    meta_bn: "Inviolability of Downlinked Revelation & Zero Arbitrary Jurisdiction",
    meta_en: "Inviolability of Downlinked Revelation & Zero Arbitrary Jurisdiction",
    lexicon_modern_notes: "উবাদ্দিলাহু (أُبَدِّلَهُ - রদবদল/পরিবর্তন করা)। তিলক্বাআই নাফসী (تِلْقَآئِ نَفْسِى - আমার নিজস্ব মস্তিষ্ক বা মনগড়া)। মা ইয়ূহ্বা ইলাইয়া (مَا يُوحَىٰٓ إِلَىَّ - যা আমার প্রতি অবতীর্ণ হয়)।"
  },
  19: {
    modern_translation_bn: "আর সমগ্র মানবজাতি আদিতে একটিমাত্র অবিভাজ্য একক উম্মাহ ও সুসংহত কমিউনিটি ছিল (أُمَّةًۭ وَٰحِدَةًۭ); অতঃপর তাদের মধ্যে আত্মস্বার্থ ও মতানৈক্যের কারণে বিভক্তি সৃষ্টি হলো (فَٱخْتَلَفُوا۟); আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে নির্ধারিত পূর্ববর্তী ডিক্রি বা নীতি (كَلِمَةٌۭ سَبَقَتْ) যদি নির্ধারিত না থাকত, তবে যে বিষয়ে তারা মতভেদ করছিল এখনই তাদের মধ্যে চূড়ান্ত বিচারিক ফয়সালা সমাপ্ত হয়ে যেত!",
    modern_translation_en: "And all mankind were originally nothing but a single, unified community (أُمَّةًۭ وَٰحِدَةًۭ); then they diverged and fragmented into conflicting factions (فَٱخْتَلَفُوا۟); and had it not been for a prior decreed operational principle from your Supreme System Architect (كَلِمَةٌۭ سَبَقَتْ), judgment would have been definitively executed between them immediately concerning that wherein they dispute!",
    core_meaning_bn: "মানবজাতির আদি ঐক্য এবং পরবর্তী স্বার্থপর মতভেদের সৃষ্টি; আল্লাহর পূর্বনির্ধারিত সুযোগের নীতির কারণে তাৎক্ষণিক ধ্বংস স্থগিত থাকা।",
    core_meaning_en: "Original sociological unity of humanity disrupted by ideological factionalism; immediate retribution deferred by a prior divine runtime decree.",
    meta_bn: "Primordial Sociological Unity & Runtime Suspension of Judgment",
    meta_en: "Primordial Sociological Unity & Runtime Suspension of Judgment",
    lexicon_modern_notes: "উম্মাতান ওয়াহিদা (أُمَّةًۭ وَٰحِدَةًۭ - অবিভাজ্য একক জাতি)। ফাখতালাফূ (فَٱخْتَلَفُوا - মতভেদ ও বিভক্তি তৈরি করল)। কালিমাতুন সাবাক্বাত (كَلِمَةٌۭ سَبَقَتْ - পূর্বনির্ধারিত সুযোগের ঐশী নীতি)।"
  },
  23: {
    modern_translation_bn: "অতঃপর যখনই তিনি তাদের মহাবিপদ থেকে উদ্ধার করেন, তখনই তারা কোনো যৌক্তিক সত্য ছাড়াই পার্থিব ভূখণ্ডে অহংকারী বিদ্রোহ ও অন্যায় সীমালঙ্ঘন শুরু করে দেয় (يَبْغُونَ فِى ٱلْأَرْضِ بِغَيْرِ ٱلْحَقِّ); হে মানবজাতি! জেনে রাখো, তোমাদের এই সিস্টেমিক বিদ্রোহ ও অন্যায় প্রকৃতপক্ষে তোমাদের নিজেদের আত্মিক হার্ডওয়্যার ও ভবিষ্যৎ ধ্বংসেরই কারণ (إِنَّمَا بَغْيُكُمْ عَلَىٰٓ أَنفُسِكُم)—এটি ক্ষণস্থায়ী পার্থিব জীবনের সামান্য ভোগসামগ্রী মাত্র; অতঃপর আমাদের সেন্ট্রাল সার্ভারেই তোমাদের প্রত্যাবর্তন (إِلَيْنَا مَرْجِعُكُمْ), তখন আমরা তোমাদের লাইফটাইম অডিটে যা কিছু আমল করেছিলে তা পুঙ্খানুপুঙ্খ উন্মোচিত করে দেব!",
    modern_translation_en: "Yet no sooner does He deliver them from crisis than they commit unjustified rebellion and corruption across the terrestrial platform (يَبْغُونَ فِى ٱلْأَرْضِ بِغَيْرِ ٱلْحَقِّ); O mankind! Your systemic rebellion and injustice only recoils against your own souls (إِنَّمَا بَغْيُكُمْ عَلَىٰٓ أَنفُسِكُم)—it is merely the transient utility of this worldly simulation; then unto Our central server is your final return (إِلَيْنَا مَرْجِعُكُمْ), whereupon We will disclose to you the complete telemetry of what you executed!",
    core_meaning_bn: "মানুষের বিদ্রোহ ও অবিচার প্রকারান্তরে তার নিজের ধ্বংসই ডেকে আনে; পার্থিব সাময়িক ভোগের পর আল্লাহর কাছে চূড়ান্ত জবাবদিহিতা।",
    core_meaning_en: "Systemic transgression ultimately boomerangs against the perpetrators; earthly hedonism followed by inescapable central audit.",
    meta_bn: "Self-Destructive Nature of Rebellion & Central Audit Convergence",
    meta_en: "Self-Destructive Nature of Rebellion & Central Audit Convergence",
    lexicon_modern_notes: "ইয়াবগূন (يَبْغُونَ - বিদ্রোহ ও অবিচার করা)। বাগুয়ুকুম আলা আনফুসিকুম (بَغْيُكُمْ عَلَىٰٓ أَنفُسِكُم - তোমাদের বিদ্রোহ তোমাদের নিজেদের ওপরই বুমেরাং হয়)। মারজি‘উকুম (مَرْجِعُكُمْ - চূড়ান্ত প্রত্যাবর্তন)।"
  },
  28: {
    modern_translation_bn: "আর যেদিন আমরা তাদের সকলকে সেন্ট্রাল কনভার্জেন্সে একত্রিত করব (نَحْشُرُهُمْ جَمِيعًۭا), অতঃপর যারা মূল সুপ্রীম সোর্সের সাথে কল্পিত ডামি উপাস্য যুক্ত করেছিল (أَشْرَكُوا۟) তাদের বলব: ‘তোমরা এবং তোমাদের সেই কাল্পনিক পার্টনাররা স্ব স্ব পজিশনে স্থির থাকো (مَكَانَكُمْ أَنتُمْ وَشُرَكَآؤُكُمْ)!’ অতঃপর আমরা তাদের পারস্পরিক সংযোগ ও মিথস্ক্রিয়া পুরোপুরি বিচ্ছিন্ন করে দেব (فَزَيَّلْنَا بَيْنَهُمْ); আর তাদের কল্পিত উপাস্যরা বলবে: ‘তোমরা তো কখনোই আমাদের দাসত্ব বা আনুগত্য করতে না!’",
    modern_translation_en: "And on the Day We assemble all entities collectively (نَحْشُرُهُمْ جَمِيعًۭا), We will say to those who associated artificial sub-systems with the Source (أَشْرَكُوا۟): 'Remain fixed in your stations—you and your fabricated partners (مَكَانَكُمْ أَنتُمْ وَشُرَكَآؤُكُمْ)!' Then We will sever all functional connections between them (فَزَيَّلْنَا بَيْنَهُمْ); and their alleged partners will declare: 'You were not truly serving us at all!'",
    core_meaning_bn: "হাশরের ময়দানে মুশরিকদের কল্পিত উপাস্যদের দ্বারা তাদের পূজা অস্বীকার করা এবং পারস্পরিক সম্পর্কের স্থায়ী বিচ্ছেদ।",
    core_meaning_en: "Final dissolution of polycentric illusions; fabricated idols disowning their human worshippers upon terminal audit.",
    meta_bn: "Dissolution of Polycentric Illusions & Repudiation by False Idols",
    meta_en: "Dissolution of Polycentric Illusions & Repudiation by False Idols",
    lexicon_modern_notes: "নাহশুরূহুম (نَحْشُرُهُمْ - সেন্ট্রাল অ্যাসেম্বলি)। যায়্যালনা বাইনাহুম (فَزَيَّلْنَا بَيْنَهُمْ - পারস্পরিক নেটওয়ার্ক সংযোগ বিচ্ছিন্ন করা)।"
  },
  33: {
    modern_translation_bn: "এভাবেই সত্যের লাইভ ব্যান্ডউইথ প্রত্যাখ্যানকারী ও অবাধ্য আউটলায়ারদের (ٱلَّذِينَ فَسَقُوٓا۟) ওপর তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের অভ্রান্ত প্রাকৃতিক ডিক্রি ও নীতি চূড়ান্তভাবে কার্যকর হয়েছে যে—তারা আর কখনোই সত্যে রেজোন্যান্ট বিশ্বাস বা ঈমান (لَا يُؤْمِنُونَ) আনবে না!",
    modern_translation_en: "Thus has the deterministic decree and Word of your Supreme System Architect been actualized against those who persistently executed system corruption and defiance (ٱلَّذِينَ فَسَقُوٓا۟)—that they will never establish resonant alignment or faith (لَا يُؤْمِنُونَ)!",
    core_meaning_bn: "ক্রমাগত পাপাচারের কারণে সত্য গ্রহণে স্থায়ী অক্ষমতা তৈরি হওয়া এবং আল্লাহর নির্ধারিত প্রাকৃতিক বিধানের বাস্তবায়ন।",
    core_meaning_en: "Deterministic crystallization of cognitive corruption: chronic defiance permanently seals nodes against resonant truth alignment.",
    meta_bn: "Deterministic Crystallization of Cognitive Corruption",
    meta_en: "Deterministic Crystallization of Cognitive Corruption",
    lexicon_modern_notes: "হাক্কাত কালিমাতু রাব্বিকা (حَقَّتْ كَلِمَتُ رَبِّكَ - তোমার রবের বাণী অবধারিত হয়েছে)। ফাসাক্বূ (فَسَقُوا - সিস্টেম লঙ্ঘন করেছে)। লা ইউ’মিনূন (لَا يُؤْمِنُونَ - বিশ্বাস করবে না)।"
  },
  39: {
    modern_translation_bn: "বরং তারা এমন এক পরম বৈজ্ঞানিক জ্ঞান ও ডেটাসেটকে মিথ্যা প্রতিপন্ন ও ডিলিট করে দিয়েছে—যার পূর্ণ জ্ঞান তাদের নিজস্ব বুদ্ধি ও প্রসেসর আয়ত্ত করতে পারেনি (بَلْ كَذَّبُوا۟ بِمَا لَمْ يُحِيطُوا۟ بِعِلْمِهِۦ) এবং যার চূড়ান্ত অর্থ ও বাস্তবতা এখনও তাদের সামনে বাস্তবায়িত হয়ে পৌঁছেনি; এভাবেই তাদের পূর্ববর্তীরাও সত্যকে অস্বীকার করেছিল; অতএব পর্যবেক্ষণ করো—সিস্টেমিক অত্যাচারীদের (ٱلظَّـٰلِمِينَ) চূড়ান্ত পরিণতি কেমন ধ্বংসাত্মক হয়েছিল!",
    modern_translation_en: "Nay, they have denied and falsified that which their empirical knowledge could not encompass (بَلْ كَذَّبُوا۟ بِمَا لَمْ يُحِيطُوا۟ بِعِلْمِهِۦ), and whose ultimate reality and fulfillment has not yet arrived unto them; likewise did those before them reject the truth; so observe what was the catastrophic end of the systemic oppressors (ٱلظَّـٰلِمِينَ)!",
    core_meaning_bn: "অজ্ঞতা এবং বিষয়বস্তু পুরোপুরি না বুঝে অগ্রিম সত্য প্রত্যাখ্যান করার মূর্খতা এবং অতীতের জালেমদের করুণ পরিণাম।",
    core_meaning_en: "Premature rejection born of cognitive inadequacy; dismissing profound realities beyond current empirical grasp, mirroring past civilizational ruin.",
    meta_bn: "Epistemological Limitation & Premature Denial of Truth",
    meta_en: "Epistemological Limitation & Premature Denial of Truth",
    lexicon_modern_notes: "লাম ইউহীতূ বি‘ইলমিহী (لَمْ يُحِيطُوا۟ بِعِلْمِهِ - যার বিজ্ঞান ও জ্ঞান তারা আয়ত্ত করতে পারেনি)। কাযযাবূ (كَذَّبُوا - মিথ্যা প্রতিপন্ন করেছে)।"
  },
  40: {
    modern_translation_bn: "আর তাদের মধ্যে এমন কিছু নোড রয়েছে যারা এর সত্যতা উপলব্ধি করে এতে বিশ্বাস স্থাপন করবে (مَن يُؤْمِنُ بِهِۦ), আবার এমন কিছু নোড রয়েছে যারা কখনোই এতে বিশ্বাস বা অ্যালাইনমেন্ট স্থাপন করবে না (مَن لَّا يُؤْمِنُ بِهِۦ); আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট বিশৃঙ্খলাকারী এন্ট্রপিক ফাসাদকারীদের (بِٱلْمُفْسِدِينَ) সম্পর্কে পরিপূর্ণভাবে অবগত।",
    modern_translation_en: "And among them are those who will establish resonant faith in it (مَن يُؤْمِنُ بِهِۦ), and among them are those who will never establish faith in it (مَن لَّا يُؤْمِنُ بِهِۦ); and your Supreme System Architect possesses complete telemetry of the corrupting, entropic agents (بِٱلْمُفْسِدِينَ).",
    core_meaning_bn: "কুরআনের প্রতি মানুষের দুই ধরনের দৃষ্টিভঙ্গি এবং বিপর্যয় সৃষ্টিকারীদের সম্পর্কে আল্লাহর পরিপূর্ণ জ্ঞান।",
    core_meaning_en: "Divergence of human nodes into resonant adopters versus hardened deniers, perfectly monitored by the Architect.",
    meta_bn: "Bifurcation of Human Receptors & Telemetry of Corruptors",
    meta_en: "Bifurcation of Human Receptors & Telemetry of Corruptors",
    lexicon_modern_notes: "মুফসিদীন (بِٱلْمُفْسِدِينَ - সিস্টেমে বিশৃঙ্খলা ও এন্ট্রপি সৃষ্টিকারী)।"
  },
  41: {
    modern_translation_bn: "আর তারা যদি তোমাকে মিথ্যা প্রতিপন্ন ও ডিনাই করে (وَإِن كَذَّبُوكَ), তবে বলো: ‘আমার জন্য আমার কর্মপ্রবাহ ও তার ফলাফল (لِى عَمَلِى), আর তোমাদের জন্য তোমাদের কর্মকাণ্ড ও তার আউটপুট (وَلَكُمْ عَمَلُكُمْ); আমি যা করি তার দায়ভার থেকে তোমরা সম্পূর্ণ মুক্ত, আর তোমরা যা করো তার দায়ভার থেকেও আমি সম্পূর্ণ মুক্ত!’",
    modern_translation_en: "And if they deny and falsify you (وَإِن كَذَّبُوكَ), say: 'For me is my operational execution (لِى عَمَلِى), and for you is your operational execution (وَلَكُمْ عَمَلُكُمْ); you are completely disassociated from what I execute, and I am completely disassociated from what you execute!'",
    core_meaning_bn: "ব্যক্তিগত কর্মের দায়বদ্ধতা এবং সত্যের আহ্বানে সাড়া না দিলে পারস্পরিক স্বাধীন কাজের নীতি।",
    core_meaning_en: "Strict independence of operational responsibility: zero cross-contamination of ethical accountability between divergent nodes.",
    meta_bn: "Delineation of Operational Responsibility & Moral Independence",
    meta_en: "Delineation of Operational Responsibility & Moral Independence",
    lexicon_modern_notes: "লী ‘আমালী ওয়া লাকুম ‘আমালুকুম (لِى عَمَلِى وَلَكُمْ عَمَلُكُمْ - আমার কর্ম আমার জন্য, তোমাদের কর্ম তোমাদের জন্য)। বারীউন (بَرِيٓـُٔونَ - দায়মুক্ত/বিচ্ছিন্ন)।"
  },
  42: {
    modern_translation_bn: "আর তাদের মধ্যে এমন অনেকেই রয়েছে যারা দৃশ্যত তোমার বাণীর দিকে কান পাতে (مَن يَسْتَمِعُونَ إِلَيْكَ); কিন্তু তুমি কি বধিরদের সত্যের সিগন্যাল শোনাতে পারবে—বিশেষ করে যখন তাদের কগনিটিভ প্রসেসর কোনো বিচারবুদ্ধি প্রয়োগ করতেই পারে না (لَا يَعْقِلُونَ)?",
    modern_translation_en: "And among them are those who ostensibly listen to you (مَن يَسْتَمِعُونَ إِلَيْكَ); but can you cause the deaf to hear the live frequency of truth, when they refuse to utilize their cognitive intellect (لَا يَعْقِلُونَ)?",
    core_meaning_bn: "মনোযোগহীন অসাড় শ্রোতাদের সত্য অনুধাবনে ব্যর্থতা এবং বিচারবুদ্ধিহীন অন্তরের বধিরতা।",
    core_meaning_en: "The futility of broadcasting truth frequencies to sensory receptors whose cognitive processing units are disabled.",
    meta_bn: "Cognitive Sensory Impairment & Processing Inadequacy",
    meta_en: "Cognitive Sensory Impairment & Processing Inadequacy",
    lexicon_modern_notes: "আস-সুম্ম (ٱلصُّمَّ - বধির/সিগন্যাল গ্রহণহীন)। লা ইয়া‘ক্বিলূন (لَا يَعْقِلُونَ - বুদ্ধি প্রয়োগ করে না)।"
  },
  43: {
    modern_translation_bn: "আর তাদের মধ্যে এমনও অনেকে রয়েছে যারা আপাতদৃষ্টিতে তোমার দিকে তাকায় (مَن يَنظُرُ إِلَيْكَ); কিন্তু তুমি কি অন্ধদের সঠিক পথের দিশা দেখাতে পারবে—যখন তাদের অভ্যন্তরীণ অন্তর্দৃষ্টি ও চাক্ষুষ সেন্সর সম্পূর্ণরূপে অকেজো হয়ে গেছে (لَا يُبْصِرُونَ)?",
    modern_translation_en: "And among them are those who look toward you (مَن يَنظُرُ إِلَيْكَ); but can you guide the blind along the optimal trajectory when their internal vision and perceptive sensors are totally devoid of sight (لَا يُبْصِرُونَ)?",
    core_meaning_bn: "চক্ষু থাকা সত্ত্বেও অন্তর্দৃষ্টিহীন মানুষের সত্যের আলো দর্শনে অক্ষমতা।",
    core_meaning_en: "Superficial optical observation contrasted with deep perceptual blindness that incapacitates guidance.",
    meta_bn: "Superficial Optical Observation vs True Internal Vision",
    meta_en: "Superficial Optical Observation vs True Internal Vision",
    lexicon_modern_notes: "আল-‘উময়া (ٱلْعُمْىَ - অন্ধ/দৃষ্টিহীন)। লা ইউবসিরূন (لَا يُبْصِرُونَ - অন্তর্দৃষ্টি দিয়ে দেখে না)।"
  },
  47: {
    modern_translation_bn: "আর প্রতিটি মানবজাতি ও সভ্যতার জন্যই একজন সুনির্দিষ্ট দিকনির্দেশক বার্তাবাহক বা রাসূল (رَسُولٌۭ) রয়েছেন; অতঃপর যখন তাদের রাসূলের বাণী পৌঁছে যায়, তখন তাদের পারস্পরিক বিষয়ে পরম ইনসাফ ও সুবিচারের ভিত্তিতে মীমাংসা করা হয় (قُضِىَ بَيْنَهُم بِٱلْقِسْطِ), এবং তাদের প্রতি বিন্দুমাত্র অবিচার বা জুলুম করা হয় না (وَهُمْ لَا يُظْلَمُونَ)।",
    modern_translation_en: "And for every civilization and community there is a dedicated warning messenger (رَسُولٌۭ); so when their messenger arrives, justice is executed between them with absolute equity (قُضِىَ بَيْنَهُم بِٱلْقِسْطِ), and they are never dealt with unjustly (وَهُمْ لَا يُظْلَمُونَ).",
    core_meaning_bn: "প্রতিটি জাতির জন্য রাসূল প্রেরণের ঐশী ন্যায়নীতি এবং সুবিচারের ভিত্তিতে চূড়ান্ত ফয়সালা।",
    core_meaning_en: "Universal distribution of prophetic warnings to every civilization; judgments executed with unflinching equity without systemic bias.",
    meta_bn: "Universal Distribution of Messengers & Equitable Adjudication",
    meta_en: "Universal Distribution of Messengers & Equitable Adjudication",
    lexicon_modern_notes: "কুল্লি উম্মাতিন রাসূল (لِكُلِّ أُمَّةٍۢ رَّسُولٌۭ - প্রতিটি জাতির জন্য সতর্ককারী দূত)। বিল-ক্বিসত (بِٱلْقِسْطِ - পরম ইনসাফের সাথে)। লা ইউযলামূন (لَا يُظْلَمُونَ - জুলুম করা হবে না)।"
  },
  48: {
    modern_translation_bn: "আর তারা অহংকারভরে চ্যালেঞ্জ করে বলে: ‘যদি তোমরা সত্যবাদী হও তবে এই প্রতিশ্রুত কিয়ামত ও ধ্বংসের ক্র্যাশ কখন সমাগত হবে (مَتَىٰ هَـٰذَا ٱلْوَعْدُ)?’",
    modern_translation_en: "And they defiantly challenge: 'When will this promised catastrophic collapse arrive (مَتَىٰ هَـٰذَا ٱلْوَعْدُ), if you are indeed truthful?'",
    core_meaning_bn: "অবিশ্বাসীদের উপহাসমূলক চ্যালেঞ্জ এবং আযাবের সময় নিয়ে অবাস্তব প্রশ্ন।",
    core_meaning_en: "Mocking skepticism demanding empirical timelines for forecasted terminal events.",
    meta_bn: "Skeptical Demands for Predictive Timelines",
    meta_en: "Skeptical Demands for Predictive Timelines",
    lexicon_modern_notes: "মাতা হাযাল ওয়া‘দ (مَتَىٰ هَـٰذَا ٱلْوَعْدُ - এ প্রতিশ্রুতি কবে বাস্তবায়িত হবে)। সাদিক্বীন (صَـٰدِقِينَ - সত্যবাদী)।"
  },
  50: {
    modern_translation_bn: "বলো: ‘তোমরা কি ভেবে দেখেছ—যদি তাঁর ধ্বংসাত্মক কারেক্টিভ শাস্তি রাতের অন্ধকারে কিংবা দিনের আলোয় আকস্মিকভাবে নেমে আসে (أَتَىٰكُم عَذَابُهُۥ بَيَـٰتًا أَوْ نَهَارًۭا), তবে অপরাধীরা এর কোন উপাদানটিকে এত তড়িঘড়ি করে কার্যকর করতে চাইছে (مَّا يَسْتَعْجِلُ مِنْهُ ٱلْمُجْرِمُونَ)?’",
    modern_translation_en: "Say: 'Have you considered—if His corrective punishment were to strike you abruptly by night or by day (أَتَىٰكُم عَذَابُهُۥ بَيَـٰتًا أَوْ نَهَارًۭا), what portion of it would the criminals seek to hasten so recklessly (مَّا يَسْتَعْجِلُ مِنْهُ ٱلْمُجْرِمُونَ)?'",
    core_meaning_bn: "দিবারাত্রির যেকোনো মুহূর্তে আকস্মিক আযাব আসার সম্ভাব্যতা এবং অপরাধীদের শাস্তি ত্বরান্বিত করার বোকামি।",
    core_meaning_en: "The stochastic suddenness of corrective systemic crashes occurring in diurnal or nocturnal phases, exposing the folly of hastening them.",
    meta_bn: "Stochastic Suddenness of Catastrophic Feedback",
    meta_en: "Stochastic Suddenness of Catastrophic Feedback",
    lexicon_modern_notes: "বায়াতান আও নাহারান (بَيَـٰتًا أَوْ نَهَارًۭا - রাতে বা দিনে আকস্মিক)। ইয়াস্তা‘জিলু (يَسْتَعْجِلُ - তড়িঘড়ি তলব করা)।"
  },
  51: {
    modern_translation_bn: "‘অতঃপর যখন তা সত্যিই বাস্তবায়িত ও পতিত হবে (ثُمَّ إِذَا مَا وَقَعَ), তখন কি তোমরা এতে বিশ্বাস স্থাপন করবে? এখন স্বীকার করছ (ءَآلْـَٔـٰنَ), অথচ ইতিপূর্বে তোমরাই উপহাসভরে একে দ্রুত কার্যকর করার দাবী জানাচ্ছিলে!’",
    modern_translation_en: "'Is it only when it actually transpires and strikes (ثُمَّ إِذَا مَا وَقَعَ) that you will finally believe in it? Now you admit it (ءَآلْـَٔـٰنَ), whereas previously you were impatiently demanding to hasten it!'",
    core_meaning_bn: "শাস্তি নেমে আসার পর অনুশোচনার অকার্যকারিতা এবং পূর্বে তা নিয়ে করা উপহাসের তীব্র তিরস্কার।",
    core_meaning_en: "Futile post-collapse realization: confession at the moment of systemic catastrophe is too late to avert irreversible ruin.",
    meta_bn: "Post-Collapse Confession & Irreversibility of Catastrophe",
    meta_en: "Post-Collapse Confession & Irreversibility of Catastrophe",
    lexicon_modern_notes: "ইযা মা ওয়াক্বা‘আ (إِذَا مَا وَقَعَ - যখন তা কার্যকর হবে)। আল-আ-না (ءَآلْـَٔـٰنَ - এখন এত দেরিতে স্বীকার করছ)।"
  },
  52: {
    modern_translation_bn: "অতঃপর যারা চরম অবিচার ও সিস্টেমিক এন্ট্রপি তৈরি করেছিল তাদের বলা হবে: ‘চিরন্তন শাস্তির স্বাদ গ্রহণ করো (ذُوقُوا۟ عَذَابَ ٱلْخُلْدِ); তোমরা আজীবন যা উপার্জন ও কোডিং করেছিলে—তা ছাড়া অন্য কোনো প্রতিদান কি তোমাদের দেওয়া হচ্ছে (هَلْ تُجْزَوْنَ إِلَّا بِمَا كُنتُمْ تَكْسِبُونَ)?’",
    modern_translation_en: "Then it will be declared to those who committed systemic oppression: 'Experience the perpetual torment of eternal equilibrium loss (ذُوقُوا۟ عَذَابَ ٱلْخُلْدِ); are you requited for anything except that which you continuously accumulated and coded in your lives (هَلْ تُجْزَوْنَ إِلَّا بِمَا كُنتُمْ تَكْسِبُونَ)?'",
    core_meaning_bn: "জালেমদের জন্য চিরস্থায়ী শাস্তি এবং তাদের নিজেদের কৃতকর্মেরই প্রতিফল হওয়ার অমোঘ বিধান।",
    core_meaning_en: "Sentence of eternal containment delivered to unjust nodes, emphasizing that punishment is identical to their own operational harvest.",
    meta_bn: "Sentence of Eternal Containment & Operational Harvest",
    meta_en: "Sentence of Eternal Containment & Operational Harvest",
    lexicon_modern_notes: "আযাবাল খুলদ (عَذَابَ ٱلْخُلْدِ - চিরস্থায়ী শাস্তি)। কুনতুম তাকসিবূন (كُنتُمْ تَكْسِبُونَ - তোমরা যা উপার্জন করতে)।"
  },
  53: {
    modern_translation_bn: "আর তারা তোমার কাছে অনুসন্ধিৎসু হয়ে জানতে চায়: ‘এই পুনরুত্থান ও অডিট কি সত্যিই অকাট্য সত্য (أَحَقٌّ هُوَ)?’ বলো: ‘হ্যাঁ, আমার সুপ্রীম সিস্টেম আর্কিটেক্টের শপথ! নিশ্চয়ই এটি পরম অবজেক্টিভ সত্য (إِنَّهُۥ لَحَقٌّۭ); আর তোমরা কখনোই সিস্টেমের এই প্রাকৃতিক বিধানকে ব্যর্থ বা অতিক্রম করতে পারবে না (وَمَآ أَنتُم بِمُعْجِزِينَ)!’",
    modern_translation_en: "And they ask you for verification: 'Is this cosmic resurrection and audit truly factual (أَحَقٌّ هُوَ)?' Say: 'Yes, by my Supreme System Architect! It is absolute objective truth (إِنَّهُۥ لَحَقٌّۭ); and you can never bypass or escape the deterministic laws of the system (وَمَآ أَنتُم بِمُعْجِزِينَ)!'",
    core_meaning_bn: "কিয়ামতের অকাট্য সত্যতা সম্পর্কে শপথ এবং তা প্রতিরোধে মানুষের চরম অক্ষমতা।",
    core_meaning_en: "Solemn affirmation of the absolute objective reality of resurrection, uncircumventable by human technological evasion.",
    meta_bn: "Inviolable Reality of Resurrection & Impossibility of Evasion",
    meta_en: "Inviolable Reality of Resurrection & Impossibility of Evasion",
    lexicon_modern_notes: "আহাক্কুন হুয়া (أَحَقٌّ هُوَ - এটা কি আসলেই সত্য)। ইন্নাহু লাহাক্ক (إِنَّهُۥ لَحَقٌّۭ - নিশ্চয়ই এটি পরম সত্য)। বি-মু‘জিজীন (بِمُعْجِزِينَ - অকার্যকরকারী নয়)।"
  },
  54: {
    modern_translation_bn: "আর যদি এমন প্রতিটি সত্তার কাছে—যারা সিস্টেমিক ভারসাম্য বিনষ্ট ও অবিচার করেছে (ظَلَمَتْ)—সমগ্র পৃথিবীতে যা কিছু সম্পদ ও শক্তি রয়েছে তার সবকিছু থাকত, তবে সে এই ধ্বংসাত্মক ক্র্যাশ ও শাস্তি থেকে মুক্তি পেতে তার সবকিছুই মুক্তিপণ হিসেবে বিলিয়ে দিত (لَٱفْتَدَتْ بِهِۦ); আর যখন তারা শাস্তি প্রত্যক্ষ করবে তখন তারা তাদের চরম অনুশোচনা ও আত্মগ্লানি গোপন রাখতে চাইবে (وَأَسَرُّوا۟ ٱلنَّدَامَةَ); আর তাদের মাঝে পূর্ণ ইনসাফের সাথে মীমাংসা করা হবে (وَقُضِىَ بَيْنَهُم بِٱلْقِسْطِ), এবং তাদের প্রতি সামান্যতম অবিচার করা হবে না!",
    modern_translation_en: "And if every soul that committed systemic oppression (ظَلَمَتْ) possessed whatever resources exist across the entire terrestrial sphere, it would willingly offer it all as ransom to escape this corrective torment (لَٱفْتَدَتْ بِهِۦ); and they will harbor concealed regret and cognitive shame when they perceive the punishment (وَأَسَرُّوا۟ ٱلنَّدَامَةَ); and adjudication will be executed between them with absolute equity (وَقُضِىَ بَيْنَهُم بِٱلْقِسْطِ), and they will never be wronged!",
    core_meaning_bn: "হিসাব দিবসে সমগ্র পৃথিবীর সম্পদের বিনিময়েও শাস্তি থেকে মুক্তি না পাওয়া এবং অবধারিত সুবিচারের মুখোমুখি হওয়া।",
    core_meaning_en: "Zero ransom value for terrestrial assets at terminal judgment; internal cognitive collapse of remorse before absolute equity.",
    meta_bn: "Zero Ransom Value & Internal Cognitive Remorse",
    meta_en: "Zero Ransom Value & Internal Cognitive Remorse",
    lexicon_modern_notes: "লাফতাদাত বিহী (لَٱفْتَدَتْ بِهِ - সবকিছুর বিনিময়ে মুক্তিপণ দিত)। আসার্ুর নাদामাহ (أَسَرُّوا۟ ٱلنَّدَامَةَ - চরম অনুশোচনা গোপন রাখা)। বিল-ক্বিসত (بِٱلْقِسْطِ - ন্যায়বিচারের সাথে)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 10 Part 1.`);

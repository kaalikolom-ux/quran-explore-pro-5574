const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/18.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  42: {
    modern_translation_bn: "এবং তার সমগ্র উৎপাদন ও কৃষি কাঠামো আকস্মিক বিপর্যয়ে ধ্বংসের মুখে পতিত হলো (وَأُحِيطَ بِثَمَرِهِۦ), তখন সে তাতে যা কিছু মূলধন ও শ্রম বিনিয়োগ করেছিল তার শোকে হাত কচলাতে লাগল (فَأَصْبَحَ يُقَلِّبُ كَفَّيْهِ عَلَىٰ مَآ أَنفَقَ فِيهَا)—যেখানে তার পুরো মাচা ও কাঠামোগত সাপোর্ট সিস্টেম ভেঙে চুরমার হয়ে মাটির সাথে মিশে গিয়েছিল (وَهِىَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا); এবং সে হা-হুতাশ করে বলতে লাগল: ‘হায় আফসোস! আমি যদি আমার সুপ্রীম সিস্টেম আর্কিটেক্টের সাথে কাউকেই শরিক বা অংশীদার না করতাম (يَـٰلَيْتَنِى لَمْ أُشْرِكْ بِرَبِّىٓ أَحَدًۭا)!’",
    modern_translation_en: "And his entire agricultural surplus and enterprise was completely overwhelmed and engulfed (وَأُحِيطَ بِثَمَرِهِۦ); so he began wringing his hands in bitter despair over all the capital and physical energy he had expended upon it (فَأَصْبَحَ يُقَلِّبُ كَفَّيْهِ عَلَىٰ مَآ أَنفَقَ فِيهَا)—while it lay totally ruined, collapsed upon its trellises and infrastructural supports (وَهِىَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا); and he cried out: 'Oh, would that I had never associated any redundant partner with my Supreme System Architect (يَـٰلَيْتَنِى لَمْ أُشْرِكْ بِرَبِّىٓ أَحَدًۭا)!'",
    core_meaning_bn: "অহংকারী পুঁজিপতির ফসলের আকস্মিক বিনাশ, সহায়-সম্বলহীনতার অনুতাপ এবং শিরকের অসারতা উপলব্ধি।",
    core_meaning_en: "Total infrastructural collapse of the capitalist enterprise, inducing terminal remorse over architectural polytheism.",
    meta_bn: "Infrastructural Collapse and Terminal Remorse",
    meta_en: "Infrastructural Collapse and Terminal Remorse",
    lexicon_modern_notes: "উহীত্বা বি-ছামারিহি (وَأُحِيطَ بِثَمَرِهِۦ - তার ফলফসল ও সম্পদ ধ্বংসের মুখে পরিবেষ্টিত হলো)। খাবিয়াতুন ‘আলা ‘উরূশিহা (خَاوِيَةٌ عَلَىٰ عُرُوشِهَا - মাচাসহ সমূলে ধসে পড়া)।"
  },
  46: {
    modern_translation_bn: "ধনসম্পদ ও সন্তানসন্ততি হলো পার্থিব ক্ষণস্থায়ী জৈব জীবনের আকর্ষণীয় বাহ্যিক রূপ ও অলঙ্কার (ٱلْمَالُ وَٱلْبَنُونَ زِينَةُ ٱلْحَيَوٰةِ ٱلدُّنْيَا); কিন্তু মহাজাগতিকভাবে টিকে থাকা স্থায়ী সৎকর্মসমূহ (وَٱلْبَـٰقِيَـٰتُ ٱلصَّـٰلِحَـٰتُ)—তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের কাছে প্রতিদানে বহুগুণ শ্রেষ্ঠ এবং স্থায়ী আশার ক্ষেত্রেও সর্বাধিক উত্তম (خَيْرٌ عِندَ رَبِّكَ ثَوَابًۭا وَخَيْرٌ أَمَلًۭا)!",
    modern_translation_en: "Financial capital and biological progeny are merely transient cosmetic enhancements of the lower terrestrial life (ٱلْمَالُ وَٱلْبَنُونَ زِينَةُ ٱلْحَيَوٰةِ ٱلدُّنْيَا); but the enduring, entropy-resistant constructive deeds (وَٱلْبَـٰقِيَـٰتُ ٱلصَّـٰلِحَـٰتُ)—are infinitely superior with your Supreme System Architect in eternal dividend and far better in grounded expectation (خَيْرٌ عِندَ رَبِّكَ ثَوَابًۭا وَخَيْرٌ أَمَلًۭا)!",
    core_meaning_bn: "পার্থিব সম্পদ ও সন্তানের ক্ষণস্থায়িত্ব বনাম অনন্তকালের জন্য সংরক্ষিত সৎকাজের চিরন্তন প্রতিদান।",
    core_meaning_en: "The transience of material and biological capital contrasted with the invariant thermodynamic return of entropy-resistant constructive enterprise.",
    meta_bn: "Transience of Material Capital vs Invariant Righteousness",
    meta_en: "Transience of Material Capital vs Invariant Righteousness",
    lexicon_modern_notes: "আল-বাক্বিয়াতুস সালিহাত (وَٱلْبَـٰقِيَـٰتُ ٱلصَّـٰلِحَـٰتُ - অবিনশ্বর ও চিরস্থায়ী সুষম পুণ্যকর্মসমূহ)। ছাওয়াবা (ثَوَابًۭا - পরম প্রতিদান/ডিভিডেন্ড)।"
  },
  47: {
    modern_translation_bn: "আর যেদিন আমরা বিশাল পর্বতমালাকে টেকটোনিক স্থানচ্যুতি ঘটিয়ে সঞ্চালিত ও অপসারিত করব (وَيَوْمَ نُسَيِّرُ ٱلْجِبَالَ), এবং তুমি এই পৃথিবীকে এক উন্মুক্ত ও আবরণহীন মসৃণ সমতল দেখতে পাবে (وَتَرَى ٱلْأَرْضَ بَارِزَةًۭ), আর আমরা তাদের সকল সৃষ্টিকে কেন্দ্রীভূত করব—তাদের একজনকেও আমরা তথ্যতালিকা থেকে বাদ দেব না (وَحَشَرْنَـٰهُمْ فَلَمْ نُغَادِرْ مِنْهُمْ أَحَدًۭا)!",
    modern_translation_en: "And on the Day when We mobilize and set the tectonic mountain chains into dynamic displacement (وَيَوْمَ نُسَيِّرُ ٱلْجِبَالَ), and you will witness the terrestrial ground bare, stripped, and exposed (وَتَرَى ٱلْأَرْضَ بَارِزَةًۭ), and We assemble all conscious entities—leaving not a single individual unaccounted for in Our registry (وَحَشَرْنَـٰهُمْ فَلَمْ نُغَادِرْ مِنْهُمْ أَحَدًۭا)!",
    core_meaning_bn: "কিয়ামতের দিনে পর্বতমালার অপসারণ, উন্মুক্ত সমতল ভূমি এবং সকল মানুষের পুঙ্খানুপুঙ্খ একত্রীকরণ।",
    core_meaning_en: "Tectonic orogenic mobilization, lithospheric unmasking, and universal data reconstitution leaving zero unindexed nodes.",
    meta_bn: "Tectonic Orogenic Mobilization and Universal Assembling",
    meta_en: "Tectonic Orogenic Mobilization and Universal Assembling",
    lexicon_modern_notes: "নুসাইয়িরুল জিবাল (نُسَيِّرُ ٱلْجِبَالَ - পর্বতমালাকে সঞ্চালিত ও বিচূর্ণ করব)। বারিজাহ (بَارِزَةًۭ - উন্মুক্ত ও দৃশ্যমান সমতল)। লাম নুগাদির (فَلَمْ نُغَادِرْ - কাউকে বাদ দেব না)।"
  },
  48: {
    modern_translation_bn: "এবং তাদের সকলকে সারিবদ্ধ অ্যারে আকারে তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের দরবারে হাজির করা হবে (وَعُرِضُوا۟ عَلَىٰ رَبِّكَ صَفًّۭا); ঘোষণা করা হবে: ‘তোমরা নিশ্চয়ই আমাদের কাছে এককভাবে ফিরে এসেছ যেমনটি আমরা তোমাদের প্রথমবার সূচনাকালে সৃষ্টি করেছিলাম (كَمَا خَلَقْنَـٰكُمْ أَوَّلَ مَرَّةٍۭ); অথচ তোমরা দাবি করেছিলে যে আমরা তোমাদের জন্য কোনো নির্ধারিত পুনর্মিলন ক্ষণ স্থাপন করব না (بَلْ زَعَمْتُمْ أَلَّن نَّجْعَلَ لَكُم مَّوْعِدًۭا)!’",
    modern_translation_en: "And they will all be presented in synchronized, linear array formation before your Supreme System Architect (وَعُرِضُوا۟ عَلَىٰ رَبِّكَ صَفًّۭا); it will be proclaimed: 'You have indeed returned unto Us stripped of all baggage, exactly as We originated you the first time (كَمَا خَلَقْنَـٰكُمْ أَوَّلَ مَرَّةٍۭ); yet you stubbornly asserted that We had never established an invariant rendezvous appointment for you (بَلْ زَعَمْتُمْ أَلَّن نَّجْعَلَ لَكُم مَّوْعِدًۭا)!'",
    core_meaning_bn: "আল্লাহর সামনে সারিবদ্ধভাবে মানুষের উপস্থিতি এবং প্রথম সৃষ্টির মতোই নিঃস্ব অবস্থায় প্রত্যাবর্তনের সত্যতা।",
    core_meaning_en: "Arrayed presentation before the Supreme Core, verifying primary creation parameters and fulfilling the forecasted temporal rendezvous.",
    meta_bn: "Arrayed Presentation and Primary Creation Verification",
    meta_en: "Arrayed Presentation and Primary Creation Verification",
    lexicon_modern_notes: "সাফ্ফা (صَفًّۭا - সুবিন্যস্ত সারিবদ্ধ অ্যারে)। আওওয়ালা মাররাহ (أَوَّلَ مَرَّةٍۭ - প্রথম সৃষ্টির অবিকল অবস্থা)। মাও‘ইদা (مَّوْعِدًۭا - নির্ধারিত চূড়ান্ত ক্ষণ/অ্যাপয়েন্টমেন্ট)।"
  },
  49: {
    modern_translation_bn: "এবং সকল কর্মের মাস্টার ডেটাবেজ ও খাতা উন্মুক্ত করে সামনে রাখা হবে (وَوُضِعَ ٱلْكِتَـٰبُ); তখন তুমি অপরাধী ও বিভ্রান্তদের দেখতে পাবে তাতে লিপিবদ্ধ তথ্যাদির কারণে চরম শঙ্কিত ও আতঙ্কিত (فَتَرَى ٱلْمُجْرِمِينَ مُشْفِقِينَ مِمَّا فِيهِ); এবং তারা আর্তনাদ করে বলবে: ‘হায় ধ্বংস আমাদের! এটি কেমন নির্ভুল ডিজিটাল রেজিস্ট্রি ও কিতাব—যা কোনো ক্ষুদ্রাতিক্ষুদ্র ডেটাবিন্দু বা কোনো বৃহৎ কর্মকাণ্ডকেই গণনা ছাড়া বাদ দেয়নি (لَا يُغَادِرُ صَغِيرَةًۭ وَلَا كَبِيرَةً إِلَّآ أَحْصَىٰهَا)!’ আর তারা তাদের অতীত জীবনের যাবতীয় কর্মকাণ্ডকে সেখানে সরাসরি উপস্থিত ও দৃশ্যমান দেখতে পাবে (وَوَجَدُوا۟ مَا عَمِلُوا۟ حَاضِرًۭا); আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট কারো প্রতি সামান্যতম অন্যায় বা অবিচার করেন না (وَلَا يَظْلِمُ رَبُّكَ أَحَدًۭا)!",
    modern_translation_en: "And the Master Computational Ledger will be unsealed and deployed (وَوُضِعَ ٱلْكِتَـٰبُ); and you will behold the habitual transgressors terrified of what is encoded within it (فَتَرَى ٱلْمُجْرِمِينَ مُشْفِقِينَ مِمَّا فِيهِ); they will cry out: 'Woe to us! What manner of invariant record is this—that omits not a microscopic infraction nor a macroscopic enterprise except that it has computed and indexed it (لَا يُغَادِرُ صَغِيرَةًۭ وَلَا كَبِيرَةً إِلَّآ أَحْصَىٰهَا)!' And they shall discover everything they ever executed manifest before them in real time (وَوَجَدُوا۟ مَا عَمِلُوا۟ حَاضِرًۭا); and your Supreme System Architect does not inflict the slightest injustice upon any node (وَلَا يَظْلِمُ رَبُّكَ أَحَدًۭا)!",
    core_meaning_bn: "আমলনামার নিখুঁত হিসাব: ছোট-বড় কোনো কাজই বাদ না থাকা এবং স্বচক্ষে অতীত কর্ম প্রত্যক্ষ করা।",
    core_meaning_en: "Unsealing the immutable ledger of human enterprise: comprehensive quantum informational storage recording every microscopic behavioral vector without distortion.",
    meta_bn: "The Immutable Quantum Ledger of Human Enterprise",
    meta_en: "The Immutable Quantum Ledger of Human Enterprise",
    lexicon_modern_notes: "উদি‘আল কিতাব (وَوُضِعَ ٱلْكِتَـٰبُ - আমলনামার ডেটাবেজ উন্মুক্ত হলো)। সাগীরাতান ওয়া লা কাবিরাহ (صَغِيرَةًۭ وَلَا كَبِيرَةً - ক্ষুদ্র বা বৃহৎ কোনো কর্মকাণ্ড)। হাদ্বিরা (حَاضِرًۭا - প্রত্যক্ষভাবে উপস্থিত)।"
  },
  51: {
    modern_translation_bn: "আমরা মহাজাগতিক আসমানসমূহ ও পৃথিবীর সৃষ্টিপ্রক্রিয়ার সময় এদের কাউকেই সাক্ষী হিসেবে উপস্থিত রাখিনি (مَّآ أَشْهَدتُّهُمْ خَلْقَ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ), এবং না তাদের নিজেদের সৃষ্টিপ্রক্রিয়ার সময় তাদের অন্তর্ভুক্ত করা হয়েছিল (وَلَا خَلْقَ أَنفُسِهِمْ); আর বিভ্রান্তকারী ও পথভ্রষ্টকারী শক্তিগুলোকে আমি কখনোই আমার সিস্টেমের সহযোগী বা চালিকাশক্তি হিসেবে গ্রহণ করি না (وَمَا كُنتُ مُتَّخِذَ ٱلْمُضِلِّينَ عَضُدًۭا)!",
    modern_translation_en: "I did not make them witnesses to the fundamental synthesis of the celestial dimensions and the terrestrial earth (مَّآ أَشْهَدتُّهُمْ خَلْقَ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ), nor to the architectural generation of their own selves (وَلَا خَلْقَ أَنفُسِهِمْ); nor would I ever adopt systemic misdirectors and entropic agents as operational assistants (وَمَا كُنتُ مُتَّخِذَ ٱلْمُضِلِّينَ عَضُدًۭا)!",
    core_meaning_bn: "সৃষ্টিজগতে কোনো সাহায্যকারীর প্রয়োজন না থাকা এবং শয়তান বা পথভ্রষ্টদের কোনো কর্তৃত্বের অংশ না হওয়া।",
    core_meaning_en: "Absolute creative autonomy of the Supreme Architect: zero participatory agency granted to misdirecting entities in the engineering of reality.",
    meta_bn: "Absolute Creative Autonomy and Zero Systemic Co-Design",
    meta_en: "Absolute Creative Autonomy and Zero Systemic Co-Design",
    lexicon_modern_notes: "মা আশহাদতুহুম (مَّآ أَشْهَدتُّهُمْ - তাদের আমি সাক্ষী করিনি)। আল-মুদ্বিল্লীন (ٱلْمُضِلِّينَ - পথভ্রষ্টকারী শক্তি)। ‘আদুদা (عَضُدًۭا - সহকারী বা বলদানকারী সহযোগী)।"
  },
  52: {
    modern_translation_bn: "আর যেদিন সুপ্রীম আর্কিটেক্ট ঘোষণা করবেন: ‘তোমরা ডাকো আমার সেই তথাকথিত শরিক ও অংশীদারদের—যাদের তোমরা আমার সমকক্ষ দাবি করতে (نَادُوا۟ شُرَكَآءِىَ ٱلَّذِينَ زَعَمْتُمْ)!’ তখন তারা সাহায্যের জন্য তাদের আহ্বান করবে, কিন্তু তারা এদের আহ্বানে কোনো সাড়াই দেবে না (فَدَعَوْهُمْ فَلَمْ يَسْتَجِيبُوا۟ لَهُمْ); এবং আমরা তাদের উভয়ের মাঝখানে এক চরম শূন্যতা ও ধ্বংসাত্মক ব্ল্যাকহোল প্রাচীর স্থাপন করে দেব (وَجَعَلْنَا بَيْنَهُم مَّوْبِقًۭا)!",
    modern_translation_en: "And on the Day He will command: 'Summon My alleged partners whom you falsely claimed possessed divine parity (نَادُوا۟ شُرَكَآءِىَ ٱلَّذِينَ زَعَمْتُمْ)!' Thereupon they will invoke them, but they will yield zero response or acoustic transmission (فَدَعَوْهُمْ فَلَمْ يَسْتَجِيبُوا۟ لَهُمْ); and We will establish between them a fatal chasm of destruction and mutual disconnection (وَجَعَلْنَا بَيْنَهُم مَّوْبِقًۭا)!",
    core_meaning_bn: "হাশরের দিনে মিথ্যা উপাস্যদের সাহায্যের অক্ষমতা এবং তাদের মাঝে ধ্বংসের দুর্ভেদ্য প্রাচীর নির্মাণ।",
    core_meaning_en: "Null transmission from false ontological constructs, separated from their devotees by a fatal entropic barrier.",
    meta_bn: "Null Transmission from False Constructs",
    meta_en: "Null Transmission from False Constructs",
    lexicon_modern_notes: "শুরাকা’ইয়া (شُرَكَآءِىَ - তথাকথিত অংশীদারগণ)। মাওবিক্বা (مَّوْبِقًۭا - ধ্বংসের অতল গহ্বর/দুর্ভেদ্য বিচ্ছেদ রেখা)।"
  },
  53: {
    modern_translation_bn: "আর চরম অপরাধীরা মহাপ্রলয়ংকারী অগ্নিকুণ্ডকে প্রত্যক্ষ করবে (وَرَءَا ٱلْمُجْرِمُونَ ٱلنَّارَ), এবং তারা স্পষ্ট বুঝতে পারবে যে তারা নিশ্চিতভাবে এর মধ্যে নিপতিত হতে যাচ্ছে (فَظَنُّوٓا۟ أَنَّهُم مُّوَاقِعُوهَا); আর তারা তা থেকে নিষ্ক্রান্ত হওয়ার কোনো বিকল্প উপায় বা পথ খুঁজে পাবে না (وَلَمْ يَجِدُوا۟ عَنْهَا مَصْرِفًۭا)!",
    modern_translation_en: "And the habitual transgressors will visually behold the roaring inferno (وَرَءَا ٱلْمُجْرِمُونَ ٱلنَّارَ), and realize with certainty that they are inexorably plunging into it (فَظَنُّوٓا۟ أَنَّهُم مُّوَاقِعُوهَا); finding zero deflection vector or avenue of escape away from it (وَلَمْ يَجِدُوا۟ عَنْهَا مَصْرِفًۭا)!",
    core_meaning_bn: "জাহান্নামের আগুন দেখে পাপীদের নিশ্চিত পতনের আতঙ্ক এবং কোনো মুক্তির উপায় না থাকা।",
    core_meaning_en: "Direct visual registration of the retributive inferno and the realization of inescapable thermodynamic collapse.",
    meta_bn: "Direct Visual Registration and Inescapable Collapse",
    meta_en: "Direct Visual Registration and Inescapable Collapse",
    lexicon_modern_notes: "মুওয়াক্বি‘উহা (مُّوَاقِعُوهَا - নিশ্চিতভাবে তাতে পতিত হতে যাচ্ছে)। মাসরিফা (مَصْرِفًۭا - বাঁচার পথ বা পালানোর উপায়)।"
  },
  54: {
    modern_translation_bn: "আর আমরা অবশ্যই এই মহা-কুরআনে মানবজাতির জন্য প্রতিটি বাস্তব নীতি ও বৈজ্ঞানিক উপমা বিভিন্ন আঙ্গিকে সুস্পষ্টভাবে ব্যাখ্যা করেছি (وَلَقَدْ صَرَّفْنَا فِى هَـٰذَا ٱلْقُرْءَانِ لِلنَّاسِ مِن كُلِّ مَثَلٍۢ); অথচ মানুষ স্বভাবগতভাবে সমস্ত সৃষ্টির মধ্যে সর্বাধিক তর্কপ্রবণ ও বিতর্ককামী সত্তা (وَكَانَ ٱلْإِنسَـٰنُ أَكْثَرَ شَىْءٍۢ جَدَلًۭا)!",
    modern_translation_en: "And We have certainly expounded in this Universal Discourse and Quran every conceivable systemic model and truth for humanity (وَلَقَدْ صَرَّفْنَا فِى هَـٰذَا ٱلْقُرْءَانِ لِلنَّاسِ مِن كُلِّ مَثَلٍۢ); yet the conscious human agent remains, more than any entity in existence, perpetually contentious and argumentative (وَكَانَ ٱلْإِنسَـٰنُ أَكْثَرَ شَىْءٍۢ جَدَلًۭا)!",
    core_meaning_bn: "কুরআনে প্রতিটি বিষয়ের বহুমুখী ব্যাখ্যা প্রদান সত্ত্বেও মানুষের জন্মগত তর্কপ্রবণতা।",
    core_meaning_en: "Comprehensive ontological modeling in the Quran contrasted with humanity's chronic cognitive drive toward contentious rationalization.",
    meta_bn: "Comprehensive Ontological Modeling and Chronic Contentiousness",
    meta_en: "Comprehensive Ontological Modeling and Chronic Contentiousness",
    lexicon_modern_notes: "সাররাফনা (صَرَّفْنَا - আমরা বিভিন্ন উপায়ে বিশদ ব্যাখ্যা করেছি)। জাদালা (جَدَلًۭا - তর্ক, বিবাদ ও কুযুক্তি)।"
  },
  55: {
    modern_translation_bn: "আর মানুষের কাছে যখন সুস্পষ্ট হেদায়াত ও জীবন-বিধান উপস্থিত হয়েছিল, তখন তাদের ঈমান আনতে এবং তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের কাছে ক্ষমা প্রার্থনা করতে কেবল এই জিদই বাধা দিয়েছিল—যে তাদের ওপর অতীত জাতিসমূহের ধ্বংসের চিরাচরিত প্রাকৃতিক আইন কার্যকর হোক (أَن تَأْتِيَهُمْ سُنَّةُ ٱلْأَوَّلِينَ), অথবা তাদের সম্মুখে সরাসরি চাক্ষুষ শাস্তি উপস্থিত হোক (أَوْ يَأْتِيَهُمُ ٱلْعَذَابُ قُبُلًۭا)!",
    modern_translation_en: "And nothing prevented conscious people from synchronizing faith and seeking forgiveness from their Supreme System Architect when guidance arrived—except their stubborn demand that the invariant historical annihilation of past civilizations befall them (أَن تَأْتِيَهُمْ سُنَّةُ ٱلْأَوَّلِينَ), or that the direct systemic retribution confront them face to face (أَوْ يَأْتِيَهُمُ ٱلْعَذَابُ قُبُلًۭا)!",
    core_meaning_bn: "হিদায়াত পাওয়ার পরও অতীত ধ্বংসপ্রাপ্ত জাতিদের মতো প্রত্যক্ষ আযাব দেখার দাবি করে ঈমান বিলম্বিত করা।",
    core_meaning_en: "Irrational empiricism: refusing ethical alignment until catastrophic physical destruction physically materializes before their eyes.",
    meta_bn: "Irrational Empiricism and Historical Catastrophe Demands",
    meta_en: "Irrational Empiricism and Historical Catastrophe Demands",
    lexicon_modern_notes: "সুন্নাতুল আওয়ালীন (سُنَّةُ ٱلْأَوَّلِينَ - পূর্ববর্তীদের ক্ষেত্রে কার্যকর ধ্বংসের নিয়ম)। ক্বুবালা (قُبُلًۭا - সরাসরি চাক্ষুষ সম্মুখে)।"
  },
  57: {
    modern_translation_bn: "আর সেই ব্যক্তির চেয়ে বড় সীমালঙ্ঘনকারী আর কে হতে পারে—যাকে তার সুপ্রীম সিস্টেম আর্কিটেক্টের সুস্পষ্ট বৈজ্ঞানিক নিদর্শনাবলীর মাধ্যমে স্মরণ করিয়ে দেওয়া হয়েছিল, অথচ সে তা থেকে ঔদ্ধত্যের সাথে মুখ ফিরিয়ে নিল (فَأَعْرَضَ عَنْهَا), এবং বিস্মৃত হলো যা কিছু তার হস্তদ্বয় অতীতে অগ্রবর্তী করেছিল (وَنَسِىَ مَا قَدَّمَتْ يَدَاهُ); নিশ্চয়ই আমরা তাদের মনন ও প্রসেসরের ওপর দুর্ভেদ্য পর্দা স্থাপন করে দিয়েছি যাতে তারা তা অনুধাবন করতে না পারে (إِنَّا جَعَلْنَا عَلَىٰ قُلُوبِهِمْ أَكِنَّةً أَن يَفْقَهُوهُ), এবং তাদের শ্রবণযন্ত্রে ভারী বধিরতা সৃষ্টি করেছি (وَفِىٓ ءَاذَانِهِمْ وَقْرًۭا); আর তুমি যদি তাদের হেদায়াতের দিকে আহ্বানও করো, তবুও তারা কখনোই আর সরল পথের দিশা পাবে না (وَإِن تَدْعُهُمْ إِلَى ٱلْهُدَىٰ فَلَن يَهْتَدُوٓا۟ إِذًا أَبَدًۭا)!",
    modern_translation_en: "And who is more unjust than the one who is reminded of the empirical signs of their Supreme System Architect, yet turns away in aversion (فَأَعْرَضَ عَنْهَا), forgetting what his own hands have accumulated and coded (وَنَسِىَ مَا قَدَّمَتْ يَدَاهُ); verily We have cast over their cognitive processors impermeable veils preventing them from comprehending it (إِنَّا جَعَلْنَا عَلَىٰ قُلُوبِهِمْ أَكِنَّةً أَن يَفْقَهُوهُ), and placed within their acoustic receptors heavy sensory attenuation (وَفِىٓ ءَاذَانِهِمْ وَقْرًۭا); and even if you invite them to optimal guidance, they will never be guided toward harmonic alignment (وَإِن تَدْعُهُمْ إِلَى ٱلْهُدَىٰ فَلَن يَهْتَدُوٓا۟ إِذًا أَبَدًۭا)!",
    core_meaning_bn: "আল্লাহর নিদর্শন উপেক্ষা করার চরম শাস্তি: অন্তরে মোহর লেগে যাওয়া এবং শ্রবণ ও বোধশক্তি রহিত হওয়া।",
    core_meaning_en: "The deterministic cognitive consequence of persistent truth rejection: neuro-intellectual calcification and acoustic desensitization.",
    meta_bn: "Neuro-Intellectual Calcification and Sensory Attenuation",
    meta_en: "Neuro-Intellectual Calcification and Sensory Attenuation",
    lexicon_modern_notes: "আকিন্নাহ (أَكِنَّةً - অন্তরের ওপর দুর্ভেদ্য পর্দা/কগনিটিভ ব্লকেজ)। ওয়াক্বরা (وَقْرًۭا - কানের বধিরতা)।"
  },
  58: {
    modern_translation_bn: "আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট হলেন পরম ক্ষমাশীল ও অসীম রহমতের আধার (وَرَبُّكَ ٱلْغَفُورُ ذُو ٱلرَّحْمَةِ); তারা যা অর্জন করেছে তার জন্য যদি তিনি তাদের তাৎক্ষণিকভাবে পাকড়াও করতেন, তবে তিনি অবশ্যই তাদের জন্য শাস্তি ত্বরান্বিত করতেন (لَّعَجَّلَ لَهُمُ ٱلْعَذَابَ); বরং তাদের জন্য নির্ধারিত রয়েছে একটি চূড়ান্ত সমন্বিত ক্ষণ—যার হাত থেকে বাঁচার কোনো আশ্রয়স্থল তারা কখনোই খুঁজে পাবে না (بَل لَّهُم مَّوْعِدٌۭ لَّن يَجِدُوا۟ مِن دُونِهِۦ مَوْئِلًۭا)!",
    modern_translation_en: "And your Supreme System Architect is the Invariant Forgiver, Possessor of Infinite Restorative Mercy (وَرَبُّكَ ٱلْغَفُورُ ذُو ٱلرَّحْمَةِ); had He held them instantaneously accountable for what entropy they produced, He would have accelerated catastrophic retribution upon them (لَّعَجَّلَ لَهُمُ ٱلْعَذَابَ); instead, they possess an invariant predetermined temporal threshold—beyond which they will find zero refuge or bypass (بَل لَّهُم مَّوْعِدٌۭ لَّن يَجِدُوا۟ مِن دُونِهِۦ مَوْئِلًۭا)!",
    core_meaning_bn: "আল্লাহর পরম দয়া ও ক্ষমার কারণে তাৎক্ষণিক শাস্তি না দিয়ে নির্ধারিত সময়সীমা পর্যন্ত অবকাশ দেওয়া।",
    core_meaning_en: "Divine forbearance buffering immediate punitive execution, deferring settlement to an immutable temporal horizon.",
    meta_bn: "Temporal Buffering and Immutable Settlement Horizon",
    meta_en: "Temporal Buffering and Immutable Settlement Horizon",
    lexicon_modern_notes: "যুর্-রাহমাহ (ذُو ٱلرَّحْمَةِ - পরম রহমতের অধিকারী)। মাও’ইলা (مَوْئِلًۭا - নিরাপদ আশ্রয়স্থল/পলায়নের স্থান)।"
  },
  59: {
    modern_translation_bn: "আর এই সমস্ত ঐতিহাসিক নগরী ও সভ্যতাগুলোকে আমরা ধ্বংস করেছিলাম—যখন তারা সীমাহীন অন্যায় ও জুলুমের পরাকাষ্ঠা প্রদর্শন করেছিল (وَتِلْكَ ٱلْقُرَىٰٓ أَهْلَكْنَـٰهُمْ لَمَّا ظَلَمُوا۟); এবং আমরা তাদের ধ্বংসের জন্য একটি সুনির্দিষ্ট বৈজ্ঞানিক সময়কাল ও ডেডলাইন নির্ধারণ করে রেখেছিলাম (وَجَعَلْنَا لِمَهْلِكِهِم مَّوْعِدًۭا)!",
    modern_translation_en: "And those historical civilizations and cities We terminated when they entrenched themselves in systematic oppression and systemic corruption (وَتِلْكَ ٱلْقُرَىٰٓ أَهْلَكْنَـٰهُمْ لَمَّا ظَلَمُوا۟); and We had engineered for their collapse an invariant mathematical deadline (وَجَعَلْنَا لِمَهْلِكِهِم مَّوْعِدًۭا)!",
    core_meaning_bn: "অত্যাচারের কারণে অতীতের নগরী ধ্বংসের অমোঘ প্রাকৃতিক নিয়ম এবং প্রতিটি ধ্বংসের সুনির্দিষ্ট ডেডলাইন।",
    core_meaning_en: "Historical civilizational collapse under ethical entropy, executed according to predetermined temporal deadlines.",
    meta_bn: "Predetermined Deadlines for Civilizational Purge",
    meta_en: "Predetermined Deadlines for Civilizational Purge",
    lexicon_modern_notes: "লাম্মা জালামূ (لَمَّا ظَلَمُوا۟ - যখন তারা সীমালঙ্ঘন ও অবিচার করেছিল)। লি-মাহলিকিহিম মাও‘ইদা (لِمَهْلِكِهِم مَّوْعِدًۭا - তাদের ধ্বংসের জন্য নির্ধারিত ক্ষণ)।"
  },
  60: {
    modern_translation_bn: "আর স্মরণ করো, যখন মূসা তার তরুণ সহচরকে বলেছিল: ‘আমি আমার অভিযাত্রা কিছুতেই থামাব না—যতক্ষণ না আমি দুই সমুদ্রের মোহনা ও সংযোগস্থলে উপনীত হচ্ছি (حَتَّىٰٓ أَبْلُغَ مَجْمَعَ ٱلْبَحْرَيْنِ), অথবা আমি দীর্ঘ যুগ ধরে ক্রমাগত অন্বেষণে পথ চলতে থাকব (أَوْ أَمْضِىَ حُقُبًۭا)!’",
    modern_translation_en: "And recall when Moses declared to his young expedition companion: 'I will not cease my relentless journey until I reach the junction where the two vast seas converge (حَتَّىٰٓ أَبْلُغَ مَجْمَعَ ٱلْبَحْرَيْنِ), even if I must traverse unmeasured temporal epochs (أَوْ أَمْضِىَ حُقُبًۭا)!'",
    core_meaning_bn: "জ্ঞান অন্বেষণে মূসা (আ.)-এর অদম্য সংকল্প: দুই সাগরের মিলনস্থলে পৌঁছার দীর্ঘ যাত্রা।",
    core_meaning_en: "Uncompromising epistemological expedition: the relentless pursuit of high-dimensional knowledge targeting the marine hydrodynamic convergence.",
    meta_bn: "Relentless Pursuit of Knowledge at Hydrodynamic Convergence",
    meta_en: "Relentless Pursuit of Knowledge at Hydrodynamic Convergence",
    lexicon_modern_notes: "মাজমা‘আল বাহরাইন (مَجْمَعَ ٱلْبَحْرَيْنِ - দুই সমুদ্রের মিলনস্থল/লবণাক্ত ও মিষ্টি পানির কনভার্জেন্স জোন)। হুক্বুবা (حُقُبًۭا - দীর্ঘ যুগ/বহু শতাব্দী)।"
  },
  61: {
    modern_translation_bn: "অতঃপর যখন তারা উভয়ে সেই দুই সমুদ্রের সংযোগস্থলে পৌঁছাল, তখন তারা তাদের সাথে থাকা মাছটির জৈবিক উপস্থিতি বিস্মৃত হলো (نَسِيَا حُوتَهُمَا); আর সেটি অলৌকিকভাবে জীবিত হয়ে সমুদ্রে সুড়ঙ্গের মতো পথ কেটে সাঁতরে চলে গেল (فَٱتَّخَذَ سَبِيلَهُۥ فِى ٱلْبَحْرِ سَرَبًۭا)!",
    modern_translation_en: "So when they reached the coordinates where the two bodies of water converged, they forgot their fish (نَسِيَا حُوتَهُمَا); and it miraculously reactivated, burrowing its trajectory into the deep sea like a submerged, fluidic tunnel (فَٱتَّخَذَ سَبِيلَهُۥ فِى ٱلْبَحْرِ سَرَبًۭا)!",
    core_meaning_bn: "দুই সাগরের মোহনায় মৃত মাছের প্রাণ ফিরে পেয়ে সমুদ্রে সুড়ঙ্গের মতো পথ তৈরি করে চলে যাওয়ার অলৌকিক বৈজ্ঞানিক ঘটনা।",
    core_meaning_en: "Biological reactivation of the preserved specimen and fluidic hydrodynamic tunneling into the oceanic substrate.",
    meta_bn: "Biological Reactivation and Hydrodynamic Tunneling",
    meta_en: "Biological Reactivation and Hydrodynamic Tunneling",
    lexicon_modern_notes: "হূত (حُوتَ - সামুদ্রিক মাছ)। সারাবা (سَرَبًۭا - সুড়ঙ্গ সদৃশ ফাঁপা জলপথ)।"
  },
  62: {
    modern_translation_bn: "যখন তারা সেই নির্দিষ্ট স্থানাঙ্ক অতিক্রম করে আরও এগিয়ে গেল, তখন মূসা তার সঙ্গীকে বলল: ‘আমাদের সকালের খাবার নিয়ে এসো (ءَاتِنَا غَدَآءَنَا); নিশ্চয়ই আমাদের এই ক্লান্তিকর দীর্ঘ সফরে আমরা চরম শারীরিক অবসাদ ও ক্লান্তির সম্মুখীন হয়েছি (لَقَدْ لَقِينَا مِن سَفَرِنَا هَـٰذَا نَصَبًۭا)!’",
    modern_translation_en: "When they had advanced beyond that coordinate, Moses said to his companion: 'Bring forth our morning nourishment (ءَاتِنَا غَدَآءَنَا); we have certainly encountered in this journey of ours intense thermodynamic exhaustion and physical fatigue (لَقَدْ لَقِينَا مِن سَفَرِنَا هَـٰذَا نَصَبًۭا)!'",
    core_meaning_bn: "সফরকালে স্বাভাবিক মানবিক ক্ষুধা ও ক্লান্তি প্রকাশ এবং খাদ্য গ্রহণের প্রয়োজনীয়তা।",
    core_meaning_en: "Thermodynamic energy depletion signaling metabolic requirements following prolonged physical travel beyond the target coordinate.",
    meta_bn: "Metabolic Depletion and Post-Target Sensory Alert",
    meta_en: "Metabolic Depletion and Post-Target Sensory Alert",
    lexicon_modern_notes: "গাদ্বা’আনা (غَدَآءَنَا - সকালের প্রাতরাশ/খাদ্য)। নাসাবা (نَصَبًۭا - শারীরিক ক্লান্তি ও শক্তির অবক্ষয়)।"
  },
  63: {
    modern_translation_bn: "সঙ্গীটি বলল: ‘আপনি কি লক্ষ্য করেছেন—যখন আমরা সেই বিশালাকার পাথুরে শিলাখণ্ডের কাছে বিশ্রাম নেওয়ার জন্য আশ্রয় নিয়েছিলাম (إِذْ أَوَيْنَآ إِلَى ٱلصَّخْرَةِ), তখন আমি সেই মাছটির কথা সম্পূর্ণ ভুলে গিয়েছিলাম; আর বিশৃঙ্খলা সৃষ্টিকারী শয়তানের এন্ট্রপিক হস্তক্ষেপ ছাড়া আর কেউই আমাকে তা স্মরণ করা থেকে বিস্মৃত করেনি (وَمَآ أَنسَىٰنِيهُ إِلَّا ٱلشَّيْطَـٰنُ); আর সেই মাছটি এক পরম বিস্ময়কর উপায়ে সমুদ্রে নিজের পথ বানিয়ে নেমে গিয়েছিল (وَٱتَّخَذَ سَبِيلَهُۥ فِى ٱلْبَحْرِ عَجَبًۭا)!’",
    modern_translation_en: "The companion responded: 'Did you perceive that when we took shelter against the lithic rock (إِذْ أَوَيْنَآ إِلَى ٱلصَّخْرَةِ), I completely lost awareness of the fish; and none caused me to forget to register it except the entropic interference of Shaytan; and it carved its path through the sea in an astounding, anomalous manner (وَٱتَّخَذَ سَبِيلَهُۥ فِى ٱلْبَحْرِ عَجَبًۭا)!'",
    core_meaning_bn: "পাথরের পাশে মাছের হারিয়ে যাওয়ার বিস্ময়কর ঘটনা এবং শয়তানের ভুলে দেওয়ার মনস্তাত্ত্বিক প্রভাব।",
    core_meaning_en: "Cognitive lapse attributed to entropic noise (Shaytan) coinciding with the anomalous biological departure of the fish into the marine boundary.",
    meta_bn: "Cognitive Lapse and Anomalous Marine Trajectory",
    meta_en: "Cognitive Lapse and Anomalous Marine Trajectory",
    lexicon_modern_notes: "আস-সাখরাহ (ٱلصَّخْرَةِ - সুবিশাল পাথুরে শিলাখণ্ড)। ‘আজাবা (عَجَبًۭا - পরম বিস্ময়কর প্রাকৃতিক আচরণ)।"
  },
  64: {
    modern_translation_bn: "মূসা বলল: ‘সেটিই তো ছিল সেই প্রকৃত স্থানাঙ্ক যা আমরা এতদিন সন্ধান করছিলাম (ذَٰلِكَ مَا كُنَّا نَبْغِ)!’ অতএব তারা উভয়ে নিজেদের পদচিহ্ন পুঙ্খানুপুঙ্খভাবে অনুসরণ করে পুনরায় পেছনে ফিরে চলল (فَٱرْتَدَّا عَلَىٰٓ ءَاثَارِهِمَا قَصَصًۭا)!",
    modern_translation_en: "Moses exclaimed: 'That was the very targeted coordinate we were actively seeking (ذَٰلِكَ مَا كُنَّا نَبْغِ)!' So both retraced their directional steps backward, meticulously tracking their historical footprints (فَٱرْتَدَّا عَلَىٰٓ ءَاثَارِهِمَا قَصَصًۭا)!",
    core_meaning_bn: "লক্ষণ চিনে পূর্বের অবস্থানে প্রত্যাবর্তন এবং সঠিক পথ খুঁজে নেওয়া।",
    core_meaning_en: "Traceback navigation: meticulous spatial retracing along past coordinates to locate the designated node of higher intelligence.",
    meta_bn: "Spatial Retracing and Target Node Relocation",
    meta_en: "Spatial Retracing and Target Node Relocation",
    lexicon_modern_notes: "কুন্না নাবগি (كُنَّا نَبْغِ - আমরা যা খুঁজছিলাম)। ক্বাসাসা (قَصَصًۭا - পদচিহ্ন অনুসরণ করে অনুসন্ধান)।"
  },
  65: {
    modern_translation_bn: "সেখানে তারা আমাদের বিশেষ বান্দাদের মধ্য থেকে এমন এক পরম জ্ঞানী সত্তাকে দেখতে পেল (فَوَجَدَا عَبْدًۭا مِّنْ عِبَادِنَا)—যাকে আমরা আমাদের পক্ষ থেকে সরাসরি বিশেষ রহমত ও পরম সুরক্ষা দান করেছিলাম (ءَاتَيْنَـٰهُ رَحْمَةًۭ مِّنْ عِندِنَا), এবং যাকে আমরা আমাদের পরম উপস্থিতি থেকে বিশেষ গভীর বিজ্ঞান ও গুহ্য তত্ত্ববিদ্যা শিক্ষা দিয়েছিলাম (وَعَلَّمْنَـٰهُ مِن لَّدُنَّا عِلْمًۭا)!",
    modern_translation_en: "There they discovered an exceptional servant from among Our aligned servants (فَوَجَدَا عَبْدًۭا مِّنْ عِبَادِنَا)—unto whom We had granted direct restorative mercy from Our presence (ءَاتَيْنَـٰهُ رَحْمَةًۭ مِّنْ عِندِنَا), and whom We had instructed in esoteric, high-dimensional systemic science directly from Us (وَعَلَّمْنَـٰهُ مِن لَّدُنَّا عِلْمًۭا)!",
    core_meaning_bn: "খিদর (আ.)-এর সাথে সাক্ষাৎ: আল্লাহর পক্ষ থেকে প্রদত্ত বিশেষ লাদুন্নি জ্ঞান ও রহমতের পরিচয়।",
    core_meaning_en: "Interfacing with the illuminated teacher: an exceptional human node endowed with direct non-linear knowledge ('Ilm Ladunni) transcending normal empirical induction.",
    meta_bn: "Interfacing with Direct Non-Linear Systemic Wisdom",
    meta_en: "Interfacing with Direct Non-Linear Systemic Wisdom",
    lexicon_modern_notes: "মিন লাদুন্না ‘ইলমা (مِن لَّدُنَّا عِلْمًۭا - আমাদের সান্নিধ্য থেকে বিশেষ মহাজাগতিক ও কার্যকারণ জ্ঞান)।"
  },
  66: {
    modern_translation_bn: "মূসা তাকে বলল: ‘আমি কি এই শর্তে আপনার আনুগত্য ও সাহচর্য অবলম্বন করতে পারি—যে আপনাকে যে সত্য ও প্রজ্ঞাময় জ্ঞান শেখানো হয়েছে তা থেকে আপনি আমাকেও সুষম জ্ঞান শিক্ষা দেবেন (عَلَىٰٓ أَن تُعَلِّمَنِ مِمَّا عُلِّمْتَ رُشْدًۭا)?’",
    modern_translation_en: "Moses said to him: 'May I accompany and follow you upon the condition that you instruct me from that rectifying, profound wisdom which you have been divinely taught (عَلَىٰٓ أَن تُعَلِّمَنِ مِمَّا عُلِّمْتَ رُشْدًۭا)?'",
    core_meaning_bn: "জ্ঞান অর্জনের জন্য বিনম্র শর্তসাপেক্ষ শিষ্যত্ব গ্রহণের আদর্শ নিয়ম।",
    core_meaning_en: "The humble pedagogy of higher knowledge: requesting tutelage under an enlightened master to absorb systemic wisdom (Rushd).",
    meta_bn: "Pedagogy of Systemic Wisdom and Humble Apprenticeship",
    meta_en: "Pedagogy of Systemic Wisdom and Humble Apprenticeship",
    lexicon_modern_notes: "রুশদা (رُشْدًۭا - সঠিক, সুষম ও পরম কল্যাণকর দিকনির্দেশনা)। তু‘আল্লিমানি (تُعَلِّمَنِ - আপনি আমাকে শিক্ষা দেবেন)।"
  },
  67: {
    modern_translation_bn: "সেই মহাজ্ঞানী সত্তা বললেন: ‘নিশ্চয়ই আপনি কখনোই আমার সাথে ধৈর্য ও আত্মসংযম বজায় রাখতে সক্ষম হবেন না (إِنَّكَ لَن تَسْتَطِيعَ مَعِىَ صَبْرًۭا)!’",
    modern_translation_en: "The master remarked: 'Verily, you will never possess the operational endurance and patience to remain alongside me (إِنَّكَ لَن تَسْتَطِيعَ مَعِىَ صَبْرًۭا)!'",
    core_meaning_bn: "গূঢ় রহস্যের কার্যকারণে বাহ্যিক জ্ঞানের অধিকারী ব্যক্তির অধৈর্য হওয়ার স্বাভাবিক পূর্বাভাস।",
    core_meaning_en: "Predicting cognitive impatience when an observer operating in standard linear causality encounters non-linear systemic interventions.",
    meta_bn: "Predicting Cognitive Impatience in Non-Linear Systems",
    meta_en: "Predicting Cognitive Impatience in Non-Linear Systems",
    lexicon_modern_notes: "লান তাস্তাত্বী‘আ মা‘ইয়া সাবরা (لَن تَسْتَطِيعَ مَعِىَ صَبْرًۭا - আমার সাথে কিছুতেই ধৈর্য রাখতে পারবে না)।"
  },
  68: {
    modern_translation_bn: "‘আর আপনি কীভাবে এমন বিষয়ে ধৈর্য ধারণ করবেন—যার সামগ্রিক প্রেক্ষাপট ও অভ্যন্তরীণ তথ্য আপনার জ্ঞানের আওতায় আসেনি (وَكَيْفَ تَصْبِرُ عَلَىٰ مَا لَمْ تُحِطْ بِهِۦ خُبْرًۭا)?’",
    modern_translation_en: "'And how can you realistically exercise patience regarding phenomena whose comprehensive informational context you have not fully encompassed (وَكَيْفَ تَصْبِرُ عَلَىٰ مَا لَمْ تُحِطْ بِهِۦ خُبْرًۭا)?'",
    core_meaning_bn: "অসম্পূর্ণ তথ্যের ভিত্তিতে বিচার করার ফলে মানুষের অধৈর্য হয়ে পড়ার মনস্তাত্ত্বিক কারণ।",
    core_meaning_en: "Epistemological axiom: it is structurally impossible for human consciousness to endure apparent anomalies without possessing their overarching contextual data.",
    meta_bn: "Structural Impatience Lacking Overarching Contextual Data",
    meta_en: "Structural Impatience Lacking Overarching Contextual Data",
    lexicon_modern_notes: "লাম তুহিত্ব বিহী খুবরা (لَمْ تُحِطْ بِهِۦ خُبْرًۭا - যার সামগ্রিক তথ্য ও বাস্তব জ্ঞান আয়ত্ত করতে পারোনি)।"
  },
  70: {
    modern_translation_bn: "তিনি বললেন: ‘অতএব আপনি যদি সত্যই আমার অনুসরণ করতে চান, তবে কোনো ঘটনা সম্পর্কেই আমাকে কোনো প্রশ্ন করবেন না—যতক্ষণ না আমি স্বয়ং আপনার কাছে তার বৈজ্ঞানিক কার্যকারণ ও ব্যাখ্যা প্রকাশ করি (حَتَّىٰٓ أُحْدِثَ لَكَ مِنْهُ ذِكْرًۭا)!’",
    modern_translation_en: "He instructed: 'Then if you follow me, do not interrogate me concerning anything until I myself initiate and disclose its systemic rationale unto you (حَتَّىٰٓ أُحْدِثَ لَكَ مِنْهُ ذِكْرًۭا)!'",
    core_meaning_bn: "গবেষণায় শৃঙ্খলা: নির্দেশ না দেওয়া পর্যন্ত প্রশ্ন না করে পর্যবেক্ষণে থাকার চুক্তি।",
    core_meaning_en: "Protocol of observational discipline: withholding interrogative interruption until full analytical disclosure by the mentor.",
    meta_bn: "Observational Discipline and Deferred Interrogation",
    meta_en: "Observational Discipline and Deferred Interrogation",
    lexicon_modern_notes: "লা তাস’আলনি (فَلَا تَسْـَٔلْنِى - আমাকে প্রশ্ন কোরো না)। উহদিছা লাকা মিনহু যিকরা (أُحْدِثَ لَكَ مِنْهُ ذِكْرًۭا - আমি নিজেই তার ব্যাখ্যা ও তথ্য বয়ান করব)।"
  },
  71: {
    modern_translation_bn: "অতঃপর তারা উভয়ে পথ চলতে শুরু করল—যতক্ষণ না তারা একটি নৌযানে আরোহণ করল; তখন সেই বিজ্ঞ ব্যক্তি সেটিতে কাঠামোগত ছিদ্র করে দিল (خَرَقَهَا); মূসা ক্ষুব্ধ হয়ে বলল: ‘আপনি কি এর আরোহীদের পানিতে ডুবিয়ে দেওয়ার জন্য এটি ছিদ্র করলেন (أَخَرَقْتَهَا لِتُغْرِقَ أَهْلَهَا)? আপনি নিশ্চয়ই এক অত্যন্ত মারাত্মক ও অদ্ভুত বিপজ্জনক কাণ্ড ঘটিয়ে ফেললেন (لَقَدْ جِئْتَ شَيْـًٔا إِمْرًۭا)!’",
    modern_translation_en: "So both departed until, having embarked upon a maritime vessel, the master created a structural breach within it (خَرَقَهَا); Moses exclaimed: 'Did you puncture it to drown its passengers (أَخَرَقْتَهَا لِتُغْرِقَ أَهْلَهَا)? You have certainly perpetrated a grave and catastrophic hazard (لَقَدْ جِئْتَ شَيْـًٔا إِمْرًۭا)!'",
    core_meaning_bn: "নৌকায় ছিদ্র করার বাহ্যিক ধ্বংসাত্মক রূপ দেখে মূসার ক্ষোভ ও তাৎক্ষণিক প্রতিবাদ।",
    core_meaning_en: "Apparent destruction preserving hidden utility: inducing deliberate physical flaw to prevent predatory appropriation.",
    meta_bn: "Deliberate Structural Flaw to Evade Confiscation",
    meta_en: "Deliberate Structural Flaw to Evade Confiscation",
    lexicon_modern_notes: "খারাাক্বাহা (خَرَقَهَا - তাতে ছিদ্র করল)। শাই’আন ইমরা (شَيْـًٔا إِمْرًۭا - এক অদ্ভুত ও মারাত্মক কাণ্ড)।"
  },
  72: {
    modern_translation_bn: "তিনি বললেন: ‘আমি কি আপনাকে পূর্বেই বলিনি যে—আপনি কখনোই আমার সাথে ধৈর্য ও আত্মনিয়ন্ত্রণ রক্ষা করতে পারবেন না (أَلَمْ أَقُلْ إِنَّكَ لَن تَسْتَطِيعَ مَعِىَ صَبْرًۭا)?’",
    modern_translation_en: "He replied: 'Did I not already state that you would never possess the endurance to remain patient alongside me (أَلَمْ أَقُلْ إِنَّكَ لَن تَسْتَطِيعَ مَعِىَ صَبْرًۭا)?'",
    core_meaning_bn: "চুক্তির কথা স্মরণ করিয়ে দিয়ে প্রথম সতর্কবার্তা দান।",
    core_meaning_en: "First reminder of contractual boundary conditions governing the mentorship.",
    meta_bn: "Reiterating Pedagogical Boundary Conditions",
    meta_en: "Reiterating Pedagogical Boundary Conditions",
    lexicon_modern_notes: "মা‘ইয়া সাবরা (مَعِىَ صَبْرًۭا - আমার সাথে ধৈর্য ধারণ করা)।"
  },
  73: {
    modern_translation_bn: "মূসা বলল: ‘আমার সাময়িক বিস্মৃতির কারণে আমাকে অভিযুক্ত করবেন না (لَا تُؤَاخِذْنِى بِمَا نَسِيتُ), এবং আমার এই কার্যক্রমে আমার ওপর অতিরিক্ত কঠোরতা ও সংকট চাপিয়ে দেবেন না (وَلَا تُرْهِقْنِى مِنْ أَمْرِى عُسْرًۭا)!’",
    modern_translation_en: "Moses pleaded: 'Hold me not accountable for what I momentarily forgot (لَا تُؤَاخِذْنِى بِمَا نَسِيتُ), and impose not upon my mission unbearable hardship and severity (وَلَا تُرْهِقْنِى مِنْ أَمْرِى عُسْرًۭا)!'",
    core_meaning_bn: "ভুলের জন্য ক্ষমা প্রার্থনা এবং কাজের ক্ষেত্রে সহজতা কামনা।",
    core_meaning_en: "Pleading human cognitive lapse and requesting operational tolerance during initial training.",
    meta_bn: "Pleading Human Lapses in Initial Apprenticeship",
    meta_en: "Pleading Human Lapses in Initial Apprenticeship",
    lexicon_modern_notes: "লা তু’আখিযনী (لَا تُؤَاخِذْنِى - আমাকে পাকড়াও কোরো না)। ‘উসরা (عُسْرًۭا - অতিরিক্ত কাঠিন্য ও জটিলতা)।"
  },
  74: {
    modern_translation_bn: "অতঃপর তারা উভয়ে আবার যাত্রা করল—যতক্ষণ না তারা এক কিশোরের সাক্ষাৎ পেল; তখন সেই বিজ্ঞ ব্যক্তি তাকে হত্যা করে তার জৈবিক সমাপ্তি ঘটাল (فَقَتَلَهُۥ); মূসা তীব্র প্রতিবাদে বলল: ‘আপনি কি কোনো নরহত্যার অপরাধ ছাড়া এক নিষ্পাপ পবিত্র প্রাণকে হত্যা করলেন (أَقَتَلْتَ نَفْسًۭا زَكِيَّةًۢ بِغَيْرِ نَفْسٍۢ)? নিশ্চয়ই আপনি এক অত্যন্ত জঘন্য ও নীতিগর্হিত কাজ সম্পাদন করলেন (لَّقَدْ جِئْتَ شَيْـًۭٔا نُّكْرًۭا)!’",
    modern_translation_en: "So both proceeded until they encountered a youth, whereupon the master terminated his biological life (فَقَتَلَهُۥ); Moses protested vehemently: 'Have you slain an innocent, unconvicted soul who committed no homicide (أَقَتَلْتَ نَفْسًۭا زَكِيَّةًۢ بِغَيْرِ نَفْسٍۢ)? You have certainly executed an abhorrent, intolerable violation (لَّقَدْ جِئْتَ شَيْـًۭٔا نُّكْرًۭا)!'",
    core_meaning_bn: "নিরাপরাধ শিশুর হত্যার দৃশ্য দেখে মূসার তীব্রতম নৈতিক ক্ষোভ ও প্রতিবাদ।",
    core_meaning_en: "The profound moral dilemma: terminating a biological lifeform to preempt catastrophic systemic tyranny and parental ruin.",
    meta_bn: "Preemptive Biological Intervention and Deep Moral Dilemma",
    meta_en: "Preemptive Biological Intervention and Deep Moral Dilemma",
    lexicon_modern_notes: "নাফসান যাকিয়্যাহ (نَفْسًۭا زَكِيَّةًۢ - নিষ্পাপ ও পবিত্র সত্তা)। নুকরা (نُّكْرًۭا - চরম জঘন্য ও অগ্রহণযোগ্য কর্ম)।"
  },
  75: {
    modern_translation_bn: "তিনি বললেন: ‘আমি কি আপনাকে নিশ্চিত করে বলিনি যে—আপনি কোনো অবস্থাতেই আমার সাথে ধৈর্য ধরে রাখতে পারবেন না (أَلَمْ أَقُل لَّكَ إِنَّكَ لَن تَسْتَطِيعَ مَعِىَ صَبْرًۭا)?’",
    modern_translation_en: "He admonished: 'Did I not explicitly emphasize to you that you could never maintain patience alongside me (أَلَمْ أَقُل لَّكَ إِنَّكَ لَن تَسْتَطِيعَ مَعِىَ صَبْرًۭا)?'",
    core_meaning_bn: "দ্বিতীয় ভুলের পর আরো কড়া ভাষায় প্রতিশ্রুতির কথা স্মরণ করিয়ে দেওয়া।",
    core_meaning_en: "Second heightened warning highlighting cognitive divergence under extreme ethical friction.",
    meta_bn: "Heightened Warning Under Extreme Ethical Friction",
    meta_en: "Heightened Warning Under Extreme Ethical Friction",
    lexicon_modern_notes: "আলাম আক্বুল লাকা (أَلَمْ أَقُل لَّكَ - আমি কি আপনাকে সুনির্দিষ্টভাবে বলিনি)।"
  },
  76: {
    modern_translation_bn: "মূসা বলল: ‘এর পরে যদি আমি আপনাকে আর কোনো বিষয়ে প্রশ্ন করি, তবে আপনি আমাকে আর আপনার সাথে রাখবেন না (فَلَا تُصَـٰحِبْنِى); নিশ্চয়ই আমার পক্ষ থেকে আপনার চূড়ান্ত কৈফিয়ত ও ওজরের সীমা পূর্ণ হয়ে গেছে (قَدْ بَلَغْتَ مِن لَّدُنِّى عُذْرًۭا)!’",
    modern_translation_en: "Moses declared: 'If I ever interrogate you regarding anything after this, then tolerate my companionship no longer (فَلَا تُصَـٰحِبْنِى); you have indeed reached a fully justified termination threshold from my own admission (قَدْ بَلَغْتَ مِن لَّدُنِّى عُذْرًۭا)!'",
    core_meaning_bn: "নিজের থেকে শেষ সুযোগ নির্ধারণ এবং পরবর্তী ভুলের ক্ষেত্রে সঙ্গত্যাগের অঙ্গীকার।",
    core_meaning_en: "Establishing a definitive terminal condition for the apprenticeship upon any further breach of discipline.",
    meta_bn: "Definitive Terminal Condition for Mentorship",
    meta_en: "Definitive Terminal Condition for Mentorship",
    lexicon_modern_notes: "লা তুসাহিহবনী (فَلَا تُصَـٰحِبْنِى - আমাকে আর সঙ্গী বানাবেন না)। ‘উযরা (عُذْرًۭا - উপযুক্ত ওজর বা কৈফিয়ত)।"
  },
  77: {
    modern_translation_bn: "অতঃপর তারা উভয়ে আবার পথ চলল—যতক্ষণ না তারা একটি জনপদের অধিবাসীদের কাছে পৌঁছাল; তারা সেখানকার লোকদের কাছে খাদ্য চাইল, কিন্তু তারা এদের দুজনকে সামান্যতম আতিথেয়তা প্রদান করতেও অস্বীকার করল (فَأَبَوْا۟ أَن يُضَيِّفُوهُمَا); তারপর তারা সেখানে একটি বিপজ্জনকভাবে হেলে পড়া প্রাচীর দেখতে পেল যা ধসে পড়ার উপক্রম হয়েছিল (يُرِيدُ أَن يَنقَضَّ); তখন সেই বিজ্ঞ ব্যক্তি সেটিকে সুদৃঢ়ভাবে সোজা ও পুনর্নির্মাণ করে দিল (فَأَقَامَهُۥ); মূসা বলল: ‘আপনি ইচ্ছা করলেই তো এর বিনিময়ে উপযুক্ত মজুরি বা পারিশ্রমিক গ্রহণ করতে পারতেন (لَوْ شِئْتَ لَتَّخَذْتَ عَلَيْهِ أَجْرًۭا)!’",
    modern_translation_en: "So both advanced until, having entered a settlement, they requested nourishment from its inhabitants, but the residents adamantly refused to extend hospitality to either of them (فَأَبَوْا۟ أَن يُضَيِّفُوهُمَا); there they discovered an unstable masonry wall ready to collapse (يُرِيدُ أَن يَنقَضَّ); so the master restored its structural integrity and uprighted it (فَأَقَامَهُۥ); Moses said: 'If you had desired, you could certainly have exacted economic compensation and wages for this labor (لَوْ شِئْتَ لَتَّخَذْتَ عَلَيْهِ أَجْرًۭا)!'",
    core_meaning_bn: "কৃপণ জনপদে ভেঙে পড়া দেয়াল বিনা পারিশ্রমিকে মেরামত করা এবং মূসা কর্তৃক পারিশ্রমিক নেওয়ার প্রস্তাব।",
    core_meaning_en: "Architectural restoration without economic transaction amidst hostile ungenerous hosts, provoking the third and final query.",
    meta_bn: "Architectural Restoration Without Transaction",
    meta_en: "Architectural Restoration Without Transaction",
    lexicon_modern_notes: "ইউরীদু আইয়ানক্বাদ্দা (يُرِيدُ أَن يَنقَضَّ - যা ধসে পড়ার উপক্রম হয়েছিল)। ফা-আক্বামাহু (فَأَقَامَهُۥ - সেটিকে মেরামত করে সুপ্রতিষ্ঠিত করল)। আজরা (أَجْرًۭا - শ্রমের পারিশ্রমিক/মজুরি)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 18 (Part 2).`);

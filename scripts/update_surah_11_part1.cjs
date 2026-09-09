const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/11.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "আলিফ-লাম-রা; এটি এমন এক পূর্ণাঙ্গ ও সুদৃঢ় সিস্টেম ম্যানুয়াল বা কিতাব—যার গাণিতিক কোড ও আয়াতসমূহ অত্যন্ত নিখুঁত ও অপরিবর্তনীয়ভাবে সুরক্ষিত করা হয়েছে (أُحْكِمَتْ ءَايَـٰتُهُۥ), অতঃপর পরম প্রজ্ঞাময় (حَكِيمٍ) এবং সর্বজ্ঞানী সিস্টেম ডিজাইনারের (خَبِيرٍ) পক্ষ থেকে বিশদভাবে ডিকোড ও বিশ্লিষ্ট করা হয়েছে (فُصِّلَتْ)।",
    modern_translation_en: "Alif, Lam, Ra; This is an intricate, unyielding System Manual—whose mathematical signs and verses are fundamentally encrypted and secured (أُحْكِمَتْ ءَايَـٰتُهُۥ), then meticulously decoded and differentiated (فُصِّلَتْ) from the presence of the All-Wise Architect (حَكِيمٍ), the Omniscient Analyst (خَبِيرٍ).",
    core_meaning_bn: "কুরআনের আয়াতসমূহের অকাট্য স্থায়িত্ব এবং মহাজ্ঞানী বিশ্বস্রষ্টার পক্ষ থেকে তার সুসংহত বিশদ বিবরণ।",
    core_meaning_en: "Structural encryption and precise analytical differentiation of the Quranic code emanating from supreme wisdom.",
    meta_bn: "Structural Invariance & Analytic Differentiation of Divine Code",
    meta_en: "Structural Invariance & Analytic Differentiation of Divine Code",
    lexicon_modern_notes: "উহকিমাত আয়াতুহু (أُحْكِمَتْ ءَايَـٰتُهُۥ - এর আয়াতসমূহ সুদৃঢ় ও সুরক্ষিত)। ফুসসিলাত (فُصِّلَتْ - বিস্তারিত ডিকোড ও বিশ্লিষ্ট করা হয়েছে)। হাকীমুন খাবীর (حَكِيمٍ خَبِيرٍ - প্রজ্ঞাময় ও সার্বক্ষণিক ওয়াকিফহাল)।"
  },
  3: {
    modern_translation_bn: "এবং এই নির্দেশ দেওয়া হয়েছে: ‘তোমরা তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালকের নিকট সিস্টেমিক ত্রুটি সংশোধন ও ক্ষমা প্রার্থনা করো (ٱسْتَغْفِرُوا۟ رَبَّكُمْ), অতঃপর অনুশোচনার মাধ্যমে তাঁর দিকে প্রত্যাবর্তন করো (تُوبُوٓا۟ إِلَيْهِ)—তবে তিনি তোমাদেরকে একটি সুনির্দিষ্ট অপারেশনাল মেয়াদ পর্যন্ত সর্বোত্তম জীবন-ইউটিলিটি ও সমৃদ্ধি ভোগ করতে দেবেন (يُمَتِّعْكُم مَّتَـٰعًا حَسَنًا إِلَىٰٓ أَجَلٍۢ مُّسَمًّى), এবং প্রতিটি উচ্চ-পারফর্মিং অনুগ্রহকারীকে তার অতিরিক্ত যোগ্য মর্যাদাপূর্ণ পুরস্কার প্রদান করবেন; আর তোমরা যদি মুখ ফিরিয়ে নাও, তবে আমি এক মহাপ্রলয় দিবসের ধ্বংসাত্মক আযাবের তীব্র আশঙ্কা করছি!’",
    modern_translation_en: "And that: 'Seek algorithmic calibration and forgiveness from your Supreme System Architect (ٱسْتَغْفِرُوا۟ رَبَّكُمْ), then return unto Him in functional alignment (تُوبُوٓا۟ إِلَيْهِ)—He will grant you optimal biological utility and flourishing sustenance until a decreed operational deadline (يُمَتِّعْكُم مَّتَـٰعًا حَسَنًا إِلَىٰٓ أَجَلٍۢ مُّسَمًّى), and bestow His surplus merit upon every high-performing node; but if you turn away, I fear for you the catastrophic retribution of a momentous Day!'",
    core_meaning_bn: "ইস্তিগফারের মাধ্যমে পাপমোচন, পার্থিব জীবনের সুষম কল্যাণ এবং অবাধ্যতার মারাত্মক পরিণতি।",
    core_meaning_en: "Continuous error-correction (Istighfar) optimizing life-utility until the decreed runtime limit, warning against turning back.",
    meta_bn: "Algorithmic Error-Correction & Runtime Utility Optimization",
    meta_en: "Algorithmic Error-Correction & Runtime Utility Optimization",
    lexicon_modern_notes: "ইসতাগফিরূ রাব্বাকুম (ٱسْتَغْفِرُوا۟ رَبَّكُمْ - সিস্টেমিক ক্ষমা ও সংস্কার প্রার্থনা করো)। মাত্বা‘আন হাসানান (مَّتَـٰعًا حَسَنًا - সর্বোত্তম কল্যাণময় ইউটিলিটি)। আজালুম মুসাম্মা (أَجَلٍۢ مُّسَمًّى - নির্দিষ্ট মেয়াদ)।"
  },
  8: {
    modern_translation_bn: "আর যদি আমরা তাদের ওপর থেকে নির্ধারিত কারেক্টিভ শাস্তি ও আযাবকে একটি নির্দিষ্ট গণনাকৃত সময় পর্যন্ত স্থগিত রাখি (إِلَىٰٓ أُمَّةٍۢ مَّعْدُودَةٍۢ), তবে তারা ব্যঙ্গ করে বলে: ‘কোন শক্তি একে আটকে রাখছে?’ জেনে রাখো! যেদিন সেই ধ্বংসাত্মক সিস্টেম ক্র্যাশ তাদের ওপর আছড়ে পড়বে, সেদিন তা কখনোই তাদের দিক থেকে ফিরিয়ে নেওয়া হবে না; আর যা নিয়ে তারা ব্যঙ্গ-বিদ্রূপ ও উপহাস করত (يَسْتَهْزِءُونَ)—তা-ই তাদের চারপাশ থেকে ঘিরে ধরবে!",
    modern_translation_en: "And if We defer the corrective punishment from them until a calculated, specified temporal countdown (إِلَىٰٓ أُمَّةٍۢ مَّعْدُودَةٍۢ), they mockingly say: 'What power restrains it?' Beware! On the Day that catastrophic impact strikes them, it will never be diverted from them; and that very reality which they used to mock and ridicule (يَسْتَهْزِءُونَ) will completely encompass them!",
    core_meaning_bn: "শাস্তি সাময়িক বিলম্বিত হওয়ার রহস্য এবং অবিশ্বাসীদের উপহাসের বিপরীতে আযাবের অমোঘ বাস্তবতা।",
    core_meaning_en: "Deferral of corrective feedback along a calculated countdown, whose eventual impact is irreversible upon mocking skeptics.",
    meta_bn: "Calculated Temporal Countdown & Irreversible System Crash",
    meta_en: "Calculated Temporal Countdown & Irreversible System Crash",
    lexicon_modern_notes: "উম্মাতিন মা‘দূদাহ (أُمَّةٍۢ مَّعْدُودَةٍۢ - নির্দিষ্ট গণনাকৃত সময়সীমা)। লাইসা মাসরূফান আনহুম (لَيْسَ مَصْرُوفًا عَنْهُمْ - তাদের থেকে সরানো হবে না)। ইয়াসতাহযিঊন (يَسْتَهْزِءُونَ - উপহাস করত)।"
  },
  9: {
    modern_translation_bn: "আর যদি আমরা মানুষকে আমাদের পক্ষ থেকে রহমত, সমৃদ্ধি ও সুরক্ষার স্বাদ আস্বাদন করাই (رَحْمَةًۭ), অতঃপর তা তার কাছ থেকে প্রত্যাহার করে নিই (نَزَعْنَـٰهَا مِنْهُ)—তবে সে তৎক্ষণাৎ চরম হতাশায় ভেঙে পড়ে এবং অকৃতজ্ঞ বিদ্রোহী (يَـُٔوسٌۭ كَفُورٌۭ) হয়ে যায়!",
    modern_translation_en: "And if We permit human nodes to experience mercy, abundance, and systemic ease from Us (رَحْمَةًۭ), then subsequently retract it from him (نَزَعْنَـٰهَا مِنْهُ)—he instantly collapses into hopeless despair and aggressive ingratitude (يَـُٔوسٌۭ كَفُورٌۭ)!",
    core_meaning_bn: "মানুষের মনস্তাত্ত্বিক অস্থিরতা: নেয়ামত হারালে দ্রুত নিরাশ ও অকৃতজ্ঞ হয়ে পড়ার প্রবণতা।",
    core_meaning_en: "Psychological instability of unanchored human nodes: instant collapse into existential despair upon withdrawal of ease.",
    meta_bn: "Thermodynamic Despair & Psychological Fragility",
    meta_en: "Thermodynamic Despair & Psychological Fragility",
    lexicon_modern_notes: "নাযা‘নাহা (نَزَعْنَـٰهَا - প্রত্যাহার করা)। ইয়ায়ূসুন কাফূর (يَـُٔوسٌۭ كَفُورٌۭ - চরম হতাশ ও অকৃতজ্ঞ নোড)।"
  },
  10: {
    modern_translation_bn: "আর যদি তাকে স্পর্শ করা দুঃখ-কষ্ট ও বিপর্যয়ের পর আমরা তাকে স্বস্তি ও প্রাচুর্যের স্বাদ গ্রহণ করাই, তবে সে আত্মম্ভরিতায় বলে: ‘আমার সমস্ত বিপদ তো চিরতরে দূর হয়ে গেছে!’ নিশ্চয়ই সে তখন অহংকারী ও দাম্ভিকতায় আত্মহারা (فَرِحٌۭ فَخُورٌ) হয়ে পড়ে;",
    modern_translation_en: "And if We let him experience prosperity and ease after adversity has touched him, he boastfully asserts: 'All afflictions have permanently departed from me!' Indeed, he becomes arrogantly exultant and prideful (فَرِحٌۭ فَخُورٌ);",
    core_meaning_bn: "বিপদ কেটে গেলে অহংকার ও আত্মতৃপ্তিতে গা ভাসিয়ে দেওয়ার মানবিক দুর্বলতা।",
    core_meaning_en: "Delusional hubris following crisis resolution, ignoring that temporal recovery is an ongoing telemetric test.",
    meta_bn: "Post-Crisis Delusional Hubris & False Security",
    meta_en: "Post-Crisis Delusional Hubris & False Security",
    lexicon_modern_notes: "ফারীহুন ফাখূর (فَرِحٌۭ فَخُورٌ - অহংকারী আত্মম্ভরিতায় মত্ত)।"
  },
  11: {
    modern_translation_bn: "তারা ব্যতীত—যারা সংকটকালে ধৈর্য ও সিস্টেমিক অবিচলতা বজায় রেখেছে (صَبَرُوا۟) এবং ভারসাম্যপূর্ণ সৎকর্ম পরিচালনা করেছে (عَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ); তাদের জন্যই নির্ধারিত রয়েছে পরম ক্ষমা ও সুরক্ষামূলক অ্যালগরিদম (مَّغْفِرَةٌۭ) এবং এক মহাপুরস্কার ও সিস্টেমিক অপটিমাইজেশন (أَجْرٌۭ كَبِيرٌۭ)।",
    modern_translation_en: "Except those who maintain resilient perseverance (صَبَرُوا۟) during turbulence and execute constructive righteous deeds (عَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ); for them is profound error-forgiveness (مَّغْفِرَةٌۭ) and a monumental systemic reward (أَجْرٌۭ كَبِيرٌۭ).",
    core_meaning_bn: "ধৈর্যশীল ও সৎকর্মশীলদের অবিচলতা এবং তাদের জন্য মহান প্রতিদানের নিশ্চয়তা।",
    core_meaning_en: "Resilience through thermodynamic fluctuations coupled with constructive deeds yields total systemic error-forgiveness and supreme reward.",
    meta_bn: "Resilience Through Fluctuations & High-Capacity Optimization",
    meta_en: "Resilience Through Fluctuations & High-Capacity Optimization",
    lexicon_modern_notes: "সাবারূ (صَبَرُوا - অবিচল ধৈর্য ও রেজিলিয়েন্স)। সালিহাত (ٱلصَّـٰلِحَـٰتِ - ভারসাম্যপূর্ণ সৎকর্ম)। আজরুন কাবীর (أَجْرٌۭ كَبِيرٌۭ - মহাপুরস্কার)।"
  },
  15: {
    modern_translation_bn: "যে ব্যক্তি কেবল এই ক্ষণস্থায়ী পার্থিব জীবন ও তার চাকচিক্যময় সিমুলেশন কামনা করে (يُرِيدُ ٱلْحَيَوٰةَ ٱلدُّنْيَا وَزِينَتَهَا), আমরা তাদের পার্থিব কর্মপ্রবাহের পূর্ণ ফল ও আউটপুট এই পৃথিবীতেই পরিশোধ করে দিই (نُوَفِّ إِلَيْهِمْ أَعْمَـٰلَهُمْ فِيهَا), এবং এখানে তাদের সামান্যতম বঞ্চিত বা হ্রাস করা হয় না;",
    modern_translation_en: "Whoever seeks exclusively the transient worldly biological existence and its alluring simulation (يُرِيدُ ٱلْحَيَوٰةَ ٱلدُّنْيَا وَزِينَتَهَا), We fully calibrate and pay out the return of their deeds within this reality (نُوَفِّ إِلَيْهِمْ أَعْمَـٰلَهُمْ فِيهَا), and they will not be diminished therein in the slightest;",
    core_meaning_bn: "কেবলমাত্র দুনিয়াকামী মানুষের কাজের ফল দুনিয়াতেই পূর্ণ করে দেওয়া হয়, কিন্তু পরকালের জন্য কিছু অবশিষ্ট থাকে না।",
    core_meaning_en: "Full physical payout of mechanical efforts allocated within the worldly simulation, yielding zero equity in the eternal realm.",
    meta_bn: "Mechanical Earthly Payout & Zero Post-Biological Equity",
    meta_en: "Mechanical Earthly Payout & Zero Post-Biological Equity",
    lexicon_modern_notes: "হায়াতুদ দুনিয়া ওয়া যীনাতাহা (ٱلْحَيَوٰةَ ٱلدُّنْيَا وَزِينَتَهَا - পার্থিব জীবন ও তার চাকচিক্য)। নুওয়াফ্ফি ইলাইহিম (نُوَفِّ إِلَيْهِمْ - তাদের পাওনা পূর্ণ করে দেওয়া হয়)।"
  },
  16: {
    modern_translation_bn: "এরাই তারা—যাদের জন্য পরকালের চূড়ান্ত ডোমেনে প্রজ্বলিত নরকাগ্নি বা এন্ট্রপিক ধ্বংসাগ্নি (ٱلنَّارُ) ছাড়া আর কিছুই নেই; এবং তারা পৃথিবীতে যা কিছু নির্মাণ ও উদ্ভাবন করেছিল তা সম্পূর্ণ বিলুপ্ত ও নিষ্ফল হয়ে যাবে (حَبِطَ مَا صَنَعُوا۟ فِيهَا), আর তারা আজীবন যা কিছু আমল করেছিল তা পুরোপুরি অকার্যকর ও শূন্যে পর্যবসিত হবে (بَـٰطِلٌۭ مَّا كَانُوا۟ يَعْمَلُونَ)!",
    modern_translation_en: "Those are the ones for whom there is nothing in the Hereafter except the intense entropic fire of total decay (ٱلنَّارُ); and completely annulled and collapsed is all that they manufactured therein (حَبِطَ مَا صَنَعُوا۟ فِيهَا), and utterly void and null is whatever they used to execute (بَـٰطِلٌۭ مَّا كَانُوا۟ يَعْمَلُونَ)!",
    core_meaning_bn: "পরকালে অবিশ্বাসী ভোগবাদীদের কর্মের নিষ্ফলতা এবং জাহান্নামের আগুনে তাদের অনন্ত পরিণতি।",
    core_meaning_en: "Total thermal collapse and invalidation of worldly enterprise lacking spiritual coherence, resulting in terminal fire.",
    meta_bn: "Total Thermal Collapse & Annulment of Temporal Constructs",
    meta_en: "Total Thermal Collapse & Annulment of Temporal Constructs",
    lexicon_modern_notes: "আন-নার (ٱلنَّارُ - জ্বলন্ত বিশৃঙ্খলার এন্ট্রপিক ডোমেন)। হাবিতা (حَبِطَ - ধ্বংস/বাতিল হয়ে যাওয়া)। বাতীল (بَـٰطِلٌ - অন্তঃসারশূন্য ও অকার্যকর)।"
  },
  21: {
    modern_translation_bn: "এরাই তারা—যারা স্বয়ং নিজেদের আত্মিক প্রসেসর ও মূল অস্তিত্বকে স্থায়ীভাবে ধ্বংস করেছে (خَسِرُوٓا۟ أَنفُسَهُمْ), আর তাদের মস্তিষ্কপ্রসূত বানোয়াট মিথ্যা ও কাল্পনিক উপাস্যসমূহ (مَّا كَانُوا۟ يَفْتَرُونَ) তাদের কাছ থেকে সম্পূর্ণ বিলুপ্ত হয়ে গেছে!",
    modern_translation_en: "Those are the ones who have permanently bankrupted and ruined their own souls (خَسِرُوٓا۟ أَنفُسَهُمْ), and all the false ideological models they used to fabricate (مَّا كَانُوا۟ يَفْتَرُونَ) have completely vanished and abandoned them!",
    core_meaning_bn: "সত্য অস্বীকারকারীদের আত্মিক দেউলিয়াত্ব এবং মিথ্যা ধারণাসমূহের চিরতরে হারিয়ে যাওয়া।",
    core_meaning_en: "Irreversible bankruptcy of the internal self-processor, as all fabricated polycentric ideologies vanish into oblivion.",
    meta_bn: "Bankruptcy of the Self-Processor & Evaporation of Fabrications",
    meta_en: "Bankruptcy of the Self-Processor & Evaporation of Fabrications",
    lexicon_modern_notes: "খাসিরূ আনফুসাহুম (خَسِرُوٓا۟ أَنفُسَهُمْ - নিজেদের মূল সক্ষমতা ধ্বংসকারী)। ইফতারউন (يَفْتَرُونَ - বানোয়াট কোড উদ্ভাবনকারী)।"
  },
  22: {
    modern_translation_bn: "নিশ্চয়ই এতে কোনো অস্পষ্টতা বা সন্দেহ নেই যে, পরকালের চূড়ান্ত অডিট ট্রেইলে এরাই হবে সর্বাধিক ক্ষতিগ্রস্ত ও ধ্বংসপ্রাপ্ত (ٱلْأَخْسَرُونَ)!",
    modern_translation_en: "Indisputably, in the final audit of the Hereafter, they are the absolute ultimate losers (ٱلْأَخْسَرُونَ) suffering maximum entropy!",
    core_meaning_bn: "পরকালে সত্য অস্বীকারকারীদের চূড়ান্ত ব্যর্থতা ও ক্ষতির চরমতম রূপ।",
    core_meaning_en: "Absolute certainty of ultimate systemic loss and maximum thermodynamic degradation at the final audit.",
    meta_bn: "Ultimate Systemic Loss at Terminal Audit",
    meta_en: "Ultimate Systemic Loss at Terminal Audit",
    lexicon_modern_notes: "লা জারামা (لَا جَرَمَ - নিশ্চিতভাবে/নিঃসন্দেহে)। আল-আখসারূন (ٱلْأَخْسَرُونَ - চরম ক্ষতিগ্রস্ত ও দেউলিয়া নোড)।"
  },
  24: {
    modern_translation_bn: "এই দুই দলের পারস্পরিক তুলনামূলক উপমা হলো—একজন সম্পূর্ণ অন্ধ ও বধির (كَٱلْأَعْمَىٰ وَٱلْأَصَمِّ), আর অপরজন নিখুঁত দৃষ্টিসম্পন্ন ও শ্রবণক্ষম (وَٱلْبَصِيرِ وَٱلسَّمِيعِ); কাঠামোগতভাবে কি এ দুজন কখনো সমান ও সমমর্যাদার হতে পারে (هَلْ يَسْتَوِيَانِ مَثَلًا)? তবুও কি তোমরা কগনিটিভ চিন্তা ও শিক্ষাগ্রহণ করবে না (أَفَلَا تَذَكَّرُونَ)?",
    modern_translation_en: "The comparative paradigm of the two factions is like the blind and the deaf (كَٱلْأَعْمَىٰ وَٱلْأَصَمِّ) versus the seeing and the hearing (وَٱلْبَصِيرِ وَٱلسَّمِيعِ); can the two ever be equivalent in operational state (هَلْ يَسْتَوِيَانِ مَثَلًا)? Will you not then exercise cognitive reflection (أَفَلَا تَذَكَّرُونَ)?",
    core_meaning_bn: "বিশ্বাসী ও অবিশ্বাসীর মনস্তাত্ত্বিক তুলনা: অন্ধ-বধির বনাম সজ্ঞান দৃষ্টি ও শ্রবণসম্পন্ন মানুষের অসামঞ্জস্য।",
    core_meaning_en: "Sensory analogy: deactivated optical and auditory sensors versus calibrated, high-fidelity perceptual awareness.",
    meta_bn: "Sensory Analogy: Deactivated Sensors vs Calibrated Perception",
    meta_en: "Sensory Analogy: Deactivated Sensors vs Calibrated Perception",
    lexicon_modern_notes: "আল-আ‘মা ওয়াল আসম (كَٱلْأَعْمَىٰ وَٱلْأَصَمِّ - অন্ধ ও বধির/সেন্সর বিকল)। আল-বাসীর ওয়াস-সামী‘ (وَٱلْبَصِيرِ وَٱلسَّمِيعِ - অন্তর্দৃষ্টিসম্পন্ন ও নিখুঁত শ্রোতা)।"
  },
  25: {
    modern_translation_bn: "আর আমরা অবশ্যই নূহকে তার স্বজাতির নিকট সতর্ককারী রাসূলরূপে প্রেরণ করেছিলাম; সে ঘোষণা করেছিল: ‘নিশ্চয়ই আমি তোমাদের জন্য এক সুস্পষ্ট ও অকাট্য সতর্ককারী (نَذِيرٌۭ مُّبِينٌ);",
    modern_translation_en: "And We certainly dispatched Nuh unto his people, declaring: 'Indeed, I am an unmistakable, transparent Warner unto you (نَذِيرٌۭ مُّبِينٌ);",
    core_meaning_bn: "হযরত নূহ (আঃ)-এর নবুওয়ত এবং স্বজাতিকে সুস্পষ্ট সতর্কবার্তা প্রদান।",
    core_meaning_en: "Historic deployment of Nuh as an explicit telemetric warning conduit to a degenerate civilization.",
    meta_bn: "Historic Deployment of Warning Conduit",
    meta_en: "Historic Deployment of Warning Conduit",
    lexicon_modern_notes: "নাযীরুম মুবীন (نَذِيرٌۭ مُّبِينٌ - সুস্পষ্ট সতর্ককারী)।"
  },
  27: {
    modern_translation_bn: "অতঃপর তার জাতির মধ্য থেকে যারা সত্যের লাইভ সিগন্যাল ডিনাই বা কুফরি করেছিল (كَفَرُوا۟) তাদের শাসকগোষ্ঠীর নেতৃবৃন্দ বলল: ‘আমরা তোমাকে আমাদের মতো একজন সাধারণ জৈবিক মানুষ (بَشَرًۭا مِّثْلَنَا) ছাড়া আর কিছু দেখছি না; আর আমরা দেখছি যে কেবল আমাদের সমাজের নিম্নশ্রেণির সাধারণ মানুষরাই আপাতদৃষ্টিতে কোনো গভীর চিন্তা ছাড়াই তোমার অনুসরণ করছে (ٱتَّبَعَكَ إِلَّا ٱلَّذِينَ هُمْ أَرَاذِلُنَا بَادِىَ ٱلرَّأْىِ); আর আমাদের ওপর তোমাদের কোনো বাড়তি শ্রেষ্ঠত্ব বা বৈজ্ঞানিক উৎকর্ষ আমরা দেখছি না—বরং আমরা তোমাদের মিথ্যাবাদী বলেই মনে করছি!’",
    modern_translation_en: "So the eminent chieftains who committed signal denial (كَفَرُوا۟) from among his people objected: 'We perceive you as nothing more than a biological mortal like ourselves (بَشَرًۭا مِّثْلَنَا); nor do we see anyone following you except the socially disadvantaged among us with superficial haste (ٱتَّبَعَكَ إِلَّا ٱلَّذِينَ هُمْ أَرَاذِلُنَا بَادِىَ ٱلرَّأْىِ); nor do we perceive in you any superior merit over us—rather, we consider you falsifiers of data!'",
    core_meaning_bn: "অভিজাত শ্রেণীর অহংকার, রাসুলকে সাধারণ মানুষ ভেবে তুচ্ছতাচ্ছিল্য এবং বিশ্বাসীদের সামাজিক মর্যাদাহীনতার খোঁটা।",
    core_meaning_en: "Classist elitism rejecting prophetic guidance due to biological normalcy and the humble sociological status of early adopters.",
    meta_bn: "Classist Elitism & Rejection of Biological Normalcy",
    meta_en: "Classist Elitism & Rejection of Biological Normalcy",
    lexicon_modern_notes: "বাশারান মিছলানা (بَشَرًۭا مِّثْلَنَا - আমাদের মতো সাধারণ বায়োলজিক্যাল মানুষ)। আরাযিলুনা বাদিয়ার রা’ই (أَرَاذِلُنَا بَادِىَ ٱلرَّأْىِ - অগভীর চিন্তার নিম্নবর্গ)।"
  },
  28: {
    modern_translation_bn: "সে বলল: ‘হে আমার জাতি! তোমরা কি ভেবে দেখেছ—আমি যদি আমার সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে একটি সুস্পষ্ট প্রামাণ্য ভিত্তির ওপর প্রতিষ্ঠিত থাকি (عَلَىٰ بَيِّنَةٍۢ مِّن رَّبِّى), এবং তিনি তাঁর সান্নিধ্য থেকে আমাকে বিশেষ করুণা ও জ্ঞান দান করে থাকেন, অতঃপর তা তোমাদের অহংকারী চোখের সামনে অস্পষ্ট বা গোপন রাখা হয়ে থাকে—তবে তোমরা যখন তা অপছন্দ করছ, তখন কি আমরা তা তোমাদের ওপর জোরপূর্বক চাপিয়ে দিতে পারি (أَنُلْزِمُكُمُوهَا وَأَنتُمْ لَهَا كَـٰرِهُونَ)?’",
    modern_translation_en: "He replied: 'O my people! Consider—if I stand upon verifiable empirical proof from my Supreme System Architect (عَلَىٰ بَيِّنَةٍۢ مِّن رَّبِّى), and He has granted me profound insight and mercy from His presence, yet it has been obscured from your prejudiced perception—can we coerce and force it upon you while you remain averse to it (أَنُلْزِمُكُمُوهَا وَأَنتُمْ لَهَا كَـٰرِهُونَ)?'",
    core_meaning_bn: "স্পষ্ট প্রমাণের ভিত্তিতে বিশ্বাসের আহ্বান এবং ধর্মীয় স্বাধীনতায় জবরদস্তির স্থান না থাকার নীতি।",
    core_meaning_en: "Empirical clarity of divine insight; total rejection of ideological coercion where receptive desire is absent.",
    meta_bn: "Empirical Clarity & Total Rejection of Ideological Coercion",
    meta_en: "Empirical Clarity & Total Rejection of Ideological Coercion",
    lexicon_modern_notes: "আলা বাইয়্যিনাতিন মির রাব্বী (عَلَىٰ بَيِّنَةٍۢ مِّن رَّبِّى - আমার রবের পক্ষ থেকে সুস্পষ্ট বৈজ্ঞানিক প্রমাণে)। আনুলযিমুকুমূহ্বা (أَنُلْزِمُكُمُوهَا - আমরা কি তোমাদের ওপর জোর করে চাপিয়ে দেব)।"
  },
  32: {
    modern_translation_bn: "তারা বলল: ‘হে নূহ! তুমি আমাদের সাথে অনেক যুক্তি-তর্ক ও বিতর্ক করেছ (قَدْ جَـٰدَلْتَنَا فَأَكْثَرْتَ جِدَٰلَنَا); অতএব তুমি যদি সত্যিই সত্যবাদী হয়ে থাকো, তবে যার ভয় তুমি আমাদের দেখাচ্ছ সেই প্রতিশ্রুত ধ্বংসাত্মক ক্র্যাশ বা আযাব আমাদের ওপর নিয়ে এসো (فَأْتِنَا بِمَا تَعِدُنَآ)!’",
    modern_translation_en: "They said: 'O Nuh! You have endlessly debated and disputed with us (قَدْ جَـٰدَلْتَنَا فَأَكْثَرْتَ جِدَٰلَنَا); so bring forth upon us that catastrophic punishment with which you threaten us (فَأْتِنَا بِمَا تَعِدُنَآ), if you are indeed truthful!'",
    core_meaning_bn: "যুক্তি-তর্কের পথ পরিহার করে অহংকারী অবাধ্যদের শাস্তি ত্বরান্বিত করার দাম্ভিক আহ্বান।",
    core_meaning_en: "Hubristic termination of rational dialogue: demand for empirical destruction born of obstinate intellectual fatigue.",
    meta_bn: "Intellectual Fatigue & Hubristic Demand for Catastrophic Proof",
    meta_en: "Intellectual Fatigue & Hubristic Demand for Catastrophic Proof",
    lexicon_modern_notes: "জাদালতানা (جَـٰدَلْتَنَا - আমাদের সাথে বিতর্ক করেছ)। ফা’তিনা বিমা তা‘ইদুনা (فَأْتِنَا بِمَا تَعِدُنَآ - যার হুমকি দিচ্ছ তা নিয়ে এসো)।"
  },
  35: {
    modern_translation_bn: "নাকি তারা প্রোপাগান্ডা চালিয়ে বলে: ‘সে নিজেই এই কিতাব বানিয়ে উদ্ভাবন করেছে (ٱفْتَرَىٰهُ)’? বলো: ‘আমি যদি এটি নিজে বানিয়ে থাকি, তবে সেই সিস্টেমিক অপরাধের দায় আমার নিজের ওপরই বর্তাবে (فَعَلَىَّ إِجْرَامِى); আর তোমরা যে অপরাধ ও মিথ্যাচার চালাচ্ছ তার দায় থেকে আমি সম্পূর্ণ মুক্ত (وَأَنَا۠ بَرِىٓءٌۭ مِّمَّا تُجْرِمُونَ)!’",
    modern_translation_en: "Or do they fabricate claims: 'He has invented it himself (ٱفْتَرَىٰهُ)'? Say: 'If I have forged it, upon me alone rests my crime (فَعَلَىَّ إِجْرَامِى); but I am utterly disassociated from the continuous crimes you commit (وَأَنَا۠ بَرِىٓءٌۭ مِّمَّا تُجْرِمُونَ)!'",
    core_meaning_bn: "কুরআন মানব রচিত হওয়ার মিথ্যা অপবাদ খণ্ডন এবং ব্যক্তিগত জবাবদিহিতার নীতি।",
    core_meaning_en: "Refutation of literary fabrication allegations; strict isolation of criminal liability between prophet and accusers.",
    meta_bn: "Refutation of Fabrication Allegations & Liability Boundaries",
    meta_en: "Refutation of Fabrication Allegations & Liability Boundaries",
    lexicon_modern_notes: "ইফতারাহু (ٱفْتَرَىٰهُ - নিজে বানিয়ে নিয়েছে)। ইজরামী (إِجْرَامِى - আমার সিস্টেমিক অপরাধ)। বারীউন (بَرِىٓءٌۭ - দায়মুক্ত)।"
  },
  36: {
    modern_translation_bn: "আর নূহের কাছে ওহী মারফত এই নির্দেশিকা ডাউনলিংক করা হলো যে: ‘অতীতে যারা বিশ্বাস স্থাপন করেছে তারা ছাড়া তোমার জাতির আর কোনো নতুন ব্যক্তি কখনোই বিশ্বাসী হবে না; অতএব তারা যে সমস্ত ধ্বংসাত্মক অপকর্ম করছে তা নিয়ে তুমি সামান্যতম হতাশ বা ব্যথিত (فَلَا تَبْتَئِسْ) হয়ো না!’",
    modern_translation_en: "And it was downlinked unto Nuh through revelation: 'None of your people will ever establish faith except those who have already believed; so do not be sorrowful or distressed (فَلَا تَبْتَئِسْ) over what corrupt algorithms they execute!'",
    core_meaning_bn: "নূহ (আঃ)-কে জাতির চূড়ান্ত পথভ্রষ্টতা সম্পর্কে জানানো এবং তাদের আচরণে দুঃখ না পাওয়ার সান্ত্বনা।",
    core_meaning_en: "Telemetric notification of demographic saturation: zero future conversions, instructing the prophet to cease emotional distress.",
    meta_bn: "Demographic Saturation & Ceasing Emotional Distress",
    meta_en: "Demographic Saturation & Ceasing Emotional Distress",
    lexicon_modern_notes: "উহিয়া ইলা নূহ (وَأُوحِىَ إِلَىٰ نُوحٍ - নূহের প্রতি ওহী অবতীর্ণ হলো)। লা তাবতায়িস (فَلَا تَبْتَئِسْ - দুঃখিত বা হতাশ হয়ো না)।"
  },
  37: {
    modern_translation_bn: "‘এবং আমাদের সার্বক্ষণিক পর্যবেক্ষণে ও প্রত্যক্ষ টেলিমেট্রিতে (بِأَعْيُنِنَا) এবং আমাদের ওহীর নির্দেশনামা অনুযায়ী (وَوَحْيِنَا) তুমি সেই বিশাল hydrodynamic জলযান বা জাহাজ নির্মাণ করো (وَٱصْنَعِ ٱلْفُلْكَ); আর যারা সিস্টেমিক অবিচার ও জুলুম করেছে তাদের ব্যাপারে তুমি আমার কাছে কোনো সুপারিশ বা আবেদন করবে না—নিশ্চয়ই তারা মহা-প্লাবনের তরলে নিমজ্জিত ও নিশ্চিহ্ন হতে যাচ্ছে (إِنَّهُم مُّغْرَقُونَ)!’",
    modern_translation_en: "'And construct the hydrodynamic vessel or ark under Our direct surveillance and telemetry (بِأَعْيُنِنَا) and according to Our downlinked engineering specifications (وَوَحْيِنَا); and do not plead with Me regarding those who committed systemic oppression—for they are deterministically decreed to be drowned and dissolved (إِنَّهُم مُّغْرَقُونَ)!'",
    core_meaning_bn: "ঐশী তত্ত্বাবধান ও প্রকৌশল অনুযায়ী কিশতি নির্মাণ এবং জালেমদের অবধারিত সলিল সমাধির ঘোষণা।",
    core_meaning_en: "Engineering mandate to construct the hydrodynamic vessel under divine surveillance; strict prohibition against interceding for doomed oppressors.",
    meta_bn: "Hydrodynamic Engineering Mandate & Non-Intercession for Oppressors",
    meta_en: "Hydrodynamic Engineering Mandate & Non-Intercession for Oppressors",
    lexicon_modern_notes: "ইসনা‘ইল ফুলকা বি-আইয়ুনিনা (وَٱصْنَعِ ٱلْفُلْكَ بِأَعْيُنِنَا - আমাদের সরাসরি পর্যবেক্ষণে জাহাজ বানাও)। মুগরাক্বূন (مُّغْرَقُونَ - নিমজ্জিত ও নিশ্চিহ্ন হতে যাওয়া)।"
  },
  38: {
    modern_translation_bn: "আর সে জাহাজটি প্রকৌশলগতভাবে নির্মাণ করতে লাগল; আর যখনই তার জাতির নেতৃস্থানীয় প্রভাবশালী ব্যক্তিরা তার পাশ দিয়ে অতিক্রম করত, তারা তাকে নিয়ে তীব্র বিদ্রূপ ও উপহাস করত (سَخِرُوا۟ مِنْهُ); সে বলল: ‘আজ যদি তোমরা আমাদের নিয়ে উপহাস করো, তবে খুব শীঘ্রই আমরাও তোমাদের নিয়ে ঠিক তেমনই উপহাস করব যেমন উপহাস আজ তোমরা করছ!’",
    modern_translation_en: "And he began constructing the vessel; and whenever the elite chieftains of his people passed by him, they derided and mocked him (سَخِرُوا۟ مِنْهُ); he countered: 'If you mock us now, we shall surely ridicule you just as you ridicule us!'",
    core_meaning_bn: "শুষ্ক ভূমিতে কিশতি নির্মাণ দেখে জাতির বিদ্রূপ এবং নূহ (আঃ)-এর আত্মবিশ্বাসী প্রত্যুত্তর।",
    core_meaning_en: "Skeptical derision of inland naval engineering; confident warning of an impending cognitive role-reversal during catastrophe.",
    meta_bn: "Derision of Inland Naval Engineering & Impending Role-Reversal",
    meta_en: "Derision of Inland Naval Engineering & Impending Role-Reversal",
    lexicon_modern_notes: "সাখিরূ মিনহু (سَخِرُوا۟ مِنْهُ - তাকে উপহাস করল)। নাসখারু মিনকুম (نَسْخَرُ مِنكُمْ - আমরাও তোমাদের নিয়ে উপহাস করব)।"
  },
  39: {
    modern_translation_bn: "‘অতঃপর তোমরা খুব শীঘ্রই জানতে পারবে—কার ওপর নেমে আসে চরম লাঞ্ছনাদায়ক ও ধ্বংসাত্মক কারেক্টিভ শাস্তি (عَذَابٌۭ يُخْزِيهِ), এবং কার ওপর স্থায়ী শাস্তির এন্ট্রপিক ফিল্ড অবধারিত হয় (وَيَحِلُّ عَلَيْهِ عَذَابٌۭ مُّقِيمٌ)!’",
    modern_translation_en: "'Then you will soon know upon whom descends a humiliating corrective catastrophe (عَذَابٌۭ يُخْزِيهِ), and upon whom strikes an everlasting, permanent punishment (وَيَحِلُّ عَلَيْهِ عَذَابٌۭ مُّقِيمٌ)!'",
    core_meaning_bn: "লাঞ্ছনাদায়ক পার্থিব আযাব এবং পরকালের চিরস্থায়ী শাস্তির ঘোষণা।",
    core_meaning_en: "Forecasting the dichotomy of immediate humiliating collapse followed by perpetual thermodynamic confinement.",
    meta_bn: "Humiliating Collapse & Perpetual Thermodynamic Confinement",
    meta_en: "Humiliating Collapse & Perpetual Thermodynamic Confinement",
    lexicon_modern_notes: "আযাবুন ইউখযীহি (عَذَابٌۭ يُخْزِيهِ - লাঞ্ছনাদায়ক শাস্তি)। আযাবুম মুক্বীম (عَذَابٌۭ مُّقِيمٌ - চিরস্থায়ী অপরিবর্তনীয় শাস্তি)।"
  },
  40: {
    modern_translation_bn: "অবশেষে যখন আমাদের নির্ধারিত সিস্টেমিক ডিক্রি ও আদেশ সমাগত হলো (جَآءَ أَمْرُنَا) এবং ভূগর্ভস্থ ভূ-তাপীয় প্রেসার চেম্বার ও তান্নূর থেকে প্রবল তরল বিস্ফোরিত হলো (وَفَارَ ٱلتَّنُّورُ), তখন আমরা নির্দেশ দিলাম: ‘এই জলযানে প্রতিটি প্রাণীর জোড়া থেকে এক জোড়া করে নর-মাদী তুলে নাও (ٱحْمِلْ فِيهَا مِن كُلٍّۢ زَوْجَيْنِ ٱثْنَيْنِ), এবং তোমার পরিবারকেও—যাদের ব্যাপারে পূর্বে ধ্বংসের রায় নির্ধারিত হয়েছে তারা ব্যতীত; আর যারা সত্যে রেজোন্যান্ট বিশ্বাস স্থাপন করেছে তাদেরও আরোহণ করাও’; বস্তুত তার সাথে অতি অল্পসংখ্যক নোডই (قَلِيلٌۭ) বিশ্বাস স্থাপন করেছিল!",
    modern_translation_en: "Until when Our systemic command arrived (جَآءَ أَمْرُنَا) and the pressurized geothermal fissure and subterranean chamber erupted with boiling surges (وَفَارَ ٱلتَّنُّورُ), We commanded: 'Load into the vessel a mating pair of every living biological species (ٱحْمِلْ فِيهَا مِن كُلٍّۢ زَوْجَيْنِ ٱثْنَيْنِ), along with your household—except those against whom the decree of destruction has already preceded—and whoever has established resonant faith'; and none had believed along with him except a meager few (قَلِيلٌۭ)!",
    core_meaning_bn: "মহাপ্লাবনের সূচনা, তান্নূর থেকে পানির উদগীরণ এবং কিশতিতে প্রতিটি প্রাণীর জোড়া ও বিশ্বাসীদের ওঠানোর ঐশী আদেশ।",
    core_meaning_en: "Activation of the catastrophic geological fissure (Tannur) and the preservation of biological biodiversity via mating pairs in the vessel.",
    meta_bn: "Geothermal Eruption & Biological Biodiversity Preservation",
    meta_en: "Geothermal Eruption & Biological Biodiversity Preservation",
    lexicon_modern_notes: "ফারা আত-তান্নূর (وَفَارَ ٱلتَّنُّورُ - ভূগর্ভস্থ অগ্নিকুণ্ড বা প্রেশার চেম্বার থেকে জল বিস্ফোরণ)। যাওজাইনিন ইছনাইন (زَوْجَيْنِ ٱثْنَيْنِ - প্রতিটি প্রজাতির এক জোড়া নর-নারী)।"
  },
  45: {
    modern_translation_bn: "আর নূহ তার সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালকের দরবারে আকুল প্রার্থনা জানিয়ে বলল: ‘হে আমার রব! নিশ্চয়ই আমার এই সন্তান আমার নিজস্ব বায়োলজিক্যাল পরিবারের সদস্য (إِنَّ ٱبْنِى مِنْ أَهْلِى); আর নিশ্চয়ই আপনার প্রতিশ্রুতি পরম সত্য (وَإِنَّ وَعْدَكَ ٱلْحَقُّ), এবং আপনিই সকল বিচারক ও কন্ট্রোলারের মধ্যে সর্বোত্তম পরম সুবিচারক (وَأَنتَ أَحْكَمُ ٱلْحَـٰكِمِينَ)!’",
    modern_translation_en: "And Nuh called out unto his Supreme System Architect, saying: 'O my Lord! Indeed, my son is of my biological family (إِنَّ ٱبْنِى مِنْ أَهْلِى); and surely Your promise is absolute truth (وَإِنَّ وَعْدَكَ ٱلْحَقُّ), and You are the most just and supreme of all judges and deciders (وَأَنتَ أَحْكَمُ ٱلْحَـٰكِمِينَ)!'",
    core_meaning_bn: "সন্তানের জন্য নূহ (আঃ)-এর ব্যাকুল দোয়া এবং আল্লাহর প্রতিশ্রুতি ও চূড়ান্ত বিচারের প্রতি গভীর আস্থা।",
    core_meaning_en: "Nuh's paternal emotional telemetry querying family covenants, yielding to the absolute equity of the Supreme Arbiter.",
    meta_bn: "Paternal Emotional Telemetry vs Absolute Equity of Divine Decrees",
    meta_en: "Paternal Emotional Telemetry vs Absolute Equity of Divine Decrees",
    lexicon_modern_notes: "ইবনী মিন আহলী (ٱبْنِى مِنْ أَهْلِى - আমার ছেলে আমার পরিবারের)। ওয়া‘দুকাল হাক্ক (وَعْدَكَ ٱلْحَقُّ - আপনার ওয়াদা সত্য)। আহকামুল হাকিমীন (أَحْكَمُ ٱلْحَـٰكِمِينَ - বিচারকদের শ্রেষ্ঠ বিচারক)।"
  },
  46: {
    modern_translation_bn: "তিনি বললেন: ‘হে নূহ! নিশ্চয়ই সে তোমার সত্যের আদর্শিক পরিবারের অন্তর্ভুক্ত নয় (إِنَّهُۥ لَيْسَ مِنْ أَهْلِكَ); নিশ্চয়ই তার কর্মপ্রবাহ ছিল অত্যন্ত ত্রুটিপূর্ণ ও অসামঞ্জস্যপূর্ণ এক আমল (إِنَّهُۥ عَمَلٌ غَيْرُ صَـٰلِحٍۢ); অতএব যে বিষয়ে তোমার পূর্ণ বৈজ্ঞানিক জ্ঞান ও ডেটা নেই সে বিষয়ে আমার কাছে আবেদন কোরো না (فَلَا تَسْـَٔلْنِ مَا لَيْسَ لَكَ بِهِۦ عِلْمٌ); নিশ্চয়ই আমি তোমাকে উপদেশ দিচ্ছি যেন তুমি আবেগতাড়িত অজ্ঞদের (ٱلْجَـٰهِلِينَ) অন্তর্ভুক্ত না হও!’",
    modern_translation_en: "He decreed: 'O Nuh! He is not truly of your aligned family (إِنَّهُۥ لَيْسَ مِنْ أَهْلِكَ); for indeed his operational pattern was corrupt and unrighteous (إِنَّهُۥ عَمَلٌ غَيْرُ صَـٰلِحٍۢ); so do not petition Me regarding that of which you lack empirical knowledge and complete data (فَلَا تَسْـَٔلْنِ مَا لَيْسَ لَكَ بِهِۦ عِلْمٌ); I admonish you lest you become among the emotionally uninformed (ٱلْجَـٰهِلِينَ)!'",
    core_meaning_bn: "রক্তের সম্পর্কের চেয়ে ঈমানের আদর্শিক সম্পর্কের অগ্রাধিকার এবং অজ্ঞতাবশত দোয়া করা থেকে বিরত থাকার নির্দেশ।",
    core_meaning_en: "Supremacy of ideological coherence over biological consanguinity; reprimand against emotional appeals lacking systemic data.",
    meta_bn: "Ideological Coherence Over Biological Consanguinity",
    meta_en: "Ideological Coherence Over Biological Consanguinity",
    lexicon_modern_notes: "লাইসা মিন আহলিকা (لَيْسَ مِنْ أَهْلِكَ - সে তোমার আদর্শিক সিস্টেমের অংশ নয়)। ‘আমালুন গাইরু সালিহ (عَمَلٌ غَيْرُ صَـٰلِحٍۢ - অসৎ ও ত্রুটিপূর্ণ আচরণ)। জাহিলীন (ٱلْجَـٰهِلِينَ - অজ্ঞ/আবেগতাড়িত)।"
  },
  47: {
    modern_translation_bn: "সে বলল: ‘হে আমার সুপ্রীম রব! আমি আপনার নিকট আশ্রয় প্রার্থনা করছি যেন যে বিষয়ে আমার পূর্ণ বৈজ্ঞানিক জ্ঞান নেই সে বিষয়ে আপনার কাছে কোনো অযৌক্তিক প্রার্থনা না করি; আর আপনি যদি আমাকে ক্ষমা না করেন এবং আপনার সুরক্ষা ও রহমতের ফিল্টারে আবৃত না করেন, তবে আমি চূড়ান্তভাবে ক্ষতিগ্রস্ত ও দেউলিয়াদের (ٱلْخَـٰسِرِينَ) অন্তর্ভুক্ত হয়ে পড়ব!’",
    modern_translation_en: "He said: 'O my Lord! I seek refuge with You from asking You that of which I have no empirical knowledge; and unless You forgive my telemetry and envelop me in Your protective mercy, I shall surely be among the ruined losers (ٱلْخَـٰسِرِينَ)!'",
    core_meaning_bn: "ভুল বুঝতে পেরে নূহ (আঃ)-এর তাত্ক্ষণিক ক্ষমা প্রার্থনা এবং আল্লাহর রহমতের ওপর পূর্ণ সমর্পণ।",
    core_meaning_en: "Immediate recalibration and repentance of the prophetic node upon receiving divine instruction, seeking sheltering grace.",
    meta_bn: "Prophetic Recalibration & Refuge from Ignorant Petitioning",
    meta_en: "Prophetic Recalibration & Refuge from Ignorant Petitioning",
    lexicon_modern_notes: "আ‘ঊযু বিকা (أَعُوذُ بِكَ - আপনার নিকট আশ্রয় চাই)। তাগফির লী (تَغْفِرْ لِى - আমাকে ক্ষমা ও সংস্কার করবেন)। আল-খাসিরীন (ٱلْخَـٰسِرِينَ - দেউলিয়া ও ক্ষতিগ্রস্ত)।"
  },
  48: {
    modern_translation_bn: "ঘোষণা করা হলো: ‘হে নূহ! আমাদের পক্ষ থেকে পরম শান্তি, নিরাপত্তা ও সার্বিক বরকতের সাথে অবতরণ করো (ٱهْبِطْ بِسَلَـٰمٍۢ مِّنَّا وَبَرَكَـٰتٍ)—তোমার ওপর এবং তোমার সাথে যারা রয়েছে তাদের মধ্য থেকে উদ্ভূত অনাগত ভবিষ্যত জাতিসমূহের ওপর; আর এমন কিছু জাতিও আসবে যাদের আমরা সাময়িক পার্থিব সমৃদ্ধি উপভোগ করতে দেব, অতঃপর তাদের আমাদের পক্ষ থেকে স্পর্শ করবে এক যন্ত্রণাদায়ক কারেক্টিভ শাস্তি!’",
    modern_translation_en: "It was decreed: 'O Nuh! Disembark in peace and security from Us and with abundant blessings (ٱهْبِطْ بِسَلَـٰمٍۢ مِّنَّا وَبَرَكَـٰتٍ)—upon you and upon future civilizations descending from those who are with you; but there will also be populations whom We will grant temporal worldly utility, whereafter an agonizing corrective retribution from Us will seize them!'",
    core_meaning_bn: "মহাপ্লাবনের পর কিশতি থেকে শান্তি ও বরকতের সাথে অবতরণ এবং অনাগত প্রজন্মের কল্যাণ ও শাস্তির ঐতিহাসিক চিত্র।",
    core_meaning_en: "Post-deluge disembarkation with foundational equilibrium and blessing, establishing new civilizational lineages with future forks.",
    meta_bn: "Post-Deluge Re-Genesis & Generational Forking",
    meta_en: "Post-Deluge Re-Genesis & Generational Forking",
    lexicon_modern_notes: "ইহবিত বি-সালাম (ٱهْبِطْ بِسَلَـٰمٍۢ - পরম শান্তি ও নিরাপত্তায় অবতরণ করো)। বারাকাত (وَبَرَكَـٰتٍ - প্রাচুর্য ও বরকত)।"
  },
  49: {
    modern_translation_bn: "এগুলো হলো অতীত ইন্দ্রিয়াতীত ইতিহাসের কিছু গুরুত্বপূর্ণ ডাটা ও গায়েবের সংবাদ (مِنْ أَنۢبَآءِ ٱلْغَيْبِ)—যা আমরা ওহীর মাধ্যমে তোমার প্রসেসরে ডাউনলিংক করছি; এর পূর্বে তুমি নিজে এবং তোমার জাতি এ সম্পর্কে কোনো বৈজ্ঞানিক তথ্য জানতে না; অতএব ধৈর্য ও সিস্টেমিক অবিচলতা বজায় রাখো (فَٱصْبِرْ); নিশ্চয়ই চূড়ান্ত সাফল্য ও কল্যাণ মুত্তাকী ও সতর্ক নোডদের (لِلْمُتَّقِينَ) জন্যই নির্ধারিত!",
    modern_translation_en: "These are among the critical historical datasets of the unseen past (مِنْ أَنۢبَآءِ ٱلْغَيْبِ)—which We downlink unto your processor through divine revelation; neither you nor your community possessed knowledge of them prior to this; so maintain resilient perseverance (فَٱصْبِرْ); surely the ultimate victory belongs to the vigilant, calibrated nodes (لِلْمُتَّقِينَ)!",
    core_meaning_bn: "কুরআনে বর্ণিত প্রাচীন ইতিহাসের সত্যতা, ওহীর নির্ভরযোগ্যতা এবং ধৈর্যশীল মুত্তাকীদের চূড়ান্ত বিজয়।",
    core_meaning_en: "Historic datasets of the unseen transmitted via revelation to calibrate the prophet, guaranteeing ultimate equilibrium for vigilant nodes.",
    meta_bn: "Downlinking Historic Datasets of the Unseen & Final Victory",
    meta_en: "Downlinking Historic Datasets of the Unseen & Final Victory",
    lexicon_modern_notes: "মিন আম্বা-ইল গাইব (مِنْ أَنۢبَآءِ ٱلْغَيْبِ - অদৃশ্য অতীতের সংবাদের ডাটাবেজ)। ফাসবির (فَٱصْبِرْ - অবিচল ধৈর্য রাখো)। লিল-মুত্তাক্বীন (لِلْمُتَّقِينَ - সচেতন সতর্কদের জন্য)।"
  },
  51: {
    modern_translation_bn: "‘হে আমার জাতি! আমি তোমাদের কাছে এই ওওএস নির্দেশনার জন্য কোনো বস্তুগত পারিশ্রমিক বা সম্পদ দাবি করছি না (لَآ أَسْـَٔلُكُمْ عَلَيْهِ أَجْرًا); আমার পারিশ্রমিক একমাত্র তাঁরই দায়িত্বে—যিনি আমাকে সৃষ্টি ও কোডিং করেছেন (فَطَرَنِى); তবুও কি তোমরা তোমাদের বিচারবুদ্ধি ও কগনিটিভ প্রসেসর প্রয়োগ করবে না (أَفَلَا تَعْقِلُونَ)?’",
    modern_translation_en: "'O my people! I demand of you no material compensation or wage for this guidance (لَآ أَسْـَٔلُكُمْ عَلَيْهِ أَجْرًا); my compensation rests exclusively with the One who originated and engineered me (فَطَرَنِى); will you not then exercise your cognitive intellect (أَفَلَا تَعْقِلُونَ)?'",
    core_meaning_bn: "নবীগণের নিঃস্বার্থ দাওয়াত এবং মানুষের প্রতি বুদ্ধি-বিবেক খাটানোর যৌক্তিক আহ্বান।",
    core_meaning_en: "Uncompromising selflessness of prophetic broadcast: zero demand for compensation, directing focus to the Primary Originator.",
    meta_bn: "Zero-Compensation Guidance & Appeal to Primary Originator",
    meta_en: "Zero-Compensation Guidance & Appeal to Primary Originator",
    lexicon_modern_notes: "লা আস’আলুকুম আলাইহি আজরা (لَآ أَسْـَٔلُكُمْ عَلَيْهِ أَجْرًا - কোনো পারিশ্রমিক চাই না)। ফাতারানী (فَطَرَنِى - যিনি আমাকে তৈরি করেছেন)। তা‘ক্বিলূন (تَعْقِلُونَ - বুদ্ধি প্রয়োগ করা)।"
  },
  52: {
    modern_translation_bn: "‘আর হে আমার জাতি! তোমরা তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালকের কাছে ক্ষমা ও সিস্টেম সংস্কার প্রার্থনা করো (ٱسْتَغْفِرُوا۟ رَبَّكُمْ), অতঃপর অনুশোচনার সাথে তাঁর দিকে ফিরে এসো; তিনি তোমাদের ওপর আকাশ থেকে প্রচুর মহাজাগতিক বারিধারা ও বৃষ্টি বর্ষণ করবেন (يُرْسِلِ ٱلسَّمَآءَ عَلَيْكُم مِّدْرَارًۭا), এবং তোমাদের বিদ্যমান শক্তির সাথে আরও বহুগুণ বাড়তি শক্তি ও ক্ষমতা বৃদ্ধি করে দেবেন (وَيَزِدْكُمْ قُوَّةً إِلَىٰ قُوَّتِكُمْ); আর তোমরা অপরাধী চক্র হিসেবে মুখ ফিরিয়ে নিয়ো না!’",
    modern_translation_en: "'And O my people! Seek forgiveness and error-correction from your Supreme System Architect (ٱسْتَغْفِرُوا۟ رَبَّكُمْ), then return unto Him in operational repentance; He will unleash the atmospheric clouds pouring abundant rain upon you (يُرْسِلِ ٱلسَّمَآءَ عَلَيْكُم مِّدْرَارًۭا), and multiply your existing systemic power with tremendous surplus strength (وَيَزِدْكُمْ قُوَّةً إِلَىٰ قُوَّتِكُمْ); and do not turn away as defiant criminals!'",
    core_meaning_bn: "ইস্তিগফারের পার্থিব ও প্রাকৃতিক বরকত: বৃষ্টিপাত এবং জাতির শক্তি ও সক্ষমতা বৃদ্ধির গ্যারান্টি।",
    core_meaning_en: "Thermodynamic and ecological benefits of societal alignment: optimal atmospheric precipitation and amplification of civilizational power.",
    meta_bn: "Ecological Synchronization & Amplification of Civilizational Power",
    meta_en: "Ecological Synchronization & Amplification of Civilizational Power",
    lexicon_modern_notes: "মিদরারা (مِّدْرَارًۭا - মুষলধারে ফলপ্রসূ বৃষ্টিপাত)। ক্বুওয়াতান ইলা ক্বুউওয়াতিকুম (قُوَّةً إِلَىٰ قُوَّتِكُمْ - শক্তির ওপর বহুগুণ শক্তি বৃদ্ধি)।"
  },
  53: {
    modern_translation_bn: "তারা বলল: ‘হে হূদ! তুমি আমাদের কাছে কোনো প্রত্যক্ষ বৈজ্ঞানিক প্রমাণ বা অলৌকিক সাইন নিয়ে আসোনি (مَا جِئْتَنَا بِبَيِّنَةٍۢ), আর আমরা কেবল তোমার মৌখিক কথায় আমাদের উপাস্যগুলোকে বর্জন করব না (وَمَا نَحْنُ بِتَارِكِىٓ ءَالِهَتِنَا عَن قَوْلِكَ), আর আমরা কখনোই তোমার প্রতি বিশ্বাস স্থাপনকারী হব না!’",
    modern_translation_en: "They replied: 'O Hud! You have not brought us any verifiable empirical miracle or sign (مَا جِئْتَنَا بِبَيِّنَةٍۢ), and we will never abandon our traditional deities merely upon your verbal assertion (وَمَا نَحْنُ بِتَارِكِىٓ ءَالِهَتِنَا عَن قَوْلِكَ), nor shall we ever become believers in you!'",
    core_meaning_bn: "হূদ (আঃ)-এর জাতির একগুঁয়েমি এবং পূর্বপুরুষদের বাতিল ধর্মের অন্ধ অনুসরণ।",
    core_meaning_en: "Obstinate civilizational pushback: demanding reductive sensory spectacles while stubbornly defending ancestral polycentric illusions.",
    meta_bn: "Stubborn Cultural Defense of Ancestral Illusions",
    meta_en: "Stubborn Cultural Defense of Ancestral Illusions",
    lexicon_modern_notes: "মা জি’তানা বি-বাইয়্যিনাহ (مَا جِئْتَنَا بِبَيِّنَةٍۢ - তুমি কোনো প্রমাণ নিয়ে আসোনি)। তারিকী আলিহাতিনা (بِتَارِكِىٓ ءَالِهَتِنَا - আমাদের উপাস্য বর্জনকারী)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 11 Part 1.`);

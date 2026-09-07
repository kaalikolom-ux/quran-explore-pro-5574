const fs = require('fs');
const path = require('path');

const surah1Path = path.join(__dirname, '../public/data/quran/surahs/1.json');
const surah1 = JSON.parse(fs.readFileSync(surah1Path, 'utf8'));

const updates = {
  1: {
    meta_bn: "মহাজাগতিক সোর্স কোড ও সার্বজনীন অনুগ্রহ",
    meta_en: "Cosmic Source Code & Universal Boundless Grace",
    modern_translation_bn: "মহাবিশ্বের মূল সোর্স কোড, পরম অস্তিত্বের একক কর্তৃত্ব ও কেন্দ্রীয় রেফারেন্সের নামে (بِسْمِ اللَّهِ)—যিনি সমগ্র সৃষ্টিজগতের প্রতিটি স্তরে অফুরন্ত শক্তির ফিল্ড ও সার্বজনীন পরম অনুগ্রহদাতা (الرَّحْمَـٰنِ), এবং সচেতন সত্তার প্রতিটি নোডে নিরবচ্ছিন্ন ও সুনির্দিষ্ট পরম দয়া বণ্টনকারী (الرَّحِيمِ)।",
    modern_translation_en: "In the supreme name, singular authority, and universal reference frame of the Cosmic Source of all existence (Bismi-Llah)—the Boundlessly Merciful Sustainer of the universal energy field (Ar-Rahman), the Perpetually Gracious and Resonant Provider to every conscious entity (Ar-Rahim).",
    lexicon_modern_notes: "بِسْمِ اللَّهِ (বিসমিল্লাহ) — ইউনিভার্সাল রেফারেন্স ফ্রেম ও সোর্স কোড: যে কোনো সৃষ্টি বা প্রক্রিয়ার সূচনায় আদি মহাজাগতিক পরম সত্তার আইডেন্টিটি ও কর্তৃত্বের সাথে যুক্ত হওয়া। الرَّحْمَـٰنِ الرَّحِيمِ (আর-রাহমানির রাহিম) — কসমিক ফিল্ড ও স্পেসিফিক গ্রেটার ব্যাকআপ: 'রাহমান' হলো সত্তার আদি সৃষ্টিশীল সর্বব্যাপী করুণা যা স্থান-কালের সমস্ত কণা ও ফিল্ডকে ধারণ করে; আর 'রাহিম' হলো সচেতন প্রাণ ও মানবচেতনার সাথে পরম প্রভুর অবিরাম, লক্ষ্যমুখী ও সুনির্দিষ্ট সংযোগ।"
  },
  2: {
    meta_bn: "মহাজাগতিক সামঞ্জস্য ও সিস্টেম আর্কিটেকচার",
    meta_en: "Universal Harmonic Order & Cosmic System Architect",
    modern_translation_bn: "মহাজাগতিক নিখুঁত ভারসাম্য, গাণিতিক শৃঙ্খলা ও যাবতীয় নান্দনিকতার পূর্ণ স্বীকৃতি ও পরম প্রশংসা একমাত্র আল্লাহর জন্য (الْحَمْدُ لِلَّهِ)—যিনি স্থান-কাল, দৃশ্য-অদৃশ্য মাল্টিভার্স এবং সকল সৃষ্টিজগতের প্রতিটি ইকোসিস্টেমের পরম প্রতিপালক, নিয়ন্ত্রক ও বিবর্তনীয় আর্কিটেক্ট (رَبِّ الْعَالَمِينَ);",
    modern_translation_en: "All ultimate praise, profound gratitude, and intrinsic harmony belong exclusively to God (Al-Hamdu li-Llah)—the Supreme Architect, Sustainer, and Lawmaker of all realms, multiverses, and conscious ecosystems (Rabbi al-'Alameen);",
    lexicon_modern_notes: "الْحَمْدُ (আল-হামদ) — অপ্টিমাল ইকুইলিব্রিয়াম ও সিস্টেমেটিক ফিডব্যাক: সৃষ্টির নিখুঁত কার্যকারিতা ও সুবিন্যাসের স্বতঃস্ফূর্ত পরম স্বীকৃতি। رَبِّ الْعَالَمِينَ (রাব্বিল আলামিন) — কসমিক সাসটেইনার ও মাল্টি-ডোমেইন ডিরেক্টর: 'রব' মূল ধাতু (ر-ب-ب) নির্দেশ করে কোনো জিনিসকে অপূর্ণতা থেকে পর্যায়ক্রমে সর্বোচ্চ উৎকর্ষে নিয়ে যাওয়া; 'আলামিন' (ع-ل-م) বহুবচন হলো জ্ঞানের সকল ডোমেইন, গ্যালাক্টিক কাঠামো, কোয়ান্টাম ফিল্ড এবং বায়োস্ফিয়ারের সামগ্রিক নেটওয়ার্ক।"
  },
  3: {
    meta_bn: "সর্বব্যাপী মহাজাগতিক রহমত ও হোমিওস্ট্যাসিস",
    meta_en: "Boundless Universal Providence & Dynamic Homeostasis",
    modern_translation_bn: "যিনি স্থান-কালের সর্বত্র পরিব্যাপ্ত পরম শক্তির অফুরন্ত দাতা (الرَّحْمَـٰنِ), এবং প্রতিটি স্পন্দিত প্রাণ ও সৃষ্টির অভ্যন্তরে অবিরাম পরম সহানুভূতি ও ভারসাম্যের উৎস (الرَّحِيمِ);",
    modern_translation_en: "The Infinitely Compassionate through Whom cosmic balance and vital energy encompass all spacetime (Ar-Rahman), the Ever-Merciful Nurturer sustaining harmony within every living node (Ar-Rahim);",
    lexicon_modern_notes: "الرَّحْمَـٰنِ الرَّحِيمِ (আর-রাহমানির রাহিম) — কসমিক এনার্জি ব্যালান্স ও এন্ট্রপি রেজিস্ট্যান্স: সৃষ্টিজগতের ধ্বংস ও বিশৃঙ্খলা (Entropy) প্রতিহত করে জীবন ও সৃষ্টির অনুকূল ধারাবাহিকতা বজায় রাখার পরম মহাজাগতিক বিধান।"
  },
  4: {
    meta_bn: "চূড়ান্ত ফলাফল ও মহাজাগতিক অডিট ফেজ",
    meta_en: "Ultimate Causal Accountability & Cosmological Audit",
    modern_translation_bn: "যিনি সমগ্র জীবনব্যবস্থা ও কার্যকারণ পরম্পরার চূড়ান্ত ফলাফল নির্ধারণ, কর্মফলের নিখুঁত অডিট এবং মহাজাগতিক বিচার দিবসের একক সার্বভৌম অধিপতি (مَالِكِ يَوْمِ الدِّينِ);",
    modern_translation_en: "The Absolute Sovereign and Ultimate Auditor of the Day of Causal Reckoning, Recompense, and Definitive Cosmic Justice (Maliki Yawmi-d-Deen);",
    lexicon_modern_notes: "مَالِكِ يَوْمِ الدِّينِ (মালিকি ইয়াওমিদ দ্বীন) — কসমিক অডিট ও কজালিটি রেজোলিউশন: 'মালিক' হলো নিরঙ্কুশ মালিকানা ও কমান্ড। 'দ্বীন' (দাল-ইয়া-নূন) মূলত ঋণ পরিশোধ, কর্মের নিখুঁত প্রতিদান ও বিচারব্যবস্থা। কোয়ান্টাম ও তথ্য সংরক্ষণ নীতি অনুযায়ী প্রতিটি কাজের ইনফরমেশন কনজার্ভড থাকে, যা চূড়ান্ত বিচার দিবসে তার অখণ্ড ফলাফল প্রকাশ করবে।"
  },
  5: {
    meta_bn: "চেতনার পূর্ণ সমর্পণ ও সেন্ট্রাল রিসোর্স কোয়েরি",
    meta_en: "Cognitive Synchronization & Central Resource Invocation",
    modern_translation_bn: "আমরা কেবল আপনারই সার্বভৌম বিধানের সাথে আমাদের চেতনাকে পূর্ণ সমর্পণ ও সিনক্রোনাইজ করি (إِيَّاكَ نَعْبُدُ), এবং যেকোনো সংকট ও অগ্রযাত্রায় কেবল আপনার পরম সোর্সের কাছেই শক্তি, দিশা ও সক্ষমতা প্রার্থনা করি (وَإِيَّاكَ نَسْتَعِينُ)।",
    modern_translation_en: "You alone do we align our entire consciousness and devotion with (Iyyaka na'budu), and from You alone do we seek fundamental sustenance, guidance, and empowerment (wa Iyyaka nasta'een).",
    lexicon_modern_notes: "إِيَّاكَ نَعْبُدُ (ইয়্যাকা নাবুদু) — কগনিটিভ অ্যালাইনমেন্ট ও একমুখী আনুগত্য: 'ইবাদত' মানে চরম বিনম্রতা ও বিধান মেনে চলা; মানবীয় চেতনার বিভ্রান্তি দূর করে একক স্রষ্টার সাথে নিউরাল ও আত্মিক সামঞ্জস্য সাধন। وَإِيَّاكَ نَسْتَعِينُ (ওয়া ইয়্যাকা নাস্তাঈন) — প্রাইমারি এনার্জি ও গাইডেন্স রিকোয়েস্ট: সৃষ্টি জগতের দ্বিতীয় কোনো পরাশক্তি নয়, সরাসরি মূল আর্কিটেক্টের কাছ থেকে ব্যাকআপ চাওয়া।"
  },
  6: {
    meta_bn: "সর্বোত্তম গতিপথ ও সত্যে অবিচলতার আবেদন",
    meta_en: "Optimal Trajectory & Upright Cognitive Guidance",
    modern_translation_bn: "আমাদেরকে সেই অটল, নির্ভুল ও সামঞ্জস্যপূর্ণ মূল গতিপথে অবিচল পরিচালনা করুন (اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ)—যা সকল বিভ্রান্তি ও বিচ্যুতির ঊর্ধ্বে এক শাশ্বত সত্যের পথ;",
    modern_translation_en: "Continuously guide and establish our trajectory upon the straight, optimal, and infallible path of immutable truth (Ihdinas-Sirat al-Mustaqeem)—",
    lexicon_modern_notes: "الصِّرَاطَ الْمُسْتَقِيمَ (সিরাতাল মুস্তাকীম) — অপ্টিমাইজড ট্র্যাজেক্টরি ও পরম সত্যের পথ: 'সিরাত' হলো সুস্পষ্ট প্রশস্ত রাজপথ, আর 'মুস্তাকীম' (ক্বাফ-ওয়াও-মীম) হলো যা সম্পূর্ণ খাড়া, সুদৃঢ়, বক্রতাহীন ও অপরিবর্তনীয়। পদার্থবিজ্ঞানের 'জিওডেসিক' বা সংক্ষিপ্ততম সুষম পথের মতো, এটি মানবিক জীবনের আত্মিক ও নৈতিক পরম ভারসাম্যপূর্ণ পথ।"
  },
  7: {
    meta_bn: "অনুগ্রহপ্রাপ্তদের গতিপথ ও অবক্ষয়-বিভ্রান্তি ফিল্টারিং",
    meta_en: "Enlightened Trajectory vs. Intentional Distortion and Cognitive Drift",
    modern_translation_bn: "সেই সকল মানুষের গতিপথে—যাদেরকে আপনি সত্যজ্ঞান, প্রজ্ঞা ও অফুরন্ত অনুগ্রহে ধন্য করেছেন (أَنْعَمْتَ عَلَيْهِمْ); তাদের পথে নয়—যারা সত্যের সুস্পষ্ট প্রমাণ পাওয়ার পরও ইচ্ছাকৃত বিদ্রোহ করে অবক্ষয় ও ক্রোধ টেনে এনেছে (الْمَغْضُوبِ عَلَيْهِمْ), এবং তাদের পথেও নয়—যারা সঠিক দিশা ও ভারসাম্য হারিয়ে বিভ্রান্তিতে লক্ষ্যচ্যুত হয়েছে (الضَّالِّينَ)।",
    modern_translation_en: "The path of those upon whom You have bestowed divine illumination, wisdom, and boundless grace (An'amta 'alayhim); not of those who consciously defied the truth, incurring systemic wrath and degradation (Al-Maghdubi 'alayhim), nor of those who lost their directional compass and strayed into confusion (Ad-Dalleen).",
    lexicon_modern_notes: "أَنْعَمْتَ (আনআমতা) — পজিটিভ ভাইব্রেশন ও হেদায়াতের নিয়ামত: প্রজ্ঞা, শান্তি ও নৈতিক নিরাপত্তার স্থায়ী প্রাচুর্য। الْمَغْضُوبِ عَلَيْهِمْ (মাগদূবি আলাইহিম) — সত্য জেনে অবাধ্যতা ও সিস্টেমিক রেট্রোব্রেট: সত্যকে জেনেও স্বার্থের জন্য তা অস্বীকার করার মনস্তাত্ত্বিক পরিণতি। الضَّالِّينَ (দ্বাল্লীন) — ভেক্টর ড্রিফ্ট ও বিভ্রান্তি: স্পষ্ট লক্ষ্য থেকে বিচ্যুত হয়ে অন্ধ বিশ্বাস ও কুসংস্কারে হারিয়ে যাওয়া।"
  }
};

surah1.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;
    a.conventional_bn = a.conventional_bn || a.translation_bn;
    a.conventional_en = a.conventional_en || a.translation_en;
    if (a.metadata) {
      a.metadata.theme = u.meta_bn;
      a.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    }
  }
});

fs.writeFileSync(surah1Path, JSON.stringify(surah1, null, 2), 'utf8');
console.log('✅ Successfully updated Surah 1 (Al-Fatihah) with 100% modern scientific translations and lexicons!');

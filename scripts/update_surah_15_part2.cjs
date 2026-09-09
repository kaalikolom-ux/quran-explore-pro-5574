const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/15.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  36: {
    modern_translation_bn: "সে বলল: ‘হে আমার সুপ্রীম সিস্টেম আর্কিটেক্ট! তবে আমাকে সেই দিন পর্যন্ত অবকাশ ও সেশন লাইফ দিন—যেদিন সমগ্র সৃষ্টিকে পুনরায় সক্রিয় ও পুনরুত্থিত করা হবে (إِلَىٰ يَوْمِ يُبْعَثُونَ)!’",
    modern_translation_en: "He pleaded: 'O my Supreme System Architect! Grant me operational deferment and runtime until the Day when all conscious nodes are re-activated and resurrected (إِلَىٰ يَوْمِ يُبْعَثُونَ)!'",
    core_meaning_bn: "কিয়ামত পর্যন্ত মানুষকে বিভ্রান্ত করার জন্য ইবলিসের সময় প্রার্থনা।",
    core_meaning_en: "The entropic adversary requesting prolonged runtime to execute deception until universal resurrection.",
    meta_bn: "Request for Operational Deferment Until Resurrection",
    meta_en: "Request for Operational Deferment Until Resurrection",
    lexicon_modern_notes: "ফা-আনযিরনী (فَأَنظِرْنِى - আমাকে অবকাশ/সময়কাল দাও)। ইউব‘আছূন (يُبْعَثُونَ - পুনরায় উত্থিত/পুনরুজ্জীবিত করা হবে)।"
  },
  37: {
    modern_translation_bn: "সুপ্রীম অথরিটি ঘোষণা করলেন: ‘নিশ্চয়ই তোমাকে অবকাশ ও সাময়িক অপারেটিং এক্সেস দেওয়া হলো (فَإِنَّكَ مِنَ ٱلْمُنظَرِينَ)।’",
    modern_translation_en: "The Supreme Architect declared: 'Then indeed you are granted temporary runtime among those deferred (فَإِنَّكَ مِنَ ٱلْمُنظَرِينَ).' ",
    core_meaning_bn: "আল্লাহ কর্তৃক ইবলিসের সময় প্রার্থনার অনুমোদন ও অবকাশ দান।",
    core_meaning_en: "Divine authorization of temporary entropic opposition within the cosmic testing framework.",
    meta_bn: "Sanctioned Deferment Within the Testing Matrix",
    meta_en: "Sanctioned Deferment Within the Testing Matrix",
    lexicon_modern_notes: "মিনাল মুনযারীন (مِنَ ٱلْمُنظَرِينَ - অবকাশপ্রাপ্তদের অন্তর্ভুক্ত)।"
  },
  38: {
    modern_translation_bn: "‘একটি সুনির্দিষ্ট ও অপরিবর্তনীয়ভাবে নির্ধারিত পরম মুহূর্ত পর্যন্ত (إِلَىٰ يَوْمِ ٱلْوَقْتِ ٱلْمَعْلُومِ)!’",
    modern_translation_en: "'Until the Day of the Predetermined, Invariant Temporal Coordinate (إِلَىٰ يَوْمِ ٱلْوَقْتِ ٱلْمَعْلُومِ)!'",
    core_meaning_bn: "ইবলিসের অবকাশের সুনির্দিষ্ট সময়সীমা কেবল আল্লাহর জ্ঞানে নির্ধারিত।",
    core_meaning_en: "The absolute boundary condition terminating the entropic adversary's operational window.",
    meta_bn: "Invariant Temporal Boundary of Adversarial Operation",
    meta_en: "Invariant Temporal Boundary of Adversarial Operation",
    lexicon_modern_notes: "আল-ওয়াক্বতিল মা‘লূম (ٱلْوَقْتِ ٱلْمَعْلُومِ - সুনির্দিষ্ট ও নির্ধারিত মুহূর্ত)।"
  },
  39: {
    modern_translation_bn: "সে বলল: ‘হে আমার সুপ্রীম লর্ড! যেহেতু আপনি আমাকে সিগন্যালচ্যুত ও ভ্রান্তির গহ্বরে পর্যবসিত হতে দিয়েছেন, তাই আমিও এই পার্থিব গ্রহে মানুষের জন্য বিভ্রান্তিকর কার্যকলাপকে আকর্ষণীয় ও মনোরম করে উপস্থাপন করব (لَأُزَيِّنَنَّ لَهُمْ فِى ٱلْأَرْضِ), এবং তাদের সবাইকে সম্মিলিতভাবে সত্যচ্যুত ও বিপথগামী করব (وَلَأُغْوِيَنَّهُمْ أَجْمَعِينَ)!’",
    modern_translation_en: "He declared: 'O my Supreme Lord! Because You have judged me as astray, I shall certainly embellish entropic illusions for them across the terrestrial platform (لَأُزَيِّنَنَّ لَهُمْ فِى ٱلْأَرْضِ), and I will seduce them all into comprehensive deviation (وَلَأُغْوِيَنَّهُمْ أَجْمَعِينَ)!'",
    core_meaning_bn: "পার্থিব চাকচিক্যের প্রলোভন দেখিয়ে মানবজাতিকে বিভ্রান্ত করার শয়তানি অঙ্গীকার।",
    core_meaning_en: "The adversarial protocol: beautifying terrestrial illusions and introducing deceptive cognitive bias across humanity.",
    meta_bn: "Cognitive Embellishment and Systematic Human Misdirection",
    meta_en: "Cognitive Embellishment and Systematic Human Misdirection",
    lexicon_modern_notes: "লা-উযায়্যিনান্না (لَأُزَيِّنَنَّ - আকর্ষণীয় ও শোভিত করে উপস্থাপন করব)। লা-উগউইয়ান্নাহুম (وَلَأُغْوِيَنَّهُمْ - তাদের সবাইকে পথভ্রষ্ট ও সংকেতচ্যুত করব)।"
  },
  40: {
    modern_translation_bn: "‘ব্যতিক্রম কেবল তাদের মধ্যে তোমার সেই নিবেদিত বান্দারা—যারা পরম একনিষ্ঠ ও বিশুদ্ধ ফিল্টারে সুরক্ষিত (إِلَّا عِبَادَكَ مِنْهُمُ ٱلْمُخْلَصِينَ)!’",
    modern_translation_en: "'Except for Your devoted, aligned servants among them—the purified, incorruptible nodes of pristine integrity (إِلَّا عِبَادَكَ مِنْهُمُ ٱلْمُخْلَصِينَ)!'",
    core_meaning_bn: "ইখলাস ও একনিষ্ঠতার সাথে আল্লাহর পথে চলা বান্দাদের ওপর শয়তানের প্রভাবহীনতা।",
    core_meaning_en: "The systemic immunity of purified, fully synchronized nodes against entropic deceit.",
    meta_bn: "Systemic Immunity of Purified Aligned Nodes",
    meta_en: "Systemic Immunity of Purified Aligned Nodes",
    lexicon_modern_notes: "আল-মুখলাসীন (ٱلْمُخْلَصِينَ - পরম বিশুদ্ধ, খাদহীন ও একনিষ্ঠ বান্দাগণ)।"
  },
  41: {
    modern_translation_bn: "সুপ্রীম অথরিটি ঘোষণা করলেন: ‘এটিই হলো আমার নির্ধারিত পরম ভারসাম্যপূর্ণ ও সরল সত্যের মহাসড়ক (قَالَ هَـٰذَا صِرَٰطٌ عَلَىَّ مُسْتَقِيمٌ)!’",
    modern_translation_en: "The Supreme Architect declared: 'This is the invariant straight vector and highway incumbent upon Me to preserve (قَالَ هَـٰذَا صِرَٰطٌ عَلَىَّ مُسْتَقِيمٌ)!'",
    core_meaning_bn: "ইখলাসের পথই আল্লাহর কাছে পৌঁছার অটল ও সোজা রাজপথ।",
    core_meaning_en: "The prime cosmic trajectory: absolute systemic integrity leading directly to the Creator.",
    meta_bn: "The Invariant Prime Vector of Systemic Alignment",
    meta_en: "The Invariant Prime Vector of Systemic Alignment",
    lexicon_modern_notes: "সিরাত্বুন মুস্তাক্বীম (صِرَٰطٌ مُسْتَقِيمٌ - সরল, ভারসাম্যপূর্ণ ও সঠিক পথ)।"
  },
  42: {
    modern_translation_bn: "‘নিশ্চয়ই আমার সচেতন ও সমর্পিত বান্দাদের ওপর তোমার কোনো প্রকার পরিচালনা বা নিয়ন্ত্রণ ক্ষমতা নেই (إِنَّ عِبَادِى لَيْسَ لَكَ عَلَيْهِمْ سُلْطَـٰنٌ); কেবল সেই সমস্ত বিভ্রান্ত পথভ্রষ্টরা ছাড়া—যারা স্বেচ্ছায় তোমার এন্ট্রপিক প্ররোচনা অনুসরণ করে (إِلَّا مَنِ ٱتَّبَعَكَ مِنَ ٱلْغَاوِينَ)!’",
    modern_translation_en: "'Verily, over My conscious aligned servants you possess zero algorithmic dominion or compulsive authority (إِنَّ عِبَادِى لَيْسَ لَكَ عَلَيْهِمْ سُلْطَـٰنٌ); except for those deviants who voluntarily synchronize with your entropic misdirection (إِلَّا مَنِ ٱتَّبَعَكَ مِنَ ٱلْغَاوِينَ)!'",
    core_meaning_bn: "মুমিনদের ওপর শয়তানের কোনো ক্ষমতা নেই; কেবল যারা নিজেরা শয়তানের পেছনে ছোটে তারাই পথভ্রষ্ট হয়।",
    core_meaning_en: "Null authority of adversarial deception over conscious sovereign nodes unless voluntarily compromised.",
    meta_bn: "Null Authority Over Sovereign Aligned Consciousness",
    meta_en: "Null Authority Over Sovereign Aligned Consciousness",
    lexicon_modern_notes: "সুলত্বান (سُلْطَـٰنٌ - নিয়ন্ত্রণকারী কর্তৃত্ব বা বলপ্রয়োগের ক্ষমতা)। আল-গাবীন (ٱلْغَاوِينَ - পথভ্রষ্ট ও বিপথগামীরা)।"
  },
  44: {
    modern_translation_bn: "‘তার জন্য রয়েছে সাতটি বিশেষ গেটওয়ে ও এন্ট্রপিক মাত্রা (لَهَا سَبْعَةُ أَبْوَٰبٍۢ); প্রতিটি গেটের জন্য পাপীদের বৈশিষ্ট্য অনুযায়ী সুনির্দিষ্টভাবে বিভক্ত একটি অংশ বরাদ্দ রয়েছে (لِّكُلِّ بَابٍۢ مِّنْهُمْ جُزْءٌۭ مَّقْسُومٌ)!’",
    modern_translation_en: "'For it are seven categorical portals and descending levels of torment (لَهَا سَبْعَةُ أَبْوَٰبٍۢ); for each portal is an apportioned, distinct segment assigned according to their systemic deviation (لِّكُلِّ بَابٍۢ مِّنْهُمْ جُزْءٌۭ مَّقْسُومٌ)!'",
    core_meaning_bn: "জাহান্নামের সাতটি দরজা এবং পাপের শ্রেণি অনুযায়ী পাপীদের জন্য নির্দিষ্ট ভাগ।",
    core_meaning_en: "Seven discrete energetic thresholds and compartmentalized levels of corrective systemic decay.",
    meta_bn: "Seven Discrete Categorical Thresholds of Hellfire",
    meta_en: "Seven Discrete Categorical Thresholds of Hellfire",
    lexicon_modern_notes: "সাব‘আতু আবওয়াব (سَبْعَةُ أَبْوَٰبٍۢ - সাতটি সুনির্দিষ্ট প্রবেশদ্বার/স্তর)। জুযউম মাক্বসূম (جُزْءٌۭ مَّقْسُومٌ - নির্ধারিত ও পরিমাপিত অংশ)।"
  },
  46: {
    modern_translation_bn: "তাদের সম্বোধন করে বলা হবে: ‘তোমরা পরম নিরাপত্তা ও নিখুঁত হারমোনিক শান্তির সাথে এতে প্রবেশ করো (ٱدْخُلُوهَا بِسَلَـٰمٍ ءَامِنِينَ)!’",
    modern_translation_en: "It will be announced to them: 'Enter herein with absolute systemic peace, harmonic resonance, and permanent security (ٱدْخُلُوهَا بِسَلَـٰمٍ ءَامِنِينَ)!'",
    core_meaning_bn: "জান্নাতে মুত্তাকিদের পূর্ণ শান্তি ও নিরাপত্তার সাথে প্রবেশের উষ্ণ অভ্যর্থনা।",
    core_meaning_en: "Triumphant entry into optimal entropic tranquility and unbreachable security.",
    meta_bn: "Triumphant Entry into Optimal Systemic Peace",
    meta_en: "Triumphant Entry into Optimal Systemic Peace",
    lexicon_modern_notes: "বি-সালামিন আমিনীন (بِسَلَـٰمٍ ءَامِنِينَ - পূর্ণ শান্তি, সুস্থতা ও নিরাপত্তাসহ)।"
  },
  47: {
    modern_translation_bn: "এবং আমরা তাদের মনন ও অন্তঃকরণ থেকে যাবতীয় ক্ষোভ, বিদ্বেষ ও নেতিবাচক এনার্জি অপসারণ করে দেব (وَنَزَعْنَا مَا فِى صُدُورِهِم مِّنْ غِلٍّ); তারা গভীর ভ্রাতৃত্বের আত্মিক বন্ধনে সিংহাসনে মুখোমুখি অবস্থান করবে (إِخْوَٰنًا عَلَىٰ سُرُرٍۢ مُّتَقَـٰبِلِينَ)!",
    modern_translation_en: "And We shall eradicate whatever resentment, malice, and emotional entropy lingered in their processors (وَنَزَعْنَا مَا فِى صُدُورِهِم مِّنْ غِلٍّ); transforming them into bonded kin seated upon elevated thrones in mutual harmonic communion (إِخْوَٰنًا عَلَىٰ سُرُرٍۢ مُّتَقَـٰبِلِينَ)!",
    core_meaning_bn: "জান্নাতিদের অন্তর থেকে সমস্ত হিংসা-বিদ্বেষ দূরীকরণ এবং পারস্পরিক ভ্রাতৃত্ব ও সম্মান।",
    core_meaning_en: "Complete emotional purifying and zero-entropy coherence among elevated conscious souls.",
    meta_bn: "Emotional Decontamination and Coherent Fraternal Communion",
    meta_en: "Emotional Decontamination and Coherent Fraternal Communion",
    lexicon_modern_notes: "নাযা‘না (وَنَزَعْنَا - আমরা সমূলে উপড়ে ফেলব/অপসারণ করব)। গিল্ল (غِلّ - হিংসা, বিদ্বেষ, মনের জটিলতা)। মুতাক্বাবিলীন (مُّتَقَـٰبِلِينَ - মুখোমুখি সৌহার্দ্যপূর্ণ অবস্থানে)।"
  },
  48: {
    modern_translation_bn: "সেখানে কোনো প্রকার ক্লান্তি, অবসাদ বা শারীরিক অবক্ষয় তাদের স্পর্শ করবে না (لَا يَمَسُّهُمْ فِيهَا نَصَبٌۭ), আর না তারা কখনোই সেখান থেকে বহিষ্কৃত হবে (وَمَا هُم مِّنْهَا بِمُخْرَجِينَ)!",
    modern_translation_en: "No thermodynamic fatigue, exhaustion, or degradation shall ever touch them therein (لَا يَمَسُّهُمْ فِيهَا نَصَبٌۭ), nor shall they ever be evicted or displaced from its perpetual matrix (وَمَا هُم مِّنْهَا بِمُخْرَجِينَ)!",
    core_meaning_bn: "জান্নাতে চিরন্তন শান্তি: কোনো ক্লান্তি নেই এবং সেখান থেকে কোনোদিন বের করে দেওয়া হবে না।",
    core_meaning_en: "Thermodynamic optimization in Paradise: complete absence of physical entropy and permanent tenure.",
    meta_bn: "Zero Physical Entropy and Permanent Tenancy",
    meta_en: "Zero Physical Entropy and Permanent Tenancy",
    lexicon_modern_notes: "নাসাব (نَصَبٌۭ - ক্লান্তি, ক্লান্তিজনিত দৈহিক অবক্ষয়)। বি-মুখরাজীন (بِمُخْرَجِينَ - বিতাড়িত বা বহিষ্কৃত হওয়া)।"
  },
  49: {
    modern_translation_bn: "তুমি আমার সচেতন বান্দাদেরকে এই তথ্যবার্তায় অবহিত করো যে—নিশ্চয়ই আমি পরম ক্ষমাশীল ও অসীম অনুগ্রহশীল সিস্টেম আর্কিটেক্ট (نَبِّئْ عِبَادِىٓ أَنِّىٓ أَنَا ٱلْغَفُورُ ٱلرَّحِيمُ)!",
    modern_translation_en: "Inform My conscious servants that I am indeed the Invariant Forgiver, the Infinitely Merciful Sustainer (نَبِّئْ عِبَادِىٓ أَنِّىٓ أَنَا ٱلْغَفُورُ ٱلرَّحِيمُ)!",
    core_meaning_bn: "বান্দার প্রতি আল্লাহর অপরিসীম ক্ষমা ও পরম করুণার ঘোষণা।",
    core_meaning_en: "The primary reassuring feedback loop of unconditional divine reconciliation and restorative mercy.",
    meta_bn: "Restorative Reconciliation and Infinite Mercy",
    meta_en: "Restorative Reconciliation and Infinite Mercy",
    lexicon_modern_notes: "আল-গাফূর (ٱلْغَفُورُ - পরম ত্রুটি-মোচনকারী)। আর-রাহীম (ٱلرَّحِيمُ - অবিরাম দাতা ও করুণাময়)।"
  },
  50: {
    modern_translation_bn: "‘এবং পাশাপাশি এটাও অবগত করো যে—আমার কারেক্টিভ শাস্তিই হলো পরম যন্ত্রণাদায়ক ও তীব্রতম শাস্তি (وَأَنَّ عَذَابِى هُوَ ٱلْعَذَابُ ٱلْأَلِيمُ)!’",
    modern_translation_en: "'And that My corrective systemic retribution is indeed the most excruciating, catastrophic torment (وَأَنَّ عَذَابِى هُوَ ٱلْعَذَابُ ٱلْأَلِيمُ)!'",
    core_meaning_bn: "আল্লাহর ক্ষমার পাশাপাশি তাঁর কঠিন শাস্তির চরম ভয়াবহতার বাস্তবতা।",
    core_meaning_en: "The deterministic counterweight: catastrophic punitive feedback against persistent systemic corruption.",
    meta_bn: "Catastrophic Corrective Feedback for Persistent Corruption",
    meta_en: "Catastrophic Corrective Feedback for Persistent Corruption",
    lexicon_modern_notes: "আল-আযাবুল আলীম (ٱلْعَذَابُ ٱلْأَلِيمُ - চরম তীব্র ও যন্ত্রণাদায়ক শাস্তি)।"
  },
  51: {
    modern_translation_bn: "আর তুমি তাদেরকে ইবরাহীমের কাছে প্রেরিত উচ্চ-স্তরের মহাজাগতিক মেহমান ও বার্তাবাহকদের বাস্তব ঐতিহাসিক ঘটনা অবহিত করো (وَنَبِّئْهُمْ عَن ضَيْفِ إِبْرَٰهِيمَ)!",
    modern_translation_en: "And inform them regarding the cosmic emissaries and celestial guests who visited Abraham (وَنَبِّئْهُمْ عَن ضَيْفِ إِبْرَٰهِيمَ)!",
    core_meaning_bn: "হযরত ইবরাহীম (আ.)-এর কাছে ফেরেশতাদের মেহমান বেশে আগমনের স্মৃতিচারণ।",
    core_meaning_en: "Historical transmission detailing the interface of angelic emissaries with Patriarch Abraham.",
    meta_bn: "Historical Interface with Patriarch Abraham",
    meta_en: "Historical Interface with Patriarch Abraham",
    lexicon_modern_notes: "দাইফি ইবরাহীম (ضَيْفِ إِبْرَٰهِيمَ - ইবরাহীমের ফেরেশতা মেহমানদল)।"
  },
  52: {
    modern_translation_bn: "যখন তারা তার ডোমেইনে প্রবেশ করে সালাম ও হারমোনিক শান্তির বার্তা জ্ঞাপন করল (إِذْ دَخَلُوا۟ عَلَيْهِ فَقَالُوا۟ سَلَـٰمًۭা), তখন সে বলল: ‘আমরা তোমাদের অপ্রত্যাশিত উপস্থিতিতে গভীর সতর্কতা ও আশঙ্কা বোধ করছি (قَالَ إِنَّا مِنكُمْ وَجِلُونَ)!’",
    modern_translation_en: "When they entered into his presence and transmitted harmonic greetings of peace (إِذْ دَخَلُوا۟ عَلَيْهِ فَقَالُوا۟ سَلَـٰمًۭا), he reacted: 'Indeed, we sense apprehension and vigilant caution regarding your unusual presence (قَالَ إِنَّا مِنكُمْ وَجِلُونَ)!'",
    core_meaning_bn: "ফেরেশতাদের সালাম এবং আকস্মিক আগমনে ইবরাহীমের প্রাথমিক শঙ্কা ও সতর্কতা।",
    core_meaning_en: "Initial sensory alert and caution when encountering high-energy unidentified envoys.",
    meta_bn: "Sensory Alert and Vigilant Protocol",
    meta_en: "Sensory Alert and Vigilant Protocol",
    lexicon_modern_notes: "ওয়াজিলূন (وَجِلُونَ - ভীত, শঙ্কিত ও গভীরভাবে সতর্ক)।"
  },
  53: {
    modern_translation_bn: "তারা বলল: ‘তুমি মোটেই শঙ্কিত হয়ো না (قَالُوا۟ لَا تَوْجَلْ); নিশ্চয়ই আমরা তোমাকে এক মহাজ্ঞানী ও প্রজ্ঞাসম্পন্ন পুত্রসন্তানের শুভসংবাদ প্রদান করছি (إِنَّا نُبَشِّرُكَ بِغُلَـٰمٍ عَلِيمٍۢ)!’",
    modern_translation_en: "They comforted him: 'Do not fear (قَالُوا۟ لَا تَوْجَلْ); we bring you exhilarating tidings of a progeny endowed with profound wisdom and deep scientific understanding (إِنَّا نُبَشِّرُكَ بِغُلَـٰمٍ عَلِيمٍۢ)!'",
    core_meaning_bn: "ইবরাহীমকে জ্ঞানবান পুত্রের সুসংবাদ দিয়ে ফেরেশতাদের অভয় দান।",
    core_meaning_en: "Divine genetic forecast: announcing a blessed heir endowed with cognitive wisdom and systemic insight.",
    meta_bn: "Genetic Forecast of an Enlightened Heir",
    meta_en: "Genetic Forecast of an Enlightened Heir",
    lexicon_modern_notes: "গুলামিন ‘আলীম (بِغُلَـٰمٍ عَلِيمٍۢ - প্রজ্ঞাবান ও মহাজ্ঞানী পুত্রসন্তান)।"
  },
  54: {
    modern_translation_bn: "তিনি বললেন: ‘বার্ধক্যের শারীরিক অবক্ষয় আমাকে স্পর্শ করা সত্ত্বেও তোমরা কি আমাকে সন্তান জন্মের সুসংবাদ দিচ্ছ (أَبَشَّرْتُمُونِى عَلَىٰٓ أَن مَّسَّنِىَ ٱلْكِبَرُ)? তবে কোন অলৌকিক বৈজ্ঞানিক প্রোটোকলের ভিত্তিতে তোমরা এই সুসংবাদ দিচ্ছ (فَبِمَ تُبَشِّرُونَ)?’",
    modern_translation_en: "He responded: 'Do you give me glad tidings despite advanced biological aging having overtaken me (أَبَشَّرْتُمُونِى عَلَىٰٓ أَن مَّسَّنِىَ ٱلْكِبَرُ)? Upon what miraculous reality do you base this announcement (فَبِمَ تُبَشِّرُونَ)?'",
    core_meaning_bn: "অতি বার্ধক্যে সন্তান হওয়ার স্বাভাবিক সংশয় ও বৈজ্ঞানিক বিস্ময় প্রকাশ।",
    core_meaning_en: "Biological astonishment: questioning reproductive feasibility past advanced physiological senescence.",
    meta_bn: "Physiological Senescence and Reproductive Miracle",
    meta_en: "Physiological Senescence and Reproductive Miracle",
    lexicon_modern_notes: "মাসসানিয়াল কিবার (مَّسَّنِىَ ٱلْكِبَرُ - বার্ধক্য আমাকে স্পর্শ করেছে)।"
  },
  55: {
    modern_translation_bn: "তারা বলল: ‘আমরা তোমাকে পরম অবজেক্টিভ সত্য ও বাস্তবতার আলোকেই সুসংবাদ দিচ্ছি (بَشَّرْنَـٰكَ بِٱلْحَقِّ); অতএব তুমি কখনোই আল্লাহর রহমত থেকে নিরাশ হওয়াদের অন্তর্ভুক্ত হয়ো না (فَلَا تَكُن مِّنَ ٱلْقَـٰنِطِينَ)!’",
    modern_translation_en: "They affirmed: 'We have brought you tidings grounded in immutable objective truth (بَشَّرْنَـٰكَ بِٱلْحَقِّ); so do not become of those who despair of divine possibilities (فَلَا تَكُن مِّنَ ٱلْقَـٰنِطِينَ)!'",
    core_meaning_bn: "আল্লাহর কুদরতে অসম্ভবও সম্ভব—এই সত্যে আশাবাদী থাকার তাগিদ।",
    core_meaning_en: "Affirmation of divine supremacy overriding normal biological limits; rejection of despair.",
    meta_bn: "Supremacy of Divine Execution Over Biological Limits",
    meta_en: "Supremacy of Divine Execution Over Biological Limits",
    lexicon_modern_notes: "বিল-হাক্ব (بِٱلْحَقِّ - পরম অকাট্য সত্যসহ)। আল-ক্বানিতীন (ٱلْقَـٰنِطِينَ - নিরাশ ও আশাহীন ব্যক্তিবর্গ)।"
  },
  56: {
    modern_translation_bn: "তিনি বললেন: ‘আর নিজের সুপ্রীম সিস্টেম আর্কিটেক্টের রহমত ও অসীম সম্ভাবনা থেকে বিভ্রান্ত ও সিগন্যালচ্যুত ব্যক্তিরা ছাড়া আর কে নিরাশ হতে পারে (وَمَن يَقْنَطُ مِن رَّحْمَةِ رَبِّهِۦٓ إِلَّا ٱلضَّآلُّونَ)!’",
    modern_translation_en: "He proclaimed: 'And who despairs of the sustaining mercy and regenerative capacity of their Lord except those who have completely lost their vector of guidance (وَمَن يَقْنَطُ مِن رَّحْمَةِ رَبِّهِۦٓ إِلَّا ٱلضَّآلُّونَ)!'",
    core_meaning_bn: "আল্লাহর রহমত থেকে নিরাশ হওয়া কেবল বিভ্রান্ত পথভ্রষ্টদেরই কাজ।",
    core_meaning_en: "Despair in the supreme restorative power of the Creator identified as acute cognitive drift.",
    meta_bn: "Despair as Acute Cognitive and Spiritual Drift",
    meta_en: "Despair as Acute Cognitive and Spiritual Drift",
    lexicon_modern_notes: "ইয়াক্বনাতু (يَقْنَطُ - নিরাশ হওয়া)। আদ-দ্বাল্লূন (ٱلضَّآلُّونَ - সঠিক পথ ও লক্ষ্য হারিয়ে ফেলা ব্যক্তিরা)।"
  },
  58: {
    modern_translation_bn: "তারা বলল: ‘নিশ্চয়ই আমরা এক চরম অপরাধী ও সিস্টেম-বিধ্বংসী জাতিকে ধ্বংস করার জন্য প্রেরিত হয়েছি (إِنَّآ أُرْسِلْنَآ إِلَىٰ قَوْمٍۢ مُّجْرِمِينَ)!’",
    modern_translation_en: "They explained: 'Verily, we are dispatched with a destructive execution payload against a criminally corrupt civilization (إِنَّآ أُرْسِلْنَآ إِلَىٰ قَوْمٍۢ مُّجْرِمِينَ)!'",
    core_meaning_bn: "লূত (আ.)-এর সমকামী ও পাপাচারী কওমকে ধ্বংসের জন্য ফেরেশতাদের অভিযান।",
    core_meaning_en: "Catastrophic mission parameters: cosmic execution forces dispatched to purge a chronically corrupt civilization.",
    meta_bn: "Purging Chronically Corrupt Civilizations",
    meta_en: "Purging Chronically Corrupt Civilizations",
    lexicon_modern_notes: "উর্সিলনা (أُرْسِلْنَآ - আমরা প্রেরিত হয়েছি)। কাওমিম মুজরিমীন (قَوْمٍۢ مُّجْرِمِينَ - চরম অপরাধী ও বিকৃত গোষ্ঠী)।"
  },
  59: {
    modern_translation_bn: "‘কেবল লূতের অনুসারী পরিবার ছাড়া; আমরা তাদের সকলকে অবশ্যই এই মহাপ্রলয় থেকে রক্ষা ও উদ্ধার করব (إِلَّآ ءَالَ لُوطٍ إِنَّا لَمُنَجُّوهُمْ أَجْمَعِينَ)!’",
    modern_translation_en: "'Except the aligned family circle of Lot; we will certainly evacuate and deliver every single one of them (إِلَّآ ءَالَ لُوطٍ إِنَّا لَمُنَجُّوهُمْ أَجْمَعِينَ)!'",
    core_meaning_bn: "লূত ও তাঁর মুমিন পরিবারকে আসন্ন ধ্বংস থেকে নিরাপদে উদ্ধারের নিশ্চয়তা।",
    core_meaning_en: "Targeted evacuation protocol: preserving righteous coherent nodes amidst broad civilizational purge.",
    meta_bn: "Targeted Evacuation of Coherent Nodes",
    meta_en: "Targeted Evacuation of Coherent Nodes",
    lexicon_modern_notes: "লা-মুনাজ্জুহুম (لَمُنَجُّوهُمْ - অবশ্যই তাদের মুক্তি ও পরিত্রাণ দেব)।"
  },
  62: {
    modern_translation_bn: "লূত তাদের দেখে বলল: ‘তোমরা তো এমন এক দল যাদের আমি সম্পূর্ণ অপরিচিত ও অপ্রত্যাশিত দেখতে পাচ্ছি (إِنَّكُمْ قَوْمٌۭ مُّنكَرُونَ)!’",
    modern_translation_en: "Lot said unto them: 'Indeed, you appear to be an unfamiliar and unprecedented party (إِنَّكُمْ قَوْمٌۭ مُّنكَرُونَ)!'",
    core_meaning_bn: "অপরিচিত অতিথিদের দেখে হযরত লূত (আ.)-এর বিস্ময় ও জিজ্ঞাসা।",
    core_meaning_en: "Encountering non-native entities possessing unfamiliar signatures.",
    meta_bn: "Encountering Unfamiliar Non-Native Entities",
    meta_en: "Encountering Unfamiliar Non-Native Entities",
    lexicon_modern_notes: "কাওমুম মুনকারূন (قَوْمٌۭ مُّنكَرُونَ - অপরিচিত ও অনভ্যস্ত লোকদল)।"
  },
  63: {
    modern_translation_bn: "তারা বলল: ‘বরং আমরা তোমার কাছে নিয়ে এসেছি সেই অমোঘ ধ্বংসবার্তা—যা নিয়ে এই লোকগুলো এতদিন ক্রমাগত সন্দেহ ও তর্ক করছিল (بَلْ جِئْنَـٰكَ بِمَا كَانُوا۟ فِيهِ يَمْتَرُونَ)!’",
    modern_translation_en: "They replied: 'Nay, we have arrived with the exact catastrophic decree regarding which they continuously harbored skepticism and doubt (بَلْ جِئْنَـٰكَ بِمَا كَانُوا۟ فِيهِ يَمْتَرُونَ)!'",
    core_meaning_bn: "কাফেরদের সংশয় ও তাচ্ছিল্যের জবাবে চূড়ান্ত শাস্তির বাস্তবায়ন নিয়ে ফেরেশতাদের আগমন।",
    core_meaning_en: "Manifestation of doubted catastrophe: executing the empirical penalty they treated as theoretical fiction.",
    meta_bn: "Manifestation of Doubted Catastrophic Execution",
    meta_en: "Manifestation of Doubted Catastrophic Execution",
    lexicon_modern_notes: "ইয়ামতারূন (يَمْتَرُونَ - সংশয় পোষণ করত ও বিতর্ক জুড়ে দিত)।"
  },
  64: {
    modern_translation_bn: "‘এবং আমরা তোমার কাছে নিয়ে এসেছি অকাট্য সত্য ও পরম ন্যায়বিচার (وَأَتَيْنَـٰكَ بِٱلْحَقِّ), আর নিঃসন্দেহে আমরা সম্পূর্ণ সত্যবাদী (وَإِنَّا لَصَـٰدِقُونَ)!’",
    modern_translation_en: "'And we have brought you invariant objective truth and justice (وَأَتَيْنَـٰكَ بِٱلْحَقِّ), and we are indisputably truthful (وَإِنَّا لَصَـٰدِقُونَ)!'",
    core_meaning_bn: "আল্লাহর পক্ষ থেকে সত্য ও ন্যায়ের বার্তা নিয়ে ফেরেশতাদের উপস্থিতি।",
    core_meaning_en: "Absolute fidelity to the primary divine mandate of empirical cosmic justice.",
    meta_bn: "Absolute Fidelity to Empirical Cosmic Justice",
    meta_en: "Absolute Fidelity to Empirical Cosmic Justice",
    lexicon_modern_notes: "বিল-হাক্ব (بِٱلْحَقِّ - অকাট্য সত্য নিয়ে)। লা-সাদিক্বূন (لَصَـٰدِقُونَ - সম্পূর্ণ সত্যবাদী)।"
  },
  65: {
    modern_translation_bn: "‘অতএব রাতের একটি অন্ধকার প্রহরে তোমার পরিবারবর্গকে নিয়ে গোপনে যাত্রা করো (فَأَسْرِ بِأَهْلِكَ بِقِطْعٍۢ مِّنَ ٱلَّيْلِ), এবং তুমি স্বয়ং তাদের পেছনে নিরাপত্তা তদারককারী হয়ে চলো (وَٱتَّبِعْ أَدْبَـٰرَهُمْ), আর তোমাদের কেউ যেন পেছনে ফিরে না তাকায় (وَلَا يَلْتَفِتْ مِنكُمْ أَحَدٌۭ); এবং তোমাদের যেখানে পৌঁছানোর নির্দেশ দেওয়া হয়েছে সেখানে সোজা চলে যাও (وَٱمْضُوا۟ حَيْثُ تُؤْمَرُونَ)!’",
    modern_translation_en: "'So evacuate your household under the cover of late night (فَأَسْرِ بِأَهْلِكَ بِقِطْعٍۢ مِّنَ ٱلَّيْلِ), following directly behind their rear to safeguard them (وَٱتَّبِعْ أَدْبَـٰرَهُمْ), and let none of you look back or hesitate (وَلَا يَلْتَفِتْ مِنكُمْ أَحَدٌۭ); and proceed directly to where you are instructed to reach (وَٱمْضُوا۟ حَيْثُ تُؤْمَرُونَ)!'",
    core_meaning_bn: "রাতের অন্ধকারে পরিবারসহ লূতের শহর ত্যাগের নির্দেশ এবং পেছনে না তাকিয়ে নির্দিষ্ট গন্তব্যে দ্রুত গমনাগমন।",
    core_meaning_en: "Tactical night evacuation protocol: rearward protection, forward vector lock, and prohibition of backward cognitive engagement.",
    meta_bn: "Tactical Night Evacuation and Forward Vector Lock",
    meta_en: "Tactical Night Evacuation and Forward Vector Lock",
    lexicon_modern_notes: "ফা-আসরি (فَأَسْرِ - রাতের অন্ধকারে বের হয়ে পড়ো)। লা ইয়ালতাফিত (وَلَا يَلْتَفِتْ - যেন পেছনে ফিরে না তাকায়)। উমদূহ (وَٱمْضُوا۟ - দৃঢ়পদে অগ্রসর হও)।"
  },
  66: {
    modern_translation_bn: "আর আমরা তার কাছে এই পরম সিদ্ধান্তের ওহি প্রকাশ করে জানিয়ে দিলাম যে: ‘ভোরবেলাতেই এদের শিকড় সমূলে উৎপাটিত ও নিশ্চিহ্ন করে দেওয়া হবে (أَنَّ دَابِرَ هَـٰٓؤُلَآءِ مَقْطُوعٌۭ مُّصْبِحِينَ)!’",
    modern_translation_en: "And We revealed to him this decisive operational decree: 'That the lineage and root-stock of these transgressors shall be severed and wiped out at dawn (أَنَّ دَابِرَ هَـٰٓؤُلَآءِ مَقْطُوعٌۭ مُّصْبِحِينَ)!'",
    core_meaning_bn: "ভোরের আলো ফোটার সাথে সাথেই পাপী জাতিকে সমূলে ধ্বংস করার অমোঘ সিদ্ধান্ত।",
    core_meaning_en: "Total genetic and infrastructural annihilation: severing the terminal root of a corrupt society by dawn.",
    meta_bn: "Root-Level Termination and Dawn Annihilation",
    meta_en: "Root-Level Termination and Dawn Annihilation",
    lexicon_modern_notes: "দাবিরা (دَابِرَ - মূল শিকড় বা বংশপরম্পরা)। মাক্বত্বূ‘ (مَقْطُوعٌۭ - সমূলে কর্তিত)। মুসবিহীন (مُّصْبِحِينَ - প্রভাতকালে)।"
  },
  67: {
    modern_translation_bn: "আর নগরীর বিকৃতকামী লোকেরা আনন্দ-উল্লাস করতে করতে লূতের আবাসস্থলে এসে উপস্থিত হলো (وَجَآءَ أَهْلُ ٱلْمَدِينَةِ يَسْتَبْشِرُونَ)!",
    modern_translation_en: "And the inhabitants of the city arrived rejoicing with perverse anticipation at the prospect of indulging their lust (وَجَآءَ أَهْلُ ٱلْمَدِينَةِ يَسْتَبْشِرُونَ)!",
    core_meaning_bn: "লূতের সুদর্শন মেহমানদের খবর পেয়ে নগরবাসীর আনন্দ ও অসৎ উদ্দেশ্যে ছুটে আসা।",
    core_meaning_en: "Depraved mob mentality rushing to satisfy perverse desires without foreseeing imminent destruction.",
    meta_bn: "Depraved Mob Mentality and Perverse Delusion",
    meta_en: "Depraved Mob Mentality and Perverse Delusion",
    lexicon_modern_notes: "আহলুল মাদীনাহ (أَهْلُ ٱلْمَدِينَةِ - নগরীর অধিবাসী)। ইয়াস্তাবশিরূন (يَسْتَبْشِرُونَ - উল্লাস করতে করতে)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 15 (Part 2).`);

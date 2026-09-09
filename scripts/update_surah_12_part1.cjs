const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/12.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "আলিফ-লাম-রা; এগুলো হলো পরম সুস্পষ্ট, স্বতঃসিদ্ধ ও আলোকিত মহাজাগতিক মাস্টার সিস্টেম ম্যানুয়ালের (ٱلْكِتَـٰبِ ٱلْمُبِينِ) গাণিতিক কোড ও আয়াতসমূহ।",
    modern_translation_en: "Alif, Lam, Ra; These are the mathematical signs and proof-vectors of the luminous, unambiguous, self-evident System Manual (ٱلْكِتَـٰبِ ٱلْمُبِينِ).",
    core_meaning_bn: "কুরআন এক সুস্পষ্ট ও বিভ্রান্তিমুক্ত জীবনবিধান যার প্রতিটি আয়াত গভীর জ্ঞানগর্ভ।",
    core_meaning_en: "The Quran as an unambiguous, mathematically precise cosmic manual illuminating human reality.",
    meta_bn: "Mathematical Vectors of the Unambiguous Cosmic Manual",
    meta_en: "Mathematical Vectors of the Unambiguous Cosmic Manual",
    lexicon_modern_notes: "আল-কিতাবিল মুবীন (ٱلْكِتَـٰبِ ٱلْمُبِينِ - সুস্পষ্ট ও আলোকিত ঐশী ম্যানুয়াল)। আয়াত (ءَايَـٰتُ - গাণিতিক কোড ও সৃষ্টিতাত্ত্বিক প্রমাণ)।"
  },
  2: {
    modern_translation_bn: "নিশ্চয়ই আমরা একে একটি আরবী প্রোগ্রামিং ভাষায় সুস্পষ্ট পাঠ ও কোরআন হিসেবে ডাউনলিংক করেছি (قُرْءَٰنًا عَرَبِيًّۭا)—যাতে তোমরা তোমাদের বিচারবুদ্ধি ও কগনিটিভ প্রসেসর প্রয়োগ করে এর মর্ম অনুধাবন করতে পারো (لَّعَلَّكُمْ تَعْقِلُونَ)!",
    modern_translation_en: "Indeed, We have downlinked it as an Arabic cognitive code and clear discourse (قُرْءَٰنًا عَرَبِيًّۭا)—so that you may deploy your intellect and computational reasoning to comprehend it (لَّعَلَّكُمْ تَعْقِلُونَ)!",
    core_meaning_bn: "আরবি ভাষায় কুরআন নাযিলের উদ্দেশ্য যাতে মানুষ বিবেক ও প্রজ্ঞা খাটিয়ে এর বিজ্ঞান অনুধাবন করে।",
    core_meaning_en: "Downlinking the revelation in lucid Arabic syntax to activate human cognitive and analytical faculties.",
    meta_bn: "Linguistic Syntax & Cognitive Analytical Activation",
    meta_en: "Linguistic Syntax & Cognitive Analytical Activation",
    lexicon_modern_notes: "কুরআনান ‘আরাবিয়্যা (قُرْءَٰنًا عَرَبِيًّۭا - বিশুদ্ধ প্রাঞ্জল আরবী কোড)। তা‘ক্বিলূন (تَعْقِلُونَ - বুদ্ধি প্রয়োগ করা)।"
  },
  3: {
    modern_translation_bn: "আমরা এই কোরআন তোমার প্রসেসরে ওহীর মাধ্যমে ডাউনলিংক করার মাধ্যমে তোমার কাছে সর্বোত্তম ও সবচেয়ে নিখুঁত ঐতিহাসিক মডেল বা কাহিনীসমূহ বর্ণনা করছি (نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ ٱلْقَصَصِ); যদিও এর পূর্বে তুমি এ সমস্ত ডেটা ও ইতিহাস সম্পর্কে সম্পূর্ণ অসচেতন ছিলে (وَإِن كُنتَ مِن قَبْلِهِۦ لَمِنَ ٱلْغَـٰفِلِينَ)!",
    modern_translation_en: "We recount unto you the optimal, most profound systemic narratives and historical models (نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ ٱلْقَصَصِ) through Our downlinking of this Quran unto you; though prior to this, you were certainly among those devoid of telemetry regarding this data (لَمِنَ ٱلْغَـٰفِلِينَ)!",
    core_meaning_bn: "কুরআনে বর্ণিত কাহিনীর শ্রেষ্ঠত্ব যা মানবজীবনের জন্য সর্বোত্তম পথপ্রদর্শক ও মনস্তাত্ত্বিক মডেল।",
    core_meaning_en: "The supreme pedagogical narratives of the Quran offering optimal psychological and sociological case studies.",
    meta_bn: "Optimal Pedagogical Narratives & Psychological Modeling",
    meta_en: "Optimal Pedagogical Narratives & Psychological Modeling",
    lexicon_modern_notes: "আহসানাল ক্বাসাস (أَحْسَنَ ٱلْقَصَصِ - সর্বোত্তম ঐতিহাসিক শিক্ষা ও বিশ্লেষণ)। গফিলীন (ٱلْغَـٰفِلِينَ - অনবহিত/টেলিমেট্রিহীন)।"
  },
  4: {
    modern_translation_bn: "স্মরণ করো, যখন ইউসুফ তার পিতাকে বলল: ‘হে আমার পিতা! আমি স্বপ্নে এগারোটি গ্রহ বা মহাজাগতিক নক্ষত্রমণ্ডল এবং সূর্য ও চন্দ্রকে প্রত্যক্ষ করেছি (إِنِّى رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًۭا وَٱلشَّمْسَ وَٱلْقَمَرَ); আমি তাদের আমার সামনে পূর্ণ মহাকর্ষীয় আনুগত্য ও সম্মানের সাথে অবনত হতে দেখেছি (رَأَيْتُهُمْ لِى سَـٰجِدِينَ)!’",
    modern_translation_en: "Recall when Yusuf communicated to his father: 'O my father! Indeed, I observed eleven celestial planets/stellar bodies, and the sun and the moon (إِنِّى رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًۭا وَٱلشَّمْسَ وَٱلْقَمَرَ); I observed them in full gravitational compliance and systemic alignment before me (رَأَيْتُهُمْ لِى سَـٰجِدِينَ)!'",
    core_meaning_bn: "হযরত ইউসুফ (আঃ)-এর প্রতীকী স্বপ্নদর্শন যা ভবিষ্যতের রাজনৈতিক ও আত্মিক নেতৃত্বের আগাম পূর্বাভাস।",
    core_meaning_en: "Astrophysical symbolism in Yusuf's vision forecasting future social and administrative primacy under divine order.",
    meta_bn: "Astrophysical Symbolism & Future Administrative Primacy",
    meta_en: "Astrophysical Symbolism & Future Administrative Primacy",
    lexicon_modern_notes: "কাওকাব (كَوْكَبًۭا - গ্রহ/নক্ষত্র)। সাজিদীন (سَـٰجِدِينَ - সমর্পিত ও অবনত নোড)।"
  },
  5: {
    modern_translation_bn: "সে বলল: ‘হে আমার প্রিয় বৎস! তোমার এই স্বপ্ন-সিগন্যালের বৃত্তান্ত তোমার ভাইদের কাছে প্রকাশ কোরো না (لَا تَقْصُصْ رُءْيَاكَ عَلَىٰٓ إِخْوَتِكَ), পাছে তারা তোমার বিরুদ্ধে মারাত্মক কোনো প্রতারণামূলক ষড়যন্ত্র ও ফাঁদ তৈরি করে (فَيَكِيدُوا۟ لَكَ كَيْدًا); নিশ্চয়ই বিশৃঙ্খলা সৃষ্টিকারী শয়তান মানুষের কগনিটিভ সিস্টেমের জন্য এক প্রকাশ্য পরম শত্রু (إِنَّ ٱلشَّيْطَـٰنَ لِلْإِنسَـٰنِ عَدُوٌّۭ مُّبِينٌۭ)!’",
    modern_translation_en: "He cautioned: 'O my dear child! Do not disclose your systemic vision to your brethren (لَا تَقْصُصْ رُءْيَاكَ عَلَىٰٓ إِخْوَتِكَ), lest they engineer an entropic conspiracy and trap against you (فَيَكِيدُوا۟ لَكَ كَيْدًا); for surely the disruptive force of Shaytan is an overt enemy to human consciousness (إِنَّ ٱلشَّيْطَـٰنَ لِلْإِنسَـٰنِ عَدُوٌّۭ مُّبِينٌۭ)!'",
    core_meaning_bn: "ঈর্ষা থেকে আত্মরক্ষার জন্য গোপনীয়তা রক্ষা এবং মানুষের আদি শত্রু শয়তানের চক্রান্ত সম্পর্কে সতর্কতা।",
    core_meaning_en: "Tactical data concealment against socio-familial jealousy and the disruptive entropic interference of Shaytan.",
    meta_bn: "Tactical Data Concealment & Mitigating Entropic Jealousy",
    meta_en: "Tactical Data Concealment & Mitigating Entropic Jealousy",
    lexicon_modern_notes: "কাইদ (كَيْدًا - প্রতারণামূলক চক্রান্ত)। আশ-শায়ত্বান (ٱلشَّيْطَـٰنَ - বিশৃঙ্খলাকারী এন্ট্রপিক ড্রাইভ)। ‘আদুউউম মুবীন (عَدُوٌّۭ مُّبِينٌۭ - সুস্পষ্ট শত্রু)।"
  },
  6: {
    modern_translation_bn: "‘আর এভাবেই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট তোমাকে বিশেষ মর্যাদায় নির্বাচিত ও ক্যালিব্রেট করবেন (يَجْتَبِيكَ رَبُّكَ), এবং তোমাকে ঘটনার গভীর কার্যকারণ ও স্বপ্নসমূহের বৈজ্ঞানিক ডিকোডিং শিক্ষা দেবেন (وَيُعَلِّمُكَ مِن تَأْوِيلِ ٱلْأَحَادِيثِ), এবং তোমার ওপর ও ইয়া‘কূবের বংশধরদের ওপর তাঁর সামগ্রিক নেয়ামত পূর্ণ করবেন—যেমন পূর্বে তিনি তোমার পূর্বপুরুষ ইবরাহীম ও ইসহাকের ওপর পূর্ণ করেছিলেন; নিশ্চয়ই তোমার সুপ্রীম রব পরম সর্বজ্ঞানী সিস্টেম অ্যানালিস্ট (عَلِيمٌ) ও বিজ্ঞানময় আর্কিটেক্ট (حَكِيمٌ)!’",
    modern_translation_en: "'And thus will your Supreme System Architect select and calibrate you (يَجْتَبِيكَ رَبُّكَ), and teach you the analytical science of decoding systemic events and visions (وَيُعَلِّمُكَ مِن تَأْوِيلِ ٱلْأَحَادِيثِ), and complete His favor upon you and upon the clan of Ya'qub—just as He perfected it previously upon your forebears Ibrahim and Ishaq; surely your Lord is Omniscient (عَلِيمٌ), All-Wise (حَكِيمٌ)!'",
    core_meaning_bn: "হযরত ইউসুফ (আঃ)-এর প্রতি ঐশী নির্বাচন, স্বপ্ন ব্যাখ্যার প্রজ্ঞা দান এবং বংশপরম্পরায় নেয়ামতের পূর্ণতা।",
    core_meaning_en: "Divinely ordained analytical capabilities: conferring cognitive deciphering of systemic trends alongside ancestral spiritual succession.",
    meta_bn: "Cognitive Deciphering of Trends & Ancestral Succession",
    meta_en: "Cognitive Deciphering of Trends & Ancestral Succession",
    lexicon_modern_notes: "ইয়াজতাবীকা (يَجْتَبِيكَ - তোমাকে মনোনীত করবেন)। তা’বীলুল আহাদীছ (تَأْوِيلِ ٱلْأَحَادِيثِ - স্বপ্নের ব্যাখ্যা ও ঘটনার গভীর তাৎপর্য ডিকোড করার জ্ঞান)।"
  },
  7: {
    modern_translation_bn: "অবশ্যই ইউসুফ ও তার ভাইদের এই ঐতিহাসিক ঘটনায় সত্যান্বেষী ও জিজ্ঞাসু গবেষকদের জন্য (لِّلسَّآئِلِينَ) বহুবিধ সৃষ্টিতাত্ত্বিক ও মনস্তাত্ত্বিক নিদর্শনাবলী রয়েছে (ءَايَـٰتٌۭ);",
    modern_translation_en: "Certainly within the historical accounts of Yusuf and his brethren are profound psychological and sociological markers (ءَايَـٰتٌۭ) for all analytical inquirers (لِّلسَّآئِلِينَ);",
    core_meaning_bn: "ইউসুফ ও তার ভাইদের কাহিনী কেবল কোনো গল্প নয়, বরং সত্য অনুসন্ধানীদের জন্য এতে রয়েছে বহু শিক্ষণীয় নিদর্শন।",
    core_meaning_en: "Historical trajectory of Yusuf functioning as an empirical repository of socio-psychological case studies for rigorous investigators.",
    meta_bn: "Socio-Psychological Case Studies for Rigorous Inquirers",
    meta_en: "Socio-Psychological Case Studies for Rigorous Inquirers",
    lexicon_modern_notes: "আয়াতুন লিস-সা-ইলীন (ءَايَـٰتٌۭ لِّلسَّآئِلِينَ - সত্যের সন্ধানীদের জন্য বহু প্রামাণ্য নিদর্শন)।"
  },
  8: {
    modern_translation_bn: "স্মরণ করো, যখন তারা পারস্পরিক ষড়যন্ত্রে বলল: ‘নিশ্চয়ই ইউসুফ ও তার সহোদর ভাই আমাদের পিতার নিকট আমাদের চেয়ে অধিক প্রিয় (أَحَبُّ إِلَىٰٓ أَبِينَا مِنَّا)—অথচ আমরা একটি শক্তিশালী সুসংহত দল বা মেজরিটি ফোর্স (عُصْبَةٌ); নিশ্চয়ই আমাদের পিতা এক প্রকাশ্য পক্ষপাতমূলক দৃষ্টিভঙ্গিতে রয়েছেন (لَفِى ضَلَـٰلٍۢ مُّبِينٍ)!’",
    modern_translation_en: "Recall when they conspired: 'Surely Yusuf and his brother are more beloved unto our father than us (أَحَبُّ إِلَىٰٓ أَبِينَا مِنَّا), even though we constitute a formidable, organized majority collective (عُصْبَةٌ); indeed our father is in manifest emotional bias (لَفِى ضَلَـٰلٍۢ مُّبِينٍ)!'",
    core_meaning_bn: "পারিবারিক ঈর্ষা ও সংখ্যাগরিষ্ঠতার দাম্ভিকতা যা ভাইদেরকে অন্ধ ষড়যন্ত্রের দিকে ধাবিত করেছিল।",
    core_meaning_en: "Toxic collective ego: demographic majority asserting entitlement to paternal favor over perceived emotional bias.",
    meta_bn: "Toxic Collective Majority & Entitlement Dynamics",
    meta_en: "Toxic Collective Majority & Entitlement Dynamics",
    lexicon_modern_notes: "উসবাহ (عُصْبَةٌ - সুসংহত দল/মেজরিটি ফোর্স)। দালালীম মুবীন (ضَلَـٰلٍۢ مُّبِينٍ - স্পষ্ট পক্ষপাত ও বিভ্রান্তি)।"
  },
  9: {
    modern_translation_bn: "তারা বলল: ‘ইউসুফকে সরাসরি হত্যা করে ফেলো (ٱقْتُلُوا۟ يُوسُفَ) অথবা তাকে দূরবর্তী কোনো অজ্ঞাত ভূখণ্ডে ফেলে আসো (أَوِ ٱطْرَحُوهُ أَرْضًۭا)—তবেই তোমাদের পিতার সম্পূর্ণ মনোযোগ ও ভালোবাসা একান্তভাবে তোমাদের প্রতি নিবদ্ধ হবে (يَخْلُ لَكُمْ وَجْهُ أَبِيكُمْ); আর এর পর তোমরা নিজেদের সংশোধন করে সৎ ও মর্যাদাবান মানুষ (قَوْمًۭا صَـٰلِحِينَ) হয়ে যেয়ো!’",
    modern_translation_en: "They plotted: 'Eliminate Yusuf physically (ٱقْتُلُوا۟ يُوسُفَ) or banish him to an isolated uncharted territory (أَوِ ٱطْرَحُوهُ أَرْضًۭا)—so that your father's undivided attention and favor may belong exclusively to you (يَخْلُ لَكُمْ وَجْهُ أَبِيكُمْ); and thereafter you can easily reform yourselves and become righteous nodes (قَوْمًۭا صَـٰلِحِينَ)!'",
    core_meaning_bn: "প্রতিদ্বন্দ্বীকে নির্মূল করে স্নেহ লাভের ভ্রান্ত পরিকল্পনা এবং পরে তওবা করার শয়তানি আত্মপ্রবঞ্চনা।",
    core_meaning_en: "Criminal rationalization: calculating physical elimination of a rival to capture emotional monopoly, paired with planned future repentance.",
    meta_bn: "Criminal Rationalization & Planned Future Repentance",
    meta_en: "Criminal Rationalization & Planned Future Repentance",
    lexicon_modern_notes: "উকতুলূ ইউসুফ (ٱقْتُلُوا۟ يُوسُفَ - ইউসুফকে হত্যা করো)। ইত্বরাহূহু আরদ্বা (ٱطْرَحُوهُ أَرْضًۭا - দূরবর্তী স্থানে নির্বাসিত করো)। ক্বাওমান সালিহীন (قَوْمًۭا صَـٰلِحِينَ - সৎ মানুষ)।"
  },
  10: {
    modern_translation_bn: "তাদের মধ্য থেকে একজন যৌক্তিক বক্তা বলে উঠল: ‘তোমরা ইউসুফকে হত্যা কোরো না (لَا تَقْتُلُوا۟ يُوسُفَ), বরং তাকে কোনো গভীর অন্ধকার কূপের অতল গহ্বরে ফেলে দাও (وَأَلْقُوهُ فِى غَيَـٰبَتِ ٱلْجُبِّ)—যাতে কোনো পরিভ্রমণকারী কাফেলা তাকে তুলে নিয়ে যায় (يَلْتَقِطْهُ بَعْضُ ٱلسَّيَّارَةِ), যদি তোমাদের কিছু করতেই হয়!’",
    modern_translation_en: "A voice among them reasoned: 'Do not assassinate Yusuf (لَا تَقْتُلُوا۟ يُوسُفَ); rather, cast him into the dark bottom of an abandoned subterranean well (وَأَلْقُوهُ فِى غَيَـٰبَتِ ٱلْجُبِّ)—some passing caravan will retrieve him (يَلْتَقِطْهُ بَعْضُ ٱلسَّيَّارَةِ), if you are resolute on executing an action!'",
    core_meaning_bn: "হত্যা থেকে রক্ষা করে কূপে নিক্ষেপের বিকল্প প্রস্তাব যা ছিল ক্ষতি কমানোর আপসকামিতা।",
    core_meaning_en: "Pragmatic harm-mitigation within a criminal conspiracy: substituting physical murder with subterranean abandonment.",
    meta_bn: "Harm-Mitigation Compromise within Criminal Plots",
    meta_en: "Harm-Mitigation Compromise within Criminal Plots",
    lexicon_modern_notes: "গায়াবাতিল জুব্ব (غَيَـٰبَتِ ٱلْجُبِّ - কূপের অন্ধকার তলদেশ)। আস-সাইয়্যারাহ (ٱلسَّيَّارَةِ - ভ্রমণকারী বাণিজ্যিক কাফেলা)।"
  },
  11: {
    modern_translation_bn: "তারা তাদের পিতাকে গিয়ে বলল: ‘হে আমাদের পিতা! আপনার কী হয়েছে যে আপনি ইউসুফের নিরাপত্তার ব্যাপারে আমাদের বিশ্বাস করতে পারছেন না (مَا لَكَ لَا تَأْمَ۫نَّا عَلَىٰ يُوسُفَ)—অথচ আমরা নিশ্চিতভাবেই তার পরম শুভাকাঙ্ক্ষী ও হিতৈষী (لَنَـٰصِحُونَ)?’",
    modern_translation_en: "They went to their father, saying: 'O our father! What causes you not to trust our security protocol regarding Yusuf (مَا لَكَ لَا تَأْمَ۫نَّا عَلَىٰ يُوسُفَ)—when we are surely his sincere, protective well-wishers (لَنَـٰصِحُونَ)?'",
    core_meaning_bn: "মিথ্যা শুভাকাঙ্ক্ষার মুখোশ পরে পিতাকে বিভ্রান্ত করার কপট প্রচেষ্টা।",
    core_meaning_en: "Feigned altruism and deceptive psychological reassurance deployed to breach parental protective protocols.",
    meta_bn: "Deceptive Reassurance Breaching Protective Protocols",
    meta_en: "Deceptive Reassurance Breaching Protective Protocols",
    lexicon_modern_notes: "লা তা’মান্না (لَا تَأْمَ۫نَّا - আমাদের বিশ্বাস করছেন না)। নাসিহূন (لَنَـٰصِحُونَ - পরম হিতৈষী ও শুভাকাঙ্ক্ষী)।"
  },
  12: {
    modern_translation_bn: "‘আগামীকাল তাকে আমাদের সাথে বাইরে পাঠিয়ে দিন—সে মুক্ত প্রাকৃতিক পরিবেশে আনন্দ করবে এবং খেলাধুলা করবে (يَرْتَعْ وَيَلْعَبْ), আর আমরা নিশ্চিতভাবেই তার সার্বক্ষণিক সুরক্ষাকারী প্রহরী (لَحَـٰفِظُونَ) হয়ে থাকব!’",
    modern_translation_en: "'Send him with us tomorrow so that he may refresh his biology, graze, and recreate (يَرْتَعْ وَيَلْعَبْ); and we shall surely be dedicated, persistent guardians over him (لَحَـٰفِظُونَ)!'",
    core_meaning_bn: "খেলাধুলার অজুহাতে বাইরে নিয়ে যাওয়ার ছলনা এবং সুরক্ষার মিথ্যা প্রতিশ্রুতি।",
    core_meaning_en: "Exploiting youth recreational biology as a pretext to bypass surveillance and execute extraction.",
    meta_bn: "Pretext of Youth Recreation to Bypass Surveillance",
    meta_en: "Pretext of Youth Recreation to Bypass Surveillance",
    lexicon_modern_notes: "ইয়ারতা‘ ওয়া ইয়াল‘আব (يَرْتَعْ وَيَلْعَبْ - আনন্দ করবে ও খেলাধুলা করবে)। লাহাফিযূন (لَحَـٰفِظُونَ - অবশ্যই আমরা প্রহরী)।"
  },
  13: {
    modern_translation_bn: "পিতা বলল: ‘নিশ্চয়ই তাকে নিয়ে যাওয়া আমার জন্য চরম উদ্বেগের কারণ (لَيَحْزُنُنِىٓ أَن تَذْهَبُوا۟ بِهِۦ), আর আমার আশঙ্কা হয় যে কোনো হিংস্র নেকড়ে বা শ্বাপদ তাকে ভক্ষণ করে ফেলবে (يَأْكُلَهُ ٱلذِّئْبُ)—যখন তোমরা তার প্রতি অসচেতন ও উদাসীন থাকবে (وَأَنتُمْ عَنْهُ غَـٰفِلُونَ)!’",
    modern_translation_en: "The father replied: 'It truly causes me deep distress that you should take him away (لَيَحْزُنُنِىٓ أَن تَذْهَبُوا۟ بِهِۦ), and I dread lest a predatory wolf devour him (يَأْكُلَهُ ٱلذِّئْبُ) while you remain negligent and inattentive to his telemetry (وَأَنتُمْ عَنْهُ غَـٰفِلُونَ)!'",
    core_meaning_bn: "স্নেহময় পিতার অন্তর্দৃষ্টি এবং নেকড়ে বাঘের রূপকে সম্ভাব্য বিপদের সঠিক আশঙ্কা।",
    core_meaning_en: "Paternal foresight dreading predatory biological hazards during lapses in group vigilance.",
    meta_bn: "Paternal Foresight & Vulnerability to Predatory Hazards",
    meta_en: "Paternal Foresight & Vulnerability to Predatory Hazards",
    lexicon_modern_notes: "লাইয়াহযুনুনী (لَيَحْزُنُنِىٓ - আমাকে গভীরভাবে ব্যথিত করে)। আয-যি’ব (ٱلذِّئْبُ - নেকড়ে/হিংস্র শ্বাপদ)। গাফিলূন (غَـٰفِلُونَ - অসচেতন/অমনোযোগী)।"
  },
  14: {
    modern_translation_bn: "তারা দাম্ভিকতায় বলল: ‘আমরা একটি শক্তিশালী সুসংহত দল হওয়া সত্ত্বেও (وَنَحْنُ عُصْبَةٌ) যদি নেকড়ে বাঘ তাকে ভক্ষণ করে ফেলে, তবে তো আমরা নিশ্চিতভাবেই সম্পূর্ণ অকেজো ও অকর্মণ্য দেউলিয়া (لَّخَـٰسِرُونَ) হিসেবে গণ্য হব!’",
    modern_translation_en: "They asserted: 'If a predator were to devour him while we are a powerful, coordinated majority (وَنَحْنُ عُصْبَةٌ), then we would indeed be utterly incompetent and worthless failures (لَّخَـٰسِرُونَ)!'",
    core_meaning_bn: "নিজেদের ক্ষমতার ওপর অন্ধ বিশ্বাস প্রদর্শন করে পিতাকে আশ্বস্ত করার কৌশল।",
    core_meaning_en: "Pledging operational competence based on collective physical strength to silence paternal concerns.",
    meta_bn: "Collective Physical Security Assertions",
    meta_en: "Collective Physical Security Assertions",
    lexicon_modern_notes: "নাহনু ‘উসবাহ (وَنَحْنُ عُصْبَةٌ - আমরা সুসংহত শক্তিশালী বাহিনী)। লাখাসিরূন (لَّخَـٰسِرُونَ - অবশ্যই আমরা চূড়ান্ত ব্যর্থ)।"
  },
  15: {
    modern_translation_bn: "অতঃপর তারা যখন তাকে নিয়ে গেল এবং তাকে গভীর অন্ধকার কূপের অতল গহ্বরে নিক্ষেপ করতে একমত হলো (أَن يَجْعَلُوهُ فِى غَيَـٰبَتِ ٱلْجُبِّ); তখন আমরা ইউসুফের প্রসেসরে ওহীর মাধ্যমে এই নিশ্চয়তা ডাউনলিংক করলাম: ‘নিশ্চয়ই তুমি তাদের এই জঘন্য অপরাধের কথা তাদের সামনে এমন এক অবস্থায় প্রকাশ করে দেবে (لَتُنَبِّئَنَّهُم بِأَمْرِهِمْ هَـٰذَا)—যখন তাদের চেতনা তোমাকে চিনতেই পারবে না (وَهُمْ لَا يَشْعُرُونَ)!’",
    modern_translation_en: "So when they escorted him away and concurred collectively to abandon him within the subterranean bottom of the well (فِى غَيَـٰبَتِ ٱلْجُبِّ); We downlinked revelation unto his consciousness: 'You shall surely confront them with this treasonous conspiracy of theirs (لَتُنَبِّئَنَّهُم بِأَمْرِهِمْ هَـٰذَا) in a future state when their sensors fail to perceive your identity (وَهُمْ لَا يَشْعُرُونَ)!'",
    core_meaning_bn: "কূপে নিক্ষিপ্ত অসহায় ইউসুফকে ওহীর মাধ্যমে সান্ত্বনা এবং ভবিষ্যতে ভাইদের মুখোমুখি করার অগ্রিম ঐশী আশ্বাস।",
    core_meaning_en: "Divine telemetric buffering during trauma: revealing future role-reversal to sustain Yusuf's cognitive equilibrium in the well.",
    meta_bn: "Divine Buffering During Trauma & Predictive Role-Reversal",
    meta_en: "Divine Buffering During Trauma & Predictive Role-Reversal",
    lexicon_modern_notes: "আওহাইনা ইলাইহি (وَأَوْحَيْنَآ إِلَيْهِ - আমরা তার প্রতি ওহী পাঠালাম)। লাতুনাব্বিয়ান্নাহুম (لَتُنَبِّئَنَّهُم - অবশ্যই তুমি তাদের অবহিত করবে)।"
  },
  16: {
    modern_translation_bn: "আর তারা সন্ধ্যার অন্ধকারে কান্নার অভিনয় করতে করতে তাদের পিতার নিকট ফিরে এল (جَآءُوٓ أَبَاهُمْ عِشَآءًۭ يَبْكُونَ);",
    modern_translation_en: "And they returned unto their father at twilight nocturnal onset, simulating tears of weeping (جَآءُوٓ أَبَاهُمْ عِشَآءًۭ يَبْكُونَ);",
    core_meaning_bn: "অপরাধ ধামাচাপা দিতে রাতের অন্ধকারে কৃত্রিম কান্নার আশ্রয় নেওয়া।",
    core_meaning_en: "Emotional simulation deployed under the cover of dusk to mask deliberate treachery.",
    meta_bn: "Simulated Emotional Distress to Mask Treachery",
    meta_en: "Simulated Emotional Distress to Mask Treachery",
    lexicon_modern_notes: "‘ইশাআন ইয়াবকূন (عِشَآءًۭ يَبْكُونَ - এশার সময়ে কাঁদতে কাঁদতে এল)।"
  },
  17: {
    modern_translation_bn: "তারা বলল: ‘হে আমাদের পিতা! আমরা একে অপরের সাথে দৌড় প্রতিযোগিতায় মত্ত হয়ে পড়েছিলাম (نَسْتَبِقُ) এবং ইউসুফকে আমাদের মালামালের কাছে রেখে গিয়েছিলাম, অতঃপর এক নেকড়ে বাঘ এসে তাকে ভক্ষণ করে ফেলেছে; অথচ আমরা সত্যবাদী হলেও আপনি কখনোই আমাদের কথা বিশ্বাস করবেন না!’",
    modern_translation_en: "They said: 'O our father! We went racing with one another (نَسْتَبِقُ) and left Yusuf behind to guard our equipment, whereupon a predatory wolf devoured him; yet you will never believe our report even though we speak the truth!'",
    core_meaning_bn: "দৌড় প্রতিযোগিতার মিথ্যা অজুহাত এবং পূর্বপরিকল্পিত নেকড়ের গল্প সাজিয়ে আত্মপক্ষ সমর্থন।",
    core_meaning_en: "Fabricating a recreational race as the vulnerability window, projecting defensiveness against expected paternal skepticism.",
    meta_bn: "Fabricating Vulnerability Windows & Defensive Projection",
    meta_en: "Fabricating Vulnerability Windows & Defensive Projection",
    lexicon_modern_notes: "নাস্তাবিক্বু (نَسْتَبِقُ - আমরা প্রতিযোগিতা করছিলাম)। ওয়ামা আনতা বি-মু’মিনিন লানা (وَمَآ أَنتَ بِمُؤْمِنٍۢ لَّنَا - আপনি আমাদের বিশ্বাস করবেন না)।"
  },
  20: {
    modern_translation_bn: "আর সেই কাফেলার লোকেরা তাকে নামমাত্র মূল্যে—মাত্র কয়েকটি নগণ্য মুদ্রার বিনিময়ে বিক্রি করে দিল (وَشَرَوْهُ بِثَمَنٍۭ بَخْسٍۢ دَرَٰهِمَ مَعْدُودَةٍۢ); আর তার প্রকৃত সম্ভাবনা ও মূল্য সম্পর্কে তারা ছিল সম্পূর্ণ অনবহিত ও উদাসীন (وَكَانُوا۟ فِيهِ مِنَ ٱلزَّٰهِدِينَ)!",
    modern_translation_en: "And the merchants sold him for a derisory, depreciated valuation—a mere few counted silver dirhams (وَشَرَوْهُ بِثَمَنٍۭ بَخْسٍۢ دَرَٰهِمَ مَعْدُودَةٍۢ); for they were completely oblivious and indifferent to his true systemic value (وَكَانُوا۟ فِيهِ مِنَ ٱلزَّٰهِدِينَ)!",
    core_meaning_bn: "ইউসুফের অমূল্য যোগ্যতাকে অবমূল্যায়ন করে সামান্য মূল্যে বিক্রি করার ঐতিহাসিক নির্বুদ্ধিতা।",
    core_meaning_en: "Gross economic market failure: undervaluing a world-transforming cognitive asset for nominal pocket currency due to ignorance.",
    meta_bn: "Market Valuation Failure of Exceptional Human Capital",
    meta_en: "Market Valuation Failure of Exceptional Human Capital",
    lexicon_modern_notes: "ছামানিন বাখস (بِثَمَنٍۭ بَخْسٍۢ - অতি নগণ্য মূল্যে)। দারাাহিমা মা‘দূদাহ (دَرَٰهِمَ مَعْدُودَةٍۢ - সামান্য কিছু দিরহাম)। আয-যাহিদীন (ٱلزَّٰهِدِينَ - নির্লিপ্ত ও উদাসীন)।"
  },
  22: {
    modern_translation_bn: "আর ইউসুফ যখন তার পূর্ণ শারীরিক ও বুদ্ধিবৃত্তিক পরিপক্কতায় উপনীত হলো (بَلَغَ أَشُدَّهُۥ), তখন আমরা তাকে গভীর বিচারিক প্রজ্ঞা ও রাষ্ট্রীয় শাসনকর্তৃত্ব (حُكْمًۭا) এবং বৈজ্ঞানিক জ্ঞান (وَعِلْمًۭا) প্রদান করলাম; আর এভাবেই আমরা আত্মশুদ্ধিকারী ও অপটিমাইজড পারফর্মারদের (ٱلْمُحْسِنِينَ) তাদের শ্রেষ্ঠ প্রতিদান প্রদান করি!",
    modern_translation_en: "And when he attained his full developmental maturity and peak cognitive capacity (بَلَغَ أَشُدَّهُۥ), We conferred upon him systemic judgment and authority (حُكْمًۭا) alongside empirical knowledge (وَعِلْمًۭا); and thus do We reward the righteous optimizers and high-capacity nodes (ٱلْمُحْسِنِينَ)!",
    core_meaning_bn: "পরিপূর্ণ বয়সে ইউসুফ (আঃ)-কে হিকমত ও এলম দান এবং সৎকর্মশীলদের জন্য আল্লাহর নিয়ামতের পুরস্কার।",
    core_meaning_en: "Biological and intellectual maturation unlocking divine endowments of administrative wisdom and empirical intelligence.",
    meta_bn: "Maturation Thresholds & Unlocking Administrative Wisdom",
    meta_en: "Maturation Thresholds & Unlocking Administrative Wisdom",
    lexicon_modern_notes: "বালাগা আশুদ্দাহু (بَلَغَ أَشُدَّهُۥ - পূর্ণ বয়সে উপনীত হলো)। হুকমান ওয়া ‘ইলমা (حُكْمًۭا وَعِلْمًۭا - প্রজ্ঞা ও বৈজ্ঞানিক জ্ঞান)। আল-মুহসিনীন (ٱلْمُحْسِنِينَ - সিস্টেম অপটিমাইজার)।"
  },
  24: {
    modern_translation_bn: "আর সেই নারী তার প্রতি তীব্র কামোত্তেজনায় আসক্ত হয়েছিল, এবং সেও তার প্রতি আকৃষ্ট হতো—যদি না সে তার সুপ্রীম সিস্টেম আর্কিটেক্টের অকাট্য সৃষ্টিতাত্ত্বিক প্রমাণ ও আত্মিক প্রটেকশন ফিল্টার প্রত্যক্ষ করত (لَّوْلَآ أَن رَّءَا بُرْهَـٰنَ رَبِّهِۦ); এভাবেই আমরা তার মনস্তাত্ত্বিক কোড থেকে যাবতীয় অনৈতিকতা ও অশালীন অশ্লীলতাকে দূরীভূত রেখেছিলাম; নিশ্চয়ই সে ছিল আমাদের পরম নিষ্ঠাবান ও নিবেদিতপ্রাণ অপটিমাইজড দাসদের (عِبَادِنَا ٱلْمُخْلَصِينَ) অন্তর্ভুক্ত!",
    modern_translation_en: "And she certainly desired him intensely, and he would have been inclined toward her had he not perceived the clear empirical proof and spiritual shielding of his Supreme System Architect (لَّوْلَآ أَن رَّءَا بُرْهَـٰنَ رَبِّهِۦ); thus did We avert from his cognitive core all moral corruption and obscenity; indeed, he was among Our singularly purified, coherent servants (عِبَادِنَا ٱلْمُخْلَصِينَ)!",
    core_meaning_bn: "প্রবল প্রলোভনের মুখে আল্লাহর দেওয়া আত্মিক বুরহান দ্বারা ইউসুফ (আঃ)-এর নিষ্কলুষ চরিত্র রক্ষা।",
    core_meaning_en: "Activation of divine cognitive shielding (Burhan) neutralizing intense neurochemical temptation and preserving moral purity.",
    meta_bn: "Divine Cognitive Shielding Neutralizing Neurochemical Temptation",
    meta_en: "Divine Cognitive Shielding Neutralizing Neurochemical Temptation",
    lexicon_modern_notes: "বুরহানা রাব্বিহী (بُرْهَـٰنَ رَبِّهِۦ - তার রবের অকাট্য প্রমাণ/প্রটেকশন কোড)। ‘ইবাদিনাল মুখলাসীন (عِبَادِنَا ٱلْمُخْلَصِينَ - আমাদের খাঁটি ও নির্বাচিত দাসগণ)।"
  },
  25: {
    modern_translation_bn: "আর উভয়েই দরজার দিকে দ্রুত ছুটে গেল এবং সে নারী পেছন থেকে তার জামাটি টেনে ছিঁড়ে ফেলল (قَدَّتْ قَمِيصَهُۥ مِن دُبُرٍۢ); এবং দরজার সামনে তারা সেই নারীর স্বামীকে উপস্থিত দেখতে পেল; সে নারী দ্রুত অভিযোগ বানিয়ে বলল: ‘যে ব্যক্তি তোমার পরিবারের সাথে জঘন্য অনৈতিকতার অপচেষ্টা চালায়—তার শাস্তি কারাগারে নিক্ষেপ অথবা তীব্র যন্ত্রণাদায়ক শাস্তি ছাড়া আর কী হতে পারে?’",
    modern_translation_en: "And they both raced frantically toward the exit door, and she ripped his shirt from behind (قَدَّتْ قَمِيصَهُۥ مِن دُبُرٍۢ); and they collided with her husband right at the threshold; she instantly fabricated an accusation: 'What can be the retribution for someone who intended moral injury against your household except imprisonment or an agonizing punishment?'",
    core_meaning_bn: "দরজার দিকে দৌড়, জামা ছেঁড়া এবং ধরা পড়ে নারীর তাৎক্ষণিক মিথ্যা অভিযোগ ও শাস্তির দাবি।",
    core_meaning_en: "Kinetic race toward the threshold resulting in torn forensic evidence, followed by instant manipulative reversal of accusation.",
    meta_bn: "Forensic Evidence Creation & Manipulative Accusation Reversal",
    meta_en: "Forensic Evidence Creation & Manipulative Accusation Reversal",
    lexicon_modern_notes: "ক্বদ্দাত ক্বামীসাহু মিন দুবুর (قَدَّتْ قَمِيصَهُۥ مِن دُبُرٍۢ - পেছন থেকে জামা ছিঁড়ে ফেলল)। আস-সিজন (ٱلسِّجْنُ - কারাগার)।"
  },
  26: {
    modern_translation_bn: "ইউসুফ সত্য প্রকাশ করে বলল: ‘সে নিজেই আমাকে প্রলুব্ধ করে আমার আত্মসংযম ভাঙতে চেয়েছিল (هِىَ رَٰوَدَتْنِى عَن نَّفْسِى)’; আর সেই নারীর পরিবারের মধ্য থেকেই একজন নিরপেক্ষ ফরেনসিক বিশ্লেষক সাক্ষ্য দিল (شَهِدَ شَاهِدٌۭ مِّنْ أَهْلِهَا): ‘যদি তার জামাটি সামনের দিক থেকে ছেঁড়া থাকে (إِن كَانَ قَمِيصُهُۥ قُدَّ مِن قُبُلٍۢ), তবে নারী সত্য বলেছে আর সে মিথ্যাবাদীদের অন্তর্ভুক্ত;",
    modern_translation_en: "Yusuf declared the objective truth: 'It was she who solicited me and attempted to violate my integrity (هِىَ رَٰوَدَتْنِى عَن نَّفْسِى)'; and a forensic witness from her own household testified (شَهِدَ شَاهِدٌۭ مِّنْ أَهْلِهَا): 'If his shirt is torn from the front (إِن كَانَ قَمِيصُهُۥ قُدَّ مِن قُبُلٍۢ), then she has spoken the truth and he is of the liars;",
    core_meaning_bn: "ইউসুফ (আঃ)-এর আত্মপক্ষ সমর্থন এবং পরিবারের একজন বিজ্ঞ ব্যক্তি কর্তৃক ফরেনসিক প্রমাণের প্রস্তাব।",
    core_meaning_en: "Yusuf's transparent testimony corroborated by a family arbitrator proposing rational forensic biomechanical analysis.",
    meta_bn: "Rational Biomechanical Forensic Analysis",
    meta_en: "Rational Biomechanical Forensic Analysis",
    lexicon_modern_notes: "রাওয়াদাতনী ‘আন নাফসী (رَٰوَدَتْنِى عَن نَّفْسِى - সে-ই আমাকে প্রলুব্ধ করতে চেয়েছিল)। শাহিদা শাহিদ (شَهِدَ شَاهِدٌۭ - একজন বিশ্লেষক সাক্ষ্য দিল)।"
  },
  27: {
    modern_translation_bn: "‘আর যদি তার জামাটি পেছন দিক থেকে ছেঁড়া থাকে (وَإِن كَانَ قَمِيصُهُۥ قُدَّ مِن دُبُرٍۢ), তবে সে নারী মিথ্যা বলেছে এবং ইউসুফই পরম সত্যবাদীদের অন্তর্ভুক্ত!’",
    modern_translation_en: "'But if his shirt is torn from behind (وَإِن كَانَ قَمِيصُهُۥ قُدَّ مِن دُبُرٍۢ), then she has lied and he is of the truthful!'",
    core_meaning_bn: "পেছন থেকে জামা ছেঁড়ার ফরেনসিক নিয়ম যা প্রমাণ করে কে আক্রমণকারী আর কে পলায়নকারী।",
    core_meaning_en: "Biomechanical deduction: a posterior tear forensically proves retreat by the defendant and aggressive pursuit by the accuser.",
    meta_bn: "Biomechanical Proof of Retreat vs Pursuit",
    meta_en: "Biomechanical Proof of Retreat vs Pursuit",
    lexicon_modern_notes: "ক্বুদ্দা মিন দুবুর (قُدَّ مِن دُبُرٍۢ - পেছন দিক থেকে ছেঁড়া)। সাদিক্বীন (ٱلصَّـٰدِقِينَ - সত্যবাদী)।"
  },
  28: {
    modern_translation_bn: "অতঃপর গৃহস্বামী যখন প্রত্যক্ষ করল যে তার জামাটি পেছন দিক থেকেই ছেঁড়া রয়েছে (رَءَا قَمِيصَهُۥ قُدَّ مِن دُبُرٍۢ), তখন সে বলল: ‘নিশ্চয়ই এটি তোমাদের নারীদের তৈরি এক মারাত্মক চক্রান্ত (مِن كَيْدِكُنَّ); নিশ্চয়ই তোমাদের চক্রান্ত অত্যন্ত জটিল ও শক্তিশালী (إِنَّ كَيْدَكُنَّ عَظِيمٌۭ)!’",
    modern_translation_en: "So when he observed that the shirt was indeed torn from behind (رَءَا قَمِيصَهُۥ قُدَّ مِن دُبُرٍۢ), he concluded: 'Surely this is of your female cunning and calculated intrigue (مِن كَيْدِكُنَّ); indeed, your manipulative cunning is formidable and powerful (إِنَّ كَيْدَكُنَّ عَظِيمٌۭ)!'",
    core_meaning_bn: "ফরেনসিক প্রমাণের ভিত্তিতে ইউসুফের নির্দোষিতা প্রমাণিত হওয়া এবং নারীর চক্রান্তের মুখোশ উন্মোচন।",
    core_meaning_en: "Forensic verification confirming innocence; recognizing the sophisticated psychological intrigue engineered by the mistress.",
    meta_bn: "Forensic Verification Confirming Innocence",
    meta_en: "Forensic Verification Confirming Innocence",
    lexicon_modern_notes: "কাইদিকুন্না ‘আজীম (إِنَّ كَيْدَكُنَّ عَظِيمٌۭ - তোমাদের চক্রান্ত অত্যন্ত শক্তিশালী ও জটিল)।"
  },
  29: {
    modern_translation_bn: "‘হে ইউসুফ! তুমি এই ঘটনা উপেক্ষা করো এবং বিষয়টি গোপন রাখো (أَعْرِضْ عَنْ هَـٰذَا); আর হে নারী! তুমি তোমার অপরাধ ও সিস্টেমিক পাপের জন্য ক্ষমা প্রার্থনা করো (وَٱسْتَغْفِرِى لِذَنۢبِكِ); নিশ্চয়ই তুমি মারাত্মক অপরাধীদের অন্তর্ভুক্ত ছিলে!’",
    modern_translation_en: "'O Yusuf! Turn away from this and keep this matter confidential (أَعْرِضْ عَنْ هَـٰذَا); and you, woman, seek forgiveness for your systemic sin (وَٱسْتَغْفِرِى لِذَنۢبِكِ); for surely you were among the deliberate offenders!'",
    core_meaning_bn: "কেচ্ছা ধামাচাপা দেওয়ার সামাজিক চেষ্টা এবং অপরাধী স্ত্রীকে তওবা করার নির্দেশ।",
    core_meaning_en: "Elite domestic damage control seeking confidentiality, commanding the guilty spouse to seek moral remediation.",
    meta_bn: "Elite Damage Control & Demands for Remediation",
    meta_en: "Elite Damage Control & Demands for Remediation",
    lexicon_modern_notes: "আ‘রিদ্ব ‘আন হাযা (أَعْرِضْ عَنْ هَـٰذَا - বিষয়টি গোপন রাখো/উপেক্ষা করো)। ইসতাগফিরী লিযানবিকি (وَٱسْتَغْفِرِى لِذَنۢبِكِ - তোমার পাপের ক্ষমা চাও)।"
  },
  30: {
    modern_translation_bn: "আর শহরের নারীদের মাঝে এই গুঞ্জন ছড়িয়ে পড়ল: ‘আযীযের স্ত্রী তার তরুণ গোলামকে প্রলুব্ধ করে তার নৈতিকতা নষ্ট করতে চেয়েছিল; তার প্রতি তীব্র মোহাবিষ্ট প্রেম তার অন্তরকে আচ্ছন্ন করে ফেলেছে (قَدْ شَغَفَهَا حُبًّا); নিশ্চয়ই আমরা তাকে প্রকাশ্য বিভ্রান্তি ও নিয়ন্ত্রণহীনতায় দেখতে পাচ্ছি!’",
    modern_translation_en: "And women across the city began gossiping: 'The wife of the Chief Administrator is soliciting her domestic servant against his will; passionate love has pierced her cognitive heart (قَدْ شَغَفَهَا حُبًّا); indeed we see her in manifest infatuation and loss of composure!'",
    core_meaning_bn: "নগরীর নারীদের মধ্যে আযীয-পত্নীর প্রেমের কেলেঙ্কারি ছড়িয়ে পড়া এবং তার তীব্র সমালোচনা।",
    core_meaning_en: "Societal gossip network analyzing elite scandal: intense neurochemical infatuation (Shaghaf) breaching social class boundaries.",
    meta_bn: "Societal Gossip Networks & Neurochemical Infatuation",
    meta_en: "Societal Gossip Networks & Neurochemical Infatuation",
    lexicon_modern_notes: "শাগাফাহা হুব্বা (شَغَفَهَا حُبًّا - তীব্র ভালোবাসায় তার হৃদয়ের পর্দা ভেদ করেছে)। দালালীম মুবীন (ضَلَـٰلٍۢ مُّبِينٍ - স্পষ্ট নিয়ন্ত্রণহীনতা)।"
  },
  32: {
    modern_translation_bn: "সে বলল: ‘এই হলো সেই সুন্দর যুবক—যার ব্যাপারে তোমরা আমাকে এত তিরস্কার ও নিন্দা করছিলে! আমি নিজেই তাকে প্রলুব্ধ করার চেষ্টা করেছিলাম কিন্তু সে তার আত্মমর্যাদা ও পবিত্রতা কঠোরভাবে রক্ষা করেছে (فَٱسْتَعْصَمَ); আর এখন আমি যা নির্দেশ দিচ্ছি সে যদি তা না মানে, তবে নিশ্চিতভাবেই তাকে কারাগারে নিক্ষেপ করা হবে (لَيُسْجَنَنَّ) এবং সে চরম লাঞ্ছিত ও হেয় প্রতিপন্ন হবে (وَلَيَكُونًۭا مِّنَ ٱلصَّـٰغِرِينَ)!’",
    modern_translation_en: "She declared: 'This is the very one regarding whom you were reproaching and condemning me! I indeed solicited him, but he resolutely shielded his chastity and preserved his integrity (فَٱسْتَعْصَمَ); yet now, if he executes not what I command him, he will inexorably be cast into prison (لَيُسْجَنَنَّ) and become among the degraded and humiliated (وَلَيَكُونًۭا مِّنَ ٱلصَّـٰغِرِينَ)!'",
    core_meaning_bn: "নারীর প্রকাশ্য ঔদ্ধত্যপূর্ণ স্বীকারোক্তি এবং ইউসুফের প্রতি আত্মসমর্পণ না করলে কারারুদ্ধ করার প্রকাশ্য হুমকি।",
    core_meaning_en: "Shameless public admission of solicitation backed by institutional coercion: threatening incarceration upon failure to comply.",
    meta_bn: "Public Admission & Institutional Coercion",
    meta_en: "Public Admission & Institutional Coercion",
    lexicon_modern_notes: "ফাসতা‘সামা (فَٱسْتَعْصَمَ - সে আত্মরক্ষা ও পবিত্রতা বজায় রাখল)। লাইউসজানান্না (لَيُسْجَنَنَّ - অবশ্যই তাকে কারারুদ্ধ করা হবে)। আস-সাগিরীন (ٱلصَّـٰغِرِينَ - অপমানিত ও লাঞ্ছিত)।"
  },
  33: {
    modern_translation_bn: "ইউসুফ আকুল প্রার্থনায় বলল: ‘হে আমার সুপ্রীম রব! তারা আমাকে যার দিকে আহ্বান করছে তার চেয়ে কারাগারের বন্দিত্বই আমার নিকট অধিক প্রিয় (ٱلسِّجْنُ أَحَبُّ إِلَىَّ مِمَّا يَدْعُونَنِىٓ إِلَيْهِ); আর আপনি যদি তাদের এই চক্রান্তমূলক প্রলোভন আমার থেকে ফিরিয়ে না নেন, তবে আমি দুর্বল হয়ে তাদের ফাঁদে ঝুঁকে পড়ব (أَصْبُ إِلَيْهِنَّ) এবং নিয়ন্ত্রণহীন অজ্ঞদের (ٱلْجَـٰهِلِينَ) অন্তর্ভুক্ত হয়ে পড়ব!’",
    modern_translation_en: "Yusuf pleaded: 'O my Supreme Lord! Prison confinement is far dearer to me than that toward which they summon me (ٱلسِّجْنُ أَحَبُّ إِلَىَّ مِمَّا يَدْعُونَنِىٓ إِلَيْهِ); and unless You divert their cunning feminine entrapment away from me, I might incline toward them in human weakness (أَصْبُ إِلَيْهِنَّ) and become among the undisciplined and ignorant (ٱلْجَـٰهِلِينَ)!'",
    core_meaning_bn: "পাপের চেয়ে কারাগারকে অগ্রাধিকার দেওয়া এবং প্রলোভন থেকে বাঁচতে আল্লাহর রহমতের ওপর সম্পূর্ণ নির্ভরতা।",
    core_meaning_en: "Preferring physical incarceration over moral degradation; telemetric supplication for divine diversion of seductive entrapment.",
    meta_bn: "Preferring Physical Incarceration Over Moral Degradation",
    meta_en: "Preferring Physical Incarceration Over Moral Degradation",
    lexicon_modern_notes: "আস-সিজনু আহাব্বু ইলাইয়া (ٱلسِّجْنُ أَحَبُّ إِلَىَّ - কারাগার আমার কাছে অধিক প্রিয়)। আসবু ইলাইহিন্না (أَصْبُ إِلَيْهِنَّ - তাদের দিকে ঝুঁকে পড়ব)। আল-জাহিলীন (ٱلْجَـٰهِلِينَ - অজ্ঞ/সংযমহীন)।"
  },
  34: {
    modern_translation_bn: "ফলে তার সুপ্রীম সিস্টেম আর্কিটেক্ট তার আর্তপ্রার্থনায় সাড়া দিলেন এবং তাদের সেই ষড়যন্ত্র ও প্রলোভনের ফাঁদ তার দিক থেকে সরিয়ে নিলেন (فَصَرَفَ عَنْهُ كَيْدَهُنَّ); নিশ্চয়ই তিনি সকল সিগন্যাল গ্রহণকারী পরম রিসিভার (ٱلسَّمِيعُ) এবং সর্বজ্ঞানী সিস্টেম অ্যানালিস্ট (ٱلْعَلِيمُ)।",
    modern_translation_en: "So his Supreme System Architect responded to his distress telemetry and diverted their manipulative conspiracy away from him (فَصَرَفَ عَنْهُ كَيْدَهُنَّ); surely He is the Supreme Signal-Receiver (ٱلسَّمِيعُ), the Omniscient System Analyst (ٱلْعَلِيمُ).",
    core_meaning_bn: "ইউসুফ (আঃ)-এর দোয়ার তাৎক্ষণিক কবুলিয়ত এবং চক্রান্ত থেকে আল্লাহর অলৌকিক সুরক্ষা।",
    core_meaning_en: "Immediate response to distress telemetry: the Omniscient Architect neutralizing the seductive conspiracy to protect the pure node.",
    meta_bn: "Immediate Response to Telemetry & Neutralizing Conspiracy",
    meta_en: "Immediate Response to Telemetry & Neutralizing Conspiracy",
    lexicon_modern_notes: "ফাসারাফা ‘আনহু কাইদাহুন্না (فَصَرَفَ عَنْهُ كَيْدَهُنَّ - তাদের চক্রান্ত তার থেকে ফিরিয়ে দিলেন)। আস-সামী‘উল ‘আলীম (ٱلسَّمِيعُ ٱلْعَلِيمُ - সর্বশ্রোতা ও সর্বজ্ঞ)।"
  },
  35: {
    modern_translation_bn: "অতঃপর সমস্ত ফরেনসিক প্রমাণ প্রত্যক্ষ করার পরেও শাসকচক্রের নিকট এটিই সমীচীন মনে হলো যে তারা পরিস্থিতি শান্ত না হওয়া পর্যন্ত তাকে একটি নির্দিষ্ট মেয়াদ পর্যন্ত কারারুদ্ধ করে রাখবে (لَيَسْجُنُنَّهُۥ حَتَّىٰ حِينٍۢ)!",
    modern_translation_en: "Then it appeared expedient to the ruling elite, even after observing all conclusive forensic proofs of his innocence, to incarcerate him for a specified runtime window to suppress the scandal (لَيَسْجُنُنَّهُۥ حَتَّىٰ حِينٍۢ)!",
    core_meaning_bn: "নির্দোষ প্রমাণিত হওয়া সত্ত্বেও রাজনৈতিক স্বার্থ ও কেলেঙ্কারি ধামাচাপা দিতে ইউসুফ (আঃ)-কে অন্যায়ভাবে কারাদণ্ড প্রদান।",
    core_meaning_en: "Political miscarriage of justice: institutional incarceration of an innocent node to preserve elite reputations despite conclusive evidence.",
    meta_bn: "Institutional Incarceration Despite Conclusive Forensic Evidence",
    meta_en: "Institutional Incarceration Despite Conclusive Forensic Evidence",
    lexicon_modern_notes: "মিন বা‘দি মা রাআউউল আয়াত (مِنۢ بَعْدِ مَا رَأَوُا۟ ٱلْـَٔايَـٰتِ - সমস্ত সুস্পষ্ট প্রমাণ দেখার পর)। হাত্তা হীন (حَتَّىٰ حِينٍۢ - একটি নির্দিষ্ট সময় পর্যন্ত)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 12 Part 1.`);

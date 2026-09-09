const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/18.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  2: {
    modern_translation_bn: "এক পরম ভারসাম্যপূর্ণ ও সঠিক স্ট্যান্ডার্ড সিস্টেম হিসেবে (قَيِّمًۭا)—যাতে তিনি তাঁর পক্ষ থেকে চরম ও প্রত্যক্ষ প্রাকৃতিক বিপর্যয় সম্পর্কে সতর্ক করতে পারেন (لِّيُنذِرَ بَأْسًۭا شَدِيدًۭا مِّن لَّدُنْهُ), এবং সেই সচেতন বিশ্বাসীদের সুসংবাদ দিতে পারেন যারা সার্বজনীন কল্যাণমূলক ও সুষম কর্ম সম্পাদন করে (يَعْمَلُونَ ٱلصَّـٰلِحَـٰتِ)—যে তাদের জন্য নির্ধারিত রয়েছে এক সর্বোত্তম ও চিরস্থায়ী প্রতিদান (أَنَّ لَهُمْ أَجْرًا حَسَنًۭا)!",
    modern_translation_en: "An impeccably upright, standard system (قَيِّمًۭا)—to warn of a severe, direct systemic retribution emanating from His presence (لِّيُنذِرَ بَأْسًۭا شَدِيدًۭا مِّن لَّدُنْهُ), and to announce glad tidings unto the conscious aligned believers who execute optimizing works (يَعْمَلُونَ ٱلصَّـٰلِحَـٰتِ)—that theirs shall be an optimal, magnificent reward (أَنَّ لَهُمْ أَجْرًا حَسَنًۭا)!",
    core_meaning_bn: "কুরআন একটি অবিকৃত মানদণ্ড যা অসৎদের সতর্ক করে এবং নেককারদের জন্য মহাপুরস্কারের ঘোষণা দেয়।",
    core_meaning_en: "The Quran as an invariant calibrated baseline delivering warning of systemic penalty and promising optimal returns for constructive enterprise.",
    meta_bn: "The Invariant Calibrated Baseline and Optimal Returns",
    meta_en: "The Invariant Calibrated Baseline and Optimal Returns",
    lexicon_modern_notes: "ক্বাইয়িমা (قَيِّمًۭا - পরম ভারসাম্যপূর্ণ ও নির্ভুল সোজা)। বা’সান শাদীদা (بَأْسًۭا شَدِيدًۭا - চরম কঠোর শক্তি/বিপর্যয়)।"
  },
  3: {
    modern_translation_bn: "যেখানে তারা অনন্তকাল ও নিরবচ্ছিন্ন সময়জুড়ে পরম স্থায়িত্বে অবস্থান করবে (مَّـٰكِثِينَ فِيهِ أَبَدًۭا)!",
    modern_translation_en: "Wherein they shall permanently abide across perpetual temporal duration (مَّـٰكِثِينَ فِيهِ أَبَدًۭا)!",
    core_meaning_bn: "জান্নাতে সৎকর্মশীলদের চিরস্থায়ী অবস্থান।",
    core_meaning_en: "Perpetual duration in an entropy-free thermodynamic state of fulfillment.",
    meta_bn: "Perpetual Duration in Optimal Fulfillment",
    meta_en: "Perpetual Duration in Optimal Fulfillment",
    lexicon_modern_notes: "মাকিছীনা ফীহি আবাদা (مَّـٰكِثِينَ فِيهِ أَبَدًۭا - সেখানে চিরন্তনভাবে অবস্থানকারী)।"
  },
  5: {
    modern_translation_bn: "এই বিষয়ে তাদের কোনো বিজ্ঞানসম্মত জ্ঞান বা পরীক্ষিত তথ্য নেই (مَّا لَهُم بِهِۦ مِنْ عِلْمٍۢ), এবং না তাদের পিতৃপুরুষদের কোনো ভিত্তি ছিল (وَلَا لِـَٔابَآئِهِمْ); তাদের মুখ থেকে বের হওয়া এই কথাটি চরম মারাত্মক ও বিভ্রান্তিকর (كَبُرَتْ كَلِمَةًۭ تَخْرُجُ مِنْ أَفْوَٰهِهِمْ); তারা সম্পূর্ণ ভিত্তিহীন বিভ্রান্তিকর অসত্য ছাড়া কিছুই উচ্চারণ করছে না (إِن يَقُولُونَ إِلَّا كَذِبًۭا)!",
    modern_translation_en: "They possess zero scientific knowledge or empirical validation concerning this claim (مَّا لَهُم بِهِۦ مِنْ عِلْمٍۢ), nor did their ancestors (وَلَا لِـَٔابَآئِهِمْ); monstrous is the assertion that issues from their mouths (كَبُرَتْ كَلِمَةًۭ تَخْرُجُ مِنْ أَفْوَٰهِهِمْ); they utter nothing but systemic falsehood and delusion (إِن يَقُولُونَ إِلَّا كَذِبًۭا)!",
    core_meaning_bn: "আল্লাহর সন্তান থাকার অবৈজ্ঞানিক ও কল্পিত দাবির তীব্র খণ্ডন।",
    core_meaning_en: "Scientific refutation of anthropomorphic theological fabrications lacking epistemological grounding.",
    meta_bn: "Epistemological Void of Anthropomorphic Theology",
    meta_en: "Epistemological Void of Anthropomorphic Theology",
    lexicon_modern_notes: "মা লাহুম বিহী মিন ‘ইলম (مَّا لَهُم بِهِۦ مِنْ عِلْمٍۢ - তাদের কোনো জ্ঞান ও প্রমাণ নেই)। কাযিবা (كَذِبًۭا - অসত্য/তথ্যগত ভ্রান্তি)।"
  },
  6: {
    modern_translation_bn: "তবে কি তুমি তাদের পেছনে অতিরিক্ত উদ্বেগ ও বেদনায় নিজেকে ধ্বংস করে ফেলবে (فَلَعَلَّكَ بَـٰخِعٌۭ نَّفْسَكَ عَلَىٰٓ ءَاثَـٰرِهِمْ)—যদি তারা এই কেন্দ্রীয় মহাজাগতিক বার্তায় বিশ্বাস ও একাত্মতা প্রকাশ না করে (إِن لَّمْ يُؤْمِنُوا۟ بِهَـٰذَا ٱلْحَدِيثِ أَسَفًا)?",
    modern_translation_en: "Then perhaps you would exhaust your very vital energy in grief following in their wake (فَلَعَلَّكَ بَـٰخِعٌۭ نَّفْسَكَ عَلَىٰٓ ءَاثَـٰرِهِمْ)—if they persistently refuse to synchronize faith with this central cosmic discourse (إِن لَّمْ يُؤْمِنُوا۟ بِهَـٰذَا ٱلْحَدِيثِ أَسَفًا)?",
    core_meaning_bn: "মানুষের অবিশ্বাসে ব্যথিত হয়ে নিজেকে ধ্বংসের মুখে ঠেলে না দিতে নবীর প্রতি সহানুভূতিশীল ঐশী নির্দেশনা।",
    core_meaning_en: "Divine guidance preventing biological burnout and psychological exhaustion caused by persistent societal rejection.",
    meta_bn: "Biological Preservation Against Cognitive Burnout",
    meta_en: "Biological Preservation Against Cognitive Burnout",
    lexicon_modern_notes: "বাখি‘উন নাফছাক (بَـٰخِعٌۭ نَّفْسَكَ - নিজের প্রাণ ক্ষয়কারী/ধ্বংসকারী)। আল-হাদীস (ٱلْحَدِيثِ - এই আধুনিক তথ্যপ্রবাহ/বাণী)। আসাফা (أَسَفًا - গভীর পরিতাপ ও ক্ষোভ)।"
  },
  7: {
    modern_translation_bn: "নিশ্চয়ই ভূপৃষ্ঠে যা কিছু রয়েছে—আমরা সেগুলোকে তার জন্য আকর্ষণীয় অলঙ্কার ও ভারসাম্যপূর্ণ জৈব পরিবেশ হিসেবে সৃষ্টি করেছি (إِنَّا جَعَلْنَا مَا عَلَى ٱلْأَرْضِ زِينَةًۭ لَّهَا), যাতে আমরা মানবজাতিকে পরীক্ষা করতে পারি যে কর্মে ও অবদানে তাদের মধ্যে কে সর্বাধিক উন্নত ও সর্বোত্তম (لِنَبْلُوَهُمْ أَيُّهُمْ أَحْسَنُ عَمَلًۭا)!",
    modern_translation_en: "Verily, whatever exists upon the terrestrial earth We have engineered as an ornamental, functional equilibrium for it (إِنَّا جَعَلْنَا مَا عَلَى ٱلْأَرْضِ زِينَةًۭ لَّهَا), in order to test conscious agents as to which of them is optimal in moral execution and constructive enterprise (لِنَبْلُوَهُمْ أَيُّهُمْ أَحْسَنُ عَمَلًۭا)!",
    core_meaning_bn: "পৃথিবীর বস্তুগত রূপ ও সম্পদ মানুষের আমলের উৎকর্ষ পরীক্ষার জন্য এক জীবন্ত পরীক্ষাগার।",
    core_meaning_en: "The terrestrial biosphere engineered as a functional testing matrix evaluating constructive execution among conscious agents.",
    meta_bn: "The Terrestrial Matrix of Behavioral Optimization",
    meta_en: "The Terrestrial Matrix of Behavioral Optimization",
    lexicon_modern_notes: "যীনাতাল লাহা (زِينَةًۭ لَّهَا - এর জন্য শোভা ও ইকোলজিক্যাল সৌন্দর্য)। আহসানু ‘আমালা (أَحْسَنُ عَمَلًۭا - কর্মে সর্বাধিক উৎকৃষ্ট ও অপটিমাইজড)।"
  },
  8: {
    modern_translation_bn: "এবং নিশ্চয়ই তার উপরিভাগে যা কিছু দৃশ্যমান রয়েছে—আমরা একদিন সেগুলোকে উদ্ভিদহীন, শুষ্ক ও ধূলিময় মসৃণ সমতলে পরিণত করব (وَإِنَّا لَجَـٰعِلُونَ مَا عَلَيْهَا صَعِيدًۭا جُرُزًا)!",
    modern_translation_en: "And indeed, all that flourishes upon it We shall ultimately transform into barren, desiccated, and leveled dust (وَإِنَّا لَجَـٰعِلُونَ مَا عَلَيْهَا صَعِيدًۭا جُرُزًا)!",
    core_meaning_bn: "পার্থিব সমৃদ্ধির ক্ষণস্থায়িত্ব: কিয়ামতের দিনে পৃথিবীর যাবতীয় ভূদৃশ্যের শুষ্ক সমতলে রূপান্তর।",
    core_meaning_en: "Thermodynamic dissolution: transforming complex biospheric structures into homogeneous, desiccated geological ground.",
    meta_bn: "Geological Dissolution and Homogeneous Levelling",
    meta_en: "Geological Dissolution and Homogeneous Levelling",
    lexicon_modern_notes: "সা‘ঈদান জুরুযা (صَعِيدًۭا جُرُزًا - শুষ্ক, শস্যহীন ও মসৃণ উন্মুক্ত ভূমি)।"
  },
  9: {
    modern_translation_bn: "তবে কি তুমি মনে করো যে—গুহাবাসী তরুণদল এবং তাদের সংরক্ষিত তথ্যাদির ফলক (أَصْحَـٰبَ ٱلْكَهْفِ وَٱلرَّقِيمِ) আমাদের বৈজ্ঞানিক নিদর্শনাবলীর মধ্যে সবচেয়ে বিস্ময়কর কোনো ঘটনা ছিল (كَانُوا۟ مِنْ ءَايَـٰتِنَا عَجَبًا)?",
    modern_translation_en: "Do you assume that the Companions of the Geological Cave and the Inscribed Data Tablet (أَصْحَـٰبَ ٱلْكَهْفِ وَٱلرَّقِيمِ) were the most astonishing among Our cosmic empirical signs (كَانُوا۟ مِنْ ءَايَـٰتِنَا عَجَبًا)?",
    core_meaning_bn: "আসহাবে কাহাফ ও তাদের পাথুরে নথির ঘটনা আল্লাহর অগণিত মহাজাগতিক নিদর্শনের মাঝে একটি স্বাভাবিক বৈজ্ঞানিক বাস্তবতা মাত্র।",
    core_meaning_en: "Framing the physiological suspension in the cave and its inscribed archaeological record as an expected manifestation of divine physical laws.",
    meta_bn: "Physiological Suspension and Inscribed Archaeological Record",
    meta_en: "Physiological Suspension and Inscribed Archaeological Record",
    lexicon_modern_notes: "আসহাবুল কাহফ (أَصْحَـٰبَ ٱلْكَهْفِ - গুহার অধিবাসী)। আর-রাক্বীম (وَٱلرَّقِيمِ - খোদাইকৃত লিপিবোধক ফলক/এনকোডেড রেকর্ড)। ‘আজাবা (عَجَبًا - বিস্ময়কর ঘটনা)।"
  },
  10: {
    modern_translation_bn: "যখন সেই প্রগতিশীল যুবকেরা গুহার সুরক্ষিত ভৌগোলিক আশ্রয়ে আশ্রয় নিয়েছিল (إِذْ أَوَى ٱلْفِتْيَةُ إِلَى ٱلْكَهْفِ), তখন তারা প্রার্থনা করেছিল: ‘হে আমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট! আপনার সান্নিধ্য থেকে আমাদের বিশেষ রহমত ও সুরক্ষা প্রদান করুন (ءَاتِنَا مِن لَّدُنكَ رَحْمَةًۭ), এবং আমাদের এই সংকটময় কার্যক্রমে সঠিক দিকনির্দেশনা ও ভারসাম্য প্রস্তুত করে দিন (وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًۭا)!’",
    modern_translation_en: "When the conscious youth sought refuge within the geological shelter of the cave (إِذْ أَوَى ٱلْفِتْيَةُ إِلَى ٱلْكَهْفِ), they supplicated: 'Our Supreme System Architect! Bestow upon us sustaining mercy and protection directly from Your presence (ءَاتِنَا مِن لَّدُنكَ رَحْمَةًۭ), and engineer for us optimal guidance and rectitude in our operational trajectory (وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًۭا)!'",
    core_meaning_bn: "জালেম সমাজের অত্যাচার থেকে বাঁচতে যুবকদের গুহায় আশ্রয় এবং সঠিক পথের জন্য ঐশী সাহায্য প্রার্থনা।",
    core_meaning_en: "Seeking structural sanctuary from systemic tyranny and supplicating for divine algorithmic trajectory calibration.",
    meta_bn: "Sanctuary from Tyranny and Trajectory Calibration",
    meta_en: "Sanctuary from Tyranny and Trajectory Calibration",
    lexicon_modern_notes: "আল-ফিতয়াহ (ٱلْفِتْيَةُ - সাহসী সচেতন যুবসমাজ)। রাশিদা (رَشَدًۭا - সঠিক, ভারসাম্যপূর্ণ ও প্রজ্ঞাময় পথ)।"
  },
  11: {
    modern_translation_bn: "অতঃপর আমরা বহু বছর ধরে গুহার অভ্যন্তরে তাদের শ্রুতি ও অডিটরি ইন্দ্রিয়ের ওপর সংকেত-রোধী সেন্সরি পর্দা নিক্ষেপ করে নিষ্ক্রিয় করে দিলাম (فَضَرَبْنَا عَلَىٰٓ ءَاذَانِهِمْ فِى ٱلْكَهْفِ سِنِينَ عَدَدًۭا)!",
    modern_translation_en: "Thereupon We cast an acoustic-blocking sensory veil over their auditory faculties inside the cave for a counted sequence of years (فَضَرَبْنَا عَلَىٰٓ ءَاذَانِهِمْ فِى ٱلْكَهْفِ سِنِينَ عَدَدًۭا)!",
    core_meaning_bn: "কানের শ্রবণশক্তি বন্ধ করে দিয়ে গুহায় যুবকদের দীর্ঘকাল গভীর মেটাবলিক ঘুমে নিমজ্জিত রাখা।",
    core_meaning_en: "Sensory neuro-inhibition: attenuating auditory inputs to maintain prolonged, uninterrupted biological hibernation.",
    meta_bn: "Auditory Neuro-Inhibition and Prolonged Hibernation",
    meta_en: "Auditory Neuro-Inhibition and Prolonged Hibernation",
    lexicon_modern_notes: "দারাবনা ‘আলা আযানুহিম (فَضَرَبْنَا عَلَىٰٓ ءَاذَانِهِمْ - কানের ওপর পর্দা/শ্রবণ ইনপুট ব্লক করে দিয়েছি)। সিনীনা ‘আদাদা (سِنِينَ عَدَدًۭا - বহু ধারাবাহিক গণনাযোগ্য বছর)।"
  },
  12: {
    modern_translation_bn: "তারপর আমরা তাদের পুনরায় পুনরুজ্জীবিত ও জাগ্রত করলাম (ثُمَّ بَعَثْنَـٰهُمْ), যাতে আমরা যাচাই করে প্রদর্শন করতে পারি যে—দুটি দলের মধ্যে কোনটি তাদের অবস্থানের পরম সময়সীমা অধিক নির্ভুলভাবে গণনা করতে সক্ষম (لِنَعْلَمَ أَىُّ ٱلْحِزْبَيْنِ أَحْصَىٰ لِمَا لَبِثُوٓا۟ أَمَدًۭا)!",
    modern_translation_en: "Then We re-awakened their biological consciousness (ثُمَّ بَعَثْنَـٰهُمْ), in order to demonstrate which of the two analytical parties was more accurate in computing the duration they had remained suspended (لِنَعْلَمَ أَىُّ ٱلْحِزْبَيْنِ أَحْصَىٰ لِمَا لَبِثُوٓا۟ أَمَدًۭا)!",
    core_meaning_bn: "দীর্ঘ নিদ্রার পর তাদের জাগরণ এবং সময়ের গণনায় মানুষের হিসাবের তারতম্য পরীক্ষা।",
    core_meaning_en: "Biological reactivation from metabolic stasis to test empirical chronological computation across conscious observers.",
    meta_bn: "Biological Reactivation and Chronological Computation",
    meta_en: "Biological Reactivation and Chronological Computation",
    lexicon_modern_notes: "বা‘আছনাহুম (بَعَثْنَـٰهُمْ - তাদের আমরা জাগ্রত/সক্রিয় করলাম)। আহসা (أَحْصَىٰ - সর্বাধিক নির্ভুল গণনা করেছে)। আমাদা (أَمَدًۭا - সুনির্দিষ্ট সময়কাল)।"
  },
  13: {
    modern_translation_bn: "আমরা স্বয়ং তোমার কাছে তাদের বাস্তব ঘটনা নিখুঁত সত্য ও বৈজ্ঞানিক নির্ভুলতায় বর্ণনা করছি (نَحْنُ نَقُصُّ عَلَيْكَ نَبَأَهُم بِٱلْحَقِّ); নিশ্চয়ই তারা ছিল এমন কতিপয় সচেতন যুবক—যারা তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের প্রতি গভীর বিশ্বাসে একাত্ম হয়েছিল (إِنَّهُمْ فِتْيَةٌ ءَامَنُوا۟ بِرَبِّهِمْ), এবং আমরা তাদের হেদায়াত ও বুদ্ধিবৃত্তিক সক্ষমতাকে আরও বৃদ্ধি করেছিলাম (وَزِدْنَـٰهُمْ هُدًۭى)!",
    modern_translation_en: "We narrate unto you their historical transmission with invariant objective truth (نَحْنُ نَقُصُّ عَلَيْكَ نَبَأَهُم بِٱلْحَقِّ); verily they were conscious youths who synchronized faith in their Supreme System Architect (إِنَّهُمْ فِتْيَةٌ ءَامَنُوا۟ بِرَبِّهِمْ), and We exponentially amplified their guidance and clarity (وَزِدْنَـٰهُمْ هُدًۭى)!",
    core_meaning_bn: "যুবকদের ঈমানের দৃঢ়তা এবং আল্লাহর পক্ষ থেকে তাদের হিদায়াত ও প্রজ্ঞা বৃদ্ধির বাস্তব বিবরণ।",
    core_meaning_en: "Authentic historical transmission of youth resisting tyranny, rewarded with exponential cognitive guidance.",
    meta_bn: "Systemic Resistance to Tyranny and Guidance Amplification",
    meta_en: "Systemic Resistance to Tyranny and Guidance Amplification",
    lexicon_modern_notes: "নাবা’আহুম বিল-হাক্ব (نَبَأَهُم بِٱلْحَقِّ - তাদের সংবাদ পরম বাস্তব সত্যসহ)। ওয়া যিদ্নাহুম হুদা (وَزِدْنَـٰهُمْ هُدًۭى - তাদের প্রজ্ঞা ও হেদায়াত বাড়িয়ে দিলাম)।"
  },
  14: {
    modern_translation_bn: "এবং আমরা তাদের মনস্তাত্ত্বিক সংকল্প ও প্রসেসরকে সুদৃঢ় করেছিলাম (وَرَبَطْنَا عَلَىٰ قُلُوبِهِمْ), যখন তারা নির্ভীকভাবে দাঁড়িয়ে ঘোষণা করেছিল: ‘আমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট হলেন সমগ্র মহাজাগতিক আকাশমণ্ডল ও পৃথিবীর পরম নিয়ন্ত্রক (رَبُّنَا رَبُّ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ); আমরা কখনোই তাঁর সমান্তরালে অন্য কোনো ডামি উপাস্যের কাছে আহ্বান জানাব না (لَن نَّدْعُوَا۟ مِن دُونِهِۦٓ إِلَـٰهًۭا); তেমনটি করলে তা হবে চরম অযৌক্তিক ও ভ্রান্ত সীমালঙ্ঘন (لَّقَدْ قُلْنَآ إِذًۭا شَطَطًا)!’",
    modern_translation_en: "And We fortified their cognitive processors with unwavering resolve (وَرَبَطْنَا عَلَىٰ قُلُوبِهِمْ), when they stood up proclaiming: 'Our Supreme System Architect is the Lord of the celestial dimensions and the earth (رَبُّنَا رَبُّ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ); never shall we invoke any entity beside Him as a sovereign authority (لَن نَّدْعُوَا۟ مِن دُونِهِۦٓ إِلَـٰهًۭا); for we would then have uttered an outrageous departure from truth (لَّقَدْ قُلْنَآ إِذًۭا شَطَطًا)!'",
    core_meaning_bn: "জালেমের দরবারে যুবকদের আপসহীন তাওহীদের ঘোষণা এবং অন্তরে আল্লাহর দেওয়া সাহস।",
    core_meaning_en: "Psychological resilience and bold public affirmation of uncompromised cosmic monotheism against idolatrous power.",
    meta_bn: "Psychological Resilience in Affirming Cosmic Monotheism",
    meta_en: "Psychological Resilience in Affirming Cosmic Monotheism",
    lexicon_modern_notes: "রাবাত্বনা ‘আলা কুলূবিহিম (وَرَبَطْنَا عَلَىٰ قُلُوبِهِمْ - তাদের অন্তর সুদৃঢ় ও ভয়মুক্ত করলাম)। শাত্বাত্বা (شَطَطًا - চরম সীমালঙ্ঘনমূলক ও অযৌক্তিক কথা)।"
  },
  18: {
    modern_translation_bn: "আর তুমি তাদের দেখলে মনে করতে তারা সম্পূর্ণ সজাগ ও জাগ্রত (وَتَحْسَبُهُمْ أَيْقَاظًۭا), অথচ তারা ছিল গভীর মেটাবলিক ঘুমে আচ্ছন্ন (وَهُمْ رُقُودٌۭ); এবং আমরা টিস্যু নেক্রোসিস রোধে তাদের শরীরকে পর্যায়ক্রমে ডানপাশে ও বামপাশে ঘুরিয়ে দিচ্ছিলাম (وَنُقَلِّبُهُمْ ذَاتَ ٱلْيَمِينِ وَذَاتَ ٱلشِّمَالِ); আর তাদের রক্ষক ক্যানাইন প্রাণীটি গুহার প্রবেশদ্বারে সামনের দুই পা প্রসারিত করে অবস্থান করছিল (وَكَلْبُهُم بَـٰسِطٌۭ ذِرَاعَيْهِ بِٱلْوَصِيدِ); তুমি যদি তাদের পর্যবেক্ষণ করতে তবে ভয়ে পৃষ্ঠপ্রদর্শন করে পলায়ন করতে এবং তাদের রূপে এক গভীর আতঙ্কে আচ্ছন্ন হতে (وَلَمُلِئْتَ مِنْهُمْ رُعْبًۭا)!",
    modern_translation_en: "And you would have deemed them fully awake (وَتَحْسَبُهُمْ أَيْقَاظًۭا), while they remained in deep metabolic suspended dormancy (وَهُمْ رُقُودٌۭ); and We cyclically rotated their bodies to the right and to the left to preserve tissue integrity and prevent pressure sores (وَنُقَلِّبُهُمْ ذَاتَ ٱلْيَمِينِ وَذَاتَ ٱلشِّمَالِ); while their companion canine stretched its forelegs at the threshold of the entrance (وَكَلْبُهُم بَـٰسِطٌۭ ذِرَاعَيْهِ بِٱلْوَصِيدِ); had you observed them, you would surely have turned away in retreat, filled with overwhelming awe and dread (وَلَمُلِئْتَ مِنْهُمْ رُعْبًۭا)!",
    core_meaning_bn: "হাইবারনেশনের সময় চোখ খোলা থাকা এবং বেডসোর ও পচন রোধে নিয়মিত পাশ পরিবর্তনের চিকিৎসাবৈজ্ঞানিক বিস্ময়।",
    core_meaning_en: "Medical physiological marvel: cyclical body turning preventing pressure necrosis, ocular aperture preservation during profound metabolic torpor.",
    meta_bn: "Physiological Decubitus Prevention in Prolonged Stasis",
    meta_en: "Physiological Decubitus Prevention in Prolonged Stasis",
    lexicon_modern_notes: "রুক্বূদ (رُقُودٌۭ - গভীর নিষ্ক্রিয় ঘুম/হাইবারনেশন)। নুকল্লিবুহুম (وَنُقَلِّبُهُمْ - আমরা তাদের দিক পরিবর্তন করাতাম)। আল-ওয়াসীদ (بِٱلْوَصِيدِ - গুহার উন্মুক্ত প্রবেশদ্বার)।"
  },
  19: {
    modern_translation_bn: "আর এভাবেই আমরা তাদের চেতনাকে পুনরায় জাগ্রত করলাম (وَكَذَٰلِكَ بَعَثْنَـٰهُمْ), যাতে তারা পরস্পরের মধ্যে অবস্থানকাল নিয়ে জিজ্ঞাসাবাদ করতে পারে (لِيَتَسَآءَلُوا۟ بَيْنَهُمْ); তাদের একজন বলল: ‘তোমরা কত সময় এভাবে অতিবাহিত করেছ (كَمْ لَبِثْتُمْ)?’ অন্যরা বলল: ‘আমরা হয়তো মাত্র একদিন অথবা দিনের সামান্য একটি অংশ অবস্থান করেছি (لَبِثْنَا يَوْمًا أَوْ بَعْضَ يَوْمٍۢ)!’ অবশেষে তারা বলল: ‘তোমাদের সুপ্রীম আর্কিটেক্টই সবচেয়ে ভালো জানেন তোমরা কত সময় অবস্থান করেছ; অতএব তোমাদের একজনকে এই রূপার মুদ্রা দিয়ে শহরে পাঠাও (فَٱبْعَثُوٓا۟ أَحَدَكُم بِوَرِقِكُمْ هَـٰذِهِۦٓ إِلَى ٱلْمَدِينَةِ), সে যেন পর্যবেক্ষণ করে কোন খাবারটি সর্বাধিক জীবাণুমুক্ত ও স্বাস্থ্যসম্মত (فَلْيَنظُرْ أَيُّهَآ أَزْكَىٰ طَعَامًۭا), এবং সেখান থেকে জীবিকা নিয়ে আসে; আর সে যেন চরম সতর্কতা বজায় রাখে (وَلْيَتَلَطَّفْ) এবং কাউকেই যেন তোমাদের অবস্থান টের পেতে না দেয়!’",
    modern_translation_en: "And similarly We restored their active consciousness (وَكَذَٰلِكَ بَعَثْنَـٰهُمْ), so that they might question one another regarding their temporal state (لِيَتَسَآءَلُوا۟ بَيْنَهُمْ); a speaker among them inquired: 'How long have you remained suspended (كَمْ لَبِثْتُمْ)?' They replied: 'We may have remained a single solar day, or a mere fraction of a day (لَبِثْنَا يَوْمًا أَوْ بَعْضَ يَوْمٍۢ)!' Concluding, they said: 'Your Supreme Architect knows best your actual duration; so dispatch one of you with this silver coinage of yours to the city (فَٱبْعَثُوٓا۟ أَحَدَكُم بِوَرِقِكُمْ هَـٰذِهِۦٓ إِلَى ٱلْمَدِينَةِ), let him inspect which sustenance is purest, uncorrupted, and biochemically wholesome (فَلْيَنظُرْ أَيُّهَآ أَزْكَىٰ طَعَامًۭا), bringing provision thereof; and let him exercise utmost tactical caution (وَلْيَتَلَطَّفْ), revealing your coordinates to no one!'",
    core_meaning_bn: "ঘুম থেকে উঠে সময়ের আপেক্ষিকতা নিয়ে দ্বিধা এবং নিরাপদ, হালাল ও বিশুদ্ধ পুষ্টিকর খাদ্য সংগ্রহের নির্দেশ।",
    core_meaning_en: "Temporal relativity in consciousness, silver monetary exchange, and prioritization of biochemically pure sustenance with tactical stealth.",
    meta_bn: "Temporal Subjectivity and Biochemical Purity of Nutrition",
    meta_en: "Temporal Subjectivity and Biochemical Purity of Nutrition",
    lexicon_modern_notes: "আযকা ত্বা‘আমা (أَزْكَىٰ طَعَامًۭا - সর্বাধিক বিশুদ্ধ, পুষ্টিকর ও হালাল খাবার)। ওয়ালিয়াতালত্বাফ (وَلْيَتَلَطَّفْ - পরম বিচক্ষণতা ও সতর্কতার সাথে কাজ করবে)।"
  },
  20: {
    modern_translation_bn: "‘কেননা তারা যদি তোমাদের সঠিক অবস্থানের সন্ধান পেয়ে যায়, তবে তারা তোমাদের পাথর নিক্ষেপে হত্যা করবে (إِنَّهُمْ إِن يَظْهَرُوا۟ عَلَيْكُمْ يَرْجُمُوكُمْ), অথবা বলপ্রয়োগে তাদের ধর্মান্ধ মতবাদে ফিরিয়ে নেবে (أَوْ يُعِيدُوكُمْ فِى مِلَّتِهِمْ), আর তখন তোমরা কখনোই আর সাফল্য বা মুক্তি অর্জন করতে পারবে না (وَلَن تُفْلِحُوٓا۟ إِذًا أَبَدًۭا)!’",
    modern_translation_en: "'For if they discover your coordinates and apprehend you, they will stone you to death (إِنَّهُمْ إِن يَظْهَرُوا۟ عَلَيْكُمْ يَرْجُمُوكُمْ), or coerce you back into their corrupted ideological paradigm (أَوْ يُعِيدُوكُمْ فِى مِلَّتِهِمْ), and then you would never attain flourishing or systemic success (وَلَن تُفْلِحُوٓا۟ إِذًا أَبَدًۭا)!'",
    core_meaning_bn: "অত্যাচারী সমাজ কর্তৃক সত্যপন্থীদের ওপর বলপ্রয়োগ ও হত্যাচেষ্টার বাস্তব আশঙ্কা।",
    core_meaning_en: "The constant threat of physical liquidation or ideological assimilation executed by authoritarian regimes against dissidents.",
    meta_bn: "Authoritarian Assimilation and Ideological Persecution",
    meta_en: "Authoritarian Assimilation and Ideological Persecution",
    lexicon_modern_notes: "ইয়ান জুহিরূ ‘আলাইকুম (إِن يَظْهَرُوا۟ عَلَيْكُمْ - যদি তোমাদের ওপর বিজয়ী বা সন্ধান পায়)। মিল্লাতিহিম (مِلَّتِهِمْ - তাদের মতবাদ/প্রথা)।"
  },
  22: {
    modern_translation_bn: "তারা অনুমান করে বলবে: ‘তারা ছিল তিনজন, চতুর্থটি তাদের কুকুর’; আবার কেউ বলবে: ‘তারা ছিল পাঁচজন, ষষ্ঠটি তাদের কুকুর’—অজানা বিষয় নিয়ে কেবল অন্ধ অনুমানের তীর নিক্ষেপ (رَجْمًۢا بِٱلْغَيْبِ); আবার কেউ বলবে: ‘তারা ছিল সাতজন, অষ্টমটি তাদের কুকুর’; তুমি বলো: ‘আমার সুপ্রীম সিস্টেম আর্কিটেক্টই তাদের সঠিক সংখ্যা সবচেয়ে ভালো জানেন (قُل رَّبِّىٓ أَعْلَمُ بِعِدَّتِهِم); স্বল্প কয়েকজন ছাড়া কেউই এই বাস্তব তথ্য জানে না (مَّا يَعْلَمُهُمْ إِلَّا قَلِيلٌۭ); অতএব সুস্পষ্ট প্রমাণ ছাড়া তাদের বিষয়ে কোনো অর্থহীন বিতর্কে জড়িয়ো না (فَلَا تُمَارِ فِيهِمْ إِلَّا مِرَآءًۭ ظَـٰهِرًۭা), এবং তাদের কাউকেই তাদের বিষয়ে তথ্য অনুসন্ধানের জন্য জিজ্ঞাসা কোরো না!’",
    modern_translation_en: "Speculators will say: 'They were three, their dog being the fourth'; others say: 'Five, their dog being the sixth'—aimlessly projecting conjectures into the unobserved (رَجْمًۢا بِٱلْغَيْبِ); while others say: 'Seven, their dog being the eighth'; proclaim: 'My Supreme System Architect possesses absolute omniscience of their exact count (قُل رَّبِّىٓ أَعْلَمُ بِعِدَّتِهِم); none knows their number except a few (مَّا يَعْلَمُهُمْ إِلَّا قَلِيلٌۭ); so engage not in trivial disputes concerning them except with patent evidence (فَلَا تُمَارِ فِيهِمْ إِلَّا مِرَآءًۭ ظَـٰهِرًۭা), nor solicit informational queries from any of them!'",
    core_meaning_bn: "অজ্ঞাত বিষয়ে আন্দাজে মতামত দেওয়া পরিহার এবং অনর্থক তর্ক ছেড়ে নিশ্চিত জ্ঞানের ওপর নির্ভরতা।",
    core_meaning_en: "Methodological prohibition against ungrounded statistical speculation (conjecture into the unseen) without empirical data.",
    meta_bn: "Prohibition of Ungrounded Empirical Speculation",
    meta_en: "Prohibition of Ungrounded Empirical Speculation",
    lexicon_modern_notes: "রাজমাম বিল-গাইবি (رَجْمًۢا بِٱلْغَيْبِ - অদৃশ্যের বিষয়ে অন্ধ অনুমান বা ঢিল ছোঁড়া)। মিরয়ান যাহিরা (مِرَآءًۭ ظَـٰهِرًۭা - কেবল অকাট্য প্রমাণের ভিত্তিতে স্পষ্ট আলোচনা)।"
  },
  23: {
    modern_translation_bn: "আর তুমি যেকোনো ভবিষ্যৎ কর্মপরিকল্পনা সম্পর্কে কখনোই জোর দিয়ে বোলো না: ‘নিশ্চয়ই আমি আগামীকাল এটি অবশ্যই সম্পন্ন করব (وَلَا تَقُولَنَّ لِشَا۟ىْءٍ إِنِّى فَاعِلٌۭ ذَٰلِكَ غَدًا)’—",
    modern_translation_en: "And never state regarding any future endeavor: 'I shall certainly execute this tomorrow (وَلَا تَقُولَنَّ لِشَا۟ىْءٍ إِنِّى فَاعِلٌۭ ذَٰلِكَ غَدًا)'—",
    core_meaning_bn: "ভবিষ্যতের কর্মপরিকল্পনায় নিজের ক্ষমতাকে স্বয়ংসম্পূর্ণ মনে না করার মানসিক সতর্কতা।",
    core_meaning_en: "Epistemological humility regarding future deterministic outcomes governed by complex stochastic variables.",
    meta_bn: "Epistemological Humility Concerning Future Vectors",
    meta_en: "Epistemological Humility Concerning Future Vectors",
    lexicon_modern_notes: "ফা‘ইলুন যালিকা গাদা (فَاعِلٌۭ ذَٰلِكَ غَدًا - আগামীকাল আমি ওটা সম্পাদন করব)।"
  },
  25: {
    modern_translation_bn: "আর তারা তাদের সুরক্ষিত ভূগর্ভস্থ গুহায় অবস্থান করেছিল তিনশত বছর (ثَلَـٰثَ مِا۟ئَةٍۢ سِنِينَ), এবং সময়ের সৌর ও চান্দ্র গাণিতিক সমীকরণে আরও নয় বছর অতিরিক্ত হয়েছিল (وَٱزْدَادُوا۟ تِسْعًۭا)!",
    modern_translation_en: "And they remained suspended inside their geological cave for three hundred solar years (ثَلَـٰثَ مِا۟ئَةٍۢ سِنِينَ), and increased by nine additional years according to the lunar astronomical cycle (وَٱزْدَادُوا۟ تِسْعًۭا)!",
    core_meaning_bn: "৩০০ সৌর বছর এবং ৩০৯ চান্দ্র বছরের মধ্যকার নিখুঁত জ্যোতির্বৈজ্ঞানিক গাণিতিক সামঞ্জস্য।",
    core_meaning_en: "Astronomical mathematical precision: 300 solar years corresponds precisely to 309 lunar years in orbital mechanics.",
    meta_bn: "Astronomical Synchronization of Solar and Lunar Epochs",
    meta_en: "Astronomical Synchronization of Solar and Lunar Epochs",
    lexicon_modern_notes: "ছালাছা মি’আতিন সিনীন (ثَلَـٰثَ مِا۟ئَةٍۢ سِنِينَ - ৩০০ সৌর বছর)। ওয়াযদাদূ তিস‘আ (وَٱزْدَادُوا۟ تِسْعًۭا - চান্দ্র গণনায় আরও ৯ বছর বৃদ্ধি পায়)।"
  },
  27: {
    modern_translation_bn: "আর তোমার কাছে তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের যে মাস্টার কিতাব ও ওহি ডাউনলিংক করা হয়েছে তা অবিকৃতভাবে প্রচার করো (وَٱتْلُ مَآ أُوحِىَ إِلَيْكَ مِن كِتَابِ رَبِّكَ); তাঁর মহাজাগতিক বাণী ও বিধিমালার কোনো পরিবর্তন বা বিকৃতিসাধনকারী কেউ নেই (لَا مُبَدِّلَ لِكَلِمَـٰتِهِۦ), এবং তাঁকে ছাড়া তুমি কখনোই অন্য কোনো প্রকৃত আশ্রয়স্থল পাবে না (وَلَن تَجِدَ مِن دُونِهِۦ مُلْتَحَدًۭا)!",
    modern_translation_en: "And recite what has been downlinked unto you from the Master Book of your Supreme System Architect (وَٱتْلُ مَآ أُوحِىَ إِلَيْكَ مِن كِتَابِ رَبِّكَ); none can ever alter or mutate His cosmic words and universal laws (لَا مُبَدِّلَ لِكَلِمَـٰتِهِۦ), and never shall you find any operational refuge beside Him (وَلَن تَجِدَ مِن دُونِهِۦ مُلْتَحَدًۭا)!",
    core_meaning_bn: "কুরআনের চিরন্তন অপরিবর্তনীয়তা এবং আল্লাহর আশ্রয় ছাড়া কোনো প্রকৃত নিরাপত্তা না থাকা।",
    core_meaning_en: "The absolute immutability of divine physical and linguistic decrees, leaving zero external refuge.",
    meta_bn: "Absolute Immutability of Divine Linguistic Decrees",
    meta_en: "Absolute Immutability of Divine Linguistic Decrees",
    lexicon_modern_notes: "লা মুবাদ্দিলা লিকালিমাতিহি (لَا مُبَدِّلَ لِكَلِمَـٰتِهِۦ - তাঁর শব্দের কোনো পরিবর্তনকারী নেই)। মুলতাহাদা (مُلْتَحَدًۭا - নিরাপদ আশ্রয়স্থল)।"
  },
  28: {
    modern_translation_bn: "আর তুমি তোমার নিজেকে সংকল্পবদ্ধ রাখো সেই একনিষ্ঠ সাধকদের সাথে—যারা সকাল ও সন্ধ্যায় তাদের সুপ্রীম সিস্টেম আর্কিটেক্টকে ডাকে এবং কেবল তাঁর পরম সন্তুষ্টি ও উপস্থিতি কামনা করে (يُرِيدُونَ وَجْهَهُۥ); আর পার্থিব জীবনের কৃত্রিম শোভা ও চাকচিক্যের লোভে তাদের থেকে তোমার দৃষ্টি ফিরিয়ে নিও না (وَلَا تَعْدُ عَيْنَاكَ عَنْهُمْ); আর এমন ব্যক্তির আনুগত্য কোরো না—যার মনন ও প্রসেসরকে আমরা আমাদের কেন্দ্রীয় স্মরণ ও কোড থেকে বিভ্রান্তিতে ডুবে থাকতে দিয়েছি, যে কেবল নিজের জৈবিক লালসার দাসত্ব করে এবং যার কার্যকলাপ সীমাহীন বিশৃঙ্খলায় পর্যবসিত (وَكَانَ أَمْرُهُۥ فُرُطًۭا)!",
    modern_translation_en: "And bind your consciousness patiently alongside those who invoke their Supreme System Architect morning and evening seeking His pure countenance (يُرِيدُونَ وَجْهَهُۥ); let not your optical gaze wander away from them yearning for the transient ornaments of terrestrial life (وَلَا تَعْدُ عَيْنَاكَ عَنْهُمْ); and obey not him whose cognitive processor We found heedless of Our Central Remembrance, who follows his chaotic biological impulses, whose enterprise has devolved into entropic excess (وَكَانَ أَمْرُهُۥ فُرُطًۭا)!",
    core_meaning_bn: "আল্লাহভীরু সৎ মানুষের সান্নিধ্য বজায় রাখা এবং পার্থিব মোহে অন্ধ প্রবৃত্তিপূজকদের সংশ্রব ত্যাগের নির্দেশ।",
    core_meaning_en: "Socio-spiritual cohesion: maintaining close alignment with sincere, conscious nodes while rejecting entropic leaders dominated by unchecked primal desires.",
    meta_bn: "Socio-Spiritual Cohesion vs Entropic Leadership",
    meta_en: "Socio-Spiritual Cohesion vs Entropic Leadership",
    lexicon_modern_notes: "ইউরীদূনা ওয়াজহাহু (يُرِيدُونَ وَجْهَهُۥ - তাঁর সন্তুষ্টি ও লক্ষ্যপানে একাগ্র)। ফুরুত্বা (فُرُطًۭا - চরম ভারসাম্যহীনতা ও সীমালঙ্ঘন)।"
  },
  29: {
    modern_translation_bn: "এবং সুস্পষ্টভাবে ঘোষণা করো: ‘এই সত্য এসেছে তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে (وَقُلِ ٱلْحَقُّ مِن رَّبِّكُمْ); অতএব যার ইচ্ছা সে সত্যে একাত্ম হয়ে বিশ্বাস করুক, আর যার ইচ্ছা সে সত্য প্রত্যাখ্যান করে কুফরি করুক (فَمَن شَآءَ فَلْيُؤْمِن وَمَن شَآءَ فَلْيَكْفُرْ)!’ নিশ্চয়ই আমরা সীমালঙ্ঘনকারী অত্যাচারীদের জন্য এমন এক প্রলয়ংকারী অগ্নিস্তর প্রস্তুত রেখেছি—যার লেলিহান শিখা ও প্রাচীর তাদের চতুর্দিক থেকে অবরুদ্ধ করে ফেলবে (أَحَاطَ بِهِمْ سُرَادِقُهَا); আর যদি তারা তৃষ্ণায় কাতর হয়ে পানীয় প্রার্থনা করে, তবে তাদের দেওয়া হবে গলিত ধাতুর সমতুল্য ফুটন্ত তরল (يُغَاثُوا۟ بِمَآءٍۢ كَٱلْمُهْلِ)—যা তাদের মুখমণ্ডল ও কোষকলাকে দগ্ধ করে দেবে; কতই না নিকৃষ্ট সেই পানীয় এবং কতই না ভয়াবহ সেই বিশ্রামস্থল!",
    modern_translation_en: "And proclaim: 'The absolute Truth has arrived from your Supreme System Architect (وَقُلِ ٱلْحَقُّ مِن رَّبِّكُمْ); so whoever wills, let him synchronize faith, and whoever wills, let him execute signal denial (فَمَن شَآءَ فَلْيُؤْمِن وَمَن شَآءَ فَلْيَكْفُرْ)!' Verily, We have prepared for oppressive violators a high-energy inferno whose thermodynamic shockwave wall completely encloses them (أَحَاطَ بِهِمْ سُرَادِقُهَا); and if they plead for liquid relief, they are scalded with fluid like molten brass (يُغَاثُوا۟ بِمَآءٍۢ كَٱلْمُهْلِ) that sears their facial epidermal structures; how catastrophic is that liquid intake, and how wretched a resting coordinate!",
    core_meaning_bn: "স্বাধীন ইচ্ছাশক্তি ও বিশ্বাসের স্বাধীনতা: সত্য গ্রহণের সুযোগ সকলের জন্য উন্মুক্ত, কিন্তু অবাধ্যতার পরিণতি জ্বলন্ত অগ্নিবলয়।",
    core_meaning_en: "Universal sovereign free will to align or deviate, contrasted with inescapable thermodynamic confinement in molten thermal retribution for persistent transgressors.",
    meta_bn: "Sovereign Free Will and Thermodynamic Retributive Confinement",
    meta_en: "Sovereign Free Will and Thermodynamic Retributive Confinement",
    lexicon_modern_notes: "ফা-মান শা’আ (فَمَن شَآءَ - যার ইচ্ছা সে গ্রহণ করুক)। সুরাদিক্বুহা (سُرَادِقُهَا - অগ্নি প্রাচীর/লেলিহান ঘেরাও)। কাল-মুহল (كَٱلْمُهْلِ - গলিত তাম্র বা ফুটন্ত ধাতুর ন্যায় তরল)।"
  },
  30: {
    modern_translation_bn: "নিশ্চয়ই যারা পরম সত্যে বিশ্বাস স্থাপন করেছে এবং সুষম ও ভারসাম্যপূর্ণ কর্ম সম্পাদন করেছে (إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ)—আমরা কখনোই সেই ব্যক্তির প্রতিদান বিনষ্ট করি না, যে উত্তম ও শ্রেষ্ঠতমভাবে আমল সম্পাদন করেছে (إِنَّا لَا نُضِيعُ أَجْرَ مَنْ أَحْسَنَ عَمَلًا)!",
    modern_translation_en: "Verily, those who have synchronized faith and implemented constructive harmonic deeds (إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ)—We shall never cause the reward of anyone who perfected their operational craftsmanship to be dissipated or lost (إِنَّا لَا نُضِيعُ أَجْرَ مَنْ أَحْسَنَ عَمَلًا)!",
    core_meaning_bn: "সৎকর্মশীল ও উত্তম চরিত্রবানদের প্রতিদান কখনো নষ্ট হয় না।",
    core_meaning_en: "The absolute conservation law of moral and constructive output: zero dissipation of merit for optimal performance.",
    meta_bn: "Conservation Law of Constructive Output",
    meta_en: "Conservation Law of Constructive Output",
    lexicon_modern_notes: "লা নুদ্বী‘উ (لَا نُضِيعُ - আমরা বিনষ্ট বা নষ্ট করি না)। আহসানা ‘আমালা (أَحْسَنَ عَمَلًا - উত্তম কর্ম করেছে)।"
  },
  32: {
    modern_translation_bn: "আর তুমি তাদের কাছে দুটি মানুষের বাস্তব দৃষ্টান্ত উপস্থাপন করো—যাদের একজনকে আমরা দিয়েছিলাম দুটি সমৃদ্ধ আঙুরের বাগান (جَنَّتَيْنِ مِنْ أَعْنَـٰبٍۢ), এবং সেগুলোকে আমরা ফলবতী খেজুর বাগান দিয়ে সুশোভিতভাবে ঘিরে দিয়েছিলাম (وَحَفَفْنَـٰهُمَا بِنَخْلٍۢ), আর তাদের উভয়ের মধ্যবর্তী অঞ্চলে স্থাপন করেছিলাম শস্যভরা ফসলের ক্ষেত (وَجَعَلْنَا بَيْنَهُمَا زَرْعًۭا)!",
    modern_translation_en: "And construct for them the ecological parable of two individuals: for one of them We designed two lush vineyards (جَنَّتَيْنِ مِنْ أَعْنَـٰبٍۢ), ringed them with productive date-palm groves (وَحَفَفْنَـٰهُمَا بِنَخْلٍۢ), and situated between them fertile agricultural cereal crops (وَجَعَلْنَا بَيْنَهُمَا زَرْعًۭا)!",
    core_meaning_bn: "দুই বাগানের মালিকের উপমা: আধুনিক কৃষি ব্যবস্থা ও পর্যাপ্ত খাদ্য উৎপাদনের সুষম প্রাকৃতিক ব্যবস্থা।",
    core_meaning_en: "The agro-ecological parable: optimized multi-tiered agricultural engineering featuring grapevines, date-palms, and interspersed cereal cultivation.",
    meta_bn: "Agro-Ecological Parable of Multi-Tiered Agriculture",
    meta_en: "Agro-Ecological Parable of Multi-Tiered Agriculture",
    lexicon_modern_notes: "জান্নাতাইনি (جَنَّتَيْنِ - দুটি বাগান/ইকোসিস্টেম)। হাফাফনাহুমা (وَحَفَفْنَـٰهُمَا - সে দুটিকে ঘিরে দিয়েছিলাম)। যার‘আ (زَرْعًۭا - কৃষিজ শস্যক্ষেত্র)।"
  },
  33: {
    modern_translation_bn: "উভয় বাগানই তার শতভাগ খাদ্য ও ফল উৎপাদন সম্পন্ন করত এবং তাতে কোনো প্রকার ঘাটতি বা ত্রুটি থাকত না (كِلْتَا ٱلْجَنَّتَيْنِ ءَاتَتْ أُكُلَهَا وَلَمْ تَظْلِم مِّنْهُ شَيْـًۭٔا); আর আমরা সেই দুই বাগানের মধ্য দিয়ে প্রবাহিত করে দিয়েছিলাম স্বতঃস্ফূর্ত পানির ঝর্ণাধারা ও হাইড্রোলিক চ্যানেল (وَفَجَّرْنَا خِلَـٰلَهُمَا نَهَرًۭا)!",
    modern_translation_en: "Each of the two gardens yielded its maximum harvest output without suffering any biological deficit or blight (كِلْتَا ٱلْجَنَّتَيْنِ ءَاتَتْ أُكُلَهَا وَلَمْ تَظْلِم مِّنْهُ شَيْـًۭٔا); and We caused a continuous hydraulic stream to burst forth between them (وَفَجَّرْنَا خِلَـٰلَهُمَا نَهَرًۭا)!",
    core_meaning_bn: "বাগানের সর্বোচ্চ ফলন এবং প্রাকৃতিকভাবে প্রবাহিত সুষম সেচ ব্যবস্থার প্রাচুর্য।",
    core_meaning_en: "Peak biological crop yield and gravity-fed hydraulic irrigation sustaining optimal agrarian equilibrium.",
    meta_bn: "Peak Biological Yield and Hydraulic Irrigation",
    meta_en: "Peak Biological Yield and Hydraulic Irrigation",
    lexicon_modern_notes: "ওয়াল্লাম তাজলিম (وَلَمْ تَظْلِم - কোনো ঘাটতি করেনি)। ফাজ্জ্বারনা খি hisলালাহুমা নাহারা (وَفَجَّرْنَا خِلَـٰلَهُمَا نَهَرًۭا - তাদের মাঝখানে নদী/ঝর্ণা প্রবাহিত করলাম)।"
  },
  34: {
    modern_translation_bn: "আর তার ছিল বিপুল উদ্বৃত্ত সম্পদ ও উৎপাদনের প্রাচুর্য (وَكَانَ لَهُۥ ثَمَرٌۭ); তখন সে অহংকারবশত তার সঙ্গীর সাথে বিতর্ক করতে গিয়ে ঔদ্ধত্যে বলল: ‘আমি সম্পদে ও প্রযুক্তিতে তোমার চেয়ে বহুগুণ শ্রেষ্ঠ (أَنَا۠ أَكْثَرُ مِنكَ مَالًۭا), এবং জনবল ও দলীয় শক্তিতেও অনেক বেশি প্রতাপশালী (وَأَعَزُّ نَفَرًۭا)!’",
    modern_translation_en: "And he possessed vast agricultural surplus and economic wealth (وَكَانَ لَهُۥ ثَمَرٌۭ); so he boasted to his companion during an exchange: 'I am far greater than you in financial capital (أَنَا۠ أَكْثَرُ مِنكَ مَالًۭا) and vastly superior in manpower and sociopolitical clout (وَأَعَزُّ نَفَرًۭا)!'",
    core_meaning_bn: "উদ্বৃত্ত ধনসম্পদ ও ক্ষমতার মোহে মানুষের অহংকার এবং দুর্বলদের তাচ্ছিল্য করার মানসিক রোগ।",
    core_meaning_en: "Capitalist arrogance: equating surplus wealth and factional manpower with intrinsic ontological superiority.",
    meta_bn: "Capitalist Arrogance and Social Hegemony",
    meta_en: "Capitalist Arrogance and Social Hegemony",
    lexicon_modern_notes: "ছামারুন (ثَمَرٌۭ - ফলফসল ও উদ্বৃত্ত মূলধন)। আ‘আযযু নাফারা (وَأَعَزُّ نَفَرًۭا - লোকবল ও জনশক্তিতে অধিক শক্তিশালী)।"
  },
  35: {
    modern_translation_bn: "এবং সে নিজের সত্তার ওপর অবিচার করে চরম অহংকারে নিজের বাগানে প্রবেশ করল (وَدَخَلَ جَنَّتَهُۥ وَهُوَ ظَالِمٌۭ لِّنَفْسِهِۦ); সে উদ্ধত হয়ে বলল: ‘আমি মনেই করি না যে এই বিশাল সাম্রাজ্য কখনো কোনোদিন ধ্বংস বা বিনষ্ট হয়ে যাবে (مَآ أَظُنُّ أَن تَبِيدَ هَـٰذِهِۦٓ أَبَدًۭا)!’",
    modern_translation_en: "And he entered his garden while committing systematic injustice against his own soul (وَدَخَلَ جَنَّتَهُۥ وَهُوَ ظَالِمٌۭ لِّنَفْسِهِۦ); he declared: 'I cannot conceive that this enterprise will ever perish or face biological collapse (مَآ أَظُنُّ أَن تَبِيدَ هَـٰذِهِۦٓ أَبَدًۭا)!'",
    core_meaning_bn: "সম্পদের অহংকারে লিপ্ত হয়ে চিরস্থায়িত্বের ভ্রান্ত বিশ্বাস ও নিজের আত্মার ওপর জুলুম।",
    core_meaning_en: "Entropic blindness: assuming temporary material prosperity possesses thermodynamic permanence.",
    meta_bn: "Entropic Blindness and the Illusion of Permanence",
    meta_en: "Entropic Blindness and the Illusion of Permanence",
    lexicon_modern_notes: "জালিমুল লিনাফসিহি (ظَالِمٌۭ لِّنَفْسِهِۦ - নিজের আত্মার ওপর অবিচারকারী)। আন তাবীদা (أَن تَبِيدَ - ধ্বংস বা নিঃশেষ হবে)।"
  },
  36: {
    modern_translation_bn: "‘আর আমি মনে করি না যে কিয়ামত ও মহাজাগতিক রূপান্তরের ক্ষণ কখনো কার্যকর হবে (وَمَآ أَظُنُّ ٱلسَّاعَةَ قَآئِمَةًۭ); আর যদি আমাকে সত্যিই আমার সুপ্রীম সিস্টেম আর্কিটেক্টের কাছে ফিরিয়ে নেওয়াও হয়, তবে নিশ্চিতভাবে সেখানেও আমি এর চেয়েও অনেক উৎকৃষ্ট পরিণতি লাভ করব (لَأَجِدَنَّ خَيْرًۭا مِّنْهَا مُنقَلَبًۭا)!’",
    modern_translation_en: "'Nor do I believe that the Universal Hour of Reckoning will ever be inaugurated (وَمَآ أَظُنُّ ٱلسَّاعَةَ قَآئِمَةًۭ); and even if I were returned to my Supreme System Architect, I shall certainly discover an even more magnificent return than this (لَأَجِدَنَّ خَيْرًۭا مِّنْهَا مُنقَلَبًۭا)!'",
    core_meaning_bn: "পরকাল অস্বীকার এবং আল্লাহর অনুগ্রহকে নিজের স্বভাবজাত অধিকার মনে করার আত্মপ্রবঞ্চনা।",
    core_meaning_en: "Eschatological denial paired with supreme narcissistic presumption of guaranteed privileged afterlife.",
    meta_bn: "Eschatological Denial and Narcissistic Presumption",
    meta_en: "Eschatological Denial and Narcissistic Presumption",
    lexicon_modern_notes: "আস-সা‘আতা ক্বা’ইমাহ (ٱلسَّاعَةَ قَآئِمَةًۭ - কিয়ামত সঙ্ঘটিত হবে)। মুনক্বালাবা (مُنقَلَبًۭا - প্রত্যাবর্তনের স্থান)।"
  },
  37: {
    modern_translation_bn: "তার সচেতন সঙ্গী তাকে সতর্ক করে কথোপকথনের মাঝে যুক্তি দিয়ে বলল: ‘তুমি কি সেই মহান সত্তার কুফরি করছ ও তাঁর সার্বভৌম সিগন্যাল ডিনাই করছ—যিনি তোমাকে প্রথম সৃষ্টি করেছেন মাটির খনিজ উপাদান থেকে (خَلَقَكَ مِن تُرَابٍۢ), অতঃপর শুক্রকীট ও একক বীর্যকোষ থেকে (ثُمَّ مِن نُّطْفَةٍۢ), তারপর তোমাকে এক পূর্ণাঙ্গ ভারসাম্যপূর্ণ মানুষ হিসেবে সুগঠিত করেছেন (ثُمَّ سَوَّىٰكَ رَجُلًۭا)?’",
    modern_translation_en: "His aligned companion admonished him during their dialogue: 'Have you disbelieved and blocked the signals of Him Who originated your primary matter from mineral terrestrial earth (خَلَقَكَ مِن تُرَابٍۢ), then from a fertilizing zygotic drop (ثُمَّ مِن نُّطْفَةٍۢ), then calibrated and structured you into an intact, fully functioning human male (ثُمَّ سَوَّىٰكَ رَجُلًۭا)?'",
    core_meaning_bn: "মাটি ও বীর্যবিন্দু থেকে পূর্ণাঙ্গ মানব সৃষ্টির বৈজ্ঞানিক পর্যায় মনে করিয়ে দিয়ে অহংকারীকে আত্মসমালোচনার আহ্বান।",
    core_meaning_en: "Ontological grounding in embryological abiogenesis: mineral origin, zygotic fertilization, and complex physiological calibration.",
    meta_bn: "Embryological Abiogenesis and Physiological Calibration",
    meta_en: "Embryological Abiogenesis and Physiological Calibration",
    lexicon_modern_notes: "মিন তুরাব (مِن تُرَابٍۢ - মাটি ও খনিজ যৌগ থেকে)। নুৎফাহ (نُّطْفَةٍۢ - শুক্রবিন্দু/নিষিক্ত কোষ)। সাওওয়াকা রাজুলা (سَوَّىٰكَ رَجُلًۭا - তোমাকে পূর্ণাঙ্গ মানুষে রূপ দিলেন)।"
  },
  40: {
    modern_translation_bn: "‘সুতরাং আশা করা যায় আমার সুপ্রীম সিস্টেম আর্কিটেক্ট আমাকে তোমার এই বাগানের চেয়েও উৎকৃষ্টতর নিয়ামত দান করবেন (أَن يُؤْتِيَنِ خَيْرًۭا مِّن جَنَّتِكَ), আর তোমার এই বাগানের ওপর মহাকাশ থেকে এক প্রলয়ংকারী হিসাবনিকাশ ও সাইক্লোনিক বিপর্যয় বর্ষণ করবেন (وَيُرْسِلَ عَلَيْهَا حُسْبَانًۭا مِّنَ ٱلسَّمَآءِ)—যার ফলে তা এক পিচ্ছিল ও উদ্ভিদহীন সমতল বালুকাময় মরুভূমিতে রূপান্তরিত হয়ে যাবে (فَتُصْبِحَ صَعِيدًۭا زَلَقًا)!’",
    modern_translation_en: "'It may well be that my Supreme System Architect will bestow upon me better than your garden (أَن يُؤْتِيَنِ خَيْرًۭا مِّن جَنَّتِكَ), and dispatch against your estate an atmospheric cataclysm and calculated thunderbolt from the sky (وَيُرْسِلَ عَلَيْهَا حُسْبَانًۭا مِّنَ ٱلسَّمَآءِ)—rendering it a slippery, barren, and denuded wasteland (فَتُصْبِحَ صَعِيدًۭا زَلَقًا)!'",
    core_meaning_bn: "অহংকারের শাস্তি হিসেবে আকাশ থেকে আকস্মিক প্রাকৃতিক দুর্যোগে ফসলের জমি সম্পূর্ণ ধ্বংস হওয়ার হুঁশিয়ারি।",
    core_meaning_en: "Atmospheric cataclysmic discharge: a precision destructive payload from the sky denuding luxuriant vegetation into slippery barren clay.",
    meta_bn: "Atmospheric Cataclysm and Ecological Denudation",
    meta_en: "Atmospheric Cataclysm and Ecological Denudation",
    lexicon_modern_notes: "হুসবানাম মিনাস সামা (حُسْبَانًۭا مِّنَ ٱلسَّمَآءِ - আসমান থেকে আসা অগ্নিকুণ্ড/বজ্রপাত/হিসাব করা দুর্যোগ)। সা‘ঈদান যালাক্বা (صَعِيدًۭا زَلَقًا - পিচ্ছিল মসৃণ উদ্ভিদহীন মাটি)।"
  },
  41: {
    modern_translation_bn: "‘অথবা তার ভূগর্ভস্থ পানির স্তর এত গভীরে নেমে যাবে (أَوْ يُصْبِحَ مَآؤُهَا غَوْرًۭا)—যে তুমি হাজার চেষ্টা করেও কখনোই তা উত্তোলন করতে সক্ষম হবে না (فَلَن تَسْتَطِيعَ لَهُۥ طَلَبًۭا)!’",
    modern_translation_en: "'Or its subterranean water table will sink so deeply into the geological strata (أَوْ يُصْبِحَ مَآؤُهَا غَوْرًۭا)—that you shall never possess the engineering capacity to retrieve it (فَلَن تَسْتَطِيعَ لَهُۥ طَلَبًۭا)!'",
    core_meaning_bn: "ভূগর্ভস্থ পানির স্তর আকস্মিক নিচে নেমে যাওয়ার হাইড্রোলজিক্যাল বাস্তবতা এবং পানির অভাবে বাগানের বিনাশ।",
    core_meaning_en: "Hydrogeological depletion: irreversible subsidence of the aquifer water table beyond technical retrieval.",
    meta_bn: "Hydrogeological Depletion of Subterranean Aquifers",
    meta_en: "Hydrogeological Depletion of Subterranean Aquifers",
    lexicon_modern_notes: "গাওরা (غَوْرًۭا - ভূগর্ভের অতল গভীরে নেমে যাওয়া)। তালবা (طَلَبًۭا - অনুসন্ধান বা উত্তোলন করা)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 18 (Part 1).`);

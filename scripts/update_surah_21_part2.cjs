const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/21.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  40: {
    modern_translation_bn: "বরং এই চূড়ান্ত আঘাত তাদের ওপর আকস্মিক বিস্ফোরণের মতো আবির্ভূত হবে এবং তাদের চেতনাকে স্তব্ধ ও হতভম্ব করে দেবে (بَلْ تَأْتِيهِم بَغْتَةًۭ فَتَبْهَتُهُمْ); ফলে তারা না পারবে তা প্রতিহত করতে, আর না তাদের কোনো প্রকার অবকাশ দেয়া হবে (فَلَا يَسْتَطِيعُونَ رَدَّهَا وَلَا هُمْ يُنظَرُونَ)!",
    modern_translation_en: "Nay, it will descend upon them with instantaneous suddenness, inducing utter cognitive shock and stupor (بَلْ تَأْتِيهِم بَغْتَةًۭ فَتَبْهَتُهُمْ); so they will neither possess power to avert it, nor will they be granted any temporal moratorium (فَلَا يَسْتَطِيعُونَ رَدَّهَا وَلَا هُمْ يُنظَرُونَ)!",
    core_meaning_bn: "মহাজাগতিক বিপর্যয়ের আকস্মিকতা এবং পাপাচারীদের তাৎক্ষণিক হতভম্বতা ও আত্মরক্ষার চূড়ান্ত অক্ষমতা।",
    core_meaning_en: "Instantaneous cataclysmic arrival: judgment strikes with sudden velocity, inducing cognitive paralysis with zero deferment.",
    meta_bn: "Instantaneous Cataclysmic Arrival and Cognitive Paralysis",
    meta_en: "Instantaneous Cataclysmic Arrival and Cognitive Paralysis",
    lexicon_modern_notes: "বাগদাতান ফাতাবহাতুহুম (بَغْتَةًۭ فَتَبْهَتُهُمْ - হঠাৎ আকস্মিকভাবে আসবে ও তাদের হতবাক/স্তম্ভিত করবে)। লা ইউনজারূন (وَلَا هُمْ يُنظَرُونَ - অবকাশ বা বিলম্ব পাবে না)।"
  },
  41: {
    modern_translation_bn: "আর তোমার পূর্বে প্রেরিত রাসুলদের প্রতিও এভাবে ব্যঙ্গ-বিদ্রূপ ও উপহাস করা হয়েছিল (وَلَقَدِ ٱسْتُهْزِئَ بِرُسُلٍۢ مِّن قَبْلِكَ); অতঃপর যারা উপহাস করেছিল, তারা যা নিয়ে ঠাট্টা করত সেই ধ্বংসের বাস্তবতাই তাদেরকে চারদিক থেকে পরিবেষ্টন করল (فَحَاقَ بِٱلَّذِينَ سَخِرُوا۟ مِنْهُم مَّا كَانُوا۟ بِهِۦ يَسْتَهْزِءُونَ)!",
    modern_translation_en: "And indeed, earlier messengers before you were subjected to systemic derision (وَلَقَدِ ٱسْتُهْزِئَ بِرُسُلٍۢ مِّن قَبْلِكَ); but those who mocked were inexorably enveloped and consumed by the very reality they used to ridicule (فَحَاقَ بِٱلَّذِينَ سَخِرُوا۟ مِنْهُم مَّا كَانُوا۟ بِهِۦ يَسْتَهْزِءُونَ)!",
    core_meaning_bn: "ঐতিহাসিক সত্যের পরিহাসকারীদের পরিণতি: উপহাসের বিষয়বস্তুই চূড়ান্ত পরিণতি হয়ে তাদের গ্রাস করে।",
    core_meaning_en: "Historical boomerang effect: the very objective realities mocked by short-sighted cynics materialize to consume and enclose them.",
    meta_bn: "Historical Boomerang Effect and Systemic Enclosure",
    meta_en: "Historical Boomerang Effect and Systemic Enclosure",
    lexicon_modern_notes: "ফাহাক্বা (فَحَاقَ - পরিবেষ্টন ও গ্রাস করল)। সাখিরূ (سَخِرُوا۟ - ঠাট্টা-বিদ্রূপ করেছিল)।"
  },
  42: {
    modern_translation_bn: "তুমি বলো: ‘পরম করুণাময় সত্তার মহাজাগতিক প্রাকৃতিক আইন ও বিচার থেকে রজনীতে ও দিবসে কে তোমাদের সার্বক্ষণিক নিরাপত্তা ও সুরক্ষা দিতে পারে (قُلْ مَن يَكْلَؤُكُم بِٱلَّيْلِ وَٱلنَّهَارِ مِنَ ٱلرَّحْمَٰنِ)?’ তবুও তারা তাদের প্রতিপালকের সার্বিক স্মরণ ও বিধান থেকে ক্রমাগত মুখ ফিরিয়ে রাখে (بَلْ هُمْ عَن ذِكْرِ رَبِّهِم مُّعْرِضُونَ)!",
    modern_translation_en: "Ask them: 'Who shields and safeguards you during nocturnal cycles and diurnal phases from the absolute laws of the Infinitely Merciful (قُلْ مَن يَكْلَؤُكُم بِٱلَّيْلِ وَٱلنَّهَارِ مِنَ ٱلرَّحْمَٰنِ)?' Yet they persist in obstinate dissociation from the remembrance of their Sustaining Lord (بَلْ هُمْ عَن ذِكْرِ رَبِّهِم مُّعْرِضُونَ)!",
    core_meaning_bn: "দিবারাত্রি মানবজাতির জন্য সার্বক্ষণিক ঐশী সুরক্ষা এবং মানুষের অকৃতজ্ঞ বিমুখতা।",
    core_meaning_en: "Continuous biocosmic preservation: human vulnerability is shielded day and night under divine providence, yet consciousness remains ungratefully detached.",
    meta_bn: "Continuous Biocosmic Preservation and Ungrateful Detachment",
    meta_en: "Continuous Biocosmic Preservation and Ungrateful Detachment",
    lexicon_modern_notes: "মান ইয়াকলা'উকুম (مَن يَكْلَؤُكُم - কে তোমাদের পাহারা দেয়, নিরাপত্তা দেয় ও রক্ষা করে)।"
  },
  43: {
    modern_translation_bn: "নাকি আমাদের বিকল্প হিসেবে তাদের এমন কোনো রক্ষাকর্তা উপাস্য রয়েছে, যারা তাদের প্রাকৃতিক বিপদ থেকে রক্ষা করতে সক্ষম (أَمْ لَهُمْ ءَالِهَةٌۭ تَمْنَعُهُم مِّن دُونِنَا)? অথচ তারা নিজেদের অস্তিত্বকেই সাহায্য ও রক্ষা করতে পারে না (لَا يَسْتَطِيعُونَ نَصْرَ أَنفُسِهِمْ), আর না আমাদের সার্বভৌম নিয়মের বিরুদ্ধে তারা কোনো প্রতিরক্ষা পাবে (وَلَا هُم مِّنَّا يُصْحَبُونَ)!",
    modern_translation_en: "Or do they possess alleged deities capable of shielding them against Our universal laws (أَمْ لَهُمْ ءَالِهَةٌۭ تَمْنَعُهُم مِّن دُونِنَا)? They possess zero capacity even to aid or preserve themselves (لَا يَسْتَطِيعُونَ نَصْرَ أَنفُسِهِمْ), nor can they find any protective companionship against Us (وَلَا هُم مِّنَّا يُصْحَبُونَ)!",
    core_meaning_bn: "কল্পিত উপাস্যদের আত্মরক্ষা ও পররক্ষার চূড়ান্ত অক্ষমতা।",
    core_meaning_en: "Absolute structural vulnerability of idols: false dependencies lack ontological agency to preserve themselves or protect adherents against divine physical laws.",
    meta_bn: "Structural Vulnerability of False Deities",
    meta_en: "Structural Vulnerability of False Deities",
    lexicon_modern_notes: "তামনা'উহুম (تَمْنَعُهُمْ - তাদের প্রতিরক্ষা দেবে/বাঁচাবে)। ইউসহাবূন (يُصْحَبُونَ - সঙ্গী বা আশ্রয় পাবে)।"
  },
  44: {
    modern_translation_bn: "বরং আমি এদের এবং এদের পূর্বপুরুষদের পার্থিব ভোগের প্রাচুর্য দান করেছিলাম, যার ফলে এদের জীবনকাল বহু দীর্ঘায়িত হয়েছিল (بَلْ مَتَّعْنَا هَٰٓؤُلَآءِ وَءَابَآءَهُمْ حَتَّىٰ طَالَ عَلَيْهِمُ ٱلْعُمُرُ); তারা কি পর্যবেক্ষণ করে দেখছে না যে, আমি তাদের নিয়ন্ত্রিত ভূমিকে এর প্রান্তসীমা থেকে ক্রমশ সংকুচিত করে আনছি (أَفَلَا يَرَوْنَ أَنَّا نَأْتِى ٱلْأَرْضَ نَنقُصُهَا مِنْ أَطْرَافِهَا); তবে কি তারাই বিজয়ী হয়ে টিকে থাকবে (أَفَهُمُ ٱلْغَٰلِبُونَ)?",
    modern_translation_en: "Nay, We granted worldly enjoyment to these people and their ancestors until their lifespan prolonged (بَلْ مَتَّعْنَا هَٰٓؤُلَآءِ وَءَابَآءَهُمْ حَتَّىٰ طَالَ عَلَيْهِمُ ٱلْعُمُرُ); do they not observe how We steadily approach the terrestrial land, diminishing it incrementally from its outlying boundaries (أَفَلَا يَرَوْنَ أَنَّا نَأْتِى ٱلْأَرْضَ نَنقُصُهَا مِنْ أَطْرَافِهَا)? Is it then they who shall triumph (أَفَهُمُ ٱلْغَٰلِبُونَ)?",
    core_meaning_bn: "দীর্ঘায়ুর মোহ এবং ভৌগোলিক ও ভূ-প্রাকৃতিক সীমানার সংকোচন প্রত্যক্ষ করার আহবান।",
    core_meaning_en: "Geological and geopolitical boundary diminution: erosion of power and physical land boundaries from the peripheries (Nanqusuha min atrafiha) dismantles imperial arrogance.",
    meta_bn: "Periphery Contraction and Geopolitical Diminution",
    meta_en: "Periphery Contraction and Geopolitical Diminution",
    lexicon_modern_notes: "নানকুসুহা মিন আতরাফিহা (نَنقُصُهَا مِنْ أَطْرَافِهَا - আমরা এর প্রান্তসীমা থেকে সংকুচিত/ক্ষয়সাধন করছি)। আল-গালিবূন (ٱلْغَٰلِبُونَ - বিজয়ী বা বিজয়ী শক্তি)।"
  },
  46: {
    modern_translation_bn: "আর যদি তোমার প্রতিপালকের শাস্তির সামান্যতম স্ফুলিঙ্গ বা বাতাসও তাদের স্পর্শ করে, তবে তারা চিৎকার করে বলে উঠবে: ‘হায় আমাদের বিপর্যয়! নিশ্চিতভাবেই আমরা নিজেরাই অবিচারকারী ও সীমালঙ্ঘনকারী ছিলাম (وَلَئِن مَّسَّتْهُمْ نَفْحَةٌۭ مِّنْ عَذَابِ رَبِّكَ لَيَقُولُنَّ يَٰوَيْلَنَآ إِنَّا كُنَّا ظَٰلِمِينَ)!’",
    modern_translation_en: "And if but a microscopic gust or faint touch of your Sustainer's retribution grazes them, they will cry in dread: 'Woe unto us! Indeed, we were systemic transgressors (وَلَئِن مَّسَّتْهُمْ نَفْحَةٌۭ مِّنْ عَذَابِ رَبِّكَ لَيَقُولُنَّ يَٰوَيْلَنَآ إِنَّا كُنَّا ظَٰلِمِينَ)!''",
    core_meaning_bn: "ঐশী শাস্তির সামান্যতম ছোঁয়াতেই দাম্ভিকদের অহংকার চূর্ণ হয়ে আর্তনাদে পরিণত হওয়া।",
    core_meaning_en: "Sensitivity threshold to systemic collapse: an infinitesimal quantum of divine consequence shatters hubris, eliciting instantaneous confessions of injustice.",
    meta_bn: "Sensitivity Threshold to Catastrophic Retribution",
    meta_en: "Sensitivity Threshold to Catastrophic Retribution",
    lexicon_modern_notes: "নাফহাতুম মিন 'আযাব (نَفْحَةٌۭ مِّنْ عَذَابِ - শাস্তির সামান্য দমকা বা স্পর্শ)।"
  },
  47: {
    modern_translation_bn: "আর পুনরুত্থানের মহাদিবসে আমি পরম সুবিচারের নিখুঁত দাঁড়িপাল্লা ও পরিমাপক স্থাপন করব (وَنَضَعُ ٱلْمَوَٰزِينَ ٱلْقِسْطَ لِيَوْمِ ٱلْقِيَٰمَةِ), ফলে কোনো চেতন সত্তার প্রতি বিন্দুমাত্র অবিচার করা হবে না (فَلَا تُظْلَمُ نَفْسٌۭ شَيْـًۭٔا); আর তা যদি একটি সরিষার দানাসম সূক্ষ্ম ভর বা ওজনেরও হয়, আমি তা গণনায় উপস্থিত করব (وَإِن كَانَ مِثْقَالَ حَبَّةٍۢ مِّنْ خَرْدَلٍ أَتَيْنَا بِهَا); আর চূড়ান্ত হিসাবকারী হিসেবে আমিই স্বয়ং যথেষ্ট (وَكَفَىٰ بِنَا حَٰسِبِينَ)!",
    modern_translation_en: "And We shall establish the absolute scales of precision justice for the Day of Universal Resurrection (وَنَضَعُ ٱلْمَوَٰزِينَ ٱلْقِسْطَ لِيَوْمِ ٱلْقِيَٰمَةِ), so that no conscious entity will suffer the slightest injustice (فَلَا تُظْلَمُ نَفْسٌۭ شَيْـًۭٔا); even if an action possesses the infinitesimal mass of a mustard seed, We will bring it into computational account (وَإِن كَانَ مِثْقَالَ حَبَّةٍۢ مِّنْ خَرْدَلٍ أَتَيْنَا بِهَا); and sufficient are We as the ultimate algorithmic Reckoner (وَكَفَىٰ بِنَا حَٰسِبِينَ)!",
    core_meaning_bn: "কিয়ামতের দিনে পরম সুবিচারের দাঁড়িপাল্লা: অণু পরিমাণ ভালো-মন্দ কর্মেরও নিখুঁত হিসাব সংরক্ষণ।",
    core_meaning_en: "Quantum conservation of moral deeds: setting absolute scales of justice (Mawazin al-Qist), where infinitesimal deeds of mustard-seed mass are preserved and calculated without margin of error.",
    meta_bn: "Quantum Conservation of Moral Deeds and Algorithmic Reckoning",
    meta_en: "Quantum Conservation of Moral Deeds and Algorithmic Reckoning",
    lexicon_modern_notes: "আল-মাওয়াজীন আল-ক্বিসত্ব (ٱلْمَوَٰزِينَ ٱلْقِسْطَ - পরম সুবিচার ও সাম্যের পরিমাপক স্কেলসমূহ)। মিছক্বালা হাব্বাতিন মিন খারদাল (مِثْقَالَ حَبَّةٍۢ مِّنْ خَرْدَلٍ - সরিষার দানার সমান ক্ষুদ্রাতিক্ষুদ্র ভর)। কাফা বিনা হাসিবীন (وَكَفَىٰ بِنَا حَٰسِبِينَ - হিসাবরক্ষক হিসেবে আমরাই সম্পূর্ণ স্বয়ংসম্পূর্ণ)।"
  },
  48: {
    modern_translation_bn: "আর নিশ্চয়ই আমি মূসা ও হারূনকে সত্য-মিথ্যার মানদণ্ডকারী ফুরকান, প্রজ্ঞার আলোকবর্তিকা এবং সংযমী মুত্তাকিদের জন্য জীবনঘনিষ্ঠ উপদেশিকা দান করেছিলাম (وَلَقَدْ ءَاتَيْنَا مُوسَىٰ وَهَٰرُونَ ٱلْفُرْقَانَ وَضِيَآءًۭ وَذِكْرًۭا لِّلْمُتَّقِينَ)!",
    modern_translation_en: "And We certainly conferred upon Moses and Aaron the foundational Criterion (Al-Furqan), an illuminating brilliance, and an enduring cognitive reminder for those who guard their integrity with mindful consciousness (وَلَقَدْ ءَاتَيْنَا مُوسَىٰ وَهَٰرُونَ ٱلْفُرْقَانَ وَضِيَآءًۭ وَذِكْرًۭا لِّلْمُتَّقِينَ)!",
    core_meaning_bn: "মূসা ও হারুনকে সত্য-মিথ্যার মানদণ্ড (ফুরকান), আলোক ও উপদেশগ্রন্থ প্রদানের ঐশী ইতিহাস।",
    core_meaning_en: "Epistemic illumination: granting the dual cognitive tools of discriminative criterion (Al-Furqan) and radiant intellectual light (Diya) for righteous discernment.",
    meta_bn: "Epistemic Illumination and the Discriminative Criterion",
    meta_en: "Epistemic Illumination and the Discriminative Criterion",
    lexicon_modern_notes: "আল-ফুরকান (ٱلْفُرْقَانَ - সত্য ও মিথ্যার মধ্যে পার্থক্যকারী মানদণ্ড)। দ্বিয়া'আন (وَضِيَآءًۭ - আলোকচ্ছটা, উজ্জ্বল প্রজ্ঞা)।"
  },
  49: {
    modern_translation_bn: "যারা তাদের প্রতিপালককে অদৃশ্যে থেকেও গভীর শ্রদ্ধাপূর্ণ সম্ভ্রমে ভয় করে (ٱلَّذِينَ يَخْشَوْنَ رَبَّهُم بِٱلْغَيْبِ), আর তারা পুনরুত্থানের মহাবিপ্লবী সময়ের ব্যাপারে সর্বদা সতর্ক ও কম্পিত থাকে (وَهُم مِّنَ ٱلسَّاعَةِ مُشْفِقُونَ)!",
    modern_translation_en: "Those who revere their Sustaining Lord across the unseen empirical continuum (ٱلَّذِينَ يَخْشَوْنَ رَبَّهُم بِٱلْغَيْبِ), and who maintain vigilant, apprehensive awareness regarding the terminal Hour (وَهُم مِّنَ ٱلسَّاعَةِ مُشْفِقُونَ)!",
    core_meaning_bn: "চাক্ষুষ উপস্থিতি ছাড়াই স্রষ্টার প্রতি নিষ্ঠাবান ভক্তি এবং মহাপ্রলয়ের ব্যাপারে সার্বক্ষণিক সজাগ থাকা।",
    core_meaning_en: "Unseen reverence and systemic vigilance: holding deep awe for the transcendent Creator without requiring physical manifestation, anticipating the terminal cosmic transition.",
    meta_bn: "Unseen Reverence and Terminal Epoch Awareness",
    meta_en: "Unseen Reverence and Terminal Epoch Awareness",
    lexicon_modern_notes: "বিল গাইব (بِٱلْغَيْبِ - ইন্দ্রিয়াতীত অদৃশ্যে থাকা সত্ত্বেও)। আস-সা'আহ (ٱلسَّاعَةِ - মহাপ্রলয়, চূড়ান্ত সংকটকাল)।"
  },
  50: {
    modern_translation_bn: "আর এটি এক প্রভূত কল্যাণময় ও বরকতপূর্ণ উপদেশগ্রন্থ যা আমি অবতীর্ণ করেছি (وَهَٰذَا ذِكْرٌۭ مُّبَارَكٌ أَنزَلْنَٰهُ); তবে কি তোমরা একে সত্যপ্রত্যাখ্যান ও অস্বীকার করতে চাও (أَفَأَنتُمْ لَهُۥ مُنكِرُونَ)?",
    modern_translation_en: "And this Revelation is an abundantly blessed, constructive informational reminder that We have sent down (وَهَٰذَا ذِكْرٌۭ مُّبَارَكٌ أَنزَلْنَٰهُ); will you then persist in denying its veracity (أَفَأَنتُمْ لَهُۥ مُنكِرُونَ)?",
    core_meaning_bn: "কোরআনের অফুরন্ত বরকত ও উপযোগিতা সত্ত্বেও মানুষের অবান্তর অস্বীকৃতি।",
    core_meaning_en: "Constructive information architecture: the Quran operates as a self-renewing, blessed catalyst (Mubarak); human rejection is an irrational deviation.",
    meta_bn: "Constructive Information Architecture and Irrational Rejection",
    meta_en: "Constructive Information Architecture and Irrational Rejection",
    lexicon_modern_notes: "যিক্রুম মুবারাক (ذِكْرٌۭ مُّبَارَكٌ - বরকতময়, কল্যাণবর্ধক স্মারকগ্রন্থ)। মুনকিরূন (مُنكِرُونَ - অস্বীকারকারী বা প্রত্যাখ্যাত ভাব প্রদর্শনকারী)।"
  },
  51: {
    modern_translation_bn: "আর নিশ্চয়ই আমি ইতিপূর্বে ইব্রাহিমকে তার যৌক্তিক প্রজ্ঞা ও সঠিক পথের অন্তর্দৃষ্টি দান করেছিলাম (وَلَقَدْ ءَاتَيْنَآ إِبْرَٰهِيمَ رُشْدَهُۥ مِن قَبْلُ), এবং আমি তার প্রজ্ঞাময় মানসিক সক্ষমতা সম্পর্কে পূর্ণরূপে অবগত ছিলাম (وَكُنَّا بِهِۦ عَٰلِمِينَ)!",
    modern_translation_en: "And We had indeed conferred upon Abraham his rational discernment and mature rectitude beforehand (وَلَقَدْ ءَاتَيْنَآ إِبْرَٰهِيمَ رُشْدَهُۥ مِن قَبْلُ), and We were fully cognizant of his intellectual and moral aptitude (وَكُنَّا بِهِۦ عَٰلِمِينَ)!",
    core_meaning_bn: "ইব্রাহিম (আ)-কে বাল্যকাল থেকেই আল্লাহপ্রদত্ত যৌক্তিক বিচারবুদ্ধি ও প্রজ্ঞা প্রদানের ঘোষণা।",
    core_meaning_en: "Innate rational calibration: Abraham was endowed with rational discernment (Rushd) to systematically dismantle dogmatic cultural myths.",
    meta_bn: "Innate Rational Calibration and Moral Aptitude",
    meta_en: "Innate Rational Calibration and Moral Aptitude",
    lexicon_modern_notes: "রুশদাহু (رُشْدَهُۥ - তার প্রজ্ঞা, পরিপক্ব বিবেক ও সঠিক বিচারবোধ)। কুন্না বিহী ‘আলিমীন (وَكُنَّا بِهِۦ عَٰلِمِينَ - আমরা তার যোগ্যতা সম্পর্কে অবগত ছিলাম)।"
  },
  52: {
    modern_translation_bn: "যখন সে তার পিতা ও তার সম্প্রদায়কে জিজ্ঞাসা করল: ‘এই নিষ্প্রাণ মূর্তিগুলো আসলে কী, যাদের সামনে তোমরা একনিষ্ঠ ভক্ত হয়ে বসে আছ (إِذْ قَالَ لِأَبِيهِ وَقَوْمِهِۦ مَا هَٰذِهِ ٱلتَّمَاثِيلُ ٱلَّتِىٓ أَنتُمْ لَهَا عَٰكِفُونَ)?’",
    modern_translation_en: "When he questioned his father and his society: 'What are these lifeless sculptured effigies to which you are so fanatically devoted (إِذْ قَالَ لِأَبِيهِ وَقَوْمِهِۦ مَا هَٰذِهِ ٱلتَّمَاثِيلُ ٱلَّتِىٓ أَنتُمْ لَهَا عَٰكِفُونَ)?'",
    core_meaning_bn: "মূর্তি ও জড় ভাস্কর্যের অন্ধ উপাসনার বিরুদ্ধে ইব্রাহিম (আ)-এর প্রথম যৌক্তিক আঘাত।",
    core_meaning_en: "Ontological challenge to idolatry: interrogating the absurdity of conscious agents venerating passive material statues (At-Tamathil).",
    meta_bn: "Ontological Interrogation of Inert Statues",
    meta_en: "Ontological Interrogation of Inert Statues",
    lexicon_modern_notes: "আত-তামাছীল (ٱلتَّمَاثِيلُ - প্রতিমূর্তি, কৃত্রিম ভাস্কর্য)। ‘আকিফূন (عَٰكِفُونَ - একান্ত ভক্তিতে নিবেদিত হয়ে বসে থাকা)।"
  },
  53: {
    modern_translation_bn: "তারা বলল: ‘আমরা আমাদের পিতৃপুরুষদের এদের উপাসনা করতে পেয়েছি (قَالُوا۟ وَجَدْنَآ ءَابَآءَنَا لَهَا عَٰبِدِينَ)!’",
    modern_translation_en: "They retorted with unthinking conformity: 'We found our ancestors practicing worship toward them (قَالُوا۟ وَجَدْنَآ ءَابَآءَنَا لَهَا عَٰبِدِينَ)!''",
    core_meaning_bn: "যুক্তিহীন অন্ধ ঐতিহ্যপ্রীতি: পূর্বপুরুষদের অন্ধ অনুকরণের ওপর কুসংস্কার টিকিয়ে রাখা।",
    core_meaning_en: "Blind generational ancestral conformism: relying on inherited tradition as a substitute for empirical and logical verification.",
    meta_bn: "Generational Conformism vs. Rational Inquiry",
    meta_en: "Generational Conformism vs. Rational Inquiry",
    lexicon_modern_notes: "ওয়াজাদনা আবায়ানা (وَجَدْنَآ ءَابَآءَنَا - আমরা আমাদের পিতৃপুরুষদের পেয়েছি)।"
  },
  54: {
    modern_translation_bn: "সে স্পষ্ট ঘোষণা করল: ‘নিশ্চয়ই তোমরা এবং তোমাদের পিতৃপুরুষেরা প্রত্যেকেই সুস্পষ্ট বিভ্রান্তি ও পথভ্রষ্টতার মধ্যে নিমজ্জিত ছিলে (قَالَ لَقَدْ كُنتُمْ أَنتُمْ وَءَابَآؤُكُمْ فِى ضَلَٰلٍۢ مُّبِينٍۢ)!’",
    modern_translation_en: "He declared emphatically: 'Verily, you and your ancestors have been wandering in manifest cognitive and theological deviation (قَالَ لَقَدْ كُنتُمْ أَنتُمْ وَءَابَآؤُكُمْ فِى ضَلَٰلٍۢ مُّبِينٍۢ)!''",
    core_meaning_bn: "অন্ধ ঐতিহ্যকে সুস্পষ্ট বিভ্রান্তি বলে সরাসরি যুক্তিভিত্তিক চ্যালেঞ্জ ছুড়ে দেওয়া।",
    core_meaning_en: "Uncompromising ideological critique: exposing multi-generational dogmas as manifest cognitive illusions.",
    meta_bn: "Demystification of Multi-Generational Dogmas",
    meta_en: "Demystification of Multi-Generational Dogmas",
    lexicon_modern_notes: "দ্বালালীম মুবীন (ضَلَٰلٍۢ مُّبِينٍۢ - সুস্পষ্ট ভ্রান্তি, পথভ্রষ্টতা)।"
  },
  55: {
    modern_translation_bn: "তারা বিস্মিত হয়ে বলল: ‘তুমি কি আমাদের কাছে অকাট্য বাস্তব সত্য নিয়ে এসেছ, নাকি তুমি স্রেফ উপহাসকারী তামাশাকারীদের একজন (قَالُوا۟ أَجِئْتَنَا بِٱلْحَقِّ أَمْ أَنتَ مِنَ ٱللَّٰعِبِينَ)?’",
    modern_translation_en: "They questioned in perplexity: 'Have you arrived unto us with verifiable factual truth, or are you merely playing frivolous games with our convictions (قَالُوا۟ أَجِئْتَنَا بِٱلْحَقِّ أَمْ أَنتَ مِنَ ٱللَّٰعِبِينَ)?''",
    core_meaning_bn: "প্রতিষ্ঠিত মিথ ধ্বংস হতে দেখে পৌত্তলিকদের বিস্ময় ও সন্দেহের বহিঃপ্রকাশ।",
    core_meaning_en: "Paradigmatic cognitive dissonance: defenders of dogmatic myths struggle to discern between profound objective truth and frivolous mockery.",
    meta_bn: "Paradigmatic Dissonance: Objective Truth vs. Jest",
    meta_en: "Paradigmatic Dissonance: Objective Truth vs. Jest",
    lexicon_modern_notes: "আজি'তানা বিল হাক্কি (أَجِئْتَنَا بِٱلْحَقِّ - তুমি কি সত্য নিয়ে এসেছ)। মিনাল লা'ইবীন (مِنَ ٱللَّٰعِبِينَ - খেলনাকারীদের অন্তর্ভুক্ত)।"
  },
  58: {
    modern_translation_bn: "অতঃপর সে তাদের সমস্ত মূর্তিগুলোকে চূর্ণ-বিচূর্ণ করে টুকরো টুকরো করে ফেলল—কেবল তাদের প্রধান বড় মূর্তিটি ছাড়া, যাতে তারা ফিরে এসে এর কাছে জবাবদিহির জন্য শরণাপন্ন হতে পারে (فَجَعَلَهُمْ جُذَٰذًا إِلَّا كَبِيرًۭا لَّهُمْ لَعَلَّهُمْ إِلَيْهِ يَرْجِعُونَ)!",
    modern_translation_en: "Thereupon he pulverized them into shattered fragments, leaving intact only the largest among them, so that they might return unto it for questioning (فَجَعَلَهُمْ جُذَٰذًا إِلَّا كَبِيرًۭا لَّهُمْ لَعَلَّهُمْ إِلَيْهِ يَرْجِعُونَ)!",
    core_meaning_bn: "মূর্তিগুলো গুঁড়িয়ে দিয়ে বড়টিকে অক্ষত রাখার মাধ্যমে এক অকাট্য যৌক্তিক ফাঁদ তৈরি।",
    core_meaning_en: "Empirical deconstruction of idolatry: reducing idols to pulverized fragments (Judhadhan) while preserving the chief icon to expose their absolute cognitive absurdity.",
    meta_bn: "Empirical Deconstruction and Socratic Trap",
    meta_en: "Empirical Deconstruction and Socratic Trap",
    lexicon_modern_notes: "জুযাযা (جُذَٰذًا - চূর্ণ-বিচূর্ণ টুকরা, ক্ষুদ্র ভগ্নাংশ)। কাবীরাল লাহুম (كَبِيرًۭا لَّهُمْ - তাদের মধ্যে যেটি সবচেয়ে বড় ছিল)।"
  },
  59: {
    modern_translation_bn: "তারা এসে দৃশ্য দেখে আর্তনাদ করে বলল: ‘আমাদের উপাস্যদের সাথে এমন ঔদ্ধত্য কে করল? নিশ্চয়ই সে চরম অবিচারকারী ও সমাজদ্রোহী (قَالُوا۟ مَن فَعَلَ هَٰذَا بِـَٔالِهَتِنَآ إِنَّهُۥ لَمِنَ ٱلظَّٰلِمِينَ)!’",
    modern_translation_en: "They cried in fury: 'Who has perpetrated this sacrilege against our deities? Truly, he must be a radical criminal transgressor (قَالُوا۟ مَن فَعَلَ هَٰذَا بِـَٔالِهَتِنَآ إِنَّهُۥ لَمِنَ ٱلظَّٰلِمِينَ)!''",
    core_meaning_bn: "নিজেদের উপাস্যদের ভগ্নদশা দেখে পৌত্তলিক সমাজের তীব্র ক্ষোভ ও বিচারহীন অন্ধ আক্রোশ।",
    core_meaning_en: "Reactionary outrage: the priesthood and society label the iconoclast an unjust criminal, oblivious to their own ideological bankruptcy.",
    meta_bn: "Reactionary Outrage of Established Orthodoxy",
    meta_en: "Reactionary Outrage of Established Orthodoxy",
    lexicon_modern_notes: "মান ফা'আলা হাজা (مَن فَعَلَ هَٰذَا - কে এমন কাজ করল)।"
  },
  60: {
    modern_translation_bn: "কিছু লোক বলল: ‘আমরা এক সচেতন যুবককে এদের বিরুদ্ধে যৌক্তিক সমালোচনা করতে শুনেছি, তাকে ইব্রাহিম বলা হয় (قَالُوا۟ سَمِعْنَا فَتًۭى يَذْكُرُهُمْ يُقَالُ لَهُۥٓ إِبْرَٰهِيمُ)!’",
    modern_translation_en: "Others whispered: 'We heard a bold youth actively criticizing and exposing them; he is identified by the name of Abraham (قَالُوا۟ سَمِعْنَا فَتًۭى يَذْكُرُهُمْ يُقَالُ لَهُۥٓ إِبْرَٰهِيمُ)!''",
    core_meaning_bn: "কুসংস্কারের বিরুদ্ধে এককভাবে দাঁড়িয়ে কথা বলা সাহসী যুবকরূপে ইব্রাহিম (আ)-এর আত্মপ্রকাশ।",
    core_meaning_en: "Youthful intellectual rebellion: Abraham emerges as the solitary rationalist challenging entrenched socio-theological dogmas.",
    meta_bn: "Youthful Intellectual Courage against Superstition",
    meta_en: "Youthful Intellectual Courage against Superstition",
    lexicon_modern_notes: "ফাতান (فَتًۭى - এক যুবক, উদ্যমী তরুণ)। ইয়াযকুরুহুম (يَذْكُرُهُمْ - তাদের সম্পর্কে কথা বলত)।"
  },
  61: {
    modern_translation_bn: "তারা হুকুম দিল: ‘তাকে সর্বসাধারণের চাক্ষুষ দৃষ্টির সামনে উন্মুক্ত সমাবেশে উপস্থিত করো, যাতে সকলে এর প্রত্যক্ষ সাক্ষী হতে পারে (قَالُوا۟ فَأْتُوا۟ بِهِۦ عَلَىٰٓ أَعْيُنِ ٱلنَّاسِ لَعَلَّهُمْ يَشْهَدُونَ)!’",
    modern_translation_en: "The leaders ordered: 'Bring him forth publicly before the ocular observation of the multitudes, so that they may bear formal witness (قَالُوا۟ فَأْتُوا۟ بِهِۦ عَلَىٰٓ أَعْيُنِ ٱلنَّاسِ لَعَلَّهُمْ يَشْهَدُونَ)!''",
    core_meaning_bn: "জনগণের সামনে প্রকাশ্য বিচারের উদ্দেশ্যে ইব্রাহিম (আ)-কে হাজির করার রাজনৈতিক সিদ্ধান্ত।",
    core_meaning_en: "Public spectacle tribunal: totalitarian authorities attempt to weaponize mass conformity by staging an open judicial interrogation.",
    meta_bn: "Public Tribunal and Spectacle Judicial Process",
    meta_en: "Public Tribunal and Spectacle Judicial Process",
    lexicon_modern_notes: "‘আলা আ'য়ুনিন নাস (عَلَىٰٓ أَعْيُنِ ٱلنَّاسِ - সর্বসাধারণের চোখের সামনে/উন্মুক্ত জনসমক্ষে)। ইয়াশহাদূন (يَشْهَدُونَ - সাক্ষ্য দিতে পারে)।"
  },
  62: {
    modern_translation_bn: "তারা জিজ্ঞাসা করল: ‘হে ইব্রাহিম! তুমিই কি আমাদের উপাস্যদের সাথে এই চূর্ণবিচূর্ণ কাণ্ড ঘটিয়েছ (قَالُوٓا۟ ءَأَنتَ فَعَلْتَ هَٰذَا بِـَٔالِهَتِنَا يَٰٓإِبْرَٰهِيمُ)?’",
    modern_translation_en: "They interrogated: 'Are you the one who perpetrated this destruction against our sacred deities, O Abraham (قَالُوٓا۟ ءَأَنتَ فَعَلْتَ هَٰذَا بِـَٔالِهَتِنَا يَٰٓإِبْرَٰهِيمُ)?''",
    core_meaning_bn: "ইব্রাহিম (আ)-কে লক্ষ্য করে পৌত্তলিক শাসকদের সরাসরি অভিযোগনামা ও জেরা।",
    core_meaning_en: "Direct adversarial interrogation: pressing charges against the dissenter for physical desacralization of political religious icons.",
    meta_bn: "Direct Judicial Interrogation of the Dissenter",
    meta_en: "Direct Judicial Interrogation of the Dissenter",
    lexicon_modern_notes: "আ-আন্তা ফা'আলতা হাজা (ءَأَنتَ فَعَلْتَ هَٰذَا - তুমি কি এ কাজ করেছ)।"
  },
  63: {
    modern_translation_bn: "সে উত্তর দিল: ‘বরং এদের এই অক্ষত বড় মূর্তিটিই হয়তো এই কাজ করেছে! অতএব এদেরকেই জিজ্ঞাসা করো—যদি তাদের বক্তব্য প্রকাশের ও কথা বলার ক্ষমতা থাকে (قَالَ بَلْ فَعَلَهُۥ كَبِيرُهُمْ هَٰذَا فَسْـَٔلُوهُمْ إِن كَانُوا۟ يَنطِقُونَ)!’",
    modern_translation_en: "He replied with razor-sharp irony: 'Nay, this chief icon among them did it! Go ahead and interrogate them—if they indeed possess articulate cognitive speech (قَالَ بَلْ فَعَلَهُۥ كَبِيرُهُمْ هَٰذَا فَسْـَٔلُوهُمْ إِن كَانُوا۟ يَنطِقُونَ)!''",
    core_meaning_bn: "শ্রেষ্ঠতম সক্রেটিক শ্লেষ: বড় মূর্তির ওপর দায় চাপিয়ে মূর্তির মূক ও জড় বাস্তবতাকে ফাঁস করা।",
    core_meaning_en: "Masterclass in Socratic irony: compelling idolaters into an inescapable dilemma by demanding inert stone prove its agency through speech.",
    meta_bn: "Socratic Irony and Epistemic Refutation",
    meta_en: "Socratic Irony and Epistemic Refutation",
    lexicon_modern_notes: "ফাস'আলূহুম ইন কানূ ইয়ান্ত্বিকূন (فَسْـَٔلُوهُمْ إِن كَانُوا۟ يَنطِقُونَ - তাদেরই জিজ্ঞেস করো যদি তারা কথা বলতে পারে / বাকশক্তিহীনতার প্রমাণ)।"
  },
  64: {
    modern_translation_bn: "তখন তারা নিজেদের বিবেকের গভীরে দৃষ্টি ফিরিয়ে গভীরভাবে চিন্তা করল এবং পরস্পরকে বলল: ‘নিশ্চয়ই তোমরা নিজেরাই তো চরম অবিচারকারী ও মূর্খ ছিলে (فَرَجَعُوٓا۟ إِلَىٰٓ أَنفُسِهِمْ فَقَالُوٓا۟ إِنَّكُمْ أَنتُمُ ٱلظَّٰلِمُونَ)!’",
    modern_translation_en: "Thereupon they introspected within their own cognitive consciences and admitted: 'In truth, it is you yourselves who are the unjust fools (فَرَجَعُوٓا۟ إِلَىٰٓ أَنفُسِهِمْ فَقَالُوٓا۟ إِنَّكُمْ أَنتُمُ ٱلظَّٰلِمُونَ)!''",
    core_meaning_bn: "যৌক্তিক আঘাতের মুখে সাময়িক আত্মোপলব্ধি: পৌত্তলিকদের নিজেদের ভুলের ক্ষণস্থায়ী বিবেক জাগ্রত হওয়া।",
    core_meaning_en: "Transient cognitive awakening: forced introspection briefly breaks psychological cognitive dissonance, causing them to recognize their own absurdity.",
    meta_bn: "Transient Introspection and Collapse of Dissonance",
    meta_en: "Transient Introspection and Collapse of Dissonance",
    lexicon_modern_notes: "ফারাজা'ঊ ইলা আনফুসিহিম (فَرَجَعُوٓا۟ إِلَىٰٓ أَنفُسِهِمْ - অতঃপর তারা নিজেদের বিবেকের দিকে ফিরে তাকাল)।"
  },
  65: {
    modern_translation_bn: "অতঃপর তারা পুনরায় নিজেদের পুরনো অন্ধত্বে ও অহংকারের মাথায় মুখ থুবড়ে পড়ল এবং বলল: ‘তুমি তো ভালো করেই জানো যে এরা কখনো বাকশক্তি দিয়ে কথা বলতে পারে না (ثُمَّ نُكِسُوا۟ عَلَىٰ رُءُوسِهِمْ لَقَدْ عَلِمْتَ مَا هَٰٓؤُلَآءِ يَنطِقُونَ)!’",
    modern_translation_en: "Then their minds relapsed upside-down into dogmatic stubbornness, confessing: 'You already know with certainty that these effigies cannot speak (ثُمَّ نُكِسُوا۟ عَلَىٰ رُءُوسِهِمْ لَقَدْ عَلِمْتَ مَا هَٰٓؤُلَآءِ يَنطِقُونَ)!''",
    core_meaning_bn: "বিবেক জাগ্রত হওয়ার পর পুনরায় অন্ধ ঐতিহ্যে প্রত্যাবর্তন—স্ববিরোধী স্বীকারোক্তি।",
    core_meaning_en: "Inversion of reason (Nukisu 'ala ru'usihim): despite acknowledging the inanimate muteness of their idols, stubborn pride forces a relapse into irrational dogma.",
    meta_bn: "Inversion of Reason and Dogmatic Relapse",
    meta_en: "Inversion of Reason and Dogmatic Relapse",
    lexicon_modern_notes: "নুকিসূ ‘আলা রুঊসিহিম (ثُمَّ نُكِسُوا۟ عَلَىٰ رُءُوسِهِمْ - অতঃপর তারা তাদের মাথার ওপর উল্টে গেল / যুক্তিবোধ হারিয়ে অন্ধ কুসংস্কারে ফিরে গেল)।"
  },
  68: {
    modern_translation_bn: "যুক্তি হারিয়ে তারা উন্মত্ত চিৎকারে বলল: ‘তাকে আগুনে পুড়িয়ে ভস্ম করে দাও এবং তোমাদের উপাস্যদের রক্ষা করো—যদি তোমরা কার্যকর কিছু করতে চাও (قَالُوا۟ حَرِّقُوهُ وَٱنصُرُوٓا۟ ءَالِهَتَكُمْ إِن كُنتُمْ فَٰعِلِينَ)!’",
    modern_translation_en: "Lacking rational rejoinder, they roared in fury: 'Incinerate him in fire and champion your gods—if you are determined to take action (قَالُوا۟ حَرِّقُوهُ وَٱنصُرُوٓا۟ ءَالِهَتَكُمْ إِن كُنتُمْ فَٰعِلِينَ)!''",
    core_meaning_bn: "যুক্তিহীনতার চরম পর্যায়ে সহিংসতার আশ্রয়: ইব্রাহিম (আ)-কে আগুনে পোড়ানোর উগ্র সিদ্ধান্ত।",
    core_meaning_en: "Despotic violent retaliation: when ideological foundations crumble before truth, tyranny resorts to thermal incineration to enforce state hegemony.",
    meta_bn: "Despotic Violence and Thermal Retaliation",
    meta_en: "Despotic Violence and Thermal Retaliation",
    lexicon_modern_notes: "হাররিকূহু (حَرِّقُوهُ - তাকে পুড়িয়ে ফেলো)। উনসুরূ আলিয়াতাকুম (وَٱنصُرُوٓا۟ ءَالِهَتَكُمْ - তোমাদের দেবতাদের সাহায্য করো)।"
  },
  69: {
    modern_translation_bn: "আমি পরম সার্বভৌম আদেশে নির্দেশ দিলাম: ‘হে অগ্নি! তুমি ইব্রাহিমের জন্য শীতল তাপমাত্রার প্রশান্তি ও পরম নিরাপত্তাদায়ক হয়ে যাও (قُلْنَا يَٰنَارُ كُونِى بَرْدًۭا وَسَلَٰمًا عَلَىٰٓ إِبْرَٰهِيمَ)!’",
    modern_translation_en: "We decreed by absolute cosmic sovereignty: 'O fire! Become cold thermal equilibrium and peaceful biological safety upon Abraham (قُلْنَا يَٰنَارُ كُونِى بَرْدًۭا وَسَلَٰمًا عَلَىٰٓ إِبْرَٰهِيمَ)!''",
    core_meaning_bn: "আল্লাহর আদেশে অগ্নির দহন ক্ষমতার রূপান্তর: পরম শীতল ও প্রশান্তিময় ভারসাম্য লাভ।",
    core_meaning_en: "Thermodynamic state suspension: divine decree commands combustion kinetics to halt endothermically, ensuring homeostatic thermal equilibrium (Bardan wa Salaman).",
    meta_bn: "Thermodynamic State Suspension and Homeostatic Cooling",
    meta_en: "Thermodynamic State Suspension and Homeostatic Cooling",
    lexicon_modern_notes: "কূনী বারদান ওয়া সালামান (كُونِى بَرْدًۭا وَسَلَٰمًا - শীতল এবং নিরাপদ শান্তিময় হয়ে যাও)।"
  },
  70: {
    modern_translation_bn: "আর তারা তার বিরুদ্ধে চরম ধ্বংসাত্মক চক্রান্তের নীলনকশা করেছিল, কিন্তু আমি তাদের চক্রান্ত ভেস্তে দিয়ে তাদেরকে সর্বাপেক্ষা ক্ষতিগ্রস্ত ও পরাজিত করে দিলাম (وَأَرَادُوا۟ بِهِۦ كَيْدًۭا فَجَعَلْنَٰهُمُ ٱلْأَخْسَرِينَ)!",
    modern_translation_en: "And they engineered against him an elaborate destructive conspiracy, but We neutralized it, rendering them the most bankrupt and catastrophic losers (وَأَرَادُوا۟ بِهِۦ كَيْدًۭا فَجَعَلْنَٰهُمُ ٱلْأَخْسَرِينَ)!",
    core_meaning_bn: "ষড়যন্ত্রকারীদের চূড়ান্ত পরাভব এবং ইব্রাহিম (আ)-এর অলৌকিক বিজয়।",
    core_meaning_en: "Neutralization of elite conspiracies: systemic malicious plotting backfires, leaving conspirators in supreme systemic loss (Al-Akhsareen).",
    meta_bn: "Conspiracy Neutralization and Total Inversion of Loss",
    meta_en: "Conspiracy Neutralization and Total Inversion of Loss",
    lexicon_modern_notes: "আরাদূ বিহী কাইদান (وَأَرَادُوا۟ بِهِۦ كَيْدًۭا - তারা তার বিরুদ্ধে চক্রান্ত করতে চেয়েছিল)। আল-আখসারীন (ٱلْأَخْسَرِينَ - সর্বাধিক ক্ষতিগ্রস্ত)।"
  },
  71: {
    modern_translation_bn: "আর আমি তাকে এবং লুতকে উদ্ধার করে নিরাপদ হিজরত করালাম সেই উর্বর ভূমির দিকে, যা আমি সমগ্র বিশ্ববাসীর জন্য সমৃদ্ধি ও বরকতপূর্ণ করে দিয়েছি (وَنَجَّيْنَٰهُ وَلُوطًا إِلَى ٱلْأَرْضِ ٱلَّتِى بَٰرَكْنَا فِيهَا لِلْعَٰلَمِينَ)!",
    modern_translation_en: "And We delivered him and Lot to safety, emigrating unto the fertile land which We have blessed with abundant resources for all humankind (وَنَجَّيْنَٰهُ وَلُوطًا إِلَى ٱلْأَرْضِ ٱلَّتِى بَٰرَكْنَا فِيهَا لِلْعَٰلَمِينَ)!",
    core_meaning_bn: "অত্যাচারী ভূখণ্ড থেকে ইব্রাহিম ও লুত (আ)-এর বরকতপূর্ণ শামে হিজরত ও ঐশী নিরাপত্তা।",
    core_meaning_en: "Geographical relocation and sanctified habitat: migrating from oppressive persecution into a biologically fertile and spiritually blessed territory.",
    meta_bn: "Sanctified Habitat Relocation and Persecution Escape",
    meta_en: "Sanctified Habitat Relocation and Persecution Escape",
    lexicon_modern_notes: "বারাকনা ফীহা লিল-‘আলামীন (بَٰرَكْنَا فِيهَا لِلْعَٰلَمِينَ - বিশ্ববাসীর জন্য যে ভূমিতে বরকত ও প্রাচুর্য দিয়েছি)।"
  },
  72: {
    modern_translation_bn: "আর আমি তাকে উপহার হিসেবে দান করেছিলাম ইসহাক এবং অতিরিক্ত অনুগ্রহ হিসেবে ইয়াকুবকে; আর তাদের প্রত্যেককেই আমি কল্যাণকামী ও সংস্কারবাদী বানিয়েছিলাম (وَوَهَبْنَا لَهُۥٓ إِسْحَٰقَ وَيَعْقُوبَ نَافِلَةًۭ وَكُلًّۭا جَعَلْنَا صَٰلِحِينَ)!",
    modern_translation_en: "And We endowed him with Isaac, and Jacob as an additional gift of generational blessing; and every one of them We rendered righteous and reformative actors (وَوَهَبْنَا لَهُۥٓ إِسْحَٰقَ وَيَعْقُوبَ نَافِلَةًۭ وَكُلًّۭا جَعَلْنَا صَٰلِحِينَ)!",
    core_meaning_bn: "ইব্রাহিম (আ)-কে সুসন্তান হিসেবে ইসহাক ও পৌত্র ইয়াকুবের উপহার এবং সৎকর্মশীল বংশধারা।",
    core_meaning_en: "Generational continuity of righteous lineage: granting righteous progeny (Isaac and Jacob) as multiplying genetic and spiritual gifts (Nafilah).",
    meta_bn: "Generational Lineage and Multiplied Blessings",
    meta_en: "Generational Lineage and Multiplied Blessings",
    lexicon_modern_notes: "নাফিলাতান (نَافِلَةًۭ - অতিরিক্ত উপহার, বর্ধিত প্রাচুর্য)। সালিহীন (صَٰلِحِينَ - সৎকর্মশীল ও ভারসাম্য প্রতিষ্ঠাকারী)।"
  },
  73: {
    modern_translation_bn: "আর আমি তাদেরকে এমন যুগান্তকারী ইমাম ও নেতা বানিয়েছিলাম, যারা আমার সার্বভৌম আদেশে মানবজাতিকে সঠিক পথের দিশা দিত (وَجَعَلْنَٰهُمْ أَئِمَّةًۭ يَهْدُونَ بِأَمْرِنَا); এবং আমি তাদের ওহির মাধ্যমে নির্দেশনা দিয়েছিলাম কল্যাণকর কাজ করতে, নিয়মিত সালাত প্রতিষ্ঠা করতে ও অর্থনীতিতে যাকাত প্রদান করতে; আর তারা একান্তভাবেই আমার অনুগত দাস ছিল (وَأَوْحَيْنَآ إِلَيْهِمْ فِعْلَ ٱلْخَيْرَٰتِ وَإِقَامَ ٱلصَّلَوٰةِ وَإِيتَآءَ ٱلزَّكَوٰةِ وَكَانُوا۟ لَنَا عَٰبِدِينَ)!",
    modern_translation_en: "And We appointed them visionary leaders guiding societies under Our sovereign directive (وَجَعَلْنَٰهُمْ أَئِمَّةًۭ يَهْدُونَ بِأَمْرِنَا); and We inspired them to institutionalize constructive deeds, establish regular prayer, and execute purifying social equity (Zakah); and they remained dedicated worshippers of Us alone (وَأَوْحَيْنَآ إِلَيْهِمْ فِعْلَ ٱلْخَيْرَٰتِ وَإِقَامَ ٱلصَّلَوٰةِ وَإِيتَآءَ ٱلزَّكَوٰةِ وَكَانُوا۟ لَنَا عَٰبِدِينَ)!",
    core_meaning_bn: "ঐশী নির্দেশনায় মানবজাতির নেতৃত্ব, সমাজকল্যাণমূলক সৎকর্ম, সালাত এবং যাকাত প্রতিষ্ঠার প্রাতিষ্ঠানিক রূপ।",
    core_meaning_en: "Institutional socio-spiritual leadership: visionary guidance (A'immah) steering communities through ethical deeds, dynamic prayer, and economic purification (Zakah).",
    meta_bn: "Institutional Socio-Spiritual Leadership and Economic Equity",
    meta_en: "Institutional Socio-Spiritual Leadership and Economic Equity",
    lexicon_modern_notes: "আইম্মাহ (أَئِمَّةًۭ - নেতা ও পথপ্রদর্শকবৃন্দ)। ইহদূনা বি'আমরিনা (يَهْدُونَ بِأَمْرِنَا - আমাদের আদেশে সঠিক পথ দেখায়)। ঈতা'আয যাকাত (وَإِيتَآءَ ٱلزَّكَوٰةِ - যাকাত প্রদান ও অর্থনীতি পরিশুদ্ধকরণ)।"
  },
  74: {
    modern_translation_bn: "আর লুতকে আমি দান করেছিলাম নির্ভুল বিচারিক প্রজ্ঞা ও গভীর তত্ত্বজ্ঞান (وَلُوطًا ءَاتَيْنَٰهُ حُكْمًۭا وَعِلْمًۭا), এবং তাকে উদ্ধার করেছিলাম সেই চরম দুর্নীতিগ্রস্ত জনপদ থেকে যা ঘৃণ্য অনাচারে লিপ্ত ছিল (وَنَجَّيْنَٰهُ مِنَ ٱلْقَرْيَةِ ٱلَّتِى كَانَت تَّعْمَلُ ٱلْخَبَٰٓئِثَ); নিশ্চয়ই তারা ছিল এক নিকৃষ্ট, শৃঙ্খলাভঙ্গকারী পাপাচারী জাতি (إِنَّهُمْ كَانُوا۟ قَوْمَ سَوْءٍۢ فَٰسِقِينَ)!",
    modern_translation_en: "And unto Lot We granted judicial wisdom and profound empirical knowledge (وَلُوطًا ءَاتَيْنَٰهُ حُكْمًۭا وَعِلْمًۭا), and We rescued him from the corrupt township that engaged in degenerate abominations (وَنَجَّيْنَٰهُ مِنَ ٱلْقَرْيَةِ ٱلَّتِى كَانَت تَّعْمَلُ ٱلْخَبَٰٓئِثَ); truly, they were a depraved population of lawless transgressors (إِنَّهُمْ كَانُوا۟ قَوْمَ سَوْءٍۢ فَٰسِقِينَ)!",
    core_meaning_bn: "লুত (আ)-কে প্রজ্ঞা ও জ্ঞান দান এবং দুরাচারী ধ্বংসোন্মুখ সমাজ থেকে তাঁর অলৌকিক মুক্তি।",
    core_meaning_en: "Judicial discernment amid systemic degeneration: equipping Lot with wisdom (Hukm) and knowledge ('Ilm) while liberating him from moral ecological collapse.",
    meta_bn: "Judicial Discernment amid Social Pathology",
    meta_en: "Judicial Discernment amid Social Pathology",
    lexicon_modern_notes: "হুকমান ওয়া 'ইলমা (حُكْمًۭا وَعِلْمًۭا - প্রজ্ঞাপূর্ণ বিচারশক্তি ও গভীর জ্ঞান)। আল-খাবায়িছ (ٱلْخَبَٰٓئِثَ - অশ্লীল, অপবিত্র ও ধ্বংসাত্মক কার্যকলাপ)।"
  },
  75: {
    modern_translation_bn: "আর আমি তাকে আমার পরম ঐশী অনুগ্রহ ও সুরক্ষার চাদরে শামিল করলাম (وَأَدْخَلْنَٰهُ فِى رَحْمَتِنَآ); নিশ্চয়ই সে ছিল পরম সৎকর্মশীল ও সংশোধনকামী ব্যক্তিবর্গের একজন (إِنَّهُۥ مِنَ ٱلصَّٰلِحِينَ)!",
    modern_translation_en: "And We admitted him into Our sovereign sanctuary of divine mercy and protection (وَأَدْخَلْنَٰهُ فِى رَحْمَتِنَآ); indeed, he was among the profoundly righteous actors (إِنَّهُۥ مِنَ ٱلصَّٰلِحِينَ)!",
    core_meaning_bn: "লুত (আ)-এর সৎকর্মশীলতার স্বীকৃতি এবং আল্লাহর রহমতের আশ্রয়ে তাঁর অবস্থান।",
    core_meaning_en: "Divine ontological sanctuary: preservation of the righteous agent within the matrix of transcendent mercy (Rahmatina).",
    meta_bn: "Divine Ontological Sanctuary of the Righteous",
    meta_en: "Divine Ontological Sanctuary of the Righteous",
    lexicon_modern_notes: "আদখালনাহু ফী রাহমাতিনা (وَأَدْخَلْنَٰهُ فِى رَحْمَتِنَآ - তাকে আমাদের রহমত ও আশ্রয়ে দাখিল করলাম)। মিনাস সালিহীন (مِنَ ٱلصَّٰلِحِينَ - সৎ ও সুষম চরিত্রের অধিকারী)।"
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
    ayah.metadata = ayah.metadata || {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 21 (Part 2).`);

const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/21.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "মানবজাতির চূড়ান্ত হিসেব-নিকাশ ও জবাবদিহিতার কাল ক্রমশ অত্যাসন্ন হয়ে এসেছে (ٱقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ), অথচ তারা চরম আত্মবিস্মৃতি ও মানসিক অসচেতনতায় সত্য থেকে মুখ ফিরিয়ে রেখেছে (وَهُمْ فِى غَفْلَةٍۢ مُّعْرِضُونَ)!",
    modern_translation_en: "The inevitable computational reckoning has drawn exceedingly near for mankind (ٱقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ), yet they persist in epistemic heedlessness, obstinately turning away from objective truth (وَهُمْ فِى غَفْلَةٍۢ مُّعْرِضُونَ)!",
    core_meaning_bn: "মহাজাগতিক জবাবদিহিতা সন্নিকটে উপস্থিত হওয়া সত্ত্বেও মানবজাতির চরম অসচেতনতা।",
    core_meaning_en: "Imminent computational accounting: human consciousness approaches systemic reckoning while trapped in chronic cognitive complacency.",
    meta_bn: "Imminent Reckoning and Cognitive Heedlessness",
    meta_en: "Imminent Reckoning and Cognitive Heedlessness",
    lexicon_modern_notes: "ইক্বতারা বা লিন-নাসি হিসাবুহুম (ٱقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ - মানুষের হিসাব নিকটবর্তী হলো)। গাফলাতিন মু'রিদ্বূন (غَفْلَةٍۢ مُّعْرِضُونَ - উদাসীনতা ও বিমুখ মনোভাব)।"
  },
  2: {
    modern_translation_bn: "যখনই তাদের প্রতিপালকের পক্ষ থেকে কোনো নবতর ও সময়োপযোগী উপদেশবাণী তাদের কাছে অবতীর্ণ হয় (مَا يَأْتِيهِم مِّن ذِكْرٍۢ مِّن رَّبِّهِم مُّحْدَثٍ), তখনই তারা তা নিতান্ত তাচ্ছিল্য ও ক্রীড়াচ্ছলে শ্রবণ করে (إِلَّا ٱسْتَمَعُوهُ وَهُمْ يَلْعَبُونَ)!",
    modern_translation_en: "Never does there come unto them a renewed informational reminder from their Sustainer (مَا يَأْتِيهِم مِّن ذِكْرٍۢ مِّن رَّبِّهِم مُّحْدَثٍ) except that they listen to it in frivolous mockery and play (إِلَّا ٱسْتَمَعُوهُ وَهُمْ يَلْعَبُونَ)!",
    core_meaning_bn: "ঐশী জ্ঞানের নবায়নকৃত বার্তাকে তুচ্ছজ্ঞান করে হালকা আমোদের বিষয় বানানো।",
    core_meaning_en: "Cognitive trivialization: receiving progressive divine calibration with dismissive frivolity instead of introspective analysis.",
    meta_bn: "Informational Renewal and Frivolous Reception",
    meta_en: "Informational Renewal and Frivolous Reception",
    lexicon_modern_notes: "যিকরিম মির রব্বিহিম মুহদাছ (مِّن ذِكْرٍۢ مِّن رَّبِّهِم مُّحْدَثٍ - তাদের রবের পক্ষ থেকে নতুনভাবে অবতীর্ণ স্মারক বার্তা)।"
  },
  3: {
    modern_translation_bn: "তাদের অন্তঃকরণ থাকে সম্পূর্ণ উদাসীন ও বিক্ষিপ্ত (لَاهِيَةًۭ قُلُوبُهُمْ); আর এই অবিবেচক অত্যাচারীরা গোপনে ষড়যন্ত্রমূলক পরামর্শ করে: ‘এ ব্যক্তি তো তোমাদের মতোই একজন রক্ত-মাংসের সাধারণ মানুষ বৈ কিছু নয় (هَلْ هَٰذَآ إِلَّا بَشَرٌۭ مِّثْلُكُمْ); তবে কি তোমরা স্বচক্ষে প্রত্যক্ষ করা সত্ত্বেও এই সম্মোহনী বিভ্রান্তির কাছে আত্মসমর্পণ করবে (أَفَتَأْتُونَ ٱلسِّحْرَ وَأَنتُمْ تُبْصِرُونَ)?’",
    modern_translation_en: "Their cognitive cores remaining utterly distracted (لَاهِيَةًۭ قُلُوبُهُمْ); and the unjust conspirators whisper secretive deliberations: 'Is this messenger anything other than a mortal human being like yourselves (هَلْ هَٰذَآ إِلَّا بَشَرٌۭ مِّثْلُكُمْ)? Will you then surrender to sorcery and illusion while possessing open observation (أَفَتَأْتُونَ ٱلسِّحْرَ وَأَنتُمْ تُبْصِرُونَ)?'",
    core_meaning_bn: "নবুয়তের সত্যতাকে রক্তমাংসের সাধারণত্ব এবং অপটিক্যাল বিভ্রান্তি বলে চালিয়ে দেওয়ার মনস্তাত্ত্বিক অপচেষ্টা।",
    core_meaning_en: "Psychological denialism: rationalizing divine messengership as mere biological equivalence and dismissing undeniable truth as sensory illusion.",
    meta_bn: "Psychological Denialism and Biological Rationalization",
    meta_en: "Psychological Denialism and Biological Rationalization",
    lexicon_modern_notes: "লাহিয়াতান কুলূবুহুম (لَاهِيَةًۭ قُلُوبُهُمْ - তাদের মন বিভ্রান্ত ও অন্যমনস্ক)। বাশারুম মিছলুকুম (بَشَرٌۭ مِّثْلُكُمْ - তোমাদেরই মতো জৈবিক সত্তা)।"
  },
  4: {
    modern_translation_bn: "রাসুল ঘোষণা করল: ‘আমার প্রতিপালক মহাকাশ ও পৃথিবীর সামগ্রিক স্থান-কালের প্রতিটি ধ্বনি ও বক্তব্য জানেন (رَبِّى يَعْلَمُ ٱلْقَوْلَ فِى ٱلسَّمَآءِ وَٱلْأَرْضِ); আর তিনি সর্বশ্রোতা ও পরম জ্ঞানবান (وَهُوَ ٱلسَّمِيعُ ٱلْعَلِيمُ)!’",
    modern_translation_en: "The Messenger affirmed: 'My Sustaining Lord possesses total omniscience over every uttered vibration throughout the heavens and the earth (رَبِّى يَعْلَمُ ٱلْقَوْلَ فِى ٱلسَّمَآءِ وَٱلْأَرْضِ); and He is the All-Hearing, the All-Knowing (وَهُوَ ٱلسَّمِيعُ ٱلْعَلِيمُ)!''",
    core_meaning_bn: "মহাজাগতিক স্কেলে প্রতিধ্বনিত প্রতিটি শব্দের ওপর স্রষ্টার অসীম তথ্যভিত্তিক পর্যবেক্ষণ ও জ্ঞান।",
    core_meaning_en: "Cosmic acoustic surveillance: total divine capture of all vibrational communications across celestial and terrestrial spacetime.",
    meta_bn: "Cosmic Acoustic Surveillance and Omniscience",
    meta_en: "Cosmic Acoustic Surveillance and Omniscience",
    lexicon_modern_notes: "ইয়া'লামুল ক্বাওলা (يَعْلَمُ ٱلْقَوْلَ - বক্তব্য ও ধ্বনি জানেন)। আস-সামী'উল 'আলীম (ٱلسَّمِيعُ ٱلْعَلِيمُ - সর্বশ্রোতা, মহাজ্ঞানী)।"
  },
  5: {
    modern_translation_bn: "বরং তারা বলে: ‘এ তো অসংলগ্ন দুঃস্বপ্নের জটাজাল (أَضْغَٰثُ أَحْلَٰمٍۭ), বরং সে নিজে এটি মনগড়া বানিয়েছে (بَلِ ٱفْتَرَىٰهُ), বরং সে একজন আবেগপ্রবণ কবি (بَلْ هُوَ شَاعِرٌۭ); অতএব সে যেন আমাদের কাছে কোনো দৃশ্যমান অলৌকিক নিদর্শন উপস্থাপন করে, যেমনটি পূর্ববর্তী বার্তাবাহকদের পাঠানো হয়েছিল (فَلْيَأْتِنَا بِـَٔايَةٍۢ كَمَآ أُرْسِلَ ٱلْأَوَّلُونَ)!’",
    modern_translation_en: "Nay, they assert: 'These are merely chaotic neural hallucinations (أَضْغَٰثُ أَحْلَٰمٍۭ); nay, he fabricated it deliberately (بَلِ ٱفْتَرَىٰهُ); nay, he is but an emotional poet (بَلْ هُوَ شَاعِرٌۭ)! So let him bring us an empirical empirical anomaly just as earlier envoys were dispatched (فَلْيَأْتِنَا بِـَٔايَةٍۢ كَمَآ أُرْسِلَ ٱلْأَوَّلُونَ)!''",
    core_meaning_bn: "ঐশী প্রত্যাদেশকে অবচেতন মনের দুঃস্বপ্ন বা কল্পনাবিলাস বলে আখ্যায়িত করার বিভ্রান্তিমূলক দাবি।",
    core_meaning_en: "Epistemic confusion of revelation with neuro-psychological dreaming or literary fabrication, demanding sensational ocular spectacles.",
    meta_bn: "Epistemic Confusion: Revelation vs. Hallucination",
    meta_en: "Epistemic Confusion: Revelation vs. Hallucination",
    lexicon_modern_notes: "আদ্বগাছু আহ্লাম (أَضْغَٰثُ أَحْلَٰمٍۭ - বিশৃঙ্খল ও অবাস্তব স্বপ্নগুচ্ছ)। বাল হুয়া শা'ইর (بَلْ هُوَ شَاعِرٌۭ - বরং সে একজন কবি/আবেগপ্রবণ ছন্দকার)।"
  },
  6: {
    modern_translation_bn: "তাদের পূর্বে আমি যেসকল উদ্ধত মানববসতিকে বিলুপ্ত করেছিলাম, তাদের একটিও অলৌকিক নিদর্শন দেখে ঈমান আনেনি (مَآ ءَامَنَتْ قَبْلَهُم مِّن قَرْيَةٍ أَهْلَكْنَٰهَآ); তবে কি এরা এখন চাক্ষুষ নিদর্শন দেখে বিশ্বাস স্থাপন করবে (أَفَهُمْ يُؤْمِنُونَ)?",
    modern_translation_en: "Not a single urban settlement that We eradicated before them ever developed authentic conviction upon witnessing empirical signs (مَآ ءَامَنَتْ قَبْلَهُم مِّن قَرْيَةٍ أَهْلَكْنَٰهَآ); will these deniers then genuinely believe (أَفَهُمْ يُؤْمِنُونَ)?",
    core_meaning_bn: "ইতিহাসের পুনরাবৃত্তি: দৃশ্যমান অলৌকিকতা কখনো উদ্ধত অবিশ্বাসীদের চরিত্র পরিবর্তন করতে পারে না।",
    core_meaning_en: "Historical futility of sensational miracles: empirical spectacles do not cure ingrained cognitive arrogance or moral intransigence.",
    meta_bn: "Historical Futility of Sensational Miracles",
    meta_en: "Historical Futility of Sensational Miracles",
    lexicon_modern_notes: "মিন ক্বারইয়াতিন আহলাকনাহা (مِّن قَرْيَةٍ أَهْلَكْنَٰهَآ - যে কোনো জনপদ যা আমি ধ্বংস করেছি)।"
  },
  7: {
    modern_translation_bn: "আর তোমার পূর্বেও আমি কেবল এমন মানুষকেই রাসুল হিসেবে প্রেরণ করেছিলাম যাদের কাছে আমি ওহির কোড ও বার্তা পাঠাতাম (وَمَآ أَرْسَلْنَا قَبْلَكَ إِلَّا رِجَالًۭا نُّوحِىٓ إِلَيْهِمْ); সুতরাং যদি তোমরা বাস্তব সত্য না জেনে থাকো তবে পূর্বতন প্রজ্ঞাবান জ্ঞানীদের জিজ্ঞাসা করো (فَسْـَٔلُوٓا۟ أَهْلَ ٱلذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ)!",
    modern_translation_en: "And We never dispatched before you except mortal men whom We inspired with revelatory code (وَمَآ أَرْسَلْنَا قَبْلَكَ إِلَّا رِجَالًۭا نُّوحِىٓ إِلَيْهِمْ); so interrogate the custodians of prior scripture and knowledge if you do not possess verified understanding (فَسْـَٔلُوٓا۟ أَهْلَ ٱلذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ)!",
    core_meaning_bn: "রাসুলদের মানবিক বৈশিষ্ট্য এবং অজ্ঞতায় বিশেষজ্ঞ গবেষকদের দ্বারস্থ হওয়ার বৈজ্ঞানিক পদ্ধতি।",
    core_meaning_en: "Anthropomorphic transmission and peer validation: inquiring from knowledgeable specialists (Ahl al-Dhikr) to verify structural historical continuity.",
    meta_bn: "Human Agency in Revelation and Epistemic Consultation",
    meta_en: "Human Agency in Revelation and Epistemic Consultation",
    lexicon_modern_notes: "নূহী ইলাইহিম (نُّوحِىٓ إِلَيْهِمْ - তাদের প্রতি আমরা তথ্য ও ওহি অবতীর্ণ করতাম)। আহলায যিক্র (أَهْلَ ٱلذِّكْرِ - পূর্ববর্তী ঐশী জ্ঞান ও প্রজ্ঞার অধিকারী সমাজ)।"
  },
  8: {
    modern_translation_bn: "আর আমি তাদেরকে এমন কোনো জৈবিক অবয়ব দান করিনি যা খাদ্য গ্রহণ করে না (وَمَا جَعَلْنَٰهُمْ جَسَدًۭا لَّا يَأْكُلُونَ ٱلطَّعَامَ), আর না তারা পার্থিব জীবনে অবিনশ্বর ও অমর ছিল (وَمَا كَانُوا۟ خَٰلِدِينَ)!",
    modern_translation_en: "Nor did We fashion their physiological bodies to exist without biological nourishment (وَمَا جَعَلْنَٰهُمْ جَسَدًۭا لَّا يَأْكُلُونَ ٱلطَّعَامَ), nor were they immortal entities immune to physical mortality (وَمَا كَانُوا۟ خَٰلِدِينَ)!",
    core_meaning_bn: "রাসুলদের পূর্ণ মানবীয় জৈবিক বৈশিষ্ট্য—বিপাকীয় আহার গ্রহণ এবং পার্থিব নশ্বরতা।",
    core_meaning_en: "Biological mortal embodiment: prophets operate within biological homeostasis, requiring thermodynamic energy input (food) and obeying biological mortality.",
    meta_bn: "Biological Thermodynamics and Physical Mortality of Messengers",
    meta_en: "Biological Thermodynamics and Physical Mortality of Messengers",
    lexicon_modern_notes: "জাসাদান (جَسَدًۭا - শরীর বা দেহাবয়ব)। লা ইয়াকুলূনা ত্বা‘আম (لَّا يَأْكُلُونَ ٱلطَّعَامَ - খাদ্য গ্রহণ করে না)।"
  },
  9: {
    modern_translation_bn: "অতঃপর আমি তাদের প্রদত্ত প্রতিশ্রুতি বাস্তব সত্যে রূপায়িত করলাম (ثُمَّ صَدَقْنَٰهُمُ ٱلْوَعْدَ); ফলে আমি তাদের এবং যাদের চেয়েছিলাম রক্ষা করলাম (فَأَنجَيْنَٰهُمْ وَمَن نَّشَآءُ), আর সীমালঙ্ঘনকারী অপচয়ীদের সমূলে ধ্বংস করে দিলাম (وَأَهْلَكْنَا ٱلْمُسْرِفِينَ)!",
    modern_translation_en: "Then We fulfilled unto them the designated promise in concrete reality (ثُمَّ صَدَقْنَٰهُمُ ٱلْوَعْدَ); so We rescued them alongside whomever We willed (فَأَنجَيْنَٰهُمْ وَمَن نَّشَآءُ), and We liquidated the transgressors who breached equilibrium (وَأَهْلَكْنَا ٱلْمُسْرِفِينَ)!",
    core_meaning_bn: "ঐশী প্রতিশ্রুতির পূর্ণ বাস্তবায়ন: সত্যপন্থীদের নিরাপত্তা ও ভারসাম্য বিনষ্টকারীদের বিনাশ।",
    core_meaning_en: "Systemic covenantal fulfillment: algorithmic preservation of constructive actors and elimination of disruptive transgressors (Musrifin).",
    meta_bn: "Covenantal Fulfillment and Retributive Elimination",
    meta_en: "Covenantal Fulfillment and Retributive Elimination",
    lexicon_modern_notes: "সাদ্বাক্বনাহুমুল ওয়া'দ (صَدَقْنَٰهُمُ ٱلْوَعْدَ - তাদের দেওয়া প্রতিশ্রুতি বাস্তবায়ন করলাম)। আল-মুসরিফীন (ٱلْمُسْرِفِينَ - সীমালঙ্ঘনকারী, ভারসাম্য বিনষ্টকারী)।"
  },
  10: {
    modern_translation_bn: "নিশ্চয়ই আমি তোমাদের প্রতি এমন এক সমন্বিত কিতাব অবতীর্ণ করেছি যাতে রয়েছে তোমাদের আত্মমর্যাদা ও সার্বিক দিকনির্দেশনা (لَقَدْ أَنزَلْنَآ إِلَيْكُمْ كِتَٰبًۭا فِيهِ ذِكْرُكُمْ); তবুও কি তোমরা যৌক্তিক বুদ্ধিবৃত্তিক বিশ্লেষণ প্রয়োগ করবে না (أَفَلَا تَعْقِلُونَ)?",
    modern_translation_en: "We have indeed revealed unto you a comprehensive scripture wherein lies your existential dignity and cognitive guidance (لَقَدْ أَنزَلْنَآ إِلَيْكُمْ كِتَٰبًۭا فِيهِ ذِكْرُكُمْ); will you not then utilize rational analytical cognition (أَفَلَا تَعْقِلُونَ)?",
    core_meaning_bn: "কোরআনের অন্তর্নিহিত মর্যাদা ও প্রজ্ঞা উপলব্ধি করতে বুদ্ধিবৃত্তিক বিচার-বিশ্লেষণের তাগিদ।",
    core_meaning_en: "Human existential realization: scripture provides cognitive self-actualization; humanity is exhorted to exercise rational intellect (Afala ta'qilun).",
    meta_bn: "Scriptural Realization and Analytical Intellect",
    meta_en: "Scriptural Realization and Analytical Intellect",
    lexicon_modern_notes: "ফীহি যিক্রুকুম (فِيهِ ذِكْرُكُمْ - যার মাঝে তোমাদের স্মরণ, সম্মান ও আত্মমর্যাদা বিদ্যমান)। আফালা তা'ক্বিলূন (أَفَلَا تَعْقِلُونَ - তোমরা কি আকল বা বিবেক খাটাবে না)।"
  },
  11: {
    modern_translation_bn: "আর কত অত্যাচারী নিপীড়ক মানববসতিকে আমি সমূলে ধ্বংস ও চূর্ণবিচূর্ণ করে দিয়েছি (وَكَمْ قَصَمْنَا مِن قَرْيَةٍۢ كَانَتْ ظَالِمَةًۭ), এবং তাদের ধ্বংসের পর অন্য এক মানবসমাজকে গড়ে তুলেছি (وَأَنشَأْنَا بَعْدَهَا قَوْمًا ءَاخَرِينَ)!",
    modern_translation_en: "And how many an oppressive, exploitative civilization have We fractured and shattered into non-existence (وَكَمْ قَصَمْنَا مِن قَرْيَةٍۢ كَانَتْ ظَالِمَةًۭ), and engineered after them another human generation (وَأَنشَأْنَا بَعْدَهَا قَوْمًا ءَاخَرِينَ)!",
    core_meaning_bn: "অত্যাচারী সমাজব্যবস্থার ঐতিহাসিক পতন এবং নতুন মানবপ্রজন্মের প্রতিস্থাপন।",
    core_meaning_en: "Societal collapse and civilizational succession: oppressive structural regimes undergo catastrophic fractures, succeeded by new sociological groups.",
    meta_bn: "Civilizational Fracture and Demographic Succession",
    meta_en: "Civilizational Fracture and Demographic Succession",
    lexicon_modern_notes: "ক্বাসামনা (قَصَمْنَا - আমরা গুঁড়িয়ে দিলাম, সমূলে ভেঙে চুরমার করলাম)। আনশা'না (وَأَنشَأْنَا - আমরা নতুন সৃষ্টি ও প্রস্ফুটিত করলাম)।"
  },
  12: {
    modern_translation_bn: "অতঃপর যখনই তারা আমার কঠোর বিচার ও শাস্তির তীব্র সংকেত উপলব্ধি করল, তখনই তারা সেখান থেকে দিগ্বিদিক জ্ঞানশূন্য হয়ে পলায়ন করতে শুরু করল (فَلَمَّآ أَحَسُّوا۟ بَأْسَنَآ إِذَا هُم مِّنْهَا يَرْكُضُونَ)!",
    modern_translation_en: "And as soon as their sensory faculties registered the onset of Our cataclysmic power, behold, they began frantically fleeing from it at terminal speed (فَلَمَّآ أَحَسُّوا۟ بَأْسَنَآ إِذَا هُم مِّنْهَا يَرْكُضُونَ)!",
    core_meaning_bn: "ঐশী শাস্তির আগমনে পাপাচারীদের তাৎক্ষণিক পলায়নপর আতঙ্ক ও নৈরাশ্য।",
    core_meaning_en: "Catastrophic panic and flight response: sensory registration of impending collapse triggers involuntary survival frenzy.",
    meta_bn: "Catastrophic Sensory Panic and Survival Flight",
    meta_en: "Catastrophic Sensory Panic and Survival Flight",
    lexicon_modern_notes: "আহ্বাচ্ছূ বা'সানা (أَحَسُّوا۟ بَأْسَنَآ - আমাদের কঠোর শক্তি ও দণ্ড অনুভব করল)। ইয়ারকুদূন (يَرْكُضُونَ - দ্রুতগতিতে দৌড়ে পালাচ্ছে)।"
  },
  13: {
    modern_translation_bn: "তাদের উদ্দেশ্য করে বলা হলো: ‘পালাবে না! ফিরে এসো তোমাদের সেই আরামদায়ক ভোগ-বিলাস এবং বাসস্থানের দিকে, যাতে তোমাদের দায়বদ্ধতা সম্পর্কে জিজ্ঞাসাবাদ করা যায় (لَا تَرْكُضُوا۟ وَٱرْجِعُوٓا۟ إِلَىٰ مَآ أُتْرِفْتُمْ فِيهِ وَمَسَٰكِنِكُمْ لَعَلَّكُمْ تُسْـَٔلُونَ)!’",
    modern_translation_en: "It was proclaimed unto them: 'Do not flee! Return to the opulence in which you indulged yourselves and to your elaborate dwellings, so that your accountability may be interrogated (لَا تَرْكُضُوا۟ وَٱرْجِعُوٓا۟ إِلَىٰ مَآ أُتْرِفْتُمْ فِيهِ وَمَسَٰكِنِكُمْ لَعَلَّكُمْ تُسْـَٔلُونَ)!''",
    core_meaning_bn: "পলায়ন বন্ধ করে ভোগবিলাসী জীবনের অবিচারের মুখোমুখি হওয়ার কড়া নির্দেশ।",
    core_meaning_en: "Ironic judicial summons: confronting corrupt elites with the fragile luxury that blinded them to moral responsibility.",
    meta_bn: "Judicial Summons and Elite Accountability",
    meta_en: "Judicial Summons and Elite Accountability",
    lexicon_modern_notes: "লা তারকুদূ (لَا تَرْكُضُوا۟ - পালিয়ে দৌড়াদৌড়ি করো না)। উত্রিফতুম ফীহি (أُتْرِفْتُمْ فِيهِ - যাতে তোমরা সীমাহীন বিলাসবহুল জীবন পেয়েছিলে)।"
  },
  14: {
    modern_translation_bn: "তারা বিলাপ করে উঠল: ‘হায় আমাদের দুর্ভাগ্য! নিঃসন্দেহে আমরা নিজেরাই চরম অবিচারকারী ও সীমালঙ্ঘনকারী ছিলাম (قَالُوا۟ يَٰوَيْلَنَآ إِنَّا كُنَّا ظَٰلِمِينَ)!’",
    modern_translation_en: "They lamented in despair: 'Woe unto us! Indeed, we were systemic oppressors and transgressors (قَالُوا۟ يَٰوَيْلَنَآ إِنَّا كُنَّا ظَٰلِمِينَ)!''",
    core_meaning_bn: "চূড়ান্ত বিপর্যয়ের মুখে নিজেদের অবিচার ও পাপের অনিবার্য স্বীকারোক্তি।",
    core_meaning_en: "Belated admission of culpability: irreversible realization of personal and systemic injustice under catastrophic judgment.",
    meta_bn: "Belated Admission of Systemic Culpability",
    meta_en: "Belated Admission of Systemic Culpability",
    lexicon_modern_notes: "ইয়া ওয়াইলানা (يَٰوَيْلَنَآ - হায় আমাদের চরম বিপর্যয় ও দুর্ভাগ্য)। যালিমীন (ظَٰلِمِينَ - সত্য ও ন্যায়ের ওপর আঘাতকারী)।"
  },
  15: {
    modern_translation_bn: "তাদের এই আর্তনাদ ও হাহাকার অব্যাহত রইল—যতক্ষণ না আমি তাদেরকে কর্তিত শস্যক্ষেতের মতো স্তূপীকৃত এবং নির্বাপিত ছাইয়ের মতো নিশ্চিহ্ন করে দিলাম (فَمَا زَالَت تِّلْكَ دَعْوَىٰهُمْ حَتَّىٰ جَعَلْنَٰهُمْ حَصِيدًا خَٰمِدِينَ)!",
    modern_translation_en: "And that agonizing cry of theirs did not cease until We rendered them as completely reaped harvest and extinguished embers devoid of energy (فَمَا زَالَت تِّلْكَ دَعْوَىٰهُمْ حَتَّىٰ جَعَلْنَٰهُمْ حَصِيدًا خَٰمِدِينَ)!",
    core_meaning_bn: "আর্তনাদের সমাপ্তি এবং কর্তিত ফসলের মতো সমগ্র জাতির সম্পূর্ণ নিস্তব্ধ হয়ে যাওয়া।",
    core_meaning_en: "Thermodynamic cessation: total kinetic and metabolic shutdown, reducing a bustling civilization to silent mown stubble and cold ash.",
    meta_bn: "Thermodynamic Cessation and Societal Extinction",
    meta_en: "Thermodynamic Cessation and Societal Extinction",
    lexicon_modern_notes: "হাসীদান খামিদ্বীন (حَصِيدًا خَٰمِدِينَ - কর্তিত ফসল এবং নিভে যাওয়া আগুন/প্রাণহীন অবস্থা)।"
  },
  16: {
    modern_translation_bn: "আর আমি এই মহাকাশ, পৃথিবী এবং এদের অন্তর্বর্তী কোনো সৃষ্টিকেই নিষ্ফল খেলনা বা উদ্দেশ্যহীন ক্রীড়াস্বরূপ সৃষ্টি করিনি (وَمَا خَلَقْنَا ٱلسَّمَآءَ وَٱلْأَرْضَ وَمَا بَيْنَهُمَا لَٰعِبِينَ)!",
    modern_translation_en: "And We created not the celestial heavens, the earth, and whatever exists between them in purposeless play or arbitrary diversion (وَمَا خَلَقْنَا ٱلسَّمَآءَ وَٱلْأَرْضَ وَمَا بَيْنَهُمَا لَٰعِبِينَ)!",
    core_meaning_bn: "মহাবিশ্বের সৃষ্টি কোনো ক্রীড়া বা অর্থহীন ঘটনা নয়—বরং সুনির্দিষ্ট টেলিওলজিক্যাল লক্ষ্য ও ভারসাম্যে প্রতিষ্ঠিত।",
    core_meaning_en: "Cosmic teleological purpose: universal existence is governed by rigorous, intentional constants rather than random play or nihilistic diversion.",
    meta_bn: "Cosmic Teleological Intent and Universal Laws",
    meta_en: "Cosmic Teleological Intent and Universal Laws",
    lexicon_modern_notes: "লা'ইবীন (لَٰعِبِينَ - খেলনাস্বরূপ, অহেতুক বা উদ্দেশ্যহীন খেলাচ্ছলে)।"
  },
  17: {
    modern_translation_bn: "আমি যদি কোনো সাময়িক বিনোদন বা খেলাধুলা গ্রহণ করতেই চাইতাম, তবে তা আমি আমার আপন মহিমান্বিত স্তর থেকেই করতে পারতাম—যদি সত্যিই আমার তেমন কিছু করার উদ্দেশ্য থাকত (لَوْ أَرَدْنَآ أَن نَّتَّخِذَ لَهْوًۭا لَّٱتَّخَذْنَٰهُ مِن لَّدُنَّآ إِن كُنَّا فَٰعِلِينَ)!",
    modern_translation_en: "Had We intended to adopt a frivolous diversion, We could certainly have adopted it from Our transcendent presence—if We were ever to act in such a manner (لَوْ أَرَدْنَآ أَن نَّتَّخِذَ لَهْوًۭا لَّٱتَّخَذْنَٰهُ مِن لَّدُنَّآ إِن كُنَّا فَٰعِلِينَ)!",
    core_meaning_bn: "আল্লাহর পরম আত্মপর্যাপ্ততা এবং বিনোদন বা খেলনার মুখাপেক্ষিতা থেকে তাঁর পরম পবিত্রতা।",
    core_meaning_en: "Self-sufficiency of the Absolute: transcendental autonomy precludes trivial diversions, refuting anthropomorphic mythological projections.",
    meta_bn: "Transcendental Autonomy and Absolute Self-Sufficiency",
    meta_en: "Transcendental Autonomy and Absolute Self-Sufficiency",
    lexicon_modern_notes: "লাহওয়া (لَهْوًۭا - খেলা, খেলনা, অর্থহীন কৌতুক)। মিন লাদুন্না (مِن لَّدُنَّآ - আমাদের নিজস্ব সান্নিধ্য থেকে)।"
  },
  19: {
    modern_translation_bn: "আর আকাশমণ্ডলী ও পৃথিবীতে যা কিছু রয়েছে সবই তাঁর সার্বভৌম মালিকানাধীন (وَلَهُۥ مَن فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ); আর যারা তাঁর নৈকট্যে নিয়োজিত রয়েছে, তারা অহংকারের বশবর্তী হয়ে তাঁর আনুগত্য থেকে বিরত থাকে না এবং কখনো অবসাদগ্রস্ত বা ক্লান্ত হয় না (وَٱلَّذِينَ عِندَهُۥ لَا يَسْتَكْبِرُونَ عَنْ عِبَادَتِهِۦ وَلَا يَسْتَحْسِرُونَ)!",
    modern_translation_en: "To Him belongs sovereign ownership of everything throughout the cosmos and the earth (وَلَهُۥ مَن فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ); and those proximate to His command are neither deterred by arrogance from His devotion, nor do they ever experience fatigue or energetic depletion (وَٱلَّذِينَ عِندَهُۥ لَا يَسْتَكْبِرُونَ عَنْ عِبَادَتِهِۦ وَلَا يَسْتَحْسِرُونَ)!",
    core_meaning_bn: "মহাজাগতিক সার্বভৌমত্ব এবং ক্লান্তিহীন ফেরেশতাকুলের নিরবচ্ছিন্ন ঐশী আনুগত্য।",
    core_meaning_en: "Universal cosmic sovereignty and non-entropic servitude: high-order entities maintain perpetual systemic allegiance without fatigue.",
    meta_bn: "Cosmic Sovereignty and Inexhaustible Obedience",
    meta_en: "Cosmic Sovereignty and Inexhaustible Obedience",
    lexicon_modern_notes: "লা ইয়াসতাহসিরূন (وَلَا يَسْتَحْسِرُونَ - ক্লান্তি বা আগ্রহহীনতা অনুভব করে না)।"
  },
  20: {
    modern_translation_bn: "তারা দিবারাত্রির প্রতিটি চক্রে তাঁর মহিমা ও পরম পবিত্রতা ঘোষণা করতে থাকে—তাতে তারা কোনো শৈথিল্য বা বিরতি দেখায় না (يُسَبِّحُونَ ٱلَّيْلَ وَٱلنَّهَارَ لَا يَفْتُرُونَ)!",
    modern_translation_en: "They celebrate His infinite transcendent perfection uninterruptedly through night and day, never slackening nor ceasing their harmonic resonance (يُسَبِّحُونَ ٱلَّيْلَ وَٱلنَّهَارَ لَا يَفْتُرُونَ)!",
    core_meaning_bn: "দিবারাত্রির নিরবচ্ছিন্ন ধারাবাহিকতায় পরম করুণাময়ের সার্বক্ষণিক মহিমাকীর্তন।",
    core_meaning_en: "Continuous harmonic resonance: perpetual cosmic glorification operating across all temporal diurnal cycles without attenuation (La yafturun).",
    meta_bn: "Continuous Cosmic Harmonic Resonance",
    meta_en: "Continuous Cosmic Harmonic Resonance",
    lexicon_modern_notes: "লা ইয়াফতুরূন (لَا يَفْتُرُونَ - ক্লান্তি প্রকাশ করে না, কখনো ক্ষান্ত বা শিথিল হয় না)।"
  },
  21: {
    modern_translation_bn: "নাকি তারা মৃত্তিকা ও পার্থিব বস্তু থেকে এমন সব উপাস্য গ্রহণ করেছে, যারা মৃত সত্তাকে পুনরায় জীবিত ও পুনরুত্থিত করতে সক্ষম (أَمِ ٱتَّخَذُوٓا۟ ءَالِهَةًۭ مِّنَ ٱلْأَرْضِ هُمْ يُنشِرُونَ)?",
    modern_translation_en: "Or have they adopted deities manufactured from terrestrial minerals who possess the power to resurrect the dead into conscious life (أَمِ ٱتَّخَذُوٓا۟ ءَالِهَةًۭ مِّنَ ٱلْأَرْضِ هُمْ يُنشِرُونَ)?",
    core_meaning_bn: "মৃত্তিকানির্মিত কল্পিত দেবদেবীর প্রাণসঞ্চার ও পুনরুত্থান ঘটানোর সম্পূর্ণ অক্ষমতা।",
    core_meaning_en: "Impotence of terrestrial idols: inanimate minerals cannot animate dead organic matter or execute resurrection.",
    meta_bn: "Ontological Impotence of Terrestrial Idols",
    meta_en: "Ontological Impotence of Terrestrial Idols",
    lexicon_modern_notes: "হুম ইউনশিরূন (هُمْ يُنشِرُونَ - তারা পুনরুজ্জীবিত করতে পারে)।"
  },
  23: {
    modern_translation_bn: "তিনি তাঁর সার্বভৌম মহাজাগতিক কর্মপরিকল্পনায় যা কার্যকর করেন সে বিষয়ে কারো কাছে জবাবদিহি করতে বাধ্য নন (لَا يُسْـَٔلُ عَمَّا يَفْعَلُ), পক্ষান্তরে তারাই তাদের যাবতীয় কর্মের জন্য জবাবদিহি করতে দায়বদ্ধ (وَهُمْ يُسْـَٔلُونَ)!",
    modern_translation_en: "He is not subject to systemic interrogation concerning what He enacts (لَا يُسْـَٔلُ عَمَّا يَفْعَلُ), whereas they themselves will be stringently interrogated for their deeds (وَهُمْ يُسْـَٔلُونَ)!",
    core_meaning_bn: "স্রষ্টার নিরঙ্কুশ প্রজ্ঞা ও সার্বভৌমত্ব বনাম সৃষ্টজীবের অবশ্যম্ভাবী নৈতিক জবাবদিহিতা।",
    core_meaning_en: "Asymmetric accountability: the Supreme Sovereign operates above external questioning, while all created agents bear strict moral and operational accountability.",
    meta_bn: "Asymmetric Ontological Accountability",
    meta_en: "Asymmetric Ontological Accountability",
    lexicon_modern_notes: "লা ইউস'আলু (لَا يُسْـَٔلُ - তাঁকে জবাবদিহির মুখোমুখি করা যায় না)। ওয়াহুম ইউস'আলূন (وَهُمْ يُسْـَٔلُونَ - অথচ তাদের জিজ্ঞাসা করা হবে)।"
  },
  25: {
    modern_translation_bn: "আর তোমার পূর্বে আমি এমন কোনো রাসুলই প্রেরণ করিনি যার কাছে এই সত্যের ওহি প্রেরণ করিনি যে: ‘আমি ছাড়া কোনো সত্য ইলাহ ও সার্বভৌম উপাস্য নেই (أَنَّهُۥ لَآ إِلَٰهَ إِلَّآ أَنَا۠); অতএব তোমরা কেবল আমারই আনুগত্য ও এবাদত করো (فَٱعْبُدُونِ)’!",
    modern_translation_en: "And We never dispatched any messenger prior to you except that We revealed unto him the foundational axiom: 'There is no absolute deity worthy of worship except Me (أَنَّهُۥ لَآ إِلَٰهَ إِلَّآ أَنَا۠); therefore, devote your worship exclusively to Me (فَٱعْبُدُونِ)!'",
    core_meaning_bn: "সকল নবীদের মূল বার্তার অভিন্নতা: একত্ববাদ বা তাওহিদের সার্বভৌম সত্য।",
    core_meaning_en: "Universal axiom of Tawhid: the invariant foundational core revealed to every historical prophet across human eras.",
    meta_bn: "The Invariant Monotheistic Axiom across Prophetic Eras",
    meta_en: "The Invariant Monotheistic Axiom across Prophetic Eras",
    lexicon_modern_notes: "লা ইলাহা ইল্লা আনা (لَآ إِلَٰهَ إِلَّآ أَنَا۠ - আমি ছাড়া কোনো সার্বভৌম উপাস্য নেই)। ফা'বুদূন (فَٱعْبُدُونِ - অতএব তোমরা আমারই এবাদত করো)।"
  },
  26: {
    modern_translation_bn: "আর তারা দাবি করে: ‘পরম করুণাময় সত্তা সন্তান গ্রহণ করেছেন’—তিনি এই অপবাদ থেকে মহা পবিত্র ও অনন্ত উন্নত (سُبْحَٰنَهُۥ); বরং তারা হলো তাঁর অত্যন্ত সম্মানিত ও মর্যাদাবান দাস (بَلْ عِبَادٌۭ مُّكْرَمُونَ)!",
    modern_translation_en: "And they fabricate: 'The Infinitely Merciful has begotten offspring'—limitless is He in transcendent perfection above such notions (سُبْحَٰنَهُۥ); nay, they are but honored, noble servants (بَلْ عِبَادٌۭ مُّكْرَمُونَ)!",
    core_meaning_bn: "আল্লাহর জৈবিক সন্তান থাকার ভিত্তিহীন দাবি খণ্ডন এবং ফেরেশতাদের সম্মানিত বান্দা হিসেবে মর্যাদা ঘোষণা।",
    core_meaning_en: "Refutation of biological anthropomorphism: the Creator is transcendent above reproduction; elevated entities (angels) are honored functionaries.",
    meta_bn: "Refutation of Biological Anthropomorphism",
    meta_en: "Refutation of Biological Anthropomorphism",
    lexicon_modern_notes: "সুবহানাহু (سُبْحَٰنَهُۥ - তিনি পরম পবিত্র ও নিষ্কলুষ)। 'ইবাদুম মুকরামূন (عِبَادٌۭ مُّكْرَمُونَ - সম্মানিত ও সম্মানিত বান্দাগণ)।"
  },
  27: {
    modern_translation_bn: "তারা তাঁর নির্দেশ ও কথার পূর্বে নিজেরা কোনো কথা আগ বাড়িয়ে বলে না (لَا يَسْبِقُونَهُۥ بِٱلْقَوْلِ), আর তারা সর্বদা কেবল তাঁর সুনির্দিষ্ট নির্দেশক্রমেই কার্যকর ভূমিকা পালন করে (وَهُم بِأَمْرِهِۦ يَعْمَلُونَ)!",
    modern_translation_en: "They never preempt Him in speech or decree (لَا يَسْبِقُونَهُۥ بِٱلْقَوْلِ), and they execute strictly in accordance with His sovereign command (وَهُم بِأَمْرِهِۦ يَعْمَلُونَ)!",
    core_meaning_bn: "ঐশী নির্দেশনায় পরম শৃঙ্খলা: ফেরেশতাদের নিজস্ব কোনো স্বেচ্ছাচার নেই, কেবল নির্দেশ পালন।",
    core_meaning_en: "Algorithmic obedience: divine functionaries execute instructions with absolute zero deviation, never preempting the Supreme Commander.",
    meta_bn: "Algorithmic Obedience and Zero Deviation",
    meta_en: "Algorithmic Obedience and Zero Deviation",
    lexicon_modern_notes: "লা ইয়াসবিকূনাহু বিল ক্বাওল (لَا يَسْبِقُونَهُۥ بِٱلْقَوْلِ - তারা কথার ক্ষেত্রে তাঁকে অতিক্রম করে না)। বি'আমরিহী ইয়া'মালূন (بِأَمْرِهِۦ يَعْمَلُونَ - তাঁর আদেশেই কাজ করে)।"
  },
  28: {
    modern_translation_bn: "তিনি তাদের অতীত, বর্তমান ও ভবিষ্যতের সমস্ত অবস্থা পরম নিখুঁততায় অবগত (يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ); আর তারা তাঁর অনুমোদনপ্রাপ্ত ব্যতীত কারো জন্য কোনো সুপারিশ করতে পারে না (وَلَا يَشْفَعُونَ إِلَّا لِمَنِ ٱرْتَضَىٰ), এবং তারা তাঁর মহিমা ও ভব্যতার গভীর শ্রদ্ধায় সতর্ক ও কম্পিত থাকে (وَهُم مِّنْ خَشْيَتِهِۦ مُشْفِقُونَ)!",
    modern_translation_en: "He encompasses with total omniscience whatever lies before them and whatever is behind them (يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ); and they can never intercede except on behalf of one with whom He is well-pleased (وَلَا يَشْفَعُونَ إِلَّا لِمَنِ ٱرْتَضَىٰ), while they tremble in deep awe of His majesty (وَهُم مِّنْ خَشْيَتِهِۦ مُشْفِقُونَ)!",
    core_meaning_bn: "আল্লাহর সর্বব্যাপী জ্ঞানের নিয়ন্ত্রণাধীনে সুপারিশের সীমাবদ্ধতা এবং ফেরেশতাদের গভীর বিনয়।",
    core_meaning_en: "Epistemic surveillance of intercession: advocacy is strictly conditionally approved by God, accompanied by systemic awe.",
    meta_bn: "Controlled Intercession and Reverential Awe",
    meta_en: "Controlled Intercession and Reverential Awe",
    lexicon_modern_notes: "লা ইয়াশফা'উনা ইল্লা লিমানিরতাদ্বা (وَلَا يَشْفَعُونَ إِلَّا لِمَنِ ٱرْتَضَىٰ - তাঁর সন্তুষ্টিপ্রাপ্ত ব্যক্তি ব্যতীত তারা কারও জন্য সুপারিশ করে না)।"
  },
  31: {
    modern_translation_bn: "আর আমি ভূত্বকের ভেতরে সুদৃঢ় টেকটোনিক নোঙরসদৃশ পর্বতমালা স্থাপন করেছি—যাতে পৃথিবী এদের নিয়ে ভারসাম্যহীনভাবে কেঁপে না ওঠে (وَجَعَلْنَا فِى ٱلْأَرْضِ رَوَٰسِىَ أَن تَمِيدَ بِهِمْ); আর তার মধ্যে প্রশস্ত উন্মুক্ত উপত্যকা ও গিরিপথ তৈরি করেছি, যাতে তারা নির্ভুল পথনির্দেশ পেতে পারে (وَجَعَلْنَا فِيهَا فِجَاجًۭا سُبُلًۭا لَّعَلَّهُمْ يَهْتَدُونَ)!",
    modern_translation_en: "And We anchored within the earth firmly rooted tectonic mountains, lest it should tilt or shake with them in violent instability (وَجَعَلْنَا فِى ٱلْأَرْضِ رَوَٰسِىَ أَن تَمِيدَ بِهِمْ); and We engineered therein wide mountain passes as natural highways that they might navigate safely (وَجَعَلْنَا فِيهَا فِجَاجًۭا سُبُلًۭا لَّعَلَّهُمْ يَهْتَدُونَ)!",
    core_meaning_bn: "ভূত্বকের আইসোস্ট্যাটিক ভারসাম্য রক্ষায় পর্বতের ভূমিকা এবং চলাচলের জন্য গিরিপথ নির্মাণ।",
    core_meaning_en: "Isostatic crustal stabilization: mountain roots (Rawasiya) dampen tectonic oscillations and prevent rotational wobbling, complemented by navigable mountain passes.",
    meta_bn: "Isostatic Crustal Stabilization and Topographical Corridors",
    meta_en: "Isostatic Crustal Stabilization and Topographical Corridors",
    lexicon_modern_notes: "রাওয়াসিয়া আন তামীদা বিহিম (رَوَٰسِىَ أَن تَمِيدَ بِهِمْ - সুদৃঢ় পর্বত যেন তাদের নিয়ে হেলে বা কেঁপে না যায় / আইসোস্ট্যাটিক ব্যালেন্স)। ফিজাজান সুবুলা (فِجَاجًۭا سُبُلًۭا - প্রশস্ত গিরিপথ ও চলার পথ)।"
  },
  33: {
    modern_translation_bn: "আর তিনিই সৃষ্টি করেছেন রাত্রি ও দিবস এবং সূর্য ও চন্দ্র—প্রত্যেক মহাজাগতিক বস্তুই স্ব-স্ব মহাকর্ষীয় কক্ষপথে সুষম ছন্দে সন্তরণ করছে (وَهُوَ ٱلَّذِى خَلَقَ ٱلَّيْلَ وَٱلنَّهَارَ وَٱلشَّمْسَ وَٱلْقَمَرَ كُلٌّۭ فِى فَلَكٍۢ يَسْبَحُونَ)!",
    modern_translation_en: "And it is He who engineered the diurnal cycle of night and day, and the sun and the moon—each heavenly body gliding smoothly within its defined gravitational orbital path (وَهُوَ ٱلَّذِى خَلَقَ ٱلَّيْلَ وَٱلنَّهَارَ وَٱلشَّمْسَ وَٱلْقَمَرَ كُلٌّۭ فِى فَلَكٍۢ يَسْبَحُونَ)!",
    core_meaning_bn: "কক্ষপথীয় বলবিদ্যায় সূর্য ও চন্দ্রের মহাকাশে সন্তরণরত সুনির্দিষ্ট গতি।",
    core_meaning_en: "Celestial orbital mechanics: diurnal cycles and celestial bodies (Sun and Moon) traversing curved spacetime trajectories in fluid gravitational equilibrium (Kullun fee falakin yasbahoon).",
    meta_bn: "Celestial Orbital Mechanics and Gravitational Gliding",
    meta_en: "Celestial Orbital Mechanics and Gravitational Gliding",
    lexicon_modern_notes: "কুল্লুন ফী ফালাকিন ইয়াসবাহূন (كُلٌّۭ فِى فَلَكٍۢ يَسْبَحُونَ - প্রত্যেকেই কক্ষপথে সাঁতার কাটার ন্যায় আবর্তন করছে)।"
  },
  34: {
    modern_translation_bn: "আর তোমার পূর্বেও আমি কোনো মানবজৈবিক সত্তাকে পার্থিব অমরত্ব প্রদান করিনি (وَمَا جَعَلْنَا لِبَشَرٍۢ مِّن قَبْلِكَ ٱلْخُلْدَ); অতএব তুমি যদি জৈবিকভাবে মৃত্যুবরণ করো, তবে কি তারা নিজেরা অবিনশ্বর হয়ে টিকে থাকবে (أَفَإِي۟ن مِّتَّ فَهُمُ ٱلْخَٰلِدُونَ)?",
    modern_translation_en: "And We never granted biological eternity or terrestrial immortality to any human before you (وَمَا جَعَلْنَا لِبَشَرٍۢ مِّن قَبْلِكَ ٱلْخُلْدَ); so if you undergo biological death, could they expect to be immortal (أَفَإِي۟ن مِّتَّ فَهُمُ ٱلْخَٰلِدُونَ)?",
    core_meaning_bn: "মানবজীবনের অনিবার্য জৈবিক নশ্বরতা—কোনো মানুষের জন্যই পার্থিব অমরত্ব নেই।",
    core_meaning_en: "Biological mortality as an invariant law: human cellular architecture is finite; no mortal possesses terrestrial immortality (Al-Khuld).",
    meta_bn: "Biological Mortality and Universal Cellular Limit",
    meta_en: "Biological Mortality and Universal Cellular Limit",
    lexicon_modern_notes: "আল-খুল্দ (ٱلْخُلْدَ - চিরন্তন স্থায়িত্ব বা অবিনশ্বরতা)। ফাহুমুল খালিদূন (فَهُمُ ٱلْخَٰلِدُونَ - তবে কি তারা অনন্তকাল বেঁচে থাকবে)।"
  },
  35: {
    modern_translation_bn: "প্রতিটি সচেতন আত্মাই মৃত্যুর স্বাদ আস্বাদন করবে (كُلُّ نَفْسٍۢ ذَآئِقَةُ ٱلْمَوْتِ); আর আমি তোমাদের ভালো ও মন্দ উভয়বিধ প্রতিকূলতা ও অনুকূলতা দিয়ে পরীক্ষা করে থাকি (وَنَبْلُوكُم بِٱلشَّرِّ وَٱلْخَيْرِ فِتْنَةًۭ); এবং অবশেষে আমাদেরই দিকে তোমাদের সবাইকে ফিরিয়ে আনা হবে (وَإِلَيْنَا تُرْجَعُونَ)!",
    modern_translation_en: "Every conscious soul shall experience the taste of biological death (كُلُّ نَفْسٍۢ ذَآئِقَةُ ٱلْمَوْتِ); and We test you through adversity and prosperity as a systemic diagnostic trial (وَنَبْلُوكُم بِٱلشَّرِّ وَٱلْخَيْرِ فِتْنَةًۭ); and ultimately unto Us will you all be returned (وَإِلَيْنَا تُرْجَعُونَ)!",
    core_meaning_bn: "মৃত্যুর সার্বজনীনতা এবং ভালো ও মন্দের মাধ্যমে জীবনের সার্বক্ষণিক মনস্তাত্ত্বিক ও নৈতিক পরীক্ষা।",
    core_meaning_en: "Universal mortality and dual-variable testing: life evaluates moral responses across axes of prosperity and adversity before transcendent convergence.",
    meta_bn: "Universal Consciousness Mortality and Dual-Variable Trial",
    meta_en: "Universal Consciousness Mortality and Dual-Variable Trial",
    lexicon_modern_notes: "কুল্লু নাফসিন জায়িক্বাতুল মাওত (كُلُّ نَفْسٍۢ ذَآئِقَةُ ٱلْمَوْتِ - প্রতিটি সচেতন প্রাণী মৃত্যুর স্বাদ গ্রহণ করবে)। বিশ-শাররি ওয়াল-খাইরি ফিতনাহ (بِٱلشَّرِّ وَٱلْخَيْرِ فِتْنَةًۭ - ভালো ও মন্দ দিয়ে মনস্তাত্ত্বিক পরীক্ষা)।"
  },
  38: {
    modern_translation_bn: "আর তারা ব্যঙ্গ করে বলে: ‘তোমরা যদি সত্যবাদী হয়ে থাকো তবে বলো, এই প্রতিশ্রুত পুনরুত্থান ও মহাবিপদ কখন বাস্তবায়িত হবে (وَيَقُولُونَ مَتَىٰ هَٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَٰدِقِينَ)?’",
    modern_translation_en: "And they demand sarcastically: 'When will this promised catastrophic reckoning materialize, if you are indeed truthful (وَيَقُولُونَ مَتَىٰ هَٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَٰدِقِينَ)?'",
    core_meaning_bn: "পুনরুত্থানের সময়রেখা নিয়ে কাফেরদের উপহাসমূলক জিজ্ঞাসা।",
    core_meaning_en: "Cynical temporal skepticism: demanding deterministic timestamps for cosmic judgment as a mechanism of avoidance.",
    meta_bn: "Cynical Skepticism and Temporal Demands",
    meta_en: "Cynical Skepticism and Temporal Demands",
    lexicon_modern_notes: "মাতা হাজাল ওয়া'দ (مَتَىٰ هَٰذَا ٱلْوَعْدُ - কখন আসবে এই প্রতিশ্রুতি)।"
  },
  39: {
    modern_translation_bn: "যদি সত্যপ্রত্যাখ্যানকারীরা সেই চরম সংকটকালটি আগে থেকেই উপলব্ধি করতে পারত—যখন তারা তাদের মুখমণ্ডল কিংবা পৃষ্ঠদেশ থেকে লেলিহান অগ্নিকুণ্ডকে ঠেকাতে পারবে না (حِينَ لَا يَكُفُّونَ عَن وُجُوهِهِمُ ٱلنَّارَ وَلَا عَن ظُهُورِهِمْ), এবং তাদের কোনো প্রকার সাহায্যকারীও থাকবে না (وَلَا هُمْ يُنصَرُونَ)!",
    modern_translation_en: "If only the deniers recognized the moment when they will be incapable of repelling the intense thermal radiation from their faces or from their backs (حِينَ لَا يَكُفُّونَ عَن وُجُوهِهِمُ ٱلنَّارَ وَلَا عَن ظُهُورِهِمْ), nor will any systemic assistance reach them (وَلَا هُمْ يُنصَرُونَ)!",
    core_meaning_bn: "জাহান্নামের সর্বগ্রাসী তাপীয় বিকিরণের সামনে অবিশ্বাসীদের চূড়ান্ত অসহায়ত্ব।",
    core_meaning_en: "Omnidirectional thermal exposure: total incapacity to shield anterior or posterior surfaces against inescapable radiative collapse.",
    meta_bn: "Omnidirectional Thermal Radiation and Helplessness",
    meta_en: "Omnidirectional Thermal Radiation and Helplessness",
    lexicon_modern_notes: "লা ইয়াকুফ্ফূনা (لَا يَكُفُّونَ - প্রতিহত বা রোধ করতে পারবে না)। আন জুহূরিহিম (عَن ظُهُورِهِمْ - তাদের পিঠ/পশ্চাদ্ভাগ থেকে)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 21 (Part 1).`);

const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/21.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  76: {
    modern_translation_bn: "আর নূহকেও স্মরণ করো, যখন সে ইতিপূর্বে কাতর হয়ে ডেকেছিল (وَنُوحًا إِذْ نَادَىٰ مِن قَبْلُ); ফলে আমি তার প্রার্থনায় সাড়া দিয়েছিলাম এবং তাকে ও তার পরিবারকে মহাবিপর্যয়কারী প্লাবনের মহাসংকট থেকে উদ্ধার করেছিলাম (فَٱسْتَجَبْنَا لَهُۥ فَنَجَّيْنَٰهُ وَأَهْلَهُۥ مِنَ ٱلْكَرْبِ ٱلْعَظِيمِ)!",
    modern_translation_en: "And remember Noah, when he called out beforehand (وَنُوحًا إِذْ نَادَىٰ مِن قَبْلُ); so We answered his supplication and delivered him and his household from the colossal deluge of catastrophic distress (فَٱسْتَجَبْنَا لَهُۥ فَنَجَّيْنَٰهُ وَأَهْلَهُۥ مِنَ ٱلْكَرْبِ ٱلْعَظِيمِ)!",
    core_meaning_bn: "নূহ (আ)-এর ঐতিহাসিক প্রার্থনা এবং মহাপ্রলয় থেকে তাঁর পরিবারের উদ্ধার।",
    core_meaning_en: "Hydro-geological deliverance: divine rescue of Noah and his family from the catastrophic mega-flood (Al-Karb al-'Azeem).",
    meta_bn: "Hydro-Geological Deliverance of Noah",
    meta_en: "Hydro-Geological Deliverance of Noah",
    lexicon_modern_notes: "আল-কার্বিল ‘আযীম (ٱلْكَرْبِ ٱلْعَظِيمِ - মহা প্লাবন, চরম শ্বাসরুদ্ধকর মহাবিপর্যয়)।"
  },
  77: {
    modern_translation_bn: "আর আমি তাকে সেই জাতির বিরুদ্ধে চূড়ান্ত সহায়তা দান করেছিলাম, যারা আমার মহাজাগতিক নিদর্শনসমূহকে অস্বীকার করেছিল (وَنَصَرْنَٰهُ مِنَ ٱلْقَوْمِ ٱلَّذِينَ كَذَّبُوا۟ بِـَٔايَٰتِنَآ); নিশ্চয়ই তারা ছিল এক নিকৃষ্ট ও কলুষিত সম্প্রদায়, ফলে আমি তাদের সবাইকে অথৈ প্লাবনে নিমজ্জিত করে দিয়েছিলাম (إِنَّهُمْ كَانُوا۟ قَوْمَ سَوْءٍۢ فَأَغْرَقْنَٰهُمْ أَجْمَعِينَ)!",
    modern_translation_en: "And We decisively aided him against the population that rejected Our empirical signs (وَنَصَرْنَٰهُ مِنَ ٱلْقَوْمِ ٱلَّذِينَ كَذَّبُوا۟ بِـَٔايَٰتِنَآ); indeed, they had degenerated into a profoundly corrupt society, so We submerged them all entirely in the catastrophic floodwaters (إِنَّهُمْ كَانُوا۟ قَوْمَ سَوْءٍۢ فَأَغْرَقْنَٰهُمْ أَجْمَعِينَ)!",
    core_meaning_bn: "অবাধ্য জাতিকে প্লাবনে ডুবিয়ে দিয়ে সত্যের চূড়ান্ত বিজয় ঘোষণা।",
    core_meaning_en: "Hydrodynamic liquidation: total inundation of the deniers whose moral and systemic corruption led to absolute environmental eradication.",
    meta_bn: "Hydrodynamic Liquidation and Inundation",
    meta_en: "Hydrodynamic Liquidation and Inundation",
    lexicon_modern_notes: "ফা-আগরকনাহুম আজমা‘ঈন (فَأَغْرَقْنَٰهُمْ أَجْمَعِينَ - অতঃপর তাদের সকলকে জলনিমগ্ন করে ধ্বংস করলাম)।"
  },
  78: {
    modern_translation_bn: "আর দাউদ ও সুলাইমানকে স্মরণ করো, যখন তারা উভয়ে একটি কৃষিক্ষেতের বিবাদের বিষয়ে বিচার করছিল—যেখানে রাতের আঁধারে অন্যের মেষপাল ঢুকে ফসল নষ্ট করেছিল (إِذْ يَحْكُمَانِ فِى ٱلْحَرْثِ إِذْ نَفَشَتْ فِيهِ غَنَمُ ٱلْقَوْمِ); আর আমি তাদের বিচারিক প্রক্রিয়া পরম প্রত্যক্ষদর্শী হিসেবে পর্যবেক্ষণ করছিলাম (وَكُنَّا لِحُكْمِهِمْ شَٰهِدِينَ)!",
    modern_translation_en: "And remember David and Solomon, when they adjudicated concerning the agricultural field when the sheep of neighboring people pastured therein unattended by night (إِذْ يَحْكُمَانِ فِى ٱلْحَرْثِ إِذْ نَفَشَتْ فِيهِ غَنَمُ ٱلْقَوْمِ); and We were comprehensive witnesses to their judicial deliberation (وَكُنَّا لِحُكْمِهِمْ شَٰهِدِينَ)!",
    core_meaning_bn: "কৃষি ফসলের ক্ষতিপূরণ বিচারে দাউদ ও সুলাইমান (আ)-এর বিচারিক প্রক্রিয়া।",
    core_meaning_en: "Agrarian legal jurisprudence: adjudicating nocturnal livestock damages to cultivated crops, observing the evolution of restorative justice.",
    meta_bn: "Agrarian Legal Jurisprudence and Restorative Justice",
    meta_en: "Agrarian Legal Jurisprudence and Restorative Justice",
    lexicon_modern_notes: "আল-হারছ (ٱلْحَرْثِ - ফসলি জমি বা শস্যক্ষেত)। নাফাশাত (نَفَشَتْ - রাতে রাখালহীনভাবে ছড়িয়ে পড়ে ফসল নষ্ট করল)।"
  },
  79: {
    modern_translation_bn: "অতঃপর আমি সুলাইমানকে সেই বিষয়ের অধিকতর কার্যকর ও দূরদর্শী সমাধান অনুধাবন করালাম (فَفَهَّمْنَٰهَا سُلَيْمَٰنَ), এবং তাদের উভয়কেই আমি প্রজ্ঞাপূর্ণ বিচারক্ষমতা ও গভীর জ্ঞান দান করেছিলাম (وَكُلًّا ءَاتَيْنَا حُكْمًۭا وَعِلْمًۭا); আর আমি পর্বতমালা ও পাখিকুলকে দাউদের অনুগত করে দিয়েছিলাম, যারা তার সাথে সুর মিলিয়ে পবিত্রতা মহিমান্বিত করত (وَسَخَّرْنَا مَعَ دَاوُۥدَ ٱلْجِبَالَ يُسَبِّحْنَ وَٱلطَّيْرَ); আর এ সকল অপার মহাজাগতিক নিয়ন্ত্রণ আমিই বাস্তবায়নকারী ছিলাম (وَكُنَّا فَٰعِلِينَ)!",
    modern_translation_en: "And We granted Solomon penetrating deeper comprehension of the optimum restorative solution (فَفَهَّمْنَٰهَا سُلَيْمَٰنَ), yet unto both We had conferred judicial authority and empirical wisdom (وَكُلًّا ءَاتَيْنَا حُكْمًۭا وَعِلْمًۭا); and We subjected the mountains and the flocks of birds along with David, resonating in harmonic praise (وَسَخَّرْنَا مَعَ دَاوُۥدَ ٱلْجِبَالَ يُسَبِّحْنَ وَٱلطَّيْرَ); and We were the active orchestrators (وَكُنَّا فَٰعِلِينَ)!",
    core_meaning_bn: "সুলাইমানের উন্নত আইনি সমাধান, পর্বত ও পাখিকুলের সাথে দাউদের শব্দগত রেজোন্যান্স ও তাসবীহ।",
    core_meaning_en: "Harmonic acoustic resonance and judicial equity: subjection of geological formations (mountains) and avian species to synchronize acoustic praise with David, alongside Solomon's superior restorative verdict.",
    meta_bn: "Harmonic Acoustic Resonance and Judicial Optimization",
    meta_en: "Harmonic Acoustic Resonance and Judicial Optimization",
    lexicon_modern_notes: "ফা-ফাহহামনাহা সুলাইমান (فَفَهَّمْنَٰهَا سُلَيْمَٰنَ - অতঃপর আমি সুলাইমানকে এর গভীর মর্ম ও সমাধান বুঝিয়ে দিলাম)। সাখ্খারনা (وَسَخَّرْنَا - অনুগত ও সুবিন্যস্ত করলাম)।"
  },
  80: {
    modern_translation_bn: "আর আমি তাকে তোমাদের জীবন সুরক্ষার জন্য লোহার যুদ্ধবর্ম তৈরির উন্নত ধাতব প্রযুক্তি শিখিয়েছিলাম—যাতে তা তোমাদের পারস্পরিক সংঘাত ও যুদ্ধের আঘাত থেকে রক্ষা করতে পারে (وَعَلَّمْنَٰهُ صَنْعَةَ لَبُوسٍۢ لَّكُمْ لِتُحْصِنَكُم مِّنۢ بَأْسِكُمْ); তবে কি তোমরা এই মহান প্রযুক্তির জন্য কৃতজ্ঞতা প্রকাশ করবে (فَهَلْ أَنتُمْ شَٰكِرُونَ)?",
    modern_translation_en: "And We instructed him in the advanced metallurgical craft of interlocking chainmail armor for your protection, to shield you from the impact of your violent warfare (وَعَلَّمْنَٰهُ صَنْعَةَ لَبُوسٍۢ لَّكُمْ لِتُحْصِنَكُم مِّنۢ بَأْسِكُمْ); will you then offer conscious gratitude for this technology (فَهَلْ أَنتُمْ شَٰكِرُونَ)?",
    core_meaning_bn: "দাউদ (আ)-কে নমনীয় লোহার সাহায্যে দেহরক্ষাকারী ধাতব চেইনমেইল বা যুদ্ধবর্ম তৈরির বিজ্ঞান শিক্ষা।",
    core_meaning_en: "Advanced metallurgical biomechanics: instructing David in manufacturing flexible interlocking ring-mesh armor (Labus) to disperse kinetic impact energy in combat.",
    meta_bn: "Metallurgical Biomechanics and Kinetic Shielding",
    meta_en: "Metallurgical Biomechanics and Kinetic Shielding",
    lexicon_modern_notes: "সান‘আতা লাবূস (صَنْعَةَ لَبُوسٍۢ - ধাতব বর্ম বা পরিধেয় চেইনমেইল তৈরির শিল্প)। লি-তুহসিনাকুম (لِتُحْصِنَكُم - তোমাদের সুরক্ষিত রাখতে)।"
  },
  81: {
    modern_translation_bn: "আর সুলাইমানের জন্য আমি প্রবল পরাক্রান্ত বায়ুপ্রবাহকে বশীভূত করে দিয়েছিলাম, যা তার গতি ও নির্দেশ অনুযায়ী প্রবাহিত হতো সেই ভূখণ্ডের দিকে যাকে আমি বরকতময় সমৃদ্ধি দান করেছি (وَلِسُلَيْمَٰنَ ٱلرِّيحَ عَاصِفَةًۭ تَجْرِى بِأَمْرِهِۦٓ إِلَى ٱلْأَرْضِ ٱلَّتِى بَٰرَكْنَا فِيهَا); আর আমি সর্ব বিষয়ে পরম জ্ঞানবান (وَكُنَّا بِكُلِّ شَىْءٍ عَٰلِمِينَ)!",
    modern_translation_en: "And unto Solomon We subordinated the gale-force atmospheric wind, streaming dynamically according to his strategic command toward the land which We had blessed with abundant resources (وَلِسُلَيْمَٰنَ ٱلرِّيحَ عَاصِفَةًۭ تَجْرِى بِأَمْرِهِۦٓ إِلَى ٱلْأَرْضِ ٱلَّتِى بَٰرَكْنَا فِيهَا); and We possess absolute knowledge over all entities (وَكُنَّا بِكُلِّ شَىْءٍ عَٰلِمِينَ)!",
    core_meaning_bn: "বায়ুপ্রবাহ ও আবহাওয়াজনিত বায়ুগতিবিদ্যার ওপর সুলাইমান (আ)-এর নিয়ন্ত্রণ ও সদ্ব্যবহার।",
    core_meaning_en: "Aero-dynamic atmospheric navigation: subordination of intense directional winds ('Asifah) to transport naval fleets and logistical expeditions to blessed trading hubs.",
    meta_bn: "Atmospheric Aero-Dynamics and Logistical Navigation",
    meta_en: "Atmospheric Aero-Dynamics and Logistical Navigation",
    lexicon_modern_notes: "আর-রীহা ‘আসিফাহ (ٱلرِّيحَ عَاصِفَةًۭ - উত্তাল ও তীব্র ঝড়ো বায়ুপ্রবাহ)। তাজরী বি'আমরিহী (تَجْرِى بِأَمْرِهِۦٓ - তার নির্দেশিত গতিপথে প্রবাহিত হতো)।"
  },
  82: {
    modern_translation_bn: "আর দূরন্ত জ্বিন ও অবাধ্য সত্তাদের মধ্যে কতককে তার অনুগত করেছিলাম যারা তার জন্য গভীর সাগরে ডুবুরির কাজ করত এবং এছাড়া অন্যান্য জটিল নির্মাণকর্ম সম্পন্ন করত (وَمِنَ ٱلشَّيَٰطِينِ مَن يَغُوصُونَ لَهُۥ وَيَعْمَلُونَ عَمَلًۭا دُونَ ذَٰلِكَ); আর আমিই তাদের ওপর পূর্ণ নিয়ন্ত্রণ ও সুরক্ষা বজায় রেখেছিলাম (وَكُنَّا لَهُمْ حَٰفِظِينَ)!",
    modern_translation_en: "And among the rebellious entities (shayatin) were those who executed deep-sea diving operations for him and conducted extensive engineering works besides that (وَمِنَ ٱلشَّيَٰطِينِ مَن يَغُوصُونَ لَهُۥ وَيَعْمَلُونَ عَمَلًۭا دُونَ ذَٰلِكَ); and We were their watchful guardians, enforcing containment and structural order (وَكُنَّا لَهُمْ حَٰفِظِينَ)!",
    core_meaning_bn: "সমুদ্রের গভীর তলদেশ থেকে সম্পদ আহরণে ডুবুরি এবং স্থাপত্য প্রকৌশলে জ্বিনদের পরিচালনা।",
    core_meaning_en: "Underwater marine engineering and subterranean extraction: utilizing powerful submerged operatives for marine deep-diving (Yaghoosoon) and structural construction under divine containment.",
    meta_bn: "Marine Deep-Diving Engineering and Operative Containment",
    meta_en: "Marine Deep-Diving Engineering and Operative Containment",
    lexicon_modern_notes: "ইয়াগূসূনা লাহু (يَغُوصُونَ لَهُۥ - তার জন্য ডুবুরির ন্যায় গভীরে ডুব দিত / মুক্তা ও খনিজ উত্তোলন)। কুন্না লাহুম হাফিজীন (وَكُنَّا لَهُمْ حَٰفِظِينَ - তাদের নিয়ন্ত্রক ও সংরক্ষক ছিলাম)।"
  },
  83: {
    modern_translation_bn: "আর আইয়ুবকে স্মরণ করো, যখন সে তার প্রতিপালককে ব্যাকুল চিত্তে ডেকেছিল: ‘নিশ্চয়ই শারীরিক রোগব্যাধি ও তীব্র ক্লেশ আমাকে স্পর্শ করেছে (أَنِّى مَسَّنِىَ ٱلضُّرُّ), আর আপনি তো সকল দয়ালুর চেয়ে সর্বশ্রেষ্ঠ দয়াময় (وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ)!’",
    modern_translation_en: "And remember Job, when he implored his Sustaining Lord: 'Indeed, severe physiological affliction and distress has touched me (أَنِّى مَسَّنِىَ ٱلضُّرُّ), yet You are the Most Merciful of all who show mercy (وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ)!''",
    core_meaning_bn: "কঠিন শারীরিক ব্যাধির মুখে আইয়ুব (আ)-এর বিনম্র ও মর্যাদাপূর্ণ আরোগ্য প্রার্থনা।",
    core_meaning_en: "Pathological endurance and dignifying supplication: Job approaches biological illness (Durr) with theological humility rather than bitterness, addressing the supreme Healer.",
    meta_bn: "Pathological Resilience and Restorative Supplication",
    meta_en: "Pathological Resilience and Restorative Supplication",
    lexicon_modern_notes: "মাস্সানিয়া দ্বুরর (مَسَّنِىَ ٱلضُّرُّ - আমাকে শারীরিক রোগ ও তীব্র কষ্ট স্পর্শ করেছে)। আরহামুর রাহিমীন (أَرْحَمُ ٱلرَّٰحِمِينَ - সর্বশ্রেষ্ঠ পরম দয়ালু)।"
  },
  84: {
    modern_translation_bn: "অতঃপর আমি তার প্রার্থনায় সাড়া দিলাম এবং তার দেহে যে রোগব্যাধি ও কষ্ট ছিল তা দূর করে সম্পূর্ণ নিরাময় করে দিলাম (فَٱسْتَجَبْنَا لَهُۥ فَكَشَفْنَا مَا بِهِۦ مِن ضُرٍّۢ); আর তাকে তার পরিবার ফিরিয়ে দিলাম এবং তাদের সাথে তাদের মতো আরো অতিরিক্ত প্রাচুর্য দান করলাম—আমার পক্ষ থেকে বিশেষ অনুগ্রহ এবং সকল একনিষ্ঠ উপাসকদের জন্য এক চিরন্তন বাস্তব স্মারকস্বরূপ (وَءَاتَيْنَٰهُ أَهْلَهُۥ وَمِثْلَهُم مَّعَهُمْ رَحْمَةًۭ مِّنْ عِندِنَا وَذِكْرَىٰ لِلْعَٰبِدِينَ)!",
    modern_translation_en: "So We responded unto him and completely alleviated whatever physiological distress afflicted him (فَٱسْتَجَبْنَا لَهُۥ فَكَشَفْنَا مَا بِهِۦ مِن ضُرٍّۢ); and We restored unto him his household along with their equivalent in addition, as a sovereign mercy from Our presence and a cognitive blueprint for all faithful worshippers (وَءَاتَيْنَٰهُ أَهْلَهُۥ وَمِثْلَهُم مَّعَهُمْ رَحْمَةًۭ مِّنْ عِندِنَا وَذِكْرَىٰ لِلْعَٰبِدِينَ)!",
    core_meaning_bn: "আইয়ুব (আ)-এর রোগমুক্তি, পারিবারিক পুনর্গঠন এবং ধৈর্যশীলদের জন্য ঐতিহাসিক শিক্ষা।",
    core_meaning_en: "Cellular physiological regeneration and social rehabilitation: reversing severe pathology, restoring domestic wealth and lineage as a model for patient perseverance.",
    meta_bn: "Cellular Regeneration and Domestic Restoration",
    meta_en: "Cellular Regeneration and Domestic Restoration",
    lexicon_modern_notes: "ফাকাশাফনা (فَكَشَفْنَا - আমি উন্মোচন ও দূর করে দিলাম)। রাহমাতাম মিন ‘ইন্দিনা (رَحْمَةًۭ مِّنْ عِندِنَا - আমাদের পক্ষ থেকে বিশেষ অনুগ্রহ)।"
  },
  85: {
    modern_translation_bn: "আর ইসমাঈল, ইদরীস ও যুল-কিফলকে স্মরণ করো—তাদের প্রত্যেকেই ছিল বিরল ধৈর্য, অধ্যবসায় ও মানসিক দৃঢ়তাসম্পন্নদের অন্তর্ভুক্ত (وَإِسْمَٰعِيلَ وَإِدْرِيسَ وَذَا ٱلْكِفْلِ كُلٌّۭ مِّنَ ٱلصَّٰبِرِينَ)!",
    modern_translation_en: "And commemorate Ishmael, Idris, and Dhul-Kifl—each of them was among the steadfastly patient, endowed with unwavering resilience (وَإِسْمَٰعِيلَ وَإِدْرِيسَ وَذَا ٱلْكِفْلِ كُلٌّۭ مِّنَ ٱلصَّٰبِرِينَ)!",
    core_meaning_bn: "ইসমাঈল, ইদরীস ও যুল-কিফলের অপরিসীম ধৈর্য ও আত্মনিয়ন্ত্রণের স্বীকৃতি।",
    core_meaning_en: "Exemplars of systemic psychological resilience: honoring Ishmael, Idris, and Dhul-Kifl for extreme fortitude and stability under existential pressure.",
    meta_bn: "Existential Resilience and Ethical Fortitude",
    meta_en: "Existential Resilience and Ethical Fortitude",
    lexicon_modern_notes: "মিনাস সাবিরীন (مِّنَ ٱلصَّٰبِرِينَ - পরম ধৈর্যশীল ও প্রতিকূলতায় অটল ব্যক্তিবর্গ)।"
  },
  86: {
    modern_translation_bn: "আর আমি তাদের সকলকেই আমার পরম ঐশী রহমত ও আশ্রয়ে শামিল করেছিলাম (وَأَدْخَلْنَٰهُمْ فِى رَحْمَتِنَآ); নিশ্চয়ই তারা ছিল সংশোধনকামী সৎকর্মশীলদের শীর্ষ প্রতিনিধি (إِنَّهُم مِّنَ ٱلصَّٰلِحِينَ)!",
    modern_translation_en: "And We admitted them into Our sovereign sphere of divine mercy and protection (وَأَدْخَلْنَٰهُمْ فِى رَحْمَتِنَآ); truly, they were among the constructively righteous actors (إِنَّهُم مِّنَ ٱلصَّٰلِحِينَ)!",
    core_meaning_bn: "ধৈর্যশীল নবীদের আল্লাহর বিশেষ রহমতের চাদরে বেষ্টন ও সৎকর্মশীলতার পুরস্কার।",
    core_meaning_en: "Divine ontological sanctuary: incorporating righteous reformers into the systemic field of divine benevolence (Rahmatina).",
    meta_bn: "Systemic Field of Divine Benevolence",
    meta_en: "Systemic Field of Divine Benevolence",
    lexicon_modern_notes: "আদখালনাহুম ফী রাহমাতিনা (وَأَدْخَلْنَٰهُمْ فِى رَحْمَتِنَآ - তাদের আমাদের রহমতের ভেতরে প্রবেশ করালাম)।"
  },
  87: {
    modern_translation_bn: "আর মাছের পেটে আশ্রয় নেওয়া ইউনুসকে (যুন-নূন) স্মরণ করো—যখন সে ক্ষুব্ধ ও আবেগাক্রান্ত হয়ে প্রস্থান করেছিল এবং ধারণা করেছিল যে আমি তার জন্য সংকীর্ণতা সৃষ্টি করব না (وَذَا ٱلنُّونِ إِذ ذَّهَبَ مُغَٰضِبًۭا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ); অতঃপর সে চরম অন্ধকার স্তরসমূহের ভেতর থেকে কাতরভাবে ডেকে উঠল: ‘আপনি ছাড়া কোনো সত্য ইলাহ নেই, আপনি পরম পবিত্র ও নিষ্কলুষ; নিশ্চয়ই আমি নিজেই অবিবেচক ও ভুলকারী ছিলাম (فَنَادَىٰ فِى ٱلظُّلُمَٰتِ أَن لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ)!’",
    modern_translation_en: "And remember the companion of the oceanic whale (Dhul-Nun, Jonah), when he departed in intense psychological distress and reasoned that We would not constrict his trajectory (وَذَا ٱلنُّونِ إِذ ذَّهَبَ مُغَٰضِبًۭا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ); but he cried out from within layers of abyssal darkness: 'There is no deity except You; transcendent and pure are You; indeed, I was among the unjust transgressors (فَنَادَىٰ فِى ٱلظُّلُمَٰتِ أَن لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ)!''",
    core_meaning_bn: "ইউনুস (আ)-এর সমুদ্রের অন্ধকার গর্ভ থেকে ঐতিহাসিক তাওহীদি প্রার্থনা ও আত্ম-ত্রুটির অকপট স্বীকারোক্তি।",
    core_meaning_en: "Submarine abyssal confinement and core supplication: calling out from multi-layered marine darkness (ocean depths, whale belly, night), confessing moral error while affirming absolute Tawhid.",
    meta_bn: "Abyssal Darkness and Unconditional Monotheistic Resonance",
    meta_en: "Abyssal Darkness and Unconditional Monotheistic Resonance",
    lexicon_modern_notes: "যান-নূন (وَذَا ٱلنُّونِ - মাছের সঙ্গী/ইউনুস)। ফীয ঝুলুমাত (فِى ٱلظُّلُمَٰتِ - গভীর অন্ধকারের স্তরসমূহের ভেতর থেকে)। সুবহানাকা ইন্নী কুনতু মিনায যালিমীন (سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ - আপনি পরম পবিত্র, আমিই অন্যায়কারী ছিলাম)।"
  },
  88: {
    modern_translation_bn: "তখন আমি তার ব্যাকুল প্রার্থনায় সাড়া দিলাম এবং তাকে চরম মানসিক যন্ত্রণা ও দমবন্ধ সংকট থেকে অলৌকিকভাবে উদ্ধার করলাম (فَٱسْتَجَبْنَا لَهُۥ وَنَجَّيْنَٰهُ مِنَ ٱلْغَمِّ); আর এভাবেই আমি সকল নিষ্ঠাবান মুমিনদের সংকট থেকে উদ্ধার করে থাকি (وَكَذَٰلِكَ نُـۨجِى ٱلْمُؤْمِنِينَ)!",
    modern_translation_en: "So We answered his desperate prayer and delivered him from the asphyxiating existential grief (فَٱسْتَجَبْنَا لَهُۥ وَنَجَّيْنَٰهُ مِنَ ٱلْغَمِّ); and precisely thus do We deliver all faithful believers from insurmountable crises (وَكَذَٰلِكَ نُـۨجِى ٱلْمُؤْمِنِينَ)!",
    core_meaning_bn: "ইউনুস (আ)-এর মুক্তি এবং যুগ যুগ ধরে সকল মুমিনের জন্য সংকটমুক্তির অমোঘ নিশ্চয়তা।",
    core_meaning_en: "Universal heuristic of crisis deliverance: sincere repentance and glorification trigger systemic divine rescue from existential despair (Al-Ghamm) for all conscious believers.",
    meta_bn: "Universal Heuristic of Crisis Deliverance",
    meta_en: "Universal Heuristic of Crisis Deliverance",
    lexicon_modern_notes: "মিনাল গাম্ম (مِنَ ٱلْغَمِّ - মানসিক অস্থিরতা, তীব্র দুশ্চিন্তা ও চরম বিপর্যয় থেকে)। নাজ্জাইনাহু (وَنَجَّيْنَٰهُ - আমরা তাকে উদ্ধার ও রক্ষা করলাম)।"
  },
  89: {
    modern_translation_bn: "আর যাকারিয়াকে স্মরণ করো, যখন সে তার প্রতিপালককে কাতর স্বরে ডেকেছিল: ‘হে আমার প্রতিপালক! আমাকে নিঃসন্তান ও একা রেখে দেবেন না (رَبِّ لَا تَذَرْنِى فَرْدًۭا), যদিও আপনিই তো সর্বোত্তম ও চিরন্তন উত্তরাধিকারী (وَأَنتَ خَيْرُ ٱلْوَٰرِثِينَ)!’",
    modern_translation_en: "And commemorate Zechariah, when he implored his Sustaining Lord: 'My Lord! Leave me not alone without biological succession (رَبِّ لَا تَذَرْنِى فَرْدًۭا), though You are the supreme, enduring Inheritor of all existence (وَأَنتَ خَيْرُ ٱلْوَٰرِثِينَ)!''",
    core_meaning_bn: "বার্ধক্যে যাকারিয়া (আ)-এর সুসন্তান ও ধার্মিক উত্তরাধিকারের বিনীত প্রার্থনা।",
    core_meaning_en: "Biological succession supplication: confronting geriatric biological limitations by appealing to the ultimate sovereign Inheritor of all consciousness.",
    meta_bn: "Biological Succession and Divine Inheritance",
    meta_en: "Biological Succession and Divine Inheritance",
    lexicon_modern_notes: "লা তাযারনী ফারদা (لَا تَذَرْنِى فَرْدًۭا - আমাকে একাকী ও উত্তরাধিকারহীন ফেলে রাখবেন না)। খাইরুল ওয়ারিছীন (خَيْرُ ٱلْوَٰرِثِينَ - সর্বশ্রেষ্ঠ চিরন্তন উত্তরাধিকারী)।"
  },
  90: {
    modern_translation_bn: "অতঃপর আমি তার প্রার্থনায় সাড়া দিলাম এবং তাকে অলৌকিক পুত্র ইয়াহইয়া উপহার দিলাম, আর তার উদ্দেশ্যে তার স্ত্রীর প্রজননতন্ত্রকে জৈবিকভাবে সক্ষম ও সুস্থ করে দিলাম (فَٱسْتَجَبْنَا لَهُۥ وَوَهَبْنَا لَهُۥ يَحْيَىٰ وَأَصْلَحْنَا لَهُۥ زَوْجَهُۥ); নিশ্চয়ই তারা জনকল্যাণমূলক সৎকাজে প্রতিযোগিতা করত এবং গভীর আশা ও ভয় নিয়ে আমাকে ডাকত, আর তারা আমার প্রতি ছিল পরম শ্রদ্ধাশীল ও বিনয়ী (إِنَّهُمْ كَانُوا۟ يُسَٰرِعُونَ فِى ٱلْخَيْرَٰتِ وَيَدْعُونَنَا رَغَبًۭا وَرَهَبًۭا وَكَانُوا۟ لَنَا خَٰشِعِينَ)!",
    modern_translation_en: "So We answered his plea and granted him John (Yahya), and biologically recalibrated the reproductive faculties of his wife (فَٱسْتَجَبْنَا لَهُۥ وَوَهَبْنَا لَهُۥ يَحْيَىٰ وَأَصْلَحْنَا لَهُۥ زَوْجَهُۥ); indeed, they were constantly hastening to constructive deeds, invoking Us in profound hope and reverent apprehension, maintaining deep humility before Our majesty (إِنَّهُمْ كَانُوا۟ يُسَٰرِعُونَ فِى ٱلْخَيْرَٰتِ وَيَدْعُونَنَا رَغَبًۭا وَرَهَبًۭا وَكَانُوا۟ لَنَا خَٰشِعِينَ)!",
    core_meaning_bn: "যাকারিয়ার স্ত্রীর প্রজনন অক্ষমতা দূরীকরণ, ইয়াহইয়া (আ)-এর জন্ম এবং সৎকাজে দ্রুত ধাবিত হওয়ার আদর্শ গুণাবলী।",
    core_meaning_en: "Reproductive biological restoration: overcoming post-menopausal reproductive cessation by systemic biological recalibration (Aslahna lahu zawjah) in response to proactive altruism.",
    meta_bn: "Reproductive Biological Restoration and Proactive Altruism",
    meta_en: "Reproductive Biological Restoration and Proactive Altruism",
    lexicon_modern_notes: "আসলাহনা লাহু যাওজাহ (وَأَصْلَحْنَا لَهُۥ زَوْجَهُۥ - তার স্ত্রীর প্রজনন ক্ষমতা ও স্বাস্থ্যকে সংশোধন/সক্ষম করে দিলাম)। রাগাবান ওয়া রাহাবা (رَغَبًۭا وَرَهَبًۭا - আশা ও ভয় সহকারে)।"
  },
  91: {
    modern_translation_bn: "আর স্মরণ করো সেই মহীয়সী নারীকে (মারইয়ামকে), যে তার পবিত্রতা ও সতীত্বকে নিখুঁতভাবে সংরক্ষণ করেছিল (وَٱلَّتِىٓ أَحْصَنَتْ فَرْجَهَا); ফলে আমি তার মধ্যে আমার বিশেষ সৃজনশীল রূহ সঞ্চার করেছিলাম (فَنَفَخْنَا فِيهَا مِن رُّوحِنَا), এবং তাকে ও তার পুত্রকে সমগ্র মানবজাতির জন্য এক অনন্য মহাজাগতিক নিদর্শন বানিয়েছিলাম (وَجَعَلْنَٰهَا وَٱبْنَهَآ ءَايَةًۭ لِّلْعَٰلَمِينَ)!",
    modern_translation_en: "And remember the virtuous woman (Mary) who guarded her biological chastity with unyielding integrity (وَٱلَّتِىٓ أَحْصَنَتْ فَرْجَهَا); whereupon We breathed into her through Our creative Spirit (فَنَفَخْنَا فِيهَا مِن رُّوحِنَا), establishing her and her son as a transformative biological and spiritual sign for all humankind (وَجَعَلْنَٰهَا وَٱبْنَهَآ ءَايَةًۭ لِّلْعَٰلَمِينَ)!",
    core_meaning_bn: "মারইয়ামের পবিত্র সতীত্ব সংরক্ষণ, ঐশী রূহের দ্বারা পার্থেনোজেনেসিস প্রক্রিয়ায় ঈসার জন্ম এবং বিশ্ববাসীর জন্য উজ্জ্বল নিদর্শন।",
    core_meaning_en: "Virgin genesis and epigenetic activation: immaculate preservation of reproductive purity followed by direct bio-spiritual command infusion (Nafakhna feeha min roohina), establishing a universal biological wonder.",
    meta_bn: "Epigenetic Conception and Universal Sign of Maryam",
    meta_en: "Epigenetic Conception and Universal Sign of Maryam",
    lexicon_modern_notes: "আহসানাত ফারজাহা (أَحْصَنَتْ فَرْجَهَا - তার সতীত্বকে সম্পূর্ণরূপে সুরক্ষিত রেখেছিল)। নাফাখনা ফীহা মির রূহিনা (فَنَفَخْنَا فِيهَا مِن رُّوحِنَا - তার মাঝে আমাদের বিশেষ রূহের শক্তি ও জীবনকোড সঞ্চার করলাম)।"
  },
  92: {
    modern_translation_bn: "নিশ্চয়ই তোমাদের এই সামগ্রিক মানব উম্মাহ প্রকৃতপক্ষে একই সমন্বিত অখণ্ড জাতি (إِنَّ هَٰذِهِۦٓ أُمَّتُكُمْ أُمَّةًۭ وَٰحِدَةًۭ); আর আমিই তোমাদের একমাত্র প্রতিপালক, অতএব তোমরা কেবল আমারই আনুগত্য ও উপাসনা করো (وَأَنَا۠ رَبُّكُمْ فَٱعْبُدُونِ)!",
    modern_translation_en: "Verily, this global community of yours is inherently a single integrated brotherhood (إِنَّ هَٰذِهِۦٓ أُمَّتُكُمْ أُمَّةًۭ وَٰحِدَةًۭ); and I am your sole Sustaining Lord, so devote your worship and allegiance exclusively unto Me (وَأَنَا۠ رَبُّكُمْ فَٱعْبُدُونِ)!",
    core_meaning_bn: "মানবজাতির মূল সৃষ্টিগত একতা এবং এক স্রষ্টার সার্বজনীন উপাসনা।",
    core_meaning_en: "Universal unified community (Ummatan Wahidah): the foundational oneness of human spiritual ontology under the singular sovereign Sustainer.",
    meta_bn: "Universal Unified Community and Singular Sovereign",
    meta_en: "Universal Unified Community and Singular Sovereign",
    lexicon_modern_notes: "উম্মাতান ওয়াহিদাহ (أُمَّةًۭ وَٰحِدَةًۭ - একটি অবিভাজ্য একক জাতি/একত্ববাদী বিশ্বসমাজ)।"
  },
  93: {
    modern_translation_bn: "কিন্তু মানুষেরা পরবর্তীতে তাদের জীবনবিধান ও ধর্মবিশ্বাসকে নিজেদের মধ্যে বহু খণ্ড-বিখণ্ডতায় বিভক্ত করে ফেলেছে (وَتَقَطَّعُوٓا۟ أَمْرَهُم بَيْنَهُمْ); অথচ তাদের প্রত্যেককেই আমাদের সার্বভৌম বিচারের দিকে ফিরে আসতে হবে (كُلٌّ إِلَيْنَا رَٰجِعُونَ)!",
    modern_translation_en: "Yet human societies fractured and splintered their unified religious heritage among themselves into antagonistic factions (وَتَقَطَّعُوٓا۟ أَمْرَهُم بَيْنَهُمْ); yet every single faction will ultimately converge unto Us for final reckoning (كُلٌّ إِلَيْنَا رَٰجِعُونَ)!",
    core_meaning_bn: "মানবজাতির কৃত্রিম বিভেদ ও সাম্প্রদায়িকতা এবং অবশেষে সবার একই স্রষ্টার কাছে প্রত্যাবর্তনের অনিবার্যতা।",
    core_meaning_en: "Socio-theological fragmentation: sectarian division of universal spiritual truth, destined for unified convergence under divine accountability.",
    meta_bn: "Socio-Theological Fragmentation and Ultimate Convergence",
    meta_en: "Socio-Theological Fragmentation and Ultimate Convergence",
    lexicon_modern_notes: "ওয়াতাক্বাত্বা'ঊ আমরাহুম (وَتَقَطَّعُوٓا۟ أَمْرَهُم - তারা তাদের দ্বীন ও বিধানকে খণ্ডবিখণ্ড করল)। কুল্লুন ইলাইনা রাজি'ঊন (كُلٌّ إِلَيْنَا رَٰجِعُونَ - সকলেই আমাদের কাছে ফিরে আসবে)।"
  },
  94: {
    modern_translation_bn: "অতএব যে ব্যক্তি সচেতন ঈমান ও প্রত্যয় নিয়ে কল্যাণকর গঠনমূলক কাজ করবে (فَمَن يَعْمَلْ مِنَ ٱلصَّٰلِحَٰتِ وَهُوَ مُؤْمِنٌ), তার কোনো সৎ প্রচেষ্টাই বিন্দুমাত্র অস্বীকার বা নষ্ট করা হবে না (فَلَا كُفْرَانَ لِسَعْيِهِۦ); আর নিশ্চয়ই আমি তা তার আমলনামায় পরম বিশ্বস্ততায় লিপিবদ্ধ করে রাখি (وَإِنَّا لَهُۥ كَٰتِبُونَ)!",
    modern_translation_en: "Therefore, whoever executes constructive, righteous deeds while being grounded in conscious faith (فَمَن يَعْمَلْ مِنَ ٱلصَّٰلِحَٰتِ وَهُوَ مُؤْمِنٌ), there will be zero negation or devaluation of his striving (فَلَا كُفْرَانَ لِسَعْيِهِۦ); and We are meticulously recording it in indelible records (وَإِنَّا لَهُۥ كَٰتِبُونَ)!",
    core_meaning_bn: "ঈমানদারের প্রতিটি সৎ প্রচেষ্টার পূর্ণ সংরক্ষণ ও অবমূল্যায়ন না হওয়ার গ্যারান্টি।",
    core_meaning_en: "Conservation of constructive effort: faith-aligned systemic actions (Sa'y) are irreversibly logged and rewarded with zero entropy or dismissal.",
    meta_bn: "Conservation of Constructive Effort and Immutable Logging",
    meta_en: "Conservation of Constructive Effort and Immutable Logging",
    lexicon_modern_notes: "ফালা কুফরানা লিসা'য়িহী (فَلَا كُفْرَانَ لِسَعْيِهِۦ - তার প্রচেষ্টার কোনো অকৃতজ্ঞতা বা অবমূল্যায়ন হবে না)। কাতিবূন (كَٰتِبُونَ - আমরা তা নিখুঁতভাবে লিখে রাখছি)।"
  },
  95: {
    modern_translation_bn: "আর যে সকল মানববসতিকে আমি তাদের পাপের কারণে বিনাশ করেছি, তাদের জন্য এটি অলঙ্ঘনীয় চিরস্থায়ী নিষেধাজ্ঞা যে তারা আর কখনোই পার্থিব জীবনে ফিরে আসতে পারবে না (وَحَرَٰمٌ عَلَىٰ قَرْيَةٍ أَهْلَكْنَٰهَآ أَنَّهُمْ لَا يَرْجِعُونَ)!",
    modern_translation_en: "And an absolute ontological barrier is decreed upon every settlement that We have destroyed: that they shall never return to worldly existence (وَحَرَٰمٌ عَلَىٰ قَرْيَةٍ أَهْلَكْنَٰهَآ أَنَّهُمْ لَا يَرْجِعُونَ)!",
    core_meaning_bn: "ধ্বংসপ্রাপ্ত জাতির জন্য পার্থিব জগতে পুনরায় প্রত্যাবর্তনের সম্পূর্ণ অসম্ভবতা।",
    core_meaning_en: "Irreversibility of historical annihilation: destroyed civilizations face an impenetrable thermodynamic and temporal barrier preventing return to earthly spacetime.",
    meta_bn: "Irreversibility of Civilizational Extinction",
    meta_en: "Irreversibility of Civilizational Extinction",
    lexicon_modern_notes: "হারামুন (وَحَرَٰمٌ - নিষিদ্ধ, অলঙ্ঘনীয় বাধা)। আন্নাহুম লা ইয়ারজি'ঊন (أَنَّهُمْ لَا يَرْجِعُونَ - তারা আর দুনিয়াতে ফিরে আসবে না)।"
  },
  96: {
    modern_translation_bn: "এমনকি যখন ইয়াজুজ ও মাজুজের আবদ্ধ প্রতিবন্ধকতা উন্মুক্ত করে দেওয়া হবে (حَتَّىٰٓ إِذَا فُتِحَتْ يَأْجُوجُ وَمَأْجُوجُ), এবং তারা প্রতিটি ভৌগোলিক উচ্চতা ও পাহাড়ের ঢাল থেকে তীব্র গতিতে ছুটে ছড়িয়ে পড়বে (وَهُم مِّن كُلِّ حَدَبٍۢ يَنسِلُونَ)!",
    modern_translation_en: "Until, when the catastrophic hordes of Gog and Magog are unleashed (حَتَّىٰٓ إِذَا فُتِحَتْ يَأْجُوجُ وَمَأْجُوجُ), and they swarm with ferocious velocity, surging down from every geological elevation and crest (وَهُم مِّن كُلِّ حَدَبٍۢ يَنسِلُونَ)!",
    core_meaning_bn: "ইয়াজুজ-মাজুজের বাঁধ ভেঙে মহাপ্রলয়কালীন বৈশ্বিক জনস্রোতের তীব্র বিস্তার।",
    core_meaning_en: "Eschatological kinetic eruption: the breach of containment barriers unleashing aggressive masses (Yajuj and Majuj) swarming over topographical elevations.",
    meta_bn: "Eschatological Kinetic Surge and Topographical Swarming",
    meta_en: "Eschatological Kinetic Surge and Topographical Swarming",
    lexicon_modern_notes: "মিন কুল্লি হাদাবিন ইয়ানসিলূন (مِّن كُلِّ حَدَبٍۢ يَنسِلُونَ - প্রতিটি উঁচু স্থান ও টিলা বেয়ে দ্রুতবেগে নেমে আসবে)।"
  },
  99: {
    modern_translation_bn: "যদি এরা বাস্তবিকই কোনো সার্বভৌম সত্য উপাস্য হতো, তবে কখনোই তারা এই অগ্নিকুণ্ডে নিক্ষিপ্ত হয়ে পতিত হতো না (لَوْ كَانَ هَٰٓؤُلَآءِ ءَالِهَةًۭ مَّا وَرَدُوهَا); বরং তারা প্রত্যেকেই চিরকাল এর মাঝে আবদ্ধ হয়ে থাকবে (وَكُلٌّۭ فِيهَا خَٰلِدُونَ)!",
    modern_translation_en: "Had these idols been genuine deities endowed with divine sovereignty, they would never have arrived into this thermal inferno (لَوْ كَانَ هَٰٓؤُلَآءِ ءَالِهَةًۭ مَّا وَرَدُوهَا); but all of them shall abide permanently within its confinement (وَكُلٌّۭ فِيهَا خَٰلِدُونَ)!",
    core_meaning_bn: "মিথ্যা উপাস্য ও তাদের পূজারীদের একসাথে জাহান্নামের আগুনে পতিত হওয়া—মিথ্যা প্রভুদের অক্ষমতার প্রমাণ।",
    core_meaning_en: "Empirical refutation of false deities: their inability to evade thermal degradation definitively disproves their purported divinity.",
    meta_bn: "Empirical Disproof of Idolatrous Sovereignty",
    meta_en: "Empirical Disproof of Idolatrous Sovereignty",
    lexicon_modern_notes: "মা ওয়ারাদূহা (مَّا وَرَدُوهَا - তারা এতে পতিত বা নিক্ষিপ্ত হতো না)। খালিদূন (خَٰلِدُونَ - চিরকাল অবস্থানকারী)।"
  },
  100: {
    modern_translation_bn: "সেখানে তাদের জন্য থাকবে তীব্র যন্ত্রণা ও আর্তনাদের উত্তপ্ত দীর্ঘশ্বাস (لَهُمْ فِيهَا زَفِيرٌۭ), আর সেখানে তারা কোনো গঠনমূলক বা শ্রুতিমধুর শব্দ শুনতে পাবে না (وَهُمْ فِيهَا لَا يَسْمَعُونَ)!",
    modern_translation_en: "For them therein shall be agonizing gasps of deep respiratory distress (لَهُمْ فِيهَا زَفِيرٌۭ), and they will perceive no coherent or comforting sounds therein (وَهُمْ فِيهَا لَا يَسْمَعُونَ)!",
    core_meaning_bn: "জাহান্নামে আর্তনাদ ও শ্বাসকষ্ট এবং হিতোপদেশ শোনার ক্ষমতা থেকে চিরতরে বঞ্চিত হওয়া।",
    core_meaning_en: "Acoustic and respiratory distress: excruciating respiratory exhaustion (Zafeeron) paired with sensory auditory deprivation.",
    meta_bn: "Auditory Sensory Deprivation and Respiratory Anguish",
    meta_en: "Auditory Sensory Deprivation and Respiratory Anguish",
    lexicon_modern_notes: "যাফীরুন (زَفِيرٌۭ - তীব্র আর্তনাদযুক্ত উত্তপ্ত দীর্ঘশ্বাস, বুকভাঙা চিৎকার)। লা ইয়াসমা'ঊন (لَا يَسْمَعُونَ - তারা কোনো সদুত্তর বা স্বস্তিকর ধ্বনি শুনতে পাবে না)।"
  },
  105: {
    modern_translation_bn: "আর নিশ্চয়ই আমি আদি তাওরাত ও উপদেশগ্রন্থের পর যাবূর কিতাবে স্পষ্টভাবে লিপিবদ্ধ করে দিয়েছিলাম যে: ‘আমার যোগ্য, সৎকর্মশীল ও ভারসাম্যপূর্ণ বান্দারাই এই পৃথিবীর সার্বভৌম উত্তরাধিকারী হবে (أَنَّ ٱلْأَرْضَ يَرِثُهَا عِبَادِىَ ٱلصَّٰلِحُونَ)’!",
    modern_translation_en: "And We had already inscribed in the Psalms (Zabur) following the primary scriptural Record: 'Verily, the earth shall be inherited by My righteous, constructive servants (أَنَّ ٱلْأَرْضَ يَرِثُهَا عِبَادِىَ ٱلصَّٰلِحُونَ)!''",
    core_meaning_bn: "পৃথিবীর শাসন ও নেতৃত্বের দায়িত্ব শেষ পর্যন্ত সৎকর্মশীল, প্রজ্ঞাবান ও যোগ্য বান্দাদের অধিকারে আসার চিরন্তন নিয়ম।",
    core_meaning_en: "Terrestrial socio-historical inheritance: universal law recorded across prophetic scriptures that righteous, constructive stewards (Ibadis-Salihun) ultimately inherit planetary custody.",
    meta_bn: "Planetary Custody and Righteous Inheritance",
    meta_en: "Planetary Custody and Righteous Inheritance",
    lexicon_modern_notes: "ফীয যাবূর (فِى ٱلزَّبُورِ - যাবূর কিতাবে / ঐশী গ্রন্থসমূহে)। ইয়ারিছুহা ‘ইবাদিয়া আস-সালিহূন (يَرِثُهَا عِبَادِىَ ٱلصَّٰلِحُونَ - আমার সৎকর্মশীল বান্দারা পৃথিবীর উত্তরাধিকার লাভ করবে)।"
  },
  106: {
    modern_translation_bn: "নিশ্চয়ই এই কিতাবের সামগ্রিক বিবরণের মধ্যে রয়েছে আল্লাহর একনিষ্ঠ ইবাদতকারী সমাজের জন্য এক পরিপূর্ণ, অর্থবহ ও পর্যাপ্ত দিকনির্দেশনামূলক বার্তা (إِنَّ فِى هَٰذَا لَبَلَٰغًۭا لِّقَوْمٍ عَٰبِدِينَ)!",
    modern_translation_en: "Indeed, within this profound Revelation lies a comprehensive and sufficient transformative message for a society dedicated to conscious worship and obedience (إِنَّ فِى هَٰذَا لَبَلَٰغًۭا لِّقَوْمٍ عَٰبِدِينَ)!",
    core_meaning_bn: "কোরআনের বার্তা নিবেদিতপ্রাণ উপাসকদের জন্য আত্মিক ও সামাজিক মুক্তির পূর্ণাঙ্গ পাথেয়।",
    core_meaning_en: "Sufficiency of revelatory message (Balagh): complete informational blueprint fulfilling the cognitive and spiritual needs of sincere worshippers.",
    meta_bn: "Comprehensive Sufficiency of Revelatory Message",
    meta_en: "Comprehensive Sufficiency of Revelatory Message",
    lexicon_modern_notes: "লা-বালাগান (لَبَلَٰغًۭا - এক পরিপূর্ণ ও যথেষ্ট বার্তা / চূড়ান্ত দিকনির্দেশনা)।"
  },
  107: {
    modern_translation_bn: "আর আমি তোমাকে সমগ্র সৃষ্টিজগত ও বিশ্বচরাচরের জন্য একমাত্র পরম রহমত, করুণা ও সার্বজনীন কল্যাণের মূর্ত প্রতীক রূপেই প্রেরণ করেছি (وَمَآ أَرْسَلْنَٰكَ إِلَّا رَحْمَةًۭ لِّلْعَٰلَمِينَ)!",
    modern_translation_en: "And We have not dispatched you except as an embodiment of universal mercy, enlightenment, and systemic blessing for all the realms of existence (وَمَآ أَرْسَلْنَٰكَ إِلَّا رَحْمَةًۭ لِّلْعَٰلَمِينَ)!",
    core_meaning_bn: "রাসুলুল্লাহ (সা)-এর বিশ্বজনীন রহমত: সমগ্র সৃষ্টি ও বিশ্বজাহানের জন্য পরম অনুগ্রহ ও আশীর্বাদ।",
    core_meaning_en: "Universal cosmic mercy (Rahmatan lil-'Alameen): the mission of Prophet Muhammad embodies foundational cosmic compassion, systemic enlightenment, and peace for all ecological and sentient dimensions.",
    meta_bn: "Universal Cosmic Mercy for All Existing Realms",
    meta_en: "Universal Cosmic Mercy for All Existing Realms",
    lexicon_modern_notes: "রাহমাতাল লিল-‘আলামীন (رَحْمَةًۭ لِّلْعَٰلَمِينَ - তামাম জাহানের জন্য পরম করুণা ও সার্বজনীন কল্যাণ)।"
  },
  108: {
    modern_translation_bn: "তুমি সুস্পষ্ট ঘোষণা করো: ‘আমার প্রতি কেবল এই মৌলিক ওহি অবতীর্ণ হয় যে, তোমাদের একমাত্র উপাস্য হলেন এক অদ্বিতীয় সার্বভৌম সত্তা (أَنَّمَآ إِلَٰهُكُمْ إِلَٰهٌۭ وَٰحِدٌۭ); অতএব তোমরা কি তাঁর কাছে পূর্ণভাবে আত্মসমর্পণ ও আনুগত্য স্বীকার করবে (فَهَلْ أَنتُم مُّسْلِمُونَ)?’",
    modern_translation_en: "Proclaim: 'It is solely revealed unto me that your God is strictly One Absolute Sovereign God (أَنَّمَآ إِلَٰهُكُمْ إِلَٰهٌۭ وَٰحِدٌۭ); will you then submit entirely in harmonious surrender (فَهَلْ أَنتُم مُّسْلِمُونَ)?''",
    core_meaning_bn: "ওহির মূল মর্মকথা: একত্ববাদ এবং স্রষ্টার সার্বজনীন আইনের কাছে নিঃশর্ত আত্মসমর্পণ।",
    core_meaning_en: "Core revelatory thesis: unconditional monotheistic singularity, demanding rational submission (Islam) to divine ontological architecture.",
    meta_bn: "Singular Monotheistic Thesis and Rational Surrender",
    meta_en: "Singular Monotheistic Thesis and Rational Surrender",
    lexicon_modern_notes: "ইলাহুকুম ইলাহুঁ ওয়াহিদ (إِلَٰهُكُمْ إِلَٰهٌۭ وَٰحِدٌۭ - তোমাদের উপাস্য একক ও অদ্বিতীয় ইলাহ)। ফাহাল আনতুম মুসলিমূন (فَهَلْ أَنتُم مُّسْلِمُونَ - তবে কি তোমরা আত্মসমর্পণকারী মুসলিম হবে)।"
  },
  109: {
    modern_translation_bn: "অতঃপর তারা যদি মুখ ফিরিয়ে নেয়, তবে তুমি বলো: ‘আমি তোমাদের সকলকে সমানভাবে ও প্রকাশ্যে চূড়ান্ত সতর্কবার্তা পৌঁছে দিয়েছি (ءَاذَنتُكُمْ عَلَىٰ سَوَآءٍۢ); আর আমি নিশ্চিত জানি না যে তোমাদের যে প্রতিশ্রুত পরিণতির ভয় দেখানো হয়েছে তা কি সন্নিকটে নাকি তা বহু দূরে (وَإِنْ أَدْرِىٓ أَقَرِيبٌ أَم بَعِيدٌۭ مَّا تُوعَدُونَ)!’",
    modern_translation_en: "But if they obstinately turn away, proclaim: 'I have declared warning unto all of you openly and equitably (ءَاذَنتُكُمْ عَلَىٰ سَوَآءٍۢ); and I possess no subjective knowledge whether that which you are promised is near or far along the timeline (وَإِنْ أَدْرِىٓ أَقَرِيبٌ أَم بَعِيدٌۭ مَّا تُوعَدُونَ)!''",
    core_meaning_bn: "প্রকাশ্য ও নিরপেক্ষভাবে সতর্কীকরণ এবং পরকালের নির্দিষ্ট সময়রেখা স্রষ্টার নিয়ন্ত্রণাধীন থাকার ঘোষণা।",
    core_meaning_en: "Equitable public warning: clear communication with zero asymmetry (Sawā'), while acknowledging that temporal coordinates of eschatological events belong exclusively to God.",
    meta_bn: "Equitable Public Warning and Temporal Humility",
    meta_en: "Equitable Public Warning and Temporal Humility",
    lexicon_modern_notes: "আযানতুকুম ‘আলা সাওয়া’ (ءَاذَنتُكُمْ عَلَىٰ سَوَآءٍۢ - আমি সবাইকে সমানভাবে জানিয়ে দিয়েছি)। আক্বারীবুন আম বা‘ঈদ (أَقَرِيبٌ أَم بَعِيدٌۭ - তা কি নিকটবর্তী নাকি দূরবর্তী)।"
  },
  110: {
    modern_translation_bn: "নিশ্চয়ই তিনি কণ্ঠের প্রকাশ্য ও উচ্চৈঃস্বরে উচ্চারিত বাক্য জানেন (إِنَّهُۥ يَعْلَمُ ٱلْجَهْرَ مِنَ ٱلْقَوْلِ), এবং তিনি পরম নিখুঁতভাবে জানেন যা কিছু তোমরা মনের অন্তরালে গোপন করে রাখো (وَيَعْلَمُ مَا تَكْتُمُونَ)!",
    modern_translation_en: "Verily, He knows the acoustic loudness of articulated speech (إِنَّهُۥ يَعْلَمُ ٱلْجَهْرَ مِنَ ٱلْقَوْلِ), and He encompasses whatever private thoughts or intentions you conceal (وَيَعْلَمُ مَا تَكْتُمُونَ)!",
    core_meaning_bn: "আল্লাহর নিখুঁত জ্ঞান: মানুষের প্রকাশ্য বাক্যালাপ এবং অন্তরের গোপন চিন্তা—উভয়ের ওপর পূর্ণ পর্যবেক্ষণ।",
    core_meaning_en: "Total informational surveillance: capturing explicit acoustic soundwaves as well as internal cognitive neural secrets without latency.",
    meta_bn: "Total Acoustic and Cognitive Surveillance",
    meta_en: "Total Acoustic and Cognitive Surveillance",
    lexicon_modern_notes: "আল-জাহরা মিনাল ক্বাওল (ٱلْجَهْرَ مِنَ ٱلْقَوْلِ - উচ্চকণ্ঠে বা প্রকাশ্যে বলা কথা)। মা তাকতুমূন (مَا تَكْتُمُونَ - যা তোমরা গোপন করো)।"
  },
  111: {
    modern_translation_bn: "আর আমি নিশ্চিত জানি না, হয়তো এই অবকাশ তোমাদের জন্য এক নিবিড় পরীক্ষা (وَإِنْ أَدْرِى لَعَلَّهُۥ فِتْنَةٌۭ لَّكُمْ) এবং একটি সুনির্দিষ্ট সময় পর্যন্ত পার্থিব সুখভোগের সুযোগ মাত্র (وَمَتَٰعٌ إِلَىٰ حِينٍۢ)!",
    modern_translation_en: "And I know not: perhaps this temporal moratorium is merely a diagnostic trial for you (وَإِنْ أَدْرِى لَعَلَّهُۥ فِتْنَةٌۭ لَّكُمْ), and an ephemeral enjoyment until a predetermined expiration point (وَمَتَٰعٌ إِلَىٰ حِينٍۢ)!",
    core_meaning_bn: "শাস্তি বিলম্বে অহংকার না করে একে আত্মশুদ্ধির পরীক্ষা ও ক্ষণস্থায়ী অবকাশ হিসেবে অনুধাবন করার আহ্বান।",
    core_meaning_en: "Temporal reprieve as diagnostic testing: divine postponement of consequence provides an experimental trial window (Fitnah) rather than immunity.",
    meta_bn: "Temporal Reprieve and Ephemeral Trial Window",
    meta_en: "Temporal Reprieve and Ephemeral Trial Window",
    lexicon_modern_notes: "লা‘আল্লাহু ফিতনাতুল লাকুম (لَعَلَّهُۥ فِتْنَةٌۭ لَّكُمْ - সম্ভবত এটি তোমাদের জন্য এক পরীক্ষা)। মাতা‘উন ইলা হীন (وَمَتَٰعٌ إِلَىٰ حِينٍۢ - নির্দিষ্ট সময় পর্যন্ত সাময়িক ভোগসামগ্রী)।"
  },
  112: {
    modern_translation_bn: "রাসুল প্রার্থনা করল: ‘হে আমার প্রতিপালক! পরম বাস্তব সত্যের ভিত্তিতে চূড়ান্ত ফয়সালা করে দিন (قَٰلَ رَبِّ ٱحْكُم بِٱلْحَقِّ); আর আমাদের প্রতিপালক হলেন পরম করুণাময় রহমান (وَرَبُّنَا ٱلرَّحْمَٰنُ), তোমরা যে সব ভিত্তিহীন অপবাদ ও দাবি উত্থাপন করছ তার বিপরীতে তিনিই একমাত্র নির্ভরস্থল ও সাহায্যকারী (ٱلْمُسْتَعَانُ عَلَىٰ مَا تَصِفُونَ)!’",
    modern_translation_en: "The Messenger prayed: 'My Sustaining Lord! Adjudicate in absolute objective truth (قَٰلَ رَبِّ ٱحْكُم بِٱلْحَقِّ); and our Lord is the Infinitely Merciful (وَرَبُّنَا ٱلرَّحْمَٰنُ), whose supreme aid is besought against all the false fabrications you describe (ٱلْمُسْتَعَانُ عَلَىٰ مَا تَصِفُونَ)!''",
    core_meaning_bn: "সত্যের ভিত্তিতে চূড়ান্ত ঐশী মীমাংসার প্রার্থনা এবং প্রতিপক্ষের মিথ্যার বিরুদ্ধে একমাত্র আল্লাহর ওপর নির্ভরতা।",
    core_meaning_en: "Judicial invocation of absolute truth: petitioning the Infinitely Merciful for definitive adjudication against ideological slander and false theological claims.",
    meta_bn: "Judicial Invocation of Absolute Truth and Divine Reliance",
    meta_en: "Judicial Invocation of Absolute Truth and Divine Reliance",
    lexicon_modern_notes: "ইহকুম বিল হাক্ক (ٱحْكُم بِٱلْحَقِّ - সত্য ও ন্যায়ের সাথে ফয়সালা করে দিন)। আল-মুস্তা‘আন (ٱلْمُسْتَعَانُ - একমাত্র সাহায্য প্রার্থনার সত্তা)। মা তাসিফূন (مَا تَصِفُونَ - তোমরা যে মনগড়া অপবাদ রচনা করছ)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 21 (Part 3).`);

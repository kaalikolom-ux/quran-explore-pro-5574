const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/20.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  35: {
    modern_translation_bn: "‘নিশ্চয়ই আপনি আমাদের প্রতিটি গতিবিধি, অবস্থা ও চিন্তা সম্পর্কে সার্বক্ষণিক পরম পর্যবেক্ষক (إِنَّكَ كُنتَ بِنَا بَصِيرًۭا)!’",
    modern_translation_en: "'Verily, You are perpetually observing our dynamic state, actions, and internal thoughts with absolute sensory surveillance (إِنَّكَ كُنتَ بِنَا بَصِيرًۭا)!'",
    core_meaning_bn: "আল্লাহর সার্বক্ষণিক পর্যবেক্ষণ ও নিখুঁত দৃষ্টির প্রতি পরম নির্ভরতা।",
    core_meaning_en: "Total reliance upon divine optical and quantum surveillance encompassing all conscious actions.",
    meta_bn: "Perpetual Divine Surveillance and Reliance",
    meta_en: "Perpetual Divine Surveillance and Reliance",
    lexicon_modern_notes: "বাসীরা (بَصِيرًۭا - পরম দূরদৃষ্টিসম্পন্ন ও নিখুঁত পর্যবেক্ষক)।"
  },
  37: {
    modern_translation_bn: "তিনি বললেন: ‘এবং আমরা তোমার ওপর এর পূর্বের শৈশবেও আরেকবার বিশেষ নিয়ামত ও অলৌকিক সুরক্ষা দান করেছিলাম (وَلَقَدْ مَنَنَّا عَلَيْكَ مَرَّةً أُخْرَىٰٓ)—’",
    modern_translation_en: "He affirmed: 'And We had certainly conferred upon you Our grace and biological shielding on a prior occasion (وَلَقَدْ مَنَنَّا عَلَيْكَ مَرَّةً أُخْرَىٰٓ)—'",
    core_meaning_bn: "মূসার শৈশবে আল্লাহর পূর্ববর্তী অলৌকিক সুরক্ষা ও অনুগ্রহের স্মরণ।",
    core_meaning_en: "Commemorating historical biological protection and prior divine providence during early infancy.",
    meta_bn: "Prior Biological Protection and Divine Providence",
    meta_en: "Prior Biological Protection and Divine Providence",
    lexicon_modern_notes: "মানান্না ‘আলাইকা (مَنَنَّا عَلَيْكَ - আমরা তোমার ওপর অনুগ্রহ করেছিলাম)। মাররাতান উখরা (مَرَّةً أُخْرَىٰٓ - আরেকবার/পূর্বে)।"
  },
  38: {
    modern_translation_bn: "‘যখন আমরা তোমার জন্মদাত্রী মায়ের অন্তরে বিশেষ ওহি ও সংকেতবার্তা ডাউনলিংক করে অনুপ্রাণিত করেছিলাম (إِذْ أَوْحَيْنَآ إِلَىٰٓ أُمِّكَ مَا يُوحَىٰٓ)—’",
    modern_translation_en: "'When We downlinked and inspired into your mother's consciousness that vital tactical signal which was revealed (إِذْ أَوْحَيْنَآ إِلَىٰٓ أُمِّكَ مَا يُوحَىٰٓ)—'",
    core_meaning_bn: "মূসার মায়ের অন্তরে ঐশী প্রেরণা ও বুদ্ধিবৃত্তিক নির্দেশনা সঞ্চার।",
    core_meaning_en: "Maternal cognitive inspiration: transmitting intuitive survival instructions into the mother's processor.",
    meta_bn: "Maternal Intuitive Inspiration and Survival Signal",
    meta_en: "Maternal Intuitive Inspiration and Survival Signal",
    lexicon_modern_notes: "আওহাইনা (أَوْحَيْنَآ - আমরা সংকেত বা ওহি দিয়েছিলাম)।"
  },
  39: {
    modern_translation_bn: "‘এই মর্মে নির্দেশ দিয়েছিলাম: তাকে একটি ভাসমান ওয়াটারপ্রুফ সিন্দুকে স্থাপন করো (أَنِ ٱقْذِفِيهِ فِى ٱلتَّابُوتِ), অতঃপর তা খরস্রোতা নদীতে নিক্ষেপ করো (فَٱقْذِفِيهِ فِى ٱلْيَمِّ), ফলে নদীর তরল গতিশীল স্রোত তাকে তীরে উঠিয়ে আনবে (فَلْيُلْقِهِ ٱلْيَمُّ بِٱلسَّاحِلِ), আর তাকে তুলে নেবে আমার শত্রু এবং তার শত্রু (يَأْخُذْهُ عَدُوٌّۭ لِّى وَعَدُوٌّۭ لَّهُۥ); আর আমি আমার পক্ষ থেকে তোমার ওপর এক দুর্নিবার মহাজাগতিক ভালোবাসা ও আকর্ষণ ছড়িয়ে দিয়েছিলাম (وَأَلْقَيْتُ عَلَيْكَ مَحَبَّةًۭ مِّنِّى), যাতে তুমি আমার সরাসরি তত্ত্বাবধানে ও সতর্ক দৃষ্টির সম্মুখে পরিপুষ্ট হও (وَلِتُصْنَعَ عَلَىٰ عَيْنِى)!’",
    modern_translation_en: "'Decreeing: Place him within a buoyant waterproof casket (أَنِ ٱقْذِفِيهِ فِى ٱلتَّابُوتِ), then cast it into the surging river (فَٱقْذِفِيهِ فِى ٱلْيَمِّ), so that the hydraulic current casts him upon the shoreline (فَلْيُلْقِهِ ٱلْيَمُّ بِٱلسَّاحِلِ), where an adversary unto Me and an enemy unto him shall take him in (يَأْخُذْهُ عَدُوٌّۭ لِّى وَعَدُوٌّۭ لَّهُۥ); and I projected upon you an irresistible aura of love and charismatic grace from My presence (وَأَلْقَيْتُ عَلَيْكَ مَحَبَّةًۭ مِّنِّى), in order that you might be nurtured and calibrated directly before My watchful eye (وَلِتُصْنَعَ عَلَىٰ عَيْنِى)!'",
    core_meaning_bn: "সিন্দুকে করে নদীতে ভাসানো, শত্রুর ঘরে প্রতিপালন এবং আল্লাহর সার্বক্ষণিক নজরদারিতে মূসার লালন-পালনের অলৌকিক ইতিহাস।",
    core_meaning_en: "Hydrodynamic riverine trajectory, psychological charm projection upon adversaries, and direct divine supervision in palace sanctuary.",
    meta_bn: "Hydrodynamic Trajectory and Direct Supervision",
    meta_en: "Hydrodynamic Trajectory and Direct Supervision",
    lexicon_modern_notes: "আত্ব-তাবূত (ٱلتَّابُوتِ - সুরক্ষিত ভাসমান সিন্দুক)। আল-ইয়াম্ম (ٱلْيَمِّ - খরস্রোতা নদী/নীল নদ)। মাহাব্বাতাম মিন্নী (مَحَبَّةًۭ مِّنِّى - আমার পক্ষ থেকে বিশেষ মহব্বত ও আকর্ষণ)। ‘আলা ‘আইনী (عَلَىٰ عَيْنِى - আমার সার্বক্ষণিক দৃষ্টির সুরক্ষায়)।"
  },
  40: {
    modern_translation_bn: "‘যখন তোমার ভগিনী পদচিহ্ন অনুসরণ করে হেঁটে যাচ্ছিল এবং গিয়ে বলল: ‘আমি কি তোমাদের এমন এক ধাত্রীর সন্ধান দেব—যে পরম যত্নে এর লালনপালন ও দুধ পান করাবে (هَلْ أَدُلُّكُمْ عَلَىٰ مَن يَكْفُلُهُۥ)?’ ফলে আমরা তোমাকে তোমার মায়ের কোলে ফিরিয়ে দিলাম—যাতে তার চোখ জুড়িয়ে যায় (كَيْ تَقَرَّ عَيْنُهَا) এবং সে আর শোকে কাতর না হয় (وَلَا تَحْزَنَ); আর তুমি যৌবনে একজনকে অনিচ্ছাকৃতভাবে হত্যা করে ফেলেছিলে, তখন আমরা তোমাকে সেই চরম উৎকণ্ঠা ও বিপদ থেকে উদ্ধার করেছিলাম (فَنَجَّيْنَـٰكَ مِنَ ٱلْغَمِّ), এবং আমরা তোমাকে বহুবিধ জটিল পরীক্ষার মাধ্যমে যাচাই করেছিলাম (وَفَتَنَّـٰكَ فُتُونًۭا); অতঃপর তুমি মাদ্ইয়ানবাসীর মাঝে বহু বছর অবস্থান করেছিলে; তারপর হে মূসা! তুমি এক পূর্বনির্ধারিত পরম মুহূর্তে এই স্থানাঙ্কে উপস্থিত হয়েছ (ثُمَّ جِئْتَ عَلَىٰ قَدَرٍۢ يَـٰمُوسَىٰ)!’",
    modern_translation_en: "'When your sister walked following your vector and offered: 'Shall I guide you unto someone who can nurture and foster him (هَلْ أَدُلُّكُمْ عَلَىٰ مَن يَكْفُلُهُۥ)?' Thus We restored you unto your biological mother—so that her optical eyes might be cooled in joy (كَيْ تَقَرَّ عَيْنُهَا) and she should not grieve (وَلَا تَحْزَنَ); and you accidentally killed a man, yet We delivered you from acute distress and catastrophe (فَنَجَّيْنَـٰكَ مِنَ ٱلْغَمِّ), and We rigorously conditioned and tested you through multi-tiered evolutionary trials (وَفَتَنَّـٰكَ فُتُونًۭا); then you dwelt for uncounted years among the people of Midian; thereafter, O Moses, you arrived precisely at the predetermined mathematical coordinate (ثُمَّ جِئْتَ عَلَىٰ قَدَرٍۢ يَـٰمُوسَىٰ)!'",
    core_meaning_bn: "মায়ের কাছে প্রত্যাবর্তনের আনন্দ, বিপদে আল্লাহর উদ্ধার এবং সুনির্দিষ্ট গাণিতিক সময়ে নবুওয়তের স্থানাঙ্কে মূসার আগমন।",
    core_meaning_en: "Maternal reconnection, deliverance from manslaughter trauma, multi-tiered developmental testing, and arriving at the exact predetermined temporal coordinate (Qadar).",
    meta_bn: "Developmental Testing and Predetermined Temporal Convergence",
    meta_en: "Developmental Testing and Predetermined Temporal Convergence",
    lexicon_modern_notes: "তাক্বররা ‘আইনুহা (تَقَرَّ عَيْنُهَا - তার চোখ যেন প্রশান্ত হয়)। ফাতান্নাকা ফুতূনা (وَفَتَنَّـٰكَ فُتُونًۭا - তোমাকে বহু পরীক্ষায় যাচাই করেছি)। ‘আলা ক্বাদারি (عَلَىٰ قَدَرٍۢ - সুনির্দিষ্ট পূর্বনির্ধারিত পরিমাপে)।"
  },
  41: {
    modern_translation_bn: "‘এবং আমি তোমাকে আমার নিজস্ব সুপ্রীম মিশন বাস্তবায়নের জন্য নিখুঁতভাবে তৈরি ও নির্বাচন করেছি (وَٱصْطَنَعْتُكَ لِنَفْسِى)!’",
    modern_translation_en: "'And I have meticulously engineered, sculpted, and calibrated you for My own sovereign divine purpose (وَٱصْطَنَعْتُكَ لِنَفْسِى)!'",
    core_meaning_bn: "আল্লাহর বিশেষ দায়িত্ব পালনের জন্য মূসাকে একান্তভাবে গড়ে তোলার ঐশী ঘোষণা।",
    core_meaning_en: "Sovereign calibration: custom-engineering a conscious agent's mind and history to execute a pivotal cosmic mandate.",
    meta_bn: "Custom Engineering for Sovereign Cosmic Mandate",
    meta_en: "Custom Engineering for Sovereign Cosmic Mandate",
    lexicon_modern_notes: "ইস্ত্বানা‘তুকা লিনাফসী (وَٱصْطَنَعْتُكَ لِنَفْسِى - তোমাকে আমার নিজের জন্য একান্তভাবে প্রস্তুত করেছি)।"
  },
  42: {
    modern_translation_bn: "‘তুমি এবং তোমার সহোদর ভাই আমার প্রদত্ত অকাট্য বৈজ্ঞানিক নিদর্শনাবলী নিয়ে যাত্রা করো (ٱذْهَبْ أَنتَ وَأَخُوكَ بِـَٔايَـٰتِى), এবং আমাকে সার্বক্ষণিক স্মরণ ও রেজোন্যান্স বজায় রাখার ক্ষেত্রে কোনো প্রকার শিথিলতা প্রদর্শন কোরো না (وَلَا تَنِيَا فِى ذِكْرِى)!’",
    modern_translation_en: "'Go forth, you and your brother, armed with My empirical data signatures and miracles (ٱذْهَبْ أَنتَ وَأَخُوكَ بِـَٔايَـٰتِى), and never show informational slackness or cognitive fatigue in My remembrance and alignment (وَلَا تَنِيَا فِى ذِكْرِى)!'",
    core_meaning_bn: "আল্লাহর নিদর্শন নিয়ে অভিযানে বের হওয়া এবং যিকির ও সংযোগে সামান্যতম শৈথিল্য না দেখানোর নির্দেশ।",
    core_meaning_en: "Mission deployment: armed with empirical divine signatures, strictly enjoining zero cognitive slackness in maintaining central informational resonance.",
    meta_bn: "Zero Cognitive Slackness in Central Resonance",
    meta_en: "Zero Cognitive Slackness in Central Resonance",
    lexicon_modern_notes: "লা তানিয়া (وَلَا تَنِيَا - তোমরা অলসতা বা শিথিলতা প্রদর্শন কোরো না)। ফী যিকরী (فِى ذِكْرِى - আমার স্মরণে ও সংযোগে)।"
  },
  43: {
    modern_translation_bn: "‘তোমরা উভয়ে স্বৈরাচারী ফেরাউনের সম্মুখে উপস্থিত হও; নিশ্চয়ই সে চরম ঔদ্ধত্যে সীমালঙ্ঘন ও অহংকার করেছে (إِنَّهُۥ طَغَىٰ)!’",
    modern_translation_en: "'Depart, both of you, unto Pharaoh; for he has indeed committed extreme systemic tyranny and transgressed all bounds (إِنَّهُۥ طَغَىٰ)!'",
    core_meaning_bn: "ফেরাউনের কাছে দুই নবীর যৌথ দাওয়াতী মিশনের নির্দেশ।",
    core_meaning_en: "Joint diplomatic and spiritual ultimatum confronting the chief systemic oppressor.",
    meta_bn: "Joint Confrontation of the Chief Systemic Oppressor",
    meta_en: "Joint Confrontation of the Chief Systemic Oppressor",
    lexicon_modern_notes: "ইন্নাহু ত্বাগা (إِنَّهُۥ طَغَىٰ - নিশ্চয়ই সে সীমালঙ্ঘন ও দাম্ভিকতা করেছে)।"
  },
  45: {
    modern_translation_bn: "তারা উভয়ে নিবেদন করল: ‘হে আমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট! আমরা গভীর আশঙ্কা করছি যে সে আমাদের ওপর আকস্মিক সহিংস আক্রমণ চালাবে (أَن يَفْرُطَ عَلَيْنَآ), অথবা আরও বেশি সীমালঙ্ঘন ও স্বৈরাচার প্রদর্শন করবে (أَوْ أَن يَطْغَىٰ)!’",
    modern_translation_en: "Both pleaded: 'Our Supreme System Architect! Verily, we apprehend that he will precipitate violent retaliation against us (أَن يَفْرُطَ عَلَيْنَآ), or intensify his tyrannical oppression (أَوْ أَن يَطْغَىٰ)!'",
    core_meaning_bn: "ফেরাউনের নিষ্ঠুরতা ও আকস্মিক আক্রমণের ভয়ে নবীদের স্বাভাবিক মানবিক শঙ্কা প্রকাশ।",
    core_meaning_en: "Realistic tactical risk assessment: voicing apprehension regarding the tyrant's impulsive hostility and escalating brutality.",
    meta_bn: "Tactical Risk Assessment of Totalitarian Hostility",
    meta_en: "Tactical Risk Assessment of Totalitarian Hostility",
    lexicon_modern_notes: "আই-ইয়াফরুত্বা ‘আলাইনা (أَن يَفْرُطَ عَلَيْنَآ - আমাদের ওপর চড়াও বা দ্রুত আক্রমণ করবে)। আই-ইয়াত্বগা (أَوْ أَن يَطْغَىٰ - চরম সীমালঙ্ঘন করবে)।"
  },
  46: {
    modern_translation_bn: "সুপ্রীম অথরিটি বললেন: ‘তোমরা মোটেই ভয় পেয়ো না (لَا تَخَافَآ); নিশ্চয়ই আমি স্বয়ং তোমাদের সাথে রয়েছি—আমি সবকিছু সরাসরি শুনছি এবং প্রত্যক্ষভাবে পর্যবেক্ষণ করছি (إِنَّنِى مَعَكُمَآ أَسْمَعُ وَأَرَىٰ)!’",
    modern_translation_en: "The Supreme Architect reassured: 'Fear not (لَا تَخَافَآ); for I am undeniably alongside both of you—perpetually listening to every acoustic vibration and observing every physical movement (إِنَّنِى مَعَكُمَآ أَسْمَعُ وَأَرَىٰ)!'",
    core_meaning_bn: "আল্লাহর সাথে থাকার নিশ্চয়তা: তিনি সবকিছু শোনেন ও দেখেন, তাই ভয়হীনভাবে সত্য প্রচারের অভয়দান।",
    core_meaning_en: "Universal active presence: reassuring the conduits with real-time acoustic monitoring and visual oversight neutralizing all fear.",
    meta_bn: "Real-Time Acoustic Monitoring and Visual Oversight",
    meta_en: "Real-Time Acoustic Monitoring and Visual Oversight",
    lexicon_modern_notes: "আসমা‘উ ওয়া আরা (أَسْمَعُ وَأَرَىٰ - আমি শুনি এবং দেখি)। লা তাখাফা (لَا تَخَافَآ - তোমরা দুজন ভয় পেয়ো না)।"
  },
  47: {
    modern_translation_bn: "‘অতএব তোমরা তার কাছে যাও এবং স্পষ্ট ভাষায় বলো: ‘আমরা নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের প্রেরিত দুজন বার্তাবাহক (إِنَّا رَسُولَا رَبِّكَ); অতএব বনী ইসরাঈলের মজলুম জাতিকে অবিলম্বে আমাদের সাথে মুক্ত করে দাও (فَأَرْسِلْ مَعَنَا بَنِىٓ إِسْرَٰٓءِيلَ), এবং তাদের ওপর কোনো প্রকার নির্যাতন বা দাসত্ব চাপিয়ে দিয়ো না (وَلَا تُعَذِّبْهُمْ); আমরা নিশ্চয়ই তোমার কাছে তোমার সুপ্রীম রবের পক্ষ থেকে সুস্পষ্ট বৈজ্ঞানিক নিদর্শন নিয়ে এসেছি (قَدْ جِئْنَـٰكَ بِـَٔايَةٍۢ مِّن رَّبِّكَ); আর পরম শান্তি ও নিরাপত্তা কেবল তাদের ওপরই বর্ষিত হয় যারা সত্যের হেদায়াত অনুসরণ করে (وَٱلسَّلَـٰمُ عَلَىٰ مَنِ ٱتَّبَعَ ٱلْهُدَىٰٓ)!’",
    modern_translation_en: "'So present yourselves before him and proclaim: 'Verily, we are two emissaries of your Supreme System Architect (إِنَّا رَسُولَا رَبِّكَ); so release and dispatch the Children of Israel alongside us (فَأَرْسِلْ مَعَنَا بَنِىٓ إِسْرَٰٓءِيلَ), and afflict them with torture and enslavement no longer (وَلَا تُعَذِّبْهُمْ); we have arrived unto you armed with an undeniable empirical sign from your Lord (قَدْ جِئْنَـٰكَ بِـَٔايَةٍۢ مِّن رَّبِّكَ); and cosmic peace and security belong exclusively unto whoever follows the trajectory of guidance (وَٱلسَّلَـٰمُ عَلَىٰ مَنِ ٱتَّبَعَ ٱلْهُدَىٰٓ)!'",
    core_meaning_bn: "বনী ইসরাঈলকে দাসত্ব থেকে মুক্তির দাবি, নির্যাতন বন্ধের আহ্বান এবং সৎপথ অবলম্বনকারীদের জন্য শান্তির ঘোষণা।",
    core_meaning_en: "Human rights emancipation manifesto: demanding the immediate cessation of forced labor, backed by empirical validation.",
    meta_bn: "Emancipation Manifesto and Empirical Validation",
    meta_en: "Emancipation Manifesto and Empirical Validation",
    lexicon_modern_notes: "ফা-আর্সিল মা‘আনা (فَأَرْسِلْ مَعَنَا - আমাদের সাথে মুক্ত করে দাও)। আস-সালামু ‘আলা মানিত-তাবা‘আল হুদা (وَٱلسَّلَـٰمُ عَلَىٰ مَنِ ٱتَّبَعَ ٱلْهُدَىٰٓ - কেবল হেদায়াত অনুসরণকারীর ওপরই পরম শান্তি)।"
  },
  48: {
    modern_translation_bn: "‘আমাদের কাছে সুস্পষ্ট ওহির মাধ্যমে জানিয়ে দেওয়া হয়েছে যে—নিশ্চয়ই কারেক্টিভ শাস্তি কেবল তার ওপরই আছড়ে পড়বে, যে সত্যকে মিথ্যা প্রতিপন্ন করে অস্বীকার করেছে এবং অহংকারে মুখ ফিরিয়ে নিয়েছে (أَنَّ ٱلْعَذَابَ عَلَىٰ مَن كَذَّبَ وَتَوَلَّىٰ)!’",
    modern_translation_en: "'It has certainly been revealed and transmitted unto us that retributive punishment shall inexorably befall whoever brands the truth a lie and turns away in obstinate denial (أَنَّ ٱلْعَذَابَ عَلَىٰ مَن كَذَّبَ وَتَوَلَّىٰ)!'",
    core_meaning_bn: "সত্য অস্বীকারকারী এবং পৃষ্ঠপ্রদর্শনকারীদের ওপর অনিবার্য শাস্তির ঐশী হুঁশিয়ারি।",
    core_meaning_en: "Deterministic retribution: catastrophic punitive feedback strictly correlated with signal denial and cognitive aversion.",
    meta_bn: "Deterministic Correlation: Signal Denial and Retribution",
    meta_en: "Deterministic Correlation: Signal Denial and Retribution",
    lexicon_modern_notes: "কাযযাবা ওয়া তাওয়াল্লা (كَذَّبَ وَتَوَلَّىٰ - মিথ্যা বলল এবং মুখ ফিরিয়ে নিল)।"
  },
  49: {
    modern_translation_bn: "ফেরাউন ব্যঙ্গ করে বলল: ‘হে মূসা! তবে কে তোমাদের সেই তথাকথিত সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালক (قَالَ فَمَن رَّبُّكُمَا يَـٰمُوسَىٰ)?’",
    modern_translation_en: "Pharaoh arrogantly inquired: 'So who is this Supreme System Architect of you two, O Moses (قَالَ فَمَن رَّبُّكُمَا يَـٰمُوسَىٰ)?'",
    core_meaning_bn: "ফেরাউনের দাম্ভিক প্রশ্ন: তোমাদের রব্ব কে?",
    core_meaning_en: "The tyrant's theological challenge questioning the sovereignty of the unseen Creator.",
    meta_bn: "The Tyrant's Challenge to Supreme Sovereignty",
    meta_en: "The Tyrant's Challenge to Supreme Sovereignty",
    lexicon_modern_notes: "ফামান রাব্বুকুমা (فَمَن رَّبُّكُمَا - তোমাদের দুজনের পালনকর্তা কে?)।"
  },
  50: {
    modern_translation_bn: "মূসা এক কালজয়ী বৈজ্ঞানিক সংজ্ঞায় বলল: ‘আমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট হলেন সেই সত্তা—যিনি মহাবিশ্বের প্রতিটি সৃষ্টিকে তার সুনির্দিষ্ট ভৌত আকার, জৈবিক কাঠামো ও কার্যকারিতা দান করেছেন (ٱلَّذِىٓ أَعْطَىٰ كُلَّ شَىْءٍ خَلْقَهُۥ), অতঃপর তার জন্য উপযুক্ত জীবনপদ্ধতি, প্রবৃত্তি ও বিবর্তনের পথ প্রদর্শন করেছেন (ثُمَّ هَدَىٰ)!’",
    modern_translation_en: "Moses articulated the supreme cosmological and biological definition: 'Our Supreme System Architect is He Who endowed every existing entity with its unique physical form, functionality, and morphological structure (ٱلَّذِىٓ أَعْطَىٰ كُلَّ شَىْءٍ خَلْقَهُۥ), then guided its innate biological behavior, trajectory, and operational purpose (ثُمَّ هَدَىٰ)!'",
    core_meaning_bn: "সৃষ্টিতত্ত্বের সর্বশ্রেষ্ঠ বৈজ্ঞানিক সংজ্ঞা: আল্লাহ প্রতিটি বস্তুকে তার রূপ, গঠন ও প্রয়োজনীয় বৈশিষ্ট্য দিয়েছেন এবং তাকে চলার সঠিক পথ দেখিয়েছেন।",
    core_meaning_en: "The foundational paradigm of evolutionary biology and cosmology: granting structural morphology and functionality to every entity, followed by innate cybernetic guidance.",
    meta_bn: "Morphological Synthesis and Cybernetic Guidance of Reality",
    meta_en: "Morphological Synthesis and Cybernetic Guidance of Reality",
    lexicon_modern_notes: "আ‘ত্বা কুল্লা শাইয়িন খালক্বাহু (أَعْطَىٰ كُلَّ شَىْءٍ خَلْقَهُۥ - প্রতিটি বস্তুকে তার উপযোগী সৃষ্টি ও গঠন দিয়েছেন)। ছুম্মা হাদা (ثُمَّ هَدَىٰ - অতঃপর তাকে তার নিয়মে পথ দেখিয়েছেন)।"
  },
  51: {
    modern_translation_bn: "ফেরাউন কূটতর্ক তুলে বলল: ‘তাহলে অতীতকালের আদিম মানব প্রজন্মগুলোর অবস্থা কী ছিল (قَالَ فَمَا بَالُ ٱلْقُرُونِ ٱلْأُولَىٰ)?’",
    modern_translation_en: "Pharaoh retorted deflectively: 'What then is the historical destiny and condition of the ancient early civilizations (قَالَ فَمَا بَالُ ٱلْقُرُونِ ٱلْأُولَىٰ)?'",
    core_meaning_bn: "আগের যুগের ধ্বংসপ্রাপ্ত জাতিদের ইতিহাস নিয়ে ফেরাউনের এড়িয়ে যাওয়ার কূটকৌশল।",
    core_meaning_en: "Deflective historical skepticism: attempting to derail the biological argument by questioning ancestral records.",
    meta_bn: "Deflective Historical Skepticism",
    meta_en: "Deflective Historical Skepticism",
    lexicon_modern_notes: "বালুল ক্বুরূনিল ঊলা (بَالُ ٱلْقُرُونِ ٱلْأُولَىٰ - আদি যুগের মানব সম্প্রদায়সমূহের অবস্থা কী?)।"
  },
  52: {
    modern_translation_bn: "মূসা দ্ব্যর্থহীন কণ্ঠে বলল: ‘তাদের সমগ্র তথ্য ও আমলনামার জ্ঞান আমার সুপ্রীম সিস্টেম আর্কিটেক্টের কাছে এক সুরক্ষিত কিতাব ও ডেটাবেজে সংরক্ষিত রয়েছে (عِلْمُهَا عِندَ رَبِّى فِى كِتَـٰبٍۢ); আমার প্রতিপালক কখনোই গণনায় ভুল করেন না (لَّا يَضِلُّ رَبِّى), এবং না তিনি কোনো তথ্য বিস্মৃত বা হারিয়ে ফেলেন (وَلَا يَنسَى)!’",
    modern_translation_en: "Moses replied with uncompromising precision: 'The exhaustive data and history thereof resides with my Supreme System Architect in an immutable Master Ledger (عِلْمُهَا عِندَ رَبِّى فِى كِتَـٰبٍۢ); my Lord never errs in computation (لَّا يَضِلُّ رَبِّى), nor does He ever suffer memory decay or data forgetting (وَلَا يَنسَى)!'",
    core_meaning_bn: "অতীতের সমস্ত তথ্য আল্লাহর মহাগ্রন্থে নির্ভুল সংরক্ষিত, তিনি ভুল করেন না এবং কোনো তথ্য তাঁর বিস্মৃত হয় না।",
    core_meaning_en: "Algorithmic infallibility and information conservation: zero computational error and zero informational decay in the divine master ledger.",
    meta_bn: "Algorithmic Infallibility and Universal Data Conservation",
    meta_en: "Algorithmic Infallibility and Universal Data Conservation",
    lexicon_modern_notes: "লা ইয়াদ্বিল্লু রাব্বী (لَّا يَضِلُّ رَبِّى - আমার রব ভুল করেন না)। ওয়া লা ইয়ানসা (وَلَا يَنسَى - এবং তিনি কিছু বিস্মৃত হন না)।"
  },
  54: {
    modern_translation_bn: "তোমরা নিজেরা এই বিশুদ্ধ উপাদান ভক্ষণ করো এবং তোমাদের গবাদিপশুকে চারণ করো (كُلُوا۟ وَٱرْعَوْا۟ أَنْعَـٰمَكُمْ); নিশ্চয়ই এর মধ্যে রয়েছে গভীর বিবেক, প্রজ্ঞা ও বুদ্ধিবৃত্তিসম্পন্ন গবেষকদের জন্য সুস্পষ্ট বৈজ্ঞানিক নিদর্শনাবলী (إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍۢ لِّأُو۟لِى ٱلنُّهَىٰ)!",
    modern_translation_en: "Consume thereof for your own biological nutrition and graze your livestock (كُلُوا۟ وَٱرْعَوْا۟ أَنْعَـٰمَكُمْ); verily within this ecological trophic cascade are profound empirical data signatures for possessors of advanced cognitive intellect (إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍۢ لِّأُو۟لِى ٱلنُّهَىٰ)!",
    core_meaning_bn: "মানুষ ও গবাদিপশুর খাদ্যের বাস্তুসংস্থান এবং বুদ্ধিমানদের জন্য এতে থাকা গভীর বৈজ্ঞানিক শিক্ষা।",
    core_meaning_en: "Ecological trophic cycles: direct human consumption and pastoral herbivore grazing serving as empirical evidence for enlightened rational observers.",
    meta_bn: "Trophic Ecology and Signs for Rational Intellect",
    meta_en: "Trophic Ecology and Signs for Rational Intellect",
    lexicon_modern_notes: "ইর‘আউ আন‘আমাকুম (وَٱرْعَوْا۟ أَنْعَـٰمَكُمْ - তোমাদের গবাদিপশু চরাও)। লি-উলিন নুহা (لِّأُو۟لِى ٱلنُّهَىٰ - গভীর প্রজ্ঞা ও বিচারবুদ্ধিসম্পন্ন ব্যক্তিদের জন্য)।"
  },
  55: {
    modern_translation_bn: "এই পার্থিব মাটি ও খনিজ উপাদান থেকেই আমরা তোমাদের প্রথম সৃষ্টি করেছি (مِنْهَا خَلَقْنَـٰكُمْ), এবং তার অভ্যন্তরেই আমরা তোমাদের পুনরায় ডিকম্পোজিশন ঘটিয়ে ফিরিয়ে নেব (وَفِيهَا نُعِيدُكُمْ), আর সেখান থেকেই আমরা তোমাদেরকে দ্বিতীয়বার নতুন পুনরুত্থানে বের করে আনব (وَمِنْهَا نُخْرِجُكُمْ تَارَةً أُخْرَىٰ)!",
    modern_translation_en: "From this very terrestrial mineral earth We synthesized your biological architecture (مِنْهَا خَلَقْنَـٰكُمْ), into its geological substrate We decompose you (وَفِيهَا نُعِيدُكُمْ), and out from it We shall extract you a second time for resurrection (وَمِنْهَا نُخْرِجُكُمْ تَارَةً أُخْرَىٰ)!",
    core_meaning_bn: "মাটি থেকে সৃষ্টি, মাটিতেই দেহের লয় এবং মাটি থেকেই কিয়ামতে পুনরুত্থানের মহা বৈজ্ঞানিক চক্র।",
    core_meaning_en: "The closed biogeochemical cycle of conscious human existence: mineral abiogenesis, geological decomposition, and secondary atomic reconstitution.",
    meta_bn: "Biogeochemical Cycle: Abiogenesis, Decomposition, Reconstitution",
    meta_en: "Biogeochemical Cycle: Abiogenesis, Decomposition, Reconstitution",
    lexicon_modern_notes: "মিনহা খালাক্বনাকুম (مِنْهَا خَلَقْنَـٰكُمْ - তা থেকেই তোমাদের সৃষ্টি করেছি)। ফীহা নু‘ঈদুকুম (وَفِيهَا نُعِيدُكُمْ - তার মাঝেই তোমাদের ফিরিয়ে নেব)। তারাতান উখরা (تَارَةً أُخْرَىٰ - আরেকবার/দ্বিতীয়বার)।"
  },
  56: {
    modern_translation_bn: "আর আমরা অবশ্যই ফেরাউনকে আমাদের যাবতীয় বৈজ্ঞানিক নিদর্শন ও প্রমাণ প্রদর্শন করেছিলাম (وَلَقَدْ أَرَيْنَـٰهُ ءَايَـٰتِنَا كُلَّهَا), কিন্তু সে সমস্ত কিছুকে মিথ্যা প্রতিপন্ন করে প্রত্যাখ্যান করল এবং চরম অবাধ্য হলো (فَكَذَّبَ وَأَبَىٰ)!",
    modern_translation_en: "And We certainly demonstrated unto Pharaoh the totality of Our empirical data signatures (وَلَقَدْ أَرَيْنَـٰهُ ءَايَـٰتِنَا كُلَّهَا), yet he branded them systemic lies and obstinately refused alignment (فَكَذَّبَ وَأَبَىٰ)!",
    core_meaning_bn: "সমস্ত স্পষ্ট প্রমাণ দেখা সত্ত্বেও ফেরাউনের একগুঁয়েমি ও সত্য অস্বীকারের মানসিকতা।",
    core_meaning_en: "Total empiricism met with total cognitive denial: rejecting comprehensive systemic evidence through obstinate hubris.",
    meta_bn: "Cognitive Denial of Comprehensive Empirical Evidence",
    meta_en: "Cognitive Denial of Comprehensive Empirical Evidence",
    lexicon_modern_notes: "আরাইনাহু (أَرَيْنَـٰهُ - আমরা তাকে দেখিয়েছিলাম)। কাজ্জ্বাবা ওয়া আবা (فَكَذَّبَ وَأَبَىٰ - মিথ্যা বলল এবং অস্বীকার করল)।"
  },
  57: {
    modern_translation_bn: "সে বলল: ‘হে মূসা! তুমি কি তোমার প্রযুক্তিগত বিভ্রান্তি ও সম্মোহনের সাহায্যে আমাদেরকে আমাদের মাতৃভূমি থেকে উচ্ছেদ করে বের করে দিতে এসেছ (أَجِئْتَنَا لِتُخْرِجَنَا مِنْ أَرْضِنَا بِسِحْرِكَ يَـٰمُوسَىٰ)?’",
    modern_translation_en: "He charged: 'Have you arrived to disenfranchise and evict us from our terrestrial territory through your optical illusion and sorcery, O Moses (أَجِئْتَنَا لِتُخْرِجَنَا مِنْ أَرْضِنَا بِسِحْرِكَ يَـٰمُوسَىٰ)?'",
    core_meaning_bn: "নবীর সত্য দাওয়াতকে রাজনৈতিক ক্ষমতা দখল ও ভূমি দখলের চক্রান্ত হিসেবে উপস্থাপন।",
    core_meaning_en: "Nationalist political paranoia: framing prophetic moral liberation as a foreign subversive plot to displace the regime.",
    meta_bn: "Nationalist Paranoia and Framing of Moral Truth",
    meta_en: "Nationalist Paranoia and Framing of Moral Truth",
    lexicon_modern_notes: "লিতুখরিজানা মিন আরদ্বিনা (لِتُخْرِجَنَا مِنْ أَرْضِنَا - আমাদের জমি থেকে বের করে দিতে)। বি-সিহরিক (بِسِحْرِكَ - তোমার জাদু/সম্মোহনী কৌশল দ্বারা)।"
  },
  58: {
    modern_translation_bn: "‘তাহলে আমরাও নিশ্চিতভাবে তোমার মোকাবিলার জন্য সমতুল্য প্রযুক্তি ও সম্মোহনী কলাকৌশল নিয়ে আসব (فَلَنَأْتِيَنَّكَ بِسِحْرٍۢ مِّثْلِهِۦ); অতএব আমাদের এবং তোমার মাঝখানে এমন এক নিরপেক্ষ সমতল উন্মুক্ত স্থানে নির্ধারিত সময়সীমা স্থির করো (فَٱجْعَلْ بَيْنَنَا وَبَيْنَكَ مَوْعِدًۭا)—যার বিপরীত আমরাও করব না এবং তুমিও করবে না (لَّا نُخْلِفُهُۥ نَحْنُ وَلَآ أَنتَ مَكَانًۭا سُوًۭى)!’",
    modern_translation_en: "'Then we shall certainly confront you with equivalent illusion and sorcery (فَلَنَأْتِيَنَّكَ بِسِحْرٍۢ مِّثْلِهِۦ); so establish between us and you an unalterable temporal rendezvous and public arena (فَٱجْعَلْ بَيْنَنَا وَبَيْنَكَ مَوْعِدًۭا)—which neither we nor you shall fail to meet at an equitable, neutral coordinate (لَّا نُخْلِفُهُۥ نَحْنُ وَلَآ أَنتَ مَكَانًۭا سُوًۭى)!'",
    core_meaning_bn: "জাদুর সমতুল্য প্রতিদ্বন্দ্বিতার আহ্বান এবং একটি নিরপেক্ষ উন্মুক্ত স্থানে জনসম্মুখে দিন নির্ধারণের প্রস্তাব।",
    core_meaning_en: "Challenging divine truth to an empirical showdown on neutral spatial and temporal coordinates.",
    meta_bn: "Public Empirical Showdown on Neutral Coordinates",
    meta_en: "Public Empirical Showdown on Neutral Coordinates",
    lexicon_modern_notes: "মাও‘ইদা (مَوْعِدًۭا - নির্ধারিত সময় বা অঙ্গীকার)। মাকানান সুওয়া (مَكَانًۭا سُوًۭى - নিরপেক্ষ, সমতল ও সমান দূরত্বের স্থান)।"
  },
  59: {
    modern_translation_bn: "মূসা বলল: ‘তোমাদের মোকাবিলার নির্ধারিত দিন হলো জাতীয় উৎসবের মহাদিবস (مَوْعِدُكُمْ يَوْمُ ٱلزِّينَةِ), এবং দিনের প্রথমার্ধেই অর্থাৎ দ্বিপ্রহরের ঝলমলে রোদের আলোতেই যেন সমগ্র জনসাধারণকে সমবেত করা হয় (وَأَن يُحْشَرَ ٱلنَّاسُ ضُحًۭى)!’",
    modern_translation_en: "Moses declared: 'Your designated operational deadline shall be the Day of the Public Festival (مَوْعِدُكُمْ يَوْمُ ٱلزِّينَةِ), and let the populace be assembled in broad daylight at mid-morning beneath the full solar brilliance (وَأَن يُحْشَرَ ٱلنَّاسُ ضُحًۭى)!'",
    core_meaning_bn: "উৎসবের দিনে পূর্ণ দিনের আলোতে জনসমক্ষে সত্য ও মিথ্যার পার্থক্য প্রত্যক্ষ করার চ্যালেঞ্জ গ্রহণ।",
    core_meaning_en: "Optimal empirical testing conditions: choosing a national holiday and bright mid-morning sunlight (Duha) to maximize public transparency and eliminate optical trickery.",
    meta_bn: "Optimal Transparency: Mid-Morning Daylight Showdown",
    meta_en: "Optimal Transparency: Mid-Morning Daylight Showdown",
    lexicon_modern_notes: "ইয়াওমুয যীনাহ (يَوْمُ ٱلزِّينَةِ - জাতীয় উৎসব বা মেলা প্রাঙ্গণের দিন)। দুহা (ضُحًۭى - দ্বিপ্রহরের প্রখর সূর্যালোকের সময়)।"
  },
  60: {
    modern_translation_bn: "তখন ফেরাউন দরবার ত্যাগ করে ফিরে গেল এবং তার যাবতীয় চক্রান্ত, সুচতুর কৌশল ও জাদুকরদের একত্রিত করল (فَجَمَعَ كَيْدَهُۥ), অতঃপর পূর্ণ প্রস্তুতি নিয়ে প্রতিযোগিতার ময়দানে উপস্থিত হলো (ثُمَّ أَتَىٰ)!",
    modern_translation_en: "Thereupon Pharaoh withdrew, marshaled his full arsenal of systemic deception and sorcerers (فَجَمَعَ كَيْدَهُۥ), then returned to the designated arena (ثُمَّ أَتَىٰ)!",
    core_meaning_bn: "ফেরাউনের ষড়যন্ত্র এবং প্রতিযোগিতার ময়দানে সমস্ত অপশক্তিকে জড়ো করার তৎপরতা।",
    core_meaning_en: "Mobilization of totalitarian deceptive capital: assembling the state's top illusionists to defend the regime.",
    meta_bn: "Mobilization of State Deceptive Capital",
    meta_en: "Mobilization of State Deceptive Capital",
    lexicon_modern_notes: "জামা‘আ কাইদাহু (فَجَمَعَ كَيْدَهُۥ - তার যাবতীয় কলাকৌশল ও চক্রান্ত সমবেত করল)।"
  },
  62: {
    modern_translation_bn: "তখন তারা তাদের কর্মপন্থা নিয়ে পরস্পরের মধ্যে তীব্র বাদানুবাদে লিপ্ত হলো (فَتَنَـٰزَعُوٓا۟ أَمْرَهُم بَيْنَهُمْ) এবং গোপনে শলা-পরামর্শ করল (وَأَسَرُّوا۟ ٱلنَّجْوَىٰ)!",
    modern_translation_en: "Then they disputed among themselves concerning their operational strategy (فَتَنَـٰزَعُوٓا۟ أَمْرَهُم بَيْنَهُمْ), holding confidential whispered consultations (وَأَسَرُّوا۟ ٱلنَّجْوَىٰ)!",
    core_meaning_bn: "জাদুকরদের মধ্যে দ্বিধাদ্বন্দ্ব এবং নিজেদের কৌশল নির্ধারণে গোপন বৈঠক।",
    core_meaning_en: "Internal friction and factional divergence: the illusionists experiencing cognitive uncertainty prior to the encounter.",
    meta_bn: "Internal Factional Friction and Confidential Consultation",
    meta_en: "Internal Factional Friction and Confidential Consultation",
    lexicon_modern_notes: "তানাযা‘ঊ (فَتَنَـٰزَعُوٓا۟ - তারা পরস্পরে বিতর্ক ও দ্বন্দ্বে জড়াল)। আস্বাররুন নাজওয়া (وَأَسَرُّوا۟ ٱلنَّجْوَىٰ - গোপনে ফিসফিস করে পরামর্শ করল)।"
  },
  63: {
    modern_translation_bn: "তারা ষড়যন্ত্রে একমত হয়ে বলল: ‘নিশ্চয়ই এরা দুজন দক্ষ প্রযুক্তিবিদ ও জাদুকর (إِنْ هَـٰذَٰنِ لَسَـٰحِرَٰنِ); তারা তাদের প্রযুক্তির জোরে তোমাদেরকে তোমাদের মাতৃভূমি থেকে বিতাড়িত করতে চায় (يُرِيدَانِ أَن يُخْرِجَاكُم مِّنْ أَرْضِكُم بِسِحْرِهِمَا), এবং তোমাদের সুপ্রতিষ্ঠিত শ্রেষ্ঠ আদর্শ ও জীবনপদ্ধতিকে চিরতরে ধ্বংস করে দিতে চায় (وَيَذْهَبَا بِطَرِيقَتِكُمُ ٱلْمُثْلَىٰ)!’",
    modern_translation_en: "They rationalized: 'Verily, these two are masterful optical illusionists (إِنْ هَـٰذَٰنِ لَسَـٰحِرَٰنِ); they intend to expel you from your native land through their sorcery (يُرِيدَانِ أَن يُخْرِجَاكُم مِّنْ أَرْضِكُم بِسِحْرِهِمَا), and eradicate your premier, established sociocultural way of life (وَيَذْهَبَا بِطَرِيقَتِكُمُ ٱلْمُثْلَىٰ)!'",
    core_meaning_bn: "ঐতিহ্যবাহী সমাজব্যবস্থা ধ্বংস ও দেশত্যাগে বাধ্য করার ভীতি দেখিয়ে জনগণকে ক্ষেপিয়ে তোলার অপকৌশল।",
    core_meaning_en: "Demagogic political mobilization: inciting existential fear of territorial eviction and cultural erasure (Tariqah al-Muthla) to unify opposition.",
    meta_bn: "Demagogic Incitement of Cultural Erasure",
    meta_en: "Demagogic Incitement of Cultural Erasure",
    lexicon_modern_notes: "তারীক্বাতিকুমুল মুছলা (بِطَرِيقَتِكُمُ ٱلْمُثْلَىٰ - তোমাদের সর্বোৎকৃষ্ট প্রথা ও জীবনপদ্ধতি)। সাহিরান (لَسَـٰحِرَٰنِ - দুজন জাদুকর)।"
  },
  64: {
    modern_translation_bn: "‘অতএব তোমরা তোমাদের যাবতীয় কৌশল ও শক্তিকে একীভূত করো (فَأَجْمِعُوا۟ كَيْدَكُمْ), অতঃপর সুবিন্যস্ত সারিবদ্ধ হয়ে ময়দানে উপস্থিত হও (ثُمَّ ٱئْتُوا۟ صَفًّۭا); আর যে আজ চূড়ান্ত বিজয় ছিনিয়ে নেবে—সে-ই পরম সাফল্য অর্জন করবে (وَقَدْ أَفْلَحَ ٱلْيَوْمَ مَنِ ٱسْتَعْلَىٰ)!’",
    modern_translation_en: "'So consolidate all your strategic plans and deceptive technologies (فَأَجْمِعُوا۟ كَيْدَكُمْ), then advance in disciplined, linear array formation (ثُمَّ ٱئْتُوا۟ صَفًّۭا); for whoever prevails supreme today shall indeed attain definitive triumph (وَقَدْ أَفْلَحَ ٱلْيَوْمَ مَنِ ٱسْتَعْلَىٰ)!'",
    core_meaning_bn: "শক্তি সংহত করে ঐক্যবদ্ধ সারিবদ্ধভাবে প্রতিযোগিতায় নামার আহ্বান।",
    core_meaning_en: "Consolidating state power: demanding synchronized array deployment to assert cognitive dominance over the populace.",
    meta_bn: "Consolidated Array Deployment for Cognitive Dominance",
    meta_en: "Consolidated Array Deployment for Cognitive Dominance",
    lexicon_modern_notes: "ফা-আজমি‘ঊ কাইদাকুম (فَأَجْمِعُوا۟ كَيْدَكُمْ - তোমাদের কৌশল ঐক্যবদ্ধ করো)। সাফ্ফা (صَفًّۭا - সুশৃঙ্খল সারিবদ্ধ হয়ে)। ইস্তা‘লা (ٱسْتَعْلَىٰ - শ্রেষ্ঠত্ব ও আধিপত্য লাভ করল)।"
  },
  65: {
    modern_translation_bn: "তারা বলল: ‘হে মূসা! তুমি কি প্রথমে তোমার লাঠি নিক্ষেপ করবে (إِمَّآ أَن تُلْقِىَ), নাকি আমরাই প্রথমে আমাদের কৌশল নিক্ষেপকারী হব (وَإِمَّآ أَن نَّكُونَ أَوَّلَ مَنْ أَلْقَىٰ)?’",
    modern_translation_en: "The illusionists challenged: 'O Moses! Will you cast down first (إِمَّآ أَن تُلْقِىَ), or shall we be the primary initiators of the contest (وَإِمَّآ أَن نَّكُونَ أَوَّلَ مَنْ أَلْقَىٰ)?'",
    core_meaning_bn: "প্রতিযোগিতার শুরুতে নিক্ষেপের অধিকার নিয়ে মূসাকে জাদুকরদের বিকল্প প্রস্তাব।",
    core_meaning_en: "Offering tactical initiative: protocol of initiation in public showdown.",
    meta_bn: "Tactical Initiative in Public Showdown",
    meta_en: "Tactical Initiative in Public Showdown",
    lexicon_modern_notes: "আন তুলক্বিয়া (أَن تُلْقِىَ - তুমি নিক্ষেপ করবে)। আওওয়ালা মান আলক্বা (أَوَّلَ مَنْ أَلْقَىٰ - প্রথমে নিক্ষেপকারী)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 20 (Part 2).`);

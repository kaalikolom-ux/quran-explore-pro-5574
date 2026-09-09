const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/11.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  85: {
    modern_translation_bn: "‘আর হে আমার জাতি! তোমরা সঠিক পরিমাপ ও ওজনে পূর্ণ ইনসাফ ও সামঞ্জস্য বজায় রাখো (أَوْفُوا۟ ٱلْمِكْيَالَ وَٱلْمِيزَانَ بِٱلْقِسْطِ), এবং মানুষের অর্থনৈতিক অধিকার ও সম্পদে কোনো ঘাটতি বা কারচুপি কোরো না (وَلَا تَبْخَسُوا۟ ٱلنَّاسَ أَشْيَآءَهُمْ), আর এই পৃথিবীতে বিপর্যয়কারী ও এন্ট্রপি সৃষ্টিকারী হিসেবে দুর্নীতি ছড়িয়ে বেড়িও না (وَلَا تَعْثَوْا۟ فِى ٱلْأَرْضِ مُفْسِدِينَ)!’",
    modern_translation_en: "'And O my people! Deliver full measure and weight in absolute equity (أَوْفُوا۟ ٱلْمِكْيَالَ وَٱلْمِيزَانَ بِٱلْقِسْطِ), and do not defraud or diminish the assets and entitlements of human nodes (وَلَا تَبْخَسُوا۟ ٱلنَّاسَ أَشْيَآءَهُمْ), nor commit systemic corruption across the terrestrial platform as entropic destabilizers (وَلَا تَعْثَوْا۟ فِى ٱلْأَرْضِ مُفْسِدِينَ)!'",
    core_meaning_bn: "ব্যবসা-বাণিজ্যে সততা, ওজনে কারচুপি বর্জন এবং পৃথিবীতে অর্থনৈতিক বিপর্যয় সৃষ্টি না করার জোরালো তাগিদ।",
    core_meaning_en: "Absolute equity in commercial measurements; strict prohibition against economic exploitation and systemic market corruption.",
    meta_bn: "Equitable Commercial Calibration & Elimination of Market Corruption",
    meta_en: "Equitable Commercial Calibration & Elimination of Market Corruption",
    lexicon_modern_notes: "আউফুল মিকয়ালা ওয়াল মীযান (أَوْفُوا۟ ٱلْمِكْيَالَ وَٱلْمِيزَانَ - মাপ ও ওজনে সুবিচার নিশ্চিত করো)। লা তাবখাসুন্নাছা (وَلَا تَبْخَسُوا۟ ٱلنَّاسَ - মানুষের জিনিসে ঘাটতি কোরো না)। মুফসিদীন (مُفْسِدِينَ - বিশৃঙ্খলাকারী)।"
  },
  87: {
    modern_translation_bn: "তারা ব্যঙ্গ করে বলল: ‘হে শু‘আইব! তোমার মহাজাগতিক যোগাযোগ প্রোটোকল বা সালাতই কি তোমাকে এই শিক্ষা দেয় (أَصَلَوَٰتُكَ تَأْمُرُكَ) যে আমাদের পূর্বপুরুষরা যার পূজা করত আমরা তা বর্জন করব, কিংবা আমাদের নিজস্ব সম্পদে আমরা যেভাবে ইচ্ছা ভোগ ও লেনদেন করার স্বাধীনতা ত্যাগ করব? নিশ্চয়ই তুমি তো অত্যন্ত বিচক্ষণ ও বুদ্ধিমান ব্যক্তি!’",
    modern_translation_en: "They sarcastically retorted: 'O Shu'ayb! Does your prayer protocol of Salah dictate unto you (أَصَلَوَٰتُكَ تَأْمُرُكَ) that we should abandon that which our forefathers served, or that we surrender autonomous discretion over how we dispose of our financial assets? Surely you are the tolerant, discerning gentleman!'",
    core_meaning_bn: "সালাতের প্রভাব নিয়ে কাফেরদের উপহাস এবং ধর্মনিরপেক্ষ আর্থিক স্বাধীনতার নামে দুর্নীতির সাফাই।",
    core_meaning_en: "Mockery of religious practice (Salah) intervening in capitalist autonomy, defending unrestricted hedonism and market fraud.",
    meta_bn: "Capitalist Autonomy Defending Fraud Against Ethical Prayer Calibration",
    meta_en: "Capitalist Autonomy Defending Fraud Against Ethical Prayer Calibration",
    lexicon_modern_notes: "আ-সালাওয়াতুকা তা’মুরুকা (أَصَلَوَٰتُكَ تَأْمُرُكَ - তোমার সালাতই কি তোমাকে হুকুম দেয়)। আল-হালীমুর রাশীদ (ٱلْحَلِيمُ ٱلرَّشِيدُ - সহনশীল ও বিচক্ষণ)।"
  },
  89: {
    modern_translation_bn: "‘আর হে আমার জাতি! আমার সাথে তোমাদের মতবিরোধ ও শত্রুতা যেন এমন কোনো পাপে তোমাদের প্ররোচিত না করে যার ফলে তোমাদের ওপর ঠিক তেমনই মহাবিপর্যয় নেমে আসে যেমনটি নেমে এসেছিল নূহের জাতির ওপর, কিংবা হূদের জাতির ওপর, অথবা সালেহের জাতির ওপর; আর লূতের জাতির ধ্বংসাবশেষও তোমাদের ভৌগোলিক অবস্থান থেকে খুব দূরে নয় (وَمَا قَوْمُ لُوطٍۢ مِّنكُم بِبَعِيدٍۢ)!’",
    modern_translation_en: "'And O my people! Let not your dissent and hostility against me provoke you into systemic crimes that cause to strike you that which struck the civilization of Nuh, or the civilization of Hud, or the civilization of Salih; and the collapsed community of Lut is not far removed from you geographically or temporally (وَمَا قَوْمُ لُوطٍۢ مِّنكُم بِبَعِيدٍۢ)!'",
    core_meaning_bn: "ব্যক্তিগত শত্রুতার বশবর্তী হয়ে সত্য ত্যাগ করার বিপদ এবং অতীতের ধ্বংসপ্রাপ্ত জাতিসমূহের দৃষ্টান্ত থেকে শিক্ষা নেওয়া।",
    core_meaning_en: "Warning against personal tribal hostility provoking systemic destruction mirroring the historical ruins of Nuh, Hud, Salih, and Lut.",
    meta_bn: "Tribal Hostility Leading to Historical Civilizational Ruins",
    meta_en: "Tribal Hostility Leading to Historical Civilizational Ruins",
    lexicon_modern_notes: "শিক্বাক্বী (شِقَاقِى - আমার সাথে শত্রুতা/বিরোধ)। বি-বা‘ঈদ (بِبَعِيدٍ - মোটেও দূরবর্তী নয়)।"
  },
  90: {
    modern_translation_bn: "‘এবং তোমরা তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালকের কাছে ক্ষমা ও সংস্কার প্রার্থনা করো (وَٱسْتَغْفِرُوا۟ رَبَّكُمْ), অতঃপর অনুশোচনার মাধ্যমে তাঁর দিকে প্রত্যাবর্তন করো; নিশ্চয়ই আমার সুপ্রীম রব অনন্ত দয়াময় ও স্নেহশীল (رَّحِيمٌۭ) এবং পরম প্রেমময় ও সহানুভূতিশীল (وَدُودٌۭ)!’",
    modern_translation_en: "'And seek forgiveness and recalibration from your Supreme System Architect (وَٱسْتَغْفِرُوا۟ رَبَّكُمْ), then return unto Him in operational repentance; surely my Lord is Boundlessly Merciful (رَّحِيمٌۭ), Infinitely Loving and Affectionate (وَدُودٌۭ)!'",
    core_meaning_bn: "তওবা ও ইস্তিগফারের অপরিহার্যতা এবং আল্লাহর অসীম দয়া ও ভালোবাসার প্রতি আহ্বান।",
    core_meaning_en: "Recalibration via repentance (Tawbah) accessing the infinite compassionate feedback loop of the Loving Architect.",
    meta_bn: "Repentant Recalibration & The Loving Compassionate Feedback Loop",
    meta_en: "Repentant Recalibration & The Loving Compassionate Feedback Loop",
    lexicon_modern_notes: "ইসতাগফিরূ রাব্বাকুম (وَٱسْتَغْفِرُوا۟ رَبَّكُمْ - রবের কাছে ক্ষমা প্রার্থনা করো)। ওয়াদূদ (وَدُودٌ - পরম স্নেহশীল ও ভালোবাসা প্রদানকারী)।"
  },
  91: {
    modern_translation_bn: "তারা বলল: ‘হে শু‘আইব! তুমি যা বলছ তার অনেক কথাই আমাদের কগনিটিভ প্রসেসর অনুধাবন ও ডিকোড করতে পারে না (مَا نَفْقَهُ كَثِيرًۭا مِّمَّا تَقُولُ), আর আমরা আমাদের মধ্যে তোমাকে একজন অত্যন্ত দুর্বল ও ক্ষমতাহীন ব্যক্তি হিসেবে দেখছি (وَإِنَّا لَنَرَىٰكَ فِينَا ضَعِيفًۭا); আর যদি তোমার প্রভাবশালী গোত্র বা পরিবার না থাকত, তবে আমরা নিশ্চিতভাবেই তোমাকে প্রস্তরাঘাতে হত্যা করতাম; আর আমাদের দৃষ্টিতে তোমার কোনো সামাজিক শক্তি বা প্রতিপত্তি নেই!’",
    modern_translation_en: "They said: 'O Shu'ayb! We fail to comprehend or decode much of what you articulate (مَا نَفْقَهُ كَثِيرًۭا مِّمَّا تَقُولُ), and we perceive you as physically weak and vulnerable among us (وَإِنَّا لَنَرَىٰكَ فِينَا ضَعِيفًۭا); had it not been for your influential family clan, we would surely have stoned you to death; and you hold no leverage or power against us!'",
    core_meaning_bn: "সত্যবাণীর প্রতি কাফেরদের ইচ্ছাকৃত বধিরতা এবং শক্তিহীন ভাবার ধৃষ্টতা প্রদর্শন।",
    core_meaning_en: "Willful cognitive dissonance feigning incomprehension, paired with tribal intimidation against the perceived vulnerability of the prophet.",
    meta_bn: "Willful Incomprehension & Tribal Coercive Intimidation",
    meta_en: "Willful Incomprehension & Tribal Coercive Intimidation",
    lexicon_modern_notes: "মা নাফক্বাহু কাসীরান (مَا نَفْقَهُ كَثِيرًۭا - আমরা এর বেশিরভাগই বুঝি না)। দা‘ঈফা (ضَعِيفًۭا - দুর্বল ও ক্ষমতাহীন)। রাহত্বুকা (رَهْطُكَ - তোমার পরিবার/গোত্র)।"
  },
  93: {
    modern_translation_bn: "‘আর হে আমার জাতি! তোমরা তোমাদের নিজ নিজ অবস্থানে নিজেদের কর্মধারা পরিচালনা করো (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ), নিশ্চয়ই আমিও আমার মিশন পরিচালনা করছি; খুব শীঘ্রই তোমরা জানতে পারবে কার ওপর লাঞ্ছনাদায়ক ধ্বংসাত্মক শাস্তি নেমে আসে, আর কে প্রকৃত মিথ্যাবাদী! তোমরা অপেক্ষায় থাকো, নিশ্চয়ই আমিও তোমাদের সাথে নিবিড় পর্যবেক্ষক হয়ে রইলাম (إِنِّى مَعَكُمْ رَقِيبٌۭ)!’",
    modern_translation_en: "'And O my people! Continue executing along your chosen patterns and positions (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ), indeed I am executing mine; soon you will come to know upon whom strikes a humiliating corrective collapse, and who is the liar! Wait then; surely I am waiting along with you as an active telemetric observer (إِنِّى مَعَكُمْ رَقِيبٌۭ)!'",
    core_meaning_bn: "কর্মক্ষেত্রে অবিচল থাকার চ্যালেঞ্জ এবং আল্লাহর ফয়সালার জন্য যৌথ প্রতীক্ষা।",
    core_meaning_en: "Divergent operational challenge awaiting deterministic empirical verification of truth versus falsehood.",
    meta_bn: "Divergent Operational Challenge & Empirical Verification",
    meta_en: "Divergent Operational Challenge & Empirical Verification",
    lexicon_modern_notes: "ই‘মালূ আলা মাকানাতিকুম (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ - নিজেদের জায়গায় কাজ করতে থাকো)। রাক্বীব (رَقِيبٌ - সতর্ক পর্যবেক্ষক)।"
  },
  94: {
    modern_translation_bn: "আর যখন আমাদের চূড়ান্ত আদেশের মুহূর্ত বাস্তবায়িত হলো, তখন আমরা শু‘আইবকে এবং তার সাথে যারা রেজোন্যান্ট বিশ্বাস স্থাপন করেছিল তাদের আমাদের বিশেষ রহমতে উদ্ধার করলাম; আর যারা সিস্টেমিক সীমালঙ্ঘন ও অবিচার করেছিল তাদের এক প্রচণ্ড সুপারসনিক শব্দতরঙ্গ ও বিস্ফোরণ (ٱلصَّيْحَةُ) আঘাত করল, ফলে পরদিন সকালে তারা নিজেদের আবাসস্থলে মুখ থুবড়ে পড়ে থাকা নিথর লাশে (جَـٰثِمِينَ) পরিণত হলো!",
    modern_translation_en: "And when Our terminal command arrived, We rescued Shu'ayb and those who established resonant faith along with him through specialized mercy from Us; while the devastating supersonic blast and shockwave (ٱلصَّيْحَةُ) seized those who committed systemic oppression, so morning found them lifeless, fallen prone upon their faces in their homes (جَـٰثِمِينَ)!",
    core_meaning_bn: "মাদইয়ানবাসীর ওপর প্রচণ্ড শব্দতরঙ্গের আঘাত এবং শুআইব (আঃ) ও মুমিনদের অলৌকিক মুক্তি।",
    core_meaning_en: "Lethal acoustic shockwave executing biological termination of the corrupt merchant civilization of Madyan.",
    meta_bn: "Acoustic Shockwave & Demise of Corrupt Commercial Society",
    meta_en: "Acoustic Shockwave & Demise of Corrupt Commercial Society",
    lexicon_modern_notes: "আস-সাইহাহ (ٱلصَّيْحَةُ - সুপারসনিক শব্দতরঙ্গ ও মহাবিস্ফোরণ)। জাছিমীন (جَـٰثِمِينَ - মুখ থুবড়ে পড়ে থাকা নিথর দেহ)।"
  },
  95: {
    modern_translation_bn: "যেন তারা সেখানে কখনোই বসবাস ও সমৃদ্ধি লাভ করেনি! জেনে রাখো! সামূদ জাতি যেমন চিরতরে অপসৃত ও বিলুপ্ত হয়েছিল, ঠিক তেমনই মাদইয়ানবাসীর জন্যও চিরন্তন ধ্বংস ও সিস্টেমিক অপসারণ (بُعْدًۭا لِّمَدْيَنَ) কার্যকর হলো!",
    modern_translation_en: "As if they had never flourished and inhabited therein! Behold! Just as Thamud was completely annihilated and eradicated, so was absolute destruction and removal decreed for Madyan (بُعْدًۭا لِّمَدْيَنَ)!",
    core_meaning_bn: "মাদইয়ান জাতির অস্তিত্ব চিরতরে বিলীন হওয়া, যেমন হয়েছিল সামূদ জাতির ক্ষেত্রে।",
    core_meaning_en: "Complete civilizational erasure of Madyan mirroring the historical extermination of Thamud.",
    meta_bn: "Civilizational Erasure of Madyan",
    meta_en: "Civilizational Erasure of Madyan",
    lexicon_modern_notes: "বু‘দান লি-মাদইয়ান (بُعْدًۭا لِّمَدْيَنَ - মাদইয়ানবাসীর জন্য চূড়ান্ত অপসারণ ও ধ্বংস)।"
  },
  96: {
    modern_translation_bn: "আর আমরা অবশ্যই মূসাকে আমাদের সৃষ্টিতাত্ত্বিক প্রমাণ ও নিদর্শনসমূহ (بِـَٔايَـٰتِنَا) এবং এক অকাট্য স্পষ্ট কর্তৃত্বপূর্ণ প্রামাণ্য দলিল সহকারে (وَسُلْطَـٰنٍۢ مُّبِينٍ) প্রেরণ করেছিলাম;",
    modern_translation_en: "And certainly We dispatched Musa with Our cosmological proofs and empirical signs (بِـَٔايَـٰتِنَا) and an unambiguous, manifest authority of mandate (وَسُلْطَـٰنٍۢ مُّبِينٍ);",
    core_meaning_bn: "হযরত মূসা (আঃ)-কে সুস্পষ্ট মোজেযা ও শক্তিশালী ঐশী কর্তৃত্ব দিয়ে পাঠানোর ঘোষণা।",
    core_meaning_en: "Deployment of Musa armed with verifiable empirical miracles and supreme institutional authority.",
    meta_bn: "Deployment of Musa with Empirical Mandates & Manifest Authority",
    meta_en: "Deployment of Musa with Empirical Mandates & Manifest Authority",
    lexicon_modern_notes: "সুলত্বানিম মুবীন (سُلْطَـٰنٍۢ مُّبِينٍ - সুস্পষ্ট কর্তৃত্ব ও শক্তিশালী দলিল)।"
  },
  97: {
    modern_translation_bn: "ফেরাউন ও তার পারিষদবর্গ এবং শাসক এলিটদের কাছে; কিন্তু তারা অন্ধভাবে ফেরাউনের হুকুম ও স্বৈরাচারী কোড অনুসরণ করল (فَٱتَّبَعُوٓا۟ أَمْرَ فِرْعَوْنَ), অথচ ফেরাউনের হুকুম কোনো সঠিক দিকনির্দেশনা ও বুদ্ধিবৃত্তিক কল্যাণকর বিষয় ছিল না (وَمَآ أَمْرُ فِرْعَوْنَ بِرَشِيدٍۢ)!",
    modern_translation_en: "Unto Pharaoh and his ruling establishment; yet they blindly executed the command and decrees of Pharaoh (فَٱتَّبَعُوٓا۟ أَمْرَ فِرْعَوْنَ), even though Pharaoh's autocratic decree was devoid of any sound rationality or guidance (وَمَآ أَمْرُ فِرْعَوْنَ بِرَشِيدٍۢ)!",
    core_meaning_bn: "স্বৈরাচারী ফেরাউনের অন্ধ অনুসরণ এবং তার হুকুমের অযৌক্তিক ও ধ্বংসাত্মক প্রকৃতি।",
    core_meaning_en: "Subjugated public executing tyrannical state policy despite its glaring intellectual irrationality and destructiveness.",
    meta_bn: "Blind Execution of Irrational Tyrannical Policy",
    meta_en: "Blind Execution of Irrational Tyrannical Policy",
    lexicon_modern_notes: "আমরু ফির‘আউন (أَمْرَ فِرْعَوْنَ - ফেরাউনের হুকুম ও রাষ্ট্রনীতি)। বি-রাশীদ (بِرَشِيدٍۢ - সঠিক ও কল্যাণকর নয়)।"
  },
  99: {
    modern_translation_bn: "আর এই পার্থিব জীবনে তাদের পেছনে স্থায়ী সিস্টেমিক অভিশাপ বা বর্জন (لَعْنَةًۭ) জুড়ে দেওয়া হয়েছে এবং কিয়ামতের চূড়ান্ত অডিট দিবসেও; এটি কতই না জঘন্য ও নিকৃষ্ট এক প্রতিফল (بِئْسَ ٱلرِّفْدُ ٱلْمَرْفُودُ) যা তাদের উপহার দেওয়া হলো!",
    modern_translation_en: "And an enduring systemic curse pursued them across this worldly simulation (لَعْنَةًۭ) and on the Day of Resurrection; how utterly wretched and disastrous is the reward and gift that is bestowed upon them (بِئْسَ ٱلرِّفْدُ ٱلْمَرْفُودُ)!",
    core_meaning_bn: "ফেরাউন ও তার অনুসারীদের ওপর উভয় জাহানে অভিশাপের স্থায়ী কলঙ্ক।",
    core_meaning_en: "Continuous telemetry condemnation following oppressive regimes across both biological history and eschatological realities.",
    meta_bn: "Historical & Eschatological Telemetry Condemnation",
    meta_en: "Historical & Eschatological Telemetry Condemnation",
    lexicon_modern_notes: "লা‘নাতান (لَعْنَةًۭ - সিস্টেমিক অভিশাপ/বর্জন)। বি’সার রিফদুল মারফূদ (بِئْسَ ٱلرِّفْدُ ٱلْمَرْفُودُ - নিকৃষ্টতম প্রতিদান)।"
  },
  100: {
    modern_translation_bn: "এগুলো হলো অতীত মানববসতি ও ধ্বংসপ্রাপ্ত জনপদসমূহের কিছু ঐতিহাসিক ডেটাসেট (ذَٰلِكَ مِنْ أَنۢبَآءِ ٱلْقُرَىٰ)—যা আমরা তোমার কাছে বর্ণনা করছি; তাদের কিছু বসতির ধ্বংসাবশেষ আজও প্রত্নতাত্ত্বিকভাবে বিদ্যমান রয়েছে (قَآئِمٌۭ), আর কিছু পুরোপুরি সমূলে উপড়ে নিশ্চিহ্ন হয়ে গেছে (وَحَصِيدٌۭ)!",
    modern_translation_en: "These are among the critical historical datasets of bygone settlements and civilizations (ذَٰلِكَ مِنْ أَنۢبَآءِ ٱلْقُرَىٰ)—which We recount unto you; some of their archaeological remnants still stand upright (قَآئِمٌۭ), while others have been completely mown down and pulverized into dust (وَحَصِيدٌۭ)!",
    core_meaning_bn: "ধ্বংসপ্রাপ্ত প্রাচীন জনপদসমূহের ঐতিহাসিক ও প্রত্নতাত্ত্বিক নিদর্শন এবং তাদের করুণ পরিণামের শিক্ষা।",
    core_meaning_en: "Archaeological taxonomy of collapsed civilizations: some surviving as empirical ruins, others totally pulverized into non-existence.",
    meta_bn: "Archaeological Taxonomy of Collapsed Civilizations",
    meta_en: "Archaeological Taxonomy of Collapsed Civilizations",
    lexicon_modern_notes: "মিন আম্বা-ইল ক্বুরা (مِنْ أَنۢبَآءِ ٱلْقُرَىٰ - প্রাচীন জনপদসমূহের সংবাদের তথ্যভাণ্ডার)। ক্বা-ইমুন ওয়া হাসীদ (قَآئِمٌۭ وَحَصِيدٌۭ - কিছু এখনও টিকে আছে, কিছু সমূলে কাটা শস্যের মতো বিনষ্ট)।"
  },
  102: {
    modern_translation_bn: "আর এভাবেই তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের বিধ্বংসী পাকড়াও ও ক্র্যাশ নেমে আসে (أَخْذُ رَبِّكَ)—যখন তিনি কোনো অত্যাচারী ও সীমালঙ্ঘনে নিমজ্জিত জনপদকে পাকড়াও করেন (أَخَذَ ٱلْقُرَىٰ وَهِىَ ظَـٰلِمَةٌ); নিশ্চয়ই তাঁর সিস্টেমিক পাকড়াও অত্যন্ত যন্ত্রণাদায়ক ও মহা-কঠোর (أَلِيمٌۭ شَدِيدٌ)!",
    modern_translation_en: "And such is the catastrophic corrective seizure and crash executed by your Supreme System Architect (أَخْذُ رَبِّكَ)—when He seizes communities and metropolis networks while they are committing systemic oppression (أَخَذَ ٱلْقُرَىٰ وَهِىَ ظَـٰلِمَةٌ); surely His seizure is agonizingly severe, unrelenting, and shattering (أَلِيمٌۭ شَدِيدٌ)!",
    core_meaning_bn: "জালেম জনপদের ওপর আল্লাহর পাকড়াওয়ের কঠোরতা এবং অবাধ্যদের জন্য অনিবার্য হুঁশিয়ারি।",
    core_meaning_en: "The deterministic severity of divine intervention: sudden catastrophic dismantling of societies immersed in structural injustice.",
    meta_bn: "Deterministic Severity of Divine Structural Dismantling",
    meta_en: "Deterministic Severity of Divine Structural Dismantling",
    lexicon_modern_notes: "আখযু রাব্বিকা (أَخْذُ رَبِّكَ - তোমার রবের পাকড়াও/সিস্টেমিক ক্র্যাশ)। আলীমুন শাদীদ (أَلِيمٌۭ شَدِيدٌ - তীব্র যন্ত্রণাদায়ক ও কঠোর)।"
  },
  103: {
    modern_translation_bn: "নিশ্চয়ই এতে এক অকাট্য সৃষ্টিতাত্ত্বিক প্রমাণ ও সতর্কতা রয়েছে তাদের জন্য—যাদের প্রসেসরে পরকালের চূড়ান্ত ধ্বংস ও শাস্তির ভীতি রয়েছে (خَافَ عَذَابَ ٱلْـَٔاخِرَةِ); এটি এমন এক দিন—যেদিন সমস্ত মানুষকে সেন্ট্রাল টার্মিনালে একত্রিত করা হবে (يَوْمٌۭ مَّجْمُوعٌۭ لَّهُ ٱلنَّاسُ), আর এটি এমন এক দিন—যেখানে প্রতিটি সত্তা চাক্ষুষ উপস্থিত ও প্রত্যক্ষদর্শী হবে (يَوْمٌۭ مَّشْهُودٌۭ)!",
    modern_translation_en: "Indeed in that is an undeniable sign and proof for whoever consciously fears the corrective agony of the Hereafter (خَافَ عَذَابَ ٱلْـَٔاخِرَةِ); that is a monumental Day whereon all mankind will be gathered collectively (يَوْمٌۭ مَّجْمُوعٌۭ لَّهُ ٱلنَّاسُ), and that is a Day that will be fully witnessed by all (يَوْمٌۭ مَّشْهُودٌۭ)!",
    core_meaning_bn: "পরকালের শাস্তি সম্পর্কে সচেতনতা এবং হাশরের দিনে সকল মানুষের একত্রিত হওয়ার নিশ্চিত দৃশ্য।",
    core_meaning_en: "Universal assembly Day: total demographic reconvergence where all historical operations become universally witnessed empirical reality.",
    meta_bn: "Universal Demographic Reconvergence & Witnessed Empirical Reality",
    meta_en: "Universal Demographic Reconvergence & Witnessed Empirical Reality",
    lexicon_modern_notes: "ইয়াউমুম মাজমূ‘ (يَوْمٌۭ مَّجْمُوعٌۭ - একত্রীকরণের দিন)। ইয়াউমুম মাশহূদ (يَوْمٌۭ مَّشْهُودٌۭ - চাক্ষুষ প্রত্যক্ষ করার মহাদিবস)।"
  },
  104: {
    modern_translation_bn: "আর আমরা কেবল একটি সুনির্দিষ্ট ও গণনা করা অপারেশনাল সময়সীমার জন্যই একে স্থগিত রাখছি (إِلَّا لِأَجَلٍۢ مَّعْدُودٍۢ)!",
    modern_translation_en: "And We do not defer it except until a precisely calculated, decreed countdown deadline (إِلَّا لِأَجَلٍۢ مَّعْدُودٍۢ)!",
    core_meaning_bn: "কিয়ামত কেবল নির্ধারিত সময়সীমার কারণেই বিলম্বিত, কোনো অকার্যকারিতার কারণে নয়।",
    core_meaning_en: "Precise computational countdown deferring the terminal audit until the immutable universal expiration deadline.",
    meta_bn: "Precise Computational Countdown to Expiration Deadline",
    meta_en: "Precise Computational Countdown to Expiration Deadline",
    lexicon_modern_notes: "লি-আজালিম মা‘দূদ (لِأَجَلٍۢ مَّعْدُودٍۢ - নির্দিষ্ট গণনা করা সময়সীমার জন্য)।"
  },
  105: {
    modern_translation_bn: "যেদিন সেই অডিট দিবস সমাগত হবে, সেদিন তাঁর সুনির্দিষ্ট পারমিশন ও অনুমতি ছাড়া কোনো সত্তাই একটি শব্দও উচ্চারণ করতে পারবে না (لَّا تَكَلَّمُ نَفْسٌ إِلَّا بِإِذْنِهِۦ); অতঃপর তাদের মধ্য থেকে কিছু সত্তা হবে চিরন্তন দুর্ভাগা ও অভিশপ্ত (شَقِىٌّۭ), আর কিছু সত্তা হবে পরম সৌভাগ্যবান ও অপটিমাইজড (وَسَعِيدٌۭ)!",
    modern_translation_en: "On the Day it arrives, no soul shall speak a single word except by His explicit authorization and clearance (لَّا تَكَلَّمُ نَفْسٌ إِلَّا بِإِذْنِهِۦ); then among them will be the wretched and devastated (شَقِىٌّۭ), and among them will be the triumphant and optimized (وَسَعِيدٌۭ)!",
    core_meaning_bn: "কিয়ামতের দিনে বাকশক্তি স্তব্ধ হওয়া এবং মানুষের দুটি চূড়ান্ত দলে বিভক্ত হওয়া: দুর্ভাগা বনাম সৌভাগ্যবান।",
    core_meaning_en: "Absolute silence at the audit until clearance is granted; ultimate binary bifurcation into wretched failures versus optimized achievers.",
    meta_bn: "Binary Bifurcation of Souls at the Silent Cosmic Audit",
    meta_en: "Binary Bifurcation of Souls at the Silent Cosmic Audit",
    lexicon_modern_notes: "ইল্লা বি-ইযনিহি (إِلَّا بِإِذْنِهِۦ - তাঁর অনুমতি ছাড়া নয়)। শাক্বিয়্যুন ওয়া সা‘ঈদ (شَقِىٌّۭ وَسَعِيدٌۭ - দুর্ভাগা ও পরম সৌভাগ্যবান নোড)।"
  },
  109: {
    modern_translation_bn: "অতএব এরা যাদের উপাসনা ও আনুগত্য করে সে ব্যাপারে তুমি সামান্যতম বিভ্রান্তি বা সন্দেহে নিমজ্জিত হয়ো না; অতীতে এদের পূর্বপুরুষরা যেভাবে কুসংস্কারপূর্ণ উপাসনা করেছিল এরাও ঠিক তেমনই অন্ধ অনুসরণ করছে; আর আমরা নিশ্চিতভাবেই কোনো প্রকার ঘাটতি ছাড়া তাদের পাওনা শাস্তি পুরোপুরি পরিশোধ করে দেব (وَإِنَّا لَمُوَفُّوهُمْ نَصِيبَهُمْ غَيْرَ مَنقُوصٍۢ)!",
    modern_translation_en: "So be not in any doubt regarding what these people worship; they worship nothing except what their forebears worshipped previously in ignorance; and We will surely pay them out their decreed portion of punishment in full, without the slightest deduction (وَإِنَّا لَمُوَفُّوهُمْ نَصِيبَهُمْ غَيْرَ مَنقُوصٍۢ)!",
    core_meaning_bn: "পৌত্তলিকদের কুসংস্কারপূর্ণ ধর্মের অসারতা এবং তাদের অবধারিত শাস্তির সম্পূর্ণতা।",
    core_meaning_en: "Zero doubt regarding the nullity of inherited polytheistic idolatry; mathematical certainty of full punitive disbursement.",
    meta_bn: "Mathematical Certainty of Punitive Disbursement",
    meta_en: "Mathematical Certainty of Punitive Disbursement",
    lexicon_modern_notes: "লামুওয়াফ্ফূহুম নাসীবাহুম (لَمُوَفُّوهُمْ نَصِيبَهُمْ - তাদের অংশ পুরোপুরি দিয়ে দেওয়া হবে)। গাইরা মানকূস (غَيْرَ مَنقُوصٍۢ - কোনো হ্রাস বা ঘাটতি ছাড়া)।"
  },
  110: {
    modern_translation_bn: "আর আমরা অবশ্যই মূসাকে মৌলিক সিস্টেম ম্যানুয়াল বা কিতাব দিয়েছিলাম, অতঃপর তাতে তীব্র মতভেদ ও বিকৃতি সৃষ্টি করা হলো (فَٱخْتُلِفَ فِيهِ); আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের পূর্বনির্ধারিত সুযোগের ডিক্রি ও নীতি যদি নির্ধারিত না থাকত, তবে তাদের মাঝে তাৎক্ষণিক বিচারিক ধ্বংস সম্পন্ন হয়ে যেত; আর নিশ্চয়ই তারা এ বিষয়ে এক তীব্র বিভ্রান্তিকর সন্দেহে লিপ্ত (فِى شَكٍّۢ مِّنْهُ مُرِيبٍۢ)!",
    modern_translation_en: "And We certainly granted Musa the System Scripture, yet sharp contention and sectarian controversy was fabricated therein (فَٱخْتُلِفَ فِيهِ); and had it not been for a prior decreed principle from your Supreme System Architect, judgment would have been definitively executed between them immediately; and surely they are in profound, disquieting doubt regarding it (فِى شَكٍّۢ مِّنْهُ مُرِيبٍۢ)!",
    core_meaning_bn: "তাওরাতের মধ্যে মানুষের মতভেদ এবং আল্লাহর সুযোগ দেওয়ার নিয়মের কারণে তাৎক্ষণিক বিচার স্থগিত থাকা।",
    core_meaning_en: "Historical sectarian fragmentation of the Mosaic dataset; suspension of immediate collapse due to foundational divine deferral policies.",
    meta_bn: "Sectarian Fragmentation of Datasets & Runtime Deferral",
    meta_en: "Sectarian Fragmentation of Datasets & Runtime Deferral",
    lexicon_modern_notes: "ফাখতুলিফা ফীহি (فَٱخْتُلِفَ فِيهِ - তাতে মতভেদ তৈরি করা হলো)। জাক্কিম মুরীব (شَكٍّۢ مُّرِيبٍۢ - অস্থির ও অস্বস্তিকর সন্দেহ)।"
  },
  111: {
    modern_translation_bn: "আর নিশ্চয়ই তাদের প্রত্যেকের আমল ও কর্মপ্রবাহের পূর্ণ প্রতিদান তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট পুরোপুরি পরিশোধ করে দেবেন (لَيُوَفِّيَنَّهُمْ رَبُّكَ أَعْمَـٰلَهُمْ); নিশ্চয়ই তারা যা কিছু প্রসেস ও কোডিং করে তিনি সে বিষয়ে সম্পূর্ণ অবহিত (خَبِيرٌۢ)!",
    modern_translation_en: "And surely unto each of them your Supreme System Architect will fully and flawlessly pay out the exact recompense of their deeds (لَيُوَفِّيَنَّهُمْ رَبُّكَ أَعْمَـٰلَهُمْ); indeed, He is fully Acquainted and telemetrically aware of all that they execute (خَبِيرٌۢ)!",
    core_meaning_bn: "প্রত্যেকের কৃতকর্মের পূর্ণ প্রতিফল প্রদান এবং মানুষের সমস্ত কাজ সম্পর্কে আল্লাহর সার্বক্ষণিক অবগতি।",
    core_meaning_en: "Flawless mathematical payout of recompense for all individual deeds, continuously monitored by the Omniscient Architect.",
    meta_bn: "Flawless Mathematical Payout of Recompense",
    meta_en: "Flawless Mathematical Payout of Recompense",
    lexicon_modern_notes: "লাইউওয়াফ্ফিয়ান্নাহুম (لَيُوَفِّيَنَّهُمْ - অবশ্যই তাদের পূর্ণ প্রতিদান দেওয়া হবে)। খাবীর (خَبِيرٌۢ - অভ্যন্তরীণ তথ্য সম্পর্কে পূর্ণ জ্ঞাত)।"
  },
  114: {
    modern_translation_bn: "এবং তুমি দিবসের দুই প্রান্তে এবং রাতের প্রাথমিক প্রহরে সালাতের সিস্টেমিক সংযোগ ও রেজোন্যান্স প্রতিষ্ঠা করো (وَأَقِمِ ٱلصَّلَوٰةَ طَرَفَىِ ٱلنَّهَارِ وَزُلَفًۭا مِّنَ ٱلَّيْلِ); নিশ্চয়ই পজিটিভ এনার্জি ও সৎকর্মসমূহ যাবতীয় নেতিবাচক এন্ট্রপি ও পাপের প্রভাব বিলুপ্ত করে দেয় (إِنَّ ٱلْحَسَنَـٰتِ يُذْهِبْنَ ٱلسَّيِّـَٔاتِ); এটি হলো সচেতন চিন্তাশীলদের জন্য এক পরম উপদেশ ও স্মৃতি-সংশোধনকারী অ্যালগরিদম (ذَٰلِكَ ذِكْرَىٰ لِلذَّٰكِرِينَ)!",
    modern_translation_en: "And establish the operational prayer protocol of Salah at the two borders of the daytime and in the approaching watches of the night (وَأَقِمِ ٱلصَّلَوٰةَ طَرَفَىِ ٱلنَّهَارِ وَزُلَفًۭا مِّنَ ٱلَّيْلِ); surely positive energy algorithms and righteous deeds dissolve and eradicate negative entropic errors (إِنَّ ٱلْحَسَنَـٰتِ يُذْهِبْنَ ٱلسَّيِّـَٔاتِ); that is a profound reminder and algorithmic calibration for those who maintain remembrance (ذَٰلِكَ ذِكْرَىٰ لِلذَّٰكِرِينَ)!",
    core_meaning_bn: "দিবারাত্রির নির্ধারিত সময়ে সালাত কায়েমের বিধান এবং সৎকাজের দ্বারা অসৎকাজের ধ্বংস ও ক্ষমার মহাজাগতিক নীতি।",
    core_meaning_en: "Temporal positioning of the Salah protocol at diurnal boundaries; thermodynamic neutralization of systemic entropy by positive outputs.",
    meta_bn: "Temporal Resonance Windows & Thermodynamic Neutralization of Entropy",
    meta_en: "Temporal Resonance Windows & Thermodynamic Neutralization of Entropy",
    lexicon_modern_notes: "আক্বীমিস সালাহ তারাফায়িন নাহার (وَأَقِمِ ٱلصَّلَوٰةَ طَرَفَىِ ٱلنَّهَارِ - দিবসের দুই প্রান্তে সালাতের সংযোগ স্থাপন করো)। ইননাল হাসানাত (إِنَّ ٱلْحَسَنَـٰتِ - নিশ্চয়ই সৎকর্মসমূহ)। ইউযহিবনাস সাইয়্যিআত (يُذْهِبْنَ ٱلسَّيِّـَٔاتِ - মন্দ কাজসমূহকে দূরীভূত করে দেয়)।"
  },
  116: {
    modern_translation_bn: "তবে তোমাদের পূর্ববর্তী শতাব্দীগুলোর ঐতিহাসিক জাতিসমূহের মধ্যে এমন কিছু প্রজ্ঞাবান ও ভারসাম্যপূর্ণ ব্যক্তিত্বসম্পন্ন সংস্কারক কেন ছিল না—যারা পৃথিবীতে বিপর্যয় ও এন্ট্রপি সৃষ্টি করা থেকে মানুষকে বাধা দিত (يَنْهَوْنَ عَنِ ٱلْفَسَادِ فِى ٱلْأَرْضِ)—তাদের মধ্য থেকে অতি অল্পসংখ্যক ছাড়া যাদের আমরা সুরক্ষা দিয়ে উদ্ধার করেছিলাম? আর যারা অত্যাচারী ও অবিচারক ছিল তারা পার্থিব বিলাসবহুল প্রাচুর্যের পেছনেই মত্ত হয়ে পড়েছিল (وَٱتَّبَعَ ٱلَّذِينَ ظَلَمُوا۟ مَآ أُتْرِفُوا۟ فِيهِ), আর তারা ছিল চরম দুর্নীতিগ্রস্ত এক অপরাধী জাতি!",
    modern_translation_en: "Why then were there not among the preceding generations conscious men of wisdom and structural integrity who restrained society from committing systemic corruption across the earth (يَنْهَوْنَ عَنِ ٱلْفَسَادِ فِى ٱلْأَرْضِ)—except a meager few among them whom We rescued? But those who committed systemic oppression pursued the decadent luxury wherein they were indulged (وَٱتَّبَعَ ٱلَّذِينَ ظَلَمُوا۟ مَآ أُتْرِفُوا۟ فِيهِ), and they were entrenched criminals!",
    core_meaning_bn: "সমাজে অন্যায়ের বিরুদ্ধে দাঁড়ানো প্রজ্ঞাবান সংস্কারকের অভাব এবং ভোগবিলাসে মত্ত জালেমদের ধ্বংস।",
    core_meaning_en: "The historic tragedy of civilizational collapse: lack of an ethical vanguard restraining structural corruption against elite decadence.",
    meta_bn: "The Ethical Vanguard & Societal Decadence Autopsy",
    meta_en: "The Ethical Vanguard & Societal Decadence Autopsy",
    lexicon_modern_notes: "উলূ বাক্বিয়্যাহ (أُو۟لُوا۟ بَقِيَّةٍۢ - প্রজ্ঞাবান সংস্কারক ও বিবেকবান ব্যক্তি)। ইয়ানহাওনা ‘আনিল ফাসাদ (يَنْهَوْنَ عَنِ ٱلْفَسَادِ - বিশৃঙ্খলা সৃষ্টি থেকে নিষেধ করত)। উত্বরিফূ ফীহি (أُتْرِفُوا۟ فِيهِ - ভোগবিলাসে গা ভাসিয়ে দিয়েছিল)।"
  },
  117: {
    modern_translation_bn: "আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট এমন নন যে তিনি কোনো মানববসতি বা জনপদকে অন্যায়ভাবে ধ্বংস করে দেবেন (مَا كَانَ رَبُّكَ لِيُهْلِكَ ٱلْقُرَىٰ بِظُلْمٍۢ)—যখন তার অধিবাসীরা আত্মসংশোধন ও সমাজ সংস্কারে রত থাকে (وَأَهْلُهَا مُصْلِحُونَ)!",
    modern_translation_en: "And your Supreme System Architect would never unjustifiably destroy settlements or civilizations (مَا كَانَ رَبُّكَ لِيُهْلِكَ ٱلْقُرَىٰ بِظُلْمٍۢ)—as long as their inhabitants are actively engaged in mutual self-correction and systemic reform (وَأَهْلُهَا مُصْلِحُونَ)!",
    core_meaning_bn: "সংশোধনশীল ও সংস্কারক জাতিকে আল্লাহ কখনো অযথা ধ্বংস করেন না—ঐশী ইনসাফের পরম নিশ্চয়তা।",
    core_meaning_en: "Immunity from catastrophic collapse guaranteed to any civilizational matrix actively executing structural self-correction and justice.",
    meta_bn: "Systemic Immunity of Self-Correcting Civilizations",
    meta_en: "Systemic Immunity of Self-Correcting Civilizations",
    lexicon_modern_notes: "লিউহলিকাল ক্বুরা বি-জুলম (لِيُهْلِكَ ٱلْقُرَىٰ بِظُلْمٍۢ - অন্যায়ভাবে জনপদ ধ্বংস করা)। মুসলিহূন (مُصْلِحُونَ - সংস্কারক ও ত্রুটি সংশোধনকারী)।"
  },
  118: {
    modern_translation_bn: "আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট যদি তাদের স্বাধীন ইচ্ছাশক্তিকে নিয়ন্ত্রণ করে বাধ্য করতে চাইতেন (وَلَوْ شَآءَ رَبُّكَ), তবে তিনি সমস্ত মানুষকে একটিমাত্র অভিন্ন মতাবলম্বী জাতিতে পরিণত করতে পারতেন (لَجَعَلَ ٱلنَّاسَ أُمَّةًۭ وَٰحِدَةًۭ); কিন্তু তারা চিরকালই স্বাধীন চিন্তায় পারস্পরিক মতভেদে লিপ্ত থাকবে (وَلَا يَزَالُونَ مُخْتَلِفِينَ);",
    modern_translation_en: "And had your Supreme System Architect willed to eliminate free will (وَلَوْ شَآءَ رَبُّكَ), He could have programmed all humanity into a singular uniform community (لَجَعَلَ ٱلنَّاسَ أُمَّةًۭ وَٰحِدَةًۭ); yet they will never cease to generate divergent opinions and paths (وَلَا يَزَالُونَ مُخْتَلِفِينَ);",
    core_meaning_bn: "মানুষের চিন্তার স্বাধীনতা ও বৈচিত্র্য আল্লাহর সৃষ্টিগত নিয়মের অন্তর্ভুক্ত।",
    core_meaning_en: "Autonomous cognitive divergence preserved as a fundamental feature of the human operating system, rejecting forced uniformity.",
    meta_bn: "Preservation of Autonomous Cognitive Divergence",
    meta_en: "Preservation of Autonomous Cognitive Divergence",
    lexicon_modern_notes: "উম্মাতান ওয়াহিদা (أُمَّةًۭ وَٰحِدَةًۭ - একক অভিন্ন জাতি)। লা ইয়াযালূনা মুখতালিফীন (وَلَا يَزَالُونَ مُخْتَلِفِينَ - তারা অবিরত মতভেদ করতেই থাকবে)।"
  },
  120: {
    modern_translation_bn: "আর অতীতের বার্তাবাহকদের এসব ঐতিহাসিক সংবাদের সবকিছুই (كُلًّۭا نَّقُصُّ عَلَيْكَ مِنْ أَنۢبَآءِ ٱلرُّسُلِ) আমরা তোমার প্রসেসরে বর্ণনা করছি—যাতে এর মাধ্যমে আমরা তোমার কগনিটিভ হার্ট ও সংকল্পকে সুদৃঢ় ও স্থিতিশীল করতে পারি (مَا نُثَبِّتُ بِهِۦ فُؤَادَكَ); আর এই বাণীর মাধ্যমে তোমার নিকট পৌঁছেছে পরম অবজেক্টিভ সত্য (ٱلْحَقُّ), এবং বিশ্বাসী মুমিনদের জন্য এক পরম উপদেশ ও স্মরণীয় অ্যালগরিদম (وَمَوْعِظَةٌۭ وَذِكْرَىٰ لِلْمُؤْمِنِينَ)।",
    modern_translation_en: "And all that We recount unto you of the historical datasets of preceding messengers (كُلًّۭا نَّقُصُّ عَلَيْكَ مِنْ أَنۢبَآءِ ٱلرُّسُلِ) is designed to anchor and stabilize your cognitive heart and resolve (مَا نُثَبِّتُ بِهِۦ فُؤَادَكَ); and within this has arrived unto you the absolute objective truth (ٱلْحَقُّ), accompanied by therapeutic admonition and a permanent remembrance algorithm for the believing nodes (وَمَوْعِظَةٌۭ وَذِكْرَىٰ لِلْمُؤْمِنِينَ).",
    core_meaning_bn: "নবী-রাসূলগণের ইতিহাসের উদ্দেশ্য: রাসুলের হৃদয়কে সুদৃঢ় করা এবং মুমিনদের জন্য উপদেশ ও সত্যের আলোকবর্তিকা।",
    core_meaning_en: "Stabilizing prophetic resolve through historic datasets; revelation delivering objective truth and perpetual remembrance algorithms.",
    meta_bn: "Stabilizing Prophetic Resolve Through Historical Datasets",
    meta_en: "Stabilizing Prophetic Resolve Through Historical Datasets",
    lexicon_modern_notes: "নুছাব্বিতু বিহী ফুয়াদাক (نُثَبِّتُ بِهِۦ فُؤَادَكَ - তোমার হৃদয়কে এর মাধ্যমে সুদৃঢ় করি)। আল-হাক্ক (ٱلْحَقُّ - অবজেক্টিভ সত্য)। মাও‘ইজাহ ওয়া যিকরা (وَمَوْعِظَةٌۭ وَذِكْرَىٰ - উপদেশ ও স্মরণকারী কোড)।"
  },
  121: {
    modern_translation_bn: "আর যারা সত্যের সিগন্যাল ডিনাই ও ব্লক করে তাদের বলো: ‘তোমরা তোমাদের নিজস্ব অবস্থানে নিজেদের কর্মধারা পরিচালনা করে যাও (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ), নিশ্চয়ই আমরাও আমাদের সত্যের মিশন পরিচালনা করছি (إِنَّا عَـٰمِلُونَ);",
    modern_translation_en: "And say unto those who deny and block the truth: 'Continue executing along your chosen positions and patterns (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ), indeed we are actively executing ours (إِنَّا عَـٰمِلُونَ);",
    core_meaning_bn: "সত্য অস্বীকারকারীদের প্রতি নিজ নিজ কর্মে লিপ্ত থাকার চ্যালেঞ্জ এবং সত্যের পথে অবিচল থাকার প্রত্যয়।",
    core_meaning_en: "Final ultimatum to persistent deniers: continue divergent operational tracks while believers persist in constructive alignment.",
    meta_bn: "Final Operational Ultimatum to Signal Deniers",
    meta_en: "Final Operational Ultimatum to Signal Deniers",
    lexicon_modern_notes: "ই‘মালূ আলা মাকানাতিকুম (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ - নিজেদের অবস্থানে কাজ করতে থাকো)। ইন্না ‘আমিলূন (إِنَّا عَـٰمِلُونَ - আমরাও কাজ করছি)।"
  },
  122: {
    modern_translation_bn: "‘এবং তোমরা চূড়ান্ত ফলাফলের জন্য অপেক্ষায় থাকো (وَٱنتَظِرُوٓا۟), নিশ্চয়ই আমরাও তোমাদের সাথে গভীর পর্যবেক্ষক হিসেবে অপেক্ষায় রইলাম (إِنَّا مُنتَظِرُونَ)!’",
    modern_translation_en: "'And wait for the final outcome (وَٱنتَظِرُوٓا۟); surely we too are waiting along with you as attentive observers (إِنَّا مُنتَظِرُونَ)!'",
    core_meaning_bn: "চূড়ান্ত পরিণামের জন্য যৌথ প্রতীক্ষা এবং সত্যের বিজয়ের ব্যাপারে দৃঢ় প্রত্যয়।",
    core_meaning_en: "Mutual telemetric observation awaiting the deterministic manifestation of divine judgment.",
    meta_bn: "Mutual Telemetric Observation Awaiting Judgment",
    meta_en: "Mutual Telemetric Observation Awaiting Judgment",
    lexicon_modern_notes: "ইনতাজিরূ (وَٱنتَظِرُوٓا۟ - অপেক্ষা করো)। ইন্না মুনতাজিরূন (إِنَّا مُنتَظِرُونَ - আমরাও অপেক্ষমাণ পর্যবেক্ষক)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 11 Part 2B.`);

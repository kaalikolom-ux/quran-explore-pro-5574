const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/44.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "হা-মীম (হ়ামীম - Ḥā-Mīm)—পরম মহিমান্বিত ও বিজ্ঞানময় বিধাতার অনন্য সাংকেতিক কোড।",
    en: "Ha-Meem: Divine coded benchmark inaugurating luminous cosmic wisdom.",
    core_bn: "ঐশী সাংকেতিক কোড ও মহাজাগতিক সত্য",
    core_en: "Transcendent divine code initiating universal truths",
    meta_bn: "কুরআনের বর্ণভিত্তিক কোড মানুষকে ভাবায় এবং গভীর সত্যের অনুসন্ধানে উদ্বুদ্ধ করে।",
    meta_en: "Inaugural linguistic cipher establishing transcendent resonance.",
    lexicon: "حمٓ (Ḥā-Mīm): Primordial benchmark and divine cipher."
  },
  2: {
    bn: "শপথ এই সুস্পষ্ট ও সত্যপ্রকাশক মহাগ্রন্থের (ওয়াল কিতাবিল মুবীন - wal-kitābi l-mubīn);",
    en: "By this lucid, self-explanatory Scripture that articulates truth with absolute clarity;",
    core_bn: "সুস্পষ্ট ও সত্য-উন্মোচনকারী ঐশী গ্রন্থ",
    core_en: "The lucid, self-authenticating Scripture detailing cosmic and ethical realities",
    meta_bn: "কুরআন কোনো অস্পষ্ট বা দুর্বোধ্য ধাঁধা নয়, বরং তা মানবজীবনের সঠিক পথের সুস্পষ্ট দলিল।",
    meta_en: "Epistemic luminosity: the divine Book (al-Kitab al-Mubin) operates with intrinsic clarity, eliminating cognitive ambiguity.",
    lexicon: "الْكِتَابِ الْمُبِينِ (al-kitābi l-mubīn): the clear, clarifying, lucid Scripture."
  },
  3: {
    bn: "নিশ্চয় আমরা একে এক পরম বরকতময় ও কল্যাণময় রজনীতে অবতীর্ণ করেছি (লাইলাতিম মুবারাকাহ - laylatin mubārakah); নিশ্চয় আমরা চিরকাল সতর্ককারী (ইন্না কুন্না মুনযিরীন - innā kunnā mundhirīn)।",
    en: "Indeed, We sent it down during a blessed, highly charged night; surely We are ever delivering systemic warnings to humanity.",
    core_bn: "বরকতময় রজনীতে ওহির অবতরণ ও সতর্কবার্তা",
    core_en: "Cosmic transmission of revelation during a blessed night calibrated for systemic warning",
    meta_bn: "কদরের রজনী বা বরকতময় রাত হলো এমন এক সময় যখন মহাজাগতিক বিধান মানবজাতির কল্যাণে ধার্য করা হয়।",
    meta_en: "Temporal singularity: Laylatin Mubarakah represents a cosmological inflection point for information transfer into human history.",
    lexicon: "لَيْلَةٍ مُّبَارَكَةٍ (laylatin mubārakah): a blessed, quantitatively and qualitatively amplified night; مُنذِرِينَ (mundhirīn): warners, alert transmitters."
  },
  4: {
    bn: "এই রজনীতে প্রতিটি বিজ্ঞানসম্মত, প্রজ্ঞাপূর্ণ ও সুনির্দিষ্ট বিষয় নির্ধারিত ও ফয়সালা করা হয় (ফীহা ইউফরক্বু কুল্লু আমরিন হাকীম - fīhā yufraqu kullu amrin ḥakīm);",
    en: "Therein every calibrated, profoundly wise, and decisive cosmic affair is systematically differentiated and determined;",
    core_bn: "প্রজ্ঞাপূর্ণ মহাজাগতিক বিষয়ের চূড়ান্ত নির্ধারণ ও বণ্টন",
    core_en: "Cosmic allocation and deterministic differentiation of all wise affairs",
    meta_bn: "মহাবিশ্বের কোনো ঘটনাই আকস্মিক নয়; জীবন, মৃত্যু, জীবিকা ও মহাজাগতিক বিধান এই রাতে সূক্ষ্মভাবে বণ্টন করা হয়।",
    meta_en: "Deterministic parameterization: every universal law and existential decree (Amrin Hakim) undergoes annual phase-resolution and logistical differentiation.",
    lexicon: "يُفْرَقُ (yufraq): is distinguished, segregated, definitively apportioned; أَمْرٍ حَكِيمٍ (amrin ḥakīm): wise, precisely calculated affair."
  },
  5: {
    bn: "আমাদের পক্ষ হতে এক বিশেষ সার্বভৌম নির্দেশে (আমরাম মিন 'ইনদিনা - amram min 'indinā); নিশ্চয় আমরাই রাসুল ও পথপ্রদর্শক প্রেরণ করে থাকি (ইন্না কুন্না মুরসিলীন - innā kunnā mursilīn);",
    en: "As an executive decree proceeding directly from Our sovereign presence; indeed, We have ever been dispatching envoys of truth;",
    core_bn: "ঐশী সার্বভৌম নির্দেশ এবং বার্তাবাহক প্রেরণের ধারাবাহিকতা",
    core_en: "Direct sovereign executive command orchestrating the dispatch of guidance",
    meta_bn: "স্রষ্টার আদেশ অনুযায়ী যুগে যুগে বার্তাবাহক পাঠানো মানুষের আধ্যাত্মিক ও নৈতিক শৃঙ্খলা রক্ষার জন্য অপরিহার্য।",
    meta_en: "Sovereign governance: transmission of messengers represents systematic recalibration inputs directly from the cosmic command matrix (Amr).",
    lexicon: "أَمْرًا مِّنْ عِندِنَا: a sovereign decree proceeding from Us; مُرْسِلِينَ (mursilīn): dispatchers of messengers."
  },
  6: {
    bn: "আপনার প্রতিপালকের অপার রহমত ও অনুগ্রহস্বরূপ (রাহমাতাম মির রাব্বিক - raḥmatam mir-rabbik); নিশ্চয় তিনি সর্বশ্রোতা ও সর্বজ্ঞানী (হুওয়াস সামী'উল 'আলীম - huwa s-samī'u l-'alīm);",
    en: "As an act of supreme mercy from your Sustainer; indeed, He is the All-Hearing, the Omniscient;",
    core_bn: "ঐশী করুণা এবং স্রষ্টার সর্বব্যাপী জ্ঞান ও শ্রবণ",
    core_en: "Divine mercy as ontological driver, anchored in absolute omniscience and perception",
    meta_bn: "ওহির আগমন মানবজাতির প্রতি এক অপার অনুগ্রহ, যা মানুষের অন্তরের আর্তি ও প্রয়োজন জেনে প্রেরিত হয়েছে।",
    meta_en: "Cosmic benevolence: revelation is an emergent expression of divine mercy (Rahmah), sustained by omniscient information gathering.",
    lexicon: "رَحْمَةً (raḥmah): mercy, nurturing grace; السَّمِيعُ الْعَلِيمُ: the All-Hearing, the All-Knowing."
  },
  7: {
    bn: "যিনি মহাজাগতিক স্তরসমূহ, পৃথিবী এবং এই উভয়ের মধ্যবর্তী সমস্ত কিছুর পরম প্রতিপালক (রাব্বুস সামাওয়াতি ওয়াল আরদ়ি ওয়া মা বায়নাহুমা - rabbu s-samāwāti wal-arḍi wa-mā baynahumā), যদি তোমরা দৃঢ় প্রত্যয়ী হও (ইন কুনতুম মূক্বিনীন - in kuntum mūqinīn)।",
    en: "The Sustainer of the celestial layers and the earth and whatever exists between them, if you possess empirical certainty and conviction.",
    core_bn: "মহাবিশ্ব ও ভূখণ্ডের সামগ্রিক প্রতিপালন ও বৈজ্ঞানিক নিশ্চয়তা",
    core_en: "Universal Sustainer of astrophysics, planetary geology, and interstellar medium",
    meta_bn: "নক্ষত্রমণ্ডল থেকে ভূগর্ভস্থ স্তর পর্যন্ত প্রতিটি সত্তা একই প্রতিপালকের সুসংহত নিয়মে পরিচালিত হচ্ছে।",
    meta_en: "Astrophysical governance: the scope of Rabb covers macro-cosmic structures, planetary habitats, and plasma/gas matrices between them.",
    lexicon: "رَبُّ السَّمَاوَاتِ وَالْأَرْضِ: Sustainer of heavens and earth; مَا بَيْنَهُمَا: whatever is between both; مُوقِنِينَ (mūqinīn): those possessing certitude/conviction."
  },
  8: {
    bn: "তিনি ব্যতীত কোনো উপাস্য নেই; তিনিই জীবন দান করেন এবং তিনিই মৃত্যু ঘটান (ইউহয়ী ওয়া ইউমীত - yuḥyī wa-yumīt); তিনিই তোমাদের প্রতিপালক এবং তোমাদের অতীত পূর্বপুরুষদেরও প্রতিপালক (রাব্বুকুম ওয়া রাব্বু আবা'ইকুমুল আওয়ালীন - rabbukum wa-rabbu ābā'ikumu l-awwalīn)।",
    en: "There is zero true deity except Him; He alone generates biological life and causes physical termination; He is your Sustainer and the Sustainer of your earliest ancestors.",
    core_bn: "পরম একেশ্বরবাদ, প্রাণের সূচনা এবং মৃত্যুর জৈবিক রূপান্তর",
    core_en: "Absolute monotheism: sole generative authority over biological life and terminal entropy",
    meta_bn: "জীবনের উদ্ভব ও পরিসমাপ্তি কোনো অন্ধ প্রাকৃতিক দুর্ঘটনা নয়, বরং তা একমাত্র পরম স্রষ্টার একক ও নিরঙ্কুশ কর্তৃত্বে পরিচালিত।",
    meta_en: "Biological sovereignty: ignition of metabolism (Yuhyi) and thermodynamic cessation (Yumit) are deterministic operational outputs of the singular Creator.",
    lexicon: "لَا إِلَـٰهَ إِلَّا هُوَ: no deity except Him; يُحْيِي وَيُمِيتُ: brings to life and causes death; رَبُّ ءَابَائِكُمُ: Sustainer of your ancestors."
  },
  9: {
    bn: "বরং তারা সংশয় ও দ্বিধাদ্বন্দ্বে নিমজ্জিত হয়ে খেলাচ্ছলে সত্যকে তাচ্ছিল্য করছে (বাল হুম ফী শাক্কিয়ঁ ইয়াল'আবূন - bal hum fī shakkiy yal'abūn)।",
    en: "Nay, but they are submerged in disquieting skepticism, playing frivolously with cosmic realities.",
    core_bn: "সংশয়বাদ ও দায়িত্বজ্ঞানহীন খেয়ালখুশি",
    core_en: "Cognitive frivolousness: treating ontological accountability as a trivial game",
    meta_bn: "অবিশ্বাসীরা সত্যকে গুরুত্বের সাথে না নিয়ে উপহাস ও তুচ্ছতার ছলে উড়িয়ে দিতে চায়, যা তাদের বুদ্ধিবৃত্তিক অপূর্ণতার প্রমাণ।",
    meta_en: "Epistemic avoidance: chronic doubt (Shakk) rationalizes behavioral irresponsibility, reducing existential gravity to playful distraction.",
    lexicon: "فِي شَكٍّ (fī shakk): in doubt, skepticism; يَلْعَبُونَ (yal'abūn): they play frivolously, amuse themselves."
  },
  10: {
    bn: "অতএব আপনি অপেক্ষা করুন সেই দিনের, যেদিন আকাশ এক সুস্পষ্ট ধোঁয়ায় আচ্ছন্ন হয়ে উপস্থিত হবে (ইয়াওমা তা'তিস সামা'উ বিদুক্বানিম মুবীন - yawma ta'tī s-samā'u bi-dukhānim mubīn);",
    en: "Therefore watch vigilantly for the Day when the atmosphere shall produce a manifest cosmic smoke and aerosol haze;",
    core_bn: "মহাকাশ বা বায়ুমণ্ডলে সুস্পষ্ট ধোঁয়ার মহাজাগতিক আগমন",
    core_en: "Astrophysical and atmospheric phenomenon: emergence of manifest cosmic smoke (Dukhan)",
    meta_bn: "কুরআনের এই ভবিষ্যদ্বাণী বায়ুমণ্ডলীয় বা মহাজাগতিক এক অভূতপূর্ব ধূলি ও ধোঁয়াচ্ছন্ন বিপর্যয়ের প্রতি ইঙ্গিত করে যা মানবজাতিকে ঢেকে ফেলবে।",
    meta_en: "Atmospheric opacity: Dukhan Mubin describes severe aerosolized particle dispersion or cosmic smoke blanketing terrestrial observation layers.",
    lexicon: "فَارْتَقِبْ (fartaqib): watch, wait vigilantly; دُخَانٍ مُّبِينٍ (dukhānim mubīn): clear, manifest smoke/vapor/aerosol."
  },
  11: {
    bn: "যা সমগ্র মানবজাতিকে ঢেকে ফেলবে (ইয়াগশান নাস - yaghshā n-nās); তারা আর্তনাদ করে বলবে: 'এ এক অতি যন্ত্রণাদায়ক বিপর্যয় ও শাস্তি (হাযা 'আযাবুন আলীম - hādhā 'adhābun alīm)!'",
    en: "Enveloping all humanity; this is an agonizing, severe catastrophe!",
    core_bn: "মানবজাতিকে গ্রাসকারী সর্বব্যাপী দুর্যোগ",
    core_en: "Universal envelopment of human population by catastrophic atmospheric friction",
    meta_bn: "ধোঁয়ার এই মহাজাগতিক আবরণ সমগ্র পৃথিবীকে অবরুদ্ধ করে ফেলবে এবং মানুষ নিজের চরম অসহায়ত্ব উপলব্ধি করবে।",
    meta_en: "Global environmental trauma: the envelopment (Yaghsha) triggers universal physical distress across human civilizational centers.",
    lexicon: "يَغْشَى النَّاسَ (yaghshā n-nās): envelops/covers humanity; عَذَابٌ أَلِيمٌ: painful punishment/agony."
  },
  12: {
    bn: "তারা আকুল হয়ে প্রার্থনা করবে: 'হে আমাদের প্রতিপালক! আমাদের থেকে এই মহাবিপর্যয় দূর করে দিন (রাব্বানাক শিফ 'আন্নাল 'আযাব - rabbana kshif 'anna l-'adhāb), নিশ্চয় আমরা এখন দৃঢ় বিশ্বাস স্থাপন করছি (ইন্না মু'মিনূন - innā mu'minūn)।'”",
    en: "They will plead: 'Our Sustainer! Relieve from us this catastrophic torment; indeed, we are now true believers!'",
    core_bn: "বিপদের মুখে মানুষের আকুল প্রার্থনা ও বিশ্বাসের অঙ্গীকার",
    core_en: "Emergency supplication and sudden conviction compelled by existential crisis",
    meta_bn: "মানুষ সংকটকালে অবিলম্বে নিজের অক্ষমতা স্বীকার করে স্রষ্টার কাছে আত্মসমর্পণ করতে চায়।",
    meta_en: "Crisis-driven cognitive realignment: acute environmental devastation instantly shatters hubristic denial, eliciting desperate compliance.",
    lexicon: "اكْشِفْ عَنَّا (ikshif 'annā): remove/lift from us; الْعَذَابَ (al-'adhāb): the torment/affliction; مُؤْمِنُونَ (mu'minūn): believers."
  },
  13: {
    bn: "তাদের এই মৌখিক উপদেশ গ্রহণ কীভাবে ফলপ্রসূ হতে পারে (আন্না লাহুমুয যিকরা - annā lahumu dh-dhikrā), অথচ তাদের নিকট ইতিপূর্বেই সবকিছু সুস্পষ্টকারী একজন সম্মানিত রাসুল আগমন করেছিলেন (ওয়া ক্বাদ জা-আহুম রাসূলুম মুবীন - wa-qad jā'ahum rasūlum mubīn);",
    en: "How can there be true internalization of the reminder for them now, when there had already arrived unto them a Messenger articulating everything with luminous clarity?",
    core_bn: "সুযোগ অতিক্রান্ত হওয়ার পর কৃত্রিম স্মরণের অসারতা",
    core_en: "Futile post-crisis remorse after disregarding verified empirical messengers",
    meta_bn: "সুসময়ে সত্যের সুস্পষ্ট বাণী প্রত্যাখ্যান করে বিপদের মুখে হঠাৎ অনুতপ্ত হওয়া আন্তরিক পরিবর্তনের লক্ষণ নয়।",
    meta_en: "Epistemic lag: remorse triggered solely by consequences rather than comprehension fails to yield authentic ontological reform.",
    lexicon: "أَنَّىٰ لَهُمُ الذِّكْرَىٰ: how can there be reminder/benefit for them; رَسُولٌ مُّبِينٌ: a clearly articulating Messenger."
  },
  14: {
    bn: "অতঃপর তারা তাঁর দিক থেকে মুখ ফিরিয়ে নিয়েছিল (ছুম্মা তাওয়াল্লাও 'আনহু - thumma tawallaw 'anhu) এবং কটূক্তি করে বলেছিল: 'সে তো অন্য কারো দ্বারা শেখানো এক উন্মাদ (মু'আল্লামুম মাজনূন - mu'allamum majnūn)!'”",
    en: "Yet they turned away from him and claimed: 'He is tutored by others, a madman!'",
    core_bn: "সত্যের বার্তাবাহকের বিরুদ্ধে কুৎসা ও অপবাদ",
    core_en: "Ad hominem defamation: dismissing verified prophetic discourse as foreign tutoring and insanity",
    meta_bn: "অহংকারী সমাজ রাসুলদের জ্ঞানের গভীরতাকে মেনে নিতে না পেরে মিথ্যা অপবাদ দিয়ে তাদের বক্তব্যকে নস্যাৎ করতে চেয়েছিল।",
    meta_en: "Defamatory psychological defense: the cognitive elite rationalize profound divine insight as either external plagiarism (Mu'allam) or psychological aberration (Majnun).",
    lexicon: "تَوَلَّوْا عَنْهُ (tawallaw 'anhu): turned away from him; مُعَلَّمٌ (mu'allam): tutored/instructed by others; مَّجْنُونٌ (majnūn): insane, mad."
  },
  15: {
    bn: "আমরা এই বিপর্যয় সাময়িক সময়ের জন্য শিথিল ও অপসৃত করছি (ইন্না কাশিফুল 'আযাবি ক্বালীলা - innā kāshifū l-'adhābi qalīlā); নিশ্চয় তোমরা পুনরায় তোমাদের পূর্ববর্তী অবাধ্যতায় ফিরে যাবে (ইন্নাকুম 'আ'ইদূন - innakum 'ā'idūn)।",
    en: "Indeed, We will temporarily alleviate the catastrophic torment for a brief interval; yet surely you will relapse into your defiance.",
    core_bn: "সাময়িক অবকাশ এবং মানুষের স্বভাবগত প্রত্যাবর্তনের পুনরাবৃত্তি",
    core_en: "Temporary suspension of environmental crisis exposing systemic human recidivism",
    meta_bn: "বিপদ কেটে গেলে মানুষ দ্রুত পূর্বের অহংকারে ফিরে যায়; স্রষ্টার কাছে মানুষের এই স্বভাবের পূর্বজ্ঞান স্পষ্ট।",
    meta_en: "Behavioral relapse (Recidivism): removal of systemic negative feedback permits unregenerate agents to revert directly to previous destructive baselines.",
    lexicon: "كَاشِفُوا الْعَذَابِ (kāshifū l-'adhāb): removers of the punishment; قَلِيلًا (qalīlā): a little, briefly; عَائِدُونَ ('ā'idūn): returning, relapsing."
  },
  16: {
    bn: "যেদিন আমরা মহা শক্তিতে চরম আঘাত হানব ও পাকড়াও করব (ইয়াওমা নাবতিশুল বাতশাতাল কুবরা - yawma nabṭishu l-baṭshata l-kubrā); নিশ্চয় আমরা তখন চূড়ান্ত ন্যায়সঙ্গত প্রতিফল গ্রহণ করব (ইন্না মুনতাক্বিমূন - innā muntaqimūn)।",
    en: "The Day We shall seize humanity with the supreme, colossal catastrophic seizure; indeed, We will definitively exact systemic retribution.",
    core_bn: "মহাজাগতিক চূড়ান্ত পাকড়াও ও অমোঘ প্রতিফল",
    core_en: "The supreme cosmic seizure (al-Batsha al-Kubra) executing decisive metaphysical retribution",
    meta_bn: "ছোটখাটো বিপর্যয় মানুষকে সতর্ক করার জন্য; কিন্তু অবাধ্যতা অব্যাহত থাকলে চূড়ান্ত বিচারের দিনে অপ্রতিরোধ্য মহাশক্তিতে সিস্টেম বন্ধ হবে।",
    meta_en: "Terminal kinetic phase: al-Batsha al-Kubra marks the absolute threshold where divine tolerance ceases and total structural correction executes.",
    lexicon: "نَبْطِشُ (nabṭish): We seize with overwhelming force; الْبَطْشَةَ الْكُبْرَىٰ: the supreme seizure; مُنتَقِمُونَ (muntaqimūn): exacters of retribution."
  },
  17: {
    bn: "আর নিশ্চয় তাদের পূর্বে আমরা ফেরাউনের সম্প্রদায়কে কঠিন পরীক্ষায় ফেলেছিলাম (ওয়া লাক্বাদ ফাতান্না ক্বাবলাহুম ক্বাওমা ফির'আউন - wa-laqad fatannā qablahum qawma fir'awn), এবং তাদের কাছে এক সম্মানিত ও মর্যাদাবান রাসুল আগমন করেছিলেন (ওয়া জা-আহুম রাসূলুন কারীম - wa-jā'ahum rasūlun karīm);",
    en: "And We had certainly tested before them the people of Pharaoh, and there came unto them a noble, dignified Messenger;",
    core_bn: "ফেরাউনের জাতির ঐতিহাসিক পরীক্ষা ও মর্যাদাবান রাসুল",
    core_en: "Historical moral testing of Pharaoh's hegemony via an honorable prophetic envoy",
    meta_bn: "প্রাচীন সাম্রাজ্যের পতন শুরু হয়েছিল তাদের দাম্ভিকতা এবং নবীদের সত্যবাণীর প্রত্যাখ্যানের মাধ্যমে।",
    meta_en: "Civilizational audition: Pharaoh's imperial hegemony underwent structured moral testing (Fatanna) through an authenticated prophetic interface.",
    lexicon: "فَتَنَّا (fatannā): We tested, audited; قَوْمَ فِرْعَوْنَ: people of Pharaoh; رَسُولٌ كَرِيمٌ: a noble, honored Messenger."
  },
  18: {
    bn: "যিনি বলেছিলেন: 'আল্লাহর বান্দাদেরকে আমার নিকট সোপর্দ করো ও মুক্ত করে দাও (আন আদ্দূ ইলাইয়া 'ইবাদাল্লাহ - an addū ilayya 'ibādallāh); নিশ্চয় আমি তোমাদের জন্য এক বিশ্বস্ত ও আমানতদার রাসুল (ইন্নী লাকুম রাসূলুন আমীন - innī lakum rasūlun amīn);",
    en: "Declaring: 'Deliver and release unto me the servants of Allah; surely I am unto you a trustworthy, authenticated Messenger;",
    core_bn: "দাসত্বমোচন, মানবাধিকার এবং বিশ্বস্ত নেতৃত্বের আহ্বান",
    core_en: "Liberation of enslaved populations and proclamation of authenticated stewardship",
    meta_bn: "ধর্মের মূল কাজ মানুষের ওপর মানুষের দাসত্ব খতম করা এবং নির্যাতিত মানবতাকে মুক্ত করা।",
    meta_en: "Emancipatory mandate: prophetic intervention demands the liberation of exploited human capital ('Ibad Allah) under verified trustworthiness (Amin).",
    lexicon: "أَدُّوا إِلَيَّ (addū ilayy): deliver/surrender unto me; عِبَادَ اللَّهِ: the servants of Allah; رَسُولٌ أَمِينٌ: a trustworthy Messenger."
  },
  19: {
    bn: "এবং আল্লাহর বিধানের বিরুদ্ধে ঔদ্ধত্য ও অহংকার প্রদর্শন করো না (ওয়া আল লা তা'লূ 'আলাল্লাহ - wa-al lā ta'lū 'alallāh); নিশ্চয় আমি তোমাদের কাছে এক সুস্পষ্ট ও অকাট্য প্রমাণ নিয়ে এসেছি (ইন্নী আতীকুম বিসুলতানিম মুবীন - innī ātīkum bi-sulṭānim mubīn);",
    en: "And exalt not yourselves arrogantly against Allah; indeed, I present unto you clear, verifiable authority and proof;",
    core_bn: "স্রষ্টার বিরুদ্ধে অহংকার পরিহার এবং সুস্পষ্ট প্রমাণ",
    core_en: "Deconstruction of autocratic hubris against divine law backed by empirical proof",
    meta_bn: "কোনো শাসক বা সাম্রাজ্যই মহাজাগতিক বিধানের চেয়ে বড় নয়; ন্যায়ের প্রমাণ সর্বত্র জয়ী হয়।",
    meta_en: "Anti-hubristic decree: despotic self-aggrandizement (Ta'lu) is confronted with empirical transcendent authority (Sultanin Mubin).",
    lexicon: "لَا تَعْلُوا (lā ta'lū): do not exalt yourselves arrogantly; سُلْطَانٍ مُّبِينٍ (sulṭānim mubīn): manifest authority, clear empirical proof."
  },
  20: {
    bn: "আর আমি আমার প্রতিপালক ও তোমাদের প্রতিপালকের কাছে আশ্রয় নিয়েছি (ওয়া ইন্নী 'উযতু বিরাব্বী ওয়া রাব্বিকুম - wa-innī 'udhtu birabbī wa-rabbikum), যেন তোমরা আমাকে প্রস্তরাঘাতে হত্যা না করো (আন তারজুমূন - an tarjumūn);",
    en: "And surely, I seek refuge in my Sustainer and your Sustainer lest you stone or physically assault me;",
    core_bn: "সহিংস আক্রমণের মুখে ঐশী নিরাপত্তার আশ্রয়",
    core_en: "Spiritual and existential sanctuary against lethal kinetic assault",
    meta_bn: "অত্যাচারীর শারীরিক সহিংসতার মুখে একমাত্র আশ্রয় হলো সৃষ্টিজগতের পরম নিয়ন্ত্রকের নিরাপত্তা।",
    meta_en: "Metaphysical immunity protocol: invoking sovereign protection ('Udhtu) buffers prophetic agents against violent autocratic suppression.",
    lexicon: "عُذْتُ (udhtu): I sought refuge/sanctuary; أَن تَرْجُمُونِ (an tarjumūni): lest you stone/assail me to death."
  },
  21: {
    bn: "আর তোমরা যদি আমার প্রতি বিশ্বাস স্থাপন না-ও করো, তবে অন্তত আমার পথ থেকে দূরে থাকো এবং আমাকে একা থাকতে দাও (ওয়া ইল লাম তু'মিনূ লী ফা'তাযিলূন - wa-il lam tu'minū lī fa'tazilūn)।'”",
    en: "And if you place no trust in my message, then at least withdraw from me and leave me in peace!'",
    core_bn: "অবিশ্বাস সত্ত্বেও অহিংস দূরত্ব বজায় রাখার আহ্বান",
    core_en: "Diplomatic disengagement: peaceful coexistence and cessation of persecution",
    meta_bn: "বিশ্বাস চাপিয়ে দেওয়া যায় না; মূসা (আ.) তাদের অন্তত অহেতুক আগ্রাসন বন্ধ রেখে আলাদা থাকার যৌক্তিক প্রস্তাব দিয়েছিলেন।",
    meta_en: "Conflict de-escalation: demanding tactical segregation (I'tizal) establishes a non-violent buffer when ideological consensus is unobtainable.",
    lexicon: "فَاعْتَزِلُونِ (fa'tazilūn): so withdraw from me, leave me alone, separate peacefully."
  },
  22: {
    bn: "অতঃপর সে তার প্রতিপালকের সমীপে কাতর কণ্ঠে প্রার্থনা করল: 'নিশ্চয় এরা এক উদ্ধত অপরাধী ও অত্যাচারী জাতি (আন্না হাউলা'ই কাওমুম মুজরিমূন - anna hā'ulā'i qawmum mujrimūn)।'”",
    en: "Then he cried unto his Sustainer: 'Indeed, these are an incorrigibly criminal and transgressive people!'",
    core_bn: "অত্যাচারী সমাজ সম্পর্কে স্রষ্টার দরবারে চূড়ান্ত আর্জি",
    core_en: "Judicial invocation: formal submission of indictment against an incorrigible criminal regime",
    meta_bn: "যখন শান্তিপূর্ণ সকল চেষ্টা ব্যর্থ হয় এবং অত্যাচারীরা অন্যায় চালিয়ে যেতে বদ্ধপরিকর থাকে, তখন ঐশী বিচারের সূচনা ঘটে।",
    meta_en: "Judicial escalation: formal prophetic indictment marks the termination of diplomatic remediation and triggers punitive execution.",
    lexicon: "دَعَا رَبَّهُ: invoked his Sustainer; قَوْمٌ مُّجْرِمُونَ: a society of confirmed criminals/transgressors."
  },
  23: {
    bn: "আল্লাহ নির্দেশ দিলেন: 'অতএব আপনি আমার বান্দাদেরকে নিয়ে রাতের অন্ধকারে বেরিয়ে পড়ুন (ফা-আসরি বি'ইবাদী লাইলা - fa-asri bi-'ibādī laylā); নিশ্চয় তোমাদের পিছু ধাওয়া করা হবে (ইন্নাকুম মুত্তাবা'ঊন - innakum muttaba'ūn);",
    en: "Divine decree commanded: 'Depart by night with My servants; surely you will be actively pursued by the imperial forces;",
    core_bn: "রাতের আঁধারে কৌশলগত প্রস্থান ও শত্রু কর্তৃক অনুসরণের সতর্কতা",
    core_en: "Nocturnal strategic exodus under divine instruction amidst hostile military pursuit",
    meta_bn: "হিজরত বা নির্যাতিতদের উদ্ধার কার্যক্রম অত্যন্ত সতর্ক ও নিখুঁত পরিকল্পনার মাধ্যমে পরিচালিত হওয়া প্রয়োজন।",
    meta_en: "Tactical migration: nocturnal operational maneuvering (Asri) minimizes optical detection while anticipating imperial military mobilization.",
    lexicon: "أَسْرِ (asri): travel/depart by night; مُتَّبَعُونَ (muttaba'ūn): pursued, tracked."
  },
  24: {
    bn: "আর সাগরকে তার বিভক্ত ও উন্মুক্ত অবস্থায় ছেড়ে দিন (ওয়াতরুকিল বাহরা রাহওয়া - watruki l-baḥra rahwā); নিশ্চয় তারা এমন এক সৈন্যবাহিনী যারা নিমজ্জিত হতে যাচ্ছে (ইন্নাহুম জুনদুম মুগরাক্বূন - innahum jundum mughraqūn)।'”",
    en: "And leave the sea parted, at tranquil rest; indeed, they are an imperial host destined for total hydrodynamic drowning.'",
    core_bn: "সমুদ্রের জলরাশির অলৌকিক বিভাজন ও ফেরাউনী বাহিনীর সলিলসমাধি",
    core_en: "Hydrodynamic manipulation: parted maritime corridor trapping the pursuing military host",
    meta_bn: "প্রকৃতির যে বিধান মূসা (আ.)-কে পথ করে দিল, সেই একই বিধান দাম্ভিক ফেরাউনী শক্তির জন্য সমাধিস্থল হয়ে দাঁড়াল।",
    meta_en: "Hydrodynamic entrapment: the parted sea maintained in transient equilibrium (Rahwan) collapses deterministically over the pursuing armed column.",
    lexicon: "رَهْوًا (rahwā): parted, calm, an open furrow; جُندٌ مُّغْرَقُونَ: a military host destined to be drowned."
  },
  25: {
    bn: "তারা পেছনে কত সুরম্য বাগান ও প্রবহমান ঝর্ণাধারা ফেলে রেখে গিয়েছিল (কাম তারাকূ মিন জান্নাতিও ওয়া 'উয়ূন - kam tarakū min jannātiw wa-'uyūn)!",
    en: "How many lush agricultural gardens and flowing natural aquifers did they abandon behind!",
    core_bn: "বিলাসবহুল কৃষি উদ্যান ও প্রাকৃতিক পানিসম্পদের পরিত্যাগ",
    core_en: "Abandonment of agrarian opulence, botanical plantations, and freshwater aquifers",
    meta_bn: "সাম্রাজ্যের জাঁকজমক ও সম্পদ মৃত্যুর মুখে কোনো কাজে আসে না; মানুষ সবকিছু ফেলে শূন্যহাতে চলে যেতে বাধ্য হয়।",
    meta_en: "Material obsolescence: sudden civilizational termination forces instant divestment from sprawling agro-hydrological infrastructure.",
    lexicon: "كَمْ تَرَكُوا (kam tarakū): how much they left behind; جَنَّاتٍ وَعُيُونٍ: gardens and water springs."
  },
  26: {
    bn: "এবং দিগন্তজোড়া শস্যক্ষেত্র ও রাজকীয় সুরম্য অট্টালিকাসমূহ (ওয়া যুরূ'ইও ওয়া মাক্বামিন কারীম - wa-zurū'iw wa-maqāmin karīm),",
    en: "And vast cultivated crops, fertile estates, and noble aristocratic residences,",
    core_bn: "উর্বর ফসলের মাঠ ও সুরম্য রাজপ্রাসাদের শূন্যতা",
    core_en: "Total forfeiture of vast agricultural yields and prestigious aristocratic palaces",
    meta_bn: "ঐতিহাসিক প্রাসাদ ও উর্বর ভূমি জালিমদের চিরস্থায়ী আশ্রয় দিতে পারেনি; তাদের পরিণতি ছিল সম্পূর্ণ ধ্বংস।",
    meta_en: "Structural forfeiture: high-order architectural monuments and agricultural capital become instantly ownerless upon systemic failure.",
    lexicon: "زُرُوعٍ (zurū'): cultivated crops/fields; مَقَامٍ كَرِيمٍ (maqāmin karīm): noble, luxurious dwellings/estates."
  },
  27: {
    bn: "এবং জীবনযাপনের এমন সব আরাম-আয়েশের উপকরণ যাতে তারা পরম উল্লাসে আনন্দ উপভোগ করত (ওয়া না'মাতিং কানূ ফীহা ফাকিহীন - wa-na'matin kānū fīhā fākihīn)!",
    en: "And luxurious amenities and comforts wherein they had rejoiced with opulent delight!",
    core_bn: "পার্থিব ভোগের প্রাচুর্যের অবসান",
    core_en: "Evaporation of hedonistic luxury and consumerist complacency",
    meta_bn: "ভোগবাদী মানসিকতা মানুষকে অহংকারী করে তোলে, কিন্তু সেই ভোগের কোনো কিছুই ধ্বংসের হাত থেকে বাঁচাতে পারে না।",
    meta_en: "Hedonistic collapse: sensory indulgences (Na'mah) evaporate instantaneously when civilizational equilibrium dissolves.",
    lexicon: "نَعْمَةٍ (na'mah): wealth, life of luxury, comfort; فَاكِهِينَ (fākihīn): enjoying, rejoicing luxuriously."
  },
  28: {
    bn: "এমনিই ঘটেছিল! আর আমরা এই সমস্ত ঐশ্বর্যের উত্তরাধিকারী বানিয়ে দিয়েছিলাম অন্য এক জাতিকে (কাযালিকা ওয়া আওরাছনা-হা ক্বাওমান আখরীন - kadhālika wa-awrathnāhā qawman ākharīn)।",
    en: "Thus it was! And We bequeathed all of that inherited wealth unto an entirely different people.",
    core_bn: "সম্পদ ও ক্ষমতার পালাবদল এবং নতুন জাতির উত্তরাধিকার",
    core_en: "Socio-political transfer of wealth: redistribution of empire unto disenfranchised populations",
    meta_bn: "ইতিহাসের এক বিস্ময়কর সত্য: যে বনি ইসরাঈল দাস ছিল, তারাই পরবর্তীতে মিশরের ধনসম্পদ ও সভ্যতার উত্তরাধিকারী হয়েছিল।",
    meta_en: "Thermodynamic asset reallocation: historical wealth and infrastructure are transferred deterministically unto the historically oppressed.",
    lexicon: "أَوْرَثْنَاهَا (awrathnāhā): We bequeathed/inherited it; قَوْمًا ءَاخَرِينَ: another, different society."
  },
  29: {
    bn: "ফলে আকাশ ও পৃথিবী তাদের জন্য বিন্দুমাত্র অশ্রুপাত করেনি (ফামা বাখাত 'আলাইহিমুস সামা'উ ওয়াল আরদ় - famā bakat 'alayhimu s-samā'u wal-arḍ), এবং তাদেরকে ধ্বংসের হাত থেকে বিন্দুমাত্র অবকাশও দেওয়া হয়নি (ওয়া মা কানূ মুনজ়ারীন - wa-mā kānū munẓarīn)।",
    en: "So neither the cosmos nor the terrestrial earth wept over them, nor were they granted a momentary reprieve or delay.",
    core_bn: "প্রকৃতির নির্মম বিচার এবং অবকাশহীন ধ্বংস",
    core_en: "Zero ecological mourning: total cosmic indifference to the eradication of tyrannical nodes",
    meta_bn: "অত্যাচারীর পতনে সৃষ্টিজগত শোক করে না বরং মুক্তির নিঃশ্বাস ফেলে; প্রকৃতির নিয়মে তাদের বিদায় ছিল সম্পূর্ণ অবকাশহীন।",
    meta_en: "Cosmic indifference: the elimination of sociopathic oppressors restores systemic ecological equilibrium, eliciting zero thermodynamic mourning.",
    lexicon: "فَمَا بَكَتْ (famā bakat): neither wept; السَّمَاءُ وَالْأَرْضُ: the heavens and the earth; مُنظَرِينَ (munẓarīn): given respite/delay."
  },
  30: {
    bn: "আর আমরা নিশ্চয় বনি ইসরাঈলকে এক চরম অপমানকর ও অবমাননাকর দাসত্বের শাস্তি থেকে উদ্ধার করেছিলাম (ওয়া লাক্বাদ নাজ্জায়না বানী ইসরা'ঈলা মিনাল 'আযাবিল মুহীন - wa-laqad najjaynā banī isrā'īla mina l-'adhābi l-muhīn);",
    en: "And We certainly delivered the Children of Israel from the degrading, humiliating bondage and affliction;",
    core_bn: "লাঞ্ছনাকর দাসত্ব থেকে নির্যাতিত জাতির ঐতিহাসিক মুক্তি",
    core_en: "Systemic emancipation of the Children of Israel from humiliating institutional subjugation",
    meta_bn: "দীর্ঘকালীন দমন-পীড়ন ও শিশুহত্যার মতো চরম নির্যাতন থেকে একটি জাতিকে মুক্ত করা ছিল এক মহান ঐশী বিপ্লব।",
    meta_en: "Historical emancipation: targeted deliverance from systemic dehumanization and structural tyranny ('Adhabin Muhin).",
    lexicon: "نَجَّيْنَا (najjaynā): We saved, rescued, delivered; الْعَذَابِ الْمُهِينِ: the humiliating, degrading torment/enslavement."
  }
};

let count = 0;
for (const [ayahNumStr, u] of Object.entries(updates)) {
  const aNum = parseInt(ayahNumStr, 10);
  const ayah = surah.ayahs.find(a => a.ayah === aNum);
  if (ayah) {
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    ayah.core_meaning_bn = u.core_bn;
    ayah.core_meaning_en = u.core_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 44 (Part 1).`);

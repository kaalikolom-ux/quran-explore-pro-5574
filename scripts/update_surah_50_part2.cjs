const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/50.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  23: {
    bn: "আর তার নিয়োজিত সঙ্গী ফেরেশতা বলবে: 'এই যে তার সমগ্র কর্মলিপি, যা আমার কাছে প্রস্তুত ও সুসংরক্ষিত রয়েছে (হাযা মা লাদাইয়া 'আতীদ - hādhā mā ladayya 'atīd)।'",
    en: "And his assigned observing companion will present: 'Here is his operational ledger, fully compiled, verified, and ready in my custody.'",
    core_bn: "কর্মলিপির নির্ভুল প্রস্তুতি ও উপস্থাপন",
    core_en: "Evidentiary presentation: certified behavioral ledger ready for judicial audit",
    meta_bn: "কোনো তথ্য বা প্রমাণ হারিয়ে যাবে না; পর্যবেক্ষক ফেরেশতা প্রতিটি কাজের নিখুঁত রেকর্ড বিচারকের সামনে পেশ করবে।",
    meta_en: "Judicial data handover: the telemetry companion (Qarinuh) submits the audited behavioral dataset (Ladayya 'Atid) to the cosmic court.",
    lexicon: "قَالَ قَرِينُهُ (qāla qarīnuh): his companion said; هَـٰذَا مَا لَدَيَّ عَتِيدٌ: here is what is with me, ready and prepared."
  },
  25: {
    bn: "যে ছিল যে কোনো কল্যাণকর ও গঠনমূলক কাজে চরম বাধা সৃষ্টিকারী (মান্না'ইল লিলখাইর - mannā'il lil-khayr), সীমালঙ্ঘনকারী অত্যাচারী (মু'তাদিন - mu'tad) এবং মানুষকে বিভ্রান্তকারী সংশয়বাদী (মুরীব - murīb);",
    en: "Every habitual obstructor of systemic benevolence and common good, tyrannical aggressor, and destructive distributor of skeptical doubt;",
    core_bn: "কল্যাণে বাধা দেওয়া, সীমালঙ্ঘন ও সংশয়বাদের অপরাধ",
    core_en: "Triple systemic pathology: obstructing public welfare, violent aggression, and chronic disquieting skepticism",
    meta_bn: "সমাজে ভালো কাজের বিরোধিতা করা, মানুষের অধিকার হরণ করা এবং নীতিগত মূল্যবোধকে অবমূল্যায়ন করে সংশয় ছড়ানো চরম অপরাধ।",
    meta_en: "Sociopathic behavioral triad: suppressing social regeneration (Manna'in lil-Khayr), kinetic overreach (Mu'tadin), and spreading informational entropy (Murib).",
    lexicon: "مَنَّاعٍ لِّلْخَيْرِ (mannā'il lil-khayr): habitual hinderer of good; مُعْتَدٍ (mu'tad): aggressive transgressor; مَرِيبٍ (murīb): chronic skeptic, causing disquieting doubt."
  },
  27: {
    bn: "তার পথভ্রষ্টকারী সহচর শয়তান আত্মপক্ষ সমর্থন করে বলবে: 'হে আমাদের প্রতিপালক! আমি তাকে জোরপূর্বক বিদ্রোহী বা পথভ্রষ্ট করিনি (মা আতগাইতুহূ - mā aṭghaytuh); বরং সে নিজেই দূরবর্তী ঘোর বিভ্রান্তিতে নিমজ্জিত ছিল (ওয়া লাকিন কানা ফী দালা-লিম বা'ঈদ - wa-lākin kāna fī ḍalālim ba'īd)।'",
    en: "His deceptive impulse companion will plead in self-defense: 'O our Sustainer! I did not compel him into rebellion, but he himself was already freely submerged in distant, deep-seated misdirection!'",
    core_bn: "শয়তানের আত্মপক্ষ সমর্থন ও মানুষের স্বাধীন ইচ্ছার দায়",
    core_en: "Dissociation of demonic tempter: free will and personal culpability for moral misdirection",
    meta_bn: "শয়তানের কোনো জবরদস্তিমূলক ক্ষমতা নেই; মানুষ নিজেই যখন সত্যের পথ ছেড়ে মন্দকে বেছে নেয়, তখনই শয়তানের ফাঁদে পড়ে।",
    meta_en: "Jurisprudential dissociation: external instigators (Qarin) carry zero legal compulsion over human decisions; autonomous moral agents bear direct thermodynamic responsibility.",
    lexicon: "مَا أَطْغَيْتُهُ (mā aṭghaytuh): I did not make him transgress/rebel; فِي ضَلَالٍ بَعِيدٍ: in distant, severe error/deviation."
  },
  29: {
    bn: "আল্লাহ বলবেন: 'আমার দরবারে প্রদত্ত চূড়ান্ত রায় কখনোই পরিবর্তিত হয় না (মা ইউবাদ্দালুল ক্বাওলু লাদাইয়া - mā yubaddalu l-qawlu ladayy), আর আমি আমার বান্দাদের প্রতি বিন্দুমাত্র জুলুমকারী নই (ওয়া মা আনা বিজ়াল্লামিল লিল'আবীদ - wa-mā ana bi-ẓallāmil lil-'abīd)।'",
    en: "Divine decree states: 'The irrevocable verdict of My word is never altered in My presence, and never am I unjust in the slightest measure unto the servants.'",
    core_bn: "ঐশী বিধির অপরিবর্তনীয়তা এবং স্রষ্টার পরম ন্যায়বিচার",
    core_en: "Invariance of divine justice: unalterable verdict and absolute elimination of systemic injustice",
    meta_bn: "স্রষ্টার বিচারব্যবস্থায় কোনো স্বজনপ্রীতি বা নিয়মের ব্যত্যয় ঘটে না; যা নির্ধারিত তা পরম ন্যায়ের সাথেই কার্যকর হবে।",
    meta_en: "Mathematical invariance of cosmic jurisprudence: the computational output of universal justice (al-Qawl) is strictly immutable, guaranteeing zero arbitrary oppression (Zallamin lil-'Abid).",
    lexicon: "مَا يُبَدَّلُ الْقَوْلُ: the decree/word cannot be altered; وَمَا أَنَا بِظَلَّامٍ لِّلْعَبِيدِ: and I am not unjust to the servants."
  },
  34: {
    bn: "মুত্তাকিদেরকে সম্মানভরে বলা হবে: 'তোমরা পূর্ণ শান্তি, নিরাপত্তা ও প্রশান্তির সাথে জান্নাতে প্রবেশ করো (উদ্বখুলূহা বিসালাম - udkhulūhā bi-salām); এ-ই হলো অনন্ত অমরত্বের মহা দিবস (যালিকা ইয়াওমুল খুলূদ - dhālika yawmu l-khulūd)!'",
    en: "It will be declared unto them: 'Enter it in flawless peace, security, and tranquility; this is the monumental Day of Infinite Immortality!'",
    core_bn: "শান্তির সাথে জান্নাতে প্রবেশ ও অনন্ত অমরত্ব",
    core_en: "Entrance into thermodynamic sanctuary: Yawm al-Khulud (Day of Infinite Immortality)",
    meta_bn: "জান্নাত হলো এমন এক জগৎ যেখানে কোনো অশান্তি বা সমাপ্তি নেই; জীবন সেখানে অনন্তকাল ধরে বিকশিত হবে।",
    meta_en: "Zero-entropy state transition: entering the eternal phase space (Yawm al-Khulud) with total absence of friction, fear, or decay (Bi-Salam).",
    lexicon: "ادْخُلُوهَا بِسَلَامٍ (udkhulūhā bi-salām): enter it in peace/safety; يَوْمُ الْخُلُودِ (yawmu l-khulūd): the Day of Eternity/Immortality."
  },
  35: {
    bn: "সেখানে তাদের জন্য উপস্থিত থাকবে যা কিছু তাদের মন কামনা করে (লাহুম মা ইয়াশা'ঊনা ফীহা - lahum mā yashā'ūna fīhā), আর আমাদের কাছে রয়েছে তার চেয়েও বহুগুণ অধিক ও অতিরিক্ত নিয়ামত (ওয়া লাদাইনা মাযীদ - wa-ladaynā mazīd)!",
    en: "They shall possess therein whatever their consciousness desires, and in Our presence is an infinite excess beyond all comprehension!",
    core_bn: "আকাঙ্ক্ষার পূর্ণ বাস্তবায়ন এবং ঐশী অসীম অতিরিক্ত নিয়ামত (মাযীদ)",
    core_en: "Infinite excess (Mazid): total fulfillment of conscious desire supplemented by unquantifiable divine grace",
    meta_bn: "মানুষ যা কল্পনা করতে পারে জান্নাতে তা তো পাবেই, উপরন্তু স্রষ্টার পক্ষ থেকে থাকবে এমন অনন্য উপহার যা মানুষের চিন্তারও অতীত—যেমন মহান আল্লাহর পরম সান্নিধ্য ও দর্শন।",
    meta_en: "Open-ended utility optimization: finite human cognitive desire is saturated completely (Ma Yashā'ūn), crowned by infinite divine transcendental transcendence (Mazid).",
    lexicon: "مَّا يَشَاءُونَ (mā yashā'ūn): whatever they wish/desire; وَلَدَيْنَا مَزِيدٌ (wa-ladaynā mazīd): and with Us is an increase/boundless excess."
  },
  36: {
    bn: "আর এদের পূর্বে আমরা এমন বহু প্রজন্ম ও জাতিকে বিনাশ করেছি যারা শক্তিমত্তা ও রণকৌশলে এদের চেয়ে বহুগুণ প্রবল পরাক্রমশালী ছিল (হুম আশাদ্দু মিনহুম বাতশা - hum ashaddu minhum baṭshā); ফলে তারা আত্মরক্ষার খোঁজে দেশ-বিদেশের বিভিন্ন জনপদে অনুসন্ধান চালিয়েছিল (ফানাক্কাবূ ফিল বিলাদ - fa-naqqabū fil-bilād); কিন্তু ধ্বংস থেকে তাদের কোনো নিষ্কৃতি বা আশ্রয়ের স্থান ছিল কি (হাল মিম মাহীস - hal mim maḥīṣ)?",
    en: "And how many a civilization before them did We eradicate who possessed martial prowess far superior to them, traversing and excavating throughout the territories; did they locate any sanctuary of escape from Our judgment?",
    core_bn: "পরাক্রমশালী অতীতের সাম্রাজ্যসমূহের পলায়নে ব্যর্থতা",
    core_en: "Geographic search for escape: absolute inability of militarily superior civilizations to evade deterministic judgment",
    meta_bn: "যে জাতিই সাম্রাজ্য বিস্তার করে ক্ষমতার দম্ভ দেখিয়েছে, তারা প্রকৃতির বিচার থেকে বাঁচতে কোনো আশ্রয় পায়নি; ইতিহাস মানুষের সবচেয়ে বড় আয়না।",
    meta_en: "Spatial entrapment: no amount of geographic traversal or fortification (Naqqabu fil-bilad) offers escape (Mahis) from thermodynamic civilizational collapse.",
    lexicon: "أَشَدَّ مِنْهُم بَطْشًا: mightier in force/strike than them; فَنَقَّبُوا فِي الْبِلَادِ: they traversed/probed through the lands; هَلْ مِن مَّحِيصٍ (hal mim maḥīṣ): is there any place of escape?"
  },
  37: {
    bn: "নিশ্চয় এতে এক গভীর ও কার্যকর স্মারক-উপদেশ রয়েছে সেই ব্যক্তির জন্য (ইন্না ফী যালিকা লাযিকরা - inna fī dhālika la-dhikrā), যার রয়েছে এক জীবন্ত ও জাগ্রত অন্তর (লিমান কানা লাহূ ক্বালব - liman kāna lahū qalb), অথবা যে পূর্ণ মনোযোগ দিয়ে শ্রবণ করে এবং সেখানে সশরীরে ও সচেতনে উপস্থিত থাকে (আও আলক্বাস সাম'আ ওয়াহুওয়া শাহীদ - aw alqa s-sam'a wa-huwa shahīd)!",
    en: "Indeed, in that historical precedent is a profound pedagogical reminder for whoever possesses a perceptive, living intellect, or who directs his sensory auditory attention while remaining cognitively present and alert!",
    core_bn: "জাগ্রত হৃদয় ও একাগ্র মনোযোগের মাধ্যমে সত্য উপলব্ধি",
    core_en: "Cognitive prerequisites for truth: a conscious, perceptive heart or engaged observational presence (Alqa al-Sam'a)",
    meta_bn: "উপদেশ তখনই কাজে লাগে যখন মানুষের ভেতর চিন্তা করার সদিচ্ছা থাকে এবং সে কোনো পক্ষপাত ছাড়া গভীর মনোযোগ দিয়ে সত্য কথা শোনে।",
    meta_en: "Epistemological processing requirements: true learning demands either an active reflective cognitive faculty (Qalb) or total perceptual presence and sensory alignment (Alqa al-Sam'a wa-Huwa Shahid).",
    lexicon: "لَذِكْرَىٰ (la-dhikrā): a profound reminder; لِمَن كَانَ لَهُ قَلْبٌ: for him who possesses a living heart/intellect; أَلْقَى السَّمْعَ وَهُوَ شَهِيدٌ: gave ear while being an attentive witness."
  },
  39: {
    bn: "অতএব তারা যা কিছু অবান্তর কথা বলে তার মুখে আপনি পরম ধৈর্য ধারণ করুন (ফাসবির 'আলা মা ইয়াক্বূলূন - faṣbir 'alā mā yaqūlūn), এবং আপনার প্রতিপালকের সপ্রশংস মহিমা ও পবিত্রতা ঘোষণা করুন সূর্যোদয়ের পূর্বে এবং সূর্যাস্তের পূর্বে (ক্বাবলা তুলূ'ইশ শামসি ওয়া ক্বাবলাল গুরূব - qabla ṭulū'i sh-shamsi wa-qabla l-ghurūb);",
    en: "Therefore maintain patient forbearance over whatever they utter in ridicule, and celebrate the cosmic praise and glory of your Sustainer prior to the ascent of the sun and prior to its setting;",
    core_bn: "বিরোধীদের অপপ্রচারের মুখে ধৈর্য এবং প্রভাত ও সন্ধ্যার তাসবীহ",
    core_en: "Circadian psychological synchronization: patient resilience fortified by dawn and dusk cosmic glorification",
    meta_bn: "মানুষের কটূক্তি ও নেতিবাচক কথায় বিচলিত না হয়ে নির্দিষ্ট সময়ে (ফজর ও আসর) স্রষ্টার প্রশংসায় নিমগ্ন থাকা স্নায়বিক প্রশান্তি ও মানসিক দৃঢ়তা জোগায়।",
    meta_en: "Circadian biorhythm calibration: aligning cognitive praise (Tasbih) with astronomical transitions (pre-sunrise and pre-sunset) neutralizes social friction through cosmological resonance.",
    lexicon: "فَاصْبِرْ عَلَىٰ مَا يَقُولُونَ: so be patient over what they say; سَبِّحْ بِحَمْدِ رَبِّكَ: glorify with the praise of your Sustainer; قَبْلَ طُلُوعِ الشَّمْسِ وَقَبْلَ الْغُرُوبِ: before sunrise and before sunset."
  },
  40: {
    bn: "এবং রাতের একাংশেও তাঁর মহিমাকীর্তন করুন (ওয়া মিনাল লাইলি ফাসাব্বিহহু - wa-mina l-layli fasabbiḥ-hu), এবং নামাজের সাজদাসমূহের সমাপ্তির পরও (ওয়া আদবারাস সুজূদ - wa-adbāra s-sujūd)।",
    en: "And during portions of the nocturnal darkness glorify His cosmic transcendence, and immediately following the culmination of conscious prostrations.",
    core_bn: "রাতের ইবাদত ও সালাত-পরবর্তী তাসবীহ",
    core_en: "Nocturnal contemplative discipline and post-prostration cognitive stabilization",
    meta_bn: "রাতের নির্জনতায় স্রষ্টার সান্নিধ্য লাভ করা আত্মশুদ্ধির সর্বোচ্চ শিখর; সালাতের পর তাসবীহ মানুষের হৃদয়কে সার্বক্ষণিক সত্যের সাথে যুক্ত রাখে।",
    meta_en: "Nocturnal cognitive consolidation: nighttime contemplation and post-prostration meditative sequences (Adbara al-Sujud) reinforce psychological equilibrium.",
    lexicon: "وَمِنَ اللَّيْلِ فَسَبِّحْهُ: and from the night glorify Him; أَدْبَارَ السُّجُودِ (adbāra s-sujūd): after the prostrations."
  },
  41: {
    bn: "আর আপনি নিবিষ্ট হয়ে শুনুন সেই দিনের আহ্বান, যেদিন এক ঘোষণাকারী আহ্বানকারী অতি নিকটবর্তী স্থান থেকেই ডাক দেবে (ইয়াওমা ইউনাদিল মুনাদি মিম মাকানিন ক্বারীব - yawma yunādi l-munādi mim makānin qarīb);",
    en: "And listen attentively for the Day when the universal Caller shall proclaim from an intimately proximate proximity—",
    core_bn: "অতি নিকটবর্তী স্থান থেকে মহাজাগতিক আহ্বানের ডাক",
    core_en: "Universal acoustic broadcast: the Herald summoning from an immediate, non-delayed topological locus",
    meta_bn: "পরকালের সেই মহাজাগতিক আহ্বান কোনো দূরবর্তী স্থান থেকে নয়, বরং প্রতিটি মানুষের অস্তিত্বের অত্যন্ত নিকট থেকে ধ্বনিত হবে যেন সে নিজেই সরাসরি শুনছে।",
    meta_en: "Topological immediacy: the final sonic broadcast operates without relativistic propagation delay, resonating from within proximate perceptual fields (Makanin Qarib).",
    lexicon: "وَاسْتَمِعْ (wastami'): and listen attentively; يُنَادِ الْمُنَادِ: the Caller calls out; مِن مَّكَانٍ قَرِيبٍ: from a near/proximate place."
  },
  42: {
    bn: "যেদিন সমস্ত সৃষ্টি পরম সত্যের সেই প্রলয়ঙ্করী মহাধ্বনি চাক্ষুষ শুনতে পাবে (ইয়াওমা ইয়াসমা'ঊনাস সাইহাতা বিল হাক্ক - yawma yasma'ūna ṣ-ṣayḥata bil-ḥaqq); এ-ই হলো ভূগর্ভ থেকে পুনরুত্থানের মহানির্গমন দিবস (যালিকা ইয়াওমুল খুরূজ - dhālika yawmu l-khurūj)!",
    en: "The Day when all creation shall definitively hear the cataclysmic resonance in absolute, observable truth; that is the Day of Universal Emergence from biological decomposition!",
    core_bn: "মহাধ্বনি শ্রবণ ও কবর থেকে পুনরুত্থানের মহানির্গমন (ইয়াওমুল খুরূজ)",
    core_en: "Universal bio-acoustic resonance (al-Sayhah) triggering universal somatic emergence (Yawm al-Khuruj)",
    meta_bn: "সেই মহা সাইহা বা মহাধ্বনি সৃষ্টির প্রতিটি পরমাণুতে স্পন্দন তৈরি করবে এবং মৃতদেহগুলো পুনর্গঠিত হয়ে মাটি ফুঁড়ে বেরিয়ে আসবে।",
    meta_en: "Acoustic-energetic activation: the resonant shockwave (al-Sayhah bil-Haqq) catalyzes global biological reanimation and emergence from terrestrial substrates (Yawm al-Khuruj).",
    lexicon: "يَسْمَعُونَ الصَّيْحَةَ بِالْحَقِّ: they hear the mighty blast in truth; يَوْمُ الْخُرُوجِ (yawmu l-khurūj): the Day of Emergence/Resurrection."
  },
  43: {
    bn: "নিশ্চয় আমরাই জীবনের সূচনা করি এবং আমরাই মৃত্যু ঘটাই (ইন্না নাহনু নুহয়ী ওয়া নুমীত - innā naḥnu nuḥyī wa-numīt), আর আমাদের কাছেই সকলের চূড়ান্ত প্রত্যাবর্তন (ওয়া ইলাইনাল মাসীর - wa-ilaynā l-maṣīr);",
    en: "Indeed, it is We alone Who originate biological life and orchestrate biological death, and unto Us is the definitive terminal migration of all existence;",
    core_bn: "জীবন ও মৃত্যুর একক কর্তৃত্ব এবং চূড়ান্ত প্রত্যাবর্তন",
    core_en: "Absolute biological sovereignty: generation of life, induction of entropy, and terminal convergence",
    meta_bn: "জীবনের প্রতিটি শ্বাস এবং মৃত্যুর প্রতিটি মুহূর্ত স্রষ্টার নিখুঁত নিয়মে পরিচালিত; অস্তিত্বের সামগ্রিক যাত্রা শেষ পর্যন্ত তাঁর দিকেই ধাবিত।",
    meta_en: "Thermodynamic and cosmological loop closure: the complete biological cycle (Nuḥyī wa-Numīt) converges deterministically upon the divine terminal attractor (al-Masir).",
    lexicon: "نُحْيِي وَنُمِيتُ: We bring to life and cause death; إِلَيْنَا الْمَصِيرُ: unto Us is the destination/convergence."
  },
  44: {
    bn: "যেদিন এই ভূত্বক বিদীর্ণ ও ফেটে যাবে এবং মানুষ দ্রুতবেগে ছুটে বেরিয়ে আসবে (ইয়াওমা তাশাক্বক্বাক্বুল আরদ়ু 'আনহুম সিরা'আ - yawma tashaqqaqu l-arḍu 'anhum sirā'ā); এই সমবেতকরণ আমাদের জন্য অত্যন্ত সহজসাধ্য এক বিষয় (যালিকা হাশরুন 'আলাইনা ইয়াসীর - dhālika ḥashrun 'alaynā yasīr)!",
    en: "On the Day when the terrestrial crust ruptures apart from above them and humanity surges forth in rapid acceleration; such a universal assembly is effortlessly facile for Us!",
    core_bn: "ভূত্বক বিদীর্ণ হওয়া ও দ্রুতবেগে পুনরুত্থান",
    core_en: "Geophysical rupture of planetary crust and rapid mass emergence of reconstructed humanity",
    meta_bn: "বিশাল এই পৃথিবীর কোটি কোটি বছরের সমাধি এক মুহূর্তে উন্মোচিত হয়ে পড়বে; স্রষ্টার অসীম ক্ষমতার কাছে সমগ্র মানবজাতিকে একত্রিত করা এক সেকেন্ডের কাজ।",
    meta_en: "Planetary crustal fission and mass emergence: rapid tectonic de-consolidation (Tashaqqaqu al-Ard) releases reconstructed biological entities; gathering them requires zero computational strain (Hashrun 'alayna Yasir).",
    lexicon: "تَشَقَّقُ الْأَرْضُ (tashaqqaqu l-arḍ): the earth cracks open/ruptures; سِرَاعًا (sirā'an): rapidly, hastily; حَشْرٌ عَلَيْنَا يَسِيرٌ: a gathering easily accomplished for Us."
  },
  45: {
    bn: "তারা যা কিছু বিভ্রান্তিকর কথা বলে তা আমাদের পূর্ণ জানা রয়েছে (নাহনু আ'লামু বিমা ইয়াক্বূলূন - naḥnu a'lamu bimā yaqūlūn), আর আপনি তাদের ওপর কোনো জোরজবরদস্তিকারী নন (ওয়া মা আন্তা 'আলাইহিম বিজাব্বার - wa-mā anta 'alayhim bi-jabbār); অতএব যে ব্যক্তি আমার সতর্কীকৃত শাস্তিকে ভয় করে, তাকে আপনি এই কুরআনের সাহায্যে সত্যের স্মারক উপদেশ প্রদান করুন (ফাযাক্কির বিল কুর'আনি মাইঁ ইয়াখাফু ওয়া'ঈদ - fa-dhakkir bil-qur'āni may yakhāfu wa'īd)।",
    en: "We are fully cognizant of whatever they articulate in defiance, and you are not an authoritarian despot over them to compel faith. Therefore, illuminate and admonish through the recitative code of the Qur'an whoever maintains reverent awe of My solemn warning.",
    core_bn: "স্বাধীন ইচ্ছাশক্তির প্রতি শ্রদ্ধা, জবরদস্তির অস্বীকৃতি এবং কুরআনের মাধ্যমে উপদেশ",
    core_en: "Respect for moral agency: repudiation of coercive tyranny (Jabbar) and guiding through analytical Quranic discourse",
    meta_bn: "ইসলাম কারো ওপর ধর্ম চাপিয়ে দেওয়ার অনুমোদন দেয় না; রাসুলের কাজ কেবল আন্তরিক ও যুক্তিনির্ভর উপদেশ পৌঁছে দেওয়া—যাদের অন্তরে সত্যের উপলব্ধি রয়েছে তারা এর আলো গ্রহণ করবে।",
    meta_en: "Non-coercive pedagogy: spiritual and philosophical conviction requires uncoerced agency (wa-ma anta 'alayhim bi-Jabbar); the Quran functions as an open epistemic beacon for receptive consciousness.",
    lexicon: "بِمَا يَقُولُونَ: of what they say; بِجَبَّارٍ (bi-jabbār): a tyrant, autocrat, compeller; فَذَكِّرْ بِالْقُرْءَانِ (fa-dhakkir bil-qur'ān): so remind/admonish with the Quran; مَن يَخَافُ وَعِيدِ: whoever fears My warning."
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

// Clean any bracket remnants across all ayahs in Surah 50
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 50 (Part 2).`);

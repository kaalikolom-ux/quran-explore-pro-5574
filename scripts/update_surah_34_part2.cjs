const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/34.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  29: {
    bn: "আর তারা উপহাসচ্ছলে বলে: 'তোমরা যদি সত্যবাদী হও, তবে বলো সেই প্রতিশ্রুত মহাপ্রলয় ও জবাবদিহিতার দিন কখন বাস্তবায়িত হবে (মাতা হাযাল ওয়া'দু - matā hādha l-wa'd)?'",
    en: "And they cynically challenge: 'When will this promised systemic reckoning materialize, if you are indeed truthful?'",
    core_bn: "জবাবদিহিতার দিন নিয়ে উপহাসমূলক প্রশ্ন",
    core_en: "Cynical demands for temporal coordinates of the promised cosmic reckoning",
    meta_bn: "সত্যের অবধারিত পরিণতিকে উপহাস করে সময় জানতে চাওয়া অবিশ্বাসীদের এক চিরাচরিত মনস্তাত্ত্বিক পলায়নপরতা।",
    meta_en: "Demanding immediate chronological coordinates for entropy reflects superficial cognitive avoidance.",
    lexicon: "مَتَىٰ هَٰذَا الْوَعْدُ: when is this promise; صَادِقِينَ: truthful."
  },
  30: {
    bn: "তুমি বলে দাও: 'তোমাদের জন্য নির্ধারিত রয়েছে এমন এক মহাদিবসের সময়সীমা (মী'আদু ইয়াওমিন - mī'ādu yawmin), যা থেকে তোমরা এক মুহূর্তও বিলম্বিত করতে পারবে না এবং এক মুহূর্ত এগিয়েও আনতে পারবে না (লা তাসতা'খিরূনা 'আনহু সা'আতাও ওয়ালা তাসতাক্বদিমূন - lā tasta'khirūna 'anhu sā'ataw wa-lā tastagdimūn)।'",
    en: "Say: 'For you is the irrevocably fixed appointment of a Day which you cannot postpone by a single fraction of an hour, nor can you advance it.'",
    core_bn: "অমোঘ নির্ধারিত মুহূর্ত ও অপরিবর্তনীয় সময়সীমা",
    core_en: "Irrevocably calibrated temporal coordinate of universal collapse immune to delay or acceleration",
    meta_bn: "মহাজাগতিক ঘটনা এবং জীবনের প্রতিটি সমাপ্তির মুহূর্ত পদার্থবিদ্যার নিয়মের মতোই সুনির্দিষ্ট ও অপরিবর্তনীয়।",
    meta_en: "Temporal bounds governing macro-historical collapse are mathematically fixed and impervious to human intervention.",
    lexicon: "مِيعَادُ يَوْمٍ (mī'ādu yawmin): appointment of a Day; لَا تَسْتَأْخِرُونَ: you cannot delay; لَا تَسْتَقْدِمُونَ: you cannot advance."
  },
  32: {
    bn: "দাম্ভিক ও সুবিধাভোগী নেতৃত্ব তখন তাদের অধীনস্থ দুর্বল শোষিতদের বলবে: 'তোমাদের কাছে যখন স্পষ্ট প্রামাণ্য পথনির্দেশ এসেছিল, তখন কি আমরা তোমাদের তা গ্রহণ করতে জোরপূর্বক বাধা দিয়েছিলাম (আনাহনু সাদাদনাকুম 'আনিল হুদা - a-naḥnu ṣadadnākum 'ani l-hudā)? বরং তোমরা নিজেরাই ছিলে সত্যত্যাগী অপরাধী!'",
    en: "The arrogant elites will retort to the historically oppressed: 'Did we coercively obstruct you from enlightened guidance after it arrived at your intellect? Rather, you yourselves were active transgressors!'",
    core_bn: "নেতা ও অনুসারীদের পারস্পরিক দোষারোপ",
    core_en: "Mutual recrimination between manipulative oligarchs and willingly compliant followers",
    meta_bn: "বিচারের মুখোমুখি হয়ে নেতৃত্ব ও অনুসারীরা একে অপরকে দোষারোপ করবে; অথচ প্রত্যেকেই নিজ নিজ অন্ধ আনুগত্য ও নৈতিক ভীরুতার জন্য সমান দায়ী।",
    meta_en: "Systemic culpability distributes between manipulative leadership and subordinates who willfully abdicate their critical reason.",
    lexicon: "اسْتَكْبَرُوا: were arrogant; اسْتُضْعِفُوا: were deemed weak/oppressed; صَدَدْنَاكُم: we obstructed you; مُجْرِمِينَ: criminals."
  },
  34: {
    bn: "আর আমরা যখনই কোনো জনপদে সতর্ককারী বার্তা নিয়ে কোনো বার্তাবাহক প্রেরণ করেছি, তখনই সেখানকার ভোগবিলাসী ধনিক শ্রেণি (মুত্রাফূহাঁ - mutrafūhā) স্পষ্ট বলেছে: 'তোমাদের দিয়ে যা পাঠানো হয়েছে, আমরা তা সরাসরি প্রত্যাখ্যান করলাম!'",
    en: "And never did We dispatch a warner into any human settlement except that its decadent opulent elite declared: 'Indeed, we categorically repudiate the mandate with which you have been sent!'",
    core_bn: "ভোগবিলাসী অভিজাতদের চিরাচরিত সত্যপ্রত্যাখ্যান",
    core_en: "Historical reactionary resistance of entrenched opulent elites against egalitarian ethical reform",
    meta_bn: "সামাজিক সংস্কারের বিরুদ্ধে প্রথম প্রতিরোধ আসে ভোগবিলাসী ধনিক শ্রেণির কাছ থেকে, কারণ তারা তাদের কায়েমি স্বার্থ হারাতে ভয় পায়।",
    meta_en: "Socioeconomic elites historically resist moral and economic systemic reforms that threaten rent-seeking monopolies.",
    lexicon: "مُتْرَفُوهَا (mutrafūhā): its affluent/opulent elite; كَافِرُونَ: rejectors/disbelievers."
  },
  35: {
    bn: "এবং তারা অহংকারভরে বলত: 'আমরা সম্পদে ও জনবলে অনেক বেশি সমৃদ্ধ ও প্রভাবশালী (নাহনু আকছারু আমওয়ালাও ওয়া আওলাদা - naḥnu aktharu amwālaw wa-awlādā); অতএব আমরা কোনো অবস্থাতেই শাস্তিপ্রাপ্ত হবো না!'",
    en: "And they arrogantly boasted: 'We possess greater wealth and demographic progeny, hence we will never be subjected to systemic retribution!'",
    core_bn: "ধনবল ও লোকবল নিয়ে ভ্রান্ত অহমিকা",
    core_en: "Delusion of immunity derived from transient capital accumulation and demographic leverage",
    meta_bn: "সম্পদ ও বাহ্যিক প্রভাব কখনোই নৈতিক শুদ্ধতার মাপকাঠি হতে পারে না; প্রাচুর্য মানুষকে সাময়িক মোহজালে অন্ধ করে রাখে।",
    meta_en: "Capital abundance creates a cognitive illusion of invulnerability, masking profound existential and systemic entropy.",
    lexicon: "أَكْثَرُ أَمْوَالًا وَأَوْلَادًا: more abundant in wealth and progeny; بِمُعَذَّبِينَ: punished."
  },
  36: {
    bn: "তুমি বলে দাও: 'নিশ্চয়ই আমার প্রতিপালক মহাজাগতিক নিয়মে যার জন্য ইচ্ছা জীবিকা ও সম্পদ প্রশস্ত করেন (ইয়াবসুতুর রিযক্বা - yabsuṭu r-rizq) এবং যার জন্য ইচ্ছা তা সংকুচিত ও সীমিত করেন (ওয়া ইয়াক্বদির - wa-yaqdir); কিন্তু অধিকাংশ মানুষই এই বণ্টনের অন্তর্নিহিত তাৎপর্য অনুধাবন করে না।'",
    en: "Say: 'Indeed, my Sustainer expands provision according to cosmic equilibrium for whom He wills and restricts it with precise calibration; but most people lack the scientific insight to understand.'",
    core_bn: "সম্পদের বিস্তার ও সংকোচনের মহাজাগতিক ভারসাম্য",
    core_en: "Cosmic thermodynamic distribution and calibrated constraint of economic resources",
    meta_bn: "সম্পদের কম-বেশি হওয়া স্রষ্টার অনুগ্রহ বা অসন্তোষের প্রমাণ নয়, বরং এটি মানবজীবনের জন্য ভিন্ন ভিন্ন পরীক্ষা।",
    meta_en: "Thermodynamic resource variability functions as diverse testing vectors across the human socio-ecological matrix.",
    lexicon: "يَبْسُطُ الرِّزْقَ: expands provision; يَقْدِرُ: restricts/calibrates; لَا يَعْلَمُونَ: they do not know."
  },
  37: {
    bn: "আর তোমাদের ধনসম্পদ কিংবা সন্তান-সন্ততি এমন কোনো বিষয় নয় যা তোমাদেরকে আমার নৈকট্যপ্রাপ্ত করে তুলবে (মা আমওয়ালুকুম ওয়ালা আওলাদুকুম বিল্লাতী তুকাররিবুকুম 'ইনদানা যুলফা - mā amwālukum wa-lā awlādukum bi-llatī tuqarribukum 'indanā zulfā); তবে যারা সত্যেVerified আস্থা স্থাপন করে এবং গঠনমূলক সৎকর্ম সম্পাদন করে, তাদের জন্যই রয়েছে তাদের কর্মের দ্বিগুণ বা বহুগুণ প্রতিফল (জাযাউদ দ্বি'ফ - jazā'u ḍ-ḍi'f); এবং তারা জান্নাতের সুউচ্চ নিরাপদ প্রাসাদে পরম প্রশান্তিতে অবস্থান করবে (ফিল গুরুফাতি আমীনূন - fī l-ghurufāti āminūn)।",
    en: "And it is neither your capital nor your demographic offspring that elevate your status in proximity to Us; only those who attain verified conviction and perform constructive righteousness will receive multiplied recompense for their output, dwelling secure in elevated celestial realms.",
    core_bn: "মর্যাদার মাপকাঠি সম্পদ নয়, বরং বিশ্বাস ও সৎকর্ম",
    core_en: "Moral and cognitive excellence over material capital as the sole determinant of cosmic proximity",
    meta_bn: "আল্লাহর কাছে গ্রহণযোগ্যতার মাপকাঠি বৈষয়িক ধনদৌলত নয়, বরং নৈতিক সততা ও মানবকল্যাণে অবদান।",
    meta_en: "Cosmic evaluation filters strictly for ethical integrity and constructive output, nullifying superficial material assets.",
    lexicon: "زُلْفَىٰ (zulfā): closeness/proximity; جَزَاءُ الضِّعْفِ: multiplied reward; الْغُرُفَاتِ آمِنُونَ: secure in elevated chambers."
  },
  38: {
    bn: "আর যারা আমাদের প্রামাণ্য নিদর্শনাবলীকে ব্যর্থ ও পরাভূত করার হীন অপচেষ্টা চালায় (মু'আজিযীন - mu'ājizīn), তাদেরকে অমোঘ শাস্তির বলয়ে জোরপূর্বক উপস্থিত করা হবে (ফিল 'আযাবি মুহদ্বা রূন - fī l-'adhābi muḥḍarūn)।",
    en: "And those who aggressively campaign against Our empirical signs striving to invalidate them will be forcibly remanded into relentless systemic retribution.",
    core_bn: "সত্যকে পরাভূত করার অপচেষ্টার অনিবার্য ফল",
    core_en: "Forced containment and judicial execution upon those engineering sabotage against objective truth",
    meta_bn: "মহাবিশ্বের সত্য বিধানকে অস্বীকার করে কেউ সফল হতে পারে না; অবাধ্যতা স্বয়ংক্রিয়ভাবে তার নিজস্ব শাস্তির মুখোমুখি দাঁড় করায়।",
    meta_en: "Attempted epistemological sabotage of natural principles inevitably terminates in destructive structural confinement.",
    lexicon: "مُعَاجِزِينَ (mu'ājizīn): striving to thwart; فِي الْعَذَابِ مُحْضَرُونَ: brought into retribution."
  },
  39: {
    bn: "তুমি বলে দাও: 'নিশ্চয়ই আমার প্রতিপালক তাঁর দাসদের মধ্য থেকে যার জন্য ইচ্ছা জীবিকা প্রশস্ত করেন এবং যার জন্য ইচ্ছা তা পরিমিত করেন; আর তোমরা মানবকল্যাণে যা কিছু ব্যয় করো, তিনি তার সুষম বিকল্প ও সমৃদ্ধ প্রতিদান প্রদান করেন (ফা-হুওয়া ইউখলিফুহু - fa-huwa yukhlifuh); আর তিনিই হলেন সর্বশ্রেষ্ঠ টেকসই রিজিকদাতা (খাইরুর রাযিক্বীন - khayru r-rāziqīn)।'",
    en: "Say: 'Indeed, my Sustainer expands provision for whom He wills among His servants and calibrates it; and whatever resource you invest for collective welfare, He replenishes it; and He is the supreme Source of all sustained sustenance.'",
    core_bn: "কল্যাণকাজে ব্যয়ের প্রতিদান ও শ্রেষ্ঠ জীবিকাদাতা",
    core_en: "Thermodynamic replenishment of altruistically invested resources by the Supreme Sustainer",
    meta_bn: "সমাজে গঠনমূলক দান ও বিনিয়োগ অর্থপ্রবাহকে গতিশীল রাখে এবং সামগ্রিক অর্থনীতিকে সমৃদ্ধ করে।",
    meta_en: "Altruistic social resource circulation restores equilibrium and triggers compounding macro-economic replenishment.",
    lexicon: "يُخْلِفُهُ (yukhlifuhu): He replaces/replenishes it; خَيْرُ الرَّازِقِينَ: the Best of providers."
  },
  41: {
    bn: "ফেরেশতাগণ নিবেদন করবে: 'আপনি পরম পবিত্র ও মহিমান্বিত! আপনিই আমাদের প্রকৃত অভিভাবক ও আশ্রয়দাতা (আনতা ওয়ালিয়্যুনা - anta waliyyunā), এরা কখনোই নয়; বরং এরা অন্ধভাবে অদৃশ্য সত্ত্বা বা জিনদের উপাসনা করত (কা-নূ ইয়া'বুদূনাল জিন্না - kānū ya'budūna l-jinn); এদের অধিকাংশই তাদের ওপর অলীক বিশ্বাস পোষণ করত।'",
    en: "The angelic entities will declare: 'Transcendent are You in glory! You are our sole Guardian, not them! Rather, they were psychically subordinating themselves to unseen entities (jinn); the majority placed uncritical faith in them.'",
    core_bn: "ফেরেশতাদের অস্বীকৃতি ও জিনপূজার ভ্রান্তি উন্মোচন",
    core_en: "Angelic dissociation from human idolatry, exposing psychological subjugation to unseen entities",
    meta_bn: "মানুষ অনেক সময় অজ্ঞতার কারণে কাল্পনিক অদৃশ্য শক্তির ভয় ও মোহে পড়ে তাদের পূজা করে, অথচ প্রকৃত নিয়ন্ত্রণ একমাত্র স্রষ্টার হাতে।",
    meta_en: "Superstitious deification of unseen metaphysical forces reflects cognitive infantilism detached from foundational reality.",
    lexicon: "سُبْحَانَكَ (subḥānaka): transcendent are You; وَلِيُّنَا (waliyyunā): our Guardian; يَعْبُدُونَ الْجِنَّ: worshiping the jinn."
  },
  44: {
    bn: "অথচ আমরা তাদের পূর্বে অধ্যয়নের জন্য এমন কোনো ঐশী গ্রন্থ দিইনি (মা আতায়নাহুম মিন কুতুবিন ইয়াদরুসূনাহা - mā ātaynāhum min kutubin yadrusūnahā), এবং তোমার পূর্বে তাদের নিকট কোনো সতর্ককারী বার্তাবাহকও প্রেরণ করিনি।",
    en: "And yet We had not given them prior scriptures that they could rigorously study, nor had We dispatched to them an alerting warner prior to you.",
    core_bn: "পূর্ববর্তী কিতাব ও বার্তাবাহকহীনতার ঐতিহাসিক বাস্তবতা",
    core_en: "Absence of prior written codices or alerting messengers among pre-Islamic Meccans",
    meta_bn: "কুরআন আসার আগে আরবের এই অঞ্চলের মানুষের কোনো প্রামাণ্য শাস্ত্রীয় জ্ঞান ছিল না, যা তাদের অজ্ঞতার গভীরতাকে স্পষ্ট করে।",
    meta_en: "The demographic lacked prior canonized epistemic baselines, making the arrival of verified revelation singularly decisive.",
    lexicon: "كُتُبٍ يَدْرُسُونَهَا: books they study; نَّذِيرٍ: a warner."
  },
  45: {
    bn: "আর তাদের পূর্ববর্তীরাও একইভাবে সত্যকে অস্বীকার করেছিল; অথচ আমরা পূর্ববর্তীদেরকে যে বিপুল ক্ষমতা, সম্পদ ও আয়ু প্রদান করেছিলাম, এরা তার দশভাগের একভাগও (মি'শারা - mi'shāra) লাভ করেনি; তবুও যখন তারা আমার রাসূলগণকে মিথ্যা প্রতিপন্ন করল, তখন লক্ষ্য করো কেমন ছিল আমার প্রতিবিধান ও চূড়ান্ত ধ্বংস (ফাকাইফা কানা নাকীর - fa-kayfa kāna nakīr)!",
    en: "And those preceding them also rejected the truth; and these present deniers have not attained even a tenth of the power and civilizational capacity We granted to those ancients; yet when they repudiated My messengers, observe how devastating was My retributive reaction!",
    core_bn: "পূর্ববর্তী পরাক্রমশালী সভ্যতার তুলনায় বর্তমানের দুর্বলতা ও ধ্বংসের শিক্ষা",
    core_en: "Historical civilizations possessed tenfold greater scale yet disintegrated upon repudiating ethical laws",
    meta_bn: "অতীতের সমৃদ্ধ ও প্রযুক্তিসম্পন্ন জাতিগুলোর ধ্বংসাবশেষ প্রমাণ করে যে, নৈতিক অবক্ষয়ের বিরুদ্ধে কোনো সাম্রাজ্যের বাহ্যিক শক্তিই ঢাল হতে পারে না।",
    meta_en: "Comparative archeological entropy demonstrates that civilization scale provides zero structural defense against moral degradation.",
    lexicon: "مِعْشَارَ (mi'shāra): a tenth; فَكَيْفَ كَانَ نَكِيرِ: how catastrophic was My rejection/retribution."
  },
  48: {
    bn: "তুমি বলে দাও: 'নিশ্চয়ই আমার প্রতিপালক মিথ্যার বিরুদ্ধে অকাট্য সত্যের আঘাত নিক্ষেপ করেন (ইয়াক্বযিফু বিল হাক্বক্ব - yaqdhifu bi-l-ḥaqq); তিনি যাবতীয় দৃশ্য ও অদৃশ্য জগতের নিখুঁত সর্বজ্ঞাতা ('আল্লামুল গুয়ূব - 'allāmu l-ghuyūb)।'",
    en: "Say: 'Indeed, my Sustainer hurls the undeniable truth against falsehood; He is the absolute Knower of all quantum and cosmological realms.'",
    core_bn: "মিথ্যার বিরুদ্ধে সত্যের বজ্রকঠিন আঘাত ও মহাজাগতিক জ্ঞান",
    core_en: "Kinetic projection of objective truth annihilating falsehood, anchored in comprehensive cosmic omniscience",
    meta_bn: "সত্যের নিজস্ব বৈজ্ঞানিক শক্তি রয়েছে; প্রামাণ্য সত্য যখন প্রকাশিত হয়, তখন কৃত্রিম মিথ্যা ও কুসংস্কার ধূলিসাৎ হতে বাধ্য।",
    meta_en: "Objective physical and moral truth exerts an overwhelming thermodynamic force that shatters illusory constructs.",
    lexicon: "يَقْذِفُ بِالْحَقِّ: hurls the truth; عَلَّامُ الْغُيُوبِ ('allāmu l-ghuyūb): Knower of the unobservables/unseen."
  },
  49: {
    bn: "তুমি বলে দাও: 'পরম সত্য সমাগত হয়েছে (জা'আল হাক্বক্বু - jā'a l-ḥaqq); আর মিথ্যা বা বিভ্রান্তি নতুন কোনো কিছুর সূচনাও করতে পারে না, আর বিলুপ্তের পুনরাবৃত্তিও ঘটাতে পারে না (মা ইউবদিউল বাত্বিলু ওয়া মা ইউ'ঈদ - mā yubdi'u l-bāṭilu wa-mā yu'īd)।'",
    en: "Say: 'Objective truth has arrived; and falsehood possesses zero creative power to initiate anything new, nor can it resurrect the obsolete.'",
    core_bn: "সত্যের আগমন এবং মিথ্যার সৃজনশীলতাহীনতা",
    core_en: "Arrival of verified truth rendering falsehood impotent of creative genesis or renewal",
    meta_bn: "মিথ্যা হলো সত্যের অনুপস্থিতি মাত্র; এর নিজস্ব কোনো সৃষ্টিশীল বা পুনরুজ্জীবন ক্ষমতা নেই।",
    meta_en: "Falsehood is an entropic void; it possesses neither the informational capacity to innovate nor the resilience to reconstitute.",
    lexicon: "جَاءَ الْحَقُّ: truth has arrived; مَا يُبْدِئُ الْبَاطِلُ: falsehood cannot originate; وَمَا يُعِيدُ: nor can it reproduce."
  },
  50: {
    bn: "তুমি বলে দাও: 'আমি যদি নিজে কখনো সত্যচ্যুত হই, তবে আমি কেবল আমার নিজের আত্মিক সত্তারই ক্ষতি সাধন করব; আর যদি আমি সঠিক ও প্রামাণ্য পথে পরিচালিত হই, তবে তা কেবল আমার প্রতিপালক আমার প্রতি যে ওহী বা তথ্য প্রেরণ করেন তার বদৌলতেই; নিশ্চয়ই তিনি সর্বশ্রোতা (সামী' - samī') এবং অতীব নিকটবর্তী (ক্বারীব - qarīb)।'",
    en: "Say: 'If I were to err, I would only err to the detriment of my own soul; but if I am accurately guided, it is solely through the precise revelation my Sustainer transmits to me; indeed, He is All-Hearing, profoundly Near.'",
    core_bn: "ভুলের ব্যক্তিগত দায় এবং ওহীর মাধ্যমে নির্ভুল দিকনির্দেশনা",
    core_en: "Personal culpability for intellectual error versus pure guidance through divine cognitive transmission",
    meta_bn: "মানুষ হিসেবে ভুল হওয়া সম্ভব, কিন্তু স্রষ্টার প্রেরিত বিজ্ঞান ও ওহীর জ্ঞান অভ্রান্ত; তিনি মানুষের চিন্তার সবচেয়ে কাছে অবস্থান করেন।",
    meta_en: "Subjective cognitive error isolates to the human agent, whereas verified cosmic guidance originates from divine proximal telemetry.",
    lexicon: "ضَلَلْتُ: I strayed; بِمَا يُوحِي إِلَيَّ رَبِّي: by what my Lord reveals to me; سَمِيعٌ قَرِيبٌ: All-Hearing, Near."
  },
  51: {
    bn: "আর তুমি যদি দেখতে সেই দৃশ্য, যখন তারা চরম আতঙ্কে শিহরিত ও হতবিহ্বল হয়ে পড়বে (ইয ফাযি'ঊ - idh fazi'ū)! তখন তাদের পলায়নের কোনো পথই থাকবে না (ফালা ফাওত - falā fawt); এবং অতি নিকটবর্তী স্থান থেকেই তাদের পাকড়াও করা হবে (উখিযূ মিম মাকানিন ক্বারীব - ukhidhū min makānin qarīb)।",
    en: "And if you could only perceive when they are paralyzed with systemic terror! There will be no vector of escape, and they will be seized from an intimately proximal coordinate.",
    core_bn: "আতঙ্কগ্রস্ত অপরাধীদের পলায়নহীনতা ও তাৎক্ষণিক গ্রেফতার",
    core_en: "Paralysis of systemic terror, zero vector of escape, and instantaneous proximal containment",
    meta_bn: "সত্যের মুখোমুখি হওয়া মাত্র মিথ্যাবাদীদের অহংকার চূর্ণ হয়ে যায়; তারা নিজেদের আত্মরক্ষার কোনো কৌশল খুঁজে পায় না।",
    meta_en: "Terminal reality shock eliminates evasive latency, trapping the denier within inescapable local coordinates.",
    lexicon: "فَزِعُوا (fazi'ū): they were terrified; فَلَا فَوْتَ: no escape; مَكَانٍ قَرِيبٍ: a nearby place."
  },
  52: {
    bn: "এবং তারা তখন আর্তনাদ করে বলবে: 'আমরা এতে পূর্ণ আস্থা স্থাপন করলাম (আমান্না বিহ - āmannā bih)!' কিন্তু এই অতি দূরবর্তী আখেরাতের জগত থেকে কীভাবে তারা ফেলে আসা পার্থিব পরীক্ষার ঈমানের নাগাল পাবে (আন্না লাহুমুত তানাবুশু মিম মাকানিম বা'ঈদ - annā lahumu t-tanāwushu mim makānin ba'īd)?",
    en: "And they will belatedly plead: 'We attain conviction in it now!' But how could they grasp authentic faith across such an immense spatio-temporal chasm when their realm of action is long extinguished?",
    core_bn: "বিলম্বিত বিশ্বাসের অকার্যকারিতা ও দূরবর্তী নাগাল",
    core_en: "Epistemological impossibility of grasping probationary conviction after the closure of the empirical space-time testing window",
    meta_bn: "সময় শেষ হওয়ার পর চোখ দিয়ে প্রত্যক্ষ করে বিশ্বাস করার কোনো মূল্য নেই; বিশ্বাসের মূল্য কেবল পরীক্ষার ময়দানেই কার্যকর।",
    meta_en: "Post-facto conviction carries zero thermodynamic or moral validity once the temporal window of agency has collapsed.",
    lexicon: "آمَنَّا بِهِ: we believe in it; التَّنَاوُشُ (at-tanāwush): reaching/grasping; مَكَانٍ بَعِيدٍ: a distant place."
  },
  53: {
    bn: "অথচ তারা ইতিপূর্বে বাস্তব জীবনে তা সরাসরি প্রত্যাখ্যান করেছিল (কাফারূ বিহী মিন ক্বাবল - kafarū bihī min qabl); এবং তারা অদৃশ্য ও অপ্রত্যক্ষ সত্যের বিষয়ে সুদূরপ্রসারী অন্ধ অনুমান ও ভিত্তিহীন ধারণা নিক্ষেপ করত (ইয়াক্বযিফূনা বিল গাইবি মিম মাকানিম বা'ঈদ - yaqdhifūna bi-l-ghaybi mim makānin ba'īd)।",
    en: "Whereas they had systematically repudiated it beforehand, shooting speculative conjectures at the unobservable quantum reality from a detached and ignorant distance.",
    core_bn: "অদৃশ্য সত্য সম্পর্কে ভিত্তিহীন অনুমান ও অতীত প্রত্যাখ্যান",
    core_en: "Superficial speculative conjecture hurled against metaphysical and quantum realities without empirical basis",
    meta_bn: "প্রমাণ ছাড়া অন্ধ অনুমান ও অবৈজ্ঞানিক ধারণা দিয়ে মহাজাগতিক সত্যকে ব্যাখ্যা করতে গিয়েই মানুষ বিভ্রান্তির অতল গহ্বরে পতিত হয়।",
    meta_en: "Speculative ballistic conjecture regarding unobserved realities demonstrates epistemological recklessness devoid of empirical grounding.",
    lexicon: "كَفَرُوا بِهِ مِن قَبْلُ: rejected it before; يَقْذِفُونَ بِالْغَيْبِ: they hurl conjectures about the unseen; مَكَانٍ بَعِيدٍ: a distant place."
  },
  54: {
    bn: "এবং তাদের ও তাদের তীব্র লালিত কামনা-বাসনার মাঝে এক দুর্ভেদ্য মহাজাগতিক প্রাচীর বা বিচ্ছেদ স্থাপন করে দেওয়া হলো (হীলা বাইনাহুম ওয়া বাইনা মা ইয়াশতাহূন - ḥīla baynahum wa-bayna mā yashtahūn), যেমন ইতিপূর্বে তাদের পূর্বসূরি সমমনা গোত্রগুলোর সাথেও করা হয়েছিল; নিশ্চয়ই তারা এক চরম বিভ্রান্তিকর ও সংশয়পূর্ণ দোলাচলে নিমজ্জিত ছিল (শাক্কিম মুরীব - shakkin murīb)।",
    en: "And an impenetrable thermodynamic barrier was interposed between them and everything they covetously desired, precisely as was enacted upon their historical counterparts; indeed, they were trapped in paralyzing, persistent skepticism.",
    core_bn: "কামনা-বাসনার মাঝে দুর্ভেদ্য প্রাচীর ও সংশয়ের পরিণতি",
    core_en: "Irreversible thermodynamic quarantine separating consciousness from desired gratification due to toxic skepticism",
    meta_bn: "যখন মৃত্যুর ওয়ান-ওয়ে বারিয়ার তৈরি হয়, তখন মানুষের পার্থিব সমস্ত মোহ ও আশার দরজা চিরতরে রুদ্ধ হয়ে যায়।",
    meta_en: "The phase barrier of terminal demise permanently decouples conscious intent from physical execution.",
    lexicon: "حِيلَ بَيْنَهُمْ (ḥīla baynahum): a barrier was placed between them; مَا يَشْتَهُونَ: what they desire; شَكٍّ مُّرِيبٍ: disquieting, skepticism."
  }
};

let count = 0;
for (const ayah of surah.ayahs) {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    if (u.core_bn) ayah.core_meaning_bn = u.core_bn;
    if (u.core_en) ayah.core_meaning_en = u.core_en;
    if (u.meta_bn) ayah.meta_bn = u.meta_bn;
    if (u.meta_en) ayah.meta_en = u.meta_en;
    if (u.lexicon) {
      ayah.lexicon_modern_notes = u.lexicon;
    }
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 34 (Part 2).`);

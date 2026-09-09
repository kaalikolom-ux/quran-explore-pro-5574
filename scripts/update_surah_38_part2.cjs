const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/38.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  45: {
    bn: "এবং তুমি স্মরণ করো আমাদের নিবেদিত দাস ইব্রাহীম, ইসহাক্ব ও ইয়া'কূবকে—যাঁরা ছিলেন কর্মক্ষম শক্তির অধিকারী এবং গভীর দূরদর্শী প্রজ্ঞার অধিকারী (উলিল আইদী ওয়াল আবসার - uli l-aydī wa-l-abṣār)।",
    en: "And remember Our dedicated servants Abraham, Isaac, and Jacob—endowed with formidable operational strength and penetrating analytical vision.",
    core_bn: "কর্মক্ষম শক্তি ও গভীর দূরদর্শিতার অধিকারী নবীগণ",
    core_en: "Prophetic synthesis of high operational execution strength and penetrating analytical foresight",
    meta_bn: "নেতৃত্বের মূল বৈশিষ্ট্য হলো শক্তি (বাস্তবায়ন ক্ষমতা) এবং দৃষ্টি (দূরদর্শী প্রজ্ঞা); এ দুটির সমন্বয়ই মানুষকে শ্রেষ্ঠ করে।",
    meta_en: "Excellence in civilizational stewardship demands the synthesis of decisive physical agency (al-aydi) and strategic intellectual foresight (al-absar).",
    lexicon: "أُولِي الْأَيْدِي وَالْأَبْصَارِ (uli l-aydī wa-l-abṣār): possessors of hands/strength and vision/intellect."
  },
  46: {
    bn: "নিশ্চয়ই আমরা তাঁদেরকে এক পরম অনন্য ও বিশুদ্ধ বৈশিষ্ট্যে বৈশিষ্ট্যমণ্ডিত করেছিলাম—তা ছিল আখেরাত ও চূড়ান্ত অনন্ত আবাসের সার্বক্ষণিক সজাগ স্মরণ (বিখালিসাতিন যিকরাদ দার - bi-khāliṣatin dhikra d-dār)।",
    en: "Indeed, We purified them with an exclusive, pristine virtue: the perpetual conscious remembrance of the ultimate eternal Abode.",
    core_bn: "পরকালের সার্বক্ষণিক স্মরণের অনন্য বৈশিষ্ট্য",
    core_en: "Exclusive psychological purification anchored in the persistent mindfulness of terminal cosmic accountability",
    meta_bn: "আখেরাতের জবাবদিহিতার সার্বক্ষণিক সচেতনতাই মানুষকে লোভ, অহংকার ও দুর্নীতি থেকে সম্পূর্ণ মুক্ত ও সৎ রাখে।",
    meta_en: "Constant cognitive centering upon the ultimate thermodynamic attractor insulates conscious agency from petty local corruption.",
    lexicon: "بِخَالِصَةٍ (bi-khāliṣatin): with an exclusive/pure trait; ذِكْرَى الدَّارِ (dhikra d-dār): remembrance of the home/Hereafter."
  },
  47: {
    bn: "এবং নিশ্চয়ই আমাদের নিকট তাঁরা ছিলেন বিশেষভাবে মনোনীত ও সর্বোত্তম সৎকর্মশীলদের অন্তর্ভুক্ত (লামিনাল মুসত্বাফাইনাল আখইয়ার - la-mina l-muṣṭafayna l-akhyār)।",
    en: "And undeniably, in Our presence they were among the purposefully chosen, the finest elites of righteousness.",
    core_bn: "মনোনীত ও সর্বোত্তম সৎকর্মশীলদের মর্যাদা",
    core_en: "Supreme cosmic certification designating them as purposefully selected models of operational virtue",
    meta_bn: "সততা ও কর্মদক্ষতার সর্বোচ্চ মানদণ্ডে উত্তীর্ণ হয়েই তাঁরা বিশ্বজগতের আদর্শ হিসেবে নির্বাচিত হয়েছিলেন।",
    meta_en: "Rigorous ethical and cognitive filtering validates their position as optimal exemplars for humanity.",
    lexicon: "الْمُصْطَفَيْنَ الْأَخْيَارِ (al-muṣṭafayna l-akhyār): the chosen, the best/finest."
  },
  48: {
    bn: "এবং স্মরণ করো ইসমাঈল, আল-ইয়াসা' এবং যুল-কিফলকে; এবং তাঁদের প্রত্যেকেই ছিলেন পরম উৎকর্ষ ও সর্বোত্তম চরিত্রের অধিকারী (কুল্লুম মিনাল আখইয়ার - kullum mina l-akhyār)।",
    en: "And commemorate Ishmael, Elisha, and Dhul-Kifl; and every single one of them was among the most excellent elites of virtue.",
    core_bn: "ইসমাঈল, আল-ইয়াসা' ও যুল-কিফলের শ্রেষ্ঠত্ব",
    core_en: "Honorable historical commemoration of Ishmael, Elisha, and Dhul-Kifl within the highest tier of moral excellence",
    meta_bn: "বিভিন্ন যুগের সত্যের ধারক ও সংস্কারকগণ নিজ নিজ ক্ষেত্রে ত্যাগ ও নিষ্ঠার অনন্য উদাহরণ রেখে গেছেন।",
    meta_en: "Archival commemoration of diverse prophetic nodes demonstrating multifaceted virtues across historical epochs.",
    lexicon: "كُلٌّ مِّنَ الْأَخْيَارِ: each was from the best/chosen."
  },
  49: {
    bn: "এ হলো এক চিরন্তন মর্যাদাপূর্ণ মহাজাগতিক স্মরণ (হাযা যিকর - hādhā dhikr); আর নিশ্চয়ই মুত্তাকী ও আত্মসংযমী সচেতনদের জন্য রয়েছে সর্বোত্তম শুভ পরিণতি ও অনুপম প্রত্যাবর্তনস্থল (হুসনা মা'আব - ḥusna ma'āb)।",
    en: "This is an enduring, honorable cosmic reminder; and indeed, for the conscientiously guarded righteous is an exquisite sanctuary of return.",
    core_bn: "স্মরণীয় ঐতিহ্য এবং সংযমীদের সর্বোত্তম প্রত্যাবর্তনস্থল",
    core_en: "Enduring cosmic archive and the guarantee of an exquisite ultimate sanctuary for self-disciplined conscious entities",
    meta_bn: "যাঁরা নিজেদের প্রবৃত্তি ও অহংকার নিয়ন্ত্রণ করে সুশৃঙ্খল জীবনযাপন করেন, মহাজাগতিক আদালতে তাঁদের জন্যই রয়েছে পরম প্রশান্তি।",
    meta_en: "Consistent adherence to ethical boundaries (Taqwa) guarantees transition into optimal post-probationary equilibrium.",
    lexicon: "هَٰذَا ذِكْرٌ: this is a reminder; حُسْنَ مَآبٍ (ḥusna ma'āb): good/optimal destination."
  },
  51: {
    bn: "সেখানে তারা পরম স্বাচ্ছন্দ্যে সজ্জিত আসনে হেলান দিয়ে বিশ্রাম নেবে (মুত্তাকি'ঈনা ফীহা - muttaki'īna fīhā); তারা সেখানে আহ্বান জানাবে নানা প্রজাতির প্রচুর ফলমূল ও সুস্বাদু উৎকৃষ্ট পানীয়ের (ফা-কিহাতিন কাছীরাতিও ওয়া শারাব - fākihatin kathīratiw wa-sharāb)।",
    en: "Reclining therein in tranquil repose, they summon abundant varieties of nourishing fruits and exquisite beverages.",
    core_bn: "পরম স্বাচ্ছন্দ্যে বিশ্রাম এবং ফলমূল ও পানীয়ের প্রাচুর্য",
    core_en: "Sublime physical repose accompanied by instant on-demand summon of diverse bio-nutritional assets and beverages",
    meta_bn: "জান্নাতে মানুষের প্রতিটি ইচ্ছার সাথে বস্তুর প্রাপ্তি কোনো শারীরিক বা অর্থনৈতিক বাধা ছাড়াই তাৎক্ষণিকভাবে পূর্ণ হবে।",
    meta_en: "Zero transactional friction between human sensory desire and real-time nutritional manifestation in equilibrium.",
    lexicon: "مُتَّكِئِينَ فِيهَا: reclining therein; فَاكِهَةٍ كَثِيرَةٍ: abundant fruit; شَرَابٍ: drink."
  },
  52: {
    bn: "এবং তাদের সান্নিধ্যে থাকবে সংযত ও বিশ্বস্ত দৃষ্টিসম্পন্ন সমবয়সী চিরতারুণ্যের অনিন্দ্য সঙ্গিনীগণ (ক্বাসিরাতুত ত্বারফি আতরাব - qāṣirātu ṭ-ṭarfi atrāb)।",
    en: "And alongside them shall be companions of modest, focused fidelity, perfectly matched in age and temperament.",
    core_bn: "সংযত দৃষ্টি ও সমবয়সী সঙ্গিনীগণ",
    core_en: "Companions endowed with focused visual fidelity and symmetric compatibility in age and cognitive maturity",
    meta_bn: "মানসিক সামঞ্জস্য ও বয়সের ভারসাম্য সম্পর্কের মধ্যে গভীর বোঝাপড়া ও পরম মানসিক সুখ নিশ্চিত করে।",
    meta_en: "Symmetric psycho-biological calibration (atrab) optimizes companion compatibility, eliminating status or generational friction.",
    lexicon: "قَاصِرَاتُ الطَّرْفِ: restraining their glances; أَتْرَابٌ (atrāb): well-matched in age/equals."
  },
  53: {
    bn: "'এ হলো সেই প্রতিশ্রুত পুরস্কার যা হিসাব-নিকাশ ও চূড়ান্ত ফয়সালার দিবসের জন্য তোমাদের বরাদ্দ রাখা হয়েছে (লি-ইয়াওমিল হিসাব - li-yawmi l-ḥisāb)।'",
    en: "'This is what you are reliably promised for the Day of Reckoning and terminal adjudication!'",
    core_bn: "হিসাব দিবসের জন্য সংরক্ষিত প্রতিশ্রুত পুরস্কার",
    core_en: "Certified fulfillment of promised remuneration reserved specifically for the checkpoint of terminal adjudication",
    meta_bn: "স্রষ্টার কোনো প্রতিশ্রুতি মিথ্যা নয়; হিসাবের দিন প্রতিটি সৎকর্মশীল তার নিখুঁত হিসাব ও প্রতিদান দেখতে পাবে।",
    meta_en: "Systemic confirmation that moral accounts balance with mathematical precision at the terminal boundary.",
    lexicon: "مَا تُوعَدُونَ: what you are promised; لِيَوْمِ الْحِسَابِ: for the Day of Account."
  },
  54: {
    bn: "'নিশ্চয়ই এ হলো আমাদের পক্ষ থেকে চিরন্তন টেকসই জীবিকা ও প্রাচুর্য (লারিযক্বুনা - la-rizqunā), যা কখনোই শেষ বা নিঃশেষিত হওয়ার নয় (মা লাহু মিন নাফাদ - mā lahu min nafad)।'",
    en: "'Indeed, this is Our sovereign, sustained provision, for which there is zero exhaustion or termination.'",
    core_bn: "অফুরন্ত ও চিরস্থায়ী জান্নাতী প্রাচুর্য",
    core_en: "Infinite, non-depleting thermodynamic resource stream characterized by zero depletion rate",
    meta_bn: "পার্থিব জগতের প্রতিটি সম্পদ ক্ষণস্থায়ী ও নিঃশেষযোগ্য; কিন্তু জান্নাতের প্রাচুর্য হলো এক অনন্ত অক্ষয় প্রস্রবণ।",
    meta_en: "Perpetual energy and resource supply characterized by zero thermodynamic depletion or scarcity constraints.",
    lexicon: "لَرِزْقُنَا: surely Our provision; مَا لَهُ مِن نَّفَادٍ (mā lahu min nafād): having no exhaustion/end."
  },
  58: {
    bn: "এবং সেই ধরনের আরও বহু বহুমুখী ও বিপরীতমুখী শাস্তির সমাহার (ওয়া আখরু মিন শাক্বলিহী আযওয়াজ - wa-ākharu min shaklihī azwāj)।",
    en: "And diverse other corresponding categories of paired punitive torments matching its nature.",
    core_bn: "বহুমুখী ও পরিপূরক শাস্তির বৈচিত্র্য",
    core_en: "Multi-modal spectrum of paired, complementary punitive feedbacks corresponding to multifaceted corruption",
    meta_bn: "শাস্তি কোনো একঘেয়ে বিষয় নয়; পাপের ধরন অনুযায়ী ভিন্ন ভিন্ন প্রাকৃতিক ও মনস্তাত্ত্বিক তীব্রতা দিয়ে তা কার্যকর হবে।",
    meta_en: "Multi-dimensional phase space of negative energetic feedback matches the complex topology of historical transgression.",
    lexicon: "مِن شَكْلِهِ (min shaklihi): of its likeness/type; أَزْوَاجٌ (azwāj): pairs/varieties."
  },
  60: {
    bn: "তারা বলবে: 'বরং তোমরা নিজেরাই—তোমাদের জন্যও তো কোনো স্বাগতম নেই; তোমরাই তো পূর্বে আমাদের এই বিপর্যয়ের মুখে ঠেলে দিয়েছিলে (আনতুম ক্বাদ্দামতুমূহু লানা - antum qaddamtumūhu lanā); অতএব এই অবস্থানস্থল কতই না জঘন্য ও নিকৃষ্ট (ফাবি'সাল ক্বারার - fa-bi'sa l-qarār)!'",
    en: "They will retort: 'Nay, you yourselves—zero welcome unto you! It was you who orchestrated and forwarded this catastrophe for us; and how wretched is this final settlement!'",
    core_bn: "জাহান্নামে নেতা ও অনুসারীদের পারস্পরিক গালিগালাজ ও দোষারোপ",
    core_en: "Mutual recrimination and bitter hostility between misled subordinates and their deceptive ideological instigators",
    meta_bn: "পার্থিব জীবনে যারা অন্ধ ভক্ত হয়ে নেতাদের অনুসরণ করেছিল, জাহান্নামে গিয়ে তারা নেতাদের ওপর সমস্ত দায় চাপিয়ে ঘৃণা প্রকাশ করবে।",
    meta_en: "Social bonds forged in systemic deceit dissolve into violent mutual recrimination when terminal consequences arrive.",
    lexicon: "لَا مَرْحَبًا بِكُمْ: no welcome for you; أَنتُمْ قَدَّمْتُمُوهُ لَنَا: you brought this upon us; بِئْسَ الْقَرَارُ: wretched is the settlement."
  },
  62: {
    bn: "এবং তারা পরস্পরের দিকে তাকিয়ে বলবে: 'আমাদের কী হলো যে, আমরা সেই মানুষগুলোকে দেখতে পাচ্ছি না যাদেরকে পার্থিব জীবনে আমরা সমাজচ্যুত নিকৃষ্ট ও মন্দ লোক বলে গণ্য করতাম (না'উদ্দুহুম মিনাল আশরার - na'udduhum mina l-ashrār)?'",
    en: "And they will look around bewildered, demanding: 'What is the matter with us that we do not see those men whom we used to classify among the wicked outcasts?'",
    core_bn: "বিশ্বাসী সৎলোকদের দেখতে না পেয়ে হতবাক হওয়া",
    core_en: "Cognitive shock of the condemned searching in vain for the righteous whom they had culturally stigmatized as outcasts",
    meta_bn: "অহংকারী সমাজ যাদেরকে অবহেলা ও উপহাস করত, বিচারের দিন তারা জান্নাতে সম্মানিত হবে এবং অত্যাচারীরা জাহান্নামে তাদের খুঁজেই পাবে না।",
    meta_en: "Total inversion of sociopolitical hierarchies: cultural outcasts achieve cosmic exaltation while self-appointed elites harvest ruin.",
    lexicon: "نَعُدُّهُم مِّنَ الْأَشْرَارِ (na'udduhum mina l-ashrār): we used to count them among the wicked."
  },
  67: {
    bn: "তুমি বলে দাও: 'এ হচ্ছে এক পরম গুরুত্বপূর্ণ মহাজাগতিক মহাবার্তা (নাবা'উন 'আজ়ীম - naba'un 'aẓīm),'",
    en: "Say: 'This transmission is a momentous, colossal announcement of ultimate reality,'",
    core_bn: "পরম গুরুত্বপূর্ণ মহাবার্তার ঘোষণা",
    core_en: "Proclamation designating the Quranic revelation as a monumental, cosmological announcement of supreme importance",
    meta_bn: "কুরআনের বাণী কোনো সাধারণ কথামালা নয়; এটি মহাবিশ্বের সূচনা, মানুষের উদ্দেশ্য ও চূড়ান্ত পরিণতির পরম সত্য বার্তা।",
    meta_en: "The divine transmission represents high-density ontological information concerning existential reality and cosmic balance.",
    lexicon: "نَبَأٌ عَظِيمٌ (naba'un 'aẓīm): a great/momentous news/announcement."
  },
  68: {
    bn: "'যা থেকে তোমরা সম্পূর্ণ গাফেল হয়ে মুখ ফিরিয়ে নিচ্ছো (আনতুম 'আনহু মু'রিদ্বূন - antum 'anhu mu'riḍūn)।'",
    en: "'From which you habitually turn away in heedless, irrational disregard.'",
    core_bn: "মহাবার্তা থেকে মানুষের আত্মঘাতী বিমুখতা",
    core_en: "Severe cognitive deficit: turning away from critical existential alerts of monumental magnitude",
    meta_bn: "সবচেয়ে গুরুত্বপূর্ণ সত্যকে তুচ্ছ ভেবে পাশ কাটিয়ে যাওয়াই মানুষের সবচেয়ে আত্মঘাতী ভুল।",
    meta_en: "Ignoring high-consequence existential telemetry demonstrates fatal failure in perceptual prioritization.",
    lexicon: "أَنتُمْ عَنْهُ مُعْرِضُونَ: you are turning away from it."
  },
  69: {
    bn: "'উর্ধ্বলোকের সর্বোচ্চ পরিষদ বা ফেরেশতামণ্ডলীর মধ্যে যখন বিতর্ক চলছিল (আল-মালা'ইল আ'লা ইয ইয়াখতাসিমূন - al-mala'i l-a'lā idh yakhtaṣimūn), তখন তো আমার কাছে সে বিষয়ে কোনো চাক্ষুষ জ্ঞান ছিল না; '",
    en: "'I possessed zero intrinsic knowledge of the exalted celestial assembly when they were engaged in monumental dialogue regarding human creation;'",
    core_bn: "উর্ধ্বজগতের বিতর্ক সম্পর্কে পূর্বজ্ঞানের অভাব",
    core_en: "Human epistemic limitation: absence of direct observational access to the celestial council's deliberations",
    meta_bn: "মানব সৃষ্টির সময় ফেরেশতা ও স্রষ্টার কথোপকথনের তথ্য রাসূলের নিজস্ব জ্ঞান ছিল না, বরং ওহীর মাধ্যমেই তা প্রকাশিত হয়েছে।",
    meta_en: "Transcendent historical telemetry concerning primordial ontological deliberations is accessible solely via divine revelation.",
    lexicon: "الْمَلَإِ الْأَعْلَىٰ (al-mala'i l-a'lā): the exalted assembly; يَخْتَصِمُونَ: they dispute/dialogue."
  },
  70: {
    bn: "'আমার প্রতি কেবল এই ওহী পাঠানো হয় যে, আমি এক সুস্পষ্ট ও প্রামাণ্য সতর্ককারী ছাড়া অন্য কিছু নই (নাযীরুম মুবীন - nadhīrum mubīn)।'",
    en: "'It is revealed unto me solely that I am an unambiguous, articulate warner delivering verified reality.'",
    core_bn: "সুস্পষ্ট সতর্ককারী হিসেবে একমাত্র দায়িত্ব",
    core_en: "Functional mandate defined exclusively as delivering clear, unambiguous risk alerts grounded in truth",
    meta_bn: "রাসূলের মূল কাজ হলো মহাজাগতিক সত্য ও ভবিষ্যৎ পরিণতির ঝুঁকি সম্পর্কে মানুষকে স্পষ্টভাবে সজাগ করে তোলা।",
    meta_en: "The prophetic function operates as an uncompromising beacon of risk telemetry without coercive enforcement.",
    lexicon: "إِنَّمَا أَنَا نَذِيرٌ مُّبِينٌ: I am only a clear/manifest warner."
  },
  72: {
    bn: "'অতঃপর যখন আমি তার শারীরিক গঠনকে সুষম ও নিখুঁত করব (ছাওওয়াইতুহূ - sawwaytuh) এবং তার মধ্যে আমার বিশেষ রূহ বা প্রাণশক্তি সঞ্চার করব (নাফাখতু ফীহি মির রূহী - nafakhtu fīhi mir rūḥī), তখন তোমরা সকলেই তার প্রতি সম্মান প্রদর্শনপূর্বক সিজদায় অবনত হবে (ফাক্বা'ঊ লাহু সাজিদীন - fa-qa'ū lahu sājidīn)।'",
    en: "'So when I have proportioned his morphological architecture and breathed into him of My spirit, fall down before him in profound prostration of respect!'",
    core_bn: "মানবদেহের সুষম গঠন, রূহ সঞ্চার ও সিজদার আদেশ",
    core_en: "Morphological embryonic proportioning, infusion of divine sapient consciousness (Rūḥ), and the mandate for angelic prostration",
    meta_bn: "মাটির জৈব উপাদানের শারীরিক রূপান্তরের পর চেতনা ও বিবেকের (রূহ) সঞ্চারই মানুষকে সমগ্র মহাবিশ্বের সম্মানজনক মর্যাদায় অভিষিক্ত করেছে।",
    meta_en: "The integration of proportioned biological architecture with divine sapient consciousness elevates humanity above deterministic forces.",
    lexicon: "سَوَّيْتُهُ (sawwaytuhu): I proportioned/fashioned him; نَفَخْتُ فِيهِ مِن رُّوحِي: I breathed into him of My spirit; سَاجِدِينَ: prostrating."
  },
  76: {
    bn: "ইবলিস অহংকারভরে বলল: 'আমি তার চেয়ে বহু গুণে শ্রেষ্ঠ (আনা খাইরুম মিনহু - ana khayrum minh); আপনি আমাকে সৃষ্টি করেছেন বিশুদ্ধ তাপীয় শক্তি ও অগ্নিশিখা থেকে (খালাক্বতানী মিন নার - khalaqtanī min nār), আর তাকে সৃষ্টি করেছেন সাধারণ কাদামাটি ও খনিজ পদার্থ থেকে (খালাক্বতাহু মিন ত্বীন - khalaqtahu min ṭīn)!'",
    en: "Iblis responded in hubris: 'I am categorically superior to him! You synthesized me from high-energy thermal fire, whereas You engineered him merely from terrestrial mineral clay!'",
    core_bn: "আগুনের অহংকার এবং উপাদানগত শ্রেষ্ঠত্বের অন্ধ দাবি",
    core_en: "Material reductionism and arrogance: claiming superiority based on thermal energy over mineral clay substrates",
    meta_bn: "উপাদানের অহংকারই পৃথিবীর প্রথম সাম্প্রদায়িকতা ও বর্ণবাদের জন্ম দেয়; আগুন তাপ দেয় কিন্তু মাটি জীবন ধারণ ও ধারণক্ষমতায় অনেক বেশি সমৃদ্ধ।",
    meta_en: "Fallacious material reductionism: confusing volatile thermal entropy with the complex bio-molecular carrying capacity of hydrated silicates.",
    lexicon: "أَنَا خَيْرٌ مِّنْهُ: I am better than him; خَلَقْتَنِي مِن نَّارٍ: You created me from fire; خَلَقْتَهُ مِن طِينٍ: You created him from clay."
  },
  77: {
    bn: "আল্লাহ নির্দেশ দিলেন: 'অতএব তুই এখান থেকে অবিলম্বে বের হয়ে যা (ফাখরুজ মিনহা - fakhruj minhā); কারণ নিশ্চয়ই তুই চিরতরে বিতাড়িত ও বহিষ্কৃত (ফা-ইন্নাকা রাজীম - fa-innaka rajīm)।'",
    en: "God commanded: 'Then exit immediately from this exalted realm; for indeed, you are utterly banished and stripped of grace!'",
    core_bn: "অহংকারের শাস্তি হিসেবে তাৎক্ষণিক বহিষ্কার",
    core_en: "Immediate ontological expulsion and forfeiture of status following defiant systemic insubordination",
    meta_bn: "অহংকার ও শ্রেষ্ঠত্বের বড়াই মানুষকে স্রষ্টার নৈকট্য থেকে এক নিমেষে চিরতরে ছিটকে ফেলে দেয়।",
    meta_en: "Defiant refusal to align with cosmic hierarchy triggers immediate phase transition into total systemic banishment.",
    lexicon: "فَاخْرُجْ مِنْهَا: so get out of it; رَجِيمٌ (rajīm): expelled/accursed/banished."
  },
  78: {
    bn: "'এবং বিচার ও প্রতিফল দিবস পর্যন্ত তোর ওপর আমার অমোঘ অভিশাপ ও বর্জন স্থায়ী হয়ে রইল (ওয়া ইন্না 'আলাইকা লা'নাতী ইলা ইয়াওমিদ দীন - wa-inna 'alayka la'natī ilā yawmi d-dīn)।'",
    en: "'And undeniably, My condemnation and total exclusion shall pursue you until the Day of Final Adjudication.'",
    core_bn: "বিচার দিবস পর্যন্ত স্থায়ী লানত",
    core_en: "Perpetual cosmic exclusion and negative branding operating continuously until the final checkpoint of justice",
    meta_bn: "স্রষ্টার রহমত থেকে চিরতরে বঞ্চিত হওয়াই সত্য বিরোধিতার সবচেয়ে চূড়ান্ত ও স্থায়ী শাস্তি।",
    meta_en: "Irreversible severance from divine grace establishes an unalterable trajectory of systemic degradation.",
    lexicon: "لَعْنَتِي (la'natī): My curse/banishment; إِلَىٰ يَوْمِ الدِّينِ: until the Day of Judgment."
  },
  79: {
    bn: "ইবলিস প্রার্থনা করল: 'হে আমার প্রতিপালক! তবে আপনি আমাকে পুনরুত্থানের দিন পর্যন্ত অবকাশ ও আয়ুষ্কাল দান করুন (ফা-আনজিরনী ইলা ইয়াওমি ইউব'আছূন - fa-anẓirnī ilā yawmi yub'athūn)।'",
    en: "Iblis pleaded: 'My Sustainer! Then grant me respite and operational latency until the Day they are resurrected.'",
    core_bn: "কেয়ামত পর্যন্ত আয়ু ও অবকাশের আবেদন",
    core_en: "Adversarial request for operational lifespan and temporal latency spanning the entirety of human probationary history",
    meta_bn: "ইবলিস সত্য জানত, তাই সে আল্লাহর কাছেই আয়ুর আবেদন করেছিল; মানুষের নৈতিক পরীক্ষার জন্য এই অবকাশ মঞ্জুর করা হয়।",
    meta_en: "The adversary's request for temporal latency was accommodated to serve as the necessary antagonistic vector in human moral evolution.",
    lexicon: "فَأَنظِرْنِي (fa-anẓirnī): so give me respite; إِلَىٰ يَوْمِ يُبْعَثُونَ: until the day they are resurrected."
  },
  80: {
    bn: "আল্লাহ বললেন: 'নিশ্চয়ই তুই সেই অবকাশপ্রাপ্তদের অন্তর্ভুক্ত হলি (ফা-ইন্নাকা মিনাল মুনজারীন - fa-innaka mina l-munẓarīn),'",
    en: "God decreed: 'Indeed, you are among those granted temporary operational respite,'",
    core_bn: "পরীক্ষার উদ্দেশ্যে অবকাশ মঞ্জুর",
    core_en: "Formal granting of temporary operational latency within cosmic evolutionary parameters",
    meta_bn: "শয়তানকে ধ্বংস না করে সুযোগ দেওয়া হয়েছে যাতে মানুষের স্বাধীনতা ও বিবেক প্রকৃত পরীক্ষার মুখোমুখি হতে পারে।",
    meta_en: "Preservation of the adversarial agent validates authentic free moral agency for conscious humans.",
    lexicon: "فَإِنَّكَ مِنَ الْمُنظَرِينَ: indeed you are of those given respite."
  },
  81: {
    bn: "'সুনির্দিষ্ট ও সুনির্ধারিত সময়সীমার সেই মহাদিবস পর্যন্ত (ইলা ইয়াওমিল ওয়াক্বতিল মা'লূম - ilā yawmi l-waqti l-ma'lūm)।'",
    en: "'Until the Day of the calibrated, well-defined appointed time.'",
    core_bn: "সুনির্দিষ্ট সময়সীমার অধীনতা",
    core_en: "Strict temporal bounding of the adversary's operational window to a mathematically fixed cosmic coordinate",
    meta_bn: "শয়তানের অবকাশ অনন্ত নয়; নির্দিষ্ট মুহূর্তে মহাপ্রলয়ের সাথে সাথে তার কাজের মেয়াদও চিরতরে সমাপ্ত হবে।",
    meta_en: "Adversarial influence is temporally finite, bounded by the immutable coordinate of universal terminal entropy.",
    lexicon: "إِلَىٰ يَوْمِ الْوَقْتِ الْمَعْلُومِ (al-waqti l-ma'lūm): until the Day of the well-known/calibrated time."
  },
  82: {
    bn: "ইবলিস চ্যালেঞ্জ ছুঁড়ে বলল: 'অতএব আপনার অপরাজেয় সার্বভৌম ক্ষমতার শপথ (ফাবি-'ইযযাতিকা - fa-bi-'izzatik)! আমি নিশ্চিতভাবেই তাদের সকলকেই বিভ্রান্ত ও পথভ্রষ্ট করব (লা-উগউইয়্যাহুম আজমা'ঈন - la-ughwiyannahum ajma'īn),'",
    en: "Iblis brazenly vowed: 'Then by Your invincible Might and Sovereignty! I shall unequivocally mislead every single one of them,'",
    core_bn: "মানবজাতিকে বিভ্রান্ত করার শয়তানী সংকল্প",
    core_en: "Vow of total asymmetric psychological warfare aiming to divert all susceptible human agents into systemic deviation",
    meta_bn: "শয়তান মানুষের দুর্বল ইচ্ছা ও অহংকারকে কাজে লাগিয়ে সবাইকে বিভ্রান্ত করার প্রকাশ্য যুদ্ধ ঘোষণা করেছিল।",
    meta_en: "Universal adversarial deployment targeting the cognitive and emotional vulnerabilities of the human operating system.",
    lexicon: "فَبِعِزَّتِكَ (fa-bi-'izzatika): by Your Might; لَأُغْوِيَنَّهُمْ أَجْمَعِينَ: I will surely mislead them all."
  },
  83: {
    bn: "'কেবল তাদের মধ্য থেকে আপনার সেই নিবেদিত দাসেরা ছাড়া, যারা সম্পূর্ণ নিষ্ঠাবান ও আত্মশুদ্ধি অর্জনকারী (ইল্লা 'ইবাদাকা মিনহুমুল মুখলাসীন - illā 'ibādaka minhumu l-mukhlaṣīn)।'",
    en: "'Except for Your devoted servants among them who are purified in absolute, uncorrupted sincerity!'",
    core_bn: "নিষ্ঠাবান ও আত্মশুদ্ধদের ওপর শয়তানের প্রভাবহীনতা",
    core_en: "Total operational impotence of adversarial deception against agents purified in cognitive and moral sincerity",
    meta_bn: "যাঁরা সত্যের প্রতি সম্পূর্ণ একনিষ্ঠ (মুখলাস), শয়তানের কোনো চাতুর্য বা বিভ্রম তাঁদের হৃদয়ে দাগ কাটতে পারে না।",
    meta_en: "Mukhlasin possess zero cognitive vulnerability to adversarial manipulation due to total internal coherence and low psychological entropy.",
    lexicon: "عِبَادَكَ مِنْهُمُ الْمُخْلَصِينَ (al-mukhlaṣīn): Your servants among them who are purified/sincere."
  },
  84: {
    bn: "আল্লাহ ঘোষণা করলেন: 'তবে এটাই চরম পরম সত্য (ফাল-হাক্বক্বু - fal-ḥaqqu), আর আমি কেবল পরম অকাট্য সত্যই উচ্চারণ করি (ওয়াল হাক্বক্বা আক্বূল - wa-l-ḥaqqa aqūl),'",
    en: "God proclaimed: 'Then this is the immutable objective truth, and the absolute truth alone do I pronounce:'",
    core_bn: "পরম সত্যের দ্ব্যর্থহীন ঘোষণা",
    core_en: "Solemn cosmic affirmation of immutable objective truth governing the terminal fate of conscious agents",
    meta_bn: "মহাবিশ্বের আদালত সত্যের ওপর প্রতিষ্ঠিত; সেখানে কোনো আবেগ নয়, বরং পরম সত্য ও ন্যায়ের সিদ্ধান্তই কার্যকর হয়।",
    meta_en: "Cosmic judicial decrees are anchored in invariant, fundamental ontological truth.",
    lexicon: "فَالْحَقُّ وَالْحَقَّ أَقُولُ: then the truth, and the truth I speak."
  },
  86: {
    bn: "তুমি বলে দাও: 'আমি এই বিজ্ঞানসম্মত দিকনির্দেশনা ও প্রচারের জন্য তোমাদের কাছে কোনো প্রকার বৈষয়িক মজুরি বা পারিশ্রমিক চাই না (মা আস'আলুকুম 'আলাইহি মিন আজর - mā as'alukum 'alayhi min ajr), এবং আমি কোনো কৃত্রিম ভণ্ড বা স্বঘোষিত দাবিদার নই (ওয়া মা আনা মিনাল মুতাকাল্লিফীন - wa mā ana mina l-mutakallifīn)।'",
    en: "Say: 'I demand zero material wage or financial recompense from you for this transmission, nor am I of those who pretentiously contrive falsehood.'",
    core_bn: "নিঃস্বার্থ সত্যপ্রচার এবং কৃত্রিম ভণ্ডামির অনুপস্থিতি",
    core_en: "Absence of financial rent-seeking and total freedom from pretentious cognitive contrivance in prophetic transmission",
    meta_bn: "সত্যের বার্তাবাহক কোনো স্বার্থ খোঁজেন না এবং মনগড়া কথা বানিয়ে বলেন না; তাঁর কথা সম্পূর্ণ নির্ভেজাল ও বাস্তব।",
    meta_en: "Authentic truth transmission is structurally free from transactional rent-seeking and artificial cognitive fabrication.",
    lexicon: "مَا أَسْأَلُكُمْ عَلَيْهِ مِنْ أَجْرٍ: I do not ask you any reward; الْمُتَكَلِّفِينَ (al-mutakallifīn): the pretenders/contrivers."
  },
  87: {
    bn: "'এ তো সমগ্র বিশ্বজগতের মানুষের জন্য এক সার্বজনীন প্রামাণ্য উপদেশ ও মহাজাগতিক স্মারক ছাড়া আর কিছুই নয় (ইন হুওয়া ইল্লা যিকরুল লিল-'আলামীন - in huwa illā dhikrul lil-'ālamīn)।'",
    en: "'This is nothing other than a universal cognitive reminder and scientific beacon for all conscious realms.'",
    core_bn: "সমগ্র সৃষ্টিজগতের জন্য সর্বজনীন মহাজাগতিক স্মারক",
    core_en: "Universal cosmic reminder and cognitive calibration manual addressing all conscious sapience across reality",
    meta_bn: "কুরআনের জ্ঞান কোনো নির্দিষ্ট গোত্রের জন্য নয়, বরং তা সমগ্র মহাবিশ্বের মানুষের জন্য এক পথপ্রদর্শক আলোকবর্তিকা।",
    meta_en: "The Quran operates as an invariant planetary and cosmic instruction manual for maintaining low moral entropy.",
    lexicon: "إِنْ هُوَ إِلَّا ذِكْرٌ لِّلْعَالَمِينَ: it is not except a reminder for all worlds."
  },
  88: {
    bn: "'এবং তোমরা অল্প কিছুদিন পরই এর বাস্তব সত্যতা ও ঐতিহাসিক সত্যবার্তা নিশ্চিতভাবে চাক্ষুষ জানতে পারবে (ওয়ালা-তা'লামুন্না নাবা'আহু বা'দা হীন - wa-la-ta'lamunna naba'ahu ba'da ḥīn)।'",
    en: "'And you will most certainly verify and know its objective truth and transformative impact after a calibrated duration!'",
    core_bn: "অদূর ভবিষ্যতে সত্যের অনিবার্য বাস্তব রূপ উন্মোচন",
    core_en: "Empirical epistemological guarantee: inevitable historical and physical verification of all Quranic telemetry over time",
    meta_bn: "বিজ্ঞান ও সময়ের পরিক্রমায় কুরআনের প্রতিটি সত্য ও মহাজাগতিক বিধানের সত্যতা মানুষের কাছে স্পষ্ট থেকে স্পষ্টতর হয়ে উঠবে।",
    meta_en: "The arrow of time continuously uncovers and empirically validates the informational fidelity of divine telemetry.",
    lexicon: "وَلَتَعْلَمُنَّ نَبَأَهُ (wa-la-ta'lamunna naba'ahu): and you will surely know its news; بَعْدَ حِينٍ: after a time."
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
console.log(`Successfully updated ${count} ayahs in Surah 38 (Part 2).`);

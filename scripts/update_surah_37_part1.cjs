const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/37.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  31: {
    bn: "'অতএব আমাদের বিরুদ্ধে আমাদের প্রতিপালকের অমোঘ বিচারবাণী সত্যে পরিণত হয়েছে (ফাহাক্বক্বা 'আলাইনা ক্বাওলু রাব্বিনা - fa-ḥaqqa 'alaynā qawlu rabbinā); আমাদেরকে নিশ্চিতভাবেই এই শাস্তির তিক্ত স্বাদ গ্রহণ করতে হবে (ইন্না লাযা-ইক্বূন - innā la-dhā'iqūn)।'",
    en: "So the irrevocable decree of our Sustainer has been validated against us; indeed, we must all inevitably taste the bitter retribution.",
    core_bn: "ঐশ্বরিক আদেশের অমোঘ বাস্তবতা ও শাস্তির স্বাদ",
    core_en: "Validation of cosmic judicial decree executing inevitable punitive retribution upon transgressors",
    meta_bn: "কর্মফলের নিয়ম যখন চূড়ান্তভাবে কার্যকর হয়, তখন তা থেকে নিষ্কৃতি পাওয়ার কোনো আইনি বা প্রাকৃতিক ফাঁক থাকে না।",
    meta_en: "The execution of fundamental cosmic consequences operates deterministically once boundary conditions are met.",
    lexicon: "فَحَقَّ عَلَيْنَا: so is justified/proved true against us; لَذَائِقُونَ (la-dhā'iqūn): surely tasters."
  },
  32: {
    bn: "'সুতরাং আমরা তোমাদেরকে সত্যচ্যুত ও বিভ্রান্ত করেছিলাম (ফা-আগওয়াইনাকুম - fa-aghwaynākum); কারণ আমরা নিজেরাও ছিলাম সত্যের পথ থেকে বিচ্যুত ও বিভ্রান্ত (ইন্না কুন্না গাভীন - innā kunnā ghāwīn)।'",
    en: "So we misled you into deviation; for we ourselves were already chronically deviated and corrupt.",
    core_bn: "বিভ্রান্তকারী নেতৃত্বের স্বীকারোক্তি",
    core_en: "Oligarchic admission of misleading subordinates rooted in their own intrinsic corruption",
    meta_bn: "ভ্রান্ত নেতৃত্ব নিজেরা বিভ্রান্তির গভীরে বাস করে এবং অনুসারীদেরও সেই আত্মঘাতী পথে টেনে নেয়।",
    meta_en: "Corrupted leaders project their internal cognitive pathology outward, driving entire populations into entropy.",
    lexicon: "فَأَغْوَيْنَاكُمْ: so we led you astray; غَاوِينَ (ghāwīn): strayers/deviators."
  },
  33: {
    bn: "অতএব আজকের এই চূড়ান্ত বিচার দিবসে তারা সকলেই এই সম্মিলিত শাস্তির মধ্যে সমান অংশীদার (মুশতারিকূন - mushtarikūn)।",
    en: "Therefore on this Day of adjudication, they shall all be collective partners in systemic retribution.",
    core_bn: "শাস্তিতে নেতা ও অনুসারীদের সম্মিলিত অংশীদারিত্ব",
    core_en: "Collective systemic culpability and shared containment in punitive entropy",
    meta_bn: "অসৎ কাজে যারা প্ররোচনা দেয় এবং যারা অন্ধভাবে সহযোগিতা করে—উভয় পক্ষই কর্মফলের আদালতে সমানভাবে দায়ী।",
    meta_en: "Causal chains of malevolence implicate both architects of deceit and willing accomplices in shared thermodynamic collapse.",
    lexicon: "فِي الْعَذَابِ مُشْتَرِكُونَ: in punishment partners/sharers."
  },
  34: {
    bn: "নিশ্চয়ই আমরা সত্যদ্রোহী অপরাধীদের (আল-মুজরিমীন - al-mujrimīn) ক্ষেত্রে এভাবেই যথাযথ বিচারিক প্রতিবিধান গ্রহণ করে থাকি।",
    en: "Indeed, thus do We execute rigorous justice upon the persistent, unrepentant transgressors.",
    core_bn: "অপরাধীদের ক্ষেত্রে আইনের নিরপেক্ষ প্রয়োগ",
    core_en: "Invariant systemic methodology governing the neutralization of criminal agents",
    meta_bn: "আল্লাহর বিচারব্যবস্থা কোনো খেয়ালখুশি নয়, বরং এটি অপরাধীদের বিরুদ্ধে পরিচালিত সুনির্দিষ্ট মহাজাগতিক বিধান।",
    meta_en: "Cosmic justice operates with mathematical invariance across all historical paradigms.",
    lexicon: "نَفْعَلُ بِالْمُجْرِمِينَ: We deal with the criminals."
  },
  36: {
    bn: "এবং তারা উদ্ধত অহংকারে বলত: 'আমরা কি এক উন্মাদ কবির (শা'ইরিইম মাজূন - shā'irim majnūn) কথায় আমাদের পূর্বপুরুষের উপাস্য দেব-দেবীগুলোকে বর্জন করব?'",
    en: "And they arrogantly objected: 'Shall we abandon our traditional pantheon of deities for the subjective words of a mad poet?'",
    core_bn: "উন্মাদ কবি আখ্যা দিয়ে সত্যকে তাচ্ছিল্য করা",
    core_en: "Reactionary ridicule labeling prophetic transmission as irrational poetry to preserve polytheistic status quo",
    meta_bn: "যখন যৌক্তিক বিতর্কে বিরোধীরা হেরে যায়, তখন তারা সত্যের প্রচারককে 'পাগল' বা 'কবি' বলে ব্যক্তিগত আক্রমণ করে।",
    meta_en: "Ad hominem pathologizing is the classic defense mechanism deployed by entrenched dogma against empirical reform.",
    lexicon: "لَتَارِكُو آلِهَتِنَا: surely abandoning our deities; لِشَاعِرٍ مَّجْنُونٍ: for a poet possessed/mad."
  },
  37: {
    bn: "বরং তিনি এক অকাট্য মহাজাগতিক সত্যসহ আগমন করেছেন (জা'আ বিল হাক্বক্ব - jā'a bi-l-ḥaqq) এবং ইতিপূর্বে আগত সত্যের বার্তাবাহকগণকে সত্যায়িত ও সুনিশ্চিত করেছেন (ওয়া সাদ্দাক্বাল মুরসালীন - wa ṣaddaqal mursalīn)।",
    en: "Rather, he arrived with verifiable objective truth, and empirically authenticated the core lineage of preceding messengers.",
    core_bn: "অকাট্য সত্যের আগমন ও পূর্ববর্তী রাসূলদের সত্যায়ন",
    core_en: "Empirical verification of cosmic truth and rigorous authentication of preceding prophetic telemetry",
    meta_bn: "মুহাম্মদ (সা.) কোনো নতুন ধর্ম উদ্ভাবন করেননি, বরং তিনি অতীতের সমস্ত সত্য বার্তাবাহকের মূল শিক্ষাকে পূর্ণাঙ্গ ও সত্যায়িত করেছেন।",
    meta_en: "The Quranic transmission does not diverge; it rigorously aligns with and consolidates the primordial epistemic lineage.",
    lexicon: "جَاءَ بِالْحَقِّ: came with the truth; صَدَّقَ الْمُرْسَلِينَ: confirmed the messengers."
  },
  38: {
    bn: "নিশ্চয়ই তোমরা সকলেই এই তীব্র যন্ত্রণাদায়ক শাস্তির আস্বাদনকারী হবে (লাযা-ইক্বুল 'আযাবিল আলীম - la-dhā'iqu l-'adhābi l-alīm)।",
    en: "Indeed, you shall unequivocally taste the acutely agonizing retribution.",
    core_bn: "যন্ত্রণাদায়ক শাস্তির নিশ্চিত উপলব্ধি",
    core_en: "Direct somatic and cognitive experience of severe corrective retribution",
    meta_bn: "অহংকারের পরিণতি কোনো কল্পকাহিনী নয়; নিজের ইন্দ্রিয় দিয়ে বাস্তব শাস্তির মুখোমুখি হওয়া অবধারিত।",
    meta_en: "Experiential sensory reality forces unyielding confrontation with the energetic consequences of past defiance.",
    lexicon: "لَذَائِقُو الْعَذَابِ الْأَلِيمِ: surely tasters of the painful punishment."
  },
  39: {
    bn: "আর তোমরা কেবল তারই অবিকল প্রতিফল পাবে যা তোমরা বাস্তব জীবনে সম্পাদন করতে (ইল্লা মা কুনতুম তা'মালূন - illā mā kuntum ta'malūn)।",
    en: "And you are not penalized except in exact mathematical proportion to the deeds you systematically executed.",
    core_bn: "কর্মের সমতুল্য নিখুঁত প্রতিফল",
    core_en: "Exact proportional feedback corresponding precisely to historical operational output",
    meta_bn: "মহাবিশ্বের আদালতে কোনো অতিরিক্ত অবিচার হয় না; শাস্তি মানুষের নিজস্ব নেতিবাচক কর্মকাণ্ডের হুবহু বহিঃপ্রকাশ।",
    meta_en: "Systemic feedback enforces strict symmetry: retributive magnitude is the exact integral of destructive behavior.",
    lexicon: "مَا تُجْزَوْنَ: you are not recompensed; إِلَّا مَا كُنتُمْ تَعْمَلُونَ: except what you used to do."
  },
  41: {
    bn: "কেবল তাঁদেরই জন্য রয়েছে এক সুনির্দিষ্ট ও সুবিন্যস্ত টেকসই জীবিকা (রিযক্বুম মা'লূম - rizqum ma'lūm)।",
    en: "Exclusively for them is a calibrated, well-defined, and sustainable provision.",
    core_bn: "নির্ধারিত ও সুবিন্যস্ত জান্নাতী জীবিকা",
    core_en: "Calibrated, systematically organized, and abundant sustenance reserved for aligned conscious agents",
    meta_bn: "জান্নাত কোনো বিশৃঙ্খল জগৎ নয়; সেখানে প্রতিটি নিয়ামত পূর্বপরিকল্পিত ও সুনির্দিষ্ট বৈজ্ঞানিক ভারসাম্যে পূর্ণ।",
    meta_en: "Paradise features structured thermodynamic equilibrium where resource streams are precisely calibrated and uninterrupted.",
    lexicon: "رِزْقٌ مَّعْلُومٌ (rizqun ma'lūm): a known/calibrated provision."
  },
  42: {
    bn: "বিবিধ উৎকৃষ্ট ফলমূল (ফাওয়া-কিহু - fawākih); এবং তাঁরা থাকবে পরম সম্মান ও মর্যাদায় ভূষিত (হুম মুকরামূন - hum mukramūn)।",
    en: "Diverse nourishing fruits; and they shall be sustained in profound honor and elevated status.",
    core_bn: "ফলমূল ও পরম মর্যাদা",
    core_en: "Abundant botanical nutrition accompanied by elevated social status and dignity",
    meta_bn: "শারীরিক পুষ্টির পাশাপাশি মানুষের জন্য প্রয়োজন আত্মিক সম্মান ও মর্যাদা; জান্নাতে উভয়টিই পরিপূর্ণ করা হবে।",
    meta_en: "Integration of high-grade bio-nutritional assets with peak psychological self-actualization and social honor.",
    lexicon: "فَوَاكِهُ (fawākih): fruits; مُّكْرَمُونَ (mukramūn): honored ones."
  },
  44: {
    bn: "সজ্জিত সিংহাসনসমূহে পরস্পরের মুখোমুখি হয়ে পরম সৌহার্দ্যে আসীন (আ'লা সুরুবিম মুতাক্বাবিলীন - 'alā sururim mutaqābilīn)।",
    en: "Reclining upon elevated couches, facing one another in symmetric, harmonious sociability.",
    core_bn: "মুখোমুখি আসনে সৌহার্দ্যপূর্ণ মিথস্ক্রিয়া",
    core_en: "Symmetric psychosocial interaction and elevated repose among mutually aligned minds",
    meta_bn: "জান্নাতবাসীদের মানসিক যোগাযোগ হবে সমমর্যাদাভিত্তিক এবং আন্তরিক ভালোবাসায় পূর্ণ।",
    meta_en: "Social architecture optimized for peer-to-peer cognitive harmony, devoid of status friction or hierarchy.",
    lexicon: "عَلَىٰ سُرُرٍ (alā surur): on couches/thrones; مُّتَقَابِلِينَ (mutaqābilīn): facing one another."
  },
  45: {
    bn: "তাদের সম্মুখে পরিবেশন করা হবে প্রবহমান স্বচ্ছ প্রস্রবণ থেকে আহরিত সুপেয় পানপাত্র (বি-কা'সিম মিম মা'ঈন - bi-ka'sim mim ma'īn)।",
    en: "There will be circulated among them cups drawn from a pure, perpetually flowing subterranean spring.",
    core_bn: "প্রবহমান প্রস্রবণ থেকে সুপেয় পানীয়",
    core_en: "Hydrological distribution of pristine, perpetually replenished beverages from natural aquifer springs",
    meta_bn: "দূষণহীন ও প্রবহমান ঝরনার সুপেয় পানি ও সুধা জীবনের শক্তি ও সতেজতার প্রতীক।",
    meta_en: "Pure aqueous solutions drawn from pristine hydrogeological conduits optimize hydration without biological impurities.",
    lexicon: "بِكَأْسٍ مِّن مَّعِينٍ (bi-ka'sin min ma'īn): with a cup from a flowing spring."
  },
  46: {
    bn: "শুভ্র উজ্জ্বল ও স্বচ্ছ পানীয়, পানকারীদের জন্য যা অতীব উপাদেয় ও তৃপ্তিদায়ক (বাইদ্বা'আ লাযযাতিল লিশ-শারিবীন - bayḍā'a ladhdhatil lish-shāribīn)।",
    en: "Radiantly clear and crystalline, exceedingly delicious and refreshing to those who drink.",
    core_bn: "শুভ্র, সুস্বাদু ও তৃপ্তিদায়ক পানীয়",
    core_en: "Crystalline optical clarity and delectable neurochemical satisfaction tailored for consumption",
    meta_bn: "দৃষ্টিকে মুগ্ধ করা রঙ এবং স্বাদেন্দ্রিয়কে পরিতৃপ্ত করা পানীয় পানকারীর ক্লান্তি দূর করে।",
    meta_en: "Sensory aesthetics combining optical purity with optimal biochemical taste receptors.",
    lexicon: "بَيْضَاءَ (bayḍā'a): white/crystal clear; لَذَّةٍ لِّلشَّارِبِينَ: delight for the drinkers."
  },
  47: {
    bn: "না তাতে থাকবে কোনো ক্ষতিকর বিষক্রিয়া বা মাথা ঘোরার উপাদান (লা ফীহা গাওল - lā fīhā ghawl), আর না তারা এর দ্বারা জ্ঞানশূন্য বা মাতাল হবে (ওয়ালা হুম 'আনহা ইউনযাফূন - wa-lā hum 'anhā yunzafūn)।",
    en: "Neither is there any toxic headache or biochemical toxicity within it, nor will they suffer cognitive intoxication or neurochemical impairment therefrom.",
    core_bn: "বিষক্রিয়াহীন, মাথাব্যথামুক্ত ও মাতালতাহীন বিশুদ্ধ পানীয়",
    core_en: "Pure non-toxic molecular biochemistry devoid of hepatic toxicity, metabolic hangover, or cognitive impairment",
    meta_bn: "পৃথিবীর মদ্যপানে যে বিষাক্ত অ্যালকোহল মস্তিষ্কের ভারসাম্য নষ্ট করে, জান্নাতের পানীয়তে সেরূপ কোনো ক্ষতিকর এসিটালডিহাইড বা টক্সিন থাকবে না।",
    meta_en: "Molecular refinement eliminates ethanol neurotoxicity and metabolic byproducts, preserving full cognitive acuity.",
    lexicon: "لَا فِيهَا غَوْلٌ (lā fīhā ghawl): no headache/toxicity in it; يُنزَفُونَ (yunzafūn): intoxicated/deprived of reason."
  },
  48: {
    bn: "আর তাদের সান্নিধ্যে থাকবে শালীন ও সংযত দৃষ্টিসম্পন্ন অনিন্দ্য রূপসী সঙ্গিনীগণ (ক্বাসিরাতুত ত্বারফি 'ঈন - qāṣirātu ṭ-ṭarfi 'īn)।",
    en: "And alongside them shall be companions of restrained, modest gazes and magnificent expressive eyes.",
    core_bn: "সংযত দৃষ্টি ও সুন্দরের প্রতীক সঙ্গিনীগণ",
    core_en: "Companions endowed with focused visual fidelity and serene ocular aesthetics",
    meta_bn: "দৃষ্টির সংযম ও বিশ্বস্ততা ভালোবাসার সবচেয়ে নিখাদ প্রকাশ; জান্নাতে পারস্পরিক সম্পর্ক হবে সম্পূর্ণ নিষ্কলুষ।",
    meta_en: "Visual fidelity and emotional exclusivity define optimal psychosocial coupling in equilibrium states.",
    lexicon: "قَاصِرَاتُ الطَّرْفِ (qāṣirātu ṭ-ṭarf): restraining their glances; عِينٌ ('īn): having large beautiful eyes."
  },
  49: {
    bn: "যেন তারা সুরক্ষিত ও সংরক্ষিত সুকোমল মুক্তাসদৃশ ডিম্ব বা রত্নবিশেষ (কা-আন্নাহুন্না বাইদ্বুম মাকনূন - ka-annahunna bayḍum maknūn)।",
    en: "As if they were delicate, sheltered pearlescent eggs, preserved in immaculate purity.",
    core_bn: "সংরক্ষিত মুক্তা ও পবিত্রতার উপমা",
    core_en: "Aesthetic purity analogized to sheltered, pristine biomineral structures untouched by environmental pollutants",
    meta_bn: "বাহ্যিক ধূলিবালি ও মলিনতা থেকে সুরক্ষিত ঝিনুকের মুক্তা বা নির্ভেজাল বস্তুই পরম সৌন্দর্যের মানদণ্ড।",
    meta_en: "Microstructural isolation preserves pristine biological and physical luster from entropy and environmental degradation.",
    lexicon: "بَيْضٌ مَّكْنُونٌ (bayḍum maknūn): hidden/sheltered eggs/pearls."
  },
  50: {
    bn: "অতঃপর তারা পরস্পরের মুখোমুখি হয়ে বিভিন্ন জিজ্ঞাসায় কথোপকথনে লিপ্ত হবে (ফা-আক্ববালা বা'দ্বুহুম 'আলা বা'দ্বিয়ঁ ইয়াতাসা'আলূন - fa-aqbala ba'ḍuhum 'alā ba'ḍiy yatasa'alūn)।",
    en: "Then they will turn toward one another in inquisitive intellectual dialogue, inquiring about their past histories.",
    core_bn: "জান্নাতবাসীদের মধ্যে ইতিহাস ও স্মৃতির কথোপকথন",
    core_en: "Reflective epistemological discourse and historical inquiry among the inhabitants of paradise",
    meta_bn: "অতীত অভিজ্ঞতা ও জীবনসংগ্রামের স্মৃতি চারণ করে আনন্দ প্রকাশ করা সচেতন মনের এক অনন্য বুদ্ধিবৃত্তিক পরিতৃপ্তি।",
    meta_en: "Conscious sapience finds peak satisfaction in retrospective epistemological reflection across historical timelines.",
    lexicon: "يَتَسَاءَلُونَ (yatasa'alūn): inquiring of one another."
  },
  51: {
    bn: "তাদের মধ্য থেকে একজন মুখপাত্র বলবে: 'বাস্তব জীবনে আমার এক ঘনিষ্ঠ সংশয়ী সঙ্গী ছিল (ক্বারীন - qarīn),'",
    en: "An articulate speaker among them will reflect: 'Indeed, I once had a persistent skeptical companion in the worldly life,'",
    core_bn: "পার্থিব সংশয়ী সঙ্গীর স্মৃতিচারণ",
    core_en: "Recollection of an ideological skeptic who persistently questioned ontological reality",
    meta_bn: "পার্থিব জীবনে প্রতিটি বিশ্বাসীর আশেপাশে এমন সংশয়ী মানুষ থাকে যারা আখেরাতকে অসম্ভব বলে উপহাস করত।",
    meta_en: "Ideological contrast highlights the divergence of lifepaths between empirical seekers and cynical materialists.",
    lexicon: "قَائِلٌ مِّنْهُمْ: a speaker among them; قَرِينٌ (qarīn): an intimate companion/counterpart."
  },
  52: {
    bn: "'যে ব্যঙ্গভরে বলত: তুমি কি সত্যিই এই পুনরুত্থান ও জবাবদিহিতায় বিশ্বাসীদের অন্তর্ভুক্ত (ইন্নাকা লামিনাল মুসাদ্দিক্বীন - innaka la-mina l-muṣaddiqīn)?'",
    en: "'Who used to challenge me: Are you genuinely among those who accept the reality of resurrection?'",
    core_bn: "পুনর্জন্মে বিশ্বাস নিয়ে ব্যঙ্গাত্মক সংশয়",
    core_en: "Skeptical challenge questioning conviction in post-biological resurrection and accountability",
    meta_bn: "বস্তুবাদী চিন্তায় আবদ্ধ ব্যক্তিরা শারীরিক মৃত্যুর পর জবাবদিহিতাকে বৈজ্ঞানিক অসম্ভবতা মনে করে উপহাস করে।",
    meta_en: "Materialist reductionism views physical decomposition as terminal, ridiculing models of informational reanimation.",
    lexicon: "لَمِنَ الْمُصَدِّقِينَ: surely among those who believe/confirm."
  },
  53: {
    bn: "'আমরা যখন মারা যাব এবং মাটিতে মিশে ধূলিকণা ও বিশীর্ণ হাড়ে পরিণত হব (তুরাবাও ওয়া 'ইজ্বামা - turābaw wa-'iẓāmā), তখনও কি সত্যিই আমাদের পাকড়াও করে বিচারের মুখোমুখি করা হবে (ইন্না লামাদীনূন - innā la-madīnūn)?'",
    en: "'When we are dead and reduced to pulverized dust and dry skeletal bones, will we truly be held accountable to legal judgment?'",
    core_bn: "মাটি ও হাড়ে রূপান্তরের পর বিচারের ব্যাপারে অবিশ্বাস",
    core_en: "Materialist dismissal of legal accountability following physical atomic dispersion and skeletal decay",
    meta_bn: "অণু-পরমাণুর রূপান্তরকে চূড়ান্ত ধ্বংস ভাবা মানুষের জ্ঞানের সংকীর্ণতা; মহাবিশ্বের কোনো তথ্যই হারিয়ে যায় না।",
    meta_en: "Atomic dispersion is mistaken for information destruction; universal law preserves identity for terminal adjudication.",
    lexicon: "تُرَابًا وَعِظَامًا: dust and bones; لَمَدِينُونَ (la-madīnūn): surely to be judged/recompensed."
  },
  58: {
    bn: "সে পরম তৃপ্তিতে বলবে: 'তবে কি আমরা আর কখনোই মৃত্যুমুখে পতিত হব না (আফামা নাহনু বিমাইয়্যিতীন - afamā naḥnu bi-mayyitīn),'",
    en: "He will exclaim in profound relief: 'Are we truly then never to taste mortality again,'",
    core_bn: "অনন্ত জীবনের নিশ্চয়তা ও মৃত্যুর বিলুপ্তি",
    core_en: "Exultant realization of permanent biological immortality and the total abolition of death",
    meta_bn: "জান্নাতে পৌঁছার পর দ্বিতীয় মৃত্যুর কোনো ভয় থাকবে না; এটি পরম স্থায়ী জীবনের এক অবিনশ্বর অবস্থা।",
    meta_en: "The abolition of mortal biological senescence guarantees perpetual metabolic stability without state termination.",
    lexicon: "أَفَمَا نَحْنُ بِمَيِّتِينَ: are we then not going to die?"
  },
  59: {
    bn: "'কেবল আমাদের অতীত পৃথিবীর সেই প্রথম মৃত্যুটি ছাড়া (ইল্লা মাওতাতানাল ঊলা - illā mawtatanā l-ūlā), এবং আমরা কখনোই কোনো শাস্তির মুখোমুখি হব না?'",
    en: "'Except for our initial, historic transition of physical death, and we shall never be subjected to punitive entropy?'",
    core_bn: "প্রথম মৃত্যুর পর আর কোনো মৃত্যু বা শাস্তি না থাকা",
    core_en: "Closure of the mortal vulnerability envelope following the singular historic passage of biological demise",
    meta_bn: "পার্থিব জীবনের মৃত্যুই ছিল একমাত্র রূপান্তর; আখেরাতে ধার্মিকদের আর কোনো অবক্ষয় বা শাস্তির ভয় নেই।",
    meta_en: "The singular biological death serves as the definitive phase boundary into eternal existence.",
    lexicon: "إِلَّا مَوْتَتَنَا الْأُولَىٰ: except our first death; بِمُعَذَّبِينَ: punished."
  },
  60: {
    bn: "নিশ্চয়ই এটাই হলো পরম চূড়ান্ত মহাসাফল্য (ইন্না হাযা লাহুওয়াল ফাওযুল 'আজ়ীম - inna hādhā la-huwa l-fawzu l-'aẓīm)।",
    en: "Indeed, this is definitively the supreme cosmic triumph!",
    core_bn: "চূড়ান্ত ও সর্বশ্রেষ্ঠ মহাসাফল্য",
    core_en: "The absolute ontological victory and optimization of conscious existence",
    meta_bn: "অনন্ত জীবনে শান্তি ও সম্মান নিশ্চিত করাই মানবজীবনের একমাত্র পরম সার্থকতা ও মহা বিজয়।",
    meta_en: "Maximizing post-probationary equilibrium represents the ultimate mathematical objective function of human life.",
    lexicon: "الْفَوْزُ الْعَظِيمُ (al-fawzu l-'aẓīm): the supreme triumph/success."
  },
  61: {
    bn: "এমনই পরম সার্থকতা ও পরিণতির জন্য কর্মপটু মানুষের উচিত নিষ্ঠার সাথে গঠনমূলক কর্ম সম্পাদন করা (লিমিছলি হাযা ফাল'ইয়ামালিল 'আমিলূন - li-mithli hādhā fal-ya'mali l-'āmilūn)।",
    en: "For an outcome of this magnitude, let all dedicated operational actors tirelessly labor!",
    core_bn: "মহাসাফাল্যের জন্য আত্মনিয়োগ ও কঠোর সাধনা",
    core_en: "Exhortation for disciplined, focused effort aimed at achieving the supreme thermodynamic destiny",
    meta_bn: "ক্ষণস্থায়ী তুচ্ছ অর্জনের পেছনে অন্ধ না ছুটে এই চিরন্তন সাফল্যের জন্য বুদ্ধি ও শ্রম নিয়োজিত করাই শ্রেষ্ঠ প্রজ্ঞা।",
    meta_en: "Allocation of human behavioral capital should rationally prioritize asymptotic cosmic returns over transient local rewards.",
    lexicon: "لِمِثْلِ هَٰذَا: for the like of this; فَلْيَعْمَلِ الْعَامِلُونَ: let the workers work."
  },
  65: {
    bn: "তার উদ্ভুত ফলের মোচা বা কাঁদিগুলো দেখতে বিষাক্ত সাপের মস্তক বা দানবীয় অবয়বের মতো বীভৎস (ত্বাল'উহা কা-আন্নাহু রু'ঊসুশ শায়াত্বীন - ṭal'uhā ka-annahu ru'ūsu sh-shayāṭīn)।",
    en: "Its emerging botanical clusters and toxic fruit are grotesque, resembling the heads of malevolent serpents.",
    core_bn: "যাক্কুম ফলের বীভৎস ও বিষাক্ত রূপ",
    core_en: "Grotesque morphological manifestation of hyper-toxic flora emerging from extreme thermal environments",
    meta_bn: "জাহান্নামের যাক্কুম বৃক্ষ চরম বিষাক্ত ও তাপসহনশীল উপাদানের প্রতীক, যার দৃশ্য ও স্বাদ ইন্দ্রিয়কে চরম যন্ত্রণা দেয়।",
    meta_en: "Extremophilic toxic botany reflects extreme thermodynamic hostility, generating corrosive and repulsive bio-structures.",
    lexicon: "طَلْعُهَا (ṭal'uhā): its emergent fruit/spathe; رُءُوسُ الشَّيَاطِينِ: heads of devils/serpents."
  },
  67: {
    bn: "অতঃপর তার ওপর তাদের জন্য থাকবে তীব্র ফুটন্ত উত্তপ্ত পানির সংমিশ্রণ (শাওবাম মিন হামীম - shawbam min ḥamīm)।",
    en: "Then on top of that toxic consumption, they will be forced to swallow a searing concoction of boiling scalding fluid.",
    core_bn: "ফুটন্ত তরল পদার্থের যন্ত্রণাদায়ক সংমিশ্রণ",
    core_en: "Ingestion of superheated hydro-thermal fluid compounding internal corrosive trauma",
    meta_bn: "বিষাক্ত খাদ্যের পর তীব্র গরম পানি শরীরের অভ্যন্তরকে সম্পূর্ণ পুড়িয়ে দেয়; এটি চরম শারীরিক শাস্তির চিত্র।",
    meta_en: "Superheated thermal fluid induces severe thermal shock and internal tissue destruction in non-equilibrium environments.",
    lexicon: "شَوْبًا مِّنْ حَمِيمٍ (shawbam min ḥamīm): a mixture of scalding/boiling water."
  },
  68: {
    bn: "অতঃপর তাদের চূড়ান্ত প্রত্যাবর্তনস্থল নিশ্চিতভাবেই সেই প্রজ্বলিত লেলিহান অগ্নিকুণ্ডে (ইলাল জাহীম - ila l-jaḥīm)।",
    en: "Then their inevitable terminal trajectory shall return directly into the raging inferno of the Blaze.",
    core_bn: "জাহান্নামের অগ্নিকুণ্ডে চূড়ান্ত প্রত্যাবর্তন",
    core_en: "Terminal trajectory returning relentlessly to the high-entropy core of the thermodynamic fire",
    meta_bn: "অপরাধীদের কোনো আরাম বা বিরতি নেই; এক শাস্তি থেকে আরেক চরম অগ্নিকাণ্ডের চক্রে তারা আবর্তিত হবে।",
    meta_en: "The phase-space trajectory of unaligned agents cycles perpetually within high-entropy attractors.",
    lexicon: "مَرْجِعَهُمْ (marji'ahum): their return; لَإِلَى الْجَحِيمِ: surely to the hellfire/blaze."
  },
  69: {
    bn: "নিশ্চয়ই তারা তাদের পিতৃপুরুষ ও পূর্বসূরিদেরকে চরম সত্যচ্যুত ও পথভ্রষ্ট অবস্থায় পেয়েছিল (আলফাও আবা'আহুম দ্বাল্লীন - alfaw ābā'ahum ḍāllīn)।",
    en: "Indeed, they discovered their ancestral predecessors wandering in chronic systemic misguidance.",
    core_bn: "পূর্বপুরুষদের অন্ধ পথভ্রষ্টতার অনুসরণ",
    core_en: "Inherited historical inertia: uncritical mimicry of culturally deviated ancestral populations",
    meta_bn: "বংশপরম্পরায় চলে আসা কুসংস্কারকে অন্ধভাবে অনুসরণ করাই অধিকাংশ সমাজকে সত্যের পথ থেকে বঞ্চিত করে।",
    meta_en: "Epistemic inheritance of corrupt cultural traditions creates generational traps that bypass rational scrutiny.",
    lexicon: "أَلْفَوْا آبَاءَهُمْ: they found their fathers; ضَالِّينَ (ḍāllīn): astray/deviated."
  },
  70: {
    bn: "আর তারাও সেই পিতৃপুরুষদের অন্ধ পদচিহ্ন ধরেই ক্ষিপ্রগতিতে ছুটে চলেছিল (ফাহুম 'আলা আছারিহিম ইউহরা'ঊন - fa-hum 'alā āthārihim yuhra'ūn)।",
    en: "So they raced frantically in their footsteps, replicating their cognitive errors without evaluation.",
    core_bn: "পূর্বপুরুষদের ভুল পথে উন্মত্তের মতো দৌড়ানো",
    core_en: "Hasty, unthinking momentum replicating ancestral mistakes along predetermined cultural vectors",
    meta_bn: "বিচারবুদ্ধিহীন অন্ধ অনুকরণ সামাজিক প্রগতির সবচেয়ে বড় অন্তরায়; মানুষ পূর্বসূরিদের ভুল জেনেও তা আঁকড়ে ধরে রাখে।",
    meta_en: "Societal momentum without critical correction accelerates civilizational decay along ancestral fault lines.",
    lexicon: "عَلَىٰ آثَارِهِمْ: upon their traces/footsteps; يُهْرَعُونَ (yuhra'ūn): they are rushed/hastened."
  },
  71: {
    bn: "আর তাদের পূর্বে প্রাচীন জাতিগুলোর অধিকাংশ মানুষই একইভাবে সুস্পষ্ট সত্যচ্যুত ও বিভ্রান্ত হয়েছিল (দ্বাল্লা ক্বাবলাহুম আকছারুল আওওয়ালীন - ḍalla qablahum aktharu l-awwalīn)।",
    en: "And certainly, the vast majority of ancient historical populations had similarly deviated before them.",
    core_bn: "প্রাচীন ইতিহাসের পুনরাবৃত্ত বিভ্রান্তি",
    core_en: "Historical ubiquity of civilizational deviation across ancient demographic epochs",
    meta_bn: "ইতিহাসের দিকে তাকালে দেখা যায়, অধিকাংশ প্রাচীন সভ্যতাই নৈতিক অবক্ষয়ের কারণে ধীরে ধীরে ধ্বংসের দিকে এগিয়েছে।",
    meta_en: "Historical sociology demonstrates recurrent macro-patterns of ethical decay preceding civilizational collapse.",
    lexicon: "ضَلَّ قَبْلَهُمْ: went astray before them; أَكْثَرُ الْأَوَّلِينَ: most of the ancients."
  },
  72: {
    bn: "অথচ আমরা তাদের মাঝে বহু সতর্ককারী বার্তাবাহক প্রেরণ করেছিলাম (ওয়া লাক্বাদ আরসালনা ফীহিম মুনযিরীন - wa-laqad arsalnā fīhim mundhirīn)।",
    en: "Even though We had systematically dispatched among them alerting warners equipped with risk telemetry.",
    core_bn: "সতর্ককারী প্রেরণের ঐশ্বরিক নীতি",
    core_en: "Systemic deployment of alerting messengers delivering ethical warnings across human history",
    meta_bn: "ঈশ্বর কোনো জাতিকে সতর্ক না করে ধ্বংস করেন না; প্রতিটি যুগেই নবী ও সংস্কারকদের মাধ্যমে সত্য তুলে ধরা হয়েছে।",
    meta_en: "Preventive communication is a foundational principle of cosmic governance, ensuring due notice before collapse.",
    lexicon: "أَرْسَلْنَا فِيهِم: We sent among them; مُنذِرِينَ (mundhirīn): warners."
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
console.log(`Successfully updated ${count} ayahs in Surah 37 (Part 1).`);

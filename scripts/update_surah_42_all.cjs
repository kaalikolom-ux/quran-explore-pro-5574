const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/42.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "হা-মীম (হ়ামীম - Ḥā-Mīm)—পরম মহিমান্বিত ও বিজ্ঞানময় বিধাতার চিরায়ত বার্তা।",
    en: "Ha-Meem: Divine coded benchmark of transcendent wisdom and cosmic revelation.",
    core_bn: "পরম কোড ও বিজ্ঞানময় ঐশী বার্তা",
    core_en: "Divine symbolic cryptogram initiating revelation of systemic truth",
    meta_bn: "মুকাত্তা'আত বা সাংকেতিক বর্ণমালা মানুষের চিন্তা ও বুদ্ধিবৃত্তিক গবেষণাকে উদ্বুদ্ধ করে।",
    meta_en: "Initializing harmonic resonance of divine communication via invariant linguistic benchmarks.",
    lexicon: "حمٓ (Ḥā-Mīm): Cosmic cryptogram and divine benchmark signifying profound wisdom and divine architecture."
  },
  2: {
    bn: "‘আইন-সীন-ক্বাফ (‘আইন-সীন-ক্বাফ - ‘Ayn-Sīn-Qāf)—মহাবিশ্বের সর্বোচ্চ জ্ঞান, শ্রবণ ও ক্ষমতার প্রতীক।",
    en: "'Ain-Seen-Qaf: Symbolic cipher of divine omniscience, dynamic execution, and eternal sovereignty.",
    core_bn: "গভীর প্রজ্ঞা ও সর্বব্যাপী নিয়ন্ত্রণের সাংকেতিক কোড",
    core_en: "Primordial symbolic cipher signifying omniscience and omnipotence",
    meta_bn: "ঐশী কোড যা সমগ্র সৃষ্টি ও মানবচেতনার গভীরতম রহস্য ও সামঞ্জস্যের দিকে নির্দেশ করে।",
    meta_en: "Symbolic tri-fold frequency of cosmic intelligence guiding divine inspiration.",
    lexicon: "عٓسٓقٓ (‘Ayn-Sīn-Qāf): Primordial ciphers pointing to absolute knowledge, cosmic decree, and supreme sovereign might."
  },
  12: {
    bn: "মহাজাগতিক স্তরসমূহ ও পৃথিবীর সমস্ত নিয়ন্ত্রক চাবিকাঠি ও ভারসাম্য তাঁরই নিয়ন্ত্রণে (লাহূ মাক্বালীদুস সামাওয়াতি ওয়াল আরদ় - lahū maqālīdu s-samāwāti wal-arḍ); তিনি যার জন্য ইচ্ছা জীবিকা ও সম্পদ প্রশস্ত করেন (ইয়াবসুতুর রিযকা - yabsuṭu r-rizqa) এবং যার জন্য ইচ্ছা তা পরিমিত ও সুনির্দিষ্ট করেন (ওয়া ইয়াক্বদির - wa-yaqdir); নিশ্চয় তিনি প্রতিটি বিষয় সম্পর্কে পূর্ণ অবগত ও সর্বজ্ঞানী (ইন্নাহূ বিকুল্লি শাইয়িন 'আলীম - innahū bikulli shay'in 'alīm)।",
    en: "Unto Him belong the master keys and governance protocols of the celestial layers and the earth. He expands energetic provisions and resources for whomever He wills and calibrates them in exact measure. Indeed, He is Omniscient over all things in existence.",
    core_bn: "মহাবিশ্বের সম্পদ ও শক্তির কেন্দ্রীয় নিয়ন্ত্রণ",
    core_en: "Centralized universal control and thermodynamic allocation of existential sustenance",
    meta_bn: "মহাবিশ্বের কোনো শক্তি বা প্রক্রিয়াই স্বতঃস্ফূর্ত বিশৃঙ্খলা নয়, বরং তা পরম স্রষ্টার নিখুঁত গাণিতিক পরিমাপে নিয়ন্ত্রিত।",
    meta_en: "Universal thermodynamic allocation: resources and sustenance expand and contract under strict deterministic cosmic equilibrium.",
    lexicon: "مَقَالِيدُ (maqālīd): keys, master controls, governance protocols; يَبْسُطُ (yabsuṭ): expands, disperses; يَقْدِرُ (yaqdir): measures, constrains, calibrates."
  },
  14: {
    bn: "আর তাদের নিকট সুস্পষ্ট জ্ঞান আসার পরই কেবল তারা পারস্পরিক স্বার্থপরতা ও ঔদ্ধত্যের কারণে বিভক্ত হয়ে পড়েছিল (মিন বা'দি মা জা-আহুমুল 'ইলমু বাগায়ান বায়নাহুম - min ba'di mā jā'ahumu l-'ilmu baghyan baynahum); আর যদি তোমার প্রতিপালকের পক্ষ হতে এক নির্ধারিত কাল পর্যন্ত অবকাশের সিদ্ধান্ত পূর্বেই নির্ধারিত না থাকত (ওয়া লাওলা কালিমাতুন সাবাক্বাত মির রাব্বিকা - wa-lawlā kalimatun sabaqat mir-rabbika), তবে তাদের বিরোধের চূড়ান্ত নিষ্পত্তি পূর্বেই ঘটে যেত; নিশ্চয় যারা তাদের পরে কিতাবের উত্তরাধিকারী হয়েছিল, তারা এ বিষয়ে সংশয়যুক্ত দ্বিধাদ্বন্দ্বে নিমজ্জিত (লাফী শাক্কিম মিনহু মুরীব - lafī shakkin minhu murīb)।",
    en: "And they did not fracture into sectarian divisions until after empirical, verified knowledge had reached them, driven entirely by mutual insolence, rivalry, and sectarian egoism. Were it not for a prior decree issued from your Sustainer deferring retribution until an appointed temporal term, the judgment would have been definitively executed among them. And indeed, those who inherited the Scripture after them remain entangled in unsettling, paralyzing skepticism regarding it.",
    core_bn: "অহংকারপ্রসূত সাম্প্রদায়িক বিভক্তি ও ঐশী অবকাশ নীতি",
    core_en: "Sociological sectarian fragmentation driven by hubris despite empirical revelation",
    meta_bn: "মতভেদ প্রায়শই অজ্ঞতা থেকে নয়, বরং অহংকার ও একাধিপত্য কায়েমের চেষ্টা থেকেই সামাজিক বিশৃঙ্খলা তৈরি করে।",
    meta_en: "Epistemic entropy: societal fragmentation emerges not from lack of data, but from ego-driven hubris (baghyan) violating cosmic coherence.",
    lexicon: "تَفَرَّقُوا (tafarraqū): became divided/fragmented; بَغْيًا (baghyan): insolence, rivalry, transgression; شَكٍّ مُرِيبٍ (shakkin murīb): disquieting, unsettling doubt."
  },
  18: {
    bn: "যারা এতে বিশ্বাস করে না কেবল তারাই একে ত্বরান্বিত করতে চায় (ইয়াস্তা'জিলু বিহাল্লাযীনা লা ইউ'মিনূনা বিহা - yasta'jilu bihā lladhīna lā yu'minūna bihā); পক্ষান্তরে যারা বিশ্বাসী তারা এর আগমন সম্পর্কে সশঙ্কিত ও সতর্ক (মুশফিকূনা মিনহা - mushfiqūna minhā) এবং তারা নিশ্চিত জানে যে তা পরম সত্য (ওয়া ইয়া'লামূনা আন্নাহাল হাক্ক - wa-ya'lamūna annaha l-ḥaqq); জেনে রাখো, যারা পুনরুত্থান ও মহাপ্রলয়ের ক্ষণ নিয়ে বিতর্ক ও সন্দেহ পোষণ করে (ইউমারূনা ফিস সা'আহ - yumārūna fis-sā'ah), তারা নিঃসন্দেহে দূরবর্তী বিভ্রান্তিতে নিমজ্জিত (লাফী দালা-লিম বা'ঈদ - lafī ḍalālim ba'īd)।",
    en: "Those who lack conviction in it seek to expedite its arrival with mockery; whereas those who believe maintain profound, reverent awe of it and know with certainty that it is absolute physical and cosmic truth. Unquestionably, those who dispute and theorize in denial concerning the Final Cosmic Hour have strayed into extreme, distant divergence.",
    core_bn: "মহাপ্রলয় ও চূড়ান্ত পুনরুত্থানের নিশ্চিত অনিবার্যতা",
    core_en: "Divergent human attitudes toward the deterministic arrival of the Cosmic Singularity",
    meta_bn: "অজ্ঞানতাবশত উদ্ধত ব্যক্তিরা প্রাকৃতিক বা মহাজাগতিক পরিণতিকে তাচ্ছিল্য করে, কিন্তু প্রজ্ঞাবান ব্যক্তিরা সিস্টেমের চূড়ান্ত পরিণতি সম্পর্কে গভীর উপলব্ধি রাখেন।",
    meta_en: "Asymmetry of cosmic perception: ungrounded arrogance trivializes terminal entropy, while systemic comprehension recognizes its mathematically inevitable convergence.",
    lexicon: "يَسْتَعْجِلُ (yasta'jil): seeks to expedite/hasten; مُشْفِقُونَ (mushfiqūn): reverently fearful, acutely cautious; يُمَارُونَ (yumārūn): dispute, debate skepticism."
  },
  20: {
    bn: "যে ব্যক্তি আখেরাতের ফসল ও সাফল্য কামনা করে (ইউরীদু হারছাল আখিরাহ - yurīdu ḥartha l-ākhirah), আমরা তার ফসলে বহুগুণ সমৃদ্ধি ও প্রবৃদ্ধি দান করি (নাযিদ লাহূ ফী হারছিহী - nazid lahū fī ḥarthihī); আর যে কেবল এই পার্থিব জগতের অর্জন চায় (ইউরীদু হারছাদ দুনিয়া - yurīdu ḥartha d-dunyā), আমরা তাকে এখান থেকেই কিছু অংশ প্রদান করি, কিন্তু আখেরাতে তার কোনো প্রাপ্য অংশ থাকবে না (ওয়া মা লাহূ ফিল আখিরাতি মিন নাস়ীব - wa-mā lahū fī l-ākhirati min naṣīb)।",
    en: "Whosoever desires the harvest, yield, and investments of the Eternal Future, We amplify for him his harvest manifold; and whosoever desires exclusively the immediate yield of this ephemeral material world, We grant him a portion thereof, but in the ultimate Eternal Domain he shall possess zero entitlement or dividend.",
    core_bn: "দীর্ঘমেয়াদি বিনিয়োগ বনাম তাৎক্ষণিক ক্ষণস্থায়ী ভোগের ভারসাম্য",
    core_en: "Strategic temporal allocation of human action: exponential future yield versus zero eternal residual value",
    meta_bn: "মানুষের উদ্দেশ্য ও কাজের অভিমুখে নির্ধারণ করে তার প্রতিদান; অনন্ত জীবনের জন্য নৈতিক কর্মপ্রচেষ্টা বহুগুণে বিকশিত হয়।",
    meta_en: "Karmic and thermodynamic returns: temporal optimization directed toward trans-temporal realities yields compounding spiritual interest, whereas transient materialism depreciates to total nullity.",
    lexicon: "حَرْثَ (ḥarth): harvest, crop, yield, field of effort; نَزِدْ (nazid): We amplify, We multiply; نَصِيبٍ (naṣīb): share, dividend, portion."
  },
  25: {
    bn: "আর তিনিই সেই পরম সত্তা যিনি তাঁর বান্দাদের প্রত্যাবর্তন ও অনুশোচনা গ্রহণ করেন (ইয়াক্ববালুত তাওবাতা 'আন 'ইবাদিহী - yaqbalu t-tawbata 'an 'ibādihī), সমস্ত বিচ্যুতি ও ত্রুটি মার্জনা করেন (ওয়া ইয়া'ফূ 'ানিস সায়্যি'আত - wa-ya'fū 'ani s-sayyi'āt) এবং তোমরা যা কিছু সম্পাদন করো তা তিনি পরিপূর্ণরূপে অবগত (ওয়া ইয়া'লামু মা তাফ'আলূন - wa-ya'lamu mā taf'alūn)।",
    en: "And He is the One Who accepts evolutionary realignment and repentance from His servants, erases negative entropy and transgressive deviations, and is fully cognizant of everything you execute.",
    core_bn: "অনুশোচনা ও আত্মসংশোধনের মাধ্যমে ইতিবাচক রূপান্তর",
    core_en: "Dynamic moral self-correction: systemic pardon of entropy and omniscient behavioral monitoring",
    meta_bn: "মানুষ যখন নিজের ভুল উপলব্ধি করে সৎপথে ফিরে আসে, তখন মহাবিশ্বের অনুকম্পা তার পূর্ববর্তী অবক্ষয় মুছে দিয়ে নতুন সূচনা দান করে।",
    meta_en: "Feedback loop reconfiguration: repentance functions as state-reset protocol, purging transgressive degradation within the omniscient operating matrix.",
    lexicon: "يَقْبَلُ التَّوْبَةَ (yaqbalu t-tawbah): accepts repentance/realignment; يَعْفُو (ya'fū): pardons, effaces errors; يَعْلَمُ مَا تَفْعَلُونَ: knows all you perform."
  },
  28: {
    bn: "আর তিনিই সেই পরম সত্তা যিনি মানুষের চূড়ান্ত হতাশার পর জীবনদায়ী বারিপাত বর্ষণ করেন (ইউনায্যিলুল গাইছা মিম বা'দি মা ক্বানাতূ - yunazzilu l-ghaytha mim ba'di mā qanaṭū) এবং তাঁর অপার অনুগ্রহ ও করুণা সর্বত্র ছড়িয়ে দেন (ওয়া ইয়ানশুরু রাহমাতাহূ - wa-yanshuru raḥmatahū); আর তিনিই পরম অভিভাবক ও সর্বপ্রশংসিত নিয়ন্ত্রক (ওয়া হুয়াল ওয়ালিয়্যুল হামীদ - wa-huwa l-waliyyu l-ḥamīd)।",
    en: "And He is the One Who precipitates life-giving hydrological rain after humanity has succumbed to despair, and diffuses His cosmic mercy across the biosphere; and He is the Supreme Guardian, inherently Worthy of all praise.",
    core_bn: "বৃষ্টিপাতের মাধ্যমে শুষ্ক জীবনের পুনরুজ্জীবন",
    core_en: "Meteorological rejuvenation of ecological vitality dissolving anthropomorphic despair",
    meta_bn: "খরার পর বৃষ্টিপাত শুধু ভৌত জীববৈচিত্র্য রক্ষা করে না, বরং মানুষের হতাশা দূর করে নতুন আশার দিগন্ত উন্মোচন করে।",
    meta_en: "Hydrological cycle as bio-restorative catalyst: atmospheric phase shifts restoring biosphere stability precisely when biotic systems approach terminal desiccation.",
    lexicon: "الْغَيْثَ (al-ghayth): life-giving rain, relieving downpour; قَنَطُوا (qanaṭū): despaired, lost hope; يَنشُرُ (yanshur): diffuses, spreads wide; الْوَلِيُّ الْحَمِيدُ: Supreme Guardian, intrinsically Praised."
  },
  29: {
    bn: "আর তাঁর অন্যতম মহাজাগতিক নিদর্শন হলো মহাকাশমণ্ডল ও পৃথিবীর সুনিপুণ সৃষ্টি (খালকুস সামাওয়াতি ওয়াল আরদ় - khalqu s-samāwāti wal-arḍ) এবং এই উভয় মণ্ডলে তিনি যত প্রকার জীবন্ত সত্তা ও প্রাণীকুল ছড়িয়ে দিয়েছেন (ওয়া মা বাচ্ছা ফীহিমা মিন দাব্বাহ - wa-mā baththa fīhimā min dābbah); আর তিনি যখনই ইচ্ছা করবেন তাদের সকলকে সমবেত করতে সম্পূর্ণ সক্ষম (ওয়া হুয়া 'আলা জাম'ইহিম ইযা ইয়াশাউ ক্বাদীর - wa-huwa 'alā jam'ihim idhā yashā'u qadīr)।",
    en: "And among His cosmic manifestations is the foundational genesis of the celestial realms and the earth, and whatever biological motile organisms He has dispersed throughout both; and He possesses absolute sovereign capacity to gather them all whenever He wills.",
    core_bn: "মহাবিশ্বব্যাপী প্রাণের বিস্তৃতি ও পুনরেকত্রীকরণের ঐশী ক্ষমতা",
    core_en: "Universal distribution of biological life across cosmic realms and deterministic gathering",
    meta_bn: "কুরআনের এই আয়াত নির্দেশ করে যে শুধু পৃথিবীতেই নয়, মহাকাশের অন্যান্য স্তরেও প্রাণের বিস্তৃতি (দাব্বাহ) থাকা সম্পূর্ণ স্বাভাবিক, এবং তাদের একত্রিত করার ক্ষমতাও সর্বশক্তিমানের রয়েছে।",
    meta_en: "Astrobiological distribution: the phrase 'scattered throughout both' explicitly indicates biological life forms traversing or distributed throughout extraterrestrial domains.",
    lexicon: "بَثَّ (baththa): dispersed, scattered; دَابَّةٍ (dābbah): motile living organism, walking/crawling biological creature; جَمْعِهِمْ (jam'ihim): gathering/aggregating them."
  },
  30: {
    bn: "আর তোমাদের উপর যে কোনো বিপর্যয় ও বিপদ আপতিত হয়, তা মূলত তোমাদের নিজেদের কৃতকর্মেরই পরিণতি (ফাবিমা কাসাবাত আইদীকুম - fabimā kasabat aydīkum); অথচ তিনি বহু বিচ্যুতি ও ত্রুটি ক্ষমা ও উপেক্ষা করে থাকেন (ওয়া ইয়া'ফূ 'আন কাছীর - wa-ya'fū 'an kathīr)।",
    en: "And whatever catastrophe or adversity strikes you is strictly a direct consequence of what your own hands have systematically generated; yet He pardons, absorbs, and mitigates a vast portion of systemic damage.",
    core_bn: "মানুষের কৃতকর্মের ফলস্বরূপ দুর্যোগ ও ঐশী করুণার সুরক্ষা",
    core_en: "Causal mechanics of human suffering: systemic consequences of anthropogenic imbalance cushioned by divine mercy",
    meta_bn: "পরিবেশ দূষণ, সামাজিক অন্যায় এবং নৈতিক অবক্ষয়ের ফলে সৃষ্ট সংকট মূলত মানুষের নিজেদের তৈরি। স্রষ্টার করুণা না থাকলে এই বিপর্যয় আরো বিধ্বংসী হতো।",
    meta_en: "Anthropogenic causation: environmental, physical, and societal destabilizations are output vectors of collective human inputs, buffered by divine homeostasis.",
    lexicon: "مُّصِيبَةٍ (muṣībah): calamity, striking disaster; كَسَبَتْ أَيْدِيكُمْ: what your hands have earned/produced; يَعْفُوا عَن كَثِيرٍ: pardons/neutralizes much."
  },
  32: {
    bn: "আর সাগরে পর্বতের মতো ভাসমান বিশাল জাহাজসমূহ তাঁরই অনন্য নিদর্শনগুলোর অন্তর্ভুক্ত (ওয়াল জাওয়ারি ফিল বাহরি কাল আ'লাম - wal-jawāri fil-baḥri kal-a'lām)।",
    en: "And among His magnificent empirical signs are the colossal vessels coursing through the ocean waters elevated like oceanic mountain ridges.",
    core_bn: "সমুদ্রের বুকে ভাসমান জাহাজের হাইড্রোডাইনামিক প্রকৌশল",
    core_en: "Hydrodynamic buoyancy and maritime transit architecture mimicking geological ridges",
    meta_bn: "তরল পদার্থের প্লবতা ও তরঙ্গের গতিবিজ্ঞানের ওপর ভিত্তি করে বিশালাকার জাহাজ ভেসে চলা প্রকৃতির এক বিস্ময়কর বৈজ্ঞানিক বিধান।",
    meta_en: "Hydrodynamic equilibrium: colossal masses floating atop maritime fluid matrices obey fundamental laws of buoyancy and surface tension.",
    lexicon: "الْجَوَارِ (al-jawār): moving vessels, sailing ships; كَالْأَعْلَامِ (kal-a'lām): like mountains, towering landmarks."
  },
  33: {
    bn: "তিনি ইচ্ছা করলে বায়ুপ্রবাহকে সম্পূর্ণ স্তব্ধ করে দিতে পারেন (ইউসকিনির রীহা - yuskinir-rīḥa), ফলে জাহাজগুলো সমুদ্রপৃষ্ঠে গতিহীন ও নিশ্চল হয়ে পড়ে থাকবে (ফায়াজ়লালনা রাওয়াকিদা 'আলা জ়াহরিহী - fayaẓlalna rawākida 'alā ẓahrihī); নিশ্চয় এতে চরম ধৈর্যশীল ও কৃতজ্ঞ প্রত্যেক ব্যক্তির জন্য বহু নিদর্শন রয়েছে (লিকুল্লি সাব্বারিন শাকূর - li-kulli ṣabbārin shakūr)।",
    en: "If He so wills, He calms and halts the atmospheric winds, causing the vessels to remain motionless and stranded upon the ocean surface. Indeed, in that hydrodynamic reality are profound empirical proofs for every disciplined, patient, and deeply thankful entity.",
    core_bn: "বায়ুমণ্ডলীয় গতিবিদ্যা ও সমুদ্র চলাচলের ওপর এর প্রভাব",
    core_en: "Atmospheric dynamics and aerodynamic propulsion: wind cessation inducing maritime standstill",
    meta_bn: "বাতাস ও সমুদ্রস্রোতের মিথস্ক্রিয়া বন্ধ হলে বিশাল সমুদ্রযানও অকেজো হয়ে পড়ে; মানুষের প্রযুক্তি প্রকৃতির মৌলিক শক্তির ওপর নির্ভরশীল।",
    meta_en: "Thermodynamic dependency: kinetic propulsion on oceanic bodies relies on planetary atmospheric pressure gradients and air currents.",
    lexicon: "يُسْكِنِ الرِّيحَ (yuskinir-rīḥ): stills the wind, halts kinetic flow; رَوَاكِدَ (rawākid): stationary, motionless, stagnant; صَبَّارٍ شَكُورٍ: intensely patient, constantly grateful."
  },
  34: {
    bn: "অথবা মানুষের অপকর্মের প্রতিফল হিসেবে তিনি ঝড়ের আঘাতে সেগুলোকে ধ্বংস ও নিমজ্জিত করে দিতে পারেন (আও ইউবিক্বহুন্না বিমা কাসাবূ - aw yūbiqhunna bimā kasabū); অথচ তিনি বহু মানুষকে ক্ষমা ও নিষ্কৃতি দিয়ে থাকেন (ওয়া ইয়া'ফু 'আন কাছীর - wa-ya'fu 'an kathīr)।",
    en: "Or He could cause them to capsize and be obliterated on account of what the travelers have committed, yet He pardons and preserves a vast multitude.",
    core_bn: "সামুদ্রিক দুর্যোগের তীব্রতা ও ঐশী রক্ষার বিধান",
    core_en: "Maritime catastrophic vulnerability and divine safety margin against destructive oceanic vortexes",
    meta_bn: "সমুদ্রের বুকে প্রলয়ঙ্করী ঝড় মানুষকে স্মরণ করিয়ে দেয় তার নিজের চরম সীমাবদ্ধতা ও স্রষ্টার আশ্রয়ের প্রয়োজনীয়তা।",
    meta_en: "Hydrodynamic instability: turbulent oceanic phenomena serve as catastrophic failure modes, buffered continuously by systemic divine leniency.",
    lexicon: "يُوبِقْهُنَّ (yūbiqhunna): causes them to perish/wreck; كَسَبُوا (kasabū): they earned/perpetrated; يَعْفُ عَن كَثِيرٍ: forgives/spares many."
  },
  37: {
    bn: "আর যারা মারাত্মক ধ্বংসাত্মক পাপাচার ও অশ্লীলতা থেকে বিরত থাকে (ইয়াজতানিবূনা কাবা'ইরাল ইছমি ওয়াল ফাওয়াহিশ - yajtanibūna kabā'ira l-ithmi wal-fawāḥish) এবং ক্রোধের উদ্রেক হলে তা প্রশমিত করে ক্ষমা প্রদর্শন করে (ওয়া ইযা মা গাদিবূ হুম ইয়াগফিরূন - wa-idhā mā ghaḍibū hum yaghfirūn);",
    en: "And those who consistently abstain from devastating, destructive transgressions and obscene decadence, and who, when ignited by emotional anger, consciously execute forgiveness and pardon;",
    core_bn: "নৈতিক সংযম এবং ক্রোধ ব্যবস্থাপনায় ক্ষমার মহত্ত্ব",
    core_en: "Cognitive self-regulation: avoidance of ethical toxicity and overriding rage with calculated benevolence",
    meta_bn: "রাগের মুহূর্তে প্রতিশোধ না নিয়ে ক্ষমা করা স্নায়বিক ও মনস্তাত্ত্বিক পরিপক্বতার সর্বোচ্চ নিদর্শন।",
    meta_en: "Emotional intelligence: overriding amygdala-driven rage circuits with prefrontal moral regulation to pardon provocations.",
    lexicon: "كَبَائِرَ الْإِثْمِ (kabā'ira l-ithm): major destructive transgressions; الْفَوَاحِشَ (al-fawāḥish): immoral indecencies/obscenities; غَضِبُوا هُمْ يَغْفِرُونَ: when provoked to wrath, they forgive."
  },
  38: {
    bn: "এবং যারা তাদের প্রতিপালকের আহ্বানে সাড়া দেয় (ইসতাজাবূ লিরাব্বিহিম - istajābū lirabbihim), নিয়মতান্ত্রিক সালাত কায়েম করে (ওয়া আক্বামুস সালাহ - wa-aqāmu ṣ-ṣalāh), নিজেদের যাবতীয় যৌথ কার্যক্রম পারস্পরিক পরামর্শের ভিত্তিতে সম্পন্ন করে (ওয়া আমরুহুম শূরা বায়নাহুম - wa-amruhum shūrā baynahum), এবং আমরা তাদের যে সম্পদ দিয়েছি তা থেকে মানবকল্যাণে ব্যয় করে (ওয়া মিম্মা রাযাক্বনাহুম ইউনফিক্বূন - wa-mimmā razaqnāhum yunfiqūn);",
    en: "And those who respond faithfully to their Sustainer, establish systematic conscious synchronization (Salah), conduct their collective governance and affairs through democratic mutual consultation (Shura), and distribute generously from whatever resources We have apportioned unto them;",
    core_bn: "প্রাতিষ্ঠানিক জবাবদিহিতা, সালাত এবং গণতান্ত্রিক পরামর্শভিত্তিক সমাজব্যবস্থা",
    core_en: "Collective governance: systemic synchronization, consultative democracy (Shura), and equitable resource redistribution",
    meta_bn: "কুরআন পরামর্শভিত্তিক সিদ্ধান্ত গ্রহণকে মুমিনের অপরিহার্য গুণ বলে ঘোষণা করেছে, যা একনায়কতন্ত্রের সম্পূর্ণ বিপরীত এবং সামাজিক ন্যায়ের মূল ভিত্তি।",
    meta_en: "Socio-political equilibrium: mutual consultation (Shura) distributes epistemic variance, optimizing collective decision-making and preventing authoritarian entropy.",
    lexicon: "اسْتَجَابُوا (istajābū): responded, complied; شُورَىٰ بَيْنَهُمْ (shūrā baynahum): mutual consultation/deliberation amongst themselves; يُنفِقُونَ (yunfiqūn): expend/circulate resources."
  },
  39: {
    bn: "এবং যাদের ওপর কোনো অন্যায় আগ্রাসন ও নিপীড়ন চাপিয়ে দেওয়া হলে তারা আত্মরক্ষা ও প্রতিরোধ গড়ে তোলে (ইযা আসাবাহুমুল বাগায়ু হুম ইয়ানতাসিরূন - idhā aṣābahumu l-baghyu hum yantaṣirūn)।",
    en: "And those who, whenever aggressive injustice or tyrannical encroachment strikes them, mobilize legitimate collective defense and overcome oppression.",
    core_bn: "অন্যায় আগ্রাসনের বিরুদ্ধে বৈধ আত্মরক্ষা ও প্রতিরোধ",
    core_en: "Legitimate deterrence and collective resistance against tyrannical oppression",
    meta_bn: "ইসলামের শিক্ষা কোনো কাপুরুষোচিত আত্মসমর্পণ নয়; অন্যায়ের মুখে বীরোচিত আত্মরক্ষা ও সামাজিক প্রতিরোধ ন্যায়ের ভারসাম্যের অন্যতম স্তম্ভ।",
    meta_en: "Kinetic deterrence: collective immune response against sociopathic aggression preserves system integrity and prevents tyranny.",
    lexicon: "أَصَابَهُمُ الْبَغْيُ (aṣābahumu l-baghy): aggressive injustice/tyranny strikes them; يَنتَصِرُونَ (yantaṣirūn): defend themselves, overcome, mobilize collective resistance."
  },
  41: {
    bn: "আর যে ব্যক্তি অত্যাচারিত হওয়ার পর নিজের ন্যায্য আত্মরক্ষা ও অধিকার প্রতিষ্ঠা করে (ইনতাসারা বা'দা জ়ুলমিহী - intaṣara ba'da ẓulmihī), তাদের বিরুদ্ধে কোনো অভিযোগ বা শাস্তির বিধান নেই (মা 'আলাইহিম মিন সাবীল - mā 'alayhim min sabīl)।",
    en: "And whosoever vindicates himself and mounts legitimate defense after being subjected to oppression—upon such individuals there lies zero liability or reproach.",
    core_bn: "মাজলুমের আত্মরক্ষার বৈধতা ও আইনগত অধিকার",
    core_en: "Legal immunity and moral validity of post-victimization self-defense",
    meta_bn: "নিপীড়নের বিরুদ্ধে নিজের সম্মান ও অধিকার পুনরুদ্ধার করা কোনো অপরাধ নয়, বরং তা প্রাকৃতিক ও নৈতিক আইনের মূল দাবি।",
    meta_en: "Jurisprudential immunity: defensive counter-action proportional to unprovoked aggression incurs zero moral or legal culpability.",
    lexicon: "انتَصَرَ (intaṣara): vindicated himself, mounted defense, achieved restitution; ظُلْمِهِ (ẓulmih): being wronged/oppressed; سَبِيلٍ (sabīl): ground for action, legal liability, reproach."
  },
  42: {
    bn: "অভিযোগ ও দায় কেবল তাদেরই ওপর বর্তায় যারা মানুষের ওপর জুলুম করে (ইয়াযলিমূনান নাস - yaẓlimūna n-nās) এবং পৃথিবীতে অন্যায়ভাবে বিদ্রোহ ও অনাচার সৃষ্টি করে (ওয়া ইয়াবগূনা ফিল আরদ়ি বিগাইরিল হাক্ক - wa-yabghūna fil-arḍi bighayri l-ḥaqq); তাদেরই জন্য রয়েছে তীব্র যন্ত্রণাদায়ক শাস্তি ('আযাবুন আলীম - 'adhābun alīm)।",
    en: "The ground for punitive retribution is solely against those who oppress people and perpetrate unjustifiable rebellion and tyranny across the earth without right; for them is an agonizing, severe chastisement.",
    core_bn: "অত্যাচারী ও পৃথিবীতে নৈরাজ্য সৃষ্টিকারীদের বিরুদ্ধে কঠোর শাস্তির বিধান",
    core_en: "Universal indictment and severe metaphysical penalty for systemic oppressors and corrupt tyrants",
    meta_bn: "সমাজে যারা ক্ষমতার অপব্যবহার করে নিরীহ মানুষের অধিকার হরণ করে এবং ফ্যাসিবাদী অনাচার কায়েম করে, তারা মহাজাগতিক বিচার ব্যবস্থার অধীনে চরম শাস্তির মুখোমুখি হবে।",
    meta_en: "Structural accountability: systemic oppressors generating socio-ecological instability incur deterministic metaphysical retribution under universal cosmic law.",
    lexicon: "يَظْلِمُونَ (yaẓlimūn): oppress, wrong unjustly; يَبْغُونَ (yabghūn): rebel, act tyrannically, generate injustice; بِغَيْرِ الْحَقِّ: without truth or justification; عَذَابٌ أَلِيمٌ: agonizing punishment."
  },
  43: {
    bn: "তবে যে ব্যক্তি চরম ধৈর্য ধারণ করে এবং ক্ষমা করে দেয় (সাবারা ওয়া গাফারা - ṣabara wa-ghafara), নিশ্চয় তা অতীব দৃঢ় সংকল্প ও পরম সাহসিকতার কাজ (লা-মিন 'আযমিল উমূর - la-min 'azmi l-umūr)।",
    en: "And whoever exercises patient resilience and extends proactive pardon—that is indeed among the highest matters of resolute courage and moral mastery.",
    core_bn: "প্রতিশোধের ক্ষমতার মুখে ক্ষমাশীলতার মানসিক উচ্চতা",
    core_en: "Supreme emotional mastery: transcendence through patient resilience and active pardon",
    meta_bn: "প্রতিশোধ নেওয়া হয়তো আইনগত অধিকার, কিন্তু ক্ষমা করতে পারা আত্মিক শক্তি ও মানসিক শ্রেষ্ঠত্বের পরম শিখর।",
    meta_en: "Asymmetric virtue: exercising conscious forgiveness while possessing defensive capability breaks recursive conflict feedback loops, reflecting ultimate cognitive sovereignty.",
    lexicon: "صَبَرَ (ṣabara): exercised patience/resilience; غَفَرَ (ghafara): pardoned, forgave; عَزْمِ الْأُمُورِ ('azmi l-umūr): resolute determination, acts of supreme courage."
  },
  48: {
    bn: "অতঃপর তারা যদি মুখ ফিরিয়ে নেয়, তবে আমরা আপনাকে তাদের ওপর কোনো পাহারাদার করে পাঠাইনি (ফামা আরসালনাকা 'আলাইহিম হাফীয়া - famā arsalnāka 'alayhim ḥafīẓā); আপনার দায়িত্ব তো কেবল বার্তা পৌঁছে দেওয়া (ইল্লাল বালাগ - illa l-balāgh); আর আমরা যখন মানুষকে আমাদের পক্ষ হতে অনুগ্রহের স্বাদ আস্বাদন করাই তখন সে তাতে অহংকারে উল্লসিত হয় (ফারিহা বিহা - fariḥa bihā); কিন্তু তাদের নিজেদের কৃতকর্মের কারণে যদি কোনো বিপদ স্পর্শ করে, তবে মানুষ চরম অকৃতজ্ঞতায় লিপ্ত হয় (ফাইন্নাল ইনসানা কাফূর - fa-inna l-insāna kafūr)।",
    en: "But if they turn away in apathy, We have not dispatched you as a guardian over them; your sole mandate is clear communication of the message. And when We grant the human being a taste of mercy from Us, he rejoices boastfully in it; but if adversity strikes them on account of what their own hands have forwarded, behold, the human entity becomes stubbornly ungrateful.",
    core_bn: "স্বাধীন ইচ্ছাশক্তির প্রতি সম্মান এবং মানুষের মনস্তাত্ত্বিক দোদুল্যমানতা",
    core_en: "Freedom of conscience and psychological asymmetry between prosperity and adversity",
    meta_bn: "কাউকে জোরপূর্বক বিশ্বাস করানো রাসুলের দায়িত্ব নয়। সংকটে পড়লে অকৃতজ্ঞ হওয়া এবং স্বাচ্ছন্দ্যে অহংকারী হওয়া মানুষের সাধারণ মনস্তাত্ত্বিক দুর্বলতা।",
    meta_en: "Epistemic autonomy: non-coercive transmission of truth respects agentic free will. Human emotional volatility fluctuates between hubris during resource abundance and ingratitude during corrective friction.",
    lexicon: "حَفِيظًا (ḥafīẓan): guardian, keeper, monitor; الْبَلَاغُ (al-balāgh): conveyance, communication; فَرِحَ (fariḥa): rejoiced boastfully/arrogantly; كَفُورٌ (kafūr): intensely ungrateful, denier."
  },
  50: {
    bn: "অথবা তিনি তাদের ছেলে ও মেয়ে উভয় সন্তানই দান করেন (ইউযাওয়িজুহুম যুকরানাও ওয়া ইনাছা - yuzawwijuhum dhukrānan wa-ināthā); আর যাকে ইচ্ছা তিনি বন্ধ্যা ও সন্তানহীন করেন (ওয়া ইয়াজ'আলু মাই ইয়াশাউ 'আক্বীমা - wa-yaj'alu may yashā'u 'aqīmā); নিশ্চয় তিনি সর্বজ্ঞানী ও অসীম শক্তির অধিকারী (ইন্নাহূ 'আলীমুন ক্বাদীর - innahū 'alīmun qadīr)।",
    en: "Or He pairs them together, granting both male and female offspring; and He renders whomsoever He wills infertile. Indeed, He is Omniscient over biological processes and Omnipotent over all generative outcomes.",
    core_bn: "প্রজননবিজ্ঞান ও সন্তান নির্ধারণের জৈবিক নিয়ন্ত্রণ",
    core_en: "Reproductive biology: chromosomal gender determination and divine regulation of fertility",
    meta_bn: "মানুষের প্রজননপ্রক্রিয়া, এক্স-ওয়াই ক্রোমোজোমাল সংমিশ্রণ এবং গর্ভধারণ বা বন্ধ্যাত্ব সবই স্রষ্টার নির্ধারিত সূক্ষ্ম জৈবিক বিধানে পরিচালিত।",
    meta_en: "Genetic and reproductive endocrinology: gender pairing and fertility regulation operate under complex deterministic biological constraints governed by absolute generative authority.",
    lexicon: "يُزَوِّجُهُمْ (yuzawwijuhum): pairs them, grants them pairs of; ذُكْرَانًا وَإِنَاثًا: males and females; عَقِيمًا ('aqīm): sterile, infertile; عَلِيمٌ قَدِيرٌ: Omniscient, Omnipotent."
  },
  52: {
    bn: "আর এভাবেই আমরা আমাদের নির্দেশে আপনার প্রতি এক জীবনসঞ্চারী রুহ ও ঐশী নির্দেশনা ওয়াহি করেছি (আওহায়না ইলাইকা রূহান মিন আমরিনা - awḥaynā ilayka rūḥan min amrinā); আপনি তো পূর্বে জানতেন না কিতাব কী কিংবা ঈমান কী (মা কুন্তা তাদরী মাল কিতাবু ওয়ালাল ঈমান - mā kunta tadrī ma l-kitābu wa-la l-īmān); কিন্তু আমরা একে করেছি এক আলোকবর্তিকা (জা'আলনাহু নূরান - ja'alnāhu nūran), যার মাধ্যমে আমাদের বান্দাদের মধ্য থেকে যাকে ইচ্ছা আমরা সঠিক পথপ্রদর্শন করি; আর নিশ্চয় আপনি মানুষকে সরল-সঠিক ও ভারসাম্যপূর্ণ রাজপথের দিকে পরিচালিত করছেন (সিরাতিম মুস্তাক্বীম - ṣirāṭin mustaqīm)।",
    en: "And thus have We communicated unto you a life-giving spiritual consciousness from Our sovereign command via revelation. You did not previously comprehend what the Scripture was, nor what systemic faith was; but We rendered this revelation a penetrating radiant light whereby We guide whomever We will among Our servants. And indeed, you guide humanity unto a balanced, rectilinear trajectory—",
    core_bn: "ওহির জীবনসঞ্চারী শক্তি ও হেদায়াতের আলোকবর্তিকা",
    core_en: "Revelation as vitalizing spiritual consciousness (Ruh) and illuminating heuristic guiding to rectilinear balance",
    meta_bn: "কুরআন কেবল কোনো লিখিত বিধান নয়, বরং তা মানবচেতনাকে উজ্জীবিত করার প্রাণস্পন্দন (রূহ) এবং আত্মিক আঁধার দূর করার পরম আলো।",
    meta_en: "Epistemic infusion: revelation functions as ontological activation (Ruh) transforming cognitive baseline and illuminating the optimal ethical vector.",
    lexicon: "رُوحًا مِنْ أَمْرِنَا (rūḥan min amrinā): a life-giving spirit/vitality from Our command; نُورًا (nūran): radiant light, epistemic illumination; صِرَاطٍ مُّسْتَقِيمٍ (ṣirāṭin mustaqīm): straight, balanced, rectilinear trajectory."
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

// Clean any bracket remnants across all ayahs in Surah 42
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 42.`);

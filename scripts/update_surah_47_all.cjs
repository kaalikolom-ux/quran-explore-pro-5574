const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/47.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  2: {
    bn: "আর যারা আন্তরিক বিশ্বাস স্থাপন করেছে, গঠনমূলক সৎকর্ম সম্পাদন করেছে (ওয়া 'আমিলুস সালিহাত - wa-'amilu ṣ-ṣāliḥāt) এবং মুহাম্মাদের প্রতি যা অবতীর্ণ হয়েছে তাতে বিশ্বাস এনেছে (ওয়া আমানূ বিমা নুযযিলা 'আলা মুহাম্মাদ - wa-āmanū bimā nuzzila 'alā muḥammad)—আর তা তাদের প্রতিপালকের পক্ষ হতে প্রেরিত অকাট্য সত্য (ওয়াহুওয়াল হাক্কু মির রাব্বিহিম - wa-huwa l-ḥaqqu mir-rabbihim)—তিনি তাদের সমস্ত পাপ ও বিচ্যুতি দূরীভূত করে দেবেন (কাফফারা 'আনহুম সায়্যি'আতিহিম - kaffara 'anhum sayyi'ātihim) এবং তাদের সার্বিক মানসিক ও সামাজিক অবস্থাকে উৎকৃষ্ট ও ভারসাম্যপূর্ণ করে দেবেন (ওয়া আসলাহা বা-লাহুম - wa-aṣlaḥa bālahum)।",
    en: "Whereas those who integrate authentic conviction, execute constructive system-building works, and place trust in that which has been revealed unto Muhammad—for it is the foundational truth from their Sustainer—He will expunge their negative entropy from them and comprehensively optimize their existential and societal state.",
    core_bn: "সত্যবাণীতে বিশ্বাস, পাপের মোচন ও অবস্থার সার্বিক সংস্কার",
    core_en: "Systemic optimization of human state (Aslaha Balahum) through conviction and constructive action",
    meta_bn: "সত্যের সাথে মানসিক ও আচরণগত সংযোগ ঘটলে মানুষের ব্যক্তিগত হতাশা কেটে যায় এবং অভ্যন্তরীণ ও সামাজিক ভারসাম্য ফিরে আসে।",
    meta_en: "Psychological and social homeostasis: faith fused with constructive action resolves cognitive dissonance and repairs behavioral matrices (Aslaha Balahum).",
    lexicon: "كَفَّرَ عَنْهُمْ سَيِّئَاتِهِمْ: effaced/expunged their sins; أَصْلَحَ بَالَهُمْ (aṣlaḥa bālahum): reformed/optimized their internal condition and state."
  },
  5: {
    bn: "তিনি তাদেরকে সঠিক ও সত্যের রাজপথে পরিচালিত করবেন (সাইয়াহদীহিম - sayahdīhim) এবং তাদের সার্বিক মানসিক ও পারিপার্শ্বিক অবস্থাকে উৎকৃষ্ট ও সুবিন্যস্ত করবেন (ওয়া ইউসলিহু বা-লাহুম - wa-yuṣliḥu bālahum);",
    en: "He will guide them along the optimal rectilinear path and continuously reform and optimize their systemic condition;",
    core_bn: "সঠিক পথপ্রদর্শন ও অবস্থার সার্বক্ষণিক সংস্কার",
    core_en: "Dynamic guidance along rectilinear vectors and internal systemic rehabilitation",
    meta_bn: "আল্লাহর পথে ত্যাগ স্বীকারকারীদের হৃদয়কে প্রশান্তি দেওয়া হয় এবং তাদের জীবনকে নতুন সার্থকতা ও ভারসাম্যে রূপান্তর করা হয়।",
    meta_en: "Continuous positive feedback: divine guidance provides real-time state correction and psychological resilience (Yuslihu Balahum).",
    lexicon: "سَيَهْدِيهِمْ (sayahdīhim): He will guide them; يُصْلِحُ بَالَهُمْ (yuṣliḥu bālahum): He optimizes their state/condition."
  },
  8: {
    bn: "আর যারা সত্যকে অস্বীকার করে প্রত্যাখ্যান করেছে (ওয়াল্লাযীনা কাফারূ - wal-ladhīna kafarū), তাদের জন্য রয়েছে চরম বিপর্যয় ও অবক্ষয় (ফাতা'সাল লাহুম - fa-ta'sal lahum), এবং তিনি তাদের সমস্ত কর্ম ও প্রচেষ্টাকে সম্পূর্ণ বিনষ্ট ও নিষ্ফল করে দেবেন (ওয়া আদ়াল্লা আ'মালাহুম - wa-aḍalla a'mālahum)।",
    en: "But as for those who enact cognitive denial and systemic defiance—misery and devastation shall be their lot, and He will render their operational endeavors completely futile and wasted.",
    core_bn: "অস্বীকারকারীদের কর্মের অসারতা ও বিপর্যয়",
    core_en: "Entropic collapse and total annulment of destructive operational endeavors",
    meta_bn: "যে কর্মের পেছনে সত্যনিষ্ঠ ভিত্তি নেই, তা যতই বাহ্যত বড় মনে হোক না কেন, মহাজাগতিক হিসাবে তার কোনো স্থায়ী মূল্য থাকে না।",
    meta_en: "Thermodynamic dissipation: endeavors untethered from fundamental truth suffer absolute dissipation (Adalla A'malahum), yielding zero residual value.",
    lexicon: "فَتَعْسًا لَّهُمْ (fa-ta'sal lahum): ruin, fall, degradation unto them; أَضَلَّ أَعْمَالَهُمْ: rendered their deeds astray/wasted."
  },
  13: {
    bn: "আর আপনার মাতৃভূমি মক্কার সেই জনপদ যা আপনাকে বহিষ্কার করেছে তার চেয়েও বহু গুণ অধিক সামরিক ও অর্থনৈতিক শক্তিসম্পন্ন কত জনপদকে আমরা সমূলে ধ্বংস করে দিয়েছি (আহলাকনাহুম - ahlaknāhum); অতঃপর তাদেরকে সাহায্য করার মতো কোনো সহায়তাকারী ছিল না (ফালা নাসিরা লাহুম - fa-lā nāṣira lahum)!",
    en: "And how many a civilization vastly superior in strength to your native city which drove you out did We completely eradicate, and they found zero auxiliary protectors to assist them!",
    core_bn: "অহংকারী পরাশক্তিদের ঐতিহাসিক পতন ও নিঃসহায়তা",
    core_en: "Historical annihilation of geopolitically superior civilizations lacking moral equilibrium",
    meta_bn: "অত্যাচারী সমাজ যতই বিত্ত ও শক্তিতে বলীয়ান হোক, নৈতিক অবক্ষয়ের মুখে কোনো মিত্রশক্তি তাদের অনিবার্য পতন রুখতে পারে না।",
    meta_en: "Geopolitical fragility: sheer physical kinetic superiority cannot insulate corrupt regimes from deterministic civilizational collapse.",
    lexicon: "أَشَدُّ قُوَّةً (ashaddu quwwatan): mightier in power/strength; أَهْلَكْنَاهُمْ (ahlaknāhum): We destroyed/eradicated them; فَلَا نَاصِرَ لَهُمْ: so there was no helper for them."
  },
  14: {
    bn: "যে ব্যক্তি তার প্রতিপালকের পক্ষ হতে আগত সুস্পষ্ট বৈজ্ঞানিক প্রমাণের ওপর প্রতিষ্ঠিত (আফামান কানা 'আলা বাইয়িনাতিম মির রাব্বিহী - afaman kāna 'alā bayyinatim mir-rabbihī), সে কি তার মতো হতে পারে যার কাছে তার মন্দ ও ধ্বংসাত্মক কাজগুলোকে সুশোভিত করে দেখানো হয়েছে (যুইয়্যিনা লাহূ সূ'উ 'আমালিহী - zuyyina lahū sū'u 'amalihī) এবং যারা কেবল নিজেদের অন্ধ খেয়ালখুশির দাসত্ব করছে (ওয়াত্তাবা'ঊ আহওয়া'আহুম - wattaba'ū ahwā'ahum)?",
    en: "Is the entity who stands grounded upon verified empirical proof from his Sustainer comparable to the one whose destructive infractions are deceptively beautified in his perception, and who follows nothing but his own capricious impulses?",
    core_bn: "প্রমাণভিত্তিক প্রজ্ঞা বনাম আত্মপ্রবঞ্চনা ও খেয়ালখুশির বিভ্রান্তি",
    core_en: "Epistemic divergence: grounding upon verified evidence versus living in embellished self-delusion",
    meta_bn: "জ্ঞান ও প্রমাণের ওপর দাঁড়ানো মানুষ এবং নিজের অহং ও প্রবৃত্তির দাসত্বে নিমজ্জিত মানুষের মনোজগৎ ও কর্মফল কখনো সমতুল্য হতে পারে না।",
    meta_en: "Cognitive baseline comparison: agents operating upon empirical proof (Bayyinah) diverge fundamentally from those suffering subjective confirmation bias (Zuyyina lahu).",
    lexicon: "عَلَىٰ بَيِّنَةٍ (alā bayyinah): upon clear proof/evidence; زُيِّنَ لَهُ: adorned/beautified for him; أَهْوَاءَهُم (ahwā'ahum): their capricious desires."
  },
  18: {
    bn: "তারা কি কেবল এই অপেক্ষাতেই রয়েছে যে মহাপ্রলয়ের আগমনী মুহূর্ত তাদের ওপর অকস্মাৎ আঘাত হানুক (আন তা'তিয়াহুম বাগতাতান - an ta'tiyahum baghtatan)? নিশ্চয় তার প্রাথমিক লক্ষণসমূহ ইতিপূর্বেই এসে গেছে (ফাক্বাদ জা-আ আশরাতুহা - faqad jā'a ashrāṭuhā); অতএব সেই চূড়ান্ত ক্ষণ যখন তাদের সম্মুখে উপস্থিত হবে, তখন তাদের উপদেশ গ্রহণ কীভাবে ফলপ্রসূ হতে পারে (ফা-আন্না লাহুম ইযা জা'আতহুম যিকরাহুম - fa-annā lahum idhā jā'athum dhikrāhum)?",
    en: "Do they await anything other than that the Final Cosmic Hour should strike them abruptly? Its preliminary physical markers and indicators have already arrived! When it actually descends upon them, how then can their awakening and remorse avail them?",
    core_bn: "মহাপ্রলয়ের পূর্বলক্ষণ ও আকস্মিক সমাপ্তি",
    core_en: "Emergence of preliminary systemic phase indicators (Ashrat) preceding the sudden cosmic terminal event",
    meta_bn: "মহাবিশ্বের বয়স বৃদ্ধি ও সামাজিক অবক্ষয়ের প্রাথমিক আলামতগুলো দৃশ্যমান; সিস্টেম যখন চূড়ান্ত কলাপ্সে যাবে তখন আর নতুন করে সতর্ক হওয়ার সময় থাকবে না।",
    meta_en: "Entropy progression: macrocosmic and socio-behavioral entropy markers (Ashratuha) signal the deterministic convergence toward the terminal singularity.",
    lexicon: "بَغْتَةً (baghtatan): suddenly, abruptly; أَشْرَاطُهَا (ashrāṭuhā): its signs, preliminary precursors; ذِكْرَاهُمْ (dhikrāhum): their remembrance/admonition."
  },
  20: {
    bn: "আর যারা বিশ্বাসী তারা বলে: 'একটি নতুন সুরা কেন অবতীর্ণ করা হলো না (লাওলা নুযযিলাত সূরাহ - lawlā nuzzilat sūrah)?' অতঃপর যখন একটি দ্ব্যর্থহীন সুস্পষ্ট সুরা অবতীর্ণ করা হয় (সূরাতুম মুহকামাহ - sūratum muḥkamah) এবং তাতে সশস্ত্র আত্মরক্ষা ও সংগ্রামের সুস্পষ্ট নির্দেশ আসে (ক্বিতাল - qitāl), তখন যাদের অন্তরে কপটতার ব্যাধি রয়েছে (ফী ক্বুলূবিহিম মারাদুন - fī qulūbihim maraḍ) আপনি তাদেরকে দেখবেন মৃত্যুর ভীতিতে মূর্চ্ছাগত ব্যক্তির মতো আপনার দিকে তাকিয়ে আছে (নাজ়ারাল মাগশিয়্যি 'আলাইহি মিনাল মাওত - naẓara l-maghshiyyi 'alayhi mina l-mawt); অতএব তাদের জন্য ধ্বংসই উপযুক্ত প্রতিফল (ফা-আওলা লাহুম - fa-awlā lahum)!",
    en: "The believers ask: 'Why has a new chapter not been transmitted?' Yet when an unambiguous, legally binding chapter is revealed wherein defensive martial struggle is explicitly decreed, you behold those with chronic psychological disease in their hearts gazing at you with the paralyzed stare of someone overwhelmed by the swoon of death; destruction is far more fitting for them!",
    core_bn: "কপটতার মুখোশ উন্মোচন ও আত্মরক্ষার চূড়ান্ত পরীক্ষায় ভীরুতা",
    core_en: "Unmasking psychological pathology: cowardly paralysis when confronted with mandatory defensive mobilization",
    meta_bn: "মুখে বড় বড় কথা বলা সহজ, কিন্তু যখন সত্য ও ন্যায়ের প্রতিরক্ষায় জীবন ও সম্পদ বাজি রাখার পরীক্ষা আসে, তখন মুনাফিকদের মনের দুর্বলতা প্রকাশ হয়ে পড়ে।",
    meta_en: "Behavioral stress testing: decisive unambiguous mandates (Suratun Muhkamah) dissolve superficial rhetoric, exposing deep neurotic panic (Marad) in uncommitted agents.",
    lexicon: "سُورَةٌ مُّحْكَمَةٌ (sūratum muḥkamah): a decisive, unambiguous chapter; فِي قُلُوبِهِم مَّرَضٌ: in whose hearts is a disease/pathology; ٱلْمَغْشِيِّ عَلَيْهِ مِنَ ٱلْمَوْتِ: one fainting/swooning from death."
  },
  22: {
    bn: "অতএব তোমরা কি এমন চরিত্রের লোক যে ক্ষমতা পেলে পৃথিবীতে বিপর্যয় ও নৈরাজ্য সৃষ্টি করবে (আন তুফসিদূ ফিল আরদ় - an tufsidū fil-arḍ) এবং নিজেদের পারস্পরিক আত্মীয়তার রক্তের বন্ধন ছিন্নভিন্ন করে দেবে (ওয়া তুক্বাত্তি'ঊ আরহামাকুম - wa-tuqaṭṭi'ū arḥāmakum)?",
    en: "Would you perhaps, if you assumed sociopolitical authority, initiate systemic corruption across the earth and rupture your vital kinship matrices?",
    core_bn: "ক্ষমতার অপব্যবহার, সামাজিক বিপর্যয় ও আত্মীয়তার বন্ধন ধ্বংসের বিরুদ্ধে হুঁশিয়ারি",
    core_en: "Pathology of unchecked power: generating socio-ecological corruption and fracturing familial bonds",
    meta_bn: "নীতিহীন মানুষ ক্ষমতায় বসলে রাষ্ট্র ও সমাজে জুলুম কায়েম করে এবং রক্তের সম্পর্ককে নিজ স্বার্থে জলাঞ্জলি দেয়; কুরআন এই সামাজিক অবক্ষয়ের বিরুদ্ধে তীব্র হুঁশিয়ারি উচ্চারণ করে।",
    meta_en: "Sociological degeneration under rogue power: authoritarian control lacking moral grounding inevitably produces ecological corruption (Fasad) and relational fracture (Taqti' al-Arham).",
    lexicon: "تُفْسِدُوا فِي الْأَرْضِ (tufsidū fil-arḍ): generate corruption/chaos on earth; تُقَطِّعُوا أَرْحَامَكُمْ: sever your kinship/womb ties."
  },
  24: {
    bn: "তবে কি তারা কুরআনের বক্তব্য নিয়ে গভীর গবেষণা ও অনুধাবন করে না (আফালা ইয়াতাদাব্বারূনাল কুর'আন - afalā yatadabbarūna l-qur'ān), নাকি তাদের হৃদয় ও মননশীলতার ওপর দুর্ভেদ্য তালা ঝুলিয়ে দেওয়া হয়েছে (আম 'আলা ক্বুলূবিন আক্বফালুহা - am 'alā qulūbin aqfāluhā)?",
    en: "Do they not, then, contemplate with deep analytical reflection upon this Qur'an, or are there impenetrable cognitive locks encasing their hearts?",
    core_bn: "কুরআনে গভীর গবেষণা (তাদাব্বুর) এবং বুদ্ধিবৃত্তিক তালা ভাঙার বৈপ্লবিক আহ্বান",
    core_en: "Tadabbur: rigorous analytical contemplation versus cognitive ossification and dogmatic lock-in",
    meta_bn: "কুরআনের মূল নির্দেশ হলো অন্ধ বিশ্বাস নয় বরং গভীর বিশ্লেষণ (তাদাব্বুর); যে জাতি চিন্তা করা বন্ধ করে দেয় তাদের মনোজগতে অন্ধ কুসংস্কারের তালা পড়ে যায়।",
    meta_en: "Epistemic methodology of Tadabbur: the imperative for deep, structural, analytical processing of text; cognitive dogmatism operates as an algorithmic dead-bolt (Aqfal) preventing enlightenment.",
    lexicon: "أَفَلَا يَتَدَبَّرُونَ (afalā yatadabbarūn): do they not deeply contemplate/analyze; قُلُوبٍ أَقْفَالُهَا (qulūbin aqfāluhā): hearts upon which are their locks."
  },
  25: {
    bn: "নিশ্চয় যাদের কাছে সত্যের সরল পথ সুস্পষ্টভাবে প্রকাশিত হওয়ার পরও তারা উল্টো পায়ে পশ্চাদপসরণ করেছে (ইরতাদ্দূ 'আলা আদবারিহিম - irtaddū 'alā adbārihim), শয়তান তাদের অপকর্মকে তাদের দৃষ্টিতে আকর্ষণীয় করে উপস্থাপন করেছে (আশ-শায়তানু সাউওয়ালা লাহুম - ash-shayṭānu sawwala lahum) এবং তাদেরকে অলীক মিথ্যামোহে নিমজ্জিত রেখেছে (ওয়া আমলা লাহুম - wa-amlā lahum)।",
    en: "Indeed, those who defected backward into denial after systemic guidance had become radiantly clear unto them—Satan seductively embellished their illusions and prolonged deceptive expectations within their consciousness.",
    core_bn: "স্পষ্ট সত্যের পর পৃষ্ঠপ্রদর্শন ও শয়তানের মনস্তাত্ত্বিক ফাঁদ",
    core_en: "Psychological apostasy: willful regression into denial driven by satanic delusion and prolonged false hope",
    meta_bn: "সত্যকে চিনেও স্বার্থের লোভে পিছু হটা আত্মপ্রবঞ্চনা; শয়তান মানুষকে মিথ্যা আশার জালে আটকে রেখে ধ্বংসের মুখে ঠেলে দেয়।",
    meta_en: "Cognitive regression: post-revelatory apostasy occurs through deceptive psychological rationalization (Sawwala) and artificial inflation of temporal timelines (Amla lahum).",
    lexicon: "ارْتَدُّوا عَلَىٰ أَدْبَارِهِم (irtaddū 'alā adbārihim): turned back on their heels, defected; سَوَّلَ لَهُمْ (sawwala lahum): enticed, embellished for them; أَمْلَىٰ لَهُمْ: prolonged false hope for them."
  },
  31: {
    bn: "আর আমরা অবশ্যই তোমাদেরকে সার্বিকভাবে পরীক্ষা ও অডিট করব (ওয়া লানাবলুওয়ান্নাকুম - wa-lanabluwannakum), যতক্ষণ না আমরা তোমাদের মধ্য থেকে সত্যের জন্য সংগ্রামকারী মুজাহিদদের (আল-মুজাহিদীনা মিনকুম - al-mujāhidīna minkum) এবং অবিচল ধৈর্যশীলদেরকে সুস্পষ্টভাবে চিহ্নিত করি (ওয়াস সাবিরীন - waṣ-ṣābirīn), এবং আমরা তোমাদের প্রকৃত কর্মকাণ্ড ও রেকর্ডের সত্যতা যাচাই করে প্রকাশ করব (ওয়া নাবলুওয়া আখবারাকুম - wa-nabluwa akhbārakum)।",
    en: "And We shall definitively subject you to rigorous testing and evaluation until We publicly distinguish the tireless striving system-builders among you and those who maintain steadfast endurance, and We shall thoroughly audit your operational performance and records.",
    core_bn: "সংগ্রাম ও ধৈর্যের বাস্তব পরীক্ষা এবং কর্মের নিখুঁত অডিট",
    core_en: "Rigorous behavioral stress-testing to differentiate dynamic strivers and audit operational performance",
    meta_bn: "মৌখিক দাবিতে মুমিন হওয়া যায় না; সংগ্রাম ও ত্যাগ স্বীকারের অগ্নিপরীক্ষার মাধ্যমেই মানুষের আসল চরিত্র ও যোগ্যতা প্রকাশিত হয়।",
    meta_en: "Empirical stress-testing of human capital: systemic stress (Nabluwannakum) separates authentic high-resilience contributors (Mujahidin, Sabirin) from hypocritical operational defects.",
    lexicon: "وَلَنَبْلُوَنَّكُمْ (wa-lanabluwannakum): We will surely test/audit you; الْمُجَاهِدِينَ (al-mujāhidīn): those who strive vigorously; الصَّابِرِينَ: the patient/steadfast; نَبْلُوَ أَخْبَارَكُمْ: audit/evaluate your records and affairs."
  },
  37: {
    bn: "তিনি যদি তোমাদের কাছে তোমাদের সমস্ত সম্পদ চেয়ে বসতেন এবং তোমাদের ওপর প্রচণ্ড চাপ সৃষ্টি করতেন, তবে তোমরা চরম কৃপণতা প্রদর্শন করতে (তাবখালূ - tabkhalū), এবং তা তোমাদের অন্তরের গভীর বিদ্বেষ ও অনীহাকে প্রকাশ করে দিত (ওয়া ইউখরিজ আদগানাকুম - wa-yukhrij aḍghānakum)।",
    en: "If He were to demand your resources from you and press you relentlessly, you would act with intense stinginess, and He would unmask your deep-seated internal resentment.",
    core_bn: "মানুষের মজ্জাগত কৃপণতা ও সম্পদের প্রতি মোহ",
    core_en: "Human psychological limit: uncovering latent greed and hidden resentment under intense resource demands",
    meta_bn: "আল্লাহ মানুষের ওপর এমন কোনো বোঝা চাপান না যা সে সহ্য করতে পারে না; তিনি সামান্য অনুদান চান, অথচ মানুষ সেইটুকু দিতেও কৃপণতা করে।",
    meta_en: "Thermodynamic resource attachment: extreme extraction pressure on mortal assets exposes latent psychological resentment (Adghanakum), revealing underlying cognitive flaws.",
    lexicon: "فَيُحْفِكُمْ (fayuḥfikum): and presses you relentlessly; تَبْخَلُوا (tabkhalū): you show stinginess; يُخْرِجْ أَضْغَانَكُمْ (yukhrij aḍghānakum): exposes your deep-seated resentments/ill-feelings."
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

// Clean any bracket remnants across all ayahs in Surah 47
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 47.`);

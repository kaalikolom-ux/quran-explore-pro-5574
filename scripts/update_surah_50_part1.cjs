const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/50.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  4: {
    bn: "মৃত্তিকা তাদের জৈবদেহের কতটুকু ক্ষয় ও গ্রাস করে তা আমাদের সুস্পষ্টভাবে জানা রয়েছে (ক্বাদ 'আলিমনা মা তানকুসুল আরদ়ু মিনহুম - qad 'alimnā mā tanquṣu l-arḍu minhum); আর আমাদের কাছে রয়েছে এক সার্বিক ডাটা সংরক্ষক মহাগ্রন্থ (ওয়া 'ইনদানা কিতাবুন হাফীজ় - wa-'indanā kitābun ḥafīẓ)।",
    en: "We certainly know what fraction of their biological organic residue the earth decomposes and diminishes, and in Our presence is an infallible master record ledger preserving all thermodynamic and genetic data.",
    core_bn: "জৈবদেহের পচন ও তথ্যের পরম সংরক্ষণশীলতা",
    core_en: "Conservation of decomposing biological matter and quantum data preservation (Kitabun Hafiz)",
    meta_bn: "মানুষ মৃত্যুর পর মাটিতে মিশে ধূলিকণায় পরিণত হলেও তার পরমাণু বা মৌলিক তথ্য হারিয়ে যায় না; মহাজাগতিক সংরক্ষণাগারে প্রতিটি কণার ডাটা সংরক্ষিত থাকে।",
    meta_en: "Quantum and biochemical conservation: physical decomposition (Tanqusu al-Ard) does not destroy information; every atom is cataloged in the divine registry (Kitabun Hafiz).",
    lexicon: "مَا تَنقُصُ الْأَرْضُ مِنْهُمْ: what the earth diminishes/consumes of them; كِتَابٌ حَفِيظٌ (kitābun ḥafīẓ): an infallible, all-preserving ledger/database."
  },
  5: {
    bn: "বরং তাদের কাছে যখন পরম সত্যের অকাট্য প্রমাণ উপস্থিত হলো তখন তারা তা সরাসরি অস্বীকার করল (বাল কাযযাবূ বিল হাক্বক্বি লাম্মা জা-আহুম - bal kadhdhabū bil-ḥaqqi lammā jā'ahum); ফলে তারা এক চরম বিভ্রান্তিকর ও অস্থির মানসিক ঘূর্ণাবর্তে নিমজ্জিত রয়েছে (ফাহুম ফী আমরি ম্মারীজ - fa-hum fī amrim marīj)।",
    en: "Rather, they rejected the foundational truth when it reached them; hence they wander in a state of chaotic cognitive confusion and psychological turbulence.",
    core_bn: "সত্যের প্রত্যাখ্যান ও মনস্তাত্ত্বিক বিশৃঙ্খলা (আমরে মারীজ)",
    core_en: "Psychological turbulence: rejection of foundational truth resulting in chaotic cognitive dissonance (Amrim Marij)",
    meta_bn: "সত্যকে অস্বীকার করলে মানব মন কখনোই স্থিরতা পায় না; অবচেতন অপরাধবোধ ও অসঙ্গতি মানুষকে চিরস্থায়ী মানসিক অস্থিরতায় আটকে রাখে।",
    meta_en: "Cognitive entropy: rejecting axiomatic truth induces chaotic cognitive state instability (Amrim Marij), shattering psychological equilibrium.",
    lexicon: "بَلْ كَذَّبُوا بِالْحَقِّ: nay, they denied the truth; فِي أَمْرٍ مَّرِيجٍ (fī amrim marīj): in a state of chaotic, disordered confusion."
  },
  7: {
    bn: "আর এই ভূখণ্ড—আমরা তাকে সুদূরপ্রসারী ও সুবিস্তৃত করেছি (ওয়াল আরদ়া মাদাদনাহা - wal-arḍa madadnāhā), এবং এতে ভারসাম্য রক্ষাকারী সুদৃঢ় পর্বতমালা স্থাপন করেছি (ওয়া আলক্বায়না ফীহা রাওয়াসিয়া - wa-alqaynā fīhā rawāsiya), আর এতে উদ্গত করেছি দৃষ্টিনন্দন ও আনন্দদায়ক বিচিত্র উদ্ভিদরাজি (ওয়া আমবাতনা ফীহা মিন কুল্লি যাওজিম বাহীজ - wa-ambatnā fīhā min kulli zawjim bahīj);",
    en: "And the terrestrial earth—We expanded its continental plates, anchored upon it stabilized mountain ranges to preserve isostatic equilibrium, and caused to germinate therein every variety of splendid, symbiotic botanical flora;",
    core_bn: "প্লেট টেকটনিক্স, পর্বতের ভারসাম্য ও উদ্ভিদজগতের জোড়া নীতি",
    core_en: "Geophysical expansion, isostatic crustal stabilization through mountain roots, and diverse botanical reproduction",
    meta_bn: "পৃথিবীর মহাদেশীয় প্রসারণ, পর্বতের মাধ্যমে ভূত্বকের ভারসাম্য (রাওয়াসি) এবং উদ্ভিদের পরাগায়ন ও দ্বৈত জোড়া ব্যবস্থা (যাওজিম বাহীজ) প্রকৃতির নিখুঁত প্রকৌশলের স্বাক্ষর।",
    meta_en: "Geophysical and ecological balance: tectonic crustal expansion (Madadnaha) buffered by deep-rooted orogenic lithospheric anchors (Rawasiya), sustaining diverse botanical taxonomy (Zawjim Bahij)."
    ,lexicon: "مَدَدْنَاهَا (madadnāhā): We expanded/stretched it; رَوَاسِيَ (rawāsiya): firm mountain stabilizers/anchors; زَوْجٍ بَهِيجٍ (zawjim bahīj): splendid, beautiful pair/variety."
  },
  10: {
    bn: "এবং সুবিশাল আকাশচুম্বী খেজুর বৃক্ষসমূহ (ওয়ান্নাখলা বাসিক্বাতিন - wan-nakhla bāsiqāt), যাতে রয়েছে স্তরে স্তরে সুবিন্যস্ত ফলগুচ্ছ (লাহা তাল'উন নাদ়ীদ - lahā ṭal'un naḍīd);",
    en: "And towering date-palms bearing fruit clusters meticulously arranged in dense, sequential layers—",
    core_bn: "খেজুর গাছের উচ্চতা ও স্তরে স্তরে সাজানো ফলগুচ্ছের উদ্ভিদবিজ্ঞান",
    core_en: "Botanical geometry: towering date-palms and densely clustered hierarchical inflorescence",
    meta_bn: "উদ্ভিদের নিখুঁত জ্যামিতিক বিন্যাস ও পুষ্টির স্তরায়ন কোনো অন্ধ প্রাকৃতিক বিবর্তন নয়, বরং এক পরম বিজ্ঞানীর নিখুঁত শিল্পকর্ম।",
    meta_en: "Morphological and structural optimization: vertical growth architecture (Basiqat) supporting dense structural cluster geometry (Tal'un Nadid) maximizes photosynthetic and reproductive yields.",
    lexicon: "بَاسِقَاتٍ (bāsiqāt): towering, tall, lofty; طَلْعٌ نَّضِيدٌ (ṭal'un naḍīd): fruit clusters layered, closely arranged in order."
  },
  11: {
    bn: "আমাদের বান্দাদের জীবনধারণের পুষ্টিকর খাদ্য ও জীবিকাস্বরূপ (রিযক্বাল লিল'ইবাদ - rizqal lil-'ibād); আর আমরা এই বৃষ্টির পানি দ্বারা শুষ্ক ও মৃত ভূমিকে পুনরুজ্জীবিত করি (ওয়া আহয়ায়না বিহী বালদাতাম মাইতা - wa-aḥyaynā bihī baldatam maytā); ঠিক এভাবেই ঘটবে মানুষের পুনরুত্থানের নির্গমন (কাযালিকাল খুরূজ - kadhālika l-khurūj)।",
    en: "As calibrated nutritional sustenance for the conscious servants; and We revitalize thereby the lifeless, desiccated terrain. Precisely in such a biological manner shall be the resurrection emergence from the earth.",
    core_bn: "বৃষ্টির মাধ্যমে ভূপ্রকৃতির পুনর্জীবন এবং পুনরুত্থানের জৈবিক সাদৃশ্য",
    core_en: "Hydrological bio-revitalization as empirical proof and exact template for resurrection emergence (al-Khuruj)",
    meta_bn: "শুষ্ক মাটিতে বীজ যেমন পানির স্পর্শ পেয়ে হঠাৎ অঙ্কুরিত হয়ে উঠে দাঁড়ায়, ঠিক তেমনিভাবে পরকালে মানুষের পুনরুত্থান ঘটবে—কুরআন একে প্রাকৃতিক ও বৈজ্ঞানিক নিয়মের বাস্তব দৃষ্টান্ত হিসেবে উপস্থাপন করেছে।",
    meta_en: "Empirical biological analog: dormant seeds reanimating upon rehydration establish the verifiable biological plausibility and mechanism of human resurrection emergence (al-Khuruj).",
    lexicon: "رِّزْقًا لِّلْعِبَادِ: sustenance for the servants; بَلْدَةً مَّيْتًا: a dead/lifeless land; كَذَٰلِكَ الْخُرُوجُ: thus is the emergence/resurrection."
  },
  12: {
    bn: "এদের পূর্বেও সত্যকে প্রত্যাখ্যান করেছিল নূহের সম্প্রদায়, আর-রাসের অধিবাসী এবং সামূদ জাতি (কাযযাবাত ক্বাবলাহুম ক্বাওমু নূহিও ওয়া আসহাবুর্ রাস্সি ওয়া ছামূদ - kadhdhabat qablahum qawmu nūḥiw wa-aṣḥābu r-rassi wa-thamūd),",
    en: "Before them, the people of Noah, the inhabitants of Ar-Rass, and the civilization of Thamud rejected the truth in persistent denial,",
    core_bn: "অতীতের অবাধ্য জাতিসমূহের ঐতিহাসিক অস্বীকারের ধারাবাহিকতা",
    core_en: "Historical precedents of civilizational denial: Noah, Ar-Rass, and Thamud",
    meta_bn: "ইতিহাস প্রমাণ করে যে উদ্ধত জাতিগুলো সত্যের বাণীকে প্রত্যাখ্যান করে নিজেদের অবধারিত পতন ডেকে এনেছিল।",
    meta_en: "Historiographical audit: chronological documentation of early civilizational failures warning against cognitive entrenchment.",
    lexicon: "أَصْحَابُ الرَّسِّ (aṣḥābu r-rass): dwellers of the well/trench; ثَمُودُ (thamūd): the ancient Thamud civilization."
  },
  13: {
    bn: "এবং 'আদ জাতি, ফেরাউন ও লূতের সম্প্রদায় (ওয়া 'আদুও ওয়া ফির'আউনু ওয়া ইখওয়ানু লূত - wa-'āduw wa-fir'awnu wa-ikhwānu lūṭ),",
    en: "And the empire of Aad, Pharaoh, and the brethren of Lot,",
    core_bn: "আদ, ফেরাউন ও লূত সম্প্রদায়ের ঐতিহাসিক দৃষ্টান্ত",
    core_en: "Archetypal historical instances of sociopolitical and moral corruption",
    meta_bn: "পরাক্রমশালী সাম্রাজ্যগুলো নৈতিক পতনের কারণে ইতিহাসের পাতায় বিলীন হয়ে গেছে।",
    meta_en: "Institutional fragility: military dominance (Pharaoh) and tribal prowess ('Aad) collapse under severe moral entropy.",
    lexicon: "إِخْوَانُ لُوطٍ: the brethren/kinsfolk of Lot."
  },
  14: {
    bn: "এবং ঘন বনাঞ্চলের অধিবাসী আইকাবাসী ও তুব্বা'র পরাক্রমশালী জাতি (ওয়া আসহাবুল আইকাতি ওয়া ক্বাওমু তুব্বা' - wa-aṣḥābu l-aykati wa-qawmu tubba'); তাদের প্রত্যেকেই রাসুলদের মিথ্যা সাব্যস্ত করেছিল, ফলে আমার সতর্কীকৃত শাস্তির বিধান তাদের ওপর অনিবার্যভাবে বাস্তবায়িত হলো (ফাহাক্বক্বা ওয়া'ঈদ - fa-ḥaqqa wa'īd)।",
    en: "And the dwellers of the lush woodland (Ayka), and the people of Tubba. Every single one of them repudiated the messengers, so My deterministic retribution was justly and inevitably executed upon them.",
    core_bn: "ঐশী শাস্তির অলঙ্ঘনীয় বাস্তবতা ও সত্য অস্বীকারের পরিণতি",
    core_en: "Universal deterministic convergence: the execution of warned retribution across disparate cultures",
    meta_bn: "যতই অর্থনৈতিক সমৃদ্ধি বা প্রাকৃতিক প্রাচুর্য থাকুক না কেন, সত্য অস্বীকারের প্রাকৃতিক বিচার কাউকে ক্ষমা করে না।",
    meta_en: "Invariant metaphysical law: diverse geographic biospheres (woodlands to empires) suffer identical systemic termination upon violating core ethical constraints.",
    lexicon: "أَصْحَابُ الْأَيْكَةِ (aṣḥābu l-aykah): companions of the thicket/woodland; فَحَقَّ وَعِيدِ (fa-ḥaqqa wa'īd): so My warning/threat became due/fulfilled."
  },
  15: {
    bn: "আমরা কি তবে প্রথম সৃষ্টির সূচনা করতে গিয়ে ক্লান্ত বা পরিশ্রান্ত হয়ে পড়েছিলাম (আফা'আইয়ীনা বিল খালক্বিল আওয়াল - afa'ayīnā bil-khalqi l-awwal)? বরং তারা নতুন সৃষ্টির পুনরুত্থান সম্পর্কে এক অমূলক দ্বিধাদ্বন্দ্বে পড়ে আছে (বাল হুম ফী লাব্সিম মিন খালক্বিন জাদীদ - bal hum fī labsim min khalqin jadīd)!",
    en: "Were We then exhausted or incapacitated by the primary cosmic genesis? Nay, but they are submerged in groundless skepticism regarding a secondary biological creation!",
    core_bn: "আদি সৃষ্টির অপার ক্ষমতা এবং পুনর্সৃষ্টির যৌক্তিক অনিবার্যতা",
    core_en: "Thermodynamic and cosmological rationale: primary genesis far exceeds secondary reassembly in complexity",
    meta_bn: "যিনি শূন্য থেকে এই অনন্ত মহাবিশ্ব ও জটিল প্রাণকোষ প্রথমবার সৃষ্টি করতে পারলেন, তাঁর পক্ষে বিদ্যমান তথ্যের ওপর ভিত্তি করে মানুষকে দ্বিতীয়বার সৃষ্টি করা আরো কত সহজ! মানুষের সন্দেহ নিতান্তই অযৌক্তিক।",
    meta_en: "Computational and cosmological deduction: initiating the primary universe from singularity (al-Khalq al-Awwal) logically proves that secondary biological reconfiguration (Khalqin Jadid) requires zero systemic strain.",
    lexicon: "أَفَعَيِينَا (afa'ayīnā): were We then exhausted/fatigued; فِي لَبْسٍ (fī labsin): in confusion, doubt, obscurity; خَلْقٍ جَدِيدٍ: a new/secondary creation."
  },
  16: {
    bn: "আর নিশ্চয় আমরাই মানুষকে নিখুঁতভাবে সৃষ্টি করেছি (ওয়া লাক্বাদ খালাক্বনাল ইনসানা - wa-laqad khalaqna l-insāna) এবং তার অবচেতন অন্তর তাকে কী কী সূক্ষ্ম কুমন্ত্রণা ও প্ররোচনা দেয় তাও আমরা পরিপূর্ণ জানি (ওয়া না'লামু মা তুওয়াসওয়িসু বিহী নাফসুহূ - wa-na'lamu mā tuwaswisu bihī nafsuh); আর আমরা তার প্রাণবাহী প্রধান রক্তনালী বা গ্রীবার শিরার চেয়েও তার অধিক নিকটবর্তী (ওয়া নাহনু আক্বরাবু ইলাইহি মিন হাবলিল ওয়ারীদ - wa-naḥnu aqrabu ilayhi min ḥablil-warīd)!",
    en: "And We certainly engineered the human entity from origin, and We are fully cognizant of whatever subtle whispers his inner psyche prompts within his neural consciousness; and We are nearer to him than his vital jugular vein!",
    core_bn: "মনস্তাত্ত্বিক অবচেতন ভাবনা ও জীবনদায়ী শিরা থেকেও স্রষ্টার পরম সান্নিধ্য",
    core_en: "Neuro-psychological omniscience: perceiving subconscious whispering and divine proximity transcending biological life-lines",
    meta_bn: "মানুষের মনের গভীরতম গোপন চিন্তা, রক্তপ্রবাহ এবং অস্তিত্বের প্রতিটি আণবিক স্পন্দন স্রষ্টার জ্ঞানের মধ্যে অবিরাম প্রতিফলিত হচ্ছে।",
    meta_en: "Ultimate biological and cognitive intimacy: divine perception penetrates the deepest neural subconscious (Tuwaswisu bihi nafsuh), operating closer than systemic biological oxygenation (Habl al-Warid).",
    lexicon: "تُوَسْوِسُ بِهِ نَفْسُهُ (tuwaswisu bihī nafsuh): his inner psyche/self whispers to him; حَبْلِ الْوَرِيدِ (ḥabli l-warīd): the jugular vein, vital vascular lifeline; أَقْرَبُ إِلَيْهِ: nearer unto him."
  },
  17: {
    bn: "যখন দুই গ্রহণকারী ও পর্যবেক্ষণকারী ফেরেশতা তার প্রতিটি কর্ম লিপিবদ্ধ করে (ইয ইয়াতাল্লাক্বাল মুতালাক্কিয়ানি - idh yatalaqqa l-mutalaqqiyāni), একজন তার ডানপাশে এবং অপরজন তার বামপাশে সার্বক্ষণিক অবস্থানরত (ক্বা'ঈদ - qa'īd);",
    en: "When the two designated recording observers record his behavioral data, stationed continuously on his right and on his left;",
    core_bn: "দ্বৈত পর্যবেক্ষণ ব্যবস্থা ও কর্মলিপির অবিরত ডাটা লগিং",
    core_en: "Dual-channel telemetry: continuous bilateral surveillance and behavioral logging",
    meta_bn: "মানুষের প্রতিটি ভালো ও মন্দ কাজ মহাজাগতিক মনিটরিং ব্যবস্থার অধীনে প্রতি মুহূর্তে নির্ভুলভাবে সংরক্ষিত হচ্ছে।",
    meta_en: "Continuous behavioral telemetry: dual recording nodes capture bilateral moral inputs synchronously without data interruption.",
    lexicon: "الْمُتَلَقِّيَانِ (al-mutalaqqiyān): the two receivers/recorders; قَعِيدٌ (qa'īd): seated, positioned, stationed."
  },
  18: {
    bn: "মানুষ মুখ দিয়ে এমন কোনো শব্দই উচ্চারণ করে না (মা ইয়ালফিজু মিন ক্বাওলিন - mā yalfiẓu min qawlin) যার সংরক্ষণের জন্য তার পাশে একজন সদা প্রস্তুত ও অতন্দ্র প্রহরী উপস্থিত থাকে না (ইল্লা লাদাইহি রাক্বীবুন 'আতীদ - illā ladayhi raqībun 'atīd)!",
    en: "Not a single syllable does the human vocalize except that an alert, prepared observer is actively stationed beside him to log it!",
    core_bn: "প্রতিটি উচ্চারিত শব্দের নির্ভুল অডিও ও ডাটা রেকর্ডিং",
    core_en: "Acoustic data logging: every vocalized utterance tracked by dedicated observing agents",
    meta_bn: "শব্দতরঙ্গ এবং বাক্যের অভিপ্রায় মহাবিশ্বের তথ্যভাণ্ডারে চিরতরে অক্ষত থাকে; মানুষ তার কোনো একটি শব্দের দায় এড়াতে পারবে না।",
    meta_en: "Absolute acoustic logging: conservation of verbal information; every emitted phoneme is indexed by vigilant monitoring entities (Raqibun 'Atid).",
    lexicon: "مَّا يَلْفِظُ مِن قَوْلٍ: he utters not any word; رَقِيبٌ عَتِيدٌ (raqībun 'atīd): a watchful observer, ready and prepared."
  },
  19: {
    bn: "আর শারীরিক মৃত্যুর তীব্র আচ্ছন্নতা ও যন্ত্রণা অবধারিত চরম সত্য নিয়ে উপস্থিত হবেই (ওয়া জা-আত সাকরাতুল মাওতি বিল হাক্ক - wa-jā'at sakratu l-mawti bil-ḥaqq); ঘোষণা করা হবে: 'এ-ই হলো সেই চরম বাস্তবতা যাত্থেকে তুমি পালিয়ে বাঁচতে চাইতে (যালিকা মা কুন্তা মিনহু তাহীদ - dhālika mā kunta minhu taḥīd)!'",
    en: "And the overwhelming biological stupor of physical death arrives in indisputable truth: 'This is precisely that terminal reality which you were desperately attempting to evade!'",
    core_bn: "মৃত্যুযন্ত্রণার বৈজ্ঞানিক বাস্তবতা ও অনিবার্য সত্যের মুখোমুখি হওয়া",
    core_en: "Sakrat al-Mawt: the biological and neurological singularity of death terminating evasion",
    meta_bn: "মৃত্যু হলো শারীরিক জীবনের শেষ সীমানা; মানুষ প্রযুক্তি ও চিকিৎসাবিদ্যা দিয়ে যতই একে পেছাতে চাক না কেন, এই অনিবার্য সত্যের মুখোমুখি প্রতিটি সচেতন প্রাণীকে হতেই হবে।",
    meta_en: "Terminal biological phase transition: Sakrat al-Mawt marks the irreversible neurochemical cascade of mortality, exposing the futility of mortal evasion (Tahid).",
    lexicon: "سَكْرَةُ الْمَوْتِ (sakratu l-mawt): the agonizing stupor/intoxication of death; بِالْحَقِّ: in absolute truth; تَحِيدُ (taḥīd): you used to flee/evade."
  },
  20: {
    bn: "আর শিঙায় এক মহাজাগতিক ফুৎকার দেওয়া হবে (ওয়া নুফিখা ফিস সূর - wa-nufikha fiṣ-ṣūr); এ-ই হলো সেই সতর্কীকৃত প্রতিশ্রুত প্রতিফল দিবস (যালিকা ইয়াওমুল ওয়া'ঈদ - dhālika yawmu l-wa'īd)!",
    en: "And the cosmic trumpet shall be sounded with an all-pervading acoustic resonance; that is the promised Day of Executed Retribution!",
    core_bn: "মহাজাগতিক শিঙাধ্বনি ও শাস্তির প্রতিশ্রুত দিবসের সূচনা",
    core_en: "Cosmic acoustic wave (al-Sur) inaugurating the deterministic Day of Promised Convergence",
    meta_bn: "মহাজাগতিক শক্তির এক তীব্র কম্পন মহাবিশ্বের বর্তমান পর্যায় শেষ করে পুনরুত্থানের নতুন স্তর উন্মোচন করবে।",
    meta_en: "Global phase transition trigger: the acoustic-energetic shockwave (al-Sur) initiates the universal convergence toward final systemic adjudication (Yawm al-Wa'id).",
    lexicon: "نُفِخَ فِي الصُّورِ: the trumpet/horn is blown; يَوْمُ الْوَعِيدِ (yawmu l-wa'īd): the Day of the Warning/Retribution."
  },
  21: {
    bn: "এবং সেদিন প্রতিটি সচেতন ব্যক্তি এমন অবস্থায় উপস্থিত হবে যে (ওয়া জা-আত কুল্লু নাফসিন - wa-jā'at kullu nafsin), তার সাথে থাকবে একজন পরিচালনাকারী প্রহরী এবং একজন আনুষ্ঠানিক সাক্ষ্যদাতা (মা'আহা সা'ইক্বুও ওয়া শাহীদ - ma'ahā sā'iquw wa-shahīd)!",
    en: "And every conscious soul will arrive accompanied by an assigned escorting driver and an authenticated observing witness!",
    core_bn: "বিচার দিবসে ব্যক্তিগত প্রহরী ও নিরপেক্ষ সাক্ষ্যদাতার উপস্থিতি",
    core_en: "Judicial protocol of personal escort (Sa'iq) and verified evidentiary witness (Shahid)",
    meta_bn: "পরকালে বিচার কোনো অনুমানের ওপর হবে না; প্রতিটি ব্যক্তির কর্মকে হাজির করার জন্য দায়িত্বশীল চালক এবং প্রত্যক্ষ সাক্ষ্য প্রদানকারী উপস্থিত থাকবে।",
    meta_en: "Formal judicial escorting protocol: every agentic consciousness is accompanied by a kinetic transport node (Sa'iq) and an evidentiary audit node (Shahid).",
    lexicon: "سَائِقٌ (sā'iq): a driver, escort, compeller; شَهِيدٌ (shahīd): a witness, testifying observer."
  },
  22: {
    bn: "ঘোষণা করা হবে: 'নিশ্চয় তুমি এই দিনের বাস্তবতা সম্পর্কে চরম গাফেল ও উদাসীন ছিলে (লাক্বাদ কুন্তা ফী গাফলাতিম মিন হাযা - laqad kunta fī ghaflatim min hādhā); অতঃপর আমরা তোমার চোখের সামনে থেকে তোমার সকল বিভ্রান্তির পর্দা উন্মোচন করে সরিয়ে দিয়েছি (ফাকাশাফনা 'আনকা গিতা'আকা - fa-kashafnā 'anka ghiṭā'ak), ফলে আজ তোমার দৃষ্টি পরম তীক্ষ্ণ, সুস্পষ্ট ও লৌহদৃঢ় (ফাবাসারুকাল ইয়াওমা হাদীদ - fa-baṣaruka l-yawma ḥadīd)!'",
    en: "It will be declared: 'You were completely oblivious to this monumental reality; now We have stripped away your cognitive sensory veil, so your perceptual vision today is intensely acute, piercing, and sharp!'",
    core_bn: "বিভ্রান্তির পর্দা উন্মোচন ও অন্তর্দৃষ্টির পরম তীক্ষ্ণতা (হাদীদ)",
    core_en: "Removal of the perceptual veil (Ghita') and hyper-acute cognitive clarity (Hadid)",
    meta_bn: "দুনিয়ায় মানুষের দৃষ্টি পার্থিব সীমাবদ্ধতায় আচ্ছন্ন থাকে; পরকালে মৃত্যুর পর পর্দা সরে গেলে অদৃশ্য জগৎ শারীরিক সত্যের মতো পরম স্পষ্ট হয়ে ওঠে।",
    meta_en: "Cognitive veil removal: stripping sensory and ideological filters (Ghita'ak) upgrades human perceptual resolution into hyper-acute, piercing clarity (Basaruka Hadid).",
    lexicon: "فَكَشَفْنَا عَنكَ غِطَاءَكَ: so We removed from you your veil/covering; فَبَصَرُكَ الْيَوْمَ حَدِيدٌ (fa-baṣaruka l-yawma ḥadīd): so your sight today is iron-sharp, intensely piercing."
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
console.log(`Successfully updated ${count} ayahs in Surah 50 (Part 1).`);

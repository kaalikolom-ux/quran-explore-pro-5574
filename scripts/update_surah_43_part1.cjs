const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/43.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "হা-মীম (হ়ামীম - Ḥā-Mīm)—মহাবিশ্বের বিজ্ঞানময় পরম সত্যের প্রতীক।",
    en: "Ha-Meem: Primordial cipher inaugurating transcendent cosmic revelation.",
    core_bn: "ঐশী সাংকেতিক কোড ও মহাজাগতিক সত্য",
    core_en: "Transcendent divine code initiating universal truths",
    meta_bn: "কুরআনের বর্ণভিত্তিক কোড মানুষকে ভাবায় এবং গভীর সত্যের অনুসন্ধানে উদ্বুদ্ধ করে।",
    meta_en: "Inaugural linguistic cipher establishing transcendent resonance.",
    lexicon: "حمٓ (Ḥā-Mīm): Primordial benchmark and divine cipher."
  },
  3: {
    bn: "নিশ্চয় আমরা একে এক সুস্পষ্ট আরবি ভাষায় পঠিতব্য গ্রন্থ বানিয়েছি (জা'আলনাহু কুর'আনান 'আরাবীয়্যা - ja'alnāhu qur'ānan 'arabiyyā), যাতে তোমরা যুক্তি-বুদ্ধি ও প্রজ্ঞা প্রয়োগ করে তা উপলব্ধি করতে পারো (লা'আল্লাকুম তা'ক্বিলূন - la'allakum ta'qilūn)।",
    en: "Indeed, We have rendered it an intelligible discourse in a precise, articulate language so that you may apply critical intellect and comprehend.",
    core_bn: "যুক্তিবুদ্ধি ও প্রজ্ঞার মাধ্যমে ঐশী বার্তার উপলব্ধি",
    core_en: "Cognitive comprehension and rational deduction through coherent communication",
    meta_bn: "কুরআন অন্ধ বিশ্বাসের জন্য নয়, বরং যুক্তি এবং মনস্তাত্ত্বিক বিশ্লেষণের মাধ্যমে গভীরভাবে অনুধাবন করার জন্য প্রেরিত।",
    meta_en: "Cognitive clarity: revelation is structured linguistically to stimulate critical intellect (Aql) and analytical deduction.",
    lexicon: "قُرْءَانًا عَرَبِيًّا (qur'ānan 'arabiyyā): an intelligible, eloquent, lucid recital; تَعْقِلُونَ (ta'qilūn): you apply intellect/reason."
  },
  4: {
    bn: "আর নিশ্চয় তা আমাদের কাছে সংরক্ষিত মূল বিধিমাতা বা মূল ডাটাবেজে রয়েছে (লাদাইনা ফী উম্মিল কিতাব - ladaynā fī ummi l-kitāb), যা অত্যন্ত মর্যাদাবান ও বিজ্ঞানময় প্রজ্ঞায় পরিপূর্ণ (লা'আলিয়্যুন হাকীম - la-'aliyyun ḥakīm)।",
    en: "And indeed, it is registered with Us in the Primordial Archetype of Creation (Umm al-Kitab)—sublimely exalted and overflowing with scientific precision.",
    core_bn: "মহাবিশ্বের মূল সংরক্ষণাগারে ঐশী আইনের সংরক্ষণ",
    core_en: "Archetypal preservation of universal law within the cosmic central database",
    meta_bn: "লওহে মাহফুজ বা উম্মুল কিতাব হলো মহাবিশ্বের সৃষ্টিতত্ত্ব ও নৈতিক কাঠামোর আদিম ও অপরিবর্তনীয় সোর্স কোড।",
    meta_en: "Ontological blueprint: Umm al-Kitab functions as the invariant cosmic source code of universal reality and moral laws.",
    lexicon: "أُمِّ الْكِتَابِ (umm al-kitāb): Mother/Archetype of the Book; عَلِيٌّ حَكِيمٌ ('aliyyun ḥakīm): exalted, scientifically structured and profoundly wise."
  },
  5: {
    bn: "তোমরা এক ভারসাম্যহীন ও সীমালঙ্ঘনকারী জাতি (কাওমাম মুসরিফীন - qawman musrifīn)—কেবল এই কারণে কি আমরা তোমাদের কাছ থেকে এই উপদেশ ও স্মারকবার্তা সম্পূর্ণ প্রত্যাহার করে নেব (আফনাদরিবু 'আনকুমুয যিকরা সাফহা - afanaḍribu 'ankumu dh-dhikra ṣafḥā)?",
    en: "Shall We then utterly withdraw the warning and analytical reminder from you simply because you are a society indulging in destructive imbalance and excess?",
    core_bn: "মানুষের সীমালঙ্ঘন সত্ত্বেও ঐশী উপদেশ ও করুণার ধারাবাহিকতা",
    core_en: "Persistent pedagogical reminders despite anthropogenic moral entropy",
    meta_bn: "মানবজাতি যত বিভ্রান্তই হোক না কেন, স্রষ্টার করুণা সবসময় সত্যের স্মারক বজায় রাখে যাতে মানুষ আত্মশুদ্ধির সুযোগ পায়।",
    meta_en: "Systemic resilience: revelation does not terminate upon localized moral failure; universal guidance persists as an ontological corrective.",
    lexicon: "نَضْرِبُ صَفْحًا (naḍribu ṣafḥan): turn away from, withdraw entirely, disregard; مُسْرِفِينَ (musrifīn): transgressors, those committing systemic imbalance/excess."
  },
  6: {
    bn: "আর পূর্ববর্তী জাতিগুলোর কাছে আমরা বহু নবী ও পথপ্রদর্শক পাঠিয়েছিলাম (কাম আরসালনা মিন নাবিয়্যিন ফিল আওয়ালীন - kam arsalnā min nabiyyin fī l-awwalīn)।",
    en: "And how many an inspiring prophet have We dispatched among the ancestral generations of antiquity!",
    core_bn: "মানব ইতিহাসে পথপ্রদর্শকদের নিরবচ্ছিন্ন ধারা",
    core_en: "Historical continuity of prophetic guidance across human civilizations",
    meta_bn: "ইতিহাস সাক্ষী, প্রতিটি যুগ ও সভ্যতায় নৈতিক অবক্ষয় রোধে পথপ্রদর্শকদের আগমন ঘটেছে।",
    meta_en: "Historical continuity: prophetic emergence follows systemic cycles of civilizational development across epochs.",
    lexicon: "كَمْ أَرْسَلْنَا (kam arsalnā): how many We have dispatched; فِي الْأَوَّلِينَ (fī l-awwalīn): among the earliest generations."
  },
  7: {
    bn: "আর তাদের কাছে এমন কোনো বার্তাবাহক আসেনি যাকে নিয়ে তারা তাচ্ছিল্য ও উপহাস করেনি (ইল্লা কানূ বিহী ইয়াস্তাহযি'ঊন - illā kānū bihī yastahzi'ūn)।",
    en: "And never did a prophet come unto them except that they met his empirical truth with persistent mockery and ridicule.",
    core_bn: "সত্যের বার্তাবাহকদের প্রতি অহংকারী সমাজের উপহাস",
    core_en: "Sociological resistance and ridicule faced by pioneering truth-bearers",
    meta_bn: "প্রতিষ্ঠিত স্বার্থান্বেষী সমাজ নতুন বিপ্লবী সংস্কার ও নৈতিক সত্যকে প্রথমাবস্থায় ব্যঙ্গ ও তাচ্ছিল্য করে প্রতিহত করতে চায়।",
    meta_en: "Cognitive dissonance in decadent paradigms: established elites instinctively default to mockery to delegitimize systemic moral reforms.",
    lexicon: "يَسْتَهْزِءُونَ (yastahzi'ūn): they mock, ridicule, treat with sarcastic disdain."
  },
  8: {
    bn: "ফলে এদের চেয়েও অধিকতর দৈহিক ও সামরিক শক্তিসম্পন্ন জাতিগুলোকে আমরা ধ্বংস করে দিয়েছি (ফা-আহলাকনা আশাদ্দা মিনহুম বাতশা - fa-ahlaknā ashadda minhum baṭshā); আর অতীতের জাতিসমূহের দৃষ্টান্ত ইতিহাসের পাতায় অতিক্রান্ত হয়েছে (ওয়া মাদা মাছালুল আওয়ালীন - wa-maḍā mathalu l-awwalīn)।",
    en: "Consequently, We obliterated civilizations far superior to them in sheer physical and military dominance; and the sobering precedent of previous generations has long been established.",
    core_bn: "প্রাকৃতিক নিয়মে পরাক্রমশালী উদ্ধত সভ্যতার পতন",
    core_en: "Collapse of civilizations: physical dominance cannot bypass natural ethical laws",
    meta_bn: "সামরিক শক্তি বা ধনবল কোনো সভ্যতাকে নৈতিক অবক্ষয়ের অনিবার্য প্রাকৃতিক পতন থেকে বাঁচাতে পারে না।",
    meta_en: "Civilizational fragility: superior kinetic dominance (batsh) is completely invalidated when socio-ecological balance collapses.",
    lexicon: "أَشَدَّ بَطْشًا (ashadda baṭshan): mightier in power/strike; مَثَلُ الْأَوَّلِينَ (mathalu l-awwalīn): the example/precedent of the ancients."
  },
  10: {
    bn: "তিনিই সেই সত্তা যিনি পৃথিবীকে তোমাদের জন্য সুবিন্যস্ত বিছানা ও বাসোপযোগী ক্ষেত্র বানিয়েছেন (জা'আলা লাকুমুল আরদ়া মাহদা - ja'ala lakumu l-arḍa mahdā) এবং এতে তৈরি করেছেন বহু পথ ও গমনাগমনের ব্যবস্থা (ওয়া জা'আলা লাকুম ফীহা সুবুলা - wa-ja'ala lakum fīhā subulā), যাতে তোমরা সঠিক গন্তব্য নির্ধারণ করতে পারো (লা'আল্লাকুম তাহতাদূন - la'allakum tahtadūn)।",
    en: "The One Who established the earth as a stable cradle and habitable substrate for you, and engineered across it traversable pathways so that you might navigate toward your destinations.",
    core_bn: "পৃথিবীর অনুকূল ভূ-প্রাকৃতিক পরিবেশ ও যোগাযোগ ব্যবস্থার প্রকৌশল",
    core_en: "Geophysical habitability: planetary cradle and topographical navigation networks",
    meta_bn: "পৃথিবীর মধ্যাকর্ষণ, বায়ুমণ্ডল ও ভূ-প্রাকৃতিক সংযোগ মানুষের জীবনধারণ ও সভ্যতার অগ্রগতির অনুকূলে নিখুঁতভাবে পরিকল্পিত।",
    meta_en: "Planetary habitability: geodynamic stabilization and topological transit corridors enable biological flourishing and navigation.",
    lexicon: "مَهْدًا (mahdā): cradle, settled bed, supportive habitat; سُبُلًا (subulā): transit routes, paths, navigational corridors; تَهْتَدُونَ (tahtadūn): you may find direction/be guided."
  },
  12: {
    bn: "এবং যিনি সৃষ্টির সমস্ত জোড়া ও দ্বৈত বৈচিত্র্য সৃজন করেছেন (খালাক্বাল আযওয়াজা কুল্লাহা - khalaqa l-azwāja kullahā) এবং তোমাদের জন্য তৈরি করেছেন এমন সব নৌযান ও গৃহপালিত চতুষ্পদ জন্তু যাতে তোমরা আরোহণ করো (ওয়া জা'আলা লাকুম মিনাল ফুলকি ওয়াল আন'আমি মা তারকাবূন - wa-ja'ala lakum mina l-fulki wal-an'āmi mā tarkabūn);",
    en: "And the One Who created all complementary pairs and diverse taxonomies, and engineered for you vessels of navigation and livestock upon which you mount and traverse;",
    core_bn: "সৃষ্টিজগতের দ্বৈত পরিপূরক নীতি এবং যাতায়াতের বাহন",
    core_en: "Universal complementary duality (Azwaj) and engineered bio-mechanical transit systems",
    meta_bn: "পদার্থের কণা-প্রতিকণা থেকে শুরু করে জীবের পুং-স্ত্রী লিঙ্গ পর্যন্ত—সমগ্র সৃষ্টিজগৎ জোড়ায় জোড়ায় সুসংহত ভারসাম্যে তৈরি।",
    meta_en: "Symmetric polarity: complementary pairings (Azwaj) span quantum states to sexual dimorphism, accompanied by kinetic transit matrices.",
    lexicon: "الْأَزْوَاجَ كُلَّهَا (al-azwāja kullahā): all complementary pairs/dualities; الْفُلْكِ (al-fulk): ships, aquatic vessels; الْأَنْعَامِ (al-an'ām): livestock, cattle."
  },
  13: {
    bn: "যাতে তোমরা এগুলোর পিঠে স্থির হয়ে বসতে পারো (লিতাসতাঊ 'আলা জ়ুহূরিহী - litastawū 'alā ẓuhūrihī), অতঃপর যখন তোমরা এর ওপর ভারসাম্যপূর্ণভাবে আরোহণ করবে তখন তোমাদের প্রতিপালকের অনুগ্রহ স্মরণ করবে (তাজকুরূ নি'মাতা রাব্বিকুম - tadhkurū ni'mata rabbikum) এবং বলবে: 'পরম পবিত্র ও মহিমান্বিত সেই সত্তা, যিনি একে আমাদের নিয়ন্ত্রণাধীন ও অনুগত করে দিয়েছেন (সুবহানাল্লাযী সাখখারা লানা হাযা - subḥāna lladhī sakhkhara lanā hādhā), অথচ আমরা নিজ ক্ষমতায় একে নিয়ন্ত্রণ করতে পারতাম না (ওয়া মা কুন্না লাহূ মুক্বরিনীন - wa-mā kunnā lahū muqrinīn);'",
    en: "So that you may balance securely upon their backs, and then recollect the benevolent endowment of your Sustainer as you settle upon them, declaring: 'Exalted and transcendent is the One Who subjected this dynamic power unto our control, for on our own we could never have harnessed or dominated it;'",
    core_bn: "বাহনের ওপর আরোহণকালীন ভারসাম্য ও প্রকৃতির শক্তির অনুগতকরণের কৃতজ্ঞতা",
    core_en: "Mechanical harnessing of physical power and conscious acknowledgment of cosmic subjugation",
    meta_bn: "প্রকৃতির সুবিশাল পশুশক্তি বা ভাসমান জলযানের গতিবিজ্ঞান মানুষের বুদ্ধিমত্তার অনুকূলে বশীভূত থাকা স্রষ্টার এক অপার করুণা।",
    meta_en: "Technological and ergonomic control: the harnessing (Taskhir) of kinetic and biological forces reflects divine subsidization of human limitation.",
    lexicon: "لِتَسْتَوُوا (litastawū): so that you balance/settle evenly; سَخَّرَ (sakhkhara): subjected, calibrated for service; مُقْرِنِينَ (muqrinīn): capable of binding/controlling on our own."
  },
  14: {
    bn: "এবং নিশ্চয় আমরা আমাদের প্রতিপালকের দিকেই চূড়ান্তভাবে প্রত্যাবর্তনকারী (ওয়া ইন্না ইলা রাব্বিনা লামুনক্বালিবূন - wa-innā ilā rabbinā lamunqalibūn)।",
    en: "And surely, unto our Sustainer is our definitive, inevitable return.",
    core_bn: "সৃষ্টিকর্তার দিকে মহাজাগতিক ও চিরন্তন প্রত্যাবর্তন",
    core_en: "Thermodynamic and existential convergence: the definitive trajectory back to the Sustainer",
    meta_bn: "প্রতিটি যাত্রা মানুষকে তার পরম ও চূড়ান্ত গন্তব্যের কথা স্মরণ করিয়ে দেয়—অনন্ত জীবনের মহাসমাবেশ।",
    meta_en: "Existential vector: every localized kinetic voyage mirrors the terminal thermodynamic homecoming of consciousness to its Source.",
    lexicon: "لَمُنقَلِبُونَ (lamunqalibūn): definitely returning, inevitably converging."
  },
  16: {
    bn: "তিনি কি তাঁর সৃষ্টির মধ্য থেকে কন্যাদের নিজের জন্য গ্রহণ করেছেন (আমিত তাখাযা মিম্মা ইয়াখলুক্বু বানাতিন - amit-takhadha mimmā yakhluqu banātin) আর তোমাদের জন্য নির্বাচন করেছেন পুত্রসন্তান (ওয়া আসফাকুম বিল বানীন - wa-aṣfākum bil-banīn)?",
    en: "Or has He taken for Himself daughters from among what He creates, while favoring you with male offspring?",
    core_bn: "অযৌক্তিক পৌত্তলিক লিঙ্গবৈষম্য ও কুসংস্কারের যৌক্তিক খণ্ডন",
    core_en: "Deconstruction of patriarchal theological bias and irrational gender superstition",
    meta_bn: "মুশরিকরা নিজেদের জন্য পুত্রসন্তান কামনা করত আর দেবীদের স্রষ্টার কন্যা বানিয়ে হীনমন্যতার কুসংস্কার চাপিয়ে দিত; কুরআন এই দ্বিচারিতার তীব্র নিন্দা করে।",
    meta_en: "Cognitive critique: exposing internal contradictions in superstitious theological hierarchies rooted in socio-cultural misogyny.",
    lexicon: "أَصْفَاكُم (aṣfākum): chosen exclusively for you, favored you; بَنَاتٍ (banāt): daughters; بَنِينَ (banīn): sons."
  },
  21: {
    bn: "নাকি আমরা এর পূর্বে তাদেরকে এমন কোনো কিতাব দিয়েছিলাম যা তারা শক্তভাবে আঁকড়ে ধরে আছে (আম আতায়নাহুম কিতাবাম মিন ক্বাবলিহী ফাহুম বিহী মুসতামসিকূন - am ātaynāhum kitābam min qablihī fahum bihī mustamsikūn)?",
    en: "Or have We granted them a codified scripture prior to this revelation, to which they are tenaciously clinging?",
    core_bn: "ধর্মীয় কুসংস্কারের সপক্ষে কোনো প্রামাণ্য দলিলের অনুপস্থিতি",
    core_en: "Epistemological critique: absence of verifiable textual baseline for pagan dogma",
    meta_bn: "প্রমাণহীন বিশ্বাসের কোনো বৈজ্ঞানিক বা তাত্ত্বিক ভিত্তি নেই; সত্যকে অবশ্যই সুস্পষ্ট জ্ঞানের ওপর প্রতিষ্ঠিত হতে হবে।",
    meta_en: "Empirical validation: belief systems devoid of authenticated axiomatic transmission (Kitab) fail fundamental epistemological tests.",
    lexicon: "مُسْتَمْسِكُونَ (mustamsikūn): adhering firmly, clinging tenaciously."
  },
  22: {
    bn: "বরং তারা বলে: 'আমরা আমাদের পূর্বপুরুষদেরকে একটি রীতিনীতির ওপর পেয়েছি (ইন্না ওয়াজাদনা আবা'আনা 'আলা উম্মাহ - innā wajadnā ābā'anā 'alā ummah) এবং নিশ্চয় আমরা তাদেরই পদচিহ্ন অনুসরণ করে সঠিক পথ পাব (ওয়া ইন্না 'আলা আছারিহিম মুহ্তাদূন - wa-innā 'alā āthārihim muhtadūn)।'",
    en: "Nay, but they assert: 'We found our ancestors upon a traditional dogma and customary paradigm, and we are systematically guided by retracing their footsteps.'",
    core_bn: "অন্ধ অতীতচারিতা ও পূর্বপুরুষদের কুসংস্কারের অনুকরণ",
    core_en: "Social inertia and intellectual stagnation: uncritical adherence to ancestral dogma",
    meta_bn: "যুক্তি ও প্রমাণের বদলে পূর্বপুরুষের অন্ধ অনুকরণ করা মানব সভ্যতার চিন্তার স্থবিরতা ও অধঃপতনের অন্যতম প্রধান কারণ।",
    meta_en: "Sociological entrenchment: dogmatic traditionalism substitutes critical cognitive processing with ancestral behavioural mimicry.",
    lexicon: "أُمَّةٍ (ummah): paradigm, customary path, traditional way; ءَاثَارِهِمْ (āthārihim): their footprints, precedents; مُّهْتَدُونَ (muhtadūn): guided."
  },
  23: {
    bn: "আর এভাবেই আপনার পূর্বে যখনই আমরা কোনো জনপদে সতর্ককারী পাঠিয়েছি, তখনই সেখানকার ভোগবিলাসী ধনিকশ্রেণী বলেছে (ক্বালা মুতরাফূহা - qāla mutrafūhā): 'আমরা আমাদের পূর্বপুরুষদেরকে এক নির্দিষ্ট রীতির ওপর পেয়েছি এবং আমরা তাদেরই পদচিহ্ন অনুসরণ করছি (ইন্না 'আলা আছারিহিম মুকতাদূন - innā 'alā āthārihim muqtadūn)।'",
    en: "And similarly, never did We dispatch a warner prior to you unto any township except that its affluent, decadent elites declared: 'Indeed, we found our forefathers upon an established lifestyle, and we are slavishly replicating their precedent.'",
    core_bn: "ভোগবাদী অভিজাত শ্রেণীর ঐতিহ্যপ্রীতির অজুহাতে সংস্কারের বিরোধিতা",
    core_en: "Oligarchic resistance to progressive moral reform driven by decadent self-preservation",
    meta_bn: "সমাজে বৈষম্য ও ভোগবিলাসে মগ্ন সুবিধাবাদী শ্রেণী সবসময় প্রগতি ও সাম্যের বিরুদ্ধে প্রাচীন কুসংস্কারকে ঢাল হিসেবে ব্যবহার করে।",
    meta_en: "Class dynamics: economic oligarchs (mutrafun) weaponize cultural conservatism to preserve exploitative socio-economic status quo.",
    lexicon: "مُتْرَفُوهَا (mutrafūhā): its affluent elites, decadent voluptuaries; مُقْتَدُونَ (muqtadūn): followers, imitators."
  },
  24: {
    bn: "বার্তাবাহক বলল: 'আমি যদি তোমাদের পূর্বপুরুষদের অনুসৃত পথের চেয়েও অধিকতর উৎকৃষ্ট ও সঠিক পথপ্রদর্শন নিয়ে আসি তবু কি তোমরা তা-ই করবে (আওয়ালাও জি'তুকুম বি'আহদা - awa-law ji'tukum bi-ahdā)?' তারা উদ্ধতভাবে বলল: 'তোমরা যা সহকারে প্রেরিত হয়েছ আমরা তা দৃঢ়ভাবে প্রত্যাখ্যান করি (ইন্না বিমা উরসিলতুম বিহী কাফিরূন - innā bimā ursiltum bihī kāfirūn)।'",
    en: "The Messenger asked: 'Even if I have brought you a pathway far superior in systemic guidance than that which you found your ancestors practicing?' They defiantly retorted: 'Indeed, we utterly reject whatever message you have been dispatched with!'",
    core_bn: "উন্নততর পথ ও প্রমাণের মুখে অহংকারী প্রত্যাখ্যান",
    core_en: "Willful rejection of objectively superior systemic paradigms due to cognitive bias",
    meta_bn: "যখন অন্ধ বিশ্বাসের মুখোমুখি অকাট্য যৌক্তিক প্রমাণ উপস্থিত করা হয়, তখন পক্ষপাতদুষ্ট মন যুক্তিহীন ঔদ্ধত্য দিয়ে সত্যকে অস্বীকার করে।",
    meta_en: "Dogmatic entrenchment: the refusal to abandon sub-optimal models even when presented with demonstrably superior guidance (Ahda).",
    lexicon: "أَهْدَىٰ (ahdā): better guided, superior in guidance; كَافِرُونَ (kāfirūn): rejecters, deniers."
  },
  25: {
    bn: "ফলে আমরা তাদের ওপর অনিবার্য প্রতিফল কার্যকর করেছি (ফান্তাক্বামনা মিনহুম - fantaqamnā minhum); সুতরাং লক্ষ্য করো, সত্যকে মিথ্যা সাব্যস্তকারী মিথ্যারোপকারীদের পরিণতি কেমন হয়েছিল (ফানজ়ুর কাইফা কানা 'আক্বিবাতুল মুকাযযিবীন - fanẓur kayfa kāna 'āqibatu l-mukadhdhibīn)!",
    en: "Consequently, We exacted deterministic retribution upon them; observe, then, how catastrophic was the terminal fate of the stubborn denialists!",
    core_bn: "ঐতিহাসিক পরিণতির অকাট্য নিয়ম ও মিথ্যাবাদীদের বিনাশ",
    core_en: "Deterministic civilizational retribution: empirical ruin of systemic denialists",
    meta_bn: "ইতিহাসের ধ্বংসস্তূপ মানুষের জন্য জীবন্ত গবেষণাগার; যে জাতি সত্যের বাণী প্রত্যাখ্যান করে অহংকার করেছে, ধ্বংসই হয়েছে তাদের অবধারিত শেষ পরিণতি।",
    meta_en: "Historical causality: archaeological remnants serve as empirical verification of the catastrophic failure modes of truth-denying societies.",
    lexicon: "فَانتَقَمْنَا (fantaqamnā): so We exacted retribution; عَاقِبَةُ الْمُكَذِّبِينَ: the ultimate outcome/fate of the deliberate denialists."
  },
  26: {
    bn: "আর স্মরণ করো, যখন ইবরাহীম তার পিতা ও সম্প্রদায়কে বলেছিল: 'তোমরা যাদের পূজা করো তাদের সাথে আমার কোনো সম্পর্ক নেই, আমি তাদের থেকে সম্পূর্ণ মুক্ত (ইন্নানী বারা'উম মিম্মা তা'বুদূন - innanī barā'um mimmā ta'budūn);",
    en: "And recall when Abraham declared unto his father and his community: 'Indeed, I disassociate myself utterly from all the false entities that you venerate and serve,",
    core_bn: "বাতিল মতবাদ ও পৌত্তলিক দাসত্ব থেকে সম্পূর্ণ বৈপ্লবিক বিচ্ছেদ",
    core_en: "Radical disassociation (Bara'ah) from false socio-religious idolatry",
    meta_bn: "চিন্তার মুক্তি শুরু হয় সমাজের মিথ্যা উপাস্য ও অন্ধ প্রথাগুলোকে সম্পূর্ণ অস্বীকার ও বর্জনের মাধ্যমে।",
    meta_en: "Intellectual emancipation: the foundational protocol of truth requires unequivocal disengagement (Bara'ah) from flawed epistemic substrates.",
    lexicon: "بَرَاءٌ (barā'): completely free, disassociated, immune; تَعْبُدُونَ (ta'budūn): you worship/serve."
  },
  27: {
    bn: "কেবল সেই সত্তা ব্যতীত যিনি আমাকে অস্তিত্বে এনেছেন (ইল্লাল্লাযী ফাতারানী - illā lladhī faṭaranī); অতঃপর নিশ্চয় তিনিই আমাকে সঠিক পথে পরিচালিত করবেন (ফা-ইন্নাহূ সাইয়াহদীন - fa-innahū sayahdīn)।'",
    en: "Except the One Who originated my existence; and surely, He will guide me along the optimal straight trajectory.'",
    core_bn: "আদি স্রষ্টার প্রতি পরম আস্থা ও ঐশী নির্দেশনার নিশ্চয়তা",
    core_en: "Origination of being (Fatara) and dynamic self-calibration toward optimal truth",
    meta_bn: "যিনি মানব অস্তিত্বের সূচনাকারী ও প্রকৃতির নকশাকার, তাঁর বিধানই মানুষের আত্মিক ও সামাজিক উৎকর্ষের সর্বোত্তম দিকনির্দেশনা দেয়।",
    meta_en: "Cosmological grounding: the Originator of consciousness (al-Fatir) is uniquely qualified to calibrate the behavioral vectors of human consciousness.",
    lexicon: "فَطَرَنِي (faṭaranī): originated me, created me from nothing; سَيَهْدِينِ (sayahdīn): He will guide me definitively."
  },
  29: {
    bn: "বরং আমি এদেরকে এবং এদের পূর্বপুরুষদেরকে ভোগ-সম্ভারের সুযোগ দিয়েছিলাম (বাল মাত্তা'তু হাউলা'ই ওয়া আবা'আহুম - bal matta'tu hā'ulā'i wa-ābā'ahum), অবশেষে তাদের কাছে আসল পরম সত্য (হাত্তা জা-আহুমুল হাক্ক - ḥattā jā'ahumu l-ḥaqq) এবং সুস্পষ্টভাবে ব্যাখ্যাদানকারী একজন রাসুল (ওয়া রাসূলুম মুবীন - wa-rasūlum mubīn)।",
    en: "Nay, but I granted worldly provision and enjoyment unto these and their ancestors, until there arrived unto them the foundational truth and a Messenger articulating all realities with luminous clarity.",
    core_bn: "পার্থিব অবকাশ ও স্পষ্ট প্রমাণের আগমন",
    core_en: "Provisional material grace culminating in verified empirical revelation",
    meta_bn: "পার্থিব সম্পদ ও সুখ-স্বাচ্ছন্দ্য কোনো স্থায়ী সত্যের সনদ নয়; চূড়ান্ত পরীক্ষা আসে সুস্পষ্ট বাণীর প্রকাশের মাধ্যমে।",
    meta_en: "Thermodynamic tolerance: material abundance is provisionally extended until empirical revelation establishes epistemic culpability.",
    lexicon: "مَتَّعْتُ (matta'tu): I granted enjoyment/provisions; الْحَقُّ (al-ḥaqq): the absolute truth; رَسُولٌ مُّبِينٌ (rasūlum mubīn): a clearly articulating Messenger."
  },
  30: {
    bn: "আর যখন তাদের নিকট পরম সত্য উপস্থিত হলো, তখন তারা অপপ্রচার করে বলল: 'এ তো সুস্পষ্ট জাদু (হাযা সিহরুন - hādhā siḥr); আর নিশ্চয় আমরা একে অস্বীকার করি (ওয়া ইন্না বিহী কাফিরূন - wa-innā bihī kāfirūn)।'",
    en: "Yet when the verifiable truth arrived unto them, they dismissed it, asserting: 'This is nothing but psychological manipulation and enchantment, and we utterly refuse to believe in it!'",
    core_bn: "অকাট্য সত্যের বিরুদ্ধে অপবাদ ও হঠকারী প্রত্যাখ্যান",
    core_en: "Psychological projection: labelling objective truth as manipulative illusion",
    meta_bn: "অসৎ নেতৃত্ব যুক্তির মোকাবিলায় ব্যর্থ হয়ে সত্যের বাণীকে জাদুটোনা বা চক্রান্ত বলে সাধারণ মানুষকে বিভ্রান্ত করার চেষ্টা করে।",
    meta_en: "Defensive rationalization: confronting undeniable coherence, dogmatists mischaracterize profound eloquence as psychological deception (Sihr).",
    lexicon: "سِحْرٌ (siḥr): sorcery, manipulation, enchantment; كَافِرُونَ (kāfirūn): rejecters, deniers."
  },
  31: {
    bn: "আর তারা উদ্ধত হয়ে বলল: 'এই কুরআন কেন দুই প্রধান জনপদের কোনো প্রভাবশালী ধনকুবের ব্যক্তির ওপর অবতীর্ণ করা হলো না (লাওলা নুযযিলা হাযাল কুর'আনু 'আলা রাজুলিম মিনাল ক্বারইয়াতাইনি 'আজ়ীম - lawlā nuzzila hādhā l-qur'ānu 'alā rajulim mina l-qaryatayni 'aẓīm)?'",
    en: "And they objected: 'Why was this Qur'an not transmitted unto a prominent, wealthy oligarch from one of the two great metropolitan settlements?'",
    core_bn: "বস্তুবাদী দৃষ্টিভঙ্গিতে সত্যের মাপকাঠি নির্ধারণের ভুল",
    core_en: "Plutocratic bias: evaluating divine truth through metrics of social status and wealth",
    meta_bn: "বস্তুবাদী সমাজ মানুষের মূল্য নির্ধারণ করে তার বৈষয়িক সম্পত্তি দিয়ে, অথচ স্রষ্টার কাছে মূল মানদণ্ড হলো নৈতিক বিশুদ্ধতা ও আত্মিক শ্রেষ্ঠত্ব।",
    meta_en: "Plutocratic cognitive failure: conflating spiritual authority with socioeconomic power indices within elite demographic settlements.",
    lexicon: "ٱلْقَرْيَتَيْنِ (al-qaryatayn): the two townships (Makkah and Ta'if); عَظِيمٍ ('aẓīm): prominent, great in wealth/status."
  },
  32: {
    bn: "তারা কি তোমার প্রতিপালকের অনুগ্রহ ও নবুওয়াত বণ্টন করে (আহুম ইয়াক্বসিমূনা রাহমাতা রাব্বিকা - ahum yaqsimūna raḥmata rabbika)? পার্থিব জীবনে তাদের জীবিকা ও সংস্থান তো আমরাই তাদের মধ্যে বণ্টন করেছি (নাহনু ক্বাসামনা বায়নাহুম মা'ঈশাতাহুম - naḥnu qasamnā baynahum ma'īshatahum fil-ḥayāti d-dunyā), এবং আমরাই মর্যাদায় একের ওপর অন্যকে শ্রেণীবিন্যস্ত ও উন্নীত করেছি যাতে একে অপরের মাধ্যমে কর্মসংস্থান ও সেবা গ্রহণ করতে পারে (লিইয়াত্তাখিযা বা'দুহুম বা'দান সুখরিয়্যা - liyattakhidha ba'ḍuhum ba'ḍan sukhriyyā); আর তোমার প্রতিপালকের করুণা ও রহমত তারা যা পুঞ্জীভূত করে তা থেকে বহুগুণে শ্রেষ্ঠ (ওয়া রাহমাতু রাব্বিকা খাইরুম মিম্মা ইয়াজমা'ঊন - wa-raḥmatu rabbika khayrum mimmā yajma'ūn)।",
    en: "Is it they who apportion the sovereign mercy of your Sustainer? We alone have mathematically distributed among them their livelihood in the worldly life, and elevated some above others in strategic socioeconomic strata so that they may employ and serve one another in cooperative interdependence. Yet the transcendent mercy of your Sustainer is infinitely superior to all the material assets they accumulate.",
    core_bn: "অর্থনৈতিক স্তরবিন্যাস, পারস্পরিক সহযোগিতা ও ঐশী করুণার শ্রেষ্ঠত্ব",
    core_en: "Socioeconomic stratification and cooperative division of labor governed by cosmic mercy",
    meta_bn: "মানুষের দক্ষতা ও জীবিকার বৈচিত্র্য সমাজের ভারসাম্যপূর্ণ পারস্পরিক নির্ভরতা নিশ্চিত করে; কিন্তু আত্মিক শান্তি ও ঐশী জ্ঞান যেকোনো পার্থিব সম্পদের চেয়ে বহু উচ্চমানের।",
    meta_en: "Economic symbiosis and division of labor: differentiated competence enables functional societal ecosystems, while moral elevation remains the ultimate value.",
    lexicon: "يَقْسِمُونَ (yaqsimūn): apportion, distribute; مَعِيشَتَهُمْ (ma'īshatahum): their subsistence, livelihood; سُخْرِيًّا (sukhriyyā): in mutual service/subservience; يَجْمَعُونَ: they amass/accumulate."
  },
  34: {
    bn: "এবং তাদের গৃহের জন্য নির্মাণ করে দিতাম রাজকীয় সুরম্য দরজা ও সুসজ্জিত আসনসমূহ, যাতে তারা হেলান দিয়ে বিলাসিতায় বসত (ওয়া লিবুয়ূতিহিম আবওয়াবাও ওয়া সুরুরাম 'আলাইহা ইয়াত্তাকি'ঊন - wa-libuyūtihim abwāban wa-sururan 'alayhā yattaki'ūn);",
    en: "And for their residential dwellings, ornate portals and luxurious couches upon which they would recline;",
    core_bn: "পার্থিব বিলাসিতার ক্ষণস্থায়িত্ব ও তুচ্ছতা",
    core_en: "Ephemeral nature of architectural opulence and material luxury",
    meta_bn: "সোনারঙা প্রাসাদ বা বিলাসিতার প্রাচুর্য স্রষ্টার কাছে এতটাই নগণ্য যে যদি এতে মানুষ পথভ্রষ্ট না হতো, তবে অবিশ্বাসীদের ঘরে ঘরে তা অকাতরে ছড়িয়ে দেওয়া হতো।",
    meta_en: "Relative valuation: architectural luxury represents zero existential significance compared to moral integrity and transcendent truth.",
    lexicon: "أَبْوَابًا (abwāban): doors, grand portals; سُرُرًا (sururan): couches, thrones; يَتَّكِـُٔونَ (yattaki'ūn): they recline."
  },
  37: {
    bn: "আর এই ভ্রান্ত সহচরেরা মানুষকে পরম সত্যের সরল পথ থেকে বিভ্রান্ত ও বাধাগ্রস্ত করে (লাইয়াসুদ্দূনাহুম 'ানিস সাবীল - la-yaṣuddūnahum 'ani s-sabīl), অথচ মানুষ আত্মপ্রবঞ্চনায় নিমজ্জিত হয়ে ধারণা করে যে তারা সঠিক পথেই রয়েছে (ওয়া ইয়াহসাবূনা আন্নাহুম মুহ্তাদূন - wa-yaḥsabūna annahum muhtadūn)!",
    en: "And surely, these demonic impulses and deceptive influences actively obstruct them from the true systemic path, while the deluded victims rationalize and assume that they are rightly guided!",
    core_bn: "আত্মপ্রবঞ্চনা ও ভুল পথে থেকেও সঠিক মনে করার মনস্তাত্ত্বিক বিভ্রান্তি",
    core_en: "Cognitive delusion: ethical deviation masked as righteous guidance",
    meta_bn: "মানুষের সবচেয়ে বিপজ্জনক মানসিক অবস্থা হলো সত্যচ্যুত হয়েও নিজেকে সৎপথের পথিক মনে করা; অবচেতন পক্ষপাতিত্ব ও অহংকার মানুষকে এই চরম অন্ধত্বে ফেলে।",
    meta_en: "Psychological blindness: cognitive confirmation bias locks individuals into moral decay while their internal narrative masquerades as righteousness.",
    lexicon: "لَيَصُدُّونَهُمْ (layaṣuddūnahum): they divert/obstruct them; يَحْسَبُونَ (yaḥsabūn): they reckon, calculate, mistakenly assume; مُّهْتَدُونَ (muhtadūn): rightly guided."
  },
  38: {
    bn: "অবশেষে যখন সে আমাদের সমীপে উপস্থিত হবে তখন তার সেই কুপ্ররোচনাকারী সঙ্গীকে বলবে: 'হায় আফসোস! আমার ও তোমার মাঝে যদি উদয়াচল ও অস্তাচলের বিপুল দূরত্ব থাকত (বু'দাল মাশরিক্বাইনি - bu'da l-mashriqayn); কতই না নিকৃষ্ট সঙ্গী ছিলে তুমি (ফাবি'সাল ক্বারীন - fa-bi'sa l-qarīn)!'",
    en: "Until, when he finally arrives before Us at the cosmic reckoning, he laments unto his deceptive companion: 'Woe unto me! Would that there were between me and you the spatial expanse of the two horizons! How wretched a counterpart you are!'",
    core_bn: "ভ্রান্ত বন্ধুত্বের অনুশোচনা ও অনন্ত দূরত্বের আকাঙ্ক্ষা",
    core_en: "Terminal remorse over destructive companionship and spatial alienation",
    meta_bn: "দুনিয়ায় যারা পরস্পরকে অন্যায় কাজে উৎসাহিত করত, আখিরাতে তাদের মাঝেই চরম শত্রুতা ও ঘৃণা জন্ম নেবে।",
    meta_en: "Terminal relational regret: destructive behavioral feedback loops between toxic agents invert into intense mutual revulsion upon systemic exposure.",
    lexicon: "بُعْدَ الْمَشْرِقَيْنِ (bu'da l-mashriqayn): distance between the two horizons/extremities; بِئْسَ الْقَرِينُ (bi'sa l-qarīn): wretched companion/counterpart."
  },
  39: {
    bn: "আজকের দিনে তোমাদের কোনো হা-হুতাশ ও অজুহাত উপকারে আসবে না (ওয়া লাই ইয়ানফা'য়াকুমুল ইয়াওম - wa-lay yanfa'akumu l-yawm), যেহেতু তোমরা অন্যায় ও জুলুম করেছিলে; নিশ্চয় তোমরা সকলেই এই যৌথ শাস্তিতে সমঅংশীদার (আন্নাকুম ফিল 'আযাবি মুস্তারিকূন - annakum fil-'adhābi mushtarikūn)।",
    en: "And it will avail you nothing this Day, since you systematically committed catastrophic injustice, that you are collective partners in the punishment.",
    core_bn: "যৌথ অপরাধের যৌথ জবাবদিহিতা ও সান্ত্বনাহীন শাস্তি",
    core_en: "Zero mitigation in collective suffering: non-dilutable retribution for systemic injustice",
    meta_bn: "পার্থিব জীবনে বিপদে সঙ্গী থাকলে কষ্ট কমে, কিন্তু অনন্ত শাস্তির ক্ষেত্রে অন্যের উপস্থিতি কোনো সান্ত্বনা দেবে না, বরং তীব্রতা বাড়িয়ে দেবে।",
    meta_en: "Thermodynamic penalty: in collective moral failure, shared punishment does not disperse entropy; each actor bears full individualized accountability.",
    lexicon: "لَن يَنفَعَكُمُ (lay yanfa'akum): it will never profit/benefit you; ظَلَمْتُمْ (ẓalamtum): you committed injustice/oppression; مُشْتَرِكُونَ (mushtarikūn): joint partners, shared participants."
  },
  40: {
    bn: "তবে কি আপনি কোনো বধিরকে সত্যের ডাক শোনাতে পারবেন (আফা'আন্তা তুসমি'উস সুম্ম - afa'anta tusmi'u ṣ-ṣumm), কিংবা পথ দেখাতে পারবেন এমন অন্ধকে (আও তাহদিল 'উময়া - aw tahdi l-'umya) যে সুস্পষ্ট বিভ্রান্তিতে নিমজ্জিত রয়েছে (ওয়া মান কানা ফী দালা-লিম মুবীন - wa-man kāna fī ḍalālim mubīn)?",
    en: "Can you, then, cause the willfully deaf to perceive acoustics, or guide the spiritually blind and whoever is entrenched in manifest deviation?",
    core_bn: "ইচ্ছাকৃত অন্ধত্ব ও বধিরতার চিকিৎসাহীনতা",
    core_en: "Incurability of willful cognitive deafness and sensory denial",
    meta_bn: "শারীরিক অন্ধত্ব বা বধিরতার চেয়ে মারাত্মক হলো অন্তরের অন্ধত্ব; যে ব্যক্তি সত্য গ্রহণে ইচ্ছাকৃতভাবে চোখ-কান বন্ধ রাখে, তাকে কোনো যুক্তি দিয়েই আলোকিত করা সম্ভব নয়।",
    meta_en: "Epistemic blockade: agents who deliberately dismantle their cognitive sensory inputs (willful blindness) cannot process external analytical signals.",
    lexicon: "تُسْمِعُ الصُّمَّ (tusmi'u ṣ-ṣumm): make the deaf hear; تَهْدِي الْعُمْيَ (tahdi l-'umya): guide the blind; ضَلَالٍ مُّبِينٍ (ḍalālim mubīn): manifest divergence/error."
  },
  41: {
    bn: "অতঃপর আমরা যদি আপনাকে এই পার্থিব জীবন থেকে তুলে নিয়েও যাই (ফা-ইম্মা নাযহাবান্না বিকা - fa-immā nadh-habanna bik), তবুও নিশ্চয় আমরা তাদের কাছ থেকে ন্যায়সঙ্গত প্রতিফল গ্রহণ করবই (ফা-ইন্না মিনহুম মুনতাক্বিমূন - fa-innā minhum muntaqimūn);",
    en: "Even if We withdraw your physical presence through mortal termination, We will definitively exact systemic retribution upon them;",
    core_bn: "ঐশী ন্যায়ের নিশ্চয়তা ও অবিচল বিচার ব্যবস্থা",
    core_en: "Impartial cosmic justice independent of personal temporal presence",
    meta_bn: "ন্যায়ের বিধান কোনো ব্যক্তির উপস্থিতির ওপর নির্ভর করে না; সত্যের বিরুদ্ধাচারীরা তাদের কৃতকর্মের অনিবার্য পরিণতির মুখোমুখি হবেই।",
    meta_en: "Invariant systemic retribution: the cosmic balance functions autonomously; retribution against corruption executes regardless of individual lifespans.",
    lexicon: "نَذْهَبَنَّ بِكَ (nadh-habanna bik): We take you away/terminate your term; مُنتَقِمُونَ (muntaqimūn): exacters of retribution/justice."
  },
  42: {
    bn: "অথবা তাদের যে পরিণতির প্রতিশ্রুতি আমরা দিয়েছি তা যদি আপনার জীবদ্দশাতেই প্রত্যক্ষ করিয়ে দিই (আও নুরিয়ান্নাকাল্লাযী ওয়া'আদনাহুম - aw nuriyannaka lladhī wa'adnāhum), নিশ্চয় তাদের ওপর আমাদের রয়েছে পরিপূর্ণ কর্তৃত্ব ও অপ্রতিরোধ্য ক্ষমতা (ফা-ইন্না 'আলাইহিম মুক্বতাদিরূন - fa-innā 'alayhim muqtadirূন)।",
    en: "Or whether We demonstrate unto you that consequence which We have guaranteed them—for indeed, We hold absolute, total sovereignty over them.",
    core_bn: "ঐশী সার্বভৌম ক্ষমতার পূর্ণাঙ্গ নিয়ন্ত্রণ",
    core_en: "Absolute omnipotent jurisdiction over human consequences",
    meta_bn: "স্রষ্টার ক্ষমতা যেকোনো সময়ে কার্যকর হতে পারে; তাঁর বিচারপ্রক্রিয়া সময়ের গণ্ডিতে আবদ্ধ নয়।",
    meta_en: "Deterministic mastery: divine sovereignty (Muqtadirun) guarantees complete convergence between empirical prophecy and historical reality.",
    lexicon: "نُرِيَنَّكَ (nuriyannaka): We show you; وَعَدْنَاهُمْ (wa'adnāhum): We promised/warned them; مُقْتَدِرُونَ (muqtadirūn): possessing omnipotent mastery/control."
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
console.log(`Successfully updated ${count} ayahs in Surah 43 (Part 1).`);

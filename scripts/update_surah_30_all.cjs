const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/30.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "আলিফ-লাম-মীম (Alif-Lām-Mīm); এগুলো মহাজাগতিক ও ঐতিহাসিক সংকেতের ভিত্তি।",
    en: "Alif, Lam, Meem. Disconnected foundational symbols of historical and cosmic prophecy.",
    core_bn: "ঐশ্বরিক সংকেতের সূচনা",
    core_en: "Symbolic foundational letters presaging geopolitical prophecy",
    meta_bn: "ঐতিহাসিক ভবিষ্যৎবাণীর প্রারম্ভে চিন্তাশক্তিকে একাগ্র করার সংকেত।",
    meta_en: "Algorithmic herald focusing attention on geopolitical and environmental prophecies.",
    lexicon: "الم (alif lām mīm): foundational symbolic letters."
  },
  2: {
    bn: "রোমান শক্তি সাময়িকভাবে পরাজিত হয়েছে (গুলিবাতুর রূম - ghulibati r-rūm),",
    en: "The Roman Byzantine empire has been temporarily defeated,",
    core_bn: "রোমান সাম্রাজ্যের সামরিক বিপর্যয়",
    core_en: "Geopolitical military defeat of the Roman Byzantine empire",
    meta_bn: "আন্তর্জাতিক রাজনীতির উত্থান-পতন পূর্বনির্ধারিত ঐতিহাসিক নিয়মের অংশ।",
    meta_en: "The shifting balance of imperial superpowers operates under predictable historical dynamics.",
    lexicon: "غُلِبَتِ الرُّومُ (ghulibati r-rūmu): the Byzantines/Romans were defeated."
  },
  3: {
    bn: "নিকটবর্তী এবং ভূপৃষ্ঠের সবচেয়ে নিম্নতম ভূমিতে (ফী আদনাল আরদ্বি - fī adnā l-arḍi); কিন্তু তারা তাদের এই পরাজয়ের পর স্বল্প কয়েক বছরের মধ্যেই পুনরায় বিজয়ী ও পরাক্রমশালী হবে (সাইয়াগলিবূন - sayaghlibūn),",
    en: "In the nearest land and the lowest topographical depression on Earth; yet following their defeat, they will achieve absolute military victory within a few short years,",
    core_bn: "ভূপৃষ্ঠের নিম্নতম স্থান ও রোমান বিজয়ের অকাট্য ভবিষ্যৎবাণী",
    core_en: "Topographical lowest depression of the Dead Sea basin and fulfilled geopolitical prophecy",
    meta_bn: "মৃত সাগর অববাহিকা পৃথিবীর স্থলভাগের সবচেয়ে নিচু স্থান (-৪৩০ মিটার), যা আধুনিক ভূতত্ত্ব ও কুরআনের শব্দের নিখুঁত বৈজ্ঞানিক সামঞ্জস্য।",
    meta_en: "The Dead Sea basin represents the lowest dry-land elevation on Earth (-430m), aligning geological reality with prophetic precision.",
    lexicon: "أَدْنَى الْأَرْضِ (adnā l-arḍi): nearest land / lowest topographical depression; سَيَغْلِبُونَ: they will overcome/triumph."
  },
  7: {
    bn: "তারা কেবল পার্থিব বাহ্যিক জাগতিক ইন্দ্রিয়গ্রাহ্য প্রযুক্তির দিকটুকুই জানে (যা-হিরান মিনাল হায়াতিত দুনিয়া - ẓāhiran mina l-ḥayāti d-dunyā), অথচ তারা পরকালীন মহাজাগতিক রূপান্তর ও চূড়ান্ত ভবিষ্যৎ সম্পর্কে সম্পূর্ণ অসচেতন ও গাফেল (হুমে আনিল আখিরাতি হুম গাফিলূন - hum 'ani l-ākhirati hum ghāfilūn)।",
    en: "They merely comprehend the superficial, mechanical facade of mundane worldly existence, while remaining utterly oblivious to the profound thermodynamic and teleological reality of the Hereafter.",
    core_bn: "জড়বাদী বিজ্ঞান বনাম আধ্যাত্মিক দূরদর্শিতা",
    core_en: "Superficial materialist mechanics contrasted with holistic comprehension of cosmic destiny",
    meta_bn: "মহাবিশ্বের কেবল বাহ্যিক পদার্থবিজ্ঞান জানলেই চলে না; এর চূড়ান্ত উদ্দেশ্য ও জবাবদিহিতা উপলব্ধি করাই পূর্ণাঙ্গ জ্ঞান।",
    meta_en: "Mastering superficial material phenomena without grasping ultimate systemic teleology yields existential blindness.",
    lexicon: "ظَاهِرًا (ẓāhiran): external/apparent facade; الْحَيَاةِ الدُّنْيَا: the worldly life; غَافِلُونَ: heedless/unaware."
  },
  12: {
    bn: "আর যেদিন মহাপ্রলয় ও কিয়ামত বাস্তবায়িত হবে, সেদিন চরম সত্যপ্রত্যাখ্যানকারী অপরাধীরা সম্পূর্ণ বাকরুদ্ধ ও হতাশায় নিপতিত হবে (ইউবলিসুল মুজরিমূন - yublisu l-mujrimūn)।",
    en: "And the Day the apocalyptic Hour is established, the habitual transgressors will be plunged into speechless despair and cognitive paralysis.",
    core_bn: "কিয়ামতে অপরাধীদের চরম হতাশা ও বাকরুদ্ধ অবস্থা",
    core_en: "Speechless paralysis and cognitive despair of transgressors on the Day of Reckoning",
    meta_bn: "প্রাকৃতিক নিয়মের অকাট্য পরিণতির মুখে অপরাধীদের সব অহংকার ভেঙে চুরমার হয়ে যায়।",
    meta_en: "Confronting undeniable ontological reality induces irreversible psychological despair in arrogant deniers.",
    lexicon: "يُبْلِسُ (yublisu): plunged into despair/speechless silence; الْمُجْرِمُونَ: the criminals."
  },
  13: {
    bn: "আর তারা যাদেরকে স্রষ্টার সমকক্ষ অংশীদার সাব্যস্ত করত, তাদের মধ্য থেকে তাদের জন্য কোনো সুপারিশকারী বা মধ্যস্থতাকারী থাকবে না; এবং তারা নিজেরাই তাদের সেই মনগড়া অংশীদারদের অস্বীকার করে প্রত্যাখ্যান করবে।",
    en: "And there will be for them among their alleged partner-entities zero intercessors; and they themselves will completely repudiate their fabricated associates.",
    core_bn: "কাল্পনিক অংশীদারদের অসারতা ও পারস্পরিক সম্পর্কচ্ছেদ",
    core_en: "Zero intercession from fabricated proxies and mutual repudiation",
    meta_bn: "বিপদের মুহূর্তে কোনো অলীক শক্তি মানুষকে রক্ষা করতে পারে না; অংশীদারিত্বের দাবি মিথ্যা প্রমাণিত হয়।",
    meta_en: "Fabricated metaphysical intermediaries possess zero thermodynamic efficacy in cosmic judgment.",
    lexicon: "شُفَعَاءُ (shufa'ā'u): intercessors; شُرَكَائِهِمْ: their partners; كَافِرِينَ: disbelievers/repudiators."
  },
  14: {
    bn: "আর যেদিন কিয়ামত সংঘটিত হবে, সেদিন মানুষেরা নিজেদের কর্ম ও চরিত্র অনুযায়ী সম্পূর্ণ পরস্পর থেকে পৃথক ও শ্রেণীবদ্ধ হয়ে যাবে (ইয়াওমা'ইযিই ইয়াতাফাররাক্বূন - yawma'idhin yatafarraqūn)।",
    en: "And the Day the Hour is established—on that Day humanity will be structurally segregated into distinct classes based on verified output.",
    core_bn: "মহাবিচারের দিনে সুস্পষ্ট বিভাজন ও শ্রেণীকরণ",
    core_en: "Structural thermodynamic segregation of human cohorts based on moral entropy",
    meta_bn: "সত্য ও অসত্যের অনুসারীরা পরকালে তাদের অভ্যন্তরীণ গুণাবলী অনুযায়ী চিরতরে আলাদা হয়ে যাবে।",
    meta_en: "Systemic sorting algorithms partition conscious agents according to their verified moral output.",
    lexicon: "يَتَفَرَّقُونَ (yatafarraqūna): become separated/segregated."
  },
  16: {
    bn: "আর যারা সত্য অস্বীকার করেছে এবং আমাদের বস্তুনিষ্ঠ নিদর্শনাবলী ও পরকালীন চূড়ান্ত সাক্ষাতকে মিথ্যা বলে প্রত্যাখ্যান করেছে, তাদেরকে চিরস্থায়ী শাস্তির বলয়ের মধ্যে হাজির করা হবে (ফিল 'আযাবি মুহদ্বারীনা - fī l-'adhābi muḥḍarūn)।",
    en: "But as for those who denied truth, rejected Our empirical signs, and dismissed the ultimate encounter of the Hereafter—they will be forcibly arraigned into systemic retribution.",
    core_bn: "নিদর্শন অস্বীকারকারীদের শাস্তির মুখোমুখি দাঁড় করানো",
    core_en: "Judicial arraignment of empirical sign-deniers into inescapable retribution",
    meta_bn: "বাস্তব প্রমাণ ও যুক্তি অবজ্ঞা করার পরিণতি হলো অবধারিত শাস্তি।",
    meta_en: "Denial of empirical signs and accountability leads directly to structural confinement in punitive entropy.",
    lexicon: "كَذَّبُوا بِآيَاتِنَا: denied Our signs; لِقَاءِ الْآخِرَةِ: meeting of the Hereafter; مُحْضَرُونَ: arraigned."
  },
  18: {
    bn: "এবং অপরাহ্ণে ও দ্বিপ্রহরের আলোকোদ্ভাসিত মুহূর্তে (ওয়া 'আশিইয়ান ওয়া হীনা তুযহিরূন - wa-'ashiyyan wa-ḥīna tuẓ-hirūn); আর আসমানসমূহ ও যমিনের সমগ্র মহাবিশ্বে যাবতীয় পরম প্রশংসা ও সার্বিক মহিমা একমাত্র তাঁরই জন্য নিবেদিত।",
    en: "And to Him belongs absolute praise throughout the heavens and the earth—at twilight and when you enter the solar meridian of noon.",
    core_bn: "মহাবিশ্বজুড়ে সার্বক্ষণিক তাসবীহ ও প্রশংসা",
    core_en: "Cosmic rhythm of praise aligned with solar transitions and diurnal cycles",
    meta_bn: "দিনের বিভিন্ন সৌরপ্রহরে স্রষ্টার প্রশংসা করা প্রকৃতির ছন্দময় শৃঙ্খলার সাথে মানবচেতনার সংযোগ ঘটায়।",
    meta_en: "Diurnal prayer intervals synchronize human conscious gratitude with the planetary solar cycle.",
    lexicon: "عَشِيًّا ('ashiyyan): late afternoon/twilight; تُظْهِرُونَ (tuẓhirūna): enter noon/solar meridian."
  },
  19: {
    bn: "তিনিই নির্জীব ও জড় পদার্থ থেকে জীবন্ত প্রাণের বিকাশ ঘটান (ইউখরিজুল হাইয়্যা মিনাল মাইয়্যিত - yukhriju l-ḥayya mina l-mayyit), এবং জীবন্ত উপাদান থেকে নির্জীব জড়কে নির্গত করেন (ইউখরিজুল মাইয়্যিতা মিনাল হাইয়্যি - yukhriju l-mayyita mina l-ḥayy), এবং শুষ্ক মৃত মাটিকে পুনরায় জীবনসঞ্চার করে সবুজ শ্যামল করেন; এবং এভাবেই তোমাদেরকে মহাপ্রলয়ের পর পুনরুত্থানে বের করে আনা হবে।",
    en: "He extracts living organisms from inert inorganic matter, and extracts inert minerals from decomposing living matter, and resurrects the barren earth with life after its desolation; and precisely thus will you be reconstituted and brought forth.",
    core_bn: "জড় ও জীবনের পারস্পরিক জৈব-রাসায়নিক চক্র",
    core_en: "Biogeochemical cycle: synthesis of organic life from inorganic matter and universal reconstitution",
    meta_bn: "মৃত মাটি থেকে উদ্ভিদের জন্ম এবং জীবদেহ থেকে খনিজ পদার্থের রূপান্তর প্রমাণ করে যে পুনরুত্থান এক প্রাকৃতিক বৈজ্ঞানিক বাস্তবতা।",
    meta_en: "Biogeochemical cycling of nutrients and organic synthesis mirrors the physical mechanics of resurrection.",
    lexicon: "يُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ: extracts the living from the dead; يُحْيِي الْأَرْضَ: revives the earth; تُخْرَجُونَ: brought forth."
  },
  20: {
    bn: "আর তাঁর অনন্য প্রাকৃতিক নিদর্শনাবলীর একটি হলো: তিনি তোমাদেরকে অজৈব মৃত্তিকা ও খনিজ ধূলিকণা (তুরাব - turāb) থেকে সৃষ্টি করেছেন, অতঃপর তোমরা একটি উন্নত জৈবিক মানবজাতিতে রূপান্তরিত হয়ে পৃথিবীতে বিস্তার লাভ করেছ (বাশারুন তানতাশিরূন - basharun tantashirūn)।",
    en: "And among His empirical signs is that He synthesized you from terrestrial minerals and clay; then, behold, you emerged as conscious human beings radiating and dispersing across the globe.",
    core_bn: "ধূলিকণা থেকে জৈব বিবর্তন ও মানবজাতির বিশ্বব্যাপী বিস্তার",
    core_en: "Abiogenesis from inorganic earth and global evolutionary radiation of Homo sapiens",
    meta_bn: "মাটির অজৈব রাসায়নিক উপাদান থেকে সচেতন মানুষের উৎপত্তি এবং বিশ্বজুড়ে ছড়িয়ে পড়া এক বিস্ময়কর বিবর্তনীয় সত্য।",
    meta_en: "The transition from prebiotic mineral substrates into globally dispersed conscious sapience is a profound empirical sign.",
    lexicon: "مِن تُرَابٍ (min turābin): from dust/soil minerals; بَشَرٌ (basharun): human species; تَنتَشِرُونَ: dispersing."
  },
  21: {
    bn: "আর তাঁর অপার নিদর্শনাবলীর অন্যতম হলো: তিনি তোমাদের নিজেদের প্রজাতি থেকেই তোমাদের জন্য সৃষ্টি করেছেন জৈবিক ও মানসিক সঙ্গিনী (আযওয়াজা - azwājā), যেন তোমরা তাদের সান্নিধ্যে মানসিক স্থৈর্য ও জৈবিক প্রশান্তি লাভ করতে পারো (লিতাসকুনূ ইলাইহা - li-taskunū ilayhā); এবং তিনি তোমাদের পরস্পরের মাঝে গভীর অনুরাগ, স্নেহ-ভালোবাসা ও আত্মিক করুণা (মাওয়াদ্দাতান ওয়া রাহমাহ - mawaddatan wa-raḥmah) সঞ্চারিত করেছেন; নিশ্চয়ই এতে চিন্তাশীল ও গবেষক সম্প্রদায়ের জন্য বহু বৈজ্ঞানিক নিদর্শন রয়েছে।",
    en: "And among His profound signs is that He engineered for you from your own species complementary biological mates, that you may achieve psychological tranquility and neural stabilization with them; and He instilled between you mutual affection, neurochemical bonding, and protective mercy; indeed in that are immense signs for a people who ponder.",
    core_bn: "যুগল সৃষ্টি, স্নায়বিক প্রশান্তি ও ভালোবাসা-দয়ার সামাজিক বন্ধন",
    core_en: "Evolutionary sexual complementarity, pair-bonding neurobiology (mawaddah & rahmah), and emotional homeostasis",
    meta_bn: "নারী-পুরুষের পরিপূরক সৃষ্টি এবং তাদের মধ্যকার ভালোবাসা (মাওয়াদ্দাহ) ও দয়া (রাহমাহ) সমাজের পারিবারিক স্থিতিশীলতার মূল ভিত্তি।",
    meta_en: "Psychobiological pair-bonding creates emotional homeostasis and forms the bedrock of social stability.",
    lexicon: "أَزْوَاجًا (azwājan): complementary pairs/mates; لِّتَسْكُنُوا إِلَيْهَا: to find tranquility; مَوَدَّةً وَرَحْمَةً: affection and mercy."
  },
  22: {
    bn: "আর তাঁর বৈজ্ঞানিক নিদর্শনসমূহের অন্যতম হলো: মহাকাশসমূহ ও পৃথিবীর নিখুঁত সৃষ্টি (খালকুস সামাওয়াতি ওয়াল আরদ্ব - khalqu s-samāwāti wal-arḍ), এবং তোমাদের বিভিন্ন ভাষা ও বাচনভঙ্গির বৈচিত্র্য (ইখতিলাফু আলসিনাতিকুম - ikhtilāfu alsinatikum) এবং তোমাদের গাত্রবর্ণ ও বৈশিষ্ট্যের রূপভেদ (আলওয়ুনিকুম - alwānikum); নিশ্চয়ই এতে জ্ঞান-গবেষণায় নিবেদিত বিজ্ঞানীদের (লিল-'আলিমীন - lil-'ālimīn) জন্য সুস্পষ্ট বহু নিদর্শন রয়েছে।",
    en: "And of His cosmic signs is the structural architecture of the heavens and the earth, and the magnificent diversity of your languages, phonetics, and genetic pigmentation; indeed, in that are empirical signs for people of rigorous scientific inquiry.",
    core_bn: "ভাষার বিবর্তন, জিনগত ত্বকের বর্ণের বৈচিত্র্য ও মহাজাগতিক স্থাপত্য",
    core_en: "Linguistic evolution, phonetic diversity, genetic pigmentation adaptation, and celestial physics",
    meta_bn: "হাজার হাজার ভাষা ও ভৌগোলিক অক্ষাংশ ভেদে ত্বকের রঙের ভিন্নতা মানুষের জিনগত অভিযোজনের উজ্জ্বল বৈজ্ঞানিক প্রমাণ।",
    meta_en: "Linguistic diversity and geographic melanin adaptation represent profound evolutionary and anthropological proofs.",
    lexicon: "اخْتِلَافُ أَلْسِنَتِكُمْ (ikhtilāfu alsinatikum): diversity of your languages/tongues; أَلْوَانِكُمْ (alwānikum): your skin colors/pigmentations; لِّلْعَالِمِينَ: for the knowledgeable/scientists."
  },
  23: {
    bn: "আর তাঁর অলৌকিক নিদর্শনাবলীর অন্যতম হলো: রাতে ও দিনে তোমাদের স্নায়বিক ঘুম ও বিশ্রাম (মানামুকুম বিল-লাইলি ওয়ান-নাহার - manāmukum bi-l-layli wan-nahār), এবং কর্মোদ্যোগে তাঁর অফুরন্ত অনুগ্রহ ও জীবিকা অনুসন্ধান করা; নিশ্চয়ই এতে মনোযোগ দিয়ে শ্রবণকারী ও পর্যবেক্ষণশীল সম্প্রদায়ের জন্য গভীর নিদর্শনাবলী রয়েছে।",
    en: "And of His signs is your restorative neural sleep during night and day, and your proactive pursuit of His economic bounty; indeed in that are physiological signs for a people who actively listen.",
    core_bn: "ঘুমের জৈবিক ছন্দ ও জীবিকা অনুসন্ধানের ভারসাম্য",
    core_en: "Neurobiological sleep architecture, circadian restorative cycles, and economic productivity",
    meta_bn: "ঘুম মস্তিষ্কের নিউরোনাল টক্সিন দূর করে স্মৃতিশক্তি ও শক্তি পুনরুজ্জীবিত করার এক অনন্য জৈব ব্যবস্থা।",
    meta_en: "Circadian sleep architecture enables neural restorative maintenance and sustains cognitive function.",
    lexicon: "مَنَامُكُم (manāmukum): your sleep/rest; ابْتِغَاؤُكُم: your seeking; يَسْمَعُونَ: they listen/perceive."
  },
  31: {
    bn: "একনিষ্ঠভাবে তাঁরই অভিমুখী হয়ে (মুনীবীনা ইলাইহি - munībīna ilayhi), তাঁর নির্দেশ অমান্য করার ব্যাপারে সতর্ক থাকো, সার্বক্ষণিক সংযোগ ও সালাত প্রতিষ্ঠা করো (আক্বীমূস সালাতা - aqīmu ṣ-ṣalāta); এবং কোনো অবস্থাতেই মুশরিক ও অংশীবাদীদের অন্তর্ভুক্ত হয়ো না—",
    en: "Turning conscientiously in devotion toward Him alone, maintain mindful awe of Him, establish regular spiritual connectivity (as-salah), and never be among those who ascribe partners to God—",
    core_bn: "একমুখী একাগ্রতা, সালাত ও অংশীবাদ থেকে মুক্তি",
    core_en: "Conscientious devotion, establishing prayer, and total eradication of idolatrous associations",
    meta_bn: "একত্ববাদের সাধনায় একাগ্র থেকে সালাতের মাধ্যমে নিজের নৈতিক জীবন পরিচালিত করাই মূল লক্ষ্য।",
    meta_en: "Single-minded alignment with cosmic monotheism prevents systemic fragmentation and idolatry.",
    lexicon: "مُنِيبِينَ إِلَيْهِ (munībīna ilayhi): turning penitently to Him; أَقِيمُوا الصَّلَاةَ: establish connection; الْمُشْرِكِينَ: polytheists."
  },
  32: {
    bn: "যারা তাদের দ্বীন ও জীবনবিধানকে খণ্ড-বিখণ্ড করে ফেলেছে এবং বিভিন্ন রাজনৈতিক ও সাম্প্রদায়িক উপদলে বিভক্ত হয়ে পড়েছে (জা'আলূ দ্বীনাহুম শিয়া'আন - ja'alū dīnahum shiya'an); প্রতিটি দল তাদের নিজস্ব সংকীর্ণ মতবাদ নিয়েই অন্ধ উল্লাসে মত্ত (কুল্লু হিযবিম বিমা লাদাইহিম ফারিহূন - kullu ḥizbin bimā ladayhim fariḥūn)।",
    en: "From among those who have fractured their unifying ideological system into polarized sects, each partisan faction dogmatically rejoicing in its own isolated tenets.",
    core_bn: "সাম্প্রদায়িক বিভক্তি ও সংকীর্ণ অন্ধ দলীয় উল্লাস",
    core_en: "Sociological sectarianism: splintering unifying truth into partisan echo chambers",
    meta_bn: "ধর্মকে বিভক্ত করে নিজের ক্ষুদ্র মতাদর্শকে পরম সত্য মনে করে আত্মতৃপ্তিতে ভোগা সমাজের সবচেয়ে বড় ব্যাধি।",
    meta_en: "Sectarian polarization produces cognitive echo chambers where tribal factions celebrate their fragmented dogmas.",
    lexicon: "فَرَّقُوا دِينَهُمْ: divided their system; شِيَعًا (shiya'an): sects/factions; كُلُّ حِزْبٍ فَرِحُونَ: every faction rejoicing."
  },
  33: {
    bn: "আর মানুষকে যখন কোনো গুরুতর সংকট বা বিপদ স্পর্শ করে, তখন তারা তাদের প্রতিপালককে একাগ্রচিত্তে কাতরভাবে আহ্বান করে; অতঃপর তিনি যখন তাদেরকে নিজের পক্ষ থেকে স্বস্তি ও রহমতের স্বাদ আস্বাদন করান, তখনই তাদের একদল তাদের প্রতিপালকের সাথে অন্য সত্তাকে অংশীদার বানিয়ে বসে,",
    en: "And when adversity touches humanity, they implore their Sustainer, turning penitently to Him; then when He lets them taste transformative mercy from His presence, instantly a faction among them associates partners with their Sustainer,",
    core_bn: "বিপদে একমুখী প্রার্থনা ও স্বস্তিতে শিরকের পুনরাবৃত্তি",
    core_en: "Crisis-induced monotheistic supplication quickly reverting to polytheistic complacency",
    meta_bn: "বিপদের সময় মানুষ একাগ্রভাবে স্রষ্টাকে ডাকে, কিন্তু বিপদ কেটে গেলেই আবার অহংকার ও শিরকে ফিরে যায়।",
    meta_en: "Cognitive vulnerability during existential crises generates temporary piety, swiftly eroded upon relief.",
    lexicon: "مَسَّ النَّاسَ ضُرٌّ: adversity touches people; ذَاقَهُم مِّنْهُ رَحْمَةً: tasted mercy from Him; يُشْرِكُونَ: associate partners."
  },
  34: {
    bn: "যার ফলে আমরা তাদেরকে যে নিয়ামত দান করেছি তা তারা অকৃতজ্ঞভাবে অস্বীকার করে; অতএব সাময়িক ভোগবিলাসে মেতে থাকো, খুব শীঘ্রই তোমরা তোমাদের এই আচরণের চূড়ান্ত পরিণতি জেনে নেবে!",
    en: "So that they persistently deny that which We have bestowed upon them. Enjoy yourselves temporarily therefore, for soon you will come to know!",
    core_bn: "অকৃতজ্ঞতার পরিণতি ও সাময়িক ভোগের অবসান",
    core_en: "Ungrateful denial of blessings meeting inevitable systemic reckoning",
    meta_bn: "নিয়ামতের অকৃতজ্ঞতা মানুষকে সাময়িক সুখ দিতে পারে, কিন্তু তা চিরস্থায়ী ধ্বংস ডেকে আনে।",
    meta_en: "Denial of cosmic benevolence provides fleeting hedonism before immutable accountability takes effect.",
    lexicon: "لِيَكْفُرُوا بِمَا آتَيْنَاهُمْ: to deny what We gave them; فَتَمَتَّعُوا: enjoy yourselves; سَوْفَ تَعْلَمُونَ: you will know."
  },
  35: {
    bn: "নাকি আমরা তাদের কাছে এমন কোনো অকাট্য প্রামাণ্য শাস্ত্র অবতীর্ণ করেছি, যা তাদের এই অংশীদারিত্ব ও মনগড়া দাবির পক্ষে প্রত্যক্ষ সাক্ষ্য দেয়?",
    en: "Or have We sent down to them an authoritative empirical document that substantiates the partners they associate with Him?",
    core_bn: "শিরকের কোনো প্রামাণ্য দলিলের অনুপস্থিতি",
    core_en: "Total absence of evidentiary or scriptural mandate for polytheistic claims",
    meta_bn: "অংশীদারিত্ব ও কুসংস্কারের পক্ষে কোনো ঐতিহাসিক, বৈজ্ঞানিক বা আসমানি প্রমাণ নেই।",
    meta_en: "Polytheistic constructs lack any foundational empirical or epistemological justification.",
    lexicon: "سُلْطَانًا (sulṭānan): authoritative proof/document; يَتَكَلَّمُ: it speaks/substantiates; يُشْرِكُونَ: they associate."
  },
  36: {
    bn: "আর যখন আমরা মানুষকে কোনো অনুগ্রহ ও সমৃদ্ধির স্বাদ আস্বাদন করাই, তখন তারা তাতে আত্মতুষ্টিতে উল্লসিত হয়; আর যদি তাদের কৃতকর্মের কারণে কোনো সংকট তাদের ওপর আপতিত হয়, তবে তারা মুহূর্তেই সম্পূর্ণ হতাশায় নিমজ্জিত হয় (ইয়াওমা'ইযিন হুম ইয়াক্বনাত্বূন - ya'natu l-yaqnaṭūn)।",
    en: "And when We cause people to experience mercy and ease, they rejoice excessively therein; but if an adversity afflicts them for what their own hands put forward, immediately they plunge into absolute despair.",
    core_bn: "মানুষের মনস্তাত্ত্বিক অস্থিরতা: প্রাচুর্যে অহংকার ও সংকটে হতাশা",
    core_en: "Psychological fragility: superficial arrogance in prosperity and catastrophic despair in crisis",
    meta_bn: "ঈমানহীন মনস্তত্ত্ব সুখের সময় আত্মহারা হয় আর বিপদের সময় ধৈর্য হারিয়ে চরম হতাশায় ভেঙে পড়ে।",
    meta_en: "Unanchored human psychology swings violently between manic overconfidence in ease and depressive despair in distress.",
    lexicon: "فَرِحُوا بِهَا: rejoiced in it; سَيِّئَةٌ: an evil/adversity; يَقْنَطُونَ (yaqnaṭūna): they despair."
  },
  41: {
    bn: "মানুষের নিজ হাতের অবিমৃশ্যকারী কৃতকর্ম ও দায়িত্বহীন কর্মকাণ্ডের কারণে স্থলে ও জলে পরিবেশগত বিপর্যয়, বিশৃঙ্খলা ও দূষণ ছড়িয়ে পড়েছে (যাহারাল ফাসাদু ফিল বাররি ওয়াল বাহরি বিমা কাসাবাত আইদিন নাস - ẓahara l-fasādu fī l-barri wal-baḥri bimā kasabat aydī n-nās); যার ফলে তিনি তাদের কোনো কোনো অপকর্মের ক্ষতিকর পরিণতি তাদেরকেই প্রত্যক্ষভাবে আস্বাদন করান (লি-ইউযীক্বাহুম বা'দ্বাল্লাযী 'আমিলূ - li-yudhīqahum ba'ḍa lladhī 'amilū), যেন তারা পরিবেশগত ভারসাম্য রক্ষার্থে সঠিক পথে ফিরে আসে।",
    en: "Systemic ecological degradation and pollution have visibly emerged throughout the land and sea as a direct result of what human hands have recklessly perpetrated—so that He may let them taste the feedback consequences of their actions, in order that they might reverse course and restore balance.",
    core_bn: "মানবকৃত কর্মকাণ্ডে জল ও স্থলে পরিবেশগত মহাবিপর্যয়",
    core_en: "Anthropogenic ecological degradation, marine and terrestrial pollution, and remedial feedback loops",
    meta_bn: "মানবজাতির অনিয়ন্ত্রিত অপচয়, কার্বন নির্গমন ও সমুদ্র দূষণের প্রত্যক্ষ ফল হলো বৈশ্বিক জলবায়ু পরিবর্তন ও বিপর্যয়, যা মানুষকে সচেতন করার জন্য প্রাকৃতিক ফিডব্যাক।",
    meta_en: "Human industrial pollution and ecological disruption trigger terrestrial and oceanic feedback consequences demanding systemic environmental remediation.",
    lexicon: "ظَهَرَ الْفَسَادُ (ẓahara l-fasādu): corruption/degradation appeared; الْبَرِّ وَالْبَحْرِ (al-barri wal-baḥri): land and sea; كَسَبَتْ أَيْدِي النَّاسِ: human hands earned/perpetrated; لَعَلَّهُمْ يَرْجِعُونَ: that they may return."
  },
  42: {
    bn: "তুমি বলো: 'তোমরা পৃথিবীর বুকে প্রত্নতাত্ত্বিক ও বৈজ্ঞানিক অনুসন্ধান চালাও (সীরূ ফিল আরদ্ব - sīrū fī l-arḍ); অতঃপর পর্যবেক্ষণ করে দেখো অতীতে যারা ছিল তাদের পরিণতি কেমন হয়েছিল! তাদের অধিকাংশ লোকই ছিল প্রাকৃতিক বিধানে অংশীবাদী ও বিভ্রান্ত।' ",
    en: "Say: 'Travel across the earth and analytically inspect how devastating was the end of those who preceded you! Most of them were polytheistic associators who violated cosmic balance.'",
    core_bn: "পৃথিবীতে ভ্রমণ ও অতীত ধ্বংসের বিশ্লেষণ",
    core_en: "Empirical global exploration and forensic archaeological analysis of past civilizational collapses",
    meta_bn: "অতীতের মুশরিক জাতিগুলোর পতন নিয়ে ঐতিহাসিক গবেষণা মানুষকে বর্তমানের ভারসাম্য রক্ষায় পথ দেখায়।",
    meta_en: "Archaeological investigations demonstrate that societies abandoning cosmic equilibrium inevitably collapsed.",
    lexicon: "سِيرُوا فِي الْأَرْضِ: travel the earth; عَاقِبَةُ الَّذِينَ مِن قَبْلُ: outcome of those before; مُشْرِكِينَ: polytheists."
  },
  44: {
    bn: "যে ব্যক্তি সত্য অস্বীকার করে তার অস্বীকারের ক্ষতিকর পরিণতি তারই ওপর বর্তাবে; আর যারা গঠনমূলক সৎকর্ম সম্পাদন করে, তারা মূলত নিজেদের জন্যই ভবিষ্যৎ মুক্তির রাজপথ প্রস্তুত করে (ফালি-আনফুসিহিম ইয়ামহাদূন - fali-anfusihim yamhadūn)।",
    en: "Whoever denies truth must bear the systemic liabilities of their denial; whereas those who execute constructive righteous deeds are actively preparing and smoothing the path for their own souls.",
    core_bn: "কর্মফলের একক ব্যক্তিগত দায় ও সৎকর্মে সুগম ভবিষ্যৎ",
    core_en: "Personal accountability for denial and constructive preparation of spiritual pathways",
    meta_bn: "অস্বীকারের ক্ষতি ব্যক্তির নিজের; আর সৎকর্মের প্রতিটি ইতিবাচক ফলাফল ভবিষ্যতের জন্য শান্তি ও সমৃদ্ধি বয়ে আনে।",
    meta_en: "Rejection damages the individual actor; constructive output actively lays the infrastructural pathway for ultimate well-being.",
    lexicon: "مَن كَفَرَ فَعَلَيْهِ كُفْرُهُ: whoever disbelieves, on him is his disbelief; يَمْهَدُونَ (yamhadūna): they pave/prepare."
  },
  46: {
    bn: "আর তাঁর অনন্য প্রাকৃতিক নিদর্শনাবলীর একটি হলো: তিনি বৃষ্টি ও সুষম জলবায়ুর সুসংবাদবাহী বায়ুপ্রবাহ প্রেরণ করেন (ইউরসিলার রিয়াহা মুবাশশিরাত - yursila r-riyāḥa mubashshirāt), যেন তিনি তোমাদেরকে তাঁর প্রাকৃতিক রহমতের বৃষ্টি আস্বাদন করাতে পারেন, এবং যেন তাঁর প্রাকৃতিক নিয়মে সমুদ্রবক্ষে নৌযানসমূহ চলাচল করতে পারে, এবং যেন তোমরা তাঁর অর্থনৈতিক সমৃদ্ধি অনুসন্ধান করতে পারো ও যথার্থ কৃতজ্ঞতা প্রকাশ করো।",
    en: "And among His empirical signs is that He unleashes the atmospheric wind currents as harbingers of glad tidings, that He may let you experience His life-giving atmospheric mercy, that maritime vessels may navigate by His fluidic laws, that you may pursue His economic bounty, and that you may be grateful.",
    core_bn: "বায়ুপ্রবাহের সুসংবাদ, বৃষ্টি ও সমুদ্রবাণিজ্যের গতিবিজ্ঞান",
    core_en: "Atmospheric circulation, meteorological precipitation precursors, and maritime hydrodynamics",
    meta_bn: "বায়ুপ্রবাহ মেঘমালাকে সঞ্চালিত করে বৃষ্টি আনে এবং সামুদ্রিক বাণিজ্যকে সম্ভব করে তোলে, যা বৈশ্বিক অর্থনীতির মূল চালিকাশক্তি।",
    meta_en: "Global atmospheric wind currents drive both terrestrial precipitation and naval aerodynamics for trade.",
    lexicon: "الرِّيَاحَ مُبَشِّرَاتٍ (ar-riyāḥa mubashshirāt): winds as glad tidings; تَجْرِيَ الْفُلْكُ: ships sail; تَشْكُرُونَ: express gratitude."
  },
  47: {
    bn: "আর তোমার পূর্বেও আমরা তাদের নিজ নিজ সম্প্রদায়ের সমীপে রসূলগণকে প্রেরণ করেছিলাম, এবং তারা তাদের কাছে অকাট্য ও সুস্পষ্ট নিদর্শন নিয়ে উপস্থিত হয়েছিল; অতঃপর যারা অব্যাহত অপরাধে লিপ্ত ছিল আমরা তাদের বিরুদ্ধে কঠোর প্রতিবিধান গ্রহণ করেছিলাম; আর সত্যে আস্থাশীল বিশ্বস্তদের সাহায্য ও বিজয় দান করা আমাদের একটি অমোঘ সাংবিধানিক দায়িত্ব (ওয়া কানা হাক্বক্বান 'আলাইনা নাসরুল মু'মিনীন - wa-kāna ḥaqqan 'alaynā naṣru l-mu'minīn)।",
    en: "And We certainly dispatched messengers before you to their respective civilizations, and they brought them explicit empirical proofs; then We executed retribution upon those who remained committed to injustice; and it is an invariant obligation upon Us to ensure support and victory for the verified believers.",
    core_bn: "রসূলদের প্রমাণ এবং বিশ্বাসীদের বিজয়ের ঐশ্বরিক প্রতিশ্রুতি",
    core_en: "Clear evidence brought by messengers and the invariant divine covenant to support believers",
    meta_bn: "অপরাধীদের দমন এবং নির্যাতিত সত্যপন্থীদের বিজয় নিশ্চিত করা স্রষ্টার অমোঘ প্রাকৃতিক ও ঐতিহাসিক বিধান।",
    meta_en: "Historical dynamics guarantee that the persistent advocates of ethical truth ultimately receive divine systemic vindication.",
    lexicon: "بِالْبَيِّنَاتِ: with clear proofs; انتَقَمْنَا: We took retribution; حَقًّا عَلَيْنَا نَصْرُ الْمُؤْمِنِينَ: incumbent upon Us is helping believers."
  },
  49: {
    bn: "যদিও তাদের প্রতি এই প্রয়োজনীয় বৃষ্টিপাত অবতীর্ণ হওয়ার পূর্বমুহূর্ত পর্যন্ত তারা তীব্র খরার কারণে চরম নৈরাশ্য ও বিষাদে নিমজ্জিত ছিল (লাফী বালবাসীন - la-fī mublisīn)।",
    en: "Even though previously, before precipitation was showered down upon them—just prior to that—they were plunged in absolute drought-stricken despair.",
    core_bn: "বৃষ্টির ঠিক পূর্বে খরার চরম হতাশা",
    core_en: "Abrupt transition from meteorological drought-induced despair to life-giving relief",
    meta_bn: "চরম শুষ্কতা ও হতাশার পরই যখন বৃষ্টি নামে, তখন প্রকৃতির পুনরুজ্জীবন ঘটে চোখের পলকে।",
    meta_en: "Atmospheric precipitation rapidly flips human psychology from drought despair into ecological abundance.",
    lexicon: "مِن قَبْلِهِ (min qablihī): before it; لَمُبْلِسِينَ (la-mublisīna): in despair/hopelessness."
  },
  51: {
    bn: "আর যদি আমরা এমন এক উষ্ণ শুষ্ক ঝড়ো বাতাস প্রেরণ করি যার ফলে তারা নিজেদের শস্যক্ষেত হলুদ ও শুকিয়ে নষ্ট হয়ে যেতে দেখে, তবে তারা এর পরপরই পুনরায় চরম অকৃতজ্ঞ ও সত্য অস্বীকারকারী হয়ে পড়ে।",
    en: "Yet if We unleash a desiccating thermal wind and they visually perceive their vegetation turned parched yellow, they would remain thereafter entrenched in recalcitrant ingratitude.",
    core_bn: "শুষ্ক বাতাসে ফসলের ক্ষতি ও মানুষের তাৎক্ষণিক অকৃতজ্ঞতা",
    core_en: "Desiccating thermal winds, crop desiccation, and human psychological instability",
    meta_bn: "একটি প্রাকৃতিক ঝড়ে ফসল নষ্ট হলেই মানুষের সামান্য ধৈর্যচ্যুতি ঘটে এবং সে দ্রুত স্রষ্টার প্রতি অকৃতজ্ঞ হয়ে যায়।",
    meta_en: "A single desiccating thermal event exposes the fragile, reactionary character of consumerist humans.",
    lexicon: "رِيحًا (rīḥan): a wind; مُصْفَرًّا (muṣfarran): turned yellow/parched; يَكْفُرُونَ: they disbelieve/deny."
  },
  52: {
    bn: "নিশ্চয়ই তুমি আত্মিকভাবে মৃতদেরকে সত্যের বাণী শোনাতে পারবে না (লা তুসমি'উল মাওতা - lā tusmi'u l-mawtā), আর না তুমি বধিরদেরকে সত্যের ডাক শোনাতে সক্ষম হবে (লা তুসমি'উস সুম্মাদ দু'আ - lā tusmi'u ṣ-ṣummad du'ā), বিশেষত যখন তারা অহংকারে পিঠ ফিরিয়ে দূরে সরে যায়।",
    en: "So indeed, you cannot make the spiritually dead hear, nor can you make the willfully deaf perceive the call when they turn their backs retreating.",
    core_bn: "আত্মিক অন্ধত্ব ও বধিরতায় সত্যের প্রভাবহীনতা",
    core_en: "Communicative impossibility of reaching calcified, willfully deaf minds",
    meta_bn: "যে ব্যক্তি অন্তর থেকে শোনার যোগ্যতা হারিয়ে ফেলেছে, তাকে সত্যের পথে ফিরিয়ে আনা অসম্ভব।",
    meta_en: "When cognitive faculties undergo complete voluntary shutdown, incoming sensory signals are completely blocked.",
    lexicon: "لَا تُسْمِعُ الْمَوْتَىٰ: cannot make dead hear; الصُّمَّ (aṣ-ṣumma): the deaf; مُدْبِرِينَ: retreating."
  },
  55: {
    bn: "আর যেদিন মহাপ্রলয় ও কিয়ামত সংঘটিত হবে, সেদিন চরম সত্যপ্রত্যাখ্যানকারী অপরাধীরা শপথ করে বলবে যে, তারা পৃথিবীতে মাত্র একটি মুহূর্তকাল অবস্থান করেছিল (মা লাবিছূ গাইরা সা'আহ - mā labithū ghayra sā'ah); এভাবেই তারা বাস্তব জীবনে সত্য পথ থেকে বিভ্রান্ত ও বিচ্যুত হতো।",
    en: "And the Day the apocalyptic Hour is established, the chronic transgressors will swear an oath that they had lingered in the world for merely an hour; thus were they chronically self-deluded.",
    core_bn: "মহাকালের সামনে পার্থিব সময়ের ক্ষণস্থায়িত্ব",
    core_en: "Relativistic temporal compression: eternal reckoning shrinking human earthly lifespan into a single hour",
    meta_bn: "অনন্ত আখেরাতের সামনে শত বছরের পার্থিব জীবনও মানুষের স্মৃতিতে মাত্র এক ঘণ্টার মতো ক্ষণস্থায়ী মনে হবে।",
    meta_en: "Under absolute metaphysical time scales, the entirety of mortal worldly life collapses into a single perceptual hour.",
    lexicon: "تَقُومُ السَّاعَةُ: the Hour is established; غَيْرَ سَاعَةٍ: not but an hour; يُؤْفَكُونَ: they were deluded."
  },
  57: {
    bn: "অতএব সেদিন চরম অত্যাচারী অবিচারকদের কোনো খোঁড়া অজুহাত বা ওজর কোনো কাজে আসবে না (লা ইয়ানফা'উল্লাযীনা যালামূ মা'যিরাতুহুম - lā yanfa'u lladhīna ẓalamū ma'dhiratuhum), এবং তাদেরকে কোনো পুনর্বিবেচনা বা সন্তুষ্টি অর্জনের সুযোগও দেওয়া হবে না।",
    en: "So on that Day, zero excuses will benefit those who committed tyranny, nor will they be permitted any opportunity to solicit favor or appeasement.",
    core_bn: "অন্যায়কারীদের মিথ্যা অজুহাতের নিষ্ফলতা",
    core_en: "Absolute invalidity of retrospective excuses for deliberate systemic oppression",
    meta_bn: "চূড়ান্ত বিচারের দিন সব সুযোগ শেষ হয়ে যায়; মিথ্যা যুক্তির কোনো অবকাশ সেখানে থাকে না।",
    meta_en: "At the moment of thermodynamic and judicial equilibrium, retrospective rationalizations hold zero value.",
    lexicon: "مَعْذِرَتُهُمْ (ma'dhiratuhum): their excuses; لَا يَنفَعُ: does not benefit; يُسْتَعْتَبُونَ: allowed to appease."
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
console.log(`Successfully updated ${count} ayahs in Surah 30.`);

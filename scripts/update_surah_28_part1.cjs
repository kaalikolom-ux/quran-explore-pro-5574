const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/28.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "ত্বা-সীন-মীম (Ṭā-Sīn-Mīm); এগুলো মহাজাগতিক জ্ঞানের সংকেতবাহী বিচ্ছিন্ন অক্ষর।",
    en: "Ta, Seen, Meem. Disconnected systemic heralds of cosmic revelation.",
    core_bn: "ঐশ্বরিক বর্ণমালার সংকেত",
    core_en: "Systemic alphabetic herald of divine code",
    meta_bn: "কুরআনের শুরুতেই ব্যবহৃত সংকেত মানুষের চিন্তাশক্তিকে সজাগ করে তোলে।",
    meta_en: "The disconnected letters stimulate analytical mindfulness before the unfolding chronicle.",
    lexicon: "طسم (ṭā sīn mīm): foundational symbolic letters."
  },
  2: {
    bn: "এগুলো হচ্ছে স্বতঃস্পষ্ট, বোধগম্য ও প্রামাণ্য মহাবিশ্ব-গ্রন্থের (আল-কিতাবিল মুবীন - al-kitābi l-mubīn) তথ্যবহুল ও অলৌকিক নিদর্শনাবলী।",
    en: "These are the verses of the clear, data-rich and self-evident Book.",
    core_bn: "স্বতঃস্পষ্ট গ্রন্থের অকাট্য নিদর্শন",
    core_en: "Unambiguous data-rich verses of the clarifying Book",
    meta_bn: "মহাবিশ্বের সত্যকে সহজ ও দ্ব্যর্থহীন ভাষায় তুলে ধরাই এই কিতাবের অনন্য বৈশিষ্ট্য।",
    meta_en: "The divine text articulates reality with rigorous structural and pedagogical clarity.",
    lexicon: "آيَاتُ الْكِتَابِ الْمُبِينِ: verses of the clarifying Book."
  },
  3: {
    bn: "আমরা সত্য ও বস্তুনিষ্ঠতার সাথে (বিল-হাক্ব - bi-l-ḥaqqi) তোমার সমীপে মূসা ও ফেরাউনের গুরুত্বপূর্ণ ঐতিহাসিক ঘটনা ও বার্তা আবৃত্তি ও উপস্থাপন করছি (নাতলূ 'আলাইকা মিন নাবা'ই মূসা ওয়া ফির'আওন - natlū 'alayka min naba'i mūsā wa-fir'awn), সেই সম্প্রদায়ের জন্য যারা সত্যে অবিচল বিশ্বাস ও আস্থা রাখে (লিক্বাওমিন ইউ'মিনূন - li-qawmin yu'minūn)।",
    en: "We recite to you from the empirical historical chronicle of Moses and Pharaoh in absolute truth and objectivity for a people who maintain verified conviction.",
    core_bn: "মূসা ও ফেরাউনের বস্তুনিষ্ঠ ঐতিহাসিক বিবরণ",
    core_en: "Objective historical chronicle of Moses and Pharaoh for believers",
    meta_bn: "ইতিহাসের সত্য ঘটনা বিশ্লেষণ করলে সামাজিক ন্যায়বিচার ও একনায়কতন্ত্রের পতনের শিক্ষা স্পষ্ট হয়।",
    meta_en: "Historical narratives in scripture are transmitted as objective paradigms of societal dynamics.",
    lexicon: "نَتْلُو عَلَيْكَ (natlū 'alayka): We recite to you; نَبَإِ (naba'i): chronicle/intelligence; بِالْحَقِّ: in truth."
  },
  4: {
    bn: "নিশ্চয়ই ফেরাউন সেই ভূখণ্ডে চরম ঔদ্ধত্য ও স্বেচ্ছাচারিতা বিস্তার করেছিল ('আলা ফিল আরদ্বি - 'alā fī l-arḍi) এবং তার অধিবাসীদেরকে বিভিন্ন বিভক্ত শ্রেণীতে বিন্যস্ত করেছিল (জা'আলা আহলাহা শিয়া'আন - ja'ala ahlahā shiya'an); সে তাদের মধ্যকার একটি দুর্বল গোষ্ঠীকে পদ্ধতিগতভাবে নিপীড়ন করত (ইয়াস্তাদ্ব'ইফু ত্বা'ইফাতাম মিনহুম - yastaḍ'ifu ṭā'ifatan minhum)—তাদের পুত্রসন্তানদের নির্মমভাবে হত্যা করত এবং তাদের নারীদের বাঁচিয়ে রাখত দাসত্বে শৃঙ্খলিত করার জন্য; নিশ্চয়ই সে ছিল চরম ফাসাদ ও বিশৃঙ্খলা সৃষ্টিকারীদের (আল-মুফসিদীন - al-mufsidīn) অন্তর্ভুক্ত।",
    en: "Indeed, Pharaoh exalted himself tyrannically in the land and fractured its population into polarized disenfranchised castes, systematically oppressing a vulnerable demographic among them—slaughtering their male offspring and exploiting their females; indeed, he was among the destructive corrupters.",
    core_bn: "ফেরাউনের স্বৈরাচার, জাতিভেদ ও ফাসাদ",
    core_en: "Pharaonic tyranny, social stratification, and demographic engineering",
    meta_bn: "জনগণকে বিভক্ত করে একটি শ্রেণীকে পদ্ধতিগতভাবে দুর্বল করা এবং ভবিষ্যৎ নেতৃত্বকে ধ্বংস করা স্বৈরাচারের সনাতন কৌশল।",
    meta_en: "Divide-and-conquer social stratification paired with targeted demographic suppression defines despotic rule.",
    lexicon: "عَلَا فِي الْأَرْضِ: exalted himself in the land; شِيَعًا (shiya'an): factions/castes; يَسْتَضْعِفُ: systematically oppresses."
  },
  5: {
    bn: "আর আমাদের সংকল্প ছিল যে, আমরা সেই ভূখণ্ডে পদ্ধতিগতভাবে দুর্বল ও নিপীড়িতদের (আল্লাযীনা উস্তুদ্ব'ইফূ - alladhīna ustuḍ'ifū) প্রতি বিশেষ অনুগ্রহ করব, এবং তাদেরকে ইতিহাসের নেতৃত্বের আসনে প্রতিষ্ঠিত করব (নাজ'আলাহুম আইম্মাতান - naj'alahum a'immatan) এবং তাদেরকে পৃথিবীর উত্তরাধিকারী (আল-ওয়ারিসীন - al-wārithīn) বানাব,",
    en: "And it was Our systemic decree to bestow divine grace upon those who were systematically oppressed in the land, and to elevate them into enlightened leaders and install them as the civilizational inheritors,",
    core_bn: "নিপীড়িতদের ক্ষমতায়ন ও নেতৃত্বের অঙ্গীকার",
    core_en: "Historical empowerment and elevation of the disenfranchised into civilizational leadership",
    meta_bn: "প্রাকৃতিক ঐতিহাসিক নিয়মে নিপীড়িত জনগোষ্ঠীই কালক্রমে সংগ্রামের মধ্য দিয়ে নেতৃত্ব ও সভ্যতার উত্তরাধিকারী হয়।",
    meta_en: "Cosmic historical laws inevitably overturn entrenched despotism in favor of emancipated underclasses.",
    lexicon: "اسْتُضْعِفُوا (ustuḍ'ifū): were oppressed/weakened; أَئِمَّةً (a'immatan): leaders/guides; الْوَارِثِينَ: inheritors."
  },
  6: {
    bn: "এবং ভূখণ্ডে তাদেরকে রাজনৈতিক ও ভৌগোলিক কর্তৃত্ব ও স্থায়িত্ব প্রদান করব (নু মাক্কিনা লাহুম ফিল আরদ্বি - numakkina lahum fī l-arḍi); আর ফেরাউন, হামান ও তাদের সেনাবাহিনীকে নিপীড়িতদের হাত দিয়ে সেই দৃশ্য প্রত্যক্ষ করাব যা তারা সর্বদা শঙ্কা ও প্রতিরোধ করতে চেয়েছিল (মা কানূ ইয়াহযারূন - mā kānū yaḥdharūn)।",
    en: "And to establish for them systemic empowerment and authority in the earth, and to manifest before Pharaoh, Haman, and their military forces precisely that socio-political downfall which they relentlessly feared and sought to avert.",
    core_bn: "ক্ষমতায়ন ও স্বৈরাচারের আশঙ্কার বাস্তবায়ন",
    core_en: "Establishment of the weak and manifesting the nightmare of oppressors",
    meta_bn: "স্বৈরাচারী শাসক নিজের ক্ষমতা বাঁচাতে যে বিদ্রোহের ভয় পায়, প্রকৃতির নিয়মে ঠিক সেই বিদ্রোহেই তার পতন ঘটে।",
    meta_en: "The defensive atrocities enacted by paranoid tyrants ultimately precipitate the very collapse they sought to suppress.",
    lexicon: "نُمَكِّنَ لَهُمْ: establish/empower them; هَامَانَ (hāmān): executive minister; يَحْذَرُونَ: they were dreading."
  },
  7: {
    bn: "আর আমরা মূসার মায়ের চেতনায় অন্তর্দৃষ্টি ও ইলহাম যোগালাম (আওহায়না ইলা উম্মি মূসা - awḥaynā ilā ummi mūsā): 'তুমি তাকে স্বাভাবিকভাবে স্তন্যপান করাও (আরদ্বি'ঈহি - arḍi'īhi); অতঃপর যখন তুমি তার নিরাপত্তার ব্যাপারে শঙ্কাবোধ করবে, তখন তাকে নদীর জলপ্রবাহে ভাসিয়ে দাও (আলক্বীহি ফিল ইয়াম্মি - alqīhi fī l-yammi), আর বিন্দুমাত্র ভয় পেয়ো না এবং কোনো বিষাদগ্রস্ত হয়ো না (লা তাখাফী ওয়ালা তাহযানঈ - lā takhāfī wa-lā taḥzanī); নিশ্চয়ই আমরা তাকে তোমার কোলেই ফিরিয়ে দেব (রা-দ্দূহু ইলাইকি - rāddūhu ilayki) এবং তাকে আমাদের সম্মানিত রসূলদের অন্তর্ভুক্ত করব।'",
    en: "And We inspired the subconscious cognition of the mother of Moses: 'Nurse him; then when you fear for his survival, place him securely into the river current, and entertain neither fear nor grief; indeed, We will restore him safely to you and appoint him among the noble messengers.'",
    core_bn: "মূসার মায়ের অন্তরে ইলহাম ও নদীপ্রবাহে অর্পণ",
    core_en: "Subconscious maternal inspiration and entrusting the infant to the river current",
    meta_bn: "চরম বিপদের মুখেও সত্যের প্রতি অগাধ আস্থা রেখে পদক্ষেপ নিলে পরম সুরক্ষার দুয়ার উন্মোচিত হয়।",
    meta_en: "Intuitive divine inspiration guides vulnerable actors through high-risk preservation protocols.",
    lexicon: "أَوْحَيْنَا (awḥaynā): We inspired; الْيَمِّ (al-yammi): the river/water body; رَادُّوهُ: returning him."
  },
  8: {
    bn: "অতঃপর ফেরাউনের পরিবারের লোকজন তাকে নদী থেকে তুলে নিল (ফালতাক্বাত্বাহু আলু ফির'আওন - faltaqaṭahū ālu fir'awn), যেন শেষ পর্যন্ত সে তাদের জন্য চরম শত্রু ও গভীর মনস্তাত্ত্বিক অনুশোচনার কারণে পরিণত হয় (লি-ইয়াকূনা লাহুম 'আদুওওয়ান ওয়া হাযানান - li-yakūna lahum 'aduwwan wa-ḥazanā); নিশ্চয়ই ফেরাউন, হামান ও তাদের সেনাবাহিনী ছিল মারাত্মক বিভ্রান্ত ও সত্যবিচ্যুত পাপী (খাতি'ঈন - khāṭi'īn)।",
    en: "Then the household of Pharaoh scooped him up from the water, resulting eventually in him becoming their relentless adversary and a source of strategic anguish; indeed, Pharaoh, Haman, and their military forces were systemic wrongdoers.",
    core_bn: "শত্রুর ঘরেই মুক্তির মহানায়কের আশ্রয়",
    core_en: "Irony of history: raising the eventual liberator inside the palace of the oppressor",
    meta_bn: "স্রষ্টার কৌশল এমন যে, অত্যাচারী নিজের হাতেই তার শাসন অবসানের কারণকে সযত্নে লালন করে।",
    meta_en: "Systemic irony places the agent of civilizational overthrow directly within the palace of the oppressor.",
    lexicon: "فَالْتَقَطَهُ (fal-taqaṭahu): picked him up; عَدُوًّا وَحَزَنًا: an enemy and grief; خَاطِئِينَ: sinners, errant."
  },
  9: {
    bn: "আর ফেরাউনের স্ত্রী বলল: 'এই শিশুটি আমার ও তোমার চোখের প্রশান্তি ও আনন্দ (কুররাতু 'আইনিন লী ওয়া লাক - qurratu 'aynin lī wa-lak); তোমরা একে হত্যা কোরো না! হতে পারে সে আমাদের উপকারে আসবে কিংবা আমরা তাকে সন্তান হিসেবে দত্তক গ্রহণ করতে পারি।' অথচ তারা বিন্দুমাত্র অনুভব করতে পারছিল না এই সিদ্ধান্তের পরিণাম কী হতে যাচ্ছে (ওয়াহুম লা ইয়াশ'উরূন - wa-hum lā yash'urūn)।",
    en: "And the wife of Pharaoh pleaded: 'A soothing solace of the eye for me and for you! Do not execute him; perhaps he will bring us functional utility or we may adopt him as a son.' And they possessed zero perception of the unfolding destiny.",
    core_bn: "মমতার আশ্রয় ও নিয়তির অচিন্ত্যনীয় গতি",
    core_en: "Compassionate palace intervention shielding the vulnerable newborn",
    meta_bn: "নিষ্ঠুর শাসকের প্রাসাদেও মমতাময়ী মানবিক হৃদয়ের উপস্থিতি স্রষ্টার অপার পরিকল্পনার সাক্ষ্য দেয়।",
    meta_en: "Empathy within the ruling elite serves as an unexpected catalyst in divine historical orchestration.",
    lexicon: "قُرَّتُ عَيْنٍ (qurratu 'aynin): delight/coolness of the eye; نَتَّخِذَهُ وَلَدًا: adopt him as son; لَا يَشْعُرُونَ: they perceived not."
  },
  10: {
    bn: "আর মূসার মায়ের হৃদয় গভীর আবেগীয় শূন্যতা ও ব্যাকুলতায় আচ্ছন্ন হয়ে পড়ল (ফারিগান - fārighan); সে তো তার গোপন পরিচয় প্রায় ফাঁস করেই দিচ্ছিল, যদি না আমরা তার চিত্ত ও স্নায়ুবিক উপলব্ধিকে সুদৃঢ় ও শান্ত করতাম (রাবাত্বনা 'আলা ক্বালবিহা - rabaṭnā 'alā qalbihā), যেন সে ঐশ্বরিক প্রতিশ্রুতিতে আস্থাশীল বিশ্বাসীদের (আল-মু'মিনীন - al-mu'minīn) অন্তর্ভুক্ত থাকতে পারে।",
    en: "And the neuro-emotional cognitive core of Moses' mother became completely drained and overwhelmed; she would have almost disclosed his identity had We not anchored and stabilized her heart with psychological composure so that she would remain of the conviction-holders.",
    core_bn: "মাতৃহৃদয়ের মানসিক শূন্যতা ও ঐশ্বরিক স্থৈর্য",
    core_en: "Neuro-emotional maternal void stabilized by divine psychological anchoring",
    meta_bn: "চরম উৎকণ্ঠা ও আতঙ্কের মুহূর্তে স্রষ্টা মনকে স্থিরতা দান করে গোপন তথ্য প্রকাশের বিপদ থেকে রক্ষা করেন।",
    meta_en: "Psychological resilience infused in crisis prevents reactive behaviors that endanger vital missions.",
    lexicon: "فَارِغًا (fārighan): empty, drained; رَبَطْنَا عَلَىٰ قَلْبِهَا: We strengthened/bound her heart; الْمُؤْمِنِينَ: believers."
  },
  11: {
    bn: "আর সে মূসার বোনকে বলল: 'তুমি তার গতিপথ অনুসরণ করে নজর রাখো (কুস্সীহি - quṣṣīhi)।' তখন সে দূরবর্তী পার্শ্বীয় অবস্থান থেকে গোপনে তার ওপর সতর্ক নজর রাখল (বাসুরাত বিহী 'আন জুনুবিন - baṣurat bihī 'an junubin), অথচ তারা তার উপস্থিতি টেরই পেল না (ওয়াহুম লা ইয়াশ'উরূন - wa-hum lā yash'urūn)।",
    en: "And she directed his sister: 'Track his trajectory.' So she surveilled him covertly from a lateral vantage point while they perceived nothing of her monitoring.",
    core_bn: "দূর থেকে সন্তর্পণে গতিবিধি পর্যবেক্ষণ",
    core_en: "Covert reconnaissance and tracking from lateral vantage points",
    meta_bn: "বুদ্ধিমত্তা ও বিচক্ষণতার সাথে নজরদারি পরিচালনা করলে শত্রুর চোখের সামনে থেকেও নিরাপদে তথ্য সংগ্রহ করা যায়।",
    meta_en: "Tactical visual tracking executed at safe distance enables crucial intelligence gathering without alerting captors.",
    lexicon: "قُصِّيهِ (quṣṣīhi): follow his track; عَن جُنُبٍ ('an junubin): from a distance/aside; لَا يَشْعُرُونَ: perceive not."
  },
  12: {
    bn: "আর আমরা পূর্ব থেকেই তার জন্য অন্য সকল স্তন্যদাত্রী নারীর দুধ গ্রহণ জৈবিকভাবে নিষিদ্ধ ও অগ্রহণযোগ্য করে রেখেছিলাম (হাররামনা 'আলাইহিল মারাদি' - ḥarramnā 'alayhi l-marāḍi'); তখন তার বোন উপস্থিত হয়ে বলল: 'আমি কি তোমাদের এমন একটি পরিবারের সন্ধান দেব যারা তোমাদের পক্ষ থেকে পরম যত্নে তার লালন-পালন ও দায়িত্বভার গ্রহণ করবে (ইয়াকফুলূনাহু - yakfulūnahu) এবং তারা হবে তার প্রতি আন্তরিক হিতাকাঙ্ক্ষী (নাসিহূন - nāṣiḥūn)?'",
    en: "And We had biologically locked him from accepting foreign wet-nurses beforehand, so she suggested: 'Shall I direct you to a household that will reliably foster and nurture him for you while demonstrating genuine benevolence toward him?'",
    core_bn: "জৈবিক বাধা ও মায়ের কোলে প্রত্যাবর্তনের পথ",
    core_en: "Biological locking against foreign milk opening path for maternal restitution",
    meta_bn: "শিশুর প্রাকৃতিক স্তন্যপানের অস্বীকৃতিকে উপলক্ষ করে কৌশলে তাকে নিজের মায়ের কোলেই ফিরিয়ে দেওয়া হয়।",
    meta_en: "Biological rejection instincts are leveraged systematically to restore the infant safely to biological nurture.",
    lexicon: "الْمَرَاضِعَ (al-marāḍi'a): wet nurses; يَكْفُلُونَهُ: take custody of him; نَاصِحُونَ: sincere advisers/caregivers."
  },
  14: {
    bn: "আর মূসা যখন তার পূর্ণ শারীরিক সামর্থ্যে পদার্পণ করল এবং মানসিক ও বুদ্ধিবৃত্তিকভাবে সুষম পরিণত হলো (বালাগা আশুদ্দাহু ওয়াস্তাওয়া - balagha ashuddahū was-tawā), তখন আমরা তাকে প্রজ্ঞা, বিচারক্ষমতা (হুকমান - ḥukman) এবং গভীর বিজ্ঞান ও তত্ত্বজ্ঞান (ইলমান - 'ilman) প্রদান করলাম; এবং এভাবেই আমরা গঠনমূলক সৎকর্মশীলদের (আল-মুহসিনীন - al-muḥsinīn) যথাযথ প্রতিদান দিয়ে থাকি।",
    en: "And when he reached his physical maturity and attained full psychological and intellectual balance, We endowed him with critical discernment and scientific knowledge; and thus do We reward the proactive agents of excellence.",
    core_bn: "দৈহিক ও মানসিক পূর্ণতায় জ্ঞান ও প্রজ্ঞার উপহার",
    core_en: "Endowment of systemic judgment and scientific insight at neurological and physical maturity",
    meta_bn: "শারীরিক সক্ষমতা ও মানসিক পরিপক্বতার সম্মিলনেই নেতৃত্বের প্রয়োজনীয় প্রজ্ঞা ও ইলম লাভ হয়।",
    meta_en: "Cognitive maturity combined with physical vitality creates the optimal platform for executive wisdom.",
    lexicon: "بَلَغَ أَشُدَّهُ: reached full strength; اسْتَوَىٰ: attained maturity; حُكْمًا وَعِلْمًا: judgment and knowledge; الْمُحْسِنِينَ: doers of good."
  },
  15: {
    bn: "আর মূসা একদা নগরবাসীর অসতর্ক ও নীরব মুহূর্তে নগরে প্রবেশ করল; তখন সে সেখানে দুজন ব্যক্তিকে পারস্পরিক সংঘর্ষে লিপ্ত দেখতে পেল—একজন ছিল তার নিজের স্বজাতীয় দলের (মিন শী'আতিহী - min shī'atihī) এবং অপরজন ছিল তার শত্রু প্রতিপক্ষের (মিন 'আদুওবিহী - min 'aduwwihī); তখন স্বদলভুক্ত লোকটি শত্রুর বিরুদ্ধে তার নিকট কাতর সাহায্য প্রার্থনা করল, ফলে মূসা তাকে একটি প্রচণ্ড ঘুসি ও আঘাত করল (ফাওয়াকাযাহু মূসা - fawakazahū mūsā) এবং তাতে অনিচ্ছাকৃতভাবে তার প্রাণপ্রবাহ স্তব্ধ হয়ে গেল; তখন মূসা অনুতপ্ত হয়ে বলল: 'এ তো শয়তানি উত্তেজনাকর বিভ্রান্তির প্রভাব; নিশ্চয়ই সে প্রকাশ্য শত্রু এবং পথভ্রষ্টকারী বিভ্রান্তিকর শক্তি।'",
    en: "And he entered the metropolis during an interval of public inattention and discovered therein two men in physical combat: one belonging to his kinship faction and the other from his hostile adversarial caste. The one from his faction desperately appealed to him for assistance against his adversary, whereupon Moses delivered a kinetic fist-blow that unexpectedly terminated his life functions; Moses remorsefully exclaimed: 'This impulse stemmed from demonic disruption! Indeed, it is an overt, misguiding adversary.'",
    core_bn: "দ্বন্দ্বে হস্তক্ষেপ, অনিচ্ছাকৃত প্রাণহানি ও তাৎক্ষণিক অনুশোচনা",
    core_en: "Fatal kinetic blow during factional brawl, acute remorse, and acknowledging demonic impulse",
    meta_bn: "ন্যায়ের পক্ষে থাকতে গিয়েও আবেগের বশে মাত্রাতিরিক্ত শারীরিক শক্তি প্রয়োগ বড় বিপর্যয় ডেকে আনতে পারে, যা দ্রুত অনুধাবন করা ব্যক্তিত্বের সততার পরিচায়ক।",
    meta_en: "Uncalibrated escalation in street altercations can yield unintended fatal trauma; instant ethical remorse indicates profound moral conscience.",
    lexicon: "فَوَكَزَهُ (fawakazahu): struck him with a blow; فَقَضَىٰ عَلَيْهِ: finished him off/killed him; عَمَلِ الشَّيْطَانِ: work of Satan."
  },
  17: {
    bn: "সে সংকল্প করে বলল: 'হে আমার প্রতিপালক! তুমি যেহেতু আমার ওপর অশেষ অনুগ্রহ দান করেছ, আমি ভবিষ্যতে কখনোই অন্যায়কারী ও অপরাধীদের সহযোগী বা সমর্থক হব না (ফালান আকূনা জাহীরান লিল-মুজরিমীন - falan akūna ẓahīran lil-mujrimīn)।'",
    en: "He vowed: 'My Sustainer! By the favor and forgiveness You have bestowed upon me, never again shall I serve as an accomplice or protector to transgressors.'",
    core_bn: "অন্যায়কারীদের সাথে আজীবন অসহযোগিতার প্রতিজ্ঞা",
    core_en: "Solemn covenant never to facilitate or assist oppressive criminal syndicates",
    meta_bn: "ভুল থেকে শিক্ষা নিয়ে একজন সচেতন মানুষ প্রতিজ্ঞা করে যে সে কখনোই অপরাধমূলক ক্ষমতার ক্রীড়ানক বা সহায়ক হবে না।",
    meta_en: "Transformative moral growth involves taking an uncompromising ethical stance against aiding corrupt regimes.",
    lexicon: "أَنْعَمْتَ عَلَيَّ: You favored me; ظَهِيرًا (ẓahīran): supporter/helper; لِّلْمُجْرِمِينَ: for the criminals."
  },
  18: {
    bn: "ফলে নগরে তার পরদিন ভোর হলো অত্যন্ত ভীত-সন্ত্রস্ত এবং সম্ভাব্য গ্রেপ্তারের সতর্ক নজরদারিতে (খা-ইফান ইয়াতারাক্কাবু - khā'ifan yataraqqabu); এমন সময় সে দেখল গতকাল যে লোকটি তার সাহায্য চেয়েছিল সে আবারও চিৎকারে আর্তনাদ করে সাহায্য চাইছে; মূসা তাকে ক্ষোভের সাথে বলল: 'তুমি তো নিঃসন্দেহে এক সুস্পষ্ট কাণ্ডজ্ঞানহীন হঠকারী ও বিভ্রান্ত ব্যক্তি (লাগাভিয়্যুম মুবীন - laghawiyyun mubīn)!'",
    en: "Consequently, morning found him inside the city anxious and hyper-vigilant of apprehension, when suddenly the identical acquaintance who had sought his intervention the day before was screaming desperately for his assistance again. Moses rebuked him: 'You are undeniably an incorrigible, reckless provocateur!'",
    core_bn: "সতর্ক অবস্থান ও হঠকারী প্ররোচনাকারীকে তিরস্কার",
    core_en: "Urban vigilance under threat and rebuking habitual chronic agitators",
    meta_bn: "যে ব্যক্তি বারবার দায়িত্বহীনভাবে ঝামেলা তৈরি করে অন্যকে বিপদে ফেলে, তার সাথে দূরত্ব বজায় রাখা এবং তাকে তিরস্কার করা বুদ্ধিমানের কাজ।",
    meta_en: "High-risk situations necessitate identifying and repudiating perpetual instigators who jeopardize collective safety.",
    lexicon: "خَائِفًا يَتَرَقَّبُ: fearful and vigilant; يَسْتَصْرِخُهُ: crying out for his help; غَوِيٌّ مُّبِينٌ: evident deviant/troublemaker."
  },
  19: {
    bn: "অতঃপর মূসা যখন তাদের উভয়ের যৌথ শত্রুকে প্রতিহত করতে উদ্যত হলো (আই ইয়াবত্বিশা - an yabṭisha), তখন সে সভয়ে বলে উঠল: 'হে মূসা! গতকাল তুমি যেভাবে একজন মানুষকে হত্যা করেছিলে, আজ কি আমাকেও সেভাবে হত্যা করতে চাও? তুমি তো ভূখণ্ডে কেবল একজন নির্মম স্বেচ্ছাচারী প্রতাপশালী শাসক (জাব্বারান ফিল আরদ্বি - jabbāran fī l-arḍi) হতে চাইছ, আর তুমি কখনোই গঠনমূলক শান্তিকামী সংস্কারকদের (আল-মুসলিহীন - al-muṣliḥīn) অন্তর্ভুক্ত হতে চাও না!'",
    en: "But when he moved decisively to restrain the one who was a hostile threat to them both, the provocateur blurted out: 'O Moses! Do you intend to execute me as you executed a soul yesterday? You seek nothing but to establish yourself as a ruthless brute in the land, and you have no desire to be among constructive peacemakers!'",
    core_bn: "ভুল বোঝাবুঝি ও স্বেচ্ছাচারিতার অভিযোগ",
    core_en: "Accusation of tyrannical violence exposing prior incident",
    meta_bn: "অন্যায়কারী শত্রুর চেয়ে কখনো কখনো হঠকারী স্বজাতির বিশ্বাসঘাতকতামূলক বক্তব্যই বেশি বিপজ্জনক হয়ে দাঁড়ায়।",
    meta_en: "Reckless allies can publicly weaponize private missteps, compounding systemic vulnerability.",
    lexicon: "يَبْطِشَ (yabṭisha): seize/strike; جَبَّارًا (jabbāran): a tyrant/oppressor; الْمُصْلِحِينَ: reformers."
  },
  20: {
    bn: "আর নগরের দূরবর্তী প্রান্ত থেকে এক ব্যক্তি দ্রুত ছুটে আসলো এবং বলল: 'হে মূসা! রাজদরবারের বিশিষ্ট পরিষদবর্গ (আল-মালা'আ - al-mala'a) তোমাকে মৃত্যুদণ্ড কার্যকর করার জন্য গোপন ষড়যন্ত্র করছে (ইয়া'তামিরূনা বিকা লি-ইয়াক্বতুলূকা - ya'tamirūna bika li-yaqtulūka); অতএব তুমি অবিলম্বে এই নগর ত্যাগ করে নিরাপদ স্থানে চলে যাও; নিশ্চয়ই আমি তোমার প্রতি পরম কল্যাণকামী হিতৈষীদের (আন-নাসিহীন - an-nāṣiḥīn) একজন।'",
    en: "And an informant arrived running from the outer perimeter of the city, reporting urgently: 'O Moses! The supreme ministerial council is deliberating a capital warrant against you to execute you; therefore evacuate immediately; indeed, I am among your genuine benevolent well-wishers.'",
    core_bn: "হত্যাক ষড়যন্ত্রের গোপন সতর্কবার্তা ও নিরাপদ প্রস্থানের তাগিদ",
    core_en: "Timely strategic whistleblowing alerting Moses to impending state execution warrant",
    meta_bn: "অত্যাচারী রাষ্ট্রের অভ্যন্তরেও এমন নীতিবান মানুষ থাকে যারা ঝুঁকি নিয়ে হলেও সত্য ও জীবনের পক্ষে তথ্য সরবরাহ করে।",
    meta_en: "Moral informants inside oppressive bureaucracies risk exposure to transmit life-saving warnings.",
    lexicon: "يَسْعَىٰ (yas'ā): running/hastening; يَأْتَمِرُونَ بِكَ: conspiring against you; النَّاصِحِينَ: sincere advisers."
  },
  21: {
    bn: "ফলে মূসা সেখান থেকে ভীত-সন্ত্রস্ত অবস্থায় এবং সতর্ক নজর রেখে প্রস্থান করল (খা-ইফান ইয়াতারাক্কাবু - khā'ifan yataraqqabu); এবং ব্যাকুল হয়ে প্রার্থনা করল: 'হে আমার প্রতিপালক! তুমি আমাকে এই অত্যাচারী ও অবিচারক জনগোষ্ঠীর (আল-ক্বাওমিয যালিমীন - al-qawmi ẓ-ẓālimīn) কবল থেকে উদ্ধার ও রক্ষা করো।'",
    en: "So he evacuated the metropolis in tactical apprehension and vigilance, supplicating: 'My Sustainer! Deliver and preserve me from the tyrannical oppressors.'",
    core_bn: "সতর্ক প্রস্থান ও অত্যাচারীদের হাত থেকে রক্ষার প্রার্থনা",
    core_en: "Tactical evacuation under duress accompanied by fervent prayers for deliverance",
    meta_bn: "বাস্তব পদক্ষেপ গ্রহণ এবং একই সাথে পরম স্রষ্টার সাহায্য প্রার্থনা করাই সংকট থেকে উত্তরণের পথ।",
    meta_en: "Combining physical tactical retreat with existential reliance on divine justice optimizes survival.",
    lexicon: "فَخَرَجَ مِنْهَا: so he left it; نَجِّنِي (najjinī): deliver me; الْقَوْمِ الظَّالِمِينَ: wrongdoing people."
  },
  22: {
    bn: "আর যখন সে মাদইয়ান অঞ্চলের অভিমুখে যাত্রা করল, তখন সে আশা প্রকাশ করে বলল: 'হতে পারে আমার প্রতিপালক আমাকে সার্বিক ভারসাম্যপূর্ণ ও নিরাপদ সঠিক পথের দিশা দেবেন (সাওয়া-আস সাবীল - sawā'a s-sabīl)।'",
    en: "And as he oriented his journey toward the territory of Madyan, he said: 'Perhaps my Sustainer will navigate me along the optimal, balanced path.'",
    core_bn: "অজানা গন্তব্যে সুপথের আশাবাদ",
    core_en: "Navigational hope toward unknown sanctuary of Madyan",
    meta_bn: "অপরিচিত পথে যাত্রার সময় ইতিবাচক দৃষ্টিভঙ্গি ও পথনির্দেশনার ওপর ভরসা মানুষকে অভীষ্ট লক্ষ্যে পৌঁছে দেয়।",
    meta_en: "Traveling into uncharted territory demands high cognitive adaptability and spiritual alignment.",
    lexicon: "تَوَجَّهَ (tawajjaha): turned his face toward; مَدْيَنَ (madyana): Madyan; سَوَاءَ السَّبِيلِ: the right/balanced way."
  },
  23: {
    bn: "আর মূসা যখন মাদইয়ানের প্রাকৃতিক জলাশয়ের নিকট পৌঁছাল, তখন সেখানে একদল রাখাল মানুষকে পশুদের পানি পান করাতে দেখতে পেল; এবং তাদের পেছনে দুজন নারীকে দেখতে পেল যারা তাদের পশুপালকে পানি থেকে নিবৃত্ত করে আগলে রাখছিল (তাযূদানী - tadhūdāni); মূসা জিজ্ঞাসা করল: 'তোমাদের সমস্যা কী?' তারা বলল: 'আমরা পশুদের পানি পান করাতে পারি না যতক্ষণ না রাখালরা তাদের পশুগুলো সরিয়ে নেয় (ইউসদিরা আর-রি'আ'উ - yuṣdira r-ri'ā'u); আর আমাদের পিতা অত্যন্ত বৃদ্ধ এক বয়োবৃদ্ধ প্রবীণ ব্যক্তি (শাইখুন কাবীর - shaykhun kabīr)।'",
    en: "And when he arrived at the public water source of Madyan, he found assembled there a crowd of herdsmen watering their livestock; and separated behind them he noticed two women restraining their flock; he inquired: 'What is your predicament?' They replied: 'We cannot water our animals until the shepherds disperse their herds; and our father is an elderly, frail patriarch.'",
    core_bn: "জলাশয়ে দুর্বল নারীদের প্রতি সহানুভূতি ও অনুসন্ধান",
    core_en: "Encounter at the well of Madyan: observing marginalized female shepherds awaiting their turn",
    meta_bn: "প্রভাবশালীদের ভীড়ে যারা পিছিয়ে পড়ে, তাদের প্রতি একজন প্রকৃত সংস্কারক সর্বদা সহানুভূতিশীল দৃষ্টি দেয়।",
    meta_en: "Social justice begins by noticing those pushed to the structural margins of communal resource points.",
    lexicon: "مَاءَ مَدْيَنَ: water of Madyan; تَذُودَانِ (tadhūdāni): keeping back/restraining; الرِّعَاءُ (ar-ri'ā'u): the shepherds."
  },
  24: {
    bn: "তখন মূসা তাদের পক্ষ হয়ে পশুগুলোকে পানি পান করিয়ে দিল; অতঃপর সে একটি গাছের শীতল ছায়ায় আশ্রয় নিল এবং বিনম্রচিত্তে প্রার্থনা করল: 'হে আমার প্রতিপালক! তুমি আমার প্রতি যে কোনো কল্যাণ বা অনুগ্রহই অবতীর্ণ করো, নিশ্চয়ই আমি তার নিতান্ত মুখাপেক্ষী ও প্রার্থী (ফাক্বীর - faqīr)।'",
    en: "So he watered their flock for them; then he retreated into the restorative shade and prayed: 'My Sustainer! Truly, I am in absolute need of whatever provision or good You may bestow upon me!'",
    core_bn: "নিঃস্বার্থ সহযোগিতা ও বিনম্র প্রার্থনা",
    core_en: "Selfless chivalry watering the flock followed by profound existential humility",
    meta_bn: "কোনো বিনিময় আশা না করে মানুষের উপকার করা এবং কেবল স্রষ্টার রহমতের ওপর ভরসা করাই মহত্ত্বের পরিচয়।",
    meta_en: "Altruistic service rendered without solicitation of worldly compensation embodies pure ethical devotion.",
    lexicon: "فَسَقَىٰ لَهُمَا: so he watered for them; إِلَى الظِّلِّ: to the shade; فَقِيرٌ (faqīrun): in need, destitute."
  },
  25: {
    bn: "অতঃপর সেই দুই নারীর একজন অত্যন্ত শালীন ও মর্যাদাপূর্ণ পদক্ষেপে (তামশী 'আলা স্তিহয়া'ইন - tamshī 'alā stiḥyā'in) তার কাছে এসে বলল: 'আমার পিতা আপনাকে আহ্বান করছেন, যাতে আপনি আমাদের পশুদের পানি পান করিয়ে দিয়েছেন তার ন্যায্য পারিশ্রমিক ও প্রতিদান (আজরা মা সাক্বায়তা লানা - ajra mā saqayta lanā) প্রদান করতে পারেন।' অতঃপর মূসা যখন তার নিকট উপস্থিত হয়ে নিজের জীবনের ঘটনাবলী বিস্তারিত বর্ণনা করল, তখন তিনি বললেন: 'তুমি আর বিন্দুমাত্র ভয় পেয়ো না; তুমি সেই জালিম অত্যাচারী সম্প্রদায়ের হাত থেকে সম্পূর্ণরূপে মুক্তি পেয়েছ (নাজাওতা মিনাল ক্বাওমিয যালিমীন - najawta mina l-qawmi ẓ-ẓālimīn)।'",
    en: "Then one of the two women approached him, walking with dignified modesty; she communicated: 'Indeed, my father invites you so he may compensate you with the rightful wage for having watered our flock for us.' And when Moses arrived and recounted his biographical trajectory, the elder comforted him: 'Fear not! You have successfully escaped beyond the reach of the oppressive regime.'",
    core_bn: "শালীন আহ্বান, কৃতজ্ঞতার প্রতিদান ও আশ্রয়ের নিরাপত্তা",
    core_en: "Dignified invitation, honoring benevolent labor, and finding sanctuary with an elder prophet",
    meta_bn: "পরোপকারের শুভ প্রতিদান প্রকৃতি সবসময় উপযুক্ত সময়ে সম্মান ও আশ্রয়ের মাধ্যমে ফিরিয়ে দেয়।",
    meta_en: "Righteous assistance sets off reciprocal societal dynamics, transforming exile into secured sanctuary.",
    lexicon: "اسْتِحْيَاءٍ (istiḥyā'in): modesty, dignified bashfulness; أَجْرَ (ajra): wage/reward; نَجَوْتَ (najawta): you have escaped."
  },
  26: {
    bn: "কন্যাদ্বয়ের একজন প্রস্তাব করল: 'হে আমার পিতা! আপনি তাকে উপযুক্ত পারিশ্রমিকে কর্মে নিযুক্ত করুন (ইস্তা'জিরহু - ista'jirhu); নিশ্চয়ই আপনার নিযুক্ত করার জন্য সর্বোত্তম ব্যক্তি সেই, যে শারীরিকভাবে বলিষ্ঠ ও কর্মক্ষম (আল-ক্বাবিয়্যু - al-qawiyyu) এবং চারিত্রিকভাবে পরম বিশ্বস্ত ও সৎ (আল-আমীন - al-amīn)।'",
    en: "One of the daughters recommended: 'O my father! Hire him on employment; indeed, the optimal person you can ever employ is the physically competent and the thoroughly trustworthy.'",
    core_bn: "যোগ্যতার দুই মৌলিক মাপকাঠি: দক্ষতা ও সততা",
    core_en: "Two golden pillars of human capital recruitment: physical capability and absolute integrity",
    meta_bn: "যেকোনো দায়িত্বে লোক নিয়োগের ক্ষেত্রে শারীরিক বা পেশাগত যোগ্যতা (কুওওয়াত) এবং নৈতিক সততা (আমানত)—এই দুইয়ের চেয়ে উৎকৃষ্ট মাপকাঠি আর নেই।",
    meta_en: "Competence and integrity constitute the twin fundamental criteria for effective institutional recruitment.",
    lexicon: "اسْتَأْجِرْهُ: hire him; الْقَوِيُّ (al-qawiyyu): the strong/capable; الْأَمِينُ (al-amīnu): the trustworthy."
  },
  29: {
    bn: "অতঃপর মূসা যখন তার নির্ধারিত চুক্তির মেয়াদ পূর্ণ করল এবং তার পরিবার নিয়ে যাত্রা করল, তখন সে তূর পর্বতের দিক থেকে একটি আলোর শিখা প্রত্যক্ষ করল (আনাসা মিন জানিবিত তূরি নারান - ānasa min jānibiṭ ṭūri nāran); সে তার পরিবারকে বলল: 'তোমরা এখানে অপেক্ষা করো, নিশ্চয়ই আমি দূরবর্তী আলোর সন্ধান পেয়েছি; হতে পারে আমি সেখান থেকে কোনো পথের দিশা বা সংবাদ নিয়ে আসতে পারব অথবা নিয়ে আসতে পারব অগ্নির প্রজ্জ্বলিত জ্বলন্ত কাঠখণ্ড (জাযওয়াতাম মিনান নার - jadhwatan mina n-nār), যেন তোমরা উত্তাপ গ্রহণ করে নিজেদের রক্ষা করতে পারো।'",
    en: "Then when Moses had fulfilled the contractual term and was journeying with his household, he spotted from the flank of Mount Tur a radiant fire; he told his family: 'Remain stationed here; indeed, I have perceived a thermal energy source; perhaps I will bring you directional coordinates from there or a burning ember of fire so that you may warm yourselves.'",
    core_bn: "মেয়াদপূর্তি, আলোর সন্ধান ও পরিবার রক্ষা",
    core_en: "Completion of contractual term and spotting the theophanic fire upon Mount Tur",
    meta_bn: "প্রতিশ্রুতি রক্ষা ও দায়িত্বশীল জীবনযাপনের পরই মানুষ বৃহত্তর মহাজাগতিক সত্যের আলোর মুখোমুখি হয়।",
    meta_en: "Fulfilling ethical and familial responsibilities precedes entry into cosmic prophetic communion.",
    lexicon: "قَضَى الْأَجَلَ: fulfilled the term; جَذْوَةٍ (jadhwatin): burning brand/ember; تَصْطَلُونَ: warm yourselves."
  },
  31: {
    bn: "'আর তুমি তোমার লাঠি মাটিতে নিক্ষেপ করো।' অতঃপর যখন সে ওটাকে তীব্র গতিশীল সাপের মতো সচল ও আন্দোলিত হতে দেখল (তাহতাযযু কা'আন্নাহা জান্নুন - tahtazzu ka'annahā jānnun), তখন সে পেছনের দিকে প্রস্থান করল এবং ফিরেও তাকাল না; তখন সম্বোধন করা হলো: 'হে মূসা! সামনে এগিয়ে এসো এবং ভয় পেয়ো না; নিশ্চয়ই তুমি সর্বতোভাবে সম্পূর্ণ নিরাপদ ও সুরক্ষিতদের (মিনাল আমিনীন - mina l-āminīn) অন্তর্ভুক্ত।'",
    en: "'And cast down your staff.' But when he saw it vibrating with rapid kinetic motion as if it were a swift serpent, he retreated in flight without looking back. 'O Moses! Approach and fear not; indeed, you are among the entirely secure!'",
    core_bn: "বস্তুর রূপান্তর ও অভয়ের ঐশ্বরিক নিশ্চয়তা",
    core_en: "Kinetic transformation of the staff and divine reassurance of absolute security",
    meta_bn: "অলৌকিক শক্তির সম্মুখে প্রাথমিক মানবিক ভয় থাকা স্বাভাবিক, কিন্তু সত্যের সংস্পর্শেই চূড়ান্ত অভয় প্রতিষ্ঠিত হয়।",
    meta_en: "Witnessing startling ontological shifts triggers protective flight, countered immediately by divine pacification.",
    lexicon: "تَهْتَزُّ (tahtazzu): writhing/vibrating; جَانٌّ (jānnun): swift serpent; الْآمِنِينَ: the secure."
  },
  32: {
    bn: "'তুমি তোমার হাত তোমার পোশাকের বক্ষদেশে প্রবেশ করাও, তা কোনো রোগ বা ত্রুটিহীন অবস্থায় উজ্জ্বল দীপ্তিময় হয়ে বেরিয়ে আসবে; আর মানসিক ভীতি প্রশমিত করার জন্য তোমার হাত তোমার বুকের সাথে চেপে ধরো; এ দুটি হচ্ছে ফেরাউন ও তার শাসকগোষ্ঠীর সমীপে উপস্থাপনের জন্য তোমার প্রতিপালকের পক্ষ থেকে প্রেরিত দুটি অকাট্য প্রামাণ্য নিদর্শন (বুরহানান - burhānān); নিশ্চয়ই তারা ছিল প্রাকৃতিক বিধান লঙ্ঘনকারী চরম অবাধ্য এক সম্প্রদায়।'",
    en: "'Insert your hand into the opening of your garment; it will emerge radiantly white without defect; and draw your arm close to your chest to steady yourself against anxiety; these are two empirical proofs from your Sustainer directed to Pharaoh and his ruling council; indeed, they have been a defiantly transgressive people.'",
    core_bn: "দীপ্তিমান হাত, স্নায়ুবিক নিয়ন্ত্রণ ও প্রামাণ্য নিদর্শন",
    core_en: "Radiant hand, biofeedback technique for calming fear, and the two empirical proofs",
    meta_bn: "বুকের ওপর হাত চেপে ধরা ভীতি দূর করার একটি চমৎকার জৈবিক ও স্নায়বিক কৌশল (বায়োফিডব্যাক)।",
    meta_en: "Drawing the arm close serves as somatic biofeedback regulating autonomic fear responses.",
    lexicon: "بَيْضَاءَ مِنْ غَيْرِ سُوءٍ: white without defect; اضْمُمْ إِلَيْكَ جَنَاحَكَ: draw your arm close; بُرْهَانَانِ: two proofs."
  },
  33: {
    bn: "মূসা নিবেদন করল: 'হে আমার প্রতিপালক! আমি অতীতে তাদের একজনের প্রাণহানি ঘটিয়েছিলাম, ফলে আমি প্রবল আশঙ্কা করছি তারা আমাকে প্রতিশোধমূলক হত্যা করতে পারে;'",
    en: "Moses submitted: 'My Sustainer! Indeed, I accidentally caused the death of a man among them, and I legitimately fear they will execute me in retribution;'",
    core_bn: "বাস্তব আশঙ্কার অকপট প্রকাশ",
    core_en: "Candid acknowledgement of legitimate security risks before embarking on mission",
    meta_bn: "ঐশ্বরিক দায়িত্ব পেলেও নিজের মানবিক ঝুঁকি ও অতীত সীমাবদ্ধতাকে স্রষ্টার কাছে প্রকাশ করা সততার অংশ।",
    meta_en: "Realistic risk assessment and transparent communication of vulnerabilities are integral to authentic leadership.",
    lexicon: "قَتَلْتُ مِنْهُمْ نَفْسًا: I killed from them a person; يَقْتُلُونِ: they will kill me."
  },
  34: {
    bn: "'আর আমার ভাই হারূন আমার চেয়ে বাচনভঙ্গি ও ভাষাগত অভিব্যক্তিতে অনেক বেশি প্রাঞ্জল ও স্পষ্টভাষী (আফসাহু মিন্নী লিসানান - afṣaḥu minnī lisānan); অতএব তাকে আমার সাথে সহায়ক শক্তি ও সমর্থনকারী হিসেবে প্রেরণ করো (রিদ'আই ইউসাদ্দিক্বুনী - rid'an yuṣaddiqunī), যে আমার বক্তব্যকে সত্য প্রতিপন্ন করবে; নিশ্চয়ই আমি আশঙ্কা করি তারা আমাকে মিথ্যাবাদী বলে প্রত্যাখ্যান করবে।'",
    en: "'And my brother Aaron is far more articulate than me in spoken eloquence; therefore dispatch him with me as a supportive collaborator who will substantiate my discourse; indeed, I fear that they will dismiss me as a fabricator.'",
    core_bn: "দলগত শক্তির গুরুত্ব ও প্রাঞ্জল বাগ্মীতার স্বীকৃতি",
    core_en: "Recognizing complementary communication skills and requesting a trusted co-advocate",
    meta_bn: "অন্যের বিশেষ প্রতিভাকে স্বীকার করে তাকে দায়িত্বের সহযোগী হিসেবে নেওয়া নেতার দূরদর্শিতার প্রমাণ।",
    meta_en: "Effective mission design pairs substantive ideological authority with high-clarity rhetorical communicators.",
    lexicon: "أَفْصَحُ (afṣaḥu): more articulate; رِدْءًا (rid'an): helper/reinforcement; يُصَدِّقُنِي: confirms me."
  },
  36: {
    bn: "অতঃপর মূসা যখন তাদের সমীপে আমাদের সুসংহত ও সুস্পষ্ট প্রামাণ্য নিদর্শনাবলী নিয়ে উপস্থিত হলো, তখন তারা অহংকারভরে বলল: 'এ তো কেবল উদ্ভাবিত প্রতারণা ও জাদুকরি বিভ্রম ছাড়া আর কিছুই নয় (সিহরুম মুফতারা - siḥrun muftarā); আর আমরা আমাদের প্রাচীন পূর্বপুরুষদের ঐতিহ্যে এমন কোনো কথার কথা কখনো শুনিনি!'",
    en: "But when Moses arrived before them with Our explicit evidentiary signs, they scoffed: 'This is nothing but fabricated illusion and sophisticated sorcery, and never did we hear of such doctrines among our ancient ancestors!'",
    core_bn: "প্রমাণ প্রত্যাখ্যানের সনাতন অন্ধ ঐতিহ্যবাদী অজুহাত",
    core_en: "Appealing to ancestral traditionalism to dismiss empirical evidence as mere trickery",
    meta_bn: "প্রচলিত ধারণার বাইরে কোনো নতুন বৈপ্লবিক সত্য এলে অন্ধ সমাজ তাকে ঐতিহ্য-বিরোধী বলে বাতিল করতে চায়।",
    meta_en: "Entrenched hierarchies invoke traditionalist antiquity to reject revolutionary empirical proofs.",
    lexicon: "سِحْرٌ مُّفْتَرًى (siḥrun muftarā): invented sorcery; آبَائِنَا الْأَوَّلِينَ: our ancient fathers."
  },
  37: {
    bn: "মূসা প্রত্যুত্তরে বলল: 'আমার প্রতিপালকই সবচেয়ে ভালো অবগত আছেন কে তাঁর পক্ষ থেকে সার্বিক সত্যের হেদায়াত নিয়ে এসেছে এবং কার জন্য নির্ধারিত রয়েছে এই পার্থিব ও পরকালীন আবাসের চূড়ান্ত শুভ পরিণাম ('আক্বিবাতুদ দার - 'āqibatu d-dār); নিশ্চয়ই কোনো অন্যায়কারী অত্যাচারী কখনো চূড়ান্ত সাফল্য লাভ করতে পারে না (লা ইউফলিহুয যালিমূন - lā yufliḥu ẓ-ẓālimūn)।'",
    en: "And Moses countered: 'My Sustainer is best aware of who has arrived with verified guidance from His presence and whose will be the ultimate triumphant destiny; indeed, the systemic oppressors will never attain sustainable success.'",
    core_bn: "সত্যের বিজয় ও স্বৈরাচারের অবধারিত ব্যর্থতা",
    core_en: "Moral certainty in systemic guidance and the immutable failure of tyranny",
    meta_bn: "সাময়িকভাবে স্বৈরাচার শক্তিশালী দেখা গেলেও দীর্ঘমেয়াদে জুলুম কখনোই সফল হতে পারে না।",
    meta_en: "Systemic injustice cannot achieve long-term equilibrium; ethical truth inevitably claims the ultimate outcome.",
    lexicon: "بِالْهُدَىٰ (bi-l-hudā): with guidance; عَاقِبَةُ الدَّارِ: final home/outcome; لَا يُفْلِحُ الظَّالِمُونَ: oppressors do not prosper."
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
console.log(`Successfully updated ${count} ayahs in Surah 28 Part 1.`);

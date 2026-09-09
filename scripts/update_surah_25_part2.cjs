const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/25.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  42: {
    modern_translation_bn: "'সে তো আমাদেরকে আমাদের উপাস্য দেবতাদের পূজা থেকে প্রায় বিচ্যুতই করে ফেলেছিল, যদি না আমরা তাদের পূজায় অবিচল ও ধৈর্যশীল (সবর - Sabr) থাকতাম!' কিন্তু তারা যখন আসন্ন শাস্তি ও পরিণতি প্রত্যক্ষ করবে, তখন তারা স্পষ্টভাবে জানতে পারবে যে, কে জীবনপথের দিক থেকে সবচেয়ে বেশি বিভ্রান্ত ও পথভ্রষ্ট (আদাল্লু সাবিলা - Adallu Sabīlā)।",
    modern_translation_en: "'He almost led us away from our deities had we not shown steadfast resilience toward them!' But they shall inevitably know, when they witness the punitive retribution, who is most drastically deviated from the true path.",
    core_meaning_bn: "ভ্রান্ত আস্থায় অবিচলতার অহমিকা এবং শাস্তির সময় সত্যের উন্মোচন",
    core_meaning_en: "Dogmatic adherence to false deities and revelation of ultimate misguidance",
    meta_bn: "অন্ধ নিষ্ঠা বনাম বাস্তব সত্য",
    meta_en: "Psychological obstinacy and eschatological clarity",
    lexicon_modern_notes: "layudillunā: almost diverted us; sabarnā: persevered stubbornly; adallu sabīlan: most severely deviated from the optimal trajectory."
  },
  43: {
    modern_translation_bn: "তুমি কি তাকে প্রত্যক্ষ করেছ যে তার নিজস্ব প্রবৃত্তি, খেয়ালখুশি ও কামনা-বাসনাকে (হাওয়া - Hawā) তার উপাস্য প্রভু বানিয়ে নিয়েছে? তবে কি তুমি তার কর্মের জিম্মাদার ও অভিভাবক (ওয়াকীল - Wakīl) হতে পারবে?",
    modern_translation_en: "Have you observed the one who has adopted his own egocentric desires and subjective whims as his deity? Could you then serve as a guarantor and guardian over him?",
    core_meaning_bn: "কুপ্রবৃত্তিকে খোদা বানানোর মনস্তাত্ত্বিক অধঃপতন",
    core_meaning_en: "Subjugation of intellect to egocentric desire (Hawā) as self-deification",
    meta_bn: "আত্মমুগ্ধতা ও প্রবৃত্তির দাসত্ব",
    meta_en: "Psychological narcissism and idolatry of subjective impulses",
    lexicon_modern_notes: "ilāhahu hawāhu: deification of egocentric desire and subconscious impulses; wakīlan: custodian/guarantor."
  },
  44: {
    modern_translation_bn: "অথবা তুমি কি মনে কর যে, তাদের অধিকাংশই যৌক্তিকভাবে শোনে (য়াসমা'ঊন - Yasma'ūn) কিংবা বিবেক-বুদ্ধি প্রয়োগ করে অনুধাবন (ইয়া'ক্বিলূন - Ya'qilūn) করে? বস্তুত তারা গৃহপালিত চতুষ্পদ পশুর (কাল-আন'আম - Kal-An'ām) মতো; বরং তারা সঠিক গতিপথের দিক থেকে পশুর চেয়েও বহু গুণ বেশি বিভ্রান্ত ও পথভ্রষ্ট!",
    modern_translation_en: "Or do you imagine that most of them genuinely listen or rationally comprehend? They are merely like non-reasoning livestock; rather, they are even more severely deviated off the cognitive path!",
    core_meaning_bn: "বুদ্ধিহীন ও বিবেকবর্জিত মানুষের পশুর চেয়েও অধঃপতন",
    core_meaning_en: "Intellectual atrophy and sub-animal regression of the unreasoning mind",
    meta_bn: "বোধশক্তির অবক্ষয় ও পশুপ্রবৃত্তি",
    meta_en: "Cognitive atrophy, blind herd mentality, and moral regression",
    lexicon_modern_notes: "yasma'ūna aw ya'qilūna: auditory comprehension and analytical reasoning; kal-an'ām: like unreasoning herbivores/livestock; aḍallu sabīlan: farther off the optimal evolutionary trajectory."
  },
  45: {
    modern_translation_bn: "তুমি কি তোমার প্রতিপালকের সৃষ্টিপ্রকৌশলের দিকে দৃষ্টিপাত কর না—কীভাবে তিনি ছায়াকে প্রসারিত ও দীর্ঘায়িত (মাদ্দাজ জিল্ল - Maddaz-Zill) করেন? আর তিনি ইচ্ছে করলে একে গতিহীন ও স্থির (সাকিনান - Sākinan) করে দিতে পারতেন; অতঃপর আমি সূর্যকে করেছি তার গতি ও ব্যাপ্তির নির্দেশক ও নিয়ামক (দালীল - Dalīl)।",
    modern_translation_en: "Have you not observed the systemic design of your Sustainer—how He elongates and extends the shadow? And had He willed, He could have rendered it stationary; then We established the sun as its dynamic indicator and calibrator.",
    core_meaning_bn: "ছায়ার সম্প্রসারণ, অপটিক্যাল জ্যামিতি ও সূর্যের অবস্থান",
    core_meaning_en: "Optics of shadow elongation, planetary rotation, and solar indication",
    meta_bn: "আলোকবিজ্ঞান, গ্রহের ঘূর্ণন ও ছায়ার গতিশীলতা",
    meta_en: "Planetary mechanics, solar elevation angle, and optical shadow dynamics",
    lexicon_modern_notes: "madda l-zill: elongated the projected shadow; sākinan: static/stationary (implying non-rotating planet); dalīlan: geometric indicator/causal determinant."
  },
  47: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি তোমাদের জন্য রাতকে আবরণ (লিবাস - Libās) স্বরূপ করেছেন, নিদ্রাকে করেছেন শারীরিক ও স্নায়বিক বিশ্রাম (সুবাত - Subāt) এবং দিনকে করেছেন কর্মচাঞ্চল্যে পুনরুজ্জীবনের কাল (নুশূর - Nushūr)।",
    modern_translation_en: "And it is He who established the night for you as an encompassing mantle, sleep as an indispensable neuromuscular rest, and ordained the daytime as a dynamic resurrection of productive activity.",
    core_meaning_bn: "রাতের অন্ধকার, নিদ্রার স্নায়বিক বিশ্রাম ও দিনের কর্মোদ্যম",
    core_meaning_en: "Circadian biology: nocturnal cover, neuromuscular sleep restorative, and diurnal metabolic arousal",
    meta_bn: "সার্কাডিয়ান ছন্দ ও মানব শারীরবৃত্ত",
    meta_en: "Chronobiology, circadian rhythm, homeostatic restoration, and diurnal dynamism",
    lexicon_modern_notes: "libāsan: shielding garment/dark barrier; subātan: neuromuscular cessation/restorative suspension; nushūran: widespread diurnal arousal and metabolic activation."
  },
  49: {
    modern_translation_bn: "যাতে আমি তা দিয়ে শুষ্ক মৃত ভূখণ্ডকে সঞ্জীবিত ও উর্বর করি এবং আমার সৃষ্টির অন্তর্ভুক্ত অগণিত চতুষ্পদ গবাদিপশু ও বহু মানবগোষ্ঠীকে পর্যাপ্ত পানীয় সরবরাহ (নুসকিয়া - Nusqiya) করি।",
    modern_translation_en: "That We may revitalize thereby an arid, desiccated terrain and provide hydration to Our biological creations—countless herds of livestock and vast populations of human beings.",
    core_meaning_bn: "বৃষ্টির মাধ্যমে শুষ্ক ভূখণ্ডের পুনরুজ্জীবন ও প্রাণিকুলের পানীয় সংস্থান",
    core_meaning_en: "Hydrological resuscitation of arid biomes and sustained water supply for fauna and humanity",
    meta_bn: "পানি চক্র ও জীবজগতের টিকে থাকা",
    meta_en: "Terrestrial hydrology, ecological regeneration, and biological sustenance",
    lexicon_modern_notes: "baldatan maytan: desiccated/barren ecosystem; nusqiyahu: hydrate and sustain physiologically; anāsiyya: human collectives/populations."
  },
  51: {
    modern_translation_bn: "এবং আমি ইচ্ছে করলে প্রত্যেক জনপদে পৃথক পৃথক সতর্ককারী পাঠাতে পারতাম (কিন্তু আমি একক সার্বজনীন বার্তার মাধ্যমে সমগ্র মানবজাতিকে এক সুসংগত ঐক্যে আবদ্ধ করেছি)।",
    modern_translation_en: "And had We willed, We could have commissioned into every local settlement a separate warner (yet We unified humanity under a single universal message).",
    core_meaning_bn: "সার্বজনীন একক বার্তার মাধ্যমে বিশ্বমানবতার ঐক্য",
    core_meaning_en: "Universal unified prophetic mission over localized fragmentation",
    meta_bn: "একক ঐশী বার্তা ও বৈশ্বিক ঐক্য",
    meta_en: "Universal systemic coherence vs fragmented localized messengers",
    lexicon_modern_notes: "laba'athnā: surely dispatched; nadhīran: specialized warner."
  },
  53: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি পাশাপাশি দুই জলরাশিকে সংলগ্নভাবে প্রবাহিত (মারাজা - Maraja) করেছেন—একটি অতি মিষ্ট সুপেয় ও তৃষ্ণা নিবারক (আযবুন ফুরাত - 'Adhbun Furāt) এবং অপরটি অতিরিক্ত লবণাক্ত ও তিক্ত ক্ষারযুক্ত (মিলহুন উযায - Milhun Ujāj); এবং উভয়ের মধ্যবর্তী সংযোগস্থলে তিনি স্থাপন করেছেন এক প্রাকৃতিক অন্তর্বর্তী প্রতিবন্ধক (বারযাখ - Barzakh) এবং একটি অনতিক্রম্য দুর্ভেদ্য সীমানা-প্রাচীর (হিজরাম মাহজূরা - Hijran Mahjūrā)।",
    modern_translation_en: "And it is He who has released adjacent the two aqueous bodies—this one sweet, palatable, and thirst-quenching, and that one intensely saline, bitter, and caustic; and He positioned between them a physical thermodynamic barrier (Barzakh) and an impermeable, demarcated partition (Hijran Mahjūrā).",
    core_meaning_bn: "মিষ্টি ও লবণাক্ত দুই সমুদ্রের সংগমস্থল এবং অনতিক্রম্য প্রাকৃতিক অন্তরাল",
    core_meaning_en: "Oceanography: Halocline/pycnocline thermodynamic water barrier between marine and fluvial bodies",
    meta_bn: "সমুদ্রবিজ্ঞান, জলরাশির ঘনত্ব ও লবণাক্ততার প্রাকৃতিক বিভাজন",
    meta_en: "Physical oceanography, density differentials, halocline stratification, and fluid barrier dynamics",
    lexicon_modern_notes: "maraja: caused to meet and flow adjacent; 'adhbun furāt: sweet, freshwater fluvial system; milhun ujāj: hyper-saline, bitter marine brine; barzakhan: pycnocline/halocline fluid barrier; hijran mahjūran: strictly confined, impermeable hydrographic boundary."
  },
  54: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি তরল পানি ও সাইটোপ্লাজমীয় উপাদান (আল-মা' - Al-Mā') থেকে মানব প্রজাতিকে (বাশার - Bashar) সৃষ্টি করেছেন; অতঃপর তার মধ্য থেকে রক্ত সম্পর্কিত বংশধারা (নাসাব - Nasab) এবং বৈবাহিক আত্মীয়তার মেলবন্ধন (সিহর - Sihr) গড়ে তুলেছেন; আর তোমার প্রতিপালক চিরন্তন সর্বময় ক্ষমতার অধিকারী (ক্বাদীর - Qadīr)।",
    modern_translation_en: "And it is He who developed from aqueous fluid the human organism, then structured for it genealogical lineage and relational alliances through marriage; and your Sustainer is ever Omnipotent.",
    core_meaning_bn: "পানি থেকে মানবজীবনের জৈব সৃষ্টি এবং রক্ত ও বৈবাহিক সম্পর্কের বিন্যাস",
    core_meaning_en: "Aqueous biological synthesis of humanity; structuring of genealogical and affinal social networks",
    meta_bn: "জীবকোষের জলীয় ভিত্তি ও সামাজিক সম্পর্ক",
    meta_en: "Cellular biochemistry (aqueous origin of life) and sociological kinship architectures",
    lexicon_modern_notes: "mina l-mā'i basharan: cellular life synthesized from water/aqueous matrix; nasaban: genetic/patrilineal descent; sihran: affinal/marital kinship ties; qadīran: possessed of infinite creative capacity."
  },
  56: {
    modern_translation_bn: "এবং আমি তোমাকে কেবল সুসংবাদের বার্তা প্রদানকারী (মুবাশশির - Mubashshir) এবং যুক্তিগ্রাহ্য সতর্ককারী (নাযীর - Nadhīr) হিসেবেই প্রেরণ করেছি।",
    modern_translation_en: "And We have dispatched you not except as a harbinger of constructive glad tidings and an objective warner.",
    core_meaning_bn: "সুসংবাদ ও সতর্কবাণীর ভারসাম্যপূর্ণ বার্তা",
    core_meaning_en: "Transmission of constructive hope and rational deterrence",
    meta_bn: "নবুওয়াতের মূল দায়িত্ব",
    meta_en: "Dual prophetic dynamics: positive reinforcement and deterrence",
    lexicon_modern_notes: "mubashshiran: herald of evolutionary success and ethical reward; nadhīran: warner against destructive consequences."
  },
  57: {
    modern_translation_bn: "তুমি বল, 'আমি এজন্য তোমাদের কাছে কোনো পারিশ্রমিক বা বৈষয়িক প্রতিদান (আজর - Ajr) চাই না; কেবল এটুকুই চাই যে, যার ইচ্ছা সে যেন তার প্রতিপালকের দিকে পরিচালিত সঠিক জীবনপথ (সাবীল - Sabīl) অবলম্বন করে।'",
    modern_translation_en: "Say, 'I do not demand of you any material compensation for this; except that whoever exercises free volition may adopt a straight trajectory toward his Sustainer.'",
    core_meaning_bn: "নিঃস্বার্থ বার্তা প্রচার ও স্বাধীন ইচ্ছায় পথ গ্রহণ",
    core_meaning_en: "Altruistic guidance and non-coercive volitional alignment with God",
    meta_bn: "আর্থিক স্বার্থহীনতা ও ব্যক্তি স্বাধীনতা",
    meta_en: "Economic selflessness and autonomous human agency",
    lexicon_modern_notes: "ajrin: monetary/material wage; sabīlan: dedicated spiritual and ethical course."
  },
  58: {
    modern_translation_bn: "এবং তুমি পরম আস্থা ও নির্ভরতা স্থাপন কর সেই চিরঞ্জীব চিরবিরাজমান সত্তার (আল-হায়্য - Al-Hayy) ওপর যিনি কখনো মৃত্যুবরণ করবেন না, এবং তাঁর মহিমাকীর্তনের সাথে তাসবীহ পাঠ কর; আর তাঁর সৃষ্টি ও বান্দাদের সকল ভুলত্রুটি ও অপরাধের অনুপুঙ্খ খবর রাখার ব্যাপারে তিনিই সম্যক পরিজ্ঞাত (খাবীর - Khabīr) হিসেবে যথেষ্ট।",
    modern_translation_en: "And anchor your absolute reliance upon the Ever-Living Entity who never undergoes cessation or mortality, and celebrate His transcendental perfection with objective praise; and sufficient is He as fully Cognizant of the transgressions of His servants.",
    core_meaning_bn: "চিরঞ্জীব সত্তার ওপর নির্ভরতা এবং সর্বময় সচেতনতা",
    core_meaning_en: "Reliance on the immortal Self-Sustaining Reality and divine awareness of deeds",
    meta_bn: "পরম নির্ভরতা ও শাশ্বত জীবন",
    meta_en: "Unconditional reliance on the eternal Living Source",
    lexicon_modern_notes: "al-hayyi alladhī lā yamūt: the immortal ontological Reality; tawakkal: entrust functional agency; khabīran: exhaustively informed."
  },
  59: {
    modern_translation_bn: "যিনি মহাকাশমণ্ডল, পৃথিবী এবং উভয়ের অন্তর্বর্তী সবকিছুকে ছয়টি মহাজাগতিক কালপর্বে (সিত্তাতি আইয়্যাম - Sittati Ayyām) সৃষ্টি করেছেন; অতঃপর তিনি সার্বিক কর্তৃত্বের মহা আরশে (আল-আরশ - Al-'Arsh) সুপ্রতিষ্ঠিত হলেন; তিনিই পরম করুণাময় রহমান; অতএব তাঁর প্রকৃতি ও পরিচয় সম্পর্কে তাকেই জিজ্ঞেস কর যে সম্যক অবগত ও প্রাজ্ঞ (খাবীর - Khabīr)।",
    modern_translation_en: "He who created the celestial cosmos and the terrestrial domain and whatever exists between them in six cosmological epochs, then established His sovereign authority over the Cosmic Throne—the Most Gracious; so inquire concerning Him from one who is deeply cognizant and informed.",
    core_meaning_bn: "ছয় মহাজাগতিক যুগে সৃষ্টি এবং মহা আরশের সার্বভৌম কর্তৃত্ব",
    core_meaning_en: "Cosmic genesis in six developmental evolutionary epochs and supreme throne authority",
    meta_bn: "সৃষ্টিতত্ত্বের যুগ ও মহাজাগতিক সার্বভৌমিকতা",
    meta_en: "Cosmological genesis, evolutionary epochs, and supreme metaphysical authority",
    lexicon_modern_notes: "sittati ayyām: six cosmic developmental evolutionary periods/epochs; istawā 'alā l-'arsh: assumed absolute operational sovereignty; khabīran: a profoundly knowledgeable expert."
  },
  60: {
    modern_translation_bn: "এবং যখন তাদেরকে বলা হয়, 'পরম করুণাময় রহমানের সমীপে বিনম্র চিত্তে প্রণিপাত ও আত্মসমর্পণ কর', তখন তারা উদ্ধতভাবে বলে, 'রহমান আবার কে? তুমি আমাদেরকে যার আদেশ করবে আমরা কি নির্বিচারে তারই সামনে সিজদা করব?' আর এই আহ্বান তাদের সত্য থেকে পলায়নপর বিতৃষ্ণাই (নুফূর - Nufūr) কেবল বৃদ্ধি করে।",
    modern_translation_en: "And when it is articulated unto them, 'Prostrate in humble surrender before the Most Gracious (Ar-Rahman),' they cynically retort, 'And what is the Most Gracious? Shall we prostrate blindly to whatever you dictate to us?' And this invitation merely escalates their recalcitrant aversion.",
    core_meaning_bn: "রহমানের পরিচয় সম্পর্কে দাম্ভিক অজ্ঞতা এবং সত্যের প্রতি অনীহা",
    core_meaning_en: "Cynical contempt toward the divine attribute Ar-Rahman and amplified aversion",
    meta_bn: "রহমান নামের ব্যাপকতা ও অন্তরের কাঠিন্য",
    meta_en: "Cognitive resistance to divine benevolence and reactionary polarization",
    lexicon_modern_notes: "ar-rahmān: the universally benevolent Matrix of existence; usjudū: submit unconditionally; nufūran: aversion/flight like startled beasts."
  },
  61: {
    modern_translation_bn: "পরম কল্যাণময় ও মহিমান্বিত সেই সত্তা যিনি মহাশূন্যের মহাকাশে বিশাল নক্ষত্রপুঞ্জ ও তারামণ্ডলীর কক্ষপথীয় ক্ষেত্রসমূহ (বুরূজ - Burūj) স্থাপন করেছেন, এবং তাতে স্থাপন করেছেন এক প্রজ্বলিত তাপ ও আলোক-উৎসারী সৌরপ্রদীপ (সিরাজ - Sirāj) এবং পরোক্ষ আলোর প্রতিফলনকারী উজ্জ্বল চন্দ্র (কামারান মুনীরা - Qamaran Munīrā)।",
    modern_translation_en: "Exalted and blessed is the One who situated massive constellation fields and galactic coordinates within the celestial space, and placed therein an intensely incandescent thermonuclear lamp (the Sun) and a reflective luminous moon.",
    core_meaning_bn: "মহাকাশের তারামণ্ডলী, প্রজ্বলিত সূর্য এবং আলো-প্রতিফলনকারী চন্দ্রের জ্যোতির্বিজ্ঞান",
    core_meaning_en: "Astrophysics: Celestial constellations (Burūj), incandescent thermonuclear sun (Sirāj), and reflective luminous moon (Munīr)",
    meta_bn: "জ্যোতির্বিজ্ঞান ও নক্ষত্রমণ্ডলীর মহিমা",
    meta_en: "Astrophysics, stellar nucleosynthesis, constellations, and lunar optical reflectance",
    lexicon_modern_notes: "burūjan: massive stellar constellations/gravitational celestial coordinates; sirājan: self-luminous blazing fusion furnace (the Sun); qamaran munīran: illuminated moon through optical reflection."
  },
  62: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি রাত ও দিনকে পরস্পরের অনুবর্তী পর্যায়ক্রমিক আবর্তনশীল (খিলফাহ - Khilfah) করেছেন তার জন্য যে সচেতনভাবে চিন্তা-ভাবনা (ইয়াযযাক্কার - Yadhakkara) করতে চায় কিংবা যথার্থ কৃতজ্ঞতা ও উপলব্ধি (শুকূর - Shukūr) প্রকাশ করতে চায়।",
    modern_translation_en: "And it is He who rendered the alternation of night and day in perpetual cyclical succession for whoever intends to reflect cognitively or desires to express functional gratitude.",
    core_meaning_bn: "দিবারাত্রির পর্যায়ক্রমিক আবর্তন ও চিন্তাশীলতার তাগিদ",
    core_meaning_en: "Planetary rotational succession of diurnal cycles as cognitive catalyst",
    meta_bn: "সময়ের আবর্তন ও প্রজ্ঞাময় পর্যবেক্ষণ",
    meta_en: "Planetary rotation, temporal cycles, and intellectual stimulus",
    lexicon_modern_notes: "khilfatan: alternating in cyclic succession through planetary rotation; yadhakkara: retrieve cognitive consciousness; shukūran: manifest active gratitude."
  },
  63: {
    modern_translation_bn: "এবং পরম করুণাময় রহমানের প্রকৃত অনুগত বান্দা তারাই যারা পৃথিবীতে পরম বিনম্রতা, শান্তি ও অহংকারমুক্তভাবে (হাওনান - Hawnan) বিচরণ করে; আর যখন অজ্ঞ অসংযত ব্যক্তিরা তাদেরকে অযৌক্তিকভাবে সম্বোধন করে, তখন তারা শান্তিময় ও সংঘাতমুক্ত কথা (সালামা - Salāmā) বলে বিদায় নেয়।",
    modern_translation_en: "And the true servants of the Most Gracious are those who traverse the earth with humble poise and dignity, and when the impulsive, ignorant confront them, they respond with words of peace and de-escalation.",
    core_meaning_bn: "রহমানের বান্দাদের বিনম্র চালচলন ও অজ্ঞদের প্রতি শান্তির আচরণ",
    core_meaning_en: "Epitome of emotional maturity: humble terrestrial conduct and dignified de-escalation",
    meta_bn: "মানবিক বিনয় ও সংঘাত এড়ানোর মনস্তত্ত্ব",
    meta_en: "Psychological resilience, behavioral humility, and nonviolent communication",
    lexicon_modern_notes: "hawnan: with grace, modesty, and emotional balance; al-jāhilūna: intellectually crude, reactionary individuals; qālū salāman: articulate peaceful de-escalation."
  },
  64: {
    modern_translation_bn: "এবং যারা তাদের প্রতিপালকের সান্নিধ্যে রজনী যাপন করে অবনত প্রণিপাতে (সুজ্জাদা - Sujjadā) এবং ধীরস্থির দাঁড়ানো আত্মমগ্নতায় (ক্বিয়াম - Qiyām)।",
    modern_translation_en: "And those who dedicate portions of their night before their Sustainer, prostrating in absolute submission and standing in focused mindfulness.",
    core_meaning_bn: "রাতের একান্তে সিজদা ও কিয়ামে নিমগ্নতা",
    core_meaning_en: "Nocturnal devotion: synchronized prostration and conscious standing",
    meta_bn: "রাতের ইবাদত ও আত্মিক বিকাশ",
    meta_en: "Nocturnal introspection, spiritual alignment, and meditative discipline",
    lexicon_modern_notes: "yabītūna: spend the nocturnal hours; sujjadan: in physiological and mental prostration; qiyāman: in upright standing focus."
  },
  66: {
    modern_translation_bn: "নিশ্চয় সেই জাহান্নাম সুদৃঢ় স্থায়ী বাসস্থান (মুস্তাকার্র - Mustaqarr) এবং অস্থায়ী অবস্থানস্থল (মুকাম - Muqām) হিসেবে চরম নিকৃষ্ট!",
    modern_translation_en: "Indeed, it is an abysmal permanent resting ground and a catastrophic temporary station!",
    core_meaning_bn: "জাহান্নামের বাসস্থান হিসেবে চরম নিকৃষ্টতা",
    core_meaning_en: "Extreme abomination of hellfire as residence and settlement",
    meta_bn: "আবাসিক নিকৃষ্টতা ও চরম দুর্ভোগ",
    meta_en: "Ecological and existential misery of catastrophic settlement",
    lexicon_modern_notes: "sā'at: abhorrent/catastrophic; mustaqarran: permanent ecological settlement; muqāman: temporary lodging/dwelling."
  },
  67: {
    modern_translation_bn: "এবং যারা সম্পদ ব্যয়ের ক্ষেত্রে কোনো প্রকার অপচয় ও বাড়াবাড়ি (ইসরাফ - Isrāf) করে না এবং সংকীর্ণ কৃপণতাও (কাতর - Qatr) করে না; বরং তাদের নীতি হলো এই দুই প্রান্তিকতার মধ্যবর্তী এক সুষম, পরিমিত ও ভারসাম্যপূর্ণ অবস্থান (কাওয়াম - Qawām)।",
    modern_translation_en: "And those who, when they allocate resources and spend, commit neither wasteful extravagance nor miserly withholding, but maintain a justly calibrated, sustainable equilibrium between them.",
    core_meaning_bn: "অর্থ ব্যয়ে অপচয় ও কৃপণতামুক্ত ভারসাম্যপূর্ণ অর্থনীতি",
    core_meaning_en: "Macroeconomic balance: rejection of both profligacy and austerity in favor of optimal equilibrium",
    meta_bn: "অর্থনৈতিক ভারসাম্য ও পরিমিতিবোধ",
    meta_en: "Economic prudence, resource sustainability, and optimal equilibrium",
    lexicon_modern_notes: "lam yusrifū: avoid hyper-consumption and profligacy; lam yaqturū: avoid hoarding and deprivation; qawāman: precise equilibrium/golden mean."
  },
  69: {
    modern_translation_bn: "চূড়ান্ত পুনরুত্থান দিবসে তার শাস্তি বহুগুণে বৃদ্ধি করা হবে এবং সে সেখানে চিরকাল চরম লাঞ্ছিত ও হেয়প্রতিপন্ন (মুহানা - Muhānā) অবস্থায় অবস্থান করবে।",
    modern_translation_en: "The punitive retribution will be exponentially compounded for him on the Day of Resurrection, and he will abide therein perpetually humiliated.",
    core_meaning_bn: "অপরাধীদের জন্য বহুগুণিত শাস্তি এবং চিরস্থায়ী লাঞ্ছনা",
    core_meaning_en: "Exponential compounding of punishment and eternal abasement",
    meta_bn: "শাস্তির বহুমাত্রিক মাত্রা",
    meta_en: "Compounded moral and physical liability",
    lexicon_modern_notes: "yudā'af: exponentially magnified; muhānan: degraded, disgraced, abased."
  },
  72: {
    modern_translation_bn: "এবং যারা কোনো মিথ্যা, প্রতারণা ও বিকৃত সাক্ষ্যে (আয-যূর - Az-Zūr) অংশগ্রহণ করে না, এবং যখন তারা কোনো অসার, অনর্থক ও কুরুচিপূর্ণ বিষয়ের (আল-লাগব - Al-Laghw) পাশ দিয়ে অতিক্রম করে, তখন তারা আত্মমর্যাদাপূর্ণ শালীনতার সাথে (কিরামা - Kirāmā) তা এড়িয়ে চলে।",
    modern_translation_en: "And those who do not bear witness to fraudulent fabrications or perjury, and whenever they encounter superficial nonsense or vulgar trivia, they pass by with noble dignity.",
    core_meaning_bn: "মিথ্যা সাক্ষ্য বর্জন এবং অনর্থক বিষয়ের পাশ দিয়ে মার্জিতভাবে অতিক্রম",
    core_meaning_en: "Integrity against perjury and dignified detachment from frivolous noise",
    meta_bn: "সত্যবাদিতা ও নৈতিক ব্যক্তিত্বের আত্মমর্যাদা",
    meta_en: "Judicial integrity, cognitive filtering of noise, and noble self-respect",
    lexicon_modern_notes: "lā yashhadūna l-zūr: refuse perjury and false evidence; laghwi: frivolous, intellectually barren chatter; kirāman: maintaining noble dignity."
  },
  73: {
    modern_translation_bn: "এবং যাদেরকে যখন তাদের প্রতিপালকের সুস্পষ্ট বৈজ্ঞানিক ও প্রত্যাদেশমূলক নিদর্শনাবলী (আয়াত - Āyāt) স্মরণ করিয়ে দেওয়া হয়, তখন তারা তার ওপর অন্ধ ও বধিরের মতো (সুম্মান ওয়া উম'য়ান - Summan wa-'Umyānā) যুক্তিহীনভাবে হুমড়ি খেয়ে পড়ে না (বরং তা গভীর অন্তর্দৃষ্টি ও জ্ঞান দিয়ে অনুধাবন করে)।",
    modern_translation_en: "And those who, when reminded of the evidentiary signs of their Sustainer, do not collapse upon them as if deaf and blind (rather, they examine them with empirical scrutiny and conscious intellect).",
    core_meaning_bn: "কুরআনের আয়াত নিয়ে অন্ধ অনুকরণ না করে অন্তর্দৃষ্টির সাথে অনুধাবন",
    core_meaning_en: "Rational engagement with divine verses rejecting blind dogmatism and sensory numbness",
    meta_bn: "অন্ধবিশ্বাসের নিন্দা ও যৌক্তিক জ্ঞানতত্ত্ব",
    meta_en: "Critical rationalism, empirical vigilance, and condemnation of blind dogmatic orthodoxy",
    lexicon_modern_notes: "lam yakhirrū: do not fall dogmatically without reasoning; ṣumman wa-'umyānan: deaf and blind (unthinking dogmatism)."
  },
  76: {
    modern_translation_bn: "সেখানে তারা চিরকাল অবস্থান করবে; স্থায়ী বাসস্থান (মুস্তাকার্র - Mustaqarr) এবং অবস্থানের চূড়ান্ত আশ্রয়স্থল (মুকাম - Muqām) হিসেবে তা কতই না মনোরম ও শ্রেষ্ঠ!",
    modern_translation_en: "Abiding eternally therein; how extraordinarily serene and magnificent is that permanent settlement and exalted resting residence!",
    core_meaning_bn: "জান্নাতের স্থায়ী বাসস্থান হিসেবে চরম উৎকর্ষ",
    core_meaning_en: "Supreme aesthetic and ecological excellence of the eternal paradise settlement",
    meta_bn: "জান্নাতের শাশ্বত প্রশান্তি ও সৌন্দর্য",
    meta_en: "Optimal thermodynamic equilibrium, serenity, and architectural perfection of eternal abode",
    lexicon_modern_notes: "khālidīna fīhā: abiding perpetually; hasunat: aesthetically and functionally supreme; mustaqarran wamuqāman: optimal permanent habitat."
  }
};

let updatedCount = 0;
surah.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.core_meaning_bn = u.core_meaning_bn;
    a.core_meaning_en = u.core_meaning_en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!a.metadata) a.metadata = {};
    a.metadata.consistency_4_82 = true;
    updatedCount++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${updatedCount} ayahs in Surah 25 Part 2.`);

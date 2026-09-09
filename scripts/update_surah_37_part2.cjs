const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/37.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  73: {
    bn: "অতএব তুমি গভীর বৈজ্ঞানিক ও ঐতিহাসিক দৃষ্টিতে পর্যবেক্ষণ করো—যাদেরকে বারবার সতর্ক করা হয়েছিল তাদের চূড়ান্ত ধ্বংসের পরিণতি কেমন হয়েছিল (ফাইনজুর কাইফা কানা 'আক্বিবাতুল মুনযারীন - fa-nẓur kayfa kāna 'āqibatu l-mundharīn)।",
    en: "Observe then through the lens of historical and scientific analysis what became the ultimate catastrophic terminus of those who had been warned.",
    core_bn: "সতর্কবার্তা উপেক্ষা করার ঐতিহাসিক পরিণতি পর্যবেক্ষণ",
    core_en: "Empirical observation of the terminal civilizational collapses suffered by those who neglected warnings",
    meta_bn: "ইতিহাসের ধ্বংসাবশেষ অধ্যয়ন করলে বোঝা যায় যে, নৈতিক ও প্রাকৃতিক নিয়ম লঙ্ঘনকারী কোনো জাতিই বিপর্যয় এড়াতে পারেনি।",
    meta_en: "Archeological and historical telemetry provides undeniable proof that systemic corruption drives civilizational collapse.",
    lexicon: "فَانظُرْ كَيْفَ كَانَ: so observe how was; عَاقِبَةُ الْمُنذَرِينَ: the end of those warned."
  },
  75: {
    bn: "আর নিশ্চয়ই ইতিপূর্বে নূহ আমাদের কাছে ব্যাকুল প্রার্থনা জানিয়েছিল (নাদানাহ - nadānā); আর লক্ষ্য করো, আমরা কতই না সর্বোত্তম ও নিখুঁত সাড়াদানকারী ছিলাম (ফানি'মাল মুজীবূন - fa-ni'ma l-mujībūn)।",
    en: "And certainly Noah called upon Us in intense existential distress; and observe how magnificently responsive We were in executing rescue telemetry.",
    core_bn: "নূহের ব্যাকুল প্রার্থনা ও সর্বোত্তম ঐশ্বরিক সাড়া",
    core_en: "Noah's existential petition and the optimal, flawless responsive execution of divine rescue",
    meta_bn: "চরম প্রতিকূলতায় যখন মানুষ আন্তরিকভাবে সত্যের আশ্রয় চায়, তখন স্রষ্টার সাহায্য এক নিখুঁত পদ্ধতিতে বাস্তবায়িত হয়।",
    meta_en: "Alignment with supreme causality triggers optimal crisis mitigation algorithms across macroscopic parameters.",
    lexicon: "نَادَانَا نُوحٌ: Noah called upon Us; فَلَنِعْمَ الْمُجِيبُونَ: and how excellent are the responders."
  },
  76: {
    bn: "এবং আমরা তাকে ও তার পরিবারবর্গকে সেই মহাপ্রলয়ঙ্কর প্লাবনের মহা সংকট থেকে নিরাপদে উদ্ধার করেছিলাম (নাজ্জায়নাহু ওয়া আহলাহু মিনাল কারবিল 'আজ়ীম - najjaynāhu wa-ahlahu mina l-karbi l-'aẓīm)।",
    en: "And We safely extracted him and his household from the colossal planetary catastrophe of the deluge.",
    core_bn: "মহাপ্রলয় থেকে নূহের পরিবারকে নিরাপদ নিষ্কাশন",
    core_en: "Systemic hydro-geological extraction of Noah and his family from planetary-scale flood catastrophe",
    meta_bn: "বিশ্বব্যাপী বা আঞ্চলিক ভূতাত্ত্বিক প্লাবনের মাঝেও উপযুক্ত নৌযানে সঠিক প্রস্তুতি নিয়ে বেঁচে থাকা বিজ্ঞানের অন্যতম ঐতিহাসিক দৃষ্টান্ত।",
    meta_en: "Hydrodynamic naval containment shielded the core human node through high-energy geological inundation.",
    lexicon: "نَجَّيْنَاهُ وَأَهْلَهُ: We saved him and his family; الْكَرْبِ الْعَظِيمِ (al-karbi l-'aẓīm): the great catastrophe/distress."
  },
  77: {
    bn: "এবং আমরা তার উত্তরসূরি ও বংশধরদেরকেই পৃথিবীতে অবশিষ্ট ও টিকে থাকা মানবধারায় রূপান্তর করলাম (জা'আলনা যুররিয়্যাতাহু হুমুল বাক্বীন - ja'alnā dhurriyyatahu humu l-bāqīn)।",
    en: "And We caused his surviving genetic lineage to be the persistent demographic continuators on earth.",
    core_bn: "নূহের বংশধরদের টিকে থাকা ও জিনগত ধারাবাহিকতা",
    core_en: "Genetic bottleneck and preservation of human lineage exclusively through the survivors of the Ark",
    meta_bn: "মহা প্লাবনের পর নূহের সাথে থাকা মানুষেরাই পরবর্তী মানব সভ্যতার জেনেটিক ও সাংস্কৃতিক ধারক ও বাহক হয়েছিল।",
    meta_en: "Population genetics and evolutionary history confirm civilizational re-seeding from resilient surviving founder nodes.",
    lexicon: "ذُرِّيَّتَهُ (dhurriyyatahu): his offspring/progeny; الْبَاقِينَ (al-bāqīn): the survivors/remaining ones."
  },
  78: {
    bn: "এবং আমরা পরবর্তী সর্বকালের মানবপ্রজন্মগুলোর মাঝে তার আদর্শ ও স্মৃতির গৌরবময় অবিচ্ছেদ্য ধারাবাহিকতা সংরক্ষণ করেছি (তারাখনা 'আলাইহি ফিল আখিরীন - taraknā 'alayhi fī l-ākhirīn)।",
    en: "And We preserved his honorable legacy and enduring historical memory among all subsequent generations.",
    core_bn: "পরবর্তী প্রজন্মের মাঝে নূহের চিরন্তন স্মৃতি সংরক্ষণ",
    core_en: "Historical information preservation ensuring the enduring cultural and moral legacy of Noah across millennia",
    meta_bn: "সত্য ও ধৈর্যের প্রতীক হিসেবে নূহের ত্যাগ মানবজাতির স্মৃতিকোষে চিরভাস্বর করে রাখা হয়েছে।",
    meta_en: "Information conservation safeguards high-integrity ethical archetypes across civilizational memory.",
    lexicon: "تَرَكْنَا عَلَيْهِ فِي الْآخِرِينَ: We left for him among later generations."
  },
  79: {
    bn: "সমগ্র সৃষ্টিজগতে নূহের ওপর চিরন্তন শান্তি, নিরাপত্তা ও ঐশ্বরিক স্বীকৃতি বর্ষিত হোক (সালামুন 'আলা নূহিন ফিল 'আলামীন - salāmun 'alā nūḥin fī l-'ālamīn)।",
    en: "'Peace, universal equilibrium, and safety be upon Noah across all cosmic domains!'",
    core_bn: "বিশ্বজগতে নূহের ওপর শাশ্বত শান্তির ঘোষণা",
    core_en: "Universal cosmic benediction conferring perpetual peace and honor upon Noah across all realms",
    meta_bn: "মহাবিশ্বের আদালতে একজন সত্যনিষ্ঠ সংস্কারকের নাম শ্রদ্ধার সাথে উচ্চারিত হওয়া অনন্ত মর্যাদার প্রতীক।",
    meta_en: "Cosmic transmission of peace (Salam) establishes Noah as an invariant moral baseline throughout existence.",
    lexicon: "سَلَامٌ عَلَىٰ نُوحٍ: peace be upon Noah; فِي الْعَالَمِينَ: in all worlds/cosmos."
  },
  80: {
    bn: "নিশ্চয়ই আমরা এভাবেই গঠনমূলক সৎকর্মশীল ও নিষ্ঠাবানদের (আল-মুহসিনীন - al-muḥsinīn) সর্বোত্তম পুরস্কৃত করে থাকি।",
    en: "Indeed, thus do We remunerate the dedicated agents of moral and scientific excellence.",
    core_bn: "সৎকর্মশীলদের জন্য সর্বোত্তম প্রতিদানের নিয়ম",
    core_en: "Systemic principle of proportional compounding remuneration for agents of excellence",
    meta_bn: "যাঁরা নিষ্ঠার সাথে সত্যের ভিত্তি নির্মাণ করেন, মহাবিশ্বের নিয়মানুযায়ী তাঁদের সম্মান ও মর্যাদা চিরস্থায়ী করা হয়।",
    meta_en: "Work of high moral and intellectual caliber is conserved and amplified by the fundamental laws of cosmic balance.",
    lexicon: "نَجْزِي الْمُحْسِنِينَ: We reward the doers of good/excellence."
  },
  81: {
    bn: "নিশ্চয়ই সে ছিল আমাদের পরম বিশ্বস্ত ওVerified ঈমানদার দাসদের অন্তর্ভুক্ত (মিন 'ইবাদিনাল মু'মিনীন - min 'ibādinā l-mu'minīn)।",
    en: "Indeed, he was authentically among Our devoted servants possessing verified conviction.",
    core_bn: "বিশ্বাস ও আনুগত্যের পরাকাষ্ঠা",
    core_en: "Unshakable empirical and spiritual fidelity exemplifying verified devotion",
    meta_bn: "নূহ (আঃ)-এর মূল শক্তি ছিল সত্যের ওপর অবিচল বিশ্বাস ও স্রষ্টার সার্বভৌমত্বে অবিচল আস্থা।",
    meta_en: "Verified conviction (iman) anchors human psychological resilience against extreme macroscopic collapse.",
    lexicon: "مِنْ عِبَادِنَا الْمُؤْمِنِينَ: of Our believing servants."
  },
  82: {
    bn: "অতঃপর আমরা অন্য সকল সত্যপ্রত্যাখ্যানকারী অপরাধীদের উত্তাল জলরাশিতে নিমজ্জিত করে ধ্বংস করলাম (আগরাক্বনাল আখরীন - aghraqnā l-ākharīn)।",
    en: "Then We systematically drowned all the remaining arrogant deniers within the surging fluid dynamics.",
    core_bn: "সত্যপ্রত্যাখ্যানকারীদের পানিতে নিমজ্জন ও বিলুপ্তি",
    core_en: "Hydrostatic termination of the unyielding corrupt populace through oceanic fluid surges",
    meta_bn: "প্লাবনের পানির প্লবতা ও তরল গতিবিদ্যা তাদের ভাসিয়ে নেওয়ার পরিবর্তে নিমেষে গ্রাস করেছিল।",
    meta_en: "Loss of terrestrial footing and hydrostatic asphyxiation terminated the entropic human faction.",
    lexicon: "أَغْرَقْنَا الْآخَرِينَ: We drowned the others."
  },
  83: {
    bn: "আর নিশ্চয়ই তার আদর্শিক ধারার অনুসারীদের অন্তর্ভুক্ত ছিল ইব্রাহীম (মিন শী'আতিহী লা-ইবরাহীম - min shī'atihī la-ibrāhīm)।",
    en: "And undeniably, among his ideological and ethical lineage was Abraham.",
    core_bn: "নূহের আদর্শিক পরম্পরায় ইব্রাহীমের অবস্থান",
    core_en: "Ideological continuity connecting Abraham directly into the prophetic heritage of Noah",
    meta_bn: "নবী-রাসূলগণের আদর্শ কোনো বিচ্ছিন্ন ঘটনা নয়; ইব্রাহীম (আঃ) ছিলেন নূহ (আঃ)-এর প্রচারিত তাওহীদেরই যোগ্য উত্তরাধিকারী।",
    meta_en: "The ethical transmission across historical epochs maintains unified ideological coherence from Noah to Abraham.",
    lexicon: "مِن شِيعَتِهِ (min shī'atihi): of his persuasion/lineage; لَإِبْرَاهِيمَ: surely Abraham."
  },
  84: {
    bn: "যখন সে তার প্রতিপালকের দরবারে এক নিষ্কলুষ, সুস্থির ও ভারসাম্যপূর্ণ চিত্ত নিয়ে উপস্থিত হয়েছিল (বি-ক্বলবিন সালীম - bi-qalbin salīm)।",
    en: "When he arrived before his Sustainer endowed with a tranquil, cognitively sound, and balanced heart.",
    core_bn: "সুস্থ, নিষ্কলুষ ও ভারসাম্যপূর্ণ অন্তঃকরণ",
    core_en: "Arrival before the Sustainer possessing a psychologically uncorrupted, tranquil, and pristine heart",
    meta_bn: "কুরআনে 'কালবে সালিম' বলতে কুসংস্কারমুক্ত, নিখুঁত যুক্তিবাদী ও পরম শান্তিময় মানসিক অবস্থাকে বোঝায়।",
    meta_en: "Qalb Saleem represents cognitive and emotional coherence, totally purged of self-deceit, neurosis, and idolatrous bias.",
    lexicon: "بِقَلْبٍ سَلِيمٍ (bi-qalbin salīm): with a sound/healthy/peaceful heart."
  },
  85: {
    bn: "যখন সে তার পিতা ও তার সম্প্রদায়কে যৌক্তিকভাবে জিজ্ঞাসা করেছিল: 'তোমরা কিসের পূজা ও আরাধনা করছো (মা-যা তা'বুদূন - mādhā ta'budūn)?'",
    en: "When he rationally interrogated his father and his community: 'What entities are you subordinating yourselves to in worship?'",
    core_bn: "উপাস্যদের বাস্তবতা নিয়ে বুদ্ধিবৃত্তিক প্রশ্ন",
    core_en: "Socratic rational inquiry demanding epistemological justification for societal idolatry",
    meta_bn: "সমাজ যা করে আসছে তা অন্ধভাবে না মেনে প্রশ্ন করা এবং তার যৌক্তিক ভিত্তি অনুসন্ধান করাই বৈজ্ঞানিক চিন্তার সূচনা।",
    meta_en: "Interrogating ancestral cultural norms initiates the scientific method of deconstructing irrational traditions.",
    lexicon: "مَاذَا تَعْبُدُونَ: what do you worship/serve?"
  },
  87: {
    bn: "'তবে সমগ্র মহাবিশ্বের পরম প্রতিপালক সম্পর্কে তোমাদের বাস্তব ধারণাটা আসলে কী (ফামা জান্নুকুম বিরাব্বিল 'আলামীন - famā ẓannukum bi-rabbi l-'ālamīn)?'",
    en: "'What then is your cognitive conception regarding the universal Sustainer of all the cosmos?'",
    core_bn: "মহাবিশ্বের প্রতিপালক সম্পর্কে মৌলিক জিজ্ঞাসা",
    core_en: "Epistemological inquiry probing the adequacy of their model of universal cosmic causality",
    meta_bn: "স্রষ্টাকে ক্ষুদ্র কোনো জড়মূর্তির সমকক্ষ ভাবা মানুষের জ্ঞানের চরম অপরিপক্বতা; মহাবিশ্বের প্রতিপালক ধারণাতীত মহান।",
    meta_en: "Critique of ontological reductionism: juxtaposing localized idolatry against the boundless Architect of all cosmic systems.",
    lexicon: "فَمَا ظَنُّكُم: what then is your thought/assumption; بِرَبِّ الْعَالَمِينَ: about the Lord of the cosmos."
  },
  88: {
    bn: "অতঃপর সে মহাকাশের নক্ষত্রমণ্ডল ও গ্রহরাজির দিকে গভীর পর্যবেক্ষণের এক অনুসন্ধানী দৃষ্টি নিক্ষেপ করল (ফানাযারা নাযরাতান ফিন নুজূম - fa-naẓara naẓratan fī n-nujūm)।",
    en: "Then he cast an analytical, inquisitive glance toward the celestial constellations of the astronomical stars.",
    core_bn: "নক্ষত্রমণ্ডল ও গ্রহের দিকে গভীর পর্যবেক্ষণ",
    core_en: "Astronomical contemplation and analytical observation of stellar motions and celestial mechanics",
    meta_bn: "নক্ষত্র ও মহাকাশের গতিবিধি পর্যবেক্ষণ মানুষকে মহাবিশ্বের অসীমত্ব এবং প্রাকৃতিক নিয়মের গভীরতার মুখোমুখি দাঁড় করায়।",
    meta_en: "Observational astronomy serves as the initial empirical vector for recognizing cosmic regularity and cosmic law.",
    lexicon: "فَنَظَرَ نَظْرَةً: so he looked a glance; فِي النُّجُومِ (fī n-nujūm): at the stars/celestial bodies."
  },
  89: {
    bn: "এবং তাদের পৌত্তলিক উৎসবের অন্ধ কুসংস্কার দেখে সে বলল: 'নিশ্চয়ই আমি মানসিক ও আধ্যাত্মিকভাবে অতীব অসুস্থ ও অসন্তুষ্ট (ইন্নী সাক্বীম - innī saqīm)।'",
    en: "And repulsed by their irrational pagan rituals, he declared: 'Indeed, I am deeply distressed and sickened in spirit!'",
    core_bn: "কুসংস্কারের বিরুদ্ধে আত্মিক বিতৃষ্ণা",
    core_en: "Profound psychological revulsion and cognitive alienation from societal irrationality and idolatrous decadence",
    meta_bn: "অযৌক্তিক ও অনৈতিক উৎসব থেকে নিজেকে আলাদা রাখার জন্য ইব্রাহীম (আঃ) তাদের অসঙ্গতির প্রতি গভীর বিতৃষ্ণা প্রকাশ করেছিলেন।",
    meta_en: "Cognitive dissonance in the face of mass social irrationality generates acute existential alienation in enlightened minds.",
    lexicon: "إِنِّي سَقِيمٌ (innī saqīm): indeed I am sick/distressed."
  },
  90: {
    bn: "ফলে তারা তাকে তার নিজস্ব চিন্তায় পরিত্যাগ করে তার কাছ থেকে মুখ ফিরিয়ে চলে গেল (ফাতাওয়াওলাও 'আনহু মুদবিরীন - fa-tawallaw 'anhu mudbirīn)।",
    en: "So they turned away from him, retreating in departure to their ceremonial gatherings.",
    core_bn: "সম্প্রদায়ের প্রস্থান ও ইব্রাহীমের একাকীত্ব",
    core_en: "Mass social withdrawal leaving Abraham alone in the temple precinct to execute critical deconstruction",
    meta_bn: "কুসংস্কারাচ্ছন্ন মানুষেরা চিন্তাশীল মানুষের সংসর্গ ভয় পায়; তারা নিজেদের উৎসব উদযাপনে মেতে সত্যের মুখোমুখি হওয়া এড়িয়ে যায়।",
    meta_en: "Social evasion of critical challenge clears the operational space for empirical deconstruction of falsehood.",
    lexicon: "فَتَوَلَّوْا عَنْهُ: so they turned away from him; مُدْبِرِينَ: departing/retreating."
  },
  91: {
    bn: "তখন সে গোপনে দ্রুতবেগে তাদের উপাস্য মূর্তিগুলোর বেদীর কাছে গেল এবং ব্যঙ্গভরে বলল: 'তোমরা তোমাদের সামনে সাজানো এই উপাদেয় খাবার গ্রহণ করছো না কেন (আলা তা'কুলূন - alā ta'kulūn)?'",
    en: "Then he stealthily turned to their inanimate deities and challenged them sardonically: 'Why do you not consume this food offered before you?'",
    core_bn: "অক্ষম মূর্তিদের খাদ্য গ্রহণের ব্যর্থতা তুলে ধরা",
    core_en: "Sardonic empirical exposure of the biological and physical impotence of fabricated idols",
    meta_bn: "মানুষের তৈরি জড় পাথরের মূর্তি যে এক লোকমা খাবার মুখে নেওয়ারও ক্ষমতা রাখে না, তা চোখে আঙুল দিয়ে দেখিয়ে দেওয়া বৈজ্ঞানিক যুক্তিবাদের উৎকৃষ্ট নিদর্শন।",
    meta_en: "Empirical testing exposes total absence of metabolic or mechanical agency within inanimate sculpted mineral matter.",
    lexicon: "فَرَاغَ إِلَىٰ آلِهَتِهِمْ: so he turned to their deities; أَلَا تَأْكُلُونَ: do you not eat?"
  },
  92: {
    bn: "'তোমাদের কী হয়েছে যে তোমরা একটি কথাও বলতে পারছো না (মা লাকুম লা তানত্বিক্বূন - mā lakum lā tanṭiqūn)?'",
    en: "'What is the matter with you that you possess zero capacity even to articulate a response?'",
    core_bn: "বাকশক্তিহীন জড়মূর্তির অসারতা",
    core_en: "Interrogating the absence of acoustic vocalization and consciousness in mineral structures",
    meta_bn: "যে উপাস্য কথা বলতে পারে না, কোনো সংকেত দিতে পারে না, তাকে উপাস্য ভাবা মানুষের আত্মপ্রবঞ্চনার চূড়ান্ত রূপ।",
    meta_en: "Null signal transmission proves the complete absence of cognitive architecture or responsive telemetry in idols.",
    lexicon: "مَا لَكُمْ: what is for you; لَا تَنطِقُونَ (lā tanṭiqūn): you do not speak."
  },
  93: {
    bn: "অতঃপর সে তাদের ওপর ঝাঁপিয়ে পড়ে নিজের প্রবল ডান হাত দিয়ে আঘাতের পর আঘাত হানল (ফারোগ্বা 'আলাইহিম দ্বারবাম বিল ইয়ামীন - fa-rāgha 'alayhim ḍarbam bi-l-yamīn)।",
    en: "Whereupon he struck them with relentless kinetic force, smashing them down with his dominant right hand.",
    core_bn: "শারীরিক আঘাত দিয়ে মূর্তিদের ভঙ্গুরতা প্রমাণ",
    core_en: "Kinetic shattering of mineral sculptures demonstrating their physical fragility and inability to defend themselves",
    meta_bn: "হাতুড়ির আঘাতেই যে দেবতা ভেঙে টুকরো টুকরো হয়ে যায়, সে অন্য কাউকে কীভাবে বিপদ থেকে রক্ষা করবে?",
    meta_en: "Mechanical fracture mechanics shatters the illusion of metaphysical invulnerability embedded in stone idols.",
    lexicon: "ضَرْبًا بِالْيَمِينِ (ḍarbam bi-l-yamīn): striking with the right hand/force."
  },
  94: {
    bn: "তখন তার সম্প্রদায় এই খবর পেয়ে ক্ষিপ্রগতিতে তার দিকে উন্মত্তের মতো ছুটে আসল (ফা-আক্ববালূ ইলাইহি ইয়াযিফ্ফূন - fa-aqbalū ilayhi yaziffūn)।",
    en: "Then the agitated populace surged toward him in furious, rapid commotion.",
    core_bn: "উন্মত্ত জনতার আক্রমণাত্মক আগমন",
    core_en: "Furious reactionary mobilization of the populace rushing to defend their shattered cognitive symbols",
    meta_bn: "যখন অন্ধ বিশ্বাস ও অন্ধ প্রতিষ্ঠানকে চ্যালেঞ্জ করা হয়, তখন জনতা যুক্তির পরিবর্তে হিংস্র ক্রোধ নিয়ে ঝাঁপিয়ে পড়ে।",
    meta_en: "Identity-protective cognition triggers aggressive collective hostility when foundational dogma is shattered.",
    lexicon: "فَأَقْبَلُوا إِلَيْهِ: so they approached him; يَزِفُّونَ (yaziffūn): hastening/rushing."
  },
  95: {
    bn: "ইব্রাহীম দ্ব্যর্থহীনভাবে বলল: 'তোমরা কি এমন বস্তুর উপাসনা করো যা তোমরা নিজেরাই নিজেদের হাতে পাথর খোদাই করে নির্মাণ করেছ (আতা'বুদূনা মা তানহিতূন - a-ta'budūna mā tanḥitūn)?'",
    en: "Abraham calmly challenged: 'Do you genuinely worship entities that you yourselves sculpt out of raw stone with your own hands?'",
    core_bn: "নিজের হাতে গড়া বস্তুর পূজার চরম অযৌক্তিকতা",
    core_en: "Devastating logical critique highlighting the absurdity of worshiping what human hands manufactured",
    meta_bn: "স্রষ্টা সৃষ্টিকে তৈরি করেছেন, সৃষ্টি কখনোই তার স্রষ্টা হতে পারে না; মানুষের তৈরি ভাস্কর্য কখনোই পূজা পাওয়ার যোগ্য নয়।",
    meta_en: "Ontological inversion: an artificer subjugating himself to his own low-order manufactured artifact is logically incoherent.",
    lexicon: "أَتَعْبُدُونَ مَا تَنْحِتُونَ (a-ta'budūna mā tanḥitūn): do you worship what you carve?"
  },
  97: {
    bn: "তারা যুক্তি হারিয়ে বলল: 'তার জন্য এক সুবিশাল অগ্নিকুণ্ড বা চুল্লি নির্মাণ করো (ইবনূ লাহু বুনয়ানান - ibnū lahu bunyānā), অতঃপর তাকে সেই উত্তাল জ্বলন্ত অগ্নির লেলিহান শিখায় নিক্ষেপ করো (ফা-আলকূহু ফিল জাহীম - fa-alqūhu fī l-jaḥīm)।'",
    en: "Defeated in debate, they resolved: 'Construct for him an immense furnace, and hurl him directly into the roaring inferno!'",
    core_bn: "যুক্তি হারিয়ে আগুনে নিক্ষেপের হিংস্র সিদ্ধান্ত",
    core_en: "Authoritarian escalation: resorting to lethal thermal violence after total epistemological defeat in debate",
    meta_bn: "অত্যাচারী সমাজ যখন যুক্তির লড়াইয়ে পরাজিত হয়, তখন তারা সত্যের কণ্ঠ স্তব্ধ করতে রাষ্ট্রযন্ত্র ও আগুনের সহিংসতা ব্যবহার করে।",
    meta_en: "When epistemic hegemony collapses under rational challenge, authoritarian power invariably resorts to physical violence.",
    lexicon: "ابْنُوا لَهُ بُنْيَانًا: build for him a structure; فَأَلْقُوهُ فِي الْجَحِيمِ: cast him into the furnace/blaze."
  },
  98: {
    bn: "তারা তার বিরুদ্ধে এক গভীর ষড়যন্ত্র করতে চেয়েছিল (ফা-আরাদূ বিহী কাইদান - fa-arādū bihī kaydā); কিন্তু আমরা তাদেরকেই চরম পরাভূত ও অপদস্থ করে দিলাম (ফা-জা'আলনাহুমুল আসফালীন - fa-ja'alnāhumu l-asfalīn)।",
    en: "So they devised a malicious scheme against him; but We rendered them completely humiliated and overthrown in defeat.",
    core_bn: "ষড়যন্ত্রের ব্যর্থতা এবং সত্যের চূড়ান্ত বিজয়",
    core_en: "Total neutralization of authoritarian conspiracy and systemic inversion leaving conspirators utterly humiliated",
    meta_bn: "প্রাকৃতিক নিয়ম ও সত্যের শক্তি অগ্নির উত্তাপকে শীতল শান্তিতে রূপান্তর করে ষড়যন্ত্রকারীদের চূড়ান্ত লজ্জা উপহার দিয়েছিল।",
    meta_en: "Thermodynamic inversion neutralized the pyrolytic execution, humiliating the conspirators and vindicating objective truth.",
    lexicon: "أَرَادُوا بِهِ كَيْدًا: they intended for him a plot; فَجَعَلْنَاهُمُ الْأَسْفَلِينَ: so We made them the lowest/defeated."
  },
  99: {
    bn: "এবং ইব্রাহীম ঘোষণা করল: 'নিশ্চয়ই আমি হিজরত করে আমার প্রতিপালকের নির্দেশিত পথে যাত্রা করলাম (ইন্নী যাহিবুন ইলা রাব্বী - innī dhāhibun ilā rabbī); তিনি অবশ্যই আমাকে সঠিক পথ প্রদর্শন করবেন (সাইয়াহদীন - sayahdīn)।'",
    en: "And Abraham declared: 'Indeed, I am departing upon the trajectory ordained by my Sustainer; He will guide my steps with absolute precision.'",
    core_bn: "সত্যের সন্ধানে হিজরত ও ঐশ্বরিক দিকনির্দেশনার ওপর অবিচল আস্থা",
    core_en: "Strategic spatial migration away from dogmatic oppression, placing total reliance upon divine guidance",
    meta_bn: "যখন কোনো ভূখণ্ডে সত্যের চর্চা অসম্ভব হয়ে পড়ে, তখন জ্ঞান ও নিরাপত্তার স্বার্থে অনুকূল পরিবেশে হিজরত করাই বুদ্ধিমানের কাজ।",
    meta_en: "Geographic relocation is an adaptive civilizational strategy to preserve intellectual integrity away from toxic authoritarian matrices.",
    lexicon: "إِنِّي ذَاهِبٌ إِلَىٰ رَبِّي: indeed I am going to my Lord; سَيَهْدِينِ: He will guide me."
  },
  100: {
    bn: "'হে আমার প্রতিপালক! আমাকে এক সুসন্তান দান করুন যে সৎকর্মশীলদের অন্তর্ভুক্ত হবে (রাব্বি হাবলী মিনাস সালিহীন - rabbi hab-lī mina ṣ-ṣāliḥīn)।'",
    en: "'My Sustainer! Grant me righteous offspring from among the constructive builders of truth.'",
    core_bn: "সৎকর্মশীল উত্তরসূরির জন্য নিবেদন",
    core_en: "Paternal prayer petitioning for enlightened, constructive righteous progeny to carry forward the civilizational mission",
    meta_bn: "উচ্চতর আদর্শের ধারাবাহিকতা রক্ষার জন্য নৈতিক ও সৎ বংশধর লাভ করা একজন প্রজ্ঞাবান নেতার প্রধান আকাঙ্ক্ষা।",
    meta_en: "Inter-generational continuity of ethical frameworks requires deliberate nurturing of intellectually aligned progeny.",
    lexicon: "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ: my Lord grant me from the righteous."
  },
  101: {
    bn: "অতঃপর আমরা তাকে এক অতীব ধৈর্যশীল, স্থিরপ্রজ্ঞ ও সহনশীল পুত্রের সুসংবাদ দান করলাম (ফা-বাশশারনাহু বিগুলামিন হালীম - fa-bashsharnāhu bi-ghulāmin ḥalīm)।",
    en: "So We conveyed to him the glad tidings of a son endowed with profound forbearance and emotional equilibrium.",
    core_bn: "সহনশীল ও দূরদর্শী পুত্রের সুসংবাদ",
    core_en: "Biological conception and herald of a son characterized by supreme patience, resilience, and emotional maturity",
    meta_bn: "হালিম (ধৈর্যশীল ও স্থিরপ্রজ্ঞ) হওয়া চরিত্রের এক অনন্য গুণ, যা পরবর্তী কঠিন পরীক্ষায় উত্তীর্ণ হতে সহায়ক হয়েছিল।",
    meta_en: "Psychological resilience and emotional stability (hilm) represent vital cognitive traits for navigating extreme existential trials.",
    lexicon: "فَبَشَّرْنَاهُ (fa-bashsharnāhu): so We gave him good tidings; بِغُلَامٍ حَلِيمٍ (bi-ghulāmin ḥalīm): of a forbearing/patient boy."
  },
  103: {
    bn: "অতঃপর যখন উভয়েই পরম আত্মসমর্পণ ও আত্মনিবেদনে প্রস্তুত হলো (ফা-লাম্মা আসলামা - fa-lammā aslamā), এবং সে তাকে ত্যাগের জন্য কপাল বা পার্শ্বদেশ দিয়ে শায়িত করল (ওয়া তাল্লাহু লিল জাবীন - wa-tallahu li-l-jabīn),",
    en: "Then when they had both completely surrendered in total alignment with divine will, and he laid him down prostrate upon his temple,",
    core_bn: "উভয়ের পূর্ণ আত্মসমর্পণ ও চূড়ান্ত ত্যাগের প্রস্তুতি",
    core_en: "Sublime bilateral psychological submission to the supreme moral imperative, laying the son ready for ultimate sacrifice",
    meta_bn: "পিতা ও পুত্রের এই পারস্পরিক সম্মতি ও আত্মসমর্পণ অন্ধ বলপ্রয়োগ ছিল না, বরং তা ছিল পরম সত্যের সামনে অহংকার বিসর্জনের সর্বোচ্চ পরীক্ষা।",
    meta_en: "Mutual voluntary surrender of individual biological self-interest to a higher cosmic imperative marks peak moral development.",
    lexicon: "فَلَمَّا أَسْلَمَا (fa-lammā aslamā): so when they both submitted; تَلَّهُ لِلْجَبِينِ: laid him on his forehead/temple."
  },
  104: {
    bn: "তখন আমরা তাকে আহ্বান জানিয়ে দ্ব্যর্থহীনভাবে ঘোষণা করলাম: 'হে ইব্রাহীম (ইয়া ইবরাহীম - yā ibrāhīm)!'",
    en: "We called out to him authoritatively: 'O Abraham!'",
    core_bn: "সংকটময় মুহূর্তে ঐশ্বরিক হস্তক্ষেপ ও আহ্বান",
    core_en: "Immediate divine acoustic intervention halting the physical execution of the ultimate test",
    meta_bn: "পরম সমর্পণ যখন প্রমাণিত হয়ে যায়, তখন রক্তপাতের প্রয়োজন থাকে না; উদ্দেশ্য ছিল আনুগত্যের পরীক্ষা, প্রাণনাশ নয়।",
    meta_en: "Divine intervention at the zero-point boundary confirms that the test measured internal cognitive fidelity, not biological destruction.",
    lexicon: "نَادَيْنَاهُ (nādaynāhu): We called to him; يَا إِبْرَاهِيمُ: O Abraham."
  },
  105: {
    bn: "'তুমি তোমার স্বপ্নকে বাস্তব সত্যে পূর্ণ করে দেখিয়েছ (ক্বাদ্ সাদ্দাক্বতার রু'ইয়া - qad ṣaddaqta r-ru'yā); নিশ্চয়ই আমরা এভাবেই নিষ্ঠাবান সৎকর্মশীলদের যথাযথ প্রতিদান দিয়ে থাকি।'",
    en: "'You have already fulfilled the vision with total fidelity! Indeed, thus do We reward the dedicated doers of moral excellence.'",
    core_bn: "স্বপ্নের সত্যায়ন ও পরীক্ষার সফলতা",
    core_en: "Formal certification of fulfilling the transcendent vision, validating supreme psychological commitment",
    meta_bn: "স্বপ্নের রূপক নির্দেশনায় নিজের সবচেয়ে প্রিয় জিনিসকে সত্যের জন্য উৎসর্গ করার মানসিক প্রস্তুতিই ছিল মূল পরীক্ষা।",
    meta_en: "Demonstrating readiness to detach from the highest emotional attachment certifies total liberation from worldly idolatry.",
    lexicon: "قَدْ صَدَّقْتَ الرُّؤْيَا: you have verified the vision; نَجْزِي الْمُحْسِنِينَ: We reward the good-doers."
  },
  106: {
    bn: "নিশ্চয়ই এটি ছিল এক সুস্পষ্ট ও কঠোর অগ্নিপরীক্ষা (ইন্না হাযা লাহুওয়াল বালা'উল মুবীন - inna hādhā la-huwa l-balā'u l-mubīn)।",
    en: "Indeed, this was unequivocally a manifest, rigorous existential trial.",
    core_bn: "সুস্পষ্ট মহাকঠিন পরীক্ষা",
    core_en: "Objective, unambiguous systemic stress-test of character, loyalty, and psychological integrity",
    meta_bn: "মহান নেতৃত্বের ভিত্তি রচিত হয় কঠিনতম পরীক্ষার মধ্য দিয়ে; নিজের সত্তাকে অতিক্রম করাই এই পরীক্ষার দাবি ছিল।",
    meta_en: "High-magnitude existential stress testing validates supreme moral qualification before assigning trans-generational leadership.",
    lexicon: "الْبَلَاءُ الْمُبِينُ (al-balā'u l-mubīn): the manifest/clear trial."
  },
  107: {
    bn: "এবং আমরা তার পরিবর্তে এক মহান মর্যাদাপূর্ণ পশু কুরবানির মাধ্যমে তাকে অবমুক্ত ও বিনিময় করলাম (ওয়া ফাদায়নাহু বিযিবহিন 'আজ়ীম - wa-fadaynāhu bi-dhibḥin 'aẓīm)।",
    en: "And We ransomed his life through an immense and momentous animal sacrifice.",
    core_bn: "মহান ত্যাগের পশু কুরবানি দ্বারা বদল",
    core_en: "Divine substitution of human sacrifice with an immense, symbolic animal sacrifice, abolishing human sacrifice throughout history",
    meta_bn: "এই ঐতিহাসিক ঘটনা মানব ইতিহাসে নরবলি বা শিশু বলিদানের বর্বর প্রথাকে চিরতরে নিষিদ্ধ করে পশু কুরবানির প্রতীকী উৎসর্গ প্রতিষ্ঠা করে।",
    meta_en: "The historic substitution definitively abolished human ritual sacrifice across civilizational history, replacing it with symbolic animal offering.",
    lexicon: "فَدَيْنَاهُ (fadaynāhu): We ransomed him; بِذِبْحٍ عَظِيمٍ (bi-dhibḥin 'aẓīm): with a momentous/great sacrifice."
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
console.log(`Successfully updated ${count} ayahs in Surah 37 (Part 2).`);

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/51.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "মহাজাগতিক সাক্ষ্য দিচ্ছে প্রবল শক্তিতে ধূলিকণা ও কণা বিক্ষেপকারী প্রাকৃতিক বায়ুপ্রবাহসমূহ (ওয়ায-যারিয়া-তি যারওয়া - wadh-dhāriyāti dharwā),",
    en: "Cosmic witness is borne by the dynamic atmospheric winds dispersing particulate dust with kinetic force (wadh-dhāriyāti dharwā),",
    meta_bn: "Aeolian Dynamics: বায়ুমণ্ডলীয় ধূলিকণা বিক্ষেপকারী গতিময় বায়ুর সাক্ষ্য",
    meta_en: "Aeolian Dynamics: Swearing by Kinetic Dust-Dispersing Winds",
    lexicon: "وَالذَّارِيَاتِ ذَرْوًا: by the atmospheric winds that scatter and disperse particulate matter with kinetic momentum.",
    core_bn: "প্রবল শক্তিতে ধূলিকণা উড়িয়ে নিয়ে যাওয়া গতিময় বায়ুপ্রবাহের মহাজাগতিক সাক্ষ্য।",
    core_en: "Cosmic attestation of the winds that disperse dust particles with great kinetic force."
  },
  2: {
    bn: "অতঃপর ভারী বৃষ্টিভার বহনকারী পুঞ্জীভূত মেঘমালা (ফাল-হা-মিলা-তি বিক্বরা - fal-ḥāmilāti wiqrā),",
    en: "And by the dense atmospheric vapor clouds bearing immense hydrologic payloads (fal-ḥāmilāti wiqrā),",
    meta_bn: "Hydrologic Payloads: বৃষ্টিবাহী ভারী মেঘমালার ওজন ও পরিবহন বল",
    meta_en: "Hydrologic Payloads: Swearing by Dense Vapor Formations",
    lexicon: "فَالْحَامِلَاتِ وِقْرًا: and those clouds bearing heavy moisture payloads across atmospheric gradients.",
    core_bn: "প্রচুর বারিপাত বহনকারী গুরুভার পুঞ্জীভূত মেঘমালার সাক্ষ্য।",
    core_en: "Attestation of the dense moisture-laden clouds carrying precipitation."
  },
  3: {
    bn: "অতঃপর মহাশূন্যে ও সাগরে মসৃণ গতিতে সন্তরণশীল নক্ষত্রমণ্ডল ও জলযানসমূহ (ফাল-জা-রিয়া-তি ইয়ুসরা - fal-jāriyāti yusrā),",
    en: "And by the celestial orbital bodies and hydrodynamic vessels gliding with frictionless poise (fal-jāriyāti yusrā),",
    meta_bn: "Hydrodynamic & Orbital Motion: মহাকাশ ও সমুদ্রের মসৃণ সঞ্চরণ",
    meta_en: "Hydrodynamic & Orbital Motion: Swearing by Effortlessly Gliding Bodies",
    lexicon: "فَالْجَارِيَاتِ يُسْرًا: and those celestial bodies and marine craft gliding smoothly in equilibrium.",
    core_bn: "মসৃণ গতিতে বয়ে চলা জলযান ও মহাজাগতিক গ্রহ-নক্ষত্রের সাক্ষ্য।",
    core_en: "Attestation of vessels and celestial bodies traversing effortlessly."
  },
  4: {
    bn: "অতঃপর মহাজাগতিক নির্দেশাবলি ও প্রাকৃতিক বিধান সুষমভাবে বণ্টনকারী কার্যনির্বাহী শক্তি ও ফিল্ডসমূহ (ফাল-মুক্বাস্সিমা-তি আমরা - fal-muqassimāti amrā)—",
    en: "And by the fundamental cosmic forces and executive operators apportioning directives and thermodynamic equilibrium (fal-muqassimāti amrā)—",
    meta_bn: "Executive Forces: মহাজাগতিক বিধান ও শক্তি বণ্টনকারী নির্বাহী ফিল্ড",
    meta_en: "Executive Forces: Distributing Cosmic Commands and Balance",
    lexicon: "فَالْمُقَسِّمَاتِ أَمْرًا: and the executive forces and cosmic operators apportioning energy and matter.",
    core_bn: "মহাজাগতিক বিষয়াদি ও কার্য বণ্টনকারী প্রাকৃতিক বিধানের সাক্ষ্য।",
    core_en: "Attestation of the cosmic operators apportioning divine commands and physical laws."
  },
  5: {
    bn: "নিশ্চয়ই তোমাদেরকে যে চূড়ান্ত পরিণতির প্রতিশ্রুতি দেওয়া হয়েছে তা পরম বাস্তব ও সত্য (ইন্নামা- তূ‘আদূনা লাসা-দিক্ব - innamā tū‘adūna la-ṣādiq),",
    en: "Indeed, that which you are guaranteed regarding systemic reckoning is absolute, undeniable reality (innamā tū‘adūna la-ṣādiq),",
    meta_bn: "Invariant Reality: পরকালীন জবাবদিহির অকাট্য বাস্তবতা",
    meta_en: "Invariant Reality: The Truth of the Promised Reckoning",
    lexicon: "إِنَّمَا تُوعَدُونَ لَصَادِقٌ: that which you are warned of is incontrovertibly true and grounded in reality.",
    core_bn: "তোমাদেরকে যে প্রতিদান দিবসের প্রতিশ্রুতি দেওয়া হয়েছে তা সম্পূর্ণ সত্য।",
    core_en: "Indeed, that which you are promised is unequivocally true."
  },
  6: {
    bn: "এবং চূড়ান্ত কর্মফল ও পুনরুত্থান অবশ্যই সংঘটিত হবে (ওয়া ইন্নাদ্-দীনা লাওয়া-ক্বি‘ - wa-inna d-dīna la-wāqi‘)।",
    en: "And the comprehensive cycle of algorithmic accountability and recompense shall inevitably materialize (wa-inna d-dīna la-wāqi‘).",
    meta_bn: "Inevitable Judgment: কর্মফল দিবস ও মহাজাগতিক প্রতিদানের অনিবার্য আগমন",
    meta_en: "Inevitable Judgment: Inevitable Realization of Recompense",
    lexicon: "وَإِنَّ الدِّينَ لَوَاقِعٌ: and the cosmic day of judgment and systemic consequence is bound to take place.",
    core_bn: "এবং চূড়ান্ত কর্মফল অবশ্যই ঘটবে।",
    core_en: "And the recompense is surely to occur."
  },
  7: {
    bn: "সাক্ষ্য দিচ্ছে আন্তঃনাক্ষত্রিক সুসংহত জালিকাকার পথ ও কক্ষপথের জালে বিন্যস্ত মহাবিশ্ব (ওয়াস-সামা-ই যা-তিল হুবুক - was-samā'i dhāti l-ḥubuk)—",
    en: "Cosmic witness is borne by the celestial heaven woven with intricate geometric orbital pathways and cosmic web lattices (was-samā'i dhāti l-ḥubuk)—",
    meta_bn: "Cosmic Web & Orbital Lattices: সুদৃঢ় কক্ষপথীয় জাল দ্বারা সজ্জিত আকাশমণ্ডলী",
    meta_en: "Cosmic Web & Orbital Lattices: The Intricately Woven Heaven",
    lexicon: "وَالسَّمَاءِ ذَاتِ الْحُبُكِ: by the sky adorned with well-defined orbital trajectories and filamentary webs.",
    core_bn: "আন্তঃনাক্ষত্রিক কক্ষপথ ও জালিকায় বিন্যস্ত মহাবিশ্বের আকাশের সাক্ষ্য।",
    core_en: "Witness the celestial dome characterized by intersecting orbital tracks and cosmic webs."
  },
  8: {
    bn: "নিশ্চয়ই তোমরা সত্যের মূল ব্যাখ্যা বিষয়ে পরস্পরবিরোধী ও বিভ্রান্তিকর ধারণায় লিপ্ত রয়েছ (ইন্নাকুম লাফী ক্বাওলিম মুখতালিফ - innakum lafī qawlim mukhtalif)।",
    en: "Indeed, you are entangled in discordant assertions and conflicting cognitive states concerning the ultimate reality (innakum lafī qawlim mukhtalif).",
    meta_bn: "Epistemic Discord: পরকাল অস্বীকারকারীদের পরস্পরবিরোধী অসংলগ্ন মতবাদ",
    meta_en: "Epistemic Discord: Incoherent Views on Ultimate Reality",
    lexicon: "إِنَّكُمْ لَفِي قَوْلٍ مُّخْتَلِفٍ: verily you are mired in contradictory and discordant discourse.",
    core_bn: "তোমরা অবশ্যই পরস্পরবিরোধী ও বিভ্রান্তিকর মতামতে লিপ্ত আছ।",
    core_en: "You are indeed immersed in discordant and conflicting assertions."
  },
  9: {
    bn: "এই সত্য থেকে কেবল সেই সত্তাই বিচ্যুত হয় যে নিজেই বিভ্রান্তিকে বেছে নেয় (ইউ'ফাকু ‘আনহু মান উফিক - yu'faku ‘anhu man ufik)।",
    en: "Diverted away from this foundational truth is only the entity who willfully embraces cognitive distortion (yu'faku ‘anhu man ufik).",
    meta_bn: "Cognitive Deviation: সত্যের আলোকবর্তিকা থেকে বিচ্যুতি",
    meta_en: "Cognitive Deviation: Wilful Aversion from Truth",
    lexicon: "يُؤْفَكُ عَنْهُ مَنْ أُفِكَ: turned away from the truth is he who chooses to be deluded.",
    core_bn: "এ সত্য থেকে কেবল সেই বিপথগামী হয় যে নিজেই ভ্রষ্টতাকে গ্রহণ করে।",
    core_en: "Turned away from it is whoever is perverted in judgment."
  },
  10: {
    bn: "ধ্বংস হোক অনুমান ও ধারণানির্ভর অপব্যাখ্যাকারীরা (ক্বুতিলাল খাররা-সূন - qutilal-kharrāṣūn),",
    en: "Ruin awaits the unverified conjecture-mongers and cognitive fabricators (qutilal-kharrāṣūn),",
    meta_bn: "Critique of Pure Conjecture: প্রমাণহীন মনগড়া অনুমানের ধ্বংস",
    meta_en: "Critique of Pure Conjecture: Perishing of Fabricators",
    lexicon: "قُتِلَ الْخَرَّاصُونَ: cursed and ruined are the purveyors of groundless conjecture and falsehood.",
    core_bn: "অনুমান ও ধারণানির্ভর মিথ্যাচারীরা ধ্বংস হোক।",
    core_en: "Destroyed are the conjecturers who spin baseless theories."
  },
  11: {
    bn: "যারা চরম অজ্ঞতার অতল গহ্বরে উদাসীন হয়ে নিমজ্জিত রয়েছে (আল্লাযীনা হুম ফী গামরাতিন সা-হূন - alladhīna hum fī ghamratin sāhūn)।",
    en: "Who are submerged in the turbulent flood of cognitive heedlessness and empirical blindness (alladhīna hum fī ghamratin sāhūn).",
    meta_bn: "Submerged in Ignorance: অজ্ঞতা ও গাফিলতির অতল সাগরে নিমজ্জন",
    meta_en: "Submerged in Ignorance: Heedless in Confusion",
    lexicon: "فِي غَمْرَةٍ سَاهُونَ: drowning in an overwhelming abyss of ignorance, oblivious to reality.",
    core_bn: "যারা অজ্ঞতা ও চরম উদাসীনতার মধ্যে তলিয়ে রয়েছে।",
    core_en: "Those who are submerged in the abyss of delusion, completely heedless."
  },
  12: {
    bn: "তারা উপহাসভরে প্রশ্ন তোলে, ‘কবে আসবে সেই কর্মফল ও জবাবদিহির দিবস?’ (ইয়াস'আলূনা আইয়া-না ইয়াওমুদ্-দীন - yas'alūna ayyāna yawmu d-dīn?)",
    en: "They cynically query: 'When will this Day of Algorithmic Recompense and Accountability arrive?' (yas'alūna ayyāna yawmu d-dīn?)",
    meta_bn: "Cynical Interrogation: কর্মফল দিবস নিয়ে অহংকারী ব্যঙ্গ",
    meta_en: "Cynical Interrogation: Mocking Inquiries About Judgment Day",
    lexicon: "أَيَّانَ يَوْمُ الدِّينِ: inquiring insolently regarding the exact time of the Day of Judgment.",
    core_bn: "তারা উপহাস করে জানতে চায়, ‘প্রতিফল দিবসটি কবে আসবে?’",
    core_en: "They insolently ask: 'When is the Day of Recompense?'"
  },
  13: {
    bn: "সেদিন তাদেরকে তীব্র দহনের থার্মোডাইনামিক এন্ট্রপিতে পরীক্ষা ও শাস্তি দেওয়া হবে (ইয়াওমা হুম ‘আলান-না-রি ইউফতানূন - yawma hum ‘alā n-nāri yuftanūn),",
    en: "It shall be the Day when they are subjected to intense thermal combustion and entropic testing over the Fire (yawma hum ‘alā n-nāri yuftanūn),",
    meta_bn: "Thermal Retribution: অগ্নিশিখায় কঠোর পরীক্ষা ও দহন",
    meta_en: "Thermal Retribution: Trial and Agony by Fire",
    lexicon: "يَوْمَ هُمْ عَلَى النَّارِ يُفْتَنُونَ: the day they are torched and tested upon the raging fire.",
    core_bn: "যেদিন তাদেরকে জ্বলন্ত আগুনে দগ্ধ ও পরীক্ষা করা হবে।",
    core_en: "A day when they will be punished and tested over the blazing fire."
  },
  14: {
    bn: "তাদেরকে বলা হবে, ‘তোমাদের এই কর্মফলের চরম পরিণতি আস্বাদন করো (যূক্বূ ফিতনাতাকুম - dhūqū fitnatakum); এটাই তো তা যা তোমরা দ্রুত চেয়েছিলে!’ (হা-যাল্লাযী কুনতুম বিহী তাস্তা‘জিলূন - hādhalladhī kuntum bihī tasta‘jilūn)।",
    en: "It shall be announced: 'Taste the consequence of your destructive entropy! This is precisely what you sought so arrogantly to expedite!' (dhūqū fitnatakum hādhalladhī kuntum bihī tasta‘jilūn).",
    meta_bn: "The Reckoning Realized: অস্বীকারকারীদের শাস্তি আস্বাদন",
    meta_en: "The Reckoning Realized: Experiencing the Desired Punishment",
    lexicon: "ذُوقُوا فِتْنَتَكُمْ: taste your severe torment and the fruits of your corruption.",
    core_bn: "বলা হবে, ‘তোমাদের কৃতকর্মের শাস্তি আস্বাদন করো, যার জন্য তোমরা তাড়াহুড়া করছিলে।’",
    core_en: "Taste your punishment! This is what you were eager to hasten!"
  },
  15: {
    bn: "পক্ষান্তরে যারা আত্মিক ও নৈতিক সুরক্ষা বজায় রেখেছে (আল-মুত্তাক্বীন - al-muttaqīn), তারা থাকবে পরম সুসংহত প্রাকৃতিক উদ্যান ও বহমান ঝর্ণাধারার মাঝে (ফী জান্না-তিওঁ ওয়া ‘উয়ূন - fī jannātiw wa-‘uyূন),",
    en: "Indeed, the entropy-shielding, ethically conscious entities (al-muttaqīn) shall abide in flourishing biospheres of optimized gardens and natural flowing springs (fī jannātiw wa-‘uyūn),",
    meta_bn: "The Flourishing Biosphere: মুত্তাকীদের জান্নাত ও প্রস্রবণের নিবাস",
    meta_en: "The Flourishing Biosphere: Paradise for the Conscious",
    lexicon: "إِنَّ الْمُتَّقِينَ فِي جَنَّاتٍ وَعُيُونٍ: indeed the righteous reside in fertile groves and flowing aquifers.",
    core_bn: "সংযমী মুত্তাকীরা থাকবে মনোরম উদ্যান ও প্রবহমান ঝর্ণাধারার মাঝে।",
    core_en: "Indeed, the righteous will dwell amidst gardens and flowing springs."
  },
  16: {
    bn: "তাদের প্রতিপালক ও নিয়ামক তাদেরকে যা দান করবেন তা পরম আনন্দে গ্রহণ করে (আ-খিযীনা মা- আ-তা-হুম রাব্বুহুম - ākhidhīna mā ātāhum rabbuhum); কারণ তারা ইতিপূর্বে পার্থিব জীবনে ছিল গঠনমূলক ও সৎকর্মশীল (ইন্নাহুম কা-নূ ক্বাবলা যা-লিকা মুহসিনীন - innahum kānū qabla dhālika muḥsinīn)।",
    en: "Joyfully receiving whatever their Sustainer (rabbuhum) bestows upon them; for they were, in prior terrestrial existence, systemic benefactors and righteous builders (innahum kānū qabla dhālika muḥsinīn).",
    meta_bn: "Receptive Fulfillment: পার্থিব জীবনের সৎকর্মের বিনিময়ে ঐশ্বরিক প্রতিদান",
    meta_en: "Receptive Fulfillment: Gratefully Receiving Divine Sustenance",
    lexicon: "مُحْسِنِينَ: systemic benefactors who optimized their conduct and refined societal harmony.",
    core_bn: "তাদের প্রতিপালক যা দেন তা সানন্দে গ্রহণকারী; তারা তো ইতোপূর্বে সৎকর্মশীল ছিল।",
    core_en: "Receiving what their Lord has given them; indeed, they were before that doers of good."
  },
  17: {
    bn: "তারা রাতের সামান্য অংশই কেবল নিদ্রায় অতিবাহিত করত (কা-নূ ক্বালীলাম মিনাল-লাইলি মা- ইয়াহজা‘ঊন - kānū qalīlam mina l-layli mā yahja‘ūn),",
    en: "They used to surrender but a modest fraction of the nocturnal cycle to dormant slumber (kānū qalīlam mina l-layli mā yahja‘ūn),",
    meta_bn: "Nocturnal Devotion: রাতের সামান্য ভাগে নিদ্রা ও গভীর সাধনা",
    meta_en: "Nocturnal Devotion: Vigilance During the Night Hours",
    lexicon: "كَانُوا قَلِيلًا مِّنَ اللَّيْلِ مَا يَهْجَعُونَ: they used to sleep only for a small part of the nocturnal cycle.",
    core_bn: "তারা রাত্রিকালে খুব সামান্য সময়ই নিদ্রায় কাটাত।",
    core_en: "They used to sleep but a little of the night."
  },
  18: {
    bn: "আর রাতের শেষ প্রহরে ঊষালগ্নে তারা আত্মশুদ্ধি ও ক্ষমা প্রার্থনা করত (ওয়া বিল-আসহা-রি হুম ইয়াস্তাগফিরূন - wa-bil-asḥāri hum yastaghfirūn),",
    en: "And in the tranquil pre-dawn horizons they actively sought systemic rectification and divine forgiveness (wa-bil-asḥāri hum yastaghfirūn),",
    meta_bn: "Pre-Dawn Rectification: শেষ রাতের প্রশান্ত প্রহরে ক্ষমা প্রার্থনা",
    meta_en: "Pre-Dawn Rectification: Seeking Forgiveness in the Pre-Dawn Hours",
    lexicon: "وَبِالْأَسْحَارِ هُمْ يَسْتَغْفِرُونَ: and in the pre-dawn twilights they constantly petition for systemic cleansing and forgiveness.",
    core_bn: "এবং রাতের শেষ প্রহরে তারা ক্ষমা প্রার্থনা করত।",
    core_en: "And in the pre-dawn hours they would seek forgiveness."
  },
  19: {
    bn: "এবং তাদের সম্পদে অধিকার নির্ধারিত ছিল অভাবী সাহায্যপ্রার্থী ও বঞ্চিতদের জন্য (ওয়া ফী আমওয়া-লিহিম হাক্বক্বুল লিস-সা-ইলি ওয়াল-মাহরূম - wa-fī amwālihim ḥaqqul lis-sā'ili wal-maḥrūm)।",
    en: "And within their material resources was an institutionalized right reserved for the seeking petitioner and the structurally deprived (wa-fī amwālihim ḥaqqul lis-sā'ili wal-maḥrūm).",
    meta_bn: "Economic Equity: সম্পদে বঞ্চিত ও সাহায্যপ্রার্থীদের নির্ধারিত অধিকার",
    meta_en: "Economic Equity: Institutional Rights of the Needy and Deprived",
    lexicon: "حَقٌّ لِّلسَّائِلِ وَالْمَحْرُومِ: an established right of restitution for the petitioner and the economically marginalized.",
    core_bn: "তাদের ধন-সম্পদে ছিল সাহায্যপ্রার্থী ও সুবিধাবঞ্চিতদের নির্দিষ্ট অধিকার।",
    core_en: "And in their wealth was a rightful share for the petitioner and the deprived."
  },
  20: {
    bn: "আর এই ভূপৃষ্ঠের প্রতিটি স্তরে নিশ্চিত সত্যসন্ধ বিজ্ঞানীদের জন্য রয়েছে অকাট্য প্রাকৃতিক নিদর্শনাবলি (ওয়া ফিল আরদ্বি আ-য়া-তুল লিল-মূক্বিনীন - wa-fī l-arḍi āyātul lil-mūqinīn),",
    en: "And across the terrestrial crust and planetary biosphere are empirical signs and systemic evidence for minds possessing firm conviction (wa-fī l-arḍi āyātul lil-mūqinīn),",
    meta_bn: "Terrestrial Evidence: পৃথিবীতে দৃঢ় প্রত্যয়ীদের জন্য প্রাকৃতিক প্রমাণ",
    meta_en: "Terrestrial Evidence: Signs Across the Earth for Firm Believers",
    lexicon: "وَفِي الْأَرْضِ آيَاتٌ لِّلْمُوقِنِينَ: throughout the terrestrial planet are empirical proof-vectors for observers of verified knowledge.",
    core_bn: "নিশ্চিত বিশ্বাসীদের জন্য পৃথিবীতে রয়েছে বহুবিধ সুস্পষ্ট নিদর্শন।",
    core_en: "And on the earth are signs for the certain in faith."
  },
  21: {
    bn: "এবং তোমাদের নিজেদের শারীরিক ও মানসিক জৈব-কাঠামোর ভেতরেও (ওয়া ফী আনফুসিকুম - wa-fī anfusikum); তবুও কি তোমরা গভীরভাবে পর্যবেক্ষণ করবে না (আফালা- তুবসিরূন - afalā tubṣirūn)?",
    en: "And within your very own biological, neural, and cognitive architecture—will you not then perceive with empirical clarity (wa-fī anfusikum afalā tubṣirūn)?",
    meta_bn: "Intra-Somatic Architecture: মানবদেহের জৈবিক ও মানসিক নিদর্শনের পর্যবেক্ষণ",
    meta_en: "Intra-Somatic Architecture: Observing the Human Structural Design",
    lexicon: "وَفِي أَنفُسِكُمْ أَفَلَا تُبْصِرُونَ: and within your cellular, neurological, and physical architecture; will you not observe?",
    core_bn: "এবং তোমাদের নিজেদের মধ্যেও বহু নিদর্শন আছে; তোমরা কি লক্ষ্য করবে না?",
    core_en: "And within your own selves; will you not then see?"
  },
  22: {
    bn: "আর উর্ধ্বাকাশীয় মহাজাগতিক স্তরে রয়েছে তোমাদের জীবিকা ও শক্তির মূল উৎস এবং যা তোমাদেরকে প্রতিশ্রুতি দেওয়া হয়েছে (ওয়া ফিস-সামা-ই রিযক্বুকুম ওয়া মা- তূ‘আদূন - wa-fī s-samā'i rizqukum wa-mā tū‘adūn)।",
    en: "And within the cosmic atmospheric domain resides the thermodynamic engine of your sustenance and all that you are promised (wa-fī s-samā'i rizqukum wa-mā tū‘adūn).",
    meta_bn: "Cosmic Sustenance: মহাকাশ ও বায়ুমণ্ডলে শক্তির প্রবাহ ও প্রতিশ্রুত রিজিক",
    meta_en: "Cosmic Sustenance: Atmospheric and Solar Engines of Provision",
    lexicon: "وَفِي السَّمَاءِ رِزْقُكُمْ: and in the celestial atmospheric realm lies the matrix of your solar and hydrological provision.",
    core_bn: "আকাশে রয়েছে তোমাদের জীবিকার উৎস এবং যার প্রতিশ্রুতি তোমাদের দেওয়া হয়েছে।",
    core_en: "And in heaven is your provision and whatever you are promised."
  },
  23: {
    bn: "অতএব মহাকাশমণ্ডলী ও পৃথিবীর পালনকর্তা ও পরিচালকের শপথ—নিশ্চয়ই এ সত্যবাণী তেমনি সুনিশ্চিত যেমন নিশ্চিত তোমাদের পরস্পর বাক্যবিনিময় ও ভাষা প্রকাশ (ফাওয়া-রাব্বিস-সামা-ই ওয়াল-আরদ্বি ইন্নাহূ লাহাক্বক্বুম মিছলা মা- আন্নাকুম তানত্বিক্বূন - fa-wa-rabbi s-samā'i wal-arḍi innahū la-ḥaqqum mithla mā annakum tanṭiqūn)।",
    en: "By the Sovereign Sustainer of the celestial heavens and the terrestrial earth, this foundational truth is as undeniably real as the reality of your articulate speech (fa-wa-rabbi s-samā'i wal-arḍi innahū la-ḥaqqum mithla mā annakum tanṭiqūn).",
    meta_bn: "Axiomatic Certainty: নভোমণ্ডল ও ভূমণ্ডলের রবের নামে সত্যের অকাট্যতার শপথ",
    meta_en: "Axiomatic Certainty: Incontestable Reality of Speech and Revelation",
    lexicon: "إِنَّهُ لَحَقٌّ مِّثْلَ مَا أَنَّكُمْ تَنطِقُونَ: it is an axiomatic reality, as undeniable as your sensory capacity to speak and communicate.",
    core_bn: "আকাশ ও পৃথিবীর রবের শপথ—এ বাণী তেমনি ধ্রুব সত্য যেমন সত্য তোমাদের পরস্পরের কথা বলা।",
    core_en: "By the Lord of heaven and earth, it is certainly truth, just as you are able to speak."
  },
  24: {
    bn: "তোমার কাছে কি ইবরাহীমের সম্মানিত মহাজাগতিক দূতগণের বৃত্তান্ত পৌঁছেছে (হাল আতা-কা হাদীছু দায়ফি ইবরা-হীমাল মুকরামীন - hal atāka ḥadīthu ḍayfi ibrāhīma l-mukramīn)?",
    en: "Has there reached your awareness the historical intelligence concerning the honored cosmic messengers of Abraham (hal atāka ḥadīthu ḍayfi ibrāhīma l-mukramīn)?",
    meta_bn: "Honored Cosmic Emissaries: ইবরাহীমের নিকট সম্মানিত ফেরেশতাদের আগমন",
    meta_en: "Honored Cosmic Emissaries: The Account of Abraham's Celestial Guests",
    lexicon: "ضَيْفِ إِبْرَاهِيمَ الْمُكْرَمِينَ: the honored celestial emissaries visiting Abraham in human form.",
    core_bn: "তোমার নিকট কি ইবরাহীমের সম্মানিত মেহমানদের ঘটনা পৌঁছেছে?",
    core_en: "Has the story of Abraham's honored guests reached you?"
  },
  25: {
    bn: "যখন তারা তার উপস্থিতিতে প্রবেশ করে বলল, ‘শান্তি ও নিরাপত্তা (সালা-মা - salāmā)!’ সে উত্তর দিল, ‘শান্তি (সালা-ম - salām), আপনারা তো অপরিচিত একদল লোক (ক্বাওমুম মুনকারূন - qawmum munkarūn)!’",
    en: "When they entered into his presence and conveyed: 'Peace and security (salāmā)!' He replied: 'Peace (salām)! An unfamiliar collective you seem to be (qawmum munkarūn)!'",
    meta_bn: "The Greeting of Peace: শান্তির অভিবাদন ও অপরিচয়ের অনুভূতি",
    meta_en: "The Greeting of Peace: Exchanging Protocols of Peace",
    lexicon: "سَلَامًا قَالَ سَلَامٌ: reciprocal greeting conveying ultimate peace and safe protocol.",
    core_bn: "যখন তারা এসে বলল ‘সালাম’, সেও বলল ‘সালাম’, (মনে ভাবল) এরা অপরিচিত লোক।",
    core_en: "When they entered upon him and said: 'Peace!' He replied: 'Peace, an unfamiliar people!'"
  },
  26: {
    bn: "অতঃপর সে দ্রুত নিজের পরিবারের কাছে গেল এবং একটি পুষ্ট রোস্টকৃত বাছুর নিয়ে এল (ফারা-গা ইলা- আহলিহী ফাজা-আ বি‘ইজলিন সামীন - fa-rāgha ilā ahlihī fa-jā'a bi-‘ijlin samīn),",
    en: "Then he withdrew swiftly unto his household and brought forth a plump roasted calf (fa-rāgha ilā ahlihī fa-jā'a bi-‘ijlin samīn),",
    meta_bn: "Sacred Hospitality: মেহমানদারির শ্রেষ্ঠত্ব ও পুষ্ট বাছুরের আপ্যায়ন",
    meta_en: "Sacred Hospitality: Abraham's Prompt Serving of Nourishment",
    lexicon: "بِعِجْلٍ سَمِينٍ: a fat, well-prepared roasted calf as a mark of highest hospitality.",
    core_bn: "অতঃপর সে ক্ষিপ্রপদে পরিবারের নিকট গিয়ে একটি মোটাতাজা বাছুর এনে হাজির করল।",
    core_en: "So he turned quietly to his family and brought a fat roasted calf."
  },
  27: {
    bn: "সেটিকে তাদের সম্মুখে পরিবেশন করে বলল, ‘আপনারা কি আহার গ্রহণ করবেন না (আলা- তা'কুলূন - alā ta'kulūn)?’",
    en: "And set it before them, inquiring courteously: 'Will you not partake of the nourishment (alā ta'kulūn)?'",
    meta_bn: "Courteous Inquiry: বিনম্রভাবে খাবার গ্রহণের আমন্ত্রণ",
    meta_en: "Courteous Inquiry: Offering Food to the Guests",
    lexicon: "أَلَا تَأْكُلُونَ: a courteous inquiry offering nourishment to the guests.",
    core_bn: "অতঃপর তা তাদের সামনে এগিয়ে দিয়ে বলল, ‘আপনারা খাচ্ছেন না কেন?’",
    core_en: "Then he placed it near them, saying: 'Will you not eat?'"
  },
  28: {
    bn: "কিন্তু তারা আহার না করায় সে তাদের প্রতি মনে কিছুটা আশঙ্কা অনুভব করল (ফা-আওজাসা মিনহুম খীফাহ - fa-awjasa minhum khīfah); তারা বলল, ‘ভয় পেয়ো না (লা- তাখাফ - lā takhaf)’ এবং তারা তাকে গভীর প্রজ্ঞাধর এক পুত্রের সুসংবাদ দিল (ওয়া বাশশারূহু বিগুলা-মিন ‘অালীম - wa-bashsharūhu bi-ghulāmin ‘alīm)।",
    en: "Whereupon he conceived inward apprehension regarding them; they reassured: 'Harbor no fear (lā takhaf)!' and imparted unto him glad tidings of a son endowed with profound intellectual wisdom (wa-bashsharūhu bi-ghulāmin ‘alīm).",
    meta_bn: "Glad Tidings of Intellect: নির্ভয় প্রদান ও প্রজ্ঞাবান পুত্রের সুসংবাদ",
    meta_en: "Glad Tidings of Intellect: Reassurance and Prophecy of a Knowledgeable Son",
    lexicon: "بِغُلَامٍ عَلِيمٍ: of a male offspring possessing profound wisdom, learning, and intellectual capacity.",
    core_bn: "তাদের না খাওয়ায় সে কিছুটা আতঙ্কিত হলো; তারা বলল, ‘ভয় করো না’ এবং তাকে এক জ্ঞানী পুত্রের সুসংবাদ দিল।",
    core_en: "He felt inward apprehension; they said: 'Do not fear', and gave him good news of a knowing boy."
  },
  29: {
    bn: "তখন তার স্ত্রী ব্যাকুল হয়ে এগিয়ে এল এবং বিস্ময়ে নিজের কপালে হাত দিয়ে বলল, ‘আমি তো এক বন্ধ্যা বৃদ্ধা নারী (আ‘জূযুন ‘আক্বীম - ‘ajūzun ‘aqīm)!’",
    en: "Then his wife came forward in vocal astonishment, struck her forehead in wonder and cried: 'An elderly, barren woman (how can biological gestation occur) (‘ajūzun ‘aqīm)?'",
    meta_bn: "Biological Wonder: বন্ধ্যা বৃদ্ধার গর্ভধারণের বিস্ময়",
    meta_en: "Biological Wonder: An Aging Barren Mother's Astonishment",
    lexicon: "عَجُوزٌ عَقِيمٌ: an aged, sterile female whose reproductive potential had completely ceased.",
    core_bn: "তখন তার স্ত্রী বিস্ময়ে এগিয়ে এসে কপালে হাত দিয়ে বলল, ‘আমি তো এক বন্ধ্যা বৃদ্ধা!’",
    core_en: "His wife came forward crying out, struck her forehead and said: 'A barren old woman!'"
  },
  30: {
    bn: "তারা বলল, ‘তোমার প্রতিপালক ও মহাজাগতিক পরিচালক এভাবেই সিদ্ধান্ত দিয়েছেন (কাযা-লিকি ক্বা-লা রাব্বুকি - kadhāliki qāla rabbuki); নিশ্চয়ই তিনি পরম প্রজ্ঞাময় এবং সর্বজ্ঞানী (ইন্নাহূ হুওয়াল হাকীমুল ‘অালীম - innahū huwa l-ḥakīmu l-‘alīm)।’",
    en: "They said: 'Thus has decreed your Sustainer and Cosmic Controller (kadhāliki qāla rabbuki); indeed, He is the All-Wise, the Omniscient (innahū huwa l-ḥakīmu l-‘alīm).'",
    meta_bn: "Absolute Divine Wisdom: ঐশ্বরিক আদেশ ও সর্বোচ্চ জ্ঞানের প্রকাশ",
    meta_en: "Absolute Divine Wisdom: Supreme Sovereignty Over Biological Limits",
    lexicon: "الْحَكِيمُ الْعَلِيمُ: the All-Wise Architect and the All-Knowing Controller of cellular biology and destiny.",
    core_bn: "তারা বলল, ‘তোমার রব এমনই বলেছেন; তিনিই তো পরম প্রজ্ঞাময়, সর্বজ্ঞ।’",
    core_en: "They said: 'Thus said your Lord; indeed He is the Wise, the Knowing.'"
  }
};

let count = 0;
data.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.bn;
    a.modern_translation_en = u.en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon;
    a.core_meaning_bn = u.core_bn;
    a.core_meaning_en = u.core_en;
    if (!a.metadata) a.metadata = {};
    a.metadata.consistency_4_82 = true;
    a.metadata.theme = u.meta_en;
    a.metadata.lexicon_modern_notes = u.lexicon;
    a.metadata.core_meaning_bn = u.core_bn;
    a.metadata.core_meaning_en = u.core_en;
    count++;
  }
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 51 (Part 1: 1-30).`);

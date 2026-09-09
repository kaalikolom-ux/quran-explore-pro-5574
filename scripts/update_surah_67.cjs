const fs = require('fs');
const path = require('path');

function updateSurah(surahNum, updates) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${surahNum}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let count = 0;
  data.ayahs.forEach(a => {
    if (updates[a.ayah]) {
      const u = updates[a.ayah];
      a.modern_translation_bn = u.bn;
      a.modern_translation_en = u.en;
      if (u.lexicon) a.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.core_meaning_bn = u.core_bn;
      if (u.core_en) a.core_meaning_en = u.core_en;
      if (!a.metadata) a.metadata = {};
      a.metadata.consistency_4_82 = true;
      if (u.lexicon) a.metadata.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.metadata.core_meaning_bn = u.core_bn;
      if (u.core_en) a.metadata.core_meaning_en = u.core_en;
      count++;
    }
  });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Surah ${surahNum}: successfully updated ${count} ayahs.`);
}

// Surah 67: Al-Mulk (30 ayahs)
const s67 = {
  1: {
    bn: "পরম বরকতময় ও মহিমান্বিত সেই সত্তা যাঁর হাতে রয়েছে সমগ্র অস্তিত্বের সার্বভৌম কর্তৃত্ব (তাবারাকাল্লাযী বিয়াদিহিল মুলক - tabāraka lladhī bi-yadihi l-mulk); আর তিনি সমস্ত কিছুর ওপর পূর্ণ ক্ষমতাবান ও সর্বনিয়ন্ত্রণকারী (ওয়া হুওয়া ‘অালা- কুল্লি শাইয়িন ক্বাদীর - wa-huwa ‘alā kulli shay’in qadīr)।",
    en: "Blessed and Exalted is He in Whose hand is the supreme dominion over all reality (tabāraka lladhī bi-yadihi l-mulk); and He possesses absolute power and deterministic mastery over all things (wa-huwa ‘alā kulli shay’in qadīr).",
    lexicon: "تَبَارَكَ: infinite transcendence, boundless abundance, and self-subsisting majesty; بِيَدِهِ الْمُلْكُ: ultimate sovereign control over every physical and metaphysical system.",
    core_bn: "বরকতময় সেই সত্তা যাঁর হাতে রাজত্ব এবং তিনি সর্ববিষয়ে ক্ষমতাবান।",
    core_en: "Blessed is He in whose hand is dominion, and He is over all things competent."
  },
  2: {
    bn: "যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন (আল্লাযী খালাক্বাল মাওতা ওয়াল হায়া-তা - alladhī khalaqa l-mawta wal-ḥayāh), যাতে তিনি তোমাদের যাচাই করে পরীক্ষা করতে পারেন যে কর্মের বিচারে কে তোমাদের মধ্যে সর্বোত্তম (লিইয়াবলুওয়াকুম আইয়্যুকুম আহসানু ‘অামালা- - li-yabluwakum ayyukum aḥsanu ‘amalā); আর তিনিই মহাপরাক্রমশালী ও পরম ক্ষমাশীল (ওয়া হুওয়াল ‘অাযীযুল গাফূর - wa-huwa l-‘azīzu l-ghafūr)।",
    en: "He Who created death and life (alladhī khalaqa l-mawta wal-ḥayāh) to test you as to which of you is best in conduct and moral excellence (li-yabluwakum ayyukum aḥsanu ‘amalā); and He is the Almighty, the Oft-Forgiving (wa-huwa l-‘azīzu l-ghafūr).",
    lexicon: "خَلَقَ الْمَوْتَ وَالْحَيَاةَ: the thermodynamic and biological polarity of entropy and vital organization as an existential crucible; أَيُّكُمْ أَحْسَنُ عَمَلًا: qualitative optimization of human action rather than mere quantitative output.",
    core_bn: "যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন যাতে পরীক্ষা করতে পারেন কে তোমাদের মধ্যে কর্মে শ্রেষ্ঠ; তিনি পরাক্রমশালী ও ক্ষমাশীল।",
    core_en: "He who created death and life to test you as to which of you is best in deed - and He is the Exalted in Might, the Forgiving."
  },
  3: {
    bn: "যিনি সুবিন্যস্ত সাতটি আকাশকে স্তরে স্তরে সৃষ্টি করেছেন (আল্লাযী খালাক্বা সাব‘আ সামা-ওয়া-তিন ত্বিবা-ক্বা- - alladhī khalaqa sab‘a samāwātin ṭibāqā); তুমি পরম দয়াময়ের সৃষ্টিতে কোনো রকমের বৈসাদৃশ্য, অসামঞ্জস্য বা ত্রুটি দেখতে পাবে না (মা- তারা- ফী খালক্বির-রাহমা-নি মিন তাফা-উত - mā tarā fī khalqi r-raḥmāni min tafāwut); অতএব তুমি দৃষ্টি ফিরিয়ে বারবার পর্যবেক্ষণ করো—তুমি কি কোথাও কোনো চিড়, ফাটল বা অপূর্ণতা দেখতে পাও (ফারজি‘ইল বাসারা হাল তারা- মিন ফুতূর - farji‘i l-baṣara hal tarā min fuṭūr)?",
    en: "He Who created seven celestial realms in layered conformity and harmonic tiers (sab‘a samāwātin ṭibāqā); you can discern no flaw, discrepancy, or disequilibrium in the creation of the Most Merciful (mā tarā fī khalqi r-raḥmāni min tafāwut); so turn your gaze once more: do you perceive any fracture, flaw, or rupture (hal tarā min fuṭūr)?",
    lexicon: "طِبَاقًا: stratified harmonious tiers of cosmic structure; تَفَاوُتٍ: ontological inconsistency, asymmetry, or systemic defect; فُطُورٍ: structural ruptures, entropy leaks, or physical tears in the fabric of spacetime.",
    core_bn: "যিনি সাত আসমান স্তরে স্তরে বানিয়েছেন; দয়াময়ের সৃষ্টিতে কোনো ত্রুটি দেখতে পাবে না; দৃষ্টি ফেরাও, কোনো ফাটল দেখতে পাও কি?",
    core_en: "Who created seven heavens in layers. You see not in the creation of the Most Merciful any inconsistency. So return your vision to the sky, do you see any breaks?"
  },
  4: {
    bn: "অতঃপর তুমি বারবার তোমার দৃষ্টি ফিরিয়ে পর্যবেক্ষণ করতে থাকো (ছুম্মারজি‘ইল বাসারা কাররাতাইনি - thumma rji‘i l-baṣara karratayn); তোমার দৃষ্টি ক্লান্তি ও ব্যর্থতায় তোমার দিকেই ফিরে আসবে এবং তা হবে চূড়ান্তরূপে পরাভূত ও বিভ্রান্ত (ইয়ানক্বালিব ইলাইকাল বাসারু খা-সি'আওঁ ওয়া হুওয়া হাসীর - yanqalib ilayka l-baṣaru khāsi’aw wa-huwa ḥasīr)।",
    en: "Then repeat your observation and empirical inquiry recursively again and again (karratayn); your vision will return to you humbled, exhausted, and dazzled without finding any flaw (yanqalib ilayka l-baṣaru khāsi’aw wa-huwa ḥasīr).",
    lexicon: "كَرَّتَيْنِ: recursive iterative empirical observation; خَاسِئًا: humbled and baffled; حَسِيرٌ: exhausted and strained by the flawless grandeur of cosmic architecture.",
    core_bn: "অতঃপর বারবার দৃষ্টি ফিরিয়ে দেখো, তোমার দৃষ্টি ক্লান্ত ও পরাভূত হয়ে তোমার দিকে ফিরে আসবে।",
    core_en: "Then return your vision twice again. Your vision will return to you humbled while it is fatigued."
  },
  5: {
    bn: "এবং নিশ্চয়ই আমরা নিকটবর্তী আসমানকে আলোকোজ্জ্বল প্রদীপমালা ও নক্ষত্ররাজি দ্বারা সুশোভিত করেছি (ওয়া লাক্বাদ যাইয়্যান্নাস-সামা-আদ-দুনইয়া- বিমাসা-বীহা - wa-laqad zayyannā s-samā’a d-dunyā bi-maṣābīḥ); এবং সেগুলোকে করেছি বিভ্রান্তকারী শয়তানদের প্রতি নিক্ষেপের উপকরণ (ওয়া জা‘আলনা-হা- রুজূমাল লিশ-শায়া-ত্বীন - wa-ja‘alnāhā rujūmal lish-shayāṭīn); আর তাদের জন্য প্রস্তুত করে রেখেছি প্রজ্বলিত অগ্নির শাস্তি (ওয়া আ‘তাদনা- লাহুম ‘আযা-বাস-সা‘ঈর - wa-a‘tadnā lahum ‘adhāba s-sa‘īr)।",
    en: "And We have adorned the lowest celestial realm with radiant stellar lamps and luminous bodies (bi-maṣābīḥ), and made them ballistic projectiles and cosmic shields driving back the rebellious devils (rujūmal lish-shayāṭīn); and We have prepared for them the penalty of the blazing inferno (wa-a‘tadnā lahum ‘adhāba s-sa‘īr).",
    lexicon: "مَصَابِيحَ: stellar furnaces generating radiant photons; رُجُومًا لِّلشَّيَاطِينِ: celestial energetic barriers and physical countermeasures repelling unauthorized spiritual intrusion.",
    core_bn: "আমি নিকটবর্তী আকাশকে প্রদীপমালা দ্বারা সুশোভিত করেছি এবং শয়তানদের তাড়িয়ে দেওয়ার মাধ্যম বানিয়েছি; তাদের জন্য জ্বলন্ত আগুনের শাস্তি প্রস্তুত করেছি।",
    core_en: "And We have certainly beautified the nearest heaven with stars and have made from them what is driven at the devils and have prepared for them the punishment of the Blaze."
  },
  6: {
    bn: "আর যারা তাদের প্রতিপালককে অস্বীকার করে তাদের জন্য রয়েছে জাহান্নামের শাস্তি (ওয়া লিল্লাযীনা কাফারূ বিরাব্বিহিম ‘আযা-বু জাহান্নাম - wa-lilladhīna kafarū bi-rabbihim ‘adhābu jahannam); আর তা কতই না নিকৃষ্ট গন্তব্য (ওয়া বি’সাল মাসীর - wa-bi’sa l-maṣīr)! ",
    en: "And for those who disbelieve in their Sustainer is the punishment of Hell (jahannam); and wretched is that destination (wa-bi’sa l-maṣīr)!",
    lexicon: "عَذَابُ جَهَنَّمَ: the ultimate state of thermodynamic retribution for unrepentant rebellion against ultimate truth.",
    core_bn: "যারা তাদের রবকে অস্বীকার করে তাদের জন্য রয়েছে জাহান্নামের শাস্তি এবং তা নিকৃষ্ট ঠিকানা।",
    core_en: "And for those who disbelieved in their Lord is the punishment of Hell, and wretched is the destination."
  },
  7: {
    bn: "যখন তাদেরকে তাতে নিক্ষেপ করা হবে, তখন তারা তার এক বিকট ও ভয়ংকর গর্জন শুনতে পাবে (ইযা- উলক্বূ ফীহা- সামি‘ঊ লাহা- শাহীক্বা- - idhā ulqū fīhā sami‘ū lahā shahīqā), আর তা তখন প্রচণ্ড আবেগে ফুটতে ও আলোড়িত হতে থাকবে (ওয়া হিয়া তাফূর - wa-hiya tafūr)।",
    en: "When they are cast into it, they will hear from it an appalling roar and convulsive inhalation (shahīqā) while it seethes and erupts with violent fury (wa-hiya tafūr).",
    lexicon: "شَهِيقًا: an intense agonizing groan or suction roaring like a ferocious furnace; تَفُورُ: turbulent thermal boiling and explosive kinetic eruption.",
    core_bn: "যখন তাদের তাতে ফেলা হবে তখন তারা তার বিকট গর্জন শুনবে এবং তা ফুটতে থাকবে।",
    core_en: "When they are thrown into it, they hear from it a dreadful inhaling while it boils up."
  },
  8: {
    bn: "ক্রোধ ও ক্ষোভে তা যেন ছিন্নভিন্ন ও বিস্ফোরিত হওয়ার উপক্রম হবে (তাকা-দু তামাইয়্যাযু মিনাল গাইয - takādu tamayyazu mina l-ghayẓ); যখনই তাতে কোনো দলকে নিক্ষেপ করা হবে, তখনই তার প্রহরীরা তাদের জিজ্ঞেস করবে, ‘তোমাদের নিকট কি কোনো সতর্ককারী আসেনি (কুলামা- উলক্বিয়া ফীহা- ফাওজুন সা'আলাহুম খাযানাতুহা- আলাম ইয়া'তিকুম নাযীর - kullamā ulqiya fīhā fawjun sa’alahum khazanatuhā alam ya’tikum nadhīr)?’",
    en: "It almost bursts apart with explosive fury (takādu tamayyazu mina l-ghayẓ). Every time a group is cast into it, its keepers will ask them: 'Did there not come to you a warner (alam ya’tikum nadhīr)?'",
    lexicon: "تَمَيَّزُ مِنَ الْغَيْظِ: tearing itself apart from extreme internal kinetic pressure and wrath; خَزَنَتُهَا: the custodial guardians of the retributive dimension.",
    core_bn: "ক্রোধে তা ফেটে পড়ার উপক্রম হবে; যখনই কোনো দলকে তাতে ফেলা হবে, তার রক্ষীরা জিজ্ঞেস করবে, ‘তোমাদের কাছে কি কোনো সতর্ককারী আসেনি?’",
    core_en: "It almost bursts with rage. Every time a company is thrown into it, its keepers ask them, 'Did there not come to you a warner?'"
  },
  9: {
    bn: "তারা বলবে, ‘হ্যাঁ, অবশ্যই আমাদের নিকট সতর্ককারী এসেছিল (ক্বা-লূ বালা- ক্বাদ জা-আনা- নাযীর - qālū balā qad jā’anā nadhīr); কিন্তু আমরা তাদের মিথ্যাবাদী সাব্যস্ত করেছিলাম এবং বলেছিলাম, ‘আল্লাহ কোনো কিছুই অবতীর্ণ করেননি (ফাকায্যাবনা- ওয়া ক্বুলনা- মা- নায্যালাল্লা-হু মিন শাই' - fa-kadhdhabnā wa-qulnā mā nazzalallāhu min shay’); তোমরা তো কেবল এক মহা বিভ্রান্তিতে নিমজ্জিত আছ’ (ইন আনতুম ইল্লা- ফী দ্বালা-লিন কাবীর - in antum illā fī ḍalālin kabīr)।",
    en: "They will say: 'Yes, indeed a warner came unto us (balā qad jā’anā nadhīr), but we denied them and said: Allah has not sent down anything; you are only in profound delusion' (in antum illā fī ḍalālin kabīr).",
    lexicon: "فَكَذَّبْنَا: cognitive rejection of prophetic warning; ضَلَالٍ كَبِيرٍ: projecting their own intellectual blindness onto the messengers of truth.",
    core_bn: "তারা বলবে, ‘হ্যাঁ সতর্ককারী এসেছিল কিন্তু আমরা মিথ্যা বলেছি এবং বলেছি আল্লাহ কিছু অবতীর্ণ করেননি; তোমরা বিভ্রান্তিতে আছ।’",
    core_en: "They will say, 'Yes, a warner had come to us, but we denied and said, Allah has not sent down anything. You are not but in great error.'"
  },
  10: {
    bn: "আর তারা বলবে, ‘আমরা যদি সত্যবাণী শ্রবণ করতাম অথবা যৌক্তিক বুদ্ধি দিয়ে উপলব্ধি করতাম (ওয়া ক্বা-লূ লাও কুন্না- নাসমা‘উ আও না‘ক্বিলু - wa-qālū law kunnā nasma‘u aw na‘qilu), তবে আমরা এই প্রজ্বলিত আগুনের অধিবাসীদের মধ্যে গণ্য হতাম না’ (মা- কুন্না- ফী- আসহা-বিস-সা‘ঈর - mā kunnā fī aṣḥābi s-sa‘īr)।",
    en: "And they will say: 'If only we had listened attentively or applied our rational faculties and intellect (law kunnā nasma‘u aw na‘qilu), we would not have been among the companions of the blazing inferno' (aṣḥābi s-sa‘īr).",
    lexicon: "نَسْمَعُ أَوْ نَعْقِلُ: empirical sensory intake coupled with critical rational cognition—the two infallible pathways to ethical truth.",
    core_bn: "তারা বলবে, ‘আমরা যদি শুনতাম বা বুদ্ধি খাটিয়ে বুঝতাম তবে জাহান্নামীদের অন্তর্ভুক্ত হতাম না।’",
    core_en: "And they will say, 'If only we had been listening or reasoning, we would not be among the companions of the Blaze.'"
  },
  11: {
    bn: "অতঃপর তারা নিজেদের অপরাধ ও পাপ নির্দ্বিধায় স্বীকার করবে (ফা‘তারাফূ বিযামবিহিম - fa‘tarafū bi-dhanbihim); অতএব ধ্বংস ও দূরীকরণ জাহান্নামের প্রজ্বলিত আগুনের অধিবাসীদের জন্য (ফাসুহক্বাল লি-আসহা-বিস-সা‘ঈর - fa-suḥqal li-aṣḥābi s-sa‘īr)! ",
    en: "Thus they will confess their sins and culpability (fa‘tarafū bi-dhanbihim); so away with the companions of the blazing Fire into utter alienation (fa-suḥqal li-aṣḥābi s-sa‘īr)!",
    lexicon: "فَاعْتَرَفُوا بِذَنبِهِمْ: forensic self-indictment when denial is impossible; سُحْقًا: ontological banishment into absolute desolation.",
    core_bn: "তারা তাদের অপরাধ স্বীকার করবে; অতএব জাহান্নামের অধিবাসীদের জন্য দূরীকরণ ও ধ্বংস।",
    core_en: "And they will admit their sin, so alienation from mercy is for the companions of the Blaze."
  },
  12: {
    bn: "নিশ্চয়ই যারা তাদের প্রতিপালককে না দেখেই বিনম্র শ্রদ্ধায় ভয় করে (ইন্নাল্লাযীনা ইয়াক্বশাওনা রাব্বাহুম বিল-গাইবি - innalladhīna yakhshawna rabbahum bil-ghayb), তাদের জন্য রয়েছে ক্ষমা ও মহাপুরস্কার (লাহুম মাগফিরাতুঁও ওয়া আজরুন কাবীর - lahum maghfiratuw wa-ajrun kabīr)।",
    en: "Indeed, those who fear and revere their Sustainer unseen (yakhshawna rabbahum bil-ghayb)—for them is forgiveness and a tremendous reward (maghfiratuw wa-ajrun kabīr).",
    lexicon: "بِالْغَيْبِ: principled devotion rooted in moral conviction and logic rather than requiring direct ocular manifestation.",
    core_bn: "যারা তাদের রবকে না দেখেও ভয় করে তাদের জন্য রয়েছে ক্ষমা ও মহাপুরস্কার।",
    core_en: "Indeed, those who fear their Lord unseen will have forgiveness and great reward."
  },
  13: {
    bn: "আর তোমরা তোমাদের কথা গোপনে বলো কিংবা তা প্রকাশ্যে ব্যক্ত করো (ওয়া আসিররূ ক্বাওলাকুম আবিজহারূ বিহী - wa-asirrū qawlakum awi jharū bih), নিশ্চয়ই তিনি অন্তরের অন্তঃস্থ গোপন সংকল্প ও অনুভূতি সম্পর্কে সম্যক পরিজ্ঞাত (ইন্নাহূ ‘অালীমুম বিযা-তিস-সুদূর - innahū ‘alīmum bi-dhāti ṣ-ṣudūr)।",
    en: "And conceal your speech or disclose it openly (wa-asirrū qawlakum awi jharū bih); indeed, He is fully Cognizant of the innermost secrets and conscious states of the human hearts (innahū ‘alīmum bi-dhāti ṣ-ṣudūr).",
    lexicon: "بِذَاتِ الصُّدُورِ: exhaustive omniscience penetrating the subconscious and neural computations of human thoughts.",
    core_bn: "তোমরা তোমাদের কথা গোপনে বলো বা প্রকাশ্যে, তিনি তো অন্তরের বিষয়ও জানেন।",
    core_en: "And conceal your speech or publicize it; indeed, He is Knowing of that within the breasts."
  },
  14: {
    bn: "যিনি সৃষ্টি করেছেন তিনি কি জানবেন না (আলা- ইয়া‘লামু মান খালাক্বা - alā ya‘lamu man khalaq)? অথচ তিনিই তো পরম সূক্ষ্মদর্শী ও সর্ববিষয়ে ওয়াকিবহাল (ওয়া হুওয়াল-লাত্বীফুল খাবীর - wa-huwa l-laṭīfu l-khabīr)।",
    en: "Does He Who created not know (alā ya‘lamu man khalaq), while He is the Subtly Pervasive, the Fully Aware of every detail (wa-huwa l-laṭīfu l-khabīr)?",
    lexicon: "أَلَا يَعْلَمُ مَنْ خَلَقَ: the inescapable philosophical and ontological axiom: the Designer possesses exhaustive comprehension of His design; اللَّطِيفُ: operating at infinitesimal quantum precision; الْخَبِيرُ: exhaustively informed.",
    core_bn: "যিনি সৃষ্টি করেছেন তিনি কি জানবেন না? অথচ তিনি সূক্ষ্মদর্শী ও সম্যক পরিজ্ঞাত।",
    core_en: "Does He who created not know, while He is the Subtle, the Acquainted?"
  },
  15: {
    bn: "তিনিই সেই সত্তা যিনি তোমাদের জন্য পৃথিবীকে অনুগত ও সুগম্য করেছেন (হুওয়াল্লাযী জা‘আলা লাকুমুল আরদ্বা যালূলান - huwalladhī ja‘ala lakumu l-arḍa dhalūlā), অতএব তোমরা তার বিস্তৃত পথে ও দিগন্তে বিচরণ করো (ফামশূ ফী মানা-কিবিহা- - famshū fī manākibihā) এবং তাঁর প্রদত্ত রিযিক আহার করো (ওয়া কুলূ মির রিযক্বিহী - wa-kulū mir rizqih); আর চূড়ান্ত পুনরুত্থান ও প্রত্যাবর্তন তাঁরই সমীপে (ওয়া ইলাইহিন-নুশূর - wa-ilayhi n-nushūr)।",
    en: "It is He Who made the earth compliant and traversable for you (ja‘ala lakumu l-arḍa dhalūlā), so travel across its vast tracks and continental highways (famshū fī manākibihā), and partake of His sustenance; and unto Him is the final biological resurrection (wa-ilayhi n-nushūr).",
    lexicon: "ذَلُولًا: geophysically stabilized, aerially shielded, and gravitationally hospitable to life; مَنَاكِبِهَا: geological elevations, plateaus, and continental contours.",
    core_bn: "তিনিই তোমাদের জন্য পৃথিবীকে সুগম করেছেন, অতএব তার বুকে বিচরণ করো ও তাঁর রিযিক খাও; পুনরুত্থান তাঁরই কাছে।",
    core_en: "It is He who made the earth tame for you - so walk among its slopes and eat of His provision - and to Him is the resurrection."
  },
  16: {
    bn: "তোমরা কি এ বিষয়ে নিশ্চিন্ত হয়ে গেছ যে, নভোমণ্ডলে যিনি সার্বভৌম কর্তৃত্বশীল (আ-আমিনতুম মান ফিস-সামা-য়ি - a-amintum man fī s-samā’i), তিনি তোমাদের সহ পৃথিবীকে ধসিয়ে দেবেন না (আইঁ ইয়াখসিফা বিকুমুল আরদ্বা - ay yakhsifa bikumu l-arḍ), যখন তা হঠাৎ প্রচণ্ডভাবে কাঁপতে ও দোলায়িত হতে থাকবে (ফা-ইযা- হিয়া তামূর - fa-idhā hiya tamūr)?",
    en: "Do you feel secure that He Who governs celestial reality (fī s-samā’i) will not cause the earth to swallow you up when it suddenly convulses and seismically oscillates (fa-idhā hiya tamūr)?",
    lexicon: "يَخْسِفَ بِكُمُ الْأَرْضَ: tectonic collapse or geophysical sinkhole engulfment; تَمُورُ: rapid violent seismic vibration and structural liquifaction.",
    core_bn: "তোমরা কি নিরাপদ মনে করছ যে আকাশে যিনি আছেন তিনি তোমাদের জমিনে ধসিয়ে দেবেন না যখন তা হঠাৎ কাঁপতে থাকবে?",
    core_en: "Do you feel secure that He who is in heaven will not cause the earth to swallow you and suddenly it sways?"
  },
  17: {
    bn: "কিংবা তোমরা কি নির্ভয় হয়ে গেছ যে, যিনি নভোমণ্ডলে অধিষ্ঠিত (আম আমিনতুম মান ফিস-সামা-য়ি - am amintum man fī s-samā’i), তিনি তোমাদের ওপর পাথরবর্ষী তীব্র ঘূর্ণিঝড় প্রেরণ করবেন না (আইঁ ইউরসিলা ‘আলাইকুম হা-সিবা- - ay yursila ‘alaykum ḥāṣibā)? তখন তোমরা অবশ্যই জানতে পারবে যে কেমন ছিল আমার সতর্কবাণী (ফাসাতা‘লামূনা কাইফা নাযীর - fasata‘lamūna kayfa nadhīr)।",
    en: "Or do you feel secure that He Who reigns above will not unleash against you a violent meteor-storm and stone-bearing tempest (ḥāṣibā)? Then you will know with certainty how real was My warning (fasata‘lamūna kayfa nadhīr).",
    lexicon: "حَاصِبًا: atmospheric catastrophic bombardment of meteoric stones or supersonic hail.",
    core_bn: "নাকি তোমরা নিরাপদ বোধ করছ যে তিনি তোমাদের ওপর প্রস্তরবর্ষী ঝড় পাঠাবেন না? তখন তোমরা বুঝবে আমার সতর্কবার্তা কেমন ছিল।",
    core_en: "Or do you feel secure that He who is in heaven will not send against you a storm of stones? Then you would know how severe was My warning."
  },
  18: {
    bn: "আর নিশ্চয়ই তাদের পূর্ববর্তী জাতিসমূহও সত্যকে অস্বীকার করেছিল (ওয়া লাক্বাদ কাযযাবাল্লাযীনা মিন ক্বাবলিহিম - wa-laqad kadhdhaba lladhīna min qablihim); ফলে কেমন ভয়াবহ ছিল আমার প্রত্যাখ্যান ও শাস্তি (ফাকাইফা কা-না নাকীর - fa-kayfa kāna nakīr)! ",
    en: "And indeed, those before them denied the truth as well (wa-laqad kadhdhaba lladhīna min qablihim); and how catastrophic was My retributive rejection (fa-kayfa kāna nakīr)!",
    lexicon: "نَكِيرِ: absolute systemic overturn and catastrophic nullification of corrupt civilizations.",
    core_bn: "তাদের পূর্ববর্তীরাও অস্বীকার করেছিল; ফলে কেমন কঠোর ছিল আমার শাস্তি!",
    core_en: "And already had those before them denied, and how terrible was My reproach."
  },
  19: {
    bn: "তারা কি তাদের উপরিস্থ বিহঙ্গকুলের প্রতি লক্ষ্য করে না, যারা ডানা প্রসারিত করে আবার তা গুটিয়ে নেয় (আওয়ালাম ইয়ারাও ইলাত্ব-ত্বাইরি ফাওক্বাহুম সা-ফ্ফা-তিঁও ওয়া ইয়াক্ববিদন - a-wa-lam yaraw ilā ṭ-ṭayri fawqahum ṣāffātiw wa-yaqbiḍn)? পরম দয়াময় আল্লাহ ছাড়া কেউই তাদেরকে শূন্যে ধরে রাখে না (মা- ইউমসিকুহুন্না ইল্লার-রাহমা-ন - mā yumsikuhunna illā r-raḥmān); নিশ্চয়ই তিনি প্রতিটি বিষয় গভীরভাবে প্রত্যক্ষ করেন (ইন্নাহূ বিকুল্লি শাইয়িম বাসীর - innahū bi-kulli shay’im baṣīr)।",
    en: "Do they not observe the birds above them, spreading their wings in aerodynamic glide and folding them (ṣāffātiw wa-yaqbiḍn)? None sustains them in flight except the Most Merciful through His calibrated physical laws (mā yumsikuhunna illā r-raḥmān); indeed, He is fully Observant of all things (bi-kulli shay’im baṣīr).",
    lexicon: "صَافَّاتٍ وَيَقْبِضْنَ: aerodynamic principles of gliding with extended wings and mechanical wing-flexion; مَا يُمْسِكُهُنَّ إِلَّا الرَّحْمَٰنُ: divine establishment of fluid mechanics, atmospheric density, and gravitational equilibrium.",
    core_bn: "তারা কি পাখিদের প্রতি দেখে না যারা ডানা মেলে ও গুটিয়ে নেয়? দয়াময় ছাড়া কেউ তাদের শূন্যে ধরে রাখে না; তিনি সবকিছুর দ্রষ্টা।",
    core_en: "Do they not see the birds above them with wings outspread and folding them in? None holds them aloft except the Most Merciful. Indeed, He is of all things Seeing."
  },
  20: {
    bn: "অথবা কে আছে এমন যে তোমাদের সৈন্যবাহিনী হয়ে পরম দয়াময়ের বিপরীতে তোমাদের সাহায্য করবে (আম্মান হা-যাল্লাযী হুওয়া জুন্দুল লাকুম ইয়ানসুরুকুম মিন দূনির-রাহমা-ন - amman hādhā lladhī huwa jundul lakum yanṣurukum min dūni r-raḥmān)? সত্য অস্বীকারকারী কাফিররা তো কেবল চরম আত্মপ্রবঞ্চনা ও বিভ্রান্তির মধ্যেই নিমজ্জিত রয়েছে (ইনিল কা-ফিরূনা ইল্লা- ফী গুরূর - ini l-kāfirūna illā fī ghurūr)।",
    en: "Or who is there that could serve as an armed host to defend and deliver you apart from the Most Merciful (min dūni r-raḥmān)? The truth-deniers are dwelling in nothing but utter delusion (ini l-kāfirūna illā fī ghurūr).",
    lexicon: "جُندٌ لَّكُمْ: human military cohorts and technological alliances helpless against cosmic forces; غُرُورٍ: cognitive illusion and false sense of security.",
    core_bn: "দয়াময় ছাড়া কে তোমাদের সাহায্যকারী সৈন্য হতে পারে? কাফিররা কেবল মোহগ্রস্ত অবস্থায় রয়েছে।",
    core_en: "Or who is it that could be an army for you to aid you other than the Most Merciful? The disbelievers are not but in delusion."
  },
  21: {
    bn: "অথবা কে আছে এমন যে তোমাদের রিযিক ও জীবিকা সরবরাহ করবে, যদি তিনি তাঁর রিযিক প্রদান স্থগিত রাখেন (আম্মান হা-যাল্লাযী ইয়ারযুক্বুকুম ইন আমসাকা রিযক্বাহ - amman hādhā lladhī yarzuqukum in amsaka rizqah)? বস্তুত তারা অহমিকা, চরম অবাধ্যতা ও সত্যবিমুখতায় অবিচল রয়ে গেছে (বাল লাজ্জূ ফী ‘উতুউঁইও ওয়া নুফূর - bal lajjū fī ‘utuwwiw wa-nufūr)।",
    en: "Or who is there that can provide you with sustenance if He withholds His provision (amman hādhā lladhī yarzuqukum in amsaka rizqah)? Nay, they stubbornly persist in insolent arrogance and aversion to truth (bal lajjū fī ‘utuwwiw wa-nufūr).",
    lexicon: "إِنْ أَمْسَكَ رِزْقَهُ: systemic disruption of ecological food chains and hydrological inputs; نُفُورٍ: visceral psychological aversion to divine truth.",
    core_bn: "কে তোমাদের রিযিক দেবে যদি তিনি রিযিক বন্ধ করেন? বরং তারা অবাধ্যতা ও সত্যবিমুখতায় ডুবে আছে।",
    core_en: "Or who is it that could provide for you if He withheld His provision? But they have persisted in insolence and aversion."
  },
  22: {
    bn: "তবে কি যে ব্যক্তি পথভ্রষ্ট হয়ে মুখের ওপর ভর দিয়ে উপুড় হয়ে হাঁটে সে অধিকতর সঠিক পথের অনুসারী (আফামাইঁ ইয়ামশী মুকিব্বান ‘অালা- ওয়াজহিহী- আহদা- - a-faman yamshī mukibban ‘alā wajhihī ahdā), নাকি সেই ব্যক্তি যে সোজা হয়ে ঋজু ভঙ্গিতে সরল-সঠিক রাজপথে চলে (আম্মাইঁ ইয়ামশী সাওয়িয়্যান ‘অালা- সিরা-ত্বিম মুসতাক্বীম - amman yamshī sawiyyan ‘alā ṣirāṭim mustaqīm)?",
    en: "Is then one who walks stumbling and falling prone upon their face better guided (a-faman yamshī mukibban ‘alā wajhihī ahdā), or one who walks upright and erect along a straight and calibrated path (amman yamshī sawiyyan ‘alā ṣirāṭim mustaqīm)?",
    lexicon: "مُكِبًّا عَلَىٰ وَجْهِهِ: blind, disoriented locomotion without sensory equilibrium or moral vision; سَوِيًّا: physiologically and intellectually erect, balanced, and guided by unambiguous truth.",
    core_bn: "যে ব্যক্তি উপুড় হয়ে চলে সে কি বেশি পথপ্রাপ্ত নাকি যে ব্যক্তি সোজা হয়ে সরল পথে চলে?",
    core_en: "Then is one who walks fallen on his face better guided or one who walks erect on a straight path?"
  },
  23: {
    bn: "বলো, ‘তিনিই সেই সত্তা যিনি তোমাদের অস্তিত্বে এনেছেন (ক্বুল হুওয়াল্লাযী- আনশা'আকুম - qul huwalladhī ansha’akum) এবং তোমাদের জন্য সৃষ্টি করেছেন শ্রবণশক্তি, দর্শনেন্দ্রিয় এবং অন্তঃকরণ ও বুদ্ধিবৃত্তি (ওয়া জা‘আলা লাকুমুস-সাম‘আ ওয়াল আবসা-রা ওয়াল আফ'ইদাহ - wa-ja‘ala lakumu s-sam‘a wal-abṣāra wal-af’idah); অথচ তোমরা খুব সামান্যই কৃতজ্ঞতা প্রকাশ করো’ (ক্বালীলাম মা- তাশকুরূন - qalīlam mā tashkurūn)।",
    en: "Say: 'It is He Who originated your existence (ansha’akum) and endowed you with auditory perception, vision, and conscious reflective minds (al-af’idah); how seldom are you grateful' (qalīlam mā tashkurūn).",
    lexicon: "أَنشَأَكُمْ: neuro-biological ontogeny and evolutionary development; السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ: auditory processing, visual cognition, and deep affective-intellectual consciousness.",
    core_bn: "বলুন, তিনিই তোমাদের সৃষ্টি করেছেন এবং কান, চোখ ও অন্তর দিয়েছেন; তোমরা খুব কমই কৃতজ্ঞতা প্রকাশ করো।",
    core_en: "Say, 'It is He who has produced you and made for you hearing and vision and hearts; little are you grateful.'"
  },
  24: {
    bn: "বলো, ‘তিনিই সেই সত্তা যিনি তোমাদেরকে সমগ্র পৃথিবীতে ছড়িয়ে দিয়েছেন ও বংশবৃদ্ধি করিয়েছেন (ক্বুল হুওয়াল্লাযী যারায়াকুম ফিল আরদ্বি - qul huwalladhī dhara’akum fī l-arḍ), এবং তাঁরই সমীপে তোমাদের সবাইকে সমবেত করা হবে’ (ওয়া ইলাইহি তুহশারূন - wa-ilayhi tuḥsharūn)।",
    en: "Say: 'It is He Who multiplied and dispersed you throughout the earth (dhara’akum fī l-arḍ), and unto Him you will all be gathered' (wa-ilayhi tuḥsharūn).",
    lexicon: "ذَرَأَكُمْ: demographic dispersal and geographic proliferation of human populations across terrestrial ecosystems; تُحْشَرُونَ: final universal assembly for forensic audit.",
    core_bn: "বলুন, তিনিই তোমাদের জমিনে ছড়িয়ে দিয়েছেন এবং তাঁরই কাছে তোমাদের সমবেত করা হবে।",
    core_en: "Say, 'It is He who has multiplied you throughout the earth, and to Him you will be gathered.'"
  },
  25: {
    bn: "আর তারা বলে, ‘এই প্রতিশ্রুত পুনরুত্থান ও মহাবিচার কবে বাস্তবায়িত হবে, যদি তোমরা সত্যবাদী হও’ (ওয়া ইয়াক্বূলূনা মাতা- হা-যাল ওয়া‘দু ইন কুনতুম সা-দিক্বীন - wa-yaqūlūna matā hādhā l-wa‘du in kuntum ṣādiqīn)?",
    en: "And they ask: 'When will this promise of resurrection and judgment be fulfilled, if you are truthful' (matā hādhā l-wa‘du in kuntum ṣādiqīn)?",
    lexicon: "مَتَىٰ هَٰذَا الْوَعْدُ: recurring skeptical demand for chronological countdowns regarding nonlinear cosmic disruptions.",
    core_bn: "তারা বলে, ‘এই প্রতিশ্রুতি কবে বাস্তবায়িত হবে যদি তোমরা সত্যবাদী হও?’",
    core_en: "And they say, 'When is this promise, if you should be truthful?'"
  },
  26: {
    bn: "বলো, ‘এর পরম জ্ঞান কেবল আল্লাহরই সমীপে সংরক্ষিত (ক্বুল ইন্নামাল ‘ইলমু ‘ইনদাল্লা-হ - qul innamā l-‘ilmu ‘indallāh), আর আমি তো কেবল এক সুস্পষ্ট ও প্রকাশ্য সতর্ককারী’ (ওয়া ইন্নামা- আনা নাযীরুম মুবীন - wa-innamā anā nadhīrum mubīn)।",
    en: "Say: 'The absolute knowledge thereof rests exclusively with Allah (innamā l-‘ilmu ‘indallāh), and I am only an explicit and unambiguous warner' (nadhīrum mubīn).",
    lexicon: "الْعِلْمُ عِندَ اللَّهِ: ultimate chronological and cosmological parameters reside solely in divine omniscience.",
    core_bn: "বলুন, এর জ্ঞান কেবল আল্লাহর কাছেই রয়েছে; আর আমি তো কেবল সুস্পষ্ট সতর্ককারী।",
    core_en: "Say, 'The knowledge is only with Allah, and I am only a clear warner.'"
  },
  27: {
    bn: "অতঃপর যখন তারা সেটিকে অতীব নিকটবর্তী প্রত্যক্ষ করবে (ফালাম্মা- রাআওহু যুলফাতান - falammā ra’awhu zulfatan), তখন সত্য অস্বীকারকারীদের চেহারা বিবর্ণ, মলিন ও বিষাদগ্রস্ত হয়ে পড়বে (সী-য়াত উজূহুল্লাযীনা কাফারূ - sī’at wujūhu lladhīna kafarū); এবং বলা হবে, ‘এটাই তো সেই বাস্তব বিষয় যা তোমরা তাগাদা দিয়ে ডেকে আনতে চেয়েছিলে’ (ওয়া ক্বীলা হা-যাল্লাযী কুনতুম বিহী তাদ্দা‘ঊন - wa-qīla hādhā lladhī kuntum bihī tadda‘ūn)! ",
    en: "But when they witness it imminent and in close proximity (falammā ra’awhu zulfatan), the faces of those who disbelieved will turn grim, contorted, and darkened with despair (sī’at wujūhu lladhīna kafarū); and it will be said: 'This is precisely that which you used to dispute and call for' (hādhā lladhī kuntum bihī tadda‘ūn)!",
    lexicon: "زُلْفَةً: approaching within immediate perceptual range; سِيئَتْ وُجُوهُ: somatic despair and neuro-facial manifestation of horror.",
    core_bn: "যখন তারা তা নিকটবর্তী দেখবে তখন কাফিরদের মুখ মলিন হয়ে যাবে এবং বলা হবে এটিই যা তোমরা চেয়েছিলে।",
    core_en: "But when they see it approaching, the faces of those who disbelieve will be distressed, and it will be said, 'This is that for which you used to call.'"
  },
  28: {
    bn: "বলো, ‘তোমরা কি ভেবে দেখেছ—আল্লাহ যদি আমাকে এবং আমার সংগীসাথীদের ধ্বংস করে দেন কিংবা আমাদের প্রতি অনুগ্রহ ও রহমত বর্ষণ করেন (ক্বুল আরাআইতুম ইন আহলাকানিয়াল্লা-হু ওয়া মাম মা‘ইয়া আও রাহিমানা- - qul a-ra’aytum in ahlakaniyallāhu wa-mam ma‘iya aw raḥimanā), তবে সত্য অস্বীকারকারীদেরকে যন্ত্রণাদায়ক শাস্তি থেকে কে রক্ষা করবে (ফামাইঁ ইউঝীরুল কা-ফিরীনা মিন ‘আযা-বিন আলীম - famay yujīru l-kāfirīna min ‘adhābin alīm)?’",
    en: "Say: 'Have you considered: whether Allah brings death upon me and those with me, or bestows His mercy upon us—who will shield the deniers of truth from an excruciating retribution' (famay yujīru l-kāfirīna min ‘adhābin alīm)?",
    lexicon: "فَمَن يُجِيرُ الْكَافِرِينَ: irrefutable logical reduction: the fate of the messenger does not alter the cosmic liability of the denier.",
    core_bn: "বলুন, ভেবে দেখেছ কি আল্লাহ যদি আমাকে ও আমার সঙ্গীদের ধ্বংস করেন বা দয়া করেন, কাফিরদের কঠিন শাস্তি থেকে কে বাঁচাবে?",
    core_en: "Say, 'Have you considered: whether Allah should cause my death and those with me or have mercy upon us, who can protect the disbelievers from a painful punishment?'"
  },
  29: {
    bn: "বলো, ‘তিনিই পরম দয়াময় রহমান, আমরা তাঁর প্রতি ঈমান এনেছি এবং তাঁরই ওপর পূর্ণ ভরসা ও নির্ভরতা স্থাপন করেছি (ক্বুল হুওয়ার-রাহমা-নু আ-মান্না- বিহী ওয়া ‘আলাইহি তাওয়াক্কালনা- - qul huwa r-raḥmānu āmannā bihī wa-‘alayhi tawakkalnā); অতএব তোমরা অচিরেই জানতে পারবে কে সুস্পষ্ট বিভ্রান্তির মধ্যে নিমজ্জিত রয়েছে’ (ফাসাতা‘লামূনা মান হুওয়া ফী দ্বালা-লিম মুবীন - fasata‘lamūna man huwa fī ḍalālim mubīn)।",
    en: "Say: 'He is the Most Merciful; we have attained faith in Him and upon Him we have placed our absolute trust and reliance (wa-‘alayhi tawakkalnā); so you will soon know who it is that is in clear and evident delusion' (fī ḍalālim mubīn).",
    lexicon: "الرَّحْمَٰنُ: the Boundlessly Merciful Sustainer; تَوَكَّلْنَا: cognitive equilibrium and unwavering trust in divine systemic governance.",
    core_bn: "বলুন, তিনিই দয়াময়, আমরা তাঁর প্রতি ঈমান এনেছি এবং তাঁর ওপরই ভরসা করেছি; শীঘ্রই জানতে পারবে কে প্রকাশ্য বিভ্রান্তিতে আছে।",
    core_en: "Say, 'He is the Most Merciful; we have believed in Him, and upon Him we have relied. And you will know who it is that is in clear error.'"
  },
  30: {
    bn: "বলো, ‘তোমরা কি ভেবে দেখেছ—যদি তোমাদের ভূগর্ভস্থ পানি অতল গভীরে তলিয়ে যায় ও নিঃশেষিত হয়ে পড়ে (ক্বুল আরাআইতুম ইন আসবাহা মা-উকুম গাওরান - qul a-ra’aytum in aṣbaḥa mā’ukum ghawrā), তবে কে তোমাদের জন্য এনে দেবে সুপেয় ও প্রবহমান মিষ্টি পানির ঝরনা (ফামাইঁ ইয়া'তীকুম বিমা-ইম মা‘ঈন - famay ya’tīkum bi-mā’im ma‘īn)?’",
    en: "Say: 'Have you considered: if your subterranean groundwater sinks deep into the bedrock and vanishes (in aṣbaḥa mā’ukum ghawrā), who then could bring you fresh, pure, and flowing springwater' (famay ya’tīkum bi-mā’im ma‘īn)?",
    lexicon: "مَاؤُكُمْ غَوْرًا: hydrological exhaustion, depletion of subterranean water tables beyond drilling depth; مَاءٍ مَّعِينٍ: accessible, pressurized, pristine flowing freshwater indispensable for all biological life.",
    core_bn: "বলুন, ভেবে দেখেছ কি যদি তোমাদের পানি ভূগর্ভের গভীরে শুকিয়ে যায়, তবে কে তোমাদের জন্য প্রবহমান সুপেয় পানি এনে দেবে?",
    core_en: "Say, 'Have you considered: if your water was to become sunken into the earth, then who could bring you flowing water?'"
  }
};

updateSurah(67, s67);

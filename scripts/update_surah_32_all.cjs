const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/32.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "আলিফ-লাম-মীম (Alif-Lām-Mīm); এগুলো মহাজাগতিক জ্ঞানের সংকেতবাহী বর্ণমালা।",
    en: "Alif, Lam, Meem. Disconnected foundational symbols of divine cosmic code.",
    core_bn: "ঐশ্বরিক সংকেতের সূচনা",
    core_en: "Symbolic foundational letters presaging cosmological revelation",
    meta_bn: "কুরআনের সূচনার সংকেত মানুষের চেতনাকে গভীর সত্যের প্রতি সজাগ করে।",
    meta_en: "Algorithmic herald preparing the conscious mind for profound cosmological insights.",
    lexicon: "الم (alif lām mīm): foundational symbolic letters."
  },
  2: {
    bn: "এই প্রামাণ্য কিতাবের অবতরণ ও তথ্য-প্রেরণ—এতে কোনো প্রকার সন্দেহের অবকাশ নেই (লা রাইবা ফীহ - lā rayba fīh)—সমগ্র মহাবিশ্বের প্রতিপালকের (রাব্বিল আলামীন - rabbi l-'ālamīn) পক্ষ থেকে।",
    en: "The transmission of this Book—wherein there is zero doubt—is directly from the Sustainer of all the cosmos.",
    core_bn: "মহাবিশ্বের প্রতিপালকের পক্ষ থেকে কিতাবের অবতরণ",
    core_en: "Doubt-free transmission originating from the universal Sustainer",
    meta_bn: "কুরআন কোনো মনগড়া বাণী নয়, বরং সমগ্র সৃষ্টিজগতের পরম স্রষ্টার পক্ষ থেকে অবতীর্ণ নির্ভুল বার্তা।",
    meta_en: "The divine code is an objective transmission from the ultimate Source of universal reality.",
    lexicon: "تَنزِيلُ الْكِتَابِ: revelation/transmission of the Book; لَا رَيْبَ فِيهِ: no doubt in it; رَبِّ الْعَالَمِينَ: Sustainer of the cosmos."
  },
  6: {
    bn: "তিনিই দৃশ্য ও অদৃশ্যের, ইন্দ্রিয়গ্রাহ্য ও মহাজাগতিক গুপ্ত তথ্যের সর্বজ্ঞানী সত্তা (আলিমুল গাইবি ওয়াশ শাহাদাহ - 'ālimu l-ghaybi wash-shahādah), মহাপরাক্রমশালী অজেয় (আল-আযীয - al-'azīz) ও পরম অনুগ্রহশীল (আর-রাহীম - ar-raḥīm)।",
    en: "That is the Knower of the unobservable quantum realms and the observable physical cosmos—the Almighty, the All-Merciful.",
    core_bn: "দৃশ্য ও অদৃশ্যের সর্বজ্ঞানী সত্তা",
    core_en: "Omniscient mastery of both observable phenomena and hidden quantum dimensions",
    meta_bn: "মহাবিশ্বের দৃশ্যমান বস্তুজগত এবং অদৃশ্য শক্তি—সবকিছুই স্রষ্টার পূর্ণাঙ্গ জ্ঞানের অধীনে পরিচালিত।",
    meta_en: "Divine omniscience integrates all physical telemetry across macroscopic and quantum domains.",
    lexicon: "عَالِمُ الْغَيْبِ وَالشَّهَادَةِ: Knower of unseen and seen; الْعَزِيزُ الرَّحِيمُ: the Almighty, Merciful."
  },
  7: {
    bn: "যিনি তাঁর সৃষ্ট প্রতিটি বস্তুকে নিখুঁত সৌন্দর্য ও সর্বোত্তম বৈজ্ঞানিক সামঞ্জস্যে সুবিন্যস্ত করেছেন (আহসানা কুল্লা শাই'ইন খালাক্বাহু - aḥsana kulla shay'in khalaqah); এবং কাদামাটি ও খনিজ সিলিকেটের জৈব উপাদান থেকে আদি মানুষের সৃষ্টি সূচনা করেছেন (বাদা'আ খালক্বাল ইনসানি মিন ত্বীন - bada'a khalqa l-insāni min ṭīn)।",
    en: "Who perfected and calibrated everything which He created, and initiated the organic synthesis of humanity from mineral-rich clay.",
    core_bn: "সৃষ্টির নিখুঁত বিজ্ঞান ও কাদামাটি থেকে প্রাণের সূচনা",
    core_en: "Optimal calibration of all created entities and abiogenesis of humanity from mineral clay substrates",
    meta_bn: "সৃষ্টির প্রতিটি অণু-পরমাণু সুনির্দিষ্ট পদার্থবিজ্ঞান ও জীববিজ্ঞানের নিয়মে সুষম; কাদামাটির খনিজ উপাদানই আদি জৈব জীবনের ভিত্তি।",
    meta_en: "Universal design optimizes structural parameters; human organic synthesis originates from terrestrial mineral matrices.",
    lexicon: "أَحْسَنَ كُلَّ شَيْءٍ: perfected everything; خَلْقَ الْإِنسَانِ مِن طِينٍ: creation of humanity from clay."
  },
  8: {
    bn: "অতঃপর তিনি তার ভবিষ্যৎ বংশধারার বিস্তৃতি ঘটিয়েছেন এক তুচ্ছ নির্গত তরলের সূক্ষ্ম নির্যাস ও জিনগত শুক্রাণু (সুলালাতিম মিম মা-ইম মাহীন - sulālatin min mā'in mahīn) থেকে।",
    en: "Then He structured his reproductive lineage through an extracted microscopic cellular essence derived from an unpretentious fluid.",
    core_bn: "তরল নির্যাস ও শুক্রাণুর মাধ্যমে বংশবিস্তার",
    core_en: "Human reproduction via cellular gamete quintessence extracted from seminal fluid",
    meta_bn: "মানব প্রজননের সূক্ষ্ম জিনগত উপাদান (স্পার্মাটোযোয়া) তরলের অতি ক্ষুদ্র নির্যাস হিসেবে গর্ভধারণ ঘটায়।",
    meta_en: "Reproductive biology isolates microscopic spermatozoa as the vital quintessence responsible for fertilization.",
    lexicon: "نَسْلَهُ (naslahu): his lineage/offspring; سُلَالَةٍ (sulālatin): refined extract/quintessence; مَاءٍ مَّهِينٍ: humble fluid."
  },
  9: {
    bn: "অতঃপর তিনি তার ভ্রূণীয় শারীরিক গঠনকে সুষম ও অঙ্গসংস্থানিকভাবে সুবিন্যস্ত করেছেন (ছাওওয়া-হু - sawwāh), এবং তার মধ্যে তাঁর বিশেষ রূহ সঞ্চার করেছেন; এবং তোমাদের জন্য সৃষ্টি করেছেন শ্রবণেন্দ্রিয় (আস-সাম'আ - as-sam'a), দর্শনেন্দ্রিয় (আল-আবসার - al-abṣār), এবং উপলব্ধি ও প্রজ্ঞার মস্তিষ্ককেন্দ্র (আল-আফ'ইদাহ - al-af'idah); অথচ তোমরা খুব সামান্যই এর বৈজ্ঞানিক কৃতজ্ঞতা স্বীকার করো!",
    en: "Then He proportionally fashioned his embryonic morphology and breathed into him of His soul, and engineered for you the neural auditory faculties, visual perception, and cognitive-emotional processing cores; yet seldom do you express authentic gratitude!",
    core_bn: "ভ্রূণবিকাশ, রূহ সঞ্চার ও ইন্দ্রিয় ব্যবস্থার ক্রমবিকাশ",
    core_en: "Embryonic morphological proportioning, neural ensoulment, and sequential development of hearing, vision, and cognition",
    meta_bn: "ভ্রূণবিদ্যায় প্রথমে শ্রবণেন্দ্রিয় (২৪ সপ্তাহ), পরে দর্শনেন্দ্রিয় এবং শেষে উচ্চতর মস্তিষ্কের চিন্তাকেন্দ্র বিকশিত হয়—কুরআনের এই ক্রম নিখুঁত বিজ্ঞানের প্রতিফলন।",
    meta_en: "Developmental embryology confirms the chronological maturation of auditory pathways before visual and frontal cognitive centers.",
    lexicon: "سَوَّاهُ (sawwāhu): proportioned/fashioned him; نَفَخَ فِيهِ مِن رُّوحِهِ: breathed into him of His soul; السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ: hearing, sight, and cognitive hearts."
  },
  10: {
    bn: "আর তারা সংশয় প্রকাশ করে বলে: 'আমরা যখন মাটির গভীরে অণু-পরমাণুতে বিচ্ছিন্ন ও বিলীন হয়ে যাব (দ্বালালনা ফিল আরদ্বি - ḍalalnā fī l-arḍi), তখনও কি আমাদেরকে পুনরায় নতুন সৃষ্টিতে পুনরুজ্জীবিত করা হবে?' মূলত তারা তাদের প্রতিপালকের সাথে মহাজাগতিক সাক্ষাৎ ও জবাবদিহিতাকে সরাসরি অস্বীকার করে।",
    en: "And they skeptically object: 'When we have disintegrated and vanished into the atomic particles of the earth, will we truly be reconstituted into a new creation?' Rather, they are deliberate deniers of the ultimate encounter with their Sustainer.",
    core_bn: "ধূলিকণায় বিলীন হওয়ার পর পুনর্জন্ম নিয়ে বস্তুবাদী সংশয়",
    core_en: "Materialist skepticism questioning atomic reassembly and resurrection after physical decomposition",
    meta_bn: "শরীরের অণুগুলো মাটিতে মিশে গেলেও তথ্য সংরক্ষিত থাকে; আদি সৃষ্টিকর্তার পক্ষে সেই তথ্য থেকে নতুন দেহ গঠন অতি সহজ।",
    meta_en: "Physical atomic dispersion constitutes zero impediment to the informational reconstitution of conscious sapience.",
    lexicon: "ضَلَلْنَا فِي الْأَرْضِ: lost/disintegrated in the earth; خَلْقٍ جَدِيدٍ: a new creation; لِقَاءِ رَبِّهِمْ: meeting of their Lord."
  },
  12: {
    bn: "আর তুমি যদি দেখতে যখন চরম সত্যপ্রত্যাখ্যানকারী অপরাধীরা তাদের প্রতিপালকের সম্মুখে পরম গ্লানিতে মাথা নীচু করে দাঁড়াবে (নাকিসূ রু'ঊসিহিম - nākisū ru'ūsihim) এবং আকুল হয়ে বলবে: 'হে আমাদের প্রতিপালক! আমরা চাক্ষুষ প্রত্যক্ষ করলাম এবং স্পষ্ট শুনলাম; অতএব আমাদের আবার পার্থিব জীবনে ফিরিয়ে দিন, আমরা নিখাদ গঠনমূলক সৎকর্ম করব; নিশ্চয়ই আমরা এখন পরম দৃঢ় বিশ্বাসী!'",
    en: "If you could only witness when the habitual transgressors hang their heads in disgrace before their Sustainer, pleading: 'Our Sustainer! We have visually perceived and empirically heard; therefore return us to the world, that we may perform constructive righteous works; indeed, we are now entirely convinced!'",
    core_bn: "বিচারের মুখোমুখি অপরাধীদের বিলম্বিত উপলব্ধি ও বৃথা প্রার্থনা",
    core_en: "Belated sensory awakening and futile pleas of transgressors for historical reset",
    meta_bn: "বাস্তব সত্য যখন চোখের সামনে উপস্থিত হয়, তখন অস্বীকারকারীরা আর অস্বীকার করতে পারে না; কিন্তু সেই বিলম্বে আর কোনো সুযোগ থাকে না।",
    meta_en: "Confronting empirical metaphysical truth shatters denial, but retroactive rectification is thermodynamically impossible.",
    lexicon: "نَاكِسُو رُءُوسِهِمْ: hanging their heads; أَبْصَرْنَا وَسَمِعْنَا: we have seen and heard; مُوقِنُونَ: certain."
  },
  14: {
    bn: "অতএব তোমরা তোমাদের আজকের এই চূড়ান্ত দিবসের মহাসম্মুখীনতাকে বিস্মৃত হওয়ার কারণে শাস্তির স্বাদ গ্রহণ করো; নিশ্চয়ই আমরাও আজ তোমাদেরকে ফলভোগের জন্য পরিত্যাগ করেছি; এবং তোমরা বাস্তব জীবনে যা অনুশীলন করতে তার অমোঘ প্রতিফল হিসেবে চিরস্থায়ী শাস্তি আস্বাদন করো।",
    en: "Taste therefore the penalty for having neglected the inevitable encounter of this Day of yours; indeed, We have consigned you to your consequences; and taste the perpetual retribution for the destructive actions you used to practice.",
    core_bn: "জবাবদিহিতা ভুলে থাকার শাস্তি ও চিরন্তন কর্মফল",
    core_en: "Retributive abandonment for willfully neglecting accountability, harvesting perpetual consequences",
    meta_bn: "স্রষ্টার বিধানকে অবজ্ঞা করে জীবনযাপন করার অনিবার্য ফল হলো চূড়ান্ত বিচারের দিন নিঃসঙ্গ হয়ে পড়া।",
    meta_en: "Willful negligence of cosmic accountability results in structural abandonment to punitive systemic feedback.",
    lexicon: "نَسِيتُمْ: you forgot; نَسِينَاكُمْ: We have forgotten/left you; عَذَابَ الْخُلْدِ: punishment of eternity."
  },
  15: {
    bn: "আমাদের প্রামাণ্য নিদর্শনাবলীতে কেবল তারাই প্রকৃত আস্থা ও ঈমান রাখে, যাদেরকে এগুলোর মাধ্যমে স্মরণ করিয়ে দেওয়া হলে তারা বিনম্র শ্রদ্ধা ও আত্মসমর্পণে লুটিয়ে পড়ে (খাররূ সুজ্জাদান - kharrū sujjadan), এবং তাদের প্রতিপালকের প্রশংসার সাথে তাঁর পরম পবিত্রতা ঘোষণা করে, এবং তারা বিন্দুমাত্র অহংকার প্রদর্শন করে না।",
    en: "Only those place verified conviction in Our empirical signs who, when reminded by them, fall down in humble prostration and glorify the transcendent perfection of their Sustainer with boundless praise, and they harbor zero arrogance.",
    core_bn: "নিদর্শন স্মরণে সিজদায় বিনম্র সমর্পণ ও অহংকারহীনতা",
    core_en: "Spontaneous prostration, transcendent praise, and absolute elimination of ego upon encountering truth",
    meta_bn: "সত্যের মুখোমুখি হওয়া মাত্র বিনম্র হয়ে সত্যকে বরণ করে নেওয়া এবং অহংকার ঝেড়ে ফেলাই প্রকৃত বিশ্বাসীর পরিচয়।",
    meta_en: "Profound empirical truth immediately evokes deep somatic humility and intellectual transcendence.",
    lexicon: "خَرُّوا سُجَّدًا (kharrū sujjadan): fell down prostrating; سَبَّحُوا بِحَمْدِ رَبِّهِمْ: glorified with praise of Lord; لَا يَسْتَكْبِرُونَ: not arrogant."
  },
  17: {
    bn: "অতঃপর কোনো মানুষই কল্পনা করতে পারে না তাদের অতীব সৎকর্মশীলতার পুরস্কারস্বরূপ তাদের জন্য চক্ষু-শীতলকারী কী পরমানন্দময় স্বর্গীয় নেয়ামত সংগোপনে সঞ্চিত রাখা হয়েছে (কুররাতু আ'ইয়ুন - qurratu a'yun)!",
    en: "And no soul can fully conceive what serene comfort and ocular delight has been reserved in secret for them as an exact reward for the constructive deeds they practiced.",
    core_bn: "সৎকর্মের অচিন্ত্যনীয় গোপন স্বর্গীয় পুরস্কার",
    core_en: "Inconceivable sensory and spiritual bliss reserved secretly for verified righteous output",
    meta_bn: "মানুষের মস্তিষ্ক বর্তমান অভিজ্ঞতার বাইরে কোনো অনন্ত সুখ কল্পনা করতে পারে না; আখেরাতের জান্নাত মানুষের ধারণাতীত সুন্দর।",
    meta_en: "Transcendent paradise exceeds mortal cognitive imagination, reserved as proportional recompense for selfless virtue.",
    lexicon: "قُرَّةِ أَعْيُنٍ (qurrati a'yunin): delight/coolness of the eyes; جَزَاءً: reward; يَعْمَلُونَ: they used to do."
  },
  18: {
    bn: "তবে কি সত্যে আস্থাশীল বিশ্বস্ত ব্যক্তি সেই অবাধ্য প্রাকৃতিক বিধান লঙ্ঘনকারীর (ফাসিক্বান - fāsiqan) মতো হতে পারে? তারা কোনো অবস্থাতেই সমান বা সমতুল্য হতে পারে না (লা ইয়াস্তাবূন - lā yastawūn)।",
    en: "Is the one who possesses verified conviction comparable to the defiantly corrupt transgressor? They are by no means equal!",
    core_bn: "বিশ্বাসী ও পাপাচারীর মৌলিক অসমতা",
    core_en: "Categorical inequality between agents of constructive truth and systemic corrupters",
    meta_bn: "যে সৃষ্টিশীল ও সৎ এবং যে সমাজ ধ্বংসকারী পাপাচারী—উভয়ের মূল্যায়ন মহাবিশ্বের আদালতে কখনোই এক হতে পারে না।",
    meta_en: "Constitutional justice precludes moral equivalence between constructive builders and systemic destroyers.",
    lexicon: "مُؤْمِنًا (mu'minan): a believer; فَاسِقًا (fāsiqan): corrupt/transgressor; لَّا يَسْتَوُونَ: they are not equal."
  },
  21: {
    bn: "আর আমরা অবশ্যই তাদেরকে পরকালের সেই মহা চূড়ান্ত বিপর্যয়ের (আল-আযাবিল আকবার - al-'adhābi l-akbar) পূর্বেই পার্থিব জীবনে নিকটবর্তী লঘু সংকট ও শাস্তির (আল-আযাবিল আদনা - al-'adhābi l-adnā) স্বাদ আস্বাদন করাব, যেন তারা অনুতপ্ত হয়ে সঠিক পথে ফিরে আসে।",
    en: "And We will surely let them experience the immediate, lesser corrective adversities prior to the supreme cosmic retribution, so that they might awaken, reconsider, and return to balance.",
    core_bn: "মহা বিপর্যয়ের পূর্বে সতর্কতামূলক লঘু শাস্তির উদ্দেশ্য",
    core_en: "Lesser worldly adversities acting as pedagogical feedback prior to terminal cosmic collapse",
    meta_bn: "পার্থিব দুর্যোগ মানুষকে সতর্ক করার সাইরেন হিসেবে কাজ করে, যাতে সে চূড়ান্ত মহাপ্রলয়ের আগে নিজেকে সংশোধন করতে পারে।",
    meta_en: "Pre-terminal crises serve as negative feedback loops intended to divert civilizations from terminal collapse.",
    lexicon: "الْعَذَابِ الْأَدْنَىٰ (al-'adhābi l-adnā): the nearer/lesser punishment; الْعَذَابِ الْأَكْبَرِ: the greater punishment; يَرْجِعُونَ: return."
  },
  22: {
    bn: "আর তার চেয়ে বড় চরম অত্যাচারী আর কে হতে পারে, যাকে তার প্রতিপালকের অকাট্য নিদর্শনাবলী দিয়ে উপদেশ দেওয়ার পর সে তা থেকে ঔদ্ধত্যভরে মুখ ফিরিয়ে নেয় (আ'রাদ্বা 'আনহা - a'raḍa 'anhā)? নিশ্চয়ই আমরা এই সত্যপ্রত্যাখ্যানকারী অপরাধীদের বিরুদ্ধে কঠোর আইনানুগ প্রতিবিধান গ্রহণ করব।",
    en: "And who is more unjust than one who is reminded of the explicit empirical signs of his Sustainer, then turns away from them in arrogant disregard? Indeed, We will execute definitive retribution upon the chronic transgressors.",
    core_bn: "নিদর্শন জেনেও মুখ ফিরিয়ে নেওয়ার চেয়ে বড় অবিচার আর নেই",
    core_en: "Peak systemic injustice: willful repudiation of empirical truth after explicit cognitive reminder",
    meta_bn: "প্রমাণ পাওয়ার পরও জেনে-বুঝে সত্য প্রত্যাখ্যান করাই মানুষের সবচেয়ে বড় আত্মঘাতী অপরাধ।",
    meta_en: "Deliberate repudiation of verified evidence constitutes maximal ethical and epistemological bankruptcy.",
    lexicon: "أَظْلَمُ (aẓlamu): more unjust/oppressive; أَعْرَضَ عَنْهَا: turned away from it; مُنتَقِمُونَ: taking retribution."
  },
  23: {
    bn: "আর আমরা নিশ্চয়ই মূসাকে কিতাব প্রদান করেছিলাম, অতএব তুমি এই ঐতিহাসিক সত্য ও ঐশ্বরিক সংযোগের বিষয়ে বিন্দুমাত্র সংশয়ে পতিত হয়ো না (লা তাকুন ফী মিরইয়াহ - lā takun fī miryah); এবং আমরা সেই কিতাবকে বানী ইসরাঈলের জন্য নির্ভুল জীবনপথের নির্দেশক করেছিলাম।",
    en: "And We certainly gave Moses the Scripture, so entertain zero doubt concerning the reality of its transmission; and We established it as an authentic guidance for the Children of Israel.",
    core_bn: "মূসার কিতাবের সত্যতা ও সংশয়হীনতা",
    core_en: "Historical reality of Mosaic revelation and its role as foundational guidance",
    meta_bn: "ঐতিহাসিক নথিপত্রে তাওরাতের মূল শিক্ষা কুরআনের সত্যতা ও ধারাবাহিকতাকে দ্ব্যর্থহীনভাবে সমর্থন করে।",
    meta_en: "The historical lineage of Mosaic scripture affirms the seamless continuum of divine epistemological guidance.",
    lexicon: "آتَيْنَا مُوسَى الْكِتَابَ: We gave Moses the Book; مِرْيَةٍ (miryatin): doubt; هُدًى لِّبَنِي إِسْرَائِيلَ: guidance for Children of Israel."
  },
  24: {
    bn: "আর আমরা তাদের মধ্য থেকে দূরদর্শী নেতা ও পথপ্রদর্শক মনোনীত করেছিলাম (আইম্মাতান - a'immatan), যারা আমাদের নির্দেশ অনুযায়ী সমাজকে সঠিক পথে পরিচালিত করত—যতক্ষণ তারা দৃঢ় ধৈর্য ও অবিচল স্থৈর্য প্রদর্শন করেছিল এবং আমাদের নিদর্শনাবলীতে নিখাদ প্রত্যয় পোষণ করত (ইউক্বিনূন - yūqinūn)।",
    en: "And We appointed from among them enlightened leaders guiding by Our cosmic mandate when they demonstrated enduring resilience and maintained absolute empirical conviction in Our signs.",
    core_bn: "নেতৃত্বের দুই অবিচ্ছেদ্য স্তম্ভ: ধৈর্য ও গভীর প্রত্যয়",
    core_en: "Two indispensable pillars of enlightened leadership: enduring resilience and unshakable empirical certainty",
    meta_bn: "একটি সমাজকে নেতৃত্ব দেওয়ার শ্রেষ্ঠ যোগ্যতা হলো প্রতিকূলতায় ধৈর্য ধারণ (সবর) এবং সত্যের ওপর অটুট বিশ্বাস (ইয়াকিন)।",
    meta_en: "Leadership capacity is catalyzed by the synthesis of unyielding resilience and profound evidentiary conviction.",
    lexicon: "أَئِمَّةً (a'immatan): leaders/guides; يَهْدُونَ بِأَمْرِنَا: guide by Our command; صَبَرُوا: were patient; يُوقِنُونَ: had certainty."
  },
  25: {
    bn: "নিশ্চয়ই তোমার প্রতিপালক মহাপ্রলয় ও কিয়ামতের দিনে তাদের মধ্যকার যাবতীয় মতভেদ ও বিতর্কের চূড়ান্ত অকাট্য ফয়সালা করে দেবেন (ইয়াফসিলা বাইনাহুম - yafṣilu baynahum)।",
    en: "Indeed, your Sustainer will authoritatively arbitrate between them on the Day of Resurrection concerning all matters over which they used to dispute.",
    core_bn: "কিয়ামতের দিনে মতভেদের চূড়ান্ত নিষ্পত্তি",
    core_en: "Definitive cosmic arbitration resolving historical human controversies on the Day of Resurrection",
    meta_bn: "পার্থিব জগতের সব রাজনৈতিক ও ধর্মীয় বিতর্ক স্রষ্টার চূড়ান্ত আদালতে স্পষ্ট সত্য ও ন্যায়ের ভিত্তিতে মীমাংসা হবে।",
    meta_en: "All historical epistemic disagreements and sectarian distortions are definitively adjudicated at the ultimate checkpoint.",
    lexicon: "يَفْصِلُ بَيْنَهُمْ: arbitrates between them; يَوْمَ الْقِيَامَةِ: Day of Resurrection; يَخْتَلِفُونَ: they differ."
  },
  27: {
    bn: "তারা কি বৈজ্ঞানিক দৃষ্টিতে লক্ষ্য করে না যে, আমরা মেঘমালার মাধ্যমে মেঘজলকে শুষ্ক অনুর্বর তৃষ্ণার্ত ভূমির দিকে পরিচালিত করি (নাসূক্বুল মা-আ ইলাল আরদ্বিল জুরুয - nasūqu l-mā'a ilā l-arḍi l-juruz), অতঃপর তা দিয়ে এমন ফসলাদি উৎপাদন করি যা থেকে তাদের গবাদিপশু এবং তারা নিজেরা পুষ্টি গ্রহণ করে? তবুও কি তারা এর অসাধারণ জীবপ্রকৌশল অনুধাবন করে না?",
    en: "Have they not analytically observed how We direct the hydrological precipitation to parched, barren lands, bringing forth thereby agrarian crops from which their livestock and their own bodies consume nourishment? Will they not then perceive with insight?",
    core_bn: "বৃষ্টির মাধ্যমে শুষ্ক জমির পুনরুজ্জীবন ও খাদ্য উৎপাদন",
    core_en: "Hydrological transport to arid lands producing bio-diverse vegetation for livestock and human nutrition",
    meta_bn: "মেঘের সাহায্যে শত শত মাইল দূর থেকে পানি এনে অনুর্বর জমিতে শস্য ফলানো এক নিখুঁত মহাজাগতিক ও আবহাওয়াগত প্রকৌশল।",
    meta_en: "Planetary hydrological transport and agricultural biomass generation provide indisputable thermodynamic proofs of intelligent orchestration.",
    lexicon: "نَسُوقُ الْمَاءَ: We drive water; الْأَرْضِ الْجُرُزِ (al-arḍi l-juruzi): barren/parched land; زَرْعًا: vegetation/crops; يُبْصِرُونَ: see/perceive."
  },
  28: {
    bn: "আর তারা উপহাস করে বলে: 'তোমরা যদি তোমাদের দাবিতে সত্যবাদী হও, তবে বলো এই প্রতিশ্রুত চূড়ান্ত ফয়সালা ও বিজয়ের দিনটি (হাযাল ফাতহু - hādha l-fatḥu) কখন বাস্তবায়িত হবে?'",
    en: "And they cynically query: 'When will this decisive resolution and victory take place, if you are indeed truthful?'",
    core_bn: "বিজয়ের দিন নিয়ে অহংকারী প্রশ্ন",
    core_en: "Cynical demands for temporal coordinates of the decisive historical resolution",
    meta_bn: "সত্যের অবধারিত বিজয়কে উপহাস করা অহংকারী বিরোধীদের একটি অন্ধ অভ্যাস।",
    meta_en: "Dismissive curiosity regarding timelines ignores the mathematical certainty of approaching equilibrium.",
    lexicon: "مَتَىٰ هَٰذَا الْفَتْحُ: when is this victory/decision; صَادِقِينَ: truthful."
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
console.log(`Successfully updated ${count} ayahs in Surah 32.`);

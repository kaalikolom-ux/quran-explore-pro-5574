const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/36.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "ইয়া-সীন (Yā-Sīn); এগুলো ঐশ্বরিক জ্ঞানের সংকেতবাহী মৌলিক বর্ণমালা।",
    en: "Ya-Seen. Foundational cosmological symbols presaging profound scientific wisdom.",
    core_bn: "ঐশ্বরিক সংকেতের সূচনা",
    core_en: "Symbolic foundational herald preparing consciousness for cosmological revelations",
    meta_bn: "কুরআনের শুরুতে ব্যবহৃত বিচ্ছিন্ন বর্ণমালা মানুষের বোধশক্তিকে পরম স্রষ্টার প্রজ্ঞার প্রতি মনোযোগী করে।",
    meta_en: "Symbolic herald preparing the cognitive mind for foundational universal truths.",
    lexicon: "يس (yā-sīn): disconnected foundational symbolic letters."
  },
  3: {
    bn: "নিশ্চয়ই তুমি প্রেরিত বার্তাবাহক ও রাসূলদের অন্তর্ভুক্ত (লা-মিনাল মুরসালীন - la-mina l-mursalīn)।",
    en: "Indeed, you are authentically among the designated universal messengers.",
    core_bn: "রাসূল হিসেবে সত্যের নিশ্চিত স্বীকৃতি",
    core_en: "Unambiguous verification of prophetic mission within the chain of universal messengers",
    meta_bn: "মুহাম্মদ (সা.)-এর নবুওয়াত পূর্বাপর নবী-রাসূলদের ঐতিহাসিক ও বৈজ্ঞানিক ধারার অবিচ্ছেদ্য ধারাবাহিকতা।",
    meta_en: "The prophetic appointment constitutes a verified node in the historical continuum of divine telemetry.",
    lexicon: "لَمِنَ الْمُرْسَلِينَ: surely among the messengers."
  },
  4: {
    bn: "এক নিখুঁত, ভারসাম্যপূর্ণ ও সুস্পষ্ট সরল পথের ওপর প্রতিষ্ঠিত (আ'লা সিরাত্বিম মুসতাক্বীম - 'alā ṣirāṭim mustaqīm)।",
    en: "Firmly established upon an objective, mathematically balanced straight trajectory.",
    core_bn: "সরল ও ভারসাম্যপূর্ণ পথের নিশ্চয়তা",
    core_en: "Rooted upon an objectively calibrated straight trajectory of existential truth",
    meta_bn: "কুরআনের প্রদর্শিত জীবনপথ কোনো চরমপন্থা নয়, বরং এটি প্রকৃতি ও মহাবিশ্বের নিয়মের সাথে সম্পূর্ণ সংগতিপূর্ণ।",
    meta_en: "The straight path (sirat al-mustaqim) represents the trajectory of maximum thermodynamic and moral efficiency.",
    lexicon: "عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ: upon a straight/calibrated path."
  },
  8: {
    bn: "আমরা নিশ্চয়ই তাদের গলদেশে অহংকার ও একগুঁয়েমির লোহার বেড়ি (আগলালা - aghlālā) পরিয়ে দিয়েছি যা তাদের চিবুক পর্যন্ত ঠেকে গেছে, ফলে তাদের মাথা অনমনীয়ভাবে উদ্ধত ও খাড়া হয়ে রয়েছে (মুক্বমাহূন - muqmaḥūn)।",
    en: "Indeed, We have bound around their necks rigid ideological iron collars extending up to their chins, compelling their heads to remain rigidly stiffened in hubris.",
    core_bn: "অহংকারের অদৃশ্য বন্ধন ও মনস্তাত্ত্বিক অন্ধত্ব",
    core_en: "Psychological rigidity and cognitive lock-in caused by entrenched pride and ideological dogmatism",
    meta_bn: "অহংকার মানুষের মনস্তাত্ত্বিক নমনীয়তাকে ধ্বংস করে এবং সত্যের সামনে মাথা নত করার ক্ষমতা নষ্ট করে দেয়।",
    meta_en: "Dogmatic bias induces severe cognitive lock-in, rendering the agent structurally incapable of adapting to empirical feedback.",
    lexicon: "أَغْلَالًا (aghlālan): iron yokes/shackles; إِلَى الْأَذْقَانِ: up to the chins; مُّقْمَحُونَ (muqmaḥūn): heads forced upward."
  },
  9: {
    bn: "এবং আমরা তাদের সম্মুখে স্থাপন করেছি এক দুর্ভেদ্য প্রতিবন্ধক প্রাচীর (সাদ্দা - saddā) এবং তাদের পশ্চাতে এক দুর্ভেদ্য প্রাচীর; অতঃপর আমরা তাদের দৃষ্টিশক্তিকে সম্পূর্ণ আবৃত করে দিয়েছি, ফলে তারা সত্যের আলো প্রত্যক্ষ করতে পারে না (ফা-হুম লা ইউবসিরূন - fa-hum lā yubṣirūn)।",
    en: "And We have erected a cognitive barrier before them and a barrier behind them, and covered their perceptual faculties so that they cannot empirically perceive reality.",
    core_bn: "জ্ঞানগত বাধা ও উপলব্ধির বিলুপ্তি",
    core_en: "Cognitive compartmentalization and sensory occlusion preventing empirical reception of truth",
    meta_bn: "যখন কোনো ব্যক্তি ক্রমাগত সত্যকে অস্বীকার করতে থাকে, তখন তার মস্তিষ্কে এমন এক ফিল্টার তৈরি হয় যা সত্যের কোনো আলো ঢুকতে দেয় না।",
    meta_en: "Persistent confirmation bias builds epistemic walls before and behind, functionally blinding the analytical faculties.",
    lexicon: "سَدًّا (saddan): a barrier/wall; فَأَغْشَيْنَاهُمْ: so We veiled them; لَا يُبْصِرُونَ: they cannot see/perceive."
  },
  10: {
    bn: "আর তুমি তাদের যুক্তিনির্ভর সতর্ক করো কিংবা সতর্ক না করো—উভয়ই তাদের জন্য সমান; তারা কোনো অবস্থাতেই সত্যেVerified আস্থা স্থাপন করবে না (লা ইউ'মিনূন - lā yu'minūn)।",
    en: "And it is functionally identical to their closed minds whether you warn them or do not warn them; they will not attain verified conviction.",
    core_bn: "কঠোর একগুঁয়েমি ও সতর্কতার অকার্যকারিতা",
    core_en: "Epistemic saturation where external warnings fail to alter entrenched hostile attitudes",
    meta_bn: "যে ব্যক্তি পূর্বে থেকেই সত্য অস্বীকারের সিদ্ধান্ত নিয়ে রেখেছে, তাকে হাজারো প্রমাণ দিয়েও প্রভাবিত করা সম্ভব নয়।",
    meta_en: "Closed cognitive architectures reach a threshold where Bayesian priors cannot be shifted by empirical inputs.",
    lexicon: "سَوَاءٌ عَلَيْهِمْ: equal upon them; أَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ: whether you warn them or not; لَا يُؤْمِنُونَ: they will not believe."
  },
  12: {
    bn: "নিশ্চয়ই আমরাই মৃতকে পুনরুজ্জীবিত করি (নুহইইল মাওতা - nuḥyi l-mawtā), এবং আমরা নিখুঁতভাবে রেকর্ড করি তারা যা কিছু আগে পাঠিয়েছিল এবং তাদের পেছনে রেখে যাওয়া পদচিহ্ন ও কর্মের সুদূরপ্রসারী প্রভাব (আছারাহুম - āthārahum); আর প্রতিটি বিষয়কেই আমরা এক স্পষ্ট সংরক্ষিত তথ্য-ভাণ্ডারে সুবিন্যস্তভাবে সংরক্ষিত করেছি (ইমামিম মুবীন - imāmim mubīn)।",
    en: "Indeed, it is We who reanimate the dead, and We meticulously record the actions they forwarded and the downstream systemic footprints they left behind; and every single phenomenon We have dynamically enumerated in a manifest Information Ledger.",
    core_bn: "মৃতের পুনর্জীবন, কর্মের সুদূরপ্রসারী প্রভাব এবং চূড়ান্ত মহাজাগতিক তথ্যসংরক্ষণ",
    core_en: "Cosmic reanimation of biological death, tracking of downstream causal footprints, and all-inclusive universal information preservation",
    meta_bn: "মানুষের প্রতিটি কর্ম এবং সমাজে তার দীর্ঘমেয়াদী ইতিবাচক বা নেতিবাচক প্রভাব মহাবিশ্বের তথ্যের নিয়মে অবিনশ্বর ও নিখুঁতভাবে সংরক্ষিত থাকে।",
    meta_en: "The universe functions as an unalterable information storage matrix, logging both direct human emissions and their multi-generational ecological ripple effects.",
    lexicon: "نُحْيِي الْمَوْتَىٰ: We bring dead to life; آثَارَهُمْ (āthārahum): their traces/footprints/legacies; إِمَامٍ مُّبِينٍ (imāmim mubīn): a clear/manifest record/ledger."
  },
  13: {
    bn: "আর তুমি তাদের জন্য উদাহরণ হিসেবে পেশ করো সেই জনপদের অধিবাসীদের ঐতিহাসিক বিবরণ (আসহাবাল ক্বারইয়াহ - aṣḥāba l-qaryah), যখন তাদের কাছে সত্যের বার্তাবাহকগণ আগমন করেছিলেন।",
    en: "And present to them as a historical case study the inhabitants of the city, when the messengers arrived unto them.",
    core_bn: "ঐতিহাসিক জনপদের সত্যপ্রত্যাখ্যানের দৃষ্টান্ত",
    core_en: "Archetypal historical case study of an urban civilization rejecting empirical prophetic warnings",
    meta_bn: "ইতিহাস থেকে শিক্ষা গ্রহণ একটি বৈজ্ঞানিক পদ্ধতি; অতীতের উন্নত কিন্তু সত্যদ্রোহী নগরীগুলোর পতন ভবিষ্যতের জন্য সতর্কবার্তা।",
    meta_en: "Historical sociology reveals recurrent evolutionary dynamics of urban collapse triggered by moral decay.",
    lexicon: "أَصْحَابَ الْقَرْيَةِ (aṣḥāba l-qaryah): the companions/inhabitants of the town; الْمُرْسَلُونَ: the messengers."
  },
  14: {
    bn: "যখন আমরা তাদের নিকট প্রথমে দুজন বার্তাবাহক প্রেরণ করেছিলাম, কিন্তু তারা তাদের উভয়কে মিথ্যাবাদী আখ্যা দিল; অতঃপর আমরা তৃতীয় আরেকজন বার্তাবাহক দ্বারা সেই মিশনকে শক্তিশালী ও সংহত করলাম (ফা-'আয্যাযনা বিছা-লিছিন - fa-'azzaznā bi-thālith); ফলে তারা সমস্বরে বলল: 'নিশ্চয়ই আমরা তোমাদের প্রতি প্রেরিত রাসূল।'",
    en: "When We dispatched unto them two messengers, they repudiated them both as liars; so We reinforced and verified the mission with a third; whereupon they declared: 'Indeed, we are messengers dispatched unto you.'",
    core_bn: "দ্বৈত বার্তাবাহক ও তৃতীয় দ্বারা মিশনের শক্তি বৃদ্ধি",
    core_en: "Progressive epistemic verification of prophetic transmission through reinforced multi-agent validation",
    meta_bn: "যেকোনো জটিল বৈজ্ঞানিক ও বিচারিক সত্য প্রতিষ্ঠার জন্য একাধিক সাক্ষ্য ও প্রমাণ দ্বারা সত্যকে সুদৃঢ় করা একটি প্রতিষ্ঠিত নীতি।",
    meta_en: "Information redundancy and multi-channel verification enhance systemic signal credibility against adversarial noise.",
    lexicon: "أَرْسَلْنَا إِلَيْهِمُ اثْنَيْنِ: We sent to them two; فَعَزَّزْنَا بِثَالِثٍ: so We reinforced with a third."
  },
  16: {
    bn: "বার্তাবাহকগণ বললেন: 'আমাদের প্রতিপালক নিখুঁতভাবে জানেন যে, আমরা অবশ্যই তোমাদের প্রতি প্রেরিত সত্যের বার্তাবাহক (ইন্না ইলাইকুম লামুরসালূন - innā ilaykum la-mursalūn)।'",
    en: "The messengers replied: 'Our Sustainer fully knows that we are undeniably messengers dispatched unto you.'",
    core_bn: "ঐশ্বরিক সত্যের ওপর অটুট নির্ভরতা",
    core_en: "Unyielding epistemological certainty anchored in divine cosmic omniscience",
    meta_bn: "মানুষ সত্যকে অস্বীকার করলেও সত্যের নিজস্ব বাস্তব অস্তিত্ব নষ্ট হয় না, কারণ চূড়ান্ত সত্যের ভিত্তি স্বয়ং স্রষ্টার জ্ঞানে প্রোথিত।",
    meta_en: "Objective reality is independent of human consensus; truth is grounded in the supreme ontological Observer.",
    lexicon: "رَبُّنَا يَعْلَمُ: our Lord knows; لَمُرْسَلُونَ: surely messengers."
  },
  18: {
    bn: "জনপদবাসীরা বলল: 'আমরা তো তোমাদের আগমনকে চরম দুর্ভাগ্য ও অমঙ্গলের লক্ষণ মনে করছি (তাত্বাইয়্যারনা বিকুম - taṭayyarnā bikum); তোমরা যদি তোমাদের এই দাওয়াত থেকে নিবৃত্ত না হও, তবে আমরা অবশ্যই তোমাদের প্রস্তরাঘাতে হত্যা করব (লা-নারজুমান্নাকুম - la-narjumannakum), এবং আমাদের পক্ষ থেকে তোমাদের ওপর যন্ত্রণাদায়ক শাস্তি নেমে আসবে।'",
    en: "The townsfolk retaliated: 'We perceive a terrible omen in your presence; if you do not desist, we will definitively stone you to death, and a painful agony from us shall afflict you.'",
    core_bn: "কুসংস্কারমূলক অমঙ্গল দাবি ও হিংস্র হুমকি",
    core_en: "Superstitious scapegoating and violent reactionary threats against agents of cognitive reform",
    meta_bn: "অজ্ঞ সমাজ সংস্কারকদের আগমনকে দুর্যোগের কারণ বলে কুসংস্কারমূলক দোষারোপ করে এবং সহিংস দমনপীড়নের মাধ্যমে কণ্ঠ রোধ করতে চায়।",
    meta_en: "Cognitive dissonance drives irrational superstition and violent scapegoating against truth-bearers threatening the status quo.",
    lexicon: "تَطَيَّرْنَا بِكُمْ (taṭayyarnā bikum): we see an evil omen in you; لَنَرْجُمَنَّكُمْ: we will surely stone you."
  },
  19: {
    bn: "বার্তাবাহকগণ প্রত্যুত্তরে বললেন: 'তোমাদের এই অমঙ্গল ও দুর্ভাগ্যের কারণ তো তোমাদের নিজেদের মধ্যেই নিহিত (ত্বা'ই রুকুম মা'আকুম - ṭā'irukum ma'akum); তোমাদের কি গঠনমূলক উপদেশ ও সত্যের পথ স্মরণ করিয়ে দেওয়া হয়েছে বলেই তোমরা ক্ষিপ্ত হচ্ছো? বরং তোমরা হচ্ছো এক চরম সীমালঙ্ঘনকারী বিভ্রান্ত জাতি (ক্বাওমুম মুসরিফূন - qawmum musrifūn)।'",
    en: "The messengers responded: 'Your omen of ruin is intrinsic to your own pathological behavior; is it because you are constructively reminded? Rather, you are an unrestrained, transgressive people.'",
    core_bn: "দুর্ভাগ্যের উৎস মানুষের নিজস্ব কর্ম ও স্বভাব",
    core_en: "Locating causality of disaster within intrinsic societal corruption rather than external scapegoats",
    meta_bn: "মানুষের জীবনে দুর্যোগ বা অকল্যাণ কোনো অন্ধ অলৌকিক কুসংস্কার নয়, বরং তা মানুষের নিজস্ব অন্যায়, সীমালঙ্ঘন ও দুর্নীতির অনিবার্য পরিণতি।",
    meta_en: "Systemic distress is causally generated by an organism's own entropic transgressions, not by external ethical reminders.",
    lexicon: "طَائِرُكُم مَّعَكُمْ (ṭā'irukum ma'akum): your omen/fate is with yourselves; قَوْمٌ مُّسْرِفُونَ: a transgressive/wasteful people."
  },
  20: {
    bn: "এবং নগরের দূরতম প্রান্ত থেকে এক সচেতন ব্যক্তি ছুটে এসে আকুল কণ্ঠে বলল (জা'আ মিন আক্বসাল মাদীনাত - jā'a min aqṣa l-madīnah): 'হে আমার সম্প্রদায়! তোমরা এই সত্যের বার্তাবাহকদের আনুগত্য গ্রহণ করো (ইত্তাবি'উল মুরসালীন - ittabi'u l-mursalīn)।'",
    en: "And there arrived running from the farthest periphery of the metropolis a courageous man, urging: 'O my community! Follow these dedicated messengers!'",
    core_bn: "নগরের প্রান্ত থেকে সচেতন ব্যক্তির সাহসী আহ্বান",
    core_en: "Decisive intervention of a peripheral conscious citizen advocating rational acceptance of ethical guidance",
    meta_bn: "অনেক সময় সমাজের কেন্দ্রীয় ক্ষমতা বলয়ের বাইরে থাকা দূরদর্শী সাধারণ মানুষ সত্যকে দ্রুত উপলব্ধি করে এবং সত্যের পক্ষে সাহসের সাথে দাঁড়ায়।",
    meta_en: "Transformative moral leadership often originates from the decentralized sociopolitical periphery rather than entrenched central hubs.",
    lexicon: "أَقْصَى الْمَدِينَةِ (aqṣā l-madīnah): farthest end of the city; رَجُلٌ يَسْعَىٰ: a man running/hastening; اتَّبِعُوا الْمُرْسَلِينَ: follow the messengers."
  },
  21: {
    bn: "'তোমরা তাদের অনুসরণ করো যারা তোমাদের কাছে কোনো বৈষয়িক প্রতিদান বা মজুরি দাবি করে না (লা ইয়াস'আলুকুম আজরা - lā yas'alukum ajrā), এবং যারা নিজেরা সুস্পষ্ট সত্যের পথে পরিচালিত (মুহতাদূন - muhtadūn)।'",
    en: "'Follow those who demand zero material recompense from you, and who are themselves demonstrably guided upon verified truth.'",
    core_bn: "নিঃস্বার্থতা ও নির্ভুল পথনির্দেশনাই সত্য প্রচারের দ্বৈত লক্ষণ",
    core_en: "Dual verification metric of authentic guidance: zero financial rent-seeking and intrinsic moral integrity",
    meta_bn: "সত্য শিক্ষকের সবচেয়ে বড় বৈশিষ্ট্য হলো নিঃস্বার্থ মানবসেবা; সত্য প্রচারের বিনিময়ে বৈষয়িক স্বার্থ খোঁজা বিভ্রান্তির লক্ষণ।",
    meta_en: "Absence of transactional rent-seeking coupled with evidential coherence constitutes the foundational proof of authentic altruism.",
    lexicon: "لَّا يَسْأَلُكُمْ أَجْرًا: they ask you no payment/reward; مُّهْتَدُونَ (muhtadūn): rightly guided."
  },
  22: {
    bn: "'আর আমার কী হয়েছে যে আমি সেই মহান সত্তার ইবাদত ও আনুগত্য করব না যিনি আমাকে অস্তিত্বহীনতা থেকে সৃষ্টি করেছেন (ফা ত্বারানী - faṭaranī), এবং যাঁরই সান্নিধ্যে তোমাদের সকলকে ফিরিয়ে নেওয়া হবে (তুরাজা'ঊন - turja'ūn)?'",
    en: "'And what operational reason have I not to worship and align with Him who originated my existence from nothingness, and unto whom you shall all be returned?'",
    core_bn: "আদি স্রষ্টার প্রতি কৃতজ্ঞতা ও চূড়ান্ত প্রত্যাবর্তন",
    core_en: "Ontological rationale for aligning with the primordial Originator who engineered human existence and controls terminal destiny",
    meta_bn: "যিনি আমাকে জীবন ও অস্তিত্ব দিয়েছেন, তাঁর প্রতি কৃতজ্ঞ থাকা মানুষের সহজাত যুক্তিবোধ ও বিজ্ঞানের সবচেয়ে স্বাভাবিক দাবি।",
    meta_en: "Ontological grounding dictates rational devotion to the primordial Cause that brought sapient consciousness out of zero entropy.",
    lexicon: "فَطَرَنِي (faṭaranī): originated/created me; تُرْجَعُونَ: you will be returned."
  },
  24: {
    bn: "'যদি আমি তা করি, তবে আমি নিশ্চয়ই এক সুস্পষ্ট বিভ্রান্তি ও আত্মবিনাশী অন্ধকারের মধ্যে পতিত হব (লাফী দ্বালা-লিম মুবীন - la-fī ḍalālim mubīn)।'",
    en: "'Indeed, I would then be trapped in unequivocal and manifest systemic misguidance.'",
    core_bn: "সত্য ছেড়ে ভ্রান্তিকে গ্রহণ করার সুস্পষ্ট বিভ্রান্তি",
    core_en: "Aesthetic and epistemic catastrophe of trading foundational reality for superstitious illusions",
    meta_bn: "একমাত্র সত্য স্রষ্টাকে বাদ দিয়ে অন্যান্য দুর্বল শক্তির পেছনে ছোটা চরম অযৌক্তিক এবং আত্মঘাতী বিভ্রান্তি।",
    meta_en: "Abandoning foundational causality for proximate sub-systems constitutes clear epistemic failure and structural decay.",
    lexicon: "لَفِي ضَلَالٍ مُّبِينٍ: surely in manifest misguidance/error."
  },
  25: {
    bn: "'নিশ্চয়ই আমি তোমাদের পরম প্রতিপালকের প্রতি পূর্ণ আস্থা ও ঈমান স্থাপন করেছি (আমানতু বিরাব্বিকুম - āmantū bi-rabbikum); অতএব তোমরা আমার এই দ্ব্যর্থহীন ঘোষণা মনোযোগ দিয়ে শোনো (ফাসমা'ঊন - fasma'ūn)।'",
    en: "'Indeed, I have anchored my conviction in your universal Sustainer; therefore listen analytically to my testimony!'",
    core_bn: "সর্বসমক্ষে নির্ভীকভাবে সত্যের ঘোষণা",
    core_en: "Public, fearless proclamation of verified faith in the face of hostile social pressure",
    meta_bn: "প্রতিকূল সমাজের সামনে নির্ভীকভাবে নিজের বিশ্বাস ও ন্যায়ের পক্ষে অবস্থান নেওয়াই সত্যিকারের বীরত্ব।",
    meta_en: "Courageous public assertion of empirical truth despite existential threats marks the highest tier of individual agency.",
    lexicon: "آمَنتُ بِرَبِّكُمْ: I have believed in your Lord; فَاسْمَعُونِ: so listen to me."
  },
  27: {
    bn: "সে আনন্দভরে বলল: 'হায়! আমার সম্প্রদায় যদি বৈজ্ঞানিক দৃষ্টিতে অনুধাবন করতে পারত (ইয়ালাইতা ক্বাওমী ইয়া'লামূন - yā layta qawmī ya'lamūn),'",
    en: "He proclaimed in sublime serenity: 'Oh, if only my community possessed the cognitive insight to comprehend,'",
    core_bn: "পরকালের সত্য দর্শন ও সম্প্রদায়ের বোধোদয়ের আকুতি",
    core_en: "Altruistic compassion yearning for the cognitive awakening of an adversarial community",
    meta_bn: "সত্যের মহত্ত্ব চাক্ষুষ প্রত্যক্ষ করার পরও একজন আদর্শবান মানুষ নিজের হত্যাকারী সমাজের অজ্ঞতার জন্য দুঃখ প্রকাশ করে এবং তাদের বোধোদয় কামনা করে।",
    meta_en: "Peak ethical enlightenment harbors empathy even toward persecutors, wishing for their epistemological illumination.",
    lexicon: "يَا لَيْتَ قَوْمِي يَعْلَمُونَ: Oh would that my people knew."
  },
  28: {
    bn: "আর তার শহীদ হওয়ার পর তার সম্প্রদায়ের বিরুদ্ধে আমরা আকাশ থেকে কোনো ধ্বংসকারী সৈন্যবাহিনী অবতীর্ণ করিনি (মা আনযালনা 'আলা ক্বাওমিহী মিম বা'দিহী মিন জুন্দিম মিনাস সামা'ই - mā anzalnā 'alā qawmihī mim ba'dihī min jundim mina s-samā'), এবং সেরূপ বাহিনী প্রেরণের কোনো প্রয়োজনও ছিল না।",
    en: "And We did not dispatch down upon his community after his demise any military legions from the sky, nor was there any operational necessity for Us to send one.",
    core_bn: "ধ্বংসের জন্য কোনো আকাশীয় সৈন্যবাহিনীর প্রয়োজনহীনতা",
    core_en: "Effortless execution of cosmic retribution without requiring macroscopic celestial legions",
    meta_bn: "একটি অহংকারী সমাজকে ধ্বংস করার জন্য ঈশ্বরের কোনো জটিল সৈন্যবাহিনীর প্রয়োজন হয় না; প্রাকৃতিক একটি মাত্র নিয়মই তাদের বিলুপ্ত করার জন্য যথেষ্ট।",
    meta_en: "Natural systemic equilibrium operates effortlessly; terminal societal reset requires zero extraordinary external armies.",
    lexicon: "جُندٍ مِّنَ السَّمَاءِ (jundim mina s-samā'): army from the sky; مُنزِلِينَ: sending down."
  },
  29: {
    bn: "তা ছিল কেবল এক প্রচণ্ড ও তীব্র মহাজাগতিক বিস্ফোরণ বা শব্দতরঙ্গের আঘাত (সাইহাতাও ওয়াহিদা - ṣayḥataw wāḥidah), আর চোখের পলকে তারা সম্পূর্ণ নিভে যাওয়া ছাইয়ের মতো নিশ্চল ও প্রাণহীন হয়ে পড়ল (খামিদূন - khāmidūn)।",
    en: "It was nothing other than a single devastating acoustic blast of shockwave energy, and instantly they lay extinguished and inert like spent embers.",
    core_bn: "একক বিস্ফোরণ ও প্রাণশক্তির তাৎক্ষণিক নির্বাপণ",
    core_en: "Acoustic shockwave shock kinetic pulse resulting in instant thermodynamic and biological extinction",
    meta_bn: "উচ্চ শক্তির শব্দতরঙ্গ বা সিসমিক শকওয়েভ মানুষের ফুসফুস ও মস্তিষ্ককে এক নিমেষে বিকল করে প্রাণহীন করে দিতে পারে।",
    meta_en: "High-amplitude acoustic shockwave physics can instantaneously terminate cellular and neuromuscular dynamics, rendering living bodies completely inert.",
    lexicon: "صَيْحَةً وَاحِدَةً (ṣayḥatan wāḥidatan): a single blast/soundwave; خَامِدُونَ (khāmidūn): silent, extinguished, motionless."
  },
  30: {
    bn: "হায়! মানুষের জন্য কী গভীর আক্ষেপ ও অনুশোচনা (ইয়া হাসরাতান 'আলাল 'ইবাদ - yā ḥasratan 'ala l-'ibād)! তাদের কাছে যখনই কোনো বার্তাবাহক সত্যের আলোকবার্তা নিয়ে এসেছেন, তখনই তারা তাকে নিয়ে বিদ্রূপ ও উপহাস করেছে (কা-নূ বিহী ইয়াসতাহযি'ঊন - kānū bihī yastahzi'ūn)।",
    en: "Alas for humanity! Never does an enlightening messenger arrive unto them except that they habitually meet his message with cynicism and mockery.",
    core_bn: "মানুষের আত্মঘাতী উপহাস ও গভীর আক্ষেপ",
    core_en: "Tragic historical pathology of humanity reflexively ridiculing evolutionary moral pioneers",
    meta_bn: "নতুন বৈজ্ঞানিক ও নৈতিক সত্য প্রথমবার শুনলে অবিমৃশ্যকারী মানুষ উপহাস করে; সত্য বোঝার পর সেই বিদ্রূপ গভীর আফসোসে রূপান্তরিত হয়।",
    meta_en: "Human reactionary sociology consistently mocks disruptive ethical innovations before history vindicates them.",
    lexicon: "يَا حَسْرَةً عَلَى الْعِبَادِ (yā ḥasratan 'ala l-'ibād): what sorrow/lament for the servants; يَسْتَهْزِئُونَ: they mock/deride."
  },
  31: {
    bn: "তারা কি বৈজ্ঞানিক ও ঐতিহাসিক দৃষ্টিতে লক্ষ্য করে না যে, তাদের পূর্বে আমরা কত শত মানবসভ্যতাকে বিলুপ্ত করেছি, যারা আর কখনোই তাদের কাছে ফিরে আসবে না (আন্নাহুম ইলাইহিম লা ইয়ারজি'ঊন - annahum ilayhim lā yarji'ūn)?",
    en: "Have they not analytically observed how many prior human civilizations We extinguished before them, and that they will never return to them again?",
    core_bn: "বিলুপ্ত সভ্যতার অপ্রত্যাবর্তনযোগ্যতা",
    core_en: "Thermodynamic and historical irreversibility of extinct civilizational species",
    meta_bn: "ইতিহাসের রঙ্গমঞ্চ থেকে হারিয়ে যাওয়া কোনো প্রাচীন সাম্রাজ্য কখনোই আর পুনরুজ্জীবিত হয়ে ফিরে আসতে পারেনি।",
    meta_en: "The arrow of historical entropy is strictly non-recurrent; collapsed civilizations never reconstitute their original state.",
    lexicon: "أَهْلَكْنَا قَبْلَهُم مِّنَ الْقُرُونِ: We destroyed before them generations; لَا يَرْجِعُونَ: they do not return."
  },
  32: {
    bn: "এবং তাদের প্রত্যেককেই সমন্বিতভাবে একত্রিত করে আমাদের বিচার আদালতে উপস্থিত করা হবে (ওয়া ইন কুল্লুল লাম্মা জামী'উল লাদাইনা মুহদ্বারূন - wa-in kullul lammā jamī'ul ladaynā muḥḍarūn)।",
    en: "And every single aggregate among them shall be comprehensively assembled and remanded before Our cosmic tribunal.",
    core_bn: "মহাজাগতিক আদালতে নিখুঁত উপস্থিতি",
    core_en: "Total informational reconstitution and judicial assembly of all sapient agents before the cosmic court",
    meta_bn: "কাল ও স্থানের গর্ভে হারিয়ে যাওয়া প্রতিটি মানুষকে মহাজাগতিক বিচারের মুখোমুখি করার তথ্য সংরক্ষিত রয়েছে।",
    meta_en: "Conservation of existential identity mandates comprehensive reconstitution of all historical nodes at the terminal checkpoint.",
    lexicon: "جَمِيعٌ لَّدَيْنَا مُحْضَرُونَ: all brought/assembled before Us."
  },
  33: {
    bn: "আর তাদের জন্য এক সুস্পষ্ট বৈজ্ঞানিক নিদর্শন হলো এই শুষ্ক মৃত মাটি (আল-আরদ্বুল মাইতাহ - al-arḍu l-maytah); আমরা পানির সংস্পর্শে তাকে পুনরুজ্জীবিত করি এবং তা থেকে উৎপন্ন করি খাদ্যশস্য (হাব্বান - ḥabbā), যা থেকে তারা জীবনধারণের জন্য খাদ্য গ্রহণ করে।",
    en: "And a compelling empirical sign for them is the parched, lifeless earth: We revitalize it with hydrological precipitation and extract from it agrarian grain from which they consume nourishment.",
    core_bn: "শুষ্ক মাটির পুনরুজ্জীবন ও শস্য উৎপাদনের জীবপ্রকৌশল",
    core_en: "Hydrological reanimation of arid soils catalyzing agrarian grain photosynthesis for planetary sustenance",
    meta_bn: "শুষ্ক মাটিতে সুপ্ত থাকা বীজের পানির উপস্থিতিতে অঙ্কুরোদ্গম এবং কোটি কোটি মানুষের আহারের ব্যবস্থা করা এক নিখুঁত জৈব-রাসায়নিক অলৌকিকতা।",
    meta_en: "Hydration of dormant desiccated soil triggers biological mitosis and grain morphogenesis, proving resuscitation from state death.",
    lexicon: "الْأَرْضُ الْمَيْتَةُ (al-arḍu l-maytatu): the dead land; أَحْيَيْنَاهَا: We gave it life; حَبًّا (ḥabban): grain; يَأْكُلُونَ: they eat."
  },
  34: {
    bn: "এবং আমরা তাতে সৃষ্টি করেছি খেজুর ও আঙুরের সুবিন্যস্ত উদ্যানমালা (জান্নাতিন মিন নাখীলিও ওয়া আ'নাব - jannātin min nakhīliw wa-a'nāb), এবং তার বুক থেকে প্রবাহিত করেছি অসংখ্য পানির ঝরনা ও প্রস্রবণ (ওয়া ফাজ্জারনা ফীহা মিনাল 'উয়ূন - wa fajjarnā fīhā mina l-'uyūn)।",
    en: "And We engineered therein thriving agricultural orchards of date palms and grapevines, and caused freshwater artesian springs and subterranean aquifers to erupt within it.",
    core_bn: "খেজুর, আঙুর ও ভূগর্ভস্থ জলপ্রবাহের সুষম ব্যবস্থাপনা",
    core_en: "Hydrogeological emergence of aquifer springs sustaining high-yield horticulture of date palms and viticulture",
    meta_bn: "মরুভূমি ও অনুর্বর জমিতে ভূগর্ভস্থ পানির নিখুঁত চাপ ও ঝরনার মাধ্যমে খেজুর ও আঙুরের মতো পুষ্টিকর ফলজ বাগান গড়ে ওঠার ব্যবস্থাপনা অসাধারণ।",
    meta_en: "Artesian hydrogeology intersecting with optimal fruit agronomy demonstrates deliberate terrestrial geo-engineering.",
    lexicon: "جَنَّاتٍ مِّن نَّخِيلٍ وَأَعْنَابٍ: gardens of date palms and grapes; فَجَّرْنَا فِيهَا مِنَ الْعُيُونِ: We caused springs to gush forth."
  },
  35: {
    bn: "যাতে তারা তার উৎপাদিত সুস্বাদু ফলমূল ভক্ষণ করতে পারে—অথচ তাদের হাত এই ফলকে মৌলিকভাবে সৃষ্টি করেনি (ওয়া মা 'আমিলাতহু আইদীহিম - wa mā 'amilat-hu aydīhim); তবুও কি তারা এর অসাধারণ জীবপ্রযুক্তির প্রতি কৃতজ্ঞতা স্বীকার করবে না?",
    en: "So that they may consume of its bio-synthesized fruits—yet their hands did not originate this biological synthesis; will they not then express analytical gratitude?",
    core_bn: "ফলের জীব-সংশ্লেষণ এবং মানুষের কৃতজ্ঞতার দায়",
    core_en: "Nutrient biochemistry synthesized by autonomous natural mechanisms independent of direct human engineering",
    meta_bn: "মানুষ কেবল বীজ বপন করে এবং পানি দেয়; কিন্তু মাটির খনিজ ও সূর্যালোক মিলিয়ে জটিল শর্করা ও ভিটামিন তৈরি করার কারখানা স্বয়ং প্রকৃতিই পরিচালনা করে।",
    meta_en: "Photosynthetic biosynthesis and sugar-metabolite cascades operate autonomously; human labor merely harvests pre-existing metabolic architecture.",
    lexicon: "ثَمَرِهِ (thamarihi): its fruit; وَمَا عَمِلَتْهُ أَيْدِيهِمْ: which their hands did not make/produce; أَفَلَا يَشْكُرُونَ: will they not then give thanks?"
  },
  36: {
    bn: "পরম পবিত্র ও মহিমান্বিত সেই সত্তা, যিনি উদ্ভিদের উৎপাদন, মানুষের নিজস্ব প্রজনন এবং এমন সব অজানা সৃষ্টিজগত যা তারা এখনো জানে না—সবকিছুর মধ্যেই জোড়ায় জোড়ায় বিপরীতধর্মী পরিপূরক যুগ্ম সৃষ্টি করেছেন (খালাক্বাল আযওয়াজা কুল্লাহা - khalaqa l-azwāja kullahā)।",
    en: "Transcendent in glory is He who engineered pairs and dualities across all categories: from what the earth sprouts of botanical flora, from humanity's own biological reproductive genomes, and from quantum and cosmic dimensions of which they possess zero current awareness!",
    core_bn: "উদ্ভিদ, মানুষ এবং অদেখা মহাজাগতিক ক্ষেত্রে সর্বজনীন জোড়া বা দ্বৈততার বিজ্ঞান",
    core_en: "Universal cosmic law of complementary duality: botanical sexual dimorphism, genetic polarity, and unobserved particle-antiparticle symmetry",
    meta_bn: "কুরআনের এই আয়াতটি বৈজ্ঞানিক দিক থেকে বিস্ময়কর; এটি শুধু উদ্ভিদ ও মানুষের লিঙ্গভেদ নয়, বরং পদার্থবিদ্যার কণা-প্রতিকণা (Matter-Antimatter), ধনাত্মক-ঋণাত্মক চার্জ এবং মহাবিশ্বের প্রতিটি দ্বৈততার মূল সূত্রের প্রতি নির্দেশ করে।",
    meta_en: "Binary complementarity governs reality at every scale: from plant dioecy and diploid genetics to subatomic matter-antimatter symmetries and polar forces.",
    lexicon: "سُبْحَانَ الَّذِي خَلَقَ الْأَزْوَاجَ كُلَّهَا: glorified is He who created all pairs; مِمَّا تُنبِتُ الْأَرْضُ: from what earth produces; مِمَّا لَا يَعْلَمُونَ: from what they do not know."
  },
  37: {
    bn: "আর তাদের জন্য এক অকাট্য মহাজাগতিক নিদর্শন হলো রাত্রি (আল-লাইল - al-layl); আমরা তা থেকে সৌর আলোকদীপ্ত দিনের চাদর অপসারিত করি (নাসলাখু মিনহুন নাহার - naslakhu minhu n-nahār), আর তখনই তারা ঘন অন্ধকারের মধ্যে নিমজ্জিত হয়ে পড়ে (ফা-ইযা হুম মুজ়লিমূন - fa-idhā hum muẓlimūn)।",
    en: "And an undeniable astronomical sign for them is the diurnal night: We peel away from it the radiant daytime electromagnetic envelope, whereupon they are instantly enveloped in orbital darkness.",
    core_bn: "রাত-দিনের মহাজাগতিক আবর্তন ও আলোর চাদর উন্মোচন",
    core_en: "Astronomical orbital mechanics peeling away the photic daytime atmosphere to reveal underlying space darkness",
    meta_bn: "মহাকাশ মূলত চির অন্ধকার; পৃথিবীর আবর্তনের ফলে সূর্যের আলোর স্তূপ উন্মোচিত হয়ে বায়ুমণ্ডলে দিনের আলো বিচ্ছুরিত হয় এবং তা সরে গেলেই মূল অন্ধকার উন্মুক্ত হয়। 'নাসলাখু' (ছাল ছাড়ানো) শব্দটি আলোর এই স্তর অপসারণের নিখুঁত রূপক।",
    meta_en: "The planetary diurnal transition operates as a mechanical peeling of atmospheric daylight scattering, revealing the perpetual photonic cold and darkness of deep space.",
    lexicon: "نَسْلَخُ مِنْهُ النَّهَارَ (naslakhu minhu n-nahār): We peel/strip away from it the day; مُظْلِمُونَ (muẓlimūn): plunged into darkness."
  },
  41: {
    bn: "আর তাদের জন্য আরেক বিস্ময়কর ঐতিহাসিক ও প্রযুক্তিগত নিদর্শন হলো এই যে, আমরা তাদের আদি মানব-বংশধরদের পরিপূর্ণ বোঝাইকৃত জলযানে করে মহাসমুদ্রে পরিবহন করেছিলাম (হামালনা যুররিয়্যাতাহুম ফিল ফুলকিল মাশহূন - ḥamalnā dhurriyyatahum fī l-fulki l-mash-ḥūn)।",
    en: "And a profound naval-historical sign for them is that We carried their ancestral genetic lineage across oceanic surges in the fully laden Ark.",
    core_bn: "বোঝাইকৃত জাহাজে মানববংশের মহাজাগতিক সংরক্ষণ",
    core_en: "Naval engineering and historical preservation of the ancestral genetic payload across cataclysmic floods within a fully laden vessel",
    meta_bn: "নূহ (আঃ)-এর নৌকায় মানবজাতি ও অন্যান্য জীবের জিনগত ধারা রক্ষা পাওয়া মানব ইতিহাসের এক যুগান্তকারী নৌপ্রকৌশল ও বেঁচে থাকার অধ্যায়।",
    meta_en: "Hydrodynamic displacement and naval architecture preserved human and biodiversity genetic payloads during macro-geological inundations.",
    lexicon: "حَمَلْنَا ذُرِّيَّتَهُمْ: We carried their offspring/lineage; الْفُلْكِ الْمَشْحُونِ (al-fulki l-mash-ḥūn): the fully laden ship/ark."
  },
  42: {
    bn: "এবং আমরা তাদের জন্য সেই আদি জাহাজের অনুকরণে এমন বহু অত্যাধুনিক পরিবহন মাধ্যম সৃষ্টি করেছি যার ওপর তারা চড়ে ভ্রমণ করে (ওয়া খালাক্বনা লাহুম মিম মিছলিহী মা ইয়ারকাবূন - wa khalaqnā lahum mim mithlihī mā yarkabūn)।",
    en: "And We engineered for them across technological history comparable modes of transportation upon which they embark and ride.",
    core_bn: "নৌ-জাহাজের সাদৃশ্যে আধুনিক পরিবহন মাধ্যমের বিকাশ",
    core_en: "Technological synthesis of diverse terrestrial, maritime, and aerospace transportation modalities derived from baseline transport principles",
    meta_bn: "নৌকা ও জাহাজের প্লবতা ও গতিবিদ্যার সূত্রই পরবর্তীতে আধুনিক ট্রেন, উড়োজাহাজ ও মহাকাশযানের মতো উন্নত যানবাহনের ভিত্তি গড়ে দিয়েছে।",
    meta_en: "Evolution of mechanical transit—from nautical hulls to aerospace and rail technologies—scales from foundational hydrodynamic and aerodynamic principles.",
    lexicon: "مِن مِّثْلِهِ (mim mithlihi): of its likeness/similar to it; يَرْكَبُونَ (yarkabūn): they ride/embark."
  },
  43: {
    bn: "আর আমরা যদি ইচ্ছা করতাম, তবে তাদের উত্তাল তরঙ্গে নিমজ্জিত করে দিতে পারতাম (নুগরিক্বহুম - nughriqhum); তখন তাদের কোনো আর্তচিৎকার শোনার মতো উদ্ধারকারী থাকত না (ফালা সারীখা লাহুম - falā ṣarīkha lahum) এবং তাদের কোনোভাবেই রক্ষা করা হতো না (ওয়ালা হুম ইউনক্বাযূন - wa-lā hum yunqadhūn)।",
    en: "And if We so willed, We could drown them in turbulent fluid dynamics; then there would be zero answering responder to their distress signal, nor could they be rescued from catastrophe.",
    core_bn: "পানির প্লবতা লোপ ও নিমজ্জনের প্রাকৃতিক ঝুঁকি",
    core_en: "Hydrodynamic vulnerability to fluid instability and drowning without rescue telemetry",
    meta_bn: "মানুষের যত বড় জাহাজই হোক না কেন, সাগরের প্রলয়ঙ্করী তুফানের সামনে প্রাকৃতিক ভারসাম্য হারিয়ে এক মুহূর্তে তলিয়ে যেতে পারে।",
    meta_en: "Maritime navigation remains permanently bounded by fluid dynamic chaos; suspension of buoyancy vectors guarantees immediate hydrostatic demise.",
    lexicon: "نُغْرِقْهُمْ (nughriqhum): We drown them; فَلَا صَرِيخَ لَهُمْ: no rescuer/screamer for them; يُنقَذُونَ: they are rescued."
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
console.log(`Successfully updated ${count} ayahs in Surah 36 (Part 1).`);

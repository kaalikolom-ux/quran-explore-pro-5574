const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/41.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "হা-মীম (Ḥā-Mīm); এগুলো পরম প্রজ্ঞাময় ঐশ্বরিক কোডের মৌলিক সংকেতবাহী বর্ণমালা।",
    en: "Ha-Meem. Disconnected foundational symbols of divine cosmic code.",
    core_bn: "ঐশ্বরিক সংকেতের সূচনা",
    core_en: "Symbolic foundational letters presaging cosmological revelation",
    meta_bn: "কুরআনের শুরুতে ব্যবহৃত বর্ণমালা মানব মস্তিষ্ককে গভীর মহাজাগতিক সত্যের প্রতি নিবিষ্ট ও মনোযোগী করে।",
    meta_en: "Algorithmic herald preparing the conscious mind for profound cosmological insights.",
    lexicon: "حم (ḥā-mīm): foundational symbolic letters."
  },
  2: {
    bn: "এ এক প্রামাণ্য মহাগ্রন্থের অবতরণ ও তথ্য-প্রেরণ (তানযীল - tanzīl)—পরম অনুগ্রহশীল (আর-রাহমান - ar-raḥmān) ও পরম করুণাময় সত্তার (আর-রাহীম - ar-raḥīm) পক্ষ থেকে।",
    en: "A structured transmission descending directly from the Source of Universal Grace, the Boundlessly Merciful.",
    core_bn: "পরম করুণাময় সত্তার পক্ষ থেকে ঐশী অবতরণ",
    core_en: "Structured transmission originating from the Source of Universal Grace and Mercy",
    meta_bn: "কুরআন কোনো মানুষের মনগড়া রচনা নয়, বরং সমগ্র সৃষ্টিজগতের পরম স্রষ্টার পক্ষ থেকে প্রেরিত সুসংহত জীবনবিধান।",
    meta_en: "The divine code is an objective transmission from the ultimate Source of universal reality.",
    lexicon: "تَنزِيلٌ (tanzīl): revelation/transmission; الرَّحْمَٰنِ الرَّحِيمِ: the Most Gracious, Most Merciful."
  },
  3: {
    bn: "এ এক অতুলনীয় কিতাব, যার প্রতিটি আয়াতকে সুস্পষ্ট বৈজ্ঞানিক বিশ্লেষণে বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে (ফুস্সিলাত আয়াাতুহু - fuṣṣilat āyātuh)—এক সুস্পষ্ট ও বিশুদ্ধ আরবি ভাষার কুরআন হিসেবে (ক্বুর'আনান 'আরাবিয়্যা - qur'ānan 'arabiyyā), সেই মানবসমাজের জন্য যারা জ্ঞান ও গবেষণার অধিকারী (লিক্বাওমিইঁ ইয়া'লামূন - li-qawmiy ya'lamūn)।",
    en: "A Scripture whose verses are expounded and calibrated in meticulous analytical detail—an articulate Arabic Quran tailored specifically for a people of empirical knowledge and scientific insight.",
    core_bn: "বিস্তারিত বৈজ্ঞানিক ব্যাখ্যা সংবলিত আরবি কুরআন",
    core_en: "Systematically expounded verses in an articulate Arabic codex for a society grounded in scientific comprehension",
    meta_bn: "কুরআনের আয়াতগুলো শুধু পাঠের জন্য নয়, বরং গভীর গবেষণা ও যুক্তিবাদী বিজ্ঞানের আলোকেই কেবল এর তাৎপর্য পুরোপুরি উন্মোচিত হয়।",
    meta_en: "Epistemological rigor: the codex is structurally configured with detailed explanatory granularity for scientific minds.",
    lexicon: "كِتَابٌ فُصِّلَتْ آيَاتُهُ (fuṣṣilat āyātuh): a Book whose verses are expounded/differentiated in detail; لِقَوْمٍ يَعْلَمُونَ: for a people who know."
  },
  4: {
    bn: "যা সত্যান্বেষীদের জন্য আশার সুসংবাদদাতা (বাশীরা - bashīrā) এবং পথভ্রষ্টদের জন্য বাস্তব পরিণতির সুস্পষ্ট সতর্ককারী (নাযী্রা - nadhīrā); কিন্তু তাদের অধিকাংশ মানুষই অহংকারভরে সত্য থেকে মুখ ফিরিয়ে নেয় (ফা-আ'রাদ্বা আকছারুহুম - fa-a'raḍa aktharuhum), ফলে তারা সত্যের আহ্বান কানেই তোলে না (ফাহুম লা ইয়াসমা'ঊন - fa-hum lā yasma'ūn)।",
    en: "Serving as a herald of positive potential and an articulate warner; yet the vast majority of them turn away in cognitive denial, so they listen not with comprehension.",
    core_bn: "সুসংবাদ ও সতর্কবার্তা সত্ত্বেও অধিকাংশের বধিরতা",
    core_en: "Dual heraldic and cautionary transmission rejected by closed minds unwilling to process sensory inputs",
    meta_bn: "মানুষ যখন পূর্বধারণার অন্ধ শিকলে বন্দি থাকে, তখন সে সত্যের যুক্তিনির্ভর বক্তব্য শুনতে বা বুঝতে সম্পূর্ণ অস্বীকার করে।",
    meta_en: "Sensory filtering: cognitive dissonance induces functional auditory deafness to dissonant empirical signals.",
    lexicon: "بَشِيرًا وَنَذِيرًا: a herald of good tidings and a warner; فَأَعْرَضَ أَكْثَرُهُمْ: so most of them turned away; لَا يَسْمَعُونَ: they do not hear."
  },
  5: {
    bn: "এবং তারা উদ্ধতভাবে বলে: 'তুমি আমাদের যার দিকে আহ্বান করছো, তা থেকে আমাদের অন্তর দুর্ভেদ্য আবরণে ঢাকা (কুলূবুনা ফী আকিন্নাহ - qulūbunā fī akinnah), এবং আমাদের কর্ণকুহরে রয়েছে গভীর বধিরতার প্রতিবন্ধকতা (ওয়া ফী আযানিনা ওয়াক্বর - wa fī ādhāninā waqr), আর আমাদের ও তোমার মাঝে রয়েছে এক দুর্লঙ্ঘ্য প্রাচীর (হিজাব - ḥijāb); অতএব তুমি তোমার নিজস্ব কর্মপদ্ধতিতে লেগে থাকো, আর আমরাও আমাদের নিজস্ব পথে কাজ করে যাবো (ফা'মাল ইন্নানা 'আমিলূন - fa'mal innana 'āmilūn)!'",
    en: "And they defiantly retort: 'Our hearts are encased within dense cognitive barriers from that whereto you invite us, and within our ears is heavy acoustic occlusion, and between us and you is an impassable veil; therefore execute your operational agenda, while we execute ours!'",
    core_bn: "হৃদয়ের আবরণ, কানের বধিরতা ও মনস্তাত্ত্বিক প্রাচীর",
    core_en: "Triple sensory-cognitive lock-in: encased hearts, acoustic obstruction, and an impenetrable veil of dogmatic bias",
    meta_bn: "সত্যের মুখোমুখি হয়ে বিরোধীরা নিজেদের মনস্তাত্ত্বিক দুর্ভেদ্যতা ও গোঁড়ামিকে গর্বের বিষয় মনে করে আত্মতুষ্টিতে ভোগে।",
    meta_en: "Tri-layer cognitive defense matrix: ideological bias encases analytical processing, occludes auditory input, and enforces radical operational separation.",
    lexicon: "فِي أَكِنَّةٍ (fī akinnatin): under covers/veils; فِي آذَانِنَا وَقْرٌ (waqr): in our ears is deafness/heaviness; حِجَابٌ (ḥijāb): a barrier/screen."
  },
  7: {
    bn: "যারা সমাজে বাধ্যতামূলক অর্থনৈতিক ভারসাম্য ও যাকাত প্রদান করে না (লা ইউ'তূনায যাকাহ - lā yu'tūna z-zakāh), এবং যারা স্বয়ং আখেরাতের জবাবদিহিতাকে সরাসরি অস্বীকার করে (হুম বিল-আখিরাতি কাফিরূন - hum bi-l-ākhirati kāfirūn)।",
    en: "Those who refuse to institutionalize socioeconomic purification and wealth circulation (Zakah), and who enact deliberate cognitive denial of the Hereafter.",
    core_bn: "অর্থনৈতিক ভারসাম্যহীনতা ও পরকাল অস্বীকার",
    core_en: "Refusal to execute institutionalized socioeconomic wealth redistribution (Zakah) coupled with systemic denial of cosmic accountability",
    meta_bn: "সম্পদ কুক্ষিগত করে রাখা এবং পরকালের জবাবদিহিতা অস্বীকার করা একে অপরের পরিপূরক সামাজিক ও আত্মিক ব্যাধি।",
    meta_en: "Socioeconomic hoarding without wealth circulation (Zakah) correlates mathematically with the breakdown of ethical horizon and denial of terminal equilibrium.",
    lexicon: "لَا يُؤْتُونَ الزَّكَاةَ: they do not give the zakah; بِالْآخِرَةِ كَافِرُونَ: disbelievers in the Hereafter."
  },
  8: {
    bn: "নিশ্চয়ই যারা সত্যেVerified আস্থা স্থাপন করেছে এবং গঠনমূলক সৎকর্ম সম্পাদন করেছে (আমানূ ওয়া 'আমিলুস সালিহাত - āmanū wa 'amilu ṣ-ṣāliḥāt), তাদের জন্য রয়েছে এক নিরবচ্ছিন্ন ও চিরন্তন মহাপ্রতিদান (আজরুন গাইরু মামনূন - ajrun ghayru mamnūn)।",
    en: "Indeed, those who attain verified conviction and engineer constructive righteous deeds will enjoy an uninterrupted, non-depleting dividend.",
    core_bn: "সৎকর্মশীলদের জন্য নিরবচ্ছিন্ন ও অফুরন্ত প্রতিদান",
    core_en: "Infinite, non-depleting reward stream permanently remunerating verified conviction and constructive output",
    meta_bn: "সৎকর্মের ফলাফল কোনো সাময়িক বা সীমিত বিষয় নয়; মহাবিশ্বের নৈতিক সমীকরণে তা একটি অনন্ত ও অবিচ্ছিন্ন পুরস্কারে রূপ নেয়।",
    meta_en: "Non-depleting thermodynamic dividend (ajrun ghayru mamnun) represents perpetual equilibrium reserved for constructive moral entropy reduction.",
    lexicon: "عَمِلُوا الصَّالِحَاتِ: worked righteousness; أَجْرٌ غَيْرُ مَمْنُونٍ (ajrun ghayru mamnūn): an uninterrupted/unfailing reward."
  },
  9: {
    bn: "তুমি জিজ্ঞাসা করো: 'তোমরা কি সত্যি সত্যিই সেই মহান সত্তাকে অস্বীকার করছো যিনি এই সমগ্র পৃথিবীকে দুই সুনির্দিষ্ট মহাজাগতিক বা ভূতাত্ত্বিক পর্যায়ে সৃষ্টি করেছেন (খালাক্বাল আরদ্বা ফী ইয়াওমাইন - khalaqa l-arḍa fī yawmayn), এবং তোমরা তাঁর সাথে অন্যান্যদের সমকক্ষ বানাচ্ছো? তিনিই তো সমগ্র সৃষ্টিজগতের পরম প্রতিপালক (রাব্বুল 'আলামীন - rabbu l-'ālamīn)।'",
    en: "Demand: 'Do you truly enact cognitive denial of Him who synthesized the terrestrial earth across two calibrated cosmic epochs, while you fabricate rival entities beside Him? That is the Sustainer of all the cosmos!'",
    core_bn: "দুই ভূতাত্ত্বিক যুগে পৃথিবীর সৃষ্টি ও সমকক্ষ বানানোর অযৌক্তিকতা",
    core_en: "Geological and planetary synthesis of Earth across two foundational cosmic epochs, indicting the absurdity of polytheistic rivals",
    meta_bn: "গ্রহের প্রাথমিক ঘনীভবন ও পৃষ্ঠের কঠিন ভূত্বক গঠন ভূতাত্ত্বিক দুটি প্রধান যুগে সম্পন্ন হয়েছিল; এ এক বিস্ময়কর সৃষ্টিতত্ত্ব।",
    meta_en: "Planetary accretion and planetary core-crust geochronology unfolded through two macro-cosmic developmental epochs (yawmayn).",
    lexicon: "خَلَقَ الْأَرْضَ فِي يَوْمَيْنِ: created the earth in two epochs/days; أَندَادًا (andādan): equals/rivals; رَبُّ الْعَالَمِينَ: Sustainer of the worlds."
  },
  10: {
    bn: "এবং তিনি পৃথিবীর উপরিভাগে স্থাপন করেছেন সুদৃঢ় ও স্থিতিশীল পর্বতমালা (রাওয়াসিয়া মিন ফাওক্বিহা - rawāsiya min fawqihā), এবং তাতে রেখেছেন অফুরন্ত প্রাচুর্য ও বরকত (বারাকা ফীহা - bāraka fīhā), এবং তার অভ্যন্তরে সকল যাচনাকারী ও জীবের প্রয়োজনীয় টেকসই পুষ্টি ও খাদ্যসামগ্রী সুষমভাবে পরিমাপ ও বণ্টন করেছেন (ক্বাদ্দারা ফীহা আক্বওয়াতাহা - qaddara fīhā aqwātahā)—চারটি সুনির্দিষ্ট ভূতাত্ত্বিক ও পরিবেশগত যুগে (ফী আরবা'আতি আইয়্যাম - fī arba'ati ayyām), যা সকল অনুসন্ধানকারীর জন্য সমানভাবে উন্মুক্ত।",
    en: "And He anchored upon its upper crust firmly rooted tectonic mountain ranges, endowed it with immense biological blessings, and calibrated within it the sustained nourishment and carrying capacity for all dependent organisms—across four comprehensive geological and ecological epochs, equitable for all who seek sustenance.",
    core_bn: "টেকটনিক পর্বতমালা, খাদ্যসামগ্রীর বণ্টন ও চার যুগে পৃথিবীর ভারসাম্য",
    core_en: "Orogenic tectonic stabilization via mountain massifs and precise thermodynamic calibration of planetary biosphere carrying capacity across four geological epochs",
    meta_bn: "পৃথিবীর চারটি ভূতাত্ত্বিক যুগ (Precambrian, Paleozoic, Mesozoic, Cenozoic)-এ কীভাবে পাহাড় সৃষ্টি হয়েছে এবং মাটির খনিজ ও বায়োস্ফিয়ার মানবসহ সকল জীবের খাদ্যের ভিত্তি গড়েছে—কুরআনের এই বিবরণ ভূতত্ত্ব ও জীববিজ্ঞানের সাথে পুরোপুরি সংগতিপূর্ণ।",
    meta_en: "Orogenic crustal stabilization and biogeochemical nutrient calibration (aqwat) across four macro-geological eras established optimal ecological carrying capacity.",
    lexicon: "رَوَاسِيَ مِن فَوْقِهَا (rawāsiya min fawqihā): firm mountains from above it; قَدَّرَ فِيهَا أَقْوَاتَهَا (qaddara fīhā aqwātahā): determined/measured therein its nourishment; أَرْبَعَةِ أَيَّامٍ: four epochs/eras."
  },
  13: {
    bn: "অতএব তারা যদি তবুও মুখ ফিরিয়ে নেয়, তবে তুমি তাদের সতর্ক করে বলে দাও: 'আমি তোমাদের এমন এক আকস্মিক ও প্রলয়ঙ্কর মহাবিস্ফোরণের শাস্তি সম্পর্কে সতর্ক করছি (সা'ইক্বাহ - ṣā'iqah), যা অতীতে ধ্বংসপ্রাপ্ত 'আদ ও ছামূদ জাতির ওপর আপতিত বজ্রাঘাতের সমতুল্য!'",
    en: "So if they turn away in persistent obstinacy, say: 'I warn you of an abrupt, catastrophic thunderous shockwave like the devastating kinetic blast that struck 'Ad and Thamud!'",
    core_bn: "'আদ ও ছামূদের বজ্রাঘাতের মতো মহা শাস্তির হুঁশিয়ারি",
    core_en: "Direct warning of high-energy acoustic or kinetic shockwave collapse matching the archetypal devastation of 'Ad and Thamud",
    meta_bn: "প্রাকৃতিক বিপর্যয়ের বজ্রাঘাত ও সিসমিক শকওয়েভ অহংকারী সভ্যতার প্রযুক্তিগত ভিত্তি নিমেষে গুঁড়িয়ে দেয়।",
    meta_en: "High-energy electrical or atmospheric acoustic shockwaves (Sa'iqah) represent lethal planetary kinetic releases capable of obliterating urban centers.",
    lexicon: "صَاعِقَةً (ṣā'iqatan): a thunderbolt/shockwave blast; مِّثْلَ صَاعِقَةِ عَادٍ وَثَمُودَ: like the shockwave of 'Ad and Thamud."
  },
  16: {
    bn: "ফলে আমরা তাদের ওপর প্রেরণ করেছিলাম প্রচণ্ড তীব্র ও গর্জনশীল কনকনে হিমশীতল ঘূর্ণিঝড় (রীহান সারসারান - rīḥan ṣarṣaran) বহু অশুভ ও সংকটময় দিনে (ফী আইয়্যামিন নাহিছাত - fī ayyāmin naḥisāt), যাতে আমরা পার্থিব জীবনের মধ্যেই তাদেরকে চরম লাঞ্ছনা ও অপমানের শাস্তির স্বাদ আস্বাদন করাতে পারি; অথচ আখেরাতের চূড়ান্ত শাস্তি এর চেয়ে বহু গুণ বেশি লাঞ্ছনাদায়ক, আর সেদিন তাদেরকে কোনো সাহায্যকারীই রক্ষা করতে পারবে না।",
    en: "Whereupon We unleashed upon them a furious, roaring sub-zero cyclonic windstorm across calamitous, ill-fated days, to make them taste the degrading penalty in this mundane life; yet the ultimate retribution of the Hereafter is incomparably more humiliating, and zero assistance shall rescue them.",
    core_bn: "তীব্র হিমশীতল গর্জনশীল ঘূর্ণিঝড় ও পার্থিব লাঞ্ছনা",
    core_en: "Atmospheric deployment of a violent sub-zero cyclonic vortex executing thermodynamic and mechanical ruin across sustained days",
    meta_bn: "প্রচণ্ড বাতাস ও অতিরিক্ত শৈত্যপ্রবাহ (Cryogenic vortex) মানুষের শরীরের তাপমাত্রা কেড়ে নিয়ে পুরো জাতিকে হিমায়িত ও ধ্বংস করে দিতে পারে।",
    meta_en: "Violent vortex aerodynamics coupled with severe thermal plunge (Rihan Sarsaran) induces hypothermic shock and kinetic trauma, obliterating human habitats.",
    lexicon: "رِيحًا صَرْصَرًا (rīḥan ṣarṣaran): a furious, cold, roaring windstorm; أَيَّامٍ نَّحِسَاتٍ (ayyāmin naḥisāt): in days of misfortune/disaster."
  },
  17: {
    bn: "আর ছামূদ জাতির ক্ষেত্রে—আমরা তাদের প্রামাণ্য পথনির্দেশনা প্রদর্শন করেছিলাম (হাদায়নাহুম - hadaynāhum), কিন্তু তারা সঠিক পথের চেয়ে আত্মঘাতী অন্ধত্ব ও গোঁড়ামিকেই বেশি প্রাধান্য দিল (ফাসতাহাব্বুল 'আমা 'আলাল হুদা - fastaḥabbu l-'amā 'ala l-hudā); ফলে তাদের উপার্জিত যাবতীয় পাপের কারণে এক চরম লাঞ্ছনাকর শাস্তির মহাধ্বংসী বিস্ফোরণ তাদের নিমেষে পাকড়াও করল (সা'ইক্বাতুল 'আযাবিল হূন - ṣā'iqatu l-'adhābi l-hūn)।",
    en: "And as for the civilization of Thamud—We offered them verified empirical guidance, yet they consciously prioritized ideological blindness over truth; whereupon the catastrophic blast of humiliating retribution seized them as an exact reaction to the corruption they systematically earned.",
    core_bn: "পথনির্দেশের বদলে অন্ধত্ব বেছে নেওয়া এবং ধ্বংসকারী বিস্ফোরণ",
    core_en: "Willful preference of cognitive blindness over illuminated guidance triggering instantaneous acoustic blast annihilation",
    meta_bn: "সত্যকে জেনে-শুনেও অন্ধ কুসংস্কার আঁকড়ে ধরে থাকাই ছামূদ জাতিকে ধ্বংসের মুখে ঠেলে দিয়েছিল।",
    meta_en: "Conscious rejection of verified guidance in favor of systemic bias collapses psychological defense, inviting devastating kinetic retribution.",
    lexicon: "فَاسْتَحَبُّوا الْعَمَىٰ عَلَى الْهُدَىٰ: so they preferred blindness over guidance; صَاعِقَةُ الْعَذَابِ الْهُونِ: the shockwave of humiliating punishment."
  },
  23: {
    bn: "'আর তোমাদের প্রতিপালক সম্পর্কে তোমাদের লালিত এই যে অবৈজ্ঞানিক ও ভ্রান্ত অন্ধ অনুমান (যাল্লিকুম জান্নুকুমুল্লাযী যানানতুম বি-রাব্বিকুম - dhālikum ẓannukumu lladhī ẓanantum bi-rabbikum)—এটাই আজ তোমাদেরকে ধ্বংসের অতল গহ্বরে নিক্ষেপ করেছে (আরদাকুম - ardākum); ফলে তোমরা চিরতরে চূড়ান্ত ক্ষতিগ্রস্তদের অন্তর্ভুক্ত হয়ে পড়েছ (ফা-আস্সবাহতুম মিনাল খাসিরীন - fa-aṣbaḥtum mina l-khāsirīn)।'",
    en: "'And that very groundless subjective assumption of yours which you carelessly entertained regarding your Sustainer has driven you to systemic ruin; so you have awakened among the utter, irrecoverable losers!'",
    core_bn: "ভ্রান্ত অন্ধ অনুমানের আত্মঘাতী পরিণতি",
    core_en: "Subjective cognitive assumptions detached from empirical truth driving irreversible existential ruin",
    meta_bn: "প্রমাণহীন ভুল ধারণা ও আত্মম্ভরিতা মানুষকে বিভ্রান্তির এমন এক ধাপে নিয়ে যায় যেখান থেকে আর কোনো উদ্ধার সম্ভব হয় না।",
    meta_en: "Unanchored subjective conjecture (Zann) regarding foundational reality induces catastrophic divergence from equilibrium, terminating in total bankruptcy.",
    lexicon: "ظَنُّكُمُ الَّذِي ظَنَنتُم: your assumption which you assumed; أَرْدَاكُمْ (ardākum): ruined/destroyed you; مِنَ الْخَاسِرِينَ: of the losers."
  },
  25: {
    bn: "এবং আমরা তাদের জন্য নির্ধারণ করে দিয়েছিলাম এমন কিছু অসৎ অন্তরঙ্গ সঙ্গী (ক্বুরানা'আ - quranā'), যারা তাদের অতীত ও ভবিষ্যৎ যাবতীয় বিভ্রান্তিকর কর্মকে তাদের চোখের সামনে চমকপ্রদ ও শোভনীয় করে তুলে ধরেছিল (ফা-যাইয়্যানূ লাহুম মা বাইনা আইদীহিম ওয়া মা খালফাহুম - fa-zayyanū lahum mā bayna aydīhim wa-mā khalfahum); ফলে তাদের ওপরও সেই অমোঘ বিচারবাণী বাস্তবায়িত হয়েছিল যা ইতিপূর্বে অতীত মানব ও জিন সম্প্রদায়ের ওপর কার্যকর হয়েছিল—নিশ্চয়ই তারা ছিল সামগ্রিকভাবে চরম ক্ষতিগ্রস্ত।",
    en: "And We assigned unto them toxic intimate associates who adorned and rationalized for them their current misdeeds and future fantasies; thus the sentence of systemic collapse was verified against them alongside historical communities of humans and jinn who preceded them—indeed, they were all comprehensively ruined.",
    core_bn: "অসৎ সঙ্গীদের দ্বারা বিভ্রান্তি শোভনকরণ ও অবধারিত ধ্বংস",
    core_en: "Subversive peer reinforcement: toxic intimate companions rationalizing corrupt behaviors, sealing inter-species systemic ruin",
    meta_bn: "মানুষ যখন খারাপ কাজ করে, তখন তার আশেপাশের অসৎ সঙ্গীরা সেই অন্যায়কে আধুনিক ও আকর্ষণীয় বলে চালিয়ে দেয়; এই আত্মপ্রবঞ্চনা তাকে নিশ্চিত ধ্বংসের দিকে নিয়ে যায়।",
    meta_en: "Echo-chamber dynamics: toxic social networks reinforce cognitive biases, normalizing entropy until systemic collapse is irreversible.",
    lexicon: "قُرَنَاءَ (quranā'): intimate companions; فَزَيَّنُوا لَهُم: so they adorned/beautified for them; خَاسِرِينَ: losers."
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
console.log(`Successfully updated ${count} ayahs in Surah 41 (Part 1).`);

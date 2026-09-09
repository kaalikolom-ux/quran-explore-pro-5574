const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/40.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  41: {
    bn: "'এবং হে আমার সম্প্রদায়! আমার কী গভীর আশ্চর্যবোধ হয় যে, আমি তোমাদের আহ্বান জানাচ্ছি নিশ্চিত আত্মিক ও সামাজিক মুক্তির দিকে (আদ্'ঊকুম ইলান নাজাহ - ad'ūkum ila n-najāh), আর তোমরা আমাকে অন্ধভাবে টেনে ডাকছো প্রজ্বলিত নরকাগ্নির দিকে (ওয়া তাদ্'ঊনানী ইলান নার - wa-tad'ūnanī ila n-nār)?'",
    en: "'And O my community! What a profound paradox that I summon you unto systemic salvation and flourishing, while you summon me unto the catastrophic thermodynamic Fire?'",
    core_bn: "মুক্তির আহ্বান বনাম ধ্বংসের দিকে ডাকের বৈপরীত্য",
    core_en: "Profound cognitive paradox: the reformer inviting toward evolutionary salvation while the collective drags toward entropy",
    meta_bn: "সত্যের প্রচারক জাতিকে ধ্বংস থেকে বাঁচাতে চায়, অথচ পথভ্রষ্ট সমাজ উল্টো তাকেই নিজেদের আত্মবিনাশী পথে টানার চেষ্টা করে।",
    meta_en: "Tragic social inversion: systemic rescue vectors are met with aggressive demands for regression back into high-entropy attractors.",
    lexicon: "أَدْعُوكُمْ إِلَى النَّجَاةِ (ad'ūkum ila n-najāh): I invite you to salvation; تَدْعُونَنِي إِلَى النَّارِ: you invite me to the fire."
  },
  51: {
    bn: "নিশ্চয়ই আমরা আমাদের প্রেরিত রাসূলগণকে এবং সত্যেVerified বিশ্বাসীদেরকে এই পার্থিব জীবনে সক্রিয় সাহায্য ও বিজয়ী করব (লানানসুরু রুসুলানা ওয়াল্লাযীনা আমানূ ফিল হায়াতিদ দুনয়া - la-nanṣuru rusulanā wa-lladhīna āmanū fī l-ḥayāti d-dunyā), এবং সেই দিনেও যেদিন প্রত্যক্ষদর্শী সাক্ষীরা সাক্ষ্য দেওয়ার জন্য দণ্ডায়মান হবে (ইয়াওমা ইয়াক্বূমুল আশহাদ - yawma yaqūmu l-ash-hād)—",
    en: "Indeed, We will undeniably grant victorious systemic support unto Our messengers and unto those who have attained verified faith during the life of this world and on the Day when the empirical witnesses stand forth to testify—",
    core_bn: "পার্থিব জীবন ও সাক্ষ্য দিবসে বিশ্বাসীদের নিশ্চিত বিজয়",
    core_en: "Invariant systemic guarantee of historical victory in this world and forensic vindication before the universal tribunal",
    meta_bn: "সত্যের সাধকরা কেবল পরকালেই নয়, বরং দীর্ঘমেয়াদী ঐতিহাসিক সমীকরণে এই পৃথিবীতেও আদর্শিক ও বাস্তব বিজয় লাভ করেন।",
    meta_en: "Conservation of moral momentum: constructive truth-bearers achieve both historical civilizational vindication and final cosmological triumph.",
    lexicon: "لَنَنصُرُ رُسُلَنَا: We surely help Our messengers; وَالَّذِينَ آمَنُوا: and those who believe; يَقُومُ الْأَشْهَادُ (yaqūmu l-ash-hād): the witnesses stand."
  },
  52: {
    bn: "যেদিন সীমালঙ্ঘনকারী অত্যাচারীদের কোনো অজুহাত বা কৈফিয়তই তাদের বিন্দুমাত্র উপকারে আসবে না (লা ইয়ানফা'উদ দ্বালিমীনা মা'যিরাতুহুম - lā yanfa'u ẓ-ẓālimīna ma'dhiratuhum); আর তাদের জন্যই নির্ধারিত থাকবে স্থায়ী অভিশাপ ও বর্জন (আল-লা'নাহ - al-la'nah), এবং তাদের জন্যই বরাদ্দ থাকবে অতি নিকৃষ্ট ও অন্ধকার আবাসস্থল (সূ'উদ দার - sū'u d-dār)।",
    en: "The Day when the fabricated excuses of the unjust violators will avail them zero benefit; upon them is total cosmic exclusion and condemnation, and for them is the most wretched and degrading abode.",
    core_bn: "অজুহাতের অসারতা এবং নিকৃষ্টতম আবাস",
    core_en: "Total operational invalidation of post-facto rationalizations, culminating in cosmic exclusion and degrading containment",
    meta_bn: "অপরাধ স্পষ্ট প্রমাণিত হওয়ার পর কোনো যুক্তি বা সাফাই আদালতে টেকে না; ন্যায়ের অমোঘ বিধান তাদের শাস্তি নিশ্চিত করে।",
    meta_en: "Terminal information completeness renders retrospective excuses mathematically irrelevant, enforcing strict punitive containment.",
    lexicon: "لَا يَنفَعُ الظَّالِمِينَ مَعْذِرَتُهُمْ: their excuse will not benefit the unjust; اللَّعْنَةُ (al-la'nah): the curse/exclusion; سُوءُ الدَّارِ: the evil/worst home."
  },
  53: {
    bn: "আর আমরা অবশ্যই ইতিপূর্বে মূসাকে সুস্পষ্ট প্রামাণ্য পথনির্দেশনা দান করেছিলাম (আল-হুদা - al-hudā), এবং বানী ইসরাঈলকে উত্তরাধিকারী করেছিলাম সেই প্রামাণ্য সংবিধান-গ্রন্থ তাওরাতের (আল-কিতাব - al-kitāb),",
    en: "And We had certainly endowed Moses with verified foundational guidance, and We made the Children of Israel inherit the master constitutional Scripture,",
    core_bn: "মূসার পথনির্দেশনা এবং তাওরাতের উত্তরাধিকার",
    core_en: "Conferral of structured epistemological guidance upon Moses and trans-generational transmission of the codified scripture to Israel",
    meta_bn: "তাওরাত ছিল একটি সমগ্র জাতির জন্য আইন, রাষ্ট্র ও সমাজের সুশৃঙ্খল ভিত্তি হিসেবে অবতীর্ণ ঐশ্বরিক সংবিধান।",
    meta_en: "Codified foundational scripture acts as an enduring socio-legal operating system passed down across historical generations.",
    lexicon: "آتَيْنَا مُوسَى الْهُدَىٰ: We gave Moses guidance; أَوْرَثْنَا بَنِي إِسْرَائِيلَ الْكِتَابَ: We made Children of Israel inherit the Book."
  },
  54: {
    bn: "যা ছিল গভীর জ্ঞান ও অন্তর্দৃষ্টিসম্পন্ন প্রজ্ঞাবান মানুষের জন্য এক নির্ভুল আলোকবর্তিকা এবং চিরন্তন মহাজাগতিক উপদেশ (হুদাও ওয়া যিকরা লি-উলিল আলবাব - hudaw wa-dhikrā li-uli l-albāb)।",
    en: "As an accurate navigational guide and an enduring cognitive reminder for people of deep analytical intellect.",
    core_bn: "প্রজ্ঞাবানদের জন্য পথনির্দেশ ও মহাজাগতিক স্মারক",
    core_en: "Navigational roadmap and cognitive calibration tool tailored specifically for minds endowed with critical intellect",
    meta_bn: "ঐশ্বরিক বাণী কেবল তাদের জন্যই আলো যারা চিন্তা করতে জানে এবং যুক্তিবোধ প্রয়োগ করে।",
    meta_en: "Scriptural telemetry optimizes navigational parameters exclusively for agents equipped with reflective analytical capacity.",
    lexicon: "هُدًى وَذِكْرَىٰ (hudaw wa-dhikrā): a guidance and reminder; لِأُولِي الْأَلْبَابِ (li-uli l-albāb): for possessors of intellect/insight."
  },
  57: {
    bn: "নিশ্চয়ই সুবিশাল এই মহাকাশমণ্ডল ও বিস্তীর্ণ পৃথিবীর সৃষ্টি (লাখালক্বুস সামাওয়াতি ওয়াল আরদ্ব - la-khalqu s-samāwāti wa-l-arḍ) মানুষের শারীরিক সৃষ্টির তুলনায় বহু গুণ বেশি জটিল, বিশাল ও মহিমান্বিত (আকবারু মিন খালক্বিন নাস - akbaru min khalqi n-nās); কিন্তু অধিকাংশ মানুষই এই মহাজাগতিক স্কেল ও বিজ্ঞানের বাস্তবতা জানে না।",
    en: "Assuredly, the engineering and creation of the vast cosmological tiers of the heavens and the earth is an undertaking vastly greater in magnitude than the microscopic creation of humanity; yet the majority of humankind does not possess the scientific awareness to comprehend.",
    core_bn: "মহাবিশ্ব সৃষ্টির তুলনায় মানুষের সৃষ্টির ক্ষুদ্রতা ও মহাজাগতিক স্কেল",
    core_en: "Cosmological scale perspective: astronomical architecture of the cosmos vastly dwarfs the thermodynamic complexity of biological humans",
    meta_bn: "কোটি কোটি ছায়াপথ, ব্ল্যাকহোল ও নক্ষত্রের তুলনায় কয়েক ফুট উচ্চতার একজন মানুষের দেহ অতি ক্ষুদ্র; অথচ এই মানুষই মহাবিশ্ব নিয়ে উদ্ধত অহংকার করে!",
    meta_en: "Astrophysical reality: the energetic, structural, and informational scale of the universe infinitely exceeds human biological systems, demolishing human anthropocentric arrogance.",
    lexicon: "لَخَلْقُ السَّمَاوَاتِ وَالْأَرْضِ: surely creation of heavens and earth; أَكْبَرُ مِنْ خَلْقِ النَّاسِ (akbaru min khalqi n-nās): greater than creation of mankind; لَا يَعْلَمُونَ: they do not know."
  },
  58: {
    bn: "আর দৃষ্টিহীন অন্ধ এবং পর্যবেক্ষণকারী চক্ষুষ্মান কখনোই সমান হতে পারে না (মা ইয়াস্তাবিল আ'মা ওয়াল বাসীর - mā yastawī l-a'mā wa-l-baṣīr); ঠিক তেমনি যারা সত্যেVerified ঈমান আনে এবং গঠনমূলক সৎকর্ম সম্পাদন করে তারা আর দুর্নীতিগ্রস্ত পাপাচারী কখনোই এক সমান হতে পারে না (ওয়ালাল মুসী' - wa-la l-musī'); অথচ তোমরা খুব সামান্যই গভীরভাবে অনুধাবন করো!",
    en: "And the blind and the scientifically observant are never equal; nor are those who attain verified faith and engineer constructive righteousness comparable to the perpetrators of systemic corruption; remarkably little do you reflect!",
    core_bn: "অন্ধ বনাম চক্ষুষ্মান এবং সৎকর্মী বনাম দুর্নীতিবাজের মৌলিক অসমতা",
    core_en: "Dual categorical asymmetry: sensory-cognitive blindness versus empirical observation, and constructive righteousness versus systemic corruption",
    meta_bn: "জ্ঞানহীনতা ও প্রজ্ঞা যেমন এক নয়, তেমনি ভালো কাজ ও খারাপ কাজের সামাজিক ও নৈতিক মূল্য কখনোই সমান হতে পারে না।",
    meta_en: "Epistemological and ethical asymmetry: systemic coherence cannot be placed on equal footing with entropic corruption.",
    lexicon: "الْأَعْمَىٰ وَالْبَصِيرُ: the blind and the seeing; عَمِلُوا الصَّالِحَاتِ: worked righteousness; الْمُسِيءُ (al-musī'): the evildoer/corrupter."
  },
  59: {
    bn: "নিশ্চয়ই সেই প্রতিশ্রুত মহাপ্রলয় ও কিয়ামতের ক্ষণ অবশ্যম্ভাবী ও আসন্ন (ইন্নাস সা'আতা লা-আতিয়াতুল্লাহ - inna s-sā'ata la-ātiyatul lā); এতে বিন্দুমাত্র সন্দেহের কোনো অবকাশ নেই (লা রাইবা ফীহা - lā rayba fīhā); কিন্তু অধিকাংশ মানুষই সত্যের এই চূড়ান্ত পরিণতিতে বিশ্বাস স্থাপন করে না।",
    en: "Indeed, the Hour of terminal cosmic collapse is irrevocably approaching; there is zero doubt concerning its reality; yet the majority of humankind refuses to anchor conviction in it.",
    core_bn: "কিয়ামতের নিশ্চিত আগমন এবং মানুষের সংশয়",
    core_en: "Mathematical certainty of universal terminal entropy (the Hour), contrasting with mass cognitive skepticism",
    meta_bn: "মহাবিশ্বের শক্তির অবক্ষয় এবং চূড়ান্ত মহাপ্রলয় পদার্থবিদ্যার এক অমোঘ পরিণতি; তবুও মানুষ অজ্ঞতার কারণে পরকাল নিয়ে সংশয় প্রকাশ করে।",
    meta_en: "The second law of thermodynamics mathematically guarantees universal cosmic collapse; skepticism regarding this terminal boundary reflects cognitive denial.",
    lexicon: "إِنَّ السَّاعَةَ لَآتِيَةٌ (inna s-sā'ata la-ātiyah): indeed the Hour is surely coming; لَّا رَيْبَ فِيهَا: no doubt in it; لَا يُؤْمِنُونَ: they do not believe."
  },
  68: {
    bn: "তিনিই সেই মহান সত্তা যিনি জীবন ও প্রাণ সঞ্চার করেন (ইউহয়ী - yuḥyī) এবং যিনি জীবের শারীরিক মৃত্যু ঘটান (ওয়া ইউমীত - wa-yumīt); আর তিনি যখন কোনো বিষয়ের সৃষ্টি বা রূপান্তরের চূড়ান্ত ফয়সালা করেন (ক্বদ্বা আমরা - qaḍā amrā), তখন তিনি কেবল তাকে বলেন: 'হও' (কুন - kun), আর সাথে সাথেই তা বাস্তব রূপ লাভ করে (ফা-ইয়াকূন - fa-yakūn)।",
    en: "He is the One who generates biological life and executes physical mortality; and when He resolves the instantiation of any phenomenon, He merely commands unto it: 'Be!'—and instantaneously it collapses into reality.",
    core_bn: "জীবন, মৃত্যু এবং 'কুন ফা-ইয়াকুন' সৃষ্টির তাৎক্ষণিক রূপান্তর",
    core_en: "Thermodynamic and biological authority over life and demise, executing instantaneous state collapse via the quantum ontological command 'Kun fa-yakun'",
    meta_bn: "প্রাণ দেওয়া ও প্রাণ কেড়ে নেওয়া একমাত্র স্রষ্টার প্রাকৃতিক ও জীববৈজ্ঞানিক ক্ষমতার অধীন; তাঁর ইচ্ছা হওয়ামাত্রই সম্ভাব্যতার কণা বাস্তবতায় রূপ নেয়।",
    meta_en: "Supreme authority over biological states: life synthesis and entropy termination execute instantaneously upon unmediated sovereign decree.",
    lexicon: "يُحْيِي وَيُمِيتُ: gives life and causes death; قَضَىٰ أَمْرًا: decrees a matter; كُن فَيَكُونُ (kun fa-yakūn): Be, and it is."
  },
  70: {
    bn: "যারা এই সত্য কিতাবকে এবং আমরা আমাদের রাসূলদের মাধ্যমে যেসব প্রামাণ্য বৈজ্ঞানিক সত্য ও নিদর্শন পাঠিয়েছি তা সম্পূর্ণ অস্বীকার করেছে (কাযযাবূ বিল কিতাব - kadhdhabū bi-l-kitāb); সুতরাং অচিরেই তারা তাদের এই হঠকারিতার পরিণতি নিশ্চিতভাবে জানতে পারবে (ফাসাওফা ইয়া'লামূন - fa-sawfa ya'lamūn),",
    en: "Those who systematically rejected this foundational Scripture and the empirical proofs with which We dispatched Our messengers; so they shall soon empirically discover the catastrophic consequences of their denial,",
    core_bn: "কিতাব ও রাসূলদের সত্য অস্বীকার এবং আসন্ন পরিণতির হুঁশিয়ারি",
    core_en: "Systemic repudiation of codified revelation and prophetic telemetry, followed by inescapable empirical discovery of consequences",
    meta_bn: "প্রমাণ ও কিতাবকে অগ্রাহ্য করে অন্ধভাবে সত্য প্রত্যাখ্যানের ফল কোনো তাত্ত্বিক বিতর্ক নয়, খুব শীঘ্রই তা চাক্ষুষ বিপর্যয় হয়ে দেখা দেবে।",
    meta_en: "Rejecting verified telemetry terminates experimental agency, forcing unmediated confrontation with punitive systemic feedback.",
    lexicon: "كَذَّبُوا بِالْكِتَابِ: denied the Book; فَسَوْفَ يَعْلَمُونَ: so soon they will know."
  },
  71: {
    bn: "যখন তাদের গলদেশে ভারী লোহার বেড়ি (আল-আগলাল - al-aghlāl) এবং শৃঙ্খল পরিয়ে দেওয়া হবে (ওয়াস সালা-সিল - was-salāsil); এবং তাদেরকে জোরপূর্বক টেনে-হিঁচড়ে নিয়ে যাওয়া হবে (ইউসহাবূন - yus-ḥabūn),",
    en: "When rigid iron collars shall be locked around their necks alongside confining chains; they will be violently dragged,",
    core_bn: "গলদেশে লোহার বেড়ি ও শৃঙ্খল এবং টেনে-হিঁচড়ে নিয়ে যাওয়ার চিত্র",
    core_en: "Mechanical containment: rigid iron yokes and compressive chains physically dragging convicted transgressors into retribution",
    meta_bn: "অহংকার ও সীমালঙ্ঘনের মানসিকতা অপরাধীকে আখেরাতে কঠিন শারীরিক বন্ধন ও অবরুদ্ধতার লাঞ্ছনায় নিমজ্জিত করে।",
    meta_en: "Mechanical confinement and forced kinetic dragging represent total loss of locomotive sovereignty for corrupt nodes.",
    lexicon: "الْأَغْلَالُ فِي أَعْنَاقِهِمْ (al-aghlālu fī a'nāqihim): iron shackles around their necks; السَّلَاسِلُ (as-salāsil): the chains; يُسْحَبُونَ (yus-ḥabūn): they are dragged."
  },
  72: {
    bn: "তীব্র ফুটন্ত উত্তপ্ত ফুটন্ত তরল পদার্থের মধ্যে (ফিল হামীম - fī l-ḥamīm); অতঃপর তাদেরকে সরাসরি অগ্নিকুণ্ডের লেলিহান শিখায় জ্বালানি হিসেবে দগ্ধ করা হবে (ছুম্মা ফিন নারি ইউসজারূন - thumma fī n-nāri yusjarūn)।",
    en: "Into searing, superheated boiling fluid; then within the roaring thermodynamic blaze they shall be fully consumed as fuel.",
    core_bn: "ফুটন্ত তরল থেকে অগ্নিকুণ্ডে সরাসরি দহন",
    core_en: "Two-stage thermodynamic retribution: immersion in superheated hydrothermal fluid followed by high-entropy pyrolytic combustion",
    meta_bn: "উচ্চ তাপমাত্রার ফুটন্ত তরল ও আগুনের সংমিশ্রণ চরম তাপগতীয় অবক্ষয়ের প্রতীক, যেখানে মানুষের শারীরিক সত্তা জ্বালানিতে পরিণত হয়।",
    meta_en: "Extreme hydrothermal shock cascades directly into thermal combustion, dissolving biological structures in maximum entropy.",
    lexicon: "فِي الْحَمِيمِ (fī l-ḥamīm): in boiling/scalding fluid; فِي النَّارِ يُسْجَرُونَ (yusjarūn): in the fire they are kindled/burned."
  },
  75: {
    bn: "'এ চরম শাস্তি এজন্য যে, তোমরা পৃথিবীতে কোনো সত্য ও বৈজ্ঞানিক ভিত্তি ছাড়াই অনর্থক অহংকার ও ঔদ্ধত্য প্রকাশ করতে (বিগাইরিল হাক্বক্ব - bi-ghayri l-ḥaqq), এবং তোমরা সীমাহীন গর্ব ও দাম্ভিকতায় মত্ত থাকতে (তামরাহূন - tamraḥūn)।'",
    en: "'This catastrophic penalty is because you habitually exulted upon the earth without objective justification or truth, and because you were intoxicated with insolent arrogance.'",
    core_bn: "ভিত্তিহীন অহংকার ও দাম্ভিকতার কুফল",
    core_en: "Root cause of punitive collapse: groundless hubris and insolent entitlement detached from objective truth",
    meta_bn: "প্রমাণ ছাড়া অযৌক্তিক আত্মম্ভরিতা এবং ক্ষমতার বড়াই করাই মানুষকে সত্যের বিরুদ্ধে অন্ধ করে ধ্বংসের মুখে ঠেলে দেয়।",
    meta_en: "Unjustified hubris (Tamrahun) corrupts cognitive telemetry, driving the organism into reckless, uncalibrated operational risks.",
    lexicon: "تَفْرَحُونَ فِي الْأَرْضِ: you exulted in the earth; بِغَيْرِ الْحَقِّ (bi-ghayri l-ḥaqq): without truth/right; تَمْرَحُونَ (tamraḥūn): you were insolent/arrogant."
  },
  80: {
    bn: "এবং এগুলোর মধ্যে তোমাদের জন্য রয়েছে বহুবিধ শিল্প ও অর্থনৈতিক উপকারিতা (মানা-ফি' - manāfi'); এবং যাতে এগুলোর মাধ্যমে তোমরা তোমাদের অন্তরের একান্ত প্রয়োজনীয় চাহিদা বা পরিবহনের লক্ষ্য পূরণ করতে পারো; আর এগুলোর ওপর এবং সমুদ্রের বিশালাকার নৌযানের ওপর তোমাদেরকে সুষমভাবে বহন করা হয়।",
    en: "And within them are multifaceted industrial, nutritional, and logistical utilities for you, so that you may fulfill through them the essential transportation needs of your hearts; and upon them and upon nautical vessels you are borne with hydrodynamic and mechanical precision.",
    core_bn: "গৃহপালিত পশুর বহুমুখী উপকারিতা ও স্থল-নৌ পরিবহন বিজ্ঞান",
    core_en: "Multifaceted economic, material, and logistic utilities of livestock combined with nautical marine transport",
    meta_bn: "স্থলভাগে উট ও ঘোড়া এবং জলভাগে বিশালাকার জাহাজ মানব সভ্যতার বাণিজ্য, যোগাযোগ ও সংস্কৃতির বিস্তারে প্রধান চালিকাশক্তি।",
    meta_en: "Integration of biological land transit (livestock) with hydrodynamic sea transport optimized global trade matrices throughout human history.",
    lexicon: "مَنَافِعُ (manāfi'u): benefits/utilities; عَلَى الْفُلْكِ تُحْمَلُونَ: upon the ships you are carried."
  },
  82: {
    bn: "তারা কি পৃথিবীর বুকে ব্যাপকভাবে পরিভ্রমণ ও প্রত্নতাত্ত্বিক গবেষণা করেনি (আফালাম ইয়াসীরূ ফিল আরদ্ব - afalam yasīrū fī l-arḍ), যাতে তারা গভীর বৈজ্ঞানিক দৃষ্টিতে দেখতে পারত তাদের পূর্ববর্তীদের চূড়ান্ত পরিণতি কেমন হয়েছিল? তারা এদের চেয়ে সংখ্যায় ছিল অনেক বেশি সমৃদ্ধ, শক্তিতে ছিল বহুগুণে প্রবল এবং পৃথিবীতে নির্মিত স্থাপত্য ও কীর্তিসমূহে ছিল অনেক বেশি উন্নত; কিন্তু তাদের উপার্জিত যাবতীয় প্রযুক্তি, সম্পদ ও ক্ষমতা তাদের ধ্বংস থেকে বাঁচাতে কোনো কাজেই আসেনি (ফামা আগনা 'আনহুম - famā aghnā 'anhum)!",
    en: "Have they not systematically traveled through the earth and conducted rigorous archaeological investigation, so that they might analytically observe what became the catastrophic terminus of those who preceded them? They were vastly more numerous in demographics, far mightier in physical prowess, and vastly more advanced in architectural monuments upon the earth; yet all that they engineered, accumulated, and built availed them zero defense against collapse!",
    core_bn: "পৃথিবী পরিভ্রমণ, প্রত্নতাত্ত্বিক গবেষণা ও অতীতের পরাক্রমের অসারতা",
    core_en: "Imperative for archaeological field research: past civilizations possessed superior demographic and architectural scale yet disintegrated completely",
    meta_bn: "আজকের মানুষ প্রাচীন জাতিগুলোর মতো বিশাল পাথরের মনুমেন্ট দেখেও শিক্ষা নেয় না যে, কেবল প্রযুক্তি ও স্থাপত্য কোনো সমাজকে অমর করতে পারে না।",
    meta_en: "Comparative archaeological analysis proves that superior demographic volume and megastructure civil engineering provide zero immunity against systemic moral decay.",
    lexicon: "أَفَلَمْ يَسِيرُوا فِي الْأَرْضِ: have they not traveled in the earth; أَشَدَّ قُوَّةً: mightier in strength; فَمَا أَغْنَىٰ عَنْهُم: but did not avail them."
  },
  83: {
    bn: "অতঃপর যখন তাদের কাছে তাদের রাসূলগণ সুস্পষ্ট প্রামাণ্য বৈজ্ঞানিক দলিল-প্রমাণ নিয়ে আগমন করলেন (বিল বাইয়্যিনাত - bi-l-bayyināt), তখন তারা নিজেদের কাছে থাকা পার্থিব ও অগভীর জ্ঞানের বড়াইয়ে অহংকার প্রকাশ করল (ফারিহূ বিমা 'ইনদাহুম মিনাল 'ইলম - fariḥū bimā 'indahum mina l-'ilm); আর যে সত্যকে নিয়ে তারা বিদ্রূপ ও উপহাস করত, তা-ই শেষ পর্যন্ত তাদেরকে চারদিক থেকে পরিবেষ্টন করে গ্রাস করল (ওয়া হাক্বা বিহিম মা কা-নূ বিহী ইয়াসতাহযি'ঊন - wa-ḥāqa bihim mā kānū bihī yastahzi'ūn)।",
    en: "Then when their messengers arrived unto them with clear, verified empirical proofs, they arrogantly exulted in the superficial worldly knowledge they already possessed; and the very truths they habitually mocked encircled and engulfed them completely!",
    core_bn: "অগভীর জ্ঞানের অহংকার এবং উপহাসের পরিণতিতে ধ্বংস",
    core_en: "Hubris of superficial technocratic knowledge rejecting transcendent empirical truth, culminating in inescapable encirclement by mocked reality",
    meta_bn: "মানুষ সামান্য বৈজ্ঞানিক বা জাগতিক তথ্য জেনে নিজেকে সর্বজ্ঞানী ভাবতে শুরু করে এবং পরম স্রষ্টার মহাজাগতিক বিধানকে তাচ্ছিল্য করে; এই অহংকারই তাদের চূড়ান্ত পতনের কারণ হয়।",
    meta_en: "Technocratic arrogance: mistaking localized instrumental knowledge for ultimate wisdom leads to catastrophic blindness and systemic engulfment.",
    lexicon: "بِالْبَيِّنَاتِ (bi-l-bayyināt): with clear proofs; فَرِحُوا بِمَا عِندَهُم مِّنَ الْعِلْمِ: they rejoiced in what knowledge they had; حَاقَ بِهِم: engulfed/encircled them; يَسْتَهْزِئُونَ: they mock."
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
console.log(`Successfully updated ${count} ayahs in Surah 40 (Part 2).`);

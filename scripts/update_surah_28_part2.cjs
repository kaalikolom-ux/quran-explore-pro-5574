const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/28.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  38: {
    bn: "আর ফেরাউন ঔদ্ধত্য প্রকাশ করে বলল: 'হে আমার পারিষদবর্গ (আল-মালা'উ - al-mala'u)! আমি ছাড়া তোমাদের অন্য কোনো সার্বভৌম কর্তৃপক্ষ বা উপাস্য আছে বলে আমার জানা নেই; অতএব হে হামান! তুমি আমার জন্য মাটির ইট আগুনে পুড়িয়ে পোড়ামাটির নির্মাণসামগ্রী প্রস্তুত করো (ফাওক্বিদ লী 'আলাত ত্বীন - fa-awqid lī 'alā ṭ-ṭīn) এবং তৈরি করো একটি সুউচ্চ পর্যবেক্ষণ টাওয়ার ও প্রাসাদ (সারহান - ṣarḥan), যেন আমি আরোহণ করে মূসার প্রতিপালককে অনুসন্ধান করতে পারি; যদিও নিশ্চয়ই আমি তাকে একজন চরম মিথ্যাবাদী বলেই ধারণা করি।'",
    en: "And Pharaoh proclaimed: 'O eminent council! I know of no supreme sovereign for you other than myself; therefore kindle for me, O Haman, fires over clay to fire ceramic bricks, and construct for me a soaring observation tower so that I may ascend to survey the God of Moses; though indeed, I consider him to be among the fabricators.'",
    core_bn: "পোড়ামাটির প্রযুক্তি, সুউচ্চ পর্যবেক্ষণ মিনার ও অহংকার",
    core_en: "Pyrotechnic kiln-baked brick construction and architectural megalomania of Pharaoh",
    meta_bn: "ইট পোড়ানোর প্রাচীন প্রযুক্তি ব্যবহার করে আকাশচুম্বী মিনার তৈরি করে নিজেকে পরম প্রমাণ করার চেষ্টা ফেরাউনের ঔদ্ধত্যের প্রতীক।",
    meta_en: "Pharaoh's command to fire clay into structural ceramic bricks represents historical architectural megalomania.",
    lexicon: "أَوْقِدْ لِي عَلَى الطِّينِ: bake clay bricks with fire; صَرْحًا (ṣarḥan): lofty tower/monument; مِنَ الْكَاذِبِينَ: among the liars."
  },
  39: {
    bn: "এবং ফেরাউন ও তার সৈন্যবাহিনী ভূখণ্ডে কোনো প্রকার নৈতিক বা বাস্তব অধিকার ছাড়াই অন্যায় অহংকার ও ঔদ্ধত্য প্রদর্শন করল (ইস্তাকবারা ফিল আরদ্বি বিগাইরিল হাক্ব - istakbara fī l-arḍi bi-ghayri l-ḥaqq), এবং তারা আত্মতুষ্টিতে ধারণা করেছিল যে তাদেরকে আমাদের সমীপে হিসাবের জন্য আর ফিরে আসতে হবে না।",
    en: "And he and his military hosts grew arrogantly tyrannical throughout the land without any objective justification, assuming falsely that they would never be returned to Us for accountability.",
    core_bn: "অন্যায় ক্ষমতা ও জবাবদিহিতাহীনতার বিভ্রান্তি",
    core_en: "Baseless imperial hubris and delusions of immunity from accountability",
    meta_bn: "সামরিক শক্তির অহংকারে মানুষ যখন জবাবদিহিতার ঊর্ধ্বে মনে করে নিজেকে, তখনই তার নিশ্চিত পতন শুরু হয়।",
    meta_en: "Militaristic megalomania devoid of ethical limits inevitably leads to catastrophic collapse.",
    lexicon: "اسْتَكْبَرَ (istakbara): acted arrogantly; بِغَيْرِ الْحَقِّ: without right/justification; لَا يُرْجَعُونَ: will not be returned."
  },
  40: {
    bn: "ফলে আমরা তাকে ও তার সৈন্যবাহিনীকে কঠোরভাবে পাকড়াও করলাম এবং তাদেরকে সমুদ্রের অতল জলরাশিতে নিক্ষেপ ও নিমজ্জিত করলাম (নাবাযনাহুম ফিল ইয়াম্মি - nabadhnāhum fī l-yammi); অতএব পর্যবেক্ষণ করো অত্যাচারী অবিচারকদের (আয-যালিমীন - aẓ-ẓālimīn) চূড়ান্ত পরিণতি কেমন হয়েছিল!",
    en: "So We seized him and his military legions and flung them into the depths of the sea; observe therefore how catastrophic was the end of the systemic oppressors!",
    core_bn: "স্বৈরাচারী বাহিনীর নিমজ্জন ও সলিল সমাধি",
    core_en: "Hydrodynamic eradication and drowning of the imperial armies",
    meta_bn: "প্রাকৃতিক জলপ্রবাহের কাছে পরাক্রমশালী সম্রাটের সব অহংকার মুহূর্তে খড়কুটোর মতো ভেসে যায়।",
    meta_en: "Hydrodynamic forces swiftly dismantled an imperial war machine that deemed itself invincible.",
    lexicon: "فَنَبَذْنَاهُمْ فِي الْيَمِّ: We cast them into the sea; عَاقِبَةُ الظَّالِمِينَ: end of the wrongdoers."
  },
  42: {
    bn: "এবং আমরা এই পার্থিব জীবনে তাদের পেছনে অভিশাপ ও ঘৃণা জুড়ে দিয়েছি; আর মহাপ্রলয় ও কিয়ামতের দিন তারা হবে চরম লাঞ্ছিত ও ঘৃণিতদের (আল-মাক্ববূহীন - al-maqbūḥīn) অন্তর্ভুক্ত।",
    en: "And We caused a lasting curse of infamy to pursue them in this worldly existence; and on the Day of Resurrection they will be among the utterly despised and abhorred.",
    core_bn: "ইতিহাসে কলঙ্ক ও পরকালে চরম লাঞ্ছনা",
    core_en: "Historical ignominy in worldly memory and eternal contempt in judgment",
    meta_bn: "অত্যাচারীরা যুগ যুগ ধরে মানুষের কাছে ঘৃণার প্রতীক হিসেবে স্মরণীয় হয়ে থাকে।",
    meta_en: "Oppressors inherit lasting historical disgrace and absolute metaphysical repudiation.",
    lexicon: "لَعْنَةً (la'natan): curse, alienation; الْمَقْبُوحِينَ (al-maqbūḥīna): the despised/abhorred."
  },
  43: {
    bn: "আর নিশ্চয়ই আমরা অতীত প্রজন্মসমূহকে তাদের অপকর্মের কারণে ধ্বংস করার পর মূসাকে কিতাব প্রদান করেছিলাম, যা ছিল মানবজাতির জন্য মানসিক অন্তর্দৃষ্টি ও প্রজ্ঞা (বাসা-ইরা লিন্নাস - baṣā'ira lin-nās), সঠিক দিকনির্দেশনা ও পরম করুণা, যেন তারা গভীর উপলব্ধি ও শিক্ষা গ্রহণ করতে পারে।",
    en: "And We certainly gave Moses the Scripture after We had annihilated the ancient civilizations—as profound perceptual enlightenment for humanity, guidance, and mercy, so that they might reflect and understand.",
    core_bn: "মানবজাতির জন্য অন্তর্দৃষ্টি ও কিতাবের আলো",
    core_en: "Torah revelation as cognitive illumination and perceptual insight after historical resets",
    meta_bn: "ঐতিহাসিক বিপর্যয়ের পর কিতাব আসে মানবজাতির চেতনাকে জাগ্রত করার আলোকবর্তিকা হিসেবে।",
    meta_en: "Scriptural transmission provides cognitive scaffolding to prevent future civilizational decay.",
    lexicon: "بَصَائِرَ لِلنَّاسِ (baṣā'ira lin-nās): insight/enlightenment for mankind; هُدًى وَرَحْمَةً: guidance and mercy."
  },
  44: {
    bn: "আর তুমি তো সেই পর্বতের পশ্চিম প্রান্তে উপস্থিত ছিলে না (বি-জানিবিল গারবিয়্যি - bi-jānibi l-gharbiyyi), যখন আমরা মূসার প্রতি ঐশ্বরিক আদেশ ও বিধানের সিদ্ধান্ত জারি করেছিলাম; এবং তুমি সেখানে প্রত্যক্ষদর্শীদের (আশ-শাহিদীন - ash-shāhidīn) অন্তর্ভুক্তও ছিলে না।",
    en: "And you were not present at the western flank of the mountain when We decreed the mandate to Moses, nor were you among the eyewitnesses of that event.",
    core_bn: "ঐতিহাসিক ঘটনার চাক্ষুষ অনুপস্থিতি ও প্রত্যাদেশের সত্যতা",
    core_en: "Absence of empirical eyewitnessing confirming divine information transmission",
    meta_bn: "হাজার বছর পূর্বের সুনির্দিষ্ট ভৌগোলিক ও ঐতিহাসিক তথ্য উপস্থাপন প্রমাণ করে যে কুরআন ঐশ্বরিক প্রত্যাদেশ।",
    meta_en: "Transmitting accurate historical coordinates across millennia validates the transcendent origin of revelation.",
    lexicon: "بِجَانِبِ الْغَرْبِيِّ: at the western side; قَضَيْنَا إِلَىٰ مُوسَى: We decreed to Moses; الشَّاهِدِينَ: the witnesses."
  },
  45: {
    bn: "বরং আমরা এরপর বহু নতুন প্রজন্মের সূচনা করেছিলাম, অতঃপর তাদের ওপর কালের সুদীর্ঘ সময় অতিবাহিত হয়েছে; আর তুমি তো মাদইয়ানবাসীদের মাঝে বসবাসকারীও ছিলে না (মা কুনতা সা-বিয়ান - mā kunta thāwiyan) যে তাদের সমীপে আমাদের নিদর্শন পাঠ করবে; কিন্তু মূলত আমরাই বার্তা প্রেরক হিসেবে এই তথ্য তোমাকে উদ্ভাসিত করছি।",
    en: "But We generated subsequent civilizations, and extended eras elapsed over them; and you were not a resident dweller among the inhabitants of Madyan reciting Our verses to them, but it is We who transmit these historical communications.",
    core_bn: "কালের ব্যবধান ও সত্য বার্তার ধারাবাহিকতা",
    core_en: "Succeeding generations across extended eras and transcendent historical narration",
    meta_bn: "দীর্ঘ সময়ের ব্যবধানে ইতিহাস বিস্মৃত হলেও স্রষ্টা তাঁর বার্তার মাধ্যমে অতীতকে জীবন্ত করে তোলেন।",
    meta_en: "Cosmic oversight preserves historical telemetry despite centuries of temporal decay.",
    lexicon: "تَطَاوَلَ عَلَيْهِمُ الْعُمُرُ: life/time was prolonged for them; ثَاوِيًا (thāwiyan): dwelling/residing; مُرْسِلِينَ: senders."
  },
  46: {
    bn: "আর আমরা যখন মূসাকে আহ্বান করেছিলাম, তখনো তুমি তূর পর্বতের পাশে উপস্থিত ছিলে না; বরং এটি তোমার প্রতিপালকের পক্ষ থেকে এক বিশেষ রহমত, যেন তুমি এমন এক জনগোষ্ঠীকে বাস্তব পরিণতি সম্পর্কে সতর্ক করতে পারো যাদের কাছে তোমার পূর্বে কোনো স্পষ্ট সতর্ককারী আসেনি, যাতে তারা বিবেকবান হয়ে উপদেশ গ্রহণ করে।",
    en: "Nor were you at the side of Mount Tur when We called out to Moses; but this transmission is a profound mercy from your Sustainer, so that you may warn a community to whom no warner had arrived before you, so that they might reflect and take heed.",
    core_bn: "তূর পর্বতের সংকেত ও অজ্ঞদের প্রতি সতর্কবার্তা",
    core_en: "Theophany on Mount Tur transmitted as merciful warning to uninstructed populations",
    meta_bn: "ঐতিহাসিক সত্যের পুনরুত্থান পথহারা জাতিকে সঠিক নীতিতে ফিরে আসার সুযোগ দেয়।",
    meta_en: "Scriptural chronicle reawakens ethical consciousness in communities lacking direct prior warning.",
    lexicon: "بِجَانِبِ الطُّورِ: at the side of the mount; نَادَيْنَا: We called; رَحْمَةً مِّن رَّبِّكَ: mercy from your Lord."
  },
  47: {
    bn: "আর তাদের কৃতকর্মের কারণে কোনো বিপর্যয় তাদের ওপর আপতিত হলে যেন তারা অজুহাত তুলে না বলতে পারে: 'হে আমাদের প্রতিপালক! তুমি আমাদের কাছে কেন একজন রসূল পাঠালে না, তাহলে তো আমরা তোমার নিদর্শনাবলী অনুসরণ করতাম এবং সত্যে আস্থাশীল বিশ্বাসীদের অন্তর্ভুক্ত হতাম!'",
    en: "And were it not that a disaster should strike them because of what their own hands put forward, causing them to excuse themselves saying: 'Our Sustainer! Why did You not dispatch a messenger to us so we could follow Your signs and be among the conviction-holders!'",
    core_bn: "অজুহাত খণ্ডন ও ন্যায়বিচারের পূর্বশর্ত",
    core_en: "Eliminating pretexts of ignorance prior to civilizational retribution",
    meta_bn: "সতর্কবার্তা পাঠানোর মাধ্যমে মানুষকে পথ সংশোধনের পূর্ণ সুযোগ দেওয়া হয় যাতে কোনো অজুহাত অবশিষ্ট না থাকে।",
    meta_en: "Universal justice ensures complete pedagogical notification before enforcing systemic liabilities.",
    lexicon: "تُصِيبَهُم مُّصِيبَةٌ: a disaster strikes them; فَنَتَّبِعَ آيَاتِكَ: so we follow Your verses; الْمُؤْمِنِينَ: believers."
  },
  48: {
    bn: "অতঃপর যখন আমাদের পক্ষ থেকে তাদের কাছে অকাট্য সত্য উপস্থিত হলো, তখন তারা বলতে লাগল: 'মূসাকে যেমন অলৌকিক ক্ষমতা ও বস্তুনিষ্ঠ প্রমাণ দেওয়া হয়েছিল, একে কেন সেরূপ দেওয়া হলো না?' অথচ ইতিপূর্বে মূসাকে যা দেওয়া হয়েছিল তারা কি তা অস্বীকার করেনি? তারা তো বলেছিল: 'এ দুটি পারস্পরিক সাহায্যকারী জাদুকরি প্রবঞ্চনা মাত্র!' এবং তারা বলেছিল: 'আমরা এ দুটির প্রতিটিতেই অবিশ্বাসী ও সত্যপ্রত্যাখ্যানকারী।'",
    en: "But when the empirical truth reached them from Us, they protested: 'Why was he not endowed with the identical signs given to Moses?' Did they not reject that which was granted to Moses previously? They claimed: 'Two works of illusion mutually reinforcing one another!' and proclaimed: 'Indeed, we reject both entirely!'",
    core_bn: "দ্বিচারিতা ও চিরাচরিত অস্বীকারের পুনরাবৃত্তি",
    core_en: "Contradictory demands and chronic rejection of both Mosaic and Quranic revelations",
    meta_bn: "অবিশ্বাসী মন সবসময় বাহ্যিক পরিবর্তন দাবি করে, কিন্তু সত্য যখন আসে তখন সে সব প্রমাণকেই বাতিল করে দেয়।",
    meta_en: "Intellectually dishonest skeptics demand past miracles yet dismiss those very historical records as fraud.",
    lexicon: "سِحْرَانِ تَظَاهَرَا: two sorceries supporting each other; كَافِرُونَ (kāfirūna): disbelievers."
  },
  51: {
    bn: "আর নিশ্চয়ই আমরা তাদের জন্য এই বাণীর ধারাবাহিক যোগসূত্র ও সংযোগ নিরবচ্ছিন্নভাবে বজায় রেখেছি (ওয়াস্সালনা লাহুমুল ক্বাওলা - waṣṣalnā lahumu l-qawla), যেন তারা গভীরভাবে অনুধাবন ও উপলব্ধি করতে পারে।",
    en: "And We have continuously delivered and interconnected the coherent message to them so that they might reflect and comprehend.",
    core_bn: "বাণীর অবিচ্ছিন্ন সংযোগ ও সামঞ্জস্য",
    core_en: "Seamless continuity and interconnectivity of divine communication across time",
    meta_bn: "কুরআনের বক্তব্য বিচ্ছিন্ন নয়, বরং ঐতিহাসিক ধারাবাহিকতায় সুশৃঙ্খলভাবে সংযুক্ত।",
    meta_en: "The Quranic discourse is delivered in interconnected thematic coherence to facilitate human understanding.",
    lexicon: "وَصَّلْنَا لَهُمُ الْقَوْلَ: We linked the word continuously; يَتَذَكَّرُونَ: take heed, reflect."
  },
  52: {
    bn: "যাদেরকে আমরা এর পূর্বে আসমানি গ্রন্থ ও মৌলিক জ্ঞান প্রদান করেছিলাম, তারা এই আধুনিক সত্যবাণীর প্রতি দৃঢ় বিশ্বাস ও আস্থা স্থাপন করে।",
    en: "Those to whom We gave the Scripture prior to it—they place verified conviction in it.",
    core_bn: "পূর্ববর্তী কিতাবধারীদের সত্যায়ন",
    core_en: "Confirmation and conviction by authentic scholars of prior scriptures",
    meta_bn: "যাদের কাছে অতীতের বিশুদ্ধ শাস্ত্রীয় জ্ঞান রয়েছে, তারা সহজেই কুরআনের সত্যতা চিহ্নিত করতে পারে।",
    meta_en: "Grounding in authentic prior revelations enables objective recognition of the final divine code.",
    lexicon: "آتَيْنَاهُمُ الْكِتَابَ: We gave them the Book; يُؤْمِنُونَ: they believe."
  },
  53: {
    bn: "আর যখন তাদের সম্মুখে এটি আবৃত্তি ও উপস্থাপন করা হয়, তখন তারা অকপটে বলে: 'আমরা এতে পূর্ণ আস্থা স্থাপন করলাম; নিশ্চয়ই এটি আমাদের প্রতিপালকের পক্ষ থেকে প্রেরিত শাশ্বত সত্য; নিশ্চয়ই আমরা এর পূর্ব থেকেই সত্যের প্রতি অনুগত ও সমর্পিত (মুসলিমীন - muslimīn) ছিলাম।'",
    en: "And when it is recited before them, they proclaim: 'We have placed conviction in it; indeed, it is the undeniable truth from our Sustainer; indeed, even before this transmission, we were already peaceful submitters to truth.'",
    core_bn: "কুরআন শ্রবণে অবিলম্বে সত্যে সমর্পণ",
    core_en: "Spontaneous recognition of divine coherence and continuity of Islam across generations",
    meta_bn: "একত্ববাদ ও সত্যের প্রতি সমর্পণ কোনো নতুন ধর্ম নয়, বরং এটি মানব ইতিহাসের চিরন্তন ধারা।",
    meta_en: "Embracing the Quran is the natural continuation of a lifelong commitment to cosmic monotheism.",
    lexicon: "آمَنَّا بِهِ: we believe in it; الْحَقُّ مِن رَّبِّنَا: truth from our Lord; مُسْلِمِينَ: submitters."
  },
  54: {
    bn: "এদেরকেই তাদের ধৈর্য, স্থৈর্য ও অবিচলতার কারণে দ্বিগুণ প্রতিদান প্রদান করা হবে (আজরাহুম মাররাতাইন - ajrahum marratayn); কারণ তারা উত্তম আচরণ দিয়ে মন্দ ও ক্ষতিকর আচরণকে প্রতিহত ও নিষ্ক্রিয় করে (ইয়াদরা'ঊনা বিল-হাসানাতিস সাইয়্যি'আহ - yadra'ūna bi-l-ḥasanati s-sayyi'ah), এবং আমরা তাদেরকে যে বৈষয়িক ও জ্ঞানগত জীবিকা দান করেছি তা থেকে তারা গঠনমূলক কল্যাণকর কাজে ব্যয় করে।",
    en: "Those will be awarded their compensation doubly for having persevered with resilience, counteracting evil with constructive good, and contributing productively from the resources We provided them.",
    core_bn: "দ্বিগুণ প্রতিদান ও ভালো দিয়ে মন্দ প্রতিহত করার নীতি",
    core_en: "Doubled compensation for enduring resilience, neutralizing evil through proactive virtue",
    meta_bn: "আঘাতের বদলে সদয় ব্যবহার ও ইতিবাচক কর্ম দিয়ে বৈরিতা দূর করাই ইসলামের উন্নততম নৈতিক কৌশল।",
    meta_en: "Neutralizing aggressive disruption with constructive virtue diffuses societal toxicity and earns double reward.",
    lexicon: "أَجْرَهُم مَّرَّتَيْنِ: reward twice over; يَدْرَءُونَ بِالْحَسَنَةِ السَّيِّئَةَ: repel evil with good; يُنفِقُونَ: spend/contribute."
  },
  55: {
    bn: "আর যখন তারা কোনো অর্থহীন, অসার ও বিষাক্ত বাক্যালাপ শোনে, তখন তারা তা থেকে সচেতনভাবে মুখ ফিরিয়ে নেয় (আ'রাদ্বূ 'আনহু - a'raḍū 'anhu) এবং বলে: 'আমাদের কৃতকর্ম আমাদের জন্য এবং তোমাদের কৃতকর্ম তোমাদের জন্য; তোমাদের ওপর শান্তি বজায় থাকুক, আমরা অজ্ঞ ও হঠকারীদের সাথে অহেতুক তর্কে জড়াতে আগ্রহী নই (লা নাবতাগিল জাহিলীন - lā nabtaghī l-jāhilīn)।'",
    en: "And when they hear frivolous, toxic rhetoric, they withdraw from it and declare: 'To us our deeds, and to you your deeds; peace be upon you; we seek no engagement with the willfully ignorant.'",
    core_bn: "অসার বিতর্ক বর্জন ও সম্মানজনক শান্তি স্থাপন",
    core_en: "Tactical disengagement from toxic discourse, upholding peaceful boundaries against ignorance",
    meta_bn: "অর্থহীন উস্কানিতে প্রতিক্রিয়া না দেখিয়ে শালীনভাবে এড়িয়ে যাওয়াই পরিণত চরিত্রের লক্ষণ।",
    meta_en: "Psychological hygiene mandates graceful disengagement from unproductive rhetorical polemics.",
    lexicon: "اللَّغْوَ (al-laghwa): frivolous/vain talk; سَلَامٌ عَلَيْكُمْ: peace upon you; لَا نَبْتَغِي الْجَاهِلِينَ: we seek not the ignorant."
  },
  57: {
    bn: "আর তারা ভীরুতার সাথে বলে: 'আমরা যদি তোমার সাথে এই সত্য হেদায়াতের অনুসরণ করি, তবে আমাদের নিজেদের ভূখণ্ড থেকেই আমাদেরকে ছিনতাই বা উচ্ছেদ করে দেওয়া হবে (নুতাক্বাত্বত্বাফ মিন আরদ্বিনা - nutakhaṭṭaf min arḍinā)।' আমরা কি তাদের জন্য একটি নিরাপদ ও সম্মানিত অর্থনৈতিক ও আধ্যাত্মিক অভয়ারণ্য (হারামান আমিনা - ḥaraman āminā) প্রতিষ্ঠিত করিনি, যেখানে আমাদের পক্ষ থেকে জীবিকা হিসেবে প্রতিটি সামগ্রী ও ফলমূল সমবেত হয়? কিন্তু তাদের অধিকাংশই এই অর্থনৈতিক অনুগ্রহের পেছনের বাস্তবতা উপলব্ধি করে না।",
    en: "And they rationalize: 'If we were to conform to the guidance with you, we would be swiftly uprooted and displaced from our land.' Have We not secured for them an inviolable sanctuary to which the fruits and resources of all production are steadily funneled as provision from Our presence? Yet most of them lack systemic comprehension.",
    core_bn: "অর্থনৈতিক ও রাজনৈতিক অভয়ারণ্য এবং মানুষের ভীরু অজুহাত",
    core_en: "Economic security of the sanctuary exposed against irrational political paranoia",
    meta_bn: "সত্যকে গ্রহণ করলে বিপদ হবে—এই কাল্পনিক ভীতি দূর করে আল্লাহ মক্কার মতো নিরাপদ বাণিজ্যকেন্দ্রের বাস্তব উদাহরণ দিয়েছেন।",
    meta_en: "Entrenched mercantile elites fear political disruption, oblivious to the fact that security is divinely underwritten.",
    lexicon: "نُتَخَطَّفْ (nutakhaṭṭaf): we be snatched away; حَرَمًا آمِنًا: a secure sanctuary; يُجْبَىٰ إِلَيْهِ: gathered/transported to it."
  },
  58: {
    bn: "আর আমরা এমন কত জনপদ ও সভ্যতাকে ধ্বংস করেছি যারা তাদের বিলাসবহুল ও প্রাচুর্যময় ভোগবাদী জীবনে চরম অপচয় ও অহংকার প্রদর্শন করেছিল (বাত্বিরাত মা'ঈশাতাহা - baṭirat ma'īshatahā); অতঃপর এই তো তাদের ভগ্ন জনশূন্য আবাসস্থল, যা তাদের পতনের পর সামান্য ছাড়া আর কখনোই আবাদ হয়নি; এবং মূলত আমরাই ছিলাম তাদের পরম উত্তরাধিকারী।",
    en: "And how many a metropolis have We collapsed that indulged in reckless, arrogant consumption and lifestyle decadence; so there lie their dwellings, which were never sustainably reinhabited after them except marginally; and it was We who were the ultimate inheritors.",
    core_bn: "ভোগবাদী বিলাসিতার অহংকার ও সভ্যতার পতন",
    core_en: "Collapse of decadent, consumption-driven civilizations and their deserted ruins",
    meta_bn: "সম্পদের প্রাচুর্যে অন্ধ হয়ে নৈতিক সীমা লঙ্ঘনকারী প্রতিটি সমাজ শেষ পর্যন্ত নির্জন ধ্বংসাবশেষে পরিণত হয়।",
    meta_en: "Unsustainable hedonistic consumption undermines societal resilience, leaving hollowed archaeological shells.",
    lexicon: "بَطِرَتْ مَعِيشَتَهَا: insolent/luxurious in livelihood; لَمْ تُسْكَن: not inhabited; الْوَارِثِينَ: the inheritors."
  },
  59: {
    bn: "আর তোমার প্রতিপালক কোনো সভ্যতা বা জনপদকে ধ্বংসকারী নন, যতক্ষণ না তিনি তার প্রধান কেন্দ্র ও রাজধানীতে (ফী উম্মিহা - fī ummihā) একজন রসূল প্রেরণ করেন যে তাদের কাছে আমাদের প্রামাণ্য আয়াতসমূহ আবৃত্তি ও ব্যাখ্যা করে; এবং আমরা কোনো জনপদকেই ধ্বংস করি না যতক্ষণ না তার অধিবাসীরা আত্মঘাতী অবিচার ও জুলুমে লিপ্ত হয়।",
    en: "And your Sustainer would never collapse civilizational settlements until He had dispatched to their metropolitan core a messenger articulating Our empirical verses to them; and never would We destroy settlements unless their inhabitants were entrenched in systemic tyranny.",
    core_bn: "মহানগর কেন্দ্রে সতর্ককারী প্রেরণ ও ধ্বংসের সুনির্দিষ্ট নিয়ম",
    core_en: "Messengers dispatched to urban geopolitical capitals prior to enforcement of divine accountability",
    meta_bn: "সাম্রাজ্যের প্রধান সাংস্কৃতিক ও অর্থনৈতিক কেন্দ্র থেকেই সংস্কার শুরু হয়; সতর্কীকরণ ছাড়া কোনো জাতি ধ্বংস হয় না।",
    meta_en: "Guidance is targeted at geopolitical cultural hubs to ensure maximum systemic diffusion before consequences apply.",
    lexicon: "أُمِّهَا (ummihā): its mother/capital city; مُهْلِكِي الْقُرَىٰ: destroyers of towns; ظَالِمُونَ: wrongdoers."
  },
  61: {
    bn: "যাকে আমরা এক চমৎকার পরম কল্যাণকর পরিণতির অঙ্গীকার দিয়েছি যা সে নিশ্চিতভাবেই লাভ করবে—সে কি সেই ব্যক্তির মতো হতে পারে যাকে আমরা কেবল ক্ষণস্থায়ী পার্থিব জীবনের সামান্য ভোগসম্ভার দিয়েছি, অতঃপর কিয়ামতের দিনে সে বিচারের মুখোমুখি হাজিরকৃত অপরাধীদের (মিনাল মুহদ্বারীনা - mina l-muḥḍarīn) অন্তর্ভুক্ত হবে?",
    en: "Is the one whom We have promised a noble, verified destiny which he will inevitably attain comparable to one whom We merely granted temporary material luxuries in worldly life, only for him to be arraigned on the Day of Resurrection among the convicted?",
    core_bn: "অনন্ত কল্যাণ বনাম ক্ষণস্থায়ী বৈষয়িক ভোগ",
    core_en: "Noble verified promise versus ephemeral material luxury leading to judicial arraignment",
    meta_bn: "সাময়িক পার্থিব ভোগ-বিলাসের তুলনায় অনন্ত শান্তি ও সততার জীবন বহুগুণ শ্রেয়।",
    meta_en: "Short-term hedonic optimization pales against the sustainable thermodynamic returns of righteous action.",
    lexicon: "وَعَدْنَاهُ وَعْدًا حَسَنًا: promised him a good promise; مَتَّعْنَاهُ: We gave enjoyment; الْمُحْضَرِينَ: those brought forth."
  },
  62: {
    bn: "আর সেই দিনকে স্মরণ করো যেদিন তিনি তাদেরকে তীব্র আহ্বানে প্রশ্ন করবেন: 'কোথায় আমার সেই কাল্পনিক অংশীদারেরা যাদেরকে তোমরা সার্বভৌম প্রভু বলে মনগড়া দাবি করতে (তায'উমূন - taz'umūn)?'",
    en: "And on that Day He will summon them and interrogate: 'Where are My alleged partners whom you used to fabricate in your imaginations?'",
    core_bn: "ভ্রান্ত উপাস্য ও অংশীদারদের অসারতার উন্মোচন",
    core_en: "Judicial interrogation exposing fabricated deities and intermediaries",
    meta_bn: "মহাবিচারের দিনে সব মিথ্যা কর্তৃত্ব ও কাল্পনিক সহায়তার দাবি ধূলিসাৎ হয়ে যাবে।",
    meta_en: "All metaphysical proxies and socio-political idols are decisively demystified on the Day of Reckoning.",
    lexicon: "يُنَادِيهِمْ: He calls them; شُرَكَائِيَ: My partners; تَزْعُمُونَ: you claimed/alleged."
  },
  63: {
    bn: "যাদের বিরুদ্ধে শাস্তির সিদ্ধান্ত অবধারিতভাবে প্রমাণিত হবে তারা বলবে: 'হে আমাদের প্রতিপালক! এরাই তারা যাদেরকে আমরা বিভ্রান্ত করেছিলাম; আমরা তাদেরকে সেভাবেই বিভ্রান্তির প্ররোচনা দিয়েছিলাম যেভাবে আমরা নিজেরা বিভ্রান্ত হয়েছিলাম; আমরা তোমার সমীপে তাদের দায় থেকে সম্পূর্ণ সম্পর্কচ্ছেদ ঘোষণা করছি (তাবাররা'না ইলাইকা - tabarra'nā ilayka); তারা মূলত আমাদের উপাসনা করত না, বরং তাদের নিজস্ব প্রবৃত্তির অন্ধ অনুসরণ করত।'",
    en: "Those upon whom the decree of retribution is legally realized will plead: 'Our Sustainer! These are the ones whom we influenced into deviation; we misguided them only as we had misguided ourselves; we disassociate completely before You from any liability; they were not truly worshipping us, but indulging their own lusts.'",
    core_bn: "বিভ্রান্তকারী নেতাদের দায়িত্ব অস্বীকার ও সম্পর্কচ্ছেদ",
    core_en: "False leaders abandoning their followers and renouncing all complicity before God",
    meta_bn: "বিচারের মুখে বিভ্রান্তকারী নেতারা অনুসারীদের দায়িত্ব অস্বীকার করে নিজেদের বাঁচাতে চায়।",
    meta_en: "Ideological instigators instantly sever solidarity with their followers when confronted by immutable judgment.",
    lexicon: "أَغْوَيْنَاهُمْ: we led them astray; تَبَرَّأْنَا إِلَيْكَ: we declare disassociation to You; يَعْبُدُونَ: they worshipped."
  },
  64: {
    bn: "এবং তাদেরকে বলা হবে: 'তোমাদের মনগড়া অংশীদারদেরকে উদ্ধারের জন্য ডাকো!' তখন তারা তাদেরকে আকুল হয়ে আহ্বান করবে, কিন্তু তারা তাদের ডাকে বিন্দুমাত্র সাড়া দেবে না; এবং তারা সরাসরি শাস্তির বাস্তবতাকে প্রত্যক্ষ করবে; হায়! তারা যদি পৃথিবীতে সত্যের সঠিক পথ অনুসরণ করত!",
    en: "And it will be commanded: 'Summon your fabricated partners!' So they will call out to them, but they will receive zero response, and they will visually confront the inescapable retribution. If only they had embraced empirical guidance!",
    core_bn: "অংশীদারদের অক্ষমতা ও পথনির্দেশ না মানার অনুশোচনা",
    core_en: "Total silence of false deities and bitter remorse of deniers",
    meta_bn: "বিপদের মুহূর্তে কোনো কল্পিত মধ্যস্থতাকারী মানুষকে বাঁচাতে পারবে না।",
    meta_en: "Fabricated intermediaries offer zero thermodynamic rescue when natural justice takes course.",
    lexicon: "ادْعُوا شُرَكَاءَكُمْ: call your partners; فَلَمْ يَسْتَجِيبُوا: they responded not; يَهْتَدُونَ: had followed guidance."
  },
  66: {
    bn: "সেদিন তাদের যাবতীয় মিথ্যা অজুহাত ও তথ্যের পথ সম্পূর্ণ অন্ধকার ও বিলুপ্ত হয়ে যাবে (ফা'আমিয়াত 'আলাইহিমুল আনবা' - fa'amiyat 'alayhimu l-anbā'), ফলে তারা বিভ্রান্তিতে পরস্পরকে কোনো জিজ্ঞাসাবাদও করতে পারবে না (লা ইয়াতাসা'আলূন - lā yatasā'alūn)।",
    en: "On that Day all fabricated arguments and communications will become entirely obscured to them, leaving them incapable even of consulting one another.",
    core_bn: "তথ্য বিলুপ্ত হওয়া ও বাকরুদ্ধ বিভ্রান্তি",
    core_en: "Total informational blindness and inability to consult one another in shock",
    meta_bn: "চূড়ান্ত সত্যের মুখোমুখি হলে অসত্যবাদীদের যাবতীয় যুক্তি ও বয়ান চিরতরে স্তব্ধ হয়ে যায়।",
    meta_en: "Cognitive panic and informational breakdown paralyze transgressors before the majesty of truth.",
    lexicon: "فَعَمِيَتْ عَلَيْهِمُ الْأَنبَاءُ: news/intelligence blinded/obscured from them; لَا يَتَسَاءَلُونَ: they will not question each other."
  },
  67: {
    bn: "পক্ষান্তরে যে ব্যক্তি আন্তরিকভাবে তওবা করে ভুল সংশোধন করেছে, সত্যে অবিচল বিশ্বাস স্থাপন করেছে এবং গঠনমূলক কল্যাণকর সৎকর্ম সম্পাদন করেছে, সুনিশ্চিতভাবেই সে চূড়ান্ত সাফল্য অর্জনকারীদের (আল-মুফলিহীন - al-mufliḥīn) অন্তর্ভুক্ত হবে।",
    en: "But as for the one who repented, established verified conviction, and performed constructive righteous deeds, he is guaranteed to be among the truly triumphant.",
    core_bn: "তওবা, ঈমান ও সৎকর্মে চূড়ান্ত সাফল্য",
    core_en: "Repentance, conviction, and righteous endeavor as guaranteed pathway to triumph",
    meta_bn: "সংশোধন ও সৎকর্মশীলতাই মানুষের একমাত্র স্থায়ী পরিত্রাণ ও সার্বিক সফলতার চাবিকাঠি।",
    meta_en: "Remedial alignment through repentance and continuous righteous output guarantees systemic success.",
    lexicon: "تَابَ (tāba): repented/reformed; آمَنَ: believed; عَمِلَ صَالِحًا: performed righteous deeds; الْمُفْلِحِينَ: the prosperous."
  },
  69: {
    bn: "আর তোমার প্রতিপালক নিশ্চিতভাবেই অবগত আছেন তাদের বক্ষ ও মনস্তত্ত্ব যা সংগোপনে ধারণ করে (তুকিন্তু সুদূরুহুম - tukinnu ṣudūruhum) এবং তারা যা জনসমক্ষে প্রকাশ করে (ইউ'লিনূন - yu'linūn)।",
    en: "And your Sustainer comprehensively knows whatever their subconscious minds harbor and whatever they overtly declare.",
    core_bn: "হৃদয়ের গোপন ও প্রকাশ্য তথ্যের পূর্ণ জ্ঞান",
    core_en: "Comprehensive divine telemetry of subconscious motives and overt speech",
    meta_bn: "মানুষ মুখে যা-ই বলুক না কেন, তার মনের গোপনতম ইচ্ছার তথ্য পরম স্রষ্টার কাছে স্পষ্ট।",
    meta_en: "Nothing in human neurology or speech escapes total integration within cosmic consciousness.",
    lexicon: "تُكِنُّ صُدُورُهُمْ: their chests conceal; يُعْلِنُونَ: they declare."
  },
  73: {
    bn: "আর তাঁর বিশেষ প্রাকৃতিক রহমতের কারণেই তিনি তোমাদের জন্য রাত ও দিনের চক্র নির্ধারণ করেছেন—যেন তোমরা রাতে জৈবিক স্থৈর্য ও বিশ্রাম লাভ করতে পারো (লিতাসকুনূ ফীহি - li-yaskunū fīhi), এবং দিনে তাঁর অফুরন্ত জীবিকা ও অনুগ্রহ সন্ধান করতে পারো, এবং যেন তোমরা বাস্তব কৃতজ্ঞতা প্রকাশ করো।",
    en: "And from His thermodynamic mercy He designed for you the alternation of night and day, that you may enjoy biological rest therein, actively pursue His economic bounty, and express genuine gratitude.",
    core_bn: "দিন-রাতের জৈবিক ও অর্থনৈতিক সুষম চক্র",
    core_en: "Diurnal and nocturnal balance enabling biological recovery and economic endeavor",
    meta_bn: "দিন ও রাতের ছন্দ মানুষের কর্ম ও বিশ্রামের মধ্যে ভারসাম্য বজায় রেখে স্বাস্থ্য ও অর্থনীতি রক্ষা করে।",
    meta_en: "The planetary diurnal cycle establishes optimal conditions for physiological renewal and economic productivity.",
    lexicon: "لِتَسْكُنُوا فِيهِ: to rest therein; لِتَبْتَغُوا مِن فَضْلِهِ: to seek His bounty; تَشْكُرُونَ: express gratitude."
  },
  74: {
    bn: "আর সেই জবাবদিহিতার দিনকে স্মরণ করো যেদিন তিনি তাদেরকে গম্ভীরভাবে ডেকে প্রশ্ন করবেন: 'কোথায় আমার সেই তথাকথিত অংশীদারেরা যাদেরকে তোমরা সার্বভৌম প্রভু মনে করতে?'",
    en: "And on that Day He will summon them and demand: 'Where are My alleged partners whom you used to arbitrarily claim?'",
    core_bn: "অংশীদারদের বিষয়ে চূড়ান্ত প্রশ্নবাণ",
    core_en: "Recapitulation of judicial interrogation on false associations",
    meta_bn: "মানুষ যেসব অলীক শক্তিকে পরম ক্ষমতার অংশীদার বানায়, বিচারের দিনে তাদের শূন্যতা প্রমাণ করা হবে।",
    meta_en: "Repeated accountability checkpoints dismantle false spiritual reliance.",
    lexicon: "يُنَادِيهِمْ: calls them; أَيْنَ شُرَكَائِيَ: where are My partners; تَزْعُمُونَ: you claimed."
  },
  79: {
    bn: "একদা কারূন তার চরম রাজকীয় জাঁকজমক ও প্রদর্শনীর সাথে নিজ জাতির সামনে আবির্ভূত হলো (ফী যীনাতিহী - fī zīnatihī); যারা কেবল পার্থিব সুখ-স্বাচ্ছন্দ্যের অন্ধ আকাঙ্ক্ষী ছিল তারা মুগ্ধ হয়ে বলে উঠল: 'হায়! কারূনকে যেমন অফুরন্ত বৈষয়িক সম্পদ দেওয়া হয়েছে, আমাদেরও যদি তেমন থাকত! সে তো নিঃসন্দেহে এক বিশাল সৌভাগ্যের অধিকারী (লাযূ হায্যিন 'আযীম - ladhū ḥaẓẓin 'aẓīm)।'",
    en: "So Korah stepped out before his society in ostentatious aristocratic magnificence. Those captivated by materialist illusions exclaimed: 'Oh, if only we possessed the equivalent of what has been granted to Korah! Indeed, he is the beneficiary of immense worldly fortune!'",
    core_bn: "কারূনের জাঁকজমক ও বস্তুবাদী মোহগ্রস্তদের মুগ্ধতা",
    core_en: "Korah's ostentatious exhibitionism captivating the consumerist masses",
    meta_bn: "সম্পদের বাহ্যিক চাকচিক্য দেখে সাধারণ মানুষ বিভ্রান্ত হয়, কিন্তু সচেতন জ্ঞানী ব্যক্তিরা এর পেছনের ক্ষণস্থায়িত্ব চিনে নেয়।",
    meta_en: "Public display of wealth generates intense consumerist envy among individuals lacking spiritual discernment.",
    lexicon: "فِي زِينَتِهِ (fī zīnatihī): in his adornment; الْحَيَاةَ الدُّنْيَا: the worldly life; حَظٍّ عَظِيمٍ: great fortune."
  },
  84: {
    bn: "যে ব্যক্তি পরম গঠনমূলক সৎকর্ম নিয়ে উপস্থিত হবে, তার জন্য রয়েছে তার চেয়েও বহুগুণ উৎকৃষ্ট প্রতিদান; আর যে ব্যক্তি ধ্বংসাত্মক মন্দ কাজ নিয়ে উপস্থিত হবে, তবে যারা মন্দ কাজ করেছে তাদেরকে কেবল তাদের কৃতকর্মের সমানই সুনির্দিষ্ট প্রতিদান দেওয়া হবে, কোনো অবিচার করা হবে না।",
    en: "Whoever arrives with a constructive righteous deed will receive reward far superior to it; and whoever arrives with an evil deed, those who committed destructive evils will be penalized only to the exact measure of what they deliberately perpetrated.",
    core_bn: "ন্যায্য কর্মফল ও অসীম অনুগ্রহের নীতি",
    core_en: "Magnified recompense for virtue versus exact, proportional penalty for harm",
    meta_bn: "স্রষ্টার আইনে ভালো কাজের পুরস্কার বহু গুণে বৃদ্ধি পায়, কিন্তু অপরাধের শাস্তি কঠোরভাবে সমানুপাতিক রাখা হয়।",
    meta_en: "Cosmic justice operates on asymmetrically magnified rewards for constructive acts and strict parity for harm.",
    lexicon: "بِالْحَسَنَةِ: with good; خَيْرٌ مِّنْهَا: better than it; بِالسَّيِّئَةِ: with evil; مَا كَانُوا يَعْمَلُونَ: what they used to do."
  },
  85: {
    bn: "নিশ্চয়ই যিনি তোমার ওপর এই প্রামাণ্য কুরআনের সার্বিক বাস্তবায়ন ও প্রচারের বিধান অবধারিত করেছেন (ফারাদ্বা 'আলাইকাল কুরআন - faraḍa 'alayka l-qur'āna), তিনি অবশ্যই তোমাকে এক বিজয়ী প্রত্যাবর্তনস্থলে (ইলা মা'আদ - ilā ma'ād) ফিরিয়ে আনবেন; তুমি বলো: 'আমার প্রতিপালকই সবচেয়ে ভালো জানেন কে বাস্তব হেদায়াত নিয়ে এসেছে আর কে সুস্পষ্ট বিভ্রান্তির অন্ধত্বে নিমজ্জিত রয়েছে।'",
    en: "Indeed, He who mandated upon you the mission of the Quran will inevitably return you to a triumphant destination of return; say: 'My Sustainer is fully aware of who brings true guidance and who is mired in manifest error.'",
    core_bn: "কুরআনের দায়িত্ব ও বিজয়ী প্রত্যাবর্তনের প্রতিশ্রুতি",
    core_en: "Mandate of the Quran ensuring historic triumph and homecoming to the ultimate sanctuary",
    meta_bn: "সত্যের সংগ্রামে দেশত্যাগী হলেও দায়িত্বশীল নেতাকে বিজয়ের বেশে স্বদেশ ও চূড়ান্ত মর্যাদায় ফিরিয়ে আনা স্রষ্টার অমোঘ অঙ্গীকার।",
    meta_en: "Commitment to the divine mandate guarantees historical vindication and triumphant return from exile.",
    lexicon: "فَرَضَ عَلَيْكَ الْقُرْآنَ: mandated upon you the Quran; لَرَادُّكَ إِلَىٰ مَعَادٍ: will return you to destination; ضَلَالٍ مُّبِينٍ: clear error."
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
console.log(`Successfully updated ${count} ayahs in Surah 28 Part 2.`);

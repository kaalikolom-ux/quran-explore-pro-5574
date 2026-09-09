const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/18.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  78: {
    modern_translation_bn: "তিনি বললেন: ‘এটিই হলো আমার এবং আপনার মধ্যকার চূড়ান্ত বিচ্ছেদ রেখা (قَالَ هَـٰذَا فِرَاقُ بَيْنِى وَبَيْنِكَ); অচিরেই আমি আপনার কাছে সেই সমস্ত ঘটনার অভ্যন্তরীণ বিজ্ঞান ও ব্যাখ্যা প্রকাশ করছি—যেসব বিষয়ে আপনি ধৈর্য ধারণ করতে সক্ষম হননি (سَأُنَبِّئُكَ بِتَأْوِيلِ مَا لَمْ تَسْتَطِع عَّلَيْهِ صَبْرًا)!’",
    modern_translation_en: "He announced: 'This marks the definitive boundary of parting between me and you (قَالَ هَـٰذَا فِرَاقُ بَيْنِى وَبَيْنِكَ); I shall now disclose unto you the underlying systemic reality and interpretation of that which you could not endure with patience (سَأُنَبِّئُكَ بِتَأْوِيلِ مَا لَمْ تَسْتَطِع عَّلَيْهِ صَبْرًا)!'",
    core_meaning_bn: "মুসা ও খিদরের বিচ্ছেদ এবং অঘটনের পেছনের ঐশী বিজ্ঞান ও রহস্য উন্মোচনের সূচনা।",
    core_meaning_en: "Formal boundary of parting followed by the comprehensive disclosure of high-order systemic teleology behind the observed paradoxes.",
    meta_bn: "Comprehensive Disclosure of Non-Linear Teleology",
    meta_en: "Comprehensive Disclosure of Non-Linear Teleology",
    lexicon_modern_notes: "ফিরাক্বু বাইনী ওয়া বাইনিক (فِرَاقُ بَيْنِى وَبَيْنِكَ - আমার ও আপনার মাঝে বিচ্ছেদ)। বি-তা’বীল (بِتَأْوِيلِ - অন্তর্নিহিত পরম কার্যকারণ ও সত্য রূপ)।"
  },
  81: {
    modern_translation_bn: "‘সুতরাং আমরা চেয়েছিলাম যে—তাদের সুপ্রীম সিস্টেম আর্কিটেক্ট যেন তাদেরকে সেই ক্ষতিকর সন্তানের পরিবর্তে এমন এক উত্তরাধিকারী দান করেন, যে হবে আত্মিক ও নৈতিক পবিত্রতায় বহুগুণ উন্নত (خَيْرًۭا مِّنْهُ زَكَوٰةًۭ) এবং মাতা-পিতার প্রতি স্নেহ ও করুণায় সর্বাধিক নিবেদিত (وَأَقْرَبَ رُحْمًۭا)!’",
    modern_translation_en: "'So we desired that their Supreme System Architect should substitute for them in his place a genetic progeny far superior in moral purity and systemic integrity (خَيْرًۭا مِّنْهُ زَكَوٰةًۭ), and closer in filial affection and restorative compassion (وَأَقْرَبَ رُحْمًۭا)!'",
    core_meaning_bn: "অসৎ সন্তানের স্থলে পবিত্র ও মমতাময় সন্তান প্রতিস্থাপনের মাধ্যমে পিতা-মাতাকে সুরক্ষা দান।",
    core_meaning_en: "Systemic lineage substitution: replacing an entropic, destructive node with a biochemically and morally pure heir.",
    meta_bn: "Systemic Lineage Substitution and Filial Equilibrium",
    meta_en: "Systemic Lineage Substitution and Filial Equilibrium",
    lexicon_modern_notes: "যাকাহ (زَكَوٰةًۭ - নৈতিক ও আত্মিক পবিত্রতা)। আক্বরাবা রুহমা (وَأَقْرَبَ رُحْمًۭا - দয়া ও মমতায় অধিক নিকটবর্তী)।"
  },
  82: {
    modern_translation_bn: "‘আর সেই প্রাচীরটির বিষয় হলো—সেটি ছিল নগরীর দুজন পিতৃহীন এতিম কিশোরের (وَأَمَّا ٱلْجِدَارُ فَكَانَ لِغُلَـٰمَيْنِ يَتِيمَيْنِ فِى ٱلْمَدِينَةِ), এবং তার ভূগর্ভস্থ পাদদেশে তাদের জন্য সংরক্ষিত ছিল একটি মহামূল্যবান গুপ্তধন ভাণ্ডার (وَكَانَ تَحْتَهُۥ كَنزٌۭ لَّهُمَا); আর তাদের পিতা ছিল একজন অত্যন্ত সৎকর্মশীল ও ভারসাম্যপূর্ণ মানুষ (وَكَانَ أَبُوهُمَا صَـٰلِحًۭا); অতএব তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট চাইলেন যে—তারা উভয়ে যেন তাদের পূর্ণাঙ্গ যৌবন ও শারীরিক সক্ষমতায় উপনীত হয় (أَن يَبْلُغَآ أَشُدَّهُمَا), এবং তাদের সুপ্রীম আর্কিটেক্টের বিশেষ রহমতে নিজেদের সংরক্ষিত সম্পদ নিজেরাই উত্তোলন করে নেয় (وَيَسْتَخْرِجَا كَنزَهُمَا رَحْمَةًۭ مِّن رَّبِّكَ); আর আমি নিজ ইচ্ছামতো বা স্বাধীন খেয়ালে এসব কিছুই করিনি (وَمَا فَعَلْتُهُۥ عَنْ أَمْرِى); এটিই হলো সেই সমস্ত বিষয়ের অভ্যন্তরীণ বৈজ্ঞানিক বাস্তবতা—যার ওপর আপনি ধৈর্য বজায় রাখতে পারেননি (ذَٰلِكَ تَأْوِيلُ مَا لَمْ تَسْطِع عَّلَيْهِ صَبْرًۭا)!’",
    modern_translation_en: "'And as for the masonry wall—it belonged to two orphaned youths in the city (وَأَمَّا ٱلْجِدَارُ فَكَانَ لِغُلَـٰمَيْنِ يَتِيمَيْنِ فِى ٱلْمَدِينَةِ), and beneath its geological base lay a preserved economic reserve belonging to them (وَكَانَ تَحْتَهُۥ كَنزٌۭ لَّهُمَا); and their father had been a righteous, aligned node (وَكَانَ أَبُوهُمَا صَـٰلِحًۭا); so your Supreme System Architect willed that they should attain full physical maturity (أَن يَبْلُغَآ أَشُدَّهُمَا) and unearth their treasure as a direct mercy from your Lord (وَيَسْتَخْرِجَا كَنزَهُمَا رَحْمَةًۭ مِّن رَّبِّكَ); and I did not execute any of this of my own autonomous initiative (وَمَا فَعَلْتُهُۥ عَنْ أَمْرِى); that is the definitive systemic rationale of that which you could not endure with patience (ذَٰلِكَ تَأْوِيلُ مَا لَمْ تَسْطِع عَّلَيْهِ صَبْرًۭا)!'",
    core_meaning_bn: "প্রাচীর মেরামতের রহস্য: এতিমদের গুপ্তধন সংরক্ষণ, সৎ পিতার প্রতিদান এবং ঐশী আদেশের অধীনতা।",
    core_meaning_en: "Structural engineering preserving orphaned economic capital due to ancestral righteousness, executing divine mandate without personal autonomy.",
    meta_bn: "Intergenerational Capital Preservation and Divine Command Execution",
    meta_en: "Intergenerational Capital Preservation and Divine Command Execution",
    lexicon_modern_notes: "কানয (كَنزٌۭ - সংরক্ষিত সম্পদ/গুপ্তধন)। ইয়াবলুগা আশুদ্দাহুমা (أَن يَبْلُغَآ أَشُدَّهُمَا - পূর্ণ বয়ঃপ্রাপ্তি ও শক্তিতে পৌঁছা)। মা ফা‘আলতুহু ‘আন আমরী (وَمَا فَعَلْتُهُۥ عَنْ أَمْرِى - আমি নিজের ইচ্ছায় কিছু করিনি)।"
  },
  83: {
    modern_translation_bn: "আর তারা তোমার কাছে যুলকারনাইন ও তার বৈজ্ঞানিক অভিযানের ইতিহাস সম্পর্কে জিজ্ঞাসা করে (وَيَسْـَٔلُونَكَ عَن ذِى ٱلْقَرْنَيْنِ); বলো: ‘আমি অচিরেই তোমাদের কাছে তার বাস্তব ঐতিহাসিক স্মৃতি ও তথ্যবৃত্তান্ত পাঠ করে শোনাব (قُلْ سَأَتْلُوا۟ عَلَيْكُم مِّنْهُ ذِكْرًا)!’",
    modern_translation_en: "And they question you concerning Dhul-Qarnayn (the Possessor of the Two Cosmic Horns / Epochs) and his expeditions (وَيَسْـَٔلُونَكَ عَن ذِى ٱلْقَرْنَيْنِ); proclaim: 'I will now recite unto you a historical transmission and scientific memory concerning him (قُلْ سَأَتْلُوا۟ عَلَيْكُم مِّنْهُ ذِكْرًا)!'",
    core_meaning_bn: "যুলকারনাইনের প্রযুক্তি ও অভিযানের ইতিহাস বর্ণনার সূচনা।",
    core_meaning_en: "Initiating the historical transmission detailing the technological and geopolitical expeditions of Dhul-Qarnayn.",
    meta_bn: "The Historical Record of Dhul-Qarnayn's Expeditions",
    meta_en: "The Historical Record of Dhul-Qarnayn's Expeditions",
    lexicon_modern_notes: "যিল-ক্বারনাইন (ذِى ٱلْقَرْنَيْنِ - দুই শৃঙ্গ/দুই দিগন্তজয়ী প্রতাপশালী বাদশাহ)। যিকর (ذِكْرًا - ঐতিহাসিক বিবরণ ও গুরুত্বপূর্ণ তথ্য)।"
  },
  84: {
    modern_translation_bn: "নিশ্চয়ই আমরা তাকে এই পার্থিব গ্রহে বিশাল ক্ষমতা, উন্নত প্রযুক্তি ও টেকসই শাসনক্ষমতা প্রদান করেছিলাম (إِنَّا مَكَّنَّا لَهُۥ فِى ٱلْأَرْضِ), এবং তাকে প্রতিটি উদ্দেশ্য বাস্তবায়নের জন্য বিজ্ঞানসম্মত পথ, প্রযুক্তি ও উপযুক্ত মাধ্যম সরবরাহ করেছিলাম (وَءَاتَيْنَـٰهُ مِن كُلِّ شَىْءٍۢ سَبَبًۭا)!",
    modern_translation_en: "Verily, We established his sovereignty and technological dominion firmly across the terrestrial earth (إِنَّا مَكَّنَّا لَهُۥ فِى ٱلْأَرْضِ), and We endowed him with scientific means, logistical pathways, and engineering instruments for every intended objective (وَءَاتَيْنَـٰهُ مِن كُلِّ شَىْءٍۢ سَبَبًۭا)!",
    core_meaning_bn: "যুলকারনাইনকে দেওয়া পার্থিব কর্তৃত্ব, উন্নত বৈজ্ঞানিক মাধ্যম ও প্রকৌশলগত সক্ষমতা।",
    core_meaning_en: "Technological enablement: granting sovereign geopolitical authority supported by comprehensive instrumental engineering means (Sabab).",
    meta_bn: "Technological Dominion and Instrumental Means",
    meta_en: "Technological Dominion and Instrumental Means",
    lexicon_modern_notes: "মাক্কান্না লাহু (مَكَّنَّا لَهُۥ - আমরা তাকে কর্তৃত্ব ও সক্ষমতা দিয়েছিলাম)। সাবাবা (سَبَبًۭا - বিজ্ঞানসম্মত উপায়, মাধ্যম ও প্রযুক্তিগত পথ)।"
  },
  85: {
    modern_translation_bn: "অতঃপর সে একটি সুনির্দিষ্ট বিজ্ঞানসম্মত উপায় ও লজিস্টিক পথ অবলম্বন করে যাত্রা শুরু করল (فَأَتْبَعَ سَبَبًا)!",
    modern_translation_en: "So he pursued a calculated scientific vector and logistical trajectory (فَأَتْبَعَ سَبَبًا)!",
    core_meaning_bn: "সুনির্দিষ্ট বৈজ্ঞানিক পরিকল্পনা ও পথ ধরে যুলকারনাইনের অভিযান শুরু।",
    core_meaning_en: "Following a dedicated logistical and geographic trajectory toward the Western coordinates.",
    meta_bn: "Dedicated Trajectory Toward Western Coordinates",
    meta_en: "Dedicated Trajectory Toward Western Coordinates",
    lexicon_modern_notes: "ফা-আতবা‘আ সাবাবা (فَأَتْبَعَ سَبَبًا - একটি সুনির্দিষ্ট বিজ্ঞানসম্মত পথ অবলম্বন করল)।"
  },
  86: {
    modern_translation_bn: "চলতে চলতে যখন সে পশ্চিম দিগন্তে সূর্যাস্তের সর্বশেষ ভৌগোলিক সীমায় পৌঁছাল (حَتَّىٰٓ إِذَا بَلَغَ مَغْرِبَ ٱلشَّمْسِ), তখন সে সূর্যকে আপাতদৃষ্টিতে এক অন্ধকার পলিমাটি ও খনিজসমৃদ্ধ উষ্ণ জলাধারে অস্তমিত হতে দেখতে পেল (وَجَدَهَا تَغْرُبُ فِى عَيْنٍ حَمِئَةٍۢ), এবং সে তার উপকূলে একটি জনগোষ্ঠীর সাক্ষাৎ পেল (وَوَجَدَ عِندَهَا قَوْمًۭا); আমরা বললাম: ‘হে যুলকারনাইন! তুমি ইচ্ছা করলে এদের ওপর শক্তি প্রয়োগ করে শাস্তি দিতে পারো, অথবা তাদের প্রতি সুন্দর কল্যাণমূলক আচরণের নীতি গ্রহণ করতে পারো (إِمَّآ أَن تُعَذِّبَ وَإِمَّآ أَن تَتَّخِذَ فِيهِمْ حُسْنًۭا)!’",
    modern_translation_en: "Until, when he reached the westernmost optical horizon of the setting sun (حَتَّىٰٓ إِذَا بَلَغَ مَغْرِبَ ٱلشَّمْسِ), he perceived it setting into a dark, mineral-rich thermal muddy spring (وَجَدَهَا تَغْرُبُ فِى عَيْنٍ حَمِئَةٍۢ), and discovered near its shores a human community (وَوَجَدَ عِندَهَا قَوْمًۭا); We commanded: 'O Dhul-Qarnayn! Either you execute corrective discipline upon them, or adopt toward them an optimal standard of noble benevolence (إِمَّآ أَن تُعَذِّبَ وَإِمَّآ أَن تَتَّخِذَ فِيهِمْ حُسْنًۭا)!'",
    core_meaning_bn: "পশ্চিম প্রান্তে অন্ধকার জলাধারের তীরে সূর্যাস্তের ভৌগোলিক দৃশ্য এবং শাসনকার্যে ন্যায়বিচার ও অনুগ্রহের স্বাধীনতা।",
    core_meaning_en: "Optical perspective of sunset over a dark mineral-rich thermal coastline, paired with judicial authority to discipline or rehabilitate the population.",
    meta_bn: "Optical Perspective of Coastal Horizon and Judicial Choice",
    meta_en: "Optical Perspective of Coastal Horizon and Judicial Choice",
    lexicon_modern_notes: "মাগরিবাশ শামস (مَغْرِبَ ٱلشَّمْسِ - সূর্যাস্তের পশ্চিম দিগন্ত)। ‘আইনিন হামি’য়াহ (عَيْنٍ حَمِئَةٍۢ - কাদা ও খনিজযুক্ত অন্ধকারাচ্ছন্ন জলাশয়/সমুদ্র উপকূল)। হুসনা (حُسْنًۭا - কল্যাণ ও সুন্দর আচরণ)।"
  },
  87: {
    modern_translation_bn: "সে বলল: ‘যে ব্যক্তি অবিচার ও সীমালঙ্ঘন করবে আমরা অচিরেই তাকে পার্থিব শাস্তি দেব (أَمَّا مَن ظَلَمَ فَسَوْفَ نُعَذِّبُهُۥ); তারপর তাকে তার সুপ্রীম সিস্টেম আর্কিটেক্টের দিকে ফিরিয়ে নেওয়া হবে, তখন তিনি তাকে এক চরম ভয়াবহ ও অশ্রুতপূর্ব কারেক্টিভ শাস্তি প্রদান করবেন (ثُمَّ يُرَدُّ إِلَىٰ رَبِّهِۦ فَيُعَذِّبُهُۥ عَذَابًۭا نُّكْرًۭا)!’",
    modern_translation_en: "He declared: 'As for the one who commits systemic transgression and injustice, we shall immediately subject him to corrective discipline (أَمَّا مَن ظَلَمَ فَسَوْفَ نُعَذِّبُهُۥ); then he will be returned unto his Supreme System Architect, Who will inflict upon him an unprecedented, catastrophic retribution (ثُمَّ يُرَدُّ إِلَىٰ رَبِّهِۦ فَيُعَذِّبُهُۥ عَذَابًۭا نُّكْرًۭا)!'",
    core_meaning_bn: "অন্যায়কারীদের বিরুদ্ধে পার্থিব আইন প্রয়োগ এবং পরকালে তাদের চরম শাস্তির ঘোষণা।",
    core_meaning_en: "Dual-tier accountability: immediate terrestrial legal enforcement followed by universal eschatological reckoning.",
    meta_bn: "Dual-Tier Legal Accountability and Systemic Retribution",
    meta_en: "Dual-Tier Legal Accountability and Systemic Retribution",
    lexicon_modern_notes: "নু‘আযযিবুহু (نُعَذِّبُهُۥ - আমরা তাকে শাস্তি দেব)। ‘আযাবান নুকরা (عَذَابًۭا نُّكْرًۭا - চরম কঠোর ও অশ্রুতপূর্ব শাস্তি)।"
  },
  88: {
    modern_translation_bn: "‘আর যে ব্যক্তি সত্যে একাত্ম হয়ে বিশ্বাস স্থাপন করবে এবং সুষম ও ভারসাম্যপূর্ণ কর্ম সম্পাদন করবে (وَأَمَّا مَنْ ءَامَنَ وَعَمِلَ صَـٰلِحًۭا)—তার জন্য রয়েছে সর্বোত্তম শুভ প্রতিদান (فَلَهُۥ جَزَآءً ٱلْحُسْنَىٰ); এবং আমরা আমাদের প্রশাসনিক নির্দেশে তার ওপর কেবল সহজ ও স্বাচ্ছন্দ্যপূর্ণ দায়িত্ব অর্পণ করব (وَسَنَقُولُ لَهُۥ مِنْ أَمْرِنَا يُسْرًۭا)!’",
    modern_translation_en: "'But as for whoever synchronizes faith and executes constructive, balanced deeds (وَأَمَّا مَنْ ءَامَنَ وَعَمِلَ صَـٰلِحًۭا)—theirs shall be an optimal, magnificent reward (فَلَهُۥ جَزَآءً ٱلْحُسْنَىٰ); and We shall command for them from Our operational decrees only ease, dignity, and facilitation (وَسَنَقُولُ لَهُۥ مِنْ أَمْرِنَا يُسْرًۭا)!'",
    core_meaning_bn: "সৎকর্মশীলদের জন্য উত্তম পুরস্কার এবং রাষ্ট্রে তাদের জন্য সহজ ও মর্যাদাপূর্ণ নিয়ম জারি রাখা।",
    core_meaning_en: "Positive governance: rewarding moral and productive alignment while easing regulatory compliance for constructive citizens.",
    meta_bn: "Positive Governance and Regulatory Facilitation",
    meta_en: "Positive Governance and Regulatory Facilitation",
    lexicon_modern_notes: "জাযা’আল হুসনা (جَزَآءً ٱلْحُسْنَىٰ - সর্বোত্তম প্রতিদান)। ইউসরা (يُسْرًۭا - সহজতা ও স্বাচ্ছন্দ্য)।"
  },
  89: {
    modern_translation_bn: "অতঃপর সে পুনরায় আরেকটি বিজ্ঞানসম্মত মাধ্যম ও লজিস্টিক পথ ধরে অগ্রসর হলো (ثُمَّ أَتْبَعَ سَبَبًا)!",
    modern_translation_en: "Then he pursued a secondary technological and geographic trajectory (ثُمَّ أَتْبَعَ سَبَبًا)!",
    core_meaning_bn: "পূর্ব দিগন্তের উদ্দেশ্যে দ্বিতীয় বৈজ্ঞানিক অভিযানের সূচনা।",
    core_meaning_en: "Executing the second navigational vector toward the Eastern geographic coordinates.",
    meta_bn: "Navigational Vector Toward Eastern Coordinates",
    meta_en: "Navigational Vector Toward Eastern Coordinates",
    lexicon_modern_notes: "ছুম্মা আতবা‘আ সাবাবা (ثُمَّ أَتْبَعَ سَبَبًا - অতঃপর সে আরেকটি পথ ও প্রযুক্তি অনুসরণ করল)।"
  },
  90: {
    modern_translation_bn: "চলতে চলতে যখন সে পূর্ব দিগন্তে সূর্যোদয়ের ভৌগোলিক অঞ্চলে উপনীত হলো (حَتَّىٰٓ إِذَا بَلَغَ مَطْلِعَ ٱلشَّمْسِ), তখন সে সূর্যকে এমন এক জনগোষ্ঠীর ওপর উদিত হতে দেখতে পেল—যাদের জন্য আমরা তীব্র সূর্যরশ্মি ও রেডিয়েশন থেকে বাঁচার কোনো প্রাকৃতিক আড়াল বা সুরক্ষাকবচ তৈরি করিনি (لَمْ نَجْعَل لَّهُم مِّن دُونِهَا سِتْرًۭا)!",
    modern_translation_en: "Until, when he reached the eastern horizon of sunrise (حَتَّىٰٓ إِذَا بَلَغَ مَطْلِعَ ٱلشَّمْسِ), he discovered it rising upon a community for whom We had provided zero natural canopy or atmospheric shield against solar radiation (لَمْ نَجْعَل لَّهُم مِّن دُونِهَا سِتْرًۭا)!",
    core_meaning_bn: "অনাবৃত ভূখণ্ডে সূর্যালোক ও চরম সৌর বিকিরণের মুখোমুখি এক আদিম জনগোষ্ঠীর বাস্তব ভৌগোলিক চিত্র।",
    core_meaning_en: "Exposure to intense direct solar radiation in an unshielded geographical zone lacking vegetative or topographical cover.",
    meta_bn: "Intense Solar Radiation in Unshielded Biomes",
    meta_en: "Intense Solar Radiation in Unshielded Biomes",
    lexicon_modern_notes: "মাত্বলি‘আশ শামস (مَطْلِعَ ٱلشَّمْسِ - সূর্যোদয়ের পূর্ব সীমানা)। সিতরা (سِتْرًۭا - আড়াল, ছাদ বা প্রতিরক্ষামূলক ক্যানোপি)।"
  },
  91: {
    modern_translation_bn: "প্রকৃত ঘটনা ছিল এমনই; এবং তার কাছে যা কিছু প্রযুক্তি ও সক্ষমতা ছিল—আমরা তার সামগ্রিক তথ্য সম্পর্কে পূর্ণাঙ্গভাবে অবহিত ছিলাম (وَقَدْ أَحَطْنَا بِمَا لَدَيْهِ خُبْرًۭا)!",
    modern_translation_en: "Thus it was; and We fully encompassed with total informational omniscience all the technological and strategic capabilities he possessed (وَقَدْ أَحَطْنَا بِمَا لَدَيْهِ خُبْرًۭا)!",
    core_meaning_bn: "যুলকারনাইনের সমুদয় শক্তি ও অভিযানের ওপর আল্লাহর সার্বক্ষণিক পর্যবেক্ষণ ও নিয়ন্ত্রণ।",
    core_meaning_en: "Comprehensive divine monitoring encompassing all technical capabilities and resources at the commander's disposal.",
    meta_bn: "Comprehensive Informational Monitoring of Imperial Power",
    meta_en: "Comprehensive Informational Monitoring of Imperial Power",
    lexicon_modern_notes: "আহাত্বনা (أَحَطْنَا - আমরা পরিবেষ্টন করে রেখেছিলাম)। খুবরা (خُبْرًۭا - সার্বিক তথ্য ও অভিজ্ঞতা)।"
  },
  92: {
    modern_translation_bn: "অতঃপর সে আবারও আরেকটি প্রকৌশলগত মাধ্যম ও লজিস্টিক পথ ধরে অগ্রসর হলো (ثُمَّ أَتْبَعَ سَبَبًا)!",
    modern_translation_en: "Then he pursued a tertiary engineering and logistical vector (ثُمَّ أَتْبَعَ سَبَبًا)!",
    core_meaning_bn: "উত্তর দিকে পাহাড়ি উপত্যকার উদ্দেশ্যে তৃতীয় অভিযানের সূচনা।",
    core_meaning_en: "Initiating the third strategic vector toward the mountain passes.",
    meta_bn: "Strategic Vector Toward Mountain Passes",
    meta_en: "Strategic Vector Toward Mountain Passes",
    lexicon_modern_notes: "ছুম্মা আতবা‘আ সাবাবা (ثُمَّ أَتْبَعَ سَبَبًا - অতঃপর সে আরেকটি পথ অনুসরণ করল)।"
  },
  93: {
    modern_translation_bn: "চলতে চলতে যখন সে দুটি বিশালাকার পর্বতমালার সংযোগস্থলে উপনীত হলো (حَتَّىٰٓ إِذَا بَلَغَ بَيْنَ ٱلسَّدَّيْنِ), তখন সে তাদের পাদদেশে এমন এক জনবসতির সাক্ষাৎ পেল—যারা উন্নত ভাষা বা জটিল বাক্য সহজে বুঝতে পারত না (لَّا يَكَادُونَ يَفْقَهُونَ قَوْلًۭا)!",
    modern_translation_en: "Until, when he arrived between the two massive mountain barriers (حَتَّىٰٓ إِذَا بَلَغَ بَيْنَ ٱلسَّدَّيْنِ), he discovered behind them a population who could barely comprehend standard linguistic discourse (لَّا يَكَادُونَ يَفْقَهُونَ قَوْلًۭا)!",
    core_meaning_bn: "দুই পর্বতমালার মধ্যবর্তী সংকীর্ণ গিরিপথে এক ভাষাগতভাবে বিচ্ছিন্ন জনগোষ্ঠীর সন্ধান।",
    core_meaning_en: "Geographical chokepoint between two natural mountain barriers inhabited by a linguistically isolated community.",
    meta_bn: "Geographical Chokepoint and Linguistic Isolation",
    meta_en: "Geographical Chokepoint and Linguistic Isolation",
    lexicon_modern_notes: "বাইনাছ-সাদ্দাইন (بَيْنَ ٱلسَّدَّيْنِ - দুটি পাহাড়ের মধ্যবর্তী গিরিপথ/বাঁধ)। লা ইয়াক্বাদূনা ইয়াফক্বাহূনা ক্বাওলা (لَّا يَكَادُونَ يَفْقَهُونَ قَوْلًۭا - কথাবাৰ্তা সহজে বুঝতে পারে না)।"
  },
  94: {
    modern_translation_bn: "তারা আবেদন করে বলল: ‘হে যুলকারনাইন! নিশ্চয়ই ইয়াজুজ ও মাজুজ এই ভূখণ্ডে চরম বিশৃঙ্খলা ও ধ্বংসযজ্ঞ সৃষ্টি করছে (إِنَّ يَأْجُوجَ وَمَأْجُوجَ مُفْسِدُونَ فِى ٱلْأَرْضِ); অতএব আমরা কি আপনাকে অর্থনৈতিক কর ও ফান্ড সরবরাহ করব—যাতে আপনি আমাদের এবং তাদের মাঝখানে একটি সুরক্ষিত প্রাচীর ও প্রতিরক্ষা বাঁধ নির্মাণ করে দেবেন (عَلَىٰٓ أَن تَجْعَلَ بَيْنَنَا وَبَيْنَهُمْ سَدًّۭا)?’",
    modern_translation_en: "They petitioned: 'O Dhul-Qarnayn! Verily, Gog and Magog are entropic corruptors executing severe havoc across the land (إِنَّ يَأْجُوجَ وَمَأْجُوجَ مُفْسِدُونَ فِى ٱلْأَرْضِ); so may we provide you economic taxation and funding—upon condition that you construct between us and them an impenetrable defensive barrier (عَلَىٰٓ أَن تَجْعَلَ بَيْنَنَا وَبَيْنَهُمْ سَدًّۭا)?'",
    core_meaning_bn: "ইয়াজুজ-মাজুজের ধ্বংসযজ্ঞ থেকে বাঁচার জন্য বাঁধ নির্মাণের উদ্দেশ্যে করের প্রস্তাব।",
    core_meaning_en: "Petitioning for geopolitical protection: offering taxation to construct an engineering barrier against barbarian raids.",
    meta_bn: "Petition for Engineering Barrier Against Invasions",
    meta_en: "Petition for Engineering Barrier Against Invasions",
    lexicon_modern_notes: "ইয়া’জূজা ওয়া মা’জূজ (يَأْجُوجَ وَمَأْجُوجَ - অতি-আক্রমণাত্মক এন্ট্রপিক উপজাতি)। মুফসিদূনা ফিল আরদ্ব (مُفْسِدُونَ فِى ٱلْأَرْضِ - জমিনে বিপর্যয় ও ধ্বংস সৃষ্টিকারী)। সাদ্দা (سَدًّۭا - শক্ত প্রতিবন্ধক বা প্রাচীর)।"
  },
  95: {
    modern_translation_bn: "সে বলল: ‘আমার সুপ্রীম সিস্টেম আর্কিটেক্ট আমাকে যে প্রযুক্তি, শক্তি ও সম্পদ দিয়েছেন তা-ই বহুগুণ উৎকৃষ্ট (مَا مَكَّنِّى فِيهِ رَبِّى خَيْرٌۭ); অতএব তোমরা আমাকে শারীরিক শ্রমশক্তি ও কারিগরি সহায়তা দিয়ে সাহায্য করো (فَأَعِينُونِى بِقُوَّةٍ), আমি তোমাদের এবং তাদের মাঝখানে এক সুদৃঢ় যৌগিক প্রতিরক্ষা প্রাচীর গড়ে দেব (أَجْعَلْ بَيْنَكُمْ وَبَيْنَهُمْ رَدْمًا)!’",
    modern_translation_en: "He replied: 'That wherewith my Supreme System Architect has empowered and technological endowed me is vastly superior to your tax (مَا مَكَّنِّى فِيهِ رَبِّى خَيْرٌۭ); so assist me with physical manpower and mechanical labor (فَأَعِينُونِى بِقُوَّةٍ), and I shall erect between you and them an impregnable composite reinforced barrier (أَجْعَلْ بَيْنَكُمْ وَبَيْنَهُمْ رَدْمًا)!'",
    core_meaning_bn: "ট্যাক্স প্রত্যাখ্যান করে স্বাবলম্বী মানবশক্তি ও প্রযুক্তি নিয়ে এক সুবিশাল প্রতিরক্ষা বাঁধ নির্মাণের ঘোষণা।",
    core_meaning_en: "Altruistic public engineering: declining monetary taxation while organizing collaborative manual and technical force to build a massive composite rampart (Radm).",
    meta_bn: "Collaborative Engineering and Composite Rampart Construction",
    meta_en: "Collaborative Engineering and Composite Rampart Construction",
    lexicon_modern_notes: "ফা-আ‘ঈনূনী বি-ক্বুওয়াহ (فَأَعِينُونِى بِقُوَّةٍ - আমাকে কায়িক ও যন্ত্রশক্তি দিয়ে সাহায্য করো)। রাদমা (رَدْمًا - বহুস্তরী পুরু ও অবিচ্ছেদ্য মহাপ্রাচীর)।"
  },
  96: {
    modern_translation_bn: "‘তোমরা আমার কাছে লোহার ভারী স্ল্যাব ও পাত নিয়ে এসো (ءَاتُونِى زُبَرَ ٱلْحَدِيدِ)!’ অবশেষে যখন সে দুই পর্বতমালার মাঝখানের শূন্যস্থান পূর্ণ করে সমতল করে দিল, তখন সে বলল: ‘হাপরে প্রচণ্ড দম দাও ও বাতাস পাম্প করো (ٱنفُخُوا۟)!’ অবশেষে যখন সে উত্তাপে লোহাকে জ্বলন্ত আগুনের মতো লাল করে ফেলল, তখন সে বলল: ‘আমার কাছে নিয়ে এসো, আমি এর ওপর গলিত তামা ও ব্রোঞ্জের প্রলেপ ঢেলে দেব (ءَاتُونِىٓ أُفْرِغْ عَلَيْهِ قِطْرًۭا)!’",
    modern_translation_en: "'Bring me massive ingots and blocks of iron (ءَاتُونِى زُبَرَ ٱلْحَدِيدِ)!' Until, when he had completely leveled the chasm flush between the two mountain cliffs, he ordered: 'Pump the blast furnace bellows with intense air (ٱنفُخُوا۟)!' Until, when he had rendered the iron glowing red hot like fire, he commanded: 'Bring me molten copper, that I may pour it over the structure to alloy and bond it (ءَاتُونِىٓ أُفْرِغْ عَلَيْهِ قِطْرًۭا)!'",
    core_meaning_bn: "লোহার পাত ও গলিত তামার সংকর ধাতুর প্রলেপ দিয়ে দুর্ভেদ্য জারণরোধী প্রাচীর তৈরির উন্নত ধাতুবিদ্যা ও মেটালার্জি।",
    core_meaning_en: "Advanced metallurgy: forging a massive steel-reinforced barrier coated in molten copper to form a non-corrosive, impenetrable alloyed rampart.",
    meta_bn: "Advanced Metallurgy and Non-Corrosive Alloyed Rampart",
    meta_en: "Advanced Metallurgy and Non-Corrosive Alloyed Rampart",
    lexicon_modern_notes: "যুবরাল হাদীদ (زُبَرَ ٱلْحَدِيدِ - লোহার ভারী ব্লক বা পিণ্ড)। উনফুখূ (ٱنفُخُوا۟ - হাপরে ফুঁক বা বাতাস দিয়ে তাপ বাড়াও)। ক্বিত্বর (قِطْرًۭا - গলিত তামা বা ব্রোঞ্জ)।"
  },
  97: {
    modern_translation_bn: "অতঃপর তারা (ইয়াজুজ-মাজুজ) এর উপরিভাগে আরোহণ করতেও সক্ষম হলো না (فَمَا ٱسْطَـٰعُوٓا۟ أَن يَظْهَرُوهُ), এবং না তারা এতে কোনো ছিদ্র বা ফাটল তৈরি করতে সক্ষম হলো (وَمَا ٱسْتَطَـٰعُوا۟ لَهُۥ نَقْبًۭا)!",
    modern_translation_en: "Consequently, they were utterly unable to scale its slippery vertical surface (فَمَا ٱسْطَـٰعُوٓا۟ أَن يَظْهَرُوهُ), nor did they possess the technical capacity to pierce or tunnel a breach through it (وَمَا ٱسْتَطَـٰعُوا۟ لَهُۥ نَقْبًۭا)!",
    core_meaning_bn: "প্রাচীরের উচ্চতা ও মসৃণ ধাতব কাঠামোর কারণে তা টপকানো কিংবা ছিদ্র করা ইয়াজুজ-মাজুজের পক্ষে অসম্ভব হওয়া।",
    core_meaning_en: "Structural impenetrability: the sheer smooth elevation prevented scaling, while the alloyed metallic density prevented mechanical boring.",
    meta_bn: "Structural Impenetrability and Mechanical Density",
    meta_en: "Structural Impenetrability and Mechanical Density",
    lexicon_modern_notes: "আই-ইয়াযহারূহু (أَن يَظْهَرُوهُ - তার ওপরে আরোহণ করতে)। নাক্ববা (نَقْبًۭا - ছিদ্র করা বা টানেল খোঁড়া)।"
  },
  98: {
    modern_translation_bn: "যুলকারনাইন বলল: ‘এটি হলো আমার সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে এক বিশেষ রহমত ও বৈজ্ঞানিক সুরক্ষা (قَالَ هَـٰذَا رَحْمَةٌۭ مِّن رَّبِّى); অতঃপর যখন আমার রবের প্রতিশ্রুত চূড়ান্ত ধ্বংস ও কিয়ামতের ক্ষণ সমুপস্থিত হবে, তখন তিনি একে চূর্ণবিচূর্ণ করে মাটির সাথে মিশিয়ে দেবেন (جَعَلَهُۥ دَكَّآءَ); আর আমার সুপ্রীম সিস্টেম আর্কিটেক্টের প্রতিশ্রুতি পরম অবধারিত সত্য (وَكَانَ وَعْدُ رَبِّى حَقًّۭا)!’",
    modern_translation_en: "He declared: 'This engineering triumph is a restorative mercy from my Supreme System Architect (قَالَ هَـٰذَا رَحْمَةٌۭ مِّن رَّبِّى); but when the promised epoch of my Lord arrives, He shall pulverize it completely into dust and rubble (جَعَلَهُۥ دَكَّآءَ); and the forecast of my Supreme System Architect is immutable objective truth (وَكَانَ وَعْدُ رَبِّى حَقًّۭا)!'",
    core_meaning_bn: "প্রযুক্তির সাফল্যকে আল্লাহর রহমত হিসেবে স্বীকৃতি এবং কিয়ামতের দিনে এই প্রাচীর গুঁড়ো হয়ে যাওয়ার অমোঘ ঘোষণা।",
    core_meaning_en: "Technological humility attributing success to divine favor, while acknowledging that even massive physical ramparts will collapse under ultimate eschatological cataclysm.",
    meta_bn: "Technological Humility and Eventual Eschatological Collapse",
    meta_en: "Technological Humility and Eventual Eschatological Collapse",
    lexicon_modern_notes: "ডাক্কা’আ (دَكَّآءَ - চূর্ণবিচূর্ণ ও সমতলে মিশিয়ে দেওয়া)। ওয়া‘দু রাব্বী হাক্বক্বা (وَكَانَ وَعْدُ رَبِّى حَقًّۭا - রবের প্রতিশ্রুতি অকাট্য সত্য)।"
  },
  99: {
    modern_translation_bn: "আর সেদিন আমরা তাদের উন্মুক্ত করে দেব—তারা একে অপরের ওপর বিক্ষুব্ধ উত্তাল তরঙ্গমালার মতো আছড়ে পড়বে (وَتَرَكْنَا بَعْضَهُمْ يَوْمَئِذٍۢ يَمُوجُ فِى بَعْضٍۢ); এবং শিঙ্গার মাধ্যমে মহাজাগতিক রেজোন্যান্স ও অ্যালার্ম বাজানো হবে (وَنُفِخَ فِى ٱلصُّورِ), অতঃপর আমরা তাদের সকলকে একটি কেন্দ্রীয় সমাবেশে পুঙ্খানুপুঙ্খভাবে একত্রিত করব (فَجَمَعْنَـٰهُمْ جَمْعًۭا)!",
    modern_translation_en: "And on that Day We shall leave them surging like chaotic turbulent ocean waves crashing against one another (وَتَرَكْنَا بَعْضَهُمْ يَوْمَئِذٍۢ يَمُوجُ فِى بَعْضٍۢ); and the Cosmic Resonant Horn will be sounded (وَنُفِخَ فِى ٱلصُّورِ), whereupon We shall gather and assemble them all into unified convergence (فَجَمَعْنَـٰهُمْ جَمْعًۭا)!",
    core_meaning_bn: "কিয়ামতে মানবজাতির উত্তাল সাগরের ঢেউয়ের মতো অস্থিরতা, শিঙ্গায় ফুঁক এবং সকলের মহাসমাবেশ।",
    core_meaning_en: "Chaotic fluidic turbulence of human populations colliding like storm surges, followed by acoustic resonance convergence of all conscious nodes.",
    meta_bn: "Chaotic Population Surges and Resonant Acoustic Convergence",
    meta_en: "Chaotic Population Surges and Resonant Acoustic Convergence",
    lexicon_modern_notes: "ইয়ামূজু ফী বা‘দ্ব (يَمُوجُ فِى بَعْضٍۢ - উত্তাল তরঙ্গের মতো একে অপরের ওপর পতিত হওয়া)। নুফিখা ফিস-সূর (وَنُفِخَ فِى ٱلصُّورِ - শিঙ্গায় মহাধ্বনি ফুঁকা হলো)।"
  },
  101: {
    modern_translation_bn: "যাদের দৃষ্টিশক্তি আমাদের কেন্দ্রীয় ডেটাব্যাংক ও স্মরণিকা বার্তা থেকে বিভ্রান্তিকর পর্দার আবরণে ঢাকা ছিল (ٱلَّذِينَ كَانَتْ أَعْيُنُهُمْ فِى غِطَآءٍ عَن ذِكْرِى), এবং যারা সত্যের অডিও সংকেত শুনতে শারীরিকভাবে সক্ষম হলেও মানসিকভাবে শুনতে পারছিল না (وَكَانُوا۟ لَا يَسْتَطِيعُونَ سَمْعًا)!",
    modern_translation_en: "Those whose optical perception remained screened beneath an impermeable veil obscuring My Remembrance (ٱلَّذِينَ كَانَتْ أَعْيُنُهُمْ فِى غِطَآءٍ عَن ذِكْرِى), and who lacked the cognitive capacity to process and decode My acoustic signals (وَكَانُوا۟ لَا يَسْتَطِيعُونَ سَمْعًا)!",
    core_meaning_bn: "সত্য বার্তা দেখার দৃষ্টি ও শোনার শ্রবণশক্তি ইচ্ছাকৃতভাবে অবরুদ্ধ রাখার মানসিক ব্যাধি।",
    core_meaning_en: "Sensory self-sabotage: optical veils and cognitive auditory processing failure rejecting truth signals.",
    meta_bn: "Sensory Self-Sabotage and Signal Processing Failure",
    meta_en: "Sensory Self-Sabotage and Signal Processing Failure",
    lexicon_modern_notes: "গীত্বা’উন (غِطَآءٍ - অন্ধকারী পুরু পর্দা/অবরোধ)। লা ইয়াস্তাত্বী‘উনা সাম‘আ (لَا يَسْتَطِيعُونَ سَمْعًا - শ্রবণ করতে সক্ষম ছিল না)।"
  },
  103: {
    modern_translation_bn: "তুমি বলো: ‘আমরা কি তোমাদের এমন সমস্ত কর্মবীরদের সংবাদ দেব—আমল ও অর্জনের দিক দিয়ে যারা সর্বাধিক সর্বস্বান্ত ও ক্ষতিগ্রস্ত (قُلْ هَلْ نُنَبِّئُكُم بِٱلْأَخْسَرِينَ أَعْمَـٰلًا)?’",
    modern_translation_en: "Proclaim: 'Shall we notify you of those who are the ultimate thermodynamic bankrupts and catastrophic losers in operational enterprise (قُلْ هَلْ نُنَبِّئُكُم بِٱلْأَخْسَرِينَ أَعْمَـٰلًا)?'",
    core_meaning_bn: "সবচেয়ে ক্ষতিগ্রস্ত আমলকারীদের সতর্কতামূলক প্রশ্ন।",
    core_meaning_en: "Inquiring regarding the ultimate tragic condition of maximum operational wasted effort and negative net return.",
    meta_bn: "The Ultimate State of Operational Bankruptcy",
    meta_en: "The Ultimate State of Operational Bankruptcy",
    lexicon_modern_notes: "আল-আখসারীনা আ‘মালা (بِٱلْأَخْسَرِينَ أَعْمَـٰلًا - কর্মে সর্বাধিক ক্ষতিগ্রস্ত ও ব্যর্থ)।"
  },
  104: {
    modern_translation_bn: "‘তারাই সেই আত্মপ্রবঞ্চিত দল—পার্থিব ক্ষণস্থায়ী জীবনে যাদের যাবতীয় প্রচেষ্টা ও শক্তি ভুল পথে নিঃশেষ হয়ে বিনষ্ট হয়েছে (ٱلَّذِينَ ضَلَّ سَعْيُهُمْ فِى ٱلْحَيَوٰةِ ٱلدُّنْيَا), অথচ তারা গভীর বিভ্রান্তিতে ভেবেছিল যে তারা অত্যন্ত চমৎকার ও উন্নত শিল্পকর্মই সম্পাদন করছে (وَهُمْ يَحْسَبُونَ أَنَّهُمْ يُحْسِنُونَ صُنْعًا)!’",
    modern_translation_en: "'Those are the self-deluded whose kinetic striving and enterprise completely dissipated into entropy during terrestrial life (ٱلَّذِينَ ضَلَّ سَعْيُهُمْ فِى ٱلْحَيَوٰةِ ٱلدُّنْيَا), while they falsely calculated within their biased minds that they were engineering magnificent, optimized accomplishments (وَهُمْ يَحْسَبُونَ أَنَّهُمْ يُحْسِنُونَ صُنْعًا)!'",
    core_meaning_bn: "সবচেয়ে বড় বিভ্রান্তি: ভুল ও ক্ষতিকর কাজ করে নিজেকে মহৎ ও সফল ভাবার আত্মপ্রবঞ্চনা।",
    core_meaning_en: "The profound tragedy of cognitive bias: misallocating lifetime kinetic enterprise into entropic decay while suffering the illusion of supreme craftsmanship.",
    meta_bn: "Cognitive Delusion of Supposed Craftsmanship",
    meta_en: "Cognitive Delusion of Supposed Craftsmanship",
    lexicon_modern_notes: "দ্বাল্লা সা‘ইউহুম (ضَلَّ سَعْيُهُمْ - তাদের চেষ্টা-সাধনা বিনষ্ট হয়ে গেছে)। ইউহসিনূনা সুন‘আ (يُحْسِنُونَ صُنْعًا - তারা ভাবছে চমৎকার কাজ করছে)।"
  },
  105: {
    modern_translation_bn: "তারাই সেই ব্যক্তি—যারা তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের সুস্পষ্ট মহাজাগতিক নিদর্শনাবলী এবং তাঁর সাথে পরম জবাবদিহিতার পুনর্মিলনকে অস্বীকার করেছে (أُو۟لَـٰٓئِكَ ٱلَّذِينَ كَفَرُوا۟ بِـَٔايَـٰتِ رَبِّهِمْ وَلِقَآئِهِۦ); ফলে তাদের যাবতীয় আমল ও কর্মশক্তি সম্পূর্ণ শূন্যে পর্যবসিত হয়েছে (فَحَبِطَتْ أَعْمَـٰلُهُمْ), অতএব কিয়ামতের চূড়ান্ত অডিটের দিনে আমরা তাদের কর্মের জন্য কোনো মূল্যায়ন বা ওজনের মানদণ্ডই স্থাপন করব না (فَلَا نُقِيمُ لَهُمْ يَوْمَ ٱلْقِيَـٰمَةِ وَزْنًۭا)!",
    modern_translation_en: "Those are the ones who executed signal denial against the empirical signs of their Supreme System Architect and the rendezvous of His presence (أُو۟لَـٰٓئِكَ ٱلَّذِينَ كَفَرُوا۟ بِـَٔايَـٰتِ رَبِّهِمْ وَلِقَآئِهِۦ); thus their entire lifetime works have collapsed into absolute invalidity and zero value (فَحَبِطَتْ أَعْمَـٰلُهُمْ); and on the Day of Universal Reckoning, We shall assign them zero gravitational weight or moral significance (فَلَا نُقِيمُ لَهُمْ يَوْمَ ٱلْقِيَـٰمَةِ وَزْنًۭا)!",
    core_meaning_bn: "আল্লাহর নিদর্শন অস্বীকারকারীদের আমল বরবাদ হওয়া এবং কিয়ামতের দিন তাদের কাজের কোনো ওজন না থাকা।",
    core_meaning_en: "Total nullification of enterprise lacking ontological truth alignment, registering zero gravitational mass on the cosmic balance.",
    meta_bn: "Nullification of Enterprise and Zero Gravitational Weight",
    meta_en: "Nullification of Enterprise and Zero Gravitational Weight",
    lexicon_modern_notes: "হাহিত্বাত আ‘মালুহুম (فَحَبِطَتْ أَعْمَـٰلُهُمْ - তাদের সমস্ত আমল বাতিল ও ধূলিসাৎ হলো)। ওয়াযনা (وَزْنًۭا - কোনো ওজন বা মর্যাদা)।"
  },
  107: {
    modern_translation_bn: "নিশ্চয়ই যারা পরম সত্যে বিশ্বাস স্থাপন করেছে এবং সুষম ও ভারসাম্যপূর্ণ কর্ম সম্পাদন করেছে (إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ)—তাদের আতিথেয়তা ও স্থায়ী আবাসের জন্য রয়েছে মহিমান্বিত জান্নাতুল ফিরদাউসের বাগানসমূহ (كَانَتْ لَهُمْ جَنَّـٰتُ ٱلْفِرْدَوْسِ نُزُلًا)!",
    modern_translation_en: "Verily, those who have synchronized faith and implemented constructive, balanced deeds (إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ)—theirs shall be the supreme biospheres of Jannat al-Firdaws as an optimal hospitality sanctuary (كَانَتْ لَهُمْ جَنَّـٰتُ ٱلْفِرْدَوْسِ نُزُلًا)!",
    core_meaning_bn: "মুমিন সৎকর্মশীলদের জন্য জান্নাতুল ফিরদাউসের সর্বোচ্চ সম্মানিত আতিথ্য।",
    core_meaning_en: "Optimal hospitality allocation in the premier biospheric tier (Jannat al-Firdaws) for constructive aligned souls.",
    meta_bn: "Premier Biospheric Sanctuary of Jannat al-Firdaws",
    meta_en: "Premier Biospheric Sanctuary of Jannat al-Firdaws",
    lexicon_modern_notes: "জান্নাতুল ফিরদাওস (جَنَّـٰتُ ٱلْفِرْدَوْسِ - জান্নাতের সর্বোচ্চ ও সর্বশ্রেষ্ঠ স্তর)। নুযুলা (نُزُلًا - পরম মেহমানদারি ও আবাস)।"
  },
  108: {
    modern_translation_bn: "সেখানে তারা চিরকাল পরম স্থায়িত্বে অবস্থান করবে (خَـٰلِدِينَ فِيهَا); সেখান থেকে স্থানান্তরিত হওয়ার বা অন্য কোথাও যাওয়ার সামান্যতম আকাঙ্ক্ষাও তারা করবে না (لَا يَبْغُونَ عَنْهَا حِوَلًۭا)!",
    modern_translation_en: "Permanently abiding therein across perpetual duration (خَـٰلِدِينَ فِيهَا); desiring zero relocation, drift, or departure away from its perfection (لَا يَبْغُونَ عَنْهَا حِوَلًۭا)!",
    core_meaning_bn: "জান্নাতে অনন্ত স্থায়িত্ব এবং সেখান থেকে অন্য কোথাও যাওয়ার কোনো ইচ্ছা না জাগা।",
    core_meaning_en: "Total psychological and environmental equilibrium: permanent tenure with zero desire for relocation.",
    meta_bn: "Total Environmental and Psychological Equilibrium",
    meta_en: "Total Environmental and Psychological Equilibrium",
    lexicon_modern_notes: "খালিদীনা ফীহা (خَـٰلِدِينَ فِيهَا - সেখানে চিরস্থায়ী)। হিব্বালা (حِوَلًۭا - স্থানচ্যুতি বা স্থানান্তর)।"
  },
  109: {
    modern_translation_bn: "তুমি সুস্পষ্টভাবে ঘোষণা করো: ‘যদি সমগ্র মহাসমুদ্র আমার সুপ্রীম সিস্টেম আর্কিটেক্টের মহাজাগতিক জ্ঞান ও তথ্য কোড লিপিবদ্ধ করার জন্য কালিতে পরিণত হয় (لَّوْ كَانَ ٱلْبَحْرُ مِدَادًۭا لِّكَلِمَـٰتِ رَبِّى), তবে আমার প্রতিপালকের অসীম তথ্যবার্তা শেষ হওয়ার পূর্বেই সেই মহাসমুদ্রের কালি নিঃশেষ হয়ে যাবে (لَنَفِدَ ٱلْبَحْرُ قَبْلَ أَن تَنفَدَ كَلِمَـٰتُ رَبِّى)—এমনকি আমরা যদি তার সমপরিমাণ আরও মহাসমুদ্রকে সাহায্য হিসেবে যুক্ত করি তবুও (وَلَوْ جِئْنَا بِمِثْلِهِۦ مَدَدًۭا)!’",
    modern_translation_en: "Proclaim: 'If the entire oceanic body were transformed into fluidic ink to transcribe the informational words and cosmic codes of my Supreme System Architect (لَّوْ كَانَ ٱلْبَحْرُ مِدَادًۭا لِّكَلِمَـٰتِ رَبِّى), the vast ocean would completely deplete before the words of my Lord could ever be exhausted (لَنَفِدَ ٱلْبَحْرُ قَبْلَ أَن تَنفَدَ كَلِمَـٰتُ رَبِّى)—even if We replenished it with another ocean of equal measure (وَلَوْ جِئْنَا بِمِثْلِهِۦ مَدَدًۭا)!'",
    core_meaning_bn: "আল্লাহর জ্ঞানের অসীমতা: পৃথিবীর সমস্ত সাগর কালি হলেও আল্লাহর কথা লিখে শেষ করা সম্ভব নয়।",
    core_meaning_en: "Infinite information theory: the boundless data-carrying capacity of divine creative words vastly exceeds the finite molecular storage of all planetary oceans combined.",
    meta_bn: "Infinite Data-Carrying Capacity of Divine Information",
    meta_en: "Infinite Data-Carrying Capacity of Divine Information",
    lexicon_modern_notes: "মিদাদা (مِدَادًۭا - কালি বা লেখার তরল মাধ্যম)। লা-নাফিদা (لَنَفِدَ - নিঃশেষ ও শেষ হয়ে যেত)। কালিমাতু রাব্বী (كَلِمَـٰتِ رَبِّى - আমার প্রতিপালকের অসীম তথ্য ও নির্দেশ কোড)।"
  },
  110: {
    modern_translation_bn: "তুমি বিনম্রভাবে বলো: ‘আমি তো বাহ্যিক দৃষ্টিতে তোমাদের মতোই একজন রক্ত-মাংসের জৈবিক মানুষ (إِنَّمَآ أَنَا۠ بَشَرٌۭ مِّثْلُكُمْ); তবে আমার কাছে পরম ওহি ডাউনলিংক করা হয় যে—তোমাদের উপাস্য ও নিয়ন্ত্রক হলেন কেবল এক অদ্বিতীয় সুপ্রীম আর্কিটেক্ট (أَنَّمَآ إِلَـٰهُكُمْ إِلَـٰهٌۭ وَٰحِدٌۭ); অতএব যে ব্যক্তি তার সুপ্রীম সিস্টেম আর্কিটেক্টের সাথে পরম মর্যাদায় সাক্ষাতের তীব্র আকাঙ্ক্ষা পোষণ করে, সে যেন সার্বক্ষণিক সুষম ও সৎকর্ম সম্পাদন করে (فَلْيَعْمَلْ عَمَلًۭا صَـٰلِحًۭا), এবং তার সুপ্রীম রবের ইবাদত ও সমন্বিত আনুগত্যে কোনো কাউকেই অংশীদার না করে (وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِۦٓ أَحَدًۢا)!’",
    modern_translation_en: "Proclaim: 'I am merely a biological mortal human like unto yourselves (إِنَّمَآ أَنَا۠ بَشَرٌۭ مِّثْلُكُمْ); save that it is inspired and downlinked unto me that your Sovereign Authority is strictly One Unified Supreme Architect (أَنَّمَآ إِلَـٰهُكُمْ إِلَـٰهٌۭ وَٰحِدٌۭ); so whoever hopes to encounter the reality of their Supreme System Architect, let him implement constructive harmonic deeds (فَلْيَعْمَلْ عَمَلًۭا صَـٰلِحًۭا), and associate zero redundant partner in the exclusive worship and alignment of their Lord (وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِۦٓ أَحَدًۢا)!'",
    core_meaning_bn: "নবীর মানবিক সত্তা ও ওহির বিশেষত্ব, তাওহীদের চূড়ান্ত ঘোষণা, সৎকাজের অপরিহার্যতা এবং ইবাদতে শিরকমুক্ত থাকার আদেশ।",
    core_meaning_en: "Ontological humility of the prophet as a biological node receiving pure unified monotheistic signal; mandating constructive works free from polytheistic redundancy for cosmic encounter.",
    meta_bn: "Biological Humility, Pure Monotheism, and Non-Redundant Alignment",
    meta_en: "Biological Humility, Pure Monotheism, and Non-Redundant Alignment",
    lexicon_modern_notes: "বাশারুম মিছলুকুম (بَشَرٌۭ مِّثْلُكُمْ - তোমাদের মতোই দৃশ্যমান জৈবিক মানুষ)। ইউহা ইলাইয়া (يُوحَىٰٓ إِلَىَّ - আমার নিকট সংকেত ওহি আসে)। লা ইউশরিক (وَلَا يُشْرِكْ - কোনো শরিক বা বিকল্প তৈরি করবে না)।"
  }
};

let count = 0;
surahData.ayahs.forEach(ayah => {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.modern_translation_bn;
    ayah.modern_translation_en = u.modern_translation_en;
    ayah.core_meaning_bn = u.core_meaning_bn;
    ayah.core_meaning_en = u.core_meaning_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.theme = u.meta_bn;
    ayah.metadata.core_meaning_bn = u.core_meaning_bn;
    ayah.metadata.core_meaning_en = u.core_meaning_en;
    ayah.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    ayah.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন বৈজ্ঞানিক ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 18 (Part 3).`);

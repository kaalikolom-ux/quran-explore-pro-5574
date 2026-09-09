const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/27.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "ত্বা-সীন (Ṭā-Sīn); এগুলো হচ্ছে প্রজ্ঞাপূর্ণ কুরআনের সুস্পষ্ট বার্তা এবং একটি স্বতঃস্পষ্ট প্রামাণ্য মহাবিশ্ব-গ্রন্থের (কিতাবিম মুবীন - kitābim mubīn) বৈজ্ঞানিক ও আধ্যাত্মিক নিদর্শনসমূহ।",
    en: "Ta, Seen. These are the verses of the Quran—a data-rich, self-evident and clarifying Book.",
    core_bn: "কুরআনের স্বতঃস্পষ্ট প্রামাণ্য রূপ",
    core_en: "Evident clarity of the Quranic revelation",
    meta_bn: "কুরআনের বাণী সুনির্দিষ্ট ও দ্ব্যর্থহীন সত্যের নির্দেশক।",
    meta_en: "The Quran stands as an articulate and unambiguous exposition of reality.",
    lexicon: "طس (ṭā sīn): disconnected algorithmic letters; كِتَابٍ مُّبِينٍ (kitābin mubīn): clear, clarifying Book."
  },
  2: {
    bn: "যা সত্যে অবিচল আস্থাশীল ও প্রত্যয়ীদের (লিল-মু'মিনীন - lil-mu'minīna) জন্য নির্ভুল বাস্তব দিকনির্দেশনা (হুদাল - hudan) এবং শুভ অগ্রগতির সুসংবাদ (বুশরা - bushrā);",
    en: "As systemic guidance and evolutionary good tidings for those who hold verified conviction;",
    core_bn: "বিশ্বাসীদের জন্য দিকদর্শন ও সুসংবাদ",
    core_en: "Guidance and glad tidings for conviction-holders",
    meta_bn: "সত্যের অনুসন্ধানকারীদের জন্য কুরআন একটি সঠিক জীবন নির্দেশিকা।",
    meta_en: "The divine text serves as a roadmap and affirmation for genuine seekers.",
    lexicon: "هُدًى (hudan): guidance; بُشْرَىٰ (bushrā): glad tidings; الْمُؤْمِنِينَ (al-mu'minīna): believers."
  },
  3: {
    bn: "যারা সার্বক্ষণিক সংযোগ ও সালাত সুদৃঢ়ভাবে প্রতিষ্ঠা করে (ইউক্বীমূনা আস-সালাতা - yuqīmūna ṣ-ṣalāta), সম্পদের সুষম পরিশোধন ও যাকাত প্রদান করে (ইউ'তূনা আয-যাকাতা - yu'tūna z-zakāta), এবং চূড়ান্ত ভবিষ্যৎ জবাবদিহিতা ও আখেরাতে অবিচল প্রত্যয় পোষণ করে (বিল-আখিরাতি হুম ইয়ূক্বিনূন - bil-ākhirati hum yūqinūn)।",
    en: "Who establish regular spiritual connectivity (as-salah), render the purifying developmental dues (az-zakah), and hold absolute certainty in the ultimate accountability (al-akhirah).",
    core_bn: "সালাত, যাকাত ও আখেরাতে অবিচল প্রত্যয়",
    core_en: "Systemic alignment through prayer, charity, and certainty of the hereafter",
    meta_bn: "সামাজিক সাম্য ও আধ্যাত্মিক একাগ্রতা আখেরাতের ওপর সুদৃঢ় আস্থার সাথে অবিচ্ছেদ্য।",
    meta_en: "Spiritual connection and socioeconomic equity stem directly from conviction in the final reckoning.",
    lexicon: "يُقِيمُونَ الصَّلَاةَ: establish connection; يُؤْتُونَ الزَّكَاةَ: give purifying dues; يُوقِنُونَ: are certain."
  },
  4: {
    bn: "নিশ্চয়ই যারা চূড়ান্ত আখেরাত ও ভবিষ্যৎ পরিণামে বিশ্বাস করে না, আমরা তাদের কৃতকর্মসমূহকে তাদের নিজস্ব মানসিকতায় আকর্ষণীয় ও শোভন (যাইয়্যান্না - zayyannā) করে রেখেছি, যার ফলে তারা বিভ্রান্তির ঘোরে পথহীনভাবে ঘুরপাক খায় (ইয়া'মাহূন - ya'mahūn)।",
    en: "Indeed, for those who do not believe in the ultimate accountability, We have made their actions appear alluring to their subjective biases, so they stumble about in cognitive blindness.",
    core_bn: "জবাবদিহিতাহীনতায় বিভ্রান্তিকর আত্মতুষ্টি",
    core_en: "Cognitive bias and blind wandering without accountability",
    meta_bn: "ভবিষ্যতের দায়বদ্ধতা অস্বীকার করলে আত্মপ্রবঞ্চনামূলক কাজের মোহ তৈরি হয়।",
    meta_en: "Rejecting future accountability breeds intoxicating confirmation bias, inducing blind wandering.",
    lexicon: "زَيَّنَّا (zayyannā): made alluring/adorned; يَعْمَهُونَ (ya'mahūna): wander blindly, confused."
  },
  5: {
    bn: "এরাই তারা যাদের জন্য নির্ধারিত রয়েছে চরম বিপর্যয় ও যন্ত্রণাদায়ক পরিণতি (সূ'উল আযাব - sū'u l-'adhāb), এবং চূড়ান্ত পরিণামে আখেরাতে এরাই হবে সবচেয়ে বেশি সর্বস্বান্ত ও ক্ষতিগ্রস্ত (আল-আখসারূন - al-akhsarūn)।",
    en: "It is they for whom there will be the severest systemic collapse, and in the ultimate reckoning they are the catastrophic losers.",
    core_bn: "চূড়ান্ত পরিণামে মহাক্ষতিগ্রস্ততা",
    core_en: "Severe penalty and ultimate ruin for deniers",
    meta_bn: "সত্যের অবমূল্যায়ন মানুষকে পরকালে চূড়ান্ত ক্ষতির মুখে ফেলে দেয়।",
    meta_en: "Denying cosmic law leads to irreversible systemic loss and severe existential retribution.",
    lexicon: "سُوءُ الْعَذَابِ (sū'u l-'adhāb): worst punishment; الْأَخْسَرُونَ (al-akhsarūna): greatest losers."
  },
  6: {
    bn: "আর নিশ্চয়ই তোমাকে এই প্রামাণ্য কুরআন তথ্যগতভাবে সমন্বিত ও প্রদান করা হচ্ছে (লাতুলাক্ক্বা - latulaqqā) মহাবিজ্ঞ ও সুকৌশলী পরম সত্তা (হাকীম - ḥakīm) এবং সর্বজ্ঞাতা (আলীম - 'alīm) প্রতিপালকের পক্ষ হতে।",
    en: "And indeed, you are receiving this Quran directly from the presence of the All-Wise, All-Knowing Designer.",
    core_bn: "মহাবিজ্ঞ স্রষ্টার পক্ষ থেকে কুরআনের অবতরণ",
    core_en: "Direct transmission from the All-Wise, All-Knowing Source",
    meta_bn: "কুরআনের প্রতিটি বাক্য মহাবিশ্বের সর্বজ্ঞ পরম উৎস থেকে উৎসারিত।",
    meta_en: "The Quranic communication originates from infinite cosmic wisdom and omniscience.",
    lexicon: "تُلَقَّى (tulaqqā): receive directly; حَكِيمٍ (ḥakīm): All-Wise; عَلِيمٍ ('alīm): All-Knowing."
  },
  7: {
    bn: "স্মরণ করো যখন মূসা তার পরিবারকে বলল: 'নিশ্চয় আমি একটি দূরবর্তী আলোক বা অগ্নির সন্ধান পেয়েছি (আনাসতু নারান - ānastu nāran); আমি শীঘ্রই সেখান থেকে কোনো পথের দিশা নিয়ে আসব অথবা তোমাদের জন্য নিয়ে আসব একটি জ্বলন্ত অঙ্গার বা আলোকবর্তিকা (শিহাবিন ক্বাবাস - shihābin qabas), যেন তোমরা উত্তাপ গ্রহণ করতে পারো (তাসত্বালূন - taṣṭalūn)।'",
    en: "Recall when Moses said to his family, 'Indeed, I have spotted an energy source of fire; I will bring you directional information from there, or bring you a burning radiant ember so that you may warm yourselves.'",
    core_bn: "আলো ও পথের অনুসন্ধানে মূসার যাত্রা",
    core_en: "Moses' quest for directional knowledge and warmth",
    meta_bn: "পরিবারের নিরাপত্তা নিশ্চিত করার দায়িত্ববোধ থেকেই মূসা দিকনির্দেশনার উৎসের সন্ধান পেয়েছিলেন।",
    meta_en: "A leader's diligent care for family leads to uncovering transformative cosmic guidance.",
    lexicon: "آنَسْتُ (ānastu): perceived, sighted; شِهَابٍ قَبَسٍ (shihābin qabasin): burning brand/ember; تَصْطَلُونَ: warm yourselves."
  },
  8: {
    bn: "অতঃপর যখন সে তার সন্নিকটে পৌঁছাল, তখন এক মহাজাগতিক সংকেতে ঘোষিত হলো: 'পরম বরকতময় ও কল্যাণময় সেই সত্তা যিনি এই আলোকচ্ছটায় প্রকাশিত এবং যারা এর পরিমণ্ডলে রয়েছে; আর সর্বপ্রকার ত্রুটি ও সীমাবদ্ধতা থেকে পরম পবিত্র আল্লাহ (সুবহানাল্লাহ - subḥānallāh), যিনি সকল সৃষ্টির সার্বজনীন প্রতিপালক (রাব্বিল আলামীন - rabbi l-'ālamīn)।'",
    en: "And when he reached it, a transmission called out: 'Blessed is the focal illumination and whoever is in its vicinity! Pure and transcendent is Allah, the Sustainer of all the worlds!'",
    core_bn: "দিব্য আলোর কেন্দ্রস্থলে পবিত্র ঐশ্বরিক সম্বোধন",
    core_en: "Divine sanctification at the locus of illumination",
    meta_bn: "পবিত্র উপত্যকার ঐশ্বরিক আলো মহাবিশ্বের প্রতিপালকের পরম পবিত্রতার সাক্ষ্য দেয়।",
    meta_en: "The theophanic fire marks the localized locus of boundless cosmic transcendence.",
    lexicon: "بُورِكَ (būrika): blessed; سُبْحَانَ اللَّهِ (subḥānallāh): glory and transcendence to God."
  },
  10: {
    bn: "'আর তুমি তোমার লাঠি নিক্ষেপ করো।' অতঃপর যখন সে ওটাকে তীব্র গতিতে তরঙ্গায়িত ও সচল হতে দেখল যেন এটি এক ক্ষিপ্র সর্প (জান্নুন - jānnun), তখন সে পেছনের দিকে প্রস্থান করল এবং ফিরেও তাকাল না; তখন বলা হলো: 'হে মূসা! তুমি বিন্দুমাত্র ভয় পেয়ো না; নিশ্চয়ই আমার সমীপে কোনো প্রেরিত রসূলই শঙ্কাগ্রস্ত বা ভীত হয় না;",
    en: "'And cast down your staff.' But when he saw it vibrating with rapid kinetic motion as if it were a swift serpent, he turned in retreat without looking back. 'O Moses, fear not! Indeed, the messengers fear nothing in My presence;'",
    core_bn: "লাঠির রূপান্তর ও ভয়মুক্তির নির্দেশ",
    core_en: "Kinetic transformation of the staff and dispelling of fear",
    meta_bn: "ঐশ্বরিক শক্তির সান্নিধ্যে মানুষের বস্তুগত ভয় দূর হয়ে সত্যের প্রত্যয় জন্মায়।",
    meta_en: "Witnessing extraordinary physical transformations elevates consciousness beyond mundane fear.",
    lexicon: "تَهْتَزُّ (tahtazzu): writhing, vibrating; جَانٌّ (jānnun): swift serpent/kinetic entity; لَا تَخَفْ: fear not."
  },
  11: {
    bn: "তবে যে কেউ সীমা লঙ্ঘন বা অন্যায় করেছে, অতঃপর মন্দের পরিবর্তে উত্তম সংশোধনে নিজেকে পরিবর্তন করেছে (বাদ্দাল হুসনান বা'দা সূ' - baddala ḥusnan ba'da sū'), তবে নিশ্চয়ই আমি পরম ক্ষমাশীল (গাফূর - ghafūr) ও পরম অনুগ্রহশীল (রাহীম - raḥīm)।",
    en: "'Except for one who transgressed, then substituted righteous reform after wrong—then indeed, I am All-Forgiving, continuously Merciful.'",
    core_bn: "ভুল সংশোধনে ক্ষমার সার্বজনীন নিশ্চয়তা",
    core_en: "Universal forgiveness through constructive reform",
    meta_bn: "অতীতের ভুল শুধরে যারা ইতিবাচক সংস্কার আনে, তারা ঐশ্বরিক করুণা ও ক্ষমার অধিকারী হয়।",
    meta_en: "Active behavioral remediation completely replaces liability with divine mercy.",
    lexicon: "بَدَّلَ حُسْنًا (baddala ḥusnan): replaced with good; غَفُورٌ رَّحِيمٌ: Forgiving, Merciful."
  },
  12: {
    bn: "আর তুমি তোমার হাত তোমার পরিধানের বক্ষের অংশে প্রবেশ করাও; তা কোনো প্রকার ত্রুটি বা রোগহীন দীপ্তিমান শুভ্র জ্যোতির্ময় অবস্থায় (বাইদ্বা'আ মিন গায়রি সূ' - bayḍā'a min ghayri sū') বের হয়ে আসবে—এটি ফেরাউন ও তার জাতির প্রতি প্রেরিত নয়টি বস্তুনিষ্ঠ নিদর্শনের (তিস'ই আয়াত - tis'i āyāt) অন্তর্ভুক্ত; নিশ্চয়ই তারা ছিল প্রাকৃতিক বিধান লঙ্ঘনকারী অবাধ্য সম্প্রদায় (ক্বাওমান ফাসিক্বীন - qawman fāsiqīn)।",
    en: "And insert your hand into your collar; it will emerge radiantly white without any blemish—among nine empirical signs sent to Pharaoh and his people; indeed, they have been a defiantly corrupt nation.",
    core_bn: "শুভ্র হাতের প্রামাণ্য নিদর্শন ও ফেরাউনের অবাধ্যতা",
    core_en: "Luminous sign of the hand and confrontation with tyrannical corruption",
    meta_bn: "অত্যাচারী শক্তির বিরুদ্ধে সত্যের বার্তাবাহকদের অলৌকিক ও নির্ভুল নিদর্শন দেওয়া হয়।",
    meta_en: "Messengers are equipped with unmistakable empirical signs to challenge entrenched tyranny.",
    lexicon: "بَيْضَاءَ (bayḍā'a): radiantly white; مِنْ غَيْرِ سُوءٍ: without defect; تِسْعِ آيَاتٍ: nine signs."
  },
  13: {
    bn: "অতঃপর যখন তাদের সমীপে আমাদের চাক্ষুষ দৃশ্যমান ও যুক্তিসিদ্ধ প্রমাণিক নিদর্শনসমূহ (আয়াতুনা মুবসিরাতান - āyātunā mubṣiratan) উপস্থিত হলো, তখন তারা অহংকারবশত বলল: 'এ তো সুস্পষ্ট বিভ্রম ও যাদু (সিহরুম মুবীন - siḥrun mubīn)।'",
    en: "But when Our visible, illuminating empirical signs arrived before them, they dismissed them saying: 'This is blatant sorcery and optical illusion.'",
    core_bn: "দৃশ্যমান বাস্তবতাকে যাদু বলে উড়িয়ে দেওয়া",
    core_en: "Dismissing empirical evidence as mere illusion",
    meta_bn: "অহংকারী ক্ষমতার প্রধান কৌশল হলো স্পষ্ট সত্যকে বিভ্রান্তি বা ষড়যন্ত্র বলে বাতিল করা।",
    meta_en: "Corrupt power structures routinely label disruptive truth as fraudulent illusion.",
    lexicon: "مُبْصِرَةً (mubṣiratan): visible, illuminating; سِحْرٌ مُّبِينٌ (siḥrun mubīn): obvious sorcery."
  },
  14: {
    bn: "এবং তারা অহংকার ও ঔদ্ধত্যের (যুলমান ওয়া 'উলুওওয়ান - ẓulman wa-'uluwwan) বশবর্তী হয়ে নিদর্শনগুলোকে অন্যায়ভাবে অস্বীকার করল (জাহাদূ বিহা - jaḥadū bihā), যদিও তাদের অন্তঃকরণ ও প্রজ্ঞা এর সত্যতা সম্পর্কে নিশ্চিত প্রমাণ পেয়েছিল (ইস্তায়ক্বানাতহা আনফুসুহুম - istayqanathā anfusuhum); কাজেই পর্যবেক্ষণ করো, বিশৃঙ্খলা সৃষ্টিকারী বিপর্যয়কারীদের (আল-মুফসিদীন - al-mufsidīn) চূড়ান্ত পরিণতি কেমন হয়েছিল!",
    en: "And they rejected them out of injustice and haughty arrogance, even though their own rational faculties were fully convinced of their empirical validity; so observe how catastrophic was the end of the corruptive destroyers!",
    core_bn: "জ্ঞাতসারে সত্য অস্বীকার ও তার ধ্বংসাত্মক পরিণতি",
    core_en: "Willful denial despite cognitive certainty and its catastrophic collapse",
    meta_bn: "ভেতরে সত্য জেনেও ঔদ্ধত্যবশত তা অস্বীকার করা চরম আত্মধ্বংসের সূচনা করে।",
    meta_en: "Cognitive acceptance overridden by political hubris guarantees societal collapse.",
    lexicon: "جَحَدُوا بِهَا (jaḥadū bihā): denied them; اسْتَيْقَنَتْهَا: were convinced; ظُلْمًا وَعُلُوًّا: in injustice and arrogance."
  },
  17: {
    bn: "আর সুলাইমানের নির্দেশনায় সমবেত করা হলো তার বহুমুখী বাহিনী—যাতে ছিল সুপ্ত শক্তিধর জিন (আল-জিন্নি - al-jinn), সুশৃঙ্খল মানবসমাজ (আল-ইনসি - al-ins) এবং পর্যবেক্ষণকারী পক্ষীকুল (আত-ত্বাইর - aṭ-ṭayr); এবং তাদেরকে সুশৃঙ্খল বিন্যাসে সারিবদ্ধ ও সুনিয়ন্ত্রিত রাখা হতো (ইউযা'ঊন - yūza'ūn)।",
    en: "And mobilized before Solomon were his multi-domain forces—comprising subtle energetic entities (the jinn), human divisions, and aerial reconnaissance birds—and they were organized in disciplined, regulated formations.",
    core_bn: "সুলাইমানের বহুস্তরীয় বাহিনীর সুশৃঙ্খল সমাবেশ",
    core_en: "Systematic mobilization of multi-domain forces under unified command",
    meta_bn: "বিভিন্ন উপাদান ও প্রজাতিকে একত্রিত করে সমন্বিত শাসন ও নিয়মানুবর্তিতা প্রতিষ্ঠা।",
    meta_en: "Organizing diverse natural domains into a coherent operational force exemplifies advanced governance.",
    lexicon: "جُنُودُهُ (junūduhu): his forces; الطَّيْرِ (aṭ-ṭayri): birds; يُوزَعُونَ (yūza'ūna): kept in disciplined array."
  },
  18: {
    bn: "অবশেষে যখন তারা পিপীলিকাবহুল উপত্যকায় (ওয়াদিন নামল - wādi n-naml) পৌঁছাল, তখন একটি বিশেষ পিপীলিকা জৈব-সংকেতের মাধ্যমে সতর্ক করল: 'হে পিপীলিকার দল! দ্রুত তোমাদের ভূগর্ভস্থ কলোনিতে (মাসাকিনাকুম - masākinakum) প্রবেশ করো, যেন অসাবধানতাবশত সুলাইমান ও তার সেনাবাহিনী তোমাদের চূর্ণ-বিচূর্ণ (লা ইয়াহতিমান্নাকুম - lā yaḥṭimannakum) করে না ফেলে, যখন তারা তোমাদের ক্ষুদ্র উপস্থিতি টেরই পাবে না (লা ইয়াশ'উরূন - lā yash'urūn)।'",
    en: "Until, when they reached the Valley of the Ants, an ant signaled: 'O ants, enter your subsurface colonies lest Solomon and his marching divisions crush and shatter your exoskeletons unawares!'",
    core_bn: "পিপীলিকার জৈব-সংকেত ও আত্মরক্ষা",
    core_en: "Chemical pheromone communication and survival signaling among ants",
    meta_bn: "পিপীলিকাদের দলগত যোগাযোগ ও সংকেত ব্যবস্থা প্রকৃতির একটি বিস্ময়কর জীববৈজ্ঞানিক প্রমাণ।",
    meta_en: "Ant communication highlights the sophisticated collective intelligence present in small organisms.",
    lexicon: "وَادِ النَّمْلِ (wādi n-namli): valley of ants; ادْخُلُوا مَسَاكِنَكُمْ: enter your dwellings; لَا يَحْطِمَنَّكُمْ: lest they crush/shatter you."
  },
  19: {
    bn: "ফলে সুলাইমান তার ভাষ্য ও সংকেত অনুধাবন করে চমৎকার বিস্ময়ে মুচকি হাসল (তাবাসসামা দ্বাহিকান - tabassama ḍāḥikan) এবং বলল: 'হে আমার প্রতিপালক! তুমি আমাকে মানসিক একাগ্রতা ও সামর্থ্য দান করো (আওযি'নী - awzi'nī) যেন আমি তোমার সেই অনুগ্রহের জন্য পূর্ণ কৃতজ্ঞতা জ্ঞাপন করতে পারি যা তুমি আমাকে ও আমার পিতা-মাতাকে দান করেছ, এবং যেন আমি এমন গঠনমূলক কল্যাণকর কর্ম (আমালান সালিহান - 'amalan ṣāliḥan) করতে পারি যাতে তুমি সন্তুষ্ট হও; আর তোমার পরম অনুগ্রহে আমাকে তোমার সৎকর্মশীল বান্দাদের অন্তর্ভুক্ত করো।'",
    en: "So he smiled, amused by its communicative signal, and prayed: 'My Sustainer, grant me the discipline and capacity to remain grateful for Your favors which You have bestowed upon me and my parents, and to perform constructive righteous work that meets Your approval; and admit me by Your mercy among Your righteous servants.'",
    core_bn: "প্রাণীর ভাষা উপলব্ধি ও কৃতজ্ঞতার প্রার্থনা",
    core_en: "Interpreting animal communications and supplicating for constructive stewardship",
    meta_bn: "জ্ঞান ও শক্তির অধিকারী শাসকের প্রধান বৈশিষ্ট্য হলো বিনম্র কৃতজ্ঞতা ও প্রকৃতির প্রতিটি জীবের প্রতি সংবেদনশীলতা।",
    meta_en: "Ethical sovereignty combines bio-semiotic empathy with humble supplication to the supreme Creator.",
    lexicon: "فَتَبَسَّمَ ضَاحِكًا: smiled amused; أَوْزِعْنِي (awzi'nī): inspire/enable me; عِبَادِكَ الصَّالِحِينَ: Your righteous servants."
  },
  20: {
    bn: "এবং সুলাইমান তার পর্যবেক্ষণকারী পক্ষীবাহিনীর পুঙ্খানুপুঙ্খ পরিদর্শন করল (তাফাক্বক্বাদাত ত্বাইর - tafaqqadaṭ ṭayr) এবং বলল: 'কী ব্যাপার, আমি এখানে অনুসন্ধানী হুদহুদ পাখিকে (আল-হুদহুদ - al-hudhud) দেখতে পাচ্ছি না কেন, নাকি সে অনুমোদনহীন অনুপস্থিতদের (আল-গা-ইবীন - al-ghā'ibīn) অন্তর্ভুক্ত?'",
    en: "And he conducted a systematic inspection of the aerial units and said: 'Why do I not spot the hoopoe reconnaissance scout, or is he among the unauthorized absentees?'",
    core_bn: "সেনাবাহিনীর জবাবদিহিতা ও পরিদর্শন",
    core_en: "Systematic auditing of aerial reconnaissance units",
    meta_bn: "একটি কার্যকর প্রশাসনে ক্ষুদ্রতম কর্মীর উপস্থিতি ও কার্যক্রমেরও নির্ভুল মূল্যায়ন নিশ্চিত করা হয়।",
    meta_en: "Meticulous oversight of all operational units ensures organizational integrity.",
    lexicon: "تَفَقَّدَ (tafaqqada): inspected, checked; الْهُدْهُدَ (al-hudhud): hoopoe; الْغَائِبِينَ: the absent ones."
  },
  21: {
    bn: "'আমি অবশ্যই তাকে কঠোর শৃঙ্খলামূলক শাস্তি দেব অথবা তাকে বরখাস্ত করব, যদি না সে তার অনুপস্থিতির পক্ষে কোনো সুস্পষ্ট প্রামাণ্য ও যুক্তিসঙ্গত প্রমাণ (সুলত্বানিম মুবীন - sulṭānin mubīn) উপস্থাপন করতে পারে।'",
    en: "'I will certainly penalize it with strict disciplinary action or execute it, unless it brings me a clear, substantiated factual justification.'",
    core_bn: "শৃঙ্খলা রক্ষা ও যুক্তিসঙ্গত প্রমাণের সুযোগ",
    core_en: "Enforcing institutional discipline balanced with evidentiary justification",
    meta_bn: "কঠোর নিয়মানুবর্তিতার মাঝেও অভিযুক্তকে আত্মপক্ষ সমর্থনের যুক্তি ও প্রমাণ উপস্থাপনের অধিকার দেওয়া ন্যায়বিচারের অংশ।",
    meta_en: "Rigorous justice pairs accountability with due process, permitting evidentiary clearance.",
    lexicon: "لَأُعَذِّبَنَّهُ: I will punish him; سُلْطَانٍ مُّبِينٍ (sulṭānin mubīn): clear authorization/proof."
  },
  22: {
    bn: "অতঃপর হুদহুদ অল্প কাল পরেই ফিরে আসল এবং জানাল: 'আমি এমন একটি ভৌগোলিক ও কৌশলগত তথ্য অনুসন্ধান করে এসেছি যা আপনি এখনো অবগত নন (আহাত্বতু বিমা লাম তুহিত্ব বিহী - aḥaṭtu bimā lam tuḥiṭ bihī); এবং আমি সাবা অঞ্চল (সাবা'ইন - saba'in) থেকে এক সুনিশ্চিত ও পরীক্ষিত গোয়েন্দা বার্তা (নাবা'ইন ইয়াক্বীন - naba'in yaqīn) নিয়ে আপনার নিকট এসেছি।'",
    en: "But the scout did not linger long before reporting: 'I have surveyed that which you have not encompassed, and I have arrived to you from Sheba with verified, conclusive intelligence.'",
    core_bn: "হুদহুদের সুনিশ্চিত কৌশলগত গোয়েন্দা বার্তা",
    core_en: "Delivery of verified geopolitical intelligence by field scout",
    meta_bn: "জ্ঞানের ক্ষেত্রে অধীনস্ত ব্যক্তিও নেতার চেয়ে কোনো বিশেষ তথ্যে এগিয়ে থাকতে পারে, যা উন্মুক্ত মনে গ্রহণ করতে হয়।",
    meta_en: "Hierarchical leaders must remain receptive to verifiable telemetry brought by field observers.",
    lexicon: "أَحَطتُ (aḥaṭtu): encompassed, surveyed; سَبَإٍ (saba'in): Sheba; نَبَإٍ يَقِينٍ (naba'in yaqīn): verified intelligence."
  },
  26: {
    bn: "পরম সত্তা আল্লাহ, তিনি ছাড়া কোনো সত্য উপাস্য ও সার্বজনীন বিধানদাতা নেই, তিনি মহাবিশ্বের সুবিশাল সিংহাসনের একমাত্র অধিপতি (রাব্বুল 'আরশিল 'আযীম - rabbu l-'arshi l-'aẓīm)।",
    en: "Allah—there is no true deity except Him, Sovereign Lord of the Supreme Cosmic Throne.",
    core_bn: "পরম একত্ববাদ ও মহাবিশ্বের সিংহাসন",
    core_en: "Supreme monotheism and dominion over the cosmic throne",
    meta_bn: "মহাবিশ্বের কেন্দ্রীয় সত্তা এক ও অদ্বিতীয়, যার সার্বভৌমত্ব সব কিছুর ওপর বিস্তৃত।",
    meta_en: "Universal sovereignty belongs solely to the singular transcendent Creator.",
    lexicon: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ: Allah, no deity but He; رَبُّ الْعَرْشِ الْعَظِيمِ: Lord of the Mighty Throne."
  },
  27: {
    bn: "সুলাইমান বলল: 'আমরা অবিলম্বে তদন্ত ও যাচাই করে দেখব (সানানযুরু - sananẓuru), তুমি সত্য প্রতিবেদন দিয়েছ (সাদাক্বতা - ṣadaqta), নাকি তুমি বিভ্রান্তিকর অসত্যবাদীদের (আল-কাযিবীন - al-kādhibīn) অন্তর্ভুক্ত।",
    en: "Solomon stated: 'We shall empirically verify whether you reported the truth, or are among the deceptive fabricators.'",
    core_bn: "তথ্যের নিরপেক্ষ বৈজ্ঞানিক যাচাইকরণ",
    core_en: "Empirical verification and fact-checking of reported claims",
    meta_bn: "যেকোনো তথ্য পাওয়ার পর তা সরাসরি বিশ্বাস না করে সত্যতা যাচাই করাই বৈজ্ঞানিক দৃষ্টিভঙ্গি।",
    meta_en: "Rational governance mandates rigorous factual verification before accepting reports.",
    lexicon: "سَنَنظُرُ (sananẓuru): we shall see/verify; أَصَدَقْتَ: did you speak truth; الْكَاذِبِينَ: the liars."
  },
  28: {
    bn: "'আমার এই আনুষ্ঠানিক প্রামাণ্য বার্তা বা নথিটি (কিতাবী হাযা - kitābī hādhā) নিয়ে যাও এবং এটি তাদের সমীপে অর্পণ করো; অতঃপর তাদের থেকে কিছুটা দূরত্ব বজায় রাখো এবং পর্যবেক্ষণ করো তারা কী কূটনৈতিক প্রতিক্রিয়া ব্যক্ত করে (মা-যা ইয়ারজি'ঊন - mādhā yarji'ūn)।'",
    en: "'Take this formal diplomatic dispatch of mine and deliver it directly to them; then withdraw from them and observe what strategic response they return.'",
    core_bn: "কূটনৈতিক বার্তা প্রেরণ ও প্রতিক্রিয়া পর্যবেক্ষণ",
    core_en: "Diplomatic dispatch and strategic reconnaissance of responses",
    meta_bn: "কূটনৈতিক যোগাযোগের ক্ষেত্রে বার্তা প্রেরণের পর অপর পক্ষের স্বতঃস্ফূর্ত মনোভাব পর্যবেক্ষণ করা অত্যন্ত গুরুত্বপূর্ণ।",
    meta_en: "Strategic diplomacy involves delivering clear communications and monitoring unvarnished reactions.",
    lexicon: "بِكِتَابِي (bi-kitābī): with my letter/dispatch; تَوَلَّ عَنْهُمْ: turn aside from them; يَرْجِعُونَ: return, respond."
  },
  29: {
    bn: "রানীর নিকট বার্তা পৌঁছালে সে বলল: 'হে সভাসদ ও পরিষদবর্গ (আল-মালা'উ - al-mala'u)! নিশ্চয়ই আমার নিকট একটি অত্যন্ত মর্যাদাপূর্ণ ও সম্মানিত কূটনৈতিক বার্তা (কিতাবুন কারীম - kitābun karīm) অর্পিত হয়েছে।",
    en: "The queen declared: 'O council members and dignitaries! Indeed, an exceptionally prestigious and noble communication has been delivered to me.'",
    core_bn: "সম্মানজনক বার্তার প্রাপ্তি ও পরিষদকে অবহিতকরণ",
    core_en: "Receipt of noble diplomatic communication and parliamentary consultation",
    meta_bn: "নেতৃত্বের কর্তব্য হলো জাতীয় সংকট বা বহিরাগত বার্তা পাওয়া মাত্র তা দায়িত্বশীল পরিষদের সামনে তুলে ধরা।",
    meta_en: "Enlightened rulers promptly present critical international communications to their advisory body.",
    lexicon: "الْمَلَأُ (al-mala'u): council, eminent assembly; كِتَابٌ كَرِيمٌ (kitābun karīm): noble, honored letter."
  },
  31: {
    bn: "'যেখানে বলা হয়েছে: আমার বিরুদ্ধে কোনো উদ্ধত শ্রেষ্ঠত্ব প্রদর্শন কোরো না (আল্লা তা'লূ 'আলাইয়্যা - allā ta'lū 'alayya), বরং সত্যের নিকট আত্মসমর্পণকারী ও অনুগত হয়ে (মুসলিমীন - muslimīn) আমার সমীপে উপস্থিত হও।'",
    en: "'Stating: Do not behave with haughty superiority toward me, but arrive before me in full, peaceful submission to truth.'",
    core_bn: "ঔদ্ধত্য বর্জন ও সত্যের কাছে আত্মসমর্পণের আহ্বান",
    core_en: "Rejecting arrogance and embracing peace and submission to divine order",
    meta_bn: "সত্যের আহ্বান মানুষকে আত্মম্ভরিতা ত্যাগ করে ন্যায়ের কাছে আত্মসমর্পণ করতে উদ্বুদ্ধ করে।",
    meta_en: "Divine diplomacy demands shedding imperial arrogance in favor of ethical surrender.",
    lexicon: "أَلَّا تَعْلُوا: do not be haughty/elevated; مُسْلِمِينَ (muslimīna): submitting, in peaceful submission."
  },
  32: {
    bn: "সে বলল: 'হে বিশিষ্ট পারিষদবর্গ! আমার এই গুরুত্বপূর্ণ বিষয়ে তোমাদের সুচিন্তিত সিদ্ধান্ত ও পরামর্শ দাও (আফতূনী ফী আমরী - aftūnī fī amrī); তোমাদের প্রত্যক্ষ উপস্থিতি ও সম্মতি ব্যতীত আমি কখনোই কোনো মৌলিক বিষয়ে চূড়ান্ত পদক্ষেপ গ্রহণ করি না (মা কুনতু ক্বাতি'আতান আমরান - mā kuntu qāṭi'atan amran)।'",
    en: "She said: 'O advisory council! Provide me with your professional counsel regarding my predicament; I never finalize any decisive resolution until you are present to deliberate with me.'",
    core_bn: "পরামর্শভিত্তিক গণতান্ত্রিক রাষ্ট্রপরিচালনা",
    core_en: "Consultative governance and institutional consensus",
    meta_bn: "গণতান্ত্রিক ও পরামর্শভিত্তিক শাসনব্যবস্থা একনায়কতন্ত্রের চেয়ে অনেক বেশি টেকসই ও দূরদর্শী।",
    meta_en: "Participatory deliberation prevents unilateral strategic errors in statecraft.",
    lexicon: "أَفْتُونِي (aftūnī): advise me, give verdict; قَاطِعَةً أَمْرًا: decisive in a matter; تَشْهَدُونِ: witness/deliberate."
  },
  33: {
    bn: "তারা বলল: 'আমরা অপরাজেয় শক্তির অধিকারী (উলূ কুওওয়াহ - ūlū quwwah) এবং রণক্ষেত্রে তীব্র সামরিক সামর্থ্যবান যোদ্ধা (উলূ বা'সিন শাদীদ - ūlū ba'sin shadīd); তবে চূড়ান্ত সিদ্ধান্ত আপনারই এখতিয়ারে, অতএব ভেবে দেখুন আপনি কী কৌশলগত আদেশ প্রদান করবেন।'",
    en: "They replied: 'We are endowed with massive technological strength and formidable martial capacity; but the supreme executive authority rests with you, so discern what mandate you will issue.'",
    core_bn: "সামরিক শক্তি ও নেতৃত্বের প্রতি পূর্ণ আস্থা",
    core_en: "Military capability subordinated to sovereign diplomatic prudence",
    meta_bn: "সামরিক শক্তি থাকা সত্ত্বেও রাষ্ট্রপ্রধানের দূরদর্শিতা ও প্রজ্ঞার ওপর আস্থা রাখা সুশৃঙ্খল জাতির লক্ষণ।",
    meta_en: "Subordinating military muscle to wise political leadership averts needless catastrophic warfare.",
    lexicon: "أُولُو قُوَّةٍ (ūlū quwwatin): possessors of power; أُولُو بَأْسٍ شَدِيدٍ: possessors of mighty valor; تَأْمُرِينَ: you command."
  },
  35: {
    bn: "'বরং আমি তাদের নিকট মূল্যবান কূটনৈতিক উপঢৌকন বা প্রস্তাব (বি-হাদিয়্যাহ - bi-hadiyyah) প্রেরণ করছি; অতঃপর আমি পর্যবেক্ষণ করে দেখব প্রেরিত প্রতিনিধিরা (আল-মুরসালূন - al-mursalūn) কী প্রত্যুত্তর নিয়ে ফিরে আসে।'",
    en: "'Instead, I will dispatch a substantial diplomatic tribute to them and closely observe with what intelligence the envoys return.'",
    core_bn: "কূটনৈতিক উপহারের মাধ্যমে উদ্দেশ্য যাচাই",
    core_en: "Diplomatic testing of intent through peaceful tribute",
    meta_bn: "যুদ্ধের সংঘাত এড়াতে প্রথমে কূটনৈতিক প্রস্তাব ও উপহার পাঠিয়ে অপর পক্ষের প্রকৃত উদ্দেশ্য অনুধাবন করা বুদ্ধিমানের কাজ।",
    meta_en: "Deploying diplomatic envoys with gifts serves to test the ideological integrity of an adversary.",
    lexicon: "بِهَدِيَّةٍ (bi-hadiyyatin): with a gift/tribute; نَاظِرَةٌ (nāẓiratun): observing; الْمُرْسَلُونَ: the messengers."
  },
  37: {
    bn: "সুলাইমান দূতের উদ্দেশ্যে বলল: 'তাদের সমীপে ফিরে যাও! আমরা অবশ্যই তাদের বিরুদ্ধে এমন এক অপ্রতিরোধ্য বাহিনী নিয়ে উপস্থিত হব যার প্রতিরোধ করার ন্যূনতম সামর্থ্য তাদের নেই (লা ক্বিবালা লাহুম বিহা - lā qibala lahum bihā); এবং আমরা অবশ্যই তাদেরকে সেখান থেকে চূড়ান্ত অবনমিত অবস্থায় বের করে দেব এবং তারা হবে ক্ষমতাচ্যুত ও পর্যুদস্ত (সাগিরূন - ṣāghirūn)।'",
    en: "Solomon told the envoy: 'Return to them! For we will inevitably advance against them with forces which they possess zero power to resist; and we will expel them from their domain thoroughly disgraced and subjugated.'",
    core_bn: "উপঢৌকনের মাধ্যমে সত্যকে আপস না করার দৃঢ়তা",
    core_en: "Refusal of bribes and unwavering stand against compromise",
    meta_bn: "সত্যের নীতিতে অটল নেতা কোনো বস্তুগত উপহার বা ঘুষের কাছে নতি স্বীকার করেন না।",
    meta_en: "Ethical sovereignty rejects materialistic bribes in favor of establishing uncompromised justice.",
    lexicon: "ارْجِعْ إِلَيْهِمْ: return to them; لَّا قِبَلَ لَهُم: no power to face; صَاغِرُونَ (ṣāghirūna): humbled, subjugated."
  },
  38: {
    bn: "অতঃপর সুলাইমান বলল: 'হে পরিষদবর্গ! তারা সত্যের আনুগত্য স্বীকার করে আমার সমীপে উপস্থিত হওয়ার পূর্বেই তোমাদের মধ্যে কে তার রাজকীয় প্রযুক্তিগত সিংহাসন (আরশিহা - 'arshihā) আমার কাছে স্থানান্তর করে নিয়ে আসতে পারবে?'",
    en: "Solomon asked: 'O council members! Which of you can transport her sovereign royal throne to me before they arrive in peaceful submission?'",
    core_bn: "সিংহাসন স্থানান্তরের প্রযুক্তিগত আহ্বান",
    core_en: "Strategic challenge to transport sovereign throne before arrival",
    meta_bn: "বস্তু ও তথ্যের দ্রুত স্থানান্তরের মাধ্যমে উন্নত বৈজ্ঞানিক ও মনস্তাত্ত্বিক প্রভাব বিস্তার করা সম্ভব।",
    meta_en: "Rapid relocation of complex matter demonstrates unprecedented technological and metaphysical mastery.",
    lexicon: "الْمَلَأُ (al-mala'u): council; بِعَرْشِهَا (bi-'arshihā): with her throne; مُسْلِمِينَ: submitting."
  },
  39: {
    bn: "জিনদের মধ্য থেকে এক অতিপ্রাকৃতিক শক্তিশালী সত্তা (ইফ্রীতুম মিনাল জিন্নি - 'ifrītun mina l-jinn) বলল: 'আপনি আপনার এই বিচারাসনের স্থান থেকে ওঠার পূর্বেই আমি তা আপনার কাছে উপস্থিত করব; এবং এই স্থানান্তর কাজের ক্ষেত্রে নিশ্চয়ই আমি প্রচণ্ড শক্তিশালী (ক্বাবিয়্যুন - qawiyyun) ও পরিপূর্ণ বিশ্বস্ত (আমীন - amīn)।'",
    en: "A formidable entity from among the subtle energetic beings (an ifrit of the jinn) said: 'I will bring it to you before you rise from your station; and indeed, for this task I am physically powerful and entirely trustworthy.'",
    core_bn: "ইফরিত জিনের দ্রুত গতির প্রস্তাব",
    core_en: "Kinetic speed and strength offered by energetic entity",
    meta_bn: "জিনের শারীরিক শক্তি থাকলেও তা তখনও মানবীয় চেতনার চেয়ে অধিক দ্রুততর হতে পারেনি।",
    meta_en: "Physical energetic entities operate within standard kinetic velocity boundaries.",
    lexicon: "عِفْرِيتٌ (ifrītun): mighty/formidable entity; قَبْلَ أَن تَقُومَ: before you rise; قَوِيٌّ أَمِينٌ: strong and trustworthy."
  },
  40: {
    bn: "আর যার নিকট মহাজাগতিক বিধানগ্রন্থ ও কোডের উন্নত জ্ঞান ছিল (আল্লাযী 'ইনদাহু 'ইলমুম মিনাল কিতাব - 'ilmun mina l-kitāb) সে বলল: 'আপনার চোখের দৃষ্টি পলক ফেলার পূর্বেই (ক্বাবলা আই ইয়ারতাদ্দা ইলাইকা তারফুক - qabla an yartadda ilayka ṭarfuk) আমি তা আপনার সম্মুখে হাজির করব!' অতঃপর সুলাইমান যখন বস্তুটিকে তার সামনে সরাসরি স্থিতিশীল ও দৃশ্যমান প্রত্যক্ষ করল (মুস্তাক্বিররান 'ইনদাহু - mustaqirran 'indahū), তখন সে বিনম্র চিত্তে বলল: 'এটি আমার প্রতিপালকের অনন্য অনুগ্রহ, যেন তিনি আমাকে পরীক্ষা করেন আমি কি কৃতজ্ঞতা প্রকাশ করি নাকি অকৃতজ্ঞ হই; যে কৃতজ্ঞতা প্রকাশ করে সে মূলত নিজের আত্মার কল্যাণেই তা করে, আর যে অকৃতজ্ঞতা দেখায়, নিশ্চয়ই আমার প্রতিপালক স্বয়ংসম্পূর্ণ অভাবমুক্ত (গানীয়্যুন - ghaniyyun) ও পরম মহানুভব (কারীম - karīm)।'",
    en: "Said the one who possessed advanced scientific knowledge of the universal Code: 'I will transport and stabilize it before your optical gaze can even blink back to you.' When Solomon saw the artifact instantaneously placed before him, he exclaimed: 'This is from the bountiful grace of my Sustainer to test whether I acknowledge gratitude or lapse into denial; whoever is grateful benefits their own soul, and whoever is ungrateful, my Sustainer is intrinsically self-sufficient and infinitely magnanimous.'",
    core_bn: "জ্ঞানভিত্তিক অতিদ্রুত বস্তু-স্থানান্তর ও শুকরিয়া",
    core_en: "Quantum-level teleportation via fundamental knowledge and supreme humility",
    meta_bn: "দৈহিক শক্তির চেয়ে তথ্য ও বিজ্ঞানের জ্ঞান হাজার গুণ বেশি শক্তিশালী ও ক্ষিপ্র; সেই শক্তির চূড়ান্ত মুহূর্তেও সুলাইমান অহংকার না করে কৃতজ্ঞতা প্রকাশ করেন।",
    meta_en: "Information theoretic mastery surpasses physical brute force; true wisdom responds to supreme mastery with humble gratitude.",
    lexicon: "عِلْمٌ مِّنَ الْكِتَابِ: knowledge of the Book/Code; طَرْفُكَ (ṭarfuka): your blink/glance; مُسْتَقِرًّا: stationary, stabilized; غَنِيٌّ كَرِيمٌ: Self-Sufficient, Generous."
  },
  41: {
    bn: "সুলাইমান নির্দেশ দিল: 'তার সিংহাসনের বাহ্যিক বিন্যাস ও নকশায় কিছু পরিবর্তন সাধন করো (নাক্কিরূ লাহা 'আরশাহা - nakkirū lahā 'arshahā); আমরা পরীক্ষা করে দেখতে চাই সে কি এর গূঢ় সত্য ও পরিচয় শনাক্ত করার দূরদর্শিতা লাভ করে (আতাহতাদী - atahtadī), নাকি সে তাদের অন্তর্ভুক্ত যারা সঠিক সত্যকে শনাক্ত করতে পারে না।'",
    en: "Solomon instructed: 'Camouflage the configuration of her throne; let us observe whether she decodes its true identity or remains among those devoid of analytical discernment.'",
    core_bn: "বুদ্ধিমত্তা ও পর্যবেক্ষণের মনস্তাত্ত্বিক পরীক্ষা",
    core_en: "Cognitive assessment and analytical discernment test",
    meta_bn: "বাহ্যিক পরিবর্তনের মাঝেও মূল সত্যকে চিনে নেওয়ার সক্ষমতাই হলো প্রকৃত প্রজ্ঞা ও বিচারবুদ্ধি।",
    meta_en: "Altering structural parameters tests an observer's ability to identify underlying invariants.",
    lexicon: "نَكِّرُوا (nakkirū): alter, disguise; أَتَهْتَدِي (atahtadī): will she be guided/discern; لَا يَهْتَدُونَ: not discerning."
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
console.log(`Successfully updated ${count} ayahs in Surah 27 Part 1.`);

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/36.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  44: {
    bn: "কেবল আমাদের বিশেষ অনুকম্পা ও রহমত (রাহমাতাম মিন্না - raḥmatam minnā) এবং এক নির্ধারিত সময়সীমা পর্যন্ত জীবন উপভোগের সুযোগ দেওয়া ছাড়া (ওয়া মাতা-'আন ইলা হীন - wa-matā'an ilā ḥīn)।",
    en: "Except as a systemic mercy from Us and an envelope of sustained survival for a calibrated duration.",
    core_bn: "স্রষ্টার অনুগ্রহ ও নির্ধারিত অবকাশ",
    core_en: "Systemic preservation and calibrated lifecycle extension granted through divine cosmic grace",
    meta_bn: "প্রকৃতির রুদ্ররোষের মাঝে মানুষের নিরাপদ টিকে থাকা কোনো বাহ্যিক শক্তির নিজস্ব বীরত্ব নয়, বরং প্রকৃতির সুষম অবকাশের ফল।",
    meta_en: "Biological persistence amidst harsh planetary forces represents calibrated thermodynamic equilibrium granted by divine grace.",
    lexicon: "رَحْمَةً مِّنَّا: mercy from Us; مَتَاعًا إِلَىٰ حِينٍ: enjoyment for a calculated time."
  },
  45: {
    bn: "আর যখন তাদেরকে সচেতন করে বলা হয়: 'তোমরা তোমাদের সামনে উপস্থিত ভবিষ্যৎ মহাবিপর্যয় এবং তোমাদের পেছনে ফেলে আসা অতীত জাতিগুলোর ধ্বংসের পরিণতিকে ভয় করো ও প্রতিরোধ করো (ইত্তাক্বূ মা বাইনা আইদীকুম ওয়া মা খালফাকুম - ittaqū mā bayna aydīkum wa-mā khalfakum), যাতে তোমরা রহমতপ্রাপ্ত হতে পারো'—তখন তারা মুখ ফিরিয়ে নেয়।",
    en: "And when they are warned: 'Shield yourselves from the impending consequences directly before you and the systemic collapses recorded behind you in history, so that you may receive cosmic grace'—they turn away.",
    core_bn: "ভবিষ্যতের ঝুঁকি ও অতীতের ধ্বংস থেকে সতর্কতা",
    core_en: "Mitigating forward existential risks and learning from historical civilizational collapses",
    meta_bn: "বিগত ধ্বংসপ্রাপ্ত জাতিগুলোর ইতিহাস এবং ভবিষ্যতে আসার সম্ভাব্য সংকট পর্যালোচনা করে বর্তমানকে নিরাপদ রাখাই প্রজ্ঞার পরিচয়।",
    meta_en: "Risk forecasting mandates studying past historical ruins to construct resilience against future systemic crises.",
    lexicon: "اتَّقُوا (ittaqū): guard/protect yourselves; مَا بَيْنَ أَيْدِيكُمْ: what is before you; مَا خَلْفَكُمْ: what is behind you."
  },
  46: {
    bn: "আর তাদের প্রতিপালকের অকাট্য মহাজাগতিক নিদর্শনাবলীর মধ্য থেকে এমন কোনো নিদর্শন তাদের কাছে উপস্থিত হয় না, যা থেকে তারা অহংকারভরে মুখ ফিরিয়ে না নেয় (কা-নূ 'আনহা মু'রিদ্বীন - kānū 'anhā mu'riḍīn)।",
    en: "And never does an empirical sign arrive unto them from the signs of their Sustainer except that they habitualy turn away from it in arrogant denial.",
    core_bn: "নিদর্শন দেখেও নিয়মিত মুখ ফিরিয়ে নেওয়া",
    core_en: "Chronic cognitive repudiation of observational empirical telemetry revealing cosmic truth",
    meta_bn: "প্রকৃতিজুড়ে ছড়িয়ে থাকা স্রষ্টার নিদর্শনাবলি দেখতে হলে পক্ষপাতহীন মন দরকার; অন্ধ অহংকার সত্যের সংকেতকে অবজ্ঞা করে।",
    meta_en: "Confirmation bias and psychological egoism filter out objective observational signals from the environment.",
    lexicon: "مِّنْ آيَاتِ رَبِّهِمْ: from the signs of their Lord; مُعْرِضِينَ (mu'riḍīn): turning away."
  },
  48: {
    bn: "আর তারা উপহাস করে বলে: 'তোমরা যদি সত্যবাদী হও, তবে বলো এই কিয়ামত ও ধ্বংসের প্রতিশ্রুতি কখন বাস্তবায়িত হবে (মাতা হাযাল ওয়া'দু - matā hādha l-wa'd)?'",
    en: "And they cynically query: 'When will this promised systemic collapse be realized, if you are indeed truthful?'",
    core_bn: "কিয়ামত নিয়ে কটাক্ষপূর্ণ সময় জিজ্ঞাসা",
    core_en: "Cynical demands for temporal coordinates of terminal cosmic collapse",
    meta_bn: "অবধারিত বিপর্যয়কে দূরবর্তী ভেবে অবহেলা করা এবং কটাক্ষ করে সময় জানতে চাওয়া সত্যপ্রত্যাখ্যানকারীদের চিরাচরিত বৈশিষ্ট্য।",
    meta_en: "Mocking inquiry regarding timelines reflects epistemic avoidance of the mathematical certainty of universal entropy.",
    lexicon: "مَتَىٰ هَٰذَا الْوَعْدُ: when is this promise; صَادِقِينَ: truthful."
  },
  49: {
    bn: "তারা তো কেবল এক আকস্মিক ও প্রচণ্ড মহাজাগতিক বিস্ফোরণ বা শকওয়েভের শব্দেরই প্রতীক্ষা করছে (সাইহাতাও ওয়াহিদা - ṣayḥataw wāḥidah), যা তাদের সম্পূর্ণ অপ্রস্তুত অবস্থায় পাকড়াও করবে—যখন তারা নিজেদের মধ্যে তুচ্ছ পার্থিব বাক-বিতণ্ডায় লিপ্ত থাকবে (তা'খুযুহুম ওয়া হুম ইয়াখিস্সিমূন - ta'khudhuhum wa-hum yakhiṣṣimūn)।",
    en: "They await nothing other than a singular devastating acoustic shockwave that will seize them abruptly while they are immersed in mundane petty disputes.",
    core_bn: "বিতণ্ডারত অবস্থায় একক মহাবিস্ফোরণের আকস্মিক আঘাত",
    core_en: "Abrupt termination by a singular cosmic shockwave while populations are absorbed in trivial disputes",
    meta_bn: "মহাপ্রলয় কোনো পূর্বঘোষণা ছাড়াই দৈনন্দিন ব্যস্ততার মধ্য দিয়ে হঠাৎ আঘাত হানবে; মানুষ বুঝতেই পারবে না কখন তার আয়ু ফুরিয়ে গেল।",
    meta_en: "Catastrophic phase transitions strike complex systems abruptly, instantly collapsing daily human socio-economic activities.",
    lexicon: "صَيْحَةً وَاحِدَةً (ṣayḥatan wāḥidatan): a single blast/shockwave; يَخِصِّمُونَ (yakhiṣṣimūn): disputing/quarreling."
  },
  50: {
    bn: "তখন তারা না কোনো অন্তিম অসিয়ত বা ইচ্ছাপত্র করার সুযোগ পাবে (ফালা ইয়াসতাত্বী'ঊনা তাওসিয়াহ - falā yastaṭī'ūna tawṣiyah), আর না নিজেদের পরিবার-পরিজনের কাছে ফিরে যাওয়ার সুযোগ পাবে (ওয়ালা ইলা আহলিহিম ইয়ারজি'ঊন - wa-lā ilā ahlihim yarji'ūn)।",
    en: "Whereupon they will not possess the latency even to execute a final testamentary bequest, nor will they return to their households.",
    core_bn: "অসিয়ত ও প্রত্যাবর্তনের শূন্য অবকাশ",
    core_en: "Zero operational latency for executing testamentary will or physical retreat to kinship hubs",
    meta_bn: "মৃত্যুর আকস্মিকতা কোনো প্রস্তুতি বা বিদায় নেওয়ার অবকাশ রাখে না; তাই জীবন থাকতে থাকতেই সত্যকে গ্রহণ করা অপরিহার্য।",
    meta_en: "Zero-latency shockwave termination precludes biological and legal resolution, terminating historical agency instantly.",
    lexicon: "تَوْصِيَةً (tawṣiyatan): a bequest/will; لَا يَسْتَطِيعُونَ: they are not able; يَرْجِعُونَ: return."
  },
  51: {
    bn: "এবং যখন শিঙ্গায় বা মহাজাগতিক সুর-তরঙ্গে ফুৎকার দেওয়া হবে (নুফিখা ফিস সূপ - nufikha fī ṣ-ṣūr), তখনই তারা কবর ও অবক্ষয়িত ভূগর্ভস্থ স্তর থেকে তাদের প্রতিপালকের বিচারমঞ্চের দিকে দ্রুতবেগে ধাবিত হবে (মিনাল আজদাছি ইলা রাব্বিহিম ইয়ানসিলূন - mina l-ajdāthi ilā rabbihim yansilūn)।",
    en: "And the cosmic sonic resonance shall be sounded; whereupon, instantly from their molecular subterranean tombs they will surge forward toward their Sustainer.",
    core_bn: "শিঙ্গার সুর-তরঙ্গ ও কবর থেকে দ্রুত পুনরুত্থান",
    core_en: "Cosmic resonance triggering reassembly and kinetic surge of reconstituted humans from subterranean matrices",
    meta_bn: "নির্দিষ্ট ফ্রিকোয়েন্সির মহাজাগতিক কম্পন সুপ্ত অণু-পরমাণুকে জাগ্রত করে মানবদেহকে পুনরায় কার্যক্ষম করে আদালতের দিকে ধাবিত করবে।",
    meta_en: "Resonant oscillatory frequencies awaken informationally stored biological templates, directing reconstituted agents to the central locus.",
    lexicon: "نُفِخَ فِي الصُّورِ: the horn/trumpet was blown; الْأَجْدَاثِ (al-ajdāth): graves/sepulchers; يَنسِلُونَ (yansilūn): rushing forth/surging."
  },
  53: {
    bn: "তা হবে কেবল এক একক প্রচণ্ড মহাজাগতিক শব্দতরঙ্গ (সাইহাতাও ওয়াহিদা - ṣayḥataw wāḥidah), আর চোখের পলকে তাদের সকলকেই সমন্বিতভাবে আমাদের সম্মুখে উপস্থিত করা হবে (জামী'উল লাদাইনা মুহদ্বারূন - jamī'ul ladaynā muḥḍarūn)।",
    en: "It will be nothing other than a singular harmonic acoustic surge, and instantly they will all be assembled in complete telemetry before Our presence.",
    core_bn: "একক শব্দতরঙ্গে সকলের চূড়ান্ত মহাজাগতিক সমাবেশ",
    core_en: "Instantaneous comprehensive assembly of all historical conscious agents triggered by a single shockwave pulse",
    meta_bn: "শত শত কোটি মানুষের পুনরুজ্জীবন ও উপস্থিতি কোনো দীর্ঘমেয়াদী জটিলতা নয়; স্রষ্টার একক আদেশে তা নিমেষেই সম্পন্ন হবে।",
    meta_en: "Systemic mass reconstitution occurs instantaneously under unified command, manifesting total informational aggregation.",
    lexicon: "صَيْحَةً وَاحِدَةً: a single blast; جَمِيعٌ لَّدَيْنَا مُحْضَرُونَ: all brought/gathered before Us."
  },
  54: {
    bn: "অতএব আজকের এই চূড়ান্ত দিবসে কোনো সত্তার প্রতি বিন্দুমাত্র অন্যায় বা জুলুম করা হবে না (ফালা তুল্বলামু নাফশুন শাই'আ - falā tuẓlamu nafsun shay'ā); আর তোমরা কেবল তারই অবিকল প্রতিফল পাবে যা তোমরা বাস্তব জীবনে সম্পাদন করতে (ইল্লা মা কুনতুম তা'মালূন - illā mā kuntum ta'malūn)।",
    en: "So on this final Day, zero injustice shall be inflicted upon any conscious soul in the slightest; and you will be recompensed with mathematical precision solely for the deeds you systematically performed.",
    core_bn: "পরম সুবিচার ও কর্মের হুবহু প্রতিফল",
    core_en: "Mathematical justice with zero systemic bias, remunerating agents strictly according to historical output",
    meta_bn: "মহাজাগতিক আদালত কোনো পক্ষপাতিত্ব করে না; প্রতিটি মানুষ কেবল তার নিজস্ব চিন্তা ও কাজের নির্ভুল সমীকরণীয় ফল ভোগ করবে।",
    meta_en: "Strict conservation of moral thermodynamics: net terminal state is a direct invariant function of individual historical work.",
    lexicon: "لَا تُظْلَمُ نَفْسٌ شَيْئًا: no soul will be wronged at all; تُجْزَوْنَ: you are recompensed; تَعْمَلُونَ: you used to do."
  },
  56: {
    bn: "তারা এবং তাদের পুণ্যময় সঙ্গীরা সুশীতল ছায়ায় (ফিল জিলাল - fī ẓilāl) সজ্জিত সুউচ্চ সিংহাসনে পরম স্বাচ্ছন্দ্যে হেলান দিয়ে বিশ্রাম নেবে (আ'লাল আরা'ইকি মুত্তাকি'ঊন - 'ala l-arā'iki muttaki'ūn)।",
    en: "They and their purified companions shall relax in tranquil microclimates of restorative shade, reclining upon elevated ornamental thrones.",
    core_bn: "সুশীতল ছায়ায় সঙ্গীদের সাথে আনন্দময় বিশ্রাম",
    core_en: "Restorative thermal environments and elevated repose enjoyed alongside compatible companions in paradise",
    meta_bn: "মানসিক ও শারীরিক অবসাদহীন অনন্ত সান্নিধ্য এবং তাপগতীয় আরামদায়ক পরিবেশ জান্নাতের চিরন্তন প্রতিদান।",
    meta_en: "Thermal comfort equilibrium coupled with psychosocial harmony characterizes post-probationary paradise.",
    lexicon: "فِي ظِلَالٍ (fī ẓilāl): in shades; عَلَى الْأَرَائِكِ: on raised thrones; مُتَّكِئُونَ: reclining."
  },
  57: {
    bn: "সেখানে তাদের জন্য থাকবে পুষ্টিকর সুস্বাদু ফলমূল (ফাকিহাতুন - fākihatun), এবং তারা যা কিছু দাবি করবে বা কল্পনা করবে তা-ই তাদের তাৎক্ষণিকভাবে উপস্থিত করা হবে (ওয়া লাহুম মা ইয়াদ্দা'ঊন - wa-lahum mā yadda'ūn)।",
    en: "Therein for them is abundant biological nutrition, and whatever they demand or conceptualize shall be instantly materialized for them.",
    core_bn: "ফলমূল ও ইচ্ছা অনুযায়ী তাৎক্ষণিক প্রাচুর্য",
    core_en: "Infinite bio-nutritional abundance and real-time ontological manifestation of conscious desires",
    meta_bn: "উচ্চতর মাত্রার জগতে ইচ্ছা ও বস্তুর প্রকাশের মধ্যবর্তী দূরত্ব শূন্যে নেমে আসে; চেতনা যা চাইবে তা-ই রূপ লাভ করবে।",
    meta_en: "Zero latency between cognitive intent and physical manifestation governs resource availability in the transcendent realm.",
    lexicon: "فَاكِهَةٌ (fākihatun): fruit/abundance; مَّا يَدَّعُونَ (mā yadda'ūn): whatever they call for/demand."
  },
  58: {
    bn: "'সালাম' অর্থাৎ পরম সার্বিক শান্তি ও নিরাপত্তা (সালামুন ক্বাওলাম মির রাব্বির রাহীম - salāmun qawlam mir-rabbin raḥīm)—পরম করুণাময় দয়ালু প্রতিপালকের পক্ষ থেকে বাণীবদ্ধ শুভেচ্ছা।",
    en: "'Peace and absolute equilibrium!'—a direct verbal transmission of greeting from an All-Merciful Sustainer.",
    core_bn: "পরম করুণাময় প্রতিপালকের পক্ষ থেকে 'সালাম' সম্ভাষণ",
    core_en: "Direct transcendent acoustic transmission of supreme peace from the Compassionate Sustainer",
    meta_bn: "স্রষ্টার পক্ষ থেকে শান্তি ও নিরাপত্তার স্বীকৃতি পাওয়া একজন সচেতন সৃষ্টির জন্য মহাজাগতিক শ্রেষ্ঠত্বের সর্বোচ্চ সম্মান।",
    meta_en: "Divine transmission of ultimate peace (Salam) signifies total ontological alignment and eternal security.",
    lexicon: "سَلَامٌ (salāmun): peace/safety; قَوْلًا مِّن رَّبٍّ رَّحِيمٍ: a word from a Merciful Lord."
  },
  59: {
    bn: "'আর হে অপরাধী সমাজ! আজকের এই দিনে তোমরা সত্যনিষ্ঠ বিশ্বাসীদের কাতার থেকে সম্পূর্ণ পৃথক হয়ে যাও (ওয়ামতাযুল ইয়াওমা আইয়্যুহাল মুজরিমূন - wamtāzu l-yawma ayyuha l-mujrimūn)।'",
    en: "'And stand definitively segregated this Day, O you convicted criminals!'",
    core_bn: "অপরাধীদের পৃথকীকরণ ও বিচ্ছিন্নতার ঘোষণা",
    core_en: "Definitive phase segregation separating systemic corruptors from constructive righteous agents",
    meta_bn: "পৃথিবীতে ভালো ও মন্দ একসাথে মিশে থাকলেও মহাজাগতিক বিচারের দিন তাদের সম্পূর্ণ আলাদা শ্রেণিবিন্যাসে বিভক্ত করা হবে।",
    meta_en: "Phase separation isolates systemic entropy from constructive nodes, establishing moral purity across distinct domains.",
    lexicon: "امْتَازُوا (imtāzū): stand apart/separate; أَيُّهَا الْمُجْرِمُونَ: O criminals/transgressors."
  },
  60: {
    bn: "'হে আদম সন্তান! আমি কি তোমাদের সাথে এই সুদৃঢ় অঙ্গীকার গ্রহণ করিনি (আলাম আ'হাদ ইলাইকুম ইয়া বানী আদামা - alam a'had ilaykum yā banī ādama) যে, তোমরা কখনোই শয়তানের দাসত্ব ও আনুগত্য করবে না (আল্লা তা'বুদুশ শায়ত্বান - allā ta'budu sh-shayṭān); কারণ সে তো তোমাদের প্রকাশ্য ও স্পষ্ট ধ্বংসকারী শত্রু ('আদুওউম মুবীন - 'aduwwum mubīn)?'",
    en: "'Did I not establish a binding covenant with you, O Children of Adam, that you should never subordinate yourselves to Satan; for he is an overt and unambiguous adversary unto you?'",
    core_bn: "শয়তানের আনুগত্য না করার ঐতিহাসিক আদি অঙ্গীকার",
    core_en: "Primordial cognitive covenant warning humanity against adversarial psychological submission to Satan",
    meta_bn: "মানুষের বিবেক ও যুক্তিতে শয়তানের ক্ষতিকর পথকে বর্জন করার আদি অঙ্গীকার গেঁথে দেওয়া হয়েছে, যাতে সে অন্ধ মোহে না পড়ে।",
    meta_en: "The evolutionary moral contract hardcoded into human sapience cautions against self-destructive subservience to entropy.",
    lexicon: "أَلَمْ أَعْهَدْ إِلَيْكُمْ: did I not covenant with you; لَا تَعْبُدُوا الشَّيْطَانَ: do not worship/serve Satan; عَدُوٌّ مُّبِينٌ: clear enemy."
  },
  61: {
    bn: "'এবং তোমরা কেবল আমারই আনুগত্য ও ইবাদত করবে (ওয়া আনি'বুদূনী - wa ani'budūnī); এটাই হচ্ছে এক নিখুঁত ও ভারসাম্যপূর্ণ সঠিক জীবনপথ (হাযা সিরাত্বুম মুসতাক্বীম - hādhā ṣirāṭum mustaqīm)।'",
    en: "'And that you should worship and align solely with Me; this alone is the straight, mathematically calibrated path.'",
    core_bn: "একমাত্র স্রষ্টার আনুগত্যই সরল ও ভারসাম্যপূর্ণ পথ",
    core_en: "Exclusive alignment with the singular Creator as the definitive straight path of thermodynamic harmony",
    meta_bn: "একমাত্র মহাবিশ্বের পরম পরিচালকের নিয়মের প্রতি আনুগত্যই মানুষকে অভ্যন্তরীণ দ্বিধাদ্বন্দ্ব থেকে মুক্ত করে সরল পথে পরিচালিত করে।",
    meta_en: "Monotheistic calibration eliminates behavioral fragmentation, guiding conscious effort along the axis of maximal moral coherence.",
    lexicon: "أَنِ اعْبُدُونِي: that you worship/serve Me; صِرَاطٌ مُّسْتَقِيمٌ: a straight/upright path."
  },
  62: {
    bn: "'অথচ সে ইতিপূর্বে তোমাদের মধ্য থেকে বহু মানবসমাজ ও বিপুল জনগোষ্ঠীকে চূড়ান্ত বিভ্রান্ত করেছে (জিবিল্লাম কাছী্রা - jibillan kathīrā); তবে কি তোমরা তোমাদের ন্যূনতম বিচারবুদ্ধি ও প্রজ্ঞা প্রয়োগ করতে না (আফালাম তাকূনূ তা'ক্বিলূন - afalam takūnū ta'qilūn)?'",
    en: "'And yet he systematically led astray an immense multitude among your ancestral populations; did you then not employ your analytical intellect?'",
    core_bn: "অতীত মানবগোষ্ঠীর বিভ্রান্তি ও বুদ্ধিবৃত্তিক ব্যর্থতা",
    core_en: "Historical deception of vast demographic aggregates, indicting their refusal to deploy rational cognition",
    meta_bn: "ইতিহাস সাক্ষী, শয়তানের মোহে পড়ে অসংখ্য জাতি ধ্বংস হয়েছে; মানুষের বুদ্ধি থাকতেও যদি সে ইতিহাস থেকে না শেখে তবে তা চরম আত্মঘাতী।",
    meta_en: "Mass demographic deception throughout history provides empirical proof of what happens when civilizations suspend critical reason.",
    lexicon: "جِبِلًّا كَثِيرًا (jibillan kathīran): a great multitude/generation; تَعْقِلُونَ: reason/use intellect."
  },
  64: {
    bn: "'তোমরা যে সত্যকে জেনে-বুঝে অস্বীকার ও কুফরী করতে (বিমা কুনতুম তাকফুরূন - bimā kuntum takfurūn), তার অমোঘ প্রতিফল হিসেবে আজ এই প্রজ্বলিত নরকের আগুনে প্রবেশ করো ও দগ্ধ হও (ইসলাওহাল ইয়াওম - iṣlawha l-yawm)।'",
    en: "'Burn therein this Day as an inescapable reaction to the systematic cognitive denial you habitually practiced!'",
    core_bn: "কুফরীর প্রতিফল হিসেবে জাহান্নামের অগ্নিতাপ",
    core_en: "Direct terminal immersion into the thermodynamic blaze as causal retribution for chronic denial",
    meta_bn: "জাহান্নামের শাস্তি কোনো আকস্মিক অবিচার নয়, বরং মানুষের আজীবন সত্য অস্বীকার ও নৈতিক অবক্ষয়ের প্রত্যক্ষ তাপগতীয় পরিণতি।",
    meta_en: "Terminal thermal retribution is the exact physical and metaphysical manifestation of prolonged ideological corruption.",
    lexicon: "اصْلَوْهَا الْيَوْمَ: burn/roast therein today; تَكْفُرُونَ: you used to deny/disbelieve."
  },
  65: {
    bn: "আজকের এই দিনে আমরা তাদের মুখমণ্ডলের স্বাভাবিক বাকশক্তিকে সম্পূর্ণ সিলগালা বা অবরুদ্ধ করে দেব (নাখতিমু 'আলা আফওয়াহিহিম - nakhtimu 'alā afwāhihim); এবং তাদের হাত আমাদের সাথে কথা বলবে (তুখাল্লিমুনা আইদীহিম - tukallimunā aydīhim) এবং তাদের পা সাক্ষ্য দেবে (তাশহাদু আরজুলুহুম - tash-hadu arjuluhum) তারা বাস্তব জীবনে কী কী অপকর্ম উপার্জন করত।",
    en: "This Day We shall place an informational seal upon their mouths, and their hands will articulate reality to Us, and their feet will testify to everything they systematically perpetrated.",
    core_bn: "মুখে সিলমোহর এবং হাত ও পায়ের বায়োমেকানিক্যাল সাক্ষ্য",
    core_en: "Locking of verbal vocalization and activation of somatic cellular and biomechanical limb logging",
    meta_bn: "মুখ দিয়ে মানুষ মিথ্যা ও আত্মপক্ষ সমর্থন করতে পারে; কিন্তু শরীরের পেশি, ত্বক ও অঙ্গপ্রত্যঙ্গের জৈব-স্মৃতিতে সংরক্ষিত তথ্য আদালতের সামনে সত্য উদঘাটন করে দেয়।",
    meta_en: "Somatic tissue memory and motor telemetry supersede deceptive verbal rhetoric, transmitting objective recordings of physical agency.",
    lexicon: "نَخْتِمُ عَلَىٰ أَفْوَاهِهِمْ (nakhtimu 'alā afwāhihim): We seal their mouths; تُكَلِّمُنَا أَيْدِيهِمْ: their hands speak to Us; تَشْهَدُ أَرْجُلُهُم: their feet testify."
  },
  66: {
    bn: "আর আমরা ইচ্ছা করলে তাদের চোখগুলোর দৃষ্টিশক্তিকে সম্পূর্ণ মুছে দিয়ে অন্ধ করে দিতে পারতাম (লা-ত্বামাসনা 'আলা আ'ইউনিহিম - la-ṭamasnā 'alā a'yunihim); তখন তারা চলার জন্য সঠিক পথের সন্ধানে পরস্পরের সাথে প্রতিযোগিতা করত, কিন্তু তারা দেখার কোনো উপায় খুঁজে পেত না (ফা-আন্না ইউবসিরূন - fa-annā yubṣirūn)?",
    en: "And had We so willed, We could have completely obliterated their ocular vision; then they would have scrambled frantically along the path, but how could they possibly perceive?",
    core_bn: "দৃষ্টিশক্তির বিলুপ্তি ও পথহারা অন্ধত্ব",
    core_en: "Total optical ablation demonstrating human utter dependence upon sensory biological faculties",
    meta_bn: "মানুষের দৃষ্টিশক্তি ও অপটিক্যাল স্নায়ু ব্যবস্থার সামান্য ভারসাম্যহীনতা ঘটলেই মানুষ তার সমস্ত অহংকার হারিয়ে অসহায় হয়ে পড়ে।",
    meta_en: "Optical sensory calibration is a fragile biological gift; nullifying photon reception reduces human agency to helpless confusion.",
    lexicon: "لَطَمَسْنَا عَلَىٰ أَعْيُنِهِمْ (la-ṭamasnā 'alā a'yunihim): We would have obliterated their eyes; فَاسْتَبَقُوا الصِّرَاطَ: they would race to the path; يُبْصِرُونَ: they see."
  },
  67: {
    bn: "আর আমরা ইচ্ছা করলে তাদের নিজস্ব অবস্থানেই তাদের দৈহিক রূপান্তর বা অবশ করে অবরুদ্ধ করে ফেলতে পারতাম (লামাসাখনাহুম 'আলা মাকানাতিহিম - la-masakhnāhum 'alā makānātihim); ফলে তারা না সম্মুখে অগ্রসর হতে পারত, আর না পশ্চাতে ফিরে যেতে পারত (ফামাস তাত্বা'ঊ মুদ্বিয়্যাও ওয়ালা ইয়ারজি'ঊন - fa-mastaṭā'ū muḍiyyaw wa-lā yarji'ūn)।",
    en: "And had We so willed, We could have immobilized and transfigured them in their very tracks; whereupon they would be powerless either to proceed forward or to regress backward.",
    core_bn: "নিজ স্থানে প্যারালাইজড বা রূপান্তরের অক্ষমতা",
    core_en: "Instant localized kinetic paralysis and cellular transmutation freezing locomotion in all directions",
    meta_bn: "পেশী ও স্নায়ুতন্ত্রের পক্ষাঘাত বা আকস্মিক জৈব রূপান্তরের মাধ্যমে মানুষ নিজের ঘরেই নিশ্চল পাথরের মতো বন্দী হয়ে যেতে পারে।",
    meta_en: "Neuromuscular paralysis and somatic freezing instantly abolish locomotive vectors, proving absolute systemic vulnerability.",
    lexicon: "لَمَسَخْنَاهُمْ عَلَىٰ مَكَانَتِهِمْ (la-masakhnāhum 'alā makānātihim): We would have transfigured/immobilized them in their place; مُّضِيًّا: going forward; يَرْجِعُونَ: returning."
  },
  68: {
    bn: "আর আমরা যাকে দীর্ঘ আয়ুষ্কাল দান করি (নু'আম্মিরহু - nu'ammirhu), আমরা সৃষ্টির ধারাবাহিকতায় তার দৈহিক ও মানসিক সক্ষমতাকে বিপরীতমুখী ও অবনমিত করে ফিরিয়ে দিই (নুনাক্কিসহু ফিল খালক্ব - nunakkis-hu fī l-khalq); তবুও কি তারা এই জৈবিক অবক্ষয়ের বিজ্ঞান অনুধাবন করে বুদ্ধি প্রয়োগ করবে না (আফালা ইয়া'ক্বিলূন - afalā ya'qilūn)?",
    en: "And whomever We grant an extended biological lifespan, We regress his physical and cognitive architecture back into vulnerability; will they not then employ their analytical intellect?",
    core_bn: "বার্ধক্য, আয়ুষ্কাল ও সৃষ্টিতে বিপরীতমুখী জৈবিক অবক্ষয়",
    core_en: "Biological senescence and cellular aging reversing physiological and cognitive capacity into childlike vulnerability",
    meta_bn: "বার্ধক্য হলো মানুষের শক্তির বিপরীতমুখী যাত্রা; শৈশবের মতো দুর্বলতায় ফিরে যাওয়া প্রমাণ করে মানুষ এক নিয়মের অধীন এবং অবিনশ্বর নয়।",
    meta_en: "Cellular senescence and telomere degradation reverse physiological capacity, demonstrating the unavoidable entropy of mortal organisms.",
    lexicon: "نُعَمِّرْهُ (nu'ammirhu): We grant him long life; نُنَكِّسْهُ فِي الْخَلْقِ (nunakkis-hu fī l-khalq): We reverse him in creation; أَفَلَا يَعْقِلُونَ: will they not then reason?"
  },
  69: {
    bn: "আর আমরা এই রাসূলকে কোনো কাল্পনিক কবিতা রচনা শিক্ষা দিইনি (মা 'আল্লামনাহুশ শি'রা - mā 'allamnāhu sh-shi'r), এবং এটা তার মর্যাদার সাথে মানানসইও নয়; এ বাণী তো কেবল এক অকাট্য মহাজাগতিক উপদেশ ও সুস্পষ্ট আলোকোজ্জ্বল কুরআন (যিকরূও ওয়া ক্বুর'আনুম মুবীন - dhikruw wa-qur'ānum mubīn)।",
    en: "And We have not instructed him in subjective poetry, nor is it fitting for his rigorous mandate; this is nothing other than an objective cosmic reminder and a crystal-clear, illuminating Quran.",
    core_bn: "কবিতা নয়, বরং সুস্পষ্ট বৈজ্ঞানিক উপদেশ ও আলোকোজ্জ্বল কুরআন",
    core_en: "Demarcation of objective divine transmission from emotional poetic conjecture",
    meta_bn: "কুরআন কোনো ভাবাবেগপূর্ণ কবিতার বই নয়, বরং এটি প্রকৃতি, নৈতিকতা ও মহাজাগতিক আইনের এক প্রামাণ্য ও স্পষ্ট জীবনসংবিধান।",
    meta_en: "Divine scripture is structurally decoupled from emotional poetic subjectivity, functioning as precise objective telemetry.",
    lexicon: "مَا عَلَّمْنَاهُ الشِّعْرَ: We did not teach him poetry; ذِكْرٌ وَقُرْآنٌ مُّبِينٌ: a reminder and a clear Quran."
  },
  72: {
    bn: "এবং আমরা সেই চতুষ্পদ জন্তুগুলোকে তাদের সম্পূর্ণ অনুগত ও বশীভূত করে দিয়েছি (যাল্লালনাহা লাহুম - dhallalnāhā lahum); ফলে তাদের মধ্য থেকে কিছু তাদের বাহন হিসেবে কাজ করে এবং কিছু থেকে তারা পুষ্টিকর খাদ্য আহার করে।",
    en: "And We systematically domesticated and subjected those animals to their command; so some of them serve as their mechanical mounts, and from others they harvest nutritional sustenance.",
    core_bn: "প্রাণীজগতের বশ্যতা, পরিবহন ও পুষ্টি",
    core_en: "Artificial and natural domestication of livestock providing mechanical transit and bio-nutritional food sources",
    meta_bn: "বিশাল শক্তিশালী উট, গরু বা ঘোড়া কীভাবে মানুষের সামান্য নির্দেশে বশীভূত হয়ে যায়—এটি প্রাণিবিজ্ঞানের এক অসাধারণ ভারসাম্য।",
    meta_en: "Mammalian domestication and behavioral submissiveness optimize energy expenditure in human agricultural logistics and nutrition.",
    lexicon: "ذَلَّلْنَاهَا لَهُمْ (dhallalnāhā lahum): We subdued/domesticated them for them; رَكُوبُهُمْ: their mounts/riding; يَأْكُلُونَ: they eat."
  },
  73: {
    bn: "এবং এগুলোর মধ্যে তাদের জন্য রয়েছে নানাবিধ শিল্পগত ও বৈষয়িক উপকারিতা (মানা-ফি' - manāfi') এবং বহুমুখী সুপেয় পানীয় (মাশারিফু - mashārib); তবুও কি তারা এর জন্য পরম কৃতজ্ঞতা প্রকাশ করবে না?",
    en: "And within them are diverse structural and industrial utilities for them and nourishing potable beverages; will they not then express analytical gratitude?",
    core_bn: "গবাদিপশুর বহুমুখী শিল্প ও পুষ্টিগুণ এবং কৃতজ্ঞতা",
    core_en: "Biochemical and material utilities derived from livestock: milk biochemistry, hides, wool, and agrarian byproducts",
    meta_bn: "পশুর দুধের পুষ্টিগুণ এবং চামড়া ও পশমের তৈরি শিল্পপণ্য মানব সভ্যতার টিকে থাকার অন্যতম প্রাচীন ভিত্তি।",
    meta_en: "Livestock physiology generates complex biochemical beverages (milk) and durable polymers (leather, wool) supporting civilizational growth.",
    lexicon: "مَنَافِعُ (manāfi'u): benefits/utilities; مَشَارِبُ (mashāribu): drinks; أَفَلَا يَشْكُرُونَ: will they not then give thanks?"
  },
  75: {
    bn: "তারা কখনোই তাদের কোনো সাহায্য করার ক্ষমতা রাখে না (লা ইয়াসতাত্বী'ঊনা নাসরাহুম - lā yastaṭī'ūna naṣrahum); বরং তারা নিজেরাই সেই অলীক শক্তিগুলোর জন্য সংগৃহীত এক প্রস্তুত বাহিনীর মতো দাঁড়িয়ে থাকে (ওয়া হুম লাহুম জুন্দুম মুহদ্বারূন - wa-hum lahum jundum muḥḍarūn)।",
    en: "Those fabricated deities possess zero power to assist them in reality; rather, their human devotees stand around them like an assembled, powerless garrison.",
    core_bn: "মিথ্যা উপাস্যদের অক্ষমতা ও মানুষের অন্ধ দাসত্ব",
    core_en: "Absolute thermodynamic and physical impotence of fabricated deities, contrasting with the pathetic loyalty of devotees",
    meta_bn: "মানুষ যাদেরকে অলৌকিক ক্ষমতার অধিকারী ভেবে পূজা করে, সেই মূর্তি বা অলীক শক্তিগুলো নিজেদেরকেই রক্ষা করতে পারে না।",
    meta_en: "Fabricated idols are inanimate inert structures; the human worshippers are the ones expending energy defending their own delusions.",
    lexicon: "لَا يَسْتَطِيعُونَ نَصْرَهُمْ: they are not able to help them; جُندٌ مُّحْضَرُونَ: an army brought forth."
  },
  76: {
    bn: "অতএব তাদের শত্রুভাবাপন্ন বক্তব্য যেন তোমাকে ব্যথিত ও নিরুৎসাহিত না করে; আমরা অবশ্যই জানি তারা সংগোপনে কী পোষণ করে এবং প্রকাশ্যে কী ঘোষণা করে (না'লামু মা ইউসিররূনা ওয়া মা ইউ'লিনূন - na'lamu mā yusirrūna wa-mā yu'linūn)।",
    en: "So let not their hostile rhetoric grieve your resolve; indeed, We possess comprehensive knowledge of whatever they conceal in secrecy and whatever they outwardly broadcast.",
    core_bn: "শত্রুদের কটূক্তিতে নিরুৎসাহিত না হওয়া এবং পূর্ণাঙ্গ জ্ঞান",
    core_en: "Psychological resilience against adversarial rhetoric, secured by divine omniscience over overt and covert telemetry",
    meta_bn: "সত্যের প্রচারককে প্রতিপক্ষের অন্ধ সমালোচনা ও কটূক্তিতে বিচলিত হতে নেই; স্রষ্টা সব গোপন ষড়যন্ত্র ও প্রকাশ্য বিরোধিতার হিসাব রাখেন।",
    meta_en: "Cognitive stability amidst adversarial propaganda is maintained through the certainty that all hidden and manifest variables are fully monitored.",
    lexicon: "فَلَا يَحْزُنكَ قَوْلُهُمْ: let not their speech grieve you; مَا يُسِرُّونَ: what they conceal; مَا يُعْلِنُونَ: what they declare."
  },
  77: {
    bn: "মানুষ কি বৈজ্ঞানিক দৃষ্টিতে গভীরভাবে লক্ষ্য করে না যে, আমরা তাকে সৃষ্টি করেছি শুক্রাণু বা একক নির্গত তরলবিন্দু থেকে (মিন নুতফাহ - min nuṭfah)? অথচ লক্ষ্য করো, সে পরিণত বয়সে পৌঁছামাত্র এক প্রকাশ্য ও কঠোর বিতর্ককারী দ্বন্দ্বে লিপ্ত হয় (খাসীমুম মুবীন - khasīmum mubīn)!",
    en: "Has not humanity analytically observed that We engineered him from a microscopic sperm droplet (nuṭfah)? Yet remarkably, he morphs into an aggressive, articulate adversary!",
    core_bn: "শুক্রাণু থেকে মানব বিকাশ এবং উদ্ধত অহংকারের বৈপরীত্য",
    core_en: "Biological metamorphosis from a single microscopic gamete zygote into a defiant, intellectually articulate disputant",
    meta_bn: "একটি অতি আণুবীক্ষণিক তরলবিন্দু থেকে নয় মাসের জটিল ভ্রূণবিকাশের মাধ্যমে বুদ্ধিমান মানুষ তৈরি হওয়ার পর সেই মানুষই স্রষ্টার অস্তিত্ব নিয়ে উদ্ধত বিতর্ক শুরু করে!",
    meta_en: "Developmental biology traces human genesis to a microscopic single-celled zygote; that this organism evolves sapience only to deny its Creator is the ultimate cognitive paradox.",
    lexicon: "مِن نُّطْفَةٍ (min nuṭfatin): from a sperm drop/gamete; خَصِيمٌ مُّبِينٌ (khaṣīmum mubīn): an open disputer/adversary."
  },
  78: {
    bn: "এবং সে আমাদের সৃষ্টির বিরুদ্ধে এক অযৌক্তিক উপমা দাঁড় করায়, অথচ সে তার নিজের আদি সৃষ্টির প্রক্রিয়াই সম্পূর্ণ বিস্মৃত হয়ে যায় (নাসিয়া খালক্বাহ - nasiya khalqah); সে উদ্ধতভাবে বলে: 'এই জীর্ণ-শীর্ণ চূর্ণবিচূর্ণ হয়ে মাটিতে মিশে যাওয়া হাড়গুলোতে পুনরায় কে প্রাণ সঞ্চার করবে (মাইঁ ইউহয়িল 'ইজ্বামা ওয়া হিয়া রামীম - may yuḥyi l-'iẓāma wa-hiya ramīm)?'",
    en: "And he constructs an arrogant analogy against Us while forgetting his own primordial genesis, demanding: 'Who could possibly reconstitute dried bones when they have decayed into pulverized dust?'",
    core_bn: "অস্থির ক্ষয় ও পুনর্জন্ম নিয়ে মানুষের অজ্ঞতাপূর্ণ প্রশ্ন",
    core_en: "Materialist reductionism questioning the reanimation of skeletal remains decayed into mineral dust",
    meta_bn: "মানুষ ভুলে যায় যে একদা তার কোনো অস্তিত্বই ছিল না; ক্যালসিয়াম ফসফেটের হাড় মাটিতে মিশে গেলেও তথ্য সংরক্ষিত থাকলে তাকে পুনর্গঠন করা স্রষ্টার জন্য কোনো কঠিন কাজ নয়।",
    meta_en: "Skeletal decomposition into mineral calcite and hydroxyapatite constitutes no informational barrier to the entity that authored the initial genetic blueprint.",
    lexicon: "نَسِيَ خَلْقَهُ: forgot his creation; الْعِظَامَ وَهِيَ رَمِيمٌ (al-'iẓāma wa-hiya ramīm): bones when they are decayed/rotten; يُحْيِي: brings to life."
  },
  79: {
    bn: "তুমি দ্ব্যর্থহীনভাবে বলে দাও: 'এগুলোতে তিনিই পুনরায় প্রাণসঞ্চার করবেন যিনি এগুলোকে প্রথমবারের মতো অস্তিত্বহীনতা থেকে সৃষ্টি করেছিলেন (আনশা'আহা আউওয়ালা মাররাহ - ansha'ahā awwala marrah); আর তিনি সৃষ্টির প্রতিটি স্তর ও প্রতিটি রূপান্তরের নিখুঁত সর্বজ্ঞানী সত্তা ('আলীম - 'alīm)।'",
    en: "Say: 'He shall reconstitute them who originated them in the first instance; for He possesses comprehensive omniscience over every structural phase of creation.'",
    core_bn: "প্রথমবারের আদি স্রষ্টাই পুনরুজ্জীবনে পূর্ণ সক্ষম",
    core_en: "Thermodynamic and informational argument: the primordial Originator retains complete structural blueprints to execute reanimation",
    meta_bn: "যিনি শূন্য থেকে প্রথমবারের মতো জটিল জীবন সৃষ্টি করতে পারেন, তাঁর পক্ষে বিদ্যমান তথ্যের ওপর ভিত্তি করে দ্বিতীয়বার তাকে ফিরিয়ে আনা আরও অনেক বেশি সহজ।",
    meta_en: "Information conservation dictates that secondary synthesis requires less thermodynamic effort than initial cosmological instantiation.",
    lexicon: "أَنشَأَهَا أَوَّلَ مَرَّةٍ: originated it the first time; بِكُلِّ خَلْقٍ عَلِيمٌ: of all creation fully Knower."
  },
  80: {
    bn: "যিনি তোমাদের জন্য সবুজ সতেজ বৃক্ষ থেকে অগ্নি প্রজ্বলনের শক্তি উৎপন্ন করে দিয়েছেন (জা'আলা লাকুম মিনাশ শাজারিল আখদ্বারি নারা - ja'ala lakum mina sh-shajari l-akhḍari nārā); আর তখনই তোমরা তা দিয়ে নির্দ্বিধায় আগুন জ্বালিয়ে থাকো।",
    en: "He who engineered for you from moist green vegetation the potential of combustible thermal fire, wherefrom you immediately ignite your flames.",
    core_bn: "সবুজ বৃক্ষ থেকে শক্তির সঞ্চয় ও আগুন প্রজ্বলন",
    core_en: "Photosynthetic solar energy capture within hydrated green flora stored as hydrocarbons and released via combustion chemistry",
    meta_bn: "সবুজ পাতার ক্লোরোফিল সূর্যের সৌরশক্তিকে রাসায়নিক শক্তিতে (সেলুলোজ ও কাঠ) রূপান্তর করে রাখে; পরবর্তীতে সেই কাঠ পোড়ালে সঞ্চিত সৌরশক্তিই আগুনের তাপ ও আলো হিসেবে নির্গত হয়।",
    meta_en: "Photosynthesis converts solar photons into biological cellulose hydrocarbons; combustion reversibly unleashes this stored biochemical energy as kinetic heat and light.",
    lexicon: "الشَّجَرِ الْأَخْضَرِ (ash-shajari l-akhḍar): the green tree; نَارًا (nāran): fire/combustion; تُوقِدُونَ: you ignite."
  },
  81: {
    bn: "তবে কি যিনি এই সুবিশাল মহাকাশমণ্ডল ও এই বিস্তীর্ণ পৃথিবী সৃষ্টি করেছেন (খালাক্বাস সামাওয়াতি ওয়াল আরদ্ব - khalaqa s-samāwāti wa-l-arḍ), তিনি কি এদের মতো ক্ষণস্থায়ী ক্ষুদ্র মানুষকে পুনরায় নতুনভাবে সৃষ্টি করতে সক্ষম নন? অবশ্যই হ্যাঁ! আর তিনিই তো হলেন পরম কুশলী সর্বস্রষ্টা (আল-খাল্লাক্ব - al-khallāq) এবং মহাজ্ঞানী (আল-'আলীম - al-'alīm)।",
    en: "Is not He who engineered the colossal cosmos of the heavens and the earth fully capable of creating the like of these mortal entities anew? Absolutely yes! For He is the Supreme Continuous Creator, the Omniscient.",
    core_bn: "মহাকাশ ও পৃথিবীর স্রষ্টার পক্ষে মানুষকে পুনর্নির্মাণ অতি সহজ",
    core_en: "Cosmological scale asymmetry: the Architect of boundless spacetime universes easily reassembles microscopic biological humans",
    meta_bn: "বিলিয়ন আলোকবর্ষ বিস্তৃত মহাবিশ্বের সৃষ্টির তুলনায় কয়েক ফুট উচ্চতার একজন মানুষের দেহ পুনর্গঠন করা পদার্থবিদ্যার দৃষ্টিতে অতি তুচ্ছ একটি কাজ।",
    meta_en: "Macro-cosmological thermodynamic engineering vastly dwarfs micro-biological reconstitution in terms of information and energy requirements.",
    lexicon: "أَوَلَيْسَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ: is not He who created heavens and earth; بَلَىٰ (balā): yes indeed; الْخَلَّاقُ الْعَلِيمُ: the Supreme Creator, All-Knowing."
  },
  82: {
    bn: "তাঁর সার্বভৌম বিধান তো কেবল এই যে, তিনি যখন কোনো কিছুর সৃষ্টি বা রূপান্তরের অভিপ্রায় করেন (আরাদা শাই'আ - arāda shay'ā), তখন তিনি কেবল তাকে নির্দেশ দেন: 'হও' (কুন - kun), আর সাথে সাথেই তা অস্তিত্বে পরিণত হয়ে যায় (ফা-ইয়াকূন - fa-yakūn)।",
    en: "His supreme sovereign command, when He decrees the instantiation of any entity, is merely to pronounce to it: 'Be!'—and instantaneously it collapses into physical reality.",
    core_bn: "'কুন ফা-ইয়াকুন'—তাৎক্ষণিক ঐশ্বরিক সৃষ্টির অমোঘ আদেশ",
    core_en: "The primordial quantum command 'Kun fa-yakun' executing instantaneous ontological state transition from potentiality to physical reality",
    meta_bn: "আল্লাহর সৃষ্টির জন্য কোনো বাহ্যিক যন্ত্রপাতির প্রয়োজন নেই; পরম সচেতন ইচ্ছাই কোনো বস্তুর অস্তিত্বের সম্ভাব্যতাকে সাথে সাথে বাস্তব রূপ দেয়।",
    meta_en: "Ontological collapse of probabilistic state into physical instantiation occurs instantaneously upon supreme divine command.",
    lexicon: "إِنَّمَا أَمْرُهُ: His command is only; أَرَادَ شَيْئًا: He intends a thing; كُن فَيَكُونُ (kun fa-yakūn): Be! and it is."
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
console.log(`Successfully updated ${count} ayahs in Surah 36 (Part 2).`);

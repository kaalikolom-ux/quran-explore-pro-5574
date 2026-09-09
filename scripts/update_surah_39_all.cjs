const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/39.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  9: {
    bn: "তবে কি সেই ব্যক্তি শ্রেষ্ঠ, যে রাতের বিভিন্ন প্রহরে বিনম্র শ্রদ্ধায় সিজদারত ও দণ্ডায়মান অবস্থায় গভীর ভক্তিতে অনুগত থাকে (ক্বানিতুন আনা'আল লাইলি সাজিদাও ওয়া ক্বা'ইমা - qānitun ānā'a l-layli sājidaw wa-qā'imā), আখেরাতের জবাবদিহিতাকে ভয় করে এবং তার প্রতিপালকের রহমত ও অনুগ্রহের প্রত্যাশা করে? তুমি বলে দাও: 'যাঁরা জ্ঞান রাখে এবং যাঁরা জ্ঞান রাখে না, তারা কি কখনোই এক সমান হতে পারে (হাল ইয়াস্তাবিল্লাযীনা ইয়া'লামূনা ওয়াল্লাযীনা লা ইয়া'লামূন - hal yastawī lladhīna ya'lamūna wa-lladhīna lā ya'lamūn)?' প্রকৃতপক্ষে কেবল গভীর প্রজ্ঞা ও তীক্ষ্ণ বিবেকসম্পন্ন মানুষেরাই সত্য উপলব্ধি করে (উলুল আলবাব - ulu l-albāb)।",
    en: "Is the one who devotes the watches of the night in humble prostration and standing in profound reverence, conscious of the Hereafter, and yearning for the cosmic mercy of his Sustainer, equal to an arrogant denier? Say: 'Are those who possess verified knowledge equal to those who do not possess knowledge?' Only people of deep cognitive intellect and discernment reflect with insight.",
    core_bn: "জ্ঞানবান ও অজ্ঞের মৌলিক অসমতা এবং রাতের একাগ্র সাধনা",
    core_en: "Categorical epistemic inequality separating the scientifically and spiritually enlightened from the ignorant, anchored in nighttime contemplative devotion",
    meta_bn: "কুরআনের এই দ্ব্যর্থহীন ঘোষণা স্পষ্ট করে যে, জ্ঞান ও অজ্ঞতা কখনোই সমান হতে পারে না; জ্ঞানার্জন ও মননশীলতাই মানুষের শ্রেষ্ঠত্বের মাপকাঠি।",
    meta_en: "Epistemological asymmetry is foundational: knowledge is an active entropy-reducing force, while ignorance drives systemic degradation.",
    lexicon: "قَانِتٌ (qānitun): devoutly obedient; آنَاءَ اللَّيْلِ: hours of the night; هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ: are those who know equal; أُولُو الْأَلْبَابِ: people of intellect."
  },
  12: {
    bn: "'এবং আমাকে সুস্পষ্ট নির্দেশ প্রদান করা হয়েছে যেন আমি সত্যের প্রতি পরম আত্মসমর্পণকারীদের মাঝে সর্বাগ্রে অবস্থান করি (আউওয়ালাল মুসলিমীন - awwala l-muslimīn)।'",
    en: "'And I have been commanded to be the foremost pioneer among those who surrender in absolute alignment with divine truth.'",
    core_bn: "আত্মসমর্পণে অগ্রগামী হওয়ার ঐশ্বরিক আদেশ",
    core_en: "Mandate for frontline personal leadership: being the primary exemplar of voluntary submission to universal reality",
    meta_bn: "যেকোনো বিপ্লব বা আদর্শের নেতাকে নিজে প্রথম সেই আদর্শের পূর্ণ অনুসারী ও অনুগত হতে হয়।",
    meta_en: "Authentic leadership requires baseline behavioral alignment, exemplifying structural compliance before directing the collective.",
    lexicon: "أُمِرْتُ: I have been commanded; أَوَّلَ الْمُسْلِمِينَ (awwala l-muslimīn): the first/foremost of those who submit."
  },
  13: {
    bn: "তুমি বলে দাও: 'আমি যদি আমার প্রতিপালকের বিধান ও নির্দেশ অমান্য করি, তবে আমি এক অতি ভয়াবহ মহাদিবসের অমোঘ শাস্তির আশঙ্কা করি ('আযাবা ইয়াওমিন 'আজ়ীম - 'adhāba yawmin 'aẓīm)।'",
    en: "Say: 'Indeed, if I were to disobey the cosmic law of my Sustainer, I dread the catastrophic retribution of a momentous Day!'",
    core_bn: "স্রষ্টার আদেশ অমান্যের ভয়াবহ পরিণতির ভয়",
    core_en: "Universal accountability: even the highest prophetic node is strictly bounded by the catastrophic consequences of disobedience",
    meta_bn: "আইন সবার জন্য সমান; স্বয়ং রাসূলও যদি ঐশ্বরিক আইন ভঙ্গ করতেন, তবে তিনিও সেই মহাদিবসের শাস্তির মুখোমুখি হতেন।",
    meta_en: "Constitutional invariance: fundamental laws of cosmic accountability apply universally, leaving zero exceptions for leadership nodes.",
    lexicon: "إِنْ عَصَيْتُ رَبِّي: if I disobey my Lord; عَذَابَ يَوْمٍ عَظِيمٍ: punishment of a great/momentous Day."
  },
  24: {
    bn: "তবে কি যে ব্যক্তি কিয়ামতের মহা সংকটময় দিনে তার মুখমণ্ডল দিয়েই সেই ভয়াবহ শাস্তির আঘাত প্রতিহত করতে বাধ্য হবে (বি-ওয়াজহিহী সূ'আল 'আযাব - bi-wajhihī sū'a l-'adhāb), সে কি তার মতো যে সম্পূর্ণ নিরাপদ? আর অত্যাচারী অপরাধীদের ঘোষণা করে বলা হবে: 'তোমরা বাস্তব জীবনে যা উপার্জন করতে তারই বিষময় প্রতিফল আজ ভোগ করো (যূক্বূ মা কুনতুম তাকসিবূন - dhūqū mā kuntum taksibūn)।'",
    en: "Then is he who must shield himself with his vulnerable face from the terrifying impact of retribution on the Day of Resurrection comparable to one who is secure? And it will be proclaimed unto the unjust: 'Taste the bitter consequences of the operational corruption you used to perpetrate!'",
    core_bn: "মুখমণ্ডল দিয়ে আঘাত প্রতিহত করার অসহায়ত্ব এবং কর্মফল",
    core_en: "Physical helplessness forcing the face to absorb destructive trauma, contrasting with systemic security",
    meta_bn: "হাত-পা অকার্যকর হয়ে যাওয়ার পর মানুষের সবচেয়ে সম্মানিত ও সংবেদনশীল অঙ্গ মুখমণ্ডল দিয়ে আঘাত সহ্য করা চরম লাঞ্ছনার চিত্র।",
    meta_en: "Complete biomechanical helplessness: exposure of primary sensory and communicative faculties to blunt trauma reflects total systemic collapse.",
    lexicon: "يَتَّقِي بِوَجْهِهِ (yattaqī bi-wajhihi): shields with his face; سُوءَ الْعَذَابِ: the terrible punishment; بِمَا كُنتُمْ تَكْسِبُونَ: for what you used to earn."
  },
  25: {
    bn: "তাদের পূর্ববর্তী জাতিগুলোও একইভাবে সত্যকে মিথ্যা প্রতিপন্ন করেছিল; ফলে তাদের ওপর এমন অচিন্ত্যনীয় দিক থেকে মহাবিপর্যয় ও শাস্তি নেমে এসেছিল যা তারা কখনো কল্পনাও করতে পারেনি (মিন হাইছু লা ইয়াশ'উরূন - min ḥaythu lā yash'urūn)।",
    en: "Those preceding them also repudiated empirical truth; thereupon devastating retribution struck them from vectors they could never anticipate or perceive.",
    core_bn: "অপ্রত্যাশিত দিক থেকে আকস্মিক বিপর্যয়ের আঘাত",
    core_en: "Systemic collapse descending from unmonitored parameters, bypassing vulnerable blindspots",
    meta_bn: "প্রাকৃতিক দুর্যোগ বা ঐতিহাসিক পতন অনেক সময় এমন অপ্রত্যাশিত উৎস থেকে আসে যা আধুনিক প্রযুক্তির রাডারেও ধরা পড়ে না।",
    meta_en: "Non-linear systemic failure strikes through orthogonal vulnerabilities that lie outside existing surveillance matrices.",
    lexicon: "كَذَّبَ الَّذِينَ مِن قَبْلِهِمْ: those before them denied; مِنْ حَيْثُ لَا يَشْعُرُونَ: from whence they did not perceive/anticipate."
  },
  27: {
    bn: "আর আমরা অবশ্যই এই মহিমান্বিত কুরআনে মানুষের কল্যাণের জন্য সর্বপ্রকার বৈজ্ঞানিক যুক্তি, উপমা ও বাস্তব দৃষ্টান্ত পেশ করেছি (মিন কুল্লি মাছাল - min kulli mathal), যাতে তারা গভীর উপদেশ ও প্রজ্ঞা গ্রহণ করতে পারে (লা'আল্লাহুম ইয়াতাযাক্কারূন - la'allahum yatadhakkarūn)।",
    en: "And We have certainly cited for humanity in this rigorous Quran every manner of illustrative parable and scientific model, so that they may analytically reflect.",
    core_bn: "কুরআনে সর্বপ্রকার উপমা ও বাস্তব দৃষ্টান্তের অবতারণা",
    core_en: "Comprehensive epistemological modeling deploying diverse archetypes and analogies to optimize human cognitive processing",
    meta_bn: "কুরআনে বিবিধ উপমা ও রূপক ব্যবহারের উদ্দেশ্য হলো জটিল মহাজাগতিক ও মনস্তাত্ত্বিক সত্যকে মানুষের সহজবোধ্য করা।",
    meta_en: "Pedagogical diversity: using diverse analogical models facilitates conceptual integration across varying cognitive baselines.",
    lexicon: "مِن كُلِّ مَثَلٍ (min kulli mathal): from every kind of parable/example; يَتَذَكَّرُونَ: they remember/reflect."
  },
  28: {
    bn: "এক সুস্পষ্ট ও নির্ভুল আরবি ভাষার কুরআন (ক্বুর'আনান 'আরাবিয়্যান - qur'ānan 'arabiyyan)—যাতে বিন্দুমাত্র কোনো বক্রতা, অসঙ্গতি বা ত্রুটি নেই (গাইরা যী 'ইওয়াজ - ghayra dhī 'iwaj); যাতে তারা আত্মসংযমী সচেতন হয়ে আত্মরক্ষা করতে পারে (লা'আল্লাহুম ইয়াত্তাক্বূন - la'allahum yattaqūn)।",
    en: "An articulate Arabic Quran devoid of all distortion, crookedness, or internal contradiction, so that they may cultivate vigilant self-discipline.",
    core_bn: "বক্রতা ও অসঙ্গতিহীন নির্ভুল আরবি কুরআন",
    core_en: "Epistemological perfection: an articulate transmission completely free from internal contradiction or crookedness (Ghayra Dhi 'Iwaj)",
    meta_bn: "কুরআন সূরা ৪:৮২-এর নীতি অনুযায়ী সম্পূর্ণ স্ববিরোধিতাহীন; এর ভাষাগত ও তাত্ত্বিক গঠন নিখুঁত বৈজ্ঞানিক সামঞ্জস্যে সুরক্ষিত।",
    meta_en: "Zero semantic noise and mathematical logical consistency (consistency_4_82) characterize the pristine informational transmission.",
    lexicon: "قُرْآنًا عَرَبِيًّا: an Arabic Quran; غَيْرَ ذِي عِوَجٍ (ghayra dhī 'iwaj): without any crookedness/distortion; يَتَّقُونَ: they may guard/protect."
  },
  30: {
    bn: "নিশ্চয়ই তুমিও একদিন মৃত্যুবরণ করবে (ইন্নাকা মাইয়্যিত - innaka mayyit), এবং নিশ্চয়ই তারাও সকলেই মৃত্যুবরণ করবে (ওয়া ইন্নাহুম মাইয়্যিতূন - wa-innahum mayyitūn)।",
    en: "Indeed, you shall inevitably experience mortality, and they too shall unequivocally undergo biological death.",
    core_bn: "মৃত্যুর সার্বজনীন ও অমোঘ জৈবিক অনিবার্যতা",
    core_en: "The universal mortality theorem: inescapable biological entropy governing every sapient node including the Prophet",
    meta_bn: "মৃত্যু প্রতিটি জীবের জন্য পদার্থবিদ্যা ও জীববিজ্ঞানের অপরিবর্তনীয় নিয়ম; কোনো মানুষই এই পার্থিব জগতে অমর নয়।",
    meta_en: "Thermodynamic and biological entropy is absolute; cellular senescence and demise are the invariant fate of all living organisms.",
    lexicon: "إِنَّكَ مَيِّتٌ (innaka mayyit): indeed you are mortal/will die; وَإِنَّهُم مَّيِّتُونَ: and they are mortal/will die."
  },
  31: {
    bn: "অতঃপর মহাপ্রলয় ও কিয়ামতের মহা দিবসে তোমরা সকলেই তোমাদের প্রতিপালকের বিচার আদালতের সম্মুখে পারস্পরিক বাদানুবাদ ও বিতর্কের চূড়ান্ত নিষ্পত্তি করবে (ইনদাহ রাব্বিকুম তাখতাসিমূন - 'inda rabbikum takhtaṣimūn)।",
    en: "Then on the Day of Universal Resurrection, you will all definitively debate and adjudicate your historical disputes before your Sustainer.",
    core_bn: "কিয়ামতের আদালতে পারস্পরিক বিতর্কের চূড়ান্ত নিষ্পত্তি",
    core_en: "Definitive judicial resolution of historical civilizational disputes before the universal cosmic court",
    meta_bn: "পার্থিব জগতের সমস্ত মতবিরোধ, রাজনৈতিক দ্বন্দ্ব ও দার্শনিক বিতর্কের চূড়ান্ত ও নির্ভুল মীমাংসা মহাজাগতিক আদালতে সম্পন্ন হবে।",
    meta_en: "The terminal checkpoint adjudicates all historical controversies under conditions of complete informational transparency.",
    lexicon: "يَوْمَ الْقِيَامَةِ: Day of Resurrection; عِندَ رَبِّكُمْ: before your Lord; تَخْتَصِمُونَ (takhtaṣimūn): you will dispute/litigate."
  },
  33: {
    bn: "আর যিনি স্বয়ং সত্য নিয়ে আগমন করেছেন (জা'আ বিস-সিদ্বক্ব - jā'a biṣ-ṣidq) এবং যিনি সেই সত্যকে অকপটে সত্যায়িত ও নিশ্চিত করেছেন (ওয়া সাদ্দাক্বা বিহ - wa-ṣaddaqal bih)—তাঁরাই হচ্ছেন প্রকৃত সচেতন মুত্তাকী (মুত্তাক্বূন - muttaqūn)।",
    en: "And the one who arrived with verified objective truth and the one who fully authenticated and embraced it—those are indeed the truly conscientious, firewall-protected righteous.",
    core_bn: "সত্যের বাহক ও সত্যকে সত্যায়নকারীর শ্রেষ্ঠত্ব",
    core_en: "Dual synergy of prophetic truth transmission and courageous evidential verification defining authentic righteousness",
    meta_bn: "কেবল সত্যের ঘোষণা দেওয়াই নয়, বরং বিবেক ও যুক্তি দিয়ে সেই সত্যকে ধারণ ও সমর্থন করাই সত্যিকারের তাকওয়া।",
    meta_en: "Coupling objective truth generation with high-fidelity social verification represents the pinnacle of ethical integrity.",
    lexicon: "جَاءَ بِالصِّدْقِ (jā'a biṣ-ṣidq): came with the truth; صَدَّقَ بِهِ: confirmed/verified it; الْمُتَّقُونَ: the righteous/guarded."
  },
  34: {
    bn: "তারা তাদের প্রতিপালকের সান্নিধ্যে যা কিছু কামনা করবে তা-ই তাদের জন্য প্রস্তুত থাকবে (লাহুম মা ইয়াশা'ঊনা 'ইনদা রাব্বিহিম - lahum mā yashā'ūna 'inda rabbihim); এ হলো নিষ্ঠাবান সৎকর্মশীলদের (আল-মুহসিনীন - al-muḥsinīn) অনুপম প্রতিদান।",
    en: "For them is whatever they conceptualize and desire in the presence of their Sustainer; that is the exquisite recompense for the dedicated agents of excellence.",
    core_bn: "ইচ্ছা অনুযায়ী তাৎক্ষণিক প্রাপ্তি ও সৎকর্মের প্রতিদান",
    core_en: "Unconstrained fulfillment of conscious desires in proximity to the Sustainer, remunerating operational excellence",
    meta_bn: "উচ্চতর জগতে মানুষের ইচ্ছাশক্তি ও বস্তুর রূপান্তরের মধ্যবর্তী কোনো দূরত্ব থাকবে না; যা চাইবে তা-ই উপস্থিত হবে।",
    meta_en: "Zero latency between cognitive intent and systemic manifestation represents the reward function for righteous output.",
    lexicon: "مَّا يَشَاءُونَ: whatever they desire/will; جَزَاءُ الْمُحْسِنِينَ: the reward of the good-doers."
  },
  39: {
    bn: "তুমি ঘোষণা করে দাও: 'হে আমার সম্প্রদায়! তোমরা তোমাদের নিজস্ব সামর্থ্য ও নীতি অনুযায়ী কর্ম চালিয়ে যাও (ই'মালূ 'আলা মাকানাতিকুম - i'malū 'alā makānatikum), নিশ্চয়ই আমিও আমার দায়িত্ব পালন করে যাচ্ছি; অতঃপর অচিরেই তোমরা জানতে পারবে (ফাসাওফা তা'লামূন - fa-sawfa ta'lamūn),'",
    en: "Proclaim: 'O my community! Continue operating according to your chosen positions and protocols, indeed I am operating according to mine; soon you shall empirically know,'",
    core_bn: "নিজ নিজ অবস্থানে অবিচল কাজ এবং অদূরবর্তী পরিণতির চ্যালেঞ্জ",
    core_en: "Definitive divergence: challenging the opposition to exhaust their methodology while the righteous adhere to verified mission",
    meta_bn: "অযথা বিতর্ক না করে বিরোধীদের নিজের মতো কাজ করতে দিয়ে নিজে সত্যের পথে অবিচল থাকাই আত্মবিশ্বাসের চূড়ান্ত প্রকাশ।",
    meta_en: "Operational divergence: permitting conflicting systems to play out to their mathematical conclusions to observe which survives.",
    lexicon: "اعْمَلُوا عَلَىٰ مَكَانَتِكُمْ: work according to your position; فَسَوْفَ تَعْلَمُونَ: so soon you will know."
  },
  40: {
    bn: "'কার ওপর নেমে আসে এমন এক শাস্তি যা তাকে দুনিয়াতেই চরম লাঞ্ছিত ও অপদস্থ করে (ইউখযীহ - yukhzīh), এবং কার ওপর পতিত হয় এক চিরস্থায়ী ও অপরিবর্তনীয় অবক্ষয়ের শাস্তি ('আযাবুম মুক্বীম - 'adhābum muqīm)।'",
    en: "'Upon whom descends a retribution that disgraces and shatters him, and upon whom falls an unceasing, perpetual collapse.'",
    core_bn: "লাঞ্ছনাদায়ক পার্থিব শাস্তি ও চিরস্থায়ী পরকালীন বিপর্যয়",
    core_en: "Dual-phase consequence: historical sociopolitical humiliation followed by permanent thermodynamic collapse",
    meta_bn: "অন্যায় ও অহংকারের ফল কেবল আখেরাতেই নয়, পৃথিবীতেও চরম অপমানের মুখোমুখি হওয়ার মাধ্যমে শুরু হয়।",
    meta_en: "Systemic decay manifests initially as sociopolitical collapse before culminating in eternal punitive entropy.",
    lexicon: "عَذَابٌ يُخْزِيهِ (adhābun yukhzīh): a punishment that disgraces him; عَذَابٌ مُّقِيمٌ: an abiding/perpetual punishment."
  },
  41: {
    bn: "নিশ্চয়ই আমরা মানবজাতির সার্বিক কল্যাণের জন্য তোমার ওপর এই সত্য কিতাব অবতীর্ণ করেছি (বিল হাক্বক্ব - bi-l-ḥaqq); অতএব যে ব্যক্তি এই সঠিক পথ গ্রহণ করে সে তো নিজের আত্মিক সত্তার মঙ্গলের জন্যই তা গ্রহণ করে (ফা-লিনাফসিহ - fa-linafsih); আর যে ব্যক্তি বিপথগামী ও সত্যচ্যুত হয় সে কেবল নিজের সত্তার বিরুদ্ধেই সত্যচ্যুত হয় (ফা-ইন্নামা ইয়াদ্বিল্লু 'আলাইহা - fa-innamā yaḍillu 'alayhā); আর তুমি তাদের ওপর কোনো বাধ্যতামূলক অভিভাবক বা জিম্মাদার নও (ওয়া মা আনতা 'আলাইহিম বি-ওয়াকীল - wa mā anta 'alayhim bi-wakīl)।",
    en: "Indeed, We have revealed upon you this foundational Scripture for all humanity in objective truth; so whoever accepts guidance does so to the benefit of his own soul; and whoever deviates strays solely to his own detriment; and you are not an enforced guardian over their choices.",
    core_bn: "মুক্ত ইচ্ছার স্বাধীন নির্বাচন এবং অভিভাবকহীন ব্যক্তিগত দায়",
    core_en: "Personal moral sovereignty: self-benefiting nature of guidance versus self-harming nature of error, under non-coercive leadership",
    meta_bn: "কুরআন কাউকে জোর করে চাপিয়ে দেওয়া হয় না; সত্যকে মানা বা না মানার স্বাধীন ইচ্ছা মানুষের নিজের এবং তার পরিণতির দায়ভারও সম্পূর্ণ তার একার।",
    meta_en: "Individual moral autonomy: epistemological guidance operates as non-coercive information; systemic payoff or loss accrues strictly to the choosing agent.",
    lexicon: "بِالْحَقِّ (bi-l-ḥaqq): with truth; فَلِنَفْسِهِ: for his own soul; يَضِلُّ عَلَيْهَا: strays against it; بِوَكِيلٍ (bi-wakīl): a trustee/guardian."
  },
  48: {
    bn: "এবং তারা বাস্তব জীবনে যে সমস্ত জঘন্য অপকর্ম উপার্জন করেছিল তার সব মন্দ পরিণতি তাদের সম্মুখে স্পষ্টভাবে উন্মোচিত হবে (সায়্যি'আতু মা কাসাবূ - sayyi'ātu mā kasabū), এবং তারা যে সত্যকে নিয়ে বিদ্রূপ ও উপহাস করত তা-ই তাদেরকে চারদিক থেকে ঘিরে ফেলবে (হাক্বা বিহিম মা কা-নূ বিহী ইয়াসতাহযি'ঊন - ḥāqa bihim mā kānū bihī yastahzi'ūn)।",
    en: "And the toxic reality of the evil deeds they systematically committed will become visually and empirically manifest unto them, and the very truths they habitually mocked will encircle them on all fronts.",
    core_bn: "কৃতকর্মের মন্দ ফলের উন্মোচন ও উপহাসের পরিণতি",
    core_en: "Empirical revelation of accumulated operational toxicity, with mocked warnings encircling them as inescapable reality",
    meta_bn: "মানুষ যা গোপনে বা প্রকাশ্যে করে, তার অমোঘ প্রতিক্রিয়া মহাবিশ্বের আইনে প্রকাশিত হয়ে তাকেই গ্রাস করে।",
    meta_en: "Systemic feedback loops: historical human malice is mathematically reflected back upon its originators, encircling them.",
    lexicon: "سَيِّئَاتُ مَا كَسَبُوا: the evils of what they earned; حَاقَ بِهِم: encircled them; يَسْتَهْزِئُونَ: they mock."
  },
  50: {
    bn: "তাদের পূর্ববর্তী অতীত জাতিগুলোও ঠিক একই অহংকারী দাবি করেছিল; কিন্তু তাদের উপার্জিত বিপুল ধনসম্পদ ও ক্ষমতা তাদের কোনো কাজেই আসেনি (ফামা আগনা 'আনহুম মা কা-নূ ইয়াকসিবূন - famā aghnā 'anhum mā kānū yaksibūn)।",
    en: "Those who preceded them asserted the very same hubristic claims; yet all the capital, power, and operational assets they accumulated availed them zero benefit.",
    core_bn: "অতীতের অহংকার এবং ধনবলের চূড়ান্ত অকার্যকারিতা",
    core_en: "Historical futility: massive capital and technological accumulation failing to shield ancient civilizations from systemic collapse",
    meta_bn: "টাকা, ক্ষমতা বা অস্ত্র কখনোই কোনো সমাজকে ধ্বংসের হাত থেকে বাঁচাতে পারে না যদি তাদের নৈতিক ভিত ভেঙে পড়ে।",
    meta_en: "Economic and technological capital possesses zero mitigation capacity against macroeconomic and ecological collapse driven by moral bankruptcy.",
    lexicon: "قَالَهَا الَّذِينَ مِن قَبْلِهِمْ: said it those before them; فَمَا أَغْنَىٰ عَنْهُم: but it did not avail them; يَكْسِبُونَ: they earned."
  },
  51: {
    bn: "অতঃপর তাদের উপার্জিত যাবতীয় অন্যায় ও অবিচারের বিষময় মন্দ পরিণতি তাদের ওপর আঘাত হানল (ফা-আসাবাহুম সায়্যি'আতু মা কাসাবূ - fa-aṣābahum sayyi'ātu mā kasabū); আর এদের মধ্য থেকেও যারা অবিচার ও সীমালঙ্ঘন করেছে তাদের ওপরও তাদের কৃতকর্মের পরিণতি অচিরেই আঘাত হানবে, এবং তারা আমাদের প্রাকৃতিক নিয়ন্ত্রণকে পরাভূত বা ব্যর্থ করতে কখনোই সক্ষম হবে না (ওয়া মা হুম বিমু'জিযীন - wa mā hum bi-mu'jizīn)।",
    en: "Then the destructive consequences of the corruption they engineered struck them directly; and those who transgress among these present deniers will likewise be struck by the consequences of their deeds, and they can never incapacitate Our cosmic laws.",
    core_bn: "অপকর্মের অমোঘ আঘাত এবং স্রষ্টার বিধানকে ফাঁকি দেওয়ার অসম্ভবতা",
    core_en: "Deterministic retribution striking transgressors, who possess zero capability to outmaneuver or frustrate cosmic law",
    meta_bn: "প্রাকৃতিক কর্মফলের আঘাত থেকে বাঁচার কোনো উপায় নেই; কেউ স্রষ্টার মহাজাগতিক বিধানের বাইরে পালিয়ে যেতে পারে না।",
    meta_en: "Causal inevitability: human agency can never evade or neutralize the mathematical equilibrium restored by natural consequences.",
    lexicon: "فَأَصَابَهُمْ سَيِّئَاتُ: so struck them the evils of; بِمُعْجِزِينَ (bi-mu'jizīn): able to escape/thwart."
  },
  54: {
    bn: "'অতএব তোমরা তোমাদের প্রতিপালকের দিকে বিনম্র শ্রদ্ধায় ফিরে আসো (আনীবূ ইলা রাব্বিকুম - anībū ilā rabbikum) এবং তাঁর অমোঘ বিধানে পূর্ণ আত্মসমর্পণ করো (ওয়া আসলিমূ লাহু - wa-aslimū lah)—তোমাদের ওপর আকস্মিক শাস্তি নেমে আসার পূর্বেই; কারণ একবার তা নেমে আসলে তোমাদের কোনোভাবেই সাহায্য করা হবে না (ছুম্মা লা তুনসারূন - thumma lā tunṣarūn)।'",
    en: "'Therefore return penitently unto your Sustainer in complete alignment, and surrender unconditionally to His cosmic governance before the retribution strikes you abruptly; for thereafter you shall receive zero rescue or assistance.'",
    core_bn: "শাস্তি আসার পূর্বেই অনুতপ্ত হয়ে আত্মসমর্পণের তাগিদ",
    core_en: "Urgent call for pre-emptive cognitive recalibration and alignment with cosmic governance prior to terminal phase collapse",
    meta_bn: "বিপর্যয় আসার আগেই ভুল সংশোধন করা সম্ভব; বিপর্যয় ঘটে যাওয়ার পর সাহায্য পাওয়ার কোনো সুযোগ থাকে না।",
    meta_en: "Pre-terminal intervention envelope: cognitive reset and structural repentance must occur before the irreversible phase boundary.",
    lexicon: "أَنِيبُوا إِلَىٰ رَبِّكُمْ (anībū ilā rabbikum): return/turn in repentance to your Lord; أَسْلِمُوا لَهُ: surrender/submit to Him; لَا تُنصَرُونَ: you will not be helped."
  },
  55: {
    bn: "'এবং তোমাদের প্রতিপালকের পক্ষ থেকে তোমাদের প্রতি অবতীর্ণ সর্বোত্তম জীবনাদর্শের নিখুঁত অনুসরণ করো (ওয়াত-তাবি'ঊ আহসানা মা উনযিলা ইলাইকুম - wattabi'ū aḥsana mā unzila ilaykum)—তোমাদের ওপর আকস্মিক ও অভাবনীয়ভাবে শাস্তি নেমে আসার পূর্বেই, যখন তোমরা বিন্দুমাত্র আঁচও করতে পারবে না (ওয়া আনতুম লা তাশ'উরূন - wa-antum lā tash'urūn)।'",
    en: "'And adhere rigorously to the optimal principles transmitted unto you from your Sustainer, before the retribution descends upon you suddenly while you perceive zero warning signals.'",
    core_bn: "সর্বোত্তম ঐশী বিধানের অনুসরণ ও অসচেতন অবস্থায় শাস্তির সতর্কতা",
    core_en: "Rigorous execution of optimal ethical protocols revealed by the Sustainer, preempting sudden unperceived systemic ruin",
    meta_bn: "কুরআনের নির্দেশ অনুযায়ী সর্বোত্তম চরিত্র ও আচরণ অনুসরণ করাই আত্মিক ও সামাজিক সুরক্ষার একমাত্র সুনিশ্চিত দুর্গ।",
    meta_en: "Adhering to optimal algorithmic directives (Ahsan) insulates complex systems from stochastic high-energy failures.",
    lexicon: "اتَّبِعُوا أَحْسَنَ مَا أُنزِلَ: follow the best of what was revealed; بَغْتَةً (baghtatan): suddenly/abruptly; لَا تَشْعُرُونَ: you do not perceive."
  },
  58: {
    bn: "'অথবা যখন সে প্রত্যক্ষভাবে শাস্তির স্বরূপ দেখবে তখন যেন হতাশায় না বলে: যদি আমাকে আরও একবার পৃথিবীতে ফিরে যাওয়ার সুযোগ দেওয়া হতো, তবে আমি অবশ্যই পরম নিষ্ঠাবান সৎকর্মশীলদের অন্তর্ভুক্ত হতাম (মিনাল মুহসিনীন - mina l-muḥsinīn)!'",
    en: "'Or lest a soul should cry upon confronting the sensory reality of retribution: If only I had a second trajectory back to life, I would definitively be among the dedicated agents of moral excellence!'",
    core_bn: "বিলম্বিত অনুশোচনা ও ফিরে আসার ব্যর্থ আকাঙ্ক্ষা",
    core_en: "Belated retrospective plea demanding a historical reset upon directly witnessing physical retribution",
    meta_bn: "চোখ দিয়ে দেখার পর পুনরায় সুযোগ চাওয়া মানব মনের ব্যর্থ আকুতি; মহাবিশ্বের সময়ের তীর একমুখী, পেছনে ফেরা অসম্ভব।",
    meta_en: "The arrow of time is strictly irreversible; retrospective appeals for probation reset violate temporal causality.",
    lexicon: "تَرَى الْعَذَابَ: sees the punishment; كَرَّةً (karratan): a return/second chance; مِنَ الْمُحْسِنِينَ: of the good-doers."
  },
  69: {
    bn: "এবং সমগ্র পৃথিবী তার প্রতিপালকের মহাজাগতিক দিব্য জ্যোতি ও প্রজ্ঞাময় আলোয় উদ্ভাসিত হয়ে উঠবে (ওয়া আশরাক্বাতির আরদ্বু বি-নূরি রাব্বিহা - wa-ashraqati l-arḍu bi-nūri rabbihā); আর প্রতিটি কর্মের সংরক্ষিত তথ্য-নথি উন্মুক্ত রাখা হবে (ওয়া উদি'আল কিতাব - wa-wuḍi'a l-kitāb); এবং উপস্থিত করা হবে সমস্ত সত্যের নবী-রাসূল ও বাস্তব প্রত্যক্ষদর্শী সাক্ষীদের (বি-ন নাবিয়্যীনা wash-শুহাদা'ই - bin-nabiyyīna wash-shuhadā'); আর তাদের মাঝে পরম সত্য ও ইনসাফের ভিত্তিতে নিরপেক্ষ বিচার ফয়সালা করে দেওয়া হবে (ক্বুদিয়া বাইনাহুম বিল হাক্বক্ব - quḍiya baynahum bi-l-ḥaqq), এবং তাদের প্রতি বিন্দুমাত্র অবিচার করা হবে না (ওয়া হুম লা ইউদ্বলামূন - wa-hum lā yuẓlamūn)।",
    en: "And the earth shall radiate with the transcendent light and cosmic energy of its Sustainer; and the comprehensive record of all actions shall be laid open; and the prophets and verified empirical witnesses shall be brought forth; and authoritative adjudication shall be executed between them in absolute objective justice, and zero injustice shall be inflicted upon them.",
    core_bn: "স্রষ্টার আলোয় পৃথিবীর উদ্ভাসন, আমলনামা প্রকাশ ও পরম সুবিচার",
    core_en: "Cosmic illumination of the earth with divine radiant energy, unsealing of the complete information ledger, and execution of absolute objective justice",
    meta_bn: "কেয়ামতের দিন সমস্ত গোপন বিষয় উন্মোচিত হবে; মহাজাগতিক আলোয় সমস্ত সত্য স্পষ্ট হয়ে যাবে এবং নির্ভুল তথ্যের ভিত্তিতে বিচার হবে।",
    meta_en: "The phase-transition of reality: universal energy-information transparency, presentation of verified telemetry witnesses, and execution of mathematical justice.",
    lexicon: "أَشْرَقَتِ الْأَرْضُ بِنُورِ رَبِّهَا: the earth shone with the light of its Lord; وُضِعَ الْكِتَابُ: the record was placed; قُضِيَ بَيْنَهُم بِالْحَقِّ: judged between them with truth; لَا يُظْلَمُونَ: they are not wronged."
  },
  70: {
    bn: "এবং প্রতিটি সচেতন সত্তাকে তার বাস্তব জীবনে সম্পাদিত কাজের অবিকল পূর্ণ প্রতিদান পুরোপুরি পরিশোধ করা হবে (ওয়া উওউফ্ফিয়াত কুল্লু নাফশিম মা 'আমিলাত - wa-wuffiyat kullu nafsim mā 'amilat); আর তারা বাস্তব জীবনে কী কী কর্ম সম্পাদন করত সে সম্পর্কে তিনি সর্বোত্তম ও নিখুঁতভাবে অবগত (ওয়া হুওয়া আ'লামু বিমা ইয়াফ'আলূন - wa-huwa a'lamu bimā yaf'alūn)।",
    en: "And every single conscious soul shall be remunerated in full mathematical precision for whatever deeds it systematically executed; and He is supremely Knower of all the operations they continuously performed.",
    core_bn: "কাজের পূর্ণ প্রতিদান পরিশোধ এবং সর্বজ্ঞানের নিশ্চয়তা",
    core_en: "Total mathematical settlement remunerating every conscious soul strictly according to historical output, grounded in exhaustive divine omniscience",
    meta_bn: "মহাবিশ্বের কর্মফলের বিধানে কোনো কাজের বিন্দুমাত্র অংশ অপচয় বা বাদ যায় না; পূর্ণ পরিশোধ নিশ্চিত করাই পরম স্রষ্টার ন্যায়পরায়ণতা।",
    meta_en: "Strict conservation of existential causality: terminal remuneration integrates every historical action under exhaustive systemic omniscience.",
    lexicon: "وُفِّيَتْ كُلُّ نَفْسٍ: every soul was paid in full; مَّا عَمِلَتْ: what it did; أَعْلَمُ بِمَا يَفْعَلُونَ: most knowledgeable of what they do."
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
console.log(`Successfully updated ${count} ayahs in Surah 39.`);

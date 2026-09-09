const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/35.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  6: {
    bn: "নিশ্চয়ই শয়তান তোমাদের চরম প্রকাশ্য শত্রু ('আদুওউন - 'aduwwun); অতএব তোমরাও তাকে সক্রিয় শত্রু হিসেবেই গণ্য করো; সে তো কেবল তার অনুসারী ও দলকে এজন্যই আহ্বান জানায় যেন তারা লেলিহান অগ্নিকুণ্ডের (আসহাবিস সা'ঈর - aṣḥābi s-sa'īr) স্থায়ী অধিবাসী হয়ে পড়ে।",
    en: "Indeed, Satan is your declared systemic adversary; therefore treat him as an active enemy; he merely summons his partisan faction so that they may become inmates of the blazing thermodynamic fire.",
    core_bn: "শয়তানের প্রকাশ্য শত্রুতা ও আত্মবিনাশী আমন্ত্রণ",
    core_en: "Psychological and behavioral hostility of Satan steering adherents toward destructive thermodynamic collapse",
    meta_bn: "কুপ্রবৃত্তি ও নেতিবাচক প্ররোচনা মানুষের আত্মিক সুস্থতার শত্রু; এদের ফাঁদে পা দেওয়া মানে নিশ্চিত বিপর্যয়ের দিকে ধাবিত হওয়া।",
    meta_en: "Malevolent psychological conditioning operates as an adversarial vector intentionally steering agents into destructive attractors.",
    lexicon: "عَدُوٌّ ('aduwwun): enemy/adversary; حِزْبَهُ (ḥizbahu): his faction/party; أَصْحَابِ السَّعِيرِ: companions of the blaze."
  },
  7: {
    bn: "যারা সত্যকে জেনে-বুঝে অস্বীকার ও কুফরী করে (কাফারূ - kafarū), তাদের জন্য রয়েছে কঠোর অবক্ষয়মূলক শাস্তি ('আযাবুন শাদীদ - 'adhābun shadīd); আর যারা ঈমান আনে এবং গঠনমূলক সৎকর্ম সম্পাদন করে (আমানূ ওয়া 'আমিলুস সালিহাত - āmanū wa 'amilu ṣ-ṣāliḥāt), তাদের জন্য রয়েছে ক্ষমা ও অপরিসীম মহাপ্রতিদান (মাগফিরাতুও ওয়া আজরুন কাবীর - maghfiratuw wa ajrun kabīr)।",
    en: "For those who enact cognitive denial is severe systemic retribution; but for those who attain verified conviction and engineer constructive deeds is total pardon and an immense, compounding recompense.",
    core_bn: "সত্যপ্রত্যাখ্যানের শাস্তি এবং বিশ্বাস ও সৎকাজের মহাপুরস্কার",
    core_en: "Severe systemic retribution for cognitive denial versus compounding dividends for constructive righteousness",
    meta_bn: "কর্মফল মহাবিশ্বের অমোঘ নিয়ম; ধ্বংসাত্মক চিন্তার ফল বিপর্যয় এবং কল্যাণমূলক কাজের ফল অফুরন্ত শান্তি ও মর্যাদা।",
    meta_en: "Cosmic feedback operates symmetrically: destructive dissonance induces severe collapse, whereas constructive labor yields unbounded returns.",
    lexicon: "كَفَرُوا: disbelieved/denied; عَذَابٌ شَدِيدٌ: severe punishment; مَّغْفِرَةٌ وَأَجْرٌ كَبِيرٌ: forgiveness and great reward."
  },
  12: {
    bn: "আর দুটি জলরাশি কখনোই সমতুল্য নয় (মা ইয়াস্তাবিল বাহরান - mā yastawī l-baḥrān): একটি সুমিষ্ট, তৃষ্ণা নিবারণকারী ও সুপেয় (ফুরাত - furāt); আর অন্যটি লবণাক্ত ও তীব্র বিস্বাদ (উজাজ - ujāj); অথচ তোমরা উভয় প্রকার জলাশয় থেকেই তাজা পুষ্টিকর আমিষ খাদ্য আহরণ করো (লাহমান ত্বারিয়্যা - laḥman ṭariyyā), এবং তা থেকে নিষ্কাশন করো পরিধানযোগ্য উজ্জ্বল অলঙ্কার ও মণি-মুক্তা; আর তুমি দেখতে পাও জলযানসমূহ তার বুক চিরে তরঙ্গের বাধা ভেঙে চলাচল করে (মাওয়াখিরা ফীহি - mawākhira fīh), যাতে তোমরা তাঁর অফুরন্ত অনুগ্রহ সন্ধান করতে পারো এবং যাতে তোমরা কৃতজ্ঞতা প্রকাশ করো।",
    en: "And the two vast bodies of aquatic systems are not identical: this one is fresh, sweet, palatable to drink; while that other is saline and bitter. Yet from both ecological systems you harvest tender, protein-rich aquatic flesh and extract lustrous mineral ornaments to wear; and you observe maritime vessels cleaving through the fluid waves so that you may seek His cosmic bounty and cultivate profound scientific gratitude.",
    core_bn: "মিষ্টি ও লবণাক্ত জলরাশির বৈচিত্র্য, জলজ খাদ্য ও নৌ-চলাচল বিজ্ঞান",
    core_en: "Hydrological differentiation between freshwater and saline marine ecosystems, both yielding marine biomass, biomineral pearls, and hydrodynamic transit",
    meta_bn: "মিষ্টি ও লবণাক্ত পানির বাস্তুসংস্থানগত পার্থক্য থাকা সত্ত্বেও উভয় জলাধারই মানবজাতির পুষ্টি, অর্থনীতি ও নৌ-যোগাযোগের অপরিহার্য নিয়ামক।",
    meta_en: "Limnological and oceanographic bifurcation demonstrates ecological specialization; marine biochemistry and hydrodynamic buoyancy sustain human civilizational logistics.",
    lexicon: "الْبَحْرَانِ (al-baḥrān): the two seas/water bodies; فُرَاتٌ (furātun): fresh/sweet water; أُجَاجٌ (ujājun): salty/bitter; لَحْمًا طَرِيًّا: tender fresh flesh (seafood); مَوَاخِرَ: cleaving ships."
  },
  16: {
    bn: "তিনি যদি অভিপ্রায় করেন, তবে তিনি তোমাদের বর্তমান মানবজাতিকে সম্পূর্ণরূপে বিলুপ্ত ও অপসারিত করতে পারেন (ইউযহিবকুম - yudh-hibkum), এবং এক সম্পূর্ণ নতুন সৃষ্টি ও জীবপ্রজাতির আবির্ভাব ঘটাতে পারেন (বিখালক্বিন জাদীদ - bi-khalqin jadīd)।",
    en: "If He so determines in accordance with cosmic equilibrium, He can phase your current species out of existence and engineer an entirely new biological creation.",
    core_bn: "প্রজাতির বিলুপ্তি এবং সম্পূর্ণ নতুন সৃষ্টির সক্ষমতা",
    core_en: "Cosmic capacity for macro-extinction of degenerate populations and rapid speciation of a novel creation",
    meta_bn: "জীববিজ্ঞানের ইতিহাসে বহু প্রজাতি পরিবেশ ও স্বভাবের ভারসাম্য হারিয়ে বিলুপ্ত হয়েছে; কোনো মানবজাতিই অপরিবর্তনীয় নয়।",
    meta_en: "Speciation and extinction dynamics confirm that systemic replacement is an established natural mechanism when an evolutionary line exhausts its carrying capacity.",
    lexicon: "يُذْهِبْكُمْ (yudh-hibkum): cause you to pass away/remove you; بِخَلْقٍ جَدِيدٍ (bi-khalqin jadīd): with a new creation."
  },
  19: {
    bn: "আর দৃষ্টিহীন অন্ধ এবং দৃষ্টিসম্পন্ন প্রজ্ঞাবান কখনোই এক সমান হতে পারে না (মা ইয়াস্তাবিল আ'মা ওয়াল বাসীর - mā yastawī l-a'mā wa-l-baṣīr)।",
    en: "And the cognitively blind and the scientifically observant are never equal.",
    core_bn: "অন্ধ ও চক্ষুষ্মানের মৌলিক অসমতা",
    core_en: "Categorical epistemic inequality between sensory-deprived blindness and enlightened observation",
    meta_bn: "যে ব্যক্তি সত্যের প্রমাণ চোখ খুলে প্রত্যক্ষ করে এবং যে ব্যক্তি অন্ধের মতো তা এড়িয়ে যায়—উভয়ের উপলব্ধি ও মর্যাদা কখনোই এক নয়।",
    meta_en: "Epistemological asymmetry separates those equipped with empirical perception from those functionally blinded by prejudice.",
    lexicon: "الْأَعْمَىٰ وَالْبَصِيرُ (al-a'mā wa-l-baṣīr): the blind and the seeing; لَا يَسْتَوِي: not equal."
  },
  20: {
    bn: "আর না অন্ধকারাচ্ছন্ন পুঞ্জীভূত অন্ধকার এবং ভাস্বর আলো সমান হতে পারে (ওয়ালাজ জুলুমাতু ওয়ালা নূর - wa-la ẓ-ẓulumātu wa-la n-nūr)।",
    en: "Nor are the entropic depths of darkness and the radiant electromagnetic light comparable.",
    core_bn: "অন্ধকার ও আলোর বৈজ্ঞানিক বৈসাদৃশ্য",
    core_en: "Physical and metaphorical disparity between the entropy of total darkness and coherent radiant light",
    meta_bn: "অন্ধকার হলো আলোর শূন্যতা; জ্ঞানের আলোকবর্তিকা ছাড়া সমাজ কেবল বিভ্রান্তি ও অন্ধকারের গোলকধাঁধাঁয় ঘুরপাক খায়।",
    meta_en: "Darkness represents the absence of photons and informational entropy, fundamentally opposed to organized coherent illumination.",
    lexicon: "الظُّلُمَاتُ (aẓ-ẓulumāt): darknesses; النُّورُ (an-nūr): light/photons."
  },
  21: {
    bn: "এবং না প্রশান্তিময় শীতল ছায়া এবং প্রখর দহনকারী উত্তাপ সমতুল্য হতে পারে (ওয়ালাজ জিল্লু ওয়ালাল হারূর - wa-la ẓ-ẓillu wa-la l-ḥarūr)।",
    en: "Nor are protective thermal shade and intense scorching radiant heat thermodynamically equivalent.",
    core_bn: "ছায়া ও উত্তাপের তাপগতীয় পার্থক্য",
    core_en: "Thermodynamic divergence between equilibrium-restoring shade and destructive scorch of radiant heat",
    meta_bn: "তাপগতীয় ভারসাম্যের ক্ষেত্রে শীতল ছায়া জীবনের জন্য আরামদায়ক আশ্রয় প্রদান করে, বিপরীতে অতিরিক্ত উত্তাপ ক্ষয় ও দহন ঘটায়।",
    meta_en: "Microclimatic thermal mitigation under shade sustains metabolic stability, contrasted with high-entropy thermal radiation.",
    lexicon: "الظِّلُّ (aẓ-ẓillu): cool protective shade; الْحَرُورُ (al-ḥarūr): scorching/scorching heat."
  },
  23: {
    bn: "তুমি তো কেবল একজন যুক্তিনির্ভর সতর্ককারী ও বিজ্ঞানসম্মত সত্যের বার্তাবাহক ছাড়া অন্য কিছু নও (ইন আনতা ইল্লা নাযীর - in anta illā nadhīr)।",
    en: "You are nothing other than an articulate warner articulating objective cosmic reality.",
    core_bn: "বার্তাবাহকের সতর্ককারী ভূমিকা",
    core_en: "Calibrated functional mandate of the prophetic warner delivering objective alerts without compulsion",
    meta_bn: "রাসূলের দায়িত্ব সত্যকে দ্ব্যর্থহীনভাবে তুলে ধরা এবং সতর্ক করা, কাউকে জোর করে বিশ্বাসে বাধ্য করা তাঁর কাজ নয়।",
    meta_en: "The prophetic function operates as an information beacon delivering risk telemetry without coercive enforcement.",
    lexicon: "إِنْ أَنتَ إِلَّا نَذِيرٌ: you are not but a warner."
  },
  24: {
    bn: "নিশ্চয়ই আমরা তোমাকে অকাট্য সত্যসহ (বিল হাক্বক্ব - bi-l-ḥaqq) সুসংবাদদাতা ও সতর্ককারীরূপে প্রেরণ করেছি; আর মানবজাতির এমন কোনো ঐতিহাসিক মানবসমাজ ছিল না, যার মধ্যে কোনো না কোনো সতর্ককারী অতিবাহিত হয়নি (ইন মিন উম্মাতিন ইল্লা খালা ফীহা নাযীর - in min ummatin illā khalā fīhā nadhīr)।",
    en: "Indeed, We have dispatched you with the undeniable truth as a herald of potential and an objective warner; and there was never a historical human community except that a warner had operated within it.",
    core_bn: "প্রতিটি জাতির কাছে সতর্ককারীর আগমন ও সর্বজনীন সত্য",
    core_en: "Universal historical distribution of warning messengers to every civilizational aggregate",
    meta_bn: "মানব ইতিহাসের প্রতিটি জাতি ও সভ্যতার কাছেই কোনো না কোনো সময় নৈতিক দিকনির্দেশক শিক্ষক ও সতর্ককারী পাঠানো হয়েছিল।",
    meta_en: "Anthropological continuity confirms that moral pedagogy has been universally disseminated across all historical civilizations.",
    lexicon: "بِالْحَقِّ (bi-l-ḥaqq): with the truth; بَشِيرًا وَنَذِيرًا: herald and warner; خَلَا فِيهَا نَذِيرٌ: a warner passed in it."
  },
  25: {
    bn: "আর তারা যদি তোমাকে মিথ্যাবাদী বলে অস্বীকার করে, তবে তাদের পূর্ববর্তী জাতিগুলোও同样 সত্য অস্বীকার করেছিল; তাদের কাছে তাদের রাসূলগণ স্পষ্ট বৈজ্ঞানিক প্রমাণাদি (বিল বাইয়্যিনাত - bi-l-bayyināt), লিখিত নথিপত্র (ওয়া বিজ জুবুর - wa biz-zubur) এবং আলোকোজ্জ্বল জীবনসংবিধান কিতাব (আল-কিতাবিল মুনীর - al-kitābi l-munīr) নিয়ে এসেছিলেন।",
    en: "And if they reject you in persistent denial, those preceding them likewise denied; their messengers arrived to them with unambiguous empirical evidence, written authoritative codices, and the profoundly illuminating Scripture.",
    core_bn: "সুস্পষ্ট প্রমাণ, ঐতিহাসিক দলিল ও আলোকিত কিতাব",
    core_en: "Triple evidential methodology of prophetic verification: empirical proofs, written historical codices, and luminous scripture",
    meta_bn: "ঐতিহাসিক প্রমাণ, লিখিত দলিল এবং যৌক্তিক আলো ছাড়া কোনো ঐশী বার্তা প্রতিষ্ঠিত হয় না—কুরআন এই বিজ্ঞানসম্মত প্রমাণের কথা বলে।",
    meta_en: "Epistemological rigor combines observational evidence (bayyinat), recorded scriptures (zubur), and explanatory clarity (al-kitab al-munir).",
    lexicon: "بِالْبَيِّنَاتِ (bi-l-bayyināt): clear proofs/evidences; بِالزُّبُرِ (biz-zubur): written scriptures; الْكِتَابِ الْمُنِيرِ: illuminating Book."
  },
  26: {
    bn: "অতঃপর যারা সত্যকে জেনে-শুনে অস্বীকার ও অবজ্ঞা করেছিল, আমি তাদের পাকড়াও করেছিলাম; সুতরাং লক্ষ্য করো, আমার সেই প্রতিকার ও মহাজাগতিক ধ্বংসলীলা কতটা প্রলয়ঙ্কর ছিল (ফাকাইফা কানা নাকীর - fa-kayfa kāna nakīr)!",
    en: "Then I systematically seized those who practiced deliberate cognitive denial; and observe how devastating was My retributive reaction!",
    core_bn: "সত্যপ্রত্যাখ্যানকারীদের পাকড়াও ও ধ্বংসের তীব্রতা",
    core_en: "Decisive systemic neutralization of chronic truth rejectors and observable historical ruin",
    meta_bn: "প্রাকৃতিক নিয়ম ও নৈতিক শৃঙ্খলাকে ধ্বংসকারী জাতিসমূহ নিজেদের কৃতকর্মের অমোঘ ধাক্কায় নিশ্চিহ্ন হয়ে গিয়েছিল।",
    meta_en: "Societies that systematically suppress empirical truth collapse under the cumulative weight of their own systemic violations.",
    lexicon: "أَخَذْتُ الَّذِينَ كَفَرُوا: I seized those who disbelieved; فَكَيْفَ كَانَ نَكِيرِ: how catastrophic was My retribution."
  },
  30: {
    bn: "যাতে তিনি তাঁদেরকে তাঁদের পরিশ্রমের পূর্ণ প্রতিফল পুরোপুরি পরিশোধ করেন (লিউওয়াফ্ফিয়াহুম উজূরাহুম - li-yuwaffiyahum ujūrahum) এবং নিজ অনুগ্রহে তাঁদেরকে আরও বহু গুণ বাড়িয়ে দেন (ওয়া ইয়াযীদাহুম মিন ফাদ্বলিহ - wa-yazīdahum min faḍlih); নিশ্চয়ই তিনি পরম ক্ষমাশীল (গাফূর - ghafūr) এবং অতীব গুণগ্রাহী ও কর্মমূল্যায়নকারী (শাকূর - shakūr)।",
    en: "So that He may fully disburse their earned dividends to them and amplify their returns out of His boundless grace; indeed, He is Most Forgiving, profoundly Appreciative of constructive output.",
    core_bn: "কাজের পূর্ণ প্রতিদান, অতিরিক্ত অনুগ্রহ ও মূল্যায়ন",
    core_en: "Complete disbursement of earned rewards amplified by boundless grace from the Appreciative Source",
    meta_bn: "মানুষের গঠনমূলক শ্রম কখনোই অপচয় হয় না; মহাবিশ্বের বিধান অনুসারে প্রতিটি ভালো কাজের পূর্ণ ও বর্ধিত প্রতিদান নিশ্চিত করা হয়।",
    meta_en: "The conservation of moral momentum guarantees that all positive human effort receives complete remuneration and exponential amplification.",
    lexicon: "لِيُوَفِّيَهُمْ أُجُورَهُمْ: that He may pay them full rewards; يَزِيدَهُم مِّن فَضْلِهِ: increase them from His bounty; غَفُورٌ شَكُورٌ: Forgiving, Appreciative."
  },
  35: {
    bn: "যিনি নিজ অনুগ্রহে আমাদেরকে এমন এক স্থায়ী চিরন্তন আলয়ে স্থান দান করেছেন (আল্লাযী আহাল্লানা দারাল মুক্বামাহ - alladhī aḥallanā dāra l-muqāmah), যেখানে কোনো শারীরিক ক্লেশ বা পরিশ্রম আমাদের স্পর্শ করে না (লা ইয়ামাস্সুনা ফীহা নাসাব - lā yamassunā fīhā naṣab) এবং কোনো মানসিক ক্লান্তি বা অবসাদও আমাদের আচ্ছন্ন করে না (ওয়ালা ইয়ামাস্সুনা ফীহা লুগূব - wa-lā yamassunā fīhā lughūb)।",
    en: "Who, by His transcendent grace, has settled us in the eternal residence of permanence, wherein neither physical metabolic fatigue shall touch us, nor shall cognitive exhaustion or weariness afflict us.",
    core_bn: "অনন্ত শান্তির আবাস এবং ক্লান্তি ও অবসাদের অনুপস্থিতি",
    core_en: "The ultimate thermodynamic equilibrium state devoid of physical metabolic stress or cognitive exhaustion",
    meta_bn: "পার্থিব জগতে প্রতিটি কাজে শক্তি ক্ষয় ও ক্লান্তি ঘটে; কিন্তু জান্নাত হলো এমন এক পরম ভারসাম্যের জগৎ যেখানে কোনো ক্ষয় বা ক্লান্তি নেই।",
    meta_en: "Paradise represents an ideal thermodynamic state where biological entropy, cellular senescence, and mental fatigue are mathematically zeroed.",
    lexicon: "دَارَ الْمُقَامَةِ (dāra l-muqāmah): home of permanent stay; نَصَبٌ (naṣabun): physical fatigue/toil; لُغُوبٌ (lughūbun): mental weariness/exhaustion."
  },
  37: {
    bn: "আর তারা সেখানে অসহ্য যন্ত্রণায় আর্তনাদ করে বলবে: 'হে আমাদের প্রতিপালক! আমাদের এখান থেকে বের করে নিন, আমরা অতীতের মতো ভুল না করে এবার পরম সৎকর্ম সম্পাদন করব!' (তাদের বলা হবে): 'আমরা কি তোমাদেরকে এমন এক পর্যাপ্ত আয়ুষ্কাল প্রদান করিনি যাতে কোনো ব্যক্তি উপদেশ গ্রহণ ও চিন্তাভাবনা করতে চাইলে তা সহজেই করতে পারত (আওয়া লাম নু'আম্মিরকুম মা ইয়াতাযাক্কারু ফীহি মান তাযাক্কার - awa lam nu'ammirkum mā yatadhakkaru fīhi man tadhakkar)? এবং তোমাদের কাছে তো সতর্ককারী বার্তাবাহকও এসেছিল! অতএব শাস্তির স্বাদ আস্বাদন করো; কারণ সীমালঙ্ঘনকারী অত্যাচারীদের কোনো সাহায্যকারী নেই।'",
    en: "And they will shriek therein in agonizing torment: 'Our Sustainer! Extract us, that we may perform constructive deeds unlike those we used to commit!' It will be replied: 'Did We not grant you a sufficient lifespan wherein whoever desired to reflect could have engaged their critical intellect? And the alert warner reached you! Therefore taste the retribution; for systemic transgressors hold zero defender!'",
    core_bn: "পর্যাপ্ত আয়ু ও সুযোগ পাওয়ার পর জাহান্নামে ব্যর্থ আর্তনাদ",
    core_en: "Sufficiency of human lifespan for cognitive reflection rendering belated pleas for historical reset null and void",
    meta_bn: "মানুষের গড় আয়ু সত্য অনুধাবন ও আত্মসংশোধনের জন্য একটি পর্যাপ্ত পরিসংখ্যানগত সময়সীমা; এই সুযোগ হারানোর পর আক্ষেপ সম্পূর্ণ নিষ্ফল।",
    meta_en: "Human lifespan represents a statistically sufficient temporal envelope for Bayesian cognitive updating; retrospective reset requests violate temporal causality.",
    lexicon: "يَصْطَرِخُونَ (yaṣṭarikhūn): they scream/cry aloud; نُعَمِّرْكُم (nu'ammirkum): grant you life/lifespan; يَتَذَكَّرُ فِيهِ: reflect/take heed in it; نَذِيرٌ: warner."
  },
  42: {
    bn: "আর তারা আল্লাহর নামে অত্যন্ত দৃঢ়ভাবে শপথ করে বলত যে, যদি তাদের কাছে কোনো সতর্ককারী আসত, তবে তারা অন্য যে কোনো জাতির তুলনায় অধিকতর সঠিক পথের অনুসারী হতো (লা-ইয়াকূনূন্না আহদা মিন ইহদাল উমাম - la-yakūnunna ahdā min iḥdā l-umam); কিন্তু যখন তাদের কাছে বাস্তব সত্যের সতর্ককারী আগমন করল, তখন তা তাদের ভেতরে সত্যের প্রতি ঘৃণা ও পলায়নপরতা ছাড়া আর কিছুই বৃদ্ধি করল না (মা যাদাহুম ইল্লা নুফূরা - mā zādahum illā nufūrā)।",
    en: "And they swore by the Supreme Sustainer their most solemn oaths that if an alerting warner arrived among them, they would be more accurately guided than any prior community; but when an alerting warner arrived unto them, it increased them in nothing except bitter revulsion and flight from reality.",
    core_bn: "দৃঢ় অঙ্গীকার সত্ত্বেও সত্য আগমনে ঘৃণা ও বিমুখতা বৃদ্ধি",
    core_en: "Hypocritical pre-commitment to guidance contrasting with reactionary psychological revulsion upon empirical confrontation",
    meta_bn: "মুখে নীতিবাক্য আওড়ানো সহজ হলেও বাস্তবে যখন নিজের কায়েমি স্বার্থ ও অহংকারের বিরুদ্ধে সত্য এসে দাঁড়ায়, তখন মানুষ সত্য থেকে পালিয়ে যেতে চায়।",
    meta_en: "Cognitive dissonance triggers intense reactionary aversion when real ethical accountability disrupts entrenched self-delusions.",
    lexicon: "أَقْسَمُوا بِاللَّهِ: they swore by Allah; أَهْدَىٰ مِنْ إِحْدَى الْأُمَمِ: more guided than any other nation; نُفُورًا (nufūran): aversion/flight."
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
console.log(`Successfully updated ${count} ayahs in Surah 35.`);

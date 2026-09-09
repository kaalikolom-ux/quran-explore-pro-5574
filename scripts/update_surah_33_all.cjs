const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/33.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  7: {
    bn: "আর স্মরণ করো, যখন আমরা নবীদের কাছ থেকে তাঁদের দৃঢ় অঙ্গীকার (মীষাক্বাহুম - mīthāqahum) গ্রহণ করেছিলাম এবং তোমার কাছ থেকেও, এবং নূহ, ইব্রাহীম, মূসা ও মারইয়াম পুত্র ‘ঈসার কাছ থেকেও; এবং আমরা তাঁদের কাছ থেকে গ্রহণ করেছিলাম এক সুদৃঢ় ও অটল অঙ্গীকার (মীষাক্বান গালীদ্বা - mīthāqan ghalīẓā)।",
    en: "And remember when We bound the prophets to their solemn covenant, and from you, and from Noah, Abraham, Moses, and Jesus the son of Mary; and We received from them a profound and binding cosmic covenant.",
    core_bn: "নবীদের কাছ থেকে সুদৃঢ় ঐতিহাসিক অঙ্গীকার গ্রহণ",
    core_en: "Trans-historical binding cosmic covenant established with the foundational prophetic lineage",
    meta_bn: "ঐতিহাসিক নবী-রাসূলদের ধারাবাহিকতা এক অভিন্ন নৈতিক ও ঐশ্বরিক সংবিধানের সাথে চুক্তিবদ্ধ।",
    meta_en: "The prophetic tradition constitutes an unbroken thermodynamic and moral covenant throughout civilizational history.",
    lexicon: "مِيثَاقَهُمْ (mīthāqahum): their covenant; مِيثَاقًا غَلِيظًا (mīthāqan ghalīẓan): a solemn, heavy, binding covenant."
  },
  11: {
    bn: "সেই সংকটময় সন্ধিক্ষণে সত্যে অবিচল বিশ্বাসীদেরকে তীব্র মানসিক ও মনস্তাত্ত্বিক পরীক্ষার মুখে দাঁড় করানো হয়েছিল (উবতুলিয়াল মু'মিনূন - ubtuliya l-mu'minūn) এবং তাদেরকে চরম প্রকম্পনে প্রকম্পিত করা হয়েছিল (যুলযিলূ যিলযালান শাদীদা - zulzilū zilzālan shadīdā)।",
    en: "In that critical crucible, the faithful were subjected to an intense psychological test and were shaken with a severe systemic convulsion.",
    core_bn: "বিশ্বাসীদের চরম পরীক্ষা ও মানসিক প্রকম্পন",
    core_en: "Rigorous psychosocial testing and existential shaking of believers under extreme pressure",
    meta_bn: "চরম সংকট ও প্রতিকূলতার মধ্য দিয়েই একজন মানুষের নৈতিক চরিত্র ও বিশ্বাসের দৃঢ়তার মান যাচাই হয়।",
    meta_en: "Systemic stress testing serves as an evolutionary filter to separate genuine conviction from superficial claims.",
    lexicon: "ابْتُلِيَ الْمُؤْمِنُونَ (ubtuliya l-mu'minūn): the believers were tested/tried; زُلْزِلُوا زِلْزَالًا شَدِيدًا (zulzilū zilzālan shadīdan): shaken with a violent shaking."
  },
  13: {
    bn: "আর স্মরণ করো, যখন তাদের একদল বলেছিল: 'হে ইয়াসরিববাসী! তোমাদের আর টিকে থাকার সুযোগ নেই (লা মুক্বামা লাকুম - lā muqāma lakum), অতএব তোমরা নিজ ঘরে ফিরে যাও।' আর তাদের একটি দল নবীর নিকট অব্যাহতি প্রার্থনা করে ছলচাতুরীর আশ্রয় নিয়ে বলছিল: 'আমাদের ঘরবাড়ি সম্পূর্ণ অরক্ষিত (বুয়ূতুনা 'আওরাহ - buyūtunā 'awrah)', অথচ তা মোটেও অরক্ষিত ছিল না; প্রকৃতপক্ষে ফ্রন্টলাইন থেকে পলায়ন করাই ছিল তাদের মূল উদ্দেশ্য (ইল্লা ফিরারা - illā firārā)।",
    en: "And when a faction of them said: 'O residents of Yathrib! You have no secure ground here, so retreat!' And a faction among them sought permission from the Prophet, claiming: 'Our dwellings are vulnerable,' while they were not vulnerable; they sought nothing but strategic flight.",
    core_bn: "মুনাফিকদের ভীরুতা ও ভিত্তিহীন অজুহাত তুলে যুদ্ধক্ষেত্র ত্যাগ",
    core_en: "Cowardly disinformation and fictitious vulnerability claims deployed to justify strategic evasion",
    meta_bn: "সংকটকালে স্বার্থান্বেষী ও দুর্বল চিত্তের মানুষেরা ভিত্তিহীন অজুহাত তৈরি করে সামাজিক দায়িত্ব ও প্রতিরক্ষা থেকে মুখ ফিরিয়ে নেয়।",
    meta_en: "Cognitive avoidance manifests as fabricated systemic vulnerabilities to rationalize cowardice and dereliction of duty.",
    lexicon: "لَا مُقَامَ لَكُمْ: no standing/place for you; بُيُوتَنَا عَوْرَةٌ: our houses are vulnerable/exposed; فِرَارًا: flight/escape."
  },
  14: {
    bn: "আর যদি নগরীর চারদিক থেকে শত্রুর অনুপ্রবেশ ঘটত (মিন আক্বত্বারিহা - min aqṭārihā) এবং তাদের কাছে রাষ্ট্রদ্রোহিতা ও বিপর্যয় সৃষ্টির (আল-ফিতনাহ - al-fitnah) আহ্বান জানানো হতো, তবে তারা অবিলম্বে তাতে সম্মত হতো এবং তারা খুব সামান্যই দ্বিধাগ্রস্ত থাকত (মা তালাব্বাছূ বিহা ইল্লা ইয়াসী্রা - mā talabbathū bihā illā yasīrā)।",
    en: "And if the enemy had breached the defense perimeter from all sectors and they had been incited to civil rebellion and betrayal, they would have complied with minimal hesitation.",
    core_bn: "নৈতিকতাহীনতার চূড়ান্ত পরিণতি ও বিশ্বাসভঙ্গ",
    core_en: "Instant compliance with systemic treason under pressure due to ideological vacuum",
    meta_bn: "যাদের বিশ্বাসের কোনো দৃঢ় অভ্যন্তরীণ নোঙর নেই, বাহ্যিক চাপে তারা তৎক্ষণাৎ সমাজের বৃহত্তর নিরাপত্তার সাথে বিশ্বাসঘাতকতা করতে পারে।",
    meta_en: "Ideological instability rapidly collapses into catastrophic treachery when external pressure breaches systemic defenses.",
    lexicon: "أَقْطَارِهَا (aqṭārihā): its regions/perimeters; الْفِتْنَةَ (al-fitnah): civil discord/treason; مَا تَلَبَّثُوا: they would not hesitate/tarry."
  },
  16: {
    bn: "তুমি বলে দাও: 'পলায়ন কোনো অবস্থাতেই তোমাদের উপকারে আসবে না (লান ইয়ানফা'আকুমুল ফিরার - lan yanfa'akumu l-firār), যদি তোমরা প্রাকৃতিক মৃত্যু অথবা সংঘাতজনিত নিধন থেকে পালিয়ে বাঁচতে চাও; আর যদি সাময়িকভাবে রক্ষা পাও-ও, তবে সামান্য সময়ের জন্যই তোমাদের উপভোগ করতে দেওয়া হবে (ইল্লা ক্বালীলা - illā qalīlā)।'",
    en: "Say: 'Flight will never avail you if you attempt to flee from inevitable mortality or physical demise; and even then, your temporal enjoyment would last but a fleeting moment.'",
    core_bn: "মৃত্যুভীতি ও পলায়নের অসারতা",
    core_en: "Futility of attempting evasion from universal thermodynamic mortality and finite biological existence",
    meta_bn: "মৃত্যু প্রতিটি জীবের জন্য অবধারিত জৈবিক পরিসমাপ্তি; দায়িত্ব এড়িয়ে পালিয়ে কিছুকাল বাঁচলেও তা পরম সময়ের তুলনায় ক্ষণিক মাত্র।",
    meta_en: "Biological entropy is mathematically inescapable; evasive maneuvers merely defer mortality by an insignificant interval.",
    lexicon: "لَن يَنفَعَكُمُ الْفِرَارُ: flight will never benefit you; الْمَوْتِ أَوِ الْقَتْلِ: death or being slain; قَلِيلًا: a little while."
  },
  20: {
    bn: "তারা মনস্তাত্ত্বিক আতঙ্কে মনে করে সম্মিলিত আক্রমণকারী জোট বাহিনী (আল-আহযাব - al-aḥzāb) এখনো চলে যায়নি; আর যদি সেই জোট বাহিনী পুনরায় ফিরে আসে, তবে তারা মনে মনে কামনা করবে যেন তারা কোনো দূর মরূদ্যানে বেদুইন যাযাবরদের সাথে অবস্থান করত (বাদূনা ফিল আ'রাব - bādūna fī l-a'rāb) এবং দূর থেকেই কেবল তোমাদের খবর অনুসন্ধান করত; আর তারা যদি তোমাদের সাথে অবস্থান করত, তাহলেও তারা খুব সামান্যই প্রতিরোধ লড়াই করত।",
    en: "In their paranoia, they assume the allied hostile factions have not departed; and if the confederates were to reappear, they would yearn to dwell among remote desert nomads, inquiring about your news from a distance; and even if they were among you, their combat contribution would be negligible.",
    core_bn: "প্যারানয়া ও দূর থেকে খবর নেওয়ার ভীরু মানসিকতা",
    core_en: "Paranoia and detached spectator syndrome characteristic of passive opportunists",
    meta_bn: "ভীতি ও সংশয় মানুষের বিচারবুদ্ধি আচ্ছন্ন করে তোলে, ফলে সে ময়দানে দায়িত্ব পালনের বদলে দূরবর্তী দর্শকের মতো নিরাপদ দূরত্ব খুঁজতে ব্যস্ত থাকে।",
    meta_en: "Chronic cognitive terror generates detachment syndrome, transforming civic contributors into passive, disengaged observers.",
    lexicon: "الْأَحْزَابَ (al-aḥzāb): the confederates/allied factions; بَادُونَ فِي الْأَعْرَابِ: staying among desert Bedouins; أَنبَائِكُمْ: your news."
  },
  28: {
    bn: "হে নবী! তুমি তোমার স্ত্রীদেরকে সুস্পষ্টভাবে বলো: 'তোমরা যদি পার্থিব জৈবিক জীবনের ভোগ-বিলাস এবং তার বাহ্যিক চাকচিক্য কামনা করো (আল-হায়াতাদ দুনয়া ওয়া যীনাতাহা - al-ḥayāta d-dunyā wa zīnatahā), তবে এসো, আমি তোমাদের সম্মানজনক আর্থিক বিচ্ছেদ-সামগ্রী প্রদান করি এবং সুন্দর ও মর্যাদাপূর্ণভাবে তোমাদের বিদায় জানাই (উসাররিহকুন্না সারাহান জামীলা - usarriḥkunna sarāḥan jamīlā)।'",
    en: "O Prophet! Tell your spouses: 'If you prioritize the transient material life and its superficial luxury, then come, I will provide your honorable severance and release you with a dignified, gracious dissolution.'",
    core_bn: "পার্থিব বিলাসিতা বনাম উচ্চতর আদর্শের মধ্যকার সচেতন নির্বাচন",
    core_en: "Conscious bifurcation between transient material luxury and noble transcendent commitment",
    meta_bn: "নেতৃত্ব ও উচ্চতর আধ্যাত্মিক দায়িত্বের জন্য ব্যক্তি ও পারিবারিক পর্যায়ে বৈষয়িক চাহিদাকে সংযত করা অপরিহার্য; কাউকে জোর না করে স্বাধীন সিদ্ধান্ত গ্রহণের সুযোগ দেওয়া হয়েছে।",
    meta_en: "Ethical leadership demands voluntary material temperance; transparency of choice preserves personal sovereignty without coercion.",
    lexicon: "الْحَيَاةَ الدُّنْيَا وَزِينَتَهَا: the worldly life and its adornment; أُسَرِّحْكُنَّ سَرَاحًا جَمِيلًا: release you with a gracious release."
  },
  42: {
    bn: "এবং প্রত্যুষে ও অপরাহ্ণে অর্থাৎ দিনের প্রতিটি সন্ধিক্ষণে তাঁর নিখুঁত মহাজাগতিক ভারসাম্য ও পরম পবিত্রতা ঘোষণা করো (সাব্বিহূহু বুকরাতাও ওয়া আসীলা - sabbiḥūhu bukrataw wa aṣīlā)।",
    en: "And glorify His transcendent perfection and cosmic equilibrium at dawn and dusk across the cycles of day and night.",
    core_bn: "প্রত্যুষ ও অপরাহ্ণে স্রষ্টার মহিমা ঘোষণা",
    core_en: "Diurnal rhythm of cosmic glorification aligning human consciousness with celestial cycles",
    meta_bn: "প্রভাত ও সন্ধ্যার প্রাকৃতিক রূপান্তর মানুষের চেতনার জন্য বিশেষ বায়োরিদমিক পরিবর্তনের মুহূর্ত, যা মহাবিশ্বের স্রষ্টার প্রতি কৃতজ্ঞতা প্রকাশের সর্বোত্তম সময়।",
    meta_en: "Circadian biological transitions at dawn and dusk anchor mindful focus upon universal thermodynamic order.",
    lexicon: "سَبِّحُوهُ (sabbiḥūhu): glorify Him; بُكْرَةً وَأَصِيلًا (bukratan wa aṣīlan): morning and evening."
  },
  49: {
    bn: "হে সত্যে আস্থাশীল মানুষ! তোমরা যখন বিশ্বাসী নারীদের বিবাহ করো এবং তাদের সাথে শারীরিক সংস্পর্শে আসার পূর্বেই (মিন ক্বাবলি আন তামাস্সূহুন্না - min qabli an tamassūhunna) বৈবাহিক চুক্তি প্রত্যাহার করো, তখন তোমাদের জন্য তাদের ওপর গণনা করার মতো কোনো ইদ্দত বা পর্যবেক্ষণকাল প্রযোজ্য হবে না ('ইদ্দাতিন তা'তাদ্দূনাহা - 'iddatin ta'taddūnahā); অতএব তোমরা তাদের সম্মানজনক ক্ষতিপূরণ ও আর্থিক উপহার প্রদান করো এবং পরম শালীনতা ও মর্যাদার সাথে তাদের বিদায় দাও (সাররাহূহুন্না সারাহান জামীলা - sarriḥūhunna sarāḥan jamīlā)।",
    en: "O you who have attained verified faith! When you contract marriage with believing women and then initiate divorce before physical consummation, you have no waiting period ('Iddah) to impose upon them; therefore provide them compensatory maintenance and release them with utmost dignity and honor.",
    core_bn: "অবিচ্ছেদ্য বিয়ের বিচ্ছেদ সংক্রান্ত জৈবিক আইন ও সামাজিক সম্মান",
    core_en: "Biological and legal rationale for zero waiting period prior to consummation, coupled with compulsory dignified severance",
    meta_bn: "শারীরিক মিলন না ঘটলে গর্ভধারণের জৈবিক সম্ভাবনা শূন্য থাকে, ফলে পর্যবেক্ষণকাল নিষ্প্রয়োজন; কিন্তু বিচ্ছেদের ক্ষেত্রে আর্থিক ও সামাজিক মর্যাদা রক্ষা বাধ্যতামূলক।",
    meta_en: "Absence of coitus eliminates gestational ambiguity, rendering the biological observation window ('iddah) scientifically superfluous while requiring dignified restitution.",
    lexicon: "مِن قَبْلِ أَن تَمَسُّوهُنَّ: before you touch/consummate with them; عِدَّةٍ تَعْتَدُّونَهَا: waiting period you count; سَرَاحًا جَمِيلًا: a graceful, noble release."
  },
  58: {
    bn: "আর যারা বিশ্বাসী পুরুষ ও বিশ্বাসী নারীদের কোনো অপরাধ ব্যতিরেকেই অহেতুক কষ্ট দেয় ও অপবাদ রটায় (ইউ'যূনাল মু'মিনীন - yu'dhūna l-mu'minīn), তারা স্পষ্টত এক জঘন্য মিথ্যা অপবাদ ও চরম ক্ষতিকর পাপের বোঝা নিজেদের ঘাড়ে চাপিয়ে নেয় (বুহতানাও ওয়া ইছমাম মুবীনা - buhtānaw wa ithman mubīnā)।",
    en: "And those who deliberately inflict injury and psychological harm upon believing men and believing women for deeds they never committed bear the crushing guilt of blatant defamation and unequivocal systemic crime.",
    core_bn: "নিরপরাধের বিরুদ্ধে মিথ্যাচার ও অপবাদের সামাজিক অপরাধ",
    core_en: "Severe societal condemnation of unearned defamation and unwarranted harassment of innocent individuals",
    meta_bn: "সমাজে নিরপরাধ মানুষের চরিত্রহনন ও মিথ্যা অপবাদ দেওয়া গভীর নৈতিক অবক্ষয় এবং সামাজিক সংহতি ধ্বংসকারী অন্যতম বড় অপরাধ।",
    meta_en: "Character assassination without evidential basis undermines social trust matrices and constitutes systemic malevolence.",
    lexicon: "يُؤْذُونَ (yu'dhūna): they harm/injure; بِغَيْرِ مَا اكْتَسَبُوا: without anything they earned/deserved; بُهْتَانًا (buhtānan): slander/false accusation; إِثْمًا مُّبِينًا: manifest sin."
  },
  60: {
    bn: "কপট দ্বিমুখী মুনাফিকরা (আল-মুনাফিক্বূন - al-munāfiqūn), যাদের মনস্তত্ত্বে রোগ ও বিকৃতি রয়েছে এবং যারা নগরের অভ্যন্তরে সাইকোলজিক্যাল ভীতি ও ভিত্তিহীন গুজব ছড়িয়ে বিশৃঙ্খলা তৈরি করে (আল-মুরজিফূনা ফিল মাদীনা - al-murjifūna fī l-madīnah), তারা যদি এই অপতৎপরতা থেকে নিবৃত্ত না হয়, তবে আমরা অবশ্যই তাদের বিরুদ্ধে তোমাকে পূর্ণ কর্তৃত্ব প্রদান করব; এরপর তারা এই শহরে তোমার প্রতিবেশী হিসেবে খুব সামান্য সময়ই টিকতে পারবে।",
    en: "If the deceptive hypocrites, those harboring psychological disease in their hearts, and the malicious rumor-mongers disseminating panic in the city do not desist, We will definitively empower you against them; thereafter they will not remain your neighbors within it except for a brief duration.",
    core_bn: "গুজব রটনাকারী ও সামাজিক ধ্বংসাত্মক তৎপরতার বিরুদ্ধে কঠোর আইনি ব্যবস্থা",
    core_en: "Strict deterrence against psychological warfare, subversion, and panic-inducing disinformation in civil society",
    meta_bn: "যুদ্ধ ও সংকটের সময় মিথ্যা গুজব ছড়িয়ে জনমনে ভীতি সৃষ্টি করা একটি রাষ্ট্রবিরোধী তথ্যযুদ্ধ (Information Warfare), যার বিরুদ্ধে প্রতিরোধমূলক আইনানুগ ব্যবস্থা আবশ্যক।",
    meta_en: "Malicious algorithmic and psychosocial rumor dissemination destabilizes societal cohesion, requiring decisive quarantine and expulsion.",
    lexicon: "الْمُرْجِفُونَ (al-murjifūn): agitators/rumor-mongers spreading panic; فِي قُلُوبِهِم مَّرَضٌ: in whose hearts is disease; لَنُغْرِيَنَّكَ بِهِمْ: We will certainly incite/empower you against them."
  },
  61: {
    bn: "তারা সার্বিকভাবে সমাজ ও ঐশ্বরিক রহমত থেকে বহিষ্কৃত ও অভিশপ্ত (মাল'ঊনীন - mal'ūnīn); সামাজিক নিরাপত্তা বিনষ্টের দায়ে তারা যেখানেই ধরা পড়বে, সেখানেই তাদের বন্দী করা হবে এবং অমোঘ আইনি দণ্ডে নিবৃত্ত করা হবে (উখিযূ ওয়া ক্বুত্তিলূ তাক্বতীলা - ukhidhū wa quttilū taqtīlā)।",
    en: "Deprived of cosmic grace and civic sanctuary, wherever their sedition is detected they shall be apprehended and decisively eradicated.",
    core_bn: "বিশ্বাসঘাতকদের সামাজিক বয়কট ও কঠোর বিচার",
    core_en: "Judicial quarantine and zero-tolerance deterrence against subversives threatening societal security",
    meta_bn: "যারা কোনো চুক্তির প্রতি অনুগত থাকে না এবং ক্রমাগত সমাজের ভেতর থেকে প্রাণঘাতী অন্তর্ঘাত চালায়, আইনি বিচারে তারা বহিষ্কৃত ও কঠোর শাস্তির যোগ্য।",
    meta_en: "Chronic subversion of constitutional security warrants strict isolation and terminal judicial neutralization.",
    lexicon: "مَّلْعُونِينَ (mal'ūnīn): accursed/deprived of mercy; أَيْنَمَا ثُقِفُوا: wherever they are captured/found; قُتِّلُوا تَقْتِيلًا: systematically eliminated."
  },
  65: {
    bn: "সেখানে তারা চিরকাল অবস্থান করবে (খালিদীনা ফীহা আবাদা - khālidīna fīhā abadā); তারা তাদের রক্ষা করার মতো কোনো অভিভাবক বা রক্ষাকর্তা পাবে না এবং কোনো সাহায্যকারীও খুঁজে পাবে না (লা ইয়াজিদূনা ওয়ালিয়্যাও ওয়ালা নাসী্রা - lā yajidūna waliyyaw wa-lā naṣīrā)।",
    en: "Abiding therein eternally; they will discover neither an entropic shield, nor a protecting guardian, nor any external mediator.",
    core_bn: "অনন্ত শাস্তি ও কোনো সাহায্যকারীর অনুপস্থিতি",
    core_en: "Permanent entropic state of isolation devoid of protective guardianship or systemic defense",
    meta_bn: "সত্য ও ন্যায়ের মহাজাগতিক ভিত্তি সম্পূর্ণ ধ্বংস করার অপরাধে অপরাধীরা এমন এক অবস্থায় পৌঁছায় যেখানে কোনো বহিঃশক্তি তাদের উদ্ধার করতে পারে না।",
    meta_en: "Irreversible thermodynamic confinement leaves no functional vector for external intervention or rescue.",
    lexicon: "خَالِدِينَ فِيهَا أَبَدًا: abiding therein forever; وَلِيًّا وَلَا نَصِيرًا: guardian nor helper."
  },
  67: {
    bn: "এবং তারা আক্ষেপ করে বলবে: 'হে আমাদের প্রতিপালক! আমরা অন্ধভাবে আনুগত্য করেছিলাম আমাদের স্বৈরাচারী অভিজাত নেতা ও প্রধানদের (আত্বা'না সাদাতানা ওয়া কুবারা'আনা - aṭa'nā sādatanā wa-kubarā'anā), আর তারাই আমাদের সত্যের নির্ভুল পথ থেকে সম্পূর্ণ বিভ্রান্ত করেছিল (ফা-আদ্বাল্লূনাস সাবীলা - fa-aḍallūnā s-sabīlā)।'",
    en: "And they will lament: 'Our Sustainer! Indeed, we blindly subordinated our intellect to our oppressive masters and social elites, and they diverted us entirely from the authentic trajectory!'",
    core_bn: "দুর্নীতিগ্রস্ত নেতাদের অন্ধ অনুসরণের করুণ স্বীকারোক্তি",
    core_en: "Belated regret over blind subordination to socio-political elites and ideological oligarchs",
    meta_bn: "নিজের বিচারবুদ্ধি ও নৈতিক চেতনা বিসর্জন দিয়ে কোনো দুর্নীতিগ্রস্ত ক্ষমতাশালী গোষ্ঠীর অন্ধ অনুসারী হওয়া মানুষের সবচেয়ে আত্মবিনাশী প্রবণতা।",
    meta_en: "Abdication of individual critical agency to authoritarian authority leads directly to catastrophic cognitive entrapment.",
    lexicon: "أَطَعْنَا سَادَتَنَا وَكُبَرَاءَنَا: we obeyed our masters and leaders; فَأَضَلُّونَا السَّبِيلَا: so they led us astray from the path."
  },
  68: {
    bn: "'হে আমাদের প্রতিপালক! আপনি তাদেরকে দ্বিগুণ শাস্তি প্রদান করুন (আতিহিম দ্বি'ফাইনি মিনাল 'আযাব - ātihim ḍi'fayni mina l-'adhāb), এবং তাদেরকে আপনার পরম রহমত থেকে চূড়ান্তভাবে মহাশাস্তিতে মহাশাপগ্রস্ত করুন (ওয়াল'আনহুম লা'নান কাবী্রা - wal'anhum la'nan kabīrā)।'",
    en: "'Our Sustainer! Subject them to a doubled punitive entropy, and banish them with a supreme and crushing condemnation!'",
    core_bn: "পথভ্রষ্টকারী নেতাদের দ্বিগুণ শাস্তির আবেদন",
    core_en: "Plea for doubled retribution against exploitative systemic manipulators who misled the populace",
    meta_bn: "যারা মানুষকে অসত্যের পথে পরিচালিত করে এবং যারা জেনেবুঝে অনুসরণ করে—উভয়ে অপরাধী হলেও প্ররোচনাকারীর দায় ও প্রভাব সর্বদা বহুগুণ বেশি।",
    meta_en: "Architects of systemic disinformation bear amplified causal culpability, justifying compound negative feedback.",
    lexicon: "ضِعْفَيْنِ مِنَ الْعَذَابِ: double the punishment; وَالْعَنْهُمْ لَعْنًا كَبِيرًا: curse/banish them with a great curse."
  },
  72: {
    bn: "আমরা নিশ্চয়ই এই পরম মহাজাগতিক আমানত অর্থাৎ স্বাধীন ইচ্ছা, সচেতন চেতনা ও নৈতিক দায়িত্ববোধের গুরুভার (আল-আমানাহ - al-amānah) মহাকাশমণ্ডল, পৃথিবী ও পর্বতমালাসমূহের সম্মুখে উপস্থাপিত করেছিলাম; কিন্তু তারা এর অপরিমেয় ভার বহন করতে অস্বীকৃতি জানাল এবং এর পরিণামের ব্যাপারে ভীত-সন্ত্রস্ত হলো (ফা-আবাইনা আইঁ ইয়াহমিলনাহা ওয়া আশফাক্বনা মিনহা - fa-abayna ay yaḥmilnahā wa-ashfaqna minhā); অথচ মানুষ সেই স্বাধীন দায়িত্ব স্বপ্রণোদিত হয়ে নিজের স্কন্ধে তুলে নিল; নিশ্চয়ই সে নিজের প্রতি বড়ই অবিচারকারী (দ্বালূমা - ẓalūmā) এবং পরিণাম সম্পর্কে চরম অজ্ঞ ও অসতর্ক (জাহূলা - jahūlā)।",
    en: "Indeed, We offered the Trust of self-aware consciousness, free moral agency, and ontological accountability to the celestial cosmos, the terrestrial earth, and the colossal mountain systems, but they declined to shoulder its burden and trembled at its implications; yet humanity undertook it; indeed, man is chronically prone to self-sabotaging injustice and profound cognitive negligence.",
    core_bn: "মহাজাগতিক আমানত, মানুষের স্বাধীন ইচ্ছা ও গুরুদায়িত্ব",
    core_en: "The cosmological burden of conscious moral agency voluntarily undertaken by humanity against cosmic reluctance",
    meta_bn: "জড় জগৎ ও প্রাকৃতিক নিয়মাবলী সুনির্দিষ্ট বাধ্যতামূলক বিধানে আবদ্ধ; কেবল মানুষকেই স্বাধীন ইচ্ছাশক্তি ও বিবেক দেওয়া হয়েছে, যার অপব্যবহার মানুষের সবচেয়ে বড় নৈতিক সংকটের কারণ।",
    meta_en: "Conscious free agency represents a thermodynamic and informational anomaly in the cosmos; uncalibrated sapience inevitably drives entropy unless disciplined by moral law.",
    lexicon: "الْأَمَانَةَ (al-amānah): the Trust/moral agency; فَأَبَيْنَ أَن يَحْمِلْنَهَا: they refused to bear it; أَشْفَقْنَ مِنْهَا: they feared it; ظَلُومًا جَهُولًا: unjust and ignorant."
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
console.log(`Successfully updated ${count} ayahs in Surah 33.`);

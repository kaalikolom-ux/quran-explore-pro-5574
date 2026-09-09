const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/26.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  54: {
    bn: "প্রচারণা চালিয়ে বলল: 'নিশ্চয় এরা তো একটি ক্ষুদ্র, নগণ্য ও ছিন্নমূল দল (শিরযিমাতুন ক্বালীলূন - shirdhimatun qalīlūn);'",
    en: "Broadcasting: 'Indeed, these Hebrews are merely a fractional, insignificant band;'"
  },
  197: {
    bn: "এটা কি তাদের জন্য একটি বস্তুনিষ্ঠ প্রমাণিক নিদর্শন (আয়াতান - āyatan) নয় যে, বানী ইসরাঈলের গবেষক ও অভিজ্ঞ পণ্ডিতগণ (উলামা'উ বানী ইসরাঈল - 'ulamā'u banī isrā'īl) এর শাস্ত্রীয় সত্যতা ও ধারাবাহিকতা পূর্ব থেকেই অবগত ছিল?",
    en: "And is it not a conclusive empirical sign for them that the textual scholars and researchers of the Children of Israel already recognized its validity?",
    core_bn: "পূর্ববর্তী জ্ঞানীদের দ্বারা ঐশ্বরিক বার্তার সত্যায়ন",
    core_en: "Textual verification of revelation by prior scholarly records",
    meta_bn: "ঐতিহাসিক ও শাস্ত্রীয় নথিপত্রে পূর্বসূরি পণ্ডিতদের স্বীকৃতি সত্যের সাক্ষ্য দেয়।",
    meta_en: "Prior scholarly records in scripture provide historical verification of revelation.",
    lexicon: "عُلَمَاءُ (ulamā'): scholars, researchers; بَنِي إِسْرَائِيلَ: Children of Israel."
  },
  198: {
    bn: "আর যদি আমরা এটি কোনো অ-আরবিভাষীর (আল-আ'জামীনা - al-a'jamīna) ওপর প্রত্যাদেশ হিসেবে নাযিল (নাযযালনা-হু - nazzalnāhu) করতাম,",
    en: "And even if We had revealed it to one among the non-Arabic speakers,",
    core_bn: "ভাষাগত যোগাযোগের প্রাকৃতিক বাস্তবতা",
    core_en: "Linguistic accessibility and medium of transmission",
    meta_bn: "মাতৃভাষায় সুস্পষ্ট তথ্য পৌঁছে দেওয়ার কৌশল অগ্রহণযোগ্যতার অজুহাত দূর করে।",
    meta_en: "Transmitting revelation in the target tongue eliminates pretexts for rejection.",
    lexicon: "الْأَعْجَمِينَ (al-a'jamīna): non-Arabs, those speaking a foreign tongue."
  },
  199: {
    bn: "অতঃপর সে যদি তাদের সম্মুখে তা সুস্পষ্টভাবে পাঠ বা উপস্থাপন (ক্বারা'আহু - qara'ahu) করত, তবুও তারা এতে সত্যের প্রতি আস্থাশীল ও প্রত্যয়ী (মু'মিনীন - mu'minīna) হতো না।",
    en: "And he had recited it to them with clarity, they still would not have become convinced believers in it.",
    core_bn: "অন্ধ অন্ধত্ব ও প্রত্যাখ্যানের মানসিকতা",
    core_en: "Psychological bias and prejudice blinding conviction",
    meta_bn: "অহংকার ও পক্ষপাতগ্রস্ত মন বাহ্যিক প্রমাণ নির্বিশেষে সত্য মেনে নিতে অস্বীকার করে।",
    meta_en: "Deep-seated bias rejects objective reality regardless of linguistic clarity.",
    lexicon: "قَرَأَهُ (qara'ahu): recited, read it out clearly; مُؤْمِنِينَ (mu'minīna): believers, convinced."
  },
  200: {
    bn: "এভাবেই আমরা অপরাধপ্রবণ অনাচারীদের (আল-মুজরিমীনা - al-mujrimīna) উপলব্ধির কেন্দ্রে বা অন্তরে (ক্বুলূব - qulūb) সত্যের বিরুদ্ধে একরোখা অবিশ্বাস সঞ্চারিত (সালাকনা-হু - salaknāhu) করেছি,",
    en: "Thus have We caused stubborn disbelief to permeate through the cognitive cores of the habitual transgressors.",
    core_bn: "অপরাধীদের হৃদয়ে সত্যের প্রতি দুর্ভেদ্য প্রতিরোধ",
    core_en: "Permeation of denial into stubborn cognitive cores",
    meta_bn: "বারংবার সত্য অস্বীকার করার মানসিকতা মানুষের অন্তরকে আরও অনমনীয় করে তোলে।",
    meta_en: "Repeated deliberate transgressions calcify the human consciousness against truth.",
    lexicon: "سَلَكْنَاهُ (salaknāhu): inserted it, routed it through; الْمُجْرِمِينَ (al-mujrimīna): criminals, violators."
  },
  201: {
    bn: "তারা এতে ঈমান বা অবিচল আস্থা (ইউ'মিনূনা - yu'minūna) স্থাপন করবে না, যতক্ষণ না তারা তীব্র যন্ত্রণাদায়ক পরিণতি বা শাস্তি (আল-আযাবাল আলীম - al-'adhāba l-alīm) প্রত্যক্ষভাবে প্রত্যক্ষ করে;",
    en: "They will not place conviction in it until they physically witness the excruciating retribution;",
    core_bn: "চরম বিপর্যয় না দেখা পর্যন্ত অন্ধ অস্বীকার",
    core_en: "Rejection persisting until catastrophic manifestation",
    meta_bn: "অসচেতন আত্মম্ভরিতার পরিণতি সরাসরি দেখা না পর্যন্ত অনেকে অনুশোচনা করে না।",
    meta_en: "Stubborn arrogance refuses to awaken until destructive reality strikes.",
    lexicon: "الْعَذَابَ الْأَلِيمَ (al-'adhāba l-alīm): painful punishment, acute agony."
  },
  202: {
    bn: "ফলস্বরূপ তা তাদের ওপর আপতিত হবে অতর্কিতে ও আকস্মিকভাবে (বাগহাতান - baghtatan), যখন তারা এর আসন্নতা বিন্দুমাত্র অনুভব বা উপলব্ধিও (ইয়াশ'উরূন - yash'urūn) করতে পারবে না।",
    en: "So it will arrive upon them abruptly while they lack any conscious perception of it.",
    core_bn: "আকস্মিক মহাবিপর্যয়ের প্রাকৃতিক নিয়তি",
    core_en: "Sudden arrival of the threshold of collapse",
    meta_bn: "অন্যায়কারী সমাজের পতন ঘটে আকস্মিক ঝটকার মতো যখন তারা অসতর্ক থাকে।",
    meta_en: "Civilizational downfall hits abruptly when transgressors are totally heedless.",
    lexicon: "بَغْتَةً (baghtatan): suddenly, unexpectedly; يَشْعُرُونَ (yash'urūna): perceive, sense."
  },
  203: {
    bn: "তখন তারা আকুল হয়ে বলবে: 'আমাদের কি কোনো সময়সীমার অবকাশ বা পুনর্বিবেচনার সুযোগ (মুনযারূন - munẓarūn) দেওয়া হবে?'",
    en: "And they will plead in despair: 'Can we be granted any respite or deferment?'",
    core_bn: "বিলম্বিত অনুশোচনা ও অবকাশ চাওয়ার বৃথা আর্তনাদ",
    core_en: "Futile plea for respite after threshold crossing",
    meta_bn: "চূড়ান্ত বিচার বা বিপর্যয়ের মুহূর্তে সময়ের আর কোনো সুযোগ থাকে না।",
    meta_en: "Once the natural thermodynamic limit is breached, no extension is granted.",
    lexicon: "مُنظَرُونَ (munẓarūna): reprieved, granted time/respite."
  },
  204: {
    bn: "তবে কি তারা আমাদের শাস্তির পরিণতিকে (বি-আযাবিনা - bi-'adhābinā) দ্রুত ত্বরান্বিত করতে (ইয়াস্তা'জিলূন - yasta'jilūn) চায়?",
    en: "Do they then seek to hasten Our retribution with insolence?",
    core_bn: "শাস্তি নিয়ে উপহাস ও ত্বরান্বিত করার দুঃসাহস",
    core_en: "Mockery and premature demand for divine retribution",
    meta_bn: "অহংকারী সমাজ অবধারিত পরিণতিকে নিয়ে উপহাস করে দ্রুত ডেকে আনতে চায়।",
    meta_en: "Defiant societies mock systemic laws and recklessly demand quick collapse.",
    lexicon: "يَسْتَعْجِلُونَ (yasta'jilūna): seek to hasten, demand prematurely."
  },
  205: {
    bn: "তুমি কি গভীরভাবে অনুধাবন করেছ, যদি আমরা তাদেরকে পার্থিব সুযোগ-সুবিধা ও ভোগ-উপভোগের (মাত্ত্বা'না-হুম - matta'nāhum) মাধ্যমে বছরের পর বছর (সিনীন - sinīn) সময় অতিবাহিত করতে দেই,",
    en: "Have you considered then: even if We grant them worldly provision and enjoyment for years,",
    core_bn: "সাময়িক পার্থিব সুযোগের অনিত্যতা",
    core_en: "Transience of temporary material indulgence",
    meta_bn: "পার্থিব সুখের দীর্ঘ সময়ও অনন্ত সত্যের সামনে চোখের পলকের মতো ক্ষণস্থায়ী।",
    meta_en: "Extended years of material luxury remain ephemeral against eternal accountability.",
    lexicon: "مَتَّعْنَاهُمْ (matta'nāhum): granted them enjoyment; سِنِينَ (sinīna): years."
  },
  206: {
    bn: "অতঃপর তাদের নিকট সেই অবশ্যম্ভাবী পরিণতি আপতিত হয় যা তাদেরকে বারবার সতর্ক করে প্রতিশ্রুতি (ইউ'আদূন - yū'adūn) দেওয়া হয়েছিল,",
    en: "And then there reaches them that impending reality which they were repeatedly promised,",
    core_bn: "প্রতিশ্রুত অবধারিত বিপর্যয়ের আগমন",
    core_en: "Arrival of the promised catastrophic reality",
    meta_bn: "প্রাকৃতিক নিয়ম অনুযায়ী বিলম্ব হলেও সতর্কীকৃত পরিণতি একদিন বাস্তবায়িত হয়ই।",
    meta_en: "Delayed systemic retribution inexorably manifests according to physical law.",
    lexicon: "يُوعَدُونَ (yū'adūna): they are promised, warned of."
  },
  207: {
    bn: "তখন তারা যে পার্থিব ভোগ-উপকরণে নিমজ্জিত ছিল (ইউমাত্ত্বা'ঊন - yumatta'ūn), তা তাদের কোনো প্রকার আত্মরক্ষা বা পরিত্রাণ সাধনে সামর্থ্য রাখবে না (মা আগনা - mā aghnā)।",
    en: "What they were granted to enjoy will be of zero avail or protection to them.",
    core_bn: "বিপর্যয়ের মুখে বৈষয়িক সম্পদের নিষ্ফলতা",
    core_en: "Total futility of wealth against systemic collapse",
    meta_bn: "চূড়ান্ত ধ্বংসের মুখে সঞ্চিত বৈষয়িক শক্তি ও সম্পদ মানুষকে রক্ষা করতে সম্পূর্ণ অক্ষম।",
    meta_en: "Accumulated wealth and luxuries cannot deflect the immutable decree of justice.",
    lexicon: "مَا أَغْنَىٰ (mā aghnā): availed nothing, offered no protection."
  },
  208: {
    bn: "আর আমরা কোনো জনপদ বা সভ্যতাকেই ধ্বংস (আহলাকনা - ahlaknā) করিনি, তাদের নিকট বাস্তব সতর্ককারী ও দিকনির্দেশক (মুনযিরূন - mundhirūn) প্রেরণ ব্যতীত—",
    en: "And We never destroyed any civilization without sending warning messengers to it,",
    core_bn: "পূর্বসতর্কীকরণ ব্যতীত কোনো শাস্তির অনুপস্থিতি",
    core_en: "Principle of prior warning before civilizational destruction",
    meta_bn: "প্রাকৃতিক বা ঐশ্বরিক শাস্তি কখনোই পূর্ব ঘোষণা ও সতর্কীকরণ ছাড়া বাস্তবায়িত হয় না।",
    meta_en: "Universal justice decrees that no community is collapsed without prior guidance.",
    lexicon: "أَهْلَكْنَا (ahlaknā): destroyed; مُنذِرُونَ (mundhirūna): warners."
  },
  209: {
    bn: "সতর্ক স্মারক ও উপদেশ হিসেবে (যিকরা - dhikrā); এবং আমরা কখনোই কোনো অবিচারক বা প্রাকৃতিক ভারসাম্য লঙ্ঘনকারী (যালিমীন - ẓālimīn) ছিলাম না।",
    en: "As an objective reminder; and never have We been unjust or oppressive.",
    core_bn: "ঐশ্বরিক ন্যায়বিচার ও স্মারকনীতি",
    core_en: "Impartial cosmic justice and reminder",
    meta_bn: "সতর্কবার্তা মানুষকে পথ সংশোধনের সুযোগ দেয়; স্রষ্টা কখনোই কারও ওপর অন্যায় করেন না।",
    meta_en: "Divine reminders provide moral course correction; the Creator is never tyrannical.",
    lexicon: "ذِكْرَىٰ (dhikrā): reminder; ظَالِمِينَ (ẓālimīna): unjust, oppressors."
  },
  210: {
    bn: "আর এই তথ্য-প্রেরণ বা প্রত্যাদেশকে কোনো বিভ্রান্তিকর বিদ্রোহী শক্তি বা শয়তানরা (আশ-শায়াত্বীন - ash-shayāṭīn) বহন করে নিয়ে অবতরণ করেনি (তানায্যালাত - tanazzalat);",
    en: "And the deceptive rebellious entities (ash-shayatin) have not descended with this transmission;",
    core_bn: "ঐশ্বরিক তথ্যের নিষ্কলুষ বিশুদ্ধতা",
    core_en: "Incorruptible purity of divine transmission",
    meta_bn: "কুরআনের বাণী কোনো ক্ষতিকর বা বিভ্রান্তিকর শক্তির প্রভাব থেকে সম্পূর্ণ মুক্ত ও সুরক্ষিত।",
    meta_en: "The Quranic signal is impervious to subversive, demonic corruption.",
    lexicon: "تَنَزَّلَتْ (tanazzalat): descended; الشَّيَاطِينُ (ash-shayāṭīnu): the devils, corrupt forces."
  },
  211: {
    bn: "এটা তাদের স্বভাব ও প্রকৃতির সাথে সামঞ্জস্যপূর্ণও নয় (মা ইয়ামবাগী লাহুম - mā yanbaghī lahum) এবং তারা এর কোনো প্রযুক্তিগত বা আত্মিক সামর্থ্যও (ইয়াস্তাত্বী'ঊন - yastaṭī'ūn) রাখে না।",
    en: "It is neither compatible with their nature, nor do they possess the capacity to transmit it.",
    core_bn: "শয়তানি শক্তির অক্ষমতা ও কাঠামোগত অসামঞ্জস্য",
    core_en: "Structural incompatibility and technical impotence of evil entities",
    meta_bn: "বিশুদ্ধ নৈতিক সত্য প্রচার করার মতো যোগ্যতা বা ক্ষমতা অশুভ শক্তির প্রকৃতিতে নেই।",
    meta_en: "Deceptive agents are structurally and ethically incapable of bearing pure truth.",
    lexicon: "يَنبَغِي (yanbaghī): suitable, appropriate; يَسْتَطِيعُونَ (yastaṭī'ūna): able, capable."
  },
  212: {
    bn: "নিশ্চয়ই তারা এই ঐশ্বরিক তথ্যের শ্রবণ ও সংযোগক্ষেত্র থেকে সম্পূর্ণ বিচ্ছিন্ন ও সুরক্ষিতভাবে অবরুদ্ধ (লামা'যূলূন - lama'zūlūn)।",
    en: "Indeed, they are strictly shielded and isolated from intercepting the cosmic revelation.",
    core_bn: "সংকেত আটকাতে মহাজাগতিক নিরাপত্তা প্রাচীর",
    core_en: "Shielded firewall preventing interception of cosmic revelation",
    meta_bn: "আধ্যাত্মিক তথ্যের প্রবাহ মহাজাগতিক ফায়ারওয়াল দ্বারা সুরক্ষিত, যাতে অনধিকার প্রবেশ অসম্ভব।",
    meta_en: "Divine communications are cryptographically and structurally shielded from interception.",
    lexicon: "السَّمْعِ (as-sam'i): hearing, interception; لَمَعْزُولُونَ (lama'zūlūna): isolated, barricaded."
  },
  213: {
    bn: "কাজেই তুমি কোনো অবস্থাতেই পরম শক্তির সাথে অন্য কোনো কাল্পনিক উপাস্য বা কর্তৃপক্ষকে আহ্বান বা উপাসনা (লা তাদ'উ - lā tad'u) করো না; অন্যথায় তুমি অবশ্যই শাস্তির মুখে পতিতদের অন্তর্ভুক্ত হয়ে পড়বে।",
    en: "So never invoke or associate with the supreme Creator any other fabricated deity, lest you become of those subjected to agonizing retribution.",
    core_bn: "পরম একত্ববাদ ও শিরকের চরম পরিণতি",
    core_en: "Absolute monotheism and the catastrophe of false associations",
    meta_bn: "মহাবিশ্বের একমাত্র পরম উৎসের সাথে অন্য কিছুর শরিক সাব্যস্ত করা ধ্বংস ডেকে আনে।",
    meta_en: "Diverting allegiance from the singular Source inevitably incurs systemic ruin.",
    lexicon: "لَا تَدْعُ (lā tad'u): do not invoke; مَعَ اللَّهِ: alongside Allah; إِلَٰهًا آخَرَ: another deity."
  },
  214: {
    bn: "আর তুমি বস্তুনিষ্ঠ ও আন্তরিক সতর্কবার্তা পৌঁছে দাও তোমার নিকটতম বংশ ও আত্মীয়-স্বজনদেরকে (আশীরাতাকা আল-আক্বরাবীন - 'ashīrataka l-aqrabīn);",
    en: "And convey the objective warning to your nearest kin and close tribal relations;",
    core_bn: "ঘনিষ্ঠ স্বজনদের কাছে সতর্কবার্তা পৌঁছানো",
    core_en: "Targeted reform starting with immediate family and kin",
    meta_bn: "সমাজ সংস্কারের কাজ শুরু করতে হয় নিজের সবচেয়ে কাছের মানুষদের সচেতন করার মধ্য দিয়ে।",
    meta_en: "Systemic moral awakening begins by addressing immediate familial circles.",
    lexicon: "أَنذِرْ (andhir): warn; عَشِيرَتَكَ (ashīrataka): your clan/kindred; الْأَقْرَبِينَ: nearest."
  },
  215: {
    bn: "আর তোমার সহানুভূতি, নিরাপত্তা ও বিনম্রতার বাহু প্রসারিত বা অবনমিত রাখো (ওয়াখফিদ্ব জানাহাক্বা - wakhfiḍ janāḥaka) সেই বিশ্বস্ত বিশ্বাসীদের প্রতি যারা তোমার আদর্শিক অনুগমন (ইত্তাবা'আকা - ittaba'aka) করে।",
    en: "And lower your wing with gentle, protective humility to those who follow you among the conviction-holders.",
    core_bn: "অনুসারীদের প্রতি সহানুভূতিশীল ও বিনম্র নেতৃত্ব",
    core_en: "Protective empathy and humble leadership toward followers",
    meta_bn: "একজন দূরদর্শী পথপ্রদর্শক তার সহযোদ্ধা ও অনুসারীদের প্রতি সর্বদা বিনম্র ও স্নেহশীল থাকেন।",
    meta_en: "Enlightened leadership requires shielding followers with affectionate humility.",
    lexicon: "اخْفِضْ جَنَاحَكَ (ikhfiḍ janāḥaka): lower your wing; الْمُؤْمِنِينَ: believers."
  },
  216: {
    bn: "অতঃপর তারা যদি তোমার অবাধ্যতা ও সত্য প্রত্যাখ্যান (আ'সাওকা - 'aṣawka) করে, তবে স্পষ্ট জানিয়ে দাও: 'তোমরা যে বিভ্রান্তিকর কর্মকাণ্ড করছ, নিশ্চয়ই আমি তা থেকে সম্পূর্ণরূপে দায়মুক্ত ও সম্পর্কহীন (বারী'উন - barī'un)।'",
    en: "And if they disobey you, then declare: 'Indeed, I am completely disassociated from the deeds you commit.'",
    core_bn: "অন্যায় ও অবাধ্যতার সাথে স্পষ্ট সম্পর্কচ্ছেদ",
    core_en: "Moral dissociation from wrongful acts of defiance",
    meta_bn: "স্বজন হলেও তাদের অন্যায় ও সত্যদ্রোহিতার সাথে কোনো সমঝোতা না করে নিজেকে নির্লিপ্ত রাখা নীতি।",
    meta_en: "Ethical integrity demands total dissociation from wrongful actions, even among kin.",
    lexicon: "عَصَوْكَ ('aṣawka): disobeyed you; بَرِيءٌ (barī'un): disassociated, innocent, clear."
  },
  217: {
    bn: "আর তুমি পূর্ণ নির্ভরতা ও ভরসা স্থাপন করো (তাওয়াক্কাল - tawakkal) মহাপরাক্রমশালী অজেয় (আল-আযীয - al-'azīz) এবং পরম অনুগ্রহশীল সত্তার (আর-রাহীম - ar-raḥīm) ওপর—",
    en: "And place your absolute reliance upon the Almighty, the All-Merciful,",
    core_bn: "পরম সত্তার ওপর অটল নির্ভরতা",
    core_en: "Unshakable reliance on the All-Mighty, All-Merciful",
    meta_bn: "কর্তব্যে অবিচল থেকে সব ফলাফলের নিয়ন্ত্রণ পরম পরাক্রমশালী স্রষ্টার ওপর অর্পণ করাই তাওয়াক্কুল।",
    meta_en: "Fulfilling ethical duty while relying fully on the supreme, compassionate Sustainer.",
    lexicon: "تَوَكَّلْ (tawakkal): rely, place trust; الْعَزِيزِ (al-'azīz): Almighty; الرَّحِيمِ (ar-raḥīm): Merciful."
  },
  218: {
    bn: "যিনি তোমাকে সার্বক্ষণিক প্রত্যক্ষ ও পর্যবেক্ষণ করেন (ইয়ারা-কা - yarāka), যখন তুমি নিষ্ঠার সাথে দণ্ডায়মান হও (তাক্বূমু - taqūmu),",
    en: "Who continuously observes you when you stand in resolute devotion,",
    core_bn: "একান্ত ইবাদত ও প্রচেষ্টায় ঐশ্বরিক পর্যবেক্ষণ",
    core_en: "Omnipresent observation of personal devotion and effort",
    meta_bn: "মানুষ যখন একাকী আত্মশুদ্ধি ও ইবাদতে দাঁড়ায়, স্রষ্টা তাকে পরম যত্নসহকারে প্রত্যক্ষ করেন।",
    meta_en: "The Creator maintains continuous surveillance over sincere devotion and vigil.",
    lexicon: "يَرَاكَ (yarāka): sees you; تَقُومُ (taqūmu): you stand up."
  },
  219: {
    bn: "এবং সার্বক্ষণিক পর্যবেক্ষণ করেন আত্মনিবেদিত অবনত প্রণতকারীদের (আস-সাজিদীন - as-sājidīna) সাথে তোমার ওঠাবসা ও গতিবিধির ধারা (তাক্বাল্লুবাকা - taqallubaka);",
    en: "And monitors your interactive movements among those who prostrate in submission;",
    core_bn: "সামষ্টিক উপাসনা ও গতিবিধিতে সার্বক্ষণিক নজরদারি",
    core_en: "Observation of collective worship and communal dynamics",
    meta_bn: "যৌথ প্রার্থনায় বা সংস্কারকর্মে দলের সাথে নেতার প্রতিটি পারস্পরিক সম্পৃক্ততা স্রষ্টার দৃষ্টির অধীন।",
    meta_en: "Divine omniscience tracks communal alignment and collective prostration.",
    lexicon: "تَقَلُّبَكَ (taqallubaka): your movements/transitions; السَّاجِدِينَ (as-sājidīna): those who prostrate."
  },
  220: {
    bn: "নিশ্চয়ই তিনি সর্বশ্রোতা সূক্ষ্মগ্রাহী (আস-সামী'উ - as-samī'u) ও মহাজ্ঞানী সত্তা (আল-আলীম - al-'alīmu)।",
    en: "Indeed, He is the All-Hearing, the All-Knowing.",
    core_bn: "শ্রবণ ও জ্ঞানের পরম পরাকাষ্ঠা",
    core_en: "Universal auditory and cognitive completeness",
    meta_bn: "মহাবিশ্বের প্রতিটি সূক্ষ্ম শব্দ এবং মানুষের প্রতিটি চিন্তা স্রষ্টার অসীম জ্ঞানে সর্বদা উদ্ভাসিত।",
    meta_en: "Universal audio and conceptual data are fully integrated into divine consciousness.",
    lexicon: "السَّمِيعُ (as-samī'u): All-Hearing; الْعَلِيمُ (al-'alīmu): All-Knowing."
  },
  221: {
    bn: "আমি কি তোমাদেরকে স্পষ্টভাবে অবহিত করব (উনাব্বিউকুম - unabbi'ukum) কাদের ওপর এই বিভ্রান্তিকর শয়তানি শক্তিগুলো (আশ-শায়াত্বীন - ash-shayāṭīn) ভর করে ও আপতিত হয় (তানায্যালু - tanazzalu)?",
    en: "Shall I explicitly inform you upon whom the deceptive rebellious entities descend?",
    core_bn: "শয়তানের শিকারদের পরিচয় উন্মোচন",
    core_en: "Identification of the psychological targets of evil entities",
    meta_bn: "বিভ্রান্তিকর ও ক্ষতিকর শক্তি কেবল তাদের ওপর প্রভাব বিস্তার করতে পারে যাদের চরিত্রে মৌলিক ত্রুটি রয়েছে।",
    meta_en: "Deceptive spiritual entities selectively target minds weakened by malice and fraud.",
    lexicon: "أُنَبِّئُكُمْ (unabbi'ukum): inform you; الشَّيَاطِينُ (ash-shayāṭīnu): demonic entities."
  },
  222: {
    bn: "তারা আপতিত হয় ও ভর করে এমন প্রতিটি চরম সত্যবিকৃতিকারী চরম মিথ্যাবাদী (আফফাকিন - affākin) এবং অভ্যাসগত পাপীর (আসীম - athīm) ওপর,",
    en: "They descend upon every habitual fabricator of falsehood and chronic transgressor,",
    core_bn: "মিথ্যাচারী ও পাপীদের উপর কুপ্রভাবের সংক্রমণ",
    core_en: "Affinity between false rhetoric, sin, and corrupting forces",
    meta_bn: "যারা ক্রমাগত বানোয়াট তথ্য ছড়ায় এবং পাপে লিপ্ত থাকে, তারাই অশুভ চিন্তার মূল বাহকে পরিণত হয়।",
    meta_en: "Pathological liars and chronic offenders serve as conductive conduits for dark impulses.",
    lexicon: "أَفَّاكٍ (affākin): habitual liar, fabricator; أَثِيمٍ (athīmin): sinful, chronic transgressor."
  },
  223: {
    bn: "যারা আংশিক শ্রুত অসংলগ্ন তথ্য কান পেতে মিশ্রিত করে বিভ্রান্তি ছড়িয়ে দেয় (ইউালক্বূনা আস-সাম'আ - yulqūna s-sam'a), এবং তাদের অধিকাংশই সম্পূর্ণ অসত্যবাদী ও প্রবঞ্চক (কাযিবূন - kādhibūn)।",
    en: "They pass on what fragmented whisper they eavesdropped, and most of them are total fabricators.",
    core_bn: "অর্ধসত্যের সাথে শত মিথ্যার মিশ্রণ",
    core_en: "Eavesdropped fragments amplified by rampant falsehood",
    meta_bn: "অশুভ শক্তিগুলো সামান্য খণ্ডিত তথ্যের সাথে বিশাল অসত্য জুড়ে দিয়ে মানুষকে বিভ্রান্ত করে।",
    meta_en: "Fragmented intercepted signals are fabricated into elaborate deception by liars.",
    lexicon: "يُلْقُونَ السَّمْعَ (yulqūna s-sam'a): pass on eavesdropped hearing; كَاذِبُونَ (kādhibūna): liars."
  },
  224: {
    bn: "আর বাস্তবতা-বিবর্জিত আবেগপ্রবণ কবি ও অতিরঞ্জিত বক্তাদের (আশ-শু'আরা'উ - ash-shu'arā'u) অনুগমন করে যুক্তিহীন ভ্রান্ত ও বিভ্রান্তরা (আল-গ্বাউউন - al-ghāwūn);",
    en: "As for fanciful, emotion-driven poets and rhetoricians, only the astray and erratic follow them;",
    core_bn: "বাস্তবতাহীন কল্পনাবিলাস ও আবেগমত্ততার অনুসরণ",
    core_en: "Fanciful, unsubstantiated rhetoric followed by the erratic",
    meta_bn: "যুক্তি ও বাস্তবতা পরিহার করে যারা কেবল অলীক আবেগে চলে, তারা বিভ্রান্ত মানুষেরই অনুসরণ করে।",
    meta_en: "Hyperbolic emotionalist rhetoric attracts minds detached from rational truth.",
    lexicon: "الشُّعَرَاءُ (ash-shu'arā'u): poets, rhetoricians; الْغَاوُونَ (al-ghāwūna): those gone astray, deviants."
  },
  225: {
    bn: "তুমি কি পর্যবেক্ষণ করো না যে, তারা কল্পনার প্রতিটি উপত্যকায় ও ধারণায় উদ্দেশ্যহীনভাবে উদভ্রান্ত হয়ে ঘুরে বেড়ায় (ফী কুল্লি ওয়াদিন ইয়াহীমূন - fī kulli wādin yahīmūn)?",
    en: "Do you not observe that they wander aimlessly through every valley of subjective fantasy and rhetoric?",
    core_bn: "লক্ষ্যহীন কল্পনার উপত্যকায় পথভ্রষ্ট বিচরণ",
    core_en: "Aimless wandering across valleys of poetic fantasy",
    meta_bn: "বাস্তবতার ভিত্তিহীন চিন্তাভাবনা মানুষকে দিকভ্রান্ত করে নানা অর্থহীন ভাবনায় নিক্ষেপ করে।",
    meta_en: "Rhetorical flights of fancy leave individuals wandering through baseless ideologies.",
    lexicon: "وَادٍ (wādin): valley; يَهِيمُونَ (yahīmūna): wander aimlessly, roam distracted."
  },
  226: {
    bn: "এবং তারা এমন সব তাত্ত্বিক কথা মুখে বলে বেড়ায় যা তারা নিজেরা বাস্তব জীবনে অনুশীলন বা পালন করে না (ইয়াক্বূলূনা মা লা ইয়াফ'আলূন - yaqūlūna mā lā yaf'alūn)?",
    en: "And that they profess in eloquence that which they never actually practice or fulfill?",
    core_bn: "কথার সাথে কাজের বৈপরীত্যের ভণ্ডামি",
    core_en: "Hypocrisy of preaching ideals without practical application",
    meta_bn: "মুখের মিষ্টি বচন কিন্তু কর্মে শূন্যতা—এই দ্বিচারিতাই বিভ্রান্তিকর সাহিত্যের বড় রোগ।",
    meta_en: "Preaching theoretical virtues while deliberately failing to practice them marks hypocrisy.",
    lexicon: "يَقُولُونَ (yaqūlūna): they say; لَا يَفْعَلُونَ (lā yaf'alūna): they do not do/practice."
  },
  227: {
    bn: "তবে তারা ব্যতীত যারা সত্যে অবিচল বিশ্বাস স্থাপন করে ও গঠনমূলক কল্যাণকর কর্ম সম্পাদন করে, এবং পরম স্রষ্টাকে প্রচুর পরিমাণে স্মরণে রাখে এবং অন্যায়ভাবে নির্যাতিত হওয়ার পর নিজেদের আত্মরক্ষা ও ন্যায্য প্রতিবিধান নিশ্চিত করে; আর অবিচারক অত্যাচারীরা শীঘ্রই জেনে নেবে কোন্ চরম পরিণতির প্রত্যাবর্তনে তারা নিক্ষিপ্ত হচ্ছে।",
    en: "Except those who attain conviction and perform righteous constructive deeds, remember God abundantly, and defend themselves after suffering systemic oppression; and the unjust oppressors will soon know to what catastrophic overturning they are returning.",
    core_bn: "ন্যায়ের পক্ষে দৃঢ় অবস্থান ও আত্মরক্ষার বৈধতা",
    core_en: "Exemption for righteous creators, defenders, and imminent fall of oppressors",
    meta_bn: "সততা ও স্রষ্টামুখী সৃজনশীলতা প্রশংসনীয়; সত্যের অনুসারীরা অন্যায়ের বিরুদ্ধে আত্মরক্ষায় আপসহীন।",
    meta_en: "Creative talents aligned with righteous action and legitimate defense dismantle injustice.",
    lexicon: "إِلَّا الَّذِينَ آمَنُوا: except those who believe; وَانْتَصَرُوا: and defend themselves; مُنقَلَبٍ (munqalabin): place/manner of overturning."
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
console.log(`Successfully updated ${count} ayahs in Surah 26 Part 6 & cleanups.`);

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/37.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  142: {
    bn: "অতঃপর এক সুবিশাল সামুদ্রিক তিমি বা জলজ প্রাণী তাকে আস্ত গ্রাস করল (ফালতাক্বামাহুল হূত - fal-taqamahu l-ḥūt); আর সে ছিল নিজের দায়িত্ব ত্যাগের কারণে আত্মধিকৃত ও তিরস্কারযোগ্য (মুলীম - mulīm)।",
    en: "Thereupon a colossal marine cetacean engulfed him entirely, while he was in a state of self-reproach and blameworthiness.",
    core_bn: "বিশাল তিমি দ্বারা ইউনুসকে গ্রাস",
    core_en: "Ingestion of Jonah by a colossal marine creature following self-reproachful abandonment of post",
    meta_bn: "তিমির পেটে বেঁচে থাকা সামুদ্রিক জীববিজ্ঞানের এক অনন্য ঘটনা; ইউনুস সেখানে নিজের ভুলের জন্য অনুতপ্ত হন।",
    meta_en: "Biological marine containment without mastication preserved the metabolic life of Jonah amidst hydrostatic pressure.",
    lexicon: "فَالْتَقَمَهُ الْحُوتُ (fal-taqamahu l-ḥūt): so the large fish/whale swallowed him; مُلِيمٌ (mulīm): blameworthy/reproachable."
  },
  144: {
    bn: "তবে সে নিশ্চিতভাবেই মহাপ্রলয় ও পুনরুত্থানের দিন পর্যন্ত সেই জলজ প্রাণীর উদর অভ্যন্তরেই অবরুদ্ধ থাকত (লালাবিছা ফী বাত্বনিহী ইলা ইয়াওমি ইউব'আছূন - la-labitha fī baṭnihī ilā yawmi yub'athūn)।",
    en: "He would certainly have remained entombed within its biological interior until the Day of Resurrection!",
    core_bn: "তিমির পেটে দীর্ঘকাল কবরের মতো থেকে যাওয়ার ঝুঁকি",
    core_en: "Perpetual biological internment within the marine creature transformed into an aquatic sepulcher until cosmic resurrection",
    meta_bn: "যদি ইউনুস আল্লাহর তাসবীহ ও ক্ষমা প্রার্থনা না করতেন, তবে সেই তিমির পেটই হতো তার স্থায়ী কবর।",
    meta_en: "Without active cognitive repentance and transcendent glorification, the biological host would have served as his terminal tomb.",
    lexicon: "لَبِثَ فِي بَطْنِهِ: remained in its belly; إِلَىٰ يَوْمِ يُبْعَثُونَ: until the day they are resurrected."
  },
  145: {
    bn: "অতঃপর আমরা তাকে এক শুষ্ক, বৃক্ষহীন ও উন্মুক্ত সৈকত প্রান্তরে নিক্ষেপ করলাম (ফানাবাযনাহু বিল 'আরা'ই - fa-nabadhnāhu bi-l-'arā'), যখন সে ছিল মারাত্মক দুর্বল, রুগ্ন ও অবসন্ন (ওয়াহুওয়া সাক্বীম - wa-huwa saqīm)।",
    en: "So We ejected him onto an exposed, barren coastal shore while he was physically emaciated, vulnerable, and sick.",
    core_bn: "তৃণহীন উপকূলে ইউনুসের অসুস্থ অবস্থায় নিষ্কাশন",
    core_en: "Safe regurgitation and stranding onto an exposed barren coast in a state of acute physical and metabolic exhaustion",
    meta_bn: "পাকস্থলীর অ্যাসিড ও অক্সিজেনের স্বল্পতায় মানুষের শরীর নিস্তেজ ও সংবেদনশীল হয়ে পড়ে; তাকে উপকূলে অক্ষত পৌঁছে দেওয়া এক অলৌকিক সুরক্ষা।",
    meta_en: "Physiological exhaustion and dermal chemical trauma from gastric acids required rapid ecological rehabilitation upon landing.",
    lexicon: "فَنَبَذْنَاهُ بِالْعَرَاءِ (fa-nabadhnāhu bi-l-'arā'): so We cast him on the barren shore; سَقِيمٌ (saqīm): sick/ill/weak."
  },
  146: {
    bn: "এবং আমরা তার শারীরিক সুরক্ষা ও নিরাময়ের জন্য তার ওপর একটি দ্রুত বর্ধনশীল প্রশস্ত পত্রযুক্ত লতাগুল্ম বা ডুমুর/লাউ জাতীয় গাছ উৎপন্ন করলাম (আনবাতনা 'আলাইহি শাজারাতাম মিইঁ ইয়াক্বত্বীন - anbatnā 'alayhi shajaratam miy yaqṭīn)।",
    en: "And We caused a broad-leafed protective gourd vine to germinate rapidly over him for shade, insect deterrence, and biological recovery.",
    core_bn: "প্রশস্ত পাতাওয়ালা উদ্ভিদের মাধ্যমে শারীরিক নিরাময় ও ছায়া",
    core_en: "Rapid botanical germination of a broad-leafed protective gourd plant providing shade, insect repelling, and hydration",
    meta_bn: "লাউ বা ইয়াকতীন জাতীয় উদ্ভিদের পাতা মাছি ও পোকামাকড় তাড়ায় এবং এর ছায়া ও রস সংবেদনশীল পোড়া ত্বকের জন্য প্রাকৃতিক মলম হিসেবে কাজ করে।",
    meta_en: "Phytochemical properties of broad-leafed Cucurbitaceae provide antimicrobial protection, insect deterrence, and physical shading for regenerating skin.",
    lexicon: "شَجَرَةً مِّن يَقْطِينٍ (shajaratan min yaqṭīn): a plant of gourd/broad leaves; أَنبَتْنَا: We caused to grow."
  },
  147: {
    bn: "অতঃপর সুস্থ হওয়ার পর আমরা তাকে এক লক্ষ বা তার চেয়েও অধিক বিশাল জনগোষ্ঠীর কাছে সত্যের সংস্কারক হিসেবে প্রেরণ করলাম (ওয়া আরসালনাহু ইলা মি'আতি আলফিন আও ইয়াযীদূন - wa-arsalnāhu ilā mi'ati alfin aw yazīdūn)।",
    en: "And We commissioned him unto a massive human demographic of one hundred thousand or even more.",
    core_bn: "এক লক্ষাধিক বৃহৎ জনগোষ্ঠীর কাছে ইউনুসের মিশন",
    core_en: "Demographic scale of prophetic recommissioning: deploying Jonah to an urban population exceeding one hundred thousand",
    meta_bn: "নিনভে নগরীর লক্ষাধিক মানুষের কাছে ফিরে গিয়ে ইউনুস (আঃ) সফলভাবে দাওয়াত সম্পন্ন করেছিলেন।",
    meta_en: "Macro-demographic civilizational reform reaching critical mass across an urban center of over 100,000 citizens.",
    lexicon: "مِائَةِ أَلْفٍ (mi'ati alfin): a hundred thousand; أَوْ يَزِيدُونَ: or they exceed/increase."
  },
  148: {
    bn: "ফলে তারা সকলেই সত্যেVerified আস্থা ও ঈমান স্থাপন করল (ফা-আমানূ - fa-āmanū); সুতরাং আমরা তাদেরকে তাদের নির্ধারিত আয়ুষ্কাল পর্যন্ত পরম শান্তিতে জীবন উপভোগ করতে অবকাশ দিলাম (ফামাত্তা'নাহুম ইলা হীন - fa-matta'nāhum ilā ḥīn)।",
    en: "Whereupon they integrated verified faith; so We granted them prosperous survival and enjoyment of life for a calibrated duration.",
    core_bn: "সমগ্র জাতির সমবেত ঈমান ও সাময়িক অবকাশ",
    core_en: "Universal demographic repentance averting systemic disaster, granting extended prosperity for an appointed interval",
    meta_bn: "ইউনুস (আঃ)-এর সম্প্রদায় ইতিহাসের একমাত্র জাতি যারা শাস্তির লক্ষণ দেখে সবাই একসাথে তাওবা করেছিল এবং ধ্বংস থেকে রক্ষা পেয়েছিল।",
    meta_en: "Collective Bayesian alignment and mass ethical reform successfully averted imminent societal collapse, resetting carrying capacity.",
    lexicon: "فَآمَنُوا: so they believed; فَمَتَّعْنَاهُمْ إِلَىٰ حِينٍ: so We gave them enjoyment for a time."
  },
  151: {
    bn: "জেনে রেখো! নিশ্চয়ই তারা তাদের মিথ্যা অপবাদের অংশ হিসেবে ভিত্তিহীন কথা বানিয়ে বলে (মিন ইফকিহিম - min ifkihim),",
    en: "Be acutely aware! It is purely from their fabricated falsehood that they allege,",
    core_bn: "ভিত্তিহীন মিথ্যা অপবাদের পর্দাফাঁস",
    core_en: "Epistemological exposure of fabricated cultural slander and mythological distortions",
    meta_bn: "কোনো প্রমাণ ছাড়া কাল্পনিক ধর্মতত্ত্ব তৈরি করা মানুষের অসত্য মনগড়া ব্যাখ্যার ফল।",
    meta_en: "Deconstruction of mythological fallacies invented without empirical or revealed telemetry.",
    lexicon: "مِنْ إِفْكِهِمْ (min ifkihim): from their falsehood/invention; لَيَقُولُونَ: they surely say."
  },
  153: {
    bn: "তবে কি তিনি পুত্রদের বাদ দিয়ে কন্যাসন্তানদেরকে বিশেষভাবে বেছে নিয়েছেন (আস্ত্বাফাল বানাতা 'আলাল বানীন - aṣṭafa l-banāti 'ala l-banīn)?",
    en: "Has He allegedly selected female daughters in preference over sons for Himself?",
    core_bn: "কন্যা সন্তান বেছে নেওয়ার পৌত্তলিক দাবির অন্তঃসারশূন্যতা",
    core_en: "Socratic reduction of the pagan mythological claim that God adopted daughters over sons",
    meta_bn: "আরব মুশরিকরা নিজেরা কন্যাসন্তানকে অপছন্দ করত অথচ ফেরেশতাদের আল্লাহর কন্যা বলত; এই স্ববিরোধিতা তাদের চিন্তার দৈন্য প্রকাশ করে।",
    meta_en: "Cognitive contradiction: attributing to the Absolute what patriarchal culture intrinsically depreciates demonstrates ideological hypocrisy.",
    lexicon: "أَصْطَفَى الْبَنَاتِ: has He chosen daughters; عَلَى الْبَنِينَ: over sons."
  },
  154: {
    bn: "তোমাদের কী হয়েছে? তোমরা কেমন অযৌক্তিক ফয়সালা করছো (মা লাকুম কাইফা তাহকুমূন - mā lakum kayfa taḥkumūn)?",
    en: "What is wrong with your mental faculties? How irrationally do you formulate your judgments?",
    core_bn: "অযৌক্তিক বিচারবুদ্ধির বিরুদ্ধে তীব্র তিরস্কার",
    core_en: "Interrogating the severe cognitive defects underlying illogical theological claims",
    meta_bn: "প্রমাণহীন এবং পক্ষপাতদুষ্ট সিদ্ধান্ত নেওয়া মানুষের চিন্তাশক্তির চূড়ান্ত অবক্ষয়কে নির্দেশ করে।",
    meta_en: "Epistemic breakdown: demanding rational accountability for baseless and self-contradictory cultural dogmas.",
    lexicon: "مَا لَكُمْ: what is with you; كَيْفَ تَحْكُمُونَ: how do you judge/decide?"
  },
  155: {
    bn: "তবে কি তোমরা সামান্যতম চিন্তাভাবনা ও বিচারবুদ্ধি প্রয়োগ করবে না (আফালা তাযাক্কারূন - afalā tadhakkarūn)?",
    en: "Will you not then engage your reflective faculties and analytically ponder?",
    core_bn: "গভীর চিন্তাভাবনা ও প্রজ্ঞার উদ্রেক",
    core_en: "Exhortation demanding activation of critical reflection and conscious awareness",
    meta_bn: "মানুষ যখন তার চিন্তা করার শক্তিকে থামিয়ে দেয়, তখনই সমাজে কুসংস্কার ও অন্ধবিশ্বাস বাসা বাঁধে।",
    meta_en: "Cognitive recalibration: calling upon reflective sapience to dismantle absurd mythological constructs.",
    lexicon: "أَفَلَا تَذَكَّرُونَ: will you not then take heed/reflect?"
  },
  156: {
    bn: "অথবা তোমাদের কাছে কি এ বিষয়ে কোনো সুস্পষ্ট বৈজ্ঞানিক বা প্রামাণ্য সনদ রয়েছে (আম লাকুম সুলত্বানুম মুবীন - am lakum sulṭānum mubīn)?",
    en: "Or do you possess some manifest, unambiguous empirical authority and proof?",
    core_bn: "স্পষ্ট প্রামাণ্য দলিলের দাবি",
    core_en: "Rigorous epistemological demand for verifiable evidentiary mandate and empirical backing",
    meta_bn: "বিজ্ঞানের মৌলিক শর্ত হলো প্রমাণ; কোনো দাবি করতে হলে তার পক্ষে স্পষ্ট প্রামাণ্য সনদ (সুলতান মুবিন) দেখাতে হবে।",
    meta_en: "Scientific verification principle: extraordinary metaphysical claims require verified empirical or statutory warrant.",
    lexicon: "أَمْ لَكُمْ سُلْطَانٌ مُّبِينٌ: or do you have a clear authority/proof?"
  },
  157: {
    bn: "তবে নিয়ে এসো তোমাদের লিখিত প্রামাণ্য গ্রন্থ, যদি তোমরা তোমাদের দাবিতে বিন্দুমাত্র সত্যবাদী হও (ফা'তূ বি-কিতাবিকুম ইন কুনতুম সদ্দিক্বীন - fa'tū bi-kitābikum in kuntum ṣādiqīn)!",
    en: "Then produce your verifiable documented scripture, if you are indeed truthful in your claims!",
    core_bn: "লিখিত দালিলিক প্রমাণের আহ্বান",
    core_en: "Demanding documented, written codices to substantiate historical theological assertions",
    meta_bn: "মুখের কথায় কোনো ধর্ম বা সত্য প্রতিষ্ঠিত হয় না; তার পেছনে বস্তুনিষ্ঠ লিখিত প্রমাণ থাকা আবশ্যক।",
    meta_en: "Textual epistemological criterion: documentary evidence is indispensable to authenticate any systemic assertion.",
    lexicon: "فَأْتُوا بِكِتَابِكُمْ: then bring your book/scripture; صَادِقِينَ: truthful."
  },
  161: {
    bn: "অতএব নিশ্চয়ই তোমরা এবং তোমরা যেসব মিথ্যা উপাস্যের আরাধনা করো (ফা-ইন্নাকুম ওয়া মা তা'বুদূন - fa-innakum wa-mā ta'budūn),",
    en: "So indeed, neither you nor the fabricated idols you subordinately worship,",
    core_bn: "পৌত্তলিক ও তাদের কাল্পনিক উপাস্যদের যৌথ অক্ষমতা",
    core_en: "Comprehensive assessment of pagan deceivers and their inert manufactured pantheon",
    meta_bn: "মিথ্যা উপাসক এবং তাদের জড় মূর্তি—কোনোটিরই সত্যকে পরাভূত করার কোনো বাস্তব ক্ষমতা নেই।",
    meta_en: "Inert artifacts and their irrational devotees possess zero thermodynamic agency against verified truth.",
    lexicon: "فَإِنَّكُمْ وَمَا تَعْبُدُونَ: so indeed you and what you worship."
  },
  163: {
    bn: "তোমরা আল্লাহর বিরুদ্ধে কাউকে সত্যচ্যুত বা বিভ্রান্ত করার ক্ষমতা রাখো না (মা আনতুম 'আলাইহি বিফা-তিনীন - mā antum 'alayhi bi-fātinīn), কেবল সেই ব্যক্তি ছাড়া যে নিজেই নিশ্চিতভাবে জাহান্নামের জ্বলন্ত অগ্নিকুণ্ডে নিক্ষিপ্ত হতে সংকল্পবদ্ধ (ইল্লা মান হুওয়া সলিল জাহীম - illā man huwa ṣāli l-jaḥīm)।",
    en: "Possess zero capacity to seduce or mislead anyone away from Him, except one who has already chosen to plunge into the blazing fire of hell.",
    core_bn: "প্রলুব্ধ করার অক্ষমতা এবং আত্মবিনাশীর অন্ধ নির্বাচন",
    core_en: "Inability of corruptors to derail aligned minds, influencing only those predisposed to systemic collapse",
    meta_bn: "মিথ্যার কোনো অপ্রতিরোধ্য আকর্ষণ নেই; কেবল যারা নিজেরা সত্য ধ্বংস করে জাহান্নামের পথ বেছে নেয়, তারাই এদের প্রতারণায় পা দেয়।",
    meta_en: "Adversarial disinformation cannot deflect calibrated agents; it attracts only minds already entropy-compromised.",
    lexicon: "مَا أَنتُمْ عَلَيْهِ بِفَاتِنِينَ: you cannot tempt/seduce away from Him; صَالِ الْجَحِيمِ: burning in the hellfire."
  },
  164: {
    bn: "আর ফেরেশতারা বলে: 'আমাদের মধ্যে এমন কেউ নেই যার জন্য এক সুনির্দিষ্ট দায়িত্ব ও মর্যাদা নির্ধারিত নেই (মাক্বামুম মা'লূম - maqāmum ma'lūm);'",
    en: "And the angelic entities declare: 'There is not one among us except that he occupies an assigned, mathematically designated station;'",
    core_bn: "মহাজাগতিক ফেরেশতাদের সুনির্দিষ্ট দায়িত্ব ও স্টেশন",
    core_en: "Angelic testimony confirming precisely calibrated operational stations and functional roles within universal hierarchy",
    meta_bn: "মহাবিশ্বের প্রাকৃতিক শক্তি ও ফেরেশতারা কোনো খামখেয়ালিপনায় চলে না; প্রত্যেকের জন্য সুনির্দিষ্ট প্রাকৃতিক ও গাণিতিক দায়িত্ব নির্ধারিত।",
    meta_en: "Universal administrative hierarchy allocates precise operational parameters (maqamun ma'lum) to every executing agent.",
    lexicon: "مَا مِنَّا إِلَّا لَهُ: there is not of us except for him; مَقَامٌ مَّعْلُومٌ (maqāmum ma'lūm): a known/designated station."
  },
  165: {
    bn: "'এবং নিশ্চয়ই আমরা সুশৃঙ্খল সারিবদ্ধভাবে দায়িত্ব পালনে সদা প্রস্তুত (ওয়া ইন্না লানাহনুস সাফ্ফূন - wa-innā la-naḥnu ṣ-ṣāffūn);'",
    en: "'And indeed, it is we who stand arrayed in rigorous disciplined ranks to execute divine mandates;'",
    core_bn: "সুশৃঙ্খল কাতারবন্দী আনুগত্য",
    core_en: "Angelic manifestation of disciplined alignment and structured coordination executing cosmic laws",
    meta_bn: "শৃঙ্খলা ও সারিবদ্ধ বিন্যাস মহাবিশ্বের অন্যতম মূল আইন; অণু থেকে গ্যালাক্সি পর্যন্ত সবকিছু নিয়ম মেনে বিন্যস্ত।",
    meta_en: "Systemic alignment in disciplined arrays (al-saffun) represents peak structural and operational order in natural law.",
    lexicon: "وَإِنَّا لَنَحْنُ الصَّافُّونَ (al-naḥnu ṣ-ṣāffūn): and indeed we are those arrayed in ranks."
  },
  166: {
    bn: "'এবং নিশ্চয়ই আমরা তাঁর মহাজাগতিক পবিত্রতা ও নির্ভেজাল মহিমা নিরন্তর ঘোষণা করি (ওয়া ইন্না লানাহনুল মুসাব্বিহূন - wa-innā la-naḥnu l-musabbiḥūn)।'",
    en: "'And undeniably, it is we who perpetually glorify His transcendent perfection and cosmic balance.'",
    core_bn: "সার্বক্ষণিক মহিমা ও পবিত্রতা ঘোষণা",
    core_en: "Continuous harmonic glorification of universal perfection and equilibrium by angelic agents",
    meta_bn: "স্রষ্টার প্রশংসায় মহাজাগতিক শক্তিগুলোর সার্বক্ষণিক নিয়োজিত থাকা প্রকৃতির অক্ষুণ্ণ ভারসাম্যের বহিঃপ্রকাশ।",
    meta_en: "Universal glorification (tasbih) reflects the continuous maintenance of physical parameters and low entropy.",
    lexicon: "الْمُسَبِّحُونَ (al-musabbiḥūn): those who glorify/extol purity."
  },
  167: {
    bn: "যদিও তারা ইতিপূর্বে বড় গলায় জোর দিয়ে বলত,",
    en: "Although the truth-rejecting nodes used to boast assertively,",
    core_bn: "অতীতের দাবি ও বর্তমানের স্ববিরোধিতা",
    core_en: "Historical hypocrisy: reactionary pre-claims contradicted by subsequent empirical behavior",
    meta_bn: "অনেকে সুযোগ আসার আগে দাবি করে তারা নীতিবান থাকবে, কিন্তু সুযোগ এলেই নিজেদের কথা ভুলে যায়।",
    meta_en: "Pre-commitment claims often collapse under actual historical testing, exposing profound hypocrisy.",
    lexicon: "وَإِن كَانُوا لَيَقُولُونَ: and indeed they used to say."
  },
  168: {
    bn: "'আমাদের কাছে যদি পূর্ববর্তী প্রাচীন জাতিগুলোর মতো কোনো প্রামাণ্য উপদেশগ্রন্থ থাকত (যিক্রুম মিনাল আওওয়ালীন - dhikrum mina l-awwalīn),'",
    en: "'If only we possessed an authentic empirical reminder and scripture inherited from the ancients,'",
    core_bn: "ঐতিহাসিক উপদেশগ্রন্থের জন্য কপট আকাঙ্ক্ষা",
    core_en: "Hypothetical longing for historical revelation used as a rationalization for ongoing pagan ignorance",
    meta_bn: "তারা বাহানা তুলত যে তাদের কোনো কিতাব নেই; কিন্তু যখন কিতাব এলো তখন তা প্রত্যাখ্যান করল।",
    meta_en: "Rationalizing systemic ignorance by claiming lack of codified telemetry, later exposed when revelation arrives.",
    lexicon: "ذِكْرًا مِّنَ الْأَوَّلِينَ: a reminder from the ancients."
  },
  170: {
    bn: "কিন্তু যখন তাদের কাছে সেই সত্য কিতাব উপস্থিত হলো, তখন তারা নির্লজ্জভাবে তা অস্বীকার করল (ফাকাফারূ বিহ - fa-kafarū bih); সুতরাং অচিরেই তারা তাদের এই সত্যপ্রত্যাখ্যানের পরিণতি জানতে পারবে (ফাসাওফা ইয়া'লামূন - fa-sawfa ya'lamūn)।",
    en: "Yet when the verifiable Scripture arrived unto them, they brazenly repudiated it; so very soon they will empirically know the consequences of their denial!",
    core_bn: "কিতাব পেয়েও অস্বীকার এবং আসন্ন পরিণতির হুঁশিয়ারি",
    core_en: "Brazen repudiation of delivered revelation followed by the certainty of impending experiential consequences",
    meta_bn: "প্রার্থিত সত্য যখন চোখের সামনে আসে তখন তা অস্বীকার করাই চরম ধৃষ্টতা; এর ফল তাদের ভোগ করতেই হবে।",
    meta_en: "Violating one's own epistemological conditions triggers inevitable cognitive and physical collapse.",
    lexicon: "فَكَفَرُوا بِهِ: but they disbelieved in it; فَسَوْفَ يَعْلَمُونَ: so soon they will know."
  },
  171: {
    bn: "আর নিশ্চয়ই আমাদের প্রেরিত রাসূল ও সেবকদের জন্য আমাদের অমোঘ প্রতিশ্রুতি ইতিপূর্বেই নির্ধারিত হয়ে গেছে (কালািমাতুনা লি-'ইবাদিনাল মুরসালীন - kalimātunā li-'ibādinā l-mursalīn),",
    en: "And Our sovereign word and cosmic decree has already been established regarding Our dispatched servants, the messengers,",
    core_bn: "রাসূলদের জন্য বিজয়ের পূর্বনির্ধারিত ঐশ্বরিক প্রতিশ্রুতি",
    core_en: "Primordial cosmic decree guaranteeing ultimate historical vindication for the designated messengers",
    meta_bn: "সত্যের জয় এবং মিথ্যার পরাজয় কোনো আকস্মিক ঘটনা নয়, বরং এটি মহাবিশ্বের পূর্বনির্ধারিত অপরিবর্তনীয় নিয়ম।",
    meta_en: "The evolutionary trajectory of cosmic governance pre-programs triumph for agents of structural coherence.",
    lexicon: "كَلِمَتُنَا (kalimatunā): Our word/decree; لِعِبَادِنَا الْمُرْسَلِينَ: to Our servant messengers."
  },
  172: {
    bn: "যে, নিশ্চিতভাবেই তাদেরকে চূড়ান্ত সাহায্য ও বিজয় প্রদান করা হবে (ইন্নাহুম লাহুমুল মানসূরূন - innahum la-humu l-manṣūrūn);",
    en: "That they shall undeniably be the recipients of decisive victory and systemic support;",
    core_bn: "বার্তাবাহকদের নিশ্চিত বিজয় ও সাহায্য",
    core_en: "Invariant systemic support securing the definitive historical victory of the prophetic coalition",
    meta_bn: "সাময়িকভাবে সত্যের অনুসারীরা কষ্টে থাকলেও দীর্ঘমেয়াদী ঐতিহাসিক সমীকরণে সত্যই অপরাজেয় থাকে।",
    meta_en: "Temporary setbacks resolve asymptotically into decisive structural vindication for truth-bearing paradigms.",
    lexicon: "إِنَّهُمْ لَهُمُ الْمَنصُورُونَ (al-manṣūrūn): surely they are the victorious/helped ones."
  },
  173: {
    bn: "এবং নিশ্চয়ই আমাদের সত্যনিষ্ঠ সৈন্যবাহিনী ও আদর্শের দলই হবে চূড়ান্ত বিজয়ী শক্তি (ওয়া ইন্না জুন্দানা লাহুমুল গালিবূন - wa-inna jundanā la-humu l-ghālibūn)।",
    en: "And that undeniably Our dedicated legions shall be the ultimately dominant force!",
    core_bn: "আল্লাহর বাহিনীর চূড়ান্ত ও অকাট্য বিজয়",
    core_en: "Supreme triumph of divine systemic legions asserting dominance over entropic and corrupt factions",
    meta_bn: "যাঁরা পরম সত্যের মূলনীতির পক্ষে দাঁড়ান, তাঁরাই মহাবিশ্বের পরম শক্তির সাথে যুক্ত হয়ে চূড়ান্ত বিজয় লাভ করেন।",
    meta_en: "Forces aligned with foundational cosmic laws inevitably overcome decentralized pockets of entropy and corruption.",
    lexicon: "وَإِنَّ جُندَنَا (wa-inna jundanā): and indeed Our army/legion; لَهُمُ الْغَالِبُونَ (al-ghālibūn): surely they are the victors."
  },
  174: {
    bn: "অতএব তুমি কিছু সময়ের জন্য তাদের বিদ্বেষপূর্ণ আচরণ থেকে মুখ ফিরিয়ে তাদের নিজ অবস্থায় থাকতে দাও (ফাতাওয়াল্লা 'আনহুম হাত্তা হীন - fa-tawalla 'anhum ḥattā ḥīn),",
    en: "Therefore turn away from their hostile provocations for a calibrated interim,",
    core_bn: "সাময়িকভাবে মুখ ফিরিয়ে কৌশলগত ধৈর্য ধারণ",
    core_en: "Strategic tactical patience: disengaging from adversarial noise during calibrated incubation windows",
    meta_bn: "বিরোধীদের অযৌক্তিক উস্কানিতে তাৎক্ষণিক উত্তেজিত না হয়ে কৌশলগত ধৈর্য ও প্রস্তুতি নেওয়াই দূরদর্শিতা।",
    meta_en: "Decoupling from hostile provocation preserves computational energy and prepares optimal execution timing.",
    lexicon: "فَتَوَلَّ عَنْهُمْ: so turn away from them; حَتَّىٰ حِينٍ: until a time."
  },
  175: {
    bn: "এবং তুমি তাদের ভবিষ্যৎ পরিণতির দিকে দৃষ্টি রাখো (আবসিরহুম - abṣirhum); আর অচিরেই তারাও তাদের কৃতকর্মের ধ্বংসলীলা চাক্ষুষ দেখতে পাবে (ফাসাওফা ইউবসিরূন - fa-sawfa yubṣirūn)।",
    en: "And observe their trajectory; for soon they too will visibly perceive the catastrophe of their deeds!",
    core_bn: "ভবিষ্যতের ধ্বংস চাক্ষুষ প্রত্যক্ষ করার নিশ্চয়তা",
    core_en: "Empirical observation of their approaching terminus, where they too will visually confront systemic collapse",
    meta_bn: "আজ যারা অহংকারে অন্ধ হয়ে আছে, আগামীকাল বাস্তবের চরম ধাক্কায় তাদের চোখের পর্দা সরে যেতে বাধ্য।",
    meta_en: "Inevitability of empirical feedback: deniers will be forced to observe the physical collapse they engineered.",
    lexicon: "وَأَبْصِرْهُمْ: and watch them; فَسَوْفَ يُبْصِرُونَ: so soon they will see."
  },
  176: {
    bn: "তবে কি তারা আমাদের অমোঘ শাস্তিকে দ্রুত ডেকে আনতে তাড়াহুড়ো করছে (আফাবি-'আযাবিনা ইয়াসতা'জিলূন - afa-bi-'adhābinā yasta'jilūn)?",
    en: "Do they then seek to expedite Our systemic retribution with cynical impatience?",
    core_bn: "শাস্তিকে দ্রুত ডেকে আনার নির্বুদ্ধিতা",
    core_en: "Cynical accelerationism: mockingly demanding the hasty arrival of catastrophic retribution",
    meta_bn: "বিপদ কতটা মারাত্মক তা না জেনে তাকে তাড়াতাড়ি চেয়ে উপহাস করা নির্বোধ মানুষের অজ্ঞতার বহিঃপ্রকাশ।",
    meta_en: "Cynical demands for catastrophic acceleration reveal fatal miscomprehension of non-linear systemic ruin.",
    lexicon: "أَفَبِعَذَابِنَا يَسْتَعْجِلُونَ: do they then seek to hasten Our punishment?"
  },
  177: {
    bn: "কিন্তু যখন সেই মহাবিপর্যয় তাদের নিজস্ব উন্মুক্ত আঙিনায় আঘাত হানবে (ফা-ইযা নাযালা বিসাহাতিহিম - fa-idhā nazala bi-sāḥatihim), তখন বারবার সতর্কপ্রাপ্তদের সেই প্রভাতটি কতই না চরম সর্বনাশা ও নিকৃষ্ট হবে (ফাসা'আ সাবাহুল মুনযারীন - fa-sā'a ṣabāḥu l-mundharīn)!",
    en: "Yet when the cataclysm descends directly into their open courtyard, how catastrophic and dreadful will be the dawn of those who were repeatedly warned!",
    core_bn: "নিজ আঙিনায় শাস্তির আঘাত এবং ধ্বংসাত্মক প্রভাত",
    core_en: "Terminal descent of retribution into the residential locus, converting the dawn into a catastrophic horror for the warned",
    meta_bn: "যখন অবধারিত দুর্যোগ ঘরের ভেতরে আঘাত হানে, তখন পালিয়ে বাঁচার সমস্ত পথ চিরতরে বন্ধ হয়ে যায়।",
    meta_en: "Direct localized descent of systemic failure eliminates escape corridors, terminating prolonged denial abruptly.",
    lexicon: "نَزَلَ بِسَاحَتِهِمْ: it descends in their courtyard/domain; فَسَاءَ صَبَاحُ الْمُنذَرِينَ: so evil/terrible is the morning of those warned."
  },
  178: {
    bn: "অতএব তুমি কিছু সময়ের জন্য তাদের থেকে মুখ ফিরিয়ে নিজ কর্তব্যে অটল থাকো (ফাতাওয়াল্লা 'আনহুম হাত্তা হীন - fa-tawalla 'anhum ḥattā ḥīn),",
    en: "So turn away from them for a calibrated duration and remain steadfast in your mission,",
    core_bn: "বিরোধীদের উপেক্ষা করে নিজ লক্ষ্যে অবিচল থাকা",
    core_en: "Reiterated command of strategic detachment, directing focus exclusively toward mission execution",
    meta_bn: "বিরোধীদের নিয়ে অনর্থক সময় নষ্ট না করে নিজের গঠনমূলক কাজ অব্যাহত রাখাই সফল নেতৃত্বের চাবিকাঠি।",
    meta_en: "Cognitive boundary defense: insulating core mission parameters from external hostility and trivial friction.",
    lexicon: "فَتَوَلَّ عَنْهُمْ حَتَّىٰ حِينٍ: so turn away from them until a time."
  },
  179: {
    bn: "এবং তুমি সতর্ক পর্যবেক্ষণ করো (আবসির - abṣir); কারণ অচিরেই তারাও বাস্তব সত্য চাক্ষুষ প্রত্যক্ষ করতে বাধ্য হবে (ফাসাওফা ইউবসিরূন - fa-sawfa yubṣirūn)।",
    en: "And maintain vigilant observation; for they will soon perceive reality with undeniable sensory clarity!",
    core_bn: "সতর্ক পর্যবেক্ষণ ও সত্যের অনিবার্য উন্মোচন",
    core_en: "Vigilant observational readiness awaiting the imminent empirical vindication of reality",
    meta_bn: "সত্যের জয় অবধারিত; ধৈর্যশীল পর্যবেক্ষক কেবল সময়ের পরিক্রমায় সত্যকে প্রতিষ্ঠিত হতে প্রত্যক্ষ করেন।",
    meta_en: "Observational patience is rewarded as physical reality systematically dismantles illusory constructs.",
    lexicon: "وَأَبْصِرْ: and watch/see; فَسَوْفَ يُبْصِرُونَ: so soon they will see."
  },
  180: {
    bn: "পরম পবিত্র ও সর্বতোভাবে ত্রুটিমুক্ত তোমার প্রতিপালক (সুবহানা রাব্বিকা - subḥāna rabbika)—যিনি অসীম ক্ষমতা ও পরম সার্বভৌম মর্যাদার অধিপতি (রাব্বিল 'ইযযাহ - rabbi l-'izzah), তারা অজ্ঞতাবশত যে সমস্ত অলীক ও অপূর্ণ গুণাবলী তাঁর প্রতি আরোপ করে তা থেকে তিনি বহু ঊর্ধ্বে ও নিষ্কলুষ ('আম্মা ইয়াসিফূন - 'ammā yaṣifūn)।",
    en: "Transcendent in pristine perfection is your Sustainer—the Lord of absolute Sovereignty and Invincible Might—far exalted above whatever subjective attributes and limitations they fabricate!",
    core_bn: "মহিমান্বিত প্রতিপালকের পরম পবিত্রতা ও সার্বভৌমত্ব",
    core_en: "Supreme transcendence of the universal Sustainer, far above anthropomorphic and mythological fabrications",
    meta_bn: "স্রষ্টাকে মানুষের তৈরি সীমাবদ্ধ ধারণা, প্রতিমা বা পৌত্তলিক গুণাবলীর সাথে তুলনা করা অসম্ভব; তিনি ধারণাতীত পবিত্র ও মহান।",
    meta_en: "Absolute ontological transcendence (Tanzih) purges universal causality of all localized, anthropomorphic defects.",
    lexicon: "سُبْحَانَ رَبِّكَ: transcendent/glorified is your Lord; رَبِّ الْعِزَّةِ (rabbi l-'izzah): Lord of Honor/Might; عَمَّا يَصِفُونَ: above what they describe."
  },
  181: {
    bn: "এবং সত্যের প্রেরিত সমস্ত রাসূলদের ওপর চিরন্তন শান্তি, নিরাপত্তা ও মর্যাদা বর্ষিত হোক (সালামুন 'আলাল মুরসালীন - salāmun 'ala l-mursalīn)।",
    en: "'And peace, universal harmony, and eternal safety be upon all the designated messengers!'",
    core_bn: "সকল সত্যের রাসূলদের ওপর সার্বজনীন শান্তির শুভবার্তা",
    core_en: "Universal cosmic benediction conferring perpetual peace and honor upon the entirety of the prophetic lineage",
    meta_bn: "মানব ইতিহাসের সকল সত্যের সাধক, সংস্কারক ও রাসূলদের যৌথ অবদানের প্রতি শ্রদ্ধা ও শান্তির চিরন্তন স্বীকৃতি।",
    meta_en: "Cosmic transmission of peace embraces the unbroken historical continuum of truth-bearing ambassadors across all eras.",
    lexicon: "سَلَامٌ عَلَى الْمُرْسَلِينَ: peace be upon the messengers."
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
console.log(`Successfully updated ${count} ayahs in Surah 37 (Part 4).`);

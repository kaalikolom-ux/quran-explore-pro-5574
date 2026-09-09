const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/25.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "পরম কল্যাণময় ও মহিমাম্বিত সেই সত্তা (তাবারাকা - Tabāraka) যিনি তাঁর একনিষ্ঠ বান্দার প্রতি সত্য ও মিথ্যার চূড়ান্ত পার্থক্যকারী মানদণ্ড (আল-ফুরকান - Al-Furqān) অবতীর্ণ করেছেন, যাতে তিনি সমগ্র সৃষ্টিজগতের জন্য এক স্পষ্ট সতর্ককারী (নাযীর - Nadhīr) হতে পারেন।",
    modern_translation_en: "Infinitely blessed and transcendent is the One who revealed the Criterion of absolute discernment (Al-Furqān) upon His devoted servant, so that he may serve as an empirical warner unto all conscious realms (Al-'Ālamīn).",
    core_meaning_bn: "সত্য-মিথ্যার মানদণ্ড হিসেবে ফুরকান অবতীর্ণ",
    core_meaning_en: "Revelation of the Criterion (Al-Furqān) for universal warning",
    meta_bn: "ফুরকানের প্রামাণিকতা ও বিশ্বজনীন ভূমিকা",
    meta_en: "Universal discernment and systemic warning",
    lexicon_modern_notes: "tabāraka: source of boundless evolutionary blessings; al-furqān: the definitive criterion separating truth from falsehood; nadhīran: objective warner against systemic collapse."
  },
  5: {
    modern_translation_bn: "এবং তারা বলে, 'এগুলো প্রাচীন যুগের মনগড়া পৌরাণিক উপকথা (আসাতিরুল আওয়ালীন - Asātīrul-Awwalīn), যা সে লিখিয়ে নিয়েছে এবং এগুলো সকাল-সন্ধ্যা তার নিকট পাঠ করে শোনানো হয়।'",
    modern_translation_en: "And they allege, 'These are merely mythological legends of ancient ancestors which he has had transcribed, and they are recited to him morning and evening.'",
    core_meaning_bn: "কুরআনকে প্রাচীন উপকথা বলে অপপ্রচারের খণ্ডন",
    core_meaning_en: "False allegations labeling divine revelation as ancestral folklore",
    meta_bn: "অবিশ্বাসীদের মনস্তাত্ত্বিক প্রতিরোধ ও মিথ্যা অপবাদ",
    meta_en: "Intellectual cynicism and anti-revelation rhetoric",
    lexicon_modern_notes: "asātīru l-awwalīna: ancient myths/folktales; iktatabahā: had transcribed/recorded; tumlā: dictated/recited."
  },
  6: {
    modern_translation_bn: "তুমি বল, 'এটি তিনিই অবতীর্ণ করেছেন যিনি মহাকাশমণ্ডল ও পৃথিবীর সকল নিভৃত গোপন রহস্য (আস-সির্র - As-Sirr) সম্যক পরিজ্ঞাত; নিশ্চয় তিনি পরম ক্ষমাশীল ও অসীম দয়াময় (গফূরুর রহীম - Ghafūrur-Rahīm)।'",
    modern_translation_en: "Say, 'It has been revealed by the One who comprehends the innermost hidden secrets throughout the heavens and the earth; indeed, He is ever Forgiving, Bestower of Mercy.'",
    core_meaning_bn: "মহাবিশ্বের গোপন রহস্যের সর্বময় জ্ঞান থেকে কুরআনের অবতরণ",
    core_meaning_en: "Revelation originating from cosmic omniscience of universal secrets",
    meta_bn: "মহাজাগতিক জ্ঞান ও ঐশী বাণীর গভীরতা",
    meta_en: "Astrophysical, ecological, and cosmic omniscience behind Scripture",
    lexicon_modern_notes: "ya'lamu l-sirra: possesses quantum and structural omniscience; ghafūran rahīman: restorative, protective, and merciful."
  },
  8: {
    modern_translation_bn: "'কিংবা তার কাছে কেন কোনো অদৃশ্য ধনভাণ্ডার (কানয - Kanz) অবতীর্ণ করা হলো না, অথবা তার নিজস্ব এমন কোনো বাগান হলো না যা থেকে সে খাদ্য গ্রহণ করতে পারত?' আর অত্যাচারী সীমালঙ্ঘনকারীরা বলে, 'তোমরা তো কেবল এক জাদুগ্রস্ত সম্মোহিত মানুষের (রাজুলান মাসহূর - Rajulan Mashūr) অনুসরণ করছ!'",
    modern_translation_en: "'Or why is an immense treasure not cast down to him, or why does he not possess a lavish garden from which he may nourish himself?' And the unjust transgressors declare: 'You follow none but a spellbound, hypnotized man!'",
    core_meaning_bn: "বস্তুগত অলৌকিকতার অযৌক্তিক দাবি ও মানসিক বিভ্রান্তির মিথ্যা অপবাদ",
    core_meaning_en: "Materialistic criteria of prophetic authenticity and baseless claims of enchantment",
    meta_bn: "বস্তুবাদীদের সীমাবদ্ধ চিন্তাভাবনা",
    meta_en: "Materialistic reductionism and psychological projection",
    lexicon_modern_notes: "kanzun: accumulated financial treasure; mas-hūran: bewitched/psychologically manipulated."
  },
  9: {
    modern_translation_bn: "লক্ষ্য কর, তারা তোমার ব্যাপারে কেমন সব উদ্ভট উপমা ও মনগড়া অপবাদ (আমছাল - Amthāl) পেশ করছে! ফলে তারা নিজেরাই পথভ্রষ্ট হয়ে পড়েছে এবং তারা কোনো সত্য ও সুসংগত পথ খুঁজে পেতে সক্ষম হচ্ছে না।",
    modern_translation_en: "Behold how they strike absurd analogies and false labels regarding you! Consequently, they have wandered astray and can never locate a coherent path.",
    core_meaning_bn: "অসার উপমা আরোপ করে নিজেদের পথভ্রষ্টতা",
    core_meaning_en: "Intellectual bankruptcy and loss of navigational orientation through false analogies",
    meta_bn: "বিভ্রান্তির চক্রজাল ও সত্যের পথ হারানো",
    meta_en: "Cognitive deviation and loss of ethical equilibrium",
    lexicon_modern_notes: "darabū l-amthāla: formulated false allegories; fa-dallū: strayed off epistemic course; lā yastatī'ūna sabīlan: unable to chart a valid trajectory."
  },
  10: {
    modern_translation_bn: "পরম বরকতময় ও মহিমান্বিত সেই সত্তা যিনি ইচ্ছে করলে তোমাকে তাদের দাবিকৃত বস্তুর চেয়েও বহু উৎকৃষ্ট জিনিস দান করতে পারতেন—এমন সব শ্যামল সুরম্য উদ্যান যার তলদেশ দিয়ে নদীমালা প্রবাহমান, এবং তিনি তোমার জন্য সুরম্য প্রাসাদরাজি (কুসূর - Qusūr) নির্মাণ করে দিতে পারতেন।",
    modern_translation_en: "Exalted and blessed is the One who, if He willed, could bestow upon you something far superior to their demands—lush gardens beneath which rivers flow, and construct majestic palaces for you.",
    core_meaning_bn: "পার্থিব ধনসম্পদের ওপর ঐশী ক্ষমতার অবাধ বিস্তার",
    core_meaning_en: "Divine sovereignty over terrestrial wealth and magnificent estates",
    meta_bn: "বস্তুগত সমৃদ্ধির তুচ্ছতা ও আখেরাতের শ্রেষ্ঠত্ব",
    meta_en: "Transcendent potential vs petty materialistic demands",
    lexicon_modern_notes: "qusūran: majestic fortified estates/palaces; khayran min dhālika: far superior in qualitative value."
  },
  11: {
    modern_translation_bn: "বরং মূল বাস্তবতা হলো, তারা মহাজাগতিক রূপান্তর ও পুনরুত্থানের নির্ধারিত মুহূর্তকে (আস-সা'আহ - As-Sā'ah) মিথ্যা মনে করে অস্বীকার করেছে; আর যারা সেই চূড়ান্ত মুহূর্তকে অস্বীকার করে, তাদের জন্য আমি প্রস্তুত রেখেছি প্রজ্বলিত তীব্র লেলিহান অগ্নিশিখা (সা'ঈর - Sa'īr)।",
    modern_translation_en: "Rather, the root reality is that they deny the Final Hour of cosmic transformation; and for whoever denies that Hour, We have engineered a blazing thermal inferno (Sa'īr).",
    core_meaning_bn: "কিয়ামতের অস্বীকার এবং এর প্রতিক্রিয়ায় প্রজ্বলিত অগ্নির প্রস্তুতি",
    core_meaning_en: "Denial of the cosmic Hour and preparation of the blazing inferno",
    meta_bn: "মহাজাগতিক সমাপ্তি ও কর্মফলের শাস্তি",
    meta_en: "Cosmic termination (As-Sā'ah) and thermal retribution",
    lexicon_modern_notes: "as-sā'ati: the definitive cosmic hour/singularity; sa'īran: fiercely ignited blazing plasma/fire."
  },
  12: {
    modern_translation_bn: "যখন সেই অগ্নি দূরবর্তী স্থান থেকে তাদেরকে প্রত্যক্ষ করবে, তখন তারা তার উন্মত্ত তীব্র গর্জন ও প্রচণ্ড দীর্ঘশ্বাসের গর্জনধ্বনি (তাগাইয়্যুজ ওয়া যাফীর - Taghayyuzan wa-Zafīrā) স্পষ্ট শুনতে পাবে।",
    modern_translation_en: "When that thermal fire perceives them from an immense distance, they will hear its turbulent fury and roaring acoustic turbulence.",
    core_meaning_bn: "জাহান্নামের দূরবর্তী তীব্র গর্জন ও হুংকার",
    core_meaning_en: "Auditory perception of thermal rage and kinetic roaring from afar",
    meta_bn: "জাহান্নামের জীবন্ত ক্রোধ ও ধ্বনিতরঙ্গ",
    meta_en: "Acoustic signatures of extreme thermal turbulence",
    lexicon_modern_notes: "taghayyuzan: raging fury/turbulent expansion; zafīran: heavy roaring inhalation/exhalation."
  },
  14: {
    modern_translation_bn: "(তখন তাদের উদ্দেশ্যে বলা হবে) 'আজ তোমরা একবার মাত্র মৃত্যুকে আহ্বান করো না, বরং ক্রমাগত বহুসংখ্যক ধ্বংস ও মৃত্যুকে (ছূবূরান কাসীরা - Thubūran Kathīrā) ডাকতে থাক!'",
    modern_translation_en: "[It will be proclaimed], 'Do not plead today for a single terminal annihilation, but cry out for multiple iterative destructions!'",
    core_meaning_bn: "অবিরাম শাস্তির মুখে বারবার ধ্বংসের হাহাকার",
    core_meaning_en: "Futile yearning for repeated annihilation in the face of continuous torment",
    meta_bn: "শাস্তির অবিরত তীব্রতা",
    meta_en: "Iterative non-terminating suffering",
    lexicon_modern_notes: "thubūran: terminal ruin/extinction; thubūran kathīran: continuous repeated destructions."
  },
  16: {
    modern_translation_bn: "সেখানে তাদের জন্য তা-ই থাকবে যা কিছু তারা আকাঙ্ক্ষা (মা ইয়াশা-ঊন - Mā Yashā'ūn) করবে, তারা সেখানে চিরস্থায়ী (খালিদীন - Khālidīn) হবে; এটা তোমার প্রতিপালকের এক সুনিশ্চিত প্রতিশ্রুতি, যা পূরণ হওয়া অবশ্যম্ভাবী ও যা প্রার্থনা করা সঙ্গত।",
    modern_translation_en: "For them therein will be whatever they desire, abiding eternally. That is an immutable covenant upon your Sustainer, binding and requested.",
    core_meaning_bn: "জান্নাতে চিরস্থায়ী জীবনের সকল আকাঙ্ক্ষার পূর্ণতা",
    core_meaning_en: "Total fulfillment of human volition and eternal permanence",
    meta_bn: "ঐশী প্রতিশ্রুতির অমোঘ বাস্তবায়ন",
    meta_en: "Psychological fulfillment and cosmic warranty",
    lexicon_modern_notes: "mā yashā'ūna: whatever cognitive volition desires; wa'dan mas'ūlan: an obligatory promissory covenant."
  },
  18: {
    modern_translation_bn: "তারা সমস্বরে বলবে, 'তুমি মহাপবিত্র ও নিষ্কলুষ! তোমার পরিবর্তে কোনো অভিভাবক ও পৃষ্ঠপোষক (আউলিয়া - Awliyā') গ্রহণ করা আমাদের পক্ষে কখনো সমীচীন ও সংগত ছিল না; কিন্তু তুমিই তো তাদেরকে এবং তাদের পিতৃপুরুষদেরকে পার্থিব ভোগসম্ভোগের প্রাচুর্য দান করেছিলে, যার ফলে তারা তোমার স্মারক উপদেশ ও মহাজাগতিক জ্ঞান (আয-যিকর - Adh-Dhikr) বিস্মৃত হয়ে পড়েছিল এবং তারা এক বিনাশোন্মুখ ধ্বংসপ্রাপ্ত জাতিতে (কাওমান বূরা - Qawman Būrā) পরিণত হয়েছিল।'",
    modern_translation_en: "They will declare: 'Glory be to You in absolute transcendence! It was never appropriate for us to adopt any protective allies beside You; but You indulged them and their forefathers with material abundance until they neglected the divine Reminder and became a degenerate, ruined people.'",
    core_meaning_bn: "উপাস্যদের পক্ষ থেকে নিরপরাধিতা প্রকাশ এবং বস্তুবাদী অন্ধত্বের উন্মোচন",
    core_meaning_en: "Vindication of worshipped entities and exposure of materialistic amnesia",
    meta_bn: "ভোগবাদী সমাজে স্মৃতির অবক্ষয়",
    meta_en: "Hedonistic amnesia, civilizational rot, and spiritual degeneration",
    lexicon_modern_notes: "subhānaka: transcendent above all flaws; nasū l-dhikra: suffered cognitive neglect of divine code; būran: ruined, fallow, spiritually barren."
  },
  20: {
    modern_translation_bn: "এবং তোমার পূর্বে আমি যে সমস্ত রাসূলকে প্রেরণ করেছি, তারা সকলেই সাধারণ মানুষের মতো জৈবিক খাদ্য গ্রহণ করত এবং জনসাধারণের জন্য বাজার-হাটে চলাফেরা করত; আর আমি তোমাদের একজনকে অন্যের জন্য পরীক্ষা ও পরিমার্জনের মাধ্যম (ফিতনাহ - Fitnah) বানিয়েছি—দেখি, তোমরা ধৈর্য ও নীতিতে অটল (আতসবিরূন - Atasbirūn) থাক কিনা; এবং তোমার প্রতিপালক সর্বদাই সম্যক প্রত্যক্ষকারী (বাসীরা - Basīrā)।",
    modern_translation_en: "And We never dispatched before you any messengers except that they surely consumed biological nutrition and walked through the public markets. And We have made some of you a crucible of testing (Fitnah) for others to observe: will you exercise steadfast perseverance? And your Sustainer is ever Observant.",
    core_meaning_bn: "রাসূলদের স্বাভাবিক মানবীয় জীবনাচরণ এবং পারস্পরিক সামাজিক পরীক্ষা",
    core_meaning_en: "Human biology and market presence of messengers; mutual sociopolitical testing",
    meta_bn: "মানবীয় প্রকৃতি ও সামাজিক সাম্য",
    meta_en: "Sociological stratification, biological necessity, and character testing",
    lexicon_modern_notes: "layakulūna l-ta'āma: consume metabolic food; fitnatan: catalyst for testing and refining moral integrity; atasbirūna: will you maintain resilient fortitude."
  },
  23: {
    modern_translation_bn: "এবং তারা সারাজীবন যে সমস্ত আমল বা কর্মকাণ্ড (আমাল - 'Amal) সম্পাদন করেছিল, আমি সেগুলোর দিকে অগ্রসর হব এবং সেগুলোকে বাতাসে বিক্ষিপ্ত ছড়িয়ে-ছিটিয়ে থাকা ধূলিকণার মতো (হাবা-আম মানছূরা - Habā'an Manthūrā) সম্পূর্ণ নিষ্ফল ও মূল্যহীন করে দেব।",
    modern_translation_en: "And We will turn toward whatever deeds they executed and reduce them to scattered, weightless dust particles.",
    core_meaning_bn: "ভিত্তিহীন কর্মের ওজনহীনতা ও ধূলিকণার মতো বিনাশ",
    core_meaning_en: "Nullification of corrupt operations into weightless scattered dust",
    meta_bn: "নৈতিক ভিত্তিশূন্য কাজের অসারতা",
    meta_en: "Thermodynamic entropy and absolute nullification of faithless deeds",
    lexicon_modern_notes: "qadimnā: We addressed/assessed objectively; habā'an manthūran: finely scattered, ungrounded suspended particulates."
  },
  27: {
    modern_translation_bn: "এবং সেই চরম দিবসে জালিম অত্যাচারী ব্যক্তি তীব্র অনুশোচনায় নিজের দু'হাত দংশন করতে করতে (ইয়া'আদ্দু আ'লা ইয়াদায়হি - Ya'addu 'alā Yadayhi) বলবে, 'হায় আমার দুর্ভাগ্য! আমি যদি রসূলের পথনির্দেশনার সাথে একাত্ম হয়ে সঠিক পথ (সাবীল - Sabīl) গ্রহণ করতাম!'",
    modern_translation_en: "And the Day when the unjust transgressor will bite his own hands in agonizing remorse, crying: 'Oh, would that I had adopted a righteous course alongside the Messenger!'",
    core_meaning_bn: "হাত কামড়ে জালিমের চরম পরকালীন অনুশোচনা",
    core_meaning_en: "Somatic agonizing remorse of wrongdoers for abandoning prophetic trajectory",
    meta_bn: "বিলম্বিত অনুশোচনার তীব্র মনস্তাত্ত্বিক যন্ত্রণা",
    meta_en: "Terminal psychological anguish and irrecoverable regret",
    lexicon_modern_notes: "ya'addu 'alā yadayhi: somatic expression of extreme self-recrimination; sabīlan: clear evolutionary trajectory."
  },
  28: {
    modern_translation_bn: "'হায় আমার দুর্ভোগ! আমি যদি অমুক ব্যক্তিকে আমার অন্তরঙ্গ ও আস্থাভাজন বন্ধু (খালীল - Khalīl) হিসেবে গ্রহণ না করতাম!'",
    modern_translation_en: "'Oh, utter woe to me! If only I had never taken so-and-so as an intimate, corrupting companion!'",
    core_meaning_bn: "অসৎ সঙ্গ ও ক্ষতিকর বন্ধু নির্বাচনের তীব্র আক্ষেপ",
    core_meaning_en: "Regret over selecting toxic, corruptive companions",
    meta_bn: "কুসঙ্গের মারাত্মক পরিণতি",
    meta_en: "Sociological peer pressure and destructive companionship",
    lexicon_modern_notes: "khalīlan: an intimate influence shaping worldview and habits."
  },
  29: {
    modern_translation_bn: "'সে-ই তো আমার নিকট সুস্পষ্ট স্মারক উপদেশ (আয-যিকর - Adh-Dhikr) পৌঁছানোর পর তা থেকে আমাকে বিভ্রান্ত ও বিচ্যুত করেছিল; আর শয়তান তো মানবজাতির চরম সংকটকালে বিশ্বাসঘাতক ও পলায়নকারী (খাযূল - Khadhūl)।'",
    modern_translation_en: "'He led me astray from the conscious Reminder after it had reached me; and Satan is ever treacherous, abandoning humankind in ruin.'",
    core_meaning_bn: "স্মারক উপদেশ থেকে বিচ্যুতিকরণ ও শয়তানের বিশ্বাসঘাতকতা",
    core_meaning_en: "Deviation from divine reminder and demonic betrayal of humanity",
    meta_bn: "শয়তানি প্রবঞ্চনার স্বরূপ",
    meta_en: "Psychological betrayal and abandonment by malignant forces",
    lexicon_modern_notes: "aḍallanī: led me into deviation; khadhūlan: treacherous deserter at the moment of crisis."
  },
  30: {
    modern_translation_bn: "এবং রাসূল গভীর বেদনায় বলবেন, 'হে আমার প্রতিপালক! নিশ্চয় আমার স্বজাতি এই কুরআনকে সম্পূর্ণরূপে অবহেলিত, বর্জিত ও নিষ্ক্রিয় (মাহজূর - Mahjūr) করে রেখেছিল।'",
    modern_translation_en: "And the Messenger will proclaim: 'O my Sustainer! Indeed, my people treated this Quran as something completely abandoned and marginalized.'",
    core_meaning_bn: "কুরআন পরিত্যাগ ও অবহেলার বিরুদ্ধে রাসূল (সা.)-এর বৈশ্বিক অভিযোগ",
    core_meaning_en: "Prophetic indictment regarding the abandonment and neglect of the Quran",
    meta_bn: "কুরআনের সাথে সম্পর্কহীনতার বিপজ্জনক পরিণতি",
    meta_en: "Epistemic neglect, social decoupling, and abandonment of the foundational text",
    lexicon_modern_notes: "mahjūran: discarded, decoupled from life, relegated to obsolescence."
  },
  31: {
    modern_translation_bn: "এবং এভাবেই আমি অপরাধী ও চক্রান্তকারীদের মধ্য থেকে প্রতিটি নবীর জন্য শত্রু নির্ধারণ করেছি; আর সঠিক পথপ্রদর্শক (হাদী - Hādī) এবং চূড়ান্ত সাহায্যকারী (নাসীর - Nasīr) হিসেবে তোমার প্রতিপালকই যথেষ্ট।",
    modern_translation_en: "And thus We assigned for every prophet an adversary from among the persistent transgressors; yet sufficient is your Sustainer as a supreme Guide and Deliverer.",
    core_meaning_bn: "সত্যের প্রচারক বনাম অপরাধী চক্র এবং রবের সাহায্য",
    core_meaning_en: "Systemic resistance by criminal elements against prophets; divine sufficiency as guide",
    meta_bn: "ঐতিহাসিক দ্বন্দ্ব ও ঐশী আশ্রয়",
    meta_en: "Sociological conflict between reform and corruption",
    lexicon_modern_notes: "ʿaduwwan: structural adversary; hādiyan: illuminating guide; naṣīran: decisive supporter."
  },
  33: {
    modern_translation_bn: "তারা তোমার সামনে কোনো জটিল সংশয়, আপত্তি বা বিতর্কিত দৃষ্টান্ত (মাসাল - Mathal) উপস্থাপন করে না যার বিপরীতে আমি তোমার কাছে পরম বস্তুনিষ্ঠ সত্য (আল-হাক্ক - Al-Haqq) এবং সর্বোত্তম বোধগম্য ও সুস্পষ্ট ব্যাখ্যা (আহসানা তাফসীর - Ahsana Tafsīr) নিয়ে আসিনি।",
    modern_translation_en: "And they present you with no cynical objection or specious argument except that We supply you with the objective truth and the most lucid, profound explanation.",
    core_meaning_bn: "সকল সন্দেহের বিরুদ্ধে অকাট্য সত্য ও সর্বোত্তম ব্যাখ্যা",
    core_meaning_en: "Countering specious arguments with objective truth and optimal scientific explanation",
    meta_bn: "জ্ঞানতাত্ত্বিক শ্রেষ্ঠত্ব ও যৌক্তিক ব্যাখ্যা",
    meta_en: "Dialectical supremacy and analytical clarity",
    lexicon_modern_notes: "bi-mathalin: specious analogy/cynical argument; bil-haqqi: with irrefutable factual reality; ahsana tafsīran: optimal structural exegesis."
  },
  35: {
    modern_translation_bn: "এবং আমি অবশ্যই মূসাকে বিধিবদ্ধ বিধানগ্রন্থ (আল-কিতাব - Al-Kitāb) প্রদান করেছিলাম এবং তার সাথে তার ভাই হারূনকে একজন দক্ষ সহায়ক ও দায়িত্বশীল সহযোগী (ওয়াযীর - Wazīr) নির্ধারণ করেছিলাম।",
    modern_translation_en: "And We certainly gave Moses the codified Scripture, and We appointed with him his brother Aaron as a supportive assistant.",
    core_meaning_bn: "মূসাকে কিতাব প্রদান এবং হারুনকে সহকারী নিয়োগ",
    core_meaning_en: "Conferment of Scripture on Moses and appointment of Aaron as administrative deputy",
    meta_bn: "সহযোগিতা ও যৌথ নেতৃত্বের দায়িত্ব",
    meta_en: "Institutional delegation and collaborative leadership",
    lexicon_modern_notes: "al-kitāb: codified revealed book; wazīran: ministering assistant who shares the administrative burden."
  },
  36: {
    modern_translation_bn: "অতঃপর আমি নির্দেশ দিয়েছিলাম, 'তোমরা উভয়ে সেই মানবগোষ্ঠীর নিকট গমন কর যারা আমার সুস্পষ্ট নিদর্শনাবলীকে মিথ্যা বলে অস্বীকার করেছে'; অতঃপর আমি তাদেরকে সম্পূর্ণ ধ্বংসযজ্ঞে ধূলিসাৎ ও নিশ্চিহ্ন (ফাদাম্মারনা-হুম তাদমীরা - Fadammarnāhum Tadmīrā) করে দিলাম।",
    modern_translation_en: "Then We commanded: 'Proceed, both of you, to the people who rejected Our empirical signs'; subsequently We annihilated them with utter and comprehensive destruction.",
    core_meaning_bn: "প্রমাণ অস্বীকারকারীদের ধ্বংসের ইতিহাস",
    core_meaning_en: "Delegation to deniers and their subsequent total annihilation",
    meta_bn: "ঐতিহাসিক বিপর্যয় ও অবাধ্যতার পরিণতি",
    meta_en: "Empirical rejection and catastrophic civilizational collapse",
    lexicon_modern_notes: "fadammarnāhum tadmīran: utterly pulverized and leveled them."
  },
  37: {
    modern_translation_bn: "এবং নূহের সম্প্রদায়—যখন তারা বার্তাবাহকদের চরম অস্বীকার করল, তখন আমি তাদেরকে জলমগ্ন করে প্লাবনে নিমজ্জিত (আগরাক্বনাহুম - Aghraqnāhum) করলাম এবং মানবজাতির জন্য তাদেরকে এক শিক্ষণীয় ঐতিহাসিক নিদর্শন (আয়াত - Āyah) করে রাখলাম; আর আমি অত্যাচারী জালিমদের জন্য প্রস্তুত রেখেছি মর্মান্তিক যন্ত্রণাদায়ক শাস্তি।",
    modern_translation_en: "And the people of Noah—when they rejected the messengers, We submerged them in the aqueous deluge and established them as an enduring cautionary sign for humanity; and We have prepared for the systemic wrongdoers a painful retribution.",
    core_meaning_bn: "নূহ (আ.)-এর সম্প্রদায়ের প্লাবনে নিমজ্জন ও শিক্ষণীয় নিদর্শন",
    core_meaning_en: "Hydrodynamic inundation of Noah's rejecting community as historical warning",
    meta_bn: "জলবায়ুগত ধ্বংস ও মানবজাতির শিক্ষা",
    meta_en: "Hydrological disaster, archaeological memory, and moral consequence",
    lexicon_modern_notes: "aghraqnāhum: submerged them in floodwaters; āyatan: empirical cautionary evidence."
  },
  38: {
    modern_translation_bn: "এবং আমি একইভাবে ধ্বংস করেছিলাম 'আদ, সামূদ, গভীর কূপবাসী সম্প্রদায় (আসহাবুর রাস - Ashābur-Rass) এবং তাদের মধ্যবর্তী যুগের অসংখ্য মানবপ্রজন্মকে (কুরূন - Qurūn)।",
    modern_translation_en: "And similarly We decimated 'Aad, Thamud, the people of the Well (Ar-Rass), and numerous generations in between.",
    core_meaning_bn: "আদ, সামুদ ও আসহাবুর রাসের ঐতিহাসিক বিনাশ",
    core_meaning_en: "Historical decimation of 'Aad, Thamud, Ar-Rass, and intermediate civilizations",
    meta_bn: "বিলুপ্ত প্রাচীন সভ্যতার ভৌগোলিক প্রমাণ",
    meta_en: "Archaeological extinction of ancient recalcitrant nations",
    lexicon_modern_notes: "aṣhāba l-rassi: dwellers of the irrigation wells/trenches; qurūnan kathīran: numerous demographic epochs."
  },
  39: {
    modern_translation_bn: "এবং তাদের প্রত্যেকের জন্যই আমি স্পষ্ট যৌক্তিক দৃষ্টান্ত ও সতর্কবাণী (আল-আমছাল - Al-Amthāl) বর্ণনা করেছিলাম; অতঃপর তাদের অবাধ্যতার কারণে তাদের প্রত্যেককেই আমি সম্পূর্ণরূপে চূর্ণবিচূর্ণ ও নিশ্চিহ্ন (তাব্বারনা তাতবীরা - Tabbarnā Tatbīrā) করে দিয়েছি।",
    modern_translation_en: "And for each of them We elucidated analytical paradigms and historical warnings; and each of them We subsequently shattered into total obliteration.",
    core_meaning_bn: "দৃষ্টান্ত প্রদানের মাধ্যমে সতর্কীকরণ এবং অবাধ্যদের চূড়ান্ত বিনাশ",
    core_meaning_en: "Presentation of rational paradigms followed by comprehensive ruin upon persistence in evil",
    meta_bn: "প্রমাণ উপস্থাপনের পর অবধারিত বিচার",
    meta_en: "Didactic warning preceding terminal systemic collapse",
    lexicon_modern_notes: "darabnā lahu l-amthāla: elaborated analytical precedents; tabbarnā tatbīran: shattered them into utter ruin."
  }
};

let updatedCount = 0;
surah.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.core_meaning_bn = u.core_meaning_bn;
    a.core_meaning_en = u.core_meaning_en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!a.metadata) a.metadata = {};
    a.metadata.consistency_4_82 = true;
    updatedCount++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${updatedCount} ayahs in Surah 25 Part 1.`);

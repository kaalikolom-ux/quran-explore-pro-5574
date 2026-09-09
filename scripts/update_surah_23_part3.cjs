const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/23.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  77: {
    modern_translation_bn: "অবশেষে যখন আমি তাদের ওপর উন্মুক্ত করব তীব্র যন্ত্রণাদায়ক শাস্তির একটি প্রবেশদ্বার (বাবান যা আযাবিন শাদীদ - Bāban Dhā 'Adhābin Shadīd), তখনই তারা সেখানে সম্পূর্ণ হতাশ, হতবুদ্ধি ও নিস্তব্ধ (মুবলিসূন - Mublisūn) হয়ে পড়বে।",
    modern_translation_en: "Until when We open against them a gate of intense punitive retribution, immediately they will fall into utter despair and stupefaction therein.",
    core_meaning_bn: "কঠিন শাস্তির মুখোমুখি হয়ে চরম হতাশা",
    core_meaning_en: "Absolute despair at the opening of severe retribution",
    meta_bn: "অমোঘ শাস্তির অকস্মাৎ আঘাত",
    meta_en: "Inevitable onset of punitive judgment",
    lexicon_modern_notes: "fatahnā bāban: opened an entry threshold; mublisūna: utterly confounded, despaired, silenced."
  },
  78: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি তোমাদের জন্য শ্রবণেন্দ্রিয় (আস-সাম'আ - As-Sam'a), দৃষ্টীন্দ্রিয় (আল-আবসার - Al-Absār) এবং উচ্চতর সংবেদনশীল চিন্তাশীল অন্তঃকরণ (আল-আফ'ইদাহ - Al-Af'idah) সৃষ্টি ও বিকশিত করেছেন; অথচ তোমরা খুব সামান্যই কৃতজ্ঞতা (তাশকুরূন - Tashkurūn) ও যথোপযুক্ত মূল্যায়ন প্রদর্শন কর।",
    modern_translation_en: "And it is He who produced for you the faculties of auditory perception, ocular vision, and conscious cognitive intellect; yet seldom do you manifest meaningful gratitude.",
    core_meaning_bn: "শ্রবণ, দর্শন ও বোধশক্তির স্নায়বিক উপহার",
    core_meaning_en: "Neurosensory faculties: audition, vision, and conscious cognition",
    meta_bn: "জৈবিক ইন্দ্রিয় ও জ্ঞানতাত্ত্বিক দায়িত্ব",
    meta_en: "Cognitive apparatus and empirical responsibility",
    lexicon_modern_notes: "ansha-a: produced/developed biologically; al-sam'a: auditory neuro-sensory system; al-abṣāra: optical vision; al-af'idah: affective and cognitive brain faculties; tashkurūna: effectively utilize and appreciate."
  },
  79: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি তোমাদেরকে সমগ্র পৃথিবীতে ছড়িয়ে দিয়েছেন ও বংশবিস্তার (যারা'আকুম - Dhara'akum) করিয়েছেন এবং তাঁরই সমীপে তোমাদেরকে সমবেত ও পুনরুজ্জীবিত (তুহশারূন - Tuhsharūn) করা হবে।",
    modern_translation_en: "And it is He who dispersed and multiplied you across the earth, and unto Him you will ultimately be gathered.",
    core_meaning_bn: "পৃথিবীব্যাপী জনমিতিক বিস্তার ও চূড়ান্ত সমাবেশ",
    core_meaning_en: "Global demographic dispersion and terminal convergence",
    meta_bn: "মানব প্রজাতি ও ভৌগোলিক বিন্যাস",
    meta_en: "Anthropological proliferation and cosmic gathering",
    lexicon_modern_notes: "dhara-akum: dispersed, seeded, and multiplied you; tuhsharūna: assembled for comprehensive audit."
  },
  80: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি জীবন দান করেন ও মৃত্যুর পরিসমাপ্তি ঘটান, এবং রাত ও দিনের মহাজাগতিক আবর্তন ও বৈচিত্র্য (ইখতিলাফুল লাইলি ওয়ান-নাহার - Ikhtilāful-Layli wan-Nahār) তাঁরই বিধানাধীন; তবুও কি তোমরা বিবেক-বুদ্ধি প্রয়োগ (তা'কিলূন - Ta'qilūn) করবে না?",
    modern_translation_en: "And it is He who grants life and causes death, and to Him belongs the diurnal alternation of the night and the day. Will you not, then, exercise your intellect?",
    core_meaning_bn: "জীবন-মৃত্যুর চক্র এবং দিবারাত্রির আবর্তন",
    core_meaning_en: "Biological life-death cycle and planetary diurnal alternation",
    meta_bn: "মহাজাগতিক আবর্তন ও যৌক্তিক চিন্তা",
    meta_en: "Planetary rotation, photoperiodism, and rational contemplation",
    lexicon_modern_notes: "yuhyī wa-yumītu: drives biological genesis and cessation; ikhtilāfu: cyclical alternation resulting from planetary rotation; ta'qilūna: employ rational faculties."
  },
  81: {
    modern_translation_bn: "বরং তারা ঠিক তেমনই অন্ধ দাবি উত্থাপন করল যা তাদের পূর্ববর্তী অতীত জনগোষ্ঠী বলেছিল।",
    modern_translation_en: "Rather, they articulate identical claims to what the ancient generations proclaimed.",
    core_meaning_bn: "অতীতের অন্ধ সংশয়বাদের অন্ধ পুনরাবৃত্তি",
    core_meaning_en: "Repetition of ancestral cognitive biases",
    meta_bn: "পশ্চাদপদ চিন্তাধারার ধারাবাহিকতা",
    meta_en: "Inherited irrational skepticism",
    lexicon_modern_notes: "al-awwalūna: primal ancestors/earlier generations."
  },
  82: {
    modern_translation_bn: "তারা বলল, 'আমরা যখন মরে পচে মাটির ধূলিকণা (তুরাব - Turāb) ও শুষ্ক অস্থিকাঠামোয় (ইজাম - 'Izām) পরিণত হব, তখনও কি আমাদেরকে আসলেই নতুন জীবনে পুনরুত্থিত (মাব'ঊছূন - Mab'ūthūn) করা হবে?'",
    modern_translation_en: "They said, 'When we have decomposed into mineral dust and fossilized bones, are we truly to be reconstituted and resurrected?'",
    core_meaning_bn: "জৈব বিয়োজনের পর পুনরুত্থানে বিস্ময়",
    core_meaning_en: "Skepticism regarding somatic reconstitution after decomposition",
    meta_bn: "খনিজ রূপান্তর ও জীবন সঞ্চার",
    meta_en: "Mineralization vs biological resurrective reassembly",
    lexicon_modern_notes: "turāban: mineral soil/inorganic dust; 'iẓāman: ossified skeletal remains; lamab'ūthūna: definitively resurrected."
  },
  83: {
    modern_translation_bn: "'এ বিষয়ে ইতিপূর্বে আমাদেরকে এবং আমাদের পূর্বপুরুষদেরকেও প্রতিশ্রুতি দেওয়া হয়েছিল; মূলত এগুলো প্রাচীনদের মনগড়া কল্পকাহিনী ও রূপকথা (আসাতিরুল আওয়ালীন - Asātīrul-Awwalīn) ছাড়া আর কিছুই নয়।'",
    modern_translation_en: "'We have certainly been promised this, both we and our forefathers previously; this is nothing but mythological fables of the ancients.'",
    core_meaning_bn: "ঐশী সত্যকে রূপকথা বলে অবমূল্যায়ন",
    core_meaning_en: "Dismissal of resurrection as ancient mythological folklore",
    meta_bn: "যুক্তিহীন অবজ্ঞা ও কুসংস্কারের তকমা",
    meta_en: "Superficial debunking and historical cynicism",
    lexicon_modern_notes: "asāṭīru l-awwalīna: ancient mythologies/unsubstantiated legends."
  },
  84: {
    modern_translation_bn: "তুমি বল, 'সমগ্র পৃথিবী (আল-আরদ - Al-Ard) এবং তার মাঝে বিরাজমান সকল জীব ও জড়বস্তু কার মালিকানাধীন, যদি তোমাদের বাস্তব জ্ঞান (তা'লামূন - Ta'lamūn) থাকে?'",
    modern_translation_en: "Say, 'To whom belongs the earth and whosoever exists therein, if you possess any true knowledge?'",
    core_meaning_bn: "ভূগোল ও পার্থিব জীবমণ্ডলীর পরম মালিকানা",
    core_meaning_en: "Sovereign stewardship of the terrestrial biosphere",
    meta_bn: "পৃথিবীর সৃষ্টিতাত্ত্বিক কর্তৃত্বের প্রশ্ন",
    meta_en: "Ecological and geological domain of creation",
    lexicon_modern_notes: "al-arḍ: terrestrial sphere/planet Earth; ta'lamūna: possess empirical knowledge."
  },
  86: {
    modern_translation_bn: "তুমি জিজ্ঞেস কর, 'সাতটি মহাজাগতিক স্তর ও আসমানের (আস-সামাওয়াতিস সাব' - As-Samāwātis-Sab') প্রতিপালক এবং মহা আরশের (আল-আরশিল আজীম - Al-'Arshil-'Azīm) সর্বময় অধিপতি কে?'",
    modern_translation_en: "Say, 'Who is the Sustainer of the seven celestial realms and the Lord of the Tremendous Cosmic Throne?'",
    core_meaning_bn: "সাত আসমান ও মহা আরশের সার্বভৌম অধিপতি",
    core_meaning_en: "Lordship over the seven cosmic tiers and the Supreme Throne",
    meta_bn: "মহাবিশ্বের স্তরবিন্যাস ও সর্বময় ক্ষমতা",
    meta_en: "Cosmic hierarchy and supreme dominion",
    lexicon_modern_notes: "al-samāwāti l-sab'i: the seven cosmological tiers; al-'arshil-'azīm: the supreme celestial seat of absolute sovereignty."
  },
  90: {
    modern_translation_bn: "বরং আমি তাদের কাছে চূড়ান্ত প্রমাণযোগ্য সত্য (আল-হাক্ক - Al-Haqq) নিয়ে এসেছি, অথচ তারা নিঃসন্দেহে চরম মিথ্যাচারী (কাযিবূন - Kādhibūn)।",
    modern_translation_en: "Rather, We have brought them the objective truth, while they are unequivocally fabricated deniers.",
    core_meaning_bn: "সত্যের দ্ব্যর্থহীন প্রতিষ্ঠা বনাম অসত্যের দাবি",
    core_meaning_en: "Objective truth vs deliberate falsehood",
    meta_bn: "হাক্কের অকাট্যতা",
    meta_en: "Empirical reality and denial",
    lexicon_modern_notes: "bil-haqqi: with definitive objective reality; kādhibūna: deliberate falsifiers."
  },
  92: {
    modern_translation_bn: "তিনি ইন্দ্রিয়াতীত অদৃশ্য জগৎ (আল-গায়ব - Al-Ghayb) এবং দৃশ্যমান প্রত্যক্ষ বাস্তবতা (আশ-শাহাদাহ - Ash-Shahādah)—উভয়েরই পরম জ্ঞানী (আলীম - 'Alīm); অতএব তারা যে সমস্ত অংশীদারিত্ব (শিরক - Shirk) আরোপ করে, তিনি তা থেকে বহু ঊর্ধ্বে ও পবিত্র।",
    modern_translation_en: "He is the Knower of the unobservable quantum and transcendent realm and the observable realm; exalted is He far above whatever partners they associate.",
    core_meaning_bn: "দৃশ্য ও অদৃশ্যের সর্বময় জ্ঞান এবং শিরকমুক্ত মহিমা",
    core_meaning_en: "Omniscience over unseen and observable reality, transcendence over polytheism",
    meta_bn: "অদৃশ্য ও দৃশ্যমান জগতের জ্ঞানতত্ত্ব",
    meta_en: "Epistemic omniscience: unobservable and manifest realms",
    lexicon_modern_notes: "al-ghayb: unobservable/transcendent domain; al-shahādah: manifest/observable physical domain; fat'ālā: transcendentally exalted."
  },
  93: {
    modern_translation_bn: "বল, 'হে আমার প্রতিপালক! তাদেরকে যে সতর্কতামূলক শাস্তির প্রতিশ্রুতি দেওয়া হয়েছে, তুমি যদি আমাকে তা প্রত্যক্ষ করাও—",
    modern_translation_en: "Say, 'My Sustainer, if You should show me that which they are warned with—",
    core_meaning_bn: "ঐশী শাস্তির প্রতিশ্রুতি প্রত্যক্ষের প্রেক্ষাপটে প্রার্থনা",
    core_meaning_en: "Supplication regarding witness of divine retribution",
    meta_bn: "ঐশী হুঁশিয়ারির প্রামাণ্য রূপ",
    meta_en: "Fulfillment of eschatological warning",
    lexicon_modern_notes: "turiyannī: cause me to witness empirically; mā yū'adūna: that which they are threatened with."
  },
  94: {
    modern_translation_bn: "তবে হে আমার প্রতিপালক! তুমি আমাকে এই সীমালঙ্ঘনকারী অত্যাচারী সম্প্রদায়ের (আল-কাওমিজ জালিমীন - Al-Qawmiz-Zālimīn) অন্তর্ভুক্ত করো না।'",
    modern_translation_en: "Then, my Sustainer, do not include me among the unjust, transgressing people.'",
    core_meaning_bn: "জালিমদের সংসর্গ ও পরিণতি থেকে মুক্তির প্রার্থনা",
    core_meaning_en: "Protection from belonging to unjust transgressors",
    meta_bn: "অন্যায়কারীদের থেকে দূরত্ব বজায় রাখার নীতি",
    meta_en: "Preservation from systemic injustice",
    lexicon_modern_notes: "al-qawmiz-zālimīna: the unjust, rights-violating community."
  },
  95: {
    modern_translation_bn: "এবং আমি তাদেরকে যে শাস্তির প্রতিশ্রুতি দিয়েছি তা তোমাকে প্রত্যক্ষ করাতে সম্পূর্ণ ক্ষমতাবান ও সম্যক সামর্থ্যবান (কাদিরূন - Qādirূন)।",
    modern_translation_en: "And indeed, We are fully Capable of making you witness whatever retribution We have promised them.",
    core_meaning_bn: "প্রতিশ্রুত শাস্তি প্রদর্শন করার অবাধ ঐশী ক্ষমতা",
    core_meaning_en: "Absolute power to manifest promised retribution",
    meta_bn: "ঐশী প্রতিশ্রুতি ও পূর্ণ সামর্থ্য",
    meta_en: "Divine omnipotence in executing warnings",
    lexicon_modern_notes: "nuriyaka: empirically display to you; laqādirūna: fully potent and competent."
  },
  96: {
    modern_translation_bn: "মন্দ ও অপকর্মকে (আস-সায়্যিয়াহ - As-Sayyi'ah) প্রতিহত কর সেই আচরণ দ্বারা যা সর্বোত্তম ও গঠনমূলক (আহসান - Ahsan); তারা মনগড়া যা কিছু বর্ণনা করে, সে সম্পর্কে আমি সম্যক পরিজ্ঞাত।",
    modern_translation_en: "Repel evil with that which is inherently constructive and best. We are fully Aware of the fabrications they characterize.",
    core_meaning_bn: "উত্তম ও ইতিবাচক আচরণের মাধ্যমে মন্দের বিনাশ",
    core_meaning_en: "Repelling negativity with superior constructive behavior",
    meta_bn: "উচ্চতর নৈতিক আচরণনীতি ও মনস্তত্ত্ব",
    meta_en: "Optimal psychological conflict resolution",
    lexicon_modern_notes: "idfa': deflect/repel; bi-allatī hiya ahsan: with that method which is superior and constructive; yaṣifūna: describe/fabricate falsely."
  },
  97: {
    modern_translation_bn: "এবং বল, 'হে আমার প্রতিপালক! আমি শয়তানের প্ররোচনা, মনস্তাত্ত্বিক বিশৃঙ্খলা ও কুমন্ত্রণা (হামাযাতুশ শায়াতীন - Hamazātush-Shayātīn) থেকে তোমার নিরাপত্তা ও আশ্রয় চাই—",
    modern_translation_en: "And say, 'My Sustainer, I seek refuge in You from the covert incitements and psychological disruptions of the devils—",
    core_meaning_bn: "শয়তানি কুমন্ত্রণা ও বিভ্রান্তি থেকে সুরক্ষা প্রার্থনা",
    core_meaning_en: "Protection from subconscious demonic impulses",
    meta_bn: "মনস্তাত্ত্বিক স্নায়বিক স্থৈর্য",
    meta_en: "Spiritual and psychological defense mechanisms",
    lexicon_modern_notes: "a'ūdhu: seek sanctuary; hamazāti: covert prompts/subconscious incitements/neurological whispering; al-shayātīn: negative, disruptive forces."
  },
  98: {
    modern_translation_bn: "এবং হে আমার প্রতিপালক! আমি তোমার আশ্রয় চাই যেন তারা আমার সান্নিধ্যে বা চিন্তার বলয়ে উপস্থিতও (ইয়াহদুরূন - Yahdurūn) না হতে পারে।'",
    modern_translation_en: "And I seek refuge in You, my Sustainer, lest they even approach my presence.'",
    core_meaning_bn: "নেতিবাচক প্রভাব ও কুপ্রভাবের সান্নিধ্য রোধ",
    core_meaning_en: "Sanctuary against hostile proximity of harmful forces",
    meta_bn: "মানসিক পবিত্রতা ও সার্বক্ষণিক সুরক্ষা",
    meta_en: "Psychological insulation from corrupting influences",
    lexicon_modern_notes: "an yahdurūni: that they penetrate my mental space or company."
  },
  99: {
    modern_translation_bn: "অবশেষে যখন তাদের কারও কাছে অনিবার্য মৃত্যু (আল-মাউত - Al-Mawt) সমাগত হয়, তখন সে আর্তনাদ করে বলে, 'হে আমার প্রতিপালক! আমাকে আবার পার্থিব জীবনে ফিরিয়ে দাও (ইরজি'ঊন - Irji'ūn)—",
    modern_translation_en: "Until, when biological death arrives at one of them, he pleads desperately, 'My Sustainer, send me back—",
    core_meaning_bn: "মৃত্যুকালে পার্থিব জীবনে প্রত্যাবর্তনের ব্যর্থ আকুতি",
    core_meaning_en: "Desperate terminal plea to reverse death and return to life",
    meta_bn: "জীবনের একমুখী সময়প্রবাহ ও মৃত্যুর অনিবার্যতা",
    meta_en: "Thermodynamic irreversibility of biological mortality",
    lexicon_modern_notes: "jā-a aḥadahumu l-mawtu: biological cessation transpires; irji'ūn: return me (plural of honor/urgency)."
  },
  100: {
    modern_translation_bn: "'যাতে আমি যে সুযোগ ফেলে এসেছি সেখানে গঠনমূলক নেক আমল (আমালান সালিহা - 'Amalan Sālihan) করতে পারি।' কখনোই নয়! এটা কেবল একটি অনুশোচনামূলক কথামালা যা সে বলছে; আর তাদের পশ্চাতে এক দুর্ভেদ্য অন্তর্বর্তীকালীন পর্দা ও মহাজাগতিক পর্যায় (বারযাখ - Barzakh) বিদ্যমান পুনরুত্থান দিবস (ইয়াওমা য়ুব'আছূন - Yawma Yub'athūn) পর্যন্ত।",
    modern_translation_en: "'So that I might execute constructive righteous deeds in that which I left behind.' By no means! It is merely a desperate utterance he speaks; and behind them is an impermeable dimensional barrier (Barzakh) until the Day they are resurrected.",
    core_meaning_bn: "বারযাখের দুর্ভেদ্য বাধা এবং সময়ের একমুখী গতি",
    core_meaning_en: "The impermeable barrier of Barzakh and irreversibility of the worldly test",
    meta_bn: "মৃত্যু-পরবর্তী অন্তর্বর্তী জগত ও মহাজাগতিক পর্যায়",
    meta_en: "Eschatological boundary condition (Barzakh) between death and resurrection",
    lexicon_modern_notes: "kallā: emphatic absolute negation; barzakhun: intermediate dimensional barrier/quarantine phase preventing return; yub'athūna: resurrected from physical decay."
  },
  101: {
    modern_translation_bn: "অতঃপর যখন মহাজাগতিক শিঙ্গায় তীব্র নিনাদে ফুৎকার (নুফিখা ফিস-সূর - Nufikha fis-Sūr) দেওয়া হবে, সেদিন তাদের পরস্পরের মাঝে বংশমর্যাদা ও রক্তের সম্পর্ক (আনসাব - Ansāb) আর কোনো কার্যকর ভূমিকা রাখবে না এবং কেউ কারও খোঁজখবরও নেবে না (লা ইয়াতাসা-আলূন - Lā Yatasā-alūn)।",
    modern_translation_en: "Then, when the cosmic Trumpet is blown, no genealogical lineage will avail among them on that Day, nor will they inquire after one another.",
    core_meaning_bn: "শিঙ্গাধ্বনি এবং রক্তের সম্পর্কের বিলুপ্তি",
    core_meaning_en: "Cosmic blast and nullification of biological pedigree",
    meta_bn: "মহাজাগতিক পুনর্গঠন ও ব্যক্তিগত দায়বদ্ধতা",
    meta_en: "Universal acoustic resonance, dissolution of kinship ties, and radical individuation",
    lexicon_modern_notes: "nufikha fī l-ṣūri: activation of the cosmic sonic singularity/horn; ansāba: genealogies, familial pedigrees, tribal nepotism; lā yatasā'alūna: none can bargain or petition for others."
  },
  102: {
    modern_translation_bn: "অতএব যাদের কর্মের ভারসাম্য ও মূল্যের মানদণ্ড ভারী (সাকুলাত মাওয়াযীনুহ - Thaqulat Mawāzīnuhu) হবে, তারাই হবে পরম সার্থক ও সফলকাম (মুফলিহূন - Muflihūn)।",
    modern_translation_en: "Then those whose metrics of good deeds weigh heavy on the objective scales of justice—it is they who are the truly prosperous.",
    core_meaning_bn: "সৎকর্মের পরিমাপক পাল্লা ভারী হওয়ার পরকালীন সাফল্য",
    core_meaning_en: "Heavy metric weights on cosmic scales as criterion of success",
    meta_bn: "কর্মফলের পরিমাণগত মূল্যায়ন",
    meta_en: "Quantitative and qualitative algorithmic weighting of deeds",
    lexicon_modern_notes: "thaqulat mawāzīnuhu: heavy moral-value mass on the divine metric scale; muflihūna: those who thrive and achieve ultimate salvation."
  },
  104: {
    modern_translation_bn: "অগ্নিশিখা তাদের মুখমণ্ডলকে সরাসরি তীব্র উত্তাপে দগ্ধ ও ঝলসে (তালফাহু - Talfahu) দেবে, আর তারা সেখানে বিকৃত ও কুঞ্চিত মুখাবয়ববিশিষ্ট (কালিহূন - Kālihūn) অবস্থায় অবস্থান করবে।",
    modern_translation_en: "The fire will severely sear their countenances, and therein they will remain with disfigured, agonized grimaces.",
    core_meaning_bn: "আগুনে মুখমণ্ডল দগ্ধ হওয়া ও শারীরিক বিকৃতি",
    core_meaning_en: "Intense thermal scorching and facial disfigurement",
    meta_bn: "তাপীয় শক্তির তীব্র প্রভাব ও অবক্ষয়",
    meta_en: "Thermal destruction and severe trauma",
    lexicon_modern_notes: "talfahu: blast with intense thermal radiation/sear; kālihūna: facial contracture/exposed teeth due to skin burning."
  },
  105: {
    modern_translation_bn: "(তখন বলা হবে) 'আমার নিদর্শনাবলী ও আয়াতসমূহ কি তোমাদের কাছে নিয়মিতভাবে তিলাওয়াত ও উপস্থাপন করা হয়নি? কিন্তু তোমরাই তো তাকে অবিরত অস্বীকার ও মিথ্যা প্রতিপন্ন করতে!'",
    modern_translation_en: "[It will be said], 'Were not My verses systematically presented to you, yet you persistently treated them as fabrications?'",
    core_meaning_bn: "প্রমাণ পাওয়ার পরও সত্যকে মিথ্যারোপ করার কৈফিয়ত",
    core_meaning_en: "Indictment for denying rationally presented revelations",
    meta_bn: "প্রমাণ উপস্থাপনের পর বিচার",
    meta_en: "Epistemic accountability after systematic warning",
    lexicon_modern_notes: "tutlā: conveyed systematically; tukadhibūna: chronically dismissed and denied."
  },
  106: {
    modern_translation_bn: "তারা আর্তনাদ করে বলবে, 'হে আমাদের প্রতিপালক! আমাদের অবাধ্যতা ও মন্দ স্বভাবের দুর্ভাগ্য (শিকওয়াতুনা - Shiqwatunā) আমাদের ওপর প্রাধান্য বিস্তার করেছিল এবং আমরা ছিলাম এক বিভ্রান্ত পথভ্রষ্ট সম্প্রদায় (দাল্লীন - Dāllīn)।'",
    modern_translation_en: "They will plead, 'Our Sustainer, our innate wretchedness and unrestrained impulses overcame us, and we were indeed a misdirected, straying people.'",
    core_meaning_bn: "কুপ্রবৃত্তি ও দুর্ভাগ্যের কাছে আত্মসমর্পণের স্বীকারোক্তি",
    core_meaning_en: "Confession of subjugation to wretched passions and misguidance",
    meta_bn: "মনস্তাত্ত্বিক দুর্বলতার স্বীকৃতি",
    meta_en: "Psychological breakdown and late self-indictment",
    lexicon_modern_notes: "ghalabat: overwhelmed/dominated; shiqwatunā: our self-inflicted misery and wretched nature; dāllīna: deviating from coherent truth."
  },
  107: {
    modern_translation_bn: "'হে আমাদের প্রতিপালক! আমাদেরকে এই নরকযন্ত্রণা থেকে নিষ্ক্রান্ত কর; এরপরও যদি আমরা পুনরায় অবাধ্যতায় লিপ্ত হই, তবে আমরা নিশ্চিতভাবেই চরম জালিম ও অপরাধী সাব্যস্ত হব।'",
    modern_translation_en: "'Our Sustainer, extract us from this torment; then if we ever regress to defiance, we shall indeed be confirmed transgressors.'",
    core_meaning_bn: "শাস্তি থেকে মুক্তির আকুল আর্তি ও শর্তহীন দায় স্বীকার",
    core_meaning_en: "Plea for extraction and pledge of culpability upon relapse",
    meta_bn: "দেরিতে অনুশোচনা ও নিরুপায় প্রতিজ্ঞা",
    meta_en: "Belated repentance and conditional pledge",
    lexicon_modern_notes: "akhrijnā: extract/liberate us; in 'udnā: if we ever revert; zālimūna: absolute wrongdoers."
  },
  109: {
    modern_translation_bn: "'নিশ্চয় আমার বান্দাদের মধ্যে এমন একটি দল ছিল যারা প্রার্থনা করত: হে আমাদের প্রতিপালক! আমরা সুদৃঢ় বিশ্বাস ও আনুগত্য (আমান্না - Āmannā) এনেছি, অতএব তুমি আমাদের ক্ষমা কর এবং আমাদের প্রতি করুণা ও দয়া কর, কারণ তুমিই তো সর্বশ্রেষ্ঠ দাতা ও অনুগ্রহকারী (খায়রুর রাহিমীন - Khayrur-Rāhimīn)।'",
    modern_translation_en: "'Indeed, there was a faction among My servants who used to supplicate: Our Sustainer, we have attained conscious conviction, so forgive us and have mercy upon us, for You are the Best of all who show mercy.'",
    core_meaning_bn: "বিনম্র বান্দাদের ইমান ও করুণার প্রার্থনা",
    core_meaning_en: "Supplication of conscious believers for pardon and divine mercy",
    meta_bn: "আন্তরিক আনুগত্য ও ক্ষমার দাবি",
    meta_en: "Humble faith and reliance on supreme mercy",
    lexicon_modern_notes: "farīqun: dedicated subgroup/cadre; āmannā: embraced rational and heartfelt faith; khayrur-rāhimīna: supreme source of regenerative mercy."
  },
  110: {
    modern_translation_bn: "'কিন্তু তোমরা তাদেরকে উপহাস ও বিদ্রূপের পাত্র (সিখরিয়্যান - Sikhriyyan) বানিয়ে রেখেছিলে; এমনকি সেই অহমিকা তোমাদেরকে আমার স্মারক সত্য ও প্রজ্ঞা (যিকরী - Dhikrī) ভুলিয়ে দিয়েছিল, আর তোমরা তাদের নিয়ে ঠাট্টা-তামাশায় হাসাহাসি (তাদহাকূন - Tadhakūn) করতে।'",
    modern_translation_en: "'Yet you treated them with scornful mockery until that obsession caused you to neglect My reminder, and you were constantly laughing at them in derision.'",
    core_meaning_bn: "বিশ্বাসী বান্দাদের নিয়ে ব্যঙ্গবিদ্রূপের কুফল",
    core_meaning_en: "Mockery of believers inducing amnesia of divine truth",
    meta_bn: "সামাজিক তাচ্ছিল্য ও নৈতিক অবক্ষয়",
    meta_en: "Social cynicism, derision, and spiritual blindness",
    lexicon_modern_notes: "sikhriyyan: object of systemic derision; ansawkum dhikrī: blinded you to My cognitive reminder; tadhakūna: mockingly laugh."
  },
  111: {
    modern_translation_bn: "'নিশ্চয় আজ আমি তাদের দৃঢ় সংকল্প ও ধৈর্যশীল অবিচলতার (সবর - Sabr) প্রতিদান হিসেবে ভূষিত করেছি যে, তারাই হলো চূড়ান্ত বিজয়ী ও সফলকাম (ফা'ইযূন - Fā'izūn)।'",
    modern_translation_en: "'Indeed, I have rewarded them today for their steadfast resilience, so that it is they who are the ultimate triumphs and achievers.'",
    core_meaning_bn: "ধৈর্য ও সহিষ্ণুতার চূড়ান্ত বিজয়",
    core_meaning_en: "Ultimate victory as the reward of steadfast endurance",
    meta_bn: "সংগ্রামের পর চরম সাফল্য",
    meta_en: "Endurance-based triumphal vindication",
    lexicon_modern_notes: "bimā ṣabarū: due to their persistent perseverance under trials; al-fā'izūna: ultimate attainers of salvation and victory."
  },
  113: {
    modern_translation_bn: "তারা উত্তর দেবে, 'আমরা পার্থিব জীবনে অবস্থান করেছিলাম মাত্র একটি দিন অথবা একটি দিনেরও সামান্য ভগ্নাংশ; অতএব তুমি সময় গণনাকারী বিশেষজ্ঞদের (আল-আদ্দীন - Al-'Āddīn) জিজ্ঞেস কর।'",
    modern_translation_en: "They will reply, 'We remained only for a single day or a fraction of a day; so question the precise enumerators of time.'",
    core_meaning_bn: "পার্থিব জীবনের চরম আপেক্ষিক স্বল্পতা",
    core_meaning_en: "Radical relativity of perceived terrestrial lifespan",
    meta_bn: "সময়ের আপেক্ষিকতা ও জীবনকাল",
    meta_en: "Temporal relativity and post-mortal perception",
    lexicon_modern_notes: "labithnā: we endured/remained; yawman aw ba'da yawmin: day or fraction of a diurnal cycle; al-'āddīna: those who accurately calibrate time metrics."
  },
  114: {
    modern_translation_bn: "তিনি বলবেন, 'তোমরা সেখানে সামান্য কালই অবস্থান করেছিলে, যদি তোমরা তখন তার আপেক্ষিক স্বল্পতার বাস্তবতা বুঝতে ও জানতে (তা'লামূন - Ta'lamūn)!'",
    modern_translation_en: "He will say, 'You stayed but an exceedingly brief duration, if only you had possessed the depth of knowledge to realize it!'",
    core_meaning_bn: "পার্থিব অস্তিত্বের ক্ষণস্থায়িত্বের বাস্তবতা",
    core_meaning_en: "Epistemic confirmation of earthly life's fleeting brevity",
    meta_bn: "পার্থিব আয়ুর তুচ্ছতা",
    meta_en: "Ephemeral nature of biological temporal span",
    lexicon_modern_notes: "illā qalīlan: only an infinitesimal fraction; law annakum kuntum ta'lamūna: if only you grasped the comparative physics of time."
  },
  115: {
    modern_translation_bn: "তোমরা কি ভেবে নিয়েছিলে যে আমি তোমাদেরকে কোনো উদ্দেশ্যহীন অযথা খেয়ালখুশিমতো অনর্থক (আবাছান - 'Abathan) সৃষ্টি করেছি এবং তোমাদেরকে আমার দিকে ফিরিয়ে আনা হবে না (লা তুরজা'ঊন - Lā Turja'ūn)?'",
    modern_translation_en: "Did you then suppose that We created you purposelessly without cosmic design, and that unto Us you would not be returned for reckoning?'",
    core_meaning_bn: "মহাজাগতিক উদ্দেশ্যপূর্ণ সৃষ্টি ও জবাবদিহিতা",
    core_meaning_en: "Purposeful creation vs teleological absurdity",
    meta_bn: "সৃষ্টির পরম লক্ষ্য ও মহাজাগতিক ন্যায়বিচার",
    meta_en: "Teleology of human consciousness and moral accountability",
    lexicon_modern_notes: "'abathan: in vain, without purpose or causal teleology; lā turja'ūna: will not be recalled for comprehensive audit."
  },
  118: {
    modern_translation_bn: "এবং তুমি প্রার্থনা কর, 'হে আমার প্রতিপালক! তুমি ক্ষমা ও সংশোধন প্রদান কর এবং বিকাশমূলক করুণা (রাহমাহ - Rahmah) বর্ষণ কর, কারণ তুমিই তো সর্বশ্রেষ্ঠ দয়া ও অনুগ্রহকারী (খায়রুর রাহিমীন - Khayrur-Rāhimīn)।'",
    modern_translation_en: "And say, 'My Sustainer, grant forgiveness and bestow regenerative mercy, for You are the Absolute Best of all who grant mercy.'",
    core_meaning_bn: "ক্ষমা ও করুণার পরম প্রার্থনা",
    core_meaning_en: "Supplication for divine forgiveness and supreme mercy",
    meta_bn: "রবের দয়ার আশ্রয়",
    meta_en: "Ultimate refuge in sovereign restorative mercy",
    lexicon_modern_notes: "ighfir: cover flaws and protect from corruption; irham: bestow developmental mercy; khayrur-rāhimīna: supreme font of universal beneficence."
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
console.log(`Successfully updated ${updatedCount} ayahs in Surah 23 Part 3.`);

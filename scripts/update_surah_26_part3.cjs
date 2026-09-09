const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/26.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  78: {
    modern_translation_bn: "যিনি আমাকে জৈবিকভাবে সৃষ্টি করেছেন এবং তিনিই আমাকে সঠিক পথ ও জীবনবিধান প্রদর্শন (ইয়াহদীন - Yahdīn) করেন;",
    modern_translation_en: "He who originated me biologically, and it is He who systematically guides me;",
    core_meaning_bn: "স্রষ্টার জৈবিক সৃষ্টি ও জীবনপথ প্রদর্শন",
    core_meaning_en: "Biological creation and continuous systematic guidance",
    meta_bn: "সৃষ্টির উদ্দেশ্য ও ঐশী পথপ্রদর্শন",
    meta_en: "Ontological origin and directional guidance",
    lexicon_modern_notes: "khalaqanī: synthesized my biological existence; yahdīni: continuously steers my cognitive trajectory."
  },
  79: {
    modern_translation_bn: "এবং তিনিই সেই সত্তা যিনি আমাকে পুষ্টিকর খাদ্য আহার করান এবং জীবন রক্ষাকারী পানীয় দ্বারা হাইড্রেটেড রাখেন (য়াসক্বীন - Yasqīn);",
    modern_translation_en: "And it is He who nourishes me with sustenance and provides me with vital hydration;",
    core_meaning_bn: "পুষ্টি ও পানীয়ের সংস্থান",
    core_meaning_en: "Metabolic nutrition and cellular hydration",
    meta_bn: "জৈবিক টিকে থাকার উপাদান",
    meta_en: "Biological sustenance and physiological hydration",
    lexicon_modern_notes: "yut'imunī: supplies metabolic nutrients; yasqīni: hydrates and replenishes fluids."
  },
  80: {
    modern_translation_bn: "এবং আমি যখন অসুস্থ বা রোগাক্রান্ত (মারিদতু - Maridtu) হই, তখন তিনিই আমাকে সুস্থতা ও রোগমুক্তি (ইয়াশফীন - Yashfīn) দান করেন;",
    modern_translation_en: "And whenever I become afflicted with pathology or illness, it is He who restores me to health and homeostasis;",
    core_meaning_bn: "অসুস্থতায় রোগমুক্তি ও জৈবিক আরোগ্য দান",
    core_meaning_en: "Pathological recovery, healing, and physiological homeostasis",
    meta_bn: "রোগ প্রতিরোধ ও আরোগ্যবিজ্ঞান",
    meta_en: "Immunological defense, cellular repair, and divine healing",
    lexicon_modern_notes: "maridtu: succumb to biological pathology/entropy; yashfīni: initiates immunological healing and restorative equilibrium."
  },
  81: {
    modern_translation_bn: "এবং যিনি আমার জৈবিক জীবনের পরিসমাপ্তি ও মৃত্যু ঘটাবেন, অতঃপর পুনরায় আমাকে নতুন জীবনে পুনরুজ্জীবিত (য়্যুহয়ীন - Yuhyīn) করবেন;",
    modern_translation_en: "And who will cause my biological cessation and mortality, then resurrect and reanimate me to conscious life;",
    core_meaning_bn: "মৃত্যু এবং পুনরুত্থান",
    core_meaning_en: "Biological mortality followed by somatic resurrection",
    meta_bn: "জীবন-মৃত্যুর চক্র ও পুনর্জীবন",
    meta_en: "Thermodynamic cessation and reconstructive resurrection",
    lexicon_modern_notes: "yumītunī: terminates physiological functions; yuhyīni: reconstitutes somatic and conscious life."
  },
  82: {
    modern_translation_bn: "এবং যাঁর নিকট আমি ঐকান্তিক আশা পোষণ করি যে তিনি চূড়ান্ত প্রতিফল দিবসে (ইয়াওমুদ্দীন - Yawmud-Dīn) আমার সমস্ত অনিচ্ছাকৃত বিচ্যুতি ক্ষমা ও মার্জনা করবেন।",
    modern_translation_en: "And who I earnestly yearn will absolve my lapses and errors on the Day of Comprehensive Accounting.",
    core_meaning_bn: "বিচার দিবসে ভুলের ক্ষমার ঐকান্তিক আশা",
    core_meaning_en: "Earnest hope for divine absolution on the Day of Cosmic Audit",
    meta_bn: "পরকালীন জবাবদিহিতা ও ক্ষমা",
    meta_en: "Moral accountability, humility, and restorative pardon",
    lexicon_modern_notes: "atma'u: harbor fervent cognitive hope; yawmi l-dīni: Day of systemic judgment and accounting."
  },
  83: {
    modern_translation_bn: "'হে আমার প্রতিপালক! আমাকে প্রজ্ঞা, গভীর দূরদর্শিতা ও বিচারিক জ্ঞান (হুকম - Hukm) দান কর এবং আমাকে গঠনমূলক সৎকর্মশীলদের (আস-সালিহীন - As-Sālihīn) অন্তর্ভুক্ত কর;'",
    modern_translation_en: "'My Sustainer! Grant me analytical wisdom and sound judgment, and unite me with the constructively righteous;'",
    core_meaning_bn: "প্রজ্ঞা লাভ ও সৎকর্মশীলদের সাথে অন্তর্ভুক্তির প্রার্থনা",
    core_meaning_en: "Supplication for analytical wisdom, discernment, and communion with the righteous",
    meta_bn: "জ্ঞানের গভীরতা ও উন্নত সঙ্গ",
    meta_en: "Intellectual maturity, judicial discernment, and virtuous fraternity",
    lexicon_modern_notes: "hukman: wisdom, discernment, and sound intellectual judgment; al-sālihīna: those who build and preserve systemic goodness."
  },
  84: {
    modern_translation_bn: "'এবং পরবর্তী অনাগত প্রজন্মের মাঝে আমার জন্য এক চিরভাস্বর সত্যের সুখ্যাতি ও সম্মানজনক উত্তরাধিকার (লিসানা সিদক্বিন ফিল আখিরীন - Lisāna Sidqin fil-Ākhirīn) নির্ধারণ কর;'",
    modern_translation_en: "'And establish for me an enduring legacy of truth and noble reputation among future generations;'",
    core_meaning_bn: "ভবিষ্যৎ প্রজন্মের কাছে সত্যের সম্মানজনক উত্তরাধিকারের আবেদন",
    core_meaning_en: "Prayer for an enduring legacy of truth across historical generations",
    meta_bn: "ঐতিহাসিক প্রভাব ও অনুপ্রেরণা",
    meta_en: "Intergenerational transmission of truth and moral legacy",
    lexicon_modern_notes: "lisāna sidqin: voice/legacy of authentic veracity and honor; al-ākhirīna: future civilizations."
  },
  86: {
    modern_translation_bn: "'এবং আমার পিতাকে ক্ষমা ও সংশোধনের সুযোগ দাও, নিশ্চয় তিনি পথভ্রষ্ট ও সত্যবিচ্যুতদের (আদ-দাল্লীন - Ad-Dāllīn) অন্তর্ভুক্ত ছিলেন;'",
    modern_translation_en: "'And grant forgiveness and correction unto my father; indeed, he has been among those deviated from the path;'",
    core_meaning_bn: "পথভ্রষ্ট পিতার জন্য ক্ষমার আর্তি",
    core_meaning_en: "Filial supplication for forgiveness and rehabilitation of a misguided parent",
    meta_bn: "পারিবারিক মমতা ও হেদায়াতের আকুতি",
    meta_en: "Filial compassion and moral concern for family",
    lexicon_modern_notes: "ighfir: shield from punitive ruin; al-dāllīna: those swerving off the optimal trajectory."
  },
  87: {
    modern_translation_bn: "'এবং যেদিন সকল সৃষ্টিকে পুনরায় পুনরুত্থিত (য়্যুব'আছূন - Yub'athūn) করা হবে, সেদিন আমাকে লাঞ্ছিত ও অপমানিত করো না—'",
    modern_translation_en: "'And do not disgrace or humiliate me on the Day when all beings are resurrected—'",
    core_meaning_bn: "পুনরুত্থান দিবসে লাঞ্ছনা থেকে সুরক্ষার প্রার্থনা",
    core_meaning_en: "Plea for preservation of dignity and protection against eschatological disgrace",
    meta_bn: "চূড়ান্ত বিচারের দিনের আত্মসম্মান",
    meta_en: "Eschatological honor, preservation from shame, and public accountability",
    lexicon_modern_notes: "lā tukhzinī: do not subject me to public disgrace/exposure; yub'athūna: resurrected from death."
  },
  88: {
    modern_translation_bn: "'যেদিন কোনো পার্থিব সম্পদ (মাল - Māl) কিংবা সন্তান-সন্ততি (বানূন - Banūn) মানুষের সামান্যতম কোনো উপকারে আসবে না—'",
    modern_translation_en: "'The Day when neither accumulated material wealth nor progeny will avail anyone—'",
    core_meaning_bn: "পার্থিব সম্পদ ও বংশমর্যাদার পরকালীন নিষ্ফলতা",
    core_meaning_en: "Nullification of wealth, demographic power, and genetic nepotism",
    meta_bn: "বস্তুগত শক্তির অসারতা",
    meta_en: "Inutility of capital assets and lineage in the ultimate audit",
    lexicon_modern_notes: "māl: accumulated capital assets; banūna: familial progeny/demographic muscle."
  },
  92: {
    modern_translation_bn: "এবং বিভ্রান্ত পথভ্রষ্টদেরকে জিজ্ঞেস করা হবে, 'তোমরা যাদের উপাসনা ও দাসত্ব করতে, তারা আজ কোথায়—'",
    modern_translation_en: "And it will be demanded of the misguided: 'Where are those false idols that you used to worship—'",
    core_meaning_bn: "মিথ্যা উপাস্যদের অনুপস্থিতি নিয়ে অপরাধীদের জেরা",
    core_meaning_en: "Eschatological cross-examination exposing the absence of worshipped false deities",
    meta_bn: "মিথ্যার অলীকতা উন্মোচন",
    meta_en: "Judicial interrogation exposing systemic delusion",
    lexicon_modern_notes: "ayna mā kuntum ta'budūna: where are the objects of your lifelong devotional energy."
  },
  95: {
    modern_translation_bn: "'এবং ইবলিসের সমস্ত বিদ্রোহী অনুসারী ও বিভ্রান্তিকর বাহিনীকেও (জুনূদু ইবলীস - Junūdu Iblīs)।'",
    modern_translation_en: "'And all the rebellious forces and ideological cadres of Iblis combined.'",
    core_meaning_bn: "ইবলিসের সৈন্যবাহিনীর সম্মিলিত নরকবাস",
    core_meaning_en: "Total containment and damnation of demonic cadres and malignant forces",
    meta_bn: "শয়তানি শক্তির সম্মিলিত পরাজয়",
    meta_en: "Systemic collapse of corrupting networks",
    lexicon_modern_notes: "junūdu iblīsa: the coordinated ideological and functional legions of demonic corruption."
  },
  96: {
    modern_translation_bn: "সেখানে তারা পরস্পরের সাথে চরম বিবাদে লিপ্ত হয়ে একে অপরকে দোষারোপ করে বলবে—",
    modern_translation_en: "They will bitterly dispute with one another therein, exclaiming—",
    core_meaning_bn: "জাহান্নামে পরস্পরকে দোষারোপ ও অন্তহীন বিতর্ক",
    core_meaning_en: "Bitter recrimination and interpersonal blame among the damned",
    meta_bn: "চরম ব্যর্থতায় পারস্পরিক সংঘাত",
    meta_en: "Psychological breakdown and mutual recrimination in hell",
    lexicon_modern_notes: "yakhtasimūna: engaging in contentious recriminations and blame-shifting."
  },
  98: {
    modern_translation_bn: "'যখন আমরা তোমাদেরকে সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) সাথে সমকক্ষ ও সমান (নুসাউউীকুম - Nusawwīkum) জ্ঞান করতাম!'",
    modern_translation_en: "'When we equated you as equal partners alongside the Sustainer of all conscious realms!'",
    core_meaning_bn: "সৃষ্ট বস্তুকে স্রষ্টার সমকক্ষ ভাবার মারাত্মক ভুলের স্বীকারোক্তি",
    core_meaning_en: "Confession of the fatal category error: equating finite creation with the Infinite Sustainer",
    meta_bn: "শিরকের যৌক্তিক অবক্ষয়",
    meta_en: "Ontological fallacy of polytheism: false equivalences with the Absolute",
    lexicon_modern_notes: "nusawwīkum: equating finite entities with the sovereign cosmic Creator."
  },
  99: {
    modern_translation_bn: "'এবং চরম অপরাধী ও নীতিভ্রষ্ট কুচক্রীরা (আল-মুজরিমূন - Al-Mujrimūn) ছাড়া অন্য কেউই আমাদেরকে এভাবে বিভ্রান্ত ও বিপথগামী করেনি।'",
    modern_translation_en: "'And none led us astray except the corrupt, entrenched criminals.'",
    core_meaning_bn: "প্রভাবশালী অপরাধী গোষ্ঠীর কারণে বিপথগামিতার দেরিতে উপলব্ধি",
    core_meaning_en: "Belated recognition of sociological grooming by systemic criminal leaders",
    meta_bn: "নেতৃত্বের অন্ধ অনুসরণের ধ্বংসাত্মক পরিণতি",
    meta_en: "Exploitation of masses by corrupt elites and blind followership",
    lexicon_modern_notes: "al-mujrimūna: chronic systemic offenders and sociopathic misleaders."
  },
  100: {
    modern_translation_bn: "'কাজেই আজ আমাদের জন্য কোনো সুপারিশকারী বা ত্রাণকর্তা (শাফি'ঈন - Shāfi'īn) নেই—'",
    modern_translation_en: "'So now we possess no intercessors or advocates to plead our cause—'",
    core_meaning_bn: "চূড়ান্ত বিচারে মধ্যস্থতাকারী ও সুপারিশকারীর অভাব",
    core_meaning_en: "Absolute absence of intercessory leverage or partisan rescue",
    meta_bn: "ব্যক্তিগত জবাবদিহিতা ও নিঃসঙ্গতা",
    meta_en: "Radical individual accountability and lack of judicial bail",
    lexicon_modern_notes: "shāfi'īna: intercessory advocates or partisan protectors."
  },
  101: {
    modern_translation_bn: "'এবং কোনো দরদী আন্তরিক অন্তরঙ্গ বন্ধুও (সাদিক্বিন হামীম - Sadīqin Hamīm) অবশিষ্ট নেই।'",
    modern_translation_en: "'Nor a single loyal, devoted and intimate friend!'",
    core_meaning_bn: "পরম সংকটে অন্তরঙ্গ বন্ধুর শূন্যতা",
    core_meaning_en: "Total alienation and absence of compassionate allies",
    meta_bn: "অপরাধীদের পারস্পরিক বিচ্ছিন্নতা",
    meta_en: "Dissolution of opportunistic superficial alliances",
    lexicon_modern_notes: "sadīqin hamīmin: deeply devoted, emotionally bonded companion."
  },
  102: {
    modern_translation_bn: "'হায়! যদি আমাদের জন্য পার্থিব জীবনে পুনরায় একবার ফিরে যাওয়ার কোনো সুযোগ হতো, তবে আমরা অবশ্যই একনিষ্ঠ সচেতন বিশ্বাসীদের (আল-মু'মিনীন - Al-Mu'minīn) অন্তর্ভুক্ত হয়ে যেতাম!'",
    modern_translation_en: "'If only there were for us a single return to worldly life, so that we might become among the truly conscious believers!'",
    core_meaning_bn: "পার্থিব জীবনে ফিরে বিশ্বাসী হওয়ার নিষ্ফল আকুতি",
    core_meaning_en: "Desperate retroactive yearning to reincarnate into the testing ground",
    meta_bn: "সময়ের একমুখী প্রবাহ ও অনুশোচনা",
    meta_en: "Irreversibility of the space-time arrow and futile remorse",
    lexicon_modern_notes: "karratan: another iteration/return cycle; mina l-mu'minīna: of those with firm conviction."
  },
  103: {
    modern_translation_bn: "নিশ্চয় এতে রয়েছে এক সুস্পষ্ট প্রামাণ্য নিদর্শন (আয়াত - Āyah); কিন্তু তাদের অধিকাংশ মানুষই সত্যে বিশ্বাসী (মু'মিনীন - Mu'minīn) ছিল না।",
    modern_translation_en: "Indeed, in that narrative is a profound evidentiary sign; yet most of them were not inclined to believe.",
    core_meaning_bn: "ঐতিহাসিক সতর্কবার্তা ও অধিকাংশের অবিচল অস্বীকৃতি",
    core_meaning_en: "Persistent denial despite profound historical cautionary evidence",
    meta_bn: "ঐতিহাসিক প্রমাণ ও মানবীয় অন্ধত্ব",
    meta_en: "Cognitive resistance to historical parables",
    lexicon_modern_notes: "la-āyatan: an objective evidentiary paradigm."
  },
  104: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও মহাশক্তিধর (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Almighty, the Bestower of restorative mercy.",
    core_meaning_bn: "পরাক্রম ও করুণার ঐশী সমাহার",
    core_meaning_en: "The Almighty paired with boundless restorative mercy",
    meta_bn: "ঐশী সার্বভৌমত্ব ও কৃপা",
    meta_en: "Supreme justice and compassionate restoration",
    lexicon_modern_notes: "al-'azīz: invincible sovereign; al-rahīm: continuously merciful."
  },
  105: {
    modern_translation_bn: "নূহের সম্প্রদায়ও প্রেরিত বার্তাবাহকদেরকে (আল-মুরসালীন - Al-Mursalīn) মিথ্যা মনে করে প্রত্যাখ্যান করেছিল—",
    modern_translation_en: "The people of Noah also rejected the emissary messengers as fabricators—",
    core_meaning_bn: "নূহের জাতির পক্ষ থেকে রিসালাত অস্বীকার",
    core_meaning_en: "Systemic rejection of prophetic envoys by Noah's civilization",
    meta_bn: "সত্যের বার্তা প্রত্যাখ্যানের ইতিহাস",
    meta_en: "Rejection of evolutionary moral guidance",
    lexicon_modern_notes: "kadhabat: chronically denied and labeled as false."
  },
  107: {
    modern_translation_bn: "'নিশ্চয় আমি তোমাদের নিকট প্রেরিত এক পরম বিশ্বস্ত ও সত্যাশ্রয়ী বার্তাবাহক (রাসূলুন আমীন - Rasūlun Amīn);'",
    modern_translation_en: "'Indeed, I am unto you a thoroughly trustworthy and dependable emissary;'",
    core_meaning_bn: "বার্তাবাহকের চারিত্রিক সততা ও বিশ্বস্ততা",
    core_meaning_en: "Pristine integrity and ethical reliability of the prophetic messenger",
    meta_bn: "বিশ্বস্ততার চারিত্রিক ভিত্তি",
    meta_en: "Ethical credibility and institutional trust",
    lexicon_modern_notes: "rasūlun amīnun: an impeccably trustworthy envoy."
  },
  109: {
    modern_translation_bn: "'এবং আমি এই প্রচারের জন্য তোমাদের কাছে কোনো পারিশ্রমিক বা বৈষয়িক প্রতিদান (আজর - Ajr) চাই না; আমার প্রতিদান তো কেবল সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) দায়িত্বে নির্ধারিত।'",
    modern_translation_en: "'And I demand of you no material wage for it; my compensation rests solely upon the Sustainer of all conscious realms.'",
    core_meaning_bn: "নিঃস্বার্থ সত্য প্রচার ও রবের কাছে প্রতিদানের নিশ্চয়তা",
    core_meaning_en: "Absolute financial selflessness and reliance on divine recompense",
    meta_bn: "অর্থনৈতিক স্বার্থহীনতা ও আদর্শের বিশুদ্ধতা",
    meta_en: "Altruism and independence from commercial or social leverage",
    lexicon_modern_notes: "ajrin: monetary remuneration; 'alā rabbi l-'ālamīna: guaranteed exclusively by the cosmic Sustainer."
  },
  111: {
    modern_translation_bn: "তারা তাচ্ছিল্যভরে বলল, 'আমরা কি তোমার প্রতি বিশ্বাস আনব, অথচ তোমার অনুসরণ করছে সমাজের সবচেয়ে নিম্নশ্রেণির খেটেখাওয়া প্রান্তিক মানুষরা (আল-আরযালূন - Al-Ardhalūn)?'",
    modern_translation_en: "They sneered, 'Shall we place faith in you while the socially marginalized and destitute are the ones who follow you?'",
    core_meaning_bn: "শ্রেণিভেদ ও প্রান্তিক মানুষদের প্রতি অভিজাতদের তাচ্ছিল্য",
    core_meaning_en: "Elitist class contempt: dismissing egalitarian truth due to the marginalization of its early adherents",
    meta_bn: "সামাজিক বৈষম্য ও শ্রেণিস্বার্থের অহমিকা",
    meta_en: "Classism, social stratification, and aristocratic prejudice against the poor",
    lexicon_modern_notes: "al-ardhalūna: the disenfranchised, economically humble working class."
  },
  112: {
    modern_translation_bn: "নূহ উত্তর দিল, 'তারা তাদের অতীতে জীবিকার জন্য কী করত সে বিষয়ে অনুসন্ধান করা আমার দায়িত্ব নয়;",
    modern_translation_en: "Noah replied, 'And what empirical knowledge is it of mine regarding what socioeconomic occupations they used to perform?'",
    core_meaning_bn: "মানুষের অতীত ও পেশাগত কাজের শ্রেণিভেদ বিচার অপ্রয়োজনীয়",
    core_meaning_en: "Rejection of occupational pedigree and past socioeconomic stigma",
    meta_bn: "মানুষের মূল্য ও চারিত্রিক সাম্য",
    meta_en: "Equality of human worth regardless of vocational background",
    lexicon_modern_notes: "wamā 'ilmī: it is neither my concern nor relevant criteria."
  },
  113: {
    modern_translation_bn: "'তাদের কৃতকর্মের চূড়ান্ত হিসাব তো কেবল আমার প্রতিপালকের বিচারিক এখতিয়ারাধীন—যদি তোমরা বাস্তব জ্ঞান ও বোধশক্তি (তাশ'উরূন - Tash'urūn) প্রয়োগ করতে!'",
    modern_translation_en: "'Their ultimate accounting rests solely with my Sustainer, if you could only perceive with deeper consciousness!'",
    core_meaning_bn: "হিসাব নেওয়ার একক এখতিয়ার কেবল আল্লাহর",
    core_meaning_en: "Exclusivity of divine judgment over human souls",
    meta_bn: "আল্লাহর বিচার বনাম মানুষের সংকীর্ণতা",
    meta_en: "Divine omniscience and limits of human judgment",
    lexicon_modern_notes: "hisābuhum: their comprehensive audit; law tash'urūna: if you possessed perceptive discernment."
  },
  114: {
    modern_translation_bn: "'এবং আমার এই দায়িত্ব নয় যে আমি সচেতন বিশ্বাসীদেরকে (আল-মু'মিনীন - Al-Mu'minīn) আমার বলয় থেকে তাড়িয়ে দেব;'",
    modern_translation_en: "'And I will never drive away the conscious believers from my presence;'",
    core_meaning_bn: "বিশ্বাসীদের তাড়িয়ে দেওয়ার অভিজাত দাবি দৃঢ়ভাবে প্রত্যাখ্যান",
    core_meaning_en: "Uncompromising protection of humble believers against elitist exclusion",
    meta_bn: "সামাজিক সাম্য ও বিশ্বাসীদের ঐক্য",
    meta_en: "Inclusivity, egalitarian solidarity, and protection of the vulnerable",
    lexicon_modern_notes: "mā anā bitāridi: I am neither permitted nor willing to expel."
  },
  115: {
    modern_translation_bn: "'আমি তো কেবল এক দ্ব্যর্থহীন সুস্পষ্ট বৈজ্ঞানিক ও নৈতিক সতর্ককারী (নাযীরুম মুবীন - Nadhīrun Mubīn)।'",
    modern_translation_en: "'I am nothing but a lucid, perspicuous warner.'",
    core_meaning_bn: "স্পষ্ট সতর্ককারী হিসেবে নবীর মৌলিক ভূমিকা",
    core_meaning_en: "Lucid warning without coercive or elitist compromise",
    meta_bn: "নবুওয়াতের স্বচ্ছ দায়িত্ব",
    meta_en: "Mission of transparent moral deterrence",
    lexicon_modern_notes: "nadhīrun mubīnun: unambiguous empirical warner."
  },
  116: {
    modern_translation_bn: "তারা হুমকি দিল, 'হে নূহ! তুমি যদি তোমার এই প্রচার থেকে বিরত না হও, তবে তুমি নিশ্চিতভাবেই প্রস্তরাঘাতে নিহতদের (আল-মারজূমীন - Al-Marjūmīn) অন্তর্ভুক্ত হবে!'",
    modern_translation_en: "They threatened, 'If you do not desist, O Noah, you will assuredly be among those executed by stoning!'",
    core_meaning_bn: "নূহ (আ.)-কে প্রস্তরাঘাতে হত্যার চরম হুমকি",
    core_meaning_en: "Lethal threat of public lapidation against prophetic reform",
    meta_bn: "যুক্তিহীনতার মুখে সহিংসতার হুমকি",
    meta_en: "Authoritarian intolerance and violent suppression of reform",
    lexicon_modern_notes: "al-marjūmīna: executed through public stone-throwing/lapidation."
  },
  117: {
    modern_translation_bn: "নূহ প্রার্থনা করল, 'হে আমার প্রতিপালক! নিশ্চয় আমার স্বজাতি আমাকে মিথ্যাবাদী বলে সম্পূর্ণ প্রত্যাখ্যান (কাযযাবূন - Kadhabūn) করেছে;'",
    modern_translation_en: "Noah supplicated, 'My Sustainer! Indeed, my people have completely rejected me as a fabricator;'",
    core_meaning_bn: "জাতির চরম অস্বীকৃতি নিয়ে রবের কাছে নূহের নালিশ",
    core_meaning_en: "Formal report of civilizational recalcitrance and rejection to the Creator",
    meta_bn: "চরম অসহায়ত্বে ঐশী আশ্রয়",
    meta_en: "Exhaustion of human persuasion and recourse to divine intervention",
    lexicon_modern_notes: "kadhabūni: chronically treated me as a liar."
  },
  118: {
    modern_translation_bn: "'অতএব তুমি আমার ও তাদের মাঝে এক চূড়ান্ত সুস্পষ্ট ফয়সালা (ফাতহা - Fathā) করে দাও, এবং আমাকে ও আমার সাথে থাকা বিশ্বাসীদেরকে সম্পূর্ণরূপে উদ্ধার ও রক্ষা কর (নাজ্জিনী - Najjinī)।'",
    modern_translation_en: "'So render between me and them a decisive judgment, and deliver me and whichever conscious believers are with me.'",
    core_meaning_bn: "চূড়ান্ত বিচারিক ফয়সালা ও বিশ্বাসীদের সুরক্ষার প্রার্থনা",
    core_meaning_en: "Plea for decisive judicial separation and salvation of the faithful collective",
    meta_bn: "ন্যায়বিচারের চূড়ান্ত সিদ্ধান্ত",
    meta_en: "Judicial rupture, decisive verdict, and preservation of the righteous",
    lexicon_modern_notes: "iftaḥ: judge decisively/open a terminal rupture; najjinī: extract and preserve."
  },
  119: {
    modern_translation_bn: "অতঃপর আমি তাকে এবং তার সাথে যারা ছিল তাদের সকলকে পূর্ণ ভারবাহী ও প্রজাতিতে সুসংরক্ষিত জলযানে (আল-ফুলকিল মাশহূন - Al-Fulkil-Mashhūn) সুরক্ষিতভাবে উদ্ধার করলাম।",
    modern_translation_en: "Thereupon We delivered him and all those with him in the fully laden, species-stocked vessel.",
    core_meaning_bn: "বোঝাই নৌযানে নূহ ও প্রাণীকূলের অলৌকিক সংরক্ষণ",
    core_meaning_en: "Naval preservation of human vanguard and biodiversity in the fully stocked Ark",
    meta_bn: "জলযান প্রযুক্তি ও জীববৈচিত্র্য সংরক্ষণ",
    meta_en: "Hydrodynamic engineering, maritime safety, and species conservation",
    lexicon_modern_notes: "al-fulki l-mashhūni: the heavily freighted, fully provisioned and populated ark."
  },
  120: {
    modern_translation_bn: "অতঃপর তার পরবর্তীতে অবশিষ্ট অবাধ্য সকলকে আমি প্লাবনের মহাজলে নিমজ্জিত করে সম্পূর্ণ ধ্বংস (আগরাক্বনা - Aghraqnā) করলাম।",
    modern_translation_en: "Subsequently, We drowned and submerged all the recalcitrant remnants in the deluge.",
    core_meaning_bn: "অবাধ্য বাকি সকলের মহাপ্লাবনে সলিলসমাধি",
    core_meaning_en: "Hydrodynamic annihilation of all persistent rejectors in the deluge",
    meta_bn: "জলবায়ুগত বিপর্যয় ও বিচার",
    meta_en: "Catastrophic flood dynamics and demographic extinction",
    lexicon_modern_notes: "aghraqnā l-bāqīna: catastrophically drowned the remaining population."
  },
  121: {
    modern_translation_bn: "নিশ্চয় এতে রয়েছে এক প্রামাণ্য মহানিদর্শন (আয়াত - Āyah); কিন্তু তাদের অধিকাংশ মানুষই সত্যে বিশ্বাসী (মু'মিনীন - Mu'minīn) ছিল না।",
    modern_translation_en: "Indeed, in that catastrophe is a monumental evidentiary sign; yet most of them were not believers.",
    core_meaning_bn: "প্লাবনের ধ্বংসাবশেষে বিশ্বমানবতার জন্য শিক্ষা",
    core_meaning_en: "Empirical geological and archaeological sign unheeded by the majority",
    meta_bn: "প্রাকৃতিক বিপর্যয় ও ঐতিহাসিক সত্য",
    meta_en: "Geological memory and epistemic skepticism",
    lexicon_modern_notes: "la-āyatan: an empirical monument of historical consequence."
  },
  122: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও মহাশক্তিধর (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Almighty, the Bestower of restorative mercy.",
    core_meaning_bn: "রবের অপার শক্তি ও অফুরন্ত দয়া",
    core_meaning_en: "Supreme sovereign power unified with profound restorative mercy",
    meta_bn: "মহাজাগতিক ন্যায় ও দয়া",
    meta_en: "Universal justice and cosmic mercy",
    lexicon_modern_notes: "al-'azīz: invincible sovereign; al-rahīm: restorative font of mercy."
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
console.log(`Successfully updated ${updatedCount} ayahs in Surah 26 Part 3.`);

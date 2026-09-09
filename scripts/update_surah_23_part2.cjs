const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/23.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  42: {
    modern_translation_bn: "অতঃপর তাদের পরবর্তীতে আমি অন্যান্য প্রজন্ম ও মানবগোষ্ঠী (কুরূন - Qurūn) উদ্ভাবন ও বিকশিত (আনশানা - Ansha'nā) করলাম।",
    modern_translation_en: "Then We originated and developed after them other generations and civilizations.",
    core_meaning_bn: "পরবর্তী প্রজন্মের ধারাবাহিক বিকাশ",
    core_meaning_en: "Succession of generations and civilizations",
    meta_bn: "মানব ইতিহাসের পর্যায়ক্রমিক উত্থান",
    meta_en: "Successive historical evolution",
    lexicon_modern_notes: "anshanā: originated/developed biologically and culturally; qurūnan: generations/epochs/civilizations."
  },
  43: {
    modern_translation_bn: "কোনো জাতি বা সম্প্রদায় (উম্মাতিন - Ummatin) তার নির্ধারিত প্রাকৃতিক ও ঐতিহাসিক মেয়াদকালকে (আজাল - Ajal) অতিক্রম বা ত্বরান্বিত করতে পারে না, আর বিলম্বিতও (ইয়াস্তাখিরূন - Yasta'khirūn) করতে পারে না।",
    modern_translation_en: "No community can accelerate its determined ecological and historical lifespan, nor can they defer it.",
    core_meaning_bn: "জাতিসমূহের নির্ধারিত ঐতিহাসিক আয়ুষ্কাল",
    core_meaning_en: "Fixed historical and demographic lifespans",
    meta_bn: "সামাজিক-ঐতিহাসিক নিয়মতান্ত্রিক পতন",
    meta_en: "Socio-historical deterministic lifespans",
    lexicon_modern_notes: "ajalahā: appointed lifespan/temporal threshold; yastakhirūna: delay/postpone."
  },
  44: {
    modern_translation_bn: "অতঃপর আমি একের পর এক অবিচ্ছিন্ন ধারায় (তাতরা - Tatrā) আমার বার্তাবাহকদের প্রেরণ করলাম; যখনই কোনো সম্প্রদায়ের কাছে তার বার্তাবাহক এসেছে, তারা তাকে মিথ্যা প্রতিপন্ন করেছে; ফলে আমি তাদের একের পর অন্যকে ধ্বংসের অনুগামী করেছি এবং তাদেরকে কেবল লোককথার ইতিহাসে (আহাদীস - Ahādītha) পরিণত করেছি; অতএব সত্যপ্রত্যাখ্যানকারী সম্প্রদায়ের জন্য দূরত্ব ও চূড়ান্ত বিলুপ্তি (বু'দান - Bu'dan)!",
    modern_translation_en: "Then We sent Our messengers in unbroken succession. Whenever its messenger came to a nation, they rejected him; so We caused them to follow one another in destruction and made them mere cautionary tales in history. So away with a people who do not attain conviction!",
    core_meaning_bn: "বার্তাবাহকদের ধারাবাহিক আগমন ও অবাধ্য জাতির ঐতিহাসিক পতন",
    core_meaning_en: "Succession of messengers and historical demise",
    meta_bn: "ঐতিহাসিক বার্তা ও সভ্যতার সতর্কবার্তা",
    meta_en: "Historical precedents and civilizational collapse",
    lexicon_modern_notes: "tatrā: uninterrupted succession/series; ahādītha: legendary narratives/tales of the past; bu'dan: alienation/destruction."
  },
  45: {
    modern_translation_bn: "অতঃপর আমি মূসা ও তার ভাই হারূনকে আমার সুস্পষ্ট নিদর্শনাবলী (আয়াত - Āyāt) এবং প্রকাশ্য প্রামাণিক কর্তৃত্ব (সুলতানিন মুবীন - Sultānin Mubīn) সহ প্রেরণ করলাম—",
    modern_translation_en: "Then We sent Moses and his brother Aaron with Our evidentiary signs and manifest authoritative proof—",
    core_meaning_bn: "মুসা ও হারুন (আ.)-এর সুস্পষ্ট প্রমাণসহ প্রেরণ",
    core_meaning_en: "Commission of Moses and Aaron with evidentiary proof",
    meta_bn: "প্রামাণিক কর্তৃত্ব ও সত্যের বার্তা",
    meta_en: "Authoritative signs and mission",
    lexicon_modern_notes: "bi-āyātinā: with Our empirical signs/evidence; sulṭānin mubīnin: clear decisive authority/intellectual proof."
  },
  46: {
    modern_translation_bn: "ফেরাউন এবং তার শাসকগোষ্ঠীর (মালা-ইহি - Mala'ihi) নিকট; কিন্তু তারা আত্মম্ভরিতা ও অহংকার (ইসতাকবারূ - Istakbarū) প্রদর্শন করল, আর তারা ছিল উদ্ধত ও স্বেচ্ছাচারী (আ'লীন - 'Ālīn) সম্প্রদায়।",
    modern_translation_en: "To Pharaoh and his ruling establishment, but they displayed arrogant defiance and were an overbearing, domineering people.",
    core_meaning_bn: "ফেরাউন ও তার পারিষদের দাম্ভিক অস্বীকৃতি",
    core_meaning_en: "Pharaonic elitism and authoritarian defiance",
    meta_bn: "স্বৈরাচারী ক্ষমতার অহমিকা",
    meta_en: "Oligarchical tyranny and pride",
    lexicon_modern_notes: "mala-ihi: council of elites/cabinet; istakbarū: exhibited arrogance; 'ālīna: oppressive/tyrannical."
  },
  47: {
    modern_translation_bn: "তারা বলল, 'আমরা কি আমাদেরই মতো দু'জন রক্তমাংসের মানুষের (বাশারায়ন - Basharayni) প্রতি আস্থা রাখব, অথচ তাদের জাতি আমাদের অধীন দাসত্বে (আবিদূন - 'Ābidūn) আবদ্ধ?'",
    modern_translation_en: "They said, 'Shall we place faith in two mortal humans like ourselves, while their people are subjugated to us in servitude?'",
    core_meaning_bn: "শ্রেণিভেদ ও সামাজিক অধীনতার অহমিকা",
    core_meaning_en: "Class arrogance and institutionalized enslavement",
    meta_bn: "দাসত্বভিত্তিক ক্ষমতার ঔদ্ধত্য",
    meta_en: "Sociopolitical bias and prejudice",
    lexicon_modern_notes: "basharayni: two mortal humans; 'ābidūna: enslaved/subservient laborers."
  },
  48: {
    modern_translation_bn: "ফলে তারা তাদেরকে মিথ্যাচারী বলল এবং তারা চূড়ান্ত ধ্বংসপ্রাপ্তদের (মুহলাকীন - Muhlakīn) অন্তর্ভুক্ত হলো।",
    modern_translation_en: "So they rejected them both as liars, and consequently became among those completely destroyed.",
    core_meaning_bn: "অস্বীকৃতির অনিবার্য পরিণতি হিসেবে ধ্বংস",
    core_meaning_en: "Inevitable annihilation following denial",
    meta_bn: "সভ্যতার অবলুপ্তি",
    meta_en: "Civilizational demise",
    lexicon_modern_notes: "muhlakīna: those brought to extinction/destruction."
  },
  49: {
    modern_translation_bn: "এবং আমি অবশ্যই মূসাকে বিধিবদ্ধ বিধানগ্রন্থ (আল-কিতাব - Al-Kitāb) প্রদান করেছিলাম যাতে তারা সঠিক পথনির্দেশ (য়্যাহহ্তাদূন - Yahtadūn) লাভ করতে পারে।",
    modern_translation_en: "And We certainly gave Moses the codified Scripture that they might be oriented toward righteous guidance.",
    core_meaning_bn: "মূসাকে হেদায়েতের জন্য ঐশী কিতাব প্রদান",
    core_meaning_en: "Gift of the Scripture for normative guidance",
    meta_bn: "আইন ও পথের দিকদর্শন",
    meta_en: "Codified law and directional guidance",
    lexicon_modern_notes: "al-kitāb: codified revealed book; yahtadūna: be correctly guided/oriented."
  },
  50: {
    modern_translation_bn: "এবং আমি মরিয়মের পুত্র এবং তার মাতাকে এক অলৌকিক নিদর্শন (আয়াত - Āyah) নির্ধারণ করলাম এবং তাদের উভয়কে এক সুউচ্চ নিরাপদ উর্বর মালভূমি (রাবওয়াহ - Rabwah), যা সুদৃঢ় স্থায়িত্বসম্পন্ন বাসস্থান (কারার - Qarār) ও প্রবাহমান স্বচ্ছ পানির উৎস (মা'ঈন - Ma'īn) বিশিষ্ট স্থানে আশ্রয় দিলাম।",
    modern_translation_en: "And We designated the son of Mary and his mother as an evidentiary sign, and sheltered them both upon an elevated plateau endowed with secure settlement and flowing freshwater springs.",
    core_meaning_bn: "মারইয়াম ও ঈসা (আ.)-এর নিদর্শন ও প্রাকৃতিক আশ্রয়",
    core_meaning_en: "Sign of Mary and Jesus, and sheltered plateau sanctuary",
    meta_bn: "নিরাপদ আবাস ও পানিসম্পদের ভৌগোলিক সুরক্ষা",
    meta_en: "Geographical refuge and freshwater hydrology",
    lexicon_modern_notes: "rabwatin: elevated hill/plateau; dhāti qarārin: characterized by stability and habitability; ma'īnin: perennial flowing freshwater spring."
  },
  51: {
    modern_translation_bn: "হে বার্তাবাহকগণ! বিশুদ্ধ, স্বাস্থ্যকর ও কল্যাণকর বস্তু (তাইয়িবাত - Tayyibāt) থেকে আহার গ্রহণ কর এবং গঠনমূলক সৎকর্ম (আমালান সালিহান - 'Amalan Sālihan) সম্পাদন কর; তোমরা যা কর সে সম্পর্কে আমি নিশ্চয় সর্বজ্ঞ (আলীম - 'Alīm)।",
    modern_translation_en: "O messengers, consume from the wholesome, pure provisions and execute constructive righteous deeds. Indeed, I am fully Aware of all that you do.",
    core_meaning_bn: "বিশুদ্ধ খাদ্য গ্রহণ ও গঠনমূলক কর্মকাণ্ডের নির্দেশ",
    core_meaning_en: "Wholesome consumption and constructive righteousness",
    meta_bn: "শারীরিক সুস্থতা ও আধ্যাত্মিক কর্মক্ষমতা",
    meta_en: "Biological sustenance and ethical productivity",
    lexicon_modern_notes: "tayyibāt: pure, wholesome, untainted provisions; 'amalān ṣāliḥan: constructive and systemic righteous work."
  },
  52: {
    modern_translation_bn: "এবং নিশ্চয় তোমাদের এই মানব-ঐক্যের সম্প্রদায় (উম্মাতুকুম - Ummatukum) তো মূলত এক অভিন্ন জাতিসত্তা (উম্মাতান ওয়াহিদা - Ummatan Wāhidah), আর আমিই তোমাদের প্রতিপালক ও বিকাশকারী (রব্ব - Rabb); অতএব আমাকেই সচেতনভাবে সমীহ কর (ইত্তাকূন - Ittaqūn)।",
    modern_translation_en: "And indeed, this community of yours is a single unified community, and I am your Sustainer and Nourisher, so remain consciously mindful of Me.",
    core_meaning_bn: "বিশ্বমানবতার মূল একত্ব ও এক রবের অভিভাবকত্ব",
    core_meaning_en: "Universal human unity under one Sustainer",
    meta_bn: "ঐক্যের বন্ধন ও তাওহীদি চেতনা",
    meta_en: "Universal brotherhood and divine consciousness",
    lexicon_modern_notes: "ummatan wāḥidatan: single coherent community/species; ittaqūni: maintain conscious reverence of Me."
  },
  53: {
    modern_translation_bn: "কিন্তু তারা তাদের সমন্বিত জীবনবিধানকে পরস্পরের মধ্যে খণ্ড-বিখণ্ড করে বিভিন্ন সম্প্রদায়ে (যবুর - Zubur) বিভক্ত করে ফেলল; প্রতিটি উপদল (হিযব - Hizb) তাদের নিজেদের সংকীর্ণ মতবাদ নিয়েই উল্লসিত।",
    modern_translation_en: "Yet they fragmented their unified cause among themselves into sectarian factions; each partisan faction rejoicing in what biased doctrines they hold.",
    core_meaning_bn: "ধর্মীয় বিভাজন ও দলীয় সংকীর্ণতার মানসিকতা",
    core_meaning_en: "Sectarian fragmentation and dogmatic self-satisfaction",
    meta_bn: "মতাদর্শিক বিভক্তি ও দলের গোঁড়ামি",
    meta_en: "Ideological tribalism and sectarianism",
    lexicon_modern_notes: "zuburan: fragmented scriptures/divided sects; hizbin: political or sectarian faction; farihūna: rejoicing in narrow bias."
  },
  54: {
    modern_translation_bn: "অতএব তাদেরকে কিছু সময়ের জন্য তাদের মোহগ্রস্ত বিভ্রান্তির সমুদ্রে (গামরাহ - Ghamrah) নিমজ্জিত অবস্থায় ছেড়ে দাও।",
    modern_translation_en: "So leave them immersed in their cognitive delusion until an appointed time.",
    core_meaning_bn: "মোহগ্রস্ত জাতিকে সাময়িক অবকাশ প্রদান",
    core_meaning_en: "Temporary respite for deluded factions",
    meta_bn: "মনস্তাত্ত্বিক বিভ্রান্তির ঘূর্ণাবর্ত",
    meta_en: "Cognitive delusion and temporal reprieve",
    lexicon_modern_notes: "ghamratihim: their intellectual abyss/delusive confusion; hattā hīnin: until an appointed term."
  },
  55: {
    modern_translation_bn: "তারা কি মনে করে যে, আমি তাদেরকে যে সম্পদ (মাল - Māl) ও সন্তান-সন্ততি (বানীন - Banīn) দিয়ে সমৃদ্ধি বজায় রেখেছি—",
    modern_translation_en: "Do they reckon that the material wealth and progeny wherewith We reinforce them—",
    core_meaning_bn: "পার্থিব প্রাচুর্য সম্পর্কে ভ্রান্ত ধারণা",
    core_meaning_en: "Fallacy of material wealth and lineage as ultimate success",
    meta_bn: "বস্তুগত সমৃদ্ধির পরীক্ষা",
    meta_en: "Material prosperity as testing ground",
    lexicon_modern_notes: "numidduhum: We supply/extend to them; mālin: financial assets; banīna: progeny/demographic strength."
  },
  56: {
    modern_translation_bn: "তা দিয়ে আমি তাদের জন্য চূড়ান্ত কল্যাণকে ত্বরান্বিত করছি? বস্তুত তারা এই মহাজাগতিক পরীক্ষার বাস্তবতা উপলব্ধি (ইয়াশ'উরূন - Yash'urūn) করতে পারে না।",
    modern_translation_en: "Is because We are hastening for them ultimate benefits? Rather, they lack empirical and conscious perception.",
    core_meaning_bn: "পার্থিব প্রাচুর্য পরীক্ষার বিষয়, সার্বিক সাফল্য নয়",
    core_meaning_en: "Superficial prosperity vs true cosmic discernment",
    meta_bn: "আত্মিক অসচেতনতা ও মোহের উন্মোচন",
    meta_en: "Lack of deep sensory and intellectual awareness",
    lexicon_modern_notes: "nusāri'u: We expedite; lā yash'urūna: they do not perceive/sense deeply."
  },
  57: {
    modern_translation_bn: "নিশ্চয় যারা তাদের প্রতিপালকের প্রতি গভীর সম্ভ্রম ও শ্রদ্ধাপূর্ণ অনুকম্পায় (খাশয়াহ - Khashyah) সতর্ক ও ভীত-সন্ত্রস্ত (মুশফিকূন - Mushfiqūn);",
    modern_translation_en: "Indeed, those who, out of reverent awe of their Sustainer, are perpetually cautious and conscientious;",
    core_meaning_bn: "রবের প্রতি শ্রদ্ধাপূর্ণ সতর্কতা ও বিনম্রতা",
    core_meaning_en: "Reverent awe and conscientious vigilance",
    meta_bn: "আধ্যাত্মিক জবাবদিহিতা ও বিনয়",
    meta_en: "Moral accountability and spiritual reverence",
    lexicon_modern_notes: "khashyati: reverential awe based on knowledge; mushfiqūna: anxiously compassionate/cautiously vigilant."
  },
  58: {
    modern_translation_bn: "এবং যারা তাদের প্রতিপালকের মহাজাগতিক ও প্রত্যাদেশমূলক নিদর্শনাবলীতে (আয়াত - Āyāt) সুদৃঢ় বিশ্বাস ও আস্থা (য়ু'মিনূন - Yu'minūn) রাখে;",
    modern_translation_en: "And those who hold firm conviction in the cosmic and revealed signs of their Sustainer;",
    core_meaning_bn: "ঐশী নিদর্শনে দৃঢ় বিশ্বাস",
    core_meaning_en: "Firm conviction in divine signs",
    meta_bn: "প্রাকৃতিক ও বৈজ্ঞানিক নিদর্শনের প্রতি আস্থা",
    meta_en: "Faith grounded in cosmic revelations",
    lexicon_modern_notes: "bi-āyāti: in the evidentiary signs/verses; yu'minūna: establish rational and steadfast trust."
  },
  59: {
    modern_translation_bn: "এবং যারা তাদের প্রতিপালকের সাথে কাউকে কোনো প্রকার অংশীদার (শিরক - Shirk) সাব্যস্ত করে না;",
    modern_translation_en: "And those who do not associate any partner or false authority with their Sustainer;",
    core_meaning_bn: "পরম একত্ববাদ ও শিরকমুক্ত জীবন",
    core_meaning_en: "Pure monotheism and rejection of polytheism",
    meta_bn: "তাওহীদের সার্বিক বাস্তবায়ন",
    meta_en: "Uncompromising monotheistic integrity",
    lexicon_modern_notes: "lā yushrikūna: they attribute no associates/co-equals in sovereignty."
  },
  60: {
    modern_translation_bn: "এবং যারা যা দান করার তা দান করে এই অবস্থায় যে তাদের অন্তরসমূহ বিনম্র ভয়ে স্পন্দিত ও শঙ্কিত (ওয়াজিলাহ - Wajilah), কারণ তারা সুনিশ্চিতভাবে তাদের প্রতিপালকের সান্নিধ্যে প্রত্যাবর্তনশীল (রাজি'ঊন - Rāji'ūn);",
    modern_translation_en: "And those who dispense what they give while their hearts tremble with reverent humility, knowing that unto their Sustainer they will inevitably return;",
    core_meaning_bn: "নিখাদ দান ও অন্তরের বিনম্র জবাবদিহিতা",
    core_meaning_en: "Altruistic giving coupled with humble accountability",
    meta_bn: "আখিরাতের বিশ্বাসজাত অহংকারহীন দান",
    meta_en: "Selfless philanthropy and eschatological vigilance",
    lexicon_modern_notes: "yu'tūna mā ātaw: give what they give; qulūbuhum wajilatun: hearts trembling with awe and humility; rāji'ūna: returning for accounting."
  },
  61: {
    modern_translation_bn: "তারাই সার্বিক কল্যাণ ও গঠনমূলক কাজে গতিময় প্রতিযোগিতা (য়ুসারী'ঊন - Yusāri'ūn) করে এবং তারাই তাতে অগ্রবর্তী ও শীর্ষে অবস্থানকারী (সাবিকূন - Sābiqūn)।",
    modern_translation_en: "It is they who race vigorously toward all noble deeds, and it is they who surpass others therein.",
    core_meaning_bn: "সৎকর্মের প্রতিযোগিতায় অগ্রগামী ব্যক্তিত্ব",
    core_meaning_en: "Vigorous striving and precedence in virtue",
    meta_bn: "কল্যাণের পথে গতিশীলতা",
    meta_en: "Proactive social and moral excellence",
    lexicon_modern_notes: "yusāri'ūna: hasten eagerly; sābiqūna: frontrunners/precedents in goodness."
  },
  62: {
    modern_translation_bn: "আর আমি কোনো আত্মাকেই (নাফস - Nafs) তার প্রাকৃতিক ও জৈবিক ধারণক্ষমতার (উস'আহা - Wus'ahā) অতিরিক্ত দায়িত্বের ভার অর্পণ করি না; এবং আমার নিকট রয়েছে এক প্রামাণ্য নথি ও সংরক্ষিত মহাবিশ্বরেকর্ড (কিতাব - Kitāb) যা সত্য ও ন্যায়সঙ্গতভাবে সাক্ষ্য দেয় (য়ানতিকু বিল-হাক্ক - Yantiqu bil-Haqq), এবং তাদের প্রতি কোনো জুলুম বা অবিচার করা হবে না।",
    modern_translation_en: "And We do not burden any soul beyond its intrinsic capacity, and with Us is an immutable record that articulates with absolute truth; and they will not be wronged in the least.",
    core_meaning_bn: "ক্ষমতানুযায়ী দায়িত্ব অর্পণ ও অভ্রান্ত বিচারিক রেকর্ড",
    core_meaning_en: "Capacity-matched responsibility and objective cosmic ledger",
    meta_bn: "সৃষ্টির ধারণক্ষমতা ও ন্যায়বিচারের পরম সাম্য",
    meta_en: "Psychological capacity and objective justice",
    lexicon_modern_notes: "wus'ahā: its functional capacity/endurance; yanṭiqu bil-ḥaqqi: speaks objectively with truth; lā yuẓlamūna: not subjected to injustice or data distortion."
  },
  63: {
    modern_translation_bn: "বরং তাদের চিত্তসমূহ এই পরম সত্যের ব্যাপারে গভীর বিভ্রান্তির ঘনঘটায় (গামরাহ - Ghamrah) আচ্ছন্ন; তাছাড়া এর বাইরেও তাদের বহু নিকৃষ্ট কর্ম রয়েছে, যা তারা ক্রমাগত সম্পাদন করে যাচ্ছে।",
    modern_translation_en: "Rather, their cognitive hearts are in an abyss of ignorance regarding this; and besides that, they have persistent foul deeds that they continue to execute.",
    core_meaning_bn: "অবিশ্বাসীদের চেতনাগত বিভ্রান্তি ও অপকর্ম",
    core_meaning_en: "Cognitive blindness and perpetual misconduct",
    meta_bn: "মানসিক অন্ধত্ব ও পাপের পুনরাবৃত্তি",
    meta_en: "Moral apathy and cognitive darkness",
    lexicon_modern_notes: "ghamratin: delusive submergence/cognitive haze; 'āmilūna: habitual practitioners."
  },
  65: {
    modern_translation_bn: "(তখন বলা হবে) 'আজ আর্তনাদ ও চিৎকার (তায'আরূ - Tajarū) করো না; নিশ্চয় আমার পক্ষ থেকে তোমাদেরকে কোনো সাহায্য বা নিষ্কৃতি দেওয়া হবে না।'",
    modern_translation_en: "[It will be said], 'Do not cry out in panic today; indeed, against Our decree you will receive no deliverance.'",
    core_meaning_bn: "চূড়ান্ত বিচারের মুহূর্তে আর্তনাদের নিষ্ফলতা",
    core_meaning_en: "Futility of belated supplication under divine decree",
    meta_bn: "ন্যায়ের অমোঘ রায়",
    meta_en: "Irrevocable judgment and absence of bail",
    lexicon_modern_notes: "lā tajarū: do not wail/bellow in distress; lā tunṣarūna: you shall not be defended or delivered."
  },
  66: {
    modern_translation_bn: "অবশ্যই আমার নিদর্শনাবলী (আয়াত - Āyāt) তোমাদের কাছে আবৃত্তি ও উপস্থাপন করা হতো, অথচ তোমরা তোমাদের গোড়ালির ওপর ভর দিয়ে পশ্চাদপসরণ ও পলায়ন (তানকিছূন - Tankisūn) করতে—",
    modern_translation_en: "My verses were indeed systematically recited to you, but you used to turn back on your heels in retreat—",
    core_meaning_bn: "ঐশী সত্য উপস্থাপনকালে অহংকারবশত পলায়ন",
    core_meaning_en: "Regressive evasion from revealed truth",
    meta_bn: "সত্যের মুখোমুখি হওয়ার অনীহা",
    meta_en: "Psychological evasion and moral regression",
    lexicon_modern_notes: "tutlā: recited/presented logically; tankiṣūna: retreating backwards/reversing course."
  },
  67: {
    modern_translation_bn: "তার প্রতি আত্মম্ভরিতা ও অহংকার (মুসতাকবিরীন - Mustakbirīn) পোষণ করে রাতের আড্ডায় বসে প্রলাপ ও অসার ব্যঙ্গবিদ্রূপে লিপ্ত হতে (তাহজুরুূন - Tahjurūn)।",
    modern_translation_en: "Displaying arrogance toward it, spending your nocturnal assemblies fabricating nonsensical slurs.",
    core_meaning_bn: "সত্যের বিরুদ্ধে নৈশ আড্ডার বিদ্রূপ",
    core_meaning_en: "Nocturnal slander and cynical ridicule",
    meta_bn: "উদ্ধত তাচ্ছিল্যের মনস্তত্ত্ব",
    meta_en: "Supercilious ridicule and nighttime chatter",
    lexicon_modern_notes: "mustakbirīna: arrogant elite; sāmīran: nocturnal conversationalists; tahjurūna: uttering delirium/senseless chatter."
  },
  69: {
    modern_translation_bn: "অথবা তারা কি তাদের রসূলের চারিত্রিক সততা ও সত্যবাদিতা চিনে নিতে সক্ষম হয়নি, যার কারণে তারা তাকে অস্বীকার ও প্রত্যাখ্যানকারী (মুনকিরূন - Munkirūn) হয়েছে?",
    modern_translation_en: "Or did they fail to recognize the pristine integrity of their Messenger, so that they remain in denial of him?",
    core_meaning_bn: "রাসূল (সা.)-এর সততা জানা সত্ত্বেও হঠকারিতা",
    core_meaning_en: "Willful denial despite knowing the Messenger's character",
    meta_bn: "চরিত্রের প্রামাণিক বাস্তবতা",
    meta_en: "Moral credibility and willful skepticism",
    lexicon_modern_notes: "lam ya'rifū: did not recognize his proven integrity; munkirūna: deniers/repudiators."
  },
  70: {
    modern_translation_bn: "নাকি তারা বলে যে, 'তার মধ্যে মানসিক বিকার বা উন্মাদনা (জিন্নাহ - Jinnah) রয়েছে?' বরং তিনি তো তাদের কাছে ধ্রুব বৈজ্ঞানিক সত্য (আল-হাক্ক - Al-Haqq) নিয়ে এসেছেন, অথচ তাদের অধিকাংশই সত্যের প্রতি স্বভাবজাত বিতৃষ্ণা পোষণকারী (কারিহূন - Kārihūn)।",
    modern_translation_en: "Or do they allege, 'There is madness in him?' Rather, he brought them the objective truth, yet most of them harbor deep aversion toward the truth.",
    core_meaning_bn: "সত্যের প্রতি স্বভাবজাত বিতৃষ্ণাবশত মিথ্যা অপবাদ",
    core_meaning_en: "Accusation of insanity masking innate aversion to truth",
    meta_bn: "মনস্তাত্ত্বিক প্রক্ষেপণ ও সত্যভীতি",
    meta_en: "Psychological projection and cognitive resistance",
    lexicon_modern_notes: "jinnatun: psychological affliction/insanity; al-haqq: undeniable factual reality; kārihūna: having visceral aversion."
  },
  72: {
    modern_translation_bn: "তুমি কি তাদের কাছে কোনো বস্তুগত বিনিময় বা পারিশ্রমিক (খারজ - Kharj) চাও? তোমার প্রতিপালকের প্রতিদান ও অনুগ্রহই (খারাজু রব্বিকা - Kharāju Rabbika) সর্বোত্তম, আর তিনিই শ্রেষ্ঠতম জীবনোপকরণদাতা (খায়রুর রাযিকীন - Khayrur-Rāziqīn)।",
    modern_translation_en: "Or do you ask them for any material tribute or compensation? But the bountiful provision of your Sustainer is supreme, and He is the best of all sustainers.",
    core_meaning_bn: "নিঃস্বার্থ বার্তা ও রবের সর্বোত্তম প্রতিদান",
    core_meaning_en: "Selfless transmission and supreme divine sustenance",
    meta_bn: "পার্থিব স্বার্থহীন সত্য প্রচার",
    meta_en: "Altruistic guidance and divine compensation",
    lexicon_modern_notes: "kharjan: monetary levy/tribute; kharāju rabbika: divine recompense; khayrur-rāziqīna: optimal sustainer of all biological existence."
  },
  73: {
    modern_translation_bn: "এবং তুমি তো নিশ্চিতভাবেই তাদেরকে সরল, সুষম ও সুদৃঢ় ভারসাম্যপূর্ণ জীবনপথের (সিরাতুম মুস্তাকীম - Sirātum Mustaqīm) দিকে আহ্বান জানাচ্ছ।",
    modern_translation_en: "And indeed, you are calling them toward an intrinsically straight, balanced and consistent highway of truth.",
    core_meaning_bn: "সুসংগত ও ভারসাম্যপূর্ণ পথের আহ্বান",
    core_meaning_en: "Invitation to an intrinsically balanced trajectory",
    meta_bn: "সরল পথের যুক্তিগ্রাহ্যতা",
    meta_en: "Optimal ethical trajectory",
    lexicon_modern_notes: "ṣirāṭin mustaqīmin: optimal, consistent, direct path."
  },
  74: {
    modern_translation_bn: "আর নিশ্চয় যারা পরকালীন জবাবদিহিতায় (আল-আখিরাহ - Al-Ākhirah) আস্থাশীল নয়, তারা এই সঠিক পথ থেকে বিভ্রান্ত হয়ে নিশ্চিতভাবেই বিচ্যুত (নাকিবূন - Nākibūn)।",
    modern_translation_en: "And indeed, those who do not believe in the accountability of the Hereafter are severely deviating away from that straight path.",
    core_meaning_bn: "পরকালের অস্বীকারের ফলেই পথভ্রষ্টতা",
    core_meaning_en: "Rejection of the Hereafter as root of systemic deviation",
    meta_bn: "নৈতিক কম্পাস হারানো মনস্তত্ত্ব",
    meta_en: "Loss of moral compass and path deviation",
    lexicon_modern_notes: "nākibūna: deviant from trajectory/swerving off-course."
  },
  75: {
    modern_translation_bn: "আর যদি আমি তাদের প্রতি অনুগ্রহ করি এবং তাদের দুর্দশা ও প্রতিকূলতা (দুরর - Durr) অপসারিত করে দিই, তবুও তারা তাদের সীমাতিরিক্ত ঔদ্ধত্য ও অবাধ্যতায় (তুগইয়ান - Tughyān) অন্ধের মতো দিশেহারা হয়ে ঘুরপাক খেতে থাকবে (য়া'মাহূন - Ya'mahūn)।",
    modern_translation_en: "And even if We bestowed mercy upon them and relieved them of whatever affliction gripped them, they would stubbornly persist wandering blindly in their transgressions.",
    core_meaning_bn: "সংকট মুক্তির পরও ঔদ্ধত্য ও অবাধ্যতায় অন্ধত্ব",
    core_meaning_en: "Stubborn persistence in blind rebellion despite relief",
    meta_bn: "অবাধ্য মনের চিরন্তন মনস্তাত্ত্বিক অন্ধত্ব",
    meta_en: "Chronic cognitive blindness and unrepentant rebellion",
    lexicon_modern_notes: "kashafnā: removed/alleviated; tughyānihim: tyrannical transgression; ya'mahūna: wandering blindly in confusion."
  },
  76: {
    modern_translation_bn: "এবং নিশ্চয় আমি তাদেরকে সতর্কতামূলক শাস্তি ও সংকট (আল-আযাব - Al-'Adhāb) দ্বারা পাকড়াও করেছিলাম; কিন্তু তবুও তারা তাদের প্রতিপালকের সমীপে বিনীত ও নতিস্বীকার (ইসতাকানূ - Istakānū) করেনি এবং কোনো কাকুতি-মিনতিপূর্ণ আনুগত্যও প্রকাশ করেনি (য়্যাতাদাররা'ঊন - Yatadarra'ūn)।",
    modern_translation_en: "And We had already seized them with adversity and corrective discipline, yet they did not humble themselves before their Sustainer, nor did they supplicate in sincere submission.",
    core_meaning_bn: "শাস্তি ও বিপদের পরও অনমনীয় অহংকার",
    core_meaning_en: "Hardened defiance even in the face of corrective affliction",
    meta_bn: "কঠোর অন্তরের অহমিকা",
    meta_en: "Rigid recalcitrance and failure to humble oneself",
    lexicon_modern_notes: "istakānū: humbled themselves/submitted; yatadarra'ūna: earnestly supplicate with humility."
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
console.log(`Successfully updated ${updatedCount} ayahs in Surah 23 Part 2.`);

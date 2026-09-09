const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/26.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "ত্বা-সীন-মীম (পরম জ্ঞান ও মহাজাগতিক কোডের সূচনামূলক রূপক)।",
    modern_translation_en: "Ta-Seen-Meem (Initial symbolic cipher of divine cosmic intelligence).",
    core_meaning_bn: "ঐশী রহস্যময় সংকেত",
    core_meaning_en: "Cosmic symbolic cipher",
    meta_bn: "কুরআনের কাঠামোগত সংকেত",
    meta_en: "Structural cryptography of revelation",
    lexicon_modern_notes: "hurūf muqatta'āt: divine foundational cryptographic markers."
  },
  2: {
    modern_translation_bn: "এগুলো সুস্পষ্ট ও সত্যোদ্ঘাটনকারী গ্রন্থ বা বিধানসংহিতার (আল-কিতাবুল মুবীন - Al-Kitābul-Mubīn) প্রামাণিক নিদর্শনাবলী (আয়াত - Āyāt)।",
    modern_translation_en: "These are the evidentiary verses of the perspicuous, clarifying Scripture.",
    core_meaning_bn: "সুস্পষ্ট ও সত্যোদ্ঘাটনকারী কিতাবের নিদর্শন",
    core_meaning_en: "Evidentiary signs of the self-manifesting Scripture",
    meta_bn: "ঐশী বাণীর সুস্পষ্টতা ও প্রামাণিকতা",
    meta_en: "Clarity and epistemic authority of revelation",
    lexicon_modern_notes: "al-kitābi l-mubīni: the lucid, illuminating, and unambiguous codified text."
  },
  3: {
    modern_translation_bn: "তারা সচেতন বিশ্বাসী (মু'মিনীন - Mu'minīn) হচ্ছে না বলে সম্ভবত তুমি মনোবেদনায় নিজের আত্মাকে ধ্বংস ও নিঃশেষ (বাখি'উন নাফসাক - Bākhi'un Nafsak) করে ফেলবে!",
    modern_translation_en: "Perhaps you would consume yourself with grief because they do not become conscious believers.",
    core_meaning_bn: "অবিশ্বাসীদের জন্য গভীর মানসিক উদ্বেগ ও সমবেদনা",
    core_meaning_en: "Extreme empathetic grief over the persistent disbelief of people",
    meta_bn: "মনস্তাত্ত্বিক সহানুভূতি ও দায়িত্ববোধ",
    meta_en: "Psychological empathy, emotional burden, and ethical compassion",
    lexicon_modern_notes: "bākhi'un nafsaka: exhausting/destroying yourself with intense empathetic agony."
  },
  4: {
    modern_translation_bn: "আমি ইচ্ছে করলে আকাশমণ্ডল থেকে তাদের ওপর এমন এক অপ্রতিরোধ্য সংকেত ও নিদর্শন (আয়াত - Āyah) অবতীর্ণ করতে পারতাম, যার সামনে তাদের গ্রীবাসমূহ সম্পূর্ণ অবনত ও অনুগত (খাদি'ঈন - Khādi'īn) হতে বাধ্য হতো।",
    modern_translation_en: "If We willed, We could descend upon them from the sky an overwhelming sign before which their necks would remain permanently humbled in forced submission.",
    core_meaning_bn: "অপ্রতিরোধ্য নিদর্শন দ্বারা বাধ্য না করে স্বাধীন ইচ্ছার অবকাশ",
    core_meaning_en: "Divine forbearance allowing human free will rather than coercive signs",
    meta_bn: "স্বাধীন ইচ্ছাশক্তি ও নৈতিক পরীক্ষা",
    meta_en: "Moral autonomy vs coercive metaphysical subjugation",
    lexicon_modern_notes: "a'nāquhum: their metaphorical necks/intellectual arrogance; khādi'īna: compelled into total involuntary surrender."
  },
  7: {
    modern_translation_bn: "তারা কি পৃথিবীর ভূ-পৃষ্ঠের দিকে নিরীক্ষণ করে দেখে না—আমি তাতে কত বিচিত্র প্রজাতির উৎকৃষ্ট ও কল্যাণময় উদ্ভিদ জোড়া (যাওজিন কারীম - Zawjin Karīm) উৎপন্ন ও বিকশিত (আনবাতনা - Anbatnā) করেছি?",
    modern_translation_en: "Have they not observed the earth—how many noble, genetically complementary pairs of plant life We have caused to sprout and flourish therein?",
    core_meaning_bn: "পৃথিবীতে উৎকৃষ্ট ও জোড়ায় জোড়ায় উদ্ভিদের প্রজনন ও বিকাশ",
    core_meaning_en: "Botanical diversity and sexual dimorphism in plant pairs",
    meta_bn: "উদ্ভিদবিজ্ঞান ও প্রাকৃতিক ভারসাম্য",
    meta_en: "Botanical taxonomy, sexual dimorphism, and ecological richness",
    lexicon_modern_notes: "kulli zawjin karīmin: every noble, beneficial biological complementary pair; anbatnā: germinated and grown."
  },
  9: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও মহাশক্তিধর (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Almighty, the Bestower of restorative mercy.",
    core_meaning_bn: "রবের অপার পরাক্রম ও অসীম করুণা",
    core_meaning_en: "Unmatched supremacy balanced with profound restorative mercy",
    meta_bn: "ঐশী শক্তির সার্বভৌমত্ব ও দয়া",
    meta_en: "Omnipotence and cosmic mercy",
    lexicon_modern_notes: "al-'azīz: the invincible/sovereign authority; al-rahīm: continuously merciful."
  },
  10: {
    modern_translation_bn: "এবং স্মরণ কর, যখন তোমার প্রতিপালক মূসাকে আহ্বান করে নির্দেশ দিলেন, 'তুমি সেই অত্যাচারী ও সীমালঙ্ঘনকারী জনগোষ্ঠীর (আল-কাওমিজ জালিমীন - Al-Qawmiz-Zālimīn) নিকট গমন কর—",
    modern_translation_en: "And recall when your Sustainer called out to Moses: 'Go to the systemic oppressors—",
    core_meaning_bn: "জালিম শাসকগোষ্ঠীর বিরুদ্ধে মুসা (আ.)-এর ঐতিহাসিক মিশন",
    core_meaning_en: "Commissioning of Moses to confront the oppressive establishment",
    meta_bn: "অন্যায় ও শোষণের বিরুদ্ধে দাঁড়ানোর আদেশ",
    meta_en: "Confrontation of tyrannical hierarchy and systemic injustice",
    lexicon_modern_notes: "i'ti: proceed directly to confront; al-qawma l-zālimīna: the unjust, rights-violating regime."
  },
  11: {
    modern_translation_bn: "ফেরাউনের সম্প্রদায়ের নিকট; তারা কি আত্মরক্ষা ও সচেতন সাবধানতা (য়্যাত্তাক্বূন - Yattaqūn) অবলম্বন করবে না?'",
    modern_translation_en: "'The people of Pharaoh. Will they not adopt conscious reverence and moral restraint?'",
    core_meaning_bn: "ফেরাউনের জাতিকে সচেতন সতর্কতার আহ্বান",
    core_meaning_en: "Exhortation of Pharaoh's society to moral vigilance and restraint",
    meta_bn: "আত্মসংযম ও জবাবদিহিতার আহ্বান",
    meta_en: "Moral accountability and systemic reform",
    lexicon_modern_notes: "alā yattaqūna: will they not develop ethical shields and reverence."
  },
  12: {
    modern_translation_bn: "মূসা আরজ করল, 'হে আমার প্রতিপালক! আমি নিশ্চয় আশঙ্কা করছি যে তারা আমাকে মিথ্যাবাদী বলে প্রত্যাখ্যান (য়্যুকয্যিবূন - Yukadh-dhibūn) করবে;'",
    modern_translation_en: "He said, 'My Sustainer! Indeed, I fear that they will reject me as a liar;'",
    core_meaning_bn: "মিথ্যারোপের আশঙ্কা ও বাস্তব মনস্তাত্ত্বিক উদ্বেগ",
    core_meaning_en: "Human psychological apprehension of rejection by the oppressor",
    meta_bn: "সত্যের মুখোমুখি হওয়ার মনস্তত্ত্ব",
    meta_en: "Psychological realism and honest vulnerability",
    lexicon_modern_notes: "akhāfu an yukadh-dhibūni: I fear they will accuse me of mendacity and dismiss the proof."
  },
  13: {
    modern_translation_bn: "'এবং আমার বক্ষ সংকুচিত হয়ে যাচ্ছে ও আমার জিহ্বা সাবলীলভাবে উচ্চারিত হতে পারছে না; অতএব তুমি হারূনের প্রতিও ওহী পাঠিয়ে তাকে আমার সহযোগী কর;'",
    modern_translation_en: "'And my chest tightens and my tongue is not fluent, so dispatch revelation unto Aaron as well;'",
    core_meaning_bn: "বাকপটুতা ও মানসিক স্বস্তির জন্য হারুন (আ.)-এর সহায়তা প্রার্থনা",
    core_meaning_en: "Speech limitation, chest constraint, and request for Aaron's collaboration",
    meta_bn: "মনো-শারীরিক সীমাবদ্ধতা ও টিমওয়ার্ক",
    meta_en: "Psychophysiological limitations, vocal articulation, and collaborative delegation",
    lexicon_modern_notes: "yadīqu sadrī: constriction of thoracic capacity/emotional distress; lā yantaliq: lacks fluent verbal eloquence; fa-arsil: commission Aaron as partner."
  },
  14: {
    modern_translation_bn: "'তদুপরি আমার বিরুদ্ধে তাদের কাছে এক হত্যার আইনি অভিযোগ (যানব - Dhanb) রয়েছে; ফলে আমি আশঙ্কা করছি যে তারা প্রতিশোধে আমাকে হত্যা (য়্যাক্বতুলূন - Yaqtulূন) করে ফেলবে।'",
    modern_translation_en: "'And moreover, they hold against me a legal charge of offense, so I fear they will execute me.'",
    core_meaning_bn: "আইনি অভিযোগ ও প্রতিশোধমূলক হত্যার ভয়",
    core_meaning_en: "Legal vulnerability and apprehension of retributive execution",
    meta_bn: "রাজনৈতিক হুমকি ও ঐতিহাসিক প্রেক্ষাপট",
    meta_en: "Judicial vulnerability and realistic threat assessment",
    lexicon_modern_notes: "dhanbun: legal transgression/homicide accusation; yaqtulūni: execute/assassinate me."
  },
  16: {
    modern_translation_bn: "'অতএব তোমরা উভয়ই ফেরাউনের নিকট গমন কর এবং ঘোষণা কর: নিশ্চয় আমরা সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) পক্ষ থেকে প্রেরিত বার্তাবাহক—'",
    modern_translation_en: "'So go, both of you, unto Pharaoh and declare: Indeed, we are emissaries from the Sustainer of all conscious realms—'",
    core_meaning_bn: "ফেরাউনের সামনে বিশ্বজগতের রবের রাসূল হিসেবে আনুষ্ঠানিক ঘোষণা",
    core_meaning_en: "Official diplomatic delegation asserting commission from the Lord of the worlds",
    meta_bn: "স্বৈরশাসনের বিপরীতে পরম সার্বভৌমত্ব",
    meta_en: "Universal sovereign authority confronting totalitarian hegemony",
    lexicon_modern_notes: "fatiyā: proceed together dual-handedly; rasūlu rabbi l-'ālamīna: collective diplomatic emissary of the cosmic Lord."
  },
  17: {
    modern_translation_bn: "'যে, তুমি বনী ইসরাঈলকে দাসত্বমুক্ত করে আমাদের সাথে মুক্তভাবে যাওয়ার অনুমতি দাও (আরসিল - Arsil)।'",
    modern_translation_en: "'That you liberate and release with us the Children of Israel from subjugation.'",
    core_meaning_bn: "বনী ইসরাঈলকে দাসত্ব থেকে মুক্তির দাবি",
    core_meaning_en: "Core human-rights demand for the liberation of the enslaved Hebrews",
    meta_bn: "মানবাধিকার, দাসপ্রথার অবসান ও রাজনৈতিক মুক্তি",
    meta_en: "Abolition of slavery, human rights, and geopolitical emancipation",
    lexicon_modern_notes: "arsil ma'anā: release, emancipate, and dispatch with us."
  },
  18: {
    modern_translation_bn: "ফেরাউন বলল, 'আমরা কি তোমাকে আমাদের পরিবারে একটি নবজাতক শিশু (ওয়ালীদ - Walīd) হিসেবে লালন-পালন করিনি? এবং তুমি কি তোমার জীবনের বহু বছর আমাদের মাঝেই অবস্থান করোনি?'",
    modern_translation_en: "Pharaoh replied, 'Did we not raise you among us as a newborn infant, and did you not dwell among us for many years of your life?'",
    core_meaning_bn: "পালন-পোষণের খোঁটা দিয়ে ফেরাউনের মনস্তাত্ত্বিক চাপ সৃষ্টি",
    core_meaning_en: "Pharaonic manipulative rhetoric invoking childhood upbringing and domestic patronage",
    meta_bn: "মনস্তাত্ত্বিক কর্তৃত্ব ও অতীত অনুগ্রহের ব্ল্যাকমেইল",
    meta_en: "Psychological guilt-tripping and paternalistic manipulation",
    lexicon_modern_notes: "nurabbika: nurtured and educated you; walīdan: newborn infant; sinīna: multiple consecutive years."
  },
  19: {
    modern_translation_bn: "'অতঃপর তুমি তোমার সেই হত্যাকাণ্ড ঘটিয়েছিলে যা তুমি ঘটিয়েছ, আর তুমি তো মূলত চরম অকৃতজ্ঞ ও রাজদ্রোহী (কাফিরীন - Kāfirīn)!'",
    modern_translation_en: "'And then you committed that deed of yours which you committed, and you are of the ungrateful ingrates!'",
    core_meaning_bn: "হত্যাকাণ্ডের অভিযোগ এনে মুসাকে অকৃতজ্ঞ আখ্যা দান",
    core_meaning_en: "Direct indictment of past homicide and accusation of treachery/ingratitude",
    meta_bn: "অপরাধের দোষারোপ ও চরিত্রহনন",
    meta_en: "Deflection, criminalization, and ad hominem attack",
    lexicon_modern_notes: "fa'lataka: that specific fatal incident; mina l-kāfirīna: among the ungrateful/deniers of state favors."
  },
  20: {
    modern_translation_bn: "মূসা উত্তর দিল, 'আমি সেই কাজটি তখন ঘটিয়েছিলাম এমন এক অবস্থায় যখন আমি অনিচ্ছাকৃত ভ্রান্তিতে ছিলাম (দাল্লীন - Dāllīn);'",
    modern_translation_en: "Moses replied, 'I did indeed commit it then, while I was among those who erred unintentionally;'",
    core_meaning_bn: "অনিচ্ছাকৃত ভুলের সত্যনিষ্ঠ স্বীকারোক্তি",
    core_meaning_en: "Candid acknowledgment of past inadvertent error",
    meta_bn: "সততা ও নৈতিক পরিপক্বতা",
    meta_en: "Moral honesty, non-defensiveness, and epistemic admission",
    lexicon_modern_notes: "mina l-dāllīna: among those acting in inadvertent error before divine revelation."
  },
  21: {
    modern_translation_bn: "'অতঃপর যখন আমি তোমাদের অন্যায্য প্রতিশোধের আশঙ্কা করলাম, তখন তোমাদের কাছ থেকে পলায়ন করলাম; এরপর আমার প্রতিপালক আমাকে প্রজ্ঞা ও আইনগত বিচারক্ষমতা (হুকম - Hukm) দান করেছেন এবং আমাকে তাঁর প্রেরিত বার্তাবাহকদের (মুরসালীন - Mursalīn) অন্তর্ভুক্ত করেছেন;'",
    modern_translation_en: "'So I fled from you when I feared your injustice; subsequently, my Sustainer endowed me with sound judgment and judicial wisdom, and appointed me among the emissary messengers;'",
    core_meaning_bn: "পলায়ন, রবের পক্ষ থেকে প্রজ্ঞা লাভ ও নবুওয়াত প্রাপ্তি",
    core_meaning_en: "Tactical retreat, endowment with divine wisdom and prophetic commission",
    meta_bn: "ভয় থেকে উত্তরণ ও প্রজ্ঞার বিকাশ",
    meta_en: "From political exile to authorized prophetic empowerment",
    lexicon_modern_notes: "hukman: judicial wisdom and divine governance; al-mursalīna: formally dispatched divine emissaries."
  },
  22: {
    modern_translation_bn: "'আর তুমি আমার প্রতি যে অনুগ্রহের খোটা দিচ্ছ—তার আসল স্বরূপ তো এই যে, তুমি সামগ্রিকভাবে বনী ইসরাঈল জাতিকে সম্পূর্ণ দাসে (আববাদত্তা - 'Abbadtta) পরিণত করে রেখেছ!'",
    modern_translation_en: "'And is this truly a favor you reproachfully boast over me—that you have systematically subjugated the Children of Israel into hereditary slavery?'",
    core_meaning_bn: "সমগ্র জাতিকে দাস বানিয়ে একজন শিশুর লালন-পালনের খোঁটা প্রত্যাখ্যান",
    core_meaning_en: "Crushing ethical refutation: a single individual's patronage cannot justify collective enslavement",
    meta_bn: "পদ্ধতিগত অবিচার বনাম কৃত্রিম অনুগ্রহ",
    meta_en: "Structural tyranny vs superficial paternalism; exposure of state hypocrisy",
    lexicon_modern_notes: "ni'matun tamunnuhā: a boastful entitlement favor; 'abbadtta: institutionally enslaved and subjugated as bonded laborers."
  },
  23: {
    modern_translation_bn: "ফেরাউন উদ্ধতভাবে জিজ্ঞেস করল, 'বিশ্বজগতের প্রতিপালক (রব্বুল আ'লামীন - Rabbul-'Ālamīn) আবার কে বা কী?'",
    modern_translation_en: "Pharaoh cynically inquired, 'And what is this Sustainer of all conscious realms?'",
    core_meaning_bn: "মহাজাগতিক প্রতিপালকের অস্তিত্ব নিয়ে ফেরাউনের দাম্ভিক প্রশ্ন",
    core_meaning_en: "Totalitarian skepticism regarding the supreme ontological reality",
    meta_bn: "স্বৈরশাসকের ঔদ্ধত্য ও আস্তিকতার বিকৃতি",
    meta_en: "Imperial hubris and ontology of divine sovereignty",
    lexicon_modern_notes: "wamā rabbu l-'ālamīna: ontological inquiry seeking to deny any power above the pharaonic state."
  },
  24: {
    modern_translation_bn: "মূসা উত্তর দিল, 'তিনি মহাকাশমণ্ডল, পৃথিবী এবং উভয়ের অন্তর্বর্তী সকল কিছুর একমাত্র প্রতিপালক ও বিকাশকারী—যদি তোমরা অন্তরে সুনিশ্চিত জ্ঞান ও আস্থা (মুক্বিনীন - Mūqinīn) পোষণ কর।'",
    modern_translation_en: "Moses replied, 'The Sustainer of the celestial heavens, the terrestrial earth, and whatever exists between them—if you possess the capacity for objective conviction.'",
    core_meaning_bn: "আকাশ, পৃথিবী ও অন্তর্বর্তী জগতের পরম প্রতিপালকের সংজ্ঞা",
    core_meaning_en: "Definition of the Creator: Sustainer of astrophysics, geophysics, and biosphere",
    meta_bn: "মহাজাগতিক বিজ্ঞানের আলোকে স্রষ্টার পরিচয়",
    meta_en: "Astrophysical and planetary dominion as empirical proof",
    lexicon_modern_notes: "rabbu l-samāwāti wal-ard: universal Creator and evolutionary Sustainer; mūqinīna: possessing empirical and intellectual certainty."
  },
  25: {
    modern_translation_bn: "ফেরাউন তার চারপাশের পারিষদদের লক্ষ্য করে তাচ্ছিল্যের সাথে বলল, 'তোমরা কি তার এই দাবি শুনছ না?'",
    modern_translation_en: "Pharaoh scoffed to his surrounding court elite, 'Do you not hear what he asserts?'",
    core_meaning_bn: "পারিষদবর্গকে প্রভাবিত করার তাচ্ছিল্যপূর্ণ রাজনৈতিক কৌশল",
    core_meaning_en: "Courtesan appeal: using court elites to mock and deflect divine reality",
    meta_bn: "গোষ্ঠীবদ্ধ মনস্তাত্ত্বিক তাচ্ছিল্য",
    meta_en: "Political mockery and aristocratic echo chambers",
    lexicon_modern_notes: "alā tastami'ūna: do you not hear this absurd claim."
  },
  26: {
    modern_translation_bn: "মূসা পুনরায় বলল, 'তিনিই তোমাদের প্রতিপালক এবং তোমাদের অতীত পূর্বপুরুষদেরও প্রতিপালক ও স্রষ্টা।'",
    modern_translation_en: "Moses declared, 'He is your Sustainer and the Sustainer of your primal ancient forebears.'",
    core_meaning_bn: "বর্তমান ও পূর্ববর্তী সকল প্রজন্মের একক প্রতিপালক",
    core_meaning_en: "Genealogical Lordship: Master of living mortals and long-dead dynasties",
    meta_bn: "ইতিহাস ও নশ্বরতার অমোঘ পাঠ",
    meta_en: "Demographic mortality: all pharaonic ancestors perished under divine law",
    lexicon_modern_notes: "ābā'ikumu l-awwalīna: ancestral lineages that all succumbed to mortality."
  },
  27: {
    modern_translation_bn: "ফেরাউন বলল, 'তোমাদের নিকট প্রেরিত এই বার্তাবাহক নিশ্চিতভাবেই এক বিকারগ্রস্ত উন্মাদ (মাজনূন - Majnūn)!'",
    modern_translation_en: "Pharaoh claimed, 'Indeed, this emissary who has been commissioned to you is clinically deranged and mad!'",
    core_meaning_bn: "যুক্তিহীন ফেরাউনের পক্ষ থেকে পাগলামির মিথ্যা অপবাদ",
    core_meaning_en: "Ad hominem allegation of psychological pathology against divine truth",
    meta_bn: "যুক্তিহীনতার মুখে চিকিৎসাতাত্ত্বিক অপবাদ",
    meta_en: "Defamation and pathologizing ideological dissent",
    lexicon_modern_notes: "lamajnūnun: possessed by neurological madness/delirium."
  },
  28: {
    modern_translation_bn: "মূসা বলল, 'তিনিই পূর্ব ও পশ্চিমের সমগ্র দিগন্তের এবং এ দু'য়ের মধ্যবর্তী সকল কিছুর প্রতিপালক—যদি তোমরা যুক্তিবুদ্ধি প্রয়োগ (তা'ক্বিলূন - Ta'qilūn) করতে সক্ষম হও!'",
    modern_translation_en: "Moses rejoined, 'Sustainer of the eastern and western horizons and whatever lies between them—if only you would exercise rational intellect!'",
    core_meaning_bn: "পূর্ব-পশ্চিমের ভৌগোলিক ও জ্যোতির্বৈজ্ঞানিক দিগন্তের প্রতিপালক",
    core_meaning_en: "Planetary mechanics: Master of the diurnal horizons (east and west)",
    meta_bn: "গ্রহের ঘূর্ণন ও যৌক্তিক বুদ্ধিমত্তা",
    meta_en: "Terrestrial rotation, planetary horizons, and rational epistemology",
    lexicon_modern_notes: "al-mashriqi wal-maghribi: the dynamic coordinates of solar emergence and submergence; ta'qilūna: apply critical reasoning faculties."
  },
  29: {
    modern_translation_bn: "ফেরাউন হুমকি দিয়ে বলল, 'তুমি যদি আমাকে ছাড়া অন্য কাউকে সার্বভৌম উপাস্য হিসেবে গ্রহণ কর, তবে আমি তোমাকে নিশ্চিতভাবেই বন্দিশালার কয়েদিদের (আল-মাসজূনীন - Al-Masjūnīn) অন্তর্ভুক্ত করব!'",
    modern_translation_en: "Pharaoh threatened, 'If you ever adopt any sovereign authority other than myself, I will inexorably throw you among the incarcerated prisoners!'",
    core_meaning_bn: "স্বৈরাচারী রাষ্ট্রের সর্বোচ্চ ক্ষমতার দাবি ও কারারুদ্ধ করার হুমকি",
    core_meaning_en: "State terror: threat of indefinite carceral detention against monotheism",
    meta_bn: "স্বৈরাচারের পেশীশক্তি বনাম আদর্শ",
    meta_en: "Totalitarian penal coercion and monopoly of state violence",
    lexicon_modern_notes: "ilāhan ghayrī: any sovereign authority surpassing the state; al-masjūnīna: the dungeon-confined prisoners."
  },
  30: {
    modern_translation_bn: "মূসা বলল, 'এমনকি যদি আমি তোমার নিকট এক সুস্পষ্ট অকাট্য প্রামাণিক বস্তু (শাই'ইম মুবীন - Shay'in Mubīn) নিয়ে আসি, তবুও?'",
    modern_translation_en: "Moses asked, 'Even if I present unto you an irrefutable, manifest and observable demonstration?'",
    core_meaning_bn: "স্পষ্ট প্রমাণের মাধ্যমে অহংকারের চ্যালেঞ্জ গ্রহণ",
    core_meaning_en: "Countering state terror with manifest empirical demonstration",
    meta_bn: "প্রমাণের শক্তি বনাম পেশীশক্তি",
    meta_en: "Empirical verification dismantling authoritarian bluster",
    lexicon_modern_notes: "bishay'in mubīnin: with an empirically indisputable phenomenon."
  },
  31: {
    modern_translation_bn: "ফেরাউন বলল, 'তবে তা উপস্থিত কর, যদি তুমি সত্যবাদীদের (আস-সাদিক্বীন - As-Sādiqīn) অন্তর্ভুক্ত হয়ে থাক!'",
    modern_translation_en: "Pharaoh retorted, 'Then produce it, if you are indeed among the truthful!'",
    core_meaning_bn: "প্রমাণ প্রদর্শনের জন্য ফেরাউনের চ্যালেঞ্জ",
    core_meaning_en: "Formal demand to produce empirical evidentiary proof",
    meta_bn: "চ্যালেঞ্জের মুখে সত্যের উপস্থাপন",
    meta_en: "Call for empirical substantiation",
    lexicon_modern_notes: "mina l-ṣādiqīna: of those substantiated by empirical veracity."
  },
  32: {
    modern_translation_bn: "অতঃপর মূসা তার লাঠিটি নিক্ষেপ করল; আর সহসা তা একটি প্রকাশ্য প্রত্যক্ষ দানবাকৃতি অজগর সর্পে (ছু'বানুম মুবীন - Thu'bānun Mubīn) রূপান্তরিত হলো।",
    modern_translation_en: "So Moses cast down his staff, and behold! It was instantaneously a manifest, fully animated colossal serpent.",
    core_meaning_bn: "মুসার লাঠির প্রত্যক্ষ জলজ্যান্ত অজগরে অলৌকিক রূপান্তর",
    core_meaning_en: "Thermodynamic and biological transmutation: inanimate cellulose to an animated serpent",
    meta_bn: "পদার্থের জৈবিক রূপান্তর ও অলৌকিক নিদর্শন",
    meta_en: "Instantaneous macro-molecular restructuring and bio-animation",
    lexicon_modern_notes: "thu'bānun mubīnun: a clearly observable, biological colossal serpent."
  },
  33: {
    modern_translation_bn: "এবং সে তার হাতটি বের করে আনল; আর তৎক্ষণাৎ তা সকল প্রত্যক্ষদর্শীদের সামনে উজ্জ্বল শুভ্র আলোকদীপ্ত (বায়দাউ লিন-নাযিরীন - Baydā'u lin-Nāzirīn) হয়ে জ্বলজ্বল করতে লাগল।",
    modern_translation_en: "And he drew forth his hand, and behold! It radiated a brilliant, spotless white luminescence to all beholders.",
    core_meaning_bn: "হাতের রোগমুক্ত শুভ্র ফোটনিক আলোকদীপ্তি",
    core_meaning_en: "Emission of pure non-pathological photonic luminescence from the hand",
    meta_bn: "বায়ো-লুমিনেসেন্স ও ফোটনিক বিকিরণ",
    meta_en: "Non-thermal bioluminescence, optical brilliance, and clear sign",
    lexicon_modern_notes: "baydā'u: radiant, pure luminescent white without dermatological lesion; lin-nāẓirīna: empirically validated by all onlookers."
  },
  34: {
    modern_translation_bn: "ফেরাউন তার চারপাশের সভাসদদের বলল, 'নিশ্চয় এ ব্যক্তি তো এক চরম দক্ষ ও প্রাজ্ঞ জাদুকর (সাহিরুন আলীম - Sāhirun 'Alīm)!'",
    modern_translation_en: "Pharaoh panicked and proclaimed to the council of nobles around him, 'Indeed, this is an exceptionally astute and learned illusionist!'",
    core_meaning_bn: "অলৌকিক নিদর্শন দেখে ফেরাউনের বিভ্রান্তিকর অপব্যাখ্যা",
    core_meaning_en: "Rationalization of undeniable miracles as elite metallurgical/optical sorcery",
    meta_bn: "চরম সত্য দেখে অন্ধ আত্মপক্ষ সমর্থন",
    meta_en: "Cognitive dissonance and manipulative re-labeling as black magic",
    lexicon_modern_notes: "sāḥirun ʿalīmun: a master technician of illusion and hidden manipulation."
  },
  35: {
    modern_translation_bn: "'সে তার জাদুমন্ত্রের প্রভাবে তোমাদেরকে তোমাদের স্বদেশ ভূমি থেকে উচ্ছেদ ও বিতাড়িত করতে চায়; অতএব এ ব্যাপারে তোমাদের সম্মিলিত পরামর্শ ও সিদ্ধান্ত কী?'",
    modern_translation_en: "'He intends to displace and expel you from your native land through his sorcery; what, then, is your collective counsel?'",
    core_meaning_bn: "জাতীয়তাবাদী ভয় দেখিয়ে জনমত তৈরির অপচেষ্টা",
    core_meaning_en: "Weaponizing nationalist hysteria: alleging an existential plot to conquer their land",
    meta_bn: "রাজনৈতিক প্রোপাগান্ডা ও ভীতি ছড়ানো",
    meta_en: "Nationalist scapegoating and existential threat manufacturing",
    lexicon_modern_notes: "yukhrijakum min ardikum: geopolitical displacement and territorial expropriation; tamurūna: do you formally recommend."
  },
  36: {
    modern_translation_bn: "তারা পরামর্শ দিল, 'তাকে ও তার ভাইকে সাময়িক অবকাশ দিন এবং বিভিন্ন শহরে সেনা ও সংগ্রাহকদের (হাশিরীন - Hāshirīn) পাঠিয়ে দিন—'",
    modern_translation_en: "They advised, 'Defer him and his brother for a time, and mobilize state summoners across the metropolitan provinces—'",
    core_meaning_bn: "সময়ক্ষেপণ ও সারা দেশ থেকে পেশাদার জাদুকর সমাবেশের পরামর্শ",
    core_meaning_en: "Administrative counter-strategy: temporal delay and provincial mobilization of illusionists",
    meta_bn: "আমলাতান্ত্রিক কৌশল ও জনবল সমাবেশ",
    meta_en: "Bureaucratic stalling and state mobilization",
    lexicon_modern_notes: "arjih: place in legal remand/delay judgment; hāshirīna: state marshals and conscriptors."
  },
  37: {
    modern_translation_bn: "'যাতে তারা আপনার সমীপে সমস্ত পারদর্শী ও মহা-অভিজ্ঞ জাদুকরকে উপস্থিত করে।'",
    modern_translation_en: "'To summon before you every consummate, master practitioner of illusion.'",
    core_meaning_bn: "সেরা জাদুকরদের দরবারে উপস্থাপনের পরিকল্পনা",
    core_meaning_en: "Consolidation of the empire's elite illusionists for a showdown",
    meta_bn: "বিশেষজ্ঞদের নিয়ে রাষ্ট্রীয় মঞ্চায়ন",
    meta_en: "Imperial state assembly of elite practitioners",
    lexicon_modern_notes: "sahhārin 'alīmin: intensely skilled and intellectually trained illusionists."
  },
  38: {
    modern_translation_bn: "অতঃপর এক সুবিদিত সুনির্দিষ্ট জাতীয় উৎসবের দিনের নির্ধারিত সময়ে (মি-ক্বাতি ইয়াওমিম মা'লূম - Mīqāti Yawmim-Ma'lūm) সকল জাদুকরকে সমবেত করা হলো।",
    modern_translation_en: "Consequently, the illusionists were systematically assembled for the appointed hour of a celebrated public day.",
    core_meaning_bn: "নির্ধারিত জাতীয় দিবসে জাদুকরদের আনুষ্ঠানিক সমাবেশ",
    core_meaning_en: "Formal public staging of the duel on an appointed national festival day",
    meta_bn: "জনপরিসরে সত্য-মিথ্যার মুখোমুখি মঞ্চায়ন",
    meta_en: "Temporal coordination and public political spectacle",
    lexicon_modern_notes: "limīqāti yawmin ma'lūmin: calibrated to a fixed temporal coordinate and public calendar day."
  },
  39: {
    modern_translation_bn: "এবং সাধারণ জনগণকে আহ্বান জানিয়ে বলা হলো, 'তোমরা কি সকলে একত্রিত হয়ে উপস্থিত হবে—'",
    modern_translation_en: "And it was proclaimed to the masses, 'Are you all congregating—'",
    core_meaning_bn: "ব্যাপক জনসমাগমের জন্য রাষ্ট্রীয় ঘোষণা",
    core_meaning_en: "State propaganda broadcast compelling mass public attendance",
    meta_bn: "জনসাধারণের উপস্থিতি ও জনমত গঠনের চেষ্টা",
    meta_en: "Public relations campaign and collective presence",
    lexicon_modern_notes: "mujtami'ūna: mass mobilization of civic spectator crowds."
  },
  40: {
    modern_translation_bn: "'যাতে জাদুকররা যদি বিজয়ী হয়, তবে আমরা তাদের এবং তাদের অনুসারিত রাজধর্মের অনুগত থাকতে পারি?'",
    modern_translation_en: "'So that we may continue to follow the state illusionists if it is they who emerge triumphant?'",
    core_meaning_bn: "জাদুকরদের বিজয়ের মাধ্যমে রাজধর্মের শ্রেষ্ঠত্ব রক্ষার হীন প্রত্যাশা",
    core_meaning_en: "State ideological objective: legitimizing the pharaonic cult through illusionist victory",
    meta_bn: "আদর্শিক আধিপত্য ধরে রাখার চেষ্টা",
    meta_en: "Ideological hegemony and cultural engineering",
    lexicon_modern_notes: "nattabi'u l-saharata: align ourselves with the establishment's champions; al-ghālibīna: the victorious party."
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
console.log(`Successfully updated ${updatedCount} ayahs in Surah 26 Part 1.`);

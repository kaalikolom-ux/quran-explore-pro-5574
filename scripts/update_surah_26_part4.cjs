const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/26.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  123: {
    modern_translation_bn: "'আদ সম্প্রদায়ও তাদের প্রেরিত বার্তাবাহকদেরকে (আল-মুরসালীন - Al-Mursalīn) মিথ্যা মনে করে প্রত্যাখ্যান করেছিল—",
    modern_translation_en: "The civilization of 'Aad rejected the emissary messengers as fabricators—",
    core_meaning_bn: "'আদ জাতির বার্তাবাহকদের অস্বীকার",
    core_meaning_en: "Systemic rejection of messengers by the civilization of 'Aad",
    meta_bn: "সভ্যতার অবাধ্যতার ইতিহাস",
    meta_en: "Historical amnesia and rejection of moral guidance",
    lexicon_modern_notes: "kadhabat 'ādun: the ancient empire of 'Aad chronically rejected truth."
  },
  125: {
    modern_translation_bn: "'নিশ্চয় আমি তোমাদের নিকট প্রেরিত এক পরম বিশ্বস্ত বার্তাবাহক (রাসূলুন আমীন - Rasūlun Amīn);'",
    modern_translation_en: "'Indeed, I am unto you an impeccably trustworthy emissary;'",
    core_meaning_bn: "হুদ (আ.)-এর চারিত্রিক বিশ্বস্ততা",
    core_meaning_en: "Integrity and dependability of Hud's prophetic mission",
    meta_bn: "বার্তাবাহকের সততা",
    meta_en: "Moral authority and dependability",
    lexicon_modern_notes: "rasūlun amīnun: thoroughly reliable and transparent envoy."
  },
  127: {
    modern_translation_bn: "'এবং আমি এর জন্য তোমাদের কাছে কোনো প্রকার পারিশ্রমিক বা বৈষয়িক প্রতিদান (আজর - Ajr) দাবি করি না; আমার প্রতিদান তো কেবল সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) দায়িত্বে নির্ধারিত।'",
    modern_translation_en: "'And I demand of you no material compensation for this; my remuneration rests solely with the Sustainer of all conscious realms.'",
    core_meaning_bn: "নিঃস্বার্থ বার্তা প্রচার ও বৈষয়িক স্বার্থহীনতা",
    core_meaning_en: "Selfless guidance without material taxation or commercial exploitation",
    meta_bn: "অর্থনৈতিক নিঃস্বার্থতা",
    meta_en: "Altruistic mission independent of material gain",
    lexicon_modern_notes: "ajrin: material wage or tribute; 'alā rabbi l-'ālamīna: guaranteed exclusively by the cosmic Sustainer."
  },
  128: {
    modern_translation_bn: "'তোমরা কি প্রতিটি কৌশলগত উচ্চ পাহাড়ি ঢালে (রী' - Rī') অহংকারবশত উদ্দেশ্যহীন স্মৃতিস্তম্ভ ও বিলাসবহুল মিনার নির্মাণ করে অহেতুক তামাশায় লিপ্ত (তা'বাছূন - Ta'bathūn) হচ্ছ?'",
    modern_translation_en: "'Do you construct upon every elevated topographic ridge monumental landmarks for vain ostentation?'",
    core_meaning_bn: "উঁচু স্থানে উদ্দেশ্যহীন বিলাসবহুল স্মৃতিস্তম্ভ নির্মাণের নিন্দা",
    core_meaning_en: "Critique of architectural megalomania: erecting vanity monuments upon elevated terrain",
    meta_bn: "সম্পদের অপব্যয় ও অহমিকার স্থাপত্য",
    meta_en: "Architectural excess, conspicuous consumption, and resource squandering",
    lexicon_modern_notes: "kulli rī'in: every prominent topographic ridge/elevation; āyatan: monumental landmark; ta'bathūna: engage in futile, purposeless ostentation."
  },
  129: {
    modern_translation_bn: "'এবং তোমরা সুরম্য রাজপ্রাসাদ ও সুরক্ষিত শিল্পদুর্গসমূহ (মাসানি' - Masāni') গড়ে তুলছ—যেন তোমরা এই পার্থিব জগতে চিরস্থায়ী (তাখলুদূন - Takhludūn) হয়ে থাকবে?'",
    modern_translation_en: "'And you construct fortified industrial palaces and water reservoirs, as if you were destined to abide eternally?'",
    core_meaning_bn: "চিরস্থায়ী থাকার ভ্রান্ত মোহে দুর্গ ও প্রাসাদ নির্মাণ",
    core_meaning_en: "Engineering fortified industrial estates under the cognitive illusion of biological immortality",
    meta_bn: "মরণশীলতা ভুলে চিরস্থায়ী হওয়ার মোহ",
    meta_en: "Delusion of biological permanence through monumental engineering",
    lexicon_modern_notes: "maṣāni'a: fortified reservoirs, industrial factories, and palatial battlements; takhludūna: achieve unending physical immortality."
  },
  130: {
    modern_translation_bn: "'এবং যখন তোমরা কাউকে শাস্তি বা দমন করতে উদ্যত হও, তখন চরম নির্মম, পাশবিক ও স্বেচ্ছাচারী স্বৈরশাসকের মতো (জাব্বারীন - Jabbārīn) আক্রমণ ও আঘাত হানো!'",
    modern_translation_en: "'And when you exercise punitive force, you strike as merciless, tyrannical despots!'",
    core_meaning_bn: "দুর্বলদের ওপর নিষ্ঠুর ও পাশবিক অত্যাচার",
    core_meaning_en: "State brutality: unleashing disproportionate and merciless violence upon the weak",
    meta_bn: "স্বৈরাচারী নির্যাতন ও ক্ষমতার অপব্যবহার",
    meta_en: "Imperial tyranny, human rights atrocities, and unchecked brutality",
    lexicon_modern_notes: "batashtum: exercised physical and executive force; jabbārīna: brutal, unconstrained despots."
  },
  132: {
    modern_translation_bn: "'অতএব তোমরা সেই পরম সত্তাকে সচেতনভাবে সমীহ কর যিনি তোমাদেরকে সেই সকল নিয়ামত প্রাচুর্য দিয়ে সমৃদ্ধ করেছেন যা তোমরা অবগত (তা'লামূন - Ta'lamūn);'",
    modern_translation_en: "'So remain consciously mindful of the One who reinforced you with all the provisions that you empirically know;'",
    core_meaning_bn: "জ্ঞাত সকল নিয়ামতের জন্য স্রষ্টার প্রতি সচেতন সমীহ",
    core_meaning_en: "Awareness of the Creator based on empirical appreciation of known resources",
    meta_bn: "বাস্তব নিয়ামতের উপলব্ধি",
    meta_en: "Empirical recognition of ecological and material blessings",
    lexicon_modern_notes: "amaddakum: supplied, reinforced, and extended to you; bimā ta'lamūna: with that which falls within your empirical domain."
  },
  133: {
    modern_translation_bn: "'যিনি তোমাদেরকে সমৃদ্ধ করেছেন অসংখ্য গৃহপালিত গবাদিপশু (আন'আম - An'ām) এবং বংশবৃদ্ধিকারী শক্তিশালী সন্তান-সন্ততি (বানীন - Banīn) দ্বারা;'",
    modern_translation_en: "'Reinforced you with abundant herds of livestock and thriving progeny;'",
    core_meaning_bn: "পশুপালন সম্পদ ও জনমিতিক শক্তির প্রাচুর্য",
    core_meaning_en: "Agrarian faunal capital and demographic strength",
    meta_bn: "অর্থনৈতিক ও সামাজিক শক্তি",
    meta_en: "Pastoral resources and human reproductive capital",
    lexicon_modern_notes: "an'āmin: domestic herbivores/livestock; banīna: strong male offspring/demographic workforce."
  },
  134: {
    modern_translation_bn: "'এবং সুজলা-সুফলা সুরম্য উদ্যানরাজি ও প্রবাহমান মিষ্টি পানির ঝর্ণাসমূহ (উয়ূন - 'Uyūn) দ্বারা;'",
    modern_translation_en: "'And with lush irrigated agricultural orchards and subterranean freshwater springs;'",
    core_meaning_bn: "উদ্যানরাজি ও ভূগর্ভস্থ সুপেয় পানির নেয়ামত",
    core_meaning_en: "Irrigated agro-ecosystems and subterranean freshwater hydrology",
    meta_bn: "কৃষি ও পানির প্রাকৃতিক প্রাচুর্য",
    meta_en: "Agrarian productivity, aquifers, and irrigation springs",
    lexicon_modern_notes: "jannātin: canopy forests and fruit orchards; 'uyūnin: perennial freshwater discharge springs."
  },
  135: {
    modern_translation_bn: "'নিশ্চয় আমি তোমাদের ওপর এক মহাবিপর্যয়কারী দিনের ভয়াবহ শাস্তির (আযাবা ইয়াওমিন আজীম - 'Adhāba Yawmin 'Azīm) আশঙ্কা করছি।'",
    modern_translation_en: "'Indeed, I fear for you the catastrophic retribution of a tremendous Day.'",
    core_meaning_bn: "মহাদিবসের বিপর্যয়কর শাস্তির আশঙ্কা",
    core_meaning_en: "Prophetic warning against the catastrophic terminal reckoning",
    meta_bn: "হুঁশিয়ারি ও নৈতিক দায়",
    meta_en: "Eschatological risk management and moral deterrence",
    lexicon_modern_notes: "'adhāba yawmin 'azīm: systemic cataclysmic collapse."
  },
  136: {
    modern_translation_bn: "তারা দম্ভভরে বলল, 'তুমি আমাদেরকে উপদেশ দাও কিংবা উপদেশদাতাদের (আল-ওয়া'ইজীন - Al-Wā'izīn) অন্তর্ভুক্ত না হও—উভয়ই আমাদের কাছে সম্পূর্ণ সমান;'",
    modern_translation_en: "They scoffed haughtily, 'It is absolutely indifferent to us whether you admonish or remain not among the admonishers;'",
    core_meaning_bn: "উপদেশ শোনার প্রতি সম্পূর্ণ উদাসীনতা ও অহংকার",
    core_meaning_en: "Stubborn indifference and emotional hardening against moral exhortation",
    meta_bn: "মানসিক অসাড়তা ও বধিরতা",
    meta_en: "Cognitive apathy and cynical immunity to reform",
    lexicon_modern_notes: "sawā'un 'alaynā: symmetrical indifference/equally irrelevant; al-wā'izīna: systematic moral reformers."
  },
  137: {
    modern_translation_bn: "'মূলত এসব তো প্রাচীন পূর্বপুরুষদের চিরাচরিত মনগড়া অভ্যাস ও অন্ধ লোককথা (খুলুক্বুল আওয়ালীন - Khuluqul-Awwalīn) ছাড়া আর কিছুই নয়;'",
    modern_translation_en: "'This is nothing but the inherited mythological customs and folklore of ancient ancestors;'",
    core_meaning_bn: "ঐশী সত্যকে অতীত কুসংস্কার বলে উড়িয়ে দেওয়া",
    core_meaning_en: "Dismissal of prophetic truth as mere ancestral mythological superstition",
    meta_bn: "নৈতিকতাকে প্রাচীন রীতিনীতি বলে উপহাস",
    meta_en: "Cynical historicism and cultural relativism",
    lexicon_modern_notes: "khuluqu l-awwalīna: archaic cultural habit/ancient fabrication."
  },
  138: {
    modern_translation_bn: "'এবং আমরা কখনোই কোনো প্রকার শাস্তি বা বিপর্যয়ে নিপতিত (মু'আযযাবীন - Mu'adh-dhabīn) হব না!'",
    modern_translation_en: "'And we are never going to be subjected to any punitive retribution!'",
    core_meaning_bn: "শাস্তি অসম্ভব বলে অহংকারী দাবি",
    core_meaning_en: "Arrogant presumption of absolute physical impunity",
    meta_bn: "মিথ্যা নিরাপত্তা ও আত্মম্ভরিতা",
    meta_en: "False sense of invulnerability and systemic arrogance",
    lexicon_modern_notes: "bimu'adh-dhabīna: susceptible to corrective calamity."
  },
  139: {
    modern_translation_bn: "অতঃপর তারা তাকে মিথ্যাবাদী আখ্যা দিয়ে প্রত্যাখ্যান করল; ফলে আমি বিধ্বংসী সাইক্লোন ঝড়ে তাদের সম্পূর্ণরূপে নিশ্চিহ্ন (ফা-আহলাকনাহুম - Fa-Ahlaknāhum) করলাম; নিশ্চয় এতে রয়েছে এক বিরাট নিদর্শন, কিন্তু তাদের অধিকাংশই সত্যে বিশ্বাসী ছিল না।",
    modern_translation_en: "So they rejected him as a fabricator, whereupon We decimated and extinguished them through a violent atmospheric vortex; indeed, in that is an enduring sign, yet most of them were not believers.",
    core_meaning_bn: "'আদ জাতির মিথ্যারোপ এবং সাইক্লোনে চূড়ান্ত ধ্বংস",
    core_meaning_en: "Atmospheric vortex and aerodynamic destruction of 'Aad",
    meta_bn: "বায়ুমণ্ডলীয় মহাঝড়ে সভ্যতার পতন",
    meta_en: "Climatological disaster: supersonic wind vortex pulverizing an empire",
    lexicon_modern_notes: "fa-ahlaknāhum: wiped them out through extreme aerodynamic disaster; la-āyatan: definitive archaeological sign."
  },
  140: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও মহাশক্তিধর (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Almighty, the Bestower of restorative mercy.",
    core_meaning_bn: "আল্লাহর পরাক্রম ও রহমত",
    core_meaning_en: "Invincible justice balanced with restorative mercy",
    meta_bn: "ঐশী ক্ষমতার ভারসাম্য",
    meta_en: "Coherence of divine judgment and mercy",
    lexicon_modern_notes: "al-'azīz: sovereign dominant; al-rahīm: continuously merciful."
  },
  141: {
    modern_translation_bn: "সামূদ জাতিও তাদের প্রেরিত বার্তাবাহকদেরকে (আল-মুরসালীন - Al-Mursalīn) মিথ্যা প্রতিপন্ন করেছিল—",
    modern_translation_en: "The civilization of Thamud also rejected the emissary messengers as fabricators—",
    core_meaning_bn: "সামুদ জাতির পক্ষ থেকে রসূলদের অস্বীকার",
    core_meaning_en: "Systemic rejection of prophetic envoys by the civilization of Thamud",
    meta_bn: "সামুদ সভ্যতার ঐতিহাসিক অস্বীকৃতি",
    meta_en: "Civilizational rebellion against divine guidance",
    lexicon_modern_notes: "kadhabat thamūdu: the mountain-dwelling empire of Thamud chronically denied."
  },
  143: {
    modern_translation_bn: "'নিশ্চয় আমি তোমাদের নিকট প্রেরিত এক পরম বিশ্বস্ত বার্তাবাহক (রাসূলুন আমীন - Rasūlun Amīn);'",
    modern_translation_en: "'Indeed, I am unto you a thoroughly dependable and trustworthy emissary;'",
    core_meaning_bn: "সালেহ (আ.)-এর চারিত্রিক বিশ্বস্ততা",
    core_meaning_en: "Integrity and reliability of Salih's prophetic mission",
    meta_bn: "বিশ্বস্ততার চারিত্রিক দৃষ্টান্ত",
    meta_en: "Ethical credibility and spiritual integrity",
    lexicon_modern_notes: "rasūlun amīnun: impeccably trustworthy envoy."
  },
  145: {
    modern_translation_bn: "'এবং আমি এর জন্য তোমাদের কাছে কোনো পারিশ্রমিক বা বৈষয়িক প্রতিদান (আজর - Ajr) চাই না; আমার প্রতিদান তো কেবল সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) দায়িত্বে নির্ধারিত।'",
    modern_translation_en: "'And I demand of you no material compensation for this; my remuneration rests solely upon the Sustainer of all conscious realms.'",
    core_meaning_bn: "নিঃস্বার্থ আদর্শ প্রচার",
    core_meaning_en: "Financial disinterestedness and reliance on the cosmic Sustainer",
    meta_bn: "অর্থনৈতিক স্বার্থহীনতা",
    meta_en: "Selfless guidance without material levies",
    lexicon_modern_notes: "ajrin: monetary reward; rabbi l-'ālamīna: Sustainer of the cosmos."
  },
  146: {
    modern_translation_bn: "'তোমরা কি মনে করেছ যে, এই ভূখণ্ডে তোমাদের যা কিছু পার্থিব বিলাসিতা রয়েছে তার মধ্যে তোমাদেরকে চিরকাল সম্পূর্ণ নিরাপদ ও নিশ্চিন্ত (আমিনীনা - Āminīna) অবস্থায় ছেড়ে রাখা হবে—'",
    modern_translation_en: "'Do you presume that you will be left perpetually secure in the midst of whatever material luxuries exist here—'",
    core_meaning_bn: "পার্থিব বিলাসের মাঝে চিরকালীন নিরাপত্তার অলীক বিশ্বাস",
    core_meaning_en: "Delusion of permanent security amidst material prosperity and agricultural wealth",
    meta_bn: "ভোগবাদের ক্ষণস্থায়ী মোহ",
    meta_en: "Fragility of material comfort and false sense of permanence",
    lexicon_modern_notes: "atutrakūna: will you be abandoned to indulge; āminīna: immune from ecological collapse or divine judgment."
  },
  147: {
    modern_translation_bn: "'এই সকল শ্যামল সুরম্য উদ্যানরাজি ও প্রবাহমান সুপেয় ঝর্ণাধারার (উয়ূন - 'Uyূন) মাঝে—'",
    modern_translation_en: "'In the midst of flourishing agricultural orchards and flowing freshwater aquifers—'",
    core_meaning_bn: "উদ্যান ও ঝর্ণার প্রাচুর্যময় পরিবেশ",
    core_meaning_en: "Irrigated agrarian gardens and surface aquifers",
    meta_bn: "প্রাকৃতিক প্রাচুর্যের পরীক্ষা",
    meta_en: "Hydrological wealth and ecological abundance",
    lexicon_modern_notes: "jannātin wa-'uyūnin: irrigated fertile groves and natural flowing springs."
  },
  148: {
    modern_translation_bn: "'এবং বিস্তীর্ণ শস্যক্ষেত্র ও এমন সব সমৃদ্ধ খেজুরবাগানের মধ্যে, যার পুষ্পমঞ্জরী ও খেজুরের ছড়াগুলো ফলে ঘনভাবে ভারাক্রান্ত ও সুস্বাদু (হাদীম - Hadīm)?'",
    modern_translation_en: "'And vast cultivated fields and date-palms whose clustered inflorescences are densely weighted with succulent fruit?'",
    core_meaning_bn: "ফলে ভারাক্রান্ত শস্য ও খেজুর বাগানের সমৃদ্ধি",
    core_meaning_en: "Agricultural abundance: ripe, heavy-laden date clusters and fertile cereal crops",
    meta_bn: "উদ্ভিদবিজ্ঞান ও কৃষি উৎপাদন",
    meta_en: "Agrarian horticulture and fruiting morphology of the date-palm",
    lexicon_modern_notes: "zurū'in: arable cereal crops; tal'uhā hadīm: its spathes and spadices densely clustered, tender, and heavy-laden with fruit."
  },
  149: {
    modern_translation_bn: "'এবং তোমরা অত্যন্ত নিপুণ দক্ষতা ও গর্বের সাথে পাহাড় খোদাই করে সুরম্য সুরক্ষিত পাথুরে গৃহসমূহ (বুয়ূতান ফারিহীন - Buyūtan Fārihīn) নির্মাণ করছ!'",
    modern_translation_en: "'And you skillfully carve out grand residential dwellings directly into the mountain bedrock with consummate craftsmanship!'",
    core_meaning_bn: "পাহাড় খোদাই করে নিপুণ পাথুরে গৃহ নির্মাণ",
    core_meaning_en: "Troglodytic rock-cut architecture: monumental dwellings sculpted into bedrock cliffs",
    meta_bn: "প্রকৌশলবিদ্যা ও শৈল্পিক অহংকার",
    meta_en: "Civil engineering, lithic architecture, and structural hubris",
    lexicon_modern_notes: "tanhitūna mina l-jibāl: carve/sculpt out of rocky mountains; fārihīna: boasting with master architectural artistry and arrogance."
  },
  151: {
    modern_translation_bn: "'এবং তোমরা সীমালঙ্ঘনকারী অপচয়কারী উচ্ছৃঙ্খলদের (আল-মুসরিফীন - Al-Musrifīn) ধ্বংসাত্মক নীতি ও নির্দেশ মেনে চলো না;'",
    modern_translation_en: "'And do not obey the directives of the profligate, corrupt transgressors;'",
    core_meaning_bn: "সীমালঙ্ঘনকারী নেতৃত্বের আনুগত্য বর্জনের নির্দেশ",
    core_meaning_en: "Rejection of corrupt, resource-squandering oligarchs",
    meta_bn: "অপচয়ী নেতৃত্বের অপশাসন",
    meta_en: "Civil disobedience against wasteful, exploitative regimes",
    lexicon_modern_notes: "amra l-musrifīna: directives of the systemic squanderers and transgressors."
  },
  152: {
    modern_translation_bn: "'যারা ভূ-পৃষ্ঠে প্রাকৃতিক ও সামাজিক ভারসাম্য ধ্বংস করে বিশৃঙ্খলা (য়ুফসিদূন ফিল আরদ - Yufsidūna fil-Ard) ছড়ায় এবং কোনো কল্যাণকর সংস্কার (লা য়ুসলিহূন - Lā Yuslihūn) করে না।'",
    modern_translation_en: "'Who perpetuate systemic ecological and social corruption across the earth and never execute constructive reform.'",
    core_meaning_bn: "পৃথিবীতে অনাচার সৃষ্টি বনাম গঠনমূলক সংস্কার",
    core_meaning_en: "Ecosystemic and sociopolitical degradation vs constructive reform",
    meta_bn: "পরিবেশ ও সমাজের সুরক্ষা",
    meta_en: "Social ecology, environmental protection, and constructive ethics",
    lexicon_modern_notes: "yufsidūna fil-ard: spread systemic disruption and ecological degradation; lā yuslihūna: fail to execute constructive reform."
  },
  153: {
    modern_translation_bn: "তারা তাচ্ছিল্য করে বলল, 'তুমি তো কেবল মারাত্মক জাদুগ্রস্ত ও মতিভ্রমদের (আল-মুসাহহারীন - Al-Musahharīn) একজন!'",
    modern_translation_en: "They scoffed, 'You are merely one of those chronically bewitched and hallucinating!'",
    core_meaning_bn: "সালেহ (আ.)-কে জাদুগ্রস্ত আখ্যা দিয়ে অপপ্রচার",
    core_meaning_en: "Dismissal of prophetic reform as mental impairment caused by sorcery",
    meta_bn: "মানসিক বিকারের মিথ্যা অপবাদ",
    meta_en: "Defamatory labeling and psychological delegitimization",
    lexicon_modern_notes: "al-musahharīna: those subjected to cognitive manipulation/bewitched."
  },
  154: {
    modern_translation_bn: "'তুমি তো আমাদেরই মতো রক্তমাংসের সাধারণ মানুষ ছাড়া আর কিছুই নও; অতএব তুমি যদি সত্যবাদীদের (আস-সাদিক্বীন - As-Sādiqīn) অন্তর্ভুক্ত হও, তবে কোনো অকাট্য প্রামাণিক নিদর্শন (আয়াত - Āyah) উপস্থিত কর!'",
    modern_translation_en: "'You are nothing but a mortal human being like ourselves; so produce an undeniable empirical sign if you are indeed among the truthful!'",
    core_meaning_bn: "নবীর সাধারণ মানবীয় প্রকৃতিকে অজুহাত করে অলৌকিক নিদর্শনের দাবি",
    core_meaning_en: "Reductionism: citing the prophet's biological humanity to demand extraordinary empirical proof",
    meta_bn: "মানুষের সীমাবদ্ধতা বনাম সত্য",
    meta_en: "Materialistic skepticism and demand for empirical anomaly",
    lexicon_modern_notes: "basharun mithlunā: mortal human with identical biological constraints; bi-āyatin: with an irrefutable empirical miracle."
  },
  155: {
    modern_translation_bn: "সালেহ বলল, 'এই যে এক বিশেষ অলৌকিক উটনী—এর জন্য রয়েছে পানি পানের একটি নির্দিষ্ট পালা এবং তোমাদের নিজেদের জন্যও রয়েছে একটি সুনির্দিষ্ট নির্ধারিত দিনের পানি পানের পালা (শিরবু ইয়াওমিম মা'লূম - Shirbu Yawmim-Ma'lūm)।'",
    modern_translation_en: "Salih said, 'Here is an extraordinary she-camel: for her is an allotted turn of water consumption, and for you is an allotted turn of drinking on a designated day.'",
    core_meaning_bn: "উটনী ও নগরবাসীর মাঝে পানির পালাক্রমিক সুষম বণ্টন",
    core_meaning_en: "Resource management: equitable rotational allocation protocol for communal water aquifers",
    meta_bn: "পানিসম্পদ বণ্টন ও পরিবেশগত সুবিচার",
    meta_en: "Hydrological resource management, rationing protocols, and ecological justice",
    lexicon_modern_notes: "nāqatun: the miraculous she-camel; shirbun: water consumption quota/turn; yawmin ma'lūm: calibrated and regulated schedule."
  },
  156: {
    modern_translation_bn: "'এবং কোনো অসৎ উদ্দেশ্যে কিংবা ক্ষতিসাধনের জন্য একে স্পর্শও করো না; অন্যথায় এক মহাদিবসের মারাত্মক শাস্তি তোমাদের ওপর আপতিত হয়ে পাকড়াও করবে।'",
    modern_translation_en: "'And touch her not with malice, lest the catastrophic retribution of a tremendous Day seize you.'",
    core_meaning_bn: "উটনীকে ক্ষতি করার বিরুদ্ধে কঠোর সতর্কবাণী",
    core_meaning_en: "Absolute prohibition against harming the ecological sign on pain of cataclysm",
    meta_bn: "সংরক্ষিত সত্তা ও প্রাকৃতিক সীমারেখা",
    meta_en: "Sanctuary protection and ecological consequence",
    lexicon_modern_notes: "lā tamassūhā bisū'in: do not inflict physical trauma or harm upon it."
  },
  157: {
    modern_translation_bn: "কিন্তু তারা অহমিকা প্রদর্শন করে তাকে নির্মমভাবে পা কেটে হত্যা ও জবাই করল (ফা'আক্বারূহা - Fa'aqarūhā); অতঃপর তারা চরমভাবে অনুতপ্ত ও মর্মাহত (নাদিমীন - Nādimīn) হয়ে পড়ল।",
    modern_translation_en: "Yet they aggressively hamstrung and slaughtered her; whereupon they instantly became plunged in agonizing remorse.",
    core_meaning_bn: "উটনীকে নৃশংসভাবে হত্যা এবং তাৎক্ষণিক চরম অনুশোচনা",
    core_meaning_en: "Sacrilegious slaughter of the she-camel followed by late, futile remorse",
    meta_bn: "ধ্বংসাত্মক কাজের পর দেরিতে বোধোদয়",
    meta_en: "Destructive rebellion triggering irreversible remorse",
    lexicon_modern_notes: "'aqarūhā: hamstrung, crippled, and slaughtered her; nādimīna: overwhelmed by belated, useless regret."
  },
  158: {
    modern_translation_bn: "ফলে এক তীব্র সনিক শকওয়েভ ও ভূকম্পনের আকস্মিক শাস্তি তাদেরকে সমূলে পাকড়াও করল; নিশ্চয় এতে রয়েছে এক বিরাট নিদর্শন, কিন্তু তাদের অধিকাংশই সত্যে বিশ্বাসী ছিল না।",
    modern_translation_en: "So the violent seismic and acoustic blast seized them; indeed, in that is an immense sign, yet most of them were not believers.",
    core_meaning_bn: "ভয়ংকর ভূকম্পন ও সনিক ব্লাস্টে সামুদ জাতির ধ্বংস",
    core_meaning_en: "Terminal seismic and acoustic shockwave pulverizing the civilization of Thamud",
    meta_bn: "শব্দতরঙ্গ ও টেকটোনিক বিপর্যয়",
    meta_en: "Seismo-acoustic catastrophe: infrasound resonance rupturing biological life",
    lexicon_modern_notes: "fa-akhadhahumu l-'adhābu: the acoustic blast/earthquake seized them into extinction; la-āyatan: an empirical tectonic sign."
  },
  159: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও মহাশক্তিধর (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Almighty, the Bestower of restorative mercy.",
    core_meaning_bn: "রবের মহাশক্তি ও দয়া",
    core_meaning_en: "Supremacy and boundless restorative mercy",
    meta_bn: "ন্যায় ও করুণার বিধান",
    meta_en: "Universal justice alongside eternal mercy",
    lexicon_modern_notes: "al-'azīz: invincible sovereign; al-rahīm: continuously merciful."
  },
  160: {
    modern_translation_bn: "লূতের সম্প্রদায়ও তাদের প্রেরিত বার্তাবাহকদেরকে (আল-মুরসালীন - Al-Mursalīn) মিথ্যা বলে প্রত্যাখ্যান করেছিল—",
    modern_translation_en: "The people of Lot also rejected the emissary messengers as fabricators—",
    core_meaning_bn: "লূত (আ.)-এর জাতির রসূলদের অস্বীকার",
    core_meaning_en: "Systemic rejection of prophetic emissaries by the people of Lot",
    meta_bn: "সামাজিক অবক্ষয় ও সত্যের প্রতিরোধ",
    meta_en: "Societal deviance and rejection of moral boundaries",
    lexicon_modern_notes: "kadhabat qawmu lūṭin: the civilization of Lot chronically denied divine guidance."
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
console.log(`Successfully updated ${updatedCount} ayahs in Surah 26 Part 4.`);

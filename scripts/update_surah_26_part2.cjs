const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/26.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  41: {
    modern_translation_bn: "অতঃপর জাদুকররা যখন উপস্থিত হলো, তখন তারা ফেরাউনকে বলল, 'আমরা যদি বিজয়ী হই, তবে আমাদের জন্য কি নিশ্চিতভাবেই পর্যাপ্ত পারিশ্রমিক ও রাজকীয় পুরস্কার (আজর - Ajr) থাকবে?'",
    modern_translation_en: "Then when the illusionists arrived, they negotiated with Pharaoh: 'Shall we indeed receive a lucrative compensation and honorarium if we emerge victorious?'",
    core_meaning_bn: "জাদুকরদের আর্থিক ও বস্তুগত স্বার্থসন্ধান",
    core_meaning_en: "Mercenary bargaining: demanding material reward and status for victory",
    meta_bn: "বস্তুগত স্বার্থ বনাম আত্মিক সত্য",
    meta_en: "Mercenary motivation of state magicians vs selfless prophetic mission",
    lexicon_modern_notes: "la-ajran: substantial financial and socio-political remuneration; al-ghālibīna: triumphant party."
  },
  42: {
    modern_translation_bn: "ফেরাউন বলল, 'অবশ্যই! এবং নিশ্চয় তোমরা তখন আমার সর্বোচ্চ ঘনিষ্ঠ রাজদরবারিদের (আল-মুকাররাবীন - Al-Muqarrabīn) অন্তর্ভুক্ত হবে।'",
    modern_translation_en: "Pharaoh replied, 'Yes! And furthermore, you shall instantaneously be included among the elite inner circle of power (Al-Muqarrabūn).'",
    core_meaning_bn: "পুরস্কার এবং দরবারের ঘনিষ্ঠতার প্রতিশ্রুতি",
    core_meaning_en: "Promise of elite aristocratic status and access to sovereign power",
    meta_bn: "ক্ষমতার লোভ প্রদর্শন ও আনুগত্য ক্রয়",
    meta_en: "Political co-optation and aristocratic patronage",
    lexicon_modern_notes: "lamina l-muqarrabīna: within the inner cabinet of privileged power."
  },
  43: {
    modern_translation_bn: "মূসা তাদেরকে আত্মবিশ্বাসের সাথে আহ্বান করল, 'তোমাদের যা কিছু নিক্ষেপ করার ও প্রদর্শন করার তা নিক্ষেপ কর (আলক্বূ - Alqū)।'",
    modern_translation_en: "Moses addressed them with serene confidence: 'Cast down whatever illusions you intend to project!'",
    core_meaning_bn: "জাদুকরদের প্রথম সুযোগ দিয়ে আত্মবিশ্বাসী আহ্বান",
    core_meaning_en: "Confident invitation granting opponents the first move",
    meta_bn: "সত্যের নির্ভীক প্রশান্তি",
    meta_en: "Psychological superiority of absolute truth over artificial illusion",
    lexicon_modern_notes: "alqū: cast forth/project your apparatus."
  },
  44: {
    modern_translation_bn: "তখন তারা তাদের রশি ও লাঠিগুলো নিক্ষেপ করল এবং দম্ভভরে বলল, 'ফেরাউনের পরাক্রম ও প্রতাপের শপথ! আমরাই নিশ্চিতভাবে বিজয়ী হবো!'",
    modern_translation_en: "So they cast down their cords and their staffs, asserting haughtily: 'By the supreme might of Pharaoh, it is unquestionably we who shall be the victors!'",
    core_meaning_bn: "ফেরাউনের ক্ষমতার দোহাই দিয়ে জাদুকরদের প্রদর্শন",
    core_meaning_en: "Pledging loyalty to totalitarian authority while deploying optical illusions",
    meta_bn: "স্বৈরাচারের মিথ্যার ওপর নির্ভরতা",
    meta_en: "Idolatry of political power and weaponized deception",
    lexicon_modern_notes: "bi'izzati fir'awna: by the sovereign prestige of Pharaoh; lanaḥnu l-ghālibūna: we are guaranteed the victory."
  },
  45: {
    modern_translation_bn: "অতঃপর মূসা তার লাঠিটি নিক্ষেপ করল; আর সহসা তা এক জীবন্ত সত্তা হয়ে তাদের সমস্ত কৃত্রিম কারসাজি ও জাল অপটিক্যাল বিভ্রমগুলোকে গিলতে লাগল (তালক্বাফু - Talqafu)।",
    modern_translation_en: "Then Moses cast his staff, and behold! It materialized and consumed all their fabricated illusions and synthetic deceits.",
    core_meaning_bn: "মুসার লাঠির মাধ্যমে সকল মিথ্যা ও দৃষ্টিবিভ্রমের গ্রাস",
    core_meaning_en: "Instantaneous physical consumption and exposure of fraudulent illusions",
    meta_bn: "মিথ্যার অলীকতার ওপর বাস্তব সত্যের চূড়ান্ত বিজয়",
    meta_en: "Ontological reality annihilating holographic/kinetic sensory deceptions",
    lexicon_modern_notes: "talqafu: voraciously swallows and eliminates; yafikūna: fabricate through optical/chemical deception."
  },
  46: {
    modern_translation_bn: "তখন জাদুকররা অপার্থিব বাস্তবতার সাক্ষ্য পেয়ে অবিলম্বে সিজদায় লুটিয়ে পড়ল (সাজিদীন - Sājidīn)।",
    modern_translation_en: "Thereupon, the illusionists collapsed into immediate, overwhelming prostration.",
    core_meaning_bn: "সত্য প্রত্যক্ষ করে জাদুকরদের তাৎক্ষণিক সিজদা",
    core_meaning_en: "Instantaneous conversion: technical experts recognizing the divine reality beyond illusion",
    meta_bn: "জ্ঞানীদের তাৎক্ষণিক সত্যগ্রহণ",
    meta_en: "Expert scientific recognition followed by radical spiritual submission",
    lexicon_modern_notes: "ulqiya: hurled down involuntarily by the sheer cognitive weight of truth; sājidīna: prostrating in total surrender."
  },
  47: {
    modern_translation_bn: "তারা দ্ব্যর্থহীনভাবে ঘোষণা করল, 'আমরা সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) প্রতি সুদৃঢ় বিশ্বাস ও আস্থা স্থাপন করলাম—'",
    modern_translation_en: "They proclaimed: 'We have attained unwavering conviction in the Sustainer of all conscious realms—'",
    core_meaning_bn: "বিশ্বজগতের রবের প্রতি প্রকাশ্য ইমান ঘোষণা",
    core_meaning_en: "Public proclamation of monotheism before the totalitarian assembly",
    meta_bn: "ভয়হীন ঈমানের প্রকাশ",
    meta_en: "Courageous public allegiance to cosmic truth over state terror",
    lexicon_modern_notes: "āmannā: embraced conscious rational faith; rabbi l-'ālamīna: Sustainer of the universal matrix."
  },
  48: {
    modern_translation_bn: "'যিনি মূসা ও হারূনেরও প্রতিপালক।'",
    modern_translation_en: "'The Sustainer of Moses and Aaron.'",
    core_meaning_bn: "স্পষ্টভাবে চিহ্নিত একক রবের পরিচয়",
    core_meaning_en: "Precise identification of the deity to exclude pharaonic self-deification",
    meta_bn: "তাওহীদের নির্ভুল সংজ্ঞা",
    meta_en: "Exclusion of political pseudo-gods",
    lexicon_modern_notes: "rabbi mūsā wa-hārūn: unequivocal demarcation from pharaonic pantheism."
  },
  49: {
    modern_translation_bn: "ফেরাউন ক্রোধোন্মত্ত হয়ে বলল, 'আমি তোমাদেরকে রাজকীয় অনুমতি দেওয়ার আগেই কি তোমরা তার প্রতি আস্থা স্থাপন করলে? নিশ্চয় সে-ই তোমাদের প্রধান গুরু যে তোমাদেরকে জাদুবিদ্যা শিখিয়েছে! অচিরেই তোমরা এর চরম পরিণতি জানতে পারবে—আমি নিশ্চিতভাবেই তোমাদের হাত ও পা বিপরীত দিক থেকে কেটে অঙ্গচ্ছেদ করব এবং তোমাদের সকলকে শূলে চড়িয়ে ফাঁসি দেব!'",
    modern_translation_en: "Pharaoh raged, 'Did you surrender in faith to him before I granted you state authorization? Indeed, he is your mastermind who trained you in sorcery! But soon you shall know: I will assuredly amputate your hands and your feet on opposite sides, and I will crucify you all together!'",
    core_meaning_bn: "অনুমতিহীন বিশ্বাসের কারণে ফেরাউনের অঙ্গচ্ছেদ ও শূলদণ্ডের হুমকি",
    core_meaning_en: "Totalitarian fury over unauthorized conscience: threats of cross-amputation and crucifixion",
    meta_bn: "চিন্তার স্বাধীনতার ওপর স্বৈরাচারের আক্রমণ",
    meta_en: "Totalitarian control of conscience, conspiracy theorizing, and extreme state torture",
    lexicon_modern_notes: "qabla an ādhana lakum: without state bureaucratic license; la-uqatti'anna: brutal systematic amputation; min khilāfin: diagonally/opposite quadrants; la-usallibannakum: public impalement/crucifixion."
  },
  50: {
    modern_translation_bn: "তারা নির্ভীক চিত্তে বলল, 'এতে আমাদের বিন্দুমাত্র কোনো ক্ষতি নেই (লা দাইর - Lā Dayr); নিশ্চয় আমরা আমাদের প্রতিপালকের সান্নিধ্যেই চিরন্তন প্রত্যাবর্তনকারী (মুনক্বালিবূন - Munqalibūn)।'",
    modern_translation_en: "They responded with fearless serenity, 'No harm can you inflict upon us! Indeed, unto our Sustainer we are returning.'",
    core_meaning_bn: "মৃত্যুভয় তুচ্ছ করে আখেরাতের প্রত্যাবর্তনে অটল থাকা",
    core_meaning_en: "Sublime indifference to physical execution in certainty of divine reunion",
    meta_bn: "মৃত্যুঞ্জয়ী বিশ্বাসের মনস্তত্ত্ব",
    meta_en: "Transcendence of mortal terror through existential anchoring in God",
    lexicon_modern_notes: "lā dayra: no consequential harm to our eternal soul; munqalibūna: returning inexorably."
  },
  51: {
    modern_translation_bn: "'আমরা কেবল একান্তভাবে আশা করি যে, আমাদের প্রতিপালক আমাদের অতীত ভুলত্রুটি ও পাপসমূহ ক্ষমা করবেন, যেহেতু আমরাই সবার প্রথমে সত্যে বিশ্বাসী (আউওয়ালাল মু'মিনীন - Awwalal-Mu'minīn) হয়েছি।'",
    modern_translation_en: "'We merely yearn that our Sustainer will forgive us our past transgressions and errors, since we have become the forefront of conscious believers.'",
    core_meaning_bn: "প্রথম বিশ্বাসী হওয়ার প্রেক্ষিতে ক্ষমার ঐকান্তিক আশা",
    core_meaning_en: "Yearning for divine forgiveness through pioneer dedication to faith",
    meta_bn: "পাপবোধের মুক্তি ও অগ্রাধিকারের মর্যাদা",
    meta_en: "Restorative grace and moral precedence of spiritual pioneers",
    lexicon_modern_notes: "natma'u: earnestly yearn/aspire; khatāyānā: cumulative past moral failures; awwala l-mu'minīna: the initial vanguard of believers."
  },
  52: {
    modern_translation_bn: "অতঃপর আমি মূসার প্রতি ওহীর মাধ্যমে নির্দেশ দিলাম, 'আমার অনুগত বান্দাদেরকে নিয়ে রাতের অন্ধকারে নিঃশব্দে প্রস্থান কর (আসরি - Asri); নিশ্চয় তোমাদের পশ্চাদ্ধাবন (মুত্তাবা'ঊন - Muttaba'ūn) করা হবে।'",
    modern_translation_en: "And We communicated by inspiration to Moses: 'Depart by night with My servants; for you will undoubtedly be pursued.'",
    core_meaning_bn: "নিশীথ প্রস্থান ও পশ্চাদ্ধাবনের আগাম সতর্কতা",
    core_meaning_en: "Tactical nocturnal exodus and forewarning of pursuit",
    meta_bn: "রাজনৈতিক কৌশল ও গোপন প্রস্থান",
    meta_en: "Nocturnal logistics, tactical evasion, and strategic foresight",
    lexicon_modern_notes: "asri: execute night transit/evacuation; muttaba'ūna: closely tracked and pursued by military forces."
  },
  53: {
    modern_translation_bn: "তখন ফেরাউন তার সাম্রাজ্যের সকল শহরে সামরিক সংগ্রাহক ও সেনাদল (হাশিরীন - Hāshirīn) প্রেরণ করল—",
    modern_translation_en: "Thereupon Pharaoh dispatched conscripting marshals across the metropolitan provinces—",
    core_meaning_bn: "বনী ইসরাঈলকে আটকাতে দেশজুড়ে সামরিক সমাবেশ",
    core_meaning_en: "Imperial military mobilization across metropolitan provinces",
    meta_bn: "রাষ্ট্রীয় শক্তির উন্মত্ত সমাবেশ",
    meta_en: "State mobilization and provincial conscription",
    lexicon_modern_notes: "fī l-madā'ini: throughout the administrative city-centers; hāshirīna: military summoners/mobilizers."
  },
  54: {
    modern_translation_bn: "(প্রোপাগান্ডা ছড়িয়ে বলল) 'নিশ্চয় এরা তো একটি ক্ষুদ্র, নগণ্য ও ছিন্নমূল দল (শিরযিমাতুন ক্বালীলূন - Shirdhimatun Qalīlūn);'",
    modern_translation_en: "[Broadcasting:] 'Indeed, these Hebrews are merely a fractional, insignificant band;'",
    core_meaning_bn: "বনী ইসরাঈলকে তুচ্ছ ও নগণ্য আখ্যা দিয়ে প্রোপাগান্ডা",
    core_meaning_en: "Dehumanizing rhetoric: framing the fleeing community as an insignificant faction",
    meta_bn: "রাজনৈতিক তাচ্ছিল্য ও বিভ্রান্তিকর প্রচার",
    meta_en: "Psychological belittlement and official propaganda",
    lexicon_modern_notes: "shirdhimatun qalīlūna: a fractured, numerically trivial remnant."
  },
  55: {
    modern_translation_bn: "'এবং তারা তাদের এই পলায়ন দ্বারা আমাদেরকে চরম ক্ষুব্ধ ও অপমানিত (লাগা'ইজূন - Laghā'izūn) করেছে;'",
    modern_translation_en: "'And indeed, they have severely provoked our imperial wrath;'",
    core_meaning_bn: "রাষ্ট্রের অহমিকা ক্ষুণ্ন হওয়ার ক্ষোভ প্রকাশ",
    core_meaning_en: "Wounded imperial pride: outrage at the defiance of subjugated subjects",
    meta_bn: "স্বৈরাচারের আহত অহংকার",
    meta_en: "Despotic indignation and fear of loss of face",
    lexicon_modern_notes: "laghā'izūna: enragers/provocateurs of royal indignity."
  },
  56: {
    modern_translation_bn: "'আর আমরা অবশ্যই এক সুশৃঙ্খল, সদা সতর্ক ও পূর্ণ সশস্ত্র বাহিনী (জামী'উন হাযিরূন - Jamī'un Hādhirūn)।'",
    modern_translation_en: "'While we are a disciplined, fully mobilized and vigilant multitude.'",
    core_meaning_bn: "সামরিক সতর্কতা ও আধিপত্যের দাম্ভিক প্রদর্শন",
    core_meaning_en: "Boast of full-scale military readiness and strategic vigilance",
    meta_bn: "সামরিক শক্তির অহমিকা",
    meta_en: "Militaristic chauvinism and state preparedness",
    lexicon_modern_notes: "jamī'un hādhirūna: an armed, fully mobilized and battle-ready coalition."
  },
  57: {
    modern_translation_bn: "ফলশ্রুতিতে আমি তাদেরকে (তাদের অজ্ঞাতে) তাদের সুরম্য উদ্যানরাজি ও প্রবাহমান প্রাকৃতিক ঝর্ণাধারা (উয়ূন - 'Uyūn) থেকে নিষ্ক্রান্ত ও বিতাড়িত করলাম;",
    modern_translation_en: "Thus We evicted them from their lush agricultural estates and subterranean springs;",
    core_meaning_bn: "ঐশ্বর্য ও প্রাকৃতিক সম্পদ থেকে ফেরাউন গোষ্ঠীর নির্বাসন",
    core_meaning_en: "Divine eviction of the ruling elite from their lavish fertile estates",
    meta_bn: "সম্পদ হারানোর ঐতিহাসিক সূচনা",
    meta_en: "Ecological and agrarian dispossession of the oppressor",
    lexicon_modern_notes: "akhrajnāhum: evicted/expelled them by their own reckless pursuit; jannātin wa-'uyūnin: irrigated agricultural gardens and freshwater aquifers."
  },
  58: {
    modern_translation_bn: "এবং তাদের সঞ্চিত বিপুল ধনভাণ্ডার (কুনূয - Kunūz) ও রাজকীয় সম্মানজনক মর্যাদাসম্পন্ন প্রাসাদসমূহ (মাক্বামিন কারীম - Maqāmin Karīm) থেকেও;",
    modern_translation_en: "And from accumulated treasury reserves and prestigious stations of sovereignty;",
    core_meaning_bn: "ধনভাণ্ডার ও রাজকীয় মর্যাদা থেকে বিচ্যুতি",
    core_meaning_en: "Dispossession of sovereign wealth and administrative authority",
    meta_bn: "ক্ষমতা ও সম্পদের অবলুপ্তি",
    meta_en: "Loss of accumulated capital reserves and elite status",
    lexicon_modern_notes: "kunūzin: accumulated bullion/treasure stores; maqāmin karīmin: noble executive estates."
  },
  59: {
    modern_translation_bn: "এভাবেই ঘটেছিল; এবং আমি বনী ইসরাঈলকে পরবর্তীতে সেই সমৃদ্ধ ভূখণ্ডের উত্তরাধিকারী (আওরাছ্নাহা - Awrathnāhā) করে দিয়েছিলাম।",
    modern_translation_en: "Even so; and We caused the formerly subjugated Children of Israel to inherit that legacy.",
    core_meaning_bn: "বনী ইসরাঈলকে শোষকদের সম্পদের উত্তরাধিকার দান",
    core_meaning_en: "Socioeconomic reversal: the enslaved inheriting the wealth of the oppressors",
    meta_bn: "ঐতিহাসিক ন্যায়বিচার ও ক্ষমতার পটপরিবর্তন",
    meta_en: "Historical dialectic and restorative inheritance for the oppressed",
    lexicon_modern_notes: "awrathnāhā: conferred as an intergenerational inheritance."
  },
  60: {
    modern_translation_bn: "অতঃপর ফেরাউনের সৈন্যরা সূর্যোদয়ের আলোকোজ্জ্বল সময়ে (মুশরিক্বীন - Mushriqīn) তাদের তীব্র গতিতে ধাওয়া করল।",
    modern_translation_en: "So they pursued them aggressively at the diurnal horizon of sunrise.",
    core_meaning_bn: "সূর্যোদয়ের সময় শত্রুবাহিনীর ক্ষিপ্র পশ্চাদ্ধাবন",
    core_meaning_en: "Military interception executed precisely at sunrise",
    meta_bn: "দিনের আলোয় মুখোমুখি হওয়ার চরম মুহূর্ত",
    meta_en: "Dawn military tactical interception",
    lexicon_modern_notes: "mushriqīna: at sunrise/illuminated by early dawn light."
  },
  61: {
    modern_translation_bn: "অতঃপর যখন দুই বাহিনী পরস্পরকে প্রত্যক্ষ করল, তখন মূসার সঙ্গীরা চরম আতঙ্কে চিৎকার করে উঠল, 'আমরা তো নিশ্চিতভাবেই আটকা পড়ে ধরা পড়ে গেলাম (লামুদরাকূন - Lamudrakūn)!'",
    modern_translation_en: "Then when the two hosts visually locked on each other, the companions of Moses cried in panic, 'We are irrevocably trapped and overtaken!'",
    core_meaning_bn: "দুই বাহিনীর মুখোমুখি হওয়া এবং অনুসারীদের চরম হতাশা",
    core_meaning_en: "Visual contact between forces and acute psychological panic of the pursued",
    meta_bn: "সংকটের চূড়ান্ত মুহূর্ত ও মানবিক দুর্বলতা",
    meta_en: "Existential crisis, encirclement panic, and visual contact",
    lexicon_modern_notes: "tarā'ā l-jam'āni: the two massive armies attained mutual line-of-sight; lamudrakūna: definitively intercepted and overtaken."
  },
  62: {
    modern_translation_bn: "মূসা দৃঢ়তার সাথে বলল, 'কখনোই নয় (কাল্লা - Kallā)! নিশ্চয় আমার সাথে আছেন আমার প্রতিপালক; তিনি অবিলম্বে আমাকে মুক্তির পথ প্রদর্শন (সাইয়াহদীন - Sayahdīn) করবেন।'",
    modern_translation_en: "Moses declared with absolute conviction: 'Never! Indeed, with me is my Sustainer; He will instantaneously guide me to safety!'",
    core_meaning_bn: "চূড়ান্ত সংকটে মুসার অটল বিশ্বাস ও পরিত্রাণের ভরসা",
    core_meaning_en: "Unshakable existential certitude: divine guidance in the face of imminent doom",
    meta_bn: "প্রশান্ত ঈমানী সাহস",
    meta_en: "Transcendent leadership and spiritual composure under siege",
    lexicon_modern_notes: "kallā: absolute ontological negation; inna ma'iya rabbī: my Sustainer is organically present with me; sayahdīni: will chart my escape route."
  },
  63: {
    modern_translation_bn: "তখন আমি মূসার প্রতি ওহী পাঠালাম, 'তোমার লাঠি দিয়ে সাগরে আঘাত কর'; ফলে সাগর তৎক্ষণাৎ বিদীর্ণ হয়ে বিভক্ত (ইনফালাক্বা - Infalaqa) হয়ে গেল এবং পানির প্রতিটি খণ্ড এক একটি সুবিশাল পর্বতপ্রাচীরের মতো (কাত-তাওদিল আজীম - Kat-Tawdil-'Azīm) খাড়া হয়ে দাঁড়িয়ে রইল!",
    modern_translation_en: "Then We revealed unto Moses: 'Strike the sea with your staff.' Thereupon it cleaved apart, and each divided water wall stood suspended like a colossal, towering mountain ridge!",
    core_meaning_bn: "সাগরের জলরাশি বিদীর্ণ হয়ে পর্বতের মতো দাঁড়িয়ে যাওয়ার হাইড্রোডাইনামিক অলৌকিকত্ব",
    core_meaning_en: "Hydrodynamic rupture: cleavage of the sea into standing vertical liquid massifs",
    meta_bn: "তরল বলবিদ্যা ও প্রাকৃতিক নিয়মের নিয়ন্ত্রণ",
    meta_en: "Fluid dynamics, hydraulic rift, and structural water suspension",
    lexicon_modern_notes: "fa-infalaqa: ruptured and bifurcated; kullu firqin: each divided hydrodynamic sector; kal-tawdi l-'azīm: like an immense solid geological mountain ridge."
  },
  64: {
    modern_translation_bn: "এবং আমি সেখানে অপর দলটিকেও (ফেরাউনের বাহিনীকে) একেবারে কাছাকাছি টেনে নিয়ে আসলাম;",
    modern_translation_en: "And We drew the other pursuing host right into that fatal breach;",
    core_meaning_bn: "শত্রুবাহিনীর ফাঁদের মুখে সমবেত হওয়া",
    core_meaning_en: "Tactical convergence: luring the pursuing army into the aqueous gorge",
    meta_bn: "অনিবার্য পরিণতির দিকে অন্ধ যাত্রা",
    meta_en: "Strategic baiting and blind military hubris",
    lexicon_modern_notes: "azlafnā: brought adjacent/funneled into proximity; al-ākharīna: the enemy pursuers."
  },
  65: {
    modern_translation_bn: "এবং আমি মূসাকে এবং তার সাথে যারা ছিল তাদের সকলকেই সম্পূর্ণরূপে উদ্ধার ও নিরাপদ (আনজায়না - Anjaynā) করলাম।",
    modern_translation_en: "And We delivered Moses and all those who were with him, without exception.",
    core_meaning_bn: "মুসা ও তাঁর সমগ্র জাতির অলৌকিক মুক্তি",
    core_meaning_en: "Flawless salvation of the entire liberated collective",
    meta_bn: "নিরপরাধদের পরম নিরাপত্তা",
    meta_en: "Total preservation of the oppressed demographic",
    lexicon_modern_notes: "anjaynā: extracted and preserved completely; ajma'īna: collectively and exhaustively."
  },
  66: {
    modern_translation_bn: "অতঃপর আমি অপর সীমালঙ্ঘনকারী দলটিকে উত্তাল জলরাশিতে নিমজ্জিত ও সম্পূর্ণ ডুবিয়ে (আগরাক্বনাল আখরীন - Aghraqnal-Ākharīn) ধ্বংস করলাম।",
    modern_translation_en: "Then We submerged and drowned the remaining hostile oppressors.",
    core_meaning_bn: "ফেরাউনের সেনাবাহিনীর সলিলসমাধি",
    core_meaning_en: "Hydrodynamic collapse: complete inundation and annihilation of the hostile forces",
    meta_bn: "পানির পুনরাগমনে চরম শাস্তি",
    meta_en: "Hydraulic collapse and catastrophic terminal drowning",
    lexicon_modern_notes: "aghraqnā: catastrophically drowned and submerged."
  },
  67: {
    modern_translation_bn: "নিশ্চয় এতে রয়েছে এক প্রামাণ্য মহানিদর্শন (আয়াত - Āyah); কিন্তু তাদের অধিকাংশ মানুষই বাস্তব সত্যে বিশ্বাসী (মু'মিনীন - Mu'minīn) ছিল না।",
    modern_translation_en: "Indeed, in that historic event is an undeniable evidentiary sign; yet most of them would not embrace conscious conviction.",
    core_meaning_bn: "ঐতিহাসিক নিদর্শনে শিক্ষা গ্রহণের ব্যর্থতা",
    core_meaning_en: "Historical empirical sign unheeded by the obstinate majority",
    meta_bn: "ইতিহাসের অন্ধ পুনরাবৃত্তি",
    meta_en: "Cognitive resistance to historical paradigms",
    lexicon_modern_notes: "la-āyatan: a conclusive empirical signpost."
  },
  68: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও অপ্রতিরোধ্য (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Invincible, the Bestower of restorative mercy.",
    core_meaning_bn: "রবের অপরাজেয় প্রতাপ ও অসীম অনুগ্রহ",
    core_meaning_en: "Invincible divine justice paired with profound compassion",
    meta_bn: "ন্যায়বিচার ও রহমতের পরম সাম্য",
    meta_en: "Coexistence of ultimate punitive justice and restorative mercy",
    lexicon_modern_notes: "al-'azīzu: the universally dominant; al-rahīmu: the restorative and benevolent."
  },
  69: {
    modern_translation_bn: "এবং তুমি তাদের কাছে ইবরাহীমের ঐতিহাসিক প্রামাণ্য বৃত্তান্ত (নাবা' - Naba') স্পষ্টভাবে পাঠ ও উপস্থাপন কর—",
    modern_translation_en: "And recount unto them the factual, profound narrative of Abraham—",
    core_meaning_bn: "ইব্রাহিম (আ.)-এর ঐতিহাসিক বৃত্তান্ত বর্ণনার নির্দেশ",
    core_meaning_en: "Transmission of Abraham's transformative empirical discourse",
    meta_bn: "যুক্তি ও প্রজ্ঞার ঐতিহাসিক উদাহরণ",
    meta_en: "Epistemological critique and dialectical monotheism",
    lexicon_modern_notes: "utlu: systematically narrate; naba-a: profound, transformative factual news."
  },
  70: {
    modern_translation_bn: "যখন সে তার পিতা ও তার সম্প্রদায়কে প্রশ্ন করল, 'তোমরা আসলে কিসের পূজা ও দাসত্ব (মা তা'বুদূন - Mā Ta'budūn) করছ?'",
    modern_translation_en: "When he challenged his father and his people: 'What is it that you worship and subjugate yourselves to?'",
    core_meaning_bn: "অন্ধ উপাসনার বিরুদ্ধে ইব্রাহিমের মৌলিক যৌক্তিক প্রশ্ন",
    core_meaning_en: "Socratic inquiry deconstructing inherited idolatry",
    meta_bn: "যুক্তিভিত্তিক ধর্মতত্ত্বের সূচনা",
    meta_en: "Rational scrutiny of unexamined cultural practices",
    lexicon_modern_notes: "mā ta'budūna: what objects do you serve with existential subjugation."
  },
  71: {
    modern_translation_bn: "তারা উত্তর দিল, 'আমরা জড় প্রতিমা ও মূর্তির (আসনাম - Asnām) পূজা করি এবং আমরা সর্বদা এদের ভক্তিতে অবিচল নিবেদিত (আকিফীন - 'Ākifīn) থাকি।'",
    modern_translation_en: "They responded, 'We worship inert idols, and we remain perpetually devoted in ritual attachment to them.'",
    core_meaning_bn: "জড় মূর্তিপূজার অন্ধ আনুগত্য স্বীকার",
    core_meaning_en: "Uncritical admission of ritualistic servitude to inanimate idols",
    meta_bn: "কুসংস্কারের জড়তা",
    meta_en: "Dogmatic inertia and psychological fixation on static effigies",
    lexicon_modern_notes: "aṣnāman: inanimate sculpted idols; 'ākifīna: obsessively ritualistic and devoted."
  },
  72: {
    modern_translation_bn: "ইবরাহীম জিজ্ঞেস করল, 'তোমরা যখন তাদেরকে সাহায্যের জন্য ডাক, তখন কি তারা তোমাদের সেই ডাক শ্রবণ করতে পারে (হাল য়াসমা'ঊনাকুম - Hal Yasma'ūnakum)?'",
    modern_translation_en: "Abraham probed, 'Can they perceive or hear you when you supplicate unto them?'",
    core_meaning_bn: "উপাস্যের শ্রবণেন্দ্রিয় ও সাড়া দানের ক্ষমতার যৌক্তিক নিরীক্ষা",
    core_meaning_en: "Empirical test: sensory perception and acoustic reception of the idols",
    meta_bn: "ইন্দ্রিয়হীন উপাস্যের অসারতা",
    meta_en: "Audit of sensory consciousness in worshipped objects",
    lexicon_modern_notes: "hal yasma'ūnakum: do they possess acoustic receptors or responsive capability."
  },
  73: {
    modern_translation_bn: "'কিংবা তারা কি তোমাদের কোনো কল্যাণ ও উপকার করতে পারে, অথবা কোনো অপকার ও ক্ষতি করতে পারে?'",
    modern_translation_en: "'Or can they confer any functional benefit upon you, or inflict any harm?'",
    core_meaning_bn: "লাভ-ক্ষতির ক্ষমতাহীন বস্তুর অসারতা প্রমাণ",
    core_meaning_en: "Functional utility test: complete absence of beneficial or harmful causal agency",
    meta_bn: "কার্যকারণহীন উপাসনার অযৌক্তিকতা",
    meta_en: "Causal impotence and absence of ecological or physical impact",
    lexicon_modern_notes: "yanfa'ūnakum aw yadurrūna: impart tangible welfare or generate entropy/harm."
  },
  74: {
    modern_translation_bn: "তারা কোনো যুক্তি না পেয়ে বলল, 'বরং আমরা আমাদের পূর্বপুরুষদেরকে এমনই করতে পেয়েছি (কাজালিকা ইয়াফ'আলূন - Kadhālika Yaf'alūn)।'",
    modern_translation_en: "Lacking all rational defense, they replied, 'Rather, we found our ancestral fathers doing precisely this!'",
    core_meaning_bn: "যুক্তিহীনতার মুখে অন্ধ পৈতৃক প্রথার আশ্রয়",
    core_meaning_en: "Intellectual surrender: appealing to ancestral dogma in lieu of empirical proof",
    meta_bn: "অন্ধ ঐতিহ্যবাদের মানসিক দাসত্ব",
    meta_en: "Ancestral bias, meme transmission, and uncritical traditionalism",
    lexicon_modern_notes: "wajadnā ābā'anā: psychological retreat into hereditary social habit."
  },
  75: {
    modern_translation_bn: "ইবরাহীম বলল, 'তবে কি তোমরা কখনো গভীর বিচারবুদ্ধি দিয়ে ভেবে দেখেছ তোমরা আসলে কীসের পূজা করছ—'",
    modern_translation_en: "Abraham reasoned, 'Have you then scrutinized with open eyes that which you have been persistently worshiping—'",
    core_meaning_bn: "ভ্রান্ত উপাসনার অন্ধত্ব দূর করার আহ্বান",
    core_meaning_en: "Urging deep cognitive examination of irrational objects of devotion",
    meta_bn: "সচেতন আত্মবিশ্লেষণের তাগিদ",
    meta_en: "Cognitive dissonance catalyst and critical self-evaluation",
    lexicon_modern_notes: "afara'aytum: have you analytically inspected and evaluated."
  },
  76: {
    modern_translation_bn: "'তোমরা এবং তোমাদের প্রাচীন অতীত পূর্বপুরুষরা?'",
    modern_translation_en: "'Both you and your remote ancestral generations?'",
    core_meaning_bn: "বর্তমান ও অতীত ঐতিহ্যের যৌক্তিক পুনর্বিবেচনা",
    core_meaning_en: "Extending rational audit across both contemporary society and ancient lineage",
    meta_bn: "ঐতিহ্যের সংস্কার ও সত্যের মাপকাঠি",
    meta_en: "Historical intergenerational scrutiny",
    lexicon_modern_notes: "ābā'ukumu l-aqdamūna: your chronological predecessors."
  },
  77: {
    modern_translation_bn: "'নিশ্চয় এই সকল মনগড়া উপাস্য আমার অস্তিত্বের চরম শত্রু, একমাত্র সমগ্র বিশ্বজগতের প্রতিপালক ও রব (রব্বুল আ'লামীন - Rabbul-'Ālamīn) ব্যতীত!'",
    modern_translation_en: "'Indeed, all of these false deities are absolute adversaries to my consciousness, except the Sustainer of all realms!'",
    core_meaning_bn: "মিথ্যা উপাস্যের সাথে সম্পূর্ণ সম্পর্কচ্ছেদ ও রবের কাছে আত্মসমর্পণ",
    core_meaning_en: "Categorical disavowal of false deities and exclusive allegiance to the cosmic Lord",
    meta_bn: "তাওহীদের চূড়ান্ত বিপ্লব",
    meta_en: "Radical ontological dissociation from idols",
    lexicon_modern_notes: "aduwwun lī: active systemic adversaries to rational consciousness."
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
console.log(`Successfully updated ${updatedCount} ayahs in Surah 26 Part 2.`);

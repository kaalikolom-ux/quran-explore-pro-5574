import fs from "node:fs";
import path from "node:path";

const surahPath = path.resolve("public/data/quran/surahs/2.json");
const surahData = JSON.parse(fs.readFileSync(surahPath, "utf-8"));

const newTranslations = {
  61: {
    bn: "যখন মহাজাগতিক চেইন অব কমান্ডের এই ডেটা প্যারামিটারটি কার্যকর করা হয়—যেখানে তোমরা দাবি করেছিলে: ‘হে মুসা, আমাদের বায়োলজিক্যাল ও নিউরাল সিস্টেম এই একক উচ্চ-মানের ও বিশুদ্ধ এনার্জি-ফুয়েলে (মান্না-সালওয়া) কন্টিনিউয়াস বাফারিং বা ধৈর্য (نَّصْبِرَ) ধারণ করতে পারছে না; সুতরাং আমাদের জন্য তোমার সিস্টেম আর্কিটেক্টের (রাব্ব) সাথে কোয়ান্টাম লিঙ্ক অ্যাক্টিভেট (فَادْعُ) করো—যিনি এই মাটির ভূত্বক (আরদ্) থেকে উৎপাদিত জটিল কার্বোহাইড্রেট ও স্থূল উদ্ভিজ্জ মৌলসমূহ (শাকসবজি, কাকড়ী, রসুন, ডাল, পেঁয়াজ) আমাদের ওএসে ইনপুট হিসেবে রিলিজ করবেন’। সে বলল: ‘তোমরা কি একটি উচ্চ-মানের ও পিউরিফাইড সিস্টেম এনার্জির (خير) পরিবর্তে একটি লো-গ্রেড এবং মেটাবলিক চাপ সৃষ্টিকারী ডাটা বা উপাদান (أَدْنَىٰ) এক্সচেঞ্জ করতে চাও? তবে তোমরা তোমাদের উচ্চ আত্মিক ডাইমেনশন থেকে একটি সাধারণ স্থূল সামাজিক সিস্টেমে বা মিশরে ডাউনগ্রেড (اهْبِطُوا) হও, তবেই তোমরা যা যা ডাটা রিকোয়েস্ট করেছ তা পেয়ে যাবে’। ফলস্বরূপ স্বয়ংক্রিয় নিয়মে তাদের সিস্টেমে ফ্রিকোয়েন্সি লস বা হীনমন্যতা (الذِّلَّةُ) এবং এনার্জি স্থবিরতা (الْمَسْكَنَةُ) লক হয়ে গেল এবং তারা মহাজাগতিক সোর্সের তৈরি বিপরীতমুখী ফিল্টারিং রি-অ্যাকশনের (غَضَبٍ) শিকার হলো। এটি একারণে যে—তারা সোর্স কোডের প্রমাণসমূহকে অবিরত ব্লক (يَكْفُرُونَ) করত এবং ডাটা-ডিকোডার বা নবীদের সিস্টেম থেকে ডিলিট বা অন্যায়ভাবে হত্যা করত; এটি তাদের প্রটোকল অমান্য করা এবং কন্টিনিউয়াস সিস্টেমের বাউন্ডারি লঙ্ঘনেরই (يَعْتَدُونَ) একটি স্বয়ংক্রিয় আউটপুট।",
    en: "And when this telemetry parameter of the cosmic chain-of-command was executed—wherein you claimed: 'O Moses, our biological and neural networks cannot maintain continuous buffering or operational tolerance (Nasbira) upon a single stream of high-grade, purified bio-energy (Mann and Salwa); invoke therefore for us a quantum transmission link (Fa-d'u) unto your Sustaining Architect (Rabb), that He may extract for us from the terrestrial lithosphere (Al-Ard) coarse vegetable biomass—its greens, cucumbers, garlic, lentils, and onions.' He responded: 'Would you exchange an optimized and purified systemic energetic stream (Khayr) for a lower-grade, metabolically taxing material payload (Adnaa)? Descend then (IhbiToo) into a base terrestrial socio-economic domain (Misran), and you shall indeed obtain the data inputs you requested.' Consequently, an automated frequency degradation / systemic humiliation (Al-Dhillah) and thermodynamic stagnation / poverty (Al-Maskanah) were locked upon them, and they drew upon themselves the inevitable corrective filtering feedback (Ghadab) from the Cosmic Source. This occurred because they persistently blocked and rejected (Yakfuroon) the verified data-tokens of Allah and unlawfully terminated the transmissions of divine signal decoders (the prophets); this was the deterministic feedback loop of their continuous system disobedience and boundary transgressions (Ya'tadoon)."
  },
  62: {
    bn: "নিশ্চয়ই বর্তমান টাইম-ফ্রেমে যারা সিস্টেমে এনরোল হয়েছে (آمَنُوا), এবং যারা ইহুদি নামক নোডে কনফিগারড, এবং যারা নাসারা বা ক্রিশ্চিয়ান সাব-সিস্টেমে রান করছে, এবং যারা সাবেঈন বা অন্য কোনো স্ট্রাকচারের অংশ—তাদের যেকেউ যদি এই ইউনিভার্সাল আদি সোর্স কোড (আল্লাহ) এবং সিস্টেমের চূড়ান্ত ডাটা-রিসেট টাইম-লাইনের (আল-ইয়াওমিল আখির) প্রতি নিখুঁতভাবে নিজেদের ফ্রিকোয়েন্সি সিঙ্ক (آمَنَ) করে এবং ইকোসিস্টেমে পজিটিভ ভারসাম্যমূলক কর্ম ইনপুট দেয় (عَمِلَ صَالِحًا); তবে তাদের জন্য নির্ধারিত রয়েছে এক অপ্টিমাইজড এনার্জি রিওয়ার্ড বা আউটপুট (أَجْرُهُمْ) যা তাদের সিস্টেম আর্কিটেক্টের (রাব্ব) কেন্দ্রীয় সার্ভারেই সংরক্ষিত; এবং তাদের ওএসে ভবিষ্যতের কোনো সিস্টেম-ক্র্যাশের ভয় থাকবে না এবং অতীতের কোনো ডাটা-লসের জন্য তাদের মনস্তাত্ত্বিক প্রসেসরে কোনো নেতিবাচক বিশৃঙ্খলা তৈরি হবে না।",
    en: "Indeed, those who have enrolled in systemic belief within the present runtime (Aamanoo), those who are configured as Jewish nodes, those operating within the Nazarene/Christian sub-architecture, and the Sabians or any other designated frameworks—whosoever establishes full cryptographic frequency alignment (Aamana) with the Universal Primordial Source Code (Allah) and the terminal System Reset Horizon (Al-Yawm Al-Aakhir), and continuously outputs stabilizing corrective energy into the planetary network (Amila Saalihan)—their optimized reward metric (Ajruhum) is securely preserved with their Sustaining Administrator (Rabb); and no fear of future systemic crashes shall overwhelm their operating core, nor shall any processing distress or entropy afflict them for past runtime states."
  },
  63: {
    bn: "যখন মহাজাগতিক চেইন অব কমান্ডের এই ডেটা প্যারামিটারটি কার্যকর করা হয়—যেখানে আমি তোমাদের সাথে প্রটোকল সিকিউরিটি ও চূড়ান্ত চুক্তি (مِيثَاقَكُمْ) সম্পাদন করেছিলাম এবং তোমাদের ডাইমেনশনের ওপর 'তূর' নামক হাই-এনার্জি কসমিক বাউন্ডারি বা পাহাড়ের তীব্র ইলেক্ট্রোম্যাগনেটিক ফিল্ডকে অভিকর্ষীয়ভাবে বা ফিজিক্যালি উচ্চতা (رَفَعْنَا) দিয়েছিলাম এবং নির্দেশ দিয়েছিলাম: ‘আমি তোমাদের যে সোর্স কোড বা নির্দেশিকা সরবরাহ করলাম তা সর্বোচ্চ শক্তি ও সিস্টেম-রেজিলিয়েন্স (بِقُوَّةٍ) দিয়ে নিজেদের ওএসে ধারণ করো এবং এর ভেতরের প্রতিটি ডাটা-প্যারামিটার সচল বা রিকল (اذْكُرُوا) রাখো, যাতে তোমরা নিজেদের সিস্টেমে ধ্বংসাত্মক এন্ট্রপি থেকে রক্ষা করতে পারো’।",
    en: "And when this systemic data parameter of the cosmic chain-of-command was initialized—wherein We established your architectural covenant and protocol security (Meethaaqakum), and elevated over your dimensional framework the Mount of At-Toor as an imposing, high-energy electromagnetic boundary field (Rafa'naa Fawqakumu Al-Toor), commanding: 'Hold fast with maximum systemic resilience and processing force (Bi-quwwatin) unto what We have downlinked to you, and continuously compute and recall (Udh-kuroo) its encoded parameters, that you may safeguard your architecture against destructive system entropy (Tattaqoon).'"
  },
  64: {
    bn: "অতঃপর তোমরা এত বড় সিস্টেম-লকিংয়ের পরেও মূল ফ্রিকোয়েন্সি থেকে বিচ্যুত বা মুখ ফিরিয়ে (تَوَلَّيْتُم) নিলে। অতঃপর মহাজাগতিক সোর্স কোডের (আল্লাহ) ডিফল্ট ইকোসিস্টেম ব্যাকআপ (فَضْلُ) এবং তাঁর বিশেষায়িত ভারসাম্য রক্ষাকারী ফিডব্যাক লুপ (رَحْمَتُهُ) যদি তোমাদের ওএসের ওপর অ্যাক্টিভেটেড না থাকত, তবে তোমরা অবশ্যই ক্রাশড বা সম্পূর্ণ ধ্বংসপ্রাপ্ত নোডে (الْخَاسِرُونَ) পরিণত হতে।",
    en: "Yet subsequent to that rigorous covenant lock, you defected and decoupled (Tawallaytum) your operational telemetry from the central frequency. Were it not for the default ecosystem backup buffer (Fadl) of the Cosmic Source Code (Allah) and His specialized stabilizing feedback loop (Rahmah) actively running over your OS, you would have irrevocably transitioned into fully crashed and lost terminal nodes (Al-Khaasireen)."
  },
  65: {
    bn: "আর তোমাদের ঐতিহাসিক মেমোরি ফাইলে অবশ্যই সেইসব নোডের ডাটা রেকর্ড (عَلِمْتُمُ) আছে—যারা তোমাদের মধ্যে 'সাবত' বা শনিবারে নির্ধারিত সিস্টেম-রিসেট ও ডেটা-বাফারিং প্রটোকলটি লঙ্ঘন (اعْتَدَوْا) করেছিল। অতঃপর স্বয়ংক্রিয় জেনেটিক ও মোরাল কোডিংয়ের ডিফল্ট নিয়মে আমি তাদের জন্য কমান্ড এক্সিকিউট করলাম: ‘তোমরা চেতনার স্তর থেকে সম্পূর্ণ বিচ্যুত, লাঞ্ছিত এবং অন্ধ অনুকরণকারী একটি লো-কগনিটিভ অ্যানিমেল মেকানিজম বা বানর সদৃশ আচরণগত স্তরে (قِرَدَةً خَاسِئِينَ) রূপান্তরিত বা রিগ্রেড (Regress) হও’।",
    en: "And you possess verified runtime logs and historical data records (Alimtum) of those among your lineage who violated the critical boundary protocols (I'tadaw) governing the Sabbath—the designated synchronization and system-buffering phase. Thereupon, by the deterministic laws of cognitive and behavioral regression, We executed the systemic command against them: 'Regress (Koonoo) into degraded, blind-mimicking, low-cognitive primate behavioral states (Qiradatan Khaasi'een).'"
  },
  66: {
    bn: "অতঃপর আমি এই ডাটা-কোলাপ্স বা আচরণগত রূপান্তরকে একটি চূড়ান্ত সিস্টেমিক ওয়ার্নিং বা প্রতিরোধক (نَكَالًا) হিসেবে সেট করলাম—যা তাদের সমসাময়িক টাইম-লাইনের এবং তাদের পরবর্তী বিবর্তনীয় জেনারেশনের জন্য একটি গাইডেন্স এবং নিজেদের সিস্টেমের বিপর্যয় থেকে রক্ষাকারী সত্তাদের (المتقين) জন্য একটি লিভিং ডেটাবেজ বা সচেতনতা।",
    en: "Thus We calibrated this behavioural collapse and cognitive regression as a definitive prophylactic deterrent and systemic warning (Nakaalan) for the runtime observers of their contemporary epoch and for subsequent evolutionary generations, and as an active living knowledge base and admonition for entropy-safeguarding nodes (Al-Muttaqeen)."
  },
  67: {
    bn: "যখন মহাজাগতিক চেইন অব কমান্ডের এই ডেটা প্যারামিটারটি কার্যকর করা হয়—যেখানে মুসা তার মানবগোষ্ঠীকে ইনফর্ম করেছিল: ‘নিশ্চয়ই মহাজাগতিক সোর্স কোড (আল্লাহ) তোমাদের নির্দেশ দিচ্ছেন যে, তোমরা যেন একটি সুনির্দিষ্ট বায়োলজিক্যাল এনার্জি নোড বা গাভীকে (بَقَرَةً) জবেহ বা সিস্টেম থেকে ডাউন (تَذْبَحُوا) করো’; তখন তারা তাদের ত্রুটিপূর্ণ লজিক দিয়ে বলল: ‘তুমি কি আমাদের এই ইনফরমেশনের মাধ্যমে কোনো প্রটোকল স্পুফিং বা উপহাস (هُزُوًا) করছ?’ সে রেসপন্স করল: ‘আমি মহাজাগতিক সোর্স কোডের সিকিউরিটি শিল্ডে রি-অ্যালাইন বা আশ্রয় (أَعُوذُ) নিচ্ছি—যেন আমি ডাটা-অ্যানালিটিক্সহীন কোনো অজ্ঞ বা জাহেল নোডে (الْجَاهِلِينَ) রূপান্তরিত না হই’।",
    en: "And when this telemetry parameter of the cosmic chain-of-command was executed—wherein node Moses announced to his community: 'Verily, the Cosmic Source Code (Allah) commands you to terminate / decommission a designated biological energy-node, a heifer (Baqarah)'; they replied with corrupt diagnostic logic: 'Do you treat us with protocol spoofing and mockery (Huzuwan)?' He responded: 'I seek architectural refuge within the security shield of the Cosmic Source Code against becoming one of the ignorant nodes who operate devoid of data-analytics (Al-Jaahileen).'"
  },
  68: {
    bn: "তারা বলল: ‘আমাদের জন্য তোমার সিস্টেম আর্কিটেক্টের (রাব্ব) কাছে ডাটা ক্ল্যারিফিকেশনের লিঙ্ক অ্যাক্টিভেট (ادْعُ) করো—যিনি আমাদের জন্য এর সুনির্দিষ্ট কনফিগারেশন প্যারামিটার স্পষ্ট ডিকোড (يُبَيِّن) করবেন’। সে বলল: ‘নিশ্চয়ই সোর্স কোড থেকে ডাটা রেসপন্স এসেছে যে—এটি এমন একটি বায়োলজিক্যাল মডেল যার সিস্টেম অতিরিক্ত ব্যবহারের কারণে পঙ্গু বা বৃদ্ধ (فَارِضٌ) নয় এবং যা একেবারেই অব্যবহৃত বা নতুন (بِكْرٌ) নয়; বরং এটি এই দুই প্যারামিটারের মধ্যবর্তী একটি অপ্টিমাইজড বা সুষম স্তরে (عَوَانٌ) ক্যালিব্রেটেড। অতএব, তোমাদের ওএসে যে কমান্ড ইনপুট দেওয়া হয়েছে—তা অবিলম্বে এক্সিকিউট (فَافْعَلُوا) করো’।",
    en: "They pleaded: 'Activate a query link (Ud'u) unto your Sustaining Architect on our behalf, that He may clarify and decode for us its exact architectural configuration (Yubayyin Lanaa Maa Hiya).' He replied: 'Indeed, the Source Code dictates that it must be a biological unit neither debilitated from extensive duty cycles (Faarid) nor juvenile and untested (Bikr), but balanced at an optimized midpoint (Awaan) between those parameters; therefore, promptly execute (Fa-if'aloo) the command input into your OS.'"
  },
  69: {
    bn: "তারা পুনরায় অতিরিক্ত কুয়েরি (Query) পাঠিয়ে বলল: ‘আমাদের জন্য তোমার সিস্টেম আর্কিটেক্টের কাছে লিঙ্ক অ্যাক্টিভেট করো—যিনি আমাদের স্পষ্ট জানাবেন এর অপ্টিক্যাল সিগন্যাল বা বাহ্যিক রঙ (لَوْنُهَا) কেমন’। সে ডিকোড করে বলল: ‘নিশ্চয়ই পরম সোর্স বলছেন যে—এটি এমন একটি বায়োলজিক্যাল সত্তা যার বাহ্যিক অপ্টিক্যাল ওয়েভলেন্থ বা রঙ তীব্র হলুদ (صَفْرَاءُ فَاقِعٌ), যা রিসিভারদের ভিজ্যুয়াল সেন্সরে বা দর্শকদের চোখে (النَّاظِرِينَ) একটি পজিটিভ সিগন্যাল বা মানসিক প্রশান্তি (تَسُرُّ) ট্রান্সমিট করে’।",
    en: "They submitted further redundant queries, stating: 'Transmit a diagnostic request unto your Sustaining Architect for us, to render distinct its exact optical chromatic profile (Lawnuhaa).' He clarified: 'Verily, the Supreme Source declares that it is a biological entity characterized by an intensely saturated golden-yellow wavelength (Safraa'u Faaqi'un), transmitting a high-valence, harmonizing aesthetic signal to the optical sensors of all visual observers (Tasurru Al-Naazireen).'"
  }
};

let updatedCount = 0;
for (const ayah of surahData.ayahs) {
  if (newTranslations[ayah.ayah]) {
    ayah.scientific_translation_bn = newTranslations[ayah.ayah].bn;
    ayah.scientific_translation_en = newTranslations[ayah.ayah].en;
    updatedCount++;
  }
}

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), "utf-8");
console.log(`✅ Successfully updated ${updatedCount} ayahs in ${surahPath}`);

// Update consistency points ledger
const ledgerPath = path.resolve("scripts/surah-2-consistency-points.json");
const ledger = JSON.parse(fs.readFileSync(ledgerPath, "utf-8"));

const segment8 = {
  range: "2:61-69",
  topic: "বায়োলজিক্যাল ফুয়েল রিগ্রেশন, ইউনিভার্সাল ফ্রিকোয়েন্সি সিঙ্ক, কসমিক বাউন্ডারি (তূর), লিম্বিক রিগ্রেশন (সাবত) ও প্যারাডাইম অব দ্য কাউ",
  consistency_4_82: "সূরা ৪:৮২ এর ফিল্টারিং মেকানিজম অনুযায়ী এই ৯টি আয়াত (২:৬১–৬৯) মানব মনস্তত্ত্ব, জৈবিক চাহিদা ও মহাজাগতিক আইনের এক অখণ্ড লজিক্যাল চেইন উপস্থাপন করে। ৬১ নম্বর আয়াতে বনী ইসরাইলের ওপর আল্লাহর 'গদব' বা অবমাননা কোনো ব্যক্তিসুলভ ক্রোধ নয়; বরং হাই-এনার্জি ডিভাইন ফুয়েল (মান্না-সালওয়া) বর্জন করে লো-গ্রেড মেটাবলিক উপাদান গ্রহণের ফলে তাদের সিস্টেমে সৃষ্ট স্বয়ংক্রিয় এন্ট্রপি ও ফ্রিকোয়েন্সি ড্রপ (জিল্লাহ ও মাসকানাহ)। ৬২ নম্বর আয়াতে যেকোনো ধর্মীয় লেবেলের ঊর্ধ্বে উঠে পরম সোর্স ও আখেরাতের টাইম-হরাইজনে ফ্রিকোয়েন্সি সিঙ্ক এবং পজিটিভ কর্মের মাধ্যমে ইউনিভার্সাল নাজাতের গাণিতিক নিশ্চয়তা দেওয়া হয়েছে—যা ৪:৮২ এর নিরপেক্ষতার প্রমাণ। ৬৩–৬৪ নম্বর আয়াতে তূর পর্বতের হাই-এনার্জি ফিল্ড দিয়ে কোভনেন্ট লক ও ডিফল্ট ইকোসিস্টেম ব্যাকআপের উল্লেখ রয়েছে। ৬৫ নম্বর আয়াতে শনিবারের বাউন্ডারি লঙ্ঘনে 'বানর হয়ে যাওয়া' কোনো অলৌকিক রূপকথা নয়; বরং প্রি-ফ্রন্টাল কর্টেক্সের নৈতিক কোড নষ্ট হয়ে আদিম লিম্বিক/প্রাইমেট ব্রেইনে কগনিটিভ রিগ্রেশন (Cognitive and Behavioral Regression)। পরিশেষে, ৬৭–৬৯ নম্বর আয়াতে মিশরের দীর্ঘ দাসত্ব থেকে অর্জিত গো-পূজার সাইকিক ম্যালওয়্যার ডিলিট করতে গাভী ধ্বংসের নির্দেশ এবং অতিরিক্ত কুয়েরি পাঠিয়ে (Query Friction) সিস্টেম জটিল করার মানবিক সাইকোলজি নিখুঁতভাবে উপস্থাপিত। সমগ্র বয়ান অভ্যন্তরীণভাবে ১০০% সংগতিপূর্ণ।"
};

const existingIndex = ledger.segments.findIndex(s => s.range === segment8.range);
if (existingIndex >= 0) {
  ledger.segments[existingIndex] = segment8;
} else {
  ledger.segments.push(segment8);
}

fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2), "utf-8");
console.log(`✅ Successfully updated 4:82 consistency ledger for range 2:61-69`);

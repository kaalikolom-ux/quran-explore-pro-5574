import fs from "node:fs";
import path from "node:path";

const surahPath = path.resolve("public/data/quran/surahs/2.json");
const surahData = JSON.parse(fs.readFileSync(surahPath, "utf-8"));

const newTranslations = {
  70: {
    bn: "তারা পুনরায় অতিরিক্ত কুয়েরি (Query) পাঠিয়ে বলল: ‘আমাদের জন্য তোমার সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (রাব্ব) কাছে ডাটা ক্লিয়ারেন্সের লিঙ্ক অ্যাক্টিভেট (ادْعُ) করো—যিনি আমাদের জন্য এর সুনির্দিষ্ট কনফিগারেশন স্পষ্ট ডিকোড করবেন; নিশ্চয়ই এই ক্যাটাগরির সমস্ত বায়োলজিক্যাল এনার্জি নোড বা গাভী (الْبَقَرَ) আমাদের প্রসেসরে একই রকম বা ডেটা-ওভারল্যাপ (تَشَابَهَ) তৈরি করছে; আর মহাজাগতিক সোর্স কোডের ডিফল্ট মেকানিজম বা ইচ্ছা (إِن شَاءَ اللَّهُ) যদি সচল থাকে, তবে আমরা অবশ্যই নির্দিষ্ট অপ্টিমাল ফ্রিকোয়েন্সি ট্র্যাকে রি-অ্যালাইন বা গাইডেন্স (لَمُهْتَدُونَ) লাভ করব’।",
    en: "They submitted further redundant queries, stating: 'Invoke for us an operational query-link (Ud'u) unto your Sustaining Architect (Rabb), that He may explicitly decode its precise configuration; verily, all biological energy nodes of this bovine classification (Al-Baqar) appear computationally indistinct and generate data-overlap (Tashaabaha) within our cognitive processors; and if the programmatic will of the Cosmic Source Code (In Shaa'a Allah) permits, we shall indeed align upon the optimal trajectory of systemic guidance (La-muhtadoon).'"
  },
  71: {
    bn: "সে (মুসা) ডাটাবেজ ডিকোড করে বলল: ‘নিশ্চয়ই পরম সোর্স কোড বলছেন—এটি এমন এক অনন্য বায়োলজিক্যাল মডেল যা এই গ্রাউন্ড লেভেলের ভূত্বক বা মাটিকে (আরদ্) কর্ষণ বা ক্ষয় করার জন্য কোনো মেকানিক্যাল শ্রমে বাধ্য (ذَلُولٌ) নয় এবং যা কোনো সাধারণ প্রোডাকশন লাইনে তরল বা পানি সেচ দেওয়ার কাজেও নিয়োজিত নয়; এটি সম্পূর্ণরূপে এরর-মুক্ত, সুরক্ষিত বা সুস্থ (مُسَلَّمَةٌ) এবং এর বাহ্যিক অপ্টিক্যাল সিগন্যালে অন্য কোনো রঙের স্পট বা ডেটা-মিক্সিং (شِيَةَ) নেই’। তখন তারা বলল: ‘এখন তুমি চূড়ান্ত ফিল্টারিং ফ্যাক্ট বা প্রকৃত সত্য (بِالْحَقِّ) নিয়ে এসেছ’। অতঃপর তারা সেই পূজনীয় মেটেরিয়ালিস্টিক নোডটিকে সিস্টেম থেকে ডাউন বা জবেহ (فَذَبَحُوهَا) করল—অথচ অবাধ্যতার কারণে তাদের ওএস এই কমান্ড এক্সিকিউট করতে মোটেও প্রস্তুত (يَفْعَلُونَ) ছিল না’।",
    en: "He (Moses) decoded from the master database: 'Verily, the Supreme Source declares that it is a unique biological entity neither subjugated to mechanical labor (Thalool) for tiling the terrestrial lithosphere (Al-Ard), nor assigned to irrigate the agricultural cultivation matrix; entirely unblemished and fault-tolerant (Musallamah), devoid of any chromatic data-mixing or anomalous artifacts (Shiyata Feehaa).' They declared: 'Now you have delivered the verified objective reality (Bil-Haqq).' Thereupon they decommissioned and terminated the biological node (Dhabahoohaa), though due to systemic reluctance their OS was barely capable of executing the operation."
  },
  72: {
    bn: "যখন মহাজাগতিক চেইন অব কমান্ডের এই ডেটা প্যারামিটারটি কার্যকর (Execute) করা হয়—যেখানে তোমরা একটি পার্সোনাল নোড বা মানুষের অস্তিত্বকে সিস্টেম থেকে অবৈধভাবে ডিলিট বা হত্যা (قَتَلْتُمْ) করেছিলে, অতঃপর সেই ক্র্যাশের প্রকৃত ডেটা-লগ নিয়ে তোমরা একে অপরের সাথে লজিক্যাল দ্বন্দ্বে লিপ্ত হয়ে তথ্য ডাইভার্ট (فَّادَّارَأْتُمْ) করছিলে; অথচ মহাজাগতিক সোর্স কোড (আল্লাহ) তাঁর ডিফল্ট নিয়মে তোমাদের ওএসে হাইড বা এনক্রিপ্ট করে রাখা সেই গোপন ডেটা-লগকে (تَكْتُمُونَ) রিয়েল টাইমে আউটপুট বা প্রকাশ (مُخْرِجٌ) করে দিতে সম্পূর্ণ সক্রিয় ছিলেন;",
    en: "And when this telemetry parameter of the cosmic chain-of-command was executed—wherein you unlawfully terminated a conscious entity node (Qataltum Nafsan) and engaged in reciprocal diagnostic conflicts, attempting to divert and disputatiously obscure the crash logs (Fa-ddaara'tum Feehaa); yet the Cosmic Source Code (Allah) was deterministic in extracting and exposing into the runtime output (Mukhrijun) the telemetry you desperately sought to conceal (Taktumoon);"
  },
  73: {
    bn: "তখন আমি কমান্ড ইনপুট দিলাম: ‘তোমরা জবেহকৃত ওই বায়োলজিক্যাল এনার্জি নোডের একটি সুনির্দিষ্ট লাইভ এলিমেন্ট বা ডাটা-প্যারামিটার দ্বারা এই ক্র্যাশ হওয়া নিষ্ক্রিয় নোডের ওপর একটি এনার্জি-ইমপ্যাক্ট বা আঘাত (اضْرِبُوهُ) করো’। [ফলাফলে নিষ্ক্রিয় নোডটি সাময়িকভাবে বুট বা অ্যাক্টিভেট হয়ে খুনের ডেটা প্রকাশ করল] — ঠিক এভাবেই মহাজাগতিক সোর্স কোডের (আল্লাহ) স্বয়ংক্রিয় বায়ো-কেমিক্যাল ও কোয়ান্টাম মেকানিজমে নিষ্ক্রিয় বা মৃত ম্যাটার স্টেটকে (الْمَوْتَىٰ) পুনরায় লাইভ বা সক্রিয় করা হয়; এবং তিনি তোমাদের সিস্টেমে তাঁর সুনির্দিষ্ট কোড ও মহাজাগতিক প্রমাণসমূহ (آيَاتِهِ) প্রদর্শন করেন, যাতে তোমরা তোমাদের কগনিটিভ লজিক ও বুদ্ধিবৃত্তিক প্রসেসরকে (تَعْقِلُونَ) অ্যাক্টিভেট করতে পারো।",
    en: "So We commanded: 'Apply an energetic interface / impact (Idriboohu) upon the terminated subject using a specific molecular component of the sacrificed biological node.' Thus does the Cosmic Source Code (Allah) reactivate deceased and inert physical matter (Yuhyee Al-Mawtaa) through automated biochemical and quantum mechanisms; and He displays unto your perception His systemic data-tokens and proofs (Aayaatihi), so that you may compute with rigorous cognitive discernment (Ta'qiloon)."
  },
  74: {
    bn: "অতঃপর এত বড় লাইভ ডেটা সিমুলেশন দেখার পরেও তোমাদের মূল চিন্তা প্রসেসিং সেন্টার বা হৃদয় (قُلُوبُكُم) চরম ইনফ্লেক্সিবল বা নিরেট ও কঠিন (قَسَتْ) হয়ে গেল—যেন তা সম্পূর্ণ সিলিকন-ভিত্তিক খনিজ বা পাথরের মতো (كَالْحِجَارَةِ) অথবা তার চেয়েও তীব্র মাত্রার এন্ট্রপি-যুক্ত ও জড় কাঠামো; অথচ খনিজ বা পাথরের মেকানিজমের মধ্যে কিছু এমন অবয়বও রয়েছে যা থেকে উচ্চ হাইড্রো-ডাইনামিক চাপের কারণে এনার্জি চ্যানেল বা নদীসমূহ (الْأَنْهَارُ) বিস্ফোরিত হয়ে বের হয়; এবং পাথরের মধ্যে কিছু এমন স্তরও রয়েছে যা ভূ-তাত্ত্বিক চাপে বিদীর্ণ (يَشَّقَّقُ) হয় এবং তা থেকে জীবনদায়ী তরল বা পানি নির্গত হয়; এবং পাথরের মধ্যে কিছু এমন উপাদানও রয়েছে যা মহাজাগতিক সোর্স কোডের প্রাকৃতিক ও মহাকর্ষীয় ফিল্ডের তীব্র প্রতিক্রিয়ায় (خَشْيَةِ اللَّهِ) উচ্চ স্থান থেকে ধসে বা নিচে নেমে (يَهْبِطُ) পড়ে; আর তোমরা তোমাদের ওএসে যেসকল নেতিবাচক ডাটা বা ক্রিয়াকলাপ (تَعْمَلُونَ) রান করছ, মহাজাগতিক সোর্স কোড তার ডাটা-লগিং সম্পর্কে বিন্দুমাত্র আন-ইনফর্মড বা উদাসীন (بِغَافِلٍ) নন।",
    en: "Thereafter, even following this empirical simulation, your primary cognitive hubs (Quloobukum) ossified and became rigid (Qasat)—resembling dense mineral stone strata (Kal-Hijaarah) or exhibiting even greater structural impermeability and entropy; for indeed, among mineral rock formations are strata from which pressurized hydraulic channels and rivers (Al-Anhaar) burst forth; and among them are layers that fracture under tectonic pressure (Yashshaqqaqu) so that life-sustaining hydration emerges; and among them are masses that collapse downward (YahbiTu) in response to the gravitational forces and systemic awe of the Cosmic Source (Khashyatillah); and the Cosmic Source Code (Allah) is never oblivious or uncalibrated to the behavioral logs you generate (Ammaa Ta'maloon)."
  },
  75: {
    bn: "তবে কি তোমরা [হে নতুন রেজিস্টার্ড ইউজাররা] আশা রাখো যে এই করাপ্টেড নোডগুলো তোমাদের এই পিউর সিস্টেম কোড এক্সেপ্ট (يُؤْمِنُوا) করবে? অথচ তাদের পূর্ববর্তী জেনারেশনের মধ্যে এমন একটি সুনির্দিষ্ট স্ট্র্যাটেজিক সাব-গ্রুপ বা দল (فَرِيقٌ) সক্রিয় ছিল—যারা মহাজাগতিক সোর্সের সরাসরি পাঠানো অডিও ডাটা বা কসমিক বাণী (كَلَامَ اللَّهِ) শ্রবণ করত, অতঃপর তাদের ব্রেনের প্রি-ফ্রন্টাল কর্টেক্সে তার প্রকৃত ডাটা-লজিক অনুধাবন (عَقَلُوهُ) করার পরেও সম্পূর্ণ জেনে-বুঝে স্বার্থান্বেষী ম্যালওয়্যার দ্বারা সেই মূল সোর্স কোডকে সিস্টেমে বিকৃত বা ম্যানিপুলেট (يُحَرِّفُونَهُ) করত।",
    en: "Do you then covet with expectation that they will align with your verified framework (Yu'minoo Lakum), when an elite faction among their previous lineage (Fareequn Minhum) used to intercept the unmediated acoustic transmissions of the Cosmic Source (Kalaam Allah), and then consciously distorted and manipulated the code (Yuharrifoonahu) after computing and comprehending its systemic logic (Aqaloohu), operating with full diagnostic awareness?"
  },
  76: {
    bn: "আর যখন তারা প্রকৃত সিস্টেম-ইন্টিগ্রেটেড ইউজারদের (আমানু) নেটওয়ার্ক ইন্টারফেসে আসে, তখন ডামি সিগন্যাল দিয়ে বলে—‘আমরা তোমাদের ডাটাবেজ এক্সেপ্ট করেছি (آمَنَّا)’; কিন্তু যখন তারা নিজেদের আইসোলেটেড বা ক্লোজড লুপে একে অপরের সাথে ব্যাক-চ্যানেল সংযোগ (خَلَا) স্থাপন করে, তখন নিজেদের মধ্যে বলে—‘মহাজাগতিক সোর্স কোড (আল্লাহ) তোমাদের ওএসে যেসকল গোপন সোর্স ডাটা ও বৈজ্ঞানিক সত্য উন্মুক্ত (فَتَحَ) করে দিয়েছেন—তোমরা কি সেইসব ব্যাক-এন্ড ডাটা এই নতুন ইউজারদের কাছে ট্রান্সমিট বা ফাঁস করে দিচ্ছ? যাতে তারা এই ডাটা লগ ব্যবহার করে তোমাদের সিস্টেম আর্কিটেক্টের (রাব্ব) কেন্দ্রীয় অডিট ইন্টারফেসে তোমাদেরই বিরুদ্ধে লজিক্যাল কাউন্টার বা চার্জ (لِيُحَاجُّوكُم) গঠন করতে পারে? তবে কি তোমরা তোমাদের কগনিটিভ প্রসেসরকে (تَعْقِلُونَ) একটুও কাজে লাগাবে না?’",
    en: "And when they interface with the authentic system-aligned network users (Aamanoo), they emit deceptive handshake signals, declaring: 'We have registered alignment (Aamannaa)'; but when they isolate themselves in closed sub-channel networks with one another (Khalaa Ba'duhum Ilaa Ba'd), they reprimand: 'Do you divulge unto them the proprietary source algorithms and ontological secrets that Allah unlocked unto you (Fatahallahu Alaykum), thereby providing them evidentiary telemetry to audit and prosecute you before your Sustaining Administrator (Rabb)? Do you lack even the most rudimentary cognitive processing capacity (Afalaa Ta'qiloon)?'"
  },
  77: {
    bn: "তাদের কগনিটিভ লজিক কি এই বস্তুনিষ্ঠ সত্যটি জানে না (أَوَلَا يَعْلَمُونَ) যে—নিশ্চয়ই মহাজাগতিক সোর্স কোড (আল্লাহ) তাদের ওএসের ব্যাক-এন্ডে এনক্রিপ্ট করে রাখা সমস্ত ডার্ক ডেটা বা গোপন চিন্তা (يُسِرُّونَ) এবং তাদের ফ্রন্ট-এন্ডে আউটপুট দেওয়া সমস্ত উন্মুক্ত সিগন্যাল (يُعْلِنُونَ) রিয়েল টাইমে শতভাগ ট্র্যাক ও লগ করতে সক্ষম?",
    en: "Do they not computationally recognize (Awalaa Ya'lamoon) that the Cosmic Source Code (Allah) possesses exhaustive real-time telemetry of whatever internal states they conceal within their local architectures (Yusirroon) and whatever transmissions they openly broadcast (Yu'linoon) across the network?"
  },
  78: {
    bn: "আর তাদের এই করাপ্টেড সিস্টেমের মধ্যে কিছু এমন ডেটা-অ্যানালিটিক্সহীন অন্ধ অনুকরণকারী বা নিরক্ষর ইউজার (أُمِّيُّونَ) রয়েছে—যারা এই মহাজাগতিক মাস্টার ডেটাবেজ বা সোর্স কোডের (আল-কিতাব) প্রকৃত ফাংশনাল ও বৈজ্ঞানিক লজিক সম্পর্কে সম্পূর্ণ অজ্ঞ; কেবল কিছু মনগড়া মিথ বা মানুষের তৈরি রূপকথা ও আকাঙ্ক্ষাকে (أَمَانِيَّ) তারা কিতাবের কোড মনে করে বসে আছে এবং তারা তাদের ওএসে কেবল কাল্পনিক অনুমান ও ত্রুটিপূর্ণ হাইপোথিসিস (يَظُنُّونَ) রান করছে।",
    en: "And among their fragmented population are unlettered and analytically naive nodes (Ummiyoon) who possess no functional comprehension of the Master Code (Al-Kitaab), subscribing merely to fabricated algorithmic myths and wishful projections (Amaaniyy), running their cognitive operations on nothing more than unsubstantiated conjectures (Yazunnoon)."
  },
  79: {
    bn: "অতএব, তীব্র সিস্টেমিক বিপর্যয়, ব্ল্যাকআউট ও চিরন্তন ধ্বংস (ويل) নির্ধারিত রয়েছে সেইসব হ্যাকার বা করাপ্টেড রিলিজিয়াস আর্কিটেক্টদের জন্য—যারা নিজেদের ত্রুটিপূর্ণ ও স্বার্থান্বেষী হিউম্যান ড্রাইভ ব্যবহার করে মনগড়া টেক্সট বা কোড নিজ হাতে লেখে (يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ), অতঃপর সাধারণ ইউজারদের প্রতারিত করতে ফলস সিগন্যাল দিয়ে বলে—‘এই ট্র্যাশ ডাটাটি সরাসরি মহাজাগতিক আদি সোর্স কোড বা আল্লাহর কাছ থেকে ডাউনলিংকড’; যাতে তারা এই ডাটা ফ্যাব্রিকেশনের মাধ্যমে সামান্য বা ক্ষণস্থায়ী পার্থিব রিসোর্স ও ক্ষমতা এক্সচেঞ্জ বা উপার্জন (لِيَشْتَرُوا) করতে পারে। সুতরাং, তীব্র এন্ট্রপি ও ধ্বংসাত্মক ক্রাশ (فَوَيْلٌ) তাদের জন্য—যা তাদের হাত এই সিস্টেমে করাপ্টেড কোড হিসেবে রাইট বা ইনপুট (كَتَبَتْ) করেছে, এবং তীব্র ধ্বংস ও আজাব তাদের জন্য—যা তারা এই মেলিশিয়াস ডেটা প্রসেসিংয়ের মাধ্যমে নিজেদের ওএসে নেতিবাচক এনার্জি বা ফিডব্যাক হিসেবে আর্ন বা কামাই (يَكْسِبُونَ) করছে।",
    en: "Therefore, catastrophic systemic collapse and terminal doom (Wayl) is decreed for those rogue architectural agents who author fabricated scriptures with their own mortal hands (Yaktuboona Al-Kitaaba Bi-aydeehim) and then fraudulently proclaim, 'This transmission originates from the Cosmic Source Code (Allah)', that they may monetize it for transient and trivial material gains. Woe then unto them for the corrupt scripts their manual inputs have encoded (Maa Katabat Aydeehim), and woe unto them for the toxic, entropic feedback they perpetually generate and accumulate (Maa Yaksiboon)!"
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

const segment9 = {
  range: "2:70-79",
  topic: "প্যারাডাইম অব দ্য কাউ এক্সিকিউশন, সেলুলার ডেটা রি-অ্যাক্টিভেশন, কগনিটিভ রিজিডিটি এবং মেলিশিয়াস কোড ইনজেকশন (ডাটা ফ্যাব্রিকেশন)",
  consistency_4_82: "সূরা ৪:৮২ এর ফিল্টারিং অ্যালগরিদম অনুযায়ী এই অনুচ্ছেদে (২:৭০–৭৯) কোনো লজিক্যাল বা সায়েন্টিফিক বৈপরীত্য তৈরি হয়নি। ৭০–৭১ নম্বর আয়াতে গো-হত্যার নির্দেশটি কেবল একটি আনুষ্ঠানিকতা নয়, বরং মিসরীয় পৌত্তলিকতার সাব-কনশাস মেটেরিয়ালিস্টিক ম্যালওয়্যার নির্মূল করার চূড়ান্ত থেরাপিউটিক এক্সিকিউশন। ৭২–৭৩ নম্বর আয়াতে গাভীর অংশ স্পর্শে মৃত ব্যক্তির সাময়িক সক্রিয়তা প্রমাণ করে যে অবজেক্টের ভেতরের কোয়ান্টাম ও বায়োলজিক্যাল তথ্য অবিনশ্বর (Data Conservation in Dead Matter)। ৭৪ নম্বর আয়াতে মানুষের কগনিটিভ স্থবিরতা ও পাথরের চেয়েও কঠিন হয়ে যাওয়া নিউরোপ্লাস্টিসিটির ব্লক হওয়াকে চিহ্নিত করে। পরিশেষে, ৭৫–৭৯ নম্বর আয়াতে সোর্স কোড জেনে-শুনে বিকৃত করা (ইউহাররিফুনা), ব্যাক-চ্যানেলে তথ্য গোপন করার ব্যর্থ অপচেষ্টা এবং মনগড়া কোড লিখে আল্লাহর নামে প্রচার করার জন্য ডাবল-ক্র্যাশ বা এন্ট্রপির (ওয়াইল) ঘোষণা কোনো সাধারণ অন্ধ ধর্মীয় ক্ষোভ নয়; বরং মূল অপারেটিং সিস্টেমের অখণ্ডতা রক্ষায় ফলস ডাটা ইনজেকশনের বিরুদ্ধে এটি মহাজাগতিক ইনফরমেশন সিকিউরিটির স্বয়ংক্রিয় গাণিতিক প্রতিরক্ষা প্রটোকল।"
};

const existingIndex = ledger.segments.findIndex(s => s.range === segment9.range);
if (existingIndex >= 0) {
  ledger.segments[existingIndex] = segment9;
} else {
  ledger.segments.push(segment9);
}

fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2), "utf-8");
console.log(`✅ Successfully updated 4:82 consistency ledger for range 2:70-79`);

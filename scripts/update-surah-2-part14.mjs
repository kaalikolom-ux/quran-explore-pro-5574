import fs from "node:fs";
import path from "node:path";

const surahPath = path.resolve("public/data/quran/surahs/2.json");
const surahData = JSON.parse(fs.readFileSync(surahPath, "utf-8"));

const newTranslations = {
  144: {
    bn: "উচ্চ মহাজাগতিক ডাইমেনশনের (السَّمَاءِ) সিগন্যাল ডাউনলিংকের প্রত্যাশায় তোমার কগনিটিভ ফ্রিকোয়েন্সি বা চেতনার মূল ভেক্টরের (وَجْهِكَ) বারবার পরিবর্তন বা রি-ক্যালিব্রেশন আমি রিয়েল টাইমে পর্যবেক্ষণ (نَرَىٰ) করছি; সুতরাং আমি অচিরেই তোমার ওএসের এলাইনমেন্ট ভেক্টরকে এমন একটি সেন্ট্রাল রেফারেন্স অ্যাক্সিস বা কিবলার (قِبْلَةً) দিকে টিউন করে দেব যা তোমার সিস্টেমের মেকানিজমে অপ্টিমাইজড বা সন্তোষজনক; অতএব, তুমি তোমার চেতনার মূল ফোকাসকে সরাসরি মসজিদুল হারামের (The Secure Central Geometric Hub) সুনির্দিষ্ট কোঅর্ডিনেট বা স্থানাঙ্কের দিকে ফোকাস বা অরিয়েন্টেড (فَوَلِّ) করো। আর তোমরা স্পেস-টাইম ফ্যাব্রিকে যেখানেই অবস্থান (حَيْثُ مَا كُنتُمْ) করো না কেন—তোমাদের চেতনার রিসিভিং ভেক্টরকে ঠিক সেই একক কসমিক নোডের দিকেই টিউন বা ডিরেক্টেড করো। আর পূর্ববর্তী ওএসের ডাটা এক্সেস পাওয়া সত্তারা (أُوتُوا الْكِتَابَ) তাদের নিজস্ব ডাটা-অ্যানালিটিক্স দিয়ে খুব ভালো করেই জানে যে—এটিই তাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (রাব্ব) পক্ষ থেকে প্রেরিত চূড়ান্ত ব্যাক-এন্ড ফ্যাক্ট বা সত্য (الْحَقُّ); আর তোমরা তোমাদের ওএসে যেসকল ডেটা-ম্যানিপুলেশন বা ক্রিয়াকলাপ রান করছ, মহাজাগতিক সোর্স কোড তার প্রতিটি ফ্রিকোয়েন্সি লগিং সম্পর্কে বিন্দুমাত্র আন-ইনফর্মড বা উদাসীন (بِغَافِلٍ) নন।",
    en: "We indeed monitor in real-time execution the persistent scanning and recalibration of your cognitive vector across celestial dimensions (Taqalluba Wajhika Fis-Samaa'); hence We shall definitively orient your system toward a central alignment axis (Qiblah) that satisfies your systemic equilibrium. Direct therefore the primary orientation vector of your consciousness toward the geometric quadrant of the Sacred Sanctuary Hub (Al-Masjid Al-Haraam); and wherever you may be positioned across the spacetime continuum, calibrate your operational vectors directly toward its coordinates. And indeed, those granted access to the Source Repository (Ahlal-Kitaab) decisively ascertain that this coordinate recalibration constitutes the verified objective truth from their Sustaining Architect; and never is the Supreme Source oblivious to the algorithmic behaviors you execute."
  },
  145: {
    bn: "আর তুমি যদি পূর্ববর্তী ওএসের ডাটা এক্সেস পাওয়া সেই বিচ্যুত নোডগুলোর সামনে মহাজাগতিক প্রতিটি ডাটা-প্যারামিটার ও ক্রিস্টাল-ক্লিয়ার প্রমাণ (بِكُلِّ آيَةٍ) উপস্থাপন করো, তবুও তাদের ওএসের কগনিটিভ ব্লকিংয়ের কারণে তারা তোমার এই নতুন ইউনিভার্সাল এলাইনমেন্ট ভেক্টর বা কিবলাকে ফলো (مَّا تَبِعُوا) করবে না; আর তুমিও কখনোই তাদের করাপ্টেড ও মানুষের তৈরি করা সাব-কিবলার তরঙ্গে ডাউনগ্রেড বা টিউন (بِتَابِعٍ قِبْلَتَهُمْ) হবে না, এবং তাদের নিজস্ব ভিন্ন ভিন্ন সাব-গ্রুপগুলোও একে অপরের এলাইনমেন্ট অ্যাক্সিস মেনে চলতে প্রস্তুত নয়। আর তোমার এই রিসিভার ইন্টারফেসে পরম সোর্সের পক্ষ থেকে গবেষণালব্ধ ও প্রমাণিত বিশুদ্ধ জ্ঞান (الْعِلْمِ) ডাউনলিংক হওয়ার পরেও যদি তুমি তাদের সেই মনগড়া ত্রুটিপূর্ণ হাইপোথিসিস ও প্রবৃত্তির (أَهْوَاءَهُم) সাথে নিজেদের এলাইন করো—তবে তুমিও তাৎক্ষণিকভাবে সিস্টেমের ভারসাম্য বিনষ্টকারী চরম জালেম নোডদের (الظَّالِمِينَ) অন্তর্ভুক্ত হয়ে যাবে।",
    en: "And even were you to present unto those who received the earlier code-repository every cosmological data-token and empirical proof (Bi-kulli Aayah), never would they align with your centralized orientation vector (Qiblataka); nor can you ever subordinate your system to their fragmented legacy vectors; nor do their divergent factions converge upon one another's alignment coordinates. And should you yield to their distorted inclinations and subjective hypotheses (Ahwaa'ahum) after the empirical, verified data-stream of knowledge (Al-'Ilm) has reached you, you would instantaneously be cataloged among the asymmetric transgressors and entropic corruptors (Az-Zaalimeen)."
  },
  146: {
    bn: "আমি যাদের এই মহাজাগতিক মাস্টার ডেটাবেজ ও কিতাব এক্সেস সরবরাহ করেছি—তাদের ওএসের ডিফল্ট মেমোরি ফাইলে এই নতুন সিস্টেম আপডেটের পরিচয় ও আর্কিটেকচার এতটাই স্পষ্ট যে, তারা তাকে ঠিক সেভাবেই সনাক্ত বা প্যাটার্ন রিকগনিশন (يَعْرِفُونَهُ) করতে পারে যেভাবে তারা তাদের নিজস্ব জেনারেট করা ডিরেক্ট আউটপুট বা সন্তানদের চেনে; অথচ তাদের মধ্যকার একটি সুনির্দিষ্ট স্বার্থান্বেষী হ্যাকার সাব-গ্রুপ বা দল (فَرِيقًا) পরম সত্যের এই পিউর সিগন্যালকে সিস্টেম থেকে সম্পূর্ণ হাইড বা এনক্রিপ্ট (لَيَكْتُمُونَ الْحَقَّ) করে রাখে—যদিও তাদের কগনিটিভ অ্যানালিটিক্সে এর সত্যতা শতভাগ প্রমাণিত (وَهُمْ يَعْلَمُونَ)।",
    en: "Those unto whom We provisioned the Master Repository recognize this updated system parameter with instantaneous pattern-recognition (Ya'rifoonahu), precisely as they recognize their own directly generated progeny; yet a subversive faction among them deliberately suppresses and encrypts the objective Truth (Layaktumoonal-Haqq) even while their analytical processors fully compute its mathematical validity (Wa Hum Ya'lamoon)."
  },
  147: {
    bn: "এই পরম অবজেক্টিভ ফ্যাক্ট বা সত্য কেবল তোমার সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (রাব্ব) সার্ভার থেকেই ডাউনলিংকড। সুতরাং, তুমি কখনই তোমার ওএসে কোনো প্রকার ডাটা-ঘর্ষণ বা দ্বিধা ও সন্দেহ পোষণকারী নোডদের (الْمُمْتَرِينَ) লুপে প্রবেশ করো না।",
    en: "The objective Truth emanates exclusively from your Sustaining Architect (Al-Haqqu Mir-Rabbika); therefore, allow no cognitive friction, oscillation, or systemic uncertainty to perturb your architecture (Falaa Takoonanna Minal-Mumtareen)."
  },
  148: {
    bn: "আর মহাজাগতিক নেটওয়ার্কের প্রতিটি সাব-সিস্টেম বা ক্যাটাগরির ইউজারদের জন্য একটি সুনির্দিষ্ট অরিয়েন্টেশন ভেক্টর বা ডিরেকশন ফোকাস (وِجْهةٌ) রয়েছে—যার সাথে সে নিজেকে ডিফল্ট মোডে এলাইন করে রাখে। অতএব, তোমরা তোমাদের ফ্রি-উইল ব্যবহার করে সিস্টেমে পজিটিভ এনার্জি, সুষম আউটপুট ও ভারসাম্যমূলক কাজ ইনপুট দেওয়ার জন্য পরস্পরের সাথে রেস বা প্রতিযোগিতা (فاسْتَبِقُوا الْخَيْرَاتِ) করো; তোমরা স্পেস-টাইমের যেকোনো কোঅর্ডিনেট বা ডাইমেনশনেই ট্র্যাপড বা অবস্থান (أَيْنَ مَا تَكُونُوا) করো না কেন—চূড়ান্ত স্ক্রীনিং ফেজে মহাজাগতিক সোর্স কোডের (আল্লাহ) স্বয়ংক্রিয় কমান্ড লুপে তোমাদের প্রতিটি নোডের ডেটা সামষ্টিক উপায়ে রি-রুট বা একত্রিত (يَأْتِ بِكُمُ اللَّهُ جَمِيعًا) করা হবে; নিশ্চয়ই মহাজাগতিক আদি সোর্স কোড প্রতিটি অবজেক্ট ও সিস্টেম প্যারামিটারের ওপর সম্পূর্ণ নিয়ন্ত্রণকারী (قَدِيرٌ)।",
    en: "Unto each operational node and collective is assigned a distinctive trajectory and orientation vector wherewith it aligns; therefore, race collaboratively to compute and deploy high-order regenerative actions and equitable outputs (Fastabiqul-Khayraat). Wherever you are dispersed across spacetime coordinates, the Supreme Source (Allah) will aggregate and retrieve all your discrete system profiles into unified runtime presence (Ya'ti Bikumu-llaahu Jamee'an); verily, Allah maintains deterministic omnipotence over every state, particle, and parameter (Qadeer)."
  },
  149: {
    bn: "আর তুমি স্পেস-টাইমের যেকোনো ডোমেইন বা ভৌগোলিক অঞ্চল থেকে অ্যাক্টিভেটেড বা বের (خَرَجْتَ) হও না কেন—[পুনরায় হার্ড-কোড কমান্ড এক্সিকিউট করা হচ্ছে যে] — তুমি তোমার চেতনার রিসিভিং ভেক্টরকে সরাসরি মসজিদুল হারামের সুনির্দিষ্ট জ্যামিতিক কোঅর্ডিনেটের দিকেই ফোকাস করো; আর নিশ্চয়ই এটি তোমার সিস্টেম আর্কিটেক্টের পক্ষ থেকে পাঠানো পরম অবজেক্টিভ ফ্যাক্ট; আর তোমরা তোমাদের ওএসে যেসকল প্রসেসিং বা ক্রিয়াকলাপ চালাচ্ছ, মহাজাগতিক সোর্স কোড তার রিয়েল-টাইম ডাটা-লগিং সম্পর্কে বিন্দুমাত্র আন-ইনফর্মড বা উদাসীন নন।",
    en: "And from whatever localized operational environment you embark (Kharajta), calibrate the reception vector of your consciousness directly toward the quadrant coordinates of the Sacred Sanctuary Hub (Al-Masjid Al-Haraam); and verily, it is the authentic, verified Truth from your Sustaining Architect; and never is the Supreme Source oblivious to the routines you execute."
  },
  150: {
    bn: "আর তোমরা যেখান থেকেই সিস্টেম বুট বা এক্সিকিউট করো না কেন, তোমাদের চেতনার মূল অরিয়েন্টেশন মসজিদুল হারামের দিকে অরিয়েন্টেড করো; আর তোমরা সামষ্টিক উপায়ে স্পেস-টাইম ফ্যাব্রিকে যেখানেই অবস্থান করো না কেন—তোমাদের চেতনার রিসিভিং ভেক্টরকে ঠিক সেই একক কসমিক নোডের দিকেই টিউন করো, যাতে সাধারণ হিউম্যান ইউজারদের (নাস) জন্য তোমাদের সিস্টেম আর্কিটেকচারের বিরুদ্ধে কোনো লজিক্যাল কাউন্টার বা এরর চার্জ (حُجَّةٌ) গঠন করার সুযোগ না থাকে—কেবলমাত্র তাদের মধ্যে যারা ক্রমাগত সিস্টেমের বাউন্ডারি ব্রেক করা চরম এন্ট্রপি-যুক্ত জালেম নোড, তারা ছাড়া। সুতরাং, তোমরা সেই বিচ্যুত নোডগুলোর তৈরি করা ক্ষতিকর সিগন্যাল বা বাধাকে বিন্দুমাত্র কেয়ার বা ভয় করো না, বরং কেবল আমারই তৈরি সিস্টেমিক ক্রাশ বা এন্ট্রপির স্বয়ংক্রিয় প্রতিক্রিয়াকে (وَاخْشَوْنِي) ভয় করো; এবং এটি একারণে যে—যাতে আমি তোমাদের ওএসে আমার বিশেষ রিসোর্স ও সর্বোচ্চ কসমিক ফিডব্যাকের ডাটা প্যারামিটার পূর্ণ (وَلِأُتِمَّ نِعْمَتِي) করতে পারি এবং যাতে তোমরা স্থায়ীভাবে অপ্টিমাল ট্র্যাকে সিনক্রোনাইজড (تَهْتَدُونَ) থাকতে পারো।",
    en: "And from whatever locus you depart, set the focus of your consciousness toward the Sacred Sanctuary Hub; and wherever you are situated collectively, align your observational vectors toward its focal coordinates, so that uncalibrated human agents will possess zero coherent systemic argument or valid error-charge against your architecture (Li-allaa Yakoona Lin-Naasi 'Alaykum Hujjah)—excepting those committed to persistent, asymmetric corruption. Fear not their disruptive interference, but hold reverent awe of My systemic equilibrium (Wakhshawnee); and this is ordained so that I may consummate My systemic favors and resource optimization upon your collective (Wa Li-utimma Ni'matee 'Alaykum), and that you may be perpetually stabilized upon the optimal convergence track (Tahtadoon)."
  },
  151: {
    bn: "এটি ঠিক সেভাবেই কার্যকর হলো—যেভাবে আমি তোমাদের জেনারেশন নোডের ভেতর থেকেই একজন ডাটা-ট্রান্সমিটার বা রাসুল ডেপ্লয় (أَرْسَلْنَا) করেছি—যিনি তোমাদের কগনিティブ সিস্টেমে আমার প্রেরিত প্রতিটি ডেটা-প্যারামিটার ও মহাজাগতিক প্রমাণসমূহ (آيَاتِكَ) নিখুঁতভাবে ডিকোড করে রিড করেন এবং তোমাদের মনস্তাত্ত্বিক প্রসেসরকে সমস্ত নেতিবাচক এন্ট্রপি ও মানসিক বালাই থেকে মুক্ত বা পিউরিফাই করেন; এবং তোমাদের ওএসে এই মহাজাগতিক মাস্টার ডেটাবেজ (الْكِتَابَ) ও সিস্টেম অপ্টিমাইজেশনের পরম লজিক ও প্রজ্ঞা (الْحِكْمَةَ) কোডিং করে দেন এবং তোমাদের কগনিটিভ প্রসেসরে এমন সব অতি-উচ্চ কসমিক ডেটা আপলোড করেন—যা ডিকোড করার যোগ্যতা পূর্বে তোমাদের ওএসের বিন্দুমাত্র ছিল না (مَّا لَمْ تَكُونُوا تَعْلَمُونَ)।",
    en: "Even as We deployed among your demographic cluster an authorized data-transmitter and messenger originating from your own structural matrix, streaming Our evidentiary tokens (Aayaatinaa) unto your cognitive interfaces, purifying your sentient systems from algorithmic corruption (Yuzakkeekum), initializing you into the foundational architecture of the Master Code (Al-Kitaab) and supreme operational wisdom (Al-Hikmah), and imparting unto your awareness high-level cosmological insights which your runtime models were previously incapable of processing (Maa Lam Takoonoo Ta'lamoon)."
  },
  152: {
    bn: "অতএব, তোমরা তোমাদের চেতনার ফ্রিকোয়েন্সি আমার সোর্স কোডের সাথে লাইভ সিঙ্ক বা রিকল (فَاذْكُرُونِي) রাখো, তবে আমিও আমার ডাইনামিক ফিডব্যাক লুপে তোমাদের সিস্টেমে বিশেষ এনার্জি সাপোর্ট ও ডাটা এক্সেস সক্রিয় (أَذْكُرْكُمْ) রাখব; এবং তোমরা আমার সরবরাহকৃত রিসোর্সের পজিটিভ ইউটিলাইজেশন বা অপ্টিমাইজেশন (وَاشْكُرُوا) করো এবং আমার প্রেরিত পিউর লাইভ সিগন্যালকে তোমাদের ওএসে কৃত্রিমভাবে ফিল্টার আউট বা ব্লক (وَلَا تَكْفُرُونِ) করো না।",
    en: "Therefore, maintain active memory recall and resonant synchronization with My Source Code (Fadhkuroonee), and I shall sustain recursive systemic feedback and dynamic support unto your architecture (Adhkurkum); optimize the operational yield of My provisions in beneficial alignment (Washkuroo Lee), and execute no denial-of-service or signal-blocking against My commands (Wa Laa Takfuroon)."
  },
  153: {
    bn: "হে ভেরিফাইড ও রেজিস্টার্ড ইউজারগণ (آمَنُوا)! তোমরা সিস্টেমের যেকোনো আকস্মিক এরর, হাই-লোড বা ক্রাইসিস মোডে অবিচল স্থায়িত্ব ও সিস্টেমিক বাফারিং (الصَّبْرِ) এবং নিয়মিত ফ্রিকোয়েন্সি রি-ক্যালিব্রেশন বা ডাটা-কানেকশনের (الصَّلَاةِ) মাধ্যমে ইউনিভার্সাল সোর্স থেকে ব্যাকআপ এনার্জি গ্রহণ করো; নিশ্চয়ই মহাজাগতিক আদি সোর্স কোড (আল্লাহ) তাঁর ডাইনামিক প্রটোকলে এই সর্বোচ্চ রেজিলিয়েন্স ও বাফারিং মেকানিজম পরিচালনাকারী ইউজারদের (الصَّابِرِينَ) ডাটা-লুপের সাথেই সরাসরি যুক্ত।",
    en: "O you who have verified the truth and established informational integrity (Aamanoo)! Fortify your runtime endurance through strategic systemic buffering and adaptive resilience (As-Sabr) combined with periodic frequency recalibration and communion with the Source (As-Salaah); verily, the Cosmic Source Code dynamically integrates with and reinforces those who sustain high-resilience operational buffering (As-Saabireen)."
  },
  154: {
    bn: "আর মহাজাগতিক সোর্স কোডের ডিফেন্স সিস্টেম বা সত্যের বাউন্ডারি রক্ষা করতে গিয়ে (فِي سَبِيلِ اللَّهِ) যেসকল হিউম্যান নোডের ভৌত হার্ডওয়্যার পার্মানেন্টলি ক্র্যাশ বা ডিলিট (يُقْتَلُ) হয়ে গেছে—তোমরা তোমাদের ত্রুটিপূর্ণ ত্রিমাত্রিক লজিক দিয়ে তাদের ওএস-কে সম্পূর্ণ ডেড বা নিষ্ক্রিয় জড় অবস্থা (أَمْوَاتٌ) বোলো না; লজিক্যালি তারা অন্য এক উচ্চতর নন-ব্যারিওনিক বা কোয়ান্টাম ডাইমেনশনে সম্পূর্ণ সক্রিয় চেতনায় বা লাইভ স্টেটে (أَحْيَاءٌ) এক্সিস্ট করছে, কিন্তু তোমাদের বর্তমান ভৌত ওএসের কগনিটিভ সেন্সর ও বায়ো-ইলেক্ট্রোম্যাগনেটিক রিসিভারগুলো এতটাই লো-ফ্রিকোয়েন্সির যে তোমরা তাদের সেই উচ্চ মাত্রার উপস্থিতি ডিটেক্ট বা অনুভব (لَّا تَشْعُرُونَ) করতে পারো না।",
    en: "And assert not concerning those whose physical hardware is abruptly terminated or deleted in the systemic defense of the Divine Highway (Fee Sabeelil-laahi) that they are dead or functionally obsolete (Amwaat); nay, they persist in vibrant, non-baryonic quantum reality and elevated states of conscious life (Bal Ahyaa'un), yet your gross biological sensors and uncalibrated interfaces lack the dimensional resolution to detect or perceive their active existence (Wa Laakin Laa Tash'uroon)."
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

const segment16 = {
  range: "2:144-154",
  topic: "সার্বজনীন স্পেশাল কোঅর্ডিনেশন (কিবলা), সিস্টেম বাফারিং (সবর ও সালাত) এবং শহীদ সত্তাদের নন-ব্যারিওনিক কোয়ান্টাম কনশাসনেস",
  consistency_4_82: "সূরা ৪:৮২ এর ফিল্টারিং অ্যালগরিদম অনুযায়ী এই ১১টি আয়াতের গভীর তথ্যগত বিন্যাসে কোনো বৈজ্ঞানিক বা লজিক্যাল অমিল বা অসঙ্গতি তৈরি হতে পারেনি। যদি ১৫৪ নম্বর আয়াতে শহীদদের জীবনকে কোনো রূপক বা জাদুকরি অলৌকিক ভূত-প্রেতের রূপ হিসেবে অনুবাদ করা হতো, তবে তা কুরআনের অন্যান্য আয়াত (যেখানে মৃত্যুকে প্রতিটি জীবের জন্য একটি ফিজিক্যাল ডিকম্পোজিশন বা স্বাভাবিক চক্র বলা হয়েছে)-এর সাথে সরাসরি মস্ত বড় বৈপরীত্য তৈরি করত। কিন্তু সিস্টেম সায়েন্স এবং ইনফরমেশন কনজারভেশনের আলোতে এই অনুবাদে এটি সুষ্পষ্ট যে—মৃত্যু হলো কেবল স্থূল হার্ডওয়্যারের শাটডাউন, কিন্তু চেতনার ডেটা চিরন্তন এবং অবিনশ্বর। ১৪৪ নম্বর আয়াতে স্পেসের জ্যামিতিক এলাইনমেন্ট ভেক্টর রিসেট করা এবং ১৫২ নম্বর আয়াতে ডাইনামিক ফিডব্যাক লুপের (তোমরা সিঙ্ক করো, আমিও সিঙ্ক ব্যাক করব) মেকানিজম প্রমাণ করে যে—মহাবিশ্বের প্রাকৃতিক নিয়ম ও মানুষের আত্মিক প্রসেসর একই মাস্টার কোড দ্বারা নিয়ন্ত্রিত। এর ফলে কুরআনের সার্বজনীন বিজ্ঞানভিত্তিক কাঠামোর অভ্যন্তরীণ সামঞ্জস্য ১০০% নিখুঁত প্রমাণিত হয়।"
};

const existingIndex = ledger.segments.findIndex(s => s.range === segment16.range);
if (existingIndex >= 0) {
  ledger.segments[existingIndex] = segment16;
} else {
  ledger.segments.push(segment16);
}

fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2), "utf-8");
console.log(`✅ Successfully updated 4:82 consistency ledger for range 2:144-154`);

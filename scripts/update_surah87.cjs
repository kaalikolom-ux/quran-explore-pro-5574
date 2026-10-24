const fs = require('fs');
const path = require('path');

const surah87Data = {
  1: {
    conventional_bn: "তুমি তোমার মহান রবের নামের পবিত্রতা ঘোষণা করো।",
    meta_bn: "সর্বোচ্চ সিস্টেম আর্কিটেক্টের আইডি ও সিগন্যাল ব্রডকাস্ট",
    meta_en: "Supreme System Architect Identity & Signal Broadcast",
    scientific_translation_bn: "তুমি তোমার সর্বোচ্চ সিস্টেম আর্কিটেক্টের (رَبِّكَ الْأَعْلَى) সিস্টেমিক আইডি (اسْمَ)-কে সিগন্যাল ফ্রিকোয়েন্সি রিফাইন ও ব্রডকাস্ট (سَبِّحِ) করো [অর্থাৎ, আল্লাহর নামের পবিত্রতা ঘোষণা করো]।",
    scientific_translation_en: "Refine and broadcast the signal frequency (سَبِّحِ) of the systemic identity (اسْمَ) of your Supreme Root Architect (رَبِّكَ الْأَعْلَى)."
  },
  2: {
    conventional_bn: "যিনি সৃষ্টি করেছেন ও সুগঠিত করেছেন।",
    meta_bn: "সিস্টেমিক ক্রিয়েশন ও ক্যালিব্রেশন প্রটোকল",
    meta_en: "Systemic Creation & Calibration Protocol",
    scientific_translation_bn: "যিনি ক্রিয়েট (خَلَقَ) করেছেন ও ক্যালিব্রেটেড (فَسَوَّىٰ) করেছেন [অর্থাৎ, সৃষ্টি ও সুগঠিত করেছেন]।",
    scientific_translation_en: "Who engineered and created the baseline code (خَلَقَ) and flawlessly calibrated its equilibrium (فَسَوَّىٰ)."
  },
  3: {
    conventional_bn: "এবং যিনি পরিমাণ (ভাগ্য) নির্ধারণ করেছেন ও পথপ্রদর্শন করেছেন।",
    meta_bn: "প্রি-ডিফাইন্ড সিস্টেম ভেরিয়েবল ও নেভিগেশন গাইডেন্স",
    meta_en: "Pre-Defined System Variables & Navigation Guidance",
    scientific_translation_bn: "এবং যিনি প্রি-ডিফাইন্ড সিস্টেম ভেরিয়েবল (قَدَّرَ) সেট করেছেন ও নেভিগেশন গাইডেন্স (فَهَدَىٰ) দিয়েছেন [অর্থাৎ, ভাগ্য নির্ধারণ ও পথপ্রদর্শন করেছেন]।",
    scientific_translation_en: "And Who pre-configured the deterministic system variables (قَدَّرَ) and downlinked the navigational guidance algorithms (فَهَدَىٰ)."
  },
  4: {
    conventional_bn: "এবং যিনি (জমিন থেকে) তৃণলতা উৎপন্ন করেছেন।",
    meta_bn: "বায়ো-ডেটা স্প্রাউট আউটপুট ও ইকোলজিক্যাল ডেপ্লয়মেন্ট",
    meta_en: "Bio-Data Sprout Output & Ecological Deployment",
    scientific_translation_bn: "এবং যিনি বায়ো-ডেটা স্প্রাউট (الْمَرْعَىٰ)-কে আউটপুট (أَخْرَجَ) করেছেন [অর্থাৎ, তৃণলতা উৎপন্ন করেছেন]।",
    scientific_translation_en: "And Who generated and deployed the bio-data vegetation sprouts (الْمَرْعَىٰ) from the planetary substrate (أَخْرَجَ)."
  },
  5: {
    conventional_bn: "অতঃপর তাকে কালো আবর্জনায় পরিণত করেছেন।",
    meta_bn: "ডেটা-ডিপ্লিটেড ফ্র্যাগমেন্ট ও এন্ট্রপিক ট্রানজিশন",
    meta_en: "Data-Depleted Fragmentation & Entropic Decay",
    scientific_translation_bn: "অতঃপর তাকে ডেটা-ডিপ্লিটেড ফ্র্যাগমেন্ট (غُثَاءً أَحْوَىٰ)-এ রূপান্তরিত (فَجَعَلَهُ) করেছেন [অর্থাৎ, কালো আবর্জনায় পরিণত করেছেন]।",
    scientific_translation_en: "Then subsequently transformed it into blackened, data-depleted organic debris (غُثَاءً أَحْوَىٰ) through entropic decay."
  },
  6: {
    conventional_bn: "আমি তোমাকে পড়াবো, অতঃপর তুমি ভুলবে না।",
    meta_bn: "ডেটা-রিড ডাউনলিংক ও জিরো মেমোরি লস গ্যারান্টি",
    meta_en: "Data-Read Downlink & Zero Memory Loss Guarantee",
    scientific_translation_bn: "আমরা তোমাকে ডেটা-রিড (سَنُقْرِئُكَ) করাবো (فَلَا) — অতঃপর তুমি মেমোরি লস (تنسَىٰ) করবে না [অর্থাৎ, আমরা তোমাকে পড়াবো, ভুলবে না]।",
    scientific_translation_en: "We shall execute a direct data-read transmission unto you (سَنُقْرِئُكَ), so that your system shall suffer zero memory loss (فَلَا تَنسَىٰ)."
  },
  7: {
    conventional_bn: "কিন্তু যা আল্লাহ চান (তা ব্যতীত); নিশ্চয়ই তিনি প্রকাশ্য ও গোপন বিষয় জানেন।",
    meta_bn: "ফ্রন্ট-এন্ড ও ব্যাক-এন্ড এনক্রিপ্টেড ডেটা অডিট",
    meta_en: "Front-End & Back-End Encrypted Data Omniscience",
    scientific_translation_bn: "কিন্তু যা সোর্স আর্কিটেক্ট (اللَّهُ) ইচ্ছা (مَا شَاءَ) করেন (তা ব্যতীত — إِلَّا); নিশ্চয়ই তিনি ফ্রন্ট-এন্ড ডেটা (الْجَهْرَ) ও ব্যাক-এন্ড এনক্রিপ্টেড ডেটা (وَمَا يَخْفَىٰ) সম্পর্কে সম্পূর্ণ অবগত (يَعْلَمُ) [অর্থাৎ, প্রকাশ্য ও গোপন জানেন]।",
    scientific_translation_en: "Except what the Source Architect, Allah (اللَّهُ), wills to deprecate; verily He possesses full omniscience over front-end broadcast data (الْجَهْرَ) and deeply encrypted back-end logs (وَمَا يَخْفَىٰ)."
  },
  8: {
    conventional_bn: "আর আমি তোমাকে সহজ পথের জন্য সহজ করে দেব।",
    meta_bn: "অপ্টিমাইজড রিলিফ পাথওয়ে নেভিগেশন",
    meta_en: "Optimized Relief Pathway Navigation & Algorithmic Ease",
    scientific_translation_bn: "আর আমরা তোমাকে অপ্টিমাইজড রিলিফ পাথওয়ে (لِلْيُسْرَىٰ)-এর জন্য নেভিগেট (وَنُيَسِّرُكَ) করব [অর্থাৎ, সহজ পথে পৌঁছাবো]।",
    scientific_translation_en: "And We shall smoothly configure and navigate your operational system (وَنُيَسِّرُكَ) toward the most optimized, low-friction pathway (لِلْيُسْرَىٰ)."
  },
  9: {
    conventional_bn: "অতএব তুমি উপদেশ দিতে থাকো, যদি উপদেশ কাজে আসে।",
    meta_bn: "মেমোরি রিফ্রেশ সিগন্যাল ট্রান্সমিশন প্রটোকল",
    meta_en: "Memory Refresh Signal Transmission Protocol",
    scientific_translation_bn: "অতএব তুমি মেমোরি রিফ্রেশ সিগন্যাল (فَذَكِّرْ) ট্রান্সমিট করো — যদি মেমোরি রিফ্রেশ (الذِّكْرَىٰ) কার্যকরী (نَّفَعَتِ) হয় [অর্থাৎ, উপদেশ দাও, যদি উপদেশ কাজে আসে]।",
    scientific_translation_en: "Therefore, continuously broadcast the memory refresh signal (فَذَكِّرْ), wherever the diagnostic reminder (الذِّكْرَىٰ) yields functional benefits (نَّفَعَتِ)."
  },
  10: {
    conventional_bn: "যে ভয় করে, সে উপদেশ গ্রহণ করবে।",
    meta_bn: "সিস্টেমিক রেভারেন্স ও মেমোরি রিফ্রেশ অ্যাক্টিভেশন",
    meta_en: "Systemic Reverence & Memory Refresh Activation",
    scientific_translation_bn: "যে সিস্টেমিক রেভারেন্স ও বাউন্ডারি মেনে চলে (يَخْشَىٰ) — সে-ই মেমোরি রিফ্রেশ (سَيَذَّكَّرُ) অ্যাক্টিভেট করবে [অর্থাৎ, যে ভয় করে, সে উপদেশ গ্রহণ করবে]।",
    scientific_translation_en: "The user node that upholds systemic reverence and boundary constraints (يَخْشَىٰ) will actively process and assimilate the memory refresh (سَيَذَّكَّرُ)."
  },
  11: {
    conventional_bn: "আর যে সর্বাধিক হতভাগ্য, সে তা এড়িয়ে চলবে।",
    meta_bn: "সর্বোচ্চ ডেটা-ভায়োলেটর নোড ও সিগন্যাল আইসোলেশন",
    meta_en: "Rogue Data-Violator Node & Signal Isolation",
    scientific_translation_bn: "আর সর্বোচ্চ ডেটা-ভায়োলেটর নোড (الْأَشْقَى) — তা আইসোলেট (وَيَتَجَنَّبُهَا) করবে [অর্থাৎ, হতভাগ্য তা এড়িয়ে যাবে]।",
    scientific_translation_en: "While the rogue, peak data-violating node (الْأَشْقَى) will deliberately isolate and decouple itself from the signal (وَيَتَجَنَّبُهَا)."
  },
  12: {
    conventional_bn: "যে মহা আগুনে প্রবেশ করবে।",
    meta_bn: "মহা থার্মোডাইনামিক ক্র্যাশ-জোন রি-রাউটিং",
    meta_en: "Supreme Thermodynamic Crash Zone Re-Routing",
    scientific_translation_bn: "যে মহা থার্মোডাইনামিক ক্র্যাশ-জোনে (النَّارَ الْكُبْرَىٰ) রি-রাউট (يَصْلَى) হবে [অর্থাৎ, মহা আগুনে প্রবেশ করবে]।",
    scientific_translation_en: "The rogue unit destined to be re-routed into the supreme thermodynamic crash zone (النَّارَ الْكُبْرَىٰ)."
  },
  13: {
    conventional_bn: "অতঃপর সেখানে সে মরবে না এবং বাঁচবে না।",
    meta_bn: "হার্ডওয়্যার শাটডাউন ও সিস্টেম অনলাইন স্টেট লুপ",
    meta_en: "Hardware Shutdown & Online State Suspension Loop",
    scientific_translation_bn: "অতঃপর সেখানে সে হার্ডওয়্যার শাটডাউন (يَمُوتُ) পাবে না (لَا) এবং সিস্টেম অনলাইন (يَحْيَىٰ)-ও হবে না (وَلَا) [অর্থাৎ, সেখানে সে মরবে না, বাঁচবে না]।",
    scientific_translation_en: "Wherein it shall neither attain complete hardware shutdown (لَا يَمُوتُ) nor regain a functional online operating state (وَلَا يَحْيَىٰ)."
  },
  14: {
    conventional_bn: "সে সফলকাম হয়েছে, যে নিজেকে পরিশুদ্ধ করেছে।",
    meta_bn: "নাফস পিউরিফিকেশন ও সিস্টেমিক সাকসেস",
    meta_en: "Self-Purification & Systemic Optimization Milestone",
    scientific_translation_bn: "সে সফল নোড (أَفْلَحَ)-এ রূপান্তরিত হয়েছে (قَدْ) — যে নাফস-কে পিউরিফাইড (تَزَكَّىٰ) করেছে [অর্থাৎ, যে নিজেকে পরিশুদ্ধ করেছে, সে সফল]।",
    scientific_translation_en: "Triumphant and optimized (أَفْلَحَ) is the node that has thoroughly purged and purified its operating system from systemic corruption (تَزَكَّىٰ)."
  },
  15: {
    conventional_bn: "এবং তার রবের নাম স্মরণ করেছে, অতঃপর সালাত পড়েছে।",
    meta_bn: "সিস্টেমিক আইডি রিফ্রেশ ও রিয়েল-টাইম কানেকশন প্রটোকল",
    meta_en: "Systemic ID Refresh & Real-Time Connection Protocol",
    scientific_translation_bn: "এবং তার সিস্টেম আর্কিটেক্টের (رَبِّهِ) সিস্টেমিক আইডি (اسْمَ)-কে মেমোরি রিফ্রেশ (وَذَكَرَ) করেছে — অতঃপর রিয়েল-টাইম কানেকশন প্রটোকল (فَصَلَّىٰ) অ্যাক্টিভেট করেছে [অর্থাৎ, আল্লাহর নাম স্মরণ ও সালাত পড়েছে]।",
    scientific_translation_en: "And continuously refreshed the systemic identity (اسْمَ) of its Root Lord in memory (وَذَكَرَ), and actively engaged the real-time uplink connection protocol (فَصَلَّىٰ)."
  },
  16: {
    conventional_bn: "বরং তোমরা দুনিয়ার জীবনকে অগ্রাধিকার দাও।",
    meta_bn: "পার্থিব ডেটা-হাব লাইফ-সাইকেল প্রায়োরিটাইজেশন",
    meta_en: "Transient Terrestrial Data-Hub Prioritization",
    scientific_translation_bn: "বরং তোমরা পার্থিব ডেটা-হাবের লাইফ-সাইকেল (الْحَيَاةَ الدُّنْيَا)-কে প্রায়োরিটি (تُؤْثِرُونَ) দাও [অর্থাৎ, দুনিয়ার জীবনকে অগ্রাধিকার দাও]।",
    scientific_translation_en: "Yet you prioritize the ephemeral runtime of the lower terrestrial data-hub (الْحَيَاةَ الدُّنْيَا)."
  },
  17: {
    conventional_bn: "অথচ আখিরাত উত্তম ও চিরস্থায়ী।",
    meta_bn: "ফাইনাল ডেটা-স্টেট সুষমতা ও পার্মানেন্স",
    meta_en: "Final Data-State Superiority & Eternal Invariance",
    scientific_translation_bn: "অথচ ফাইনাল ডেটা-স্টেট (وَالْآخِرَةُ) — সুষম ও অপ্টিমাইজড (خَيْرٌ) এবং চিরস্থায়ী (وَأَبْقَىٰ) [অর্থাৎ, আখিরাত উত্তম ও চিরস্থায়ী]।",
    scientific_translation_en: "Whereas the final execution state (وَالْآخِرَةُ) is infinitely superior in computational quality (خَيْرٌ) and eternally enduring (وَأَبْقَىٰ)."
  },
  18: {
    conventional_bn: "নিশ্চয়ই এটি পূর্ববর্তী কিতাবসমূহে রয়েছে।",
    meta_bn: "পূর্ববর্তী ডেটা-লেক ক্রস-রেফারেন্সিং",
    meta_en: "Primeval Data-Lake Cross-Referencing",
    scientific_translation_bn: "নিশ্চয়ই এই ডেটা-লগ (هَٰذَا) — পূর্ববর্তী ডেটা-লেকসমূহে (فِي الصُّحُفِ الْأُولَىٰ) রয়েছে [অর্থাৎ, পূর্ববর্তী কিতাবসমূহে আছে]।",
    scientific_translation_en: "Indeed, this core systemic architecture was registered in the earliest primeval data-scrolls (الصُّحُفِ الْأُولَىٰ)."
  },
  19: {
    conventional_bn: "(তা) ইব্রাহীম ও মূসার কিতাবসমূহে।",
    meta_bn: "ইব্রাহীম ও মূসা লিগ্যাসি ডেটা-লেক আর্কাইভ",
    meta_en: "Scrolls of Abraham & Moses Legacy Archives",
    scientific_translation_bn: "ইব্রাহীম ও মূসা ডেটা-লেকসমূহে (صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ) [অর্থাৎ, ইব্রাহীম ও মূসার কিতাবসমূহে]।",
    scientific_translation_en: "The authoritative recorded scrolls and legacy data-repositories of Abraham and Moses (صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ)."
  }
};

const targetFiles = [
  path.join(__dirname, '..', 'public', 'data', 'quran', 'surahs', '87.json'),
  path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets', 'data', 'quran', 'surahs', '87.json')
];

for (const filePath of targetFiles) {
  if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath);
    process.exit(1);
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(raw);

  let updatedCount = 0;
  for (const ayahObj of data.ayahs) {
    const num = ayahObj.ayah;
    if (surah87Data[num]) {
      const u = surah87Data[num];
      ayahObj.conventional_bn = u.conventional_bn;
      ayahObj.translation_bn = u.conventional_bn;
      ayahObj.meta_bn = u.meta_bn;
      ayahObj.meta_en = u.meta_en;
      ayahObj.scientific_translation_bn = u.scientific_translation_bn;
      ayahObj.scientific_translation_en = u.scientific_translation_en;
      ayahObj.modern_translation_bn = "";
      ayahObj.modern_translation_en = "";
      updatedCount++;
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Successfully updated ${updatedCount} ayahs in ${filePath}`);
}

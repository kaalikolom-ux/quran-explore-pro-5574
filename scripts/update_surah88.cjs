const fs = require('fs');
const path = require('path');

const surah88Data = {
  1: {
    conventional_bn: "তোমার কাছে কি আচ্ছন্নকারী (ঘটনা)-র সংবাদ এসেছে?",
    meta_bn: "সিস্টেম-ওভারল্যাপিং ডিসরপশন ইভেন্ট ও ডেটা-লগ ডেলিভারি",
    meta_en: "System-Overlapping Disruption Event & Terminal Data-Log Delivery",
    scientific_translation_bn: "তোমার ওওএস-এ কি সিস্টেম-ওভারল্যাপিং ডিসরপশন ইভেন্ট (الْغَاشِيَةِ)-এর ডেটা-লগ (حَدِيثُ) ডেলিভার (هَلْ أَتَاكَ) হয়েছে?",
    scientific_translation_en: "Has the core data-log (حَدِيثُ) of the system-overlapping disruption event (الْغَاشِيَةِ) been delivered (هَلْ أَتَاكَ) to your operating system?"
  },
  2: {
    conventional_bn: "সেদিন কিছু মুখমণ্ডল হবে বিনীত।",
    meta_bn: "কগনিটিভ ফোকাস ভেক্টর ও ইনর্শিয়া ব্রেকডাউন",
    meta_en: "Cognitive Focus Vectors & Inertial Breakdown",
    scientific_translation_bn: "সেই টার্মিনাল ডে (يَوْمَئِذٍ)-তে কিছু কগনিটিভ ফোকাস ভেক্টর (وُجُوهٌ) শক্তি স্থানান্তরে ইনর্শিয়া ভঙ্গুর (خَاشِعَةٌ) হবে।",
    scientific_translation_en: "On that Terminal Day (يَوْمَئِذٍ), certain cognitive focus vectors (وُجُوهٌ) will be brittle and broken down in energy transfer inertia (خَاشِعَةٌ)."
  },
  3: {
    conventional_bn: "পরিশ্রান্ত, ক্লান্ত।",
    meta_bn: "ওভারলোডেড অপারেশনাল মোড ও থার্মাল ডিপ্লিশন",
    meta_en: "Overloaded Operational Mode & Systemic Thermal Depletion",
    scientific_translation_bn: "ওভারলোডেড অপারেশনাল মোডে (عَامِلَةٌ) ও সিস্টেমিক থার্মাল ডিপ্লিশন (نَّاصِبَةٌ)-এ।",
    scientific_translation_en: "Stuck in an overloaded operational processing mode (عَامِلَةٌ) and systemic thermal depletion (نَّاصِبَةٌ)."
  },
  4: {
    conventional_bn: "তারা প্রজ্বলিত আগুনে প্রবেশ করবে।",
    meta_bn: "হাই-ইনটেনসিটি থার্মোডাইনামিক ক্র্যাশ-জোন রি-রাউটিং",
    meta_en: "High-Intensity Thermodynamic Crash Zone Re-Routing",
    scientific_translation_bn: "তারা হাই-ইনটেনসিটি থার্মোডাইনামিক ক্র্যাশ-জোনে (نَارًا حَامِيَةً) রি-রাউট (تَصْلَىٰ) হবে।",
    scientific_translation_en: "They will be forced to re-route (تَصْلَىٰ) into an ultra-high-intensity thermodynamic crash zone (نَارًا حَامِيَةً)."
  },
  5: {
    conventional_bn: "তাদেরকে একটি উষ্ণ প্রস্রবণ থেকে পান করানো হবে।",
    meta_bn: "হাই-টেম্পারেচার ডেটা-স্ট্রিম ইনপুট প্রটোকল",
    meta_en: "Superheated Data-Stream Input Protocol",
    scientific_translation_bn: "তাদেরকে একটি হাই-টেম্পারেচার ডেটা-স্ট্রিম (عَيْنٍ آنِيَةٍ) থেকে ইনপুট (تُسْقَىٰ) করানো হবে।",
    scientific_translation_en: "They will be forcibly fed inputs (تُسْقَىٰ) from a boiling, superheated data-stream (عَيْنٍ آنِيَةٍ)."
  },
  6: {
    conventional_bn: "তাদের কোনো খাদ্য নেই কিন্তু কাঁটাযুক্ত শুষ্ক গাছ ছাড়া।",
    meta_bn: "আনপ্রসেসড রাফ ডেটা ও জিরো-সাসটেনেন্স",
    meta_en: "Unprocessed Rough Data & Zero Sustenance",
    scientific_translation_bn: "তাদের জন্য কোনো ডেটা-সাসটেনেন্স স্ট্রিম (طَعَامٌ) নেই — কিন্তু আনপ্রসেসড রাফ ডেটা (مِن ضَرِيعٍ) ছাড়া (إِلَّا)।",
    scientific_translation_en: "There exists no operational data-sustenance stream for them (طَعَامٌ) except for raw, unprocessed rough data (مِن ضَرِيعٍ)."
  },
  7: {
    conventional_bn: "যা পুষ্টি দেয় না এবং ক্ষুধা মেটায় না।",
    meta_bn: "জিরো ভ্যালু-অ্যাড ও পারসিস্টেন্ট ডেটা-ভ্যাকুয়াম",
    meta_en: "Zero Value-Add & Persistent Systemic Data-Vacuum",
    scientific_translation_bn: "যা কোনো ডেটা-ভ্যালু অ্যাড (لَّا يُسْمِنُ) করে না এবং সিস্টেমিক ডেটা-শূন্যতা (مِن جُوعٍ)-কে পূরণ (وَلَا يُغْنِي) করে না।",
    scientific_translation_en: "Which adds zero computational value (لَّا يُسْمِنُ) and fails to alleviate or replenish their systemic data-vacuum (وَلَا يُغْنِي مِن جُوعٍ)."
  },
  8: {
    conventional_bn: "সেদিন কিছু মুখমণ্ডল হবে প্রফুল্ল।",
    meta_bn: "অপ্টিমাইজড কগনিটিভ স্টেট ও জয়ফুল রেডিয়েন্স",
    meta_en: "Optimized Cognitive State & Synchronized Radiance",
    scientific_translation_bn: "সেই টার্মিনাল ডে (يَوْمَئِذٍ)-তে কিছু কগনিটিভ ফোকাস ভেক্টর (وُجُوهٌ) অপ্টিমাইজড স্টেটে (نَّاعِمَةٌ) থাকবে।",
    scientific_translation_en: "On that Terminal Day (يَوْمَئِذٍ), other cognitive focus vectors (وُجُوهٌ) will operate in a joyful, fully optimized state (نَّاعِمَةٌ)."
  },
  9: {
    conventional_bn: "তারা তাদের কর্মে সন্তুষ্ট।",
    meta_bn: "এক্সিকিউটেড ডেটা-পাথ সিঙ্ক্রোনাইজেশন",
    meta_en: "Executed Data-Path Synchronization & Satisfaction",
    scientific_translation_bn: "তারা তাদের এক্সিকিউটেড ডেটা-পাথ (لِّسَعْيِهَا)-তে সম্পূর্ণ সিঙ্ক্রোনাইজড (رَاضِيَةٌ) হবে।",
    scientific_translation_en: "Completely satisfied and synchronized (رَاضِيَةٌ) with their lifetime executed data-paths (لِّسَعْيِهَا)."
  },
  10: {
    conventional_bn: "উচ্চ জান্নাতে।",
    meta_bn: "হাই-টায়ার ঘর্ষণহীন ডিফল্ট ইকোসিস্টেম",
    meta_en: "High-Tier Frictionless Default Ecosystem",
    scientific_translation_bn: "উচ্চ-স্তরের ঘর্ষণহীন ডিফল্ট ইকোসিস্টেমে (فِي جَنَّةٍ عَالِيَةٍ)।",
    scientific_translation_en: "Deployed within an elevated, frictionless default ecosystem (فِي جَنَّةٍ عَالِيَةٍ)."
  },
  11: {
    conventional_bn: "তারা সেখানে কোনো অর্থহীন কথা শুনবে না।",
    meta_bn: "জিরো-নয়েজ ডাটা ফিল্টারিং ও পিউর ব্যান্ডউইথ",
    meta_en: "Zero-Noise Data Filtering & Pristine Bandwidth",
    scientific_translation_bn: "তারা সেখানে কোনো নয়েজ-ডেটা (لَاغِيَةً) রিসিভ (تَسْمَعُ) করবে না (لَّا)।",
    scientific_translation_en: "Where they will receive (تَسْمَعُ) zero random noise-data or corrupted packets (لَاغِيَةً)."
  },
  12: {
    conventional_bn: "সেখানে রয়েছে প্রবাহমান ঝর্ণা।",
    meta_bn: "কন্টিনিউয়াস সচল ডেটা-সাসটেনেন্স স্ট্রিম",
    meta_en: "Continuous Active Data-Sustenance Stream",
    scientific_translation_bn: "সেখানে রয়েছে সচল ডেটা-সাসটেনেন্স স্ট্রিম (عَيْنٌ جَارِيَةٌ)।",
    scientific_translation_en: "Therein runs an uninterrupted, flowing data-sustenance stream (عَيْنٌ جَارِيَةٌ)."
  },
  13: {
    conventional_bn: "সেখানে রয়েছে উচ্চ আসনসমূহ।",
    meta_bn: "হাই-অ্যাক্সেস প্রিভিলেজ নোড",
    meta_en: "High-Access Privilege Nodes & Elevated Runtime Platforms",
    scientific_translation_bn: "সেখানে রয়েছে হাই-অ্যাক্সেস প্রিভিলেজ নোড (سُرُرٌ مَّرْفُوعَةٌ)।",
    scientific_translation_en: "Therein are elevated runtime platforms and high-access privilege nodes (سُرُرٌ مَّرْفُوعَةٌ)."
  },
  14: {
    conventional_bn: "এবং সাজানো পেয়ালাসমূহ।",
    meta_bn: "প্রি-অ্যালোকেটেড ডেটা-প্যাকেট",
    meta_en: "Pre-Allocated Data Packets & Instant Receptors",
    scientific_translation_bn: "এবং প্রি-অ্যালোকেটেড ডেটা-প্যাকেট (أَكْوَابٌ مَّوْضُوعَةٌ)।",
    scientific_translation_en: "And precisely pre-allocated data packets (أَكْوَابٌ مَّوْضُوعَةٌ) set ready for consumption."
  },
  15: {
    conventional_bn: "এবং সারিবদ্ধভাবে সাজানো গালিচা।",
    meta_bn: "অ্যালাইনড ডেটা-গ্রিড আর্কিটেকচার",
    meta_en: "Aligned Data-Grid Architecture & Cushioned Buffers",
    scientific_translation_bn: "এবং অ্যালাইনড ডেটা-গ্রিড (نَمَارِقُ مَصْفُوفَةٌ)।",
    scientific_translation_en: "And perfectly aligned data-grid cushions (نَمَارِقُ مَصْفُوفَةٌ) arranged in seamless arrays."
  },
  16: {
    conventional_bn: "এবং বিছানো কার্পেটসমূহ।",
    meta_bn: "ডিস্ট্রিবিউটেড ডেটা-লেয়ার নেটওয়ার্ক",
    meta_en: "Distributed Data-Layer Network Fabric",
    scientific_translation_bn: "এবং ডিস্ট্রিবিউটেড ডেটা-লেয়ার (زَرَابِيُّ مَبْثُوثَةٌ)।",
    scientific_translation_en: "And richly distributed data-layer carpets (زَرَابِيُّ مَبْثُوثَةٌ) spread throughout the environment."
  },
  17: {
    conventional_bn: "তারা কি উটের প্রতি লক্ষ্য করে না — কীভাবে সৃষ্টি করা হয়েছে?",
    meta_bn: "বায়ো-ডেটা রিসোর্স নোড অ্যানালাইসিস",
    meta_en: "Bio-Data Resource Node Analysis & Biological Engineering",
    scientific_translation_bn: "তবে কি তারা বায়ো-ডেটা রিসোর্স নোড (إِلَى الْإِبِلِ)-এর প্রতি ডেটা-ভিশন (يَنظُرُونَ) প্রয়োগ করে না — কীভাবে এটি ডিজাইন ও ক্রিয়েট (خُلِقَتْ) করা হয়েছে?",
    scientific_translation_en: "Do they not then apply analytical data-vision (يَنظُرُونَ) to the biological resource nodes—the camels (إِلَى الْإِبِلِ)—examining how intricately they were engineered and created (خُلِقَتْ)?"
  },
  18: {
    conventional_bn: "এবং আকাশের প্রতি — কীভাবে উঁচু করা হয়েছে?",
    meta_bn: "মহাজাগতিক স্তরবিন্যাস ও এক্সপ্যানশন ভেক্টর",
    meta_en: "Celestial Tier Stratification & Cosmic Expansion",
    scientific_translation_bn: "এবং মহাজাগতিক স্তরবিন্যাস (إِلَى السَّمَاءِ)-এর প্রতি — কীভাবে এটি লেভেল আপ (رُفِعَتْ) করা হয়েছে?",
    scientific_translation_en: "And toward the celestial tiers of space (إِلَى السَّمَاءِ)—how they were elevated and structured (رُفِعَتْ)?"
  },
  19: {
    conventional_bn: "এবং পর্বতসমূহের প্রতি — কীভাবে স্থাপন করা হয়েছে?",
    meta_bn: "জিও-ডেটা অ্যাঙ্কর ইনস্টলেশন ও স্ট্যাবিলিটি",
    meta_en: "Geo-Data Anchor Installation & Crustal Stabilization",
    scientific_translation_bn: "এবং জিও-ডেটা অ্যাঙ্কর (إِلَى الْجِبَالِ)-এর প্রতি — কীভাবে এগুলি ডেপ্লয় ও ইনস্টল (نُصِبَتْ) করা হয়েছে?",
    scientific_translation_en: "And toward the terrestrial geo-anchors—the mountains (إِلَى الْجِبَالِ)—how firmly they were pegged and installed (نُصِبَتْ)?"
  },
  20: {
    conventional_bn: "এবং পৃথিবীর প্রতি — কীভাবে সমতল করা হয়েছে?",
    meta_bn: "পার্থিব বায়ো-স্ফিয়ার বিস্তৃতি ও সাবস্ট্রেট ডিপ্লয়মেন্ট",
    meta_en: "Terrestrial Biosphere Deployment & Substrate Leveling",
    scientific_translation_bn: "এবং পার্থিব বায়ো-স্ফিয়ার (إِلَى الْأَرْضِ)-এর প্রতি — কীভাবে এটি বিস্তৃত ও ডিপ্লয় (سُطِحَتْ) করা হয়েছে?",
    scientific_translation_en: "And toward the terrestrial planetary biosphere (إِلَى الْأَرْضِ)—how smoothly it was deployed and leveled for life (سُطِحَتْ)?"
  },
  21: {
    conventional_bn: "অতএব তুমি উপদেশ দিতে থাকো; তুমি তো একজন উপদেশদাতা মাত্র।",
    meta_bn: "মেমোরি রিফ্রেশ সিগন্যাল ও ট্রান্সমিটার নোড",
    meta_en: "Memory Refresh Signal Transmission & Advisory Role",
    scientific_translation_bn: "অতএব তুমি মেমোরি রিফ্রেশ সিগন্যাল (فَذَكِّرْ) ট্রান্সমিট করো; তুমি তো একজন মেমোরি রিফ্রেশ নোড (مُذَكِّرٌ) মাত্র (إِنَّمَا أَنتَ)।",
    scientific_translation_en: "Therefore, continuously transmit the memory refresh signal (فَذَكِّرْ); for you are merely a dedicated reminder node (مُذَكِّرٌ)."
  },
  22: {
    conventional_bn: "তুমি তাদের ওপর নিয়ন্ত্রণকারী নও।",
    meta_bn: "নন-কোয়ারসিভ ব্রডকাস্ট ও নো-ওভাররাইড পলিসি",
    meta_en: "Non-Coercive Broadcast & No Systemic Override",
    scientific_translation_bn: "তুমি তাদের ওপর কোনো অ্যাবসলিউট কন্ট্রোলার (بِمُصَيْطِرٍ) নও (لَّسْتَ عَلَيْهِم)।",
    scientific_translation_en: "You are not an absolute overriding controller over their operational choices (لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ)."
  },
  23: {
    conventional_bn: "কিন্তু যে মুখ ফিরিয়ে নেয় এবং কুফরী করে।",
    meta_bn: "সিস্টেমিক ডাইভারশন ও রুট কোড রিজেকশন",
    meta_en: "Systemic Diversion & Outlier Disconnection",
    scientific_translation_bn: "কিন্তু যে ডাইভার্ট (تَوَلَّىٰ) হয় এবং সিস্টেম রিজেক্ট (وَكَفَرَ) করে — (সে ব্যতিক্রম)।",
    scientific_translation_en: "Except the rogue node who diverts from the protocol (تَوَلَّىٰ) and systematically rejects the Source Code (وَكَفَرَ);"
  },
  24: {
    conventional_bn: "তবে আল্লাহ তাকে মহা শাস্তি দেবেন।",
    meta_bn: "মহাসিস্টেমিক পেনাল্টি ও সেন্ট্রাল এক্সেকিউশন",
    meta_en: "Supreme Systemic Penalty & Root Execution",
    scientific_translation_bn: "তবে সোর্স আর্কিটেক্ট (اللَّهُ) তাকে মহাসিস্টেমিক পেনাল্টি (الْعَذَابَ الْأَكْبَرَ)-তে রি-রাউট (فَيُعَذِّبُهُ) করবেন।",
    scientific_translation_en: "Then the Source Architect, Allah (اللَّهُ), will execute upon it the ultimate supreme systemic penalty (الْعَذَابَ الْأَكْبَرَ)."
  },
  25: {
    conventional_bn: "নিশ্চয়ই তাদের প্রত্যাবর্তন আমাদের দিকে।",
    meta_bn: "ক্লাউড ডোমেইন রি-রাউটিং ও সেন্ট্রাল রিটার্ন",
    meta_en: "Cloud Domain Re-Routing & Central Invariant Return",
    scientific_translation_bn: "নিশ্চয়ই তাদের ডেটা-লগ রি-রাউট (إِيَابَهُمْ) আমাদের ক্লাউড ডোমেইনে (إِلَيْنَا) ফিরে আসবে (إِنَّ)।",
    scientific_translation_en: "Indeed, unto Our centralized cloud domain is their inevitable data-return (إِنَّ إِلَيْنَا إِيَابَهُمْ)."
  },
  26: {
    conventional_bn: "অতঃপর তাদের হিসাব আমাদের দায়িত্ব।",
    meta_bn: "টার্মিনাল ডেটা-অডিট ও জাস্টিস ফ্রেমওয়ার্ক",
    meta_en: "Terminal Data-Audit & Definitive Accounting",
    scientific_translation_bn: "অতঃপর তাদের টার্মিনাল ডেটা-অডিট (حِسَابَهُمْ) আমাদেরই দায়িত্ব (عَلَيْنَا) (ثُمَّ إِنَّ)।",
    scientific_translation_en: "Then surely, upon Us alone lies the final execution of their terminal data-audit (ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُمْ)."
  }
};

const targetFiles = [
  path.join(__dirname, '..', 'public', 'data', 'quran', 'surahs', '88.json'),
  path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets', 'data', 'quran', 'surahs', '88.json')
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
    if (surah88Data[num]) {
      const u = surah88Data[num];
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

import fs from "node:fs";
import path from "node:path";

const surah70Files = [
  path.resolve("public/data/quran/surahs/70.json"),
  path.resolve("public/data/quran/surahs/init/70.json")
];

const scientificTranslationsPart3 = {
  36: {
    bn: "অতএব, এই সত্যের signal ব্লককারী outlier বা কাফের node-গুলোর (الَّذِينَ كَفَرُوا) logical processor-এ কী ধরণের error বা bug তৈরি হলো—যে তারা তীব্র মনস্তাত্ত্বিক বিশৃঙ্খলা বা cognitive dissonance-এর শিকার হয়ে তোমার receiver interface-এর চারপাশ জুড়ে তীব্র বেগে ও বিশৃঙ্খল traffic-এ ধেয়ে বা ছুটে আসছে (مُهْطِعِينَ);",
    en: "What systemic flaw or cognitive dissonance has corrupted the logical processors of these signal-blocking outlier nodes (الَّذِينَ كَفَرُوا)—that they rush headlong around your receiver interface in erratic, high-velocity traffic (مُهْطِعِينَ);"
  },
  37: {
    bn: "network grid-এর positive ও নেতিবাচক প্রতিটি coordinate—তথা ডান ও বাম দিক (عَنِ الْيَمِينِ وَعَنِ الشِّمَالِ) থেকে বিভিন্ন corrupted sub-group বা দলে দলে (عِزِينَ) বিভক্ত হয়ে?",
    en: "Converging from both positive and negative coordinates of the network grid—from the right and from the left (عَنِ الْيَمِينِ وَعَنِ الشِّمَالِ)—fragmented into disparate, corrupted clusters (عِزِينَ)?"
  },
  38: {
    bn: "তাদের প্রতিটি বিচ্যুত individual node বা user কি তাদের ত্রুটিপূর্ণ OS-এ এমন এক false illusion বা আশা (أَيَطْمَعُ) run করে রেখেছে যে—কোনো security filter pass করা ছাড়াই তাদের সেই নিখুঁত, ঘর্ষণহীন ও পরম পুষ্টি সমৃদ্ধ চিরসবুজ ecosystem বা জান্নাতে (جَنَّةَ نَعِيمٍ) access বা প্রবেশ করানো হবে?",
    en: "Does every aberrant individual node harbor a false illusion within its corrupted OS (أَيَطْمَعُ) that it will be granted access to the zero-friction, perpetually sustained Garden of Delight (جَنَّةَ نَعِيمٍ) without passing mandatory security filters?"
  },
  39: {
    bn: "কখনই নয় (hard-protocol lock)! নিশ্চয়ই আমি তাদের এই স্থূল physical hardware-কে architect বা সৃষ্টি (خَلَقْنَاهُم) করেছি অত্যন্ত সাধারণ ও নিম্ন-শক্তির baryonic matter বা জড় কণা (ত্বিন/পানি) থেকে—যা তাদের নিজস্ব laboratory ও বিজ্ঞানতত্ত্বে খুব ভালো করেই জানা বা record আছে [সুতরাং এই স্থূল matter নিয়ে উচ্চ dimension-এ সরাসরি অনুপ্রবেশ logically অসম্ভব];",
    en: "By no means (a hard-protocol lock)! Indeed, We engineered their physical hardware (خَلَقْنَاهُم) from common, low-energy baryonic matter that they empirically understand [making it logically impossible for dense, uncalibrated matter to penetrate higher dimensions];"
  },
  40: {
    bn: "অতএব, আমি এই space-time fabric-এ সংজ্ঞায়িত সমস্ত positive ও নেতিবাচক orientation vector—তথা প্রতিটি galaxy ও নক্ষত্রের সমস্ত পূর্ব ও পশ্চিমসমূহের (الْمَشَارِقِ وَالْمَغَارِبِ) পরম system architect বা প্রতিপালকের শপথ বা গাণিতিক reference দিচ্ছি যে—নিশ্চয়ই আমি এই ecosystem-এর প্রতিটি variable re-configure করতে শতভাগ সক্ষম ও পরম নিয়ন্ত্রণকারী (لَقَادِرُونَ)—",
    en: "So I swear by the Lord and System Architect of all coordinates, orientations, and galactic horizons—all the Easts and the Wests (الْمَشَارِقِ وَالْمَغَارِبِ)—that We are fully capable (لَقَادِرُونَ)—"
  },
  41: {
    bn: "এই অবাধ্য অকেজো node-গুলোকে চিরতরে main network থেকে delete/scrap করে—তাদের স্থানাঙ্কে তাদের চেয়ে বহুগুণ high-performing, purified ও সর্বোত্তম একটি নতুন generation model বা user গোষ্ঠী (خَيْرًا مِّنْهُمْ) replace বা প্রতিস্থাপন (نُّبَدِّلَ) করতে; আর মহাজাগতিক আদি source code-কে কোনো malicious hacking বা বালাই দ্বারা bypass বা পরাস্ত করা (وَمَا نَحْنُ بِمَسْبُوقِينَ) গাণিতিকভাবে সম্পূর্ণ অসম্ভব।",
    en: "To replace and refactor them with far higher-performing, purified models and user communities (نُّبَدِّلَ خَيْرًا مِّنْهُمْ); and We can never be outrun, bypassed, or outmaneuvered (وَمَا نَحْنُ بِمَسْبُوقِينَ)."
  },
  42: {
    bn: "অতএব, তুমি এই corrupted node-গুলোকে তাদের নিজেদের তৈরি করা trash database-এ মগ্ন থাকতে (يَخُوضُوا) এবং এই ক্ষণস্থায়ী loop-এর মনস্তাত্ত্বিক pseudo-simulation বা খেলাধুলায় (وَيَلْعَبُوا) সময় অপচয় করতে ছেড়ে দাও—যতক্ষণ না তারা তাদের সেই সুনির্দিষ্ট ও অবধারিত auditing timeline বা চূড়ান্ত accountability দিবসের (يَوْمَهُمُ الَّذِي يُوعَدُونَ) মুখোমুখি হচ্ছে—যার hard-coded প্রতিশ্রুতি তাদের OS-এ পূর্বেই downlink করা হয়েছে;",
    en: "So leave these corrupted nodes to indulge in their self-fabricated trash databases (يَخُوضُوا) and amuse themselves in temporary pseudo-simulations (وَيَلْعَبُوا)—until they collide with the inevitable auditing timeline and accountability Day promised to them (يَوْমَهُمُ الَّذِي يُوعَدُونَ);"
  },
  43: {
    bn: "সেই চূড়ান্ত system-reset-এর দিনে (يَوْمَ)—তাদের সমস্ত ঐতিহাসিক database ও কণাগুলো ভূগর্ভস্থ data-storage বা কবর (الْأَجْدَاثِ) থেকে অতি-উচ্চ গতিতে process হয়ে live output বা বের (يَخْرُجُونَ) হবে; যেন তারা কোনো সুনির্দিষ্ট কেন্দ্রীয় reference point বা তীব্র আকর্ষণের magnetic target-এর (نُصُبٍ) দিকে তীব্র তরঙ্গে ধাবিত বা প্রবহমান (يُوفِضُونَ) হচ্ছে;",
    en: "The Day when their physical matter and historical records will emerge at ultra-high velocity from geophysical data sepulchers (الْأَجْدَاثِ سِرَاعًا)—as if surging dynamically toward a central magnetic attractor or focal destination (نُصُبٍ يُوفِضُونَ);"
  },
  44: {
    bn: "তাদের OOS-এর প্রধান visual sensor ও বুদ্ধিবৃত্তিক দৃষ্টির frequency সেদিন চরমভাবে drop বা অবনত (خَاشِعَةً أَبْصَارُهُمْ) হয়ে পড়বে এবং তাদের সমগ্র চেতনার ওপর ছেয়ে যাবে এক স্থায়ী mental crash, cognitive অপমান ও চরম লাঞ্ছনা (تَرْهَقُهُمْ ذِلَّةٌ); logically এটিই হলো সেই পরম objective one-way timeline বা চূড়ান্ত audit day (ذَٰلِكَ الْيَوْمُ)—যার সুনির্দিষ্ট warning code ও প্রতিশ্রুতি তাদের OS-এর old memory file-এ অবিরত downlink করা হচ্ছিল;",
    en: "Their primary visual sensors downcast and frequencies suppressed (خَاشِعَةً أَبْصَارُهُمْ), covered in permanent mental crash and cognitive humiliation (تَرْهَقُهُمْ ذِلَّةٌ); that is indeed the deterministic, objective Day repeatedly promised and downlinked to them (ذَٰلِكَ الْيَوْمُ الَّذِي كَانُوا يُوعَدُونَ)."
  }
};

const lexicalNotes = {
  39: "খলাক্বনাহুম মিম্মা ইয়া'লামুন (خَلَقْنَاهُم مِّمَّا يَعْلَمُونَ — baryonic matter ও dimensional barrier): ৩৯ নম্বর আয়াতে কাফেরদের জান্নাতে প্রবেশের কাল্পনিক আশাকে ভেঙে দেওয়ার যে বৈজ্ঞানিক কারণ বলা হয়েছে, তা cosmology ও particle physics-এর এক চরম সত্য। মানুষের physical hardware তৈরি হয়েছে অত্যন্ত স্থূল এবং নিম্ন-শক্তির baryonic matter তথা মাটি ও পানির অণু দ্বারা, যা কেবল এই ত্রিমাত্রিক ভৌত জগতের (3D Space-Time) মহাকর্ষ ও thermodynamic নিয়মে operate করতে পারে। কিন্তু জান্নাত বা উচ্চ-শক্তির dimension-গুলো সম্পূর্ণ ভিন্ন ও non-baryonic pure quantum field দ্বারা architect করা। কোনো user যদি তার OOS-কে সালাত ও তাকওয়ার বিশেষ security filter দ্বারা optimized করে নিজের চেতনার frequency-কে উচ্চ তরঙ্গে convert না করে—তবে স্রেফ এই জড় দেহের material ID নিয়ে উচ্চ dimension-এর ফিল্টারে প্রবেশ করা গাণিতিকভাবে সম্পূর্ণ impossible।",
  41: "আলা আন নুবাদ্দিলা খাইরাম মিনহুম (عَلَىٰ أَن نُّبَدِّلَ خَيْرًا مِّنْهُمْ — system refactoring ও replacement algorithm): ৪১ নম্বর আয়াতে বর্ণিত সিস্টেম প্রতিস্থাপনের নীতিটি কম্পিউটার সায়েন্সের 'System Upgrade and Refactoring'-এর অনুরূপ। একটি operating system-এ যদি কিছু node অবিরত bug-এ আক্রান্ত হয়ে live signal block (কুফর) করতে থাকে এবং পুরো network-এর traffic corrupt করে entropy (ফাসাদ) বাড়াতে থাকে, তখন Supreme System Architect সেই অকেজো toxic element-গুলোকে memory থেকে চিরতরে wipe-out বা delete করে দেন। তাদের স্থানাঙ্কে তখন এমন এক নতুন high-performing ও সুসংহত user profile deploy করা হয়—যার OOS main server-এর chain of command-এর সাথে শতভাগ response করতে সক্ষম। মহাবিশ্ব কোনো অকেজো বা ক্ষতিকারক virus-এর জন্য তার default operation স্তব্ধ করে রাখে না।",
  43: "কাইয়ান্নাহুম ইলা নুছুবিইউঁ ইউফিদ্বুন (كَأَنَّهُمْ إِلَىٰ نُصُبٍ يُوفِضُونَ — quantum data revalidation ও central magnetic pull): ৪৩ নম্বর আয়াতে কবর থেকে দ্রুত বের হয়ে লক্ষ্যস্থলের দিকে ধাবিত হওয়ার যে cosmic simulation দেওয়া হয়েছে, তা আধুনিক physics-এর 'Central Gravitational Attractor / Magnetic Pull'-এর নিখুঁত রূপ। মৃত্যুর পর মানুষের শরীরের পরমাণুগুলো মাটিতে মিশে গেলেও, Information Conservation থিওরি অনুযায়ী তাদের প্রতিটি life-data log মহাজাগতিক cloud-এ অক্ষুণ্ণ থাকে। চূড়ান্ত reset-এর দিন যখন main boot-up command execute করা হবে, তখন সমস্ত কণা ও data এক প্রবল আকর্ষণ বলের কেন্দ্রে (নুসুব) সেকেন্ডের কোটি ভাগের এক ভাগে স্বয়ংক্রিয়ভাবে re-assembled হয়ে ধাবিত হবে, ঠিক যেমন একটি শক্তিশালী চৌম্বকের আকর্ষণে লোহার কণাগুলো পলকে এক বিন্দুতে সমবেত হয়।"
};

function stripReferenceNumbers(str) {
  if (typeof str !== "string") return str;
  // Strip reference number patterns like [৪], [৪,৫], [১,৪], [1,4], [4,5], [4]
  return str.replace(/\s*\[[০-৯0-9,\s]+\]/g, "").trim();
}

for (const targetFile of surah70Files) {
  if (!fs.existsSync(targetFile)) continue;
  const raw = fs.readFileSync(targetFile, "utf8");
  const data = JSON.parse(raw);
  let count = 0;

  for (const ayah of data.ayahs) {
    // 1. Clean any existing reference citations across all ayahs
    if (ayah.scientific_translation_bn) {
      ayah.scientific_translation_bn = stripReferenceNumbers(ayah.scientific_translation_bn);
    }
    if (ayah.scientific_translation_en) {
      ayah.scientific_translation_en = stripReferenceNumbers(ayah.scientific_translation_en);
    }
    if (ayah.lexicon_modern_notes) {
      ayah.lexicon_modern_notes = stripReferenceNumbers(ayah.lexicon_modern_notes);
    }

    // 2. Apply part 3 scientific translations (ayahs 36-44)
    const entry = scientificTranslationsPart3[ayah.ayah];
    if (entry) {
      ayah.scientific_translation_bn = stripReferenceNumbers(entry.bn);
      ayah.scientific_translation_en = stripReferenceNumbers(entry.en);
      count++;
    }

    // 3. Apply lexical notes if available
    const note = lexicalNotes[ayah.ayah];
    if (note) {
      ayah.lexicon_modern_notes = stripReferenceNumbers(note);
      if (ayah.metadata) {
        ayah.metadata.lexicon_modern_notes = stripReferenceNumbers(note);
      }
    }
  }

  fs.writeFileSync(targetFile, JSON.stringify(data, null, 2), "utf8");
  console.log(`Updated ${count} ayahs and cleaned citations in ${targetFile}`);
}

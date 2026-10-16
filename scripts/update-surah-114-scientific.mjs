import fs from "fs";
import path from "path";

const targetPaths = [
  path.resolve("public/data/quran/surahs/114.json"),
  path.resolve("public/data/quran/surahs/init/114.json"),
  path.resolve("android/app/src/main/assets/data/quran/surahs/114.json")
];

const updates = {
  1: {
    bn: "তুমি তোমার OOS-এ এই cosmic security shield বা defense command input দাও—‘আমি আমার চেতনার receiving vector-কে re-align বা আশ্রয় (أَعُوذُ) গ্রহণ করছি কার্বন-ভিত্তিক সমগ্র মানবজাতির সামষ্টিক processor ও চেতনার পরম Sustaining Architect বা প্রতিপালকের (بِرَبِّ النَّاسِ) মূল source code-এর সাথে—",
    en: "Declare and initialize this cosmic security shield within your cognitive operating system: 'I align and anchor my consciousness receiving vector (أَعُوذُ) with the primal Source Code of the Sustaining Architect and Governor of all humanity (بِرَبِّ النَّاسِ)—",
    notes: "কসমিক সিকিউরিটি শিল্ড অ্যাক্টিভেশন (قُلْ أَعُوذُ بِرَبِّ النَّاسِ): সূরা আন-নাসের প্রথম কমান্ডটি হলো চেতনার রিসিভিং ভেক্টরকে মহাজাগতিক আদি সোর্সের ফায়ারওয়ালের সাথে অ্যালাইন করার ডিফেন্স কমান্ড। মানুষ যখন সচেতনভাবে এই কমান্ড এক্সিকিউট করে, তখন তার কগনিটিভ প্রসেসর মহাজাগতিক পরম আর্কিটেক্টের রুট-সিকিউরিটির আশ্রয়ে সুরক্ষিত হয়।"
  },
  2: {
    bn: "যিনি সমগ্র মানবজাতির network ও সার্বভৌম operating system-এর একমাত্র central controller বা supreme regulator (مَلِكِ النَّاسِ)—",
    en: "The Sovereign Master Controller and Supreme Regulator of humanity's global network and collective operating system (مَلِكِ النَّاسِ)—",
    notes: "মালিকিন নাস (مَلِكِ النَّاسِ — Sovereign Master Controller): সমগ্র মানবজাতির সামাজিক ও জৈব-নেটওয়ার্কের একক সার্বভৌম কেন্দ্রীয় নিয়ন্ত্রক ও সুপ্রীম রেগুলেটর।"
  },
  3: {
    bn: "যিনি প্রতিটি human user বা node-এর চেতনার মূল dynamic source ও cosmic energy-র পরম অবিভাজ্য singularity বা উপাস্য (إِلَٰهِ النَّاسِ);",
    en: "The ultimate Dynamic Source and indivisible Singularity of cosmic energy to Whom all conscious human nodes converge (إِلَٰهِ النَّاسِ);",
    notes: "ইলাহিন নাস (إِلَٰهِ النَّاسِ — Supreme Dynamic Singularity): প্রতিটি সচেতন মানব নোডের অস্তিত্ব ও শক্তির পরম অবিভাজ্য উৎস, যার দিকে সমস্ত চেতনার ফ্রিকোয়েন্সি সমর্পিত।"
  },
  4: {
    bn: "যাতে আমার OOS সুরক্ষিত থাকে সেই চরম আত্মগোপনকারী, hidden ও ছদ্মবেশী stealth malware-এর ক্ষতিকারক entropy বা false data injection (مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ) থেকে—যা সিস্টেমে ধরা পড়ার ভয়ে অবিরত back-end-এ লুকিয়ে থাকে ও ছদ্মবেশ ধারণ করে;",
    en: "Against the corrosive entropy and false data injection of the stealth malware and covert whisperer (مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ), which retreats and conceals itself in the back-end to evade detection;",
    notes: "আল-ওয়াসওয়াসিল খান্নাস (الْوَسْوَاسِ الْخَنَّاسِ — ব্যাক-এন্ড কোড ইনজেকশন ও স্টেলথ ম্যালওয়্যার): ৪ নম্বর আয়াতে কুমন্ত্রণাদাতার যে বৈজ্ঞানিক মেকানিজম ডিকোড করা হয়েছে, তা Cyber Security ও Cognitive Science-এর \"Stealth Malware & False Data Injection Attack\"-এর এক পরম রূপ। 'ওয়াসওয়াসাহ' মানে এমন অতি-সূক্ষ্ম সিগন্যাল যা মানুষের ব্রেনের প্রি-ফ্রন্টাল কর্টেক্সে (সচেতন মন) সরাসরি ধরা পড়ে না, বরং অবচেতন মনে ক্ষতিকর ড্রাইভ তৈরি করে। আর 'খান্নাস' মানে হলো যে ডিটেকশন এড়াতে সিগন্যাল পুশ করেই ব্যাক-এন্ডে লুকিয়ে যায় (Trojan/Spyware)। আল্লাহর নামের সিকিউরিটি ফায়ারওয়াল এই স্টেলথ ম্যালওয়্যারকে ব্লক করে।"
  },
  5: {
    bn: "যে malware-টি মানুষের subconscious data-buffering zone, neural network ও চিন্তা processing center-এর (فِي صُدُورِ النَّاسِ) গভীরে অনবরত ক্ষতিকারক trash data, কুচিন্তা ও cognitive friction inject (يُوَسْوِسُ) করে OOS হ্যাক করতে চায়;",
    en: "Which surreptitiously injects corrupting data, cognitive friction, and deceptive impulses into the subconscious data-buffering zones and neural networks of humanity (الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ);",
    notes: "ফী ছুদূরিন নাস (فِي صُدُورِ النَّاسِ — অবচেতন ডেটা-বাফারিং জোন ও লিম্বিক সিস্টেম): ৫ নম্বর আয়াতে কুমন্ত্রণা দেওয়ার স্থানাঙ্ক ডিকোড করা হয়েছে। 'ছুদূর' হলো মস্তিষ্কের \"Subconscious Data-Buffering Zone / Limbic System\"—যেখানে চিন্তা মূল মেমোরিতে লক হওয়ার আগে প্রসেস ও ফিল্টার হয়। আক্রমণকারী সরাসরি মূল সিদ্ধান্ত কেন্দ্র হ্যাক করতে পারে না; সে অবচেতন উইন্ডোতে এসে ভুল ডাটার ভাইব্রেশন তৈরি করে। সালাত ও তাকওয়ার ফায়ারওয়াল প্রটোকল দিয়ে এই বাফারিং জোনকে প্রটেক্ট করতে হয়।"
  },
  6: {
    bn: "তা হোক মানুষের দৃশ্যমান optical spectrum-এর বাইরের উচ্চ-শক্তির plasma-based intelligent malware source (مِنَ الْجِنَّةِ) থেকে, কিংবা কার্বন-ভিত্তিক human malware গোষ্ঠী বা hacker node-সমূহের (وَالنَّاسِ) ইন্টারফেস থেকে।",
    en: "Originating whether from non-baryonic plasma-based entity vectors beyond the visible spectrum (مِنَ الْجِنَّةِ), or from corrupted human peer nodes and biological threat agents (وَالنَّاسِ).'",
    notes: "মিনাল জিন্নাতী ওয়ান নাস (مِنَ الْجِنَّةِ وَالنَّاسِ — মাল্টি-প্ল্যাটফর্ম থ্রেট ভেক্টর): ৬ নম্বর আয়াতে ক্ষতিকর ভাইরাসের দুটি প্রধান সোর্স বা Threat Vectors স্পষ্ট করা হয়েছে: ১. জ্বিন (Non-Baryonic / Plasma Sources): দৃশ্যমান আলোক বর্ণালীর বাইরের উচ্চ-শক্তির অদৃশ্য ভাইব্রেশন যা অবচেতন মনকে লক্ষ্য করে। ২. ইনসান (Baryonic / Human Sources): সমাজে থাকা করাপ্টেড নোড ও ক্ষতিকর মানুষের ব্রডকাস্ট করা সিগন্যাল। মহাজাগতিক আদি সোর্সের জিরো-ট্রাস্ট সিকিউরিটি শিল্ড উভয় থ্রেট ভেক্টরের বিরুদ্ধেই ১০০% সিস্টেমিক প্রটেকশন নিশ্চিত করে।"
  }
};

for (const targetPath of targetPaths) {
  if (!fs.existsSync(targetPath)) {
    console.warn(`File not found: ${targetPath}`);
    continue;
  }
  const raw = fs.readFileSync(targetPath, "utf-8");
  const data = JSON.parse(raw);

  let updatedCount = 0;
  for (const item of data.ayahs) {
    const u = updates[item.ayah];
    if (u) {
      item.scientific_translation_bn = u.bn;
      item.scientific_translation_en = u.en;
      item.modern_translation_bn = u.bn;
      item.modern_translation_en = u.en;
      if (u.notes) {
        item.lexicon_modern_notes = u.notes;
      }
      updatedCount++;
    }
  }

  fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`Updated ${updatedCount} ayahs in ${targetPath}`);
}

import fs from "fs";
import path from "path";

const targetPaths = [
  path.resolve("public/data/quran/surahs/90.json"),
  path.resolve("public/data/quran/surahs/init/90.json"),
  path.resolve("android/app/src/main/assets/data/quran/surahs/90.json")
];

const updates = {
  1: {
    bn: "আমি এই লোকাল ডেটা-হাব (بِهَٰذَا الْبَلَدِ) -এর রেফারেন্স দিয়ে সিস্টেমিক ডিক্লেয়ারেশন (لَا أُقْسِمُ) করছি!",
    en: "I make a systemic declaration referencing this local data-hub!",
    notes: "লা উকসিমু বি-হাযাল বালাদ (لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ — লোকাল ডেটা-হাব ও সিস্টেমিক ডিক্লেয়ারেশন): 'বালাদ' হলো লোকাল সিস্টেম বা পরিবেশগত নোড। সোর্স আর্কিটেক্ট লোকাল ডেটা-হাবের রেফারেন্স টেনে সিস্টেমিক ডিক্লেয়ারেশন বা সার্বভৌম ঘোষণা জারি করছেন।"
  },
  2: {
    bn: "আর তুমি এই লোকাল ডেটা-হাবে (بِهَٰذَا الْبَلَدِ) অ্যাক্সেস প্রিভিলেজ (حِلٌّۢ) -এ আছো।",
    en: "And you hold access privilege within this local data-hub.",
    notes: "হিল্লুম বি-হাযাল বালাদ (حِلٌّۢ بِهَٰذَا الْبَلَدِ — অ্যাক্সেস প্রিভিলেজ): এই লোকাল ডেটা-হাবে তোমার রয়েছে বিশেষ অ্যাক্সেস অনুমতি ও পূর্ণ অবস্থানিক স্বাধীনতা।"
  },
  3: {
    bn: "এবং জেনারেশনাল নোড (وَالِدٍ) ও তার সাব-নোড (وَمَا وَلَدَ) -এর রেফারেন্স।",
    en: "And by the reference of the generational node and whatever sub-nodes it generates.",
    notes: "ওয়ালিদিওঁ ওয়া মা ওয়ালাদ (وَوَالِدٍ وَمَا وَلَدَ — জেনারেশনাল নোড ও সাব-নোড): প্যারেন্ট নোড এবং তা থেকে উদ্ভূত পরবর্তী বংশাণুক্রমিক সাব-নোডসমূহের ধারাবাহিক ডেটা-রেফারেন্স।"
  },
  4: {
    bn: "নিশ্চয়ই আমি কার্বন-ভিত্তিক মানব নোড (الْإِنسَانَ) -কে সিস্টেমিক কনস্ট্রেইন্ট ও চ্যালেঞ্জ (فِي كَبَدٍ) -এর মোডে ক্রিয়েট (خَلَقْنَا) করেছি (لَقَدْ)।",
    en: "Indeed, We created the carbon-based human node in a mode of systemic constraints and challenges.",
    notes: "কাবাদুন (كَبَدٍ — সিস্টেমিক কনস্ট্রেইন্ট ও চ্যালেঞ্জ / কষ্ট): মানব নোডের মৌলিক ডিজাইন কোডই এমনভাবে প্রোগ্রাম করা হয়েছে যে তাকে সর্বদা সিস্টেমিক প্রতিরোধ, সীমাবদ্ধতা ও প্রতিকূলতার মধ্য দিয়ে অপ্টিমাইজ হতে হয়।"
  },
  5: {
    bn: "সে কি তার ওওএস-এ এই ভুল ডেটা-অ্যানালাইসিস (أَيَحْسَبُ) রান করে যে — কোনো সিস্টেমিক অথরিটি (أَحَدٌ) তার ওপর কন্ট্রোল (يَقْدِرَ) করতে পারবে না (أَن لَّن)?",
    en: "Does it execute this flawed data-analysis within its OS, presuming that no systemic authority can ever exercise control over it?",
    notes: "কন্ট্রোল অ্যান্ড সিস্টেমিক অথরিটি (أَيَحْسَبُ أَن لَّن يَقْدِرَ عَلَيْهِ أَحَدٌ): ইগো-ড্রিভেন ডেটা-লুপের কারণে মানব নোড ভ্রান্ত বিশ্লেষণ করে যে তার উপর কোনো কেন্দ্রীয় মনিটরিং বা সুপারভাইজরি ক্ষমতার নিয়ন্ত্রণ নেই।"
  },
  6: {
    bn: "সে রেসপন্স করবে (يَقُولُ): ‘আমি ম্যাসিভ রিসোর্স অ্যালোকেশন (مَالًا لُّبَدًا) -কে ডিপ্লিট (أَهْلَكْتُ) করেছি [অর্থাৎ, আমি প্রচুর সম্পদ খরচ করেছি]।’",
    en: "It responds: 'I have depleted massive resource allocations [i.e., consumed vast wealth]!'",
    notes: "লুবাদুন (لُّبَدًا — ম্যাসিভ রিসোর্স অ্যালোকেশন / প্রচুর সম্পদ): স্তূপীকৃত ও অপরিমিত পরিমাণ সম্পদ বা শক্তিকে অহংকারবশত অপচয় ও ক্ষয় (ডিপ্লিট) করার আত্মঘাতী দাবি।"
  },
  7: {
    bn: "সে কি তার ওওএস-এ এই ভুল ডেটা-অ্যানালাইসিস (أَيَحْسَبُ) রান করে যে — কোনো সিস্টেমিক মনিটর (أَحَدٌ) তাকে দেখেনি (أَن لَّمْ يَرَهُ)?",
    en: "Does it execute this flawed data-analysis within its OS, presuming that no systemic monitor has observed it?",
    notes: "সিস্টেমিক মনিটরিং (أَن لَّمْ يَرَهُ أَحَدٌ): মহাজাগতিক সার্ভেইল্যান্স ও রিয়েল-টাইম ডেটা-ট্র্যাকিং সার্বক্ষণিক সক্রিয় রয়েছে—মানুষ তা অস্বীকার করে ভ্রান্তিতে পতিত হয়।"
  },
  8: {
    bn: "আমি কি তাকে ডুয়াল ভিজুয়াল সেন্সর (عَيْنَيْنِ) দেইনি (أَلَمْ نَجْعَل لَّهُ)?",
    en: "Did We not configure for it dual visual sensors?",
    notes: "আইনাইন (عَيْنَيْنِ — ডুয়াল ভিজুয়াল সেন্সর): ত্রিমাত্রিক অপটিক্যাল ইনপুট গ্রহণ ও প্রসেস করার জন্য প্রদত্ত দ্বৈত ভিজুয়াল রিসেপ্টর।"
  },
  9: {
    bn: "এবং একটি ভোকাল-আউটপুট সেন্সর (وَلِسَانًا) ও ডুয়াল আর্টিকুলেশন টার্মিনাল (وَشَفَتَيْنِ)?",
    en: "And a vocal-output sensor along with dual articulation terminals?",
    notes: "লিসান ও শাফাতাইন (وَلِسَانًا وَشَفَتَيْنِ — ভোকাল সেন্সর ও ডুয়াল আর্টিকুলেশন টার্মিনাল): ডেটা ট্রান্সমিশন ও যোগাযোগ প্রটোকলের জন্য প্রদত্ত বাকযন্ত্র ও দ্বৈত ওষ্ঠাধর।"
  },
  10: {
    bn: "এবং আমি তাকে দুইটি অপ্টিমাইজড ডেটা-পাথওয়ে (النَّجْدَيْنِ) -তে নেভিগেট (وَهَدَيْنَاهُ) করেছি [অর্থাৎ, ভালো-মন্দের পথ দেখানো হয়েছে]।",
    en: "And We navigated it onto two optimized data-pathways [i.e., guided towards two distinct computational trajectories].",
    notes: "নাজদাইন (النَّجْدَيْنِ — দুইটি অপ্টিমাইজড ডেটা-পাথওয়ে / দুটি পথ): সুবিন্যস্ত পথনির্দেশনা—একটি এন্ট্রপিক নেগেটিভ পথ এবং অপরটি সিস্টেম-অ্যালাইনড পজিটিভ চ্যালেঞ্জ পাথ।"
  },
  11: {
    bn: "অতএব সে সিস্টেমিক চ্যালেঞ্জ পাথ (الْعَقَبَةَ) -এ এন্টার (اقْتَحَمَ) করেনি (فَلَا) [অর্থাৎ, সে কঠিন ডেটা-পাথ অতিক্রম করেনি]।",
    en: "Yet it did not enter into the systemic challenge path [i.e., it failed to traverse the steep data-gradient].",
    notes: "আক্বাবাতুন (الْعَقَبَةَ — সিস্টেমিক চ্যালেঞ্জ পাথ / কঠিন পথ): উচ্চ-উদ্যোগ ও আত্মত্যাগ দাবি করা খাড়াই পথ, যা অতিক্রম করলে মানব নোড নৈতিক ও আধ্যাত্মিক পূর্ণতা লাভ করে।"
  },
  12: {
    bn: "আর তোমার ওওএস-এ কীভাবে ডিকোড (وَمَا أَدْرَاكَ) করা সম্ভব — সেই সিস্টেমিক চ্যালেঞ্জ পাথ (الْعَقَبَةُ) আসলে কী (مَا)?",
    en: "And what can decode within your OS what that systemic challenge path truly is?",
    notes: "ওয়ামা আদরাকা মাল আক্বাবাহ (وَمَا أَدْرَاكَ مَا الْعَقَبَةُ): এই সিস্টেমিক চ্যালেঞ্জ পাথের গভীর তাৎপর্য মানুষের সাধারণ কগনিটিভ প্রসেসিংয়ের অতীত।"
  },
  13: {
    bn: "(তা হলো) সাবঅর্ডিনেট নোডকে (رَقَبَةٍ) আনলক ও ডি-কনস্ট্রেইন (فَكُّ) করা।",
    en: "(It is) the unlocking and de-constraining of a subordinate node.",
    notes: "ফাক্কু রাকাবাহ (فَكُّ رَقَبَةٍ — আনলক ও ডি-কনস্ট্রেইন): পরাধীন বা বন্দি সাবঅর্ডিনেট নোডকে শৃঙ্খলমুক্ত করা এবং সমাজে সাম্য ও ব্যক্তিস্বাধীনতা পুনরুদ্ধার করা।"
  },
  14: {
    bn: "অথবা ডেটা-শূন্যতার ডে (فِي يَوْمٍ ذِي مَسْغَبَةٍ) -তে ডেটা-সাসটেনেন্স স্ট্রিম (إِطْعَامٌ) অ্যালোকেট করা।",
    en: "Or allocating a data-sustenance stream during a cycle of severe data-scarcity.",
    notes: "মাসগাবাতুন (مَسْغَبَةٍ — ডেটা-শূন্যতা / তীব্র অভাব-দুর্ভিক্ষ): চরম রিসোর্স-সংকট ও দুর্ভিক্ষের সময়ে জীবনধারণের মৌলিক উপকরণ (খাদ্য/শক্তি) বণ্টন ও সরবরাহ বজায় রাখা।"
  },
  15: {
    bn: "অরফান ডেটা-নোড (يَتِيمًا) — যার সাথে ক্লোজ-নেটওয়ার্ক কানেকশন (ذَا مَقْرَبَةٍ) রয়েছে।",
    en: "To an orphan data-node possessing a close-network connection.",
    notes: "মাক্বারাবাতুন (মَقْرَبَةٍ — ক্লোজ-নেটওয়ার্ক কানেকশন / নিকটাত্মীয়): সামাজিক নেটওয়ার্কের নিকটবর্তী অরফান বা অভিভাবকহীন সংবেদনশীল নোডকে অগ্রাধিকার দিয়ে সহায়তা প্রদান।"
  },
  16: {
    bn: "অথবা লো-রিসোর্স নোড (مِسْكِينًا) — যে ডেটা-আইসোলেটেড (ذَا مَتْرَبَةٍ) অবস্থায় আছে [অর্থাৎ, সম্পদহীন ও পরিত্যক্ত]।",
    en: "Or to a low-resource node residing in a state of data-isolation [i.e., destitute and disconnected].",
    notes: "মাতরাবাতুন (مَتْرَبَةٍ — ডেটা-আইসোলেশন / ধূলিধূসর অবস্থা): নিঃস্ব, সহায়-সম্বলহীন ও সমাজ থেকে বিচ্ছিন্ন হয়ে পড়া প্রান্তিক নোডসমূহের পুনর্বাসন নিশ্চিত করা।"
  },
  17: {
    bn: "অতঃপর সে তাদের অন্তর্ভুক্ত হয় (ثُمَّ كَانَ مِنَ) — যারা সিস্টেম-ভেরিফাইড (آمَنُوا) হয়েছে এবং পরস্পরকে সিস্টেম টলারেন্স (بِالصَّبْرِ) -এর ও কম্পাসনেট ডেটা-প্যাকেট (بِالْمَرْحَمَةِ) -এর উপদেশ দেয় (وَتَوَاصَوْا)।",
    en: "Then becoming among those who are system-verified and mutually counsel systemic tolerance and transmit compassionate data-packets.",
    notes: "তাওয়াসাও বিস-সাবরি ওয়া বিল-মারহামাহ (وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ): সিস্টেম-ভেরিফাইড নোডদের দ্বিমুখী দায়িত্ব—ধৈর্য ও সহনশীলতার ফিল্টার রক্ষা করা এবং পারস্পরিক দয়া ও সহমর্মিতার ডেটা বিনিময়।"
  },
  18: {
    bn: "তারাই পজিটিভ ডেটা-অ্যালাইনড নোড (أَصْحَابُ الْمَيْمَنَةِ) [অর্থাৎ, সিস্টেমের ডান-অ্যালাইনড সাফল্যপ্রাপ্ত নোড]।",
    en: "Those are the positive data-aligned nodes [i.e., the system's right-aligned, optimized nodes].",
    notes: "আসহাবুল মাইমানাহ (أَصْحَابُ الْمَيْمَنَةِ — পজিটিভ ডেটা-অ্যালাইনড নোড / ডানপন্থী): সোর্স আর্কিটেক্টের সার্বিক সিস্টেম প্রটোকলের সাথে পূর্ণ সামঞ্জস্যশীল সফল ও মুক্তিপ্রাপ্ত নোড।"
  },
  19: {
    bn: "আর যারা আমাদের ডেটা-সিগনেচারসমূহ (بِآيَاتِنَا) -কে সিস্টেম রিজেক্ট (كَفَرُوا) করেছে — তারাই নেগেটিভ ডেটা-অ্যালাইনড নোড (أَصْحَابُ الْمَشْأَمَةِ) [অর্থাৎ, সিস্টেমের বাম-অ্যালাইনড ক্ষতিগ্রস্ত নোড]।",
    en: "And those who system-reject Our data-signatures—they are the negative data-aligned nodes [i.e., the system's left-aligned, compromised nodes].",
    notes: "আসহাবুল মাশ'আমাহ (أَصْحَابُ الْمَشْأَمَةِ — নেগেটিভ ডেটা-অ্যালাইনড নোড / বামপন্থী): সুস্পষ্ট প্রমাণ ও ডেটা-সিগনেচার প্রত্যাখ্যানকারী এবং এন্ট্রপির দিকে ধাবিত হওয়া ক্ষতিগ্রস্ত নোড।"
  },
  20: {
    bn: "তাদের ওপর থাকবে পার্মানেন্ট ডাইমেনশনাল এনক্যাপসুলেটেড ক্র্যাশ-জোন (نَارٌ مُّؤْصَدَةٌۢ) [অর্থাৎ, চারদিক থেকে লকড থার্মোডাইনামিক পেনাল্টি ফিল্ড]।",
    en: "Enveloping them shall be a permanently dimensional encapsulated crash-zone [i.e., a locked thermodynamic penalty field].",
    notes: "নারুন মু'সাদাহ (نَارٌ مُّؤْصَدَةٌۢ — এনক্যাপসুলেটেড ক্র্যাশ-জোন): চারদিক থেকে সিলগালা করা চরম তাপীয় ও শক্তিগত পেনাল্টি ফিল্ড, যেখান থেকে কোনো বহির্গমন অসম্ভব।"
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
      item.modern_translation_bn = "";
      item.modern_translation_en = "";
      if (u.notes) {
        item.lexicon_modern_notes = u.notes;
      }
      if (!item.metadata) item.metadata = {};
      item.metadata.consistency_4_82 = true;
      item.metadata.scientific_translation_bn = u.bn;
      item.metadata.scientific_translation_en = u.en;
      if (u.notes) {
        item.metadata.lexicon_modern_notes = u.notes;
      }
      updatedCount++;
    }
  }

  fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`Updated ${updatedCount} ayahs in ${targetPath}`);
}

// Generate SQL for Cloudflare D1
const primaryData = JSON.parse(fs.readFileSync(targetPaths[0], "utf-8"));
let sql = "-- SQL Script to update Surah 90 (Al-Balad) in Cloudflare D1\n\n";

for (const a of primaryData.ayahs) {
  const sBn = (a.scientific_translation_bn || "").replace(/'/g, "''");
  const sEn = (a.scientific_translation_en || "").replace(/'/g, "''");
  const notes = (a.lexicon_modern_notes || "").replace(/'/g, "''");

  sql += `-- Ayah ${a.ayah}\n`;
  sql += `INSERT INTO verse_translations (id, surah, ayah, lang, text, note, updated_at) VALUES ('90_${a.ayah}_scientific_bn', 90, ${a.ayah}, 'scientific_bn', '${sBn}', '${notes}', CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET text=excluded.text, note=excluded.note, updated_at=excluded.updated_at;\n`;
  sql += `INSERT INTO verse_translations (id, surah, ayah, lang, text, note, updated_at) VALUES ('90_${a.ayah}_scientific_en', 90, ${a.ayah}, 'scientific_en', '${sEn}', '${notes}', CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET text=excluded.text, note=excluded.note, updated_at=excluded.updated_at;\n\n`;
}

fs.writeFileSync(path.resolve("scripts/update-surah-90-scientific.sql"), sql, "utf-8");
console.log("Generated scripts/update-surah-90-scientific.sql successfully!");


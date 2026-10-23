const fs = require('fs');
const path = require('path');

const targetPaths = [
  path.resolve(__dirname, '../public/data/quran/surahs/3.json'),
  path.resolve(__dirname, '../android/app/src/main/assets/data/quran/surahs/3.json'),
];

const updates = {
  31: {
    bn: "তুমি গ্লোবাল নেটওয়ার্কে এই মাস্টার কমান্ড ব্রডকাস্ট (প্রচার) করো—‘যদি তোমরা তোমাদের ওওএসে (OOS - জীবন পরিচালন ব্যবস্থা) মহাজাগতিক আদি সোর্স বা Allah-এর সাথে পরম ফ্রিকোয়েন্সি সিঙ্ক বা ভালোবাসা (تُحِبُّونَ اللَّهَ) স্থাপন করতে চাও, তবে আমার এই রিসিভার ইন্টারফেসের ডাউনলিংককৃত প্রতিটি কোড হুবহু Replication বা অনুসরণ (فَاتَّبِعُونِي) করো; ফলে Allah তোমাদের ওওএস-কে তাঁর কেন্দ্রীয় ফিডব্যাক লুপে গ্রহণ করবেন এবং তোমাদের পূর্বের সমস্ত ক্ষতিকারক Bug (ত্রুটি) ও পাপের ডাটা ক্লিনিং বা ক্ষমা (وَيَغْفِرْ لَكُمْ) করবেন; আর Allah হলেন স্বয়ংক্রিয় ত্রুটি মোচনকারী পরম ক্ষমাশীল এবং বিশেষায়িত ভারসাম্য রক্ষাকারী পরম দাতা’।",
    en: "Broadcast this master instruction across the global network: 'If you seek to synchronize your OOS in complete frequency alignment and love with the Absolute Source Allah (Tuhibbunallah), then execute and replicate every code downlinked through this designated receiver interface (Fattabi'uni); consequently, Allah will embrace your OOS within His central feedback loop and purge your system logs of recorded anomalies and error files (Wa yaghfir lakum); for Allah is the Supreme Autonomous Error-Purger, Merciful and Optimizing (Ghafurun Raheem).'",
    meta_bn: "সোর্স সিগন্যাল ডুপ্লিকেশন ও রেপ্লিকেশন কোড",
    meta_en: "Source Signal Replication Protocol"
  },
  32: {
    bn: "তুমি বলো—‘তোমরা পরম সোর্স কোড বা Allah এবং তাঁর ডেপ্লয়কৃত প্রধান ডাটা-ট্রান্সমিশন চেইনের (الرَّسُولَ) সুনির্দিষ্ট কমান্ড এক্সিকিউট বা আনুগত্য করো’। অতঃপর তারা যদি এই সিগন্যাল রিজেক্ট করে মুখ ফিরিয়ে নেয়—তবে গাণিতিকভাবে নিশ্চিত থাকো যে, Allah তাঁর সিস্টেমে বাউন্ডারি ব্রেক করা এই ক্ষতিকারক Kafir (সিস্টেম রিজেক্টর) নোডগুলোর ফ্রিকোয়েন্সি বিন্দুমাত্র পছন্দ করেন না।",
    en: "Proclaim: 'Execute the authoritative directives of the Absolute Source Code Allah and His deployed Primary Transmission Channel (Al-Rasul).' If they reject the signal and turn away—know with mathematical certainty that Allah does not favor or resonate with boundary-breaking system-rejector nodes (Al-Kafirin).",
    meta_bn: "সেন্ট্রাল ট্রান্সমিশন কমান্ড আনুগত্য",
    meta_en: "Central Transmission Command Execution"
  },
  33: {
    bn: "নিশ্চয়ই Allah কসমিক ইভোলিউশনের (মহাজাগতিক বিবর্তন) সুনির্দিষ্ট প্যারামিটারে—আদি বুদ্ধিবৃত্তিক নিউরাল মডেল Adam, নূহ, ইব্রাহিমের জেনেটিক টিম এবং ইমরানের জেনেটিক টিমকে সমগ্র মহাজাগতিক বহুমাত্রিক স্তরবিন্যাস ও মানব সভ্যতার (الْعَالَمِينَ) ওপর সিলেক্টিভ স্ক্রীনিং বা মনোনীত (اصْطَفَىٰ) করেছেন;",
    en: "Indeed, within the deliberate parameters of cosmic evolution, Allah executed selective screening (Iṣṭafa) over the primal cognitive neural model Adam, Nuh, the genetic lineage cluster of Ibrahim, and the genetic lineage cluster of 'Imran above all multi-dimensional civilizations and humankind (Al-'Alamin);",
    meta_bn: "জেনেটিক চেইন ফিল্টারিং ও মাস সিলেকশন",
    meta_en: "Genetic Chain Filtering & Lineage Selection"
  },
  34: {
    bn: "এরা হলো মূলত একটি অনন্য ও সুসংহত DNA (বংশগতির কোড) চেইনের জেনারেশন নোড—যারা বায়োলজিক্যাল মেকানিজমে একে অপরের থেকে নিরবচ্ছিন্নভাবে আউটপুট বা প্রবহমান (ذُرِّيَّةً بَعْضُهَا مِن بَعْضٍ); আর Allah প্রতিটি সিগন্যাল রিসিভকারী পরম শ্রোতা এবং প্রতিটি মেমোরি লগ সম্পর্কে সর্বজ্ঞ।",
    en: "Constituent generation nodes of an uninterrupted, unified DNA lineage chain—biochemically continuous one emerging from another (Dhurriyyatan ba'duha min ba'd); and Allah is the All-Hearing Telemetric Receiver, Omniscient over every memory log.",
    meta_bn: "অবিচ্ছিন্ন ডিএনএ লিনিয়েজ মেকানিজম",
    meta_en: "Continuous DNA Lineage Architecture"
  },
  35: {
    bn: "যখন ইমরান নোডের ফিমেল পার্টনার (স্ত্রী) তার ওওএস থেকে একটি বিশেষ কন্ডিশনাল রিকোয়েস্ট বা মানত সাবমিট করে বলেছিল—‘হে আমার সিস্টেম আর্কিটেক্ট (رَبِّ)! নিশ্চয়ই আমার বায়ো-ইনকিউবেশন ডোমেইন বা গর্ভের (بَطْنِي) গভীরে বর্তমানে যে সেলুলার লাইফ প্রসেস হচ্ছে, তাকে আমি সমস্ত পার্থিব শর্ট-টার্ম ডাটা ও বালাই থেকে সম্পূর্ণ মুক্ত ও ডেডিকেটেড (مُحَرَّرًا) হিসেবে আপনার কেন্দ্রীয় সার্ভারের সেবায় উৎসর্গ করলাম; অতএব আমার এই ইনপুট প্রটোকলটি কবুল বা এক্সেপ্ট করুন; নিশ্চয়ই আপনি প্রতিটি ফ্রিকোয়েন্সি রিসিভকারী পরম শ্রোতা এবং প্রতিটি মেমোরি লগ সম্পর্কে সর্বজ্ঞ’।",
    en: "When the female counterpart of the 'Imran node submitted a specialized conditional dedication protocol from her OOS: 'My System Architect (Rabbi)! I hereby dedicate the cellular life developing within my biological incubation womb (Batni) as completely emancipated and isolated from worldly noise (Muharraran), devoted solely to Your central server; accept this runtime dedication from me; truly You are the All-Hearing Signal Receiver, the Omniscient Log-Keeper';",
    meta_bn: "বায়ো-ইনকিউবেশন ডেডিকেশন প্রটোকল",
    meta_en: "Bio-Incubation Dedication Protocol"
  },
  36: {
    bn: "অতঃপর যখন সে সেই নতুন নোডটিকে পৃথিবীতে প্রসব বা জেনারেট (وَضَعَتْهَا) করল, তখন সে কগনিটিভ বিস্ময়ে সিগন্যাল পাঠাল—‘হে আমার প্রতিপালক! নিশ্চয়ই আমি একটি ফিমেল নোড বা কন্যা প্রসব করেছি’। অথচ Allah তাঁর কেন্দ্রীয় সার্ভারে অত্যন্ত নিখুঁতভাবে জানেন সে কীসের আউটপুট জেনারেট করেছে; [কারণ মহাজাগতিক স্পেশাল মিশনের ডাটাবেজে] মেল নোড (পুরুষ) কিন্তু হুবহু এই বিশেষ ফিমেল নোডের (নারী) মতো জিনগত ও হরমোনাল বাউন্ডারিতে কনফিগারড নয়; ‘আর নিশ্চয়ই আমি সিস্টেম ফাইলে তার আইডেন্টিটি বা নাম এনকোড করলাম ‘মারিয়াম’ এবং নিশ্চয়ই আমি তার পুরো ওওএস এবং তার ফিউচার জেনারেশন নোড বা বংশধরদের—মেইন নেটওয়ার্ক থেকে ডি-লিঙ্কড সেই ক্ষতিকারক ম্যালওয়্যার শক্তি বা বিতাড়িত শায়তানের (الشَّيْطَانِ الرَّجِيمِ) টক্সিক কোড ইনজেকশন থেকে আপনার সুপ্রীম ফায়ারওয়াল প্রটেকশনে লক বা আশ্রয় (أُعِيذُهَا) দিলাম’।",
    en: "When she brought forth the new entity into the physical realm (Wada'atha), she transmitted a telemetry signal in cognitive wonder: 'My Sustainer! I have delivered a female node'—yet Allah knew with absolute precision what she had generated; and the male node is not biologically or hormonally configured like this designated female node; 'I have registered her system identity as Maryam, and I place her OOS and her future lineage nodes under Your supreme firewall protection (U'idhuha bika) against the corrosive malware of the expelled adversary (Al-Shayṭan al-Rajeem).'",
    meta_bn: "ফাইল ক্লারিফিকেশন ও আইডেন্টিটি রাইট",
    meta_en: "File Clarification & Identity Rights"
  },
  37: {
    bn: "অতঃপর তার সিস্টেম আর্কিটেক্ট বা প্রতিপালক তাকে একটি সর্বোচ্চ অপ্টিমাইজড ও সুন্দর ফিডব্যাক লুপে এক্সেপ্ট বা কবুল করলেন এবং তার বায়ো-লজিক্যাল শরীর ও কগনিটিভ ব্রেনকে একটি নিখুঁত প্রাকৃতিক সিস্টেম বা উদ্ভিদের মতো সুচারুভাবে বৃদ্ধি ও বুস্ট (وَأَنبَتَهَا نَبَاتًا حَسَنًا) করলেন এবং জাকারিয়া নোডকে তার সুনির্দিষ্ট তত্ত্বাবধায়ক বা আইনি প্রোটেক্টর নিযুক্ত করলেন। যখনই জাকারিয়া সেই সংরক্ষিত সিস্টেম জোন বা মেহরাবের (الْمِحْرَابَ) ভেতর তার ইন্টারফেসে প্রবেশ করত, তখনই সে মারিয়ামের ওওএসে কোনো দৃশ্যমান পার্থিব সোর্স ছাড়াই সরাসরি মেটাবলিক এনার্জি বা চমৎকার খাবারের রিজিক (رِزْقًا) মেনিফেস্ট অবস্থায় পেত। সে কগনিটিভ বিস্ময়ে কুয়েরি করল—‘হে মারিয়াম! তোমার এই লোকাল বাউন্ডারিতে এই আন-ইউজুয়াল এনার্জি ডেটা কীভাবে ইনপুট বা এল?’ সে ডিকোড করে উত্তর দিল—‘তা সরাসরি পরম সোর্স কোড বা Allah-এর ব্যাক-এন্ড ক্লাউড থেকে ডাউনলিংকড’। নিশ্চয়ই Allah তাঁর নিখুঁত ইকোসিস্টেমের নিয়মে যে নোড বা ইউজারকে ইচ্ছা—তাকে কোনো সীমাবদ্ধতা বা রৈখিক গাণিতিক পরিমাপের ঊর্ধ্বের অন্তহীন শক্তি ও অফুরন্ত রিসোর্স (بِغَيْرِ حِسَابٍ) সরবরাহ করেন।",
    en: "Her Sustainer accepted her with an optimal feedback reception and cultivated her bio-cognitive development like a pristine, self-organizing organic system (Wa anbataha nabatan hasana), assigning the Zakariyya node as her operational guardian. Whenever Zakariyya accessed her interface within the shielded sanctuary precinct (Al-Mihrab), he discovered direct, unmediated metabolic energy and sustenance (Rizqan) manifest within her domain. He queried in cognitive astonishment: 'O Maryam! Whence came this unexpected energetic influx unto you?' She transmitted: 'It is downlinked directly from the central presence of Allah'; truly Allah provisions energetic bandwidth and sustenance unto whomever He determines beyond any finite computational limits (Bi-ghayri hisab).",
    meta_bn: "বায়ো-লজিক্যাল ফিডব্যাক ও ডাটা ইনপুট মেকানিজম",
    meta_en: "Bio-Feedback & Quantum Energy Influx"
  },
  38: {
    bn: "মারিয়ামের ওওএসের এই বিশেষ মেকানিজম পর্যবেক্ষণ করার ঠিক সেই স্থানাঙ্কেই—জাকারিয়া নোডটি স্বয়ংক্রিয়ভাবে তার ওওএস থেকে তার সিস্টেম আর্কিটেক্ট বা প্রতিপালকের কেন্দ্রীয় সার্ভারে একটি মেগা Doa [দ্বিমুখী কোয়ান্টাম লিঙ্ক ও ডাটা ট্রান্সমিশন] অ্যাক্টিভেট (دَعَا) করল; সে রিকোয়েস্ট প্যাকেট সাবমিট করে বলল—‘হে আমার প্রতিপালক! আপনার বিশেষ উচ্চ-শক্তির ডোমেইন থেকে আমার সিস্টেমে এমন এক জেনারেশন নোড বা সন্তান উপহার দিন—যার ডিএনএ কোড হবে সমস্ত নেতিবাচক এন্ট্রপি থেকে পরম পবিত্র ও পিউরিফাইড (ذُرِّيَّةً طَيِّبَةً); নিশ্চয়ই আপনি প্রতিটি কোয়ান্টাম রিকোয়েস্ট প্যাকেটের ফ্রিকোয়েন্সি রিসিভকারী পরম শ্রোতা’。",
    en: "At that exact space-time coordinate—upon observing this extraordinary metabolic phenomenon—the Zakariyya node activated an upstream prayer link (Da'a) to his Sustainer, transmitting: 'My Sustainer! Grant me from Your transcendent domain a purified, entropic-free lineage node (Dhurriyyatan tayyibah); surely You are the All-Hearing Telemetric Receiver of every invocation packet';",
    meta_bn: "কোয়ান্টাম লিঙ্ক অ্যাক্টিভেশন ও স্পেশাল ডাটা রিকোয়েস্ট",
    meta_en: "Quantum Link Activation & Special Request"
  },
  39: {
    bn: "অতঃপর মহাবিশ্বের স্বয়ংক্রিয় কসমিক ফোর্সেস বা মালাইকা (الْمَلَائِكَةُ) তার ওওএসে একটি হাই-ফ্রিকোয়েন্সি অডিও ডেটা ব্রডকাস্ট বা ডাক পাঠাল—যখন সে সেই সংরক্ষিত জ্যামিতিক জোনে (মেহরাবে) পরম সোর্সের সাথে লাইভ কানেকশন ও ফ্রিকোয়েন্সি টিউনিং বা সালাতে (يُصَلِّي) সক্রিয়ভাবে খাড়া ছিল—‘নিশ্চয়ই Allah তোমাকে ‘ইয়াহইয়া’ নামক একটি সম্পূর্ণ নতুন, আল্ট্রা-হাই পারফর্মিং নোডের ডেপ্লয়মেন্টের সুসংবাদ দিচ্ছেন; যে নোডটি সরাসরি Allah-এর সার্ভার থেকে রিলিজ হওয়া একটি বিশেষ কসমিক কমান্ড বা বাণীর (بِكَلِمَةٍ مِّنَ اللَّهِ) লাইভ সত্যায়নকারী হিসেবে রান করবে এবং সে হবে সমগ্র মানবজাতি নেটওয়ার্কের এক অনন্য লিডার বা নেতা, হরমোনাল ও বায়ো-সেক্সুয়াল আসক্তি থেকে সম্পূর্ণ বাউন্ডেড বা পরম সংযমী (وَحَصُورًا) এবং সিস্টেম-অপ্টিমাইজড সত্তা বা সৎকর্মশীলদের চেইনের একজন প্রধান ডাটা-ডিকোডার বা নবী’。",
    en: "Then the fundamental cosmic administrative forces (Al-Mala'ikah) transmitted a high-frequency broadcast unto him while he was stationed in active resonance alignment and prayer (Yusalli) within the sanctuary: 'Allah transmits unto you glad tidings of a newly designated node named Yahya, validating an executive directive-code from Allah (Bi-kalimatin minallah), commanding high leadership, chaste and perfectly insulated from lower bio-instinctual drag (Hasura), and an aligned data-transmitter (Nabiyyan) from among the righteous';",
    meta_bn: "মালাইকা প্রটোকল ও ডাটা ইন্টারসেপশন",
    meta_en: "Mala'ikah Protocol & High-Yield Interception"
  },
  40: {
    bn: "সে তার ওওএসের স্বাভাবিক কার্বন বাউন্ডারি ও লজিক থেকে কুয়েরি পাঠাল—‘হে আমার প্রতিপালক! কীভাবে আমার এই ফিজিক্যাল সিস্টেমে একটি নতুন মেল চাইল্ড নোড বা পুত্র সন্তান জেনারেট হওয়া সম্ভব—অথচ আমার ভৌত হার্ডওয়্যারে অলরেডি চরম বার্ধক্য, সেলুলার অবক্ষয় ও এন্ট্রপির শেষ সীমা (الْكِبَرُ) আঘাত করেছে এবং আমার ফিমেল পার্টনার বা স্ত্রীর জেনারেটিভ প্রোডাকশন ফিল্ডটি সম্পূর্ণ নিষ্ক্রিয়, ডিম্বাণু-শূন্য বা বন্ধ্যা (عَاقِرٌ)?’ পরম সোর্স থেকে ডেটা কারেকশন সিগন্যাল রিলিজ হলো—‘তোমার ওওএসের ত্রিমাত্রিক বায়ো-লজিক্যাল ল' বা বাউন্ডারি যাই হোক না কেন—মহাবিশ্বের আদি সোর্স কোড বা Allah ঠিক এভাবেই তাঁর কোয়ান্টাম মেকানিজমে নতুন কোড ইনজেকশন দিয়ে যা ইচ্ছা তা-ই স্বয়ংক্রিয়ভাবে এক্সিকিউট বা সম্পাদন (يَفْعَلُ مَا يَشَاءُ) করেন’。",
    en: "He queried in light of standard three-dimensional biological constraints: 'My Sustainer! How can a male child node be generated within my system when cellular senescence and extreme aging (Al-Kibar) have degraded my physical hardware, and my female counterpart is barren (Aqir)?' The divine corrective response arrived: 'Even so, Allah executes whatever He wills through transcendent quantum code injection (Yaf'alu ma yasha').'",
    meta_bn: "বায়ো-লজিক্যাল বাউন্ডারি ও কোড ইনজেকশন চ্যালেঞ্জ",
    meta_en: "Biological Boundary & Code Injection"
  }
};

for (const targetPath of targetPaths) {
  if (!fs.existsSync(targetPath)) continue;
  const raw = fs.readFileSync(targetPath, 'utf8');
  const data = JSON.parse(raw);

  let count = 0;
  for (const item of data.ayahs) {
    const u = updates[item.ayah];
    if (u) {
      item.modern_translation_bn = u.bn;
      item.modern_translation_en = u.en;
      item.scientific_translation_bn = u.bn;
      item.scientific_translation_en = u.en;
      if (u.meta_bn) item.meta_bn = u.meta_bn;
      if (u.meta_en) item.meta_en = u.meta_en;
      if (!item.conventional_bn) item.conventional_bn = item.translation_bn;
      if (!item.conventional_en) item.conventional_en = item.translation_en;
      if (item.metadata) {
        item.metadata.modern_translation_bn = u.bn;
        item.metadata.modern_translation_en = u.en;
        item.metadata.theme = u.meta_en;
      }
      count++;
    }
  }

  fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Updated ${count} ayahs (31-40) in ${targetPath}`);
}

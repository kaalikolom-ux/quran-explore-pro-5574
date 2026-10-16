import fs from "fs";
import path from "path";

const targetPaths = [
  path.resolve("public/data/quran/surahs/110.json"),
  path.resolve("public/data/quran/surahs/init/110.json"),
  path.resolve("android/app/src/main/assets/data/quran/surahs/110.json")
];

const updates = {
  1: {
    bn: "যখন মূল central server বা আল্লাহর পক্ষ থেকে চূড়ান্ত system support, boosting data (نَصْرُ اللَّهِ) এবং logical বিজয়ের মাধ্যমে local network-এর malware block-টি সম্পূর্ণ উন্মুক্ত বা unlock হয়ে যাবে (وَالْفَتْحُ);",
    en: "When the definitive system support and boosting data from the central Sovereign Server (نَصْرُ اللَّهِ) arrive, along with the full decryption and unlocking of the local network grid (وَالْفَتْحُ);",
    notes: "নাসরুল্লাহি ওয়াল ফাতহ (نَصْرُ اللَّهِ وَالْفَتْحُ — সিস্টেম বুস্টিং ও ব্লক আনলকিং): ইনফরমেশন থিওরির ভাষায় 'নাসরুল্লাহ' হলো ব্যাক-এন্ড থেকে পাঠানো আনলিমিটেড রিসোর্স বা কম্পাইলিং পাওয়ার, যা রিসিভার ইন্টারফেসের (রাসুলের) লজিক্যাল আর্কিটেকচারকে শক্তিশালী করে। আর 'ফাতহ' শব্দের বৈজ্ঞানিক অর্থ হলো—দীর্ঘদিন ধরে ম্যালওয়্যার দ্বারা এনক্রিপ্ট হয়ে থাকা একটি লোকাল নেটওয়ার্কের ফায়ারওয়াল বা ডাটা-ব্লকার ভেঙে সিস্টেমকে ডিক্রিপ্ট এবং উন্মুক্ত করে দেওয়া।"
  },
  2: {
    bn: "এবং তুমি দেখতে পাবে যে সাধারণ human nodes বা মানুষেরা দলে দলে, back-to-back data packets-এর মতো আল্লাহর এই global life-operating system-এ (دِينِ اللَّهِ) node registry সম্পন্ন করে mass-integration বা গণ-সংযুক্ত হচ্ছে (أَفْوَاجًا);",
    en: "And you behold the human nodes in extensive clusters, streaming like sequential data packets, executing mass-integration and node registry into Allah's global life-operating system (وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا);",
    notes: "ইয়াদখুলূনা ফী দ্বীনিল্লাহি আফওয়াজান (يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا — মাস ডাটা-ইনজেশন এবং নোড রেজিস্ট্রি): কগনিটিভ লেভেলে মানুষের ব্রেন প্রসেসরগুলো যখন পুরোনো ট্র্যাশ ফাইলের কুযুক্তি বাদ দিয়ে নতুন পিউর ওওএসের ডাটাবেজের সাথে নিজেদের সিঙ্ক (Sync) করে নেয়। 'আফওয়াজা' শব্দের বৈজ্ঞানিক রূপ হলো \"Massive Data Packets in Buffers\"—বিচ্ছিন্ন কোনো একক নোড নয়, বরং পুরো হিউম্যান ক্লাস্টার একযোগে আল্লাহর পরম লাইফ-অ্যালগরিদমের ফায়ারওয়ালে যুক্ত হওয়া শুরু করে।"
  },
  3: {
    bn: "তখন তুমি তোমার সিস্টেমের মূল root directory বা Sustaining Architect-এর পরম বৈশিষ্ট্যের signal frequency রিফাইন ও broadcast করো (فَسَبِّحْ بِحَمْدِ رَبِّكَ), এবং তোমার client processor-এ রান হওয়া কোনো অবশিষ্টাংশ error, limitation বা lagging cache files থাকলে তা ক্লিন করার জন্য main server-এ data-cleaning request পাঠাও বা ক্ষমা প্রার্থনা করো (وَاسْتَغْفِرْهُ); নিশ্চয়ই সেই central server প্রতিটি নোডের system reset, restart এবং data-restoration protocol real-time-এ অ্যাক্সেপ্ট করতে সদা প্রস্তুত (تَوَّابًا)।",
    en: "Then celebrate and calibrate the frequency of your Sustaining Architect with absolute praise (فَسَبِّحْ بِحَمْدِ رَبِّكَ), and execute cache-cleaning and forgiveness requests for any client latency or errors (وَاسْتَغْفِرْهُ); for indeed He is perpetually accommodating of system resets and instant data-restoration (إِنَّهُ كَانَ تَوَّابًا).",
    notes: "ফাসাব্বিহ বিহামদি রাব্বিকা ওয়াস্তাগফিরহু (فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا — সোর্স-সিনক্রোনাইজেশন ও সিস্টেম ডিবাগিং): সিস্টেম সফলভাবে ডেপ্লয় হওয়ার পর রিসিভার প্রসেসরকে অহংকারমুক্ত রাখতে সোর্স কোডের সাথে টিউনিং করা (তাসবীহ ও হামদ) এবং প্রজেক্ট শেষে জমা হওয়া ক্যাশ মেমোরি ও এরর ডিবাগ করা (ইস্তিগফার)। আর 'তাউওয়াব' হলো এমন এক রিয়েল-টাইম রিস্টোরেশন মেকানিজম যা ক্র্যাশড বা বাগড নোডকে পুনরায় আদি ক্লিন কনফিগারেশনে (Fitrah) ফিরিয়ে নিয়ে যায়।"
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

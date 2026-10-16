import fs from "fs";
import path from "path";

const targetPaths = [
  path.resolve("public/data/quran/surahs/89.json"),
  path.resolve("public/data/quran/surahs/init/89.json"),
  path.resolve("android/app/src/main/assets/data/quran/surahs/89.json")
];

const updates = {
  1: {
    bn: "অন্ধকার বিদীর্ণ করে আলোকরশ্মি ও দৃশ্যমান ফোটন কণার বিচ্ছুরণ—তথা মহাজাগতিক dawn transition cycle (وَالْفَجْرِ) লক্ষ্য করো অথবা দেখো;",
    en: "Observe and examine the dawn transition cycle—the sudden photon emission and electromagnetic illumination rupturing nocturnal darkness (وَالْفَجْرِ);",
    notes: "আল-ফজর (وَالْفَجْرِ — dawn transition cycle ও ফোটন বিচ্ছুরণ): 'ফজর' শব্দের মূল অর্থ হলো বিদীর্ণ করা বা তীব্র শক্তিতে ফেটে বের হওয়া। রাতের অন্ধকার ও থার্মোডাইনামিক ট্রানজিশন শেষে বায়ুমণ্ডলে দৃশ্যমান ফোটন কণা বিচ্ছুরিত হয়ে সিস্টেমের নতুন আলোকময় অপারেশনাল সাইকেল শুরু হওয়ার মহাজাগতিক বাস্তবতাকে এখানে পরম প্রমাণ ও নির্দেশক হিসেবে লক্ষ্য করতে বলা হয়েছে।"
  },
  2: {
    bn: "এবং মহাজাগতিক ক্যালিব্রেশনের সুনির্দিষ্ট দশটি নিশীথকালীন low-noise time-windows বা orbital synchronization cycles (وَلَيَالٍ عَشْرٍ);",
    en: "And the ten calibrated nocturnal cycles—the low-noise temporal windows optimized for systemic synchronization (وَلَيَالٍ عَشْرٍ);",
    notes: "লায়ালিন আশর (وَلَيَالٍ عَشْرٍ — নিশীথকালীন low-noise time-windows): মহাজাগতিক স্পেস-টাইম ফ্যাব্রিকে চাঁদের পর্যায়ক্রমিক আলো ও অভিকর্ষীয় অবস্থানের প্রভাবে দশটি সুনির্দিষ্ট নিশীথকালীন উইন্ডো, যা চেতনার ডিপ সিনক্রোনাইজেশন এবং এক্সটার্নাল নয়েজ ফিল্টারিংয়ের জন্য অত্যন্ত অপ্টিমাইজড ও সংরক্ষিত টাইম-উইন্ডো হিসেবে কাজ করে।"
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
      if (u.notes) {
        item.lexicon_modern_notes = u.notes;
      }
      // Guarantee modern_translation fields stay completely untouched and empty
      item.modern_translation_bn = "";
      item.modern_translation_en = "";
      updatedCount++;
    }
  }

  fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`Updated ${updatedCount} ayahs in ${targetPath}`);
}

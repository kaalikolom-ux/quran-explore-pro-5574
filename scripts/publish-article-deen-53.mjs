import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const articleId = "e8a9d012-7254-4f91-8c23-deen536655574";
const slug = "completion-of-deen-and-blessings-in-surah-5-3-analysis-of-665-verses";
const title_bn = "সূরা ৫:৩-এ দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার ঘোষণা: ২:১ থেকে ৫:৩ পর্যন্ত ৬৬৫টি আয়াতের মধ্যে কি এর পূর্ণাঙ্গ বিবরণ রয়েছে?";
const title_en = "Declaration of Completion of Deen and Perfection of Blessings in Surah 5:3: Is the Full Manifestation Contained in the 665 Verses from 2:1 to 5:3?";
const excerpt_bn = "সূরা আল-মায়িদাহ ৫:৩ আয়াতে দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার ঘোষণা এবং সূরা আল-বাকারা ২:১ থেকে ৫:৩ পর্যন্ত ৬৬৫টি আয়াতের কাঠামোগত বিন্যাস। কিতাবের তথ্যগত ব্যাপকতা (১৬:৮৯), অভ্যন্তরীণ সামঞ্জস্য (৪:৮২), সমন্বিত পরিশুদ্ধির ধারণা (৫:৬) এবং সূরা আন-নাসের শেষ আয়াত পর্যন্ত পূর্ণতার অবস্থান নিয়ে আলম এম.-এর পদ্ধতিগত ও গভীর বিশ্লেষণধর্মী গবেষণা নিবন্ধ।";
const excerpt_en = "A rigorous thematic and structural examination of the declaration of the completion of Deen and perfection of divine blessings in Surah Al-Ma'idah 5:3 across the 665 verses spanning 2:1 to 5:3. Investigating internal Quranic coherence (4:82), holistic purification (5:6), scriptural comprehensiveness (16:89), and the architectural placement up to Surah An-Nas by Alam M.";

const author_id = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.
const category_id = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const category_ids = [
  "9397b0e6-f196-47a1-80bd-fdfc98f82015", // কুরআনিক
  "e5a19d08-41fb-489d-905e-88c9f52a71b2"  // গবেষণা
];

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "সূরা আল-মায়িদাহ",
  "দ্বীন পূর্ণতা",
  "নিয়ামত",
  "সূরা আল-বাকারা",
  "৬৬৫ আয়াত",
  "কুরআনের অভ্যন্তরীণ সামঞ্জস্য",
  "৪:৮২",
  "আলম এম."
];

const nowIso = "2026-11-09T01:15:00.000Z";

const authorObj = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryObj = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "Quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
  sort_order: 1,
  is_restricted: false,
  show_in_menu: true
};

const categoriesList = [
  {
    id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    name_bn: "কুরআনিক",
    name_en: "Quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
    sort_order: 1,
    is_restricted: false,
    show_in_menu: true
  },
  {
    id: "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    name_bn: "গবেষণা",
    name_en: "Research",
    slug: "research",
    description_bn: "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
    description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
    sort_order: 4,
    is_restricted: false,
    show_in_menu: true
  }
];

// Rich Text Content with Luxury Styled Tables and Quranic Ayah Cards
const content_bn = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- সারসংক্ষেপ সূচনা কার্ড -->
<div class="my-6">
  <div class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-sm">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed font-sans font-medium">
      সূরা আল-মায়িদাহ ৫:৩ আয়াতে আল্লাহ ঘোষণা করেছেন যে, তিনি মানুষের জন্য দ্বীন পূর্ণাঙ্গ করেছেন এবং তাদের ওপর তাঁর নিয়ামত সম্পূর্ণ করেছেন। সূরা আল-বাকারা ২:১ থেকে সূরা আল-মায়িদাহ ৫:৩ পর্যন্ত মোট ৬৬৫টি আয়াতের মধ্যে কি দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার জন্য প্রয়োজনীয় সব মূলনীতি ও বিধান ধারাবাহিকভাবে উপস্থাপিত হয়েছে? আর যদি এই ঘোষণা সমগ্র কুরআনিক ব্যবস্থার চূড়ান্ত পূর্ণতার ঘোষণা হয়, তাহলে সেটি সূরা আল-মায়িদাহ ৫:৩-এ কেন এসেছে—কুরআনের সর্বশেষ সূরা আন-নাসের শেষে কেন নয়? কুরআনের অভ্যন্তরীণ সামঞ্জস্য (৪:৮২), কিতাবের তথ্যগত ব্যাপকতা (১৬:৮৯) এবং সমন্বিত পরিশুদ্ধির (৫:৬) আলোকে আলম এম.-এর গভীর তাত্ত্বিক ও পদ্ধতিগত গবেষণা পর্যালোচনা।
    </p>
    <div class="mt-4 pt-3 border-t border-border/50 flex flex-wrap gap-4 text-xs font-sans text-muted-foreground">
      <span class="flex items-center gap-1.5"><strong class="text-[#d4af37]">লেখক:</strong> আলম এম.</span>
      <span class="flex items-center gap-1.5"><strong class="text-[#d4af37]">ক্যাটাগরি:</strong> কুরআনিক ও গবেষণা</span>
      <span class="flex items-center gap-1.5"><strong class="text-[#d4af37]">গবেষণা ক্ষেত্র:</strong> ৫:৩ আয়াত, ৬৬৫ আয়াতের কাঠামো, দ্বীন ও নিয়ামত</span>
    </div>
  </div>
</div>

<!-- ভূমিকা -->
<div class="space-y-5 text-base sm:text-lg leading-relaxed text-foreground/90">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ভূমিকা
    </h2>
  </div>

  <p>
    সূরা আল-মায়িদাহ ৫:৩ আয়াতে আল্লাহ ঘোষণা করেছেন যে, তিনি মানুষের জন্য দ্বীন পূর্ণাঙ্গ করেছেন এবং তাদের ওপর তাঁর নিয়ামত সম্পূর্ণ করেছেন। এই ঘোষণাটি কুরআনের একটি অত্যন্ত গুরুত্বপূর্ণ বক্তব্য। কারণ এখানে শুধু কোনো একটি বিধান সম্পন্ন হওয়ার কথা বলা হয়নি; বরং <strong>দ্বীন</strong> এবং <strong>নিয়ামত</strong>—এই দুটি বৃহত্তর মৌলিক বিষয়ের পূর্ণতার কথা বলা হয়েছে।
  </p>

  <p>
    এখানে একটি গভীর প্রশ্ন সামনে আসে। সূরা আল-বাকারা ২:১ থেকে সূরা আল-মায়িদাহ ৫:৩ পর্যন্ত মোট ৬৬৫টি আয়াত রয়েছে। এই আয়াতগুলোর মধ্যে কি দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার জন্য প্রয়োজনীয় সব মূলনীতি, বিধান, নির্দেশনা এবং তথ্য ধারাবাহিকভাবে উপস্থাপিত হয়েছে?
  </p>

  <p>
    আমার অনুসন্ধানের মূল ধারণা হলো, ৫:৩-এর এই ঘোষণা আকস্মিক বা বিচ্ছিন্ন কোনো বক্তব্য নয়। এর আগে ২:১ থেকে ৫:৩ পর্যন্ত আয়াতগুলোতে বিশ্বাস, নৈতিকতা, সামাজিক সম্পর্ক, অর্থনীতি, পরিবার, বিচার, দায়িত্ব, ইবাদত, বিধান এবং মানবজীবনের বিভিন্ন দিক নিয়ে ধারাবাহিক আলোচনা রয়েছে। অর্থাৎ পূর্ণতার ঘোষণার আগেই পূর্ণাঙ্গ জীবনব্যবস্থার প্রয়োজনীয় ভিত্তি ও কাঠামো সুবিন্যস্তভাবে উপস্থাপিত হয়েছে।
  </p>

  <p>
    তবে এখানে আরও একটি মৌলিক প্রশ্ন রয়েছে। যদি দ্বীন ও নিয়ামত পূর্ণতার ঘোষণা কেবল একটি নির্দিষ্ট পর্যায়ের বক্তব্য না হয়ে সমগ্র কুরআনিক ব্যবস্থার চূড়ান্ত পূর্ণতার ঘোষণা হয়, তাহলে সেটি সূরা আল-মায়িদাহ ৫:৩-এ কেন এসেছে? কুরআনের সর্বশেষ সূরা আন-নাসের শেষে এমন ঘোষণা থাকার কথা ছিল কি না?
  </p>

  <p>
    এই প্রশ্নগুলোর উত্তর খুঁজতে হলে কুরআনের আয়াতগুলোকে বিচ্ছিন্নভাবে নয়, বরং কুরআনের সামগ্রিক বক্তব্যের অভ্যন্তরীণ সামঞ্জস্যের আলোকে বিশ্লেষণ করতে হবে।
  </p>
</div>

<!-- সেকশন ১: ৬৬৫টি আয়াতের হিসাব -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ১. প্রথমে ৬৬৫টি আয়াতের হিসাব
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা ২:১ থেকে সূরা ৫:৩ পর্যন্ত আয়াতসংখ্যার বিন্যাস লক্ষ্য করলে দেখা যায়:
  </p>

  <!-- টেবিল ১: ৬৬৫টি আয়াতের হিসাব -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>🔢</span>
        <span>সূরা ২:১ থেকে ৫:৩ পর্যন্ত সুনির্দিষ্ট আয়াতসংখ্যার হিসাব</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">সূরা</th>
            <th class="py-3.5 px-4 sm:px-6">আয়াতের পরিসর</th>
            <th class="py-3.5 px-4 sm:px-6 text-right">আয়াতসংখ্যা</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">আল-বাকারা (২)</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">১–২৮৬</td>
            <td class="py-3 px-4 sm:px-6 text-right font-mono font-bold text-foreground">২৮৬</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">আলে ইমরান (৩)</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">১–২০০</td>
            <td class="py-3 px-4 sm:px-6 text-right font-mono font-bold text-foreground">২০০</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">আন-নিসা (৪)</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">১–১৭৬</td>
            <td class="py-3 px-4 sm:px-6 text-right font-mono font-bold text-foreground">১৭৬</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">আল-মায়িদাহ (৫)</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">১–৩</td>
            <td class="py-3 px-4 sm:px-6 text-right font-mono font-bold text-foreground">৩</td>
          </tr>
          <tr class="bg-muted/30 font-bold border-t-2 border-[#d4af37]/40">
            <td class="py-3.5 px-4 sm:px-6 text-[#f5e1a4] font-sans">সর্বমোট</td>
            <td class="py-3.5 px-4 sm:px-6 text-[#f5e1a4] font-mono">২:১–৫:৩</td>
            <td class="py-3.5 px-4 sm:px-6 text-right font-mono text-lg text-[#d4af37]">৬৬৫</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অর্থাৎ ৫:৩-এর আগে কুরআনের ধারাবাহিক পাঠে মোট ৬৬৫টি আয়াত রয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই সংখ্যাটি গবেষণার একটি নির্দিষ্ট সীমা তৈরি করে। এখানে প্রশ্ন শুধু আয়াতসংখ্যা নয়; বরং এই আয়াতগুলোর বিষয়বস্তু কীভাবে একটি পূর্ণাঙ্গ জীবনব্যবস্থার কাঠামো তৈরি করেছে, সেটি অনুধাবন করা।
  </p>
</div>

<!-- সেকশন ২: সূরা ৫:৩-এ ঠিক কী পূর্ণ করা হয়েছে? -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ২. সূরা ৫:৩-এ ঠিক কী পূর্ণ করা হয়েছে?
    </h2>
  </div>

  <!-- কুরআন আয়াত কার্ড: সূরা ৫:৩ -->
  <div class="my-6 rounded-2xl border-2 border-[#d4af37]/40 bg-gradient-to-b from-[#141b24] to-[#0c1017] p-6 sm:p-8 shadow-md">
    <div class="flex items-center justify-between pb-4 border-b border-[#d4af37]/20">
      <span class="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#d4af37]/20 text-[#f5e1a4] border border-[#d4af37]/40 font-sans">
        কুরআনিক পাঠ • সূরা আল-মায়িদাহ ৫:৩
      </span>
      <span class="text-xs text-muted-foreground font-mono">Surah Al-Ma'idah 5:3</span>
    </div>

    <!-- আরবি টেক্সট -->
    <div class="my-6 text-xl sm:text-2xl md:text-3xl font-arabic text-right leading-loose text-amber-100 tracking-wide dir-rtl" dir="rtl">
      الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا
    </div>

    <!-- উচ্চারণ -->
    <div class="mb-5 p-4 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 text-sm sm:text-base font-sans text-amber-200/95 leading-relaxed">
      <div class="flex items-start gap-2">
        <span class="inline-block px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#d4af37]/25 text-[#f5e1a4] shrink-0 mt-0.5">উচ্চারণ</span>
        <span>আল-ইয়াওমা আকমালতু লাকুম দীনাকুম ওয়া আতমামতু আলাইকুম নি'মাতী ওয়া রাদীতু লাকুমুল ইসলামা দীনা।</span>
      </div>
    </div>

    <!-- অনুবাদ -->
    <div class="p-4 rounded-xl bg-muted/40 border border-border/60 text-base sm:text-lg text-foreground/95 font-serif leading-relaxed">
      <span class="font-bold text-[#d4af37] mr-1.5 font-sans">অনুবাদ:</span>
      \"আজ আমি তোমাদের জন্য তোমাদের দ্বীনকে পূর্ণাঙ্গ করেছি, তোমাদের ওপর আমার নিয়ামত সম্পূর্ণ করেছি এবং জীবনব্যবস্থা হিসেবে ইসলামকে তোমাদের জন্য মনোনীত করেছি।\"
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে তিনটি পৃথক ঐশী ঘোষণা রয়েছে:
  </p>

  <!-- টেবিল ২: তিনটি ঘোষণা ও শব্দমূল -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>🔍</span>
        <span>সূরা ৫:৩-এর তিনটি পৃথক ঘোষণা ও তাদের শব্দমূল বিশ্লেষণ</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">আরবি শব্দগুচ্ছ</th>
            <th class="py-3.5 px-4 sm:px-6 font-mono text-center">শব্দমূল (Root)</th>
            <th class="py-3.5 px-4 sm:px-6">বক্তব্য ও অর্থ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">أَكْمَلْتُ دِينَكُمْ</td>
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-center text-[#d4af37]">ك م ل</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">তোমাদের দ্বীন পূর্ণাঙ্গ করেছি</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">أَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي</td>
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-center text-[#d4af37]">ت م م</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">তোমাদের ওপর আমার নিয়ামত সম্পূর্ণ করেছি</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">رَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا</td>
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-center text-[#d4af37]">ر ض ي</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">ইসলামকে তোমাদের জন্য দ্বীন হিসেবে মনোনীত করেছি</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- আকমালতু বনাম আতমামতু বিশ্লেষণ -->
  <div class="rounded-2xl border border-border/70 bg-card/60 p-6 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-foreground/90">
    <p>
      এখানে <strong class="text-amber-300 font-arabic text-base">أَكْمَلْتُ</strong> (আকমালতু) এবং <strong class="text-amber-300 font-arabic text-base">أَتْمَمْتُ</strong> (আতমামতু) দুটি সম্পূর্ণ ভিন্ন ক্রিয়াপদ:
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
      <div class="p-4 rounded-xl bg-muted/30 border-l-4 border-[#d4af37]">
        <strong class="text-[#f5e1a4] block font-semibold mb-1">أَكْمَلْتُ (আকমালতু) — ك م ل ধাতু:</strong>
        <p>এর মধ্যে কোনো কিছুকে পূর্ণাঙ্গ করা, তার প্রয়োজনীয় অংশ ও বৈশিষ্ট্যসহ সম্পূর্ণ রূপ দেওয়া এবং নিখুঁত অভ্যন্তরীণ পরিপূর্ণতার ধারণা রয়েছে।</p>
      </div>
      <div class="p-4 rounded-xl bg-muted/30 border-l-4 border-amber-500">
        <strong class="text-amber-300 block font-semibold mb-1">أَتْمَمْتُ (আতমামতু) — ت م م ধাতু:</strong>
        <p>এর অর্থ কোনো কিছুকে সমাপ্ত করা, শেষ সীমানা পর্যন্ত পৌঁছে দেওয়া বা অসমাপ্ত অংশ পূরণ করে চূড়ান্ত সীমায় উপনীত করা।</p>
      </div>
    </div>
    <p class="pt-2 font-serif text-base sm:text-lg">
      দুটি শব্দের অর্থের মধ্যে ঘনিষ্ঠ সম্পর্ক থাকলেও এগুলো অভিন্ন নয়। প্রথমটি দ্বীনের পূর্ণাঙ্গতার ঘোষণা, দ্বিতীয়টি নিয়ামত সম্পূর্ণ করার ঘোষণা। এখানে দ্বীন ও নিয়ামতকে একই বিষয় হিসেবে বিবেচনা করা যাবে না। <strong>দ্বীন</strong> হলো জীবন পরিচালনার বিধানগত ব্যবস্থা; আর <strong>নিয়ামত</strong> হলো আল্লাহর পক্ষ থেকে প্রদত্ত অনুগ্রহ, সুযোগ, উপকরণ ও কল্যাণ।
    </p>
  </div>
</div>

<!-- সেকশন ৩: দ্বীন বলতে কী বোঝায়? -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৩. দ্বীন বলতে কী বোঝায়?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    দ্বীন শব্দটির অর্থ নির্ণয়ের জন্য কুরআনের নিজস্ব ব্যবহার দেখতে হবে:
  </p>

  <!-- টেবিল ৩: দ্বীন শব্দের ব্যবহার -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>📖</span>
        <span>কুরআনে 'দ্বীন' (دِين) শব্দের বহুমাত্রিক ব্যবহার ও বক্তব্য</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">আয়াত</th>
            <th class="py-3.5 px-4 sm:px-6">আরবি শব্দগুচ্ছ</th>
            <th class="py-3.5 px-4 sm:px-6">বক্তব্য ও তাৎপর্য</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৩:১৯</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আল্লাহর কাছে দ্বীন হলো ইসলাম</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৩:৮৫</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَمَن يَبْتَغِ غَيْرَ الْإِسْلَامِ دِينًا</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">ইসলাম ছাড়া অন্য কোনো দ্বীন অনুসন্ধান ব্যর্থ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৫:৩</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">دِينَكُمْ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">তোমাদের জন্য নির্ধারিত সমন্বিত দ্বীন</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৪২:১৩</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">أَنْ أَقِيمُوا الدِّينَ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">দ্বীন প্রতিষ্ঠা করো এবং তাতে মতভেদ করো না</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">১:৪</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">مَالِكِ يَوْمِ الدِّينِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">প্রতিদান বা জবাবদিহির চূড়ান্ত পর্যায়ের কর্তৃত্বাধিকারী</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    <strong class="text-amber-300 font-arabic text-xl">دِين</strong> (দীন) শব্দটি <strong class="font-mono text-[#d4af37]">د ي ن</strong> ধাতুর সঙ্গে সম্পর্কিত। এর অর্থের পরিসরে কর্তৃত্ব, আনুগত্য, বিধান, দায়বদ্ধতা, বিচার ও প্রতিদানের গভীর ধারণা রয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনের বিভিন্ন প্রয়োগ একত্রে বিবেচনা করলে দ্বীনকে শুধু একটি আচারসর্বস্ব ধর্মীয় পরিচয় হিসেবে সীমাবদ্ধ করা যায় না। বরং মানুষের সামগ্রিক জীবন পরিচালনার জন্য নির্ধারিত বিধান, নীতি, কর্তৃত্ব ও দায়িত্বের সমন্বিত ব্যবস্থার ধারণাই দ্বীন। এই গবেষণায় তাই দ্বীনকে <strong>জীবনব্যবস্থা</strong> হিসেবে বিবেচনা করা হচ্ছে।
  </p>
</div>

<!-- সেকশন ৪: ২:১ থেকে ৫:৩ পর্যন্ত জীবনব্যবস্থার ধারাবাহিক কাঠামো -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৪. ২:১ থেকে ৫:৩ পর্যন্ত জীবনব্যবস্থার ধারাবাহিক কাঠামো
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এবার ৬৬৫টি আয়াতের বিষয়বস্তু পর্যবেক্ষণ করা যাক। নিচে প্রধান প্রধান বিষয় এবং সংশ্লিষ্ট আয়াতগুলো ধারাবাহিকভাবে সাজানো হয়েছে:
  </p>

  <!-- টেবিল ৪: জীবনব্যবস্থার ধারাবাহিক কাঠামো -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>🏛️</span>
        <span>২:১ থেকে ৫:৩ পর্যন্ত জীবনব্যবস্থার কাঠামোগত বিন্যাস ও ম্যাপিং</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">বিষয়</th>
            <th class="py-3.5 px-4 sm:px-6">সংশ্লিষ্ট আয়াত</th>
            <th class="py-3.5 px-4 sm:px-6">জীবনব্যবস্থায় ভূমিকা</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">কিতাব ও পথনির্দেশনা</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:১–৫</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">জীবনব্যবস্থার ভিত্তি</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">স্রষ্টার পরিচয় ও মানুষের দায়িত্ব</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:২১–২৯</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">বিশ্বাসের ভিত্তি</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">আদম ও মানবজাতির দায়িত্ব</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:৩০–৩৯</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">মানবিক দায়িত্ব ও খিলাফত</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">ইবরাহিমের জীবনব্যবস্থা</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:১২৪–১৩০</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আদর্শ ও ঐতিহাসিক ধারাবাহিকতা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">কিবলা ও অভিমুখ</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:১৪২–১৫০</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পরিচয়, সংহতি ও দিকনির্দেশনা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">সালাত ও ধৈর্য</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:১৫৩–১৫৭</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নৈতিক ও আত্মিক প্রস্তুতি</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">সিয়াম</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:১৮৩–১৮৭</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আত্মসংযম ও আত্মশুদ্ধি</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">হজ</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:১৯৬–২০৩</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সমষ্টিগত বিধান ও বৈশ্বিক মিলন</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">বিবাহ ও পরিবার</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:২২১–২৪২</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পারিবারিক কাঠামো ও অধিকার</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">অর্থনৈতিক দায়িত্ব ও সুদ বর্জন</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">২:২৬১–২৮৩</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সম্পদ, ঋণ ও অর্থনৈতিক নীতি</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">ঐক্য ও বিভক্তি পরিহার</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৩:১০২–১০৫</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সামাজিক সংহতি ও ভ্রাতৃত্ব</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">ব্যয় ও সংযম</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৩:১৩০–১৩৪</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নৈতিক অর্থনীতি ও দানশীলতা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">আমানত ও বিচার</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৪:৫৮</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">প্রশাসনিক দায়িত্ব ও সততা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">আল্লাহ ও রাসুলের আনুগত্য</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৪:৫৯</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">বিধানগত কর্তৃত্ব ও সংবিধান</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">পারিবারিক অধিকার ও নারী সুরক্ষ্যা</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৪:১–৩৫</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সামাজিক ও পারিবারিক শৃঙ্খলা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">ন্যায়বিচার ও নিরপেক্ষ সাক্ষ্য</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৪:১৩৫</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আইন ও বিচারব্যবস্থার মূল স্তম্ভ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">উত্তরাধিকার আইন</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৪:১৭৬</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সম্পদ বণ্টনের চূড়ান্ত বিধান</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">অঙ্গীকার রক্ষা ও বিধান</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-foreground/90">৫:১–২</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">চুক্তি, দায়িত্ব ও পবিত্র সীমারেখা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors bg-[#d4af37]/10">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#f5e1a4]">দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতা</td>
            <td class="py-3 px-4 sm:px-6 font-mono text-[#f5e1a4] font-bold">৫:৩</td>
            <td class="py-3 px-4 sm:px-6 text-[#f5e1a4] font-bold">পূর্ণাঙ্গতার ঐশী সমাপ্তি ঘোষণা</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই তালিকা থেকে দেখা যায়, দ্বীনকে জীবনব্যবস্থা হিসেবে বিবেচনা করলে এর প্রয়োজনীয় বহু ক্ষেত্র ৫:৩-এর আগেই আলোচিত হয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তবে এখানে একটি পার্থক্য গুরুত্বপূর্ণ। তালিকাটি ৬৬৫টি আয়াতের প্রতিটির পূর্ণাঙ্গ শ্রেণিবিন্যাস নয়; এটি প্রধান বিষয়গুলোর একটি কাঠামোগত মানচিত্র। কোনো কোনো আয়াত একাধিক বিষয়েও অবদান রাখতে পারে।
  </p>
</div>

<!-- সেকশন ৫: নিয়ামত বলতে কী বোঝায় এবং এর পূর্ণতা কোথায়? -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৫. নিয়ামত বলতে কী বোঝায় এবং এর পূর্ণতা কোথায়?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা ৫:৩-এ দ্বীন পূর্ণতার পাশাপাশি নিয়ামত সম্পূর্ণ করার ঘোষণা রয়েছে। তাই নিয়ামতের বিষয়টিকেও দ্বীনের বিধান থেকে আলাদাভাবে বিশ্লেষণ করতে হবে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনে নিয়ামত শব্দের ব্যবহার দেখলে বোঝা যায়, এটি শুধু বস্তুগত সম্পদ বা ভোগের উপকরণ নয়। আল্লাহর দেওয়া অনুগ্রহ, জীবনধারণের উপকরণ, পথনির্দেশনা, নিরাপত্তা, সামর্থ্য এবং বিভিন্ন কল্যাণ এর অন্তর্ভুক্ত:
  </p>

  <!-- টেবিল ৫: কুরআনে নিয়ামতের প্রকাশ -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>✨</span>
        <span>কুরআনে 'নিয়ামত' (نِعْمَة) শব্দের স্বরূপ ও প্রকাশের মাত্রা</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">আয়াত</th>
            <th class="py-3.5 px-4 sm:px-6">আরবি শব্দগুচ্ছ</th>
            <th class="py-3.5 px-4 sm:px-6">নিয়ামতের প্রকাশ ও তাৎপর্য</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">১৪:৩৪</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَإِن تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আল্লাহর নিয়ামত গণনা করে শেষ করা সম্ভব নয়</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">১৬:১৮</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَإِن تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নিয়ামতের সীমাহীন ব্যাপকতা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">১৬:৭৮</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">শ্রবণ, দৃষ্টি ও উপলব্ধির গভীর মানসিক সামর্থ্য</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">১৬:৮১</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَجَعَلَ لَكُم مِّنَ الْجِبَالِ أَكْنَانًا</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আশ্রয়, সুরক্ষা ও নিরাপত্তার উপকরণ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৩১:২০</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَأَسْبَغَ عَلَيْكُمْ نِعَمَهُ ظَاهِرَةً وَبَاطِنَةً</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">প্রকাশ্য ও অপ্রকাশ্য নিয়ামতের পূর্ণতা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৫:৬</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَلِيُتِمَّ نِعْمَتَهُ عَلَيْكُمْ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পরিশুদ্ধির বিধানের সঙ্গে নিয়ামত সম্পূর্ণ করার যোগসূত্র</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors bg-[#d4af37]/10">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#f5e1a4]">৫:৩</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200 font-bold">وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي</td>
            <td class="py-3 px-4 sm:px-6 text-[#f5e1a4] font-bold">নিয়ামত চূড়ান্তভাবে সম্পূর্ণ করার ঐতিহাসিক ঘোষণা</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    বিশেষভাবে ৩১:২০ আয়াতে প্রকাশ্য ও অপ্রকাশ্য নিয়ামতের কথা বলা হয়েছে। এটি নিয়ামতের ব্যাপ্তি বোঝার জন্য জরুরি। আবার ১৪:৩৪ ও ১৬:১৮ আয়াতে নিয়ামত গণনা করে শেষ করা সম্ভব নয় বলে ঘোষণা দেওয়া হয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে একটি বিষয় পরিষ্কার করা প্রয়োজন—<strong>আল্লাহর অসংখ্য সৃষ্টিগত নিয়ামত থাকা এবং মানুষের জন্য নির্ধারিত জীবনব্যবস্থার নিয়ামত সম্পূর্ণ করা একই বক্তব্য নয়।</strong> অসংখ্য নিয়ামতের অস্তিত্বের মধ্যে একটি নির্দিষ্ট জীবনব্যবস্থার কাঠামোগত নিয়ামত পূর্ণাঙ্গ হতে পারে; ৫:৩-এর ঘোষণা সেই দ্বীনি নিয়ামতের পূর্ণতার কথাই বলছে।
  </p>
</div>

<!-- সেকশন ৬: ৫:৩-এর ঘোষণার সঙ্গে ৫:৬-এর সম্পর্ক -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৬. ৫:৩-এর ঘোষণার সঙ্গে ৫:৬-এর সম্পর্ক: অজু, পরিশুদ্ধি ও নিয়ামত
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা ৫:৩-এর পরেই একই সূরার ৫:৬ আয়াতে অজু, পবিত্রতা এবং তায়াম্মুমের বিস্তারিত নির্দেশনা এসেছে। এই আয়াতটি দ্বীন ও নিয়ামত পূর্ণতার আলোচনায় বিশেষ গুরুত্বপূর্ণ।
  </p>

  <!-- ৫:৬ আয়াতাংশ কার্ড -->
  <div class="p-5 sm:p-6 rounded-2xl bg-muted/30 border border-border/70 space-y-3 font-sans">
    <div class="text-right font-arabic text-lg sm:text-xl text-amber-200 leading-loose" dir="rtl">
      مَا يُرِيدُ اللَّهُ لِيَجْعَلَ عَلَيْكُم مِّنْ حَرَجٍ وَلَٰكِن يُرِيدُ لِيُطَهِّرَكُمْ وَلِيُتِمَّ نِعْمَتَهُ عَلَيْكُمْ لَعَلَّكُمْ تَشْكُرُونَ
    </div>
    <p class="text-foreground/90 font-serif text-base sm:text-lg">
      <strong class="text-[#d4af37] font-sans">অর্থ:</strong> \"আল্লাহ তোমাদের ওপর কোনো সংকীর্ণতা আরোপ করতে চান না; বরং তিনি চান তোমাদের পরিশুদ্ধ করতে এবং তোমাদের ওপর তাঁর নিয়ামত সম্পূর্ণ করতে, যাতে তোমরা কৃতজ্ঞতা প্রকাশ করো।\"
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে দুটি বিষয় লক্ষণীয়: প্রথমত, ৫:৬-এ বাহ্যিক পরিচ্ছন্নতা ও পরিশুদ্ধির নির্দিষ্ট নির্দেশ রয়েছে। দ্বিতীয়ত, আয়াতটি সেই নির্দেশনার উদ্দেশ্য হিসেবে পরিশুদ্ধি এবং নিয়ামত সম্পূর্ণ করার কথা বলেছে।
  </p>

  <!-- টেবিল ৬: ৫:৩ ও ৫:৬-এর শব্দগত সম্পর্ক -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>⚖️</span>
        <span>সূরা ৫:৩ এবং ৫:৬-এর তুলনামূলক শব্দগত সম্পর্ক</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">বিষয়</th>
            <th class="py-3.5 px-4 sm:px-6">সূরা ৫:৩</th>
            <th class="py-3.5 px-4 sm:px-6">সূরা ৫:৬</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">দ্বীন</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-base text-amber-200">أَكْمَلْتُ دِينَكُمْ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নির্দিষ্ট বিধান ও প্রয়োগ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">নিয়ামত</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-base text-amber-200">أَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-base text-amber-200">وَلِيُتِمَّ نِعْمَتَهُ عَلَيْكُمْ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">পরিশুদ্ধি</td>
            <td class="py-3 px-4 sm:px-6 text-muted-foreground">সরাসরি উল্লেখ নেই</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-base text-amber-200">لِيُطَهِّرَكُمْ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">উদ্দেশ্য</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পরিশুদ্ধি ও নিয়ামত সম্পূর্ণতা</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে ৫:৬-এর বক্তব্য ৫:৩-এর নিয়ামত সম্পূর্ণতার ধারণার সঙ্গে নিবিড়ভাবে সম্পর্কিত। কিন্তু ৫:৬-এ পুনরায় নিয়ামত সম্পূর্ণ করার কথা বলা হয়েছে বলে ৫:৩-এর ঘোষণা অসম্পূর্ণ ছিল—এমন সিদ্ধান্ত টানা ভুল হবে। বরং একটি পূর্ণাঙ্গ জীবনব্যবস্থার বিধান ঠিক কী উদ্দেশ্যে প্রবর্তন করা হয়েছে, তারই এক জীবন্ত দৃষ্টান্ত এটি।
  </p>
</div>

<!-- সেকশন ৭: অজু কি শুধু শারীরিক, নাকি সমন্বিত পরিশুদ্ধির অংশ? -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৭. অজু কি শুধু শারীরিক, নাকি সমন্বিত পরিশুদ্ধির অংশ?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ৫:৬-এর ভাষা বিশ্লেষণ করলে দুটি স্তর পাওয়া যায়—একটি হলো প্রত্যক্ষ বিধান (Surface), অন্যটি হলো সেই বিধানের বৃহত্তর অন্তর্নিহিত তাৎপর্য (Core):
  </p>

  <!-- টেবিল ৭: প্রত্যক্ষ অর্থ বনাম অন্তর্নিহিত তাৎপর্য -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>🧩</span>
        <span>অজুর অঙ্গসমূহ: প্রত্যক্ষ অর্থ বনাম অন্তর্নিহিত তাৎপর্য</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">শব্দ</th>
            <th class="py-3.5 px-4 sm:px-6">প্রত্যক্ষ অর্থ (Surface)</th>
            <th class="py-3.5 px-4 sm:px-6">অন্তর্নিহিত তাৎপর্য (Core)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وُجُوهَكُمْ</td>
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">মুখমণ্ডল</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">অভিমুখ, মনোযোগ ও আত্মনিবেদন</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">أَيْدِيَكُمْ</td>
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">হাত</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">কর্মক্ষমতা, অর্জন ও কার্যসম্পাদন</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">رُءُوسِكُمْ</td>
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">মাথা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">চিন্তা, বিবেচনা ও নেতৃত্বের কেন্দ্র</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">أَرْجُلَكُمْ</td>
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">পা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">চলার মাধ্যম, গতিশীলতা ও কর্মপথ</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই অন্তর্নিহিত সম্পর্কগুলো মানবজীবনের সামগ্রিক দায়িত্ব বোঝাতে সহায়ক। তবে এগুলোকে প্রত্যক্ষ শব্দার্থের বিকল্প করা যাবে না।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    যেমন <span class="font-arabic text-amber-300">وَجْهٌ</span> শব্দটি কুরআনের অন্যত্র অভিমুখ বা আত্মসমর্পণের ধারণা প্রকাশ করেছে। ২:১১২ আয়াতে বলা হয়েছে: <em>بَلَىٰ مَنْ أَسْلَمَ وَجْهَهُ لِلَّهِ</em> (\"বরং যে ব্যক্তি নিজেকে আল্লাহর কাছে সমর্পণ করেছে\")। আবার <span class="font-arabic text-amber-300">يَدٌ</span> শব্দটি ক্ষমতা ও কর্তৃত্বের অর্থেও ব্যবহৃত হয়েছে; ৩:২৬ আয়াতে: <em>بِيَدِكَ الْخَيْرُ</em> (\"কল্যাণ তোমারই কর্তৃত্বে\")।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অন্যদিকে সূরা আশ-শামস ৯১:৯–১০ আয়াতে নফসের আত্মিক পরিশুদ্ধির কথা দ্ব্যর্থহীনভাবে বলা হয়েছে: <em>قَدْ أَفْلَحَ مَن زَكَّاهَا وَقَدْ خَابَ مَن دَسَّاهَا</em> (\"নিশ্চয়ই সফল হয়েছে সে, যে নিজের নফসকে পরিশুদ্ধ করেছে; আর ব্যর্থ হয়েছে সে, যে তাকে কলুষিত করেছে\")। এ থেকে স্পষ্ট হয় যে, কুরআনে পরিশুদ্ধি শুধু বাহ্যিক পরিচ্ছন্নতার বিষয় নয়। মানুষের চিন্তা, আচরণ ও নৈতিক অবস্থার সঙ্গেও এর অবিচ্ছেদ্য সম্পর্ক রয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে ৪:৪৩ আয়াতটিও সমান গুরুত্বপূর্ণ: <em>لَا تَقْرَبُوا الصَّلَاةَ وَأَنتُمْ سُكَارَىٰ حَتَّىٰ تَعْلَمُوا مَا تَقُولُونَ</em> (\"তোমরা নেশাগ্রস্ত অবস্থায় সালাতের কাছে যেয়ো না, যতক্ষণ না তোমরা বুঝতে পারো কী বলছ\")। অর্থাৎ সালাতের পূর্বপ্রস্তুতিতে পূর্ণ মানসিক সচেতনতা ও উপলব্ধি আবশ্যক।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সুতরাং ৫:৬-এর প্রত্যক্ষ পরিচ্ছন্নতা এবং ৪:৪৩-এর জ্ঞানগত সচেতনতা, ৯১:৯–১০-এর নৈতিক পরিশুদ্ধি একত্রে বিবেচনা করলে সমন্বিত পরিশুদ্ধির এক অভিন্ন রূপরেখা পাওয়া যায়। এখানে বাহ্যিক পরিচ্ছন্নতা অস্বীকার করা হচ্ছে না; বরং সেটিকে বৃহত্তর পরিশুদ্ধি ব্যবস্থার একটি অংশ হিসেবে দেখা হচ্ছে।
  </p>
</div>

<!-- সেকশন ৮: ৪:৪৩ ও ৫:৬: কুরআনের মাধ্যমে কুরআনের ব্যাখ্যা -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৮. ৪:৪৩ ও ৫:৬: কুরআনের মাধ্যমে কুরআনের ব্যাখ্যা
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    একই বিষয়ে দুটি আয়াতের তুলনা করলে কুরআনের বক্তব্যের নিখুঁত ধারাবাহিকতা প্রতিভাত হয়:
  </p>

  <!-- টেবিল ৮: ৪:৪৩ ও ৫:৬ তুলনা -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>🔄</span>
        <span>সূরা ৪:৪৩ বনাম সূরা ৫:৬: কুরআনের পারস্পরিক ব্যাখ্যার তুলনা</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">বিষয়</th>
            <th class="py-3.5 px-4 sm:px-6">সূরা ৪:৪৩</th>
            <th class="py-3.5 px-4 sm:px-6">সূরা ৫:৬</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">সালাত</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সালাতের কাছে না যাওয়া (নিষেধাজ্ঞা)</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সালাতের জন্য প্রস্তুতি (নির্দিষ্ট আদেশ)</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">জুনুব (অপবিত্রতা)</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">গোসল না করা পর্যন্ত নিষেধ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পরিশুদ্ধ হওয়ার স্পষ্ট নির্দেশ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">অসুস্থতা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">সফর</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">শৌচকর্ম</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">নারীদের সঙ্গে সংস্পর্শ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">পানি না পাওয়া</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">উল্লেখ রয়েছে</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">তায়াম্মুম</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নির্দেশ রয়েছে</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পদ্ধতি আরও সুস্পষ্ট ও সুসংহত</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">জ্ঞানগত সচেতনতা</td>
            <td class="py-3 px-4 sm:px-6 text-emerald-400 font-semibold">কী বলা হচ্ছে তা বোঝার পূর্বশর্ত</td>
            <td class="py-3 px-4 sm:px-6 text-muted-foreground">প্রত্যক্ষভাবে উল্লেখ নেই</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই তুলনা থেকে স্পষ্ট হয় যে, একটি আয়াতে যে বিষয় সংক্ষেপে বা এক আঙ্গিকে এসেছে, অন্য আয়াতে সেটি পূর্ণাঙ্গ কার্যপদ্ধতিসহ এসেছে। কুরআনের একটি আয়াতকে বুঝতে অন্য আয়াতের সাহায্য নেওয়া মানে বাইরের কোনো ব্যাখ্যার ওপর নির্ভর করা নয়; বরং কুরআনের নিজের বক্তব্যকে কুরআনের মাধ্যমেই আলোকিত করা। এটাই কুরআনিক অভ্যন্তরীণ সামঞ্জস্য যাচাইয়ের মূল চাবিকাঠি।
  </p>
</div>

<!-- সেকশন ৯: সূরা ১৬:৮৯: কিতাবের তথ্যগত পূর্ণতা এবং দ্বীন পূর্ণতা এক নয় -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৯. সূরা ১৬:৮৯: কিতাবের তথ্যগত পূর্ণতা এবং দ্বীন পূর্ণতা এক নয়
    </h2>
  </div>

  <!-- সূরা আন-নাহল ১৬:৮৯ কার্ড -->
  <div class="my-6 rounded-2xl border-2 border-[#d4af37]/40 bg-gradient-to-b from-[#141b24] to-[#0c1017] p-6 sm:p-8 shadow-md">
    <div class="flex items-center justify-between pb-4 border-b border-[#d4af37]/20">
      <span class="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#d4af37]/20 text-[#f5e1a4] border border-[#d4af37]/40 font-sans">
        কুরআনিক পাঠ • সূরা আন-নাহল ১৬:৮৯
      </span>
      <span class="text-xs text-muted-foreground font-mono">Surah An-Nahl 16:89</span>
    </div>

    <!-- আরবি -->
    <div class="my-6 text-xl sm:text-2xl md:text-3xl font-arabic text-right leading-loose text-amber-100 dir-rtl" dir="rtl">
      وَنَزَّلْنَا عَلَيْكَ الْكِتَابَ تِبْيَانًا لِّكُلِّ شَيْءٍ وَهُدًى وَرَحْمَةً وَبُشْرَىٰ لِلْمُسْلِمِينَ
    </div>

    <!-- উচ্চারণ -->
    <div class="mb-5 p-4 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 text-sm sm:text-base font-sans text-amber-200/95 leading-relaxed">
      <div class="flex items-start gap-2">
        <span class="inline-block px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#d4af37]/25 text-[#f5e1a4] shrink-0 mt-0.5">উচ্চারণ</span>
        <span>ওয়া নাযযালনা আলাইকাল কিতাবা তিবইয়ানাল্লিকুল্লি শাইইন ওয়া হুদাও ওয়া রাহমাতাও ওয়া বুশরা লিলমুসলিমীন।</span>
      </div>
    </div>

    <!-- অনুবাদ -->
    <div class="p-4 rounded-xl bg-muted/40 border border-border/60 text-base sm:text-lg text-foreground/95 font-serif leading-relaxed">
      <span class="font-bold text-[#d4af37] mr-1.5 font-sans">অনুবাদ:</span>
      \"আর আমরা তোমার প্রতি কিতাব নাজিল করেছি প্রত্যেক বিষয়ের সুস্পষ্ট বিবরণ হিসেবে এবং আত্মসমর্পণকারীদের জন্য পথনির্দেশনা, রহমত ও সুসংবাদ হিসেবে।\"
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে <span class="font-arabic text-amber-300">تِبْيَانًا</span> (তিবইয়ানান) শব্দটি <span class="font-mono text-[#d4af37]">ب ي ن</span> ধাতু থেকে এসেছে। এর মধ্যে স্পষ্ট করা, প্রাঞ্জল ব্যাখ্যা দেওয়া ও অস্পষ্টতা দূর করার ধারণা রয়েছে। আয়াতটি কিতাবের বিবরণগত ব্যাপকতা প্রকাশ করছে। কিন্তু কিতাবের সব তথ্যকে 'দ্বীন' বা 'নিয়ামত' বলে চিহ্নিত করছে না।
  </p>

  <!-- টেবিল ৯: ১৬:৮৯ বনাম ৫:৩ -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>📊</span>
        <span>সূরা ১৬:৮৯ (তথ্যগত ব্যাপকতা) বনাম সূরা ৫:৩ (দ্বীন পূর্ণতা)</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">সূরা ১৬:৮৯</th>
            <th class="py-3.5 px-4 sm:px-6">সূরা ৫:৩</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">কিতাবের বিবরণগত ব্যাপকতা</td>
            <td class="py-3 px-4 sm:px-6 text-[#d4af37] font-bold">দ্বীনের পূর্ণতা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">প্রত্যেক বিষয়ের সুস্পষ্ট বিবরণ (তিবইয়ান)</td>
            <td class="py-3 px-4 sm:px-6 text-[#d4af37] font-bold">জীবনব্যবস্থার পূর্ণাঙ্গতা (আকমালতু)</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">হিদায়াত</td>
            <td class="py-3 px-4 sm:px-6 text-[#d4af37] font-bold">নিয়ামত সম্পূর্ণতা (আতমামতু)</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">রহমত ও সুসংবাদ</td>
            <td class="py-3 px-4 sm:px-6 text-[#d4af37] font-bold">ইসলামকে দ্বীন হিসেবে মনোনয়ন (রাদীতু)</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">জ্ঞান ও নির্দেশনার সামগ্রিক পরিসর</td>
            <td class="py-3 px-4 sm:px-6 text-[#d4af37] font-bold">বিধানগত সার্বভৌম পূর্ণতার ঘোষণা</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে তথ্য, দ্বীন ও নিয়ামতকে পৃথকভাবে বোঝা জরুরি:
  </p>
  <ul class="list-disc pl-6 space-y-2 font-sans text-sm sm:text-base text-foreground/90">
    <li><strong>তথ্য:</strong> কোনো সৃষ্টি, ইতিহাস বা বিধান সম্পর্কে কিতাবে প্রদত্ত সুস্পষ্ট বিবরণ।</li>
    <li><strong>দ্বীন:</strong> মানুষের জীবন পরিচালনার বিধান, মূল্যবোধ ও নীতির সমন্বিত ঐশী ব্যবস্থা।</li>
    <li><strong>নিয়ামত:</strong> আল্লাহর পক্ষ থেকে মানবজাতিকে প্রদত্ত অনুগ্রহ, সুযোগ, উপকরণ ও কল্যাণ।</li>
  </ul>
  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অতএব, ১৬:৮৯ কুরআনের তথ্যগত ব্যাপকতার চূড়ান্ত প্রমাণ হলেও তা ৫:৩-এর দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার সমার্থক নয়।
  </p>
</div>

<!-- সেকশন ১০: কুরআন নিজের বক্তব্যের ব্যাখ্যা নিজেই উপস্থাপন করে -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ১০. কুরআন নিজের বক্তব্যের ব্যাখ্যা নিজেই উপস্থাপন করে
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনের বক্তব্যের অভ্যন্তরীণ সামঞ্জস্য যাচাইয়ের জন্য কয়েকটি আয়াত বিশেষভাবে নির্দেশক:
  </p>

  <!-- টেবিল ১০: কুরআনের অভ্যন্তরীণ ব্যাখ্যা সংক্রান্ত আয়াত -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>🧭</span>
        <span>কুরআনের নিজস্ব স্বয়ংসম্পূর্ণ ব্যাখ্যা-পদ্ধতির ভিত্তি আয়াতসমূহ</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">আয়াত</th>
            <th class="py-3.5 px-4 sm:px-6">আরবি বক্তব্য</th>
            <th class="py-3.5 px-4 sm:px-6">ব্যাখ্যাগত তাৎপর্য</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৪:৮২</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">কুরআন নিয়ে গভীরভাবে তাদাব্বুর ও চিন্তার তাগিদ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">১১:১</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আয়াতগুলো সুদৃঢ় এবং বিস্তারিতভাবে বিশদকৃত</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">২৫:৩৩</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">وَأَحْسَنَ تَفْسِيرًا</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সর্বোত্তম ব্যাখ্যা স্বয়ং কুরআন দ্বারাই উপস্থাপিত</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৭৫:১৯</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">ثُمَّ إِنَّ عَلَيْنَا بَيَانَهُ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">এর সুস্পষ্ট ব্যাখ্যা করে দেওয়ার দায়িত্ব আল্লাহর</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">১৬:৮৯</td>
            <td class="py-3 px-4 sm:px-6 font-arabic text-lg text-amber-200">تِبْيَانًا لِّكُلِّ شَيْءٍ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">প্রত্যেক মৌলিক বিষয়ের সুস্পষ্ট বিবরণ প্রদান</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ৪:৮২ আয়াত কার্ড -->
  <div class="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-background to-transparent border border-amber-500/30">
    <div class="text-right font-arabic text-lg sm:text-xl text-amber-200 leading-loose mb-2" dir="rtl">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </div>
    <p class="text-foreground/90 font-serif text-base sm:text-lg">
      <strong class="text-amber-400 font-sans">অর্থ (৪:৮২):</strong> \"তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা-গবেষণা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে আসত, তাহলে তারা এর মধ্যে অনেক অসংগতি খুঁজে পেত।\"
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই আয়াতের আলোকে কুরআনের কোনো বক্তব্যকে এমনভাবে অনুবাদ বা ব্যাখ্যা করা যাবে না, যাতে অন্য আয়াতের সঙ্গে প্রকৃত বিরোধ সৃষ্টি হয়। এখানে ৪:৮২ শুধু একটি ধর্মীয় বিশ্বাসের ঘোষণা নয়; এটি কুরআনের বক্তব্য ও ব্যাখ্যা যাচাইয়ের একটি অমোঘ বৈজ্ঞানিক ফিল্টার।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তবে অভ্যন্তরীণ সামঞ্জস্যের অর্থ এই নয় যে, কুরআনের প্রতিটি আয়াতকে একই সময়ে বা একই পরিসরে একই কথা বলতে হবে। একটি আয়াতে মূলনীতি, অন্য আয়াতে তার বিস্তারিত প্রয়োগ এবং অন্য আয়াতে তার উদ্দেশ্য বা পরিণতি ব্যাখ্যা করা হতে পারে—এই ধারাবাহিকতাই কুরআনের পারস্পরিক ব্যাখ্যার জীবন্ত ভিত্তি।
  </p>
</div>

<!-- সেকশন ১১: দ্বীন পূর্ণতার ঘোষণা সূরা আন-নাসের শেষে থাকার কথা ছিল কি? -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ১১. তাহলে দ্বীন পূর্ণতার ঘোষণা সূরা আন-নাসের শেষে থাকার কথা ছিল কি?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এটি এই গবেষণার সবচেয়ে গুরুত্বপূর্ণ প্রশ্নগুলোর একটি। কুরআনের সর্বশেষ সূরা আন-নাসের শেষ আয়াত হলো:
  </p>

  <!-- মিনাল জিন্নাতি ওয়ান্নাস কার্ড -->
  <div class="p-5 sm:p-6 rounded-2xl bg-muted/30 border border-border/70 text-center space-y-2">
    <div class="font-arabic text-2xl sm:text-3xl text-amber-200">مِنَ الْجِنَّةِ وَالنَّاسِ</div>
    <p class="font-sans text-xs text-muted-foreground uppercase tracking-widest font-mono">Surah An-Nas 114:6</p>
    <p class="text-foreground/90 font-serif text-base sm:text-lg pt-1">\"জিন ও মানুষের মধ্য থেকে।\"</p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা আন-নাসের শুরু থেকে শেষ পর্যন্ত মানুষের প্রতিপালক, অধিপতি ও উপাস্যের কাছে আশ্রয় চাওয়ার কথা বলা হয়েছে। অর্থাৎ কুরআনের মুসহাফের সমাপ্তি ঘটেছে মানুষের আত্মিক সুরক্ষা, দায়িত্ব ও আশ্রয় প্রার্থনা দিয়ে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখন প্রশ্ন হলো—যদি ৫:৩-এর ঘোষণা সমগ্র কুরআনিক জীবনব্যবস্থার পূর্ণতার ঘোষণা হয়ে থাকে, তাহলে সেটি কুরআনের সর্বশেষ সূরার শেষে না এসে ৫:৩-এ কেন স্থান পেল? এই প্রশ্নের দুটি অত্যন্ত যৌক্তিক দিক রয়েছে:
  </p>

  <div class="space-y-4 text-sm sm:text-base font-sans leading-relaxed">
    <div class="p-5 rounded-2xl bg-muted/20 border border-border/60 space-y-2">
      <strong class="text-[#f5e1a4] text-base block font-bold">প্রথম সম্ভাবনা: পূর্ণতার ঘোষণা এবং কুরআনের নাজিল সমাপ্তি একই ঘটনা নয়</strong>
      <p class="text-foreground/90 font-serif text-base sm:text-lg">
        ৫:৩-এ বলা হয়েছে <em>أَكْمَلْتُ لَكُمْ دِينَكُمْ</em> (তোমাদের দ্বীন পূর্ণাঙ্গ করা হলো)। এখানে বলা হয়নি যে কুরআনের সমস্ত আয়াত নাজিল শেষ হয়ে গেছে অথবা কিতাবের সব বিবরণ দেওয়া বন্ধ হলো। অর্থাৎ জীবন পরিচালনার জন্য প্রয়োজনীয় মৌলিক দ্বীনী রূপরেখা পূর্ণ হওয়ার পরেও সেই দ্বীনের বিভিন্ন বিধান, অনুশাসন, প্রয়োগ, ঐতিহাসিক নজির এবং সতর্কবাণী পরবর্তী সূরাগুলোতে এসেছে। এক্ষেত্রে ৫:৩ একটি জীবনব্যবস্থার মূল কাঠামোগত পূর্ণতার ঘোষণা, কুরআনের পাঠের পরিসমাপ্তি নয়।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-muted/20 border border-border/60 space-y-2">
      <strong class="text-[#f5e1a4] text-base block font-bold">দ্বিতীয় সম্ভাবনা: মুসহাফের ক্রম বনাম নাজিলের কালানুক্রম</strong>
      <p class="text-foreground/90 font-serif text-base sm:text-lg">
        কুরআনের বর্তমান সূরাক্রম (মুসহাফের তারতীব) এবং আয়াত নাজিলের ঐতিহাসিক কালানুক্রম (তারতীবে নুযূল) এক বিষয় নয়। ঐতিহাসিক বর্ণনা অনুযায়ী সূরা ৫:৩ নাজিল হয়েছিল বিদায় হজের প্রাক্কালে, যা নবুয়তের অন্যতম শেষ সময়ের ঘটনা। কিন্তু মুসহাফে সূরা আল-বাকারা থেকে আল-মায়িদাহ পর্যন্ত প্রথম বৃহৎ মাদানী সূরাগুলোকে এমনভাবে গ্রন্থিত করা হয়েছে, যেখানে সামাজিক, অর্থনৈতিক ও রাষ্ট্রীয় জীবনব্যবস্থার সমস্ত মৌলিক বুনিয়াদ আগেই প্রতিষ্ঠিত হয়ে যায়।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সুতরাং সূরা আন-নাসের শেষে পূর্ণতার ঘোষণা থাকার কথা ছিল কি না—এটি একটি গুরুত্বপূর্ণ পদ্ধতিগত প্রশ্ন। কিন্তু ৪:৮২-এর অভ্যন্তরীণ সামঞ্জস্যের আলোকে বোঝা যায়, পূর্ণতার ঘোষণা কোনো আকস্মিক অবস্থান নয়; বরং দ্বীনের পূর্ণাঙ্গ কাঠামোর পরিসমাপ্তিতেই এটি যথাযথভাবে আসীন হয়েছে।
  </p>
</div>

<!-- সেকশন ১২: ৫:৩-এর পরবর্তী আয়াতগুলো কি দ্বীনের পূর্ণতার বিরোধিতা করে? -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ১২. ৫:৩-এর পরবর্তী আয়াতগুলো কি দ্বীনের পূর্ণতার বিরোধিতা করে?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই প্রশ্নের উত্তর সমাধান না করলে ৬৬৫ আয়াতের কাঠামো পূর্ণাঙ্গভাবে যাচাই করা সম্ভব নয়। ৫:৩-এর পরেও কুরআনে অজস্র বিধান ও অনুশাসন এসেছে:
  </p>

  <!-- টেবিল ১১: ৫:৩-এর পরবর্তী আয়াতসমূহ -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>⚖️</span>
        <span>সূরা ৫:৩-এর পরবর্তী প্রধান বিধানসমূহ এবং মৌলিক গবেষণার প্রশ্ন</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">আয়াত</th>
            <th class="py-3.5 px-4 sm:px-6">বিষয়বস্তু</th>
            <th class="py-3.5 px-4 sm:px-6">গবেষণার মূল প্রশ্ন ও বিশ্লেষণ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৫:৬</td>
            <td class="py-3 px-4 sm:px-6 font-semibold text-foreground/90">অজু, পবিত্রতা ও তায়াম্মুম</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পূর্ববর্তী পরিশুদ্ধির সাধারণ বিধানের বিস্তারিত প্রক্রিয়াগত প্রয়োগ কি না?</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৫:৮</td>
            <td class="py-3 px-4 sm:px-6 font-semibold text-foreground/90">শত্রুর প্রতিও সুবিচার</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পূর্ববর্তী ন্যায়নীতির মূলনীতির প্রায়োগিক পুনর্ব্যক্তি কি না?</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৫:৯০–৯১</td>
            <td class="py-3 px-4 sm:px-6 font-semibold text-foreground/90">নেশাদ্রব্য ও জুয়া চূড়ান্ত বর্জন</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পূর্ববর্তী নৈতিক বিধানের (২:২১৯, ৪:৪৩) চূড়ান্ত সমাপ্তিসূচক নির্দেশ কি না?</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৫:১০৬</td>
            <td class="py-3 px-4 sm:px-6 font-semibold text-foreground/90">ওসিয়তের সাক্ষ্য ও দায়বদ্ধতা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">বিচার ও আমানতের সার্বিক বিধানের শাখা প্রয়োগ কি না?</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৯:৬০</td>
            <td class="py-3 px-4 sm:px-6 font-semibold text-foreground/90">যাকাতের ৮টি নির্ধারিত খাত</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পূর্ববর্তী অর্থনৈতিক ইনফিক ও যাকাতের বণ্টনের সুনির্দিষ্ট রূপরেখা কি না?</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">২৪:২</td>
            <td class="py-3 px-4 sm:px-6 font-semibold text-foreground/90">ব্যভিচারের নির্ধারিত শাস্তি</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সামাজিক ও নৈতিক পারিবারিক পবিত্রতার আইনি বাস্তবায়ন কি না?</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-mono font-bold text-[#d4af37]">৪৯:১১–১২</td>
            <td class="py-3 px-4 sm:px-6 font-semibold text-foreground/90">সামাজিক শিষ্টাচার ও গীবত পরিহার</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">ভ্রাতৃত্বের নৈতিক নীতির বাস্তব সামাজিক আচরণের বিস্তারিত প্রয়োগ কি না?</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে দুটি বিষয়কে পরিষ্কারভাবে আলাদা করতে হবে:
  </p>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-sm sm:text-base">
    <div class="p-4 rounded-xl bg-muted/30 border border-border/60">
      <strong class="text-amber-300 block mb-1">১. নতুন মৌলিক বিধানের প্রবর্তন:</strong>
      <p class="text-foreground/90">জীবনব্যবস্থার সম্পূর্ণ মৌলিক স্তম্ভের নতুন কোনো সংযোজন।</p>
    </div>
    <div class="p-4 rounded-xl bg-muted/30 border border-border/60">
      <strong class="text-emerald-400 block mb-1">২. প্রতিষ্ঠিত নীতির বিস্তারিত প্রয়োগ:</strong>
      <p class="text-foreground/90">পূর্বে প্রতিষ্ঠিত মূলনীতির ব্যাখ্যা, সীমারেখা এবং বাস্তব পরিস্থিতিতে তার প্রায়োগিক নির্দেশনা।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    পরবর্তী আয়াতের প্রতিটি নির্দেশনাকে যদি 'নতুন দ্বীন' মনে করা হয়, তবেই কেবল পূর্ণতার ঘোষণার সঙ্গে বিরোধ দেখা দেবে। পক্ষান্তরে, যদি এগুলোকে মৌলিক দ্বীনের অধীনস্থ শাখা ও প্রায়োগিক ব্যাখ্যা হিসেবে দেখা হয়, তবে কোনো বিরোধ থাকে না। প্রতিটি আয়াতের ক্ষেত্রে এই গভীর যাচাই-বাছাইই গবেষণার মূল কাজ।
  </p>
</div>

<!-- সেকশন ১৩: ৬৬৫ আয়াতের ধারণাটি যাচাই করার প্রস্তাবিত গবেষণা কাঠামো -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ১৩. ৬৬৫ আয়াতের ধারণাটি যাচাই করার প্রস্তাবিত গবেষণা কাঠামো
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখন পুরো বিষয়টিকে সুনির্দিষ্ট গবেষণাক্ষেত্রে বিন্যস্ত করা যেতে পারে:
  </p>

  <!-- টেবিল ১২: প্রস্তাবিত গবেষণা কাঠামো -->
  <div class="my-6 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs overflow-hidden shadow-sm">
    <div class="p-4 sm:p-5 bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-b border-border/60">
      <h3 class="text-lg sm:text-xl font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span>🔬</span>
        <span>৬৬৫ আয়াতের দ্বীন ও নিয়ামত যাচাইয়ের প্রস্তাবিত গবেষণা ফ্রেমওয়ার্ক</span>
      </h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-sans">
        <thead>
          <tr class="bg-muted/50 text-[#f5e1a4] text-xs sm:text-sm font-semibold uppercase tracking-wider border-b border-border/60">
            <th class="py-3.5 px-4 sm:px-6">গবেষণার ক্ষেত্র</th>
            <th class="py-3.5 px-4 sm:px-6">যা অনুসন্ধান করতে হবে</th>
            <th class="py-3.5 px-4 sm:px-6">মূল উদ্দেশ্য</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30">
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">দ্বীনের সংজ্ঞা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90"><span class="font-arabic text-amber-200">دِين</span> শব্দের সব কুরআনিক ব্যবহার</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">জীবনব্যবস্থার সুনির্দিষ্ট প্রকৃতি নির্ধারণ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">দ্বীনের বিধান</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">২:১–৫:৩-এর মধ্যে আগত বিধানসমূহ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">মৌলিক সংবিধানিক কাঠামো শনাক্তকরণ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">নিয়ামতের সংজ্ঞা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90"><span class="font-arabic text-amber-200">نِعْمَة</span> শব্দের সমস্ত কুরআনিক ব্যবহার</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নিয়ামতের পরিধি ও প্রকারভেদ নিরূপণ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">নিয়ামতের প্রকাশ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">প্রকাশ্য ও অপ্রকাশ্য নিয়ামতের বৈচিত্র্য</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নিয়ামতের বিভিন্ন উপাদান ও ক্ষেত্র শনাক্তকরণ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">পূর্ণতার ঘোষণা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">সূরা ৫:৩-এর গঠন ও শব্দার্থ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">পূর্ণতার প্রকৃতি ও পরিধি নির্ণয়</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">পরবর্তী বিধান</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">৫:৩-এর পরবর্তী সংশ্লিষ্ট নির্দেশনাসমূহ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">নতুন বিধান ও বিস্তারিত প্রয়োগ পৃথকীকরণ</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">কুরআনিক ব্যাখ্যা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">আয়াতসমূহের পারস্পরিক বিষয়ভিত্তিক তুলনা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">৪:৮২ অনুযায়ী অসংগতিহীন সামঞ্জস্য পরীক্ষা</td>
          </tr>
          <tr class="hover:bg-[#d4af37]/5 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-bold text-[#d4af37]">৬৬৫ আয়াতের সীমা</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">২:১ থেকে ৫:৩ পর্যন্ত আয়াতসমূহ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90">এই নির্দিষ্ট সীমার স্বয়ংসম্পূর্ণ তাৎপর্য যাচাই</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে ৬৬৫টি আয়াতকে প্রধান তিনটি শ্রেণিতে বিন্যস্ত করা যেতে পারে:
  </p>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-sm sm:text-base">
    <div class="p-4 rounded-xl bg-card/60 border border-border/70 space-y-1">
      <span class="text-xs font-bold font-mono text-[#d4af37] block">শ্রেণি ১</span>
      <strong class="text-[#f5e1a4] block">বিধান ও নীতিমালা:</strong>
      <p class="text-muted-foreground text-xs sm:text-sm">দ্বীন প্রতিষ্ঠার জন্য প্রয়োজনীয় সমস্ত বুনিয়াদি বিধান ও আইনকানুন।</p>
    </div>
    <div class="p-4 rounded-xl bg-card/60 border border-border/70 space-y-1">
      <span class="text-xs font-bold font-mono text-[#d4af37] block">শ্রেণি ২</span>
      <strong class="text-[#f5e1a4] block">নিয়ামত ও অনুগ্রহ:</strong>
      <p class="text-muted-foreground text-xs sm:text-sm">আল্লাহর দেওয়া অনুগ্রহ, সুযোগ, বস্তুগত উপকরণ ও স্থায়ী কল্যাণের বিবরণ।</p>
    </div>
    <div class="p-4 rounded-xl bg-card/60 border border-border/70 space-y-1">
      <span class="text-xs font-bold font-mono text-[#d4af37] block">শ্রেণি ৩</span>
      <strong class="text-[#f5e1a4] block">উপলব্ধি ও প্রয়োগ:</strong>
      <p class="text-muted-foreground text-xs sm:text-sm">দ্বীন ও নিয়ামত সম্পর্কে মানুষের দায়িত্ব, জবাবদিহিতা, সতর্কতা ও প্রয়োগের নির্দেশ।</p>
    </div>
  </div>
</div>

<!-- সেকশন ১৪: ৪:৮২-এর আলোকে চূড়ান্ত অবস্থান -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ১৪. ৪:৮২-এর আলোকে চূড়ান্ত অবস্থান
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা ৪:৮২ অনুযায়ী কুরআনের মধ্যে প্রকৃত কোনো অসংগতি থাকার অবকাশ নেই। সুতরাং ৫:৩-এর দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার ঘোষণাকে কুরআনের অন্য কোনো আয়াতের সঙ্গে সাংঘর্ষিক করে ব্যাখ্যা করা যাবে না।
  </p>

  <!-- চূড়ান্ত পয়েন্ট কার্ড -->
  <div class="p-6 rounded-2xl bg-muted/20 border border-border/70 space-y-3 font-sans text-sm sm:text-base text-foreground/90">
    <div class="flex items-start gap-2.5">
      <span class="text-[#d4af37] text-lg">✦</span>
      <p>৫:৩-এ দ্বীন পূর্ণতার দ্ব্যর্থহীন ঘোষণা রয়েছে।</p>
    </div>
    <div class="flex items-start gap-2.5">
      <span class="text-[#d4af37] text-lg">✦</span>
      <p>৫:৩-এ নিয়ামত সম্পূর্ণ করার অলঙ্ঘনীয় ঐশী ডিক্রি রয়েছে।</p>
    </div>
    <div class="flex items-start gap-2.5">
      <span class="text-[#d4af37] text-lg">✦</span>
      <p>১৬:৮৯ কিতাবের বিবরণগত ব্যাপকতা (তিবইয়ানান) প্রকাশ করে, কিন্তু তা দ্বীন বা নিয়ামতের সমার্থক সংজ্ঞা দেয় না।</p>
    </div>
    <div class="flex items-start gap-2.5">
      <span class="text-[#d4af37] text-lg">✦</span>
      <p>৫:৩-এর পরবর্তী আয়াতগুলোতে বিধান ও ব্যাখ্যার উপস্থিতি দ্বীন পূর্ণতার ঘোষণার সঙ্গে স্বয়ংক্রিয়ভাবে কোনো বিরোধ তৈরি করে না।</p>
    </div>
    <div class="flex items-start gap-2.5">
      <span class="text-[#d4af37] text-lg">✦</span>
      <p>২:১ থেকে ৫:৩ পর্যন্ত ৬৬৫টি আয়াতের মধ্যে দ্বীন ও নিয়ামত পূর্ণতার প্রয়োজনীয় সমস্ত তথ্য রয়েছে কি না, তা প্রমাণের জন্য পূর্ণাঙ্গ বিষয়ভিত্তিক তুলনামূলক গবেষণা আবশ্যক।</p>
    </div>
  </div>

  <div class="p-6 rounded-2xl bg-gradient-to-br from-[#d4af37]/15 via-background to-[#d4af37]/5 border border-[#d4af37]/35 shadow-sm">
    <h4 class="text-lg font-bold font-sans text-[#f5e1a4] mb-2 flex items-center gap-2">
      <span>💡</span>
      <span>গবেষণার মূল হাইপোথিসিস (অনুমান)</span>
    </h4>
    <p class="text-foreground/90 font-serif text-base sm:text-lg leading-relaxed">
      সূরা আল-বাকারা ২:১ থেকে সূরা আল-মায়িদাহ ৫:৩ পর্যন্ত ৬৬৫টি আয়াতে দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার প্রয়োজনীয় মৌলিক কাঠামো, বিধান, নীতি এবং সংশ্লিষ্ট তথ্য ধারাবাহিকভাবে উপস্থাপিত হয়েছে। সূরা ৫:৩ সেই ধারাবাহিকতার একটি সুস্পষ্ট পূর্ণতার ঘোষণা। তবে এই অনুমানকে চূড়ান্ত সত্য হিসেবে প্রতিষ্ঠা করতে হলে ৫:৩-এর পরবর্তী আয়াতগুলোসহ সমগ্র কুরআনের সংশ্লিষ্ট বক্তব্যের সঙ্গে তুলনামূলক পদ্ধতিগত পরীক্ষা সম্পন্ন করতে হবে।
    </p>
  </div>
</div>

<!-- শেষ কথা -->
<div class="my-10 space-y-6 text-base sm:text-lg text-foreground/90 leading-relaxed">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      শেষ কথা
    </h2>
  </div>

  <p>
    এখানে আমার কাছে সবচেয়ে গুরুত্বপূর্ণ বিষয় হলো—দ্বীন পূর্ণতা, নিয়ামত সম্পূর্ণতা এবং কিতাবের তথ্যগত ব্যাপকতাকে তিনটি পৃথক বিষয় হিসেবে পর্যালোচনা করা।
  </p>

  <p>
    সূরা ৫:৩ দ্বীন ও নিয়ামতের পূর্ণতার ঘোষণা দিয়েছে। সূরা ১৬:৮৯ কিতাবের বিবরণগত ব্যাপকতার কথা জানিয়েছে। আর সূরা ৪:৮২ নির্দেশ করছে, কুরআনের বক্তব্যগুলো গভীরভাবে পর্যালোচনা করতে হবে, যাতে কোনো আয়াতের ব্যাখ্যা অন্য আয়াতের সঙ্গে ন্যূনতম অসংগতি তৈরি না করে।
  </p>

  <p>
    তবে ৬৬৫ সংখ্যাটির তাৎপর্য এখনো গভীর প্রমাণের অপেক্ষায়। এই সংখ্যাকে নিছক কাকতালীয় বলা যেমন তাড়াহুড়ো হবে, তেমনি এর মধ্যে বিশেষ কোনো অলৌকিক সংকেত রয়েছে বলে আগেই অতি-সিদ্ধান্ত নেওয়াও সমীচীন হবে না।
  </p>

  <!-- সমাপ্তি চিন্তাশীল প্রশ্ন বক্স -->
  <div class="my-8 p-6 sm:p-8 rounded-2xl bg-card/80 border-2 border-[#d4af37]/40 text-center font-sans space-y-3">
    <span class="text-xs uppercase tracking-widest text-[#d4af37] font-bold">তাদাব্বুর ও অনুসন্ধানের মুক্ত দুয়ার</span>
    <p class="text-lg sm:text-2xl font-bold text-[#f5e1a4] leading-relaxed font-serif">
      \"যদি ২:১ থেকে ৫:৩ পর্যন্ত ৬৬৫টি আয়াতের মধ্যেই দ্বীন পূর্ণতা ও নিয়ামত সম্পূর্ণতার প্রয়োজনীয় সব মৌলিক বিষয় ধারাবাহিকভাবে উপস্থাপিত হয়ে থাকে, তাহলে ৫:৩ কি সেই পূর্ণাঙ্গ কাঠামোর ঐশী সমাপ্তিসূচক ঘোষণা? আর যদি এই ঘোষণা সমগ্র কুরআনের সব বক্তব্য ও তথ্যের সমাপ্তি বোঝাত, তাহলে সেটি সূরা আন-নাসের শেষে থাকার কথা ছিল কি না?\"
    </p>
    <p class="text-xs sm:text-sm text-muted-foreground pt-2">
      — এই দুটি প্রশ্নের উত্তর খুঁজতে হলে কুরআনের কোনো বিচ্ছিন্ন অংশ নয়, বরং সম্পূর্ণ কুরআনকেই একমাত্র মানদণ্ড হিসেবে গ্রহণ করতে হবে।
    </p>
  </div>
</div>

</div>`;

async function main() {
  console.log("🚀 Starting publication of article:", slug);

  // 1. Update src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  const metaContent = fs.readFileSync(metaPath, "utf-8");

  const newMetaItem = {
    id: articleId,
    slug: slug,
    title_bn: title_bn,
    title_en: title_en,
    excerpt_bn: excerpt_bn,
    excerpt_en: excerpt_en,
    cover_image_url: null,
    published: true,
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
    reading_time_minutes: 9,
    views_count: 0,
    author_id: author_id,
    category_id: category_id,
    category_ids: category_ids,
    tags: tags,
    author: authorObj,
    category: categoryObj,
    categories: categoriesList
  };

  if (!metaContent.includes(articleId)) {
    const metaInsertMarker = "export const STATIC_ARTICLES_META = [";
    const updatedMeta = metaContent.replace(
      metaInsertMarker,
      `${metaInsertMarker}\n${JSON.stringify(newMetaItem, null, 2)},`
    );
    fs.writeFileSync(metaPath, updatedMeta, "utf-8");
    console.log("✅ Updated src/lib/staticArticlesMeta.ts");
  } else {
    console.log("ℹ️ Already in staticArticlesMeta.ts, skipping insertion.");
  }

  // 2. Update src/lib/staticArticlesData.ts
  const dataPath = path.resolve("src/lib/staticArticlesData.ts");
  const dataContent = fs.readFileSync(dataPath, "utf-8");

  const newDataItem = {
    ...newMetaItem,
    content_bn: content_bn,
    content_en: null
  };

  if (!dataContent.includes(articleId)) {
    const dataInsertMarker = "export const STATIC_ARTICLES = [";
    const updatedData = dataContent.replace(
      dataInsertMarker,
      `${dataInsertMarker}\n${JSON.stringify(newDataItem, null, 2)},`
    );
    fs.writeFileSync(dataPath, updatedData, "utf-8");
    console.log("✅ Updated src/lib/staticArticlesData.ts");
  } else {
    console.log("ℹ️ Already in staticArticlesData.ts, skipping insertion.");
  }

  // 3. Insert into Cloudflare D1
  console.log("📡 Inserting article row into Cloudflare D1 database (quran-explore-db)...");
  function toSqlString(val) {
    if (val === null || val === undefined) return "NULL";
    return `'${String(val).replaceAll("'", "''")}'`;
  }

  // Insert initial row with empty content_bn to avoid SQLITE_TOOBIG limit
  const insertSqlFile = path.resolve("scripts/temp-insert.sql");
  const initialSql = `
INSERT OR REPLACE INTO articles (
  id, slug, title_bn, title_en, excerpt_bn, excerpt_en,
  content_bn, content_en, cover_image_url, published,
  published_at, created_at, updated_at,
  category_id, category_ids, views_count, reading_time_minutes,
  author_id, featured, tags
) VALUES (
  ${toSqlString(articleId)},
  ${toSqlString(slug)},
  ${toSqlString(title_bn)},
  ${toSqlString(title_en)},
  ${toSqlString(excerpt_bn)},
  ${toSqlString(excerpt_en)},
  '',
  NULL,
  NULL,
  1,
  ${toSqlString(nowIso)},
  ${toSqlString(nowIso)},
  ${toSqlString(nowIso)},
  ${toSqlString(category_id)},
  ${toSqlString(JSON.stringify(category_ids))},
  0,
  9,
  ${toSqlString(author_id)},
  0,
  ${toSqlString(JSON.stringify(tags))}
);
`;
  fs.writeFileSync(insertSqlFile, initialSql, "utf-8");
  try {
    execSync(`bun x wrangler d1 execute quran-explore-db --remote --file scripts/temp-insert.sql`, { stdio: "inherit" });
    console.log("✅ Initial row inserted into D1!");
  } finally {
    if (fs.existsSync(insertSqlFile)) fs.unlinkSync(insertSqlFile);
  }

  // Now append content_bn in 10,000 char chunks using concatenation
  console.log("📦 Appending content_bn in chunks...");
  const chunkSize = 10000;
  for (let i = 0; i < content_bn.length; i += chunkSize) {
    const chunk = content_bn.slice(i, i + chunkSize);
    const chunkFile = path.resolve(`scripts/temp-chunk.sql`);
    const chunkSql = `UPDATE articles SET content_bn = content_bn || ${toSqlString(chunk)} WHERE id = ${toSqlString(articleId)};`;
    fs.writeFileSync(chunkFile, chunkSql, "utf-8");
    try {
      execSync(`bun x wrangler d1 execute quran-explore-db --remote --file scripts/temp-chunk.sql`, { stdio: "inherit" });
      console.log(`✅ Appended chunk ${i} to ${Math.min(i + chunkSize, content_bn.length)} (${content_bn.length} total)`);
    } finally {
      if (fs.existsSync(chunkFile)) fs.unlinkSync(chunkFile);
    }
  }
  console.log("🎉 Successfully populated full content_bn into Cloudflare D1!");

  console.log("🎉 Article publication script completed!");
}

main().catch(console.error);

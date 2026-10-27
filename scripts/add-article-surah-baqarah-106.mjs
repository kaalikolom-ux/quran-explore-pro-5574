// scripts/add-article-surah-baqarah-106.mjs
import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "8e3d643a-7a52-474c-83b5-316f722a0106";
const SLUG = "surah-baqarah-106-abrogation-vs-continuity-divine-signs";
const PUBLISHED_AT = "2026-10-27T02:15:00.000Z";

const TITLE_BN = "সূরা বাকারার ১০৬ নম্বর আয়াত: আয়াত রহিতকরণ বনাম ঐশ্বরিক নিদর্শনের ধারাবাহিকতা";
const TITLE_EN = "Surah Al-Baqarah Verse 106: Abrogation of Verses vs. Continuity of Divine Signs";

const EXCERPT_BN = "সূরা আল-বাকারার ১০৬ নম্বর আয়াতের প্রচলিত নাসখ বা আয়াত রহিতকরণের দাবির চুলচেরা ভাষাগত ও কুরআন-অভ্যন্তরীণ বিশ্লেষণ। 'আয়াত' শব্দের মূল আভিধানিক অর্থ, রুট অ্যানালাইসিস এবং ঐতিহাসিক ও ঐশ্বরিক নিদর্শনের ধারাবাহিকতা নিয়ে আলম এম.-এর বিশেষ গবেষণা নিবন্ধ।";
const EXCERPT_EN = "A linguistic and contextual Quranic investigation of Surah Al-Baqarah 2:106 by Alam M., exploring whether 'Ayah' signifies abrogated verses or the historical transition and continuity of divine signs and cosmic miracles.";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সূরা আল-বাকারা",
  "২:১০৬",
  "আয়াত রহিতকরণ",
  "নাসখ",
  "ঐশ্বরিক নিদর্শন",
  "রুট বিশ্লেষণ",
  "আলম এম."
];

const AUTHOR = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const QURANIC_CATEGORY = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "Quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
  sort_order: 2,
  is_restricted: false,
  show_in_menu: true
};

const RESEARCH_CATEGORY = {
  id: "e5a19d08-41fb-489d-905e-88c9f52a71b2",
  name_bn: "গবেষণা",
  name_en: "Research",
  slug: "research",
  description_bn: "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
  description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
  sort_order: 4,
  is_restricted: false,
  show_in_menu: true
};

const CATEGORIES = [QURANIC_CATEGORY, RESEARCH_CATEGORY];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক</span>
      <span class="px-2.5 py-1 rounded-full bg-[#d4af37]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/40 font-sans">গবেষণা</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• বিষয়: আয়াত রহিতকরণ বনাম ঐশ্বরিক নিদর্শনের ধারাবাহিকতা</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      সূরা বাকারার ১০৬ নম্বর আয়াত: আয়াত রহিতকরণ বনাম ঐশ্বরিক নিদর্শনের ধারাবাহিকতা
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      পবিত্র কুরআনের সূরা আল-বাকারার ১০৬ নম্বর আয়াতটি ইসলামি চিন্তাধারায় অত্যন্ত গুরুত্বপূর্ণ এবং বহুল আলোচিত। প্রচলিত অনেক অনুবাদ ও ব্যাখ্যায় এই আয়াতটিকে কুরআনের নিজস্ব আয়াত বা আইন বাতিল হওয়ার প্রমাণ হিসেবে পেশ করা হয়। কিন্তু কুরআনের সামগ্রিক লজিক, শব্দার্থ এবং এর পূর্বাপর প্রেক্ষাপট (Context) গভীরভাবে পর্যবেক্ষণ করলে দেখা যায়, এখানে কোনো স্ববিরোধীতা নেই। নিচে একটি সুনির্দিষ্ট ও যৌক্তিক কাঠামোর মাধ্যমে বিষয়টির প্রকৃত রূপ তুলে ধরা হলো।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#d4af37]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল গবেষণামূলক প্রতিপাদ্য: <em>কুরআনে কোনো স্ববিরোধী বা রহিত আয়াত নেই। ২:১০৬ আয়াতে ‘আয়াত’ শব্দের অর্থ কুরআনের টেক্সট নয়, বরং পূর্ববর্তী জাতিসমূহের প্রতি প্রেরিত ভৌত অলৌকিক নিদর্শন ও বিধানের পর্যায়ক্রমিক ধারাবাহিকতা।</em>
      </p>
    </div>
  </div>
</div>

<!-- Section 1 -->
<div class="space-y-6">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১</span>
    প্রেক্ষাপট অনুসন্ধান: সূরা আল-বাকারা (আয়াত ১০৫-১০৭)
  </h2>
  
  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কোনো আয়াতের প্রকৃত অর্থ বোঝার জন্য তার আগের ও পরের আয়াতের ধারাবাহিকতা বজায় রাখা অপরিহার্য। ব্র্যাকেটের ভেতরের কোনো মানুষের তৈরি ব্যাখ্যা ছাড়াই এই তিনটি আয়াতের আরবী মূল পাঠ, Transliteration এবং সরাসরি বাংলা অনুবাদ নিম্নরূপ:
  </p>

  <!-- Ayah 105 Card -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        📖 সূরা আল-বাকারা (২:১০৫)
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ১০৫</span>
    </div>
    
    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl lg:text-3xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        مَّا يَوَدُّ ٱلَّذِينَ كَفَرُواْ مِنْ أَهْلِ ٱلْكِتَٰبِ وَلَا ٱلْمُشْرِكِينَ أَن يُنَزَّلَ عَلَيْكُم مِّنْ خَيْرٍ مِّن رَّبِّكُمْ ۗ وَٱللَّهُ يَخْتَصُّ بِرَحْمَتِهِۦ مَن يَشَآءُ ۚ وَٱللَّهُ ذُو ٱلْفَضْلِ ٱلْعَظِيمِ
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Mā yawaddul-laḏīna kafarū min ahlil-kitābi wa lal-mušrikīna ay-yunazzala ‘alaikum-min khairim-mir-rabbikum; wallāhu yakhtaṣṣu biraḥmatihī may-yašā’; wallāhu ḏul-faḍlil-‘aẓīm.
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">অনুবাদ:</strong> "কিতাবধারীদের (ইহুদি ও খ্রিস্টান) মধ্যে যারা সত্যকে অস্বীকার করেছে তারা এবং মুশরিকরা কেউই চায় না যে, তোমাদের রবের পক্ষ থেকে তোমাদের ওপর কোনো কল্যাণ নাজিল হোক। অথচ আল্লাহ যাকে ইচ্ছা তাঁর বিশেষ অনুগ্রহের জন্য বেছে নেন; আর আল্লাহ মহান অনুগ্রহের অধিকারী।"
        </p>
      </div>
    </div>
  </div>

  <!-- Ayah 106 Card -->
  <div class="rounded-2xl border-2 border-[#d4af37]/60 bg-card p-5 sm:p-7 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#d4af37]/15 text-[#b88e58] dark:text-[#ecd599] font-sans border border-[#d4af37]/30">
        ⭐ সূরা আল-বাকারা (২:১০৬) — কেন্দ্রীয় আয়াত
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ১০৬</span>
    </div>
    
    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl lg:text-3xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        مَا نَنسَخْ مِنْ آيَةٍ أَوْ نُنسِهَا نَأْتِ بِخَيْرٍ مِّنْهَا أَوْ مِثْلِهَا ۗ أَلَمْ تَعْلَمْ أَنَّ ٱللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Mā nansakh min āyatin au nunsihā na’ti bikhairim-minhā au mišlihā; alam ta‘lam annallāha ‘alā kulli šai’in qadīr.
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">অনুবাদ:</strong> "আমি কোনো নিদর্শন রহিত করলে কিংবা তা বিলুপ্ত করালে, আমি তার চেয়ে উত্তম কিংবা তার সমমানের কিছু নিয়ে আসি। তুমি কি জানো না যে, নিশ্চয়ই আল্লাহ সব কিছুর ওপর পূর্ণ ক্ষমতাবান?"
        </p>
      </div>
    </div>
  </div>

  <!-- Ayah 107 Card -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        📖 সূরা আল-বাকারা (২:১০৭)
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ১০৭</span>
    </div>
    
    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl lg:text-3xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        أَلَمْ تَعْلَمْ أَنَّ ٱللَّهَ لَهُۥ مُلْكُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ ۗ وَمَا لَكُم مِّন دُونِ ٱللَّهِ مِن وَلِيٍّ وَلَا نَصِيرٍ
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Alam ta‘lam annallāha lahū mulkus-samāwāti wal-arḍ; wa mā lakum-min dūnillāhi miw-waliyyiw-wa lā naṣīr.
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">অনুবাদ:</strong> "তুমি কি জানো না যে, আসমান ও জমিনের রাজত্ব একমাত্র আল্লাহরই? আর আল্লাহ ছাড়া তোমাদের কোনো অভিভাবক নেই এবং কোনো সাহায্যকারীও নেই।"
        </p>
      </div>
    </div>
  </div>
</div>

<!-- Section 2: Table of Root Analysis -->
<div class="space-y-6 my-10">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">২</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        ১০৬ নম্বর আয়াতের মূল শব্দসমূহের রুট বিশ্লেষণ (Root Analysis)
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      ভাষাতাত্ত্বিক সারণী
    </span>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    আয়াতের প্রতিটি গুরুত্বপূর্ণ শব্দের মূল ধাতু (Root Word) ও আভিধানিক অর্থ বিশ্লেষণ করলে মানুষের তৈরি ভুল ব্যাখ্যার দেয়াল ভেঙে যায়:
  </p>

  <div class="overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/50 text-foreground">
          <th class="p-3 sm:p-4 font-bold">শব্দ (আরবী)</th>
          <th class="p-3 sm:p-4 font-bold" style="color: #d4af37;">উচ্চারণ (Transliteration)</th>
          <th class="p-3 sm:p-4 font-bold">রুট (Root)</th>
          <th class="p-3 sm:p-4 font-bold text-foreground">আভিধানিক ও মূল প্রায়োগিক অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">نَنسَخْ</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Nansakh (নানসাখ)</td>
          <td class="p-3 sm:p-4 font-semibold text-foreground"><span style="color: #d4af37;" class="font-arabic font-bold">ن-س-خ</span> (ন-স-খ)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">কোনো কিছু মুছে ফেলা, এক স্থান থেকে অন্য স্থানে স্থানান্তর করা, প্রতিলিপি বা কপি করা। কোনো নিয়মকে সমসাময়িক প্রয়োজনের প্রেক্ষিতে পরিবর্তন বা প্রতিস্থাপন করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">آيَةٍ</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Āyatin (আয়াতিন)</td>
          <td class="p-3 sm:p-4 font-semibold text-foreground"><span style="color: #d4af37;" class="font-arabic font-bold">أ-ي-ي</span> (অ-ই-ই)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">সুস্পষ্ট চিহ্ন, ভৌত নিদর্শন, অলৌকিক প্রমাণ, বা নিদর্শনবাহী কোনো ক্ষমতা বা বাক্য।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">نُنسِهَا</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Nunsihā (নুনসিহা)</td>
          <td class="p-3 sm:p-4 font-semibold text-foreground"><span style="color: #d4af37;" class="font-arabic font-bold">ن-س-ي</span> (ন-স-ই)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">বিস্মৃত করানো, মন থেকে তুলে নেওয়া, অবহেলা করা বা কোনো বিষয়কে বিলুপ্ত/স্থগিত করে দেওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">نَأْتِ</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Na’ti (না'তি)</td>
          <td class="p-3 sm:p-4 font-semibold text-foreground"><span style="color: #d4af37;" class="font-arabic font-bold">أ-ت-ي</span> (অ-ত-ই)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">আগমন করা বা কোনো নতুন বিষয় নিয়ে আসা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">بِخَيْرٍ</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Bikhayrin (বি-খাইরিন)</td>
          <td class="p-3 sm:p-4 font-semibold text-foreground"><span style="color: #d4af37;" class="font-arabic font-bold">خ-ي-ر</span> (খ-ই-র)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">যা বেশি কল্যাণকর, অধিকতর উত্তম, উপযুক্ত বা লাভজনক।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">مِثْلِهَا</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Mišlihā (মিশলিহা)</td>
          <td class="p-3 sm:p-4 font-semibold text-foreground"><span style="color: #d4af37;" class="font-arabic font-bold">م-ث-ل</span> (ম-শ-ল)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">সদৃশ, সমান, অনুরূপ বা সমকক্ষ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">قَدِيرٌ</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Qadīr (কাদীর)</td>
          <td class="p-3 sm:p-4 font-semibold text-foreground"><span style="color: #d4af37;" class="font-arabic font-bold">ق-د-ر</span> (ক-দ-র)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">কোনো কিছুর নিখুঁত পরিমাপ করা, অসীম সামর্থ্য রাখা বা পূর্ণ নিয়ন্ত্রণ ক্ষমতা রাখা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 3 -->
<div class="space-y-6 my-10">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৩</span>
    মূল সংকট: 'আয়াত' (<span style="color: #d4af37;" class="font-arabic font-bold">آيَة</span>) শব্দের ভুল প্রয়োগ
  </h2>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    প্রচলিত ইংরেজি অনুবাদসমূহে (যেমন Saheeh International বা Pickthall) এবং প্রচলিত বাংলা অনুবাদগুলোতে ১০৬ নম্বর আয়াতের 'আয়াত' শব্দটিকে সরাসরি কুরআনের বাক্য বা শ্লোক (Verse) হিসেবে অনুবাদ করা হয়েছে। এর ফলে একটি বিরাট যৌক্তিক সংকটের সৃষ্টি হয়। মানুষের মনে প্রশ্ন জাগে—আল্লাহ কি তাহলে নিজেই নিজের কিতাবের বাণী ভুলে যান বা বাতিল করেন? এটি কি আল্লাহর কোনো দ্বিধাদ্বন্দ্ব প্রকাশ করে?
  </p>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কুরআনের নিজস্ব মূলনীতি কিন্তু এই ধারণা সম্পূর্ণ প্রত্যাখ্যান করে। সূরা আন-নিসার ৮২ নম্বর আয়াতে আল্লাহ স্পষ্ট বলেছেন:
  </p>

  <!-- Ayah 4:82 Card -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        📖 সূরা আন-নিসা (৪:৮২) — ৪:৮২ ফিল্টার ও বৈপরীত্যহীনতা
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ৮২</span>
    </div>

    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُواْ فِيهِ ٱخْتِلَٰفًا كَثِيرًا
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Afalā yatadabbarūnal-Qur'āna walaw kāna min ‘indi ghayrillāhi lawajadū fīhikhtilāfan kaṯīrā.
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">অনুবাদ:</strong> "তারা কি কুরআন নিয়ে গবেষণা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে প্রচুর বৈপরীত্য পেত।"
        </p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    যদি কুরআনের ভেতরেই বাতিল, অকেজো বা ভুলে যাওয়া বাণীর মিশ্রণ থাকত, তবে তা সরাসরি এই বৈপরীত্যহীনতার ঐশ্বরিক ঘোষণার বিরোধী হতো।
  </p>
</div>

<!-- Section 4 -->
<div class="space-y-6 my-10">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৪</span>
    কেন তারা ওভাবে অনুবাদ করেছিলেন?
  </h2>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    অনুবাদকরা মূলত দুটি কারণে সেখানে 'Verse' শব্দটি ব্যবহার করেছিলেন:
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <!-- Card A -->
    <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs space-y-3">
      <div class="flex items-center gap-2 text-primary font-bold text-base font-sans">
        <span class="inline-flex items-center justify-center size-7 rounded-full bg-primary/15 text-primary text-xs">১</span>
        পরবর্তী যুগের ইসলামি শাস্ত্রের প্রভাব (Ulum al-Quran)
      </div>
      <p class="text-sm sm:text-base text-foreground/85 font-serif leading-relaxed">
        রাসূলুল্লাহ (সা.)-এর ইন্তেকালের বহু পরে যখন ইসলামি শরিয়তের আইন কানুন সংকলিত হচ্ছিল, তখন স্কলারদের একটি বড় দল "নাসখ" বা রহিতকরণের একটি পরিভাষা তৈরি করেন। তারা ধরে নিয়েছিলেন যে কুরআনের ভেতরেই কিছু আয়াতের হুকুম রহিত হয়েছে। ইংরেজি অনুবাদকরা মূলত সেই পরবর্তী যুগের প্রচলিত প্রথাগত ব্যাখ্যা বা তাফসীরকে মাথায় রেখে আভিধানিক অর্থের চেয়ে পারিভাষিক অর্থকে প্রাধান্য দিয়েছেন।
      </p>
    </div>

    <!-- Card B -->
    <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs space-y-3">
      <div class="flex items-center gap-2 text-[#b88e58] dark:text-[#ecd599] font-bold text-base font-sans">
        <span class="inline-flex items-center justify-center size-7 rounded-full bg-[#d4af37]/20 text-[#b88e58] dark:text-[#ecd599] text-xs">২</span>
        আরবি 'আয়াত' শব্দের আধুনিক সীমাবদ্ধতা
      </div>
      <p class="text-sm sm:text-base text-foreground/85 font-serif leading-relaxed">
        বর্তমানে সাধারণ মুসলিম বা মানুষের কাছে আরবি 'আয়াত' শব্দটির মানেই হলো 'কুরআনের একটি লাইন বা বাক্য'। অনুবাদকরা সাধারণ পাঠকদের বোঝার সুবিধার্থে 'আয়াত' শব্দটিকে সরাসরি 'Verse' লিখে দিয়েছেন, যার ফলে এর মূল আভিধানিক অর্থ "নিদর্শন" (Sign/Evidence) আড়ালে পড়ে গেছে।
      </p>
    </div>
  </div>

  <!-- English Translation Analysis Box -->
  <div class="rounded-2xl border-l-4 border-destructive/80 bg-destructive/5 dark:bg-destructive/10 p-5 sm:p-6 space-y-3 font-serif">
    <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
      ইংরেজি অনুবাদের মূল সমস্যা:
    </h3>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
      তারা টেক্সট বা শব্দের দিক থেকে অনুবাদ করতে গিয়ে কুরআনের সামগ্রিক লজিক (যেমন ৪:৮২—কুরআনে কোনো বৈপরীত্য না থাকা) খেয়াল করেননি। 'Verse' শব্দটি বসানোর কারণেই বাক্যটি স্ববিরোধী হয়ে গেছে এবং মনে হচ্ছে আল্লাহ নিজেই নিজের কিতাবের আয়াত বাতিল করছেন বা ভুলিয়ে দিচ্ছেন।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-border/60">
      <p class="text-xs sm:text-sm text-muted-foreground font-sans mb-1">যথাযথ ও সামঞ্জস্যপূর্ণ ইংরেজি অনুবাদ:</p>
      <p class="text-base sm:text-lg font-serif font-medium leading-relaxed" style="color: #d4af37; font-style: italic;">
        "We do not abrogate a sign or cause it to be forgotten..."
      </p>
    </div>
  </div>
</div>

<!-- Section 5 -->
<div class="space-y-6 my-10">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৫</span>
    কুরআনের অন্যান্য আয়াতে 'আয়াত' (<span style="color: #d4af37;" class="font-arabic font-bold">آيَة</span>) শব্দের বাস্তবিক অর্থ
  </h2>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কুরআন যে 'আয়াত' (<span style="color: #d4af37;" class="font-arabic font-semibold">آيَة</span>) শব্দটিকে টেক্সট বা শ্লোক ছাড়া নিখাদ 'ভৌত নিদর্শন' বা 'অলৌকিক প্রমাণ' অর্থে ব্যবহার করে, তা অন্যান্য সূরা বিশ্লেষণ করলেই জলের মতো পরিষ্কার হয়ে যায়:
  </p>

  <!-- Evidence 1: Surah Ali 'Imran 3:41 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        ১. সূরা আলে-ইমরান (৩:৪১) — যাকারিয়া (আ.)-এর শারীরিক লক্ষণ
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ৪১</span>
    </div>

    <p class="text-sm sm:text-base text-foreground/90 font-serif">
      যাকারিয়া (আ.) যখন আল্লাহর কাছে সন্তান লাভের একটি প্রমাণ চাইলেন, তখন তিনি বললেন:
    </p>

    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        قَالَ رَبِّ ٱجْعَل لِّىٓ ءَايَةً ۖ قَالَ ءَايَتُكَ أَلَّا تُكَلِّمَ ٱلنَّاسَ ثَلَٰثَةَ أَيَّامٍ إِلَّا رَمْزًا
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Qāla rabbij-‘al lī āyatan; qāla āyatuka allā tukalliman-nāsa ṯalāṯata ayyāmin illā ramzā.
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">অনুবাদ:</strong> "...হে আমার রব, আমার জন্য একটি নিদর্শন (আয়াত) নির্ধারণ করে দিন। তিনি বললেন, তোমার নিদর্শন (আয়াত) হলো এই যে, তুমি তিন দিন পর্যন্ত মানুষের সাথে ইশারা ছাড়া কথা বলতে পারবে না..."
        </p>
      </div>
    </div>

    <div class="p-3 rounded-xl bg-primary/5 border border-primary/20 font-sans">
      <p class="text-xs sm:text-sm text-foreground/90">
        💡 <strong>তাৎপর্য:</strong> এখানে 'আয়াত' অর্থ কোনো কিতাবের বাণী নয়, বরং অলৌকিক শারীরিক লক্ষণ।
      </p>
    </div>
  </div>

  <!-- Evidence 2: Surah Yunus 10:92 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        ২. সূরা ইউনুস (১০:৯২) — ফেরাউনের সংরক্ষিত মৃতদেহ
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ৯২</span>
    </div>

    <p class="text-sm sm:text-base text-foreground/90 font-serif">
      ফেরাউনের ডুবে মরার ঘটনার বর্ণনায় আল্লাহ বলেন:
    </p>

    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        فَالْيَوْمَ نُنَجِّيكَ بِبَدَنِكَ لِتَكُونَ لِمَنْ خَلْفَكَ ءَايَةً
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Fal-yawma nunajjīka bibadanika litakūna liman khalfaka āyah.
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">অনুবাদ:</strong> "আজ আমি তোমার দেহটি রক্ষা করব, যাতে তুমি তোমার পরবর্তী লোকদের জন্য একটি নিদর্শন (আয়াত) হয়ে থাকো..."
        </p>
      </div>
    </div>

    <div class="p-3 rounded-xl bg-primary/5 border border-primary/20 font-sans">
      <p class="text-xs sm:text-sm text-foreground/90">
        💡 <strong>তাৎপর্য:</strong> এখানে ফেরাউনের মমি হয়ে যাওয়া লাশকে আল্লাহ সরাসরি 'আয়াত' বা নিদর্শন বলছেন।
      </p>
    </div>
  </div>

  <!-- Evidence 3: Surah Al-Baqarah 2:248 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        ৩. সূরা আল-বাকারা (২:২৪৮) — তালূত (শৌল)-এর সিন্দুক
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ২৪৮</span>
    </div>

    <p class="text-sm sm:text-base text-foreground/90 font-serif">
      বনী ইসরাইলদের তালূত (শৌল)-এর বাদশাহী নিশ্চিত করার মোজেজা হিসেবে বলা হয়েছে:
    </p>

    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ ءَايَةَ مُلْكِهِۦٓ أَن يَأْتِيَكُمُ ٱلتَّابُوتُ
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Wa qāla lahum nabiyyuhum inna āyata mulkihī ay-ya’tiyakumut-tābūt.
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">অনুবাদ:</strong> "তাদের নবী তাদের বলেছিল, নিশ্চয়ই তার বাদশাহীর নিদর্শন (আয়াত) হলো এই যে, তোমাদের কাছে সেই সিন্দুকটি ফিরে আসবে..."
        </p>
      </div>
    </div>

    <div class="p-3 rounded-xl bg-primary/5 border border-primary/20 font-sans">
      <p class="text-xs sm:text-sm text-foreground/90">
        💡 <strong>তাৎপর্য:</strong> এখানে সিন্দুক ফিরে আসাকে বাদশাহীর ‘আয়াত’ বা নিদর্শন হিসেবে অভিহিত করা হয়েছে।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কুরআনের এই নিজস্ব ভাষারীতি প্রমাণ করে যে, ২:১০৬ আয়াতেও 'আয়াত' শব্দটি দিয়ে কোনো কিতাবের টেক্সট বাতিল করা বোঝানো হচ্ছে না, বরং বাহ্যিক অলৌকিক নিদর্শন ও হুকুমের পরিবর্তন বোঝানো হচ্ছে।
  </p>
</div>

<!-- Section 6 -->
<div class="space-y-6 my-10">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৬</span>
    আরবি শব্দের রুট ও আভিধানিক সমাধান
  </h2>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    আরবি ভাষায় 'আয়াত' (<span style="color: #d4af37;" class="font-arabic font-bold">آيَة</span>) শব্দের মূল অর্থ কোনো লিখিত বাক্য নয়; এর প্রকৃত অর্থ হলো "নিদর্শন", "প্রমাণ" বা "অলৌকিক চিহ্ন" (Sign/Proof)।
  </p>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    যখন ১০৫ নম্বর আয়াতে বলা হচ্ছে যে, ইহুদি ও খ্রিস্টানরা হিংসা করছিল কারণ মুসলমানদের ওপর একটি নতুন কিতাব ও চূড়ান্ত "কল্যাণ" বা নিদর্শন নাজিল হচ্ছিল—তার ঠিক পরক্ষণেই ১০৬ নম্বর আয়াতে আল্লাহ সেই হিংসার জবাব দিয়েছেন। এখানে 'নিদর্শন' অর্থটি গ্রহণ করলে পুরো বিষয়টি একটি নিখুঁত ও চমৎকার যৌক্তিক রূপ নেয়:
  </p>

  <div class="space-y-4 my-6">
    <div class="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/70 shadow-xs">
      <span class="inline-flex items-center justify-center size-8 shrink-0 rounded-lg bg-[#d4af37]/20 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১</span>
      <div class="font-serif">
        <h4 class="font-bold text-foreground text-base font-sans mb-1">নিদর্শনের পরিবর্তন:</h4>
        <p class="text-sm sm:text-base text-foreground/85 leading-relaxed">
          মানবজাতির ইতিহাসের বিভিন্ন যুগে আল্লাহ বিভিন্ন নবীকে তাঁদের সময়োপযোগী সুনির্দিষ্ট নিদর্শন বা মোজেজা (যেমন মুসা নবীর লাঠি, ঈসা নবীর অলৌকিক নিরাময় ক্ষমতা) দিয়েছিলেন।
        </p>
      </div>
    </div>

    <div class="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/70 shadow-xs">
      <span class="inline-flex items-center justify-center size-8 shrink-0 rounded-lg bg-[#d4af37]/20 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">২</span>
      <div class="font-serif">
        <h4 class="font-bold text-foreground text-base font-sans mb-1">বিলুপ্তি ও প্রতিস্থাপন:</h4>
        <p class="text-sm sm:text-base text-foreground/85 leading-relaxed">
          সময়ের আবর্তনে এবং ইসলামের আগমনে আগের সেইসব বাহ্যিক নিদর্শন ও আগের শরিয়তের বিধানসমূহ মানবজাতির স্মৃতি ও প্রথা থেকে বিলুপ্ত হয়ে গেছে।
        </p>
      </div>
    </div>

    <div class="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/70 shadow-xs">
      <span class="inline-flex items-center justify-center size-8 shrink-0 rounded-lg bg-[#d4af37]/20 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৩</span>
      <div class="font-serif">
        <h4 class="font-bold text-foreground text-base font-sans mb-1">উত্তম বিকল্প:</h4>
        <p class="text-sm sm:text-base text-foreground/85 leading-relaxed">
          আল্লাহ পূর্ববর্তী যুগের সেইসব সাময়িক নিদর্শন রহিত করে তার বদলে শেষ নবী মুহাম্মাদ (সা.)-কে এমন এক চিরন্তন ও উত্তম নিদর্শন দান করেছেন, যা হলো পবিত্র কুরআন।
        </p>
      </div>
    </div>
  </div>
</div>

<!-- Section 7: Conclusion -->
<div class="my-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-border/80 shadow-xs space-y-4">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৭</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      উপসংহার
    </h2>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কুরআনের অভ্যন্তরীণ ধারাবাহিকতা এবং শব্দার্থের সঠিক বিশ্লেষণ প্রমাণ করে যে, বর্তমানে আমাদের সামনে থাকা সম্পূর্ণ ৩০ পারা কুরআনে এমন একটি আয়াতও নেই যা রহিত বা বাতিল। ২:১০৬ আয়াতে আল্লাহ মূলত পূর্ববর্তী কিতাব ও যুগের নিদর্শনগুলোর সমাপ্তি এবং তার বিপরীতে আরও উন্নত ও সমমানের চূড়ান্ত নিদর্শন (কুরআন) নিয়ে আসার ঘোষণা দিয়েছেন। আসমান ও জমিনের একমাত্র মালিক হিসেবে কোন যুগে কোন নিদর্শনটি মানুষের জন্য সবচেয়ে কার্যকর হবে, তা নির্ধারণের অসীম ক্ষমতা যে একমাত্র আল্লাহরই—১০৭ নম্বর আয়াতটি তারই চূড়ান্ত স্বাক্ষর বহন করে।
  </p>

  <div class="p-4 rounded-xl bg-muted/40 border border-[#d4af37]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-sans">
    <div class="flex items-center gap-2">
      <span class="text-xl">✨</span>
      <span class="text-xs sm:text-sm font-semibold text-foreground">
        গবেষণার সমাপ্তি: কুরআনের প্রতিটি আয়াত শাশ্বত, অমোঘ ও কার্যকর। কোনো আয়াত কখনো বাতিল বা অকার্যকর হয়নি।
      </span>
    </div>
    <span class="text-xs font-semibold px-2.5 py-1 rounded bg-[#d4af37]/20 text-[#b88e58] dark:text-[#ecd599] shrink-0">
      আলম এম.
    </span>
  </div>
</div>

</div>`;

async function main() {
  console.log("🚀 Starting to register article:", SLUG);

  // 1. Prepend article to src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  let metaContent = fs.readFileSync(metaPath, "utf-8");

  // Check if already present
  if (metaContent.includes(SLUG) || metaContent.includes(ARTICLE_ID)) {
    console.log("⚠️ Article already exists in staticArticlesMeta.ts, skipping meta insertion.");
  } else {
    const newMetaObj = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      excerpt_bn: EXCERPT_BN,
      excerpt_en: EXCERPT_EN,
      cover_image_url: `/og/articles/${SLUG}.png`,
      reading_time_minutes: 8,
      views_count: 0,
      published_at: PUBLISHED_AT,
      created_at: PUBLISHED_AT,
      updated_at: PUBLISHED_AT,
      tags: TAGS,
      author_id: AUTHOR.id,
      category_id: QURANIC_CATEGORY.id,
      category_ids: CATEGORIES.map(c => c.id),
      author: AUTHOR,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES
    };

    const marker = "export const STATIC_ARTICLES_META = [\n";
    let metaInsertIndex = metaContent.indexOf(marker);
    let markerLength = marker.length;
    if (metaInsertIndex === -1) {
      const typedMarker = "export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n";
      metaInsertIndex = metaContent.indexOf(typedMarker);
      markerLength = typedMarker.length;
    }
    if (metaInsertIndex === -1) {
      throw new Error("Could not find STATIC_ARTICLES_META start");
    }

    const metaPrefix = metaContent.slice(0, metaInsertIndex + markerLength);
    const metaRest = metaContent.slice(metaInsertIndex + markerLength);
    const formattedMeta = JSON.stringify(newMetaObj, null, 2) + ",\n";
    fs.writeFileSync(metaPath, metaPrefix + formattedMeta + metaRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/staticArticlesMeta.ts");
  }

  // 2. Prepend article to src/lib/staticArticlesData.ts
  const dataPath = path.resolve("src/lib/staticArticlesData.ts");
  let dataContent = fs.readFileSync(dataPath, "utf-8");

  if (dataContent.includes(SLUG) || dataContent.includes(ARTICLE_ID)) {
    console.log("⚠️ Article already exists in staticArticlesData.ts, skipping data insertion.");
  } else {
    const newDataObj = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      excerpt_bn: EXCERPT_BN,
      excerpt_en: EXCERPT_EN,
      cover_image_url: `/og/articles/${SLUG}.png`,
      reading_time_minutes: 8,
      views_count: 0,
      published_at: PUBLISHED_AT,
      created_at: PUBLISHED_AT,
      updated_at: PUBLISHED_AT,
      tags: TAGS,
      author_id: AUTHOR.id,
      category_id: QURANIC_CATEGORY.id,
      category_ids: CATEGORIES.map(c => c.id),
      author: AUTHOR,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      content_bn: CONTENT_BN,
      content_en: null
    };

    const dataMarker = "export const STATIC_ARTICLES = [\n";
    let dataInsertIndex = dataContent.indexOf(dataMarker);
    let dataMarkerLength = dataMarker.length;
    if (dataInsertIndex === -1) {
      const typedMarker = "export const STATIC_ARTICLES: StaticArticleData[] = [\n";
      dataInsertIndex = dataContent.indexOf(typedMarker);
      dataMarkerLength = typedMarker.length;
    }
    if (dataInsertIndex === -1) {
      throw new Error("Could not find STATIC_ARTICLES start");
    }

    const dataPrefix = dataContent.slice(0, dataInsertIndex + dataMarkerLength);
    const dataRest = dataContent.slice(dataInsertIndex + dataMarkerLength);
    const formattedData = JSON.stringify(newDataObj, null, 2) + ",\n";
    fs.writeFileSync(dataPath, dataPrefix + formattedData + dataRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/staticArticlesData.ts");
  }

  // 3. Update src/lib/allArticlesNav.ts
  const navPath = path.resolve("src/lib/allArticlesNav.ts");
  let navContent = fs.readFileSync(navPath, "utf-8");

  if (navContent.includes(SLUG) || navContent.includes(ARTICLE_ID)) {
    console.log("⚠️ Article already exists in allArticlesNav.ts, skipping nav insertion.");
  } else {
    const newNavItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      published_at: PUBLISHED_AT,
      category_id: QURANIC_CATEGORY.id
    };

    const navInsertIndex = navContent.indexOf("export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n");
    if (navInsertIndex === -1) {
      throw new Error("Could not find ALL_ARTICLES_NAV start");
    }

    const navPrefix = navContent.slice(0, navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);
    const navRest = navContent.slice(navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);
    const formattedNav = JSON.stringify(newNavItem, null, 2) + ",\n";
    fs.writeFileSync(navPath, navPrefix + formattedNav + navRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/allArticlesNav.ts");
  }

  // 4. Generate SQL file for Cloudflare D1 insertion
  const d1SqlPath = path.resolve("scripts/insert-article-surah-baqarah-106.sql");
  const escapeSql = (str) => {
    if (str === null || str === undefined) return "NULL";
    return "'" + str.replace(/'/g, "''") + "'";
  };

  const sql = `INSERT OR REPLACE INTO articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
  cover_image_url,
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  category_ids,
  views_count,
  reading_time_minutes,
  featured,
  tags
) VALUES (
  ${escapeSql(ARTICLE_ID)},
  ${escapeSql(SLUG)},
  ${escapeSql(TITLE_BN)},
  ${escapeSql(TITLE_EN)},
  ${escapeSql(EXCERPT_BN)},
  ${escapeSql(EXCERPT_EN)},
  ${escapeSql(CONTENT_BN)},
  NULL,
  ${escapeSql(`/og/articles/${SLUG}.png`)},
  1,
  ${escapeSql(PUBLISHED_AT)},
  ${escapeSql(PUBLISHED_AT)},
  ${escapeSql(PUBLISHED_AT)},
  ${escapeSql(AUTHOR.id)},
  ${escapeSql(QURANIC_CATEGORY.id)},
  ${escapeSql(JSON.stringify(CATEGORIES.map(c => c.id)))},
  0,
  8,
  0,
  ${escapeSql(JSON.stringify(TAGS))}
);
`;

  fs.writeFileSync(d1SqlPath, sql, "utf-8");
  console.log("✅ Generated D1 SQL file at:", d1SqlPath);
  console.log("🎉 Local code updates successfully finished!");
}

main().catch(console.error);

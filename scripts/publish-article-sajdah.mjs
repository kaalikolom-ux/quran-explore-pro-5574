// scripts/publish-article-sajdah.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import sharp from "sharp";
import { generateArticleOgSvg } from "./generate-article-og-images.mjs";

const ARTICLE_ID = "f4b7a102-3982-4c28-98e2-sajdah5574alam";
const SLUG = "true-significance-of-sajdah-cosmic-obedience-inner-submission-physical-expression";
const PUBLISHED_AT = new Date().toISOString();

const TITLE_BN = "সিজদাহর প্রকৃত তাৎপর্য: সৃষ্টিগত আনুগত্য, অন্তরের আত্মসমর্পণ ও শারীরিক প্রকাশ";
const TITLE_EN = "The True Significance of Sajdah: Cosmic Obedience, Inner Submission, and Physical Expression";

const EXCERPT_BN = "সিজদাহ কি শুধুই কপাল মাটিতে ঠেকানোর শারীরিক ভঙ্গি, নাকি সৃষ্টিজগতের সৃষ্টিগত আনুগত্য ও অন্তরের পূর্ণ আত্মসমর্পণ? সূর্য, চন্দ্র, ছায়ার সিজদাহ এবং আরবি শব্দমূল س-ج-د-এর সমন্বিত বিশ্লেষণের আলোকে আলম এম.-এর মৌলিক তাত্ত্বিক গবেষণা।";
const EXCERPT_EN = "Is Sajdah merely the physical act of prostration, or does it encompass cosmic obedience and spiritual surrender? An in-depth Quranic investigation by Alam M. examining root linguistics of S-J-D, cosmic submission of celestial bodies and shadows, and the synthesis of inner surrender with physical expression.";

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
  description_en: "Root-level linguistic, systemic, and philosophical Quranic research.",
  sort_order: 4,
  is_restricted: false,
  show_in_menu: true
};

const CATEGORIES = [QURANIC_CATEGORY, RESEARCH_CATEGORY];

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সিজদাহ",
  "সুজূদ",
  "আলম এম.",
  "শব্দমূল",
  "ভাষাতত্ত্ব",
  "সৃষ্টিগত আনুগত্য",
  "আত্মসমর্পণ",
  "শারীরিক সিজদাহ",
  "আধ্যাত্মিক সিজদাহ",
  "কুরআন অন্বেষা"
];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক</span>
      <span class="px-2.5 py-1 rounded-full bg-[#d4af37]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/40 font-sans">গবেষণা</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• বিষয়: শব্দমূল, ভাষাতত্ত্ব ও প্রায়োগিক দর্শন</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      সিজদাহর প্রকৃত তাৎপর্য: সৃষ্টিগত আনুগত্য, অন্তরের আত্মসমর্পণ ও শারীরিক প্রকাশ
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      কুরআনের শব্দমূল, আরবি ভাষাতত্ত্ব, ব্যাকরণ ও আয়াতের পারস্পরিক সামঞ্জস্যের আলোকে একটি গবেষণা
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#d4af37]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল গবেষণামূলক প্রতিপাদ্য: <em>কুরআনে সিজদাহ শুধু মানুষের কপাল মাটিতে ঠেকানোর শারীরিক ভঙ্গিতে সীমাবদ্ধ নয়; বরং নিখিল সৃষ্টিজগতের সৃষ্টিগত নিয়মের অধীনতা, মানুষের অন্তরের প্রশ্নাতীত আত্মসমর্পণ এবং বাস্তব জীবনে ঐশী বিধান মেনে চলার সমন্বিত নামই হলো প্রকৃত সিজদাহ।</em>
      </p>
    </div>
  </div>
</div>

<!-- ভূমিকা -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">✦</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">ভূমিকা</h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    <strong>সিজদাহ</strong> (<span dir="rtl" class="font-arabic font-semibold text-xl text-[#d4af37]">سُجُود</span>) শব্দটি শুনলেই সাধারণত মানুষের কপাল মাটিতে ঠেকানোর একটি শারীরিক ভঙ্গি আমাদের মনে আসে। প্রচলিত ধর্মীয় ধারণায় সিজদাহ বলতে মূলত এই বাহ্যিক কাজটিকেই বোঝানো হয়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কিন্তু কুরআনে সিজদাহর সার্বিক প্রয়োগ গভীরভাবে পরীক্ষা করলে একটি মৌলিক প্রশ্ন সামনে আসে। সূর্য, চন্দ্র, নক্ষত্র, পর্বত, বৃক্ষ, আকাশমণ্ডলী, পৃথিবী এমনকি ছায়াও আল্লাহর প্রতি সিজদাহ করে বলে কুরআন সুস্পষ্ট ঘোষণা দিচ্ছে।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-muted/40 border-l-4 border-primary/60 space-y-2">
    <p class="text-sm sm:text-base font-medium text-foreground">
      🤔 এখন যুক্তিসঙ্গত প্রশ্ন হলো:
    </p>
    <ul class="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-foreground/90">
      <li>সূর্য কি কখনো কপাল মাটিতে ঠেকায়?</li>
      <li>চন্দ্র, পর্বত কিংবা বৃক্ষরাজি কি মানুষের মতো অঙ্গপ্রত্যঙ্গ বাঁকিয়ে শারীরিকভাবে সিজদাহ করে?</li>
      <li>নিশ্চয়ই নয়! তাহলে তাদের সিজদাহ বলতে কুরআনে কী বোঝানো হয়েছে?</li>
    </ul>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আবার মানুষ যেহেতু একটি চিন্তাশীল ও দেহধারী সত্তা, তাই তার অন্তরের বিশ্বাস, বিনয় ও আনুগত্য দেহের আচরণের মাধ্যমে প্রকাশ পাওয়াও অত্যন্ত স্বাভাবিক। তাহলে মানুষের সিজদাহ কি শুধুই নিছক শারীরিক অঙ্গভঙ্গি, নাকি এর অন্তর্নিহিত আধ্যাত্মিক তাৎপর্য আরও গভীর?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই মৌলিক প্রশ্নগুলোর নির্ভরযোগ্য উত্তর অনুসন্ধানে কুরআনের সংশ্লিষ্ট আয়াতসমূহ, আরবি শব্দমূলের ব্যুৎপত্তি, বাক্যগঠন এবং ৪:৮২ ফিল্টারের আলোকে আয়াতগুলোর পারস্পরিক সামঞ্জস্য পরীক্ষা করা অপরিহার্য।
  </p>
</div>

<!-- ১. সিজদাহ শব্দের মূল ও ভাষাতাত্ত্বিক পরিচয় -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        সিজদাহ শব্দের মূল ও ভাষাতাত্ত্বিক পরিচয়
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      ধাতুমূল ও রূপমূলতত্ত্ব
    </span>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div class="p-4 rounded-xl bg-card border border-border/70 space-y-1.5">
      <span class="text-xs font-bold text-muted-foreground uppercase tracking-wider font-sans">আরবি ক্রিয়াপদ:</span>
      <p class="text-2xl font-arabic font-bold text-[#d4af37]" dir="rtl">سَجَدَ</p>
      <p class="text-sm text-foreground/90 font-sans font-medium">(সাজাদা) = সে সিজদাহ করল / অবনত হলো</p>
    </div>
    <div class="p-4 rounded-xl bg-card border border-[#d4af37]/40 space-y-1.5">
      <span class="text-xs font-bold text-primary uppercase tracking-wider font-sans">মূল ত্রিবর্ণীয় ধাতু (Root):</span>
      <p class="text-2xl font-arabic font-bold text-primary" dir="rtl">س - ج - د</p>
      <p class="text-sm text-foreground/90 font-sans font-medium">(সীন - জীম - দাল)</p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আরবি ভাষাতত্ত্বে এই ধাতু থেকে গঠিত প্রধান শব্দরূপসমূহ নিম্নরূপ:
  </p>

  <div class="overflow-x-auto rounded-xl border border-border/80 bg-card font-sans">
    <table class="w-full text-left text-sm border-collapse">
      <thead>
        <tr class="bg-muted/70 text-foreground border-b border-border">
          <th class="p-3.5 font-bold uppercase tracking-wider w-[25%]">আরবি রূপ</th>
          <th class="p-3.5 font-bold uppercase tracking-wider w-[25%]">উচ্চারণ</th>
          <th class="p-3.5 font-bold uppercase tracking-wider w-[25%]">ব্যাকরণিক পরিচয়</th>
          <th class="p-3.5 font-bold uppercase tracking-wider w-[25%]">অভিধানগত অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20">
          <td class="p-3.5 font-arabic font-bold text-xl text-[#d4af37]" dir="rtl">سَجَدَ</td>
          <td class="p-3.5 font-medium">সাজাদা</td>
          <td class="p-3.5 text-muted-foreground">অতীতকালীন ক্রিয়া (Fi'l Madi)</td>
          <td class="p-3.5 text-foreground/90">সিজদাহ করল, অবনত হলো</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-3.5 font-arabic font-bold text-xl text-[#d4af37]" dir="rtl">يَسْجُدُ</td>
          <td class="p-3.5 font-medium">ইয়াসজুদু</td>
          <td class="p-3.5 text-muted-foreground">বর্তমান/ভবিষ্যৎ ক্রিয়া (Mudari)</td>
          <td class="p-3.5 text-foreground/90">সিজদাহ করে / অবনত থাকে</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-3.5 font-arabic font-bold text-xl text-[#d4af37]" dir="rtl">اسْجُدُوا</td>
          <td class="p-3.5 font-medium">উসজুদু</td>
          <td class="p-3.5 text-muted-foreground">আজ্ঞাসূচক বহুবচন (Amr)</td>
          <td class="p-3.5 text-foreground/90">তোমরা সিজদাহ করো / অনুগত হও</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-3.5 font-arabic font-bold text-xl text-[#d4af37]" dir="rtl">سُجُود</td>
          <td class="p-3.5 font-medium">সুজূদ</td>
          <td class="p-3.5 text-muted-foreground">ক্রিয়াবাচক বিশেষ্য (Masdar)</td>
          <td class="p-3.5 text-foreground/90">সিজদাহ করার অবস্থা, বিনতি, আনুগত্য</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-3.5 font-arabic font-bold text-xl text-[#d4af37]" dir="rtl">سَاجِد</td>
          <td class="p-3.5 font-medium">সাজিদ</td>
          <td class="p-3.5 text-muted-foreground">কর্তাবাচক বিশেষ্য (Ism Fa'il)</td>
          <td class="p-3.5 text-foreground/90">সিজদাহকারী, অবনত সত্তা</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ধ্রুপদী আরবি অভিধানে <span dir="rtl" class="font-arabic font-bold text-lg text-primary">س ج د</span> ধাতুর মূল অর্থের মধ্যে রয়েছে—<strong>অবনত হওয়া, নত হওয়া, বিনম্র হওয়া এবং অধীনতা প্রকাশ করা</strong>। তবে শুধু ধাতুর আভিধানিক অর্থ দিয়ে কুরআনে এর সব প্রয়োগের সামগ্রিক তাৎপর্য নির্ধারণ করা যায় না; আয়াতের বিষয়বস্তু, প্রাসঙ্গিক প্রেক্ষাপট এবং সামগ্রিক প্রয়োগই এখানে প্রধান বিবেচ্য।
  </p>
</div>

<!-- ২. ছায়ার সিজদাহ: সিজদাহর অর্থ বোঝার গুরুত্বপূর্ণ সূত্র -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">২</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        ছায়ার সিজদাহ: সিজদাহর অর্থ বোঝার গুরুত্বপূর্ণ সূত্র
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      সূরা আর-রা'দ ১৩:১৫
    </span>
  </div>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-7 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/40 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-1 rounded-full">
        কুরআনের বাণী
      </span>
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md font-semibold">
        সূরা আর-রা'দ (১৩), আয়াত ১৫
      </span>
    </div>

    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose tracking-wide py-2" dir="rtl">
      وَلِلَّهِ يَسْجُدُ مَن فِي السَّمَاوَاتِ وَالْأَرْضِ طَوْعًا وَكَرْهًا وَظِلَالُهُم بِالْغُدُوِّ وَالْآصَالِ
    </p>

    <div class="border-t border-border/60 pt-4 space-y-3 font-sans">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/70">
        <p class="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">উচ্চারণ (Transliteration):</p>
        <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold leading-relaxed">
          Wa lillāhi yasjudu man fis-samāwāti wal-arḍi ṭaw'an wa karhan wa ẓilāluhum bil-ghuduwwi wal-āṣāl.
        </p>
      </div>

      <div class="p-3.5 rounded-xl bg-card border border-border/70">
        <p class="text-xs font-bold text-primary uppercase tracking-wider mb-1">অনুবাদ:</p>
        <blockquote class="text-sm sm:text-base text-foreground/90 font-serif italic leading-relaxed border-l-2 border-primary pl-3 my-1">
          "আকাশমণ্ডলী ও পৃথিবীতে যারা রয়েছে, তারা আল্লাহর প্রতি সিজদাহ করে স্বেচ্ছায় অথবা অনিচ্ছায়। আর তাদের ছায়াগুলোও সকাল ও সন্ধ্যায়।"
        </blockquote>
      </div>
    </div>
  </div>

  <!-- Vocabulary breakdown -->
  <div class="space-y-3 font-sans">
    <p class="text-sm font-bold uppercase tracking-wider text-muted-foreground">গুরুত্বপূর্ণ শব্দ বিশ্লেষণ:</p>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      <div class="p-3 rounded-lg bg-muted/30 border border-border/60">
        <p class="font-arabic font-bold text-lg text-[#d4af37]" dir="rtl">يَسْجُدُ</p>
        <p class="text-xs text-foreground font-semibold">মূল س ج د = সিজদাহ করে / অবনত হয়</p>
      </div>
      <div class="p-3 rounded-lg bg-muted/30 border border-border/60">
        <p class="font-arabic font-bold text-lg text-[#d4af37]" dir="rtl">طَوْعًا</p>
        <p class="text-xs text-foreground font-semibold">মূল ط و ع = স্বতঃস্ফূর্তভাবে, স্বেচ্ছায়</p>
      </div>
      <div class="p-3 rounded-lg bg-muted/30 border border-border/60">
        <p class="font-arabic font-bold text-lg text-[#d4af37]" dir="rtl">كَرْهًا</p>
        <p class="text-xs text-foreground font-semibold">মূল ك ر ه = অনিচ্ছায়, সৃষ্টিগত নিয়মের চাপে</p>
      </div>
      <div class="p-3 rounded-lg bg-muted/30 border border-border/60">
        <p class="font-arabic font-bold text-lg text-[#d4af37]" dir="rtl">ظِلَالُهُم</p>
        <p class="text-xs text-foreground font-semibold">মূল ظ ل ل = তাদের ছায়াসমূহ</p>
      </div>
      <div class="p-3 rounded-lg bg-muted/30 border border-border/60">
        <p class="font-arabic font-bold text-lg text-[#d4af37]" dir="rtl">الْغُدُوِّ</p>
        <p class="text-xs text-foreground font-semibold">মূল غ د و = সকালের সময়</p>
      </div>
      <div class="p-3 rounded-lg bg-muted/30 border border-border/60">
        <p class="font-arabic font-bold text-lg text-[#d4af37]" dir="rtl">الْآصَالِ</p>
        <p class="text-xs text-foreground font-semibold">মূল أ ص ل = দিনের শেষভাগসমূহ / বিকাল-সন্ধ্যা</p>
      </div>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-secondary/40 border border-primary/20 space-y-3">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানে একটি বিষয় বিশেষভাবে প্রণিধানযোগ্য: <strong>ছায়ার নিজস্ব কোনো ইচ্ছা নেই।</strong> ছায়া নিজের পছন্দ অনুযায়ী চলাচল করতে পারে না। সূর্যের আপেক্ষিক অবস্থান, আলোর কোণ এবং মহাবিশ্বের সৃষ্টিগত ভৌতিক নিয়মের কারণে ছায়ার অবস্থান ও দৈর্ঘ্য স্বয়ংক্রিয়ভাবে পরিবর্তিত হয়।
    </p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      অথচ কুরআন সেই ছায়ার হেলে পড়াকেও সুনির্দিষ্টভাবে <strong>সিজদাহর</strong> সঙ্গে যুক্ত করেছে। এ থেকে দ্ব্যর্থহীনভাবে প্রমাণিত হয় যে, সিজদাহর ধারণা কেবল মানুষের ইচ্ছাকৃত শারীরিক ভঙ্গির মধ্যে সীমাবদ্ধ নয়।
    </p>
    <div class="p-3 rounded-xl bg-card border border-border/80 text-xs sm:text-sm text-muted-foreground font-sans">
      ⚠️ <strong>ব্যাকরণগত সতর্কতা:</strong> <span dir="rtl" class="font-arabic font-semibold">طَوْعًا وَكَرْهًا</span> শব্দ দুটি প্রথমত আকাশমণ্ডলী ও পৃথিবীর সচেতন সত্তাদের সিজদাহর সঙ্গে সম্পর্কিত। তাই এগুলোকে কেবল জড়বস্তুর জন্য নির্দিষ্ট করা যায় না। তবে পরবর্তী অংশে ছায়ার সিজদাহর উল্লেখ সৃষ্টিগত আনুগত্যের তাৎপর্য অনুধাবনে অত্যন্ত শক্তিশালী সূত্র দেয়।
    </div>
  </div>
</div>

<!-- ৩. সৃষ্ট বস্তুর ছায়ার সিজদাহ -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৩</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        সৃষ্ট বস্তুর ছায়ার সিজদাহ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      সূরা আন-নাহল ১৬:৪৮
    </span>
  </div>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-7 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/40 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-1 rounded-full">
        কুরআনের বাণী
      </span>
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md font-semibold">
        সূরা আন-নাহল (১৬), আয়াত ৪৮
      </span>
    </div>

    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose tracking-wide py-2" dir="rtl">
      أَوَلَمْ يَرَوْا إِلَىٰ مَا خَلَقَ اللَّهُ مِن شَيْءٍ يَتَفَيَّأُ ظِلَالُهُ عَنِ الْيَمِينِ وَالشَّمَائِلِ سُجَّدًا لِّلَّهِ وَهُمْ دَاخِرُونَ
    </p>

    <div class="border-t border-border/60 pt-4 space-y-3 font-sans">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/70">
        <p class="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">উচ্চারণ (Transliteration):</p>
        <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold leading-relaxed">
          Awa lam yaraw ilā mā khalaqallāhu min shay'in yatafayya'u ẓilāluhu 'anil-yamīni wash-shamā'ili sujjadan lillāhi wa hum dākhirūn.
        </p>
      </div>

      <div class="p-3.5 rounded-xl bg-card border border-border/70">
        <p class="text-xs font-bold text-primary uppercase tracking-wider mb-1">অনুবাদ:</p>
        <blockquote class="text-sm sm:text-base text-foreground/90 font-serif italic leading-relaxed border-l-2 border-primary pl-3 my-1">
          "তারা কি আল্লাহর সৃষ্ট বস্তুর দিকে লক্ষ্য করে না, যাদের ছায়াগুলো ডানে ও বামে পরিবর্তিত হয়ে আল্লাহর প্রতি সিজদাহরত অবস্থায় থাকে, আর তারা বিনত ও অধীন?"
        </blockquote>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-sans">
    <div class="p-3 rounded-lg bg-card border border-border/70 text-center">
      <span class="font-arabic font-bold text-lg text-[#d4af37] block" dir="rtl">شَيْءٍ</span>
      <span class="text-xs text-muted-foreground">কোনো বস্তু বা সত্তা</span>
    </div>
    <div class="p-3 rounded-lg bg-card border border-border/70 text-center">
      <span class="font-arabic font-bold text-lg text-[#d4af37] block" dir="rtl">يَتَفَيَّأُ</span>
      <span class="text-xs text-muted-foreground">ছায়ার দিক পরিবর্তিত হয়</span>
    </div>
    <div class="p-3 rounded-lg bg-card border border-border/70 text-center">
      <span class="font-arabic font-bold text-lg text-[#d4af37] block" dir="rtl">ظِلَالُهُ</span>
      <span class="text-xs text-muted-foreground">তার ছায়াসমূহ</span>
    </div>
    <div class="p-3 rounded-lg bg-card border border-border/70 text-center">
      <span class="font-arabic font-bold text-lg text-[#d4af37] block" dir="rtl">سُجَّدًا</span>
      <span class="text-xs text-muted-foreground">সিজদাহরত অবস্থায় (হাল)</span>
    </div>
    <div class="p-3 rounded-lg bg-card border border-border/70 text-center col-span-2 sm:col-span-1">
      <span class="font-arabic font-bold text-lg text-[#d4af37] block" dir="rtl">دَاخِرُونَ</span>
      <span class="text-xs text-muted-foreground">অবনত, অধীন ও বিনত</span>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই আয়াতটি গবেষণার জন্য অত্যন্ত তাৎপর্যপূর্ণ। কারণ এখানে আল্লাহর সৃষ্ট বস্তুর ছায়ার অবস্থান পরিবর্তনকে সরাসরি <strong>'সুজ্জাদান' (سُجَّدًا - সিজদাহরত অবস্থা)</strong> হিসেবে আখ্যায়িত করা হয়েছে। ছায়া নিজের খেয়ালখুশিমতো দিক পরিবর্তন করে না; বরং প্রকৃতির নির্ধারিত গাণিতিক নিয়ম অনুসরণ করে। এখানে সিজদাহর একটি সম্পূর্ণ <em>অশারীরিক, সৃষ্টিগত ও মহাজাগতিক প্রকাশ</em> প্রত্যক্ষ করা যায়।
  </p>
</div>

<!-- ৪. সূর্য, চন্দ্র, নক্ষত্র, পর্বত ও বৃক্ষের সিজদাহ -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৪</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        সূর্য, চন্দ্র, নক্ষত্র, পর্বত ও বৃক্ষের সিজদাহ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      সূরা আল-হাজ্জ ২২:১৮
    </span>
  </div>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-7 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/40 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-1 rounded-full">
        কুরআনের বাণী
      </span>
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md font-semibold">
        সূরা আল-হাজ্জ (২২), আয়াত ১৮
      </span>
    </div>

    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose tracking-wide py-2" dir="rtl">
      أَلَمْ تَرَ أَنَّ اللَّهَ يَسْجُدُ لَهُ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ وَالشَّمْسُ وَالْقَمَرُ وَالنُّجُومُ وَالْجِبَالُ وَالشَّجَرُ وَالدَّوَابُّ وَكَثِيرٌ مِّنَ النَّاسِ ۖ وَكَثِيرٌ حَقَّ عَلَيْهِ الْعَذَابُ ۗ وَمَن يُهِنِ اللَّهُ فَمَا لَهُ مِن مُّكْرِمٍ ۚ إِنَّ اللَّهَ يَفْعَلُ مَا يَشَاءُ
    </p>

    <div class="border-t border-border/60 pt-4 space-y-3 font-sans">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/70">
        <p class="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">উচ্চারণ (Transliteration):</p>
        <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold leading-relaxed">
          Alam tara annallāha yasjudu lahu man fis-samāwāti wa man fil-arḍi wash-shamsu wal-qamaru wan-nujūmu wal-jibālu wash-shajaru wad-dawābbu wa kathīrun minan-nāsi, wa kathīrun ḥaqqa 'alayhil-'adhāb, wa man yuhinillāhu famā lahu min mukrim, innallāha yaf'alu mā yashā'.
        </p>
      </div>

      <div class="p-3.5 rounded-xl bg-card border border-border/70">
        <p class="text-xs font-bold text-primary uppercase tracking-wider mb-1">অনুবাদ:</p>
        <blockquote class="text-sm sm:text-base text-foreground/90 font-serif italic leading-relaxed border-l-2 border-primary pl-3 my-1">
          "তুমি কি লক্ষ্য করো না, আল্লাহর প্রতি সিজদাহ করে আকাশমণ্ডলীতে যারা রয়েছে, পৃথিবীতে যারা রয়েছে, সূর্য, চন্দ্র, নক্ষত্রসমূহ, পর্বতমালা, বৃক্ষরাজি, জীবজন্তু এবং মানুষের অনেকেই? আর অনেকের ওপর শাস্তি অবধারিত হয়েছে। আল্লাহ যাকে মর্যাদাহীন করেন, তাকে মর্যাদা দেওয়ার কেউ নেই। নিশ্চয়ই আল্লাহ যা ইচ্ছা করেন তা-ই করেন।"
        </blockquote>
      </div>
    </div>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border/70 space-y-2 font-sans">
    <p class="text-xs font-bold text-muted-foreground uppercase tracking-wider">উল্লেখিত প্রাকৃতিক সত্তাগুলোর তালিকা:</p>
    <div class="flex flex-wrap gap-2 text-sm">
      <span class="px-3 py-1 rounded-md bg-muted/60 text-foreground font-semibold font-arabic">الشَّمْسُ (সূর্য)</span>
      <span class="px-3 py-1 rounded-md bg-muted/60 text-foreground font-semibold font-arabic">الْقَمَرُ (চন্দ্র)</span>
      <span class="px-3 py-1 rounded-md bg-muted/60 text-foreground font-semibold font-arabic">النُّجُومُ (নক্ষত্রসমূহ)</span>
      <span class="px-3 py-1 rounded-md bg-muted/60 text-foreground font-semibold font-arabic">الْجِبَالُ (পর্বতমালা)</span>
      <span class="px-3 py-1 rounded-md bg-muted/60 text-foreground font-semibold font-arabic">الشَّجَرُ (বৃক্ষরাজি)</span>
      <span class="px-3 py-1 rounded-md bg-muted/60 text-foreground font-semibold font-arabic">الدَّوَابُّ (জীবজন্তু)</span>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে সিজদাহকারী হিসেবে সচেতন মানুষের পাশাপাশি সূর্য, চন্দ্র, নক্ষত্র, পর্বত ও বৃক্ষের নাম সুস্পষ্টভাবে এসেছে। একই ক্রিয়াপদ <strong>يَسْجُدُ</strong> (ইয়াসজুদু) এসব জড় ও প্রাকৃতিক সত্তার ক্ষেত্রেও সমভাবে ব্যবহৃত হয়েছে। এদের সিজদাহ মানুষের মতো কোনো শারীরিক অঙ্গভঙ্গি নয়; বরং তাদের সামগ্রিক অস্তিত্ব ও আচরণ সৃষ্টিগত প্রাকৃতিক নিয়মের কাছে পূর্ণভাবে সমর্পিত।
  </p>

  <!-- ২২:১৮ আয়াতের শেষাংশের তাত্ত্বিক বিশ্লেষণ -->
  <div class="p-5 rounded-2xl bg-muted/30 border border-primary/20 space-y-3 font-sans">
    <h3 class="text-base sm:text-lg font-bold text-primary">
      ২২:১৮ আয়াতের শেষাংশের তাত্ত্বিক বিশ্লেষণ
    </h3>
    <p class="text-xl font-arabic font-bold text-[#d4af37]" dir="rtl">
      وَمَن يُهِنِ اللَّهُ فَمَا لَهُ مِن مُّكْرِمٍ
    </p>
    <p class="text-xs text-muted-foreground italic">উচ্চারণ: Wa man yuhinillāhu famā lahu min mukrim.</p>
    <ul class="list-disc pl-5 space-y-1 text-sm text-foreground/90">
      <li><strong>يُهِنِ</strong> (ইউহিনি), মূল ه و ن = তুচ্ছ, হীন বা মর্যাদাহীন করেন।</li>
      <li><strong>مُّكْرِمٍ</strong> (মুকরিম), মূল ك ر م = মর্যাদা প্রদানকারী (أَكْرَمَ ক্রিয়ার ইসমে ফায়েল)।</li>
    </ul>
    <div class="p-3 rounded-lg bg-card border border-border/80">
      <p class="text-sm font-semibold text-foreground">
        প্রস্তাবিত অনুবাদ: <strong>"আর আল্লাহ যাকে মর্যাদাহীন করেন, তাকে মর্যাদা দেওয়ার কেউ নেই।"</strong>
      </p>
      <p class="text-xs text-muted-foreground mt-1">
        এখানে শুধু তাৎক্ষণিক সামাজিক অপমান বোঝানো হচ্ছে এমন নয়; বরং সত্যকে প্রত্যাখ্যান করে ঐশী আনুগত্য থেকে বিচ্যুত হওয়ার ফলে সার্বিক মর্যাদা হ্রাস, লাঞ্ছনা ও আত্মিক ধ্বংসের বিষয়টিও অন্তর্ভুক্ত।
      </p>
    </div>
  </div>
</div>

<!-- ৫. তৃণলতা ও বৃক্ষের সিজদাহ -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৫</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        তৃণলতা ও বৃক্ষের সিজদাহ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      সূরা আর-রাহমান ৫৫:৬
    </span>
  </div>

  <div class="p-5 sm:p-7 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/40 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-1 rounded-full">
        কুরআনের বাণী
      </span>
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md font-semibold">
        সূরা আর-রাহমান (৫৫), আয়াত ৬
      </span>
    </div>

    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose tracking-wide py-2" dir="rtl">
      وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ
    </p>

    <div class="border-t border-border/60 pt-4 space-y-3 font-sans">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/70">
        <p class="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">উচ্চারণ (Transliteration):</p>
        <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold leading-relaxed">
          Wan-najmu wash-shajaru yasjudān.
        </p>
      </div>

      <div class="p-3.5 rounded-xl bg-card border border-border/70">
        <p class="text-xs font-bold text-primary uppercase tracking-wider mb-1">অনুবাদ:</p>
        <blockquote class="text-sm sm:text-base text-foreground/90 font-serif italic leading-relaxed border-l-2 border-primary pl-3 my-1">
          "তৃণলতা ও বৃক্ষ সিজদাহ করে।"
        </blockquote>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে দুটি গুরুত্বপূর্ণ সত্তা উল্লেখিত হয়েছে:
  </p>

  <ul class="list-disc pl-6 space-y-2 text-base sm:text-lg text-foreground/90">
    <li><strong>النَّجْمُ</strong> (আন-নাজম) = এই আয়াতে কাণ্ডবিহীন তৃণজাতীয় উদ্ভিদ বা লতাপাতা অর্থে ব্যাখ্যা করা হয়; শব্দটির অন্য পরিচিত অর্থ নক্ষত্র।</li>
    <li><strong>الشَّجَرُ</strong> (আশ-শাজার) = কাণ্ডযুক্ত বৃক্ষ।</li>
    <li><strong>يَسْجُدَانِ</strong> (ইয়াসজুদানি) = দ্বিবচন ক্রিয়া (Muthanna), অর্থাৎ তারা উভয়ে সার্বক্ষণিক সিজদাহরত থাকে।</li>
  </ul>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    উদ্ভিদ নিজের খেয়ালখুশি অনুযায়ী সূর্যালোক গ্রহণ, সালোকসংশ্লেষণ কিংবা বৃদ্ধির প্রাকৃতিক ধারা পরিবর্তন করতে পারে না। তার অঙ্কুরোদগম, বিকাশ ও জীবনপ্রক্রিয়া সুনির্দিষ্ট প্রাকৃতিক বিধানের মধ্যেই আবর্তিত হয়। এটাই উদ্ভিদের সৃষ্টিগত সিজদাহ।
  </p>
</div>

<!-- ৬. আকাশমণ্ডলী ও পৃথিবীর স্বেচ্ছায় অথবা অনিচ্ছায় আনুগত্য -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৬</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        আকাশমণ্ডলী ও পৃথিবীর স্বেচ্ছায় অথবা অনিচ্ছায় আনুগত্য
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      সূরা ফুসসিলাত ৪১:১১
    </span>
  </div>

  <div class="p-5 sm:p-7 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/40 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-1 rounded-full">
        কুরআনের বাণী
      </span>
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md font-semibold">
        সূরা ফুসসিলাত (৪১), আয়াত ১১
      </span>
    </div>

    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose tracking-wide py-2" dir="rtl">
      ثُمَّ اسْتَوَىٰ إِلَى السَّمَاءِ وَهِيَ دُخَانٌ فَقَالَ لَهَا وَلِلْأَرْضِ ائْتِيَا طَوْعًا أَوْ كَرْهًا قَالَتَا أَتَيْنَا طَائِعِينَ
    </p>

    <div class="border-t border-border/60 pt-4 space-y-3 font-sans">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/70">
        <p class="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">উচ্চারণ (Transliteration):</p>
        <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold leading-relaxed">
          Thummas-tawā ilas-samā'i wa hiya dukhānun fa-qāla lahā wa lil-arḍi'tiyā ṭaw'an aw karhan, qālatā ataynā ṭā'i'īn.
        </p>
      </div>

      <div class="p-3.5 rounded-xl bg-card border border-border/70">
        <p class="text-xs font-bold text-primary uppercase tracking-wider mb-1">অনুবাদ:</p>
        <blockquote class="text-sm sm:text-base text-foreground/90 font-serif italic leading-relaxed border-l-2 border-primary pl-3 my-1">
          "অতঃপর তিনি আকাশের দিকে মনোনিবেশ করলেন, যখন তা ধোঁয়াটে অবস্থায় ছিল। তারপর আকাশ ও পৃথিবীকে বললেন, তোমরা উভয়ে স্বেচ্ছায় অথবা অনিচ্ছায় চলে এসো। তারা উভয়ে বলল, আমরা অনুগত অবস্থায় চলে এলাম।"
        </blockquote>
      </div>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/30 border border-border/80 space-y-3">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানে <strong>طَوْعًا</strong> (স্বেচ্ছায়) এবং <strong>كَرْهًا</strong> (অনিচ্ছায়) শব্দ দুটি আবার ফিরে এসেছে। কিন্তু এখানে সরাসরি সম্বোধন করা হয়েছে আকাশ ও পৃথিবীকে। তাদের সম্মিলিত জবাব ছিল:
    </p>
    <div class="p-3 rounded-xl bg-card border border-[#d4af37]/40 text-center">
      <span class="text-2xl font-arabic font-bold text-[#d4af37]" dir="rtl">أَتَيْنَا طَائِعِينَ</span>
      <p class="text-xs sm:text-sm text-foreground/90 font-sans mt-1">
        উচ্চারণ: <em>আতাইনা ত্বা-ই'ঈন</em> — অর্থাৎ, <strong>"আমরা সানন্দে অনুগত অবস্থায় চলে এলাম।"</strong>
      </p>
    </div>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      জড় মহাবিশ্বের মানুষের মতো জৈবিক বা মানসিক ইচ্ছা থাকার কল্পনা করার প্রয়োজন নেই; বরং এটি হলো সৃষ্টির অমোঘ নিয়মতান্ত্রিক অধীনতা প্রকাশের এক অনন্য আলঙ্কারিক ও গভীর বাস্তব ভাষ্য। এখানে ১৩:১৫ ও ৪১:১১ আয়াতের মধ্যে চমৎকার বিষয়গত সামঞ্জস্য সুস্পষ্ট।
    </p>
  </div>
</div>

<!-- ৭. জড়বস্তুর সিজদাহর প্রকৃত তাৎপর্য -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৭</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        জড়বস্তুর সিজদাহর প্রকৃত তাৎপর্য
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      যৌক্তিক ও সৃষ্টিতাত্ত্বিক বিশ্লেষণ
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে একটি মৌলিক যৌক্তিক প্রশ্ন রয়েছে: জড়বস্তুর নিজস্ব স্বাধীন ইচ্ছা, পছন্দ-অপছন্দ কিংবা স্বাধীন সিদ্ধান্ত গ্রহণের ক্ষমতা আছে—এমন কোনো বৈজ্ঞানিক বা বাস্তব প্রমাণ আমাদের সামনে নেই।
  </p>

  <ul class="list-disc pl-6 space-y-2 text-base sm:text-lg text-foreground/90">
    <li>সূর্য নিজের খেয়ালে পূর্ব দিকে উদিত হয় না।</li>
    <li>চন্দ্র নিজের ইচ্ছায় তার মহাকর্ষীয় কক্ষপথ নির্ধারণ করে না।</li>
    <li>ছায়া নিজের স্বাধীন সিদ্ধান্তে স্থান পরিবর্তন করতে পারে না।</li>
    <li>পর্বত কিংবা শিলাখণ্ডও নিজের মর্জিমাফিক সৃষ্টিগত বৈশিষ্ট্য বদলায় না।</li>
  </ul>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তাদের অস্তিত্ব, গতিবিধি ও রাসায়নিক বিক্রিয়া সবই আল্লাহর সুনির্দিষ্ট প্রাকৃতিক বিধানের সম্পূর্ণ অধীন। এই বাস্তবতার সঙ্গে কুরআনের বক্তব্যের সামঞ্জস্য বিধানে একটি অত্যন্ত জোরালো সিদ্ধান্ত পাওয়া যায়:
  </p>

  <div class="p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/20 via-card to-card border-l-4 border-[#d4af37] shadow-sm">
    <p class="text-lg sm:text-xl font-bold text-foreground font-sans leading-relaxed">
      🎯 জড়বস্তুর সিজদাহ হলো—আল্লাহর নির্ধারিত সৃষ্টিগত নিয়মের অধীন থেকে অবিচলভাবে সেই নিয়ম অনুসারে পরিচালিত হওয়া।
    </p>
    <p class="text-sm text-muted-foreground font-sans mt-2">
      এখানে জড়বস্তুর কোনো ব্যক্তিগত শারীরিক অঙ্গভঙ্গি বা মানুষের মতো কপাল মাটিতে রাখা কল্পনা করার কোনো অবকাশ নেই।
    </p>
  </div>
</div>

<!-- ৮. মানুষের সিজদাহ: অন্তরের আনুগত্য ও শারীরিক প্রকাশ -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৮</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        মানুষের সিজদাহ: অন্তরের আনুগত্য ও শারীরিক প্রকাশ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      দেহ ও আত্মার মিথস্ক্রিয়া
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এবার আমাদের মূল গবেষণার কেন্দ্রে আসা যাক: মানুষের ক্ষেত্রেও কি সিজদাহর প্রকৃত তাৎপর্য শুধুই কপাল মাটিতে ঠেকানো, নাকি আল্লাহর নির্ধারিত জীবনবিধানের প্রতি পূর্ণ আনুগত্য প্রতিষ্ঠা করা?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের সৃষ্টিতত্ত্ব বিচার করলে দুটি অপরিহার্য দিক সামনে আসে:
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
    <div class="p-5 rounded-2xl bg-card border border-border/80 space-y-2">
      <div class="flex items-center gap-2 text-primary font-bold text-base">
        <span class="size-2 rounded-full bg-primary"></span>
        ১. চিন্তাশীল ও স্বাধীন সত্তা
      </div>
      <p class="text-sm text-foreground/90 leading-relaxed">
        মানুষ সচেতন সিদ্ধান্ত গ্রহণে সক্ষম। তার চিন্তা, ইচ্ছা, উপলব্ধি ও কর্ম রয়েছে। সে আল্লাহর নির্দেশনা জেনে-বুঝে সানন্দে গ্রহণ করতে পারে, আবার অহংকারবশত প্রত্যাখ্যানও করতে পারে।
      </p>
    </div>
    <div class="p-5 rounded-2xl bg-card border border-[#d4af37]/40 space-y-2">
      <div class="flex items-center gap-2 text-[#d4af37] font-bold text-base">
        <span class="size-2 rounded-full bg-[#d4af37]"></span>
        ২. দেহধারী বাস্তব সত্তা
      </div>
      <p class="text-sm text-foreground/90 leading-relaxed">
        মানুষ কেবল বায়বীয় চিন্তা নয়; সে একটি জৈবিক দেহধারী প্রাণী। ফলে তার অন্তরের বিশ্বাস, গভীর বিনয়, ভালোবাসা ও আত্মসমর্পণ স্বতঃস্ফূর্তভাবে দেহের আচরণের মাধ্যমেও রূপ লাভ করে।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সুতরাং মানুষের ক্ষেত্রে সিজদাহর দুটি পরস্পরসম্পর্কিত ও পরিপূরক দিক রয়েছে:
  </p>

  <!-- ক. আধ্যাত্মিক সিজদাহ -->
  <div class="p-5 sm:p-6 rounded-2xl bg-secondary/40 border border-primary/20 space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-primary">
      ক. আধ্যাত্মিক সিজদাহ (Spiritual Sajdah)
    </h3>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      আল্লাহর বিধান, আদেশ ও নিষেধকে প্রশ্নাতীতভাবে মেনে নেওয়া, নিজের প্রবৃত্তি ও অহমকে তাঁর নির্দেশনার অধীন করা এবং সামগ্রিক জীবনে তাঁর সার্বভৌমত্ব প্রতিষ্ঠা করাই হলো আধ্যাত্মিক সিজদাহর মূল নির্যাস।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-border/80 text-sm text-muted-foreground font-sans">
      💡 <strong>একটি অপরিহার্য সতর্কতা:</strong> আল্লাহর প্রকৃত ঐশী নির্দেশনা এবং মানুষের তৈরি মনগড়া ব্যাখ্যা এক বিষয় নয়। আনুগত্যের অবিচল কেন্দ্র হতে হবে স্বয়ং আল্লাহর কিতাব। মুখে আনুগত্যের বুলি আওড়ে বাস্তব জীবনে আল্লাহর নীতি অমান্য করলে কোনো প্রকৃত সিজদাহ প্রতিষ্ঠিত হয় না।
    </div>
  </div>

  <!-- খ. শারীরিক সিজদাহ -->
  <div class="p-5 sm:p-6 rounded-2xl bg-secondary/40 border border-[#d4af37]/30 space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-[#d4af37]">
      খ. শারীরিক সিজদাহ (Physical Sajdah)
    </h3>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      মানুষের অন্তরের গভীর আকুলতা দেহের মাধ্যমে মূর্ত হয়ে ওঠে। কেউ বিনম্র হতে মাথা নত করে, কেউ পরম আনুগত্যে অবনত হয়, আবার কেউ নিজের চূড়ান্ত অসহায়ত্ব ও অহংকারহীনতা প্রকাশ করতে পরম সত্তার সামনে ধূলিমলিন মাটিতে কপাল রাখে।
    </p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      অতএব, মহান স্রষ্টার প্রতি অন্তরের বিনতি ও আত্মসমর্পণের পরাকাষ্ঠা হিসেবে মাথা মাটিতে ঠেকানো একটি অত্যন্ত সুন্দর ও স্বাভাবিক শারীরিক প্রকাশ। এখানে শারীরিক সিজদাহকে অস্বীকার করার কোনো যুক্তিসঙ্গত প্রয়োজন নেই।
    </p>
  </div>

  <!-- Highlight Callout Box -->
  <div class="p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-card to-card border-l-4 border-primary shadow-sm">
    <p class="text-lg sm:text-xl font-bold text-foreground font-sans leading-relaxed">
      ⚖️ মৌলিক মাপকাঠি:
    </p>
    <blockquote class="text-base sm:text-lg font-serif italic text-foreground/90 mt-2">
      "কপাল মাটিতে ঠেকানো আধ্যাত্মিক আনুগত্যের একটি প্রতীকী প্রকাশ হতে পারে, কিন্তু শুধু কপাল মাটিতে ঠেকালেই আল্লাহর বিধানের প্রতি মানুষের পূর্ণ আনুগত্য প্রতিষ্ঠিত হয় না।"
    </blockquote>
    <p class="text-xs sm:text-sm text-muted-foreground font-sans mt-2">
      শারীরিক সিজদাহ এবং আধ্যাত্মিক সিজদাহ পরস্পরের প্রতিদ্বন্দ্বী নয়; তবে একটিকে কখনো অন্যটির বিকল্প বানানো যায় না।
    </p>
  </div>
</div>

<!-- ৯. সিজদাহ ও প্রকৃত আনুগত্যের সম্পর্ক -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৯</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        সিজদাহ ও প্রকৃত আনুগত্যের সম্পর্ক
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      কুরআনিক দৃষ্টান্ত
    </span>
  </div>

  <!-- Ayat 1: 84:21 -->
  <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3 font-sans">
    <span class="text-xs font-bold text-muted-foreground uppercase tracking-wider">দৃষ্টান্ত ১: সূরা আল-ইনশিকাক ৮৪:২১</span>
    <p class="text-xl sm:text-2xl font-arabic font-bold text-[#d4af37]" dir="rtl">
      وَإِذَا قُرِئَ عَلَيْهِمُ الْقُرْآنُ لَا يَسْجُدُونَ
    </p>
    <p class="text-xs text-muted-foreground italic">উচ্চারণ: Wa idhā quri'a 'alayhimul-qur'ānu lā yasjudūn.</p>
    <blockquote class="text-sm sm:text-base font-serif italic text-foreground/90 border-l-2 border-primary pl-3">
      "আর যখন তাদের সামনে কুরআন পাঠ করা হয়, তখন তারা সিজদাহ করে না।"
    </blockquote>
    <p class="text-xs sm:text-sm text-foreground/80 leading-relaxed">
      এখানে কুরআন পাঠ শুনে সিজদাহ না করার ঠিক পরবর্তী আয়াতেই অবিশ্বাসের প্রসঙ্গ এসেছে। এর অর্থ হলো—কুরআনের সত্যবার্তা শুনে বিনম্রভাবে তা মেনে না নেওয়া এবং ঔদ্ধত্য দেখানোই হলো সিজদাহ না করা।
    </p>
  </div>

  <!-- Ayat 2: 2:34 -->
  <div class="p-5 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-3 font-sans">
    <span class="text-xs font-bold text-[#d4af37] uppercase tracking-wider">দৃষ্টান্ত ২: সূরা আল-বাকারা ২:৩৪ (আদম ও ইবলিসের ঘটনা)</span>
    <p class="text-xl sm:text-2xl font-arabic font-bold text-[#d4af37]" dir="rtl">
      وَإِذْ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ أَبَىٰ وَاسْتَكْبَرَ
    </p>
    <p class="text-xs text-muted-foreground italic">উচ্চারণ: Wa idh qulna lil-malā'ikatisjudū li-Ādama fasajadū illā Iblīsa abā wastakbara.</p>
    <blockquote class="text-sm sm:text-base font-serif italic text-foreground/90 border-l-2 border-[#d4af37] pl-3">
      "আর যখন আমরা মালাকিয় ব্যবস্থাকে বলেছিলাম, আদমের প্রতি সিজদাহ করো, তখন তারা সিজদাহ করেছিল; ইবলিস ছাড়া। সে অস্বীকার করেছিল এবং অহংকার করেছিল।"
    </blockquote>
    <p class="text-xs sm:text-sm text-foreground/80 leading-relaxed">
      এখানে সিজদাহর ঠিক বিপরীত মেরুতে এসেছে <strong>أَبَىٰ وَاسْتَكْبَرَ (অস্বীকার করল ও অহংকার প্রকাশ করল)</strong>। সুতরাং সিজদাহর মৌলিক অর্থ কেবল মাথা নোয়ানো নয়; বরং অহংকার চূর্ণ করে স্রষ্টার বিধানের কাছে মাথা অবনত করা।
    </p>
  </div>
</div>

<!-- ১০. জড়বস্তু ও মানুষের সিজদাহ: পার্থক্য ও সম্পর্ক (তুলনামূলক টেবিল) -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১০</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        জড়বস্তু ও মানুষের সিজদাহ: পার্থক্য ও সম্পর্ক
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      তুলনামূলক ম্যাট্রিক্স
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনে আলোচিত জড়বস্তু ও সচেতন মানুষের সিজদাহর মৌলিক পার্থক্য নিচের তুলনামূলক টেবিলটিতে সংক্ষেপে উপস্থাপন করা হলো:
  </p>

  <!-- Responsive Comparison Table -->
  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/40 shadow-xs font-sans bg-card">
    <table class="w-full text-left text-sm border-collapse">
      <thead>
        <tr class="bg-muted/80 text-foreground border-b border-border">
          <th class="p-4 font-bold text-xs sm:text-sm uppercase tracking-wider w-[22%]">তুলনার বিষয়</th>
          <th class="p-4 font-bold text-xs sm:text-sm uppercase tracking-wider w-[39%] text-primary">জড়বস্তুর সিজদাহ (Cosmic Sajdah)</th>
          <th class="p-4 font-bold text-xs sm:text-sm uppercase tracking-wider w-[39%] text-[#d4af37]">মানুষের সিজদাহ (Human Sajdah)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-4 font-semibold text-foreground">১. নিজস্ব সিদ্ধান্ত ও ইচ্ছা</td>
          <td class="p-4 text-foreground/90 leading-relaxed">মানুষের মতো স্বাধীন সিদ্ধান্ত গ্রহণের কোনো প্রমাণ নেই; সম্পূর্ণ সৃষ্টিগত ব্যবস্থার অনুগত।</td>
          <td class="p-4 text-foreground/90 leading-relaxed">সচেতন চিন্তা ও স্বাধীন সিদ্ধান্ত গ্রহণের পূর্ণ ক্ষমতা রয়েছে; গ্রহণ বা বর্জনের স্বাধীনতা বিদ্যমান।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-4 font-semibold text-foreground">২. সিজদাহর প্রকাশভঙ্গি</td>
          <td class="p-4 text-foreground/90 leading-relaxed">স্রষ্টার নির্ধারিত প্রাকৃতিক বা ভৌতিক নিয়মের (Cosmic Laws) পূর্ণ অধীনতা।</td>
          <td class="p-4 text-foreground/90 leading-relaxed">অন্তরের বিনম্র আনুগত্য, অহমিকা বিসর্জন এবং বাস্তব কর্মে ঐশী বিধানের অনুসরণ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-4 font-semibold text-foreground">৩. শারীরিক প্রকাশ</td>
          <td class="p-4 text-foreground/90 leading-relaxed">মানুষের মতো অঙ্গ বাঁকিয়ে কপাল মাটিতে রাখার কোনো অবকাশ নেই।</td>
          <td class="p-4 text-foreground/90 leading-relaxed">অন্তরের চূড়ান্ত বিনতি ও আত্মসমর্পণের প্রতীক হিসেবে মাথা মাটিতে ঠেকানো সম্ভব ও স্বাভাবিক।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-4 font-semibold text-foreground">৪. নিয়মের সাথে সম্পর্ক</td>
          <td class="p-4 text-foreground/90 leading-relaxed">সৃষ্টির শুরু থেকেই অবধারিত নিয়মে বাধ্য হয়ে অবিচলভাবে পরিচালিত হওয়া।</td>
          <td class="p-4 text-foreground/90 leading-relaxed">ঐশী নির্দেশনা স্বেচ্ছায় ও সচেতনভাবে বোঝার এবং ব্যক্তি ও সমাজজীবনে তা বাস্তবায়নের আমানত।</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    জড়বস্তু তাদের সৃষ্টিগত নিয়মের বাইরে যেতে পারে না। কিন্তু মানুষ তার স্বাধীন চিন্তা ও কর্মের মাধ্যমে আল্লাহর নির্দেশনা গ্রহণ অথবা প্রত্যাখ্যান করতে পারে। এই কারণে মানুষের ক্ষেত্রে সিজদাহর আধ্যাত্মিক ও প্রায়োগিক তাৎপর্য অপরিসীম। মানুষের কপাল মাটিতে ঠেকানো তার অন্তরের আত্মসমর্পণের সুন্দর বহিঃপ্রকাশ হতে পারে; কিন্তু সেই সিজদাহর চূড়ান্ত সাফল্য নির্ভর করে সেই আত্মসমর্পণ বাস্তব জীবনে কার্যকর হচ্ছে কি না তার ওপর।
  </p>
</div>

<!-- ১১. গবেষণালব্ধ সিদ্ধান্ত -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১১</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        গবেষণালব্ধ সিদ্ধান্ত
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      সারসংক্ষেপ
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনের সংশ্লিষ্ট আয়াতসমূহের সামগ্রিক ও তুলনামূলক পাঠ থেকে নিচের পাঁচটি চূড়ান্ত সিদ্ধান্তে উপনীত হওয়া যায়:
  </p>

  <div class="space-y-3 font-sans">
    <div class="p-4 rounded-xl bg-card border border-border/70 flex items-start gap-3">
      <span class="inline-flex items-center justify-center size-7 rounded-full bg-primary/20 text-primary font-bold text-sm shrink-0 mt-0.5">১</span>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        <strong>সিজদাহর ধারণা নিছক মানুষের শারীরিক ভঙ্গিতে সীমাবদ্ধ নয়:</strong> কুরআন সূর্য, চন্দ্র, নক্ষত্র, পর্বত, বৃক্ষ ও ছায়ার ক্ষেত্রেও অভিন্ন শব্দ ব্যবহার করেছে।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-card border border-border/70 flex items-start gap-3">
      <span class="inline-flex items-center justify-center size-7 rounded-full bg-primary/20 text-primary font-bold text-sm shrink-0 mt-0.5">২</span>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        <strong>জড়বস্তুর সিজদাহ হলো মহাজাগতিক বিধানের অধীনতা:</strong> তাদের ক্ষেত্রে সিজদাহ হলো আল্লাহর নির্ধারিত সৃষ্টিগত নিয়মে অবিকলভাবে পরিচালিত হওয়া।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-card border border-border/70 flex items-start gap-3">
      <span class="inline-flex items-center justify-center size-7 rounded-full bg-primary/20 text-primary font-bold text-sm shrink-0 mt-0.5">৩</span>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        <strong>মানুষের সিজদাহর মূল নির্যাস হলো অন্তরের বিনতি ও আত্মসমর্পণ:</strong> নিজের ইচ্ছা ও অহংকে আল্লাহর কিতাব ও নির্দেশনার সামনে অবনত করাই মূল বিষয়।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-card border border-border/70 flex items-start gap-3">
      <span class="inline-flex items-center justify-center size-7 rounded-full bg-primary/20 text-primary font-bold text-sm shrink-0 mt-0.5">৪</span>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        <strong>শারীরিক সিজদাহ অন্তরের আনুগত্যের স্বাভাবিক বহিঃপ্রকাশ:</strong> মানুষ দেহধারী হওয়ায় মাথা মাটিতে ঠেকানো তার গভীর আত্মসমর্পণের একটি রূপক ও আন্তরিক প্রকাশ।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-card border border-border/70 flex items-start gap-3">
      <span class="inline-flex items-center justify-center size-7 rounded-full bg-primary/20 text-primary font-bold text-sm shrink-0 mt-0.5">৫</span>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        <strong>বাহ্যিক রূপ ও আত্মিক রূপ পরস্পরের প্রতিদ্বন্দ্বী নয়:</strong> তবে কেবল মাথা মাটিতে ঠেকিয়ে দিয়ে বাস্তব জীবনে আল্লাহর বিধান লঙ্ঘন করলে প্রকৃত সিজদাহ অর্জিত হয় না।
      </p>
    </div>
  </div>

  <!-- Primary Thesis Callout -->
  <div class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-[#d4af37]/20 via-primary/10 to-transparent border-2 border-[#d4af37] shadow-sm space-y-3">
    <p class="text-xl sm:text-2xl font-bold font-sans text-foreground leading-snug">
      👑 মূল সিদ্ধান্ত:
    </p>
    <p class="text-base sm:text-lg font-serif italic text-foreground/90 leading-relaxed">
      "মানুষের প্রকৃত সিজদাহ হলো আল্লাহর নির্দেশনা ও বিধানের প্রতি অন্তরের পূর্ণ আত্মসমর্পণ এবং বাস্তব জীবনে তার অনুকরণ ও অনুসরণ। আর মাথা মাটিতে ঠেকানো হলো সেই অন্তর্নিহিত আত্মসমর্পণের একটি আন্তরিক শারীরিক প্রকাশ।"
    </p>
    <p class="text-xs sm:text-sm font-sans text-muted-foreground">
      একজন মানুষ কপাল মাটিতে ঠেকিয়েও প্রাত্যহিক জীবনে আল্লাহর নির্দেশনা অমান্য করতে পারে। আবার কেউ বাহ্যিক লৌকিকতার চেয়ে অন্তরে ও আচরণে আল্লাহর নির্দেশনার পূর্ণ অনুগত হতে পারে। তাই সিজদাহর মূল্যায়নে কেবল দেহের ভঙ্গি নয়—অন্তরের অবস্থা ও বাস্তব কর্মই হলো আসল মানদণ্ড।
    </p>
  </div>
</div>

<!-- উপসংহার -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">✦</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">উপসংহার</h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    নিখিল সৃষ্টির প্রতিটি অণুপরমাণু আল্লাহর নির্ধারিত বিধানের অনুগত। সূর্য তার সুনির্দিষ্ট নিয়মে ছুটে চলে, চন্দ্র তার কক্ষপথে আবর্তিত হয়, বৃক্ষ তার সৃষ্টিগত নিয়মে অঙ্কুরিত হয়ে ছায়া দেয়, আর ছায়াও সূর্যের বিপরীতে বিনম্রভাবে ঢলে পড়ে। কুরআন সৃষ্টির এই অমোঘ অবস্থাকেই ‘সিজদাহ’ বলে অভিহিত করেছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সৃষ্টির মধ্যে মানুষের অনন্য মর্যাদা হলো—সে চিন্তা করতে পারে, বিবেক দিয়ে সত্য উপলব্ধি করতে পারে এবং সচেতনভাবে স্রষ্টার বিধান গ্রহণ করার সিদ্ধান্ত নিতে পারে। তাই মানুষের সিজদাহ কেবল কপাল মাটিতে ঠেকানোর মতো সীমাবদ্ধ কোনো বিষয় হতে পারে না। এর অতল তাৎপর্য হলো আল্লাহর প্রতি অন্তরের অকপট আত্মসমর্পণ এবং তাঁর বিধান অনুসারে নিজের চরিত্র ও সমাজ বিনির্মাণ করা।
  </p>

  <div class="p-5 rounded-2xl bg-card border border-primary/30 text-center font-sans">
    <p class="text-base sm:text-lg font-bold text-foreground">
      কপাল মাটিতে ঠেকানো সেই গভীর আত্মসমর্পণের একটি আন্তরিক শারীরিক ভাষা;<br class="hidden sm:inline">
      আর আল্লাহর বিধান মেনে জীবন পরিচালনা করা তার বাস্তব ও কার্যকর প্রকাশ।
    </p>
    <p class="text-xs text-muted-foreground mt-2">
      এই আত্মিক ও প্রায়োগিক ঐক্যের মাধ্যমেই মানুষের সিজদাহ তার পূর্ণতায় পৌঁছায়।
    </p>
  </div>
</div>

<!-- পদ্ধতির সতর্কতা -->
<div class="p-5 rounded-2xl bg-muted/40 border border-border/80 space-y-2 font-sans text-xs sm:text-sm text-muted-foreground">
  <p class="font-bold text-foreground uppercase tracking-wider text-xs">
    🛡️ গবেষণার পদ্ধতিগত সতর্কতা:
  </p>
  <p class="leading-relaxed">
    এখানে <span dir="rtl" class="font-arabic font-semibold text-foreground">س ج د</span> ধাতুর প্রতিটি কুরআনিক প্রয়োগের একমাত্র অর্থ হিসেবে কেবল আনুগত্যকে নির্দিষ্ট করা হয়নি। বরং বিভিন্ন আয়াতের আলো ও ছায়ায় সিজদাহর শারীরিক ও অশারীরিক প্রকাশের অবিচ্ছেদ্য সম্পর্ক অনুধাবন করার প্রয়াস নেওয়া হয়েছে। মানুষের শারীরিক সিজদাহর নির্দিষ্ট নিয়ম ও সময় সম্পর্কে অনুসন্ধানে সংশ্লিষ্ট অন্যান্য আয়াতের বিস্তারিত পর্যালোচনা অপরিহার্য। কুরআনের ৪:৮২-এর অভ্যন্তরীণ অভ্রান্ত সামঞ্জস্যের নীতিই এই অনুসন্ধানের মূল মানদণ্ড।
  </p>
</div>

</div>`;

async function main() {
  console.log("🚀 Starting article publication process...");

  // 1. Generate Article OG Image
  const outputDir = path.resolve("public/og/articles");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outImagePath = path.join(outputDir, `${SLUG}.png`);
  console.log("🎨 Generating Article OG Image at:", outImagePath);

  const svg = generateArticleOgSvg({
    title: TITLE_BN,
    excerpt: EXCERPT_BN,
    categoryName: "কুরআনিক • গবেষণা",
    authorName: AUTHOR.name_bn,
    domain: "quraan.bd"
  });

  await sharp(Buffer.from(svg))
    .png({ quality: 95, compressionLevel: 8 })
    .toFile(outImagePath);

  console.log("✅ Generated public/og/articles/" + SLUG + ".png");

  // Sync to .output/public/og/articles/ if exists
  const distOutputDir = path.resolve(".output/public/og/articles");
  if (fs.existsSync(distOutputDir)) {
    fs.copyFileSync(outImagePath, path.join(distOutputDir, `${SLUG}.png`));
    console.log("✅ Synced to .output/public/og/articles/" + SLUG + ".png");
  }

  // 2. Prepend to STATIC_ARTICLES_META
  const metaItem = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: `/og/articles/${SLUG}.png`,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR.id,
    author: AUTHOR,
    category_id: QURANIC_CATEGORY.id,
    category: QURANIC_CATEGORY,
    categories: CATEGORIES,
    category_ids: CATEGORIES.map(c => c.id),
    tags: TAGS,
    views_count: 0,
    reading_time_minutes: 8,
    featured: false
  };

  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  let metaContent = fs.readFileSync(metaPath, "utf-8");
  const metaInsertIndex = metaContent.indexOf("export const STATIC_ARTICLES_META = [\n");
  if (metaInsertIndex === -1) {
    throw new Error("Could not find insertion marker in staticArticlesMeta.ts");
  }

  const metaPrefix = metaContent.slice(0, metaInsertIndex + "export const STATIC_ARTICLES_META = [\n".length);
  const metaRest = metaContent.slice(metaInsertIndex + "export const STATIC_ARTICLES_META = [\n".length);
  const formattedMeta = JSON.stringify(metaItem, null, 2) + ",\n";
  fs.writeFileSync(metaPath, metaPrefix + formattedMeta + metaRest, "utf-8");
  console.log("✅ Prepended to src/lib/staticArticlesMeta.ts");

  // 3. Prepend to STATIC_ARTICLES (Data)
  const dataItem = {
    ...metaItem,
    content_bn: CONTENT_BN,
    content_en: null
  };

  const dataPath = path.resolve("src/lib/staticArticlesData.ts");
  let dataContent = fs.readFileSync(dataPath, "utf-8");
  const dataInsertIndex = dataContent.indexOf("export const STATIC_ARTICLES = [\n");
  if (dataInsertIndex === -1) {
    throw new Error("Could not find insertion marker in staticArticlesData.ts");
  }

  const dataPrefix = dataContent.slice(0, dataInsertIndex + "export const STATIC_ARTICLES = [\n".length);
  const dataRest = dataContent.slice(dataInsertIndex + "export const STATIC_ARTICLES = [\n".length);
  const formattedData = JSON.stringify(dataItem, null, 2) + ",\n";
  fs.writeFileSync(dataPath, dataPrefix + formattedData + dataRest, "utf-8");
  console.log("✅ Prepended to src/lib/staticArticlesData.ts");

  // 4. Prepend to ALL_ARTICLES_NAV
  const newNavItem = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    published_at: PUBLISHED_AT,
    reading_time_minutes: 8,
    author_id: AUTHOR.id,
    author_name_bn: AUTHOR.name_bn,
    category_id: QURANIC_CATEGORY.id,
    category_name_bn: QURANIC_CATEGORY.name_bn,
    category_slug: QURANIC_CATEGORY.slug,
    categories: CATEGORIES.map(c => ({
      id: c.id,
      name_bn: c.name_bn,
      name_en: c.name_en,
      slug: c.slug
    })),
    tags: TAGS
  };

  const navPath = path.resolve("src/lib/allArticlesNav.ts");
  if (fs.existsSync(navPath)) {
    let navContent = fs.readFileSync(navPath, "utf-8");
    const navInsertIndex = navContent.indexOf("export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n");
    if (navInsertIndex !== -1) {
      const navPrefix = navContent.slice(0, navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);
      const navRest = navContent.slice(navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);
      const formattedNav = JSON.stringify(newNavItem, null, 2) + ",\n";
      fs.writeFileSync(navPath, navPrefix + formattedNav + navRest, "utf-8");
      console.log("✅ Prepended to src/lib/allArticlesNav.ts");
    }
  }

  // 5. Generate D1 SQL File
  const escapeSql = (str) => {
    if (str === null || str === undefined) return "NULL";
    return "'" + String(str).replace(/'/g, "''") + "'";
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

  const sqlPath = path.resolve("scripts/insert-article-sajdah.sql");
  fs.writeFileSync(sqlPath, sql, "utf-8");
  console.log("✅ Wrote D1 SQL file to:", sqlPath);

  // 6. Execute D1 remote SQL
  console.log("🚀 Executing SQL insert on Cloudflare Remote D1 database...");
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --file=scripts/insert-article-sajdah.sql`, {
    stdio: "inherit"
  });
  console.log("✅ Remote D1 database updated successfully!");
}

main().catch(console.error);

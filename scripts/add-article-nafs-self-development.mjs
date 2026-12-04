// scripts/add-article-nafs-self-development.mjs
import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "a94f2d18-7b3c-4e85-9f12-5574nafsdev01";
const SLUG = "nafs-is-human-self-development-central-theme-of-quran";
const PUBLISHED_AT = new Date().toISOString();

const TITLE_BN = "নফস: কুরআনের মূল আলোচ্য কি মানুষের নিজের সত্তার বিকাশ?";
const TITLE_EN = "Nafs: Is the Central Theme of the Quran the Development of the Human Self?";

const EXCERPT_BN = "পুরো কুরআন কি মানুষের নফস বা ব্যক্তিসত্তার বিকাশকে কেন্দ্র করেই কথা বলে? নফসের ভাষাতাত্ত্বিক ও দার্শনিক পরিসর, তাযকিয়া ও যাকাতের মূলধাতু زَكَا (যাকা), ইবলিসের অহংকার বনাম মানবিক দ্বন্দ্ব, সূরা আর-রহমান ও সূরা আল-ফুরকান ২৫:৭৩-এর আলোকে অন্ধ অনুকরণমুক্ত হিজরত ও আত্মগঠনের অনুসন্ধান।";
const EXCERPT_EN = "Does the Quran revolve around the development of the human self (Nafs)? An intellectual inquiry by Alam M. examining the linguistic breadth of Nafs, the root zaka behind Tazkiyah and Zakat, inner moral struggle, Hijrah as intellectual awakening, and critical reflection in light of Surah Ar-Rahman (55:1-2) and Al-Furqan (25:73).";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "নফস",
  "আত্মগঠন",
  "তাযকিয়া",
  "যাকাত",
  "হিজরত",
  "সূরা আর-রহমান",
  "সূরা আল-ফুরকান ২৫:৭৩",
  "কুরআন অন্বেষা",
  "আলম এম.",
];

const AUTHOR = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp",
  avatar_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp",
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
  show_in_menu: true,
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
  show_in_menu: true,
};

const CATEGORIES = [QURANIC_CATEGORY, RESEARCH_CATEGORY];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Opening Inquiry Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <p class="text-lg sm:text-xl font-bold text-foreground font-sans leading-snug">
    পুরো কুরআন আসলে নফসকে কেন্দ্র করেই কথা বলে, এমন কথা বললে কি খুব বেশি বলা হবে?
  </p>
  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কিছু আলোচনা হয়তো একটু দেরিতে সামনে আসে। কিন্তু অপেক্ষার শেষে যে বিষয়টি সামনে আসে, তার গুরুত্ব এতটাই গভীর হতে পারে যে, সেই অপেক্ষাটুকুও তখন সার্থক মনে হয়।
  </p>
  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আজ কথা বলব নফস নিয়ে। ইংরেজিতে যাকে অনেকে <em class="font-semibold text-primary">Self</em> বলে অনুবাদ করেন। বাংলায় আমরা কখনো একে আত্মা, কখনো মন, কখনো ব্যক্তিসত্তা বলে থাকি। কিন্তু নফসকে একটি নির্দিষ্ট বাংলা শব্দের মধ্যে সীমাবদ্ধ করলে এর ব্যাপকতা হয়তো ঠিকভাবে উপলব্ধি করা সম্ভব হবে না।
  </p>
</div>

<!-- Vocabulary & Perception Section -->
<div class="space-y-5">
  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কোনো বিষয়কে বুঝতে হলে প্রথমে তার ভাষা বুঝতে হয়। কারণ শব্দের মধ্যেই একটি ধারণার ভিত্তি তৈরি হয়। অথচ আমরা শব্দকে নানা ভাগে ভাগ করে ফেলেছি। কিছু শব্দকে পবিত্রতার এমন একটি বিশেষ আসনে বসিয়েছি, যেন সেগুলো আমাদের দৈনন্দিন জীবনের সঙ্গে সম্পর্কহীন। ফলে সেই শব্দগুলোর প্রকৃত তাৎপর্য থেকে আমরা নিজেরাই দূরে সরে গেছি।
  </p>

  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      আমরা যখন রাসুল বলি, তখন আমাদের চোখে ভেসে ওঠে মধ্যপ্রাচ্যের কিছু ঐতিহাসিক ব্যক্তিত্ব, যাঁদের আল্লাহ মনোনীত করেছিলেন। কিতাব বললে মনে পড়ে প্রাচীন কোনো গ্রন্থের কথা। ফেরাউন বললে মনে পড়ে হাজার হাজার বছর আগের কোনো শাসকের কথা। আবু লাহাব কিংবা শয়তানও আমাদের কাছে অনেকটা অতীতের কিছু নামমাত্র।
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 font-sans text-xs sm:text-sm">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/60">
        <span class="font-bold text-primary block mb-1">রাসুল ও কিতাব</span>
        <span class="text-muted-foreground">কেবল মধ্যপ্রাচ্যের ঐতিহাসিক ব্যক্তিত্ব বা প্রাচীন গ্রন্থের স্মৃতি হিসেবে দেখার প্রবণতা।</span>
      </div>
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/60">
        <span class="font-bold text-[#b88e58] dark:text-[#ecd599] block mb-1">ফেরাউন, আবু লাহাব ও শয়তান</span>
        <span class="text-muted-foreground">বর্তমান জীবন ও মানব-মনস্তত্ত্বের বাইরে কেবল অতীতের নামমাত্র হিসেবে কল্পনা।</span>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমরা শব্দের অন্তর্নিহিত তাৎপর্য উপলব্ধি করে বর্তমান জীবনের সঙ্গে তার সম্পর্ক স্থাপন করতে ভুলে গেছি। অথচ কুরআনের বক্তব্যকে জীবনের সঙ্গে যুক্ত করতে না পারলে সেই বক্তব্যের ব্যবহারিক গুরুত্বও আমাদের কাছে অস্পষ্ট থেকে যায়।
  </p>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-muted/30 border-l-4 border-primary text-base sm:text-lg text-foreground font-serif italic shadow-xs">
    এভাবে শুধু শব্দের অর্থই সংকুচিত হয়নি, সংকুচিত হয়েছে আমাদের চিন্তা, বিবেক ও উপলব্ধির পরিসরও।
  </blockquote>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কুরআন কার জন্য?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    একটি মৌলিক প্রশ্ন করা প্রয়োজন। কুরআন কার জন্য নাজিল হয়েছে?
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-primary/5 border border-primary/25 text-center sm:text-left">
    <p class="text-lg sm:text-xl font-bold font-sans text-primary">
      মানবজাতির জন্য। মানুষের জন্য।
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তাহলে মানুষ কুরআনকে কী দিয়ে উপলব্ধি করবে? নিজের বোধশক্তি, বিবেক, চিন্তা ও বিচারবুদ্ধি দিয়ে। অর্থাৎ নিজের নফসের মধ্য দিয়েই।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অথচ আমরা কুরআনকে কখনো রসায়নের বই, কখনো সমুদ্রবিজ্ঞানের বই, কখনো পাহাড়-পর্বতের বৈজ্ঞানিক তথ্যের ভাণ্ডার হিসেবে প্রতিষ্ঠা করতে ব্যস্ত হয়ে পড়েছি। এর একটি কারণ, আমরা কুরআনকে এমনভাবে পবিত্রতার আবরণে ঢেকে ফেলেছি যে, তার জীবনমুখী নির্দেশনাগুলো নিয়ে চিন্তা করার চেয়ে এর প্রতিটি শব্দের সঙ্গে অতিপ্রাকৃত কোনো তথ্য আবিষ্কারের প্রতিযোগিতায় নেমেছি।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কেউ বলেন, কুরআনে পৃথিবীকে সমতল বলা হয়েছে। কেউ বলেন, কুরআনে অন্যভাবে বলা হয়নি, তাই পৃথিবীকে সমতল ভাবার সুযোগ আছে।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-[#d4af37] shadow-xs">
    <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
      কিন্তু প্রশ্ন হলো, কুরআন কি পৃথিবীর আকৃতি নিয়ে মানুষের কৌতূহল মেটাতে এসেছে, নাকি মানুষকে সঠিক জীবনপথ চিনতে সাহায্য করতে এসেছে?
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন পশুপাখি কিংবা কীটপতঙ্গের জন্য নাজিল হয়নি। এটি মানুষের জন্য হিদায়াত। মানুষের চিন্তা, উপলব্ধি, সিদ্ধান্ত, নৈতিকতা এবং নিজের সত্তাকে পরিশুদ্ধ ও বিকশিত করার নির্দেশনা।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অথচ আমরা খেজুরের কী কী ঔষধি গুণ রয়েছে, তা নিয়ে যতটা আগ্রহী, নিজের ভেতরের অসংগতি, লোভ, অহংকার, হিংসা কিংবা আত্মপ্রবঞ্চনা নিয়ে ততটা আগ্রহী নই।
  </p>

  <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
    আমরা ভুলে গেছি, কুরআনের আলোচনার কেন্দ্রবিন্দুতে রয়েছে মানুষ এবং তার নফস।
  </p>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      নফসের বিকাশই কি কুরআনের অন্যতম মৌলিক লক্ষ্য?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    নফসের একটি গুরুত্বপূর্ণ অর্থ হলো ব্যক্তিসত্তা বা নিজের অস্তিত্ব। এর মধ্যে মানুষের চিন্তা, উপলব্ধি, ইচ্ছা, আকাঙ্ক্ষা, বিচারবোধ এবং আত্মপরিচয়ের বিভিন্ন দিক আলোচিত হতে পারে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    নফসকে ছোট করে দেখার সুযোগ নেই। বরং মানুষের এই সত্তার বিকাশ, পরিশুদ্ধি এবং যথার্থ অবস্থানে পৌঁছানোই কুরআনের অন্যতম গুরুত্বপূর্ণ শিক্ষা।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমরা সালাত প্রতিষ্ঠা করি, যাকাতের ব্যবস্থা করি, বিভিন্ন নৈতিক ও সামাজিক দায়িত্ব পালন করি। এসবের উদ্দেশ্য শুধু কিছু আনুষ্ঠানিকতা সম্পন্ন করা নয়। মানুষের ব্যক্তিসত্তাকে পরিশুদ্ধ করা এবং তার আচরণকে ন্যায়সংগত ও ভারসাম্যপূর্ণ করে তোলাও এর সঙ্গে সম্পর্কিত।
  </p>

  <!-- Arabic Root Analysis Card: زَكَا -->
  <div class="rounded-2xl border border-[#d4af37]/40 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
      <div class="space-y-1">
        <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">শব্দমূল (Root) বিশ্লেষণ</span>
        <p class="text-base sm:text-lg font-bold font-sans text-foreground">
          তাযকিয়া ও যাকাত একই ধাতু থেকে এসেছে।
        </p>
      </div>
      <div class="px-4 py-2 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 text-center">
        <span class="font-arabic text-2xl sm:text-3xl text-[#0b0f13] dark:text-[#ecd599] block leading-relaxed" dir="rtl" lang="ar">زَكَا</span>
        <span class="text-xs font-sans font-semibold text-muted-foreground mt-1 block">(যাকা)</span>
      </div>
    </div>

    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      <bdi class="font-arabic inline-block px-1.5 text-2xl leading-relaxed align-baseline" dir="rtl" lang="ar">زَكَا</bdi> (যাকা) মূলের সঙ্গে সংশ্লিষ্ট এই শব্দগুলোর মধ্যে বৃদ্ধি, বিকাশ, পরিশুদ্ধি ও কল্যাণকর হয়ে ওঠার ধারণা রয়েছে। অর্থাৎ পরিশুদ্ধি কেবল ময়লা দূর করার বিষয় নয়; এর সঙ্গে ইতিবাচক বিকাশের সম্পর্কও রয়েছে।
    </p>

    <div class="flex flex-wrap gap-2 font-sans text-xs font-semibold">
      <span class="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/25">বৃদ্ধি</span>
      <span class="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/25">বিকাশ</span>
      <span class="px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">পরিশুদ্ধি</span>
      <span class="px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">কল্যাণকর হয়ে ওঠা</span>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-xl bg-muted/40 border-l-4 border-[#d4af37] text-base sm:text-lg text-foreground/90 leading-relaxed">
    একটি ফুলের কথা ভাবুন। একটি ছোট কুঁড়ি ধীরে ধীরে বিকশিত হয়ে পূর্ণাঙ্গ ফুলে পরিণত হয়। মানুষের নফসের বিকাশও তেমন। তাকে চিনতে হবে, তার সীমাবদ্ধতাগুলো অতিক্রম করতে হবে, তার ভেতরের সম্ভাবনাকে জাগিয়ে তুলতে হবে।
  </div>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৩</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      নফসের আকাঙ্ক্ষা এবং তার দ্বন্দ্ব
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    নফসের প্রকৃতি অদ্ভুত। মানুষ সহজে তৃপ্ত হয় না। একটি আকাঙ্ক্ষা পূরণ হলে আরেকটি আকাঙ্ক্ষা জন্ম নেয়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আকাঙ্ক্ষা জন্ম নেওয়াটাই অপরাধ নয়। মানুষের চাওয়া, স্বপ্ন দেখা, ভালো কিছু অর্জনের চেষ্টা করা স্বাভাবিক। কিন্তু যখন আকাঙ্ক্ষা মানুষের বিচারবুদ্ধিকে নিয়ন্ত্রণ করতে শুরু করে, তখন সেই আকাঙ্ক্ষাই তাকে ভুল পথে পরিচালিত করতে পারে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানেই ইবলিস ও শয়তানের প্রভাবের প্রশ্নটি গুরুত্বপূর্ণ হয়ে ওঠে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের ভেতরে এমন প্রবণতা কাজ করতে পারে, যা তাকে অহংকারী করে, অন্যের অধিকার হরণ করতে শেখায়, নিজের ভুলকে সঠিক বলে প্রতিষ্ঠা করতে উৎসাহিত করে। নিজের আকাঙ্ক্ষার কাছে আত্মসমর্পণ করতে করতে মানুষ একসময় নিজের প্রতিপালকের নির্দেশনাও ভুলে যায়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অথচ তার ভেতরেই রয়েছে সত্য-মিথ্যা পার্থক্য করার ক্ষমতা, উপলব্ধি, বিবেক এবং সতর্ক হওয়ার সুযোগ।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন এই জায়গাতেই মানুষকে আহ্বান করে। নিজের ভেতরের দ্বন্দ্বকে চিনতে, নিজের ভুলকে শনাক্ত করতে এবং সত্যের পক্ষে দাঁড়াতে।
  </p>

  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs space-y-2">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">পর্যবেক্ষণ ও পদ্ধতিগত সতর্কতা</span>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      নফসের পরিশুদ্ধির একটি গুরুত্বপূর্ণ পর্যায় হলো মুতমাইন্নাহ বা প্রশান্ত নফসের অবস্থায় পৌঁছানো। তবে নফসের বিভিন্ন বিশেষণকে আলাদা আলাদা মানবসত্তা হিসেবে না দেখে একই নফসের বিভিন্ন অবস্থা বা বৈশিষ্ট্য হিসেবে পরীক্ষা করাও জরুরি।
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-[#d4af37] text-base sm:text-lg text-foreground font-serif italic shadow-xs">
    মানুষের আকাঙ্ক্ষা থাকবে, কিন্তু আকাঙ্ক্ষা যেন মানুষকে পরিচালনা না করে। মানুষ যেন নিজের বিবেক ও সত্যবোধ দিয়ে আকাঙ্ক্ষাকে পরিচালনা করতে শেখে।
  </blockquote>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৪</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      ইবলিসের সিজদা প্রত্যাখ্যান এবং মানুষের ভেতরের দ্বন্দ্ব
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনে ইবলিসের সিজদা প্রত্যাখ্যানের ঘটনা কেবল অতীতের একটি ঘটনা হিসেবে পাঠ করলে এর শিক্ষা অসম্পূর্ণ থেকে যায়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ইবলিসের মধ্যে ছিল অহংকার। সে নিজের অবস্থানকে অন্যের চেয়ে শ্রেষ্ঠ মনে করেছিল। নিজের যুক্তিকে সত্যের ঊর্ধ্বে স্থান দিয়েছিল।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের মধ্যেও যখন এই প্রবণতা জন্ম নেয়, তখন সে সত্যকে গ্রহণ করতে চায় না। নিজের জ্ঞান, সম্পদ, ক্ষমতা কিংবা সামাজিক অবস্থানকে অন্যের চেয়ে বড় করে দেখে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানেই ইবলিসের প্রবণতা এবং মানুষের নৈতিক অধঃপতনের মধ্যে একটি গুরুত্বপূর্ণ সম্পর্ক দেখা যায়।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-muted/40 border-l-4 border-primary text-base sm:text-lg text-foreground leading-relaxed">
    জান্নাতের পথ শুধু কোনো ভৌগোলিক গন্তব্যের প্রশ্ন নয়; এটি মানুষের জীবনযাপন, নৈতিকতা এবং সত্তার বিকাশের সঙ্গেও সম্পর্কিত।
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    যে অহংকার মানুষকে সত্য গ্রহণ থেকে বিরত রাখে, সেই অহংকারই তাকে কল্যাণের পথ থেকে দূরে সরিয়ে দিতে পারে।
  </p>
</section>

<!-- Section 5 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৫</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      আমি কে? আমার নফস কি আমার অহংবোধও ধারণ করে?
    </h2>
  </div>

  <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed italic">
      এক আলোচনায় কেউ প্রশ্ন করেছিলেন, প্রতিপালককে খুঁজে পাওয়ার আকাঙ্ক্ষা, আমি কে, আমার পরিচয় কী, নিজের অস্তিত্ব নিয়ে অনুসন্ধান এবং অহংবোধ—এসব কি নফসের অন্তর্ভুক্ত?
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমার উপলব্ধি হলো, এসবই নফসের বিভিন্ন দিক ও প্রকাশের সঙ্গে সম্পর্কিত হতে পারে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের ব্যক্তিসত্তার মধ্যে আত্মপরিচয় আছে, চিন্তা আছে, আকাঙ্ক্ষা আছে, আত্মসমালোচনা আছে, অহংকার আছে, আবার নিজের ভুল উপলব্ধি করে ফিরে আসার ক্ষমতাও আছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনে নফসের আগমন, প্রত্যাবর্তন, গ্রহণ, পরিশুদ্ধি এবং মৃত্যুর প্রসঙ্গ এসেছে। এসব বক্তব্যের ভাষাগত ও প্রাসঙ্গিক পার্থক্যও গুরুত্ব দিয়ে দেখা প্রয়োজন।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-muted/40 border border-[#d4af37]/35 text-base sm:text-lg text-foreground/90 leading-relaxed">
    <strong class="font-sans text-foreground block mb-1">নফস বনাম রূহ — গবেষণার ক্ষেত্র:</strong>
    বিশেষ করে নফস ও রূহকে একই অর্থে ব্যবহার করা হচ্ছে কি না, সেটি আলাদা গবেষণার বিষয়। শুধু প্রচলিত অনুবাদের ওপর নির্ভর করে দুটিকে এক করে ফেলা কিংবা সম্পূর্ণ বিচ্ছিন্ন করে দেখাও যথার্থ হবে না।
  </div>
</section>

<!-- Section 6 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৬</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      রাসুল, কিতাব এবং আমাদের নিজস্ব উপলব্ধি
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন বলছে, রাসুলের দায়িত্বের মধ্যে কিতাব শিক্ষা দেওয়া রয়েছে। কিন্তু রাসুলের ঐতিহাসিক জীবন আমাদের বর্তমান সময়ে আর প্রত্যক্ষভাবে উপস্থিত নয়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তাহলে আজ আমরা কি দাবি করতে পারি যে, আল্লাহ ও তাঁর রাসুলের বক্তব্যের পূর্ণ উপলব্ধি আমাদের হয়ে গেছে?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    বরং আমাদের উচিত কুরআনের বক্তব্যকে নতুন করে পড়া, শব্দের অর্থ পরীক্ষা করা এবং নিজের চিন্তাকে সক্রিয় রাখা।
  </p>

  <div class="rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5 text-base sm:text-lg text-foreground leading-relaxed">
    একটি ছোট অব্যয় বা <em class="font-semibold">Preposition</em> ভুল জায়গায় বসালে বাক্যের সম্পূর্ণ অর্থ পাল্টে যেতে পারে। আরবি ভাষায় শব্দের অবস্থান, বাক্যের গঠন, ক্রিয়ার রূপ এবং পারস্পরিক সম্পর্ক অত্যন্ত গুরুত্বপূর্ণ।
  </div>

  <div class="rounded-xl border border-[#d4af37]/40 bg-card p-5 shadow-xs space-y-2">
    <p class="text-base sm:text-lg font-bold font-sans text-primary">
      তাই আল্লাহকে চিনুন, প্রতিপালককে চিনুন, শয়তানের প্রবণতাকে চিনুন।
    </p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      কারণ শয়তানের প্রকৃতি না চিনলে তার প্রভাব থেকেও নিজেকে রক্ষা করা সম্ভব নয়।
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আর মানুষকে মূল্যায়নের ক্ষেত্রেও আমাদের দৃষ্টিভঙ্গি বদলানো প্রয়োজন।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কেউ দরিদ্র, তাই সে আমাকে কী শেখাবে? কেউ ক্ষমতাবান, আকর্ষণীয় কিংবা প্রভাবশালী, তাই তার সামনে আমরা নত হয়ে যাই। অথচ নিজের বিবেক ও বিচারবুদ্ধির সামনে দাঁড়িয়ে প্রশ্ন করতে ভয় পাই।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের প্রকৃত মূল্য তার সম্পদ, পোশাক কিংবা সামাজিক অবস্থান দিয়ে নির্ধারিত হয় না।
  </p>

  <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
    আল্লাহর সঙ্গে মানুষের সম্পর্ক, তার প্রতিপালকের প্রতি দায়বদ্ধতা এবং তার জীবন পরিচালনার প্রশ্নটি মূলত তার নিজের নফসের সঙ্গেই সম্পর্কিত। অথচ আমরা সেই নফসকেই চিনতে চাই না।
  </p>
</section>

<!-- Section 7 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৭</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      আর-রহমানই কুরআন শিক্ষা দেন
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা আর-রহমানের শুরুতে একটি অত্যন্ত তাৎপর্যপূর্ণ বক্তব্য রয়েছে।
  </p>

  <!-- Ayah Showcase Card: Surah Ar-Rahman 55:1-2 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আর-রহমান (৫৫:১-২)
      </span>
      <span class="text-xs text-muted-foreground font-mono">Ar-Rahman 55:1-2</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      الرَّحْمَٰنُ عَلَّمَ الْقُرْآنَ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 text-center">
      <p class="text-base sm:text-lg font-semibold text-foreground">
        আর-রহমান। তিনি কুরআন শিক্ষা দিয়েছেন।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে আল্লাহ নিজের পরিচয় দিয়েছেন আর-রহমান হিসেবে এবং কুরআন শিক্ষাকে তাঁর অনুগ্রহের সঙ্গে যুক্ত করেছেন।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তাহলে কুরআন বুঝতে হলে কি অবশ্যই কোনো নির্দিষ্ট ব্যক্তি, আলেম কিংবা মাদরাসার ওপর নির্ভর করতে হবে?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন এমন কোনো সর্বজনীন বাধ্যবাধকতা প্রতিষ্ঠা করেছে কি না, সেটি কুরআনের আয়াত দিয়েই পরীক্ষা করতে হবে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    জ্ঞানী মানুষের কাছ থেকে শেখার প্রয়োজন অস্বীকার করার সুযোগ নেই। কিন্তু কারও বক্তব্যকে প্রশ্নাতীত মনে করা এবং নিজের চিন্তাশক্তিকে নিষ্ক্রিয় করে দেওয়া এক বিষয় নয়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন বারবার মানুষকে চিন্তা করতে, উপলব্ধি করতে এবং বিবেচনা করতে আহ্বান জানায়।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-muted/40 border-l-4 border-[#d4af37] text-base sm:text-lg text-foreground/90 leading-relaxed">
    আল্লাহর একটি নাম আস-সালাম। কী গভীর তাৎপর্য বহন করে এই নাম! অথচ আমরা নিজেদের মুসলিম ও মুমিন পরিচয় দিতে এতটাই আগ্রহী যে, সেই পরিচয়ের অন্তর্নিহিত গুণাবলি নিজেদের মধ্যে প্রতিষ্ঠিত করার কথা প্রায়ই ভুলে যাই।
  </div>
</section>

<!-- Section 8 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৮</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      নফসের এক বাক্যের সংজ্ঞা
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    শেষে আমাকে নফসের এক বাক্যের সংজ্ঞা দিতে বলা হয়েছিল।
  </p>

  <blockquote class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 border-l-4 border-l-[#d4af37] text-base sm:text-lg text-foreground font-serif italic shadow-xs leading-relaxed">
    আমি বলেছিলাম, মানুষ যা কিছু করে, তার সঙ্গে নিজের নফসের স্বার্থ, প্রয়োজন, আকাঙ্ক্ষা কিংবা কল্যাণের কোনো না কোনো সম্পর্ক থাকে। আর তার কর্মের পরিণতির দায়ও শেষ পর্যন্ত তার নিজের সত্তাকেই বহন করতে হয়।
  </blockquote>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    নফসকে মানুষের নিজস্ব সত্তা, বোধ, চিন্তা ও আত্মপরিচয়ের সমন্বিত ক্ষেত্র হিসেবে বোঝা যেতে পারে। তবে এর পূর্ণ কুরআনিক সংজ্ঞা নির্ধারণের জন্য সব প্রাসঙ্গিক আয়াতের ভাষাগত বিশ্লেষণ প্রয়োজন।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    নফসের মধ্যে উদ্বেগ আছে, আকাঙ্ক্ষা আছে, বিচারবোধ আছে, ভুল করার প্রবণতা আছে, আবার নিজেকে সংশোধন করার সম্ভাবনাও রয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমাদের নফস যদি সত্যের কাছে আত্মসমর্পণ না করে, যদি তাকে মুমিন ও মুসলিম হওয়ার উপযোগী করে গড়ে তুলতে না পারি, তাহলে তার জন্যই প্রয়োজন সংগ্রাম এবং হিজরত।
  </p>
</section>

<!-- Section 9 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৯</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      হিজরত: স্থান পরিবর্তন নয়, চিন্তার পরিবর্তনও
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    হিজরত বলতে আমরা সাধারণত ঘরবাড়ি ছেড়ে অন্য কোনো শহর কিংবা দেশে চলে যাওয়াকে বুঝি। কিন্তু কুরআনে হিজরতের ধারণাকে শুধু ভৌগোলিক স্থান পরিবর্তনের মধ্যে সীমাবদ্ধ রাখা যায় না।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের চিন্তা, বিশ্বাস, অবস্থান ও জীবনাচরণে পরিবর্তনের প্রশ্নটিও গুরুত্ব দিয়ে পরীক্ষা করা প্রয়োজন।
  </p>

  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <p class="text-sm font-sans font-bold uppercase tracking-wider text-primary">
      একটি রূপক দিয়ে বিষয়টি বোঝানোর চেষ্টা করি।
    </p>

    <div class="space-y-4">
      <div class="p-4 rounded-xl bg-muted/40 border-l-4 border-[#b88e58] space-y-2.5">
        <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
          আমরা যেন এখনো মুহাররমের পর্যায়ে আটকে আছি। এখানে ধর্মীয় পরিচয়, বিধিবিধান, হালাল-হারামের তালিকা এবং পূর্বপুরুষদের কাছ থেকে পাওয়া ব্যাখ্যাই আমাদের চিন্তার প্রধান ভিত্তি হয়ে দাঁড়িয়েছে।
        </p>
        <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
          কোনো বিষয় সামনে এলেই আমরা প্রথমে জানতে চাই, এর পক্ষে কোন রেফারেন্স আছে? কে বলেছেন? কোন বইয়ে লেখা আছে?
        </p>
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          কিন্তু নিজের বোধ দিয়ে বিষয়টি পরীক্ষা করার আগ্রহ কতটুকু?
        </p>
      </div>

      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        এই পর্যায় থেকে বের হতে হলে প্রথমে নিজের মধ্যে জমে থাকা অন্ধ অনুকরণ, পূর্বধারণা এবং প্রশ্নহীন বিশ্বাসগুলোকে পরীক্ষা করতে হবে। প্রয়োজন হলে একেবারে শূন্য থেকে চিন্তা শুরু করতে হবে।
      </p>

      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        এই শূন্যতা জ্ঞানকে অস্বীকার করা নয়; বরং জ্ঞান অর্জনের পথে নিজের বিচারবুদ্ধিকে মুক্ত করা।
      </p>

      <div class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary space-y-2.5">
        <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
          তারপর আসবে রবিউল আউয়ালের রূপক। যেখানে নবী-রাসুলদের শিক্ষা, কিতাবের উপলব্ধি এবং মানুষের ভেতরের সত্যবোধ নতুন করে জাগ্রত হবে।
        </p>
        <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
          আমাদের চিন্তার মধ্যে নবী-রাসুলদের শিক্ষা যেন আবার জীবন্ত হয়ে ওঠে। কিতাবের নির্দেশনা যেন আমাদের আচরণে প্রতিফলিত হয়। আমরা নিজেদের নফসকে পরিশুদ্ধ করতে শিখি এবং নিজেদের ভেতরের মদিনাকে চিনতে পারি।
        </p>
      </div>
    </div>

    <p class="text-base sm:text-lg font-bold text-primary pt-1">
      এভাবেই শুরু হতে পারে প্রকৃত হিজরত—নিজেকে নতুন করে গড়ে তোলার যাত্রা।
    </p>
  </div>
</section>

<!-- Section 10 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১০</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কুরআন কি অন্ধ অনুসরণ করতে বলে?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা আল-ফুরকান ২৫:৭৩-এ একটি অত্যন্ত গুরুত্বপূর্ণ বৈশিষ্ট্যের কথা বলা হয়েছে।
  </p>

  <!-- Ayah Showcase Card: Surah Al-Furqan 25:73 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আল-ফুরকান (২৫:৭৩)
      </span>
      <span class="text-xs text-muted-foreground font-mono">Al-Furqan 25:73</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَالَّذِينَ إِذَا ذُكِّرُوا بِآيَاتِ رَبِّهِمْ لَمْ يَخِرُّوا عَلَيْهَا صُمًّا وَعُمْيَانًا
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 text-center">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        যাদের তাদের প্রতিপালকের আয়াত স্মরণ করিয়ে দেওয়া হলে তারা সেগুলোর সামনে বধির ও অন্ধের মতো লুটিয়ে পড়ে না।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে লক্ষণীয়, আয়াতের বক্তব্য মানুষকে অন্ধভাবে গ্রহণ করতে বলছে না। বরং বধির ও অন্ধের মতো প্রতিক্রিয়া না দেখানো মানুষের একটি প্রশংসনীয় বৈশিষ্ট্য হিসেবে তুলে ধরছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনের আয়াত শুনে চিন্তা করা, উপলব্ধি করা, প্রশ্ন করা এবং সত্যকে চিনে নেওয়ার দায়িত্ব মানুষের নিজের।
  </p>

  <p class="text-base sm:text-lg font-semibold text-primary leading-relaxed">
    এর চেয়ে বড় আহ্বান আর কী হতে পারে?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অথচ আমরা নিজের ভেতরের জ্ঞান ও উপলব্ধিকে জাগ্রত করার পরিবর্তে শুধু অর্থ ব্যয় করে দূর-দূরান্তে ছুটে বেড়াই। কে আমাদের ভেতরে বাস করছে, আমাদের চিন্তাকে কে পরিচালনা করছে, নিজের নফসের অবস্থা কী—এসব প্রশ্নের উত্তর খোঁজার আগেই অন্যকে বিচার করতে ব্যস্ত হয়ে পড়ি।
  </p>
</section>

<!-- Section 11 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      অদৃশ্যের প্রতি বিশ্বাস এবং নিজের ভেতরের অনুসন্ধান
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমাদের বলা হয়েছে, প্রতিপালককে বুঝতে এবং অদৃশ্যের প্রতি বিশ্বাস স্থাপন করতে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কিন্তু অদৃশ্যের প্রতি বিশ্বাস মানে কি চিন্তাশক্তিকে বন্ধ করে দেওয়া?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন তো মানুষকে বারবার তার নিজের অস্তিত্ব, সৃষ্টিজগৎ, ইতিহাস, প্রকৃতি এবং জীবনের পরিণতি নিয়ে চিন্তা করতে বলেছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমরা যদি নিজের নফসকেই চিনতে না পারি, তাহলে নিজের বিশ্বাসের অবস্থান কীভাবে বুঝব?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আজকের আলোচনা নফস নিয়ে একটি প্রাথমিক ভাবনা মাত্র। এর পূর্ণাঙ্গ উত্তর পেতে হলে কুরআনে নফস শব্দটির প্রতিটি ব্যবহার, তার ব্যাকরণগত অবস্থান এবং প্রসঙ্গ অনুসারে অর্থ পরীক্ষা করতে হবে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনের বাইরে গিয়ে কোনো সিদ্ধান্ত প্রতিষ্ঠা করার প্রয়োজন নেই। আবার কুরআনের নামে প্রচলিত কোনো ধারণাকেও পরীক্ষা ছাড়াই গ্রহণ করার প্রয়োজন নেই।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-card border-2 border-[#d4af37]/40 text-center shadow-xs">
    <p class="text-lg sm:text-xl font-bold font-sans text-primary">
      আমাদের মানদণ্ড হবে কুরআন নিজেই।
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন আমাদের বাইরে কোনো দূরবর্তী গন্তব্যে ছুটে যেতে বলছে না। এটি আমাদের নিজের ভেতরেও ফিরে তাকাতে শেখায়। নিজের নফসকে চিনতে, চিন্তাশক্তিকে জাগিয়ে তুলতে এবং সত্যের আলোয় নিজের সত্তাকে নতুন করে গড়ে তুলতে আহ্বান জানায়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সেই শূন্য বিন্দু থেকেই হয়তো শুরু হতে পারে আমাদের বোধের নতুন জাগরণ। নবী-রাসুলের শিক্ষার নতুন উপলব্ধি এবং আত্মগঠনের প্রকৃত হিজরত।
  </p>

  <!-- Closing Call-to-Reflection -->
  <div class="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <p class="text-sm font-sans font-semibold text-muted-foreground">
      শেষ পর্যন্ত প্রশ্নটি আমার কাছেও, আপনার কাছেও:
    </p>
    <p class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
      আমরা কি আজ সত্যিই নিজেদের নফসকে চিনতে এবং নিজেদের পরিবর্তনের সেই যাত্রা শুরু করতে প্রস্তুত?
    </p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      আসুন, তর্কের জন্য নয়; জানার জন্য পড়ি, বোঝার জন্য চিন্তা করি এবং উপলব্ধির জন্য কুরআন অধ্যয়ন করি।
    </p>
    <p class="text-base sm:text-lg font-medium text-foreground leading-relaxed border-t border-border/60 pt-3">
      কারণ নিজের নফসকে না চিনে নিজের জীবনকে চেনা কঠিন। আর নিজের জীবনকে না বুঝে কুরআনের হিদায়াতকে বাস্তবে ধারণ করাও কঠিন।
    </p>
  </div>

  <!-- Editorial Note -->
  <div class="rounded-xl border border-amber-500/35 bg-amber-500/5 p-5 sm:p-6 text-sm sm:text-base font-sans text-foreground/90 leading-relaxed shadow-2xs">
    <p>
      <em class="font-bold text-amber-700 dark:text-amber-300">সম্পাদকীয় নোট:</em> মূল বক্তব্যের দর্শন ও রূপকগুলো অক্ষুণ্ণ রেখে নিবন্ধটি সাজানো হয়েছে। তবে কয়েকটি জায়গায় কুরআনিক সিদ্ধান্তকে চূড়ান্ত সত্য হিসেবে উপস্থাপন না করে গবেষণার প্রশ্ন হিসেবে রাখা হয়েছে। বিশেষত, পুরো কুরআন শুধু নফস নিয়েই কথা বলে, সালাত-যাকাতের একমাত্র উদ্দেশ্য নফসের পরিশুদ্ধি, কিংবা মুহাররম থেকে রবিউল আউয়াল হয়ে হজে পৌঁছানো একটি নির্দিষ্ট আধ্যাত্মিক পর্যায়ক্রম—এগুলোকে প্রতিষ্ঠিত কুরআনিক সিদ্ধান্ত বলতে হলে পৃথক আয়াতভিত্তিক প্রমাণ প্রয়োজন। এতে মূল আলোচনার গুরুত্ব কমে না; বরং পর্যবেক্ষণ, রূপক ও প্রমাণিত সিদ্ধান্তের সীমারেখা স্পষ্ট থাকে।
    </p>
  </div>
</section>

</div>`;

async function main() {
  console.log("🚀 Publishing rich-text article:", TITLE_BN);

  // 1. Update src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  let metaContent = fs.readFileSync(metaPath, "utf-8");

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
      published: true,
      published_at: PUBLISHED_AT,
      created_at: PUBLISHED_AT,
      updated_at: PUBLISHED_AT,
      reading_time_minutes: 8,
      views_count: 0,
      featured: false,
      author_id: AUTHOR.id,
      category_id: QURANIC_CATEGORY.id,
      category_ids: CATEGORIES.map((c) => c.id),
      tags: TAGS,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      author: AUTHOR,
    };

    const metaMatch = metaContent.match(/export const STATIC_ARTICLES_META(?::\s*StaticArticleMeta\[\])?\s*=\s*\[\r?\n/);
    if (!metaMatch || metaMatch.index === undefined) {
      throw new Error("Could not find STATIC_ARTICLES_META start");
    }
    const metaInsertEnd = metaMatch.index + metaMatch[0].length;
    const metaPrefix = metaContent.slice(0, metaInsertEnd);
    const metaRest = metaContent.slice(metaInsertEnd);
    const formattedMeta = JSON.stringify(newMetaObj, null, 2) + ",\n";
    fs.writeFileSync(metaPath, metaPrefix + formattedMeta + metaRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/staticArticlesMeta.ts");
  }

  // 2. Update src/lib/staticArticlesData.ts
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
      content_bn: CONTENT_BN,
      content_en: null,
      cover_image_url: `/og/articles/${SLUG}.png`,
      published: true,
      published_at: PUBLISHED_AT,
      created_at: PUBLISHED_AT,
      updated_at: PUBLISHED_AT,
      reading_time_minutes: 8,
      views_count: 0,
      featured: false,
      author_id: AUTHOR.id,
      category_id: QURANIC_CATEGORY.id,
      category_ids: CATEGORIES.map((c) => c.id),
      tags: TAGS,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      author: AUTHOR,
    };

    const dataMatch = dataContent.match(/export const STATIC_ARTICLES(?::\s*StaticArticleData\[\])?\s*=\s*\[\r?\n/);
    if (!dataMatch || dataMatch.index === undefined) {
      throw new Error("Could not find STATIC_ARTICLES start");
    }
    const dataInsertEnd = dataMatch.index + dataMatch[0].length;
    const dataPrefix = dataContent.slice(0, dataInsertEnd);
    const dataRest = dataContent.slice(dataInsertEnd);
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
      reading_time_minutes: 8,
      author_id: AUTHOR.id,
      author_name_bn: AUTHOR.name_bn,
      category_id: QURANIC_CATEGORY.id,
      category_name_bn: QURANIC_CATEGORY.name_bn,
      category_slug: QURANIC_CATEGORY.slug,
      categories: CATEGORIES.map((c) => ({
        id: c.id,
        name_bn: c.name_bn,
        name_en: c.name_en,
        slug: c.slug,
      })),
      tags: TAGS,
    };

    const navMatch = navContent.match(/export const ALL_ARTICLES_NAV(?::\s*ArticleNavItem\[\])?\s*=\s*\[\r?\n/);
    if (!navMatch || navMatch.index === undefined) {
      throw new Error("Could not find ALL_ARTICLES_NAV start");
    }
    const navInsertEnd = navMatch.index + navMatch[0].length;
    const navPrefix = navContent.slice(0, navInsertEnd);
    const navRest = navContent.slice(navInsertEnd);
    const formattedNav = JSON.stringify(newNavItem, null, 2) + ",\n";
    fs.writeFileSync(navPath, navPrefix + formattedNav + navRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/allArticlesNav.ts");
  }

  // 4. Generate SQL file for Cloudflare D1 insertion
  const d1SqlPath = path.resolve("scripts/insert-article-nafs-self-development.sql");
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
  ${escapeSql(JSON.stringify(CATEGORIES.map((c) => c.id)))},
  0,
  8,
  0,
  ${escapeSql(JSON.stringify(TAGS))}
);
`;

  fs.writeFileSync(d1SqlPath, sql, "utf-8");
  console.log("✅ Generated D1 SQL file at:", d1SqlPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

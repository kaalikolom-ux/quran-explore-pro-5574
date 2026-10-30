// scripts/publish-article-sajdah-ruku.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import sharp from "sharp";
import { generateArticleOgSvg } from "./generate-article-og-images.mjs";

const ARTICLE_ID = "c839f103-4921-482a-9e12-sajdahruku5574";
const SLUG = "sajdah-and-ruku-two-expressions-of-the-same-stream-of-obedience";
const PUBLISHED_AT = new Date().toISOString();

const TITLE_BN = "সিজদাকারী ও রুকুকারী: আনুগত্যের একই ধারার দুটি প্রকাশ";
const TITLE_EN = "Those Who Prostrate and Those Who Bow: Two Expressions of the Same Stream of Obedience";

const EXCERPT_BN = "সূরা আলে ইমরানের ৪৩ নম্বর আয়াতে মারিয়ামকে দেওয়া তিনটি ধারাবাহিক নির্দেশের ভাষাতাত্ত্বিক ও ব্যাকরণিক বিশ্লেষণ। কীভাবে ব্যক্তিগত আনুগত্য থেকে আত্মসমর্পণ এবং সেখান থেকে সমষ্টিগত সংহতি গড়ে ওঠে—আলম এম.-এর গবেষণামূলক পর্যালোচনা।";
const EXCERPT_EN = "A linguistic, grammatical, and theological analysis of Surah Ali 'Imran 3:43. Exploring how personal devotion evolves into total surrender and collective solidarity—an in-depth study by Alam M.";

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
  "সিজদা",
  "রুকু",
  "মারিয়াম",
  "আলম এম.",
  "শব্দমূল",
  "ভাষাতত্ত্ব",
  "আনুগত্য",
  "আত্মসমর্পণ",
  "সূরা আলে ইমরান",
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
      <span class="text-muted-foreground font-sans">• বিষয়: শব্দমূল, ব্যাকরণ ও ধারাবাহিক আনুগত্য</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      সিজদাকারী ও রুকুকারী: আনুগত্যের একই ধারার দুটি প্রকাশ
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      সূরা আলে ইমরানের ৪৩ নম্বর আয়াতের শব্দচয়ন, বাক্যগঠন ও আনুগত্যের ধারাবাহিক বিন্যাসের আলোকে একটি তাত্ত্বিক গবেষণা
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#d4af37]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল প্রতিপাদ্য: <em>ব্যক্তিগত একনিষ্ঠ আনুগত্য থেকে প্রশ্নাতীত আত্মসমর্পণ এবং আত্মসমর্পণের মাধ্যমে অনুগতদের সঙ্গে বৃহত্তর সংহতি—সিজদা ও রুকু কোনো বিচ্ছিন্ন গোষ্ঠী নয়, বরং একই ঐশী আনুগত্যের দুটি অবিচ্ছেদ্য প্রকাশ।</em>
      </p>
    </div>
  </div>
</div>

<!-- ভূমিকা ও প্রেক্ষাপট -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">✦</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">ভূমিকা ও প্রেক্ষাপট</h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    পবিত্র কুরআনের সূরা আলে ইমরানের ৪৩ নম্বর আয়াতে মহান আল্লাহ মারিয়াম (আ.)-কে তিনটি স্পষ্ট ও ধারাবাহিক নির্দেশ দিয়েছেন। আয়াতটির শব্দচয়ন, ব্যাকরণিক বিন্যাস এবং বাক্যগঠন গভীর মনোযোগের সঙ্গে পর্যবেক্ষণ করলে আনুগত্য, আত্মসমর্পণ এবং সামগ্রিক অনুগত জনগোষ্ঠীর সঙ্গে সম্পৃক্ততার একটি অত্যন্ত তাৎপর্যপূর্ণ ও মনস্তাত্ত্বিক সম্পর্ক উন্মোচিত হয়।
  </p>
</div>

<!-- আয়াত ৩:৪৩ প্রদর্শনী কার্ড -->
<div class="my-6">
  <div class="rounded-2xl border-2 border-[#d4af37]/40 bg-card p-6 sm:p-8 shadow-sm space-y-5">
    <div class="flex items-center justify-between border-b border-border/60 pb-3 text-xs sm:text-sm font-sans">
      <span class="font-bold text-[#d4af37] flex items-center gap-2">
        <span class="size-2 rounded-full bg-[#d4af37] animate-pulse"></span>
        সূরা আলে ইমরান (৩:৪৩)
      </span>
      <span class="text-muted-foreground">পবিত্র কুরআন</span>
    </div>

    <!-- Arabic Text -->
    <div class="py-4 text-center sm:text-right" dir="rtl">
      <p class="text-2xl sm:text-3xl lg:text-4xl font-arabic text-primary leading-loose tracking-wide">
        يَا مَرْيَمُ اقْنُتِي لِرَبِّكِ وَاسْجُدِي وَارْكَعِي مَعَ الرَّاكِعِينَ
      </p>
    </div>

    <!-- Transliteration -->
    <div class="p-3.5 rounded-xl bg-muted/40 border border-border/50 text-xs sm:text-sm font-mono text-muted-foreground leading-relaxed">
      <span class="font-bold text-foreground font-sans">উচ্চারণ:</span> <em>Yā Maryamu-qnutī li-Rabbiki wasjudī warka‘ī ma‘ar-rāki‘īn</em><br/>
      (ইয়া মারইয়ামু, ইকনুতী লি-রব্বিকি, ওয়াসজুদী ওয়ারকা‘ঈ মা‘আর-রাকি‘ঈন)
    </div>

    <!-- Translation -->
    <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 text-sm sm:text-base text-foreground leading-relaxed">
      <p class="font-semibold text-primary mb-1 text-xs uppercase tracking-wider font-sans">অনুবাদ</p>
      <p class="italic">
        "হে মারিয়াম! তুমি তোমার প্রতিপালকের প্রতি পূর্ণ অনুগত থাকো, তাঁর কাছে সম্পূর্ণ আত্মসমর্পণ করো এবং যারা তাঁর বিধানের প্রতি অবনত ও অনুগত, তাদের সঙ্গে নিজেকেও সম্পৃক্ত করো।"
      </p>
    </div>
  </div>
</div>

<!-- গুরুত্বপূর্ণ শব্দের রুট বিশ্লেষণ -->
<div class="space-y-6">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">গুরুত্বপূর্ণ শব্দের রুট ও ভাষাতাত্ত্বিক বিশ্লেষণ</h2>
  </div>

  <p class="text-base text-foreground/90 leading-relaxed">
    আয়াতটির প্রতিটি নির্দেশনামূলক ক্রিয়া স্ত্রীলিঙ্গ একবচনে প্রযুক্ত হয়েছে এবং এগুলো প্রত্যেকেই একেকটি স্বতন্ত্র শব্দমূল (Root) থেকে উৎসারিত। নিচে শব্দগুলোর তাত্ত্বিক ও ব্যাকরণিক বিশ্লেষণ তুলে ধরা হলো:
  </p>

  <!-- শব্দ বিশ্লেষণ সারসংক্ষেপ টেবিল -->
  <div class="my-4 overflow-x-auto rounded-xl border border-border/70 shadow-2xs">
    <table class="w-full text-left text-sm font-sans border-collapse">
      <thead class="bg-muted/70 text-foreground text-xs uppercase tracking-wider font-bold">
        <tr>
          <th class="p-3.5 border-b border-border/60">শব্দ (কুরআনিক পাঠ)</th>
          <th class="p-3.5 border-b border-border/60">ধাতুমূল (Root)</th>
          <th class="p-3.5 border-b border-border/60">ব্যাকরণিক রূপ</th>
          <th class="p-3.5 border-b border-border/60">মৌলিক অর্থ ও প্রয়োগ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50 text-foreground/90">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3.5 font-arabic text-lg text-primary" dir="rtl">اقْنُتِي</td>
          <td class="p-3.5 font-mono font-semibold text-foreground">ق ن ت (ক্বা-নূন-তা)</td>
          <td class="p-3.5 text-xs text-muted-foreground">স্ত্রীলিঙ্গ একবচন আদেশসূচক ক্রিয়া (فعل أمر)</td>
          <td class="p-3.5">একনিষ্ঠ অবিচল আনুগত্য, নিষ্ঠার সঙ্গে নির্দেশ পালন।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3.5 font-arabic text-lg text-primary" dir="rtl">وَاسْجُدِي</td>
          <td class="p-3.5 font-mono font-semibold text-foreground">س ج د (সীন-জীম-দাল)</td>
          <td class="p-3.5 text-xs text-muted-foreground">স্ত্রীলিঙ্গ একবচন আদেশসূচক ক্রিয়া (فعل أمر)</td>
          <td class="p-3.5">অবনত হওয়া, প্রশ্নাতীত বিনয় ও আত্মসমর্পণ।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3.5 font-arabic text-lg text-primary" dir="rtl">وَارْكَعِي</td>
          <td class="p-3.5 font-mono font-semibold text-foreground">ر ك ع (রা-কাফ-আইন)</td>
          <td class="p-3.5 text-xs text-muted-foreground">স্ত্রীলিঙ্গ একবচন আদেশসূচক ক্রিয়া (فعل أمر)</td>
          <td class="p-3.5">নত হওয়া, বিনম্র অবনতি, বিনয় প্রকাশ করা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3.5 font-arabic text-lg text-primary" dir="rtl">الرَّاكِعِينَ</td>
          <td class="p-3.5 font-mono font-semibold text-foreground">ر ك ع (রা-কাফ-আইন)</td>
          <td class="p-3.5 text-xs text-muted-foreground">اسم فاعل (কর্তৃবাচক বিশেষ্য) - বহুবচন</td>
          <td class="p-3.5">যারা স্থায়ীভাবে বিনত ও অবনত থাকে এমন অনুগত জনগোষ্ঠী।</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- শব্দসমূহের বিস্তারিত কার্ডসমূহ -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
    <!-- Card 1: ইকনুতী -->
    <div class="p-5 rounded-xl border border-[#d4af37]/30 bg-card/60 hover:bg-card shadow-2xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/50 pb-2">
        <span class="text-xs font-bold text-[#d4af37] font-sans">১. اقْنُتِي (ইকনুতী)</span>
        <span class="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono">ق ن ت</span>
      </div>
      <p class="text-sm text-foreground/90 leading-relaxed font-sans">
        <strong>রুট:</strong> ق ن ت (ক্বা-নূন-তা)<br/>
        <strong>অর্থ:</strong> একনিষ্ঠ আনুগত্য, অবিচল অনুগত থাকা এবং নিষ্ঠার সঙ্গে নির্দেশ মেনে চলা।<br/>
        <strong>প্রয়োগ:</strong> এটি স্ত্রীলিঙ্গ একবচনে আদেশসূচক ক্রিয়া। অর্থাৎ মারিয়ামকে তাঁর প্রতিপালকের প্রতি একান্ত একনিষ্ঠ ও অবিচল আনুগত্যশীল হতে সরাসরি নির্দেশ প্রদান করা হচ্ছে।
      </p>
    </div>

    <!-- Card 2: ওয়াসজুদী -->
    <div class="p-5 rounded-xl border border-[#d4af37]/30 bg-card/60 hover:bg-card shadow-2xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/50 pb-2">
        <span class="text-xs font-bold text-[#d4af37] font-sans">২. وَاسْجُدِي (ওয়াসজুদী)</span>
        <span class="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono">س ج د</span>
      </div>
      <p class="text-sm text-foreground/90 leading-relaxed font-sans">
        <strong>রুট:</strong> س ج د (সীন-জীম-দাল)<br/>
        <strong>অর্থ:</strong> অবনত হওয়া, বিনত হওয়া, পূর্ণ আত্মসমর্পণ করা।<br/>
        <strong>প্রয়োগ:</strong> এটিও স্ত্রীলিঙ্গ একবচনে আদেশসূচক ক্রিয়া। এখানে শুধুই মৌখিক আনুগত্য নয়, বরং প্রতিপালকের মহত্ত্বের সামনে সমগ্র সত্তাকে বিলিয়ে দেওয়ার গভীরতম আত্মসমর্পণের নির্দেশ রয়েছে।
      </p>
    </div>

    <!-- Card 3: ওয়ারকা'ঈ -->
    <div class="p-5 rounded-xl border border-[#d4af37]/30 bg-card/60 hover:bg-card shadow-2xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/50 pb-2">
        <span class="text-xs font-bold text-[#d4af37] font-sans">৩. وَارْكَعِي (ওয়ারকা‘ঈ)</span>
        <span class="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono">ر ك ع</span>
      </div>
      <p class="text-sm text-foreground/90 leading-relaxed font-sans">
        <strong>রুট:</strong> ر ك ع (রা-কাফ-আইন)<br/>
        <strong>অর্থ:</strong> অবনত হওয়া, নত হওয়া, বিনয় প্রকাশ করা।<br/>
        <strong>প্রয়োগ:</strong> এটিও স্ত্রীলিঙ্গ একবচনে আদেশসূচক ক্রিয়া। এটি অহংকার ও দাম্ভিকতা পরিহার করে পরম শ্রদ্ধায় বিনয়াবনত হওয়ার নির্দেশ দেয়।
      </p>
    </div>

    <!-- Card 4: মা'আর-রাকি'ঈন -->
    <div class="p-5 rounded-xl border border-[#d4af37]/30 bg-card/60 hover:bg-card shadow-2xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/50 pb-2">
        <span class="text-xs font-bold text-[#d4af37] font-sans">৪. مَعَ الرَّاكِعِينَ (মা‘আর-রাকি‘ঈন)</span>
        <span class="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono">مَعَ + ر ك ع</span>
      </div>
      <p class="text-sm text-foreground/90 leading-relaxed font-sans">
        <strong>مَعَ (মা‘আ):</strong> সঙ্গে, সহিত (সাহচর্য ও সম্পৃক্ততাবোধক অব্যয়)।<br/>
        <strong>الرَّاكِعِينَ (আর-রাকি‘ঈন):</strong> যারা অবনত হয় বা বিনত থাকে। এটি <em>رَاكِع</em> (রাকি')-এর বহুবচন এবং ব্যাকরণে এটি <em>اسم فاعل</em> (কর্তৃবাচক বিশেষ্য)। এর অর্থ কেবল ক্ষণিক নত হওয়া নয়, বরং যারা সার্বক্ষণিকভাবে আল্লাহর বিধানে অবনত থাকে সেই অনুগত দল।
      </p>
    </div>
  </div>
</div>

<!-- আয়াতটির অন্তর্নিহিত তাৎপর্য ও তিন স্তরের ক্রমবিকাশ -->
<div class="space-y-6">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">আয়াতটির অন্তর্নিহিত তাৎপর্য ও ধারাবাহিক সম্পর্ক</h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আয়াতটির তিনটি নির্দেশ বিচ্ছিন্ন কোনো আদেশ নয়; বরং তারা একটি সুনির্দিষ্ট মনস্তাত্ত্বিক ও আত্মিক পর্যায়ক্রম (Progression) প্রকাশ করে:
  </p>

  <div class="space-y-4 my-6">
    <!-- Stage 1 -->
    <div class="p-5 rounded-xl bg-card border-l-4 border-primary shadow-xs">
      <div class="flex items-center gap-3 mb-2 font-sans">
        <span class="size-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">১</span>
        <h3 class="text-base font-bold text-foreground">প্রথম স্তর: প্রতিপালকের প্রতি একনিষ্ঠ আনুগত্য প্রতিষ্ঠা (اقْنُتِي لِرَبِّكِ)</h3>
      </div>
      <p class="text-sm sm:text-base text-muted-foreground pl-10 font-sans leading-relaxed">
        ব্যক্তির অন্তরের গভীর থেকে আল্লাহর একক প্রভুত্ব ও কর্তৃত্বের প্রতি নিখাদ, একনিষ্ঠ এবং দ্বিধাহীন আনুগত্যের সংকল্প স্থাপন।
      </p>
    </div>

    <!-- Stage 2 -->
    <div class="p-5 rounded-xl bg-card border-l-4 border-[#d4af37] shadow-xs">
      <div class="flex items-center gap-3 mb-2 font-sans">
        <span class="size-7 rounded-full bg-[#d4af37]/20 text-[#d4af37] flex items-center justify-center font-bold text-xs">২</span>
        <h3 class="text-base font-bold text-foreground">দ্বিতীয় স্তর: নির্দেশনার প্রতি সম্পূর্ণ আত্মসমর্পণ (وَاسْجُدِي)</h3>
      </div>
      <p class="text-sm sm:text-base text-muted-foreground pl-10 font-sans leading-relaxed">
        আনুগত্যের মৌখিক স্বীকৃতির পর নিজের অহংবোধ, স্বেচ্ছাচারিতা ও অহমিকা চূর্ণ করে আল্লাহর বিধিমালার কাছে নিঃশর্তভাবে আত্মসমর্পণ করা।
      </p>
    </div>

    <!-- Stage 3 -->
    <div class="p-5 rounded-xl bg-card border-l-4 border-emerald-500 shadow-xs">
      <div class="flex items-center gap-3 mb-2 font-sans">
        <span class="size-7 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-xs">৩</span>
        <h3 class="text-base font-bold text-foreground">তৃতীয় স্তর: অনুগত বৃহত্তর জনগোষ্ঠীর সাথে সংহতি (وَارْكَعِي مَعَ الرَّاكِعِينَ)</h3>
      </div>
      <p class="text-sm sm:text-base text-muted-foreground pl-10 font-sans leading-relaxed">
        ব্যক্তিগত সাধনায় সীমাবদ্ধ না থেকে, যারা একইভাবে আল্লাহর নির্দেশনার প্রতি বিনত ও অনুগত, সেই বৃহত্তর সামাজিক ও সামষ্টিক কাফেলার সঙ্গে একাত্মতা ঘোষণা করা।
      </p>
    </div>
  </div>
</div>

<!-- সিজদাকারী ও রুকুকারী: বিচ্ছিন্ন সত্তা নাকি সমন্বিত ধারা? -->
<div class="space-y-6">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৩</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">সিজদাকারী ও রুকুকারী: আপাত দ্বৈততা নাকি অভিন্ন ধারা?</h2>
  </div>

  <div class="space-y-4 text-base sm:text-lg text-foreground/90 leading-relaxed">
    <p>
      এখানে একটি অত্যন্ত মৌলিক চিন্তার বিষয় হলো—<strong>প্রকৃত সিজদাকারী এবং রুকুকারীকে কি সম্পূর্ণ বিচ্ছিন্ন দুটি জনগোষ্ঠী হিসেবে দেখার সুযোগ আছে?</strong>
    </p>

    <div class="p-5 rounded-xl bg-muted/40 border border-border/60 my-4 space-y-3 font-sans">
      <h3 class="text-base font-bold text-primary">💡 গভীর পর্যবেক্ষণ:</h3>
      <ul class="space-y-2 text-sm sm:text-base text-foreground/90 list-disc list-inside">
        <li>যারা আল্লাহর বিধানকে মান্য করে সম্পূর্ণ আত্মসমর্পণ (সিজদা) করে, তারা সহজাতভাবেই সেই বিধানের প্রতি অবনত অনুগতদের (রুকুকারী) বৃহত্তর গোষ্ঠীর অন্তর্ভুক্ত।</li>
        <li>কুরআনে দুটি শব্দের রুট (ধাতুমূল) আলাদা হওয়া মানেই তাদের প্রকাশিত আনুগত্যের সম্পর্ক আলাদা বা পরস্পর বিচ্ছিন্ন—এমন সিদ্ধান্ত নেওয়া বিভ্রান্তিকর।</li>
        <li><strong>সিজদা ও রুকু মূলত একই আনুগত্যের পরস্পর সম্পর্কিত দুটি পরিপূরক রূপ।</strong></li>
      </ul>
    </div>

    <!-- তুলনামূলক সারসংক্ষেপ টেবিল -->
    <div class="my-6 overflow-x-auto rounded-xl border border-border/70 shadow-2xs">
      <table class="w-full text-left text-sm font-sans border-collapse">
        <thead class="bg-muted/70 text-foreground text-xs uppercase tracking-wider font-bold">
          <tr>
            <th class="p-3.5 border-b border-border/60">মাত্রা / বৈশিষ্ট্য</th>
            <th class="p-3.5 border-b border-border/60">সিজদা (سجود)</th>
            <th class="p-3.5 border-b border-border/60">রুকু (ركوع)</th>
            <th class="p-3.5 border-b border-border/60">পারস্পরিক সমন্বয় ও সম্পর্ক</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/50 text-foreground/90">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 font-semibold text-primary">মৌলিক তাৎপর্য</td>
            <td class="p-3.5">চরম বিনম্রতা ও সম্পূর্ণ আত্মসমর্পণ</td>
            <td class="p-3.5">বিনয়াবনত হওয়া ও আনুগত্য স্বীকার</td>
            <td class="p-3.5">উভয়ই অহংকার বিসর্জন দিয়ে প্রতিপালকের কর্তৃত্ব স্বীকারের পথ।</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 font-semibold text-primary">প্রয়োগ ক্ষেত্র</td>
            <td class="p-3.5">একান্ত ব্যক্তিগত ও অন্তরের গভীরতম সমর্পণ</td>
            <td class="p-3.5">ব্যক্তিগত বিনয়ের সাথে সমষ্টিগত সাহচর্য</td>
            <td class="p-3.5">সিজদার আন্তরিক সমর্পণই রুকুর মাধ্যমে সমষ্টিগত রূপ পায়।</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 font-semibold text-primary">জনগোষ্ঠীগত পরিচয়</td>
            <td class="p-3.5">সাজিদীন (আত্মসমর্পণকারী ব্যক্তিগণ)</td>
            <td class="p-3.5">রাকি‘ঈন (অবনত অনুগত সমাজ)</td>
            <td class="p-3.5">সিজদাকারীরা রুকুকারীদের বাইরের কেউ নয়; তারা রুকুকারীদেরই প্রাণভোমরা।</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      যারা আল্লাহর বিধানকে সম্পূর্ণভাবে গ্রহণ করে তাঁর কাছে আত্মসমর্পণ করে, তারাই সেই বিধানের প্রতি অবনত ও অনুগত। ফলে <strong>সিজদাকারীরা রুকুকারীদের বাইরে কোনো পৃথক গোষ্ঠী নয়; বরং তারা রুকুকারীদের অন্তর্ভুক্ত।</strong>
    </p>

    <p>
      এভাবেই কুরআনিক দর্শনে <strong>ব্যক্তিগত আনুগত্য (Personal Devotion)</strong> কোনো নিঃসঙ্গ বৈরাগ্য তৈরি করে না, বরং তা <strong>সমষ্টিগত আনুগত্য ও সামাজিক সংহতির (Collective Solidarity)</strong> সঙ্গে যুক্ত হয়।
    </p>
  </div>
</div>

<!-- উপসংহার ও পরম উপলব্ধি -->
<div class="my-8">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#d4af37]/20 via-background to-primary/10 border-2 border-[#d4af37] shadow-md space-y-4 font-sans">
    <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      গবেষণার সারসংক্ষেপ ও চূড়ান্ত উপলব্ধি
    </div>
    <blockquote class="text-base sm:text-xl font-bold font-serif text-foreground leading-snug border-l-4 border-[#d4af37] pl-4 italic">
      "আনুগত্যের মাধ্যমে আত্মসমর্পণ এবং আত্মসমর্পণের মাধ্যমে অনুগতদের সঙ্গে সংহতি প্রতিষ্ঠিত হয়।"
    </blockquote>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed pt-2">
      সূরা আলে ইমরানের ৪৩ নম্বর আয়াতটি মুমিনের জীবনগঠনের একটি পূর্ণাঙ্গ রূপরেখা দেয়। প্রথমত নিজের অন্তরকে রবের জন্য খাঁটি করা (কুনুত), দ্বিতীয়ত নিজের ইচ্ছাকে রবের কাছে পুরোপুরি সঁপে দেওয়া (সুজূদ), এবং পরিশেষে একা না থেকে সত্য ও ন্যায়ের পথে বিনম্র সাধকদের ঐক্যবদ্ধ কাফেলায় শামিল হওয়া (রুকু মা‘আর রাকি‘ঈন)।
    </p>
  </div>
</div>

</div>`;

async function main() {
  console.log("🚀 Starting publication for article:", SLUG);

  // 1. Generate OG Image Banner
  const ogDir = path.resolve("public/og/articles");
  if (!fs.existsSync(ogDir)) {
    fs.mkdirSync(ogDir, { recursive: true });
  }

  const ogPath = path.join(ogDir, `${SLUG}.png`);
  console.log("🎨 Generating Article OG Image at:", ogPath);

  const svg = generateArticleOgSvg({
    title: TITLE_BN,
    excerpt: EXCERPT_BN,
    authorName: AUTHOR.name_bn,
    categoryName: QURANIC_CATEGORY.name_bn,
    readingTimeMinutes: 6,
    slug: SLUG
  });

  await sharp(Buffer.from(svg)).png().toFile(ogPath);
  console.log("✅ Generated", ogPath);

  // Also sync to .output/public/og/articles/ if exists
  const outputOgDir = path.resolve(".output/public/og/articles");
  if (fs.existsSync(outputOgDir)) {
    fs.copyFileSync(ogPath, path.join(outputOgDir, `${SLUG}.png`));
    console.log("✅ Synced to .output/public/og/articles/" + `${SLUG}.png`);
  }

  // 2. Prepend to STATIC_ARTICLES_META
  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  let metaContent = fs.readFileSync(metaPath, "utf-8");

  const newArticleMeta = {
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
    views_count: 0,
    reading_time_minutes: 6,
    featured: false,
    tags: TAGS
  };

  const metaMarker = "export const STATIC_ARTICLES_META = [\n";
  const metaInsertIndex = metaContent.indexOf(metaMarker);
  if (metaInsertIndex === -1) {
    throw new Error("Could not find STATIC_ARTICLES_META export in staticArticlesMeta.ts");
  }

  const metaPrefix = metaContent.slice(0, metaInsertIndex + metaMarker.length);
  const metaRest = metaContent.slice(metaInsertIndex + metaMarker.length);
  const formattedMeta = JSON.stringify(newArticleMeta, null, 2) + ",\n";

  fs.writeFileSync(metaPath, metaPrefix + formattedMeta + metaRest, "utf-8");
  console.log("✅ Prepended to src/lib/staticArticlesMeta.ts");

  // 3. Prepend to STATIC_ARTICLES_DATA
  const dataPath = path.resolve("src/lib/staticArticlesData.ts");
  let dataContent = fs.readFileSync(dataPath, "utf-8");

  const newArticleData = {
    ...newArticleMeta,
    content_bn: CONTENT_BN,
    content_en: null
  };

  const dataMarker = "export const STATIC_ARTICLES = [\n";
  const dataInsertIndex = dataContent.indexOf(dataMarker);
  if (dataInsertIndex === -1) {
    throw new Error("Could not find STATIC_ARTICLES export in staticArticlesData.ts");
  }

  const dataPrefix = dataContent.slice(0, dataInsertIndex + dataMarker.length);
  const dataRest = dataContent.slice(dataInsertIndex + dataMarker.length);
  const formattedData = JSON.stringify(newArticleData, null, 2) + ",\n";

  fs.writeFileSync(dataPath, dataPrefix + formattedData + dataRest, "utf-8");
  console.log("✅ Prepended to src/lib/staticArticlesData.ts");

  // 4. Prepend to ALL_ARTICLES_NAV
  const newNavItem = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    published_at: PUBLISHED_AT,
    reading_time_minutes: 6,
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
  6,
  0,
  ${escapeSql(JSON.stringify(TAGS))}
);
`;

  const sqlPath = path.resolve("scripts/insert-article-sajdah-ruku.sql");
  fs.writeFileSync(sqlPath, sql, "utf-8");
  console.log("✅ Wrote D1 SQL file to:", sqlPath);

  // 6. Execute D1 remote SQL
  console.log("🚀 Executing SQL insert on Cloudflare Remote D1 database...");
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --file=scripts/insert-article-sajdah-ruku.sql`, {
    stdio: "inherit"
  });
  console.log("✅ Remote D1 database updated successfully!");
}

main().catch(console.error);

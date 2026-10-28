// scripts/add-article-salat-is-not-namaz.mjs
import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "c7e2b109-8432-4d51-91a0-5574salat001";
const SLUG = "salat-is-not-namaz-why-quran-did-not-say-read-salat";
const PUBLISHED_AT = new Date().toISOString();

const TITLE_BN = "সালাত মানে ‘নামাজ’ নয়: কুরআন কেন আমাদের সালাত ‘পড়তে’ বলেনি?";
const TITLE_EN = "Salat Does Not Simply Mean 'Namaz': Why the Quran Never Commanded Us to 'Read' Salat";

const EXCERPT_BN = "পুরো কুরআনে ৮০ বারেরও বেশি সালাত শব্দ এলেও একবারও কেন 'সালাত পড়ো' বলা হয়নি? সালাতের মূল আরবী রুট (ص-ل-و ও ص-ل-ة), ভাষাতাত্ত্বিক বিশ্লেষণ এবং কুরআনের সামগ্রিক আয়াতের আলোকে ফারসি 'নামাজ' বনাম কুরআনিক 'সালাত'-এর বিশাল ও সামগ্রিক জীবনদর্শনের ওপর আলম এম.-এর মৌলিক গবেষণা নিবন্ধ।";
const EXCERPT_EN = "An in-depth linguistic and Quranic investigation by Alam M. exploring why the Quran never commands reading or reciting Salat, contrasting traditional ritualistic Namaz with the comprehensive Quranic framework of continuous connection, adherence, and social establishment.";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সালাত",
  "নামাজ",
  "ইক্বামাহ",
  "সালাত প্রতিষ্ঠা",
  "রুট বিশ্লেষণ",
  "কুরআন অন্বেষা",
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
      <span class="text-muted-foreground font-sans">• বিষয়: সালাত বনাম নামাজ</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      সালাত মানে ‘নামাজ’ নয়: কুরআন কেন আমাদের সালাত ‘পড়তে’ বলেনি?
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      প্রচলিত ধর্মীয় সমাজে একটি ধারণা অত্যন্ত গভীরভাবে গেঁথে গেছে যে, আরবী ‘সালাত’ (<span style="color: #d4af37;" class="font-arabic font-bold text-lg">صلاة</span>) শব্দের একমাত্র অর্থ হলো ফারসি শব্দ ‘নামাজ’—অর্থাৎ ওযু করে নির্দিষ্ট কিছু সূরা-কেরাআত ও রুকু-সেজদার মাধ্যমে দৈনিক পাঁচবার ১৫-২০ মিনিটের একটি ধর্মীয় আচার সম্পন্ন করা। কিন্তু আমরা যখন কোনো পূর্বনির্ধারিত ধারণা ছাড়া সরাসরি আল্লাহর কিতাব কুরআনের দিকে তাকাই, তখন এক বিস্ময়কর সত্য উন্মোচিত হয়।
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      পুরো কুরআনে আল্লাহ তাআলা ৮০ বারেরও বেশি সালাত শব্দটি ব্যবহার করেছেন, কিন্তু বিস্ময়কর ব্যাপার হলো—একবারের জন্যও আল্লাহ বলেননি ‘সালাত পড়ো’ (Read or Recite Salah)। সালাত যদি কেবলই মুখস্থ কিছু বাণী আবৃত্তি করার নাম হতো, তবে আল্লাহ অবশ্যই ‘পড়া’ বা ‘আবৃত্তি’ করার মতো শব্দ ব্যবহার করতেন। এই নিবন্ধে আমরা আরবী ব্যাকরণ, মূল শব্দের রুট (Root) এবং কুরআনের নিজস্ব আয়াতের আলোকে বিশ্লেষণ করব কেন সালাত মানে কেবল প্রথাগত নামাজ নয় এবং কেন এর অর্থ আরও গভীর ও ব্যাপক।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#d4af37]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল গবেষণামূলক প্রতিপাদ্য: <em>সালাত কোনো মুখস্থ মন্ত্র পড়ার বিষয় নয়; সালাত হলো স্রষ্টার সাথে সার্বক্ষণিক জীবন্ত সংযোগ (Connection) এবং ব্যক্তি, সমাজ ও রাষ্ট্রে ঐশ্বরিক ন্যায়বিচার ও জীবনবিধান সুপ্রতিষ্ঠিত (ইক্বামাহ) করার একটি সক্রিয় কর্মধারা।</em>
      </p>
    </div>
  </div>
</div>

<!-- Section 1 -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        ‘সালাত’ শব্দের ভাষাগত রুট (Root Word) বিশ্লেষণ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      ভাষাতাত্ত্বিক বিশ্লেষণ
    </span>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কোনো আরবী শব্দের আসল গভীরতা বুঝতে হলে তার মূল অক্ষরের উৎসে ফিরে যেতে হয়। আরবী অভিধানবিদদের মতে, ‘সালাত’ (<span style="color: #d4af37;" class="font-arabic font-bold text-lg">صلاة</span>) শব্দটি প্রধানত দুটি মূল উৎস থেকে আসতে পারে:
  </p>

  <ul class="space-y-3 pl-4 border-l-2 border-[#d4af37]/40 text-base text-foreground/90 font-serif">
    <li>
      <strong class="font-sans text-foreground">• রুট ১: সা-লাম-ওয়া (<span style="color: #d4af37;" class="font-arabic font-bold">ص - ل - و</span>):</strong> এর একটি অন্যতম অর্থ হলো ‘কোনো কিছুর পেছনে অবিচ্ছিন্নভাবে লেগে থাকা বা নিখুঁতভাবে অনুসরণ করা’। আরবরা রেসের ঘোড়াদের মধ্যে প্রথম বিজয়ী ঘোড়াটির ঠিক পেছনে যে ঘোড়াটি নিজের মাথা লাগিয়ে হুবহু তাকে অনুসরণ করে চলত, তাকে বলত ‘আল-মুসাল্লি’ (<span style="color: #d4af37;" class="font-arabic font-bold">المُصَلِّي</span>)। সেই অর্থে, সালাত হলো আল্লাহর দেওয়া জীবনবিধানকে নিখুঁতভাবে, পদে পদে অনুসরণ করে চলা।
    </li>
    <li>
      <strong class="font-sans text-foreground">• রুট ২: সাড-লাম-হা (<span style="color: #d4af37;" class="font-arabic font-bold">ص - ل - ة</span>):</strong> এখান থেকে আসে ‘সিলাহ’ (<span style="color: #d4af37;" class="font-arabic font-bold">صِلَة</span>), যার অর্থ ‘সংযোগ, বন্ধন বা সম্পর্ক’ (Connection/Link)। অর্থাৎ, সৃষ্টির সাথে স্রষ্টার এবং মানুষের সাথে মানুষের যে নিরবচ্ছিন্ন আত্মিক ও চেতনাগত সম্পর্ক, সেটিই হলো সালাত।
    </li>
  </ul>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    অতএব, ভাষাগতভাবেই সালাত কোনো জড় বা যান্ত্রিক প্রথা নয়, এটি একটি জীবন্ত সংযোগ ও অনুকরণ প্রক্রিয়া।
  </p>

  <!-- Table 1: Root Analysis -->
  <div class="overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs my-6">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/50 text-foreground">
          <th class="p-3 sm:p-4 font-bold">মূল ধাতু (Root Word)</th>
          <th class="p-3 sm:p-4 font-bold" style="color: #d4af37;">উচ্চারণ (Transliteration)</th>
          <th class="p-3 sm:p-4 font-bold">উৎপাদিত শব্দ</th>
          <th class="p-3 sm:p-4 font-bold text-foreground">আভিধানিক ও প্রায়োগিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">ص - ل - و</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Ṣ-L-W (সা-লাম-ওয়া)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold text-lg select-text" style="color: #d4af37;">المُصَلِّي (আল-মুসাল্লি)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">পদচিহ্ন অনুসরণকারী, নেতৃত্বের পেছনে অবিচ্ছিন্নভাবে লেগে থাকা, জীবনব্যবস্থায় আল্লাহ ও রাসূলের নির্দেশ হুবহু অনুসরণ করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-xl select-text" style="color: #d4af37; font-family: 'Amiri', serif;">ص - ل - ة</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Ṣ-L-H (সাড-লাম-হা)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold text-lg select-text" style="color: #d4af37;">صِلَة (সিলাহ)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif leading-relaxed">সংযোগসূত্র, সেতু, অটুট বন্ধন (Connection/Link)। স্রষ্টা ও সৃষ্টির মধ্যকার সার্বক্ষণিক চেতনাগত ও নৈতিক যোগাযোগ।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 2 -->
<div class="space-y-6 my-10">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">২</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        আল্লাহ কেন ‘সালাত পড়তে’ বলেননি?
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      ক্রিয়াপদের ব্যাকরণ
    </span>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কুরআনে আরবী ‘পড়া’ অর্থে ‘ইকরা’ (<span style="color: #d4af37;" class="font-arabic font-bold">ٱقْرَأْ</span>) বা আবৃত্তি করা অর্থে ‘উতলু’ (<span style="color: #d4af37;" class="font-arabic font-bold">ٱتْلُ</span>) শব্দ রয়েছে। কিন্তু আল্লাহ সালাতের ক্ষেত্রে এই শব্দগুলো ব্যবহার না করে সবসময় ব্যবহার করেছেন ‘ইক্বামাহ’ (<span style="color: #d4af37;" class="font-arabic font-bold">إقامة</span>) শব্দবন্ধ।
  </p>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    যেমন আল্লাহ বলেন:
  </p>

  <!-- Ayah 2:43 Card -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        📖 সূরা আল-বাকারাহ (২:৪৩)
      </span>
      <span class="text-xs text-muted-foreground font-mono">আয়াত ৪৩</span>
    </div>
    
    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
      <p class="text-right font-arabic text-xl sm:text-2xl lg:text-3xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
        وَأَقِيمُواْ ٱلصَّلَوٰةَ وَءَاتُواْ ٱلزَّكَوٰةَ
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
      <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
        <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Wa aqīmuṣ-ṣalāta wa ātuz-zakāh
      </p>
      <div class="border-t border-border/40 pt-2">
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
          <strong class="not-italic text-foreground font-sans">বাংলা অনুবাদ:</strong> "আর তোমরা সালাত প্রতিষ্ঠা করো এবং যাকাত প্রদান করো।"
        </p>
      </div>
    </div>
  </div>

  <div class="p-4 rounded-xl bg-muted/30 border border-border/60 space-y-2">
    <h3 class="text-base font-bold font-sans text-foreground">‘আক্বীমু’ বা ‘ইক্বামাহ’ শব্দের অর্থ কী?</h3>
    <p class="text-base leading-relaxed text-foreground/90 font-serif">
      আরবীতে ‘ইক্বামাহ’ মানে হলো কোনো কিছুকে সোজা করা, সুসংগঠিত করা, সুপ্রতিষ্ঠিত করা বা কোনো ধারণাকে বাস্তবে রূপ দিয়ে দাঁড় করানো। আল্লাহ ‘সালাত পড়তে’ বলেননি, কারণ সালাত পড়ার জিনিস নয়—সালাত হলো ব্যক্তি, সমাজ ও রাষ্ট্রে প্রতিষ্ঠা করার জিনিস।
    </p>
  </div>

  <!-- Table 2: Iqamah vs Tilawah -->
  <div class="overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs my-4">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/50 text-foreground">
          <th class="p-3 sm:p-4 font-bold">কুরআনিক শব্দ</th>
          <th class="p-3 sm:p-4 font-bold" style="color: #d4af37;">Transliteration</th>
          <th class="p-3 sm:p-4 font-bold">আক্ষরিক অর্থ</th>
          <th class="p-3 sm:p-4 font-bold text-foreground">সালাতের সাথে কুরআনের প্রয়োগ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-lg select-text" style="color: #d4af37;">ٱقْرَأْ / تِلَاوَة</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Iqra' / Tilāwah</td>
          <td class="p-3 sm:p-4 text-foreground/90">পড়া, আবৃত্তি করা, পাঠ করা</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif">কুরআন তিলাওয়াত বা কিতাব পড়ার ক্ষেত্রে ব্যবহৃত হয়। সালাতের ক্ষেত্রে কখনোই "সালাত পড়ো" বলা হয়নি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-arabic font-bold text-lg select-text" style="color: #d4af37;">أَقِيمُواْ / إِقَامَة</td>
          <td class="p-3 sm:p-4 font-serif font-medium" style="color: #d4af37; font-style: italic;">Aqīmū / Iqāmah</td>
          <td class="p-3 sm:p-4 text-foreground/90">সোজা করা, দাঁড় করানো, প্রতিষ্ঠা করা</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif">সালাতের ক্ষেত্রে প্রায় সর্বদাই এই ক্রিয়াপদ ব্যবহার করা হয়েছে। অর্থাৎ সালাতের চেতনাকে বাস্তব কর্মক্ষেত্রে প্রাতিষ্ঠানিক রূপ দেওয়া।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 3 -->
<div class="space-y-8 my-10">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৩</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        কুরআনের আয়াতের আলোকে ‘সালাত’ শব্দের বহুমুখী অর্থ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      প্রসঙ্গভিত্তিক গবেষণা
    </span>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
    কুরআনে আসা প্রতিটি ‘সালাত’ শব্দকে যদি ঢালাওভাবে প্রচলিত ‘রুকু-সেজদাযুক্ত নামাজ’ দিয়ে অনুবাদ করা হয়, তবে কুরআনের অর্থ জগাখিচুড়ি পেকে যাবে। নিচে কয়েকটি অকাট্য কুরআনিক রেফারেন্স দেওয়া হলো:
  </p>

  <!-- Subsection A -->
  <div class="space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground flex items-center gap-2">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      ক) আল্লাহ ও ফেরেশতাদের সালাত (নামাজ পড়া অসম্ভব)
    </h3>

    <!-- Ayah 33:56 Card -->
    <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
          📖 সূরা আল-আহযাব (৩৩:৫৬)
        </span>
        <span class="text-xs text-muted-foreground font-mono">আয়াত ৫৬</span>
      </div>
      
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
        <p class="text-right font-arabic text-xl sm:text-2xl lg:text-3xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
          إِنَّ ٱللَّهَ وَمَلَٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِيِّۚ
        </p>
      </div>

      <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
        <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
          <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Innal-lāha wa malā'ikatahū yuṣallūna ‘alan-nabiy
        </p>
        <div class="border-t border-border/40 pt-2">
          <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
            <strong class="not-italic text-foreground font-sans">বাংলা অনুবাদ:</strong> "নিশ্চয় আল্লাহ ও তাঁর ফেরেশতাগণ নবীর প্রতি সালাত প্রেরণ করেন (দয়া ও রহমত বর্ষণ করেন)..."
          </p>
        </div>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-muted/20 border-l-4 border-[#d4af37] text-base leading-relaxed text-foreground/90 font-serif">
      এখানে যদি সালাত মানে প্রচলিত নামাজ ধরা হয়, তবে অর্থ দাঁড়াবে আল্লাহ এবং ফেরেশতারা রাসূলের দিকে ফিরে নামাজ পড়ছেন (নাউযুবিল্লাহ)। এখানে আল্লাহর সালাত মানে ‘বিশেষ রহমত ও অনুগ্রহ’ এবং ফেরেশতাদের সালাত মানে ‘ক্ষমা প্রার্থনা ও শুভকামনা’।
    </div>
  </div>

  <!-- Subsection B -->
  <div class="space-y-4 pt-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground flex items-center gap-2">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      খ) মহাবিশ্বের প্রতিটি সৃষ্টির সালাত (প্রকৃতির সংযোগ)
    </h3>

    <!-- Ayah 24:41 Card -->
    <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
          📖 সূরা আন-নূর (২৪:৪১)
        </span>
        <span class="text-xs text-muted-foreground font-mono">আয়াত ৪১</span>
      </div>
      
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
        <p class="text-right font-arabic text-xl sm:text-2xl lg:text-3xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
          أَلَمْ تَرَ أَنَّ ٱللَّهَ يُسَبِّحُ لَهُۥ مَن فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱلطَّيْرُ صَٰٓفَّٰتٍ كُلٌّ قَدْ عَلِمَ صَلَاتَهُۥ وَتَسْبِيحَهُۥ
        </p>
      </div>

      <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
        <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
          <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Alam tara annal-lāha yusabbiḥu lahū man fis-samāwāti wal-arḍi waṭ-ṭayru ṣāffāt, kullun qad ‘alima ṣalātahū wa tasbīḥah
        </p>
        <div class="border-t border-border/40 pt-2">
          <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
            <strong class="not-italic text-foreground font-sans">বাংলা অনুবাদ:</strong> "তুমি কি দেখনি যে, আসমান ও যমীনে যারা আছে তারা এবং ডানা বিস্তারকারী পাখীকুল আল্লাহর পবিত্রতা ঘোষণা করে? প্রত্যেকেই তার সালাত (সংযোগ/সমর্পণ পদ্ধতি) এবং তাসবীহ জানে।"
          </p>
        </div>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-muted/20 border-l-4 border-[#d4af37] text-base leading-relaxed text-foreground/90 font-serif">
      পাখি বা আকাশের গ্রহ-নক্ষত্ররা ওযু করে কিবলামুখী হয়ে রুকু-সেজদার নামাজ পড়ে না। এখানে সালাত মানে হলো মহাবিশ্বের প্রতিটি উপাদানের ‘স্রষ্টার আইনের সাথে নিখুঁত সংযোগ ও তাদের অর্পিত দায়িত্ব পালন’।
    </div>
  </div>

  <!-- Subsection C -->
  <div class="space-y-4 pt-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground flex items-center gap-2">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      গ) শুআইব (আ.)-এর সালাত (অর্থনৈতিক ও সামাজিক রাজনৈতিক আন্দোলন)
    </h3>

    <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
      হযরত শুআইব (আ.) যখন তাঁর জাতিকে সুদ, ওজনে কম দেওয়া এবং অর্থনৈতিক দুর্নীতি ছাড়তে বললেন, তখন কাফেররা তাঁকে উপহাস করে বলেছিল:
    </p>

    <!-- Ayah 11:87 Card -->
    <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
          📖 সূরা হুদ (১১:৮৭)
        </span>
        <span class="text-xs text-muted-foreground font-mono">আয়াত ৮৭</span>
      </div>
      
      <div>
        <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-1">আরবী পাঠ:</span>
        <p class="text-right font-arabic text-xl sm:text-2xl lg:text-3xl leading-loose py-2 select-text" dir="rtl" style="color: #d4af37; font-family: 'Amiri', 'Traditional Arabic', serif;">
          قَالُواْ يَٰشُعَيْبُ أَصَلَوٰتُكَ تَأْمُرُكَ أَن نَّتْرُكَ مَا يَعْبُدُ ءَابَاؤُنَآ أَوْ أَن نَّفْعَلَ فِىٓ أَمْوَٰلِنَا مَا نَشَٰٓؤُاْ
        </p>
      </div>

      <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-3 font-serif">
        <p class="text-sm sm:text-base leading-relaxed" style="color: #d4af37; font-style: italic;">
          <strong class="not-italic text-foreground/80 font-sans">Transliteration:</strong> Qālū yā Shu‘aybu aṣalātuka ta'muruka an natruka mā ya‘budu ābā'unā aw an naf‘ala fī amwālinā mā nashā'
        </p>
        <div class="border-t border-border/40 pt-2">
          <p class="text-sm sm:text-base text-foreground/90 leading-relaxed" style="font-style: italic;">
            <strong class="not-italic text-foreground font-sans">বাংলা অনুবাদ:</strong> "তারা বলল, হে শুআইব! তোমার ‘সালাত’ কি তোমাকে এই নির্দেশ দেয় যে, আমরা আমাদের বাপদাদার উপাস্যদের ছেড়ে দেব এবং আমাদের ধন-সম্পদে নিজেদের ইচ্ছেমতো চলা বন্ধ করব?"
          </p>
        </div>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-muted/20 border-l-4 border-[#d4af37] text-base leading-relaxed text-foreground/90 font-serif">
      হযরত শুআইব (আ.) যদি কেবল ঘরের কোণে বসে কিছু ধর্মীয় আচার বা নামাজ পড়তেন, তবে সমাজ বা অর্থনীতি নিয়ে কাফেরদের মাথা ঘামানোর দরকার ছিল না। কাফেররা স্পষ্ট বুঝেছিল যে, শুআইবের ‘সালাত’ কেবল কিছু মন্ত্র পড়া নয়, বরং এটি একটি সামগ্রিক সামাজিক ও অর্থনৈতিক বিপ্লবী জীবনব্যবস্থা, যা তাদের দুর্নীতিগ্রস্ত অর্থব্যবস্থাকে সরাসরি চ্যালেঞ্জ করছিল।
    </div>
  </div>

  <!-- Table 3: Summary Comparison of Ayat Contexts -->
  <div class="overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs my-6">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/50 text-foreground">
          <th class="p-3 sm:p-4 font-bold">কুরআনের রেফারেন্স</th>
          <th class="p-3 sm:p-4 font-bold" style="color: #d4af37;">আরবী শব্দরূপ</th>
          <th class="p-3 sm:p-4 font-bold">প্রচলিত ‘নামাজ’ ধরলে যে অসঙ্গতি দাঁড়ায়</th>
          <th class="p-3 sm:p-4 font-bold text-foreground">কুরআনিক প্রকৃত অর্থ ও প্রায়োগিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-semibold text-foreground">সূরা আল-আহযাব (৩৩:৫৬)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold text-lg select-text" style="color: #d4af37;">يُصَلُّونَ (ইউসাল্লুনা)</td>
          <td class="p-3 sm:p-4 text-red-500 font-serif">আল্লাহ ও ফেরেশতারা নবীর দিকে ফিরে নামাজ পড়ছেন (অবাস্তব ও ধর্মীয়ভাবে অগ্রহণযোগ্য)।</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif">আল্লাহর পক্ষ থেকে অফুরন্ত রহমত, মর্যাদা ও সুরক্ষা এবং ফেরেশতাদের ক্ষমা প্রার্থনা ও শুভকামনা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-semibold text-foreground">সূরা আন-নূর (২৪:৪১)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold text-lg select-text" style="color: #d4af37;">صَلَاتَهُۥ (সালাতাহু)</td>
          <td class="p-3 sm:p-4 text-red-500 font-serif">আকাশ, জমিন ও ডানা বিস্তার করা পাখিরা ওযু করে রুকু-সিজদা দিচ্ছে (অবাস্তব)।</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif">প্রকৃতির প্রতিটি সত্তা স্রষ্টার প্রাকৃতিক নিয়মের সাথে অবিচ্ছিন্ন সংযোগে নিজ নিজ দায়িত্ব নিখুঁতভাবে পালন করছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-semibold text-foreground">সূরা হুদ (১১:৮৭)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold text-lg select-text" style="color: #d4af37;">أَصَلَوٰتُكَ (আসালাতুকা)</td>
          <td class="p-3 sm:p-4 text-red-500 font-serif">ব্যক্তিগত উপাসনার সাথে ধন-সম্পদের লেনদেন ও বাজার নিয়ন্ত্রণের কোনো সম্পর্ক থাকে না।</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-serif">একটি সামগ্রিক আর্থ-সামাজিক ও নৈতিক জীবনবিধান, যা পুঁজিবাদী শোষণ, সুদ ও ওজনে কারচুপির বিরুদ্ধে সোচ্চার হয়।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 4: Conclusion -->
<div class="space-y-6 my-10 border-t border-border/80 pt-8">
  <div class="flex items-center gap-2">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৪</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      উপসংহার: ফারসি ‘নামাজ’ শব্দের খাঁচায় বন্দী সালাত
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-muted/40 border border-[#d4af37]/30 shadow-xs space-y-4">
    <p class="text-base sm:text-lg leading-relaxed text-foreground font-serif">
      উপমহাদেশের প্রেক্ষাপটে আরবী ‘সালাত’ শব্দটিকে সরাসরি ফারসি ‘নামাজ’ শব্দ দিয়ে প্রতিস্থাপন করার ফলে আমরা এর মূল চেতনা থেকে বহুদূরে সরে গেছি। নামাজ হচ্ছে একটি অতি নির্দিষ্ট শারীরিক ক্রিয়াকলাপ, যা সালাতের বিশাল ও ব্যাপক অর্থকে একটি সংকীর্ণ খাঁচায় বন্দী করে ফেলেছে।
    </p>

    <blockquote class="p-4 rounded-xl bg-card border-l-4 border-[#d4af37] text-foreground font-serif italic text-base sm:text-lg shadow-xs">
      "কুরআনের সালাত হলো স্রষ্টার সাথে সার্বক্ষণিক চেতনাগত সংযোগ, তাঁর প্রতিটি বিধানের সুশৃঙ্খল সামাজিক বাস্তবায়ন এবং অন্যায়-অশ্লীলতার বিরুদ্ধে একটি জীবন্ত প্রতিরোধ ব্যবস্থা।"
    </blockquote>

    <p class="text-base sm:text-lg leading-relaxed text-foreground/90 font-serif">
      রুকু-সেজদাযুক্ত যে ইবাদতটি আমরা করি, সেটি এই বিশাল সালাতের একটি নিয়মিত বাহ্যিক ট্রেনিং বা দৃশ্যমান কাঠামো মাত্র, কিন্তু ওটুকুই পুরো সালাত নয়। যেদিন আমরা সালাতকে কেবল ‘পড়ার’ গণ্ডি থেকে বের করে জীবনে ও সমাজে ‘কায়েম করার’ কুরআনিক স্পিরিটে ফিরিয়ে আনতে পারব, সেদিনই মুসলিম সমাজের প্রকৃত বুদ্ধিবৃত্তিক ও নৈতিক মুক্তি ঘটবে।
    </p>
  </div>

  <!-- Table 4: Namaz vs Salat -->
  <div class="overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs my-6">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/50 text-foreground">
          <th class="p-3 sm:p-4 font-bold">বিষয়</th>
          <th class="p-3 sm:p-4 font-bold text-muted-foreground">প্রচলিত ফারসি ধারণা (‘নামাজ’)</th>
          <th class="p-3 sm:p-4 font-bold" style="color: #d4af37;">কুরআনিক সামগ্রিক দর্শন (‘সালাত’)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-foreground">মূল প্রকৃতি</td>
          <td class="p-3 sm:p-4 text-foreground/80 font-serif">নির্দিষ্ট সময়ে ১৫-২০ মিনিটের শারীরিক কসরত ও নির্দিষ্ট কেরাআত পাঠ।</td>
          <td class="p-3 sm:p-4 text-foreground font-serif font-semibold" style="color: #d4af37;">২৪ ঘণ্টার জীবনব্যাপী স্রষ্টার আদেশের সাথে নিরবচ্ছিন্ন সংযোগ ও অনুকরণ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-foreground">ক্রিয়াপদীয় নির্দেশ</td>
          <td class="p-3 sm:p-4 text-foreground/80 font-serif">"নামাজ পড়া" (Read/Recite Namaz)।</td>
          <td class="p-3 sm:p-4 text-foreground font-serif font-semibold" style="color: #d4af37;">"আক্বীমুস্ সালাত" — সালাতকে প্রতিষ্ঠা ও প্রাতিষ্ঠানিক রূপ দেওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-foreground">সামাজিক প্রভাব</td>
          <td class="p-3 sm:p-4 text-foreground/80 font-serif">মসজিদের ভেতরে সীমাবদ্ধ ব্যক্তিগত ধর্মাচার; অর্থনৈতিক বা সামাজিক সংস্কারের বাইরে।</td>
          <td class="p-3 sm:p-4 text-foreground font-serif font-semibold" style="color: #d4af37;">সুদ, দুর্নীতি, ওজনে কারচুপি ও বৈষম্য দূর করে ন্যায়ভিত্তিক সমাজ গঠন (সূরা হুদ ১১:৮৭)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-foreground">মহাজাগতিক ব্যাপ্তি</td>
          <td class="p-3 sm:p-4 text-foreground/80 font-serif">শুধুমাত্র বিশ্বাসী মানুষের জন্য সীমাবদ্ধ শারীরিক ইবাদত।</td>
          <td class="p-3 sm:p-4 text-foreground font-serif font-semibold" style="color: #d4af37;">আকাশ-জমিন, পাখিকুল ও সমস্ত সৃষ্টির সার্বক্ষণিক প্রাকৃতিক দায়িত্ব পালন (সূরা আন-নূর ২৪:৪১)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

</div>`;

async function main() {
  console.log("Adding article:", TITLE_BN);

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
      reading_time_minutes: 8,
      published_at: PUBLISHED_AT,
      author: AUTHOR,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      tags: TAGS,
      views_count: 0,
      featured: false
    };

    const metaMarker = "export const STATIC_ARTICLES_META = [\n";
    let metaInsertIndex = metaContent.indexOf(metaMarker);
    let metaMarkerLength = metaMarker.length;
    if (metaInsertIndex === -1) {
      const typedMarker = "export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n";
      metaInsertIndex = metaContent.indexOf(typedMarker);
      metaMarkerLength = typedMarker.length;
    }
    if (metaInsertIndex === -1) {
      throw new Error("Could not find STATIC_ARTICLES_META start");
    }

    const metaPrefix = metaContent.slice(0, metaInsertIndex + metaMarkerLength);
    const metaRest = metaContent.slice(metaInsertIndex + metaMarkerLength);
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
      reading_time_minutes: 8,
      published_at: PUBLISHED_AT,
      author: AUTHOR,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      tags: TAGS,
      views_count: 0,
      featured: false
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
  const d1SqlPath = path.resolve("scripts/insert-article-salat-is-not-namaz.sql");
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

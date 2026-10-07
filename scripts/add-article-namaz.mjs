// scripts/add-article-namaz.mjs
import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "4c577b20-f482-4c89-9a3a-79374ec414cc";
const SLUG = "namaz-salat-and-ancient-zoroastrian-prayer";
const PUBLISHED_AT = "2026-10-07T18:00:00.000Z";

const TITLE_BN = "নামাজ কি কুরআনের বিষয়? সালাত, সালাওয়াত এবং প্রাচীন জরথুস্ত্রীয় প্রার্থনার একটি তুলনামূলক পাঠ";
const TITLE_EN = "Is Namaz a Subject of the Quran? A Comparative Reading of Salat, Salawat, and Ancient Zoroastrian Prayer";

const EXCERPT_BN = "কুরআনের আরবি পাঠে “নামাজ” শব্দটি একবারও নেই; রয়েছে صَلَاة ও صَلَوَات। সালাত কি কেবল নির্দিষ্ট শারীরিক অঙ্গভঙ্গি, নাকি এক সামগ্রিক কুরআনিক বিধান? প্রাচীন জরথুস্ত্রীয় (Avesta) ৫টি গাহের প্রার্থনা, শুদ্ধিকরণ ও সিজদার বিশ্বজনীন তাৎপর্যের আলোকে আলম এম.-এর তুলনামূলক গবেষণা নিবন্ধ।";
const EXCERPT_EN = "An investigative analysis into whether the Persian term Namaz equates to Quranic Salat and Salawat, examining universal cosmic submission (Sujud of shadows, stars, and mountains) alongside historical parallels in ancient Zoroastrian liturgical prayer by Alam M.";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সালাত",
  "নামাজ",
  "সালাওয়াত",
  "সিজদা",
  "রুকূ",
  "জরথুস্ত্রীয় প্রার্থনা",
  "আভেস্তা",
  "শব্দতত্ত্ব",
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

const CATEGORY = {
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

const CATEGORIES = [
  {
    id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    name_bn: "কুরআনিক",
    name_en: "Quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
    sort_order: 2,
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

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#b88e58]/15 via-primary/5 to-transparent border-l-4 border-[#b88e58] shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক</span>
      <span class="px-2.5 py-1 rounded-full bg-[#b88e58]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#b88e58]/35 font-sans">গবেষণা</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• পাঠকাল: ১২ মিনিট</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      নামাজ কি কুরআনের বিষয়? সালাত, সালাওয়াত এবং প্রাচীন জরথুস্ত্রীয় প্রার্থনার একটি তুলনামূলক পাঠ
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      “নামাজ” শব্দটি মুসলিম সমাজে এতটাই পরিচিত যে অনেক সময় আমরা ধরে নিই, এটি কুরআনেরই কোনো শব্দ। অথচ কুরআনের আরবি পাঠে নামাজ শব্দটি একবারও নেই। কুরআনের নিজস্ব শব্দ হলো: <strong class="font-arabic text-primary">صَلَاة</strong> (ṣalāh) এবং <strong class="font-arabic text-primary">صَلَوَات</strong> (ṣalawāt)।
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-4">
      এই পার্থক্যটি শুধু শব্দের পার্থক্য নয়। এর সঙ্গে জড়িয়ে আছে একটি মৌলিক প্রশ্ন: কুরআনের সালাত কি পরবর্তী যুগে প্রচলিত “নামাজ”-এরই আরবি নাম, নাকি সালাত একটি কুরআনিক ধারণা, যাকে পরবর্তী ধর্মীয় সংস্কৃতিতে একটি নির্দিষ্ট আচার-পদ্ধতির সঙ্গে একীভূত করা হয়েছে? প্রশ্নটি আরও গুরুত্বপূর্ণ হয়ে ওঠে যখন দেখা যায়, ইসলামের বহু আগে প্রাচীন ইরানীয় তথা জরথুস্ত্রীয় ধর্মীয় ঐতিহ্যে নির্দিষ্ট সময়ে নিয়মিত প্রার্থনা, শুদ্ধিকরণ, নির্দিষ্ট দিকে মুখ করা, দাঁড়ানো এবং নত হওয়ার মতো আচার বিদ্যমান ছিল।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#b88e58]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল অন্তর্দৃষ্টি: <em>বিষয়টি আবেগ দিয়ে নয়—কুরআনের নিজস্ব শব্দমূল, ব্যাকরণগত ব্যবহার এবং ঐতিহাসিক প্রমাণের বস্তুনিষ্ঠ তুলনামূলক পাঠ দিয়ে পরীক্ষা করা প্রয়োজন।</em>
      </p>
    </div>
  </div>
</div>

<!-- Master Comparative Table (কুরআনিক সালাত, প্রচলিত নামাজ ও প্রাচীন জরথুস্ত্রীয় প্রার্থনার তুলনামূলক ছক) -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">📊</span>
      <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
        কুরআনিক সালাত, প্রচলিত নামাজ ও জরথুস্ত্রীয় প্রার্থনার মাস্টার তুলনামূলক ছক
      </h3>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      গবেষণামূলক বিশ্লেষণ
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/40 text-foreground">
          <th class="p-2.5 font-bold">তুলনামূলক মাপকাঠি</th>
          <th class="p-2.5 font-bold text-primary">কুরআনিক সালাত ও সুজূদ</th>
          <th class="p-2.5 font-bold text-[#b88e58] dark:text-[#ecd599]">প্রচলিত নামাজ (ঐতিহ্যিক)</th>
          <th class="p-2.5 font-bold text-muted-foreground">প্রাচীন জরথুস্ত্রীয় প্রার্থনা (Avesta)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">শব্দের মূল ও পরিভাষা</td>
          <td class="p-2.5 font-medium text-foreground"><strong class="font-arabic text-primary">صَلَاة</strong> ও <strong class="font-arabic text-primary">صَلَوَات</strong>; আরবি মূল। “নামাজ” শব্দের কোনো উল্লেখ নেই।</td>
          <td class="p-2.5 text-muted-foreground">ফারসি <em>namāz</em> (نماز) পরিভাষা হিসেবে গৃহীত ও বহুল প্রচলিত।</td>
          <td class="p-2.5 text-muted-foreground">আভেস্তায় Yasna/Niyayesh; পহ্লভী ও ফারসিতে <em>Namāz-i chahar nemag</em>।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সময়পর্ব / বিভাজন</td>
          <td class="p-2.5 font-medium text-foreground">দিনের প্রান্তসমূহ ও রাত্রি—ফজর, ইশা ও মধ্যবর্তী সালাত (২:২৩৮, ২৪:৫৮, ১১:১১৪)।</td>
          <td class="p-2.5 text-muted-foreground">পাঁচ ওয়াক্ত (ফজর, যোহর, আসর, মাগরিব, ইশা) এবং নির্দিষ্ট রাকাত সংখ্যা।</td>
          <td class="p-2.5 text-muted-foreground">দিনের ৫টি <strong>Gāh</strong>: Hāwan, Rapithwin, Uzerin, Aiwisruthrem, Ushahin।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">শুদ্ধিকরণ / ওজু</td>
          <td class="p-2.5 font-medium text-foreground">মুখ, হাত কনুই পর্যন্ত, মাথা মাসেহ ও পা গোড়ালি পর্যন্ত ধোয়া (সূরা ৫:৬)।</td>
          <td class="p-2.5 text-muted-foreground">নির্দিষ্ট অঙ্গানুক্রমিক ওজু এবং তায়াম্মুমের বিস্তারিত ফিকহি বিধান।</td>
          <td class="p-2.5 text-muted-foreground"><strong>Pādyāb-Kusti</strong> ritual: হাত, মুখ ও পা পানি দিয়ে ধোয়া ও আনুষ্ঠানিক পবিত্রতা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">দিকমুখিতা (অভিমুখ)</td>
          <td class="p-2.5 font-medium text-foreground">মসজিদুল হারাম / সত্যের সার্বিক অভিমুখ (সূরা ২:১৪৪, ২:১১৫)।</td>
          <td class="p-2.5 text-muted-foreground">মক্কার কাবা ঘরের নির্দিষ্ট ভৌগোলিক কিবলা।</td>
          <td class="p-2.5 text-muted-foreground">দিনের বেলা সূর্যের দিকে মুখ করা; রাতে আলো, আগুন (আতর) বা চাঁদের দিকে মুখ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">শারীরিক ভঙ্গি</td>
          <td class="p-2.5 font-medium text-foreground">কিয়াম (দাঁড়ানো), রুকূ (নত হওয়া), সিজদা (আত্মসমর্পণ/অধীনতা)।</td>
          <td class="p-2.5 text-muted-foreground">নির্দিষ্ট সিকোয়েন্স: কিয়াম → রুকূ → কওমা → সিজদা → জলসা → সিজদা।</td>
          <td class="p-2.5 text-muted-foreground">সোজা দাঁড়ানো, কুস্তি ধরা, নত হওয়া (bowing), হাঁটু গাড়া ও হাত আকাশের দিকে তোলা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">হাত বাঁধার ভঙ্গি</td>
          <td class="p-2.5 font-medium text-foreground">কুরআনে বুক বা নাভির ওপর হাত বাঁধার কোনো শারীরিক নির্দেশ নেই।</td>
          <td class="p-2.5 text-muted-foreground">ডান হাত দিয়ে বাম হাত ধরে বুক বা নাভির কাছে রাখা।</td>
          <td class="p-2.5 text-muted-foreground">ইসলামের মতো হাত বাঁধার প্রমাণ নেই; বরং হাত আকাশের দিকে তোলা বা কুস্তি ধরা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সিজদার পরিধি ও মাত্রা</td>
          <td class="p-2.5 font-medium text-foreground"><strong>মহাজাগতিক ও সার্বজনীন:</strong> সূর্য, চন্দ্র, নক্ষত্র, পর্বত, বৃক্ষ ও মানুষের ছায়াও সিজদারত (১৩:১৫, ২২:১৮)।</td>
          <td class="p-2.5 text-muted-foreground">কেবলমাত্র মানুষের কপাল ও নাক মাটিতে ঠেকিয়ে শারীরিক প্রণিপাত।</td>
          <td class="p-2.5 text-muted-foreground">অহুর মাজদা ও পবিত্র সৃষ্টির প্রতি ভক্তি, শ্রদ্ধার্ঘ্য ও আনুগত্যের মাথা নত।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 1 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      “নামাজ” কুরআনের শব্দ নয়
    </h2>
  </div>

  <p>
    ফারসি <em>namāz</em> শব্দটি কুরআনের আরবি শব্দ নয়। কুরআনে ব্যবহৃত হয়েছে <strong class="font-arabic text-primary text-base">صَلَاة</strong> এবং তার বহুবচন <strong class="font-arabic text-primary text-base">صَلَوَات</strong>।
  </p>

  <p>যেমন সূরা আল-বাকারায় বলা হয়েছে:</p>

  <!-- Verse Blockquote Card 1 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Wa aqīmuṣ-ṣalāta wa ātuz-zakāta warka‘ū ma‘ar-rāki‘īn)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “সালাত প্রতিষ্ঠা করো, যাকাত প্রদান করো এবং রুকূকারীদের সঙ্গে রুকূ করো।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আল-বাকারা (২:৪৩)
      </span>
    </div>
  </div>

  <p>
    এখানে লক্ষ করার মতো বিষয় হলো, কুরআন বলেনি “নামাজ পড়ো”। ব্যবহৃত শব্দ হলো <strong class="font-arabic text-primary">أَقِيمُوا الصَّلَاةَ</strong>, অর্থাৎ <strong>সালাতকে প্রতিষ্ঠা করো</strong>।
  </p>

  <!-- Root Breakdown Card -->
  <div class="p-4 rounded-xl border border-border bg-card space-y-2 font-sans my-4 shadow-2xs">
    <div class="flex items-center justify-between">
      <span class="font-arabic font-bold text-lg text-primary">أَقِيمُوا (আকীমূ)</span>
      <span class="text-xs font-mono px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">ق و م</span>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      এখানে <strong class="font-arabic text-primary">أَقِيمُوا</strong> এসেছে <strong class="font-arabic text-[#b88e58] dark:text-[#ecd599]">ق و م (ক্বাফ-ওয়াও-মীম)</strong> মূল থেকে। একই মূল থেকে <strong class="font-arabic text-primary">قيام (কিয়াম)</strong>। মূল ধারণার মধ্যে দাঁড়ানো, প্রতিষ্ঠিত করা, স্থাপন করা, কোনো অবস্থাকে কার্যকর রাখা ইত্যাদি অর্থ রয়েছে।
    </p>
    <p class="text-xs sm:text-sm text-foreground font-semibold">
      💡 অতএব <em>إقامة الصلاة</em>-কে কেবল “নামাজ পড়া” বলে অনুবাদ করলে কুরআনিক ক্রিয়াটির অর্থের একটি অত্যন্ত গুরুত্বপূর্ণ ও প্রাতিষ্ঠানিক অংশ হারিয়ে যেতে পারে।
    </p>
  </div>
</div>

<!-- Section 2 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সালাতের বহুবচন: صَلَوَات
    </h2>
  </div>

  <p>কুরআনে সালাতের বহুবচনও এসেছে:</p>

  <!-- Verse Blockquote Card 2 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      حَـٰفِظُوا۟ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلْوُسْطَىٰ وَقُومُوا۟ لِلَّهِ قَـٰنِتِينَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Ḥāfiẓū ‘alaṣ-ṣalawāti waṣ-ṣalātil-wusṭā wa qūmū lillāhi qānitīn)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “সালাওয়াতসমূহ এবং মধ্যবর্তী সালাত সংরক্ষণ করো এবং আল্লাহর জন্য ক্বানিত অবস্থায় দাঁড়াও।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আল-বাকারা (২:২৩৮)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong class="font-arabic text-primary">الصَّلَوَاتِ</strong> বহুবচন এবং একই আয়াতে <strong class="font-arabic text-primary">قُومُوا</strong> বা দাঁড়ানোর নির্দেশও আছে।
  </p>

  <p>
    কিন্তু এখান থেকে সরাসরি ধরে নেওয়া যায় না যে <em>সালাওয়াত = আজকের প্রচলিত পাঁচ ওয়াক্ত নামাজ</em>। কারণ কুরআনের শব্দের অর্থ নির্ধারণ করতে হলে তার সমস্ত ব্যবহার দেখতে হয়। একটি পরবর্তী ধর্মীয় পরিভাষাকে কুরআনের প্রতিটি ব্যবহারের ওপর বসিয়ে দেওয়া কুরআনিক শব্দতত্ত্বের পদ্ধতি নয়।
  </p>
</div>

<!-- Section 3 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সালাত কি কেবল একটি শারীরিক নামাজ?
    </h2>
  </div>

  <p>এখানে বিষয়টি আরও গুরুত্বপূর্ণ।</p>

  <p>
    কুরআনে সালাতের সঙ্গে রুকূ, সিজদা ও কিয়ামের সম্পর্ক রয়েছে। তাই সালাতকে সম্পূর্ণভাবে কোনো শারীরিক প্রকাশহীন বিমূর্ত ধারণা বলা ঠিক হবে না। কিন্তু একই সঙ্গে রুকূ ও সিজদাকে সর্বত্র মানুষের নামাজের নির্দিষ্ট অঙ্গভঙ্গি হিসেবে ধরলেও কুরআনের সঙ্গে গুরুতর অর্থগত সমস্যা তৈরি হয়।
  </p>

  <div class="p-4 rounded-xl border border-destructive/30 bg-destructive/5 space-y-2 font-sans my-3">
    <p class="text-xs sm:text-sm text-foreground font-semibold">
      ⚠️ কারণ কুরআন এমন সব সত্তার সিজদার কথা বলে, যারা মানুষের মতো নামাজের শারীরিক অঙ্গভঙ্গি করতে পারে না।
    </p>
  </div>
</div>

<!-- Section 4 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সূর্য, চন্দ্র ও ছায়াও সিজদা করে
    </h2>
  </div>

  <p>কুরআন বলছে:</p>

  <!-- Verse Blockquote Card 3 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      وَلِلَّهِ يَسْجُدُ مَن فِي السَّمَاوَاتِ وَالْأَرْضِ طَوْعًا وَكَرْهًا وَظِلَٰلُهُم بِالْغُدُوِّ وَالْآصَالِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Wa lillāhi yasjudu man fis-samāwāti wal-arḍi ṭaw‘aw-wa karhaw-wa ẓilāluhum bil-ghuduwwi wal-āṣāl)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “আকাশমণ্ডলী ও পৃথিবীতে যারা আছে, তারা স্বেচ্ছায় অথবা অনিচ্ছায় আল্লাহর অধীন হয় এবং তাদের ছায়াগুলোও সকাল ও সন্ধ্যায়।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আর-রাদ (১৩:১৫)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong class="font-arabic text-primary">يَسْجُدُ (ইয়াসজুদু)</strong> এসেছে <strong class="font-arabic text-[#b88e58] dark:text-[#ecd599]">س ج د (সীন-জীম-দাল)</strong> মূল থেকে।
  </p>

  <p>
    সাধারণভাবে <em>سجود</em>-কে “সিজদা” বলা হয়। কিন্তু এই আয়াতে শুধু মানুষ নয়, আকাশ ও পৃথিবীর সবকিছু এবং তাদের ছায়া সিজদা করছে।
  </p>

  <!-- Logic Checklist -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-sans text-xs sm:text-sm">
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="text-destructive font-bold">১. ছায়ার কপাল:</span>
      <p class="text-muted-foreground mt-1">ছায়ার কোনো কপাল বা শারীরিক অবয়ব নেই।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="text-destructive font-bold">২. শারীরিক অঙ্গভঙ্গি:</span>
      <p class="text-muted-foreground mt-1">ছায়া কোনো মসজিদে গিয়ে দাঁড়ায় না, রুকূ করে না, মাটিতে কপাল রাখে না।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="text-primary font-bold">৩. কুরআনিক তাৎপর্য:</span>
      <p class="text-muted-foreground mt-1">অতএব সিজদা এখানে নির্ধারিত ব্যবস্থার কাছে সম্পূর্ণ আত্মসমর্পণ ও অধীনতা।</p>
    </div>
  </div>

  <p>
    তাহলে এখানে সিজদা কী? কুরআনের এই ব্যবহারই আমাদের বাধ্য করে শব্দটির বিস্তৃত অর্থ অনুসন্ধান করতে। এখানে সিজদাকে অধীন হওয়া, নত হওয়া, নির্ধারিত ব্যবস্থার কাছে আত্মসমর্পণ করা বা মেনে নেওয়া অর্থে বোঝা অনেক বেশি সামঞ্জস্যপূর্ণ। কুরআনের একটি প্রচলিত অনুবাদও ১৩:১৫-এ <em>bow down in submission</em> অর্থ ব্যবহার করেছে।
  </p>

  <p class="font-semibold text-foreground">
    অর্থাৎ, শারীরিকভাবে নত হওয়া সুজূদের একটি প্রকাশ হতে পারে, কিন্তু সিজদার অর্থ কেবল কপাল মাটিতে রাখা নয়।
  </p>
</div>

<!-- Section 5 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৫</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সূর্য, চন্দ্র, নক্ষত্র, পর্বত ও বৃক্ষের সিজদা
    </h2>
  </div>

  <p>আরও স্পষ্টভাবে কুরআন বলছে:</p>

  <!-- Verse Blockquote Card 4 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      أَلَمْ تَرَ أَنَّ ٱللَّهَ يَسْجُدُ لَهُۥ مَن فِي ٱلسَّمَـٰوَٰتِ وَمَن فِي ٱلْأَرْضِ وَٱلشَّمْسُ وَٱلْقَمَرُ وَٱلنُّجُومُ وَٱلْجِبَالُ وَٱلشَّجَرُ وَٱلدَّوَآبُّ وَكَثِيرٌۭ مِّنَ ٱلنَّاسِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Alam tara annallāha yasjudu lahū man fis-samāwāti wa man fil-arḍi wash-shamsu wal-qamaru wan-nujūmu wal-jibālu wash-shajaru wad-dawābbu wa kathīrum minan-nās)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “তুমি কি দেখ না, আল্লাহর অধীন হয় যারা আকাশমণ্ডলীতে এবং যারা পৃথিবীতে, এবং সূর্য, চন্দ্র, নক্ষত্রমণ্ডলী, পর্বত, বৃক্ষ, জীবজন্তু এবং মানুষের অনেকেই?”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আল-হাজ্জ (২২:১৮)
      </span>
    </div>
  </div>

  <p>এখানে সিজদাকারীদের মহাজাগতিক তালিকায় রয়েছে:</p>

  <!-- Cosmic Entities Badges -->
  <div class="flex flex-wrap gap-2 my-3 font-sans text-xs">
    <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-bold border border-primary/20">☀️ সূর্য (الشَّمْس)</span>
    <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-bold border border-primary/20">🌙 চন্দ্র (الْقَمَر)</span>
    <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-bold border border-primary/20">✨ নক্ষত্রমণ্ডলী (النُّجُوم)</span>
    <span class="px-3 py-1 rounded-full bg-[#b88e58]/15 text-[#b88e58] dark:text-[#ecd599] font-bold border border-[#b88e58]/30">🏔️ পর্বত (الْجِبَال)</span>
    <span class="px-3 py-1 rounded-full bg-[#b88e58]/15 text-[#b88e58] dark:text-[#ecd599] font-bold border border-[#b88e58]/30">🌳 বৃক্ষ (الشَّجَر)</span>
    <span class="px-3 py-1 rounded-full bg-muted text-foreground font-bold border border-border">🐾 জীবজন্তু (الدَّوَابّ)</span>
    <span class="px-3 py-1 rounded-full bg-muted text-foreground font-bold border border-border">👥 মানুষের অনেকেই (كَثِيرٌ مِّنَ النَّاس)</span>
  </div>

  <p>
    এই সমস্ত সত্তার জন্য সিজদার একই শারীরিক সংজ্ঞা প্রয়োগ করা যায় না। মানুষ চাইলে কপাল মাটিতে রাখতে পারে। কিন্তু সূর্য কীভাবে কপাল মাটিতে রাখবে? পর্বত কীভাবে নামাজের মতো সিজদা করবে? বৃক্ষ কীভাবে সেই একই physical posture গ্রহণ করবে?
  </p>
  <p class="font-semibold text-primary">
    তাই কুরআনের নিজস্ব ব্যবহারে সিজদা একটি বৃহত্তর ও মহাজাগতিক ধারণা।
  </p>
</div>

<!-- Section 6 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৬</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সূর্য ও চন্দ্রের সিজদা এবং মহাজাগতিক ফ্রেমওয়ার্ক
    </h2>
  </div>

  <p>কুরআন আরও বলে:</p>

  <!-- Verse Blockquote Card 5 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      ٱلشَّمْسُ وَٱلْقَمَرُ بِحُسْبَانٍ ۝ وَٱلنَّجْمُ وَٱلشَّجَرُ يَسْجُدَانِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Ash-shamsu wal-qamaru bi-ḥusbān. Wan-najmu wash-shajaru yasjudān.)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “সূর্য ও চন্দ্র নির্ধারিত হিসাবের অধীন; এবং নক্ষত্র/তৃণলতা ও বৃক্ষ সিজদা করে।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আর-রহমান (৫৫:৫–৬)
      </span>
    </div>
  </div>

  <p>
    এখানে সূর্য ও চন্দ্র হিসাবের অধীন, আর নক্ষত্র ও বৃক্ষ সিজদার অধীন। এই ধারাবাহিকতা কুরআনের একটি অত্যন্ত গুরুত্বপূর্ণ semantic framework তৈরি করে:
  </p>

  <!-- Flow diagram -->
  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 flex items-center justify-center gap-3 sm:gap-6 font-sans text-xs sm:text-sm font-bold text-primary my-3">
    <span>নির্ধারিত ব্যবস্থা (حسبان)</span>
    <span>➔</span>
    <span>অধীনতা (خضوع)</span>
    <span>➔</span>
    <span>সিজদা (سجود)</span>
  </div>

  <p>
    সুতরাং সিজদাকে কেবল মানুষের নামাজের posture বানালে এই কুরআনিক সামগ্রিক সম্পর্কটি হারিয়ে যায়।
  </p>
</div>

<!-- Section 7 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৭</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ছায়ার সিজদা ও সুজূদের অর্থক্ষেত্র
    </h2>
  </div>

  <p>আরও একটি দ্ব্যর্থহীন আয়াত:</p>

  <!-- Verse Blockquote Card 6 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      أَوَلَمْ يَرَوْا إِلَىٰ مَا خَلَقَ ٱللَّهُ مِن شَيْءٍ يَتَفَيَّؤُا۟ ظِلَٰلُهُۥ عَنِ ٱلْيَمِينِ وَٱلشَّمَآئِلِ سُجَّدًۭا لِّلَّهِ وَهُمْ دَٰخِرُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Awa lam yaraw ilā mā khalaqallāhu min shay’iy-yatafayya’u ẓilāluhū ‘anil-yamīni wash-shamā’ili sujjadal-lillāhi wa hum dākhirūn)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “তারা কি আল্লাহর সৃষ্ট কোনো কিছুর দিকে তাকায় না, যার ছায়াগুলো ডান ও বাম দিকে সরে যায়, আল্লাহর প্রতি সিজদারত অবস্থায় এবং অবনত হয়ে?”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আন-নাহল (১৬:৪৮)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong class="font-arabic text-primary">سُجَّدًا (সুজ্জাদান)</strong> ব্যবহার করা হয়েছে ছায়ার জন্য। ছায়ার সিজদা হলো তার নিজস্ব প্রাকৃতিক নিয়মের অধীন থাকা। সূর্যের অবস্থান পরিবর্তিত হলে ছায়ার অবস্থান পরিবর্তিত হয়। এটি কোনো কৃত্রিম religious ceremony নয়।
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-2 font-sans my-3">
    <p class="text-xs sm:text-sm font-semibold text-foreground">
      অন্বেষণীয় সত্য: কুরআনের <em>semantic field</em>-এ সিজদার একটি মৌলিক ধারণা হলো—<strong>নিজের ইচ্ছা বা অস্তিত্বকে একটি উচ্চতর নির্ধারিত ঐশী কর্তৃত্বের অধীন করা।</strong>
    </p>
    <p class="text-xs sm:text-sm text-muted-foreground">
      মানুষের ক্ষেত্রে এর সচেতন প্রকাশ থাকতে পারে। অন্য সৃষ্টির ক্ষেত্রে তা তাদের সৃষ্টিগত নিয়ম নিখুঁতভাবে মেনে চলার মাধ্যমে প্রকাশিত হয়।
    </p>
  </div>
</div>

<!-- Section 8 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৮</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      মানুষের সিজদা ও রুকূর সঠিক অবস্থান
    </h2>
  </div>

  <p>এখানে একটি সুস্পষ্ট পার্থক্য চিহ্নিত করা জরুরি। কুরআন মানুষকে বলে:</p>

  <!-- Verse Blockquote Card 7 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      يَا أَيُّهَا الَّذِينَ آمَنُوا ارْكَعُوا وَاسْجُدُوا
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Yā ayyuhalladhīna āmanur-ka‘ū was-judū)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “হে যারা ঈমান গ্রহণ করেছ, রুকূ করো এবং সিজদা করো।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আল-হাজ্জ (২২:৭৭)
      </span>
    </div>
  </div>

  <p>
    সুতরাং মানুষের ক্ষেত্রে রুকূ ও সিজদার শারীরিক প্রকাশ থাকার সম্ভাবনা অস্বীকার করা যায় না। কিন্তু একটি শারীরিক প্রকাশকে পুরো শব্দের একমাত্র অর্থ ধরে নেওয়া এবং শব্দটির কুরআনিক বিশালতাকে সেই একটিমাত্র posture-এর মধ্যে সীমাবদ্ধ করা এক জিনিস নয়।
  </p>

  <p>
    এখানে বলা যেতে পারে: <strong>শারীরিক সিজদা হলো সুজূদের একটি বহিঃপ্রকাশ।</strong> কিন্তু <em>“সিজদা = শুধুই কপাল মাটিতে রাখা”</em>—এটি কুরআনের সব ব্যবহারের সঙ্গে সামঞ্জস্যপূর্ণ নয়।
  </p>

  <p>
    একইভাবে রুকূর ক্ষেত্রে <strong class="font-arabic text-primary">ر ك ع (রা-কাফ-আইন)</strong> মূলের সঙ্গে নত হওয়া বা অবনত হওয়ার ধারণা যুক্ত। কুরআনে রুকূ ও সিজদা পাশাপাশি ব্যবহৃত হয়েছে:
  </p>

  <div class="p-3.5 rounded-xl border border-border bg-card font-sans text-xs sm:text-sm space-y-1">
    <p>• <strong class="font-arabic text-primary">وَٱلرَّٰكِعُونَ ٱلسَّـٰجِدُونَ</strong> — “রুকূকারীগণ, সিজদাকারীগণ।” (সূরা আত-তাওবা ৯:১১২)</p>
    <p>• <strong class="font-arabic text-primary">وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ</strong> — “রুকূকারীদের সঙ্গে রুকূ করো।” (সূরা আল-বাকারা ২:৪৩)</p>
  </div>

  <p>
    অতএব মানুষের ক্ষেত্রে রুকূর শারীরিক প্রকাশ কুরআনের সঙ্গে সামঞ্জস্যপূর্ণ। কিন্তু রুকূকে কেবল পরবর্তী নামাজের নির্দিষ্ট posture-এর technical name ধরে নেওয়া হলে শব্দটির বৃহত্তর আধ্যাত্মিক ও সামাজিক বিনম্রতার অর্থ হারিয়ে যেতে পারে।
  </p>
</div>

<!-- Section 9 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৯</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      কিয়াম এবং إقامة الصلاة
    </h2>
  </div>

  <p>কুরআনে নির্দেশ এসেছে:</p>

  <!-- Verse Blockquote Card 8 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      وَقُومُوا۟ لِلَّهِ قَـٰنِتِينَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Wa qūmū lillāhi qānitīn)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “এবং আল্লাহর জন্য ক্বানিত (একনিষ্ঠ আনুগত্যশীল) অবস্থায় দাঁড়াও।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আল-বাকারা (২:২৩৮)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong class="font-arabic text-primary">قُومُوا</strong> এসেছে <strong class="font-arabic text-[#b88e58] dark:text-[#ecd599]">ق و م</strong> মূল থেকে। একই মূলের আরেকটি রূপ <strong class="font-arabic text-primary">أَقِيمُوا</strong>, যেমন: <strong class="font-arabic text-primary">أَقِيمُوا الصَّلَاةَ</strong> (সালাত প্রতিষ্ঠা করো)।
  </p>

  <p>
    সুতরাং <em>قيام</em> বা দাঁড়ানো কুরআনিক ব্যবস্থার অংশ হতে পারে, কিন্তু <em>إقامة الصلاة</em>-কে কেবল “নামাজ পড়া” অনুবাদ করলে “প্রতিষ্ঠা”র মৌলিক নীতিগত ও সামাজিক দাবিটি বিলুপ্ত হয়ে যায়।
  </p>
</div>

<!-- Section 10 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১০</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ইতিহাসের সাক্ষ্য: প্রাচীন জরথুস্ত্রীয় প্রার্থনার ৫টি গাহ (Gāh)
    </h2>
  </div>

  <p>কুরআনের শব্দতত্ত্বের পাশাপাশি ইতিহাসও একটি চমকপ্রদ ও গুরুত্বপূর্ণ প্রশ্ন তোলে।</p>

  <p>
    ইসলামের আবির্ভাবের বহু আগে প্রাচীন ইরানীয় বা জরথুস্ত্রীয় ধর্মীয় ঐতিহ্যে নির্দিষ্ট সময়ে প্রার্থনার সুনির্দিষ্ট ব্যবস্থা ছিল। Avesta-ভিত্তিক <strong>Khordeh Avesta</strong>-তে দিনের পাঁচটি <strong>Gāh</strong> বা সময়পর্বের জন্য পৃথক পৃথক prayer dedication রয়েছে:
  </p>

  <!-- 5 Gahs Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-4 font-sans text-xs sm:text-sm">
    <div class="p-4 rounded-xl border border-border bg-card space-y-1">
      <div class="flex items-center justify-between">
        <span class="font-bold text-primary">১. Hāwan Gāh</span>
        <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">ভোর/সকাল</span>
      </div>
      <p class="text-muted-foreground">সূর্যোদয় থেকে মধ্যাহ্ন পর্যন্ত নির্ধারিত প্রার্থনাকাল।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1">
      <div class="flex items-center justify-between">
        <span class="font-bold text-primary">২. Rapithwin Gāh</span>
        <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">দুপুর</span>
      </div>
      <p class="text-muted-foreground">মধ্যাহ্ন থেকে মধ্য-বিকাল পর্যন্ত সময়পর্ব।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1">
      <div class="flex items-center justify-between">
        <span class="font-bold text-primary">৩. Uzerin Gāh</span>
        <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">বিকাল</span>
      </div>
      <p class="text-muted-foreground">মধ্য-বিকাল থেকে সূর্যাস্ত পর্যন্ত সময়পর্ব।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1">
      <div class="flex items-center justify-between">
        <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">৪. Aiwisruthrem Gāh</span>
        <span class="text-xs px-2 py-0.5 rounded bg-[#b88e58]/15 text-[#b88e58] dark:text-[#ecd599]">সন্ধ্যা</span>
      </div>
      <p class="text-muted-foreground">সূর্যাস্ত থেকে মধ্যরাত পর্যন্ত সময়পর্ব।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1">
      <div class="flex items-center justify-between">
        <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">৫. Ushahin Gāh</span>
        <span class="text-xs px-2 py-0.5 rounded bg-[#b88e58]/15 text-[#b88e58] dark:text-[#ecd599]">শেষরাত</span>
      </div>
      <p class="text-muted-foreground">মধ্যরাত থেকে ভোর (ঊষা) পর্যন্ত সময়পর্ব।</p>
    </div>
  </div>

  <p>
    প্রাচীন আভেস্তান পাঠের আধুনিক সংকলনেও এই পাঁচটি Gāh-এর জন্য পৃথক dedication রয়েছে। অর্থাৎ ইসলামের আগেই ইরানীয় ধর্মীয় ঐতিহ্যে দিনের বিভিন্ন সময়কে প্রার্থনার সঙ্গে যুক্ত করার একটি সুসংগঠিত কাঠামো কার্যকর ছিল।
  </p>
</div>

<!-- Section 11 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      জরথুস্ত্রীয় প্রার্থনায় শুদ্ধিকরণ, দিকমুখিতা ও শারীরিক অঙ্গভঙ্গি
    </h2>
  </div>

  <p>এখানেই সাদৃশ্যের স্তরটি আরও চমকপ্রদ হয়ে ওঠে:</p>

  <p>
    Zoroastrian <strong>Kusti ritual</strong>-এর বর্ণনায় প্রথমেই ceremonial ablution বা শুদ্ধিকরণের (পদ্যব) কথা আসে। এরপর ব্যক্তি দিনের বেলায় সূর্যের দিকে, আর রাতে আলো বা চাঁদের দিকে মুখ করে দাঁড়ায় এবং Kusti ritual সম্পন্ন করে।
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-2 font-sans my-3">
    <div class="text-xs sm:text-sm font-bold text-primary">
      উপাদানসমূহের ধারাবাহিক বিন্যাস:
    </div>
    <div class="flex flex-wrap gap-2 text-xs">
      <span class="px-2.5 py-1 rounded bg-muted">১. শুদ্ধিকরণ (Ablution)</span>
      <span class="px-2.5 py-1 rounded bg-muted">➔ ২. নির্দিষ্ট সময় (Gāh)</span>
      <span class="px-2.5 py-1 rounded bg-muted">➔ ৩. নির্দিষ্ট দিক (সূর্য/আলো)</span>
      <span class="px-2.5 py-1 rounded bg-muted">➔ ৪. সোজা দাঁড়ানো</span>
      <span class="px-2.5 py-1 rounded bg-muted">➔ ৫. প্রার্থনা ও অঙ্গভঙ্গি</span>
    </div>
  </div>

  <p>
    এগুলো ইসলামী নামাজের সঙ্গে তুলনা করার মতো যথেষ্ট শক্তিশালী বৈশিষ্ট্য। তবে সাদৃশ্য পাওয়া মানেই সরাসরি ধার করা প্রমাণিত হয় না—সেটি স্বতন্ত্র ঐতিহাসিক পর্যালোচনার দাবি রাখে।
  </p>

  <h3 class="text-base font-bold text-foreground mt-4 font-sans">হাত কীভাবে রাখত?</h3>
  <p>
    এখানে অত্যন্ত সতর্ক থাকা প্রয়োজন। প্রাচীন জরথুস্ত্রীয় প্রার্থনায় আজকের মুসলিম নামাজের মতো ডান হাতের ওপর বাম হাত রেখে বুক বা নাভির কাছে হাত বাঁধা ছিল—এমন কোনো নির্ভরযোগ্য প্রমাণ পাওয়া যায় না। বরং Kusti ritual-এর বর্ণনায় ব্যক্তি Kusti হাতে ধরে দাঁড়ায় এবং নির্দিষ্ট স্থানে নত হয় ও দড়িটি কপালের দিকে তোলে।
  </p>
  <p>
    ড. জে. জে. মোদী (J. J. Modi)-র গবেষণায় জরথুস্ত্রীয় ধর্মীয় আচারের প্রতীকী অর্থ ব্যাখ্যা করতে হাঁটু গাড়া, মাথা নত করা এবং হাত আকাশের দিকে তোলার কথাও উল্লেখ করা হয়েছে। সেখানে এসব অঙ্গভঙ্গিকে সেবা, আনুগত্য বা শ্রদ্ধার প্রতীক হিসেবে ব্যাখ্যা করা হয়েছে।
  </p>
  <ul class="list-none space-y-1.5 pl-2 font-sans text-xs sm:text-sm">
    <li>• <strong>হাত বাঁধা:</strong> ইসলামী নামাজের মতো ছিল—এমন কোনো প্রমাণ নেই।</li>
    <li>• <strong>হাত তোলা / উঁচু করা:</strong> জরথুস্ত্রীয় ritual-এ সুনির্দিষ্ট প্রমাণ আছে।</li>
    <li>• <strong>নত হওয়া (Bowing):</strong> প্রত্যক্ষ ঐতিহাসিক প্রমাণ বিদ্যমান।</li>
  </ul>
</div>

<!-- Section 12 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      রুকূ-সিজদার সিকোয়েন্স এবং ওয়াক্তের নামের ভ্রান্তি নিরসন
    </h2>
  </div>

  <p>
    জরথুস্ত্রীয় প্রার্থনায় bowing বা নত হওয়ার প্রমাণ আছে। Kusti ritual-এর সময় নির্দিষ্ট প্রার্থনা পাঠের সঙ্গে নত হওয়ার কথা সরাসরি উল্লেখিত। কিন্তু এখান থেকে এই সিদ্ধান্তে যাওয়া যায় না যে প্রাচীন জরথুস্ত্রীয়রা আজকের মুসলিমদের মতো:
  </p>

  <div class="p-3.5 rounded-xl border border-border bg-card font-sans text-xs sm:text-sm text-center font-bold text-primary my-2">
    কিয়াম ➔ রুকূ ➔ কিয়াম ➔ সিজদা ➔ বৈঠক ➔ সিজদা
  </div>

  <p>
    —এই নির্দিষ্ট গাণিতিক sequence-এ দৈনিক প্রার্থনা করত। এমন পূর্ণাঙ্গ sequence-এর নির্ভরযোগ্য প্রাচীন প্রমাণ আমাদের হাতে নেই।
  </p>

  <p>
    সুতরাং ইতিহাসের ক্ষেত্রে সঠিক বক্তব্য হবে: জরথুস্ত্রীয় প্রার্থনায় দাঁড়ানো, শুদ্ধিকরণ, নির্দিষ্ট সময়, দিকমুখিতা এবং নত হওয়ার মতো আচার ছিল। কিন্তু ইসলামী সালাতের সম্পূর্ণ শারীরিক কাঠামো তাদের কাছ থেকে সরাসরি নেওয়া হয়েছে, এমন দাবি ঐতিহাসিক তথ্যের বিচারে প্রমাণিত নয়।
  </p>

  <h3 class="text-base font-bold text-foreground mt-4 font-sans">ওয়াক্তের নাম কি এক?</h3>
  <p>
    এখানে একটি বহুল প্রচলিত বিভ্রান্তি সংশোধন করা দরকার। জরথুস্ত্রীয় পাঁচটি Gāh-এর নাম: <em>Hāwan, Rapithwin, Uzerin, Aiwisruthrem, Ushahin</em>। এগুলো ফজর, যোহর, আসর, মাগরিব বা ইশা নয়। Avesta-র মূল পাঠে এই পাঁচটি আভেস্তান নামই পাওয়া যায়। অতএব কেউ যদি দাবি করে “Avesta-তে ফজর বা আসরের নাম লেখা আছে”—তবে সেই দাবি সম্পূর্ণ ভিত্তিহীন।
  </p>
  <p>
    বর্তমান Khordeh Avesta সংকলনের সূচিতে <em>Namaz-i chahar nemag</em> নামের একটি প্রার্থনার উল্লেখ থাকলেও তা প্রাচীন আভেস্তান যুগের নয়; বরং পরবর্তী মধ্যযুগীয় ফারসি ভাষার স্তরের ফল। কোনো আধুনিক বা মধ্যযুগীয় ফারসি শব্দ দেখে প্রাচীন আভেস্তান যুগে সেই শব্দ ছিল বলে মনে করা পদ্ধতিগত ভুল।
  </p>
</div>

<!-- Section 13 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      তাহলে কুরআনের সালাত কোথায় দাঁড়ায়?
    </h2>
  </div>

  <p>এখানে তিনটি বিষয় সুস্পষ্টভাবে পৃথক করা অত্যন্ত জরুরি:</p>

  <!-- 3 Distinctions Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-sans text-xs sm:text-sm">
    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5">
      <div class="font-bold text-destructive">১. নামাজ (Namāz)</div>
      <p class="text-muted-foreground leading-relaxed">
        কুরআনের শব্দ নয়। এটি পরবর্তী ইরানীয়/ফারসি ভাষাগত পরিবেশের একটি আঞ্চলিক ধর্মীয় পরিভাষা।
      </p>
    </div>

    <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-1.5">
      <div class="font-bold text-primary">২. সালাত (Ṣalāh)</div>
      <p class="text-muted-foreground leading-relaxed">
        <strong class="font-arabic text-primary">صَلَاة</strong> কুরআনের নিজস্ব শব্দ। এর সঙ্গে প্রতিষ্ঠা, সময়, কিয়াম, রুকূ ও সিজদার গভীর অর্থ জড়িয়ে আছে।
      </p>
    </div>

    <div class="p-4 rounded-xl border border-[#b88e58]/30 bg-[#b88e58]/5 space-y-1.5">
      <div class="font-bold text-[#b88e58] dark:text-[#ecd599]">৩. প্রচলিত নামাজ</div>
      <p class="text-muted-foreground leading-relaxed">
        একটি সুসংগঠিত ritual system—যার মধ্যে নির্দিষ্ট সংখ্যা, নির্দিষ্ট ক্রম, নির্দিষ্ট পাঠ এবং অঙ্গভঙ্গি পরবর্তী ঐতিহ্যে রূপ নিয়েছে।
      </p>
    </div>
  </div>

  <h3 class="text-base font-bold text-foreground mt-4 font-sans">সালাতের অর্থ নির্ধারণে সিজদা একটি চাবিকাঠি</h3>
  <p>
    যদি ধরে নেওয়া হয় সিজদা = শুধুই মাটিতে কপাল রাখা, তবে কুরআনের সামনে প্রশ্ন দাঁড়ায়: সূর্য, চন্দ্র, পর্বত, বৃক্ষ ও মানুষের ছায়া কীভাবে সিজদা করে? কুরআন কিন্তু এই প্রশ্নগুলো এড়িয়ে যায়নি; বরং দ্ব্যর্থহীনভাবে বলেছে তারা সবাই সিজদারত।
  </p>
  <ul class="list-none space-y-1 pl-2 font-sans text-xs sm:text-sm">
    <li>• মানুষের ক্ষেত্রে: সচেতন ও শারীরিক আনুগত্যের মাধ্যমে।</li>
    <li>• সূর্যের ক্ষেত্রে: তার নির্ধারিত কক্ষপথ ও গতির মধ্যে।</li>
    <li>• চন্দ্রের ক্ষেত্রে: তার সুনির্দিষ্ট হিসাব ও কলা পরিবর্তনের মধ্যে।</li>
    <li>• বৃক্ষের ক্ষেত্রে: তার স্বভাবগত বৃদ্ধি ও অস্তিত্বের স্থিতিতে।</li>
    <li>• ছায়ার ক্ষেত্রে: আলোর বিপরীতে তার নিয়ন্ত্রিত পরিবর্তনে।</li>
  </ul>
  <p class="font-semibold text-foreground">
    অতএব সিজদার মূল অর্থ হলো <strong>অধীনতা ও ঐশী কর্তৃত্ব মেনে নেওয়া</strong>; শারীরিক নত হওয়া কেবল মানুষের ক্ষেত্রে তার একটি সম্ভাব্য বহিঃপ্রকাশ মাত্র।
  </p>
</div>

<!-- Section 14 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      কুরআনের মানদণ্ডে পরীক্ষা ও উপসংহার
    </h2>
  </div>

  <p>কুরআন তাদাব্বুরের চিরন্তন মানদণ্ড নির্ধারণ করে দিয়েছে:</p>

  <!-- Verse Blockquote Card 9 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Afa-lā yatadabbarūnal-Qur’ān, wa law kāna min ‘indi ghayrillāhi lawajadū fīhikh-tilāfan kathīrā)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও কাছ থেকে হতো, তবে তারা এতে বহু অসঙ্গতি পেত।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আন-নিসা (৪:৮২)
      </span>
    </div>
  </div>

  <p>
    এই অলঙ্ঘনীয় নীতিই এখানে প্রয়োগ করা যায়: <strong>কোনো একটি শব্দের এমন অর্থ গ্রহণ করা উচিত নয়, যা কুরআনের অন্য আয়াতে গিয়ে অর্থগত সংঘর্ষ তৈরি করে।</strong>
  </p>

  <p>
    যদি সিজদাকে সব জায়গায় কেবল মানুষের নামাজের physical posture মনে করা হয়, তবে সূর্য, চন্দ্র, পর্বত ও ছায়ার সিজদা ব্যাখ্যা করা অসম্ভব হয়ে পড়ে। কিন্তু যদি সিজদার মূল চেতনা হয় সার্বভৌম ক্ষমতার কাছে আত্মসমর্পণ ও নির্ধারিত ব্যবস্থার আনুগত্য, তবে কুরআনের সমস্ত আয়াত এক অপূর্ব সামঞ্জস্যে গ্রথিত হয়।
  </p>

  <!-- Final Concluding Takeaway Box -->
  <div class="p-6 rounded-2xl bg-gradient-to-br from-[#b88e58]/15 via-card to-background border-2 border-[#b88e58]/40 shadow-xs space-y-3 font-sans my-6">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span>✨</span>
      <span>গবেষণার চূড়ান্ত সারসংক্ষেপ ও বার্তা</span>
    </div>
    <ul class="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
      <li>• “নামাজ” এবং “সালাত”কে শুরুতেই একই শব্দ ধরে নিলে গভীর গবেষণার দুয়ার রুদ্ধ হয়ে যায়। কুরআনে নামাজ নেই; আছে <strong class="font-arabic text-primary">صَلَاة</strong> এবং <strong class="font-arabic text-primary">صَلَوَات</strong>।</li>
      <li>• কুরআনে কিয়াম, রুকূ ও সিজদা আছে—কিন্তু সিজদা কেবল মানুষের কপাল মাটিতে রাখার নাম নয়; এটি সমগ্র সৃষ্টির সৃষ্টিগত অধীনতা ও আত্মসমর্পণের বিশ্বজনীন নাম।</li>
      <li>• নির্দিষ্ট সময়ে প্রার্থনা, শুদ্ধিকরণ ও নত হওয়া ইসলামের আবির্ভাবের আগেও প্রাচীন পারস্যে বিদ্যমান ছিল; ফলে এগুলোকে ইসলামের একচেটিয়া উদ্ভাবন বলা যায় না। তবে সেখান থেকে সরাসরি ইসলাম ধার করেছে—এমন দাবিও প্রমাণের অতিরিক্ত।</li>
      <li>• কুরআনের সালাত কী, এবং তার কতটা ঐতিহ্যিক নামাজে প্রতিফলিত হয়েছে—তা জানতে হলে কুরআনের শব্দমূল, ব্যাকরণ ও ঐতিহাসিক তথ্যকে নিরপেক্ষভাবে পাশাপাশি রেখে তাদাব্বুর করতে হবে।</li>
    </ul>
    <div class="pt-3 border-t border-[#b88e58]/30 text-center">
      <p class="text-sm sm:text-base font-bold text-[#b88e58] dark:text-[#ecd599] font-serif italic">
        “অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড।”
      </p>
    </div>
  </div>
</div>

</div>`;

console.log("Starting injection into static files...");

// 1. Update src/lib/staticArticlesMeta.ts
const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
let metaContent = fs.readFileSync(metaPath, "utf-8");

const newMetaObj = {
  id: ARTICLE_ID,
  slug: SLUG,
  title_bn: TITLE_BN,
  title_en: TITLE_EN,
  excerpt_bn: EXCERPT_BN,
  excerpt_en: EXCERPT_EN,
  cover_image_url: null,
  published: true,
  published_at: PUBLISHED_AT,
  created_at: PUBLISHED_AT,
  updated_at: PUBLISHED_AT,
  tags: TAGS,
  author_id: AUTHOR.id,
  category_id: CATEGORY.id,
  category_ids: CATEGORIES.map(c => c.id),
  author: AUTHOR,
  category: CATEGORY,
  categories: CATEGORIES
};

const metaInsertIndex = metaContent.indexOf("export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n");
if (metaInsertIndex === -1) {
  throw new Error("Could not find STATIC_ARTICLES_META start");
}

const metaPrefix = metaContent.slice(0, metaInsertIndex + "export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n".length);
const metaRest = metaContent.slice(metaInsertIndex + "export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n".length);

const formattedMeta = JSON.stringify(newMetaObj, null, 2) + ",\n";
fs.writeFileSync(metaPath, metaPrefix + formattedMeta + metaRest, "utf-8");
console.log("✅ Successfully prepended to src/lib/staticArticlesMeta.ts");

// 2. Update src/lib/staticArticlesData.ts
const dataPath = path.resolve("src/lib/staticArticlesData.ts");
let dataContent = fs.readFileSync(dataPath, "utf-8");

const newDataObj = {
  ...newMetaObj,
  content_bn: CONTENT_BN,
  content_en: null
};

const dataInsertIndex = dataContent.indexOf("export const STATIC_ARTICLES: StaticArticleData[] = [\n");
if (dataInsertIndex === -1) {
  throw new Error("Could not find STATIC_ARTICLES start");
}

const dataPrefix = dataContent.slice(0, dataInsertIndex + "export const STATIC_ARTICLES: StaticArticleData[] = [\n".length);
const dataRest = dataContent.slice(dataInsertIndex + "export const STATIC_ARTICLES: StaticArticleData[] = [\n".length);

const formattedData = JSON.stringify(newDataObj, null, 2) + ",\n";
fs.writeFileSync(dataPath, dataPrefix + formattedData + dataRest, "utf-8");
console.log("✅ Successfully prepended to src/lib/staticArticlesData.ts");

// 3. Update src/lib/allArticlesNav.ts
const navPath = path.resolve("src/lib/allArticlesNav.ts");
let navContent = fs.readFileSync(navPath, "utf-8");

const newNavItem = {
  id: ARTICLE_ID,
  slug: SLUG,
  title_bn: TITLE_BN,
  title_en: TITLE_EN,
  published_at: PUBLISHED_AT,
  category_id: CATEGORY.id
};

const navInsertIndex = navContent.indexOf("export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n");
if (navInsertIndex === -1) {
  throw new Error("Could not find ALL_ARTICLES_NAV start");
}

const navPrefix = navContent.slice(0, navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);
const navRest = navContent.slice(navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);

const formattedNav = JSON.stringify(newNavItem, null, 2) + ",\n";
fs.writeFileSync(navPath, navPrefix + formattedNav + navRest, "utf-8");
console.log("✅ Successfully prepended to src/lib/allArticlesNav.ts");

console.log("🎉 All files updated successfully!");

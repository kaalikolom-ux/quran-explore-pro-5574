import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "c6601a4b-8d3e-4c91-a7f5-557466010001";
const SLUG = "surah-tahrim-66-1-divine-law";
const TITLE_BN = "আল্লাহর বিধানের সর্বোচ্চতা: সূরা আত-তাহরীম (৬৬:১) এবং নবুওয়াতের মানবিক সীমারেখা";
const TITLE_EN = "Supremacy of Divine Law: Surah At-Tahrim (66:1) and the Human Boundaries of Prophethood";
const EXCERPT_BN =
  "ইসলামের মৌলিক দর্শন অনুযায়ী সার্বভৌমত্ব ও হালাল-হারাম নির্ধারণের একমাত্র অধিকার মহান আল্লাহর। সূরা আত-তাহরীম (৬৬:১), সূরা আন-নাহল (১৬:১১৬), সূরা আবাসা (৮০:১-১০), সূরা আল-আনফাল (৮:৬৭), সূরা আত-তাওবাহ (৯:৪৩) এবং সূরা আল-আহযাব (৩৩:৩৭)-এর আলোকে ওহীর তত্ত্বাবধান ও নবুওয়াতের মানবিক সীমারেখার গভীর বিশ্লেষণ।";
const EXCERPT_EN =
  "In Islamic theology, sovereignty and legislation belong solely to Allah. An in-depth Quranic analysis of Surah At-Tahrim (66:1) alongside Surah An-Nahl (16:116), Abasa (80:1-10), Al-Anfal (8:67), At-Tawbah (9:43), and Al-Ahzab (33:37) examining divine supervision through revelation and the human boundaries of Prophethood.";

const NOW_ISO = new Date().toISOString();
const READING_TIME_MINUTES = 6;

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সূরা আত-তাহরীম ৬৬:১",
  "আল্লাহর বিধান",
  "নবুওয়াত",
  "ওহীর তত্ত্বাবধান",
  "হালাল ও হারাম",
  "আল-ফুরকান",
  "আলম এম.",
  "কুরআন অন্বেষা",
];

const AUTHOR = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn:
    "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en:
    "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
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
  description_bn:
    "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
  description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
  sort_order: 4,
  is_restricted: false,
  show_in_menu: true,
};

const CATEGORIES = [QURANIC_CATEGORY, RESEARCH_CATEGORY];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      কুরআনিক তাদাব্বুর ও নবুওয়াত বিশ্লেষণ
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      সূরা আত-তাহরীম ৬৬:১
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ইসলামের মৌলিক দর্শন অনুযায়ী, সার্বভৌমত্ব ও আইন প্রণয়নের একমাত্র অধিকার মহান আল্লাহর। সৃষ্টিজগতের কোনো সত্তাই—তা তিনি যতই মর্যাদাবান বা নৈকট্যপ্রাপ্ত হন না কেন—আল্লাহর নির্ধারিত বিধানের ঊর্ধ্বে নন। আল-কুরআনের <a href="/surah/66-at-tahrim/1" class="text-primary font-semibold underline decoration-[#d4af37]/60 underline-offset-4 hover:text-[#b88e58] transition-colors">সূরা আত-তাহরীমের</a> প্রথম আয়াতটি এই চিরন্তন সত্যের এক অনন্য ও জীবন্ত দলিল। এই আয়াতের মাধ্যমে আল্লাহ তাআলা কেবল তাঁর প্রিয় নবীকেই সংশোধন করেননি, বরং পুরো মানবজাতি ও মুসলিম উম্মাহর জন্য এক সুস্পষ্ট নীতিমালা প্রতিষ্ঠা করেছেন।
  </p>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      আয়াতের পটভূমি ও মূল বক্তব্য
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা আত-তাহরীমের প্রথম আয়াতে আল্লাহ তাআলা সরাসরি নবী (সা.)-কে সম্বোধন করে বলেন:
  </p>

  <!-- Ayah 66:1 Showcase Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/66-at-tahrim/1" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আত-তাহরীম, ৬৬:১ ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">
        At-Tahrim 66:1
      </span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      يَـٰٓأَيُّهَا ٱلنَّبِىُّ لِمَ تُحَرِّمُ مَآ أَحَلَّ ٱللَّهُ لَكَ ۖ تَبْتَغِى مَرْضَاتَ أَزْوَٰجِكَ ۚ وَٱللَّهُ غَفُورٌۭ رَّحِيمٌۭ
    </p>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “হে নবী! আল্লাহ আপনার জন্য যা হালাল করেছেন, আপনি আপনার স্ত্রীদের সন্তুষ্টি কামনা করে তা কেন হারাম করছেন? আর আল্লাহ অত্যন্ত ক্ষমাশীল, পরম দয়ালু।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/66-at-tahrim/1" class="text-primary font-medium hover:underline">সূরা আত-তাহরীম, ৬৬:১</a>
      </footer>
    </blockquote>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই আয়াতটি নাজিল হয়েছিল নবী (সা.)-এর একটি একান্ত ব্যক্তিগত ও পারিবারিক সিদ্ধান্তকে কেন্দ্র করে। পারিবারিক সম্প্রীতি বজায় রাখা এবং স্ত্রীদের সন্তুষ্ট করার উদ্দেশ্যে তিনি একটি বৈধ (হালাল) বিষয়কে নিজের জন্য নিষিদ্ধ (হারাম) করে নিয়েছিলেন এবং এ বিষয়ে শপথ করেছিলেন। তাঁর এই সিদ্ধান্তের পেছনে কোনো অসৎ উদ্দেশ্য ছিল না; বরং তা ছিল তাঁর কোমল হৃদয় ও পারিবারিক শান্তির আকাঙ্ক্ষার বহিঃপ্রকাশ। কিন্তু তা সত্ত্বেও, আল্লাহর পক্ষ থেকে সরাসরি ওহীর মাধ্যমে এই পদক্ষেপের বিষয়ে প্রশ্ন তোলা হয় এবং পরবর্তী আয়াতে (<a href="/surah/66-at-tahrim/2" class="text-primary font-semibold hover:underline">৬৬:২</a>) শপথ ভঙ্গের কাফফারা আদায়ের বিধান জানিয়ে দেওয়া হয়।
  </p>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কুরআনিক দৃষ্টিভঙ্গিতে এই আয়াতের মৌলিক শিক্ষাসমূহ
    </h2>
  </div>

  <div class="space-y-4">
    <!-- Point ক -->
    <article class="rounded-2xl bg-card border border-[#d4af37]/35 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs border border-[#d4af37]/35 shrink-0 mt-0.5">ক</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          হালাল ও হারাম নির্ধারণের একচ্ছত্র অধিকার আল্লাহর
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        কুরআনের অন্যতম প্রধান নীতি হলো, কোনো কিছুকে হালাল বা হারাম ঘোষণা করার ক্ষমতা কেবল আল্লাহর। কুরআনে স্পষ্ট সতর্কবার্তা দেওয়া হয়েছে:
      </p>
      <blockquote class="p-3.5 sm:p-4 rounded-xl bg-muted/40 border-l-4 border-primary text-sm sm:text-base font-medium text-foreground">
        “তোমাদের জিহ্বা যে মিথ্যা আরোপ করে তার ওপর ভিত্তি করে বলো না যে, এটা হালাল এবং ওটা হারাম...”
        <span class="block text-xs font-sans text-muted-foreground mt-1.5">
          — <a href="/surah/16-an-nahl/116" class="text-primary hover:underline font-medium">সূরা আন-নাহল, ১৬:১১৬</a>
        </span>
      </blockquote>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        নবী (সা.) ব্যক্তিগতভাবে কোনো বৈধ জিনিস গ্রহণ করা থেকে বিরত থাকতে পারেন, কিন্তু সেটিকে স্থায়ীভাবে ‘হারাম’ বা নিষিদ্ধ ঘোষণা করার অধিকার তাঁরও নেই। এই আয়াতটি প্রমাণ করে যে, আল্লাহর রাসূলও আল্লাহর আইন ও বিধানের অধীন, বিধানদাতা নন।
      </p>
    </article>

    <!-- Point খ -->
    <article class="rounded-2xl bg-card border border-[#d4af37]/35 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs border border-[#d4af37]/35 shrink-0 mt-0.5">খ</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          ‘নবী’ সত্তার মানবিক সীমাবদ্ধতা ও ওহীর তত্ত্বাবধান
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        লক্ষণীয় যে, এই আয়াতে আল্লাহ তাঁকে ‘হে রাসূল’ না বলে ‘হে নবী’ (<em class="font-semibold text-primary">ইয়া আইয়ুহান নাবিয়্যু</em>) বলে সম্বোধন করেছেন। কুরআনের পরিভাষায় ‘নবী’ হিসেবে তিনি একজন রক্ত-মাংসের মানুষ, যাঁর আবেগ, অনুভূতি ও পারিবারিক দায়বদ্ধতা রয়েছে (<a href="/surah/18-al-kahf/110" class="text-primary font-semibold hover:underline">সূরা আল-কাহফ, ১৮:১১০</a>)। মানুষ হিসেবে তাঁর ব্যক্তিগত সিদ্ধান্তে সামান্য ত্রুটি বা আবেগের বশবর্তী হয়ে কোনো পদক্ষেপ নেওয়া অস্বাভাবিক নয়। কিন্তু যেহেতু তিনি উম্মতের জন্য অনুসরণীয় আদর্শ (<a href="/surah/33-al-ahzab/21" class="text-primary font-semibold hover:underline">সূরা আল-আহযাব, ৩৩:২১</a>), তাই আল্লাহ তাঁর কোনো ব্যক্তিগত ভুলকেও বিনা সংশোধনে রেখে দেননি। ওহীর মাধ্যমে তাৎক্ষণিক হস্তক্ষেপ করে আল্লাহ প্রমাণ করেছেন যে, তাঁর দ্বীন সম্পূর্ণরূপে মানবিক ত্রুটিমুক্ত এবং ওহীর সরাসরি তত্ত্বাবধানে সুরক্ষিত।
      </p>
    </article>

    <!-- Point গ -->
    <article class="rounded-2xl bg-card border border-[#d4af37]/35 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs border border-[#d4af37]/35 shrink-0 mt-0.5">গ</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          আবেগ বা সম্পর্কের চেয়ে আল্লাহর বিধান অগ্রগণ্য
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        নবী (সা.) তাঁর স্ত্রীদের সন্তুষ্টির জন্য এই পদক্ষেপ নিয়েছিলেন। কিন্তু আল্লাহ এই আয়াতে শিখিয়েছেন যে, পরিবারের সদস্য, সমাজ বা প্রিয়জনদের সন্তুষ্টি অর্জন করতে গিয়ে আল্লাহর নির্ধারিত সীমারেখা পরিবর্তন করা যাবে না। পারস্পরিক সম্পর্কের খাতিরে বৈধকে অবৈধ বা অবৈধকে বৈধ করার কোনো সুযোগ ইসলামে নেই।
      </p>
    </article>
  </div>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৩</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কুরআনের অন্যান্য আয়াতে নবী (সা.)-কে সংশোধনের দৃষ্টান্তসমূহ
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা আত-তাহরীমই একমাত্র উদাহরণ নয়; কুরআনের আরও বেশ কয়েকটি স্থানে আল্লাহ তাআলা নবী (সা.)-এর মানবিক ও ইজতিহাদি (গবেষণামূলক) সিদ্ধান্তকে ওহীর মাধ্যমে সংশোধন করে দিয়েছেন, যা এই নীতিকে আরও সুদৃঢ় করে:
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <!-- Abasa 80:1-10 -->
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/80-abasa/1" class="text-sm font-sans font-bold text-primary hover:underline">সূরা আবাসা (৮০:১-১০) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Abasa 80:1-10</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        মক্কার প্রভাবশালী কুরাইশ নেতাদের ইসলামের দাওয়াত দেওয়ার সময় এক অন্ধ সাহাবি (আবদুল্লাহ ইবনে উম্মে মাকতুম) কিছু জানতে চাইলে নবী (সা.) কিছুটা বিরক্ত হয়ে মুখ ফিরিয়ে নিয়েছিলেন। আল্লাহ তাআলা ওহীর মাধ্যমে এর মৃদু ভর্ৎসনা করে জানিয়ে দেন যে, সামাজিক মর্যাদার চেয়ে সত্যিকারের জ্ঞানপিপাসু ব্যক্তির গুরুত্ব আল্লাহর কাছে অনেক বেশি।
      </p>
    </div>

    <!-- Al-Anfal 8:67 -->
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/8-al-anfal/67" class="text-sm font-sans font-bold text-primary hover:underline">সূরা আল-আনফাল (৮:৬৭) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Al-Anfal 8:67</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        বদরের যুদ্ধে আটককৃত যুদ্ধবন্দীদের হত্যা না করে মুক্তিপণের বিনিময়ে ছেড়ে দেওয়ার সিদ্ধান্ত নিয়েছিলেন নবী (সা.)। কিন্তু তৎকালীন পরিস্থিতির বিচারে আল্লাহ এই সিদ্ধান্তের সমালোচনা করে ওহী নাজিল করেন এবং জানান যে, পৃথিবীতে শত্রুর শক্তি পুরোপুরি নির্মূল করার আগে বন্দী রাখা সমীচীন ছিল না।
      </p>
    </div>

    <!-- At-Tawbah 9:43 -->
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/9-at-tawbah/43" class="text-sm font-sans font-bold text-primary hover:underline">সূরা আত-তাওবাহ (৯:৪৩) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">At-Tawbah 9:43</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        তাবুক যুদ্ধের সময় কিছু মুনাফিক মিথ্যা অজুহাত দেখিয়ে যুদ্ধে না যাওয়ার অনুমতি চাইলে নবী (সা.) তাদের অনুমতি দিয়ে দেন। আল্লাহ তাঁকে সম্বোধন করে বলেন, <em class="text-foreground font-medium">“আল্লাহ আপনাকে ক্ষমা করুন! সত্যবাদীরা আপনার কাছে স্পষ্ট হওয়ার আগে এবং মিথ্যাবাদীদের চেনার আগেই কেন আপনি তাদের অনুমতি দিলেন?”</em>
      </p>
    </div>

    <!-- Al-Ahzab 33:37 -->
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/33-al-ahzab/37" class="text-sm font-sans font-bold text-primary hover:underline">সূরা আল-আহযাব (৩৩:৩৭) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Al-Ahzab 33:37</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        যায়েদ ইবনে হারিসা (রা.)-এর তালাকপ্রাপ্তা স্ত্রী যয়নব (রা.)-কে বিবাহ করার ক্ষেত্রে নবী (সা.) সামাজিক লোকলজ্জা ও সমালোচনার আশঙ্কা করছিলেন। আল্লাহ তাঁকে সংশোধন করে বলেন, <em class="text-foreground font-medium">“আপনি মানুষকে ভয় করছিলেন, অথচ আল্লাহকেই ভয় করা আপনার জন্য অধিকতর সংগত।”</em>
      </p>
    </div>
  </div>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৪</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      এই সংশোধনমূলক আয়াতগুলোর সার্বজনীন তাৎপর্য
    </h2>
  </div>

  <div class="space-y-4">
    <!-- Point ৪.ক -->
    <article class="rounded-2xl bg-card border border-border/80 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-primary/10 text-primary font-sans font-bold text-xs border border-primary/20 shrink-0 mt-0.5">ক</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          ব্যক্তিপূজা ও অতিভক্তির পথ রুদ্ধ করা
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        মানব ইতিহাসে দেখা গেছে, পূর্ববর্তী অনেক জাতি তাদের নবী ও মহাপুরুষদের অতিমানবীয় মর্যাদা দিতে গিয়ে তাঁদেরকে খোদার আসনে বসিয়েছে অথবা তাঁদের প্রতিটি মানবিক কাজকেও ঐশ্বরিক বিধান হিসেবে গণ্য করেছে। কুরআনের এই আয়াতগুলো মুসলিম উম্মাহর জন্য সেই অতিভক্তি ও ব্যক্তিপূজার দরজা চিরতরে বন্ধ করে দিয়েছে। কুরআন নিজেই যখন নবীর সিদ্ধান্তকে সংশোধন করে দেয়, তখন উম্মতের সামনে এটা দিনের আলোর মতো পরিষ্কার হয়ে যায় যে—চূড়ান্ত মানদণ্ড হলো আল্লাহর কিতাব (ফুরকান)। নবীর জীবন ও কর্ম কেবল ততটুকুই অনুসরণীয়, যতটুকু আল্লাহর ওহী দ্বারা অনুমোদিত ও সমর্থিত।
      </p>
    </article>

    <!-- Point ৪.খ -->
    <article class="rounded-2xl bg-card border border-border/80 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-primary/10 text-primary font-sans font-bold text-xs border border-primary/20 shrink-0 mt-0.5">খ</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          আল-কুরআনের ঐশ্বরিক সত্যতা ও স্বচ্ছতার অকাট্য প্রমাণ
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        নিরপেক্ষ ও যৌক্তিক দৃষ্টিতে দেখলে, এই আয়াতগুলো আল-কুরআন যে কোনো মানুষের রচিত গ্রন্থ নয়, তার এক অকাট্য প্রমাণ। কোনো মানুষ যদি নিজের স্বার্থে, নেতৃত্ব প্রতিষ্ঠার জন্য বা নিজের ভাবমূর্তি উজ্জ্বল করার উদ্দেশ্যে কোনো গ্রন্থ রচনা করত, তবে সে কখনোই নিজের ব্যক্তিগত ভুল বা আল্লাহর পক্ষ থেকে পাওয়া সতর্কবার্তা এভাবে চিরস্থায়ীভাবে লিপিবদ্ধ করে রাখত না—যা কিয়ামত পর্যন্ত কোটি কোটি মানুষ ইবাদত হিসেবে তিলাওয়াত করবে। এই স্বচ্ছতা প্রমাণ করে যে, নবী (সা.) কেবল একজন বিশ্বস্ত বার্তাবাহক ছিলেন, যিনি নিজের বিরুদ্ধে যাওয়া ওহীও অক্ষরে অক্ষরে মানুষের কাছে পৌঁছে দিয়েছেন।
      </p>
    </article>
  </div>
</section>

<!-- Conclusion -->
<section class="space-y-5 pt-2">
  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      উপসংহার
    </h2>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      সূরা আত-তাহরীমের প্রথম আয়াত এবং কুরআনের অন্যান্য সংশোধনমূলক আয়াতগুলো আমাদের এই গভীর বোধ দান করে যে, ইসলামে কোনো ব্যক্তির অন্ধ অনুসরণ নয়, বরং নীতি ও বিধানের অনুসরণই মুখ্য। নবী (সা.)-এর মর্যাদা নিঃসন্দেহে সৃষ্টির সেরা, কিন্তু তাঁর সেই মর্যাদার ভিত্তি হলো আল্লাহর বিধানের প্রতি তাঁর পূর্ণ আত্মসমর্পণ। আল্লাহ তাঁকে সংশোধন করে দেওয়ার মাধ্যমে উম্মতকে এই চিরন্তন শিক্ষাই দিয়েছেন যে, দ্বীনের ক্ষেত্রে কোনো ব্যক্তিই বিধানের ঊর্ধ্বে নন; বরং আল্লাহর কিতাব ও তাঁর নির্ধারিত সীমারেখাই হলো চূড়ান্ত ও সর্বোচ্চ কর্তৃপক্ষ।
    </p>
  </div>
</section>

<!-- Referenced Ayahs Hub -->
<section class="space-y-4 pt-4 border-t border-border/70">
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <h3 class="text-lg font-bold font-sans text-foreground">
      নিবন্ধে উল্লিখিত কুরআনিক আয়াতসমূহ
    </h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base list-none pl-0">
      <li><a href="/surah/66-at-tahrim/1" class="text-primary font-medium hover:underline">১. সূরা আত-তাহরীম ৬৬:১–২</a> — হালালকে হারাম করার নিষেধাজ্ঞা</li>
      <li><a href="/surah/16-an-nahl/116" class="text-primary font-medium hover:underline">২. সূরা আন-নাহল ১৬:১১৬</a> — হালাল-হারাম নির্ধারণের একচ্ছত্র অধিকার</li>
      <li><a href="/surah/18-al-kahf/110" class="text-primary font-medium hover:underline">৩. সূরা আল-কাহফ ১৮:১১০</a> — নবীর মানবিক সত্তা ও ওহী</li>
      <li><a href="/surah/33-al-ahzab/21" class="text-primary font-medium hover:underline">৪. সূরা আল-আহযাব ৩৩:২১</a> — উম্মতের জন্য অনুসরণীয় আদর্শ</li>
      <li><a href="/surah/80-abasa/1" class="text-primary font-medium hover:underline">৫. সূরা আবাসা ৮০:১–১০</a> — জ্ঞানপিপাসু সাহাবির মর্যাদা</li>
      <li><a href="/surah/8-al-anfal/67" class="text-primary font-medium hover:underline">৬. সূরা আল-আনফাল ৮:৬৭</a> — বদরের যুদ্ধবন্দী বিষয়ক নির্দেশনা</li>
      <li><a href="/surah/9-at-tawbah/43" class="text-primary font-medium hover:underline">৭. সূরা আত-তাওবাহ ৯:৪৩</a> — তাবুক অভিযানের অব্যাহতি প্রসঙ্গ</li>
      <li><a href="/surah/33-al-ahzab/37" class="text-primary font-medium hover:underline">৮. সূরা আল-আহযাব ৩৩:৩৭</a> — মানুষকে নয়, আল্লাহকে ভয় করা</li>
    </ul>
  </div>
</section>

</div>`;

const CONTENT_EN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      Quranic Contemplation &amp; Prophetic Boundaries
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      Surah At-Tahrim 66:1
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    According to the foundational philosophy of Islam, sovereignty and the authority to legislate belong exclusively to Almighty Allah. No created being—regardless of how honored or close to God—stands above Allah's ordained law. The opening verse of <a href="/surah/66-at-tahrim/1" class="text-primary font-semibold underline decoration-[#d4af37]/60 underline-offset-4 hover:text-[#b88e58] transition-colors">Surah At-Tahrim</a> stands as a living and timeless testimony to this eternal truth. Through this verse, Allah not only corrected His beloved Prophet, but also established an unmistakable principle for humanity and the Muslim Ummah.
  </p>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">1</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Context and Core Message of the Verse
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    In the first verse of Surah At-Tahrim, Allah directly addresses the Prophet (peace be upon him):
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/66-at-tahrim/1" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Surah At-Tahrim, 66:1 ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">
        At-Tahrim 66:1
      </span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      يَـٰٓأَيُّهَا ٱلنَّبِىُّ لِمَ تُحَرِّمُ مَآ أَحَلَّ ٱللَّهُ لَكَ ۖ تَبْتَغِى مَرْضَاتَ أَزْوَٰجِكَ ۚ وَٱللَّهُ غَفُورٌۭ رَّحِيمٌۭ
    </p>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “O Prophet, why do you prohibit [yourself from] what Allah has made lawful for you, seeking the approval of your wives? And Allah is Forgiving and Merciful.”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/66-at-tahrim/1" class="text-primary font-medium hover:underline">Surah At-Tahrim, 66:1</a>
      </footer>
    </blockquote>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    This verse was revealed concerning an intimate personal and domestic decision made by the Prophet. Hoping to maintain harmony and please his wives, he made something lawful (Halal) forbidden (Haram) upon himself and swore an oath to that effect. There was no ill intent behind his choice; rather, it stemmed from his gentle heart and desire for household peace. Nevertheless, direct revelation questioned this step, and the very next verse (<a href="/surah/66-at-tahrim/2" class="text-primary font-semibold hover:underline">66:2</a>) prescribed expiation (kaffarah) for releasing such oaths.
  </p>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">2</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Fundamental Lessons from a Quranic Perspective
    </h2>
  </div>

  <div class="space-y-4">
    <article class="rounded-2xl bg-card border border-[#d4af37]/35 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs border border-[#d4af37]/35 shrink-0 mt-0.5">A</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          Allah's Exclusive Authority Over Halal and Haram
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        A core principle of the Quran is that declaring what is lawful or unlawful belongs solely to Allah. The Quran warns explicitly:
      </p>
      <blockquote class="p-3.5 sm:p-4 rounded-xl bg-muted/40 border-l-4 border-primary text-sm sm:text-base font-medium text-foreground">
        “And do not say about what your tongues assert of untruth, 'This is lawful and this is unlawful,'...”
        <span class="block text-xs font-sans text-muted-foreground mt-1.5">
          — <a href="/surah/16-an-nahl/116" class="text-primary hover:underline font-medium">Surah An-Nahl, 16:116</a>
        </span>
      </blockquote>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        The Prophet may personally abstain from enjoying a lawful thing, yet even he does not possess the right to permanently declare it Haram. This verse demonstrates that the Messenger of Allah is himself subject to Allah's law, not an independent lawgiver above it.
      </p>
    </article>

    <article class="rounded-2xl bg-card border border-[#d4af37]/35 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs border border-[#d4af37]/35 shrink-0 mt-0.5">B</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          Human Limitations of the Prophet and Supervision of Revelation
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        Notably, Allah addresses him here as <em class="font-semibold text-primary">O Prophet (Ya Ayyuhan-Nabiyy)</em> rather than O Messenger. In Quranic terminology, as a human prophet, he is flesh and blood with emotions, feelings, and family responsibilities (<a href="/surah/18-al-kahf/110" class="text-primary font-semibold hover:underline">Surah Al-Kahf, 18:110</a>). Human missteps or emotionally motivated choices in personal life are natural. Yet because he serves as the exemplary model for the community (<a href="/surah/33-al-ahzab/21" class="text-primary font-semibold hover:underline">Surah Al-Ahzab, 33:21</a>), Allah did not leave even a personal error uncorrected—intervening immediately through revelation to preserve the religion completely free from human error.
      </p>
    </article>

    <article class="rounded-2xl bg-card border border-[#d4af37]/35 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs border border-[#d4af37]/35 shrink-0 mt-0.5">C</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          Divine Law Takes Precedence Over Emotion and Relationships
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        The Prophet took this step to satisfy his wives. However, Allah teaches through this verse that seeking the pleasure of family, society, or loved ones can never justify altering the boundaries set by Allah. Islam leaves no room for rendering the lawful unlawful or vice versa for the sake of personal relationships.
      </p>
    </article>
  </div>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">3</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Other Quranic Instances of Correcting the Prophet
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    Surah At-Tahrim is not an isolated instance. In several other places, the Quran records Allah correcting the Prophet's human judgment through revelation, reinforcing this principle:
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/80-abasa/1" class="text-sm font-sans font-bold text-primary hover:underline">Surah Abasa (80:1-10) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Abasa 80:1-10</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        While inviting influential Quraysh leaders to Islam, the Prophet turned away slightly when the blind companion Abdullah ibn Umm Maktum sought guidance. Allah gently reproached this through revelation, reminding him that a sincere seeker of truth weighs far heavier with Allah than social status.
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/8-al-anfal/67" class="text-sm font-sans font-bold text-primary hover:underline">Surah Al-Anfal (8:67) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Al-Anfal 8:67</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        Following the Battle of Badr, the Prophet decided to accept ransom for war captives rather than executing them. Given the strategic realities of the time, revelation critiqued that decision before hostile power was decisively neutralized on earth.
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/9-at-tawbah/43" class="text-sm font-sans font-bold text-primary hover:underline">Surah At-Tawbah (9:43) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">At-Tawbah 9:43</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        During the Tabuk campaign, the Prophet excused hypocrites who offered false pretexts. Allah addressed him: <em class="text-foreground font-medium">“May Allah pardon you; why did you give them permission before it was evident to you who were truthful and you knew the liars?”</em>
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/33-al-ahzab/37" class="text-sm font-sans font-bold text-primary hover:underline">Surah Al-Ahzab (33:37) ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Al-Ahzab 33:37</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        When hesitating due to social stigma regarding marriage to Zaynab, the divorced former wife of Zayd ibn Harithah, Allah corrected him: <em class="text-foreground font-medium">“And you feared the people, while Allah has more right that you fear Him.”</em>
      </p>
    </div>
  </div>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">4</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Universal Significance of These Corrective Verses
    </h2>
  </div>

  <div class="space-y-4">
    <article class="rounded-2xl bg-card border border-border/80 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-primary/10 text-primary font-sans font-bold text-xs border border-primary/20 shrink-0 mt-0.5">A</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          Closing the Door to Personality Worship
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        History shows that earlier communities elevated prophets and saints to divine status or equated every human act of theirs with sacred law. These verses permanently shut that door for the Muslim community. When the Quran openly corrects the Prophet's own judgment, it makes crystal clear that the ultimate criterion is the Book of Allah (Al-Furqan), and prophetic conduct is normative insofar as it aligns with revelation.
      </p>
    </article>

    <article class="rounded-2xl bg-card border border-border/80 p-5 sm:p-6 shadow-xs space-y-3">
      <div class="flex items-start gap-3">
        <span class="inline-flex items-center justify-center size-7 rounded-lg bg-primary/10 text-primary font-sans font-bold text-xs border border-primary/20 shrink-0 mt-0.5">B</span>
        <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
          Undeniable Proof of the Quran's Authenticity and Transparency
        </h3>
      </div>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        Objectively viewed, these verses constitute compelling evidence that the Quran is not human-authored. Anyone inventing a scripture for personal leadership or image-building would never preserve divine rebukes of their own missteps for billions to recite until the Day of Judgment. Such transparency proves he was a faithful messenger who conveyed even revelations critiquing himself word for word.
      </p>
    </article>
  </div>
</section>

<!-- Conclusion -->
<section class="space-y-5 pt-2">
  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      Conclusion
    </h2>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      The opening verse of Surah At-Tahrim and the Quran's other corrective passages teach us that Islam centers on fidelity to divine principles rather than blind devotion to any personality. The Prophet's rank is indeed the highest among creation, yet that honor rests squarely upon his complete submission to Allah's command. By correcting His messenger openly, Allah taught the community forever that no person stands above the law; rather, the Book of Allah and its ordained boundaries remain the supreme and final authority.
    </p>
  </div>
</section>

<!-- Referenced Ayahs Hub -->
<section class="space-y-4 pt-4 border-t border-border/70">
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <h3 class="text-lg font-bold font-sans text-foreground">
      Quranic Verses Referenced in This Article
    </h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base list-none pl-0">
      <li><a href="/surah/66-at-tahrim/1" class="text-primary font-medium hover:underline">1. Surah At-Tahrim 66:1–2</a> — Prohibition on outlawing the lawful</li>
      <li><a href="/surah/16-an-nahl/116" class="text-primary font-medium hover:underline">2. Surah An-Nahl 16:116</a> — Exclusive authority over Halal &amp; Haram</li>
      <li><a href="/surah/18-al-kahf/110" class="text-primary font-medium hover:underline">3. Surah Al-Kahf 18:110</a> — Human nature of the Prophet and revelation</li>
      <li><a href="/surah/33-al-ahzab/21" class="text-primary font-medium hover:underline">4. Surah Al-Ahzab 33:21</a> — The exemplary model for believers</li>
      <li><a href="/surah/80-abasa/1" class="text-primary font-medium hover:underline">5. Surah Abasa 80:1–10</a> — Honor of the sincere seeker</li>
      <li><a href="/surah/8-al-anfal/67" class="text-primary font-medium hover:underline">6. Surah Al-Anfal 8:67</a> — Guidance on Badr captives</li>
      <li><a href="/surah/9-at-tawbah/43" class="text-primary font-medium hover:underline">7. Surah At-Tawbah 9:43</a> — Exemptions during Tabuk</li>
      <li><a href="/surah/33-al-ahzab/37" class="text-primary font-medium hover:underline">8. Surah Al-Ahzab 33:37</a> — Fearing Allah rather than people</li>
    </ul>
  </div>
</section>

</div>`;

async function main() {
  console.log("🚀 Publishing rich-text article:", TITLE_BN);
  console.log("🔗 Canonical SEO Slug:", SLUG, `(${SLUG.length} chars)`);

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
      published_at: NOW_ISO,
      created_at: NOW_ISO,
      updated_at: NOW_ISO,
      reading_time_minutes: READING_TIME_MINUTES,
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

    const metaMatch = metaContent.match(
      /export const STATIC_ARTICLES_META(?::\s*StaticArticleMeta\[\])?\s*=\s*\[\r?\n/
    );
    if (!metaMatch || metaMatch.index === undefined) {
      throw new Error("Could not find STATIC_ARTICLES_META start");
    }
    const metaInsertEnd = metaMatch.index + metaMatch[0].length;
    const formattedMeta = JSON.stringify(newMetaObj, null, 2) + ",\n";
    fs.writeFileSync(
      metaPath,
      metaContent.slice(0, metaInsertEnd) + formattedMeta + metaContent.slice(metaInsertEnd),
      "utf-8"
    );
    console.log("✅ Prepended article to src/lib/staticArticlesMeta.ts");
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
      content_en: CONTENT_EN,
      cover_image_url: `/og/articles/${SLUG}.png`,
      published: true,
      published_at: NOW_ISO,
      created_at: NOW_ISO,
      updated_at: NOW_ISO,
      reading_time_minutes: READING_TIME_MINUTES,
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

    const dataMatch = dataContent.match(
      /export const STATIC_ARTICLES(?::\s*StaticArticleData\[\])?\s*=\s*\[\r?\n/
    );
    if (!dataMatch || dataMatch.index === undefined) {
      throw new Error("Could not find STATIC_ARTICLES start");
    }
    const dataInsertEnd = dataMatch.index + dataMatch[0].length;
    const formattedData = JSON.stringify(newDataObj, null, 2) + ",\n";
    fs.writeFileSync(
      dataPath,
      dataContent.slice(0, dataInsertEnd) + formattedData + dataContent.slice(dataInsertEnd),
      "utf-8"
    );
    console.log("✅ Prepended article to src/lib/staticArticlesData.ts");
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
      published_at: NOW_ISO,
      reading_time_minutes: READING_TIME_MINUTES,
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

    const navMatch = navContent.match(
      /export const ALL_ARTICLES_NAV(?::\s*ArticleNavItem\[\])?\s*=\s*\[\r?\n/
    );
    if (!navMatch || navMatch.index === undefined) {
      throw new Error("Could not find ALL_ARTICLES_NAV start");
    }
    const navInsertEnd = navMatch.index + navMatch[0].length;
    const formattedNav = JSON.stringify(newNavItem, null, 2) + ",\n";
    fs.writeFileSync(
      navPath,
      navContent.slice(0, navInsertEnd) + formattedNav + navContent.slice(navInsertEnd),
      "utf-8"
    );
    console.log("✅ Prepended article to src/lib/allArticlesNav.ts");
  }

  // 4. Generate SQL file for Cloudflare D1 insertion
  const d1SqlPath = path.resolve("scripts/insert-article-surah-tahrim-66-1.sql");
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
  ${escapeSql(CONTENT_EN)},
  ${escapeSql(`/og/articles/${SLUG}.png`)},
  1,
  ${escapeSql(NOW_ISO)},
  ${escapeSql(NOW_ISO)},
  ${escapeSql(NOW_ISO)},
  ${escapeSql(AUTHOR.id)},
  ${escapeSql(QURANIC_CATEGORY.id)},
  ${escapeSql(JSON.stringify(CATEGORIES.map((c) => c.id)))},
  0,
  ${READING_TIME_MINUTES},
  0,
  ${escapeSql(JSON.stringify(TAGS))}
);
`;

  fs.writeFileSync(d1SqlPath, sql, "utf-8");
  console.log("✅ Generated D1 SQL file at:", d1SqlPath);

  // 5. Optional best-effort Supabase mirror (non-fatal if RLS requires authenticated session)
  try {
    const envPath = path.resolve(".env");
    const env = {};
    if (fs.existsSync(envPath)) {
      fs.readFileSync(envPath, "utf-8")
        .split(/\r?\n/)
        .forEach((line) => {
          const [k, ...v] = line.split("=");
          if (k && v.length) env[k.trim()] = v.join("=").trim().replace(/^["']|["']$/g, "");
        });
    }
    const sbUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
    const sbKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY;
    if (sbUrl && sbKey) {
      const { createClient } = await import("@supabase/supabase-js");
      const sb = createClient(sbUrl, sbKey);
      const { error } = await sb.from("articles").upsert(
        {
          id: ARTICLE_ID,
          slug: SLUG,
          title_bn: TITLE_BN,
          title_en: TITLE_EN,
          excerpt_bn: EXCERPT_BN,
          excerpt_en: EXCERPT_EN,
          content_bn: CONTENT_BN,
          content_en: CONTENT_EN,
          cover_image_url: `/og/articles/${SLUG}.png`,
          published: true,
          published_at: NOW_ISO,
          created_at: NOW_ISO,
          updated_at: NOW_ISO,
          author_id: AUTHOR.id,
          category_id: QURANIC_CATEGORY.id,
          category_ids: CATEGORIES.map((c) => c.id),
          tags: TAGS,
          reading_time_minutes: READING_TIME_MINUTES,
        },
        { onConflict: "id" }
      );
      if (error) {
        console.log("ℹ️ Supabase mirror skipped/RLS:", error.message);
      } else {
        console.log("✅ Mirrored article to Supabase PostgreSQL.");
      }
    }
  } catch (e) {
    console.log("ℹ️ Supabase mirror skipped:", e?.message || String(e));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

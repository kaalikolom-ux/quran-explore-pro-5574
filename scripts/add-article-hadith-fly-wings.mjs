import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "b8c4e912-3f7a-4b65-8d21-5574flywings01";
const SLUG = "two-wings-of-a-fly-disease-antidote-or-metaphor-for-human-inner-world";
const TITLE_BN = "মাছির দুই ডানা: রোগ ও প্রতিষেধক, নাকি মানুষের অন্তর্জগতের এক রূপক?";
const TITLE_EN = "Two Wings of a Fly: Disease and Antidote, or a Metaphor for the Human Inner World?";
const EXCERPT_BN =
  "একটি হাদিসের সারফেস মিনিং, কোর মিনিং এবং কুরআনের আলোকে পুনঃপাঠ — সহিহ বুখারির মাছির দুই ডানা সংক্রান্ত হাদিসটিকে শব্দের মূল, কুরআনে শিফা (ش ف ي) ও অন্তরের রোগ মারাদ (م ر ض), সূরা আশ-শামস (৯১:৭–১০)-এ ফুজূর ও তাকওয়া এবং সূরা আল-বাকারা (২:২০৮)-এ পূর্ণ আত্মসমর্পণের আলোকে গবেষণামূলক পুনঃপাঠ।";
const EXCERPT_EN =
  "Surface meaning, core meaning, and a Qur'an-guided re-reading of the famous fly-wing hadith — examining key Arabic roots, Qur'anic uses of Shifa (ش ف ي) and inner Marad (م ر ض), Surah Ash-Shams (91:7-10), and wholehearted submission in Surah Al-Baqarah (2:208).";
const PUBLISHED_AT = "2026-12-15T03:54:00.000Z";
const READING_TIME_MINUTES = 9;

const TAGS = [
  "হাদিস",
  "গবেষণা",
  "কুরআনিক",
  "সারফেস মিনিং",
  "কোর মিনিং",
  "মাছির দুই ডানা",
  "শিফা",
  "মারাদ",
  "ফুজূর ও তাকওয়া",
  "সূরা আশ-শামস ৯১:৭-১০",
  "সহিহ বুখারি",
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

const HADITH_CATEGORY = {
  id: "d2f1a8c3-9e4b-4a7d-b1c2-5e8f9a0b3c14",
  name_bn: "হাদিস",
  name_en: "Hadith",
  slug: "hadith",
  description_bn:
    "প্রচলিত হাদিসসমূহের সারফেস ও কোর মিনিং বিশ্লেষণ এবং পবিত্র কুরআনের সামগ্রিক বক্তব্য ও ভাষাতত্ত্বের আলোকে পুনঃপাঠ।",
  description_en:
    "Surface and core-meaning analysis of hadith narrations and critical re-examination in the light of the Qur'an.",
  sort_order: 7,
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

const QURANIC_CATEGORY = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "Quranic",
  slug: "quranic",
  description_bn:
    "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
  sort_order: 2,
  is_restricted: false,
  show_in_menu: true,
};

const CATEGORIES = [HADITH_CATEGORY, RESEARCH_CATEGORY, QURANIC_CATEGORY];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Subtitle & Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      একটি হাদিসের সারফেস মিনিং, কোর মিনিং এবং কুরআনের আলোকে পুনঃপাঠ
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      মানদণ্ড: সূরা আন-নিসা ৪:৮২
    </span>
  </div>

  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
    ভূমিকা
  </h2>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন নিয়ে গবেষণার একটি গুরুত্বপূর্ণ পদ্ধতি হলো কোনো বক্তব্যের বাহ্যিক অর্থ (<em class="font-semibold text-primary">Surface Meaning</em>) এবং অন্তর্নিহিত বা মূল অর্থ (<em class="font-semibold text-primary">Core Meaning</em>) দুটোই বিবেচনা করা। কারণ শব্দের অভিধানগত অর্থ আর নির্দিষ্ট প্রসঙ্গে শব্দটির প্রয়োগিক অর্থ সব সময় এক হয় না।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তবে কোর মিনিং নির্ধারণের ক্ষেত্রে নিজের পছন্দের কোনো অর্থ চাপিয়ে দেওয়া যায় না। শব্দের মূল, প্রয়োগ, বাক্যের গঠন, প্রসঙ্গ এবং কুরআনের সামগ্রিক বক্তব্যের সঙ্গে সামঞ্জস্য পরীক্ষা করতে হয়। <strong class="font-sans text-foreground">সূরা আন-নিসা ৪:৮২</strong> এই গবেষণার একটি মৌলিক মানদণ্ড।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সম্প্রতি মাছির দুই ডানা সম্পর্কিত একটি পরিচিত হাদিস পুনরায় পড়তে গিয়ে আমার মনে একটি প্রশ্ন এসেছে। হাদিসটির প্রচলিত আক্ষরিক অর্থের পাশাপাশি এর কোনো গভীর রূপক অর্থ থাকতে পারে কি?
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    বিশেষ করে, মানুষের মধ্যে যেমন ভালো ও মন্দ উভয় প্রবণতা থাকে, তেমনি মন্দের বিপরীতে তার প্রতিকার বা উত্তরণের উপাদান থাকতে পারে কি না এবং মানুষ যখন নিজেকে আল্লাহর নির্ধারিত জীবনব্যবস্থার মধ্যে সম্পূর্ণভাবে সমর্পণ করে, তখন সেই মন্দ প্রবণতা থেকে মুক্তির পথ তৈরি হয় কি না।
  </p>

  <blockquote class="p-3.5 sm:p-4 rounded-xl bg-card/80 border border-border/70 text-sm sm:text-base font-sans font-medium text-foreground/90">
    এটি কোনো চূড়ান্ত সিদ্ধান্ত নয়। বরং কুরআনের ভাষা ও বক্তব্যের আলোকে একটি অনুসন্ধান।
  </blockquote>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      হাদিসটির বক্তব্য ও প্রচলিত অর্থ
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আবু হুরায়রা থেকে বর্ণিত হাদিসটি সহিহ বুখারিতে পাওয়া যায়।
  </p>

  <!-- Hadith Showcase Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        আরবি মূল ও প্রচলিত অর্থ
      </span>
      <span class="text-xs text-muted-foreground font-sans font-medium">
        সূত্র: সহিহ বুখারি, ৩৩২০ ও ৫৭৮২
      </span>
    </div>

    <div class="space-y-1.5">
      <span class="text-xs font-sans font-bold uppercase tracking-wider text-muted-foreground block">আরবি মূল:</span>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-3 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        إِذَا وَقَعَ الذُّبَابُ فِي شَرَابِ أَحَدِكُمْ فَلْيَغْمِسْهُ، ثُمَّ لِيَنْزِعْهُ، فَإِنَّ فِي أَحَدِ جَنَاحَيْهِ دَاءً، وَفِي الْآخَرِ شِفَاءً
      </p>
    </div>

    <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-2">
      <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">উচ্চারণ:</span>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed font-sans">
        ইযা ওয়াকাআয্-যুবাবু ফী শারাবি আহাদিকুম, ফালইয়াগমিসহু, ছুম্মা লিইয়ানযিআহু, ফা-ইন্না ফী আহাদি জানাহাইহি দাআন, ওয়া ফিল আখারি শিফাআ।
      </p>
    </div>

    <div class="rounded-xl bg-primary/5 p-4 border border-primary/20 space-y-2">
      <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">প্রচলিত অর্থ:</span>
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        তোমাদের কারও পানীয়তে মাছি পড়ে গেলে সেটিকে তাতে সম্পূর্ণ ডুবিয়ে দাও, তারপর সরিয়ে ফেলো। কারণ তার একটি ডানায় রোগ রয়েছে এবং অন্য ডানায় রয়েছে প্রতিষেধক।
      </p>
      <p class="text-xs font-sans text-muted-foreground pt-1">
        সূত্র: সহিহ বুখারি, ৩৩২০ ও ৫৭৮২।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই বক্তব্যের <em class="font-semibold text-primary">Surface Meaning</em> বা বাহ্যিক অর্থ পরিষ্কার। এখানে মাছি, পানীয়, ডানা, রোগ এবং প্রতিষেধকের কথা বলা হয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    প্রচলিত পাঠ অনুযায়ী এটি একটি বাস্তব জীববৈজ্ঞানিক নির্দেশনা।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-[#d4af37] shadow-xs space-y-2">
    <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
      কিন্তু একটি প্রশ্ন থেকে যায়: এই বক্তব্যের শব্দগুলো কি কেবল বাহ্যিক অর্থেই সীমাবদ্ধ, নাকি এগুলোর মধ্যে আরও ব্যাপক কোনো অর্থের অবকাশ রয়েছে?
    </p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এই প্রশ্নের উত্তর খুঁজতে হলে প্রথমে আরবি শব্দগুলোর অর্থ পরীক্ষা করা প্রয়োজন।
    </p>
  </div>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      হাদিসের গুরুত্বপূর্ণ শব্দগুলোর অর্থ
    </h2>
  </div>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/40 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/70 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5 text-right sm:text-left">আরবি শব্দ</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">উচ্চারণ</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50 text-sm sm:text-base">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-arabic text-xl sm:text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">الذُّبَاب</td>
          <td class="px-4 sm:px-5 py-3 font-medium text-foreground">আয্-যুবাব</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">মাছি</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-arabic text-xl sm:text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">جَنَاح</td>
          <td class="px-4 sm:px-5 py-3 font-medium text-foreground">জানাহ</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">ডানা, পার্শ্ব, পক্ষ</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-arabic text-xl sm:text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">دَاء</td>
          <td class="px-4 sm:px-5 py-3 font-medium text-foreground">দাআ</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">রোগ, অসুস্থতা, ব্যাধি</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-arabic text-xl sm:text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">شِفَاء</td>
          <td class="px-4 sm:px-5 py-3 font-medium text-foreground">শিফা</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">আরোগ্য, নিরাময়, রোগমুক্তি</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-arabic text-xl sm:text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">غَمْس</td>
          <td class="px-4 sm:px-5 py-3 font-medium text-foreground">গামস</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">ডুবিয়ে দেওয়া</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-arabic text-xl sm:text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">نَزْع</td>
          <td class="px-4 sm:px-5 py-3 font-medium text-foreground">নায্</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">টেনে বের করা, সরিয়ে নেওয়া</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">جَنَاح</bdi> (জানাহ) শব্দটির প্রতি বিশেষভাবে দৃষ্টি দেওয়া দরকার।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    শব্দটির পরিচিত অর্থ ডানা। তবে আরবি ভাষায় এর অর্থ কোনো কিছুর পার্শ্ব, দিক বা পক্ষও হতে পারে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অর্থাৎ একে রূপকভাবে দুটি বিপরীত দিক বা প্রবণতার প্রতীক হিসেবে বিবেচনা করার ভাষাগত অবকাশ রয়েছে।
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">ব্যাধি বা অসংগতি</span>
        <span class="font-arabic text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">دَاء</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        একইভাবে <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">دَاء</bdi> (দাআ) কেবল শারীরিক রোগ বোঝায় না। বৃহত্তর অর্থে অসুস্থতা বা ক্ষতিকর অবস্থাও বোঝাতে পারে।
      </p>
    </div>

    <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">সংশোধন ও নিরাময়</span>
        <span class="font-arabic text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">شِفَاء</span>
      </div>
      <p class="text-base text-foreground/90 leading-relaxed">
        আর <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">شِفَاء</bdi> (শিফা) কেবল কোনো ওষুধ বা রাসায়নিক প্রতিষেধক নয়; এটি রোগমুক্তি, সংশোধন ও নিরাময়ের ধারণাও বহন করে।
      </p>
    </div>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-muted/40 border-l-4 border-primary text-base sm:text-lg text-foreground font-medium shadow-xs">
    তবে কোনো শব্দের একাধিক অর্থ থাকলেই সব অর্থ একটি নির্দিষ্ট বাক্যে প্রযোজ্য হয়ে যায় না। প্রসঙ্গই অর্থের পরিসর নির্ধারণ করে।
  </blockquote>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৩</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কুরআনে শিফা: শুধু শারীরিক রোগমুক্তি নয়
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমার প্রস্তাবিত পাঠের সবচেয়ে গুরুত্বপূর্ণ ভিত্তি হলো <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">شِفَاء</bdi> (শিফা) শব্দটির কুরআনিক ব্যবহার।
  </p>

  <div class="rounded-2xl border border-[#d4af37]/40 bg-card p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
    <div class="space-y-1 flex-1 min-w-[220px]">
      <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">শব্দমূল (Root) পরিসংখ্যান</span>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        কুরআনে <bdi class="font-arabic inline-block px-1.5 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">ش ف ي</bdi> (শীন-ফা-ইয়া) মূল থেকে মোট ছয়বার শব্দ এসেছে। চারবার বিশেষ্য শিফা এবং দুবার ক্রিয়ারূপে।
      </p>
    </div>
    <div class="px-4 py-2 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 text-center shrink-0">
      <span class="font-arabic text-2xl sm:text-3xl text-[#0b0f13] dark:text-[#ecd599] block leading-relaxed" dir="rtl" lang="ar">ش ف ي</span>
      <span class="text-xs font-sans font-semibold text-muted-foreground block">৬ বার (৪ বিশেষ্য + ২ ক্রিয়া)</span>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই ব্যবহারগুলো পরীক্ষা করলে দেখা যায়, শিফা শুধু শারীরিক অসুস্থতা থেকে মুক্তির ধারণায় সীমাবদ্ধ নয়।
  </p>

  <!-- Ayah Card: Surah Yunus 10:57 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা ইউনুস ১০:৫৭
      </span>
      <span class="text-xs text-muted-foreground font-mono">Yunus 10:57</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ وَهُدًى وَرَحْمَةٌ لِّلْمُؤْمِنِينَ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 space-y-2 text-sm sm:text-base">
      <p class="font-sans text-foreground/90"><strong class="text-primary">উচ্চারণ:</strong> ইয়া আইয়ুহান্-নাসু কাদ জাআতকুম মাওইজাতুম মির রাব্বিকুম ওয়া শিফাউল লিমা ফিস্-সুদূরি ওয়া হুদাও ওয়া রাহমাতুল লিল-মু'মিনীন।</p>
      <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> হে মানুষ! তোমাদের প্রতিপালকের পক্ষ থেকে তোমাদের কাছে এসেছে উপদেশ, অন্তরের মধ্যে যা কিছু রয়েছে তার জন্য নিরাময়, দিকনির্দেশনা এবং বিশ্বাসীদের জন্য অনুগ্রহ।</p>
    </div>
    <div class="rounded-xl bg-primary/5 border border-primary/25 p-4 space-y-2">
      <p class="text-sm font-sans font-bold text-primary">এখানে বিশেষভাবে লক্ষণীয়:</p>
      <p class="text-xl sm:text-2xl font-arabic font-bold text-center text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        وَشِفَاءٌ لِّمَا فِي الصُّدُورِ
      </p>
      <p class="text-base text-foreground/90 leading-relaxed">
        অর্থাৎ অন্তরের মধ্যে যা কিছু রয়েছে, তার জন্য শিফা।
      </p>
      <p class="text-base text-foreground/90 leading-relaxed">
        এখানে শিফার লক্ষ্য বাহ্যিক শরীর নয়; সরাসরি <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">الصُّدُورِ</bdi> (সুদূর), অর্থাৎ অন্তর্জগৎ।
      </p>
    </div>
  </div>

  <!-- Ayah Card: Surah Al-Isra 17:82 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আল-ইসরা ১৭:৮২
      </span>
      <span class="text-xs text-muted-foreground font-mono">Al-Isra 17:82</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 space-y-2 text-sm sm:text-base">
      <p class="font-sans text-foreground/90"><strong class="text-primary">উচ্চারণ:</strong> ওয়া নুনাযযিলু মিনাল কুরআনি মা হুয়া শিফাউওঁ ওয়া রাহমাতুল লিল-মু'মিনীন।</p>
      <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> কুরআনের মধ্যে যা অবতীর্ণ করি, তা বিশ্বাসীদের জন্য নিরাময় ও অনুগ্রহ।</p>
    </div>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানে কুরআনকেই শিফা বলা হয়েছে। কুরআনের নির্দেশনা মানুষের চিন্তা, উপলব্ধি, বিশ্বাস ও জীবনযাপনের ভুল সংশোধন করতে সক্ষম।
    </p>
  </div>

  <!-- Ayah Card: Surah Fussilat 41:44 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা ফুসসিলাত ৪১:৪৪
      </span>
      <span class="text-xs text-muted-foreground font-mono">Fussilat 41:44</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      أَأَعْجَمِيٌّ وَعَرَبِيٌّ قُلْ هُوَ لِلَّذِينَ آمَنُوا هُدًى وَشِفَاءٌ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 space-y-2 text-sm sm:text-base">
      <p class="font-sans text-foreground/90"><strong class="text-primary">উচ্চারণ:</strong> আ-আ'জামিয়্যুওঁ ওয়া আরাবিয়্যুন? কুল হুয়া লিল্লাযীনা আমানু হুদাওঁ ওয়া শিফা।</p>
      <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> এটি কি অনারবি এবং আরবি? বলো, যারা বিশ্বাস করে তাদের জন্য এটি দিকনির্দেশনা ও নিরাময়।</p>
    </div>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানেও কুরআনের শিফা মানুষের অন্তর্গত উপলব্ধি ও বিশ্বাসের সঙ্গে সম্পর্কিত।
    </p>
  </div>

  <!-- Ayah Card: Surah At-Tawbah 9:14 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আত-তাওবা ৯:১৪
      </span>
      <span class="text-xs text-muted-foreground font-mono">At-Tawbah 9:14</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَيَشْفِ صُدُورَ قَوْمٍ مُّؤْمِنِينَ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 space-y-2 text-sm sm:text-base">
      <p class="font-sans text-foreground/90"><strong class="text-primary">উচ্চারণ:</strong> ওয়া ইয়াশফি সুদূরা কাওমিম মু'মিনীন।</p>
      <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> এবং বিশ্বাসী জনগোষ্ঠীর অন্তরসমূহকে নিরাময় করবেন।</p>
    </div>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানে শিফা ক্রিয়ারূপে ব্যবহৃত হয়েছে। এর লক্ষ্যও অন্তর।
    </p>
  </div>

  <!-- Ayah Card: Surah An-Nahl 16:69 & Ash-Shu'ara 26:80 -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="text-xs font-sans font-bold text-primary">সূরা আন-নাহল ১৬:৬৯</span>
        <span class="text-xs text-muted-foreground font-mono">An-Nahl 16:69</span>
      </div>
      <p class="text-2xl font-arabic font-bold text-center py-1 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        فِيهِ شِفَاءٌ لِّلنَّاسِ
      </p>
      <div class="rounded-lg bg-muted/40 p-3 text-sm sm:text-base">
        <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> তাতে মানুষের জন্য নিরাময় রয়েছে।</p>
      </div>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এটি মৌমাছির উদর থেকে নির্গত বিভিন্ন রঙের পানীয়ের প্রসঙ্গ। এখানে মধুর কথা বলা হয়েছে। ফলে শিফা শব্দকে কেবল অন্তরের রোগমুক্তির মধ্যে সীমাবদ্ধ করা যাবে না।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="text-xs font-sans font-bold text-primary">সূরা আশ-শুআরা ২৬:৮০</span>
        <span class="text-xs text-muted-foreground font-mono">Ash-Shu'ara 26:80</span>
      </div>
      <p class="text-2xl font-arabic font-bold text-center py-1 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ
      </p>
      <div class="rounded-lg bg-muted/40 p-3 text-sm sm:text-base space-y-1">
        <p class="font-sans text-foreground/90 text-xs sm:text-sm"><strong class="text-primary">উচ্চারণ:</strong> ওয়া ইযা মারিদতু ফাহুয়া ইয়াশফীন।</p>
        <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> আর যখন আমি অসুস্থ হই, তখন তিনিই আমাকে সুস্থ করেন।</p>
      </div>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এখানেও রোগের ধরন নির্দিষ্ট করা হয়নি। শারীরিক অসুস্থতা বোঝার যথেষ্ট অবকাশ রয়েছে।
      </p>
    </div>
  </div>

  <!-- Observation Box -->
  <div class="rounded-2xl border border-primary/30 bg-primary/5 p-5 shadow-xs space-y-2">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">পর্যবেক্ষণ:</span>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      কুরআনে শিফা শব্দের প্রয়োগের ক্ষেত্র একাধিক। কোথাও অন্তরের রোগমুক্তি, কোথাও কুরআনের মাধ্যমে উপলব্ধির সংশোধন, আবার কোথাও শারীরিক নিরাময়ের প্রসঙ্গ রয়েছে।
    </p>
    <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
      সুতরাং শিফাকে কেবল বাহ্যিক রোগের প্রতিষেধক হিসেবে সীমাবদ্ধ করা যায় না।
    </p>
  </div>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৪</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কুরআনে অন্তরের রোগ: <bdi class="font-arabic inline-block px-1 text-2xl leading-relaxed align-baseline text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">مَرَض</bdi> (মারাদ)
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এবার রোগের অপর শব্দটি পরীক্ষা করা যাক।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">مَرَض</bdi> (মারাদ) এবং <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">دَاء</bdi> (দাআ) এক শব্দ নয়। তবে উভয়ই রোগ বা অসুস্থতার ধারণা প্রকাশ করতে পারে। কুরআনে <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">مَرَض</bdi> শব্দটি মানুষের অন্তরের অসুস্থতা বোঝাতে বারবার এসেছে।
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <!-- Al-Baqarah 2:10 -->
    <div class="p-5 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="text-xs font-sans font-bold text-primary">সূরা আল-বাকারা ২:১০</span>
        <span class="text-xs text-muted-foreground font-mono">Al-Baqarah 2:10</span>
      </div>
      <p class="text-2xl font-arabic font-bold text-center py-1 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        فِي قُلُوبِهِم مَّرَضٌ فَزَادَهُمُ اللَّهُ مَرَضًا
      </p>
      <div class="rounded-lg bg-muted/40 p-3 text-sm sm:text-base space-y-1">
        <p class="font-sans text-xs sm:text-sm text-foreground/90"><strong class="text-primary">উচ্চারণ:</strong> ফী কুলুবিহিম মারাদুন ফাযাদাহুমুল্লাহু মারাদা।</p>
        <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> তাদের অন্তরে রোগ রয়েছে; ফলে আল্লাহ তাদের সেই রোগ আরও বাড়িয়ে দিয়েছেন।</p>
      </div>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এখানে শারীরিক অসুস্থতার কথা বলা হচ্ছে না। মানুষের বিশ্বাস, উপলব্ধি ও নৈতিক অবস্থার অসুস্থতা বোঝানো হচ্ছে।
      </p>
    </div>

    <!-- Al-Anfal 8:49 -->
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="text-xs font-sans font-bold text-primary">সূরা আল-আনফাল ৮:৪৯</span>
        <span class="text-xs text-muted-foreground font-mono">Al-Anfal 8:49</span>
      </div>
      <p class="text-2xl font-arabic font-bold text-center py-1 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        فِي قُلُوبِهِم مَّرَضٌ
      </p>
      <div class="rounded-lg bg-muted/40 p-3 text-sm sm:text-base">
        <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> তাদের অন্তরে রোগ রয়েছে।</p>
      </div>
    </div>

    <!-- Al-Ahzab 33:32 -->
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="text-xs font-sans font-bold text-primary">সূরা আল-আহযাব ৩৩:৩২</span>
        <span class="text-xs text-muted-foreground font-mono">Al-Ahzab 33:32</span>
      </div>
      <p class="text-2xl font-arabic font-bold text-center py-1 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        فَيَطْمَعَ الَّذِي فِي قَلْبِهِ مَرَضٌ
      </p>
      <div class="rounded-lg bg-muted/40 p-3 text-sm sm:text-base">
        <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> যার অন্তরে রোগ রয়েছে, সে যেন লালসা পোষণ করতে না পারে।</p>
      </div>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এখানে অন্তরের রোগ মানুষের আচরণ ও আকাঙ্ক্ষার সঙ্গে সম্পর্কিত।
      </p>
    </div>

    <!-- Muhammad 47:29 -->
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="text-xs font-sans font-bold text-primary">সূরা মুহাম্মদ ৪৭:২৯</span>
        <span class="text-xs text-muted-foreground font-mono">Muhammad 47:29</span>
      </div>
      <p class="text-2xl font-arabic font-bold text-center py-1 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        أَمْ حَسِبَ الَّذِينَ فِي قُلُوبِهِم مَّرَضٌ أَن لَّن يُخْرِجَ اللَّهُ أَضْغَانَهُمْ
      </p>
      <div class="rounded-lg bg-muted/40 p-3 text-sm sm:text-base">
        <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> যাদের অন্তরে রোগ রয়েছে, তারা কি মনে করে যে আল্লাহ তাদের অন্তর্গত বিদ্বেষ প্রকাশ করবেন না?</p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই আয়াতগুলো থেকে বোঝা যায়, কুরআনে রোগের ধারণা মানুষের অন্তর্গত অসংগতি, সংশয়, বিদ্বেষ ও নৈতিক দুর্বলতা বোঝাতেও ব্যবহৃত হয়েছে।
  </p>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-muted/40 border-l-4 border-[#d4af37] text-base sm:text-lg text-foreground font-medium shadow-xs">
    অতএব, দাআ ও শিফাকে বৃহত্তর অর্থে অকল্যাণ ও তার নিরাময়ের প্রতীক হিসেবে পাঠ করার ধারণাটি একেবারে ভিত্তিহীন নয়।
  </blockquote>
</section>

<!-- Section 5 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৫</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      মানুষের মধ্যে ভালো ও মন্দ উভয় প্রবণতা
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই আলোচনার সবচেয়ে গুরুত্বপূর্ণ কুরআনিক ভিত্তি সূরা আশ-শামস ৯১:৭–১০।
  </p>

  <!-- Ayah Card: Surah Ash-Shams 91:7-10 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আশ-শামস (৯১:৭–১০)
      </span>
      <span class="text-xs text-muted-foreground font-mono">Ash-Shams 91:7-10</span>
    </div>

    <div class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] space-y-2 select-text" dir="rtl" lang="ar">
      <p>وَنَفْسٍ وَمَا سَوَّاهَا ۝٧</p>
      <p>فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ۝٨</p>
      <p>قَدْ أَفْلَحَ مَن زَكَّاهَا ۝٩</p>
      <p>وَقَدْ خَابَ مَن دَسَّاهَا ۝١٠</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm sm:text-base">
      <div class="rounded-xl bg-muted/40 p-4 border border-border/50 space-y-1.5 font-sans">
        <span class="text-xs font-bold uppercase tracking-wider text-primary block mb-1">উচ্চারণ:</span>
        <p class="text-foreground/90">ওয়া নাফসিন ওয়া মা সাওয়াহা।</p>
        <p class="text-foreground/90">ফা-আলহামাহা ফুজূরাহা ওয়া তাকওয়াহা।</p>
        <p class="text-foreground/90">কাদ আফলাহা মান যাক্কাহা।</p>
        <p class="text-foreground/90">ওয়া কাদ খাবা মান দাস্সাহা।</p>
      </div>

      <div class="rounded-xl bg-primary/5 p-4 border border-primary/20 space-y-1.5">
        <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block mb-1">ভাবানুবাদ:</span>
        <p class="text-foreground">৭. নফসের এবং যিনি তাকে যথাযথ বিন্যাস দিয়েছেন তাঁর।</p>
        <p class="text-foreground">৮. অতঃপর তাকে তার অসংযমী প্রবণতা ও সংযমী প্রবণতা সম্পর্কে অবহিত করেছেন।</p>
        <p class="text-foreground">৯. সফল হয়েছে সে, যে তাকে পরিশুদ্ধ করেছে।</p>
        <p class="text-foreground">১০. আর ব্যর্থ হয়েছে সে, যে তাকে কলুষিত ও অবদমিত করেছে।</p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে দুটি শব্দ বিশেষভাবে গুরুত্বপূর্ণ:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div class="rounded-2xl border border-amber-500/35 bg-card p-5 shadow-xs space-y-2">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="font-bold font-sans text-base text-foreground">فُجُورَهَا (ফুজূরাহা)</span>
        <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">ف ج ر</span>
      </div>
      <p class="text-xs font-sans font-semibold text-muted-foreground">মূল: ف ج ر (ফা-জীম-রা)</p>
      <p class="text-base text-foreground/90">অর্থ: সীমালঙ্ঘন, অসংযম, নৈতিক বিচ্যুতি।</p>
    </div>

    <div class="rounded-2xl border border-primary/35 bg-card p-5 shadow-xs space-y-2">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="font-bold font-sans text-base text-foreground">تَقْوَاهَا (তাকওয়াহা)</span>
        <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">و ق ي</span>
      </div>
      <p class="text-xs font-sans font-semibold text-muted-foreground">মূল: و ق ي (ওয়াও-কাফ-ইয়া)</p>
      <p class="text-base text-foreground/90">অর্থ: আত্মরক্ষা, সংযম, সচেতন সুরক্ষা।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আয়াতটি মানুষের মধ্যে ভালো ও মন্দের প্রবণতা সম্পর্কে সচেতনতার কথা বলছে।
  </p>

  <div class="rounded-2xl border border-[#d4af37]/40 bg-card p-5 shadow-xs space-y-3">
    <p class="text-base font-sans text-muted-foreground">এরপর ৯ নম্বর আয়াতে বলা হয়েছে:</p>
    <p class="text-2xl font-arabic font-bold text-center text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
      قَدْ أَفْلَحَ مَن زَكَّاهَا
    </p>
    <p class="text-base sm:text-lg font-semibold text-center text-foreground">
      সফল সে, যে নিজের নফসকে পরিশুদ্ধ করেছে।
    </p>
    <p class="text-base text-foreground/90 leading-relaxed border-t border-border/60 pt-3">
      <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">زَكَّاهَا</bdi> (যাক্কাহা) শব্দটির মূল <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">ز ك و</bdi> (যা-কাফ-ওয়াও)। অর্থ: পরিশুদ্ধ করা, বিকশিত করা, উন্নত করা।
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    অর্থাৎ মানুষের সফলতা কেবল মন্দের অস্তিত্ব অস্বীকার করার মধ্যে নয়; বরং নিজের প্রবণতাকে পরিশুদ্ধ ও সঠিকভাবে পরিচালনা করার মধ্যে।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary space-y-2">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানে মাছির দুই ডানার রূপক পাঠের সঙ্গে একটি দার্শনিক মিল খুঁজে পাওয়া যায়।
    </p>
    <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
      একদিকে ফুজূর, অন্যদিকে তাকওয়া। একদিকে বিচ্যুতি, অন্যদিকে সংযম। একদিকে অসুস্থতা, অন্যদিকে নিরাময়।
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed">
      তবে এটিকে হাদিসের সরাসরি ব্যাখ্যা হিসেবে নয়, কুরআনের আলোকে একটি তুলনামূলক উপলব্ধি হিসেবে বিবেচনা করছি।
    </p>
  </div>
</section>

<!-- Section 6 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৬</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      ডুবিয়ে দেওয়া: সম্পূর্ণ আত্মসমর্পণের প্রতীক?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    হাদিসে ব্যবহৃত <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">غَمْس</bdi> (গামস) শব্দটির বাহ্যিক অর্থ ডুবিয়ে দেওয়া।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এবার প্রশ্ন হলো, রূপক অর্থে কোনো কিছুকে সম্পূর্ণভাবে ডুবিয়ে দেওয়া বলতে কী বোঝানো যেতে পারে? আমার কাছে এখানে একটি সম্ভাব্য অর্থ তৈরি হয়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের মধ্যে ভালো ও মন্দ উভয় প্রবণতা রয়েছে। কিন্তু শুধু ভালো-মন্দ সম্পর্কে জ্ঞান অর্জন করলেই মানুষ পরিশুদ্ধ হয় না। তাকে এমন একটি জীবনব্যবস্থার মধ্যে নিজেকে সমর্পণ করতে হয়, যা তার চিন্তা, সিদ্ধান্ত ও আচরণকে নিয়ন্ত্রণ ও সংশোধন করে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এ প্রসঙ্গে সূরা আল-বাকারা ২:২০৮ উল্লেখযোগ্য।
  </p>

  <!-- Ayah Card: Surah Al-Baqarah 2:208 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আল-বাকারা (২:২০৮)
      </span>
      <span class="text-xs text-muted-foreground font-mono">Al-Baqarah 2:208</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 space-y-2 text-sm sm:text-base">
      <p class="font-sans text-foreground/90"><strong class="text-primary">উচ্চারণ:</strong> ইয়া আইয়ুহাল্লাযীনা আমানু উদখুলু ফিস-সিলমি কাফ্ফাতাওঁ ওয়ালা তাত্তাবিউ খুতুওয়াতিশ শাইতান।</p>
      <p class="font-semibold text-foreground"><strong class="font-sans text-primary">ভাবানুবাদ:</strong> হে বিশ্বাসীগণ! তোমরা সম্পূর্ণভাবে শান্তি ও আত্মসমর্পণের ব্যবস্থায় প্রবেশ করো এবং শয়তানের পদাঙ্ক অনুসরণ করো না।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">كَافَّةً</bdi> (কাফ্ফাহ) শব্দটি সামগ্রিকতা বা সম্পূর্ণতা বোঝায়।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এটি মানুষের জীবনে খণ্ডিত আনুগত্যের পরিবর্তে পূর্ণাঙ্গভাবে শান্তি ও আত্মসমর্পণের ব্যবস্থায় প্রবেশের নির্দেশনা হিসেবে পাঠ করা যায়।
  </p>

  <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এই আয়াতকে হাদিসের গামস শব্দের সরাসরি অনুবাদ বলা হচ্ছে না। বরং দুটি বক্তব্যের মধ্যে একটি দার্শনিক সাদৃশ্য খুঁজে দেখা হচ্ছে।
    </p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      হাদিসে সম্পূর্ণ ডুবিয়ে দেওয়ার কথা রয়েছে। আর কুরআনে সম্পূর্ণভাবে সিলমের মধ্যে প্রবেশের নির্দেশ রয়েছে। রূপক পাঠে এই দুই ধারণার মধ্যে একটি সম্পর্ক কল্পনা করা সম্ভব।
    </p>
  </div>
</section>

<!-- Section 7 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৭</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      আল্লাহর বিধান মানুষের অন্তরের রোগের নিরাময়
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা ইউনুস ১০:৫৭ এবং সূরা আল-ইসরা ১৭:৮২-এর আলোকে কুরআনকে অন্তরের জন্য শিফা বলা হয়েছে। কিন্তু কুরআন শুধু পাঠ করার জন্য নয়। এর নির্দেশনা উপলব্ধি করে জীবনে প্রয়োগ করার বিষয়টিও গুরুত্বপূর্ণ।
  </p>

  <!-- Ayah Card: Surah Ar-Ra'd 13:11 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আর-রাদ ১৩:১১
      </span>
      <span class="text-xs text-muted-foreground font-mono">Ar-Ra'd 13:11</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 space-y-2 text-sm sm:text-base">
      <p class="font-sans text-foreground/90"><strong class="text-primary">উচ্চারণ:</strong> ইন্নাল্লাহা লা ইউগাইয়িরু মা বিকাওমিন হাত্তা ইউগাইয়িরু মা বিআনফুসিহিম।</p>
      <p class="font-semibold text-foreground"><strong class="font-sans text-primary">অর্থ:</strong> আল্লাহ কোনো জনগোষ্ঠীর অবস্থা পরিবর্তন করেন না, যতক্ষণ না তারা নিজেদের মধ্যে যা রয়েছে তা পরিবর্তন করে।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে পরিবর্তনের জন্য মানুষের নিজের অবস্থার পরিবর্তনকে গুরুত্ব দেওয়া হয়েছে। অর্থাৎ শুধু বাহ্যিক নিয়ম মানার আনুষ্ঠানিকতা নয়; মানুষের অন্তর্গত উপলব্ধি, চিন্তা ও আচরণেও পরিবর্তন আসতে হবে।
  </p>

  <!-- Ayah Card: Surah Al-Anfal 8:24 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20">
        সূরা আল-আনফাল ৮:২৪
      </span>
      <span class="text-xs text-muted-foreground font-mono">Al-Anfal 8:24</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَجِيبُوا لِلَّهِ وَلِلرَّسُولِ إِذَا دَعَاكُمْ لِمَا يُحْيِيكُمْ
    </p>
    <div class="rounded-xl bg-muted/40 p-3.5 sm:p-4 border border-border/50 text-sm sm:text-base">
      <p class="font-semibold text-foreground"><strong class="font-sans text-primary">ভাবানুবাদ:</strong> হে বিশ্বাসীগণ! আল্লাহ ও রাসূলের আহ্বানে সাড়া দাও, যখন তিনি তোমাদের এমন কিছুর দিকে আহ্বান করেন, যা তোমাদের জীবন দেয়।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে জীবিত হওয়ার ধারণাটিও শুধু জৈবিক অস্তিত্বের মধ্যে সীমাবদ্ধ নয়। মানুষের প্রকৃত জীবনবোধ ও কার্যকর উপলব্ধির দিকেও এর ইঙ্গিত রয়েছে।
  </p>

  <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
    সুতরাং আল্লাহর বিধানের মধ্যে সম্পূর্ণভাবে প্রবেশ করার অর্থ হতে পারে নিজের অন্তর্গত অসংগতি, প্রবৃত্তি ও আচরণকে সেই বিধানের আলোকে সংশোধন করা।
  </p>
</section>

<!-- Section 8 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৮</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      মাছির দুই ডানার একটি সম্ভাব্য রূপক পাঠ
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এবার আগের আলোচনাগুলো একত্রে বিবেচনা করলে একটি সম্ভাব্য রূপক কাঠামো তৈরি হয়।
  </p>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/40 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/70 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5">হাদিসের শব্দ</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">প্রচলিত অর্থ</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">সম্ভাব্য রূপক অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50 text-sm sm:text-base">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-bold text-foreground">মাছি</td>
          <td class="px-4 sm:px-5 py-3 text-muted-foreground">একটি পতঙ্গ</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">মানুষের প্রবণতা ও অন্তর্জগতের প্রতীক</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-bold text-foreground">এক ডানা</td>
          <td class="px-4 sm:px-5 py-3 text-muted-foreground">রোগের বাহক</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">মন্দ বা অসংযমী প্রবণতা</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-bold text-foreground">অন্য ডানা</td>
          <td class="px-4 sm:px-5 py-3 text-muted-foreground">প্রতিষেধকের বাহক</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">ভালো বা পরিশুদ্ধির সম্ভাবনা</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-bold text-foreground">রোগ (দাআ)</td>
          <td class="px-4 sm:px-5 py-3 text-muted-foreground">শারীরিক অসুস্থতা</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">অন্তরের অসংগতি ও নৈতিক ব্যাধি</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-bold text-foreground">শিফা</td>
          <td class="px-4 sm:px-5 py-3 text-muted-foreground">রোগমুক্তি</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">অন্তরের নিরাময় ও পরিশুদ্ধি</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-bold text-foreground">ডুবিয়ে দেওয়া</td>
          <td class="px-4 sm:px-5 py-3 text-muted-foreground">সম্পূর্ণ নিমজ্জন</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">পূর্ণাঙ্গভাবে আল্লাহর বিধানের মধ্যে আত্মসমর্পণ</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-bold text-foreground">সরিয়ে ফেলা</td>
          <td class="px-4 sm:px-5 py-3 text-muted-foreground">মাছি তুলে নেওয়া</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">সংশোধনের পর অকল্যাণকর প্রবণতা পরিত্যাগ</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই ব্যাখ্যায় একটি গুরুত্বপূর্ণ বিষয় হলো, মন্দ ও ভালোকে দুটি সম্পূর্ণ বিচ্ছিন্ন জগৎ হিসেবে দেখা হচ্ছে না। বরং মানুষের মধ্যে উভয় প্রবণতার উপস্থিতি স্বীকার করা হচ্ছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের ভেতরে অসংযমের সম্ভাবনা যেমন আছে, তেমনি সংযম ও আত্মশুদ্ধির সম্ভাবনাও আছে। কিন্তু সেই ভালো সম্ভাবনা কার্যকর করতে হলে তাকে সঠিক জীবনব্যবস্থার মধ্যে নিজেকে সমর্পণ করতে হবে।
  </p>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-muted/40 border-l-4 border-[#d4af37] text-base sm:text-lg text-foreground italic shadow-xs">
    এখানে ডুবিয়ে দেওয়ার রূপকটি সম্পূর্ণতা বা সর্বাঙ্গীণ আত্মসমর্পণের ধারণা বহন করতে পারে।
  </blockquote>
</section>

<!-- Section 9 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৯</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      এই ব্যাখ্যার সীমাবদ্ধতা ও কয়েকটি গুরুত্বপূর্ণ প্রশ্ন
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    গবেষণার স্বচ্ছতার জন্য কিছু প্রশ্নের উত্তরও বিবেচনা করা জরুরি।
  </p>

  <ol class="space-y-3 list-none pl-0">
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">প্রথমত,</strong> হাদিসের সরাসরি ভাষায় মাছি ও পানীয়ের উল্লেখ রয়েছে। তাই আক্ষরিক পাঠের উপস্থিতি অস্বীকার করা যায় না।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">দ্বিতীয়ত,</strong> <bdi class="font-arabic inline-block px-1 text-xl leading-relaxed align-baseline" dir="rtl" lang="ar">جَنَاح</bdi> শব্দের ডানা ছাড়াও পার্শ্ব বা পক্ষ অর্থের অবকাশ থাকলেও এই নির্দিষ্ট হাদিসে রূপক অর্থে ব্যবহৃত হয়েছে, এমন প্রত্যক্ষ প্রমাণ আমাদের হাতে নেই।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">তৃতীয়ত,</strong> শিফা শব্দটি কুরআনে অন্তরের নিরাময় বোঝালেও সব ক্ষেত্রে তা একই অর্থ বহন করে না। সূরা নাহল ১৬:৬৯-এ মধুর প্রসঙ্গে শিফা এসেছে।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">চতুর্থত,</strong> কুরআনের ২:২০৮-এ সম্পূর্ণভাবে সিলমের মধ্যে প্রবেশের নির্দেশ থাকলেও হাদিসের গামস শব্দটি যে সরাসরি এই নির্দেশের প্রতীক, তা প্রমাণিত নয়।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">পঞ্চমত,</strong> মাছির এক ডানায় জীবাণু এবং অন্য ডানায় প্রতিষেধক থাকার দাবির বৈজ্ঞানিক প্রমাণও এখনো চূড়ান্ত নয়। কিছু গবেষণায় মাছির শরীর ও ডানায় জীবাণুরোধী উপাদানের কথা এসেছে। কিন্তু তা দিয়ে হাদিসের সম্পূর্ণ বক্তব্যের বৈজ্ঞানিক সত্যতা প্রতিষ্ঠা করা যায় না।
    </li>
  </ol>

  <div class="rounded-xl border border-amber-500/35 bg-amber-500/5 p-4 sm:p-5 text-base font-sans text-foreground/90 leading-relaxed">
    তাই এই নিবন্ধের রূপক ব্যাখ্যাকে সম্ভাব্য গবেষণামূলক পাঠ হিসেবে গ্রহণ করা উচিত, চূড়ান্ত বা প্রমাণিত ব্যাখ্যা হিসেবে নয়।
  </div>
</section>

<!-- Section 10 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১০</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      উপসংহার: রোগের মধ্যেই কি নিরাময়ের সম্ভাবনা?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মাছির দুই ডানা সম্পর্কিত হাদিসটি পুনরায় পড়ে আমার মনে যে প্রশ্নটি তৈরি হয়েছে, সেটি শুধু মাছির জীববৈজ্ঞানিক বৈশিষ্ট্য নিয়ে নয়। এটি মানুষের অন্তর্জগত নিয়েও একটি প্রশ্ন।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানুষের মধ্যে ভালো ও মন্দ উভয় প্রবণতা রয়েছে। তার মধ্যে অসংযমের সম্ভাবনা যেমন আছে, তেমনি আত্মশুদ্ধি ও সংযমের সম্ভাবনাও রয়েছে। কুরআন মানুষের এই দুই প্রবণতার কথা বলেছে। একই সঙ্গে সফলতার জন্য নফসের পরিশুদ্ধিকে গুরুত্ব দিয়েছে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন নিজেই অন্তরের জন্য শিফা। অর্থাৎ মানুষের অন্তর্গত অসুস্থতা থেকে মুক্তির একটি পথ কুরআনের নির্দেশনার মধ্যেই রয়েছে।
  </p>

  <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
    তাহলে মাছির এক ডানায় দাআ এবং অন্য ডানায় শিফার বক্তব্যকে কি মানুষের অন্তর্জগতের একটি রূপক হিসেবেও বিবেচনা করা যায়?
  </p>

  <!-- Proposed Reflection Card -->
  <div class="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">
      এখানে আমার প্রস্তাবিত ভাবনাটি হলো:
    </span>
    <p class="text-base sm:text-lg font-medium text-foreground leading-relaxed">
      মানুষের মধ্যে মন্দ ও ভালো উভয় প্রবণতা বিদ্যমান। কিন্তু মন্দ প্রবণতাকে নিষ্ক্রিয় ও নিয়ন্ত্রিত করার জন্য মানুষকে নিজের জীবনকে আল্লাহর নির্ধারিত বিধান ও শুদ্ধতার প্রক্রিয়ার মধ্যে সম্পূর্ণভাবে সমর্পণ করতে হবে। সেই আত্মসমর্পণ ও আত্মশুদ্ধির মধ্য দিয়েই অন্তরের রোগমুক্তি সম্ভব।
    </p>
    <p class="text-base text-foreground/90 leading-relaxed">
      এটি হাদিসটির একটি সম্ভাব্য কোর মিনিং হতে পারে। তবে এই অর্থকে হাদিসটির নিশ্চিত মূল বক্তব্য বলে দাবি করছি না। বরং কুরআনের সঙ্গে অর্থগত সামঞ্জস্য যাচাইয়ের একটি গবেষণামূলক প্রস্তাব হিসেবে রাখছি।
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আমার কাছে সবচেয়ে গুরুত্বপূর্ণ উপলব্ধি হলো, মানুষের মুক্তি কেবল মন্দকে চিনতে পারার মধ্যে নয়; বরং ভালোকে নিজের মধ্যে কার্যকর করে তোলার মধ্যে।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    শিফা শুধু রোগের বিপরীতে কোনো প্রতিষেধক নয়। কুরআনের ভাষায় এটি মানুষের অন্তর্জগতের নিরাময়ও। আর সেই নিরাময়ের জন্য প্রয়োজন নিজের সমগ্র অস্তিত্বকে সত্য, সংযম ও আল্লাহর নির্দেশিত জীবনব্যবস্থার মধ্যে সমর্পণ করা।
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border-2 border-[#d4af37]/45 shadow-xs">
    <p class="text-base sm:text-lg font-bold text-foreground leading-relaxed">
      Surface Meaning আমাদের বক্তব্যের বাহ্যিক রূপ দেখায়। Core Meaning আমাদের সেই বক্তব্যের অন্তর্নিহিত তাৎপর্য অনুসন্ধান করতে সাহায্য করে। কিন্তু উভয় অর্থের গ্রহণযোগ্যতা যাচাইয়ের মানদণ্ড হবে কুরআনের সামগ্রিক বক্তব্য ও ভাষাগত সামঞ্জস্য।
    </p>
  </div>
</section>

<!-- Quranic References & External Sources Section -->
<section class="space-y-6 pt-4 border-t border-border/70">
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      গবেষণায় ব্যবহৃত কুরআনিক রেফারেন্স
    </h3>
    <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm sm:text-base text-foreground/90 list-none pl-0">
      <li><strong class="font-sans text-primary">১.</strong> সূরা আন-নিসা ৪:৮২ — কুরআনের বক্তব্যে অসংগতি অনুসন্ধানের মানদণ্ড।</li>
      <li><strong class="font-sans text-primary">২.</strong> সূরা ইউনুস ১০:৫৭ — অন্তরের জন্য শিফা।</li>
      <li><strong class="font-sans text-primary">৩.</strong> সূরা আত-তাওবা ৯:১৪ — অন্তরের নিরাময়।</li>
      <li><strong class="font-sans text-primary">৪.</strong> সূরা আন-নাহল ১৬:৬৯ — মধুর মধ্যে শিফা।</li>
      <li><strong class="font-sans text-primary">৫.</strong> সূরা আল-ইসরা ১৭:৮২ — কুরআন শিফা ও রহমত।</li>
      <li><strong class="font-sans text-primary">৬.</strong> সূরা ফুসসিলাত ৪১:৪৪ — কুরআন হিদায়াত ও শিফা।</li>
      <li><strong class="font-sans text-primary">৭.</strong> সূরা আশ-শুআরা ২৬:৮০ — রোগমুক্তি।</li>
      <li><strong class="font-sans text-primary">৮.</strong> সূরা আল-বাকারা ২:১০ — অন্তরের রোগ।</li>
      <li><strong class="font-sans text-primary">৯.</strong> সূরা আল-আনফাল ৮:৪৯ — অন্তরের রোগ।</li>
      <li><strong class="font-sans text-primary">১০.</strong> সূরা আল-আহযাব ৩৩:৩২ — অন্তরের রোগ ও আচরণ।</li>
      <li><strong class="font-sans text-primary">১১.</strong> সূরা মুহাম্মদ ৪৭:২৯ — অন্তর্গত বিদ্বেষ ও রোগ।</li>
      <li><strong class="font-sans text-primary">১২.</strong> সূরা আশ-শামস ৯১:৭–১০ — ফুজূর, তাকওয়া ও নফসের পরিশুদ্ধি।</li>
      <li><strong class="font-sans text-primary">১৩.</strong> সূরা আল-বাকারা ২:২০৮ — সম্পূর্ণভাবে সিলমের মধ্যে প্রবেশ।</li>
      <li><strong class="font-sans text-primary">১৪.</strong> সূরা আর-রাদ ১৩:১১ — নিজেদের পরিবর্তনের মাধ্যমে অবস্থার পরিবর্তন।</li>
      <li><strong class="font-sans text-primary">১৫.</strong> সূরা আল-আনফাল ৮:২৪ — জীবন্ত করে তোলে এমন আহ্বানে সাড়া দেওয়া।</li>
    </ol>

    <div class="pt-3 border-t border-border/60">
      <p class="text-base font-bold font-sans text-primary">
        অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।
      </p>
    </div>
  </div>

  <div class="rounded-2xl border border-[#d4af37]/35 bg-muted/30 p-5 sm:p-6 space-y-3 font-sans">
    <h3 class="text-base sm:text-lg font-bold text-foreground">
      গবেষণার জন্য ব্যবহৃত অতিরিক্ত উৎস:
    </h3>
    <ul class="space-y-2 text-sm sm:text-base list-disc pl-5 text-foreground/90">
      <li>
        <a href="https://sunnah.com/bukhari:3320" target="_blank" rel="noopener noreferrer" class="text-primary font-medium hover:underline">
          সহিহ বুখারি ৩৩২০ — মূল আরবি হাদিস
        </a>
      </li>
      <li>
        <a href="https://corpus.quran.com/qurandictionary.jsp?root=$fy" target="_blank" rel="noopener noreferrer" class="text-primary font-medium hover:underline">
          Quranic Arabic Corpus — <bdi dir="rtl" lang="ar" class="font-arabic">ش ف ي</bdi> মূলের ছয়টি ব্যবহার
        </a>
      </li>
      <li>
        <a href="https://corpus.quran.com/search.jsp?q=lem:m~araD" target="_blank" rel="noopener noreferrer" class="text-primary font-medium hover:underline">
          Quranic Arabic Corpus — <bdi dir="rtl" lang="ar" class="font-arabic">م ر ض</bdi> মূলের ব্যবহার
        </a>
      </li>
    </ul>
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
      reading_time_minutes: READING_TIME_MINUTES,
      views_count: 0,
      featured: false,
      author_id: AUTHOR.id,
      category_id: HADITH_CATEGORY.id,
      category_ids: CATEGORIES.map((c) => c.id),
      tags: TAGS,
      category: HADITH_CATEGORY,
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
      reading_time_minutes: READING_TIME_MINUTES,
      views_count: 0,
      featured: false,
      author_id: AUTHOR.id,
      category_id: HADITH_CATEGORY.id,
      category_ids: CATEGORIES.map((c) => c.id),
      tags: TAGS,
      category: HADITH_CATEGORY,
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
      reading_time_minutes: READING_TIME_MINUTES,
      author_id: AUTHOR.id,
      author_name_bn: AUTHOR.name_bn,
      category_id: HADITH_CATEGORY.id,
      category_name_bn: HADITH_CATEGORY.name_bn,
      category_slug: HADITH_CATEGORY.slug,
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
    console.log("✅ Successfully prepended article to src/lib/allArticlesNav.ts");
  }

  // 4. Generate SQL file for Cloudflare D1 insertion
  const d1SqlPath = path.resolve("scripts/insert-article-hadith-fly-wings.sql");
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
  ${escapeSql(HADITH_CATEGORY.id)},
  ${escapeSql(JSON.stringify(CATEGORIES.map((c) => c.id)))},
  0,
  ${READING_TIME_MINUTES},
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

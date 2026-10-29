// scripts/publish-article-ali-imran-3-96.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { generateArticleOgSvg } from "./generate-article-og-images.mjs";

const ARTICLE_ID = "e8a3c942-127b-4d92-901e-5574imran096";
const SLUG = "root-words-applied-philosophy-surah-ali-imran-3-96-analysis";
const PUBLISHED_AT = new Date().toISOString();

const TITLE_BN = "শব্দমূল ও প্রায়োগিক দর্শনের আলোকে সূরা আল-ইমরানের ৯৬ নম্বর আয়াতের তাত্ত্বিক বিশ্লেষণ";
const TITLE_EN = "Theoretical Analysis of Surah Ali 'Imran (3:96) in Light of Root Words and Applied Philosophy";

const EXCERPT_BN = "সূরা আল-ইমরানের ৯৬ নম্বর আয়াতে বর্ণিত 'বাইত' ও 'বাক্কা'-এর আক্ষরিক অনুবাদের ঊর্ধ্বে উঠে মূল আরবী রুট ও প্রায়োগিক দর্শনের আলোকে এআর প্রধানের তাত্ত্বিক গবেষণা—যেখানে জড় কাঠামোর চেয়ে ঐশী বিধানের শ্রেষ্ঠত্ব, অহংকার চূর্ণকারী জীবনব্যবস্থা এবং বিশ্বজনীন মুক্তির দিকদর্শন তুলে ধরা হয়েছে।";
const EXCERPT_EN = "A groundbreaking Quranic investigation by AR Prodhan on Surah Ali 'Imran (3:96) examining root linguistics of Bayt and Bakkah, exploring the supremacy of divine constitution over physical masonry, and unpacking universal guidance beyond regionalism.";

const AUTHOR = {
  id: "d70139dc-cebc-4e25-a2cc-80c92a18b021",
  name_bn: "এআর প্রধান",
  name_en: "AR Prodhan",
  bio_bn: "আমি কুরআনের শব্দমূল, আরবি ভাষাতত্ত্ব, ব্যাকরণ ও প্রায়োগিক দর্শনের আলোকে আয়াতের অন্তর্নিহিত অর্থ অনুসন্ধানকারী একজন তত্ত্বনিষ্ঠ গবেষক। কুরআনের নিজস্ব ভাষা, শব্দের প্রয়োগ ও আয়াতের পারস্পরিক সামঞ্জস্যের ভিত্তিতে অর্থ বিশ্লেষণ ও অনুবাদে নিবেদিত। অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।",
  bio_en: "I am a principled researcher seeking to uncover the deeper meanings of Qur’anic verses through root-word analysis, Arabic linguistics, grammar, and applied philosophy. My work is dedicated to analyzing and translating the Qur’an based on its own language, the contextual usage of words, and the coherence among its verses. Translation is my endeavor; the Qur’an is my standard.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/v1793241339/AR%20Prodhan.jpg"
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
  "সূরা আল-ইমরান",
  "৩:৯৬",
  "এআর প্রধান",
  "রুট বিশ্লেষণ",
  "শব্দমূল",
  "বাইত",
  "বাক্কা",
  "মুবারাক",
  "প্রায়োগিক দর্শন",
  "কুরআন অন্বেষা"
];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক</span>
      <span class="px-2.5 py-1 rounded-full bg-[#d4af37]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/40 font-sans">গবেষণা</span>
      <span class="text-muted-foreground font-sans">• লেখক: এআর প্রধান</span>
      <span class="text-muted-foreground font-sans">• বিষয়: শব্দমূল ও প্রায়োগিক দর্শন</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      শব্দমূল ও প্রায়োগিক দর্শনের আলোকে সূরা আল-ইমরানের ৯৬ নম্বর আয়াতের তাত্ত্বিক বিশ্লেষণ
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      পবিত্র কুরআনের ৩ নম্বর সূরা আল-ইমরানের ৯৬ নম্বর আয়াতটি মানব সভ্যতার প্রথম আত্মিক ও সামাজিক নিয়মতান্ত্রিক ভিত্তির এক অবিস্মরণীয় ঘোষণা। এই আয়াতে স্রষ্টা মানবজাতির সার্বজনীন ঐক্যের প্রতীক হিসেবে যে কাঠামোর কথা বলেছেন, তা নিছক কোনো ভৌগোলিক স্থাপনা বা ইট-পাথরের ঘর নয়; বরং এর অন্তর্নিহিত শব্দমূলের বিশ্লেষণে উন্মোচিত হয় অহংকারমুক্ত, শোষণহীন ও ন্যায়ভিত্তিক এক চিরন্তন বিশ্বসংবিধান।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#d4af37]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল তাত্ত্বিক প্রতিপাদ্য: <em>'বাইত' কোনো নির্জীব ইট-পাথরের ঘর নয় বরং মানবজাতির সুশৃঙ্খল ঐশী ভিত্তি বা জীবনবিধান; আর 'বাক্কা' কেবল ভৌগোলিক সীমান্ত নয় বরং মানুষের আমিত্ব ও অহংকার চূর্ণ করে সমতার ভিত্তিতে আত্মিক মুক্তি অর্জনের এক বিশ্বজনীন ঐশী প্রক্রিয়া।</em>
      </p>
    </div>
  </div>
</div>

<!-- Section 1: মূল আরবী আয়াত ও ঐতিহ্যগত অনুবাদ -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        মূল আরবী আয়াত, উচ্চারণ ও প্রচলিত অনুবাদ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      সূরা আল-ইমরান: ৯৬
    </span>
  </div>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-7 rounded-2xl bg-card border border-[#d4af37]/40 shadow-sm space-y-5">
    <div class="flex items-center justify-between border-b border-border/40 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-1 rounded-full">
        কুরআন পাঠ ও তিলাওয়াত
      </span>
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md font-semibold">
        সূরা আল-ইমরান (৩), আয়াত ৯৬
      </span>
    </div>

    <!-- Golden Arabic Text -->
    <p style="color: #d4af37;" class="text-2xl sm:text-3xl md:text-4xl font-arabic font-bold text-center leading-loose dir-rtl tracking-wide" dir="rtl">
      إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِبَكَّةَ مُبَارَكًا وَهُدًى لِّلْعَالَمِينَ
    </p>

    <!-- Transliteration and Conventional Translation -->
    <div class="border-t border-border/60 pt-4 space-y-3 font-sans">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border/70">
        <p class="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Transliteration (উচ্চারণ):</p>
        <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold leading-relaxed">
          Inna awwala baitin wudi‘a lin-nāsi lalladhī bi-Bakkata mubārakan wa hudan lil-‘ālamīn.
        </p>
      </div>

      <div class="p-3.5 rounded-xl bg-card border border-border/70">
        <p class="text-xs font-bold text-primary uppercase tracking-wider mb-1">প্রচলিত ও ঐতিহ্যগত অনুবাদ (Conventional Translation):</p>
        <p style="font-style: italic;" class="text-sm sm:text-base text-foreground/90 leading-relaxed">
          "নিঃসন্দেহে সর্বপ্রথম ঘর যা মানুষের (ইবাদতের) জন্য স্থাপন করা হয়েছিল, তাতো মক্কায় (বাক্কায়) অবস্থিত; যা বরকতমণ্ডিত এবং সারা জাহানের জন্য পথপ্রদর্শক।"
        </p>
      </div>
    </div>
  </div>
</div>

<!-- Section 2: শব্দার্থ ও শব্দমূল (Root Words) বিশ্লেষণ টেবিল -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">২</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        আয়াতের শব্দার্থ ও শব্দমূল (Root Words) বিশ্লেষণ
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      ভাষাতাত্ত্বিক ও তাত্ত্বিক ভিত্তি
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    ঐতিহ্যগত বা আক্ষরিক অনুবাদের বাইরে কুরআনের শব্দগুলোর মূল ধাতু (Root Word) বিশ্লেষণ করলে এর গভীর রূপক ও প্রায়োগিক অর্থ প্রকাশ পায়:
  </p>

  <!-- Responsive Root Words Table -->
  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/40 shadow-xs font-sans bg-card">
    <table class="w-full text-left text-sm border-collapse">
      <thead>
        <tr class="bg-muted/80 text-foreground border-b border-border">
          <th class="p-4 font-bold text-xs sm:text-sm uppercase tracking-wider w-[18%]">শব্দ (Word)</th>
          <th class="p-4 font-bold text-xs sm:text-sm uppercase tracking-wider w-[18%]">মূল ধাতু / শব্দমূল (Root)</th>
          <th class="p-4 font-bold text-xs sm:text-sm uppercase tracking-wider w-[24%]">প্রচলিত অর্থ (Conventional Meaning)</th>
          <th class="p-4 font-bold text-xs sm:text-sm uppercase tracking-wider w-[40%]">প্রায়োগিক ও তাত্ত্বিক বিশ্লেষণ (Applied & Philosophical Meaning)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <!-- Row 1: Bayt -->
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-4 align-top">
            <span style="color: #d4af37;" class="font-arabic font-bold text-2xl block mb-1">بَيْت</span>
            <span class="text-xs font-semibold text-foreground/80">(বাইত)</span>
          </td>
          <td class="p-4 align-top font-semibold">
            <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">ب - ي - ت</span>
            <span class="text-xs text-muted-foreground font-sans">(বা - ইয়া - তা)</span>
          </td>
          <td class="p-4 align-top text-foreground/90">
            <span class="inline-block px-2 py-0.5 rounded bg-muted text-xs font-semibold mb-1">প্রথাগত অর্থ</span>
            <p class="text-sm font-medium">ঘর বা ইট-পাথরের কাঠামো</p>
          </td>
          <td class="p-4 align-top text-foreground/90 leading-relaxed">
            প্রথাগতভাবে একে 'ঘর' বলা হলেও এর প্রকৃত প্রায়োগিক অর্থ হলো—<strong>আশ্রয়স্থল, সুশৃঙ্খল ভিত্তি বা কোনো নিয়মতান্ত্রিক কাঠামো</strong>। এটি মানব সমাজকে সুসংহত করার জন্য স্রষ্টা প্রদত্ত প্রথম সামাজিক ও আত্মিক নিয়মতন্ত্র বা বৈশ্বিক সংবিধানকে নির্দেশ করে।
          </td>
        </tr>

        <!-- Row 2: Bakkah -->
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-4 align-top">
            <span style="color: #d4af37;" class="font-arabic font-bold text-2xl block mb-1">بَكَّة</span>
            <span class="text-xs font-semibold text-foreground/80">(বাক্কা)</span>
          </td>
          <td class="p-4 align-top font-semibold">
            <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">ب - ك - ك</span>
            <span class="text-xs text-muted-foreground font-sans">(বা - কাফ - কাফ)</span>
          </td>
          <td class="p-4 align-top text-foreground/90">
            <span class="inline-block px-2 py-0.5 rounded bg-muted text-xs font-semibold mb-1">প্রথাগত অর্থ</span>
            <p class="text-sm font-medium">মক্কা নগরীর প্রাচীন নাম</p>
          </td>
          <td class="p-4 align-top text-foreground/90 leading-relaxed">
            আরবি ব্যাকরণে 'বক্ক' (<span dir="rtl" class="font-arabic">بَكَّ</span>) ধাতুর মূল অর্থ হলো <strong>অহংকার চূর্ণ করা, অহমিকা ভেঙে ফেলা বা সমবেত হওয়া</strong>। সেই সুবাদে 'বাক্কা' কোনো নির্দিষ্ট ভূখণ্ডের নামের চেয়ে বরং এমন একটি আদর্শিক ব্যবস্থা বা প্রক্রিয়াকে বোঝায়, যা মানুষের ভেতরের আমিত্ব ও অহংকারকে গুঁড়িয়ে দেয়।
          </td>
        </tr>

        <!-- Row 3: Mubarak -->
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-4 align-top">
            <span style="color: #d4af37;" class="font-arabic font-bold text-2xl block mb-1">مُبَارَك</span>
            <span class="text-xs font-semibold text-foreground/80">(মুবারাক)</span>
          </td>
          <td class="p-4 align-top font-semibold">
            <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">ب - ر - ك</span>
            <span class="text-xs text-muted-foreground font-sans">(বা - রা - কাফ)</span>
          </td>
          <td class="p-4 align-top text-foreground/90">
            <span class="inline-block px-2 py-0.5 rounded bg-muted text-xs font-semibold mb-1">প্রথাগত অর্থ</span>
            <p class="text-sm font-medium">বরকতময় বা কল্যাণময়</p>
          </td>
          <td class="p-4 align-top text-foreground/90 leading-relaxed">
            এর অন্তর্নিহিত অর্থ হলো এমন এক <strong>স্থায়ী কল্যাণ, প্রাচুর্য ও প্রবৃদ্ধি</strong>—যা মানুষের আত্মিক, মানসিক ও সামাজিক জীবনকে সামগ্রিকভাবে সমৃদ্ধ ও বিকশিত করে।
          </td>
        </tr>

        <!-- Row 4: Hudan lil-'Alamin -->
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-4 align-top">
            <span style="color: #d4af37;" class="font-arabic font-bold text-2xl block mb-1">هُدًى لِّلْعَالَمِينَ</span>
            <span class="text-xs font-semibold text-foreground/80">(হুদাল্লিল আলামীন)</span>
          </td>
          <td class="p-4 align-top font-semibold">
            <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">هـ-د-ي & ع-ل-م</span>
            <span class="text-xs text-muted-foreground font-sans">(হা-দা-ইয়া এবং আইন-লাম-মীম)</span>
          </td>
          <td class="p-4 align-top text-foreground/90">
            <span class="inline-block px-2 py-0.5 rounded bg-muted text-xs font-semibold mb-1">প্রথাগত অর্থ</span>
            <p class="text-sm font-medium">বিশ্বজগতের জন্য পথপ্রদর্শক</p>
          </td>
          <td class="p-4 align-top text-foreground/90 leading-relaxed">
            এটি কোনো নির্দিষ্ট গোষ্ঠী, বর্ণ বা অঞ্চলের জন্য সীমাবদ্ধ নয়; বরং <strong>পুরো বিশ্বজগতের সামগ্রিক হিদায়াত, মুক্তি এবং সঠিক দিকদর্শন</strong> হিসেবে কাজ করে।
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 3: প্রায়োগিক ও প্রকৃত অনুবাদ (Applied Translation) -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৩</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        প্রায়োগিক ও প্রকৃত অনুবাদ (Applied Translation)
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      ভাবার্থ ও আত্মিক নির্যাস
    </span>
  </div>

  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#d4af37]/15 via-card to-primary/10 border-2 border-[#d4af37]/50 shadow-md space-y-4 font-sans">
    <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]">
      <span>✨</span> কুরআনের তাত্ত্বিক ও প্রায়োগিক অনুবাদ
    </div>
    <blockquote class="text-base sm:text-lg lg:text-xl text-foreground font-medium leading-relaxed italic border-l-4 border-[#d4af37] pl-4 sm:pl-6 my-2">
      "নিশ্চয়ই মানবজাতির জন্য সর্বপ্রথম যে নিয়মতান্ত্রিক ভিত্তি বা সংবিধান নির্ধারিত হয়েছিল, তা তো অহংকার চূর্ণকারী, বরকতময় এবং বিশ্বজগতের জন্য সঠিক পথনির্দেশ।"
    </blockquote>
    <p class="text-xs sm:text-sm text-muted-foreground">
      — সূরা আল-ইমরান (৩:৯৬)-এর মূল আরবী রুট ও প্রায়োগিক দর্শনের আলোকে পুনর্বিশ্লেষিত অনুবাদ।
    </p>
  </div>
</div>

<!-- Section 4: এই ব্যাখ্যার প্রায়োগিক ও দার্শনিক তাৎপর্য -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৪</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        এই ব্যাখ্যার প্রায়োগিক ও দার্শনিক তাৎপর্য
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      গভীর তাদাব্বুর
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    এই তাত্ত্বিক বিশ্লেষণের ওপর ভিত্তি করে আয়াতটির প্রধান তিনটি দার্শনিক দিক নিচে আলোচনা করা হলো:
  </p>

  <div class="grid grid-cols-1 gap-5 font-sans">
    <!-- Point 1 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center gap-2 text-primary font-bold text-base sm:text-lg">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs">১</span>
        <h3>জড় বস্তু বনাম ঐশী বিধানের শ্রেষ্ঠত্ব</h3>
      </div>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এই দৃষ্টিভঙ্গি অনুযায়ী, কোনো জড় বস্তু বা ইট-পাথরের দেয়াল নিজে কখনো মানুষের জন্য সরাসরি 'হিদায়াত' বা পথপ্রদর্শক হতে পারে না। স্রষ্টা প্রদত্ত জীবনবিধান, আদর্শ এবং উপদেশই মানুষের আসল হিদায়াত। মানুষ যখন এই ঐশী বিধানের সামনে নিজের অহমিকা বিসর্জন দিয়ে মাথা নত করে, তখনই তার প্রকৃত আত্মিক মুক্তি ঘটে।
      </p>
    </div>

    <!-- Point 2 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
      <div class="flex items-center gap-2 text-primary font-bold text-base sm:text-lg">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs">২</span>
        <h3>সামাজিক সমতা ও অহংকার মুক্তি</h3>
      </div>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        যেহেতু 'বাক্কা' শব্দের মূল অর্থই হলো অহংকার চূর্ণকারী, সেহেতু এই ব্যবস্থার মূল সামাজিক উদ্দেশ্য হলো মানবসমাজ থেকে শ্রেণীভেদ, বর্ণবাদ এবং ক্ষমতার অহংকার দূর করা। স্রষ্টার তৈরি এই সংবিধানে রাজা-প্রজা কিংবা ধনী-দরিদ্রের কোনো ভেদাভেদ নেই; এখানে সবার আইনি ও আত্মিক অবস্থান এক ও অভিন্ন।
      </p>
    </div>

    <!-- Point 3 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-3">
      <div class="flex items-center gap-2 text-[#b88e58] dark:text-[#ecd599] font-bold text-base sm:text-lg">
        <span class="flex size-7 items-center justify-center rounded-lg bg-[#d4af37]/15 text-[#b88e58] dark:text-[#ecd599] text-xs">৩</span>
        <h3>ভৌগোলিক সীমাবদ্ধতা ও একচেটিয়াকরণ থেকে মুক্তি</h3>
      </div>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        ধর্মের এই রূপক ও আদর্শিক ব্যাখ্যাটি একে কোনো নির্দিষ্ট দেশ, জাতি বা বংশের মানুষের বাণিজ্যিক ও রাজনৈতিক আধিপত্যের হাতিয়ার হতে দেয় না। এটি জোরালোভাবে প্রমাণ করে যে, স্রষ্টার মূল বাণী কোনো প্রাতিষ্ঠানিক ব্যবসা বা শোষণের মাধ্যম নয়, বরং এটি সম্পূর্ণ মানবকল্যাণকামী এবং সার্বজনীন এক শাশ্বত জীবনদর্শন।
      </p>
    </div>
  </div>
</div>

<!-- Section 5: উপসংহার -->
<div class="space-y-4 pt-6 border-t border-border/80">
  <div class="flex items-center gap-2">
    <span class="size-3 rounded-full bg-[#d4af37]"></span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      উপসংহার
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    সূরা আল-ইমরানের ৯৬ নম্বর আয়াতের এই গভীর অনুসন্ধান প্রমাণ করে যে, কুরআন কেবল অতীতের ঐতিহাসিক বা ভৌগোলিক বিবরণের সংকলন নয়; বরং তা প্রতিটি যুগে মানবজাতির মনস্তাত্ত্বিক রূপান্তর, সামাজিক সাম্য ও মুক্তির এক অনন্য দলিল। 'বাইত' ও 'বাক্কা'-এর অন্তর্নিহিত প্রায়োগিক দর্শনের মাধ্যমে কুরআন আমাদের শেখায় কীভাবে কৃত্রিম অহংকার চূর্ণ করে স্রষ্টার বিধানকে মানবকল্যাণের মূল ভিত্তি বানাতে হয়।
  </p>

  <div class="mt-6 p-4 rounded-xl bg-card border border-[#d4af37]/40 shadow-xs text-xs sm:text-sm text-muted-foreground font-sans">
    <span class="font-bold text-foreground">গবেষণার সারসংক্ষেপ:</span> স্রষ্টার বিধান কোনো জড় কাঠামোর মধ্যে সীমাবদ্ধ নয়; অহংকার বিলুপ্ত করে যে ঐশী ব্যবস্থা মানুষের মধ্যে সাম্য, ভ্রাতৃত্ব ও আত্মিক মুক্তি প্রতিষ্ঠা করে—তাহলো চিরন্তন 'বাইত' ও বিশ্বজগতের পথপ্রদর্শক।
  </div>
</div>

</div>`;

async function main() {
  console.log("🚀 Publishing Article:", TITLE_BN);

  // 1. Generate Luxury Golden OG Banner
  const ogSvg = generateArticleOgSvg({
    title: TITLE_BN,
    excerpt: EXCERPT_BN,
    categoryName: "কুরআনিক ও গবেষণা",
    authorName: AUTHOR.name_bn,
    domain: "quraan.bd"
  });

  const ogImagesDir = path.resolve("public/og/articles");
  if (!fs.existsSync(ogImagesDir)) {
    fs.mkdirSync(ogImagesDir, { recursive: true });
  }

  const ogImgPath = path.join(ogImagesDir, `${SLUG}.png`);
  await sharp(Buffer.from(ogSvg))
    .png({ quality: 95, compressionLevel: 8 })
    .toFile(ogImgPath);
  console.log("✅ Generated OG Banner at:", ogImgPath);

  // Sync to .output if exists
  const outputOgPath = path.resolve(`.output/public/og/articles/${SLUG}.png`);
  if (fs.existsSync(path.dirname(outputOgPath))) {
    fs.copyFileSync(ogImgPath, outputOgPath);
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
    reading_time_minutes: 7,
    published_at: PUBLISHED_AT,
    author_id: AUTHOR.id,
    published: true,
    author: AUTHOR,
    category: QURANIC_CATEGORY,
    categories: CATEGORIES,
    tags: TAGS,
    views_count: 0,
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
    reading_time_minutes: 7,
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
  7,
  0,
  ${escapeSql(JSON.stringify(TAGS))}
);
`;

  const sqlPath = path.resolve("scripts/insert-article-ali-imran-3-96.sql");
  fs.writeFileSync(sqlPath, sql, "utf-8");
  console.log("✅ Wrote D1 SQL file to:", sqlPath);
  console.log("🎉 All local files updated successfully!");
}

main().catch(console.error);

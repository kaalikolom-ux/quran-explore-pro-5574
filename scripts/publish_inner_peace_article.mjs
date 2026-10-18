// scripts/publish_inner_peace_article.mjs
// Automated publisher for the article "অন্তরের প্রশান্তি ও প্রকৃত সফলতার সন্ধানে: কুরআনের আলোকচ্ছটা" by Alam M. (আলম এম.)

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = "7116ffed-6074-4403-aafd-691c10d2fa1c";
const ARTICLE_SLUG = "inner-peace-and-true-success-quranic-illumination";
const PUBLISHED_DATE = "2026-10-18T19:05:00.000Z";

const title_bn = "অন্তরের প্রশান্তি ও প্রকৃত সফলতার সন্ধানে: কুরআনের আলোকচ্ছটা";
const title_en = "In Search of Inner Peace and True Success: The Illumination of the Quran";

const excerpt_bn = "পার্থিব ধন-সম্পদ, ক্ষমতা ও ভোগ-বিলাসের মাঝে মানুষ যে শান্তি খোঁজে, তা ক্ষণস্থায়ী। আল্লাহর জিকির, আখিরাত-সচেতনতা, পিতা-মাতার সেবা, দৃষ্টি ও অন্তরের সংযম, তাকওয়া এবং বিনয়ের মাঝে কীভাবে প্রকৃত আত্মিক প্রশান্তি ও চিরস্থায়ী সফলতা নিহিত—কুরআনের ৬টি মৌলিক দিকনির্দেশনার আলোকে আলম এম.-এর আলোকপাত।";
const excerpt_en = "Worldly pursuits and material luxuries offer fleeting gratification, but enduring tranquility and authentic success reside in Allah's remembrance, filial devotion, chastity, Taqwa, and humility. A profound Quranic exploration of 6 spiritual pillars by Alam M.";

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "অন্তরের প্রশান্তি",
  "প্রকৃত সফলতা",
  "জিকিরুল্লাহ",
  "তাকওয়া",
  "পিতা-মাতার খেদমত",
  "দৃষ্টির হেফাজত",
  "বিনয়",
  "সূরা আর-রাদ",
  "সূরা আল-ইসরা",
  "আলম এম."
];

const author = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryPrimary = {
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

const categorySecondary = {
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

const categories = [categoryPrimary, categorySecondary];

const content_bn = `<div class="space-y-10 font-serif text-foreground/90 leading-relaxed text-base sm:text-lg">

  <!-- Hero Lead & ভূমিকা -->
  <section class="space-y-4">
    <div class="my-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/15 via-[#b88e58]/10 to-transparent border-l-4 border-primary shadow-xs space-y-4">
      <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
        <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক</span>
        <span class="px-2.5 py-1 rounded-full bg-[#b88e58]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#b88e58]/35 font-sans">গবেষণা</span>
        <span class="text-muted-foreground font-sans">• লেখক: <strong>আলম এম.</strong></span>
      </div>
      <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground leading-snug">
        অন্তরের প্রশান্তি ও প্রকৃত সফলতার সন্ধানে: কুরআনের আলোকচ্ছটা
      </h1>
      <p class="text-sm sm:text-base font-sans font-semibold text-[#b88e58] dark:text-[#ecd599] tracking-wide">
        পার্থিব মরীচিকা বনাম শাশ্বত আত্মিক প্রশান্তি: ৬টি অলঙ্ঘনীয় ঐশ্বরিক নির্দেশনার বাস্তবমুখী পর্যালোচনা
      </p>
      <div class="pt-2">
        <blockquote class="p-4 rounded-xl border-l-4 border-[#b88e58] bg-background/80 dark:bg-card italic text-foreground text-sm sm:text-base leading-relaxed">
          “মানবজীবন এক নিরন্তর অনুসন্ধানের নাম। মানুষ আজীবন সুখ, শান্তি, সম্মান এবং সফলতা খুঁজে বেড়ায়। কিন্তু অধিকাংশ সময়ই মানুষ তা খোঁজে ভুল পথে এবং ভুল জায়গায়। পার্থিব ধন-সম্পদ, ক্ষমতা এবং ভোগ-বিলাসের মাঝে মানুষ যে শান্তি খোঁজে, তা আসলে ক্ষণস্থায়ী। প্রকৃত শান্তি ও চিরস্থায়ী সফলতা লুকিয়ে আছে আল্লাহর জিকির, তাকওয়া, বিনয় এবং পিতা-মাতার সেবার মাঝে। পবিত্র কুরআন আমাদের সেই সঠিক পথের সন্ধান দেয়।”
        </blockquote>
      </div>
    </div>

    <p class="my-3.5">
      আধুনিক পৃথিবীর সবচেয়ে বড় সংকট হলো আত্মিক শূন্যতা ও দিকভ্রান্তি। প্রযুক্তির অভাবনীয় বিকাশ ও বস্তুগত প্রাচুর্যের এই যুগে মানুষের বাহ্যিক জীবন চাকচিক্যময় হলেও ভেতরটা যেন এক অশান্ত মরুভূমি। মানুষ প্রতিনিয়ত শান্তির খোঁজে এক দুয়ার থেকে অন্য দুয়ারে ছুটছে, ক্ষণস্থায়ী মোহের পেছনে জীবনের অমূল্য সময় অপচয় করছে। অথচ মহাবিশ্বের সৃষ্টিকর্তা আল্লাহ তাআলা মানুষের স্বভাব-প্রকৃতি (ফিতরাত) এবং অন্তরের গঠন সম্পর্কে সবচেয়ে বেশি অবগত। তিনি পবিত্র কুরআনে এমন কিছু মৌলিক জীবননীতি স্পষ্ট করে দিয়েছেন, যা ধারণ করলে একজন মানুষ দুনিয়ার কোলাহলের মাঝেও অন্তরের অপার্থিব প্রশান্তি এবং আখেরাতে অনন্ত মুক্তি নিশ্চিত করতে পারে। নিচে কুরআনের আলোকে সেই আলোকবর্তিকাস্বরূপ দিকনির্দেশনাগুলো বিস্তারিত তুলে ধরা হলো:
    </p>
  </section>

  <!-- ১. হৃদয়ের প্রকৃত প্রশান্তি: আল্লাহর জিকির -->
  <section class="space-y-4 pt-2">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm font-sans">১</span>
        <span>হৃদয়ের প্রকৃত প্রশান্তি: আল্লাহর জিকির</span>
      </h2>
    </div>

    <p class="my-3.5">
      আজকের পৃথিবীতে মানসিক অশান্তি, একাকীত্ব ও হতাশা এক বড় ব্যাধি হিসেবে রূপ নিয়েছে। মানুষ বিনোদন, সামাজিক যোগাযোগমাধ্যম এবং ভোগ-বিলাসের রঙিন আবরণে শান্তি খোঁজার চেষ্টা করে। কিন্তু এসব বাহ্যিক উপাদান সাময়িক আনন্দ দিলেও মনের ভেতরের গভীর শূন্যতা পূরণ করতে সম্পূর্ণ ব্যর্থ হয়। প্রকৃত আত্মিক তৃপ্তি ও প্রশান্তি কেবল তখনই লাভ করা সম্ভব, যখন সৃষ্টির সাথে তার পরম স্রষ্টার নিবিড় সংযোগ স্থাপিত হয়—আর তা সম্ভব কেবল আল্লাহর স্মরণের (জিকির) মাধ্যমে।
    </p>

    <!-- সূরা আর-রাদ ১৩:২৮ আয়াত কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 font-sans">
          সূরা আর-রাদ ১৩:২৮
        </span>
        <span class="text-xs text-muted-foreground font-sans">চিত্তের পরম স্থিতি</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong class="not-italic text-primary font-sans font-semibold">Transliteration:</strong> Allatheena aamanoo watatmainnu quloobuhum bithikri Allahi ala bithikri Allahi tatmainnu alquloob.
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">বাংলা অনুবাদ:</strong> “যারা ঈমান আনে এবং আল্লাহর স্মরণে যাদের চিত্ত প্রশান্ত হয়; জেনে রেখ, আল্লাহর স্মরণেই কেবল চিত্ত প্রশান্ত হয়।” <span class="text-xs text-muted-foreground font-sans block mt-1">— [সূরা আর-রাদ, আয়াত: ২৮]</span>
        </div>
      </div>
    </div>

    <p class="my-3.5">
      আয়াতে ব্যবহৃত <strong>‘তাত্বমাইন্নু’ (تَطْمَئِنُّ)</strong> শব্দটির অর্থ হলো এমন এক পরম স্থিরতা বা প্রশান্তি যেখানে কোনো সংশয়, ভীতি বা অস্থিরতার দোলাচল থাকে না। অন্তরের তৃষ্ণা জাগতিক কোনো বস্তুতে মেটে না; কারণ রুহের খোরাক হলো আল্লাহর নৈকট্য। যখন কোনো বান্দা প্রতিদিনের ব্যস্ততায় আল্লাহর স্মরণে নিমগ্ন থাকে, তখন পার্থিব উদ্বেগ ও উৎকণ্ঠা তাকে কাবু করতে পারে না।
    </p>
  </section>

  <!-- ২. ক্ষণস্থায়ী দুনিয়া বনাম চিরস্থায়ী জান্নাত -->
  <section class="space-y-4 pt-2">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm font-sans">২</span>
        <span>ক্ষণস্থায়ী দুনিয়া বনাম চিরস্থায়ী জান্নাত</span>
      </h2>
    </div>

    <p class="my-3.5">
      মানুষ সহজাতভাবেই নগদ পাওনা ভালোবাসে। দুনিয়ার চাকচিক্য ও তাৎক্ষণিক সুখ-স্বাচ্ছন্দ্যকে পরম পাওয়া মনে করে এর পেছনে মানুষ নিজের সব শক্তি ব্যয় করে। অথচ বাস্তব সত্য হলো, এই পার্থিব জীবন কেবলই একটি ক্ষণস্থায়ী পরীক্ষা ক্ষেত্র (পরীক্ষাগার)। এখানকার কোনো অর্জনই স্থায়ী নয় এবং কোনো ক্ষতিও চিরন্তন নয়। চিরস্থায়ী সুখ, প্রকৃত সম্মান ও অনাবিল শান্তির একমাত্র নিবাস হলো পরকাল বা জান্নাত।
    </p>

    <!-- সূরা আল-আ'লা ৮৭:১৬-১৭ আয়াত কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 font-sans">
          সূরা আল-আ'লা ৮৭:১৬-১৭
        </span>
        <span class="text-xs text-muted-foreground font-sans">শাশ্বত অগ্রাধিকার</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا ۝ وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong class="not-italic text-primary font-sans font-semibold">Transliteration:</strong> Bal tu/thiroona alhayata addunya. Wal-akhiratu khayrun waabqa.
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">বাংলা অনুবাদ:</strong> “বস্তুত তোমরা পার্থিব জীবনকে প্রাধান্য দিয়ে থাকো। অথচ পরকালের জীবনই উৎকৃষ্টতর এবং অধিক স্থায়ী।” <span class="text-xs text-muted-foreground font-sans block mt-1">— [সূরা আল-আ'লা, আয়াত: ১৬-১৭]</span>
        </div>
      </div>
    </div>

    <p class="my-3.5">
      কুরআন আমাদের বস্তুবাদী মোহ থেকে চোখ ফিরিয়ে বৃহত্তর মহাজাগতিক সত্যের দিকে তাকাতে শেখায়। যে ব্যক্তি জানে যে দুনিয়া একটি যাত্রাপথ মাত্র, সে দুনিয়ার ছোটখাটো অপ্রাপ্তি বা আঘাতে ভেঙে পড়ে না। আখিরাতকে চূড়ান্ত লক্ষ্য বানিয়ে পথ চললে জীবনের প্রতিটি সিদ্ধান্ত ভারসাম্যপূর্ণ, নির্লোভ ও শান্তিময় হয়ে ওঠে।
    </p>
  </section>

  <!-- ৩. পিতা-মাতার খেদমতে জীবনের বরকত -->
  <section class="space-y-4 pt-2">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm font-sans">৩</span>
        <span>পিতা-মাতার খেদমতে জীবনের বরকত</span>
      </h2>
    </div>

    <p class="my-3.5">
      পার্থিব জীবনে মানুষ বড় বড় পদমর্যাদা, ক্যারিয়ারের সাফল্য ও সামাজিক প্রতিপত্তির মাঝে বরকত এবং সম্মান খোঁজে। কিন্তু ইসলামের অনন্য জীবনদর্শনে জীবনের মূল বরকত, গৃহের নিরাপত্তা ও আল্লাহর পরম সন্তুষ্টি লুকিয়ে রাখা হয়েছে পিতা-মাতার সেবার মধ্যে। আল্লাহর একত্ববাদের স্বীকৃতির পরপরই যে দায়িত্বটি কুরআন সবচেয়ে গুরুত্ব সহকারে স্মরণ করিয়ে দেয়, তা হলো পিতা-মাতার প্রতি ইহসান।
    </p>

    <!-- সূরা আল-ইসরা ১৭:২৩ আয়াত কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 font-sans">
          সূরা আল-ইসরা ১৭:২৩
        </span>
        <span class="text-xs text-muted-foreground font-sans">তাওহীদের পরেই দায়িত্ব</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong class="not-italic text-primary font-sans font-semibold">Transliteration:</strong> Waqada rabbuka alla taAAbudoo illa iyyahu wabilwalidayni ihsana.
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">বাংলা অনুবাদ:</strong> “তোমার প্রতিপালক আদেশ দিয়েছেন যে, তোমরা তিনি ছাড়া অন্য কারও ইবাদত করবে না এবং পিতা-মাতার সাথে সদ্ব্যবহার করবে।” <span class="text-xs text-muted-foreground font-sans block mt-1">— [সূরা আল-ইসরা, আয়াত: ২৩]</span>
        </div>
      </div>
    </div>

    <p class="my-3.5">
      কুরআনে <strong>‘ইহসান’ (إِحْسَانًا)</strong> শব্দটির ব্যবহার অত্যন্ত গভীর। এর অর্থ কেবল প্রয়োজন মেটানো নয়, বরং বিনম্র ভালোবাসা, শ্রদ্ধা ও সর্বোত্তম আন্তরিকতার সাথে তাদের সান্নিধ্যে থাকা। পিতা-মাতার দোয়া মানুষের জীবনের সমস্ত জটিলতা ও বিপদাপদ দূর করার এক অমূল্য চাবিকাঠি। তাদের মুখে হাসি ফোটাতে পারার মধ্যেই জীবনের প্রকৃত বরকত ও আত্মিক শান্তি নিহিত।
    </p>
  </section>

  <!-- ৪. পাপমুক্ত জীবন: দৃষ্টি ও অন্তরের হেফাজত -->
  <section class="space-y-4 pt-2">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm font-sans">৪</span>
        <span>পাপমুক্ত জীবন: দৃষ্টি ও অন্তরের হেফাজত</span>
      </h2>
    </div>

    <p class="my-3.5">
      বর্তমান যুগ অবাধ তথ্যপ্রবাহ ও উন্মুক্ত দৃশ্যায়নের যুগ। মানুষ অবাধ স্বাধীনতার নামে চোখ ও প্রবৃত্তির দাস হয়ে পড়ছে, যার পরিণতি হলো আত্মিক বিষন্নতা, পারিবারিক ভাঙন ও চারিত্রিক পতন। চোখ হলো মানুষের অন্তরের প্রবেশদ্বার—চোখ যা দেখে, মন তা নিয়ে কল্পনা করে এবং পরিশেষে তা কর্মে রূপ নেয়। চোখ ও অন্তরের পবিত্রতা বজায় না রাখলে অন্তরে কখনো প্রশান্তির আলো প্রবেশ করতে পারে না।
    </p>

    <!-- সূরা আন-নূর ২৪:৩০ আয়াত কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 font-sans">
          সূরা আন-নূর ২৪:৩০
        </span>
        <span class="text-xs text-muted-foreground font-sans">আত্মিক পবিত্রতার বর্ম</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ ۗ إِنَّ اللَّهَ خَبِيرٌ بِمَا يَصْنَعُونَ
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong class="not-italic text-primary font-sans font-semibold">Transliteration:</strong> Qul lilmu/mineena yaghuddoo min absarihim wayahfathoo furoojahum thalika azka lahum inna Allaha khabeerun bima yasnaAAoon.
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">বাংলা অনুবাদ:</strong> “মুমিনদেরকে বলুন, তারা যেন তাদের দৃষ্টি নত রাখে এবং তাদের লজ্জাস্থানের হেফাজত করে। এটিই তাদের জন্য অধিকতর পবিত্র। নিশ্চয়ই তারা যা কিছু করে, আল্লাহ সে বিষয়ে সম্যক অবহিত।” <span class="text-xs text-muted-foreground font-sans block mt-1">— [সূরা আন-নূর, আয়াত: ৩০]</span>
        </div>
      </div>
    </div>

    <p class="my-3.5">
      কুরআন স্পষ্ট বলে দিয়েছে যে দৃষ্টিকে সংযত রাখা হলো মানুষের জন্য <strong>‘আযকা’ (أَزْكَىٰ)</strong>—অর্থাৎ সবচেয়ে পবিত্র ও বিকাশমান পথ। নিষিদ্ধ জিনিস দেখার মোহ এক ধরণের আত্মিক বিষাক্ততা তৈরি করে যা হৃদয়ের নূর কেড়ে নেয়। দৃষ্টি ও যৌনাঙ্গের হেফাজতের মাধ্যমে একজন মানুষ তার আত্মসম্মান, মনের একাগ্রতা এবং নির্মল চরিত্র সুরক্ষিত রাখতে পারে।
    </p>
  </section>

  <!-- ৫. প্রকৃত সফলতা: তাকওয়া ও আল্লাহভীতি -->
  <section class="space-y-4 pt-2">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm font-sans">৫</span>
        <span>প্রকৃত সফলতা: তাকওয়া ও আল্লাহভীতি</span>
      </h2>
    </div>

    <p class="my-3.5">
      সমাজে অনেকে মনে করে চাতুর্য, মিথ্যাচার, ধোঁকাবাজি বা সুযোগসন্ধানী কূটকৌশলের মাধ্যমে হয়তো সাময়িকভাবে লাভবান হওয়া বা ক্যারিয়ারে এগিয়ে যাওয়া যায়। কিন্তু এটি এক মহাভ্রান্তি। অনৈতিক পথে অর্জিত সাফল্য কখনো বরকত বয়ে আনে না, বরং ভেতরে এক চিরস্থায়ী অপরাধবোধ ও ভীতির জন্ম দেয়। মহান আল্লাহর দরবারে সম্মান ও সফলতার একমাত্র মাপকাঠি হলো তাকওয়া—অর্থাৎ গোপনে ও প্রকাশ্যে আল্লাহকে ভয় করে সত্যের ওপর অটল থাকা।
    </p>

    <!-- সূরা আত-তালাক ৬৫:২ আয়াত কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 font-sans">
          সূরা আত-তালাক ৬৫:২
        </span>
        <span class="text-xs text-muted-foreground font-sans">সংকট উত্তরণের ঐশ্বরিক পথ</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong class="not-italic text-primary font-sans font-semibold">Transliteration:</strong> Waman yattaqi Allaha yajAAal lahu makhraja.
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">বাংলা অনুবাদ:</strong> “আর যে কেউ আল্লাহকে ভয় করে (তাকওয়া অবলম্বন করে), আল্লাহ তার জন্য (সংকট থেকে) উত্তরণের কোনো পথ বের করে দেবেন।” <span class="text-xs text-muted-foreground font-sans block mt-1">— [সূরা আত-তালাক, আয়াত: ২]</span>
        </div>
      </div>
    </div>

    <p class="my-3.5">
      আল্লাহর এই প্রতিশ্রুতি শাশ্বত ও অলঙ্ঘনীয়। যে ব্যক্তি নিজের জীবনে তাকওয়া অবলম্বন করে, আল্লাহ তার চরম সংকটময় মুহূর্তেও এমন অলৌকিক ও অভাবনীয় উপায়ে পথ খুলে দেন যা সে কখনো কল্পনাও করেনি। তাকওয়াবান ব্যক্তি কখনো একাকী বা অসহায় হয় না; স্বয়ং মহাবিশ্বের প্রতিপালক তার সহায় হন।
    </p>
  </section>

  <!-- ৬. অহংকার বনাম বিনয়: প্রকৃত উচ্চতা -->
  <section class="space-y-4 pt-2">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm font-sans">৬</span>
        <span>অহংকার বনাম বিনয়: প্রকৃত উচ্চতা</span>
      </h2>
    </div>

    <p class="my-3.5">
      মানুষ যখন কিছুটা জ্ঞান, অর্থ বা ক্ষমতার মালিক হয়, তখন তার মনে অজান্তেই অহংকার ও আত্মগর্বের বিষবাষ্প দানা বাঁধে। সে অন্যকে হেয় মনে করে এবং উদ্ধত আচরণ প্রদর্শন করে নিজেকে বড় প্রমাণ করতে চায়। কিন্তু অহংকার হলো প্রথম গুনাহ যার কারণে ইবলিস অভিশপ্ত হয়েছিল। ইসলামের শিক্ষা হলো—উদ্ধত্য মানুষকে সম্মানিত করে না বরং লাঞ্ছিত করে; আর বিনম্রতাই হলো প্রকৃত মহত্ত্বের ভূষণ।
    </p>

    <!-- সূরা আল-ফুরকান ২৫:৬৩ আয়াত কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 font-sans">
          সূরা আল-ফুরকান ২৫:৬৩
        </span>
        <span class="text-xs text-muted-foreground font-sans">রহমানের খাটি বান্দা</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong class="not-italic text-primary font-sans font-semibold">Transliteration:</strong> WaAAbadu arrahmani allatheena yamshoona AAala al-ardi hawna.
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">বাংলা অনুবাদ:</strong> “আর দয়াময় রহমানের বান্দা তারাই, যারা পৃথিবীতে নম্রভাবে চলাফেরা করে।” <span class="text-xs text-muted-foreground font-sans block mt-1">— [সূরা আল-ফুরকান, আয়াত: ৬৩]</span>
        </div>
      </div>
    </div>

    <p class="my-3.5">
      <strong>‘হাওনান’ (هَوْنًا)</strong> শব্দের অর্থ হলো কোনো ধরণের কৃত্রিম অহমিকা, দম্ভ বা অবজ্ঞা ছাড়া সম্পূর্ণ বিনয়ী, ধীরস্থির ও অমায়িক আচরণ। যে ব্যক্তি মাটির বুকে বিনয়ের সাথে হাঁটে এবং মানুষের সাথে কোমল ভাষায় কথা বলে, আল্লাহ তাকে সৃষ্টিজগতের কাছে শ্রদ্ধেয় করে তোলেন এবং পরকালে তাকে উচ্চ মর্যাদা দান করেন।
    </p>
  </section>

  <!-- ৬টি মৌলিক নীতি ও সফলতার সারসংক্ষেপ সারণি -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>📊 আত্মিক প্রশান্তি ও সফলতার ৬টি কুরআনিক স্তম্ভ: তুলনামূলক রূপরেখা</span>
      </h2>
    </div>

    <p class="my-3.5">
      পবিত্র কুরআনের এই ৬টি মৌলিক স্তম্ভ মানবজীবনের ব্যক্তিগত, পারিবারিক, মানসিক ও সামাজিক স্তরে যে গভীর পরিবর্তন আনে, তা নিচের সারসংক্ষেপে এক নজরে উপলব্ধি করা যায়:
    </p>

    <div class="overflow-hidden rounded-2xl border border-border/80 shadow-xs bg-card">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
          <thead>
            <tr class="bg-primary/10 border-b border-border/80 text-foreground font-bold">
              <th class="p-3.5 sm:p-4">স্তম্ভ / মাত্রা</th>
              <th class="p-3.5 sm:p-4">কুরআনের দিকনির্দেশনা</th>
              <th class="p-3.5 sm:p-4">সংশ্লিষ্ট আয়াত</th>
              <th class="p-3.5 sm:p-4">বাস্তব জীবনের রূপান্তর</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/60">
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="p-3.5 sm:p-4 font-bold text-primary">১. মানসিক প্রশান্তি</td>
              <td class="p-3.5 sm:p-4">আল্লাহর জিকির ও সার্বক্ষণিক স্মরণ</td>
              <td class="p-3.5 sm:p-4 font-sans font-medium text-xs sm:text-sm">সূরা আর-রাদ (১৩:২৮)</td>
              <td class="p-3.5 sm:p-4 text-muted-foreground">হতাশা ও অস্থিরতা থেকে মুক্তি, হৃদয়ের গভীর স্থিতি</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="p-3.5 sm:p-4 font-bold text-primary">২. জীবনদর্শন</td>
              <td class="p-3.5 sm:p-4">আখিরাত-কেন্দ্রিক চিন্তা ও অগ্রাধিকার</td>
              <td class="p-3.5 sm:p-4 font-sans font-medium text-xs sm:text-sm">সূরা আল-আ'লা (৮৭:১৬-১৭)</td>
              <td class="p-3.5 sm:p-4 text-muted-foreground">পার্থিব ক্ষতিতে অবিচল থাকা, শাশ্বত কল্যাণের অন্বেষণ</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="p-3.5 sm:p-4 font-bold text-primary">৩. পারিবারিক বরকত</td>
              <td class="p-3.5 sm:p-4">পিতা-মাতার খেদমত ও সর্বোচ্চ ইহসান</td>
              <td class="p-3.5 sm:p-4 font-sans font-medium text-xs sm:text-sm">সূরা আল-ইসরা (১৭:২৩)</td>
              <td class="p-3.5 sm:p-4 text-muted-foreground">জীবনে বরকত ও আল্লাহর সন্তুষ্টি অর্জন, গৃহের শান্তি</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="p-3.5 sm:p-4 font-bold text-primary">৪. চারিত্রিক সুরক্ষা</td>
              <td class="p-3.5 sm:p-4">দৃষ্টি ও অন্তরের পবিত্রতা রক্ষা</td>
              <td class="p-3.5 sm:p-4 font-sans font-medium text-xs sm:text-sm">সূরা আন-নূর (২৪:৩০)</td>
              <td class="p-3.5 sm:p-4 text-muted-foreground">আত্মমর্যাদাবোধ বৃদ্ধি, প্রবৃত্তি ও কুপ্রভাব থেকে মুক্তি</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="p-3.5 sm:p-4 font-bold text-primary">৫. সংকট উত্তরণ</td>
              <td class="p-3.5 sm:p-4">তাকওয়া ও আল্লাহভীতি অবলম্বন</td>
              <td class="p-3.5 sm:p-4 font-sans font-medium text-xs sm:text-sm">সূরা আত-তালাক (৬৫:২)</td>
              <td class="p-3.5 sm:p-4 text-muted-foreground">অভাবনীয় উৎস থেকে সাহায্য ও পথ উন্মোচন</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="p-3.5 sm:p-4 font-bold text-primary">৬. সামাজিক ব্যক্তিত্ব</td>
              <td class="p-3.5 sm:p-4">বিনয় ও নিরহংকার আচরণ</td>
              <td class="p-3.5 sm:p-4 font-sans font-medium text-xs sm:text-sm">সূরা আল-ফুরকান (২৫:৬৩)</td>
              <td class="p-3.5 sm:p-4 text-muted-foreground">মানুষের আস্থা ও ভালোবাসা লাভ, আল্লাহর প্রিয়পাত্র হওয়া</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- উপসংহার -->
  <section class="space-y-4 pt-4">
    <div class="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-[#b88e58]/15 to-transparent border-l-4 border-primary shadow-xs space-y-4">
      <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary font-sans">
        <span class="size-2.5 rounded-full bg-primary animate-pulse"></span>
        <span>উপসংহার ও আত্মিক উপলব্ধি</span>
      </div>
      <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
        শাশ্বত মুক্তির রাজপথ
      </h2>
      <p class="text-sm sm:text-base text-foreground leading-relaxed">
        মানুষের তৈরি করা নিয়ম বা সাময়িক মোহের পেছনে ছুটে কখনো প্রকৃত আফিয়াত (নিরাপত্তা) ও শান্তি পাওয়া যায় না। জীবনের প্রতিটি ক্ষেত্রে সঠিক পথের সন্ধান পেতে হলে আমাদের কুরআনের এই শাশ্বত বাণীগুলোকে বুকে ধারণ করতে হবে। ভুল জায়গায় সুখ না খুঁজে, আল্লাহর দেখানো পথে চললেই ইহকাল ও পরকালে মুক্তি মিলবে।
      </p>
      <div class="p-4 rounded-xl bg-background/80 dark:bg-card border border-primary/20 text-center font-serif text-primary font-semibold text-base sm:text-lg">
        “মহান আল্লাহ আমাদের সবাইকে সঠিক বুঝ দান করুন, কুরআনের হেদায়াতকে জীবনের প্রতিটি পদক্ষেপে ধারণ করার তৌফিক দিন এবং আমাদের অন্তরকে তাঁর জিকির ও সন্তুষ্টিতে প্রশান্ত করে তুলুন। আমীন।”
      </div>
    </div>
  </section>

</div>`;

const articleMeta = {
  id: ARTICLE_ID,
  slug: ARTICLE_SLUG,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  cover_image_url: null,
  published: true,
  published_at: PUBLISHED_DATE,
  created_at: PUBLISHED_DATE,
  updated_at: PUBLISHED_DATE,
  tags,
  author_id: author.id,
  category_id: categoryPrimary.id,
  category_ids: [categoryPrimary.id, categorySecondary.id],
  author,
  category: categoryPrimary,
  categories
};

console.log("1. Injecting article meta into src/lib/staticArticlesMeta.ts...");
const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
let metaContent = fs.readFileSync(metaPath, 'utf8');
const metaAnchor = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n';
if (!metaContent.includes(ARTICLE_ID)) {
  const metaItemStr = '  ' + JSON.stringify(articleMeta, null, 2) + ',\n';
  metaContent = metaContent.replace(metaAnchor, metaAnchor + metaItemStr);
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Injected into src/lib/staticArticlesMeta.ts");
} else {
  console.log("ℹ️ Already present in staticArticlesMeta.ts");
}

console.log("2. Injecting article into src/lib/allArticlesNav.ts...");
const navPath = path.resolve('src/lib/allArticlesNav.ts');
let navContent = fs.readFileSync(navPath, 'utf8');
const navAnchor = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n';
const navItem = {
  id: ARTICLE_ID,
  slug: ARTICLE_SLUG,
  title_bn,
  title_en,
  published_at: PUBLISHED_DATE,
  category_id: categoryPrimary.id
};
if (!navContent.includes(ARTICLE_ID)) {
  const navItemStr = JSON.stringify(navItem, null, 2) + ',\n';
  navContent = navContent.replace(navAnchor, navAnchor + navItemStr);
  fs.writeFileSync(navPath, navContent, 'utf8');
  console.log("✅ Injected into src/lib/allArticlesNav.ts");
} else {
  console.log("ℹ️ Already present in allArticlesNav.ts");
}

console.log("3. Injecting URL into public/sitemap.xml...");
const sitemapPath = path.resolve('public/sitemap.xml');
let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
const sitemapEntry = `  <url>
    <loc>https://quraan.bd/articles/${ARTICLE_SLUG}</loc>
    <lastmod>${PUBLISHED_DATE.split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;
if (!sitemapContent.includes(ARTICLE_SLUG)) {
  sitemapContent = sitemapContent.replace('</urlset>', sitemapEntry + '</urlset>');
  fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
  console.log("✅ Injected into public/sitemap.xml");
} else {
  console.log("ℹ️ Already in sitemap.xml");
}

console.log("4. Inserting article into Cloudflare D1 database...");
const escapeSql = (str) => {
  if (str === null || str === undefined) return 'NULL';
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
  tags,
  author_id,
  category_id,
  category_ids
) VALUES (
  ${escapeSql(ARTICLE_ID)},
  ${escapeSql(ARTICLE_SLUG)},
  ${escapeSql(title_bn)},
  ${escapeSql(title_en)},
  ${escapeSql(excerpt_bn)},
  ${escapeSql(excerpt_en)},
  ${escapeSql(content_bn)},
  NULL,
  NULL,
  1,
  ${escapeSql(PUBLISHED_DATE)},
  ${escapeSql(PUBLISHED_DATE)},
  ${escapeSql(PUBLISHED_DATE)},
  ${escapeSql(JSON.stringify(tags))},
  ${escapeSql(author.id)},
  ${escapeSql(categoryPrimary.id)},
  ${escapeSql(JSON.stringify([categoryPrimary.id, categorySecondary.id]))}
);`;

const tempSqlFile = path.resolve('scratch/insert_inner_peace_article.sql');
fs.mkdirSync(path.dirname(tempSqlFile), { recursive: true });
fs.writeFileSync(tempSqlFile, sql, 'utf8');

try {
  console.log("Executing SQL in remote Cloudflare D1...");
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --file="${tempSqlFile}"`, { stdio: 'inherit' });
  console.log("✅ Article successfully inserted into Cloudflare D1!");
} catch (e) {
  console.error("❌ Failed to execute D1 insert:", e.message);
  process.exit(1);
}

console.log("🎉 All metadata, navigation, sitemap, and D1 database records updated successfully!");

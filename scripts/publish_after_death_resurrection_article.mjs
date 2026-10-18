// scripts/publish_after_death_resurrection_article.mjs
// Automated publisher for the article "মৃত্যুর পর কি সবকিছু শেষ? কুরআনের আলোকে পুনরুত্থান, বিচার ও ইয়াওমুল ফাসল" by Md Liakat (এম. লিয়াকত)

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = "db5cc39f-d3b7-4a14-b5ec-6de23adcf79c";
const ARTICLE_SLUG = "after-death-resurrection-judgment-yawmul-fasl-quran";
const PUBLISHED_DATE = "2026-10-18T07:10:00.000Z";

const title_bn = "মৃত্যুর পর কি সবকিছু শেষ? কুরআনের আলোকে পুনরুত্থান, বিচার ও ইয়াওমুল ফাসল";
const title_en = "Is Everything Over After Death? Resurrection, Judgment, and Yawmul-Fasl in Light of the Quran";

const excerpt_bn = "মৃত্যুর পর কি মানুষের অস্তিত্ব চিরতরে শেষ হয়ে যায়, নাকি কুরআন অন্য এক মহাজাগতিক ফয়সালার দিনের ঘোষণা দেয়? সূরা আয-যুমার ৩৯:৬৯, আন-নাবা, আল-কিয়ামাহ ও আল-মুমিনুন ২৩:১৫-১৬ আয়াতের শব্দমূল, ব্যাকরণ ও তুলনামূলক আলোচনার আলোকে পুনরুত্থান, সমাবেশ ও ইয়াওমুল ফাসলের গভীর গবেষণা। লেখক: এম. লিয়াকত।";
const excerpt_en = "Is everything over after death, or does the Quran declare a cosmic Day of Decision (Yawmul-Fasl)? A deep linguistic and theological exploration of resurrection, assembly, and judgment in light of Surah Az-Zumar 39:69, Al-Mu'minun 23:15-16, and An-Naba by Md Liakat.";

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "এম. লিয়াকত",
  "মৃত্যুর পর",
  "পুনরুত্থান",
  "বিচার",
  "ইয়াওমুল ফাসল",
  "কিয়ামত",
  "আখিরাত",
  "সূরা আয-যুমার",
  "সূরা আন-নাবা"
];

const author = {
  "id": "36db4dd6-c85d-472c-9685-66488486c8b8",
  "name_bn": "এম. লিয়াকত",
  "name_en": "Md Liakat",
  "bio_bn": "পার্থিব জীবনে কর্মব্যস্ত আর আত্মিক জীবনে 'মুফলিহুন' বা সফলতার সন্ধানী। পেশাগত দায়িত্ব পালনের পাশাপাশি রাতের নীরবতায় মহান স্রষ্টার সান্নিধ্য ও প্রার্থনায় প্রশান্তি খোঁজার এক সাধারণ পথিক।",
  "bio_en": "Busy with worldly duties by day, and a seeker of ultimate success as a 'Muflihun' by night. A simple traveler who balances professional responsibilities with finding peace through prayer and closeness to the Almighty in the silence of the night.",
  "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg"
};

const categoryPrimary = {
  "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "name_bn": "কুরআনিক",
  "name_en": "Quranic",
  "slug": "quranic",
  "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
  "sort_order": 2,
  "is_restricted": false,
  "show_in_menu": true
};

const categorySecondary = {
  "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
  "name_bn": "গবেষণা",
  "name_en": "Research",
  "slug": "research",
  "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
  "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
  "sort_order": 4,
  "is_restricted": false,
  "show_in_menu": true
};

const categories = [
  {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic"
  },
  {
    "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "name_bn": "গবেষণা",
    "name_en": "Research",
    "slug": "research"
  }
];

const content_bn = `<div class="space-y-10 font-serif text-foreground/90 leading-relaxed text-base sm:text-lg">

  <!-- ভূমিকা / সেকশন ১ -->
  <section class="space-y-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>১. মৃত্যুই যদি সবকিছুর সমাপ্তি হয়, তাহলে বিচারের দিন কোনটি?</span>
      </h2>
    </div>

    <p class="my-3.5">
      কেউ কেউ মনে করেন, মানুষের মৃত্যু হলেই সবকিছুর সমাপ্তি ঘটে। মৃত্যুর পর আর কোনো পুনরুত্থান নেই, বিচার নেই, জান্নাত-জাহান্নাম নেই। তাঁদের মতে, দুনিয়াতেই জান্নাত ও জাহান্নামের সব অভিজ্ঞতা সীমাবদ্ধ।
    </p>

    <p class="my-3.5">
      কিন্তু কুরআনে এমন এক দিনের কথা বলা হয়েছে, যেদিন পৃথিবী তার রবের নূরে আলোকিত হবে, কিতাব উপস্থিত করা হবে, নবী ও সাক্ষীদের আনা হবে এবং ন্যায়সংগত ফয়সালা করা হবে।
    </p>

    <!-- মূল প্রশ্ন কলআউট বক্স -->
    <div class="my-6 p-5 sm:p-6 rounded-2xl bg-primary/10 border-l-4 border-primary space-y-2">
      <div class="flex items-center gap-2 text-primary font-bold text-base sm:text-lg font-serif">
        <span>❓</span>
        <span>একটি মৌলিক জিজ্ঞাস্য</span>
      </div>
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        তাহলে প্রশ্ন হচ্ছে, কুরআনে বর্ণিত এই দিনটি কোন দিন? মৃত্যুই যদি সবকিছুর শেষ হয়, তাহলে এই সমাবেশ, ফয়সালা ও বিচার কখন সংঘটিত হবে?
      </p>
    </div>

    <p class="my-3.5">
      এই প্রশ্নের উত্তর খুঁজতে হলে কুরআনের সংশ্লিষ্ট আয়াতগুলো একত্রে পড়তে হবে। সূরা আন-নিসা ৪:৮২ আয়াতের আলোকে কুরআনের বক্তব্যের মধ্যে কোনো প্রকৃত অসংগতি থাকার কথা নয়। তাই একটি আয়াতের অর্থ নির্ধারণের সময় অন্য আয়াতের বক্তব্যও বিবেচনায় নিতে হবে।
    </p>
  </section>

  <!-- সেকশন ২ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>২. সূরা আয-যুমার ৩৯:৬৯: পৃথিবী আলোকিত হবে, কিতাব উপস্থিত করা হবে, বিচার সম্পন্ন হবে</span>
      </h2>
    </div>

    <!-- কুরআন আয়াত কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আয-যুমার ৩৯:৬৯
        </span>
        <span class="text-xs text-muted-foreground font-sans">আল-কুরআন</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        وَأَشْرَقَتِ الْأَرْضُ بِنُورِ رَبِّهَا وَوُضِعَ الْكِتَابُ وَجِيءَ بِالنَّبِيِّينَ وَالشُّهَدَاءِ وَقُضِيَ بَيْنَهُم بِالْحَقِّ وَهُمْ لَا يُظْلَمُونَ
      </p>

      <div class="space-y-1.5 pt-2">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong>Transliteration:</strong> Wa ashraqati al-ardu bi-noori rabbihaa, wa wudi‘a al-kitaabu, wa jee’a bin-nabiyyeena wash-shuhadaa’i, wa qudiya baynahum bil-haqqi wa hum laa yuzlamoon.
        </p>
        <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95 pt-1">
          <strong>অর্থ:</strong> “পৃথিবী তার রবের নূরে আলোকিত হবে, কিতাব উপস্থিত করা হবে, নবীগণ ও সাক্ষীদের আনা হবে এবং তাদের মধ্যে সত্য ও ন্যায়ের ভিত্তিতে ফয়সালা করা হবে; আর তাদের প্রতি কোনো জুলুম করা হবে না।”
        </p>
      </div>
    </div>

    <p class="font-medium text-foreground">
      আয়াতটিতে ধারাবাহিকভাবে পাঁচটি বিষয় উল্লেখ করা হয়েছে:
    </p>

    <ol class="list-decimal list-inside space-y-2 pl-2">
      <li><strong>পৃথিবী তার রবের নূরে আলোকিত হবে।</strong></li>
      <li><strong>কিতাব উপস্থিত করা হবে।</strong></li>
      <li><strong>নবীগণ ও সাক্ষীদের আনা হবে।</strong></li>
      <li><strong>সংশ্লিষ্টদের মধ্যে ন্যায়সংগত ফয়সালা করা হবে।</strong></li>
      <li><strong>কারও প্রতি জুলুম করা হবে না।</strong></li>
    </ol>

    <p class="my-3.5">
      এখানে কিতাব, নবী, সাক্ষী ও ফয়সালার উল্লেখ একটি বিচারিক পরিস্থিতির সঙ্গে সম্পর্কিত। এটি কেবল মৃত্যুর মুহূর্তের বিবরণ নয়। তবে পৃথিবীর আলোকিত হওয়ার প্রকৃতি কিংবা কিতাবের পূর্ণ পরিচয় নির্ধারণ করতে হলে অন্য আয়াতের সঙ্গে তুলনা করতে হবে।
    </p>

    <!-- বিশেষ শব্দের রুট বিশ্লেষণ গ্রিড -->
    <div class="pt-4 space-y-3">
      <h3 class="text-lg sm:text-xl font-bold font-serif text-primary/95 flex items-center gap-2">
        <span>🔍</span>
        <span>বিশেষ শব্দের রুট বিশ্লেষণ (সূরা আয-যুমার ৩৯:৬৯)</span>
      </h3>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
        <!-- Card 1 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">أَشْرَقَتْ</span>
            <span class="text-xs text-muted-foreground font-sans">ashraqat</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ش ر ق (sh-r-q)</p>
          <p class="text-xs sm:text-sm"><strong>মূল ক্ষেত্র:</strong> সূর্যোদয়, আলো প্রকাশ পাওয়া, উদ্ভাসিত হওয়া</p>
          <p class="text-xs sm:text-sm"><strong>সরফ ও নাহু:</strong> ৪র্থ রূপের অতীতকাল; الْأَرْضُ কর্তা</p>
          <p class="text-xs sm:text-sm text-primary font-medium"><strong>প্রসঙ্গ:</strong> পৃথিবী আলোকিত হলো বা হবে</p>
        </div>

        <!-- Card 2 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">الْأَرْضُ</span>
            <span class="text-xs text-muted-foreground font-sans">al-ardu</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> أ ر ض (a-r-d)</p>
          <p class="text-xs sm:text-sm"><strong>অর্থ:</strong> পৃথিবী, ভূমি বা জমিন</p>
          <p class="text-xs sm:text-sm"><strong>নাহু:</strong> বাক্যের কর্তা (فاعل)</p>
        </div>

        <!-- Card 3 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">نُورِ</span>
            <span class="text-xs text-muted-foreground font-sans">noori</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ن و ر (n-w-r)</p>
          <p class="text-xs sm:text-sm"><strong>অর্থের ক্ষেত্র:</strong> আলো, আলোকিত হওয়া, প্রকাশ ও স্পষ্টতা</p>
          <p class="text-xs sm:text-sm"><strong>গঠন:</strong> بِ (দ্বারা) + نُور (নূর)</p>
        </div>

        <!-- Card 4 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">رَبِّهَا</span>
            <span class="text-xs text-muted-foreground font-sans">rabbihaa</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ر ب ب (r-b-b)</p>
          <p class="text-xs sm:text-sm"><strong>অর্থের ক্ষেত্র:</strong> প্রতিপালন, বিকাশ ও পরিচালনা</p>
          <p class="text-xs sm:text-sm"><strong>গঠন:</strong> رَبّ (রব) + هَا (তার)</p>
        </div>

        <!-- Card 5 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">الْكِتَابُ</span>
            <span class="text-xs text-muted-foreground font-sans">al-kitaabu</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ك ت ب (k-t-b)</p>
          <p class="text-xs sm:text-sm"><strong>মূল ক্ষেত্র:</strong> লেখা, লিপিবদ্ধ করা ও সংরক্ষণ</p>
          <p class="text-xs sm:text-sm"><strong>অর্থ:</strong> কিতাব, লিখিত নথি বা রেকর্ড</p>
        </div>

        <!-- Card 6 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">الشُّهَدَاءُ</span>
            <span class="text-xs text-muted-foreground font-sans">ash-shuhadaa’u</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ش ه د (sh-h-d)</p>
          <p class="text-xs sm:text-sm"><strong>মূল অর্থ:</strong> উপস্থিত থাকা, প্রত্যক্ষ করা, সাক্ষ্য দেওয়া</p>
          <p class="text-xs sm:text-sm"><strong>সরফ:</strong> شَاهِد (সাক্ষী)-এর বহুবচন</p>
        </div>

        <!-- Card 7 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">قُضِيَ</span>
            <span class="text-xs text-muted-foreground font-sans">qudiya</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ق ض ي (q-ḍ-y)</p>
          <p class="text-xs sm:text-sm"><strong>মূল ক্ষেত্র:</strong> সিদ্ধান্ত দেওয়া, মীমাংসা করা, ফয়সালা করা</p>
          <p class="text-xs sm:text-sm"><strong>সরফ:</strong> অতীতকালীন কর্মবাচ্য (مجهول)</p>
        </div>

        <!-- Card 8 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">بِالْحَقِّ</span>
            <span class="text-xs text-muted-foreground font-sans">bil-haqqi</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ح ق ق (ḥ-q-q)</p>
          <p class="text-xs sm:text-sm"><strong>অর্থের ক্ষেত্র:</strong> সত্য, যথার্থতা, প্রতিষ্ঠিত বাস্তবতা ও ন্যায্যতা</p>
          <p class="text-xs sm:text-sm"><strong>অর্থ:</strong> সত্যের ভিত্তিতে, ন্যায়সংগতভাবে</p>
        </div>

        <!-- Card 9 -->
        <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
          <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
            <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">لَا يُظْلَمُونَ</span>
            <span class="text-xs text-muted-foreground font-sans">laa yuzlamoon</span>
          </div>
          <p class="text-xs sm:text-sm"><strong>রুট:</strong> ظ ل م (ẓ-l-m)</p>
          <p class="text-xs sm:text-sm"><strong>অর্থের ক্ষেত্র:</strong> অন্যায় করা, অধিকারবঞ্চিত করা, সীমালঙ্ঘন</p>
          <p class="text-xs sm:text-sm"><strong>সরফ:</strong> কর্মবাচ্য অসমাপিকা ক্রিয়া; বহুবচন</p>
          <p class="text-xs sm:text-sm text-primary font-medium"><strong>অর্থ:</strong> তাদের প্রতি জুলুম করা হবে না</p>
        </div>
      </div>
    </div>
  </section>

  <!-- সেকশন ৩ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৩. ইয়াওমুল ফাসল: ফয়সালার দিন</span>
      </h2>
    </div>

    <!-- সূরা আন-নাবা ৭৮:১৭ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আন-নাবা ৭৮:১৭
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        إِنَّ يَوْمَ الْفَصْلِ كَانَ مِيقَاتًا
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Inna yawmal-fasli kaana meeqaataa.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “নিশ্চয়ই ফয়সালার দিন একটি নির্ধারিত সময়।”
      </p>
    </div>

    <div class="p-4 rounded-xl border border-border/70 bg-card/40 space-y-2 text-sm sm:text-base">
      <p class="font-bold text-primary">শব্দ বিশ্লেষণ (সূরা আন-নাবা ৭৮:১৭):</p>
      <ul class="list-disc list-inside space-y-1.5 pl-2">
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">يَوْم</strong> (yawm): দিন বা সময়কাল।</li>
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">الْفَصْل</strong> (al-fasl): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">ف ص ل</span> (f-ṣ-l)। পৃথক করা, পার্থক্য নির্ধারণ করা, মীমাংসা করা ও চূড়ান্ত সিদ্ধান্ত দেওয়া। অর্থ: ফয়সালা বা পৃথকীকরণ।</li>
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">مِيقَات</strong> (meeqaat): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">و ق ت</span> (w-q-t)। নির্ধারিত সময় বা সময়সীমা।</li>
      </ul>
    </div>

    <p class="my-3.5">
      এখানে ইয়াওমুল ফাসলকে একটি নির্ধারিত সময় হিসেবে উল্লেখ করা হয়েছে। ফাসল শব্দটি কেবল কোনো ঘটনা শেষ হওয়া বোঝায় না; এর মধ্যে পৃথকীকরণ, মীমাংসা ও সিদ্ধান্তের অর্থও রয়েছে।
    </p>

    <!-- সূরা আল-মুরসালাত ৭৭:১২-১৪ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আল-মুরসালাত ৭৭:১২-১৪
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        لِأَيِّ يَوْمٍ أُجِّلَتْ ۝ لِيَوْمِ الْفَصْلِ ۝ وَمَا أَدْرَاكَ مَا يَوْمُ الْفَصْلِ
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Li-ayyi yawmin ujjilat. Li-yawmi al-fasli. Wa maa adraaka maa yawmul-fasl.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “কোন দিনের জন্য তা স্থগিত রাখা হয়েছে? ফয়সালার দিনের জন্য। আর কীসে তোমাকে জানাবে, ফয়সালার দিন কী?”
      </p>
    </div>

    <p class="my-3.5">
      এখানে ফয়সালার দিনকে একটি স্বতন্ত্র ও নির্ধারিত ঘটনা হিসেবে তুলে ধরা হয়েছে। তাই ইয়াওমুল ফাসলকে সাধারণ মৃত্যুর সমার্থক ধরে নিতে হলে আয়াতের এই বিশেষ বক্তব্যেরও ব্যাখ্যা প্রয়োজন।
    </p>
  </section>

  <!-- সেকশন ৪ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৪. ইয়াওমুল কিয়ামাহ: পুনরুত্থান ও দাঁড়ানোর দিন</span>
      </h2>
    </div>

    <!-- সূরা আল-কিয়ামাহ ৭৫:১-৪ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আল-কিয়ামাহ ৭৫:১-৪
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ ۝ وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ ۝ أَيَحْسَبُ الْإِنْسَانُ أَلَّنْ نَجْمَعَ عِظَامَهُ ۝ بَلَىٰ قَادِرِينَ عَلَىٰ أَنْ نُسَوِّيَ بَنَانَهُ
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Laa uqsimu bi-yawmi al-qiyaamah. Wa laa uqsimu bin-nafsi al-lawwaamah. A-yahsabu al-insaanu allan najma‘a ‘izaamah? Balaa qaadireena ‘alaa an nusawwiya banaanah.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “আমি শপথ করছি কিয়ামতের দিনের। আর শপথ করছি আত্মসমালোচনাকারী সত্তার। মানুষ কি মনে করে, আমরা তার অস্থিগুলো একত্র করব না? অবশ্যই, আমরা তার আঙুলের অগ্রভাগ পর্যন্ত যথাযথভাবে গঠন করতে সক্ষম।”
      </p>
    </div>

    <div class="p-4 rounded-xl border border-border/70 bg-card/40 space-y-2 text-sm sm:text-base">
      <p class="font-bold text-primary">শব্দমূল ও ব্যাকরণ বিশ্লেষণ (সূরা আল-কিয়ামাহ ৭৫:১-৪):</p>
      <ul class="list-disc list-inside space-y-1.5 pl-2">
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">الْقِيَامَة</strong> (al-qiyaamah): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">ق و م</span> (q-w-m)। মূল অর্থ: দাঁড়ানো, উঠে দাঁড়ানো, প্রতিষ্ঠিত হওয়া। কিয়ামত, পুনরুত্থান ও জবাবদিহির দিন।</li>
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">نَجْمَعَ</strong> (najma‘a): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">ج م ع</span> (j-m-‘)। অর্থ: একত্র করা বা সমবেত করা। ১ম রূপের অসমাপিকা ক্রিয়া।</li>
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">عِظَامَهُ</strong> (‘izaamahu): একবচন <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">عَظْم</span> (‘aẓm)। অর্থ: অস্থি বা হাড়। গঠন: <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">عِظَام</span> (অস্থিসমূহ) + <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">هُ</span> (তার)।</li>
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">نُسَوِّيَ</strong> (nusawwiya): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">س و ي</span> (s-w-y)। সমান করা, সুষম করা, যথাযথভাবে গঠন করা। ২য় রূপ। আঙুলের অগ্রভাগ পর্যন্ত যথাযথ পুনর্গঠন।</li>
      </ul>
    </div>

    <p class="my-3.5">
      আয়াতগুলোর বক্তব্য হলো, মানুষের অস্থি একত্র করা এবং তার আঙুলের অগ্রভাগ পর্যন্ত পুনর্গঠন করা সম্ভব। অর্থাৎ কিয়ামতের প্রসঙ্গে কেবল মৃত্যুর উল্লেখ নেই; পুনর্গঠনের বিষয়টিও রয়েছে।
    </p>
  </section>

  <!-- সেকশন ৫ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৫. ইয়াওমুল জাম‘: সমবেত হওয়ার দিন</span>
      </h2>
    </div>

    <!-- সূরা আত-তাগাবুন ৬৪:৯ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আত-তাগাবুন ৬৪:৯
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        يَوْمَ يَجْمَعُكُمْ لِيَوْمِ الْجَمْعِ ذَٰلِكَ يَوْمُ التَّغَابُنِ
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Yawma yajma‘ukum li-yawmi al-jam‘i, dhaalika yawmut-taghaabun.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “যেদিন তিনি তোমাদের সমবেত হওয়ার দিনের জন্য তোমাদের একত্র করবেন, সেটিই হবে পারস্পরিক লাভ-ক্ষতি প্রকাশিত হওয়ার দিন।”
      </p>
    </div>

    <div class="p-4 rounded-xl border border-border/70 bg-card/40 space-y-2 text-sm sm:text-base">
      <p class="font-bold text-primary">শব্দ বিশ্লেষণ (সূরা আত-তাগাবুন ৬৪:৯):</p>
      <ul class="list-disc list-inside space-y-1.5 pl-2">
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">يَجْمَعُكُمْ</strong> (yajma‘ukum): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">ج م ع</span> (j-m-‘)। অর্থ: তোমাদের একত্র করবেন।</li>
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">الْجَمْع</strong> (al-jam‘): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">ج م ع</span> (j-m-‘)। অর্থ: একত্রকরণ বা সমাবেশ।</li>
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">التَّغَابُن</strong> (at-taghaabun): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">غ ب ن</span> (gh-b-n)। লাভ-ক্ষতি, মূল্যায়ন এবং পারস্পরিক বঞ্চনা প্রকাশিত হওয়া।</li>
      </ul>
    </div>

    <p class="my-3.5">
      এখানে একত্র করা এবং সমবেত হওয়ার দিনের কথা সরাসরি বলা হয়েছে। এই বক্তব্যকে ব্যক্তিগত মৃত্যুর সমার্থক ধরে নিলে “তোমাদের একত্র করবেন” কথাটির অর্থও ব্যাখ্যা করতে হবে।
    </p>
  </section>

  <!-- সেকশন ৬ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৬. ইয়াওমুদ দীন: প্রতিদান ও জবাবদিহির দিন</span>
      </h2>
    </div>

    <!-- সূরা আল-ফাতিহা ১:৪ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আল-ফাতিহা ১:৪
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        مَالِكِ يَوْمِ الدِّينِ
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Maaliki yawmid-deen.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “প্রতিদান ও জবাবদিহির দিনের অধিপতি।”
      </p>
    </div>

    <div class="p-4 rounded-xl border border-border/70 bg-card/40 space-y-2 text-sm sm:text-base">
      <p class="font-bold text-primary">শব্দ বিশ্লেষণ (সূরা আল-ফাতিহা ১:৪):</p>
      <ul class="list-disc list-inside space-y-1.5 pl-2">
        <li><strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-lg sm:text-xl" dir="rtl">الدِّين</strong> (ad-deen): রুট <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-base" dir="rtl">د ي ن</span> (d-y-n)। দায়বদ্ধতা, প্রতিদান, বিচার, আনুগত্য এবং পাওনা বা ঋণ-সংক্রান্ত বাধ্যবাধকতা। প্রসঙ্গগত অর্থ: প্রতিদান ও জবাবদিহি।</li>
      </ul>
      <p class="text-xs sm:text-sm text-muted-foreground pt-1">
        দীন শব্দের অর্থ সব প্রসঙ্গে একই নয়। তবে ইয়াওমুদ দীন প্রসঙ্গে প্রতিদান, বিচার ও জবাবদিহির অর্থ বিশেষভাবে প্রাসঙ্গিক।
      </p>
    </div>

    <!-- সূরা আল-ইনফিতার ৮২:১৭-১৯ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আল-ইনফিতার ৮২:১৭-১৯
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        وَمَا أَدْرَاكَ مَا يَوْمُ الدِّينِ ۝ ثُمَّ مَا أَدْرَاكَ مَا يَوْمُ الدِّينِ ۝ يَوْمَ لَا تَمْلِكُ نَفْسٌ لِنَفْسٍ شَيْئًا وَالْأَمْرُ يَوْمَئِذٍ لِلَّهِ
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Wa maa adraaka maa yawmud-deen? Thumma maa adraaka maa yawmud-deen? Yawma laa tamliku nafsun li-nafsin shay’an, wal-amru yawma’idhin lillaah.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “আর কীসে তোমাকে জানাবে, প্রতিদানের দিন কী? আবারও, কীসে তোমাকে জানাবে, প্রতিদানের দিন কী? সেদিন কোনো সত্তা অন্য কোনো সত্তার জন্য কোনো কিছুর কর্তৃত্ব রাখবে না; সেদিনের সমস্ত কর্তৃত্ব আল্লাহর।”
      </p>
    </div>

    <p class="my-3.5">
      এখানে ইয়াওমুদ দীনকে এমন একটি দিন হিসেবে বর্ণনা করা হয়েছে, যেদিন কোনো সত্তা অন্য সত্তার জন্য নিজ ক্ষমতায় কিছু করার কর্তৃত্ব রাখবে না। সেদিনের সমস্ত কর্তৃত্ব আল্লাহর।
    </p>

    <p class="my-3.5">
      আয়াতটির বক্তব্যে একটি নির্দিষ্ট দিনের বিশেষ বৈশিষ্ট্য তুলে ধরা হয়েছে। এটিকে কেবল ব্যক্তিগত মৃত্যুর মুহূর্ত হিসেবে ব্যাখ্যা করতে হলে এই বৈশিষ্ট্যগুলোরও যথাযথ ব্যাখ্যা প্রয়োজন।
    </p>
  </section>

  <!-- সেকশন ৭ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৭. মৃত্যুর পর পুনরুত্থানের বিষয়টি কি কুরআনে স্পষ্ট?</span>
      </h2>
    </div>

    <!-- সূরা আল-মুমিনুন ২৩:১৫-১৬ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আল-মুমিনুন ২৩:১৫-১৬
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        ثُمَّ إِنَّكُمْ بَعْدَ ذَٰلِكَ لَمَيِّتُونَ ۝ ثُمَّ إِنَّكُمْ يَوْمَ الْقِيَامَةِ تُبْعَثُونَ
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Thumma innakum ba‘da dhaalika la-mayyitoon. Thumma innakum yawmal-qiyaamati tub‘athoon.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “এরপর নিশ্চয়ই তোমরা মৃত্যুবরণ করবে। তারপর নিশ্চয়ই কিয়ামতের দিনে তোমাদের পুনরুত্থিত করা হবে।”
      </p>
    </div>

    <p class="my-3.5">
      এই দুটি আয়াতের বাক্যগঠন বিশেষভাবে গুরুত্বপূর্ণ।
    </p>

    <p class="my-3.5">
      প্রথম আয়াতে বলা হয়েছে, <strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl" dir="rtl">لَمَيِّتُونَ</strong> (la-mayyitoon), অর্থাৎ তোমরা অবশ্যই মৃত্যুবরণ করবে।
    </p>

    <p class="my-3.5">
      পরের আয়াতে বলা হয়েছে, <strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl" dir="rtl">تُبْعَثُونَ</strong> (tub‘athoon), অর্থাৎ তোমাদের পুনরুত্থিত করা হবে।
    </p>

    <p class="my-3.5">
      দুটি বক্তব্যের মধ্যে <strong class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl" dir="rtl">ثُمَّ</strong> (thumma) ব্যবহৃত হয়েছে। এই অব্যয় সাধারণত পরবর্তী ধাপ বা ক্রম নির্দেশ করে এবং প্রসঙ্গ অনুযায়ী সময়গত ব্যবধানও বোঝাতে পারে।
    </p>

    <!-- বিশেষ শব্দের রুট বিশ্লেষণ -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-4">
      <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
        <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
          <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">ثُمَّ</span>
          <span class="text-xs text-muted-foreground font-sans">thumma</span>
        </div>
        <p class="text-xs sm:text-sm"><strong>পদ:</strong> অব্যয় (<span class="font-arabic text-primary dark:text-[#ecd599]" dir="rtl">حرف عطف</span>)</p>
        <p class="text-xs sm:text-sm"><strong>অর্থ:</strong> তারপর, অতঃপর</p>
        <p class="text-xs sm:text-sm"><strong>ভূমিকা:</strong> বক্তব্যের দুটি পর্যায়ের মধ্যে ক্রম ও সময়গত ব্যবধান নির্দেশ করছে</p>
      </div>

      <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
        <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
          <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">تُبْعَثُونَ</span>
          <span class="text-xs text-muted-foreground font-sans">tub‘athoon</span>
        </div>
        <p class="text-xs sm:text-sm"><strong>রুট:</strong> <span class="font-arabic text-primary dark:text-[#ecd599]" dir="rtl">ب ع ث</span> (b-‘-th)</p>
        <p class="text-xs sm:text-sm"><strong>মূল ক্ষেত্র:</strong> পাঠানো, জাগিয়ে তোলা, উত্থিত বা পুনরুত্থিত করা</p>
        <p class="text-xs sm:text-sm"><strong>সরফ:</strong> কর্মবাচ্য অসমাপিকা ক্রিয়া; ২য় পুরুষ বহুবচন</p>
        <p class="text-xs sm:text-sm text-primary font-medium"><strong>অর্থ:</strong> তোমাদের পুনরুত্থিত করা হবে</p>
      </div>
    </div>

    <!-- গুরুত্বপূর্ণ সিদ্ধান্ত বক্স -->
    <div class="my-5 p-5 rounded-xl bg-amber-500/10 border-l-4 border-amber-500 space-y-2">
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        এখানে মৃত্যু এবং কিয়ামতের দিনে পুনরুত্থানকে একই বক্তব্যে এক করে দেওয়া হয়নি। বরং দুটি পর্যায়ের কথা আলাদাভাবে বলা হয়েছে। অতএব, <strong>“মৃত্যুই কিয়ামত এবং মৃত্যুর পর আর কিছু নেই”</strong> এমন দাবি এই আয়াতের সরাসরি বক্তব্যের সঙ্গে সামঞ্জস্যপূর্ণ নয়।
      </p>
    </div>
  </section>

  <!-- সেকশন ৮ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৮. পুনরুত্থান, সমাবেশ ও বিচারের মধ্যে সম্পর্ক</span>
      </h2>
    </div>

    <p class="my-3.5">
      এখন সংশ্লিষ্ট আয়াতগুলো পাশাপাশি রাখি:
    </p>

    <div class="space-y-2.5 my-4 pl-2">
      <div class="p-3.5 rounded-xl border border-border/60 bg-card/40 flex items-start gap-3">
        <span class="text-primary font-bold">•</span>
        <p class="text-sm sm:text-base"><strong>সূরা আল-মুমিনুন ২৩:১৫-১৬:</strong> মৃত্যু ও পরবর্তী পুনরুত্থানের কথা বলা হয়েছে।</p>
      </div>
      <div class="p-3.5 rounded-xl border border-border/60 bg-card/40 flex items-start gap-3">
        <span class="text-primary font-bold">•</span>
        <p class="text-sm sm:text-base"><strong>সূরা আত-তাগাবুন ৬৪:৯:</strong> সমবেত হওয়ার দিনের কথা বলা হয়েছে।</p>
      </div>
      <div class="p-3.5 rounded-xl border border-border/60 bg-card/40 flex items-start gap-3">
        <span class="text-primary font-bold">•</span>
        <p class="text-sm sm:text-base"><strong>সূরা আন-নাবা ৭৮:১৭:</strong> ফয়সালার দিনকে নির্ধারিত সময় হিসেবে উল্লেখ করা হয়েছে।</p>
      </div>
      <div class="p-3.5 rounded-xl border border-border/60 bg-card/40 flex items-start gap-3">
        <span class="text-primary font-bold">•</span>
        <p class="text-sm sm:text-base"><strong>সূরা আল-ইনফিতার ৮২:১৭-১৯:</strong> প্রতিদান ও জবাবদিহির দিনের বৈশিষ্ট্য তুলে ধরা হয়েছে।</p>
      </div>
      <div class="p-3.5 rounded-xl border border-border/60 bg-card/40 flex items-start gap-3">
        <span class="text-primary font-bold">•</span>
        <p class="text-sm sm:text-base"><strong>সূরা আয-যুমার ৩৯:৬৯:</strong> কিতাব উপস্থিত করা, নবী ও সাক্ষীদের আনা এবং ন্যায়সংগত ফয়সালার কথা বলা হয়েছে।</p>
      </div>
    </div>

    <p class="my-3.5">
      এই আয়াতগুলো পরস্পরের সঙ্গে মিলিয়ে পড়লে মৃত্যু, পুনরুত্থান, সমাবেশ ও বিচারের একটি সুসংগত চিত্র পাওয়া যায়।
    </p>

    <p class="my-3.5">
      এখানে একটি পার্থক্য মনে রাখা প্রয়োজন। সূরা আয-যুমার ৩৯:৬৯ একাই পুনরুত্থানের প্রতিটি ধাপের সময়ক্রম নির্ধারণ করে না। সেই ক্রম বুঝতে অন্য আয়াতগুলোও প্রয়োজন। একইভাবে সূরা আল-মুমিনুন ২৩:১৫-১৬ পুনরুত্থানের কথা বললেও বিচার কীভাবে সম্পন্ন হবে, তার পূর্ণ বিবরণ দেয় না।
    </p>

    <p class="my-3.5">
      কুরআনের বক্তব্যগুলো একত্রে পড়লে বোঝা যায়, মৃত্যুর পরের বিষয়টি শুধু ব্যক্তিগত মৃত্যুর মুহূর্তে সীমাবদ্ধ নয়। কুরআন পুনরুত্থান, সমাবেশ ও বিচার সম্পর্কেও স্বতন্ত্র বক্তব্য দিয়েছে।
    </p>
  </section>

  <!-- সেকশন ৯ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৯. সূরা আন-নিসা ৪:৮২: কুরআনের বক্তব্য যাচাইয়ের মূলনীতি</span>
      </h2>
    </div>

    <!-- সূরা আন-নিসা ৪:৮২ কার্ড -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-border/60 pb-2.5">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আন-নিসা ৪:৮২
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ وَلَوْ كَانَ مِنْ عِنْدِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
      </p>

      <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
        <strong>Transliteration:</strong> Afalaa yatadabbaroona al-Qur’aana, wa law kaana min ‘indi ghayri Allahi la-wajadoo feehi ikhtilaafan katheeraa.
      </p>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        <strong>অর্থ:</strong> “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? যদি এটি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে অনেক অসংগতি পেত।”
      </p>
    </div>

    <!-- শব্দ বিশ্লেষণ -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-4">
      <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
        <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
          <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">يَتَدَبَّرُونَ</span>
          <span class="text-xs text-muted-foreground font-sans">yatadabbaroon</span>
        </div>
        <p class="text-xs sm:text-sm"><strong>রুট:</strong> <span class="font-arabic text-primary dark:text-[#ecd599]" dir="rtl">د ب ر</span> (d-b-r)</p>
        <p class="text-xs sm:text-sm"><strong>অর্থের ক্ষেত্র:</strong> কোনো বিষয়ের পরিণতি, অন্তর্নিহিত দিক ও ধারাবাহিকতা নিয়ে গভীরভাবে চিন্তা করা</p>
        <p class="text-xs sm:text-sm"><strong>সরফ:</strong> ৫ম রূপের বহুবচন ক্রিয়া</p>
        <p class="text-xs sm:text-sm text-primary font-medium"><strong>অর্থ:</strong> তারা গভীরভাবে চিন্তা করে বা পর্যালোচনা করে</p>
      </div>

      <div class="p-4 rounded-xl border border-border/70 bg-card/60 space-y-1.5">
        <div class="flex items-center justify-between border-b border-border/40 pb-1.5">
          <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-xl sm:text-2xl" dir="rtl">اخْتِلَافًا</span>
          <span class="text-xs text-muted-foreground font-sans">ikhtilaafan</span>
        </div>
        <p class="text-xs sm:text-sm"><strong>রুট:</strong> <span class="font-arabic text-primary dark:text-[#ecd599]" dir="rtl">خ ل ف</span> (kh-l-f)</p>
        <p class="text-xs sm:text-sm"><strong>অর্থের ক্ষেত্র:</strong> ভিন্নতা, পার্থক্য বা পরস্পরবিরোধী অবস্থান</p>
        <p class="text-xs sm:text-sm"><strong>সরফ:</strong> ৮ম রূপের মাসদার</p>
        <p class="text-xs sm:text-sm text-primary font-medium"><strong>প্রসঙ্গগত অর্থ:</strong> অসংগতি বা বিরোধ</p>
      </div>
    </div>

    <p class="my-3.5">
      এই আয়াতের আলোকে কুরআনের একটি বক্তব্যকে বিচ্ছিন্নভাবে ধরে অন্য আয়াতের বক্তব্য অস্বীকার করা যথাযথ পদ্ধতি নয়। বরং একই বিষয়-সম্পর্কিত আয়াতগুলোর শব্দার্থ, বাক্যগঠন ও প্রসঙ্গ মিলিয়ে দেখতে হবে।
    </p>

    <p class="my-3.5">
      মৃত্যু, পুনরুত্থান, সমাবেশ এবং বিচার সম্পর্কে কুরআনের বক্তব্যগুলো একত্রে পাঠ করলে পরস্পরবিরোধী নয়, বরং সম্পর্কযুক্ত একটি ধারাই পাওয়া যায়।
    </p>
  </section>

  <!-- সেকশন ১০ -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>১০. চূড়ান্ত বক্তব্য: মৃত্যুর পরের দিনটি কোন দিন?</span>
      </h2>
    </div>

    <p class="my-3.5">
      কুরআনে ইয়াওমুল ফাসল, ইয়াওমুল কিয়ামাহ, ইয়াওমুল জাম‘ এবং ইয়াওমুদ দীনের উল্লেখ রয়েছে। প্রতিটি পরিভাষার নিজস্ব অর্থগত দিক আছে:
    </p>

    <!-- ৪টি পরিভাষার তুলনামূলক টেবিল -->
    <div class="my-6 overflow-hidden rounded-2xl border border-border/80 shadow-xs bg-card">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
          <thead>
            <tr class="bg-primary/10 border-b border-border/80 text-foreground font-bold">
              <th class="py-3.5 px-4 sm:px-6 whitespace-nowrap text-primary">কুরআনিক পরিভাষা</th>
              <th class="py-3.5 px-4 sm:px-6 whitespace-nowrap text-primary">উচ্চারণ</th>
              <th class="py-3.5 px-4 sm:px-6 text-primary">মৌলিক অর্থগত তাৎপর্য</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/60">
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="py-3 px-4 sm:px-6 font-arabic font-bold text-lg sm:text-xl text-primary dark:text-[#ecd599] text-right" dir="rtl">يَوْمُ الْفَصْلِ</td>
              <td class="py-3 px-4 sm:px-6 font-sans text-xs sm:text-sm">Yawmul-Fasl</td>
              <td class="py-3 px-4 sm:px-6 font-serif">ফয়সালা ও পৃথকীকরণের দিন।</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="py-3 px-4 sm:px-6 font-arabic font-bold text-lg sm:text-xl text-primary dark:text-[#ecd599] text-right" dir="rtl">يَوْمُ الْقِيَامَةِ</td>
              <td class="py-3 px-4 sm:px-6 font-sans text-xs sm:text-sm">Yawmul-Qiyaamah</td>
              <td class="py-3 px-4 sm:px-6 font-serif">কিয়ামত ও পুনরুত্থানের সঙ্গে সম্পর্কিত দিন (দাঁড়ানোর দিন)।</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="py-3 px-4 sm:px-6 font-arabic font-bold text-lg sm:text-xl text-primary dark:text-[#ecd599] text-right" dir="rtl">يَوْمُ الْجَمْعِ</td>
              <td class="py-3 px-4 sm:px-6 font-sans text-xs sm:text-sm">Yawmul-Jam‘</td>
              <td class="py-3 px-4 sm:px-6 font-serif">সমবেত হওয়ার দিন (সার্বজনীন সমাবেশ)।</td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="py-3 px-4 sm:px-6 font-arabic font-bold text-lg sm:text-xl text-primary dark:text-[#ecd599] text-right" dir="rtl">يَوْمُ الدِّينِ</td>
              <td class="py-3 px-4 sm:px-6 font-sans text-xs sm:text-sm">Yawmud-Deen</td>
              <td class="py-3 px-4 sm:px-6 font-serif">প্রতিদান ও জবাবদিহির দিন।</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <p class="my-3.5">
      এসব পরিভাষার অর্থ পুরোপুরি অভিন্ন নয়। তবে কুরআনের বিভিন্ন আয়াতে এগুলো যে বৃহত্তর বিচারিক বাস্তবতার সঙ্গে সম্পর্কিত, তা স্পষ্ট।
    </p>

    <p class="my-3.5">
      বিশেষ করে সূরা আল-মুমিনুন ২৩:১৫-১৬ আয়াতে মৃত্যু এবং পরবর্তী পুনরুত্থানকে পৃথকভাবে উল্লেখ করা হয়েছে। সূরা আয-যুমার ৩৯:৬৯-এ কিতাব, নবী, সাক্ষী ও ন্যায়বিচারের কথা রয়েছে। সূরা আত-তাগাবুন ৬৪:৯-এ সমাবেশ এবং সূরা আল-ইনফিতার ৮২:১৭-১৯-এ প্রতিদান ও কর্তৃত্বের দিনের কথা বলা হয়েছে।
    </p>

    <p class="my-3.5 font-medium text-foreground">
      তাই মৃত্যুর পর কোনো পুনরুত্থান, সমাবেশ বা বিচার নেই, এমন দাবি কুরআনের এই আয়াতগুলোর সরাসরি বক্তব্যের সঙ্গে সামঞ্জস্যপূর্ণ নয়।
    </p>

    <!-- চূড়ান্ত চিন্তাশীল প্রশ্ন বক্স -->
    <div class="my-6 p-6 rounded-2xl bg-primary/10 border-2 border-primary/40 space-y-3">
      <div class="text-primary font-bold text-lg font-serif">
        প্রশ্নটি তাই থেকেই যায়:
      </div>
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95 italic">
        “মৃত্যুই যদি সবকিছুর শেষ হয়, তাহলে কুরআনে বর্ণিত সেই দিনটি কোন দিন, যেদিন কিতাব উপস্থিত করা হবে, নবী ও সাক্ষীদের আনা হবে এবং সবার মধ্যে সত্য ও ন্যায়ের ভিত্তিতে ফয়সালা করা হবে?”
      </p>
    </div>

    <p class="my-3.5 font-medium">
      সূরা আয-যুমার ৩৯:৬৯-কে সূরা আল-মুমিনুন ২৩:১৫-১৬, সূরা আন-নাবা ৭৮:১৭, সূরা আত-তাগাবুন ৬৪:৯ এবং সূরা আল-ইনফিতার ৮২:১৭-১৯-এর সঙ্গে মিলিয়ে পড়লে কুরআনের বক্তব্য স্পষ্ট: <strong>মৃত্যুর পর পুনরুত্থান, সমাবেশ ও বিচারকে কুরআন স্বতন্ত্র বিষয় হিসেবে উপস্থাপন করেছে।</strong>
    </p>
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

const tempSqlFile = path.resolve('scratch/insert_article.sql');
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

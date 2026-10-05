// scripts/publish-shingay-fu-article.mjs
// Automated publisher for the article: "শিঙ্গায় ফুঁ, না কি এক মহাজাগতিক রূপান্তরের ঘোষণা?" by Alam M.

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = "b7814b77-d350-47ca-997d-91b40bc1b373";
const ARTICLE_SLUG = "blowing-of-the-horn-cosmic-transformation-quranic-analysis";
const PUBLISHED_DATE = "2026-10-05T15:00:00.000Z";

const title_bn = "শিঙ্গায় ফুঁ, না কি এক মহাজাগতিক রূপান্তরের ঘোষণা?";
const title_en = "Blowing of the Horn or Proclamation of a Cosmic Transformation?";

const excerpt_bn = "কুরআনে 'সূরে ফুঁ দেওয়া' বা প্রচলিত অর্থে 'শিঙ্গায় ফুঁ'-কে কেবল বাদ্যযন্ত্রের ধ্বনি হিসেবে নয়, বরং একটি নিখুঁত মহাজাগতিক অবস্থান্তর ও পুনরুত্থানের সামগ্রিক পর্যায় হিসেবে উপস্থাপন করা হয়েছে। শব্দতত্ত্ব, ধাতুমূল ও কুরআনিক তুলনামূলক পর্যালোচনায় আলম এম.-এর বিশ্লেষণধর্মী গবেষণা নিবন্ধ।";
const excerpt_en = "A profound linguistic and structural analysis of 'Nufikha fis-Sur' (Blowing into the Horn), exploring whether it represents a mere horn instrument or the proclamation of an all-encompassing cosmic transformation and resurrection by Alam M.";

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "শিঙ্গায় ফুঁ",
  "সূর",
  "মহাজাগতিক রূপান্তর",
  "পুনরুত্থান",
  "শব্দতত্ত্ব",
  "তাদাব্বুর",
  "আয-যুমার",
  "ইয়াসীন",
  "আলম এম."
];

const author = {
  "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "name_bn": "আলম এম.",
  "name_en": "Alam M",
  "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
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

const categories = [categoryPrimary, categorySecondary];

const content_bn = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-primary/5 to-transparent border-l-4 border-emerald-600 shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক গবেষণা</span>
      <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 font-sans">শব্দতত্ত্ব ও কসমোলজি</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• পাঠকাল: ১২ মিনিট</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      শিঙ্গায় ফুঁ, না কি এক মহাজাগতিক রূপান্তরের ঘোষণা?
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      কুরআনে এমন একটি অভূতপূর্ব ঘটনার কথা বারবার এসেছে, যাকে সাধারণ বাংলা অনুবাদসমূহে বলা হয় <strong>“শিঙ্গায় ফুঁ দেওয়া”</strong>। মূল আরবি বাক্যাংশটি হলো: <span class="font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-base sm:text-lg">نُفِخَ فِي الصُّورِ</span> <em>(নুফিখা ফিস্-সূর)</em>—অর্থাৎ “সূরে ফুঁ দেওয়া হলো” বা “সূরের ভেতরে ফুঁ দেওয়া হলো”।
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
      এই ঘটনাটিকে বুঝতে হলে কুরআনের অন্তত তিনটি গুরুত্বপূর্ণ চিত্রকে পাশাপাশি স্থাপন করা অপরিহার্য। কোথাও বলা হচ্ছে, ফুঁ দেওয়ার ফলে আকাশ ও পৃথিবীর অধিবাসীরা সংজ্ঞাহীন হয়ে পড়বে। কোথাও বলা হচ্ছে, একই ধরনের ফুঁয়ের পর মানুষ কবর বা সমাধিস্থ অবস্থা থেকে উঠে তাদের প্রতিপালকের দিকে অগ্রসর হবে। আবার কোথাও বলা হচ্ছে, মানুষ দলে দলে সমবেত হবে। তাহলে কুরআনের নিজস্ব বর্ণনায় মূল ধারাটি কী? <strong>একটি অবস্থার সার্বিক অবসান → এরপর পুনরুত্থান → তারপর সমবেত হওয়া।</strong>
    </p>
  </div>
</div>

<!-- Master Timeline Table -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">🧭</span>
      <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
        মহাজাগতিক রূপান্তরের পর্যায়ক্রমিক ধারা নির্ঘণ্ট
      </h3>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      কুরআনিক বর্ণনাক্রম
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/40 text-foreground">
          <th class="p-3 font-bold">পর্যায়</th>
          <th class="p-3 font-bold">কুরআনিক শব্দ ও অভিব্যক্তি</th>
          <th class="p-3 font-bold">আয়াত সূত্র</th>
          <th class="p-3 font-bold">ঘটনাবলির তাৎপর্য ও রূপান্তর</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold text-primary">১. মহাজাগতিক অবসান</td>
          <td class="p-3 font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-sm">نُفِخَ فِي الصُّورِ فَصَعِقَ</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৩৯:৬৮</span></td>
          <td class="p-3 text-muted-foreground">তীব্র অভিঘাতে আকাশ ও পৃথিবীর সকল অস্তিত্ব সংজ্ঞাহীন ও স্তব্ধ হয়ে পড়ে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold text-primary">২. পুনর্জাগরণ ও প্রত্যক্ষকরণ</td>
          <td class="p-3 font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-sm">ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ فَإِذَا هُمْ قِيَامٌ</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৩৯:৬৮</span></td>
          <td class="p-3 text-muted-foreground">দ্বিতীয় ফুঁয়ের সঙ্গে সঙ্গে সবাই দাঁড়িয়ে ওঠে এবং সচক্ষে প্রত্যক্ষ করতে থাকে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold text-primary">৩. সমাধিস্থ অবস্থা থেকে প্রস্থান</td>
          <td class="p-3 font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-sm">مِّنَ الْأَجْدَاثِ إِلَىٰ رَبِّهِمْ يَنسِلُونَ</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৩৬:৫১</span></td>
          <td class="p-3 text-muted-foreground">স্থির সমাধিস্থ অবস্থা থেকে তাদের প্রতিপালকের আহ্বানে দ্রুতগতিতে ধাবিত হওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold text-primary">৪. দলবদ্ধ সমাবেশ</td>
          <td class="p-3 font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-sm">فَتَأْتُونَ أَفْوَاجًا</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৭৮:১৮</span></td>
          <td class="p-3 text-muted-foreground">একক বা বিচ্ছিন্নভাবে নয়, বরং বিভিন্ন দল ও সমাবেশে মহাসভা অভিমুখে সমবেত হওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold text-primary">৫. মহা কেন্দ্রবিন্দুতে মিলন</td>
          <td class="p-3 font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-sm">فَجَمَعْنَاهُمْ جَمْعًا</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">১৮:৯৯</span></td>
          <td class="p-3 text-muted-foreground">সমগ্র সৃষ্টির অতীত ও বর্তমানকে এক অপরিহার্য সমাবেশে একত্রিত ও কেন্দ্রীভূতকরণ।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 1 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      প্রথম ফুঁ: সমগ্র সৃষ্টিজগতের ওপর অভিঘাত
    </h2>
  </div>

  <p>
    সূরা আয-যুমার-এ এই রূপান্তরের সূচনাপর্বটিকে অত্যন্ত নিখুঁতভাবে চিত্রায়িত করা হয়েছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَنُفِخَ فِي الصُّورِ فَصَعِقَ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ إِلَّا مَن شَاءَ اللَّهُ ۖ ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ فَإِذَا هُمْ قِيَامٌ يَنظُرُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়া নুফিখা ফিস্-সূরি ফাসা‘ইকা মান ফিস্-সামাওয়াতি ওয়া মান ফিল-আরদি ইল্লা মান শা-আল্লাহু, ছুম্মা নুফিখা ফীহি উখরা ফাইযা হুম কিয়ামুন ইয়ানযুরূন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “আর সূরে ফুঁ দেওয়া হবে। ফলে আকাশসমূহে যারা আছে এবং পৃথিবীতে যারা আছে তারা সংজ্ঞাহীন হয়ে পড়বে, যাদের সম্পর্কে আল্লাহ ইচ্ছা করেন তারা ছাড়া। তারপর তাতে আবার ফুঁ দেওয়া হবে। তখন তারা দাঁড়িয়ে থাকবে, প্রত্যক্ষ করবে।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আয-যুমার (৩৯:৬৮)
      </span>
    </div>
  </div>

  <p>
    এখানে দুটি পৃথক পর্যায় অত্যন্ত স্পষ্টভাবে এসেছে:
  </p>

  <ul class="list-none space-y-2.5 my-3 pl-2 sm:pl-4">
    <li class="flex items-start gap-2.5">
      <span class="text-emerald-600 font-bold mt-1">✦</span>
      <div>
        <strong>প্রথম পর্যায়:</strong> <span class="font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-sm">فَنُفِخَ فِي الصُّورِ فَصَعِقَ...</span> ফুঁ → <strong>فَصَعِقَ (ফাসা‘ইকা)</strong>।
      </div>
    </li>
    <li class="flex items-start gap-2.5">
      <span class="text-emerald-600 font-bold mt-1">✦</span>
      <div>
        <strong>দ্বিতীয় পর্যায়:</strong> <span class="font-arabic font-bold text-emerald-800 dark:text-emerald-300 text-sm">ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ</span> তারপর আবার ফুঁ → <strong>فَإِذَا هُمْ قِيَامٌ</strong>।
      </div>
    </li>
  </ul>

  <p>
    অর্থাৎ প্রথম পর্যায়ের পর একটি সর্বব্যাপী অবসান বা সংজ্ঞাহীনতা, আর দ্বিতীয় পর্যায়ের পর দাঁড়িয়ে ওঠা ও প্রত্যক্ষ করার অবস্থা।
  </p>

  <!-- Morphological Callout -->
  <div class="my-4 p-4 rounded-xl bg-card border-l-4 border-primary text-xs sm:text-sm space-y-2">
    <h4 class="font-bold font-sans text-primary flex items-center gap-2">
      <span>🔍</span> শব্দতাত্ত্বিক পর্যবেক্ষণ: ص ـ ع ـ ق (সা-‘আ-কা)
    </h4>
    <p class="text-muted-foreground leading-relaxed">
      এখানে গুরুত্বপূর্ণ শব্দ <strong>صَعِقَ (সা‘ইকা)</strong>। এর মূল ধাতু <strong>ص ـ ع ـ ق</strong>। এই ধাতু থেকে <strong>صَعْق</strong> এমন অভিঘাত, বজ্রপাততুল্য আঘাত বা তীব্র প্রভাবের ধারণা বহন করে যার ফলে স্বাভাবিক চেতনা, জৈবিক স্পন্দন বা কাঠামোগত স্থিতিশীলতার আমূল পরিবর্তন ঘটে। তাই কেবল সাধারণ “মৃত্যু” শব্দ বসিয়ে আয়াতটির ভাষাগত গভীরতা সম্পূর্ণরূপে প্রকাশ করা যায় না। আয়াতের পরবর্তী অংশ নিজেই দেখিয়ে দেয় যে এটি একটি সামগ্রিক অবস্থান্তরের অংশ।
    </p>
  </div>
</div>

<!-- Section 2 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      একই ফুঁয়ের পর পুনরুত্থান: শয়নস্থান থেকে দ্রুত প্রস্থান
    </h2>
  </div>

  <p>
    সূরা ইয়াসীনে এই একই ফুঁয়ের পর মানুষের চেতনার পুনর্জাগরণ ও শারীরিক উপস্থিতিকে চমৎকার চিত্রকল্পে বর্ণনা করা হয়েছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَنُفِخَ فِي الصُّورِ فَإِذَا هُم مِّنَ الْأَجْدَاثِ إِلَىٰ رَبِّهِمْ يَنسِلُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়া নুফিখা ফিস্-সূরি ফাইযা হুম মিনাল-আজদাছি ইলা রাব্বিহিম ইয়ানসিলূন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “আর সূরে ফুঁ দেওয়া হবে; তখন তারা সমাধিস্থ অবস্থা থেকে তাদের প্রতিপালকের দিকে দ্রুত অগ্রসর হবে।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা ইয়াসীন (৩৬:৫১)
      </span>
    </div>
  </div>

  <p>
    এখানে ব্যবহৃত হয়েছে <strong>الأَجْدَاثِ (আল-আজদাছ)</strong>, যার একবচন <strong>جَدَث (জাদাছ)</strong>। এর অর্থ এমন স্থান যেখানে মৃতদেহ সমাহিত বা সুপ্ত থাকে, অর্থাৎ সমাধি বা সমাধিস্থ স্থান।
  </p>

  <p>
    কিন্তু আয়াতের অসাধারণ গতিশীলতাটি লক্ষ্য করার মতো:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
    <div class="p-3.5 rounded-xl border border-border bg-card text-center space-y-1">
      <div class="font-arabic font-bold text-lg text-primary">مِنَ الْأَجْدَاثِ</div>
      <div class="text-xs font-mono text-muted-foreground italic">(মিনাল-আজদাছি)</div>
      <div class="text-xs font-bold text-foreground">সমাধিস্থ অবস্থা থেকে</div>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card text-center space-y-1">
      <div class="font-arabic font-bold text-lg text-primary">إِلَىٰ رَبِّهِمْ</div>
      <div class="text-xs font-mono text-muted-foreground italic">(ইলা রাব্বিহিম)</div>
      <div class="text-xs font-bold text-foreground">তাদের প্রতিপালকের দিকে</div>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card text-center space-y-1">
      <div class="font-arabic font-bold text-lg text-primary">يَنسِلُونَ</div>
      <div class="text-xs font-mono text-muted-foreground italic">(ইয়ানসিলূন)</div>
      <div class="text-xs font-bold text-foreground">তারা দ্রুত অগ্রসর হচ্ছে</div>
    </div>
  </div>

  <p>
    এখানে কুরআন কোনো স্থবির কবরের ছবি আঁকে না; বরং একটি বদ্ধ অবস্থান থেকে বের হয়ে একটি সুনির্দিষ্ট পরম গন্তব্যের দিকে দ্রুতবেগে অগ্রসর হওয়ার জীবন্ত দৃশ্য উপহার দেয়।
  </p>

  <p>
    পরবর্তী আয়াতেই তাদের চরম বিস্ময় ও সত্যের মুখোমুখি হওয়ার মুহূর্তটি তুলে ধরা হয়েছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      قَالُوا يَا وَيْلَنَا مَن بَعَثَنَا مِن مَّرْقَدِنَا ۜ هَٰذَا مَا وَعَدَ الرَّحْمَٰنُ وَصَدَقَ الْمُرْسَلُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (কালূ ইয়া ওয়াইলানা মান বা‘আছানা মিন মারকাদিনা, হাযা মা ওয়া‘দার-রাহমানু ওয়া সাদাকাল-মুরসালূন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “তারা বলবে, ‘হায় আমাদের দুর্ভোগ! কে আমাদের এই শয়নস্থান থেকে উঠিয়ে দিল?’ এটাই তো পরম দয়াময়ের প্রতিশ্রুতি ছিল, আর প্রেরিতগণ সত্য বলেছিলেন।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা ইয়াসীন (৩৬:৫২)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>مَرْقَدِنَا (মারকাদিনা)</strong> শব্দটি এসেছে <strong>ر ـ ق ـ د (রা-ক্বাফ-দাল)</strong> ধাতু থেকে, যার সাথে গভীর শয়ন বা নিদ্রিত অবস্থার সুস্পষ্ট সম্পর্ক রয়েছে। অর্থাৎ ৩৬:৫১–৫২-এর ভাষায় পূর্ববর্তী মৃত্যুকে এমনভাবে উপস্থাপন করা হয়েছে যেন মানুষ সেখানে একটি নিস্তব্ধ তন্দ্রাচ্ছন্ন স্তরে অবস্থান করছিল এবং পরবর্তী মহাজাগতিক আহ্বানে সেখান থেকে সজাগ হয়ে লক্ষ্যের পানে ছুটছে।
  </p>
</div>

<!-- Section 3 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      তৃতীয় চিত্র: দলে দলে সমবেত হওয়া ও মহা সমাবেশ
    </h2>
  </div>

  <p>
    সূরা আন-নাবা-তে এই পুনরুত্থানের সামাজিক ও সমষ্টিগত রূপটিকে বর্ণনা করা হয়েছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      يَوْمَ يُنفَخُ فِي الصُّورِ فَتَأْتُونَ أَفْوَاجًا
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ইয়াওমা ইউনফাখু ফিস্-সূরি ফাতাতূনা আফওয়াজা।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “যেদিন সূরে ফুঁ দেওয়া হবে, তখন তোমরা দলে দলে উপস্থিত হবে।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আন-নাবা (৭৮:১৮)
      </span>
    </div>
  </div>

  <p>
    এখানে আবার একই মূল শব্দ: <strong>يُنفَخُ فِي الصُّورِ</strong> <em>(ইউনফাখু ফিস্-সূর)</em>। এরপরই বলা হচ্ছে: <strong>فَتَأْتُونَ أَفْوَاجًا</strong> <em>(ফাতাতূনা আফওয়াজা)</em>। অর্থাৎ মানুষ বিচ্ছিন্ন বা নিঃসঙ্গভাবে নয়, বরং <strong>أَفْوَاجًا (আফওয়াজান)</strong>—দল, কাফেলা বা শ্রেণিবদ্ধ সমাবেশে উপস্থিত হবে।
  </p>

  <p>
    একই সুর প্রতিধ্বনিত হয়েছে সূরা আল-কাহফে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَنُفِخَ فِي الصُّورِ فَجَمَعْنَاهُمْ جَمْعًا
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়া নুফিখা ফিস্-সূরি ফাজামা‘নাহুম জাম‘আ।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “আর সূরে ফুঁ দেওয়া হবে; অতঃপর আমরা তাদের সমবেত করব এক মহাসমাবেশে।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-কাহফ (১৮:৯৯)
      </span>
    </div>
  </div>

  <p>
    এখানে ব্যবহৃত <strong>جَمَعَ (জামা‘আ)</strong>-এর ধাতু হলো <strong>ج ـ م ـ ع</strong>। এর মূল ধারণা হলো <em>একত্র করা, সমবেত করা, স্থান-কালের দূরত্বে বিচ্ছিন্ন থাকাদের এক বিন্দুতে নিয়ে আসা</em>। ফলে ৭৮:১৮ এবং ১৮:৯৯ একত্রে পাঠ করলে পরিষ্কার প্রতীয়মান হয় যে ফুঁয়ের চূড়ান্ত পরিণতি কেবল কারও ব্যক্তিগত চোখ মেলা নয়, বরং একটি বিশ্বজনীন মহা-সমাবেশ।
  </p>
</div>

<!-- Section 4 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      “সূর” (الصُّور) শব্দটি কী? ভাষাতাত্ত্বিক গভীরতা
    </h2>
  </div>

  <p>
    প্রচলিত অনুবাদে <strong>الصُّور (আস্-সূর)</strong>-কে সরাসরি একটি শারীরিক “শিঙ্গা” (horn বা trumpet) হিসেবে অনুবাদ করা হয়। কিন্তু কুরআনের নিজস্ব শব্দভাণ্ডারে একই ব্যঞ্জনমূলের অন্যান্য শব্দগুলো পর্যবেক্ষণ করলে একটি তাৎপর্যপূর্ণ ভাষাগত দিগন্ত উন্মোচিত হয়:
  </p>

  <div class="my-4 p-5 rounded-2xl bg-card border border-border shadow-xs space-y-3 font-sans">
    <div class="font-bold text-primary text-sm flex items-center gap-2">
      <span>📐</span> ধাতুমূলীয় পরিবার: ص ـ و ـ ر (সাদ - ওয়াও - রা)
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground">
      এই ধাতু থেকেই আরবি ভাষায় রূপ, কাঠামো এবং আকৃতি সংক্রান্ত শব্দসমূহ নিষ্পন্ন হয়:
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm">
      <div class="p-3 rounded-lg bg-muted/40 border border-border/60">
        <strong class="text-foreground">صُورَة (সূরাহ):</strong> আকৃতি, রূপ, গঠন, কাঠামো
      </div>
      <div class="p-3 rounded-lg bg-muted/40 border border-border/60">
        <strong class="text-foreground">صَوَّرَ (সাওওয়ারা):</strong> আকৃতি দেওয়া, কাঠামো গঠন করা
      </div>
      <div class="p-3 rounded-lg bg-muted/40 border border-border/60">
        <strong class="text-foreground">مُصَوِّر (মুসাওউইর):</strong> সর্বশ্রেষ্ঠ রূপকার বা আকৃতি প্রদানকারী
      </div>
    </div>
  </div>

  <p>
    আল্লাহ সুবহানাহু ওয়া তা‘আলার গুণবাচক নামের ক্ষেত্রে কুরআনে এসেছে:
  </p>

  <div class="my-3 p-4 rounded-xl bg-muted/30 border border-border/70 text-xs sm:text-sm space-y-1.5">
    <div class="font-arabic font-bold text-base text-foreground">هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ</div>
    <div class="italic text-muted-foreground">(হুওয়াল্লাহুল-খালিকুল-বারিউল-মুসাওউইর।)</div>
    <div>“তিনিই আল্লাহ; সৃষ্টিকর্তা, উদ্ভাবনকারী, <strong>আকৃতি প্রদানকারী (আল-মুসাওউইর)</strong>।” — <span class="font-mono font-bold text-primary">৫৯:২৪</span></div>
  </div>

  <p>
    অনুরূপভাবে মানুষের শারীরিক গঠন ও সৃষ্টি প্রসঙ্গে বলা হয়েছে:
  </p>

  <div class="my-3 p-4 rounded-xl bg-muted/30 border border-border/70 text-xs sm:text-sm space-y-1.5">
    <div class="font-arabic font-bold text-base text-foreground">وَصَوَّرَكُمْ فَأَحْسَنَ صُوَرَكُمْ</div>
    <div class="italic text-muted-foreground">(ওয়া সাওওয়ারাকুম ফা-আহসানা সুওয়ারাকুম।)</div>
    <div>“আর তিনি তোমাদের <strong>আকৃতি দিয়েছেন (সাওওয়ারাকুম)</strong> এবং তোমাদের <strong>আকৃতিসমূহকে (সুওয়ারাকুম)</strong> নিখুঁত ও সুন্দর করেছেন।” — <span class="font-mono font-bold text-primary">৪০:৬৪</span></div>
  </div>

  <p>
    এখানে <strong>صَوَّرَكُمْ</strong> এবং <strong>صُوَرَكُمْ</strong> অভিন্ন ধাতু-পরিবারের শব্দ। এ কারণে <strong>صُور</strong> শব্দের ভাষাগত ক্ষেত্রের মধ্যে “আকৃতি, রূপ, গঠন, কাঠামো” সম্পর্কিত অর্থের প্রত্যক্ষ উপস্থিতি অস্বীকার করার উপায় নেই। তবে একই সাথে কুরআনে <strong>الصُّور</strong> একটি সুনির্দিষ্ট সংজ্ঞাবাচক পদ হিসেবে এসেছে। তাই শব্দটিকে কেবল একটি সংকীর্ণ বাদ্যযন্ত্র বা কোনো একক কাল্পনিক ছবিতে সীমাবদ্ধ করার পূর্বে কুরআনের সামগ্রিক রূপক ও আক্ষরিক ব্যবহারকে একত্রিত করে দেখা আবশ্যক।
  </p>
</div>

<!-- Section 5 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৫</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ফুঁ (نَفْخ) কি শুধু একটি বায়বীয় শব্দের উচ্চারণ?
    </h2>
  </div>

  <p>
    কুরআনে ব্যবহৃত ক্রিয়াটি হলো: <strong>نَفَخَ — نَفْخ</strong>। এর মূল ধাতু <strong>ن ـ ف ـ خ (নূন-ফা-খা)</strong>। শাব্দিক অর্থে <strong>نَفَخَ (নাফাখা)</strong> অর্থ ফুঁ দেওয়া, বায়ু বা শক্তির প্রবাহ সঞ্চার করা বা কোনো প্রভাব সৃষ্টি করা।
  </p>

  <p>
    কুরআনে এই ক্রিয়ার প্রয়োগ কিন্তু কেবল তথাকথিত “শিঙ্গা” বাজানোর প্রসঙ্গে সীমাবদ্ধ নয়। যেমন সাইয়্যিদাতুনা মরিয়মের গর্ভে মানব সৃষ্টির অলৌকিক মুহূর্তে এই শব্দ ব্যবহৃত হয়েছে:
  </p>

  <div class="my-3 p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm space-y-1.5">
    <div class="font-arabic font-bold text-base text-foreground">فَنَفَخْنَا فِيهَا مِن رُّوحِنَا</div>
    <div class="italic text-muted-foreground">(ফানাফাখনা ফীহা মিন রূহিনা।)</div>
    <div>“অতঃপর আমরা তার মধ্যে আমাদের রূহ থেকে সঞ্চার করেছিলাম।” — <span class="font-mono font-bold text-emerald-700 dark:text-emerald-400">৬৬:১২</span></div>
  </div>

  <p>
    সূরা আল-আম্বিয়াতেও অনুরূপ শব্দ এসেছে: <span class="font-arabic font-bold text-primary">فَنَفَخْنَا فِيهِ مِن رُّوحِنَا</span> (২১:৯১)।
  </p>

  <p>
    অতএব কুরআনিক পরিভাষায় <strong>نَفْخ</strong> এমন এক স্বর্গীয় ক্রিয়া, যার মাধ্যমে কোনো জড়, সুপ্ত বা নির্ধারিত আধারের ভেতরে এক <strong>অপ্রতিরোধ্য কার্যকরী রূপান্তর ও প্রাণের সূচনা</strong> ঘটানো হয়।
  </p>
</div>

<!-- Section 6 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৬</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      কুরআনের অন্য আয়াতগুলোতে পরিবর্তনের বিস্তৃত মহাজাগতিক রূপ
    </h2>
  </div>

  <p>
    সূরা আল-হাক্কাহ-তে এই ফুঁয়ের অভিঘাতের সাথে সমগ্র ভূতাত্ত্বিক ও মহাজাগতিক পরিবর্তনের যোগসূত্র উন্মোচন করা হয়েছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      فَإِذَا نُفِخَ فِي الصُّورِ نَفْخَةٌ وَاحِدَةٌ ۝ وَحُمِلَتِ الْأَرْضُ وَالْجِبَالُ فَدُكَّتَا دَكَّةً وَاحِدَةً ۝ فَيَوْمَئِذٍ وَقَعَتِ الْوَاقِعَةُ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ফাইযা নুফিখা ফিস্-সূরি নাফখাতুন ওয়াহিদাহ। ওয়া হুমিলাতিল-আরদু ওয়াল-জিবালু ফাদুক্কাতা দাক্কাতান ওয়াহিদাহ। ফাইয়াওমাইযিন ওয়াকা‘আতিল-ওয়াকি‘আহ।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “অতঃপর যখন সূরে একবার ফুঁ দেওয়া হবে; আর পৃথিবী ও পর্বতমালাকে তুলে নেওয়া হবে এবং উভয়কে এক চরম আঘাতে চূর্ণ-বিচূর্ণ করা হবে—সেদিন সেই অবশ্যম্ভাবী মহাপ্রলয় সংঘটিত হবে।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-হাক্কাহ (৬৯:১৩–১৫)
      </span>
    </div>
  </div>

  <p>
    এখানে ফুঁয়ের সাথে পৃথিবীর পর্বতমালা ও ভূপৃষ্ঠের চরম চূর্ণবিচূর্ণ অবস্থান্তরের অচ্ছেদ্য সংযোগ দেখানো হয়েছে।
  </p>

  <p>
    আবার সূরা কাফ-এ বিষয়টিকে একটি মহাধ্বনি ও ‘বেরিয়ে আসার দিন’ হিসেবে আখ্যায়িত করা হয়েছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَاسْتَمِعْ يَوْمَ يُنَادِ الْمُنَادِ مِن مَّكَانٍ قَرِيبٍ ۝ يَوْمَ يَسْمَعُونَ الصَّيْحَةَ بِالْحَقِّ ۚ ذَٰلِكَ يَوْمُ الْخُرُوجِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়াসতামি‘ ইয়াওমা ইউনাদিল-মুনাদি মিন মাকানিন কারীব। ইয়াওমা ইয়াসমা‘ূনাস্-সাইহাতা বিল-হাক্কি, যালিকা ইয়াওমুল-খুরূজ।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “আর শোনো, যেদিন নিকটবর্তী স্থান থেকে আহ্বানকারী আহ্বান করবে। যেদিন তারা সত্যসহকারে সেই মহাধ্বনি শুনবে; সেটিই হবে বেরিয়ে আসার দিন।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা ক্বাফ (৫০:৪১–৪২)
      </span>
    </div>
  </div>

  <p>
    এখানে স্পষ্টত একটি পরম আহ্বান, একটি সত্য মহাধ্বনি এবং <strong>الخُرُوج (আল-খুরূজ)</strong> অর্থাৎ গর্ভ বা সমাধি থেকে পুনরুজ্জীবিত হয়ে বেরিয়ে আসার দিন ঘোষিত হয়েছে।
  </p>
</div>

<!-- Section 7 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৭</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      পরিবর্তনটি কেবল মানুষের নয়—আকাশ ও পৃথিবীর ব্যবস্থার প্রতিস্থাপন
    </h2>
  </div>

  <p>
    কুরআন এই রূপান্তরকে কখনোই মানুষের কিছু বিচ্ছিন্ন সমাধির ভেতর সীমাবদ্ধ রাখে না। বরং মহাবিশ্বের সমগ্র পদার্থবিজ্ঞান ও স্থান-কালের পুনর্বিন্যাসের কথা বলে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      يَوْمَ تُبَدَّلُ الْأَرْضُ غَيْرَ الْأَرْضِ وَالسَّمَاوَاتُ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ইয়াওমা তুবাদ্দালুল-আরদু গাইরাল-আরদি ওয়াস্-সামাওয়াত।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “যেদিন পৃথিবী পরিবর্তিত হয়ে অন্য পৃথিবীতে রূপান্তরিত হবে এবং আকাশসমূহও।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা ইব্রাহীম (১৪:৪৮)
      </span>
    </div>
  </div>

  <p>
    এখানে ব্যবহৃত <strong>تُبَدَّلُ (তুবাদ্দালু)</strong> এসেছে <strong>ب ـ د ـ ل (বা-দাল-লাম)</strong> ধাতু থেকে। এই ধাতুর মূল ধারণাই হলো <em>একটির স্থানে অন্য একটিকে স্থলাভিষিক্ত করা, সম্পূর্ণ ভিন্ন বাস্তবতায় বদলে দেওয়া</em>। অতএব কুরআনের সামগ্রিক কসমোলজিতে কিয়ামতের ঘটনাটি কেবল “কিছু মানুষ মরে গেল, পরে আবার জীবিত হলো”—এই সংকীর্ণ গণ্ডিতে আবদ্ধ নয়। এটি বর্তমান আকাশ ও পৃথিবীর নিয়মের অবসান ঘটিয়ে সম্পূর্ণ নতুন এক মহাজাগতিক অবকাঠামোয় রূপান্তর।
  </p>
</div>

<!-- Section 8 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৮</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      “ঘুমন্ত” অবস্থা থেকে ওঠার ভাষা ও সক্রিয়তায় উত্তরণ
    </h2>
  </div>

  <p>
    সূরা ইয়াসীনের ৩৬:৫২ আয়াতে পুনরুত্থিত মানুষদের বিস্ময়বিহ্বল কণ্ঠ থেকে উচ্চারিত হয়েছে:
  </p>

  <div class="my-3 p-4 rounded-xl bg-card border border-border/80 font-mono text-center text-sm space-y-1">
    <div class="font-arabic font-bold text-lg text-primary">مَن بَعَثَنَا مِن مَّرْقَدِنَا</div>
    <div class="text-xs text-muted-foreground italic">(মান বা‘আছানা মিন মারকাদিনা)</div>
    <div class="text-xs text-foreground font-sans font-bold">“কে আমাদের এই শয়নস্থান থেকে জাগিয়ে তুলল?”</div>
  </div>

  <p>
    এখানে দুটি বিস্ময়কর শব্দ চয়ন করা হয়েছে:
  </p>

  <ol class="list-decimal space-y-2 my-3 pl-5 font-sans text-xs sm:text-sm">
    <li>
      <strong>بَعَثَ (বা‘আছা):</strong> মূল ধাতু <strong>ب ـ ع ـ ث</strong>। এর অর্থ হলো কোনো নিষ্ক্রিয়, স্থবির সত্তাকে সক্রিয় করে তোলা, জাগিয়ে কর্মক্ষম করা বা দায়িত্ব দিয়ে প্রেরণ করা।
    </li>
    <li>
      <strong>مَرْقَد (মারকাদ):</strong> মূল ধাতু <strong>ر ـ ق ـ د</strong>। যার অর্থ বিশ্রামাগার বা শয়নস্থল। এটি কোনো চিরস্থায়ী শূন্যতা নয়, বরং একটি সুপ্ত দশা নির্দেশ করে।
    </li>
  </ol>

  <p>
    এই শব্দচয়ন পরিষ্কার করে দেয় যে মানুষের শারীরিক অবসান বা কবরের অবস্থাটি এমন এক নিষ্ক্রিয় তন্দ্রাচ্ছন্ন অবস্থা, যা আল্লাহর এক সুনির্দিষ্ট সংকেতে পূর্ণাঙ্গ সক্রিয়তায় পুনরুজ্জীবিত হয়।
  </p>
</div>

<!-- Linguistic Matrix Comprehensive Table -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">🔬</span>
      <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
        শব্দতত্ত্ব ও পারিভাষিক অর্থ বিশ্লেষণ সারণী
      </h3>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      ধাতুমূলভিত্তিক তুলনামূলক নিরীক্ষা
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/40 text-foreground">
          <th class="p-2.5 font-bold">শব্দ / পদ</th>
          <th class="p-2.5 font-bold">মূল ধাতু</th>
          <th class="p-2.5 font-bold">আভিধানিক ভিত্তি</th>
          <th class="p-2.5 font-bold">প্রচলিত অনুবাদ</th>
          <th class="p-2.5 font-bold">কুরআনিক সামগ্রিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">الصُّور</td>
          <td class="p-2.5 font-mono font-bold text-primary">ص ـ و ـ ر</td>
          <td class="p-2.5">আকৃতি, রূপ, কাঠামো প্রদান</td>
          <td class="p-2.5 text-muted-foreground">শিঙ্গা / তূরী</td>
          <td class="p-2.5 text-foreground font-medium">সৃষ্টিজগতের মূল আকৃতি ও কাঠামোগত অবস্থান্তর</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">نَفَخَ</td>
          <td class="p-2.5 font-mono font-bold text-primary">ن ـ ف ـ خ</td>
          <td class="p-2.5">শক্তি সঞ্চার, ফুঁ দিয়ে সক্রিয় করা</td>
          <td class="p-2.5 text-muted-foreground">ফুঁ দেওয়া</td>
          <td class="p-2.5 text-foreground font-medium">নির্ধারিত আধারে সক্রিয় প্রভাবের সূচনা</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">صَعِقَ</td>
          <td class="p-2.5 font-mono font-bold text-primary">ص ـ ع ـ ق</td>
          <td class="p-2.5">তীব্র অভিঘাত, সংজ্ঞাহীনতা</td>
          <td class="p-2.5 text-muted-foreground">মারা যাওয়া</td>
          <td class="p-2.5 text-foreground font-medium">সকল সচেতন অস্তিত্বের বৈশ্বিক স্তব্ধতা ও অবসান</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">بَعَثَ</td>
          <td class="p-2.5 font-mono font-bold text-primary">ب ـ ع ـ ث</td>
          <td class="p-2.5">জাগিয়ে তোলা, সক্রিয়করণ</td>
          <td class="p-2.5 text-muted-foreground">পুনরুত্থিত করা</td>
          <td class="p-2.5 text-foreground font-medium">সুপ্ত অবস্থা থেকে সক্রিয় কার্যক্রমে ফিরিয়ে আনা</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">الأَجْدَاث</td>
          <td class="p-2.5 font-mono font-bold text-primary">ج ـ د ـ ث</td>
          <td class="p-2.5">সমাধিস্থ স্তর বা অবস্থান</td>
          <td class="p-2.5 text-muted-foreground">কবরসমূহ</td>
          <td class="p-2.5 text-foreground font-medium">স্থির অবস্থান যেখান থেকে যাত্রার সূচনা হয়</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">مَرْقَد</td>
          <td class="p-2.5 font-mono font-bold text-primary">ر ـ ق ـ د</td>
          <td class="p-2.5">শয়নস্থান, বিশ্রামস্থল</td>
          <td class="p-2.5 text-muted-foreground">ঘুমের স্থান</td>
          <td class="p-2.5 text-foreground font-medium">চেতনার সাময়িক নিস্তব্ধতা যা চিরস্থায়ী নয়</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">جَمَعَ</td>
          <td class="p-2.5 font-mono font-bold text-primary">ج ـ م ـ ع</td>
          <td class="p-2.5">একত্র করা, কেন্দ্রীভূত করা</td>
          <td class="p-2.5 text-muted-foreground">সমাবেশ করা</td>
          <td class="p-2.5 text-foreground font-medium">দেশ-কালের সকল বিচ্ছিন্ন সত্তাকে একবিন্দুতে আনা</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">تُبَدَّلُ</td>
          <td class="p-2.5 font-mono font-bold text-primary">ب ـ د ـ ل</td>
          <td class="p-2.5">বদলে যাওয়া, প্রতিস্থাপন</td>
          <td class="p-2.5 text-muted-foreground">পরিবর্তন হওয়া</td>
          <td class="p-2.5 text-foreground font-medium">বিদ্যমান মহাজাগতিক নিয়ম ভেঙে নতুন নিয়ম কায়েম</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 9 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৯</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      একটি আয়াতে সমগ্র ধারাটি: এক নজরে ধারাবাহিক রূপান্তর
    </h2>
  </div>

  <p>
    কুরআনের বিভিন্ন আয়াত পাশাপাশি রাখলে সামগ্রিক ঘটনাপ্রবাহটি একটি নিখুঁত মহাজাগতিক সিম্ফনির মতো প্রতিভাত হয়:
  </p>

  <!-- Numbered Step Progress Cards -->
  <div class="space-y-3 my-4 font-sans text-xs sm:text-sm">
    <div class="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card">
      <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">১</span>
      <div>
        <strong class="font-arabic text-sm text-primary">نُفِخَ فِي الصُّورِ</strong> <em>(নুফিখা ফিস্-সূর):</em> সূরে ফুঁ দেওয়া হলো বা মহাজাগতিক রূপান্তরের সূচনা ঘটল।
      </div>
    </div>

    <div class="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card">
      <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">২</span>
      <div>
        <strong class="font-arabic text-sm text-primary">فَصَعِقَ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ</strong> <em>(ফাসা‘ইকা মান ফিস্-সামাওয়াতি...):</em> আকাশ ও পৃথিবীর সমস্ত অধিবাসী সংজ্ঞাহীন/অচেতন অবস্থায় স্তব্ধ হয়ে পড়ল।
      </div>
    </div>

    <div class="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card">
      <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">৩</span>
      <div>
        <strong class="font-arabic text-sm text-primary">ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ</strong> <em>(ছুম্মা নুফিখা ফীহি উখরা):</em> তারপর আবার ফুঁ দেওয়া হলো—প্রাণ ও রূপান্তরের দ্বিতীয় তরঙ্গ।
      </div>
    </div>

    <div class="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card">
      <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">৪</span>
      <div>
        <strong class="font-arabic text-sm text-primary">فَإِذَا هُمْ قِيَامٌ يَنظُرُونَ</strong> <em>(ফাইযা হুম কিয়ামুন ইয়ানযুরূন):</em> তখন তারা সজাগ হয়ে দাঁড়িয়ে প্রত্যক্ষ করতে লাগল।
      </div>
    </div>

    <div class="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card">
      <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">৫</span>
      <div>
        <strong class="font-arabic text-sm text-primary">مِنَ الْأَجْدَاثِ إِلَىٰ رَبِّهِمْ يَنسِلُونَ</strong> <em>(মিনাল-আজদাছি ইলা রাব্বিহিম ইয়ানসিলূন):</em> তারা সমাধিস্থ অবস্থান থেকে তাদের প্রতিপালকের আহ্বানে দ্রুত ধাবিত হলো।
      </div>
    </div>

    <div class="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card">
      <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">৬</span>
      <div>
        <strong class="font-arabic text-sm text-primary">فَتَأْتُونَ أَفْوَاجًا</strong> <em>(ফাতাতূনা আফওয়াজা):</em> তোমরা দলে দলে ও সারিবদ্ধভাবে উপস্থিত হলে।
      </div>
    </div>

    <div class="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card">
      <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">৭</span>
      <div>
        <strong class="font-arabic text-sm text-primary">فَجَمَعْنَاهُمْ جَمْعًا</strong> <em>(ফাজামা‘নাহুম জাম‘আ):</em> তাদের সবাইকে এক মহা সম্মেলনে পরিপূর্ণরূপে সমবেত করা হলো।
      </div>
    </div>
  </div>

  <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center font-sans font-bold text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm">
    ফুঁ → অবস্থার পরিবর্তন → পুনরুত্থান → বেরিয়ে আসা → অগ্রসর হওয়া → সমবেত হওয়া।
  </div>
</div>

<!-- Section 10 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১০</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      তাহলে “শিঙ্গায় ফুঁ” কী বোঝায়?
    </h2>
  </div>

  <p>
    কুরআনের প্রচলিত অনুবাদে <strong>الصُّور</strong>-কে “শিঙ্গা” এবং <strong>نُفِخَ فِي الصُّورِ</strong>-কে “শিঙ্গায় ফুঁ দেওয়া” বলা হয়। এই অনুবাদটি মুসলিম মানসে বহু শতাব্দী ধরে প্রচলিত তাফসীর ও কাহিনীর মাধ্যমে একটি পরিচিত রূপ ধারণ করেছে।
  </p>

  <p>
    কিন্তু কুরআনের নিজস্ব শব্দভাণ্ডার গভীর মনোযোগে পর্যবেক্ষণ করলে দেখা যায়:
  </p>

  <ul class="list-disc space-y-2 my-3 pl-5 text-muted-foreground font-sans text-xs sm:text-sm">
    <li><strong>ص ـ و ـ ر</strong> ধাতুর সাথে আকৃতি, গঠন ও কাঠামোর অবিচ্ছেদ্য যোগসূত্র বিদ্যমান।</li>
    <li><strong>نَفْخ</strong> কেবল বায়ুপ্রবাহ নয়, বরং কার্যকর প্রভাব সৃষ্টির এক অলৌকিক প্রেরণা।</li>
    <li><strong>صَعْق، بَعْث، خُرُوج، جَمْع، تَبْدِيل</strong> ইত্যাদি শব্দগুলো প্রমাণ করে যে এটি একটি ব্যাপক, যুগান্তকারী মহাজাগতিক রূপান্তর।</li>
  </ul>

  <p>
    ফলে কুরআনের বর্ণিত এই মহাসত্যকে যদি কেউ কেবল মানুষের তৈরি একটি ধাতব বা পশুর শিংয়ের মতো বাদ্যযন্ত্র বাজানোর দৃশ্য হিসেবে কল্পনা করে, তবে সে কুরআনের বিশাল কসমোলজিক্যাল ক্যানভাসের একটি ক্ষুদ্রাতিক্ষুদ্র অংশই দেখতে পায়।
  </p>

  <p>
    আবার অন্যদিকে, এটিকে কেবল রূপক বা নিছক মনস্তাত্ত্বিক জাগরণ বলেও পাশ কাটিয়ে যাওয়ার সুযোগ নেই; কারণ কুরআন দ্ব্যর্থহীন কণ্ঠে পর্বতমালা চূর্ণ হওয়া, আকাশ-পৃথিবী বদলে যাওয়া এবং কোটি কোটি মানুষের সশরীরে কবরের শয়নস্থল থেকে উঠে আসার কথা ঘোষণা করেছে।
  </p>

  <!-- Final Synthesis Callout -->
  <div class="my-6 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-primary/5 to-transparent border border-emerald-500/30 space-y-3 shadow-xs">
    <h3 class="text-base sm:text-lg font-bold font-sans text-foreground flex items-center gap-2">
      <span>🌌</span> এক মহাজাগতিক নববাস্তবতার প্রবেশদ্বার
    </h3>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
      কুরআনের ভাষায় বিষয়টি একটি <strong>ব্যাপক সার্বিক অবস্থান্তর</strong> হিসেবে উপস্থিত হয়:
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs sm:text-sm pt-2">
      <div class="p-3 rounded-lg bg-card/80 border border-border/80 flex items-center gap-2">
        <span class="text-emerald-600 font-bold">✓</span> পরিচিত এক বাস্তবতা থেকে অন্য বাস্তবতায় প্রবেশ
      </div>
      <div class="p-3 rounded-lg bg-card/80 border border-border/80 flex items-center gap-2">
        <span class="text-emerald-600 font-bold">✓</span> দীর্ঘ নিস্তব্ধতা ও তন্দ্রাচ্ছন্নতা থেকে পরম জাগরণ
      </div>
      <div class="p-3 rounded-lg bg-card/80 border border-border/80 flex items-center gap-2">
        <span class="text-emerald-600 font-bold">✓</span> স্থান-কালের বিচ্ছিন্নতা থেকে মহা সমাবেশে মিলন
      </div>
      <div class="p-3 rounded-lg bg-card/80 border border-border/80 flex items-center gap-2">
        <span class="text-emerald-600 font-bold">✓</span> নশ্বর পৃথিবী থেকে অবিনশ্বর ব্যবস্থায় যাত্রা
      </div>
    </div>
    <p class="text-sm sm:text-base text-foreground font-serif pt-3 leading-relaxed">
      এই কারণেই “সূরে ফুঁ” সম্পর্কিত আয়াতগুলোকে বিচ্ছিন্নভাবে না দেখে কুরআনের সমগ্র বক্তব্যের সামগ্রিক আলোকে দেখা প্রয়োজন। কুরআন নিজেই বহু আয়াতে এই পর্যায়ক্রমকে একটির পর একটি সাজিয়ে রেখেছে: <strong>প্রথমে পরিবর্তনের সর্বব্যাপী অভিঘাত, তারপর চেতনা ও দেহের পুনর্জাগরণ, এরপর শয়নস্থান থেকে বেরিয়ে আসা এবং শেষ পর্যন্ত রব্বুল আলামীনের দরবারে সমবেত হওয়া।</strong>
    </p>
  </div>
</div>

<!-- Author Note & Signature -->
<div class="my-8 p-6 rounded-2xl bg-card border border-border/80 space-y-3 font-sans shadow-2xs">
  <div class="flex items-center gap-3">
    <img src="https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp" alt="আলম এম." class="size-12 rounded-full border-2 border-primary object-cover shrink-0" />
    <div>
      <div class="font-bold text-foreground text-sm">আলম এম. (Alam M)</div>
      <div class="text-xs text-muted-foreground">গবেষক ও লেখক, কুরআন অন্বেষা</div>
    </div>
  </div>
  <p class="text-xs sm:text-sm text-muted-foreground italic leading-relaxed pt-1">
    “কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।”
  </p>
</div>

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

const fullArticle = {
  ...articleMeta,
  content_bn,
  content_en: null
};

// 1. Inject into src/lib/staticArticlesMeta.ts
const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
let metaContent = fs.readFileSync(metaPath, 'utf8');
const metaAnchor = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n';
if (!metaContent.includes(metaAnchor)) {
  throw new Error("Could not find STATIC_ARTICLES_META anchor in " + metaPath);
}

if (!metaContent.includes(ARTICLE_ID)) {
  const metaItemStr = JSON.stringify(articleMeta, null, 2) + ',\n';
  metaContent = metaContent.replace(metaAnchor, metaAnchor + metaItemStr);
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Successfully injected article into src/lib/staticArticlesMeta.ts");
} else {
  console.log("ℹ️ Article already in src/lib/staticArticlesMeta.ts");
}

// 2. Inject into src/lib/staticArticlesData.ts
const dataPath = path.resolve('src/lib/staticArticlesData.ts');
let dataContent = fs.readFileSync(dataPath, 'utf8');
const dataAnchor = 'export const STATIC_ARTICLES: StaticArticleData[] = [\n';
if (!dataContent.includes(dataAnchor)) {
  throw new Error("Could not find STATIC_ARTICLES anchor in " + dataPath);
}

if (!dataContent.includes(ARTICLE_ID)) {
  const dataItemStr = JSON.stringify(fullArticle, null, 2) + ',\n';
  dataContent = dataContent.replace(dataAnchor, dataAnchor + dataItemStr);
  fs.writeFileSync(dataPath, dataContent, 'utf8');
  console.log("✅ Successfully injected article into src/lib/staticArticlesData.ts");
} else {
  console.log("ℹ️ Article already in src/lib/staticArticlesData.ts");
}

// 3. Inject into src/lib/staticHomeArticles.ts
const homeArticlesPath = path.resolve('src/lib/staticHomeArticles.ts');
if (fs.existsSync(homeArticlesPath)) {
  let homeContent = fs.readFileSync(homeArticlesPath, 'utf8');
  const homeAnchor = 'export const STATIC_HOME_ARTICLES: StaticArticleMeta[] = [\n';
  if (homeContent.includes(homeAnchor) && !homeContent.includes(ARTICLE_ID)) {
    const homeItemStr = JSON.stringify(articleMeta, null, 2) + ',\n';
    homeContent = homeContent.replace(homeAnchor, homeAnchor + homeItemStr);
    fs.writeFileSync(homeArticlesPath, homeContent, 'utf8');
    console.log("✅ Successfully injected article into src/lib/staticHomeArticles.ts");
  }
}

// 4. Inject into public/sitemap.xml
const sitemapPath = path.resolve('public/sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemapContent.includes(ARTICLE_SLUG)) {
    const sitemapEntry = `  <url>\n    <loc>https://wooniche.com/articles/${ARTICLE_SLUG}</loc>\n    <lastmod>2026-10-05</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
    const sitemapAnchor = '<loc>https://wooniche.com/articles/17-topics-quran-nature-and-modern-science</loc>';
    if (sitemapContent.includes(sitemapAnchor)) {
      const targetBlock = `  <url>\n    ${sitemapAnchor}`;
      sitemapContent = sitemapContent.replace(targetBlock, sitemapEntry + targetBlock);
      fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
      console.log("✅ Successfully injected article URL into public/sitemap.xml");
    }
  }
}

// 5. Insert into Cloudflare D1 database (remote)
try {
  console.log("📡 Inserting article into Cloudflare D1 database (quran-explore-db)...");
  
  // Escape strings for SQL execution
  const escapeSql = (str) => {
    if (str === null || str === undefined) return 'NULL';
    return "'" + String(str).replace(/'/g, "''") + "'";
  };

  const sql = `INSERT OR REPLACE INTO articles (
    id, slug, title_bn, title_en, excerpt_bn, excerpt_en, content_bn, content_en,
    cover_image_url, published, published_at, created_at, updated_at, author_id, category_id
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
    ${escapeSql(author.id)},
    ${escapeSql(categoryPrimary.id)}
  );`;

  const tempSqlFile = path.resolve('temp_article_d1.sql');
  fs.writeFileSync(tempSqlFile, sql, 'utf8');
  execSync(`npx wrangler d1 execute quran-explore-db --remote --file="${tempSqlFile}"`, { stdio: 'inherit' });
  if (fs.existsSync(tempSqlFile)) fs.unlinkSync(tempSqlFile);
  console.log("✅ Successfully inserted/updated article in Cloudflare D1 remote database!");
} catch (d1Err) {
  console.warn("⚠️ Cloudflare D1 insert warning (continuing build):", d1Err.message);
}

// 6. Sync to Supabase if configured
try {
  const envPath = path.resolve('.env');
  if (fs.existsSync(envPath)) {
    const env = {};
    fs.readFileSync(envPath, 'utf8').split('\n').forEach(line => {
      const [k, ...v] = line.split('=');
      if (k && v.length) env[k.trim()] = v.join('=').trim().replace(/^["']|["']$/g, '');
    });
    const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
    const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SERVICE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY;
    if (supabaseUrl && supabaseKey) {
      console.log("📡 Syncing article to Supabase database...");
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { error } = await supabase.from('articles').upsert({
        id: ARTICLE_ID,
        slug: ARTICLE_SLUG,
        title_bn,
        title_en,
        excerpt_bn,
        excerpt_en,
        content_bn,
        content_en: null,
        cover_image_url: null,
        published: true,
        published_at: PUBLISHED_DATE,
        created_at: PUBLISHED_DATE,
        updated_at: PUBLISHED_DATE,
        author_id: author.id,
        category_id: categoryPrimary.id
      }, { onConflict: 'id' });
      if (error) {
        console.warn("Supabase upsert warning:", error.message);
      } else {
        console.log("✅ Successfully upserted article to Supabase!");
      }
    }
  }
} catch (sbErr) {
  console.warn("⚠️ Supabase sync warning (continuing build):", sbErr.message);
}

console.log("\n🎉 Article generation and multi-storage integration complete!");

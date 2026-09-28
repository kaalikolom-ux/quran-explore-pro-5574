import fs from 'fs';
import path from 'path';

const ARTICLE_ID = "9826463c-8df1-4b3b-b3b6-d3ffe50d6c60";
const SLUG = "literal-translation-pitfalls-and-quranic-coherence";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.
const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "আক্ষরিক অনুবাদের বিভ্রান্তি ও কুরআনের অলৌকিক অবৈপরীত্য: একটি মনস্তাত্ত্বিক ও আধ্যাত্মিক পুনর্পাঠ";
const TITLE_EN = "The Pitfalls of Literal Translation and the Quran’s Miraculous Incoherence-Free Structure: A Psychological and Spiritual Re-reading";

const EXCERPT_BN = "সূরা আত-তাওবাহর ৯:৫ আয়াতের প্রচলিত আক্ষরিক অনুবাদ কিভাবে কুরআনের শাশ্বত নীতি (৪:৮২, ২:২৫৬, ১৮:২৯, ৫:৩২)-এর সাথে সাংঘর্ষিক হয়ে ওঠে? আল্লাহর হাত ও চেহারা সংক্রান্ত রূপক ভাষা, জীবনের আগে মৃত্যুর শব্দবিন্যাস এবং কুরআনের অভ্যন্তরীণ কাঠামোর আলোকে একটি মনস্তাত্ত্বিক ও আধ্যাত্মিক পুনর্পাঠ।";
const EXCERPT_EN = "How does the traditional literal translation of Surah At-Tawbah 9:5 conflict with foundational Quranic principles (4:82, 2:256, 18:29, 5:32)? A profound psychological and spiritual inquiry exploring metaphorical language (the Hand and Face of Allah), divine word ordering, and the miraculous internal coherence of the Quran.";

const PUBLISHED_AT = "2026-09-28T19:10:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Subtitle & Quote -->
<div class="my-6">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
    <span>🧭 মনস্তাত্ত্বিক ও আধ্যাত্মিক পুনর্পাঠ</span>
  </div>
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “তারা কি কুরআন নিয়ে গভীর চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে প্রচুর বৈপরীত্য ও অসঙ্গতি পেত।” — সূরা আন-নিসা (৪:৮২)<br/>
    <span class="block mt-2 text-sm text-foreground/80 font-normal">
      পবিত্র কুরআনের এই শাশ্বত মূলনীতি নিশ্চিত করে যে, কুরআনের ভেতর কোনো পরস্পরবিরোধী বক্তব্য থাকা অসম্ভব। অথচ বিচ্ছিন্ন আক্ষরিক অনুবাদের কারণে অনেক সময় এমন অর্থ দাঁড় করানো হয় যা কুরআনের মূল ভাবাদর্শের সাথে সম্পূর্ণ সাংঘর্ষিক হয়ে ওঠে।
    </span>
  </blockquote>
</div>

<!-- Foundation Verse Card: 4:82 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অভ্যন্তরীণ অবৈপরীত্যের শাশ্বত ফিল্টার</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُواْ فِيهِ ٱخْتِلَٰفًا كَثِيرًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    A-fa-lā yatadabbarūna al-qurʾāna wa-law kāna min ʿindi ghayri Allāhi la-wajadū fīhi ikhtilāfan kathīrā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “তারা কি কুরআন নিয়ে গভীর চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে প্রচুর বৈপরীত্য ও অসঙ্গতি পেত।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই আয়াতটি নিশ্চিত করে যে, <strong>কুরআনের অভ্যন্তরীণ কাঠামোর মাঝে কোনো পরস্পরবিরোধী বক্তব্য থাকা অসম্ভব</strong>। কিন্তু সেই তুলনায়, সূরা আত-তাওবাহর ৫ নম্বর (৯:৫) আয়াতের বহুল প্রচলিত আক্ষরিক অনুবাদটি লক্ষ্য করুন:
</p>

<!-- Literal 9:5 Contrast Warning Box -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-destructive/20 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/15 text-destructive border border-destructive/30">
      ⚠️ প্রচলিত আক্ষরিক অনুবাদ — সূরা আত-তাওবাহ (৯:৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আক্ষরিকতার সংকট</span>
  </div>
  <blockquote class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed italic border-l-2 border-destructive/50 pl-4 py-1">
    “অতঃপর যখন নিষিদ্ধ মাসগুলো অতিবাহিত হয়ে যাবে, তখন তোমরা মুশরিকদেরকে যেখানেই পাও হত্যা কর এবং তাদেরকে পাকড়াও কর, তাদেরকে অবরোধ কর এবং তাদের জন্য প্রতিটি ঘাঁটিতে বসে থাক। তবে যদি তারা তাওবা করে এবং সালাত কায়েম করে, আর যাকাত দেয়, তাহলে তাদের পথ ছেড়ে দাও। নিশ্চয় আল্লাহ বড়ই ক্ষমাশীল, পরম দয়ালু।”
  </blockquote>
  <div class="mt-4 pt-3 border-t border-destructive/20 flex flex-col sm:flex-row items-start sm:items-center gap-2 text-xs sm:text-sm text-foreground/80">
    <span class="font-bold text-destructive">সংকট:</span>
    <span>প্রেক্ষাপটহীন এই প্রচলিত আক্ষরিক অনুবাদটি কুরআনের অন্য বহু শাশ্বত ও মৌলিক আয়াতের সাথে সরাসরি শতভাগ সাংঘর্ষিক হয়ে দাঁড়ায় এবং সাধারণ মানুষকে দ্বীন থেকে দূরে সরিয়ে দেয়।</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  মানুষের তৈরি কোনো কাহিনীর আশ্রয় না নিয়ে, শুধুমাত্র কুরআনের নিজস্ব টেক্সট এবং এর গভীর আলঙ্কারিক ও রূপক ভাষার মনস্তাত্ত্বিক পর্যালোচনার মাধ্যমেই প্রমাণিত হয় যে এই প্রচলিত আক্ষরিক অনুবাদটি সম্পূর্ণ ভুল ও বিভ্রান্তিকর।
</p>

<hr class="my-8 border-border/60" />

<!-- Section 1 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">১</span>
  আক্ষরিক অনুবাদের বড় বিপদ: আল্লাহর হাত ও চেহারা সংক্রান্ত বিভ্রান্তি
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের রূপক ও অলঙ্কারিক ভাষাগুলোকে যদি আক্ষরিকভাবে অনুবাদ করা হয়, তবে তা অত্যন্ত বিপদজনক এবং কুফরির সমতুল্য বিকৃতি ঘটায়। উদাহরণস্বরূপ আল্লাহর গুণাবলি সংক্রান্ত এই আয়াতগুলো লক্ষ্য করুন:
</p>

<!-- 2-Column Anthropomorphic Metaphor Cards -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Card 1: Hand of Allah -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2.5 py-1 rounded bg-primary/10 border border-primary/20">আল্লাহর হাত — সূরা আল-ফাতহ (৪৮:১০)</span>
        <span class="font-mono text-muted-foreground">يَدُ اللَّهِ</span>
      </div>
      <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
        إِنَّ ٱلَّذِينَ يُبَايِعُونَكَ إِنَّمَا يُبَايِعُونَ ٱللَّهَ يَدُ ٱللَّهِ فَوْقَ أَيْدِيهِمْ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">
        Inna alladhīna yubāyiʿūnaka innamā yubāyiʿūna Allāha yadullāhi fawqa aydīhim.
      </p>
      <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
        <strong>প্রচলিত আক্ষরিক অনুবাদ:</strong> “...আল্লাহর হাত তাদের হাতের ওপর রয়েছে।”
      </div>
    </div>
    <div class="mt-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-serif text-foreground/90 leading-relaxed">
      <span class="font-bold text-destructive">বিপদ ও বিকৃতি:</span> এই আয়াতের আক্ষরিক অনুবাদ করলে অর্থ দাঁড়াবে যে আল্লাহর মানুষের মতো শারীরিক কোনো অবয়ব বা হাত আছে! যা ইসলামের মূল ভিত্তি ‘তাওহীদ’ (স্রষ্টার কোনো সমকক্ষ বা তুলনা নেই)-এর পরিপন্থী ও চরম বিভ্রান্তিকর। এখানে "হাত" মূলত আল্লাহর সাহায্য, কর্তৃত্ব, ক্ষমতা ও একচ্ছত্র রাজত্বকে নির্দেশ করে।
    </div>
  </div>

  <!-- Card 2: Face of Allah -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2.5 py-1 rounded bg-primary/10 border border-primary/20">আল্লাহর চেহারা — সূরা আল-ক্বাসাস (২৮:৮৮)</span>
        <span class="font-mono text-muted-foreground">وَجْهَهُ</span>
      </div>
      <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
        كُلُّ شَيْءٍ هَالِكٌ إِلَّا وَجْهَهُۥ ۚ لَهُ ٱلْحُكْمُ وَإِلَيْهِ تُرْجَعُونَ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">
        Kullu shayʾin hālikun illā wajhahu, lahu al-ḥukmu wa-ilayhi turjaʿūn.
      </p>
      <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
        <strong>প্রচলিত আক্ষরিক অনুবাদ:</strong> “...তাঁর চেহারা (মুখমণ্ডল) ব্যতীত সবকিছুই ধ্বংসশীল।”
      </div>
    </div>
    <div class="mt-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-serif text-foreground/90 leading-relaxed">
      <span class="font-bold text-destructive">বিপদ ও বিকৃতি:</span> আক্ষরিক অনুবাদ করলে মনে হবে স্রষ্টার কেবল একটি মুখমণ্ডল বা অবয়ব আছে যা টিকে থাকবে এবং তাঁর বাকি অংশ ধ্বংস হয়ে যাবে (নাউযুবিল্লাহ)। অথচ আরবি অলঙ্কার শাস্ত্রে ‘ওয়াজহ’ বা চেহারা বলতে আল্লাহর সমগ্র সত্তা ও তাঁর চিরন্তন অস্তিত্বকে বোঝানো হয়েছে।
    </div>
  </div>
</div>

<!-- Key Insight Callout -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>অনিবার্য সিদ্ধান্ত:</strong> এটি দ্ব্যর্থহীনভাবে প্রমাণিত যে কুরআনের বহু আয়াত সংকীর্ণ আক্ষরিক অনুবাদের বহু ঊর্ধ্বে। ঠিক একইভাবে, ৯:৫ আয়াতের মতো যুদ্ধকালীন বা মনস্তাত্ত্বিক পরিভাষাকে আক্ষরিক অর্থে আটকে রাখলে তা মানুষের মাঝে হিংসা ও ধর্মের বিকৃতি ছড়ায়, যা সত্যের পক্ষে অত্যন্ত মারাত্মক।
  </p>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 2 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">২</span>
  শব্দবিন্যাসের অলৌকিক প্রজ্ঞা: যেখানে সাধারণ লজিক স্তব্ধ হয়
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আল্লাহ যেভাবে কুরআনে বর্ণিত শব্দগুলো উপস্থাপন করেন, সেটার পেছনে রয়েছে সুগভীর চিন্তার অবকাশ। সাধারণ মানুষ মনে করে আগে জীবনের শুরু, তারপর মৃত্যু। কিন্তু আল্লাহ মানুষের জাগতিক লজিককে চ্যালেঞ্জ করে সূরা আল-মুলকের ২ নম্বর আয়াতে মৃত্যুকে জীবনের আগে এনেছেন:
</p>

<!-- Ayah 67:2 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মুলক (৬৭:২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মৃত্যু ও জীবন</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    ٱلَّذِي خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Alladhī khalaqa al-mawta wal-ḥayāta li-yabluwakum ayyukum aḥsanu ʿamalā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন, তোমাদেরকে পরীক্ষা করার জন্য—কে তোমাদের মধ্যে আমলের দিক থেকে উত্তম।”
  </div>
</div>

<!-- Ayah 2:28 Connection Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">কুরআনিক সমর্থন — সূরা আল-বাকারাহ (২:২৮)</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">أَمْوَٰتًا فَأَحْيَٰكُمْ</span>
  </div>
  <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
    كَيْفَ تَكْفُرُونَ بِٱللَّهِ وَكُنتُمْ أَمْوَٰتًا فَأَحْيَٰكُمْ ۖ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ ثُمَّ إِلَيْهِ تُرْجَعُونَ
  </p>
  <p class="text-xs font-mono text-muted-foreground italic mt-1">
    Kayfa takfurūna billāhi wa-kuntum amwātan fa-aḥyākum thumma yumītukum thumma yuḥyīkum thumma ilayhi turjaʿūn.
  </p>
  <p class="text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50 leading-relaxed">
    “তোমরা কীভাবে আল্লাহর সাথে কুফরি করো? অথচ তোমরা ছিলে মৃত (নির্জীব জড়বস্তু), অতঃপর তিনি তোমাদের জীবিত করেছেন; আবার তিনি তোমাদের মৃত্যু দেবেন ও পুনরায় জীবিত করবেন।”
  </p>
</div>

<!-- Philosophical Breakdown -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <h3 class="text-sm font-bold text-primary mb-2 flex items-center gap-2">
      <span>🪨 অস্তিত্বের সূচনা জড় অবস্থা থেকে</span>
    </h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      আমরা এই পৃথিবীতে আসার আগে একটি দীর্ঘ সময় নিথর, প্রাণহীন জড় উপাদান (মাটি) হিসেবে ছিলাম, যা ছিল আমাদের প্রথম ‘মৃত’ অবস্থা। অস্তিত্বের সূচনাই জড়-অস্তিত্ব থেকে।
    </p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <h3 class="text-sm font-bold text-primary mb-2 flex items-center gap-2">
      <span>⏳ সমাপ্তির চেতনা ও মনস্তাত্ত্বিক তাগিদ</span>
    </h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      পরীক্ষার ডেডলাইন বা সমাপ্তির ঘণ্টা (মৃত্যু) মাথায় রাখলে মানুষ যেমন সৎপথে চলে, তেমনি মানুষের অস্তিত্বের শুরুটাও যে নিথর জড় অবস্থা থেকে—এই গভীর দর্শনটি বোঝানোর জন্যই আল্লাহ ‘জীবন’-এর আগে ‘মৃত্যু’ শব্দটিকে উপস্থাপন করেছেন।
    </p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 3 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৩</span>
  বিশ্বাসের স্বাধীনতার মৌলিক অধিকার বনাম প্রচলিত অনুবাদ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে মানুষকে বিশ্বাস ও অবিশ্বাসের পূর্ণ স্বাধীনতা দেওয়া হয়েছে। কিন্তু প্রচলিত ৯:৫ অনুবাদে সেই স্বাধীনতা কেড়ে নিয়ে বলপ্রয়োগের নির্দেশ দেখা যায়, যা নিচের শাশ্বত আয়াতগুলোর সাথে সরাসরি সাংঘর্ষিক:
</p>

<!-- 3-Column Freedom of Faith Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
  <!-- 2:256 -->
  <div class="rounded-2xl border border-border/80 bg-card p-4 shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-2">সূরা আল-বাকারাহ (২:২৫৬)</div>
      <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
        لَا إِكْرَاهَ فِي ٱلدِّينِ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic">Lā ikrāha fī ad-dīn.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-2 border-t border-border/50">
      “দ্বীনের ব্যাপারে কোনো জবরদস্তি বা জোর খাটানো নেই।”
    </p>
  </div>

  <!-- 18:29 -->
  <div class="rounded-2xl border border-border/80 bg-card p-4 shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-2">সূরা আল-কাহাফ (১৮:২৯)</div>
      <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
        فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic">Fa-man shāʾa falyuʾmin wa-man shāʾa falyakfur.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-2 border-t border-border/50">
      “যার ইচ্ছা বিশ্বাস করুক এবং যার ইচ্ছা প্রত্যাখ্যান (কুফরি) করুক।”
    </p>
  </div>

  <!-- 10:99 -->
  <div class="rounded-2xl border border-border/80 bg-card p-4 shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-2">সূরা ইউনুস (১০:৯৯)</div>
      <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
        أَفَأَنتَ تُكْرِهُ ٱلنَّاسَ حَتَّىٰ يَكُونُواْ مُؤْمِنِينَ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic">A-fa-anta tukrihu an-nāsa ḥattā yakūnū muʾminīn.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-2 border-t border-border/50">
      “তবে কি তুমি মানুষের ওপর জবরদস্তি করবে যাতে তারা মুমিন হয়ে যায়?”
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  যেখানে স্রষ্টা মানুষকে চিন্তার ও বিশ্বাসের অবাধ স্বাধীনতা দান করেছেন, সেখানে আক্ষরিক অনুবাদে বলপ্রয়োগ করে বিশ্বাস চাপিয়ে দেওয়ার ধারণা কুরআনের নিজের মৌলিক ফ্রেমওয়ার্ককেই চূর্ণ করে দেয়।
</p>

<hr class="my-8 border-border/60" />

<!-- Section 4 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৪</span>
  নবীর দায়িত্ব ও সীমানার সাথে সাংঘর্ষিকতা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে বারবার সুনির্দিষ্ট করা হয়েছে যে, নবীর দায়িত্ব কেবল সত্যের বার্তা পৌঁছে দেওয়া, মানুষের ওপর দারোগাগিরি করা বা কাউকে জোর করা নয়:
</p>

<!-- 2x2 Prophetic Boundaries Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <!-- 50:45 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="flex items-center justify-between text-xs text-primary font-semibold mb-2">
      <span>সূরা ক্বাফ (৫০:৪৫)</span>
      <span class="font-mono text-muted-foreground">বিনা জবরদস্তি</span>
    </div>
    <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
      وَمَا أَنتَ عَلَيْهِم بِجَبَّارٍ
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “তুমি তাদের উপর কোনো জোর-জবরদস্তিকারী নও।”
    </p>
  </div>

  <!-- 88:21-22 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="flex items-center justify-between text-xs text-primary font-semibold mb-2">
      <span>সূরা আল-গাশিয়াহ (৮৮:২১-২২)</span>
      <span class="font-mono text-muted-foreground">উপদেশদাতা, দারোগা নও</span>
    </div>
    <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
      فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ ۝ لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “সুতরাং তুমি উপদেশ দাও, তুমি তো কেবল একজন উপদেশদাতা। তুমি তাদের ওপর কোনো দারোগা নও।”
    </p>
  </div>

  <!-- 42:48 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="flex items-center justify-between text-xs text-primary font-semibold mb-2">
      <span>সূরা আশ-শূরা (৪২:৪৮)</span>
      <span class="font-mono text-muted-foreground">দায়িত্ব কেবল প্রচার</span>
    </div>
    <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
      فَإِنْ أَعْرَضُواْ فَمَا أَرْسَلْنَٰكَ عَلَيْهِمْ حَفِيظًا ۖ إِنْ عَلَيْكَ إِلَّا ٱلْبَلَٰغُ
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “...তোমার দায়িত্ব তো কেবল (বাণী) পৌঁছে দেওয়া।”
    </p>
  </div>

  <!-- 6:107 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="flex items-center justify-between text-xs text-primary font-semibold mb-2">
      <span>সূরা আল-আনআম (৬:১০৭)</span>
      <span class="font-mono text-muted-foreground">অভিভাবক নও</span>
    </div>
    <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
      وَمَا جَعَلْنَٰكَ عَلَيْهِمْ حَفِيظًا ۖ وَمَا أَنتَ عَلَيْهِم بِوَكِيلٍ
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “...আমি তোমাকে তাদের উপর তত্ত্বাবধায়ক নিযুক্ত করিনি এবং তুমি তাদের ওপর কোন কর্মবিধায়কও নও।”
    </p>
  </div>
</div>

<!-- Conflict Callout -->
<div class="my-6 p-4 rounded-2xl bg-destructive/10 border border-destructive/20">
  <p class="text-sm font-serif text-foreground/90 leading-relaxed">
    <strong class="text-destructive">দ্বান্দ্বিক অসঙ্গতি:</strong> যদি নবীর শাশ্বত ও অলঙ্ঘনীয় দায়িত্ব কেবলই সত্যের বাণী পৌঁছে দেওয়া হয়, তবে প্রচলিত অনুবাদের <em>"যেখানেই পাও হত্যা বা অবরুদ্ধ কর"</em> বাক্যটি নবীর মূল সীমানার স্পষ্ট পরিপন্থী হয়ে দাঁড়ায়।
  </p>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 5 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৫</span>
  জীবন রক্ষা ও মানবিকতার শাশ্বত নীতির সাথে সাংঘর্ষিকতা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে প্রতিটি মানবজীবনের পবিত্রতা এবং অমুসলিমদের সাথে সদাচরণের অলঙ্ঘনীয় বিধান প্রতিষ্ঠিত:
</p>

<!-- 2-Column Life & Justice Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- 5:32 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2 py-0.5 rounded bg-primary/10">সূরা আল-মায়িদাহ (৫:৩২)</span>
        <span class="font-mono text-muted-foreground">সমগ্র মানবজাতি</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        مَن قَتَلَ نَفْسًۢا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي ٱلْأَرْضِ فَكَأَنَّمَا قَتَلَ ٱلنَّاسَ جَمِيعًا
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">
        Man qatala nafsan bi-ghayri nafsin aw fasādin fī al-arḍi fa-ka-annamā qatala an-nāsa jamīʿā.
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “...যে ব্যক্তি কোনো নিরপরাধ মানুষকে হত্যা করল, সে যেন সমগ্র মানবজাতিকেই হত্যা করল।”
    </p>
  </div>

  <!-- 60:8 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2 py-0.5 rounded bg-primary/10">সূরা আল-মুমতাহিনা (৬০:৮)</span>
        <span class="font-mono text-muted-foreground">সদাচরণ ও ইনসাফ</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        لَّا يَنْهَىٰكُمُ ٱللَّهُ عَنِ ٱلَّذِينَ لَمْ يُقَٰتِلُوكُمْ فِي ٱلدِّينِ ... أَن تَبَرُّوهُمْ وَتُقْسِطُوٓاْ إِلَيْهِمْ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">
        Lā yanhākumu Allāhu ʿanilladhīna lam yuqātilūkum fī ad-dīni ... an tabarrūhum wa-tuqsiṭū ilayhim.
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “দ্বীনের ব্যাপারে যারা তোমাদের বিরুদ্ধে যুদ্ধ করেনি... তাদের প্রতি সদাচরণ ও ইনসাফ করতে আল্লাহ তোমাদের নিষেধ করেন না।”
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  যেখানে অমুসলিমদের সাথে সদাচরণ ও ইনসাফের দ্ব্যর্থহীন সাধারণ নির্দেশ রয়েছে, সেখানে "মুশরিকদের যেখানেই পাও হত্যা কর" এমন নির্বিচার আক্ষরিক অনুবাদ কুরআনের পরম ইনসাফের ভিত্তিকেই প্রশ্নবিদ্ধ করে দেয়।
</p>

<hr class="my-8 border-border/60" />

<!-- Section 6: Coherent Translation of 9:5 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৬</span>
  ৯:৫ নম্বর আয়াতের সঠিক ও অবৈপরীত্যহীন ভাবানুবাদ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের অভ্যন্তরীণ রূপক দর্শন, অবৈপরীত্যের শাশ্বত ফিল্টার (৪:৮২), এবং আল্লাহর হাত ও চেহারার মতো শব্দের রূপক গভীরতার ওপর ভিত্তি করে ৯:৫ নম্বর আয়াতের সঠিক ও অবৈপরীত্যহীন ভাবানুবাদটি নিম্নরূপ:
</p>

<!-- Full Reformed Ayah Card: 9:5 -->
<div class="my-6 rounded-2xl border-2 border-primary/40 bg-card p-6 sm:p-7 shadow-md">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
      ✨ অবৈপরীত্যহীন ভাবানুবাদ — সূরা আত-তাওবাহ (৯:৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মনস্তাত্ত্বিক ও আত্মশুদ্ধিমূলক পাঠ</span>
  </div>
  
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    فَإِذَا ٱنسَلَخَ ٱلْأَشْهُرُ ٱلْحُرُمُ فَٱقْتُلُواْ ٱلْمُشْرِكِينَ حَيْثُ وَجَدتُّمُوهُمْ وَخُذُوهُمْ وَٱحْصُرُوهُمْ وَٱقْعُدُواْ لَهُمْ كُلَّ مَرْصَدٍۢ ۚ فَإِن تَابُواْ وَأَقَامُواْ ٱلصَّلَوٰةَ وَءَاتَوُاْ ٱلزَّكَوٰةَ فَخَلُّواْ سَبِيلَهُمْ ۚ إِنَّ ٱللَّهَ غَفُورٌۭ رَّحِيمٌۭ
  </p>
  
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fa-idhā insalakha al-ashhuru al-ḥurumu fa-qtulū al-mushrikīna ḥaythu wajadtumūhum wa-khudhūhum waḥṣurūhum waqʿudū lahum kulla marṣad, fa-in tābū wa-aqāmū aṣ-ṣalāta wa-ātawū az-zakāta fa-khallū sabīlahum, inna Allāha ghafūrun raḥīm.
  </div>

  <div class="mt-5 p-5 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground leading-relaxed font-semibold">
    “যখন অতিবাহিত করো অন্যায় হতে দূরে থাকার নির্দিষ্ট সময়গুলি, তখন বিসর্জন দাও/পরাস্ত করো মুশরেকি কর্ম; যখন যেখানেই উহা থাকে বা পাও তাহা চিহ্নিত করো আর সেগুলি দমন/নিশ্চিহ্ন করো, তোমরা স্থির করো ভুলের/অন্যায়ের ঘাঁটি বা জায়গা; তারপরও অনুশোচনা করো, সালাতে/সংযোগে থেকে পরিশুদ্ধ হও; তোমরা মুক্ত হও সেই কাঙ্ক্ষিত পথ থেকে, নিশ্চয়ই অদৃশ্য ক্ষমাশীল ও দয়াশীলতাই স্রষ্টা।”
  </div>
</div>

<!-- Comparison Summary Table -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs overflow-x-auto">
  <h3 class="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
    <span>⚖️ দুই দৃষ্টিভঙ্গির তুলনামূলক পার্থক্য</span>
  </h3>
  <table class="w-full text-left text-xs sm:text-sm border-collapse">
    <thead>
      <tr class="border-b border-border/70 text-muted-foreground">
        <th class="py-2.5 px-3 font-semibold">বিষয় / মাপকাঠি</th>
        <th class="py-2.5 px-3 font-semibold text-destructive">প্রচলিত আক্ষরিক অনুবাদ</th>
        <th class="py-2.5 px-3 font-semibold text-primary">মনস্তাত্ত্বিক ও কুরআনিক অবৈপরীত্যহীন পাঠ</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/50 font-serif">
      <tr>
        <td class="py-2.5 px-3 font-medium text-foreground">৪:৮২ নীতি</td>
        <td class="py-2.5 px-3 text-destructive/90">কুরআনের অন্য বহু আয়াতের সাথে সংঘাত তৈরি করে</td>
        <td class="py-2.5 px-3 text-foreground/90">কুরআনের সমগ্র অভ্যন্তরীণ কাঠামোর সাথে শতভাগ সঙ্গতিপূর্ণ</td>
      </tr>
      <tr>
        <td class="py-2.5 px-3 font-medium text-foreground">বিশ্বাসের স্বাধীনতা (২:২৫৬)</td>
        <td class="py-2.5 px-3 text-destructive/90">জোরপূর্বক ধর্মান্তরিত করার ভ্রান্ত ধারণা দেয়</td>
        <td class="py-2.5 px-3 text-foreground/90">বিশ্বাসের অবাধ স্বাধীনতা সম্পূর্ণ অটুট থাকে</td>
      </tr>
      <tr>
        <td class="py-2.5 px-3 font-medium text-foreground">নবীর ভূমিকা (৮৮:২১)</td>
        <td class="py-2.5 px-3 text-destructive/90">প্রচারক নবীকে আক্রমণকারী হিসেবে চিত্রিত করে</td>
        <td class="py-2.5 px-3 text-foreground/90">নবী কেবলই সতর্ককারী ও সত্যের প্রদর্শক</td>
      </tr>
      <tr>
        <td class="py-2.5 px-3 font-medium text-foreground">প্রয়োগক্ষেত্র</td>
        <td class="py-2.5 px-3 text-destructive/90">মানুষের রক্তপাত ও হিংসা ছড়ানোর পথ উন্মুক্ত করে</td>
        <td class="py-2.5 px-3 text-foreground/90">অন্তরের শিরক, অন্যায় কর্ম ও মানসিক স্খলন দূরীকরণে প্রযোজ্য</td>
      </tr>
    </tbody>
  </table>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 7: Conclusion -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৭</span>
  উপসংহার
</h2>

<div class="my-6 p-6 rounded-2xl bg-secondary/30 border border-border/80 shadow-xs">
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
    নিবন্ধের শুরুতে উল্লেখিত ৯:৫ আয়াতের প্রচলিত আক্ষরিক অনুবাদটি সম্পূর্ণ ভ্রান্ত, বিপদজনক এবং তা কুরআনের অন্যান্য মৌলিক ও শাশ্বত বাণীর সাথে গভীর সংঘাত তৈরি করে। 
  </p>
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিন্তু যখনই আমরা মানুষের বানানো কাহিনীর ঊর্ধ্বে উঠে <strong>আল্লাহর হাত, চেহারা কিংবা জীবনের আগে মৃত্যু আনার মতো অলৌকিক শব্দ চয়নের প্রজ্ঞাকে অনুধাবন করি</strong> এবং কুরআনের নিজস্ব রূপক ও মনস্তাত্ত্বিক ভাষার গভীরে প্রবেশ করি, তখন সমস্ত বৈপরীত্য দূর হয়ে যায় এবং প্রতিটি আয়াতের সুর এক সুতোয় গেঁথে <em>পরম শান্তি ও আত্মশুদ্ধির মূল বার্তাটি</em> ফুটিয়ে তোলে।
  </p>
</div>`;

const CONTENT_EN = `<!-- Lead Intro Subtitle & Quote -->
<div class="my-6">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
    <span>🧭 A Psychological & Spiritual Re-reading</span>
  </div>
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “Do they not then ponder upon the Qur'an? Had it been from other than Allah, they would surely have found therein much contradiction and discrepancy.” — Surah An-Nisa (4:82)<br/>
    <span class="block mt-2 text-sm text-foreground/80 font-normal">
      This eternal divine axiom confirms that the internal architecture of the Quran is free of self-contradiction. However, isolated literal translations often project interpretations fundamentally at odds with the Quran’s universal ethics.
    </span>
  </blockquote>
</div>

<!-- Foundation Verse Card: 4:82 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah An-Nisa (4:82)
    </span>
    <span class="text-xs text-muted-foreground font-mono">The Universal Filter of Coherence</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُواْ فِيهِ ٱخْتِلَٰفًا كَثِيرًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    A-fa-lā yatadabbarūna al-qurʾāna wa-law kāna min ʿindi ghayri Allāhi la-wajadū fīhi ikhtilāfan kathīrā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “Do they not then reflect upon the Qur'an? Had it been from other than Allah, they would certainly have found within it much inconsistency.”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  This verse establishes beyond doubt that <strong>internal contradiction within the Quran is impossible</strong>. Yet observe the widespread literal translation of Surah At-Tawbah 9:5:
</p>

<!-- Literal 9:5 Warning Card -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-destructive/20 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/15 text-destructive border border-destructive/30">
      ⚠️ Conventional Literal Rendering — Surah At-Tawbah (9:5)
    </span>
    <span class="text-xs text-muted-foreground font-mono">The Pitfall of Literalism</span>
  </div>
  <blockquote class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed italic border-l-2 border-destructive/50 pl-4 py-1">
    “And when the sacred months have passed, then kill the polytheists wherever you find them and capture them and besiege them and sit in wait for them at every place of ambush. But if they should repent, establish prayer, and give zakah, let them go on their way. Indeed, Allah is Forgiving and Merciful.”
  </blockquote>
  <div class="mt-4 pt-3 border-t border-destructive/20 flex flex-col sm:flex-row items-start sm:items-center gap-2 text-xs sm:text-sm text-foreground/80">
    <span class="font-bold text-destructive">Crisis:</span>
    <span>Decontextualized, this conventional literal reading creates a 100% direct clash with foundational Quranic axioms, alienating seekers of truth.</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Without resorting to extratextual human fabrications, purely through the Quran’s self-contained text, allegorical subtlety, and psychological depth, it is evident that this conventional literal rendering is fundamentally defective.
</p>

<hr class="my-8 border-border/60" />

<!-- Section 1 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">1</span>
  The Danger of Literalism: Anthropomorphic Metaphors of the Hand and Face
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  If metaphorical and allegorical expressions in the Quran are read literally, theological distortion inevitably follows. Notice the divine attributes:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Hand of Allah 48:10 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2.5 py-1 rounded bg-primary/10 border border-primary/20">Hand of Allah — Surah Al-Fath (48:10)</span>
        <span class="font-mono text-muted-foreground">يَدُ اللَّهِ</span>
      </div>
      <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
        إِنَّ ٱلَّذِينَ يُبَايِعُونَكَ إِنَّمَا يُبَايِعُونَ ٱللَّهَ يَدُ ٱللَّهِ فَوْقَ أَيْدِيهِمْ
      </p>
      <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
        <strong>Literal reading:</strong> “...The Hand of Allah is over their hands.”
      </div>
    </div>
    <div class="mt-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-serif text-foreground/90 leading-relaxed">
      <span class="font-bold text-destructive">Theological Hazard:</span> A literal reading suggests physical anthropic anatomy for the Creator—violating Tawhid. "Hand" represents divine sovereignty, covenantal support, and supreme dominion.
    </div>
  </div>

  <!-- Face of Allah 28:88 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2.5 py-1 rounded bg-primary/10 border border-primary/20">Face of Allah — Surah Al-Qasas (28:88)</span>
        <span class="font-mono text-muted-foreground">وَجْهَهُ</span>
      </div>
      <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
        كُلُّ شَيْءٍ هَالِكٌ إِلَّا وَجْهَهُۥ ۚ لَهُ ٱلْحُكْمُ وَإِلَيْهِ تُرْجَعُونَ
      </p>
      <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
        <strong>Literal reading:</strong> “...Everything is perishable except His Face.”
      </div>
    </div>
    <div class="mt-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-serif text-foreground/90 leading-relaxed">
      <span class="font-bold text-destructive">Theological Hazard:</span> Literally, this would imply that only a face survives while the rest is destroyed. In classical Arabic rhetoric, <em>Wajh</em> denotes the eternal Essence and indivisible transcendent Being of Allah.
    </div>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 2 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">2</span>
  Miraculous Word Sequencing: Why Death Precedes Life
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Common human logic assumes life starts first, followed by death. But divine wisdom challenges human intuition in Surah Al-Mulk (67:2):
</p>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Mulk (67:2)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Death Before Life</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    ٱلَّذِي خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “[He] who created death and life to test you as to which of you is best in deed.”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Corroborated by Surah Al-Baqarah 2:28 (<em>“...when you were dead [lifeless elements] and He brought you to life...”</em>), human existence originated from inert matter. Placing death first instills urgency, consciousness of the deadline, and remembrance of our humble inorganic origins.
</p>

<hr class="my-8 border-border/60" />

<!-- Section 3 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">3</span>
  Freedom of Conscience vs. The Literal Fallacy
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Quran bestows absolute moral freedom in matters of faith:
</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
  <div class="rounded-2xl border border-border/80 bg-card p-4 shadow-xs">
    <div class="text-xs font-semibold text-primary mb-2">2:256 — No Compulsion</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">
      “There is no compulsion in religion.”
    </p>
  </div>
  <div class="rounded-2xl border border-border/80 bg-card p-4 shadow-xs">
    <div class="text-xs font-semibold text-primary mb-2">18:29 — Free Will</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">
      “So whoever wills - let him believe; and whoever wills - let him disbelieve.”
    </p>
  </div>
  <div class="rounded-2xl border border-border/80 bg-card p-4 shadow-xs">
    <div class="text-xs font-semibold text-primary mb-2">10:99 — Forbidding Coercion</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">
      “Then would you compel the people in order that they become believers?”
    </p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 4 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">4</span>
  The Strict Boundaries of the Prophetic Mission
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Prophet was sent purely as an admonisher and warner, not an enforcer (50:45, 88:21-22, 42:48, 6:107). A literal reading demanding the execution of disbelievers contradicts the Prophet’s divine mandate.
</p>

<hr class="my-8 border-border/60" />

<!-- Section 5 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">5</span>
  Sanctity of Human Life and Universal Justice
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Taking one innocent life is equated to slaying all of humanity (5:32), while kindness and equity toward peaceful non-Muslims is explicitly commanded (60:8).
</p>

<hr class="my-8 border-border/60" />

<!-- Section 6 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">6</span>
  A Coherent and Harmonized Spiritual Translation of 9:5
</h2>

<div class="my-6 rounded-2xl border-2 border-primary/40 bg-card p-6 shadow-md">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
      ✨ Coherent Re-reading — Surah At-Tawbah (9:5)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Psychological & Inner Purifying Exposition</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    فَإِذَا ٱنسَلَخَ ٱلْأَشْهُرُ ٱلْحُرُمُ فَٱقْتُلُواْ ٱلْمُشْرِكِينَ حَيْثُ وَجَدتُّمُوهُمْ وَخُذُوهُمْ وَٱحْصُرُوهُمْ وَٱقْعُدُواْ لَهُمْ كُلَّ مَرْصَدٍۢ ...
  </p>
  <div class="mt-4 p-5 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground leading-relaxed font-semibold">
    “When the designated periods of refraining from transgression have elapsed, overcome and dismantle the idolatrous actions; wherever they manifest or are found, identify and neutralize them; pinpoint the ambushes and roots of corruption; then turn back with remorse, align yourselves through prayer/connection, and be purified—free yourselves towards the desired path; indeed, the Unseen Creator is all-forgiving, supremely merciful.”
  </div>
</div>

<!-- Section 7 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">7</span>
  Conclusion
</h2>

<div class="my-6 p-6 rounded-2xl bg-secondary/30 border border-border/80 shadow-xs">
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    When we elevate beyond literalism and perceive the linguistic subtleties—such as metaphorical divine attributes and deliberate cosmological word order—all apparent inconsistencies dissolve. The entire Quran resonates as a harmonious tapestry calling toward universal peace and inner spiritual purification.
  </p>
</div>`;

async function main() {
  console.log("Starting publication of literal translation pitfalls article...");

  // 1. Update src/lib/staticArticlesData.ts
  console.log("1. Updating src/lib/staticArticlesData.ts...");
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  const newArticleData = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    content_bn: CONTENT_BN,
    content_en: CONTENT_EN,
    cover_image_url: null,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: ["কুরআনিক", "গবেষণা", "আক্ষরিক অনুবাদ", "অবৈপরীত্য", "সূরা তাওবাহ", "৯:৫", "৪:৮২", "তাওহীদ", "স্বাধীনতা", "আলম এম."],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic"
    },
    categories: [
      {
        id: CATEGORY_QURANIC_ID,
        name_bn: "কুরআনিক",
        name_en: "Quranic",
        slug: "quranic"
      },
      {
        id: CATEGORY_RESEARCH_ID,
        name_bn: "গবেষণা",
        name_en: "Research",
        slug: "research"
      }
    ]
  };

  const articleTarget = 'export const STATIC_ARTICLES: StaticArticle[] = [';
  if (!dataContent.includes(SLUG)) {
    dataContent = dataContent.replace(articleTarget, `${articleTarget}\n  ${JSON.stringify(newArticleData, null, 2)},`);
    fs.writeFileSync(dataPath, dataContent, 'utf8');
    console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");
  } else {
    console.log("Article already exists in staticArticlesData.ts.");
  }

  // 2. Update src/lib/staticArticlesMeta.ts
  console.log("2. Updating src/lib/staticArticlesMeta.ts...");
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  const newArticleMeta = {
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
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: ["কুরআনিক", "গবেষণা", "আক্ষরিক অনুবাদ", "অবৈপরীত্য", "সূরা তাওবাহ", "৯:৫", "৪:৮২", "তাওহীদ", "স্বাধীনতা", "আলম এম."],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic"
    },
    categories: [
      {
        id: CATEGORY_QURANIC_ID,
        name_bn: "কুরআনিক",
        name_en: "Quranic",
        slug: "quranic"
      },
      {
        id: CATEGORY_RESEARCH_ID,
        name_bn: "গবেষণা",
        name_en: "Research",
        slug: "research"
      }
    ]
  };

  const metaTarget = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
  if (!metaContent.includes(SLUG)) {
    metaContent = metaContent.replace(metaTarget, `${metaTarget}\n  ${JSON.stringify(newArticleMeta, null, 2)},`);
    fs.writeFileSync(metaPath, metaContent, 'utf8');
    console.log("✅ Added to src/lib/staticArticlesMeta.ts successfully.");
  } else {
    console.log("Article already exists in staticArticlesMeta.ts.");
  }

  // 3. Update src/lib/allArticlesNav.ts
  console.log("3. Updating src/lib/allArticlesNav.ts...");
  const navPath = path.resolve('src/lib/allArticlesNav.ts');
  let navContent = fs.readFileSync(navPath, 'utf8');
  if (!navContent.includes(SLUG)) {
    const navItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN
    };
    const navTarget = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [';
    navContent = navContent.replace(navTarget, `${navTarget}\n  ${JSON.stringify(navItem, null, 2)},`);
    fs.writeFileSync(navPath, navContent, 'utf8');
    console.log("✅ Added to src/lib/allArticlesNav.ts successfully.");
  } else {
    console.log("Article already in allArticlesNav.ts.");
  }

  // 4. Create SQL migration file
  console.log("4. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20260928191000_insert_literal_translation_pitfalls_article.sql');
  const sql = `-- Migration: Insert Rich Text Article: literal-translation-pitfalls-and-quranic-coherence
INSERT INTO articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  tags
) VALUES (
  '${ARTICLE_ID}',
  '${SLUG}',
  ${JSON.stringify(TITLE_BN)},
  ${JSON.stringify(TITLE_EN)},
  ${JSON.stringify(EXCERPT_BN)},
  ${JSON.stringify(EXCERPT_EN)},
  ${JSON.stringify(CONTENT_BN)},
  ${JSON.stringify(CONTENT_EN)},
  true,
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY['কুরআনিক', 'গবেষণা', 'আক্ষরিক অনুবাদ', 'অবৈপরীত্য', 'সূরা তাওবাহ', '৯:৫', '৪:৮২', 'তাওহীদ', 'স্বাধীনতা', 'আলম এম.']
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  updated_at = NOW();
`;

  fs.writeFileSync(migrationPath, sql, 'utf8');
  console.log("✅ Generated migration file: " + migrationPath);
  console.log("🎉 Complete! Article " + SLUG + " successfully registered.");
}

main().catch(console.error);

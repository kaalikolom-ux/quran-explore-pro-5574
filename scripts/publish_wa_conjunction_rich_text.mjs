import fs from 'fs';
import path from 'path';

const ARTICLE_ID = "7f1e9482-1c4b-4b36-9b12-9c37de8a9042";
const SLUG = "does-wa-mean-two-distinct-entities";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.
const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "‘ওয়া’ মানেই কি দুটি স্বতন্ত্র সত্তা? — কুরআনের ভাষায় وَ (ওয়া)-এর অর্থ ও “আল্লাহ ও তাঁর রাসূল”, “আল্লাহ ও তাঁর মালাইকা” প্রসঙ্গ";
const TITLE_EN = "Does 'Wa' Imply Two Independent Entities? — Semantic Conjunction vs Ontological Independence in the Quranic Discourse";

const EXCERPT_BN = "আরবি অব্যয় وَ (ওয়া) কেবল দুটি পদকে সংযুক্ত করে, তাদের সত্তাগত স্বাধীনতা বা দ্বৈত কর্তৃত্ব প্রমাণ করে না। ৪:৫৯, ৬৪:১২, ৩৩:৫৬ এবং ৩৩:৪৩ আয়াতের আলোকে “আল্লাহ ও তাঁর রাসূল” এবং “আল্লাহ ও তাঁর মালাইকা” বাক্যাংশের এক গভীর ভাষাতাত্ত্বিক ও তাত্ত্বিক ব্যবচ্ছেদ।";
const EXCERPT_EN = "The Arabic conjunction 'wa' connects syntactic elements without inherently declaring ontological independence or parallel authority. An analytical inquiry into 'Allah and His Messenger' and 'Allah and His Malaikah' across Surahs 4:59, 64:12, 33:56, and 33:43.";

const CONTENT_BN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের অনুবাদে ছোট একটি শব্দ অনেক সময় বড় একটি ধর্মতাত্ত্বিক ধারণা তৈরি করে। আরবি وَ (ওয়া) তার একটি গুরুত্বপূর্ণ উদাহরণ। সাধারণত وَ-এর অনুবাদ করা হয় ‘এবং’। এটি স্বাভাবিক। কিন্তু সমস্যা তখনই শুরু হয়, যখন বাংলা ‘এবং’-এর ওপর এমন একটি দার্শনিক অর্থ আরোপ করা হয়, যা আরবি وَ নিজে প্রকাশ করে না। দুটি শব্দের মাঝে وَ থাকলেই কি তারা দুটি স্বাধীন সত্তা? দুটি noun পাশাপাশি এলেই কি তারা দুটি স্বতন্ত্র উৎস? একই ক্রিয়ার অধীন দুটি শব্দ থাকলেই কি তাদের agency আলাদা? কুরআনের ভাষাকে কুরআনের ভেতরেই পরীক্ষা করলে বিষয়টি আরও সূক্ষ্ম ও অর্থবহ হয়ে ওঠে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআনিক অনুবাদ ও অনুধাবনে সবচেয়ে বড় বিভ্রান্তি ঘটে যখন একটি ভাষার ব্যাকরণিক সংযোগকে (Conjunction) অন্য ভাষার ধর্মতাত্ত্বিক বিভাজনে (Ontological Independence) রূপান্তরিত করা হয়। এই গবেষণায় আমরা ৪:৫৯, ৬৪:১২, ৩৩:৫৬ ও ৩৩:৪৩ আয়াতের আলোকে দেখব কীভাবে আরবি وَ (ওয়া) কাজ করে এবং “আল্লাহ ও তাঁর রাসূল” কিংবা “আল্লাহ ও তাঁর মালাইকা” বাক্যাংশগুলোকে কুরআনের সামগ্রিক ব্যবহারের আলোকে বোঝা উচিত।
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>পদ্ধতিগত মূলনীতি (৪:৮২ ফিল্টার):</strong> প্রথমে শব্দটি কী বলছে → তারপর বাক্যটির ব্যাকরণিক গঠন (Syntax) কী বলছে → তারপর কুরআনের অন্যান্য সংশ্লিষ্ট আয়াত কী বলছে → সবশেষে সত্তাতত্ত্ব (Ontology) নির্ধারণ। অনুবাদের ওপর ব্যক্তিগত দর্শন চাপিয়ে দিয়ে বিপরীতমুখী যাত্রা করা যাবে না।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১.</span> وَ (ওয়া)-এর প্রাথমিক কাজ: সংযোগ (Conjunction)
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আরবি ব্যাকরণে وَ (ওয়া) একটি বহুল ব্যবহৃত conjunction বা <strong>حرف عطف (হারফু ‘আতফ)</strong>। এর মূল কাজ শব্দ, বাক্যাংশ বা বাক্যকে পরস্পরের সঙ্গে যুক্ত করা।
</p>

<!-- Syntax Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">ব্যাকরণিক উদাহরণ</span>
    <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold">হারফু ‘আতফ</span>
  </div>
  <div class="text-center py-2">
    <span class="font-arabic text-2xl sm:text-3xl text-primary" dir="rtl">اللَّهُ وَرَسُولُهُ</span>
    <p class="text-sm font-sans text-muted-foreground mt-1"><em>Allāhu wa-rasūluhu</em></p>
  </div>
  <p class="text-sm font-serif text-foreground/85 mt-3 leading-relaxed border-t border-border/40 pt-3">
    এখানে وَ দুটি উপাদানকে ব্যাকরণগতভাবে যুক্ত করছে। কিন্তু লক্ষণীয় বিষয় হলো, <strong>وَ নিজে বলে না:</strong> “এরা সম্পূর্ণ স্বাধীন দুটি authority বা সমান্তরাল সার্বভৌম সত্তা।” আবার এটাও বলে না: “এরা একক সত্তা।” অর্থাৎ <em>وَ সংযোগ তৈরি করে; সত্তাগত স্বাধীনতা (Ontology) নিজে নির্ধারণ করে না।</em> এটি বোঝার ক্ষেত্রে সবচেয়ে গুরুত্বপূর্ণ ভিত্তি।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">২.</span> “আল্লাহ ও তাঁর রাসূল” বললেই কি দুটি স্বাধীন কর্তৃত্ব? (৪:৫৯ বনাম ৬৪:১২)
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে আনুগত্য প্রসঙ্গে সূরা আন-নিসা (৪:৫৯)-এ বলা হয়েছে:
</p>

<!-- Ayah Card 4:59 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৫৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আনুগত্য ও রেফারেন্স</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَأَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ ۖ فَإِن تَنَازَعْتُمْ فِي شَيْءٍ فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “আল্লাহর আনুগত্য করো এবং রাসূলের আনুগত্য করো এবং তোমাদের মধ্যকার দায়িত্বশীলদের। অতঃপর কোনো বিষয়ে তোমাদের মধ্যে মতভেদ ঘটলে তা আল্লাহ ও রাসূলের দিকে ফিরিয়ে দাও...”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে দুবার <strong>أَطِيعُوا (aṭīʿū)</strong> এসেছে: প্রথমে <em>أَطِيعُوا اللَّهَ</em>, তারপর <em>وَأَطِيعُوا الرَّسُولَ</em>। <em>Quranic Arabic Corpus</em>-এ দ্বিতীয় পদটিকে conjunction وَ + Form IV imperative verb أَطِيعُوا হিসেবে চিহ্নিত করা হয়েছে। প্রচলিত পাঠ থেকে অনেকেই মনে করেন আল্লাহর একটি স্বতন্ত্র authority আছে এবং রাসূলেরও আল্লাহর বাইরে আরেকটি সমান্তরাল ও স্বাধীন বিধানিক কর্তৃত্ব আছে। কিন্তু এই আয়াতের ঠিক পরের অংশ এবং কুরআনের অন্যান্য আয়াত সেই ধারণাকে গভীরভাবে পরীক্ষা করে:
</p>

<!-- 2-Column Comparison: 4:59 vs 64:12 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Card A: 4:59 Dispute Resolution -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
    <div class="flex items-center justify-between mb-3 text-primary font-bold text-sm">
      <span>৪:৫৯ — বিরোধের মীমাংসা</span>
      <span class="text-xs font-mono text-muted-foreground">فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      “কোনো বিষয়ে মতভেদ হলে তা <strong>আল্লাহ ও রাসূলের দিকে</strong> ফিরিয়ে দাও।” প্রশ্ন হলো: রাসূল কি আল্লাহর কিতাবের বাইরে আরেকটি স্বতন্ত্র বিধানের উৎস হিসেবে উপস্থিত, নাকি আল্লাহর প্রেরিত বার্তা কার্যকর করার বিশ্বস্ত বাহক হিসেবে? এই প্রশ্নের উত্তর শুধু وَ দিয়ে দেওয়া যায় না; এর জন্য কুরআনের অন্যান্য আয়াতের সংজ্ঞা দেখতে হয়।
    </p>
  </div>

  <!-- Card B: 64:12 Role of Rasul -->
  <div class="rounded-2xl border border-primary/20 bg-primary/5 p-5 shadow-xs">
    <div class="flex items-center justify-between mb-3 text-primary font-bold text-sm">
      <span>৬৪:১২ — রাসূলের স্পষ্ট দায়িত্ব</span>
      <span class="text-xs font-mono text-muted-foreground">الْبَلَاغُ الْمُبِينُ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      কুরআন স্পষ্ট করে দেয়: <em>“আল্লাহর আনুগত্য করো এবং রাসূলের আনুগত্য করো। অতঃপর যদি তোমরা মুখ ফিরিয়ে নাও, তবে আমাদের রাসূলের ওপর কেবল সুস্পষ্টভাবে পৌঁছে দেওয়ার দায়িত্ব (فَإِنَّمَا عَلَىٰ رَسُولِنَا الْبَلَاغُ الْمُبِينُ)।”</em> রাসূলের ভূমিকা একটি <strong>Message-bearing Function</strong>। তাই রাসূলের আনুগত্য মূলত আল্লাহর নাযিলকৃত বার্তারই বাস্তব আনুগত্য।
    </p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৩.</span> وَ কখনো পৃথক অস্তিত্ব যুক্ত করে, কখনো কার্যগত ধারাবাহিকতা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আমরা বলছি না যে وَ কখনো পৃথক দুটি সত্তাকে যুক্ত করে না। অবশ্যই করে। কিন্তু মূল বক্তব্য হলো: <strong>শুধু وَ উপস্থিত থাকার কারণে তাদের ontological independence বা স্বয়ংসম্পূর্ণ দ্বৈত উৎস প্রমাণিত হয় না।</strong>
</p>

<!-- Comparison Table: Different Usages of Wa -->
<div class="my-6 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs">
  <table class="w-full text-left text-xs sm:text-sm">
    <thead class="bg-secondary/50 text-foreground font-semibold border-b border-border/60">
      <tr>
        <th class="py-3 px-4">কুরআনিক অভিব্যক্তি</th>
        <th class="py-3 px-4">অর্থ</th>
        <th class="py-3 px-4">وَ-এর সংযোগের ধরন</th>
        <th class="py-3 px-4">তাত্ত্বিক তাৎপর্য</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/40 font-serif">
      <tr class="hover:bg-primary/5 transition-colors">
        <td class="py-3 px-4 font-arabic text-base sm:text-lg text-primary">السَّمَاوَاتِ وَالْأَرْضِ</td>
        <td class="py-3 px-4">আসমানসমূহ ও পৃথিবী</td>
        <td class="py-3 px-4 font-sans font-medium text-emerald-600 dark:text-emerald-400">পৃথক অস্তিত্ব (Distinct Referents)</td>
        <td class="py-3 px-4 text-foreground/80">মহাজাগতিক দুটি ভিন্ন সত্তার মিলন।</td>
      </tr>
      <tr class="hover:bg-primary/5 transition-colors">
        <td class="py-3 px-4 font-arabic text-base sm:text-lg text-primary">اللَّهُ وَرَسُولُهُ</td>
        <td class="py-3 px-4">আল্লাহ ও তাঁর রাসূল</td>
        <td class="py-3 px-4 font-sans font-medium text-blue-600 dark:text-blue-400">উৎস ও বার্তাবাহক (Source & Messenger)</td>
        <td class="py-3 px-4 text-foreground/80">আল্লাহ বিধানদাতা এবং রাসূল সেই বাণীর বার্তাবাহক (বালাগ)।</td>
      </tr>
      <tr class="hover:bg-primary/5 transition-colors">
        <td class="py-3 px-4 font-arabic text-base sm:text-lg text-primary">اللَّهَ وَمَلَائِكَتَهُ</td>
        <td class="py-3 px-4">আল্লাহ ও তাঁর মালাইকা</td>
        <td class="py-3 px-4 font-sans font-medium text-purple-600 dark:text-purple-400">সার্বভৌম সত্তা ও কার্যকর ব্যবস্থা (Authority & Operational Agency)</td>
        <td class="py-3 px-4 text-foreground/80">আল্লাহর নির্দেশাধীন কার্যকরী মহাজাগতিক ও ঐশী শক্তি।</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৪.</span> “আল্লাহ ও তাঁর মালাইকা” প্রসঙ্গ: ৩৩:৫৬ ও ৩৩:৪৩ এর বিশ্লেষণ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  সূরা আল-আহযাব (৩৩:৫৬)-এ বলা হয়েছে:
</p>

<!-- Ayah Card 33:56 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আহযাব (৩৩:৫৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সালাত ও মালাইকা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “নিশ্চয়ই আল্লাহ এবং তাঁর মালাইকা নবীর ওপর সালাত করেন; হে মুমিনগণ, তোমরাও তাঁর ওপর সালাত করো এবং পূর্ণ আত্মসমর্পণে অনুগত হও।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  ৩৩:৫৬ আয়াতে <strong>وَمَلَائِكَتَهُ</strong> গঠিত হয়েছে: <em>وَ (conjunction) + مَلَائِكَة (noun) + هُ (pronoun)</em> দিয়ে। এখানে লক্ষ্য করার বিষয় হলো:
</p>

<!-- 3 Bullet Observation Cards -->
<ul class="space-y-3.5 my-6 list-none p-0">
  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">১</div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">একই বহুবচন ক্রিয়ার অধীনে সংযোগ:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        এখানে আল্লাহ এবং মালাইকা একই ক্রিয়ার (Verb) সঙ্গে যুক্ত: <strong>يُصَلُّونَ (yuṣallūna)</strong>। এখন যদি কেউ বলে—আল্লাহ এক ধরনের স্বাধীন ক্ষমতাবলে সালাত করেন আর মালাইকা আরেক ধরনের সম্পূর্ণ স্বাধীন সত্তা হিসেবে সালাত করে—তবে সেই পার্থক্য কি وَ থেকে এসেছে? উত্তর: না, শুধু وَ তা বলে না।
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">২</div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">৩৩:৪৩ আয়াতে কর্মের লক্ষ্য অভিন্ন ও একক:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        ৩৩:৪৩ আয়াতে কুরআন বলে: <em>هُوَ الَّذِي يُصَلِّي عَلَيْكُمْ وَمَلَائِكَتُهُ لِيُخْرِجَكُم مِّنَ الظُّلُمَاتِ إِلَى النُّورِ</em> (তিনিই যিনি তোমাদের ওপর সালাত করেন এবং তাঁর মালাইকা; যাতে <strong>তিনি</strong> তোমাদের অন্ধকার থেকে আলোতে বের করে আনেন)। লক্ষ্য করুন, শেষে <em>لِيُخْرِجَكُمْ</em> এসেছে একবচন পুংলিঙ্গ ক্রিয়ারূপে (যাতে <strong>তিনি</strong> বের করে আনেন), বহুবচনে নয়! অর্থাৎ পুরো প্রক্রিয়াটির চূড়ান্ত চালিকাশক্তি একক আল্লাহ।
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">৩</div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">কার্যকরী ঐশী ব্যবস্থা বনাম বিচ্ছিন্ন শক্তি:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        মালাইকা কি আল্লাহর বাইরে কোনো বিচ্ছিন্ন agency, নাকি আল্লাহর মহাজাগতিক কর্তৃত্ব বাস্তবায়নের সুনির্দিষ্ট কার্যকরী ব্যবস্থা (Designation of Functional Execution)? শুধু وَ দেখে মালাইকাকে আল্লাহর সমান্তরাল বা বিচ্ছিন্ন স্বাধীন সত্তা ঘোষণা করা যায় না।
      </p>
    </div>
  </li>
</ul>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৫.</span> শব্দমূলের তুলনামূলক পাঠ: م ل ك (মীম-লাম-কাফ) রুট
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে <strong>مَلَائِكَة (malāʾikah)</strong> শব্দটি এসেছে <strong>م ل ك (m-l-k)</strong> শব্দমূল থেকে। একই শব্দমূলের অন্যান্য রূপগুলো লক্ষ্য করলে কুরআনিক অর্থক্ষেত্র (Semantic Field) পরিষ্কার হয়ে ওঠে:
</p>

<!-- Root Derivatives Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَلِك (Malik)</div>
    <h4 class="font-bold text-sm text-foreground">কর্তৃত্বশীল / অধিপতি</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">যিনি শাসন ও নির্দেশ দেওয়ার অধিকার রাখেন।</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَالِك (Mālik)</div>
    <h4 class="font-bold text-sm text-foreground">পরম মালিক / অধিকারী</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">যেমন সূরা ৩:২৬: <em>قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ</em> (হে আল্লাহ, কর্তৃত্বের অধিকারী)।</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مُلْك (Mulk)</div>
    <h4 class="font-bold text-sm text-foreground">সার্বভৌমত্ব / রাজত্ব / অধিকার</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">কুরআনে কর্তৃত্ব ও শাসনের কেন্দ্রীয় পারিভাষিক রূপ।</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَلَك (Malak)</div>
    <h4 class="font-bold text-sm text-foreground">মালাক (একবচন)</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">কর্তৃত্ব বাস্তবায়নে নিয়োজিত শক্তি বা দূত।</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs sm:col-span-2">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَلَائِكَة (Malāʾikah)</div>
    <h4 class="font-bold text-sm text-foreground">মালাইকা (বহুবচন)</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">আল্লাহর সার্বভৌম কর্তৃত্ব (Mulk)-এর কার্যকরী প্রকাশ ও ঐশী নির্দেশ বাস্তবায়নের মহাজাগতিক ও আধ্যাত্মিক ব্যবস্থা।</p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৬.</span> ‘ওয়া’-কে অতিরিক্ত অর্থ দেওয়ার মনস্তাত্ত্বিক ঝুঁকি (Chain of Assumptions)
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  একটি ক্ষুদ্র conjunction-এর ওপর যখন অনুবাদক বা ব্যাখ্যাকার অতিরিক্ত অর্থ চাপিয়ে দেন, তখন কীভাবে ধাপে ধাপে একটি কাল্পনিক ধর্মতাত্ত্বিক কাঠামো তৈরি হয়, তা নিচের চিত্রটির মতো:
</p>

<!-- Chain of Assumption Boxes -->
<div class="my-6 space-y-3">
  <div class="flex items-center gap-3 p-3.5 rounded-xl bg-card border border-border/70 text-xs sm:text-sm font-serif">
    <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">১</span>
    <span>মূল পাঠ: <strong>اللَّهُ وَمَلَائِكَتَهُ</strong> (আল্লাহ এবং তাঁর মালাইকা)।</span>
  </div>
  <div class="flex items-center gap-3 p-3.5 rounded-xl bg-card border border-border/70 text-xs sm:text-sm font-serif">
    <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs">২</span>
    <span>ধাপ ১: অনুবাদক ‘ওয়া’ দেখে সিদ্ধান্ত নেন—আল্লাহ + একটি সম্পূর্ণ পৃথক সত্তা জাতি।</span>
  </div>
  <div class="flex items-center gap-3 p-3.5 rounded-xl bg-card border border-border/70 text-xs sm:text-sm font-serif">
    <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold text-xs">৩</span>
    <span>ধাপ ২: তারপর মনে করা হয়—তাহলে তাদের স্বতন্ত্র ইচ্ছা ও স্বাধীন agency আছে।</span>
  </div>
  <div class="flex items-center gap-3 p-3.5 rounded-xl bg-card border border-border/70 text-xs sm:text-sm font-serif">
    <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold text-xs">৪</span>
    <span>ধাপ ৩: এরপর সিদ্ধান্ত টানা হয়—তারা আল্লাহর কাজের সাহায্যকারী বা মধ্যস্থতাকারী।</span>
  </div>
</div>

<p class="text-sm font-serif text-destructive dark:text-red-400 mt-2">
  ⚠️ কিন্তু মূল আরবিতে وَ কেবলমাত্র একটি সংযোগ তৈরি করেছিল। বাকি ধারণাগুলো এসেছে অনুবাদক বা লোকায়ত সাংস্কৃতিক বিশ্বাস থেকে।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৭.</span> অনুবাদ ও গবেষণার ক্ষেত্রে আমাদের অবস্থান
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআনের অনুবাদক ও গবেষকদের জন্য সবচেয়ে ভারসাম্যপূর্ণ ও নির্ভুল অবস্থান হলো:
</p>

<!-- Ordered Takeaways -->
<ol class="space-y-3.5 my-6 list-decimal pl-6 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
  <li><strong>وَ (ওয়া) একটি সংযোগসূচক অব্যয়:</strong> এটি শব্দ বা বাক্যকে যুক্ত করে; এর উপস্থিতি নিজে থেকে কোনো স্বতন্ত্র সত্তা, সমমর্যাদার কর্তৃত্ব বা স্বাধীন এজেন্সি প্রমাণ করে না।</li>
  <li><strong>কুরআনিক প্রাসঙ্গিকতার প্রাধান্য:</strong> “আল্লাহ ও তাঁর রাসূল” বললে রাসূলের ‘বালাগ’ (বার্তা পৌঁছে দেওয়ার কাজ)-কে ৪:৫৯ এবং ৬৪:১২-এর সাথে মিলিয়ে বুঝতে হবে। বার্তাবাহকের কথা মানা মানে বার্তার মূল প্রেরক আল্লাহরই নির্দেশ মানা।</li>
  <li><strong>মালাইকা কোনো বিচ্ছিন্ন দেবদূতের জাতি নয়:</strong> মালাইকা হলো আল্লাহর কর্তৃত্ব (Mulk)-এর কার্যকরী ব্যবস্থা। ৩৩:৫৬ ও ৩৩:৪৩ এর সালাত সেই সামগ্রিক ঐশী প্রক্রিয়ার অংশ।</li>
  <li><strong>কুরআনিক পরিভাষা অক্ষুণ্ণ রাখা:</strong> ‘মালাইকা’-কে সনাতন লোকগাথার ‘ফেরেশতা’ বা গ্রিক মাইথোলজির ‘Angels’ দ্বারা প্রতিস্থাপন করলে গবেষণার মূল দুয়ার বন্ধ হয়ে যায়। মূল শব্দ ও রুটকে তার নিজস্ব টেক্সটে পরীক্ষা করা উচিত।</li>
</ol>

<!-- Closing Reflection Quote -->
<div class="my-8 p-5 sm:p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center font-serif text-base sm:text-lg text-foreground/95 shadow-xs">
  “কুরআনের অর্থ কোনো অনুবাদকের নিজস্ব ভাষার একটি সরল conjunction-এর ওপর দাঁড়িয়ে থাকে না; বরং কুরআনের অখণ্ড ভাষাব্যবস্থা ও শব্দমূলের নিখুঁত ঐক্যের মধ্যেই তাঁর প্রকৃত আলো উদ্ভাসিত হয়।”
</div>
`;

const CONTENT_EN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “In translation, a tiny functional particle can unwittingly construct an immense theological framework. The Arabic particle وَ (wa) is a prime example. Typically translated as 'and', it functions as a grammatical conjunction. But theological distortions arise when metaphysical independence is arbitrarily superimposed upon a simple conjunction. Does the presence of 'wa' between two nouns automatically imply two independent ontological authorities? When two subjects share a single predicate, do they possess separate agencies? Analyzing the Quran through its own internal consistency unveils a far more nuanced reality.”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  One of the most consequential missteps in Quranic studies is transmuting a syntactic conjunction into an ontological cleavage. In this treatise, we examine Surahs 4:59, 64:12, 33:56, and 33:43 to dissect the mechanics of 'wa' (وَ) and reassess foundational phrases such as 'Allah and His Messenger' and 'Allah and His Malaikah'.
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>Methodological Principle (4:82 Consistency Filter):</strong> What does the word denote? → What does the sentence syntax mandate? → How do cross-referenced verses elucidate the relationship? → Only then do we deduce ontology. Never reverse this sequence by reading human theology into grammar.
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">1.</span> Primary Function of 'Wa': Grammatical Conjunction (حرف عطف)
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  In Classical Arabic grammar, 'wa' (وَ) serves primarily as a coordinating conjunction (<em>harf 'atf</em>), linking words, clauses, or sentences.
</p>

<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">Grammatical Archetype</span>
    <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold">Harf 'Atf</span>
  </div>
  <div class="text-center py-2">
    <span class="font-arabic text-2xl sm:text-3xl text-primary" dir="rtl">اللَّهُ وَرَسُولُهُ</span>
    <p class="text-sm font-sans text-muted-foreground mt-1"><em>Allāhu wa-rasūluhu</em></p>
  </div>
  <p class="text-sm font-serif text-foreground/85 mt-3 leading-relaxed border-t border-border/40 pt-3">
    Here, 'wa' connects two syntactic tokens. Crucially, <strong>'wa' by itself does not declare:</strong> “These are two sovereign, independent authorities.” Nor does it assert: “These are identical beings.” <em>'Wa' establishes syntactic connection; it does not determine ontological independence.</em>
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">2.</span> Does “Allah and His Messenger” Mandate Dual Sovereign Authorities?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Surah An-Nisa (4:59) commands obedience using repetitive verbal forms:
</p>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah An-Nisa (4:59)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Obedience & Dispute Resolution</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَأَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ ۖ فَإِن تَنَازَعْتُمْ فِي شَيْءٍ فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “Obey Allah and obey the Messenger and those in authority among you. And if you disagree over anything, refer it to Allah and the Messenger...”
  </div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
    <div class="flex items-center justify-between mb-3 text-primary font-bold text-sm">
      <span>4:59 — Referral Criterion</span>
      <span class="text-xs font-mono text-muted-foreground">فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      Disputes are to be referred to “Allah and the Messenger.” Does the Messenger operate as a distinct, independent lawgiver, or as the designated deliverer of divine revelation? The answer cannot be settled by looking solely at 'wa = and'.
    </p>
  </div>

  <div class="rounded-2xl border border-primary/20 bg-primary/5 p-5 shadow-xs">
    <div class="flex items-center justify-between mb-3 text-primary font-bold text-sm">
      <span>64:12 — Definitive Function</span>
      <span class="text-xs font-mono text-muted-foreground">الْبَلَاغُ الْمُبِينُ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      Surah At-Taghabun (64:12) defines the boundaries: <em>“Obey Allah and obey the Messenger; but if you turn away—then upon Our Messenger is only clear notification (al-balāgh al-mubīn).”</em> The Messenger’s authority is strictly a <strong>message-bearing function</strong>. Obeying the Messenger is practically adhering to the delivered divine message.
    </p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">3.</span> Semantic Nuances of 'Wa' in Cross-Referenced Contexts
</h2>

<div class="my-6 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs">
  <table class="w-full text-left text-xs sm:text-sm">
    <thead class="bg-secondary/50 text-foreground font-semibold border-b border-border/60">
      <tr>
        <th class="py-3 px-4">Expression</th>
        <th class="py-3 px-4">Translation</th>
        <th class="py-3 px-4">Conjunction Mode</th>
        <th class="py-3 px-4">Theological Value</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/40 font-serif">
      <tr class="hover:bg-primary/5 transition-colors">
        <td class="py-3 px-4 font-arabic text-base sm:text-lg text-primary">السَّمَاوَاتِ وَالْأَرْضِ</td>
        <td class="py-3 px-4">The heavens and the earth</td>
        <td class="py-3 px-4 font-sans font-medium text-emerald-600 dark:text-emerald-400">Distinct Entities</td>
        <td class="py-3 px-4 text-foreground/80">Physical separation of distinct cosmic creations.</td>
      </tr>
      <tr class="hover:bg-primary/5 transition-colors">
        <td class="py-3 px-4 font-arabic text-base sm:text-lg text-primary">اللَّهُ وَرَسُولُهُ</td>
        <td class="py-3 px-4">Allah and His Messenger</td>
        <td class="py-3 px-4 font-sans font-medium text-blue-600 dark:text-blue-400">Source & Conveyer</td>
        <td class="py-3 px-4 text-foreground/80">Allah decrees legislation; the Messenger faithfully conveys it.</td>
      </tr>
      <tr class="hover:bg-primary/5 transition-colors">
        <td class="py-3 px-4 font-arabic text-base sm:text-lg text-primary">اللَّهَ وَمَلَائِكَتَهُ</td>
        <td class="py-3 px-4">Allah and His Malaikah</td>
        <td class="py-3 px-4 font-sans font-medium text-purple-600 dark:text-purple-400">Sovereign & Operational Forces</td>
        <td class="py-3 px-4 text-foreground/80">Divine command operating through His subservient cosmic mechanisms.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">4.</span> “Allah and His Malaikah”: Surahs 33:56 and 33:43
</h2>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Ahzab (33:56)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Salat & Malaikah</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “Indeed, Allah and His Malaikah perform salat upon the Prophet. O you who have believed, perform salat upon him and submit in full devotion.”
  </div>
</div>

<ul class="space-y-3.5 my-6 list-none p-0">
  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">1</div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">Shared Verbal Frame:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        Both Allah and the Malaikah are conjoined under the plural verb <strong>يُصَلُّونَ (yuṣallūna)</strong>. Grammatically, 'wa' unites them in a common action rather than segregating them into conflicting autonomous intentions.
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">2</div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">Singular Divine Objective in 33:43:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        In 33:43: <em>“It is He who confers salat upon you, and His Malaikah, that <strong>He may bring you out</strong> from darknesses into the light (li-yukhrijakum).”</em> The teleological verb <em>li-yukhrijakum</em> is grammatically singular masculine ('He'), confirming that the overarching executive agency remains exclusively Allah's.
      </p>
    </div>
  </li>
</ul>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">5.</span> Root Dynamics: M-L-K (م ل ك) Semantic Field
</h2>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَلِك (Malik)</div>
    <h4 class="font-bold text-sm text-foreground">Sovereign / King</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">Bearer of legitimate rulership and legislative dominion.</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَالِك (Mālik)</div>
    <h4 class="font-bold text-sm text-foreground">Absolute Master</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">As in 3:26: <em>Mālika al-Mulk</em> (Possessor of all Sovereignty).</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مُلْك (Mulk)</div>
    <h4 class="font-bold text-sm text-foreground">Dominion / Authority</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">The holistic sphere of divine governance across the cosmos.</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَلَك (Malak)</div>
    <h4 class="font-bold text-sm text-foreground">Malak (Singular)</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">An operational vector carrying out sovereign mandates.</p>
  </div>

  <div class="rounded-xl border border-border/70 bg-card p-4 shadow-xs sm:col-span-2">
    <div class="text-right font-arabic text-xl text-primary font-bold mb-1">مَلَائِكَة (Malāʾikah)</div>
    <h4 class="font-bold text-sm text-foreground">Malaikah (Plural)</h4>
    <p class="text-xs font-serif text-muted-foreground mt-1">The functional apparatus through which Allah's cosmic and revelationary sovereignty (Mulk) is enacted.</p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">6.</span> Research Conclusions & Practical Takeaways
</h2>

<ol class="space-y-3.5 my-6 list-decimal pl-6 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
  <li><strong>Conjunction is Not Ontology:</strong> The particle 'wa' links linguistic entities; it does not grant independent legislative or divine status.</li>
  <li><strong>Messenger Function (Al-Balāgh):</strong> 'Obeying Allah and the Messenger' means following the divine revelation communicated through the Messenger.</li>
  <li><strong>Preserving Arabic Terminology:</strong> Translating 'Malaikah' as mythological 'angels' obscures the triliteral root (M-L-K) and disconnects it from divine sovereignty.</li>
</ol>

<div class="my-8 p-5 sm:p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center font-serif text-base sm:text-lg text-foreground/95 shadow-xs">
  “The meaning of the Quran does not rest upon a simplistic conjunction borrowed from another language; it illuminates through the harmonious and rigorous architecture of its own internal discourse.”
</div>
`;

async function main() {
  console.log("🚀 Publishing Article: " + SLUG);

  const newArticleData = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    published: true,
    published_at: "2026-09-28T11:20:00.000Z",
    created_at: "2026-09-28T11:20:00.000Z",
    updated_at: "2026-09-28T11:20:00.000Z",
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: [
      "কুরআনিক",
      "গবেষণা",
      "ভাষাতত্ত্ব ও শব্দমূল",
      "ওয়া অব্যয়",
      "আল্লাহ ও তাঁর রাসূল",
      "আল্লাহ ও তাঁর মালাইকা",
      "৪:৫৯",
      "৩৩:৫৬",
      "৬৪:১২",
      "আলম এম."
    ],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো পর্যবেক্ষণ করি, হিসাব মেলাই, আর বিস্ময়ে নীরব হই।",
      bio_en: "The words and numbers of the Quran invite deep thought. I follow those signs, compute the patterns, and marvel in silence.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/v1790221447/alam.jpg"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic",
      is_restricted: false
    },
    content_bn: CONTENT_BN,
    content_en: CONTENT_EN
  };

  const newArticleMeta = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: "2026-09-28T11:20:00.000Z",
    created_at: "2026-09-28T11:20:00.000Z",
    updated_at: "2026-09-28T11:20:00.000Z",
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: [
      "কুরআনিক",
      "গবেষণা",
      "ভাষাতত্ত্ব ও শব্দমূল",
      "ওয়া অব্যয়",
      "আল্লাহ ও তাঁর রাসূল",
      "আল্লাহ ও তাঁর মালাইকা",
      "৪:৫৯",
      "৩৩:৫৬",
      "৬৪:১২",
      "আলম এম."
    ],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো পর্যবেক্ষণ করি, হিসাব মেলাই, আর বিস্ময়ে নীরব হই।",
      bio_en: "The words and numbers of the Quran invite deep thought. I follow those signs, compute the patterns, and marvel in silence.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/v1790221447/alam.jpg"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic",
      is_restricted: false
    }
  };

  // 1. Update src/lib/staticArticlesData.ts
  console.log("1. Updating src/lib/staticArticlesData.ts...");
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  if (dataContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesData.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    dataContent = dataContent.replace(regex, JSON.stringify(newArticleData, null, 2) + ',');
  } else {
    const target = 'export const STATIC_ARTICLES: StaticArticle[] = [';
    dataContent = dataContent.replace(target, `${target}\n  ${JSON.stringify(newArticleData, null, 2)},`);
  }
  fs.writeFileSync(dataPath, dataContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");

  // 2. Update src/lib/staticArticlesMeta.ts
  console.log("2. Updating src/lib/staticArticlesMeta.ts...");
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  if (metaContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesMeta.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    metaContent = metaContent.replace(regex, JSON.stringify(newArticleMeta, null, 2) + ',');
  } else {
    const target = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
    metaContent = metaContent.replace(target, `${target}\n  ${JSON.stringify(newArticleMeta, null, 2)},`);
  }
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesMeta.ts successfully.");

  // 3. Create SQL migration file
  console.log("3. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20260928112500_insert_does_wa_mean_two_distinct_entities.sql');
  const sql = `-- Migration: Insert Rich Text Article: does-wa-mean-two-distinct-entities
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
  '2026-09-28T11:20:00.000Z',
  '2026-09-28T11:20:00.000Z',
  '2026-09-28T11:20:00.000Z',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY['কুরআনিক', 'গবেষণা', 'ভাষাতত্ত্ব ও শব্দমূল', 'ওয়া অব্যয়', 'আল্লাহ ও তাঁর রাসূল', 'আল্লাহ ও তাঁর মালাইকা', '৪:৫৯', '৩৩:৫৬', '৬৪:১২', 'আলম এম.']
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

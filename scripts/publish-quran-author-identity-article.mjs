import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = '7b92a410-5321-4d19-b930-quranerrochoita5574';
const SLUG = 'quraner-rochoita-ke-quran-nijer-porichoy';
const TITLE_BN = 'কুরআনের রচয়িতা কে? কুরআন নিজের পরিচয় সম্পর্কে কী বলে?';
const TITLE_EN = 'Who is the Author of the Quran? What Does the Quran Say About Its Own Identity?';
const SUBTITLE = 'উৎস, ঐশী সত্যতা, সাহিত্যিক ও বাস্তবমুখী চ্যালেঞ্জ এবং ৪:৮২ এর নিরিখে কুরআনের স্ব-পরিচয় ও সার্বিক কার্যকারিতার এক বুদ্ধিবৃত্তিক অনুসন্ধান';
const EXCERPT_BN = 'কুরআনের রচয়িতা কে? এটি কার বাণী? নিজের উৎস ও সত্যতা প্রমাণের জন্য কুরআন কী ধরনের যুক্তি ও চ্যালেঞ্জ উপস্থাপন করেছে? সূরা আল-বাকারা ২:২৩, ইউনুস ১০:৩৭-৩৮, ফুসসিলাত ৪১:৪২, আন-নাজম ৫৩:৩-৪ ও আল-হাক্কাহ ৬৯:৪৩ এর আলোকে আলম এম.-এর গভীর তাত্ত্বিক ও পদ্ধতিগত পর্যালোচনা।';
const EXCERPT_EN = 'Who authored the Quran? How does the Quran define its own origin and truth? An incisive intellectual inquiry by Alam M exploring verses 2:23, 10:37-38, 41:42, 53:3-4, and 69:43, analyzing divine authorship, falsification challenges, and intra-Quranic consistency.';

const AUTHOR_ID = '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'; // আলম এম.
const CATEGORY_ID = '9397b0e6-f196-47a1-80bd-fdfc98f82015'; // কুরআনিক
const RESEARCH_CATEGORY_ID = 'e5a19d08-41fb-489d-905e-88c9f52a71b2'; // গবেষণা
const CATEGORY_IDS = [CATEGORY_ID, RESEARCH_CATEGORY_ID];

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'কুরআনের রচয়িতা কে',
  'কুরআনের পরিচয়',
  'রব্বুল আলামিন',
  'ওহি',
  'সূরা বাকারা ২:২৩',
  'সূরা ইউনুস ১০:৩৭',
  'সূরা ফুসসিলাত ৪১:৪২',
  'আলম এম.',
  'কুরআন অন্বেষা'
];

const CONTENT_BN = `<div class="space-y-12 text-gray-200 leading-relaxed font-serif text-lg selection:bg-[#d4af37]/30 selection:text-white">

  <!-- Executive Research Summary Card -->
  <div class="relative overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-gradient-to-br from-[#121824] via-[#0d121c] to-[#080b11] p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
    <div class="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#d4af37]/10 blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#8c6d23]/10 blur-2xl pointer-events-none"></div>
    
    <div class="relative z-10 space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold tracking-wider uppercase bg-[#d4af37]/15 text-[#f5e1a4] border border-[#d4af37]/30">
          <span class="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
          তাত্ত্বিক ও বুদ্ধিবৃত্তিক গবেষণা
        </span>
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans font-medium bg-[#1e293b]/80 text-gray-300 border border-gray-700/60">
          ক্যাটাগরি: কুরআনিক ও গবেষণা
        </span>
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans font-medium bg-[#1e293b]/80 text-[#f5e1a4] border border-[#d4af37]/30">
          লেখক: আলম এম.
        </span>
      </div>

      <h1 class="text-2xl sm:text-4xl font-bold font-sans tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#fbeea8] via-[#e5c365] to-[#c99a2c] leading-snug">
        ${TITLE_BN}
      </h1>

      <p class="text-base sm:text-xl font-sans text-gray-300 font-light italic border-l-2 border-[#d4af37]/50 pl-4 py-1">
        ${SUBTITLE}
      </p>

      <div class="pt-4 border-t border-[#d4af37]/20 text-sm sm:text-base text-gray-300 leading-relaxed font-sans space-y-3">
        <p class="text-lg font-semibold text-[#f5e1a4]">
          পৃথিবীতে অসংখ্য গ্রন্থ রচিত হয়েছে। প্রতিটি গ্রন্থের পেছনেই রয়েছেন কোনো না কোনো রচয়িতা।
        </p>
        <p>
          কিন্তু কুরআন এমন একটি গ্রন্থ, যা শুধু নিজের বক্তব্য উপস্থাপন করেই থেমে থাকেনি; বরং নিজের উৎস, সত্যতা, গ্রহণযোগ্যতা এবং নির্দেশনার কার্যকারিতা সম্পর্কেও সুস্পষ্ট দাবি করেছে। প্রশ্ন হচ্ছে, কুরআনের রচয়িতা কে? কুরআন কি নিজেই তার রচয়িতার পরিচয় দিয়েছে? এটি কার বাণী? নিজের পরিচয় ও সত্যতা প্রতিষ্ঠার জন্য কুরআন কী ধরনের যুক্তি ও প্রমাণ উপস্থাপন করেছে?
        </p>
      </div>
    </div>
  </div>

  <!-- AI & Presentation vs Truth Callout -->
  <div class="p-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0c1622] to-[#080d14] space-y-3 font-sans shadow-lg">
    <div class="flex items-center gap-2 text-cyan-400 font-bold text-base sm:text-lg">
      <span>💡</span>
      <span>উপস্থাপনের সৌন্দর্য বনাম বাস্তব সত্যতা</span>
    </div>
    <p class="text-sm sm:text-base text-gray-300 leading-relaxed">
      কোনো গ্রন্থ যদি দাবি করে যে সেটি আল্লাহর পক্ষ থেকে এসেছে, তাহলে স্বাভাবিকভাবেই তার দাবির ভিত্তি অনুসন্ধান করা প্রয়োজন। শুধু সুন্দর ভাষা, চমৎকার বাক্যগঠন কিংবা সাহিত্যিক উৎকর্ষ কি কোনো বক্তব্যের সত্যতা প্রমাণ করতে পারে? নিশ্চয়ই নয়। বর্তমানে কৃত্রিম বুদ্ধিমত্তার (AI) সাহায্যে মুহূর্তের মধ্যে লেখা, ছবি ও ভিডিও তৈরি করা সম্ভব। কিন্তু সুন্দরভাবে উপস্থাপন করা আর সত্য হওয়া এক বিষয় নয়। কোনো গবেষণাপত্রের গ্রহণযোগ্যতা যেমন তার যুক্তি, তথ্য ও প্রমাণের ওপর নির্ভর করে, তেমনি কোনো জীবনব্যবস্থার যথার্থতা নির্ধারিত হওয়া উচিত তার নির্দেশনা ও বাস্তব ফলাফলের ভিত্তিতে।
    </p>
    <div class="p-3.5 rounded-xl bg-[#101b2b] border border-cyan-500/20 text-xs sm:text-sm text-cyan-200">
      <strong>কুরআনের মূলনীতি:</strong> কুরআন মানুষকে অন্ধভাবে বিশ্বাস করতে বলে না। বরং চিন্তা, পর্যবেক্ষণ, গবেষণা ও প্রমাণের ভিত্তিতে সত্য অনুসন্ধানের দ্ব্যর্থহীন আহ্বান জানায়।
    </div>
  </div>

  <!-- =================================================================== -->
  <!-- 1. কুরআনের অনুরূপ কিছু উপস্থাপনের চ্যালেঞ্জ (২:২৩) -->
  <!-- =================================================================== -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">১</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনের অনুরূপ কিছু উপস্থাপনের চ্যালেঞ্জ
      </h2>
    </div>

    <!-- Ayah Card 2:23 -->
    <div class="rounded-xl border border-emerald-500/30 bg-[#0a1613] p-5 sm:p-7 space-y-4">
      <div class="flex items-center justify-between text-xs font-mono text-emerald-400 border-b border-emerald-500/20 pb-2">
        <span>সূরা আল-বাকারা ২:২৩</span>
        <span>Surah Al-Baqarah 2:23</span>
      </div>

      <div class="text-right">
        <p class="text-2xl sm:text-4xl leading-[2.2] sm:leading-[2.4] font-serif text-[#ecfdf5] tracking-wide" dir="rtl" lang="ar">
          وَإِن كُنتُمْ فِي رَيْبٍ مِّمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ وَادْعُوا شُهَدَاءَكُم مِّن دُونِ اللَّهِ إِن كُنتُمْ صَادِقِينَ
        </p>
      </div>

      <div class="text-xs sm:text-sm font-sans text-gray-400 italic">
        <strong>উচ্চারণ:</strong> Wa in kuntum fee raybim mimma nazzalna 'ala 'abdina fa'too bisooratim mim mithlihi wad'oo shuhadaa'akum min doonillahi in kuntum sadiqeen.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm font-sans">
        <div class="p-4 rounded-lg bg-[#07100e] border border-emerald-500/20 space-y-1">
          <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">প্রচলিত অনুবাদ:</span>
          <p class="text-gray-200">
            আর আমি আমার বান্দার প্রতি যা অবতীর্ণ করেছি, সে বিষয়ে যদি তোমাদের কোনো সন্দেহ থাকে, তবে এর অনুরূপ একটি সূরা নিয়ে এসো এবং আল্লাহ ছাড়া তোমাদের সাহায্যকারীদের ডাকো, যদি তোমরা সত্যবাদী হও।
          </p>
        </div>

        <div class="p-4 rounded-lg bg-[#081512] border border-[#d4af37]/30 space-y-1">
          <span class="text-xs font-bold text-[#f5e1a4] uppercase tracking-wider">ভাবানুবাদ:</span>
          <p class="text-gray-100 font-medium">
            আমি আমার বান্দার প্রতি যা অবতীর্ণ করেছি, সে বিষয়ে যদি তোমাদের মনে কোনো সংশয় থাকে, তাহলে এর অনুরূপ কিছু উপস্থাপন করো। আর তোমরা যদি সত্যবাদী হও, তাহলে আল্লাহ ছাড়া তোমাদের সাক্ষী ও সহযোগীদেরও আহ্বান করো।
          </p>
        </div>
      </div>
    </div>

    <div class="space-y-4 text-gray-200">
      <p>
        এখানে <strong>سُورَةٍ</strong> (সুরাহ) এবং <strong>مِّثْلِهِ</strong> (মিসলিহি) শব্দ দুটি বিশেষভাবে তাৎপর্যপূর্ণ। ‘সুরাহ’ শব্দটি সাধারণভাবে কুরআনের একটি অধ্যায় বা সুনির্দিষ্ট অংশ বোঝায়। আর ‘মিসলিহি’ অর্থ তার অনুরূপ বা তার মতো।
      </p>

      <p>
        প্রচলিত ব্যাখ্যায় এই আয়াতকে কেবল কুরআনের ভাষাশৈলী, ছন্দ ও সাহিত্যিক উৎকর্ষের অনুরূপ একটি সূরা রচনা করার চ্যালেঞ্জ হিসেবে দেখা হয়। কিন্তু এখানে আরও একটি মৌলিক প্রশ্ন উত্থাপন করা যায়:
      </p>

      <div class="p-5 rounded-xl bg-[#141c2b] border-l-4 border-[#d4af37] space-y-2 text-sm sm:text-base font-sans">
        <h4 class="text-[#fbeea8] font-bold">অনুরূপতার গভীর মাত্রা:</h4>
        <p class="text-gray-300">
          কুরআনের অনুরূপ বলতে কি শুধু ছন্দ, শব্দ ও বাক্যের অনুকরণ বোঝানো হয়েছে, নাকি এর বক্তব্য, সামাজিক নির্দেশনা ও জীবনব্যবস্থার কার্যকারিতারও অনুরূপ কিছু উপস্থাপনের আহ্বান রয়েছে?
        </p>
      </div>

      <p>
        কুরআন নিছক কোনো কবিতার বই বা সাহিত্যিক সংকলন নয়। এতে রয়েছে ব্যক্তির আত্মিক পরিশুদ্ধি, চরিত্র গঠন, সামাজিক সম্পর্ক, সুবিচার, অর্থনৈতিক ভারসাম্য এবং মানবিক ভারসাম্যপূর্ণ জীবনব্যবস্থা প্রতিষ্ঠার সার্বিক বিধান। সুতরাং এর অনুরূপ কিছু উপস্থাপনের প্রশ্নটি কেবল অলঙ্কার ও ভাষার সৌন্দর্যে সীমাবদ্ধ না রেখে নির্দেশনার বাস্তব ফলাফলের দিক থেকেও বিচার করা অপরিহার্য।
      </p>

      <div class="p-3.5 rounded-lg bg-[#1a1215] border border-red-500/20 text-xs sm:text-sm text-gray-300 font-sans">
        <em>পাদটীকা:</em> سُورَةٍ শব্দের সরাসরি অভিধানগত অর্থকে 'সহজে উচ্চতায় আরোহণের ব্যবস্থা' বলা যায় না। এটি একটি সম্ভাব্য অন্তর্নিহিত ব্যাখ্যা, যা শব্দটির প্রচলিত অর্থ থেকে পৃথকভাবে প্রমাণ করতে হবে।
      </div>
    </div>
  </section>

  <!-- =================================================================== -->
  <!-- 2. কুরআন কি মানুষের রচনা? (১০:৩৭) -->
  <!-- =================================================================== -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">২</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআন কি মানুষের রচনা?
      </h2>
    </div>

    <!-- Ayah Card 10:37 -->
    <div class="rounded-xl border border-blue-500/30 bg-[#091322] p-5 sm:p-7 space-y-4">
      <div class="flex items-center justify-between text-xs font-mono text-blue-400 border-b border-blue-500/20 pb-2">
        <span>সূরা ইউনুস ১০:৩৭</span>
        <span>Surah Yunus 10:37</span>
      </div>

      <div class="text-right">
        <p class="text-2xl sm:text-4xl leading-[2.2] sm:leading-[2.4] font-serif text-[#eff6ff] tracking-wide" dir="rtl" lang="ar">
          وَمَا كَانَ هَٰذَا الْقُرْآنُ أَن يُفْتَرَىٰ مِن دُونِ اللَّهِ وَلَٰكِن تَصْدِيقَ الَّذِي بَيْنَ يَدَيْهِ وَتَفْصِيلَ الْكِتَابِ لَا رَيْبَ فِيهِ مِن رَّبِّ الْعَالَمِينَ
        </p>
      </div>

      <div class="text-xs sm:text-sm font-sans text-gray-400 italic">
        <strong>উচ্চারণ:</strong> Wa ma kana hadhal-qur'anu an yuftara min doonillahi wa lakin tasdeeqal-ladhee bayna yadayhi wa tafseelal-kitabi la rayba feehi mir-rabbil-'alameen.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm font-sans">
        <div class="p-4 rounded-lg bg-[#060e19] border border-blue-500/20 space-y-1">
          <span class="text-xs font-bold text-blue-400 uppercase tracking-wider">প্রচলিত অনুবাদ:</span>
          <p class="text-gray-200">
            আর এই কুরআন এমন নয় যে, আল্লাহ ছাড়া অন্য কেউ তা রচনা করতে পারে। বরং এটি তার পূর্ববর্তী কিতাবের সত্যায়ন এবং কিতাবের বিস্তারিত বিবরণ। এতে কোনো সন্দেহ নেই যে, এটি বিশ্বজগতের প্রতিপালকের পক্ষ থেকে।
          </p>
        </div>

        <div class="p-4 rounded-lg bg-[#091526] border border-[#d4af37]/30 space-y-1">
          <span class="text-xs font-bold text-[#f5e1a4] uppercase tracking-wider">ভাবানুবাদ:</span>
          <p class="text-gray-100 font-medium">
            এই কুরআন আল্লাহ ছাড়া অন্য কারও দ্বারা মনগড়াভাবে রচিত হতে পারে না। বরং এটি পূর্ববর্তী কিতাবের সত্যায়ন এবং কিতাবের বিষয়বস্তুর বিস্তারিত ব্যাখ্যা। এতে কোনো সন্দেহ নেই যে, এটি বিশ্বজগতের রবের পক্ষ থেকে।
          </p>
        </div>
      </div>
    </div>

    <!-- Lexical Analysis Table 1 -->
    <div class="space-y-3 font-sans">
      <h3 class="text-lg font-bold text-[#fbeea8] flex items-center gap-2">
        <span>🔍</span>
        <span>আয়াতটির মূল শব্দসমূহের বিশ্লেষণ</span>
      </h3>
      
      <div class="overflow-x-auto rounded-xl border border-gray-700/80 shadow-lg">
        <table class="w-full text-left text-sm text-gray-300">
          <thead class="bg-[#141c2c] text-xs uppercase tracking-wider text-[#f5e1a4] border-b border-gray-700">
            <tr>
              <th scope="col" class="px-5 py-3">আরবি শব্দ</th>
              <th scope="col" class="px-5 py-3">উচ্চারণ</th>
              <th scope="col" class="px-5 py-3">অর্থ ও প্রায়োগিক তাৎপর্য</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800 bg-[#0b1019]">
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-emerald-400 font-bold" dir="rtl">يُفْتَرَىٰ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Yuftara</td>
              <td class="px-5 py-3.5">মনগড়াভাবে রচনা করা, মিথ্যা আরোপ করা</td>
            </tr>
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-emerald-400 font-bold" dir="rtl">تَصْدِيقَ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Tasdeeq</td>
              <td class="px-5 py-3.5">সত্যায়ন, অন্তর্নিহিত সত্যের সাক্ষ্যদান</td>
            </tr>
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-emerald-400 font-bold" dir="rtl">تَفْصِيلَ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Tafseel</td>
              <td class="px-5 py-3.5">বিস্তারিত বিবরণ, সুস্পষ্ট ও প্রাতিষ্ঠানিক ব্যাখ্যা</td>
            </tr>
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-[#f5e1a4] font-bold" dir="rtl">رَبِّ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Rabb</td>
              <td class="px-5 py-3.5">প্রতিপালক, বিকাশকারী, কর্তৃত্ব, আইন ও পরিচালনার অধিকারী সত্তা</td>
            </tr>
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-[#f5e1a4] font-bold" dir="rtl">الْعَالَمِينَ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Al-'Alameen</td>
              <td class="px-5 py-3.5">সমগ্র বিশ্বজগৎসমূহ, সমস্ত সৃষ্টিজগতের ক্ষেত্রসমূহ</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="space-y-3 text-gray-200">
      <p>
        এখানে কুরআন নিজের উৎস সম্পর্কে দ্ব্যর্থহীন বক্তব্য দিয়েছে। একই সঙ্গে পূর্ববর্তী কিতাবের সত্যায়ন এবং কিতাবের বিষয়বস্তুর বিস্তারিত ব্যাখ্যা হিসেবেও নিজের অবস্থান স্পষ্ট করেছে।
      </p>
      <p>
        বিশেষভাবে লক্ষণীয়, এখানে কুরআনকে মানুষের মনগড়া রচনা হিসেবে সম্পূর্ণ প্রত্যাখ্যান করা হয়েছে। বরং এর উৎস হিসেবে পরিচয় দেওয়া হয়েছে <strong>رَبِّ الْعَالَمِينَ</strong> (রব্বুল আলামিন)-কে। 'রব্ব' শব্দের মধ্যে শুধু সাধারণ প্রতিপালনের ধারণাই নেই; এর সঙ্গে জড়িয়ে রয়েছে সার্বভৌম কর্তৃত্ব, সার্বিক পরিচালনা, ধাপে ধাপে লালন-পালন ও পূর্ণতার দিকে বিকশিত করার গভীর শক্তি।
      </p>
    </div>
  </section>

  <!-- =================================================================== -->
  <!-- 3. কুরআন মনগড়া হলে অনুরূপ আনার আহ্বান ও সমাজবাস্তবতা (১০:৩৮) -->
  <!-- =================================================================== -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৩</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআন মনগড়া হলে তার অনুরূপ কিছু নিয়ে আসার আহ্বান
      </h2>
    </div>

    <!-- Ayah Card 10:38 -->
    <div class="rounded-xl border border-amber-500/30 bg-[#161208] p-5 sm:p-7 space-y-4">
      <div class="flex items-center justify-between text-xs font-mono text-amber-400 border-b border-amber-500/20 pb-2">
        <span>সূরা ইউনুস ১০:৩৮</span>
        <span>Surah Yunus 10:38</span>
      </div>

      <div class="text-right">
        <p class="text-2xl sm:text-4xl leading-[2.2] sm:leading-[2.4] font-serif text-[#fef3c7] tracking-wide" dir="rtl" lang="ar">
          أَمْ يَقُولُونَ افْتَرَاهُ ۖ قُلْ فَأْتُوا بِسُورَةٍ مِّثْلِهِ وَادْعُوا مَنِ اسْتَطَعْتُم مِّن دُونِ اللَّهِ إِن كُنتُمْ صَادِقِينَ
        </p>
      </div>

      <div class="text-xs sm:text-sm font-sans text-gray-400 italic">
        <strong>উচ্চারণ:</strong> Am yaqooloona iftarahu qul fa'too bisooratim mithlihi wad'oo manis-tata'tum min doonillahi in kuntum sadiqeen.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm font-sans">
        <div class="p-4 rounded-lg bg-[#0e0c06] border border-amber-500/20 space-y-1">
          <span class="text-xs font-bold text-amber-400 uppercase tracking-wider">প্রচলিত অনুবাদ:</span>
          <p class="text-gray-200">
            তারা কি বলে, সে এটি রচনা করেছে? বলো, তাহলে তোমরা এর অনুরূপ একটি সূরা নিয়ে এসো এবং আল্লাহ ছাড়া যাদের পারো তাদের সবাইকে আহ্বান করো, যদি তোমরা সত্যবাদী হও।
          </p>
        </div>

        <div class="p-4 rounded-lg bg-[#141009] border border-[#d4af37]/30 space-y-1">
          <span class="text-xs font-bold text-[#f5e1a4] uppercase tracking-wider">ভাবানুবাদ:</span>
          <p class="text-gray-100 font-medium">
            তারা কি বলে, এটি মনগড়া রচনা? বলো, তাহলে এর অনুরূপ কিছু উপস্থাপন করো এবং আল্লাহ ছাড়া যাদের তোমরা আহ্বান করতে পারো, তাদের সবাইকে সহযোগিতার জন্য ডাকো, যদি তোমরা সত্যবাদী হও।
          </p>
        </div>
      </div>
    </div>

    <!-- Comparative Literature Critique -->
    <div class="p-6 rounded-xl bg-[#111722] border border-gray-700 space-y-4 font-sans text-sm sm:text-base">
      <h4 class="text-lg font-bold text-[#fbeea8]">
        বাস্তব ফলাফল বনাম নিছক অনুসরণের দাবি
      </h4>
      <p class="text-gray-300 leading-relaxed">
        এখানে কেবল একটি অধ্যায় রচনার কথাই বলা হয়নি, বরং প্রয়োজন হলে পৃথিবীর সকল সহযোগী ও মেধা একত্র করার আহ্বান রয়েছে। কোনো গ্রন্থ বা মতবাদকে অনুসরণ করার দাবি করলেই তার সত্যতা প্রতিষ্ঠিত হয় না। তার নির্দেশনা বাস্তবে কী ফলাফল তৈরি করে, সেটিই হলো মূল বিবেচ্য বিষয়।
      </p>

      <div class="p-4 rounded-lg bg-[#182130] border-l-4 border-amber-400 text-gray-200 space-y-2">
        <p>
          কোনো জীবনব্যবস্থা যদি সমগ্র মানবজাতির জন্য কল্যাণকর হওয়ার দাবি করে, তাহলে তার নীতিগুলো শুধু একটি নির্দিষ্ট ধর্মীয় বা ভৌগোলিক গোষ্ঠীর সংকীর্ণ স্বার্থ রক্ষা করে কি না, নাকি সমগ্র মানবতার ভারসাম্যপূর্ণ সামষ্টিক কল্যাণ নিশ্চিত করতে পারে—তা পরীক্ষা করা প্রয়োজন। কোনো ব্যবস্থা নিজের জনগোষ্ঠীর জন্য আপাত নিরাপত্তা আনলেও অন্য জনগোষ্ঠীর জন্য যদি শোষণ ও ধ্বংস ডেকে আনে, তবে তা কখনোই বিশ্বজনীন ঐশী ব্যবস্থা হতে পারে না।
        </p>
        <p class="text-xs sm:text-sm text-gray-400">
          এ প্রসঙ্গে শিয়াদের <em>‘আল-কাফি’</em> কিংবা সুন্নিদের <em>‘সহিহ আল-বুখারি’</em> সহ কুরআনের বাইরে প্রচলিত ধর্মীয় গ্রন্থগুলোর প্রতিও প্রশ্ন উত্থাপন করা যায়: কোনো মানব-সংকলিত গ্রন্থের নির্দেশনা অনুসরণ করে একটি জাতি শতাব্দীর পর শতাব্দী ধরে কী ধরনের সামাজিক, নৈতিক, বুদ্ধিবৃত্তিক ও মানবিক অবস্থানে পৌঁছেছে? অবশ্য কোনো জাতির বর্তমান বাস্তবতাকে এককভাবে কোনো একটি গ্রন্থের ফল বলে সরলীকরণ করা যাবে না; ইতিহাস, রাজনীতি, অর্থনীতি ও ভূ-রাজনীতিও গভীর বিবেচনার বিষয়।
        </p>
      </div>
    </div>
  </section>

  <!-- =================================================================== -->
  <!-- 4. কুরআনে বাতিলের অনুপ্রবেশ নেই (৪১:৪২) ও ৪:৮২ ফিল্টার -->
  <!-- =================================================================== -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৪</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনে বাতিলের কোনো অনুপ্রবেশ নেই
      </h2>
    </div>

    <!-- Ayah Card 41:42 -->
    <div class="rounded-xl border border-purple-500/30 bg-[#130b1c] p-5 sm:p-7 space-y-4">
      <div class="flex items-center justify-between text-xs font-mono text-purple-400 border-b border-purple-500/20 pb-2">
        <span>সূরা ফুসসিলাত ৪১:৪২</span>
        <span>Surah Fussilat 41:42</span>
      </div>

      <div class="text-right">
        <p class="text-2xl sm:text-4xl leading-[2.2] sm:leading-[2.4] font-serif text-[#faf5ff] tracking-wide" dir="rtl" lang="ar">
          لَّا يَأْتِيهِ الْبَاطِلُ مِن بَيْنِ يَدَيْهِ وَلَا مِنْ خَلْفِهِ ۖ تَنزِيلٌ مِّنْ حَكِيمٍ حَمِيدٍ
        </p>
      </div>

      <div class="text-xs sm:text-sm font-sans text-gray-400 italic">
        <strong>উচ্চারণ:</strong> La ya'teehil-batilu mim bayni yadayhi wa la min khalfihi tanzeelum min hakeemin hameed.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm font-sans">
        <div class="p-4 rounded-lg bg-[#0c0712] border border-purple-500/20 space-y-1">
          <span class="text-xs font-bold text-purple-400 uppercase tracking-wider">প্রচলিত অনুবাদ:</span>
          <p class="text-gray-200">
            এর সামনে বা পেছন থেকে কোনো বাতিল এতে প্রবেশ করতে পারে না। এটি প্রজ্ঞাময়, প্রশংসিত সত্তার পক্ষ থেকে অবতীর্ণ।
          </p>
        </div>

        <div class="p-4 rounded-lg bg-[#160c22] border border-[#d4af37]/30 space-y-1">
          <span class="text-xs font-bold text-[#f5e1a4] uppercase tracking-wider">ভাবানুবাদ:</span>
          <p class="text-gray-100 font-medium">
            এর সামনে থেকে কিংবা পেছন থেকে কোনো অসত্য এর কাছে আসতে পারে না। এটি প্রজ্ঞাময় ও প্রশংসার অধিকারী সত্তার পক্ষ থেকে অবতীর্ণ।
          </p>
        </div>
      </div>
    </div>

    <div class="space-y-4 text-gray-200">
      <p>
        এখানে <strong>الْبَاطِلُ</strong> (আল-বাতিল) শব্দটির মূল অর্থ অসত্য, ভিত্তিহীনতা, অনর্থকতা কিংবা অকার্যকর বিষয়। আর <strong>حَكِيمٍ</strong> (হাকিম) অর্থ পরম প্রজ্ঞাময় এবং <strong>حَمِيدٍ</strong> (হামিদ) অর্থ যিনি আপন গুণেই সর্ব প্রশংসিত। আয়াতটি কুরআনের সত্যতা ও অখণ্ড নিরাপত্তা সম্পর্কে এক পরম ঘোষণা।
      </p>

      <!-- Surah 4:82 Methodological Box -->
      <div class="rounded-xl border border-[#d4af37]/40 bg-[#161208] p-5 sm:p-6 space-y-3 font-sans">
        <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f5e1a4]">
          <span>⚖️</span>
          <span>মৌলিক অনুসন্ধান ও পদ্ধতিগত প্রশ্ন • সূরা আন-নিসা ৪:৮২</span>
        </div>
        <p class="text-base sm:text-lg text-gray-200 leading-relaxed">
          কুরআন যদি বাতিলের অনুপ্রবেশ থেকে সম্পূর্ণ মুক্ত হয়, তাহলে কুরআনের কোনো আয়াতের এমন অনুবাদ বা ব্যাখ্যা গ্রহণ করা কতটা যুক্তিগ্রাহ্য, যা অন্য কোনো আয়াতের স্পষ্ট বক্তব্যের সাথে সাংঘর্ষিক হয়ে পড়ে?
        </p>
        <div class="p-3.5 rounded-lg bg-[#221a0a] border border-[#d4af37]/30 text-sm text-[#fbeea8] italic">
          “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু অসামঞ্জস্য পেত।” (সূরা আন-নিসা ৪:৮২)
        </div>
        <p class="text-xs sm:text-sm text-gray-300">
          অতএব, কোনো শব্দ বা আয়াতের ব্যাখ্যা নির্ধারণে বিচ্ছিন্নভাবে একটি আয়াতের প্রচলিত অর্থ গ্রহণ করাই যথেষ্ট নয়; বরং সংশ্লিষ্ট শব্দের সকল কুরআনিক ব্যবহার, বাক্যগঠন, প্রসঙ্গ এবং অন্যান্য আয়াতের সামগ্রিক সামঞ্জস্য যাচাই করতে হবে। এটাই কুরআনকে কুরআনের আলোকেই অনুধাবনের প্রধান বৈজ্ঞানিক পদ্ধতি।
        </p>
      </div>
    </div>
  </section>

  <!-- =================================================================== -->
  <!-- 5. বক্তব্য কি প্রবৃত্তির অনুসরণ, নাকি ওহির ভিত্তিতে? (৫৩:৩-৪) -->
  <!-- =================================================================== -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৫</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        বক্তব্য কি প্রবৃত্তির অনুসরণ, নাকি ওহির ভিত্তিতে?
      </h2>
    </div>

    <!-- Ayah Card 53:3-4 -->
    <div class="rounded-xl border border-teal-500/30 bg-[#081716] p-5 sm:p-7 space-y-4">
      <div class="flex items-center justify-between text-xs font-mono text-teal-400 border-b border-teal-500/20 pb-2">
        <span>সূরা আন-নাজম ৫৩:৩-৪</span>
        <span>Surah An-Najm 53:3-4</span>
      </div>

      <div class="text-right">
        <p class="text-2xl sm:text-4xl leading-[2.2] sm:leading-[2.4] font-serif text-[#f0fdfa] tracking-wide" dir="rtl" lang="ar">
          وَمَا يَنطِقُ عَنِ الْهَوَىٰ ۝ إِنْ هُوَ إِلَّا وَحْيٌ يُوحَىٰ
        </p>
      </div>

      <div class="text-xs sm:text-sm font-sans text-gray-400 italic">
        <strong>উচ্চারণ:</strong> Wa ma yantiqu 'anil-hawa. In huwa illa wahyuy yooha.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm font-sans">
        <div class="p-4 rounded-lg bg-[#050f0e] border border-teal-500/20 space-y-1">
          <span class="text-xs font-bold text-teal-400 uppercase tracking-wider">প্রচলিত অনুবাদ:</span>
          <p class="text-gray-200">
            আর তিনি মনগড়া কথা বলেন না। এটি তো ওহি, যা তাঁর প্রতি প্রত্যাদেশ করা হয়।
          </p>
        </div>

        <div class="p-4 rounded-lg bg-[#091b1a] border border-[#d4af37]/30 space-y-1">
          <span class="text-xs font-bold text-[#f5e1a4] uppercase tracking-wider">ভাবানুবাদ:</span>
          <p class="text-gray-100 font-medium">
            তিনি নিজের প্রবৃত্তির ভিত্তিতে বক্তব্য প্রদান করেন না। এটি তো ওহি, যা তাঁর কাছে প্রত্যাদেশ করা হয়।
          </p>
        </div>
      </div>
    </div>

    <!-- Lexical Analysis Table 2 -->
    <div class="space-y-3 font-sans">
      <div class="overflow-x-auto rounded-xl border border-gray-700/80 shadow-lg">
        <table class="w-full text-left text-sm text-gray-300">
          <thead class="bg-[#141c2c] text-xs uppercase tracking-wider text-[#f5e1a4] border-b border-gray-700">
            <tr>
              <th scope="col" class="px-5 py-3">আরবি শব্দ</th>
              <th scope="col" class="px-5 py-3">উচ্চারণ</th>
              <th scope="col" class="px-5 py-3">অর্থ ও তাত্পর্য</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800 bg-[#0b1019]">
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-teal-400 font-bold" dir="rtl">يَنطِقُ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Yantiqu</td>
              <td class="px-5 py-3.5">কথা বলেন, সুস্পষ্ট বক্তব্য প্রকাশ করেন</td>
            </tr>
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-teal-400 font-bold" dir="rtl">الْهَوَىٰ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Al-Hawa</td>
              <td class="px-5 py-3.5">প্রবৃত্তি, ব্যক্তিগত কামনা, নফসের পক্ষপাতপূর্ণ আকাঙ্ক্ষা</td>
            </tr>
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-[#f5e1a4] font-bold" dir="rtl">وَحْيٌ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Wahy</td>
              <td class="px-5 py-3.5">ঐশী বার্তা, প্রত্যাদেশ, নিগূঢ় নির্দেশিত জ্ঞান</td>
            </tr>
            <tr class="hover:bg-[#111927] transition-colors">
              <td class="px-5 py-3.5 font-serif text-xl text-[#f5e1a4] font-bold" dir="rtl">يُوحَىٰ</td>
              <td class="px-5 py-3.5 font-mono text-xs text-gray-300">Yooha</td>
              <td class="px-5 py-3.5">প্রত্যাদেশ করা হয়, অব্যাহতভাবে জানানো হয়</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <p class="text-gray-200">
      আয়াতটি বক্তব্যের উৎস সম্পর্কে এক অনমনীয় মানদণ্ড তুলে ধরে। প্রবৃত্তি বা ব্যক্তিগত অভিলাষ থেকে কোনো কিছু রচনা করা আর ওহির ভিত্তিতে সুনির্দিষ্ট সত্য প্রকাশ করা এক নয়। যদিও সূরা আন-নাজমের এই প্রসঙ্গটি রাসুলের প্রত্যাদেশের সত্যতা প্রমাণের সাথে সম্পৃক্ত, তবুও এর সাধারণ নীতিগত শিক্ষাটি শাশ্বত: আল্লাহর বার্তার ভিত্তিতে সত্য প্রতিষ্ঠিত হলে তা মানুষের আত্মকেন্দ্রিক প্রবৃত্তির কোনো খাদ বা ছাড় বহন করে না।
    </p>
  </section>

  <!-- =================================================================== -->
  <!-- 6. কুরআন বিশ্বজগতের রবের পক্ষ থেকে অবতীর্ণ (৬৯:৪৩) -->
  <!-- =================================================================== -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৬</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআন বিশ্বজগতের রবের পক্ষ থেকে অবতীর্ণ
      </h2>
    </div>

    <!-- Ayah Card 69:43 -->
    <div class="rounded-xl border border-indigo-500/30 bg-[#0d1020] p-5 sm:p-7 space-y-4">
      <div class="flex items-center justify-between text-xs font-mono text-indigo-400 border-b border-indigo-500/20 pb-2">
        <span>সূরা আল-হাক্কাহ ৬৯:৪৩</span>
        <span>Surah Al-Haqqah 69:43</span>
      </div>

      <div class="text-right">
        <p class="text-2xl sm:text-4xl leading-[2.2] sm:leading-[2.4] font-serif text-[#e0e7ff] tracking-wide" dir="rtl" lang="ar">
          تَنزِيلٌ مِّن رَّبِّ الْعَالَمِينَ
        </p>
      </div>

      <div class="text-xs sm:text-sm font-sans text-gray-400 italic">
        <strong>উচ্চারণ:</strong> Tanzeelum mir-rabbil-'alameen.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm font-sans">
        <div class="p-4 rounded-lg bg-[#070914] border border-indigo-500/20 space-y-1">
          <span class="text-xs font-bold text-indigo-400 uppercase tracking-wider">প্রচলিত অনুবাদ:</span>
          <p class="text-gray-200">
            এটি বিশ্বজগতের প্রতিপালকের পক্ষ থেকে অবতীর্ণ।
          </p>
        </div>

        <div class="p-4 rounded-lg bg-[#11152c] border border-[#d4af37]/30 space-y-1">
          <span class="text-xs font-bold text-[#f5e1a4] uppercase tracking-wider">ভাবানুবাদ:</span>
          <p class="text-gray-100 font-medium">
            এটি সমগ্র বিশ্বজগতের রবের পক্ষ থেকে পর্যায়ক্রমে অবতীর্ণ নির্দেশনা।
          </p>
        </div>
      </div>
    </div>

    <div class="space-y-4 text-gray-200">
      <p>
        এখানে <strong>تَنزِيلٌ</strong> (তানযীল) শব্দটি রূপতাত্ত্বিকভাবে অত্যন্ত মূল্যবান। এর মূল ধাতু <strong>ن ز ل</strong> (ন-য-ল)—যার অর্থ অবতরণ করা বা নেমে আসা। আর ‘তানযীল’ শব্দে পর্যায়ক্রমিক অবতরণ এবং বাস্তব জীবনের ক্রমান্বয়িক প্রয়োজনের সাথে সামঞ্জস্য রেখে অবতীর্ণ করার তাৎপর্য নিহিত।
      </p>
      <p>
        অন্যদিকে <strong>رَبِّ الْعَالَمِينَ</strong> (রব্বুল আলামিন) দ্বারা প্রমাণ করা হয়েছে যে, কুরআনের উৎস কোনো নির্দিষ্ট গোত্র, ভাষাভাষী, ভৌগোলিক অঞ্চল বা সীমাবদ্ধ শতাব্দীর জন্য নয়। মানুষের জ্ঞান স্বভাবতই সীমাবদ্ধ—একজন বিশেষজ্ঞ একটি বা দুটি বিষয়ে পাণ্ডিত্য অর্জন করতে পারেন, কিন্তু জীবনের প্রতিটি স্তর, রাষ্ট্র, সমাজ ও নৈতিকতার জন্য এমন এক অভ্রান্ত বিধান প্রণয়ন করা যা সর্বকালে প্রাসঙ্গিক থাকবে, তা কেবল বিশ্বজগতের সর্বজ্ঞ রবের পক্ষেই সম্ভব।
      </p>
    </div>
  </section>

  <!-- =================================================================== -->
  <!-- 7. কুরআনের প্রকৃত পরিচয়: পূর্ণাঙ্গ নির্দেশনা ও ৫টি মানদণ্ড -->
  <!-- =================================================================== -->
  <section class="space-y-6 rounded-2xl border border-[#d4af37]/40 bg-gradient-to-br from-[#121926] to-[#0c1018] p-6 sm:p-8 shadow-2xl font-sans">
    <div class="flex items-center gap-3 border-b border-[#d4af37]/30 pb-4">
      <span class="text-2xl">📐</span>
      <h2 class="text-2xl sm:text-3xl font-bold text-[#fbeea8] tracking-tight">
        কুরআনের প্রকৃত পরিচয়: শুধু একটি গ্রন্থ নয়, পূর্ণাঙ্গ নির্দেশনাব্যবস্থা
      </h2>
    </div>

    <p class="text-gray-300 leading-relaxed text-base sm:text-lg">
      কুরআনের পরিচয় অন্বেষণ করতে গেলে কেবল এর রচয়িতার নাম জানলেই দায়িত্ব শেষ হয় না। বরং এর ব্যবহারিক চরিত্র পরীক্ষা করা অপরিহার্য। একজন মানুষ কীভাবে নিজের চরিত্র গঠন করবে, পরিবার ও সমাজে সুবিচার প্রতিষ্ঠা করবে, দুর্বলদের অধিকার রক্ষা করবে এবং পরিবেশ ও সমাজকে নিরাপদ রাখবে—তার সুষম ভারসাম্য রয়েছে এতে।
    </p>

    <div class="space-y-3 pt-2">
      <h3 class="text-lg font-bold text-[#f5e1a4]">
        যেকোনো নির্দেশনাব্যবস্থার যথার্থতা যাচাইয়ের ৫টি মৌলিক মানদণ্ড:
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div class="p-4 rounded-xl bg-[#172233] border border-gray-700/80 space-y-1.5">
          <div class="text-[#fbeea8] font-bold text-base flex items-center gap-2">
            <span>১.</span>
            <span>অভ্যন্তরীণ অসংগতিহীনতা</span>
          </div>
          <p class="text-gray-300">
            এর ভেতরের সমস্ত নির্দেশনা কি পরস্পরের পরিপূরক ও সুসামঞ্জস্যপূর্ণ, নাকি একটি অন্যটিকে নাকচ করে?
          </p>
        </div>

        <div class="p-4 rounded-xl bg-[#172233] border border-gray-700/80 space-y-1.5">
          <div class="text-[#fbeea8] font-bold text-base flex items-center gap-2">
            <span>২.</span>
            <span>ন্যায়বিচার ও সমতা</span>
          </div>
          <p class="text-gray-300">
            ব্যক্তিগত, পারিবারিক ও সামাজিক জীবনে এর প্রয়োগ কি অবিসংবাদিত সুবিচার কায়েম করে?
          </p>
        </div>

        <div class="p-4 rounded-xl bg-[#172233] border border-gray-700/80 space-y-1.5">
          <div class="text-[#fbeea8] font-bold text-base flex items-center gap-2">
            <span>৩.</span>
            <span>সর্বজনীন মানবকল্যাণ</span>
          </div>
          <p class="text-gray-300">
            এটি কি কোনো নির্দিষ্ট গোষ্ঠীর পক্ষপাতিত্বের বদলে সমগ্র মানবজাতির অধিকার ও অস্তিত্বের সুরক্ষাকে প্রাধান্য দেয়?
          </p>
        </div>

        <div class="p-4 rounded-xl bg-[#172233] border border-gray-700/80 space-y-1.5">
          <div class="text-[#fbeea8] font-bold text-base flex items-center gap-2">
            <span>৪.</span>
            <span>যুক্তি ও কার্যকারণ</span>
          </div>
          <p class="text-gray-300">
            এর প্রতিটি ঘোষণা কি বুদ্ধি, যুক্তি, বৈজ্ঞানিক বাস্তবতা ও প্রমাণভিত্তিক চিন্তার পরীক্ষায় উত্তীর্ণ?
          </p>
        </div>

        <div class="md:col-span-2 p-4 rounded-xl bg-[#172233] border border-gray-700/80 space-y-1.5">
          <div class="text-[#fbeea8] font-bold text-base flex items-center gap-2">
            <span>৫.</span>
            <span>সুসংগত জীবনব্যবস্থা</span>
          </div>
          <p class="text-gray-300">
            এর সকল বিধান একত্রে অনুসরণ করলে কি একটি ভারসাম্যপূর্ণ, শান্তিপূর্ণ ও প্রগতিশীল সমাজ গড়ে ওঠে?
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- =================================================================== -->
  <!-- Conclusion & Epilogue Card -->
  <!-- =================================================================== -->
  <div class="rounded-2xl border border-[#d4af37]/60 bg-gradient-to-br from-[#182130] via-[#101722] to-[#0a0f17] p-6 sm:p-8 space-y-6 shadow-2xl">
    <div class="flex items-center gap-3 border-b border-[#d4af37]/20 pb-4">
      <span class="text-2xl">✨</span>
      <h3 class="text-xl sm:text-2xl font-bold font-sans text-[#fbeea8]">
        উপসংহার: কুরআনের বক্তব্যই হোক কুরআন বোঝার মানদণ্ড
      </h3>
    </div>

    <div class="space-y-4 text-gray-200 font-sans text-base sm:text-lg leading-relaxed">
      <p>
        কুরআন নিজেকে আল্লাহর পক্ষ থেকে অবতীর্ণ বলে ঘোষণা করেছে এবং নিজের সত্যতা নিয়ে সংশয় থাকলে অনুরূপ কিছু রচনার চ্যালেঞ্জ ছুড়ে দিয়েছে। অতএব, কুরআন সম্পর্কে সিদ্ধান্তে পৌঁছানোর জন্য কোনো ঐতিহাসিক রূপকথা, প্রচলিত অন্ধবিশ্বাস বা বাইরের মধ্যস্থতাকারী গ্রন্থের ওপর নির্ভর করার প্রয়োজন নেই।
      </p>

      <div class="p-5 rounded-xl bg-[#0d131e] border border-[#d4af37]/30 text-center space-y-3">
        <p class="text-lg sm:text-xl font-serif text-[#f5e1a4] font-medium leading-snug">
          “কোনো বক্তব্য শুধু আমাদের প্রচলিত ফিকহে নেই কিংবা কোনো বিখ্যাত আলেম তা বলেননি—এই অজুহাতে বাতিল বা গ্রহণযোগ্য হয়ে যায় না। মূল প্রশ্ন একটাই: আল্লাহ তাঁর কিতাবে কী বলেছেন? আমরা কি তা বুঝতে পেরেছি এবং মানছি?”
        </p>
      </div>

      <p>
        কুরআনের রচয়িতা কে—এই প্রশ্নের উত্তর কুরআন নিজেই দ্ব্যর্থহীনভাবে দিয়েছে। এখন আমাদের বুদ্ধিবৃত্তিক দায়িত্ব হলো, সেই দাবির আয়াতগুলো হৃদয়ঙ্গম করা এবং কুরআনের বক্তব্য দিয়েই তার শাশ্বত সত্যতা ও কার্যকারিতা যাচাই করা।
      </p>

      <div class="pt-4 border-t border-[#d4af37]/20 text-center">
        <p class="text-transparent bg-clip-text bg-gradient-to-r from-[#fbeea8] via-[#e5c365] to-[#c99a2c] font-serif text-xl sm:text-2xl font-bold">
          “কুরআনের পরিচয় শুধু মুখে স্বীকার করাই যথেষ্ট নয়; এর বক্তব্য বুঝতে হবে, যাচাই করতে হবে এবং বাস্তব জীবনে অনুসরণ করতে হবে।”
        </p>
        <div class="mt-3 text-xs font-mono text-[#d4af37]/80">
          — আলম এম. • কুরআন অন্বেষা (quraan.bd)
        </div>
      </div>
    </div>
  </div>

</div>`;

async function main() {
  console.log('🚀 Publishing article: ' + TITLE_BN);

  // 1. Update src/lib/staticArticlesMeta.ts
  const metaFilePath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaFileContent = fs.readFileSync(metaFilePath, 'utf8');

  const metaItem = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    reading_time_minutes: 6,
    views_count: 0,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_ID,
    category_ids: CATEGORY_IDS,
    tags: TAGS,
    category: {
      id: CATEGORY_ID,
      name_bn: 'কুরআনিক',
      name_en: 'Quranic',
      slug: 'quranic'
    },
    author: {
      id: AUTHOR_ID,
      name_bn: 'আলম এম.',
      name_en: 'Alam M',
      avatar_url: 'https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp'
    }
  };

  const metaJsonString = JSON.stringify(metaItem, null, 2);
  const metaInsertMarker = metaFileContent.includes('[\r\n')
    ? 'export const STATIC_ARTICLES_META = [\r\n'
    : 'export const STATIC_ARTICLES_META = [\n';

  if (!metaFileContent.includes(metaInsertMarker)) {
    throw new Error('Insert marker not found in src/lib/staticArticlesMeta.ts');
  }

  metaFileContent = metaFileContent.replace(metaInsertMarker, metaInsertMarker + '  ' + metaJsonString + ',\n');
  fs.writeFileSync(metaFilePath, metaFileContent, 'utf8');
  console.log('✅ Updated src/lib/staticArticlesMeta.ts');

  // 2. Update src/lib/staticArticlesData.ts
  const dataFilePath = path.resolve('src/lib/staticArticlesData.ts');
  let dataFileContent = fs.readFileSync(dataFilePath, 'utf8');

  const dataItem = {
    ...metaItem,
    content_bn: CONTENT_BN,
    content_en: null
  };

  const dataJsonString = '  ' + JSON.stringify(dataItem, null, 2) + ',\n';
  const dataInsertMarker = dataFileContent.includes('[\r\n')
    ? 'export const STATIC_ARTICLES = [\r\n'
    : 'export const STATIC_ARTICLES = [\n';

  if (!dataFileContent.includes(dataInsertMarker)) {
    throw new Error('Insert marker not found in src/lib/staticArticlesData.ts');
  }

  dataFileContent = dataFileContent.replace(dataInsertMarker, dataInsertMarker + dataJsonString);
  fs.writeFileSync(dataFilePath, dataFileContent, 'utf8');
  console.log('✅ Updated src/lib/staticArticlesData.ts');

  // 3. Update Cloudflare D1 Database (Remote)
  console.log('🌀 Syncing with Cloudflare D1 remote database...');
  try {
    execSync(`npx.cmd wrangler d1 execute quran-explore-db --remote --command="DELETE FROM articles WHERE id = '${ARTICLE_ID}' OR slug = '${SLUG}';"`, { stdio: 'inherit' });
  } catch (err) {
    console.warn('⚠️ Delete warning:', err.message);
  }

  // Insert into Cloudflare D1
  const sqlTempPath = path.resolve('scratch/insert-quran-author-identity-article.sql');
  const escapeSql = (str) => (str ? str.replace(/'/g, "''") : '');
  const insertSql = `INSERT INTO articles (
    id, slug, title_bn, title_en, excerpt_bn, excerpt_en, content_bn, content_en,
    cover_image_url, published, published_at, created_at, updated_at,
    reading_time_minutes, views_count, author_id, category_id, category_ids, tags
  ) VALUES (
    '${ARTICLE_ID}',
    '${SLUG}',
    '${escapeSql(TITLE_BN)}',
    '${escapeSql(TITLE_EN)}',
    '${escapeSql(EXCERPT_BN)}',
    '${escapeSql(EXCERPT_EN)}',
    '${escapeSql(CONTENT_BN)}',
    NULL,
    NULL,
    1,
    '${metaItem.published_at}',
    '${metaItem.created_at}',
    '${metaItem.updated_at}',
    6,
    0,
    '${AUTHOR_ID}',
    '${CATEGORY_ID}',
    '${JSON.stringify(CATEGORY_IDS)}',
    '${JSON.stringify(TAGS)}'
  );`;

  fs.mkdirSync(path.dirname(sqlTempPath), { recursive: true });
  fs.writeFileSync(sqlTempPath, insertSql, 'utf8');
  execSync(`npx.cmd wrangler d1 execute quran-explore-db --remote --file="${sqlTempPath}"`, { stdio: 'inherit' });
  console.log('✅ Successfully inserted into Cloudflare D1!');

  console.log(`🎉 Article published successfully at /articles/${SLUG}!`);
}

main().catch((err) => {
  console.error('❌ Error publishing article:', err);
  process.exit(1);
});

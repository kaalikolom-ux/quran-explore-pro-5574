import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = 'd5c8a910-3841-4e12-b910-dhormovsdeen5574';
const SLUG = 'dhormo-vs-deen';
const TITLE_BN = 'ধর্ম vs দ্বীন';
const TITLE_EN = 'Dharma vs Deen: Why Islam is a System, Not a Religion';
const SUBTITLE = 'আল্লাহ ইসলামকে দ্বীন বলেছেন—ধর্ম নয়: ভাষাতাত্ত্বিক, দার্শনিক ও কুরআনিক ব্যবস্থার এক গভীর তাত্ত্বিক বিশ্লেষণ';
const EXCERPT_BN = 'আল্লাহ ইসলামকে দ্বীন বলেছেন, ধর্ম নয়—অর্থাৎ ইসলাম প্রচলিত কোনো ধর্ম নয়। আরবি দ্বীন ও দিয়ানাহ শব্দের প্রকৃত বিপ্লবী অর্থ আড়াল করতে বিকৃত অনুবাদে ইংরেজিতে Religion ও বাংলায় ধর্ম রূপান্তর করা হয়েছে। সংস্কৃত মূলের ধর্ম বনাম আরবি মূলের দ্বীন-এর ভাষাতাত্ত্বিক ও প্রাতিষ্ঠানিক ব্যবধান নিয়ে আলম এম.-এর অনুসন্ধানী গবেষণা।';
const EXCERPT_EN = 'Allah termed Islam as Deen, not Dharma or mere religion. An incisive ontological and linguistic inquiry by Alam M analyzing the profound distinction between Sanskrit Dharma, Western Religion, and the all-encompassing Quranic sovereignty of Deen.';

const AUTHOR_ID = '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'; // আলম এম.
const CATEGORY_ID = '9397b0e6-f196-47a1-80bd-fdfc98f82015'; // কুরআনিক
const RESEARCH_CATEGORY_ID = 'e5a19d08-41fb-489d-905e-88c9f52a71b2'; // গবেষণা
const CATEGORY_IDS = [CATEGORY_ID, RESEARCH_CATEGORY_ID];

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'ধর্ম vs দ্বীন',
  'দ্বীন',
  'দাইন',
  'জীবনব্যবস্থা',
  'আলম এম.',
  'কুরআন অন্বেষা'
];

const CONTENT_BN = `<div class="space-y-10 text-gray-200 leading-relaxed font-serif text-lg selection:bg-[#d4af37]/30 selection:text-white">

  <!-- Executive Research Summary Card -->
  <div class="relative overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-gradient-to-br from-[#121824] via-[#0d121c] to-[#080b11] p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
    <div class="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#d4af37]/10 blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#8c6d23]/10 blur-2xl pointer-events-none"></div>
    
    <div class="relative z-10 space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold tracking-wider uppercase bg-[#d4af37]/15 text-[#f5e1a4] border border-[#d4af37]/30">
          <span class="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
          তাত্ত্বিক ও পরিভাষাগত বিশ্লেষণ
        </span>
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans font-medium bg-[#1e293b]/80 text-gray-300 border border-gray-700/60">
          কুরআনিক ও গবেষণা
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
          আল্লাহ ইসলামকে ‘দ্বীন’ বলেছেন — ‘ধর্ম’ নয়; অর্থাৎ ইসলাম প্রচলিত কোনো ধর্ম নয়।
        </p>
        <p>
          প্রকৃতপক্ষে, আরবি <strong>'দ্বীন' (دِين)</strong> বা <strong>'দিয়ানাহ' (دِيَانَة)</strong> শব্দ দুটির অন্তর্নিহিত সর্বাত্মক আইনগত ও প্রাতিষ্ঠানিক অর্থ সাধারণ মানুষের দৃষ্টিভঙ্গি থেকে আড়াল করতে মানুষরূপী ইবলিস বিকৃত অনুবাদ হিসেবে ইংরেজিতে <em>'Religion'</em> ও বাংলায় <em>'ধর্ম'</em> বানিয়ে প্রচার করে আসছে।
        </p>
      </div>
    </div>
  </div>

  <!-- Section 1: দার্শনিক ও ভাষাতাত্ত্বিক পর্যালোচনা -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">১</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        সূক্ষ্ম ও দার্শনিক দৃষ্টিকোণ থেকে শব্দের স্বরূপ
      </h2>
    </div>

    <p class="text-gray-200">
      কোনো ধারণাকে সংকীর্ণ বা বিকৃত করার সবচেয়ে কার্যকর উপায় হলো তার মূল পরিভাষাকে পরিবর্তন করে ভিন্ন অর্থবোধক শব্দে প্রতিস্থাপন করা। 'দ্বীন' এবং 'ধর্ম' শব্দ দুটির মূল ব্যুৎপত্তি ও দার্শনিক পটভূমি লক্ষ করলেই এই পার্থক্য উন্মোচিত হয়:
    </p>

    <!-- Side-by-side Comparative Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
      
      <!-- Dharma Card -->
      <div class="rounded-xl border border-orange-500/30 bg-[#171212]/80 p-6 space-y-4">
        <div class="flex items-center justify-between border-b border-orange-500/20 pb-3">
          <span class="text-xl font-bold font-sans text-orange-300">‘ধর্ম’ (Dharma)</span>
          <span class="text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-300 font-sans border border-orange-500/30">সংস্কৃত মূল</span>
        </div>
        <div class="space-y-3 text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
          <p>
            সংস্কৃত <strong>'ধৃ' (धृ)</strong> ধাতু থেকে 'ধর্ম' শব্দের উৎপত্তি—যার আক্ষরিক ও প্রাচীন অর্থ হলো: <em>“যা ধারণ করা হয়”</em>, স্বভাব, গুণ বা সত্তার অন্তর্গত বৈশিষ্ট্য।
          </p>
          <div class="p-3 rounded-lg bg-[#241717] border border-orange-500/20 text-xs sm:text-sm text-gray-300">
            <strong>দৃষ্টান্ত:</strong> যেমন আগুনের ধর্ম পোড়ানো, জলের ধর্ম শীতলতা, লোহার ধর্ম কঠিনতা। এটি কোনো আইন বা বিচারিক আনুগত্য নয়, বরং বস্তুর সহজাত স্বভাব।
          </div>
          <p>
            পরবর্তীতে মানবসমাজে এটি নির্দিষ্ট ব্যক্তিগত বিশ্বাস, উপাসনা, পূজা-অর্চনা বা নৈতিক আচারের বৃত্তে সীমাবদ্ধ হয়ে যায়। এখানে কোনো সামগ্রিক রাষ্ট্রীয় সার্বভৌমত্ব বা বিচারব্যবস্থার বাধ্যবাধকতা নেই।
          </p>
        </div>
      </div>

      <!-- Deen Card -->
      <div class="rounded-xl border border-[#d4af37]/40 bg-[#121926]/90 p-6 space-y-4 shadow-lg">
        <div class="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
          <span class="text-xl font-bold font-sans text-[#f5e1a4]">‘দ্বীন’ (Deen)</span>
          <span class="text-xs px-2.5 py-1 rounded bg-[#d4af37]/15 text-[#f5e1a4] font-sans border border-[#d4af37]/30">আরবি শব্দমূল</span>
        </div>
        <div class="space-y-3 text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
          <p>
            আরবি <strong>দাল-ইয়া-নূন (د ي ن)</strong> ধাতু থেকে 'দ্বীন' শব্দের উৎপত্তি—যার অর্থ কেবল বিশ্বাস নয়; বরং <em>আইন, শাসন, সার্বভৌমত্ব, চুক্তি, বিচার, হিসাব এবং নিঃশর্ত আনুগত্যের এক পরিপূর্ণ জীবনব্যবস্থা</em>।
          </p>
          <div class="p-3 rounded-lg bg-[#182333] border border-[#d4af37]/20 text-xs sm:text-sm text-gray-300">
            <strong>কুরআনিক প্রয়োগ:</strong> আরবিতে <em>‘দাইন’ (দেনা/ঋণ)</em>, <em>‘মাদীনাহ’ (আইন পরিচালিত নগরী)</em>, <em>‘মালেক’ ও ‘হিসাব’</em> একই মূল থেকে আগত।
          </div>
          <p>
            দ্বীন কোনো উপাসনালয়ের ৪ দেয়ালে বন্দি উপাসনা নয়; এটি আদালত, অর্থনীতি, পরিবার, রাজনীতি এবং সমগ্র জীবনের সর্বাত্মক ঐশী সংবিধান।
          </p>
        </div>
      </div>

    </div>
  </section>

  <!-- Section 2: কুরআনের আলোকে ‘দ্বীন’ শব্দের পরিষ্কার সাক্ষ্য -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">২</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনের দৃষ্টিতে ‘দ্বীন’ মানেই আইন ও জীবনবিধান
      </h2>
    </div>

    <p class="text-gray-200">
      কুরআন মাজীদে ‘দ্বীন’ শব্দটিকে কেবল উপাসনা বা আনুষ্ঠানিকতার অর্থে ব্যবহার করা হয়নি। কুরআন নিজেই দ্বীনের অর্থ আইন ও শাসনব্যবস্থা হিসেবে প্রতিষ্ঠিত করেছে:
    </p>

    <!-- Quran Ayah 12:76 Callout Box -->
    <div class="rounded-2xl border border-[#d4af37]/40 bg-gradient-to-b from-[#131b26] to-[#0a0e14] p-5 sm:p-7 shadow-lg space-y-4">
      <div class="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
        <span class="text-xs sm:text-sm font-sans tracking-wide uppercase text-[#f5e1a4] font-semibold">
          সূরা ইউসুফ ১২:৭৬ — ‘দ্বীন’ শব্দের আইনগত প্রয়োগ
        </span>
        <span class="text-xs font-sans text-gray-400 bg-[#1e293b] px-2.5 py-1 rounded-md border border-gray-700">
          সূরা ১২, আয়াত ৭৬
        </span>
      </div>

      <div class="text-center py-2">
        <p class="text-2xl sm:text-3xl font-serif text-[#fbeea8] leading-loose dir-rtl" dir="rtl">
          مَا كَانَ لِيَأْخُذَ أَخَاهُ فِي دِينِ الْمَلِكِ إِلَّا أَن يَشَاءَ اللَّهُ
        </p>
        <p class="text-sm font-sans text-gray-400 mt-2 italic">
          মা কানা লি-ইয়া’খুজা আখাহু ফী দীনিল মালিকি ইল্লা আইঁ ইয়াশা-আল্লাহ।
        </p>
      </div>

      <div class="bg-[#0b0f16] rounded-xl p-4 border border-gray-800 space-y-2">
        <div class="text-xs font-sans uppercase tracking-wider text-gray-400 font-semibold">অনুবাদ:</div>
        <p class="text-gray-100 font-sans text-base sm:text-lg font-medium">
          “রাজার আইনে (দীনিল মালিক) সে তার ভাইকে বন্দি রাখতে পারত না, যদি না আল্লাহ ইচ্ছা করতেন।”
        </p>
      </div>

      <p class="text-sm sm:text-base text-gray-300 font-sans pt-2">
        লক্ষ করুন, মিশরের পৌত্তলিক বাদশার যে রাষ্ট্রীয় দণ্ডবিধি ও আইনি সংবিধান ছিল, কুরআন তাকে স্পষ্টভাবে বলেছে <strong class="text-[#f5e1a4]">“দীনিল মালিক” (دِينِ الْمَلِكِ) বা রাজার দ্বীন / রাজার আইন</strong>। এখানে দ্বীন কোনো নামায-রোযা বা আধ্যাত্মিক সাধনা নয়; এটি স্পষ্টতই রাষ্ট্রীয় ও আইনি শাসনব্যবস্থা।
      </p>
    </div>

    <!-- Quran Ayah 3:19 Callout -->
    <div class="rounded-xl border border-gray-800 bg-[#131a26] p-5 space-y-3">
      <div class="flex items-center justify-between text-xs font-sans text-gray-400 border-b border-gray-800 pb-2">
        <span class="text-[#f5e1a4] font-semibold">সূরা আলে-ইমরান ৩:১৯</span>
        <span class="font-serif dir-rtl" dir="rtl">إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ</span>
      </div>
      <p class="text-gray-100 font-sans text-base sm:text-lg">
        “নিশ্চয়ই আল্লাহর নিকট একমাত্র দ্বীন হলো ইসলাম।”
      </p>
      <p class="text-gray-300 text-sm font-sans">
        অর্থাৎ সমগ্র অস্তিত্বের জন্য আল্লাহর আনুগত্যের বিধান ও জীবনপদ্ধতিই একমাত্র গ্রহণযোগ্য ব্যবস্থা। একে কোনো আঞ্চলিক বা সংকীর্ণ ধর্মবিশ্বাসের ছাঁচে ফেলা চরম বিভ্রান্তি।
      </p>
    </div>
  </section>

  <!-- Section 3: ইবলিসি কৌশলের স্বরূপ উন্মোচন -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-300 font-bold text-sm">৩</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#fbeea8] tracking-tight">
        ইসলামকে ‘ধর্ম’ হিসেবে চিহ্নিত করা: একটি সুপরিকল্পিত ইবলিসি কৌশল
      </h2>
    </div>

    <div class="border-l-4 border-red-500/60 bg-[#1f1214]/70 p-5 rounded-r-xl space-y-3">
      <h3 class="text-lg font-bold font-sans text-red-300">কেন এটি ইবলিসি প্রতারণা?</h3>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        ইসলামকে যখন ‘ধর্ম’ (Religion) হিসেবে ব্র্যান্ডিং করা হয়, তখন মানবমনস্তত্ত্বে এক ভয়ানক পরিবর্তন ঘটে:
      </p>
      <ul class="list-disc list-inside space-y-2 text-gray-300 text-sm sm:text-base pl-2">
        <li>মানুষ ভাবতে শুরু করে ইসলাম কেবল নামায, রোযা, তাসবীহ আর দোয়া-দরূদের মধ্যে সীমাবদ্ধ কিছু আনুষ্ঠানিক উপাসনা।</li>
        <li>এর ফলে রাষ্ট্রনীতি, রাজনীতি, অর্থনীতি, ব্যাংকিং, আদালত ও আন্তর্জাতিক সম্পর্ক থেকে ইসলামকে নির্বাসিত করা সহজ হয়ে যায়।</li>
        <li>মানুষ বিশ্বাস করতে শুরু করে যে পার্থিব জীবন পরিচালিত হবে মানুষের তৈরি মনগড়া ব্যবস্থায়, আর আখেরাতের জন্য কিছু আনুষ্ঠানিক পূজা-অর্চনার নাম ইসলাম।</li>
      </ul>
    </div>

    <p class="text-gray-200">
      এই বিকৃতির মাধ্যমে দ্বীনের মেরুদণ্ড ভেঙে ফেলা হয়। অথচ কুরআনিক পরিভাষায় ইসলাম কোনো উপাসক দলের দলবাজি নয়, বরং <strong>একটি সার্বভৌম জীবনবিধান</strong>—যার অধীনে সমাজ, অর্থনীতি, আইন এবং মানুষের সমগ্র অস্তিত্বকে আল্লাহর হুকুমের সামনে আত্মসমর্পণ করতে হয়।
    </p>
  </section>

  <!-- Section 4: তুলনামূলক তুল্যমূল্য ছক -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৪</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        এক নজরে পার্থক্য: প্রচলিত ধর্ম বনাম কুরআনিক দ্বীন
      </h2>
    </div>

    <div class="overflow-x-auto rounded-xl border border-gray-800 bg-[#0c1017]">
      <table class="w-full text-left text-sm sm:text-base border-collapse font-sans">
        <thead>
          <tr class="bg-[#161f2e] text-[#f5e1a4] border-b border-gray-800">
            <th class="p-4 sm:p-5 font-bold uppercase tracking-wider text-xs">প্যারামিটার</th>
            <th class="p-4 sm:p-5 font-bold uppercase tracking-wider text-xs text-orange-300">প্রচলিত ধর্ম (Religion / Dharma)</th>
            <th class="p-4 sm:p-5 font-bold uppercase tracking-wider text-xs text-[#f5e1a4]">কুরআনিক দ্বীন (Deen)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-800/70">
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">১. পরিধি ও ক্ষেত্র</td>
            <td class="p-4 sm:p-5 text-gray-300">ব্যক্তিক বিশ্বাস, উপাসনালয়ের আনুষ্ঠানিকতা ও আচার-রীতিতে সীমাবদ্ধ।</td>
            <td class="p-4 sm:p-5 text-gray-300">ব্যক্তি, পরিবার, অর্থনীতি, সমাজ, আদালত ও রাষ্ট্রসহ জীবনের প্রতিটি অঙ্গন।</td>
          </tr>
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">২. সার্বভৌমত্ব</td>
            <td class="p-4 sm:p-5 text-gray-300">ধর্মনিরপেক্ষ ব্যবস্থার অধীনে পরিচালিত; রাষ্ট্রীয় আইনের কাছে নত।</td>
            <td class="p-4 sm:p-5 text-gray-300">এককভাবে আল্লাহর সার্বভৌমত্ব (হুকম) ও ঐশী বিধানের চূড়ান্ত কর্তৃত্ব।</td>
          </tr>
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">৩. আনুগত্যের ধরণ</td>
            <td class="p-4 sm:p-5 text-gray-300">ঐচ্ছিক আধ্যাত্মিক চর্চা; জাগতিক শাসনের প্রশ্নে নিষ্ক্রিয়।</td>
            <td class="p-4 sm:p-5 text-gray-300">নিঃশর্ত আত্মসমর্পণ ও দায়িত্বশীল জবাবদিহিতার সক্রিয় বিধান।</td>
          </tr>
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">৪. ঐতিহাসিক উদ্দেশ্য</td>
            <td class="p-4 sm:p-5 text-gray-300">আধ্যাত্মিক সান্ত্বনা ও কিছু সামাজিক রীতিনীতি রক্ষা করা।</td>
            <td class="p-4 sm:p-5 text-gray-300">ইনসাফ, সুবিচার ও যাবতীয় তাগুতী শোষণের মূলোৎপাটন করে ন্যায় প্রতিষ্ঠা।</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- Synthesis Box -->
  <div class="rounded-2xl border border-[#d4af37]/50 bg-gradient-to-br from-[#182130] via-[#101722] to-[#0a0f17] p-6 sm:p-8 space-y-5 shadow-2xl">
    <div class="flex items-center gap-3 border-b border-[#d4af37]/20 pb-4">
      <span class="text-2xl">⚖️</span>
      <h3 class="text-xl sm:text-2xl font-bold font-sans text-[#fbeea8]">
        সারসংক্ষেপ: ইসলামের দৃষ্টিতে দ্বীন
      </h3>
    </div>

    <div class="space-y-4 text-gray-200 font-sans text-base sm:text-lg leading-relaxed">
      <p>
        ইসলামের দৃষ্টিতে ‘দ্বীন’ মানে নিছক প্রচলিত কোনো ‘ধর্ম’ নয়, বরং একটি <strong class="text-[#f5e1a4]">পরিপূর্ণ ও সামগ্রিক জীবনবিধান</strong>। 
      </p>
      
      <div class="p-4 rounded-xl bg-[#0b0f16]/80 border border-[#d4af37]/30 text-center">
        <p class="text-[#f5e1a4] font-serif text-lg sm:text-xl font-medium">
          “দ্বীনকে ধর্ম বানিয়ে ফেলা মানে তার প্রাণ কেড়ে নিয়ে কেবল একটি খোলস অবশিষ্ট রাখা। সময় এসেছে এই ইবলিসি চক্রান্তের বেড়াজাল ছিন্ন করে কুরআন নির্দেশিত পূর্ণাঙ্গ দ্বীনে ফিরে আসার।”
        </p>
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
    published_at: '2026-11-15T00:25:00.000Z',
    created_at: '2026-11-15T00:25:00.000Z',
    updated_at: '2026-11-15T00:25:00.000Z',
    reading_time_minutes: 5,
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
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --command="DELETE FROM articles WHERE id = '${ARTICLE_ID}' OR slug = '${SLUG}';"`, { stdio: 'inherit' });

  // Insert into Cloudflare D1
  const sqlTempPath = path.resolve('scratch/insert-dhormo-vs-deen-article.sql');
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
    '2026-11-15T00:25:00.000Z',
    '2026-11-15T00:25:00.000Z',
    '2026-11-15T00:25:00.000Z',
    5,
    0,
    '${AUTHOR_ID}',
    '${CATEGORY_ID}',
    '${JSON.stringify(CATEGORY_IDS)}',
    '${JSON.stringify(TAGS)}'
  );`;

  fs.writeFileSync(sqlTempPath, insertSql, 'utf8');
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --file="${sqlTempPath}"`, { stdio: 'inherit' });
  console.log('✅ Successfully inserted into Cloudflare D1!');

  console.log(`🎉 Article published successfully at /articles/${SLUG}!`);
}

main().catch((err) => {
  console.error('❌ Error publishing article:', err);
  process.exit(1);
});

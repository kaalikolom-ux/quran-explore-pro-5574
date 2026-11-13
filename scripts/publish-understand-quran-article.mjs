import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = 'c7a10982-4123-4e89-9a10-understandquran5574';
const SLUG = 'do-we-really-want-to-understand-the-quran-or-just-believe';
const TITLE_BN = 'কুরআনকে কি আমরা সত্যিই বুঝতে চাই, নাকি শুধু বিশ্বাস করেই সন্তুষ্ট?';
const TITLE_EN = 'Do We Really Want to Understand the Quran, or Are We Content Just to Believe?';
const SUBTITLE = 'বিবেক, যুক্তি, ভাষা ও চিন্তার আলোকে কুরআন অনুধাবনের এক বুদ্ধিবৃত্তিক যাত্রা';
const EXCERPT_BN = 'আমরা কি সত্যিই কুরআন বুঝতে চাই, নাকি প্রজন্মের পর প্রজন্ম ধরে প্রচলিত অনুবাদ ও ধারণা প্রশ্নহীনভাবে গ্রহণ করেই নিজেদের সন্তুষ্ট রাখি? আহলে আকল, ফুরকান, শব্দমূলের ব্যুৎপত্তি, কিতাবের ব্যাপকতা, গায়েব, সিজদা ও মানবিক সহাবস্থানের গভীর অনুসন্ধানে আলম এম.-এর এক অনবদ্য বুদ্ধিবৃত্তিক গবেষণা।';
const EXCERPT_EN = 'Do we truly seek to comprehend the Quran, or merely inherit dogmatic interpretations without intellectual reflection? An in-depth contemplative study by Alam M exploring Ahl al-Aql, Furqan, root-level semantics, the holistic nature of Kitab, and human coexistence beyond sectarian labels.';

const AUTHOR_ID = '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'; // আলম এম.
const CATEGORY_ID = '9397b0e6-f196-47a1-80bd-fdfc98f82015'; // কুরআনিক
const RESEARCH_CATEGORY_ID = 'e5a19d08-41fb-489d-905e-88c9f52a71b2'; // গবেষণা
const CATEGORY_IDS = [CATEGORY_ID, RESEARCH_CATEGORY_ID];

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'আহলে আকল',
  'ফুরকান',
  'শব্দমূল',
  'কিতাব',
  'সিজদা',
  'গায়েব',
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
          তাত্ত্বিক ও বুদ্ধিবৃত্তিক অনুসন্ধান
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
        <p>
          আমরা কি সত্যিই কুরআন বুঝতে চাই? নাকি প্রজন্মের পর প্রজন্ম ধরে প্রচলিত অনুবাদ, ব্যাখ্যা ও ধারণাগুলো প্রশ্নহীনভাবে গ্রহণ করেই নিজেদের জ্ঞানী মনে করি? কখনো কি নিজেকে প্রশ্ন করেছি, যে বিশ্বাসকে আমি সত্য বলে মেনে নিয়েছি, তা কি আমার নিজস্ব যুক্তি, বিবেক ও উপলব্ধির পরীক্ষায় উত্তীর্ণ হয়েছে?
        </p>
        <p>
          কুরআনকে ভালোবাসা আর কুরআনের বক্তব্য গভীরভাবে উপলব্ধি করা কি একই বিষয়? কুরআনের প্রতি ভালোবাসা থাকলেই কি তার প্রতিটি বক্তব্যের তাৎপর্য আমাদের কাছে পরিষ্কার হয়ে যায়? এই প্রশ্নগুলো থেকেই শুরু হতে পারে কুরআন অনুধাবনের এক আন্তরিক ও বুদ্ধিবৃত্তিক যাত্রা। আর এই যাত্রার কেন্দ্রে রয়েছে একটি অতীব গুরুত্বপূর্ণ ধারণা: <strong class="text-[#f5e1a4] font-semibold">আহলে আকল (أَهْلُ الْعَقْلِ)</strong>।
        </p>
      </div>
    </div>
  </div>

  <!-- Section 1: আহলে আকল: যারা চিন্তা করতে শেখে -->
  <section class="space-y-5 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">১</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        আহলে আকল: যারা চিন্তা করতে শেখে
      </h2>
    </div>

    <p class="text-gray-200">
      <strong class="text-[#f5e1a4]">আহলে আকল</strong> বলতে এমন মানুষদের বোঝানো হচ্ছে, যারা চিন্তা করে, পর্যবেক্ষণ করে, প্রশ্ন করে এবং নিজের উপলব্ধি ও যুক্তির সাহায্যে সত্যকে জানার চেষ্টা করে।
    </p>

    <p class="text-gray-200">
      এখানে আহলে আকল কোনো বিশেষ শিক্ষাপ্রতিষ্ঠানের সনদধারী কিংবা নির্দিষ্ট কোনো শিক্ষকের অনুসারীদের বোঝায় না। বরং যে কেউ নিজের বিচারবুদ্ধি প্রয়োগ করে কোনো বিষয় বুঝতে আগ্রহী, সে-ই এই অনুসন্ধানের অংশ হতে পারে।
    </p>

    <div class="rounded-xl border border-[#d4af37]/30 bg-[#141b27] p-5 space-y-3">
      <h3 class="text-lg font-bold font-sans text-[#f5e1a4] flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-[#d4af37]"></span>
        আকলের কাজ ও পরিমাপের যথার্থতা
      </h3>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        মানুষকে চিন্তা ও বিচার করার যে সামর্থ্য দেওয়া হয়েছে, সেটিই আকল। তবে আকলের কাজ কেবল নিজের মনে উদিত কোনো ধারণাকে সত্য বলে ঘোষণা করা নয়। কোনো চিন্তা মাথায় এলেই সেটি সত্য হয়ে যায় না। কোনো অন্তর্দৃষ্টি বা উপলব্ধি অনুভব করলেই সেটিকে চূড়ান্ত সত্য হিসেবে গ্রহণ করা যায় না।
      </p>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        যেমন কোনো পরিমাপক যন্ত্র দিয়ে কিছু পরিমাপ করতে হলে প্রথমে জানতে হয় কী পরিমাপ করা হচ্ছে, তেমনি আকল দিয়ে কোনো ধারণা, বিশ্বাস কিংবা উপলব্ধির যথার্থতা যাচাই করতে হয়।
      </p>
    </div>

    <p class="text-gray-200">
      এখানেই আসে <strong class="text-[#f5e1a4]">ফুরকান (فُرْقَان)</strong>-এর প্রসঙ্গ। সত্য ও মিথ্যা, সঠিক ও ভুলের মধ্যে পার্থক্য নির্ণয় করার সামর্থ্য ও প্রচেষ্টা। অন্যের বক্তব্য শোনা, তথ্য সংগ্রহ করা কিংবা কোনো বিশিষ্ট ব্যক্তির মতামত জানা অবশ্যই জ্ঞান অর্জনের অংশ। কিন্তু অন্যের কাছ থেকে তথ্য সংগ্রহ করা আর নিজে চিন্তা করতে শেখা এক বিষয় নয়। আহলে আকলের পথ হলো শেখা তথ্যের ওপর নিজের চিন্তা ও বিচারবুদ্ধি প্রয়োগ করা।
    </p>
  </section>

  <!-- Section 2: কুরআন অনুধাবনে ভাষা, ব্যাকরণ ও শব্দমূলের গুরুত্ব -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">২</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআন অনুধাবনে ভাষা, ব্যাকরণ ও শব্দমূলের গুরুত্ব
      </h2>
    </div>

    <p class="text-gray-200">
      প্রচলিত কুরআন অনুবাদ পড়তে গিয়ে অনেক সময় এমন কিছু অর্থ সামনে আসে, যেগুলো পাঠকের কাছে সহজে বোধগম্য হয় না। তখন একটি প্রশ্ন তৈরি হয়: সমস্যা কি কুরআনের বক্তব্যে, নাকি আমাদের ব্যবহৃত অনুবাদ ও ব্যাখ্যায়?
    </p>

    <div class="border-l-4 border-[#d4af37] bg-[#1a2333]/70 p-4 rounded-r-xl">
      <p class="text-[#fbeea8] font-sans font-medium">
        কুরআন ভুল হতে পারে না, কিন্তু মানুষের অনুবাদ ও ব্যাখ্যায় ভুল থাকার সম্ভাবনা সবসময় রয়েছে। এই মৌলিক উপলব্ধি থেকেই মূল আরবি ভাষা শেখার প্রয়োজনীয়তা অনুভূত হয়।
      </p>
    </div>

    <p class="text-gray-200">
      আরবি শেখার শুরুতেই একটি গুরুত্বপূর্ণ বিষয় সামনে আসে: একটি শব্দমূল বা <em>Root</em> থেকে একাধিক শব্দ গঠিত হতে পারে। শব্দগুলোর গঠন ভিন্ন হলেও তাদের মধ্যে অর্থগত অভ্যন্তরীণ সম্পর্ক থাকতে পারে। এই বিষয়টি কুরআনের শব্দ বোঝার ক্ষেত্রে নতুন অনুসন্ধানের পথ খুলে দেয়। তখন কোনো শব্দের প্রচলিত অনুবাদ জানার পাশাপাশি তার মূল ধাতু, শব্দগঠন, ব্যাকরণ এবং কুরআনের অন্যান্য স্থানে ব্যবহারের ধরনও বিবেচনা করা প্রয়োজন হয়ে পড়ে।
    </p>

    <!-- Quran Ayah 1:2 Callout Box -->
    <div class="rounded-2xl border border-[#d4af37]/40 bg-gradient-to-b from-[#131b26] to-[#0a0e14] p-5 sm:p-7 shadow-lg space-y-4">
      <div class="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
        <span class="text-xs sm:text-sm font-sans tracking-wide uppercase text-[#f5e1a4] font-semibold">
          উদাহরণ: সূরা আল-ফাতিহা ১:২
        </span>
        <span class="text-xs font-sans text-gray-400 bg-[#1e293b] px-2.5 py-1 rounded-md border border-gray-700">
          সূরা ১, আয়াত ২
        </span>
      </div>

      <div class="text-center py-2">
        <p class="text-2xl sm:text-3xl font-serif text-[#fbeea8] leading-loose dir-rtl" dir="rtl">
          الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
        </p>
        <p class="text-sm font-sans text-gray-400 mt-2 italic">
          আলহামদু লিল্লাহি রব্বিল আলামিন।
        </p>
      </div>

      <div class="bg-[#0b0f16] rounded-xl p-4 border border-gray-800 space-y-2">
        <div class="text-xs font-sans uppercase tracking-wider text-gray-400 font-semibold">প্রচলিত অনুবাদ:</div>
        <p class="text-gray-200 font-sans text-base">
          “সমস্ত প্রশংসা আল্লাহর জন্য, যিনি সকল জগতের প্রতিপালক।”
        </p>
      </div>

      <div class="text-sm sm:text-base text-gray-300 font-sans space-y-2 pt-2">
        <p>
          কিন্তু এখানে ব্যবহৃত <strong class="text-[#f5e1a4]">হামদ (حمد)</strong> এবং এর সঙ্গে সম্পর্কিত <em>মুহাম্মদ, হামিদ ও মাহমুদ</em> শব্দগুলোর অর্থগত সম্পর্ক নিয়ে অনুসন্ধানের গভীর সুযোগ রয়েছে।
        </p>
        <p>
          একইভাবে <strong class="text-[#f5e1a4]">আলামিন (الْعَالَمِينَ)</strong> শব্দটির সঙ্গে <em>ইলম (জ্ঞান), উলুম, তালিম, মালুমাত, আলিম ও মুয়াল্লিম</em>-এর মতো শব্দগুলোর অর্থগত সম্পর্ক নিয়েও প্রশ্ন উত্থাপন করা যায়।
        </p>
      </div>
    </div>
  </section>

  <!-- Section 3: অভিধান কি সব সময় চূড়ান্ত প্রমাণ? -->
  <section class="space-y-5 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৩</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        অভিধান কি সব সময় চূড়ান্ত প্রমাণ?
      </h2>
    </div>

    <p class="text-gray-200">
      শব্দের অর্থ জানার জন্য আমরা সাধারণত বিভিন্ন অভিধানের ওপর নির্ভর করি। আরবি ভাষার ক্ষেত্রেও <em>লিসানুল আরব</em> বা <em>তাজুল আরূস</em>-এর মতো সুবিশাল সংকলনগুলো গবেষকদের প্রধান সহায়িকা হিসেবে ব্যবহৃত হয়।
    </p>

    <p class="text-gray-200">
      কিন্তু প্রশ্ন হলো: এসব অভিধান কি কুরআনের শব্দ বোঝার জন্য চূড়ান্ত ও অভ্রান্ত মানদণ্ড?
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <div class="rounded-xl border border-gray-800 bg-[#131924] p-5 space-y-2">
        <h4 class="text-base font-bold font-sans text-[#f5e1a4]">১. ঐতিহাসিক সময়ের ব্যবধান</h4>
        <p class="text-gray-300 text-sm leading-relaxed">
          বেশিরভাগ আরবি অভিধান সংকলিত হয়েছে কুরআন নাজিলের প্রায় দেড়শ থেকে দুইশ বছর পর। সময়ের আবর্তে ভাষার ব্যবহার এবং শব্দের ভাবার্থ পরিবর্তিত হওয়া একটি সাধারণ ভাষাতাত্ত্বিক সত্য।
        </p>
      </div>
      <div class="rounded-xl border border-gray-800 bg-[#131924] p-5 space-y-2">
        <h4 class="text-base font-bold font-sans text-[#f5e1a4]">২. সামাজিক ও ধর্মীয় প্রভাব</h4>
        <p class="text-gray-300 text-sm leading-relaxed">
          সংকলকদের নিজস্ব ধর্মীয় বিশ্বাস, প্রচলিত সামাজিক ধারণা ও রাজনৈতিক বাস্তবতার প্রভাব সংকলিত অর্থগুলোতে পড়ে থাকতে পারে। তাই অভিধান মূল্যবান হলেও তা অন্ধভাবে চূড়ান্ত প্রমাণ হিসেবে বিবেচিত হতে পারে না।
        </p>
      </div>
    </div>

    <!-- Fitnah Example Box -->
    <div class="rounded-xl border border-[#d4af37]/30 bg-[#161d2b] p-5 space-y-3">
      <div class="text-xs font-sans uppercase tracking-wider text-[#f5e1a4] font-semibold flex items-center gap-2">
        <span>শব্দার্থ পরিবর্তনের দৃষ্টান্ত:</span>
        <span class="px-2 py-0.5 rounded bg-[#d4af37]/20 text-[#f5e1a4] font-serif text-sm">ফিতনা (فِتْنَة)</span>
      </div>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        আজকের প্রচলিত সমাজে “ফিতনা” বলতে সাধারণত দাঙ্গা, ফ্যাসাদ বা বিশৃঙ্খলা বোঝানো হয়। কিন্তু মূল আরবিতে ফিতনা শব্দের আদি অর্থ ছিল <em>আগুনে সোনা পুড়িয়ে খাঁটি ও ভেজালের পার্থক্য পরীক্ষা করা</em>। অর্থাৎ ফিতনা মূলত একটি <strong class="text-[#f5e1a4]">পরীক্ষা বা যাচাইকরণ প্রক্রিয়া</strong>।
      </p>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        এই দৃষ্টান্ত স্পষ্ট করে দেয় যে, কোনো শব্দের কুরআনিক তাৎপর্য বুঝতে হলে প্রচলিত ধারণা বা শুধু অভিধানের অর্থের ওপর নির্ভর না করে কুরআনের অভ্যন্তরীণ সামগ্রিক প্রসঙ্গের আলোকে শব্দটিকে বিশ্লেষণ করা কতটা আবশ্যক।
      </p>
    </div>
  </section>

  <!-- Section 4: কিতাব কি কেবল মুদ্রিত একটি গ্রন্থ? -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৪</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কিতাব কি কেবল মুদ্রিত একটি গ্রন্থ?
      </h2>
    </div>

    <p class="text-gray-200">
      কুরআনে বারবার <strong class="text-[#f5e1a4]">কিতাব (كِتَاب)</strong> শব্দটি ব্যবহৃত হয়েছে। সাধারণত আমরা কিতাব বলতে কাগজের পাতায় মুদ্রিত কোনো বই বা বাইন্ডিং করা গ্রন্থকে বুঝি।
    </p>

    <!-- Quran Ayah 2:1-2 Callout -->
    <div class="rounded-2xl border border-[#d4af37]/40 bg-gradient-to-b from-[#131b26] to-[#0a0e14] p-5 sm:p-7 shadow-lg space-y-3">
      <div class="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
        <span class="text-xs sm:text-sm font-sans tracking-wide uppercase text-[#f5e1a4] font-semibold">
          সূরা আল-বাকারা ২:১-২
        </span>
        <span class="text-xs font-sans text-gray-400 bg-[#1e293b] px-2.5 py-1 rounded-md border border-gray-700">
          সূরা ২, আয়াত ১-২
        </span>
      </div>

      <div class="text-center py-2">
        <p class="text-2xl sm:text-3xl font-serif text-[#fbeea8] leading-loose dir-rtl" dir="rtl">
          الم * ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ
        </p>
        <p class="text-sm font-sans text-gray-400 mt-2 italic">
          আলিফ-লাম-মীম। জালিকাল কিতাবু লা রইবা ফীহি হুদাল লিল মুত্তাকীন।
        </p>
      </div>

      <div class="bg-[#0b0f16] rounded-xl p-4 border border-gray-800 space-y-1">
        <div class="text-xs font-sans uppercase tracking-wider text-gray-400 font-semibold">প্রচলিত অনুবাদ:</div>
        <p class="text-gray-200 font-sans text-base">
          “এই সেই কিতাব, যাতে কোনো সন্দেহ নেই; এটি মুত্তাকীদের জন্য পথপ্রদর্শক।”
        </p>
      </div>
    </div>

    <p class="text-gray-200">
      কিন্তু গভীরভাবে চিন্তা করলে একটি ঐতিহাসিক সত্য সামনে আসে: কুরআন নাজিলের সময় আজকের মতো মুদ্রিত বই আকারে কোনো কিতাব মানুষের হাতে ছিল না। তাহলে সেখানে <em class="text-[#f5e1a4]">“জালিকাল কিতাব” (সেই কিতাব)</em> বলে কোন বিষয়ের প্রতি ইঙ্গিত করা হয়েছিল?
    </p>

    <div class="rounded-xl border border-gray-800 bg-[#131924] p-5 space-y-3 text-sm sm:text-base">
      <h3 class="text-base font-bold font-sans text-[#f5e1a4]">শব্দমূল কা-তা-বা (ك ت ب) এর ভাষাতাত্ত্বিক গভীরতা</h3>
      <p class="text-gray-300 leading-relaxed">
        আরবিতে <strong class="text-[#f5e1a4]">কা-তা-বা (ك ت ب)</strong> মূলের অর্থ কেবল লেখালেখি নয়; বরং কোনো কিছুকে একত্র করা, সংকলন করা, নির্দিষ্ট নিয়ম বা বিধান আকারে সংরক্ষণ করা এবং ধারণের উপযুক্ত পাত্রে সাজানো।
      </p>
      <p class="text-gray-300 leading-relaxed">
        এই অর্থে কিতাব কেবল কাগজে মুদ্রিত বই নয়; বরং এটি হতে পারে কোনো বিধানের সমষ্টি, কোনো জ্ঞানভাণ্ডার, জীবনের পথনির্দেশক মূলনীতি, কিংবা ধারণের উপযুক্ত এক জীবন্ত আধার। এই দৃষ্টিভঙ্গি কিতাব সম্পর্কিত কুরআনিক বক্তব্যগুলোর অর্থকে আরো ব্যাপক ও জীবনঘনিষ্ঠ করে তোলে।
      </p>
    </div>
  </section>

  <!-- Section 5: অদৃশ্য জগত: শুধু বিশ্বাস, নাকি অনুসন্ধানের বিষয়? -->
  <section class="space-y-5 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৫</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        অদৃশ্য জগত: শুধু বিশ্বাস, নাকি অনুসন্ধানের বিষয়?
      </h2>
    </div>

    <p class="text-gray-200">
      কুরআনে মুত্তাকীদের অন্যতম বৈশিষ্ট্য হিসেবে বলা হয়েছে: <span class="font-serif text-[#fbeea8]">الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ</span> — <em>“যারা গায়েবের ওপর বিশ্বাস স্থাপন করে।”</em>
    </p>

    <p class="text-gray-200">
      প্রচলিতভাবে <strong class="text-[#f5e1a4]">গায়েব (غَيْب)</strong> বলতে এমন অদৃশ্য জগতের কথা ভাবা হয় যা সম্পূর্ণ অচিন্তনীয় বা অলৌকিক। কিন্তু গায়েবের অর্থ কি শুধুই এমন কিছু যা মানুষ কখনোই জানতে পারে না?
    </p>

    <div class="border-l-4 border-[#d4af37] bg-[#1a2333]/70 p-5 rounded-r-xl space-y-2">
      <h4 class="text-base font-bold font-sans text-[#f5e1a4]">অদৃশ্য বনাম অনুপস্থিত: বৈজ্ঞানিক বাস্তবতা</h4>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        কোনো বস্তু আমাদের ইন্দ্রিয়ের অগোচরে থাকা মানেই তা অস্তিত্বহীন বা অর্থহীন নয়। এক সময় মানুষের কাছে পরমাণু অদৃশ্য ছিল। বাতাস বা বিভিন্ন ধরনের তরঙ্গ খালি চোখে দেখা যায় না, অথচ সেগুলোর প্রভাব ও কার্যকারিতা আমরা প্রতিনিয়ত প্রত্যক্ষ করি।
      </p>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        সুতরাং গায়েব কেবল প্রশ্নহীন বিশ্বাসের বিষয় নয়; বরং এটি এমন এক অদৃশ্য বাস্তবতার ইঙ্গিত হতে পারে, যা মানুষ পর্যবেক্ষণ, চিন্তা ও অনুসন্ধানের মাধ্যমে ধাপে ধাপে উপলব্ধি করতে পারে।
      </p>
    </div>
  </section>

  <!-- Section 6: সিজদা: বাহ্যিক কর্ম, নাকি আত্মসমর্পণের উপলব্ধি? -->
  <section class="space-y-5 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৬</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        সিজদা: বাহ্যিক কর্ম, নাকি আত্মসমর্পণের উপলব্ধি?
      </h2>
    </div>

    <p class="text-gray-200">
      <strong class="text-[#f5e1a4]">সিজদা (سُجُود)</strong> বলতে সাধারণত মাটিতে কপাল ঠেকিয়ে প্রার্থনা করাকে বোঝানো হয়। এটি ইবাদতের একটি দৃশ্যমান ও শ্রদ্ধাপূর্ণ প্রকাশভঙ্গি।
    </p>

    <p class="text-gray-200">
      কিন্তু সিজদার তাৎপর্য কি কেবল শারীরিক এই ভঙ্গির মধ্যেই সীমাবদ্ধ?
    </p>

    <div class="rounded-xl border border-[#d4af37]/30 bg-[#141b27] p-5 space-y-3">
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        সিজদার মূল অর্থ হলো <strong class="text-[#f5e1a4]">বিনম্র হওয়া, অহংকার ত্যাগ করা এবং সত্যের কাছে নিজেকে সমর্পণ করা</strong>। মানুষ যখন নিজের অহমিকা, স্বার্থপরতা ও উদ্ধত মনোভাব পরিত্যাগ করে সত্যের বিধানের কাছে মাথা নত করে, তখনই তার ভেতরে প্রকৃত সিজদার অনুভূতি জাগ্রত হয়।
      </p>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        শারীরিক সিজদা তখনই অর্থপূর্ণ হয়ে ওঠে, যখন মানুষের অন্তরেও সেই আত্মসমর্পণের প্রতিফলন ঘটে। ভেতর শূন্য রেখে কেবল বাহ্যিক কপাল ছোঁয়ানো কোনো পরিবর্তন আনতে পারে না।
      </p>
    </div>
  </section>

  <!-- Section 7: সফল জীবন বলতে আমরা কী বুঝি? -->
  <section class="space-y-5 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৭</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        সফল জীবন বলতে আমরা কী বুঝি?
      </h2>
    </div>

    <p class="text-gray-200">
      কুরআনে বারবার সফলকাম মানুষদের কথা বলা হয়েছে: <span class="font-serif text-[#fbeea8]">أُولَٰئِكَ هُمُ الْمُفْلِحُونَ</span> — <em>“তারাই সফলকাম।”</em>
    </p>

    <p class="text-gray-200">
      আমাদের সমাজে সাফল্য বলতে সাধারণত ধনসম্পদ, ক্ষমতা বা সামাজিক মর্যাদাকে বোঝানো হয়। কিন্তু কুরআনের দৃষ্টিতে সাফল্য কি শুধুই এসব পার্থিব অর্জন?
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="rounded-xl border border-gray-800 bg-[#131924] p-5 space-y-2">
        <h4 class="text-base font-bold font-sans text-[#f5e1a4]">সফলতার কুরআনিক মাপকাঠি</h4>
        <p class="text-gray-300 text-sm leading-relaxed">
          কুরআনের বর্ণনায় সাফল্য নিহিত রয়েছে মানুষের আত্মিক পরিশুদ্ধি, ন্যায়বোধ, নৈতিকতা এবং স্রষ্টার নির্ধারিত বিধানের সাথে সামঞ্জস্যপূর্ণ জীবন পরিচালনার মধ্যে।
        </p>
      </div>
      <div class="rounded-xl border border-gray-800 bg-[#131924] p-5 space-y-2">
        <h4 class="text-base font-bold font-sans text-[#f5e1a4]">কিবলা ও জীবনের দিকনির্দেশনা</h4>
        <p class="text-gray-300 text-sm leading-relaxed">
          কিবলা কেবল একটি ভৌগোলিক দিক নয়; এটি মানুষের জীবনের লক্ষ্য ও মূল উদ্দেশ্যের প্রতীক। মানুষের কিবলা হওয়া উচিত ন্যায়পরায়ণতা, শান্তি ও সামষ্টিক মানবিক কল্যাণ।
        </p>
      </div>
    </div>
  </section>

  <!-- Section 8: ধর্মীয় পরিচয়ের ঊর্ধ্বে মানবিক সহাবস্থান -->
  <section class="space-y-5 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৮</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        ধর্মীয় পরিচয়ের ঊর্ধ্বে মানবিক সহাবস্থান
      </h2>
    </div>

    <p class="text-gray-200">
      বর্তমান বিশ্বে মানুষ প্রায়ই ধর্মীয়, জাতিগত কিংবা ভৌগোলিক পরিচয়ের ভিত্তিতে পরস্পর থেকে বিভক্ত হয়ে পড়ে। অনেক সময় ভিন্ন বিশ্বাসের মানুষকে অবজ্ঞার চোখে দেখা হয়।
    </p>

    <div class="border-l-4 border-[#d4af37] bg-[#1a2333]/70 p-5 rounded-r-xl space-y-3">
      <h3 class="text-lg font-bold font-sans text-[#f5e1a4]">মানুষ হিসেবে মানুষের মর্যাদা</h3>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        কিন্তু মানুষ কি কেবল কোনো নির্দিষ্ট দল বা পরিচয়ের কারণে সম্মানিত, নাকি মানুষ হিসেবেই তার একটি নিজস্ব মর্যাদা রয়েছে?
      </p>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        সততা, ন্যায়বিচার এবং সহমর্মিতা কোনো বিশেষ গোষ্ঠীর একক সম্পত্তি নয়। একজন মানুষের মূল্য নির্ধারিত হওয়া উচিত তার চরিত্র, কর্ম এবং মানুষের প্রতি তার আচরণের ভিত্তিতে। কুরআন মানুষকে দলবাজির সংকীর্ণতা থেকে বের হয়ে সমগ্র মানবজাতির প্রতি সুবিচার ও মানবিক সহমর্মিতা প্রদর্শনের আহবান জানায়।
      </p>
    </div>
  </section>

  <!-- Section 9: প্রশ্ন করলেই কি অবিশ্বাসী বা মুশরিক হয়ে যেতে হয়? -->
  <section class="space-y-5 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৯</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        প্রশ্ন করলেই কি অবিশ্বাসী বা মুশরিক হয়ে যেতে হয়?
      </h2>
    </div>

    <p class="text-gray-200">
      আমাদের সমাজে অনেক সময় প্রচলিত কোনো ব্যাখ্যার বাইরে কথা বললে বা কোনো ধর্মীয় বিষয়ে প্রশ্ন তুললে তাকে দ্রুত “কাফের” বা “মুশরিক” বলে আখ্যায়িত করার এক দুঃখজনক প্রবণতা দেখা যায়।
    </p>

    <div class="rounded-xl border border-red-500/30 bg-[#221316]/60 p-5 space-y-3">
      <h3 class="text-base font-bold font-sans text-red-300 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-red-400"></span>
        প্রশ্ন করার অধিকার ও সত্যের অন্বেষণ
      </h3>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        কিন্তু প্রশ্ন করা আর সত্য অস্বীকার করা কি একই বিষয়? সত্যান্বেষী মন সবসময় জানতে চায়, বুঝতে চায় এবং পরিষ্কার হতে চায়। হযরত ইব্রাহিম (আ.) আল্লাহর কাছে মৃতকে কীভাবে জীবিত করা হবে তা প্রত্যক্ষ করতে চেয়েছিলেন অন্তরের প্রশান্তির জন্য। কুরআন চিন্তা ও অনুসন্ধানের পথ উন্মুক্ত রেখেছে।
      </p>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        কোনো মতভেদ তৈরি হলেই অপরকে মুশরিক বলে বাতিল করে দেওয়া কোনো বুদ্ধিবৃত্তিক বা সুবিবেচক আচরণ নয়। বরং যুক্তি ও প্রমাণের ভিত্তিতে আলোচনা হওয়াই সুস্থ অনুসন্ধানের লক্ষণ।
      </p>
    </div>
  </section>

  <!-- Section 10: আল্লাহর একত্ব: ওয়াহিদ ও আহাদের তাৎপর্য -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">১০</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        আল্লাহর একত্ব: ওয়াহিদ ও আহাদের তাৎপর্য
      </h2>
    </div>

    <p class="text-gray-200">
      আল্লাহর একত্ব বা তাওহীদ বোঝাতে কুরআনে প্রধানত দুটি পরিভাষা বিশেষভাবে ব্যবহৃত হয়েছে: <strong class="text-[#f5e1a4]">ওয়াহিদ (وَاحِد)</strong> এবং <strong class="text-[#f5e1a4]">আহাদ (أَحَد)</strong>।
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="rounded-xl border border-[#d4af37]/30 bg-[#141b27] p-5 space-y-2">
        <div class="text-xs font-sans uppercase tracking-wider text-[#f5e1a4] font-semibold">ওয়াহিদ (وَاحِد):</div>
        <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
          সংখ্যাগতভাবে এক; যার কোনো দ্বিতীয় অংশীদার বা সমকক্ষ নেই। সামগ্রিক সৃষ্টির একক নিয়ন্ত্রক।
        </p>
      </div>
      <div class="rounded-xl border border-[#d4af37]/30 bg-[#141b27] p-5 space-y-2">
        <div class="text-xs font-sans uppercase tracking-wider text-[#f5e1a4] font-semibold">আহাদ (أَحَد):</div>
        <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
          সত্তাগতভাবে অবিভাজ্য ও একক; যার কোনো অংশ নেই, যাকে খণ্ড খণ্ড করা যায় না এবং যা অতুলনীয়।
        </p>
      </div>
    </div>

    <!-- Quran Ayah 2:115 Callout -->
    <div class="rounded-2xl border border-[#d4af37]/40 bg-gradient-to-b from-[#131b26] to-[#0a0e14] p-5 sm:p-7 shadow-lg space-y-4">
      <div class="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
        <span class="text-xs sm:text-sm font-sans tracking-wide uppercase text-[#f5e1a4] font-semibold">
          সূরা আল-বাকারা ২:১১৫
        </span>
        <span class="text-xs font-sans text-gray-400 bg-[#1e293b] px-2.5 py-1 rounded-md border border-gray-700">
          সূরা ২, আয়াত ১১৫
        </span>
      </div>

      <div class="text-center py-2">
        <p class="text-xl sm:text-2xl font-serif text-[#fbeea8] leading-loose dir-rtl" dir="rtl">
          وَلِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ
        </p>
        <p class="text-sm font-sans text-gray-400 mt-2 italic">
          ওয়া লিল্লাহিল মাশরিকু ওয়াল মাগরিবু ফাআইনামা তুওয়াল্লু ফাসাম্মা ওয়াজহুল্লাহি ইন্নাল্লাহা ওয়াসিউন আলীম।
        </p>
      </div>

      <div class="bg-[#0b0f16] rounded-xl p-4 border border-gray-800 space-y-1">
        <div class="text-xs font-sans uppercase tracking-wider text-gray-400 font-semibold">প্রচলিত অনুবাদ:</div>
        <p class="text-gray-200 font-sans text-base">
          “পূর্ব ও পশ্চিম আল্লাহরই। অতএব তোমরা যেদিকেই মুখ ফেরাও না কেন, সেদিকেই রয়েছে আল্লাহর সত্তা। নিশ্চয়ই আল্লাহ প্রাচুর্যময়, সর্বজ্ঞ।”
        </p>
      </div>

      <div class="text-sm sm:text-base text-gray-300 font-sans space-y-2 pt-2">
        <p>
          এখানে <strong class="text-[#f5e1a4]">ওয়াজহুল্লাহ (وَجْهُ اللَّهِ)</strong> এবং <strong class="text-[#f5e1a4]">ওয়াসি (وَاسِعٌ)</strong> শব্দ দুটির তাৎপর্য অত্যন্ত গভীর। আল্লাহ কোনো নির্দিষ্ট স্থান বা দিকের মধ্যে সীমাবদ্ধ নন। তিনি সর্বত্র বিরাজমান, তাঁর অস্তিত্ব ও জ্ঞান সমগ্র সৃষ্টিজগতকে পরিবেষ্টন করে রেখেছে।
        </p>
      </div>
    </div>
  </section>

  <!-- Section 11: বিশ্বাসের পাশাপাশি আত্মসমালোচনাও প্রয়োজন -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">১১</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        বিশ্বাসের পাশাপাশি আত্মসমালোচনাও প্রয়োজন
      </h2>
    </div>

    <p class="text-gray-200">
      ধর্মীয় বিশ্বাস মানুষের জীবনে শৃঙ্খলা ও সান্ত্বনা দেয়। কিন্তু অন্ধ বিশ্বাস যদি আত্মতুষ্টি তৈরি করে এবং মানুষকে চিন্তা করা থেকে বিরত রাখে, তবে তা বুদ্ধিবৃত্তিক স্থবিরতার জন্ম দেয়।
    </p>

    <p class="text-gray-200">
      আমরা কি কখনো নিজেদের বিশ্বাস ও উপলব্ধিকে প্রশ্নবিদ্ধ করেছি? যা আমরা পূর্বপুরুষদের কাছ থেকে পেয়েছি, তা কি সত্যিই কুরআনের মূল বাণীর সাথে সংগতিপূর্ণ?
    </p>

    <!-- Reflective Self-Dialogue Card -->
    <div class="rounded-2xl border border-[#d4af37]/50 bg-gradient-to-br from-[#182130] via-[#101722] to-[#0a0f17] p-6 sm:p-8 space-y-5">
      <h3 class="text-xl font-bold font-sans text-[#fbeea8] flex items-center gap-2">
        <span class="text-2xl">💡</span>
        উপসংহার: আত্মজিজ্ঞাসার এক নতুন দিগন্ত
      </h3>
      <p class="text-gray-200 leading-relaxed font-sans">
        কুরআন অনুধাবনের পথ কোনো সহজ বা সংক্ষিপ্ত পথ নয়। এটি ভাষা, ব্যাকরণ, ইতিহাস এবং যুক্তিনির্ভর এক নিরন্তর অনুসন্ধানের যাত্রা। এই যাত্রার প্রথম শর্ত হলো নিজের ভেতরের অহংকার ও অন্ধবিশ্বাস দূর করে মুক্ত মনে সত্যকে জানার আকাঙ্ক্ষা পোষণ করা।
      </p>
      <div class="border-t border-[#d4af37]/20 pt-4">
        <p class="text-[#f5e1a4] font-sans font-semibold text-lg italic text-center">
          “আমরা কি কেবল পূর্বসূরিদের বিশ্বাস আঁকড়ে ধরেই সন্তুষ্ট থাকব, নাকি আহলে আকলের অংশ হয়ে কুরআনের গভীরে প্রবেশ করার সাহসী পদক্ষেপ নেব?”
        </p>
      </div>
    </div>
  </section>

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
    published_at: '2026-11-13T06:00:00.000Z',
    created_at: '2026-11-13T06:00:00.000Z',
    updated_at: '2026-11-13T06:00:00.000Z',
    reading_time_minutes: 8,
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
  const sqlTempPath = path.resolve('scratch/insert-understand-quran-article.sql');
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
    '2026-11-13T06:00:00.000Z',
    '2026-11-13T06:00:00.000Z',
    '2026-11-13T06:00:00.000Z',
    8,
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

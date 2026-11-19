import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = '3e81a940-4217-4f18-a820-salatshongjog5574';
const SLUG = 'salat-ki-namaz-naki-allahr-shonge-songjog';
const TITLE_BN = 'সালাত কি নামাজ, নাকি আল্লাহর সঙ্গে সংযোগ?';
const TITLE_EN = 'Is Salat Namaz, or a Connection with Allah? A Quranic Linguistic Inquiry';
const SUBTITLE = 'সূরা আল-বাকারাহ ২:৪৫, শব্দমূল ص-ل-و এবং ৪:৮২ এর সামগ্রিক সামঞ্জস্যের আলোকে সালাতের সর্বজনীন কুরআনিক দর্শন';
const EXCERPT_BN = 'সালাত কি নিছক একটি ধর্মীয় আচার বা নামাজ, নাকি মহান আল্লাহর সঙ্গে সার্বক্ষণিক সক্রিয় সংযোগ ও আনুগত্য? সূরা আল-বাকারাহ ২:৪৫, ধাতুমূল ص-ل-و এবং কুরআনের বিভিন্ন আয়াতে আল্লাহ, রাসুল ও মালাইকাদের সালাওয়াতের বহুমাত্রিক প্রয়োগের আলোকে আলম এম.-এর অনুসন্ধানী ভাষাতাত্ত্বিক গবেষণা। অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।';
const EXCERPT_EN = 'Is Salat merely ritualistic prayer (Namaz), or a conscious, continuous connection with Allah? An incisive linguistic and Quranic investigation by Alam M. into Surah Al-Baqarah 2:45, root s-l-w, and the multifaceted Quranic applications of Salawat.';

const AUTHOR_ID = '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'; // আলম এম.
const CATEGORY_ID = '9397b0e6-f196-47a1-80bd-fdfc98f82015'; // কুরআনিক
const RESEARCH_CATEGORY_ID = 'e5a19d08-41fb-489d-905e-88c9f52a71b2'; // গবেষণা
const CATEGORY_IDS = [CATEGORY_ID, RESEARCH_CATEGORY_ID];

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'সালাত',
  'নামাজ',
  'আল্লাহর সঙ্গে সংযোগ',
  'সূরা আল-বাকারাহ ২:৪৫',
  'ص ل و',
  'আল-খাশিঈন',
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
          কুরআনিক ও ভাষাতাত্ত্বিক গবেষণা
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
          সালাতকে নিছক একটি নির্দিষ্ট ধর্মীয় আচার বা নামাজে সীমাবদ্ধ করলে কুরআনের সামগ্রিক বয়ানে কী ধরনের অসামঞ্জস্য দেখা দেয়?
        </p>
        <p>
          কুরআনের যেকোনো শব্দের অর্থ এমন হতে হবে যা ৪:৮২ এর সার্বিক ফিল্টারে প্রতিটি আয়াতের সাথে সুসামঞ্জস্যপূর্ণ থাকে। সূরা আল-বাকারাহ ২:৪৫, শব্দমূলের ব্যুৎপত্তি এবং কুরআনে সালাওয়াত-এর বিচিত্র প্রয়োগ পরীক্ষা করে সালাতের অন্তর্নিহিত সংযোগবাদী দর্শনের তাত্ত্বিক পর্যালোচনা।
        </p>
      </div>
    </div>
  </div>

  <!-- Primary Ayah Showcase Card: Surah Al-Baqarah 2:45 -->
  <section class="space-y-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#0c1a17] via-[#091412] to-[#060e0d] p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

    <div class="flex items-center justify-between border-b border-emerald-500/20 pb-3">
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
        <span class="text-xs sm:text-sm font-sans font-bold uppercase tracking-wider text-emerald-300">
          মূল কুরআন পাঠ্য • সূরা আল-বাকারাহ ২:৪৫
        </span>
      </div>
      <span class="text-xs font-mono text-emerald-400/80 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/20">
        ২:৪৫ (2:45)
      </span>
    </div>

    <!-- Arabic Text with Luxury Calligraphic Styling -->
    <div class="p-6 sm:p-8 rounded-xl bg-[#07100e]/90 border border-emerald-500/20 text-right">
      <p class="text-2xl sm:text-4xl leading-[2.2] sm:leading-[2.4] font-serif text-[#ecfdf5] tracking-wide" dir="rtl" lang="ar">
        وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ
      </p>
    </div>

    <!-- Word by Word / Sense Translation Box -->
    <div class="rounded-xl bg-[#091512] border border-emerald-500/20 p-5 space-y-3 font-sans">
      <div class="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
        ভাবানুবাদ
      </div>
      <p class="text-lg sm:text-xl font-medium text-gray-100 leading-relaxed font-serif">
        “আর তোমরা ধৈর্য ও আল্লাহর সঙ্গে সংযোগের (সালাতের) মাধ্যমে সাহায্য প্রার্থনা করো। নিশ্চয়ই তা বিনয়ীদের ছাড়া অন্যদের জন্য অত্যন্ত কঠিন।”
      </p>
    </div>
  </section>

  <!-- Section 1: সালাত শব্দের রুট ও ভাষাতাত্ত্বিক বিশ্লেষণ -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">১</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        সালাত শব্দের রুট ও ভাষাতাত্ত্বিক বিশ্লেষণ
      </h2>
    </div>

    <div class="space-y-4 text-gray-200">
      <p>
        আরবি শব্দ <strong>صَلَاة</strong> (সালাত)। এর বহুল প্রচলিত ধাতুমূল হলো <strong>ص ل و</strong> (সাদ-লাম-ওয়াও)। এছাড়া কিছু ধ্রুপদী আরবি ভাষাতাত্ত্বিক বিশ্লেষণে <strong>ص ل ي</strong> (সাদ-লাম-ইয়া) রূপটিও প্রাসঙ্গিকভাবে আলোচিত হয়েছে।
      </p>

      <p>
        ভাষাতত্ত্ববিদদের মতে, এই মূলের মৌলিক শব্দগত ও ধারণাগত আলোচনায় যে অর্থগুলো প্রধান হয়ে ওঠে, তা হলো:
      </p>

      <!-- Grid of Semantic Properties -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 my-4 font-sans text-center">
        <div class="p-4 rounded-xl bg-[#141b29] border border-[#d4af37]/20 space-y-1">
          <div class="text-2xl mb-1">🔗</div>
          <div class="text-sm font-bold text-[#fbeea8]">সংযুক্তি</div>
          <div class="text-xs text-gray-400">Connection & Attachment</div>
        </div>
        <div class="p-4 rounded-xl bg-[#141b29] border border-[#d4af37]/20 space-y-1">
          <div class="text-2xl mb-1">🧭</div>
          <div class="text-sm font-bold text-[#fbeea8]">নৈকট্য</div>
          <div class="text-xs text-gray-400">Proximity & Closeness</div>
        </div>
        <div class="p-4 rounded-xl bg-[#141b29] border border-[#d4af37]/20 space-y-1">
          <div class="text-2xl mb-1">🚶</div>
          <div class="text-sm font-bold text-[#fbeea8]">অনুসরণ</div>
          <div class="text-xs text-gray-400">Following Closely Behind</div>
        </div>
        <div class="p-4 rounded-xl bg-[#141b29] border border-[#d4af37]/20 space-y-1">
          <div class="text-2xl mb-1">🌐</div>
          <div class="text-sm font-bold text-[#fbeea8]">সম্পর্কিত থাকা</div>
          <div class="text-xs text-gray-400">Staying Related & Bonded</div>
        </div>
      </div>

      <p>
        প্রাচীন আরবিতে দৌড় প্রতিযোগিতায় প্রথম ঘোড়ার (সাবেক) ঠিক পেছনে পেছনে যে দ্বিতীয় ঘোড়াটি তার কাঁধ বা পশ্চাদ্ভাগ প্রথমটির সাথে অবিচ্ছিন্নভাবে সংযুক্ত রেখে দৌড়াত, তাকে বলা হতো <em>‘মুসাল্লি’</em> (المصلي)। অর্থাৎ, নেতার বা মূল নির্দেশনার সাথে অবিচ্ছিন্ন সংযোগ বজায় রাখাই এই শব্দের মূল সুর।
      </p>

      <div class="p-4 rounded-xl bg-[#162032] border-l-4 border-[#d4af37] text-gray-200 font-sans text-sm sm:text-base leading-relaxed">
        <strong class="text-[#f5e1a4]">গুরুত্বপূর্ণ মূলনীতি:</strong> শুধু রুটের ব্যুৎপত্তিগত আলোচনা দিয়েই কোনো শব্দের চূড়ান্ত কুরআনিক অর্থ নির্ধারণ করা যায় না। এর জন্য কুরআনে শব্দটির বিভিন্ন ব্যবহারিক প্রয়োগ পুঙ্খানুপুঙ্খ পরীক্ষা করতে হয়।
      </div>
    </div>
  </section>

  <!-- Section 2: কুরআনিক বহুমাত্রিক প্রয়োগের পরীক্ষা -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">২</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনে সালাতের বহুমাত্রিক প্রয়োগ পরীক্ষা
      </h2>
    </div>

    <p class="text-gray-200">
      কুরআনের সামগ্রিক বয়ান পর্যালোচনা করলে দেখা যায়, ‘সালাত’ বা ‘সালাওয়াত’ কেবল মানুষের পক্ষ থেকে আদায়কৃত কোনো নির্দিষ্ট শারীরিক উপাসনা নয়। উদাহরণ হিসেবে কয়েকটি অত্যন্ত তাৎপর্যপূর্ণ আয়াত লক্ষ করুন:
    </p>

    <!-- Verses Comparison Cards -->
    <div class="space-y-4 font-sans">
      
      <!-- Verse 2:157 -->
      <div class="rounded-xl border border-blue-500/30 bg-[#0d1624] p-5 space-y-2">
        <div class="flex items-center justify-between text-xs text-blue-300">
          <span class="font-bold uppercase tracking-wider">১. আল্লাহর পক্ষ থেকে সালাওয়াত</span>
          <span class="font-mono bg-blue-950/80 px-2 py-0.5 rounded border border-blue-500/30">সূরা আল-বাকারাহ ২:১৫৭</span>
        </div>
        <p class="text-base text-gray-200 font-serif">
          أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِّن رَّبِّهِمْ وَرَحْمَةٌ
        </p>
        <p class="text-sm text-gray-300">
          এখানে ধৈর্যশীলদের ওপর তাদের প্রতিপালকের পক্ষ থেকে <strong>'সালাওয়াত'</strong> (صَلَوَاتٌ مِّن رَّبِّهِمْ) ও অনুগ্রহ অবতীর্ণ হওয়ার কথা এসেছে।
        </p>
      </div>

      <!-- Verse 9:99 -->
      <div class="rounded-xl border border-purple-500/30 bg-[#140f21] p-5 space-y-2">
        <div class="flex items-center justify-between text-xs text-purple-300">
          <span class="font-bold uppercase tracking-wider">২. রাসুলের সালাওয়াত</span>
          <span class="font-mono bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/30">সূরা আত-তাওবাহ ৯:৯৯</span>
        </div>
        <p class="text-base text-gray-200 font-serif">
          وَصَلَوَاتِ الرَّسُولِ ۚ أَلَا إِنَّهَا قُرْبَةٌ لَّهُمْ
        </p>
        <p class="text-sm text-gray-300">
          এখানে বিশ্বাসীদের জন্য <strong>'রাসুলের সালাওয়াত'</strong> (صَلَوَاتِ الرَّسُولِ)-কে আল্লাহর নৈকট্য লাভের মাধ্যম হিসেবে ঘোষণা করা হয়েছে।
        </p>
      </div>

      <!-- Verse 33:56 -->
      <div class="rounded-xl border border-amber-500/30 bg-[#1c140a] p-5 space-y-2">
        <div class="flex items-center justify-between text-xs text-amber-300">
          <span class="font-bold uppercase tracking-wider">৩. আল্লাহ ও মালাইকাদের সালাওয়াত</span>
          <span class="font-mono bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/30">সূরা আল-আহযাব ৩৩:৫৬</span>
        </div>
        <p class="text-base text-gray-200 font-serif">
          إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ
        </p>
        <p class="text-sm text-gray-300">
          এখানে স্বয়ং <strong>আল্লাহ এবং তাঁর মালাইকাগণ</strong> নবীর ওপর সালাত প্রতিষ্ঠা বা সম্পাদন করেন (يُصَلُّونَ عَلَى النَّبِيِّ)।
        </p>
      </div>

      <!-- Verse 2:45 -->
      <div class="rounded-xl border border-emerald-500/30 bg-[#0b1713] p-5 space-y-2">
        <div class="flex items-center justify-between text-xs text-emerald-300">
          <span class="font-bold uppercase tracking-wider">৪. ধৈর্য ও সালাতের মাধ্যমে সাহায্য প্রার্থনা</span>
          <span class="font-mono bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">সূরা আল-বাকারাহ ২:৪৫</span>
        </div>
        <p class="text-base text-gray-200 font-serif">
          وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ
        </p>
        <p class="text-sm text-gray-300">
          এখানে সালাতকে মানুষের চরম প্রতিকূল পরিস্থিতিতে ধৈর্যের পাশাপাশি সাহায্য পাওয়ার অমোঘ মাধ্যম হিসেবে উল্লেখ করা হয়েছে।
        </p>
      </div>

    </div>

    <!-- Analytical Paradox Box -->
    <div class="p-5 rounded-xl bg-[#1a1215] border border-red-500/30 text-gray-300 font-sans space-y-3">
      <div class="flex items-center gap-2 text-red-400 font-bold text-sm">
        <span>⚠️</span>
        <span>অর্থগত অসামঞ্জস্যের অকাট্য প্রমাণ</span>
      </div>
      <p class="text-sm sm:text-base leading-relaxed">
        এই সমস্ত বহুমুখী প্রয়োগকে যদি কেবল একটি নির্দিষ্ট ধর্মীয় আচার বা নামাজ (Ritual Prayer)-এর অর্থে সীমাবদ্ধ করা হয়, তবে কুরআনিক ভাষায় চরম অসামঞ্জস্য তৈরি হয়। কারণ:
      </p>
      <ul class="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-gray-300 pl-2">
        <li>আল্লাহ তাআলা কখনোই নামাজ পড়েন না।</li>
        <li>ফেরেশতারাও মানুষের প্রচলিত নিয়মমাফিক নামাজ পড়েন না।</li>
        <li>ধৈর্যের সাথে কেবল একটি আনুষ্ঠানিক উপাসনা দিয়ে জীবনের সর্বাত্মক বাস্তব সংকট মোকাবেলা করা সম্ভব নয়, যদি না তার পেছনে থাকে আল্লাহর জীবন্ত সংযোগ।</li>
      </ul>
    </div>
  </section>

  <!-- Section 3: ২:৪৫ আয়াতের গভীর তাৎপর্য -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৩</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        সূরা আল-বাকারাহ ২:৪৫ আয়াতের গভীর তাৎপর্য
      </h2>
    </div>

    <div class="space-y-4 text-gray-200">
      <p>
        সূরা আল-বাকারাহ ২:৪৫ আয়াতে আল্লাহর কাছে সাহায্য লাভের দুটি অনন্য মাধ্যমকে পাশাপাশি উল্লেখ করা হয়েছে:
      </p>

      <!-- Sabr & Salat Duality Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 font-sans">
        
        <div class="p-6 rounded-xl bg-[#111723] border border-cyan-500/30 space-y-3">
          <div class="text-cyan-400 font-bold text-lg flex items-center gap-2">
            <span>🛡️</span>
            <span>ধৈর্য (الصَّبْر - সবর)</span>
          </div>
          <p class="text-sm sm:text-base text-gray-300 leading-relaxed">
            ধৈর্য মানুষকে জীবনের যে কোনো প্রতিকূলতা, বিপদ ও ঝড়ের মধ্যে অবিচল, অটল ও স্থিতিশীল রাখে। এটি মানুষের আত্মনিয়ন্ত্রণ ও মানসিক কাঠামোর দৃঢ়তা।
          </p>
        </div>

        <div class="p-6 rounded-xl bg-[#111723] border border-[#d4af37]/30 space-y-3">
          <div class="text-[#f5e1a4] font-bold text-lg flex items-center gap-2">
            <span>⚡</span>
            <span>সংযোগ (الصَّلَاة - সালাত)</span>
          </div>
          <p class="text-sm sm:text-base text-gray-300 leading-relaxed">
            আর আল্লাহর সঙ্গে সংযোগ মানুষকে তাঁর সক্রিয় নির্দেশনা, জীবন্ত ঐশী বিধান ও নিরঙ্কুশ কর্তৃত্বের সাথে যুক্ত রাখে। এটি হলো শক্তির প্রত্যক্ষ উৎস।
          </p>
        </div>

      </div>

      <h3 class="text-xl sm:text-2xl font-bold font-sans text-[#fbeea8] pt-2">
        ‘আল-খাশিঈন’ (الْخَاشِعِينَ) ছাড়া অন্যদের জন্য কেন এটি কঠিন?
      </h3>

      <p>
        আয়াতের শেষাংশে আল্লাহ বলেছেন: <strong>وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ</strong> — নিশ্চয়ই তা অত্যন্ত কঠিন ও গুরুভার, বিনয়ীদের ছাড়া।
      </p>

      <p>
        প্রশ্ন জাগে, কয়েক মিনিটের নামাজ আদায় করা কি শারীরিক বা বাহ্যিক দিক থেকে খুব বেশি কঠিন? লাখ লাখ মানুষ তো প্রতিদিন নামায পড়ছে। তাহলে কুরআন একে <em>‘কাবিরাহ’</em> (لَكَبِيرَةٌ - অত্যন্ত কঠিন ও গুরুভার) বলল কেন?
      </p>

      <div class="p-5 rounded-xl bg-[#141b2a] border border-[#d4af37]/30 text-gray-200 font-sans leading-relaxed space-y-3">
        <p class="text-sm sm:text-base">
          কারণ, <strong>বিনয়, অহংকারহীন আত্মসমর্পণ এবং অন্তরের গভীর আনুগত্য ছাড়া এই সংযোগ প্রতিষ্ঠা ও সার্বক্ষণিকভাবে বজায় রাখা একেবারেই সহজ নয়।</strong>
        </p>
        <p class="text-xs sm:text-sm text-gray-400">
          শুধু বাহ্যিক অঙ্গভঙ্গি দিয়ে আনুষ্ঠানিক নামায পড়া সহজ হতে পারে, কিন্তু জীবনের প্রতিটি পদক্ষেপে আল্লাহর সাথে সেই সংযোগ অক্ষুণ্ণ রাখা এবং নিজের আমিত্ব ও নফসের অহংকার বিসর্জন দিয়ে বিনয়ী (খাশিঈন) হওয়া মানুষের জন্য এক মহা পরীক্ষা।
        </p>
      </div>
    </div>
  </section>

  <!-- Section 4: ৪:৮২ এর সার্বিক ফিল্টার ও মৌলিক প্রশ্ন -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৪</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        একটি মৌলিক প্রশ্ন ও কুরআনিক সামঞ্জস্যের আহ্বান
      </h2>
    </div>

    <div class="space-y-4 text-gray-200 font-sans leading-relaxed">
      <p class="text-lg text-[#fbeea8] font-semibold">
        প্রশ্ন হলো, সালাতকে শুধু একটি নির্দিষ্ট ধর্মীয় আনুষ্ঠানিকতা বা নামাজ হিসেবে অনুবাদ করলে আয়াতটির এই ব্যাপক তাৎপর্য কি যথাযথভাবে প্রকাশ পায়?
      </p>

      <p>
        কুরআনের একটি শব্দের অনুবাদ বা ব্যাখ্যা এমন হওয়া বাঞ্ছনীয়, যা দিয়ে কুরআনের অন্যান্য সকল আয়াতের বক্তব্যের সঙ্গেও পূর্ণ সামঞ্জস্য ও সঙ্গতি বজায় থাকে।
      </p>

      <!-- Surah An-Nisa 4:82 Card -->
      <div class="rounded-xl border border-[#d4af37]/40 bg-[#161208] p-5 sm:p-6 space-y-3">
        <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f5e1a4]">
          <span>📖</span>
          <span>কুরআনিক সামঞ্জস্যের অমোঘ নীতি • সূরা আন-নিসা ৪:৮২</span>
        </div>
        <p class="text-lg sm:text-xl font-serif text-[#fbeea8] italic leading-relaxed">
          “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু অসামঞ্জস্য পেত।”
        </p>
        <p class="text-xs sm:text-sm text-gray-300">
          সূরা আন-নিসা ৪:৮২ আমাদের এই সামগ্রিক অভ্যন্তরীণ সামঞ্জস্য (Intra-Quranic Consistency) যাচাইয়ের দিকেই স্পষ্ট আহ্বান করে।
        </p>
      </div>
    </div>
  </section>

  <!-- Concluding Epilogue / Signature Card -->
  <div class="rounded-2xl border border-[#d4af37]/50 bg-gradient-to-br from-[#182130] via-[#101722] to-[#0a0f17] p-6 sm:p-8 space-y-5 shadow-2xl text-center">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#f5e1a4] border border-[#d4af37]/30 text-xs font-sans font-bold uppercase tracking-widest">
      <span>✨</span>
      <span>উপসংহার ও অঙ্গীকার</span>
    </div>

    <div class="space-y-3 text-gray-200 font-serif text-xl sm:text-2xl font-bold leading-relaxed">
      <p class="text-transparent bg-clip-text bg-gradient-to-r from-[#fbeea8] via-[#e5c365] to-[#c99a2c]">
        “অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।”
      </p>
    </div>

    <p class="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto leading-relaxed">
      প্রচলিত ধারণা ও ঐতিহাসিক অনুবাদের বৃত্ত থেকে বেরিয়ে এসে সরাসরি কুরআনের নিজস্ব ভাষা, ধাতু ও আয়াতসমূহের অভ্যন্তরীণ সামঞ্জস্যের আলোকে সত্য উন্মোচনের এক বিনীত প্রয়াস।
    </p>

    <div class="pt-2 text-xs font-mono text-[#d4af37]/80">
      — আলম এম. • কুরআন অন্বেষা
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
    reading_time_minutes: 4,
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
  const sqlTempPath = path.resolve('scratch/insert-salat-connection-article.sql');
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
    4,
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

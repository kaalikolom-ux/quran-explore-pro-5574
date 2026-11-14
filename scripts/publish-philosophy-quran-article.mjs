import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = 'e3b8a140-5219-4c8a-9f12-philosophy5574';
const SLUG = 'what-is-philosophy-what-does-the-quran-say';
const TITLE_BN = 'ফিলসফি কি? কোরআন কি বলে?';
const TITLE_EN = 'What is Philosophy? What Does the Quran Say?';
const SUBTITLE = 'অন্তরের দৃষ্টি, হিকমাহ ও প্রজ্ঞার আলোকে জীবনের স্বরূপ দর্শন এবং বিজ্ঞান বনাম কুরআনিক দর্শনের তুলনামূলক পর্যালোচনা';
const EXCERPT_BN = 'ফিলসফি বা দর্শন মানে কেবল চোখে দেখা নয়; অন্তরের, প্রজ্ঞার ও হিকমার চোখে জীবনকে অবলোকন করার নামই প্রকৃত দর্শন। সূরা আল-হাজ্জের ৪৬ নম্বর আয়াতের আলোকে অন্তরের চোখ, হিকমাহ, তাদাব্বুর এবং আধুনিক বিজ্ঞান বনাম কুরআনিক দর্শনের তুলনামূলক বিশ্লেষণে এম. লিয়াকতের এক অনন্য তাত্ত্বিক গবেষণা।';
const EXCERPT_EN = 'What is Philosophy from the Quranic perspective? An in-depth contemplative study by Md Liakat analyzing Surah Al-Hajj 22:46, the perception of the spiritual heart, Hikmah, Tadabbur, and a profound comparison between empirical science and Quranic philosophy.';

const AUTHOR_ID = '36db4dd6-c85d-472c-9685-66488486c8b8'; // এম. লিয়াকত
const CATEGORY_ID = '9397b0e6-f196-47a1-80bd-fdfc98f82015'; // কুরআনিক
const RESEARCH_CATEGORY_ID = 'e5a19d08-41fb-489d-905e-88c9f52a71b2'; // গবেষণা
const CATEGORY_IDS = [CATEGORY_ID, RESEARCH_CATEGORY_ID];

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'দর্শন',
  'ফিলসফি',
  'হিকমাহ',
  'বিজ্ঞান বনাম দর্শন',
  'সূরা আল-হাজ্জ',
  'এম. লিয়াকত',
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
          তাত্ত্বিক ও দার্শনিক অনুসন্ধান
        </span>
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans font-medium bg-[#1e293b]/80 text-gray-300 border border-gray-700/60">
          কুরআনিক ও গবেষণা
        </span>
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans font-medium bg-[#1e293b]/80 text-[#f5e1a4] border border-[#d4af37]/30">
          লেখক: এম. লিয়াকত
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
          ফিলসফি (Philosophy) বাংলায় মানে হলো <strong>দর্শন</strong> — আর দর্শন মানেই হলো <em>দেখা</em>। কিন্তু কী দেখা? জীবনকে দেখা। জীবনকে দেখার গভীর অনুভবের নামই হলো দর্শন। তবে এটি কেবল রক্ত-মাংসের চোখের দৃশ্যমান দেখা নয়; বরং অন্তরের, প্রজ্ঞার ও হিকমার চোখে অস্তিত্বের গূঢ় সত্য অবলোকন করার নামই হলো প্রকৃত দর্শন।
        </p>
        <p>
          ইতিহাসের পাতায় আমরা সক্রেটিস, প্লেটো, এরিস্টটলের মতো অসংখ্য মনীষীর নানা মানবিক দর্শন প্রত্যক্ষ করেছি। কিন্তু এইবার আসুন আমরা সরাসরি <strong>কুরআনের দর্শন</strong> অনুধাবন করি—মহান রাব্বুল আলামিন এই দর্শন সম্পর্কে কী দিকনির্দেশনা দিয়েছেন এবং ঐশী দর্শনের প্রকৃত স্বরূপ কী।
        </p>
      </div>
    </div>
  </div>

  <!-- Section 1: সুরার নাম: আল-হাজ্জ ২২:৪৬ - দর্শনের মূল কুরআনিক ভিত্তি -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">১</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনে দর্শনের সংজ্ঞা: সূরা আল-হাজ্জ ২২:৪৬
      </h2>
    </div>

    <p class="text-gray-200">
      পবিত্র কুরআনে আল্লাহ তাআলা দর্শনের মূল ভিত্তি অত্যন্ত স্পষ্টভাবে ঘোষণা করেছেন। শারীরিক চোখ খোলা থাকলেই মানুষ সবকিছু দেখতে পায় না; প্রকৃত দর্শন জাগ্রত হয় অন্তরের গভীর থেকে:
    </p>

    <!-- Quran Ayah 22:46 Callout Box -->
    <div class="rounded-2xl border border-[#d4af37]/40 bg-gradient-to-b from-[#131b26] to-[#0a0e14] p-5 sm:p-7 shadow-lg space-y-4">
      <div class="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
        <span class="text-xs sm:text-sm font-sans tracking-wide uppercase text-[#f5e1a4] font-semibold">
          সূরা আল-হাজ্জ ২২:৪৬
        </span>
        <span class="text-xs font-sans text-gray-400 bg-[#1e293b] px-2.5 py-1 rounded-md border border-gray-700">
          সূরা ২২, আয়াত ৪৬
        </span>
      </div>

      <div class="text-center py-2">
        <p class="text-2xl sm:text-3xl font-serif text-[#fbeea8] leading-loose dir-rtl" dir="rtl">
          فَإِنَّهَا لَا تَعْمَى الْأَبْصَارُ وَلَٰكِن تَعْمَى الْقُلُوبُ الَّتِي فِي الصُّدُورِ
        </p>
        <p class="text-sm font-sans text-gray-400 mt-2 italic">
          ফা-ইন্নাহা লা তা‘মাল আবসারু ওয়ালাকিন তা‘মাল কুলুবুল্লাতি ফিস-সুদূর।
        </p>
      </div>

      <div class="bg-[#0b0f16] rounded-xl p-4 border border-gray-800 space-y-2">
        <div class="text-xs font-sans uppercase tracking-wider text-gray-400 font-semibold">অনুবাদ:</div>
        <p class="text-gray-100 font-sans text-base sm:text-lg font-medium">
          “বস্তুত চোখ তো অন্ধ হয় না; বরং অন্ধ হয় অন্তরসমূহ, যা বক্ষের মধ্যে থাকে।”
        </p>
      </div>

      <div class="text-sm sm:text-base text-gray-300 font-sans space-y-2 pt-2">
        <p>
          এই একটি আয়াতেই আল্লাহ তাআলা দর্শনের চিরন্তন রূপরেখা নির্ধারণ করে দিয়েছেন:
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          <div class="rounded-lg bg-[#141d2b] p-3 border border-gray-800">
            <span class="text-[#f5e1a4] font-semibold">শারীরিক দৃষ্টি (البصر):</span> ইন্দ্রিয়গ্রাহ্য আলোর প্রতিচ্ছবি দেখা।
          </div>
          <div class="rounded-lg bg-[#141d2b] p-3 border border-[#d4af37]/30">
            <span class="text-[#f5e1a4] font-semibold">অন্তরের দৃষ্টি (بصيرة القلب):</span> সত্য ও হিকমাহ প্রত্যক্ষ করার আধ্যাত্মিক সক্ষমতা।
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 2: কুরআনের দৃষ্টিতে “দর্শন” (Philosophy) কী? -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">২</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনের দৃষ্টিতে “দর্শন” (Philosophy) কী?
      </h2>
    </div>

    <!-- Mathematical Equation Box for Philosophy -->
    <div class="rounded-xl border border-[#d4af37]/40 bg-[#162030] p-6 text-center space-y-3">
      <div class="text-xs font-sans uppercase tracking-widest text-gray-400 font-bold">কুরআনিক দর্শনের সমীকরণ</div>
      <div class="text-xl sm:text-2xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#fbeea8] via-[#e5c365] to-[#c99a2c]">
        অন্তরের চোখ = হিকমাহ = প্রজ্ঞার চোখ = প্রকৃত দর্শন
      </div>
      <p class="text-sm font-sans text-gray-300 max-w-xl mx-auto">
        কুরআনিক পরিভাষায় এটিই দর্শনের সবচেয়ে নিখুঁত ও অতলস্পর্শী সংজ্ঞা।
      </p>
    </div>

    <div class="space-y-4 text-gray-200">
      <h3 class="text-xl font-bold font-sans text-[#f5e1a4]">প্রকৃত দর্শন শারীরিক চোখে নয়, অন্তরের চোখে দেখা</h3>
      <p>
        আল্লাহ সুবহানাহু ওয়া তাআলা স্পষ্টভাবে জানিয়ে দিয়েছেন যে, <strong>অন্তরের দৃষ্টিই হলো আসল সত্য দৃষ্টি</strong>। এই মূলনীতি অনুযায়ী:
      </p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="rounded-xl border border-gray-800 bg-[#121824] p-5 space-y-2">
          <div class="text-[#f5e1a4] font-bold font-sans text-base">দর্শন (Philosophy)</div>
          <p class="text-gray-300 text-sm leading-relaxed">
            যে অন্তর্দৃষ্টি দিয়ে পরম সত্যকে (আল-হক) অনুধাবন করা যায়, যা মানুষের হৃদয়ে ঐশী প্রজ্ঞার আলো ছড়ায়। এটাই হিকমাহ।
          </p>
        </div>
        <div class="rounded-xl border border-gray-800 bg-[#121824] p-5 space-y-2">
          <div class="text-red-300 font-bold font-sans text-base">দৃষ্টিহীনতা (Blindness)</div>
          <p class="text-gray-300 text-sm leading-relaxed">
            কুরআনের ভাষায় দৃষ্টিহীনতা মানে কোনো বৈজ্ঞানিক তথ্যের অভাব নয়; বরং সৃষ্টির পেছনের পরম সত্য ও উদ্দেশ্য দেখতে না পারা।
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 3: হিকমাহ (حِكْمَة) কী? -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৩</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        হিকমাহ কী? গভীর বাস্তবতা উপলব্ধির ঐশী নিয়ামত
      </h2>
    </div>

    <p class="text-gray-200">
      আল্লাহ তাআলা যাকে ইচ্ছা হিকমাহ দান করেন। আর হিকমাহ মানেই হলো <em>“গভীর বাস্তবতা ও কার্যকারণ উপলব্ধি করার অনুপম যোগ্যতা”</em>।
    </p>

    <!-- Quran Ayah 2:269 -->
    <div class="rounded-2xl border border-[#d4af37]/40 bg-gradient-to-b from-[#131b26] to-[#0a0e14] p-5 sm:p-7 shadow-lg space-y-3">
      <div class="flex items-center justify-between border-b border-[#d4af37]/20 pb-3">
        <span class="text-xs sm:text-sm font-sans tracking-wide uppercase text-[#f5e1a4] font-semibold">
          সূরা আল-বাকারা ২:২৬৯
        </span>
        <span class="text-xs font-sans text-gray-400 bg-[#1e293b] px-2.5 py-1 rounded-md border border-gray-700">
          সূরা ২, আয়াত ২৬৯
        </span>
      </div>

      <div class="text-center py-2">
        <p class="text-xl sm:text-2xl font-serif text-[#fbeea8] leading-loose dir-rtl" dir="rtl">
          يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ ۚ وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا
        </p>
        <p class="text-sm font-sans text-gray-400 mt-2 italic">
          ইউ’তিল হিকমাতা মাইঁ ইয়াশা-উ, ওয়া মাইঁ ইউ’তাল হিকমাতা ফাকাদ উতিয়া খাইরান কাসীরা।
        </p>
      </div>

      <div class="bg-[#0b0f16] rounded-xl p-4 border border-gray-800 space-y-1">
        <div class="text-xs font-sans uppercase tracking-wider text-gray-400 font-semibold">অনুবাদ:</div>
        <p class="text-gray-100 font-sans text-base">
          “তিনি যাকে চান তাকে হিকমাহ দান করেন; আর যাকে হিকমাহ দেওয়া হয়, সে নিশ্চয়ই প্রভূত কল্যাণ লাভ করল।”
        </p>
      </div>
    </div>

    <!-- 4 Core Dimensions of Hikmah -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <div class="rounded-xl border border-[#d4af37]/30 bg-[#131924] p-5 space-y-2">
        <div class="flex items-center gap-2 text-[#f5e1a4] font-bold font-sans">
          <span class="w-2 h-2 rounded-full bg-[#d4af37]"></span>
          ১. সত্য দেখার ক্ষমতা
        </div>
        <p class="text-gray-300 text-sm leading-relaxed">
          মরীচিকা ও বিভ্রান্তির আবরণ ভেদ করে কোনো বিষয়ের আসল স্বরূপ ও অন্তর্নিহিত বাস্তবতাকে চিনতে পারা।
        </p>
      </div>

      <div class="rounded-xl border border-[#d4af37]/30 bg-[#131924] p-5 space-y-2">
        <div class="flex items-center gap-2 text-[#f5e1a4] font-bold font-sans">
          <span class="w-2 h-2 rounded-full bg-[#d4af37]"></span>
          ২. সৃষ্টির নিগূঢ় নিয়ম বোঝা
        </div>
        <p class="text-gray-300 text-sm leading-relaxed">
          মহাবিশ্বের দৃশ্যমান ঘটনাবলি ও জীবজগতের পেছনে পরিচালিত অদৃশ্য ঐশী সুনান বা নিয়ম উপলব্ধি করা।
        </p>
      </div>

      <div class="rounded-xl border border-[#d4af37]/30 bg-[#131924] p-5 space-y-2">
        <div class="flex items-center gap-2 text-[#f5e1a4] font-bold font-sans">
          <span class="w-2 h-2 rounded-full bg-[#d4af37]"></span>
          ৩. কারণ ও ফলাফল অনুধাবন
        </div>
        <p class="text-gray-300 text-sm leading-relaxed">
          কেবল তাৎক্ষণিক কর্ম নয়, বরং কর্মের সুদূরপ্রসারী প্রভাব ও ফলাফলকে বিচারবুদ্ধি দিয়ে মূল্যায়ন করা।
        </p>
      </div>

      <div class="rounded-xl border border-[#d4af37]/30 bg-[#131924] p-5 space-y-2">
        <div class="flex items-center gap-2 text-[#f5e1a4] font-bold font-sans">
          <span class="w-2 h-2 rounded-full bg-[#d4af37]"></span>
          ৪. বাস্তবতার অতলস্পর্শী উপলব্ধি
        </div>
        <p class="text-gray-300 text-sm leading-relaxed">
          বাহ্যিক অবয়বের নিচে সুপ্ত থাকা অস্তিত্বের পরম সত্য ও স্রষ্টার মহিমাকে অন্তরে ধারণ করা।
        </p>
      </div>
    </div>
  </section>

  <!-- Section 4: কুরআনের “দর্শন” = অন্তর-দৃষ্টি দিয়ে বিশ্ব অবলোকন -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৪</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনের দর্শন: অন্তর-দৃষ্টি দিয়ে বিশ্ব অবলোকন
      </h2>
    </div>

    <p class="text-gray-200">
      পবিত্র কুরআনে বহু আয়াতে মানুষকে তার হৃদয় ও অন্তর দিয়ে চিন্তা করার সরাসরি নির্দেশ দেওয়া হয়েছে:
    </p>

    <div class="space-y-4">
      <!-- 7:179 -->
      <div class="rounded-xl border border-gray-800 bg-[#131a26] p-5 space-y-2">
        <div class="flex items-center justify-between text-xs font-sans text-gray-400 border-b border-gray-800 pb-2">
          <span class="text-[#f5e1a4] font-semibold">সূরা আল-আ‘রাফ ৭:১৭৯</span>
          <span class="font-serif dir-rtl" dir="rtl">لَهُمْ قُلُوبٌ لَّا يَفْقَهُونَ بِهَا</span>
        </div>
        <p class="text-gray-200 text-base font-sans pt-1">
          “তাদের হৃদয় রয়েছে কিন্তু তা দিয়ে তারা বোঝে না।”
        </p>
        <p class="text-gray-400 text-sm font-sans">
          এখানে ‘ফিকাহ’ বা গভীর উপলব্ধি কেবল মস্তিষ্কের কাজ নয়, বরং অন্তরের সক্রিয় বোধের সাথে যুক্ত।
        </p>
      </div>

      <!-- 50:37 -->
      <div class="rounded-xl border border-gray-800 bg-[#131a26] p-5 space-y-2">
        <div class="flex items-center justify-between text-xs font-sans text-gray-400 border-b border-gray-800 pb-2">
          <span class="text-[#f5e1a4] font-semibold">সূরা কাফ ৫০:৩৭</span>
          <span class="font-serif dir-rtl" dir="rtl">إِنَّ فِي ذَٰلِكَ لَذِكْرَىٰ لِمَن كَانَ لَهُ قَلْبٌ</span>
        </div>
        <p class="text-gray-200 text-base font-sans pt-1">
          “নিশ্চয়ই এতে উপদেশ রয়েছে তার জন্য, যার জাগ্রত অন্তর আছে অথবা যে একাগ্র চিত্তে কান পেতে শোনে।”
        </p>
      </div>

      <!-- 3:191 -->
      <div class="rounded-xl border border-gray-800 bg-[#131a26] p-5 space-y-2">
        <div class="flex items-center justify-between text-xs font-sans text-gray-400 border-b border-gray-800 pb-2">
          <span class="text-[#f5e1a4] font-semibold">সূরা আলে-ইমরান ৩:১৯১</span>
          <span class="font-serif dir-rtl" dir="rtl">وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ</span>
        </div>
        <p class="text-gray-200 text-base font-sans pt-1">
          “যারা দাঁড়িয়ে, বসে এবং শুয়ে আল্লাহকে স্মরণ করে এবং আকাশমণ্ডল ও পৃথিবীর সৃষ্টি নিয়ে গভীরভাবে চিন্তা করে।”
        </p>
        <p class="text-[#f5e1a4] text-sm font-sans font-medium">
          💡 এখানে ‘তাফাক্কুর’ বলতে নিছক তথ্য জানা নয়, বরং সুগভীর <em>ফিলসফিক্যাল রিফ্লেকশন (Philosophical Reflection)</em> বা মহাজাগতিক দর্শনকে নির্দেশ করা হয়েছে।
        </p>
      </div>
    </div>
  </section>

  <!-- Section 5: কুরআনিক দর্শনের ৪টি স্তম্ভ -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৫</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        কুরআনিক দর্শনের ৪টি মৌলিক স্তম্ভ
      </h2>
    </div>

    <p class="text-gray-200">
      এই চারটি মৌলিক উপাদানের সমন্বয়েই গড়ে ওঠে পূর্ণাঙ্গ কুরআনিক দর্শন:
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Pillar 1 -->
      <div class="rounded-xl border border-[#d4af37]/30 bg-[#141d2b] p-6 space-y-3 relative overflow-hidden">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-lg">১</div>
          <div>
            <h3 class="text-lg font-bold font-sans text-[#f5e1a4]">অন্তরের চোখ (بصيرة)</h3>
            <span class="text-xs font-sans text-gray-400">সূরা আল-হাজ্জ ২২:৪৬</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
          জ্ঞান ও সত্য অবলোকন আসে হৃদয়ের গভীরতা থেকে। চোখ শুধু রূপ দেখে, আর অন্তর দেখে সেই রূপের অর্থ ও অস্তিত্বের সারমর্ম।
        </p>
      </div>

      <!-- Pillar 2 -->
      <div class="rounded-xl border border-[#d4af37]/30 bg-[#141d2b] p-6 space-y-3 relative overflow-hidden">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-lg">২</div>
          <div>
            <h3 class="text-lg font-bold font-sans text-[#f5e1a4]">হিকমাহ (حكمة)</h3>
            <span class="text-xs font-sans text-gray-400">সূরা আল-বাকারা ২:২৬৯</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
          তথ্য ও অন্তর্দৃষ্টির অপূর্ব মেলবন্ধন। কোনো বিষয়ের গভীরে প্রবেশ করে যথোপযুক্ত সিদ্ধান্ত ও সত্যে উপনীত হওয়ার জ্ঞান।
        </p>
      </div>

      <!-- Pillar 3 -->
      <div class="rounded-xl border border-[#d4af37]/30 bg-[#141d2b] p-6 space-y-3 relative overflow-hidden">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-lg">৩</div>
          <div>
            <h3 class="text-lg font-bold font-sans text-[#f5e1a4]">তাদাব্বুর (تدبّر)</h3>
            <span class="text-xs font-sans text-gray-400">সূরা মুহাম্মাদ ৪৭:২৪</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
          আয়াতের শেষ প্রান্ত ও পরিণতির গভীর মনন। কোনো কথার ওপর অগভীরভাবে ভেসে না গিয়ে তার অন্তর্নিহিত উদ্দেশ্য অনুসন্ধান করা।
        </p>
      </div>

      <!-- Pillar 4 -->
      <div class="rounded-xl border border-[#d4af37]/30 bg-[#141d2b] p-6 space-y-3 relative overflow-hidden">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-lg">৪</div>
          <div>
            <h3 class="text-lg font-bold font-sans text-[#f5e1a4]">তাকওয়া (تقوى)</h3>
            <span class="text-xs font-sans text-gray-400">সূরা আল-আনফাল ৮:২৯</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
          আত্মিক পরিশুদ্ধি ও আল্লাহভীতি, যা মানুষকে ফুরকান (সত্য ও মিথ্যার পার্থক্যকারী মানদণ্ড) অর্জনে সক্ষম করে তোলে।
        </p>
      </div>
    </div>
  </section>

  <!-- Section 6: তুলনামূলক পার্থক্য: কুরআনিক দর্শন বনাম বিজ্ঞান -->
  <section class="space-y-6 rounded-2xl border border-gray-800/80 bg-[#0e131d]/90 p-6 sm:p-8 shadow-xl">
    <div class="flex items-center gap-3 border-b border-gray-800 pb-4">
      <div class="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f5e1a4] font-bold text-sm">৬</div>
      <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4] tracking-tight">
        তুলনামূলক পার্থক্য: কুরআনিক দর্শন বনাম বিজ্ঞান
      </h2>
    </div>

    <div class="border-l-4 border-[#d4af37] bg-[#1a2333]/70 p-4 rounded-r-xl">
      <p class="text-[#fbeea8] font-sans font-medium text-base sm:text-lg">
        কুরআনিক দর্শন বিজ্ঞানের বহু পূর্বেই পরম সত্যকে ‘টের’ পায় এবং হৃদয়ঙ্গম করে। কারণ বিজ্ঞান দেখে বাহ্যিক চোখ ও ইন্দ্রিয় দিয়ে, আর কুরআন দেখে অন্তরের ঐশী আলো দিয়ে।
      </p>
    </div>

    <!-- Comparative Table -->
    <div class="overflow-x-auto rounded-xl border border-gray-800 bg-[#0c1017]">
      <table class="w-full text-left text-sm sm:text-base border-collapse">
        <thead>
          <tr class="bg-[#161f2e] text-[#f5e1a4] font-sans border-b border-gray-800">
            <th class="p-4 sm:p-5 font-bold uppercase tracking-wider text-xs">তুলনার মাপকাঠি</th>
            <th class="p-4 sm:p-5 font-bold uppercase tracking-wider text-xs text-[#f5e1a4]">কুরআনিক দর্শন (Quranic Philosophy)</th>
            <th class="p-4 sm:p-5 font-bold uppercase tracking-wider text-xs text-blue-300">অভিজ্ঞতাবাদী বিজ্ঞান (Empirical Science)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-800/70 font-sans">
          <!-- Row 1 -->
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">১. জ্ঞানের উৎস</td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>অন্তর, হিকমাহ ও আল্লাহ প্রদত্ত বোধ।</strong><br/>
              <span class="text-xs text-gray-400">তথ্যসূত্র: সূরা আল-হাজ্জ ২২:৪৬, সূরা বাকারা ২:২৬৯</span>
            </td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>ইন্দ্রিয়গ্রাহ্য তথ্য ও বাহ্যিক পর্যবেক্ষণ।</strong><br/>
              <span class="text-xs text-gray-400">তথ্যসূত্র: সূরা ১৭:৩৬ (“যার জ্ঞান নেই তার পেছনে ছুটো না” - বিজ্ঞানের প্রাথমিক ভিত্তি)</span>
            </td>
          </tr>

          <!-- Row 2 -->
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">২. সত্য উপলব্ধির ধরন</td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>মূল সত্য (Haqq) উপলব্ধি।</strong> বিস্তৃত ও সামগ্রিক; দৃশ্যমানের পেছনের অদৃশ্য ঐশী সুনান অবলোকন।<br/>
              <span class="text-xs text-gray-400">তথ্যসূত্র: ৩:১৯১ (সৃষ্টির উদ্দেশ্য নিয়ে গভীর চিন্তা)</span>
            </td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>দৃশ্যমান বাস্তবতার চুলচেরা বিশ্লেষণ।</strong> সীমিত ও পরীক্ষাযোগ্য ভৌতিক পরিমণ্ডলে সীমাবদ্ধ।<br/>
              <span class="text-xs text-gray-400">তথ্যসূত্র: ৫৫:৫-৯ (নির্দিষ্ট পরিমাপ ও ভারসাম্য)</span>
            </td>
          </tr>

          <!-- Row 3 -->
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">৩. সময়গত অগ্রগতি</td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>পূর্বে সত্য উপলব্ধি করে।</strong> কারণ এটি হিকমাহ ও তাকওয়ানির্ভর; অন্তর আগেই সত্যের সাক্ষ্য দেয়।<br/>
              <span class="text-xs text-gray-400">তথ্যসূত্র: ৮:২৯ (তাকওয়া থাকলে আল্লাহ ফুরকান দান করেন)</span>
            </td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>পরে পরীক্ষা দিয়ে প্রমাণ করে।</strong> ধীরে ধীরে বস্তুগত প্রমাণের দিকে অগ্রসর হয়।<br/>
              <span class="text-xs text-gray-400">তথ্যসূত্র: ৪১:৫৩ (“আমি তাদের দিগন্তে ও নিজেদের মধ্যে নিদর্শন দেখাব” - ভবিষ্যৎকাল)</span>
            </td>
          </tr>

          <!-- Row 4 -->
          <tr class="hover:bg-white/[0.02] transition-colors">
            <td class="p-4 sm:p-5 font-semibold text-[#f5e1a4]">৪. চূড়ান্ত লক্ষ্য</td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>অর্থ ও উদ্দেশ্য অনুসন্ধান।</strong> সৃষ্টির মেটাফিজিক্স, নৈতিকতা ও মহাজাগতিক সংযোগ উন্মোচন করা।
            </td>
            <td class="p-4 sm:p-5 text-gray-300 leading-relaxed">
              <strong>কীভাবে কাজ করে তা পরিমাপ করা।</strong> বস্তু ও শক্তির আচরণ, কার্যপদ্ধতি এবং গাণিতিক সূত্র নির্ধারণ।
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Summary Box -->
    <div class="rounded-xl border border-gray-800 bg-[#121824] p-5 space-y-3">
      <h3 class="text-lg font-bold font-sans text-[#f5e1a4]">সত্য আগে অন্তর পায়, পরে বাহ্যিক দৃষ্টি পায়</h3>
      <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
        পবিত্র কুরআন নিজেই স্পষ্ট করে দিয়েছে যে—সত্যের প্রথম অনুভূতি জাগ্রত হয় মানুষের অন্তরে, আর বহুকাল পর বিজ্ঞান তার ল্যাবরেটরিতে বস্তুগত প্রমাণের সাহায্যে সেই সত্যকে বাহ্যিক দৃষ্টির আওতায় নিয়ে আসে।
      </p>
    </div>
  </section>

  <!-- Synthesis & Final Conclusion Box -->
  <div class="rounded-2xl border border-[#d4af37]/50 bg-gradient-to-br from-[#182130] via-[#101722] to-[#0a0f17] p-6 sm:p-8 space-y-5 shadow-2xl">
    <div class="flex items-center gap-3 border-b border-[#d4af37]/20 pb-4">
      <span class="text-2xl">🌟</span>
      <h3 class="text-xl sm:text-2xl font-bold font-sans text-[#fbeea8]">
        উপসংহার: এক লাইনে দর্শনের সারকথা
      </h3>
    </div>

    <div class="space-y-4 text-gray-200 font-sans text-base sm:text-lg leading-relaxed">
      <div class="p-4 rounded-xl bg-[#0b0f16]/80 border border-[#d4af37]/30 space-y-2">
        <p class="text-[#f5e1a4] font-semibold">
          ✨ কুরআনের দর্শন = আল্লাহ প্রদত্ত অন্তরের হিকমাহ দিয়ে সমগ্র সৃষ্টিকে অবলোকন করা।
        </p>
        <p class="text-blue-300 font-semibold">
          🔬 বিজ্ঞান = চোখ ও ইন্দ্রিয় দিয়ে দেখা দৃশ্যমান বাস্তবতাকে পরিমাপ করা।
        </p>
      </div>

      <p>
        সূরা আল-হাজ্জের ৪৬ নম্বর আয়াতটিই এই চিরন্তন দর্শনের চূড়ান্ত দলিল:
      </p>
      
      <div class="text-center py-3">
        <p class="text-[#fbeea8] font-serif text-xl sm:text-2xl italic">
          “অন্তরের চোখই হলো প্রকৃত ও আসল দৃষ্টি — আর এটাই হলো জীবনের পরম দর্শন।”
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
    published_at: '2026-11-14T17:30:00.000Z',
    created_at: '2026-11-14T17:30:00.000Z',
    updated_at: '2026-11-14T17:30:00.000Z',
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
      name_bn: 'এম. লিয়াকত',
      name_en: 'Md Liakat',
      avatar_url: 'https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg'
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
  const sqlTempPath = path.resolve('scratch/insert-philosophy-article.sql');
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
    '2026-11-14T17:30:00.000Z',
    '2026-11-14T17:30:00.000Z',
    '2026-11-14T17:30:00.000Z',
    6,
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

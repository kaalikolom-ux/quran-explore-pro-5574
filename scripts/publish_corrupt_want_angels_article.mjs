// scripts/publish_corrupt_want_angels_article.mjs
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// Load environment variables
function loadEnv() {
  const envPath = path.resolve('.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    lines.forEach(line => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || '';
        if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
        if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
        process.env[key] = value.trim();
      }
    });
  }
}

loadEnv();

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "https://djoshusyzfsndnmwpoxd.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const ARTICLE_ID = "bdf78e04-7b03-4a9a-8996-72bc435badd8";
const SLUG = "i-am-corrupt-yet-want-angels-to-govern";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা
const CATEGORY_POLITICAL_ID = "a1b2c3d4-e5f6-7890-abcd-ef1234567890"; // রাজনৈতিক

const TITLE_BN = "আমি চোর, ভেজালকারী, প্রতারক, অথচ চাই দেশ চালাক মালাইকা";
const TITLE_EN = "I Am a Thief, an Adulterator, a Fraud, Yet I Expect Angels to Rule the Nation";

const EXCERPT_BN = "আমি ওজনে কম দিই, খাবারে ভেজাল মেশাই, নকল ওষুধ বিক্রি করি, অন্যের হক নষ্ট করি—অথচ স্বপ্ন দেখি দুর্নীতিমুক্ত রাষ্ট্রের যেখানে শাসন করবে মালাইকা! সূরা বাকারা ২:৩০, আর-রূম ৩০:৪১, আন-নাহল ১৬:৪৯, আনফাল ৮:৫৩, আস-সাফ ৬১:২-৩ ও আত-তূর ৫২:২১-এর আলোকে মানুষের সামষ্টিক দ্বিচারিতা, জীনগত মিথ্যা প্রত্যাশা এবং আত্ম-জবাবদিহির এক কঠোর রাজনৈতিক ও কুরআনিক ব্যবচ্ছেদ। আলম এম.-এর বিশ্লেষণ।";
const EXCERPT_EN = "I cheat weights, adulterate food, sell counterfeit medicine, and trample human rights—yet fantasize about an incorruptible utopia governed by angels! An unsparing Quranic, sociological, and political critique analyzing Surahs 2:30, 30:41, 16:49, 8:53, 61:2-3, and 52:21 — probing collective hypocrisy, behavioral inheritance, and systemic transformation by Alam M.";

const PUBLISHED_AT = "2026-09-29T15:25:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Confession Blockquote -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-destructive/10 via-destructive/5 to-transparent border-l-4 border-destructive text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “আমি একজন চোর।<br>
    আমি খাবারে ভেজাল দিই।<br>
    নকল ওষুধ তৈরি করে অসহায় মানুষের হাতে তুলে দিই।<br>
    ওজনে কম দিই।<br>
    মিথ্যা বলি, প্রতারণা করি, মানুষের হক নষ্ট করি।<br>
    তারপরও আমি চাই, আমার দেশটা এমন হোক যেখানে দুর্নীতি নেই, অন্যায় নেই, প্রতারণা নেই। <strong>আমি চাই দেশ পরিচালনা করুক মালাইকা।</strong>”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কিন্তু এই নির্মম প্রশ্নটা কি কখনো নিজেকে করেছি?
</p>

<!-- Two Piercing Questions Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 shadow-xs">
    <span class="text-xs font-mono font-bold text-primary block mb-2">মৌলিক প্রশ্ন ০১</span>
    <p class="text-sm sm:text-base font-serif font-bold text-foreground leading-relaxed">
      যে সমাজের মানুষ নিজেরা প্রতিটি পদে অন্যায় সৃষ্টি করে, সেই সমাজের জন্য আকাশ থেকে কি আলাদা কোনো জাতের শাসক এসে রাতারাতি ন্যায় প্রতিষ্ঠা করে দেবে?
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-destructive/30 bg-destructive/5 shadow-xs">
    <span class="text-xs font-mono font-bold text-destructive block mb-2">জৈবিক প্রশ্ন ০২</span>
    <p class="text-sm sm:text-base font-serif font-bold text-foreground leading-relaxed">
      আমার জীন (gene) থেকে কি কখনো কোনো মালাক বা ফেরেশতা পয়দা হতে পারে?
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআনের সার্বিক বক্তব্যের আলোকে এই প্রশ্নগুলোকে কোনো রাজনৈতিক আবেগ দিয়ে নয়, বরং গভীর মনস্তাত্ত্বিক ও সমাজতাত্ত্বিক বাস্তবতার ভেতর দিয়ে পরীক্ষা করতে হয়।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১.</span> মানুষ কেমন ব্যবস্থা তৈরি করে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আদমকে পৃথিবীতে স্থাপন করার প্রসঙ্গে কুরআনে একটি গভীর ও চিন্তাশীল সংলাপ এসেছে:
</p>

<!-- Ayah 2:30 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারাহ (২:৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">খলিফাহ ও ফাসাদ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِذْ قَالَ رَبُّكَ لِلْمَلَٰٓئِكَةِ إِنِّى جَاعِلٌ فِى ٱلْأَرْضِ خَلِيفَةً ۖ قَالُوٓا۟ أَتَجْعَلُ فِيهَا مَن يُفْسِدُ فِيهَا وَيَسْفِكُ ٱلدِّمَآءَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa-idh qāla rabbuka lil-malā’ikati innī jā‘ilun fīl-arḍi khalīfah. Qālū ataj‘alu fīhā man yufsidu fīhā wa-yasfiku d-dimā’...
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “আর যখন তোমার প্রতিপালক মালাইকার প্রতি বললেন, ‘আমি পৃথিবীতে একজন দায়িত্বপ্রাপ্ত প্রতিনিধি (খলিফাহ) স্থাপন করতে যাচ্ছি’, তারা বলল, ‘আপনি কি সেখানে এমন কাউকে স্থাপন করবেন যে সেখানে বিপর্যয় সৃষ্টি করবে এবং রক্তপাত ঘটাবে...’”
  </div>
</div>

<!-- 2-Root Linguistic Matrix -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-border/80 bg-secondary/30">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">খ-লা-ফা (خ ل ف)</span>
      <span class="font-arabic font-bold text-foreground">خَلِيفَةً</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      পরবর্তী হওয়া, স্থলাভিষিক্ত হওয়া, ঐশী আমানত ও দায়িত্বভার স্বাধীন ইচ্ছার মাধ্যমে গ্রহণ করা।
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-border/80 bg-secondary/30">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-destructive">ফা-সীন-দাল (ف س د)</span>
      <span class="font-arabic font-bold text-foreground">يُفْسِدُ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      ফাসাদ বা বিপর্যয় সৃষ্টি করা, কোনো সুস্থ ব্যবস্থার স্বাভাবিক ভারসাম্য নষ্ট করা, বিনষ্ট ও কলুষিত করা।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  অর্থাৎ পৃথিবীতে মানুষের উপস্থিতির সঙ্গে একটি নির্মম সম্ভাবনা প্রথম থেকেই পরিষ্কার: <strong>মানুষ পৃথিবীকে সুগঠিতও করতে পারে, আবার নিজের লোভ ও স্বেচ্ছাচারিতায় বিনষ্টও করতে পারে।</strong>
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">২.</span> আজকের চোর কি কাল মালাইকা চাইতে পারে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অবশ্যই চাইতে পারে। মানুষের মনস্তাত্ত্বিক চাওয়ার ওপর কোনো নিষেধাজ্ঞা নেই। কিন্তু মূল প্রশ্ন হচ্ছে: <strong>নিজের আচরণ পরিবর্তন না করে কেবল শাসকের পরিবর্তন চাইলে কি সমাজের মূল সমস্যার সমাধান হয়?</strong>
</p>

<!-- Everyday Micro-Corruption Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6 text-center">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-2xl mb-1.5">⚖️</div>
    <h3 class="text-xs font-bold text-primary">বাজারে ওজনে কম</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">দোকানদার থেকে আড়তদার—প্রতিটি কেজিতে গ্রাহককে ঠকানো</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-2xl mb-1.5">🧪</div>
    <h3 class="text-xs font-bold text-primary">খাবারে বিষাক্ত ভেজাল</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">দুধে কেমিক্যাল, ফলে ফরমালিন, মাছে বিষাক্ত রং</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-2xl mb-1.5">💊</div>
    <h3 class="text-xs font-bold text-primary">নকল ওষুধের বাণিজ্য</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">মৃত্যুপথযাত্রী রোগীর অসহায়ত্ব নিয়ে মুনাফা লোটা</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-2xl mb-1.5">💼</div>
    <h3 class="text-xs font-bold text-primary">ঘুষ ও ফাইল আটকে রাখা</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">টেবিলের নিচে হাত পাতা, অন্যায়কে 'ব্যবসার বুদ্ধি' বলা</p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  তারপর আমরা সবাই মিলে রাজপথে বা চায়ের টেবিলে সমস্বরে বলি: <em>“দেশটা ঠিক করে দাও!”</em><br>
  তাহলে প্রশ্নটা হবে: <strong>দেশটা কে নষ্ট করছে?</strong> শুধু সিংহাসনে বসা এক ব্যক্তি? নাকি বাজারের প্রতিটি স্তরে, অফিসের প্রতিটি ফাইলে, ব্যবসার প্রতিটি লেনদেনে, ব্যক্তি ও পরিবারের প্রতিটি স্তরে আমাদের দৈনন্দিন কর্মকাণ্ডই এই নষ্ট ব্যবস্থাকে জন্ম দিচ্ছে?
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৩.</span> সূরা আর-রূম ৩০:৪১ — মানুষের হাতের অর্জন
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন বিষয়টি কোনো ধোঁয়াশায় রাখেনি; অত্যন্ত নির্মম সত্যে উন্মোচিত করেছে:
</p>

<!-- Ayah 30:41 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আর-রূম (৩০:৪১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মানুষের হাতের অর্জন</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ظَهَرَ ٱلْفَسَادُ فِى ٱلْبَرِّ وَٱلْبَحْرِ بِمَا كَسَبَتْ أَيْدِى ٱلنَّاسِ لِيُذِيقَهُم بَعْضَ ٱلَّذِى عَمِلُوا۟ لَعَلَّهُمْ يَرْجِعُونَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Ẓahara al-fasādu fīl-barri wal-baḥri bimā kasabat aydin-nāsi liyudhīqahum ba‘ḍa alladhī ‘amilū la‘allahum yarji‘ūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “স্থল ও সমুদ্রে বিপর্যয় প্রকাশ পেয়েছে মানুষের হাত যা অর্জন করেছে তার কারণে, যাতে তিনি তাদেরকে তাদের কিছু কর্মের পরিণতি আস্বাদন করান, যেন তারা ফিরে আসে।”
  </div>
</div>

<!-- Core Takeaway Card -->
<div class="my-6 p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
  <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-lg">
    ⚡
  </div>
  <div>
    <h4 class="font-bold text-foreground text-sm sm:text-base">কুরআনিক রাজনৈতিক সূত্র:</h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed mt-1">
      কুরআন সামাজিক অবক্ষয় ও রাষ্ট্রব্যবস্থার সংকটকে কেবল একজন দূরবর্তী শাসকের ঘাড়ে চাপিয়ে দায়মুক্তি দেয়নি। <strong>بِمَا كَسَبَتْ أَيْدِي النَّاسِ</strong>—মানুষের হাত যা অর্জন করে, সমাজের প্রতিটি স্তরের যৌথ কর্মই তার সামষ্টিক পরিণতি তৈরি করে।
    </p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৪.</span> তাহলে মালাইকা কি দেশ চালাবে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে আরেকটি রাজনৈতিক রূপকথা পরিষ্কার হওয়া দরকার। কোনো রাষ্ট্রে নাগরিকরা চরম দুর্নীতিগ্রস্ত ও প্রতারক হয়ে জীবনযাপন করবে, আর তাদের রাষ্ট্র পরিচালনা করার জন্য আকাশ থেকে “মালাইকা” বা ফেরেশতা নেমে এসে দেশ চালাবে—কুরআন এমন কোনো রাজনৈতিক কল্পনা শেখায় না।
</p>

<!-- Ayah 16:49 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নাহল (১৬:৪৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মালাইকার বিনম্র আনুগত্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَلِلَّهِ يَسْجُدُ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ مِن دَآبَّةٍ وَٱلْمَلَٰٓئِكَةُ وَهُمْ لَا يَسْتَكْبِرُونَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa lillāhi yasjudu mā fī as-samāwāti wa mā fīl-arḍi min dābbatin wal-malā’ikatu wa hum lā yastakbirūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “আসমানসমূহে যা কিছু আছে এবং পৃথিবীতে যে সকল চলমান সৃষ্টিই আছে, তারা এবং মালাইকা আল্লাহর জন্য সিজদাবনত হয়; আর তারা অহংকার করে না।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  মালাইকা আল্লাহর মহাজাগতিক বিধানের এক নিখুঁত ও অহংকারহীন বাস্তবায়নকারী শক্তি। মানুষের সমাজ পরিচালনার দায়িত্ব স্বয়ং মানুষের ওপর—খলিফাহ হিসেবে তার স্বাধীন সদিচ্ছা ও নৈতিক আমানতের ওপর অর্পিত।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৫.</span> আমার জীন কি কখনো মালাক তৈরি করতে পারে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  যদি <strong>জীন (gene)</strong> বলতে জীববিজ্ঞানের জিন বোঝানো হয়, তবে উত্তর দ্ব্যর্থহীন: <strong>না।</strong> মানুষের ক্রোমোজোম থেকে মানুষই জন্ম নেয়, মালাইকা নয়।<br>
  কিন্তু এই প্রশ্নের ভেতর একটি তীব্র রূপক সত্য লুকিয়ে আছে:
</p>

<!-- Behavioral Inheritance Comparison -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-destructive/30 bg-destructive/5">
    <h3 class="text-sm font-bold text-destructive mb-2 flex items-center gap-2">
      <span>⚠️ কর্মের বিষাক্ত উত্তরাধিকার</span>
    </h3>
    <ul class="text-xs sm:text-sm font-serif text-foreground/85 space-y-2 list-disc list-inside">
      <li>সন্তান দেখে বাবা ওজনে কম দেওয়াকে 'ব্যবসার লাভ' বলে।</li>
      <li>পরিবারে শেখানো হয় ঘুষ দেওয়া ছাড়া চাকরি অসম্ভব।</li>
      <li>নকল পণ্য বেঁচে বড়লোক হওয়াকে 'সাফল্য' বলে হাততালি দেওয়া হয়।</li>
      <li>অন্যের হক মেরে খাওয়ায় কোনো লজ্জা বা অনুশোচনা থাকে না।</li>
    </ul>
  </div>

  <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5">
    <h3 class="text-sm font-bold text-primary mb-2 flex items-center gap-2">
      <span>🌱 এর অনিবার্য সামাজিক ফসল</span>
    </h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      আমরা আমাদের পরবর্তী প্রজন্মের কোষে কোনো মালাইকাসুলভ চরিত্র ঢেলে দিচ্ছি না। আমরা তাদের ভেতরে রোপণ করছি আমাদের নিজের অপরাধ ও প্রতারণার নিরবচ্ছিন্ন ধারাবাহিকতা। কাল যখন এই প্রজন্ম বড় হয়ে পুলিশ, আমলা, বিচারক, ডাক্তার বা মন্ত্রী হবে—তারা ঠিক সেই সমাজটাই উপহার দেবে যা তারা ঘরে ও বাজারে শিখে বড় হয়েছে।
    </p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৬.</span> মানুষ যেমন, তার তৈরি ব্যবস্থাও তেমন
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের চিরন্তন অপরিবর্তনীয় সমাজবিজ্ঞান ঘোষণা করে:
</p>

<!-- Ayah 8:53 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনফাল (৮:৫৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অভ্যন্তরীণ পরিবর্তনের শর্ত</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ذَٰلِكَ بِأَنَّ ٱللَّهَ لَمْ يَكُ مُغَيِّرًا نِّعْمَةً أَنْعَمَهَا عَلَىٰ قَوْمٍ حَتَّىٰ يُغَيِّرُوا۟ مَا بِأَنفُسِهِمْ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Dhālika bi-anna Allāha lam yaku mughayyiran ni‘matan an‘amahā ‘alā qawmin ḥattā yughayyirū mā bi-anfusihim.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “এটি এজন্য যে, আল্লাহ কোনো সম্প্রদায়ের ওপর যে অনুগ্রহ প্রদান করেছেন, তারা নিজেরা নিজেদের মধ্যে যা আছে তা পরিবর্তন না করা পর্যন্ত তিনি তা পরিবর্তনকারী নন।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  শব্দটি খেয়াল করুন: <strong>حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ</strong>—<em>যতক্ষণ না তারা নিজেদের ভেতরের অবস্থাকে পরিবর্তিত করে</em>। পরিবর্তনের মূল চালিকাশক্তি কোনো বাহ্যিক রাজনৈতিক স্লোগান বা নতুন কোনো দলীয় ব্যানার নয়; ভেতরের নৈতিক মানুষটির রূপান্তরই রাষ্ট্র ও সমাজের রূপান্তরের সূচনাপত্র।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৭.</span> আমার চাওয়া আর আমার কাজের দ্বিমুখী বিভাজন
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন এই তীব্র দ্বিমুখী কপটতাকে সরাসরি প্রশ্নবিদ্ধ করেছে:
</p>

<!-- Ayah 61:2-3 Card -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/10 text-destructive border border-destructive/20">
      📖 সূরা আস-সাফ (৬১:২-৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কথা ও কাজের বৈপরীত্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لِمَ تَقُولُونَ مَا لَا تَفْعَلُونَ ۝ كَبُرَ مَقْتًا عِندَ ٱللَّهِ أَن تَقُولُوا۟ مَا لَا تَفْعَلُونَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Yā ayyuhā alladhīna āmanū lima taqūlūna mā lā taf‘alūn. Kabura maqtan ‘inda Allāhi an taqūlū mā lā taf‘alūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “হে বিশ্বাসীগণ, তোমরা যা করো না তা কেন বলো? তোমরা যা করো না তা বলা আল্লাহর কাছে অত্যন্ত ক্রোধোদ্দীপক ও গর্হিত।”
  </div>
</div>

<!-- Double Standard Comparative Table -->
<div class="my-6 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs">
  <div class="bg-secondary/40 px-5 py-3 border-b border-border/70">
    <h3 class="text-sm font-bold text-foreground">আমাদের সামষ্টিক দ্বিমুখী চরিত্রের ব্যবচ্ছেদ</h3>
  </div>
  <div class="divide-y divide-border/60 text-xs sm:text-sm font-serif">
    <div class="grid grid-cols-2 p-3.5 hover:bg-secondary/20 transition-colors">
      <div class="text-primary font-semibold">আমার প্রত্যাশা (মুখের কথা)</div>
      <div class="text-destructive font-semibold">আমার বাস্তবতা (হাতের কাজ)</div>
    </div>
    <div class="grid grid-cols-2 p-3.5">
      <div>আমি চাই দেশে ১০০% সুবিচার প্রতিষ্ঠিত হোক।</div>
      <div class="text-foreground/80">কিন্তু নিজে দুর্বল বা কর্মচারীর ন্যায্য পাওনা আটকে রাখি।</div>
    </div>
    <div class="grid grid-cols-2 p-3.5">
      <div>আমি চাই বাজারে খাঁটি ও বিশুদ্ধ খাবার থাকুক।</div>
      <div class="text-foreground/80">কিন্তু আমি নিজে সবজিতে কেমিক্যাল বা মাছে বিষ মিশাই।</div>
    </div>
    <div class="grid grid-cols-2 p-3.5">
      <div>আমি চাই উন্নত ও মানবিক স্বাস্থ্যসেবা।</div>
      <div class="text-foreground/80">কিন্তু আমি নকল অ্যান্টিবায়োটিক বিক্রি করে বাড়ি-গাড়ি বানাই।</div>
    </div>
    <div class="grid grid-cols-2 p-3.5">
      <div>আমি চাই দুর্নীতিমুক্ত সরকারি প্রশাসন।</div>
      <div class="text-foreground/80">কিন্তু নিজের কাজটা আগে করাতে গিয়ে টেবিলে ঘুষের খাম এগিয়ে দিই।</div>
    </div>
    <div class="grid grid-cols-2 p-3.5">
      <div>আমি চাই প্রতারণাহীন সৎ এক মানবিক সমাজ।</div>
      <div class="text-foreground/80">কিন্তু নিজের ধান্দাবাজি ও ফাঁকিবাজিকে বলি ‘ব্যবসার বুদ্ধি’।</div>
    </div>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৮.</span> দেশ বদলানোর আগে “মানুষ” কে বদলাবে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  দেশ কোনো বিমূর্ত কল্পনা নয়। দেশ মানে মানুষ। বাজার মানে মানুষ। প্রশাসন মানে মানুষ। ব্যবসা মানে মানুষ। আইন প্রয়োগও করে মানুষ, আবার ঘুষ খেয়ে আইন ভাঙেও মানুষ।
</p>

<!-- Ayah 52:21 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আত-তূর (৫২:২১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অর্জিত কর্মের দায়বদ্ধতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    كُلُّ ٱمْرِئٍۭ بِمَا كَسَبَ رَهِينٌ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Kullu imri'in bimā kasaba rahīn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “প্রত্যেক ব্যক্তি তার অর্জিত কর্মের কাছে দায়বদ্ধ ও আবদ্ধ।”
  </div>
</div>

<!-- Root R-H-N Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল ব্যবচ্ছেদ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">ر ه ن</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>رَهِين (রাহীন)</strong> এসেছে <strong>রা-হা-নুন (ر ه ن)</strong> মূল থেকে। এর মূল অর্থক্ষেত্রে রয়েছে: <em>বন্ধক থাকা, কোনো কিছুর শর্তে আটকে থাকা, দায়বদ্ধ থাকা</em>। অর্থাৎ নিজের কর্মের ফল থেকে মানুষ কোনোভাবেই নিজেকে বিচ্ছিন্ন করতে পারে না।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৯.</span> তাই প্রশ্নটা বদলে ফেলি — নিজের দিকে তাকাও
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  “দেশ কেন ভালো হচ্ছে না?”—এই অলস বিলাপ বন্ধ করে আসুন আয়নার সামনে দাঁড়িয়ে নিজেকে ৬টি প্রশ্ন করি:
</p>

<!-- Self-Audit Checklist Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card flex items-start gap-3 shadow-xs">
    <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">১</span>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">আমি কি দোকানে বা ব্যবসায় পরিমাপে শতভাগ সঠিক ওজন দিই?</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card flex items-start gap-3 shadow-xs">
    <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">২</span>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">আমি কি খাবারে কোনো ক্ষতিকর কেমিক্যাল না মিশিয়ে পণ্য বিক্রি করি?</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card flex items-start gap-3 shadow-xs">
    <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৩</span>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">আমি কি নকল ও নিম্নমানের পণ্যকে আসল বলে গ্রাহকের হাতে তুলে দিই না?</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card flex items-start gap-3 shadow-xs">
    <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৪</span>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">আমি কি মানুষের রোগ ও অসহায়ত্বকে গলাকাটা মুনাফার হাতিয়ার বানাই না?</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card flex items-start gap-3 shadow-xs">
    <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৫</span>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">আমি কি কারও ন্যায্য পাওনা ও আমানত পুরোপুরি ফিরিয়ে দিই?</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card flex items-start gap-3 shadow-xs">
    <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৬</span>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">আমি কি নিজের সুবিধার জন্য ট্রাফিক বা নাগরিক নিয়ম ভাঙা বন্ধ করেছি?</p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  যদি উত্তর “না” হয়, তাহলে শুধু শাসকের পরিবর্তন চেয়ে কী লাভ? কারণ যে মানুষটি আজ নিজের ছোট দোকানে বসে ৫ টাকার ভেজাল দেয়, সে কাল রাষ্ট্রক্ষমতায় বসলে ৫ হাজার কোটির দুর্নীতি করার সুযোগ খুঁজবে। আর যে মানুষটি নিজের ছোট কাজেও অবিচল সততা রক্ষা করে, সে যেকোনো অবস্থানেই একটি ন্যায়ভিত্তিক সমাজের ভিত্তিপ্রস্তর।
</p>

<!-- Grand Golden Synthesis Box -->
<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm">
  <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/30 uppercase tracking-wider">
    চূড়ান্ত সত্য ও সমাধান
  </span>
  <h3 class="text-xl sm:text-2xl font-bold font-serif text-foreground mt-3 mb-4">
    শেষ প্রশ্ন
  </h3>
  <blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed mb-5">
    “আমি যে ন্যায়ভিত্তিক দেশের স্বপ্ন দেখি, সেই দেশের প্রথম নাগরিক হিসেবে আমার নিজের আচরণই তার প্রথম পরীক্ষা।”
  </blockquote>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed max-w-xl mx-auto">
    মালাইকা আমার জীন থেকে জন্মাবে কি না, কুরআন এমন কোনো রূপকথা বলে না। কিন্তু আমার <strong>কর্মের ধারাবাহিকতা</strong> যে আমার পরবর্তী প্রজন্ম ও সমগ্র রাষ্ট্রব্যবস্থাকে গ্রাস করবে—এ বিষয়ে কুরআনের ঘোষণা অকাট্য:
  </p>
  <div class="mt-4 p-4 rounded-xl bg-secondary/40 border border-border/70 inline-block">
    <span class="font-arabic text-xl text-primary font-bold block" dir="rtl">
      ظَهَرَ ٱلْفَسَادُ فِى ٱلْبَرِّ وَٱلْبَحْرِ بِمَا كَسَبَتْ أَيْدِى ٱلنَّاسِ
    </span>
    <p class="text-xs font-serif text-foreground/90 mt-1">
      “স্থল ও সমুদ্রে বিপর্যয় প্রকাশ পেয়েছে মানুষের হাত যা অর্জন করেছে তার কারণে।” (৩০:৪১)
    </p>
  </div>
</div>

<p class="text-center text-sm font-serif text-muted-foreground my-6">
  অতএব দেশকে বদলানোর পূর্বে শুধু সিংহাসনের দিকে তাকিয়ে না থেকে একবার নিজের হাতের দিকে তাকান।
</p>
`;

const CONTENT_EN = `<!-- Lead Intro Confession Blockquote -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-destructive/10 via-destructive/5 to-transparent border-l-4 border-destructive text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “I am a thief.<br>
    I adulterate food.<br>
    I manufacture and sell counterfeit medication to vulnerable patients.<br>
    I cheat scales and weights.<br>
    I lie, defraud, and violate the rights of my fellow humans.<br>
    Yet I passionately demand that my nation become free of corruption, injustice, and greed. <strong>I expect angels (Malaikah) to descend and govern my country.</strong>”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Have we ever dared to confront ourselves with the real questions?
</p>

<!-- Two Piercing Questions Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 shadow-xs">
    <span class="text-xs font-mono font-bold text-primary block mb-2">Fundamental Question 01</span>
    <p class="text-sm sm:text-base font-serif font-bold text-foreground leading-relaxed">
      In a society where citizens actively generate corruption at every marketplace level, will an alien breed of angelic rulers arrive from the outside to magically establish justice?
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-destructive/30 bg-destructive/5 shadow-xs">
    <span class="text-xs font-mono font-bold text-destructive block mb-2">Biological Question 02</span>
    <p class="text-sm sm:text-base font-serif font-bold text-foreground leading-relaxed">
      Can our genetic pool (genes) ever give birth to angels (Malaikah)?
    </p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">1.</span> What Kind of System Does Humanity Generate?
</h2>

<!-- Ayah 2:30 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Baqarah (2:30)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Khalifah & Fasad</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِذْ قَالَ رَبُّكَ لِلْمَلَٰٓئِكَةِ إِنِّى جَاعِلٌ فِى ٱلْأَرْضِ خَلِيفَةً ۖ قَالُوٓا۟ أَتَجْعَلُ فِيهَا مَن يُفْسِدُ فِيهَا وَيَسْفِكُ ٱلدِّمَآءَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa-idh qāla rabbuka lil-malā’ikati innī jā‘ilun fīl-arḍi khalīfah. Qālū ataj‘alu fīhā man yufsidu fīhā wa-yasfiku d-dimā’...
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “And when your Lord said to the angels, 'Indeed, I am making upon the earth a steward (Khalifah),' they said, 'Will You place upon it one who causes corruption therein and sheds blood...?'”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Two polar realities emerge: <strong>Khalifah</strong> (moral stewardship under root <em>Kh-L-F</em>) versus <strong>Fasad</strong> (systemic destruction of equilibrium under root <em>F-S-D</em>). Humanity possesses the agency either to construct righteousness or dismantle it.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">2.</span> Surah Ar-Rum (30:41) — What Human Hands Have Earned
</h2>

<!-- Ayah 30:41 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Ar-Rum (30:41)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Bima Kasabat Aydin-Nas</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ظَهَرَ ٱلْفَسَادُ فِى ٱلْبَرِّ وَٱلْبَحْرِ بِمَا كَسَبَتْ أَيْدِى ٱلنَّاسِ لِيُذِيقَهُم بَعْضَ ٱلَّذِى عَمِلُوا۟ لَعَلَّهُمْ يَرْجِعُونَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Ẓahara al-fasādu fīl-barri wal-baḥri bimā kasabat aydin-nāsi...
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “Corruption has appeared throughout the land and sea by reason of what the hands of people have earned, that He may let them taste part of what they have done that perhaps they will return.”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  The Quran refuses to reduce societal breakdown to the misdeeds of a distant despot alone. <em>Bimā kasabat aydī an-nās</em>: the collective output of our own hands creates the prevailing sociopolitical order.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">3.</span> Genetic Inheritance vs Behavioral Succession
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  While our biological genes obviously produce human offspring and never angels, what matters is <strong>behavioral inheritance</strong>. When parents normalize shortchanging weights, bribery, adulteration, and deception as 'commercial acumen', they cultivate a new generation that will inherit and expand those very corruptions across civil service, commerce, and governance.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">4.</span> The Criterion of Inward Transformation (8:53)
</h2>

<!-- Ayah 8:53 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Anfal (8:53)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Yughayyirū Mā Bi-anfusihim</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ذَٰلِكَ بِأَنَّ ٱللَّهَ لَمْ يَكُ مُغَيِّرًا نِّعْمَةً أَنْعَمَهَا عَلَىٰ قَوْمٍ حَتَّىٰ يُغَيِّرُوا۟ مَا بِأَنفُسِهِمْ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Dhālika bi-anna Allāha lam yaku mughayyiran ni‘matan an‘amahā ‘alā qawmin ḥattā yughayyirū mā bi-anfusihim.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “That is because Allah would not change a favor which He had bestowed upon a people until they change what is in themselves.”
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">5.</span> Collective Schizophrenia: Saying What We Do Not Do (61:2-3)
</h2>

<!-- Ayah 61:2-3 Card -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-card p-6 shadow-xs">
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لِمَ تَقُولُونَ مَا لَا تَفْعَلُونَ ۝ كَبُرَ مَقْتًا عِندَ ٱللَّهِ أَن تَقُولُوا۟ مَا لَا تَفْعَلُونَ
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “O you who have attained security, why do you say that which you do not do? Most hateful it is with Allah that you say that which you do not do.” (61:2-3)
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  We yearn for clean governance while slipping bribes under desks; we plead for pure groceries while injecting chemicals into perishables; we clamor for righteous merchants while manipulating scales. The pathology lies within our disconnect between words and deeds.
</p>

<!-- Grand Conclusion Box -->
<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm">
  <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/30 uppercase tracking-wider">
    Sociopolitical Synthesis
  </span>
  <h3 class="text-xl sm:text-2xl font-bold font-serif text-foreground mt-3 mb-4">
    The Ultimate Self-Audit
  </h3>
  <blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed mb-4">
    “The just society we envision must face its first practical test in our own personal conduct.”
  </blockquote>
  <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-2 max-w-xl mx-auto">
    Before crying out for righteous rulers, examine the integrity of your own hands. As Surah At-Tur (52:21) declares: <em>Kullu imri'in bimā kasaba rahīn</em> — Every soul is held in pledge by its own deeds.
  </p>
</div>
`;

async function main() {
  console.log("==================================================");
  console.log("🚀 PUBLISHING ARTICLE: " + TITLE_BN);
  console.log("==================================================");

  const author = {
    id: AUTHOR_ID,
    name_bn: "আলম এম.",
    name_en: "Alam M",
    bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  };

  const primaryCategory = {
    id: CATEGORY_QURANIC_ID,
    name_bn: "কুরআনিক",
    name_en: "Quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
    sort_order: 2,
    is_restricted: false,
    show_in_menu: true
  };

  const researchCategory = {
    id: CATEGORY_RESEARCH_ID,
    name_bn: "গবেষণা",
    name_en: "Research",
    slug: "research",
    description_bn: "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
    description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
    sort_order: 4,
    is_restricted: false,
    show_in_menu: true
  };

  const politicalCategory = {
    id: CATEGORY_POLITICAL_ID,
    name_bn: "রাজনৈতিক",
    name_en: "Political",
    slug: "political",
    description_bn: "কুরআনের দৃষ্টিতে রাষ্ট্রনীতি, সুশাসন, সামষ্টিক ন্যায়বিচার ও রাজনৈতিক নৈতিকতার পর্যালোচনা।",
    description_en: "Quranic perspectives on governance, justice, political ethics, and socio-economic responsibility.",
    sort_order: 5,
    is_restricted: false,
    show_in_menu: true
  };

  const tags = [
    "কুরআনিক",
    "গবেষণা",
    "রাজনৈতিক",
    "রাজনীতি",
    "মালাইকা",
    "খলিফাহ",
    "ফাসাদ",
    "আত্ম-জবাবদিহি",
    "সমাজ সংস্কার",
    "আলম এম"
  ];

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
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID, CATEGORY_POLITICAL_ID],
    categories: [primaryCategory, researchCategory, politicalCategory],
    tags: tags,
    author: author,
    category: primaryCategory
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
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID, CATEGORY_POLITICAL_ID],
    tags: tags,
    author: author,
    category: primaryCategory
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

  // Ensure political category exists in STATIC_CATEGORIES
  if (!metaContent.includes('"political"')) {
    console.log("Adding 'political' category to STATIC_CATEGORIES in staticArticlesMeta.ts...");
    const catTarget = 'export const STATIC_CATEGORIES: StaticCategory[] = [';
    metaContent = metaContent.replace(catTarget, `${catTarget}\n  ${JSON.stringify(politicalCategory, null, 2)},`);
  }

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
  const migrationPath = path.resolve('supabase/migrations/20260929153000_insert_corrupt_want_angels_article.sql');
  const sql = `-- Migration: Insert Rich Text Article: i-am-corrupt-yet-want-angels-to-govern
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
  ARRAY['কুরআনিক', 'গবেষণা', 'রাজনৈতিক', 'রাজনীতি', 'মালাইকা', 'খলিফাহ', 'ফাসাদ', 'আত্ম-জবাবদিহি', 'সমাজ সংস্কার', 'আলম এম']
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

  // 5. Direct Supabase Upsert
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      console.log('5. Syncing to remote Supabase articles table...');
      const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

      const dbPayload = {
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
        tags: tags
      };

      const { data, error } = await supabase.from('articles').upsert(dbPayload, { onConflict: 'id' });
      if (error) {
        console.warn('⚠️ Supabase upsert note (RLS/key):', error.message);
      } else {
        console.log('✅ Successfully synced to Supabase articles table!');
      }
    } catch (e) {
      console.warn('⚠️ Supabase sync exception:', e.message);
    }
  }

  console.log("🎉 Complete! Article " + SLUG + " successfully registered.");
}

main().catch(console.error);

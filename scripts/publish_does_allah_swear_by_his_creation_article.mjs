// scripts/publish_does_allah_swear_by_his_creation_article.mjs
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

const ARTICLE_ID = "6a7f8e12-4c5b-4d9e-87a3-9b1c2d3e4f5a";
const SLUG = "does-allah-swear-by-his-creation-la-uqsimu";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "আল্লাহ কি তাঁর সৃষ্টির কসম করেন?";
const TITLE_EN = "Does Allah Swear by His Creation? An In-Depth Linguistic Analysis of 'La Uqsimu' in the Quran";

const EXCERPT_BN = "কুরআনের কিছু আয়াতের প্রচলিত অনুবাদে মনে হয় আল্লাহ তাঁর সৃষ্টির বিভিন্ন বস্তুর কসম করেছেন। কিন্তু আরবি 'لَا أُقْسِمُ' (লা উকসিমু) এবং 'فَلَا أُقْسِمُ'-এর 'لَا' (না)-কে অকার্যকর না ধরে তার স্বাভাবিক অস্বীকৃতির অর্থে পড়লে কী দাঁড়ায়? সূরা আল-হাক্কাহ, আল-ওয়াকিয়াহ, আল-কিয়ামাহ ও আল-মা'আরিজের আলোকে 'কসম' ও 'আকসামা' মূলশব্দের গভীর ভাষাতাত্ত্বিক ও গবেষণামূলক পর্যালোচনা। আলম এম.-এর বিশ্লেষণ।";
const EXCERPT_EN = "Conventional translations suggest that Allah swears oaths by worldly creations such as stars, dawn, the Day of Resurrection, or the human soul. But what if the particle 'La' in 'La Uqsimu' is retained in its literal grammatical negative sense? An investigative linguistic analysis of the root Q-S-M and divine oaths across Surahs Al-Haqqah, Al-Waqi'ah, Al-Qiyamah, and Al-Ma'arij by Alam M.";

const PUBLISHED_AT = "2026-09-30T07:45:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Blockquote -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের কিছু আয়াতের প্রচলিত অনুবাদ পড়লে মনে হয়, আল্লাহ তাঁর নিজের সৃষ্টির বিভিন্ন বস্তুর কসম করেছেন। কোথাও নক্ষত্রের অবস্থান, কোথাও কিয়ামতের দিন, কোথাও নফস, কোথাও নগর, কোথাও পূর্ব ও পশ্চিমের রবের কসম করার কথা বলা হয়েছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কিন্তু একটি মৌলিক প্রশ্ন থেকে যায়:
</p>

<!-- Two Piercing Linguistic Questions Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 shadow-xs">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
      <span class="text-xs font-mono font-bold text-primary uppercase tracking-wider">তাত্ত্বিক প্রশ্ন ০১</span>
    </div>
    <p class="text-base sm:text-lg font-serif font-bold text-foreground leading-relaxed">
      আল্লাহ কি সত্যিই তাঁর নিজের সৃষ্টির কসম করেন?
    </p>
    <p class="text-xs sm:text-sm text-muted-foreground mt-2 leading-normal">
      স্রষ্টা কি তাঁর নিজের সত্যতা প্রমাণে তাঁরই সৃষ্ট কোনো নশ্বর বস্তুকে সাক্ষী বা শপথের বস্তু হিসেবে ব্যবহার করেন?
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 shadow-xs">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
      <span class="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">ভাষাতাত্ত্বিক প্রশ্ন ০২</span>
    </div>
    <p class="text-base sm:text-lg font-serif font-bold text-foreground leading-relaxed">
      নাকি আরবি <span class="font-arabic font-bold text-amber-700 dark:text-amber-300">لَا أُقْسِمُ</span> ও <span class="font-arabic font-bold text-amber-700 dark:text-amber-300">فَلَا أُقْسِمُ</span>-এর অনুবাদে কেবল একটি অনুমান প্রতিষ্ঠিত হয়েছে?
    </p>
    <p class="text-xs sm:text-sm text-muted-foreground mt-2 leading-normal">
      যা আরবি বাক্যটির একমাত্র সম্ভাব্য অর্থ নয়, বরং ব্যাকরণবিদদের একটি বিশেষ ব্যাখ্যামূলক মত মাত্র।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই প্রশ্নের উত্তর খুঁজতে হলে প্রচলিত অনুবাদ দিয়ে শুরু না করে কুরআনের আরবি ভাষার দিকে ফিরে যেতে হবে।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 1 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">১</span>
  “কসম” শব্দটির মূল কী?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে <strong class="text-primary font-bold">ق س م (ক্বাফ-সীন-মীম)</strong> মূলের বিভিন্ন রূপ পাওয়া যায়।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এই মূল থেকে এসেছে তিনটি প্রধান শব্দরূপ:
</p>

<!-- 3-Card Root Derivations Grid -->
<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">অতীতকাল (Verb)</span>
      <span class="font-arabic font-bold text-lg text-foreground">أَقْسَمَ</span>
    </div>
    <div class="font-bold text-sm text-foreground">আকসামা</div>
    <p class="text-xs text-muted-foreground mt-1">সে শপথ করেছিল বা দৃঢ় প্রতিজ্ঞা করেছিল।</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">বর্তমান/ভবিষ্যৎ (Verb)</span>
      <span class="font-arabic font-bold text-lg text-foreground">أُقْسِمُ</span>
    </div>
    <div class="font-bold text-sm text-foreground">উকসিমু</div>
    <p class="text-xs text-muted-foreground mt-1">আমি শপথ করছি বা আমি শপথ করি।</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">বিশেষ্য (Noun)</span>
      <span class="font-arabic font-bold text-lg text-foreground">قَسَمٌ</span>
    </div>
    <div class="font-bold text-sm text-foreground">কাসামুন</div>
    <p class="text-xs text-muted-foreground mt-1">শপথ, অঙ্গীকার বা বণ্টনকৃত অংশ।</p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  প্রচলিত আরবি অভিধানগত ব্যবহারে <strong>أَقْسَمَ (আকসামা)</strong>-এর অর্থ শপথ করা বা কোনো কথা দৃঢ়ভাবে ঘোষণা করা। মানুষের ক্ষেত্রে কুরআনে এর ব্যবহার খুব স্পষ্ট।
</p>

<!-- Ayah 5:53 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মায়িদাহ (৫:৫৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মানুষের শপথ ও আকসামা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَهَٰٓؤُلَآءِ ٱلَّذِينَ أَقْسَمُوا۟ بِٱللَّهِ جَهْدَ أَيْمَٰنِهِمْ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    A-hā’ulā’illadhīna aqsamū billāhi jahda aymānihim...
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “এরা কি তারাই, যারা আল্লাহর নামে তাদের সর্বশক্তি দিয়ে শপথ করেছিল?”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে <strong>أَقْسَمُوا (আকসামূ)</strong>-এর সঙ্গে <strong>بِاللَّهِ (বিল্লাহ)</strong> রয়েছে এবং প্রসঙ্গটি মানুষের শপথের কথা বলছে। অতএব <strong>أَقْسَمَ (আকসামা)</strong> শব্দটির সঙ্গে “শপথ করা” অর্থের সম্পর্ক কুরআনে অবশ্যই আছে।
</p>

<div class="p-4 rounded-xl border border-border/80 bg-secondary/30 my-4 text-sm sm:text-base font-serif leading-relaxed">
  💡 <strong>কিন্তু এখানেই শেষ নয়।</strong> কারণ আল্লাহর বক্তব্যে যে নির্মাণটি বারবার এসেছে তা সাধারণ مثبت (ইতিবাচক) <em>“আকসামা”</em> নয়, বরং তা হলো:
  <div class="flex flex-wrap items-center gap-3 mt-3">
    <span class="px-3 py-1.5 rounded-lg bg-card border border-border font-arabic text-lg font-bold text-primary">لَا أُقْسِمُ (লা উকসিমু)</span>
    <span class="text-xs font-mono text-muted-foreground">অথবা</span>
    <span class="px-3 py-1.5 rounded-lg bg-card border border-border font-arabic text-lg font-bold text-primary">فَلَا أُقْسِمُ (ফালা উকসিমু)</span>
  </div>
  <p class="mt-2 text-xs sm:text-sm text-muted-foreground">এখানেই মূল ভাষাতাত্ত্বিক প্রশ্নের সূচনা হয়।</p>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 2 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">২</span>
  <span class="font-arabic">لَا أُقْسِمُ</span> (লা উকসিমু) আসলে কী বলছে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  <strong>لَا (লা)</strong> আরবি ভাষায় সাধারণত <strong>অস্বীকৃতি বা নাকারা (نَفْي)</strong> বোঝায়। যেমন সূরা আল-বাকারাহ ২:২-এ:
</p>

<div class="my-4 p-4 rounded-xl border border-border bg-card">
  <div class="flex items-center justify-between mb-1">
    <span class="text-xs font-mono text-primary font-semibold">সূরা আল-বাকারাহ ২:২</span>
    <span class="font-arabic font-bold text-lg text-foreground">لَا رَيْبَ فِيهِ</span>
  </div>
  <div class="text-xs text-muted-foreground font-mono italic">Lā rayba fīh</div>
  <div class="text-sm font-serif text-foreground/90 mt-1">অর্থ: <em>“এতে কোনো সন্দেহ নেই।”</em></div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে <strong>لَا (লা)</strong>-কে বাদ দেওয়া যায় না। এটি সরাসরি বাক্যের মূল অর্থকে ইতিবাচক থেকে নেতিবাচক করে।
</p>

<!-- Word Breakdown Box -->
<div class="my-6 p-5 rounded-2xl border border-border bg-secondary/20">
  <h4 class="text-xs font-mono font-bold text-primary uppercase tracking-wider mb-3">সরাসরি কাঠামোগত সমীকরণ</h4>
  <div class="flex flex-wrap items-center gap-2 text-sm sm:text-base font-serif">
    <span class="px-3 py-1 rounded-md bg-card border border-border font-arabic font-bold text-foreground">لَا (লা)</span>
    <span class="text-muted-foreground">= না (অস্বীকৃতি)</span>
    <span class="text-muted-foreground font-bold">+</span>
    <span class="px-3 py-1 rounded-md bg-card border border-border font-arabic font-bold text-foreground">أُقْسِمُ (উকসিমু)</span>
    <span class="text-muted-foreground">= আমি শপথ করি</span>
    <span class="text-muted-foreground font-bold">➔</span>
    <span class="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/30 font-bold text-primary">“আমি শপথ করি না”</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অথচ প্রচলিত অনুবাদে অনেক জায়গায় <strong>لَا أُقْسِمُ (লা উকসিমু)</strong>-কে অনুবাদ করা হয়েছে:
</p>

<div class="my-4 p-4 rounded-xl border-l-4 border-amber-500 bg-amber-500/10 text-amber-950 dark:text-amber-200 font-serif font-bold text-base sm:text-lg">
  “আমি শপথ করছি...”
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অর্থাৎ <strong>لَا (লা)</strong>-এর স্বাভাবিক নাকারা অর্থটি অনুবাদে রাখা হয়নি! এটি কেন করা হয়েছে?
</p>

<div class="p-5 rounded-2xl border border-border bg-card shadow-xs my-6 text-sm sm:text-base font-serif leading-relaxed text-foreground/90">
  ঐতিহ্যগত আরবি ব্যাখ্যায় বলা হয়েছে, এখানে <strong>لَا (লা)</strong> বিশেষ rhetorical function-এ এসেছে এবং একে কখনো <strong>زَائِدَة (যায়িদাহ)</strong> বা অর্থগতভাবে অতিরিক্ত particle হিসেবে ব্যাখ্যা করা হয়েছে।
  <div class="mt-3 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs sm:text-sm text-destructive-foreground">
    ⚠️ <strong>সতর্ক পর্যবেক্ষণ:</strong> কিন্তু একটি শব্দকে “অতিরিক্ত” বলা একটি grammatical interpretation বা মানুষের ব্যাখ্যামূলক অনুমান। আরবি মূল আয়াতে শব্দটি যে শারীরিকভাবে উপস্থিত আছে, সেটি একটি সরাসরি অনস্বীকার্য ভাষাগত তথ্য।
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 3 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৩</span>
  সূরা আল-হাক্কাহ ৬৯:৩৮-৩৯-এর ব্যবচ্ছেদ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখন সরাসরি মূল আয়াতে ফিরে আসি:
</p>

<!-- Ayah 69:38-39 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হাক্কাহ (৬৯:৩৮-৩৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দৃশ্য ও অদৃশ্য জগৎ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَلَآ أُقْسِمُ بِمَا تُبْصِرُونَ ۝ وَمَا لَا تُبْصِرُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fa-lā uqsimu bimā tubṣirūn. Wa mā lā tubṣirūn.
  </div>
</div>

<!-- Word-by-word Breakdown Table -->
<div class="my-6 overflow-x-auto">
  <table class="w-full text-left text-xs sm:text-sm border-collapse rounded-xl overflow-hidden border border-border">
    <thead class="bg-secondary/60 text-foreground font-semibold">
      <tr>
        <th class="p-3 border-b border-border font-arabic text-right">আরবি অংশ</th>
        <th class="p-3 border-b border-border font-mono">উচ্চারণ</th>
        <th class="p-3 border-b border-border">শব্দগত অর্থ</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/60 font-serif">
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-primary">فَـ</td>
        <td class="p-3 font-mono text-muted-foreground">ফা</td>
        <td class="p-3 text-foreground">অতএব / ফলে / সুতরাং</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-destructive">لَا</td>
        <td class="p-3 font-mono text-muted-foreground">লা</td>
        <td class="p-3 text-foreground font-bold">না (নেতিবাচক/অস্বীকৃতি)</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-primary">أُقْسِمُ</td>
        <td class="p-3 font-mono text-muted-foreground">উকসিমু</td>
        <td class="p-3 text-foreground">আমি শপথ করি</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-foreground">بِمَا</td>
        <td class="p-3 font-mono text-muted-foreground">বিমা</td>
        <td class="p-3 text-foreground">যা / যা কিছুর দ্বারা</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-foreground">تُبْصِرُونَ</td>
        <td class="p-3 font-mono text-muted-foreground">তুবসিরূন</td>
        <td class="p-3 text-foreground">তোমরা প্রত্যক্ষ করো / দেখতে পাও</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-foreground">وَمَا لَا تُبْصِرُونَ</td>
        <td class="p-3 font-mono text-muted-foreground">ওয়া মা লা তুবসিরূন</td>
        <td class="p-3 text-foreground">এবং যা তোমরা প্রত্যক্ষ করো না / দেখতে পাও না</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে একটি অসাধারণ ও নিখুঁত ভাষাগত সমান্তরালতা (Linguistic Parallelism) রয়েছে:
</p>

<!-- Dual Parallel Box -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 text-center">
    <span class="font-arabic text-lg font-bold text-primary block mb-1">مَا تُبْصِرُونَ</span>
    <span class="text-xs font-mono text-muted-foreground block mb-2">মা তুবসিরূন</span>
    <span class="text-sm font-serif font-bold text-foreground">যা তোমরা প্রত্যক্ষ করো</span>
  </div>
  <div class="p-4 rounded-xl border border-border bg-card text-center">
    <span class="font-arabic text-lg font-bold text-foreground block mb-1">مَا لَا تُبْصِرُونَ</span>
    <span class="text-xs font-mono text-muted-foreground block mb-2">মা লা তুবসিরূন</span>
    <span class="text-sm font-serif font-bold text-foreground">যা তোমরা প্রত্যক্ষ করো না</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অর্থাৎ কুরআন একই সঙ্গে সৃষ্টির দুটি সামগ্রিক ক্ষেত্রকে সামনে এনেছে: <strong>যা প্রত্যক্ষ করা যায় এবং যা প্রত্যক্ষ করা যায় না।</strong>
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখন যদি <strong>لَا أُقْسِمُ (লা উকসিমু)</strong>-এর <strong>لَا (লা)</strong>-কে তার স্বাভাবিক নাকারা অর্থে রাখা হয়, তাহলে একটি সতর্ক ও শব্দঘনিষ্ঠ পাঠ দাঁড়ায়:
</p>

<div class="p-5 rounded-2xl border-l-4 border-emerald-500 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200 font-serif font-medium text-base sm:text-lg my-6 leading-relaxed">
  “অতএব, তোমরা যা প্রত্যক্ষ করো তার শপথ আমি করি না, এবং যা তোমরা প্রত্যক্ষ করো না তারও নয়।”
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এটি প্রচলিত <em>“আমি যা তোমরা দেখতে পাও তার শপথ করছি”</em> এর চেয়ে অর্থগতভাবে সম্পূর্ণ ১৮০ ডিগ্রি বিপরীত ও আলাদা!
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 4 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৪</span>
  “আল্লাহ সৃষ্টির কসম করছেন” ধারণাটি কোথা থেকে এলো?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  প্রচলিত অনুবাদের প্রক্রিয়াটি লক্ষ করলে দেখা যায় কীভাবে অর্থ পরিবর্তিত হয়েছে:
</p>

<!-- 2-Step Flowchart Card -->
<div class="my-6 p-5 rounded-2xl border border-border bg-card shadow-xs">
  <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
    <div class="flex-1 p-4 rounded-xl bg-secondary/40 border border-border/70 w-full">
      <span class="text-xs font-mono font-bold text-destructive block mb-1">পদক্ষেপ ০১ (Semantic Shift)</span>
      <div class="font-arabic font-bold text-base text-foreground">فَلَا أُقْسِمُ ➔ “আমি শপথ করছি”</div>
      <p class="text-xs text-muted-foreground mt-1">'লা' (না)-কে অকার্যকর বা বাক্যালংকার ধরে নেওয়া হয়।</p>
    </div>
    <div class="text-muted-foreground font-bold">➕</div>
    <div class="flex-1 p-4 rounded-xl bg-secondary/40 border border-border/70 w-full">
      <span class="text-xs font-mono font-bold text-primary block mb-1">পদক্ষেপ ০২ (Object Linking)</span>
      <div class="font-arabic font-bold text-base text-foreground">بِمَا تُبْصِرُونَ ➔ “যা তোমরা দেখতে পাও”</div>
      <p class="text-xs text-muted-foreground mt-1">সৃষ্টির সাথে শপথকে সরাসরি সংযুক্ত করা হয়।</p>
    </div>
    <div class="text-muted-foreground font-bold">➔</div>
    <div class="flex-1 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 w-full">
      <span class="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 block mb-1">প্রচলিত ফলাফল</span>
      <div class="text-sm font-serif font-bold text-foreground">“আমি যা তোমরা দেখতে পাও তার শপথ করছি।”</div>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে একটি গুরুত্বপূর্ণ <em>semantic step</em> নেওয়া হয়েছে: <strong>لَا (লা)</strong>-কে অর্থগতভাবে সম্পূর্ণ অকার্যকর ধরা হয়েছে। যদি <strong>لَا (লা)</strong>-কে স্বাভাবিক অর্থে রাখা হয়, তাহলে বাক্যটি আর “আমি শপথ করছি” থাকে না।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4 font-semibold text-primary">
  তাই “আল্লাহ তাঁর সৃষ্টির কসম করেছেন” সরাসরি আরবি শব্দের অনুবাদ নয়। এটি لَا أُقْسِمُ (লা উকসিমু)-এর একটি বিশেষ grammatical interpretation-এর ফল।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 5 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৫</span>
  সূরা আল-ওয়াকিয়াহ ৫৬:৭৫-৭৭-এর গভীর পর্যালোচনা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের আরও একটি অত্যন্ত আলোচিত ও গুরুত্বপূর্ণ প্যাসেজ হলো সূরা আল-ওয়াকিয়াহ:
</p>

<!-- Ayah 56:75-77 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ওয়াকিয়াহ (৫৬:৭৫-৭৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নক্ষত্র, কাসাম ও সম্মানিত কুরআন</span>
  </div>
  
  <div class="space-y-4">
    <div>
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono text-primary font-bold">আয়াত ৭৫</span>
        <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground" dir="rtl">
          فَلَآ أُقْسِمُ بِمَوَٰقِعِ ٱلنُّجُومِ ۝
        </p>
      </div>
      <div class="text-xs text-muted-foreground font-mono italic">Fa-lā uqsimu bimawāqi‘in-nujūm</div>
    </div>
    
    <div class="pt-3 border-t border-border/50">
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono text-primary font-bold">আয়াত ৭৬</span>
        <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground" dir="rtl">
          وَإِنَّهُۥ لَقَسَمٌ لَّوْ تَعْلَمُونَ عَظِيمٌ ۝
        </p>
      </div>
      <div class="text-xs text-muted-foreground font-mono italic">Wa innahū laqasamul-law ta‘lamūna ‘aẓīm</div>
    </div>

    <div class="pt-3 border-t border-border/50">
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono text-primary font-bold">আয়াত ৭৭</span>
        <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground" dir="rtl">
          إِنَّهُۥ لَقُرْءَانٌ كَرِيمٌ ۝
        </p>
      </div>
      <div class="text-xs text-muted-foreground font-mono italic">Innahū la-qur’ānun karīm</div>
    </div>
  </div>
</div>

<div class="p-5 rounded-2xl border border-border bg-secondary/30 my-6">
  <span class="text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider block mb-2">প্রচলিত অনুবাদ:</span>
  <p class="text-sm sm:text-base font-serif italic text-foreground/90 leading-relaxed">
    “আমি নক্ষত্রসমূহের অবস্থানের শপথ করছি। আর যদি তোমরা জানতে, নিশ্চয়ই এটি এক মহাশপথ। নিশ্চয়ই এটি সম্মানিত কুরআন।”
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কিন্তু আবারও প্রথম শব্দটি লক্ষ করুন: <strong>فَلَا أُقْسِمُ (ফালা উকসিমু)</strong>—এখানে <strong>لَا (লা)</strong> স্পষ্টভাবে বিদ্যমান।
</p>

<ul class="space-y-3 font-serif text-base sm:text-lg text-foreground/90 my-4 list-none pl-0">
  <li class="flex items-start gap-2.5">
    <span class="text-primary font-bold">✦</span>
    <span>৭৬ নং আয়াতে এসেছে: <strong>لَقَسَمٌ (লাকাসামুন)</strong>—এখানে <em>কাসাম</em> নাউন এসেছে। অর্থাৎ একই প্যাসেজে ক্রিয়া <em>উকসিমু</em> এবং বিশেষ্য <em>কাসাম</em>-এর সম্পর্ক দেখা যাচ্ছে।</span>
  </li>
  <li class="flex items-start gap-2.5">
    <span class="text-primary font-bold">✦</span>
    <span>কিন্তু ৭৭ নং আয়াতে এসেই বলা হয়েছে: <strong>إِنَّهُ لَقُرْآنٌ كَرِيمٌ</strong> — <em>“নিশ্চয়ই এটি এক সম্মানিত কুরআন।”</em></span>
  </li>
</ul>

<div class="p-4 rounded-xl border border-primary/20 bg-primary/5 text-sm sm:text-base font-serif text-foreground/90">
  📌 <strong>সিদ্ধান্ত:</strong> ৭৫-৭৭ আয়াত তিনটি একসঙ্গে পড়া অপরিহার্য। শুধু ৭৫-কে বিচ্ছিন্ন করে “নক্ষত্রের শপথ” বললে প্যাসেজের পরবর্তী বক্তব্যের সঙ্গে তার সুসংহত সম্পর্ক পরীক্ষা করা হয় না।
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 6 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৬</span>
  সূরা আল-কিয়ামাহ ৭৫:১-৪ আরও বড় প্রশ্ন তোলে
</h2>

<!-- Ayah 75:1-4 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-কিয়ামাহ (৭৫:১-৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কিয়ামত, নফস ও অস্থির পুনর্গঠন</span>
  </div>
  
  <div class="space-y-4">
    <div>
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono text-primary font-bold">আয়াত ১</span>
        <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground" dir="rtl">
          لَآ أُقْسِمُ بِيَوْمِ ٱلْقِيَٰمَةِ ۝
        </p>
      </div>
      <div class="text-xs text-muted-foreground font-mono italic">Lā uqsimu bi-yawmil-qiyāmah</div>
    </div>
    
    <div class="pt-3 border-t border-border/50">
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono text-primary font-bold">আয়াত ২</span>
        <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground" dir="rtl">
          وَلَآ أُقْسِمُ بِٱلنَّفْسِ ٱللَّوَّامَةِ ۝
        </p>
      </div>
      <div class="text-xs text-muted-foreground font-mono italic">Wa lā uqsimu bin-nafsil-lawwāmah</div>
    </div>

    <div class="pt-3 border-t border-border/50">
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono text-primary font-bold">আয়াত ৩</span>
        <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground" dir="rtl">
          أَيَحْسَبُ ٱلْإِنسَٰنُ أَلَّن نَّجْمَعَ عِظَامَهُۥ ۝
        </p>
      </div>
      <div class="text-xs text-muted-foreground font-mono italic">Ayahsabul-insānu allan najma‘a ‘iẓāmah</div>
      <div class="text-sm font-serif text-foreground/80 mt-1">অর্থ: “মানুষ কি মনে করে যে আমরা তার অস্থিসমূহ একত্র করব না?”</div>
    </div>

    <div class="pt-3 border-t border-border/50">
      <div class="flex items-center justify-between">
        <span class="text-xs font-mono text-primary font-bold">আয়াত ৪</span>
        <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground" dir="rtl">
          بَلَىٰ قَٰدِرِينَ عَلَىٰٓ أَن نُّسَوِّىَ بَنَانَهُۥ ۝
        </p>
      </div>
      <div class="text-xs text-muted-foreground font-mono italic">Balā qādirīna ‘alā an nusawwiya banānah</div>
      <div class="text-sm font-serif text-foreground/80 mt-1">অর্থ: “অবশ্যই। আমরা তার আঙুলের অগ্রভাগ পর্যন্ত সুবিন্যস্ত করতে সক্ষম।”</div>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে প্রথম দুই আয়াতেই <strong>لَا (লা)</strong> দুবার এসেছে: <strong>لَا أُقْسِمُ (লা উকসিমু)</strong> এবং <strong>وَلَا أُقْسِمُ (ওয়া লা উকসিমু)</strong>।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  যদি দুটোকেই সরাসরি নাকারা হিসেবে পড়ি:
</p>

<div class="p-5 rounded-2xl border-l-4 border-primary bg-primary/10 font-serif font-medium text-base sm:text-lg text-foreground my-4">
  “আমি কিয়ামতের দিনের শপথ করি না, এবং অনুযোগশীল নফসেরও শপথ করি না।”
</div>

<!-- Root Analysis: Lawwamah -->
<div class="my-6 p-5 rounded-2xl border border-border bg-card shadow-xs">
  <div class="flex items-center justify-between mb-3 border-b border-border/60 pb-2">
    <span class="text-xs font-mono font-bold text-primary">শব্দমূল বিশ্লেষণ</span>
    <span class="font-arabic font-bold text-lg text-foreground">ٱللَّوَّامَةِ (আল-লাওয়ামাহ)</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    এর মূল হলো <strong>ل و م (লাম-ওয়াও-মীম)</strong>। এই মূলের অর্থক্ষেত্রে রয়েছে নিন্দা, অনুযোগ, ভর্ৎসনা, দোষারোপ ইত্যাদি। কিন্তু আয়াতটি নিজে এটিকে কোনো নির্দিষ্ট মনস্তাত্ত্বিক সত্তা হিসেবে সংজ্ঞায়িত করছে না।
  </p>
  <div class="mt-3 p-3 rounded-xl bg-secondary/50 text-xs sm:text-sm text-foreground/85 font-serif">
    💡 তাই প্রচলিত <strong>“তিরস্কারকারী নফস / আত্মা”</strong>-র পরিবর্তে অপেক্ষাকৃত সতর্ক অনুবাদ হলো: <strong class="text-primary">“অনুযোগশীল নফস”</strong>। এখানে নফস (نَفْس)-কেও কোনো অলৌকিক metaphysical সত্তা হিসেবে সরাসরি চাপিয়ে দেওয়া হচ্ছে না।
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অন্যদিকে <strong>لَا (লা)</strong>-কে rhetorical particle ধরে নিলে অর্থ দাঁড়ায়: <em>“আমি কিয়ামতের দিনের শপথ করছি। আমি অনুযোগশীল নফসের শপথ করছি।”</em>
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4 font-semibold text-destructive">
  দুটি পাঠের মধ্যে ব্যবধান পর্বতপ্রমাণ। তাই 'লা'-এর প্রকৃত ব্যাকরণগত ভূমিকা বিবেচনা না করে প্রচলিত অনুবাদকে চূড়ান্ত ধরে নেওয়া সমীচীন নয়।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 7 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৭</span>
  সূরা আল-মা‘আরিজ ৭০:৪০-৪১ বিষয়টি পরিষ্কার করে দেয়
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এবার সেই আয়াতটি দেখি যা আলোচনাটিকে শতভাগ স্বচ্ছ করে দেয়:
</p>

<!-- Ayah 70:40-41 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মা‘আরিজ (৭০:৪০-৪১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">উদয় ও অস্তের রব</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَلَآ أُقْسِمُ بِرَبِّ ٱلْمَشَٰرِقِ وَٱلْمَغَٰرِبِ إِنَّا لَقَٰدِرُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fa-lā uqsimu birabbil-mashāriqi wal-maghāribi innā laqādirūn.
  </div>
</div>

<!-- Word Breakdown Grid for 70:40 -->
<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm font-serif my-6">
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-primary block text-base">فَـ</span>
    <span class="text-muted-foreground">অতএব</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-destructive block text-base">لَا</span>
    <span class="text-muted-foreground">না</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-primary block text-base">أُقْسِمُ</span>
    <span class="text-muted-foreground">আমি শপথ করি</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-foreground block text-base">بِرَبِّ</span>
    <span class="text-muted-foreground">রবের দ্বারা / রবের শপথ</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-foreground block text-base">ٱلْمَشَٰرِقِ</span>
    <span class="text-muted-foreground">উদয়স্থানসমূহ</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-foreground block text-base">وَٱلْمَغَٰرِبِ</span>
    <span class="text-muted-foreground">এবং অস্তস্থানসমূহ</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-foreground block text-base">إِنَّا</span>
    <span class="text-muted-foreground">নিশ্চয়ই আমরা</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-foreground block text-base">لَقَٰدِرُونَ</span>
    <span class="text-muted-foreground">অবশ্যই সক্ষম</span>
  </div>
</div>

<div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 my-6 leading-relaxed font-serif text-sm sm:text-base">
  🔍 <strong>লক্ষণীয় ভাষাগত সত্য:</strong> এখানে “কসম” নামে কোনো বিশেষ্য (Noun) নেই। আছে <strong>أُقْسِمُ (উকসিমু)</strong> = একটি ক্রিয়া, এবং তার ঠিক পূর্বে রয়েছে <strong>لَا (লা)</strong>।
  <div class="mt-3 p-3 rounded-xl bg-card border border-border text-foreground font-semibold">
    সরাসরি পাঠ: <em>“অতএব, আমি পূর্বসমূহ ও পশ্চিমসমূহের রবের শপথ করি না... নিশ্চয়ই আমরা সক্ষম।”</em>
  </div>
  <p class="mt-2 text-xs sm:text-sm text-muted-foreground">
    প্রচলিত অনুবাদ অবশ্য এটিকে “আমি পূর্ব ও পশ্চিমসমূহের রবের শপথ করছি” করেছে, কিন্তু এখানেও <strong>لَا (লা)</strong>-কে সম্পূর্ণ অর্থহীন ও নীরব ধরে নেওয়া হয়েছে।
  </p>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 8 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৮</span>
  কুরআনে কি “أَقْسَمَ (আকসামা)” অবশ্যই শপথ বোঝায়?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  না, বিষয়টিকে এত সরলীকরণ করা যায় না। কারণ <strong>ق س م (ক্বাফ-সীন-মীম)</strong> মূলের অন্যান্য রূপগুলোতে বিভাজন, অংশ নির্ধারণ বা তীরের সাহায্যে ভাগ্য নির্ধারণের ধারণাও পাওয়া যায়।
</p>

<!-- Ayah 5:3 Excerpt -->
<div class="my-6 p-4 rounded-xl border border-border bg-card">
  <div class="flex items-center justify-between mb-2">
    <span class="text-xs font-mono text-primary font-bold">সূরা আল-মায়িদাহ (৫:৩)</span>
    <span class="font-arabic font-bold text-lg text-foreground">وَأَن تَسْتَقْسِمُوا۟ بِٱلْأَزْلَٰمِ</span>
  </div>
  <div class="text-xs font-mono text-muted-foreground italic">Wa an tastaqsimū bil-azlām</div>
  <div class="text-sm font-serif text-foreground/90 mt-2">
    এখানে <strong>تَسْتَقْسِمُوا (তাসতাকসিমূ)</strong>-কে “শপথ করা” অনুবাদ করা যায় না; এখানে তীরের মাধ্যমে ভাগ্যবণ্টন বা ভাগ্য নির্ধারণের প্রাচীন আরব পদ্ধতির কথা বলা হয়েছে।
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অর্থাৎ <strong>ق س م (ক্বাফ-সীন-মীম)</strong> মূলটির অর্থজগৎ (Semantic Field) কেবল একটি সংকীর্ণ “শপথ” শব্দের ভেতর আবদ্ধ নয়। তবে এর অর্থ এই নয় যে <em>আকসামা</em>-র শপথের অর্থ নেই—মানুষের ক্ষেত্রে তা স্পষ্ট। মূল প্রশ্ন হলো:
</p>

<div class="p-4 rounded-xl bg-secondary/50 border border-border text-center font-serif text-base sm:text-lg font-bold text-primary">
  “لَا أُقْسِمُ (লা উকসিমু) নির্মাণে এই ক্রিয়াটি ঠিক কী ধরনের rhetorical function পালন করছে?”
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 9 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৯</span>
  “لَا (লা)”কে অতিরিক্ত বলা কি বাধ্যতামূলক?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  <strong>না, এটি কোনোভাবেই বাধ্যতামূলক নয়।</strong> এটি প্রাচীন ব্যাকরণবিদদের একটি বিশেষ মতমাত্র। ক্লাসিক্যাল আরবি ব্যাখ্যার ধারায় <em>লা উকসিমু</em> নিয়ে বহু মতভেদ রয়েছে। কেউ <em>লা</em>-কে অতিরিক্ত বলেছেন, আবার কেউ এটিকে মূল অস্বীকৃতির অর্থে বহাল রেখেছেন।
</p>

<!-- 5-Step Methodology Cards -->
<div class="my-6">
  <h4 class="text-xs font-mono font-bold text-primary uppercase tracking-wider mb-3">আমাদের নিরপেক্ষ গবেষণার ৫টি পদ্ধতিগত স্তর:</h4>
  <div class="space-y-2.5 font-serif text-sm sm:text-base">
    <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
      <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">১</span>
      <span>প্রথমে আরবি শব্দটিকে সরাসরি স্বীকার করা (টেক্সটকে অগ্রাহ্য না করা)।</span>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
      <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">২</span>
      <span>শব্দটির স্বাভাবিক ও স্বভাবসিদ্ধ অর্থ (নাকারা/না) পরীক্ষা করা।</span>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
      <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">৩</span>
      <span>একই ধরনের বাক্যগঠনের অন্যান্য কুরআনিক ব্যবহারের সাথে তুলনা করা।</span>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
      <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">৪</span>
      <span>পুরো প্যাসেজের পূর্বাপর প্রসঙ্গ (Socio-Linguistic Context) অনুধাবন করা।</span>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
      <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">৫</span>
      <span>সামগ্রিক কুরআনের কেন্দ্রীয় তাওহীদ ও স্রষ্টা-সৃষ্টির দূরত্বের সাথে সামঞ্জস্য পরীক্ষা করা।</span>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  শুরুতেই “আল্লাহ সৃষ্টির কসম করছেন” এই পূর্বধারণা মাথায় নিয়ে <strong>لَا (লা)</strong>-কে অকার্যকর প্রমাণ করার চেষ্টা কোনো সৎ ভাষাতাত্ত্বিক পদ্ধতি হতে পারে না।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 10 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">১০</span>
  ৬৯:৪০-৪৩-এ আসলে কী নিয়ে আলোচনা হচ্ছে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  সূরা আল-হাক্কাহ ৬৯:৩৮-৩৯-এর পরপরই আয়াতগুলোর বক্তব্য লক্ষ করুন:
</p>

<!-- Verses 69:40-43 Sequence -->
<div class="my-6 rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
  <div>
    <div class="flex items-center justify-between">
      <span class="text-xs font-mono text-primary font-bold">আয়াত ৪০</span>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground" dir="rtl">
        إِنَّهُۥ لَقَوْلُ رَسُولٍ كَرِيمٍ ۝
      </p>
    </div>
    <div class="text-sm font-serif text-foreground/90 mt-1">“নিশ্চয়ই এটি এক সম্মানিত রাসূলের বক্তব্য।”</div>
  </div>

  <div class="pt-3 border-t border-border/50">
    <div class="flex items-center justify-between">
      <span class="text-xs font-mono text-primary font-bold">আয়াত ৪১</span>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground" dir="rtl">
        وَمَا هُوَ بِقَوْلِ شَاعِرٍ ۚ قَلِيلًا مَّا تُؤْمِنُونَ ۝
      </p>
    </div>
    <div class="text-sm font-serif text-foreground/90 mt-1">“এবং এটি কোনো কবির বক্তব্য নয়; তোমরা খুব অল্পই বিশ্বাস করো।”</div>
  </div>

  <div class="pt-3 border-t border-border/50">
    <div class="flex items-center justify-between">
      <span class="text-xs font-mono text-primary font-bold">আয়াত ৪২</span>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground" dir="rtl">
        وَلَا بِقَوْلِ كَاهِنٍ ۚ قَلِيلًا مَّا تَذَكَّرُونَ ۝
      </p>
    </div>
    <div class="text-sm font-serif text-foreground/90 mt-1">“এবং কোনো গণক বা কাহিনের বক্তব্যও নয়; তোমরা খুব অল্পই উপদেশ গ্রহণ করো।”</div>
  </div>

  <div class="pt-3 border-t border-border/50">
    <div class="flex items-center justify-between">
      <span class="text-xs font-mono text-primary font-bold">আয়াত ৪৩</span>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground font-bold text-primary" dir="rtl">
        تَنزِيلٌ مِّن رَّبِّ ٱلْعَٰلَمِينَ ۝
      </p>
    </div>
    <div class="text-sm font-serif text-foreground font-bold mt-1">“এটি সৃষ্টিজগতসমূহের রবের পক্ষ থেকে অবতারণ।”</div>
  </div>
</div>

<!-- Sequential Context Flow Diagram -->
<div class="my-6 p-5 rounded-2xl border border-border bg-secondary/30">
  <h4 class="text-xs font-mono font-bold text-primary uppercase tracking-wider mb-3">প্যাসেজের চিন্তার ক্রমধারা:</h4>
  <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs">
    <div class="p-3 rounded-xl bg-card border border-border">
      <span class="font-bold block text-primary mb-1">ধাপ ১</span>
      <span class="text-foreground">যা প্রত্যক্ষ করো ও যা প্রত্যক্ষ করো না</span>
    </div>
    <div class="p-3 rounded-xl bg-card border border-border">
      <span class="font-bold block text-primary mb-1">ধাপ ২</span>
      <span class="text-foreground">বক্তব্যটির প্রকৃত স্বরূপ</span>
    </div>
    <div class="p-3 rounded-xl bg-card border border-border">
      <span class="font-bold block text-primary mb-1">ধাপ ৩</span>
      <span class="text-foreground">কবির নয়, কাহিনের নয়</span>
    </div>
    <div class="p-3 rounded-xl bg-primary/10 border border-primary/30">
      <span class="font-bold block text-primary mb-1">ধাপ ৪</span>
      <span class="text-foreground font-bold">রব্বুল আলামীনের ওহী</span>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অতএব ৬৯:৩৮-৪৩-এর পুরো প্যাসেজের কেন্দ্রবিন্দু কেবল কোনো বস্তুর কসম খাওয়া নয়। বরং <strong>বক্তব্যটির ঐশী উৎস, এর প্রকৃতি এবং মহাসত্যতা</strong>।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 11 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">১১</span>
  তাহলে “আল্লাহ সৃষ্টির কসম করেন” কথাটি কতটা নিশ্চিত?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এই গবেষণায় তিনটি স্পষ্ট স্তরকে আলাদাভাবে দেখতে হবে:
</p>

<!-- 3-Column Comparative Matrix -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-blue-500/30 bg-blue-500/5 shadow-xs">
    <div class="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mb-2">স্তর ০১: সরাসরি পর্যবেক্ষণ</div>
    <div class="font-arabic text-lg font-bold text-foreground mb-1">لَا أُقْسِمُ / فَلَا أُقْسِمُ</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এটি সরাসরি কুরআনের আরবি পাঠ। এখানে 'না' (لَا) দ্ব্যর্থহীনভাবে উপস্থিত।
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 shadow-xs">
    <div class="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mb-2">স্তর ০২: প্রচলিত ব্যাখ্যা</div>
    <div class="text-sm font-bold text-foreground mb-1">“আমি শপথ করছি”</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      'লা' কে অলংকারিক ধরে ইতিবাচক শপথ অনুবাদ। ফলস্বরূপ দাবি ওঠে: “আল্লাহ সৃষ্টির কসম করছেন”।
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 shadow-xs">
    <div class="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mb-2">স্তর ০৩: বিকল্প ভাষাতাত্ত্বিক পাঠ</div>
    <div class="text-sm font-bold text-foreground mb-1">“আমি শপথ করি না”</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      'লা'-এর স্বভাবসিদ্ধ অস্বীকৃতি বহাল। তখন স্রষ্টার সৃষ্টির শপথ করার ধারণা স্বয়ংক্রিয়ভাবে বাতিল হয়ে যায়।
    </p>
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 12 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">১২</span>
  ৬৯:৩৮-৩৯-এর একটি সতর্ক অনুবাদ
</h2>

<div class="my-6 p-6 rounded-2xl border border-primary/30 bg-card shadow-xs">
  <p class="text-right font-arabic text-xl sm:text-2xl text-foreground mb-2" dir="rtl">
    فَلَآ أُقْسِمُ بِمَا تُبْصِرُونَ ۝ وَمَا لَا تُبْصِرُونَ ۝
  </p>
  <div class="text-xs font-mono text-muted-foreground italic mb-4">
    Fa-lā uqsimu bimā tubṣirūn. Wa mā lā tubṣirūn.
  </div>
  <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 text-base sm:text-lg font-serif font-medium text-foreground leading-relaxed">
    “অতএব, তোমরা যা প্রত্যক্ষ করো তার শপথ আমি করি না, এবং যা তোমরা প্রত্যক্ষ করো না তারও নয়।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  তবে এটিকে একমাত্র চূড়ান্ত অনুবাদ বলা এখনই যুক্তিসঙ্গত হবে না; কারণ <em>লা উকসিমু</em>-র rhetorical function নিয়ে আরবি ব্যাকরণে মতভেদ রয়েছে। কিন্তু অন্তত একটি ঐতিহাসিক সত্য প্রতিষ্ঠিত:
</p>

<div class="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive-foreground text-sm sm:text-base font-serif font-semibold">
  “আমি যা দেখতে পাই তার শপথ করছি” বা “আল্লাহ তাঁর সৃষ্টির কসম করছেন”—এটি আরবি মূলের অবিকল অনুবাদ নয়। এটি একান্তই একটি ব্যাখ্যামূলক অনুবাদ (Interpretive Translation)।
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 13 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">১৩</span>
  কুরআনের সঙ্গে কুরআনের বিচার
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন নিজেই পাঠকদের চিন্তার গভীরতায় প্রবেশের আহ্বান জানায়:
</p>

<!-- Ayahs on Tadabbur -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-border bg-card shadow-xs">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono text-primary font-bold">সূরা মুহাম্মাদ (৪৭:২৪)</span>
      <span class="font-arabic font-bold text-foreground">أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ</span>
    </div>
    <div class="text-xs font-mono text-muted-foreground italic mb-2">A-falā yatadabbarūnal-qur’ān</div>
    <p class="text-sm font-serif text-foreground/90">
      “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না?”
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-border bg-card shadow-xs">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono text-primary font-bold">সূরা আন-নিসা (৪:৮২)</span>
      <span class="font-arabic font-bold text-foreground">وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخْتِلَٰفًا كَثِيرًا</span>
    </div>
    <div class="text-xs font-mono text-muted-foreground italic mb-2">Wa law kāna min ‘indi ghayrillāhi la-wajadū fīhikh-tilāfan kathīrā</div>
    <p class="text-sm font-serif text-foreground/90">
      “আর এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে অবশ্যই বহু অসঙ্গতি পেত।”
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এই কুরআনিক মূলনীতির আলোকে কোনো একটি আয়াতের প্রচলিত অনুবাদকে অন্ধভাবে চূড়ান্ত ধরে নেওয়ার পরিবর্তে একই শব্দের অন্যান্য ব্যবহার, বাক্যগঠন এবং প্রেক্ষাপটের সঙ্গে মিলিয়ে দেখা প্রত্যেক সত্যান্বেষী পাঠকের কর্তব্য।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 14 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">১৪</span>
  শেষ কথা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে <strong>ق س م (ক্বাফ-সীন-মীম)</strong> মূলের সঙ্গে শপথের অর্থের সম্পর্ক রয়েছে। মানুষের ক্ষেত্রে <strong>أَقْسَمُوا (আকসামূ)</strong>-এর ব্যবহার তার দ্ব্যর্থহীন প্রমাণ। কিন্তু আল্লাহর বক্তব্যে বারবার যে বিশেষ নির্মাণটি এসেছে:
</p>

<div class="flex items-center justify-center gap-3 my-4">
  <span class="px-4 py-2 rounded-xl bg-primary/10 border border-primary/30 font-arabic text-xl font-bold text-primary">لَا أُقْسِمُ</span>
  <span class="text-muted-foreground font-bold">ও</span>
  <span class="px-4 py-2 rounded-xl bg-primary/10 border border-primary/30 font-arabic text-xl font-bold text-primary">فَلَا أُقْسِمُ</span>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  সেখানে <strong>لَا (লা)</strong>-কে উপেক্ষা করে সরাসরি “আমি শপথ করছি” অনুবাদ করা একটি বিশেষ ব্যাকরণগত মত (Grammatical Interpretation)। আর সেই ব্যাখ্যার ফলেই জন্ম নেয় বহুল প্রচলিত বিশ্বাস: <em>“আল্লাহ তাঁর সৃষ্টির কসম করেছেন।”</em>
</p>

<!-- Key Takeaway Banner -->
<div class="my-8 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-primary/30 shadow-md">
  <div class="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-wider font-bold mb-3">
    <span>💡</span>
    <span>গবেষণার মূল নির্যাস</span>
  </div>
  <p class="text-base sm:text-lg font-serif font-bold text-foreground leading-relaxed mb-4">
    কুরআন সরাসরি কোথাও বলেনি, “আল্লাহ তাঁর সৃষ্টির কসম করেন।”
  </p>
  <p class="text-sm sm:text-base font-serif text-foreground/85 leading-relaxed mb-4">
    বরং কুরআনের বহু জায়গায় আমরা পাই <span class="font-arabic font-bold text-primary">لَا أُقْسِمُ</span> অথবা <span class="font-arabic font-bold text-primary">فَلَا أُقْسِمُ</span>। সুতরাং অনুবাদের আগে মূল প্রশ্ন হওয়া উচিত:
  </p>
  <div class="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary font-serif font-bold text-sm sm:text-base">
    “'লা' (لَا) কি সত্যিই ‘না’, নাকি এখানে বিশেষ অলংকারিক অর্থে ব্যবহৃত?”
  </div>
  <p class="text-xs sm:text-sm text-muted-foreground mt-4 font-serif leading-relaxed">
    এই প্রশ্নের চূড়ান্ত মীমাংসা না করে “আল্লাহ সৃষ্টির কসম করেন” কথাটিকে ধ্রুব কুরআনিক সত্য হিসেবে প্রচার করা ভাষাতাত্ত্বিকভাবে সতর্ক অবস্থান নয়। কুরআনকে বোঝার ক্ষেত্রে অনুবাদকে মানদণ্ড না বানিয়ে <strong>কুরআনের মূল আরবি ভাষা, বাক্যগঠন, প্রেক্ষাপট এবং কুরআনের অভ্যন্তরীণ সামঞ্জস্যকেই মানদণ্ড</strong> করা অপরিহার্য।
  </p>
</div>
`;

const CONTENT_EN = `<!-- Lead Intro Blockquote -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “Reading conventional translations of the Quran often creates the impression that God swears oaths by various elements of His own creation: by the positions of the stars, the Day of Resurrection, the human soul, historical cities, or the Lord of the easts and wests.”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Yet a foundational theological and linguistic question remains:
</p>

<!-- Two Piercing Linguistic Questions Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 shadow-xs">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
      <span class="text-xs font-mono font-bold text-primary uppercase tracking-wider">Theological Question 01</span>
    </div>
    <p class="text-base sm:text-lg font-serif font-bold text-foreground leading-relaxed">
      Does Allah truly swear by His own creation?
    </p>
    <p class="text-xs sm:text-sm text-muted-foreground mt-2 leading-normal">
      Would the Creator need to summon ephemeral worldly entities as witnesses to validate His absolute truth?
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 shadow-xs">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
      <span class="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Linguistic Question 02</span>
    </div>
    <p class="text-base sm:text-lg font-serif font-bold text-foreground leading-relaxed">
      Or have translations of <span class="font-arabic font-bold text-amber-700 dark:text-amber-300">لَا أُقْسِمُ</span> established an interpretive assumption?
    </p>
    <p class="text-xs sm:text-sm text-muted-foreground mt-2 leading-normal">
      Which is not the sole linguistic meaning of the Arabic construction, but merely one classical grammatical hypothesis.
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  To answer this rigorously, we must look past secondary translations and re-examine the core Arabic grammar of the Quran itself.
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 1 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">1</span>
  What Is the Root of “Qasam” (Oath)?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Quran frequently uses derivatives of the root <strong class="text-primary font-bold">ق س م (Q-S-M)</strong>. Three principal morphological forms emerge:
</p>

<!-- 3-Card Root Derivations Grid -->
<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">Past Tense (Verb)</span>
      <span class="font-arabic font-bold text-lg text-foreground">أَقْسَمَ</span>
    </div>
    <div class="font-bold text-sm text-foreground">Aqsama</div>
    <p class="text-xs text-muted-foreground mt-1">He swore an oath or pledged solemnly.</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">Present / Future (Verb)</span>
      <span class="font-arabic font-bold text-lg text-foreground">أُقْسِمُ</span>
    </div>
    <div class="font-bold text-sm text-foreground">Uqsimu</div>
    <p class="text-xs text-muted-foreground mt-1">I swear or I take an oath.</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">Noun</span>
      <span class="font-arabic font-bold text-lg text-foreground">قَسَمٌ</span>
    </div>
    <div class="font-bold text-sm text-foreground">Qasamun</div>
    <p class="text-xs text-muted-foreground mt-1">An oath, a covenant, or an allocated portion.</p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  In standard Arabic lexical usage, <em>Aqsama</em> denotes swearing or making an emphatic declaration. In human contexts, its Quranic usage is unmistakable.
</p>

<!-- Ayah 5:53 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Ma'idah (5:53)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Human Oaths & Aqsama</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَهَٰٓؤُلَآءِ ٱلَّذِينَ أَقْسَمُوا۟ بِٱللَّهِ جَهْدَ أَيْمَٰنِهِمْ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    A-hā’ulā’illadhīna aqsamū billāhi jahda aymānihim...
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “Are these the ones who swore by Allah their strongest oaths?”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Here <em>aqsamū</em> is paired with <em>billāh</em> (by God), explicitly addressing human swearing. Thus, the verb definitely carries the connotation of swearing an oath in the Quran.
</p>

<div class="p-4 rounded-xl border border-border/80 bg-secondary/30 my-4 text-sm sm:text-base font-serif leading-relaxed">
  💡 <strong>Crucial Distinction:</strong> But in divine discourse, the construction that recurs is neither a plain past verb nor an unqualified affirmation. Rather, it is always:
  <div class="flex flex-wrap items-center gap-3 mt-3">
    <span class="px-3 py-1.5 rounded-lg bg-card border border-border font-arabic text-lg font-bold text-primary">لَا أُقْسِمُ (Lā Uqsimu)</span>
    <span class="text-xs font-mono text-muted-foreground">or</span>
    <span class="px-3 py-1.5 rounded-lg bg-card border border-border font-arabic text-lg font-bold text-primary">فَلَا أُقْسِمُ (Fa-lā Uqsimu)</span>
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 2 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">2</span>
  What Does <span class="font-arabic">لَا أُقْسِمُ</span> Actually State?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The particle <strong>لَا (Lā)</strong> in Arabic functions fundamentally as a negative particle of denial (Nafy). For example in Surah Al-Baqarah 2:2:
</p>

<div class="my-4 p-4 rounded-xl border border-border bg-card">
  <div class="flex items-center justify-between mb-1">
    <span class="text-xs font-mono text-primary font-semibold">Surah Al-Baqarah 2:2</span>
    <span class="font-arabic font-bold text-lg text-foreground">لَا رَيْبَ فِيهِ</span>
  </div>
  <div class="text-xs text-muted-foreground font-mono italic">Lā rayba fīh</div>
  <div class="text-sm font-serif text-foreground/90 mt-1">Meaning: <em>“There is no doubt therein.”</em></div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  One cannot arbitrarily delete <em>Lā</em>; it determines the polarity of the statement.
</p>

<!-- Word Breakdown Box -->
<div class="my-6 p-5 rounded-2xl border border-border bg-secondary/20">
  <h4 class="text-xs font-mono font-bold text-primary uppercase tracking-wider mb-3">Literal Grammatical Breakdown</h4>
  <div class="flex flex-wrap items-center gap-2 text-sm sm:text-base font-serif">
    <span class="px-3 py-1 rounded-md bg-card border border-border font-arabic font-bold text-foreground">لَا (Lā)</span>
    <span class="text-muted-foreground">= No / Not</span>
    <span class="text-muted-foreground font-bold">+</span>
    <span class="px-3 py-1 rounded-md bg-card border border-border font-arabic font-bold text-foreground">أُقْسِمُ (Uqsimu)</span>
    <span class="text-muted-foreground">= I swear</span>
    <span class="text-muted-foreground font-bold">➔</span>
    <span class="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/30 font-bold text-primary">“I do not swear”</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Yet in widely circulated translations, <strong>لَا أُقْسِمُ</strong> is rendered as:
</p>

<div class="my-4 p-4 rounded-xl border-l-4 border-amber-500 bg-amber-500/10 text-amber-950 dark:text-amber-200 font-serif font-bold text-base sm:text-lg">
  “I swear by...”
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Why was the explicit negative meaning dropped? Classical grammarians argued that <em>Lā</em> serves an emphatic or rhetorical purpose, often labeling it <strong>Zā’idah (redundant/extra particle)</strong>.
</p>

<div class="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-xs sm:text-sm text-destructive-foreground font-serif">
  ⚠️ Calling a Quranic word “redundant” is a hermeneutical interpretation. The physical presence of the negative particle in the divine text remains an indisputable linguistic fact.
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 3 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">3</span>
  Surah Al-Haqqah 69:38-39: A Structural Dissection
</h2>

<!-- Ayah 69:38-39 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Haqqah (69:38-39)
    </span>
    <span class="text-xs text-muted-foreground font-mono">The Visible & Invisible Realms</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَلَآ أُقْسِمُ بِمَا تُبْصِرُونَ ۝ وَمَا لَا تُبْصِرُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fa-lā uqsimu bimā tubṣirūn. Wa mā lā tubṣirūn.
  </div>
</div>

<!-- Word Breakdown Grid -->
<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm font-serif my-6">
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-primary block text-base">فَـ</span>
    <span class="text-muted-foreground">So / Therefore</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-destructive block text-base">لَا</span>
    <span class="text-muted-foreground font-bold">No / Not</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-primary block text-base">أُقْسِمُ</span>
    <span class="text-muted-foreground">I swear</span>
  </div>
  <div class="p-3 rounded-xl bg-secondary/40 border border-border/60">
    <span class="font-arabic font-bold text-foreground block text-base">بِمَا تُبْصِرُونَ</span>
    <span class="text-muted-foreground">By what you see</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Notice the profound structural parallelism:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 text-center">
    <span class="font-arabic text-lg font-bold text-primary block mb-1">مَا تُبْصِرُونَ</span>
    <span class="text-sm font-serif font-bold text-foreground">That which you perceive</span>
  </div>
  <div class="p-4 rounded-xl border border-border bg-card text-center">
    <span class="font-arabic text-lg font-bold text-foreground block mb-1">مَا لَا تُبْصِرُونَ</span>
    <span class="text-sm font-serif font-bold text-foreground">And that which you do not perceive</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  When <em>Lā</em> is retained in its literal sense, a strict textual reading emerges:
</p>

<div class="p-5 rounded-2xl border-l-4 border-emerald-500 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200 font-serif font-medium text-base sm:text-lg my-6 leading-relaxed">
  “So I do not swear by what you observe, nor by what you do not observe.”
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  This is the exact diametric opposite of the conventional reading: <em>“I swear by what you see!”</em>
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 4 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">4</span>
  Where Did the Notion of “God Swearing by Creation” Come From?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The conventional rendering requires an unstated semantic leap:
</p>

<div class="my-6 p-5 rounded-2xl border border-border bg-card shadow-xs">
  <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
    <div class="flex-1 p-4 rounded-xl bg-secondary/40 border border-border/70 w-full">
      <span class="text-xs font-mono font-bold text-destructive block mb-1">Step 1: Suppress Lā</span>
      <div class="font-arabic font-bold text-base text-foreground">فَلَا أُقْسِمُ ➔ “I swear”</div>
    </div>
    <div class="text-muted-foreground font-bold">➕</div>
    <div class="flex-1 p-4 rounded-xl bg-secondary/40 border border-border/70 w-full">
      <span class="text-xs font-mono font-bold text-primary block mb-1">Step 2: Attach Creation</span>
      <div class="font-arabic font-bold text-base text-foreground">بِمَا تُبْصِرُونَ ➔ “by what you see”</div>
    </div>
    <div class="text-muted-foreground font-bold">➔</div>
    <div class="flex-1 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 w-full">
      <span class="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 block mb-1">Manufactured Reading</span>
      <div class="text-sm font-serif font-bold text-foreground">“I swear by that which you see.”</div>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4 font-semibold text-primary">
  Therefore, “God swears by His creation” is not a literal translation of the Arabic text. It is the derivative of a specialized grammatical hypothesis that neutralizes the negative particle.
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 5 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">5</span>
  Surah Al-Waqi'ah 56:75-77
</h2>

<!-- Ayah 56:75-77 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div>
    <span class="text-xs font-mono text-primary font-bold">Verse 75</span>
    <p class="text-right font-arabic text-xl sm:text-2xl text-foreground" dir="rtl">فَلَآ أُقْسِمُ بِمَوَٰقِعِ ٱلنُّجُومِ ۝</p>
    <div class="text-xs text-muted-foreground font-mono italic">Fa-lā uqsimu bimawāqi‘in-nujūm</div>
  </div>
  <div class="pt-3 border-t border-border/50">
    <span class="text-xs font-mono text-primary font-bold">Verse 76</span>
    <p class="text-right font-arabic text-xl sm:text-2xl text-foreground" dir="rtl">وَإِنَّهُۥ لَقَسَمٌ لَّوْ تَعْلَمُونَ عَظِيمٌ ۝</p>
    <div class="text-xs text-muted-foreground font-mono italic">Wa innahū laqasamul-law ta‘lamūna ‘aẓīm</div>
  </div>
  <div class="pt-3 border-t border-border/50">
    <span class="text-xs font-mono text-primary font-bold">Verse 77</span>
    <p class="text-right font-arabic text-xl sm:text-2xl text-foreground text-primary font-bold" dir="rtl">إِنَّهُۥ لَقُرْءَانٌ كَرِيمٌ ۝</p>
    <div class="text-xs text-muted-foreground font-mono italic">Innahū la-qur’ānun karīm</div>
    <div class="text-sm font-serif font-bold text-foreground mt-1">“Indeed, it is a noble Quran.”</div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Isolating verse 75 as an independent “oath by star-sites” tears it from verse 77, where the actual focus is the nobility and origin of the revelation itself.
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 6 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">6</span>
  Surah Al-Qiyamah 75:1-4: An Even Bigger Challenge
</h2>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-xs font-mono text-primary font-bold">75:1</span>
    <span class="font-arabic text-xl text-foreground" dir="rtl">لَآ أُقْسِمُ بِيَوْمِ ٱلْقِيَٰمَةِ ۝</span>
  </div>
  <div class="flex items-center justify-between pt-2 border-t border-border/50">
    <span class="text-xs font-mono text-primary font-bold">75:2</span>
    <span class="font-arabic text-xl text-foreground" dir="rtl">وَلَآ أُقْسِمُ بِٱلنَّفْسِ ٱللَّوَّامَةِ ۝</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The particle <em>Lā</em> is iterated twice: <strong>Lā uqsimu</strong> and <strong>Wa-lā uqsimu</strong>. Read literally:
</p>

<div class="p-4 rounded-xl bg-primary/10 border border-primary/20 text-foreground font-serif font-medium text-base sm:text-lg my-4">
  “I do not swear by the Day of Resurrection, nor do I swear by the reproaching soul.”
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The word <em>Al-Lawwāmah</em> originates from the root <strong>L-W-M</strong> (blame, reproach). Instead of projecting speculative metaphysical faculties onto <em>Nafs</em>, a cautious linguistic reading treats it as the self-reproaching disposition.
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 7 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">7</span>
  Surah Al-Ma'arij 70:40-41 Brings Definitive Clarity
</h2>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <p class="text-right font-arabic text-xl sm:text-2xl text-foreground" dir="rtl">
    فَلَآ أُقْسِمُ بِرَبِّ ٱلْمَشَٰرِقِ وَٱلْمَغَٰرِبِ إِنَّا لَقَٰدِرُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fa-lā uqsimu birabbil-mashāriqi wal-maghāribi innā laqādirūn.
  </div>
</div>

<div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 my-4 font-serif text-sm sm:text-base leading-relaxed">
  🔍 Notice that there is no noun “Qasam” here at all. There is only the verb <em>Uqsimu</em> preceded by the negative <em>Lā</em>:
  <div class="mt-3 p-3 rounded-xl bg-card border border-border text-foreground font-semibold">
    Direct Reading: <em>“So I do not swear by the Lord of the easts and the wests... indeed, We are capable.”</em>
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 8 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">8</span>
  Does “Aqsama” Exclusively Mean Swearing?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  In Surah Al-Ma'idah 5:3, the root occurs in <strong>وَأَن تَسْتَقْسِمُوا بِالْأَزْلَامِ</strong> (divination by arrows for allocation). The semantic field of Q-S-M encompasses division, apportionment, and allotment, not merely verbal oaths.
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 9 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">9</span>
  Is Calling “Lā” Redundant Mandatory?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  No. It is an exegetical choice. A sound methodology requires:
</p>

<div class="space-y-2.5 font-serif text-sm sm:text-base my-6">
  <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
    <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">1</span>
    <span>Acknowledge the physical presence of the Arabic word.</span>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
    <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">2</span>
    <span>Examine its normative negative function (Nafy).</span>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
    <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">3</span>
    <span>Cross-reference identical syntactic patterns in the Quran.</span>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
    <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">4</span>
    <span>Situate within the passage’s immediate literary context.</span>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card flex items-center gap-3">
    <span class="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">5</span>
    <span>Ensure coherence with Quranic Tawheed (Creator-Creation distinction).</span>
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 10 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">10</span>
  What Is Actually Addressed in 69:40-43?
</h2>

<div class="my-6 p-5 rounded-2xl border border-border bg-secondary/30">
  <h4 class="text-xs font-mono font-bold text-primary uppercase tracking-wider mb-3">Progression of Discourse:</h4>
  <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs">
    <div class="p-3 rounded-xl bg-card border border-border">
      <span class="font-bold block text-primary mb-1">Step 1</span>
      <span class="text-foreground">Visible and invisible realms</span>
    </div>
    <div class="p-3 rounded-xl bg-card border border-border">
      <span class="font-bold block text-primary mb-1">Step 2</span>
      <span class="text-foreground">Discourse of a noble Messenger</span>
    </div>
    <div class="p-3 rounded-xl bg-card border border-border">
      <span class="font-bold block text-primary mb-1">Step 3</span>
      <span class="text-foreground">Not a poet, not a soothsayer</span>
    </div>
    <div class="p-3 rounded-xl bg-primary/10 border border-primary/30">
      <span class="font-bold block text-primary mb-1">Step 4</span>
      <span class="text-foreground font-bold">Revelation from the Lord of worlds</span>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The focus is the divine origin and uncorrupted authenticity of revelation, not an endorsement of swearing by worldly created bodies.
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 11 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">11</span>
  How Certain Is “God Swears by Creation”?
</h2>

<!-- 3-Column Comparative Matrix -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-blue-500/30 bg-blue-500/5 shadow-xs">
    <div class="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mb-2">Level 01: Direct Observation</div>
    <div class="font-arabic text-lg font-bold text-foreground mb-1">لَا أُقْسِمُ / فَلَا أُقْسِمُ</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      The explicit Arabic text. The negative particle 'Lā' is physically present.
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 shadow-xs">
    <div class="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mb-2">Level 02: Traditional Exegesis</div>
    <div class="text-sm font-bold text-foreground mb-1">“I swear by...”</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      Dismisses 'Lā' as rhetorical, resulting in the theological claim: “God swears by creation.”
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 shadow-xs">
    <div class="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mb-2">Level 03: Textual Reading</div>
    <div class="text-sm font-bold text-foreground mb-1">“I do not swear”</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      Upholds 'Lā'. The assumption that God takes oaths on creation vanishes completely.
    </p>
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 12 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">12</span>
  A Cautious Reading of 69:38-39
</h2>

<div class="my-6 p-6 rounded-2xl border border-primary/30 bg-card shadow-xs">
  <p class="text-right font-arabic text-xl sm:text-2xl text-foreground mb-2" dir="rtl">
    فَلَآ أُقْسِمُ بِمَا تُبْصِرُونَ ۝ وَمَا لَا تُبْصِرُونَ ۝
  </p>
  <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 text-base sm:text-lg font-serif font-medium text-foreground leading-relaxed">
    “Therefore, I do not swear by what you observe, nor by what you do not observe.”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  While classical grammar debates the rhetorical function of <em>Lā Uqsimu</em>, one truth is certain:
</p>

<div class="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive-foreground text-sm sm:text-base font-serif font-semibold">
  “I swear by what you see” or “God swears by His creation” is not a literal translation. It is an interpretive transposition.
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 13 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">13</span>
  Judging the Quran by the Quran
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-border bg-card shadow-xs">
    <span class="text-xs font-mono text-primary font-bold block mb-1">Surah Muhammad (47:24)</span>
    <p class="text-sm font-serif text-foreground/90">
      “Do they not contemplate the Quran deeply?”
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-border bg-card shadow-xs">
    <span class="text-xs font-mono text-primary font-bold block mb-1">Surah An-Nisa (4:82)</span>
    <p class="text-sm font-serif text-foreground/90">
      “Had it been from other than Allah, they would surely have found within it much contradiction.”
    </p>
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 14 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">14</span>
  Conclusion
</h2>

<div class="my-8 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-primary/30 shadow-md">
  <div class="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-wider font-bold mb-3">
    <span>💡</span>
    <span>Key Research Takeaway</span>
  </div>
  <p class="text-base sm:text-lg font-serif font-bold text-foreground leading-relaxed mb-4">
    The Quran nowhere explicitly states, “God swears by His creation.”
  </p>
  <p class="text-sm sm:text-base font-serif text-foreground/85 leading-relaxed mb-4">
    Rather, what recurs across multiple chapters is <span class="font-arabic font-bold text-primary">لَا أُقْسِمُ</span> or <span class="font-arabic font-bold text-primary">فَلَا أُقْسِمُ</span>. Before translating, the foundational inquiry must be:
  </p>
  <div class="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary font-serif font-bold text-sm sm:text-base">
    “Is 'Lā' genuinely negative (denial), or is it employed in a specialized rhetorical manner?”
  </div>
  <p class="text-xs sm:text-sm text-muted-foreground mt-4 font-serif leading-relaxed">
    Establishing “God swears by creation” as an immutable dogma without resolving this linguistic dilemma is untenable. Authentic understanding demands prioritizing <strong>the Quran’s original Arabic text, syntax, context, and systemic internal coherence</strong> over derivative interpretations.
  </p>
</div>
`;

async function main() {
  console.log("Starting publication for article:", SLUG);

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

  const tags = [
    "কুরআনিক",
    "গবেষণা",
    "লা উকসিমু",
    "কসম",
    "শপথ",
    "সূরা আল-হাক্কাহ",
    "সূরা আল-ওয়াকিয়াহ",
    "সূরা আল-কিয়ামাহ",
    "সূরা আল-মা'আরিজ",
    "শব্দতত্ত্ব",
    "ভাষাতাত্ত্বিক বিশ্লেষণ",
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
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    categories: [primaryCategory, researchCategory],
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
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: tags,
    author: author,
    category: primaryCategory
  };

  function replaceOrInsertArticle(filePath, slug, newObject, arrayHeader) {
    let content = fs.readFileSync(filePath, 'utf8');
    const slugPattern = `"slug": "${slug}"`;
    const slugPos = content.indexOf(slugPattern);
    const formattedObject = '  ' + JSON.stringify(newObject, null, 2);

    if (slugPos !== -1) {
      const startBraceIdx = content.lastIndexOf('{', slugPos);
      let depth = 0;
      let endBraceIdx = -1;
      let inString = false;
      let escape = false;

      for (let i = startBraceIdx; i < content.length; i++) {
        const char = content[i];
        if (escape) {
          escape = false;
          continue;
        }
        if (char === '\\\\') {
          escape = true;
          continue;
        }
        if (char === '"') {
          inString = !inString;
          continue;
        }
        if (!inString) {
          if (char === '{') {
            depth++;
          } else if (char === '}') {
            depth--;
            if (depth === 0) {
              endBraceIdx = i;
              break;
            }
          }
        }
      }

      if (endBraceIdx !== -1) {
        let replaceEnd = endBraceIdx + 1;
        let hasComma = false;
        while (replaceEnd < content.length && (content[replaceEnd] === ' ' || content[replaceEnd] === '\\t')) {
          replaceEnd++;
        }
        if (content[replaceEnd] === ',') {
          hasComma = true;
          replaceEnd++;
        }

        const before = content.slice(0, startBraceIdx);
        const after = content.slice(replaceEnd);
        content = before + formattedObject + (hasComma ? ',' : '') + after;
        fs.writeFileSync(filePath, content, 'utf8');
        return;
      }
    }

    content = content.replace(arrayHeader, `${arrayHeader}\n${formattedObject},`);
    fs.writeFileSync(filePath, content, 'utf8');
  }

  // 1. Update src/lib/staticArticlesData.ts
  console.log("1. Updating src/lib/staticArticlesData.ts...");
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  replaceOrInsertArticle(
    dataPath,
    SLUG,
    newArticleData,
    'export const STATIC_ARTICLES: StaticArticle[] = ['
  );
  console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");

  // 2. Update src/lib/staticArticlesMeta.ts
  console.log("2. Updating src/lib/staticArticlesMeta.ts...");
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  replaceOrInsertArticle(
    metaPath,
    SLUG,
    newArticleMeta,
    'export const STATIC_ARTICLES_META: StaticArticleMeta[] = ['
  );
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
  const migrationPath = path.resolve('supabase/migrations/20260930074500_insert_does_allah_swear_by_his_creation_article.sql');
  const sql = `-- Migration: Insert Rich Text Article: does-allah-swear-by-his-creation-la-uqsimu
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
  ARRAY['কুরআনিক', 'গবেষণা', 'লা উকসিমু', 'কসম', 'শপথ', 'সূরা আল-হাক্কাহ', 'সূরা আল-ওয়াকিয়াহ', 'সূরা আল-কিয়ামাহ', 'সূরা আল-মা''আরিজ', 'শব্দতত্ত্ব', 'ভাষাতাত্ত্বিক বিশ্লেষণ', 'আলম এম']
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

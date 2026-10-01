// scripts/publish_ilm_quranic_analysis_article.mjs
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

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

const ARTICLE_ID = "b8d14f2e-76c9-4b35-829d-6490e1f728ba";
const SLUG = "ilm-linguistic-and-conceptual-analysis-of-knowledge-in-the-quran";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "ইলম: কুরআনে জ্ঞানের ভাষাতাত্ত্বিক ও ধারণাগত বিশ্লেষণ";
const TITLE_EN = "Ilm: A Linguistic and Conceptual Analysis of Knowledge in the Quran";

const EXCERPT_BN = "কুরআনে ‘ইলম’ এবং এর সংশ্লিষ্ট শব্দগুলো কীভাবে ব্যবহৃত হয়েছে? মূলধাতু ع ل م, সরফ, নাহু এবং কুরআনিক প্রসঙ্গের আলোকে ‘আলিমা’, ‘আল্লামা’, ‘আলিম’, ‘উলামা’ ও ‘আলীম’-এর পুঙ্খানুপুঙ্খ ভাষাতাত্ত্বিক ও ধারণাগত বিশ্লেষণ। আলম এম.-এর নিবন্ধ।";
const EXCERPT_EN = "How does the Quran itself employ the term 'Ilm' and its derivative forms? A rigorous linguistic and conceptual exploration of the root 'ayn-lam-mim, morphology, and contextual occurrences by Alam M.";

const PUBLISHED_AT = "2026-10-01T17:35:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "ইলম",
  "শব্দতত্ত্ব",
  "উলামা",
  "জ্ঞানতত্ত্ব",
  "আলম এম."
];

// Rich text formatted HTML without any hyperlinks
const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনে ‘ইলম’ শব্দটি বুঝতে হলে প্রথমেই আমাদের প্রচলিত সামাজিক অর্থ থেকে কিছুটা সরে আসতে হবে। আজকের ব্যবহারে ‘আলেম’ বলতে সাধারণত একটি নির্দিষ্ট ধর্মীয় শিক্ষাব্যবস্থায় শিক্ষিত ব্যক্তিকে বোঝানো হয়। কিন্তু কুরআনের ভাষা কোনো আধুনিক প্রাতিষ্ঠানিক উপাধির ওপর নির্ভর করে না। তাই প্রশ্নটি হওয়া উচিত: কুরআন নিজে ‘ইলম’ এবং এর সংশ্লিষ্ট শব্দগুলো কীভাবে ব্যবহার করেছে?”
  </blockquote>
</div>

<!-- Introductory Context -->
<div class="space-y-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">🔍</span>
    শব্দের ভেতর থেকে অর্থের দিকে
  </h2>
  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    এই অনুসন্ধানের জন্য মূলধাতু, সরফ, নাহু এবং কুরআনিক ব্যবহারকে একসঙ্গে দেখতে হবে। এখানে মূলধাতু হলো:
  </p>

  <!-- Root Callout Card -->
  <div class="my-6 p-6 rounded-2xl border-2 border-primary/25 bg-card shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
          মূলধাতু (Trilateral Root)
        </span>
        <span class="font-mono text-xs text-muted-foreground">৩ অক্ষরের বীজ</span>
      </div>
      <span class="font-arabic text-2xl font-bold text-primary tracking-widest" dir="rtl">ع ل م</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border">
        <strong class="text-foreground">আন্তর্জাতিক উচ্চারণ:</strong> <em>‘ayn-lām-mīm</em>
      </div>
      <div class="p-3.5 rounded-xl bg-muted/40 border border-border">
        <strong class="text-foreground">বাংলা উচ্চারণ:</strong> <strong>আইন-লাম-মীম</strong>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    এই মূলধাতু থেকে কুরআনে জ্ঞান ও জানার সঙ্গে সম্পর্কিত বহু রূপ এসেছে। কুরআনিক আরবি করপাসে <strong>عَلِيم</strong> রূপটি ১৬৩ বার, <strong>عَالِم</strong> ১৮ বার এবং <strong>مَعْلُوم</strong> ১১ বার হিসেবে চিহ্নিত হয়েছে।
  </p>
</div>

<!-- ==================== TABLE 1: ROOT DERIVATIVES OVERVIEW ==================== -->
<div class="my-8 space-y-3">
  <div class="flex items-center justify-between">
    <h3 class="text-lg font-bold font-sans text-foreground flex items-center gap-2">
      <span class="text-primary font-mono text-sm">📊</span>
      কুরআনে ‘ع ل م’ মূলধাতুর প্রাথমিক রূপ ও অর্থসূচি
    </h3>
    <span class="text-xs text-muted-foreground font-mono">ভাষাতাত্ত্বিক সারণি</span>
  </div>

  <div class="overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
    <table class="w-full text-left text-sm font-sans border-collapse">
      <thead class="bg-muted/60 text-foreground border-b border-border text-xs uppercase font-semibold">
        <tr>
          <th class="py-3.5 px-4">আরবি রূপ</th>
          <th class="py-3.5 px-4">উচ্চারণ</th>
          <th class="py-3.5 px-4">মৌলিক অর্থ</th>
          <th class="py-3.5 px-4">কুরআনিক ব্যাকরণিক পরিচয়</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-foreground/90">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلِمَ</td>
          <td class="py-3 px-4 font-serif">আলিমা</td>
          <td class="py-3 px-4">সে জানল / অবগত হলো</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">Form I অতীত ক্রিয়া (Past Verb)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">يَعْلَمُ</td>
          <td class="py-3 px-4 font-serif">ইয়া‘লামু</td>
          <td class="py-3 px-4">সে জানে / অবগত থাকে</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">Form I বর্তমান ক্রিয়া (Imperfect Verb)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عِلْم</td>
          <td class="py-3 px-4 font-serif">ইলম</td>
          <td class="py-3 px-4">জ্ঞান / নিশ্চিত অবগতি</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">মাসদার (Verbal Noun)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلَّمَ</td>
          <td class="py-3 px-4 font-serif">আল্লামা</td>
          <td class="py-3 px-4">শিক্ষা দিল / জ্ঞান প্রদান করল</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">Form II কার্যকারণ ক্রিয়া (Causative)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">يُعَلِّمُ</td>
          <td class="py-3 px-4 font-serif">ইউ‘আল্লিমু</td>
          <td class="py-3 px-4">শিক্ষা দেয়</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">Form II বর্তমান ক্রিয়া</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">تَعَلَّمَ</td>
          <td class="py-3 px-4 font-serif">তা‘আল্লামা</td>
          <td class="py-3 px-4">শেখে / জ্ঞান গ্রহণ করে</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">Form V রূপ (Reflexive)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَالِم</td>
          <td class="py-3 px-4 font-serif">আলিম</td>
          <td class="py-3 px-4">জ্ঞানসম্পন্ন ব্যক্তি (যে জানে)</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">Form I কর্তৃবাচ্য বিশেষ্য (Active Participle)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عُلَمَاء</td>
          <td class="py-3 px-4 font-serif">উলামা</td>
          <td class="py-3 px-4">জ্ঞানসম্পন্ন ব্যক্তিবর্গ</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">عَالِم-এর ভগ্ন বহুবচন (Broken Plural)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلِيم</td>
          <td class="py-3 px-4 font-serif">আলীম</td>
          <td class="py-3 px-4">ব্যাপক / পরিপূর্ণ জ্ঞানসম্পন্ন</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">فَعِيل গুণবাচক রূপ (Intensive Adjective)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلَّام</td>
          <td class="py-3 px-4 font-serif">আল্লাম</td>
          <td class="py-3 px-4">অদৃশ্যের জ্ঞানে পরিপূর্ণ / সর্বজ্ঞাতা</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">فَعَّال আধিক্যসূচক রূপ (Superlative)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">مَعْلُوم</td>
          <td class="py-3 px-4 font-serif">মা‘লূম</td>
          <td class="py-3 px-4">জানা / জ্ঞাত / নির্ধারিত বিষয়</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">Form I কর্মবাচ্য বিশেষ্য (Passive Participle)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
          <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">مَعْلُومَات</td>
          <td class="py-3 px-4 font-serif">মা‘লূমাত</td>
          <td class="py-3 px-4">নির্ধারিত / জ্ঞাত বিষয়সমূহ</td>
          <td class="py-3 px-4 text-xs text-muted-foreground">স্ত্রীবাচক বহুবচন (Plural Noun)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-6">
  এখন কুরআনের আলোতেই প্রতিটি রূপের প্রেক্ষাপট ও অর্থস্তর পুঙ্খানুপুঙ্খভাবে দেখা যাক:
</p>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    মূলধাতু ع ل م: জানা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  আরবি <strong>عَلِمَ (আলিমা)</strong> একটি ত্রিবর্ণমূল ধাতু। এর মৌলিক ক্রিয়াগত অর্থ: <strong>عَلِمَ = জানা / অবগত হওয়া</strong>। বর্তমান বা অসমাপিকা ক্রিয়ার রূপ: <strong>يَعْلَمُ (ইয়া‘লামু) = সে জানে</strong>।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 কুরআনিক ক্রিয়ার দৃষ্টান্ত
    </span>
    <span class="text-xs text-muted-foreground font-mono">জানা ও অজ্ঞতার বৈপরীত্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wallāhu ya‘lamu wa antum lā ta‘lamūn.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “আল্লাহ জানেন, আর তোমরা জানো না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>يَعْلَمُ (ইয়া‘লামু)</strong> একটি ক্রিয়া। এটি কোনো ব্যক্তির উপাধি নয়, বরং ‘জানা’ কাজটিকে প্রকাশ করছে। কুরআনিক করপাসে <strong>علم</strong> মূলধাতুর Form I ক্রিয়ার শত শত ব্যবহার পাওয়া যায়। অতএব ‘ইলম’কে বুঝতে গেলে প্রথম স্তরে ফিরে যেতে হয়: <strong>عَلِمَ → জানা</strong> এবং <strong>عِلْم → জানা বা জ্ঞানের অবস্থা/বিষয়</strong>।
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    عِلْم (ইলম): জ্ঞান
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  <strong>عِلْم (ইলম)</strong> হলো একই মূলধাতুর একটি মাসদার বা verbal noun। সহজভাবে: <strong>عَلِمَ (আলিমা)</strong> → জানা; <strong>عِلْم (ইলম)</strong> → জানা/জ্ঞান। কুরআনে এই শব্দটি বিভিন্ন প্রসঙ্গে এসেছে।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:৩২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">জ্ঞানের উৎস ও দান</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قَالُوا سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا ۖ إِنَّكَ أَنتَ الْعَلِيمُ الْحَكِيمُ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qālū subḥānaka lā ‘ilma lanā illā mā ‘allamtanā.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “তারা বলল, তুমি পবিত্র। তুমি আমাদের যা শিক্ষা দিয়েছ তা ছাড়া আমাদের কোনো জ্ঞান নেই।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>لَا عِلْمَ لَنَا</strong> (<em>lā ‘ilma lanā</em>) অর্থাৎ: “আমাদের কোনো জ্ঞান নেই।” এর পরেই এসেছে: <strong>إِلَّا مَا عَلَّمْتَنَا</strong> (<em>illā mā ‘allamtanā</em>) — “তুমি আমাদের যা শিক্ষা দিয়েছ তা ছাড়া।” এখানে <strong>عِلْم (ইলম)</strong> এবং <strong>عَلَّمَ (আল্লামা)</strong> একই মূলধাতুর দুটি ভিন্ন সরফি রূপ। অর্থাৎ <strong>জ্ঞান ↔ শিক্ষা দেওয়া</strong>—দুটি ধারণা একই শব্দমূলের মধ্যে অঙ্গাঙ্গিভাবে যুক্ত।
</p>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    عَلَّمَ (আল্লামা): জানা নয়, শিক্ষা দেওয়া
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে সরফের একটি অত্যন্ত গুরুত্বপূর্ণ পরিবর্তন ঘটে। <strong>عَلِمَ (আলিমা)</strong> = জানা। এর Form II হলো: <strong>عَلَّمَ (আল্লামা)</strong> = শিক্ষা দেওয়া। Form II-এর সাধারণ বৈশিষ্ট্যগুলোর একটি হলো মূল ক্রিয়ার অর্থকে causative বা intensive দিকে নিয়ে যাওয়া। তাই:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 font-sans text-sm">
  <div class="p-4 rounded-xl bg-card border border-border">
    <span class="font-bold text-primary">عَلِمَ (Form I):</span> জানা / অবগত হওয়া (Inherent knowing)
  </div>
  <div class="p-4 rounded-xl bg-card border border-border">
    <span class="font-bold text-primary">عَلَّمَ (Form II):</span> কাউকে জানানো / জ্ঞান দেওয়া / শিক্ষা দেওয়া (Causative teaching)
  </div>
</div>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:৩১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মানবিক চেতনার প্রারম্ভিক জ্ঞান</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa ‘allama Ādama al-asmā’a kullahā.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “আর তিনি আদমকে সব নাম শিক্ষা দিলেন।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>عَلَّمَ (আল্লামা)</strong>-এর সঙ্গে একটি object আছে: <strong>آدَمَ (আদম)</strong>—অর্থাৎ কাউকে শিক্ষা দেওয়া। আর কী শিক্ষা দেওয়া হলো? <strong>الْأَسْمَاءَ كُلَّهَا</strong> (<em>al-asmā’a kullahā</em>) — “সব নাম।” এটি অত্যন্ত তাৎপর্যপূর্ণ। কুরআনিক ইলমের আলোচনায় ‘শিক্ষা’ শুধু কোনো ধর্মীয় বিধান শেখানো নয়; এই আয়াতে মানুষের জ্ঞানগত সক্ষমতার সঙ্গে <strong>الأسماء (আসমা, নামসমূহ/বাস্তবতার পরিচয় ও ধারণা)</strong> যুক্ত হয়েছে।
</p>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    يَعْلَمُ (ইয়া‘লামু): জানে
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  <strong>يَعْلَمُ (ইয়া‘লামু)</strong> হলো Form I-এর imperfect verb। মূল: <strong>عَلِمَ (আলিমা)</strong>; বর্তমান/চলমান ক্রিয়াগত রূপ: <strong>يَعْلَمُ (ইয়া‘লামু)</strong>; অর্থ: <strong>সে জানে</strong>। কুরআনে এর ব্যবহার অত্যন্ত বিস্তৃত।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 কুরআনিক ক্রিয়ার বিস্তার
    </span>
    <span class="text-xs text-muted-foreground font-mono">মহাবিশ্বব্যাপী অবগতি</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّ اللَّهَ يَعْلَمُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innallāha ya‘lamu mā fis-samāwāti wa mā fil-arḍ.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “নিশ্চয়ই আল্লাহ জানেন যা আকাশমণ্ডলীতে এবং যা পৃথিবীতে রয়েছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এই ব্যবহারগুলো অকাট্যভাবে প্রমাণ করে যে <strong>علم</strong> মূলধাতুর কেন্দ্রীয় ধারণা হলো সক্রিয়ভাবে জানা বা সর্বদা অবগত থাকা।
</p>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    عَلِيم (আলীম): জ্ঞানের ব্যাপকতা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  <strong>عَلِيم (আলীম)</strong> একটি adjective বা intensive descriptive form। এর সিফাত বা pattern হলো: <strong>فَعِيل (ফা‘ঈল)</strong>। সাধারণ অনুবাদে প্রায়ই একে “সর্বজ্ঞ” বলা হয়। কুরআনে এটি বিশেষভাবে আল্লাহর গুণবাচক নাম/বর্ণনা হিসেবে বিপুলভাবে এসেছে।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:২৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পরিপূর্ণ জ্ঞান</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa huwa bikulli shay’in ‘alīm.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “আর তিনি সবকিছু সম্পর্কে পরিপূর্ণ জ্ঞানসম্পন্ন।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কুরআনিক করপাসে <strong>عَلِيم</strong> শব্দটি ১৬৩ বার পাওয়া যায়। এখানে একটি গুরুত্বপূর্ণ পার্থক্য মনে রাখা আবশ্যক: <strong>عَالِم (আলিম)</strong> এবং <strong>عَلِيم (আলীম)</strong> একই জিনিস নয়। দুটিই একই মূলধাতু থেকে এসেছে, কিন্তু তাদের সরফি pattern ও অর্থের ব্যাপকতা ভিন্ন।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    عَالِم (আলিম): জ্ঞানসম্পন্ন ব্যক্তি
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  <strong>عَالِم (আলিম)</strong> হলো Form I active participle (اسم ফاعل)-এর রূপ। মূল ক্রিয়া: <strong>عَلِمَ = জানা</strong>; Active participle: <strong>عَالِم = যে জানে / জ্ঞানসম্পন্ন</strong>। এর বহুবচন হলো: <strong>عُلَمَاء (উলামা)</strong>। অর্থাৎ: <strong>عَالِم → عُلَمَاء</strong>।
</p>

<div class="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 my-4">
  <h4 class="font-bold text-amber-700 dark:text-amber-400 text-sm font-sans mb-1">⚠️ এই জায়গাটিই আমাদের আলোচনার সবচেয়ে গুরুত্বপূর্ণ মোড়:</h4>
  <p class="text-sm font-sans text-foreground/85 leading-relaxed">
    আধুনিক বাংলা ব্যবহারে ‘আলেম’ প্রায় একটি প্রাতিষ্ঠানিক ধর্মীয় উপাধিতে পরিণত হয়েছে। কিন্তু কুরআনিক শব্দটি প্রথমে একটি <strong>বিশুদ্ধ ভাষাতাত্ত্বিক রূপ</strong>—যার অর্থ কেবল ‘যে জানে বা জ্ঞান ধারণ করে’, কোনো আধুনিক মানবীয় সার্টিফিকেটের নাম নয়।
  </p>
</div>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    عُلَمَاء (উলামা): কুরআনে মাত্র দুই বিশেষ প্রসঙ্গ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কুরআনে <strong>عُلَمَاء (উলামা)</strong> শব্দটি বিশেষভাবে মাত্র দুই জায়গায় এসেছে:
</p>

<!-- Occurrence 1 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ১ম প্রসঙ্গ: সূরা আশ-শু‘আরা (২৬:১৯৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ঐতিহাসিক জ্ঞানসম্পন্ন ব্যক্তিরা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَوَلَمْ يَكُن لَّهُمْ آيَةً أَن يَعْلَمَهُ عُلَمَاءُ بَنِي إِسْرَائِيلَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Awalam yakun lahum āyatan an ya‘lamahu ‘ulamā’u Banī Isrā’īl.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “তাদের জন্য কি এটি একটি নিদর্শন নয় যে বনী ইসরাঈলের জ্ঞানসম্পন্ন ব্যক্তিরা তা জানে?”
  </blockquote>
  <p class="text-sm text-foreground/80 font-sans pt-2">
    এখানে লক্ষ্য করার মতো বিষয় হলো: <strong>عُلَمَاءُ بَنِي إِسْرَائِيلَ</strong> অর্থাৎ “বনী ইসরাঈলের উলামা/জ্ঞানসম্পন্ন ব্যক্তিরা।” এটি একটি নির্দিষ্ট ঐতিহাসিক গোষ্ঠীর পূর্ববর্তী কিতাব সম্পর্কে জ্ঞানসম্পন্ন মানুষদের নির্দেশ করছে।
  </p>
</div>

<!-- Occurrence 2 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ২য় প্রসঙ্গ: সূরা ফাতির (৩৫:২৮)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সৃষ্টির বাস্তবতা ও গভীর সচেতনতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ ۗ إِنَّ اللَّهَ عَزِيزٌ غَفُورٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innamā yakhshā Allāha min ‘ibādihil-‘ulamā’.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “আল্লাহর বান্দাদের মধ্যে জ্ঞানসম্পন্নরাই কেবল আল্লাহ সম্পর্কে গভীর সতর্কতা ও সম্ভ্রম ধারণ করে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>الْعُلَمَاءُ (আল-উলামা)</strong>-এর আগে যে প্রসঙ্গ এসেছে সেটিই সবচেয়ে বিস্ময়কর ও আলোচনার কেন্দ্রবিন্দু।
</p>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    ৩৫:২৭–২৮: উলামাদের আগে কী এসেছে?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  সূরা ফাতিরের ৩৫:২৭ আয়াতে উলামাদের বর্ণনার ঠিক পূর্বে আল্লাহ কী তুলে ধরেছেন?
</p>

<!-- Combined Ayah 35:27 Analysis Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-7 shadow-xs space-y-5">
  <div class="space-y-2 border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      🌿 সূরা ফাতির (৩৫:২৭)
    </span>
    <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
      أَلَمْ تَرَ أَنَّ اللَّهَ أَنزَلَ مِنَ السَّمَاءِ مَاءً فَأَخْرَجْنَا بِهِ ثَمَرَاتٍ مُّخْتَلِفًا أَلْوَانُهَا ۚ وَمِنَ الْجِبَالِ جُدَدٌ بِيضٌ وَحُمْرٌ مُّخْتَلِفٌ أَلْوَانُهَا وَغَرَابِيبُ سُودٌ ۝
    </p>
    <div class="p-3 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
      <strong class="text-foreground">অনুবাদ:</strong> “তুমি কি দেখোনি, আল্লাহ আকাশ থেকে পানি বর্ষণ করেন, অতঃপর আমরা তা দ্বারা বিভিন্ন বর্ণের ফল উৎপন্ন করি? আর পাহাড়গুলোর মধ্যে রয়েছে বিভিন্ন বর্ণের সাদা ও লাল রেখা এবং নিকষ কালো বর্ণেরও।”
    </div>
  </div>

  <div class="space-y-2">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      🐾 সূরা ফাতির (৩৫:২৮ এর প্রথমাংশ)
    </span>
    <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
      وَمِنَ النَّاسِ وَالدَّوَابِّ وَالْأَنْعَامِ مُخْتَلِفٌ أَلْوَانُهُ كَذَٰلِكَ ۗ إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ ۝
    </p>
    <div class="p-3 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
      <strong class="text-foreground">অনুবাদ:</strong> “আর মানুষের, জীবজন্তুর এবং গবাদিপশুর মধ্যেও রয়েছে তেমনি বিভিন্ন বর্ণ। আল্লাহর বান্দাদের মধ্যে জ্ঞানসম্পন্নরাই তো কেবল তাঁকে সমীহ করে।”
    </div>
  </div>
</div>

<!-- Process Diagram -->
<div class="my-6 p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-xs text-center space-y-3 font-sans">
  <div class="text-xs uppercase tracking-wider font-semibold text-primary">কুরআনিক কার্যকারণ পরম্পরা</div>
  <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm font-bold text-foreground">
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-muted border border-border">প্রকৃতির বৈচিত্র্য</span>
    <span class="text-primary font-mono">→</span>
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-muted border border-border">পর্যবেক্ষণযোগ্য বাস্তবতা</span>
    <span class="text-primary font-mono">→</span>
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-muted border border-border">জ্ঞানসম্পন্ন মানুষ (উলামা)</span>
    <span class="text-primary font-mono">→</span>
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-primary/15 text-primary border border-primary/30">আল্লাহ সম্পর্কে গভীর সচেতনতা</span>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে একটি সরাসরি পর্যবেক্ষণ করা যায়: <strong>উলামা</strong> শব্দটিকে শুধুমাত্র একটি আধুনিক ধর্মীয় প্রতিষ্ঠানের ডিগ্রিধারীর সঙ্গে সমার্থক করার আগে এই প্রসঙ্গটি অবশ্যই বিবেচনায় নিতে হবে। এটি অবশ্য এমন দাবি করার প্রমাণ নয় যে প্রত্যেক আধুনিক বিজ্ঞানী স্বয়ংক্রিয়ভাবে কুরআনের ‘আলিম’। কুরআন এমন কোনো সরল অন্ধ সমীকরণও দেয়নি। বরং আয়াতটি যে মৌলিক সত্যটি উন্মোচিত করে তা হলো: <strong>জ্ঞান এবং বাস্তবতার নিদর্শন উপলব্ধির জীবন্ত সম্পর্ক।</strong>
</p>

<!-- ==================== SECTION 9 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    ২৯:৪৩: ‘আলিমূন’ এবং উপলব্ধি
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  আরও একটি অত্যন্ত গুরুত্বপূর্ণ রূপ হলো: <strong>الْعَالِمُونَ (আল-‘আলিমূন)</strong>। এটি <strong>عَالِم</strong>-এর masculine sound plural (পুংলিঙ্গ সুস্থ বহুবচন)।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-‘আনকাবূত (২৯:৪৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দৃষ্টান্ত ও জ্ঞানীদের বোধ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَتِلْكَ الْأَمْثَالُ نَضْرِبُهَا لِلنَّاسِ ۖ وَمَا يَعْقِلُهَا إِلَّا الْعَالِمُونَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa tilkal-amthālu naḍribuhā linnāsi wa mā ya‘qiluhā illal-‘ālimūn.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “এসব দৃষ্টান্ত আমরা মানুষের জন্য উপস্থাপন করি; আর জ্ঞানসম্পন্ন ব্যক্তিরা ছাড়া অন্য কেউ এগুলো উপলব্ধি করে না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>الْعَالِمُونَ</strong> এসেছে <strong>يَعْقِلُهَا (আকল দিয়ে উপলব্ধি করে)</strong>-এর সঙ্গে। অর্থাৎ বিষয়টি শুধু মুখস্থ তথ্য জানা নয়, বরং দৃষ্টান্তের গভীর সারবত্তাকে <strong>উপলব্ধি করতে পারার প্রজ্ঞার</strong> সঙ্গে যুক্ত।
</p>

<!-- ==================== SECTION 10 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১০</span>
    عَالِم এবং الْعَالَمِينَ এক নয়
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে একটি ভাষাতাত্ত্বিক সতর্কতা জরুরি। অনেক পাঠক ধ্বনিগত মিল দেখে বিভ্রান্ত হতে পারেন:
</p>

<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 font-sans text-sm">
  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <span class="font-arabic text-xl font-bold text-primary" dir="rtl">عَالِم</span>
    <div class="font-bold text-foreground">আলিম (‘Ālim)</div>
    <div class="text-xs text-muted-foreground">জ্ঞানসম্পন্ন ব্যক্তি / যে জানে</div>
  </div>
  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <span class="font-arabic text-xl font-bold text-primary" dir="rtl">عَالَم</span>
    <div class="font-bold text-foreground">আলাম (‘Ālam)</div>
    <div class="text-xs text-muted-foreground">সৃষ্ট জগত / বিশ্বজগৎ</div>
  </div>
  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <span class="font-arabic text-xl font-bold text-primary" dir="rtl">الْعَالَمِينَ</span>
    <div class="font-bold text-foreground">আল-আলামীন (Al-‘Ālamīn)</div>
    <div class="text-xs text-muted-foreground">সমস্ত জগতসমূহ / বিশ্বজাহান</div>
  </div>
</div>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝
  </p>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “সমস্ত প্রশংসা আল্লাহর জন্য, যিনি সকল জগতের প্রতিপালক।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>الْعَالَمِينَ</strong>-কে <strong>عَالِم</strong> অর্থাৎ ‘জ্ঞানী ব্যক্তিদের’ বহুবচন হিসেবে অনুবাদ করা সম্পূর্ণ ভুল। কুরআনিক করপাসে উভয়কে একই consonantal root <strong>ع ل م</strong>-এর অধীনে তালিকাভুক্ত করা হলেও ব্যাকরণগত রূপ ও অর্থক্ষেত্র সম্পূর্ণ ভিন্ন। এখান থেকে একটি প্রধান গবেষণামূলক মূলনীতি স্পষ্ট হয়: <strong>একই মূলধাতুতে থাকা মানেই প্রতিটি শব্দের অর্থ এক নয়। অর্থ নির্ধারণে morphology (রূপমূল) এবং context (প্রসঙ্গ) দুটিই অপরিহার্য।</strong>
</p>

<!-- ==================== SECTION 11 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১১</span>
    عَالِم: জ্ঞানী, আর عَلِيم: ব্যাপক জ্ঞানসম্পন্ন
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  দুটি শব্দ পাশাপাশি রাখলে পার্থক্যটি স্পষ্ট ফুটে ওঠে:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 font-sans text-sm">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2">
    <div class="flex items-center justify-between">
      <span class="font-bold text-foreground text-base">عَالِم (আলিম)</span>
      <span class="text-xs px-2.5 py-0.5 rounded-full bg-muted font-mono">Active Participle</span>
    </div>
    <p class="text-muted-foreground text-xs leading-relaxed">
      যে ব্যক্তি একটি বিশেষ সময়ে কোনো নির্দিষ্ট বিষয় সম্পর্কে জানে বা জ্ঞানসম্পন্ন হয়েছে।
    </p>
  </div>
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2">
    <div class="flex items-center justify-between">
      <span class="font-bold text-primary text-base">عَلِيم (আলীম)</span>
      <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-mono">Pattern فَعِيل</span>
    </div>
    <p class="text-muted-foreground text-xs leading-relaxed">
      ব্যাপক, নিরবচ্ছিন্ন, গভীর ও পরিপূর্ণ জ্ঞানসম্পন্ন—যা কুরআনে প্রধানত আল্লাহর অনন্ত গুণের প্রকাশ।
    </p>
  </div>
</div>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّ اللَّهَ عَلِيمٌ بِذَاتِ الصُّدُورِ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innallāha ‘alīmun bidhātis-ṣudūr.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “নিশ্চয় আল্লাহ অন্তরের মধ্যকার সুগভীর গোপন বিষয়গুলো সম্পর্কেও পরিপূর্ণ জ্ঞানসম্পন্ন।”
  </blockquote>
</div>

<!-- ==================== SECTION 12 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১২</span>
    عَلَّام: অদৃশ্যের জ্ঞানে পরিপূর্ণ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  আরেকটি intensive form হলো: <strong>عَلَّام (আল্লাম)</strong>। কুরআনে এটি বিশেষভাবে <strong>غَيْب (গায়ব, অদৃশ্য)</strong>-এর সঙ্গে এসেছে। <strong>عَالِمُ الْغَيْبِ</strong> এবং <strong>عَلَّامُ الْغُيُوبِ</strong> উভয় রূপই অত্যন্ত গভীর।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 কুরআনিক আধিক্যসূচক রূপ
    </span>
    <span class="text-xs text-muted-foreground font-mono">৪ বার পুনরাবৃত্ত (৫:১০৯, ৫:১১৬, ৯:৭৮, ৩৪:৪৮)</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّكَ أَنتَ عَلَّامُ الْغُيُوبِ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innaka anta ‘allāmul-ghuyūb.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “নিশ্চয় তুমি সকল অদৃশ্য বিষয়ের পরিপূর্ণ জ্ঞাতা।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে আবার দেখা যায়: <strong>علم → জানা → জ্ঞান → জ্ঞানসম্পন্ন → ব্যাপক জ্ঞানসম্পন্ন → অদৃশ্যের জ্ঞাতা</strong>—একটি ধারাবাহিক নিখুঁত শব্দপরিবার গড়ে উঠছে।
</p>

<!-- ==================== SECTION 13 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৩</span>
    مَعْلُوم: যা জানা বা নির্ধারিত
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  একই মূলধাতুর passive participle হলো: <strong>مَعْلُوم (মা‘লূম)</strong>। অর্থ: <strong>যা জানা হয়েছে / জ্ঞাত / নির্ধারিত</strong>। কুরআনিক করপাসে <strong>مَعْلُوم</strong>-এর ১১টি ব্যবহার চিহ্নিত হয়েছে।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِلَىٰ يَوْمِ الْوَقْتِ الْمَعْلُومِ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Ilā yawmi al-waqtil-ma‘lūm.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “নির্ধারিত সময়ের দিন পর্যন্ত।”
  </blockquote>
</div>

<!-- ==================== SECTION 14 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৪</span>
    تَعَلَّمَ: শেখা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  আরেকটি গুরুত্বপূর্ণ রূপ হলো Form V: <strong>تَعَلَّمَ (তা‘আল্লামা)</strong>। এর অর্থ: <strong>শেখা / শিক্ষা গ্রহণ করা</strong>।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:১০২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">শিক্ষার উপযোগিতা ও ক্ষতিকর প্রভাব</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنفَعُهُمْ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa yata‘allamūna mā yaḍurruhum wa lā yanfa‘uhum.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “তারা এমন কিছু শেখে যা তাদের ক্ষতি সাধন করে এবং তাদের কোনো উপকারে আসে না।”
  </blockquote>
</div>

<div class="p-5 rounded-2xl bg-card border border-border shadow-xs my-4 space-y-2 font-sans">
  <h4 class="font-bold text-foreground text-sm">💡 শিক্ষণীয় নীতি:</h4>
  <p class="text-sm text-foreground/80 leading-relaxed">
    কুরআন শুধু যান্ত্রিকভাবে ‘শেখা’কে সর্বাবস্থায় ইতিবাচক হিসেবে উপস্থাপন করেনি। <strong>মানুষ কী শিখছে</strong> এবং তার বাস্তব ফল কী, সেটিই আসল বিষয়। অর্থাৎ: <strong>ইলম থাকা যথেষ্ট নয়; ইলমের বিষয়বস্তু এবং তার নৈতিক ফল অত্যন্ত গুরুত্বপূর্ণ।</strong>
  </p>
</div>

<!-- ==================== SECTION 15 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৫</span>
    শিক্ষা মানেই শুধু ধর্মীয় শিক্ষা নয়
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কুরআনে <strong>عَلَّمَ</strong>-এর ব্যবহারগুলো লক্ষ্য করলে এর পরিধি কত বিশাল তা উপলব্ধি করা যায়। কুরআনিক করপাসে <strong>عَلَّمَ</strong>-এর ৪১টি Form II verb occurrence চিহ্নিত হয়েছে:
</p>

<!-- 3 Examples Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6 font-sans text-sm">
  <div class="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-2">
    <span class="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold">আদম (আ.)</span>
    <h4 class="font-bold text-foreground">নাম ও বাস্তবতার চেতনা</h4>
    <p class="font-arabic text-lg" dir="rtl">وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا</p>
    <p class="text-xs text-muted-foreground">“আর তিনি আদমকে সব নাম শিক্ষা দিলেন।” (২:৩১)</p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-2">
    <span class="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold">দাউদ (আ.)</span>
    <h4 class="font-bold text-foreground">প্রকৌশল ও কারিগরি বিদ্যা</h4>
    <p class="font-arabic text-lg" dir="rtl">وَعَلَّمْنَاهُ صَنْعَةَ لَبُوسٍ لَّكُمْ</p>
    <p class="text-xs text-muted-foreground">“আমরা তাকে তোমাদের জন্য বর্ম তৈরির কারিগরি শিক্ষা দিয়েছিলাম।” (২১:৮০)</p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-2">
    <span class="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold">সুলাইমান (আ.)</span>
    <h4 class="font-bold text-foreground">প্রাণীজগতের যোগাযোগ</h4>
    <p class="font-arabic text-lg" dir="rtl">عُلِّمْنَا مَنطِقَ الطَّيْرِ</p>
    <p class="text-xs text-muted-foreground">“আমাদের পাখির ভাষা/যোগাযোগ শিক্ষা দেওয়া হয়েছে।” (২৭:১৬)</p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  অতএব ‘শিক্ষা’ শব্দটিকে কেবল ধর্মীয় আচার-অনুষ্ঠান শেখানোর সংকীর্ণ গণ্ডির মধ্যে সীমাবদ্ধ করার কোনো ভাষাতাত্ত্বিক বা কুরআনিক ভিত্তি নেই।
</p>

<!-- ==================== SECTION 16 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৬</span>
    কলম এবং শিক্ষা
  </h2>
</div>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-‘আলাক (৯৬:৪–৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ওহীর প্রথম সূচনার জ্ঞানতত্ত্ব</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    الَّذِي عَلَّمَ بِالْقَلَمِ ۝ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Alladhī ‘allama bil-qalam. ‘Allamal-insāna mā lam ya‘lam.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “যিনি কলমের মাধ্যমে শিক্ষা দিয়েছেন; মানুষকে শিক্ষা দিয়েছেন যা সে জানত না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>عَلَّمَ (শিক্ষা দেওয়া)</strong> এবং <strong>يَعْلَمْ (জানা)</strong> পাশাপাশি এসেছে। অর্থাৎ: <strong>শিক্ষা → জ্ঞান → জানা</strong>—এই গভীর সম্পর্কটি খোদ কুরআনের ভাষার মধ্যেই নিখুঁতভাবে প্রোথিত।
</p>

<!-- ==================== SECTION 17 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৭</span>
    ইলমের পরিধি কোথায়?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কুরআনের ব্যবহারে <strong>عِلْم</strong> কখনো কোনো নির্দিষ্ট বিষয়কে বোঝায়, কখনো নির্দিষ্ট তথ্যের জ্ঞান, কখনো কোনো বিষয়ে নিশ্চিত ও সন্দেহাতীত অবগতিকে নির্দেশ করে।
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:১৫৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">জ্ঞান বনাম নিছক অনুমান</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    مَا لَهُم بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Mā lahum bihi min ‘ilmin illā ittibā‘aẓ-ẓann.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “এ বিষয়ে তাদের কোনো জ্ঞান নেই; তারা শুধু অনুমানেরই অনুসরণ করে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>عِلْم (জ্ঞান)</strong> এবং <strong>ظَنّ (যান্ন, অনুমান/ধারণা)</strong>-এর মধ্যে সুস্পষ্ট বৈপরীত্য দেখানো হয়েছে। কুরআনিক জ্ঞানতত্ত্বের মূল নীতি হলো: <strong>জ্ঞান ≠ অনুমান</strong>। কোনো ধারণা শুধু সমাজে প্রচলিত, লোকমুখে জনপ্রিয় বা পিতৃপুরুষ থেকে উত্তরাধিকারসূত্রে পাওয়া হলেই তা কুরআনের দৃষ্টিতে ‘ইলম’ হিসেবে গণ্য হতে পারে না।
</p>

<!-- ==================== SECTION 18 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৮</span>
    ইলম এবং গায়ব
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কুরআনে এমন কিছু বিষয় আছে যা মানুষের ইন্দ্রিয়লব্ধ জ্ঞানের সীমার বাইরে:
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নামল (২৭:৬৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মানবিক জ্ঞানের চূড়ান্ত সীমা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قُل لَّا يَعْلَمُ مَن فِي السَّمَاوَاتِ وَالْأَرْضِ الْغَيْبَ إِلَّا اللَّهُ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qul lā ya‘lamu man fis-samāwāti wal-arḍil-ghayba illallāh.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “বলো, আকাশমণ্ডলী ও পৃথিবীতে যারা আছে তারা কেউ গায়ব জানে না, আল্লাহ ছাড়া।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে <strong>يَعْلَمُ</strong> আবার জ্ঞান বা জানা অর্থেই ব্যবহৃত হয়েছে। অতএব কুরআন মানুষের জ্ঞানের মর্যাদা স্বীকার করলেও তার চূড়ান্ত সীমাবদ্ধতাকেও সুস্পষ্ট করে: <strong>মানুষের জ্ঞান রয়েছে, কিন্তু মানুষ কখনো সর্বজ্ঞ হতে পারে না।</strong>
</p>

<!-- ==================== SECTION 19 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৯</span>
    ১২:৭৬ এবং জ্ঞানের স্তর
  </h2>
</div>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ইউসুফ (১২:৭৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">জ্ঞানের স্তরবিন্যাস</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa fawqa kulli dhī ‘ilmin ‘alīm.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “প্রত্যেক জ্ঞানসম্পন্ন ব্যক্তির ঊর্ধ্বে রয়েছেন অধিক জ্ঞানসম্পন্ন।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখানে দুটি শব্দ পাশাপাশি এসেছে: <strong>ذِي عِلْمٍ</strong> (জ্ঞানের অধিকারী) এবং <strong>عَلِيم</strong> (ব্যাপক/অধিকতর জ্ঞানসম্পন্ন)। এটি জ্ঞানের স্তরবিন্যাস নির্দেশ করে। একজন জানে, আরেকজন আরও বেশি জানে; কিন্তু মানুষের জ্ঞান যতই উন্নত হোক না কেন, তা সীমাবদ্ধ।
</p>

<!-- ==================== SECTION 20 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২০</span>
    ইলম এবং বিনয়
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কুরআনের জ্ঞানচর্চায় একটি অনন্য নৈতিক ও জ্ঞানতাত্ত্বিক নীতি ঘোষণা করা হয়েছে:
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ সূরা আল-ইসরা (১৭:৩৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">জ্ঞানগত সততা ও দায়বদ্ধতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ ۚ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa lā taqfu mā laysa laka bihi ‘ilm. Innas-sam‘a wal-baṣara wal-fu’āda kullu ulā’ika kāna ‘anhu mas’ūlā.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “যে বিষয়ে তোমার কোনো সুনির্দিষ্ট জ্ঞান নেই, তার পেছনে ছুটো না। নিশ্চয় কান, চোখ ও অন্তঃকরণ—এদের প্রত্যেকটির ব্যাপারে কৈফিয়ত চাওয়া হবে।”
  </blockquote>
</div>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-xs text-center space-y-3 font-sans">
  <div class="text-xs uppercase tracking-wider font-semibold text-primary">জ্ঞানতাত্ত্বিক পঞ্চস্তর</div>
  <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm font-bold text-foreground">
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-muted border border-border">শ্রবণ (শোনা)</span>
    <span class="text-primary font-mono">→</span>
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-muted border border-border">দৃষ্টি (দেখা)</span>
    <span class="text-primary font-mono">→</span>
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-muted border border-border">অন্তঃকরণ (উপলব্ধি)</span>
    <span class="text-primary font-mono">→</span>
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-muted border border-border">প্রকৃত জানা (ইলম)</span>
    <span class="text-primary font-mono">→</span>
    <span class="p-2 sm:px-3 sm:py-2 rounded-xl bg-primary/15 text-primary border border-primary/30">নৈতিক দায়বদ্ধতা</span>
  </div>
</div>

<!-- ==================== SECTION 21 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২১</span>
    কুরআনে ‘উলামা’ কি শুধুই ধর্মীয় গোষ্ঠী?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এখন মূল প্রশ্নে ফিরে আসা যাক। কুরআনে <strong>عُلَمَاء (উলামা)</strong> শব্দটি এসেছে মাত্র দুই বিশেষ প্রসঙ্গে:
</p>

<ol class="space-y-3 my-4 font-sans text-sm list-decimal list-inside text-foreground/90">
  <li class="p-3.5 rounded-xl bg-card border border-border">
    <strong>২৬:১৯৭:</strong> বনী ইসরাঈলের পূর্ববর্তী কিতাব সম্পর্কে জ্ঞানসম্পন্ন ব্যক্তিবর্গ।
  </li>
  <li class="p-3.5 rounded-xl bg-card border border-border">
    <strong>৩৫:২৮:</strong> প্রকৃতির বিচিত্র নিদর্শন ও সৃষ্টির রহস্য অনুধাবনের পর আল্লাহর মহত্ত্ব সম্পর্কে সচেতন জ্ঞানসম্পন্ন ব্যক্তিবর্গ।
  </li>
</ol>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  এই দুই আয়াতের কোনোটিই ‘উলামা’কে আধুনিক কোনো শিক্ষাপ্রতিষ্ঠানের বিশেষ ডিগ্রি বা নির্ধারিত পোশাকের সঙ্গে সংজ্ঞায়িত করে না। তাই ভাষাতাত্ত্বিকভাবে সতর্ক সিদ্ধান্ত হবে: <strong>কুরআনিক ‘উলামা’ শব্দকে পরবর্তী যুগের সামাজিক ব্যবহারে গড়ে ওঠা ‘নির্দিষ্ট ধর্মীয় পণ্ডিত’ শ্রেণীতে সীমাবদ্ধ করে ফেলা কুরআনের সরাসরি সংজ্ঞা নয়।</strong> তবে এর বিপরীত এমন দাবিও করা যাবে না যে যেকোনো বস্তুনিষ্ঠ বৈজ্ঞানিক গবেষণায় যুক্ত ব্যক্তিই স্বয়ংক্রিয়ভাবে কুরআনিক আলিম। কুরআন যে কেন্দ্রীয় বৈশিষ্ট্যটি প্রতিষ্ঠা করেছে তা হলো: <strong>বাস্তব জ্ঞান এবং সেই জ্ঞানের আলোকে স্রষ্টার মহত্ত্ব ও নিদর্শন উপলব্ধি।</strong>
</p>

<!-- ==================== SECTION 22 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২২</span>
    বিজ্ঞান কি ইলমের বাইরে?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কুরআন নিজেকে আধুনিক বিজ্ঞানের পাঠ্যবই হিসেবে উপস্থাপন করে না, আবার মহাবিশ্ব ও প্রকৃতি পর্যবেক্ষণকে কোনোভাবেই নিষিদ্ধও করেনি। বরং আকাশ, পৃথিবী, বৃষ্টি, উদ্ভিদ, ফলমূল, পর্বতমালা, মানুষ, ভাষা ও বর্ণের বৈচিত্র্যকে বারবার <strong>آيَات (আয়াত, নিদর্শন)</strong> হিসেবে উপস্থাপন করেছে:
</p>

<!-- Ayah Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আর-রূম (৩০:২২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ভাষা ও বর্ণের বৈচিত্র্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافُ أَلْسِنَتِكُمْ وَأَلْوَانِكُمْ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّلْعَالِمِينَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa min āyātihi khalqus-samāwāti wal-arḍi wakhtilāfu alsinatikum wa alwānikum. Inna fī dhālika la’āyātil-lil-‘ālimīn.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অর্থ:</strong> “আর তাঁর নিদর্শনাবলির মধ্যে রয়েছে আকাশমণ্ডলী ও পৃথিবীর সৃষ্টি এবং তোমাদের ভাষা ও বর্ণের বৈচিত্র্য। নিশ্চয় এতে জ্ঞানীদের জন্য বহু নিদর্শন রয়েছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  তাই প্রকৃতিকে জানার প্রয়াস কুরআনের জ্ঞানচেতনার বাইরে—এমন ভাবনার কোনো স্থান কুরআনে নেই। তবে একই সঙ্গে এটিও মনে রাখতে হবে: <strong>প্রকৃতি সম্পর্কে বস্তুনিষ্ঠ বৈজ্ঞানিক অনুসন্ধান এবং কুরআনের আয়াতের তাদাব্বুর দুটি পৃথক জ্ঞানগত স্তর।</strong> একটির ওপর অন্যটিকে জোরপূর্বক চাপিয়ে দেওয়া উচিত নয়।
</p>

<!-- ==================== SECTION 23 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২৩</span>
    ইলম, আলিম, উলামা: শব্দপরিবারের একটি মানচিত্র
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  মূলধাতু <strong>ع ل م (‘ayn-lām-mīm)</strong> থেকে উৎপন্ন সমগ্র শব্দপরিবারের পারস্পরিক সম্পর্ক ও কুরআনিক অবস্থানের তুলনামূলক চিত্র নিচে পূর্ণাঙ্গ ম্যাট্রিক্সে উপস্থাপন করা হলো:
</p>

<!-- ==================== TABLE 2: MORPHOLOGICAL MATRIX ==================== -->
<div class="my-8 overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
  <table class="w-full text-left text-sm font-sans border-collapse">
    <thead class="bg-muted/60 text-foreground border-b border-border text-xs uppercase font-semibold">
      <tr>
        <th class="py-3.5 px-4">আরবি রূপ</th>
        <th class="py-3.5 px-4">উচ্চারণ</th>
        <th class="py-3.5 px-4">রূপতাত্ত্বিক ধরন (Morphology)</th>
        <th class="py-3.5 px-4">কুরআনিক কেন্দ্রীয় অর্থ</th>
        <th class="py-3.5 px-4">মূল দৃষ্টান্ত</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/60 text-foreground/90">
      <tr class="hover:bg-muted/30 transition-colors">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلِمَ</td>
        <td class="py-3 px-4 font-serif">আলিমা</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Form I (Past Verb)</td>
        <td class="py-3 px-4">জানল / অবগত হলো</td>
        <td class="py-3 px-4 text-xs font-mono">২:১৮৭</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">يَعْلَمُ</td>
        <td class="py-3 px-4 font-serif">ইয়া‘লামু</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Form I (Imperfect Verb)</td>
        <td class="py-3 px-4">জানে / অবগত থাকে</td>
        <td class="py-3 px-4 text-xs font-mono">২:২১৬</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عِلْم</td>
        <td class="py-3 px-4 font-serif">ইলম</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Verbal Noun (মাসদার)</td>
        <td class="py-3 px-4">জ্ঞান / নিশ্চিত জ্ঞান</td>
        <td class="py-3 px-4 text-xs font-mono">২:৩২</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلَّمَ</td>
        <td class="py-3 px-4 font-serif">আল্লামা</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Form II (Causative Verb)</td>
        <td class="py-3 px-4">শিক্ষা দিল / শেখাল</td>
        <td class="py-3 px-4 text-xs font-mono">২:৩১</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">تَعَلَّمَ</td>
        <td class="py-3 px-4 font-serif">তা‘আল্লামা</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Form V (Reflexive)</td>
        <td class="py-3 px-4">শিখল / শিক্ষা গ্রহণ করল</td>
        <td class="py-3 px-4 text-xs font-mono">২:১০২</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَالِم</td>
        <td class="py-3 px-4 font-serif">আলিম</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Active Participle (اسم ফاعل)</td>
        <td class="py-3 px-4">জ্ঞানসম্পন্ন ব্যক্তি (যে জানে)</td>
        <td class="py-3 px-4 text-xs font-mono">৬:৭৩</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عُلَمَاء</td>
        <td class="py-3 px-4 font-serif">উলামা</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Broken Plural (বহুবচন)</td>
        <td class="py-3 px-4">জ্ঞানসম্পন্ন ব্যক্তিবর্গ</td>
        <td class="py-3 px-4 text-xs font-mono">২৬:১৯৭, ৩৫:২৮</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَالِمُونَ</td>
        <td class="py-3 px-4 font-serif">আলিমূন</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Sound Plural (সুস্থ বহুবচন)</td>
        <td class="py-3 px-4">জ্ঞানী ব্যক্তিবর্গ (বোধশক্তিসম্পন্ন)</td>
        <td class="py-3 px-4 text-xs font-mono">২৯:৪৩</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلِيم</td>
        <td class="py-3 px-4 font-serif">আলীম</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Intensive Adjective (فَعِيل)</td>
        <td class="py-3 px-4">ব্যাপক / পরিপূর্ণ জ্ঞানসম্পন্ন</td>
        <td class="py-3 px-4 text-xs font-mono">২:২৯</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors bg-muted/10">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">عَلَّام</td>
        <td class="py-3 px-4 font-serif">আল্লাম</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Superlative Intensive (فَعَّال)</td>
        <td class="py-3 px-4">অদৃশ্যের জ্ঞানে পরিপূর্ণ</td>
        <td class="py-3 px-4 text-xs font-mono">৫:১০৯</td>
      </tr>
      <tr class="hover:bg-muted/30 transition-colors">
        <td class="py-3 px-4 font-arabic text-lg font-bold text-primary" dir="rtl">مَعْلُوم</td>
        <td class="py-3 px-4 font-serif">মা‘লূম</td>
        <td class="py-3 px-4 text-xs text-muted-foreground">Passive Participle (اسم مفعول)</td>
        <td class="py-3 px-4">জ্ঞাত / জানা / নির্ধারিত</td>
        <td class="py-3 px-4 text-xs font-mono">১৫:৩৮</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- ==================== SECTION 24 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২৪</span>
    পর্যবেক্ষণ, সিদ্ধান্ত এবং সীমা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  গবেষণার ফলকে তিনটি সুস্পষ্ট স্তরে বিন্যস্ত করা আবশ্যক:
</p>

<!-- Sub-section: Direct Observations -->
<div class="my-6 p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
  <h3 class="text-base sm:text-lg font-bold font-sans text-foreground flex items-center gap-2">
    <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
    ক. সরাসরি টেক্সচুয়াল পর্যবেক্ষণ (Direct Observations)
  </h3>
  <ol class="space-y-2.5 font-sans text-sm list-decimal list-inside text-foreground/90">
    <li><strong>ع ل م</strong> মূলধাতু কুরআনে শত শত স্থানে ব্যাপকভাবে ব্যবহৃত হয়েছে।</li>
    <li><strong>عِلْم</strong> মৌলিকভাবে নিশ্চিত ‘জ্ঞান’ অর্থে ব্যবহৃত হয়েছে।</li>
    <li><strong>عَلِمَ / يَعْلَمُ</strong> কোনো উপাধি নয়, বরং ‘জানা বা অবগত থাকা’ ক্রিয়াকে প্রকাশ করে।</li>
    <li><strong>عَلَّمَ</strong> ‘শিক্ষা দেওয়া’ নির্দেশ করে, যা কেবল ধর্মীয় বিষয়ে নয় বরং বস্তুগত বাস্তবতা ও ভাষার ক্ষেত্রেও প্রযুক্ত।</li>
    <li><strong>تَعَلَّمَ</strong> ‘শিক্ষা গ্রহণ বা শেখা’ নির্দেশ করে।</li>
    <li><strong>عَالِم</strong> সরাসরি জ্ঞানসম্পন্ন ব্যক্তিকে নির্দেশ করে।</li>
    <li><strong>عُلَمَاء</strong> কুরআনে মাত্র দুটি আয়াতে এসেছে (২৬:১৯৭ এবং ৩৫:২৮)।</li>
    <li>৩৫:২৭–২৮-এ <strong>উলামা</strong> শব্দের বর্ণনার পূর্বে বৃষ্টি, ফলমূল, পাহাড়, মানুষ ও জীবজন্তুর বাস্তব বৈচিত্র্য বর্ণিত হয়েছে।</li>
    <li>১৭:৩৬-এ স্পষ্ট জ্ঞান ছাড়া কোনো বিষয়ে সিদ্ধান্ত গ্রহণ বা অনুসরণ করতে কঠোরভাবে নিষেধ করা হয়েছে।</li>
    <li>১২:৭৬-এ প্রত্যেক জ্ঞানসম্পন্ন ব্যক্তির ঊর্ধ্বে অধিক জ্ঞানসম্পন্ন থাকার স্তরবিন্যাস ঘোষণা করা হয়েছে।</li>
  </ol>
</div>

<!-- Sub-section: Rational Conclusions -->
<div class="my-6 p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
  <h3 class="text-base sm:text-lg font-bold font-sans text-foreground flex items-center gap-2">
    <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
    খ. যুক্তিসঙ্গত সিদ্ধান্ত (Rational Deductions)
  </h3>
  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    এসব পর্যবেক্ষণ থেকে নিশ্চিতভাবে বলা যায়: <strong>কুরআনিক ‘ইলম’কে কেবল একটি নির্দিষ্ট যুগের প্রাতিষ্ঠানিক ধর্মীয় শিক্ষাব্যবস্থার চারদেয়ালে সংজ্ঞায়িত করা যায় না।</strong> কারণ কুরআনে শিক্ষা, জানা এবং জ্ঞানের প্রয়োগ মানবিক ভাষা, কারিগরি শিল্প এবং প্রাকৃতিক নিদর্শনের মতো বহুমুখী বাস্তব ক্ষেত্রের সঙ্গে যুক্ত।
  </p>
</div>

<!-- Sub-section: Disallowed Boundaries -->
<div class="my-6 p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
  <h3 class="text-base sm:text-lg font-bold font-sans text-foreground flex items-center gap-2">
    <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
    গ. যে সিদ্ধান্তে যাওয়া যাবে না (Epistemic Boundaries)
  </h3>
  <div class="space-y-3 font-sans text-sm text-foreground/90">
    <div class="p-3.5 rounded-xl bg-muted/40 border border-border">
      ❌ <strong>“প্রত্যেক বিজ্ঞানীই স্বয়ংক্রিয়ভাবে কুরআনের আলিম”</strong>—এমন কোনো সরলীকরণ কুরআন করেনি। কারণ শুধু তথ্য জানা নয়, স্রষ্টার প্রতি সম্ভ্রম ও চেতনা এখানে অপরিহার্য।
    </div>
    <div class="p-3.5 rounded-xl bg-muted/40 border border-border">
      ❌ <strong>“শুধুমাত্র প্রচলিত শিক্ষায় উত্তীর্ণ ব্যক্তিই আলেম”</strong>—কুরআনে এমন কোনো প্রাতিষ্ঠানিক একচেটিয়া সংজ্ঞা দেওয়া হয়নি।
    </div>
    <div class="p-3.5 rounded-xl bg-primary/10 border border-primary/20 font-medium text-foreground">
      ✅ <strong>ভারসাম্যপূর্ণ কুরআনিক সিদ্ধান্ত:</strong> ‘আলিম’ ও ‘উলামা’ পরিচয়ের মূল কষ্টিপাথর হলো ‘জ্ঞান’, এবং ৩৫:২৮ অনুযায়ী সেই জ্ঞান বাস্তব জগতের নিদর্শন অনুধাবন ও অন্তরের সম্ভ্রমের সঙ্গে অবিচ্ছেদ্য।
    </div>
  </div>
</div>

<!-- ==================== SECTION 25 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২৫</span>
    শেষ কথা: ইলম একটি উপাধি নয়, একটি জ্ঞানগত অবস্থান
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  ‘ইলম’কে যদি কেবল একটি সামাজিক উপাধিতে পরিণত করা হয়, তবে শব্দটির কুরআনিক বিশালতা মারাত্মকভাবে সংকুচিত হয়ে যায়।
</p>

<!-- Word Family Chain Visual -->
<div class="my-6 p-6 rounded-2xl bg-card border border-primary/25 shadow-xs space-y-3">
  <div class="text-xs uppercase tracking-wider font-semibold text-primary font-sans text-center">কুরআনিক শব্দপরিবারের অভ্যন্তরীণ গতিধারা</div>
  <div class="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base font-bold font-sans text-foreground">
    <span class="px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20">জানা (عَلِمَ)</span>
    <span>→</span>
    <span class="px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20">শিক্ষা দেওয়া (عَلَّمَ)</span>
    <span>→</span>
    <span class="px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20">শেখা (تَعَلَّمَ)</span>
    <span>→</span>
    <span class="px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20">জ্ঞান (عِلْم)</span>
    <span>→</span>
    <span class="px-3 py-1.5 rounded-xl bg-primary/15 text-primary border border-primary/30">জ্ঞানসম্পন্নতা (عَالِم / عُلَمَاء)</span>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  কিন্তু সেই জ্ঞানেরও সীমা রয়েছে। তাই কুরআনের সবচেয়ে গভীর ও স্থায়ী স্মারকগুলোর একটি:
</p>

<!-- Concluding Ayah Quote Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-7 shadow-xs space-y-4">
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa fawqa kulli dhī ‘ilmin ‘alīm.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “প্রত্যেক জ্ঞানসম্পন্ন ব্যক্তির ঊর্ধ্বে রয়েছেন অধিক জ্ঞানসম্পন্ন।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  জ্ঞান মানুষকে মহিমান্বিত করতে পারে, কিন্তু একই সঙ্গে তাকে নিজের ক্ষুদ্রতা ও সীমানাও স্মরণ করিয়ে দেয়। আর সেই সীমা অকপটে স্বীকার করাই প্রকৃত জ্ঞানচর্চার প্রথম ও প্রধান শর্ত।
</p>

<!-- Grand Takeaways Card -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-card border border-primary/20 shadow-sm space-y-4 font-sans">
  <h3 class="text-lg font-bold text-foreground flex items-center gap-2">
    <span class="text-primary text-xl">📜</span>
    কুরআনিক জ্ঞানতত্ত্বের শিক্ষা
  </h3>
  <ul class="space-y-3 text-sm sm:text-base text-foreground/90 leading-relaxed">
    <li class="flex items-start gap-2.5">
      <span class="text-primary font-bold mt-1">•</span>
      <span>কুরআন শুধু জানতে বলে না; যা জানি না, তা বিনয়ের সঙ্গে স্বীকার করতেও শেখায়।</span>
    </li>
    <li class="flex items-start gap-2.5">
      <span class="text-primary font-bold mt-1">•</span>
      <span>শুধু শিখতে বলে না; কী শিখছি এবং তার নৈতিক ও ব্যবহারিক ফল কী, তা পর্যবেক্ষণ করতে বলে।</span>
    </li>
    <li class="flex items-start gap-2.5">
      <span class="text-primary font-bold mt-1">•</span>
      <span>শুধু প্রকৃতি দেখতে বলে না; সৃষ্টির বৈচিত্র্যের মাঝে স্রষ্টার মহত্ত্বের জীবন্ত নিদর্শন চিনতে বলে।</span>
    </li>
    <li class="flex items-start gap-2.5">
      <span class="text-primary font-bold mt-1">•</span>
      <span>শুধু শব্দ পাঠ করতে বলে না; শব্দের রূপতাত্ত্বিক উৎস ও পারস্পরিক কুরআনিক সম্পর্ক হৃদয়ঙ্গম করতে বলে।</span>
    </li>
  </ul>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90">
  মানুষের তৈরি পরিচয় যুগে যুগে বদলাতে পারে, প্রতিষ্ঠানের সংজ্ঞাও পরিবর্তিত হতে পারে, শব্দের সামাজিক ব্যবহারও রূপান্তর হতে পারে—কিন্তু কুরআনের কোনো শব্দের প্রকৃত ও শাশ্বত অর্থ অনুসন্ধানের সবচেয়ে শক্তিশালী ভিত্তি হলো: <strong>শব্দটি কুরআন নিজে কোথায়, কীভাবে এবং কোন প্রসঙ্গে ব্যবহার করেছে।</strong> সেখান থেকেই শুরু হয় খাঁটি ইলমের যাত্রা।
</p>

</div>`;

async function main() {
  console.log("Publishing article: " + TITLE_BN);

  const newArticleMeta = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [
      CATEGORY_QURANIC_ID,
      CATEGORY_RESEARCH_ID
    ],
    tags: TAGS,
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
      name_en: "quranic",
      slug: "quranic",
      description_bn: "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
      description_en: "In-depth thematic and textual reflections drawn directly from the Quran.",
      sort_order: 2,
      is_restricted: false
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

  const newArticleData = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    content_bn: CONTENT_BN,
    content_en: null
  };

  function replaceOrAppendArticle(filePath, slug, newObj, arrayDeclarationHeader) {
    let fileContent = fs.readFileSync(filePath, 'utf8');
    const slugNeedle = `"slug": "${slug}"`;
    const slugIdx = fileContent.indexOf(slugNeedle);
    const formattedObj = JSON.stringify(newObj, null, 2);

    if (slugIdx !== -1) {
      const startBrace = fileContent.lastIndexOf('{\n', slugIdx);
      if (startBrace !== -1) {
        let depth = 0;
        let endBrace = -1;
        for (let i = startBrace; i < fileContent.length; i++) {
          if (fileContent[i] === '{') depth++;
          else if (fileContent[i] === '}') {
            depth--;
            if (depth === 0) {
              endBrace = i;
              break;
            }
          }
        }
        let replaceEnd = endBrace + 1;
        let hasComma = false;
        while (replaceEnd < fileContent.length && /[\s,]/.test(fileContent[replaceEnd])) {
          if (fileContent[replaceEnd] === ',') hasComma = true;
          replaceEnd++;
        }
        const before = fileContent.slice(0, startBrace);
        const after = fileContent.slice(replaceEnd);
        fileContent = before + formattedObj + (hasComma ? ',' : '') + after;
        fs.writeFileSync(filePath, fileContent, 'utf8');
        console.log(`✅ Updated existing article in ${path.basename(filePath)}`);
        return;
      }
    }

    const lastBracketIdx = fileContent.lastIndexOf('];');
    if (lastBracketIdx !== -1) {
      let checkIdx = lastBracketIdx - 1;
      while (checkIdx >= 0 && /\s/.test(fileContent[checkIdx])) {
        checkIdx--;
      }
      const needsComma = fileContent[checkIdx] !== '[' && fileContent[checkIdx] !== ',';
      const before = fileContent.slice(0, checkIdx + 1);
      const after = fileContent.slice(lastBracketIdx);
      fileContent = before + (needsComma ? ',\n  ' : '\n  ') + formattedObj + '\n' + after;
      fs.writeFileSync(filePath, fileContent, 'utf8');
      console.log(`✅ Appended new article to ${path.basename(filePath)}`);
    } else {
      console.error(`Could not find ending '];' in ${filePath}`);
    }
  }

  // 1. Update src/lib/staticArticlesMeta.ts
  console.log("1. Updating src/lib/staticArticlesMeta.ts...");
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  replaceOrAppendArticle(metaPath, SLUG, newArticleMeta, 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [');

  // 2. Update src/lib/staticArticlesData.ts
  console.log("2. Updating src/lib/staticArticlesData.ts...");
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  replaceOrAppendArticle(dataPath, SLUG, newArticleData, 'export const STATIC_ARTICLES: StaticArticle[] = [');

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
    console.log("✅ Added to src/lib/allArticlesNav.ts");
  } else {
    console.log("Article already in allArticlesNav.ts");
  }

  // 4. Create SQL Migration file
  console.log("4. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20261001173500_insert_ilm_linguistic_conceptual_analysis_article.sql');
  const sqlContent = `-- Migration: Insert Research Article "ইলম: কুরআনে জ্ঞানের ভাষাতাত্ত্বিক ও ধারণাগত বিশ্লেষণ" by Alam M
-- Categories: 'কুরআনিক' (9397b0e6-f196-47a1-80bd-fdfc98f82015) and 'গবেষণা' (e5a19d08-41fb-489d-905e-88c9f52a71b2)
-- Author: 'আলম এম.' (38aa28c8-3535-4a1b-ba06-3d1e2792a9c1)

INSERT INTO public.articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
  cover_image_url,
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  tags
)
VALUES (
  '${ARTICLE_ID}'::uuid,
  '${SLUG}',
  ${JSON.stringify(TITLE_BN)},
  ${JSON.stringify(TITLE_EN)},
  ${JSON.stringify(EXCERPT_BN)},
  ${JSON.stringify(EXCERPT_EN)},
  $$${CONTENT_BN}$$,
  NULL,
  NULL,
  true,
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${AUTHOR_ID}'::uuid,
  '${CATEGORY_QURANIC_ID}'::uuid,
  ARRAY[${TAGS.map(t => `'${t}'`).join(', ')}]
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  author_id = EXCLUDED.author_id,
  published = EXCLUDED.published,
  updated_at = NOW();
`;
  fs.writeFileSync(migrationPath, sqlContent, 'utf8');
  console.log("✅ Created SQL migration: " + migrationPath);

  // 5. Direct Supabase Upsert
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      console.log('5. Syncing to remote Supabase database...');
      const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
      const dbPayload = {
        id: ARTICLE_ID,
        slug: SLUG,
        title_bn: TITLE_BN,
        title_en: TITLE_EN,
        excerpt_bn: EXCERPT_BN,
        excerpt_en: EXCERPT_EN,
        content_bn: CONTENT_BN,
        content_en: null,
        cover_image_url: null,
        published: true,
        published_at: PUBLISHED_AT,
        created_at: PUBLISHED_AT,
        updated_at: PUBLISHED_AT,
        author_id: AUTHOR_ID,
        category_id: CATEGORY_QURANIC_ID,
        tags: TAGS
      };

      const { data, error } = await supabase.from('articles').upsert(dbPayload, { onConflict: 'id' });
      if (error) {
        console.warn('⚠️ Supabase sync note (RLS/key):', error.message);
      } else {
        console.log('✅ Successfully synced to Supabase articles table!');
      }
    } catch (e) {
      console.warn('⚠️ Supabase sync exception:', e.message);
    }
  }

  console.log("🎉 Complete! Article " + SLUG + " successfully published.");
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});

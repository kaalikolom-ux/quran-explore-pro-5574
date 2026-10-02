// scripts/publish_who_is_allah_rabb_article.mjs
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

const ARTICLE_ID = "c7b39f18-4e20-4a81-9b62-11c5f3e9a740";
const SLUG = "who-is-allah-and-what-does-the-quran-mean-by-rabb";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "আল্লাহ কে, আর ‘রব’ বলতে কুরআন কী বোঝায়?";
const TITLE_EN = "Who is Allah, and What Does the Quran Mean by 'Rabb'?";

const EXCERPT_BN = "আল্লাহ কে? প্রচলিত ধারণায় আকাশচারী কোনো বিচারক, নাকি সৃষ্টির বিকাশ, লালন ও অন্তর্নিহিত সত্তার চিরঞ্জীব রব্ব? মূলধাতু ر-ب-ب, أ-ل-ه, ح-م-د, أ-ح-د ও ن-ف-س-এর ভাষাতাত্ত্বিক বিশ্লেষণ, ইলাহ ও রব্বের সুনির্দিষ্ট পার্থক্য এবং নফসের নিবিড় আয়নায় আল্লাহর নৈকট্যের স্বরূপ। আলম এম.-এর গবেষণা নিবন্ধ।";
const EXCERPT_EN = "Who is Allah, and what does the Quran truly mean by Rabb? A profound linguistic, philosophical, and textual inquiry into roots r-b-b, a-l-h, and n-f-s, distinguishing Ilah from Rabb, and uncovering proximity within the nafs by Alam M.";

const PUBLISHED_AT = "2026-10-02T23:30:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "আল্লাহ",
  "রব",
  "ইলাহ",
  "তাওহীদ",
  "নফস",
  "ফিতরাত",
  "চেতনা",
  "আলম এম."
];

// Rich text formatted HTML adhering strictly to guidelines
const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “আপনি কি কখনো নিজেকে একা ঘরে বসে প্রশ্ন করেছেন—<strong>আল্লাহ আসলে কে?</strong> ‘রব’ বলতে কুরআন আসলে কাকে বোঝায়? এই প্রশ্নটি আপাতদৃষ্টিতে সহজ মনে হলেও এর উত্তর খুঁজতে গেলে আমাদের ভেতরের সমস্ত বংশানুক্রমিক ও প্রচলিত বিশ্বাসের ভিত কেঁপে ওঠে। কারণ অধিকাংশ মানুষ কখনোই সরাসরি এই মৌলিক প্রশ্নের মুখোমুখি হন না; তারা নির্ভর করেন অন্যের বলা কথা ও সামাজিক সংস্কারের ওপর। কিন্তু <strong>‘আল্লাহ’</strong> ও <strong>‘রব্ব’</strong> শব্দ দুটির প্রকৃত তাৎপর্য না বুঝে কুরআনের সামগ্রিক বার্তা অনুধাবন করা কোনোভাবেই সম্ভব নয়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আল্লাহ কে? প্রশ্নটি খুব সাধারণ মনে হলেও কুরআনের ভেতর দিয়ে প্রশ্নটির কাছে গেলে এর পরিধি অনেক বিস্তৃত হয়ে যায়। কারণ কুরআন শুধু আল্লাহ সম্পর্কে কিছু বিচ্ছিন্ন তথ্য দেয় না। বরং মানুষ, তার নফস (نَفْس), তার জ্ঞান, তার আত্মোপলব্ধি, তার সীমাবদ্ধতা এবং তার অস্তিত্বের সঙ্গে আল্লাহর জীবন্ত সম্পর্ককে বিভিন্ন শব্দ, মূলধাতু ও আয়াতের মাধ্যমে প্রকাশ করে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই গবেষণাধর্মী অনুসন্ধানের সর্বপ্রথম ও সবচেয়ে গুরুত্বপূর্ণ কেন্দ্রীয় শব্দ হলো <strong>رَبّ (রব্ব)</strong>।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের শুরুতেই আল্লাহকে পরিচয় করিয়ে দেওয়া হয়েছে: <strong>رَبِّ الْعَالَمِينَ (রব্বিল্-‘আলামীন)</strong>—অর্থাৎ সমস্ত ‘আলাম বা অস্তিত্ব-পরিসরের রব্ব। প্রচলিত অনুবাদে <strong>رَبّ (রব্ব)</strong>-কে সাধারণত ‘প্রভু’, ‘প্রতিপালক’ বা ‘মালিক’ বলা হয়। কিন্তু কুরআনে শব্দটির ব্যবহার শুধু একজন কর্তৃত্বশীল শাসকের ধারণায় সীমাবদ্ধ থাকে না। একই শব্দ মানুষ, জগত, নির্দিষ্ট কোনো বিষয় এবং আল্লাহর সম্পর্ক বোঝাতেও ব্যবহৃত হয়েছে। তাই ‘রব্ব’ শব্দটিকে বোঝার জন্য শব্দটির কুরআনিক ব্যবহার ও মূলধাতুই প্রথমে খতিয়ে দেখতে হয়।
</p>

<!-- ==================== TABLE 1: LINGUISTIC ROOTS BREAKDOWN ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">📊</span>
      সারণি ১: মূলশব্দ ও ব্যুৎপত্তিগত ভাষাতাত্ত্বিক বিশ্লেষণ (Root & Etymological Framework)
    </h3>
    <span class="text-xs text-muted-foreground font-mono">কুরআনিক শব্দমূল</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক শব্দরূপ</th>
          <th class="p-3.5 font-bold text-foreground">প্রাথমিক ব্যুৎপত্তিগত অর্থ</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক তাৎপর্য ও প্রায়োগিক গভীরতা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ر ب ب</td>
          <td class="p-3.5 font-bold">رَبّ (রব্ব)</td>
          <td class="p-3.5 text-muted-foreground">বিকাশ, বৃদ্ধি, কোনো কিছুকে ধাপে ধাপে পরিণতির দিকে নিয়ে যাওয়া</td>
          <td class="p-3.5 text-foreground/90">যিনি সমগ্র সৃষ্টিজগতকে রক্ষণাবেক্ষণ করেন, পরিচালনা করেন এবং পূর্ণতার স্তরে চালিত করেন।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">أ ل ه</td>
          <td class="p-3.5 font-bold">إِلَٰه / اللَّه</td>
          <td class="p-3.5 text-muted-foreground">চূড়ান্ত ভক্তি, নির্ভরতা, আশ্রয় এবং পরম আনুগত্যের লক্ষ্য</td>
          <td class="p-3.5 text-foreground/90">একমাত্র পরম সত্তা যাঁর প্রতি নফসের সার্বিক আত্মসমর্পণ ও ইবাদত নিবেদিত হয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ح م د</td>
          <td class="p-3.5 font-bold">الْحَمْد (আল-হামদ)</td>
          <td class="p-3.5 text-muted-foreground">কৃতিত্ব, সার্বিক গুণাবলি ও যোগ্যতার স্বতঃস্ফূর্ত বাস্তব স্বীকৃতি</td>
          <td class="p-3.5 text-foreground/90">শুধু প্রশংসাবাক্য নয়; বরং অস্তিত্বের প্রতিটি স্তরে আল্লাহর শ্রেষ্ঠত্বের সত্য উপলব্ধি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">أ ح د</td>
          <td class="p-3.5 font-bold">أَحَد (আহাদ)</td>
          <td class="p-3.5 text-muted-foreground">একক, স্বয়ংসম্পূর্ণ, যার কোনো অংশী, সমতুল্য বা সদৃশ নেই</td>
          <td class="p-3.5 text-foreground/90">সংখ্যাগত 'এক' (ওয়াহিদ)-এর ঊর্ধ্বে এমন এক সত্তা যা বিভাজনহীন ও অতুলনীয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ن ف س</td>
          <td class="p-3.5 font-bold">نَفْس (নফস)</td>
          <td class="p-3.5 text-muted-foreground">প্রাণশক্তি, ব্যক্তিসত্তা, আত্মচেতনা, নিজস্ব অন্তর্গত রূপ</td>
          <td class="p-3.5 text-foreground/90">মানুষের ভেতরের সচেতন চৈতন্য, যার মধ্যে রব্বকে স্মরণ ও অনুভব করার ক্ষেত্র রয়েছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ف ط ر</td>
          <td class="p-3.5 font-bold">فِطْرَة (ফিতরাত)</td>
          <td class="p-3.5 text-muted-foreground">উন্মোচন করা, সৃষ্টি করা, আদি স্বভাবজাত প্রকৃতি</td>
          <td class="p-3.5 text-foreground/90">আল্লাহর মূল নকশা, যার ওপর মানুষের চেতনা ও নৈতিক স্বভাব জন্মগতভাবে গঠিত।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ق ر ب</td>
          <td class="p-3.5 font-bold">قَرِيب / أَقْرَب</td>
          <td class="p-3.5 text-muted-foreground">নৈকট্য, অতি নিকটবর্তী থাকা, কোনো মধ্যস্থতাকারীর অনুপস্থিতি</td>
          <td class="p-3.5 text-foreground/90">আল্লাহ কোনো দূরবর্তী সত্তা নন; তিনি মানুষের অহং ও রক্তসঞ্চালন থেকেও নিকটে।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    ‘রব্ব’ শব্দের দিকে ফিরে দেখা: মূলধাতু র-ব-ব
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  <strong>رَبّ (রব্ব)</strong> শব্দটির মূল ধাতু <strong>ر ب ب (র-ব-ব)</strong>। এই মূলের সঙ্গে বৃদ্ধি, বিকাশ, পরিচালনা, কোনো কিছুকে তার অপূর্ণ অবস্থান থেকে ধাপে ধাপে পরিণত অবস্থায় নিয়ে যাওয়া এবং কর্তৃত্বপূর্ণ ব্যবস্থাপনার নিবিড় সম্পর্ক রয়েছে। কুরআনের বিভিন্ন ব্যবহারে শব্দটির অর্থ প্রসঙ্গভেদে প্রাঞ্জলভাবে প্রকাশিত হয়।
</p>

<!-- Ayah Card 1: Surah Al-Fatihah 1:2 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ফাতিহা (১:২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সমস্ত অস্তিত্বের রব্ব • رَبِّ الْعَالَمِينَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Al-ḥamdu lillāhi rabbi al-ʿālamīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “সমস্ত হামদ (যোগ্যতার সার্বিক স্বীকৃতি ও কৃতজ্ঞতা) আল্লাহর জন্য, যিনি সমগ্র ‘আলামসমূহের রব্ব।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>رَبِّ (রব্বি)</strong> শব্দটি <strong>رَبّ</strong>-এর সম্বন্ধবাচক রূপ। আর <strong>الْعَالَمِينَ (আল্-‘আলামীন)</strong> হলো বহুবচন, যা বিভিন্ন জগত, অস্তিত্বের বহুবিধ পরিসর, দৃশ্য ও অদৃশ্যের সমগ্র সৃষ্টিসমষ্টিকে নির্দেশ করে। অতএব আয়াতটি আল্লাহকে কোনো একটি নির্দিষ্ট গোত্র, সম্প্রদায় বা জগতের সীমাবদ্ধ সত্তা হিসেবে উপস্থাপন করে না; বরং সমস্ত ‘আলাম-এর সার্বিক বিকাশ ও ব্যবস্থাপনার সঙ্গে তাঁর রব্বত্বের অনন্ত সম্পর্ক স্থাপন করে।
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    আল্লাহ এবং ইলাহ: শব্দদ্বয়ের স্বতন্ত্র অর্থক্ষেত্র ও গভীর যোগসূত্র
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন আল্লাহ সম্পর্কে আরেকটি মৌলিক পরিভাষা ব্যবহার করে—<strong>إِلَٰه (ইলাহ)</strong>।
</p>

<!-- Ayah Card 2: Surah Ali 'Imran 3:2 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে ইমরান (৩:২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ইলাহত্ব ও চিরন্তন অস্তিত্ব • الْحَيُّ الْقَيُّومُ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Allāhu lā ilāha illā huwa al-ḥayyu al-qayyūm.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই; তিনি চিরঞ্জীব, সর্বধারক ও স্বয়ংস্থিত।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে কেন্দ্রীয় ঘোষণামূলক বাক্যকাঠামো হলো: <strong>لَا إِلَٰهَ إِلَّا هُوَ (লা ইলাহা ইল্লা হুয়া)</strong>—অর্থাৎ আল্লাহর বাইরে চূড়ান্ত আনুগত্য ও আরাধনার কোনো ইলাহ নেই। <strong>إِلَٰه (ইলাহ)</strong> শব্দটি এসেছে <strong>أ ل ه (আ-ল-হ)</strong> মূল থেকে। কুরআনিক ব্যবহারে এটি এমন সত্তাকে নির্দেশ করে যার প্রতি মানুষ চরম ভালোবাসা, নির্ভরতা, ভয় ও চূড়ান্ত আনুগত্য প্রকাশ করে।
</p>

<!-- ==================== TABLE 2: ILAH VS RABB ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚖️</span>
      সারণি ২: ‘ইলাহ’ (إِلَٰه) বনাম ‘রব্ব’ (رَبّ) — ধারণাগত ও কার্যসম্পর্কিত পার্থক্য
    </h3>
    <span class="text-xs text-muted-foreground font-mono">তুলনামূলক পর্যালোচনা</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">তুলনার ক্ষেত্র</th>
          <th class="p-3.5 font-bold text-foreground">‘ইলাহ’ (إِلَٰه)</th>
          <th class="p-3.5 font-bold text-foreground">‘রব্ব’ (رَبّ)</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক মিথস্ক্রিয়া</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">অর্থগত মূলভাব</td>
          <td class="p-3.5 text-foreground/90">যার জন্য নফস আত্মসমর্পণ করে, যাকে উপাস্য হিসেবে বরণ করা হয়।</td>
          <td class="p-3.5 text-foreground/90">যিনি সৃষ্টি করেন, পরিচর্যা করেন, অভাব পূরণ করেন ও পরিণতিতে পৌঁছান।</td>
          <td class="p-3.5 text-muted-foreground">তিনি আমাদের ‘রব্ব’ বলেই একমাত্র তিনিই আমাদের ‘ইলাহ’ হওয়ার যোগ্য।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">সম্পর্কের অভিমুখ</td>
          <td class="p-3.5 text-foreground/90">সৃষ্টির দিক থেকে আল্লাহর প্রতি নিবেদিত আনুগত্য ও দাসত্ব (Upward Submission)।</td>
          <td class="p-3.5 text-foreground/90">আল্লাহর পক্ষ থেকে সৃষ্টির দিকে প্রসারিত দয়া, লালন ও পরিচালনা (Downward Sustenance)।</td>
          <td class="p-3.5 text-muted-foreground">সৃষ্টি ও স্রষ্টার মধ্যে দ্বি-পাক্ষিক অস্তিত্বশীল বাস্তব সংযোগ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কেন্দ্রীয় কুরআনিক বাক্য</td>
          <td class="p-3.5 font-arabic text-base font-bold text-primary">لَا إِلَٰهَ إِلَّا اللَّهُ</td>
          <td class="p-3.5 font-arabic text-base font-bold text-primary">الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ</td>
          <td class="p-3.5 text-muted-foreground">সূরা ফাতিহার প্রথম ঘোষণাই রব্বত্ব দিয়ে শুরু হয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">মানুষের সচেতন অবস্থান</td>
          <td class="p-3.5 text-foreground/90">কর্তব্য পালন, আদেশ মান্যকরণ, একক আনুগত্যের নিষ্ঠা।</td>
          <td class="p-3.5 text-foreground/90">কৃতজ্ঞতা, নির্ভরতা, আত্মবিকাশের প্রার্থনা এবং পথনির্দেশ গ্রহণ।</td>
          <td class="p-3.5 text-muted-foreground">ইবাদতের উদ্দেশ্য হলো নিজের সৃষ্টিগত রব্বের সঙ্গে একাত্ম হওয়া।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সুতরাং ‘ইলাহ’ এবং ‘রব্ব’ একই শব্দের নিছক দুটি প্রতিশব্দ নয়। দুটির অর্থক্ষেত্র আলাদা, যদিও একই আল্লাহতে উভয়ের মেলবন্ধন ঘটেছে।
</p>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    আল্লাহকে জানার ক্ষেত্রে কুরআনের পদ্ধতি: নাম ও গুণের বিন্যাস
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন আল্লাহকে কোনো সীমাবদ্ধ মানবসদৃশ আকৃতি বা পৌরাণিক রূপকল্প হিসেবে সংজ্ঞায়িত করে না। বরং তাঁর পরিচয় প্রকাশ করে তাঁর সর্বোত্তম নাম (আল-আসমাউল হুসনা) ও কার্যকরী গুণাবলির মাধ্যমে।
</p>

<!-- Ayah Card 3: Surah Al-Hashr 59:24 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হাশর (৫৯:২৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কার্যকরী নামের সমাহার • الْأَسْمَاءُ الْحُسْنَىٰ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Huwa Allāhu al-khāliqu al-bāri'u al-muṣawwiru, lahu al-asmā'u al-ḥusnā; yusabbiḥu lahu mā fīs-samāwāti wal-arḍ; wa huwa al-ʿazīzu al-ḥakīm.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তিনিই আল্লাহ—পরিকল্পনাকারী ও সৃষ্টির সূচনাকারী (الخالق), অস্তিত্বদানকারী ও শূন্য থেকে রূপদাতা (البارئ), আকৃতি ও নকশা প্রদানকারী (المصور)। সর্বোত্তম নামসমূহ কেবল তাঁরই। আকাশমণ্ডলী ও পৃথিবীতে যা কিছু আছে সবই তাঁর তাসবীহ পাঠ করে। আর তিনি পরাক্রমশালী, প্রজ্ঞাময়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে অত্যন্ত সূক্ষ্ম একটি সৃষ্টিতাত্ত্বিক ক্রম পরিলক্ষিত হয়:
</p>

<ul class="list-none space-y-2 my-4 pl-2 font-sans text-sm sm:text-base">
  <li class="flex items-start gap-2.5">
    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold mt-0.5">১</span>
    <span><strong>الْخَالِقُ (আল-খালিক):</strong> কোনো কিছুর আদি রূপরেখা বা নিখুঁত পরিকল্পনা প্রণয়নকারী।</span>
  </li>
  <li class="flex items-start gap-2.5">
    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold mt-0.5">২</span>
    <span><strong>الْبَارِئُ (আল-বারি):</strong> সেই ধারণাকে বাস্তবে অস্তিত্ব প্রদানকারী এবং ত্রুটিমুক্ত উপাদান হিসেবে প্রকাশকারী।</span>
  </li>
  <li class="flex items-start gap-2.5">
    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold mt-0.5">৩</span>
    <span><strong>الْمُصَوِّرُ (আল-মুসাওয়ির):</strong> প্রতিটি সত্তাকে তার স্বকীয় রূপ, আকৃতি, বৈশিষ্ট্য ও স্বভাব-কাঠামো দানকারী।</span>
  </li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অর্থাৎ আল্লাহকে চেনার কুরআনিক পদ্ধতি হলো কোনো কাল্পনিক ভাবমূর্তি তৈরি না করে প্রকৃতির মাঝে ছড়িয়ে থাকা তাঁর কর্মপ্রবাহ, পরিচালনা এবং নামের পারস্পরিক মিথস্ক্রিয়া গভীরভাবে পাঠ করা।
</p>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    ‘আল-হামদু’ কি শুধু স্তুতিগান নাকি যোগ্যতার পূর্ণ স্বীকৃতি?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা ফাতিহার সূচনায় ঘোষণা করা হয়েছে: <strong>الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ</strong>। এখানে <strong>حَمْد (হামদ)</strong> শব্দটি এসেছে <strong>ح م د (হ-ম-দ)</strong> মূল থেকে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আরবি ভাষায় <strong>حَمْد</strong> কেবল কৃত্রিম তোষামোদ বা অন্ধ স্তুতিগান নয়। শব্দটির মূল অন্তর্নিহিত তাৎপর্য হলো—কোনো সত্তার বাস্তব গুণ, অনন্য সক্ষমতা এবং পূর্ণতার স্বতঃস্ফূর্ত যৌক্তিক স্বীকৃতি। আয়াতটিকে কেবল “আল্লাহর প্রশংসা করো” জাতীয় আনুষ্ঠানিক পাঠে সীমাবদ্ধ রাখলে তার বিশাল বৈজ্ঞানিক ও তাত্ত্বিক পরিধি হারিয়ে যায়।
</p>

<div class="my-6 p-5 rounded-2xl bg-muted/30 border border-border">
  <h4 class="font-sans font-bold text-foreground text-sm sm:text-base mb-2">💡 কুরআনিক কাঠামোগত সম্পর্ক:</h4>
  <p class="text-sm sm:text-base text-foreground/85 leading-relaxed">
    আয়াতে প্রথমে বলা হয়েছে <strong>الْحَمْدُ لِلَّهِ</strong> (হামদের একমাত্র প্রকৃত অধিকারী আল্লাহ), আর ঠিক তার সাথেই জুড়ে দেওয়া হয়েছে <strong>رَبِّ الْعَالَمِينَ</strong> (কারণ তিনি সমগ্র ‘আলামের রব্ব)। অর্থাৎ আল্লাহর প্রশংসা কোনো চাপিয়ে দেওয়া বিধান নয়; বরং যিনি সমগ্র মহাবিশ্বকে নিরন্তর বিকাশ ও লালন দিয়ে টিকিয়ে রেখেছেন, তাঁর সেই রব্বত্ব প্রত্যক্ষ করাই হলো প্রকৃত ‘হামদ’।
  </p>
</div>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    আল্লাহর একত্ব: সংখ্যাগত ‘ওয়াহিদ’ নয়, বরং অতুলনীয় ‘আহাদ’
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা ইখলাসের প্রথম আয়াত: <strong>قُلْ هُوَ اللَّهُ أَحَدٌ (কুল হুয়াল্লাহু আহাদ)</strong>। এখানে ব্যবহৃত শব্দটি হলো <strong>أَحَد (আহাদ)</strong>।
</p>

<!-- Ayah Card 4: Surah Al-Ikhlas 112:1-4 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ইখলাস (১১২:১-৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাওহীদের চূড়ান্ত ভিত্তি • قُلْ هُوَ اللَّهُ أَحَدٌ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground space-y-1">
    <div><strong>উচ্চারণ:</strong> <em>Qul huwa Allāhu aḥad. Allāhu aṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahu kufuwan aḥad.</em></div>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “বলো, তিনিই আল্লাহ—একক ও অদ্বিতীয় (আহাদ)। আল্লাহ অভাবহীন ও সর্বনির্ভর (আস-সামাদ)। তিনি জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি। আর তাঁর সমকক্ষ বা সমতুল্য কেউই নেই।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে ‘আহাদ’ শব্দের ব্যবহার কেবল গাণিতিক সংখ্যা ‘১’ (ওয়াহিদ) বোঝায় না। কারণ ১-এর সাথে আরও ১ যোগ করলে ২ হয়, ১-কে ভাগ করা যায়। কিন্তু <strong>أَحَد (আহাদ)</strong> এমন এক অনন্য একত্ব, যা কোনো অংশ বা বিভাজনে খণ্ডিত হয় না এবং যার কোনো দ্বিতীয় বা সমকক্ষ কল্পনা করা যায় না। এর চূড়ান্ত প্রমাণ একই সূরার শেষ আয়াতাংশ: <strong>وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ</strong>—এখানে ‘আহাদ’ শব্দের অর্থ ‘কেউ’ বা ‘কোনো সমতুল্য অস্তিত্ব’। ফলে সূরা ইখলাস আল্লাহর একত্বকে কোনো সংখ্যাতাত্ত্বিক সীমানায় নয়, বরং পরম অনন্যতায় প্রতিষ্ঠা করে।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    প্রথম এবং শেষ, প্রকাশিত এবং গুপ্ত: অস্তিত্বের সর্বব্যাপী বাস্তবতা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আল-হাদীদ ৫৭:৩-এ আল্লাহ তাঁর অস্তিত্বের এক পরম দার্শনিক ও বাস্তব সত্য উন্মোচন করেছেন:
</p>

<!-- Ayah Card 5: Surah Al-Hadid 57:3 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হাদীদ (৫৭:৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সর্বব্যাপী অস্তিত্ব • هُوَ الْأَوَّلُ وَالْآخِرُ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Huwa al-awwalu wal-ākhiru waẓ-ẓāhiru wal-bāṭinu; wa huwa bikulli shay'in ʿalīm.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তিনিই আদি, তিনিই অন্ত, তিনিই প্রকাশিত এবং তিনিই গুপ্ত; আর তিনি প্রতিটি বিষয়ে সম্যক জ্ঞাত।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে চারটি অসাধারণ শব্দ পাশাপাশি এসেছে:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6 font-sans">
  <div class="p-4 rounded-xl bg-card border border-border shadow-2xs text-center space-y-1">
    <span class="font-arabic text-xl font-bold text-primary">الْأَوَّلُ</span>
    <div class="font-bold text-sm text-foreground">আল-আউয়াল</div>
    <div class="text-xs text-muted-foreground">যার কোনো শুরু নেই; সবকিছুর পূর্ববর্তী আদি উৎস।</div>
  </div>
  <div class="p-4 rounded-xl bg-card border border-border shadow-2xs text-center space-y-1">
    <span class="font-arabic text-xl font-bold text-primary">الْآخِرُ</span>
    <div class="font-bold text-sm text-foreground">আল-আখির</div>
    <div class="text-xs text-muted-foreground">যার কোনো সমাপ্তি নেই; সবকিছু লয় হওয়ার পরও যিনি অবশিষ্ট থাকেন।</div>
  </div>
  <div class="p-4 rounded-xl bg-card border border-border shadow-2xs text-center space-y-1">
    <span class="font-arabic text-xl font-bold text-primary">الظَّاهِرُ</span>
    <div class="font-bold text-sm text-foreground">আয-যাহির</div>
    <div class="text-xs text-muted-foreground">সৃষ্টির প্রতিটি আয়নায় যাঁর নিদর্শন সুস্পষ্ট ও প্রকাশিত।</div>
  </div>
  <div class="p-4 rounded-xl bg-card border border-border shadow-2xs text-center space-y-1">
    <span class="font-arabic text-xl font-bold text-primary">الْبَاطِنُ</span>
    <div class="font-bold text-sm text-foreground">আল-বাতিন</div>
    <div class="text-xs text-muted-foreground">বাহ্যিক চর্মচক্ষু ও ইন্দ্রিয়ের অগম্য, সূক্ষ্ম ও অন্তর্নিহিত।</div>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের বর্ণনায় আল্লাহকে শুধু ‘বহু দূরের অদৃশ্য কেউ’ বলে ছুড়ে ফেলা যায় না, আবার কোনো বস্তুগত রূপ দিয়ে সীমাবদ্ধও করা যায় না। তিনি যেমন দৃশ্যমান সৃষ্টির নিয়মে স্পষ্ট (যাহির), তেমনি সত্তাগতভাবে তিনি চর্মচক্ষুর অতীত (বাতিন)।
</p>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    ‘রব্ব’ এবং মানুষের নফস: অন্তর্গত চেতনার সংযোগ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে মানুষের <strong>نَفْس (নফস)</strong>-এর কথা এসেছে অসংখ্যবার। নফস হলো মানুষের ব্যক্তিসত্তা, আত্মচেতনা ও নিজস্ব অনুভব। সূরা আল-আ‘রাফে আল্লাহ এক গভীর নির্দেশ দিচ্ছেন:
</p>

<!-- Ayah Card 6: Surah Al-A'raf 7:205 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:২০৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নফসের মধ্যে স্মরণ • وَاذْكُر رَّبَّكَ فِي نَفْسِكَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَاذْكُر رَّبَّكَ فِي نَفْسِكَ تَضَرُّعًا وَخِيفَةً وَدُونَ الْجَهْرِ مِنَ الْقَوْلِ بِالْغُدُوِّ وَالْآصَالِ وَلَا تَكُن مِّنَ الْغَافِلِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wadhkur rabbaka fī nafsika taḍarruʿan wa khīfatan wa dūna al-jahri mina al-qawli bil-ghuduwwi wal-āṣāli wa lā takun mina al-ghāfilīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর তোমার রব্বকে তোমার নফসের মধ্যে স্মরণ করো বিনয় ও ভয়-সচেতনতার সাথে, উচ্চবাচ্যের বাইরে—সকালে ও সন্ধ্যায়; এবং উদাসীন-গাফিলদের অন্তর্ভুক্ত হয়ো না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে দুটি শব্দ সরাসরি মুখোমুখি এসেছে: <strong>رَبَّكَ (তোমার রব্ব)</strong> এবং <strong>فِي نَفْسِكَ (তোমার নফসের অভ্যন্তরে)</strong>। কুরআনিক কাঠামো সাক্ষ্য দিচ্ছে—রব্বকে ডাকার বা অনুভব করার সম্পর্কটি কেবল বাইরের আনুষ্ঠানিক উচ্চারণের বিষয় নয়, বরং তা মানুষের নিজস্ব চেতনা ও অন্তর্গত আমিত্বের ভেতর এক অতন্দ্র জাগ্রত উপস্থিতি।
</p>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    আল্লাহর নৈকট্য: ‘ফা-ইন্নী কারীব’ ও ঘাড়ের শিরার চেয়েও নিকটে
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আল্লাহ কি কোথাও দূরে আকাশে সিংহাসনে বসে আছেন, যেখান থেকে ডাকতে হলে মধ্যস্থতাকারী দরকার? কুরআনের উত্তর অবিশ্বাস্য রকম সুস্পষ্ট:
</p>

<!-- Ayah Card 7: Surah Al-Baqarah 2:186 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:১৮৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নিশ্চয়ই আমি নিকটবর্তী • فَإِنِّي قَرِيبٌ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa idhā sa'alaka ʿibādī ʿannī fa-innī qarīb, ujību daʿwata ad-dāʿi idhā daʿān, falyastajībū lī walyu'minū bī laʿallahum yarshudūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর আমার বান্দারা যখন আমার সম্পর্কে তোমাকে জিজ্ঞাসা করে, তখন বলো: নিশ্চয়ই আমি নিকটবর্তী (কারীব)। আহ্বানকারী যখনই আমাকে ডাকে, আমি তার ডাকে সাড়া দিই। অতএব তারাও যেন আমার বিধানে সাড়া দেয় এবং আমার প্রতি ঈমান রাখে, যাতে তারা সঠিক বোধে পৌঁছাতে পারে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই নৈকট্যের গভীরতা কতটুকু? সূরা কাফে আল্লাহ তা আরও স্পষ্ট করে দিয়েছেন:
</p>

<!-- Ayah Card 8: Surah Qaf 50:16 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ক্বাফ (৫০:১৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ঘাড়ের শিরা থেকেও নিকটে • حَبْلِ الْوَرِيدِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa laqad khalaqnā al-insāna wa naʿlamu mā tuwaswisu bihi nafsuh; wa naḥnu aqrabu ilayhi min ḥabli al-warīd.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই আমরা মানুষকে সৃষ্টি করেছি এবং তার নফস যা অবচেতনভাবে কুমন্ত্রণা দেয় তাও আমরা জানি; আর আমরা তার ঘাড়ের শিরার (হৃদস্পন্দনের প্রধান প্রাণনালীর) চেয়েও তার অধিক নিকটবর্তী।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>নফস</strong> এবং <strong>আল্লাহর সান্নিধ্যের</strong> এক অভাবনীয় সংযোগ তৈরি হয়েছে। মানুষ নিজের ভেতরের যে গোপন সংকল্প বা ভয়ের কথা অন্য কাউকে বলতে পারে না, যা কেবল তার নফসের নীরব ভাবনা—আল্লাহ সেই স্তরের চিন্তার চেয়েও মানুষের নিকটতর।
</p>

<!-- ==================== SECTION 9 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    রব্ব, সৃষ্টি ও ‘ফিতরাত’: মানুষের সৃষ্টিগত প্রকৃতির মৌলিক নকশা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে রব্বত্বের ধারণা সর্বদা ‘সৃষ্টি’ (খালাকা)-র সাথে একসূত্রে গাঁথা। সূরা বাকারায় মানুষের প্রতি প্রথম আহ্বানে বলা হয়েছে:
</p>

<!-- Ayah Card 9: Surah Al-Baqarah 2:21 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:২১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">রব্ব ও সৃষ্টি • اعْبُدُوا رَبَّكُمُ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَيُّهَا النَّاسُ اعْبُدُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ وَالَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā ayyuhā an-nāsu uʿbudū rabbakumu alladhī khalaqakum walladhīna min qablikum laʿallakum tattaqūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে মানবজাতি! তোমরা তোমাদের সেই রব্বের ইবাদত ও আনুগত্য করো, যিনি তোমাদের এবং তোমাদের পূর্ববর্তীদের সৃষ্টি করেছেন, যাতে তোমরা তাকওয়া অর্জন করতে পারো।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই সৃষ্টির উদ্দেশ্য কেবল জৈবিক শরীর নির্মাণ নয়; বরং মানুষের মধ্যে এমন এক আদি স্বভাবজাত নৈতিক কম্পাস প্রোথিত করা হয়েছে যাকে কুরআন <strong>فِطْرَة (ফিতরাত)</strong> নামে অভিহিত করেছে।
</p>

<!-- Ayah Card 10: Surah Ar-Rum 30:30 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আর-রূম (৩০:৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ফিতরাতের ওপর সৃষ্টি • فِطْرَتَ اللَّهِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا ۚ فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا ۚ لَا تَبْدِيلَ لِخَلْقِ اللَّهِ ۚ ذَٰلِكَ الدِّينُ الْقَيِّمُ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَعْلَمُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Fa-aqim wajhaka lid-dīni ḥanīfā; fiṭrata Allāhi allatī faṭara an-nāsa ʿalayhā; lā tabdīla li-khalqi Allāh; dhālika ad-dīnu al-qayyimu wa lākinna akthara an-nāsi lā yaʿlamūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “অতএব একনিষ্ঠভাবে তোমার দিক দ্বীনের দিকে প্রতিষ্ঠিত করো। আল্লাহর সেই ফিতরাত—যার ওপর তিনি মানুষকে সৃষ্টিগতভাবে গঠন করেছেন। আল্লাহর মৌলিক সৃষ্টিতে কোনো পরিবর্তন নেই। এটাই প্রতিষ্ঠিত ও সুদৃঢ় দ্বীন, কিন্তু অধিকাংশ মানুষ তা উপলব্ধি করে না।”
  </blockquote>
</div>

<!-- ==================== TABLE 3: CONSCIOUSNESS & INNER FACULTIES ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🧠</span>
      সারণি ৩: কুরআনিক পরিভাষা বনাম আধুনিক চেতনা তত্ত্ব: মানুষের অন্তর্গত সত্তার স্তরসমূহ
    </h3>
    <span class="text-xs text-muted-foreground font-mono">চেতনার স্তরবিন্যাস</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">কুরআনিক পরিভাষা</th>
          <th class="p-3.5 font-bold text-foreground">মূলধাতু</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক কার্যকারিতা ও অবস্থান</th>
          <th class="p-3.5 font-bold text-foreground">আধুনিক দর্শনের সঙ্গে তুলনা ও পার্থক্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-primary">نَفْس (নফস)</td>
          <td class="p-3.5 font-arabic">ن ف س</td>
          <td class="p-3.5 text-foreground/90">আমিত্ব, ইচ্ছাশক্তি ও কর্মের দায়িত্বশীল অন্তর্গত সত্তা।</td>
          <td class="p-3.5 text-muted-foreground">Psychology-র 'Self' বা 'Ego'-এর সাথে সাদৃশ্যপূর্ণ, তবে নফস বহুস্তরীয় রূপান্তরের যোগ্য।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-primary">قَلْب (ক্বলব)</td>
          <td class="p-3.5 font-arabic">ق ل ب</td>
          <td class="p-3.5 text-foreground/90">পরিবর্তনশীল বোধ, ফিকহ (গভীর অনুধাবন) ও বিশ্বাসের কেন্দ্রস্থল।</td>
          <td class="p-3.5 text-muted-foreground">কেবল মাংসপিণ্ড নয়, বরং এটি আত্মিক চৈতন্য ও বিচারবুদ্ধির সংবেদী ক্ষেত্র (Intuitive Intellect)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-primary">عَقْل (আকল)</td>
          <td class="p-3.5 font-arabic">ع ق ل</td>
          <td class="p-3.5 text-foreground/90">বন্ধন তৈরি করা, যুক্তি ও তথ্যের মধ্যে মেলবন্ধন ঘটিয়ে সিদ্ধান্তে পৌঁছানো।</td>
          <td class="p-3.5 text-muted-foreground">মস্তিষ্কের যৌক্তিক বিশ্লেষণ ক্ষমতা (Rational faculty); কুরআনে এটি বিশেষ্য নয়, সর্বদা ক্রিয়াশীল আচরণ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-primary">فُؤَاد (ফু'আদ)</td>
          <td class="p-3.5 font-arabic">ف أ د</td>
          <td class="p-3.5 text-foreground/90">তীব্র অনুভূতি, সংবেদনশীল উপলব্ধি ও নৈতিক দায়িত্বের ধারক।</td>
          <td class="p-3.5 text-muted-foreground">গভীরতম আবেগ ও প্রত্যক্ষণ (Affective perception); জবাবদিহিতার কাঠগড়ায় দাঁড়াবে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-primary">رُوح (রূহ)</td>
          <td class="p-3.5 font-arabic">ر و ح</td>
          <td class="p-3.5 text-foreground/90">আল্লাহর আদেশজাত ঐশী প্রাণস্পন্দন ও সংযোগ (মিনের আমরি রব্বী)।</td>
          <td class="p-3.5 text-muted-foreground">জৈবিক চেতনার ঊর্ধ্বে এমন এক শক্তি যা মানুষকে পশু স্তর থেকে মুক্ত করে আধ্যাত্মিক উচ্চতায় নেয়।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আল-আ‘রাফ ৭:১৭৯-এ এই অন্তর্গত সক্ষমতার অপব্যবহারের পরিণতি কঠোর ভাষায় বর্ণিত হয়েছে:
</p>

<!-- Ayah Card 11: Surah Al-A'raf 7:179 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:১৭৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">উপলব্ধিহীনতার পরিণতি • لَهُمْ قُلُوبٌ لَّا يَفْقَهُونَ بِهَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَقَدْ ذَرَأْنَا لِجَهَنَّمَ كَثِيرًا مِّنَ الْجِنِّ وَالْإِنسِ ۖ لَهُمْ قُلُوبٌ لَّا يَفْقَهُونَ بِهَا وَلَهُمْ أَعْيُنٌ لَّا يُبْصِرُونَ بِهَا وَلَهُمْ آذَانٌ لَّا يَسْمَعُونَ بِهَا ۚ أُولَٰئِكَ كَالْأَنْعَامِ بَلْ هُمْ أَضَلُّ ۚ أُولَٰئِكَ هُمُ الْغَافِلُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa laqad dhara'nā li-jahannama kathīram mina al-jinni wal-insi lahum qulūbun lā yafqahūna bihā wa lahum aʿyunun lā yubṣirūna bihā wa lahum ādhānun lā yasmaʿūna bihā; ulā'ika kal-anʿāmi bal hum aḍall; ulā'ika humu al-ghāfilūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই আমরা জাহান্নামের জন্য বহু জিন ও মানুষ সৃষ্টি করেছি। তাদের হৃদয় (ক্বলব) রয়েছে অথচ তা দিয়ে তারা গভীরভাবে উপলব্ধি করে না; তাদের চোখ রয়েছে অথচ তা দিয়ে তারা প্রত্যক্ষ করে না; এবং তাদের কান রয়েছে অথচ তা দিয়ে তারা শোনে না। তারা চতুষ্পদ জন্তুর মতো, বরং তার চেয়েও বেশি বিভ্রান্ত। আর তারাই প্রকৃত উদাসীন (গাফিল)।”
  </blockquote>
</div>

<!-- ==================== SECTION 10 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১০</span>
    জ্ঞান, আকল ও শিক্ষার ধারাবাহিকতা: ‘ইকরা বিসমি রব্বিক’
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের প্রথম অবতীর্ণ বাণী এক অসাধারণ কার্যকারণ কাঠামোর জন্ম দিয়েছে। সূরা আল-আলাকের সূচনাই হয়েছে ‘রব্ব’-এর সাথে পাঠ ও জ্ঞানের সংযোগ ঘটিয়ে:
</p>

<!-- Ayah Card 12: Surah Al-'Alaq 96:1-5 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-‘আলাক (৯৬:১-৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">জ্ঞান ও রব্বের সংযোগ • اقْرَأْ بِاسْمِ رَبِّكَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ ۝ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ۝ الَّذِي عَلَّمَ بِالْقَلَمِ ۝ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Iqra' bismi rabbika alladhī khalaq. Khalaqa al-insāna min ʿalaq. Iqra' wa rabbuka al-akram. Alladhī ʿallama bil-qalam. ʿAllama al-insāna mā lam yaʿlam.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “পাঠ করো তোমার সেই রব্বের নামে, যিনি সৃষ্টি করেছেন। যিনি মানুষকে সৃষ্টি করেছেন ঝুলন্ত রক্তপিণ্ড (‘আলাক) থেকে। পাঠ করো, আর তোমার রব্ব পরম সম্মানিত ও মহিমান্বিত; যিনি কলমের সাহায্যে জ্ঞান শিক্ষা দিয়েছেন—মানুষকে শিখিয়েছেন যা সে জানত না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে যে বৈপ্লবিক কার্যকারণ ধারাটি কুরআন নির্মাণ করেছে তা লক্ষ্য করুন:
</p>

<div class="p-4 rounded-xl bg-muted/40 border border-border font-mono text-center text-xs sm:text-sm font-bold text-primary my-4">
  রব্ব (رَبّ) ➔ সৃষ্টি (خَلَقَ) ➔ মানুষ (الْإِنسَان) ➔ শিক্ষা/কলম (عَلَّمَ) ➔ প্রজ্ঞা ও জ্ঞান (عِلْم)
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অর্থাৎ মানুষের মূর্খতা থেকে আলোর দিকে যাত্রা, অজ্ঞানতা থেকে বৈজ্ঞানিক ও আধ্যাত্মিক জ্ঞানে উত্তরণ—এ সবই আল্লাহর রব্বত্বমূলক পরিচর্যার অংশ।
</p>

<!-- ==================== SECTION 11 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১১</span>
    মানুষের দায় ও তার সীমানা: ‘উস‘’ এবং কর্মফল
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  স্রষ্টা কি মানুষের ওপর এমন বোঝা চাপিয়ে দেন যা সে বহন করতে পারে না? সূরা আল-বাকারার সমাপ্তিতে কুরআন এক অভূতপূর্ব মানসিক প্রশান্তি ও বাস্তবতার সূত্র ঘোষণা করে:
</p>

<!-- Ayah Card 13: Surah Al-Baqarah 2:286 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:২৮৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সামর্থ্যের সীমানা • لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Lā yukallifu Allāhu nafsan illā wusʿahā, lahā mā kasabat wa ʿalayhā maktasabat.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আল্লাহ কোনো নফসকে তার সামর্থ্য ও ধারণক্ষমতার (وُسْع) বাইরে কোনো দায়িত্ব অর্পণ করেন না। সে যা ভালো অর্জন করেছে তা তার নিজের অনুকূলে, আর যা মন্দ উপার্জন করেছে তা তার নিজের প্রতিকূলে বর্তাবে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  <strong>وُسْع (উস‘)</strong> শব্দটি এসেছে <strong>و س ع (ওয়াও-সীন-‘আয়ন)</strong> মূল থেকে, যার অর্থ বিস্তৃতি ও ধারণক্ষমতা। আয়াতটি প্রমাণ করে—মানুষের অস্তিত্বে রব্বের দেওয়া যে পরিমাপ রয়েছে, তার বাইরে কোনো অন্যায় জবাবদিহিতা নেই। মানুষ যা কিছু করে তার ভালো-মন্দ সবই তার নফসের অর্জিত বাস্তব প্রতিফলন।
</p>

<!-- ==================== SECTION 12 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১২</span>
    “আল্লাহ আমাদের ভেতরে আছেন” — এই সরলীকরণের বিপরীতে কুরআনের ভাষা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আধুনিক অনেকেই অদ্বৈতবাদী বা প্যান্থেইস্ট দর্শনে প্রভাবিত হয়ে দাবি করেন: “আল্লাহ আমাদের ভেতরে আছেন।” কিন্তু কুরআনের ভাষা এর চেয়ে অনেক বেশি প্রজ্ঞাময়, সুনির্দিষ্ট ও ত্রুটিমুক্ত।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন সৃষ্টিকর্তা ও সৃষ্টির সত্তাগত পার্থক্যকে গুলিয়ে ফেলে না। কুরআন একাধারে বলে:
</p>

<ul class="list-disc list-inside space-y-2 my-4 pl-2 font-sans text-sm sm:text-base text-foreground/90">
  <li><strong>فَإِنِّي قَرِيبٌ</strong> — “নিশ্চয়ই আমি নিকটবর্তী।” (সান্নিধ্য ও আহ্বানে সাড়া দেওয়ার ক্ষেত্রে)</li>
  <li><strong>وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ</strong> — “তার নফস যা কুমন্ত্রণা দেয় তাও আমি জানি।” (সর্বব্যাপী জ্ঞানের ক্ষেত্রে)</li>
  <li><strong>وَاذْكُر رَّبَّكَ فِي نَفْسِكَ</strong> — “তোমার রব্বকে তোমার নফসের ভেতর স্মরণ করো।” (আত্মোপলব্ধি ও ভালোবাসার ক্ষেত্রে)</li>
  <li><strong>وَأَنَّ إِلَىٰ رَبِّكَ الْمُنتَهَىٰ</strong> — “এবং নিশ্চয়ই তোমার রব্বের দিকেই সবকিছুর চূড়ান্ত পরিণতি ও প্রত্যাবর্তন।” (সূরা আন-নাজম ৫৩:৪২)</li>
</ul>

<!-- Ayah Card 14: Surah An-Najm 53:42 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নাজম (৫৩:৪২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">চূড়ান্ত গন্তব্য • إِلَىٰ رَبِّكَ الْمُنتَهَىٰ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَأَنَّ إِلَىٰ رَبِّكَ الْمُنتَهَىٰ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa anna ilā rabbika al-muntahā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “এবং নিশ্চয়ই তোমার রব্বের দিকেই রয়েছে চূড়ান্ত সমাপ্তি ও পরম গন্তব্য।”
  </blockquote>
</div>

<!-- ==================== SECTION 13 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৩</span>
    আত্ম-অন্বেষণই কি রব্বের অন্বেষণ?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আয-যারিয়াত ৫১:২১-এ আল্লাহ এক গভীর চাবুক হেনেছেন মানব বিবেকের ওপর:
</p>

<!-- Ayah Card 15: Surah Adh-Dhariyat 51:21 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আয-যারিয়াত (৫১:২১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নিজেদের মধ্যেও কি দেখবে না? • وَفِي أَنفُسِكُمْ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa fī anfusikum, afalā tubṣirūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “এবং তোমাদের নিজেদের (নফসসমূহের) মধ্যেও রয়েছে অপার নিদর্শন; তবুও কি তোমরা চোখ মেলে দেখবে না?”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের এই একটি বাক্য পুরো দর্শনকে বদলে দেয়: <strong>وَفِي أَنفُسِكُمْ (এবং তোমাদের নিজেদের মধ্যেও)</strong>। অতএব আল্লাহর রব্বত্বকে খোঁজার যাত্রা কেবল দূর গ্যালাক্সিতে টেলিস্কোপ তাক করার বিষয় নয়। নিজের অহং, নিজের চেতনা, রক্তপ্রবাহ, চিন্তা ও নিঃশ্বাসের সূক্ষ্মতম স্পন্দনেই বিরাজ করছে তাঁর সৃষ্টির বিস্ময়। যে মানুষ নিজেকে গভীরভাবে চেনে, সে তার সীমাবদ্ধতা চেনে; আর যে নিজের সীমাবদ্ধতা চেনে, সে তার চিরঞ্জীব <strong>রব্ব</strong>-এর সার্বভৌমত্ব চিনে ফেলে।
</p>

<!-- Checklists & Self-Reflection Card -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-card border-2 border-border shadow-xs space-y-4">
  <h3 class="font-sans font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
    <span class="text-primary">✨</span>
    আত্ম-পর্যালোচনার ৩টি কুরআনিক মাপকাঠি:
  </h3>
  <div class="space-y-3 font-sans text-xs sm:text-sm text-foreground/90">
    <div class="p-3.5 rounded-xl bg-muted/30 border border-border/80 flex items-start gap-3">
      <span class="text-primary font-bold">১.</span>
      <div><strong>আনুষ্ঠানিকতা বনাম চৈতন্য:</strong> আমি কি শুধু সুরে আরবি পড়ে তৃপ্ত হচ্ছি, নাকি আমার রব্ব আমার নফসের ভেতরে কী বার্তা দিলেন তা অনুধাবন করছি?</div>
    </div>
    <div class="p-3.5 rounded-xl bg-muted/30 border border-border/80 flex items-start gap-3">
      <span class="text-primary font-bold">২.</span>
      <div><strong>দূরত্ব বনাম সান্নিধ্য:</strong> আমি কি আল্লাহকে আকাশের দূরের কোনো সিংহাসনে ভাবি, নাকি ঘাড়ের শিরার চেয়েও নিকটে থাকা এক জীবন্ত সত্তা হিসেবে তাঁর উপস্থিতি অনুভব করি?</div>
    </div>
    <div class="p-3.5 rounded-xl bg-muted/30 border border-border/80 flex items-start gap-3">
      <span class="text-primary font-bold">৩.</span>
      <div><strong>সৃষ্টি বনাম বিকাশ:</strong> আমি কি কেবল সৃষ্টির দিকে তাকিয়ে ক্ষান্ত হই, নাকি সৃষ্টির প্রতিটি পদক্ষেপে যিনি আমাকে লালন ও পূর্ণতা দান করছেন সেই ‘রব্ব’-এর প্রতি অনুগত হই?</div>
    </div>
  </div>
</div>

<!-- ==================== CONCLUSION CLIMAX CARD ==================== -->
<div class="my-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-background border-2 border-primary/30 shadow-md space-y-4">
  <h3 class="font-sans font-bold text-lg sm:text-xl text-primary flex items-center gap-2">
    <span>🧭</span>
    উপসংহার: প্রশ্নটি কোথায় গিয়ে শেষ হয়?
  </h3>
  <p class="text-base sm:text-lg leading-relaxed text-foreground/95">
    “আল্লাহ কে?” এই প্রশ্নের উত্তর কুরআন একটি বাক্যে শেষ করেনি। কুরআনে তিনি <strong>اللَّهُ</strong>—পরম সত্তা; তিনি <strong>رَبُّ الْعَالَمِينَ</strong>—সমগ্র অস্তিত্বের পরিচালক ও পরিপালক; তিনি <strong>الْحَيُّ الْقَيُّومُ</strong>—চিরঞ্জীব ও সর্বধারক; তিনি <strong>الْأَوَّلُ وَالْآخِرُ</strong>—আদি ও অন্ত; তিনি <strong>الظَّاهِرُ وَالْبَاطِنُ</strong>—প্রকাশিত ও গুপ্ত।
  </p>
  <p class="text-base sm:text-lg leading-relaxed text-foreground/95">
    আর মানুষ? মানুষ হলো সেই সৃষ্টি যার নফস, ক্বলব ও ফু'আদ দিয়ে রব্বের নির্দশন পাঠ করার কথা ছিল। তাই আল্লাহকে খোঁজা এবং নিজেকে আবিষ্কার করা কোনো ভিন্ন পথ নয়। কুরআন আমাদের ডেকে বলে: নিজের নফসের দিকে তাকাও, মহাবিশ্বের নিয়মের দিকে তাকাও, আর মাথা নত করো সেই পরম করুণাময় রব্বের সামনে—যিনি সবকিছুর সূচনাকারী এবং যাঁর দিকেই আমাদের মহা প্রত্যাবর্তন।
  </p>
</div>

<!-- Author Signature Badge -->
<div class="my-10 p-6 rounded-2xl bg-muted/40 border border-border flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left shadow-2xs">
  <div class="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center font-bold text-primary text-xl shrink-0 overflow-hidden">
    <span>আলম</span>
  </div>
  <div class="space-y-1.5 font-sans">
    <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
      <span class="text-base font-bold text-foreground">আলম এম. (Alam M)</span>
      <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">গবেষক ও লেখক</span>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।
    </p>
    <div class="text-xs text-muted-foreground/80 pt-1 font-mono">
      নিবন্ধ বিভাগ: কুরআনিক ও গবেষণা • ঢাকা, বাংলাদেশ
    </div>
  </div>
</div>

</div>`;

async function main() {
  console.log("Starting publishing process for:", TITLE_BN);

  // Author & Category objects
  const authorObj = {
    id: AUTHOR_ID,
    name_bn: "আলম এম.",
    name_en: "Alam M",
    bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  };

  const primaryCategoryObj = {
    id: CATEGORY_QURANIC_ID,
    name_bn: "কুরআনিক",
    name_en: "Quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "In-depth thematic and textual reflections drawn directly from the Quran.",
    sort_order: 2,
    is_restricted: false,
    show_in_menu: true
  };

  const researchCategoryObj = {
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
    tags: TAGS,
    author: authorObj,
    category: primaryCategoryObj,
    categories: [primaryCategoryObj, researchCategoryObj]
  };

  const newArticleData = {
    ...newArticleMeta,
    content_bn: CONTENT_BN,
    content_en: null
  };

  // Helper function to insert or replace at beginning of array
  function insertOrReplaceAtTop(filePath, slug, dataObj, arrayHeader) {
    let content = fs.readFileSync(filePath, 'utf8');
    const formatted = JSON.stringify(dataObj, null, 2);

    // If already exists, replace it
    const slugPattern = new RegExp(`"slug":\\s*"${slug}"`);
    if (slugPattern.test(content)) {
      console.log(`Article with slug "${slug}" already exists in ${path.basename(filePath)}, replacing...`);
      const slugIndex = content.indexOf(`"slug": "${slug}"`);
      const startBrace = content.lastIndexOf('{', slugIndex);
      let depth = 0;
      let endBrace = -1;
      for (let i = startBrace; i < content.length; i++) {
        if (content[i] === '{') depth++;
        else if (content[i] === '}') {
          depth--;
          if (depth === 0) {
            endBrace = i;
            break;
          }
        }
      }
      if (endBrace !== -1) {
        content = content.slice(0, startBrace) + formatted + content.slice(endBrace + 1);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Successfully replaced in ${path.basename(filePath)}`);
        return;
      }
    }

    // Insert at beginning of array
    if (content.includes(arrayHeader)) {
      content = content.replace(arrayHeader, `${arrayHeader}\n${formatted},`);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Inserted at top of ${path.basename(filePath)}`);
    } else {
      console.error(`Could not find header "${arrayHeader}" in ${filePath}`);
    }
  }

  // 1. Update src/lib/staticArticlesMeta.ts
  console.log("1. Updating src/lib/staticArticlesMeta.ts...");
  insertOrReplaceAtTop(
    path.resolve('src/lib/staticArticlesMeta.ts'),
    SLUG,
    newArticleMeta,
    'export const STATIC_ARTICLES_META: StaticArticleMeta[] = ['
  );

  // 2. Update src/lib/staticArticlesData.ts
  console.log("2. Updating src/lib/staticArticlesData.ts...");
  insertOrReplaceAtTop(
    path.resolve('src/lib/staticArticlesData.ts'),
    SLUG,
    newArticleData,
    'export const STATIC_ARTICLES: StaticArticleData[] = ['
  );

  // 3. Update src/lib/allArticlesNav.ts
  console.log("3. Updating src/lib/allArticlesNav.ts...");
  const navPath = path.resolve('src/lib/allArticlesNav.ts');
  let navContent = fs.readFileSync(navPath, 'utf8');
  if (!navContent.includes(SLUG)) {
    const navItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      published_at: PUBLISHED_AT,
      category_id: CATEGORY_QURANIC_ID
    };
    const navTarget = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [';
    navContent = navContent.replace(navTarget, `${navTarget}\n${JSON.stringify(navItem, null, 2)},`);
    fs.writeFileSync(navPath, navContent, 'utf8');
    console.log("✅ Added to src/lib/allArticlesNav.ts");
  } else {
    console.log("Article already in allArticlesNav.ts");
  }

  // 4. Update src/lib/slugAliases.ts
  console.log("4. Updating src/lib/slugAliases.ts...");
  const slugAliasesPath = path.resolve('src/lib/slugAliases.ts');
  let aliasesContent = fs.readFileSync(slugAliasesPath, 'utf8');
  if (!aliasesContent.includes(SLUG)) {
    const aliasesTarget = 'export const SLUG_ALIASES: Record<string, string> = {';
    const newAliases = `  "allah-ke-ar-rob-bolte-quran-ki-bojhaye": "${SLUG}",
  "who-is-allah-quranic-meaning-of-rabb": "${SLUG}",
  "allah-and-rabb-in-the-quran": "${SLUG}",
  "who-is-allah": "${SLUG}",`;
    aliasesContent = aliasesContent.replace(aliasesTarget, `${aliasesTarget}\n${newAliases}`);
    fs.writeFileSync(slugAliasesPath, aliasesContent, 'utf8');
    console.log("✅ Added slug aliases to src/lib/slugAliases.ts");
  }

  // 5. Create SQL Migration file
  console.log("5. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20261002233000_insert_who_is_allah_and_what_quran_means_by_rabb_article.sql');
  const sqlContent = `-- Migration: Insert article 'আল্লাহ কে, আর ‘রব’ বলতে কুরআন কী বোঝায়?'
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
) VALUES (
  '${ARTICLE_ID}',
  '${SLUG}',
  ${JSON.stringify(TITLE_BN)},
  ${JSON.stringify(TITLE_EN)},
  ${JSON.stringify(EXCERPT_BN)},
  ${JSON.stringify(EXCERPT_EN)},
  ${JSON.stringify(CONTENT_BN)},
  NULL,
  NULL,
  true,
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY[${TAGS.map(t => `'${t}'`).join(', ')}]::text[]
) ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  updated_at = EXCLUDED.updated_at;

DO $$
BEGIN
  IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'article_categories') THEN
    INSERT INTO public.article_categories (article_id, category_id)
    VALUES 
      ('${ARTICLE_ID}'::uuid, '${CATEGORY_QURANIC_ID}'::uuid),
      ('${ARTICLE_ID}'::uuid, '${CATEGORY_RESEARCH_ID}'::uuid)
    ON CONFLICT DO NOTHING;
  END IF;
END $$;
`;
  fs.writeFileSync(migrationPath, sqlContent, 'utf8');
  console.log("✅ Created SQL migration: " + migrationPath);

  // 6. Direct Supabase Upsert
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      console.log('6. Syncing to remote Supabase database...');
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
        
        // Also map to article_categories if junction table exists
        await supabase.from('article_categories').upsert([
          { article_id: ARTICLE_ID, category_id: CATEGORY_QURANIC_ID },
          { article_id: ARTICLE_ID, category_id: CATEGORY_RESEARCH_ID }
        ], { onConflict: 'article_id,category_id' }).catch(() => {});
      }
    } catch (e) {
      console.warn('⚠️ Supabase sync exception:', e.message);
    }
  }

  console.log("🎉 Complete! Article " + SLUG + " successfully prepared and published.");
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});

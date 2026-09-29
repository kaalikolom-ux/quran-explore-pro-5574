// scripts/publish_unity_and_division_ummah_article.mjs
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

const ARTICLE_ID = "0f6097fc-aab6-44ee-b037-76a64012494a";
const SLUG = "unity-division-and-the-muslim-ummah-surah-ali-imran-103";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা
const CATEGORY_POLITICAL_ID = "a1b2c3d4-e5f6-7890-abcd-ef1234567890"; // রাজনৈতিক

const TITLE_BN = "ঐক্য, বিভক্তি ও মুসলিম উম্মাহ: সূরা আলে-ইমরানের ১০৩ নম্বর আয়াতের আলোকে একটি পর্যালোচনা";
const TITLE_EN = "Unity, Division, and the Muslim Ummah: An Analysis in Light of Surah Ali 'Imran 3:103";

const EXCERPT_BN = "ইসলামের মূল বাণী তাওহীদ ও উম্মাহর ঐক্য সত্ত্বেও কেন মুসলিম বিশ্ব সুন্নি ও শিয়া ধারায় বিভক্ত হলো? সূরা আলে-ইমরান ৩:১০৩-এর শব্দভিত্তিক রুট অ্যানালাইসিস (اعْتَصِمُوا, حَبْلِ, تَفَرَّقُوا), সাকীফাহ, সিফফিনের যুদ্ধ, কারবালার ট্র্যাজেডি এবং আধুনিক উপদলীয় কাঠামোর গভীর ঐতিহাসিক, রাজনৈতিক ও কুরআনিক পর্যালোচনা। আলম এম.-এর বিশ্লেষণ।";
const EXCERPT_EN = "Despite the core message of Tawheed and unity, why did the Muslim world fracture into Sunni and Shia trajectories? A word-by-word linguistic root analysis of Surah Ali 'Imran 3:103 (I'tasimu, Habl, Tafarraqu), examining Saqifah, the Battle of Siffin, the tragedy of Karbala, and subsequent theological branches by Alam M.";

const PUBLISHED_AT = "2026-09-29T23:55:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “ইসলামের মূল বাণী হলো <strong>তাওহীদ (আল্লাহর একত্ব)</strong> এবং <strong>উম্মাহর অবিভাজ্য ঐক্য</strong>। রাসূলুল্লাহ (সা.)-এর জীবদ্দশায় মুসলমানরা একটি সুদৃঢ় একক জাতি হিসেবে প্রতিষ্ঠিত ছিলেন। কিন্তু সময়ের পরিক্রমায় রাজনৈতিক প্রতিদ্বন্দ্বিতা, নেতৃত্বগত বিরোধ এবং আকিদাগত ব্যাখ্যার ভিন্নতায় মুসলিম বিশ্ব প্রধান দুটি ধারায় বিভক্ত হয়ে পড়ে—<strong>সুন্নি ও শিয়া</strong>। পবিত্র কুরআনে আল্লাহ তাআলা এই দলাদলি ও বিভাজন থেকে বারবার কঠোরভাবে সতর্ক করেছেন। উম্মাহর ঐক্যের এই শাশ্বত ঘোষণা সংবলিত সবচেয়ে শক্তিশালী বার্তাটি এসেছে <strong>সূরা আলে-ইমরানের ১০৩ নম্বর আয়াতে</strong>।”
  </blockquote>
</div>

<!-- Section 1: Verse & Root Analysis -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১.</span> সূরা আলে-ইমরানের ১০৩ নম্বর আয়াত ও শব্দভিত্তিক রুট বিশ্লেষণ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এই আয়াতে আল্লাহ তাআলা মুসলমানদের ঐক্যবদ্ধ থাকার বৈপ্লবিক ও চূড়ান্ত ঐশী নির্দেশ প্রদান করেছেন।
</p>

<!-- Ayah 3:103 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে-ইমরান (৩:১০৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ঐক্যের ঐশী রজ্জু</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    وَٱعْتَصِمُوا۟ بِحَبْلِ ٱللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا۟
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa‘taṣimū bi-ḥabli Allāhi jamī‘an wa-lā tafarraqū.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “আর তোমরা সকলে মিলে আল্লাহর রজ্জুকে সুদৃঢ়ভাবে আঁকড়ে ধরো এবং পরস্পর বিচ্ছিন্ন হয়ো না।”
  </div>
</div>

<!-- Word-by-Word Root Analysis Table -->
<div class="my-6 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs">
  <div class="bg-secondary/50 px-5 py-3 border-b border-border/70 flex items-center justify-between">
    <h3 class="text-xs sm:text-sm font-bold text-foreground">শব্দ ও রুট বিশ্লেষণ (Word-by-Word Root Analysis)</h3>
    <span class="text-[11px] font-mono text-muted-foreground">৩:১০৩ (প্রথমাংশ)</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-serif">
      <thead>
        <tr class="border-b border-border/60 bg-muted/40 text-muted-foreground">
          <th class="py-3 px-4 font-semibold">শব্দ (Arabic)</th>
          <th class="py-3 px-4 font-semibold">রুট / মূলাক্ষর</th>
          <th class="py-3 px-4 font-semibold">ব্যাকরণ ও গঠন (Grammar)</th>
          <th class="py-3 px-4 font-semibold">কুরআনিক অর্থ (Meaning)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary" dir="rtl">وَ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">সংযোজক অব্যয় (Conjunction)</td>
          <td class="py-3 px-4 font-medium text-foreground">এবং</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">ٱعْتَصِمُوا۟</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">ع ص م</span>
          </td>
          <td class="py-3 px-4 text-muted-foreground">‘বাব ইফতিয়াল’ থেকে বহুবচনাত্মক নির্দেশসূচক ক্রিয়া (Imperative Verb)। মূল অর্থ: রক্ষা পাওয়া বা কোনো কিছু আঁকড়ে ধরা।</td>
          <td class="py-3 px-4 font-medium text-foreground">তোমরা সুদৃঢ়ভাবে আঁকড়ে ধরো</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary" dir="rtl">بِ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">অব্যয় / হরফে জার (Preposition)</td>
          <td class="py-3 px-4 font-medium text-foreground">দ্বারা / সাথে</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">حَبْلِ</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">ح ب ل</span>
          </td>
          <td class="py-3 px-4 text-muted-foreground">বিশেষ্য (Noun) — পরবর্তী শব্দের সাথে সম্বন্ধযুক্ত (Mudhaf)।</td>
          <td class="py-3 px-4 font-medium text-foreground">রজ্জু / বন্ধন / দড়ি</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">ٱللَّهِ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">আল্লাহর পবিত্র নাম (Proper Noun) — সম্বন্ধপদ (Mudhaf Ilaihi)।</td>
          <td class="py-3 px-4 font-medium text-foreground">আল্লাহর</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">جَمِيعًا</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">ج م ع</span>
          </td>
          <td class="py-3 px-4 text-muted-foreground">অবস্থা প্রকাশকারী বিশেষ্য (Accusative of State / Haal)। মূল অর্থ: একত্রিত হওয়া।</td>
          <td class="py-3 px-4 font-medium text-foreground">সকলে মিলে / একত্রে</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary" dir="rtl">وَ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">সংযোজক অব্যয় (Conjunction)</td>
          <td class="py-3 px-4 font-medium text-foreground">এবং</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-destructive font-bold" dir="rtl">لَا</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">নিষেধবাচক অব্যয় (Prohibitive Particle)</td>
          <td class="py-3 px-4 font-medium text-destructive">করো না / না</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-destructive font-bold" dir="rtl">تَفَرَّقُوا۟</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded bg-destructive/10 text-destructive font-bold text-xs">ف ر ق</span>
          </td>
          <td class="py-3 px-4 text-muted-foreground">‘বাব তাফাউল’ থেকে বহুবচনাত্মক নিষেধসূচক ক্রিয়া (Jussive Verb)। মূল অর্থ: বিভক্ত বা খণ্ডিত হওয়া।</td>
          <td class="py-3 px-4 font-medium text-destructive">তোমরা বিচ্ছিন্ন হয়ো না</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Significance Callout -->
<div class="my-6 p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
  <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-lg">
    ⚓
  </div>
  <div>
    <h4 class="font-bold text-foreground text-sm sm:text-base">‘হাবলিল্লাহ’ (حَبْلِ اللَّهِ) বা আল্লাহর রজ্জুর তাৎপর্য:</h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed mt-1">
      মুফাসসির ও ভাষাতাত্ত্বিকদের মতে, এখানে ‘আল্লাহর রজ্জু’ বলতে <strong>পবিত্র কুরআন ও ঐশী বিধানকে</strong> বোঝানো হয়েছে। এটি এমন এক অবিচ্ছেদ্য মহাজাগতিক নোঙ্গর, যা সুদৃঢ়ভাবে আঁকড়ে রাখলে উম্মাহ দলাদলি, রাজনৈতিক কলহ ও আত্মবিধ্বংসী বিভ্রান্তি থেকে পূর্ণ নিরাপত্তা লাভ করে।
    </p>
  </div>
</div>

<!-- Section 2: Historical Division -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">২.</span> ঐতিহাসিক বিভক্তি: সুন্নি ও শিয়া ধারার উৎপত্তি
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  ঐক্যের এই অমোঘ নির্দেশের পরও ইসলামের ইতিহাসে রাজনৈতিক ও নেতৃত্বগত সংকটকে কেন্দ্র করে মুসলিম উম্মাহর মধ্যে দুটি প্রধান ধারার জন্ম নেয়। রাসূলুল্লাহ (সা.)-এর ওফাতের (১১ হিজরি / ৬৩২ খ্রিস্টাব্দ) পর উম্মাহর অভিভাবকত্ব বা ‘খিলাফত’ কার প্রাপ্য—এই প্রশ্নকে কেন্দ্র করেই বিভাজনের সূচনা হয়।
</p>

<!-- 2-Column Sunni vs Shia Genesis -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Sunni Column -->
  <div class="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
        <span class="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">আহলুস সুন্নাহ ওয়াল জামাআত</span>
        <span class="text-muted-foreground font-mono">শূরা ও ইজমা</span>
      </div>
      <h3 class="text-base sm:text-lg font-bold text-foreground mb-2">সুন্নি দৃষ্টিভঙ্গি (Sunni Perspective)</h3>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        মুসলমানদের সিংহভাগ অংশ মনে করেন, রাসূলুল্লাহ (সা.) তাঁর স্থলাভিষিক্ত পদের জন্য নির্দিষ্ট কোনো ব্যক্তির নাম ঘোষণা করে যাননি; বরং তিনি বিষয়টি উম্মাহর পারস্পরিক পরামর্শ (শূরা)-এর ওপর ছেড়ে দিয়েছেন। সেই অনুযায়ী সাহাবায়ে কেরাম সর্বসম্মতিক্রমে হযরত আবু বকর (রা.)-কে প্রথম খলিফা নির্বাচিত করেন।
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-border/50 text-[11px] font-mono text-muted-foreground">
      ✓ ভিত্তি: প্রথম চার খলিফাকে (খুলাফায়ে রাশেদিন) সমানভাবে শ্রদ্ধা ও বৈধ নেতা হিসেবে স্বীকৃতি।
    </div>
  </div>

  <!-- Shia Column -->
  <div class="rounded-2xl border border-accent/40 bg-card p-5 sm:p-6 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-accent font-semibold text-xs border-b border-border/50 pb-2">
        <span class="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent font-bold">শীয়াতু আলী (আলীর অনুসারী)</span>
        <span class="text-muted-foreground font-mono">ইমামত ও নস</span>
      </div>
      <h3 class="text-base sm:text-lg font-bold text-foreground mb-2">শিয়া দৃষ্টিভঙ্গি (Shia Perspective)</h3>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        একটি পক্ষ মনে করত, রাসূলুল্লাহ (সা.) আল্লাহর নির্দেশে তাঁর বিদায় হজের ভাষণ বা গাদীর-এ-খুমের মাঠে হযরত আলী (রা.)-কে তাঁর প্রত্যক্ষ আধ্যাত্মিক ও রাজনৈতিক উত্তরাধিকারী মনোনীত করেছিলেন। এই দলটি পরবর্তীতে সংক্ষেপে ‘শিয়া’ নামে পরিচিত হয়। তাদের কেন্দ্রীয় ভিত্তি হলো ‘ইমামত’—অর্থাৎ রাসূল-বংশীয় (আহলুল বাইত) নির্দিষ্ট নেতাদের ঐশ্বরিক নেতৃত্ব।
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-border/50 text-[11px] font-mono text-muted-foreground">
      ✓ ভিত্তি: আহলুল বাইতের নিষ্পাপ ইমামদের মাধ্যমে দ্বীনের নিরবচ্ছিন্ন নেতৃত্ব।
    </div>
  </div>
</div>

<!-- Section 3: Historical Milestones -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৩.</span> ঐতিহাসিক পটভূমি: যেভাবে বিভক্তি চূড়ান্ত রূপ নিলো
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  প্রথম চার খলিফার যুগে রাজনৈতিক মতপার্থক্য তৈরি হলেও তা স্থায়ী আকিদাগত ফাটল তৈরি করেনি। কিন্তু পরবর্তী ৩টি ঐতিহাসিক ঘটনা এই রাজনৈতিক বিরোধকে প্রাতিষ্ঠানিক রূপ দেয়:
</p>

<!-- 3 Chronological Event Cards -->
<div class="space-y-4 my-6">
  <!-- Siffin -->
  <div class="p-5 rounded-2xl border border-border/80 bg-card shadow-xs flex flex-col sm:flex-row gap-4 items-start">
    <div class="flex sm:flex-col items-center justify-center p-3 rounded-xl bg-secondary/50 min-w-[100px] text-center border border-border/60">
      <span class="text-xs font-mono font-bold text-primary">৩৬ হিজরি</span>
      <span class="text-[11px] text-muted-foreground">৬৫৭ খ্রিস্টাব্দ</span>
    </div>
    <div class="space-y-1.5 flex-1">
      <div class="flex items-center justify-between">
        <h3 class="text-sm sm:text-base font-bold text-foreground">ক) সিফফিনের যুদ্ধ ও তাহকিম (সালিশি)</h3>
        <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-destructive/10 text-destructive font-semibold">খারেজিদের উত্থান</span>
      </div>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        হযরত উসমান (রা.)-এর শাহাদাতের পর হযরত আলী (রা.) যখন চতুর্থ খলিফা হন, তখন সিরিয়ার গভর্নর মুয়াবিয়া (রা.) খলিফার আনুগত্যে অস্বীকৃতি জানান। সিফফিনের যুদ্ধের সংকটময় মুহূর্তে রক্তপাত বন্ধে হযরত আলী (রা.) সালিশি (তাহকিম) মেনে নেন। কিন্তু তাঁর বাহিনীর একাংশ চরম ক্ষুব্ধ হয়ে দলত্যাগ করে, যাদের 'খারেজি' বলা হয়। এটি মুসলিম সমাজে প্রথম প্রাতিষ্ঠানিক রাজনৈতিক দলত্যাগের জন্ম দেয়।
      </p>
    </div>
  </div>

  <!-- Karbala -->
  <div class="p-5 rounded-2xl border border-destructive/30 bg-destructive/5 shadow-xs flex flex-col sm:flex-row gap-4 items-start">
    <div class="flex sm:flex-col items-center justify-center p-3 rounded-xl bg-destructive/10 min-w-[100px] text-center border border-destructive/20">
      <span class="text-xs font-mono font-bold text-destructive">৬১ হিজরি</span>
      <span class="text-[11px] text-destructive/80">৬৮০ খ্রিস্টাব্দ</span>
    </div>
    <div class="space-y-1.5 flex-1">
      <div class="flex items-center justify-between">
        <h3 class="text-sm sm:text-base font-bold text-foreground">খ) কারবালার ট্র্যাজেডি — রাজনৈতিক প্রতিরোধ থেকে আধ্যাত্মিক ধারায় রূপান্তর</h3>
        <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-destructive/15 text-destructive font-bold">১০ মহররম</span>
      </div>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        মুয়াবিয়া (রা.)-এর পর তাঁর পুত্র ইয়াজিদ ক্ষমতা নিলে রাসূল (সা.)-এর দৌহিত্র হযরত হোসাইন (রা.) স্বৈরশাসন প্রত্যাখ্যান করেন। কারবালার প্রান্তরে ইয়াজিদ বাহিনী হযরত হোসাইন (রা.) ও তাঁর পরিবারকে নির্মমভাবে শহীদ করে। এই নৃশংস হত্যাকাণ্ড শিয়াতু আলীকে নিছক একটি রাজনৈতিক দল থেকে একটি স্বতন্ত্র আবেগীয়, ধর্মীয় ও আধ্যাত্মিক ধারায় রূপান্তর করে।
      </p>
    </div>
  </div>

  <!-- Abbasid Era -->
  <div class="p-5 rounded-2xl border border-border/80 bg-card shadow-xs flex flex-col sm:flex-row gap-4 items-start">
    <div class="flex sm:flex-col items-center justify-center p-3 rounded-xl bg-secondary/50 min-w-[100px] text-center border border-border/60">
      <span class="text-xs font-mono font-bold text-primary">১৩২ হিজরি+</span>
      <span class="text-[11px] text-muted-foreground">৭৫০ খ্রি. পরবর্তী</span>
    </div>
    <div class="space-y-1.5 flex-1">
      <div class="flex items-center justify-between">
        <h3 class="text-sm sm:text-base font-bold text-foreground">গ) আব্বাসীয় আমল ও ফিকহ-আকিদার প্রাতিষ্ঠানিক সংকলন</h3>
        <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-primary/10 text-primary font-semibold">আইনশাস্ত্রের বিকাশ</span>
      </div>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        জ্ঞান-বিজ্ঞান ও দর্শনের ব্যাপক প্রসারের যুগে সুন্নি ধারায় চার ইমামের (আবু হানিফা, মালিক, শাফেয়ি ও আহমাদ ইবনে হাম্বল) মাধ্যমে ফিকহ সুসংগঠিত রূপ নেয়। অপরদিকে শিয়া ধারায় পঞ্চম ইমাম মুহাম্মদ আল-বাকির এবং ষষ্ঠ ইমাম জাফর আস-সাদিকের অধীনে নিজস্ব আইনশাস্ত্র (‘জাফরি ফিকহ’) ও ইমামত তত্ত্ব প্রাতিষ্ঠানিক ভিত্তি পায়।
      </p>
    </div>
  </div>
</div>

<!-- Section 4: Internal Branches & Tree Visualization -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৪.</span> প্রধান দুই ধারার অভ্যন্তরীণ শাখা-প্রশাখা ও রূপরেখা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  সময়ের পরিক্রমায় সুন্নি ও শিয়া উভয় ধারার ভেতরেই ফিকহ, দার্শনিক যুক্তি এবং আকিদার ওপর ভিত্তি করে একাধিক উপদলের বিকাশ ঘটে।
</p>

<!-- Visual ASCII Tree Block -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border/80 font-mono text-[11px] sm:text-xs overflow-x-auto leading-relaxed shadow-xs text-foreground/90">
  <pre class="m-0">
                                   ┌───────────────────────────────────────────────┐
                                   │           ঐতিহাসিক মুসলিম উম্মাহ             │
                                   └───────────────────────┬───────────────────────┘
                                                           │
                   ┌───────────────────────────────────────┴───────────────────────────────────────┐
                   ▼                                                                               ▼
     ┌───────────────────────────┐                                                   ┌───────────────────────────┐
     │      সুন্নি ধারা (৮৫-৯০%) │                                                   │       শিয়া ধারা (১০-১৫%) │
     └─────────────┬─────────────┘                                                   └─────────────┬─────────────┘
                   │                                                                               │
         ┌─────────┴─────────┐                                           ┌─────────────────────────┼─────────────────────────┐
         ▼                   ▼                                           ▼                         ▼                         ▼
   【 ৪ আইনি মাযহাব 】   【 আকিদাগত ধারা 】                        【 দ্বাদশী (ইছনা আশারিয়া) 】 【 সপ্তমী (ইসমাইলি) 】     【 পঞ্চমী (জায়দিয়া) 】
   ├── হানাফি             ├── আশআরি                                (ইরান, ইরাক, লেবানন - ৮৫%)  ├── নিজারি (আগা খান)         (ইয়েমেনের হুথি)
   ├── শাফেয়ি            ├── মাতুরিদি                                                         └── বোহরা সম্প্রদায়
   ├── মালিকি             └── আছারি / সালাফি
   └── হাম্বলি
  </pre>
</div>

<!-- Detailed Branches Cards -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Sunni Detailed Card -->
  <div class="p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card shadow-xs">
    <div class="flex items-center justify-between mb-3 border-b border-border/60 pb-2">
      <h3 class="text-base font-bold text-primary">ক) সুন্নি ধারার বিভাজন (৮৫–৯০%)</h3>
      <span class="text-xs font-mono text-muted-foreground">আইন ও আকিদা</span>
    </div>
    <div class="space-y-4 text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <div>
        <h4 class="font-bold text-foreground text-xs uppercase tracking-wide mb-1 text-primary">১. ফিকহ বা ৪ আইনি মাযহাব:</h4>
        <ul class="list-disc pl-5 space-y-1">
          <li><strong>হানাফি:</strong> ভারতীয় উপমহাদেশ, তুরস্ক, মধ্য এশিয়া ও বলকান অঞ্চল।</li>
          <li><strong>শাফেয়ি:</strong> ইন্দোনেশিয়া, মালয়েশিয়া, ইয়েমেন, মিসর ও পূর্ব আফ্রিকা।</li>
          <li><strong>মালিকি:</strong> উত্তর ও পশ্চিম আফ্রিকা (মরক্কো, আলজেরিয়া ইত্যাদি)।</li>
          <li><strong>হাম্বলি:</strong> সৌদি আরব ও উপসাগরীয় অঞ্চল।</li>
        </ul>
        <p class="text-[11px] text-muted-foreground mt-1">※ এই চার মাযহাবের আকিদা এক; কেবল ইবাদতের প্রায়োগিক পদ্ধতিতে সামান্য বৈচিত্র্য রয়েছে।</p>
      </div>

      <div class="pt-2 border-t border-border/40">
        <h4 class="font-bold text-foreground text-xs uppercase tracking-wide mb-1 text-primary">২. আকিদাগত চিন্তাধারা:</h4>
        <p>বিশ্বাসের সূক্ষ্ম তাত্ত্বিক বিশ্লেষণে সুন্নিরা মূলত <strong>আশআরি</strong>, <strong>মাতুরিদি</strong> এবং <strong>আছারি / সালাফি</strong> ধারায় বিভক্ত। এছাড়া দেওবন্দি, বেরলভি কিংবা আহলে হাদিসের মতো আধুনিক উপদলগুলোও সুন্নি কাঠামোরই অন্তর্গত।</p>
      </div>
    </div>
  </div>

  <!-- Shia Detailed Card -->
  <div class="p-5 sm:p-6 rounded-2xl border border-accent/40 bg-card shadow-xs">
    <div class="flex items-center justify-between mb-3 border-b border-border/60 pb-2">
      <h3 class="text-base font-bold text-accent">খ) শিয়া ধারার বিভাজন (১০–১৫%)</h3>
      <span class="text-xs font-mono text-muted-foreground">ইমামতের পরম্পরা</span>
    </div>
    <div class="space-y-4 text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <div>
        <h4 class="font-bold text-foreground text-xs uppercase tracking-wide mb-1 text-accent">১. ইছনা আশারিয়া (দ্বাদশী শিয়া - ৮৫%):</h4>
        <p>ইরান, ইরাক, বাহরাইন ও লেবাননে এরা সংখ্যাগরিষ্ঠ। হযরত আলী (রা.) থেকে শুরু করে দ্বাদশ ইমাম (মুহাম্মদ আল-মাহদি) পর্যন্ত ১২ জন নিষ্পাপ ইমামে বিশ্বাস করে, যিনি শৈশবে অন্তর্হিত হন এবং শেষ জমানায় পুনরাবির্ভূত হবেন।</p>
      </div>

      <div class="pt-2 border-t border-border/40">
        <h4 class="font-bold text-foreground text-xs uppercase tracking-wide mb-1 text-accent">২. ইসমাইলি (সপ্তমী শিয়া):</h4>
        <p>ষষ্ঠ ইমাম জাফর আস-সাদিকের পর তাঁর জ্যেষ্ঠ পুত্র ইসমাইলকে সপ্তম ইমাম মানে। এদের প্রধান শাখা <strong>নিজারি</strong> (বর্তমান নেতা আগা খান) এবং অপর শাখা <strong>বোহরা</strong> সম্প্রদায়।</p>
      </div>

      <div class="pt-2 border-t border-border/40">
        <h4 class="font-bold text-foreground text-xs uppercase tracking-wide mb-1 text-accent">৩. জায়দিয়া (পঞ্চমী শিয়া):</h4>
        <p>পঞ্চম ইমাম হিসেবে জায়দ ইবনে আলীকে গ্রহণ করে। শিয়াদের মধ্যে এরাই সুন্নিদের সবচেয়ে কাছাকাছি এবং সাহাবিদের প্রতি চরমপন্থী মনোভাব পোষণ করে না। ইয়েমেনের হুথি সম্প্রদায় এই ধারার অনুসারী।</p>
      </div>
    </div>
  </div>
</div>

<!-- Section 5: Modern Geopolitics & Quranic Solution -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৫.</span> বর্তমান ভূ-রাজনীতি ও কুরআনের মূল মানদণ্ড
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আধুনিক আন্তর্জাতিক রাজনীতিতে এই ধর্মীয় ও ঐতিহাসিক বিভাজনকে চরমভাবে অস্ত্র হিসেবে ব্যবহার করা হচ্ছে। মধ্যপ্রাচ্য ও বিশ্বমঞ্চে সুন্নি-শিয়া বা আঞ্চলিক আধিপত্যের লড়াই উম্মাহর অর্থনৈতিক, বুদ্ধিবৃত্তিক ও মানবিক শক্তিকে নিঃশেষ করছে। অথচ কুরআন আগেই সতর্ক করেছিল:
</p>

<!-- Ayah 6:159 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আন'আম (৬:১৫৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দলাদলির বিরুদ্ধে সতর্কবার্তা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    إِنَّ ٱلَّذِينَ فَرَّقُوا۟ دِينَهُمْ وَكَانُوا۟ شِيَعًا لَّسْتَ مِنْهُمْ فِى شَىْءٍ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Inna alladhīna farraqū dīnahum wa-kānū shiya‘an lasta minhum fī shay’.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “নিশ্চয় যারা তাদের দীনকে খণ্ড-বিখণ্ড করেছে এবং বিভিন্ন দলে বিভক্ত হয়েছে, তাদের কোনো কাজের সাথে তোমার কোনো সম্পর্ক নেই।”
  </div>
</div>

<!-- Grand Conclusion Box -->
<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm">
  <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/30 uppercase tracking-wider">
    সারসংক্ষেপ ও উপসংহার
  </span>
  <h3 class="text-xl sm:text-2xl font-bold font-serif text-foreground mt-3 mb-4">
    কুরআনের রজ্জুর দিকে প্রত্যাবর্তনই একমাত্র পথ
  </h3>
  <blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed mb-5">
    “ঐতিহাসিক ও রাজনৈতিক কারণে সুন্নি ও শিয়া নামক দুটি প্রধান ধারার জন্ম হলেও এবং শত শাখা-প্রশাখা তৈরি হলেও, ইসলামের মূল ভিত্তি—এক আল্লাহ, এক কুরআন এবং শেষ নবী মুহাম্মদ (সা.)-এর প্রতি বিশ্বাসে কোনো চিড় ধরেনি।”
  </blockquote>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed max-w-xl mx-auto">
    বর্তমান যুগের ধ্বংসাত্মক উপদলীয় বিদ্বেষ, সাম্প্রদায়িক যুদ্ধ ও কট্টরপন্থা পরিহার করে কুরআনের সেই আদি আহ্বানের দিকে ফিরে আসা প্রতিটি সচেতন মুসলমানের ঈমানি ও নাগরিক দায়িত্ব:
  </p>
  <div class="mt-5 p-4 rounded-xl bg-secondary/40 border border-border/70 inline-block">
    <span class="font-arabic text-xl sm:text-2xl text-primary font-bold block" dir="rtl">
      وَٱعْتَصِمُوا۟ بِحَبْلِ ٱللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا۟
    </span>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 font-medium">
      “আল্লাহর রজ্জুকে সকলে মিলে সুদৃঢ়ভাবে আঁকড়ে ধরো এবং পরস্পর বিচ্ছিন্ন হয়ো না।” (৩:১০৩)
    </p>
  </div>
</div>
`;

const CONTENT_EN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “The foundational bedrock of Islam rests upon <strong>Tawheed (the Oneness of God)</strong> and the <strong>indivisible fraternity of the Ummah</strong>. During the lifetime of Prophet Muhammad (peace be upon him), the believers functioned as a unified collective. Yet, through historical epochs, political struggles, leadership succession, and theological hermeneutics, the Muslim world diverged into two principal trajectories: <strong>Sunni and Shia</strong>. The Holy Quran issued categorical warnings against sectarian factionalism, crystallizing its timeless charter of unity in <strong>Surah Ali 'Imran, Ayah 103</strong>.”
  </blockquote>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">1.</span> Surah Ali 'Imran (3:103) & Word-by-Word Root Analysis
</h2>

<!-- Ayah 3:103 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Ali 'Imran (3:103)
    </span>
    <span class="text-xs text-muted-foreground font-mono">The Divine Rope</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    وَٱعْتَصِمُوا۟ بِحَبْلِ ٱللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا۟
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa‘taṣimū bi-ḥabli Allāhi jamī‘an wa-lā tafarraqū.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “And hold firmly to the rope of Allah all together and do not become divided.”
  </div>
</div>

<!-- Word-by-Word Root Analysis Table -->
<div class="my-6 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs">
  <div class="bg-secondary/50 px-5 py-3 border-b border-border/70 flex items-center justify-between">
    <h3 class="text-xs sm:text-sm font-bold text-foreground">Word-by-Word Root Analysis (3:103)</h3>
    <span class="text-[11px] font-mono text-muted-foreground">Morphology</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-serif">
      <thead>
        <tr class="border-b border-border/60 bg-muted/40 text-muted-foreground">
          <th class="py-3 px-4 font-semibold">Word (Arabic)</th>
          <th class="py-3 px-4 font-semibold">Root</th>
          <th class="py-3 px-4 font-semibold">Grammar & Construction</th>
          <th class="py-3 px-4 font-semibold">Meaning</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary" dir="rtl">وَ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">Conjunction</td>
          <td class="py-3 px-4 font-medium text-foreground">And</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">ٱعْتَصِمُوا۟</td>
          <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">ع ص م</span></td>
          <td class="py-3 px-4 text-muted-foreground">Form VIII Imperative Verb (Plural). Root: to preserve, hold fast, seek refuge.</td>
          <td class="py-3 px-4 font-medium text-foreground">Hold fast firmly</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary" dir="rtl">بِ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">Preposition</td>
          <td class="py-3 px-4 font-medium text-foreground">To / By</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">حَبْلِ</td>
          <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">ح ب ل</span></td>
          <td class="py-3 px-4 text-muted-foreground">Noun (Mudhaf / Possessed).</td>
          <td class="py-3 px-4 font-medium text-foreground">The Rope / Bond</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">ٱللَّهِ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">Proper Noun (Mudhaf Ilayhi).</td>
          <td class="py-3 px-4 font-medium text-foreground">Of Allah</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">جَمِيعًا</td>
          <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">ج م ع</span></td>
          <td class="py-3 px-4 text-muted-foreground">Accusative of State (Ḥāl). Root: to gather, unify.</td>
          <td class="py-3 px-4 font-medium text-foreground">All together</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-primary" dir="rtl">وَ</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">Conjunction</td>
          <td class="py-3 px-4 font-medium text-foreground">And</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-destructive font-bold" dir="rtl">لَا</td>
          <td class="py-3 px-4 font-mono text-muted-foreground">—</td>
          <td class="py-3 px-4 text-muted-foreground">Prohibitive Particle</td>
          <td class="py-3 px-4 font-medium text-destructive">Do not</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3 px-4 font-arabic text-lg text-destructive font-bold" dir="rtl">تَفَرَّقُوا۟</td>
          <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-destructive/10 text-destructive font-bold text-xs">ف ر ق</span></td>
          <td class="py-3 px-4 text-muted-foreground">Form V Jussive Verb. Root: to separate, fragment.</td>
          <td class="py-3 px-4 font-medium text-destructive">Become divided</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">2.</span> The Genesis of Sunni and Shia Paradigms
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <div class="p-5 sm:p-6 rounded-2xl border border-primary/30 bg-card shadow-xs">
    <span class="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-xs">Ahlus Sunnah wal Jama'ah</span>
    <h3 class="text-base font-bold text-foreground mt-2 mb-2">The Sunni Framework</h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      Maintains that the Prophet (pbuh) did not designate an explicit successor by name, entrusting governance to mutual consultative deliberation (Shura). The community elected Abu Bakr (ra), honoring the first four Rightly Guided Caliphs.
    </p>
  </div>
  <div class="p-5 sm:p-6 rounded-2xl border border-accent/40 bg-card shadow-xs">
    <span class="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent font-bold text-xs">Shi'atu Ali</span>
    <h3 class="text-base font-bold text-foreground mt-2 mb-2">The Shia Framework</h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      Maintains that the Prophet (pbuh) designated Ali ibn Abi Talib (ra) at Ghadir Khumm as his spiritual and political inheritor. Leadership is rooted in divine designation (Nass) through the Ahlul Bayt (the Prophet's lineage).
    </p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">3.</span> Pivotal Historical Milestones
</h2>

<ul class="space-y-4 my-6 list-none p-0">
  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
      657 CE
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm">Battle of Siffin & The Emergence of Kharijites:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        Arbitration (Tahkim) between Ali (ra) and Muawiyah led a hardline faction to break away (Khawarij), institutionalizing violent schism.
      </p>
    </div>
  </li>
  <li class="p-4 rounded-xl bg-card border border-destructive/30 bg-destructive/5 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-destructive/15 text-destructive font-bold text-xs">
      680 CE
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm">The Tragedy of Karbala:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        The martyrdom of Imam Hussain (ra) transformed Shi'at Ali from a political sympathy faction into an indelible theological and spiritual identity.
      </p>
    </div>
  </li>
  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary font-bold text-xs">
      750 CE+
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm">Abbasid Golden Age & Codification of Schools:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        Sunni jurisprudence consolidated into the Four Madhhabs (Hanafi, Maliki, Shafi'i, Hanbali), while Ja'fari jurisprudence codified under Imams Muhammad al-Baqir and Ja'far al-Sadiq.
      </p>
    </div>
  </li>
</ul>

<!-- Grand Synthesis Box -->
<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm">
  <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/30 uppercase tracking-wider">
    Synthesis
  </span>
  <h3 class="text-xl sm:text-2xl font-bold font-serif text-foreground mt-3 mb-4">
    Returning to the Rope of Allah
  </h3>
  <blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed mb-4">
    “Despite centuries of political splintering, the core pillars remain inviolable: One Allah, One Quran, and One Messenger.”
  </blockquote>
  <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-2 max-w-xl mx-auto">
    Transcending sectarian prejudice in the contemporary geopolitical climate requires a courageous return to the timeless command of Surah Ali 'Imran 3:103.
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
    "উম্মাহর ঐক্য",
    "সুন্নি ও শিয়া",
    "৩:১০৩",
    "সিফফিন",
    "কারবালা",
    "মাযহাব",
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
  const migrationPath = path.resolve('supabase/migrations/20260929235900_insert_unity_and_division_ummah_article.sql');
  const sql = `-- Migration: Insert Rich Text Article: unity-division-and-the-muslim-ummah-surah-ali-imran-103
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
  ARRAY['কুরআনিক', 'গবেষণা', 'রাজনৈতিক', 'উম্মাহর ঐক্য', 'সুন্নি ও শিয়া', '৩:১০৩', 'সিফফিন', 'কারবালা', 'মাযহাব', 'আলম এম']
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

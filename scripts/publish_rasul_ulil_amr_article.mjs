// scripts/publish_rasul_ulil_amr_article.mjs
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

const ARTICLE_ID = "d6e7f8a9-b0c1-4234-d567-89abcdef0123";
const SLUG = "rasul-ulil-amr-obedience-linguistic-analysis-surah-nisa-4-59";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "রাসূল, উলিল-আমর এবং আনুগত্য: সূরা আন-নিসা ৪:৫৯-এর ভাষাগত পাঠ";
const TITLE_EN = "Messenger, Ulil-Amr, and Obedience: A Linguistic Reading of Surah An-Nisa 4:59";

const EXCERPT_BN = "সূরা আন-নিসা ৪:৫৯-এ 'আতীউল্লাহ', 'আতীউর রাসূল' ও 'উলিল-আমর'-এর ব্যাকরণিক গঠন, 'أَطِيعُوا' শব্দের অপুনরাবৃত্তি, 'أُولِي' বনাম 'أَوَّل' শব্দমূলের সংশোধন এবং বিরোধ মীমাংসায় কেন উলিল-আমরের অনুপস্থিতি? শব্দতাত্ত্বিক ও কাঠামোগত গভীর বিশ্লেষণ। আলম এম.-এর নিবন্ধ।";
const EXCERPT_EN = "A rigorous grammatical and linguistic deconstruction of Surah An-Nisa 4:59: analyzing the non-repetition of 'Atee'u' before 'Ulil-Amr', correcting the etymology of 'Uli' vs 'Awwal', and evaluating why disputes return solely to Allah and the Messenger by Alam M.";

const PUBLISHED_AT = "2026-10-01T04:00:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "৪:৫৯",
  "সূরা আন-নিসা",
  "রাসূল",
  "উলিল-আমর",
  "আনুগত্য",
  "ভাষাতত্ত্ব",
  "আলম এম."
];

const CONTENT_BN = `<div class="space-y-6 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের কোনো একটি আয়াতকে বুঝতে গেলে শুধু প্রচলিত অনুবাদের ওপর নির্ভর করাই যথেষ্ট নয়। কারণ অনুবাদ মূল আরবি শব্দের সব সম্ভাব্য অর্থ, ব্যাকরণগত সম্পর্ক এবং বাক্যের অভ্যন্তরীণ কাঠামো সবসময় ধরে রাখতে পারে না। সূরা আন-নিসার ৫৯ নম্বর আয়াত এ ধরনের একটি অত্যন্ত তাৎপর্যপূর্ণ উদাহরণ। এখানে আনুগত্যের আদেশ, শব্দের ব্যবহার এবং বাক্যের বিন্যাস এক গভীর ভাষাতাত্ত্বিক আলোচনার দ্বার উন্মোচন করে।”
  </blockquote>
</div>

<!-- Central Benchmark Ayah Card: Surah An-Nisa 4:59 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 কেন্দ্রীয় পাঠ: সূরা আন-নিসা (৪:৫৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আনুগত্য ও মীমাংসার কাঠামো</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ ۖ فَإِن تَنَازَعْتُمْ فِي شَيْءٍ فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ إِن كُنتُمْ تُؤْمِنُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۚ ذَٰلِكَ خَيْرٌ وَأَحْسَنُ تَأْوِيلًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ইয়া আইয়ুহাল্লাযীনা আমানূ আতী‘উল্লাহা ওয়া আতী‘উর-রাসূলা ওয়া উলিল-আমরি মিনকুম। ফাইং তানাযা‘তুম ফী শাই’ইন ফারুদ্দূহু ইলাল্লাহি ওয়ার-রাসূলি ইং কুনতুম তু’মিনূনা বিল্লাহি ওয়াল-ইয়াওমিল-আখির। যালিকা খাইরুওঁ ওয়া আহসানু তা’বীলা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে বিশ্বাসীগণ, আল্লাহর আনুগত্য করো, এবং রাসূলের আনুগত্য করো, আর তোমাদের মধ্যকার উলিল-আমরের। অতঃপর কোনো বিষয়ে তোমাদের মধ্যে বিরোধ দেখা দিলে তা আল্লাহ ও রাসূলের কাছে ফিরিয়ে দাও, যদি তোমরা আল্লাহ ও শেষ দিবসের প্রতি বিশ্বাসী হয়ে থাকো। এটাই কল্যাণকর এবং পরিণতির দিক থেকে সর্বোত্তম।” [৪:৫৯]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে প্রথমেই একটি সূক্ষ্ম ব্যাকরণগত বৈশিষ্ট্য চোখে পড়ে:
</p>

<!-- Grammatical Observation Callout -->
<div class="p-5 sm:p-6 rounded-2xl bg-card border border-primary/20 space-y-3 my-6 shadow-xs">
  <div class="flex items-center gap-2 text-primary font-bold text-base">
    <span>🔍</span> ব্যাকরণিক স্বাতন্ত্র্য: ‘আতীউ’ শব্দের অপুনরাবৃত্তি
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    <span class="font-arabic font-bold text-primary">أَطِيعُوا</span> (আতীউ) শব্দটি আল্লাহর ক্ষেত্রে সরাসরি এসেছে এবং <span class="font-arabic font-bold text-primary">أَطِيعُوا</span> পুনরায় রাসূলের ক্ষেত্রেও পৃথকভাবে ব্যবহৃত হয়েছে। কিন্তু <span class="font-arabic font-bold text-primary">وَأُولِي الْأَمْرِ مِنكُمْ</span> (ওয়া উলিল-আমরি মিনকুম)-এর পূর্বে আলাদাভাবে <span class="font-arabic">أَطِيعُوا</span> পুনরায় উল্লেখ করা হয়নি। এটি আরবি বাক্যের একটি বাস্তব গঠনরীতি। তবে আরবি ভাষায় পূর্ববর্তী ক্রিয়া পরবর্তী সংযোজিত অংশের ওপর অর্থগতভাবে প্রযোজ্য হতে পারে বিধায় উভয় ব্যাকরণিক সম্ভাবনাই পর্যালোচনা করা প্রয়োজন।
  </p>
</div>

<!-- Section 1: Atee'u Analysis -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">১</span>
  أَطِيعُوا (আতীউ): আনুগত্যের ক্রিয়া ও শব্দমূল
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <span class="font-arabic font-bold text-primary">أَطِيعُوا</span> (আতীউ) এসেছে <strong>ত্বা-ওয়াও-আইন (<span class="font-arabic">ط - و - ع</span>)</strong> মূল থেকে।
</p>

<div class="p-5 rounded-2xl bg-card border border-border space-y-2 my-4 shadow-xs">
  <h4 class="font-bold text-foreground text-sm sm:text-base">
    শব্দমূলের প্রকৃতি ও কুরআনিক ব্যবহার:
  </h4>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    এই মূলের কেন্দ্রীয় অর্থের মধ্যে রয়েছে স্বতঃস্ফূর্তভাবে সাড়া দেওয়া, অনুগত হওয়া, আদিষ্ট বিষয় মান্য করা। কুরআনে যখন বলা হয়: <span class="font-arabic font-bold text-primary">فَاتَّقُوا اللَّهَ وَأَطِيعُونِ</span> (<em>“অতএব আল্লাহর প্রতি সচেতন থাকো এবং আমার প্রতি সাড়া দাও/আমার অনুগত হও”</em>)—সেখানে <span class="font-arabic font-bold">أَطِيعُونِ</span> (আতী‘ঊনি) সরাসরি একজন নবী/সত্তাকে নির্দেশ করছে।
  </p>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    অর্থাৎ কুরআনিক ব্যবহারে <span class="font-arabic font-bold">طاعة</span> (ত্বা‘আহ)-র অর্থকে কেবল কোনো বিমূর্ত “বার্তা”র আনুগত্যে সীমাবদ্ধ করা যায় না; বরং জীবন্ত প্রেরিত ব্যক্তিত্বের প্রতি সাড়া দেওয়াও এর অন্তর্ভুক্ত।
  </p>
</div>

<!-- Section 2: Rasul Person vs Message -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">২</span>
  رَسُول (রাসূল) কি ব্যক্তি, নাকি বার্তা?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <span class="font-arabic font-bold text-primary">رَسُول</span> (রাসূল) শব্দটি এসেছে <strong>রা-সীন-লাম (<span class="font-arabic">ر - س - ل</span>)</strong> মূল থেকে, যার অর্থ পাঠানো বা প্রেরণ করা।
</p>

<!-- 2-Col Root Distinctions -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="text-xs font-bold text-primary uppercase">رِسَالَة (রিসালাহ) — বার্তা বা বাণী</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      প্রেরিত বিষয়, বার্তা, পয়গাম বা বার্তাবহন কর্ম।
    </p>
  </div>
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="text-xs font-bold text-primary uppercase">رَسُول (রাসূল) — প্রেরিত সত্তা বা বার্তাবাহক</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      যাঁকে স্বয়ং পাঠানো হয়েছে; বার্তা বহনকারী ব্যক্তি বা বাস্তব প্রতিনিধি।
    </p>
  </div>
</div>

<!-- Ayah 7:75 Distinction Card -->
<div class="my-6 rounded-2xl border border-primary/20 bg-card p-6 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="text-xs font-bold text-primary uppercase tracking-wider">সূরা আল-আরাফ (৭:৭৫): ব্যক্তি ও বাণীর স্বাতন্ত্র্য</span>
    <span class="text-xs text-muted-foreground font-mono">নিখুঁত প্রমাণ</span>
  </div>

  <p class="text-right font-arabic text-xl text-foreground py-1" dir="rtl">
    أَتَعْلَمُونَ أَنَّ صَالِحًا مُّرْسَلٌ مِّن رَّبِّهِ ۚ قَالُوا إِنَّا بِمَا أُرْسِلَ بِهِ مُؤْمِنُونَ ۝
  </p>

  <div class="text-xs text-muted-foreground italic">
    উচ্চারণ: আ-তা‘লামূনা আন্না সালিহাম মুরসালুম মির রব্বিহ? ক্বালূ ইন্না বিমা উরসিলা বিহী মু’মিনূন।
  </div>

  <blockquote class="p-3.5 rounded-xl bg-primary/5 border-l-4 border-primary text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “তারা অহংকারীদের বলল, ‘তোমরা কি জানো যে সালেহ তার রবের পক্ষ থেকে প্রেরিত?’ তারা বলল, ‘তাঁকে যা দিয়ে প্রেরণ করা হয়েছে (<span class="font-arabic font-bold">بِمَا أُرْسِلَ بِهِ</span>), আমরা তাতেই বিশ্বাসী’।” [৭:৭৫]
  </blockquote>

  <div class="p-4 rounded-xl bg-secondary/60 text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    এখানে প্রথমে সালেহকে <strong>প্রেরিত ব্যক্তি</strong> (<span class="font-arabic font-bold">صَالِحًا مُّرْسَلٌ</span>) হিসেবে উল্লেখ করা হয়েছে; এরপর বলা হয়েছে <em>“যা দিয়ে তাঁকে প্রেরণ করা হয়েছে”</em> (<span class="font-arabic font-bold">بِمَا أُرْسِلَ بِهِ</span>)। অর্থাৎ প্রেরিত ব্যক্তি এবং প্রেরিত বার্তা দুটি স্বতন্ত্র ধারণা। কুরআন এই ব্যবহারকে সর্বদা নিখুঁত ও প্রসঙ্গনির্ভর রেখেছে।
  </div>
</div>

<!-- Section 3: Rasul & Balagh -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৩</span>
  রাসূল ও আল-বালাগ (الْبَلَاغ): পৌঁছে দেওয়ার ঐশী আমানত
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনে স্পষ্ট ঘোষণা এসেছে:
</p>

<div class="p-5 rounded-2xl bg-card border border-border space-y-2 my-4 shadow-xs">
  <p class="text-right font-arabic text-xl text-primary" dir="rtl">
    مَّا عَلَى الرَّسُولِ إِلَّا الْبَلَاغُ
  </p>
  <div class="text-xs text-muted-foreground italic">উচ্চারণ: মা ‘আলার-রাসূলি ইল্লাল-বালাগ (সূরা আল-মায়িদা ৫:৯৯)</div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    “রাসূলের ওপর কেবল দায়িত্ব পৌঁছিয়ে দেওয়া ছাড়া আর কিছুই নেই।” এখানে <span class="font-arabic font-bold">الرَّسُول</span> (প্রেরিত সত্তা) এবং <span class="font-arabic font-bold">الْبَلَاغ</span> (বার্তা পৌঁছে দেওয়ার কার্য) পৃথক। অতএব ‘রাসূল’ শব্দের অর্থকে জোর করে সর্বত্র কেবল নির্জীব ‘বার্তা’ বলে দেওয়া কুরআনের কাঠামোর সাথে সামঞ্জস্যপূর্ণ নয়।
  </p>
</div>

<!-- Section 4: Ulil-Amr Etymology Correction -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৪</span>
  أُولِي الْأَمْرِ (উলিল-আমর): শব্দটির প্রকৃত গঠন ও ব্যুৎপত্তি সংশোধন
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে একটি গুরুতর ভাষাগত বিভ্রান্তির নিরসন করা অপরিহার্য:
</p>

<!-- Critical Linguistic Correction Box -->
<div class="p-5 sm:p-6 rounded-2xl bg-card border-2 border-primary/30 space-y-4 my-6 shadow-sm">
  <div class="flex items-center gap-2 text-primary font-bold text-base">
    <span>⚠️</span> মৌলিক ভাষাতাত্ত্বিক সংশোধন: أُولِي বনাম أَوَّل
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    অনেকে ভুলবশত দাবি করেন যে <span class="font-arabic font-bold">أُولِي</span> (উলি) শব্দটি <span class="font-arabic font-bold">أَوَّل</span> (আওয়াল — প্রথম) থেকে এসেছে এবং উলিল-আমর মানে “প্রথম নির্দেশ”। <strong>ভাষাতাত্ত্বিকভাবে এই দাবি সম্পূর্ণ ভুল।</strong>
  </p>
  <ul class="space-y-2 text-xs sm:text-sm font-serif pl-2">
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">•</span>
      <div>
        <strong class="text-foreground">أُولِي (উলি):</strong> এটি <span class="font-arabic font-bold text-primary">أُولُو / أُولِي</span> (উলু/উলি)-এর রূপ, যার অর্থ <strong>“অধিকারীগণ”, “কর্তৃপক্ষ” বা “যাঁরা কোনো বিষয়ের সঙ্গে সম্পৃক্ত”</strong>।
      </div>
    </li>
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">•</span>
      <div>
        <strong class="text-foreground">الْأَمْر (আল-আমর):</strong> এসেছে <span class="font-arabic font-bold text-primary">أ - م - ر</span> মূল থেকে, যার অর্থ প্রসঙ্গভেদে: নির্দেশ, আদেশ, ব্যাপার, বিষয়, কার্য বা যৌথ সিদ্ধান্ত।
      </div>
    </li>
  </ul>
  <div class="p-3 rounded-xl bg-primary/10 text-xs sm:text-sm font-serif text-primary font-medium">
    সুতরাং <span class="font-arabic font-bold">أُولِي الْأَمْرِ</span>-এর আক্ষরিক অর্থ হলো: <strong>“বিষয়ের অধিকারীগণ / কর্তৃত্ব ও সিদ্ধান্তের অধিকারী ব্যক্তিবর্গ”</strong>। এটিকে কখনোই “প্রথম বা মৌলিক নির্দেশ” বলা ব্যাকরণসম্মত নয়।
  </div>
</div>

<!-- Section 5: Amr across Quran -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৫</span>
  কুরআনে أَمْر (আমর)-এর সামগ্রিক ব্যপ্তি
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  ‘আমর’ শব্দটি কুরআনে কেবল মানুষের প্রশাসনিক আদেশ বোঝাতে আসেনি; এটি মহাজাগতিক ও ঐশী সিদ্ধান্তের ক্ষেত্রেও ব্যবহৃত হয়েছে:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">সূরা আল-আরাফ ৭:৫৪</span>
    <p class="text-right font-arabic text-base" dir="rtl">أَلَا لَهُ الْخَلْقُ وَالْأَمْرُ</p>
    <div class="text-xs text-muted-foreground italic">আলা লাহু আল-খালকু ওয়াল-আমর</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">“জেনে রাখো, সৃষ্টি এবং কর্তৃত্বময় নির্দেশ কেবল তাঁরই।”</p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">সূরা হূদ ১১:১২৩</span>
    <p class="text-right font-arabic text-base" dir="rtl">وَإِلَيْهِ يُرْجَعُ الْأَمْرُ كُلُّهُ</p>
    <div class="text-xs text-muted-foreground italic">ওয়া ইলাইহি ইউরজা‘উল আমরু কুল্লুহ</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">“এবং সমস্ত বিষয় ও কর্তৃত্ব তাঁরই দিকে প্রত্যাবর্তিত হয়।”</p>
  </div>
</div>

<!-- Section 6: Why Dispute Returns Only to Allah & Rasul -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৬</span>
  বিরোধ দেখা দিলে কোথায় ফিরতে বলা হয়েছে? উলিল-আমরের অনুপস্থিতি
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আন-নিসা ৪:৫৯-এর পরবর্তী নির্দেশটি এই আয়াতের সবচেয়ে গভীর রাজনৈতিক ও আধ্যাত্মিক সীমানা নির্ধারণ করে দেয়:
</p>

<!-- Returning Clause Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="text-xs font-bold text-primary uppercase tracking-wider">বিরোধ মীমাংসার চূড়ান্ত আদালত</span>
    <span class="text-xs text-muted-foreground font-mono">৪:৫৯ (দ্বিতীয়াংশ)</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl text-foreground py-2" dir="rtl">
    فَإِن تَنَازَعْتُمْ فِي شَيْءٍ فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ফাইং তানাযা‘তুম ফী শাই’ইন ফারুদ্দূহু ইলাল্লাহি ওয়ার-রাসূল।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “অতঃপর কোনো বিষয়ে তোমাদের মধ্যে মতভেদ বা বিরোধ সৃষ্টি হলে, তা আল্লাহ ও রাসূলের দিকে ফিরিয়ে দাও।”
  </blockquote>

  <!-- Decisive Takeaway Box -->
  <div class="p-4 rounded-xl bg-secondary/70 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed space-y-2">
    <h5 class="font-bold text-primary flex items-center gap-1.5">
      <span>⚖️</span> সর্বোচ্চ প্রাতিষ্ঠানিক সীমানা:
    </h5>
    <p>
      বিরোধের চূড়ান্ত মীমাংসার ক্ষেত্রে কুরআন <strong>উলিল-আমর</strong>-এর কাছে ফিরিয়ে দেওয়ার নির্দেশ দেয়নি! ফিরিয়ে দিতে বলেছে কেবল: <strong>আল্লাহ এবং রাসূলের কাছে</strong> (<span class="font-arabic font-bold text-primary">إِلَى اللَّهِ وَالرَّسُولِ</span>)।
    </p>
    <p>
      অর্থাৎ উলিল-আমর (কর্তৃপক্ষ/নেতৃত্ব) যত বড় ক্ষমতাবানই হোক না কেন, মতবিরোধের চূড়ান্ত মানদণ্ড কোনো মানবীয় ক্ষমতা নয়; বরং পরম ঐশী বিধান ও রাসূলের আদর্শিক কাঠামো। উলিল-আমরের প্রতি আনুগত্য নিঃশর্ত নয়; তা আল্লাহ ও রাসূলের দেওয়া ফ্রেমওয়ার্কের অধীন।
    </p>
  </div>
</div>

<!-- Section 7: Prophet Cannot Claim Independent Lordship -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৭</span>
  নবী নিজের জন্য আলাদা কোনো ধর্মাধিকার দাবি করেন না
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আলে ইমরানের ৭৯ নম্বর আয়াতটি এই ভারসাম্যকে চিরন্তন রূপ দিয়েছে:
</p>

<!-- Ayah 3:79 Card -->
<div class="my-6 rounded-2xl border border-primary/20 bg-card p-6 shadow-xs space-y-4">
  <p class="text-right font-arabic text-xl leading-loose text-foreground py-1" dir="rtl">
    مَا كَانَ لِبَشَرٍ أَن يُؤْتِيَهُ اللَّهُ الْكِتَابَ وَالْحُكْمَ وَالنُّبُوَّةَ ثُمَّ يَقُولَ لِلنَّاسِ كُونُوا عِبَادًا لِّي مِن دُونِ اللَّهِ وَلَٰكِن كُونُوا رَبَّانِيِّينَ بِمَا كُنتُمْ تُعَلِّمُونَ الْكِتَابَ وَبِمَا كُنتُمْ تَدْرُسُونَ ۝
  </p>
  <div class="text-xs text-muted-foreground italic">উচ্চারণ: মা কানা লিবাশারিন আইঁ ইউ’তিয়াহুল্লাহুল-কিতাবা ওয়াল-হুকমা ওয়ান-নুবুওয়াতা ছুম্মা ইয়াকূলা লিন্নাসি কূনূ ‘ইবাদাল লী মিন দূনিল্লাহি... (৩:৭৯)</div>
  <blockquote class="p-3.5 rounded-xl bg-primary/5 border-l-4 border-primary text-xs sm:text-sm font-serif text-foreground/90 font-medium leading-relaxed">
    “আল্লাহ যাকে কিতাব, বিচারিক প্রজ্ঞা ও নবুয়ত দিয়েছেন, এমন কোনো মানুষের পক্ষে এটা শোভনীয় নয় যে সে মানুষকে বলবে: ‘তোমরা আল্লাহকে বাদ দিয়ে আমার দাসত্ব করো’; বরং সে বলবে: ‘তোমরা কিতাব শিক্ষা দেওয়া ও অধ্যয়ন করার কারণে কিতাবনিষ্ঠ (রব্বানিয়্যীন) হও’।” [৩:৭৯]
  </blockquote>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    নবী কখনোই আল্লাহর বিকল্প নন। তাঁর পরিচয়ই হলো তিনি <strong>আল্লাহর রাসূল</strong> (<span class="font-arabic font-bold text-primary">رَسُولُ اللَّهِ</span>)। তাঁর আনুগত্য মূলত আল্লাহরই নির্দেশের মূর্ত প্রতিফলন।
  </p>
</div>

<!-- Section 8: Uswatun Hasanah & Siratillah -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৮</span>
  উসওয়াতুন হাসানাহ ও সিরাতিল্লাহ: রাসূলের জীবন্ত আদর্শ
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আল-আহযাব ৩৩:২১-এ বলা হয়েছে: <span class="font-arabic font-bold text-primary">لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ</span> (<em>“তোমাদের জন্য আল্লাহর রাসূলে রয়েছে সর্বোত্তম অনুপম আদর্শ”</em>)। রাসূল আল্লাহর পথ থেকে বিচ্ছিন্ন কোনো স্বাধীন কর্তৃপক্ষ নন। সূরা আশ-শূরা ৪২:৫২-৫৩ আয়াতে স্পষ্ট করা হয়েছে:
</p>

<blockquote class="p-4 rounded-xl bg-card border-l-4 border-primary text-xs sm:text-sm font-serif text-foreground/90 space-y-1">
  <p class="text-right font-arabic text-lg text-primary" dir="rtl">وَإِنَّكَ لَتَهْدِي إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ ۝ صِرَاطِ اللَّهِ</p>
  <div><strong>অর্থ:</strong> “নিশ্চয়ই তুমি সরল পথে পরিচালিত করো—আল্লাহর পথে।” [৪২:৫২-৫৩]</div>
</blockquote>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অর্থাৎ রাসূলের পথই হলো আল্লাহর পথ; বার্তা ও বাহক এখানে এক অবিভাজ্য পরম ঐক্যে মিলিত।
</p>

<!-- Section 9: Comparison Matrix Table -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৯</span>
  ৪:৫৯ আয়াতের শব্দমূল ও ব্যাকরণিক বিন্যাস মেট্রিক্স
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আয়াতের পরিভাষাগুলো, ব্যাকরণগত অবস্থান এবং তাদের ভাষাতাত্ত্বিক তাৎপর্যের সারসংক্ষেপ:
</p>

<!-- Table 1: Matrix -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
  <div class="bg-muted/60 px-5 py-3 border-b border-border">
    <h3 class="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span>📊</span> ছক ১: সূরা আন-নিসা ৪:৫৯-এর তুলনামূলক ভাষাতাত্ত্বিক বিশ্লেষণ
    </h3>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse">
      <thead>
        <tr class="border-b border-border bg-muted/30">
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/5">শব্দ / পদ</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/5">মূল ধাতু (Root)</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">ব্যাকরণিক বৈশিষ্ট্য</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/3">কুরআনিক ও প্রায়োগিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">أَطِيعُوا (আতীউ)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ط - و - ع</td>
          <td class="p-3 sm:p-4 text-muted-foreground">আমর (আজ্ঞাসূচক বহুবচন ক্রিয়া)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">স্বতঃস্ফূর্ত আনুগত্য ও ইতিবাচক সাড়া প্রদান। আল্লাহ ও রাসূলের ক্ষেত্রে দুবার স্বতন্ত্রভাবে ব্যবহৃত।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">الرَّسُول (আর-রাসূল)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ر - س - ل</td>
          <td class="p-3 sm:p-4 text-muted-foreground">ইসমে ফায়েল / সিফাত المشبهة</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">আল্লাহর পক্ষ থেকে প্রেরিত জীবন্ত সত্তা, যিনি সুস্পষ্ট বার্তা (আল-বালাগ) বহন করেন।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">أُولِي (উলি)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">أ و ل (উলি/উলু)</td>
          <td class="p-3 sm:p-4 text-muted-foreground">বহুবচন সংযোজক বিশেষ্য (মضاف)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">‘অধিকারীগণ’ বা ‘কর্তৃপক্ষ’। এটি কখনোই ‘আওয়াল’ (প্রথম) নয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">الْأَمْر (আল-আমর)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">أ - م - ر</td>
          <td class="p-3 sm:p-4 text-muted-foreground">মুদাফ ইলাইহ (বিশেষ্য)</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">যৌথ বিষয়, শাসনকার্য, সামাজিক সিদ্ধান্ত বা কর্তৃত্বাধীন দায়িত্ব।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">فَرُدُّوهُ (ফারুদ্দূহু)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ر - د - د</td>
          <td class="p-3 sm:p-4 text-muted-foreground">ফিরিয়ে দেওয়ার আদেশসূচক ক্রিয়া</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">বিরোধ নিষ্পত্তির ভার কেবল আল্লাহ ও রাসূলের উপর ন্যস্ত; এখানে উলিল-আমরের নাম বাদ রাখা হয়েছে।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 10: 4:82 Filter & Grand Conclusion -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">১০</span>
  তাদাব্বুর এবং ৪:৮২ আয়াতের কষ্টিপাথর
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনের যেকোনো পরিভাষা ও আয়াত বোঝার ক্ষেত্রে পরম ঐশী নির্দেশ হলো সূরা আন-নিসা ৪:৮২:
</p>

<!-- 4:82 Benchmark Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ চিরন্তন মূলনীতি: সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাদাব্বুর ও অবৈপরীত্য</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> আফালা ইয়াতাদাব্বারূনাল-কুরআন। ওয়া লাও কানা মিন ‘ইনদি গাইরিল্লাহি লাওয়াজাদূ ফীহি ইখতিলাফান কাছীরা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তাভাবনা করে না? আর এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে এতে তারা অবশ্যই অনেক বৈপরীত্য পেত।” [৪:৮২]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <span class="font-arabic font-bold text-primary">يَتَدَبَّرُونَ</span> এসেছে <strong>দা-বা-রা (<span class="font-arabic">د - ب - ر</span>)</strong> মূল থেকে, যার অর্থ কোনো বিষয়ের গভীর শিকড়, পরিণতি ও সামগ্রিক অভ্যন্তরীণ সংযোগ অনুধাবন করা। প্রচলিত অনুবাদ গ্রহণ করাই শেষ কথা নয়, আবার তাকে জোর করে উড়িয়ে দেওয়াও উদ্দেশ্য নয়; আসল সাধনা হলো মূল শব্দের কাছে ফেরা।
</p>

<!-- Grand Conclusion Box -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4">
  <div class="text-2xl">🌟</div>
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    উপসংহার: অনুবাদের উর্ধ্বে কুরআনের নিজস্ব মানদণ্ড
  </h3>
  <blockquote class="text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “কুরআনের ভাষাকে কুরআনের ভাষার মধ্যেই পরীক্ষা করলে অনুবাদের ওপর অতিরিক্ত নির্ভরশীলতা কমে এবং পাঠকের সামনে মূল বক্তব্যের স্তরগুলো ধীরে ধীরে উন্মুক্ত হয়। অনুবাদ মানুষের ক্ষুদ্র প্রয়াস হতে পারে, কিন্তু স্বয়ং কুরআনই হলো আমাদের চূড়ান্ত মানদণ্ড।”
  </blockquote>
  <div class="pt-2">
    <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-muted-foreground">
      <span>✍️ লেখক ও গবেষক:</span>
      <strong class="text-foreground">আলম এম.</strong>
    </div>
  </div>
</div>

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
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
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
    ...newArticleMeta,
    cover_image_url: null,
    content_bn: CONTENT_BN,
    content_en: null
  };

  function replaceOrAppendArticle(filePath, slug, articleObj, arrayHeader) {
    let fileContent = fs.readFileSync(filePath, 'utf8');
    const formattedObj = JSON.stringify(articleObj, null, 2);

    if (fileContent.includes(`"slug": "${slug}"`)) {
      console.log(`Article ${slug} already exists in ${path.basename(filePath)}, replacing...`);
      const slugIndex = fileContent.indexOf(`"slug": "${slug}"`);
      const startBrace = fileContent.lastIndexOf('{', slugIndex);
      let depth = 0;
      let inString = false;
      let escape = false;
      let endBrace = -1;
      for (let i = startBrace; i < fileContent.length; i++) {
        const c = fileContent[i];
        if (escape) { escape = false; continue; }
        if (c === '\\') { escape = true; continue; }
        if (c === '"') { inString = !inString; continue; }
        if (!inString) {
          if (c === '{') depth++;
          else if (c === '}') {
            depth--;
            if (depth === 0) {
              endBrace = i;
              break;
            }
          }
        }
      }

      if (endBrace !== -1) {
        let replaceEnd = endBrace + 1;
        let hasComma = false;
        while (replaceEnd < fileContent.length && (fileContent[replaceEnd] === ' ' || fileContent[replaceEnd] === '\t')) {
          replaceEnd++;
        }
        if (fileContent[replaceEnd] === ',') {
          hasComma = true;
          replaceEnd++;
        }
        const before = fileContent.slice(0, startBrace);
        const after = fileContent.slice(replaceEnd);
        fileContent = before + formattedObj + (hasComma ? ',' : '') + after;
        fs.writeFileSync(filePath, fileContent, 'utf8');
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
      console.log(`✅ Appended to ${path.basename(filePath)}`);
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
  const migrationPath = path.resolve('supabase/migrations/20261001040000_insert_rasul_ulil_amr_article.sql');
  const sqlContent = `-- Migration: Insert Research Article "রাসূল, উলিল-আমর এবং আনুগত্য: সূরা আন-নিসা ৪:৫৯-এর ভাষাগত পাঠ" by Alam M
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

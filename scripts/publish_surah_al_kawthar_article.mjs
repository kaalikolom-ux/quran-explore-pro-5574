import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// Parse .env manually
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

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const articleId = "e6f7c8d9-1234-4567-89ab-cdef01234567";
const articleSlug = "surah-al-kawthar-abundance-endowments-development";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "সূরা আল-কাউসার: প্রাচুর্য, প্রাপ্তি ও তার বিকাশ";
const titleEn = "Surah Al-Kawthar: Abundance, Endowments, and Their Development";

const excerptBn = "সূরা আল-কাউসারের ৩টি আয়াত কেবল সংক্ষিপ্ত একটি সূরা নয়, বরং প্রাপ্তি শনাক্তকরণ ও মানব সক্ষমতার বিকাশের এক গভীর কসমিক নকশা। কাউসার (الكوثر), সালাত (الصلاة), নাহর (وانحر), শানী (شانئ) ও আবতার (الأবتر)—শব্দমূলের ভাষাতাত্ত্বিক বিশ্লেষণ ও জীবনমুখী প্রয়োগ। আলম এম.-এর এক অনুসন্ধানী পাঠ।";
const excerptEn = "Surah Al-Kawthar’s three concise verses offer a profound framework of divine endowment, purposeful action, and human development. A root-level linguistic study of Al-Kawthar, Salat, Nahar, Shani, and Al-Abtar by Alam M, deconstructing conventional limits.";

const authorData = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryQuranic = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "Quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
  sort_order: 2,
  is_restricted: false,
  show_in_menu: true
};

const categoryResearch = {
  id: "e5a19d08-41fb-489d-905e-88c9f52a71b2",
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
  "সূরা আল-কাউসার",
  "কাউসার",
  "সালাত",
  "নাহর",
  "আবতার",
  "ভাষাতত্ত্ব",
  "আলম এম."
];

// Rich HTML Bengali Content
const richHtmlContentBn = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের কোনো একটি আয়াত পড়ার সময় প্রচলিত অনুবাদটুকুকেই কি চিন্তার শেষ সীমা ধরে নিতে হবে? নাকি একটি শব্দের মূল, তার ব্যবহার, বাক্যের সঙ্গে তার সম্পর্ক এবং পুরো কুরআনিক প্রসঙ্গ বিবেচনা করলে আরও বিস্তৃত অর্থের দরজা খুলে যেতে পারে?”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  সূরা আল-কাউসারের মাত্র তিনটি আয়াত এই মৌলিক প্রশ্নটি আমাদের সামনে আনে। সূরাটি অত্যন্ত সংক্ষিপ্ত, কিন্তু এর শব্দগুলোর পারস্পরিক সম্পর্ক নিয়ে চিন্তা করলে বক্তব্যটি আরও গভীরভাবে পর্যবেক্ষণ করার এক অনন্য সুযোগ তৈরি হয়। বিশেষ করে <strong>কাউসার (الكوثر), সালাত (الصلاة), নাহর (وانحر), শানী (شانئ), এবং আবতার (الأبتر)</strong> শব্দগুলোকে পাশাপাশি রেখে পাঠ করলে সূরাটির বক্তব্যকে কেবল প্রচলিত অনুবাদের গণ্ডিতে সীমাবদ্ধ না রেখে সামগ্রিক কুরআনিক জীবনাদর্শের আলোকে পরীক্ষা করা যায়।
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>পদ্ধতিগত দৃষ্টিভঙ্গি:</strong> সূরা আল-কাউসার নিছক একটি ঐতিহাসিক সান্ত্বনামূলক বার্তা নয়; এটি প্রতিটি মানুষের জন্য তার অন্তর্জগতের সুপ্ত ঐশ্বর্য ও সামর্থ্য শনাক্তকরণ এবং তা রবের উদ্দেশ্যে আত্মনিবেদিতভাবে বিকশিত করার এক বৈপ্লবিক জীবনদর্শন।
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: প্রথম আয়াত: কাউসার কী? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. প্রথম আয়াত: কাউসার কী?</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ১ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-কাউসার (১০৮:১)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Innā a‘ṭaynāka al-kawthar
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “নিশ্চয়ই আমরা তোমাকে আল-কাউসার দিয়েছি।”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে মূল শব্দ <strong>الْكَوْثَرَ (আল-কাউসার)</strong>। আরবি ব্যাকরণ ও ভাষাতত্ত্বের মানদণ্ডে এই শব্দটির গঠন অত্যন্ত তাৎপর্যপূর্ণ:
  </p>

  <!-- 2-Column Linguistic Root Analysis -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- কার্ড ১: ك و ث ر -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ك و ث ر (k-w-th-r)</span>
        <h3 class="text-base font-bold font-serif text-foreground">الْكَوْثَر — প্রাচুর্যের রূপ</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এই মূলের সঙ্গে অধিকতা, প্রাচুর্য, ব্যাপকতা এবং অফুরন্ত পরিমাণের ধারণা ওতপ্রোতভাবে যুক্ত। <em>কাউসার</em> শব্দটি <strong>فَوْعَل (ফাও‘আল)</strong> ধাঁচের একটি রূপ হিসেবে ব্যবহৃত হয়েছে:
      </p>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li>মূল অর্থের ভেতর প্রাচুর্যের মাত্রা ও গভীরতা প্রকাশ করে</li>
        <li>কোনো একটি খণ্ডিত বস্তুতে সীমাবদ্ধ নয়</li>
        <li>অফুরন্ত কল্যাণ, প্রজ্ঞা ও সামগ্রিক প্রাচুর্যের প্রতীক</li>
      </ul>
    </div>

    <!-- কার্ড ২: ع ط و / ع ط ي -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ع ط و / ع ط ي</span>
        <h3 class="text-base font-bold font-serif text-foreground">أَعْطَيْنَاكَ — প্রদান ও প্রাপ্তি</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এর অর্থ দেওয়া, দান করা, অর্পণ করা। আয়াতে দুটি অংশ দৃশ্যমান:
      </p>
      <ul class="space-y-1.5 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li><strong>أَعْطَيْنَا (আ‘তাইনা):</strong> আমরা দিয়েছি (পরম দাতার অঙ্গীকার)</li>
        <li><strong>كَ (কা):</strong> তোমাকে (সুনির্দিষ্ট প্রাপক)</li>
        <li>অর্থাৎ কাউসার এমন এক বাস্তবতা যা ইতিমধ্যেই <em>প্রাপ্ত</em> হয়েছে</li>
      </ul>
    </div>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2">
      <span>🔍</span>
      <span>প্রাপ্তি শনাক্তকরণের আত্মজিজ্ঞাসা</span>
    </h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানে আয়াত পাঠকারী নিজের দিকেও একটি প্রশ্ন ফিরিয়ে দিতে পারে: <em>মানুষকে কী দেওয়া হয়েছে?</em> তার মেধা, জ্ঞান, বিশেষ অনুভূতি, দীর্ঘ অভিজ্ঞতা, অন্তর্নিহিত সামর্থ্য কিংবা কোনো বিশেষ ক্ষেত্রে সক্ষমতা কি তার প্রাপ্তির অংশ নয়?
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এই দৃষ্টিতে <em>কাউসার</em>কে প্রাচুর্যের একটি ব্যাপক ধারণা হিসেবে পড়লে আয়াতটি কেবল একটি ঐতিহাসিক ঘটনা হিসেবে অতীতের ফ্রেমে সীমাবদ্ধ থাকে না। বরং <strong>নিজের ভেতরের প্রাপ্তিকে শনাক্ত করা এবং তার যথাযথ বিকাশের প্রশ্ন</strong> সরাসরি জীবন্ত হয়ে ওঠে।
    </p>
  </div>

  <!-- ৪টি কলামে বিভিন্ন মানুষের কাউসার -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">🩺</div>
      <div class="font-bold text-sm text-foreground">চিকিৎসকের কাউসার</div>
      <div class="text-xs text-muted-foreground font-serif">রোগ নিরাময়ের বিশেষ প্রজ্ঞা ও সেবা করার সক্ষমতা</div>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">📚</div>
      <div class="font-bold text-sm text-foreground">শিক্ষকের কাউসার</div>
      <div class="text-xs text-muted-foreground font-serif">জ্ঞান উন্মোচন ও শিক্ষাদানের সহজাত নৈপুণ্য</div>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">💼</div>
      <div class="font-bold text-sm text-foreground">উদ্যোক্তার কাউসার</div>
      <div class="text-xs text-muted-foreground font-serif">সম্পদ সৃষ্টি, সততা ও কর্মসংস্থানের দক্ষতা</div>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">🏡</div>
      <div class="font-bold text-sm text-foreground">গৃহিণীর কাউসার</div>
      <div class="text-xs text-muted-foreground font-serif">পরিবার পরিচালনা, স্নেহ ও মানসিক সুরক্ষা দান</div>
    </div>
  </div>

  <div class="my-4 p-4 rounded-xl bg-primary/10 border-l-4 border-primary text-foreground font-serif text-base sm:text-lg font-medium text-center">
    “আমাকে কী দেওয়া হয়েছে? আমার মধ্যে কী সুপ্ত আছে? আমি কোন ক্ষেত্রে অনন্য?”
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: দ্বিতীয় আয়াত: প্রাপ্তির সঙ্গে সম্পর্ক -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. দ্বিতীয় আয়াত: প্রাপ্তির সঙ্গে সম্পর্ক</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-কাউসার (১০৮:২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      فَصَلِّ لِرَبِّكَ وَانْحَرْ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Fa-ṣalli li-rabbika wanḥar
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “অতএব তোমার রবের জন্য সালাত প্রতিষ্ঠা করো এবং নাহর করো।”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে দুটি অতীব তাৎপর্যপূর্ণ শব্দ উপস্থিত: <strong>فَصَلِّ (ফাসাল্লি)</strong> এবং <strong>وَانْحَرْ (ওয়ানহার)</strong>।
  </p>

  <!-- 2-Column Analysis: সালাত ও নাহর -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- কার্ড ১: সালাত -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ص ل و (ṣ-l-w)</span>
        <h3 class="text-base font-bold font-serif text-foreground">সালাত — সংযোগ ও নিবেদন</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <em>সালাত</em> শব্দের অর্থ নিয়ে কুরআনিক ব্যবহারের সামগ্রিক প্রেক্ষাপটে চিন্তা করা প্রয়োজন। প্রচলিত অনুবাদে এটি সচরাচর “নামাজ” বা “প্রার্থনা” হিসেবে অনূদিত হয়।
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        কিন্তু আয়াতে বিশেষভাবে লক্ষণীয়: <strong>لِرَبِّكَ (লি-রব্বিকা)</strong> — <em>“তোমার রবের জন্য / তোমার রবের উদ্দেশ্যে”</em>। অর্থাৎ সালাতকে সরাসরি পালনকর্তা রবের সত্তা ও তাঁর উদ্দেশ্য সাধনের সঙ্গে সংযুক্ত করা হয়েছে।
      </p>
    </div>

    <!-- কার্ড ২: নাহর -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ن ح ر (n-ḥ-r)</span>
        <h3 class="text-base font-bold font-serif text-foreground">নাহর — বক্ষ উন্মোচন ও উৎসর্গ</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>وَانْحَرْ (ওয়ানহার)</strong> শব্দটি <em>نحر</em> মূল থেকে এসেছে। এর সঙ্গে গলা, কণ্ঠদেশ বা বুকের সম্মুখভাগের ধারণা এবং কোনো কিছুকে দৃঢ়তার সাথে উৎসর্গ করার অনুষঙ্গ যুক্ত।
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        প্রচলিত অনুবাদে একে সাধারণত “কুরবানি করো” বলা হলেও শব্দটির ধাতুগত অর্থ, অহং বিসর্জন ও সার্বিক জীবন-সামর্থ্যকে আল্লাহর উদ্দেশ্যে অকুতোভয়ে নিবেদন করার গভীর অর্থ রয়েছে।
      </p>
    </div>
  </div>

  <!-- সমন্বিত তিনটি স্তর -->
  <div class="p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4">
    <h3 class="text-base font-bold font-serif text-foreground">তিনটি আয়াতের পারস্পরিক সংযোগসূত্র:</h3>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
      <div class="p-3 rounded-xl bg-background border border-border/80">
        <span class="text-xs font-bold text-primary block mb-1">প্রথম আয়াত</span>
        <span class="text-sm font-semibold text-foreground">কাউসার দেওয়া হয়েছে</span>
        <span class="text-xs text-muted-foreground block mt-1">(ঐশ্বরিক প্রাপ্তি)</span>
      </div>
      <div class="p-3 rounded-xl bg-background border border-border/80">
        <span class="text-xs font-bold text-primary block mb-1">দ্বিতীয় আয়াত</span>
        <span class="text-sm font-semibold text-foreground">রবের জন্য সালাত ও নাহর</span>
        <span class="text-xs text-muted-foreground block mt-1">(প্রতিক্রিয়া ও আত্মনিয়োগ)</span>
      </div>
      <div class="p-3 rounded-xl bg-background border border-border/80">
        <span class="text-xs font-bold text-primary block mb-1">তৃতীয় আয়াত</span>
        <span class="text-sm font-semibold text-foreground">শানীই হবে আবতার</span>
        <span class="text-xs text-muted-foreground block mt-1">(বিচ্ছিন্নতার অনিবার্য পরিণতি)</span>
      </div>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: তৃতীয় আয়াত: শানী ও আবতার -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. তৃতীয় আয়াত: শানী ও আবতার</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৩ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-কাউসার (১০৮:৩)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Inna shāni'aka huwa al-abtar
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “নিশ্চয়ই তোমার শানীই (বিদ্বেষ পোষণকারীই) আল-আবতার (শিকড়ছেঁড়া ও বিচ্ছিন্ন)।”
      </p>
    </div>
  </div>

  <!-- 2-Column Root Analysis: শানী ও আবতার -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- কার্ড ১: শানী -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ش ن أ (sh-n-a)</span>
        <h3 class="text-base font-bold font-serif text-foreground">شَانِئَكَ — বিদ্বেষী ও বিরূপ পক্ষ</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এই মূলের মৌলিক অর্থের সঙ্গে বিরাগ, তীব্র ঈর্ষা, বিদ্বেষ বা অন্ধ বিরূপতার ধারণা যুক্ত। <strong>شَانِئ (শানী')</strong> হলো এমন এক সত্তা যার চালিকাশক্তি হলো অন্ধ ঘৃণা ও অহংকার।
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        কুরআনে অন্যান্য ক্ষেত্রে সাধারণ বিরোধিতার জন্য <em>আদুউ (عدو)</em> ব্যবহৃত হলেও এখানে সুনির্দিষ্টভাবে <strong>শানী</strong> বলা হয়েছে—যার ভেতর অহমিকাপ্রসূত হিংসা কাজ করে।
      </p>
    </div>

    <!-- কার্ড ২: আবতার -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ب ت ر (b-t-r)</span>
        <h3 class="text-base font-bold font-serif text-foreground">الْأَبْتَر — কর্তিত ও শিকড়হীন</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এই মূলের কেন্দ্রীয় অর্থ হলো কেটে দেওয়া, বিচ্ছিন্ন করা, কর্তন করা বা ধারাবাহিকতা নিঃশেষ হওয়া।
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <em>আবতার</em>কে কেবল “পুত্রহীন/নির্বংশ” হিসেবে সীমাবদ্ধ রাখলে শব্দটির আসল ধাতুগত ব্যাপকতা হারিয়ে যায়। সত্যের সঙ্গে সম্পর্কহীন এবং হিংসায় লিপ্ত ব্যক্তিই মূলত মহাজাগতিক অস্তিত্বের ধারা থেকে <strong>বিচ্ছিন্ন ও শিকড়হীন</strong> হয়ে পড়ে।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: তিনটি আয়াতকে একসঙ্গে পড়া -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. তিনটি আয়াতকে একসঙ্গে পড়া: ধারাবাহিক কার্যকারণ</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরাটিকে বিচ্ছিন্ন তিনটি খণ্ডে না দেখে যদি এক অখণ্ড ধারাবাহিকতায় পাঠ করা হয়, তবে এর লজিক্যাল স্থাপত্য এমনভাবে উন্মোচিত হয়:
  </p>

  <!-- Flow Steps Box -->
  <div class="my-6 p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4">
    <div class="flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="flex-1 w-full p-4 rounded-xl bg-card border border-border/80 text-center space-y-1">
        <div class="text-xs uppercase font-bold text-primary">ধাপ ১: ঐশ্বরিক প্রাপ্তি</div>
        <div class="font-arabic text-lg font-semibold text-foreground">إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ</div>
        <div class="text-xs text-muted-foreground">আমরা তোমাকে কাউসার দিয়েছি</div>
      </div>
      
      <div class="text-primary text-xl font-bold">↓</div>

      <div class="flex-1 w-full p-4 rounded-xl bg-card border border-border/80 text-center space-y-1">
        <div class="text-xs uppercase font-bold text-primary">ধাপ ২: দায়িত্ব ও নিবেদন</div>
        <div class="font-arabic text-lg font-semibold text-foreground">فَصَلِّ لِرَبِّكَ وَانْحَرْ</div>
        <div class="text-xs text-muted-foreground">অতএব রবের জন্য সালাত ও নাহর করো</div>
      </div>

      <div class="text-primary text-xl font-bold">↓</div>

      <div class="flex-1 w-full p-4 rounded-xl bg-card border border-border/80 text-center space-y-1">
        <div class="text-xs uppercase font-bold text-primary">ধাপ ৩: বিরোধীর পরিণতি</div>
        <div class="font-arabic text-lg font-semibold text-foreground">إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ</div>
        <div class="text-xs text-muted-foreground">তোমার বিদ্বেষীই মূলত কর্তিত ও বিচ্ছিন্ন</div>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে প্রথম আয়াতে <strong>প্রাপ্তি</strong>, দ্বিতীয় আয়াতে সেই প্রাপ্তির <strong>সঠিক ব্যবহার ও দায়বদ্ধতা</strong>, এবং তৃতীয় আয়াতে <strong>বিদ্বেষীদের অনিবার্য দেউলিয়াত্ব</strong> এক নিবিড় শৃঙ্খলে বিন্যস্ত।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: কাউসার: শুধু প্রাপ্তি নয়, প্রাপ্তির ব্যবহারও -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. কাউসার: শুধু প্রাপ্তি নয়, প্রাপ্তির ব্যবহারও</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    প্রাচুর্য থাকা এবং সেই প্রাচুর্যকে যথার্থভাবে কাজে লাগানো কখনো এক বিষয় নয়। একজন মানুষের বিশাল জ্ঞান থাকতে পারে, কিন্তু সে তা সমাজের কল্যাণে ব্যবহার না-ও করতে পারে। কারও অনন্য দক্ষতা থাকতে পারে, কিন্তু হীনমন্যতার কারণে সে নিজেই হয়তো তা উপলব্ধি করতে পারেনি।
  </p>

  <!-- ফায়ের ভূমিকা কলআউট -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded text-xs font-mono bg-primary/20 text-primary font-bold">ব্যাকরণিক চাবি: فَـ (ফা)</span>
      <h3 class="text-base font-bold font-serif text-foreground">কারণ ও ফলাফলের বন্ধন</h3>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      দ্বিতীয় আয়াতের শুরুতে যুক্ত <strong>فَـ (ফা)</strong> অব্যয়টি অত্যন্ত তাৎপর্যপূর্ণ। এটি পূর্ববর্তী বক্তব্যের সঙ্গে পরবর্তী নির্দেশকে অবিচ্ছেদ্যভাবে যুক্ত করে:
    </p>
    <div class="p-4 rounded-xl bg-secondary/70 border border-primary/20 font-serif text-base sm:text-lg font-semibold text-center text-primary">
      কাউসারের প্রাচুর্য দেওয়া হয়েছে → অতএব (فَـ) রবের উদ্দেশ্যে নিজেকে উৎসর্গ করো!
    </div>
    <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed">
      অর্থাৎ প্রাপ্তির সঙ্গেই সৃষ্টি হয় কর্তব্যের দায়ভার। প্রাপ্তিকে অহংকারের খোরাক না বানিয়ে রবের উদ্দেশ্যে নিবেদিত করাই হলো কাঙ্ক্ষিত সালাত ও নাহর।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: বাহ্যিক কাজ বনাম অন্তর্নিহিত অর্থ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. বাহ্যিক কর্ম বনাম অন্তর্নিহিত কুরআনিক বাস্তবতা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের কোনো নির্দেশকে কেবল একটি সামাজিক বা বাহ্যিক আচার-অনুষ্ঠানের বৃত্তে বন্দি করলে তার সঙ্গে সংশ্লিষ্ট বৃহত্তর মহাজাগতিক উদ্দেশ্যটি দৃষ্টির আড়ালে চলে যেতে পারে।
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="text-xs uppercase font-bold text-amber-500">প্রচলিত সংকীর্ণ ধারণা</span>
      <h3 class="text-base font-bold font-serif text-foreground">বাহ্যিক আনুষ্ঠানিকতা</h3>
      <p class="text-sm font-serif text-foreground/80 leading-relaxed">
        নাহর মানে কেবল একটি পশু জবাই করা এবং সালাত মানে নির্দিষ্ট শারীরিক ভঙ্গি সম্পন্ন করা—এতে সামগ্রিক আত্মিক পরিবর্তনের দাবি দুর্বল হয়ে পড়ে।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <span class="text-xs uppercase font-bold text-primary">কুরআনের মূলধারার গভীরতা</span>
      <h3 class="text-base font-bold font-serif text-foreground">অন্তর্নিহিত চেতনা ও জীবনমুখী প্রয়োগ</h3>
      <p class="text-sm font-serif text-foreground/80 leading-relaxed">
        শব্দের নিজস্ব সাক্ষ্য অনুযায়ী রবের সাথে নিরবচ্ছিন্ন যোগসূত্র স্থাপন এবং নিজের সার্বিক অহং ও সামর্থ্যকে সত্যের জন্য অকুণ্ঠচিত্তে উন্মোচিত ও সমর্পণ করা।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: সমাপনী আত্মানুসন্ধান ও প্রশ্নমালা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭. কুরআনের শব্দকে কুরআনের মধ্যেই পরীক্ষা: আত্মানুসন্ধান</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা আল-কাউসারের তিনটি আয়াত তাই নিছক ঐতিহাসিক কোনো প্রেক্ষাপটের বিবরণ নয়। এটি শব্দের মূল, বাক্যের সম্পর্ক এবং কুরআনিক ব্যবহারের গভীরে ফিরে তাকানোর এক জীবন্ত আমন্ত্রণ।
  </p>

  <!-- প্রশ্নমালার চেকলিস্ট -->
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-card via-secondary/40 to-card border border-primary/20 space-y-4">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2 text-primary">
      <span>✨</span>
      <span>সূরা আল-কাউসারের আয়নায় নিজেকে নিরীক্ষণ করুন</span>
    </h3>

    <div class="space-y-3 pt-2">
      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">১</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>আল্লাহ আমাকে কী দিয়েছেন?</strong> আমার জীবনে কোন জ্ঞান, মেধা বা অভিজ্ঞতাটি আমার বিশেষ কাউসার?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">২</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>আমি কি তা চিনেছি?</strong> নাকি অন্যের সঙ্গে নিরর্থক তুলনা করতে গিয়ে নিজের ভেতরের কাউসারকে অবহেলা করেছি?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৩</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>আমি কি তা বিকশিত করেছি?</strong> সেই সক্ষমতাকে রবের উদ্দেশ্যে নিবেদিত করে পরিশীলিত রূপ দিয়েছি কি?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৪</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>আমি কি তা মানুষের কল্যাণে কাজে লাগিয়েছি?</strong> আত্মস্বার্থের দেয়াল ভেঙে সত্যের পথে তা অকাতরে ছড়িয়ে দিতে পারছি কি?
        </p>
      </div>
    </div>

    <div class="pt-4 border-t border-border/80 text-center">
      <p class="text-base sm:text-lg font-serif italic text-foreground font-medium">
        “আমরা কি কুরআন শুধুই পড়ছি, নাকি কুরআনের শব্দগুলোকে সত্যিই আবার নতুন করে দেখতে শিখছি?”
      </p>
    </div>
  </div>
</section>
`;

// Rich HTML English Content
const richHtmlContentEn = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “When reciting a verse from the Quran, must we treat conventional translations as the outer boundary of contemplation? Or does examining a word’s root, its grammatical nuances, its inter-sentence relations, and its comprehensive Quranic context unlock vastly broader horizons of meaning?”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  The three concise verses of Surah Al-Kawthar bring this fundamental inquiry straight to the forefront. Though remarkably brief, contemplating the interwoven relationship among its vocabulary opens a rare doorway into profound reflection. In particular, examining <strong>Al-Kawthar (الكوثر), Salat (الصلاة), Nahar (وانحر), Shani (شانئ), and Al-Abtar (الأبتر)</strong> side by side liberates the discourse from conventional confines into a living paradigm of human potential and divine purpose.
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>Methodological Paradigm:</strong> Surah Al-Kawthar is not merely a historic solace; it is an active blueprint for identifying one's latent internal endowments and developing them wholeheartedly for the purpose of the Sustainer (Rabb).
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: What is Al-Kawthar? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>1. Verse One: What is Al-Kawthar?</span>
    </h2>
  </div>

  <!-- Ayah Card 1 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-Kawthar (108:1)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Innā a‘ṭaynāka al-kawthar
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “Indeed, We have granted you Al-Kawthar (abundant good and overflowing capacity).”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Here, the anchor term is <strong>الْكَوْثَرَ (Al-Kawthar)</strong>. In Arabic morphology, its structure carries tremendous weight:
  </p>

  <!-- 2-Column Linguistic Root Analysis -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- Card 1: k-w-th-r -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ك و ث ر (k-w-th-r)</span>
        <h3 class="text-base font-bold font-serif text-foreground">الْكَوْثَر — Multiplicity and Overflow</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        This root denotes abundance, multiplicity, extensiveness, and overflowing capacity. The term <em>Kawthar</em> is built on the intensive weight <strong>فَوْعَل (Faw‘al)</strong>:
      </p>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li>Signifies the pinnacle of abundance within the root concept</li>
        <li>Refers not just to a singular physical spring, but boundless virtue and wisdom</li>
        <li>Encompasses comprehensive internal and external gifts</li>
      </ul>
    </div>

    <!-- Card 2: a-t-w / a-t-y -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ع ط و / ع ط ي</span>
        <h3 class="text-base font-bold font-serif text-foreground">أَعْطَيْنَاكَ — Bestowal and Endowment</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        Means to bestow, grant, or confer. The structure decomposes into two distinct elements:
      </p>
      <ul class="space-y-1.5 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li><strong>أَعْطَيْنَا (A‘ṭaynā):</strong> We have given (the Supreme Giver's sovereign decree)</li>
        <li><strong>كَ (Ka):</strong> To you (direct recipient)</li>
        <li>Denotes an endowment that has already been conferred as reality</li>
      </ul>
    </div>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2">
      <span>🔍</span>
      <span>Recognizing Personal Endowments</span>
    </h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      Every reader must direct this inquiry inward: <em>What has been given to humanity?</em> Is not one's intellect, unique perceptual capacity, hard-earned experience, and specialized potential a profound part of this divine endowment?
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      Reading <em>Kawthar</em> as extensive abundance elevates the verse beyond a static past declaration. It summons us to actively identify our inherent gifts and responsibly cultivate them.
    </p>
  </div>

  <!-- 4 Columns: Manifestations of Kawthar -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">🩺</div>
      <div class="font-bold text-sm text-foreground">The Physician's Kawthar</div>
      <div class="text-xs text-muted-foreground font-serif">Diagnostic insight and healing service</div>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">📚</div>
      <div class="font-bold text-sm text-foreground">The Educator's Kawthar</div>
      <div class="text-xs text-muted-foreground font-serif">Illuminating minds with clarity and patience</div>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">💼</div>
      <div class="font-bold text-sm text-foreground">The Builder's Kawthar</div>
      <div class="text-xs text-muted-foreground font-serif">Economic creation and upright enterprise</div>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/40 text-center space-y-1">
      <div class="text-xl">🏡</div>
      <div class="font-bold text-sm text-foreground">The Homemaker's Kawthar</div>
      <div class="text-xs text-muted-foreground font-serif">Nurturing souls and maintaining sanctuary</div>
    </div>
  </div>

  <div class="my-4 p-4 rounded-xl bg-primary/10 border-l-4 border-primary text-foreground font-serif text-base sm:text-lg font-medium text-center">
    “What have I been given? What resides within me? In what arena am I endowed?”
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: Verse Two: The Relationship with the Gift -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>2. Verse Two: Response to the Endowment</span>
    </h2>
  </div>

  <!-- Ayah Card 2 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-Kawthar (108:2)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      فَصَلِّ لِرَبِّكَ وَانْحَرْ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Fa-ṣalli li-rabbika wanḥar
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “So establish connection (Salat) for your Lord, and sacrifice / dedicate uprightly (Nahar).”
      </p>
    </div>
  </div>

  <!-- 2-Column Root Analysis: Salat and Nahar -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ص ل و (ṣ-l-w)</span>
        <h3 class="text-base font-bold font-serif text-foreground">Salat — Connection and Allegiance</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        Notice the prepositional anchor: <strong>لِرَبِّكَ (Li-Rabbika)</strong> — <em>“For your Lord / Dedicated to your Sustainer.”</em> Salat is explicitly oriented toward divine purpose, transcending superficial habit into an active link with the Source of all development.
      </p>
    </div>

    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ن ح ر (n-ḥ-r)</span>
        <h3 class="text-base font-bold font-serif text-foreground">Nahar — Upright Dedication</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        Derived from <em>Nahar</em>, signifying the upper chest or throat area, embodying the courage to confront challenges directly and lay down one's vanity and resources entirely for truth.
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: Verse Three: The Enemy as Al-Abtar -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>3. Verse Three: Shani and Al-Abtar</span>
    </h2>
  </div>

  <!-- Ayah Card 3 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-Kawthar (108:3)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Inna shāni'aka huwa al-abtar
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “Indeed, your hater / adversary is the one severed and rootless (Al-Abtar).”
      </p>
    </div>
  </div>

  <!-- 2-Column Root Analysis: Shani and Abtar -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ش ن أ (sh-n-a)</span>
        <h3 class="text-base font-bold font-serif text-foreground">شَانِئَكَ — Resentful Adversary</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        Denotes deep-seated antipathy, envy, and malice. The term distinguishes itself from generic opponents (<em>‘Aduww</em>) by highlighting resentment against divine grace.
      </p>
    </div>

    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ب ت ر (b-t-r)</span>
        <h3 class="text-base font-bold font-serif text-foreground">الْأَبْتَر — Severed and Continuity-less</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        Core root conveys cutting off, amputation, or terminating continuity. Reducing <em>Abtar</em> strictly to lack of male lineage overlooks its cosmic scope: those hostile to truth end up permanently cut off from lasting legacy and divine coherence.
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: Integrated Reading of the Three Verses -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>4. Integrated Synthesis: Causal Progression</span>
    </h2>
  </div>

  <div class="my-6 p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4">
    <div class="flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="flex-1 w-full p-4 rounded-xl bg-card border border-border/80 text-center space-y-1">
        <div class="text-xs uppercase font-bold text-primary">Stage 1: Divine Endowment</div>
        <div class="font-arabic text-lg font-semibold text-foreground">إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ</div>
        <div class="text-xs text-muted-foreground">Abundant Grace is Conferred</div>
      </div>
      
      <div class="text-primary text-xl font-bold">↓</div>

      <div class="flex-1 w-full p-4 rounded-xl bg-card border border-border/80 text-center space-y-1">
        <div class="text-xs uppercase font-bold text-primary">Stage 2: Active Dedication</div>
        <div class="font-arabic text-lg font-semibold text-foreground">فَصَلِّ لِرَبِّكَ وَانْحَرْ</div>
        <div class="text-xs text-muted-foreground">Therefore align and sacrifice for your Lord</div>
      </div>

      <div class="text-primary text-xl font-bold">↓</div>

      <div class="flex-1 w-full p-4 rounded-xl bg-card border border-border/80 text-center space-y-1">
        <div class="text-xs uppercase font-bold text-primary">Stage 3: Severance of Enmity</div>
        <div class="font-arabic text-lg font-semibold text-foreground">إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ</div>
        <div class="text-xs text-muted-foreground">The malicious opponent is rootless and cut off</div>
      </div>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: Internal Self-Reflection Checklist -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>5. Self-Audit in the Light of Al-Kawthar</span>
    </h2>
  </div>

  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-card via-secondary/40 to-card border border-primary/20 space-y-4">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2 text-primary">
      <span>✨</span>
      <span>Reflective Contemplation Checklist</span>
    </h3>

    <div class="space-y-3 pt-2">
      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">1</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>What has Allah endowed me with?</strong> What knowledge, craft, or insight forms my specific Kawthar?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">2</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>Have I acknowledged it?</strong> Or have I blinded myself through relentless comparison with others?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">3</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>Have I developed it?</strong> Have I honed it sincerely in service of my Sustainer?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">4</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>Have I deployed it for collective benefit?</strong> Am I circulating this abundance for the upliftment of humanity?
        </p>
      </div>
    </div>

    <div class="pt-4 border-t border-border/80 text-center">
      <p class="text-base sm:text-lg font-serif italic text-foreground font-medium">
        “Are we merely reciting the Quran, or are we truly learning to rediscover its words anew?”
      </p>
    </div>
  </div>
</section>
`;

async function main() {
  console.log('🚀 Starting publication of Surah Al-Kawthar research article by Alam M...');

  // Full Article Object
  const fullArticle = {
    id: articleId,
    slug: articleSlug,
    title_bn: titleBn,
    title_en: titleEn,
    excerpt_bn: excerptBn,
    excerpt_en: excerptEn,
    content_bn: richHtmlContentBn.trim(),
    content_en: richHtmlContentEn.trim(),
    cover_image_url: null,
    published: true,
    published_at: publishedAt,
    created_at: createdAt,
    updated_at: updatedAt,
    author_id: authorData.id,
    category_id: categoryQuranic.id, // Primary: কুরআনিক
    category: categoryQuranic,
    categories: [categoryQuranic, categoryResearch], // Multi-category: কুরআনিক ও গবেষণা
    category_ids: [categoryQuranic.id, categoryResearch.id],
    tags: tags,
    author: authorData
  };

  const metaItem = {
    id: articleId,
    slug: articleSlug,
    title_bn: titleBn,
    title_en: titleEn,
    excerpt_bn: excerptBn,
    excerpt_en: excerptEn,
    cover_image_url: null,
    published: true,
    published_at: publishedAt,
    created_at: createdAt,
    updated_at: updatedAt,
    author_id: authorData.id,
    category_id: categoryQuranic.id,
    tags: tags,
    author: authorData,
    category: categoryQuranic,
    categories: [categoryQuranic, categoryResearch],
    category_ids: [categoryQuranic.id, categoryResearch.id]
  };

  const navItem = {
    id: articleId,
    slug: articleSlug,
    title_bn: titleBn,
    title_en: titleEn,
    published_at: publishedAt,
    category_id: categoryQuranic.id,
    author_id: authorData.id
  };

  // 1. Update src/lib/staticArticlesMeta.ts
  console.log('1. Updating src/lib/staticArticlesMeta.ts...');
  const metaFilePath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaFilePath, 'utf8');

  const metaArrayMarker = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
  const metaIdx = metaContent.indexOf(metaArrayMarker);
  if (metaIdx === -1) {
    console.error('❌ Could not find STATIC_ARTICLES_META marker!');
    process.exit(1);
  }

  // Remove old occurrence if present
  const metaRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
  metaContent = metaContent.replace(metaRegex, '');

  const newMetaIdx = metaContent.indexOf(metaArrayMarker);
  const metaFormatted = JSON.stringify(metaItem, null, 2);
  const indentedMeta = metaFormatted.split('\n').map(l => '  ' + l).join('\n');

  metaContent = metaContent.slice(0, newMetaIdx + metaArrayMarker.length) + '\n' + indentedMeta + ',\n' + metaContent.slice(newMetaIdx + metaArrayMarker.length).trimStart();
  fs.writeFileSync(metaFilePath, metaContent, 'utf8');
  console.log('✅ src/lib/staticArticlesMeta.ts updated successfully.');

  // 2. Update src/lib/staticArticlesData.ts
  console.log('2. Updating src/lib/staticArticlesData.ts...');
  const dataFilePath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataFilePath, 'utf8');

  const dataArrayMarker = 'export const STATIC_ARTICLES: StaticArticle[] = [';
  const dataIdx = dataContent.indexOf(dataArrayMarker);
  if (dataIdx === -1) {
    console.error('❌ Could not find STATIC_ARTICLES marker!');
    process.exit(1);
  }

  // Remove old occurrence if present
  const dataRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
  dataContent = dataContent.replace(dataRegex, '');

  const newDataIdx = dataContent.indexOf(dataArrayMarker);
  const dataFormatted = JSON.stringify(fullArticle, null, 2);
  const indentedData = dataFormatted.split('\n').map(l => '  ' + l).join('\n');

  dataContent = dataContent.slice(0, newDataIdx + dataArrayMarker.length) + '\n' + indentedData + ',\n' + dataContent.slice(newDataIdx + dataArrayMarker.length).trimStart();
  fs.writeFileSync(dataFilePath, dataContent, 'utf8');
  console.log('✅ src/lib/staticArticlesData.ts updated successfully.');

  // 3. Update src/lib/allArticlesNav.ts
  console.log('3. Updating src/lib/allArticlesNav.ts...');
  const navFilePath = path.resolve('src/lib/allArticlesNav.ts');
  let navContent = fs.readFileSync(navFilePath, 'utf8');

  const navArrayMarker = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [';
  const navIdx = navContent.indexOf(navArrayMarker);
  if (navIdx !== -1) {
    const navRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
    navContent = navContent.replace(navRegex, '');
    const newNavIdx = navContent.indexOf(navArrayMarker);
    const navFormatted = JSON.stringify(navItem, null, 2);
    const indentedNav = navFormatted.split('\n').map(l => '  ' + l).join('\n');
    navContent = navContent.slice(0, newNavIdx + navArrayMarker.length) + '\n' + indentedNav + ',\n' + navContent.slice(newNavIdx + navArrayMarker.length).trimStart();
    fs.writeFileSync(navFilePath, navContent, 'utf8');
    console.log('✅ src/lib/allArticlesNav.ts updated successfully.');
  }

  // 4. Update public/sitemap.xml
  console.log('4. Updating public/sitemap.xml...');
  const sitemapPath = path.resolve('public/sitemap.xml');
  let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');

  if (!sitemapContent.includes(articleSlug)) {
    const dateStr = now.toISOString().split('T')[0];
    const countMatch = sitemapContent.match(/<!-- সর্বমোট (\d+)টি প্রকাশিত আর্টিকেল -->/);
    let totalArticles = 278;
    if (countMatch) {
      totalArticles = parseInt(countMatch[1], 10) + 1;
      sitemapContent = sitemapContent.replace(countMatch[0], `<!-- সর্বমোট ${totalArticles}টি প্রকাশিত আর্টিকেল -->`);
    }

    const newUrlEntry = `  <url>
    <loc>https://wooniche.com/articles/${articleSlug}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;

    const marker = `<!-- সর্বমোট ${totalArticles}টি প্রকাশিত আর্টিকেল -->\n`;
    if (sitemapContent.includes(marker)) {
      sitemapContent = sitemapContent.replace(marker, marker + newUrlEntry);
    } else {
      sitemapContent = sitemapContent.replace('</urlset>', newUrlEntry + '</urlset>');
    }
    fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
    console.log(`✅ public/sitemap.xml updated with new article (${totalArticles} total articles).`);
  }

  // 5. Generate English pre-translated JSON files for instant edge loading
  console.log('5. Generating English static JSON files...');
  const enDataPayload = {
    id: articleId,
    slug: articleSlug,
    title_en: titleEn,
    excerpt_en: excerptEn,
    content_en: richHtmlContentEn.trim(),
  };

  const publicEnPath = path.resolve(`public/data/articles_en/${articleSlug}.json`);
  const androidEnPath = path.resolve(`android/app/src/main/assets/data/articles_en/${articleSlug}.json`);

  fs.writeFileSync(publicEnPath, JSON.stringify(enDataPayload, null, 2), 'utf8');
  console.log('✅ Generated public/data/articles_en/' + articleSlug + '.json');

  if (fs.existsSync(path.dirname(androidEnPath))) {
    fs.writeFileSync(androidEnPath, JSON.stringify(enDataPayload, null, 2), 'utf8');
    console.log('✅ Generated android/app/src/main/assets/data/articles_en/' + articleSlug + '.json');
  }

  // 6. Generate Supabase SQL file
  console.log('6. Generating Supabase SQL file...');
  const sqlFilePath = path.resolve('scripts/insert_surah_al_kawthar_article.sql');
  const escapedContentBn = richHtmlContentBn.trim().replace(/'/g, "''");
  const escapedContentEn = richHtmlContentEn.trim().replace(/'/g, "''");
  const escapedTitleBn = titleBn.replace(/'/g, "''");
  const escapedTitleEn = titleEn.replace(/'/g, "''");
  const escapedExcerptBn = excerptBn.replace(/'/g, "''");
  const escapedExcerptEn = excerptEn.replace(/'/g, "''");
  const tagsArraySql = `ARRAY[${tags.map(t => `'${t.replace(/'/g, "''")}'`).join(', ')}]`;

  const sqlScript = `
-- Insert or Update Article: ${titleBn}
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
  author_id,
  category_id,
  published,
  published_at,
  created_at,
  updated_at,
  tags
) VALUES (
  '${articleId}',
  '${articleSlug}',
  '${escapedTitleBn}',
  '${escapedTitleEn}',
  '${escapedExcerptBn}',
  '${escapedExcerptEn}',
  '${escapedContentBn}',
  '${escapedContentEn}',
  NULL,
  '${authorData.id}',
  '${categoryQuranic.id}',
  true,
  '${publishedAt}',
  '${createdAt}',
  '${updatedAt}',
  ${tagsArraySql}
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  updated_at = EXCLUDED.updated_at,
  tags = EXCLUDED.tags;
`;

  fs.writeFileSync(sqlFilePath, sqlScript.trim(), 'utf8');
  console.log('✅ scripts/insert_surah_al_kawthar_article.sql created successfully.');

  // 7. Direct Supabase Upsert
  if (SUPABASE_URL && SUPABASE_KEY) {
    console.log('7. Syncing to remote Supabase articles table...');
    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

    const dbPayload = {
      id: fullArticle.id,
      slug: fullArticle.slug,
      title_bn: fullArticle.title_bn,
      title_en: fullArticle.title_en,
      excerpt_bn: fullArticle.excerpt_bn,
      excerpt_en: fullArticle.excerpt_en,
      content_bn: fullArticle.content_bn,
      content_en: fullArticle.content_en,
      cover_image_url: fullArticle.cover_image_url,
      published: fullArticle.published,
      published_at: fullArticle.published_at,
      created_at: fullArticle.created_at,
      updated_at: fullArticle.updated_at,
      author_id: fullArticle.author_id,
      category_id: fullArticle.category_id,
      tags: fullArticle.tags
    };

    const { data, error } = await supabase.from('articles').upsert(dbPayload, { onConflict: 'id' });
    if (error) {
      console.warn('⚠️ Supabase upsert note:', error.message);
    } else {
      console.log('✅ Successfully synced to Supabase articles table!');
    }
  }

  console.log('🎉 Surah Al-Kawthar article publication process complete!');
}

main().catch(console.error);

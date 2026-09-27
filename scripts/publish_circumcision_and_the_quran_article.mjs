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

const articleId = "d8b54150-8a67-4ec9-b4f5-901234567ef5";
const articleSlug = "circumcision-and-the-quran-creation-structure-divine-permission";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "খতনা ও কুরআন: সৃষ্টি, গঠন এবং আল্লাহর অনুমতির আলোকে একটি পাঠ";
const titleEn = "Circumcision and the Quran: A Reading in Light of Creation, Structure, and Divine Permission";

const excerptBn = "খতনা বা খিতান কি কুরআনিক বিধান নাকি সামাজিক-সাংস্কৃতিক প্রথা? আহসান ও তাকওয়ীম (৯৫:৪), খালক ও হুসন (৩২:৭), সুরত ও তাদীল (৪০:৬৪, ৮২:৭-৮), সৃষ্টি পরিবর্তন (৪:১১৯) এবং দ্বীনের বিধানে আল্লাহর অনুমতি (৪২:২১)—কুরআনের অকাট্য আয়াতসমূহের গভীর ভাষাতাত্ত্বিক ও পদ্ধতিগত বিশ্লেষণ। আলম এম.-এর এক তাত্ত্বিক পাঠ।";
const excerptEn = "Is circumcision (Khitan) a divine Quranic injunction or a cultural-historical custom? A deep linguistic and theological inquiry by Alam M analyzing Ahsan Taqwim (95:4), Khalq (32:7), Surah (40:64), Taswiyah & 'Adl (82:7-8), alteration of creation (4:119), and divine legislative authority (42:21).";

const authorData = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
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

const categoryQuranic = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
  description_en: "Direct verse-by-verse Quranic study and reflection.",
  sort_order: 1,
  is_restricted: false,
  show_in_menu: true
};

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "খতনা",
  "খিতান",
  "সৃষ্টির গঠন",
  "আহসানি তাকওয়ীম",
  "আল্লাহর অনুমতি",
  "ভাষাতত্ত্ব",
  "আলম এম."
];

// Rich HTML Bengali Content
const richHtmlContentBn = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “খতনা বা খিতান (خِتَان, khitān) মুসলিম সমাজে দীর্ঘকাল ধরে প্রচলিত একটি শারীরিক প্রথা। কিন্তু কুরআনের পাঠের ভেতরে এই প্রথার অবস্থান কী, তা নির্ধারণ করতে হলে প্রথমে দেখতে হয় কুরআন মানুষ ও তার সৃষ্টিগত গঠন সম্পর্কে কী বলছে এবং ধর্মীয় বিধান প্রতিষ্ঠার ক্ষেত্রে আল্লাহর অনুমতির বিষয়টি কীভাবে উপস্থাপন করছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  একটি বিষয় শুরুতেই ভাষাগতভাবে পরিষ্কার করা যায়: <strong>خِتَان (খিতান)</strong> শব্দটি কুরআনের কোনো আয়াতে নেই। কুরআনে খতনা করার সরাসরি কোনো নির্দেশও নেই। তবে শুধু কোনো শব্দের অনুপস্থিতি দিয়ে একটি প্রথা সম্পর্কে সম্পূর্ণ সিদ্ধান্তে পৌঁছানোর আগে কুরআনের সংশ্লিষ্ট শব্দ, সৃষ্টিতত্ত্বের মূলনীতি ও দ্বীনি বিধান প্রতিষ্ঠার শর্তগুলো একসঙ্গে অনুপুঙ্খ পাঠ করা প্রয়োজন।
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    ℹ️
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>ঐতিহাসিক ও ভাষাতাত্ত্বিক তথ্য:</strong> খিতান (خِতَان) প্রত্যয়টি কুরআনের ৬,২৩৬টি আয়াতের কোথাও উল্লেখ করা হয়নি। অথচ অজু, গোসল, পবিত্রতা (তাহারাত) কিংবা শারীরিক শুদ্ধতার অন্যান্য বিধি অত্যন্ত নিখুঁত ও প্রত্যক্ষ ভাষায় কুরআনে বর্ণিত হয়েছে।
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: মানুষকে কী গঠনে সৃষ্টি করা হয়েছে? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. মানুষকে কী গঠনে সৃষ্টি করা হয়েছে? — সূরা আত-তীন ৯৫:৪</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই আলোচনার কেন্দ্রে প্রথম যে আয়াতটি আসে, তা সূরা আত-তীন ৯৫:৪:
  </p>

  <!-- আয়াত কার্ড ৯৫:৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আত-তীন (৯৫:৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Laqad khalaqnā al-insāna fī aḥsani taqwīm.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “নিশ্চয়ই আমরা মানুষকে সর্বোত্তম গঠনে সৃষ্টি করেছি।”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে সবচেয়ে গুরুত্বপূর্ণ শব্দ দুটি হলো <strong>أَحْسَنِ (আহসানি)</strong> এবং <strong>تَقْوِيمٍ (তাকওয়ীম)</strong>।
  </p>

  <!-- 2-Column Root Analysis -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- কার্ড ১: আহসান -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ح س ن (ḥ-s-n)</span>
        <h3 class="text-base font-bold font-serif text-foreground">أَحْسَنِ — আহসানি</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এই মূলের কেন্দ্রীয় অর্থের মধ্যে রয়েছে ভালো, সুন্দর, উত্তম ও পরিপূর্ণ হওয়া। <strong>أَحْسَن (আহসান)</strong> হলো <em>حَسَن (হাসান)</em>-এর superlative (সর্বোচ্চ স্তরীয়) রূপ:
      </p>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li>অধিক উত্তম</li>
        <li>সর্বোত্তম / পরম শ্রেষ্ঠ</li>
        <li>সবচেয়ে সুন্দর ও ত্রুটিহীন</li>
      </ul>
    </div>

    <!-- কার্ড ২: তাকওয়ীম -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ق و م (q-w-m)</span>
        <h3 class="text-base font-bold font-serif text-foreground">تَقْوِيم — তাকওয়ীম</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এই মূলের সঙ্গে দাঁড়ানো, প্রতিষ্ঠিত হওয়া, সোজা হওয়া, ভারসাম্যপূর্ণ করা এবং কোনো কিছুকে একটি যথাযথ অবস্থায় বিন্যস্ত করার অর্থগত সম্পর্ক রয়েছে। এটি <em>قَوَّمَ</em> ક્રিয়ার ভাববাচ্য বা مصدر (Verbal noun)।
      </p>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li>সর্বোত্তম শারীরিক গঠন</li>
        <li>যথাযথ কাঠামো ও বিন্যাস</li>
        <li>সুসংগঠিত ও ভারসাম্যপূর্ণ সত্তা</li>
      </ul>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      সুতরাং <strong>أَحْسَنِ تَقْوِيمٍ (আহসানি তাকওয়ীম)</strong>-কে কেবল বাহ্যিক “সুন্দর মুখশ্রী” হিসেবে সীমাবদ্ধ না রেখে মানুষের সামগ্রিক জৈবিক গঠন, প্রতিটি অঙ্গের নিখুঁত বিন্যাস ও সুসংগঠিত ভারসাম্য হিসেবে পাঠ করা আবশ্যক। কুরআনের স্পষ্ট ঘোষণা: মানুষকে কোনো জন্মগত ত্রুটি বা অপূর্ণতা দিয়ে নয়, বরং <em>সর্বোত্তম গঠনে</em> সৃষ্টি করা হয়েছে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: সৃষ্টির প্রতিটি বিষয়কে উত্তম করা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. শুধু মানুষ নয়, আল্লাহ তাঁর সৃষ্টির প্রতিটি বিষয়কে উত্তম করেছেন — সূরা আস-সাজদাহ ৩২:৭</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৩২:৭ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আস-সাজদাহ (৩২:৭)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ٱلَّذِيٓ أَحْسَنَ كُلَّ شَيْءٍ خَلَقَهُۥ ۖ وَبَدَأَ خَلْقَ ٱلْإِنسَٰنِ مِن طِينٍ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Alladhī aḥsana kulla shay'in khalaqahū, wa bada'a khalqa al-insāni min ṭīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “যিনি তাঁর সৃষ্ট প্রতিটি বিষয়কে উত্তম করেছেন এবং মানুষের সৃষ্টির সূচনা করেছেন মাটি থেকে।”
      </p>
    </div>
  </div>

  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <h3 class="text-base font-bold font-serif text-foreground">ভাষাতাত্ত্বিক বিশ্লেষণ: ক্রিয়াপদ ও ব্যাপকতা</h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানে <strong>أَحْسَنَ (আহসানা)</strong> ক্রিয়াপদটি এসেছে সম্পন্ন ক্রিয়া (فعل ماضٍ) হিসেবে: “তিনি উত্তম করেছেন”, “সুন্দর ও সুনিপুণ করেছেন”। আর এর সঙ্গে যুক্ত হয়েছে <strong>كُلَّ شَيْءٍ (কুল্লা শাই'ইন)</strong>:
    </p>
    
    <!-- 2 Column Components -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <div class="p-4 rounded-xl bg-background border border-border/80">
        <span class="text-primary font-bold text-sm">كُلّ (কুল্ল)</span>
        <p class="text-sm sm:text-base font-serif text-foreground/90 mt-1">প্রত্যেক, সকল, সম্যক—যা কোনো ব্যতিক্রমকে অনুমোদন করে না।</p>
      </div>
      <div class="p-4 rounded-xl bg-background border border-border/80">
        <span class="text-primary font-bold text-sm">شَيْء (শাই')</span>
        <p class="text-sm sm:text-base font-serif text-foreground/90 mt-1">বিষয়, বস্তু, অঙ্গ, সত্তা বা অস্তিত্বশীল যেকোনো বাস্তবতা।</p>
      </div>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed pt-2">
      বাক্যটির গাণিতিক ও কাঠামোগত রূপ: <code class="font-mono bg-secondary px-2 py-0.5 rounded text-primary">أَحْسَنَ + كُلَّ شَيْءٍ</code> — অর্থাৎ “তিনি প্রতিটি উপাদানকে নিখুঁত ও উত্তম করেছেন।” এই ঘোষণা প্রমাণ করে, আল্লাহর মূল সৃষ্টিতে কোনো অতিরিক্ত, অপ্রয়োজনীয় বা সংশোধনযোগ্য অসম্পূর্ণ অংশ রেখে সৃষ্টি করা হয়নি।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: মানুষের আকৃতি সম্পর্কে আরেকটি সরাসরি বক্তব্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. মানুষের আকৃতি সম্পর্কে সরাসরি ঘোষণা — সূরা গাফির ৪০:৬৪</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৪০:৬৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা গাফির (৪০:৬৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ٱللَّهُ ٱلَّذِي جَعَلَ لَكُمُ ٱلْأَرْضَ قَرَارًا وَٱلسَّمَاءَ بِنَاءً وَصَوَّرَكُمْ فَأَحْسَنَ صُوَرَكُمْ وَرَزَقَكُم مِّنَ ٱلطَّيِّبَٰتِ ۚ ذَٰلِكُمُ ٱللَّهُ رَبُّكُمْ ۖ فَتَبَارَكَ ٱللَّهُ رَبُّ ٱلْعَٰلَمِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Allāhu alladhī jaʿala lakumu al-arḍa qarāran was-samā'a binā'an wa-ṣawwarakum fa-aḥsana ṣuwarakum wa-razaqakum minaṭ-ṭayyibāt. Dhālikumullāhu rabbukum fa-tabārakallāhu rabbul-ʿālamīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “আল্লাহ, যিনি তোমাদের জন্য পৃথিবীকে স্থির আবাস করেছেন এবং আকাশকে নির্মাণ করেছেন; আর তোমাদের আকৃতি দিয়েছেন, অতঃপর তোমাদের আকৃতিকে উত্তম করেছেন এবং তোমাদেরকে উত্তম বিষয়সমূহ থেকে রিজিক দিয়েছেন। তিনিই আল্লাহ, তোমাদের রব। অতএব বরকতময় আল্লাহ, জগতসমূহের রব।”
      </p>
    </div>
  </div>

  <!-- ص و ر বিশ্লেষণ -->
  <div class="p-6 rounded-2xl border border-primary/20 bg-primary/5 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/20 text-primary font-bold">শব্দগুচ্ছ: وَصَوَّرَكُمْ فَأَحْسَنَ صُوَرَكُمْ</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>صَوَّرَ (ṣawwara)</strong>-এর ধাতু <em>ص و ر (ṣ-w-r)</em>। এর অর্থ রূপ দেওয়া, আকৃতি দেওয়া, কাঠামোতে স্থাপন করা। আর <strong>صُوَر (ṣuwar)</strong> হলো <em>صُورَة (ṣūrah)</em>-এর বহুবচন, যার অর্থ সামগ্রিক গঠন ও বাহ্যিক-অভ্যন্তরীণ রূপ।
    </p>
    <div class="p-4 rounded-xl bg-card border border-border/80 text-center font-serif text-foreground font-semibold">
      صَوَّرَكُمْ (তিনি তোমাদের আকৃতি দিলেন) ➔ فَأَحْسَنَ صُوَرَكُمْ (অতঃপর সেই আকৃতিকে পরম উত্তম করলেন)
    </div>
    <p class="text-sm sm:text-base font-serif text-foreground/80 leading-relaxed">
      কুরআন এখানে জোর দিয়ে বলছে যে, মানুষের শারীরিক অবয়ব আকৃতি দেওয়ার পর আল্লাহ নিজেই তাকে সর্বোত্তম হিসেবে সিলমোহর করেছেন।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: গঠন, সমতা ও ভারসাম্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. গঠন, সমতা ও ভারসাম্য — সূরা আল-ইনফিতার ৮২:৭–৮</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৮২:৭-৮ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-ইনফিতার (৮২:৭–৮)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ٱلَّذِي خَلَقَكَ فَسَوَّىٰكَ فَعَدَلَكَ ۝ فِيٓ أَيِّ صُورَةٍ مَّا شَاءَ رَكَّبَكَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Alladhī khalaqaka fa-sawwāka fa-ʿadalak, fī ayyi ṣūratin mā shā'a rakkabak.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “যিনি তোমাকে সৃষ্টি করেছেন, অতঃপর তোমাকে সুষম করেছেন, তারপর তোমাকে ভারসাম্যপূর্ণ করেছেন; যে আকৃতিতে তিনি ইচ্ছা করেছেন, তাতে তোমাকে সংযোজিত করেছেন।”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে সৃষ্টিগত পরিপূর্ণতার তিনটি ধারাবাহিক পর্যায় পরপর এসেছে:
  </p>

  <!-- 3-Column Sequential Process Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="flex size-8 mx-auto items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">১</div>
      <h4 class="text-lg font-bold font-arabic text-foreground">خَلَقَكَ</h4>
      <p class="text-xs font-mono text-primary font-bold">খালাকাকা</p>
      <p class="text-sm font-serif text-foreground/80">তোমাকে অনস্তিত্ব থেকে অস্তিত্বে সৃষ্টি করেছেন।</p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="flex size-8 mx-auto items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">২</div>
      <h4 class="text-lg font-bold font-arabic text-foreground">فَسَوَّاكَ</h4>
      <p class="text-xs font-mono text-primary font-bold">ফাসাওয়াকা</p>
      <p class="text-sm font-serif text-foreground/80">ধাতু: س و ي — তোমাকে সুষম, পরিমিত ও সুবিন্যস্ত করেছেন।</p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="flex size-8 mx-auto items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">৩</div>
      <h4 class="text-lg font-bold font-arabic text-foreground">فَعَدَلَكَ</h4>
      <p class="text-xs font-mono text-primary font-bold">ফা'আদালাকা</p>
      <p class="text-sm font-serif text-foreground/80">ধাতু: ع د ل — নিখুঁত ভারসাম্য ও সমানুপাতিকতা দান করেছেন।</p>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      পরের আয়াতে বলা হয়েছে: <strong>فِيٓ أَيِّ صُورَةٍ مَّا شَاءَ رَكَّبَكَ</strong> (যে আকৃতিতে ইচ্ছা করেছেন, সংযোজিত করেছেন)। এখানে <em>رَكَّبَ (রাক্কাবা)</em>-এর মূল ধাতু <strong>ر ك ب (র-কাফ-বা)</strong>, যার অর্থ বিভিন্ন উপাদানকে সুশৃঙ্খলভাবে পরস্পরের সাথে যুক্ত করা ও সমন্বিত বায়োলজিক্যাল কাঠামোতে স্থাপন করা।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: সৃষ্টি পরিবর্তনের প্রসঙ্গে সূরা আন-নিসা ৪:১১৯ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. সৃষ্টি পরিবর্তনের প্রসঙ্গে সূরা আন-নিসা ৪:১১৯</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আলোচনাটি এখন আরও গভীর একটি স্তরে প্রবেশ করে। সূরা আন-নিসা ৪:১১৯-এ মানবজাতিকে বিপথগামী করার শয়তানি ষড়যন্ত্রের বিবরণ দিতে গিয়ে বলা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ৪:১১৯ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:১১৯)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَأُضِلَّنَّهُمْ وَلَأُمَنِّيَنَّهُمْ وَلَآمُرَنَّهُمْ فَلَيُبَتِّكُنَّ آذَانَ الْأَنْعَامِ وَلَآمُرَنَّهُمْ فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ ۚ وَمَن يَتَّخِذِ الشَّيْطَانَ وَلِيًّا مِّن دُونِ اللَّهِ فَقَدْ خَسِرَ خُسْرَانًا مُّبِينًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa la-uḍillannahum wa la-umanniyannahum wa la-āmurannahum fa-layubattikunna ādhāna al-anʿām, wa la-āmurannahum fa-layughayyirunna khalqa Allāh. Wa man yattakhidhi ash-shayṭāna waliyyan min dūni Allāhi faqad khasira khusrānan mubīnā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “আর আমি অবশ্যই তাদের পথভ্রষ্ট করব, তাদেরকে আকাঙ্ক্ষায় প্রলুব্ধ করব এবং তাদেরকে নির্দেশ দেব; ফলে তারা অবশ্যই গবাদিপশুর কান ছিন্ন করবে। আর আমি তাদেরকে নির্দেশ দেব; ফলে তারা অবশ্যই আল্লাহর সৃষ্টি পরিবর্তন করবে। আর যে আল্লাহকে বাদ দিয়ে শয়তানকে অভিভাবক হিসেবে গ্রহণ করে, সে তো স্পষ্ট ক্ষতির মধ্যে পড়েছে।”
      </p>
    </div>
  </div>

  <!-- শব্দ বিশ্লেষণ কার্ড -->
  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">মূল বাক্যাংশ: فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</span>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-4 rounded-xl bg-background border border-border/80 space-y-2">
        <h4 class="font-bold text-foreground font-serif">يُغَيِّرُنَّ — ইউগাইয়্যিরুন্না</h4>
        <p class="text-sm font-serif text-foreground/80 leading-relaxed">
          ধাতু: <em>غ ي ر (gha-ya-ra)</em> — পরিবর্তন করা, কাটছাঁট করা, রূপান্তর ঘটানো, স্বাভাবিক অবস্থা থেকে বিকৃত করা।
        </p>
      </div>

      <div class="p-4 rounded-xl bg-background border border-border/80 space-y-2">
        <h4 class="font-bold text-foreground font-serif">خَلْقَ اللَّهِ — খালক আল্লাহ</h4>
        <p class="text-sm font-serif text-foreground/80 leading-relaxed">
          ধাতু: <em>خ ل ق (kha-la-qa)</em> — আল্লাহর প্রাকৃতিক সৃষ্টি, নিখুঁত সৃষ্টিগত গঠন ও জীবদেহের স্বাভাবিক শারীরিক অবয়ব।
        </p>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-secondary/50 border border-primary/20 space-y-2">
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>তাত্ত্বিক পর্যবেক্ষণ:</strong> আয়াতে পৌত্তলিকদের দ্বারা গবাদিপশুর কান ছিদ্র বা কর্তন করার মতো বাহ্যিক শারীরিক অঙ্গচ্ছেদের কথা উল্লেখের পরপরই এসেছে “আল্লাহর সৃষ্টি পরিবর্তন করা”-র সাধারণ মূলনীতি। অতএব, শরীরের স্বাভাবিক, সুস্থ ও জন্মগত সৃষ্টিকে চিরতরে কেটে বাদ দেওয়া বা পরিবর্তন করা কি <em>فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</em>-এর আওতায় পড়ে কি না—গবেষণার জগতে এই প্রশ্নটি অত্যন্ত প্রাসঙ্গিক ও যুক্তিযুক্ত।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: ধর্মীয় বিধান কে নির্ধারণ করেন? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. ধর্মীয় বিধান কে নির্ধারণ করেন? — সূরা আশ-শূরা ৪২:২১</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কোনো প্রথা ধর্মীয় বিধান (দ্বীন) কি না, এই মৌলিক প্রশ্নে কুরআন সূরা আশ-শূরা ৪২:২১-এ এক চূড়ান্ত মানদণ্ড ঘোষণা করেছে:
  </p>

  <!-- আয়াত কার্ড ৪২:২১ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আশ-শূরা (৪২:২১)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَمْ لَهُمْ شُرَكَاءُ شَرَعُوا لَهُم مِّنَ الدِّينِ مَا لَمْ يَأْذَن بِهِ اللَّهُ ۚ وَلَوْلَا كَلِمَةُ الْفَصْلِ لَقُضِيَ بَيْنَهُمْ ۗ وَإِنَّ الظَّالِمِينَ لَهُمْ عَذَابٌ أَلِيمٌ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Am lahum shurakā'u sharaʿū lahum mina ad-dīni mā lam ya'dhan bihi Allāh. Wa lawlā kalimatu al-faṣli la-quḍiya baynahum, wa innaẓ-ẓālimīna lahum ʿadhābun alīm.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “নাকি তাদের এমন অংশীদার রয়েছে, যারা তাদের জন্য দ্বীনের এমন কিছু বিধান নির্ধারণ করেছে যার অনুমতি আল্লাহ দেননি? আর ফয়সালার বাণী না থাকলে তাদের মধ্যে ফয়সালা হয়ে যেত। নিশ্চয়ই যালিমদের জন্য রয়েছে যন্ত্রণাদায়ক শাস্তি।”
      </p>
    </div>
  </div>

  <!-- শব্দ বিশ্লেষণ কার্ড -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ش ر ع</span>
        <h4 class="font-bold text-foreground font-serif">شَرَعُوا — শারা'ঊ</h4>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        বিধান তৈরি করা, শরীয়তের রূপ দেওয়া, কোনো প্রথাকে বাধ্যতামূলক ধর্মীয় বিধান হিসেবে আরোপ করা।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: أ ذ ن</span>
        <h4 class="font-bold text-foreground font-serif">يَأْذَن — ইয়া'যান</h4>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        অনুমতি দেওয়া, অনুমোদন করা, কর্তৃত্ব প্রদান করা। <br/>
        <em>مَا لَمْ يَأْذَن بِهِ اللَّهُ</em> = “যার কোনো অনুমতি আল্লাহ তাঁর কিতাবে দেননি।”
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      সুতরাং কুরআন এখানে একটি মৌলিক সীমানা টেনে দিচ্ছে: দ্বীনের মধ্যে কোনো কিছুকে বাধ্যতামূলক ধর্মীয় নির্দেশ হিসেবে দাবি করতে হলে সেখানে <strong>আল্লাহর সরাসরি অনুমতি ও নির্দেশ থাকতে হবে</strong>। মানবসৃষ্ট কোনো সামাজিক সংস্কার বা পূর্ববর্তী ঐতিহ্যের ভিত্তিতে আল্লাহর অননুমোদিত কোনো প্রথাকে দ্বীনের অন্তর্ভুক্ত করা কুরআন সমর্থিত নয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: মানুষকে মর্যাদাবান করার ঘোষণা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭. মানুষকে মর্যাদাবান করার ঘোষণা — সূরা আল-ইসরা ১৭:৭০</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ১৭:৭০ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-ইসরা (১৭:৭০)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُم مِّنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِّمَّنْ خَلَقْنَا تَفْضِيلًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa laqad karramnā banī Ādama wa-ḥamalnāhum fil-barri wal-baḥri wa-razaqnāhum minaṭ-ṭayyibāti wa-faḍḍalnāhum ʿalā kathīrin mimman khalaqnā tafḍīlā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “আর অবশ্যই আমরা আদম-সন্তানকে মর্যাদা দিয়েছি, স্থল ও সমুদ্রে তাদের বহন করেছি, তাদেরকে উত্তম বিষয়সমূহ থেকে রিজিক দিয়েছি এবং আমাদের সৃষ্ট অনেকের ওপর তাদেরকে বিশেষভাবে প্রাধান্য দিয়েছি।”
      </p>
    </div>
  </div>

  <div class="p-6 rounded-2xl border border-primary/20 bg-primary/5 space-y-4">
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানে <strong>كَرَّمْنَا (কাররামনা)</strong>-এর মূল ধাতু <strong>ك ر م (ক-রা-ম)</strong>, যার অর্থ মহিমান্বিত করা, সম্মানিত করা ও পূর্ণ মর্যাদা দান করা। আর <strong>بَنِي آدَم (বনী আদম)</strong> বলতে সামগ্রিক মানবজাতিকে বোঝানো হয়েছে।
    </p>

    <!-- গভীর চিন্তার প্রশ্ন -->
    <div class="p-5 rounded-xl bg-card border border-primary/30">
      <h4 class="text-base font-bold font-serif text-primary">গবেষণাধর্মী মৌলিক প্রশ্ন:</h4>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed mt-2">
        মানুষের সৃষ্টিগত মর্যাদা ও গঠন সম্পর্কে যখন কুরআন এমন ইতিবাচক ও দ্ব্যর্থহীন সম্মানসূচক ভাষা ব্যবহার করছে, তখন মানুষের কোনো স্বাভাবিক জন্মগত অঙ্গকে ধর্মীয়ভাবে “অসম্পূর্ণ”, “ত্রুটিযুক্ত”, “অপরিষ্কার” বা “অপবিত্র” হিসেবে চিহ্নিত করার ভিত্তি কোথায়? একজন মানুষ কি জন্মগতভাবেই অপবিত্র হয়ে পৃথিবীতে আসে, যার জন্য তাকে অস্ত্রোপচার করে পবিত্র করতে হবে? কুরআনিক তাত্ত্বিক কাঠামোর নিরিখে এই ধারণার কোনো ভিত্তি নেই।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: কুরআনে খতনার শব্দ নেই -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৮. কুরআনে খতনার শব্দ নেই, অথচ অন্যান্য বিধানে স্পষ্ট ভাষা বিদ্যমান</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে <strong>خِتَان (খিতান)</strong> বা খতনা সংক্রান্ত কোনো ধাতু বা পরিভাষা নেই। এটি একটি অত্যন্ত প্রণিধানযোগ্য বিষয়। কারণ কুরআনে শরীরের সূক্ষ্মাতীত বিষয়েও বিস্তারিত ও স্পষ্ট নির্দেশনা এসেছে:
  </p>

  <!-- গ্রিড তালিকা -->
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60">
      <span class="text-primary font-bold text-sm">পবিত্রতা ও তাহারাত</span>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1">অজুর ক্ষেত্রে মুখ, হাত, মাথা মোছাহ ও পা ধোয়ার পুঙ্খানুপুঙ্খ বিবরণ (সূরা আল-মায়িদা ৫:৬)।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60">
      <span class="text-primary font-bold text-sm">হজ ও মাথা মুণ্ডন</span>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1">হজের ক্ষেত্রে চুল মুণ্ডন (হালক) ও ছাঁটার (তাকসীর) সুস্পষ্ট বিধান (সূরা আল-ফাতহ ৪৮:২৭)।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60">
      <span class="text-primary font-bold text-sm">খাদ্য ও বর্জনীয়</span>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1">রক্ত, মৃত পশু ও শূকরের মাংস বর্জনের সুস্পষ্ট তালিকা (সূরা আল-বাকারা ২:১৭৩)।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অতএব, শারীরিক কর্তনের মতো একটি স্থায়ী ও গুরুত্বপূর্ণ বিষয় যদি ইসলামে কোনো মৌলিক দ্বীনি বা ধর্মীয় আবশ্যিকতা হতো, তবে তা কুরআনে অনুচ্চারিত থাকার কোনো যৌক্তিক অবকাশ থাকত না। এখানে আবার সূরা আশ-শূরা ৪২:২১-এর সাবধানবাণী স্মরণীয়:
  </p>

  <div class="p-4 rounded-xl bg-secondary/50 border border-primary/20 text-center">
    <span class="text-lg sm:text-xl font-arabic text-primary font-bold">مَا لَمْ يَأْذَن بِهِ اللَّهُ</span>
    <p class="text-sm sm:text-base font-serif text-foreground/90 mt-1">
      “যার কোনো অনুমতি আল্লাহ দেননি।”
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 9: চারটি আয়াতের ভাষাগত সাদৃশ্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৯. চারটি আয়াতের ভাষাগত সাদৃশ্য: সমন্বিত শব্দার্থিক ক্ষেত্র</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    মানুষের সৃষ্টি ও গঠন সম্পর্কিত কুরআনের চারটি প্রধান আয়াত পাশাপাশি রাখলে একটি চমৎকার অর্থগত ঐক্য ও সুসংহত ধারা দৃশ্যমান হয়:
  </p>

  <!-- 4-Card Comparative Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
    <!-- কার্ড ১ -->
    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">সূরা আত-তীন ৯৫:৪</div>
      <p class="text-lg font-arabic font-bold text-foreground">أَحْسَنِ تَقْوِيمٍ</p>
      <p class="text-xs font-serif text-muted-foreground italic">আহসানি তাকওয়ীম</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        সর্বোত্তম ও সুসংগঠিত গঠন।
      </div>
    </div>

    <!-- কার্ড ২ -->
    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">সূরা আস-সাজদাহ ৩২:৭</div>
      <p class="text-lg font-arabic font-bold text-foreground">أَحْسَنَ كُلَّ شَيْءٍ خَلَقَهُ</p>
      <p class="text-xs font-serif text-muted-foreground italic">আহসানা কুল্লা শাই'ইন খালাকাহু</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        সৃষ্ট প্রতিটি বস্তুকে নিখুঁত উত্তম করেছেন।
      </div>
    </div>

    <!-- কার্ড ৩ -->
    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">সূরা গাফির ৪০:৬৪</div>
      <p class="text-lg font-arabic font-bold text-foreground">فَأَحْسَنَ صُوَرَكُمْ</p>
      <p class="text-xs font-serif text-muted-foreground italic">ফা-আহসানা সুওয়ারাকুম</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        তোমাদের আকৃতিকে সর্বোত্তম করেছেন।
      </div>
    </div>

    <!-- কার্ড ৪ -->
    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">সূরা আল-ইনফিতার ৮২:৭</div>
      <p class="text-lg font-arabic font-bold text-foreground">فَسَوَّاكَ فَعَدَلَكَ</p>
      <p class="text-xs font-serif text-muted-foreground italic">ফাসাওয়াকা ফা'আদালাকা</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        তোমাকে সুষম ও ভারসাম্যপূর্ণ করেছেন।
      </div>
    </div>
  </div>

  <!-- সমন্বিত শব্দার্থিক ক্ষেত্র ব্যানার -->
  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <h3 class="text-base font-bold font-serif text-foreground">শব্দার্থিক কনভার্জেন্স (Semantic Convergence)</h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এই শব্দগুলো আলাদা আলাদা আয়াতে ব্যবহৃত হলেও তাদের সমন্বিত অর্থধারা অভিন্ন:
    </p>
    <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-3 font-serif font-bold text-sm sm:text-base text-foreground">
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">أَحْسَنَ (উত্তম করা)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">سَوَّى (সুষম করা)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">عَدَلَ (ভারসাম্যপূর্ণ করা)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">صَوَّرَ (আকৃতি দেওয়া)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">تَقْوِيم (যথাযথ বিন্যাস)</span>
    </div>
    <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center font-serif text-foreground/90">
      এর সম্পূর্ণ বিপরীতে অবস্থান করছে শয়তানের চ্যালেঞ্জ: <span class="font-arabic font-bold text-primary">فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</span> — “তারা অবশ্যই আল্লাহর সৃষ্টিকে পরিবর্তন করবে” (৪:১১৯)।
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 10: তাহলে আলোচ্য দাবিটির কাঠামো কী? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১০. তাহলে আলোচ্য দাবিটির কাঠামো কী? — ১০-দফা যৌক্তিক ফ্রেমওয়ার্ক</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    পুরো আলোচনাটি কুরআনের অকাট্য বক্তব্যগুলোকে একটি ধারাবাহিক যৌক্তিক কাঠামোর ওপর দাঁড় করিয়ে প্রস্তুত করা হয়েছে:
  </p>

  <!-- ১০ দফা কাঠামো তালিকা -->
  <div class="space-y-3 my-6">
    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">১</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">মানুষকে সর্বোত্তম গঠনে সৃষ্টি করা হয়েছে</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">সূরা আত-তীন ৯৫:৪ — মানুষের কোনো অঙ্গই সৃষ্টিগতভাবে অপূর্ণাঙ্গ নয়।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">২</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">আল্লাহ তাঁর সৃষ্ট প্রতিটি উপাদানকে উত্তম করেছেন</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">সূরা আস-সাজদাহ ৩২:৭ — সৃষ্টির সামগ্রিক ডিজাইনে কোনো খুঁত নেই।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">৩</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">মানুষের আকৃতি তিনি দিয়েছেন এবং নিজেই তাকে উত্তম ঘোষণা করেছেন</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">সূরা গাফির ৪০:৬৪ — সুরত ও অঙ্গসংস্থান পরম উত্তম রূপ লাভ করেছে।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">৪</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">মানুষকে সৃষ্টি, সুষম এবং ভারসাম্যপূর্ণ করা হয়েছে</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">সূরা আল-ইনফিতার ৮২:৭–৮ — অঙ্গের সংযোজন নিখুঁত সমানুপাতিকতায় বিন্যস্ত।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">৫</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">আল্লাহর সৃষ্টি পরিবর্তনের কথা শয়তানের বক্তব্যের মধ্যে এসেছে</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">সূরা আন-নিসা ৪:১১৯ — জন্মগত শারীরিক গঠন স্থায়ী পরিবর্তন করা শয়তানি প্ররোচনার নিদর্শন।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">৬</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">আল্লাহর অনুমতি ছাড়া দ্বীনের বিধান নির্ধারণের বিরুদ্ধে কুরআন প্রশ্ন তুলেছে</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">সূরা আশ-শূরা ৪২:২১ — যার কোনো অনুমতি আল্লাহ দেননি, তা দ্বীনের অপরিহার্য অংশ হতে পারে না।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">৭</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">আদম-সন্তানকে সৃষ্টিগতভাবে পূর্ণ মর্যাদা দেওয়ার অকাট্য ঘোষণা</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">সূরা আল-ইসরা ১৭:৭০ — জন্মগত কোনো শারীরিক অঙ্গকে অপবিত্র বা অশুদ্ধ গণ্য করার অবকাশ নেই।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">৮</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">কুরআনে ‘খিতান’ শব্দের সম্পূর্ণ অনুপস্থিতি</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">কুরআনে খতনা সংক্রান্ত কোনো নির্দেশ বা পরোক্ষ ইঙ্গিতও নেই।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">৯</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">কুরআনিক পদ্ধতির অখণ্ড সামঞ্জস্য (সূরা ৪:৮২ ফিল্টার)</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">যদি আল্লাহ মানুষকে আহসান তাকওয়ীমে সৃষ্টি করে থাকেন, তবে সৃষ্টিতে ছুরি চালানোর হুকুম আল্লাহর বাণীর সঙ্গে সাংঘর্ষিক।</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">১০</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">উপসংহার: দ্বীনি আবশ্যিকতা বনাম প্রাচীন সামাজিক রেওয়াজ</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">খতনা একটি প্রাচীন আঞ্চলিক বা সেমিটিক সাংস্কৃতিক প্রথা হতে পারে, কিন্তু এটি আল্লাহর নির্ধারিত কুরআনিক দ্বীন নয়।</p>
      </div>
    </div>
  </div>

  <!-- সমাপনী সারাংশ বক্স -->
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-background to-secondary/30 border border-primary/30 space-y-4 shadow-sm">
    <div class="flex items-center gap-2">
      <span class="text-xl">✨</span>
      <h3 class="text-lg font-bold font-serif text-foreground">গবেষণার সারবত্তা</h3>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      কুরআন মানুষের শারীরিক গঠনকে এক চরম নৈপুণ্যময় ও সম্মানিত সৃষ্টি হিসেবে উপস্থাপন করেছে। কোনো ঐতিহাসিক প্রথা বা প্রচলিত সংস্কার সমাজে কত দীর্ঘকাল ধরে বহাল আছে, তা কোনো প্রথাকে ঐশী ধর্মের অঙ্গ বানানোর মাপকাঠি হতে পারে না। চূড়ান্ত মানদণ্ড হলো: <strong>আল্লাহ কি তাঁর কিতাবে এর অনুমতি দিয়েছেন?</strong> কুরআনের সুস্পষ্ট সাক্ষ্য এই যে, খতনা কোনো কুরআনিক আদেশ নয়, বরং সৃষ্টিগত পূর্ণতার কুরআনিক মূলনীতির আলোকে এটি একটি বহিরাগত প্রথা।
    </p>
  </div>
</section>
`;

// Rich HTML English Content for instant 0ms bilingual switching
const richHtmlContentEn = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “Circumcision or Khitan (خِتَان, khitān) is a longstanding physical practice prevalent across Muslim societies. However, to determine the position of this custom within the textual framework of the Quran, one must examine what the Quran states regarding the human being, his primordial creation, and how the divine authority establishes legislative permissions in religion.”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  One crucial linguistic fact must be stated clearly from the outset: the word <strong>خِتَان (khitān)</strong> does not appear in any verse of the Quran. Nor does the Quran contain any direct command or indirect injunction mandating circumcision. However, before arriving at a definitive conclusion solely from the absence of a word, it is necessary to examine the interrelated vocabulary, creationist principles, and the Quranic conditions governing religious legislation in their totality.
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    ℹ️
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>Historical and Textual Fact:</strong> The term Khitan (خِتَان) is absent across all 6,236 verses of the Quran. Conversely, minute bodily rites—such as ablution (Wudu), bathing (Ghusl), ritual purity (Taharah), and head shaving during pilgrimage—are articulated in explicit, unmistakable detail.
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: In What Structure Was Humankind Created? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>1. In What Structure Was Humankind Created? — Surah At-Tin 95:4</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    At the core of this investigation lies the foundational declaration in Surah At-Tin (95:4):
  </p>

  <!-- Ayah Card 95:4 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah At-Tin (95:4)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Laqad khalaqnā al-insāna fī aḥsani taqwīm.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “We have indeed created the human being in the best of forms / optimum constitution.”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Here, the two operative lexical terms are <strong>أَحْسَنِ (aḥsan)</strong> and <strong>تَقْوِيمٍ (taqwīm)</strong>.
  </p>

  <!-- 2-Column Root Analysis -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- Card 1: Ahsan -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ح س ن (ḥ-s-n)</span>
        <h3 class="text-base font-bold font-serif text-foreground">أَحْسَنِ — Aḥsan</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        The core of this root encompasses beauty, excellence, perfection, and virtue. <strong>أَحْسَن (Aḥsan)</strong> is the superlative form of <em>حَسَن (ḥasan)</em>:
      </p>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li>Most excellent / Supreme</li>
        <li>Optimum and flawless</li>
        <li>Surpassing in beauty and equilibrium</li>
      </ul>
    </div>

    <!-- Card 2: Taqwim -->
    <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Root: ق و م (q-w-m)</span>
        <h3 class="text-base font-bold font-serif text-foreground">تَقْوِيم — Taqwīm</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        Connected to standing upright, establishing equilibrium, balancing, and placing something into an optimal state. It serves as the verbal noun (مصدر) of <em>قَوَّمَ (qawwama)</em>:
      </p>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/80 pl-2">
        <li>Optimum biological constitution</li>
        <li>Impeccable structural arrangement</li>
        <li>Harmonious and calibrated embodiment</li>
      </ul>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      Therefore, <strong>أَحْسَنِ تَقْوِيمٍ (Aḥsani Taqwīm)</strong> must not be reduced to mere facial symmetry; it encompasses the complete biological architecture and integrated balance of the human organism. The Quran categorically designates human creation as naturally flawless, devoid of congenital defects needing surgical rectification.
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: Perfection in Every Creation -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>2. Not Just Humankind: Allah Perfected All That He Created — Surah As-Sajdah 32:7</span>
    </h2>
  </div>

  <!-- Ayah Card 32:7 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah As-Sajdah (32:7)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ٱلَّذِيٓ أَحْسَنَ كُلَّ شَيْءٍ خَلَقَهُۥ ۖ وَبَدَأَ خَلْقَ ٱلْإِنسَٰنِ مِن طِينٍ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Alladhī aḥsana kulla shay'in khalaqahū, wa bada'a khalqa al-insāni min ṭīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “He Who perfected everything which He created, and began the creation of the human being from clay.”
      </p>
    </div>
  </div>

  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <h3 class="text-base font-bold font-serif text-foreground">Linguistic Analysis: The Verb and Its Universal Scope</h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      Here <strong>أَحْسَنَ (Aḥsana)</strong> appears as a past/completed tense verb (فعل ماضٍ): “He made excellent”, “He perfected”. It is paired directly with <strong>كُلَّ شَيْءٍ (kulla shay'in)</strong>:
    </p>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <div class="p-4 rounded-xl bg-background border border-border/80">
        <span class="text-primary font-bold text-sm">كُلّ (Kull)</span>
        <p class="text-sm sm:text-base font-serif text-foreground/90 mt-1">Every, all, entire—denoting absolute comprehensiveness without exception.</p>
      </div>
      <div class="p-4 rounded-xl bg-background border border-border/80">
        <span class="text-primary font-bold text-sm">شَيْء (Shay')</span>
        <p class="text-sm sm:text-base font-serif text-foreground/90 mt-1">Thing, entity, organ, or existing component in creation.</p>
      </div>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed pt-2">
      The mathematical structure is: <code class="font-mono bg-secondary px-2 py-0.5 rounded text-primary">أَحْسَنَ + كُلَّ شَيْءٍ</code> — “He perfected every single thing.” This universal affirmation excludes the notion that God designed the human body with an erroneous or redundant piece of flesh meant to be severed as a token of spiritual completeness.
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: The Formulation of Human Imagery -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>3. Direct Declaration of Human Form — Surah Ghafir 40:64</span>
    </h2>
  </div>

  <!-- Ayah Card 40:64 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Ghafir (40:64)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ٱللَّهُ ٱلَّذِي جَعَلَ لَكُمُ ٱلْأَرْضَ قَرَارًا وَٱلسَّمَاءَ بِنَاءً وَصَوَّرَكُمْ فَأَحْسَنَ صُوَرَكُمْ وَرَزَقَكُم مِّنَ ٱلطَّيِّبَٰتِ ۚ ذَٰلِكُمُ ٱللَّهُ رَبُّكُمْ ۖ فَتَبَارَكَ ٱللَّهُ رَبُّ ٱلْعَٰلَمِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Allāhu alladhī jaʿala lakumu al-arḍa qarāran was-samā'a binā'an wa-ṣawwarakum fa-aḥsana ṣuwarakum wa-razaqakum minaṭ-ṭayyibāt. Dhālikumullāhu rabbukum fa-tabārakallāhu rabbul-ʿālamīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “It is Allah Who made for you the earth a place of settlement and the sky a ceiling and formed you and perfected your forms and provided you with good things. That is Allah, your Lord; then blessed is Allah, Lord of the worlds.”
      </p>
    </div>
  </div>

  <!-- ص و ر Analysis -->
  <div class="p-6 rounded-2xl border border-primary/20 bg-primary/5 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/20 text-primary font-bold">Key Phrase: وَصَوَّرَكُمْ فَأَحْسَنَ صُوَرَكُمْ</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>صَوَّرَ (Ṣawwara)</strong> stems from <em>ص و ر (ṣ-w-r)</em>, denoting shaping, sculpting, and formatting into structural existence. <strong>صُوَر (Ṣuwar)</strong> is the plural of <em>صُورَة (ṣūrah)</em>, indicating both internal and external anatomy.
    </p>
    <div class="p-4 rounded-xl bg-card border border-border/80 text-center font-serif text-foreground font-semibold">
      صَوَّرَكُمْ (He shaped your form) ➔ فَأَحْسَنَ صُوَرَكُمْ (and subsequently perfected your forms)
    </div>
    <p class="text-sm sm:text-base font-serif text-foreground/80 leading-relaxed">
      The Divine text leaves no ambiguity: God Himself stamped human anatomy as finalized, optimum, and excellent.
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: Formation, Proportion, and Balance -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>4. Formation, Proportion, and Balance — Surah Al-Infitar 82:7–8</span>
    </h2>
  </div>

  <!-- Ayah Card 82:7-8 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-Infitar (82:7–8)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ٱلَّذِي خَلَقَكَ فَسَوَّىٰكَ فَعَدَلَكَ ۝ فِيٓ أَيِّ صُورَةٍ مَّا شَاءَ رَكَّبَكَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Alladhī khalaqaka fa-sawwāka fa-ʿadalak, fī ayyi ṣūratin mā shā'a rakkabak.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “Who created you, proportioned you, and balanced you; into whatever form He willed has He assembled you.”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Notice the consecutive sequence of three active divine verbs:
  </p>

  <!-- 3-Column Process Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="flex size-8 mx-auto items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">1</div>
      <h4 class="text-lg font-bold font-arabic text-foreground">خَلَقَكَ</h4>
      <p class="text-xs font-mono text-primary font-bold">Khalaqaka</p>
      <p class="text-sm font-serif text-foreground/80">Originated your biological existence from non-existence.</p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="flex size-8 mx-auto items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">2</div>
      <h4 class="text-lg font-bold font-arabic text-foreground">فَسَوَّاكَ</h4>
      <p class="text-xs font-mono text-primary font-bold">Fa-sawwāka</p>
      <p class="text-sm font-serif text-foreground/80">Root: س و ي — Proportioned, organized, and harmonized you.</p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="flex size-8 mx-auto items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">3</div>
      <h4 class="text-lg font-bold font-arabic text-foreground">فَعَدَلَكَ</h4>
      <p class="text-xs font-mono text-primary font-bold">Fa-ʿadalak</p>
      <p class="text-sm font-serif text-foreground/80">Root: ع د ل — Equilibrated and symmetrically balanced your body.</p>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      In verse 8, <strong>فِيٓ أَيِّ صُورَةٍ مَّا شَاءَ رَكَّبَكَ</strong> incorporates <em>رَكَّبَ (Rakkaba)</em> from root <strong>ر ك ب (r-k-b)</strong>, which denotes purposeful assembling, integrating modular biological components into a unified functional organism.
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: Alteration of Creation in Surah An-Nisa 4:119 -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>5. Alteration of Creation: Surah An-Nisa 4:119</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    The discourse now elevates to a critical theological plane. In Surah An-Nisa 4:119, Satan proclaims his deceptive strategy to corrupt humanity:
  </p>

  <!-- Ayah Card 4:119 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah An-Nisa (4:119)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَأُضِلَّنَّهُمْ وَلَأُمَنِّيَنَّهُمْ وَلَآمُرَنَّهُمْ فَلَيُبَتِّكُنَّ آذَانَ الْأَنْعَامِ وَلَآمُرَنَّهُمْ فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ ۚ وَمَن يَتَّخِذِ الشَّيْطَانَ وَلِيًّا مِّن دُونِ اللَّهِ فَقَدْ خَسِرَ خُسْرَانًا مُّبِينًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Wa la-uḍillannahum wa la-umanniyannahum wa la-āmurannahum fa-layubattikunna ādhāna al-anʿām, wa la-āmurannahum fa-layughayyirunna khalqa Allāh. Wa man yattakhidhi ash-shayṭāna waliyyan min dūni Allāhi faqad khasira khusrānan mubīnā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “And I will mislead them, and I will arouse in them [sinful] desires, and I will command them so they will slit the ears of cattle, and I will command them so they will alter the creation of Allah. And whoever takes Satan as an ally instead of Allah has certainly sustained a clear loss.”
      </p>
    </div>
  </div>

  <!-- Lexical Breakdown -->
  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">Key Clause: فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</span>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-4 rounded-xl bg-background border border-border/80 space-y-2">
        <h4 class="font-bold text-foreground font-serif">يُغَيِّرُنَّ — Yughayyirunna</h4>
        <p class="text-sm font-serif text-foreground/80 leading-relaxed">
          Root: <em>غ ي ر (gha-ya-ra)</em> — To alter, mutate, modify, mutilate, or deviate from primordial form.
        </p>
      </div>

      <div class="p-4 rounded-xl bg-background border border-border/80 space-y-2">
        <h4 class="font-bold text-foreground font-serif">خَلْقَ اللَّهِ — Khalqa Allāh</h4>
        <p class="text-sm font-serif text-foreground/80 leading-relaxed">
          Root: <em>خ ل ق (kha-la-qa)</em> — The pristine biological constitution and natural design established by Allah.
        </p>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-secondary/50 border border-primary/20 space-y-2">
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>Analytical Insight:</strong> The verse explicitly connects slitting the ears of cattle (pagan physical mutilation) with the broader transgression of altering God's biological creation (<em>فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</em>). Subjecting healthy, naturally balanced infants to permanent tissue excision directly provokes the question: does this practice constitute an unauthorized alteration of Allah's biological creation?
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: Who Determines Religious Legislation? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>6. Who Determines Religious Law? — Surah Ash-Shura 42:21</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    On whether any cultural practice can be canonized as divine religious law (Deen), the Quran erects an impenetrable boundary in Surah Ash-Shura (42:21):
  </p>

  <!-- Ayah Card 42:21 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Ash-Shura (42:21)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَمْ لَهُمْ شُرَكَاءُ شَرَعُوا لَهُم مِّنَ الدِّينِ مَا لَمْ يَأْذَن بِهِ اللَّهُ ۚ وَلَوْلَا كَلِمَةُ الْفَصْلِ لَقُضِيَ بَيْنَهُمْ ۗ وَإِنَّ الظَّالِمِينَ لَهُمْ عَذَابٌ أَلِيمٌ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Am lahum shurakā'u sharaʿū lahum mina ad-dīni mā lam ya'dhan bihi Allāh. Wa lawlā kalimatu al-faṣli la-quḍiya baynahum, wa innaẓ-ẓālimīna lahum ʿadhābun alīm.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “Or have they partners who have legislated for them in religion that which Allah has not permitted? And if not for the decisive word, it would have been judged between them. And indeed, the wrongdoers will have a painful punishment.”
      </p>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">Root: ش ر ع</span>
        <h4 class="font-bold text-foreground font-serif">شَرَعُوا — Sharaʿū</h4>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        To legislate, ordain religious codes, or decree rituals as obligatory elements of faith.
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">Root: أ ذ ن</span>
        <h4 class="font-bold text-foreground font-serif">يَأْذَن — Ya'dhan</h4>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        To permit, authorize, or sanction divine legitimacy. <br/>
        <em>مَا لَمْ يَأْذَن بِهِ اللَّهُ</em> = “That for which Allah granted no divine permission.”
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      The principle is absolute: for an act to hold status as an essential Islamic tenet, it must possess explicit divine authorization in the Scripture. Canonizing an unauthorized bodily modification as divine worship violates this Quranic criterion.
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: Inherent Dignity of Humankind -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>7. The Inherent Nobility of Humankind — Surah Al-Isra 17:70</span>
    </h2>
  </div>

  <!-- Ayah Card 17:70 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-Isra (17:70)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُم مِّنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِّمَّنْ خَلَقْنَا تَفْضِيلًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Wa laqad karramnā banī Ādama wa-ḥamalnāhum fil-barri wal-baḥri wa-razaqnāhum minaṭ-ṭayyibāti wa-faḍḍalnāhum ʿalā kathīrin mimman khalaqnā tafḍīlā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “And We have certainly honored the children of Adam and carried them on the land and sea and provided for them of the good things and preferred them over much of what We have created, with [definite] preference.”
      </p>
    </div>
  </div>

  <div class="p-6 rounded-2xl border border-primary/20 bg-primary/5 space-y-4">
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      Here <strong>كَرَّمْنَا (Karramnā)</strong> from root <em>ك ر م (k-r-m)</em> conveys conferring primordial dignity, nobility, and honor upon humanity in its natural creation.
    </p>

    <div class="p-5 rounded-xl bg-card border border-primary/30">
      <h4 class="text-base font-bold font-serif text-primary">Foundational Research Query:</h4>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed mt-2">
        When the Quran consistently articulates the human bodily creation in terms of honor, perfection, and nobility, on what biblical or cultural foundation is a natural, healthy organ deemed “congenitally impure”, “defective”, or “unclean”? Is a human born deficient by divine design, needing surgical mutilation to become spiritually acceptable? Such an idea finds no resonance in Quranic epistemology.
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: Explicit Quranic Injunctions vs Silence on Khitan -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>8. Complete Quranic Silence on Khitan vs Explicit Minor Injunctions</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    The absence of <strong>خِتَان (khitān)</strong> in the Quran is extraordinary when contrasted with how meticulous the Scripture is regarding bodily hygiene and rites:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60">
      <span class="text-primary font-bold text-sm">Purification & Wudu</span>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1">Exhaustive anatomical instructions for washing hands, faces, wiping heads, and washing feet (Surah Al-Ma'idah 5:6).</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60">
      <span class="text-primary font-bold text-sm">Pilgrimage Hair Rites</span>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1">Explicit commands regarding shaving (Halq) or trimming (Taqseer) hair during Hajj (Surah Al-Fath 48:27).</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60">
      <span class="text-primary font-bold text-sm">Dietary Boundaries</span>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1">Categorical prohibitions of blood, carrion, and swine flesh (Surah Al-Baqarah 2:173).</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Had surgical circumcision been an obligatory requirement of faith or purification, it would be unthinkable for the Quran to remain completely silent on it. Once again, Surah Ash-Shura (42:21) cautions:
  </p>

  <div class="p-4 rounded-xl bg-secondary/50 border border-primary/20 text-center">
    <span class="text-lg sm:text-xl font-arabic text-primary font-bold">مَا لَمْ يَأْذَن بِهِ اللَّهُ</span>
    <p class="text-sm sm:text-base font-serif text-foreground/90 mt-1">
      “That for which Allah has granted no authorization.”
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 9: 4-Ayah Linguistic Convergence -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>9. Linguistic Convergence Across Four Verses</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Juxtaposing these four central verses exposes an undeniable harmonic unity across Quranic ontology:
  </p>

  <!-- 4-Card Comparative Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">Surah At-Tin 95:4</div>
      <p class="text-lg font-arabic font-bold text-foreground">أَحْسَنِ تَقْوِيمٍ</p>
      <p class="text-xs font-serif text-muted-foreground italic">Aḥsani Taqwīm</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        Optimum biological configuration.
      </div>
    </div>

    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">Surah As-Sajdah 32:7</div>
      <p class="text-lg font-arabic font-bold text-foreground">أَحْسَنَ كُلَّ شَيْءٍ خَلَقَهُ</p>
      <p class="text-xs font-serif text-muted-foreground italic">Aḥsana Kulla Shay'in Khalaqahu</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        Perfection instilled in every created thing.
      </div>
    </div>

    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">Surah Ghafir 40:64</div>
      <p class="text-lg font-arabic font-bold text-foreground">فَأَحْسَنَ صُوَرَكُمْ</p>
      <p class="text-xs font-serif text-muted-foreground italic">Fa-aḥsana Ṣuwarakum</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        Forms made sublime and excellent.
      </div>
    </div>

    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <div class="text-xs font-mono font-bold text-primary">Surah Al-Infitar 82:7</div>
      <p class="text-lg font-arabic font-bold text-foreground">فَسَوَّاكَ فَعَدَلَكَ</p>
      <p class="text-xs font-serif text-muted-foreground italic">Fa-sawwāka Fa-ʿadalak</p>
      <div class="pt-2 border-t border-border/60 text-sm font-serif text-foreground/90 font-medium">
        Proportioned and symmetrically balanced.
      </div>
    </div>
  </div>

  <!-- Semantic Convergence Banner -->
  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <h3 class="text-base font-bold font-serif text-foreground">Integrated Semantic Constellation</h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      These distinct verses share a cohesive, unshakeable conceptual field:
    </p>
    <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-3 font-serif font-bold text-sm sm:text-base text-foreground">
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">أَحْسَنَ (Excellence)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">سَوَّى (Proportion)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">عَدَلَ (Equilibrium)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">صَوَّرَ (Design)</span>
      <span>+</span>
      <span class="px-3 py-1.5 rounded-xl bg-secondary border border-border">تَقْوِيم (Constitution)</span>
    </div>
    <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center font-serif text-foreground/90">
      Directly opposing this divine perfection is Satan’s subversive oath: <span class="font-arabic font-bold text-primary">فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</span> — “They will alter the creation of Allah” (4:119).
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 10: Structural Synthesis and Conclusion -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>10. The 10-Point Logical Framework & Methodological Conclusion</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    The comprehensive argument is assembled step-by-step from explicit Quranic declarations:
  </p>

  <!-- 10 Points List -->
  <div class="space-y-3 my-6">
    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">1</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Humankind is created in the optimum constitution</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Surah At-Tin 95:4 — No organ is biologically redundant or defective.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">2</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Allah perfected every single element of His creation</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Surah As-Sajdah 32:7 — The global blueprint of creation possesses zero flaws.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">3</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Allah shaped human anatomy and explicitly designated it as excellent</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Surah Ghafir 40:64 — Human morphology is divinely finalized.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">4</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Humankind was proportioned and balanced in assembly</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Surah Al-Infitar 82:7–8 — Every organ operates in calibrated harmony.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">5</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Altering Allah’s creation is explicitly linked to Satanic inducement</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Surah An-Nisa 4:119 — Mutilation of natural physiology falls under this caution.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">6</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">The Quran repudiates legislating religious rites without divine sanction</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Surah Ash-Shura 42:21 — What Allah has not permitted cannot be an article of faith.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">7</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Declaration of primordial dignity for the children of Adam</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Surah Al-Isra 17:70 — No natural limb or tissue is born impure or ungodly.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">8</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Complete absence of Khitan terminology across the Quran</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Not a single verse commands or refers to circumcision.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">9</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Methodological Consistency (Surah 4:82 Filter)</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">If God created man in Ahsan Taqwim, mandating surgical excision contradicts His own internal coherence.</p>
      </div>
    </div>

    <div class="p-4 sm:p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-4">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">10</div>
      <div>
        <h4 class="font-bold font-serif text-foreground">Synthesis: Cultural Rite vs Divine Injunction</h4>
        <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-0.5">Circumcision may be an ancient Semitic tribal custom, but it is not divine Quranic Deen.</p>
      </div>
    </div>
  </div>

  <!-- Final Synthesis Box -->
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-background to-secondary/30 border border-primary/30 space-y-4 shadow-sm">
    <div class="flex items-center gap-2">
      <span class="text-xl">✨</span>
      <h3 class="text-lg font-bold font-serif text-foreground">Substantive Synthesis</h3>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      The Quran establishes the human biological form as a pinnacle of divine artistry and honor. The longevity of a social convention does not constitute evidence of divine law. The ultimate criterion remains: <strong>Has Allah sanctioned it in His Scripture?</strong> The unequivocal Quranic testimony reveals that circumcision is not a divine command, but rather an extraneous pre-Islamic cultural custom at odds with the Quranic principle of primordial structural perfection.
    </p>
  </div>
</section>
`;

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
  category_id: categoryResearch.id,
  category_ids: [
    categoryResearch.id,
    categoryQuranic.id
  ],
  tags: tags,
  author: authorData,
  category: categoryResearch,
  categories: [
    categoryResearch,
    categoryQuranic
  ]
};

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
  category_id: categoryResearch.id,
  category_ids: [
    categoryResearch.id,
    categoryQuranic.id
  ],
  tags: tags,
  author: authorData,
  category: categoryResearch,
  categories: [
    categoryResearch,
    categoryQuranic
  ]
};

const navItem = {
  id: articleId,
  slug: articleSlug,
  title_bn: titleBn,
  title_en: titleEn
};

async function main() {
  console.log('🚀 Publishing article: ' + titleBn);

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
    let totalArticles = 277;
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
  const sqlFilePath = path.resolve('scripts/insert_circumcision_and_the_quran_article.sql');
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
  '${categoryResearch.id}',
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
  console.log('✅ scripts/insert_circumcision_and_the_quran_article.sql created successfully.');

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

  console.log('🎉 Article publication process complete!');
}

main().catch(console.error);

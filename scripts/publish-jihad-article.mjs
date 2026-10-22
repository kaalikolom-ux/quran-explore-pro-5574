// scripts/publish-jihad-article.mjs
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execSync } from 'child_process';

const ARTICLE_ID = crypto.randomUUID();
const SLUG = 'jihad-synonym-for-war-or-broader-effort-quranic-linguistics';
const NOW_ISO = new Date().toISOString();

const AUTHOR = {
  id: '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1',
  name_bn: 'আলম এম.',
  name_en: 'Alam M',
  bio_bn: 'কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।',
  bio_en: 'The Quran’s words and numbers invite deep thought. I trace those traces. I\'m Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.',
  image_url: 'https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp'
};

const CATEGORY_QURANIC = {
  id: '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  name_bn: 'কুরআনিক',
  name_en: 'Quranic',
  slug: 'quranic',
  description_bn: 'পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।',
  description_en: 'Quranic reflections, deep contemplation, and thematic explorations.',
  sort_order: 2,
  is_restricted: false,
  show_in_menu: true
};

const CATEGORY_RESEARCH = {
  id: 'e5a19d08-41fb-489d-905e-88c9f52a71b2',
  name_bn: 'গবেষণা',
  name_en: 'Research',
  slug: 'research',
  description_bn: 'পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।',
  description_en: 'Root-level linguistic, systemic, and philosophical Quranic research by Alam M.',
  sort_order: 4,
  is_restricted: false,
  show_in_menu: true
};

const TITLE_BN = 'জিহাদ: যুদ্ধের প্রতিশব্দ, নাকি বৃহত্তর প্রচেষ্টা? কুরআনের ভাষা, শব্দমূল ও প্রসঙ্গের আলোকে একটি পর্যালোচনা';
const TITLE_EN = 'Jihad: Synonym for War, or a Broader Struggle? A Review in Light of Quranic Linguistics, Root Etymology, and Context';

const EXCERPT_BN = 'জিহাদ কি কেবলই সশস্ত্র যুদ্ধ, নাকি মানুষের সার্বিক নৈতিক ও বাস্তবমুখী প্রচেষ্টা? সূরা লুকমান, আল-আনকাবুত, আন-নিসা ও আলে ইমরানের আরবি শব্দমূল (ج-ه-د), ব্যাকরণিক রূপ ও কুরআনিক প্রেক্ষাপটের নিরপেক্ষ ভাষাতাত্ত্বিক পর্যালোচনা। রুট বিশ্লেষণ ও তুলনামূলক আলোচনা। লেখক: আলম এম।';
const EXCERPT_EN = 'Is Jihad merely synonymous with war, or does it embody a broader human struggle? An objective linguistic analysis exploring the Arabic root J-H-D, grammatical variants, and contextual matrices across the Quran by Alam M.';

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'জিহাদ',
  'কিতাল',
  'শব্দমূল ج-ه-د',
  'কুরআনিক ভাষাতত্ত্ব',
  'সূরা লুকমান ৩১:১৫',
  'সূরা আল-আনকাবুত ২৯:৬৯',
  'সূরা আন-নিসা ৪:৯৫',
  'সূরা আলে ইমরান ৩:১৪২',
  'রুট বিশ্লেষণ',
  'আলম এম.'
];

const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “জিহাদ শব্দটি উচ্চারিত হলেই অনেকের মনে যুদ্ধ, অস্ত্র, সংঘর্ষ ও রক্তপাতের ছবি ভেসে ওঠে। কিন্তু কুরআনে ব্যবহৃত জিহাদ শব্দটির অর্থ কি কেবল যুদ্ধের মধ্যেই সীমাবদ্ধ? নাকি শব্দটির এমন একটি ব্যাপক অর্থক্ষেত্র রয়েছে, যা মানুষের প্রচেষ্টা, দায়িত্ব পালন, সত্যের পক্ষে অবস্থান এবং নিজের সামর্থ্যকে কাজে লাগানোর সঙ্গেও সম্পর্কিত? এই প্রশ্নের উত্তর খুঁজতে হলে কোনো প্রচলিত ধারণাকে আগাম সত্য ধরে নেওয়া যাবে না। দেখতে হবে, কুরআনে শব্দটি কোন রূপে ব্যবহৃত হয়েছে, কোন ক্রিয়ার সঙ্গে যুক্ত হয়েছে, কী পরিস্থিতিতে এসেছে এবং অন্যান্য আয়াতের সঙ্গে তার অর্থগত সম্পর্ক কী। একটি আয়াতের শব্দকে বিচ্ছিন্ন করে নয়, বরং কুরআনের সামগ্রিক বক্তব্যের আলোকে অর্থ নির্ণয় করাই এখানে মূল পদ্ধতি।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ইসলামের পরিভাষাগত আলোচনায় ‘জিহাদ’ সম্ভবত সর্বাধিক আলোচিত ও ভুলভাবে উপস্থাপিত শব্দগুলোর একটি। একদিকে সংকীর্ণ রাজনৈতিক ও উগ্রবাদী ব্যাখ্যায় একে কেবল সশস্ত্র সংঘাত বা সহিংসতার সমার্থক বানিয়ে ফেলা হয়েছে; অন্যদিকে রক্ষণাত্মক বা ক্ষমাশীল ব্যাখ্যায় এর সামগ্রিক ঐতিহাসিক ও বাস্তবিক দায়বদ্ধতার দিকটিকে অনেক সময় আড়াল করা হয়। তবে সত্য নিহিত রয়েছে নিরপেক্ষ ভাষাতাত্ত্বিক বিশ্লেষণে। কুরআনের নিজস্ব ভাষা, ব্যাকরণিক বিন্যাস এবং বিভিন্ন প্রসঙ্গে শব্দটির বহুবিধ প্রয়োগ পর্যালোচনা করলে জিহাদের প্রকৃত ব্যপ্তি ও তাৎপর্য সুস্পষ্ট হয়ে ওঠে।
</p>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    জিহাদ শব্দের মূল অর্থ: শব্দমূল থেকে অনুসন্ধান
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আরবি <strong>جَهْد (জাহদ)</strong> এবং <strong>جُهْد (জুহদ)</strong> শব্দ দুটি প্রচলিত আরবি ভাষায় সামর্থ্য, সাধ্য, পরিশ্রম ও কঠোর প্রচেষ্টার ধারণার সঙ্গে সম্পর্কিত। এদের সঙ্গে যুক্ত মূল ব্যঞ্জনা হলো কোনো লক্ষ্য অর্জনে নিজের সামর্থ্য প্রয়োগ করা এবং বাধা অতিক্রম করার চেষ্টা করা।
</p>

<!-- Table 1: Root j-h-d Derivation -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">📊</span>
      সারণি ১: শব্দমূল ج-ه-দ (j-h-d) এবং এর ব্যাকরণিক রূপসমূহ
    </h3>
    <span class="text-xs text-muted-foreground font-mono">শব্দমূল: ج - ه - د</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">আরবি শব্দরূপ</th>
          <th class="p-3 font-bold text-foreground">উচ্চারণ ও পদপ্রকৃতি</th>
          <th class="p-3 font-bold text-foreground">ব্যুৎপত্তিগত মৌলিক অর্থ</th>
          <th class="p-3 font-bold text-foreground">অর্থগত তাৎপর্য ও প্রয়োগ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَهْد</td>
          <td class="p-3 font-semibold">Jahd (বিশেষ্য)</td>
          <td class="p-3 text-foreground/90">কঠোর প্রচেষ্টা, সাধ্যের চূড়ান্ত সীমা পর্যন্ত প্রয়াস।</td>
          <td class="p-3 text-muted-foreground">কোনো কাজে সাধ্যমতো সর্বোচ্চ শক্তি প্রয়োগ করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جُهْد</td>
          <td class="p-3 font-semibold">Juhd (বিশেষ্য)</td>
          <td class="p-3 text-foreground/90">সামর্থ্য, ব্যক্তিগত শক্তি বা বাহ্যিক শক্তি।</td>
          <td class="p-3 text-muted-foreground">প্রসঙ্গভেদে মানুষের সক্ষমতার পরিমাপক।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَاهَدَ</td>
          <td class="p-3 font-semibold">Jāhada (ক্রিয়া — Form III)</td>
          <td class="p-3 text-foreground/90">প্রচেষ্টা চালানো, প্রতিরোধ বা বাধার মোকাবিলা করা।</td>
          <td class="p-3 text-muted-foreground">যেকোনো প্রতিকূলতার বিরুদ্ধে সর্বাত্মক প্রচেষ্টা অব্যাহত রাখা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جِهَاد</td>
          <td class="p-3 font-semibold">Jihād (মাসদার / ভাববাচক বিশেষ্য)</td>
          <td class="p-3 text-foreground/90">প্রচেষ্টা, সংগ্রাম বা লক্ষ্য অর্জনে সাধ্য প্রয়োগের অবিরাম প্রক্রিয়া।</td>
          <td class="p-3 text-muted-foreground">কোনো মহৎ উদ্দেশ্য বাস্তবায়নে নিজের সার্বিক সামর্থ্য উৎসর্গ করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">مُجَاهِدُونَ</td>
          <td class="p-3 font-semibold">Mujāhidūn (কর্তৃবাচক বহুবচন)</td>
          <td class="p-3 text-foreground/90">যারা প্রচেষ্টা চালায়, যারা সক্রিয়ভাবে সংগ্রাম করে।</td>
          <td class="p-3 text-muted-foreground">নিষ্ক্রিয় বসে না থেকে সক্রিয় ভূমিকা পালনকারী ব্যক্তিবর্গ।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে একটি গুরুত্বপূর্ণ পার্থক্য রয়েছে। কোনো শব্দের মূল অর্থের মধ্যে প্রচেষ্টা বা সংগ্রামের ধারণা থাকলেই তার প্রতিটি ব্যবহারকে একই বাংলা শব্দ দিয়ে অনুবাদ করতে হবে না। আবার কোনো বিশেষ প্রসঙ্গে যুদ্ধের সম্পর্ক থাকলেই শব্দটির সব ব্যবহারকে যুদ্ধের অর্থে সীমাবদ্ধ করাও যুক্তিসংগত নয়।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সুতরাং, জিহাদের অর্থ নির্ধারণে শব্দমূল প্রথম সূত্র, কিন্তু চূড়ান্ত সিদ্ধান্তের জন্য প্রয়োজন বাক্যগঠন, প্রসঙ্গ ও কুরআনে শব্দটির অন্যান্য ব্যবহার বিশ্লেষণ।
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    পিতা-মাতার প্রচেষ্টাও কি জিহাদ?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  জিহাদ যে প্রতিটি ক্ষেত্রে যুদ্ধ বোঝায় না, তার একটি স্পষ্ট উদাহরণ রয়েছে সূরা লুকমানের ১৫ নম্বর আয়াতে।
</p>

<!-- Ayah Card 1: 31:15 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা লুকমান (৩১:১৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পারিবারিক পরিমণ্ডলে ‘জাহাদা’ • وَإِن جَاهَدَاكَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِن جَاهَدَاكَ عَلَىٰ أَن تُشْرِكَ بِي مَا لَيْسَ لَكَ بِهِ عِلْمٌ فَلَا تُطِعْهُمَا ۖ وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-in jāhadāka ʿalā an tushrika bī mā laysa laka bihi ʿilmun fa-lā tuṭiʿhumā wa-ṣāḥibhumā fī al-dunyā maʿrūfā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর যদি তারা দুজন তোমাকে আমার সঙ্গে এমন কিছুকে শরিক করার জন্য প্রবল প্রচেষ্টা চালায়, যে বিষয়ে তোমার কোনো জ্ঞান নেই, তাহলে তাদের আনুগত্য করো না। তবে দুনিয়ায় তাদের সঙ্গে সদ্ভাবে সহাবস্থান করো।”
  </blockquote>
</div>

<!-- Table 2: Root Analysis 31:15 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      গুরুত্বপূর্ণ শব্দের রুট বিশ্লেষণ: সূরা লুকমান ৩১:১৫
    </h3>
    <span class="text-xs text-muted-foreground font-mono">৩১:১৫ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক পদ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক বৈশিষ্ট্য</th>
          <th class="p-3 font-bold text-foreground">শব্দার্থ ও প্রেক্ষাপট</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَاهَدَاكَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ه - د</td>
          <td class="p-3 text-foreground/90">Form III, অতীতকাল, দ্বিবচন (Dual) + দ্বিতীয় পুরুষ একবচন সর্বনাম (ka)</td>
          <td class="p-3 text-muted-foreground">“তারা দুজন (পিতা-মাতা) তোমার ওপর প্রবল চাপ বা মানসিক প্রচেষ্টা চালিয়েছে।”</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">تُشْرِكَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ش - ر - ك</td>
          <td class="p-3 text-foreground/90">Form IV, বর্তমানকালীন ভাব</td>
          <td class="p-3 text-muted-foreground">অংশীদার স্থাপন করা, কোনো কিছুকে সমকক্ষ নির্ধারণ করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">صَاحِبْهُمَا</td>
          <td class="p-3 font-arabic font-bold text-primary">ص - ح - ب</td>
          <td class="p-3 text-foreground/90">Form III আদেশবাচক ক্রিয়া (Imperative) + বহুবচন সর্বনাম (humā)</td>
          <td class="p-3 text-muted-foreground">তাদের দুজনের সঙ্গে সংশ্রব রাখো, সদ্ভাবে সহাবস্থান বজায় রাখো।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">مَعْرُوفًا</td>
          <td class="p-3 font-arabic font-bold text-primary">ع - ر - ف</td>
          <td class="p-3 text-foreground/90">কর্মবাচক বিশেষ্য (Passive Participle)</td>
          <td class="p-3 text-muted-foreground">ন্যায়সংগতভাবে, স্বীকৃত সদাচরণ ও শ্রদ্ধাশীল মনোভাবের সাথে।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে ক্রিয়ার রূপটি দ্বিবচন (Dual)। আয়াতের পূর্বাপর বক্তব্যে পিতা-মাতার উল্লেখ থাকায় <strong>jāhadāka</strong> বলতে তাঁদের দুজনের পারিবারিক চাপ ও সর্বাত্মক প্রয়াসকে বোঝানো হয়েছে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  লক্ষ করার বিষয় হলো, এখানে পিতা-মাতা সন্তানকে একটি নির্দিষ্ট বিশ্বাস গ্রহণ করানোর জন্য চাপ প্রয়োগ করছেন। তাঁদের সঙ্গে কোনো সশস্ত্র যুদ্ধ বা সহিংসতার বিবরণ নেই। ফলে এ আয়াতে ‘জাহাদা’ শব্দকে সামরিক যুদ্ধের অর্থে অনুবাদ করলে বাক্যের স্বাভাবিক অর্থই নষ্ট হবে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আবার এই একটি উদাহরণ থেকে এমন সিদ্ধান্তও নেওয়া যাবে না যে, কুরআনের সর্বত্র জিহাদ কেবল মানসিক বা নৈতিক প্রচেষ্টা বোঝায়। বরং আয়াতটি অকাট্যভাবে প্রমাণ করে—শব্দটির অর্থ নির্ধারণে প্রসঙ্গ অপরিহার্য।
</p>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    প্রচেষ্টা ও সঠিক পথের সম্পর্ক
  </h2>
</div>

<!-- Ayah Card 2: 29:69 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনকাবুত (২৯:৬৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">প্রচেষ্টার ফলশ্রুতিতে পথনির্দেশ • جَاهَدُوا فِينَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-alladhīna jāhadū fīnā lanahdiyannahum subulanā wa-inna Allāha lamaʿa al-muḥsinīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর যারা আমাদের উদ্দেশ্যে প্রচেষ্টা চালায়, আমরা অবশ্যই তাদের আমাদের পথসমূহের দিকে পরিচালিত করব। নিশ্চয়ই আল্লাহ সৎকর্মশীলদের সঙ্গে আছেন।”
  </blockquote>
</div>

<!-- Table 3: Root Analysis 29:69 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ ও ব্যাকরণগত বিশ্লেষণ: সূরা আল-আনকাবুত ২৯:৬৯
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৯:৬৯ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ ও গঠন</th>
          <th class="p-3 font-bold text-foreground">বিশ্লেষণ ও সূক্ষ্ম অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَاهَدُوا</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ه - د</td>
          <td class="p-3 text-foreground/90">Form III, অতীতকাল, পুংলিঙ্গ বহুবচন</td>
          <td class="p-3 text-muted-foreground">তারা প্রচেষ্টা চালিয়েছে বা আন্তরিকভাবে সংগ্রাম করেছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">فِينَا</td>
          <td class="p-3 font-arabic font-bold text-primary">ف - ي + ن - ا</td>
          <td class="p-3 text-foreground/90">অব্যয় (fī) + প্রথম পুরুষ বহুবচন সর্বনাম (nā)</td>
          <td class="p-3 text-muted-foreground">আক্ষরিক অর্থ ‘আমাদের মধ্যে/ক্ষেত্রে’; উদ্দেশ্যগতভাবে ‘আমাদের উদ্দেশ্যে বা আমাদের সন্তুষ্টির জন্য’।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">لَنَهْدِيَنَّهُمْ</td>
          <td class="p-3 font-arabic font-bold text-primary">ه - د - ي</td>
          <td class="p-3 text-foreground/90">দৃঢ়তাবোধক লাম (لَـ) + ভবিষ্যৎ ক্রিয়া + জোরযুক্ত নূন (ـنَّ) + সর্বনাম (hum)</td>
          <td class="p-3 text-muted-foreground">“আমরা অবশ্যই অবশ্যই তাদেরকে নিশ্চিতভাবে পথ দেখাব।” দ্বৈত নিশ্চয়তা জ্ঞাপক।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">سُبُلَنَا</td>
          <td class="p-3 font-arabic font-bold text-primary">س - ب - ل</td>
          <td class="p-3 text-foreground/90">Sabīl-এর বহুবচন (Subul) + সম্বন্ধযুক্ত সর্বনাম (nā)</td>
          <td class="p-3 text-muted-foreground">‘আমাদের পথসমূহ’। অর্থাৎ কল্যাণের পথ একটিমাত্র কাঠামোর নয়, বরং বহুমাত্রিক উপায়ের সমষ্টি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْمُحْسِنِينَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ح - س - ن</td>
          <td class="p-3 text-foreground/90">Form IV সক্রিয় কর্তৃবাচক বহুবচন (Participle)</td>
          <td class="p-3 text-muted-foreground">সৎকর্মপরায়ণ, কাজের গুণগত মান বজায় রেখে সর্বোত্তম আচরণকারী ব্যক্তিবর্গ।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে জিহাদ ও পথনির্দেশের মধ্যে সরাসরি শর্ত ও ফলাফলের সম্পর্ক স্থাপন করা হয়েছে। যারা আন্তরিক প্রচেষ্টা চালায়, তাদের জন্য পথনির্দেশের ঐশী প্রতিশ্রুতি এসেছে। আয়াতটি নিজে এই প্রচেষ্টাকে কেবল যুদ্ধ হিসেবে সীমাবদ্ধ করেনি।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এ থেকে বোঝা যায়, সত্য অনুধাবন, সঠিক সিদ্ধান্ত গ্রহণ এবং সেই অনুযায়ী জীবন পরিচালনার প্রতিটি স্তরে নিরন্তর প্রয়াস প্রয়োজন। তবে এসবকে জিহাদের অন্তর্ভুক্ত করা একটি প্রসঙ্গনির্ভর যৌক্তিক ব্যাখ্যা; আয়াতের শব্দে প্রতিটি ক্ষেত্র আলাদাভাবে তালিকাভুক্ত নেই।
</p>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    বিশ্বাসের সঙ্গে কাজ ও দায়িত্বের সম্পর্ক
  </h2>
</div>

<!-- Ayah Card 3: 4:95 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৯৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নিষ্ক্রিয় বনাম সর্বাত্মক প্রচেষ্টাকারী • لَا يَسْتَوِي الْقَاعِدُونَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    لَّا يَسْتَوِي الْقَاعِدُونَ مِنَ الْمُؤْمِنِينَ غَيْرُ أُولِي الضَّرَرِ وَالْمُجَاهِدُونَ فِي سَبِيلِ اللَّهِ بِأَمْوَالِهِمْ وَأَنفُسِهِمْ ۚ فَضَّلَ اللَّهُ الْمُجَاهِدِينَ بِأَمْوَالِهِمْ وَأَنفُسِهِمْ عَلَى الْقَاعِدِينَ دَرَجَةً ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Lā yastawī al-qāʿidūna mina al-muʾminīna ghayru ulī al-ḍarari wa-al-mujāhidūna fī sabīli Allāhi bi-amwālihim wa-anfusihim...</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “মুমিনদের মধ্যে যারা কোনো অক্ষমতায় আক্রান্ত নয়, অথচ নিষ্ক্রিয় বসে থাকে, তারা এবং যারা আল্লাহর পথে নিজেদের সম্পদ ও নিজেদের সত্তা দিয়ে প্রচেষ্টা চালায়, তারা সমান নয়। আল্লাহ সম্পদ ও জীবন দিয়ে প্রচেষ্টাকারীদের বসে থাকাদের ওপর মর্যাদায় শ্রেষ্ঠত্ব দিয়েছেন।”
  </blockquote>
</div>

<!-- Table 4: Root Analysis 4:95 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      গুরুত্বপূর্ণ শব্দের রুট বিশ্লেষণ: সূরা আন-নিসা ৪:৯৫
    </h3>
    <span class="text-xs text-muted-foreground font-mono">৪:৯৫ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">পদপ্রকৃতি ও রূপ</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও প্রায়োগিক দ্যোতনা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْقَاعِدُونَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ق - ع - د</td>
          <td class="p-3 text-foreground/90">কর্তৃবাচক বহুবচন (Active Participle)</td>
          <td class="p-3 text-muted-foreground">বসে থাকা, নিষ্ক্রিয় অবস্থায় থাকা, সামাজিক দায়িত্ব থেকে বিরত থাকা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْمُجَاهِدُونَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ه - د</td>
          <td class="p-3 text-foreground/90">Form III কর্তৃবাচক বহুবচন</td>
          <td class="p-3 text-muted-foreground">প্রচেষ্টাকারী, যারা বাধার মুখে নিজেদের সাধ্য উৎসর্গ করে সংগ্রামরত থাকে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">بِأَمْوَالِهِمْ</td>
          <td class="p-3 font-arabic font-bold text-primary">م - و - ل</td>
          <td class="p-3 text-foreground/90">উপসর্গ bi + Māl-এর বহুবচন Amwāl + সর্বনাম him</td>
          <td class="p-3 text-muted-foreground">নিজেদের অর্জিত অর্থসম্পদ ও পার্থিব উপায়-উপকরণ ব্যয় করে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أَنفُسِهِمْ</td>
          <td class="p-3 font-arabic font-bold text-primary">ن - ف - س</td>
          <td class="p-3 text-foreground/90">Nafs-এর বহুবচন Anfus + সর্বনাম him</td>
          <td class="p-3 text-muted-foreground">নিজেদের সত্তা, মানসিক ও শারীরিক শক্তি এবং জীবন উৎসর্গ করে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أُولِي الضَّرَرِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ض - ر - ر</td>
          <td class="p-3 text-foreground/90">বিশেষ্যগুচ্ছ (Idafah)</td>
          <td class="p-3 text-muted-foreground">শারীরিক বা মানসিক প্রতিবন্ধী, অসুস্থ কিংবা বাস্তবিক অক্ষমতায় আক্রান্ত ব্যক্তি।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে সম্পদ ও নিজেদের সত্তা দিয়ে প্রচেষ্টার কথা এসেছে। যুদ্ধের প্রসঙ্গ এখানে প্রাসঙ্গিক হতে পারে, কিন্তু আয়াতের বক্তব্যে প্রচেষ্টাকারীদের পরিচয় শুধু অস্ত্রধারী যোদ্ধা হিসেবে সংজ্ঞায়িত করা হয়নি। অন্যদিকে, এই আয়াতের সামরিক প্রেক্ষাপটকে পুরোপুরি অস্বীকার করাও যথাযথ হবে না।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অতএব, আয়াতটি থেকে সবচেয়ে নিরাপদ সিদ্ধান্ত হলো: কুরআনে জিহাদ এমন একটি প্রচেষ্টা, যাতে মানুষের সম্পদ ও সত্তা ব্যয় হতে পারে; এর নির্দিষ্ট ধরন নির্ধারিত হবে সংশ্লিষ্ট প্রসঙ্গ অনুসারে।
</p>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    জিহাদ ও ধৈর্য: দুটি সম্পর্কিত ধারণা
  </h2>
</div>

<!-- Ayah Card 4: 3:142 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে ইমরান (৩:১৪২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">প্রচেষ্টা ও সবরের মেলবন্ধন • جَاهَدُوا مِنْكُمْ وَيَعْلَمَ الصَّابِرِينَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَمْ حَسِبْتُمْ أَن تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَعْلَمِ اللَّهُ الَّذِينَ جَاهَدُوا مِنكُمْ وَيَعْلَمَ الصَّابِرِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Am ḥasibtum an tadkhulū al-jannata wa-lammā yaʿlami Allāhu alladhīna jāhadū minkum wa-yaʿlama al-ṣābirīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমরা কি মনে কর যে, তোমরা জান্নাতে প্রবেশ করবে, অথচ আল্লাহ এখনো তোমাদের মধ্য থেকে কারা প্রচেষ্টা চালিয়েছে এবং কারা ধৈর্যশীল, তা প্রকাশ করেননি?”
  </blockquote>
</div>

<!-- Table 5: Root Analysis 3:142 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      রুট ও অর্থ বিশ্লেষণ: সূরা আলে ইমরান ৩:১৪২
    </h3>
    <span class="text-xs text-muted-foreground font-mono">৩:১৪২ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও কুরআনিক শিক্ষা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَاهَدُوا</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ه - د</td>
          <td class="p-3 text-foreground/90">Form III অতীতকাল বহুবচন</td>
          <td class="p-3 text-muted-foreground">প্রচেষ্টা চালিয়েছে, প্রতিকূল পরিস্থিতিতে সক্রিয় ভূমিকা পালন করেছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الصَّابِرِينَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ص - ب - ر</td>
          <td class="p-3 text-foreground/90">সক্রিয় কর্তৃবাচক বহুবচন (Participle)</td>
          <td class="p-3 text-muted-foreground">ধৈর্যধারণকারী, অবিচল ও স্থির থাকা ব্যক্তিরা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">يَعْلَمِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ع - ل - م</td>
          <td class="p-3 text-foreground/90">বর্তমানকাল (Jussive under lammā)</td>
          <td class="p-3 text-muted-foreground">জ্ঞান রাখেন; প্রসঙ্গ অনুযায়ী মানুষের বাস্তব কাজের মাধ্যমে তাদের পরিচয় দৃশ্যমান হওয়া।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  জিহাদ ও সবর একই আয়াতে পাশাপাশি এসেছে। এতে বোঝা যায়, প্রচেষ্টা ও ধৈর্য পরস্পর সম্পর্কিত হলেও অভিন্ন শব্দার্থ নয়। প্রচেষ্টার পথে বাধা এলে স্থির থাকা এবং প্রতিকূলতায় ভেঙে না পড়ে লক্ষ্যপানে অবিচল থাকাই হলো ‘সবর’।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    যে প্রচেষ্টার উপকার নিজের কাছেই ফিরে আসে
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  জিহাদ সম্পর্কে আলোচনায় সূরা আল-আনকাবুতের ৬ নম্বর আয়াতটি বিশেষ গুরুত্ব বহন করে। এখানে মানুষের প্রচেষ্টার উপকারভোগী হিসেবে মানুষকেই চিহ্নিত করা হয়েছে।
</p>

<!-- Ayah Card 5: 29:6 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনকাবুত (২৯:৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">প্রচেষ্টা আত্মউন্নয়নের বর্ম • وَمَن جَاهَدَ فَإِنَّمَا يُجَاهِدُ لِنَفْسِهِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَمَن جَاهَدَ فَإِنَّمَا يُجَاهِدُ لِنَفْسِهِ ۚ إِنَّ اللَّهَ لَغَنِيٌّ عَنِ الْعَالَمِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-man jāhada fa-innamā yujāhidu li-nafsihi, inna Allāha la-ghaniyyun ʿani al-ʿālamīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর যে প্রচেষ্টা চালায়, সে তো নিজের সত্তারই কল্যাণে প্রচেষ্টা চালায়। নিশ্চয়ই আল্লাহ সমগ্র সৃষ্টিজগতের মুখাপেক্ষিতা থেকে মুক্ত।”
  </blockquote>
</div>

<!-- Table 6: Root Analysis 29:6 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দমূল ও ব্যাকরণ বিশ্লেষণ: সূরা আল-আনকাবুত ২৯:৬
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৯:৬ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক পরিচয়</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও শিক্ষণীয় দিক</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَاهَدَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ه - د</td>
          <td class="p-3 text-foreground/90">Form III অতীতকাল একবচন</td>
          <td class="p-3 text-muted-foreground">সে প্রচেষ্টা করেছে বা সংগ্রাম করেছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">يُجَاهِدُ</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ه - د</td>
          <td class="p-3 text-foreground/90">Form III বর্তমান/ভবিষ্যৎকাল</td>
          <td class="p-3 text-muted-foreground">fa-innamā দ্বারা বক্তব্যটি সীমায়িত করে জোর দেওয়া হয়েছে: সে কেবল নিজের জন্যই প্রচেষ্টা করে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">لِنَفْسِهِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ن - ف - س</td>
          <td class="p-3 text-foreground/90">অব্যয় li + Nafs + সর্বনাম hi</td>
          <td class="p-3 text-muted-foreground">নিজের সত্তার জন্য, নিজের অস্তিত্বের আত্মিক ও বাস্তব কল্যাণে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">غَنِيٌّ</td>
          <td class="p-3 font-arabic font-bold text-primary">غ - ن - ي</td>
          <td class="p-3 text-foreground/90">গুণবাচক বিশেষ্য (Adjective)</td>
          <td class="p-3 text-muted-foreground">অভাবমুক্ত, অমুখাপেক্ষী, স্বয়ংসম্পূর্ণ। সমগ্র মহাবিশ্ব থেকে আল্লাহ পরম নিরপেক্ষ।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আয়াতটির যুক্তি স্বচ্ছ ও দ্ব্যর্থহীন। মানুষের কোনো প্রচেষ্টা আল্লাহর কোনো ব্যক্তিগত অভাব পূরণ করে না। বরং সেই প্রচেষ্টার সুফল মানুষের নিজের অস্তিত্ব, বিকাশ ও পরিণতির সঙ্গে সম্পর্কিত।
</p>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    জিহাদ কি শুধু ব্যক্তিগত বিষয়?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে জিহাদের ব্যক্তিগত ও সামষ্টিক উভয় প্রেক্ষাপট রয়েছে। সূরা আত-তাওবার ৭৩ নম্বর আয়াত তার একটি গুরুত্বপূর্ণ উদাহরণ।
</p>

<!-- Ayah Card 6: 9:73 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আত-তাওবা (৯:৭৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সামষ্টিক প্রতিরোধ ও দৃঢ়তা • جَاهِدِ الْكُفَّارَ وَالْمُنَافِقِينَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَيُّهَا النَّبِيُّ جَاهِدِ الْكُفَّارَ وَالْمُنَافِقِينَ وَاغْلُظْ عَلَيْهِمْ ۚ وَمَأْوَاهُمْ جَهَنَّمُ ۖ وَبِئْسَ الْمَصِيرُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā ayyuhā al-nabiyyu jāhidi al-kuffāra wa-al-munāfiqīna wa-ughluẓ ʿalayhim wa-maʾwāhum jahannamu wa-biʾsa al-maṣīr.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে নবী, অস্বীকারকারীদের ও মুনাফিকদের বিরুদ্ধে সংগ্রাম করুন এবং তাদের প্রতি কঠোর হোন। তাদের আশ্রয়স্থল জাহান্নাম, আর তা কত নিকৃষ্ট প্রত্যাবর্তনস্থল!”
  </blockquote>
</div>

<!-- Table 7: Root Analysis 9:73 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      গুরুত্বপূর্ণ শব্দের রুট বিশ্লেষণ: সূরা আত-তাওবা ৯:৭৩
    </h3>
    <span class="text-xs text-muted-foreground font-mono">৯:৭৩ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">কুরআনিক প্রয়োগ ও তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَاهِدِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ه - د</td>
          <td class="p-3 text-foreground/90">Form III আদেশবাচক ক্রিয়া (Imperative)</td>
          <td class="p-3 text-muted-foreground">প্রচেষ্টা চালান, প্রতিরোধ গড়ে তুলুন বা সর্বাত্মক সংগ্রাম করুন।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْكُفَّارَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ك - ف - ر</td>
          <td class="p-3 text-foreground/90">Kāfir-এর বহুবচন (Plural)</td>
          <td class="p-3 text-muted-foreground">ঢেকে রাখা বা সত্য অস্বীকারকারী। কোনো নির্দিষ্ট জাতি নয়, বরং সত্য প্রত্যাখ্যানের আচরণ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْمُنَافِقِينَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ن - ف - ق</td>
          <td class="p-3 text-foreground/90">Form III সক্রিয় কর্তৃবাচক বহুবচন</td>
          <td class="p-3 text-muted-foreground">দ্বিমুখী বা কপট ব্যক্তি, যাদের প্রকাশ্য কথা ও ভেতরের উদ্দেশ্য অসঙ্গত।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">وَاغْلُظْ</td>
          <td class="p-3 font-arabic font-bold text-primary">غ - ل - ظ</td>
          <td class="p-3 text-foreground/90">Form I আদেশবাচক ক্রিয়া (Imperative)</td>
          <td class="p-3 text-muted-foreground">দৃঢ় হোন, কঠোর বা অনমনীয় অবস্থান গ্রহণ করুন।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াত থেকে জিহাদকে কেবল নিজের ব্যক্তিগত নৈতিক অনুশীলনের মধ্যে সীমাবদ্ধ করা যায় না। কারণ এখানে সামাজিক পরিমণ্ডলে অন্য ব্যক্তিদের রাজনৈতিক ও নৈতিক বিচ্যুতির বিরুদ্ধে সক্রিয় অবস্থানের নির্দেশ রয়েছে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  বিশেষভাবে লক্ষণীয়, একই আয়াতে <strong>জিহাদ (جَاهِدِ)</strong> এবং <strong>কঠোরতা (وَاغْلُظْ)</strong> আলাদা দুটি ক্রিয়াপদে এসেছে। অর্থাৎ, দুটি শব্দের অর্থ এক নয়। জিহাদকে স্বয়ংক্রিয়ভাবে শারীরিক সংঘাত হিসেবে অনুবাদ করলে এই পার্থক্য হারিয়ে যেতে পারে; আবার প্রতিটি পরিস্থিতিতে একে কেবল মৌখিক উপদেশ বললেও আয়াতের সম্ভাব্য কঠোরতামূলক বাস্তবতা উপেক্ষিত হয়।
</p>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    আল্লাহর পথে প্রচেষ্টা এবং ন্যায়বিচার
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে <strong>সাবিল (سَبِيل)</strong> শব্দের অর্থ পথ, উপায় বা অগ্রসর হওয়ার দিক। <em>ফি সাবিলিল্লাহ (فِي سَبِيلِ اللَّهِ)</em> সাধারণভাবে ‘আল্লাহর পথে’ অনুবাদ করা হয়। কিন্তু কোন কাজকে এই পথের সঙ্গে যুক্ত করা হয়েছে, তা সংশ্লিষ্ট আয়াত থেকেই বুঝতে হবে। ন্যায়বিচার, সঠিক পরিমাপ, সঠিক ওজন এবং অঙ্গীকার রক্ষা সম্পর্কে কুরআনের নির্দেশগুলো এই বাস্তব প্রচেষ্টার মূল স্তম্ভ।
</p>

<!-- Table 8: Roots of Justice and Covenant -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚖️</span>
      সারণি ২: সামাজিক ন্যায়বিচার ও অঙ্গীকারের মূলধাতু বিশ্লেষণ (৬:১৫২, ১৭:৩৫, ১৬:৯১)
    </h3>
    <span class="text-xs text-muted-foreground font-mono">আদল ও ওজনে সততা</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">আরবি পদ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">আয়াত রেফারেন্স</th>
          <th class="p-3 font-bold text-foreground">ব্যুৎপত্তিগত অর্থ ও কুরআনিক বিধান</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أَوْفُوا</td>
          <td class="p-3 font-arabic font-bold text-primary">و - ف - ي</td>
          <td class="p-3 font-mono">৬:১৫২ / ১৭:৩৫</td>
          <td class="p-3 text-foreground/90">পূর্ণ করা, যথাযথভাবে সম্পন্ন করা (Form IV আদেশবাচক)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْكَيْلَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ك - ي - ل</td>
          <td class="p-3 font-mono">৬:১৫২ / ১৭:৩৫</td>
          <td class="p-3 text-foreground/90">মাপা, আয়তন বা পরিমাণ নির্ধারণ করা। অর্থনৈতিক লেনদেনের পরিমাপ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْمِيزَانَ</td>
          <td class="p-3 font-arabic font-bold text-primary">و - ز - ن</td>
          <td class="p-3 font-mono">৬:১৫২</td>
          <td class="p-3 text-foreground/90">ওজন বা ভারসাম্য পরিমাপের যন্ত্র ও দাঁড়িপাল্লা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْقِسْطِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ق - س - ط</td>
          <td class="p-3 font-mono">৬:১৫২</td>
          <td class="p-3 text-foreground/90">ন্যায়সংগত বণ্টন, পক্ষপাতহীন সুবিচার।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْمُسْتَقِيمِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ق - و - م</td>
          <td class="p-3 font-mono">১৭:৩৫</td>
          <td class="p-3 text-foreground/90">সোজা, অবিচল, যথাযথ ও পক্ষপাতহীন ভারসাম্য।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">فَاعْدِلُوا</td>
          <td class="p-3 font-arabic font-bold text-primary">ع - د - ل</td>
          <td class="p-3 font-mono">৬:১৫২</td>
          <td class="p-3 text-foreground/90">ন্যায়সংগত আচরণ ও কথা বলা, এমনকি তা নিকটাত্মীয়ের বিরুদ্ধে গেলেও।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">بِعَهْدِ اللَّهِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ع - ه - د</td>
          <td class="p-3 font-mono">১৬:৯১</td>
          <td class="p-3 text-foreground/90">অঙ্গীকার রক্ষা করা, পারস্পরিক ও ঐশী প্রতিশ্রুতিতে বিশ্বস্ত থাকা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই নির্দেশগুলো থেকে নৈতিক প্রচেষ্টার একটি প্রত্যক্ষ ক্ষেত্র উন্মোচিত হয়: সত্য বলা, পক্ষপাত এড়ানো, বাণিজ্যিক ও সামাজিক লেনদেনে সততা বজায় রাখা এবং অন্যের অধিকার অক্ষুণ্ণ রাখা। নিজের ক্ষুদ্র স্বার্থ, পারিবারিক আনুগত্য ও আবেগের বিরুদ্ধে গিয়েও সত্যে অটল থাকা মানুষের অন্যতম প্রধান দৈনন্দিন জিহাদ।
</p>

<!-- ==================== SECTION 9 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    দাওয়াতের পদ্ধতি: প্রজ্ঞা, সদুপদেশ ও উত্তম আলোচনা
  </h2>
</div>

<!-- Ayah Card 7: 16:125 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নাহল (১৬:১২৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দাওয়াতের ত্রি-স্তরীয় পদ্ধতি • بِالْحِكْمَةِ وَالْمَوْعِظَةِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Udʿu ilā sabīli rabbika bi-al-ḥikmati wa-al-mawʿiẓati al-ḥasanati wa-jādilhum bi-allatī hiya aḥsan.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমার প্রতিপালকের পথে আহ্বান করো প্রজ্ঞার সঙ্গে, উত্তম উপদেশের মাধ্যমে এবং তাদের সঙ্গে এমন পদ্ধতিতে আলোচনা করো, যা সর্বোত্তম।”
  </blockquote>
</div>

<!-- Table 9: Root Analysis 16:125 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      গুরুত্বপূর্ণ শব্দের রুট বিশ্লেষণ: সূরা আন-নাহল ১৬:১২৫
    </h3>
    <span class="text-xs text-muted-foreground font-mono">১৬:১২৫ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">পদপ্রকৃতি</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও প্রাসঙ্গিক বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">ادْعُ</td>
          <td class="p-3 font-arabic font-bold text-primary">د - ع - و</td>
          <td class="p-3 text-foreground/90">আদেশবাচক ক্রিয়া (Imperative)</td>
          <td class="p-3 text-muted-foreground">আহ্বান জানানো, আমন্ত্রণ করা, আন্তরিক দাওয়াত দেওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْحِكْمَةِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ح - ك - م</td>
          <td class="p-3 text-foreground/90">ভাববাচক বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">প্রজ্ঞা, বুদ্ধিদীপ্ত যুক্তি, পরিবেশ ও পরিস্থিতি অনুধাবন করে সঠিক পদ্ধতিতে উপস্থাপন।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْمَوْعِظَةِ</td>
          <td class="p-3 font-arabic font-bold text-primary">و - ع - ظ</td>
          <td class="p-3 text-foreground/90">ভাববাচক বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">উপদেশ, হৃদয়গ্রাহী স্মরণিকা, যাতে কোনো রূঢ়তা বা কটুকথা নেই।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">جَادِلْهُم</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - د - ل</td>
          <td class="p-3 text-foreground/90">Form III আদেশবাচক ক্রিয়া</td>
          <td class="p-3 text-muted-foreground">যুক্তি বিনিময় করো, আলোচনা করো, সৌহার্দ্যপূর্ণ বিতর্ক ও মতবিনিময় করো।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أَحْسَنُ</td>
          <td class="p-3 font-arabic font-bold text-primary">ح - س - ن</td>
          <td class="p-3 text-foreground/90">অধিকতর উত্তম রূপ (Elative)</td>
          <td class="p-3 text-muted-foreground">সর্বোত্তম, সর্বাধিক শালীন, সুন্দর ও ভদ্রোচিত কৌশল।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এর সাথে সূরা আল-বাকারার ২৫৬ নম্বর আয়াতের অমীয় ঘোষণা যুক্ত: <strong>লָা ইকরָাহা ফিদ-দীন (لَا إِكْرَاهَ فِي الدِّينِ)</strong>—‘দীনের ব্যাপারে কোনো জবরদস্তি নেই’। <em>ইকরাহ (إِكْرَاه)</em> এসেছে <strong>ك-ر-ه</strong> মূল থেকে, যার অর্থ বাধ্য করা বা অনিচ্ছা সত্ত্বেও চাপ প্রয়োগ করা। এই দুটি আয়াত দ্ব্যর্থহীনভাবে প্রমাণ করে, বিশ্বাসের বিস্তার ও আহ্বান কখনোই অস্ত্রের বলপ্রয়োগের দ্বারা হতে পারে না; বরং তা প্রজ্ঞা, যুক্তি ও নৈতিক শ্রেষ্ঠত্বের মাধ্যমেই সম্পন্ন হতে হবে।
</p>

<!-- ==================== SECTION 10 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১০</span>
    যুদ্ধের প্রসঙ্গ কি কুরআনে নেই? কিতাল বনাম জিহাদ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  জিহাদকে কেবল যুদ্ধের অর্থে সীমাবদ্ধ করা যেমন মারাত্মক ভুল, তেমনি কুরআনে যুদ্ধের কোনো বিধান নেই দাবি করাও বাস্তববিমুখ। কুরআন সুনির্দিষ্ট যুদ্ধ, আত্মরক্ষা এবং সংঘাতের কঠোর নীতিমালা নির্ধারণ করে দিয়েছে। তবে লক্ষণীয় বিষয় হলো—কুরআনে যুদ্ধের জন্য যে শব্দটি নির্দিষ্টভাবে ব্যবহৃত হয়েছে, তা হলো <strong>ক্বিতাল (قِتَال)</strong>, জিহাদ নয়।
</p>

<!-- Ayah Card 8: 2:190 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:১৯০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">যুদ্ধের নীতি ও সীমালঙ্ঘন নিষেধ • وَقَاتِلُوا فِي سَبِيلِ اللَّهِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَقَاتِلُوا فِي سَبِيلِ اللَّهِ الَّذِينَ يُقَاتِلُونَكُمْ وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-qātilū fī sabīli Allāhi alladhīna yuqātilūnakum wa-lā taʿtadū, inna Allāha lā yuḥibbu al-muʿtadīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর আল্লাহর পথে তাদের বিরুদ্ধে যুদ্ধ করো, যারা তোমাদের বিরুদ্ধে যুদ্ধ করে; কিন্তু সীমালঙ্ঘন করো না। নিশ্চয়ই আল্লাহ সীমালঙ্ঘনকারীদের পছন্দ করেন না।”
  </blockquote>
</div>

<!-- Table 10: Comparative Analysis Qital vs Jihad -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚔️</span>
      সারণি ৩: ক্বিতাল (قتال) বনাম জিহাদ (جهاد) তুলনামূলক শব্দতাত্ত্বিক রূপরেখা
    </h3>
    <span class="text-xs text-muted-foreground font-mono">ভাষাতাত্ত্বিক বৈসাদৃশ্য</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">বৈশিষ্ট্য</th>
          <th class="p-3 font-bold text-foreground">ক্বিতাল (قِتَال)</th>
          <th class="p-3 font-bold text-foreground">জিহাদ (جِهَاد)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold">মূল অক্ষর (Root)</td>
          <td class="p-3 font-arabic text-base font-bold text-primary">ق - ت - ل</td>
          <td class="p-3 font-arabic text-base font-bold text-primary">ج - ه - د</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold">মৌলিক অর্থ</td>
          <td class="p-3 text-foreground/90">সশস্ত্র সংঘাত, যুদ্ধ, হত্যা বা প্রাণনাশের মুখোমুখি হওয়া।</td>
          <td class="p-3 text-foreground/90">প্রচেষ্টা, সাধনা, সাধ্যের পরাকাষ্ঠা প্রদর্শন ও সংগ্রাম।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold">অর্থের পরিসর</td>
          <td class="p-3 text-muted-foreground">নির্দিষ্ট পরিস্থিতিতে কার্যকর সামরিক প্রতিরক্ষা ব্যবস্থা।</td>
          <td class="p-3 text-muted-foreground">ব্যক্তিগত, পারিবারিক, বুদ্ধিবৃত্তিক ও সামষ্টিক সার্বজনীন প্রচেষ্টা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-bold">কুরআনিক সীমা</td>
          <td class="p-3 text-muted-foreground">কেবল আক্রমণকারীদের বিরুদ্ধে এবং সীমালঙ্ঘন নিষিদ্ধ (২:১৯০)।</td>
          <td class="p-3 text-muted-foreground">সর্বদা নিজের সত্তার কল্যাণে এবং সত্য প্রতিষ্ঠার লক্ষ্যে (২৯:৬, ২৯:৬৯)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  একইভাবে সূরা আল-আনফালের ৬০ নম্বর আয়াতে বলা হয়েছে: <em>“আর তাদের মোকাবিলার জন্য তোমাদের সাধ্যানুযায়ী শক্তি প্রস্তুত করো”</em> (<strong>وَأَعِدُّوا لَهُم مَّا اسْتَطَعْتُم مِّن قُوَّةٍ</strong>)। এখানে <strong>أَعِدُّوا (আ‘ইদ্দূ)</strong> এসেছে <strong>ع-د-د</strong> মূল থেকে, যার অর্থ প্রস্তুতি নেওয়া বা উপকরণ সাজানো; এবং <strong>قُوَّة (কুওয়াহ)</strong> এসেছে <strong>ق-و-ي</strong> মূল থেকে, যার অর্থ শক্তি ও সামর্থ্য। এটি প্রমাণ করে রাষ্ট্র ও সমাজের সার্বিক সুরক্ষায় সামরিক প্রতিরক্ষা সক্ষমতা গড়ে তোলা কুরআনের নীতি, কিন্তু তাকে নির্বিচার সহিংসতা বা নিরীহ মানুষ হত্যার হাতিয়ার করার কোনো সুযোগ কুরআন দেয়নি।
</p>

<!-- ==================== SECTION 11 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১১</span>
    ভবিষ্যৎ সম্পর্কে নিশ্চিত দাবি এবং অদৃশ্যের জ্ঞান
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সমসাময়িক অনেক বক্তা ও লেখক 특정 রাজনৈতিক সংঘাত কিংবা ভবিষ্যৎ যুদ্ধকে কিয়ামতের নির্দিষ্ট আলামত বলে প্রচার করেন এবং নিজেদের মনগড়া ব্যাখ্যাকে কুরআনের নামে উপস্থাপন করেন। অথচ কুরআন স্বয়ং কোনো ব্যক্তির পক্ষ থেকে ভবিষ্যৎ অদৃশ্যের নিশ্চিত জ্ঞানের দাবি নাকচ করে দিয়েছে:
</p>

<!-- Ayah Card 9: 6:50 & 7:188 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:১৮৮)
    </span>
    <span class="text-xs text-muted-foreground font-mono">গায়িবের জ্ঞান একমাত্র আল্লাহর • وَلَوْ كُنتُ أَعْلَمُ الْغَيْبَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قُل لَّا أَمْلِكُ لِنَفْسِي نَفْعًا وَلَا ضَرًّا إِلَّا مَا شَاءَ اللَّهُ ۚ وَلَوْ كُنتُ أَعْلَمُ الْغَيْبَ لَاسْتَكْثَرْتُ مِنَ الْخَيْرِ وَمَا مَسَّنِيَ السُّوءُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qul lā amliku li-nafsī nafʿan wa-lā ḍarran illā mā shāʾa Allāh. Wa-law kuntu aʿlamu al-ghayba la-istakthartu mina al-khayri wa-mā massaniya al-sūʾ.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “বলো, আল্লাহ যা ইচ্ছা করেন তা ছাড়া আমি নিজের কল্যাণ বা অকল্যাণের ওপর কোনো কর্তৃত্ব রাখি না। আর যদি আমি অদৃশ্যের জ্ঞান রাখতাম, তবে অনেক কল্যাণ অর্জন করে নিতে পারতাম এবং কোনো অকল্যাণ আমাকে স্পর্শ করত না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  রাসূলুল্লাহ (সা.) স্বয়ং যেখানে নিজেকে অদৃশ্যের নিশ্চিত জ্ঞানে স্বাধীন ক্ষমতার অধিকারী নন বলে ঘোষণা করেছেন (সূরা আল-আনআম ৬:৫০: <strong>وَلَا أَعْلَمُ الْغَيْبَ</strong>), সেখানে কোনো তৃতীয় পক্ষের পক্ষে ভবিষ্যৎ কোনো যুদ্ধ বা অঞ্চলকে নির্দিষ্ট করে অকাট্য কুরআনিক ভবিষ্যদ্বাণী হিসেবে দাবি করার কোনো যৌক্তিক ভিত্তি নেই।
</p>

<!-- ==================== SECTION 12 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১২</span>
    প্রচলিত শব্দার্থের বদলে কুরআনের নিজস্ব ব্যবহার
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  একটি পরিভাষা বর্তমান যুগে যে পারিভাষিক রূপ ধারণ করেছে, কুরআনের নাজিলের সময় তা একই অর্থে ব্যবহৃত হয়েছিল বলে অন্ধভাবে ধরে নেওয়া মারাত্মক বিভ্রান্তি তৈরি করে। যেমন:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li><strong>شَهِيد (শহীদ):</strong> মূল অক্ষর <span class="font-arabic font-bold text-primary">ش-ه-د</span>। এর মৌলিক অর্থ ‘সাক্ষী হওয়া’, ‘প্রত্যক্ষ করা’ বা ‘উপস্থিত থাকা’। কুরআনে অধিকাংশ আয়াতেই শহীদ এসেছে প্রত্যক্ষদর্শী সাক্ষী বা সত্যের সাক্ষ্যদাতা অর্থে, কেবল যুদ্ধে প্রাণ বিসর্জনকারী হিসেবে নয়।</li>
  <li><strong>كَافِر (কাফির):</strong> মূল অক্ষর <span class="font-arabic font-bold text-primary">ك-ف-ر</span>। এর প্রাথমিক অর্থ ‘ঢেকে ফেলা’ বা ‘অস্বীকার করা’। কুরআন একে কোনো জাতিগত পরিচয় হিসেবে ব্যবহার করেনি, বরং সত্য জেনেও তা প্রত্যাখ্যান করার কর্মপ্রক্রিয়া হিসেবে চিত্রিত করেছে।</li>
</ul>

<!-- ==================== SECTION 13 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৩</span>
    সংখ্যাগরিষ্ঠের মত কি সত্যের চূড়ান্ত মানদণ্ড?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কোনো ধর্মীয় ব্যাখ্যা যদি শত শত বছর ধরে চলে আসে বা অধিকাংশ মানুষ তা অন্ধভাবে অনুসরণ করে, তবে তা স্বয়ংক্রিয়ভাবে অকাট্য সত্য হয়ে যায় না। সত্যের মানদণ্ড হলো ঐশী বার্তার মূল শব্দমূল ও প্রসঙ্গের সামঞ্জস্যতা।
</p>

<!-- Ayah Card 10: 6:116 & 4:82 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনআম (৬:১১৬) ও সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সংখ্যাগরিষ্ঠতা বনাম সত্যের ফিল্টার</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِن تُطِعْ أَكْثَرَ مَن فِي الْأَرْضِ يُضِلُّوكَ عَن سَبِيلِ اللَّهِ ۚ إِن يَتَّبِعُونَ إِلَّا الظَّنَّ وَإِنْ هُمْ إِلَّا يَخْرُصُونَ ۝
  </p>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ (৬:১১৬):</strong> “আর তুমি যদি পৃথিবীর অধিকাংশ মানুষের আনুগত্য করো, তবে তারা তোমাকে আল্লাহর পথ থেকে বিচ্যুত করবে। তারা কেবল অনুমানের অনুসরণ করে এবং আন্দাজনির্ভর কথা বলে।”
  </blockquote>

  <div class="mt-4 pt-4 border-t border-border/70">
    <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
    </p>
    <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
      <strong>অনুবাদ (৪:৮২):</strong> “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? আর যদি এটি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে আসত, তবে তারা এতে বহু অসংগতি খুঁজে পেত।”
    </blockquote>
  </div>
</div>

<!-- ==================== SECTION 14 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৪</span>
    মানুষের সামর্থ্য, কাজ এবং দায়িত্ব
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে মানব অস্তিত্বের মূল উদ্দেশ্যকে দায়িত্ব ও কাজের গুণগত মানের সঙ্গে সম্পর্কিত করা হয়েছে। সূরা আল-মুলকের ২ নম্বর আয়াতে স্পষ্ট করা হয়েছে:
</p>

<blockquote class="p-4 rounded-xl bg-card border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 my-4">
  <strong>الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا</strong><br />
  “যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন, যাতে তিনি তোমাদের পরীক্ষা করতে পারেন যে, তোমাদের মধ্যে কাজে কে সর্বোত্তম।” (৬৭:২)
</blockquote>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>عَمَل (আমল)</strong>-এর মূল অক্ষর হলো <span class="font-arabic font-bold text-primary">ع-م-ل</span>, যার অর্থ সম্পাদিত কাজ বা বাস্তব প্রয়াস; এবং <strong>أَحْسَنُ (আহসান)</strong> এসেছে <span class="font-arabic font-bold text-primary">ح-س-ن</span> মূল থেকে, যার অর্থ অধিকতর সৌন্দর্য ও উৎকর্ষ। মানুষের জীবন কেবল স্লোগান দেওয়া বা বাহ্যিক পরিচিতির মধ্যে সীমাবদ্ধ নয়; বরং সময়, সম্পদ, মেধা ও শক্তির সর্বোচ্চ কার্যকর বিনিয়োগের মাধ্যমে ন্যায় ও কল্যাণ প্রতিষ্ঠাই হলো পরীক্ষা।
</p>

<!-- ==================== SECTION 15 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৫</span>
    উপসংহার: জিহাদের প্রকৃত অর্থ নির্ধারণে চূড়ান্ত সিদ্ধান্ত
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের সার্বিক ভাষাতাত্ত্বিক বিশ্লেষণ থেকে আমরা নিম্নোক্ত ৫টি সুনির্দিষ্ট সিদ্ধান্তে উপনীত হতে পারি:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 font-sans">
  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">১</span>
      প্রচেষ্টা ও সংগ্রামের সার্বজনীনতা
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      জিহাদ শব্দের মূল ভিত্তি হলো সাধ্যের চূড়ান্ত প্রয়োগ। সূরা লুকমান ৩১:১৫-এ অমুসলিম পিতা-মাতার চেষ্টার ক্ষেত্রে এবং ২৯:৬৯-এ সত্যের অন্বেষণে এই শব্দ ব্যবহৃত হয়েছে, যার সঙ্গে যুদ্ধের কোনো সম্পর্ক নেই।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">২</span>
      কিতাল ও জিহাদের ভাষাতাত্ত্বিক বৈসাদৃশ্য
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      সশস্ত্র যুদ্ধের জন্য কুরআন ‘ক্বিতাল’ (ق-ت-ل) শব্দ ব্যবহার করেছে। সব জিহাদ যুদ্ধ নয়; যুদ্ধ হলো বিশেষ সংকটকালে আত্মরক্ষামূলক ক্বিতালের অংশ।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">৩</span>
      ফি সাবিলিল্লাহ-র বহুমুখী ক্ষেত্র
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      আল্লাহর পথে প্রচেষ্টা মানে কেবল রণক্ষেত্র নয়; ব্যবসায়ে সঠিক মাপ দেওয়া, সত্য কথা বলা, চুক্তি রক্ষা করা এবং দুর্বলদের অধিকার প্রতিষ্ঠাও ফি সাবিলিল্লাহ-র অপরিহার্য রূপ।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">৪</span>
      উপকার নিজের সত্তার জন্য
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      মানুষের প্রচেষ্টা আল্লাহর কোনো মুখাপেক্ষিতা মেটায় না (২৯:৬)। সে যা ত্যাগ ও শ্রম দেয়, তা তার নিজের মানবিক ও আধ্যাত্মিক উত্তরণ ঘটায়।
    </p>
  </div>
</div>

<div class="my-6 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary">
  <h4 class="font-sans font-bold text-base text-foreground mb-2">মূল উপলব্ধি</h4>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    জিহাদকে কেবল যুদ্ধ, হত্যা বা অস্ত্র ব্যবহারের সমার্থক করে ফেললে কুরআনে শব্দটির অন্যান্য গভীর ব্যবহার হারিয়ে যায়। আবার শব্দটির বিস্তৃত অর্থ দেখানোর নামে আত্মরক্ষামূলক যুদ্ধের স্পষ্ট বিধান অস্বীকার করলেও সামগ্রিক পাঠ অসম্পূর্ণ থাকে। কুরআনের বার্তা বুঝতে হলে শব্দমূল, ক্রিয়ার গঠন, আয়াতের প্রসঙ্গ এবং অন্যান্য আয়াতের সাথে অর্থগত সামঞ্জস্যকে একসঙ্গে বিবেচনা করতে হবে। মানুষ কি সত্য যাচাই করছে, ন্যায় প্রতিষ্ঠা করছে, নিজের ভুল সংশোধন করছে এবং অন্যের অধিকার রক্ষা করছে? এই মৌলিক প্রশ্নগুলোর উত্তর খোঁজার নিরন্তর প্রচেষ্টাই হলো কুরআনের প্রকৃত ‘জিহাদ’।
  </p>
</div>

</div>`;

// Update staticArticlesMeta.ts
function updateMeta() {
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let content = fs.readFileSync(metaPath, 'utf8');

  const metaObj = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: NOW_ISO,
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH]
  };

  const metaJson = JSON.stringify(metaObj, null, 2);
  const anchor = 'export const STATIC_ARTICLES_META = [\n';

  if (!content.includes(anchor)) {
    throw new Error('Anchor not found in staticArticlesMeta.ts');
  }

  content = content.replace(anchor, anchor + metaJson + ',\n');
  fs.writeFileSync(metaPath, content, 'utf8');
  console.log('Successfully updated src/lib/staticArticlesMeta.ts');
}

// Update staticArticlesData.ts
function updateData() {
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let content = fs.readFileSync(dataPath, 'utf8');

  const dataObj = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: NOW_ISO,
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH],
    content_bn: CONTENT_BN
  };

  const dataJson = JSON.stringify(dataObj, null, 2);
  const anchor = 'export const STATIC_ARTICLES = [\n';

  if (!content.includes(anchor)) {
    throw new Error('Anchor not found in staticArticlesData.ts');
  }

  content = content.replace(anchor, anchor + dataJson + ',\n');
  fs.writeFileSync(dataPath, content, 'utf8');
  console.log('Successfully updated src/lib/staticArticlesData.ts');
}

// Generate SQL insert for D1
function generateSqlForD1() {
  const sqlPath = path.resolve('scratch/insert-jihad-article.sql');
  const escapeSql = (str) => (str ? str.replace(/'/g, "''") : '');

  const sql = `INSERT OR REPLACE INTO articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  cover_image_url,
  author_id,
  category_id,
  published,
  published_at,
  created_at,
  updated_at,
  tags
) VALUES (
  '${ARTICLE_ID}',
  '${SLUG}',
  '${escapeSql(TITLE_BN)}',
  '${escapeSql(TITLE_EN)}',
  '${escapeSql(EXCERPT_BN)}',
  '${escapeSql(EXCERPT_EN)}',
  '${escapeSql(CONTENT_BN)}',
  NULL,
  '${AUTHOR.id}',
  '${CATEGORY_QURANIC.id}',
  1,
  '${NOW_ISO}',
  '${NOW_ISO}',
  '${NOW_ISO}',
  '${escapeSql(JSON.stringify(TAGS))}'
);`;

  fs.writeFileSync(sqlPath, sql, 'utf8');
  console.log('Generated SQL file for D1 at', sqlPath);
}

updateMeta();
updateData();
generateSqlForD1();
console.log('Article successfully published locally! ID:', ARTICLE_ID, 'Slug:', SLUG);

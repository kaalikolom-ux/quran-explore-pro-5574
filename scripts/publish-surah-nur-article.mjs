// scripts/publish-surah-nur-article.mjs
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ARTICLE_ID = crypto.randomUUID();
const SLUG = 'surah-an-nur-24-1-10-zina-testimony-truth-falsehood-linguistic-analysis';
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

const TITLE_BN = 'সূরা আন-নূর ২৪:১–১০: যিনা, সাক্ষ্য ও সত্য-মিথ্যার সামঞ্জস্য';
const TITLE_EN = 'Surah An-Nur 24:1–10: Zina, Testimony, and the Balance of Truth and Falsehood';

const EXCERPT_BN = 'কুরআনের শব্দকে কেবল দীর্ঘদিনের প্রচলিত অর্থে গ্রহণ না করে আরবি শব্দমূল (যিনা, জালদ, মুহসানাত, মুশরিক, সাক্ষ্য) এবং ৪:৮২ আয়াতের সার্বিক সামঞ্জস্যের মানদণ্ডে নিরপেক্ষ ভাষাতাত্ত্বিক পর্যালোচনা। রুট বিশ্লেষণ ও তুলনামূলক গবেষণা। লেখক: আলম এম।';
const EXCERPT_EN = 'A rigorous linguistic analysis of Surah An-Nur (24:1-10) examining the Arabic roots of Zina, Jald, Muhsanat, Mushrik, and Testimony through the consistency matrix of Surah An-Nisa (4:82) by Alam M.';

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'সূরা আন-নূর',
  '২৪:১-১০',
  'যিনা',
  'জালদ',
  'মুহসানাত',
  'মুশরিক',
  'সাক্ষ্য',
  'লিয়ান',
  '৪:৮২ ফিল্টার',
  'রুট বিশ্লেষণ',
  'আলম এম.'
];

const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের কোনো শব্দকে দীর্ঘদিন ধরে একটি নির্দিষ্ট অর্থে ব্যবহার করা হয়েছে বলেই সেই অর্থকে প্রশ্নাতীত ধরে নেওয়া যায় না। আবার প্রচলিত অর্থের সঙ্গে আমাদের পরিচয় কম, এমন কোনো বিকল্প অর্থ সামনে এলেই সেটিকে সঠিক বলেও গ্রহণ করা যায় না। শব্দের মূল, গঠন, বাক্যে তার ভূমিকা, কুরআনের অন্যান্য প্রয়োগ এবং আয়াতগুলোর পারস্পরিক সামঞ্জস্য—সবকিছু বিবেচনা করেই অর্থ নির্ধারণ করতে হয়। সূরা আন-নূরের প্রথম দশটি আয়াতে যিনা, যিনাকারী, মুহসানাত, মুশরিক, সাক্ষ্য, অপবাদ, অভিশাপ ও আল্লাহর ক্রোধের মতো গুরুত্বপূর্ণ শব্দ এসেছে। প্রচলিত অনুবাদে এই আয়াতগুলোকে প্রধানত অবৈধ যৌনসম্পর্ক, তার শাস্তি এবং স্বামী-স্ত্রীর মধ্যে অপবাদের বিধান হিসেবে বোঝানো হয়। কিন্তু এসব শব্দের অর্থ ও আয়াতগুলোর বক্তব্য নতুন করে ভাষাতাত্ত্বিক বিশ্লেষণের দাবি রাখে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে দুটি বিষয় আলাদা রাখা জরুরি। প্রথমত, আরবি শব্দের মূল ও ব্যাকরণ থেকে কী অর্থ পাওয়া যায়। দ্বিতীয়ত, সেই অর্থের ভিত্তিতে পুরো আয়াতের কী ব্যাখ্যা দাঁড়ায়। কোনো একটি শব্দের বিকল্প অর্থ সম্ভব হলেই পুরো আয়াতের প্রচলিত অর্থ বাতিল হয়ে যায় না। একইভাবে, প্রচলিত অনুবাদ দীর্ঘদিন ব্যবহৃত হয়েছে বলেই তার প্রতিটি অর্থ স্বয়ংক্রিয়ভাবে প্রমাণিত হয় না।
</p>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    সূরা আন-নূর ২৪:১: স্পষ্ট আয়াত ও অনুসরণীয় নির্দেশনা
  </h2>
</div>

<!-- Ayah Card 1: 24:1 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সুস্পষ্ট ও বিধিবদ্ধ বিধান • سُورَةٌ أَنزَلْنَاهَا وَفَرَضْنَاهَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    سُورَةٌ أَنزَلْنَاهَا وَفَرَضْنَاهَا وَأَنزَلْنَا فِيهَا آيَاتٍ بَيِّنَاتٍ لَّعَلَّكُمْ تَذَكَّرُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Sūratun anzalnāhā wa-faraḍnāhā wa-anzalnā fīhā āyātin bayyinātin laʿallakum tadhakkarūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “একটি সূরা, যা আমরা অবতীর্ণ করেছি এবং যার বিধান নির্ধারণ করেছি। এতে আমরা সুস্পষ্ট আয়াত নাজিল করেছি, যাতে তোমরা স্মরণ করো ও উপলব্ধি করো।”
  </blockquote>
</div>

<!-- Table 1: Root Analysis 24:1 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">📊</span>
      সারণি ১: মূলশব্দ ও ব্যুৎপত্তিগত বিশ্লেষণ (সূরা আন-নূর ২৪:১)
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:১ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক পদ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">পদপ্রকৃতি ও রূপ</th>
          <th class="p-3 font-bold text-foreground">ব্যুৎপত্তিগত মৌলিক অর্থ ও প্রায়োগিক দ্যোতনা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">سُورَةٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">س - و - ر</td>
          <td class="p-3 text-foreground/90">বিশেষ্য (Noun)</td>
          <td class="p-3 text-muted-foreground">প্রাচীরঘেরা নির্দিষ্ট অংশ, পর্যায় বা অধ্যায়। একে কোনো নিশ্চিত প্রমাণ ছাড়া কেবল ‘উচ্চতর স্তরে ওঠার সহজ নির্দেশনা’ বলা প্রতিষ্ঠিত ভাষাতাত্ত্বিক সিদ্ধান্ত নয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أَنزَلْنَاهَا</td>
          <td class="p-3 font-arabic font-bold text-primary">ن - ز - ل</td>
          <td class="p-3 text-foreground/90">Form IV অতীতকাল + সর্বনাম hā</td>
          <td class="p-3 text-muted-foreground">মৌলিক অর্থ নিচে নামা বা অবতরণ করা। Form IV ‘আনজালা’ কোনো বিষয়কে ওপর থেকে অবতীর্ণ করার অর্থ প্রকাশ করে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">فَرَضْنَاهَا</td>
          <td class="p-3 font-arabic font-bold text-primary">ف - ر - ض</td>
          <td class="p-3 text-foreground/90">Form I অতীতকাল + সর্বনাম hā</td>
          <td class="p-3 text-muted-foreground">নির্দিষ্ট করা, নির্ধারিত অংশ স্থির করা কিংবা অলঙ্ঘনীয় বাধ্যতামূলক বিধান হিসেবে কার্যকর করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">بَيِّنَاتٍ</td>
          <td class="p-3 font-arabic font-bold text-primary">ب - ي - ن</td>
          <td class="p-3 text-foreground/90">Form II স্ত্রীলিঙ্গ বহুবচন বিশেষণ</td>
          <td class="p-3 text-muted-foreground">সুস্পষ্ট নিদর্শন, পরিষ্কার ও প্রাঞ্জলভাবে ব্যাখ্যাত আয়াত—যা সত্য ও মিথ্যার পার্থক্য সুস্পষ্ট করে দেয়।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতের সুস্পষ্ট ঘোষণা হলো, সূরাটির প্রতিটি আয়াত পরিষ্কার এবং এর নির্দেশনার একটি সরাসরি বিধিবদ্ধ ও আইনি বাধ্যবাধকতা রয়েছে। পরবর্তী আয়াতগুলোর অর্থ নির্ধারণের সময় এই মৌলিক ভূমিকাটি মনে রাখা আবশ্যক।
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    সূরা আন-নূর ২৪:২: যিনা ও জালদ শব্দের অর্থ
  </h2>
</div>

<!-- Ayah Card 2: 24:2 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">যিনা ও দণ্ডবিধি • الزَّانِيَةُ وَالزَّانِي فَاجْلِدُوا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    الزَّانِيَةُ وَالزَّانِي فَاجْلِدُوا كُلَّ وَاحِدٍ مِّنْهُمَا مِائَةَ جَلْدَةٍ ۖ وَلَا تَأْخُذْكُم بِهِمَا رَأْفَةٌ فِي دِينِ اللَّهِ إِن كُنتُمْ تُؤْمِنُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ وَلْيَشْهَدْ عَذَابَهُمَا طَائِفَةٌ مِّنَ الْمُؤْمِنِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Az-zāniyatu waz-zānī fajlidū kulla wāḥidin minhumā mi'ata jaldatin wa-lā ta'khudh'kum bihimā ra'fatun fī dīni Allāhi in kuntum tu'minūna bi-Allāhi wa-l-yawmi-l-ākhiri wa-l-yashhad ʿadhābahumā ṭā'ifatun mina-l-mu'minīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>প্রচলিত অনুবাদ:</strong> “ব্যভিচারিণী ও ব্যভিচারী—তাদের প্রত্যেককে একশত বেত্রাঘাত করো। আল্লাহর বিধান কার্যকর করার ক্ষেত্রে তাদের প্রতি দয়া যেন তোমাদের প্রভাবিত না করে, যদি তোমরা আল্লাহ ও শেষ দিবসে বিশ্বাস করো। আর মুমিনদের একটি দল যেন তাদের শাস্তি প্রত্যক্ষ করে।”
  </blockquote>
</div>

<!-- Table 2: Root Analysis 24:2 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      গুরুত্বপূর্ণ শব্দের রুট বিশ্লেষণ: সূরা আন-নূর ২৪:২
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:২ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">অভিধানগত অর্থ ও ভাষাতাত্ত্বিক পর্যবেক্ষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الزَّانِيَةُ / الزَّانِي</td>
          <td class="p-3 font-arabic font-bold text-primary">ز - ن - ي</td>
          <td class="p-3 text-foreground/90">সক্রিয় কর্তৃবাচক রূপ (Active Participle) স্ত্রীলিঙ্গ ও পুংলিঙ্গ</td>
          <td class="p-3 text-muted-foreground">প্রচলিত আরবি ব্যবহার ও অভিধানে এই মূলের সঙ্গে বিবাহবহির্ভূত অবৈধ যৌনসম্পর্কের অর্থ যুক্ত। একে ‘যার কথা ও কাজের মিল নেই’ নির্ধারণ করার মতো যথেষ্ট সরফগত প্রমাণ নেই; কথা ও কাজের অমিল বোঝাতে কুরআনে ভিন্ন শব্দ রয়েছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">فَاجْلِدُوا</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ل - د</td>
          <td class="p-3 text-foreground/90">Form I পুংলিঙ্গ বহুবচন আদেশবাচক ক্রিয়া (Imperative)</td>
          <td class="p-3 text-muted-foreground">Jild (جِلْد) অর্থ চামড়া। কিন্তু এই ধাতুর আদেশবাচক রূপ প্রচলিত ব্যবহারে চামড়ায় বেত্রাঘাত বা চাবুক মারার অর্থ প্রকাশ করে। ‘চামড়া’ শব্দের সম্পর্ক থাকলেই ক্রিয়াটিকে ‘শক্তিশালী করা’ অনুবাদ করার ভাষাতাত্ত্বিক ভিত্তি দুর্বল।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">مِائَةَ جَلْدَةٍ</td>
          <td class="p-3 font-arabic font-bold text-primary">ج - ل - د</td>
          <td class="p-3 text-foreground/90">সংখ্যাবাচক বাক্যাংশ + একবচন গণনাবাচক বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">একশত আঘাত/বেত্রাঘাত। সংখ্যাবাচক সুনির্দিষ্ট একবচন পদ দ্বারা শারীরিক শাস্তির পরিমাণ নির্ধারিত হয়েছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">رَأْفَةٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">ر - أ - ف</td>
          <td class="p-3 text-foreground/90">ভাববাচক বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">কোমলতা, অতিরিক্ত মমতা বা অনুভূতিপ্রবণ দয়া। আয়াতে বলা হয়েছে, এই ভাবাবেগ যেন বিধান বাস্তবায়নে প্রতিবন্ধক না হয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">دِينِ اللَّهِ</td>
          <td class="p-3 font-arabic font-bold text-primary">د - ي - ن</td>
          <td class="p-3 text-foreground/90">সম্বন্ধপদ (Idafah)</td>
          <td class="p-3 text-muted-foreground">আল্লাহর বিধান, আইনি কাঠামো, বিচারিক ব্যবস্থা ও সার্বিক দায়বদ্ধতা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতের ব্যাখ্যায় যিনাকে একটি নির্দিষ্ট যৌন অপরাধ এবং জালদকে তার শাস্তির বিধান হিসেবে পড়াটাই সর্বাধিক সঙ্গতিপূর্ণ। বিকল্প হিসেবে যিনাকে ‘কথা ও কাজের অসামঞ্জস্য’ এবং জালদকে ‘শক্তিশালী করা’ হিসেবে পড়তে চাইলে—উভয় শব্দের নির্ভরযোগ্য আরবি সরফ ও নাহুগত নজির দেখাতে হবে। কেবল সামাজিক অনুভূতির ওপর ভিত্তি করে সরাসরি মূল পাঠকে রূপক বানানো যায় না।
</p>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    সূরা আন-নূর ২৪:৩: যিনা, নিকাহ ও শিরক
  </h2>
</div>

<!-- Ayah Card 3: 24:3 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">বৈবাহিক সংযোগ ও নিষেধাজ্ঞা • الزَّانِي لَا يَنكِحُ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    الزَّانِي لَا يَنكِحُ إِلَّا زَانِيَةً أَوْ مُشْرِكَةً وَالزَّانِيَةُ لَا يَنكِحُهَا إِلَّا زَانٍ أَوْ مُشْرِكٌ ۚ وَحُرِّمَ ذَٰلِكَ عَلَى الْمُؤْمِنِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Az-zānī lā yankiḥu illā zāniyatan aw mushrikatan wa-z-zāniyatu lā yankiḥuhā illā zānin aw mushrikun wa-ḥurrima dhālika ʿalā-l-mu'minīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “যিনাকারী পুরুষ যিনাকারিণী বা মুশরিক নারী ছাড়া অন্য কাউকে নিকাহ করে না; আর যিনাকারিণীকে যিনাকারী বা মুশরিক পুরুষ ছাড়া অন্য কেউ নিকাহ করে না। আর মুমিনদের জন্য তা নিষিদ্ধ করা হয়েছে।”
  </blockquote>
</div>

<!-- Table 3: Root Analysis 24:3 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ বিশ্লেষণ: সূরা আন-নূর ২৪:৩
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:৩ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">শব্দার্থ ও প্রেক্ষাপট</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">يَنكِحُ</td>
          <td class="p-3 font-arabic font-bold text-primary">ن - ك - ح</td>
          <td class="p-3 text-foreground/90">Form I বর্তমান/ভবিষ্যৎকাল</td>
          <td class="p-3 text-muted-foreground">বিবাহবন্ধনে আবদ্ধ হওয়া, নিকাহ করা। বাক্য ও প্রসঙ্গ অনুসারে এর প্রয়োগ নির্ধারিত হয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">مُشْرِكَةً / مُشْرِكٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">ش - ر - ك</td>
          <td class="p-3 text-foreground/90">Form IV সক্রিয় কর্তৃবাচক রূপ</td>
          <td class="p-3 text-muted-foreground">অংশীদার স্থাপনকারী। কুরআনিক ধর্মতাত্ত্বিক ব্যবহারে এটি আল্লাহর একত্ববাদ অস্বীকার করে শরিক স্থাপনকারীকে বোঝায়। একে সাধারণ ‘সত্যের সাথে মিথ্যা মিশ্রণকারী’ বলা মূল অর্থের সাথে অসামঞ্জস্যপূর্ণ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">حُرِّمَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ح - ر - م</td>
          <td class="p-3 text-foreground/90">Form II কর্মবাচ্য অতীতকাল (Passive)</td>
          <td class="p-3 text-muted-foreground">নিষিদ্ধ করা হয়েছে, নিষেধাজ্ঞার আওতায় আনা হয়েছে।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আয়াতটির প্রথম অংশের <em>lā yankiḥu illā</em> গঠনটি একটি দ্ব্যর্থহীন ব্যতিক্রমসূচক সীমাবদ্ধতা প্রকাশ করে। এটি কি কোনো শ্রেণির স্বভাবগত মানসিক প্রবণতার বিবরণ, নাকি মুমিন সমাজের জন্য বিয়েসংক্রান্ত স্পষ্ট আইনি নিষেধাজ্ঞা—তা নির্ধারণে আরবি বাক্যগঠন এবং পরবর্তী আয়াতগুলোর সামগ্রিক যোগসূত্র বিবেচনা করতে হবে।
</p>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    সূরা আন-নূর ২৪:৪: অপবাদ, মুহসানাত ও সাক্ষ্য
  </h2>
</div>

<!-- Ayah Card 4: 24:4 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অপবাদ ও চার সাক্ষীর আবশ্যকীয়তা • وَالَّذِينَ يَرْمُونَ الْمُحْصَنَاتِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالَّذِينَ يَرْمُونَ الْمُحْصَنَاتِ ثُمَّ لَمْ يَأْتُوا بِأَرْبَعَةِ شُهَدَاءَ فَاجْلِدُوهُمْ ثَمَانِينَ جَلْدَةً وَلَا تَقْبَلُوا لَهُمْ شَهَادَةً أَبَدًا ۚ وَأُولَٰئِكَ هُمُ الْفَاسِقُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-lladhīna yarmūna-l-muḥṣanāti thumma lam ya'tū bi-arbaʿati shuhadā'a fajlidūhum thamānīna jaldatan wa-lā taqbalū lahum shahādatan abadan wa-ulā'ika humu-l-fāsiqūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “যারা সুরক্ষিত বা সতীত্ব-রক্ষাকারী নারীদের বিরুদ্ধে অভিযোগ আনে, তারপর চারজন প্রত্যক্ষদর্শী সাক্ষী হাজির করতে পারে না, তাদের আশিটি বেত্রাঘাত করো এবং কখনো তাদের সাক্ষ্য গ্রহণ করো না। আর তারাই সীমালঙ্ঘনকারী।”
  </blockquote>
</div>

<!-- Table 4: Root Analysis 24:4 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      গুরুত্বপূর্ণ শব্দের রুট বিশ্লেষণ: সূরা আন-নূর ২৪:৪
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:৪ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও প্রায়োগিক বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">يَرْمُونَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ر - م - ي</td>
          <td class="p-3 text-foreground/90">Form I বর্তমান/ভবিষ্যৎ বহুবচন</td>
          <td class="p-3 text-muted-foreground">নিক্ষেপ করা। অপবাদের প্রসঙ্গে কারও প্রতি অপবাদ বা দুর্নাম আরোপ করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْمُحْصَنَاتِ</td>
          <td class="p-3 font-arabic font-bold text-primary">ح - ص - ن</td>
          <td class="p-3 text-foreground/90">Form IV কর্মবাচক স্ত্রীলিঙ্গ বহুবচন</td>
          <td class="p-3 text-muted-foreground">দুর্গঘেরা, সুরক্ষিত, পবিত্র ও সতীত্ব-সংরক্ষণকারী নারী।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">شُهَدَاءَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ش - ه - د</td>
          <td class="p-3 text-foreground/90">Shahīd-এর বহুবচন (Plural)</td>
          <td class="p-3 text-muted-foreground">প্রত্যক্ষদর্শী সাক্ষী, যারা ঘটনা সচক্ষে প্রত্যক্ষ করেছে। কেবল ধারণা বা অনুমান নয়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْفَاسِقُونَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ف - س - ق</td>
          <td class="p-3 text-foreground/90">সক্রিয় কর্তৃবাচক বহুবচন</td>
          <td class="p-3 text-muted-foreground">সীমা অতিক্রমকারী, অবাধ্য ও সামাজিক শৃঙ্খলা বিনষ্টকারী।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  চারজন সাক্ষীর শর্তটি কুরআনিক বিচারব্যবস্থায় দুর্নাম ও অপবাদ রটানোকে অত্যন্ত কঠিন করে তোলে। গোপনে কারও ব্যক্তিগত জীবনের অপবাদ দেওয়াকে কুরআন কঠোরভাবে দমন করেছে। এখানেও <strong>থামানিনা জালদাহ (ثَمَانِينَ جَلْدَةً — আশিটি চাবুক/বেত্রাঘাত)</strong> উল্লেখ করা হয়েছে। দ্বিতীয় আয়াতের একশত এবং চতুর্থ আয়াতের আশিটি বেত্রাঘাত প্রমাণ করে এটি সুনির্দিষ্ট আইনি শাস্তির পরিমাপ।
</p>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    সূরা আন-নূর ২৪:৫: তওবা ও সংশোধন
  </h2>
</div>

<!-- Ayah Card 5: 24:5 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সংশোধনের দুয়ার • إِلَّا الَّذِينَ تَابُوا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِلَّا الَّذِينَ تَابُوا مِن بَعْدِ ذَٰلِكَ وَأَصْلَحُوا فَإِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Illā alladhīna tābū min baʿdi dhālika wa-aṣlaḥū fa-inna Allāha ghafūrun raḥīm.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তবে যারা এরপর তওবা করে এবং নিজেদের সংশোধন করে, তারা ব্যতিক্রম। নিশ্চয়ই আল্লাহ ক্ষমাশীল, পরম দয়াময়।”
  </blockquote>
</div>

<!-- Table 5: Root Analysis 24:5 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ বিশ্লেষণ: সূরা আন-নূর ২৪:৫
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:৫ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও প্রায়োগিক দ্যোতনা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">تَابُوا</td>
          <td class="p-3 font-arabic font-bold text-primary">ت - و - ب</td>
          <td class="p-3 text-foreground/90">Form I অতীতকাল বহুবচন</td>
          <td class="p-3 text-muted-foreground">ফিরে আসা, অনুতপ্ত হয়ে পূর্বের ভুল থেকে প্রত্যাবর্তন করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أَصْلَحُوا</td>
          <td class="p-3 font-arabic font-bold text-primary">ص - ل - ح</td>
          <td class="p-3 text-foreground/90">Form IV অতীতকাল বহুবচন</td>
          <td class="p-3 text-muted-foreground">নিজেদের সংশোধন করা, ক্ষতিপূরণ করা, বাস্তব জীবনে কল্যাণকর পরিবর্তন আনা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">غَفُورٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">غ - ف - ر</td>
          <td class="p-3 text-foreground/90">গুণবাচক বিশেষ্য (Fa'ūl রূপ)</td>
          <td class="p-3 text-muted-foreground">ঢেকে দেওয়া, পাপ মার্জনা করা ও সুরক্ষা দানকারী।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">رَحِيمٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">ر - ح - م</td>
          <td class="p-3 text-foreground/90">গুণবাচক বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">অফুরন্ত দয়া ও মমতায় আবৃতকারী।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে তওবার সাথে <strong>আছলাহূ (أَصْلَحُوا — সংশোধন করা)</strong> শর্তটি যুক্ত রয়েছে। অর্থাৎ মুখে কেবল ক্ষমা চাওয়া যথেষ্ট নয়, অপবাদের কারণে সমাজে যে ক্ষতি বা বিভ্রান্তি সৃষ্টি হয়েছিল তা স্বীকার করে নিজেকে সংশোধন করতে হবে।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    সূরা আন-নূর ২৪:৬: স্বামী-স্ত্রীর অভিযোগ ও সাক্ষ্য (লি‘আন)
  </h2>
</div>

<!-- Ayah Card 6: 24:6 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দাম্পত্য অভিযোগের বিকল্প আইনি ব্যবস্থা • وَالَّذِينَ يَرْمُونَ أَزْوَاجَهُمْ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالَّذِينَ يَرْمُونَ أَزْوَاجَهُمْ وَلَمْ يَكُن لَّهُمْ شُهَدَاءُ إِلَّا أَنفُسُهُمْ فَشَهَادَةُ أَحَدِهِمْ أَرْبَعُ شَهَادَاتٍ بِاللَّهِ ۙ إِنَّهُ لَمِنَ الصَّادِقِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-alladhīna yarmūna azwājahum wa-lam yakun lahum shuhadā'u illā anfusuhum fa-shahādatu aḥadihim arbaʿu shahādātin bi-Allāhi innahu lamina-ṣ-ṣādiqīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর যারা নিজেদের জীবনসঙ্গীদের বিরুদ্ধে অভিযোগ আনে, অথচ নিজেদের ছাড়া তাদের কোনো সাক্ষী নেই, তাদের প্রত্যেকের সাক্ষ্য হবে আল্লাহর নামে চারবার সাক্ষ্য দেওয়া যে, সে অবশ্যই সত্যবাদীদের অন্তর্ভুক্ত।”
  </blockquote>
</div>

<!-- Table 6: Root Analysis 24:6 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ বিশ্লেষণ: সূরা আন-নূর ২৪:৬
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:৬ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أَزْوَاجَهُمْ</td>
          <td class="p-3 font-arabic font-bold text-primary">ز - و - ج</td>
          <td class="p-3 text-foreground/90">Zawj-এর বহুবচন (Azwāj) + hum</td>
          <td class="p-3 text-muted-foreground">জোড়া, জীবনসঙ্গী বা দম্পতি। স্বামী বা স্ত্রী উভয়কেই বোঝায়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">أَنفُسُهُمْ</td>
          <td class="p-3 font-arabic font-bold text-primary">ن - ف - س</td>
          <td class="p-3 text-foreground/90">Nafs-এর বহুবচন (Anfus) + hum</td>
          <td class="p-3 text-muted-foreground">নিজেদের সত্তা। অর্থাৎ তৃতীয় কোনো সাক্ষী না থাকায় নিজের স্বচক্ষে দেখা সাক্ষ্য।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">شَهَادَةٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">ش - ه - د</td>
          <td class="p-3 text-foreground/90">ভাববাচক বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">সাক্ষ্য, কোনো বিষয়ের সত্যতা প্রকাশ্যে ঘোষণা করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الصَّادِقِينَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ص - د - ق</td>
          <td class="p-3 text-foreground/90">সক্রিয় কর্তৃবাচক বহুবচন</td>
          <td class="p-3 text-muted-foreground">সত্যবাদী, যারা সত্যের ওপর প্রতিষ্ঠিত ও খাঁটি কথা বলে।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  স্বামী-স্ত্রীর গোপন দাম্পত্য সম্পর্কের ক্ষেত্রে চারজন বহিরাগত সাক্ষী পাওয়া প্রায় অসম্ভব। তাই কুরআন এখানে ‘লি‘আন’ (লানত ও গাদাবের পারস্পরিক সাক্ষ্য)-এর আইনি বিধান প্রবর্তন করেছে, যেখানে চারবার আল্লাহর কসম ও পঞ্চমবারে লানতের ঘোষণা দিয়ে নিজের সততা দাবি করতে হয়।
</p>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    সূরা আন-নূর ২৪:৭: মিথ্যাবাদিতা ও লানত
  </h2>
</div>

<!-- Ayah Card 7: 24:7 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পঞ্চম সাক্ষ্য ও লানত • أَنَّ لَعْنَتَ اللَّهِ عَلَيْهِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالْخَامِسَةُ أَنَّ لَعْنَتَ اللَّهِ عَلَيْهِ إِن كَانَ مِنَ الْكَاذِبِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-l-khāmisatu anna laʿnata Allāhi ʿalayhi in kāna mina-l-kādhibīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর পঞ্চমবারের সাক্ষ্য হবে এই যে, সে যদি মিথ্যাবাদীদের অন্তর্ভুক্ত হয়, তবে তার ওপর যেন আল্লাহর লানত (অভিশাপ) পতিত হয়।”
  </blockquote>
</div>

<!-- Table 7: Root Analysis 24:7 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ বিশ্লেষণ: সূরা আন-নূর ২৪:৭
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:৭ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">পদপ্রকৃতি</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">لَعْنَةَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ل - ع - ن</td>
          <td class="p-3 text-foreground/90">বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">আল্লাহর রহমত থেকে চূড়ান্ত দূরত্ব বা অভিশাপ। একে কেবল ‘কাজের ফল শূন্য হওয়া’ বলা সরাসরি আভিধানিক অর্থ নয়, বরং ফলগত ব্যাখ্যা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْكَاذِبِينَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ك - ذ - ب</td>
          <td class="p-3 text-foreground/90">সক্রিয় কর্তৃবাচক বহুবচন</td>
          <td class="p-3 text-muted-foreground">মিথ্যাবাদী, অসত্য ও বানোয়াট বক্তব্য উপস্থাপনকারী।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  পঞ্চমবারের সাক্ষ্যে <strong>লানত (لَعْنَة)</strong> আহ্বানের মাধ্যমে অভিযোগকারী নিজেকে ঐশী আদালতের কাঠগড়ায় দাঁড় করিয়ে চরম ঝুঁকি গ্রহণ করে।
</p>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    সূরা আন-নূর ২৪:৮: অপর পক্ষের সাক্ষ্য ও আত্মরক্ষা
  </h2>
</div>

<!-- Ayah Card 8: 24:8 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৮)
    </span>
    <span class="text-xs text-muted-foreground font-mono">শাস্তি প্রতিহত করার অধিকার • وَيَدْرَأُ عَنْهَا الْعَذَابَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَيَدْرَأُ عَنْهَا الْعَذَابَ أَن تَشْهَدَ أَرْبَعَ شَهَادَاتٍ بِاللَّهِ ۙ إِنَّهُ لَمِنَ الْكَاذِبِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-yadra'u ʿanhā-l-ʿadhāba an tashhada arbaʿa shahādātin bi-Allāhi innahu lamina-l-kādhibīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর তার (স্ত্রীর) ওপর থেকে শাস্তি প্রতিহত হবে, যদি সে আল্লাহর নামে চারবার সাক্ষ্য দেয় যে, ওই ব্যক্তি (স্বামী) অবশ্যই মিথ্যাবাদীদের অন্তর্ভুক্ত।”
  </blockquote>
</div>

<!-- Table 8: Root Analysis 24:8 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ বিশ্লেষণ: সূরা আন-নূর ২৪:৮
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:৮ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">يَدْرَأُ</td>
          <td class="p-3 font-arabic font-bold text-primary">د - ر - أ</td>
          <td class="p-3 text-foreground/90">Form I বর্তমানকাল</td>
          <td class="p-3 text-muted-foreground">ঠেকানো, প্রতিহত করা, বাতিল বা দূরে সরিয়ে দেওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">الْعَذَابَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ع - ذ - ب</td>
          <td class="p-3 text-foreground/90">বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">শাস্তি বা দণ্ড (এখানে ২৪:২ আয়াতে উল্লেখিত ব্যভিচারের শাস্তি)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">تَشْهَدَ</td>
          <td class="p-3 font-arabic font-bold text-primary">ش - ه - د</td>
          <td class="p-3 text-foreground/90">Form I বর্তমান স্ত্রীলিঙ্গ একবচন</td>
          <td class="p-3 text-muted-foreground">সাক্ষ্য দেয়, দৃঢ়ভাবে ঘোষণা করে।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই বিধানের সৌন্দর্য হলো অভিযুক্ত নারীকে একতরফাভাবে দোষী সাব্যস্ত করার কোনো সুযোগ নেই। স্বামীর চার সাক্ষ্যের বিপরীতে স্ত্রী যদি নিজের নির্দোষিতার পক্ষে চারবার কসম খায়, তবে স্বয়ংক্রিয়ভাবে তার ওপর থেকে দণ্ড প্রতিহত (Yadra'u) হয়ে যায়।
</p>

<!-- ==================== SECTION 9 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    সূরা আন-নূর ২৪:৯: আল্লাহর গাদাব
  </h2>
</div>

<!-- Ayah Card 9: 24:9 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পঞ্চম সাক্ষ্য ও ঐশী গাদাব • أَنَّ غَضَبَ اللَّهِ عَلَيْهَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالْخَامِسَةَ أَنَّ غَضَبَ اللَّهِ عَلَيْهَا إِن كَانَ مِنَ الصَّادِقِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-l-khāmisata anna ghaḍaba Allāhi ʿalayhā in kāna minaṣ-ṣādiqīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর পঞ্চমবারের সাক্ষ্য হবে এই যে, ওই ব্যক্তি (স্বামী) যদি সত্যবাদীদের অন্তর্ভুক্ত হয়, তবে তার (স্ত্রীর) ওপর যেন আল্লাহর গাদাব (ক্রোধ) আপতিত হয়।”
  </blockquote>
</div>

<!-- Table 9: Root Analysis 24:9 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ বিশ্লেষণ: সূরা আন-নূর ২৪:৯
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:৯ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">পদপ্রকৃতি</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">غَضَبَ</td>
          <td class="p-3 font-arabic font-bold text-primary">غ - ض - ب</td>
          <td class="p-3 text-foreground/90">বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">ক্রোধ, চরম অসন্তোষ বা অসন্তুষ্টির ঐশী প্রকাশ। মানবীয় আবেগ সরাসরি আরোপ না করে বিধান ভঙ্গের চূড়ান্ত পরিণতি হিসেবে এটি বোঝা আবশ্যক।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  স্বামীর ক্ষেত্রে পঞ্চমবারে ‘লানত’ এবং স্ত্রীর ক্ষেত্রে ‘গাদাব’ শব্দ ব্যবহার করা হয়েছে। উভয় ক্ষেত্রে বিচার মানুষের হাত থেকে সরাসরি আল্লাহর বিচারিক কর্তৃত্বের ওপর ন্যস্ত করা হয়েছে।
</p>

<!-- ==================== SECTION 10 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১০</span>
    সূরা আন-নূর ২৪:১০: আল্লাহর অনুগ্রহ, রহমত ও হিকমাহ
  </h2>
</div>

<!-- Ayah Card 10: 24:10 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:১০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ঐশী অনুগ্রহ ও সমাধান • وَلَوْلَا فَضْلُ اللَّهِ عَلَيْكُمْ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَوْلَا فَضْلُ اللَّهِ عَلَيْكُمْ وَرَحْمَتُهُ وَأَنَّ اللَّهَ تَوَّابٌ حَكِيمٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-lawlā faḍlu Allāhi ʿalaykum wa-raḥmatuhu wa-anna Allāha tawwābun ḥakīm.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর তোমাদের ওপর আল্লাহর অনুগ্রহ ও তাঁর রহমত না থাকলে, এবং আল্লাহ যে বারবার তওবা গ্রহণকারী ও পরম প্রজ্ঞাময়, তা না হলে [তোমাদের পারিবারিক ও সামাজিক শৃঙ্খলা ভেঙে পড়ত]।”
  </blockquote>
</div>

<!-- Table 10: Root Analysis 24:10 -->
<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-4 py-3 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔍</span>
      শব্দ বিশ্লেষণ: সূরা আন-নূর ২৪:১০
    </h3>
    <span class="text-xs text-muted-foreground font-mono">২৪:১০ রুট বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3 font-bold text-foreground">কুরআনিক শব্দ</th>
          <th class="p-3 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3 font-bold text-foreground">ব্যাকরণিক রূপ</th>
          <th class="p-3 font-bold text-foreground">অর্থ ও প্রায়োগিক বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">فَضْلُ</td>
          <td class="p-3 font-arabic font-bold text-primary">ف - ض - ل</td>
          <td class="p-3 text-foreground/90">বিশেষ্য</td>
          <td class="p-3 text-muted-foreground">অতিরিক্ত প্রাপ্তি, বিশেষ অনুগ্রহ বা ঐশী দান।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">رَحْمَتُهُ</td>
          <td class="p-3 font-arabic font-bold text-primary">ر - ح - م</td>
          <td class="p-3 text-foreground/90">বিশেষ্য + সর্বনাম hu</td>
          <td class="p-3 text-muted-foreground">আল্লাহর অপার দয়া, স্নেহ ও কল্যাণময় সহায়তা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">تَوَّابٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">ت - و - ব</td>
          <td class="p-3 text-foreground/90">অতিশয়ার্থক বিশেষ্য (Fa''āl রূপ)</td>
          <td class="p-3 text-muted-foreground">বারবার তওবা কবুলকারী, বান্দার প্রতি করুণায় বারবার প্রত্যাবর্তনকারী।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 font-arabic text-lg font-bold text-primary">حَكِيمٌ</td>
          <td class="p-3 font-arabic font-bold text-primary">ح - ك - ম</td>
          <td class="p-3 text-foreground/90">গুণবাচক বিশেষ্য (Fa'īl রূপ)</td>
          <td class="p-3 text-muted-foreground">পরম প্রজ্ঞাবান, যিনি প্রতিটি বিধান সর্বোত্তম ভারসাম্য ও ন্যায়বিচারের ওপর প্রতিষ্ঠা করেছেন।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 11 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১১</span>
    প্রথম দশটি আয়াতের সামগ্রিক পাঠ ও ৪:৮২ ফিল্টারের আলোকে সিদ্ধান্ত
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের নিজস্ব বক্তব্যের সাথে তার অন্যান্য বক্তব্যের অসংগতিহীনতা পরীক্ষা করার জন্য সূরা আন-নিসা ৪:৮২ হলো অকাট্য ফিল্টার:
</p>

<!-- Ayah Card 11: 4:82 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কুরআনের অভ্যন্তরীণ সামঞ্জস্যতার মানদণ্ড</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Afalā yatadabbarūna-l-Qur'āna wa-law kāna min ʿindi ghayri Allāhi la-wajadū fīhi ikhtilāfan kathīrā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তা করে না? আর যদি এটি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে নিশ্চয়ই তারা এতে বহু অসংগতি খুঁজে পেত।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আন-নূরের প্রথম দশটি আয়াতকে নতুন করে বোঝার ক্ষেত্রে সবচেয়ে জরুরি হলো—প্রচলিত ব্যাখ্যাকে প্রশ্ন করার পাশাপাশি বিকল্প ব্যাখ্যারও একই কঠোর ভাষাতাত্ত্বিক পরীক্ষা নেওয়া:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 font-sans">
  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">১</span>
      যিনা ও জালদ-এর ব্যাকরণগত বাধ্যবাধকতা
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      যিনা যদি কেবল ‘কথা ও কাজের অসামঞ্জস্য’ হয়, তবে আরবি ভাষায় তার দ্ব্যর্থহীন সরফগত প্রমাণ থাকতে হবে। জালদ (جَلْد) শব্দে একশত ও আশি সংখ্যার সুস্পষ্ট উল্লেখ একে শারীরিক ও আইনি দণ্ড হিসেবেই নিশ্চিত করে।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">২</span>
      মুশরিক শব্দের ধর্মতাত্ত্বিক পরিধি
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      মুশরিককে সাধারণ ‘সত্যের সাথে মিথ্যা মেশানো’ ব্যক্তি হিসেবে সীমিত করা যায় না; কুরআনের সর্বত্র শব্দটি আল্লাহর সাথে অন্য কাউকে কর্তৃত্ব বা সার্বভৌমত্বে অংশীদার করার সুনির্দিষ্ট অর্থ বহন করে।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">৩</span>
      প্রমাণের উচ্চ মানদণ্ড ও সুরক্ষা
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      চারজন প্রত্যক্ষদর্শী সাক্ষীর দাবি সমাজকে চরিত্র হনন ও অপবাদ থেকে সুরক্ষিত রাখার একটি অনন্য সুরক্ষা বর্ম। অপবাদ প্রমাণে ব্যর্থ হলে উল্টো অভিযোগকারীর জন্যই আশি বেত্রাঘাত ও সাক্ষ্যের অযোগ্যতা নির্ধারিত।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-border bg-card space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">৪</span>
      ঐশী আদালত ও তওবার সুযোগ
    </div>
    <p class="text-xs sm:text-sm text-foreground/80 font-serif">
      যেখানে বাহ্যিক প্রমাণের সুযোগ নেই (যেমন দাম্পত্য অভিযোগ), সেখানে কুরআন মানুষকে চূড়ান্ত জবাবদিহিতার ঐশী আদালতের মুখোমুখি দাঁড় করায় এবং সর্বদা তওবা ও আত্মসংশোধনের পথ উন্মুক্ত রাখে।
    </p>
  </div>
</div>

<div class="my-6 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary">
  <h4 class="font-sans font-bold text-base text-foreground mb-2">উপসংহার</h4>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    কুরআন গবেষণায় সাহস নিয়ে প্রশ্ন তোলা যেমন প্রয়োজন, তেমনি প্রশ্নের জবাবে যে অর্থ বা সমাধান প্রস্তাব করা হচ্ছে, তার অকাট্য ভাষাতাত্ত্বিক ও শাস্ত্রীয় প্রমাণ দেওয়াও সমভাবে আবশ্যক। শব্দমূল, সরফ, নাহু, কুরআনের অভ্যন্তরীণ প্রয়োগ এবং আয়াতের প্রসঙ্গ—এই সবকিছুর সম্মিলিত ভারসাম্য বজায় রেখেই আমরা কেবল কুরআনের প্রকৃত শিক্ষার কাছে পৌঁছাতে পারি।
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

updateMeta();
updateData();
console.log('Article successfully published locally! ID:', ARTICLE_ID, 'Slug:', SLUG);

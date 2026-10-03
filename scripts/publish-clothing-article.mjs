// scripts/publish-clothing-article.mjs
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ARTICLE_ID = crypto.randomUUID();
const SLUG = 'clothing-religious-identity-or-external-element-alongside-taqwa';
const NOW_ISO = new Date().toISOString();

const AUTHOR = {
  id: '947970c2-44be-4b74-bdb5-220f0a98f223',
  name_bn: 'শফিকুল ইসলাম',
  name_en: 'Shafiqul Islam',
  bio_bn: 'স্থানভেদে সংস্কৃতি ভিন্ন হতে পারে, কিন্তু প্রতিটি মানব হৃদয়ের স্পন্দন একই—যা ব্যাকুল হয়ে খোঁজে শান্তি, সৌহার্দ্য আর নিবিড় মেলবন্ধন।',
  bio_en: 'Different places, different cultures, but the same human heart—seeking peace, kindness, and meaningful connections.',
  image_url: 'https://res.cloudinary.com/coindyna/image/upload/v1790917437/shafiqul_islam.jpg'
};

const CATEGORY_QURANIC = {
  id: '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  name_bn: 'কুরআনিক',
  name_en: 'Quranic',
  slug: 'quranic',
  description_bn: 'পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।',
  description_en: 'Quranic reflections, deep contemplation, and thematic explorations.',
  sort_order: 2,
  is_restricted: false
};

const CATEGORY_RESEARCH = {
  id: 'e5a19d08-41fb-489d-905e-88c9f52a71b2',
  name_bn: 'গবেষণা',
  name_en: 'Research',
  slug: 'research',
  description_bn: 'পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।',
  description_en: 'Root-level linguistic, systemic, and philosophical Quranic research by Alam M.',
  sort_order: 4,
  is_restricted: false
};

const TITLE_BN = 'পোশাক—ধর্মের পরিচয়, নাকি তাকওয়ার সঙ্গে একটি বাহ্যিক বিষয়?';
const TITLE_EN = 'Clothing — A Religious Identity or an External Element Alongside Taqwa?';
const EXCERPT_BN = 'কুরআনে পোশাকের উদ্দেশ্য দেহের আবরণ (সাওআহ), সৌন্দর্য (রীশ) ও তাকওয়া। পুরুষের জন্য কোনো নির্দিষ্ট সাংস্কৃতিক পোশাকের নাম বা নকশা বাধ্যতামূলক করা হয়নি। পোশাক, শালীনতা ও তাকওয়ার পারস্পরিক সম্পর্কের তুলনামূলক বিশ্লেষণ। শফিকুল ইসলাম-এর গবেষণা নিবন্ধ।';
const EXCERPT_EN = 'An in-depth Quranic research article by Shafiqul Islam exploring the purpose of clothing as covering (Saw\'ah), adornment (Reesh), and Taqwa, debunking cultural exclusivity in religious dress.';

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'পোশাক',
  'লিবাস',
  'লিবাসুত-তাকওয়া',
  'তাকওয়া',
  'শালীনতা',
  'শব্দমূল',
  'শফিকুল ইসলাম'
];

const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনে পোশাকের আলোচনা এসেছে মানুষের দেহের আবরণ, সৌন্দর্য, সামাজিক শালীনতা এবং তাকওয়ার সঙ্গে সম্পর্কিত একটি বিশেষ বিষয় হিসেবে। কিন্তু পুরুষের জন্য কোনো নির্দিষ্ট দেশের পোশাক, বিশেষ কোনো রঙের আলখাল্লা, নির্দিষ্ট কাটছাঁট কিংবা কোনো বিশেষ অঞ্চলের পোশাককে বাধ্যতামূলক করার ধর্মীয় নির্দেশ কুরআনে পাওয়া যায় না। অথচ আমাদের সমাজে প্রায়শই পোশাককে ঈমান বা তাকওয়ার একমাত্র মাপকাঠি বানিয়ে ফেলা হয়। এই বিষয়টি সঠিকভাবে বুঝতে হলে দেখতে হবে—কুরআন স্বয়ং পোশাককে কীভাবে উপস্থাপন করেছে, কোন শব্দমূলে এর ব্যাখ্যা দিয়েছে এবং বাহ্যিক পোশাকের পাশাপাশি ‘তাকওয়ার পোশাক’-কে কেন সর্বোত্তম ঘোষণা করেছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  পোশাক মানুষের অন্যতম আদিম ও মৌলিক মানবিক চাহিদা। কুরআন যখন মানবজাতির উদ্দেশ্যে পোশাকের তাৎপর্য তুলে ধরে, তখন সেটিকে সংকীর্ণ কোনো গোষ্ঠীগত ইউনিফর্মে আবদ্ধ করে না। বরং কুরআন পোশাককে স্থাপন করে এক ত্রি-মাত্রিক কাঠামোর মধ্যে: দেহের গোপন অঙ্গ আবৃত করা, বাহ্যিক সৌন্দর্য ও সজ্জা বজায় রাখা, এবং সবার ঊর্ধ্বে অন্তরের তাকওয়া ও আত্মসংযমের নৈতিক আবরণ তৈরি করা। এই গবেষণামূলক নিবন্ধে আমরা পবিত্র কুরআনের সংশ্লিষ্ট আয়াত, আরবি শব্দমূল এবং বাস্তবমুখী নৈতিক দর্শনের আলোকে পোশাক ও ধর্মের প্রকৃত সম্পর্কটি বিস্তারিতভাবে পর্যালোচনা করব।
</p>

<!-- ==================== TABLE 1: ROOT LINGUISTIC ANALYSIS ==================== -->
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
          <th class="p-3.5 font-bold text-foreground">কুরআনিক প্রয়োগ ও তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ل ب س</td>
          <td class="p-3.5 font-bold">لِبَاس (লিবাস)</td>
          <td class="p-3.5 text-foreground/90">পরিধান করা, জড়িয়ে নেওয়া, কোনো কিছু আবৃত করা।</td>
          <td class="p-3.5 text-muted-foreground">শারীরিক কাপড় ছাড়াও স্বামী-স্ত্রীর পারস্পরিক সুরক্ষা ও গোপন অঙ্গ আবৃতকারী বিষয় (৭:২৬, ২:১৮৭)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">و ق ي</td>
          <td class="p-3.5 font-bold">التَّقْوَىٰ / لِبَاسُ التَّقْوَىٰ</td>
          <td class="p-3.5 text-foreground/90">রক্ষা করা, আড়াল নেওয়া, নিজেকে অনিষ্ট ও পাপ থেকে সংরক্ষণ করা।</td>
          <td class="p-3.5 text-muted-foreground">অন্তরের আধ্যাত্মিক ও নৈতিক বর্ম; বাহ্যিক কাপড়ের চেয়েও যা অধিক উৎকৃষ্ট (৭:২৬, ২:১৯৭)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">س و أ</td>
          <td class="p-3.5 font-bold">سَوْآتِكُمْ (সাওআতিকুম)</td>
          <td class="p-3.5 text-foreground/90">যা অনাবৃত হলে লজ্জা, গ্লানি বা অস্বস্তির কারণ হয়; গোপন অঙ্গ।</td>
          <td class="p-3.5 text-muted-foreground">আদমসন্তানের দেহের সেই অংশ যা স্বাভাবিক মানবিক শালীনতাবোধের কারণে ঢেকে রাখা কাম্য (৭:২৬)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ر ي ش</td>
          <td class="p-3.5 font-bold">رِيشًا (রীশান)</td>
          <td class="p-3.5 text-foreground/90">পাখির রঙিন পালক, সৌন্দর্যবর্ধক অলংকরণ, পরিচ্ছন্ন শোভা।</td>
          <td class="p-3.5 text-muted-foreground">পোশাক শুধু লজ্জাস্থান ঢাকার জন্য নয়; তা রুচিশীল সৌন্দর্য ও পরিপাটি হওয়ার উপকরণ (৭:২৬)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ز ي ن</td>
          <td class="p-3.5 font-bold">زِينَتَكُمْ (যীনাতাকুম)</td>
          <td class="p-3.5 text-foreground/90">শোভা, রূপমাধুর্য, সজ্জা, আকর্ষণীয় ও মার্জিত উপস্থিতি।</td>
          <td class="p-3.5 text-muted-foreground">ইবাদতের স্থল ও মসজিদে উপস্থিতির সময় মার্জিত ও পরিচ্ছন্ন পোশাক গ্রহণের নির্দেশ (৭:৩১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">غ ض ض</td>
          <td class="p-3.5 font-bold">يَغُضُّوا (ইয়াগুদ্দূ)</td>
          <td class="p-3.5 text-foreground/90">কমিয়ে আনা, নত করা, সংযত ও সীমিত রাখা।</td>
          <td class="p-3.5 text-muted-foreground">পরনারীর দিকে কামুক দৃষ্টি নিক্ষেপ না করে দৃষ্টির লাগাম টেনে ধরা (২৪:৩০)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ح ف ظ</td>
          <td class="p-3.5 font-bold">يَحْفَظُوا فُرُوجَهُمْ</td>
          <td class="p-3.5 text-foreground/90">হেফাজত করা, সংরক্ষণ করা, সীমানা পাহারা দেওয়া।</td>
          <td class="p-3.5 text-muted-foreground">যৌন অঙ্গের সার্বিক পবিত্রতা বজায় রাখা ও অবৈধ ব্যবহার রোধ করা (২৪:৩০, ২৩:৫)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ز ك و</td>
          <td class="p-3.5 font-bold">فَلَا تُزَكُّوا أَنفُسَكُمْ</td>
          <td class="p-3.5 text-foreground/90">পরিশুদ্ধ দাবি করা, নিজেকে পুণ্যবান বলে প্রচার করা।</td>
          <td class="p-3.5 text-muted-foreground">পোশাক বা বাহ্যিকতার মাধ্যমে নিজেকে খাঁটি সাধু প্রমাণ করার প্রবণতা নাকচ (৫৩:৩২)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ق ر ب</td>
          <td class="p-3.5 font-bold">وَلَا تَقْرَبُوا الزِّنَىٰ</td>
          <td class="p-3.5 text-foreground/90">কাছে যাওয়া, সীমার সন্নিকটে পৌঁছানো।</td>
          <td class="p-3.5 text-muted-foreground">ব্যভিচার তো দূরের কথা, তার দিকে নিয়ে যেতে পারে এমন পরিবেশ ও উস্কানিও নিষিদ্ধ (১৭:৩২)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    পোশাক এবং তাকওয়া: সূরা আল-আ‘রাফ ৭:২৬-এর ত্রি-মাত্রিক রূপরেখা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  পবিত্র কুরআনে পোশাকের সার্বিক দর্শন বুঝতে হলে সবচেয়ে মৌলিক ভিত্তি হলো সূরা আল-আ‘রাফের ২৬ নম্বর আয়াত। এখানে আল্লাহ তায়ালা সমগ্র মানবজাতিকে সম্বোধন করে পোশাকের তিনটি স্বতন্ত্র স্তর উন্মোচন করেছেন:
</p>

<!-- Ayah Card 1: 7:26 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:২৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পোশাকের মহাসনদ • لِبَاسًا يُوَارِي سَوْآتِكُمْ وَرِيشًا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا بَنِي آدَمَ قَدْ أَنزَلْنَا عَلَيْكُمْ لِبَاسًا يُوَارِي سَوْآتِكُمْ وَرِيشًا ۖ وَلِبَاسُ التَّقْوَىٰ ذَٰلِكَ خَيْرٌ ۚ ذَٰلِكَ مِنْ آيَاتِ اللَّهِ لَعَلَّهُمْ يَذَّكَّرُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā banī Ādama qad anzalnā ‘alaykum libāsan yuwārī saw’ātikum wa rīshan, wa libāsut-taqwā dhālika khayr; dhālika min āyātillāhi la‘allahum yadhdhakkarūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে আদমসন্তান! আমরা তোমাদের প্রতি এমন পোশাক অবতীর্ণ করেছি যা তোমাদের গোপন অঙ্গসমূহ আবৃত করে এবং সৌন্দর্যও দান করে; আর তাকওয়ার পোশাক—সেটিই হলো সর্বোত্তম। এটি আল্লাহর নিদর্শনাবলীর অন্যতম, যাতে তারা উপদেশ গ্রহণ করে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>لِبَاسًا (লিবাসান)</strong> এবং <strong>لِبَاسُ التَّقْوَىٰ (লিবাসুত-তাকওয়া)</strong>—দুটি শব্দ পাশাপাশি ব্যবহৃত হয়েছে।
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li><strong>لِبَاس (লিবাস):</strong> এসেছে <span class="font-arabic font-bold text-primary">ل ب س</span> মূল থেকে। এর অর্থ পরিধান করা বা কোনো কিছুকে আবৃত করে রাখা। এটি দৃশ্যমান ও বস্তুগত কাপড়।</li>
  <li><strong>التَّقْوَىٰ (আত-তাকওয়া):</strong> এসেছে <span class="font-arabic font-bold text-primary">و ق ي</span> মূল থেকে। এর মূল ধারণা হলো নিজেকে ক্ষতি, পঙ্কিলতা ও ধ্বংস থেকে রক্ষা করা। এটি অদৃশ্য, অন্তর্জাগতিক নৈতিক বর্ম।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অতএব, আয়াতটি বাহ্যিক পোশাক এবং তাকওয়াকে এক জিনিস বানিয়ে ফেলেনি। বরং দুটির ভিন্ন ভূমিকা বহাল রেখেই তাদের সমন্বয় করেছে:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 font-sans">
  <div class="p-4 rounded-xl border border-border bg-card space-y-2">
    <div class="text-xs uppercase tracking-wider text-muted-foreground font-semibold">১. বাহ্যিক লিবাস (Physical Garment)</div>
    <div class="text-base font-bold text-primary">শরীর ও গোপন অঙ্গের আবরণ</div>
    <p class="text-xs text-foreground/80 font-serif">দেহের নগ্নতা দূর করে, রোগ-জীবাণু ও আবহাওয়া থেকে রক্ষা করে এবং মানবীয় মর্যাদা ও সৌন্দর্য ফুটিয়ে তোলে।</p>
  </div>
  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-2">
    <div class="text-xs uppercase tracking-wider text-primary font-semibold">২. তাকওয়ার লিবাস (Garment of God-Consciousness)</div>
    <div class="text-base font-bold text-primary font-arabic">وَلِبَاسُ التَّقْوَىٰ ذَٰلِكَ خَيْرٌ</div>
    <p class="text-xs text-foreground/80 font-serif">অন্তরের কলুষতা, অহংকার, প্রদর্শনেচ্ছা ও পাপ থেকে আত্মাকে সুরক্ষিত রাখে। এটিই আল্লাহর কাছে শ্রেষ্ঠ।</p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এ কারণে “শুধু অন্তরের তাকওয়াই যথেষ্ট, বাইরে যা ইচ্ছা তাই পরা যাবে”—এমন যুক্তি যেমন কুরআনের এই আয়াতের বিপরীত; তেমনি কোনো নির্দিষ্ট ধর্মীয় পোশাক গায়ে চাপিয়েই নিজেকে ‘মুত্তাকী’ ভাবা এবং অন্যদের হীনজ্ঞান করাও আয়াতের শিক্ষা নয়।
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    ‘সাওআহ’ (سَوْآت) এবং ‘রীশ’ (رِيش): আবরণ ও সৌন্দর্যের নিখুঁত ভারসাম্য
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ৭:২৬ আয়াতে পোশাকের দুটি সুনির্দিষ্ট বৈষয়িক উদ্দেশ্যের কথা বলা হয়েছে:
</p>

<ol class="list-decimal list-inside space-y-3 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li>
    <strong>سَوْآتِكُمْ (সাওআতিকুম — তোমাদের লজ্জাস্থানসমূহ):</strong> এর মূল হলো <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">س و أ</code>। ‘সাওআহ’ এমন বিষয়কে বলা হয় যা উন্মুক্ত হলে মানুষের ভেতর স্বভাবজাত লজ্জা, অস্বস্তি ও গ্লানি জন্ম নেয়। পশু-পাখির মাঝে লজ্জাবোধের এই জৈবিক সচেতনতা নেই, কিন্তু আদমসন্তানকে আল্লাহ এই স্বভাবজাত বোধ দান করেছেন। তাই পোশাকের প্রথম কাজ হলো মানুষের গোপন অঙ্গসমূহ ঢেকে রাখা।
  </li>
  <li>
    <strong>وَرِيشًا (ওয়া রীশান — এবং শোভা ও অলংকরণ):</strong> ‘রীশ’ শব্দের মূল অর্থ পাখির দৃষ্টিনন্দন পালক। কুরআন এখানে এক অসাধারণ রূপক ব্যবহার করেছে—পাখির পালক যেমন তার শরীরকে আবৃত রাখে এবং একই সঙ্গে তাকে চোখজুড়ানো রূপ ও লাবণ্য দেয়, তেমনি মানুষের পোশাকও কেবল লজ্জা নিবারণের সাধারণ পট্টি নয়; তা মানুষের ব্যক্তিত্বের শোভা ও মার্জিত রূপকে প্রস্ফুটিত করে।
  </li>
</ol>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অতএব কুরআন পোশাকের মধ্যে দুটি বিপরীতমুখী চরমপন্থাকে নাকচ করে: একদিকে আদিম নগ্নতা ও অশালীনতাকে বাতিল করে, অন্যদিকে পোশাকের সৌন্দর্য ও রুচিশীলতাকে অস্বীকারকারী কৃচ্ছ্রসাধন বা মলিনতাকে প্রত্যাখ্যাত করে।
</p>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    পুরুষের জন্য নির্দিষ্ট কোনো পোশাক? সূরা আন-নূরের (২৪:৩০) দিকনির্দেশনা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে কোথাও কি বলা হয়েছে যে পুরুষদের টুপি, জুব্বা, পাগড়ি বা কোনো বিশেষ কাটছাঁটের পোশাক পরতে হবে? কুরআনের পাঠকে নিরপেক্ষভাবে সামনে রাখলে দেখা যায়—পুরুষদের জন্য কুরআন কোনো নির্দিষ্ট পোশাকের ব্র্যান্ড বা নকশা দেয়নি; বরং পুরুষদের দিয়েছে এক গভীর চারিত্রিক ও আচরণিক নীতিমালা:
</p>

<!-- Ayah Card 2: 24:30 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নূর (২৪:৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পুরুষদের প্রতি নৈতিক অনুশাসন • يَغُضُّوا مِنْ أَبْصَارِهِمْ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ ۗ إِنَّ اللَّهَ خَبِيرٌ بِمَا يَصْنَعُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qul lil-mu’minīna yaghuddū min abṣārihim wa yaḥfaẓū furūjahum; dhālika azkā lahum; innallāha khabīrun bimā yaṣna‘ūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “মুমিন পুরুষদের বলুন—তারা যেন তাদের দৃষ্টিকে সংযত রাখে এবং তাদের যৌনাঙ্গ সংরক্ষণ করে। এটি তাদের জন্য অধিকতর পবিত্র। নিশ্চয়ই তারা যা কিছু করে, আল্লাহ সে বিষয়ে পূর্ণ ওয়াকিবহাল।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে পুরুষদের প্রতি সুস্পষ্ট দুটি নির্দেশ এসেছে:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li><strong>দৃষ্টি সংযত করা (<span class="font-arabic font-bold text-primary">يَغُضُّوا مِنْ أَبْصَارِهِمْ</span>):</strong> রুট হলো <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">غ ض ض</code>। চোখের চাহনিকে অবাধ না রেখে নিয়ন্ত্রণ করা, কুদৃষ্টি নিবৃত্ত রাখা।</li>
  <li><strong>লজ্জাস্থান সংরক্ষণ করা (<span class="font-arabic font-bold text-primary">وَيَحْفَظُوا فُرُوجَهُمْ</span>):</strong> রুট হলো <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">ح ف ظ</code>। যৌন প্রবৃত্তিকে অবাধ ব্যভিচারের হাত থেকে নিবৃত্ত রাখা ও পবিত্র রাখা।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে কোনো পোশাকের নাম নেই! একজন পুরুষ শতভাগ ঐতিহ্যবাহী আরবি জুব্বা পরেও যদি কুদৃষ্টিতে লিপ্ত থাকে এবং চারিত্রিক পবিত্রতা রক্ষা না করে, তবে সে কুরআনের এই সুস্পষ্ট নির্দেশ লঙ্ঘন করছে। অন্যদিকে একজন পুরুষ তার নিজ দেশের শালীন শার্ট-প্যান্ট বা মার্জিত কুর্তা পরে যদি দৃষ্টি ও চরিত্র রক্ষা করে, তবে সে এই আয়াতের উদ্দেশ্য সফলভাবে বাস্তবায়ন করছে।
</p>

<!-- ==================== TABLE 2: PHYSICAL GARMENT VS TAQWA ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚖️</span>
      সারণি ২: বাহ্যিক পোশাক (لِبَاس) বনাম অন্তরের পোশাক (لِبَاسُ التَّقْوَىٰ) — তুলনামূলক বিশ্লেষণ
    </h3>
    <span class="text-xs text-muted-foreground font-mono">দুই স্তরের আবরণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">তুলনার ক্ষেত্র</th>
          <th class="p-3.5 font-bold text-primary">বাহ্যিক পোশাক (লিবাস ও রীশ)</th>
          <th class="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">তাকওয়ার পোশাক (লিবাসুত-তাকওয়া)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">অস্তিত্বের স্তর</td>
          <td class="p-3.5 text-foreground/90">বস্তুগত, দৃশ্যমান কাপড় (সুতি, রেশম বা সিন্থেটিক)।</td>
          <td class="p-3.5 text-foreground/90">আধ্যাত্মিক, মনস্তাত্ত্বিক ও চারিত্রিক সুরক্ষা বর্ম।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">মূল কার্যক্রম</td>
          <td class="p-3.5 text-foreground/90">দেহের গোপন অঙ্গ আবৃত রাখা ও শীত-গ্রীষ্ম থেকে রক্ষা করা।</td>
          <td class="p-3.5 text-foreground/90">অহংকার, লোভ, কামনা ও আল্লাহর অসন্তুষ্টি থেকে আত্মাকে রক্ষা করা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">পরিমাপযোগ্যতা</td>
          <td class="p-3.5 text-foreground/90">মানুষের চর্মচক্ষে সহজে দেখা যায় ও যাচাই করা যায়।</td>
          <td class="p-3.5 text-foreground/90">কেবলমাত্র মহান আল্লাহ জানেন কার অন্তরে কতটুকু তাকওয়া রয়েছে (৫৩:৩২)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">ভুল ব্যাখ্যার ঝুঁকি</td>
          <td class="p-3.5 text-amber-600 dark:text-amber-400">পোশাক দেখেই কাউকে পরম সাধু বা অসাধু মনে করার ভ্রান্তি।</td>
          <td class="p-3.5 text-amber-600 dark:text-amber-400">“ভেতরে ঈমান আছে” বলে বাহ্যিক নগ্নতা ও নির্লজ্জতাকে প্রশ্রয় দেওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কুরআনিক অগ্রাধিকার</td>
          <td class="p-3.5 text-foreground/90">প্রয়োজনীয় ও মানবিক শালীনতার অংশ।</td>
          <td class="p-3.5 font-bold text-primary font-arabic">ذَٰلِكَ خَيْرٌ — এটিই সর্বোত্তম ও চিরস্থায়ী।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    পোশাক ও শালীনতা: মসজিদে সৌন্দর্য গ্রহণের ঐশী আহ্বান (৭:৩১)
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ইসলামে নোংরা, মলিন বা অপরিপাটি থাকাকে আধ্যাত্মিকতার প্রতীক মনে করা সম্পূর্ণ বাতিল। সূরা আল-আ‘রাফে আল্লাহ পরিষ্কার নির্দেশ দিয়েছেন:
</p>

<!-- Ayah Card 3: 7:31 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:৩১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সৌন্দর্য ও পরিমিতিবোধ • خُذُوا زِينَتَكُمْ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā banī Ādama khudhū zīnatakum ‘inda kulli masjidin wa kulū washrabū wa lā tusrifū; innahū lā yuḥibbul-musrifīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে আদমসন্তান! প্রত্যেক সালাত ও ইবাদতের স্থলে তোমাদের সৌন্দর্য ও শোভন পোশাক গ্রহণ করো; আর পানাহার করো কিন্তু অপচয় ও সীমালঙ্ঘন করো না। নিশ্চয়ই তিনি অপচয়কারীদের ভালোবাসেন না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>زِينَتَكُمْ (যীনাতাকুম)</strong> এসেছে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">ز ي ن</code> মূল থেকে। এর মাধ্যমে বোঝানো হয়েছে যে, সালাত ও সামাজিক সমাবেশের স্থানে এমন মার্জিত, সুদৃশ্য ও পরিচ্ছন্ন পোশাক পরতে হবে যা পরিবেশকে সম্মানজনক রাখে। তবে এর সঙ্গে জুড়ে দেওয়া হয়েছে একটি সতর্কবাণী: <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">وَلَا تُسْرِفُوا</code> — অপচয়, আড়ম্বর ও বড়াই প্রদর্শন করো না।
</p>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    তাকওয়া কি কোনো পোশাকের নাম? নিজেকে পবিত্র দাবি করার নিষেধাজ্ঞা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের অন্যতম গভীরতম মনস্তাত্ত্বিক শিক্ষা হলো: কোনো মানুষ নিজের বা অন্যের পোশাক দেখে নিশ্চিতভাবে তাকওয়ার ফতোয়া দিতে পারে না। সূরা আন-নাজমে আল্লাহ অত্যন্ত কঠোরভাবে আত্মম্ভরিতার পথ বন্ধ করে দিয়েছেন:
</p>

<!-- Ayah Card 4: 53:32 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নাজম (৫৩:৩২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাকওয়ার একমাত্র জ্ঞাতা আল্লাহ • فَلَا تُزَكُّوا أَنفُسَكُمْ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَلَا تُزَكُّوا أَنفُسَكُمْ ۖ هُوَ أَعْلَمُ بِمَنِ اتَّقَىٰ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Falā tuzakkū anfusakum, huwa a‘lamu bimanit-taqā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “অতএব তোমরা নিজেদেরকে পরম পবিত্র ও নিষ্কলুষ বলে দাবি করো না; কে প্রকৃত তাকওয়া অবলম্বন করেছে সে বিষয়ে তিনিই সম্যক অবগত।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>تُزَكُّوا (তুযাক্কূ)</strong> শব্দটি এসেছে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">ز ك و</code> মূল থেকে। মানুষ প্রায়ই বাহ্যিক পোশাক বা লেবাসের মাধ্যমে এক ধরণের কৃত্রিম পবিত্রতা জাহির করে অন্যকে নিচু দেখাতে চায়। এই আয়াত সেই আত্মপ্রবঞ্চনাকে সমূলে উৎপাটন করে ঘোষণা করেছে: <strong>তাকওয়া কোনো বাহ্যিক বেশভূষা নয়, তাকওয়া হলো অন্তরের এক পরম গোপন অনুভূতি যা কেবলমাত্র আল্লাহই পরিমাপ করতে পারেন।</strong>
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    মুমিনের সাফল্য কিসে নির্ধারিত? সূরা আল-মুমিনূন (২৩:১–৫)-এর কষ্টিপাথর
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন যখন সফল মুমিনদের গুণাবলীর বিস্তারিত তালিকা দেয়, তখন সেখানে কী বিষয়গুলো স্থান পায়? সূরা আল-মুমিনূনের প্রারম্ভিক আয়াতগুলো লক্ষ্য করুন:
</p>

<!-- Ayah Card 5: 23:1-5 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মুমিনূন (২৩:১–৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সফলতার মাপকাঠি • قَدْ أَفْلَحَ الْمُؤْمِنُونَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ ۝ وَالَّذِينَ هُمْ عَنِ اللَّغْوِ مُعْرِضُونَ ۝ وَالَّذِينَ هُمْ لِلزَّكَاةِ فَاعِلُونَ ۝ وَالَّذِينَ هُمْ لِفُرُوجِهِمْ حَافِظُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qad aflaḥal-mu’minūn. Alladhīna hum fī ṣalātihim khāshi‘ūn. Walladhīna hum ‘anil-laghwi mu‘riḍūn. Walladhīna hum liz-zakāti fā‘ilūn. Walladhīna hum lifurūjihim ḥāfiẓūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই মুমিনরা সফলকাম হয়েছে। যারা তাদের সালাতে বিনম্র ও একাগ্রচিত্ত; যারা অনর্থক ও উদ্দেশ্যহীন কার্যকলাপ থেকে মুখ ফিরিয়ে নেয়; যারা যাকাত প্রদানে কার্যকর ভূমিকা রাখে; এবং যারা নিজেদের যৌন অঙ্গসমূহকে সংযত ও সুরক্ষিত রাখে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই মৌলিক তালিকায় সফলতার ৪টি স্তম্ভ স্পষ্ট:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6 font-sans">
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">১. সালাতে খুশু</span>
    <p class="text-xs text-muted-foreground mt-1">আল্লাহর প্রতি বিনম্র আনুগত্য ও পরম সমর্পণ।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">২. অনর্থকতা বর্জন</span>
    <p class="text-xs text-muted-foreground mt-1">অর্থহীন কথা, সময় অপচয় ও অনৈতিক বিষয় ত্যাগ।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">৩. যাকাত আদায়</span>
    <p class="text-xs text-muted-foreground mt-1">সামাজিক অর্থনৈতিক দায়িত্ব পালন ও সম্পদ পরিশুদ্ধকরণ।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">৪. চারিত্রিক পবিত্রতা</span>
    <p class="text-xs text-muted-foreground mt-1">লজ্জাস্থান সংরক্ষণ ও অবাধ যৌনতার সম্পূর্ণ নিবৃত্তি।</p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে লক্ষ্য করুন—সফল মুমিনের পরিচয়ে কোনো নির্দিষ্ট পোশাকের মাপকাঠি নির্ধারণ করা হয়নি। পোশাক হলো এই চারিত্রিক কাঠামোর একটি সহায়ক বাহ্যিক উপাদান মাত্র, কিন্তু পুরো চরিত্রটি পোশাক দিয়ে প্রতিস্থাপিত হতে পারে না।
</p>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    অশ্লীলতার পরিবেশ পরিহার: ‘লা তাকরাবুয-যিনা’ (১৭:৩২)
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে যৌন নৈতিকতার ক্ষেত্রে শুধুমাত্র ব্যভিচার নিষিদ্ধ করা হয়নি; বরং ব্যভিচারের পরিবেশ তৈরি করাও কঠোরভাবে নিষিদ্ধ করা হয়েছে:
</p>

<!-- Ayah Card 6: 17:32 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ইসরা (১৭:৩২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নৈকট্য পরিহারের মূলনীতি • وَلَا تَقْرَبُوا الزِّنَىٰ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَا تَقْرَبُوا الزِّنَىٰ ۖ إِنَّهُ كَانَ فَاحِشَةً وَسَاءَ سَبِيلًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa lā taqrabūz-zinā; innahū kāna fāḥishatan wa sā’a sabīlā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর তোমরা ব্যভিচারের কাছেও যেয়ো না। নিশ্চয়ই এটি একটি চরম অশ্লীলতা এবং নিকৃষ্ট পথ।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে বলা হয়েছে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">وَلَا تَقْرَبُوا</code> (নিকটবর্তী হয়ো না)। পোশাক যদি এমন খোলামেলা বা উত্তেজক হয় যা মানুষকে কামুক দৃষ্টি ও পাপাচারের প্ররোচনা দেয়, তবে তা এই আয়াতের মৌল চেতনার পরিপন্থী। অতএব, পোশাকের শালীনতা কোনো তুচ্ছ বিষয় নয়—এটি সমাজকে অশ্লীলতার নৈকট্য থেকে মুক্ত রাখার এক অত্যন্ত কার্যকর সামাজিক বর্ম।
</p>

<!-- ==================== TABLE 3: THREE PILLARS OF MODESTY ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🛡️</span>
      সারণি ৩: পুরুষদের জন্য কুরআনিক শালীনতার ত্রি-মাত্রিক স্তম্ভ (Three Pillars of Modesty)
    </h3>
    <span class="text-xs text-muted-foreground font-mono">পুরুষের চরিত্রনীতি</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">স্তম্ভের নাম</th>
          <th class="p-3.5 font-bold text-primary">কুরআনিক অভিব্যক্তি</th>
          <th class="p-3.5 font-bold text-foreground">আয়াত</th>
          <th class="p-3.5 font-bold text-foreground">বাস্তবমুখী আচরণিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">১. দৃষ্টির সংযম (Gaze Control)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">يَغُضُّوا مِنْ أَبْصَارِهِمْ</td>
          <td class="p-3.5 font-mono text-muted-foreground">২৪:৩০</td>
          <td class="p-3.5 text-foreground/90">অন্যের শরীরের দিকে লোলুপ দৃষ্টি না ফেলা; মনের ভেতরে কামনার আগুন না জ্বালানো।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">২. যৌনসংযম ও হেফাজত (Chastity Guarding)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">يَحْفَظُوا فُرُوجَهُمْ</td>
          <td class="p-3.5 font-mono text-muted-foreground">২৪:৩০, ২৩:৫</td>
          <td class="p-3.5 text-foreground/90">যৌনাঙ্গের পবিত্রতা রক্ষা করা; অবৈধ সম্পর্ক, ব্যভিচার ও বিকৃতি থেকে পূর্ণ নিষ্কৃতি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">৩. পোশাক ও শালীনতা (Covering & Adornment)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">يُوَارِي سَوْآتِكُمْ وَرِيشًا</td>
          <td class="p-3.5 font-mono text-muted-foreground">৭:২৬, ৭:৩১</td>
          <td class="p-3.5 text-foreground/90">লজ্জাস্থান আবৃত রাখা, রুচিশীল ও মার্জিত পোশাক পরা; অহংকার ও অপচয় পরিহার করা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    সাংস্কৃতিক পোশাক বনাম কুরআনিক শালীনতা: আরবীয় সংস্কৃতি কি ইসলামের একক রূপ?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আমাদের সমাজে সবচেয়ে বড় যে বিভ্রান্তিটি কাজ করে তা হলো—<strong>নির্দিষ্ট কোনো ভৌগোলিক অঞ্চলের পোশাককে সরাসরি ‘ইসলামিক পোশাক’ হিসেবে চিহ্নিত করা</strong>।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আরব মরুভূমির প্রচণ্ড তাপদাহ, ধূলিঝড় ও আবহাওয়ার কারণে সেখানে বহু শতাব্দী ধরে আলখাল্লা বা ঢিলেঢালা জুব্বা এবং মাথায় রোদ থেকে বাঁচার রুমাল পরিধান করা হতো। ঐতিহাসিক বাস্তবতা হলো—রাসূলুল্লাহ (সা.)-এর যুগের মক্কার কাফের ও মুশরিকরাও ঠিক একই ধরনের জুব্বা, চাদর ও পাগড়ি পরত। এটি কোনো বিশেষ ধর্মের পোশাক ছিল না, এটি ছিল সেই অঞ্চলের জলবায়ু ও সংস্কৃতির পোশাক।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ইসলামের সৌন্দর্য হলো—এটি কোনো নির্দিষ্ট ভৌগোলিক সংস্কৃতিকে অন্য জাতির ওপর জবরদস্তিমূলকভাবে চাপিয়ে দেয় না। কুরআন পোশাকের ক্ষেত্রে যে নীতি দিয়েছে তা হলো:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li>পোশাক যেন শরীরের আবৃতব্য স্থানগুলো (সাওআহ) পরিপূর্ণভাবে ঢেকে রাখে।</li>
  <li>পোশাক যেন অতিরিক্ত আঁটসাঁট বা স্বচ্ছ না হয় যা দেহের অবয়ব দৃষ্টিকটূভাবে প্রকাশ করে।</li>
  <li>পোশাক যেন পরিচ্ছন্ন, রুচিশীল ও সৌন্দর্যপূর্ণ হয়।</li>
  <li>পোশাকের মাধ্যমে যেন অহংকার, আড়ম্বর বা অন্যকে হেয় করার মনোভাব প্রকাশ না পায়।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই মৌলিক শর্তগুলো বজায় রেখে একজন বাঙালি, তুর্কি, আফ্রিকান বা ইউরোপীয় মুমিন তার নিজস্ব দেশীয় আবহাওয়ায় মার্জিত ও শালীন পোশাক পরলে তা কুরআনিক নির্দেশনার শতভাগ অনুকূল হবে।
</p>

<!-- ==================== TABLE 4: CULTURAL DRESS VS QURANIC MODESTY ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">💡</span>
      সারণি ৪: সাংস্কৃতিক পোশাক বনাম কুরআনিক শালীনতা — ভুল ধারণা ও সঠিক দৃষ্টিভঙ্গি
    </h3>
    <span class="text-xs text-muted-foreground font-mono">ভ্রান্তি নিরসন</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">প্রচলিত ধারণা / বিতর্ক</th>
          <th class="p-3.5 font-bold text-rose-500">ভ্রান্ত দৃষ্টিভঙ্গি</th>
          <th class="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">কুরআনের ভারসাম্যপূর্ণ অবস্থান</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">আরবীয় পোশাকের অনুকরণ</td>
          <td class="p-3.5 text-foreground/80">আরবীয় জুব্বা বা বিশেষ আলখাল্লা না পরলে তাকওয়া পূর্ণাঙ্গ হবে না।</td>
          <td class="p-3.5 text-foreground/90">কুরআনে কোনো জাতির পোশাক বাধ্যতামূলক করা হয়নি; শালীনতা ও আবরণই আসল মাপকাঠি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">পোশাক দেখে তাকওয়া নির্ধারণ</td>
          <td class="p-3.5 text-foreground/80">যে ব্যক্তি বিশেষ পোশাক পরে সে-ই নিশ্চিতভাবে খাঁটি ধার্মিক।</td>
          <td class="p-3.5 text-foreground/90">‘ফালা তুযাক্কূ আনফুসাকুম’ (৫৩:৩২) — তাকওয়া অন্তরে থাকে এবং এর একমাত্র সাক্ষী আল্লাহ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">পোশাক বনাম দৃষ্টির সংযম</td>
          <td class="p-3.5 text-foreground/80">পোশাক ঠিক রাখলেই যথেষ্ট, দৃষ্টি ও আচরণ নিয়ে চিন্তা নেই।</td>
          <td class="p-3.5 text-foreground/90">কুরআনে পোশাকের চেয়েও দৃষ্টির সংযম ও চারিত্রিক পবিত্রতাকে অগ্রাধিকার দেওয়া হয়েছে (২৪:৩০)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">আধুনিক পোশাক ও শালীনতা</td>
          <td class="p-3.5 text-foreground/80">শার্ট, প্যান্ট বা আধুনিক পোশাক পরা মাত্রই গুনাহ বা পশ্চিমা সংস্কৃতির গোলামি।</td>
          <td class="p-3.5 text-foreground/90">যদি পোশাক ঢিলেঢালা, শালীন ও অশালীনতামুক্ত হয়, তবে সংস্কৃতি নির্বিশেষে তা সম্পূর্ণরূপে বৈধ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">বাহ্যিকতা বনাম অন্তরের ঈমান</td>
          <td class="p-3.5 text-foreground/80">“ভেতরে ঈমান আছে, তাই শালীন পোশাকের কোনো প্রয়োজন নেই।”</td>
          <td class="p-3.5 text-foreground/90">কুরআন ‘লিবাস’ এবং ‘লিবাসুত-তাকওয়া’ উভয়কেই একসাথে ধারণ করতে বলেছে (৭:২৬)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 9 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    উপসংহার: বাহ্যিক শালীনতা ও অন্তরের তাকওয়ার দ্বান্দ্বিকহীন মেলবন্ধন
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনিক পাঠের সমগ্র আলোচনাকে একত্র করলে পোশাকের যে সুস্পষ্ট অবস্থান দাঁড়ায় তা হলো:
</p>

<div class="my-6 p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">১</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">পোশাক শরীরের আবরণ ও ব্যক্তিত্বের শোভা</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">কুরআন পোশাকের মাধ্যমে মানুষের সহজাত লজ্জাবোধ ও মর্যাদাকে সুরক্ষা দেয় (<span class="font-arabic">لِبَاسًا يُوَارِي سَوْآتِكُمْ وَرِيشًا</span>)।</p>
    </div>
  </div>

  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">২</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">পোশাক কোনো জাতপাত বা অঞ্চলের ধর্ম নয়</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">পুরুষদের জন্য কোনো নির্দিষ্ট কাটছাঁট, আলখাল্লা বা পোশাকের নামকে কুরআন ধর্মের একমাত্র পরিচয় বানায়নি। আবহাওয়া ও সংস্কৃতির বৈচিত্র্যকে ইসলাম স্বীকার করে।</p>
    </div>
  </div>

  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">৩</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">তাকওয়া শুধু কাপড়ের নাম নয়</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">তাকওয়ার সম্পর্ক মানুষের দৃষ্টির সংযম, যৌন অঙ্গের পবিত্রতা, আচরণিক বিনম্রতা, অন্যের প্রতি দায়িত্বশীলতা এবং আল্লাহর সার্বক্ষণিক অনুভূতির সঙ্গে।</p>
    </div>
  </div>

  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">৪</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">দুই আবরণের সুষম মিলনই কুরআনিক পথ</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">বাহ্যিক পরিপাটি শালীনতা থাকবে দেহের আবরণে, আর অন্তরের প্রগাঢ় তাকওয়া থাকবে বিবেকের আবরণে (<span class="font-arabic">وَلِبَاسُ التَّقْوَىٰ ذَٰلِكَ خَيْرٌ</span>)। একটি অপরটিকে বাতিল করে না, বরং উভয়টি মিলে একজন পরিপূর্ণ মুমিনের চরিত্র গঠিত হয়।</p>
    </div>
  </div>
</div>

<!-- Summary Quote Box -->
<div class="my-8">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-muted/60 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের দৃষ্টিতে পোশাক ধর্মের একক বাহক নয়, বরং তাকওয়ার সঙ্গে সম্পর্কিত একটি বাহ্যিক প্রকাশ মাত্র। পোশাক দিয়ে কখনো অন্তরের তাকওয়া তৈরি করা যায় না, কিন্তু অন্তরে সত্যিকারের তাকওয়া থাকলে মানুষের পোশাকে ও দৃষ্টিতে স্বতঃস্ফূর্তভাবে শালীনতা ও রুচিশীলতা ফুটে ওঠে। অতএব, পোশাককে সাম্প্রদায়িক বা কৃত্রিম অহংকারের হাতিয়ার না বানিয়ে, আসুন আমরা তাকওয়ার সেই চিরন্তন পোশাকে নিজেদের ভূষিত করি যা আল্লাহর দরবারে একমাত্র গ্রহণযোগ্য ও সর্বোত্তম।”
  </blockquote>
</div>

<p class="text-xs sm:text-sm font-sans text-muted-foreground text-right italic">
  — গবেষণা ও পর্যালোচনা: <strong>শফিকুল ইসলাম</strong> (Shafiqul Islam)
</p>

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
  const anchor = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n';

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
  const anchor = 'export const STATIC_ARTICLES: StaticArticleData[] = [\n';

  if (!content.includes(anchor)) {
    throw new Error('Anchor not found in staticArticlesData.ts');
  }

  content = content.replace(anchor, anchor + dataJson + ',\n');
  fs.writeFileSync(dataPath, content, 'utf8');
  console.log('Successfully updated src/lib/staticArticlesData.ts');
}

updateMeta();
updateData();
console.log('Article successfully inserted! ID:', ARTICLE_ID, 'Slug:', SLUG);

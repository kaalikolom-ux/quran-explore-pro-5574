// scripts/publish-satan-worship-article.mjs
import fs from 'fs';
import path from 'path';
import { STATIC_ARTICLES_META } from '../src/lib/staticArticlesMeta.ts';
import { STATIC_ARTICLES } from '../src/lib/staticArticlesData.ts';

const SLUG = 'what-quran-means-by-worshipping-satan';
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

const TITLE_BN = 'শয়তানের ইবাদত বলতে কুরআন কী বোঝায়?';
const TITLE_EN = 'What Does the Quran Mean by Worshipping Satan?';
const EXCERPT_BN = 'কুরআনে ‘শয়তানের ইবাদত’ বলতে কোনো দৃশ্যমান মূর্তিপূজা বা আনুষ্ঠানিক উপাসনা বোঝানো হয়নি; বরং শয়তানের প্ররোচনা, মিথ্যা আশা, পদাঙ্ক অনুসরণ ও অন্ধ আনুগত্যই শয়তানের ইবাদত। সূরা ইয়াসীন, বাকারা, আন‘আম, মায়িদা ও নিসার আলোকে শফিকুল ইসলাম-এর গবেষণা নিবন্ধ।';
const EXCERPT_EN = 'An in-depth Quranic research article by Shafiqul Islam examining what \'worshipping Satan\' truly means in the Quran: obedience, footstep tracking, and delusion versus following the straight path (Sirat al-Mustaqeem).';

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'শয়তানের ইবাদত',
  'সূরা ইয়াসীন',
  'সূরা আল-বাকারা',
  'সূরা আল-আন‘আম',
  'সূরা আল-মায়িদাহ',
  'আনুগত্য',
  'পদাঙ্ক',
  'শব্দমূল',
  'শফিকুল ইসলাম'
];

const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনে <strong>‘শয়তানের ইবাদত’</strong> বলতে শয়তানের সামনে কোনো নির্দিষ্ট আনুষ্ঠানিক উপাসনা-পদ্ধতি, হোমকুণ্ড বা পৌত্তলিক মূর্তির সামনে মাথা নত করার বর্ণনা দেওয়া হয়নি। বরং সূরা ইয়াসীন ৩৬:৬০–৬১-এর সুস্পষ্ট ঘোষণাকে কুরআনের অন্যান্য আয়াতের সঙ্গে মিলিয়ে পাঠ করলে দেখা যায়—এখানে মূল বিষয়টি হলো <strong>শয়তানের নির্দেশ, প্ররোচনা, মিথ্যা আশা এবং তার পদাঙ্ক অনুসরণ করার বিপরীতে একমাত্র আল্লাহর নির্দেশ ও কর্তৃত্বের আনুগত্য করা</strong>। শয়তানের ইবাদত কোনো বিমূর্ত অন্ধকার জাদু নয়, এটি মানুষের মনস্তাত্ত্বিক ও আচরণিক আনুগত্যের এক ভয়াবহ পথভ্রষ্টতা।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সাধারণ মানুষের চিন্তায় ‘ইবাদত’ বা উপাসনা বলতেই কেবল নামাজ, রোজা, পূজা বা নির্দিষ্ট কোনো ধর্মীয় আচার-অনুষ্ঠান মনে হতে পারে। ফলে ‘শয়তানের ইবাদত’ বললে সাধারণ মানুষের কল্পনা কোনো গোপন কাল্ট বা শয়তানের মূর্তির সামনে মাথা নত করার দৃশ্যে আটকে যায়। কিন্তু কুরআনের ভাষাতাত্ত্বিক ও বিষয়ভিত্তিক বিশ্লেষণে ‘ইবাদত’ একটি অত্যন্ত গভীর, ব্যাপক ও অস্তিত্বমূলক ধারণা—যার মূলে রয়েছে <strong>দাসত্ব, পূর্ণ আনুগত্য, নিঃশর্ত আত্মসমর্পণ এবং যার হুকুম মেনে জীবন পরিচালিত হয় তার অধীনতা স্বীকার করা</strong>। এই গবেষণায় আমরা পবিত্র কুরআনের আয়াতভিত্তিক আন্তঃসংযোগ এবং শব্দমূলের মাধ্যমে শয়তানের ইবাদতের প্রকৃত স্বরূপ উন্মোচন করব।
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
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ع ب د</td>
          <td class="p-3.5 font-bold">تَعْبُدُوا / اعْبُدُونِي</td>
          <td class="p-3.5 text-foreground/90">দাসত্ব করা, পদানত হওয়া, নিঃশর্ত আনুগত্য করা, অধীন থাকা।</td>
          <td class="p-3.5 text-muted-foreground">কুরআনে ইবাদত কেবল আচার নয়; সার্বিক কর্তৃত্ব ও আনুগত্যের পরম প্রকাশ (৩৬:৬০–৬১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ش ط ن</td>
          <td class="p-3.5 font-bold">الشَّيْطَان (আশ্-শাইত্বান)</td>
          <td class="p-3.5 text-foreground/90">সত্য ও কল্যাণ থেকে দূরবর্তী হওয়া, বিদ্রোহী হয়ে ধ্বংসের খাদে পড়া।</td>
          <td class="p-3.5 text-muted-foreground">মানবজাতির আদি ও আজীবন প্রকাশ্য শত্রু (عَدُوٌّ مُّبِينٌ) হিসেবে চিহ্নিত।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ت ب ع</td>
          <td class="p-3.5 font-bold">تَتَّبِعُوا (তাত্তাবি‘ূ)</td>
          <td class="p-3.5 text-foreground/90">পেছনে চলা, অনুকরণ করা, পদাঙ্ক ধরে অগ্রসর হওয়া।</td>
          <td class="p-3.5 text-muted-foreground">শয়তানের ফাঁদে পা দিয়ে তার নীতি ও পথ অন্ধভাবে অনুসরণ করা (২:১৬৮, ২৪:২১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">خ ط و</td>
          <td class="p-3.5 font-bold">خُطُوَات (খুতুওয়াত)</td>
          <td class="p-3.5 text-foreground/90">এক পা এক পা করে ফেলা পদক্ষেপ, পদচিহ্ন বা পদাঙ্ক।</td>
          <td class="p-3.5 text-muted-foreground">শয়তান একবারে চরম পাপে নেয় না, বরং ধাপে ধাপে পদাঙ্ক তৈরি করে বিপথগামী করে (২:১৬৮)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ط و ع</td>
          <td class="p-3.5 font-bold">أَطَعْتُمُوهُمْ (আত্বা‘তুমূহুম)</td>
          <td class="p-3.5 text-foreground/90">বাধ্য হওয়া, আদেশ পালন করা, হুকুমের অধীন হওয়া।</td>
          <td class="p-3.5 text-muted-foreground">আল্লাহর বিধান অমান্য করে শয়তানি নির্দেশ মানাকে সরাসরি শিরক বলা হয়েছে (৬:১২১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">و ح ي</td>
          <td class="p-3.5 font-bold">لَيُوحُونَ (লাইউহূনা)</td>
          <td class="p-3.5 text-foreground/90">গোপনে সংকেত পাঠানো, কুমন্ত্রণা বা প্ররোচনা নিক্ষেপ করা।</td>
          <td class="p-3.5 text-muted-foreground">শয়তান তার দোসরদের মাঝে সত্যের বিরুদ্ধে কূটতর্ক ও বিভ্রান্তি সৃষ্টির প্ররোচনা দেয় (৬:১২১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">م ن ي</td>
          <td class="p-3.5 font-bold">وَلَأُمَنِّيَنَّهُمْ</td>
          <td class="p-3.5 text-foreground/90">মিথ্যা প্রত্যাশা তৈরি করা, অলীক কল্পনা ও মরিচীকা দেখানো।</td>
          <td class="p-3.5 text-muted-foreground">শয়তান মানুষকে দীর্ঘ জীবনের মিথ্যা আশা দিয়ে তওবা ও সৎকাজ থেকে গাফেল রাখে (৪:১১৯)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ق و م</td>
          <td class="p-3.5 font-bold">مُسْتَقِيم (মুস্তাকীম)</td>
          <td class="p-3.5 text-foreground/90">সোজা থাকা, সুপ্রতিষ্ঠিত হওয়া, কোনো বক্রতা না থাকা।</td>
          <td class="p-3.5 text-muted-foreground">আল্লাহর একমাত্র ইবাদতই হলো সেই সুদৃঢ় ও অটল সরল পথ—সিরাতুম মুস্তাকীম (৩৬:৬১)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    সূরা ইয়াসীন ৩৬:৬০–৬১: শয়তানের ইবাদত বনাম আল্লাহর ইবাদতের মহাসনদ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে শয়তানের ইবাদতের বিষয়টি সবচেয়ে স্পষ্টভাবে ঘোষিত হয়েছে সূরা ইয়াসীনের ৬০ ও ৬১ নম্বর আয়াতে। কিয়ামতের দিন সমগ্র মানবজাতিকে তাদের আদি অঙ্গীকার স্মরণ করিয়ে দিয়ে এই চূড়ান্ত প্রশ্ন করা হবে:
</p>

<!-- Ayah Card 1: 36:60-61 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ইয়াসীন (৩৬:৬০–৬১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মহাসনদ • أَلَّا تَعْبُدُوا الشَّيْطَانَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَلَمْ أَعْهَدْ إِلَيْكُمْ يَا بَنِي آدَمَ أَن لَّا تَعْبُدُوا الشَّيْطَانَ ۖ إِنَّهُ لَكُمْ عَدُوٌّ مُّبِينٌ ۝ وَأَنِ اعْبُدُونِي ۚ هَٰذَا صِرَاطٌ مُّسْتَقِيمٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Alam a‘had ilaykum yā banī Ādama allā ta‘budush-shayṭāna, innahū lakum ‘aduwwun mubīn. Wa ani‘budūnī, hādhā ṣirāṭum mustaqīm.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে আদমসন্তান! আমি কি তোমাদের থেকে এই অঙ্গীকার নিইনি যে, তোমরা কিছুতেই <strong>শয়তানের ইবাদত করবে না</strong>; নিশ্চয়ই সে তোমাদের প্রকাশ্য শত্রু? আর এই অঙ্গীকার যে, <strong>তোমরা কেবল আমারই ইবাদত করবে</strong>; এটাই হলো সরল সুদৃঢ় পথ (সিরাতুম মুস্তাকীম)?”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে দুটি বৈপরীত্যমূলক নির্দেশকে সমান্তরালে স্থাপন করা হয়েছে:
</p>

<div class="my-6 p-5 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row items-center justify-around gap-4 text-center">
  <div class="space-y-1">
    <span class="text-xs text-rose-500 font-mono font-bold">নেতিবাচক নির্দেশ (Prohibition)</span>
    <div class="text-xl font-bold font-arabic text-rose-600 dark:text-rose-400">أَلَّا تَعْبُدُوا الشَّيْطَانَ</div>
    <span class="text-xs font-semibold text-foreground/80">শয়তানের দাসত্ব ও আনুগত্য বর্জন</span>
  </div>
  <div class="text-2xl font-bold text-muted-foreground">⇄</div>
  <div class="space-y-1">
    <span class="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-bold">ইতিবাচক নির্দেশ (Commandment)</span>
    <div class="text-xl font-bold font-arabic text-emerald-600 dark:text-emerald-400">وَأَنِ اعْبُডُونِي</div>
    <span class="text-xs font-semibold text-foreground/80">একমাত্র আল্লাহর দাসত্ব ও সরল পথ</span>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই বক্তব্যের মধ্যেই শয়তানের ইবাদত ও আল্লাহর ইবাদতের বিপরীতমুখী সম্পর্কটি স্পষ্ট হয়ে ওঠে: <strong>মানুষ যার হুকুম ও নির্দেশনা অনুসারে জীবন পরিচালনা করে, সে প্রকারান্তরে তারই ইবাদত করে।</strong>
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    ‘ইবাদত’ শব্দের অর্থের গভীরতা: নিছক উপাসনা নাকি পূর্ণাঙ্গ আনুগত্য?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ৩৬:৬০–৬১-এর মূল শব্দদ্বয় হলো <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">تَعْبُدُوا</code> এবং <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">اعْبُدُونِي</code>। উভয় শব্দই নির্গত হয়েছে <span class="font-arabic font-bold text-primary">ع-ب-দ</span> (আইন-বা-দাল) মূল থেকে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ধ্রুপদী আরবি অভিধানে ‘আবদ’ (عَبْد) বলা হয় দাসকে, যার নিজস্ব কোনো সার্বভৌম ইচ্ছা বা নির্দেশ থাকে না; যে তার মনিবের আদেশের সামনে সম্পূর্ণরূপে অনুগত থাকে। তাই কুরআনে ‘ইবাদত’ অর্থ কেবল কোনো আনুষ্ঠানিক পূজা বা আচার নয়। ইবাদতের অর্থ হলো:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li>কারো আদেশ ও নিষেধকে চূড়ান্ত বিধান হিসেবে শিরোধার্য করা।</li>
  <li>কারো কাছে সম্পূর্ণ আত্মসমর্পণ করা এবং তার পথকে জীবনবিধান হিসেবে বেছে নেওয়া।</li>
  <li>কারো সন্তুষ্টি-অসন্তুষ্টিকে নিজের ভালো-মন্দের মাপকাঠি বানানো।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সুতরাং, যখন কেউ আল্লাহর বিধানকে পেছনে ফেলে শয়তানের প্ররোচনা, কুপ্রবৃত্তি ও অনৈতিক নির্দেশের অধীন হয়ে চলে, তখন সে মূলত শয়তানকেই নিজের ‘রব’ ও উপাস্য বানিয়ে ফেলে—এটাই কুরআনের দৃষ্টিতে শয়তানের ইবাদত।
</p>

<!-- ==================== TABLE 2: WORSHIP OF ALLAH VS SATAN ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚖️</span>
      সারণি ২: ‘আল্লাহর ইবাদত’ বনাম ‘শয়তানের ইবাদত’ — কুরআনিক বৈপরীত্য
    </h3>
    <span class="text-xs text-muted-foreground font-mono">মৌলিক পার্থক্য</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">তুলনার ক্ষেত্র</th>
          <th class="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">আল্লাহর ইবাদত (عِبَادَةُ الرَّحْمَٰن)</th>
          <th class="p-3.5 font-bold text-rose-500">শয়তানের ইবাদত (عِبَادَةُ الشَّيْطَان)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কর্তৃত্বের উৎস</td>
          <td class="p-3.5 text-foreground/90">মহাবিশ্বের একমাত্র স্রষ্টা ও সার্বভৌম রব আল্লাহ।</td>
          <td class="p-3.5 text-foreground/90">অহংকারী বিদ্রোহী শয়তান ও তার অনুগামী কুপ্রবৃত্তি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">পথের প্রকৃতি</td>
          <td class="p-3.5 text-foreground/90"><strong>সিরাতুম মুস্তাকীম (صِرَاطٌ مُّسْتَقِيمٌ):</strong> সোজা, স্থায়ী, সত্য ও সুপ্রতিষ্ঠিত পথ।</td>
          <td class="p-3.5 text-foreground/90"><strong>খুতুওয়াতুশ-শাইত্বান (خُطُوَاتِ الشَّيْطَانِ):</strong> আঁকাবাঁকা, ধোঁকা ও ফাঁদে ভরা পদাঙ্ক।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">নির্দেশের ধরন</td>
          <td class="p-3.5 text-foreground/90">ন্যায়বিচার, পবিত্রতা, দানশীলতা, দয়া ও আল্লাহর স্মরণ।</td>
          <td class="p-3.5 text-foreground/90">মন্দকর্ম (سُوء), অশ্লীলতা (فَحْشَاء) ও অজ্ঞতাপূর্ণ ধর্মীয় দাবি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">সামাজিক ফলশ্রুতি</td>
          <td class="p-3.5 text-foreground/90">ভ্রাতৃত্ব, ইনসাফ, পারস্পরিক ভালোবাসা ও শান্তি।</td>
          <td class="p-3.5 text-foreground/90">পরস্পরের মাঝে হিংসা, শত্রুতা ও বিদ্বেষ ছড়ানো (৫:৯১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">চূড়ান্ত পরিণতি</td>
          <td class="p-3.5 text-emerald-600 dark:text-emerald-400 font-bold">আল্লাহর সন্তুষ্টি, রহমত, অন্তরের প্রশান্তি ও জান্নাত।</td>
          <td class="p-3.5 text-rose-500 font-bold">শয়তানের চরম বিশ্বাসঘাতকতা ও জাহান্নামের শাস্তি (১৪:২২)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    শয়তানের ‘পদাঙ্ক’ কী? সূরা আল-বাকারা ২:১৬৮–১৬৯-এর বিশ্লেষণ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন শয়তানের পথকে কোনো বিমূর্ত ধারণা হিসেবে রেখে দেয়নি। বরং শয়তানের কার্যপদ্ধতি ও তার অনুসারী হওয়ার প্রক্রিয়াকে সুস্পষ্ট করে বর্ণনা করেছে:
</p>

<!-- Ayah Card 2: 2:168-169 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:১৬৮–১৬৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পদাঙ্ক ও নির্দেশের স্বরূপ • خُطُوَاتِ الشَّيْطَانِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُّبِينٌ ۝ إِنَّمَا يَأْمُرُكُم بِالسُّوءِ وَالْفَحْشَاءِ وَأَن تَقُولُوا عَلَى اللَّهِ مَا لَا تَعْلَمُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa lā tattabi‘ū khuṭuwātish-shayṭān; innahū lakum ‘aduwwun mubīn. Innamā ya’murukum bis-sū’i wal-faḥshā’i wa an taqūlū ‘alallāhi mā lā ta‘lamūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমরা কিছুতেই <strong>শয়তানের পদাঙ্ক অনুসরণ করো না</strong>। নিশ্চয়ই সে তোমাদের প্রকাশ্য শত্রু। সে তো কেবল তোমাদেরকে <strong>মন্দ ও চরম অশ্লীলতার নির্দেশ দেয়</strong>, এবং <strong>আল্লাহ সম্পর্কে এমন কথা বলতে বলে যা তোমরা জানো না</strong>।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াত থেকে শয়তানের পথের তিনটি অত্যন্ত সূক্ষ্ম বৈশিষ্ট্য উন্মোচিত হয়:
</p>

<ol class="list-decimal list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li>
    <strong>خُطُوَات (খুতুওয়াত — পদাঙ্কসমূহ):</strong> মূল হলো <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">خ ط و</code>। এর অর্থ ধাপ বা ধারাবাহিক পদক্ষেপ। শয়তান কখনো মানুষকে সরাসরি মহাবিপথে নামায় না; সে ধীরে ধীরে ছোট ছোট আপস ও ছোট ছোট প্ররোচনার মাধ্যমে মানুষকে নিজের জালে আটকে ফেলে।
  </li>
  <li>
    <strong>السُّوءِ وَالْفَحْشَاءِ (মন্দ ও অশ্লীলতা):</strong> মানুষের নৈতিক চেতনা ধ্বংস করতে শয়তান অশ্লীলতা ও অন্যায়কে আকর্ষণীয় সাজে উপস্থাপন করে।
  </li>
  <li>
    <strong>أَن تَقُولُوا عَلَى اللَّهِ مَا لَا تَعْلَمُونَ (আল্লাহ সম্পর্কে অজ্ঞতাপ্রসূত কথা):</strong> এটি শয়তানের সবচেয়ে ভয়ংকর কৌশল। দ্বীন ও শরীয়তের নামে এমন অপব্যাখ্যা, কুসংস্কার ও অন্ধ গোঁড়ামি মানুষের মুখে তুলে দেওয়া যার কোনো ঐশী জ্ঞান তাদের কাছে নেই।
  </li>
</ol>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    শয়তানের নির্দেশ ও আনুগত্য: সূরা আল-আন‘আম ৬:১২১-এর অকাট্য সাক্ষ্য
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন পরিষ্কারভাবে দেখিয়েছে যে, শয়তানের আনুগত্য করা কীভাবে মানুষকে প্রকারান্তরে শিরক বা শয়তানের ইবাদতে নিমজ্জিত করে:
</p>

<!-- Ayah Card 3: 6:121 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আন‘আম (৬:১২১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আনুগত্যই শিরক • وَإِنْ أَطَعْتُمُوهُمْ إِنَّكُمْ لَمُشْرِكُونَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِنَّ الشَّيَاطِينَ لَيُوحُونَ إِلَىٰ أَوْلِيَائِهِمْ لِيُجَادِلُوكُمْ ۖ وَإِنْ أَطَعْتُمُوهُمْ إِنَّكُمْ لَمُشْرِكُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa innash-shayāṭīna layūḥūna ilā awliyā’ihim liyujādilūkum; wa in aṭa‘tumūhum innakum lamushrikūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই শয়তানরা তাদের বন্ধুদের প্রতি গোপন প্ররোচনা পাঠায় যাতে তারা তোমাদের সঙ্গে বিতর্ক করে। আর যদি তোমরা তাদের আনুগত্য করো, তবে <strong>তোমরা অবশ্যই অংশীদার স্থাপনকারী (মুশরিক) হয়ে যাবে</strong>।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>أَطَعْتُمُوهُمْ (তোমরা তাদের আনুগত্য করো)</strong> শব্দটি এসেছে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">ط و ع</code> মূল থেকে। লক্ষ্য করুন—এখানে কোনো মূর্তিপূজার কথা বলা হয়নি! আল্লাহর স্পষ্ট হালাল-হারামের বিপরীতে গিয়ে শয়তানি যুক্তির আনুগত্য করাকেই কুরআন সরাসরি <strong>শিরক</strong> বলে আখ্যায়িত করেছে। অর্থাৎ আনুগত্যের কর্তৃত্ব শয়তানের হাতে সঁপে দেওয়ার নামই হলো শয়তানের ইবাদত।
</p>

<!-- ==================== TABLE 3: 4-STAGE MECHANISM OF SATAN ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🕸️</span>
      সারণি ৩: কুরআনে শয়তানের ৪-স্তরীয় কর্মপ্রবাহ ও প্রভাব বিস্তার (Mechanism of Satan)
    </h3>
    <span class="text-xs text-muted-foreground font-mono">ধাপভিত্তিক রূপরেখা</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">পর্যায় / স্তর</th>
          <th class="p-3.5 font-bold text-primary">কুরআনিক পরিভাষা</th>
          <th class="p-3.5 font-bold text-foreground">শয়তানের কর্মপদ্ধতি</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক সতর্কবার্তা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">১. কুমন্ত্রণা ও প্ররোচনা</td>
          <td class="p-3.5 font-arabic font-bold text-primary">الْوَسْوَاس / لَيُوحُونَ</td>
          <td class="p-3.5 text-foreground/90">অন্তরের সংবেদনশীলতায় পাপের আকর্ষণ ও বিভ্রান্তিকর চিন্তা নিক্ষেপ করা।</td>
          <td class="p-3.5 text-muted-foreground">তাৎক্ষণিকভাবে আল্লাহর কাছে আশ্রয় চাওয়া (সূরা আন-নাস ১১৪:১–৬, আল-আ‘রাফ ৭:২০০)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">২. মিথ্যা আশা ও মরীচিকা</td>
          <td class="p-3.5 font-arabic font-bold text-primary">وَلَأُمَنِّيَنَّهُمْ</td>
          <td class="p-3.5 text-foreground/90">অনন্তকাল বেঁচে থাকার মোহ, তওবার সময়ক্ষেপণ ও পাপকে সুশোভিত করা।</td>
          <td class="p-3.5 text-muted-foreground">শয়তানের সব প্রতিশ্রুতি ধোঁকা ও প্রতারণা ছাড়া আর কিছুই নয় (৪:১২০)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">৩. পদাঙ্ক অনুসরণ</td>
          <td class="p-3.5 font-arabic font-bold text-primary">خُطُوَاتِ الشَّيْطَانِ</td>
          <td class="p-3.5 text-foreground/90">ধাপে ধাপে ছোট আপসের মাধ্যমে মানুষকে বড় অপরাধের দিকে চালিত করা।</td>
          <td class="p-3.5 text-muted-foreground">শুরুতেই পদাঙ্ক অনুসরণ থেকে বিরত থাকা (২:১৬৮, ২৪:২১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">৪. নির্দেশ ও পূর্ণ আনুগত্য</td>
          <td class="p-3.5 font-arabic font-bold text-primary">آمُرَنَّهُمْ / أَطَعْتُمُوهُمْ</td>
          <td class="p-3.5 text-foreground/90">আল্লাহর সৃষ্টির বিকৃতি, বিধানের বিরোধিতা ও অহংকারী পাপের চর্চা।</td>
          <td class="p-3.5 text-muted-foreground">এটিই প্রকাশ্য শিরক এবং শয়তানের দাসত্ব বা ইবাদত (৬:১২১, ৩৬:৬০)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    শয়তানের মূল লক্ষ্য কী? শত্রুতা ছড়ানো ও সালাত থেকে বিমুখ রাখা (৫:৯১)
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আল-মায়িদাহর ৯১ নম্বর আয়াতে শয়তানের সুনির্দিষ্ট কৌশলগত লক্ষ্য প্রকাশ করে দেওয়া হয়েছে:
</p>

<!-- Ayah Card 4: 5:91 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মায়িদাহ (৫:৯১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কৌশলগত লক্ষ্য • الْعَدَاوَةَ وَالْبَغْضَاءَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّمَا يُرِيدُ الشَّيْطَانُ أَن يُوقِعَ بَيْنَكُمُ الْعَدَاوَةَ وَالْبَغْضَاءَ فِي الْخَمْرِ وَالْمَيْسِرِ وَيَصُدَّكُمْ عَن ذِكْرِ اللَّهِ وَعَنِ الصَّلَاةِ ۖ فَهَلْ أَنتُم مُّنتَهُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innamā yurīdush-shayṭānu an yūqi‘a baynakumul-‘adāwata wal-baghḍā’a fīl-khamri wal-maysiri wa yaṣuddakum ‘an dhikrillāhi wa ‘aniṣ-ṣalāh; fahal antum muntahūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “শয়তান তো কেবল চায় মদ ও জুয়ার মাধ্যমে তোমাদের পরস্পরের মাঝে <strong>শত্রুতা ও চরম বিদ্বেষ সৃষ্টি করতে</strong> এবং তোমাদেরকে <strong>আল্লাহর স্মরণ ও সালাত থেকে বিরত রাখতে</strong>। অতএব, তোমরা কি এখনো নিবৃত্ত হবে না?”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে শয়তানের দুটি দ্বিমুখী এজেন্ডা পরিষ্কার:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li><strong>অনুভূমিক এজেন্ডা (মানুষে মানুষে সম্পর্ক ধ্বংস):</strong> সমাজে বিভেদ, হিংসা, রক্তপাত ও বিদ্বেষ ছড়িয়ে দেওয়া (<span class="font-arabic font-bold text-primary">الْعَدَاوَةَ وَالْبَغْضَاءَ</span>)।</li>
  <li><strong>উল্লম্ব এজেন্ডা (আল্লাহর সঙ্গে সম্পর্ক ছিন্ন করা):</strong> আল্লাহর যিকির ও সংযোগের মাধ্যম সালাত থেকে মানুষকে উদাসীন করে ফেলা (<span class="font-arabic font-bold text-primary">وَيَصُدَّكُمْ عَن ذِكْرِ اللَّهِ وَعَنِ الصَّلَاةِ</span>)।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  যে ব্যক্তি সমাজে শত্রুতা ও বিদ্বেষের চাষ করে এবং সালাত ও আল্লাহর স্মরণ ভুলে বাঁচে, সে বাহ্যিকভাবে যত দাবিই করুক না কেন—বাস্তবে সে শয়তানের এজেন্ডা বাস্তবায়নের যন্ত্রে পরিণত হয়েছে।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    মিথ্যা আশা ও সৃষ্টির বিকৃতি: সূরা আন-নিসা ৪:১১৯
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আন-নিসায় ইবলিসের সেই প্রকাশ্য চ্যালেঞ্জের কথা তুলে ধরা হয়েছে যা সে আল্লাহর দরবারে ছুড়ে দিয়েছিল:
</p>

<!-- Ayah Card 5: 4:119 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:১১৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ইবলিসের ষড়যন্ত্রের বয়ান • فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَأُضِلَّنَّهُمْ وَلَأُمَنِّيَنَّهُمْ وَلَآمُرَنَّهُمْ فَلَيُبَتِّكُنَّ آذَانَ الْأَنْعَامِ وَلَآمُرَنَّهُمْ فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ ۚ وَمَن يَتَّخِذِ الشَّيْطَانَ وَلِيًّا مِّن دُونِ اللَّهِ فَقَدْ خَسِرَ خُسْرَانًا مُّبِينًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa la-uḍillannahum wa la-umanniyannahum wa la-āmurannahum falayubattikunna ādhānal-an‘āmi wa la-āmurannahum falayughayyirunna khalqallāh; wa may-yattakhidhish-shayṭāna waliyyam-min dūnillāhi faqad khasira khusrānam-mubīnā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আমি অবশ্যই তাদেরকে পথভ্রষ্ট করব, তাদেরকে মিথ্যা প্রত্যাশার মরীচিকায় ডোবাব, তাদেরকে আদেশ করব ফলে তারা গবাদিপশুর কান ছেদন করবে এবং আমি অবশ্যই তাদের নির্দেশ দেব ফলে তারা <strong>আল্লাহর সৃষ্টিতে বিকৃতি সাধন করবে</strong>। আর যে ব্যক্তি আল্লাহকে বাদ দিয়ে শয়তানকে অভিভাবক ও বন্ধুরূপে গ্রহণ করে, সে প্রকাশ্য এক চূড়ান্ত ক্ষতিতে নিমজ্জিত হলো।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে লক্ষ্য করুন:
</p>

<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 font-sans">
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">১. أُضِلَّنَّهُمْ (পথভ্রষ্টকরণ)</span>
    <p class="text-xs text-muted-foreground mt-1">সঠিক জ্ঞান ও আল্লাহর তাওহীদের পথ থেকে মানবজাতিকে বিচ্যুত করা।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">২. أُمَنِّيَنَّهُمْ (মিথ্যা আশা)</span>
    <p class="text-xs text-muted-foreground mt-1">মৃত্যু ও জবাবদিহিতা ভুলে গিয়ে পার্থিব কামনায় অন্ধ করে রাখা।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">৩. فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ</span>
    <p class="text-xs text-muted-foreground mt-1">আল্লাহর সৃষ্টিব্যবস্থা, নৈতিক প্রকৃতি ও ফিতরাতকে বিকৃত করা।</p>
  </div>
</div>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    ইবরাহীম (আ.)-এর ডাক: মূর্তিপূজাকে কেন ‘শয়তানের ইবাদত’ বলা হলো?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে এই ধারণার অন্যতম চূড়ান্ত প্রমাণ পাওয়া যায় সূরা মারইয়ামে। সেখানে হযরত ইবরাহীম (আ.) তাঁর মূর্তিপূজক পিতা আযরকে কীভাবে দাওয়াত দিয়েছিলেন লক্ষ্য করুন:
</p>

<!-- Ayah Card 6: 19:44 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা মারইয়াম (১৯:৪৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ইবরাহীমের আহ্বান • يَا أَبَتِ لَا تَعْبُدِ الشَّيْطَانَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَبَتِ لَا تَعْبُدِ الشَّيْطَانَ ۖ إِنَّ الشَّيْطَانَ كَانَ لِلرَّحْمَٰنِ عَصِيًّا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā abati lā ta‘budish-shayṭān; innash-shayṭāna kāna lir-raḥmāni ‘aṣiyyā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে আমার পিতা! <strong>আপনি শয়তানের ইবাদত করবেন না</strong>; নিশ্চয়ই শয়তান পরম করুণাময় আল্লাহর প্রতি ঘোর অবাধ্য ও বিদ্রোহী।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে অত্যন্ত সূক্ষ্ম একটি প্রশ্ন জাগে: <strong>ইবরাহীম (আ.)-এর পিতা কি শয়তানের কোনো মূর্তি বানিয়ে পূজা করছিলেন?</strong>
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কখনোই না! তিনি পূজা করতেন সূর্য, নক্ষত্র বা বিভিন্ন দেব-দেবীর কাল্পনিক প্রতিমার। তবুও কুরআন সেই মূর্তিপূজাকে দ্ব্যর্থহীনভাবে বলেছে: <strong>“শয়তানের ইবাদত”</strong>। কেন? কারণ সেই মূর্তিগুলো তৈরি করার, তাদের সামনে প্রণত হওয়ার এবং তাদের অলৌকিক ক্ষমতাবান ভাবার নির্দেশনাটি এসেছিল শয়তানের প্ররোচনা থেকে। অতএব, শয়তানের প্রণীত বিধান ও সংস্কৃতিকে মেনে চলাই মূলত শয়তানের ইবাদত করা।
</p>

<!-- ==================== TABLE 4: MYTHS VS REALITY ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">💡</span>
      সারণি ৪: শয়তানের ইবাদত সম্পর্কে প্রচলিত ভুল ধারণা বনাম কুরআনিক বাস্তবতা
    </h3>
    <span class="text-xs text-muted-foreground font-mono">ভ্রান্তি নিরসন</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">প্রচলিত ধারণা / কল্পকাহিনী</th>
          <th class="p-3.5 font-bold text-rose-500">লোকজ কুসংস্কার</th>
          <th class="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">কুরআনের অকাট্য বাস্তবতা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">ইবাদতের ধরন</td>
          <td class="p-3.5 text-foreground/80">শয়তানের কোনো মূর্তির সামনে সিজদা করা বা বিশেষ গোপন কাল্ট পূজা করা।</td>
          <td class="p-3.5 text-foreground/90">আল্লাহর বিধান অমান্য করে শয়তানের অনৈতিক নির্দেশ ও প্ররোচনার আনুগত্য করা (৩৬:৬০)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">শয়তানের প্রভাবের মাধ্যম</td>
          <td class="p-3.5 text-foreground/80">ভৌতিক কোনো আক্রমণ বা দৃশ্যমান দৈত্য-দানোর আকস্মিক উপস্থিতি।</td>
          <td class="p-3.5 text-foreground/90">ধীরে ধীরে পাপের পথে টানা (পদাঙ্ক), মানুষের অন্তরে কুমন্ত্রণা ও মিথ্যা আশার বিভ্রম তৈরি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">ধর্মীয় বিকৃতি</td>
          <td class="p-3.5 text-foreground/80">কেবল প্রকাশ্য নাস্তিক বা শয়তান-উপাসকরাই শয়তানের দাস।</td>
          <td class="p-3.5 text-foreground/90">ধর্মের নামে মনগড়া ও প্রমাণহীন কথা বলাও শয়তানের প্ররোচনার শিকার হওয়া (২:১৬৯)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">শয়তানের চূড়ান্ত ক্ষমতা</td>
          <td class="p-3.5 text-foreground/80">শয়তান মানুষকে জোর করে পাপ করাতে পারে বা মানুষের ওপর নিরঙ্কুশ ক্ষমতা রাখে।</td>
          <td class="p-3.5 text-foreground/90">শয়তানের কোনো জবরদস্তিমূলক ক্ষমতা নেই; সে কেবল আহ্বান জানায়, মানুষ নিজ ইচ্ছায় সাড়া দেয় (১৪:২২)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    উপসংহার: শয়তানের ইবাদত বনাম সরল পথ — আমাদের আত্মিক সিদ্ধান্ত
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনিক কাঠামোর আলোকে বিষয়টির সারসংক্ষেপ অত্যন্ত পরিষ্কার ও আপসহীন:
</p>

<div class="my-6 p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4 font-sans">
  <div class="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/80">
    <span class="text-rose-500 font-bold text-lg">❌</span>
    <span class="text-sm sm:text-base font-semibold text-foreground">শয়তানের ইবাদত নয় ➔ কেবলই আল্লাহর ইবাদত (৩৬:৬০–৬১)</span>
  </div>
  <div class="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/80">
    <span class="text-rose-500 font-bold text-lg">❌</span>
    <span class="text-sm sm:text-base font-semibold text-foreground">শয়তানের পদাঙ্ক নয় ➔ আল্লাহর সোজা ও প্রতিষ্ঠিত পথ (সিরাতুম মুস্তাকীম)</span>
  </div>
  <div class="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/80">
    <span class="text-rose-500 font-bold text-lg">❌</span>
    <span class="text-sm sm:text-base font-semibold text-foreground">শয়তানের প্ররোচনা ও অন্ধ আনুগত্য নয় ➔ আল্লাহর অহী ও সুস্পষ্ট প্রমাণ</span>
  </div>
  <div class="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/80">
    <span class="text-rose-500 font-bold text-lg">❌</span>
    <span class="text-sm sm:text-base font-semibold text-foreground">শত্রুতা, বিদ্বেষ ও অশ্লীলতা নয় ➔ ন্যায়বিচার, ভ্রাতৃত্ব ও সার্বক্ষণিক আত্মসচেতনতা</span>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের ভাষায় শেষ নির্দেশটি দ্ব্যর্থহীন ও চিরন্তন:
</p>

<!-- Concluding Ayah Box -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-7 shadow-xs space-y-4">
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    وَأَنِ اعْبُدُونِي ۚ هَٰذَا صِرَاطٌ مُّسْتَقِيمٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa ani‘budūnī, hādhā ṣirāṭum mustaqīm.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “আর তোমরা একমাত্র আমারই ইবাদত করো। এটাই হলো সরল-সুদৃঢ় পথ।” — সূরা ইয়াসীন ৩৬:৬১
  </blockquote>
</div>

<p class="text-xs sm:text-sm font-sans text-muted-foreground text-right italic">
  — গবেষণা ও পর্যালোচনা: <strong>শফিকুল ইসলাম</strong> (Shafiqul Islam)
</p>

</div>`;

// Update staticArticlesMeta.ts
function updateMeta() {
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  const raw = fs.readFileSync(metaPath, 'utf8');

  const marker = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n';
  const markerIdx = raw.indexOf(marker);
  if (markerIdx === -1) throw new Error('Marker not found in staticArticlesMeta.ts');

  const prefix = raw.slice(0, markerIdx + marker.length);

  // Existing meta item ID or new ID
  const existingMeta = STATIC_ARTICLES_META.find(a => a.slug === SLUG);
  const articleId = existingMeta ? existingMeta.id : 'd3619a98-876f-4051-ac48-dba15201a966';

  const newMetaObj = {
    id: articleId,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: NOW_ISO,
    created_at: existingMeta?.created_at || NOW_ISO,
    updated_at: NOW_ISO,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH]
  };

  const filtered = STATIC_ARTICLES_META.filter(a => a.slug !== SLUG);
  const updatedList = [newMetaObj, ...filtered];

  const body = updatedList.map(item => JSON.stringify(item, null, 2)).join(',\n');
  fs.writeFileSync(metaPath, prefix + body + '\n];\n', 'utf8');
  console.log('Successfully updated src/lib/staticArticlesMeta.ts');
}

// Update staticArticlesData.ts
function updateData() {
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  const raw = fs.readFileSync(dataPath, 'utf8');

  const marker = 'export const STATIC_ARTICLES: StaticArticleData[] = [\n';
  const markerIdx = raw.indexOf(marker);
  if (markerIdx === -1) throw new Error('Marker not found in staticArticlesData.ts');

  const prefix = raw.slice(0, markerIdx + marker.length);

  const existingData = STATIC_ARTICLES.find(a => a.slug === SLUG);
  const articleId = existingData ? existingData.id : 'd3619a98-876f-4051-ac48-dba15201a966';

  const newDataObj = {
    id: articleId,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: NOW_ISO,
    created_at: existingData?.created_at || NOW_ISO,
    updated_at: NOW_ISO,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH],
    content_bn: CONTENT_BN,
    content_en: null
  };

  const filtered = STATIC_ARTICLES.filter(a => a.slug !== SLUG);
  const updatedList = [newDataObj, ...filtered];

  const body = updatedList.map(item => JSON.stringify(item, null, 2)).join(',\n');
  fs.writeFileSync(dataPath, prefix + body + '\n];\n', 'utf8');
  console.log('Successfully updated src/lib/staticArticlesData.ts');
}

updateMeta();
updateData();
console.log('Article successfully upgraded and placed at top of feed! Slug:', SLUG);

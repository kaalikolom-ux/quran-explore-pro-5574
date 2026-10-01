// scripts/publish_quranic_words_in_quranic_light_article.mjs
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

const ARTICLE_ID = "e7f8a9b0-c1d2-4345-e678-9abcdef01234";
const SLUG = "quranic-words-in-quranic-light-zawj-hur-shirk-tathir-tasbih";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "কুরআনের শব্দ কুরআনের আলোতেই: জাওজ, হূর, শির্ক, তাতহীর ও তাসবীহের ভাষাতাত্ত্বিক অনুসন্ধান";
const TITLE_EN = "Understanding Quranic Words Through the Quran: A Linguistic Inquiry into Zawj, Hur, Shirk, Tathir, and Tasbih";

const EXCERPT_BN = "কুরআনের অনুবাদে একটি শব্দের সরল বাংলা প্রতিশব্দ বসিয়ে দিলে কি তার মূল অর্থ উন্মোচিত হয়? জাওজ, হূর ও ঈন, শির্ক, তাতহীর এবং তাসবীহ—এই পাঁচটি মৌলিক পরিভাষার রুট, সরফ, নাহু ও আন্তঃআয়াতিক ব্যবহারের পুঙ্খানুপুঙ্খ গবেষণামূলক অনুসন্ধান। আলম এম.-এর নিবন্ধ।";
const EXCERPT_EN = "Does assigning a static single-word translation capture the profound dynamic depth of Quranic vocabulary? A rigorous linguistic exploration of five foundational Quranic terms: Zawj, Hur & 'Een, Shirk, Tathir, and Tasbih through root analysis, morphology, and inter-textual harmony by Alam M.";

const PUBLISHED_AT = "2026-10-01T04:10:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "শব্দতত্ত্ব",
  "জাওজ",
  "হূর ও ঈন",
  "শির্ক",
  "তাতহীর",
  "তাসবীহ",
  "৪:৮২ ফিল্টার",
  "আলম এম."
];

const CONTENT_BN = `<div class="space-y-6 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের অনুবাদ পড়তে গিয়ে আমরা সাধারণত একটি বাংলা শব্দের সঙ্গে একটি আরবি শব্দকে মিলিয়ে নিই। তারপর ধরে নিই, আরবি শব্দটির অর্থ বুঝে গেছি। কিন্তু ভাষা এত সরল নয়। একটি আরবি শব্দের একটি মৌলিক অর্থক্ষেত্র থাকতে পারে, তার বিভিন্ন সরফি রূপ থাকতে পারে, বাক্যে তার ভূমিকা পরিবর্তিত হতে পারে এবং প্রসঙ্গ অনুসারে সেই একই মূল থেকে গঠিত শব্দের অর্থের সূক্ষ্ম পার্থক্য তৈরি হতে পারে।”
  </blockquote>
</div>

<!-- Central Benchmark Ayah Card: Surah An-Nisa 4:82 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ কেন্দ্রীয় কষ্টিপাথর: সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অভ্যন্তরীণ তাদাব্বুর ও সামঞ্জস্য</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> আফালা ইয়াতাদাব্বারূনাল-কুরআন। ওয়া লাও কানা মিন ‘ইনদি গাইরিল্লাহি লাওয়াজাদূ ফীহি ইখতিলাফান কাছীরা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তাভাবনা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে এতে তারা অবশ্যই বহু অসামঞ্জস্য পেত।” [৪:৮২]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অর্থাৎ কোনো শব্দের অর্থ নির্ধারণের ক্ষেত্রে শুধু প্রচলিত অনুবাদ যথেষ্ট নয়। দেখতে হবে, শব্দটি কুরআনের অন্যান্য স্থানে কীভাবে ব্যবহৃত হয়েছে এবং সেই ব্যবহারগুলোর মধ্যে কোনো অভিন্ন অর্থগত কেন্দ্র আছে কি না। এই গবেষণায় পাঁচটি অত্যন্ত গুরুত্বপূর্ণ শব্দ নিয়ে সেই ভারসাম্যপূর্ণ পদ্ধতিতে আলোচনা করা হলো:
</p>

<!-- 5 Terms Badge Row -->
<div class="grid grid-cols-2 sm:grid-cols-5 gap-3 my-6 text-center text-xs font-semibold">
  <div class="p-3 rounded-xl bg-card border border-primary/20 text-primary">১. زَوْج (জাওজ)</div>
  <div class="p-3 rounded-xl bg-card border border-primary/20 text-primary">২. حُور ও عِين (হূর ও ঈন)</div>
  <div class="p-3 rounded-xl bg-card border border-primary/20 text-primary">৩. شِرْك (শির্ক)</div>
  <div class="p-3 rounded-xl bg-card border border-primary/20 text-primary">৪. ط ه ر (তাতহীর)</div>
  <div class="p-3 rounded-xl bg-card border border-primary/20 text-primary">৫. س ب ح (তাসবীহ)</div>
</div>

<!-- ==================== TERM 1: ZAWJ ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">১</span>
  زَوْج — জাওজ: যুগলতা, সঙ্গী বনাম কেবল ‘স্ত্রী/স্বামী’
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <strong>মূলধাতু:</strong> <span class="font-arabic font-bold text-primary">ز و ج</span> (যা-ওয়াও-জীম)। কুরআনিক করপাসে এই মূলের মোট <strong>৮১টি ব্যবহার</strong> পাওয়া যায়, যা ৭২টি আয়াতে বিস্তৃত। এর বহুবচন <span class="font-arabic font-bold">أَزْوَاج</span> (আজওয়াজ) এবং ক্রিয়ারূপ <span class="font-arabic font-bold">زَوَّجَ</span> (জাওয়াজা — জোড়া দেওয়া, যুগল করা, সংযুক্ত করা)।
</p>

<!-- Zawj Cross-Reference Cards Grid -->
<div class="space-y-4 my-6">
  <!-- Card 1: 2:35 -->
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="text-xs font-bold text-primary uppercase">১. মানবীয় দাম্পত্য ও সঙ্গী (সূরা আল-বাকারা ২:৩৫)</span>
      <span class="text-xs text-muted-foreground font-mono">আদম ও তাঁর জাওজ</span>
    </div>
    <p class="text-right font-arabic text-lg text-foreground" dir="rtl">وَقُلْنَا يَا آدَمُ اسْكُنْ أَنتَ وَزَوْجُكَ الْجَنَّةَ</p>
    <div class="text-xs text-muted-foreground italic">ওয়া কুলনা ইয়া আদামু উসকুন আনতা ওয়া জাওজুকাল জান্নাহ।</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এখানে মানব-সম্পর্কের প্রসঙ্গ। ফলে ‘জাওজ’কে জীবনসঙ্গী হিসেবে অনুবাদ করা স্বাভাবিক। কিন্তু এখান থেকে সিদ্ধান্ত নেওয়া যাবে না যে <em>জাওজ = স্ত্রী</em> সর্বত্র এবং সব প্রসঙ্গে প্রযোজ্য।
    </p>
  </div>

  <!-- Card 2: 37:22 -->
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="text-xs font-bold text-primary uppercase">২. জালেমদের আজওয়াজ (সূরা আস-সাফফাত ৩৭:২২)</span>
      <span class="text-xs text-muted-foreground font-mono">দল/সঙ্গী/অনুরূপ গোষ্ঠী</span>
    </div>
    <p class="text-right font-arabic text-lg text-foreground" dir="rtl">احْشُرُوا الَّذِينَ ظَلَمُوا وَأَزْوَاجَهُمْ وَمَا كَانُوا يَعْبُدُونَ</p>
    <div class="text-xs text-muted-foreground italic">উহশুরুল্লাযীনা যালামূ ওয়া আজওয়াজাহুম ওয়া মা কানূ ইয়াবুদূন।</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এখানে ‘আজওয়াজাহুম’-কে কেবল ‘তাদের স্ত্রীগণ’ অনুবাদ করলে বিভ্রান্তি সৃষ্টি হয়। কারণ জালেমের স্ত্রী যদি মুমিন হন (যেমন ফেরাউনের স্ত্রী আছিয়া), তবে তিনি জালেমের সাথে একত্রিত হবেন না। ফলে এখানে জাওজের মূল অর্থ হলো <strong>তাদের সমগোত্রীয় সঙ্গী, অনুরূপ পক্ষ বা সহযোগী দল</strong>।
    </p>
  </div>

  <!-- Card 3: 36:36 -->
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="text-xs font-bold text-primary uppercase">৩. মহাজাগতিক ও বৈজ্ঞানিক জোড়া (সূরা ইয়াসীন ৩৬:৩৬)</span>
      <span class="text-xs text-muted-foreground font-mono">সৃষ্টির সর্বব্যাপী যুগলতা</span>
    </div>
    <p class="text-right font-arabic text-lg text-foreground" dir="rtl">سُبْحَانَ الَّذِي خَلَقَ الْأَزْوَاجَ كُلَّهَا مِمَّا تُنبِتُ الْأَرْضُ وَمِنْ أَنفُسِهِمْ وَمِمَّا لَا يَعْلَمُونَ</p>
    <div class="text-xs text-muted-foreground italic">সুবহানাল্লাযী খালাকাল আজওয়াজা কুল্লাহা মিম্মা তুমবিতুল আরদু ওয়া মিন আনফুসিহিম ওয়া মিম্মা লা ইয়ালামূন।</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এখানে ‘আল-আজওয়াজ’-কে স্ত্রীগণ বলা অসম্ভব। কারণ আয়াতে উদ্ভিদের জোড়া, মানুষের মধ্যকার জোড়া এবং এমন জোড়ার কথা বলা হয়েছে যা মানুষ জানে না (যেমন ধনাত্মক-ঋণাত্মক চার্জ, পদার্থ-প্রতিপদার্থ ইত্যাদি)।
    </p>
  </div>

  <!-- Card 4: 44:54 -->
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="text-xs font-bold text-primary uppercase">৪. ক্রিয়াপদ ‘জাওয়াজনা’ (সূরা আদ-দুখান ৪৪:৫৪)</span>
      <span class="text-xs text-muted-foreground font-mono">Form II: জোড়া দেওয়া</span>
    </div>
    <p class="text-right font-arabic text-lg text-foreground" dir="rtl">كَذَٰلِكَ وَزَوَّجْنَاهُم بِحُورٍ عِينٍ</p>
    <div class="text-xs text-muted-foreground italic">কাযালিকা ওয়া জাওয়াজনাহুম বিহূরিন ঈন।</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এখানে <span class="font-arabic font-bold">زَوَّجْنَاهُمْ</span> (জাওয়াজনাহুম) হলো Form II causative ক্রিয়া, যার আক্ষরিক অর্থ <strong>‘আমরা তাদের যুগল/সংযুক্ত করব’</strong>। আরবি ক্রিয়ার গঠন নিজে থেকেই ‘বিয়ে দেওয়া’ অর্থ বাধ্যতামূলক করে না।
    </p>
  </div>
</div>

<!-- ==================== TERM 2: HUR & EEN ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">২</span>
  حُور ও عِين — হূর ও ঈন: চরম সতর্কতা ও পদ্ধতিগত ভারসাম্য
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  প্রচলিত অনুবাদে <span class="font-arabic font-bold text-primary">حُورٌ عِينٌ</span> (হূরুন ঈন)-কে কেবল জৈবিক বা কামুক দৃষ্টিতে ‘সুন্দরী নারী’ হিসেবে চিত্রিত করা হয়। আবার উল্টোদিকে গিয়ে কোনো কোনো আধুনিক ব্যাখ্যাকারী একে সম্পূর্ণ রূপক বানিয়ে ‘আত্মিকভাবে রূপান্তরিত অবস্থা’ দাবি করেন। কুরআনিক ভাষাতত্ত্ব উভয় চরমপন্থাকেই সতর্কভাবে পরীক্ষা করে:
</p>

<!-- Hur & Een Root Analysis -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <h4 class="font-bold text-primary text-sm sm:text-base">ح و ر (হা-ওয়াও-রা): হূর-এর রুট</h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      কুরআনে ১৩ বার এসেছে, ৫টি রূপ। ‘হূর’ এসেছে ৪ বার। এই মূল থেকেই ঈসার সহচর ‘হাওয়ারিয়্যূন’ (<span class="font-arabic font-bold">حَوَارِيُّون</span>) এবং সংলাপ ‘তাহাওউর’ (<span class="font-arabic font-bold">تَحَاوُر</span>) এসেছে।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <h4 class="font-bold text-primary text-sm sm:text-base">ع ي ن (আয়ন-ইয়া-নূন): ঈন-এর রুট</h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      কুরআনে ৬৫ বার এসেছে। ‘ঈন’ ৪ বার এবং ‘আয়ন’ ৫৭ বার। ‘আয়ন’ মানে চোখ, আবার ঝরনা বা পরম উৎস (<span class="font-arabic">فِيهَا عَيْنٌ جَارِيَةٌ</span> — ৮৮:১২)।
    </p>
  </div>
</div>

<!-- 4 Quranic Occurrences Box -->
<div class="p-5 sm:p-6 rounded-2xl bg-card border border-primary/20 space-y-3 my-6 shadow-xs">
  <h4 class="font-bold text-foreground text-sm sm:text-base">
    কুরআনে হূর ও ঈন সংবলিত ৪টি সরাসরি আয়াত:
  </h4>
  <ul class="space-y-2 text-xs sm:text-sm font-serif">
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">•</span>
      <div><strong>সূরা আস-সাফফাত ৩৭:৪৮:</strong> <span class="font-arabic">وَعِندَهُمْ قَاصِرَاتُ الطَّرْفِ عِينٌ</span> — “তাদের কাছে থাকবে দৃষ্টি সংযতকারিণী, ঈন।”</div>
    </li>
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">•</span>
      <div><strong>সূরা আদ-দুখান ৪৪:৫৪:</strong> <span class="font-arabic">كَذَٰلِكَ وَزَوَّجْنَاهُم بِحُورٍ عِينٍ</span> — “এভাবেই আমরা তাদের হূর ও ঈনের সঙ্গে যুগল/সংযুক্ত করব।”</div>
    </li>
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">•</span>
      <div><strong>সূরা আত-তূর ৫২:২০:</strong> <span class="font-arabic">وَزَوَّجْنَاهُم بِحُورٍ عِينٍ</span> — “এবং আমরা তাদের হূর ও ঈনের সঙ্গে যুগল/সংযুক্ত করব।”</div>
    </li>
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">•</span>
      <div><strong>সূরা আল-ওয়াকিয়াহ ৫৬:২২:</strong> <span class="font-arabic">وَحُورٌ عِينٌ</span> — “এবং হূর ও ঈন।”</div>
    </li>
  </ul>
  <div class="p-3.5 rounded-xl bg-secondary/70 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    এই ৪টি আয়াতের কোথাও সরাসরি ‘কেবল রূপকথার অপ্সরা’ কিংবা ‘কেবল আত্মিক মেধার রূপান্তর’—কোনোটিই স্পষ্ট করে বলা হয়নি। তাই কুরআনের ভাষাকে অতিরিক্ত কোনো সংকীর্ণ ব্যাখ্যায় আটকে না রেখে শব্দমূল ও পারলৌকিক পবিত্র নিয়ামতের সম্ভাবনায় রাখাই অধিক নিরপেক্ষ গবেষণা।
  </div>
</div>

<!-- ==================== TERM 3: SHIRK ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৩</span>
  شِرْك — শির্ক: অংশীদারিত্বের গভীর ধারণা বনাম কেবল ‘মূর্তিপূজা’
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <strong>মূলধাতু:</strong> <span class="font-arabic font-bold text-primary">ش ر ك</span> (শীন-রা-কাফ)। কুরআনে এই মূল <strong>১৬৮ বার</strong> এসেছে এবং ৮টি প্রধান রূপে ব্যবহৃত হয়েছে (শির্ক, শারীক, আশরাকা, মুশরিক, শুরাকা ইত্যাদি)।
</p>

<!-- Shirk Verses Contrast -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">মধ্যস্থতাকারী গ্রহণ শির্ক (সূরা আয-যুমার ৩৯:৩)</span>
    <p class="text-right font-arabic text-base" dir="rtl">مَا نَعْبُدُهُمْ إِلَّا لِيُقَرِّبُونَا إِلَى اللَّهِ زُلْفَىٰ</p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      তারা বলে: <em>“আমরা তাদের উপাসনা করি কেবল এজন্য যে তারা আমাদের আল্লাহর নৈকট্য পাইয়ে দেবে।”</em> অর্থাৎ এখানে পাথরের মূর্তি মূখ্য নয়, বরং আল্লাহর সার্বভৌমত্বের সাথে অন্যকে মধ্যস্থতাকারী বানানোই মূল শির্ক।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">বিশ্বাসীর অজ্ঞাত শির্ক (সূরা ইউসুফ ১২:১০৬)</span>
    <p class="text-right font-arabic text-base" dir="rtl">وَمَا يُؤْمِنُ أَكْثَرُهُم بِاللَّهِ إِلَّا وَهُم مُّشْرِكُونَ</p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <em>“তাদের অধিকাংশই আল্লাহর প্রতি বিশ্বাস স্থাপন করে, কিন্তু একই সঙ্গে তারা অংশীদারিত্ব স্থাপন করে।”</em> স্পষ্টতই এখানে প্রকাশ্য মূর্তিপূজারীদের কথা বলা হচ্ছে না, বরং ঈমান দাবি করা সত্ত্বেও মানসিক ও আনুগত্যের অংশীদারিত্বের কথা বলা হয়েছে।
    </p>
  </div>
</div>

<div class="p-4 sm:p-5 rounded-xl bg-secondary/50 border border-border text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
  শির্ককে শুধু ‘মূর্তিপূজা’ বললে যেমন এর ব্যাপ্তি হারিয়ে যায়, তেমনি রাষ্ট্রের প্রতিটি সাধারণ প্রশাসনিক নীতিমালা বা সামাজিক চুক্তিকে নির্বিচারে ‘শির্ক’ ঘোষণা করাও কুরআনের ভাষার বিকৃতি। মূল কথা হলো: <strong>আল্লাহর পরম ক্ষমতা, আনুগত্য ও সার্বভৌমত্বে কাউকে অংশীদার না করা।</strong>
</div>

<!-- ==================== TERM 4: TATHIR ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৪</span>
  ط ه ر — ত্ব-হা-রা (তাতহীর): বহুমাত্রিক পবিত্রতা ও পরিশুদ্ধতা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <strong>মূলধাতু:</strong> <span class="font-arabic font-bold text-primary">ط ه ر</span> (ত্বা-হা-রা)। কুরআনে এই মূল <strong>৩১ বার</strong> এসেছে এবং ১১টি রূপ লাভ করেছে। এর মধ্যে Form II হলো <span class="font-arabic font-bold">طَهَّرَ</span> (ত্বাহহারা — পরিশুদ্ধ করা) এবং মাসদার হলো <span class="font-arabic font-bold">تَطْهِير</span> (তাতহীর)।
</p>

<!-- 4 Layers of Tathir -->
<div class="space-y-3 my-6">
  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">•</div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm">স্থানগত পবিত্রতা (সূরা আল-বাকারা ২:১২৫):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        <span class="font-arabic font-bold">أَن طَهِّرَا بَيْتِيَ لِلطَّائِফِينَ</span> — “তোমরা আমার গৃহকে প্রদক্ষিণকারী ও প্রার্থনাকারীদের জন্য পরিশুদ্ধ রাখো।”
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">•</div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm">শারীরিক ও মনস্তাত্ত্বিক মেলবন্ধন (সূরা আল-আনফাল ৮:১১):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        পানি বর্ষণ → শারীরিক পরিশুদ্ধি (<span class="font-arabic">لِّيُطَهِّرَكُم بِهِ</span>) → শয়তানের মলিনতা দূরীকরণ → অন্তরের দৃঢ়তা → পদক্ষেপে স্থৈর্য। অর্থাৎ তাতহীর একই সাথে বাস্তব ও আত্মিক।
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">•</div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm">সামাজিক ও নৈতিক পবিত্রতা (সূরা আল-মুজাদালাহ ৫৮:১২):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        <span class="font-arabic font-bold">ذَٰلِكُمْ أَطْهَرُ لَكُمْ وَأَطْيَبُ</span> — “এটি তোমাদের জন্য অধিক পরিশুদ্ধ ও কল্যাণকর।” এখানে কোনো পানি বা গোসলের বিষয় নেই; বরং সামাজিক শৃঙ্খলা ও নৈতিক আচরণই তাতহীর।
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-3 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs mt-0.5">•</div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm">পূর্ণাঙ্গ আত্মিক তাতহীর (সূরা আল-আহযাব ৩৩:৩৩):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        <span class="font-arabic font-bold">وَيُطَهِّرَكُمْ تَطْهِيرًا</span> — আল্লাহ কর্তৃক অপবিত্রতা দূরীভূত করে সর্বাত্মক পরিশুদ্ধকরণ।
      </p>
    </div>
  </div>
</div>

<!-- ==================== TERM 5: TASBIH ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৫</span>
  س ب ح — তাসবীহ: চলমান গতিশীলতা বনাম ঐশী পবিত্রতা ঘোষণা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <strong>মূলধাতু:</strong> <span class="font-arabic font-bold text-primary">س ب ح</span> (সীন-বা-হা)। কুরআনে এই মূল <strong>৯২ বার</strong> এসেছে। এখানে সরফের পার্থক্যের সাথে সাথে অর্থ কীভাবে মোড় নেয়, তা লক্ষণীয়:
</p>

<!-- Tasbih Form I vs Form II Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">Form I: يَسْبَحُونَ (কক্ষপথে ভাসা/চলমানতা)</span>
    <p class="text-right font-arabic text-base" dir="rtl">كُلٌّ فِي فَلَكٍ يَسْبَحُونَ</p>
    <div class="text-xs text-muted-foreground italic">সূরা আল-আম্বিয়া ২১:৩৩</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      চন্দ্র-সূর্য নিজ নিজ কক্ষপথে সাঁতার কাটার মতো অবিরত চলমান। এখানে কোনো মৌখিক মন্ত্র পাঠ নয়, বরং নিয়মতান্ত্রিক মহাজাগতিক গতিশীলতাই ‘সাবাহা’।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">Form II: يُسَبِّحُ (পবিত্রতা ও মহিমা ঘোষণা)</span>
    <p class="text-right font-arabic text-base" dir="rtl">يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ</p>
    <div class="text-xs text-muted-foreground italic">সূরা আল-জুমু‘আহ ৬২:১</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      আসমান ও জমিনের সবকিছু আল্লাহর পবিত্রতা ও মহিমা প্রকাশ করে। পাখি ও সৃষ্টির প্রত্যেকের রয়েছে নিজস্ব তাসবীহ (<span class="font-arabic">كُلٌّ قَدْ عَلِمَ صَلَاتَهُ وَتَسْبِيحَهُ</span> — ২৪:৪১)।
    </p>
  </div>
</div>

<!-- ==================== MATRIX TABLE ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৬</span>
  পাঁচটি শব্দের তুলনামূলক ভাষাতাত্ত্বিক চিত্র
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আলোচিত ৫টি মৌলিক পরিভাষার রুট, সরফি রূপ ও কুরআনিক অর্থক্ষেত্রের সারসংক্ষেপ:
</p>

<!-- Table 1: Comparative Matrix -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
  <div class="bg-muted/60 px-5 py-3 border-b border-border">
    <h3 class="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span>📊</span> ছক ১: ৫টি পরিভাষার রূপতাত্ত্বিক ও অর্থগত বিশ্লেষণ ছক
    </h3>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse">
      <thead>
        <tr class="border-b border-border bg-muted/30">
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/5">শব্দ</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/6">রুট (Root)</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/6">কুরআনে সংখ্যা</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">প্রচলিত সীমিত ধারণা</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">কুরআনিক বিস্তৃত বাস্তবতা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">زَوْج (জাওজ)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ز و ج</td>
          <td class="p-3 sm:p-4">৮১ বার (৭২ আয়াত)</td>
          <td class="p-3 sm:p-4 text-muted-foreground">শুধুই স্ত্রী বা স্বামী</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">যুগলতা, সঙ্গী, প্রকৃতির জোড়া, সমমনা দল (৩৭:২২, ৩৬:৩৬)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">حُور ও عِين</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">حور / عين</td>
          <td class="p-3 sm:p-4">হূর ৪ বার, ঈন ৪ বার</td>
          <td class="p-3 sm:p-4 text-muted-foreground">কেবল পার্থিব কামিনী রূপ</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">জান্নাতের পবিত্রতম ও অনির্ধারিত পরম সঙ্গী বা নিয়ামত</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">شِرْك (শির্ক)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ش ر ك</td>
          <td class="p-3 sm:p-4">১৬৮ বার</td>
          <td class="p-3 sm:p-4 text-muted-foreground">কেবলমাত্র মূর্তিপূজা</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">সার্বভৌমত্ব, মধ্যস্থতা ও আনুগত্যে অন্যকে আল্লাহর সমকক্ষ করা (৩৯:৩)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">طَهْر (তাতহীর)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ط ه ر</td>
          <td class="p-3 sm:p-4">৩১ বার</td>
          <td class="p-3 sm:p-4 text-muted-foreground">শুধুই গোসল বা ওজু</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">স্থান, নৈতিকতা, অন্তর ও আচরণের সর্বাত্মক পরিশুদ্ধি (৮:১১, ৫৮:১২)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">تَسْبِيح (তাসবীহ)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">س ب ح</td>
          <td class="p-3 sm:p-4">৯২ বার</td>
          <td class="p-3 sm:p-4 text-muted-foreground">কেবল মুখে তসবিহ জপা</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">কক্ষপথে চলমানতা (Form I) এবং সমগ্র সৃষ্টির নিজস্ব মহিমা প্রকাশ (Form II)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== METHODOLOGY ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৭</span>
  কুরআনিক শব্দ বিশ্লেষণের ৭টি অপরিহার্য স্তর
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কোনো শব্দ নিয়ে যথাযথ গবেষণা করতে হলে ৭টি স্তর ধারাবাহিকভাবে অতিক্রম করতে হয়:
</p>

<!-- 7 Steps Numbered Cards Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-1 shadow-xs">
    <div class="text-xs font-bold text-primary flex items-center gap-1.5">
      <span class="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px]">১</span>
      রুট (Root) অনুসন্ধান
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      শব্দটি কোন তিন অক্ষরের মূল ধাতু থেকে এসেছে, তার প্রাথমিক ধাতব অর্থ কী?
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-1 shadow-xs">
    <div class="text-xs font-bold text-primary flex items-center gap-1.5">
      <span class="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px]">২</span>
      সরফ (Morphology)
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      শব্দটি কোন সরফি ফর্মে এসেছে? যেমন: <span class="font-arabic">سَبَحَ</span> (ভাসা) এবং <span class="font-arabic">سَبَّحَ</span> (পবিত্রতা ঘোষণা) এক নয়।
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-1 shadow-xs">
    <div class="text-xs font-bold text-primary flex items-center gap-1.5">
      <span class="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px]">৩</span>
      নাহু (Grammatical Role)
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      বাক্যে শব্দটি কর্তা, কর্ম, বিশেষণ, হাল নাকি অন্য কোনো ব্যাকরণিক উপাদান?
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-1 shadow-xs">
    <div class="text-xs font-bold text-primary flex items-center gap-1.5">
      <span class="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px]">৪</span>
      সহাবস্থান (Collocation)
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      শব্দটির আগে-পরে কোন শব্দ এসেছে? যেমন: <span class="font-arabic">حُورٍ عِينٍ</span> কিংবা <span class="font-arabic">صَلَاتَهُ وَتَسْبِيحَهُ</span>।
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-1 shadow-xs">
    <div class="text-xs font-bold text-primary flex items-center gap-1.5">
      <span class="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px]">৫</span>
      আন্তঃআয়াতিক পুনরাবৃত্তি
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      একই শব্দ বা রুট কুরআনের অন্য কোথায় কোন বৈচিত্র্যে ব্যবহৃত হয়েছে?
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-1 shadow-xs">
    <div class="text-xs font-bold text-primary flex items-center gap-1.5">
      <span class="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px]">৬</span>
      প্রেক্ষাপট (Context / Siyāq)
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      আয়াতটি যুদ্ধের, পারিবারিক সম্পর্কের, নাকি পরকালীন জীবনের বর্ণনা দিচ্ছে?
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-1 shadow-xs sm:col-span-2">
    <div class="text-xs font-bold text-primary flex items-center gap-1.5">
      <span class="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary text-[11px]">৭</span>
      সামগ্রিক সামঞ্জস্য (৪:৮২ ফিল্টার)
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      নির্ধারিত অর্থ কি কুরআনের অন্য কোনো সরাসরি আয়াতের বক্তব্যের সঙ্গে সাংঘর্ষিক হচ্ছে কি না?
    </p>
  </div>
</div>

<!-- ==================== DUAL EXTREMES ==================== -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৮</span>
  উভমুখী চরমপন্থা পরিহার: অন্ধ অনুসরণ বনাম অপ্রমাণিত পুনর্ব্যাখ্যা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনের গবেষণা করতে গিয়ে দুটি বড় বিপদ সর্বদা সক্রিয় থাকে:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <div class="p-5 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-2">
    <h4 class="font-bold text-destructive text-sm sm:text-base flex items-center gap-1.5">
      <span>❌</span> প্রচলিত অন্ধ সংকোচন
    </h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      একটি আরবি শব্দের পাশে একটি প্রচলিত বাংলা শব্দ বসিয়ে দেওয়া (যেমন: জাওজ = কেবল স্ত্রী, শির্ক = কেবল মূর্তি, তাসবীহ = কেবল তসবিহ গণনা)। এতে শব্দের ঐশী গতিশীলতা হারিয়ে যায়।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-2">
    <h4 class="font-bold text-destructive text-sm sm:text-base flex items-center gap-1.5">
      <span>❌</span> মনগড়া বিমূর্তকরণ
    </h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      প্রচলিত ভুল ভাঙতে গিয়ে কোনো দলিল ছাড়াই নতুন একপেশে অর্থ দাঁড় করানো (যেমন: জাওজ = কেবল আত্মিক মিলন, হূর = কেবল মানসিক প্রজ্ঞা, তাসবীহ = কেবল পার্থিব কাজ)। এটিও আরেক ধরনের ভ্রান্তি।
    </p>
  </div>
</div>

<!-- ==================== CLOSING VERSES ==================== -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="text-xs font-bold text-primary uppercase tracking-wider">কুরআনের নিজস্ব আহ্বান</span>
    <span class="text-xs text-muted-foreground font-mono">১২:২ ও ৩৮:২৯</span>
  </div>

  <div class="space-y-3">
    <p class="text-right font-arabic text-xl text-foreground" dir="rtl">
      إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ ۝
    </p>
    <div class="text-xs text-muted-foreground italic">
      “নিশ্চয়ই আমরা এটিকে আরবি কুরআন হিসেবে নাযিল করেছি, যাতে তোমরা অনুধাবন করতে পারো।” [সূরা ইউসুফ ১২:২]
    </div>
  </div>

  <div class="pt-3 border-t border-border/60 space-y-3">
    <p class="text-right font-arabic text-xl text-foreground" dir="rtl">
      كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ ۝
    </p>
    <div class="text-xs text-muted-foreground italic">
      “এক বরকতময় কিতাব, যা আমরা আপনার প্রতি অবতীর্ণ করেছি, যাতে তারা এর আয়াতসমূহ গভীরভাবে অনুধাবন করে।” [সূরা সাদ ৩৮:২৯]
    </div>
  </div>
</div>

<!-- Grand Conclusion Box -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4">
  <div class="text-2xl">💎</div>
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    উপসংহার: রুট থেকে সমগ্রে ফেরার পথ
  </h3>
  <blockquote class="text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “রুট থেকে শব্দ, শব্দ থেকে বাক্য, বাক্য থেকে প্রসঙ্গ, প্রসঙ্গ থেকে কুরআনের অন্যান্য ব্যবহার, আর সবশেষে সমগ্র কুরআনের সঙ্গে সামঞ্জস্য—এটাই কুরআনের ভাষাকে কুরআনের ভেতর থেকে বোঝার এক সতর্ক ও নিরাপদ পথ। অনুবাদ আমাদের নিরন্তর প্রয়াস, কিন্তু স্বয়ং কুরআনই হলো আমাদের একমাত্র চূড়ান্ত মানদণ্ড।”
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
  const migrationPath = path.resolve('supabase/migrations/20261001041000_insert_quranic_words_in_quranic_light_article.sql');
  const sqlContent = `-- Migration: Insert Research Article "কুরআনের শব্দ কুরআনের আলোতেই" by Alam M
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

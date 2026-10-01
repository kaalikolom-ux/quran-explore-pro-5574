// scripts/publish_siyam_hajj_qurban_article.mjs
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

const ARTICLE_ID = "b4c5d6e7-f8a9-4012-b345-6789abcdef01";
const SLUG = "siyam-hajj-qurban-are-quranic-concepts-broader-than-conventional-rituals";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "সিয়াম, হজ ও কুরবান: কুরআনের শব্দগুলো কি প্রচলিত অর্থের চেয়েও বিস্তৃত?";
const TITLE_EN = "Siyam, Hajj, and Qurban: Are Quranic Concepts Broader Than Conventional Rituals?";

const EXCERPT_BN = "সিয়াম, রমাদান, হজ, সাফা-মারওয়া, হাদি ও কুরবান—কুরআনের এই কেন্দ্রীয় পরিভাষাগুলো কি কেবল প্রথাবদ্ধ আচার, নাকি এর চেয়েও বিস্তৃত এক জীবনব্যবস্থা? আরবি শব্দমূল (ك-ت-ب, و-ق-ي, ح-ج-ج, ق-ر-ب) এবং আন্তঃআয়াত সম্পর্কের আলোকে একটি ভারসাম্যপূর্ণ ও বিকল্প পাঠ। আলম এম.-এর বিশ্লেষণ।";
const EXCERPT_EN = "Siyam, Ramadan, Hajj, Safa-Marwah, Hadi, and Qurban: Are these core Quranic terms merely traditional external rituals, or a comprehensive framework of consciousness, dialogue, and divine proximity? A balanced root-word and inter-textual analysis by Alam M.";

const PUBLISHED_AT = "2026-10-01T02:20:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সিয়াম",
  "রমাদান",
  "হজ",
  "কুরবান",
  "তাকওয়া",
  "শব্দমূল",
  "আলম এম."
];

const CONTENT_BN = `<div class="space-y-6 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের কিছু শব্দ এমন আছে, যেগুলো আমরা দীর্ঘদিন ধরে একটি নির্দিষ্ট ধর্মীয় পরিভাষা হিসেবে ব্যবহার করে আসছি। ফলে শব্দটির মূল আরবি অর্থ, কুরআনের ভেতরে তার অন্যান্য ব্যবহার এবং সংশ্লিষ্ট আয়াতগুলোর পারস্পরিক সম্পর্ক অনেক সময় আমাদের দৃষ্টির আড়ালে চলে যায়। সিয়াম, রমাদান, হজ, কুরবান, হাদি, সাফা, মারওয়া কিংবা মানাসিকও তেমন কিছু শব্দ। এগুলোকে শুধু প্রচলিত আচার হিসেবে না দেখে কুরআনের নিজস্ব ভাষা, শব্দমূল এবং আয়াতের পারস্পরিক সম্পর্কের আলোকে পড়লে কিছু ভিন্ন প্রশ্ন সামনে আসে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে যে পাঠটি আলোচনা করা হচ্ছে, তা কোনো প্রচলিত ব্যাখ্যার গতানুগতিক পুনরাবৃত্তি নয়। বরং সংশ্লিষ্ট শব্দগুলোর কুরআনিক ব্যবহার থেকে একটি বিকল্প পাঠের সম্ভাবনা তুলে ধরা হচ্ছে। যেখানে কোনো ব্যাখ্যা নিশ্চিতভাবে প্রমাণিত নয়, সেখানে সেটিকে সম্ভাবনা হিসেবেই নিরপেক্ষভাবে দেখা প্রয়োজন।
</p>

<!-- Section 1: Siyam Analysis -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">১</span>
  সিয়াম: শুধু ‘রোজা’ নাকি একটি বিধিবদ্ধ ব্যবস্থা?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সিয়াম প্রসঙ্গের সূচনা হয়েছে সূরা আল-বাকারা ২:১৮৩-এ:
</p>

<!-- Ayah 2:183 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:১৮৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সিয়ামের বিধান ও উদ্দেশ্য</span>
  </div>

  <div>
    <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
      يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ ۝
    </p>
  </div>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ইয়া আইয়ুহাল্লাযীনা আমানূ, কুতিবা আলাইকুমুস-সিয়ামু কামা কুতিবা আলাল্লাযীনা মিন কাবলিকুম, লা‘আল্লাকুম তাত্তাকূন।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>শাব্দিক পাঠ:</strong> “হে যারা ঈমান এনেছ, তোমাদের ওপর সিয়াম লিখিত/বিধিবদ্ধ করা হয়েছে, যেমন তোমাদের পূর্ববর্তীদের ওপর লিখিত/বিধিবদ্ধ করা হয়েছিল, যাতে তোমরা তাত্তাকূন হতে পারো।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে সবচেয়ে গুরুত্বপূর্ণ পরিভাষা হলো <span class="font-arabic font-bold text-primary">كُتِبَ</span> (কুতিবা)। এর মূল ধাতু <strong>কাফ-তা-বা (<span class="font-arabic">ك - ت - ب</span>)</strong>। এর মৌলিক ক্ষেত্রের মধ্যে রয়েছে লেখা, লিপিবদ্ধ করা, নির্ধারণ করা এবং বিধিবদ্ধ করা।
</p>

<!-- Cross References for Kutiba -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span>⚖️</span> কিসাসের ক্ষেত্রে (সূরা আল-বাকারা ২:১৭৮)
    </div>
    <p class="text-right font-arabic text-base text-foreground" dir="rtl">كُتِبَ عَلَيْكُمُ الْقِصَاصُ</p>
    <div class="text-xs text-muted-foreground italic">কুতিবা আলাইকুমুল-কিসাস</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">অর্থাৎ কিসাস তোমাদের ওপর বিধিবদ্ধ করা হয়েছে।</p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span>🛡️</span> যুদ্ধের ক্ষেত্রে (সূরা আল-বাকারা ২:২১৬)
    </div>
    <p class="text-right font-arabic text-base text-foreground" dir="rtl">كُتِبَ عَلَيْكُمُ الْقِتَالُ</p>
    <div class="text-xs text-muted-foreground italic">কুতিবা আলাইকুমুল-কিতাল</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">অর্থাৎ কিতাল তোমাদের ওপর বিধিবদ্ধ করা হয়েছে।</p>
  </div>
</div>

<div class="p-5 rounded-2xl bg-secondary/50 border border-border text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed space-y-2">
  <p>
    সুতরাং ২:১৮৩-এ <span class="font-arabic font-bold">كُتِبَ</span> (কুতিবা) ব্যবহারের বিষয়টি অত্যন্ত তাৎপর্যপূর্ণ। এখানে কুরআন ‘ফরজ’ শব্দটি ব্যবহার করেনি। তাই সিয়ামকে শুধু ‘অবশ্যই পালন করতে হবে’—এই একটিমাত্র ধারণার মধ্যে সীমাবদ্ধ না রেখে একটি বিধিবদ্ধ ব্যবস্থা বা নির্ধারিত প্রক্রিয়া হিসেবেও দেখা যায় কি না, তা পরীক্ষা করা যেতে পারে।
  </p>
  <p>
    তবে এটাও মনে রাখতে হবে, কুরআনিক ভাষায় ‘কুতিবা’ এবং ‘ফরজ’ সম্পূর্ণ বিপরীত দুটি ধারণা—এমন দাবি সরাসরি আয়াত থেকে প্রমাণিত নয়। বরং কুতিবা শব্দটি কোনো বিষয়কে লিখিত, নির্ধারিত বা সুনির্দিষ্ট নীতিমালায় বিধিবদ্ধ করার পূর্ণাঙ্গ রূপ প্রকাশ করে।
  </p>
</div>

<!-- Section 2: Taqwa Goal -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">২</span>
  সিয়ামের চূড়ান্ত লক্ষ্য: তাত্তাকূন ও আত্মরক্ষা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আয়াতটির সমাপ্তিতে সিয়ামের মূল লক্ষ্য ঘোষিত হয়েছে: <span class="font-arabic font-bold text-primary">لَعَلَّكُمْ تَتَّقُونَ</span> (লা‘আল্লাকুম তাত্তাকূন)।
</p>

<div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-3 my-6 shadow-xs">
  <div class="space-y-1">
    <h4 class="font-bold text-foreground text-sm sm:text-base">
      শব্দমূল (Root Word): ওয়াও-ক্বাফ-ইয়া (<span class="font-arabic font-bold text-primary">و - ق - ي</span>)
    </h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এর সঙ্গে নিজেকে রক্ষা করা, সতর্ক থাকা, সুরক্ষা বর্ম গ্রহণ করা এবং বিপদ থেকে আত্মরক্ষার অর্থের সরাসরি সম্পর্ক রয়েছে।
    </p>
  </div>
  <div class="border-t border-border/70 pt-3 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    তাই তাকওয়া (<span class="font-arabic font-bold">تقوى</span>)-কে কেবল ‘আল্লাহভীতি’ হিসেবে অনুবাদ করলে শব্দটির বিস্তৃত অর্থক্ষেত্র সংকুচিত হয়ে পড়ে। সতর্কতা, আত্মরক্ষা, গভীর আত্মসচেতনতা এবং কাজের পরিণতি সম্পর্কে সদা সজাগ থাকার ধারণাও এর অন্তর্ভুক্ত। এই দৃষ্টিতে সিয়ামের অন্যতম মৌলিক উদ্দেশ্য হলো মানুষের মধ্যে এমন এক অভ্যন্তরীণ প্রতিরোধ ও সতর্কতা সৃষ্টি করা, যাতে সে নিজের কাজ, জ্ঞান, দায়িত্ব এবং আল্লাহর মহাজাগতিক বিধানের ব্যাপারে সদা সচেতন থাকে।
  </div>
</div>

<!-- Section 3: Knowledge Connection -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৩</span>
  সিয়াম ও ‘জ্ঞান অর্জন’-এর রূপক সম্পর্ক
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আল-বাকারা ২:১৮৭ আয়াতে একটি অত্যন্ত অর্থপূর্ণ বাক্য এসেছে:
</p>

<div class="my-6 rounded-2xl border border-primary/20 bg-card p-5 sm:p-6 space-y-3 shadow-xs">
  <p class="text-right font-arabic text-xl sm:text-2xl text-primary" dir="rtl">
    وَابْتَغُوا مَا كَتَبَ اللَّهُ لَكُمْ
  </p>
  <div class="text-xs text-muted-foreground italic">উচ্চারণ: ওয়াবতাগূ মা কাতাবাল্লাহু লাকুম।</div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    এখানে <span class="font-arabic font-bold">ابْتَغُوا</span> (ইবতাগূ) এসেছে <span class="font-arabic font-bold">ب - غ - ي</span> (বা-গা-ইয়া) ধাতু থেকে, যার মধ্যে গভীর অনুসন্ধান করা, আন্তরিকভাবে কামনা করা এবং অর্জনের প্রচেষ্টা চালানোর অর্থ রয়েছে। অর্থাৎ সিয়ামের বিধানের মধ্যেই আল্লাহ যা বিধিবদ্ধ করেছেন, তা অনুসন্ধানের একটি সুস্পষ্ট ভাষাগত নির্দেশনা নিহিত।
  </p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এর ঠিক পরেই এসেছে: <span class="font-arabic font-bold text-primary">وَكُلُوا وَاشْرَبُوا</span> (ওয়া কুলূ ওয়াশরাবূ — খাও এবং পান করো)। প্রচলিত পাঠে এর অর্থ খাদ্য ও পানীয় গ্রহণ, যা আরবি ভাষায় স্বাভাবিক ও প্রাথমিক। তবে কুরআনে ‘খাওয়া’ শব্দটি সব জায়গায় কেবল আক্ষরিক অন্নগ্রহণ বোঝায় না।
</p>

<!-- Contrast Box: Literal vs Metaphorical Eating -->
<div class="p-5 sm:p-6 rounded-2xl bg-muted/30 border border-border space-y-3 my-6">
  <h4 class="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
    <span>💡</span> কুরআনে ‘খাওয়া’ শব্দের রূপক ও প্রায়োগিক ব্যবহার (২:১৮৮)
  </h4>
  <p class="text-right font-arabic text-lg text-foreground" dir="rtl">
    وَلَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ
  </p>
  <div class="text-xs text-muted-foreground italic">ওয়া লা তা’কুলূ আমওয়ালাকুম বাইনাকুম বিল-বাতিল।</div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    এখানে মানুষের সম্পদকে আক্ষরিক অর্থে চিবিয়ে খাওয়া সম্ভব নয়। <span class="font-arabic font-bold">تأكلوا</span> (তাকুলূ) এখানে অন্যের সম্পদ অন্যায়ভাবে ভোগ, আত্মসাৎ বা অপব্যবহারের অর্থ প্রকাশ করছে। সুতরাং কুরআনে ‘খাওয়া’ কোনো কিছু আত্মস্থ করা, জ্ঞান আহরণ বা নিজের মধ্যে নেওয়ার রূপক অর্থেও ব্যবহৃত হতে পারে।
  </p>
  <p class="text-xs text-muted-foreground italic">
    * এই দৃষ্টিকোণ থেকে ২:১৮৭-এর ‘কুলূ ওয়াশরাবূ’-কে জ্ঞান ও উপলব্ধির রূপক হিসেবে পড়ার সম্ভাবনা উত্থাপিত হলেও, এটিকেই একমাত্র নিশ্চিত অর্থ দাবি করার মতো সরাসরি দলিল নেই।
  </p>
</div>

<!-- Section 4: Clear Boundary & Maryam's Siyam -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৪</span>
  স্পষ্টতার সীমা এবং মারইয়ামের সিয়াম: নীরবতাও সিয়ামের অংশ
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আল-বাকারা ২:১৮৭-এ বলা হয়েছে:
</p>

<blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-xs sm:text-sm font-serif text-foreground/90 space-y-2">
  <p class="text-right font-arabic text-lg" dir="rtl">
    حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ
  </p>
  <div><strong>উচ্চারণ:</strong> হাত্তা ইয়াতাবাইয়ানা লাকুমুল-খাইতুল-আব্যাদু মিনাল-খাইতিল-আসওয়াদি মিনাল-ফাজর, সুম্মা আতিম্মুস-সিয়ামা ইলাল-লাইল।</div>
  <div><strong>ভাবার্থ:</strong> যতক্ষণ না ভোরের শুভ্র সুতো কালচে সুতো থেকে স্পষ্ট হয়ে তোমাদের সামনে প্রকাশিত হয়; অতঃপর রাত পর্যন্ত সিয়াম পূর্ণ করো।</div>
</blockquote>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে মূল শব্দ <span class="font-arabic font-bold text-primary">يَتَبَيَّنَ</span> (ইয়াতাবাইয়ানা), যা <span class="font-arabic font-bold">ب - ي - ن</span> (বা-ইয়া-নুন) ধাতু থেকে উদ্ভূত। এর অর্থ কোনো সত্য স্পষ্ট হওয়া, পৃথক হয়ে প্রকাশ পাওয়া এবং পরিষ্কারভাবে অনুধাবন করা।
</p>

<!-- Maryam Verse 19:26 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/20 bg-card p-6 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📜 মারইয়ামের সাওম: সূরা মারইয়াম (১৯:২৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কথোপকথন থেকে বিরত থাকার সাওম</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَكُلِي وَاشْرَبِي وَقَرِّي عَيْنًا ۖ فَإِمَّا تَرَيِنَّ مِنَ الْبَشَرِ أَحَدًا فَقُولِي إِنِّي نَذَرْتُ لِلرَّحْمَٰنِ صَوْمًا فَلَنْ أُكَلِّمَ الْيَوْمَ إِنسِيًّا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ফাকুলী ওয়াশরাবী ওয়া কাররী আইনা। ফাইম্মা তারাইন্না মিনাল-বাশারি আহাদান ফাকূলী ইন্নী নাযারতু লির-রহমানি সাওমান ফালান উকাল্লিমাল-ইয়াওমা ইনসিয়্যা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “অতএব তুমি আহার করো, পান করো এবং চোখ জুড়াও। আর যদি কোনো মানুষকে দেখতে পাও, তবে বলবে: ‘আমি পরম করুণাময়ের জন্য সাওম (রোজা/বিরত থাকার) মানত করেছি, সুতরাং আজ আমি কোনো মানুষের সঙ্গে কথা বলব না’।” [১৯:২৬]
  </blockquote>

  <div class="p-4 rounded-xl bg-secondary/60 text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    এখানে <span class="font-arabic font-bold text-primary">صَوْمًا</span> (সাওমান)-এর পরেই সরাসরি বলা হয়েছে: <em>“ফালান উকাল্লিমাল ইয়াওমা ইনসিয়্যা”</em> (আমি কোনো মানুষের সঙ্গে কথা বলব না)। এটি একটি অকাট্য কুরআনিক প্রমাণ যে, ‘সাওম/সিয়াম’ শব্দকে কেবল অন্ন-জল ত্যাগের মাঝে সীমাবদ্ধ করা যায় না। কথা বলা বা অপ্রয়োজনীয় বাক্যব্যয় থেকে বিরত থাকাও সাওমের বাস্তব রূপ হতে পারে। ফলে সিয়ামের মূলে রয়েছে <strong>আত্মসংযম, ক্ষতিকর আচরণ থেকে বিরত থাকা এবং নিজেকে নিয়ন্ত্রণ করার এক বিস্তৃত ব্যবস্থা</strong>।
  </div>
</div>

<!-- Section 5: Ramadan & Nearness -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৫</span>
  রমাদান ও ‘আমি নিকটবর্তী’: আত্মিক সাধনার কেন্দ্র
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আল-বাকারা ২:১৮৫-এ এসেছে: <span class="font-arabic font-bold text-primary">شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ</span> (শাহরু রামাদানাল্লাযী উনযিলা ফীহিল-কুরআন)। অর্থাৎ রমাদান সেই সময় বা মাস, যাতে কুরআন নাযিল করা হয়েছে। কুরআনকে এখানে পরিচয় করিয়ে দেওয়া হয়েছে মানুষের জন্য হেদায়াত (<span class="font-arabic">هُدًى لِّلنَّاسِ</span>), হেদায়াতের সুস্পষ্ট প্রমাণ এবং সত্য-মিথ্যা পৃথককারী মানদণ্ড বা <strong>ফুরকান</strong> (<span class="font-arabic">الْفُرْقَانِ</span>) হিসেবে।
</p>

<!-- Ayah 2:186 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      🤲 সিয়ামের কেন্দ্রবিন্দু: সূরা আল-বাকারা (২:১৮৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পরম নৈকট্য ও সঠিক দিকনির্দেশ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ওয়া ইযা সা’আলাকা ‘ইবাদী ‘আন্নী ফাইন্নী কারীব। উজীউ দা‘ওয়াতাদ-দা‘ই ইযা দা‘আনি, ফালইয়াস্তাজীবূ লী ওয়ালইউ’মিনূ বী লা‘আল্লাহুম ইয়ারশুদূন।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “আর যখন আমার বান্দারা তোমার কাছে আমার সম্পর্কে জিজ্ঞাসা করে, তখন নিশ্চয়ই আমি অতি নিকটবর্তী। প্রার্থনাকারী যখন আমাকে ডাকে, আমি তার ডাকে সাড়া দিই; সুতরাং তারাও যেন আমার আহ্বানে সাড়া দেয় এবং আমার প্রতি বিশ্বাস স্থাপন করে, যাতে তারা সঠিক পথ পায়।” [২:১৮৬]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সিয়ামের বিধানসংক্রান্ত আয়াতের ঠিক মাঝখানে এই আয়াতের অবস্থান গভীর তাৎপর্যপূর্ণ। সিয়াম যদি কেবলই শারীরিক উপবাস হতো, তবে এর মাঝে আল্লাহর সান্নিধ্য ও সঠিক দিকনির্দেশের ঘোষণা এমনভাবে আসত না। সিয়াম মূলত মানুষকে আত্মসংযম ও সত্য উপলব্ধির মাধ্যমে স্রষ্টার নৈকট্য (<span class="font-arabic font-bold text-primary">فَإِنِّي قَرِيبٌ</span>) অর্জনের উপযোগী করে তোলে।
</p>

<!-- Section 6: Hajj, Safa, Marwah & Hadi -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৬</span>
  হজ, সাফা-মারওয়া ও হাদি: যুক্তিতর্ক বনাম শারীরিক যাত্রা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  ‘হজ’ (<span class="font-arabic font-bold text-primary">حجّ</span>) শব্দের মূল ধাতু <strong>হা-জীম-জীম (<span class="font-arabic">ح - ج - ج</span>)</strong>। কুরআনে এই ধাতুর বিভিন্ন রূপ প্রধানত যুক্তি উপস্থাপন, প্রমাণ পেশ করা এবং বিতর্কের অর্থে ব্যবহৃত হয়েছে:
</p>

<!-- Hajj Root Verses -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">সূরা আল-বাকারা ২:২৫৮</span>
    <p class="text-right font-arabic text-base" dir="rtl">أَلَمْ تَرَ إِلَى الَّذِي حَاجَّ إِبْرَاهِيمَ فِي رَبِّهِ</p>
    <div class="text-xs text-muted-foreground italic">আলাম তারা ইলাল্লাযী হাজ্জা ইবরাহীমা ফী রাব্বিহি</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      এখানে <span class="font-arabic font-bold">حَاجَّ</span> (হাজ্জা) শব্দের অর্থ কোনো তীর্থযাত্রা নয়, বরং ইবরাহিমের সাথে পরম রবের বিষয়ে প্রমাণ ও যুক্তি উপস্থাপন করা।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">সূরা আল-বাকারা ২:৭৬</span>
    <p class="text-right font-arabic text-base" dir="rtl">لِيُحَاجُّوكُم بِهِ عِندَ رَبِّكُمْ</p>
    <div class="text-xs text-muted-foreground italic">লিইউহাজ্জূকুম বিহী ‘ইন্দা রব্বিকুম</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      এখানে <span class="font-arabic font-bold">يُحَاجُّوكُم</span> (ইউহাজ্জূকুম) শব্দের অর্থ তোমাদের বিরুদ্ধে যুক্তি বা প্রমাণ দাঁড় করানো।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ফলে ‘হজ’ শব্দের গভীর স্তরে রয়েছে প্রমাণভিত্তিক আলোচনা, সত্য সিদ্ধান্তে পৌঁছানোর উন্মুক্ত সমাবেশ ও সংলাপ। তবে এখান থেকে ‘হজ মানে শুধুই সেমিনার, কোনো শারীরিক সফর নয়’—এমন চরম সিদ্ধান্তে পৌঁছা যাবে না। কারণ কুরআনে হজের সঙ্গে নির্দিষ্ট ভৌগোলিক সীমানা, মাস এবং আচারের সুস্পষ্ট মেলবন্ধনও রয়েছে।
</p>

<!-- Safa-Marwah & Hadi Subsections -->
<div class="space-y-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <h4 class="font-bold text-foreground text-sm sm:text-base flex items-center gap-2">
      <span>🏔️</span> সাফা ও মারওয়া (সূরা আল-বাকারা ২:১৫৮):
    </h4>
    <p class="text-right font-arabic text-base" dir="rtl">إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ</p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      কুরআন সাফা ও মারওয়াকে আল্লাহর নিদর্শনাবলীর (<span class="font-arabic font-bold">شَعَائِرِ اللَّهِ</span>) অন্তর্ভুক্ত করেছে। শব্দমূলের বিশ্লেষণে কেউ কেউ সাফাকে ‘পবিত্রতা’ এবং মারওয়াকে ‘স্মরণীয় নীতি’ হিসেবে পাঠ করলেও, আয়াতটি স্বয়ং এদের ঐতিহাসিক ও ভৌগোলিক বাস্তবতা অস্বীকার করে না।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <h4 class="font-bold text-foreground text-sm sm:text-base flex items-center gap-2">
      <span>🧭</span> আল-হাদি (সূরা আল-বাকারা ২:১৯৬):
    </h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <span class="font-arabic font-bold text-primary">الْهَدْيِ</span> (আল-হাদই) শব্দের মূল ধাতু <strong>হা-দাল-ইয়া (<span class="font-arabic">ه - د - ي</span>)</strong>, যার অর্থ সঠিক পথ দেখানো বা নির্দেশনা। অনেকে হাদিকে কেবল আল্লাহর ‘পথনির্দেশ’ অর্থে অনুবাদ করতে চান; কিন্তু সূরা আল-হজের ২২:৩৬-এ ‘বুদন’ (উটের মতো পশু)-এর উপস্থিতি প্রমাণ করে যে এর একটি বাস্তব উপাদানও রয়েছে।
    </p>
  </div>
</div>

<!-- Section 7: Qurban & Blood-Meat Reality -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৭</span>
  কুরবান: আল্লাহর নৈকট্য লাভ বনাম পশুর রক্ত ও মাংস
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <span class="font-arabic font-bold text-primary">قُرْبَان</span> (কুরবান) শব্দটি এসেছে <strong>ক্বাফ-রা-বা (<span class="font-arabic">ق - ر - ب</span>)</strong> ধাতু থেকে। এর মূল ভাবার্থ হলো <strong>নৈকট্য, নিকটবর্তী হওয়া বা সান্নিধ্য লাভ করা</strong>।
</p>

<!-- Central Ayah Card 22:37 -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ কেন্দ্রীয় ফিল্টার: সূরা আল-হজ (২২:৩৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">রক্ত-মাংস বনাম তাকওয়া</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ ۚ كَذَٰلِكَ سَخَّرَهَا لَكُمْ لِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ ۗ وَبَشِّرِ الْمُحْسِنِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> লান ইয়ানালাল্লাহা লুহূমুহা ওয়া লা দিমাউহা, ওয়া লাকিন ইয়ানালুহুত-তাকওয়া মিনকুম...
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    <strong>ভাবানুবাদ:</strong> “আল্লাহর কাছে পৌঁছায় না এদের গোশত এবং এদের রক্ত; বরং তাঁর কাছে পৌঁছায় তোমাদের অন্তরের তাকওয়া (আত্মসচেতন সংযম)।” [২২:৩৭]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই বক্তব্য চূড়ান্তভাবে স্পষ্ট। কুরবানির মূল্যায়ন কোনো পশুর রক্ত বা মাংসে নয়। এরপর ২২:৩৬-এ বণ্টন ও সামাজিক দায়বদ্ধতার নির্দেশ দেওয়া হয়েছে: <span class="font-arabic font-bold text-primary">فَكُلُوا مِنْهَا وَأَطْعِمُوا الْقَانِعَ وَالْمُعْتَرَّ</span> (“সেখান থেকে নিজেরাও খাও এবং অভাবী ও প্রার্থনাকারীকে আহার করাও”)। সুতরাং ব্যক্তিগত ভোগের পাশাপাশি সামাজিক সমবণ্টন এবং তাকওয়াই হলো কুরবানের আসল প্রাণ।
</p>

<!-- Ibrahim's Sacrifice Card -->
<div class="my-6 rounded-2xl border border-primary/20 bg-card p-5 sm:p-6 space-y-3 shadow-xs">
  <div class="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
    <span>🕊️</span> ইবরাহিমের ‘মহাত্যাগ’ ও স্বপ্নদর্শন (সূরা আস-সাফফাত ৩৭:১০২-১০৭)
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    সূরা আস-সাফফাতে ইবরাহিম (আ.) তাঁর পুত্রকে বলেন: <span class="font-arabic font-bold">إِنِّي أَرَىٰ فِي الْمَنَامِ أَنِّي أَذْبَحُكَ</span> (<em>“আমি স্বপ্নে দেখছি যে আমি তোমাকে যবেহ করছি”</em> — ৩৭:১০২)। পরবর্তীতে ৩৭:১০৫-এ বলা হয়: <span class="font-arabic font-bold">قَدْ صَدَّقْتَ الرُّؤْيَا</span> (<em>“তুমি তোমার স্বপ্নকে সত্যে পরিণত করেছ”</em>) এবং ৩৭:১০৭-এ ঘোষিত হয়: <span class="font-arabic font-bold">وَفَدَيْنَاهُ بِذِبْحٍ عَظِيمٍ</span> (<em>“এবং আমি তাকে মুক্ত করলাম এক মহান কুরবানির বিনিময়ে”</em>)।
  </p>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    অনেকে একে কেবল রূপক বা এক পরম আত্মোৎসর্গ (বিশাল ত্যাগ) হিসেবে দেখেন। তবে আয়াতে স্বয়ং ‘আযবাহুকা’ ও ‘যিবহ’ শব্দ থাকায় ঐতিহাসিক বাস্তব কুরবানির প্রসঙ্গকে সম্পূর্ণ নাকচ না করে একে নিষ্ঠাবান আনুগত্যের সর্বোত্তম পরাকাষ্ঠা হিসেবে পাঠ করাই অধিক ভারসাম্যপূর্ণ।
  </p>
</div>

<!-- Section 8: Comparison Matrix Table -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৮</span>
  শব্দমূল ও ধারণাগত তুলনামূলক মেট্রিক্স
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আলোচিত পরিভাষাগুলোর শব্দমূল, প্রচলিত আচারগত অর্থ এবং কুরআনের সামগ্রিক ব্যবহারের তুলনামূলক চিত্র:
</p>

<!-- Table 1: Matrix -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
  <div class="bg-muted/60 px-5 py-3 border-b border-border">
    <h3 class="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span>📊</span> ছক: কুরআনিক পরিভাষা, শব্দমূল ও বিস্তৃত অর্থক্ষেত্র
    </h3>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse">
      <thead>
        <tr class="border-b border-border bg-muted/30">
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/5">পরিভাষা (আরবি)</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/5">শব্দমূল (Root)</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">প্রচলিত সীমিত অর্থ</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/3">কুরআনের বিস্তৃত ও আত্মিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">সিয়াম (<span class="font-arabic">صِيَام</span>)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ص - و - م</td>
          <td class="p-3 sm:p-4 text-muted-foreground">কেবল ক্ষুধা ও তৃষ্ণায় থাকা</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">বিধিবদ্ধ আত্মসংযম, নীরবতা (১৯:২৬), অপব্যবহার রোধ ও তাকওয়া অর্জন</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">রমাদান (<span class="font-arabic">رَمَضَان</span>)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ر - م - ض</td>
          <td class="p-3 sm:p-4 text-muted-foreground">একটি সাধারণ বর্ষপঞ্জির মাস</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">কুরআন অনুধাবন, সত্য-মিথ্যা পৃথককরণ (ফুরকান) এবং তীব্র আত্মিক জাগরণ</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">হজ (<span class="font-arabic">حَجّ</span>)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ح - ج - ج</td>
          <td class="p-3 sm:p-4 text-muted-foreground">শুধুই আনুষ্ঠানিক তীর্থযাত্রা</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">যুক্তি-প্রমাণভিত্তিক সমাবেশ (২:২৫৮), সংলাপ ও উম্মাহর বৈশ্বিক সম্মিলন</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">কুরবান (<span class="font-arabic">قُرْبَان</span>)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">ق - ر - ب</td>
          <td class="p-3 sm:p-4 text-muted-foreground">কেবলমাত্র পশু জবাই</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">আল্লাহর সান্নিধ্য/নৈকট্য লাভ, অন্তরের তাকওয়া ও সম্পদের সামাজিক সমবণ্টন</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">তাকওয়া (<span class="font-arabic">تَقْوَى</span>)</td>
          <td class="p-3 sm:p-4 font-arabic font-bold">و - ق - ي</td>
          <td class="p-3 sm:p-4 text-muted-foreground">ভীতি বা ভয় পাওয়া</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">সচেতন আত্মরক্ষা, প্রজ্ঞাপূর্ণ সতর্কতা ও মহাজাগতিক নিয়মের অনুবর্তন</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 9: Integrated Reading & Surah 4:82 Benchmark -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৯</span>
  সমন্বিত পাঠ ও ৪:৮২ আয়াতের কষ্টিপাথর
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এই শব্দগুলোকে যখন একটি পূর্ণাঙ্গ কাঠামোর মধ্যে সাজানো হয়, তখন দৃশ্যমান হয় যে এগুলো কোনো বিচ্ছিন্ন আচার নয়; বরং জ্ঞান, আত্মসংযম, সামাজিক দায়িত্ব ও আল্লাহর নৈকট্যের এক অবিচ্ছেদ্য জীবনবিধান।
</p>

<!-- Benchmark 4:82 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ অবৈপরীত্যের চিরন্তন মানদণ্ড: সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাদাব্বুর ও অভ্যন্তরীণ সামঞ্জস্য</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> আফালা ইয়াতাদাব্বারূনাল-কুরআন। ওয়া লাও কানা মিন ‘ইনদি গাইরিল্লাহি লাওয়াজাদূ ফীহি ইখতিলাফান কাছীরা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তাভাবনা করে না? এটা যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে এতে তারা অবশ্যই অনেক বৈপরীত্য (অসঙ্গতি) পেত।” [৪:৮২]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  তাই সিয়ামকে শুধু ‘রোজা’, হজকে শুধু ‘তীর্থভ্রমণ’ কিংবা কুরবানকে শুধু ‘পশু জবাই’ বলে চিহ্নিত করা যেমন অপূর্ণাঙ্গ, তেমনি শব্দমূলের একটি অর্থ গ্রহণ করে কুরআনে বর্ণিত অন্যান্য বাস্তব বিধানকে সম্পূর্ণ অস্বীকার করাও সমীচীন নয়।
</p>

<!-- Grand Conclusion Box -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4">
  <div class="text-2xl">🌟</div>
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    উপসংহার: আচারের খোলস ভেঙে আত্মিক জাগরণ
  </h3>
  <blockquote class="text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “প্রয়োজন হলো প্রতিটি শব্দকে তার মূল ধাতু, রূপতত্ত্ব, বাক্যগত ব্যবহার, আয়াতের প্রেক্ষাপট এবং কুরআনের সামগ্রিক ব্যবহারের সঙ্গে মিলিয়ে দেখা। তখনই স্পষ্ট হয় যে, কুরআনের এই শব্দগুলো কোনো যান্ত্রিক আনুষ্ঠানিকতা নয়; বরং এর অভ্যন্তরে মানুষের আত্মসংযম, বুদ্ধিবৃত্তিক বিকাশ, সামাজিক ন্যায়বিচার এবং মহান প্রতিপালকের অসীম নৈকট্য লাভের এক পূর্ণাঙ্গ মহাজাগতিক রূপরেখা সন্নিবেশিত রয়েছে।”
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
      "is_restricted": false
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

  // Helper to replace or append to array in file
  function replaceOrAppendArticle(filePath, slug, articleObj, arrayHeader) {
    let fileContent = fs.readFileSync(filePath, 'utf8');
    const formattedObj = JSON.stringify(articleObj, null, 2);

    if (fileContent.includes(`"slug": "${slug}"`)) {
      console.log(`Article ${slug} already exists in ${path.basename(filePath)}, replacing...`);
      // Find the object bounds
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

    // Append to array before ending `];`
    const lastBracketIdx = fileContent.lastIndexOf('];');
    if (lastBracketIdx !== -1) {
      // Find the last non-whitespace character before `];`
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
  const migrationPath = path.resolve('supabase/migrations/20261001022000_insert_siyam_hajj_qurban_article.sql');
  const sqlContent = `-- Migration: Insert Research Article "সিয়াম, হজ ও কুরবান: কুরআনের শব্দগুলো কি প্রচলিত অর্থের চেয়েও বিস্তৃত?" by Alam M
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

  console.log("🎉 All done successfully!");
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});

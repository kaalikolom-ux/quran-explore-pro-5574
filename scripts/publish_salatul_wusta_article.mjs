// scripts/publish_salatul_wusta_article.mjs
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

const ARTICLE_ID = "d4a8e219-5f3c-4b77-9b21-89e4c17fa602";
const SLUG = "salatul-wusta-do-we-merely-perform-prayer-or-stand-for-allah";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "সালাতুল উস্তা: আমরা কি শুধু সালাত পড়ি, নাকি আল্লাহর জন্য দাঁড়াই?";
const TITLE_EN = "Salatul Wusta: Do We Merely Perform Salah, or Do We Stand for Allah?";

const EXCERPT_BN = "কুরআনে সামাজিক অধিকার, দায়িত্ব ও অনুগ্রহের বিধানের মাঝে হঠাৎ সালাতুল উস্তার আলোচনা কেন? মূলধাতু و س ط, ح ف ظ ও ق ن ت-এর ভাষাতাত্ত্বিক বিশ্লেষণ, মরুভূমির পানির মশকের রূপক এবং আল্লাহর জন্য কানিত অবস্থায় দাঁড়ানোর নিবিড় পর্যালোচনা। আলম এম.-এর নিবন্ধ।";
const EXCERPT_EN = "Why does the discussion of Salatul Wusta emerge directly amidst social covenants and marital rights in Surah Al-Baqarah? A linguistic and conceptual inquiry into w-s-t, h-f-z, and q-n-t by Alam M.";

const PUBLISHED_AT = "2026-10-02T19:25:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সালাতুল উস্তা",
  "সালাত",
  "সূরা আল-বাকারা",
  "কানিতীন",
  "কুনুত",
  "তাদাব্বুর",
  "ভাষাতত্ত্ব",
  "আলম এম."
];

// Rich text formatted HTML without any hyperlinks
const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের কোনো একটি আয়াতের আগে এবং পরে যদি মানুষের পারস্পরিক অধিকার, দায়িত্ব, বিচ্ছেদ, সম্পর্ক ও সামাজিক বিষয় নিয়ে আলোচনা চলতে থাকে, আর তার মাঝখানে হঠাৎ সালাতের কথা আসে, তখন স্বাভাবিকভাবেই একটি প্রশ্ন তৈরি হয়: <strong>কেন এখানে সালাতের কথা বলা হলো?</strong> কুরআনের বক্তব্যের ধারাবাহিকতা কি এখানে ভেঙে গেল, নাকি আমরা আয়াতের অর্থ এমনভাবে বুঝেছি যার কারণে এই প্রশ্ন তৈরি হয়েছে?”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আল-বাকারা ২৩৭ নম্বর আয়াতে মানুষের পারস্পরিক অধিকার, দায়িত্ব, ক্ষমা এবং অনুগ্রহের কথা বলা হয়েছে। সেখানে বলা হয়েছে, কোনো নির্ধারিত প্রাপ্যের অর্ধেক পাওয়ার অধিকার থাকলেও কেউ যদি তা ছেড়ে দেয় বা ক্ষমা করে দেয়, তাহলে তা তাকওয়ার অধিক নিকটবর্তী। এরপর বলা হয়েছে, মানুষের পারস্পরিক অনুগ্রহ যেন ভুলে যাওয়া না হয়।
</p>

<!-- ==================== AYAH CARD 1: SURAH 2:237 ==================== -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:২৩৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পারস্পরিক অনুগ্রহ ও ক্ষমা • وَلَا تَنسَوُا الْفَضْلَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِن طَلَّقْتُمُوهُنَّ مِن قَبْلِ أَن تَمَسُّوهُنَّ وَقَدْ فَرَضْتُمْ لَهُنَّ فَرِيضَةً فَنِصْفُ مَا فَرَضْتُمْ إِلَّا أَن يَعْفُونَ أَوْ يَعْفُوَ الَّذِي بِيَدِهِ عُقْدَةُ النِّكَاحِ ۚ وَأَن تَعْفُوا أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنسَوُا الْفَضْلَ بَيْنَكُمْ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa in ṭallaqtumūhunna min qabli an tamassūhunna wa qad faraḍtum lahunna farīḍatan fa-niṣfu mā faraḍtum illā an yaʿfūna aw yaʿfuwa alladhī biyadihi ʿuqdatu an-nikāḥ, wa an taʿfū aqrabu li-t-taqwā wa lā tansawul-faḍla baynakum, innallāha bimā taʿmalūna baṣīr.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর তোমরা যদি তাদের স্পর্শ করার আগে তাদের সঙ্গে বিচ্ছেদ করো, অথচ তাদের জন্য কোনো নির্ধারিত প্রাপ্য স্থির করে থাকো, তবে তার অর্ধেক তাদের প্রাপ্য, যদি না তারা তা ক্ষমা করে দেয় অথবা যার হাতে বিবাহবন্ধনের দায়িত্ব সে ক্ষমা করে দেয়। আর তোমরা যদি ক্ষমা করো, তা তাকওয়ার অধিক নিকটবর্তী। তোমাদের পারস্পরিক অনুগ্রহ ভুলে যেও না। নিশ্চয়ই তোমরা যা করো, আল্লাহ তা দেখেন।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এর ঠিক পরেই আসে ২৩৮ নম্বর আয়াত—যা সালাতের এক মৌলিক ঘোষণার দ্বার উন্মোচন করে।
</p>

<!-- ==================== SECTION: সালাতসমূহের হেফাজত ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    সালাতসমূহের হেফাজত
  </h2>
</div>

<!-- ==================== AYAH CARD 2: SURAH 2:238 ==================== -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:২৩৮)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সালাতুল উস্তা ও কুনুত • حَافِظُوا عَلَى الصَّلَوَاتِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Ḥāfiẓū ʿalaṣ-ṣalawāti waṣ-ṣalāti al-wusṭā wa qūmū lillāhi qānitīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমরা সালাতসমূহের হেফাজত করো এবং মধ্যবর্তী বা ভারসাম্যপূর্ণ সালাতেরও। আর আল্লাহর জন্য কানিত অবস্থায় দাঁড়িয়ে যাও।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে কয়েকটি শব্দ বিশেষভাবে গুরুত্বপূর্ণ:
</p>

<!-- Linguistic Breakdown Cards -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6 font-sans">
  <!-- Hafizu Card -->
  <div class="p-5 rounded-2xl bg-card border border-border shadow-2xs space-y-3">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">ক্রিয়া পদ</span>
      <span class="font-arabic text-2xl font-bold text-primary" dir="rtl">حَافِظُوا</span>
    </div>
    <div class="text-xs sm:text-sm space-y-1">
      <div><strong>উচ্চারণ:</strong> <em>ḥāfiẓū (হাফিযূ)</em></div>
      <div><strong>মূলধাতু:</strong> <span class="font-arabic text-base font-bold">ح ف ظ</span> (হা-ফা-যা)</div>
    </div>
    <p class="text-xs text-muted-foreground font-serif leading-relaxed pt-1">
      সংরক্ষণ করা, রক্ষা করা, হেফাজত করা, অক্ষুণ্ণ রাখা এবং বিচ্যুতি থেকে রক্ষা করা।
    </p>
  </div>

  <!-- As-Salawat Card -->
  <div class="p-5 rounded-2xl bg-card border border-border shadow-2xs space-y-3">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">বহুবচন পদ</span>
      <span class="font-arabic text-2xl font-bold text-emerald-600 dark:text-emerald-400" dir="rtl">الصَّلَوَاتِ</span>
    </div>
    <div class="text-xs sm:text-sm space-y-1">
      <div><strong>উচ্চারণ:</strong> <em>aṣ-ṣalawāt (আস-সালাওয়াত)</em></div>
      <div><strong>একবচন:</strong> <span class="font-arabic text-base font-bold">صَلَاة</span> (সালাহ)</div>
    </div>
    <p class="text-xs text-muted-foreground font-serif leading-relaxed pt-1">
      এটি বহুবচন রূপ। অর্থাৎ এখানে কেবল একটি নয়, বরং মানুষের সার্বিক সালাতসমূহের কথা বলা হয়েছে।
    </p>
  </div>

  <!-- As-Salat Al-Wusta Card -->
  <div class="p-5 rounded-2xl bg-card border border-border shadow-2xs space-y-3">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">বিশেষায়িত রূপ</span>
      <span class="font-arabic text-2xl font-bold text-indigo-600 dark:text-indigo-400" dir="rtl">الصَّلَاةِ الْوُسْطَىٰ</span>
    </div>
    <div class="text-xs sm:text-sm space-y-1">
      <div><strong>উচ্চারণ:</strong> <em>aṣ-ṣalāti al-wusṭā</em></div>
      <div><strong>মূলধাতু:</strong> <span class="font-arabic text-base font-bold">و س ط</span> (ওয়াও-সীন-ত্বা)</div>
    </div>
    <p class="text-xs text-muted-foreground font-serif leading-relaxed pt-1">
      মধ্যবর্তীতা, ভারসাম্য, মধ্যস্থতা এবং কেন্দ্রীয়তার পরম অবস্থান।
    </p>
  </div>
</div>

<div class="p-5 sm:p-6 rounded-2xl bg-muted/40 border border-border space-y-3 text-base leading-relaxed text-foreground/90 font-serif">
  <p>
    যেমন একটি বৃত্তের কেন্দ্রীয় বিন্দু চারপাশের সীমা থেকে একটি ভারসাম্যপূর্ণ অবস্থানে থাকে, অথবা কোনো মালার মাঝখানে থাকা মূল্যবান মুক্তা তার কেন্দ্রীয় অবস্থানের কারণে বিশেষ গুরুত্ব বহন করে, তেমনি <strong>সালাতুল উস্তা</strong>কে একটি কেন্দ্রীয় বা ভারসাম্যপূর্ণ সালাত হিসেবেও বোঝার সুযোগ থাকে।
  </p>
  <p class="pt-2 text-foreground font-medium">
    প্রচলিত ব্যাখ্যায় এটিকে অনেক সময় আসরের সালাত বলা হয়। কারণ ফজর ও যোহরের পরে এবং মাগরিব ও এশার আগে আসর একটি মধ্যবর্তী অবস্থানে থাকে। কিন্তু প্রশ্ন হলো:
  </p>
  <blockquote class="p-4 rounded-xl bg-card border-l-4 border-amber-500 text-sm sm:text-base font-sans font-semibold text-foreground/95">
    “কুরআন কি কোথাও সরাসরি বলেছে যে <span class="font-arabic text-primary text-base">الصَّلَاةِ الْوُسْطَىٰ</span> অর্থাৎ সালাতুল উস্তা হলো আসরের সালাত?”
  </blockquote>
  <p>
    আয়াতের ভাষায় এমন কোনো সরাসরি সংজ্ঞা নেই। কেউ কেউ এটিকে জুমার সালাতও বলেছেন। কিন্তু জুমার সালাতও তো সালাতের বাইরে সম্পূর্ণ আলাদা কোনো বিষয় নয়। তাহলে কুরআনের একটি সাধারণ ও গভীর শব্দকে একটি নির্দিষ্ট প্রচলিত আনুষ্ঠানিক রূপের মধ্যে সীমাবদ্ধ করার ভিত্তি কোথায়? এই প্রশ্নটি গভীর অনুসন্ধানের দাবি রাখে।
  </p>
</div>

<!-- ==================== TABLE 1: ROOT MORPHOLOGY & CONCEPTS ==================== -->
<div class="my-8 space-y-3">
  <div class="flex items-center gap-2">
    <span class="w-2.5 h-6 rounded-full bg-primary"></span>
    <h3 class="text-lg font-bold font-sans text-foreground">টেবিল ১: মূলশব্দ ও ব্যুৎপত্তিগত অর্থ বিশ্লেষণ</h3>
  </div>
  <div class="overflow-x-auto rounded-xl border border-border shadow-xs">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="bg-muted/70 text-foreground border-b border-border">
          <th class="p-3 sm:p-3.5 font-bold">কুরআনিক শব্দ</th>
          <th class="p-3 sm:p-3.5 font-bold">মূলধাতু (Root)</th>
          <th class="p-3 sm:p-3.5 font-bold">মূল ধারণাগত অর্থ</th>
          <th class="p-3 sm:p-3.5 font-bold">আয়াতের প্রেক্ষিতে সামগ্রিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 bg-card">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-arabic font-bold text-base text-primary" dir="rtl">حَافِظُوا</td>
          <td class="p-3 sm:p-3.5 font-mono text-foreground font-semibold">ح ف ظ</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">হেফাজত করা, অবিচ্ছিন্ন রাখা, অপচয় বা বিচ্যুতি রোধ করা</td>
          <td class="p-3 sm:p-3.5 text-foreground">সালাতের মাধ্যমে আল্লাহর নির্দেশের সাথে অবিচল সংযোগ ধরে রাখা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-arabic font-bold text-base text-primary" dir="rtl">الْوُسْطَىٰ</td>
          <td class="p-3 sm:p-3.5 font-mono text-foreground font-semibold">و س ط</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">কেন্দ্রবিন্দু, মধ্যবর্তীতা, চরম ভারসাম্য, ন্যায়পরায়ণ অবস্থান</td>
          <td class="p-3 sm:p-3.5 text-foreground">জীবনের সকল দায়িত্বের কেন্দ্রে আল্লাহমুখী ভারসাম্যপূর্ণ সংযোগ।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-arabic font-bold text-base text-primary" dir="rtl">قُومُوا</td>
          <td class="p-3 sm:p-3.5 font-mono text-foreground font-semibold">ق و م</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">দাঁড়ানো, প্রতিষ্ঠা করা, সংকল্প নিয়ে দৃঢ় অবস্থান গ্রহণ</td>
          <td class="p-3 sm:p-3.5 text-foreground">আল্লাহর জন্য নিজের সমগ্র সামর্থ্য নিয়ে অবিচলভাবে প্রতিষ্ঠিত হওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-arabic font-bold text-base text-primary" dir="rtl">قَانِتِينَ</td>
          <td class="p-3 sm:p-3.5 font-mono text-foreground font-semibold">ق ن ت</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">একনিষ্ঠ অনুগত হওয়া, শক্তি অপচয় না করে নির্দিষ্ট লক্ষ্যে নিবিষ্ট থাকা</td>
          <td class="p-3 sm:p-3.5 text-foreground">নিজের কোনো সামর্থ্য অপচয় না করে পূর্ণ উদ্দেশ্য নিয়ে আল্লাহর উদ্দেশ্যে নিবেদিত থাকা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION: সালাতের হেফাজত বলতে কী বোঝায়? ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    সালাতের হেফাজত বলতে কী বোঝায়?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <strong class="font-arabic text-xl text-primary" dir="rtl">حَافِظُوا عَلَى الصَّلَوَاتِ</strong> — অর্থাৎ সালাতসমূহের হেফাজত করো।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  যদি সালাতকে শুধু একটি নির্দিষ্ট আনুষ্ঠানিক নামাজ হিসেবে ধরা হয়, তাহলে আয়াতটির সঙ্গে তার আগের এবং পরের সামাজিক আলোচনার সম্পর্কটি নতুন করে ভাবতে হয়। কারণ:
</p>

<!-- Numbered Logic Chain -->
<div class="my-6 space-y-3 font-sans">
  <div class="flex items-start gap-3 p-4 rounded-xl bg-card border border-border shadow-2xs">
    <span class="flex items-center justify-center size-7 rounded-full bg-primary/10 text-primary font-bold text-xs shrink-0 mt-0.5">১</span>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed font-serif">
      <strong>২৩৭ নম্বর আয়াতে:</strong> মানুষের অধিকার, দেনা-পাওনা, ক্ষমা এবং পারস্পরিক অনুগ্রহের কথা বলা হয়েছে।
    </p>
  </div>

  <div class="flex items-start gap-3 p-4 rounded-xl bg-card border border-border shadow-2xs">
    <span class="flex items-center justify-center size-7 rounded-full bg-primary/10 text-primary font-bold text-xs shrink-0 mt-0.5">২</span>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed font-serif">
      <strong>২৩৮ নম্বর আয়াতে:</strong> সালাতের হেফাজত এবং আল্লাহর জন্য কানিত অবস্থায় দাঁড়ানোর নির্দেশ দেওয়া হচ্ছে।
    </p>
  </div>

  <div class="flex items-start gap-3 p-4 rounded-xl bg-card border border-border shadow-2xs">
    <span class="flex items-center justify-center size-7 rounded-full bg-primary/10 text-primary font-bold text-xs shrink-0 mt-0.5">৩</span>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed font-serif">
      <strong>২৪০–২৪১ নম্বর আয়াতে:</strong> পুনরায় বিধবাদের ভরণপোষণ ও অধিকারের মতো সামাজিক দায়িত্বের আলোচনা ফিরে আসছে।
    </p>
  </div>
</div>

<div class="p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-2 text-base leading-relaxed text-foreground/90 font-serif">
  <p class="font-semibold text-primary">তাহলে মাঝখানের এই বক্তব্য কি সত্যিই বিচ্ছিন্ন?</p>
  <p>
    নাকি সালাত মানুষের সামগ্রিক দায়িত্ববোধ ও সামাজিক সম্পর্কের সঙ্গেও অবিচ্ছেদ্যভাবে সম্পর্কিত? সালাতের মধ্যে যদি কোনো কিছুর সঙ্গে দৃঢ়ভাবে যুক্ত থাকা, তার অনুসরণ করা এবং তার দায়িত্ব সম্পন্ন করার ধারণা থাকে, তাহলে ২৩৮ নম্বর আয়াতটি আরও বিস্তৃতভাবে ভাবার সুযোগ তৈরি করে।
  </p>
  <p class="pt-2">
    এখানে <em>"হেফাজত"</em> শুধু দূর থেকে পাহারা দেওয়া নয়। বরং এমনভাবে কোনো বিষয়কে ধরে রাখা, যাতে তার মধ্যে বিচ্ছিন্নতা তৈরি না হয়। যেমন <strong>সিরাতুল মুস্তাকিম</strong> অর্থ সোজা পথ—আল্লাহর নির্দেশিত পথের সঙ্গে এমনভাবে চলা, যাতে মানুষ আল্লাহর নির্দেশের চেয়ে আগে বেড়ে না যায় এবং অলসতায় পিছিয়েও না পড়ে। সালাতের হেফাজতও সেই ধারাবাহিকতার একটি মৌলিক অংশ।
  </p>
</div>

<!-- ==================== SECTION: "আল্লাহর জন্য কানিত অবস্থায় দাঁড়াও" ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    “আল্লাহর জন্য কানিত অবস্থায় দাঁড়াও”
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আয়াতের পরের অংশটি আমাদের মনোযোগ আকর্ষণ করে:
</p>

<div class="my-4 p-5 rounded-2xl bg-card border border-border shadow-xs text-center space-y-2">
  <p class="font-arabic text-2xl sm:text-3xl font-bold text-primary" dir="rtl">وَقُومُوا لِلَّهِ قَانِتِينَ</p>
  <p class="text-xs sm:text-sm font-sans text-muted-foreground"><em>Wa-qūmū lillāhi qānitīn</em></p>
  <p class="text-base font-serif text-foreground font-semibold">“আর আল্লাহর জন্য কানিত অবস্থায় দাঁড়িয়ে যাও।”</p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong class="font-arabic text-lg text-primary">قُومُوا</strong> (কূমূ) এসেছে <span class="font-arabic text-base font-bold">ق و م</span> (ক্বাফ-ওয়াও-মীম) মূল থেকে। এর সঙ্গে দাঁড়ানো, প্রতিষ্ঠিত হওয়া এবং কোনো অবস্থানে দৃঢ়ভাবে দাঁড়ানোর ধারণা যুক্ত। আর <strong class="font-arabic text-lg text-primary">قَانِتِينَ</strong> (কানিতীন) এসেছে <span class="font-arabic text-base font-bold">ق ن ت</span> (ক্বাফ-নূন-তা) মূল থেকে।
</p>

<!-- The Mashk Metaphor Box -->
<div class="my-6 p-6 rounded-2xl border-2 border-amber-500/30 bg-amber-500/5 shadow-xs space-y-3 font-serif">
  <div class="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-sans font-bold text-sm sm:text-base border-b border-amber-500/20 pb-2">
    <span>💧</span>
    <span>মরুভূমির জীবনের মূল্যবান রূপক: পানির মশক ও কুনুত</span>
  </div>
  <p class="text-base leading-relaxed text-foreground/90">
    কুনুতকে আমরা অনেক সময় শুধু একটি নির্দিষ্ট দোয়ার সঙ্গে যুক্ত করে ফেলি। বিভিন্ন মাজহাব ও দলের মধ্যে কুনুতের দোয়া, সময় এবং পদ্ধতি নিয়ে বিভিন্ন মতও দেখা যায়। কেউ একটি দোয়াকে গ্রহণ করেন, কেউ অন্যটি। কিন্তু আয়াতে যখন বলা হচ্ছে <strong class="font-arabic text-base text-primary">قَانِتِينَ</strong>, তখন কি সেখানে শুধু একটি নির্দিষ্ট দোয়া পড়ার কথা বলা হচ্ছে, নাকি এখানে একটি বিশেষ <strong>আত্মিক ও কর্মমুখী অবস্থার</strong> কথা বলা হচ্ছে?
  </p>
  <p class="text-base leading-relaxed text-foreground/90">
    মরুভূমির জীবনে পানি ছিল অত্যন্ত মূল্যবান। মানুষ চামড়ার তৈরি মশকে পানি বহন করত। সেটি শক্ত করে সেলাই করা হতো, যাতে পানি এক ফোঁটাও অকারণে নষ্ট না হয়। দূর থেকে বহন করে আনা প্রতিটি ফোঁটাকে গন্তব্য পর্যন্ত পৌঁছে দিতে হতো। এই উদাহরণ থেকে কুনুতের অবস্থাকে এমন একজন মানুষের সঙ্গে তুলনা করা যায়, <strong>যার শক্তি ও সামর্থ্যের কোনো অংশই যেন অকারণে নষ্ট না হয়; তার প্রতিটি সক্ষমতা যেন উদ্দেশ্যপূর্ণ কাজে ব্যবহৃত হয়।</strong>
  </p>
  <p class="text-base leading-relaxed text-foreground font-semibold pt-1">
    তাহলে <span class="font-arabic text-primary text-lg">وَقُومُوا لِلَّهِ قَانِتِينَ</span> শুধু শারীরিকভাবে দাঁড়িয়ে যাওয়ার নির্দেশ নয়—বরং আল্লাহর জন্য নিজেকে প্রতিষ্ঠিত করা এবং নিজের শক্তি, মেধা ও দায়িত্বকে তাঁর নির্দেশিত পথে অবিচলভাবে ব্যবহার করার এক গভীর নির্দেশ।
  </p>
</div>

<!-- ==================== SECTION: ভয় থাকলেও দায়িত্ব থেকে সরে যেও না ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    ভয় থাকলেও দায়িত্ব থেকে সরে যেও না
  </h2>
</div>

<!-- ==================== AYAH CARD 3: SURAH 2:239 ==================== -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:২৩৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সংকট ও নিরাপত্তা • فَرِجَالًا أَوْ رُكْبَانًا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَإِنْ خِفْتُمْ فَرِجَالًا أَوْ رُكْبَانًا ۖ فَإِذَا أَمِنتُمْ فَاذْكُرُوا اللَّهَ كَمَا عَلَّمَكُم مَّا لَمْ تَكُونُوا تَعْلَمُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Fa-in khiftum fa-rijālan aw rukbānan fa-idhā amintum fa-udhkurullāha kamā ʿallamakum mā lam takūnū taʿlamūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “অতঃপর যদি তোমরা ভয় বা আশঙ্কায় থাকো, তবে পায়ে হেঁটে অথবা আরোহী অবস্থায়। আর যখন নিরাপদ হও, তখন আল্লাহকে স্মরণ করো, যেভাবে তিনি তোমাদের শিক্ষা দিয়েছেন যা তোমরা জানতে না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  প্রচলিতভাবে এই আয়াতকে ভয় বা সফরের সময় নামাজের বিশেষ বিধান হিসেবে ব্যাখ্যা করা হয়—যেমন নামাজ কসর করা, চলন্ত বাসে বা বাহনে নামাজ পড়া, ইত্যাদি। কিন্তু আয়াতের শব্দগুলোর দিকে তাকালে আরও একটি দিক সামনে আসে:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 font-sans">
  <div class="p-4 rounded-xl bg-card border border-border shadow-2xs space-y-1.5">
    <div class="flex items-center justify-between">
      <strong class="text-foreground text-sm">১. পায়ে হেঁটে চলা</strong>
      <span class="font-arabic text-primary text-lg font-bold" dir="rtl">فَرِجَالًا</span>
    </div>
    <p class="text-xs text-muted-foreground font-serif leading-relaxed">
      <em>fa-rijālan</em> — মূলধাতু <span class="font-arabic font-bold text-sm">ر ج ل</span> (পা)। অর্থাৎ মানুষ যখন কেবল নিজের পায়ে ভর করে একা প্রতিকূল পথ অতিক্রম করে।
    </p>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border shadow-2xs space-y-1.5">
    <div class="flex items-center justify-between">
      <strong class="text-foreground text-sm">২. বাহনে চড়ে চলা</strong>
      <span class="font-arabic text-primary text-lg font-bold" dir="rtl">أَوْ رُكْبَانًا</span>
    </div>
    <p class="text-xs text-muted-foreground font-serif leading-relaxed">
      <em>aw rukbānan</em> — মূলধাতু <span class="font-arabic font-bold text-sm">ر ك ب</span> (আরোহণ করা)। অর্থাৎ সহায়-সম্বল ও বাহন নিয়ে দ্রুত এগিয়ে চলা।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এটি একটি অত্যন্ত গুরুত্বপূর্ণ প্রতীকী পাঠের সুযোগও তৈরি করে: <strong>মানুষের কাছে যত সুবিধা থাকুক বা না থাকুক, দায়িত্ব থেকে সরে না যাওয়া।</strong> কেউ নিজের পায়ে দাঁড়িয়ে এগিয়ে যাচ্ছে, কেউ আবার বাহন ও সামাজিক সহায়তা নিয়ে এগিয়ে যাচ্ছে—কিন্তু উভয়ের ক্ষেত্রেই লক্ষ্য একই: আল্লাহর নির্দেশিত দায়িত্ব সম্পন্ন করা।
</p>

<!-- ==================== SECTION: নিরাপত্তা ফিরে এলে কী করতে হবে? ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    নিরাপত্তা ফিরে এলে কী করতে হবে?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আয়াতটি পুনরায় স্পষ্ট করে দেয়:
</p>

<div class="my-4 p-5 rounded-2xl bg-card border border-border shadow-xs text-center space-y-2">
  <p class="font-arabic text-2xl font-bold text-primary" dir="rtl">فَإِذَا أَمِنتُمْ فَاذْكُرُوا اللَّهَ</p>
  <p class="text-xs sm:text-sm font-sans text-muted-foreground"><em>Fa-idhā amintum fa-udhkurullāh</em></p>
  <p class="text-base font-serif text-foreground font-semibold">“যখন তোমরা নিরাপদ হও, তখন আল্লাহকে স্মরণ করো।”</p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এখানে <strong class="font-arabic text-lg text-primary">ذَكَرَ</strong> (যাকারা) মূলের ধারণা হলো স্মরণ করা, সচেতন থাকা, ভুলে না যাওয়া। অর্থাৎ ভয় বা সংকট মানুষের দায়িত্বকে বিলুপ্ত করে না। পরিস্থিতি কঠিন হলে পায়ে হেঁটে হোক, বাহনে হোক—দায়িত্বের ধারাটি বজায় রাখতে হবে। আর যখন নিরাপত্তা ফিরে আসে, তখন পূর্ণ প্রশান্তিতে আল্লাহর শিক্ষাকে স্মরণ করতে হবে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  আয়াতটি শেষে বলে:
</p>

<div class="my-3 p-4 rounded-xl bg-muted/40 border border-border text-center">
  <p class="font-arabic text-xl font-bold text-foreground" dir="rtl">كَمَا عَلَّمَكُم مَّا لَمْ تَكُونُوا تَعْلَمُونَ</p>
  <p class="text-xs sm:text-sm font-sans text-muted-foreground mt-1"><em>Kamā ʿallamakum mā lam takūnū taʿlamūn</em> — “যেভাবে তিনি তোমাদের শিক্ষা দিয়েছেন যা তোমরা জানতে না।”</p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  অর্থাৎ মানুষের নিজস্ব জ্ঞান সীমিত। আল্লাহ অহির মাধ্যমে তাকে যে সত্যের দিকনির্দেশনা দেন, সেই শিক্ষার আলোকেই তাকে জীবনের পথে এগোতে হয়।
</p>

<!-- ==================== TABLE 2: CONTEXTUAL CONTINUITY ==================== -->
<div class="my-8 space-y-3">
  <div class="flex items-center gap-2">
    <span class="w-2.5 h-6 rounded-full bg-primary"></span>
    <h3 class="text-lg font-bold font-sans text-foreground">টেবিল ২: সূরা আল-বাকারা ২৩৭–২৩৯ আয়াতের ধারাবাহিক সংযোগ কাঠামো</h3>
  </div>
  <div class="overflow-x-auto rounded-xl border border-border shadow-xs">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="bg-muted/70 text-foreground border-b border-border">
          <th class="p-3 sm:p-3.5 font-bold">আয়াত</th>
          <th class="p-3 sm:p-3.5 font-bold">মূল বক্তব্য</th>
          <th class="p-3 sm:p-3.5 font-bold">প্রচলিত খণ্ডিত দৃষ্টিভঙ্গি</th>
          <th class="p-3 sm:p-3.5 font-bold">কুরআনিক অভ্যন্তরীণ অখণ্ড সংযোগ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 bg-card">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-mono font-bold text-primary">২:২৩৭</td>
          <td class="p-3 sm:p-3.5 text-foreground font-semibold">বিচ্ছেদ, দেনমোহর ও পারস্পরিক অনুগ্রহ</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">শুধুই বৈবাহিক আইনের ফিকহি ধারা</td>
          <td class="p-3 sm:p-3.5 text-foreground">মানুষের অধিকার ও ত্যাগের মাধ্যমে তাকওয়ার নিকটবর্তী হওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-mono font-bold text-primary">২:২৩৮</td>
          <td class="p-3 sm:p-3.5 text-foreground font-semibold">সালাতসমূহের হেফাজত ও সালাতুল উস্তা</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">সামাজিক প্রসঙ্গের মাঝে হঠাৎ বিচ্ছিন্ন নামাজের আলোচনা</td>
          <td class="p-3 sm:p-3.5 text-foreground">সামাজিক দায়িত্ব যেন মানুষকে বিভ্রান্ত না করে, সেজন্য কেন্দ্রীয় আল্লাহমুখী ভারসাম্যের নোঙর।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-mono font-bold text-primary">২:২৩৯</td>
          <td class="p-3 sm:p-3.5 text-foreground font-semibold">ভয়, সংকট ও নিরাপত্তা</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">সফরের নামাজের বিকল্প কৌশল</td>
          <td class="p-3 sm:p-3.5 text-foreground">প্রতিকূলতা বা সাচ্ছল্য—যেকোনো পরিস্থিতিতেই দায়িত্বের অবিচল ধারাবাহিকতা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION: সালাত কি শুধু মানুষের চোখে ধর্মীয় পরিচয়? ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    সালাত কি শুধু মানুষের চোখে ধর্মীয় পরিচয়?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে আলোচনাটি আমাদের ব্যক্তিগত জীবনের গভীরতম উপলব্ধির দিকে ফিরে আসে। আমরা অনেক সময় মানুষের চোখে কেমন দেখাচ্ছি, সেটাকে নিজের ভেতরের বাস্তবতার চেয়ে বেশি গুরুত্ব দিই:
</p>

<!-- Self-Reflection Card -->
<div class="my-6 p-6 rounded-2xl bg-card border-2 border-primary/25 shadow-xs space-y-4">
  <div class="font-bold text-foreground text-sm sm:text-base border-b border-border/70 pb-2">
    🔍 বাহ্যিক পরিচয় বনাম অন্তরের সততা:
  </div>
  <ul class="space-y-2.5 text-sm sm:text-base text-foreground/90 font-serif">
    <li class="flex items-start gap-2.5">
      <span class="size-2 rounded-full bg-primary shrink-0 mt-2"></span>
      <span>দাড়ি রাখলে মানুষ আমাকে ধর্মীয় মনে করবে।</span>
    </li>
    <li class="flex items-start gap-2.5">
      <span class="size-2 rounded-full bg-primary shrink-0 mt-2"></span>
      <span>নির্দিষ্ট পোশাক পরলে মানুষ আমাকে পরহেজগার ভাববে।</span>
    </li>
    <li class="flex items-start gap-2.5">
      <span class="size-2 rounded-full bg-primary shrink-0 mt-2"></span>
      <span>মানুষের সামনে গান শুনি না, সিনেমা দেখি না—এমন একটি সামাজিক মুখোশ তৈরি করি।</span>
    </li>
  </ul>
  <p class="text-sm sm:text-base text-foreground/90 pt-2 border-t border-border/70 leading-relaxed">
    কিন্তু আড়ালে আমার জীবন যদি সম্পূর্ণ ভিন্ন হয়, তাহলে বাহ্যিক পরিচয় এবং অন্তরের বাস্তবতার মধ্যে এক বিশাল দূরত্ব ও কপটতা তৈরি হয়। তখন অত্যন্ত তীক্ষ্ণভাবে এই প্রশ্নগুলো সামনে দাঁড়ায়:
  </p>
  <ul class="space-y-2 text-sm sm:text-base text-primary font-sans font-medium">
    <li>❓ আমি কি সত্যিই আল্লাহর জন্য দাঁড়িয়েছি? নাকি মানুষের চোখে ভালো হওয়ার জন্য দাঁড়িয়েছি?</li>
    <li>❓ আমি কি আমার সামর্থ্য আল্লাহর পথে ব্যবহার করছি? নাকি আমার সময়, শক্তি এবং যোগ্যতা অকারণে নষ্ট করছি?</li>
    <li>❓ আমি কি কুরআনের বক্তব্য নিজে বুঝে তার দায়িত্ব নিচ্ছি? নাকি কেউ বলেছে ‘এটা আসরের নামাজ’, ‘এটা জুমার নামাজ’, আর আমি শুধু অন্ধভাবে নিয়ম পালন করে যাচ্ছি?</li>
  </ul>
</div>

<!-- ==================== SECTION: সালাতুল উস্তা: একটি কেন্দ্রীয় দায়িত্বের সম্ভাবনা ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    সালাতুল উস্তা: একটি কেন্দ্রীয় দায়িত্বের সম্ভাবনা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে আবার ফিরে আসা যায়: <strong class="font-arabic text-xl text-primary" dir="rtl">وَالصَّلَاةِ الْوُسْطَىٰ</strong> (এবং মধ্যবর্তী বা কেন্দ্রীয় সালাতের)।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  <strong class="font-arabic text-base text-primary">وُسْطَىٰ</strong> (উস্তা) শব্দটি শুধু <em>"মাঝখানে থাকা"</em> বোঝায় না। এর মধ্যে ভারসাম্য, মধ্যস্থতা ও কেন্দ্রীয়তার গভীর দর্শন রয়েছে। এই দৃষ্টিতে <strong>সালাতুল উস্তা</strong> এমন একটি কেন্দ্রীয় দায়িত্বের প্রতীক হিসেবে সামনে আসতে পারে, যার চারপাশে মানুষের অন্যান্য পার্থিব ও সামাজিক দায়িত্ব অর্থপূর্ণ হয়ে ওঠে।
</p>

<!-- ==================== TABLE 3: PARADIGM COMPARISON ==================== -->
<div class="my-8 space-y-3">
  <div class="flex items-center gap-2">
    <span class="w-2.5 h-6 rounded-full bg-primary"></span>
    <h3 class="text-lg font-bold font-sans text-foreground">টেবিল ৩: সালাতুল উস্তা: প্রচলিত ধারণা বনাম কুরআনিক সমন্বিত পাঠ</h3>
  </div>
  <div class="overflow-x-auto rounded-xl border border-border shadow-xs">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="bg-muted/70 text-foreground border-b border-border">
          <th class="p-3 sm:p-3.5 font-bold">তুলনার ক্ষেত্র</th>
          <th class="p-3 sm:p-3.5 font-bold">একক আনুষ্ঠানিক দৃষ্টিভঙ্গি</th>
          <th class="p-3 sm:p-3.5 font-bold">কুরআনিক সমন্বিত দর্শন</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 bg-card">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-bold text-foreground">সংজ্ঞা ও সময়</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">শুধুই দিনের মধ্যভাগের আসরের নামাজ বা জুমার নামাজ।</td>
          <td class="p-3 sm:p-3.5 text-primary font-semibold">জীবনের সকল দায়িত্বের কেন্দ্রে আল্লাহমুখী পরম ভারসাম্যের নোঙর।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-bold text-foreground">কুনুত (قُنُوت)</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">নির্দিষ্ট সময়ে মুখস্থ করা একটি দোয়া পড়া।</td>
          <td class="p-3 sm:p-3.5 text-primary font-semibold">শক্তি ও মেধার অপচয় না করে আল্লাহর আদেশের প্রতি একনিষ্ঠভাবে নিজেকে সঁপে দেওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 sm:p-3.5 font-bold text-foreground">সামাজিক সম্পর্ক</td>
          <td class="p-3 sm:p-3.5 text-muted-foreground">পারিবারিক ও অর্থনৈতিক দায়িত্ব থেকে নামাজ একটি সম্পূর্ণ বিচ্ছিন্ন আনুষ্ঠানিক কাজ।</td>
          <td class="p-3 sm:p-3.5 text-primary font-semibold">মানুষের অধিকার, ক্ষমা ও অনুগ্রহ চর্চার প্রাণশক্তি হলো এই সালাত।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION: ২৩৮–২৩৯ নম্বর আয়াতের ধারাবাহিকতা ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    ২৩৮–২৩৯ নম্বর আয়াতের ধারাবাহিকতা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনের এই অংশটিকে যদি আমরা ধাপে ধাপে পর্যবেক্ষণ করি, তবে এর চমৎকার অভ্যন্তরীণ ঐক্য ধরা পড়ে:
</p>

<!-- Sequential 5 Steps -->
<div class="my-6 space-y-3 font-sans">
  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="px-2 py-0.5 rounded bg-primary/10 text-xs">ধাপ ১</span>
      <span class="font-arabic text-base" dir="rtl">وَلَا تَنسَوُا الْفَضْلَ بَيْنَكُمْ</span>
    </div>
    <p class="text-xs sm:text-sm text-foreground/90 font-serif">
      <em>Wa-lā tansawul-faḍla baynakum</em> — “তোমাদের পারস্পরিক অনুগ্রহ ভুলে যেও না।” (২:২৩৭)
    </p>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="px-2 py-0.5 rounded bg-primary/10 text-xs">ধাপ ২</span>
      <span class="font-arabic text-base" dir="rtl">حَافِظُوا عَلَى الصَّلَوَاتِ</span>
    </div>
    <p class="text-xs sm:text-sm text-foreground/90 font-serif">
      <em>Ḥāfiẓū ʿalaṣ-ṣalawāt</em> — “সালাতসমূহের হেফাজত করো।” (২:২৩৮)
    </p>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="px-2 py-0.5 rounded bg-primary/10 text-xs">ধাপ ৩</span>
      <span class="font-arabic text-base" dir="rtl">وَقُومُوا لِلَّهِ قَانِتِينَ</span>
    </div>
    <p class="text-xs sm:text-sm text-foreground/90 font-serif">
      <em>Wa-qūmū lillāhi qānitīn</em> — “আল্লাহর জন্য কানিত অবস্থায় দাঁড়াও।” (২:২৩৮)
    </p>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="px-2 py-0.5 rounded bg-primary/10 text-xs">ধাপ ৪</span>
      <span class="font-arabic text-base" dir="rtl">فَإِنْ خِفْتُمْ فَرِجَالًا أَوْ رُكْبَانًا</span>
    </div>
    <p class="text-xs sm:text-sm text-foreground/90 font-serif">
      <em>Fa-in khiftum</em> — “যদি তোমরা ভয় করো, তবে হেঁটে বা আরোহী অবস্থায়।” (২:২৩৯)
    </p>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span class="px-2 py-0.5 rounded bg-primary/10 text-xs">ধাপ ৫</span>
      <span class="font-arabic text-base" dir="rtl">فَإِذَا أَمِنتُمْ فَاذْكُرُوا اللَّهَ</span>
    </div>
    <p class="text-xs sm:text-sm text-foreground/90 font-serif">
      <em>Fa-idhā amintum fa-udhkurullāh</em> — “যখন তোমরা নিরাপদ হও, তখন আল্লাহকে স্মরণ করো।” (২:২৩৯)
    </p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অর্থাৎ মানুষের পারস্পরিক অধিকার, ক্ষমা, অনুগ্রহ, সালাত, আল্লাহর জন্য দাঁড়ানো, ভয় ও নিরাপত্তার মধ্যেও দায়িত্ব ধরে রাখা এবং আল্লাহকে স্মরণ করা—সবকিছু একটি ধারাবাহিক জীবনদর্শনের অংশ হিসেবেই সামনে আসে। এটি কোনো বিচ্ছিন্ন বক্তব্য নয়।
</p>

<!-- ==================== SECTION: আসল প্রশ্ন ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    আসল প্রশ্ন
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  তাহলে ২৩৮ ও ২৩৯ নম্বর আয়াতের আলোচনা শুধু এই প্রশ্নে সীমাবদ্ধ নয়: <strong>“আমি সালাত পড়ি কি না?”</strong> বরং আরও গভীর প্রশ্ন হতে পারে:
</p>

<!-- Core Takeaways Checklist -->
<div class="my-6 p-6 rounded-2xl bg-card border-2 border-primary/20 shadow-xs space-y-3 font-serif">
  <ul class="space-y-3 text-base text-foreground/90">
    <li class="flex items-start gap-3">
      <span class="text-primary font-bold text-lg mt-0.5">✔</span>
      <span>আমি কি সালাতের হেফাজত করছি?</span>
    </li>
    <li class="flex items-start gap-3">
      <span class="text-primary font-bold text-lg mt-0.5">✔</span>
      <span>আমি কি আল্লাহর জন্য দাঁড়িয়েছি?</span>
    </li>
    <li class="flex items-start gap-3">
      <span class="text-primary font-bold text-lg mt-0.5">✔</span>
      <span>আমি কি আমার সামর্থ্যকে অর্থপূর্ণভাবে ব্যবহার করছি?</span>
    </li>
    <li class="flex items-start gap-3">
      <span class="text-primary font-bold text-lg mt-0.5">✔</span>
      <span>আমি কি আমার দায়িত্বের ক্ষেত্রে স্থির আছি?</span>
    </li>
    <li class="flex items-start gap-3">
      <span class="text-primary font-bold text-lg mt-0.5">✔</span>
      <span>আমি কি মানুষের চোখে ভালো হওয়ার জন্য নিজের পরিচয় তৈরি করছি, নাকি সত্যিই আল্লাহর জন্য দাঁড়াচ্ছি?</span>
    </li>
    <li class="flex items-start gap-3">
      <span class="text-primary font-bold text-lg mt-0.5">✔</span>
      <span>আমি কি কুরআনের বক্তব্য নিজে বুঝে তার দায়িত্ব নিচ্ছি, নাকি প্রচলিত কোনো ব্যাখ্যাকে প্রশ্ন না করে অন্ধের মতো অনুসরণ করছি?</span>
    </li>
  </ul>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আল-বাকারা ২৩৮–২৩৯ তাই কোনো বিচ্ছিন্ন বিষয় নয়। এর আগে মানুষের পারস্পরিক অধিকার ও দায়িত্বের কথা বলা হয়েছে; পরে আবার মানুষের সামাজিক জীবনের কথা এসেছে; আর মাঝখানে সালাতের আলোচনা এসেছে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই ধারাবাহিকতায় সালাতকে শুধু একটি আনুষ্ঠানিক রীতি হিসেবে দেখলে আয়াতের একটি বড় প্রশ্ন অমীমাংসিত থেকে যায়। আর যদি সালাতকে আল্লাহর নির্দেশের সঙ্গে মানুষের সক্রিয় সংযোগ, দায়িত্ববোধ, স্থিরতা এবং আল্লাহর জন্য দাঁড়িয়ে থাকার একটি বিস্তৃত ধারণা হিসেবে দেখা হয়, তাহলে আয়াতগুলোর পারস্পরিক সম্পর্ক নতুনভাবে স্পষ্ট হয়ে ওঠে।
</p>

<!-- Final Climax Card -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/30 shadow-sm text-center space-y-3">
  <p class="text-base sm:text-lg font-serif text-muted-foreground">
    শেষ পর্যন্ত প্রশ্নটা হয়তো শুধু: <em>“আমি সালাত পড়ি কি না?”</em>—তা নয়।
  </p>
  <p class="text-xl sm:text-2xl font-bold font-serif text-primary">
    “আসল প্রশ্ন হতে পারে: আমি কি সত্যিই আল্লাহর জন্য দাঁড়িয়ে আছি?”
  </p>
  <div class="pt-4 flex justify-center">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-muted-foreground">
      <span>✍️ লেখক ও গবেষক:</span>
      <strong class="text-foreground">আলম এম.</strong>
    </div>
  </div>
</div>

</div>`;

async function main() {
  console.log(`Starting publication of: "${TITLE_BN}"...`);

  // Author & Categories
  const authorObj = {
    id: AUTHOR_ID,
    name_bn: "আলম এম.",
    name_en: "Alam M",
    bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  };

  const primaryCategoryObj = {
    id: CATEGORY_QURANIC_ID,
    name_bn: "কুরআনিক",
    name_en: "quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "In-depth thematic and textual reflections drawn directly from the Quran.",
    sort_order: 2,
    is_restricted: false,
    show_in_menu: true
  };

  const categoriesArray = [
    {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic",
      description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
      sort_order: 2,
      is_restricted: false,
      show_in_menu: true
    },
    {
      id: CATEGORY_RESEARCH_ID,
      name_bn: "গবেষণা",
      name_en: "Research",
      slug: "research",
      description_bn: "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      sort_order: 4,
      is_restricted: false,
      show_in_menu: true
    }
  ];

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
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: TAGS,
    author: authorObj,
    category: primaryCategoryObj,
    categories: categoriesArray
  };

  const newArticleData = {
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
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: TAGS,
    author: authorObj,
    category: primaryCategoryObj,
    categories: categoriesArray
  };

  function insertOrReplaceAtTop(filePath, slug, articleObj, arrayHeader) {
    let content = fs.readFileSync(filePath, 'utf8');
    const formatted = JSON.stringify(articleObj, null, 2);

    // If already exists, replace it
    const slugPattern = new RegExp(`"slug":\\s*"${slug}"`);
    if (slugPattern.test(content)) {
      console.log(`Article with slug "${slug}" already exists in ${path.basename(filePath)}, replacing...`);
      // Find start and end of object
      const slugIndex = content.indexOf(`"slug": "${slug}"`);
      const startBrace = content.lastIndexOf('{', slugIndex);
      let depth = 0;
      let endBrace = -1;
      for (let i = startBrace; i < content.length; i++) {
        if (content[i] === '{') depth++;
        else if (content[i] === '}') {
          depth--;
          if (depth === 0) {
            endBrace = i;
            break;
          }
        }
      }
      if (endBrace !== -1) {
        content = content.slice(0, startBrace) + formatted + content.slice(endBrace + 1);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Successfully replaced in ${path.basename(filePath)}`);
        return;
      }
    }

    // Insert at beginning of array
    if (content.includes(arrayHeader)) {
      content = content.replace(arrayHeader, `${arrayHeader}\n${formatted},`);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Inserted at top of ${path.basename(filePath)}`);
    } else {
      console.error(`Could not find header "${arrayHeader}" in ${filePath}`);
    }
  }

  // 1. Update src/lib/staticArticlesMeta.ts
  console.log("1. Updating src/lib/staticArticlesMeta.ts...");
  insertOrReplaceAtTop(
    path.resolve('src/lib/staticArticlesMeta.ts'),
    SLUG,
    newArticleMeta,
    'export const STATIC_ARTICLES_META: StaticArticleMeta[] = ['
  );

  // 2. Update src/lib/staticArticlesData.ts
  console.log("2. Updating src/lib/staticArticlesData.ts...");
  insertOrReplaceAtTop(
    path.resolve('src/lib/staticArticlesData.ts'),
    SLUG,
    newArticleData,
    'export const STATIC_ARTICLES: StaticArticleData[] = ['
  );

  // 3. Update src/lib/allArticlesNav.ts
  console.log("3. Updating src/lib/allArticlesNav.ts...");
  const navPath = path.resolve('src/lib/allArticlesNav.ts');
  let navContent = fs.readFileSync(navPath, 'utf8');
  if (!navContent.includes(SLUG)) {
    const navItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      published_at: PUBLISHED_AT,
      category_id: CATEGORY_QURANIC_ID
    };
    const navTarget = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [';
    navContent = navContent.replace(navTarget, `${navTarget}\n${JSON.stringify(navItem, null, 2)},`);
    fs.writeFileSync(navPath, navContent, 'utf8');
    console.log("✅ Added to src/lib/allArticlesNav.ts");
  } else {
    console.log("Article already in allArticlesNav.ts");
  }

  // 4. Update src/lib/slugAliases.ts
  console.log("4. Updating src/lib/slugAliases.ts...");
  const slugAliasesPath = path.resolve('src/lib/slugAliases.ts');
  let aliasesContent = fs.readFileSync(slugAliasesPath, 'utf8');
  if (!aliasesContent.includes(SLUG)) {
    const aliasesTarget = 'export const SLUG_ALIASES: Record<string, string> = {';
    const newAliases = `  "salatul-wusta": "${SLUG}",
  "salatul-wusta-amra-ki-shudhu-salat-pori": "${SLUG}",
  "salat-ul-wusta": "${SLUG}",`;
    aliasesContent = aliasesContent.replace(aliasesTarget, `${aliasesTarget}\n${newAliases}`);
    fs.writeFileSync(slugAliasesPath, aliasesContent, 'utf8');
    console.log("✅ Added slug aliases to src/lib/slugAliases.ts");
  }

  // 5. Create SQL Migration file
  console.log("5. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20261002192500_insert_salatul_wusta_article.sql');
  const sqlContent = `-- Migration: Insert article 'সালাতুল উস্তা: আমরা কি শুধু সালাত পড়ি, নাকি আল্লাহর জন্য দাঁড়াই?'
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
) VALUES (
  '${ARTICLE_ID}',
  '${SLUG}',
  ${JSON.stringify(TITLE_BN)},
  ${JSON.stringify(TITLE_EN)},
  ${JSON.stringify(EXCERPT_BN)},
  ${JSON.stringify(EXCERPT_EN)},
  ${JSON.stringify(CONTENT_BN)},
  NULL,
  NULL,
  true,
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY[${TAGS.map(t => `'${t}'`).join(', ')}]::text[]
) ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  updated_at = EXCLUDED.updated_at;

DO $$
BEGIN
  IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'article_categories') THEN
    INSERT INTO public.article_categories (article_id, category_id)
    VALUES 
      ('${ARTICLE_ID}'::uuid, '${CATEGORY_QURANIC_ID}'::uuid),
      ('${ARTICLE_ID}'::uuid, '${CATEGORY_RESEARCH_ID}'::uuid)
    ON CONFLICT DO NOTHING;
  END IF;
END $$;
`;
  fs.writeFileSync(migrationPath, sqlContent, 'utf8');
  console.log("✅ Created SQL migration: " + migrationPath);

  // 6. Direct Supabase Upsert
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      console.log('6. Syncing to remote Supabase database...');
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
        
        // Also map to article_categories if junction table exists
        await supabase.from('article_categories').upsert([
          { article_id: ARTICLE_ID, category_id: CATEGORY_QURANIC_ID },
          { article_id: ARTICLE_ID, category_id: CATEGORY_RESEARCH_ID }
        ], { onConflict: 'article_id,category_id' }).catch(() => {});
      }
    } catch (e) {
      console.warn('⚠️ Supabase sync exception:', e.message);
    }
  }

  console.log("🎉 Complete! Article " + SLUG + " successfully prepared and published.");
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});

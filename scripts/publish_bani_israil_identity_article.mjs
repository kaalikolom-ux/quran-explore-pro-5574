// scripts/publish_bani_israil_identity_article.mjs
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

const ARTICLE_ID = "c5d6e7f8-a9b0-4123-c456-789abcdef012";
const SLUG = "bani-israil-is-it-merely-a-lineage-identity-in-the-quran";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "বনী ইসরাইল: কুরআনে কি এটি শুধু একটি বংশপরিচয়?";
const TITLE_EN = "Bani Isra'il: Is It Merely a Lineage Identity in the Quran?";

const EXCERPT_BN = "কুরআনে 'বনী ইসরাইল' কি কেবল রক্তের সম্পর্কের একটি বংশপরিচয়, নাকি ঐশী দায়িত্ব ও নৈতিক অবস্থানের সমন্বিত রূপরেখা? সূরা আল-ইমরান ৩:৯৩, আল-ইসরা ১৭:২-৩, মারইয়াম ১৯:৫৮ ও আল-মায়েদা ৫:১২-এর শব্দমূল এবং বাস্তব ঐতিহাসিক প্রেক্ষাপটে একটি ভারসাম্যপূর্ণ বিশ্লেষণ। আলম এম.-এর নিবন্ধ।";
const EXCERPT_EN = "Is 'Bani Isra'il' in the Holy Quran purely a biological tribal lineage, or a multidimensional paradigm of divine covenant, ethical responsibility, and historical accountability? An in-depth linguistic and textual analysis across Surahs 3:93, 17:2-3, 19:58, and 5:12 by Alam M.";

const PUBLISHED_AT = "2026-10-01T03:50:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "বনী ইসরাইল",
  "ইসরাইল",
  "বংশপরিচয়",
  "মীসাক",
  "কুরআনিক ভাষাতত্ত্ব",
  "আলম এম."
];

const CONTENT_BN = `<div class="space-y-6 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনে <strong>বনী ইসরাইল</strong> (<span class="font-arabic text-primary font-bold">بَنِي إِسْرَائِيلِ</span>, বানী ইস্রাঈল) কথাটি অসংখ্যবার এসেছে। প্রচলিত অনুবাদে সাধারণত এর অর্থ করা হয় ‘ইসরাইলের সন্তান’ বা ‘ইয়াকুবের বংশধর’। কিন্তু কুরআনের ভেতরের ব্যবহার, শব্দের গঠন এবং সংশ্লিষ্ট আয়াতগুলো পাশাপাশি পড়লে বিষয়টি আরও গভীরভাবে পরীক্ষা করার সুযোগ তৈরি হয়। কোনো শব্দের কেবল সম্ভাব্য ব্যুৎপত্তি দিয়ে তার কুরআনিক অর্থ চূড়ান্ত করা যায় না; কুরআনে শব্দটি কীভাবে ব্যবহৃত হয়েছে, কোন বাক্যে এসেছে এবং অন্য আয়াতের সঙ্গে তার পারস্পরিক সম্পর্ক কী—সেটিই অর্থ নির্ণয়ের প্রধান ভিত্তি।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  বনী ইসরাইল সম্পর্কিত প্রচলিত ধারণা এবং সাম্প্রতিক কিছু বিমূর্ত ব্যাখ্যার মধ্যে যে অস্পষ্টতা রয়েছে, তা দূর করতে হলে কুরআনের সামগ্রিক ব্যবহারের দিকে নিরপেক্ষ দৃষ্টি দেওয়া আবশ্যক।
</p>

<!-- Section 1: Bani Analysis -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">১</span>
  ‘বনী’ শব্দের ভাষাতাত্ত্বিক প্রশ্ন ও ব্যপ্তি
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  <span class="font-arabic font-bold text-primary">بَنِي</span> (বানী) শব্দটি <strong>ইবন (<span class="font-arabic">ابن</span>)</strong>-এর বহুবচনধর্মী রূপ, যার মৌলিক অর্থ সন্তান, পুত্র বা বংশধর। কুরআনে এটি ব্যক্তিগত সন্তান অর্থে যেমন এসেছে, তেমনি কোনো বৃহত্তর বংশ বা জনগোষ্ঠী বোঝাতেও ব্যবহৃত হয়েছে।
</p>

<!-- Bani Adam Example Card -->
<div class="my-6 rounded-2xl border border-primary/20 bg-card p-5 sm:p-6 shadow-xs space-y-3">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="text-xs font-bold text-primary uppercase tracking-wider">কুরআনিক উপমা: সমগ্র মানবজাতি</span>
    <span class="text-xs text-muted-foreground font-mono">বিস্তৃত সম্বোধন</span>
  </div>
  <p class="text-right font-arabic text-2xl text-foreground" dir="rtl">
    يَا بَنِي آدَمَ
  </p>
  <div class="text-xs sm:text-sm font-sans text-muted-foreground">
    <strong>উচ্চারণ:</strong> ইয়া বানী আদাম | <strong>অর্থ:</strong> “হে আদমের সন্তানগণ।”
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed pt-1">
    এখানে ‘বনী আদম’ বলতে কেবল আদমের প্রত্যক্ষ সন্তানদের বোঝানো হচ্ছে না; বরং যুগ যুগ ধরে বিস্তৃত সমগ্র মানবজাতিকে সম্বোধন করা হচ্ছে। কিন্তু এখান থেকে সরাসরি এই সিদ্ধান্তে আসা যায় না যে ‘বনী ইসরাইল’ কোনো বংশগত পরিচয় নয়। বরং দেখতে হবে কুরআন নিজে এই পরিভাষাটিকে কোন প্রেক্ষাপটে উপস্থাপন করেছে।
  </p>
</div>

<!-- Section 2: Isra'il Investigation -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">২</span>
  ‘ইসরাইল’ শব্দের অনুসন্ধান: ৩:৯৩ আয়াতের স্পষ্ট প্রমাণ
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনে <span class="font-arabic font-bold text-primary">إِسْرَائِيلَ</span> (ইস্রাঈল) একটি সুনির্দিষ্ট নাম হিসেবে ব্যবহৃত হয়েছে। বিশেষ করে সূরা আলে-ইমরানের ৯৩ নম্বর আয়াতে এর স্পষ্ট প্রমাণ পাওয়া যায়:
</p>

<!-- Ayah 3:93 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে-ইমরান (৩:৯৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ব্যক্তিসত্তা বনাম বংশধর</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    كُلُّ الطَّعَامِ كَانَ حِلًّا لِّبَنِي إِسْرَائِيلَ إِلَّا مَا حَرَّمَ إِسْرَائِيلُ عَلَىٰ نَفْسِهِ مِن قَبْلِ أَن تُنَزَّلَ التَّوْرَاةُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> কুল্লুত্-তা‘আ-মি কা-না হিল্লান লি-বানী ইস্রাঈলা ইল্লা মা হাররামা ইস্রাঈলু ‘আলা নাফসিহি মিন কাবলি আন তুনাযযালাত্-তাওরাহ।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “তাওরাত অবতীর্ণ হওয়ার পূর্বে ইস্রাঈল নিজের ওপর যা নিষিদ্ধ করেছিলেন, তা ছাড়া সব খাদ্যই বনী ইসরাইলের জন্য বৈধ ছিল।” [৩:৯৩]
  </blockquote>
</div>

<div class="p-5 rounded-2xl bg-secondary/50 border border-border text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed space-y-2">
  <p>
    এখানে লক্ষ্য করার মতো বিষয় হলো, একই আয়াতে <span class="font-arabic font-bold text-primary">إِسْرَائِيلُ</span> (ইস্রাঈলু — ব্যক্তিবিশেষ) এবং <span class="font-arabic font-bold text-primary">بَنِي إِسْرَائِيلَ</span> (বানী ইস্রাঈল — তাঁর বংশধর/গোষ্ঠী) পাশাপাশি এসেছে। ফলে অন্তত কুরআনিক ব্যবহারের দিক থেকে ইসরাইলকে একটি নির্দিষ্ট ব্যক্তিসত্তা হিসেবে উপস্থাপন করা হয়েছে।
  </p>
  <p>
    অতএব ‘ইসরাইল’ শব্দটিকে কোনো পূর্বধারণা থেকে কেবল “আল্লাহর ভিত্তির সঙ্গে আবদ্ধ” ধরনের একটি সম্পূর্ণ বিমূর্ত অর্থ দেওয়ার আগে এই আয়াতটিকে অবশ্যই বিবেচনায় রাখতে হবে।
  </p>
</div>

<!-- Section 3: Connection with Noah -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৩</span>
  নূহের সঙ্গে সম্পর্ক ও ‘যুররিয়্যাত’-এর তাৎপর্য
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আল-ইসরা ১৭:২-৩-এ আল্লাহ বলেন:
</p>

<!-- Ayah 17:2-3 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ইসরা (১৭:২-৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নূহের নৌকার উত্তরসূরি</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَآتَيْنَا مُوسَى الْكِتَابَ وَجَعَلْنَاهُ هُدًى لِّبَنِي إِسْرَائِيلَ أَلَّا تَتَّخِذُوا مِن دُونِي وَكِيلًا ۝ ذُرِّيَّةَ مَنْ حَمَلْنَا مَعَ نُوحٍ ۚ إِنَّهُ كَانَ عَبْدًا شَكُورًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ওয়া আতাইনা মূসাল-কিতাবা ওয়া জা‘আলনাহু হুদাল্লি-বানী ইস্রাঈলা, আল্লা তাত্তাখিযূ মিন দুনী ওয়াকীলা। যুররিয়্যাতা মান হামালনা মা‘আ নূহ, ইন্নাহু কানা ‘আবদান শাকূরা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “আর আমরা মূসাকে কিতাব দিয়েছিলাম এবং সেটিকে বনী ইসরাইলের জন্য পথনির্দেশ করেছিলাম: ‘তোমরা আমাকে ছাড়া কাউকে অভিভাবক/কর্মবিধায়ক হিসেবে গ্রহণ করো না।’ তারা সেইসব মানুষের বংশধর, যাদের আমরা নূহের সঙ্গে নৌকায় বহন করেছিলাম। নিশ্চয়ই তিনি ছিলেন পরম কৃতজ্ঞ বান্দা।” [১৭:২-৩]
  </blockquote>
</div>

<div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-3 my-6 shadow-xs">
  <div class="space-y-1">
    <h4 class="font-bold text-foreground text-sm sm:text-base">
      ‘যুররিয়্যাত’ (<span class="font-arabic font-bold text-primary">ذُرِّيَّةَ</span>) শব্দের ভাষাতাত্ত্বিক গুরুত্ব:
    </h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এর সরাসরি অর্থ হলো বংশধর, উত্তরসূরি, সন্তান-সন্ততি বা রক্তের উত্তরপ্রজন্ম। ফলে এই আয়াত বনী ইসরাইলের সঙ্গে নূহের কিশতিতে আরোহণকারী জনগোষ্ঠীর বংশগত ধারার সুস্পষ্ট ইঙ্গিত দেয়।
    </p>
  </div>
  <div class="border-t border-border/70 pt-3 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    অতএব কুরআনের অভ্যন্তরীণ প্রমাণকে সম্পূর্ণ উপেক্ষা করে “বনী ইসরাইল কোনোভাবেই বংশগত পরিচয় নয়”—এমন দাবি করা যায় না। বরং কুরআনে দেখা যায়: <strong>বনী ইসরাইলের মধ্যে বংশগত ধারাবাহিকতা অবশ্যই বিদ্যমান, কিন্তু কুরআনের আলোচনায় তাদের পরিচয় কেবল রক্তের সম্পর্কের মধ্যে সীমাবদ্ধ নয়।</strong>
  </div>
</div>

<!-- Section 4: Maryam 19:58 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৪</span>
  সূরা মারইয়াম ১৯:৫৮: বংশধারা ও আত্মিক প্রতিক্রিয়ার মেলবন্ধন
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা মারইয়াম ১৯:৫৮ আয়াতে এই ধারাবাহিকতাকে আরও বিশদ করা হয়েছে:
</p>

<!-- Ayah 19:58 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/20 bg-card p-6 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা মারইয়াম (১৯:৫৮)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নবীগণের পবিত্র বংশধারা</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أُولَٰئِكَ الَّذِينَ أَنْعَمَ اللَّهُ عَلَيْهِم مِّنَ النَّبِيِّينَ مِن ذُرِّيَّةِ آدَمَ وَمِمَّنْ حَمَلْنَا مَعَ نُوحٍ وَمِن ذُرِّيَّةِ إِبْرَاهِيمَ وَإِسْرَائِيلَ ۚ وَمِمَّنْ هَدَيْنَا وَاجْتَبَيْنَا ۚ إِذَا تُتْلَىٰ عَلَيْهِمْ آيَاتُ الرَّحْمَٰنِ خَرُّوا سُجَّدًا وَبُكِيًّا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> উলা-ইকাল্লাযীনা আন‘আমাল্লাহু ‘আলাইহিম মিনান্-নাবিয়্যীনা মিন যুররিয়্যাতি আদামা ওয়া মিম্মান হামালনা মা‘আ নূহ, ওয়া মিন যুররিয়্যাতি ইব্রাহীমা ওয়া ইস্রাঈল... ইযা তুতলা ‘আলাইহিম আয়াতুর-রাহমানি খাররূ সুজ্জাদান ওয়া বুকিয়্যা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “তারাই তারা, যাদের প্রতি আল্লাহ অনুগ্রহ করেছেন নবীদের মধ্য থেকে—আদমের বংশধরদের মধ্য থেকে, এবং যাদের আমরা নূহের সঙ্গে বহন করেছিলাম তাদের মধ্য থেকে, আর ইব্রাহীম ও ইসরাইলের বংশধরদের মধ্য থেকে... যখন তাদের সামনে পরম দয়াময়ের আয়াতসমূহ পাঠ করা হতো, তারা সিজদায় লুটিয়ে পড়ত এবং ক্রন্দন করত।” [১৯:৫৮]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানেও <span class="font-arabic font-bold text-primary">ذُرِّيَّةِ إِبْرَاهِيمَ وَإِسْرَائِيلَ</span> (ইব্রাহীম ও ইসরাইলের বংশধর) স্পষ্টভাবে এসেছে। তবে আয়াতের শেষাংশ লক্ষ্যণীয়: বংশের গৌরব নয়, বরং আল্লাহর আয়াতের সামনে তাদের বিনম্র আত্মসমর্পণ (<span class="font-arabic">خَرُّوا سُجَّدًا وَبُكِيًّا</span>) এবং অশ্রুসজল উপলব্ধির কারণেই তাঁদের মর্যাদা প্রতিষ্ঠিত হয়েছে।
</p>

<!-- Section 5: Isa's Address & Internal Factions -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৫</span>
  ঈসা (আ.)-এর সম্বোধন এবং বনী ইসরাইলের অভ্যন্তরীণ মতভেদ
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  ঈসা (আ.) তাঁর সমকালীন মানবসমাজকে সম্বোধন করতে গিয়ে সরাসরি বলেছেন:
</p>

<blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-xs sm:text-sm font-serif text-foreground/90 space-y-2">
  <p class="text-right font-arabic text-lg text-primary" dir="rtl">
    وَإِذْ قَالَ عِيسَى ابْنُ مَرْيَمَ يَا بَنِي إِسْرَائِيلَ إِنِّي رَسُولُ اللَّهِ إِلَيْكُم
  </p>
  <div><strong>সূরা আস-সাফ (৬১:৬):</strong> “আর যখন মারইয়ামের পুত্র ঈসা বললেন, ‘হে বনী ইসরাইল, নিশ্চয়ই আমি তোমাদের প্রতি আল্লাহর রাসূল...’”</div>
</blockquote>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে ঈসা একটি সুনির্দিষ্ট ঐতিহাসিক ও সামাজিক সত্তাকে সম্বোধন করছেন। এরপর ৬১:১৪ আয়াতে বলা হয়েছে:
</p>

<div class="p-4 sm:p-5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-serif text-foreground/90 space-y-2">
  <p class="text-right font-arabic text-base" dir="rtl">فَآمَنَت طَّائِفَةٌ مِّن بَنِي إِسْرَائِيلَ وَكَفَرَت طَّائِفَةٌ</p>
  <div><em>“অতঃপর বনী ইসরাইলের একদল ঈমান আনল এবং আরেকদল কুফরি (অস্বীকার) করল...”</em> (সূরা আস-সাফ ৬১:১৪)</div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন বনী ইসরাইলকে কোনো একমাত্রিক বা অভিন্ন চরিত্রের গোষ্ঠী হিসেবে চিত্রিত করেনি। একই রক্তের জনগোষ্ঠীর মধ্যে কেউ ছিল পরম ঈমানদার, আবার কেউ ছিল চরম বিদ্রোহী। অর্থাৎ <strong>বংশগত পরিচয় এক বিষয়, আর ঐশী নির্দেশের প্রতি মানুষের আনুগত্য সম্পূর্ণ ভিন্ন বিষয়</strong>।
</p>

<!-- Section 6: Meethaq, Kitab & Governance -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৬</span>
  মীসাক, কিতাব ও নবুয়ত: অর্পিত মহান দায়িত্ব
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Meethaq Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-3 shadow-xs">
    <div class="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
      <span>🤝</span> মীসাক: সুদৃঢ় অঙ্গীকার (সূরা আল-মায়িদা ৫:১২)
    </div>
    <p class="text-right font-arabic text-base" dir="rtl">وَلَقَدْ أَخَذَ اللَّهُ مِيثَاقَ بَنِي إِسْرَائِيلَ وَبَعَثْنَا مِنْهُمُ اثْنَيْ عَشَرَ نَقِيبًا</p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <span class="font-arabic font-bold text-primary">مِيثَاق</span> (মীসাক) এসেছে <strong>ওয়াও-ছা-ক্বাফ (<span class="font-arabic">و - ث - ق</span>)</strong> মূল থেকে, যার অর্থ নির্ভরযোগ্যতা, সুদৃঢ় বন্ধন ও অঙ্গীকার। এটি কেবল সাধারণ কোনো চুক্তি নয়, বরং আল্লাহর দেওয়া দায়িত্বের সাথে মানুষের দেওয়া অলঙ্ঘনীয় আনুগত্যের অঙ্গীকার।
    </p>
  </div>

  <!-- Kitab & Hukm Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-3 shadow-xs">
    <div class="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
      <span>📜</span> কিতাব, হুকুম ও মর্যাদা (সূরা আল-জাসিয়া ৪৫:১৬)
    </div>
    <p class="text-right font-arabic text-base" dir="rtl">وَلَقَدْ آتَيْنَا بَنِي إِسْرَائِيلَ الْكِتَابَ وَالْحُكْمَ وَالنُّبُوَّةَ</p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      আল্লাহ তাঁদের কিতাব, বিচারিক প্রজ্ঞা ও নবুয়ত দিয়েছিলেন এবং বিশেষ দায়িত্ব দিয়েছিলেন। বনী ইসরাইল তাই শুধু কোনো বংশ নয়, বরং ঐশী মিশনবাহী একটি ঐতিহাসিক প্রতিষ্ঠান ছিল।
    </p>
  </div>
</div>

<!-- Section 7: Linguistic Caution on Asra -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৭</span>
  ‘আসরা’ ও বন্দিত্বের বিতর্ক: ভাষাতাত্ত্বিক সতর্কতা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  গবেষণার ক্ষেত্রে একটি পরিভাষা নিয়ে আলোচনা ওঠে—<span class="font-arabic font-bold text-primary">أَسْرَىٰ</span> (আসরা)। তবে এখানে ব্যাকরণ ও প্রেক্ষাপট সম্পর্কে সতর্ক হওয়া প্রয়োজন:
</p>

<!-- Asra Comparison 2-Col -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-destructive uppercase">সূরা আল-আনফাল ৮:৬৭ — বন্দি অর্থ</span>
    <p class="text-right font-arabic text-base" dir="rtl">مَا كَانَ لِنَبِيٍّ أَن يَكُونَ لَهُ أَسْرَىٰ حَتَّىٰ يُثْخِنَ فِي الْأَرْضِ</p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      এখানে <span class="font-arabic font-bold">أَسْرَىٰ</span> (আসরা) শব্দটি যুদ্ধের যুদ্ধবন্দি (Captives) অর্থে ব্যবহৃত হয়েছে।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <span class="text-xs font-bold text-primary uppercase">সূরা আল-ইসরা ১৭:১ — নৈশভ্রমণ ক্রিয়া</span>
    <p class="text-right font-arabic text-base" dir="rtl">سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا</p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      এখানে <span class="font-arabic font-bold">أَسْرَىٰ</span> (আসরা) ক্রিয়ারূপে এসেছে, যার অর্থ রাতে নিয়ে যাওয়া বা মহাজাগতিক ভ্রমণ করানো।
    </p>
  </div>
</div>

<div class="p-4 sm:p-5 rounded-xl bg-secondary/50 border border-border text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
  দুটি শব্দের মূল ধাতব অক্ষর একই পরিবারের হলেও বাক্যে তাদের রূপ, ব্যাকরণগত ভূমিকা এবং অর্থগত ব্যবহার সম্পূর্ণ ভিন্ন। সুতরাং কেবল একই মূল দেখে সব স্থানে একটি অর্থ চাপিয়ে দেওয়া যেমন ভ্রান্ত, তেমনি তাদের অন্তর্নিহিত ভাষাতাত্ত্বিক সংযোগ অস্বীকার করাও অনুচিত।
</div>

<!-- Section 8: Differences Explained -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৮</span>
  কুরআন স্বয়ং তাদের মতভেদের মীমাংসাকারী
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সূরা আন-নামল ২৭:৭৬ আয়াতে আল্লাহ ঘোষণা করেন:
</p>

<!-- Ayah 27:76 Card -->
<div class="my-6 rounded-2xl border border-primary/20 bg-card p-5 sm:p-6 space-y-3 shadow-xs">
  <p class="text-right font-arabic text-xl sm:text-2xl text-primary" dir="rtl">
    إِنَّ هَٰذَا الْقُرْآنَ يَقُصُّ عَلَىٰ بَنِي إِسْرَائِيلَ أَكْثَرَ الَّذِي هُمْ فِيهِ يَخْتَلِفُونَ ۝
  </p>
  <div class="text-xs text-muted-foreground italic">উচ্চারণ: ইন্না হাযাল-কুরআনা ইয়াকুস্সু ‘আলা বানী ইস্রাঈলা আকছারাল্লাযী হুম ফীহি ইয়াখতালিফূন।</div>
  <blockquote class="text-xs sm:text-sm font-serif text-foreground/90 font-medium">
    “নিশ্চয়ই এই কুরআন বনী ইসরাইলের কাছে তাদের যেসব বিষয়ে মতভেদ রয়েছে, তার অধিকাংশের বিবরণ পরিষ্কারভাবে তুলে ধরে।” [২৭:৭৬]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে <span class="font-arabic font-bold text-primary">يَخْتَلِفُونَ</span> (ইয়াখতালিফূন) এসেছে <strong>খা-লাম-ফা (<span class="font-arabic">خ - ل - ف</span>)</strong> ধাতু থেকে, যার অর্থ পরস্পরের বিপরীত হওয়া বা মতভেদ করা। কুরআন বনী ইসরাইলের নামকে কোনো অন্ধ প্রশংসাপত্র হিসেবে ব্যবহার করেনি; বরং তাদের ইতিহাস, অঙ্গীকার, অবাধ্যতা এবং নৈতিক স্খলনের চুলচেরা বিশ্লেষণ উপস্থাপন করেছে।
</p>

<!-- Section 9: 4 Pillars Matrix Table -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৯</span>
  তাহলে বনী ইসরাইল বলতে কী বোঝায়? ৪টি মৌলিক ভিত্তি
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনের সমস্ত প্রাসঙ্গিক আয়াতকে একত্রে বিশ্লেষণ করলে বনী ইসরাইলের পরিচয় সম্পর্কে ৪টি সুস্পষ্ট স্তর উন্মোচিত হয়:
</p>

<!-- Table: 4 Pillars Matrix -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
  <div class="bg-muted/60 px-5 py-3 border-b border-border">
    <h3 class="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span>📊</span> ছক: কুরআনে ‘বনী ইসরাইল’ পরিচয়ের বহুমাত্রিক কাঠামো
    </h3>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse">
      <thead>
        <tr class="border-b border-border bg-muted/30">
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/5">ভিত্তি স্তর</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">কুরআনিক রেফারেন্স</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">মূল বৈশিষ্ট্য</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/3">তাৎপর্য ও বিশ্লেষণ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">১. বংশগত ধারা</td>
          <td class="p-3 sm:p-4 text-muted-foreground">সূরা আল-ইসরা ১৭:৩, মারইয়াম ১৯:৫৮</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">যুররিয়্যাত (বংশধর)</td>
          <td class="p-3 sm:p-4 text-foreground/85">নূহ, ইবরাহিম ও ইসরাইল (আ.)-এর বংশধারার ঐতিহাসিক ধারাবাহিকতা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">২. ঐতিহাসিক জাতিসত্তা</td>
          <td class="p-3 sm:p-4 text-muted-foreground">সূরা আল-বাকারা ২:৪০, আলে-ইমরান ৩:৯৩</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">কিতাব ও শরীয়তের ধারক</td>
          <td class="p-3 sm:p-4 text-foreground/85">মূসা ও ঈসা (আ.)-এর সমকালীন সুনির্দিষ্ট সমাজ, যাদের কাছে তাওরাত এসেছে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">৩. নৈতিক বিভাজন</td>
          <td class="p-3 sm:p-4 text-muted-foreground">সূরা আস-সাফ ৬১:১৪, আল-মায়েদা ৫:৭০</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">ঈমান বনাম বিচ্যুতি</td>
          <td class="p-3 sm:p-4 text-foreground/85">বংশমর্যাদা কাউকে মুক্তি দেয় না; তাদের মাঝেই ঈমানদার ও নাফরমান দল ছিল।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">৪. সার্বজনীন শিক্ষা</td>
          <td class="p-3 sm:p-4 text-muted-foreground">সূরা আল-বাকারা ২:৪৪, আন-নামল ২৭:৭৬</td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">সবার জন্য দৃষ্টান্ত</td>
          <td class="p-3 sm:p-4 text-foreground/85">মীসাক ভঙ্গ ও ঐশী বিধান অবহেলার করুণ পরিণতি থেকে পরবর্তী উম্মাহর সতর্কতা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 10: Lesson For Us -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">১০</span>
  আমাদের জন্য শিক্ষা: পরিচয়ের অহংকার বনাম দায়িত্বশীল সাধনা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আজ যদি কেউ মনে করে, <em>“আমি বনী ইসরাইলের অন্তর্ভুক্ত নই, তাই তাদের ইতিহাস আমার জন্য অপ্রাসঙ্গিক”</em>—তবে কুরআনের শিক্ষা সে কথা সমর্থন করে না। আবার যদি কেউ দাবি করে, <em>“বনী ইসরাইল মানে কেবল আল্লাহর ভিত্তির সাথে যুক্ত সব বিশ্বাসী, কোনো বংশ নয়”</em>—তবে কুরআনের সুস্পষ্ট ভাষাতাত্ত্বিক দলিলকে অস্বীকার করা হয়।
</p>

<!-- Ayah 29:69 Anchor Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      🌟 চূড়ান্ত মানদণ্ড: সূরা আল-আনকাবুত (২৯:৬৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আমল ও আন্তরিক প্রচেষ্টা</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ওয়াল্লাযীনা জাহাদূ ফীনা লানাহদিয়ান্নাহুম সুবুলানা, ওয়া ইন্নাল্লাহা লামা‘আল-মুহসিনীন।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “আর যারা আমাদের পথে আন্তরিক সাধনা-প্রচেষ্টা চালায়, আমরা অবশ্যই তাদের আমাদের পথসমূহ দেখাব। আর নিশ্চয়ই আল্লাহ সৎকর্মশীলদের সঙ্গেই আছেন।” [২৯:৬৯]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে কোনো জন্মগত লেবেল বা বংশমর্যাদা নয়; বরং মানুষের <strong>অবস্থান, প্রচেষ্টা ও কর্মই</strong> আল্লাহর দরবারে চূড়ান্ত বিবেচ্য।
</p>

<!-- Grand Conclusion Box -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4">
  <div class="text-2xl">💎</div>
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    উপসংহার: আত্মমুগ্ধতার সীমানা ছাড়িয়ে
  </h3>
  <blockquote class="text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “বনী ইসরাইল হলো ইসরাইলের সঙ্গে সম্পর্কিত একটি ঐতিহাসিক বংশধারাভিত্তিক জনগোষ্ঠী, যাদের পরিচয় কুরআনে শুধু রক্তের ধারায় শেষ হয়নি; তাদের ঈমান, মীসাক, কিতাব, আনুগত্য, বিচ্যুতি এবং আমলও সেই পরিচয়ের অবিচ্ছেদ্য অংশ। পরিচয় দাবি করা সহজ, কিন্তু সেই পরিচয়ের সঙ্গে সংশ্লিষ্ট ঐশী আমানত ও দায়িত্ব বাস্তবে বহন করা সম্পূর্ণ ভিন্ন বিষয়। আর এখানেই বনী ইসরাইলের ইতিহাস সমগ্র মানবজাতিকে নিজের কর্মের দিকে ফিরে তাকানোর চিরন্তন আহ্বান জানায়।”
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
  const migrationPath = path.resolve('supabase/migrations/20261001035000_insert_bani_israil_identity_article.sql');
  const sqlContent = `-- Migration: Insert Research Article "বনী ইসরাইল: কুরআনে কি এটি শুধু একটি বংশপরিচয়?" by Alam M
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

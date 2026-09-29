// scripts/publish_deen_accountability_framework.mjs
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// Load environment variables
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

const ARTICLE_ID = "cc5a8d61-2f4e-40b0-bea9-7164c9b7e9f8";
const SLUG = "deen-religion-or-comprehensive-framework-of-accountability";
const AUTHOR_ID = "36db4dd6-c85d-472c-9685-66488486c8b8"; // এম. লিয়াকত
const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "দীন কি শুধু ধর্ম, নাকি দায়বদ্ধতার একটি পূর্ণাঙ্গ কাঠামো?";
const TITLE_EN = "Is Deen Merely Religion, or a Comprehensive Framework of Accountability?";

const EXCERPT_BN = "কুরআনের ভাষায় 'দীন' শব্দটিকে কেবল প্রথাগত ধর্ম হিসেবে অনুবাদ করলে এর মৌলিক অর্থক্ষেত্র আড়ালে থেকে যায়। শব্দমূল د ي ن, س ل م, أ م ن, ص ل ح ও د ب ر-এর ভাষাতাত্ত্বিক বিশ্লেষণ, ১:৪, ৩:১৯, ৩৩:৭২, ৭:৫৬, ৬৭:২ ও ৪:৮২ আয়াতের আলোকে দায়বদ্ধতা, হিসাব, প্রতিদান, পরিবেশ ও মানব কল্যাণের এক সামগ্রিক গবেষণামূলক পাঠ। এম. লিয়াকত-এর বিশ্লেষণ।";
const EXCERPT_EN = "Translating 'Deen' merely as ritual religion obscures its profound Quranic semantic field. An exhaustive linguistic and systemic inquiry analyzing root semantics (D-Y-N, S-L-M, A-M-N, S-L-H, D-B-R) across Surahs 1:4, 3:19, 33:72, 7:56, 67:2, and the 4:82 criterion — examining accountability, interpersonal justice, ecological stewardship, and ultimate recompense by Md Liakat.";

const PUBLISHED_AT = "2026-09-29T08:20:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের ভাষায় <strong>দীন (دِين)</strong> শব্দটিকে শুধু ‘ধর্ম’ হিসেবে অনুবাদ করলে এর একটি অত্যন্ত গুরুত্বপূর্ণ অর্থক্ষেত্র আড়ালে থেকে যায়। কুরআনের বিভিন্ন আয়াত পাশাপাশি রেখে দেখলে দীন-এর সঙ্গে <strong>দায়বদ্ধতা, প্রতিদান, হিসাব, কর্তব্য এবং জবাবদিহি</strong>-র একটি গভীর সম্পর্ক পাওয়া যায়। মানুষ কি শুধু আল্লাহর কাছে দায়বদ্ধ, নাকি মানুষের প্রতি, সমাজের প্রতি, পৃথিবীর জীবনের প্রতি এবং আল্লাহর দেওয়া সম্পদের প্রতিও দায়বদ্ধ? কুরআনের সামগ্রিক বক্তব্য বলছে: মানুষের কাজ বিচ্ছিন্ন কোনো ব্যক্তিগত বিষয় নয়; তার কর্মের সুদূরপ্রসারী পরিণতি আছে এবং সেই কর্মের হিসাবও আছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআনের ভাষায় <strong>দীন</strong> শব্দটিকে শুধু “ধর্ম” হিসেবে অনুবাদ করলে এর একটি গুরুত্বপূর্ণ অর্থক্ষেত্র আড়ালে থেকে যায়। কুরআনের বিভিন্ন আয়াত পাশাপাশি রেখে দেখলে দীন-এর সঙ্গে <strong>দায়বদ্ধতা, প্রতিদান, হিসাব, কর্তব্য এবং জবাবদিহি</strong>-র একটি গভীর সম্পর্ক পাওয়া যায়।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে মূল প্রশ্ন হলো: মানুষ কি শুধু আল্লাহর কাছে দায়বদ্ধ, নাকি মানুষের প্রতি, সমাজের প্রতি, পৃথিবীর জীবনের প্রতি এবং আল্লাহর দেওয়া সম্পদের প্রতিও দায়বদ্ধ? কুরআনের সামগ্রিক বক্তব্য বলছে, মানুষের কাজ বিচ্ছিন্ন কোনো ব্যক্তিগত বিষয় নয়। তার কর্মের পরিণতি আছে এবং সেই কর্মের হিসাবও আছে।
</p>

<!-- Core Verse 1:4 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ফাতিহা (১:৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দীন ও হিসাব</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    مَٰلِكِ يَوْمِ ٱلدِّينِ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Māliki yawmi ad-dīn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “দায়বদ্ধতার দিনের অধিপতি।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  প্রচলিত অনুবাদে এখানে সাধারণত “বিচার দিনের মালিক” বলা হয়। কিন্তু <strong>دِين (দীন)</strong> শব্দটির কুরআনিক ব্যবহার শুধু “ধর্ম” বা নিছক বিচার অর্থে সীমাবদ্ধ নয়।
</p>

<!-- Linguistic Root Card: Dayn (D-Y-N) -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">ভাষাতাত্ত্বিক বিশ্লেষণ (Root Analysis)</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">د ي ن</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>দাল-ইয়া-নুন (د ي ن)</strong>: এই মূলের সঙ্গে আরবি ভাষায় ঋণ, দেনা, প্রতিদান, হিসাব, কর্তব্য, আনুগত্য ও প্রতিফলনের অর্থক্ষেত্র অবিচ্ছেদ্যভাবে যুক্ত।
  </p>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3 text-center">
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">ঋণ ও দেনা</span>
      <span class="text-[11px] text-muted-foreground">Debt & Obligation</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">প্রতিদান ও হিসাব</span>
      <span class="text-[11px] text-muted-foreground">Reckoning & Return</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">কর্তব্য ও দায়</span>
      <span class="text-[11px] text-muted-foreground">Duty & Responsibility</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">আনুগত্য ও ফল</span>
      <span class="text-[11px] text-muted-foreground">Obedience & Requital</span>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআনেই এই মূলের একটি অত্যন্ত গুরুত্বপূর্ণ ব্যবহার পাওয়া যায়:
</p>

<!-- Core Verse 2:283 Snippet -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
    <span>সূরা আল-বাকারাহ (২:২৮৩) — আমানত ও সাক্ষ্য</span>
    <span class="font-mono text-muted-foreground">حق و أمانة</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    فَلْيُؤَدِّ ٱلَّذِي ٱؤْتُمِنَ أَمَٰنَتَهُۥ وَلَا تَكْتُمُوا۟ ٱلشَّهَٰدَةَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fal-yu'addi alladhī'tumina amānatahu wa-lā taktumu ash-shahādah.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    “যার কাছে আমানত রাখা হয়েছে, সে যেন তার আমানত আদায় করে এবং সাক্ষ্য গোপন করো না।”
  </div>
</div>

<!-- Key Insight Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-base">
    ⚖️
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>নৈতিক কাঠামো:</strong> মানুষের পারস্পরিক সম্পর্কের মধ্যে <strong>অধিকার, আমানত, দায়িত্ব এবং আদায়</strong> একটি মৌলিক নৈতিক কাঠামো তৈরি করে। এ কারণেই দীনকে শুধু কোনো বাহ্যিক ধর্মীয় পরিচয় হিসেবে দেখলে কুরআনের এই বিস্তৃত অর্থক্ষেত্র সংকুচিত হয়ে যায়।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১.</span> দীন কি মানুষের তৈরি কোনো দল-মত?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন এ বিষয়ে একটি দ্ব্যর্থহীন ও মৌলিক পার্থক্য তৈরি করে দেয়:
</p>

<!-- Ayah 3:19 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে ইমরান (৩:১৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দীন হলো ইসলাম</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّ ٱلدِّينَ عِندَ ٱللَّهِ ٱلْإِسْلَٰمُ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Inna ad-dīna ‘indallāhi al-islām.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “নিশ্চয়ই আল্লাহর কাছে দীন হলো ইসলাম।”
  </div>
</div>

<!-- Root Card: S-L-M -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল বিশ্লেষণ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">س ل م</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    এখানে <strong>ٱلْإِسْلَٰم (আল-ইসলাম)</strong> এসেছে <strong>সিন-লাম-মিম (س ل م)</strong> মূল থেকে। এই মূলের অর্থক্ষেত্রে রয়েছে <em>শান্তি, নিরাপত্তা, অক্ষত থাকা এবং সত্যের কাছে পূর্ণ আত্মসমর্পণ</em>-এর ধারণা।
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  তাই ইসলামকে কেবল একটি ঐতিহাসিক সম্প্রদায়ের নাম হিসেবে না দেখে কুরআনের নিজস্ব ভাষায় দেখলে এর সঙ্গে <strong>শান্তি, নিরাপত্তা এবং আল্লাহর বিধানের কাছে আত্মসমর্পণ</strong>-এর সম্পর্ক স্পষ্ট হয়। এর বিপরীতে মানুষ যখন নিজের তৈরি দল, মত, পরিচয় ও বিভাজনকে দীন-এর জায়গায় বসিয়ে দেয়, তখন কুরআন সেটিকে সরাসরি প্রশ্ন করে:
</p>

<!-- Ayah 30:31-32 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আর-রূম (৩০:৩১–৩২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দীনকে বিভক্ত করার নিষেধাজ্ঞা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَلَا تَكُونُوا۟ مِنَ ٱلْمُشْرِكِينَ ۝ مِنَ ٱلَّذِينَ فَرَّقُوا۟ دِينَهُمْ وَكَانُوا۟ شِيَعًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa lā takūnū mina al-mushrikīn. Mina alladhīna farraqū dīnahum wa kānū shiya‘ā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “তোমরা অংশীদার স্থাপনকারীদের অন্তর্ভুক্ত হয়ো না, যারা তাদের দীনকে বিভক্ত করেছে এবং বিভিন্ন দলে পরিণত হয়েছে।”
  </div>
</div>

<!-- 2-Column Comparison Grid: Unity vs Sectarianism -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5">
    <div class="flex items-center gap-2 text-primary font-bold text-sm mb-2">
      <span>🌐 মূল ঐশী দীন (Universal Structure)</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      আল্লাহর নির্ধারিত এক অবিভাজ্য নৈতিক ও আধ্যাত্মিক ব্যবস্থা। এতে মানবজাতি এক স্রষ্টার সামনে দায়বদ্ধ এবং সত্য, ন্যায়বিচার ও শান্তিতে অটল।
    </p>
  </div>
  <div class="p-5 rounded-2xl border border-destructive/30 bg-destructive/5">
    <div class="flex items-center gap-2 text-destructive font-bold text-sm mb-2">
      <span>⚡ মানবীয় খণ্ডন ও দলাদলি (Sectarian Fragmentation)</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      মানুষ যখন দীনকে নিজের দলীয় মতবাদ, গোষ্ঠীস্বার্থ ও লেবেলে খণ্ডিত করে এবং প্রত্যেকে নিজের সংকীর্ণ পরিচয় নিয়ে আত্মতুষ্ট থাকে।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে লক্ষ্য করার মতো বিষয় হলো, <strong>দীনকে বিভক্ত করার</strong> কথা বলা হয়েছে। অর্থাৎ দীন একটি মূল কাঠামো, আর মানুষ সেটিকে নিজেদের দলাদলি ও পরিচয়ে খণ্ডিত করতে পারে।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">২.</span> দায়বদ্ধতার শুরু কোথায়? — কসমিক আমানত
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  দায়বদ্ধতা শুধু মানুষের তৈরি কোনো সামাজিক নীতি নয়। কুরআন মানুষকে তার অস্তিত্বের সঙ্গে সম্পর্কিত দায়িত্বের কথা স্মরণ করিয়ে দেয়।
</p>

<!-- Ayah 33:72 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আহযাব (৩৩:৭২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আমানতের গুরুভার</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    إِنَّا عَرَضْنَا ٱلْأَمَانَةَ عَلَى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱلْجِبَالِ فَأَبَيْنَ أَن يَحْمِلْنَهَا وَأَشْفَقْنَ مِنْهَا وَحَمَلَهَا ٱلْإِنسَٰنُ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Innā ‘araḍnā al-amānata ‘alā as-samāwāti wal-arḍi wal-jibāli fa-abayna an yaḥmilnahā wa-ashfaqna minhā, wa-ḥamalahā al-insān.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “নিশ্চয়ই আমরা আমানত পেশ করেছিলাম আকাশসমূহ, পৃথিবী ও পর্বতমালার কাছে। অতঃপর তারা তা বহন করতে অস্বীকার করল এবং তা থেকে শঙ্কিত হলো; আর মানুষ তা বহন করল।”
  </div>
</div>

<!-- Root Card: A-M-N -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল ব্যবচ্ছেদ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">أ م ن</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    এখানে <strong>أَمَانَة (আমানাহ)</strong> এসেছে <strong>হামযা-মিম-নুন (أ م ن)</strong> মূল থেকে। এর মূল অর্থক্ষেত্রে রয়েছে: <em>নিরাপত্তা, বিশ্বাসযোগ্যতা, নিরাপদ রাখা, আশ্বস্ত হওয়া</em>।
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 flex flex-col sm:flex-row gap-3 items-center">
    <div class="px-3 py-1.5 rounded-lg bg-card border border-border/70 text-xs font-mono font-bold text-primary">
      آمَنُوا (আমানূ) ↔ مُؤْمِن (মুমিন)
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      অতএব আমানত মানে শুধু কারও হাতে কোনো বস্তু তুলে দেওয়া নয়; কোনো দায়িত্বকে নিরাপদভাবে ধারণ করাও এর অন্তর্ভুক্ত। ঈমানকে কেবল মুখে কোনো মতবাদ উচ্চারণ হিসেবে দেখলে শব্দটির বিস্তৃত অর্থক্ষেত্র হারিয়ে যায়।
    </p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৩.</span> একজন মানুষের দায়বদ্ধতা কি শুধু নিজের প্রতি?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন মানুষের সম্পদ ও অধিকারকে নিছক ব্যক্তিগত ইচ্ছার বিষয় বানায়নি।
</p>

<!-- 2-Column Ayahs: 4:29 & 2:83 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Ayah 4:29 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
        <span>সূরা আন-নিসা (৪:২৯)</span>
        <span class="font-mono text-muted-foreground">বাইনাকুম (بَيْنَكُم)</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَٰطِلِ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">Yā ayyuhā alladhīna āmanū lā ta'kulū amwālakum baynakum bil-bāṭil.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “হে যারা নিরাপত্তায় বিশ্বাস স্থাপন করেছ, তোমরা পরস্পরের সম্পদ অন্যায়ভাবে ভক্ষণ করো না।”
    </p>
  </div>

  <!-- Ayah 2:83 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
        <span>সূরা আল-বাকারাহ (২:৮৩)</span>
        <span class="font-mono text-muted-foreground">ইহসান ও হক</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        وَبِٱلْوَٰلِدَيْنِ إِحْسَانًا وَبِذِى ٱلْقُرْبَىٰ وَٱلْيَتَٰمَىٰ وَٱلْمَسَٰكِينِ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">Wa bil-wālidayni iḥsānan wa-bidhī al-qurbā wal-yatāmā wal-masākīn.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “পিতা-মাতার প্রতি উত্তম আচরণ, নিকটজনদের প্রতি, এতিমদের প্রতি এবং অভাবগ্রস্তদের প্রতি...”
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>بَيْنَكُم (বাইনাকুম)</strong> অর্থ “তোমাদের পরস্পরের মধ্যে”। অর্থাৎ দায়িত্বটি ব্যক্তিগত নয়, <strong>পারস্পরিক</strong>। কুরআনের নৈতিক কাঠামো মানুষকে বিচ্ছিন্ন ব্যক্তি হিসেবে দেখে না:
</p>

<!-- 5-Dimensional Responsibility Cards -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card text-center">
    <div class="text-lg mb-1">👨‍👩‍👦</div>
    <h3 class="text-xs font-bold text-primary">পরিবারের প্রতি</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">পিতা-মাতা ও স্বজনদের অধিকার ও ইহসান</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card text-center">
    <div class="text-lg mb-1">🤝</div>
    <h3 class="text-xs font-bold text-primary">নিকটজনের প্রতি</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">প্রতিবেশী ও আত্মীয়তার অটুট বন্ধন</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card text-center">
    <div class="text-lg mb-1">🤲</div>
    <h3 class="text-xs font-bold text-primary">দুর্বলের প্রতি</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">এতিম ও অভাবগ্রস্তদের পাশে দাঁড়ানো</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card text-center">
    <div class="text-lg mb-1">🏛️</div>
    <h3 class="text-xs font-bold text-primary">সমাজের প্রতি</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">ন্যায়বিচার, অর্থনৈতিক সততা ও সাম্য</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card text-center">
    <div class="text-lg mb-1">📜</div>
    <h3 class="text-xs font-bold text-primary">আমানতের প্রতি</h3>
    <p class="text-[11px] font-serif text-muted-foreground mt-1">সাক্ষ্য প্রদান ও প্রতিশ্রুতির পূর্ণ রক্ষা</p>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৪.</span> অক্সিজেন, পানি এবং পৃথিবীর প্রতিও কি দায়বদ্ধতা আছে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন পৃথিবীকে মানুষের সীমাহীন ও দায়িত্বহীন ভোগের বস্তু হিসেবে উপস্থাপন করে না:
</p>

<!-- Ayah 7:56 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ'রাফ (৭:৫৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ইসলাহ বনাম ফাসাদ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَلَا تُفْسِدُوا۟ فِى ٱلْأَرْضِ بَعْدَ إِصْلَٰحِهَا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa lā tufsidū fī al-arḍi ba‘da iṣlāḥihā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “পৃথিবীতে তার সংশোধনের পর বিপর্যয় সৃষ্টি করো না।”
  </div>
</div>

<!-- Root Card: F-S-D -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল বিশ্লেষণ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">ف س د</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>فَسَاد (ফাসাদ)</strong> এসেছে <strong>ফা-সিন-দাল (ف س د)</strong> মূল থেকে। এর অর্থক্ষেত্রের মধ্যে রয়েছে: <em>বিনষ্ট হওয়া, নষ্ট করা, প্রাকৃতিক ভারসাম্য ভেঙে ফেলা, বিপর্যয় বা বিশৃঙ্খলা সৃষ্টি করা</em>।
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  পানি সম্পর্কেও কুরআন ঘোষণা করে:
</p>

<!-- Ayah 21:30 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
    <span>সূরা আল-আম্বিয়া (২১:৩০) — জীবনের উৎস</span>
    <span class="font-mono text-muted-foreground">পানি ও জীবসত্তা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَجَعَلْنَا مِنَ ٱلْمَآءِ كُلَّ شَىْءٍ حَىٍّ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa ja‘alnā mina al-mā'i kulla shay'in ḥayy.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    “আর আমরা পানি থেকে প্রত্যেক জীবন্ত সত্তাকে সৃষ্টি করেছি।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  পানি তাই শুধু একটি সাধারণ ভোগ্য সম্পদ নয়—বরং জীবনধারণের মৌলিক উপাদান। এখান থেকে একটি অনিবার্য যৌক্তিক প্রশ্ন সামনে আসে: যে জীবনব্যবস্থায় মানুষের মধ্যে পারস্পরিক দায়বদ্ধতা আছে, সেখানে জীবনধারণের মৌলিক উপাদানগুলোর অপচয় ও ধ্বংসের প্রতিও কি দায়বদ্ধতা থাকবে না? কুরআনের <strong>ইসলাহ (সংশোধন/ভারসাম্য)</strong> ও <strong>ফাসাদ (বিপর্যয়)</strong>-এর ধারণা এই প্রশ্নকে কেন্দ্রীয় নৈতিক প্রশ্নে রূপান্তরিত করে।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৫.</span> দায়বদ্ধতার চূড়ান্ত প্রকাশ: প্রতিদান ও বাস্তবায়ন
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  দীন-এর অর্থক্ষেত্রের সবচেয়ে গুরুত্বপূর্ণ দিকগুলোর একটি হলো <strong>প্রতিদান ও হিসাব</strong>।
</p>

<!-- Ayah 98:5 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
    <span>সূরা আল-বাইয়্যিনাহ (৯৮:৫)</span>
    <span class="font-mono text-muted-foreground">মুখলিসীনা লাহুদ্দীন</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَمَآ أُمِرُوٓا۟ إِلَّا لِيَعْبُدُوا۟ ٱللَّهَ مُخْلِصِينَ لَهُ ٱلدِّينَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa mā umirū illā li-ya‘budū Allāha mukhliṣīna lahu ad-dīn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “তাদেরকে এ ছাড়া নির্দেশ দেওয়া হয়নি যে তারা আল্লাহর প্রতি নিজেদের আনুগত্যকে একনিষ্ঠ রেখে তাঁর জন্য দীনকে নিবেদিত করবে।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>لَهُ ٱلدِّينَ (লাহুদ্দীন)</strong>-কে কেবল “ধর্ম পালন” হিসেবে সীমাবদ্ধ করলে শব্দটির প্রতিদান, দায় এবং জবাবদিহির অর্থক্ষেত্র আড়ালে পড়ে। আবার কুরআন যখন বলে <strong>مَالِكِ يَوْمِ الدِّينِ</strong> (দায়বদ্ধতার দিনের অধিপতি), তখন এই অর্থটি সূরা মুলক ৬৭:২-এর সাথে মেলালে বিষয়টি আরও স্পষ্ট হয়ে ওঠে:
</p>

<!-- Ayah 67:2 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মুলক (৬৭:২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">জীবন ও মৃত্যুর উদ্দেশ্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ٱلَّذِى خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Alladhī khalaqa al-mawta wal-ḥayāta li-yabluwakum ayyukum aḥsanu ‘amalā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “যিনি মৃত্যু ও জীবন সৃষ্টি করেছেন, যাতে তোমাদের প্রকাশিত হয়, তোমাদের মধ্যে কর্মে কে অধিক উত্তম।”
  </div>
</div>

<!-- Deep Theological Clarification Box -->
<div class="my-6 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30">
  <div class="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm mb-2">
    <span>💡 لِيَبْلُوَكُمْ (লিয়াবলুওয়াকুম)-এর তাৎপর্য ও ৪:৮২ ফিল্টার</span>
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    এখানে <strong>لِيَبْلُوَكُمْ</strong>-কে সরাসরি “যাতে তিনি তোমাদের পরীক্ষা করেন” বলা হলে আল্লাহর সর্বজ্ঞতা সম্পর্কে প্রশ্ন তৈরি হতে পারে; কারণ কুরআন অন্যত্র দ্ব্যর্থহীনভাবে বলে: <strong>وَٱللَّهُ بِكُلِّ شَىْءٍ عَلِيمٌ</strong> (“আল্লাহ প্রত্যেক বিষয়ে সর্বজ্ঞ”)।<br><br>
    অতএব ৬৭:২-এর <strong>يَبْلُو</strong>-কে এমন অর্থে নেওয়া অধিক সামঞ্জস্যপূর্ণ যেখানে মানুষের কর্মের <strong>প্রকাশ, উদ্ঘাটন ও বাস্তব রূপায়ন</strong> সামনে আসে। অর্থাৎ মানুষ কী করবে তা জানার জন্য আল্লাহর কোনো পরীক্ষার প্রয়োজন নেই; বরং মানুষের কর্ম তার নিজের বাস্তবতায় প্রকাশিত হয় এবং সেই প্রকাশ্য কর্মের ভিত্তিতেই প্রতিদানের ন্যায্যতা অকাট্যভাবে প্রতিষ্ঠিত হয়। এটি ৪:৮২-এর অবৈপরীত্য নীতির সঙ্গে সামঞ্জস্যপূর্ণ এক গভীর পাঠ।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৬.</span> কর্মই কি দায়বদ্ধতার ভিত্তি?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন অত্যন্ত সরাসরি বলে: মানুষের দায়বদ্ধতা কেবল কোনো পারিভাষিক বা বংশীয় পরিচয়ের ওপর প্রতিষ্ঠিত নয়; তার <strong>বাস্তব কর্ম</strong>-ই মূল ভিত্তি।
</p>

<!-- Root Card: A-M-L -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল বিশ্লেষণ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">ع م ل</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>عَمَل (‘আমাল)</strong> এসেছে <strong>‘আইন-মিম-লাম (ع م ل)</strong> মূল থেকে। এর অর্থ: <em>কাজ করা, বাস্তব কার্য সম্পাদন করা, কার্যকরী পদক্ষেপ</em>।
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই কারণেই কুরআনে বারবার একটি অটুট যুগল কাঠামো ফিরে আসে:
</p>

<!-- Pair Structure Callout -->
<div class="my-6 p-6 rounded-2xl border border-primary/30 bg-card text-center shadow-xs">
  <span class="font-arabic text-2xl sm:text-3xl text-primary font-bold block mb-2" dir="rtl">
    ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ
  </span>
  <p class="text-xs sm:text-sm font-mono text-muted-foreground italic">Āmanū wa ‘amilū aṣ-ṣāliḥāt</p>
  <p class="text-sm sm:text-base font-serif text-foreground/90 font-medium mt-3">
    “যারা নিরাপত্তায় বিশ্বাস স্থাপন করেছে এবং সৎ/সংশোধনমূলক কাজ করেছে।”
  </p>
</div>

<!-- Root Card: S-L-H -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল বিশ্লেষণ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">ص ل ح</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    এখানে <strong>صَٰلِحَٰت (সালিহাত)</strong> এসেছে <strong>সাদ-লাম-হা (ص ل ح)</strong> মূল থেকে। এর অর্থক্ষেত্র: <em>সঠিক হওয়া, সংশোধিত হওয়া, উপযোগী, উপযুক্ত ও কল্যাণকর হওয়া</em>।<br><br>
    তাই <strong>‘আমালুস সালিহাত</strong> কেবল গতানুগতিক আনুষ্ঠানিক আচার নয়। কুরআনিক অর্থক্ষেত্রে এটি এমন বাস্তব কর্মের দিকে নির্দেশ করে যা সমাজে সংশোধন, সৃষ্টির কল্যাণ ও সঠিক ভারসাম্য বজায় রাখার সঙ্গে সম্পর্কিত।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৭.</span> ইসলাম: দায়বদ্ধতার পরিণত শান্তিময় অবস্থান
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে আবারও <strong>ইসলাম</strong> শব্দটি স্বমহিমায় দৃশ্যমান হয়:
</p>

<!-- 2-Column Ayahs: 3:85 & 2:208 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Ayah 3:85 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
        <span>সূরা আলে ইমরান (৩:৮৫)</span>
        <span class="font-mono text-muted-foreground">ইসলাম ছাড়া গ্রহণীয় নয়</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        وَمَن يَبْتَغِ غَيْرَ ٱلْإِسْلَٰمِ دِينًا فَلَن يُقْبَلَ مِنْهُ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">Wa man yabtaghi ghayra al-islāmi dīnan falan yuqbala minhu.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “আর যে ইসলাম ছাড়া অন্য কোনো দীন অনুসন্ধান করে, তার কাছ থেকে তা গ্রহণ করা হবে না।”
    </p>
  </div>

  <!-- Ayah 2:208 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs border-b border-border/50 pb-2">
        <span>সূরা আল-বাকারাহ (২:২০৮)</span>
        <span class="font-mono text-muted-foreground">আস-সিলম (ٱلسِّلْم)</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱدْخُلُوا۟ فِى ٱلسِّلْمِ كَآفَّةً
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">Yā ayyuhā alladhīna āmanū udkhulū fī as-silmi kāffah.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “হে যারা নিরাপত্তায় বিশ্বাস স্থাপন করেছ, তোমরা পূর্ণভাবে শান্তি-নিরাপত্তার মধ্যে প্রবেশ করো।”
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  <strong>ٱلسِّلْم (আস-সিলম)</strong>-এর মূলও <strong>س ل م</strong>। এখানে ইসলামকে কেবল একটি ঐতিহাসিক দলীয় পরিচয় হিসেবে নয়, বরং একটি <strong>পরিপূর্ণ জীবনধারার শান্তিময় ও সুরক্ষিত অবস্থা</strong> হিসেবে পড়ার সুস্পষ্ট ভাষাতাত্ত্বিক ভিত্তি পাওয়া যায়।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৮.</span> নবী-রাসূলদের আহ্বানে কি একই দীন ছিল?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন দ্ব্যর্থহীনভাবে ঘোষণা করে যে যুগে যুগে সকল নবী-রাসূল একই অবিভাজ্য দীন নিয়ে এসেছিলেন:
</p>

<!-- Ayah 42:13 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আশ-শূরা (৪২:১৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দীনের ধারাবাহিকতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    شَرَعَ لَكُم مِّنَ ٱلدِّينِ مَا وَصَّىٰ بِهِۦ نُوحًا وَٱلَّذِىٓ أَوْحَيْنَآ إِلَيْكَ وَمَا وَصَّيْنَا بِهِۦٓ إِبْرَٰهِيمَ وَمُوسَىٰ وَعِيسَىٰٓ ۖ أَنْ أَقِيمُوا۟ ٱلدِّينَ وَلَا تَتَفَرَّقُوا۟ فِيهِ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Shara‘a lakum mina ad-dīni mā waṣṣā bihi Nūḥan walladhī awḥaynā ilayka wa mā waṣṣaynā bihi Ibrāhīma wa Mūsā wa ‘Īsā, an aqīmū ad-dīna wa lā tatafarraqū fīh.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “তিনি তোমাদের জন্য দীন-এর সেই বিধানই নির্ধারণ করেছেন, যার নির্দেশ তিনি নূহকে দিয়েছিলেন এবং যা আমরা তোমার প্রতি প্রত্যাদেশ করেছি, আর যার নির্দেশ আমরা ইব্রাহীম, মূসা ও ঈসাকে দিয়েছিলাম—এই মর্মে যে: তোমরা দীনকে প্রতিষ্ঠিত করো এবং এতে বিভক্ত হয়ো না।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  নবী-রাসূলদের আহ্বানের মূল লক্ষ্য নতুন নতুন ধর্ম বা ফেরকা তৈরি করা ছিল না। কুরআনের ভাষায় <strong>দীন একটি অবিচ্ছিন্ন ধারাবাহিক কাঠামো</strong>। মানুষের তৈরি বিভাজন ও দলবাজি এসেছে পরবর্তীতে।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৯.</span> ৫:৩ এবং পূর্ণতার প্রশ্ন
</h2>

<!-- Ayah 5:3 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মায়িদাহ (৫:৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কামাল ও তামাম</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    ٱلْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِى وَرَضِيتُ لَكُمُ ٱلْإِسْلَٰمَ دِينًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Al-yawma akmaltu lakum dīnakum wa-atmamtu ‘alaykum ni‘matī wa-raḍītu lakumu al-islāma dīnā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “আজ আমি তোমাদের জন্য তোমাদের দীনকে পূর্ণাঙ্গ করেছি, তোমাদের ওপর আমার নিয়ামত সম্পূর্ণ করেছি এবং ইসলামকে তোমাদের জন্য দীন হিসেবে গ্রহণ করেছি।”
  </div>
</div>

<!-- 2-Root Analysis: K-M-L & T-M-M -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-secondary/20">
    <div class="flex items-center justify-between mb-1.5">
      <span class="text-xs font-bold text-primary">ك م ل (কাফ-মিম-লাম)</span>
      <span class="font-arabic text-sm text-foreground">أَكْمَلْتُ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      পূর্ণ করা, সমগ্রতা দেওয়া, কাঠামোগতভাবে কোনো ঘাটতি না রাখা।
    </p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-secondary/20">
    <div class="flex items-center justify-between mb-1.5">
      <span class="text-xs font-bold text-primary">ت م م (তা-মিম-মিম)</span>
      <span class="font-arabic text-sm text-foreground">أَتْمَمْتُ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      সম্পূর্ণ করা, সর্বোচ্চ পূর্ণতা ও পরিণতি পর্যন্ত পৌঁছে দেওয়া।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  একই আয়াতে <strong>দীন</strong> এবং <strong>ইসলাম</strong> পাশাপাশি এসেছে। তাই দীনকে শুধু “একটি ধর্মীয় সম্প্রদায়ের সামাজিক পরিচয়” হিসেবে সীমাবদ্ধ করা কুরআনের এই গভীর ভাষাতাত্ত্বিক সম্পর্ককে ধারণ করতে পারে না।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১০.</span> ৪:৮২ — পুরো আলোচনার পরীক্ষার মানদণ্ড
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  শেষ পর্যন্ত আমাদের যেকোনো দীন-সংক্রান্ত ধারণাকে কুরআনের ভেতরেই যাচাই করতে হবে:
</p>

<!-- Ayah 4:82 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাদাব্বুর ও অবৈপরীত্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخْتِلَٰفًا كَثِيرًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Afalā yatadabbarūna al-qur'āna, wa-law kāna min ‘indi ghayrillāhi lawajadū fīhi ikhtilāfan kathīrā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তা করে না? আর এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু অসামঞ্জস্য খুঁজে পেত।”
  </div>
</div>

<!-- Root Card: D-B-R -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল বিশ্লেষণ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">د ب ر</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>يَتَدَبَّرُونَ (ইয়াতাদাব্বারূন)</strong> এসেছে <strong>দাল-বা-রা (د ب ر)</strong> মূল থেকে। এর অর্থক্ষেত্র: <em>কোনো বিষয়ের শেষ পরিণতি, পশ্চাৎদিক, কার্যকারণ ও দূরবর্তী অন্তর্নিহিত ফল নিয়ে গভীরভাবে পর্যালোচনা করা</em>।
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  তাই একটি আয়াতকে বিচ্ছিন্নভাবে ধরে দীনের অর্থ নির্ধারণ করা যথেষ্ট নয়। <strong>দাল-ইয়া-নুন (دِين)</strong> কোথায় কীভাবে ব্যবহৃত হয়েছে, <strong>সিন-লাম-মিম (إِسْلَام)</strong> কীভাবে এসেছে, <strong>হামযা-মিম-নুন (آمَنُوا)</strong> এবং <strong>সাদ-লাম-হা (عَمِلُوا الصَّالِحَاتِ)</strong> কেন অবিচ্ছেদ্য যুগল হিসেবে এসেছে, এবং <strong>يَوْمِ الدِّينِ</strong> কেন হিসাব ও প্রতিদানের চূড়ান্ত কেন্দ্রবিন্দু—এসবকে একটি সমন্বিত নেটওয়ার্কে দেখতে হবে।
</p>

<!-- Grand Summary Box -->
<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 shadow-sm">
  <div class="text-center mb-6">
    <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/30 uppercase tracking-wider">
      গবেষণামূলক সিদ্ধান্ত
    </span>
    <h3 class="text-xl sm:text-2xl font-bold font-serif text-foreground mt-3">
      তাহলে দীন কী?
    </h3>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed mb-6 text-center">
    “দীন হলো আল্লাহ-নির্ধারিত এমন একটি দায়বদ্ধতা ও জবাবদিহির পূর্ণাঙ্গ কাঠামো, যার মধ্যে মানুষের বিশ্বাস, কর্ম, পারস্পরিক অধিকার, আমানত, সামাজিক দায়িত্ব এবং কর্মের প্রতিদান পরস্পরের সঙ্গে অবিচ্ছেদ্যভাবে যুক্ত।”
  </blockquote>

  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed text-center mb-6">
    এখানে “দায়বদ্ধতা” শব্দটি <strong>دِين</strong>-এর সম্পূর্ণ অভিধানগত প্রতিশব্দ নয়; বরং এটি কুরআনের সামগ্রিক ব্যবহারের আলোকে পাওয়া একটি <strong>অর্থগত প্রাণকেন্দ্র</strong>। এই দায়বদ্ধতার পরিধি বিস্তৃত:
  </p>

  <!-- 8-Point Comprehensive Matrix -->
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center my-4">
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">১. পরিবারের প্রতি</span>
      <span class="text-[11px] text-muted-foreground">ইহসান ও অধিকার</span>
    </div>
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">২. দুর্বলের প্রতি</span>
      <span class="text-[11px] text-muted-foreground">এতিম ও অভাবগ্রস্ত</span>
    </div>
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">৩. সমাজের প্রতি</span>
      <span class="text-[11px] text-muted-foreground">সাম্য ও ন্যায়বিচার</span>
    </div>
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">৪. অন্যের হকের প্রতি</span>
      <span class="text-[11px] text-muted-foreground">সম্পদের নিরাপত্তা</span>
    </div>
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">৫. আমানতের প্রতি</span>
      <span class="text-[11px] text-muted-foreground">আদায় ও সত্য সাক্ষ্য</span>
    </div>
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">৬. প্রকৃতির প্রতি</span>
      <span class="text-[11px] text-muted-foreground">পানি ও পরিবেশ রক্ষা</span>
    </div>
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">৭. জীবনের প্রতি</span>
      <span class="text-[11px] text-muted-foreground">ইসলাহ ও ভারসাম্য</span>
    </div>
    <div class="p-3 rounded-xl bg-secondary/30 border border-border/70">
      <span class="block text-primary font-bold text-xs sm:text-sm">৮. স্রষ্টার প্রতি</span>
      <span class="text-[11px] text-muted-foreground">একনিষ্ঠ আনুগত্য</span>
    </div>
  </div>

  <div class="mt-6 pt-5 border-t border-border/60 text-center">
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
      তাই <strong>مَالِكِ يَوْمِ الدِّينِ</strong> শুধু প্রথাগত “বিচার দিনের মালিক” বলেই শেষ হয়ে যায় না। এর গভীরে রয়েছে মানুষের কাজের <strong>হিসাব, দায়, প্রতিদান ও জবাবদিহির এক অটল ও নিখুঁত ব্যবস্থা</strong>।
    </p>
    <div class="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs font-semibold">
      <span class="px-3 py-1 rounded-full bg-primary/10 text-primary">آمَنُوا (নিরাপত্তা ও বিশ্বাস)</span>
      <span>➔</span>
      <span class="px-3 py-1 rounded-full bg-primary/10 text-primary">عَمِلُوا الصَّالِحَاتِ (সংশোধনমূলক কর্ম)</span>
      <span>➔</span>
      <span class="px-3 py-1 rounded-full bg-primary/10 text-primary">الإسلام (শান্তিময় পরিণতি)</span>
    </div>
  </div>
</div>

<div class="my-6 text-center">
  <span class="font-arabic text-2xl text-primary font-bold block" dir="rtl">
    أَنْ أَقِيمُوا۟ ٱلدِّينَ وَلَا تَتَفَرَّقُوا۟ فِيهِ
  </span>
  <p class="text-xs font-mono text-muted-foreground italic mt-1">An aqīmū ad-dīna wa-lā tatafarraqū fīh.</p>
  <p class="text-sm font-serif font-bold text-foreground mt-2">
    “দীনকে প্রতিষ্ঠিত করো এবং এতে বিভক্ত হয়ো না।” — সূরা আশ-শূরা (৪২:১৩)
  </p>
  <p class="text-xs font-serif text-muted-foreground mt-3 max-w-lg mx-auto">
    ৪:৮২-এর মানদণ্ডে যে অর্থ কুরআনের সব সংশ্লিষ্ট আয়াতের সঙ্গে সামগ্রিকভাবে সামঞ্জস্যপূর্ণ থাকে, একমাত্র সেটিই সত্যানুসন্ধিৎসু গবেষকের কাছে গ্রহণযোগ্য।
  </p>
</div>
`;

const CONTENT_EN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “Translating the Quranic word <strong>Deen (دِين)</strong> merely as 'religion' obscures an exceptionally profound dimension of its semantic field. A holistic examination across multiple verses reveals that Deen is deeply intertwined with <strong>accountability, recompense, reckoning, moral duty, and absolute responsibility</strong>. Are human beings accountable only to the Creator, or also to other human beings, to society, to earthly life, and to the ecological trust bestowed upon them? The overarching Quranic discourse affirms that human action is never an isolated individual affair; all actions carry enduring consequences and are subject to precise reckoning.”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Translating the Quranic term <strong>Deen</strong> exclusively as “religion” conceals its core operational meaning. When verses across the Quran are cross-examined, Deen emerges as a comprehensive architecture of <strong>moral obligation, societal responsibility, mutual accountability, and ultimate requital</strong>.
</p>

<!-- Core Verse 1:4 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Fatihah (1:4)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Deen & Reckoning</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    مَٰلِكِ يَوْمِ ٱلدِّينِ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Māliki yawmi ad-dīn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “Sovereign of the Day of Accountability and Requital.”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  While conventionally rendered as “Master of the Day of Judgment,” the semantic breadth of <strong>دِين (Deen)</strong> in Quranic usage is far deeper than a mere court trial or ritualistic confession.
</p>

<!-- Linguistic Root Card: D-Y-N -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">Root Linguistics</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">د ي ن</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>Dāl-Yā-Nūn (د ي ن)</strong>: In Classical Arabic, this root is intrinsically anchored to concepts of debt, obligation, reckoning, recompense, obedience, and reciprocal return.
  </p>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3 text-center">
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">Debt & Obligation</span>
      <span class="text-[11px] text-muted-foreground">Dayn (دَيْن)</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">Reckoning & Audit</span>
      <span class="text-[11px] text-muted-foreground">Ḥisāb (حِسَاب)</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">Moral Duty</span>
      <span class="text-[11px] text-muted-foreground">Wājib & Mas’ūliyyah</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">Requital & Return</span>
      <span class="text-[11px] text-muted-foreground">Jazā’ (جَزَاء)</span>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  The Quran demonstrates this practical reality directly in Surah Al-Baqarah (2:283): <em>“Let him who is entrusted discharge his trust (amānah), and do not conceal testimony.”</em> Rights, trusts, duties, and faithful discharge establish an unbreakable moral framework. Confining Deen to personal religious identity severely truncates this scope.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">1.</span> Is Deen a Human-Constructed Sectarian Label?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Quran establishes an essential boundary:
</p>

<!-- Ayah 3:19 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Ali 'Imran (3:19)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Deen with Allah is Islam</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّ ٱلدِّينَ عِندَ ٱللَّهِ ٱلْإِسْلَٰمُ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Inna ad-dīna ‘indallāhi al-islām.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “Indeed, the Deen in the sight of Allah is Al-Islam.”
  </div>
</div>

<!-- Root S-L-M Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">Root Linguistics</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">س ل م</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>Al-Islam (ٱلْإِسْلَٰم)</strong> derives from <strong>Sīn-Lām-Mīm (س ل م)</strong>, signifying peace, security, soundness, wholeness, and voluntary surrender to divine balance.
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Rather than an exclusive historical tribe, Islam in the Quran represents an ongoing state of peace and submission to divine truth. Conversely, when humans substitute their own factions and sectarian dogmas for Deen, the Quran rebukes them:
</p>

<!-- Ayah 30:31-32 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Ar-Rum (30:31–32)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Prohibition of Dividing Deen</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَلَا تَكُونُوا۟ مِنَ ٱلْمُشْرِكِينَ ۝ مِنَ ٱلَّذِينَ فَرَّقُوا۟ دِينَهُمْ وَكَانُوا۟ شِيَعًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa lā takūnū mina al-mushrikīn. Mina alladhīna farraqū dīnahum wa kānū shiya‘ā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “And do not be of the associators — of those who have divided their Deen and become factions.”
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">2.</span> Where Does Accountability Originate? — The Primordial Trust
</h2>

<!-- Ayah 33:72 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Ahzab (33:72)
    </span>
    <span class="text-xs text-muted-foreground font-mono">The Cosmic Trust</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    إِنَّا عَرَضْنَا ٱلْأَمَانَةَ عَلَى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱلْجِبَالِ فَأَبَيْنَ أَن يَحْمِلْنَهَا وَأَشْفَقْنَ مِنْهَا وَحَمَلَهَا ٱلْإِنسَٰنُ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Innā ‘araḍnā al-amānata ‘alā as-samāwāti wal-arḍi wal-jibāli fa-abayna an yaḥmilnahā...
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “Indeed, We offered the Trust (Amānah) to the heavens and the earth and the mountains, but they refused to bear it and feared it; but man bore it.”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  <strong>Amānah (أَمَانَة)</strong>, from root <strong>A-M-N (أ م ن)</strong>, denotes safety, credibility, and conscientious custodianship. It shares its root with <strong>Mu'min (মুমিন / believer)</strong>. Faith is thus not merely ideological assent; it is an active commitment to uphold security and moral trust.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">3.</span> Is Accountability Merely Self-Centric?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  In Surah An-Nisa (4:29), the prohibition <em>“Do not consume each other’s wealth unjustly among yourselves (baynakum)”</em> emphasizes the reciprocal nature of moral responsibility. In Surah Al-Baqarah (2:83), kindness and concrete duty extend across parents, kin, orphans, the needy, and the wider social ecosystem.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">4.</span> Ecological Accountability: Stewardship of Earth & Water
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Quran forbids environmental degradation in Surah Al-A'raf (7:56): <em>“And cause not corruption (fasād) upon the earth after its reformation (iṣlāḥ).”</em> The root <strong>F-S-D (ف س د)</strong> denotes disruption of natural equilibrium. In Surah Al-Anbiya (21:30), Allah declares: <em>“And We made from water every living thing.”</em> Water and biosphere integrity are not disposable commodities, but life-giving trusts for which humanity is collectively answerable.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">5.</span> Ultimate Manifestation: Reckoning & Surah Al-Mulk 67:2
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Surah Al-Mulk (67:2) states: <em>“[He] who created death and life to manifest which of you is best in conduct (ayyukum aḥsanu ‘amalā).”</em> Given that Allah is eternally All-Knowing (4:82 criterion), <em>yabluwakum</em> is not for God to discover new information, but for human choices to be openly demonstrated and realized in history, establishing the irrefutable justice of ultimate requital.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">6.</span> Action as the Foundation: 'Amal al-Salihat
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The repetitive Quranic pairing <em>“Those who attained security (āmanū) and enacted restorative, righteous deeds (‘amilū aṣ-ṣāliḥāt)”</em> links faith with root <strong>S-L-H (ص ل ح)</strong>: restoration, constructive benefit, and ethical rectification.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">7.</span> Unbroken Prophetic Continuum (42:13)
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Surah Ash-Shura (42:13) reminds us that Noah, Abraham, Moses, Jesus, and Muhammad (peace be upon them) were entrusted with the identical core Deen: <em>“Establish the Deen and do not be divided therein.”</em> Sectarian divisions arose only when humans splintered this unitary trust.
</p>

<!-- Grand Conclusion Box -->
<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm">
  <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/30 uppercase tracking-wider">
    Research Synthesis
  </span>
  <h3 class="text-xl sm:text-2xl font-bold font-serif text-foreground mt-3 mb-4">
    What Then is Deen?
  </h3>
  <blockquote class="p-4 sm:p-5 rounded-xl bg-card border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed mb-4">
    “Deen is the divine overarching framework of accountability wherein faith, moral action, interpersonal justice, ecological stewardship, and ultimate requital are inextricably unified.”
  </blockquote>
  <p class="text-xs sm:text-sm font-serif text-muted-foreground mt-2">
    Guided by the criterion of 4:82, the true meaning of the Quranic text is that which harmonizes flawlessly with the totality of divine revelation.
  </p>
</div>
`;

async function main() {
  console.log("==================================================");
  console.log("🚀 PUBLISHING ARTICLE: " + TITLE_BN);
  console.log("==================================================");

  const author = {
    id: AUTHOR_ID,
    name_bn: "এম. লিয়াকত",
    name_en: "Md Liakat",
    bio_bn: "পার্থিব জীবনে কর্মব্যস্ত আর আত্মিক জীবনে 'মুফলিহুন' বা সফলতার সন্ধানী। পেশাগত দায়িত্ব পালনের পাশাপাশি রাতের নীরবতায় মহান স্রষ্টার সান্নিধ্য ও প্রার্থনায় প্রশান্তি খোঁজার এক সাধারণ পথিক।",
    bio_en: "Busy with worldly duties by day, and a seeker of ultimate success as a 'Muflihun' by night. A simple traveler who balances professional responsibilities with finding peace through prayer and closeness to the Almighty in the silence of the night.",
    image_url: "https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg"
  };

  const primaryCategory = {
    id: CATEGORY_QURANIC_ID,
    name_bn: "কুরআনিক",
    name_en: "Quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
    sort_order: 2,
    is_restricted: false,
    show_in_menu: true
  };

  const researchCategory = {
    id: CATEGORY_RESEARCH_ID,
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
    "দীন",
    "ইসলাম",
    "দায়বদ্ধতা",
    "হিসাব",
    "আমানত",
    "সালিহাত",
    "১:৪",
    "এম. লিয়াকত"
  ];

  const newArticleData = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    content_bn: CONTENT_BN,
    content_en: CONTENT_EN,
    cover_image_url: null,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    categories: [primaryCategory, researchCategory],
    tags: tags,
    author: author,
    category: primaryCategory
  };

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
    tags: tags,
    author: author,
    category: primaryCategory
  };

  // 1. Update src/lib/staticArticlesData.ts
  console.log("1. Updating src/lib/staticArticlesData.ts...");
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  if (dataContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesData.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    dataContent = dataContent.replace(regex, JSON.stringify(newArticleData, null, 2) + ',');
  } else {
    const target = 'export const STATIC_ARTICLES: StaticArticle[] = [';
    dataContent = dataContent.replace(target, `${target}\n  ${JSON.stringify(newArticleData, null, 2)},`);
  }
  fs.writeFileSync(dataPath, dataContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");

  // 2. Update src/lib/staticArticlesMeta.ts
  console.log("2. Updating src/lib/staticArticlesMeta.ts...");
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  if (metaContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesMeta.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    metaContent = metaContent.replace(regex, JSON.stringify(newArticleMeta, null, 2) + ',');
  } else {
    const target = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
    metaContent = metaContent.replace(target, `${target}\n  ${JSON.stringify(newArticleMeta, null, 2)},`);
  }
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesMeta.ts successfully.");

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
    console.log("✅ Added to src/lib/allArticlesNav.ts successfully.");
  } else {
    console.log("Article already in allArticlesNav.ts.");
  }

  // 4. Create SQL migration file
  console.log("4. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20260929082000_insert_deen_accountability_framework.sql');
  const sql = `-- Migration: Insert Rich Text Article: deen-religion-or-comprehensive-framework-of-accountability
INSERT INTO articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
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
  ${JSON.stringify(CONTENT_EN)},
  true,
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY['কুরআনিক', 'গবেষণা', 'দীন', 'ইসলাম', 'দায়বদ্ধতা', 'হিসাব', 'আমানত', 'সালিহাত', '১:৪', 'এম. লিয়াকত']
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  updated_at = NOW();
`;

  fs.writeFileSync(migrationPath, sql, 'utf8');
  console.log("✅ Generated migration file: " + migrationPath);

  // 5. Direct Supabase Upsert
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      console.log('5. Syncing to remote Supabase articles table...');
      const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

      const dbPayload = {
        id: ARTICLE_ID,
        slug: SLUG,
        title_bn: TITLE_BN,
        title_en: TITLE_EN,
        excerpt_bn: EXCERPT_BN,
        excerpt_en: EXCERPT_EN,
        content_bn: CONTENT_BN,
        content_en: CONTENT_EN,
        cover_image_url: null,
        published: true,
        published_at: PUBLISHED_AT,
        created_at: PUBLISHED_AT,
        updated_at: PUBLISHED_AT,
        author_id: AUTHOR_ID,
        category_id: CATEGORY_QURANIC_ID,
        tags: tags
      };

      const { data, error } = await supabase.from('articles').upsert(dbPayload, { onConflict: 'id' });
      if (error) {
        console.warn('⚠️ Supabase upsert note (RLS/key):', error.message);
      } else {
        console.log('✅ Successfully synced to Supabase articles table!');
      }
    } catch (e) {
      console.warn('⚠️ Supabase sync exception:', e.message);
    }
  }

  console.log("🎉 Complete! Article " + SLUG + " successfully registered.");
}

main().catch(console.error);

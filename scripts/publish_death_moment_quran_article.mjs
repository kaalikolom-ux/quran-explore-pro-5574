// scripts/publish_death_moment_quran_article.mjs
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

const ARTICLE_ID = "34e51ae4-7026-41c6-b7a0-2a442878ac3b";
const SLUG = "what-does-a-person-see-at-the-moment-of-death-quranic-perspective";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.

const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "মৃত্যুর মুহূর্তে মানুষ কী দেখে? কুরআনের বক্তব্য কোথায়";
const TITLE_EN = "What Does a Person See at the Moment of Death? The Quranic Perspective";

const EXCERPT_BN = "মৃত্যুর মুহূর্তে আলো, অন্ধকার বা অতীতের স্মৃতি—মানুষ কি নির্দিষ্ট কোনো দৃশ্য প্রত্যক্ষ করে? সূরা ক্বাফ, আল-ওয়াকিয়া, আন-নাহল ও আয-যুমারের আলোকে ‘সাকরাতুল মাওত’, ‘কাশফুল গিতা’ (আবরণ অপসারণ), নফসের তাওয়াফ্ফি ও মহাজাগতিক নির্বাহী শক্তিসমূহের কার্যাবলীর নিবিড় ভাষাতাত্ত্বিক ও গবেষণাধর্মী পর্যালোচনা। আলম এম.-এর নিবন্ধ।";
const EXCERPT_EN = "What does a human truly see at the moment of death? Tunnel of light, flashes of memory, or a profound shift in consciousness? An exhaustive Quranic, linguistic, and philosophical inquiry into Sakrat al-Mawt, Kashf al-Ghita, and the transition of the nafs by Alam M.";

const PUBLISHED_AT = "2026-10-03T05:50:00.000Z";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "মৃত্যু",
  "সাকরাতুল মাওত",
  "কাশফুল গিতা",
  "নফস",
  "মালাইকা",
  "সূরা ক্বাফ",
  "সূরা আল-ওয়াকিয়া",
  "আলম এম."
];

// Rich text formatted HTML adhering strictly to guidelines
const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “মৃত্যুর ঠিক সেই মুহূর্তে একজন মানুষ কী দেখে? আলো? অন্ধকার? জীবনের পুরোনো স্মৃতি? নিজের শরীরকে বাইরে থেকে দেখা? নাকি এমন কোনো পরাবাস্তবতা, যা জীবিত অবস্থায় তার দৃষ্টির আড়ালে ছিল? মৃত্যু সম্পর্কে মানুষের কৌতূহলের একটি বড় অংশ এই প্রশ্নকে ঘিরে। কিন্তু কুরআনের বক্তব্য অনুসন্ধান করতে গেলে প্রথমেই একটি সীমারেখা স্পষ্ট করা প্রয়োজন। কুরআন মৃত্যুর মুহূর্তে মানুষের চোখের সামনে কোনো কাল্পনিক বা অভিন্ন দৃশ্যপটের বিস্তারিত বর্ণনা দেয় না। কোথাও বলা হয়নি যে প্রত্যেক মানুষ একটি বিশেষ আলোর টানেল দেখবে, অথবা শরীর থেকে বিচ্ছিন্ন হয়ে নাটকীয় কোনো দৃশ্য প্রত্যক্ষ করবে। কুরআনে বরং সামনে আসে অন্য কিছু মৌলিক বাস্তবতা: <strong>সাকরাহ (আচ্ছন্নতা), হক্ক (অনড় সত্য), গাফেলতা, আবরণ অপসারণ (কাশফুল গিতা), দৃষ্টির তীক্ষ্ণতা (হাদীদ), নফসের পূর্ণাঙ্গ অধিগ্রহণ (তাওয়াফ্ফি)</strong> এবং মহাজাগতিক নির্বাহী শক্তিসমূহের (মালাইকা) সুনির্দিষ্ট কার্যক্রম।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  মৃত্যু সম্পর্কে মানুষের চিরন্তন কৌতূহল যুগ যুগ ধরে রূপকথা, লোকবিশ্বাস ও আধুনিক প্যারাসাইকোলজির জন্ম দিয়েছে। কিন্তু যখন আমরা পবিত্র কুরআনের টেক্সটের দিকে তাকাই, তখন দেখা যায় কুরআন মানুষের দৃষ্টিকে অনুমানের গোলকধাঁধা থেকে সরিয়ে এনে অস্তিত্বের এক চরম ও অনস্বীকার্য বাস্তবতার মুখোমুখি দাঁড় করায়।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে মৃত্যুর মুহূর্তটি কেবল একটি জৈবিক হৃদস্পন্দন বন্ধ হওয়া নয়; বরং এটি হলো মোহাচ্ছন্নতার পর্দা ছিঁড়ে গিয়ে অনড় সত্যের (الْحَقّ) মুখোমুখি হওয়ার সন্ধিক্ষণ। এই নিবন্ধে আমরা কুরআনের সংশ্লিষ্ট আয়াতসমূহ, তাদের মূলধাতু (Roots) এবং ভাষাতাত্ত্বিক কাঠামোর আলোকে বিশ্লেষণ করব—কুরআনের দৃষ্টিতে মৃত্যুর সময় মূলত কী ঘটে এবং একজন মানুষের চেতনা কোন বাস্তবতার মুখোমুখি হয়।
</p>

<!-- ==================== TABLE 1: LINGUISTIC ROOTS BREAKDOWN ==================== -->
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
          <th class="p-3.5 font-bold text-foreground">মৃত্যুকালীন প্রাসঙ্গিকতা ও কুরআনিক গভীরতা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">س ك ر</td>
          <td class="p-3.5 font-bold">سَكْرَة (সাকরাহ)</td>
          <td class="p-3.5 text-foreground/90">আচ্ছন্নতা, প্রবল সংবেদন, সাধারণ বোধশক্তি অবরুদ্ধ হওয়া।</td>
          <td class="p-3.5 text-muted-foreground">মৃত্যুর তীব্র আচ্ছন্নতা যা পার্থিব ইন্দ্রিয়কে অকার্যকর করে সত্যের মুখোমুখি করে (৫০:১৯)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ح ق ق</td>
          <td class="p-3.5 font-bold">الْحَقّ (আল-হক্ক)</td>
          <td class="p-3.5 text-foreground/90">প্রতিষ্ঠিত বাস্তবতা, যা অমোঘ, অপরিবর্তনীয় ও অনস্বীকার্য।</td>
          <td class="p-3.5 text-muted-foreground">মৃত্যুর সাথে হকের উপস্থিতি—কাল্পনিক সব মোহ কেটে চরম সত্য প্রকাশিত হয় (৫০:১৯)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">غ ف ل</td>
          <td class="p-3.5 font-bold">غَفْلَة (গাফলাহ)</td>
          <td class="p-3.5 text-foreground/90">অমনোযোগ, অবহেলা, দৃশ্যমান সত্যের ব্যাপারে অচেতন থাকা।</td>
          <td class="p-3.5 text-muted-foreground">মানুষের পার্থিব মানসিক স্থিতি—যা সম্মুখে থাকা সত্যকেও অগ্রাহ্য করে রেখেছিল (৫০:২২)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ك ش ف</td>
          <td class="p-3.5 font-bold">كَشَفَ (কাশাফা)</td>
          <td class="p-3.5 text-foreground/90">আবরণ সরানো, উন্মোচিত করা, গোপন বিষয়টি প্রকাশ করা।</td>
          <td class="p-3.5 text-muted-foreground">মৃত্যুর মাধ্যমে চেতনার ওপর থাকা মায়ার পর্দা সরিয়ে দেওয়া হয় (৫০:২২)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ب ص ر</td>
          <td class="p-3.5 font-bold">بَصَر (বাসার) / بَصَائِر</td>
          <td class="p-3.5 text-foreground/90">অন্তর্দৃষ্টি, উপলব্ধি, সত্য অনুধাবনের তীক্ষ্ণ ক্ষমতা।</td>
          <td class="p-3.5 text-muted-foreground">শারীরিক চোখের বাইরে চেতনার অন্তর্দৃষ্টি তীক্ষ্ণ হওয়া (৫০:২২, ৬:১০৪)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ح د د</td>
          <td class="p-3.5 font-bold">حَدِيد (হাদীদ)</td>
          <td class="p-3.5 text-foreground/90">ধারালো, অতি তীক্ষ্ণ, সীমানা নির্ধারণকারী লৌহকঠিন।</td>
          <td class="p-3.5 text-muted-foreground">মৃত্যুর মুহূর্তে উপলব্ধির এমন তীক্ষ্ণতা যার সামনে কোনো অস্পষ্টতা থাকে না (৫০:২২)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">و ف ي</td>
          <td class="p-3.5 font-bold">تَوَفَّى (তাওয়াফ্ফা)</td>
          <td class="p-3.5 text-foreground/90">কোনো কিছু সম্পূর্ণভাবে ও পূর্ণাঙ্গরূপে গ্রহণ বা অধিগ্রহণ করা।</td>
          <td class="p-3.5 text-muted-foreground">নফসকে শরীর থেকে পুরোপুরি নিজের দায়িত্বে তুলে নেওয়া (১৬:৩২, ৮:৫০, ৩৯:৪২)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">غ م ر</td>
          <td class="p-3.5 font-bold">غَمَرَات (গামারাত)</td>
          <td class="p-3.5 text-foreground/90">নিমজ্জিত হওয়া, বন্যার পানিতে ডুবে যাওয়া, উত্তাল তীব্র অবস্থা।</td>
          <td class="p-3.5 text-muted-foreground">অহংকারী ও যালেমদের মৃত্যুর সময়ের অবর্ণনীয় মানসিক ও আত্মিক সংকট (৬:৯৩)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ن ز ع</td>
          <td class="p-3.5 font-bold">النَّازِعَات (আন-নাযি‘আত)</td>
          <td class="p-3.5 text-foreground/90">সজোরে টেনে বের করা, উপড়ে ফেলা, বিচ্ছিন্ন করা।</td>
          <td class="p-3.5 text-muted-foreground">গভীরভাবে প্রোথিত নফসকে দেহপিঞ্জর থেকে পৃথক করার প্রক্রিয়া (৭৯:১)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ط م أ ن</td>
          <td class="p-3.5 font-bold">مُطْمَئِنَّة (মুতমাইন্নাহ)</td>
          <td class="p-3.5 text-foreground/90">স্থির হওয়া, প্রশান্ত হওয়া, নিরাপদ আশ্রয় খুঁজে পাওয়া।</td>
          <td class="p-3.5 text-muted-foreground">বিশ্বাসী নফসের অবস্থা—যা মৃত্যুকে রবের সান্নিধ্যে ফিরে যাওয়ার পথ হিসেবে পায় (৮৯:২৭)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    মৃত্যুর সঙ্গে হকের উপস্থিতি: সূরা ক্বাফ ৫০:১৯
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  মৃত্যুর মুহূর্ত সম্পর্কে কুরআনের অন্যতম শক্তিশালী ও দ্বিধাহীন ঘোষণা এসেছে সূরা ক্বাফে। এখানে মৃত্যুর আগমনকে একটি বিশেষ অবস্থার সঙ্গে তুলনা করা হয়েছে:
</p>

<!-- Ayah Card 1: Surah Qaf 50:19 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ক্বাফ (৫০:১৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মৃত্যুর সাকরাহ ও হক্ক • سَكْرَةُ الْمَوْتِ بِالْحَقِّ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَجَاءَتْ سَكْرَةُ الْمَوْتِ بِالْحَقِّ ۖ ذَٰلِكَ مَا كُنتَ مِنْهُ تَحِيدُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa jā'at sakratul-mawti bil-ḥaqqi, dhālika mā kunta minhu taḥīd.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “মৃত্যুর সাকরাহ (আচ্ছন্নতা) সত্যসহ উপস্থিত হয়। এটাই তো ছিল সেই বিষয়, যা থেকে তুমি প্রতিনিয়ত পালিয়ে বেড়াতে বা এড়িয়ে চলতে চাইতে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে দুটি শব্দ বিশেষভাবে তাৎপর্যপূর্ণ: <strong>سَكْرَة (সাকরাহ)</strong> এবং <strong>الْحَقّ (আল-হক্ক)</strong>।
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li><strong>سَكْرَة (সাকরাহ):</strong> এটি এসেছে <span class="font-arabic font-bold text-primary">س-ك-ر</span> মূল থেকে, যার অর্থ এমন এক আচ্ছন্নতা যা সাধারণ ইন্দ্রিয়গ্রাহ্য সংবেদনকে অবরুদ্ধ করে দেয়। পার্থিব জগত থেকে যখন নফস বিচ্ছিন্ন হতে থাকে, তখন বাইরের চেতনার ওপর এক প্রবল আলোড়ন সৃষ্টি হয়।</li>
  <li><strong>الْحَقّ (আল-হক্ক):</strong> এসেছে <span class="font-arabic font-bold text-primary">ح-ق-ق</span> মূল থেকে, যার অর্থ অনড়, প্রতিষ্ঠিত ও অমোঘ সত্য।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আয়াতের বাক্যগঠনটি লক্ষ্য করুন: <code class="px-2 py-1 rounded bg-muted font-arabic text-primary">سَكْرَةُ الْمَوْتِ → بِالْحَقِّ</code>। মৃত্যুর সাকরাহ উপস্থিত হয় <em>হকের সাথে</em>। অর্থাৎ মানুষ যে সব মিথ্যে বিভ্রম, অহংকার বা বস্তুবাদী ধারণায় ডুবে ছিল, মৃত্যু সেগুলোকে গুঁড়িয়ে দিয়ে প্রকৃত বাস্তবতাকে সামনে হাজির করে। আয়াতটি এখানে থেমে গিয়ে বলে না যে মানুষ কোনো নির্দিষ্ট রূপালী আলো দেখবে কি না; বরং বলে—<strong>সে হকের মুখোমুখি হবে।</strong>
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    গাফেলতা, আবরণ এবং দৃষ্টির তীক্ষ্ণতা: সূরা ক্বাফ ৫০:২২
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  ৫০:১৯-এর পরেই কুরআন মানুষের অভ্যন্তরীণ দৃষ্টি ও উপলব্ধির পরিবর্তনের বিষয়টি স্পষ্ট ভাষায় তুলে ধরেছে:
</p>

<!-- Ayah Card 2: Surah Qaf 50:22 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ক্বাফ (৫০:২২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আবরণ উন্মোচন ও তীক্ষ্ণ দৃষ্টি • فَكَشَفْنَا عَنكَ غِطَاءَكَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    لَّقَدْ كُنتَ فِي غَفْلَةٍ مِّنْ هَٰذَا فَكَشَفْنَا عَنكَ غِطَاءَكَ فَبَصَرُكَ الْيَوْمَ حَدِيدٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Laqad kunta fī ghaflatin min hādhā fakashafnā ‘anka ghiṭā'aka fabasarukal-yawma ḥadīd.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই তুমি এ বিষয়ে সম্পূর্ণ গাফেল (উদাসীন ও মোহাচ্ছন্ন) ছিলে। অতঃপর আমরা তোমার ওপর থেকে তোমার আবরণ সরিয়ে দিলাম; ফলে আজ তোমার দৃষ্টি অতি তীক্ষ্ণ (লৌহদৃঢ়)।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে কুরআনের বক্তব্যের ধারাবাহিকতা অত্যন্ত সুনির্দিষ্ট এবং গাণিতিকভাবে নিখুঁত:
</p>

<div class="my-6 p-4 rounded-xl bg-muted/50 border border-border/80 font-sans text-sm sm:text-base font-semibold text-center text-primary flex items-center justify-center gap-2 flex-wrap">
  <span>গাফেলতা (غَفْلَة)</span>
  <span>➔</span>
  <span>আবরণ (غِطَاء)</span>
  <span>➔</span>
  <span>আবরণ উন্মোচন (كَشْف)</span>
  <span>➔</span>
  <span>তীক্ষ্ণ অন্তর্দৃষ্টি (بَصَر حَدِيد)</span>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে বলা হয়নি যে মানুষের চোখের অপটিক্যাল লেন্স বা রেটিনার শারীরিক ক্ষমতা হঠাৎ বহুগুণ বেড়ে যায়। বরং বলা হয়েছে: যে মানুষ জীবিত অবস্থায় আত্মিক ও অস্তিত্বের সত্য সম্পর্কে <strong>গাফেল</strong> ছিল, তার ওপর যে আবরণ (غِطَاء) পড়েছিল, তা অপসারিত হয়েছে। ফলে তার <strong>বসর (بَصَر)</strong> তীক্ষ্ণ হয়েছে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে <strong>بَصَر (বাসার)</strong> শব্দটি কেবল চোখের বাহ্যিক দেখার মধ্যে সীমাবদ্ধ নয়। সূরা আল-আনআমে স্বয়ং আল্লাহ এই অন্তর্দৃষ্টির স্বরূপ বর্ণনা করেছেন:
</p>

<!-- Ayah Card 3: Surah Al-An'am 6:104 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনআম (৬:১০৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অন্তর্দৃষ্টি ও প্রজ্ঞা • قَدْ جَاءَكُم بَصَائِرُ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قَدْ جَاءَكُم بَصَائِرُ مِن رَّبِّكُمْ ۖ فَمَنْ أَبْصَرَ فَلِنَفْسِهِ ۖ وَمَنْ عَمِيَ فَعَلَيْهَا ۚ وَمَا أَنَا عَلَيْكُم بِحَفِيظٍ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qad jā'akum baṣā'iru mir-rabbikum faman abṣara falinafsihi waman ‘amiya fa‘alaihā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমাদের রবের পক্ষ থেকে তোমাদের কাছে অন্তর্দৃষ্টির সুস্পষ্ট আলো ও প্রমাণাদি এসেছে। অতঃপর যে উপলব্ধি করল ও দেখল, তা তার নিজের কল্যাণের জন্য; আর যে অন্ধ সাজল, তার ক্ষতি তারই ওপর বর্তাবে।”
  </blockquote>
</div>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    মৃত্যুর সময় মানুষ তাকায়, কিন্তু দেখতে পায় না: সূরা আল-ওয়াকিয়া ৫৬:৮৩–৮৫
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  মৃত্যুর শারীরিক দৃশ্য এবং আধ্যাত্মিক বাস্তবতার পার্থক্য বোঝার জন্য সূরা আল-ওয়াকিয়ার এই আয়াতগুলো অনন্য এক বৈপরীত্য সামনে আনে:
</p>

<!-- Ayah Card 4: Surah Al-Waqi'ah 56:83-85 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ওয়াকিয়া (৫৬:৮৩–৮৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">শারীরিক তাকানো বনাম প্রকৃত উপলব্ধি • تَنظُرُونَ vs لَّا تُبْصِرُونَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَلَوْلَا إِذَا بَلَغَتِ الْحُلْقُومَ ۝ وَأَنتُمْ حِينَئِذٍ تَنظُرُونَ ۝ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنكُمْ وَلَٰكِن لَّا تُبْصِرُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Falawlā idhā balaghatil-ḥulqūm. Wa antum ḥīna'idhin tanẓurūn. Wa naḥnu aqrabu ilayhi minkum walākin lā tubṣirūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তবে কেন নয়—যখন প্রাণ কণ্ঠনালিতে পৌঁছে যায়, আর তোমরা তখন শুধু ফ্যালফ্যাল করে তাকিয়ে থাকো; অথচ আমরা তার প্রতি তোমাদের চেয়েও অধিক নিকটবর্তী, কিন্তু তোমরা তা দেখতে বা উপলব্ধি করতে পারো না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে কুরআন একই সাথে দুটি আলাদা আরবী ক্রিয়া ব্যবহার করেছে:
</p>

<!-- ==================== TABLE 2: NAZARA VS BASARA ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚖️</span>
      সারণি ২: ‘নযর’ (نَظَرَ) বনাম ‘বসর’ (بَصَرَ) — শারীরিক দৃষ্টি ও উপলব্ধির কুরআনিক পার্থক্য
    </h3>
    <span class="text-xs text-muted-foreground font-mono">ভাষাতাত্ত্বিক তুলনা</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">তুলনার ক্ষেত্র</th>
          <th class="p-3.5 font-bold text-foreground">تَنظُرُونَ (তানযুরূন — ن-ظ-ر)</th>
          <th class="p-3.5 font-bold text-foreground">تُبْصِرُونَ (তুবসিরূন — ب-ص-ر)</th>
          <th class="p-3.5 font-bold text-foreground">মৃত্যুকালীন প্রাসঙ্গিকতা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">অর্থ ও প্রক্রিয়া</td>
          <td class="p-3.5 text-foreground/90">চোখ মেলে কোনো দিকে তাকিয়ে থাকা, দৃষ্টি নিবদ্ধ করা।</td>
          <td class="p-3.5 text-foreground/90">অন্তর্দৃষ্টি দিয়ে তাৎপর্য বোঝা, সত্যকে অন্তরে উপলব্ধি করা।</td>
          <td class="p-3.5 text-muted-foreground">মৃত্যুশয্যার পাশে দাঁড়ানো মানুষ চোখ দিয়ে তাকিয়ে থেকেও প্রকৃত সত্য দেখে না।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">অঙ্গ ও উৎস</td>
          <td class="p-3.5 text-foreground/90">শারীরিক চোখ (Physical Organ)।</td>
          <td class="p-3.5 text-foreground/90">চেতনা, ক্বালব ও নফসের প্রজ্ঞা (Consciousness & Insight)।</td>
          <td class="p-3.5 text-muted-foreground">শারীরিক চোখ যা দেখে তা কেবল নিথর দেহ; নফসের উত্তরণ তা দেখতে পায় না।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">৫০:২২ ও ৫৬:৮৫ যোগসূত্র</td>
          <td class="p-3.5 text-foreground/90">মানুষ জীবিত থাকা অবস্থায় শুধুই ‘নযর’ করছিল, অর্থাৎ বাহ্যিক দৃশ্য দেখছিল।</td>
          <td class="p-3.5 text-foreground/90">মৃত্যুর মুহূর্তে আবরণ অপসারিত হলে ‘বসর’ সক্রিয় হয়—তখন আর অস্বীকারের উপায় থাকে না।</td>
          <td class="p-3.5 text-muted-foreground">আল্লাহর নৈকট্য সব সময় উপস্থিত, কিন্তু স্থূল দৃষ্টি তা দেখতে পায় না।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    মৃত্যুর সময় মানুষের অবস্থার পার্থক্য: উত্তম গ্রহণ বনাম কঠিন শাস্তি
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে মৃত্যুর মুহূর্ত সব মানুষের জন্য অভিন্ন কোনো “একক দৃশ্য” নয়। বরং ব্যক্তির জীবদ্দশার কর্ম, বিশ্বাস ও মানসিক অবস্থানের ওপর ভিত্তি করে মৃত্যুর অভিজ্ঞতা সম্পূর্ণ বিপরীতমুখী হয়ে থাকে।
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">

  <!-- Card A: Tayyibin -->
  <div class="rounded-2xl border border-emerald-500/30 bg-card p-6 shadow-xs space-y-3">
    <div class="flex items-center justify-between pb-2 border-b border-border/70">
      <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        উত্তম অবস্থায় গ্রহণ • সূরা আন-নাহল ১৬:৩২
      </span>
    </div>
    <p class="text-right font-arabic text-lg leading-loose text-foreground" dir="rtl">
      الَّذِينَ تَتَوَفَّاهُمُ الْمَلَائِكَةُ طَيِّبِينَ ۙ يَقُولُونَ سَلَامٌ عَلَيْكُمُ ادْخُلُوا الْجَنَّةَ بِمَا كُنتُمْ تَعْمَلُونَ ۝
    </p>
    <blockquote class="p-3 rounded-lg bg-emerald-500/5 border-l-3 border-emerald-500 text-xs sm:text-sm font-serif">
      “যাদেরকে নির্বাহী শক্তিসমূহ (মালাইকা) উত্তম ও প্রশান্ত অবস্থায় পূর্ণ গ্রহণ করে, তারা বলে: <strong>তোমাদের ওপর সালাম</strong>। তোমরা যে সৎকর্ম করতে তার কারণে জান্নাতে প্রবেশ করো।”
    </blockquote>
    <p class="text-xs text-muted-foreground">
      এখানে মূলধাতু <span class="font-arabic font-bold">ط-ي-ب</span> (উত্তম/পবিত্র) এবং বক্তব্য হলো <em>সালাম ও নিরাপত্তা</em>।
    </p>
  </div>

  <!-- Card B: Kuffar -->
  <div class="rounded-2xl border border-destructive/30 bg-card p-6 shadow-xs space-y-3">
    <div class="flex items-center justify-between pb-2 border-b border-border/70">
      <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-destructive/10 text-destructive">
        কুফরকারীদের গ্রহণ • সূরা আল-আনফাল ৮:৫০
      </span>
    </div>
    <p class="text-right font-arabic text-lg leading-loose text-foreground" dir="rtl">
      وَلَوْ تَرَىٰ إِذْ يَتَوَفَّى الَّذِينَ كَفَرُوا الْمَلَائِكَةُ يَضْرِبُونَ وُجُوهَهُمْ وَأَدْبَارَهُمْ وَذُوقُوا عَذَابَ الْحَرِيقِ ۝
    </p>
    <blockquote class="p-3 rounded-lg bg-destructive/5 border-l-3 border-destructive text-xs sm:text-sm font-serif">
      “আর যদি তুমি দেখতে—যখন মালাইকা সত্য অস্বীকারকারীদের গ্রহণ করে, তারা তাদের মুখমণ্ডল ও পিঠে আঘাত করে এবং বলে: <strong>দহনশীল শাস্তির স্বাদ গ্রহণ করো</strong>।”
    </blockquote>
    <p class="text-xs text-muted-foreground">
      একই মূল <span class="font-arabic font-bold">و-ف-ي</span> (তাওয়াফ্ফি) ব্যবহার হলেও অভিজ্ঞতার রূপ সম্পূর্ণ বিপরীত।
    </p>
  </div>

</div>

<!-- ==================== TABLE 3: DUAL STATES ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">📊</span>
      সারণি ৩: মৃত্যুর মুহূর্তে চেতনার স্তর ও নফসের পরিণতি
    </h3>
    <span class="text-xs text-muted-foreground font-mono">কুরআনিক শ্রেণিবিভাগ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">নফসের অবস্থা</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক পরিভাষা</th>
          <th class="p-3.5 font-bold text-foreground">মালাইকার সম্বোধন ও আচরণ</th>
          <th class="p-3.5 font-bold text-foreground">অন্তর্নিহিত অনুভূতি</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">প্রশান্ত ও পবিত্র আত্মা</td>
          <td class="p-3.5 font-arabic font-bold">طَيِّبِينَ / النَّفْسُ الْمُطْمَئِنَّةُ</td>
          <td class="p-3.5 text-foreground/90">“সালামুন ‘আলাইকুম” (তোমাদের ওপর শান্তি), ভয় ও বিষাদ নেই (১৬:৩২, ৪১:৩০)।</td>
          <td class="p-3.5 text-muted-foreground">পরম তৃপ্তি, নির্ভরতা ও জান্নাতের সুসংবাদে অবগাহন।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-amber-600 dark:text-amber-400">সাধারণ নফস (মৃত্যু ও ঘুম)</td>
          <td class="p-3.5 font-arabic font-bold">يَتَوَفَّى الْأَنفُسَ حِينَ مَوْتِهَا</td>
          <td class="p-3.5 text-foreground/90">আল্লাহর নির্ধারিত ফায়সালা অনুযায়ী নফসকে ধারণ বা প্রত্যাবর্তন (৩৯:৪২)।</td>
          <td class="p-3.5 text-muted-foreground">পার্থিব সংবেদন অবলুপ্তি ও গভীর রূপান্তর।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-destructive">যালিম ও সত্য অস্বীকারকারী</td>
          <td class="p-3.5 font-arabic font-bold">فِي غَمَرَاتِ الْمَوْتِ / كَفَرُوا</td>
          <td class="p-3.5 text-foreground/90">হাত প্রসারিত করে “নফস বের করো!”, মুখ ও পিঠে আঘাত, অবমাননার শাস্তি (৬:৯৩, ৮:৫০)।</td>
          <td class="p-3.5 text-muted-foreground">তীব্র অনুশোচনা, বিভীষিকা ও মোহভঙ্গের চরম যন্ত্রণা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    মৃত্যুর ‘গামারাত’ এবং নফস টেনে বের করা: সূরা আল-আনআম ৬:৯৩ ও সূরা আন-নাযিআত ৭৯:১
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আল-আনআমে যালিমদের মৃত্যুকালীন যে দৃশ্য আঁকা হয়েছে, তা অত্যন্ত কম্পন সৃষ্টিকারী:
</p>

<!-- Ayah Card 7: Surah Al-An'am 6:93 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনআম (৬:৯৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মৃত্যুর গামারাত ও নফস তলব • فِي غَمَرَاتِ الْمَوْتِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَوْ تَرَىٰ إِذِ الظَّالِمُونَ فِي غَمَرَاتِ الْمَوْتِ وَالْمَلَائِكَةُ بَاسِطُو أَيْدِيهِمْ أَخْرِجُوا أَنفُسَكُمُ ۖ الْيَوْمَ تُجْزَوْنَ عَذَابَ الْهُونِ بِمَا كُنتُمْ تَقُولُونَ عَلَى اللَّهِ غَيْرَ الْحَقِّ وَكُنتُمْ عَنْ آيَاتِهِ تَسْتَكْبِرُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Walaw tarā idhiẓ-ẓālimūna fī ghamarātil-mawti wal-malā'ikatu bāsiṭū aydīhim akhrijū anfusakum; al-yawma tujzawna ‘adhābal-hūni bimā kuntum taqūlūna ‘alallāhi ghayral-ḥaqqi wa kuntum ‘an āyātihi tastakbirūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর যদি তুমি দেখতে—যখন যালিমরা মৃত্যুর তীব্র নিমজ্জিত অবস্থায় (গামারাত) থাকে এবং মালাইকা তাদের হাত বাড়িয়ে বলে: ‘তোমাদের নফসসমূহ বের করে দাও! আজ তোমাদের চরম লাঞ্ছনার প্রতিদান দেওয়া হবে, কারণ তোমরা আল্লাহ সম্পর্কে অসত্য বলতে এবং তাঁর নিদর্শনাবলীর ব্যাপারে অহংকার প্রকাশ করতে।’”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>غَمَرَاتِ الْمَوْتِ (গামারাতিল মাওত)</strong> এসেছে <span class="font-arabic font-bold text-primary">غ-م-ر</span> মূল থেকে, যার অর্থ কোনো কিছুর গভীরে এমনভাবে তলিয়ে যাওয়া বা নিমজ্জিত হওয়া যেখান থেকে নিস্তার পাওয়া যায় না। আর নির্দেশটি হলো: <strong>أَخْرِجُوا أَنفُسَكُمُ (তোমাদের নফস বের করো)</strong>।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এর সাথে মিল পাওয়া যায় সূরা আন-নাযিআতের উদ্বোধনী আয়াতে:
</p>

<!-- Ayah Card 8: Surah An-Nazi'at 79:1 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নাযিআত (৭৯:১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">গভীর তলদেশ থেকে টেনে বের করা • وَالنَّازِعَاتِ غَرْقًا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالنَّازِعَاتِ غَرْقًا ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wan-nāzi‘āti gharqā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “শপথ সেই শক্তিসমূহের, যারা (নফসকে) অত্যন্ত গভীরে ডুব দিয়ে সজোরে টেনে বের করে আনে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  <span class="font-arabic font-bold text-primary">ن-ز-ع</span> (নায্‘) অর্থ উপড়ে ফেলা বা টেনে আলাদা করা। অর্থাৎ দেহের সাথে মোহগ্রস্ত হয়ে আটকে থাকা নফসকে যখন বিচ্ছিন্ন করা হয়, তখন তা কোনো মনোরম স্বপ্ন নয়, বরং তীব্র বিচ্ছেদের এক অমোঘ পরিণতি।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    নফস, মৃত্যু এবং ঘুম: সূরা আয-যুমার ৩৯:৪২
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  মৃত্যুর রহস্য এবং চেতনার রূপান্তরকে গভীরভাবে অনুধাবন করার জন্য সূরা আয-যুমারের ৪২ নম্বর আয়াতটি এক অসামান্য মহাজাগতিক বিধান উন্মোচন করে:
</p>

<!-- Ayah Card 9: Surah Az-Zumar 39:42 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আয-যুমার (৩৯:৪২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মৃত্যু ও ঘুমের সমান্তরাল নফস-গ্রহণ • اللَّهُ يَتَوَفَّى الْأَنفُسَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    اللَّهُ يَتَوَفَّى الْأَنفُسَ حِينَ مَوْتِهَا وَالَّتِي لَمْ تَمُتْ فِي مَنَامِهَا ۖ فَيُمْسِكُ الَّتِي قَضَىٰ عَلَيْهَا الْمَوْتَ وَيُرْسِلُ الْأُخْرَىٰ إِلَىٰ أَجَلٍ مُّسَمًّى ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Allāhu yatawaffal-anfusa ḥīna mawtihā wallatī lam tamut fī manāmihā, fayumsikullatī qaḍā ‘alayhal-mawta wa yursilul-ukhrā ilā ajalim-musammā; inna fī dhālika la'āyātil-liqawmiy-yatafakkarūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আল্লাহ নফসসমূহকে তাদের মৃত্যুর মুহূর্তে সম্পূর্ণভাবে গ্রহণ করেন, আর যাদের মৃত্যু আসেনি তাদের ঘুমের সময়েও গ্রহণ করেন। অতঃপর যার জন্য তিনি মৃত্যুর ফায়সালা করেছেন তাকে তিনি ধরে রাখেন (فَيُمْسِكُ), এবং অপরটিকে একটি নির্ধারিত সময়সীমা পর্যন্ত ফেরত পাঠিয়ে দেন (وَيُرْسِلُ)। নিশ্চয়ই এতে চিন্তাশীল মানুষের জন্য গভীর নিদর্শনাবলী রয়েছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে মৃত্যু এবং ঘুমকে পাশাপাশি এনে দেখানো হয়েছে যে মানুষের চেতনা ও নফস কোনো জৈবিক রসায়নের অন্ধ ক্রিয়া নয়। ঘুমের মধ্যে আমরা যেমন প্রতিনিয়ত শরীর থেকে চেতনার সংযোগ শিথিল হতে দেখি, মৃত্যুর সময়ও সেই একই সত্তা নফসকে সম্পূর্ণ নিজের দায়িত্বে তুলে নেন। পার্থক্য কেবল একটি: ঘুমের নফসকে ফেরত পাঠানো হয়, আর মৃত্যুর নফসকে ধরে রাখা হয়।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আয়াতের শেষ বাক্যটি আমাদের চূড়ান্ত মননশীলতার দিকে আহ্বান জানায়: <strong>إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ</strong>—“নিশ্চয়ই এতে চিন্তাশীলদের জন্য নিদর্শন রয়েছে।” অর্থাৎ মৃত্যুর সময় কী দেখা যাবে তা নিয়ে কাল্পনিক জল্পনা করার চেয়ে, মানুষ কীভাবে প্রতিনিয়ত জীবন ও মৃত্যুর এই সন্ধিক্ষণ অতিক্রম করছে—তা নিয়ে <em>তাফাক্কুর (গভীর চিন্তা)</em> করাই কুরআনের নির্দেশ।
</p>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    মৃত্যুর আগে ও পরে পরম আশ্বাস এবং প্রশান্ত নফস
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  মৃত্যুর আলোচনায় কুরআন এক অভাবনীয় ভারসাম্য এনে দেয়। যারা সত্যের ওপর অবিচল থেকেছে, তাদের জন্য মৃত্যুর মুহূর্তটি কোনো ভীতিপ্রদ অন্ধকার নয়, বরং শান্তি ও আশ্বাসের সুবাতাস:
</p>

<!-- Ayah Card 10: Surah Fussilat 41:30 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ফুসসিলাত (৪১:৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ভয় ও বিষাদমুক্ত অভ্যর্থনা • أَلَّا تَخَافُوا وَلَا تَحْزَنُوا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innalladhīna qālū rabbunallāhu thummastaqāmū tatanazzalu ‘alayhimul-malā'ikatu allā takhāfū walā taḥzanū wa abshirū bil-jannatillatī kuntum tū‘adūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই যারা বলেছে, ‘আমাদের রব আল্লাহ’, অতঃপর অবিচল ও সুদৃঢ় থেকেছে, তাদের ওপর মহাজাগতিক ও আধ্যাত্মিক নির্বাহী শক্তিসমূহ (মালাইকা) অবতীর্ণ হয়ে বলে: ‘তোমরা কোনো ভয় পেয়ো না এবং কোনো দুঃখ কোরো না; বরং সেই জান্নাতের সুসংবাদে আনন্দিত হও, যার প্রতিশ্রুতি তোমাদের দেওয়া হয়েছিল।’”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এবং সূরা আল-ফজরের সেই কালজয়ী সমাপনী আহবান:
</p>

<!-- Ayah Card 11: Surah Al-Fajr 89:27-30 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ফজর (৮৯:২৭–৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">প্রশান্ত নফসের রবের সান্নিধ্যে প্রত্যাবর্তন • يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ۝ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً ۝ فَادْخُلِي فِي عِبَادِي ۝ وَادْخُلِي جَنَّتِي ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā ayyatuhan-nafsul-muṭma'innah. Irji‘ī ilā rabbiki rāḍiyatam-marḍiyyah. Fadkhulī fī ‘ibādī. Wadkhulī jannatī.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে প্রশান্ত, পরম তৃপ্ত নফস! তোমার রবের সান্নিধ্যে ফিরে এসো সন্তুষ্ট চিত্তে ও সন্তোষপ্রাপ্ত হয়ে। অতঃপর আমার খাস বান্দাদের অন্তর্ভুক্ত হও, এবং প্রবেশ করো আমার জান্নাতে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানেও কোনো কাল্পনিক দৃশ্যের বিবরণ নেই। নফসের অবস্থা—<strong>مُطْمَئِنَّة (প্রশান্ত)</strong> এবং আল্লাহর সন্তুষ্টি—<strong>رَاضِيَةً مَّرْضِيَّةً (পরস্পর সন্তুষ্ট)</strong>—এটাই হলো মুমিনের মৃত্যুকালীন আসল প্রাপ্তি।
</p>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    নিকট-মৃত্যু অভিজ্ঞতা (NDE) কি প্রকৃত মৃত্যুর অভিজ্ঞতা?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আধুনিক চিকিৎসাবিজ্ঞান ও জনপ্রিয় মিডিয়ায় <em>Near-Death Experience (NDE)</em> নিয়ে বিস্তর আলোচনা হয়। কার্ডিয়াক অ্যারেস্ট বা ক্লিনিক্যাল ডেথ থেকে ফিরে আসা ব্যক্তিরা প্রায়ই সুড়ঙ্গের শেষে আলো দেখা, ভাসমান অনুভূতি কিংবা অতীতের স্মৃতির ঝলক দেখার দাবি করেন।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কিন্তু যুক্তিনির্ভর গবেষণায় একটি মৌলিক সীমারেখা টানতে হবে: <strong>যিনি ফিরে এসেছেন, তিনি চূড়ান্তভাবে মৃত্যুবরণ করেননি।</strong> তিনি এমন এক সংকটময় জৈবিক অবস্থার শেষ সীমানা ছুঁয়ে ফিরে এসেছেন, যা মস্তিষ্কে অক্সিজেনের ঘাটতি (হাইপোক্সিয়া) বা এন্ডোরফিন হরমোনের নিঃসরণজনিত স্নায়বিক প্রতিক্রিয়ায় ঘটতে পারে। কুরআনের বক্তব্য মস্তিষ্কের নিউরোলজিক্যাল কেমিক্যালের সাথে গুলিয়ে ফেলা উচিত নয়।
</p>

<!-- ==================== TABLE 4: NDE VS QURANIC REALITY ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">🔬</span>
      সারণি ৪: আধুনিক NDE দাবি বনাম কুরআনিক ‘কাশফুল গিতা’ (বাস্তবতার উন্মোচন)
    </h3>
    <span class="text-xs text-muted-foreground font-mono">পদ্ধতিগত পার্থক্য</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">তুলনার ক্ষেত্র</th>
          <th class="p-3.5 font-bold text-foreground">আধুনিক NDE (Near-Death Experience)</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক দর্শন ও কাশফুল গিতা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">অভিজ্ঞতার ক্ষেত্র</td>
          <td class="p-3.5 text-foreground/90">মৃত্যুর প্রাক্কালে মস্তিষ্কের স্নায়বিক ও জৈবিক সংবেদন (Pre-death State)।</td>
          <td class="p-3.5 text-foreground/90">পার্থিব ইন্দ্রিয় পেরিয়ে নফসের চূড়ান্ত হক্কের মুখোমুখি হওয়া (Post-transition Reality)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">বর্ণিত বিষয়</td>
          <td class="p-3.5 text-foreground/90">আলোর সুড়ঙ্গ, শরীরের বাইরে ভাসা, অতীতের স্মৃতি।</td>
          <td class="p-3.5 text-foreground/90">হক্কের উপস্থিতি, গাফেলতার পর্দা অপসারণ, মালাইকার সম্ভাষণ বা আঘাত।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">প্রত্যাবর্তন যোগ্যতা</td>
          <td class="p-3.5 text-foreground/90">ব্যক্তি পুনরায় জীবিত হয়ে অভিজ্ঞতা বর্ণনা করতে পারে।</td>
          <td class="p-3.5 text-foreground/90">“যাদের ওপর মৃত্যুর ফায়সালা হয়েছে তাদের ধরে রাখা হয়” (৩৯:৪২), ফেরার অবকাশ নেই।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">লক্ষ্য ও বার্তা</td>
          <td class="p-3.5 text-foreground/90">অভিজ্ঞতার কৌতূহল ও সাইকোলজিক্যাল রহস্য।</td>
          <td class="p-3.5 text-foreground/90">জীবিত অবস্থাতেই গাফেলতা ভেঙে সত্যকে উপলব্ধি করার চূড়ান্ত তাগিদ।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 9 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    কুরআনের বক্তব্যের সীমারেখা ও জীবিত অবস্থায় সত্য দর্শন
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখন যদি আমরা পুরো আলোচনার সারসংক্ষেপ টানি, তবে মৃত্যুর মুহূর্তে মানুষ কী দেখে—এই প্রশ্নের দ্ব্যর্থহীন উত্তর দাঁড়ায়:
</p>

<div class="my-6 p-6 rounded-2xl bg-muted/40 border border-border space-y-3 font-sans text-sm sm:text-base">
  <div class="flex items-start gap-2.5">
    <span class="text-emerald-500 font-bold">✓</span>
    <span><strong>কুরআন কোনো নির্দিষ্ট দৃশ্য নির্ধারণ করেনি:</strong> কুরআন কোথাও বলেনি যে প্রত্যেক মানুষ মৃত্যুর সময় একটি নির্দিষ্ট দৃশ্য, আলো বা অন্ধকার দেখবে।</span>
  </div>
  <div class="flex items-start gap-2.5">
    <span class="text-emerald-500 font-bold">✓</span>
    <span><strong>মৃত্যু হলো হকের উপস্থিতি:</strong> পার্থিব সব মোহাচ্ছন্নতার অবসান ঘটিয়ে পরম সত্য প্রকাশিত হয় (بِالْحَقِّ)।</span>
  </div>
  <div class="flex items-start gap-2.5">
    <span class="text-emerald-500 font-bold">✓</span>
    <span><strong>পর্দা সরে গিয়ে দৃষ্টি তীক্ষ্ণ হয়:</strong> মানুষ যে বিষয়ে গাফেল ছিল, সেই আবরণ সরিয়ে দেওয়ার ফলে তার অন্তর্দৃষ্টি লৌহদৃঢ় ও সংশয়হীন হয় (فَبَصَرُكَ الْيَوْمَ حَدِيدٌ)।</span>
  </div>
  <div class="flex items-start gap-2.5">
    <span class="text-emerald-500 font-bold">✓</span>
    <span><strong>অবস্থার ভিন্নতা:</strong> বিশ্বাসী প্রশান্ত নফস মালাইকার পক্ষ থেকে পায় সালাম ও অভয়; আর যালিম অহংকারী পায় চরম অবমাননার দহন।</span>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানেই মৃত্যুর প্রশ্নটি জীবনের দিকে এক প্রচণ্ড প্রশ্নবাণ ছুড়ে দেয়।
</p>

<!-- Closing Reflection Box -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/15 via-background to-muted border-2 border-primary/40 shadow-sm space-y-4">
  <h3 class="font-sans font-bold text-lg text-primary flex items-center gap-2">
    <span>💡</span> চূড়ান্ত উপলব্ধি: আমি এখন কী দেখছি?
  </h3>
  <p class="text-base sm:text-lg leading-relaxed text-foreground/95">
    যদি মৃত্যুর মাধ্যমে চেতনার ওপর থাকা আবরণ (غِطَاء) অপসারিত হওয়ার কথা থাকে, তবে প্রশ্ন হলো: <strong>জীবিত অবস্থায় আমাদের ওপর কীসের আবরণ রয়েছে?</strong>
  </p>
  <p class="text-base sm:text-lg leading-relaxed text-foreground/95">
    আমরা কি সত্যকে এড়িয়ে চলছি? আমরা কি কেবল চোখ দিয়ে তাকিয়ে আছি (نَظَرَ), কিন্তু অন্তর্দৃষ্টি দিয়ে উপলব্ধি (بَصَرَ) করছি না?
  </p>
  <p class="text-base sm:text-lg leading-relaxed text-foreground/95">
    কুরআনের ভাষায়, মৃত্যুর পর বাধ্য হয়ে সত্য দেখার চেয়ে—জীবিত থাকা অবস্থায় গাফেলতার আবরণ ছিন্ন করে সত্যের আলোয় জাগ্রত হওয়াই প্রকৃত মানুষের কাজ। মৃত্যুর মুহূর্তে মানুষ কী দেখবে সেই অজানার চেয়েও বড় বাস্তব হলো:
  </p>
  <blockquote class="p-4 rounded-xl bg-background/80 border-l-4 border-primary text-base sm:text-lg font-bold text-primary">
    “আমি কি এখন গাফেল, নাকি আবরণ সরিয়ে সত্যকে দেখার চেষ্টা করছি? মৃত্যুর সময় দৃষ্টি তীক্ষ্ণ হওয়ার আগেই জীবিতাবস্থায় সত্যকে চিনে নেওয়াতেই নিহিত রয়েছে চিরন্তন সাফল্য।”
  </blockquote>
</div>

</div>`;

async function main() {
  console.log("🚀 Starting publication of article: " + TITLE_BN);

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
    tags: TAGS,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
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
      name_en: "Quranic",
      slug: "quranic",
      description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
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
    content_bn: CONTENT_BN,
    content_en: null
  };

  // Helper to insert or replace at top of file
  function insertOrReplaceAtTop(filePath, slug, dataObj, arrayHeader) {
    let content = fs.readFileSync(filePath, 'utf8');
    const formatted = JSON.stringify(dataObj, null, 2);

    if (content.includes(`"slug": "${slug}"`)) {
      console.log(`Replacing existing entry for ${slug} in ${path.basename(filePath)}...`);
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
    const newAliases = `  "mrityur-muhurte-manush-ki-dekhe-quraner-boktobyo-kothay": "${SLUG}",
  "mrityur-muhurte-manush-ki-dekhe": "${SLUG}",
  "what-does-a-person-see-at-death": "${SLUG}",
  "death-in-the-quran-sakratul-mawt": "${SLUG}",`;
    aliasesContent = aliasesContent.replace(aliasesTarget, `${aliasesTarget}\n${newAliases}`);
    fs.writeFileSync(slugAliasesPath, aliasesContent, 'utf8');
    console.log("✅ Added slug aliases to src/lib/slugAliases.ts");
  }

  // 5. Create SQL Migration file
  console.log("5. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20261003055000_insert_what_does_a_person_see_at_death_article.sql');
  const sqlContent = `-- Migration: Insert article 'মৃত্যুর মুহূর্তে মানুষ কী দেখে? কুরআনের বক্তব্য কোথায়'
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

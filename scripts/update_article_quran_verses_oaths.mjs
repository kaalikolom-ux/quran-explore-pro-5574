import { createClient } from '@supabase/supabase-js';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SUPABASE_URL = 'https://djoshusyzfsndnmwpoxd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const ARTICLE_ID = '9a0ab51f-3518-4701-8885-06b6945c0625';
const SLUG = 'quran-verses-not-oaths-attention-new-translation';
const TITLE_BN = 'কুরআনের কিছু আয়াতে “শপথ” নয়: দৃষ্টি আকর্ষণের নতুন অনুবাদ';
const TITLE_EN = 'Not Oaths in the Quran: A New Translation Drawing Attention to Cosmic Signs';
const EXCERPT_BN = 'পবিত্র কুরআনের কিছু আয়াতে প্রচলিত “শপথ” বা “কসম” অনুবাদের পরিবর্তে মহাজাগতিক নিদর্শন ও মানবীয় চিন্তাশক্তির প্রতি ঐশ্বরিক দৃষ্টি আকর্ষণের এক যুক্তিগ্রাহ্য ও আধুনিক বিশ্লেষণ। লেখক: আলম এম.।';
const EXCERPT_EN = 'A rational and linguistic exploration presenting a fresh translation of Quranic verses traditionally translated as oaths, refocusing on divine invitations to contemplate cosmic signs by Alam M.';
const AUTHOR_ID = '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1';
const CATEGORY_ID = '9397b0e6-f196-47a1-80bd-fdfc98f82015'; // কুরআনিক
const RESEARCH_CATEGORY_ID = 'e5a19d08-41fb-489d-905e-88c9f52a71b2'; // গবেষণা

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'আলম এম.',
  'শপথ',
  'কুরআন গবেষণা',
  'ভাষাতত্ত্ব',
  'তাফসির',
  'মহাজাগতিক নিদর্শন'
];

const CATEGORY_IDS = [CATEGORY_ID, RESEARCH_CATEGORY_ID];

const CONTENT_BN = `
<div class="space-y-8 font-serif">

  <!-- ভূমিকা ও প্রেক্ষাপট -->
  <section class="my-8 space-y-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>ভূমিকা ও প্রেক্ষাপট</span>
      </h2>
    </div>
  </section>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-3.5">
    পবিত্র কুরআনের অনেক প্রচলিত বাংলা অনুবাদে <strong>“فَلَا أُقْسِمُ”</strong> (ফালা উকসিমু), <strong>“لَا أُقْسِمُ”</strong> (লা উকসিমু) কিংবা কসমের হরফ হিসেবে পরিচিত <strong>“و”</strong> (ওয়া)-কে “আমি শপথ করছি”, “কসম করছি” বা “শপথ” হিসেবে অনুবাদ করা হয়েছে। কিন্তু এই আয়াতগুলোর গভীর প্রেক্ষাপট ও মূল উদ্দেশ্য লক্ষ্য করলে দেখা যায়, এগুলোতে প্রচলিত গৎবাঁধা অর্থের চেয়ে গভীর এক চিন্তার খোরাক রয়েছে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-3.5">
    মহান আল্লাহ তাআলা নিজেই সমস্ত সৃষ্টির একমাত্র স্রষ্টা। নক্ষত্র, গোধূলি, নগর, রাত, দিন, সূর্য, চন্দ্র বা মানুষের আত্মা—এগুলো সবই তাঁর নিজস্ব সৃষ্টি। সার্বভৌম ও পরম ক্ষমতার অধিকারী স্রষ্টা তাঁর নিজেরই সৃষ্ট কোনো বস্তুর নামে মানুষের মতো কসম বা শপথ করবেন, তা তাঁর ঐশ্বরিক মহত্ত্ব ও মর্যাদার সঙ্গে সঙ্গতিপূর্ণ নয়। বরং এসব আয়াতে আল্লাহ তাআলা তাঁর সৃষ্টির অনন্য নিদর্শনগুলোর প্রতি মানুষের দৃষ্টি আকর্ষণ করছেন। এর মূল উদ্দেশ্য হলো—মানুষ যেন এই প্রাকৃতিক ও আধ্যাত্মিক নিদর্শনগুলো নিয়ে গভীরভাবে চিন্তা করে, মহাজাগতিক বিন্যাস উপলব্ধি করে এবং স্রষ্টার কুদরত সম্পর্কে সচেতন হয়।
  </p>

  <!-- মূল বক্তব্য কলআউট বক্স -->
  <div class="my-6 p-5 sm:p-6 rounded-xl bg-primary/10 border-l-4 border-primary space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-base font-serif">
      <span>💡</span>
      <span>সারসংক্ষেপ ও মূল দৃষ্টিভঙ্গি</span>
    </div>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      সার্বভৌম ও পরম ক্ষমতার অধিকারী স্রষ্টা কোনো সৃষ্টির নামে শপথ করেন না; বরং তিনি মহাজাগতিক ও মনস্তাত্ত্বিক নিদর্শনের দিকে মানুষের দৃষ্টি আকর্ষণ করে গভীর চিন্তাভাবনা ও গবেষণার উদাত্ত আহ্বান জানান।
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-3.5">
    তাই এই নিবন্ধে সেই আয়াতগুলোর একটি যুক্তিগ্রাহ্য নতুন অনুবাদ উপস্থাপন করা হলো, যেখানে “শপথ” শব্দটি পরিহার করে “দৃষ্টি দাও”, “লক্ষ্য করো” বা “চিন্তা করো” অর্থে অনুবাদ সাজানো হয়েছে।
  </p>

  <!-- নতুন অনুবাদ বিভাগ -->
  <section class="my-10 space-y-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>নতুন অনুবাদ: দৃষ্টি আকর্ষণ ও নিদর্শনের ভাবার্থ</span>
      </h2>
    </div>
  </section>

  <!-- কুরআনিক আয়াত তুলনামূলক টেবিল -->
  <div class="my-6 overflow-hidden rounded-2xl border border-border/70 shadow-sm bg-card">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
        <thead>
          <tr class="bg-primary/10 border-b border-border/80 text-foreground font-bold">
            <th class="py-3.5 px-4 sm:px-6 whitespace-nowrap text-primary">সূরা ও আয়াত</th>
            <th class="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap text-primary">মূল আরবি পাঠ</th>
            <th class="py-3.5 px-4 sm:px-6">প্রস্তাবিত নতুন অনুবাদ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60">
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-ওয়াকিয়া ৫৬:৭৫</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">فَلَا أُقْسِمُ بِمَوَاقِعِ النُّجُومِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">অতএব, নক্ষত্রসমূহের অবস্থানগুলোর দিকে দৃষ্টি দাও।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors bg-muted/10">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-ওয়াকিয়া ৫৬:৭৬</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَإِنَّهُ لَقَسَمٌ لَّوْ تَعْلَمُونَ عَظِيمٌ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">আর নিশ্চয়ই তা এক মহৎ বিভাজন/বিন্যাস, যদি তোমরা জানতে।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-হাক্কাহ ৬৯:৩৮</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">فَلَا أُقْسِمُ بِمَا تُبْصِرُونَ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">অতএব, তোমরা যা দেখতে পাও তার দিকে দৃষ্টি দাও।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors bg-muted/10">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-হাক্কাহ ৬৯:৩৯</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَمَا لَا تُبْصِرُونَ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">এবং যা তোমরা দেখতে পাও না তার প্রতিও।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-মাআরিজ ৭০:৪০</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">فَلَا أُقْسِمُ بِرَبِّ الْمَشَارِقِ وَالْمَغَارِبِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">অতএব, পূর্ব ও পশ্চিমের প্রতিপালকের দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-কিয়ামাহ ৭৫:১</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">উত্থান ও জবাবদিহিতার দিনটির প্রতি মনোযোগ দাও। <span class="text-xs text-muted-foreground block sm:inline font-sans">(Reflect upon the Day of Rising and Accountability.)</span></td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors bg-muted/10">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-কিয়ামাহ ৭৫:২</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّামَةِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">আর (নিজের ভেতরের) সেই অনুতপ্ত ও আত্ম-সচেতন বিবেকের দিকে মনোযোগ দাও। <span class="text-xs text-muted-foreground block sm:inline font-sans">(And contemplate that self-accusing and conscious soul within.)</span></td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আত-তাকভীর ৮১:১৫</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">فَلَا أُقْسِمُ بِالْخُنَّسِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">অতএব, পিছনে সরে যাওয়া নক্ষত্রগুলোর দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors bg-muted/10">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-ইনশিকাক ৮৪:১৬</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">فَلَا أُقْسِمُ بِالشَّفَقِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">অতএব, গোধূলির দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-বালাদ ৯০:১</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">(কাফিরদের ধারণা ভেঙে দিয়ে) না, বরং তোমরা এই নগরের দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors bg-muted/10">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-লাইল ৯২:১</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَاللَّيْلِ إِذَا يَغْشَى</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">আচ্ছন্নকারী বা ঢেকে ফেলা রাতের দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আল-লাইল ৯২:২</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَالنَّهَارِ إِذَا تَجَلَّى</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">আর উদ্ভাসিত বা আলোকিত দিনের দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors bg-muted/10">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আদ-দুহা ৯৩:১</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَالضُّحَى</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">পূর্বাহ্নের রোদ বা দিনের আলোর প্রসারের দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আদ-দুহা ৯৩:২</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَاللَّيْلِ إِذَا سَجَى</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">আর রাতের দিকে লক্ষ্য করো যখন তা নিঝুম হয়ে যায়।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors bg-muted/10">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আশ-শামস ৯১:১</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَالشَّمْسِ وَضُحَاهَا</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">সূর্য এবং তার উজ্জ্বল কিরণের দিকে লক্ষ্য করো।</td>
          </tr>
          <tr class="hover:bg-muted/40 transition-colors">
            <td class="py-3 px-4 sm:px-6 font-semibold whitespace-nowrap text-primary/90">আশ-শামস ৯১:২</td>
            <td class="py-3 px-4 sm:px-6 text-right font-arabic text-xl sm:text-2xl text-foreground font-medium" dir="rtl">وَالْقَمَرِ إِذَا تَلَاهَا</td>
            <td class="py-3 px-4 sm:px-6 text-foreground/90 font-medium">আর চাঁদের দিকে লক্ষ্য করো যখন তা সূর্যের পশ্চাতে আসে।</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- হাইলাইট করা কুরআনিক আয়াত কার্ডসমূহ -->
  <div class="my-8 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-ওয়াকিয়া (৫৬:৭৫-৭৬)
    </div>
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2 select-all" dir="rtl">
      فَلَا أُقْسِمُ بِمَوَاقِعِ النُّجُومِ ۝ وَإِنَّهُ لَقَسَمٌ لَّوْ تَعْلَمُونَ عَظِيمٌ
    </p>
    <div class="pt-3 border-t border-border/70 text-base sm:text-lg text-foreground/90 leading-relaxed font-serif">
      <p class="font-medium text-primary">নতুন অনুবাদ ও ভাবার্থ:</p>
      <p>“অতএব, নক্ষত্রসমূহের অবস্থানগুলোর দিকে দৃষ্টি দাও। আর নিশ্চয়ই তা এক মহৎ বিভাজন/বিন্যাস, যদি তোমরা জানতে।”</p>
    </div>
  </div>

  <div class="my-8 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-কিয়ামাহ (৭৫:১-২)
    </div>
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2 select-all" dir="rtl">
      لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ ۝ وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ
    </p>
    <div class="pt-3 border-t border-border/70 text-base sm:text-lg text-foreground/90 leading-relaxed font-serif">
      <p class="font-medium text-primary">নতুন অনুবাদ ও ভাবার্থ:</p>
      <div class="space-y-1.5 mt-1">
        <p>“(৭৫:১) উত্থান ও জবাবদিহিতার দিনটির প্রতি মনোযোগ দাও। <span class="text-sm font-sans text-muted-foreground">(Reflect upon the Day of Rising and Accountability.)</span>”</p>
        <p>“(৭৫:২) আর (নিজের ভেতরের) সেই অনুতপ্ত ও আত্ম-সচেতন বিবেকের দিকে মনোযোগ দাও। <span class="text-sm font-sans text-muted-foreground">(And contemplate that self-accusing and conscious soul within.)</span>”</p>
      </div>
    </div>
  </div>

  <!-- ব্যাখ্যা ও ব্যাকরণগত বিশ্লেষণ -->
  <section class="my-10 space-y-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>ব্যাখ্যা ও ব্যাকরণগত বিশ্লেষণ</span>
      </h2>
    </div>
  </section>

  <!-- ১. নিদর্শন বনাম শপথ -->
  <div class="p-5 sm:p-6 rounded-xl border border-border/60 bg-muted/20 space-y-3 my-4">
    <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground/95 flex items-center gap-2">
      <span class="inline-block size-2 rounded-full bg-primary/70"></span>
      <span>১. নিদর্শন বনাম শপথ: স্বয়ংস্পষ্ট সত্যের উপস্থাপন</span>
    </h3>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      উপরের আয়াতগুলোতে আল্লাহ তাআলা প্রকৃতির বিভিন্ন রূপ ও নিয়মের অবতারণা করেছেন—যেমন নক্ষত্রের কক্ষপথ, মহাপ্রলয়, মানুষের মনস্তত্ত্ব, সূর্য-চন্দ্রের আবর্তন, এবং দিন ও রাতের বৈজ্ঞানিক ক্রমান্বয়। এগুলো প্রতিটিই আল্লাহর অস্তিত্বের জীবন্ত প্রমাণ। সত্য যেখানে স্বয়ং স্পষ্ট, সেখানে সত্যতা প্রমাণের জন্য আলাদা কোনো শপথের আবশ্যকতা থাকে না। বরং প্রধান কাজ হলো এই প্রাকৃতিক পরিবর্তনের দিকে মানুষের মনকে ধাবিত করা।
    </p>
  </div>

  <!-- ২. হরফ 'ওয়া' এবং 'লা' -->
  <div class="p-5 sm:p-6 rounded-xl border border-border/60 bg-muted/20 space-y-3 my-4">
    <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground/95 flex items-center gap-2">
      <span class="inline-block size-2 rounded-full bg-primary/70"></span>
      <span>২. হরফ 'ওয়া' (و) এবং 'লা' (لَا)-এর ব্যাকরণগত দৃষ্টিভঙ্গি</span>
    </h3>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      আরবী ব্যাকরণ অনুযায়ী, <strong>“لَا أُقْسِمُ”</strong> বা <strong>“فَلَا أُقْسِمُ”</strong>-এর শুরুতে থাকা <strong>“لَا”</strong> (লা)-কে যদি নেতিবাচক বা পূর্ববর্তী কোনো ভ্রান্ত ধারণার খণ্ডন অর্থে নেওয়া হয়, তবে অর্থ দাঁড়ায়: “আমি শপথ করছি না” বা “এখানে শপথের কোনো প্রয়োজন নেই।” যেমন সূরা আল-বালাদের শুরুতে এই 'লা' দিয়ে কাফিরদের এই ভ্রান্ত ধারণাকে খণ্ডন করা হয়েছে যে দুনিয়ার জীবনই শেষ।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      একইভাবে সূরা আল-লাইল, আদ-দুহা এবং আশ-শামস-এর শুরুতে ব্যবহৃত হরফ <strong>“و”</strong> (ওয়া)-কে কসম বা শপথের অর্থ না দিয়ে, সেটিকে মনোযোগ আকর্ষণের সূচনা বা <em>"অবস্থার প্রতি ইঙ্গিতকারী হরফ"</em> হিসেবে দেখলে অর্থটি অনেক বেশি সাবলীল হয়। এর মাধ্যমে আল্লাহ মূলত রাত, দিন, সূর্য বা চাঁদের মতো মহাজাগতিক কাঠামোর দিকে মানুষের চিন্তাশক্তিকে খাটাতে বলেছেন।
    </p>
  </div>

  <!-- উপসংহার -->
  <section class="my-10 space-y-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>উপসংহার ও চিন্তাশীলতার আহ্বান</span>
      </h2>
    </div>
  </section>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-3.5">
    কুরআনের এই আয়াতগুলো মানবজাতিকে অন্ধ অনুকরণ ছেড়ে এক গভীর বৈজ্ঞানিক ও আধ্যাত্মিক চিন্তাশীলতার দিকে আহ্বান করে। শপথের প্রচলিত অনুবাদে যে একধরনের মানবিক সীমাবদ্ধতা প্রকাশ পায়, তা এই ঐশ্বরিক বাণীর মূল সুরের সঙ্গে পুরোপুরি সামঞ্জস্যপূর্ণ নয়।
  </p>

  <!-- সমাপ্তি কলআউট বক্স -->
  <div class="my-6 p-5 sm:p-6 rounded-xl bg-primary/10 border-l-4 border-primary space-y-2">
    <div class="flex items-center gap-2 text-primary font-bold text-base font-serif">
      <span>💡</span>
      <span>চূড়ান্ত শিক্ষা ও প্রতিফলন</span>
    </div>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      নতুন অনুবাদে “শপথ” পরিহার করে “দৃষ্টি দাও” বা “লক্ষ্য করো” শব্দবন্ধের ব্যবহার কুরআনের সার্বজনীন, যৌক্তিক ও বৈজ্ঞানিক দৃষ্টিভঙ্গিকে আরও নিখুঁত, আধুনিক এবং হৃদয়গ্রাহী করে তোলে।
    </p>
  </div>

</div>
`.trim();

function escapeSql(str) {
  if (str === null || str === undefined) return 'NULL';
  return `'${String(str).replace(/'/g, "''")}'`;
}

async function main() {
  console.log('========================================================');
  console.log('🔄 UPDATING ARTICLE: 75:1 and 75:2 revised translations');
  console.log('========================================================\n');

  // 1. Supabase Update
  console.log('1. Updating article in Supabase...');
  try {
    const { error: sbError } = await supabase
      .from('articles')
      .update({
        content_bn: CONTENT_BN,
        updated_at: new Date().toISOString()
      })
      .eq('slug', SLUG);

    if (sbError) {
      console.warn('⚠️ Supabase update warning:', sbError.message);
    } else {
      console.log('✅ Supabase article updated successfully!');
    }
  } catch (err) {
    console.warn('⚠️ Supabase network error:', err.message);
  }

  // 2. Cloudflare D1 Update
  console.log('\n2. Updating article in Cloudflare D1...');
  const d1Sql = `
UPDATE articles SET
  content_bn = ${escapeSql(CONTENT_BN)},
  updated_at = datetime('now')
WHERE slug = ${escapeSql(SLUG)};
`.trim();

  const tempSqlFile = path.resolve('temp_update_75.sql');
  fs.writeFileSync(tempSqlFile, d1Sql, 'utf8');

  try {
    const wranglerBin = path.resolve('node_modules/wrangler/bin/wrangler.js');
    const cmd = fs.existsSync(wranglerBin)
      ? `"${process.execPath}" "${wranglerBin}" d1 execute quran-explore-db --remote --file="${tempSqlFile}" -y`
      : `bun x wrangler d1 execute quran-explore-db --remote --file="${tempSqlFile}" -y`;
    execSync(cmd, { stdio: 'inherit' });
    console.log('✅ Article successfully updated in Cloudflare D1!');
  } catch (err) {
    console.error('❌ Cloudflare D1 update error:', err.message);
  } finally {
    if (fs.existsSync(tempSqlFile)) fs.unlinkSync(tempSqlFile);
  }

  // 3. Update staticArticlesData.ts
  console.log('\n3. Updating in src/lib/staticArticlesData.ts...');
  const dataFilePath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataFilePath, 'utf8');

  // First, update fala-uqsimu-la-uqsimu-quran 75:1 and 75:2 to match
  dataContent = dataContent.replace(
    /“<strong>কিয়ামতের দিনটি সম্পর্কে ভেবে দেখো<\/strong>।”/g,
    '“<strong>উত্থান ও জবাবদিহিতার দিনটির প্রতি মনোযোগ দাও</strong>। <span class=\\"text-xs text-muted-foreground block font-sans\\">(Reflect upon the Day of Rising and Accountability.)</span>”'
  );
  dataContent = dataContent.replace(
    /“আর <strong>\(নিজের ভেতরের\) তিরস্কারকারী আত্মার দিকে মনোযোগ দাও<\/strong>।”/g,
    '“আর <strong>(নিজের ভেতরের) সেই অনুতপ্ত ও আত্ম-সচেতন বিবেকের দিকে মনোযোগ দাও</strong>। <span class=\\"text-xs text-muted-foreground block font-sans\\">(And contemplate that self-accusing and conscious soul within.)</span>”'
  );

  // Now update quran-verses-not-oaths-attention-new-translation inside staticArticlesData.ts
  const staticDataItem = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: '2026-10-17T18:35:14.032Z',
    created_at: '2026-10-17T18:35:14.032Z',
    updated_at: '2026-10-20T06:50:00.000Z',
    tags: TAGS,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_ID,
    category_ids: CATEGORY_IDS,
    author: {
      id: AUTHOR_ID,
      name_bn: 'আলম এম.',
      name_en: 'Alam M',
      bio_bn: 'কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।',
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: 'https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp'
    },
    category: {
      id: CATEGORY_ID,
      name_bn: 'কুরআনিক',
      name_en: 'Quranic',
      slug: 'quranic',
      description_bn: 'পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।',
      description_en: 'Quranic reflections, deep contemplation, and thematic explorations.',
      sort_order: 2,
      is_restricted: false,
      show_in_menu: true
    },
    categories: [
      {
        id: CATEGORY_ID,
        name_bn: 'কুরআনিক',
        name_en: 'Quranic',
        slug: 'quranic'
      },
      {
        id: RESEARCH_CATEGORY_ID,
        name_bn: 'গবেষণা',
        name_en: 'Research',
        slug: 'research'
      }
    ],
    content_bn: CONTENT_BN,
    content_en: null
  };

  const articleBlockStart = dataContent.indexOf(`"id": "${ARTICLE_ID}"`);
  if (articleBlockStart !== -1) {
    // Find the enclosing object { ... } and replace it
    const objStart = dataContent.lastIndexOf('{', articleBlockStart);
    // Find the end of this object before the next article or array end
    const nextObj = dataContent.indexOf('\n{\n  "id":', articleBlockStart);
    const objEnd = nextObj !== -1 ? nextObj : dataContent.indexOf('\n];', articleBlockStart);
    const replacement = JSON.stringify(staticDataItem, null, 2) + (nextObj !== -1 ? ',\n' : '\n');
    dataContent = dataContent.slice(0, objStart) + replacement + dataContent.slice(objEnd);
    console.log('✅ Successfully updated existing article entry in staticArticlesData.ts!');
  } else {
    const dataJsonString = JSON.stringify(staticDataItem, null, 2);
    dataContent = dataContent.replace(
      'export const STATIC_ARTICLES: StaticArticleData[] = [',
      `export const STATIC_ARTICLES: StaticArticleData[] = [\n  ${dataJsonString},`
    );
    console.log('✅ Added article to STATIC_ARTICLES in staticArticlesData.ts!');
  }

  fs.writeFileSync(dataFilePath, dataContent, 'utf8');

  console.log('\n🎉 Article 75:1 and 75:2 update complete!');
}

main().catch(console.error);

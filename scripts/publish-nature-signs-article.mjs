// scripts/publish-nature-signs-article.mjs
// Automated publisher for the article: "কুরআনের আয়াতে প্রকৃতি, মহাবিশ্ব ও সৃষ্টির নিদর্শন" by Alam M.

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = "477bd9bd-5dfc-4a01-a87e-adfbe8ed505b";
const ARTICLE_SLUG = "nature-universe-and-creation-signs-in-quranic-verses";
const PUBLISHED_DATE = "2026-10-05T16:00:00.000Z";

const title_bn = "কুরআনের আয়াতে প্রকৃতি, মহাবিশ্ব ও সৃষ্টির নিদর্শন";
const title_en = "Nature, Universe and Signs of Creation in Quranic Verses";

const excerpt_bn = "কুরআন নিজেকে এমন এক কিতাব হিসেবে উপস্থাপন করে যার আয়াত মানুষকে চিন্তা ও পর্যবেক্ষণের আহ্বান জানায়। উদয়াচল-অস্তাচল, মহাবিশ্ব সঙ্কোচন, লোহা, সমুদ্রের অন্ধকার, জীবজগৎ ও মানবদেহের সূক্ষ্ম বিন্যাসকে বিচ্ছিন্ন তথ্য হিসেবে নয়, বরং ঐশী নিদর্শন ও তাদাব্বুরের সামগ্রিক প্রেক্ষাপটে আলম এম.-এর বিশ্লেষণধর্মী গবেষণা নিবন্ধ।";
const excerpt_en = "An insightful exploration of nature, cosmology, and the signs of creation in Quranic verses, moving beyond isolated scientific claims to examine linguistic roots, balance, and holistic tadabbur by Alam M.";

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "প্রকৃতি",
  "মহাবিশ্ব",
  "সৃষ্টির নিদর্শন",
  "তাদাব্বুর",
  "শব্দতত্ত্ব",
  "বিজ্ঞান ও কুরআন",
  "আল-হাদীদ",
  "সূরা আলে ইমরান",
  "আলম এম."
];

const author = {
  "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "name_bn": "আলম এম.",
  "name_en": "Alam M",
  "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryPrimary = {
  "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "name_bn": "কুরআনিক",
  "name_en": "Quranic",
  "slug": "quranic",
  "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
  "sort_order": 2,
  "is_restricted": false,
  "show_in_menu": true
};

const categorySecondary = {
  "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
  "name_bn": "গবেষণা",
  "name_en": "Research",
  "slug": "research",
  "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
  "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
  "sort_order": 4,
  "is_restricted": false,
  "show_in_menu": true
};

const categories = [categoryPrimary, categorySecondary];

const content_bn = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-primary/5 to-transparent border-l-4 border-emerald-600 shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক গবেষণা</span>
      <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 font-sans">কসমোলজি ও জীবজগৎ</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• পাঠকাল: ১৪ মিনিট</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      কুরআনের আয়াতে প্রকৃতি, মহাবিশ্ব ও সৃষ্টির নিদর্শন
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      কুরআন নিজেকে এমন একটি কিতাব হিসেবে উপস্থাপন করে, যার প্রতিটি আয়াত মানুষকে চিন্তা, গভীর পর্যবেক্ষণ ও উপলব্ধির দিকে আহ্বান জানায়। আকাশ, পৃথিবী, রাত-দিন, পানি, সমুদ্র, জীবজগৎ, মানবদেহ এবং সৃষ্টির পরিবর্তনশীল অবস্থার প্রতি বারবার মানবজাতির দৃষ্টি আকর্ষণ করা হয়েছে।
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
      এই আয়াতগুলোর সবচেয়ে তাৎপর্যপূর্ণ বৈশিষ্ট্য হলো—এগুলো কোনো বিচ্ছিন্ন বা শুষ্ক প্রাকৃতিক তথ্যের খণ্ডচিত্র নয়; বরং সমগ্র প্রকৃতিকে মানুষের বোধোদয়ের জন্য <strong>“আয়াত” (آيَات)</strong>—অর্থাৎ জীবন্ত ঐশী নিদর্শন হিসেবে উপস্থাপন করে।
    </p>
  </div>
</div>

<!-- Master Overview Table -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">🌌</span>
      <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
        কুরআনে আলোচিত প্রাকৃতিক ও মহাজাগতিক নিদর্শনসমূহের নির্ঘণ্ট
      </h3>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সারসংক্ষেপ সারণী
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/40 text-foreground">
          <th class="p-2.5 font-bold">বিষয়</th>
          <th class="p-2.5 font-bold">কুরআনিক শব্দ ও ধাতু</th>
          <th class="p-2.5 font-bold">আয়াত সূত্র</th>
          <th class="p-2.5 font-bold">কেন্দ্রীয় তাৎপর্য ও তাদাব্বুর</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">উদয়াচল ও অস্তাচলের বহুত্ব</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">الْمَشَارِقِ وَالْمَغَارِبِ (ش-ر-ق / غ-ر-ب)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৭০:৪০, ৭৩:৯</span></td>
          <td class="p-2.5 text-muted-foreground">মহাজাগতিক উদয়-অস্তের বহুস্তরীয় ব্যবস্থা ও সার্বিক সার্বভৌমত্ব।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">মহাবিশ্ব গুটিয়ে নেওয়ার উপমা</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">نَطْوِي السَّمَاءَ كَطَيِّ السِّجِلِّ (ط-و-ي)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">২১:১০৪</span></td>
          <td class="p-2.5 text-muted-foreground">সৃষ্টির সূচনা যেমন হয়েছিল, তেমনি বর্তমান বিন্যাসের সংকোচন ও রূপান্তর।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">ভয়ানকতায় বয়সের রূপান্তর</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">يَجْعَلُ الْوِلْدَانَ شِيبًا (ش-ي-ب)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৭৩:১৭</span></td>
          <td class="p-2.5 text-muted-foreground">চরম মনস্তাত্ত্বিক চাপ ও আতঙ্কের অভিঘাতে বয়োচিহ্নের তাৎক্ষণিক পরিবর্তন।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">আকাশের দ্বার ও দৃষ্টির বিভ্রান্তি</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">فَظَلُّوا فِيهِ يَعْرُجُونَ (ع-ر-ج / س-ك-ر)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">১৫:১৪–১৫</span></td>
          <td class="p-2.5 text-muted-foreground">মহাকাশে আরোহণের সময় চাক্ষুষ বাস্তবতার আচ্ছন্নতা ও জাদুমুগ্ধ অনুভূতি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">পাথর বা লোহায় রূপান্তর</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">كُونُوا حِجَارَةً أَوْ حَدِيدًا (ح-د-د)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">১৭:৪৯–৫০</span></td>
          <td class="p-2.5 text-muted-foreground">পদার্থের যে অবস্থাতেই শরীর বিলীন হোক, পুনরুজ্জীবনে স্রষ্টার অসীম ক্ষমতা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">মাকড়সার ঘরের দুর্বলতা</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">اتَّخَذَتْ بَيْتًا (ع-ن-ك-ب-ت)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">২৯:৪১</span></td>
          <td class="p-2.5 text-muted-foreground">মিথ্যা আশ্রয় ও অবলম্বনের চরম ভঙ্গুরতার জীবতাত্ত্বিক উপমা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">আঙুলের অগ্রভাগের সূক্ষ্মতা</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">نُّسَوِّيَ بَنَانَهُ (ب-ن-ن)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৭৫:৩–৪</span></td>
          <td class="p-2.5 text-muted-foreground">পুনর্গঠনের সময় প্রতিটি সূক্ষ্ম শারীরিক অনন্যতা যথাযথভাবে ফিরিয়ে আনা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">লোহার মহাজাগতিক অবতরণ</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">وَأَنزَلْنَا الْحَدِيدَ (ن-ز-ل / ح-د-د)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৫৭:২৫</span></td>
          <td class="p-2.5 text-muted-foreground">মহাজাগতিক অবতরণ, প্রচণ্ড শক্তি এবং সভ্যতার সার্বিক কল্যাণ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">উচ্চতায় বক্ষ সংকুচিত হওয়া</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">يَصَّعَّدُ فِي السَّمَاءِ (ض-ي-ق / ص-ع-د)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৬:১২৫</span></td>
          <td class="p-2.5 text-muted-foreground">আকাশে আরোহণকালীন বক্ষের কষ্টদায়ক সংকীর্ণতা ও অন্তরের ব্যাধির উপমা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">গভীর সমুদ্রের বহুমাত্রিক অন্ধকার</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">فِي بَحْرٍ لُّجِّيٍّ (ل-ج-ج)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">২৪:৪০</span></td>
          <td class="p-2.5 text-muted-foreground">অভ্যন্তরীণ তরঙ্গ, মেঘ ও বহুস্তরীয় অন্ধকারের মাধ্যমে আলোহীনতার চিত্র।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">পরিমিত বৃষ্টির পানি</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">مَاءً بِقَدَرٍ (ق-د-ر)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">২৩:১৮</span></td>
          <td class="p-2.5 text-muted-foreground">জীবনধারণের জন্য পানির সুনির্দিষ্ট ভারসাম্যে সংরক্ষণ ও নিয়ন্ত্রণের ক্ষমতা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold text-primary">রক্তিম গোলাপের রূপান্তর</td>
          <td class="p-2.5 font-arabic font-bold text-emerald-800 dark:text-emerald-300">فَكَانَتْ وَرْدَةً كَالدِّهَانِ (و-ر-د)</td>
          <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold text-xs">৫৫:৩৭</span></td>
          <td class="p-2.5 text-muted-foreground">আকাশ বিদীর্ণ হয়ে গলিত তেল ও রক্তিম গোলাপের দৃশ্য ধারণ করার মহাজাগতিক রূপক।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 1 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      উদয়াচল ও অস্তাচলের বহুত্ব: মহাজাগতিক পরিভ্রমণ
    </h2>
  </div>

  <p>
    কুরআনে মহাবিশ্ব সৃষ্টির নিয়ামক ও দিগন্তসমূহের বর্ণনা দিতে গিয়ে আল্লাহ সুবহানাহু ওয়া তা‘আলা ঘোষণা করেন:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      فَلَا أُقْسِمُ بِرَبِّ الْمَشَارِقِ وَالْمَغَارِبِ إِنَّا لَقَادِرُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ফালা উকসিমু বিরাব্বিল-মাশারিকি ওয়াল-মাগারিবি ইন্না লাকাদিরূন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “অতএব আমি শপথ করছি উদয়স্থানসমূহ ও অস্তস্থানসমূহের প্রতিপালকের; নিশ্চয়ই আমরা পরিপূর্ণভাবে সক্ষম।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-মা‘আরিজ (৭০:৪০)
      </span>
    </div>
  </div>

  <p>
    এখানে বিশেষভাবে লক্ষণীয় দুটি মৌলিক আরবি শব্দ:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5 font-sans">
      <div class="flex items-center justify-between">
        <span class="font-arabic font-bold text-lg text-primary">الْمَشَارِقِ (আল-মাশারিক)</span>
        <span class="text-xs font-mono px-2 py-0.5 rounded bg-muted">ধাতু: ش ر ق</span>
      </div>
      <p class="text-xs sm:text-sm text-muted-foreground">
        অর্থের মূল কেন্দ্র: পূর্বদিক, উদিত হওয়া, উদয়ের স্থান বা বহুবিধ উদয়বিন্দু।
      </p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5 font-sans">
      <div class="flex items-center justify-between">
        <span class="font-arabic font-bold text-lg text-primary">الْمَغَارِبِ (আল-মাগারিব)</span>
        <span class="text-xs font-mono px-2 py-0.5 rounded bg-muted">ধাতু: غ ر ب</span>
      </div>
      <p class="text-xs sm:text-sm text-muted-foreground">
        অর্থের মূল কেন্দ্র: পশ্চিমে গমন, অস্ত যাওয়া, অস্তের স্থান বা বহুবিধ সূর্যাস্তবিন্দু।
      </p>
    </div>
  </div>

  <p>
    কুরআন এখানে একবচন <span class="font-arabic font-bold text-primary">مَشْرِق</span> বা <span class="font-arabic font-bold text-primary">مَغْرِب</span> ব্যবহার না করে বহুবচন <span class="font-arabic font-bold text-primary">مَشَارِق</span> ও <span class="font-arabic font-bold text-primary">مَغَارِب</span> ব্যবহার করেছে। ফলে আয়াতটি কেবল একটি নির্দিষ্ট ভৌগোলিক সূর্যোদয় ও সূর্যাস্তের কথাই বলছে—এমনটি শব্দগতভাবে সীমাবদ্ধ নয়।
  </p>

  <p>
    কুরআনের অন্য আয়াতে আবার দ্বিবচন এবং একবচনের রূপও এসেছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-4 p-4 rounded-xl bg-muted/40 border border-border/80 space-y-2">
    <div class="font-arabic text-lg text-foreground text-right">
      رَبُّ الْمَشْرِقِ وَالْمَغْرِبِ لَا إِلَٰهَ إِلَّا هُوَ فَاتَّخِذْهُ وَكِيلًا
    </div>
    <div class="text-xs italic text-muted-foreground font-sans">
      (রাব্বুল-মাশরিকি ওয়াল-মাগরিবি লা ইলাহা ইল্লা হুয়া ফাত্তাখিযহু ওয়াকীলা।)
    </div>
    <div class="text-xs sm:text-sm font-serif">
      “তিনি উদয়ের ও অস্তের প্রতিপালক। তিনি ছাড়া কোনো ইলাহ নেই। অতএব তাঁকেই অভিভাবক হিসেবে গ্রহণ করো।” — <span class="font-mono font-bold text-primary">সূরা আল-মুযযাম্মিল (৭৩:৯)</span>
    </div>
  </div>

  <p>
    অর্থাৎ উদয় ও অস্তের বিচিত্র অবস্থানসমূহকে কুরআন সমগ্র সৃষ্টিজগতের এক বৃহৎ, সমন্বিত ও সুষম ব্যবস্থার নিদর্শন হিসেবে মানুষের সামনে তুলে ধরেছে।
  </p>
</div>

<!-- Section 2 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      আকাশ গুটিয়ে নেওয়ার উপমা: মহাবিশ্বের সংকোচন ও সূচনা
    </h2>
  </div>

  <p>
    কুরআন মহাবিশ্বের বর্তমান মহাজাগতিক সম্প্রসারণের পাশাপাশি তার ভবিষ্যৎ অন্তিম রূপান্তরের কথাও অত্যন্ত চমৎকার শৈল্পিক উপমায় বিবৃত করেছে:
  </p>

  <!-- Verse Blockquote Card -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      يَوْمَ نَطْوِي السَّمَاءَ كَطَيِّ السِّجِلِّ لِلْكُتُبِ ۚ كَمَا بَدَأْنَا أَوَّلَ خَلْقٍ نُّعِيدُهُ ۚ وَعْدًا عَلَيْنَا ۚ إِنَّا كُنَّا فَاعِلِينَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ইয়াওমা নাতউইস-সামা-আ কাতাইয়িস-সিজিল্লি লিল-কুতুবি কামা বাদানা আওয়ালা খালকিন নু‘ঈদুহু; ওয়াদান ‘আলাইনা; ইন্না কুন্না ফা‘ইলীন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “যেদিন আমরা আকাশকে গুটিয়ে নেব, যেমন লিখিত দলিলের জন্য রেজিস্ট্রি বা নথি গুটিয়ে নেওয়া হয়। যেভাবে আমরা প্রথম সৃষ্টির সূচনা করেছিলাম, সেভাবেই তা পুনরায় ফিরিয়ে আনব। এটি আমাদের ওপর অর্পিত প্রতিশ্রুতি; নিশ্চয়ই আমরা তা সম্পাদনকারী।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-আম্বিয়া (২১:১০৪)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>نَطْوِي (নাতউই)</strong> শব্দটি নিষ্পন্ন হয়েছে <strong>ط ـ و ـ ي (ত্বা-ওয়া-ইয়া)</strong> মূল থেকে। এর অর্থ হলো <em>গুটিয়ে নেওয়া, ভাঁজ করা, প্রসারিত বস্তুকে সংকুচিত করে একবিন্দুতে আনা</em>।
  </p>

  <p>
    আয়াতের পরবর্তী অংশে বলা হয়েছে: <span class="font-arabic font-bold text-primary">كَمَا بَدَأْنَا أَوَّلَ خَلْقٍ نُّعِيدُهُ</span>—অর্থাৎ প্রথম সৃষ্টির সূচনার সাথে ভবিষ্যৎ পুনরাবৃত্তির একটি সরাসরি যোগসূত্র নির্দেশ করা হয়েছে। সৃষ্টি স্থির বা চিরকাল অপরিবর্তনশীল কোনো কাঠামো নয়; স্রষ্টার ইচ্ছায় মহাবিশ্বের স্থান-কাল (spacetime) তার আদিম সূচনার মতোই নতুন এক বাস্তবতায় প্রত্যাবর্তিত হতে পারে।
  </p>
</div>

<!-- Section 3 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ভয়াবহতা মানুষের বয়সের চিহ্ন বদলে দিতে পারে
    </h2>
  </div>

  <p>
    কেয়ামতের ভয়াবহ মানসিক অভিঘাত কীভাবে শারীরিক পরিবর্তন ঘটাতে পারে, সূরা আল-মুযযাম্মিলে তা অসাধারণ রূপে ফুটে উঠেছে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      فَكَيْفَ تَتَّقُونَ إِن كَفَرْتُمْ يَوْمًا يَجْعَلُ الْوِلْدَانَ شِيبًا
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ফাকাইফা তাত্তাকূনা ইন কাফারতুম ইয়াওমান ইয়াজ‘আলুল-উলদানা শীবা।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “অতএব তোমরা যদি অস্বীকার করো, তবে কীভাবে নিজেদের রক্ষা করবে সেই দিন থেকে, যে দিনটি শিশুদের শ্বেতকেশী করে দেবে?”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-মুযযাম্মিল (৭৩:১৭)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>شِيبًا (শীবা)</strong> শব্দটি এসেছে <strong>ش ـ ي ـ ب (শা-ইয়া-বা)</strong> মূল থেকে, যার অর্থ বার্ধক্যজনিত শুভ্রকেশ। আয়াতটি মূলত চরম ভীতি ও সংকটের তীব্রতা প্রকাশ করতে গিয়ে এই চিত্র তুলে ধরেছে—যে শিশুর বয়স এখনো স্বাভাবিক বার্ধক্যে পৌঁছায়নি, সেই শিশুর চুলও যেন সেই দিনের আকস্মিক আতঙ্কে শুভ্র হয়ে যাবে।
  </p>
</div>

<!-- Section 4 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      আকাশের দরজা এবং দৃষ্টির বিভ্রান্তি
    </h2>
  </div>

  <p>
    কুরআনে মহাকাশ ও ঊর্ধ্বজগতে আরোহণের এক অভূতপূর্ব দৃশ্যকল্প পেশ করা হয়েছে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَلَوْ فَتَحْنَا عَلَيْهِم بَابًا مِّنَ السَّمَاءِ فَظَلُّوا فِيهِ يَعْرُجُونَ ۝ لَقَالُوا إِنَّمَا سُكِّرَتْ أَبْصَارُنَا بَلْ نَحْنُ قَوْمٌ مَّسْحُورُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়ালাও ফাতাহনা ‘আলাইহিম বাবাম মিনাস-সামাই ফাযাল্লু ফীহি ইয়া‘রুজূন। লাকালূ ইন্নামা সুক্কিরাত আবসারুনা বাল নাহনু কওমুম মাসহূরূন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “যদি আমরা তাদের জন্য আকাশের একটি দ্বার উন্মুক্ত করে দিই এবং তারা তাতে ক্রমাগত আরোহণ করতে থাকে, তবুও তারা বলবে, ‘আমাদের দৃষ্টিই যেন স্তম্ভিত বা রুদ্ধ করে দেওয়া হয়েছে; বরং আমরা তো জাদুগ্রস্ত এক সম্প্রদায়!’”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-হিজর (১৫:১৪–১৫)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>يَعْرُجُونَ (ইয়া‘রুজূন)</strong> এসেছে <strong>ع ـ ر ـ ج</strong> ধাতু থেকে, যার মধ্যে বক্ররেখায় ঊর্ধ্বগমন বা আকাশে ওঠার স্পষ্ট অর্থ রয়েছে। মানুষের চাক্ষুষ বোধ ও পৃথিবীর চেনা পরিবেশ ছেড়ে মহাকাশের গাঢ় অন্ধকারে প্রবেশের সময় যে অপটিক্যাল ও মনস্তাত্ত্বিক হতবিহ্বলতা ঘটে, আয়াতে মানুষের সেই অবিশ্বাস ও বিভ্রান্তিকে নির্দেশ করা হয়েছে।
  </p>
</div>

<!-- Section 5 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৫</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      পাথর বা লোহা হয়ে গেলেও পুনরুত্থানের অনিবার্যতা
    </h2>
  </div>

  <p>
    মৃত্যুর পর মানবদেহের নিঃশেষ হয়ে যাওয়ার সংশয় নিরসনে কুরআন এমন পদার্থকে উদাহরণ হিসেবে টেনেছে যা মাটিতে সহজে ক্ষয়প্রাপ্ত হয় না:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَقَالُوا أَإِذَا كُنَّا عِظَامًا وَرُفَاتًا أَإِنَّا لَمَبْعُوثُونَ خَلْقًا جَدِيدًا ۝ قُلْ كُونُوا حِجَارَةً أَوْ حَدِيدًا
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়া কালূ আ-ইযা কুন্না ‘ইযামাও ওয়া রুফাতান আ-ইন্না লামাব‘ূছূনা খালকান জাদীদা। কুল কূনূ হিজারাতান আও হাদীদা।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “তারা বলে, ‘আমরা যখন অস্থি ও চূর্ণবিচূর্ণ ধূলিকণায় পরিণত হব, তখনও কি আমরা নতুন সৃষ্টি হিসেবে পুনরুত্থিত হব?’ বলো, ‘তোমরা পাথর হয়ে যাও অথবা লোহা!’”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-ইসরা (১৭:৪৯–৫০)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>حِجَارَة (হিজারাহ)</strong> অর্থ পাথর এবং <strong>حَدِيد (হাদীদ)</strong> অর্থ লোহা। কুরআনের কেন্দ্রীয় বার্তা হলো—মানুষের নশ্বর দেহের উপাদান যতই পরিবর্তিত বা কঠিন ফসিল ও খনিজে পরিণত হোক না কেন, মহান স্রষ্টার পুনর্বার একত্রিত করার সক্ষমতার বাইরে কোনো পদার্থই থাকতে পারে না।
  </p>
</div>

<!-- Section 6 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৬</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      মাকড়সার ঘর: ভঙ্গুর আশ্রয় ও জীববৈচিত্র্যের উপমা
    </h2>
  </div>

  <p>
    আল্লাহ ছাড়া অন্য কোনো শক্তির ওপর ভরসা করার অসারতা বোঝাতে কুরআনে একটি অনন্য প্রাণীবিজ্ঞানের উপমা দেওয়া হয়েছে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      مَثَلُ الَّذِينَ اتَّخَذُوا مِن دُونِ اللَّهِ أَوْلِيَاءَ كَمَثَلِ الْعَنكَبُوتِ اتَّخَذَتْ بَيْتًا ۖ وَإِنَّ أَوْهَنَ الْبُيُوتِ لَبَيْتُ الْعَنكَبُوتِ ۖ لَوْ كَانُوا يَعْلَمُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (মাছালুল্লাযীনা ইত্তাখাযূ মিন দুনিল্লাহি আওলিয়া-আ কামাছালিল-‘আনকাবূতি ইত্তাখাযাত বাইতান; ওয়া ইন্না আওহানাল-বুয়ূতি লাবাইতুল-‘আনকাবূত; লাও কানূ ইয়া‘লামূন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “যারা আল্লাহ ছাড়া অন্যদের অভিভাবক হিসেবে গ্রহণ করেছে, তাদের দৃষ্টান্ত মাকড়সার মতো, যে একটি ঘর তৈরি করে। আর নিশ্চয়ই ঘরসমূহের মধ্যে সবচেয়ে দুর্বল ঘর হলো মাকড়সার ঘর; যদি তারা উপলব্ধি করত!”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-আনকাবূত (২৯:৪১)
      </span>
    </div>
  </div>

  <p>
    এখানে একটি আকর্ষণীয় ব্যাকরণগত দিক রয়েছে: <strong>اتَّخَذَتْ بَيْتًا (ইত্তাখাযাত বাইতান)</strong>—এখানে <strong>اتَّخَذَتْ</strong> ক্রিয়াটি স্ত্রীবাচক রূপে এসেছে। জীববিজ্ঞানে জানা যায় স্ত্রী মাকড়সাই প্রধানত জাল বা ঘর বোনে। তবে ব্যাকরণগত রূপের পাশাপাশি আয়াতের প্রত্যক্ষ উপমা হলো <em>আল্লাহ ব্যতীত অন্যকে অভিভাবক বা রক্ষাকর্তা মানার চরম অসহায়ত্ব</em>।
  </p>
</div>

<!-- Section 7 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৭</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      মানুষের আঙুলের অগ্রভাগ: অনন্য শারীরস্থান ও পুনর্গঠন
    </h2>
  </div>

  <p>
    মানুষের পুনরুত্থান সম্পর্কে অবিশ্বাস্য নিখুঁত ক্ষমতার সাক্ষ্য দেয় সূরা আল-কিয়ামাহ:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      أَيَحْسَبُ الْإِنسَانُ أَلَّن نَّجْمَعَ عِظَامَهُ ۝ بَلَىٰ قَادِرِينَ عَلَىٰ أَن نُّسَوِّيَ بَنَانَهُ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (আইয়াহসাবুল-ইনসানু আল্লান নাজমা‘আ ‘ইযামাহু। বালা কাদিরীনা ‘আলা আন নুসাওয়িয়া বানানাহু।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “মানুষ কি মনে করে যে আমরা তার অস্থিসমূহকে একত্রিত করব না? অবশ্যই করব! বরং আমরা তার আঙুলের অগ্রভাগসমূহও যথাযথভাবে বিন্যস্ত করতে সক্ষম।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-কিয়ামাহ (৭৫:৩–৪)
      </span>
    </div>
  </div>

  <p>
    এখানে ব্যবহৃত <strong>بَنَان (বানান)</strong> শব্দটি আঙুলের অগ্রভাগ (fingertips) বা আঙুলের সূক্ষ্ম সন্ধিস্থলের নির্দেশক। কুরআন এখানে শুধু সামগ্রিক কঙ্কালের কথা বলেনি; বরং মানুষের যে ক্ষুদ্রাতিক্ষুদ্র অংশে অনন্য ফিংগারপ্রিন্ট ও রেখা রয়েছে, তাকেও নিখুঁতভাবে পুনর্বিন্যস্ত করার ঘোষণা দিয়েছে।
  </p>
</div>

<!-- Section 8 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৮</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      লোহা: মহাজাগতিক শক্তি ও মানব সভ্যতার চাবিকাঠি
    </h2>
  </div>

  <p>
    পবিত্র কুরআনের ৫৭তম সূরাটির নামই রাখা হয়েছে <strong>আল-হাদীদ (الْحَدِيد)</strong> অর্থাৎ লোহা। আয়াতে বলা হয়েছে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়া আনযালনাল-হাদীদা ফীহি বা’সুন শাদীদুন ওয়া মানাফি‘উ লিন্নাস।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “আর আমরা লোহা অবতীর্ণ করেছি; তাতে রয়েছে প্রচণ্ড শক্তি এবং মানুষের জন্য বহুবিধ কল্যাণ।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-হাদীদ (৫৭:২৫)
      </span>
    </div>
  </div>

  <p>
    এখানে মূল শব্দ দুটি গভীর অর্থবহ:
  </p>

  <ul class="list-none space-y-2 my-2 pl-2">
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">1.</span>
      <div><strong>أَنزَلْنَا (আনযালনা):</strong> ধাতু <strong>ن ـ ز ـ ل</strong>। এর অর্থ ওপর থেকে নিচে নামানো, অবতরণ করানো। আধুনিক জ্যোতির্বিজ্ঞান নিশ্চিত করেছে যে লোহা পৃথিবীর মাটিতে উৎপাদিত হয়নি, বরং কোটি কোটি বছর পূর্বে মহাবিশ্বের বিশালাকার সুপারনোভা নক্ষত্রের অন্তর্বিস্ফোরণের মাধ্যমে পৃথিবীতে অবতীর্ণ হয়েছিল।</div>
    </li>
    <li class="flex items-start gap-2">
      <span class="text-primary font-bold">2.</span>
      <div><strong>بَأْسٌ شَدِيدٌ (বা’সুন শাদীদ):</strong> সামরিক শক্তি, কাঠামোগত কঠোরতা ও সহনশীলতা; পাশাপাশি মানুষের নির্মাণ, পরিবহন ও প্রযুক্তির মূল উৎস।</div>
    </li>
  </ul>

  <p>
    অন্যত্র হযরত দাউদ (আ.) সম্পর্কে বলা হয়েছে: <span class="font-arabic font-bold text-primary">وَأَلَنَّا لَهُ الْحَدِيدَ</span>—“আর আমরা তাঁর জন্য লোহাকে নমনীয় করে দিয়েছিলাম” (সূরা সাবা ৩৪:১০)।
  </p>
</div>

<!-- Section 9 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">৯</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সংকুচিত অন্তর ও আকাশে আরোহণের শারীরবৃত্তীয় উপমা
    </h2>
  </div>

  <p>
    হিদায়াতবঞ্চিত অন্তরের যন্ত্রণা ও সংকীর্ণতাকে কুরআন মহাকাশে আরোহণের তীব্র শারীরিক অনুভূতির সাথে তুলনা করেছে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      فَمَن يُرِدِ اللَّهُ أَن يَهْدِيَهُ يَشْرَحْ صَدْرَهُ لِلْإِسْلَامِ ۖ وَمَن يُرِدْ أَن يُضِلَّهُ يَجْعَلْ صَدْرَهُ ضَيِّقًا حَرَجًا كَأَنَّمَا يَصَّعَّدُ فِي السَّمَاءِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ফামাই ইউরিদিল্লাহু আন ইয়াহদিয়াহু ইয়াশরাহ সদরাহু লিল-ইসলাম; ওয়া মাই ইউরিদ আন ইউদিল্লাহু ইয়াজ‘আল সদরাহু দাইয়িকান হারাজান কা-আন্নামা ইয়াস্সা‘আদু ফিস-সামা।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “আল্লাহ যাকে পথনির্দেশ দিতে চান, তার বক্ষকে ইসলামের জন্য উন্মুক্ত করে দেন। আর যাকে বিপথগামী করতে চান, তার বক্ষকে এমন সংকীর্ণ ও সঙ্কুচিত করে দেন যেন সে আকাশে আরোহণ করছে!”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-আন‘আম (৬:১২৫)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>يَصَّعَّدُ فِي السَّمَاءِ (ইয়াস্সা‘আদু ফিস-সামা)</strong> রূপকের মধ্যে উচ্চতায় ওঠার সাথে সাথে বায়ুর ঘনত্ব ও অক্সিজেনের চাপ হ্রাসের ফলে মানবদেহে যে তীব্র শ্বাসকষ্ট ও বক্ষ সংকোচনের অনুভূতি তৈরি হয়, তার চমৎকার প্রাকৃতিক সাদৃশ্য বিধৃত হয়েছে।
  </p>
</div>

<!-- Section 10 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১০</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      গভীর সমুদ্রের স্তরভিত্তিক অন্ধকার ও অভ্যন্তরীণ তরঙ্গ
    </h2>
  </div>

  <p>
    কুরআনের অন্যতম বিস্ময়কর ও শক্তিশালী উপমা এসেছে সূরা আন-নূরে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      أَوْ كَظُلُمَاتٍ فِي بَحْرٍ لُّجِّيٍّ يَغْشَاهُ مَوْجٌ مِّن فَوْقِهِ مَوْجٌ مِّن فَوْقِهِ سَحَابٌ ۚ ظُلُمَاتٌ بَعْضُهَا فَوْقَ بَعْضٍ ۚ إِذَا أَخْرَجَ يَدَهُ لَمْ يَكَدْ يَرَاهَا ۗ وَمَن لَّمْ يَجْعَلِ اللَّهُ لَهُ نُورًا فَمَا لَهُ مِن نُّورٍ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (আও কা-যুলুমাতিন ফী বাহরিল-লুজ্জিয়্যিন ইয়াগশাহু মাওজুম মিন ফাওকিহি মাওজুম মিন ফাওকিহি সাহাব; যুলুমাতুন বা‘দুহা ফাওকা বা‘দ; ইযা আখরাজা ইয়াদাহু লাম ইয়াকাদ ইয়ারাহা; ওয়া মাল্লাম ইয়াজ‘আলিল্লাহু লাহু নূরান ফামা লাহু মিন নূর।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “অথবা তা গভীর অথৈ সমুদ্রের অন্ধকারের মতো; যাকে আচ্ছন্ন করে এক তরঙ্গ, তার ওপর আরেক তরঙ্গ, তার ওপর ঘন মেঘমালা। এক অন্ধকারের ওপর আরেক অন্ধকারের বহু স্তর! সে যখন নিজের হাত প্রসারিত করে, তখনও তা দেখতে পায় না। আর আল্লাহ যার জন্য কোনো আলো নির্ধারণ করেননি, তার কোনো আলো নেই।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আন-নূর (২৪:৪০)
      </span>
    </div>
  </div>

  <p>
    <strong>بَحْرٍ لُّجِّيٍّ (বাহরিন লুজ্জিয়্য)</strong> হলো গভীর অতল সমুদ্র। সমুদ্রবিজ্ঞানীরা আবিষ্কার করেছেন যে গভীর সাগরে রয়েছে অভ্যন্তরীণ তরঙ্গ (Internal Waves), যার ওপরে থাকে পৃষ্ঠতরঙ্গ (Surface Waves) এবং তার ওপরে ঘন মেঘমালা। এই একাধিক স্তরের কারণে ২০০ মিটার নিচে আলো বিলীন হয়ে যায় এবং ১০০০ মিটার গভীরে নেমে আসে সম্পূর্ণ পিচ-কালো অন্ধকার।
  </p>
</div>

<!-- Section 11 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      পানি ও পৃথিবীর জীবনের ভারসাম্য
    </h2>
  </div>

  <p>
    পানির পরিমিত অবতরণ ও স্থিতিশীলতা সম্পর্কে সূরা আল-মু’মিনূনে বলা হয়েছে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ فِي الْأَرْضِ ۖ وَإِنَّا عَلَىٰ ذَهَابٍ بِهِ لَقَادِرُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ওয়া আনযালনা মিনাস-সামাই মা-আন বিকাদারিন ফা-আসকান্নাহু ফিল-আরদি ওয়া ইন্না ‘আলা যাহাবিম বিহি লাকাদিরূন।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “আর আমরা আকাশ থেকে পরিমিতভাবে পানি অবতীর্ণ করেছি এবং তা পৃথিবীতে স্থিতিশীল রেখেছি; আর আমরা তা সম্পূর্ণরূপে অপসারণ করতেও সক্ষম।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আল-মু’মিনূন (২৩:১৮)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>بِقَدَرٍ (বিকাদারিন)</strong> শব্দটির তাৎপর্য অসাধারণ—যার অর্থ পরিমিতভাবে, নিখুঁত হিসেবে বা সুনির্দিষ্ট ভারসাম্যে। পৃথিবীতে পানি যদি অতিরিক্ত হতো তবে পৃথিবী চিরতরে ডুবে যেত, আর কম হলে মরুভূমিতে পরিণত হতো।
  </p>
</div>

<!-- Section 12 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      আকাশের রক্তিম গোলাপের মতো দৃশ্য
    </h2>
  </div>

  <p>
    মহাজাগতিক প্রলয়ের দিনে আকাশের রূপান্তরের একটি দৃশ্য এসেছে সূরা আর-রহমানে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      فَإِذَا انشَقَّتِ السَّمَاءُ فَكَانَتْ وَرْدَةً كَالدِّهَانِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ফাইযানশাক্কাতিস-সামা-উ ফাকানাত ওয়ারদাতান কালদ্দিহান।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “যখন আকাশ বিদীর্ণ হবে এবং তা রক্তিম গোলাপের মতো হয়ে যাবে, যেন গলিত তরল বা লাল চামড়া।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আর-রহমান (৫৫:৩৭)
      </span>
    </div>
  </div>

  <p>
    <strong>وَرْدَة (ওয়ারদাহ)</strong> অর্থ লাল গোলাপ এবং <strong>الدِّهَان (আদ-দিহান)</strong> অর্থ গলিত তেল বা উজ্জ্বল চামড়া। দূর মহাবিশ্বে তারকার বিস্ফোরণের সময় সৃষ্ট রঙিন নেবুলার মতো দৃশ্যকল্প দিয়ে কুরআন শেষ দিনের মহাজাগতিক রূপান্তরের চিত্র তুলে ধরেছে।
  </p>
</div>

<!-- Section 13 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সৃষ্টি সম্পর্কে চিন্তার ঐশী আহ্বান: উলিল আলবাব
    </h2>
  </div>

  <p>
    এই সমস্ত মহাজাগতিক ও প্রাকৃতিক বর্ণনার শেষে কুরআনের মৌলিক দিকনির্দেশনাটি এসেছে সূরা আলে ইমরানে:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (ইন্না ফী খালকিস-সামাওয়াতি ওয়াল-আরদি ওয়াখতিলাফিল-লাইলি ওয়ান-নাহারি লা-আয়াতিল লি-উলিল-আলবাব।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “নিশ্চয়ই আকাশসমূহ ও পৃথিবীর সৃষ্টিতে এবং রাত ও দিনের আবর্তনে বোধসম্পন্ন প্রজ্ঞাবানদের জন্য নিদর্শন রয়েছে।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আলে ইমরান (৩:১৯০)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong>أُولِي الْأَلْبَاب (উলিল আলবাব)</strong> বলতে বোঝানো হয়েছে সেই মানুষদের, যারা চিন্তার গভীর অন্তঃসারে (লুব্ব) পৌঁছাতে সক্ষম। প্রকৃতি কেবল মুগ্ধ হয়ে দেখার বিষয় নয়; এটি পরম স্রষ্টার অস্তিত্ব ও মহিমাকে উপলব্ধি করার মাধ্যম।
  </p>
</div>

<!-- Section 14 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">১৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      কুরআন ও প্রকৃতি: বিচ্ছিন্ন সংখ্যার চেয়ে বড় সত্য
    </h2>
  </div>

  <p>
    কুরআনের সাথে আধুনিক বিজ্ঞানের মেলবন্ধন আলোচনা করতে গিয়ে অনেকেই অতি-আগ্রহী হয়ে সংখ্যাগত চাতুর্য বা কৃত্রিম মিল খোঁজার চেষ্টা করেন। রাসায়নিক উপাদানের পরমাণু সংখ্যা, ক্রোমোজোম বা কৃত্রিম অক্ষর গণনার মিলগুলো অনেক সময় বৈজ্ঞানিক ও ভাষাতাত্ত্বিক উভয় দিক থেকেই প্রশ্নের মুখে পড়ে।
  </p>

  <p>
    কুরআনের নিজস্ব আহ্বান কিন্তু এসব বিচ্ছিন্ন সংখ্যার চেয়ে বহুগুণে উদার, মহিমান্বিত ও যুক্তিনির্ভর। কুরআন বারবার মানুষকে আকাশ, পৃথিবী, মেঘমালা, জীবজগৎ ও নিজের সত্তার দিকে তাকিয়ে তাদাব্বুর বা গভীর অনুশীলনের নির্দেশ দেয়:
  </p>

  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-emerald-950 dark:text-emerald-200">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </div>
    <div class="text-xs sm:text-sm font-sans text-emerald-800 dark:text-emerald-300 italic">
      (আফালা ইয়াতাদাব্বারূনাল-কুরআন; ওয়ালাও কানা মিন ‘ইন্দি গাইরিল্লাহি লাওয়াজাদূ ফীহিখতিলাফান কাছীরা।)
    </div>
    <div class="text-sm sm:text-base border-t border-emerald-500/20 pt-2 font-serif text-foreground">
      “তারা কি কুরআন নিয়ে গভীরভাবে তাদাব্বুর করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে অবশ্যই তারা এতে বহু অসঙ্গতি ও বৈপরীত্য পেত।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20">
        সূরা আন-নিসা (৪:৮২)
      </span>
    </div>
  </div>

  <p>
    <strong>يَتَدَبَّرُونَ (ইয়াতাদাব্বারূন)</strong> এসেছে <strong>د ـ ب ـ ر</strong> মূল থেকে, যার অর্থ কোনো বিষয়ের পেছনের গভীর কারণ, ফলাফল ও সামগ্রিক সামঞ্জস্য বিবেচনা করা।
  </p>

  <p>
    সুতরাং কুরআনের প্রকৃতি-বিষয়ক আয়াত পড়ার ক্ষেত্রে কোনো বিচ্ছিন্ন তথ্য জোর করে মেলানোর প্রয়োজন নেই। আয়াতের শব্দ, ব্যাকরণ, প্রসঙ্গ এবং বিশ্বজগতের নিয়মের সামগ্রিক সমন্বয় অনুধাবন করাই কুরআনের মূল আহ্বান।
  </p>
</div>

<!-- Author Note & Signature Card -->
<div class="my-8 p-6 rounded-2xl bg-card border border-border/80 space-y-3 font-sans shadow-2xs">
  <div class="flex items-center gap-3">
    <img src="https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp" alt="আলম এম." class="size-12 rounded-full border-2 border-primary object-cover shrink-0" />
    <div>
      <div class="font-bold text-foreground text-sm">আলম এম. (Alam M)</div>
      <div class="text-xs text-muted-foreground">গবেষক ও লেখক, কুরআন অন্বেষা</div>
    </div>
  </div>
  <p class="text-xs sm:text-sm text-muted-foreground italic leading-relaxed pt-1">
    “কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।”
  </p>
</div>

</div>`;

const articleMeta = {
  id: ARTICLE_ID,
  slug: ARTICLE_SLUG,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  cover_image_url: null,
  published: true,
  published_at: PUBLISHED_DATE,
  created_at: PUBLISHED_DATE,
  updated_at: PUBLISHED_DATE,
  tags,
  author_id: author.id,
  category_id: categoryPrimary.id,
  category_ids: [categoryPrimary.id, categorySecondary.id],
  author,
  category: categoryPrimary,
  categories
};

const fullArticle = {
  ...articleMeta,
  content_bn,
  content_en: null
};

// 1. Inject into src/lib/staticArticlesMeta.ts
const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
let metaContent = fs.readFileSync(metaPath, 'utf8');
const metaAnchor = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n';
if (!metaContent.includes(metaAnchor)) {
  throw new Error("Could not find STATIC_ARTICLES_META anchor in " + metaPath);
}

if (!metaContent.includes(ARTICLE_ID)) {
  const metaItemStr = JSON.stringify(articleMeta, null, 2) + ',\n';
  metaContent = metaContent.replace(metaAnchor, metaAnchor + metaItemStr);
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Successfully injected article into src/lib/staticArticlesMeta.ts");
} else {
  console.log("ℹ️ Article already in src/lib/staticArticlesMeta.ts");
}

// 2. Inject into src/lib/staticArticlesData.ts
const dataPath = path.resolve('src/lib/staticArticlesData.ts');
let dataContent = fs.readFileSync(dataPath, 'utf8');
const dataAnchor = 'export const STATIC_ARTICLES: StaticArticleData[] = [\n';
if (!dataContent.includes(dataAnchor)) {
  throw new Error("Could not find STATIC_ARTICLES anchor in " + dataPath);
}

if (!dataContent.includes(ARTICLE_ID)) {
  const dataItemStr = JSON.stringify(fullArticle, null, 2) + ',\n';
  dataContent = dataContent.replace(dataAnchor, dataAnchor + dataItemStr);
  fs.writeFileSync(dataPath, dataContent, 'utf8');
  console.log("✅ Successfully injected article into src/lib/staticArticlesData.ts");
} else {
  console.log("ℹ️ Article already in src/lib/staticArticlesData.ts");
}

// 3. Inject into src/lib/staticHomeArticles.ts
const homeArticlesPath = path.resolve('src/lib/staticHomeArticles.ts');
if (fs.existsSync(homeArticlesPath)) {
  let homeContent = fs.readFileSync(homeArticlesPath, 'utf8');
  const homeAnchor = 'export const STATIC_HOME_ARTICLES: StaticArticleMeta[] = [\n';
  if (homeContent.includes(homeAnchor) && !homeContent.includes(ARTICLE_ID)) {
    const homeItemStr = JSON.stringify(articleMeta, null, 2) + ',\n';
    homeContent = homeContent.replace(homeAnchor, homeAnchor + homeItemStr);
    fs.writeFileSync(homeArticlesPath, homeContent, 'utf8');
    console.log("✅ Successfully injected article into src/lib/staticHomeArticles.ts");
  }
}

// 4. Inject into public/sitemap.xml
const sitemapPath = path.resolve('public/sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemapContent.includes(ARTICLE_SLUG)) {
    const sitemapEntry = `  <url>\n    <loc>https://wooniche.com/articles/${ARTICLE_SLUG}</loc>\n    <lastmod>2026-10-05</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
    const sitemapAnchor = '<loc>https://wooniche.com/articles/blowing-of-the-horn-cosmic-transformation-quranic-analysis</loc>';
    if (sitemapContent.includes(sitemapAnchor)) {
      const targetBlock = `  <url>\n    ${sitemapAnchor}`;
      sitemapContent = sitemapContent.replace(targetBlock, sitemapEntry + targetBlock);
      fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
      console.log("✅ Successfully injected article URL into public/sitemap.xml");
    }
  }
}

// 5. Insert into Cloudflare D1 database (remote)
try {
  console.log("📡 Inserting article into Cloudflare D1 database (quran-explore-db)...");
  
  const escapeSql = (str) => {
    if (str === null || str === undefined) return 'NULL';
    return "'" + String(str).replace(/'/g, "''") + "'";
  };

  const sql = `INSERT OR REPLACE INTO articles (
    id, slug, title_bn, title_en, excerpt_bn, excerpt_en, content_bn, content_en,
    cover_image_url, published, published_at, created_at, updated_at, author_id, category_id
  ) VALUES (
    ${escapeSql(ARTICLE_ID)},
    ${escapeSql(ARTICLE_SLUG)},
    ${escapeSql(title_bn)},
    ${escapeSql(title_en)},
    ${escapeSql(excerpt_bn)},
    ${escapeSql(excerpt_en)},
    ${escapeSql(content_bn)},
    NULL,
    NULL,
    1,
    ${escapeSql(PUBLISHED_DATE)},
    ${escapeSql(PUBLISHED_DATE)},
    ${escapeSql(PUBLISHED_DATE)},
    ${escapeSql(author.id)},
    ${escapeSql(categoryPrimary.id)}
  );`;

  const tempSqlFile = path.resolve('temp_nature_article_d1.sql');
  fs.writeFileSync(tempSqlFile, sql, 'utf8');
  execSync(`npx wrangler d1 execute quran-explore-db --remote --file="${tempSqlFile}"`, { stdio: 'inherit' });
  if (fs.existsSync(tempSqlFile)) fs.unlinkSync(tempSqlFile);
  console.log("✅ Successfully inserted/updated article in Cloudflare D1 remote database!");
} catch (d1Err) {
  console.warn("⚠️ Cloudflare D1 insert warning (continuing build):", d1Err.message);
}

console.log("\n🎉 Nature and Universe article generation and multi-storage integration complete!");

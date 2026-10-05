// scripts/publish-17-topics-article.mjs
// Automated publisher for the 17-topics science & nature article by Alam M.

import fs from 'node:fs';
import path from 'node:path';

const ARTICLE_ID = "4937ad37-156b-4ae0-84b0-8fd4d3ee6114";
const ARTICLE_SLUG = "17-topics-quran-nature-and-modern-science";
const PUBLISHED_DATE = "2026-10-05T09:00:00.000Z";

const title_bn = "কুরআনের আয়াত, প্রকৃতি ও আধুনিক বিজ্ঞানের আলোকে ১৭টি আলোচিত বিষয়";
const title_en = "17 Discussed Topics in Light of Quranic Verses, Nature and Modern Science";

const excerpt_bn = "কুরআনে আকাশ, পৃথিবী, সূর্য, চন্দ্র, পানি, সমুদ্র, প্রাণী ও মানবদেহ নিয়ে বহু আয়াত রয়েছে। এসব আয়াতের সাথে আধুনিক বিজ্ঞানের প্রত্যক্ষ বা পরোক্ষ সম্পর্ক, সংখ্যাগত ও ব্যাখ্যামূলক পর্যবেক্ষণ এবং তাদাব্বুরের নীতিমালার আলোকে ১৭টি আলোচিত বিষয়ের প্রামাণ্য বিশ্লেষণ। আলম এম.-এর বিশেষ গবেষণা নিবন্ধ।";
const excerpt_en = "An in-depth analysis of 17 discussed topics in light of Quranic verses, nature, and modern science, distinguishing between direct observations, metaphorical reflections, and numerical comparisons by Alam M.";

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "বিজ্ঞান",
  "প্রকৃতি",
  "তাদাব্বুর",
  "জ্যোতির্বিজ্ঞান",
  "জীববিজ্ঞান",
  "সূরা আশ-শামস",
  "সূরা আল-হাদীদ",
  "সমুদ্রবিজ্ঞান"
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
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক ও বৈজ্ঞানিক গবেষণা</span>
      <span class="text-muted-foreground font-sans">• ১৭টি আলোচিত বিষয়</span>
      <span class="text-muted-foreground font-sans">• তাদাব্বুর ও পদ্ধতিগত বিশ্লেষণ</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      কুরআনের আয়াত, প্রকৃতি ও আধুনিক বিজ্ঞানের আলোকে ১৭টি আলোচিত বিষয়
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      কুরআনে আকাশ, পৃথিবী, সূর্য, চন্দ্র, পানি, সমুদ্র, প্রাণী, মানবদেহ এবং সৃষ্টির পরিবর্তন নিয়ে বহু আয়াত রয়েছে। এসব আয়াতের কিছু সরাসরি প্রাকৃতিক ঘটনার কথা বলে, কিছু উপমা ব্যবহার করে এবং কিছু মানুষের সামনে প্রকৃতিকে নিদর্শন হিসেবে উপস্থাপন করে।
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
      আধুনিক বিজ্ঞানের অগ্রগতির পর কুরআনের এসব আয়াতকে কেন্দ্র করে বিভিন্ন বৈজ্ঞানিক সম্পর্কও আলোচিত হয়েছে। কোনো কোনো ক্ষেত্রে সম্পর্কটি সরাসরি পর্যবেক্ষণযোগ্য, আবার কোনো কোনো ক্ষেত্রে তা সংখ্যাগত বা ব্যাখ্যামূলক মিলের ওপর নির্ভরশীল। এই পার্থক্যটি সযত্নে বজায় রেখেই প্রতিটি বিষয় নির্মোহ ও ভারসাম্যপূর্ণভাবে দেখা প্রয়োজন।
    </p>
  </div>
</div>

<!-- 17 Topics Master Summary Table -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">📊</span>
      <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
        ১৭টি আলোচিত বিষয়ের সারসংক্ষেপ নির্ঘণ্ট
      </h3>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      এক নজরে সকল বিষয়
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border bg-muted/20 text-muted-foreground">
          <th class="p-3 font-semibold text-center w-12">#</th>
          <th class="p-3 font-semibold w-48">আলোচিত বিষয়</th>
          <th class="p-3 font-semibold w-40">কুরআনিক রেফারেন্স</th>
          <th class="p-3 font-semibold w-36">মূল শব্দ / ধাতু</th>
          <th class="p-3 font-semibold">আধুনিক বিজ্ঞানের প্রেক্ষিতে পর্যবেক্ষণ ও তাদাব্বুর</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১</td>
          <td class="p-3 font-semibold text-foreground">দুই নক্ষত্রকে প্রদক্ষিণকারী গ্রহ</td>
          <td class="p-3 text-muted-foreground">আল-মা‘আরিজ ৭০:৪০</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">الْمَشَارِقِ وَالْمَغَارِبِ (ش-ر-ق / غ-ر-ب)</td>
          <td class="p-3 text-muted-foreground">Kepler-16b circumbinary planet; আয়াতে উদয় ও অস্তের বহুবচন ব্যবহার সুস্পষ্ট।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">২</td>
          <td class="p-3 font-semibold text-foreground">সূর্যের গঠন এবং সূরা আশ-শামস</td>
          <td class="p-3 text-muted-foreground">আশ-শামস ৯১:১</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">الشَّمْس (ش-م-س)</td>
          <td class="p-3 text-muted-foreground">হাইড্রোজেন-হিলিয়াম গ্যাসীয় নক্ষত্র; সূরার ক্রম বা দূরত্বের সংখ্যাগত মিল সরাসরি আয়াতের বক্তব্য নয়।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">৩</td>
          <td class="p-3 font-semibold text-foreground">আকাশ গুটিয়ে নেওয়া ও মহাবিশ্ব</td>
          <td class="p-3 text-muted-foreground">আল-আম্বিয়া ২১:১০৪</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">نَطْوِي (ط-و-ي)</td>
          <td class="p-3 text-muted-foreground">মহাবিশ্বের জ্যামিতিক কাঠামোর রূপান্তর; সৃষ্টির বর্তমান বিন্যাসের ভবিষ্যৎ পরিবর্তনের ঘোষণা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">৪</td>
          <td class="p-3 font-semibold text-foreground">তীব্র ভয় ও শিশুর বার্ধক্য</td>
          <td class="p-3 text-muted-foreground">আল-মুযযাম্মিল ৭৩:১৭</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">شِيبًا (ش-ي-ব)</td>
          <td class="p-3 text-muted-foreground">চরম স্ট্রেস ও দ্রুত চুল পাকার জৈবিক যোগসূত্র; আয়াতের মূল লক্ষ্য কিয়ামতের চরম বিভীষিকা চিত্রিত করা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">৫</td>
          <td class="p-3 font-semibold text-foreground">আকাশে আরোহণ ও দৃষ্টির পরিবর্তন</td>
          <td class="p-3 text-muted-foreground">আল-হিজর ১৫:১৪–১৫</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">يَعْرُجُونَ (ع-ر-ج)</td>
          <td class="p-3 text-muted-foreground">মহাকাশে দৃষ্টির অপটিক্যাল বিভ্রম; পরম সত্য অবলোকন করেও মানুষের মানসিক সীমাবদ্ধতা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">৬</td>
          <td class="p-3 font-semibold text-foreground">হাড়, পাথর ও লোহা</td>
          <td class="p-3 text-muted-foreground">আল-ইসরা ১৭:৪৯–৫০</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">عِظَام / حِجَارَة / حَدِيد</td>
          <td class="p-3 text-muted-foreground">জীবাশ্ম তৈরি (Fossilization) ও খনিজ প্রতিস্থাপন; চূড়ান্ত অবক্ষয়ের পরও পুনরুত্থানের অকাট্যতা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">৭</td>
          <td class="p-3 font-semibold text-foreground">মাকড়সার ঘর</td>
          <td class="p-3 text-muted-foreground">আল-আনকাবূত ২৯:৪১</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">أَوْهَنَ الْبُيُوتِ</td>
          <td class="p-3 text-muted-foreground">সিল্কের চরম tensile strength থাকা সত্ত্বেও আশ্রয়ের চরম ভঙ্গুরতা ও নিরাপত্তাহীনতা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">৮</td>
          <td class="p-3 font-semibold text-foreground">স্ত্রী মাকড়সার ক্রিয়াপদ</td>
          <td class="p-3 text-muted-foreground">আল-আনকাবূত ২৯:৪১</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">اتَّخَذَتْ (স্ত্রীবাচক)</td>
          <td class="p-3 text-muted-foreground">স্ত্রী মাকড়সার জাল ও ডিম্বথলি নির্মাণের মুখ্য ভূমিকা; নিখুঁত ব্যাকরণিক শব্দচয়ন।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">৯</td>
          <td class="p-3 font-semibold text-foreground">আঙুলের অগ্রভাগ ও ফিঙ্গারপ্রিন্ট</td>
          <td class="p-3 text-muted-foreground">আল-কিয়ামাহ ৭৫:৪</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">بَنَانَهُ (ب-ن-ن)</td>
          <td class="p-3 text-muted-foreground">ফরেনসিক বিজ্ঞানে আঙুলের স্বতন্ত্র ছাপ; পুনরুত্থানে অতিসূক্ষ্ম শারীরিক বৈশিষ্ট্য পুনর্গঠন।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১০</td>
          <td class="p-3 font-semibold text-foreground">লোহার মহাজাগতিক উৎস</td>
          <td class="p-3 text-muted-foreground">আল-হাদীদ ৫৭:২৫</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">وَأَنزَلْنَا الْحَدِيدَ</td>
          <td class="p-3 text-muted-foreground">ভারী মৌল হিসেবে নক্ষত্র বিস্ফোরণ ও মহাজাগতিক উৎপত্তি (Stellar Nucleosynthesis)।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১১</td>
          <td class="p-3 font-semibold text-foreground">লোহার শক্তি ও মানবকল্যাণ</td>
          <td class="p-3 text-muted-foreground">আল-হাদীদ ৫৭:২৫</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">بَأْسٌ شَدِيدٌ وَمَنَافِعُ</td>
          <td class="p-3 text-muted-foreground">প্রযুক্তি, যুদ্ধাস্ত্র ও সভ্যতার অবকাঠামো নির্মাণে লোহার অপরিহার্যতা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১২</td>
          <td class="p-3 font-semibold text-foreground">সূরা ৫৭ ও লোহার সংখ্যাগত সম্পর্ক</td>
          <td class="p-3 text-muted-foreground">আল-হাদীদ ৫৭</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">আইসোটোপ ৫৭ / আবজাদ ২৬</td>
          <td class="p-3 text-muted-foreground">Iron-57 আইসোটোপ ও Iron পারমাণবিক সংখ্যা ২৬; সংখ্যাগত মিল গবেষণার বিষয় হলেও আয়াতের উদ্দেশ্য নয়।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১৩</td>
          <td class="p-3 font-semibold text-foreground">পৃথিবীর কেন্দ্র ও সূরা আল-হাদীদ</td>
          <td class="p-3 text-muted-foreground">১১৪ সূরার মাঝে ৫৭তম</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">মধ্যবর্তী অবস্থান</td>
          <td class="p-3 text-muted-foreground">পৃথিবীর ভূগর্ভস্থ কোরে লোহার প্রাধান্য; প্রতীকী সংখ্যাগত সাদৃশ্য।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১৪</td>
          <td class="p-3 font-semibold text-foreground">উচ্চতায় বক্ষ সংকোচন</td>
          <td class="p-3 text-muted-foreground">আল-আন‘আম ৬:১২৫</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">يَصَّعَّدُ فِي السَّمَاءِ</td>
          <td class="p-3 text-muted-foreground">উচ্চতায় বায়ুচাপ ও অক্সিজেন হ্রাসের ফলে শারীরিক শ্বাসকষ্টের নিখুঁত মনস্তাত্ত্বিক উপমা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১৫</td>
          <td class="p-3 font-semibold text-foreground">গভীর সমুদ্রের অন্ধকার ও বায়োলুমিনেসেন্স</td>
          <td class="p-3 text-muted-foreground">আন-নূর ২৪:৪০</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">ظُلُمَاتٌ فِي بَحْرٍ لُّجِّيٍّ</td>
          <td class="p-3 text-muted-foreground">সমুদ্রের অন্ধকার স্তর এবং গভীর সমুদ্রের প্রাণীদের নিজস্ব রাসায়নিক আলো (Bioluminescence)।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১৬</td>
          <td class="p-3 font-semibold text-foreground">পৃথিবীর পানি ও মহাজাগতিক অবতরণ</td>
          <td class="p-3 text-muted-foreground">আল-মু’মিনূন ২৩:১৮</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ</td>
          <td class="p-3 text-muted-foreground">গ্রহীয় বিজ্ঞানে গ্রহাণু বা বহির্জাগতিক পানির উৎস ও পৃথিবীতে তার স্থিতিশীলতা।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-primary">১৭</td>
          <td class="p-3 font-semibold text-foreground">আকাশের রক্তিম গোলাপ</td>
          <td class="p-3 text-muted-foreground">আর-রহমান ৫৫:৩৭</td>
          <td class="p-3 font-arabic font-bold text-emerald-700 dark:text-emerald-400">وَرْدَةً كَالدِّهَانِ</td>
          <td class="p-3 text-muted-foreground">Rosette Nebula-র মতো মহাজাগতিক গ্যাসীয় দৃশ্য; মহাবিশ্বের অন্তিম রূপান্তরের রূপক।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- TOPIC 1 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">১</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        দুই নক্ষত্রকে প্রদক্ষিণকারী গ্রহ (Circumbinary Planet)
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-মা‘আরিজ ৭০:৪০
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      فَلَا أُقْسِمُ بِرَبِّ الْمَشَارِقِ وَالْمَغَارِبِ إِنَّا لَقَادِرُونَ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ফালা উকসিমু বিরাব্বিল-মাশারিকি ওয়াল-মাগারিবি ইন্না লাকাদিরূন।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “অতএব উদয়স্থানসমূহ ও অস্তস্থানসমূহের রবের শপথ; নিশ্চয়ই আমরা সক্ষম।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <div class="p-3 rounded-xl bg-muted/20 border border-border/60">
      <strong class="text-foreground">🔎 ভাষাতাত্ত্বিক বিশ্লেষণ:</strong> এখানে <strong>الْمَشَارِقِ — আল-মাশারিক</strong> হলো <strong>مشرق</strong>-এর বহুবচন (মূল ধাতু: <em>শ-র-ক্ব</em>, অর্থ: উদয় বা পূর্বদিক) এবং <strong>الْمَغَارِبِ — আল-মাগারিব</strong> হলো <strong>مغرب</strong>-এর বহুবচন (মূল ধাতু: <em>গ-র-ব</em>, অর্থ: অস্ত যাওয়া বা পশ্চিমদিক)।
    </div>
    <p>
      ২০১১ সালে NASA-এর Kepler mission <strong>Kepler-16b</strong> নামে একটি গ্রহ শনাক্ত করে, যা একটির বদলে দুটি নক্ষত্রকে কেন্দ্র করে পরিভ্রমণ করে (circumbinary planet)। সেখান থেকে একই দিনে দুটি সূর্যের উদয় ও অস্ত যাওয়ার দৃশ্য পরিলক্ষিত হয়।
    </p>
    <div class="p-3.5 rounded-xl bg-amber-500/10 border-l-4 border-amber-500 text-xs sm:text-sm text-foreground">
      <strong>⚖️ তাদাব্বুরের ভারসাম্য:</strong> আয়াতটিতে একটিমাত্র উদয় ও অস্তের বদলে বহুবচন রূপ ব্যবহৃত হয়েছে। তবে একে নির্দিষ্ট কোনো আধুনিক আবিষ্কারের সরাসরি ভবিষ্যদ্বাণী দাবি করলে আয়াতের নিশ্চিত শব্দের বাইরে বাড়তি ব্যাখ্যা যুক্ত হয়। আয়াতের মূল শিক্ষা হলো মহাবিশ্বে উদয় ও অস্তের বিপুল বহুত্ব ও বৈচিত্র্য।
    </div>
  </div>
</div>

<!-- TOPIC 2 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">২</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        সূর্যের গঠন এবং সূরা আশ-শামস
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আশ-শামস ৯১:১
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      وَالشَّمْسِ وَضُحَاهَا ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ওয়াশ-শামসি ওয়া দুহাহা।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “সূর্য এবং তার উজ্জ্বলতার শপথ।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      আধুনিক জ্যোতির্বিজ্ঞানে সূর্যকে প্রধানত হাইড্রোজেন ও হিলিয়াম গ্যাস দ্বারা গঠিত একটি উত্তপ্ত নক্ষত্র হিসেবে বর্ণনা করা হয়। পৃথিবী থেকে এর গড় দূরত্ব প্রায় ১৫ কোটি কিলোমিটার (বা ৯৩ মিলিয়ন মাইল)।
    </p>
    <div class="p-3.5 rounded-xl bg-amber-500/10 border-l-4 border-amber-500 text-xs sm:text-sm text-foreground">
      <strong>⚖️ সংখ্যাগত ব্যাখ্যার সীমাবদ্ধতা:</strong> সূরা আশ-শামসে ১৫টি আয়াত থাকায় অনেকে একে সূর্যের তাপমাত্রা বা দূরত্বের সঙ্গে মিলিয়ে ব্যাখ্যা করেন। আবার সূরার ক্রম ৯১ দেখে ৯১ মিলিয়ন মাইলের সাথে মেলানোর চেষ্টা করা হয়। কিন্তু NASA-এর নির্ভুল বৈজ্ঞানিক মান প্রায় ৯৩ মিলিয়ন মাইল। কুরআনের আয়াতগুলো কোনো আকস্মিক সংখ্যাগত সূত্র নয়, বরং আল্লাহর অনুপম সৃষ্টির দিকে দৃষ্টি আকর্ষণের আহ্বান।
    </div>
  </div>
</div>

<!-- TOPIC 3 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">৩</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        আকাশ গুটিয়ে নেওয়া এবং মহাবিশ্বের পরিবর্তন
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-আম্বিয়া ২১:১০৪
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      يَوْمَ نَطْوِي السَّمَاءَ كَطَيِّ السِّجِلِّ لِلْكُتُبِ ۚ كَمَا بَدَأْنَا أَوَّلَ خَلْقٍ نُّعِيدُهُ ۚ وَعْدًا عَلَيْنَا ۚ إِنَّا كُنَّا فَاعِلِينَ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ইয়াওমা নাতউইস-সামা-আ কাতাইয়িস-সিজিল্লি লিল-কুতুবি কামা বাদানা আওয়ালা খালকিন নু‘ঈদুহু; ওয়াদান ‘আলাইনা; ইন্না কুন্না ফা‘ইলীন।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “যেদিন আমরা আকাশকে গুটিয়ে নেব, যেমন লিখিত নথি গুটিয়ে নেওয়া হয়। যেভাবে প্রথম সৃষ্টির সূচনা করেছিলাম, সেভাবেই তা পুনরায় ফিরিয়ে আনব। এটি আমাদের প্রতিশ্রুতি; নিশ্চয়ই আমরা তা সম্পাদন করব।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      <strong>نَطْوِي (নাতউই)</strong>-এর মূল ধাতু <strong>ط-و-ي (ত্বা-ওয়া-ইয়া)</strong>, যার অর্থ গুটিয়ে ফেলা বা ভাঁজ করা। আইনস্টাইনের সাধারণ আপেক্ষিকতা স্থান-কালকে একটি গতিশীল জ্যামিতিক চাদর হিসেবে গণ্য করে। তবে আয়াতের উদ্দেশ্য স্থান-কালের বক্রতা (space-time curvature) তত্ত্বীয়ভাবে প্রমাণ করা নয়, বরং মহাবিশ্বের বর্তমান কাঠামোর এক অনিবার্য মহাপ্রলয় ও পুনরাবৃত্তির ঘোষণা।
    </p>
  </div>
</div>

<!-- TOPIC 4 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">৪</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        তীব্র ভয় ও শিশুর বার্ধক্যের চিত্র
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-মুযযাম্মিল ৭৩:১৭
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      فَكَيْفَ تَتَّقُونَ إِن كَفَرْتُمْ يَوْمًا يَجْعَلُ الْوِلْدَانَ شِيبًا ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ফাকাইফা তাত্তাকূনা ইন কাফারতুম ইয়াওমান ইয়াজ‘আলুল-উলদানা শীবা।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “তোমরা অস্বীকার করলে কীভাবে সেই দিন থেকে নিজেদের রক্ষা করবে, যে দিনটি শিশুদের শ্বেতকেশী করে দেবে?”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      <strong>شِيبًا (শীবা)</strong> ধাতুর অর্থ শুভ্রকেশ বা বার্ধক্যের চিহ্ন। তীব্র মানসিক চাপ ও স্নায়বিক আঘাতে চুলের রঞ্জক পদার্থ ক্ষতিগ্রস্ত হওয়ার সম্পর্ক আধুনিক চিকিৎসাবিজ্ঞানে প্রতিষ্ঠিত। তবে আয়াতটি চিকিৎসাবিজ্ঞানের কোনো সূত্র দেওয়ার উদ্দেশ্যে আসেনি; এটি কিয়ামতের দিবসের অকল্পনীয় ভয়াবহতার এক প্রকম্পিত অলংকারিক চিত্র।
    </p>
  </div>
</div>

<!-- TOPIC 5 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">৫</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        আকাশে আরোহণ এবং দৃষ্টির পরিবর্তন
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-হিজর ১৫:১৪–১৫
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      وَلَوْ فَتَحْنَا عَلَيْهِم بَابًا مِّنَ السَّمَاءِ فَظَلُّوا فِيهِ يَعْرُجُونَ ۝ لَقَالُوا إِنَّمَا سُكِّرَتْ أَبْصَارُنَا بَلْ نَحْنُ قَوْمٌ مَّسْحُورُونَ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ওয়ালাও ফাতাহনা ‘আলাইহিম বাবাম মিনাস-সামাই ফাযাল্লু ফীহি ইয়া‘রুজূন। লাকালূ ইন্নামা সুক্কিরাত আবসারুনা বাল নাহনু কওমুম মাসহূরূন।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “যদি আমরা তাদের জন্য আকাশের একটি দরজা খুলে দিই এবং তারা তাতে আরোহণ করতে থাকে, তবুও তারা বলবে, ‘আমাদের দৃষ্টিই যেন আচ্ছন্ন হয়ে গেছে; বরং আমরা তো জাদুগ্রস্ত এক সম্প্রদায়।’”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      <strong>يَعْرُجُونَ (ইয়া‘রুজূন)</strong> ধাতু <strong>ع-ر-ج</strong> থেকে উদ্ভূত, যার অর্থ ঊর্ধ্বগমন করা। মহাকাশে বায়ুমণ্ডলের অনুপস্থিতিতে সূর্যালোক বিচ্ছুরিত না হওয়ায় চারপাশ ঘোর কৃষ্ণবর্ণ ধারণ করে। তবে আয়াতটির মূল লক্ষ্য হলো মানুষের অনীহা ও অহংকার—অকাট্য প্রমাণ দেখেও যে মানুষ অস্বীকার করতে পারে, তার মানসিক ব্যাধিকে উন্মোচন করা।
    </p>
  </div>
</div>

<!-- TOPIC 6 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">৬</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        হাড়, পাথর ও লোহা (Fossilization ও পুনরুত্থান)
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-ইসরা ১৭:৪৯–৫০
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      وَقَالُوا أَإِذَا كُنَّا عِظَامًا وَرُفَاتًا أَإِنَّا لَمَبْعُوثُونَ خَلْقًا جَدِيدًا ۝ قُلْ كُونُوا حِجَارَةً أَوْ حَدِيدًا ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ওয়া কালূ আ-ইযা কুন্না ‘ইযামাও ওয়া রুফাতান আ-ইন্না লামাব‘ূছূনা খালকান জাদীদা। কুল কূনূ হিজারাতান আও হাদীদা।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “তারা বলে, ‘আমরা যখন হাড় ও চূর্ণ-বিচূর্ণ হয়ে যাব, তখনও কি আমরা নতুন সৃষ্টি হিসেবে পুনরুত্থিত হব?’ বলো, ‘তোমরা পাথর হয়ে যাও অথবা লোহা।’”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      মৃতদেহের হাড় দীর্ঘকাল মাটির নিচে থাকলে মিনারেলিজেশনের মাধ্যমে পাথরে বা খনিজ রূপান্তরে পরিণত হয় (fossilization)। কিন্তু ১৭:৪৯–৫০ কোনো ভূতাত্ত্বিক প্রক্রিয়া বর্ণনা করছে না, বরং রূপকভাবে চ্যালেঞ্জ ছুড়ে দিচ্ছে: দেহ যত কঠিন উপাদানেই রূপান্তরিত হোক না কেন, আল্লাহর মহাশক্তি তা পুনরুজ্জীবিত করতে সম্পূর্ণ সক্ষম।
    </p>
  </div>
</div>

<!-- TOPIC 7 & 8 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">৭ ও ৮</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        মাকড়সার ঘর এবং স্ত্রী মাকড়সার ক্রিয়াপদ
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-আনকাবূত ২৯:৪১
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      مَثَلُ الَّذِينَ اتَّخَذُوا مِن دُونِ اللَّهِ أَوْلِيَاءَ كَمَثَلِ الْعَنكَبُوتِ اتَّخَذَتْ بَيْتًا ۖ وَإِنَّ أَوْهَنَ الْبُيُوتِ لَبَيْتُ الْعَنكَبُوتِ ۖ لَوْ كَانُوا يَعْلَمُونَ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "মাছালুল্লাযীনা ইত্তাখাযূ মিন দুনিল্লাহি আওলিয়া-আ কামাছালিল-‘আনকাবূতি ইত্তাখাযাত বাইতান; ওয়া ইন্না আওহানাল-বুয়ূতি লাবাইতুল-‘আনকাবূত; লাও কানূ ইয়া‘লামূন।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “যারা আল্লাহ ছাড়া অন্যদেরকে অভিভাবক হিসেবে গ্রহণ করেছে, তাদের দৃষ্টান্ত মাকড়সার মতো, যে একটি ঘর গ্রহণ করেছে। আর ঘরসমূহের মধ্যে সবচেয়ে দুর্বল ঘর হলো মাকড়সার ঘর। যদি তারা জানত!”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
      <div class="p-3.5 rounded-xl bg-muted/20 border border-border/60">
        <strong class="text-foreground">৭. ঘরের দুর্বলতা (أَوْهَنَ الْبُيُوتِ):</strong> মাকড়সার সুতা অত্যন্ত শক্তিশালী (tensile strength বেশি) হলেও তা ঘর হিসেবে আশ্রয়, নিরাপত্তা বা সুরক্ষার দিক থেকে চূড়ান্ত রকমের দুর্বল ও অরক্ষিত।
      </div>
      <div class="p-3.5 rounded-xl bg-muted/20 border border-border/60">
        <strong class="text-foreground">৮. স্ত্রীবাচক ক্রিয়া (اتَّخَذَتْ):</strong> আয়াতে মাকড়সার ঘর নির্মাণের জন্য স্ত্রীবাচক ক্রিয়ারূপ ব্যবহৃত হয়েছে। জীববিজ্ঞানে স্ত্রী মাকড়সাই প্রধানত জাল ও আশ্রয় নির্মাণ করে থাকে।
      </div>
    </div>
  </div>
</div>

<!-- TOPIC 9 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">৯</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        আঙুলের অগ্রভাগ এবং Fingerprint
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-কিয়ামাহ ৭৫:৩–৪
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      أَيَحْسَبُ الْإِنسَانُ أَلَّن نَّجْمَعَ عِظَامَهُ ۝ بَلَىٰ قَادِرِينَ عَلَىٰ أَن نُّسَوِّيَ بَنَانَهُ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "আয়াহসাবুল-ইনসানু আল্লান নাজমা‘আ ‘ইযামাহু। বালা কাদিরীনা ‘আলা আন নুসাওয়িয়া বানানাহু।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “মানুষ কি মনে করে যে আমরা তার হাড়গুলো একত্র করব না? অবশ্যই করব; বরং আমরা তার আঙুলের অগ্রভাগসমূহও যথাযথভাবে বিন্যস্ত করতে সক্ষম।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      <strong>بَنَان (বানান)</strong> হলো আঙুলের অগ্রভাগ। আধুনিক ফরেনসিক বিজ্ঞানে মানুষের আঙুলের ছাপ অনন্য শনাক্তকারী মাধ্যম। তবে আয়াতটি সরাসরি কোনো ফরেনসিক প্রযুক্তির কথা বলছে না; এটি মানবদেহের সূক্ষ্মতম অঙ্গবিন্যাসকেও নিখুঁতভাবে পুনর্বার একত্রিত করার চিরন্তন সক্ষমতার প্রমাণ দিচ্ছে।
    </p>
  </div>
</div>

<!-- TOPIC 10, 11, 12, 13 (Iron / Hadid Quad) -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">১০–১৩</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        সূরা আল-হাদীদ ও লোহা সম্পর্কিত চতুর্মুখী পর্যবেক্ষণ
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-হাদীদ ৫৭:২৫
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ওয়া আনযালনাল-হাদীদা ফীহি বা'সুন শাদীদুন ওয়া মানাফি‘উ লিন্নাস।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “আর আমরা লোহা অবতীর্ণ করেছি; তাতে রয়েছে প্রবল শক্তি এবং মানুষের জন্য বহু উপকার।”
  </blockquote>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs sm:text-sm">
    <div class="p-4 rounded-xl bg-muted/20 border border-border/60 space-y-1.5">
      <span class="font-bold text-primary">১০. মহাজাগতিক উৎপত্তি (Stellar Origin):</span>
      <p class="text-muted-foreground leading-relaxed">
        ভারী মৌল হিসেবে লোহার পরমাণু সুপারনোভা বিস্ফোরণ ও নক্ষত্রের কেন্দ্রে গঠিত হয়। <em>أنزلنا</em> ক্রিয়ার মাধ্যমে লোহাকে পৃথিবীর বাইরের মহাজাগতিক সৃষ্টির সঙ্গে সম্পৃক্ত করা হয়েছে।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-muted/20 border border-border/60 space-y-1.5">
      <span class="font-bold text-primary">১১. শক্তি ও মানবকল্যাণ:</span>
      <p class="text-muted-foreground leading-relaxed">
        <em>بَأْسٌ شَدِيدٌ</em> (প্রবল শক্তি) ও <em>مَنَافِعُ لِلنَّاسِ</em> (বহু উপকার)—লোহা মানব সভ্যতার প্রকৌশল, নির্মাণ, প্রযুক্তি ও প্রতিরক্ষার মূলভিত্তি।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-muted/20 border border-border/60 space-y-1.5">
      <span class="font-bold text-primary">১২. সূরার ক্রম ৫৭ ও আইসোটোপ:</span>
      <p class="text-muted-foreground leading-relaxed">
        লোহার আইসোটোপ Iron-57 এবং পারমাণবিক সংখ্যা ২৬ (الحديد-এর আবজাদ মান ২৬)-এর সংখ্যাগত মিল গবেষণার বিষয় হলেও তা আয়াতের ভাষাগত মূল দাবি নয়।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-muted/20 border border-border/60 space-y-1.5">
      <span class="font-bold text-primary">১৩. পৃথিবীর ভূগর্ভস্থ কেন্দ্র ও সূরা ৫৭:</span>
      <p class="text-muted-foreground leading-relaxed">
        কুরআনের ১১৪টি সূরার ঠিক কেন্দ্রবিন্দুতে রয়েছে ৫৭তম সূরা আল-হাদীদ, আর পৃথিবীর কোরের প্রধান উপাদান লোহা—এটি একটি আকর্ষণীয় সংখ্যাগত সাদৃশ্য।
      </p>
    </div>
  </div>
</div>

<!-- TOPIC 14 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">১৪</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        উচ্চতার সঙ্গে বক্ষ সংকোচনের সম্পর্ক
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-আন‘আম ৬:১২৫
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      فَمَن يُرِدِ اللَّهُ أَن يَهْدِيَهُ يَشْرَحْ صَدْرَهُ لِلْإِسْلَامِ ۖ وَمَن يُرِدْ أَن يُضِلَّهُ يَجْعَلْ صَدْرَهُ ضَيِّقًا حَرَجًا كَأَنَّمَا يَصَّعَّدُ فِي السَّمَاءِ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ফামাই ইউরিদিল্লাহু আন ইয়াহদিয়াহু ইয়াশরাহ সদরাহু লিল-ইসলাম; ওয়া মাই ইউরিদ আন ইউদিল্লাহু ইয়াজ‘আল সদরাহু দাইয়িকান হারাজান কা-আন্নামা ইয়াস্সা‘আদু ফিস-সামা।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “যার জন্য আল্লাহ হিদায়াত চান, তার বক্ষকে তিনি ইসলামের জন্য উন্মুক্ত করেন। আর যার অবস্থা বিচ্যুতির দিকে, তার বক্ষকে সংকীর্ণ ও সঙ্কুচিত করে দেন, যেন সে আকাশে আরোহণ করছে।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      বায়ুমণ্ডলে যতই উপরে ওঠা যায়, বায়ুচাপ ও অক্সিজেনের আংশিক চাপ তত কমতে থাকে, ফলে শ্বাসকষ্ট ও বক্ষ সংকোচনের অনুভূতি তৈরি হয়। কুরআনে এই শারীরিক উপলব্ধিকে ব্যবহার করে অন্তরের বিভ্রান্তির এক অসাধারণ উপমা তুলে ধরা হয়েছে।
    </p>
  </div>
</div>

<!-- TOPIC 15 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">১৫</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        গভীর সমুদ্রের অন্ধকার ও নিজস্ব আলো (Bioluminescence)
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আন-নূর ২৪:৪০
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      أَوْ كَظُلُمَاتٍ فِي بَحْرٍ لُّجِّيٍّ يَغْشَاهُ مَوْجٌ مِّن فَوْقِهِ مَوْجٌ مِّن فَوْقِهِ سَحَابٌ ۚ ظُلُمَاتٌ بَعْضُهَا فَوْقَ بَعْضٍ ۚ إِذَا أَخْرَجَ يَدَهُ لَمْ يَكَدْ يَرَاهَا ۗ وَمَن لَّمْ يَجْعَلِ اللَّهُ لَهُ نُورًا فَمَا لَهُ مِن نُّورٍ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "আও কা-যুলুমাতিন ফী বাহরিল-লুজ্জিয়্যি ইয়াগশাহু মাওজুম মিন ফাওকিহি মাওজুম মিন ফাওকিহি সাহাব; যুলুমাতুন বা‘দুহা ফাওকা বা‘দ; ইযা আখরাজা ইয়াদাহু লাম ইয়াকাদ ইয়ারাহা। ওয়া মাল্লাম ইয়াজ‘আলিল্লাহু লাহু নূরান ফামা লাহু মিন নূর।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “অথবা গভীর সমুদ্রের অন্ধকারের মতো, যাকে আচ্ছন্ন করে এক ঢেউ, তার ওপর আরেক ঢেউ, তার ওপর মেঘ। অন্ধকারের স্তরসমূহ, একটির ওপর আরেকটি; সে যখন তার হাত বের করে, তখনও তা প্রায় দেখতে পায় না। আর আল্লাহ যার জন্য কোনো নূর রাখেননি, তার জন্য কোনো নূর নেই।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      আধুনিক সমুদ্রবিজ্ঞান প্রমাণ করেছে যে ২০০ মিটারের নিচে সমুদ্রের পানি দ্রুত অন্ধকারাচ্ছন্ন হয় এবং গভীর অঞ্চলে সম্পূর্ণ অন্ধকার নেমে আসে। আবার সেই চরম অন্ধকারেও বহু সামুদ্রিক প্রাণী নিজস্ব রাসায়নিক বিক্রিয়ায় আলো তৈরি করে (Bioluminescence)। আয়াতে এই বহুমাত্রিক অন্ধকারকে অন্তরের ঈমানহীন অবস্থার সঙ্গে তুলনা করা হয়েছে।
    </p>
  </div>
</div>

<!-- TOPIC 16 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">১৬</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        পৃথিবীর পানি ও আকাশ থেকে পানি অবতরণ
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আল-মু’মিনূন ২৩:১৮
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ فِي الْأَرْضِ ۖ وَإِنَّا عَلَىٰ ذَهَابٍ بِهِ لَقَادِرُونَ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ওয়া আনযালনা মিনাস-সামাই মা-আন বিকাদারিন ফা-আসকান্নাহু ফিল-আরদি ওয়া ইন্না ‘আলা যাহাবিম বিহি লাকাদিরূন।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “আর আমরা আকাশ থেকে পরিমিতভাবে পানি অবতীর্ণ করেছি এবং তা পৃথিবীতে স্থিত করেছি; আর আমরা তা অপসারণ করতেও সক্ষম।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      গ্রহীয় বিজ্ঞানে পৃথিবীর পানির উৎপত্তি নিয়ে বিভিন্ন গ্রহাণু ও ধূমকেতুর পতনের হাইপোথিসিস রয়েছে। কুরআনের আয়াত নির্দিষ্ট কোনো জ্যোতির্বৈজ্ঞানিক মডেল দিচ্ছে না; এটি মনে করিয়ে দিচ্ছে যে পানি কোনো স্বয়ংক্রিয় স্থায়ী সম্পদ নয়, বরং আল্লাহর নিয়ামত যা তিনি ইচ্ছা করলে প্রত্যাহার করে নিতে পারেন।
    </p>
  </div>
</div>

<!-- TOPIC 17 -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">১৭</span>
      <h2 class="text-base sm:text-lg font-bold font-sans text-foreground">
        আকাশের রক্তিম গোলাপ এবং মহাজাগতিক দৃশ্য
      </h2>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      সূরা আর-রহমান ৫৫:৩৭
    </span>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      فَإِذَا انشَقَّتِ السَّمَاءُ فَكَانَتْ وَرْدَةً كَالدِّهَانِ ۝
    </p>
  </div>

  <div class="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
    <div class="text-xs font-sans font-semibold text-primary uppercase tracking-wider">🗣️ বিশুদ্ধ উচ্চারণ:</div>
    <p class="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed italic">
      "ফাইযানশাক্কাতিস-সামা-উ ফাকানাত ওয়ারদাতান কালদ্দিহান।"
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “যখন আকাশ বিদীর্ণ হবে এবং তা গোলাপের মতো রক্তিম হয়ে যাবে, যেন গলিত পদার্থ।”
  </blockquote>

  <div class="space-y-3 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
    <p>
      <strong>وَرْدَة (ওয়ারদাহ)</strong> শব্দের মূল <strong>و-ر-د</strong>, যা গোলাপ এবং রক্তিম বর্ণের সঙ্গে যুক্ত। মহাকাশে রোজেট নেবুলা (Rosette Nebula)-র মতো বহু গ্যাসীয় নীহারিকা রয়েছে যা অবিকল রক্তিম গোলাপের ন্যায় প্রতিভাত হয়। তবে এটি কিয়ামতের মহাজাগতিক রূপান্তরের দৃশ্য, কোনো নির্দিষ্ট স্থির নেবুলার নাম নয়।
    </p>
  </div>
</div>

<!-- Special Section: কুরআন, জীববিজ্ঞান ও সংখ্যাগত সম্পর্ক -->
<div class="my-10 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-6">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-bold text-sm font-sans">🧬</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      কুরআন, জীববিজ্ঞান ও সংখ্যাগত সম্পর্ক: একটি পদ্ধতিগত বিশ্লেষণ
    </h2>
  </div>

  <p class="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
    বিভিন্ন সময় ইন্টারনেটে দাবি করা হয় যে কুরআনের নির্দিষ্ট শব্দের পূর্ববর্তী অক্ষর সংখ্যা বিভিন্ন প্রাণীর ক্রোমোজোম সংখ্যার সঙ্গে হুবহু মিলে যায়। এই দাবির সত্যতা ও বৈজ্ঞানিক মানদণ্ড যাচাই করা আবশ্যক।
  </p>

  <!-- Chromosome Table -->
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border bg-muted/20 text-muted-foreground">
          <th class="p-3 font-semibold">প্রাণীর নাম</th>
          <th class="p-3 font-semibold text-center">ক্রোমোজোম সংখ্যা (2n)</th>
          <th class="p-3 font-semibold">জীববৈজ্ঞানিক বৈশিষ্ট্য</th>
          <th class="p-3 font-semibold">গণনাপদ্ধতির জটিলতা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 font-semibold text-foreground">মানুষ (Homo sapiens)</td>
          <td class="p-3 text-center font-bold text-primary">৪৬</td>
          <td class="p-3 text-muted-foreground">২৩ জোড়া হোমোলোগাস ক্রোমোজোম</td>
          <td class="p-3 text-muted-foreground">সুনির্দিষ্ট ও অপরিবর্তনীয়</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 font-semibold text-foreground">শিম্পাঞ্জি / বৃহৎ বানর</td>
          <td class="p-3 text-center font-bold text-primary">৪৮</td>
          <td class="p-3 text-muted-foreground">২৪ জোড়া ক্রোমোজোম</td>
          <td class="p-3 text-muted-foreground">বানরের সব প্রজাতিতে ৪৮ নয়, প্রজাতিভেদে ভিন্ন</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 font-semibold text-foreground">মৌমাছি (Apis mellifera)</td>
          <td class="p-3 text-center font-bold text-primary">৩২ (স্ত্রী) / ১৬ (পুরুষ)</td>
          <td class="p-3 text-muted-foreground">Haplodiploidy লিঙ্গ নির্ধারণ ব্যবস্থা</td>
          <td class="p-3 text-muted-foreground">লিঙ্গভেদে ক্রোমোজোম সংখ্যা ভিন্ন, একক সংখ্যা নেই</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 font-semibold text-foreground">ঘোড়া (Equus caballus)</td>
          <td class="p-3 text-center font-bold text-primary">৬৪</td>
          <td class="p-3 text-muted-foreground">৩২ জোড়া ক্রোমোজোম</td>
          <td class="p-3 text-muted-foreground">নির্দিষ্ট প্রজাতিতে সুনির্দিষ্ট</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 font-semibold text-foreground">উট (Camelus dromedarius)</td>
          <td class="p-3 text-center font-bold text-primary">৭৪</td>
          <td class="p-3 text-muted-foreground">৩৭ জোড়া ক্রোমোজোম</td>
          <td class="p-3 text-muted-foreground">নির্দিষ্ট প্রজাতিতে সুনির্দিষ্ট</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Checklist Box -->
  <div class="p-5 rounded-xl border border-primary/20 bg-primary/5 dark:bg-primary/10 space-y-3 font-sans">
    <h3 class="text-sm font-bold text-primary uppercase tracking-wider">
      📋 আরবি টেক্সটে বর্ণ গণনার ৫টি আবশ্যিক মানদণ্ড:
    </h3>
    <ul class="space-y-2 text-xs sm:text-sm text-foreground list-decimal pl-5">
      <li><strong>অর্থোগ্রাফি নির্বাচন:</strong> কোন রসম বা লিপিপদ্ধতি (উসমানী রসম নাকি আধুনিক ইমলাঈ লিপি) ব্যবহার করা হয়েছে তা নির্দিষ্ট করা।</li>
      <li><strong>বর্ণের সুনির্দিষ্ট সংজ্ঞায়ন:</strong> হামযা, আলিফ মাকসূরা, আলিফ মামদূদা, এবং মাদ্দ বর্ণ হিসেবে কীভাবে ধরা হয়েছে।</li>
      <li><strong>তাশকীল (হরকত) বিবেচনা:</strong> তাশদীদযুক্ত বর্ণকে এক বর্ণ ধরা হয়েছে নাকি দুই বর্ণ।</li>
      <li><strong>শব্দসীমানা নির্ধারণ:</strong> শব্দের পূর্ববর্তী কোন অংশ পর্যন্ত গণনা করা হয়েছে এবং তার যৌক্তিক ভিত্তি কী।</li>
      <li><strong>ধারাবাহিক নিয়ম প্রয়োগ:</strong> একই গণনাপদ্ধতি সমগ্র কুরআনের সমস্ত প্রাসঙ্গিক আয়াতে সমানভাবে প্রয়োগ করা হয়েছে কি না।</li>
    </ul>
  </div>
</div>

<!-- Section: প্রকৃতির নিদর্শন সম্পর্কে কুরআনের বক্তব্য -->
<div class="my-10 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">🌌</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      প্রকৃতির নিদর্শন সম্পর্কে কুরআনের নিজস্ব বক্তব্য
    </h2>
  </div>

  <p class="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
    কুরআন প্রকৃতিকে শুধুমাত্র বৈজ্ঞানিক তথ্যের ভাণ্ডার হিসেবে উপস্থাপন করে না, বরং সমস্ত প্রাকৃতিক ঘটনাকে আল্লাহর মহাশক্তির নিদর্শন হিসেবে পেশ করে:
  </p>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ ۝
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “নিশ্চয়ই আকাশসমূহ ও পৃথিবীর সৃষ্টিতে এবং রাত ও দিনের পরিবর্তনে বোধসম্পন্নদের জন্য নিদর্শন রয়েছে।”
    <span class="block text-xs font-sans text-muted-foreground font-normal mt-1">— সূরা আলে ইমরান ৩:১৯০</span>
  </blockquote>

  <p class="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
    এখানে <strong>آيَات (আয়াত)</strong> মানে নিদর্শন এবং <strong>أُولِي الْأَلْبَاب (উলিল-আলবাব)</strong> মানে গভীর সারগর্ভ বোধসম্পন্ন চিন্তাশীল মানুষ। <em>লুব্ব</em> অর্থ কোনো বিষয়ের ভেতরের নির্যাস। অর্থাৎ কেবল বাহ্যিক রূপ দেখা নয়, দেখার পর গভীরভাবে চিন্তা করাই কুরআনের নির্দেশিত পথ।
  </p>
</div>

<!-- Section: তাদাব্বুরের নির্দেশ -->
<div class="my-10 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">💡</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      কুরআন নিয়ে গভীরভাবে চিন্তার নির্দেশ (তাদাব্বুর)
    </h2>
  </div>

  <div class="py-3 px-4 rounded-xl bg-muted/30 border border-border/40">
    <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-emerald-800 dark:text-emerald-300 font-bold" dir="rtl">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
    </p>
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 dark:bg-primary/10 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed">
    “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু বৈপরীত্য পেত।”
    <span class="block text-xs font-sans text-muted-foreground font-normal mt-1">— সূরা আন-নিসা ৪:৮২</span>
  </blockquote>

  <p class="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
    <strong>يَتَدَبَّرُونَ (ইয়াতাদাব্বারূন)</strong> শব্দের মূল হলো <strong>د-ب-ر (দাল-বা-রা)</strong>। এর সাথে পশ্চাৎ, পরিণাম ও অভ্যন্তরীণ সামঞ্জস্যের ধারণা যুক্ত। তাদাব্বুর মানে কোনো বাণীর শিকড় থেকে চূড়ান্ত তাৎপর্য পর্যন্ত বিচার করা। কোনো একটি আয়াতকে বিচ্ছিন্ন করে জোরপূর্বক আধুনিক কোনো আবিষ্কারের সাথে জুড়ে দেওয়ার নাম তাদাব্বুর নয়।
  </p>
</div>

<!-- Section: ৩টি স্তর (Classification Table) -->
<div class="my-10 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-5">
  <div class="flex items-center gap-2 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">⚖️</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      বৈজ্ঞানিক আবিষ্কার এবং কুরআনের আয়াত: সম্পর্কের ৩টি স্তর
    </h2>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border bg-muted/20 text-muted-foreground">
          <th class="p-3 font-semibold text-center w-16">স্তর</th>
          <th class="p-3 font-semibold w-56">শ্রেণিবিভাগ</th>
          <th class="p-3 font-semibold w-56">উদাহরণ</th>
          <th class="p-3 font-semibold">পদ্ধতিগত অবস্থান ও মানদণ্ড</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-emerald-600">১</td>
          <td class="p-3 font-semibold text-foreground">সরাসরি প্রাকৃতিক ঘটনার উল্লেখ</td>
          <td class="p-3 text-muted-foreground"><em>مَنَافِعُ لِلنَّاسِ</em> (লোহার বহুবিধ মানবকল্যাণ)</td>
          <td class="p-3 text-foreground">আয়াতের শাব্দিক বক্তব্য সরাসরি সত্য ও বাস্তব।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-amber-600">২</td>
          <td class="p-3 font-semibold text-foreground">প্রাকৃতিক দৃশ্যকে উপমা হিসেবে ব্যবহার</td>
          <td class="p-3 text-muted-foreground"><em>كَظُلُمَاتٍ فِي بَحْرٍ لُّجِّيٍّ</em> (গভীর সমুদ্রের অন্ধকার)</td>
          <td class="p-3 text-foreground">উদ্দেশ্য প্রাকৃতিক বাস্তবতার আলো দিয়ে আত্মিক অন্ধকার বোঝানো।</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="p-3 text-center font-bold text-blue-600">৩</td>
          <td class="p-3 font-semibold text-foreground">সংখ্যাগত বা ব্যাখ্যামূলক সাদৃশ্য</td>
          <td class="p-3 text-muted-foreground">Iron-57 ও সূরা ৫৭, আবজাদ ২৬ ও লোহার পারমাণবিক সংখ্যা</td>
          <td class="p-3 text-foreground">গবেষণার কৌতূহলোদ্দীপক পর্যবেক্ষণ; সরাসরি কুরআনের ঐশী দাবি হিসেবে চাপিয়ে দেওয়া অনুচিত।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Conclusion Box -->
<div class="my-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-card to-muted/30 border border-border text-center space-y-4 shadow-xs">
  <span class="inline-flex items-center justify-center size-12 rounded-full bg-emerald-500/10 text-emerald-600 text-2xl font-bold">💎</span>
  <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
    উপসংহার ও চিন্তাশীল আহ্বান
  </h2>
  <p class="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed font-sans">
    প্রকৃতির দৃশ্য থেকে মহাবিশ্বের বিশালতা, গভীর সমুদ্রের অন্ধকার থেকে জীবের নিজস্ব আলো, লোহার শক্তি থেকে মানুষের অতি সূক্ষ্ম আঙুলের গঠন—কুরআনের বহু আয়াত মানুষকে দৃশ্যমান জগতের ভেতর দিয়ে অদৃশ্য সত্য ও মহান স্রষ্টার একত্বের দিকে মনোনিবেশ করতে আহ্বান করে। কুরআনের ভাষায়, এসবই <strong>آيَات — আয়াত</strong>, অর্থাৎ আল্লাহর অনুপম নিদর্শন।
  </p>
  <div class="pt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 font-sans">
    <span class="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/20">তাদাব্বুরের সঠিক মানদণ্ড</span>
    <span class="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/20">সৃষ্টির ভেতর স্রষ্টার অন্বেষণ</span>
    <span class="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/20">ভারসাম্যপূর্ণ বৈজ্ঞানিক পাঠ</span>
  </div>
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

// Check if already present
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

// Check if already present
if (!dataContent.includes(ARTICLE_ID)) {
  const dataItemStr = JSON.stringify(fullArticle, null, 2) + ',\n';
  dataContent = dataContent.replace(dataAnchor, dataAnchor + dataItemStr);
  fs.writeFileSync(dataPath, dataContent, 'utf8');
  console.log("✅ Successfully injected article into src/lib/staticArticlesData.ts");
} else {
  console.log("ℹ️ Article already in src/lib/staticArticlesData.ts");
}

console.log("🎉 Article successfully created and stored!");

// scripts/add-article-silent-demonstration-character.mjs
import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "b5a41c28-9123-4e89-a213-5574khuluq001";
const SLUG = "silent-demonstration-perfection-of-character-prophetic-ideal-in-quran";
const PUBLISHED_AT = new Date().toISOString();

const TITLE_BN = "নীরব প্রদর্শন ও চরিত্রের পূর্ণতা: কুরআনের আলোকে রাসূলুল্লাহ ﷺ-এর আদর্শ";
const TITLE_EN = "Silent Demonstration and Perfection of Character: The Prophetic Ideal in Light of the Quran";

const EXCERPT_BN = "তত্ত্ব ও প্রয়োগের ব্যবধান দূর করে রাসূলুল্লাহ ﷺ কীভাবে পবিত্র কুরআনের নৈতিক বিধানাবলিকে কেবল মৌখিক বক্তৃতায় নয়, বরং নীরব প্রদর্শনের মাধ্যমে মানব ইতিহাসে চরিত্রের সর্বোচ্চ শিখরে নিয়ে গিয়েছিলেন—সূরা আল-ক্বালাম, আল-বাকারাহ, আল-আহযাব ও আল-গাশিয়াহর মূল আরবী রুট ও ভাষাতাত্ত্বিক বিশ্লেষণের আলোকে আলম এম.-এর মৌলিক গবেষণা নিবন্ধ।";
const EXCERPT_EN = "An in-depth linguistic and philosophical Quranic study by Alam M. exploring how the Prophet ﷺ embodied Quranic ethics through silent demonstration rather than theoretical lectures, analyzing root semantics of Khuluq, Hikmah, Uswah, and Mudhakkir across key verses.";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "চরিত্র",
  "হিকমাহ",
  "উসওয়াহ",
  "খুলুক্ব",
  "রাসূলুল্লাহ ﷺ",
  "রুট বিশ্লেষণ",
  "কুরআন অন্বেষা",
  "আলম এম."
];

const AUTHOR = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const QURANIC_CATEGORY = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "Quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
  sort_order: 2,
  is_restricted: false,
  show_in_menu: true
};

const RESEARCH_CATEGORY = {
  id: "e5a19d08-41fb-489d-905e-88c9f52a71b2",
  name_bn: "গবেষণা",
  name_en: "Research",
  slug: "research",
  description_bn: "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
  description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
  sort_order: 4,
  is_restricted: false,
  show_in_menu: true
};

const CATEGORIES = [QURANIC_CATEGORY, RESEARCH_CATEGORY];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক</span>
      <span class="px-2.5 py-1 rounded-full bg-[#d4af37]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/40 font-sans">গবেষণা</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• বিষয়: নীরব প্রদর্শন ও চরিত্রের পূর্ণতা</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      নীরব প্রদর্শন ও চরিত্রের পূর্ণতা: কুরআনের আলোকে রাসূলুল্লাহ ﷺ-এর আদর্শ
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      ধর্ম বা দর্শনের ইতিহাসে তত্ত্ব এবং প্রয়োগের ব্যবধান সবসময়ই একটি বড় সংকট হিসেবে দেখা দিয়েছে। তাত্ত্বিক নীতি যতই মহৎ হোক না কেন, তা মানুষের প্রাত্যহিক জীবনে কীভাবে প্রতিফলিত হবে, তার একটি বাস্তব ও জীবন্ত প্রতিচ্ছবি প্রয়োজন। পবিত্র কুরআনের বিধানাবলিকে মানবজাতির সামনে কেবল মৌখিক লেকচার বা কোনো প্রাতিষ্ঠানিক নিয়মের ফ্রেমে বেঁধে উপস্থাপন করা হয়নি; বাণী ও জীবনকে একাকার করে তা করা হয়েছে এক পরম ও নীরব প্রদর্শনের মাধ্যমে। আর এই নীরব প্রদর্শনীর মাধ্যমেই চরিত্রের পূর্ণতা রূপ পেয়েছে, যা রাসূলুল্লাহ ﷺ-এর জীবনের মূল ভিত্তি।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#d4af37]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল গবেষণামূলক প্রতিপাদ্য: <em>কুরআনের নৈতিক ও আত্মিক বিপ্লব কোনো বাগাড়ম্বর কিংবা যান্ত্রিক আচারের মধ্যে সীমাবদ্ধ ছিল না; তা বাস্তবায়িত হয়েছিল রাসূলুল্লাহ ﷺ-এর ব্যক্তিত্বের নিঃশব্দ আচরণিক ভারসাম্য, দূরদর্শী প্রজ্ঞা (হিকমাহ) এবং জীবন্ত আদর্শের (উসওয়াহ) এক পরম নীরব প্রদর্শনে।</em>
      </p>
    </div>
  </div>
</div>

<!-- Section 1 -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">১</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        চরিত্রের জীবন্ত রূপ: কুরআনই যখন জীবন
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      খুলুক্ব ও আজীম বিশ্লেষণ
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    মানবিক গুণাবলি যেমন—সততা, অহংকারহীনতা, বিনয় এবং ক্ষমা—এগুলো কোনো শ্রেণীকক্ষে মুখস্থ করানোর বিষয় নয়। এগুলো মূলত যাপন করার বিষয়। রাসূলুল্লাহ ﷺ কুরআনের প্রতিটি নৈতিক অনুশাসনকে নিজের জীবনে এমনভাবে ধারণ করেছিলেন যে, তাঁর পুরো সত্তাই হয়ে উঠেছিল পবিত্র কুরআনের এক বাস্তব রূপ।
  </p>

  <p class="text-base sm:text-lg text-foreground/90">
    পবিত্র কুরআনে আল্লাহ তাআলা এই নীরব ও জীবন্ত প্রদর্শনীর পরিচয় দিতে গিয়ে বলেন:
  </p>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-sm space-y-4">
    <div class="text-right">
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2 py-0.5 rounded">সূরা আল-ক্বালাম: ৪</span>
    </div>
    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose dir-rtl" dir="rtl">
      وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ
    </p>
    <div class="border-t border-border/50 pt-3 space-y-2 font-sans">
      <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold">
        Transliteration: Wa innaka la'alā khuluqin 'aẓīm.
      </p>
      <p style="font-style: italic;" class="text-sm sm:text-base text-foreground/90">
        বাংলা অনুবাদ: "এবং নিশ্চয়ই আপনি মহান চরিত্রের ওপর অধিষ্ঠিত।" (সূরা আল-ক্বালাম: ৪)
      </p>
    </div>
  </div>

  <!-- Table: Word Meaning & Root Analysis -->
  <div class="space-y-3 font-sans">
    <div class="flex items-center gap-2">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      <h3 class="text-base sm:text-lg font-bold text-foreground">
        শব্দার্থ ও রুট (Root) বিশ্লেষণ:
      </h3>
    </div>
    
    <div class="overflow-x-auto rounded-xl border border-border shadow-xs">
      <table class="w-full text-left text-sm border-collapse">
        <thead>
          <tr class="bg-muted/70 text-foreground border-b border-border">
            <th class="p-3.5 font-bold w-1/4">আরবী শব্দ</th>
            <th class="p-3.5 font-bold w-1/4">মূলধাতু / রুট (Root)</th>
            <th class="p-3.5 font-bold w-1/2">শব্দার্থ ও রূপতাত্ত্বিক বিশ্লেষণ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">خُلُقٍ</span>
              <span class="text-xs text-muted-foreground font-semibold">(খুলুক্ব)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">خ - ل - ق</span>
              <span class="text-xs text-muted-foreground">(খ-ল-ক্ব)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              এর মূল অর্থ কোনো কিছু সৃষ্টি করা বা অবয়ব দেওয়া। যখন এটি ‘খুলুক্ব’ হিসেবে ব্যবহৃত হয়, তখন এর অর্থ দাঁড়ায় মানুষের অভ্যন্তরীণ প্রকৃতি, স্বভাব, চরিত্র বা নৈতিক কাঠামো। অর্থাৎ, এটি কোনো কৃত্রিম বা সাময়িক আচরণ নয়, বরং আত্মস্থ হয়ে যাওয়া এক স্থায়ী ও স্বাভাবিক স্বভাব।
            </td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">عَظِيمٍ</span>
              <span class="text-xs text-muted-foreground font-semibold">('আজীম)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">ع - ظ - م</span>
              <span class="text-xs text-muted-foreground">(আ-জ-ম)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              যার মূল অর্থ হাড় বা কোনো অস্তিত্বের মজবুত ও শক্তিশালী ভিত্তি। এখান থেকেই অর্থ বিকশিত হয়ে দাঁড়ায় মহান, বিশাল, সুগভীর এবং সর্বোচ্চ মর্যাদাপূর্ণ।
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary font-sans text-sm sm:text-base text-foreground/90">
    <strong class="text-primary font-bold">তাৎপর্য:</strong> আয়াতটি অত্যন্ত সুস্পষ্টভাবে নির্দেশ করে যে, রাসূলুল্লাহ ﷺ-এর চরিত্র কোনো সাময়িক রাজনৈতিক কৌশল বা লৌকিক বাহ্যিক প্রদর্শনী ছিল না। বরং তা ছিল কুরআনী বাণীর মজবুত কাঠামোর ওপর ভিত্তি করে গড়ে ওঠা এক সুমহান ও স্থায়ী স্বভাব, যা তিনি কোনো কৃত্রিমতা ছাড়াই তাঁর প্রতিদিনের জীবনাচারে বিশ্ববাসীর সামনে নিঃশব্দে মেলে ধরেছেন।
  </div>
</div>

<!-- Section 2 -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">২</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        কিতাব ও হিকমাহ: বাণীর বাস্তব রূপান্তর
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      প্রজ্ঞার প্রায়োগিক রূপ
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    পবিত্র কুরআনে রাসূলুল্লাহ ﷺ-এর আগমনের উদ্দেশ্য বর্ণনা করতে গিয়ে কিতাবের পাশাপাশি ‘হিকমাহ’ বা প্রজ্ঞা শিক্ষা দেওয়ার কথা বিশেষভাবে উল্লেখ করা হয়েছে। এই শিক্ষা কোনো পুঁথিগত বা তাত্ত্বিক বিষয় ছিল না, বরং তা ছিল কিতাবের তাত্ত্বিক নির্দেশকে মানুষের মনস্তত্ত্ব ও সমাজব্যবস্থায় নীরব আচরণের মাধ্যমে খাপ খাইয়ে নেওয়ার এক অনন্য পদ্ধতি।
  </p>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-sm space-y-4">
    <div class="text-right">
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2 py-0.5 rounded">সূরা আল-বাকারাহ: ১৫১</span>
    </div>
    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose dir-rtl" dir="rtl">
      كَمَا أَرْسَلْنَا فِيكُمْ رَسُولًا مِّنكُمْ يَتْلُو عَلَيْكُمْ آيَاتِنَا وَيُزَكِّيكُمْ وَيُعَلِّمُكُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُعَلِّمُكُم مَّا لَمْ تَكُونُوا تَعْلَمُونَ
    </p>
    <div class="border-t border-border/50 pt-3 space-y-2 font-sans">
      <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold">
        Transliteration: Kamā arsalnā fīkum rasūlam minkum yatlū ‘alaykum āyātinā wa yuzakkīkum wa yu‘allimukumul-kitāba wal-ḥikmata wa yu‘allimukum mā lam takūnū ta‘lamūn.
      </p>
      <p style="font-style: italic;" class="text-sm sm:text-base text-foreground/90">
        বাংলা অনুবাদ: "যেমন আমি তোমাদের মধ্য থেকে তোমাদেরই একজন রাসূল পাঠিয়েছি, যিনি তোমাদের কাছে আমার আয়াতসমূহ তিলাওয়াত করেন, তোমাদের পরিশুদ্ধ করেন এবং তোমাদের কিতাব ও হিকমাহ (প্রজ্ঞা) শিক্ষা দেন; আর তোমরা যা জানতে না, তা তোমাদেরকে শিক্ষা দেন।" (সূরা আল-বাকারাহ: ১৫১)
      </p>
    </div>
  </div>

  <!-- Table: Word Meaning & Root Analysis -->
  <div class="space-y-3 font-sans">
    <div class="flex items-center gap-2">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      <h3 class="text-base sm:text-lg font-bold text-foreground">
        শব্দার্থ ও রুট (Root) বিশ্লেষণ:
      </h3>
    </div>
    
    <div class="overflow-x-auto rounded-xl border border-border shadow-xs">
      <table class="w-full text-left text-sm border-collapse">
        <thead>
          <tr class="bg-muted/70 text-foreground border-b border-border">
            <th class="p-3.5 font-bold w-1/4">আরবী শব্দ</th>
            <th class="p-3.5 font-bold w-1/4">মূলধাতু / রুট (Root)</th>
            <th class="p-3.5 font-bold w-1/2">শব্দার্থ ও রূপতাত্ত্বিক বিশ্লেষণ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">وَيُعَلِّمُكُمُ</span>
              <span class="text-xs text-muted-foreground font-semibold">(ওয়া ইউ‘আল্লিমুকুম)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">ع - ل - م</span>
              <span class="text-xs text-muted-foreground">(আইন-লাম-মিম)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              এর মূল অর্থ জ্ঞান লাভ করা বা চিহ্ন দ্বারা কোনো কিছু জানা। এই রূপটিতে (তা'লীম - বাব তাফ'ঈল) এর অর্থ দাঁড়ায়—কেবল কিছু তথ্য হস্তান্তর করা নয়, বরং শিক্ষার্থীর ভেতরে গভীর উপলব্ধি তৈরি করা এবং তাকে সেই অনুযায়ী কর্মে অভ্যস্ত করে তোলা।
            </td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">وَالْحِكْمَةَ</span>
              <span class="text-xs text-muted-foreground font-semibold">(ওয়াল-হিকমাহ)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">ح - ك - م</span>
              <span class="text-xs text-muted-foreground">(হা-কাফ-মিম)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              এর মূল অর্থ হলো লাগাম পরানো বা সংযত ও নিয়ন্ত্রণ করা (যেমন অবাধ্য পশুকে বাগে রাখতে লাগাম বা হাকামাহ ব্যবহার করা হয়)। এখান থেকে হিকমাহ শব্দের অর্থ আসে—এমন গভীর বোধশক্তি, দূরদর্শিতা ও প্রজ্ঞা যা মানুষকে আবেগ, চরমপন্থা এবং ভুল সিদ্ধান্ত থেকে সংযত ও আগলে রাখে।
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Deep Behavioral Explanation Card -->
  <div class="space-y-4 font-sans bg-card p-5 sm:p-6 rounded-2xl border border-border shadow-xs">
    <h3 class="text-lg font-bold text-[#b88e58] dark:text-[#ecd599] flex items-center gap-2">
      <span>💡</span> "হিকমাহ শিক্ষা দেওয়া" বিষয়ের আচরণগত ব্যাখ্যা
    </h3>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
      এই আয়াতে <strong>‘কিতাব’</strong> এবং <strong>‘হিকমাহ’</strong> শব্দদুটি পাশাপাশি আসা অত্যন্ত গভীর তাৎপর্য বহন করে। কিতাব মানুষকে দেয় চূড়ান্ত সত্য ও মৌলিক জীবনবিধান (যেমন: সততা অবলম্বন করো, অহংকার কোরো না, পরিমিতিবোধ বজায় রাখো)। কিন্তু মানুষ যখন এই বিধানগুলো প্রাত্যহিক জীবনের নানা জটিল ও কঠিন বাস্তবতায় প্রয়োগ করতে যায়, তখন তার প্রয়োজন হয় এক বিশেষ দূরদর্শিতার।
    </p>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
      রাসূলুল্লাহ ﷺ ঠিক এই জায়গাতেই তাঁর ‘হিকমাহ’ বা প্রজ্ঞার প্রদর্শন ঘটিয়েছেন। তিনি কোনো প্রাতিষ্ঠানিক ক্লাস নিয়ে মানুষকে হিকমাহ মুখস্থ করাননি। বরং কুরআন অনুযায়ী বাস্তব জীবনের পরতে পরতে তিনি তা ফুটিয়ে তুলেছেন:
    </p>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
      <div class="p-4 rounded-xl bg-muted/40 border border-border/80">
        <h4 class="font-bold text-sm text-primary mb-1">১. ক্ষমতা ও বিজয়ের মুহূর্তে</h4>
        <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          ক্ষমতা ও বিজয়ের চরম মুহূর্তে তিনি কীভাবে অহংকার না দেখিয়ে পরম বিনয়, মাথা নত ও ক্ষমা প্রদর্শন করছেন।
        </p>
      </div>
      <div class="p-4 rounded-xl bg-muted/40 border border-border/80">
        <h4 class="font-bold text-sm text-primary mb-1">২. সংকট ও উত্তেজনার মুখে</h4>
        <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          সংকট ও সংঘাতের তীব্র উত্তেজনার মুখে কীভাবে নিজের আবেগকে লাগাম পরিয়ে পরম ধৈর্য ও ভারসাম্য রক্ষা করছেন।
        </p>
      </div>
      <div class="p-4 rounded-xl bg-muted/40 border border-border/80">
        <h4 class="font-bold text-sm text-primary mb-1">৩. সামাজিক ও পারিবারিক দ্বন্দ্বে</h4>
        <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          সামাজিক ও পারিবারিক নানা টানাপোড়েনে কোনো কৃত্রিম নিয়ম চাপিয়ে না দিয়ে কীভাবে মনস্তত্ত্ব বুঝে নীরব আচরণের মাধ্যমে সমাধান করছেন।
        </p>
      </div>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground italic border-t border-border/60 pt-3">
      এই আচরণগত ভারসাম্য, সময়োপযোগী সঠিক পদক্ষেপ এবং দূরদর্শী জীবনপদ্ধতিই হলো তাঁর শেখানো ‘হিকমাহ’। অর্থাৎ, কিতাবের বাণীকে জীবনের আয়নায় কোনো প্রকার আড়ম্বর ছাড়া নিখুঁতভাবে ফুটিয়ে তোলার যে বাস্তব কৌশল, তা-ই হলো রাসূলের হিকমাহর জীবন্ত শিক্ষা।
    </p>
  </div>
</div>

<!-- Section 3 -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৩</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        উসওয়াহ: কর্মের মাধ্যমে নীরব পথপ্রদর্শন
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      উত্তম আদর্শের রূপরেখা
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    কুরআনের নির্দেশনাবলীকে সমাজে প্রতিষ্ঠা করার জন্য রাসুলুল্লাহ ﷺ তাত্ত্বিক আলোচনার চেয়ে নিজের আচরণকে মাধ্যম হিসেবে বেছে নিয়েছিলেন। যখন ওজনে কম না দেওয়ার কথা বলা হয়েছে, তিনি নিজে ব্যবসায়ে নিখুঁত সততা প্রদর্শন করেছেন। যখন রাগ নিয়ন্ত্রণের কথা এসেছে, তিনি ব্যক্তিগত শত্রুদের প্রতিও পরম ক্ষমা প্রদর্শন করেছেন। এই বাস্তব ও নীরব প্রদর্শনকেই কুরআন ‘উসওয়াহ’ বা আদর্শ রোল মডেল হিসেবে আখ্যায়িত করেছে।
  </p>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-sm space-y-4">
    <div class="text-right">
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2 py-0.5 rounded">সূরা আল-আহযাব: ২১</span>
    </div>
    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose dir-rtl" dir="rtl">
      لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ
    </p>
    <div class="border-t border-border/50 pt-3 space-y-2 font-sans">
      <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold">
        Transliteration: Laqad kāna lakum fī rasūlillāhi uswatun ḥasanah.
      </p>
      <p style="font-style: italic;" class="text-sm sm:text-base text-foreground/90">
        বাংলা অনুবাদ: "নিশ্চয়ই আল্লাহর রাসূলের মধ্যে তোমাদের জন্য রয়েছে উত্তম আদর্শ।" (সূরা আল-আহযাব: ২১)
      </p>
    </div>
  </div>

  <!-- Table: Word Meaning & Root Analysis -->
  <div class="space-y-3 font-sans">
    <div class="flex items-center gap-2">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      <h3 class="text-base sm:text-lg font-bold text-foreground">
        শব্দার্থ ও রুট (Root) বিশ্লেষণ:
      </h3>
    </div>
    
    <div class="overflow-x-auto rounded-xl border border-border shadow-xs">
      <table class="w-full text-left text-sm border-collapse">
        <thead>
          <tr class="bg-muted/70 text-foreground border-b border-border">
            <th class="p-3.5 font-bold w-1/4">আরবী শব্দ</th>
            <th class="p-3.5 font-bold w-1/4">মূলধাতু / রুট (Root)</th>
            <th class="p-3.5 font-bold w-1/2">শব্দার্থ ও রূপতাত্ত্বিক বিশ্লেষণ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">أُسْوَةٌ</span>
              <span class="text-xs text-muted-foreground font-semibold">(উসওয়াহ)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">أ - س - و</span>
              <span class="text-xs text-muted-foreground">(হামজা-সিন-ওয়া)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              এর অর্থ হলো এমন এক জীবন্ত আদর্শ, নমুনা বা প্রতিরূপ (Pattern/Model), যা দেখে মানুষ নিজে ভেতর থেকে অনুপ্রাণিত হয় এবং দ্বিধাহীন চিত্তে তা অনুসরণ বা অনুকরণ করে।
            </td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">حَسَنَةٌ</span>
              <span class="text-xs text-muted-foreground font-semibold">(হাসানাহ)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">ح - س - ن</span>
              <span class="text-xs text-muted-foreground">(হা-সিন-নুন)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              এর অর্থ নিখুঁত সৌন্দর্য, কল্যাণ, ভারসাম্য এবং সর্বাঙ্গীন চমৎকারিত্ব।
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border shadow-xs font-sans text-sm sm:text-base text-foreground/90">
    <strong class="text-foreground font-bold">তাৎপর্য:</strong> এখানে <span style="color: #d4af37;" class="font-arabic font-bold">"فِي رَسُولِ اللَّهِ"</span> ("ফী রাসূলিল্লাহ" - আল্লাহর রাসূলের সত্তায় বা মধ্যে) শব্দচয়নটি অত্যন্ত গুরুত্বপূর্ণ। এটি নির্দেশ করে যে, আদর্শ কোনো পৃথক বিমূর্ত তত্ত্ব হিসেবে বাতাসে ভাসছিল না; বরং তাঁর সমগ্র জীবনাচার, তাঁর ওঠাবসা, সংকটে তাঁর স্থৈর্য এবং মানুষের সাথে তাঁর ব্যবহারের যে নিঃশব্দ ও নীরব প্রদর্শনী—তার ভেতরেই জীবন্ত হয়ে প্রস্ফুটিত হয়েছিল প্রকৃত সৌন্দর্যের আদর্শ।
  </div>
</div>

<!-- Section 4 -->
<div class="space-y-6">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm">৪</span>
      <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
        বাহ্যিক আচার বনাম অভ্যন্তরীণ নৈতিক চেতনা
      </h2>
    </div>
    <span class="text-xs font-sans text-[#b88e58] dark:text-[#ecd599] bg-[#d4af37]/15 px-3 py-1 rounded-full border border-[#d4af37]/30 font-semibold">
      বিবেকের জাগরণ
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    ধর্মকে অনেক সময় কিছু যান্ত্রিক নিয়মকানুন বা বাহ্যিক আচার-অনুষ্ঠানের সূক্ষ্ম চুলচেরা বিশ্লেষণের মধ্যে সীমাবদ্ধ করে ফেলার প্রবণতা দেখা যায়। কিন্তু কুরআনের মূল সুর এবং রাসূলুল্লাহ ﷺ-এর নীরব প্রদর্শনের মূল উদ্দেশ্য ছিল মানুষের ভেতরের নৈতিক চেতনা ও তাকওয়াকে জাগ্রত করা। রাসূলুল্লাহ ﷺ-কে পাঠানো হয়েছিল মানুষকে মূলত উপদেশ দিতে এবং সতর্ক করতে, যাতে মানুষের ভেতরের সুপ্ত মানবিক বোধ জাগ্রত হয়।
  </p>

  <!-- Ayah Showcase Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-sm space-y-4">
    <div class="text-right">
      <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-2 py-0.5 rounded">সূরা আল-গাশিয়াহ: ২১</span>
    </div>
    <p style="color: #d4af37;" class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose dir-rtl" dir="rtl">
      فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ
    </p>
    <div class="border-t border-border/50 pt-3 space-y-2 font-sans">
      <p style="color: #d4af37; font-style: italic;" class="text-sm sm:text-base font-semibold">
        Transliteration: Fadhakkir innamā anta mudhakkir.
      </p>
      <p style="font-style: italic;" class="text-sm sm:text-base text-foreground/90">
        বাংলা অনুবাদ: "অতএব, আপনি উপদেশ দিন; আপনি তো কেবল একজন উপদেশদাতা।" (সূরা আল-গাশিয়াহ: ২১)
      </p>
    </div>
  </div>

  <!-- Table: Word Meaning & Root Analysis -->
  <div class="space-y-3 font-sans">
    <div class="flex items-center gap-2">
      <span class="size-2 rounded-full bg-[#d4af37]"></span>
      <h3 class="text-base sm:text-lg font-bold text-foreground">
        শব্দার্থ ও রুট (Root) বিশ্লেষণ:
      </h3>
    </div>
    
    <div class="overflow-x-auto rounded-xl border border-border shadow-xs">
      <table class="w-full text-left text-sm border-collapse">
        <thead>
          <tr class="bg-muted/70 text-foreground border-b border-border">
            <th class="p-3.5 font-bold w-1/4">আরবী শব্দ</th>
            <th class="p-3.5 font-bold w-1/4">মূলধাতু / রুট (Root)</th>
            <th class="p-3.5 font-bold w-1/2">শব্দার্থ ও রূপতাত্ত্বিক বিশ্লেষণ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">فَذَكِّرْ</span>
              <span class="text-xs text-muted-foreground font-semibold">(ফাযাক্কির)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">ذ - ك - ر</span>
              <span class="text-xs text-muted-foreground">(যাল-কাফ-রা)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              এর অর্থ স্মরণ করিয়ে দেওয়া, সতর্ক করা, সচেতন করা বা অবচেতন মন থেকে স্মৃতিতে ফিরিয়ে আনা।
            </td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="p-3.5 align-top">
              <span style="color: #d4af37;" class="font-arabic font-bold text-xl block mb-1">مُذَكِّرٌ</span>
              <span class="text-xs text-muted-foreground font-semibold">(মুযাক্কির)</span>
            </td>
            <td class="p-3.5 align-top font-semibold">
              <span style="color: #d4af37;" class="font-arabic font-bold text-lg block">ذ - ك - ر</span>
              <span class="text-xs text-muted-foreground">(যাল-কাফ-রা)</span>
            </td>
            <td class="p-3.5 text-foreground/90 leading-relaxed align-top">
              এটি একই মূলধাতু থেকে আগত ইসমে ফাইল বা কর্তৃবাচক বিশেষ্য। এর অর্থ—যিনি মানুষকে তার ভুলে যাওয়া মৌলিক সত্য বা ভেতরের অন্তর্নিহিত নৈতিক চেতনাকে বারবার স্মরণ করিয়ে দেন এবং জাগ্রত করেন।
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary font-sans text-sm sm:text-base text-foreground/90">
    <strong class="text-primary font-bold">তাৎপর্য:</strong> এই আয়াতটি প্রমাণ করে যে, জোরপূর্বক কোনো যান্ত্রিক নিয়ম চাপিয়ে দেওয়া বা কোনো খেলো আচারের বেড়াজালে মানুষকে আটকে ফেলা রাসূলের পদ্ধতি ছিল না। তাঁর কাজ ছিল মানুষের বিবেককে নাড়া দেওয়া। তিনি তাঁর জীবনের নিখুঁত ও নীরব আচরণের মাধ্যমে সমাজকে দেখিয়েছেন কীভাবে একটি উচ্চতর নৈতিক জীবন যাপন করতে হয় এবং এর মাধ্যমেই তিনি মানুষের বিবেককে আল্লাহর বাণীর দিকে ধাবিত করেছেন।
  </div>
</div>

<!-- Section 5: Conclusion -->
<div class="space-y-4 pt-6 border-t border-border/80">
  <div class="flex items-center gap-2">
    <span class="size-3 rounded-full bg-[#d4af37]"></span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      উপসংহার
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90">
    চরিত্রের পূর্ণতা কোনো তাত্ত্বিক দর্শনের গোলকধাঁধায় কিংবা কেবল বাহ্যিক আচার-অনুষ্ঠানের কঠোরতায় অর্জিত হয় না। সততা, বিনয় কিংবা অহংকারহীনতার মতো মহান গুণগুলো তখনই অর্থবহ হয়, যখন তা যাপিত জীবনে নীরবে প্রতিফলিত হয়। পবিত্র কুরআন যে আত্মিক ও নৈতিক সমাজ বিনির্মাণের রূপরেখা দিয়েছে, রাসূলুল্লাহ ﷺ নিজের জীবনের প্রতিটি পদক্ষেপে, প্রতিটি সংকটে এবং প্রতিটি সাধারণ কাজে কোনো প্রকার আড়ম্বর ও লৌকিকতা ছাড়াই তা নীরবে প্রদর্শন করে গেছেন। কিতাবের বাণীকে হিকমাহর সাথে জীবনের পরতে পরতে ফুটিয়ে তোলার এই নীরব কর্মমুখী প্রদর্শনই ইসলামের প্রকৃত চেতনা এবং মানব চরিত্রের পূর্ণতার সর্বোচ্চ শিখর।
  </p>

  <div class="mt-6 p-4 rounded-xl bg-card border border-[#d4af37]/30 shadow-xs text-xs sm:text-sm text-muted-foreground font-sans">
    <span class="font-bold text-foreground">গবেষণার সারসংক্ষেপ:</span> রাসূলুল্লাহ ﷺ কেবল বাচনিক প্রচারক ছিলেন না; তিনি ছিলেন কুরআনের জীবন্ত বাস্তব রূপ। প্রচারের চেয়ে আচরণ, বক্তৃতার চেয়ে নীরব কর্মনিষ্ঠা এবং নিয়মের চেয়ে প্রজ্ঞাপূর্ণ আত্মিক রূপান্তরই তাঁর আদর্শের চিরন্তন ভিত্তি।
  </div>
</div>

</div>`;

async function main() {
  console.log("🚀 Starting publication for:", TITLE_BN);

  // 1. Update src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  let metaContent = fs.readFileSync(metaPath, "utf-8");

  if (metaContent.includes(SLUG) || metaContent.includes(ARTICLE_ID)) {
    console.log("⚠️ Article already exists in staticArticlesMeta.ts, skipping meta insertion.");
  } else {
    const newMetaObj = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      excerpt_bn: EXCERPT_BN,
      excerpt_en: EXCERPT_EN,
      cover_image_url: `/og/articles/${SLUG}.png`,
      reading_time_minutes: 8,
      published_at: PUBLISHED_AT,
      author: AUTHOR,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      tags: TAGS,
      views_count: 0,
      featured: false
    };

    const metaMarker = "export const STATIC_ARTICLES_META = [\n";
    let metaInsertIndex = metaContent.indexOf(metaMarker);
    let metaMarkerLength = metaMarker.length;
    if (metaInsertIndex === -1) {
      const typedMarker = "export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n";
      metaInsertIndex = metaContent.indexOf(typedMarker);
      metaMarkerLength = typedMarker.length;
    }
    if (metaInsertIndex === -1) {
      throw new Error("Could not find STATIC_ARTICLES_META start");
    }

    const metaPrefix = metaContent.slice(0, metaInsertIndex + metaMarkerLength);
    const metaRest = metaContent.slice(metaInsertIndex + metaMarkerLength);
    const formattedMeta = JSON.stringify(newMetaObj, null, 2) + ",\n";
    fs.writeFileSync(metaPath, metaPrefix + formattedMeta + metaRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/staticArticlesMeta.ts");
  }

  // 2. Update src/lib/staticArticlesData.ts
  const dataPath = path.resolve("src/lib/staticArticlesData.ts");
  let dataContent = fs.readFileSync(dataPath, "utf-8");

  if (dataContent.includes(SLUG) || dataContent.includes(ARTICLE_ID)) {
    console.log("⚠️ Article already exists in staticArticlesData.ts, skipping data insertion.");
  } else {
    const newDataObj = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      excerpt_bn: EXCERPT_BN,
      excerpt_en: EXCERPT_EN,
      content_bn: CONTENT_BN,
      content_en: null,
      cover_image_url: `/og/articles/${SLUG}.png`,
      reading_time_minutes: 8,
      published_at: PUBLISHED_AT,
      author: AUTHOR,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      tags: TAGS,
      views_count: 0,
      featured: false
    };

    const dataMarker = "export const STATIC_ARTICLES = [\n";
    let dataInsertIndex = dataContent.indexOf(dataMarker);
    let dataMarkerLength = dataMarker.length;
    if (dataInsertIndex === -1) {
      const typedMarker = "export const STATIC_ARTICLES: StaticArticleData[] = [\n";
      dataInsertIndex = dataContent.indexOf(typedMarker);
      dataMarkerLength = typedMarker.length;
    }
    if (dataInsertIndex === -1) {
      throw new Error("Could not find STATIC_ARTICLES start");
    }

    const dataPrefix = dataContent.slice(0, dataInsertIndex + dataMarkerLength);
    const dataRest = dataContent.slice(dataInsertIndex + dataMarkerLength);
    const formattedData = JSON.stringify(newDataObj, null, 2) + ",\n";
    fs.writeFileSync(dataPath, dataPrefix + formattedData + dataRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/staticArticlesData.ts");
  }

  // 3. Update src/lib/allArticlesNav.ts
  const navPath = path.resolve("src/lib/allArticlesNav.ts");
  let navContent = fs.readFileSync(navPath, "utf-8");

  if (navContent.includes(SLUG) || navContent.includes(ARTICLE_ID)) {
    console.log("⚠️ Article already exists in allArticlesNav.ts, skipping nav insertion.");
  } else {
    const newNavItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      published_at: PUBLISHED_AT,
      category_id: QURANIC_CATEGORY.id
    };

    const navInsertIndex = navContent.indexOf("export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n");
    if (navInsertIndex === -1) {
      throw new Error("Could not find ALL_ARTICLES_NAV start");
    }

    const navPrefix = navContent.slice(0, navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);
    const navRest = navContent.slice(navInsertIndex + "export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n".length);
    const formattedNav = JSON.stringify(newNavItem, null, 2) + ",\n";
    fs.writeFileSync(navPath, navPrefix + formattedNav + navRest, "utf-8");
    console.log("✅ Successfully prepended article to src/lib/allArticlesNav.ts");
  }

  // 4. Generate SQL file for Cloudflare D1 insertion
  const d1SqlPath = path.resolve("scripts/insert-article-silent-demonstration-character.sql");
  const escapeSql = (str) => {
    if (str === null || str === undefined) return "NULL";
    return "'" + str.replace(/'/g, "''") + "'";
  };

  const sql = `INSERT OR REPLACE INTO articles (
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
  category_ids,
  views_count,
  reading_time_minutes,
  featured,
  tags
) VALUES (
  ${escapeSql(ARTICLE_ID)},
  ${escapeSql(SLUG)},
  ${escapeSql(TITLE_BN)},
  ${escapeSql(TITLE_EN)},
  ${escapeSql(EXCERPT_BN)},
  ${escapeSql(EXCERPT_EN)},
  ${escapeSql(CONTENT_BN)},
  NULL,
  ${escapeSql(`/og/articles/${SLUG}.png`)},
  1,
  ${escapeSql(PUBLISHED_AT)},
  ${escapeSql(PUBLISHED_AT)},
  ${escapeSql(PUBLISHED_AT)},
  ${escapeSql(AUTHOR.id)},
  ${escapeSql(QURANIC_CATEGORY.id)},
  ${escapeSql(JSON.stringify(CATEGORIES.map(c => c.id)))},
  0,
  8,
  0,
  ${escapeSql(JSON.stringify(TAGS))}
);
`;

  fs.writeFileSync(d1SqlPath, sql, "utf-8");
  console.log("✅ Generated D1 SQL file at:", d1SqlPath);
  console.log("🎉 Local code updates successfully finished!");
}

main().catch(console.error);

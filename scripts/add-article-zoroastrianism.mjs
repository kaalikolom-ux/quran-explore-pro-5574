// scripts/add-article-zoroastrianism.mjs
import fs from "node:fs";
import path from "node:path";

const CATEGORY_ID = "ac88073f-6774-4f58-ae95-c86495bf7e31";
const ARTICLE_ID = "c809dfce-1a79-4d77-a904-628c85b9e5b3";
const SLUG = "zoroastrianism-history-theology-and-ancient-iranian-thought";
const PUBLISHED_AT = "2026-10-07T19:30:00.000Z";

const TITLE_BN = "জরাথুস্ট্রবাদ: ইতিহাস, ধর্মতত্ত্ব ও প্রাচীন ইরানি চিন্তার একটি একাডেমিক পাঠ";
const TITLE_EN = "Zoroastrianism: History, Theology, and an Academic Reading of Ancient Iranian Thought";

const EXCERPT_BN = "জরাথুস্ট্রবাদ কি শুধুই “অগ্নিপূজা”, নাকি এক সুগভীর নৈতিক-দার্শনিক মহাজাগতিক দর্শন? আবেস্তা, গাথা, আহুরা মাজদা, আশা বনাম দ্রুজ, ভালো-মন্দের দ্বৈততা, চিনভাত সেতু এবং ইসলামের সঙ্গে তুলনামূলক ঐতিহাসিক পরিপ্রেক্ষিত নিয়ে আলম এম.-এর বস্তুনিষ্ঠ একাডেমিক গবেষণা নিবন্ধ।";
const EXCERPT_EN = "An objective academic inquiry into Zoroastrianism by Alam M., exploring the Gathas, Avesta, Ahura Mazda, Asha vs Druj, moral agency, cosmic renewal (Frashokereti), and historical parallels with Abrahamic theology.";

const TAGS = [
  "একাডেমিক",
  "গবেষণা",
  "জরাথুস্ট্রবাদ",
  "জরথুস্ত্র",
  "আবেস্তা",
  "গাথা",
  "আহুরা মাজদা",
  "ইতিহাস",
  "ধর্মতত্ত্ব",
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

const NEW_CATEGORY = {
  id: CATEGORY_ID,
  name_bn: "একাডেমিক",
  name_en: "Academic",
  slug: "academic",
  description_bn: "ধর্মতত্ত্ব, ইতিহাস, তুলনামূলক ধর্মতত্ত্ব ও প্রাচীন সভ্যতার দার্শনিক চিন্তার বস্তুনিষ্ঠ একাডেমিক গবেষণা ও বিশ্লেষণ।",
  description_en: "Academic research, theology, comparative religion, and philosophical studies of ancient civilizations by Alam M.",
  sort_order: 6,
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

const CATEGORIES = [NEW_CATEGORY, RESEARCH_CATEGORY];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Hero Lead Card -->
<div class="my-6">
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#b88e58]/15 via-primary/5 to-transparent border-l-4 border-[#b88e58] shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">একাডেমিক</span>
      <span class="px-2.5 py-1 rounded-full bg-[#b88e58]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#b88e58]/35 font-sans">গবেষণা</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• পাঠকাল: ১৪ মিনিট</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      জরাথুস্ট্রবাদ: ইতিহাস, ধর্মতত্ত্ব ও প্রাচীন ইরানি চিন্তার একটি একাডেমিক পাঠ
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      জরাথুস্ট্রবাদ বা <strong>Zoroastrianism</strong> প্রাচীন ইরানীয় বিশ্বের অন্যতম গুরুত্বপূর্ণ ধর্মীয়-দার্শনিক ঐতিহ্য। এর প্রবর্তক হিসেবে সাধারণত <strong>জরাথুস্ট্র (Zarathustra)</strong> বা গ্রিক রূপে <strong>Zoroaster</strong>-এর নাম উল্লেখ করা হয়। তবে এই ধর্মের প্রাথমিক ইতিহাস, জরাথুস্ট্রের প্রকৃত সময়কাল এবং পরবর্তী ধর্মীয় প্রতিষ্ঠানগুলোর সঙ্গে তাঁর মূল শিক্ষার সম্পর্ক নিয়ে গবেষকদের মধ্যে যথেষ্ট মতপার্থক্য রয়েছে।
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-4">
      জরাথুস্ট্রবাদকে শুধু “আগুনের ধর্ম” বা “অগ্নিপূজা” বলা ঐতিহাসিকভাবে চরম অতিসরলীকরণ। আগুন এখানে গুরুত্বপূর্ণ প্রতীক ও উপাসনালয়ের কেন্দ্রীয় উপাদান হলেও জরাথুস্ট্রীয় ধর্মতত্ত্বের কেন্দ্রে রয়েছে সত্য, নৈতিক নির্বাচন, জ্ঞান, শৃঙ্খলা এবং মিথ্যার বিরুদ্ধে আপসহীন অবস্থান।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#b88e58]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 একাডেমিক মূলসূত্র: <em>“আজকের জরাথুস্ট্রবাদ কী বলে?” নয়—বরং “জরাথুস্ট্রের প্রাচীনতম প্রাপ্ত ভাষ্য কী বলে, এবং পরবর্তী শতাব্দীগুলোতে সেই ভাষ্যের ওপর কী কী ঐতিহাসিক ও পৌরাণিক স্তর যুক্ত হয়েছে?” এই পার্থক্যটিই গবেষণার ভিত্তি।</em>
      </p>
    </div>
  </div>
</div>

<!-- Master Comparative Table (জরাথুস্ট্রবাদের ঐতিহাসিক স্তর, মূল ধর্মগ্রন্থ ও দার্শনিক ধারণাসমূহের একাডেমিক সারণী) -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">📊</span>
      <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
        জরাথুস্ট্রবাদের ঐতিহাসিক ও ধর্মতাত্ত্বিক কাঠামোর তুলনামূলক মাস্টার সারণী
      </h3>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      একাডেমিক বিশ্লেষণ
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/40 text-foreground">
          <th class="p-2.5 font-bold">বিষয় / ক্ষেত্র</th>
          <th class="p-2.5 font-bold text-primary">গাথার প্রাথমিক স্তর (Early Gathic)</th>
          <th class="p-2.5 font-bold text-[#b88e58] dark:text-[#ecd599]">পরবর্তী আবেস্তীয় স্তর (Younger Avesta)</th>
          <th class="p-2.5 font-bold text-muted-foreground">সাসানীয় ও আধুনিক পারসি স্তর</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">ঐতিহাসিক সময়কাল</td>
          <td class="p-2.5 font-medium text-foreground">আনুমানিক খ্রিস্টপূর্ব ২য় সহস্রাব্দের শেষভাগ থেকে ১ম সহস্রাব্দের প্রথমার্ধ।</td>
          <td class="p-2.5 text-muted-foreground">আখেমেনীয় ও পার্থিয়ান যুগ (খ্রি.পূ. ৬ষ্ঠ থেকে খ্রি. ৩য় শতক)।</td>
          <td class="p-2.5 text-muted-foreground">সাসানীয় সাম্রাজ্য (২২৪–৬৫১ খ্রি.) ও ভারতে পারসি অভিবাসন (১০ম শতক–বর্তমান)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">প্রধান পাঠ্য উৎস</td>
          <td class="p-2.5 font-medium text-foreground"><strong>গাথা (Gāthās):</strong> ১৭টি অত্যন্ত প্রাচীন ছন্দোবদ্ধ স্তোত্র (আবেস্তীয় ভাষা)।</td>
          <td class="p-2.5 text-muted-foreground">ইয়াসনা, বিশ্পেরদ, ভেন্দিদাদ/বিদেভদাদ, ইয়াশ্ত (Yashts)।</td>
          <td class="p-2.5 text-muted-foreground">পহ্লভী শাস্ত্র (বুন্দাহিশন, দেনকার্দ) ও খোরদেহ আবেস্তা (Khordeh Avesta)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">ঈশ্বরীয় ধারণা</td>
          <td class="p-2.5 font-medium text-foreground"><strong>Ahura Mazdā:</strong> সর্বোচ্চ প্রজ্ঞা, সৃষ্টিজগতের পরম অধিপতি।</td>
          <td class="p-2.5 text-muted-foreground">আহুরা মাজদার পাশাপাশি বহু <strong>Yazata</strong> (উপাস্য সত্তা) পূজনীয়।</td>
          <td class="p-2.5 text-muted-foreground">অহুর মাজদা এবং অহরিমনের মধ্যে চূড়ান্ত মহাজাগতিক যুদ্ধকেন্দ্রিক প্রাতিষ্ঠানিক ধর্ম।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">দ্বৈততার প্রকৃতি</td>
          <td class="p-2.5 font-medium text-foreground"><strong>নৈতিক দ্বৈততা:</strong> Spenta Mainyu (কল্যাণ) বনাম Angra Mainyu (ধ্বংস/মিথ্যা)।</td>
          <td class="p-2.5 text-muted-foreground">মহাজাগতিক দ্বৈততা ও বস্তুগত সৃষ্টির ওপর প্রভাব।</td>
          <td class="p-2.5 text-muted-foreground">Ahriman-কে প্রায় স্বাধীন ঈশ্বরতুল্য অন্ধকার শক্তিরূপে চিত্রায়ণ (জুরভানীয় বিতর্ক)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সত্য বনাম মিথ্যা</td>
          <td class="p-2.5 font-medium text-foreground"><strong>Asha</strong> (সত্য, ন্যায় ও মহাজাগতিক শৃঙ্খলা) বনাম <strong>Druj</strong> (মিথ্যা ও বিশৃঙ্খলা)।</td>
          <td class="p-2.5 text-muted-foreground">ধর্মীয় ও সামাজিক আচারের মাধ্যমে আশার সংরক্ষণ।</td>
          <td class="p-2.5 text-muted-foreground">রাষ্ট্রীয় আইন, পবিত্রতার বিধি ও শুচিতাবাদের কঠোর বিধান।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">আগুনের ভূমিকা</td>
          <td class="p-2.5 font-medium text-foreground"><strong>Ātar:</strong> সত্যের প্রকাশ, উজ্জ্বলতা ও পবিত্রতার মহিমান্বিত প্রতীক।</td>
          <td class="p-2.5 text-muted-foreground">উপাসনালয়ে অনন্ত অগ্নিকুণ্ড ও আচারিক উৎসর্গ।</td>
          <td class="p-2.5 text-muted-foreground">আতাশ বেহরাম (Atash Behram) মন্দিরে নিভে যেতে না দেওয়া অগ্নির পরিচর্যা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">নৈতিক আচরণবিধি</td>
          <td class="p-2.5 font-medium text-foreground"><strong>Humata</strong> (সৎ চিন্তা), <strong>Hukhta</strong> (সৎ বাক্য), <strong>Hvarshta</strong> (সৎ কর্ম)।</td>
          <td class="p-2.5 text-muted-foreground">আচারিক শুদ্ধতা, অপবিত্রতা বর্জন ও আনুষ্ঠানিক প্রায়শ্চিত্ত।</td>
          <td class="p-2.5 text-muted-foreground">সম্প্রদায়গত সংহতি, পরোপকার ও পারিবারিক-সামাজিক ন্যায়পরায়ণতা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">পরকাল ও বিচার</td>
          <td class="p-2.5 font-medium text-foreground">ব্যক্তিগত নৈতিক সিদ্ধান্তের ওপর ভিত্তি করে <strong>Chinvat Bridge</strong> অতিক্রম।</td>
          <td class="p-2.5 text-muted-foreground">স্বর্গ (Vahishta Ahu) ও নরকের বিস্তারিত পৌরাণিক বর্ণনা।</td>
          <td class="p-2.5 text-muted-foreground"><strong>Frashokereti:</strong> মন্দের চূড়ান্ত বিনাশ ও সৃষ্টির সর্বজনীন পুনরুজ্জীবন।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 1 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      জরাথুস্ট্র কে ছিলেন?
    </h2>
  </div>

  <p>
    জরাথুস্ট্রের নাম প্রাচীন ইরানীয় ভাষায় <strong class="font-mono text-primary font-bold">Zaraθuštra</strong>। তাঁর জীবনের নির্দিষ্ট ঐতিহাসিক সময়কাল নিশ্চিতভাবে জানা যায় না।
  </p>

  <p>
    প্রচলিত ঐতিহাসিক গবেষণায় একটি ধারা তাঁকে খ্রিস্টপূর্ব দ্বিতীয় সহস্রাব্দের কোনো এক সময়ে (আনুমানিক ১২০০–১০০০ খ্রি.পূ.) স্থাপন করতে চায়—যে সময় বৈদিক সংস্কৃতির সঙ্গে প্রাচীন ইরানি সংস্কৃতির ঘনিষ্ঠ যোগসূত্র বিদ্যমান ছিল। অন্যদিকে কিছু ঐতিহাসিক গবেষণা ও প্রাচীন গ্রিক-পারসি বিবরণ তাঁকে খ্রিস্টপূর্ব প্রথম সহস্রাব্দের মাঝামাঝি সময়ে (খ্রি.পূ. ৭ম বা ৬ষ্ঠ শতকে), সাইরাস দ্য গ্রেট ও হখামনীশীয় সাম্রাজ্যের কাছাকাছি সময়ে স্থাপন করার চেষ্টা করেছে।
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-2 font-sans my-3">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span>🔍</span>
      <span>ঐতিহাসিক অনিশ্চয়তার প্রধান কারণ:</span>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      জরাথুস্ট্রের সঙ্গে সরাসরি সম্পর্কিত প্রাচীনতম পাঠ <strong>গাথা (Gāthās)</strong> অত্যন্ত প্রাচীন ও জটিল প্রাচীন আবেস্তীয় (Old Avestan) ভাষায় রচিত। গাথায় কোনো সম্রাট বা সুস্পষ্ট ঐতিহাসিক রাজনৈতিক ঘটনার সন-তারিখ নেই; এটি মূলত এক প্রজ্ঞাবান সাধকের কাব্যিক ও রূপকধর্মী আধ্যাত্মিক সংলাপ।
    </p>
  </div>

  <p>
    গাথাগুলো আবেস্তার সবচেয়ে মৌলিক ও পবিত্র অংশ, যা গবেষক মহলে জরাথুস্ট্রের নিজের বাণীর সবচেয়ে নির্ভরযোগ্য ঐতিহাসিক স্তর হিসেবে স্বীকৃত।
  </p>
</div>

<!-- Section 2 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      আবেস্তা কী?
    </h2>
  </div>

  <p>
    জরাথুস্ট্রীয় ধর্মের প্রধান ধর্মগ্রন্থীয় ঐতিহ্যের নাম <strong>আবেস্তা (Avesta)</strong>।
  </p>

  <p>
    আবেস্তা একক কোনো গ্রন্থ নয়। এটি কোনো একজন লেখকের একটিমাত্র খণ্ডে লেখা বই নয়, বরং দীর্ঘ শত শত বছর ধরে বিভিন্ন ঐতিহাসিক পর্বে মৌখিক ও লিখিত ধারায় সংকলিত পাঠ্যের সমষ্টি। এর প্রধান অংশগুলো হলো:
  </p>

  <!-- Avesta Sections Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-4 font-sans text-xs sm:text-sm">
    <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-1.5 shadow-2xs">
      <div class="flex items-center justify-between">
        <span class="font-bold text-primary">১. গাথা (Gāthās)</span>
        <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">প্রাচীনতম স্তর</span>
      </div>
      <p class="text-muted-foreground">১৭টি কাব্যিক স্তোত্র, যা সরাসরি জরাথুস্ট্রের নিজস্ব কণ্ঠস্বর ও শিক্ষাকে ধারণ করে।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5 shadow-2xs">
      <div class="flex items-center justify-between">
        <span class="font-bold text-foreground">২. ইয়াসনা (Yasna)</span>
        <span class="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">৭২ অধ্যায়</span>
      </div>
      <p class="text-muted-foreground">ধর্মীয় আচার ও উপাসনার মূল স্তোত্রাবলি; গাথা এর কেন্দ্রস্থলেই অবস্থান করে।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5 shadow-2xs">
      <div class="flex items-center justify-between">
        <span class="font-bold text-foreground">৩. বিশ্পেরদ (Visperad)</span>
        <span class="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">পূজাক্রম</span>
      </div>
      <p class="text-muted-foreground">ইয়াসনার সম্পূরক পাঠ; প্রধান ধর্মীয় উৎসব ও ঋতু পরিবর্তনের সময় পঠিত হয়।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5 shadow-2xs">
      <div class="flex items-center justify-between">
        <span class="font-bold text-foreground">৪. ভেন্দিদাদ (Vendidad)</span>
        <span class="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">আইন ও বিধি</span>
      </div>
      <p class="text-muted-foreground">পবিত্রতা রক্ষা, অশুভ শক্তি দমন ও ধর্মীয় শুচিতাবাদের বিস্তারিত আইনসংগ্রহ।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5 shadow-2xs">
      <div class="flex items-center justify-between">
        <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">৫. ইয়াশ্ত (Yashts)</span>
        <span class="text-xs px-2 py-0.5 rounded bg-[#b88e58]/15 text-[#b88e58] dark:text-[#ecd599]">২১টি স্তোত্র</span>
      </div>
      <p class="text-muted-foreground">নির্দিষ্ট দেবীয় শক্তি ও মহাজাগতিক সত্তার (মিথ্র, আনাহিতা ইত্যাদি) প্রশংসাগীতি।</p>
    </div>

    <div class="p-4 rounded-xl border border-border bg-card space-y-1.5 shadow-2xs">
      <div class="flex items-center justify-between">
        <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">৬. খোরদেহ আবেস্তা</span>
        <span class="text-xs px-2 py-0.5 rounded bg-[#b88e58]/15 text-[#b88e58] dark:text-[#ecd599]">দৈনিক প্রার্থনা</span>
      </div>
      <p class="text-muted-foreground">সাধারণ অনুসারীদের জন্য দৈনিক প্রার্থনা, কুস্তি আচার ও ৫টি গাহের সংকলন।</p>
    </div>
  </div>

  <p>
    এখানে একটি তাৎপর্যপূর্ণ ঐতিহাসিক সত্য স্মরণ রাখা প্রয়োজন: <strong>আজ আমরা যে আবেস্তা দেখতে পাই, তা জরাথুস্ট্রের সময়ের সম্পূর্ণ মূল ধর্মগ্রন্থ নয়।</strong> আলেক্সান্ডারের আক্রমণ, পরবর্তীতে ইসলামি যুগে সাসানীয় সাম্রাজ্যের পতন এবং দীর্ঘ শতাব্দীর মৌখিক ও লিখিত রূপান্তরের মধ্য দিয়ে এর এক উল্লেখযোগ্য অংশ হারিয়ে গিয়ে বর্তমান অবশিষ্ট রূপটি সংরক্ষিত হয়েছে।
  </p>
</div>

<!-- Section 3 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      আহুরা মাজদা: সর্বোচ্চ জ্ঞান ও প্রভুত্ব
    </h2>
  </div>

  <p>
    জরাথুস্ট্রীয় ধর্মতত্ত্বের কেন্দ্রীয় ও সর্বোচ্চ নাম হলো: <strong class="font-mono text-primary font-bold text-base">Ahura Mazdā</strong>।
  </p>

  <p>
    ভাষাতাত্ত্বিকভাবে আবেস্তীয় ভাষায় <em>Ahura</em> অর্থ ‘প্রভু’, ‘কর্তা’ বা ‘অধিপতি’, এবং <em>Mazdā</em> অর্থ ‘জ্ঞান’, ‘প্রজ্ঞা’ বা ‘মহাজ্ঞানী’। অর্থাৎ আহুরা মাজদা শব্দের আক্ষরিক অর্থ হলো <strong>“প্রজ্ঞার প্রভু”</strong> (Lord of Wisdom)।
  </p>

  <p>
    গাথায় আহুরা মাজদাকে কোনো বস্তুগত রূপ নয়, বরং সর্বজ্ঞ প্রজ্ঞা, সত্য এবং সার্বিক মহাজাগতিক শৃঙ্খলার পরম উৎস হিসেবে চিত্রিত করা হয়েছে। জরাথুস্ট্রীয় চিন্তার সবচেয়ে গুরুত্বপূর্ণ মৌলিক দুটি বিপরীত ধারণা হলো:
  </p>

  <!-- Asha vs Druj Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 font-sans">
    <div class="p-5 rounded-xl border border-primary/40 bg-primary/5 space-y-2">
      <div class="flex items-center justify-between">
        <span class="font-bold text-base sm:text-lg text-primary">Asha (আশা / আর্ত)</span>
        <span class="text-xs font-mono px-2 py-0.5 rounded bg-primary/20 text-primary font-bold">মহাজাগতিক শৃঙ্খলা</span>
      </div>
      <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        সাধারণত “সত্য” (Truth) বা “ধার্মিকতা” (Righteousness) বলে অনুবাদ করা হলেও এর পরিধি আরও ব্যাপক। এতে অস্তিত্বের ভারসাম্য, প্রকৃতির সঠিক বিধান, নৈতিক ন্যায়বিচার এবং সত্যের সুবিন্যস্ত কাঠামো অন্তর্ভুক্ত।
      </p>
    </div>

    <div class="p-5 rounded-xl border border-destructive/40 bg-destructive/5 space-y-2">
      <div class="flex items-center justify-between">
        <span class="font-bold text-base sm:text-lg text-destructive">Druj (দ্রুজ)</span>
        <span class="text-xs font-mono px-2 py-0.5 rounded bg-destructive/20 text-destructive font-bold">মিথ্যা ও বিশৃঙ্খলা</span>
      </div>
      <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        আশার সম্পূর্ণ বিপরীত ধারণা। এর অর্থ মিথ্যা, প্রতারণা, বিভ্রান্তি, সৃষ্টির স্বাভাবিক নিয়ম বিকৃত করা এবং সামাজিক ও নৈতিক নৈরাজ্য সৃষ্টি করা।
      </p>
    </div>
  </div>

  <p>
    অর্থাৎ জরাথুস্ট্রীয় চিন্তায় মূল লড়াইটি কোনো অন্ধ পৌরাণিক যুদ্ধ নয়; এটি হলো <strong>সত্য বনাম মিথ্যা</strong>, <strong>সঠিক নৈতিক শৃঙ্খলা বনাম বিকৃতি ও বিশৃঙ্খলার সংঘাত</strong>।
  </p>
</div>

<!-- Section 4 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ভালো ও মন্দের দ্বৈততা (Dualism)
    </h2>
  </div>

  <p>
    ধর্মতত্ত্বে জরাথুস্ট্রবাদকে প্রায়শই <strong>দ্বৈতবাদী (Dualistic)</strong> ধর্ম হিসেবে আখ্যায়িত করা হয়। তবে এই দ্বৈততার স্বরূপ অত্যন্ত সূক্ষ্ম। এখানে দুটি প্রধান মানসিক/আত্মিক শক্তি কার্যকর:
  </p>

  <ul class="list-none space-y-2.5 my-3 pl-2 font-sans text-xs sm:text-sm">
    <li class="flex items-start gap-2.5">
      <span class="text-primary font-bold">১.</span>
      <div><strong class="text-primary font-bold">Spenta Mainyu (স্পেন্তা মাইনিউ):</strong> প্রবৃদ্ধিমান, কল্যাণমুখী, সৃষ্টিশীল এবং পবিত্র শক্তি বা চেতনা।</div>
    </li>
    <li class="flex items-start gap-2.5">
      <span class="text-destructive font-bold">২.</span>
      <div><strong class="text-destructive font-bold">Angra Mainyu (আংরা মাইনিউ):</strong> ধ্বংসাত্মক, ক্ষতিকারক, বিরোধী এবং অন্ধকারের শক্তি। পরবর্তীকালে পহ্লভী ভাষায় একেই <strong class="text-destructive">Ahriman (অহরিমন্)</strong> বলা হয়।</div>
    </li>
  </ul>

  <!-- Academic Caveat Box -->
  <div class="p-4 rounded-xl border border-[#b88e58]/35 bg-[#b88e58]/10 space-y-2 font-sans my-3">
    <div class="flex items-center gap-2 text-foreground font-bold text-sm">
      <span>⚠️</span>
      <span>একাডেমিক সতর্কতা: গাথা বনাম পরবর্তী শাস্ত্র</span>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      গাথার আদি স্তরে দ্বৈততা মূলত মানুষের মন ও পছন্দের নৈতিক দ্বৈততা ছিল—যেখানে আহুরা মাজদা হলেন উভয়ের ঊর্ধ্বে পরম সৃষ্টিকর্তা। কিন্তু পরবর্তী সাসানীয় ও পহ্লভী ধর্মতত্ত্বে অহরিমন্-কে প্রায় আহুরা মাজদার সমকক্ষ এক মহাজাগতিক প্রতিপক্ষ বানিয়ে এক কট্টর মহাজাগতিক দ্বৈতবাদের রূপ দেওয়া হয়। গাথার দর্শন এবং পরবর্তী ধর্মতত্ত্বকে হুবহু এক ভাবা পদ্ধতিগত ভুল।
    </p>
  </div>
</div>

<!-- Section 5 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৫</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      আগুন কেন এত গুরুত্বপূর্ণ?
    </h2>
  </div>

  <p>
    বাংলায় এবং প্রাচ্যের সাধারণ আলোচনায় জরাথুস্ট্রবাদকে অনেক সময় ঢালাওভাবে “অগ্নিপূজা” বলা হয়। কিন্তু এটি একটি গুরুতর সমস্যাযুক্ত ঐতিহাসিক অতিসরলীকরণ।
  </p>

  <p>
    জরাথুস্ট্রীয় ধর্মে আগুনকে বলা হয় <strong class="font-mono text-primary font-bold">Ātar</strong> (আতর)। আগুন সেখানে চরমভাবে মহিমান্বিত, কিন্তু তার কারণ আগুন নিজেই ঈশ্বর নয়। বরং:
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-3 font-sans my-3">
    <div class="p-2.5 rounded-lg bg-primary/10 border border-primary/20 text-center font-bold text-primary text-xs sm:text-sm">
      Fire worship (অগ্নিপূজা) ≠ Fire veneration (অগ্নির পবিত্রতা ও প্রতীকী সম্মান)
    </div>
    <ul class="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
      <li>• আগুন হলো <strong>দৃশ্যমান আলোর প্রতীক</strong>—যা সত্য (Asha), পবিত্রতা ও অন্ধকারের ওপর আলোর বিজয়ের স্মারক।</li>
      <li>• এটি মানুষের প্রার্থনার সময় একাগ্রতা ও চেতনার শুদ্ধতার জন্য একটি কেন্দ্রীয় জীবন্ত মাধ্যম হিসেবে কাজ করে।</li>
      <li>• উপাসনালয়ে আগুন সংরক্ষণ করা হয় যাতে অপবিত্র কোনো বস্তু তার পবিত্রতাকে স্পর্শ না করে।</li>
    </ul>
  </div>

  <p class="text-xs sm:text-sm text-foreground font-semibold">
    অর্থাৎ জরাথুস্ট্রীয়রা আগুনকে স্রষ্টা মনে করে পূজা করে না; বরং স্রষ্টার পবিত্র সৃষ্টির শ্রেষ্ঠ নিদর্শন ও আলোকময় সত্যের প্রতীক হিসেবে শ্রদ্ধা নিবেদন করে।
  </p>
</div>

<!-- Section 6 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৬</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      “Good Thoughts, Good Words, Good Deeds”
    </h2>
  </div>

  <p>
    জরাথুস্ট্রীয় নৈতিক দর্শনের সবচেয়ে জনপ্রিয় ও চিরন্তন মূলমন্ত্রটি তিনটি প্রাচীন আবেস্তীয় শব্দ দ্বারা গঠিত:
  </p>

  <!-- 3 Pillars Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-sans text-center">
    <div class="p-4 rounded-xl border border-border bg-card space-y-1 shadow-2xs">
      <span class="font-bold text-base text-primary">Humata (হুমাতা)</span>
      <p class="text-xs text-muted-foreground font-semibold">সৎ চিন্তা</p>
      <p class="text-2xs text-muted-foreground mt-1">Good Thoughts</p>
    </div>
    <div class="p-4 rounded-xl border border-border bg-card space-y-1 shadow-2xs">
      <span class="font-bold text-base text-[#b88e58] dark:text-[#ecd599]">Hukhta (হুখা)</span>
      <p class="text-xs text-muted-foreground font-semibold">সৎ বাক্য</p>
      <p class="text-2xs text-muted-foreground mt-1">Good Words</p>
    </div>
    <div class="p-4 rounded-xl border border-border bg-card space-y-1 shadow-2xs">
      <span class="font-bold text-base text-primary">Hvarshta (হ্ভারশতা)</span>
      <p class="text-xs text-muted-foreground font-semibold">সৎ কর্ম</p>
      <p class="text-2xs text-muted-foreground mt-1">Good Deeds</p>
    </div>
  </div>

  <p>
    এই নৈতিক ত্রয়ী প্রকাশ করে যে, ধর্ম কেবল কোনো বিশ্বাস বা ধর্মীয় আচার পালনের নাম নয়। মানুষের অন্তরের চিন্তা, উচ্চারিত বাক্য এবং বাস্তব কর্ম—এই তিন স্তরের সমন্বয়েই একজন মানুষ সত্য (Asha)-এর অনুসারী হয়।
  </p>
</div>

<!-- Section 7 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৭</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      মানুষের স্বাধীন নির্বাচন ও নৈতিক দায়বদ্ধতা
    </h2>
  </div>

  <p>
    জরাথুস্ট্রীয় ধর্মতত্ত্বের একটি অনন্য বৈশিষ্ট্য হলো মানুষের <strong>নৈতিক স্বাধীন ইচ্ছা (Free Will)</strong>। মানুষকে কোনো ভাগ্যনির্ধারিত পুতুল হিসেবে দেখা হয়নি, বরং তাকে এমন এক সত্তা হিসেবে বিবেচনা করা হয়েছে যার সামনে সত্য ও মিথ্যার মধ্য থেকে একটিকে বেছে নেওয়ার স্বাধীনতা দেওয়া হয়েছে।
  </p>

  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 text-center font-sans font-bold text-sm text-primary my-3">
    নৈতিকতা = স্বাধীন নির্বাচন (Choice) + ব্যক্তিগত দায়বদ্ধতা (Responsibility)
  </div>

  <p>
    গাথায় জরাথুস্ট্র মানুষকে আহ্বান জানিয়েছেন নিজের প্রজ্ঞা দিয়ে সত্য ও মিথ্যার মধ্যকার পথ বিবেচনা করে সচেতনভাবে সত্যের পক্ষ নিতে। এর মাধ্যমেই মহাজাগতিক শৃঙ্খলায় মানুষ আহুরা মাজদার সক্রিয় সহযোগীতে পরিণত হয়।
  </p>
</div>

<!-- Section 8 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৮</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      পরকাল ও চিনভাত সেতু (Chinvat Bridge)
    </h2>
  </div>

  <p>
    জরাথুস্ট্রীয় ধর্মে মৃত্যুর পর মানুষের আত্মা বা অস্তিত্বের জবাবদিহিতা ও চূড়ান্ত বিচারের স্পষ্ট ধারণা রয়েছে। এই বিচারের কেন্দ্রবিন্দু হলো <strong class="font-mono text-primary font-bold">Chinvat Bridge</strong> (চিনভাত সেতু বা পৃথকীকরণ সেতু)।
  </p>

  <p>
    বর্ণনা অনুযায়ী, মৃত্যুর পর আত্মা এই সেতুর সম্মুখীন হয়:
  </p>

  <ul class="list-none space-y-2 pl-2 font-sans text-xs sm:text-sm">
    <li>• <strong>সৎ ব্যক্তির ক্ষেত্রে:</strong> সেতুটি প্রশস্ত ও মসৃণ রাজপথে পরিণত হয়, এবং আত্মা আনন্দের সঙ্গে আলোর আবাসে (Vahishta Ahu / সর্বোত্তম অস্তিত্ব) প্রবেশ করে।</li>
    <li>• <strong>অসৎ ও মিথ্যাকারীর ক্ষেত্রে:</strong> সেতুটি ক্ষুরের মতো তীক্ষ্ণ ও সংকীর্ণ হয়ে যায়, এবং সে মিথ্যার আঁধারে পতিত হয়।</li>
  </ul>

  <p>
    পার্থিব জীবনের প্রতিটি চিন্তা, বাক্য ও কাজের কর্মফলই সেতুর প্রকৃতি নির্ধারণ করে।
  </p>
</div>

<!-- Section 9 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৯</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      পুনরুত্থান ও মহাজাগতিক পুনর্গঠন: Frashokereti
    </h2>
  </div>

  <p>
    পরবর্তী জরাথুস্ট্রীয় ধর্মতত্ত্বে বিশ্বব্রহ্মাণ্ডের চূড়ান্ত পরিণতি সম্পর্কে একটি সুসংহত ধারণা পাওয়া যায়, যার নাম <strong class="font-mono text-primary font-bold">Frashokereti</strong> (ফ্রাশোকেরেতি)—অর্থাৎ বিশ্বজগতের পরম পুনর্নবায়ন বা পূর্ণাঙ্গ রূপান্তর।
  </p>

  <p>
    এই মহাজাগতিক পুনর্গঠনে:
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-2 font-sans my-3 text-xs sm:text-sm">
    <p>• মন্দ ও ধ্বংসাত্মক শক্তি (অহরিমন্)-এর চূড়ান্ত ও চিরন্তন পরাজয় ঘটবে।</p>
    <p>• সকল মৃত ব্যক্তির পুনরুত্থান ঘটবে এবং এক সার্বিক শুদ্ধিকরণ প্রক্রিয়ার মধ্য দিয়ে সৃষ্টিজগৎ নিখুঁত অনন্ত অবস্থায় ফিরে যাবে।</p>
    <p>• রোগ, জরা, মৃত্যু ও মিথ্যার অস্তিত্ব চিরতরে বিলুপ্ত হবে।</p>
  </div>

  <p>
    এ কারণে জরাথুস্ট্রবাদ কেবল ব্যক্তিগত পরকালের ধর্ম নয়; এটি একটি সুসংগঠিত <strong>Cosmic Moral History</strong> বা মহাজাগতিক নৈতিক ইতিহাসের ধারক।
  </p>
</div>

<!-- Section 10 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১০</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      জরাথুস্ট্রবাদ ও প্রাচীন ইন্দো-ইরানি ভাষাতাত্ত্বিক রূপান্তর
    </h2>
  </div>

  <p>
    জরাথুস্ট্রের আবির্ভাবের পূর্বে ইন্দো-ইরানি জনগোষ্ঠী এক অভিন্ন সাংস্কৃতিক ও পৌরাণিক ঐতিহ্যে বাস করত। সেখানে বিভিন্ন দেবতার নাম ও উপাসনা প্রচলিত ছিল (যেমন মিত্র, অপাম নপাত ইত্যাদি)। কিন্তু ধর্মীয় সংস্কারের ফলে একটি বিস্ময়কর ভাষাতাত্ত্বিক ও অর্থগত পরিবর্তন (Semantic Shift) ঘটে:
  </p>

  <!-- Semantic Shift Table -->
  <div class="overflow-x-auto my-3">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/40 text-foreground">
          <th class="p-2.5 font-bold">প্রাচীন মূল</th>
          <th class="p-2.5 font-bold text-primary">ভারতীয় বৈদিক সংস্কৃতিতে অর্থ</th>
          <th class="p-2.5 font-bold text-[#b88e58] dark:text-[#ecd599]">ইরানি জরাথুস্ট্রীয় সংস্কৃতিতে অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr>
          <td class="p-2.5 font-bold">Asura / Ahura</td>
          <td class="p-2.5 text-muted-foreground">পরবর্তীকালে দানব বা অপদেবতা (অসুর)।</td>
          <td class="p-2.5 font-medium text-primary">সর্বোচ্চ প্রভু ও প্রজ্ঞার উৎস (Ahura Mazdā)।</td>
        </tr>
        <tr>
          <td class="p-2.5 font-bold">Deva / Daeva</td>
          <td class="p-2.5 font-medium text-primary">পূজনীয় দেবীয় সত্তা বা ঈশ্বর (দেব)।</td>
          <td class="p-2.5 text-muted-foreground">মিথ্যা ও বিভ্রান্তিকর অপদেবতা / শয়তানি শক্তি (দাইভা)।</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    তুলনামূলক ভাষাতত্ত্বের এই বৈপরীত্য প্রমাণ করে যে, জরাথুস্ট্রের সংস্কার প্রাচীন বহুদেববাদী কাঠামোর বিরুদ্ধে এক প্রচণ্ড বুদ্ধিবৃত্তিক ও ধর্মীয় বিপ্লব ছিল।
  </p>
</div>

<!-- Section 11 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      জরাথুস্ট্রবাদ কি একেশ্বরবাদী?
    </h2>
  </div>

  <p>
    একাডেমিক জগতে এই প্রশ্নটি অত্যন্ত বিতর্কিত। এর কোনো একরৈখিক ‘হ্যাঁ’ বা ‘না’ উত্তর দেওয়া যায় না।
  </p>

  <p>
    গবেষকরা বিভিন্ন যুগে বিভিন্ন সংজ্ঞা প্রয়োগ করেছেন:
  </p>

  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3 font-sans text-xs text-center">
    <div class="p-3 rounded-lg border border-border bg-card font-medium">Monotheism (একেশ্বরবাদ)</div>
    <div class="p-3 rounded-lg border border-border bg-card font-medium">Dualism (দ্বৈতবাদ)</div>
    <div class="p-3 rounded-lg border border-border bg-card font-medium">Henotheism (প্রধানৈশ্বরবাদ)</div>
    <div class="p-3 rounded-lg border border-border bg-card font-medium">Ethical Monism</div>
  </div>

  <p>
    সবচেয়ে বিজ্ঞানসম্মত একাডেমিক সমাধান হলো: <strong>জরাথুস্ট্রবাদের ঐতিহাসিক স্তরগুলো আলাদা করে দেখা।</strong> গাথায় এটি মূলত এক অনন্য নৈতিক একেশ্বরবাদ; কিন্তু পরবর্তী আবেস্তা ও সাসানীয় রাজকীয় যুগে বহু দেবীয় সত্তা (Yazatas) ও কঠোর দ্বৈতবাদের সংমিশ্রণে একটি জটিল প্রাতিষ্ঠানিক রূপ লাভ করে।
  </p>
</div>

<!-- Section 12 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      জরাথুস্ট্রবাদ ও ইসলামের সম্পর্ক
    </h2>
  </div>

  <p>
    ইসলাম-পূর্ব ইরান এবং মুসলিম ইতিহাসের সংস্পর্শের কারণে জরাথুস্ট্রবাদ ও আব্রাহামীয় ধর্মের পারস্পরিক সাদৃশ্য নিয়ে বহু একাডেমিক গবেষণা হয়েছে।
  </p>

  <p>উভয় দর্শনেই আমরা দেখতে পাই:</p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-1 font-sans text-xs sm:text-sm">
    <p>• মানুষের নৈতিক জবাবদিহিতা ও কর্মের স্বাধীনতা।</p>
    <p>• মৃত্যুর পর বিচার ও পারলৌকিক সেতু অতিক্রম।</p>
    <p>• সত্য বনাম মিথ্যার পরম বিভাজন।</p>
    <p>• সৃষ্টির পুনরুত্থান ও মহাজাগতিক শুভ পরিণতি।</p>
  </div>

  <p>
    তবে একাডেমিক গবেষণায় একটি অত্যন্ত গুরুত্বপূর্ণ পদ্ধতিগত মূলনীতি মনে রাখা জরুরি: <strong>সাদৃশ্য থাকলেই একটি ধর্ম অন্যটি থেকে সরাসরি “ধার করেছে” এমন দাবি করা অন্যায্য।</strong> একই মানবীয় চেতনা ও নৈতিক প্রশ্ন থেকে বহু ধারণা স্বতন্ত্রভাবে বিভিন্ন সভ্যতায় বিকশিত হতে পারে।
  </p>
</div>

<!-- Section 13 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      জরাথুস্ট্রবাদ ও “সালাত” প্রসঙ্গ
    </h2>
  </div>

  <p>
    প্রাচীন ইরানি ধর্মীয় প্রার্থনার সঙ্গে ইসলামী সালাতের তুলনা করতে গেলে বিশেষ সতর্কতা প্রয়োজন। জরাথুস্ট্রীয় ঐতিহ্যে দৈনিক ৫টি নির্দিষ্ট সময়পর্বে (Gāh) প্রার্থনা, শুদ্ধিকরণ (Ablution), দিকমুখিতা এবং দাঁড়ানো-নত হওয়ার আচার ছিল।
  </p>

  <!-- 3 Stages Methodology -->
  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 flex items-center justify-center gap-2 sm:gap-4 font-sans text-xs sm:text-sm font-bold text-primary my-3">
    <span>১. কাঠামোগত সাদৃশ্য</span>
    <span>➔</span>
    <span>২. সাংস্কৃতিক যোগাযোগ</span>
    <span>➔</span>
    <span>৩. সরাসরি ঐতিহাসিক উৎস</span>
  </div>

  <p>
    প্রথমটি প্রমাণ করা সহজ। দ্বিতীয়টির জন্য পারিপার্শ্বিক ঐতিহাসিক তথ্য দরকার। কিন্তু তৃতীয়টির জন্য অকাট্য প্রত্যক্ষ ঐতিহাসিক দলিলের প্রয়োজন, যা ব্যতীত কোনো চূড়ান্ত সমীকরণ টানা বিজ্ঞানসম্মত নয়।
  </p>
</div>

<!-- Section 14 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      জরাথুস্ট্রবাদের ঐতিহাসিক প্রভাব ও বিবর্তন
    </h2>
  </div>

  <p>
    জরাথুস্ট্রবাদ শতাব্দীর পর শতাব্দী প্রাচীন পারস্যের মহীয়ান সাম্রাজ্যসমূহের রাজধর্ম বা চালিকাশক্তি ছিল:
  </p>

  <ul class="list-none space-y-1 pl-2 font-sans text-xs sm:text-sm">
    <li>• <strong>আখেমেনীয় সাম্রাজ্য (Achaemenid Empire):</strong> মহান সাইরাস ও দারিয়ুসের শিলালিপিতে আহুরা মাজদার সার্বক্ষণিক বন্দনা।</li>
    <li>• <strong>পার্থিয়ান সাম্রাজ্য (Parthian Empire):</strong> হেলেনীয় ও ইরানি সংস্কৃতির সমন্বয়।</li>
    <li>• <strong>সাসানীয় সাম্রাজ্য (Sasanian Empire):</strong> রাষ্ট্রীয় প্রশাসনের সঙ্গে ধর্মের পূর্ণ একত্রীকরণ ও গোঁড়া প্রাতিষ্ঠানিক রূপ।</li>
  </ul>

  <p>
    ৭ম শতকে ইসলামি বিজয়ের পর ইরানে জরাথুস্ট্রীয়দের সংখ্যা ক্রমান্বয়ে হ্রাস পায়। পরবর্তীতে তাদের একটি অংশ ভারতে আশ্রয় নেয় এবং আজকের সমৃদ্ধ <strong>পারসি (Parsi)</strong> সম্প্রদায়ে পরিণত হয়। বর্তমানে ভারত (মুম্বাই), ইরান (ইয়াজদ/কেরমান), উত্তর আমেরিকা ও ইউরোপে প্রবাসী জরাথুস্ট্রীয়রা তাদের ঐতিহাসিক ঐতিহ্য রক্ষা করে চলেছেন।
  </p>
</div>

<!-- Section 15 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৫</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      একাডেমিকভাবে সবচেয়ে গুরুত্বপূর্ণ সতর্কতা
    </h2>
  </div>

  <p>
    জরাথুস্ট্রবাদ নিয়ে যে কোনো বিজ্ঞানসম্মত আলোচনায় তিনটি সত্তাকে কখনোই একাকার করা উচিত নয়:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-sans text-xs sm:text-sm">
    <div class="p-3.5 rounded-xl border border-border bg-card space-y-1">
      <span class="font-bold text-primary">১. জরাথুস্ট্রের মূল বাণী</span>
      <p class="text-muted-foreground">গাথায় প্রতিফলিত আদি দার্শনিক ও নৈতিক শিক্ষা।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card space-y-1">
      <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">২. আবেস্তার পরবর্তী স্তর</span>
      <p class="text-muted-foreground">সাসানীয় যুগের আইন, আচার, মিথ ও প্রাতিষ্ঠানিক কাঠামো।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card space-y-1">
      <span class="font-bold text-foreground">৩. আধুনিক পারসি সম্প্রদায়</span>
      <p class="text-muted-foreground">সমসাময়িক যুগের সাংস্কৃতিক রীতি ও সামাজিক ধর্মাচরণ।</p>
    </div>
  </div>

  <p>
    একইভাবে “জরাথুস্ট্রবাদ কেবলই অগ্নিপূজা”, “জরাথুস্ট্রবাদ সম্পূর্ণ একেশ্বরবাদ” কিংবা “জরাথুস্ট্রবাদই পরবর্তী সকল ধর্মের একমাত্র উৎস”—এই তিনটি প্রান্তিক দাবিই চরম বিভ্রান্তিকর।
  </p>
</div>

<!-- Conclusion -->
<div class="space-y-4 pt-4 border-t border-border">
  <div class="flex items-center gap-2">
    <span class="text-lg">📜</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      উপসংহার
    </h2>
  </div>

  <p>
    জরাথুস্ট্রবাদকে বুঝতে হলে “অগ্নিপূজা” বা “প্রাচীন পারস্যের বিলুপ্ত ধর্ম” এই দুটি স্থূল পরিচয়ের সংকীর্ণতায় আটকে থাকা যাবে না। এর প্রাচীনতম স্তরে আমরা এমন এক সুগভীর নৈতিক-দার্শনিক চিন্তার মুখোমুখি হই যেখানে <strong>সত্য বনাম মিথ্যা, সঠিক ব্যবস্থা বনাম বিকৃতি, জ্ঞান বনাম অজ্ঞতা এবং সচেতন নৈতিক নির্বাচন বনাম অনৈতিক প্রবৃত্তি</strong> কেন্দ্রীয় ভূমিকা পালন করে।
  </p>

  <p>
    আর এর পরবর্তী সুদীর্ঘ ইতিহাসে সেই প্রাথমিক ভাবনার ওপর যুক্ত হয়েছে ধর্মীয় আচার, পবিত্রতার কঠোর অনুশাসন, দেবীয় শক্তি, মহাজাগতিক দ্বৈততা, পরকাল এবং বিশ্বজগতের পূর্ণাঙ্গ পুনরুজ্জীবনের ধর্মতাত্ত্বিক রূপরেখা।
  </p>

  <!-- Final Concluding Takeaway Box -->
  <div class="p-6 rounded-2xl bg-gradient-to-br from-[#b88e58]/15 via-card to-background border-2 border-[#b88e58]/40 shadow-xs space-y-3 font-sans my-6">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span>✨</span>
      <span>একাডেমিক অনুসন্ধানের দিশারি প্রশ্ন</span>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      তাই জরাথুস্ট্রবাদ নিয়ে প্রকৃত একাডেমিক অনুসন্ধানের সূচনা হওয়া উচিত একটি গভীর প্রশ্নের মাধ্যমে:
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-border text-center">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        <em>“আজকের জরাথুস্ট্রবাদ কী বলে?”</em> — নয়, বরং <br/>
        <strong class="text-primary text-sm sm:text-base">“জরাথুস্ট্রের প্রাচীনতম প্রাপ্ত ভাষ্য কী বলে, এবং পরবর্তী শতাব্দীগুলোতে সেই ভাষ্যের ওপর কী কী যুক্ত হয়েছে?”</strong>
      </p>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-2">
      এই দৃষ্টিভঙ্গিই জরাথুস্ট্রবাদকে অন্ধ পৌরাণিক পরিচয়ের ঊর্ধ্বে তুলে এনে ইতিহাস, দর্শন ও ভাষাতাত্ত্বিক গবেষণার এক অনন্য বস্তুনিষ্ঠ পাঠ হিসেবে প্রতিষ্ঠিত করে।
    </p>
  </div>
</div>

</div>`;

console.log("Starting code updates for Zoroastrianism article...");

// 1. Update src/lib/staticCategories.ts
const catPath = path.resolve("src/lib/staticCategories.ts");
let catContent = fs.readFileSync(catPath, "utf-8");

if (!catContent.includes(`"id": "${CATEGORY_ID}"`) && !catContent.includes(`"slug": "academic"`)) {
  const targetEnd = "export const STATIC_CATEGORIES: StaticCategory[] = [";
  const catIdx = catContent.indexOf(targetEnd);
  if (catIdx !== -1) {
    const insertPos = catIdx + targetEnd.length;
    const catJson = "\n  " + JSON.stringify(NEW_CATEGORY, null, 4).replace(/\n/g, "\n  ") + ",";
    catContent = catContent.slice(0, insertPos) + catJson + catContent.slice(insertPos);
    fs.writeFileSync(catPath, catContent, "utf-8");
    console.log("✅ Added 'academic' category to src/lib/staticCategories.ts");
  }
}

// 2. Update src/lib/staticArticlesData.ts categories
const dataPath = path.resolve("src/lib/staticArticlesData.ts");
let dataContent = fs.readFileSync(dataPath, "utf-8");

if (!dataContent.includes(`"id": "${CATEGORY_ID}"`) && !dataContent.includes(`"slug": "academic"`)) {
  const targetEnd = "export const STATIC_CATEGORIES: StaticCategory[] = [";
  const catIdx = dataContent.indexOf(targetEnd);
  if (catIdx !== -1) {
    const insertPos = catIdx + targetEnd.length;
    const catJson = "\n  " + JSON.stringify(NEW_CATEGORY, null, 4).replace(/\n/g, "\n  ") + ",";
    dataContent = dataContent.slice(0, insertPos) + catJson + dataContent.slice(insertPos);
    fs.writeFileSync(dataPath, dataContent, "utf-8");
    console.log("✅ Added 'academic' category to src/lib/staticArticlesData.ts STATIC_CATEGORIES");
  }
}

// 3. Update src/lib/staticArticlesMeta.ts
const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
let metaContent = fs.readFileSync(metaPath, "utf-8");

const newMetaObj = {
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
  author_id: AUTHOR.id,
  category_id: NEW_CATEGORY.id,
  category_ids: CATEGORIES.map(c => c.id),
  author: AUTHOR,
  category: NEW_CATEGORY,
  categories: CATEGORIES
};

const metaInsertIndex = metaContent.indexOf("export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n");
if (metaInsertIndex === -1) {
  throw new Error("Could not find STATIC_ARTICLES_META start");
}

const metaPrefix = metaContent.slice(0, metaInsertIndex + "export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n".length);
const metaRest = metaContent.slice(metaInsertIndex + "export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n".length);
const formattedMeta = JSON.stringify(newMetaObj, null, 2) + ",\n";
fs.writeFileSync(metaPath, metaPrefix + formattedMeta + metaRest, "utf-8");
console.log("✅ Successfully prepended article to src/lib/staticArticlesMeta.ts");

// 4. Prepend article to src/lib/staticArticlesData.ts STATIC_ARTICLES
// Re-read dataContent in case it changed
dataContent = fs.readFileSync(dataPath, "utf-8");

const newDataObj = {
  ...newMetaObj,
  content_bn: CONTENT_BN,
  content_en: null
};

const dataInsertIndex = dataContent.indexOf("export const STATIC_ARTICLES: StaticArticleData[] = [\n");
if (dataInsertIndex === -1) {
  throw new Error("Could not find STATIC_ARTICLES start");
}

const dataPrefix = dataContent.slice(0, dataInsertIndex + "export const STATIC_ARTICLES: StaticArticleData[] = [\n".length);
const dataRest = dataContent.slice(dataInsertIndex + "export const STATIC_ARTICLES: StaticArticleData[] = [\n".length);
const formattedData = JSON.stringify(newDataObj, null, 2) + ",\n";
fs.writeFileSync(dataPath, dataPrefix + formattedData + dataRest, "utf-8");
console.log("✅ Successfully prepended article to src/lib/staticArticlesData.ts");

// 5. Update src/lib/allArticlesNav.ts
const navPath = path.resolve("src/lib/allArticlesNav.ts");
let navContent = fs.readFileSync(navPath, "utf-8");

const newNavItem = {
  id: ARTICLE_ID,
  slug: SLUG,
  title_bn: TITLE_BN,
  title_en: TITLE_EN,
  published_at: PUBLISHED_AT,
  category_id: NEW_CATEGORY.id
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

console.log("🎉 All updates complete!");

// scripts/add-article-creation-element-throne.mjs
import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "30294b14-344a-478d-8a53-205dc2788708";
const SLUG = "primordial-element-of-creation-and-the-throne-hud-11-7";
const PUBLISHED_AT = "2026-10-07T22:10:00.000Z";

const TITLE_BN = "সৃষ্টির আদি উপাদান ও আরশ: সূরা হূদ ১১:৭-এর একটি কুরআনভিত্তিক ভাষাতাত্ত্বিক বিশ্লেষণ";
const TITLE_EN = "The Primordial Element of Creation and the Throne: A Quranic Linguistic Analysis of Surah Hud 11:7";

const EXCERPT_BN = "সূরা হূদ ১১:৭-এ “আরশ পানির ওপর ছিল” বলতে কি বস্তুগত স্থান বোঝানো হয়েছে, নাকি ঐশী সার্বভৌম কর্তৃত্ব ও জীবনব্যবস্থার প্রতিষ্ঠা? পানি, আরশ, ছয়টি পর্যায় এবং সূরা ২১:৩০, ২৪:৪৫ ও ২৫:৫৪-এর সমন্বয়ে আলম এম.-এর গভীর ভাষাতাত্ত্বিক ও কুরআনিক গবেষণা নিবন্ধ।";
const EXCERPT_EN = "A linguistic and theological investigation of Surah Hud 11:7 (\"His Throne was upon the water\"), examining whether 'Arsh and Water denote literal physical locations or the sovereign foundation of cosmic life and governance alongside 21:30, 24:45, and 25:54 by Alam M.";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "আরশ",
  "পানি",
  "সৃষ্টি",
  "সূরা হূদ",
  "১১:৭",
  "ভাষাতত্ত্ব",
  "শব্দমূল",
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
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#b88e58]/15 via-primary/5 to-transparent border-l-4 border-[#b88e58] shadow-xs">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
      <span class="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 font-sans">কুরআনিক</span>
      <span class="px-2.5 py-1 rounded-full bg-[#b88e58]/20 text-[#0b0f13] dark:text-[#ecd599] border border-[#b88e58]/35 font-sans">গবেষণা</span>
      <span class="text-muted-foreground font-sans">• লেখক: আলম এম.</span>
      <span class="text-muted-foreground font-sans">• পাঠকাল: ১৩ মিনিট</span>
    </div>
    <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-foreground mb-4 leading-snug">
      সৃষ্টির আদি উপাদান ও আরশ: সূরা হূদ ১১:৭-এর একটি কুরআনভিত্তিক ভাষাতাত্ত্বিক বিশ্লেষণ
    </h1>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-3">
      কুরআনের একটি অত্যন্ত তাৎপর্যপূর্ণ আয়াত সূরা হূদ-এর ৭ নম্বর আয়াত। এখানে সৃষ্টি, পরীক্ষা, সময়ের পর্যায় এবং ‘আরশ’-এর সঙ্গে ‘পানি’র একটি বিশেষ সম্পর্ক একসঙ্গে উল্লেখ করা হয়েছে। আয়াতটির একটি বিশেষ অংশ: <strong class="font-arabic text-primary">وَكَانَ عَرْشُهُ عَلَى الْمَاءِ</strong> (ওয়া কানা আরশুহু আলাল-মা-ই)—“আর তাঁর আরশ ছিল পানির ওপর।”
    </p>
    <p class="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans mb-4">
      এখানে প্রথম প্রশ্নটি খুব স্বাভাবিক: <em>“আরশ পানির ওপর ছিল” বলতে কি সত্যিই কোনো বস্তুগত স্থান বোঝানো হয়েছে? নাকি ‘আরশ’ এখানে ঐশী কর্তৃত্ব, মহাজাগতিক ব্যবস্থা ও নিয়ন্ত্রণের একটি সার্বভৌম প্রকাশ?</em> এই প্রশ্নের উত্তর খুঁজতে হলে কোনো বাহ্যিক কল্পকাহিনী বা লোকগাথা নয়; কুরআনের নিজের ভাষা, শব্দের রুট, বাক্যগঠন এবং সংশ্লিষ্ট অন্যান্য আয়াতগুলো পাশাপাশি রেখে তাদাব্বুর করা অপরিহার্য।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-[#b88e58]/40 shadow-xs font-sans">
      <p class="text-xs sm:text-sm font-semibold text-foreground">
        📌 মূল ভাষাতাত্ত্বিক অন্তর্দৃষ্টি: <em>‘আরশ’ বাস্তব একটি কুরআনিক ধারণা; কিন্তু তার প্রকৃতিকে মানুষের বস্তুগত সিংহাসনের সঙ্গে এক করা যাবে না। আর ‘আলা’ (عَلَى) কেবল স্থানিক উচ্চতা নয়—বরং কোনো অবস্থা, দায়িত্ব, ভিত্তি ও কর্তৃত্বের সম্পর্ককেও প্রকাশ করে।</em>
      </p>
    </div>
  </div>
</div>

<!-- Master Comparative & Linguistic Table (সৃষ্টির স্তর ও পানির সম্পর্কযুক্ত আয়াতসমূহ) -->
<div class="my-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 flex-wrap gap-2">
    <div class="flex items-center gap-2">
      <span class="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary font-bold text-sm font-sans">📊</span>
      <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">
        আরশ, পানি ও জীবন: কুরআনের সৃষ্টিতাত্ত্বিক আয়াতসমূহের তুলনামূলক সারণী
      </h3>
    </div>
    <span class="text-xs font-sans text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
      শব্দতাত্ত্বিক বিশ্লেষণ
    </span>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/40 text-foreground">
          <th class="p-2.5 font-bold">সূরা ও আয়াত</th>
          <th class="p-2.5 font-bold text-primary">মূল আরবি পাঠ্যাংশ</th>
          <th class="p-2.5 font-bold">শব্দমূল ও ব্যাকরণ</th>
          <th class="p-2.5 font-bold text-[#b88e58] dark:text-[#ecd599]">সৃষ্টির পর্যায় / স্তর</th>
          <th class="p-2.5 font-bold text-muted-foreground">কুরআনিক শিক্ষা ও তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সূরা হূদ (১১:৭)</td>
          <td class="p-2.5 font-arabic font-bold text-base text-primary">وَكَانَ عَرْشُهُ عَلَى الْمَاءِ</td>
          <td class="p-2.5 font-medium"><strong>ع-ر-ش</strong> (আরশ/কর্তৃত্ব) + <strong>عَلَى</strong> (প্রতিষ্ঠা) + <strong>م-و-ه</strong> (পানি)</td>
          <td class="p-2.5 text-foreground font-medium">আদি সৃষ্টিপর্যায় ও সার্বভৌম বিধান</td>
          <td class="p-2.5 text-muted-foreground">মহাজাগতিক ব্যবস্থার সূচনা; পানির ওপর আরশের প্রতিষ্ঠা এবং মানুষের কর্মের পরীক্ষা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সূরা আল-আম্বিয়া (২১:৩০)</td>
          <td class="p-2.5 font-arabic font-bold text-base text-primary">وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ</td>
          <td class="p-2.5 font-medium"><strong>مِنْ</strong> (হতে/উৎস) + <strong>ح-ي-ي</strong> (জীবিত সত্তা/জীবন)</td>
          <td class="p-2.5 text-foreground font-medium">জীবনের সাধারণ জৈবিক সূচনা</td>
          <td class="p-2.5 text-muted-foreground">মহাবিশ্ব পৃথকীকরণের (ফাতাক) পর প্রতিটি প্রাণবন্ত অস্তিত্বের ভিত্তি হিসেবে পানি নির্ধারণ।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সূরা আন-নূর (২৪:৪৫)</td>
          <td class="p-2.5 font-arabic font-bold text-base text-primary">وَاللَّهُ خَلَقَ كُلَّ دَابَّةٍ مِنْ مَاءٍ</td>
          <td class="p-2.5 font-medium"><strong>د-ب-ب</strong> (বিচরণশীল প্রাণী) + <strong>مِنْ مَاءٍ</strong></td>
          <td class="p-2.5 text-foreground font-medium">জীববৈচিত্র্য ও চলন-পদ্ধতি</td>
          <td class="p-2.5 text-muted-foreground">পেটে হাঁটা, দুই পায়ে হাঁটা ও চার পায়ে হাঁটা প্রাণীকুলের জলীয় সৃষ্টিগত উৎস।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সূরা আল-ফুরকান (২৫:৫৪)</td>
          <td class="p-2.5 font-arabic font-bold text-base text-primary">وَهُوَ الَّذِي خَلَقَ مِنَ الْمَاءِ بَشَرًا</td>
          <td class="p-2.5 font-medium"><strong>ب-ش-ر</strong> (মানবদেহ) + <strong>ن-س-ب</strong> (বংশ) + <strong>ص-ه-ر</strong> (বিবাহ)</td>
          <td class="p-2.5 text-foreground font-medium">মানবসত্তা ও সামাজিক বিস্তার</td>
          <td class="p-2.5 text-muted-foreground">মানুষের জৈবিক সৃষ্টি এবং পারিবারিক-সামাজিক বংশগতি ও সম্পর্কের বিস্তৃতি।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-2.5 font-bold">সূরা আশ-শূরা (৪২:১১)</td>
          <td class="p-2.5 font-arabic font-bold text-base text-[#b88e58] dark:text-[#ecd599]">لَيْسَ كَمِثْلِهِ شَيْءٌ</td>
          <td class="p-2.5 font-medium"><strong>م-ث-ل</strong> (সদৃশ/উপমা) + <strong>ش-ي-أ</strong> (বস্তু/সত্তা)</td>
          <td class="p-2.5 text-foreground font-medium">স্রষ্টার পরম অতুলনীয়তা (তৌহিদ)</td>
          <td class="p-2.5 text-muted-foreground">আল্লাহর আরশকে মানুষের চেয়ার বা সিংহাসনের বস্তুগত আকৃতির সাথে মেলানো অসম্ভব।</td>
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
      সূরা হূদ ১১:৭: আয়াতটির পূর্ণ প্রেক্ষাপট
    </h2>
  </div>

  <p>আল্লাহ সুবহানাহু ওয়া তা‘আলা বলেন:</p>

  <!-- Verse Blockquote Card 1 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      وَهُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ وَكَانَ عَرْشُهُ عَلَى الْمَاءِ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۗ وَلَئِن قُلْتَ إِنَّكُم مَّبْعُوثُونَ مِن بَعْدِ الْمَوْتِ لَيَقُولَنَّ الَّذِينَ كَفَرُوا إِنْ هَٰذَا إِلَّا سِحْرٌ مُّبِينٌ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Wa huwal-ladhī khalaqas-samāwāti wal-arḍa fī sittati ayyāmin wa kāna ‘arshuhū ‘alal-mā’i liyabluwakum ayyukum aḥsanu ‘amalā. Wa la’in qulta innakum mab‘ūthūna min ba‘dil-mawti layaqūlannal-ladhīna kafarū in hādhā illā siḥrum-mubīn.)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “আর তিনিই আসমানসমূহ ও পৃথিবীকে ছয়টি পর্যায়ে সৃষ্টি করেছেন, আর তাঁর আরশ ছিল পানির ওপর; যাতে তিনি তোমাদের পরীক্ষা করেন, তোমাদের মধ্যে কে কর্মে অধিক উত্তম। আর তুমি যদি বলো, ‘মৃত্যুর পর তোমাদের অবশ্যই পুনরুত্থিত করা হবে’, তবে যারা অবিশ্বাস করেছে তারা অবশ্যই বলবে, ‘এ তো সুস্পষ্ট জাদু ছাড়া আর কিছু নয়।’”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা হূদ (১১:৭)
      </span>
    </div>
  </div>

  <p>
    এখানে একটি গভীর বিষয় লক্ষণীয়। আয়াতটি শুধু মহাবিশ্বের সৃষ্টি সম্পর্কে নয়। একই আয়াতে তিনটি বিষয় অবিচ্ছেদ্যভাবে পাশাপাশি এসেছে:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-sans text-xs sm:text-sm">
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-bold text-primary">১. মহাবিশ্ব সৃষ্টি:</span>
      <p class="text-muted-foreground mt-1">আসমানসমূহ ও পৃথিবীর ছয়টি পর্যায়ে সৃষ্টি।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">২. পানির ওপর আরশ:</span>
      <p class="text-muted-foreground mt-1">আদি ব্যবস্থার ওপর আল্লাহর কর্তৃত্বের সম্পর্ক।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-bold text-foreground">৩. মানুষের পরীক্ষা:</span>
      <p class="text-muted-foreground mt-1">মানুষের উত্তম কর্ম ও পুনরুত্থানের জবাবদিহিতা।</p>
    </div>
  </div>

  <p class="font-semibold text-primary">
    অতএব, “পানির ওপর আরশ”কে বিচ্ছিন্ন কোনো পৌরাণিক বা স্থানিক দৃশ্য হিসেবে না দেখে পুরো আয়াতের সামগ্রিক কাঠামোর মধ্যে পড়তে হবে।
  </p>
</div>

<!-- Section 2 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ‘আরশ’ শব্দের রুট কী?
    </h2>
  </div>

  <p>
    আরবিতে <strong class="font-arabic text-primary text-base">عَرْش — আরশ</strong> এসেছে রুট <strong class="font-arabic text-[#b88e58] dark:text-[#ecd599]">ع ر ش — ‘আ-রা-শা’ (ʿa-ra-sha)</strong> থেকে।
  </p>

  <p>
    কুরআনে ‘আরশ’ শব্দটি বিভিন্ন প্রসঙ্গে এসেছে। যেমন সাবা দেশের রানি বিলকিসের প্রসঙ্গে:
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-1 font-sans text-xs sm:text-sm">
    <p class="font-arabic text-base text-primary">وَلَهَا عَرْشٌ عَظِيمٌ</p>
    <p class="italic text-muted-foreground">(Wa lahā ‘arshun ‘aẓīm)</p>
    <p class="text-foreground">“আর তার একটি মহান আরশ ছিল।” — <strong>সূরা আন-নামল ২৭:২৩</strong></p>
  </div>

  <p>এখানে ‘আরশ’ একটি শাসনক্ষমতার সঙ্গে সম্পর্কিত বাস্তব রাজকীয় আসন বা কর্তৃত্বের প্রতীক। একইভাবে ইউসুফ (আ.)-এর ঘটনায় এসেছে:</p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-1 font-sans text-xs sm:text-sm">
    <p class="font-arabic text-base text-primary">وَرَفَعَ أَبَوَيْهِ عَلَى الْعَرْشِ</p>
    <p class="italic text-muted-foreground">(Wa rafa‘a abawayhi ‘alal-‘arsh)</p>
    <p class="text-foreground">“এবং সে তার পিতা-মাতাকে আরশের ওপর উন্নীত করল।” — <strong>সূরা ইউসুফ ১২:১০০</strong></p>
  </div>

  <p>
    এখানেও <strong class="font-arabic text-primary">الْعَرْش</strong> শাসনব্যবস্থার কেন্দ্রের সঙ্গে যুক্ত। অতএব, কুরআনের ব্যবহারে ‘আরশ’কে কেবল সাধারণ চেয়ার হিসেবে সীমাবদ্ধ করা যায় না। এটি <strong>কর্তৃত্বের কেন্দ্র, শাসনক্ষমতা ও সার্বভৌম ব্যবস্থার ধারণার সঙ্গে গভীরভাবে যুক্ত।</strong> তবে এটিও স্মরণীয় যে “আরশ = কেবলই প্রতীক” এমন সরল সমীকরণও কুরআন সরাসরি ঘোষণা করেনি; বিভিন্ন প্রসঙ্গে এর অর্থবহ ব্যবহার দেখতে হবে।
  </p>
</div>

<!-- Section 3 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ‘আলা’ (عَلَى) কি শুধু ‘ওপর’?
    </h2>
  </div>

  <p>
    <strong class="font-arabic text-primary text-base">عَلَى — আলা</strong> হলো একটি preposition বা <strong class="font-arabic text-[#b88e58] dark:text-[#ecd599]">حَرْف جَرّ (হারফু জার্র)</strong>।
  </p>

  <p>
    এর মৌলিক অর্থ “ওপর”, “উপর প্রতিষ্ঠিত”, “উর্ধ্বে” বা “কোনো কিছুর ওপর নির্ভরশীল/প্রতিষ্ঠিত থাকা”। কিন্তু আরবি ভাষায় এর প্রয়োগ কেবল ত্রিমাত্রিক স্থানিক অবস্থান বোঝায় না।
  </p>

  <!-- Quranic Example Card -->
  <div class="my-4 p-4 rounded-xl border border-border bg-card space-y-1 font-sans text-xs sm:text-sm">
    <p class="font-arabic text-base text-primary">أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ</p>
    <p class="italic text-muted-foreground">(Ulā’ika ‘alā hudam-mir-rabbihim)</p>
    <p class="text-foreground">“তারাই তাদের প্রতিপালকের পক্ষ থেকে হিদায়াতের ওপর প্রতিষ্ঠিত।” — <strong>সূরা আল-বাকারা ২:৫</strong></p>
  </div>

  <p>
    এখানে <strong class="font-arabic text-primary">عَلَىٰ هُدًى</strong>-কে কোনো বস্তুগত “ওপর” হিসেবে নেওয়া যায় না। কুরআনে <strong>عَلَى</strong> বারবার এমন সম্পর্ক প্রকাশ করে যেখানে অর্থ কেবল স্থানিক উচ্চতা নয়, বরং কোনো অবস্থা, দায়িত্ব, ভিত্তি, অধিকার বা সম্পর্কের ওপর প্রতিষ্ঠিত হওয়া।
  </p>

  <p class="font-semibold text-foreground">
    অতএব সূরা হূদ ১১:৭-এর <strong class="font-arabic text-primary">عَلَى الْمَاءِ</strong>-কে শুধুমাত্র একটি স্থানিক ছবি হিসেবে ধরে নেওয়া ভাষাতাত্ত্বিকভাবে বাধ্যতামূলক নয়। শব্দটির গভীর তাৎপর্য নির্ধারিত হয় প্রসঙ্গ ও বাক্যগঠনের মাধ্যমে।
  </p>
</div>

<!-- Section 4 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      পানি: কুরআনে জীবনের সঙ্গে একটি মৌলিক সম্পর্ক
    </h2>
  </div>

  <p>সূরা আল-আম্বিয়া ২১:৩০-এ আল্লাহ বলেন:</p>

  <!-- Verse Blockquote Card 2 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا ۖ وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ ۖ أَفَلَا يُؤْمِنُونَ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Awa lam yaral-ladhīna kafarū annas-samāwāti wal-arḍa kānatā ratqan fafataqnāhumā, wa ja‘alnā minal-mā’i kulla shay’in ḥayy, afalā yu’minūn)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “যারা অবিশ্বাস করেছে, তারা কি দেখেনি যে আসমানসমূহ ও পৃথিবী সংযুক্ত/অখণ্ড অবস্থায় ছিল, অতঃপর আমরা তাদের পৃথক করে দিলাম? আর আমরা পানি থেকে প্রত্যেক জীবন্ত বিষয় সৃষ্টি করেছি। তবুও কি তারা বিশ্বাস করবে না?”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আল-আম্বিয়া (২১:৩০)
      </span>
    </div>
  </div>

  <p>এখানে দুটি অত্যন্ত গুরুত্বপূর্ণ শব্দ এসেছে:</p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 font-sans text-xs sm:text-sm">
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-arabic font-bold text-base text-primary">الْمَاءِ (আল-মা’):</span>
      <p class="text-muted-foreground mt-1">রুট: <strong class="font-arabic">م و ه (মা-ওয়া-হা)</strong> — পানি বা জলীয় ধারণার মূল।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-arabic font-bold text-base text-[#b88e58] dark:text-[#ecd599]">حَيّ (হাইয়্য):</span>
      <p class="text-muted-foreground mt-1">রুট: <strong class="font-arabic">ح ي ي (হা-ইয়া-ইয়া)</strong> — জীবিত হওয়া, জীবনধারণ করা।</p>
    </div>
  </div>

  <p>
    আয়াতের গঠন <strong class="font-arabic text-primary">وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ</strong>-এ ব্যবহৃত হয়েছে <strong class="font-arabic text-primary">مِنْ (মিন)</strong>—অর্থাৎ “পানি থেকে” বা “পানি হতে”। এটি জীবনের সাথে পানির এক সৃষ্টিগত মৌলিক সম্পর্ক ঘোষণা করে।
  </p>
</div>

<!-- Section 5 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৫</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সূরা আন-নূর ২৪:৪৫: জীবজগতের বৈচিত্র্য ও পানি
    </h2>
  </div>

  <p>আল্লাহ বলেন:</p>

  <!-- Verse Blockquote Card 3 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      وَاللَّهُ خَلَقَ كُلَّ دَابَّةٍ مِّن مَّاءٍ ۖ فَمِنْهُم مَّن يَمْشِي عَلَىٰ بَطْنِهِ وَمِنْهُم مَّن يَمْشِي عَلَىٰ رِجْلَيْنِ وَمِنْهُم مَّن يَمْشِي عَلَىٰ أَرْبَعٍ ۚ يَخْلُقُ اللَّهُ مَا يَشَاءُ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Wallāhu khalaqa kulla dābbatim-mim-mā’in faminhum may-yamshī ‘alā baṭnihī wa minhum may-yamshī ‘alā rijlayni wa minhum may-yamshī ‘alā arba‘. Yakhluqullāhu mā yashā’, innallāha ‘alā kulli shay’in qadīr)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “আর আল্লাহ প্রত্যেক বিচরণশীল জীবকে পানি থেকে সৃষ্টি করেছেন। অতঃপর তাদের কেউ পেটের ওপর চলে, কেউ দুই পায়ের ওপর চলে এবং কেউ চার পায়ের ওপর চলে। আল্লাহ যা ইচ্ছা সৃষ্টি করেন। নিশ্চয়ই আল্লাহ সবকিছুর ওপর ক্ষমতাবান।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আন-নূর (২৪:৪৫)
      </span>
    </div>
  </div>

  <p>
    এখানে পুনরায় <strong class="font-arabic text-primary">مِنْ مَاءٍ</strong> (পানি থেকে) এসেছে এবং এর পরই জীবজগতের বিভিন্ন চলন-পদ্ধতির উল্লেখ রয়েছে। কুরআনের বক্তব্যের এই ধারাটি স্পষ্ট:
  </p>

  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 flex items-center justify-center gap-2 sm:gap-4 font-sans text-xs sm:text-sm font-bold text-primary my-3">
    <span>পানি</span>
    <span>➔</span>
    <span>জীব</span>
    <span>➔</span>
    <span>বৈচিত্র্যপূর্ণ চলন ও গঠন</span>
    <span>➔</span>
    <span>আল্লাহর সৃষ্টিশক্তি</span>
  </div>
</div>

<!-- Section 6 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৬</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      সূরা আল-ফুরকান ২৫:৫৪: পানি, মানব ও সম্পর্ক
    </h2>
  </div>

  <p>আল্লাহ বলেন:</p>

  <!-- Verse Blockquote Card 4 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      وَهُوَ الَّذِي خَلَقَ مِنَ الْمَاءِ بَشَرًا فَجَعَلَهُ نَسَبًا وَصِهْرًا ۗ وَكَانَ رَبُّكَ قَدِيرًا
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Wa huwal-ladhī khalaqa minal-mā’i basharan faja‘alahū nasabaw-wa ṣihrā, wa kāna rabbuka qadīrā)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “আর তিনিই পানি থেকে মানব সৃষ্টি করেছেন, অতঃপর তাকে বংশগত ও বৈবাহিক সম্পর্কের অধিকারী করেছেন। আর তোমার প্রতিপালক সর্বক্ষমতাবান।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আল-ফুরকান (২৫:৫৪)
      </span>
    </div>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-sans text-xs sm:text-sm">
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-bold text-primary">بَشَرًا (বাশারান):</span>
      <p class="text-muted-foreground mt-1">রুট: <strong>ب-ش-ر</strong> — মানবসত্তার দৃশ্যমান ও জৈবিক দিক।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">نَسَبًا (নাসাবান):</span>
      <p class="text-muted-foreground mt-1">রুট: <strong>ن-س-ب</strong> — বংশ ও রক্তের সম্পর্ক।</p>
    </div>
    <div class="p-3.5 rounded-xl border border-border bg-card">
      <span class="font-bold text-foreground">صِهْرًا (সিহরান):</span>
      <p class="text-muted-foreground mt-1">রুট: <strong>ص-ه-ر</strong> — বৈবাহিক ও আত্মীয়তার বন্ধন।</p>
    </div>
  </div>

  <p>
    অতএব ২৫:৫৪-এ পানি কেবল সাধারণ জৈব রাসায়নিক উপাদান নয়; মানব সৃষ্টি এবং বংশ ও বিবাহের সামাজিক কাঠামোর সূচনা উপাদান হিসেবে উপস্থিত।
  </p>
</div>

<!-- Section 7 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৭</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      তাহলে ১১:৭-এর ‘আরশ’ এবং পানি কীভাবে যুক্ত?
    </h2>
  </div>

  <p>চারটি সংশ্লিষ্ট আয়াতকে পাশাপাশি সাজালে দেখা যায়:</p>

  <div class="p-4 rounded-xl border border-border bg-card font-sans text-xs sm:text-sm space-y-2">
    <p>• <strong>১১:৭:</strong> <span class="font-arabic text-primary">وَكَانَ عَرْشُهُ عَلَى الْمَاءِ</span> — “আর তাঁর আরশ ছিল পানির ওপর।”</p>
    <p>• <strong>২১:৩০:</strong> <span class="font-arabic text-primary">وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ</span> — “আমরা পানি থেকে প্রত্যেক জীবন্ত বিষয় সৃষ্টি করেছি।”</p>
    <p>• <strong>২৪:৪৫:</strong> <span class="font-arabic text-primary">وَاللَّهُ خَلَقَ كُلَّ دَابَّةٍ مِّن مَّاءٍ</span> — “আল্লাহ প্রত্যেক বিচরণশীল জীবকে পানি থেকে সৃষ্টি করেছেন।”</p>
    <p>• <strong>২৫:৫৪:</strong> <span class="font-arabic text-primary">خَلَقَ مِنَ الْمَاءِ بَشَرًا</span> — “তিনি পানি থেকে মানব সৃষ্টি করেছেন।”</p>
  </div>

  <p>
    এখানে একটি শক্তিশালী অভ্যন্তরীণ সম্পর্ক সুস্পষ্ট: <strong>পানি ➔ জীবন ➔ জীবজগৎ ➔ মানব</strong>। আর ১১:৭-এ বলা হচ্ছে: <strong>আরশ ➔ পানি</strong>।
  </p>

  <p>
    এ কারণে ১১:৭-কে জীবনের সৃষ্টির সঙ্গে সম্পর্কিত বৃহত্তর কুরআনিক কাঠামোর মধ্যে পড়া যুক্তিসঙ্গত। তবে সতর্ক থাকতে হবে: কুরআন সরাসরি বলেনি <em>“পানিই ছিল সৃষ্টির একমাত্র আদি কাঁচামাল”</em>; বরং বলেছে <em>“তাঁর আরশ ছিল পানির ওপর”</em>। এটি ৪:৮২-এর তাদাব্বুরের নীতি অনুযায়ী সতর্ক পাঠের দাবি রাখে।
  </p>
</div>

<!-- Section 8 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৮</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ‘আরশ’কে কি আল্লাহর বসার আসন ভাবতে হবে?
    </h2>
  </div>

  <p>
    যদি ‘আরশ’কে মানুষের পরিচিত অর্থে সাধারণ কোনো আসন মনে করা হয়, তবে প্রশ্ন ওঠে: কে বসছেন? কোথায় বসছেন? কীভাবে বসছেন? কিন্তু কুরআন আল্লাহকে সৃষ্ট জগতের কোনো কিছুর সঙ্গে সাদৃশ্য করার অনুমতি দেয় না।
  </p>

  <!-- Verse Blockquote Card 5 -->
  <div class="my-5 p-5 sm:p-6 rounded-2xl bg-[#b88e58]/5 dark:bg-[#b88e58]/10 border border-[#b88e58]/25 space-y-3">
    <div class="font-arabic text-xl sm:text-2xl text-right leading-loose text-[#2c1c04] dark:text-[#ecd599]">
      لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ
    </div>
    <div class="text-xs sm:text-sm font-sans text-[#b88e58] dark:text-[#ecd599] italic">
      (Laysa kamithlihī shay’, wa huwas-samī‘ul-baṣīr)
    </div>
    <div class="text-sm sm:text-base border-t border-[#b88e58]/30 pt-2 font-serif text-foreground">
      “কোনো কিছুই তাঁর সদৃশ নয়; আর তিনি সর্বশ্রোতা, সর্বদ্রষ্টা।”
    </div>
    <div class="flex justify-end">
      <span class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] border border-[#b88e58]/20">
        সূরা আশ-শূরা (৪২:১১)
      </span>
    </div>
  </div>

  <p>
    এখানে <strong class="font-arabic text-primary">مِثْل (মিছল)</strong> অর্থ সদৃশ বা সমতুল্য রূপ, এবং <strong class="font-arabic text-primary">شَيْء (শাই’)</strong> কোনো বস্তু বা সত্তা। অতএব আল্লাহকে সৃষ্ট কোনো বস্তুর অনুরূপ কল্পনা করা অসম্ভব। নিরাপদ অবস্থান হলো: <strong>আরশ বাস্তব একটি কুরআনিক ধারণা; কিন্তু তার প্রকৃতিকে মানুষের বস্তুগত সিংহাসনের সাথে মেলানো যায় না।</strong>
  </p>
</div>

<!-- Section 9 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">৯</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ‘আরশ’ ও ‘রব্ব’ ধারণার সম্পর্ক
    </h2>
  </div>

  <p>
    কুরআনে ‘আরশ’ বহুবার আল্লাহর <strong>রব্ব</strong> হওয়ার পরিচয়ের সঙ্গে যুক্ত হয়েছে:
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-1 font-sans text-xs sm:text-sm my-3">
    <p class="font-arabic text-base text-primary">رَبُّ الْعَرْشِ الْعَظِيمِ</p>
    <p class="italic text-muted-foreground">(Rabbul-‘arshil-‘aẓīm)</p>
    <p class="text-foreground">“মহান আরশের রব।” — <strong>সূরা আন-নামল ২৭:২৬</strong></p>
  </div>

  <p>
    <strong class="font-arabic text-primary text-base">رَبّ — রব্ব</strong> এসেছে রুট <strong class="font-arabic text-[#b88e58] dark:text-[#ecd599]">ر ب ب (রা-বা-বা)</strong> থেকে। এর অর্থ লালন-পালন করা, ক্রমাগত বৃদ্ধি ঘটানো, পরিচালনা করা এবং সার্বভৌম ব্যবস্থাপনা ও কর্তৃত্ব কার্যকর রাখা।
  </p>
  <p class="font-semibold text-primary">
    অতএব আরশ কেবল বসার স্থান নয়, বরং সৃষ্টিজগতের সুবিন্যস্ত পরিচালনা, কর্তৃত্ব ও ব্যবস্থাপনার কেন্দ্র।
  </p>
</div>

<!-- Section 10 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১০</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ‘আলা’ এবং কর্তৃত্বের ধারণা
    </h2>
  </div>

  <p>
    কুরআনে যখন বলা হয় <strong class="font-arabic text-primary">عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ</strong> (“তিনি সবকিছুর ওপর ক্ষমতাবান”)—তখন ‘আলা’ কোনো স্থানিক অর্থে নয়; বরং সার্বভৌম ক্ষমতা ও সর্বময় কর্তৃত্বের সম্পর্ককে নির্দেশ করে।
  </p>
  <p>
    সুতরাং <strong class="font-arabic text-primary">عَرْشُهُ عَلَى الْمَاءِ</strong>-এ ‘আলা’কে স্থানিক সীমাবদ্ধতায় না রেখে সম্পর্ক, সার্বভৌম ভিত্তি ও কর্তৃত্বের প্রতিষ্ঠা হিসেবে পড়ার জোরালো ভাষাতাত্ত্বিক যুক্তি রয়েছে।
  </p>
</div>

<!-- Section 11 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১১</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ‘পানির ওপর আরশ’ কি তাহলে কর্তৃত্বের রূপক?
    </h2>
  </div>

  <p>এখানে দুটি স্তর আলাদা রাখা আবশ্যক:</p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 font-sans text-xs sm:text-sm">
    <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-1">
      <span class="font-bold text-primary">১. সরাসরি কুরআনিক বক্তব্য:</span>
      <p class="text-muted-foreground">“তাঁর আরশ পানির ওপর ছিল।” এটি আয়াতের প্রত্যক্ষ টেক্সট।</p>
    </div>
    <div class="p-4 rounded-xl border border-border bg-card space-y-1">
      <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">২. কুরআনিক সমন্বিত পাঠ:</span>
      <p class="text-muted-foreground">সৃষ্টিজগতের জীবনের মৌলিক উপাদানের সঙ্গে পানি জড়িত, এবং সেই বাস্তবতার ওপর আল্লাহর সার্বভৌম ব্যবস্থা প্রতিষ্ঠিত।</p>
    </div>
  </div>

  <p>
    দ্বিতীয় স্তরটি কুরআন-সমর্থিত একটি গভীর ব্যাখ্যামূলক পাঠ, তবে এটিকে একমাত্র একচেটিয়া অনুবাদ বানিয়ে ফেলা উচিত নয়।
  </p>
</div>

<!-- Section 12 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১২</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ‘পানি’ কি আধুনিক বিজ্ঞানের H₂O-ই?
    </h2>
  </div>

  <p>
    এখানেও একাডেমিক সতর্কতা দরকার। কুরআনের <strong class="font-arabic text-primary">مَاء (মা’)</strong> শব্দকে সরাসরি আধুনিক রাসায়নিক সূত্র <em>H₂O</em>-এর সমার্থক ঘোষণা করা ভাষাতাত্ত্বিকভাবে ঝুঁকিপূর্ণ।
  </p>
  <p>
    কুরআন সপ্তম শতাব্দীর ক্লাসিক্যাল আরবি ভাষায় অবতীর্ণ, যেখানে ‘মা’ মূলত পানি ও তরল জলীয় ধারণাকে প্রকাশ করে। জীববিজ্ঞানে পানির অপরিহার্য ভূমিকা অনস্বীকার্য, কিন্তু কুরআনের আয়াতকে বিজ্ঞানের সূত্র বানিয়ে ফেলা এবং আয়াত থেকে নির্ভেজাল হিদায়াত গ্রহণ করা দুটি ভিন্ন বিষয়।
  </p>
</div>

<!-- Section 13 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৩</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      “ছয় দিন” নাকি ছয় পর্যায়?
    </h2>
  </div>

  <p>
    ১১:৭-এর আরেকটি শব্দ হলো <strong class="font-arabic text-primary">فِي سِتَّةِ أَيَّامٍ</strong> (ছয়টি দিনে/পর্যায়ে)।
  </p>
  <p>
    রুট <strong class="font-arabic text-[#b88e58] dark:text-[#ecd599]">ي و م (ইয়া-ওয়া-মীম)</strong> থেকে <em>ইয়াওম</em> (বহুবচনে আইয়াম) অর্থ শুধু ২৪ ঘণ্টার পার্থিব দিন নয়; বরং একটি সুনির্দিষ্ট সময়কাল বা পর্যায়।
  </p>

  <div class="p-4 rounded-xl border border-border bg-card space-y-1 font-sans text-xs sm:text-sm my-3">
    <p class="font-arabic text-base text-primary">وَإِنَّ يَوْمًا عِندَ رَبِّكَ كَأَلْفِ سَنَةٍ مِّمَّا تَعُدُّونَ</p>
    <p class="italic text-muted-foreground">(Wa inna yawman ‘inda rabbika ka’alfi sanatim-mimmā ta‘uddūn)</p>
    <p class="text-foreground">“আর তোমার রবের কাছে একটি দিন তোমাদের গণনার এক হাজার বছরের সমান।” — <strong>সূরা আল-হাজ্জ ২২:৪৭</strong></p>
  </div>

  <p>
    অতএব সৃষ্টিতাত্ত্বিক ছয় দিনকে পৃথিবীর ২৪ ঘণ্টার দিন না ধরে মহাজাগতিক সৃষ্টির <strong>ছয়টি বিশাল পর্যায় বা সময়পর্ব</strong> হিসেবে বোঝা ভাষাতাত্ত্বিকভাবে সম্পূর্ণ সামঞ্জস্যপূর্ণ।
  </p>
</div>

<!-- Section 14 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৪</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      আয়াতটির সবচেয়ে গুরুত্বপূর্ণ গাঠনিক বৈশিষ্ট্য
    </h2>
  </div>

  <p>১১:৭-এর বাক্যপ্রবাহটি আবার অনুধাবন করি:</p>

  <p class="font-arabic text-lg text-primary text-center my-3">
    وَهُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ وَكَانَ عَرْشُهُ عَلَى الْمَاءِ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا
  </p>

  <p>
    এখানে সৃষ্টি ➔ আরশ ➔ পানি ➔ মানব পরীক্ষা—এই অমোঘ ধারাটি এসেছে। এর চূড়ান্ত লক্ষ্য হলো:
  </p>

  <div class="p-4 rounded-xl border border-primary/40 bg-primary/5 text-center font-sans my-3">
    <span class="font-arabic text-xl font-bold text-primary">لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا</span>
    <p class="text-xs sm:text-sm text-foreground mt-1 font-semibold">“যাতে তিনি তোমাদের পরীক্ষা করেন, তোমাদের মধ্যে কে কর্মে অধিক উত্তম।”</p>
  </div>

  <p>
    <strong class="font-arabic text-primary">بَلَا / بَلَوْ</strong> (রুট: <strong>ب-ل-و</strong>) অর্থ পরীক্ষা করা, যাচাই করা ও আত্মিক সত্য প্রকাশ করা। আয়াতটির চরম পরিণতি কেবল মহাবিশ্বের পদার্থবিজ্ঞান বর্ণনা করা নয়; বরং মানুষকে তার <strong>নৈতিক কর্ম ও দায়বদ্ধতার মুখোমুখি দাঁড় করানো।</strong>
  </p>
</div>

<!-- Section 15 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৫</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      কুরআনের অভ্যন্তরীণ মহাজাগতিক সমীকরণ
    </h2>
  </div>

  <p>পুরো আলোচনার ধাপগুলোকে একটি সুসংগত প্রবাহে সাজানো যায়:</p>

  <!-- Flow chart -->
  <div class="p-5 rounded-2xl border border-border bg-card space-y-2 font-sans text-xs sm:text-sm text-center max-w-lg mx-auto my-4 shadow-2xs">
    <div class="p-2 rounded-lg bg-primary/10 text-primary font-bold">আসমান + পৃথিবী (মহাজাগতিক সৃষ্টি)</div>
    <div class="text-muted-foreground">↓ ছয়টি পর্যায়</div>
    <div class="p-2 rounded-lg bg-[#b88e58]/15 text-[#b88e58] dark:text-[#ecd599] font-bold">পানি ও আরশ (সার্বভৌম ব্যবস্থার প্রতিষ্ঠা)</div>
    <div class="text-muted-foreground">↓ জীবনের সূচনা</div>
    <div class="p-2 rounded-lg bg-muted text-foreground font-bold">জীবজগৎ ও বৈচিত্র্য (দাব্বাহ)</div>
    <div class="text-muted-foreground">↓ মানব সৃষ্টি</div>
    <div class="p-2 rounded-lg bg-primary/10 text-primary font-bold">বাশার, বংশ ও সামাজিক সম্পর্ক</div>
    <div class="text-muted-foreground">↓ চূড়ান্ত উদ্দেশ্য</div>
    <div class="p-2.5 rounded-lg bg-primary text-primary-foreground font-bold">মানুষের পরীক্ষা, উত্তম কর্ম ও পরকালীন পুনরুত্থান</div>
  </div>

  <p>
    এখানে ১১:৭, ২১:৩০, ২৪:৪৫ এবং ২৫:৫৪ পরস্পরবিরোধী নয়; বরং তারা একই সত্যের বিভিন্ন সৃষ্টিগত স্তরকে সমন্বিতভাবে উন্মোচিত করে।
  </p>
</div>

<!-- Section 16 -->
<div class="space-y-4">
  <div class="flex items-center gap-2 border-b border-border/80 pb-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৬</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      তাহলে ১১:৭-এর একটি গবেষণামূলক অনুবাদ কী হতে পারে?
    </h2>
  </div>

  <div class="space-y-3 font-sans text-xs sm:text-sm my-3">
    <div class="p-4 rounded-xl border border-border bg-card">
      <span class="font-bold text-primary">১. সরাসরি শাব্দিক পাঠ:</span>
      <p class="text-foreground font-serif text-sm mt-1">“আর তাঁর আরশ ছিল পানির ওপর।” (সবচেয়ে সরল ও প্রত্যক্ষ পাঠ)</p>
    </div>
    <div class="p-4 rounded-xl border border-border bg-card">
      <span class="font-bold text-[#b88e58] dark:text-[#ecd599]">২. প্রাতিষ্ঠানিক ও সম্পর্কগত পাঠ:</span>
      <p class="text-foreground font-serif text-sm mt-1">“আর তাঁর আরশ পানির ওপর প্রতিষ্ঠিত ছিল।” (এখানে ‘আলা’-এর প্রতিষ্ঠা ও ভিত্তিগত অর্থ স্পষ্ট হয়)</p>
    </div>
    <div class="p-4 rounded-xl border border-border bg-card">
      <span class="font-bold text-foreground">৩. সমন্বিত ধারণাগত পাঠ:</span>
      <p class="text-foreground font-serif text-sm mt-1">“সৃষ্টির সেই প্রাথমিক জলীয় অবস্থার ওপর তাঁর সার্বভৌম ব্যবস্থা প্রতিষ্ঠিত ছিল।” (এটি অনুবাদ নয়, তাদাব্বুরভিত্তিক ব্যাখ্যামূলক পাঠ)</p>
    </div>
  </div>
</div>

<!-- Section 17 -->
<div class="space-y-4 pt-4 border-t border-border">
  <div class="flex items-center gap-2">
    <span class="flex size-7 items-center justify-center rounded-lg bg-[#b88e58]/10 text-[#b88e58] dark:text-[#ecd599] font-bold text-sm font-sans">১৭</span>
    <h2 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      চূড়ান্ত মূল্যায়ন
    </h2>
  </div>

  <p>
    সূরা হূদ ১১:৭-এ “আরশ পানির ওপর” থাকার বক্তব্যকে কোনো বস্তুগত সিংহাসন পানির ওপর ভাসমান থাকার পৌরাণিক দৃশ্য হিসেবে কল্পনা করা কুরআনের সামগ্রিক ভাষা ও তৌহিদের সাথে সঙ্গতিপূর্ণ নয়।
  </p>

  <ul class="list-none space-y-2 pl-2 font-sans text-xs sm:text-sm">
    <li>• <strong>১. সৃষ্টির অতুলনীয়তা:</strong> আল্লাহ কোনো সৃষ্টির সদৃশ নন (<strong class="font-arabic text-primary">لَيْسَ كَمِثْلِهِ شَيْءٌ</strong>, ৪২:১১)।</li>
    <li>• <strong>২. ‘আলা’-এর গভীরতা:</strong> <strong class="font-arabic text-primary">عَلَى</strong> কেবল স্থানিক নয়; কর্তৃত্ব, প্রতিষ্ঠা ও অধিকারের সম্পর্ক প্রকাশ করে।</li>
    <li>• <strong>৩. পানির সাথে জীবনের যোগসূত্র:</strong> পানি থেকে প্রতিটি জীবন্ত সত্তা সৃষ্টি (<strong class="font-arabic text-primary">مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ</strong>, ২১:৩০)।</li>
    <li>• <strong>৪. প্রাণিকুলের জলীয় মূল:</strong> প্রত্যেক বিচরণশীল প্রাণী পানি থেকে সৃষ্টি (<strong class="font-arabic text-primary">كُلَّ دَابَّةٍ مِّن مَّاءٍ</strong>, ২৪:৪৫)।</li>
    <li>• <strong>৫. মানবসত্তার বিস্তার:</strong> পানি থেকে বাশার সৃষ্টি ও সম্পর্কের বিস্তার (<strong class="font-arabic text-primary">خَلَقَ مِنَ الْمَاءِ بَشَرًا</strong>, ২৫:৫৪)।</li>
  </ul>

  <!-- Final Concluding Box -->
  <div class="p-6 rounded-2xl bg-gradient-to-br from-[#b88e58]/15 via-card to-background border-2 border-[#b88e58]/40 shadow-xs space-y-3 font-sans my-6">
    <div class="flex items-center gap-2 text-primary font-bold text-sm">
      <span>✨</span>
      <span>তাদাব্বুরের চিরন্তন শিক্ষা</span>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      পানি কুরআনে জীবনের সঙ্গে সম্পর্কিত একটি মৌলিক সৃষ্টিগত উপাদান, আর ‘আরশ’ হলো আল্লাহর সার্বভৌম কর্তৃত্ব ও সৃষ্টিব্যবস্থার কেন্দ্রীয় ধারণা। এই সৃষ্টিগত বাস্তবতার ওপর আরশের সম্পর্ক স্থাপন করা হয়েছে।
    </p>
    <div class="p-3.5 rounded-xl bg-card border border-border text-center">
      <span class="font-arabic text-lg font-bold text-primary">لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا</span>
      <p class="text-xs sm:text-sm font-semibold text-foreground mt-1">
        “যাতে তিনি তোমাদের পরীক্ষা করেন, তোমাদের মধ্যে কে কর্মে অধিক উত্তম।”
      </p>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-2">
      সৃষ্টির সূচনা সম্পর্কে যত গভীর কৌতূহলই থাকুক, কুরআনের আলোচনার কেন্দ্রবিন্দু শেষ পর্যন্ত মানুষকে তার <strong>সচেতন কর্ম, ব্যক্তিগত দায়বদ্ধতা এবং পরকালীন পরিণতির</strong> মুখোমুখি দাঁড় করায়।
    </p>
    <div class="pt-2 border-t border-[#b88e58]/30 text-center">
      <p class="text-sm font-bold text-[#b88e58] dark:text-[#ecd599] font-serif italic">
        “অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড।”
      </p>
    </div>
  </div>
</div>

</div>`;

console.log("Starting code updates for Creation Element and Throne article...");

// 1. Update src/lib/staticArticlesMeta.ts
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
  category_id: QURANIC_CATEGORY.id,
  category_ids: CATEGORIES.map(c => c.id),
  author: AUTHOR,
  category: QURANIC_CATEGORY,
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

// 2. Prepend article to src/lib/staticArticlesData.ts
const dataPath = path.resolve("src/lib/staticArticlesData.ts");
let dataContent = fs.readFileSync(dataPath, "utf-8");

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

// 3. Update src/lib/allArticlesNav.ts
const navPath = path.resolve("src/lib/allArticlesNav.ts");
let navContent = fs.readFileSync(navPath, "utf-8");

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

console.log("🎉 All updates complete!");

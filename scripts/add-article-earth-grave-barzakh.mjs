import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "d91e5b2c-4f8a-47d3-9a61-557400099100";
const SLUG = "earth-grave-barzakh-resurrection-quran";
const TITLE_BN =
  "পৃথিবীই সবার জন্য সামগ্রিক ‘কবর’, বারজাখ এবং পুনরুত্থান (হাশর): কুরআনের দৃষ্টিভঙ্গি";
const TITLE_EN =
  "The Earth as Humanity's Collective Grave, Barzakh, and Resurrection (Hashr): A Quranic Perspective";
const EXCERPT_BN =
  "পবিত্র কুরআনে ‘কবর’, মৃত্যুর পরবর্তী অন্তর্বর্তীকালীন জগত ‘বারজাখ’, পুনরুত্থান (বা'ছ) এবং মহা-সমাবেশ (হাশর)-এর ভাষা ও রুট শব্দ বিশ্লেষণ: সূরা ত্বা-হা (২০:৫৫), আল-মুরসালাত (৭৭:২৫-২৬), আল-মুমিনুন (২৩:১০০), আল-ইনফিতার (৮২:৪), আয-যিলযাল (৯৯:১-২), ক্বাফ (৫০:৪, ৪৪), আল-বাকারাহ (২:১৪৮) ও আত-তাগাবুন (৬৪:৭)-এর আলোকে সমগ্র পৃথিবীর সামগ্রিক কবরসত্তা।";
const EXCERPT_EN =
  "A linguistic and root-word study of the Quran's presentation of the grave, Barzakh, Ba'th (resurrection), and Hashr (gathering) across Surah Taha (20:55), Al-Mursalat (77:25-26), Al-Mu'minun (23:100), Al-Infitar (82:4), Az-Zalzalah (99:1-2), Qaf (50:4, 44), Al-Baqarah (2:148), and At-Taghabun (64:7)—showing how the entire Earth serves as humanity's collective resting place.";

const NOW_ISO = new Date().toISOString();
const READING_TIME_MINUTES = 7;

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "কবর",
  "বারজাখ",
  "পুনরুত্থান",
  "হাশর",
  "রুট বিশ্লেষণ",
  "সূরা ত্বা-হা ২০:৫৫",
  "আলম এম.",
  "কুরআন অন্বেষা",
];

const AUTHOR = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn:
    "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en:
    "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp",
  avatar_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp",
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
  show_in_menu: true,
};

const RESEARCH_CATEGORY = {
  id: "e5a19d08-41fb-489d-905e-88c9f52a71b2",
  name_bn: "গবেষণা",
  name_en: "Research",
  slug: "research",
  description_bn:
    "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
  description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
  sort_order: 4,
  is_restricted: false,
  show_in_menu: true,
};

const CATEGORIES = [QURANIC_CATEGORY, RESEARCH_CATEGORY];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      কুরআনিক গবেষণা ও শব্দমূল বিশ্লেষণ
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      কবর • বারজাখ • বা'ছ • হাশর
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    মানবজীবনের একটি অনিবার্য সত্য হলো মৃত্যু। পবিত্র কুরআনে বারবার স্মরণ করিয়ে দেওয়া হয়েছে যে, প্রতিটি প্রাণকেই মৃত্যুর স্বাদ গ্রহণ করতে হবে। মৃত্যুর পর মানুষের দেহকে সাধারণত মাটিতে সমাহিত করা হয়। তবে পৃথিবীর সব মানুষের ক্ষেত্রে প্রচলিত অর্থে মাটির কবর তৈরি হয় না; কেউ আগুনে ভস্মীভূত হয়, কেউ সমুদ্রের অতল গহ্বরে হারিয়ে যায়, আবার কারও দেহ প্রকৃতির নানা উপাদানে বিলীন হয়ে যায়। এমতাবস্থায়, পবিত্র কুরআনে ‘কবর’, মৃত্যুর পরবর্তী ‘বারজাখ’ জগত এবং চূড়ান্ত পুনরুত্থান বা ‘হাশর’-কে যেভাবে উপস্থাপন করা হয়েছে, তা গভীরভাবে বিশ্লেষণ করলে স্পষ্ট হয় যে—সমগ্র পৃথিবীই সমগ্র মানবজাতির জন্য একটি সামগ্রিক কবর।
  </p>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      মানুষের সৃষ্টি ও প্রত্যাবর্তনের মূল কেন্দ্র এই পৃথিবী
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনের বর্ণনা অনুযায়ী, মানুষের অস্তিত্বের সূচনা এবং সমাপ্তি—উভয়ই এই পৃথিবীর সাথে ওতপ্রোতভাবে জড়িত। মানুষ পৃথিবীর উপাদান থেকেই সৃষ্ট এবং মৃত্যুর পর সে পুনরায় এই পৃথিবীর বুকেই ফিরে যায়—তা যে প্রক্রিয়ায়ই হোক না কেন। মহান আল্লাহ বলেন:
  </p>

  <!-- Ayah 20:55 Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/20-taha/55" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা ত্বা-হা (আয়াত ৫৫) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">
        Taha 20:55
      </span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      مِنْهَا خَلَقْنَاكُمْ وَفِيهَا نُعِيدُكُمْ وَمِنْهَا نُخْرِجُكُمْ تَارَةً أُخْرَىٰ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Minha khalaqnakum wa fiha nu'idukum wa minha nukhrijukum taratan ukhra.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “এই মাটি (পৃথিবী) থেকেই আমি তোমাদেরকে সৃষ্টি করেছি, এতেই তোমাদেরকে ফিরিয়ে দেব এবং এর থেকেই তোমাদেরকে পুনরায় বের করে আনব।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/20-taha/55" class="text-primary font-medium hover:underline">সূরা ত্বা-হা, ২০:৫৫</a>
      </footer>
    </blockquote>

    <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
      <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
      <p class="text-foreground/90 leading-relaxed">
        এখানে <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">نُعِيدُكُمْ</span> (<em class="font-medium">nu'idukum</em> — আমরা তোমাদের ফিরিয়ে দেব) শব্দটির মূল রুট হলো <a href="/dictionary/adin-ewd" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ع - و - د</span> (আইন - ওয়াও - দাল)</a>, যার অর্থ কোনো কিছুর মূল উৎসে প্রত্যাবর্তন করা বা পুনরায় ফিরে যাওয়া। অর্থাৎ, মানুষের দেহ মাটিতে দাফন করা হোক কিংবা পুড়িয়ে বা ভাসিয়ে প্রকৃতিতে মিশিয়ে দেওয়া হোক, তার মূল উপাদান এই পৃথিবীর বুকেই প্রত্যাবর্তন করে।
      </p>
    </div>
  </div>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      জীবিত ও মৃত সবার ধারণকারী এই পৃথিবী
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    পৃথিবীকে আল্লাহ তাআলা এমনভাবে সৃষ্টি করেছেন যে, এটি কেবল জীবিত মানুষের বসবাসের স্থান নয়, বরং সমস্ত মৃত মানুষের দেহাবশেষ ধারণ করার এক বিশাল আধার। পবিত্র কুরআনে পৃথিবীর এই বৈশিষ্ট্যকে সরাসরি উল্লেখ করা হয়েছে:
  </p>

  <!-- Ayah 77:25-26 Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <div class="flex flex-wrap items-center gap-2">
        <a href="/surah/77-al-mursalat/25" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সূরা আল-মুরসালাত (আয়াত ২৫-২৬) ↗
        </a>
        <a href="/surah/77-al-mursalat/26" class="text-xs font-sans text-primary hover:underline">আয়াত ২৬</a>
      </div>
      <span class="text-xs text-muted-foreground font-mono">
        Al-Mursalat 77:25-26
      </span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      أَلَمْ نَجْعَلِ الْأَرْضَ كِفَاتًا ﴿٢٥﴾ أَحْيَاءً وَأَمْوَاتًا ﴿٢٦﴾
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Alam naj'alil-arda kifata (25) Ahya'an wa amwata (26).
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “আমি কি পৃথিবীকে ধারণকারী (মিলনস্থল) বানাইনি— (২৫) জীবিতদের জন্য এবং মৃতদের জন্য? (২৬)”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/77-al-mursalat/25" class="text-primary font-medium hover:underline">সূরা আল-মুরসালাত, ৭৭:২৫–২৬</a>
      </footer>
    </blockquote>

    <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
      <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
      <p class="text-foreground/90 leading-relaxed">
        আয়াতে ব্যবহৃত <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">كِفَاتًا</span> (<em class="font-medium">kifata</em>) শব্দটির মূল রুট হলো <a href="/dictionary/kifatan-kft" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ك - ف - ت</span> (কাফ - ফা - তা)</a>। এর মৌলিক অর্থ হলো কোনো কিছুকে নিজের ভেতরে গুটিয়ে নেওয়া, একত্র করা বা ধারণ করা। পৃথিবীর কোনো প্রান্তে, মাটির নিচে, পানির তলদেশে কিংবা বায়ুমণ্ডলে যেখানেই মৃত মানুষের দেহের শেষ কণাটুকু মিশে থাকুক না কেন, পুরো পৃথিবীটাই সামগ্রিকভাবে তাদের ধারণকারী বা কবর হিসেবে কাজ করে।
      </p>
    </div>
  </div>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৩</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      মৃত্যু পরবর্তী অন্তর্বর্তীকালীন জগত: ‘বারজাখ’
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    প্রচলিত কবর থাকুক বা না থাকুক, মৃত্যুর মুহূর্ত থেকেই প্রতিটি মানুষ এক অদৃশ্য অন্তর্বর্তীকালীন জগতে প্রবেশ করে, যাকে কুরআনে ‘বারজাখ’ বলা হয়েছে। কিয়ামত বা পুনরুত্থান দিবস সংঘটিত হওয়ার আগ পর্যন্ত এই স্তরটি বিদ্যমান থাকে। কুরআনে ইরশাদ হয়েছে:
  </p>

  <!-- Ayah 23:100 Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/23-al-muminun/100" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আল-মুমিনুন (আয়াত ১০০) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">
        Al-Mu'minun 23:100
      </span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      لَعَلِّي أَعْمَلُ صَالِحًا فِيمَا تَرَكْتُ ۚ كَلَّا ۚ إِنَّهَا كَلِمَةٌ هُوَ قَائِلُهَا ۖ وَمِن وَرَائِهِم بَرْزَخٌ إِلَىٰ يَوْمِ يُبْعَثُونَ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> La'alli a'malu salihan fima taraktu, kalla, innaha kalimatun huwa qa'iluha, wa min wara'ihim barzakhun ila yawmi yub'athun.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “যাতে আমি যে (দুনিয়া) ছেড়ে এসেছি তাতে সৎকর্ম করতে পারি। কখনোই নয়! এটি তো একটি কথামাত্র যা সে বলছে। আর তাদের সামনে পুনরুত্থান দিবস পর্যন্ত একটি পর্দা বা অন্তরাল (বারজাখ) থাকবে।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/23-al-muminun/100" class="text-primary font-medium hover:underline">সূরা আল-মুমিনুন, ২৩:১০০</a>
      </footer>
    </blockquote>

    <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
      <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
      <p class="text-foreground/90 leading-relaxed">
        এখানে <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">بَرْزَخٌ</span> (<em class="font-medium">barzakhun</em>) শব্দটির মূল রুট হলো চার অক্ষরবিশিষ্ট <span class="font-arabic font-semibold text-base" dir="rtl" lang="ar">ب - ر - ز - خ</span> (বা - রা - যা - খা), যার অর্থ দুটি ভিন্ন বস্তু বা জগতের মধ্যবর্তী অদৃশ্য দেয়াল, বাধা বা ব্যবধান। মানুষ পৃথিবীর যেখানেই ও যেভাবেই মৃত্যুবরণ করুক না কেন, পুনরুত্থান দিবস পর্যন্ত এই বারজাখের অন্তরালে অবস্থান করা সবার জন্য অপরিবর্তনীয়।
      </p>
    </div>
  </div>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৪</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কবর উন্মোচিত হওয়া ও পৃথিবীর বোঝা বের করে দেওয়া
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কিয়ামতের দিন যখন সমস্ত মানুষকে পুনরুত্থিত করা হবে, তখন পৃথিবী তার ভেতরে ও ওপরে লুকিয়ে থাকা সমস্ত মানুষের অস্তিত্ব ফিরিয়ে দেবে। কুরআনে এই ঘটনাকে কোথাও ‘কবরসমূহ উন্মোচিত হওয়া’ এবং কোথাও ‘পৃথিবীর বোঝা বের করে দেওয়া’ হিসেবে বর্ণনা করা হয়েছে:
  </p>

  <div class="space-y-5">
    <!-- Ayah 82:4 Card -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/82-al-infitar/4" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সূরা আল-ইনফিতার (আয়াত ৪) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">
          Al-Infitar 82:4
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        وَإِذَا الْقُبُورُ بُعْثِرَتْ
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Wa idhal-quburu bu'thirat.
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “আর যখন কবরসমূহ উন্মোচিত (উল্টেপাল্টে দেওয়া) হবে।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/82-al-infitar/4" class="text-primary font-medium hover:underline">সূরা আল-ইনফিতার, ৮২:৪</a>
        </footer>
      </blockquote>

      <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-2.5 text-sm sm:text-base">
        <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
        <ul class="space-y-2 list-none pl-0">
          <li class="leading-relaxed">
            <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">الْقُبُورُ</span> (<em class="font-medium">al-quburu</em>): এর মূল রুট <a href="/dictionary/l-quburi-qbr" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ق - ب - ر</span> (ক্বাফ - বা - রা)</a>, যার অর্থ কোনো কিছুকে ঢেকে রাখা, আবদ্ধ করা বা সমাহিত করা।
          </li>
          <li class="leading-relaxed">
            <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">بُعْثِرَتْ</span> (<em class="font-medium">bu'thirat</em>): এর মূল রুট <a href="/dictionary/buthirat-betvr" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ب - ع - ث - ر</span> (বা - আইন - ছা - রা)</a>, যার অর্থ ভেতরের লুকানো জিনিসকে উল্টেপাল্টে বাইরে ছড়িয়ে দেওয়া বা উন্মোচিত করা।
          </li>
        </ul>
      </div>
    </div>

    <!-- Ayah 99:1-2 Card -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <div class="flex flex-wrap items-center gap-2">
          <a href="/surah/99-az-zalzalah/1" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
            সূরা আয-যিলযাল (আয়াত ১-২) ↗
          </a>
          <a href="/surah/99-az-zalzalah/2" class="text-xs font-sans text-primary hover:underline">আয়াত ২</a>
        </div>
        <span class="text-xs text-muted-foreground font-mono">
          Az-Zalzalah 99:1-2
        </span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ﴿١﴾ وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ﴿٢﴾
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Idha zulzilatil-ardu zilzalaha (1) Wa akhrajatil-ardu athqalaha (2).
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “যখন পৃথিবী তার কম্পনে প্রকম্পিত হবে, (১) এবং পৃথিবী তার ভেতরের বোঝাসমূহ বের করে দেবে। (২)”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/99-az-zalzalah/1" class="text-primary font-medium hover:underline">সূরা আয-যিলযাল, ৯৯:১–২</a>
        </footer>
      </blockquote>

      <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
        <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
        <p class="text-foreground/90 leading-relaxed">
          এখানে <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">أَثْقَالَهَا</span> (<em class="font-medium">athqalaha</em> — তার বোঝাসমূহ) শব্দটির মূল রুট হলো <a href="/dictionary/mithqala-tvql" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ث - ق - ل</span> (ছা - ক্বাফ - লাম)</a>, যার অর্থ ভারী বস্তু বা আমানত। এই দুটি আয়াতকে পাশাপাশি রাখলে বিষয়টি পরিষ্কার হয়ে যায় যে, পৃথিবী তার বুকে আমানত হিসেবে ধারণ করা সমস্ত মৃত মানুষের দেহাবশেষকেই ‘বোঝা’ হিসেবে বের করে দেবে। সুতরাং, পৃথিবীই হলো সবার সামগ্রিক কবর।
        </p>
      </div>
    </div>
  </div>
</section>

<!-- Section 5 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৫</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      পুনরুত্থান (বা'ছ) ও মহা-সমাবেশ (হাশর): যেকোনো স্থান থেকে একত্রকরণ
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    যাদের প্রচলিত অর্থে কোনো কবর নেই, যাদের দেহ ক্ষয় হয়ে মাটি, পানি বা বাতাসের সাথে মিশে গেছে, তাদের পুনরুত্থান (বা'ছ) এবং একত্রিতকরণ (হাশর) সম্পর্কে কুরআনে সুস্পষ্ট ঘোষণা রয়েছে। মানুষ যেখানেই বিলীন হয়ে যাক না কেন, আল্লাহর জ্ঞান ও ক্ষমতার বাইরে কিছুই থাকে না:
  </p>

  <div class="space-y-5">
    <!-- Ayah 50:4 Card -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/50-qaf/4" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সূরা ক্বাফ (আয়াত ৪) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Qaf 50:4</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        قَدْ عَلِمْنَا مَا تَنقُصُ الْأَرْضُ مِنْهُمْ ۖ وَعِندَنَا كِتَابٌ حَفِيظٌ
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Qad 'alimna ma tanqusul-ardu minhum, wa 'indana kitabun hafidh.
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “মাটি (পৃথিবী) তাদের (দেহের) কতটুকু অংশ ক্ষয় করে তা আমি অবশ্যই জানি এবং আমার কাছে রয়েছে সংরক্ষিত কিতাব।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/50-qaf/4" class="text-primary font-medium hover:underline">সূরা ক্বাফ, ৫০:৪</a>
        </footer>
      </blockquote>

      <div class="rounded-xl bg-muted/40 border-l-4 border-primary p-4 space-y-1.5 text-sm sm:text-base">
        <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
        <p class="text-foreground/90 leading-relaxed">
          এখানে <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">تَنقُصُ</span> (<em class="font-medium">tanqusu</em> — ক্ষয় করে বা কমিয়ে দেয়) শব্দটির রুট <a href="/dictionary/wanaqsin-nqsv" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ن - ق - ص</span> (নুন - ক্বাফ - ছোয়াদ)</a>, যার অর্থ কোনো কিছুর অংশবিশেষ ক্ষয় হয়ে কমে যাওয়া বা মিশে যাওয়া। অর্থাৎ দেহ মাটিতে মিশে নিঃশেষ হয়ে গেলেও তার পূর্ণ হিসাব আল্লাহর সংরক্ষণে থাকে।
        </p>
      </div>
    </div>

    <!-- Ayah 2:148 Card -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/2-al-baqarah/148" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সূরা আল-বাকারাহ (আয়াত ১৪৮) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Al-Baqarah 2:148</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Ayna ma takunu ya'ti bikumullahu jami'a, innallaha 'ala kulli shay'in qadir.
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “তোমরা যেখানেই থাকো না কেন, আল্লাহ তোমাদের সবাইকে একত্র করবেন। নিশ্চয়ই আল্লাহ সবকিছুর ওপর সর্বশক্তিমান।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/2-al-baqarah/148" class="text-primary font-medium hover:underline">সূরা আল-বাকারাহ, ২:১৪৮</a>
        </footer>
      </blockquote>
    </div>

    <!-- Ayah 50:44 Card -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/50-qaf/44" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সূরা ক্বাফ (আয়াত ৪৪) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Qaf 50:44</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        يَوْمَ تَشَقَّقُ الْأَرْضُ عَنْهُمْ سِرَاعًا ۚ ذَٰلِكَ حَشْرٌ عَلَيْنَا يَسِيرٌ
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Yawma tashaqqaqul-ardu 'anhum sira'a, dhalika hashrun 'alayna yasir.
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “যেদিন পৃথিবী বিদীর্ণ হয়ে যাবে এবং মানুষ দ্রুতবেগে বেরিয়ে আসবে; এই সমবেত করা (হাশর) আমার জন্য খুবই সহজ।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/50-qaf/44" class="text-primary font-medium hover:underline">সূরা ক্বাফ, ৫০:৪৪</a>
        </footer>
      </blockquote>

      <div class="rounded-xl bg-muted/40 border-l-4 border-primary p-4 space-y-2.5 text-sm sm:text-base">
        <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
        <ul class="space-y-2 list-none pl-0">
          <li class="leading-relaxed">
            <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">تَشَقَّقُ</span> (<em class="font-medium">tashaqqaqu</em> — বিদীর্ণ হবে): এর মূল রুট <a href="/dictionary/shiqaqin-sxqq" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ش - ق - ق</span> (শীন - ক্বাফ - ক্বাফ)</a>, যার অর্থ ফেটে যাওয়া বা উন্মুক্ত হওয়া। অর্থাৎ কেবল নির্দিষ্ট কিছু কবর নয়, বরং সমগ্র পৃথিবীই বিদীর্ণ হয়ে সমস্ত মানুষকে বের করে দেবে।
          </li>
          <li class="leading-relaxed">
            <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">حَشْرٌ</span> (<em class="font-medium">hashrun</em> — সমবেত করা): এর মূল রুট <a href="/dictionary/tuhsharuna-hxsxr" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ح - ش - ر</span> (হা - শীন - রা)</a>, যার মৌলিক অর্থ ছড়িয়ে-ছিটিয়ে থাকা বস্তু বা প্রাণীদের এক জায়গায় জড়ো করা বা সমবেত করা। পৃথিবীর নানা প্রান্তে ছড়িয়ে থাকা মানুষের দেহকণাগুলোকে পুনর্গঠন করে এক স্থানে সমবেত করার নামই ‘হাশর’।
          </li>
        </ul>
      </div>
    </div>

    <!-- Ayah 64:7 Card -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/64-at-taghabun/7" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সূরা আত-তাগাবুন (আয়াত ৭) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">At-Taghabun 64:7</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        زَعَمَ الَّذِينَ كَفَرُوا أَن لَّن يُبْعَثُوا ۚ قُلْ بَلَىٰ وَرَبِّي لَتُبْعَثُنَّ ثُمَّ لَتُنَبَّؤُنَّ بِمَا عَمِلْتُمْ ۚ وَذَٰلِكَ عَلَى اللَّهِ يَسِيرٌ
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Za'amal-ladhina kafaru an lan yub'athu, qul bala wa rabbi latub'athunna thumma latunabba'unna bima 'amiltum, wa dhalika 'alallahi yasir.
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “কাফিররা ধারণা করে যে, তাদেরকে কখনোই পুনরুত্থিত করা হবে না। বলুন, ‘অবশ্যই, আমার প্রতিপালকের শপথ! তোমাদেরকে অবশ্যই পুনরুত্থিত করা হবে, অতঃপর তোমরা যা করতে সে সম্পর্কে তোমাদেরকে অবহিত করা হবে।’ আর এটি আল্লাহর পক্ষে খুবই সহজ।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/64-at-taghabun/7" class="text-primary font-medium hover:underline">সূরা আত-তাগাবুন, ৬৪:৭</a>
        </footer>
      </blockquote>

      <div class="rounded-xl bg-muted/40 border-l-4 border-primary p-4 space-y-1.5 text-sm sm:text-base">
        <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">শব্দ ও রুট বিশ্লেষণ</div>
        <p class="text-foreground/90 leading-relaxed">
          এখানে <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">يُبْعَثُوا</span> (<em class="font-medium">yub'athu</em>) এবং <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">لَتُبْعَثُنَّ</span> (<em class="font-medium">latub'athunna</em>) শব্দগুলোর মূল রুট হলো <a href="/dictionary/yubathuna-betv" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ب - ع - ث</span> (বা - আইন - ছা)</a>, যার অর্থ ঘুমন্ত বা মৃত অবস্থায় থাকা কাউকে জাগিয়ে তোলা, পুনরুজ্জীবিত করা বা প্রেরণ করা।
        </p>
      </div>
    </div>
  </div>
</section>

<!-- Conclusion -->
<section class="space-y-5 pt-2">
  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      উপসংহার
    </h2>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      পবিত্র কুরআনের আলোকে এটা সুস্পষ্ট যে, ‘কবর’ কেবল মাটি খুঁড়ে তৈরি করা কোনো নির্দিষ্ট গর্তের নাম নয়; বরং সমগ্র পৃথিবীই মানবজাতির সৃষ্টি, বসবাস এবং মৃত্যুর পরবর্তী আশ্রয়ের সামগ্রিক কবর। মৃত্যুর পর দেহ মাটির নিচে থাকুক কিংবা প্রকৃতির অন্য কোনো উপাদানে মিশে যাক, প্রতিটি মানুষই পুনরুত্থান দিবস পর্যন্ত ‘বারজাখ’-এর অন্তরালে অবস্থান করে। আর চূড়ান্ত দিনে এই পৃথিবীই বিদীর্ণ হয়ে আল্লাহর নির্দেশে তার বুকে ধারণ করা সমস্ত মানুষকে ফিরিয়ে দেবে, যার মাধ্যমে সংঘটিত হবে মহা-পুনরুত্থান (বা'ছ) এবং মহা-সমাবেশ (হাশর)।
    </p>
  </div>
</section>

<!-- Referenced Ayahs Hub -->
<section class="space-y-4 pt-4 border-t border-border/70">
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <h3 class="text-lg font-bold font-sans text-foreground">
      নিবন্ধে উল্লিখিত কুরআনিক আয়াত ও শব্দমূলসমূহ
    </h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base list-none pl-0">
      <li><a href="/surah/20-taha/55" class="text-primary font-medium hover:underline">১. সূরা ত্বা-হা ২০:৫৫</a> — পৃথিবী থেকেই সৃষ্টি ও প্রত্যাবর্তন</li>
      <li><a href="/surah/77-al-mursalat/25" class="text-primary font-medium hover:underline">২. সূরা আল-মুরসালাত ৭৭:২৫–২৬</a> — জীবিত ও মৃতের ধারণকারী পৃথিবী</li>
      <li><a href="/surah/23-al-muminun/100" class="text-primary font-medium hover:underline">৩. সূরা আল-মুমিনুন ২৩:১০০</a> — পুনরুত্থান পর্যন্ত বারজাখ</li>
      <li><a href="/surah/82-al-infitar/4" class="text-primary font-medium hover:underline">৪. সূরা আল-ইনফিতার ৮২:৪</a> — কবরসমূহ উন্মোচিত হওয়া</li>
      <li><a href="/surah/99-az-zalzalah/1" class="text-primary font-medium hover:underline">৫. সূরা আয-যিলযাল ৯৯:১–২</a> — পৃথিবীর ভেতরের বোঝা বের করে দেওয়া</li>
      <li><a href="/surah/50-qaf/4" class="text-primary font-medium hover:underline">৬. সূরা ক্বাফ ৫০:৪</a> — সংরক্ষিত কিতাবে দেহকণার হিসাব</li>
      <li><a href="/surah/2-al-baqarah/148" class="text-primary font-medium hover:underline">৭. সূরা আল-বাকারাহ ২:১৪৮</a> — যেকোনো স্থান থেকে একত্রকরণ</li>
      <li><a href="/surah/50-qaf/44" class="text-primary font-medium hover:underline">৮. সূরা ক্বাফ ৫০:৪৪</a> — পৃথিবী বিদীর্ণ হয়ে মহা-সমাবেশ (হাশর)</li>
      <li><a href="/surah/64-at-taghabun/7" class="text-primary font-medium hover:underline">৯. সূরা আত-তাগাবুন ৬৪:৭</a> — নিশ্চিত পুনরুত্থান (বা'ছ)</li>
    </ul>
  </div>
</section>

</div>`;

const CONTENT_EN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      Quranic Research &amp; Root Analysis
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      Grave • Barzakh • Ba'th • Hashr
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    An unavoidable certainty of human existence is death. The Holy Quran repeatedly reminds us that every living soul shall taste death. After passing, human bodies are conventionally laid to rest in the earth. Yet not everyone receives a traditional earthen grave—some are cremated in fire, some vanish into the ocean depths, and others dissolve into diverse elements of nature. When we closely examine how the Quran presents the “grave” (Qabr), the intermediate post-mortem realm of “Barzakh,” and the final Resurrection (“Hashr”), a clear truth emerges: the entire Earth itself serves as the collective grave for all humanity.
  </p>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">1</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      The Earth as the Primary Origin and Return Point of Humanity
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    According to the Quran, both the beginning and conclusion of physical human existence are inseparably bound to this Earth. Humans are created from terrestrial elements and return to this same Earth after death—regardless of the process by which dissolution occurs. Almighty Allah declares:
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/20-taha/55" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Surah Taha (20:55) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Taha 20:55</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      مِنْهَا خَلَقْنَاكُمْ وَفِيهَا نُعِيدُكُمْ وَمِنْهَا نُخْرِجُكُمْ تَارَةً أُخْرَىٰ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Minha khalaqnakum wa fiha nu'idukum wa minha nukhrijukum taratan ukhra.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “From the earth We created you, and into it We will return you, and from it We will bring you forth another time.”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/20-taha/55" class="text-primary font-medium hover:underline">Surah Taha, 20:55</a>
      </footer>
    </blockquote>

    <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
      <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">Word &amp; Root Analysis</div>
      <p class="text-foreground/90 leading-relaxed">
        The word <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">نُعِيدُكُمْ</span> (<em class="font-medium">nu'idukum</em> — We return you) derives from the triliteral root <a href="/dictionary/adin-ewd" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ع - و - د</span> ('Ayn - Waw - Dal)</a>, meaning to return to one's original source. Whether buried in soil, cremated, or scattered across water, every human body returns to the terrestrial system.
      </p>
    </div>
  </div>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">2</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      The Earth as a Receptacle for Both the Living and the Dead
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    Allah designed the Earth not only as a dwelling for the living, but as a comprehensive container enclosing the remains of all the dead. The Quran states this characteristic directly:
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/77-al-mursalat/25" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Surah Al-Mursalat (77:25-26) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Al-Mursalat 77:25-26</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      أَلَمْ نَجْعَلِ الْأَرْضَ كِفَاتًا ﴿٢٥﴾ أَحْيَاءً وَأَمْوَاتًا ﴿٢٦﴾
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Alam naj'alil-arda kifata (25) Ahya'an wa amwata (26).
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “Have We not made the earth a container (gathering receptacle) — (25) for the living and the dead? (26)”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/77-al-mursalat/25" class="text-primary font-medium hover:underline">Surah Al-Mursalat, 77:25–26</a>
      </footer>
    </blockquote>

    <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
      <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">Word &amp; Root Analysis</div>
      <p class="text-foreground/90 leading-relaxed">
        The word <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">كِفَاتًا</span> (<em class="font-medium">kifata</em>) comes from the root <a href="/dictionary/kifatan-kft" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ك - ف - ت</span> (Kaf - Fa - Ta)</a>, meaning to fold inward, gather together, or enclose. Wherever the final particles of a deceased body rest—underground, beneath oceans, or within the atmosphere—the planet as a whole functions collectively as their container or grave.
      </p>
    </div>
  </div>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">3</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      The Intermediate Realm After Death: ‘Barzakh’
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    Whether one has a physical grave or not, from the moment of death every person enters an unseen intermediate stage termed “Barzakh” in the Quran, enduring until the Day of Resurrection:
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/23-al-muminun/100" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Surah Al-Mu'minun (23:100) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Al-Mu'minun 23:100</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      لَعَلِّي أَعْمَلُ صَالِحًا فِيمَا تَرَكْتُ ۚ كَلَّا ۚ إِنَّهَا كَلِمَةٌ هُوَ قَائِلُهَا ۖ وَمِن وَرَائِهِم بَرْزَخٌ إِلَىٰ يَوْمِ يُبْعَثُونَ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> La'alli a'malu salihan fima taraktu, kalla, innaha kalimatun huwa qa'iluha, wa min wara'ihim barzakhun ila yawmi yub'athun.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “So that I might do righteousness in that which I left behind.” No! It is only a word he speaks; and behind them is a barrier (Barzakh) until the Day they are resurrected.”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — <a href="/surah/23-al-muminun/100" class="text-primary font-medium hover:underline">Surah Al-Mu'minun, 23:100</a>
      </footer>
    </blockquote>

    <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
      <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">Word &amp; Root Analysis</div>
      <p class="text-foreground/90 leading-relaxed">
        Here <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">بَرْزَخٌ</span> (<em class="font-medium">barzakhun</em>) stems from the quadriliteral root <span class="font-arabic font-semibold text-base" dir="rtl" lang="ar">ب - ر - ز - خ</span> (Ba - Ra - Zay - Kha), signifying an invisible partition, barrier, or boundary between two realms. Regardless of how or where death occurs on Earth, remaining behind Barzakh until Resurrection is universal.
      </p>
    </div>
  </div>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">4</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Graves Turned Inside Out and the Earth Discharging Its Burdens
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    On the Day of Judgment, when humanity is resurrected, the Earth will yield up the existence of all people held within and upon it. The Quran describes this both as the “upturning of graves” and as the “earth discharging its burdens”:
  </p>

  <div class="space-y-5">
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/82-al-infitar/4" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          Surah Al-Infitar (82:4) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Al-Infitar 82:4</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        وَإِذَا الْقُبُورُ بُعْثِرَتْ
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Wa idhal-quburu bu'thirat.
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “And when the graves are overturned (laid bare).”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/82-al-infitar/4" class="text-primary font-medium hover:underline">Surah Al-Infitar, 82:4</a>
        </footer>
      </blockquote>

      <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-2 text-sm sm:text-base">
        <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">Word &amp; Root Analysis</div>
        <ul class="space-y-1.5 list-none pl-0">
          <li>
            <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">الْقُبُورُ</span> (<em class="font-medium">al-quburu</em>): From <a href="/dictionary/l-quburi-qbr" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ق - ب - ر</span> (Qaf - Ba - Ra)</a>, meaning to cover, enclose, or bury.
          </li>
          <li>
            <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">بُعْثِرَتْ</span> (<em class="font-medium">bu'thirat</em>): From <a href="/dictionary/buthirat-betvr" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ب - ع - ث - ر</span> (Ba - 'Ayn - Tha - Ra)</a>, meaning to turn inside out, scatter forth, and expose what was concealed.
          </li>
        </ul>
      </div>
    </div>

    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/99-az-zalzalah/1" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          Surah Az-Zalzalah (99:1-2) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Az-Zalzalah 99:1-2</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ﴿١﴾ وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ﴿٢﴾
      </p>

      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">Transliteration:</strong> Idha zulzilatil-ardu zilzalaha (1) Wa akhrajatil-ardu athqalaha (2).
      </div>

      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “When the earth is shaken with its final earthquake, (1) and the earth discharges its heavy burdens. (2)”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/99-az-zalzalah/1" class="text-primary font-medium hover:underline">Surah Az-Zalzalah, 99:1–2</a>
        </footer>
      </blockquote>

      <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 space-y-1.5 text-sm sm:text-base">
        <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">Word &amp; Root Analysis</div>
        <p class="text-foreground/90 leading-relaxed">
          The word <span class="font-arabic font-bold text-lg text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">أَثْقَالَهَا</span> (<em class="font-medium">athqalaha</em> — its burdens) comes from <a href="/dictionary/mithqala-tvql" class="text-primary font-semibold hover:underline"><span class="font-arabic text-base" dir="rtl" lang="ar">ث - ق - ل</span> (Tha - Qaf - Lam)</a>, denoting heavy loads or entrusted deposits. Placing these two verses side by side makes clear that what the Earth brings forth as its “burdens” are all the mortal remains entrusted to its bosom—establishing the entire Earth as humanity's collective grave.
        </p>
      </div>
    </div>
  </div>
</section>

<!-- Section 5 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">5</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Resurrection (Ba'th) and Grand Gathering (Hashr): Reassembly From Everywhere
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    For those with no marked grave—whose bodies dissolved into soil, water, or air—the Quran gives unmistakable assurance regarding their resurrection (Ba'th) and gathering (Hashr). Nothing dispersed anywhere escapes Allah's knowledge and power:
  </p>

  <div class="space-y-5">
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/50-qaf/4" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          Surah Qaf (50:4) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Qaf 50:4</span>
      </div>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        قَدْ عَلِمْنَا مَا تَنقُصُ الْأَرْضُ مِنْهُمْ ۖ وَعِندَنَا كِتَابٌ حَفِيظٌ
      </p>
      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “We already know what the earth diminishes of them, and with Us is a retaining record.”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/50-qaf/4" class="text-primary font-medium hover:underline">Surah Qaf, 50:4</a>
        </footer>
      </blockquote>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        The root of <span class="font-arabic font-semibold" dir="rtl" lang="ar">تَنقُصُ</span> is <a href="/dictionary/wanaqsin-nqsv" class="text-primary font-semibold hover:underline"><span class="font-arabic" dir="rtl" lang="ar">ن - ق - ص</span> (Nun - Qaf - Sad)</a>—diminution or erosion—meaning even completely dissolved elements remain accounted for in Allah's preserved record.
      </p>
    </div>

    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/2-al-baqarah/148" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          Surah Al-Baqarah (2:148) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Al-Baqarah 2:148</span>
      </div>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ
      </p>
      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “Wherever you may be, Allah will bring you all forth together. Indeed, Allah is over all things competent.”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/2-al-baqarah/148" class="text-primary font-medium hover:underline">Surah Al-Baqarah, 2:148</a>
        </footer>
      </blockquote>
    </div>

    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/50-qaf/44" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          Surah Qaf (50:44) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Qaf 50:44</span>
      </div>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        يَوْمَ تَشَقَّقُ الْأَرْضُ عَنْهُمْ سِرَاعًا ۚ ذَٰلِكَ حَشْرٌ عَلَيْنَا يَسِيرٌ
      </p>
      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “The Day the earth breaks away from them and they emerge swiftly; that is a gathering (Hashr) easy for Us.”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/50-qaf/44" class="text-primary font-medium hover:underline">Surah Qaf, 50:44</a>
        </footer>
      </blockquote>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        <span class="font-arabic font-semibold" dir="rtl" lang="ar">تَشَقَّقُ</span> (<a href="/dictionary/shiqaqin-sxqq" class="text-primary font-semibold hover:underline">ش - ق - ق</a>) signifies the entire Earth splitting open—not merely marked burial plots—while <span class="font-arabic font-semibold" dir="rtl" lang="ar">حَشْرٌ</span> (<a href="/dictionary/tuhsharuna-hxsxr" class="text-primary font-semibold hover:underline">ح - ش - ر</a>) means gathering scattered beings together from every corner.
      </p>
    </div>

    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/64-at-taghabun/7" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          Surah At-Taghabun (64:7) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">At-Taghabun 64:7</span>
      </div>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
        زَعَمَ الَّذِينَ كَفَرُوا أَن لَّن يُبْعَثُوا ۚ قُلْ بَلَىٰ وَرَبِّي لَتُبْعَثُنَّ ثُمَّ لَتُنَبَّؤُنَّ بِمَا عَمِلْتُمْ ۚ وَذَٰلِكَ عَلَى اللَّهِ يَسِيرٌ
      </p>
      <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “Those who disbelieve claim that they will never be resurrected. Say, ‘Yes, by my Lord, you will surely be resurrected; then you will surely be informed of what you did. And that, for Allah, is easy.’”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">
          — <a href="/surah/64-at-taghabun/7" class="text-primary font-medium hover:underline">Surah At-Taghabun, 64:7</a>
        </footer>
      </blockquote>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        Both <span class="font-arabic font-semibold" dir="rtl" lang="ar">يُبْعَثُوا</span> and <span class="font-arabic font-semibold" dir="rtl" lang="ar">لَتُبْعَثُنَّ</span> come from the root <a href="/dictionary/yubathuna-betv" class="text-primary font-semibold hover:underline"><span class="font-arabic" dir="rtl" lang="ar">ب - ع - ث</span> (Ba - 'Ayn - Tha)</a>, meaning to awaken, raise up from dormancy or death, and send forth.
      </p>
    </div>
  </div>
</section>

<!-- Conclusion -->
<section class="space-y-5 pt-2">
  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      Conclusion
    </h2>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      Viewed through the Holy Quran, a “grave” is not limited to a dug plot of soil; rather, the entire Earth serves as humanity's shared origin, habitat, and collective resting place after death. Whether buried underground or dispersed across the elements of nature, every human soul enters the intermediate veil of Barzakh until the Day of Resurrection. On that final Day, the Earth itself will split open at Allah's command and yield every soul entrusted to it—ushering in the Grand Resurrection (Ba'th) and Gathering (Hashr).
    </p>
  </div>
</section>

<!-- Referenced Ayahs Hub -->
<section class="space-y-4 pt-4 border-t border-border/70">
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <h3 class="text-lg font-bold font-sans text-foreground">
      Quranic Verses Referenced in This Article
    </h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base list-none pl-0">
      <li><a href="/surah/20-taha/55" class="text-primary font-medium hover:underline">1. Surah Taha 20:55</a> — Creation from and return to earth</li>
      <li><a href="/surah/77-al-mursalat/25" class="text-primary font-medium hover:underline">2. Surah Al-Mursalat 77:25–26</a> — Container for the living and dead</li>
      <li><a href="/surah/23-al-muminun/100" class="text-primary font-medium hover:underline">3. Surah Al-Mu'minun 23:100</a> — The barrier of Barzakh</li>
      <li><a href="/surah/82-al-infitar/4" class="text-primary font-medium hover:underline">4. Surah Al-Infitar 82:4</a> — Overturning of the graves</li>
      <li><a href="/surah/99-az-zalzalah/1" class="text-primary font-medium hover:underline">5. Surah Az-Zalzalah 99:1–2</a> — Earth discharging its burdens</li>
      <li><a href="/surah/50-qaf/4" class="text-primary font-medium hover:underline">6. Surah Qaf 50:4</a> — Record of what earth diminishes</li>
      <li><a href="/surah/2-al-baqarah/148" class="text-primary font-medium hover:underline">7. Surah Al-Baqarah 2:148</a> — Gathering from everywhere</li>
      <li><a href="/surah/50-qaf/44" class="text-primary font-medium hover:underline">8. Surah Qaf 50:44</a> — Earth splitting for Hashr</li>
      <li><a href="/surah/64-at-taghabun/7" class="text-primary font-medium hover:underline">9. Surah At-Taghabun 64:7</a> — Certainty of Ba'th (resurrection)</li>
    </ul>
  </div>
</section>

</div>`;

async function main() {
  console.log("Publishing rich-text article:", TITLE_BN);
  console.log("Canonical SEO Slug:", SLUG, `(${SLUG.length} chars)`);

  // 1. Update src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  const metaContent = fs.readFileSync(metaPath, "utf-8");

  if (metaContent.includes(SLUG) || metaContent.includes(ARTICLE_ID)) {
    console.log("Article already exists in staticArticlesMeta.ts, skipping meta insertion.");
  } else {
    const newMetaObj = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      excerpt_bn: EXCERPT_BN,
      excerpt_en: EXCERPT_EN,
      cover_image_url: `/og/articles/${SLUG}.png`,
      published: true,
      published_at: NOW_ISO,
      created_at: NOW_ISO,
      updated_at: NOW_ISO,
      reading_time_minutes: READING_TIME_MINUTES,
      views_count: 0,
      featured: false,
      author_id: AUTHOR.id,
      category_id: QURANIC_CATEGORY.id,
      category_ids: CATEGORIES.map((c) => c.id),
      tags: TAGS,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      author: AUTHOR,
    };

    const metaMatch = metaContent.match(
      /export const STATIC_ARTICLES_META(?::\s*StaticArticleMeta\[\])?\s*=\s*\[\r?\n/
    );
    if (!metaMatch || metaMatch.index === undefined) {
      throw new Error("Could not find STATIC_ARTICLES_META start");
    }
    const metaInsertEnd = metaMatch.index + metaMatch[0].length;
    const formattedMeta = JSON.stringify(newMetaObj, null, 2) + ",\n";
    fs.writeFileSync(
      metaPath,
      metaContent.slice(0, metaInsertEnd) + formattedMeta + metaContent.slice(metaInsertEnd),
      "utf-8"
    );
    console.log("Prepended article to src/lib/staticArticlesMeta.ts");
  }

  // 2. Update src/lib/staticArticlesData.ts
  const dataPath = path.resolve("src/lib/staticArticlesData.ts");
  const dataContent = fs.readFileSync(dataPath, "utf-8");

  if (dataContent.includes(SLUG) || dataContent.includes(ARTICLE_ID)) {
    console.log("Article already exists in staticArticlesData.ts, skipping data insertion.");
  } else {
    const newDataObj = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      excerpt_bn: EXCERPT_BN,
      excerpt_en: EXCERPT_EN,
      content_bn: CONTENT_BN,
      content_en: CONTENT_EN,
      cover_image_url: `/og/articles/${SLUG}.png`,
      published: true,
      published_at: NOW_ISO,
      created_at: NOW_ISO,
      updated_at: NOW_ISO,
      reading_time_minutes: READING_TIME_MINUTES,
      views_count: 0,
      featured: false,
      author_id: AUTHOR.id,
      category_id: QURANIC_CATEGORY.id,
      category_ids: CATEGORIES.map((c) => c.id),
      tags: TAGS,
      category: QURANIC_CATEGORY,
      categories: CATEGORIES,
      author: AUTHOR,
    };

    const dataMatch = dataContent.match(
      /export const STATIC_ARTICLES(?::\s*StaticArticleData\[\])?\s*=\s*\[\r?\n/
    );
    if (!dataMatch || dataMatch.index === undefined) {
      throw new Error("Could not find STATIC_ARTICLES start");
    }
    const dataInsertEnd = dataMatch.index + dataMatch[0].length;
    const formattedData = JSON.stringify(newDataObj, null, 2) + ",\n";
    fs.writeFileSync(
      dataPath,
      dataContent.slice(0, dataInsertEnd) + formattedData + dataContent.slice(dataInsertEnd),
      "utf-8"
    );
    console.log("Prepended article to src/lib/staticArticlesData.ts");
  }

  // 3. Update src/lib/allArticlesNav.ts
  const navPath = path.resolve("src/lib/allArticlesNav.ts");
  const navContent = fs.readFileSync(navPath, "utf-8");

  if (navContent.includes(SLUG) || navContent.includes(ARTICLE_ID)) {
    console.log("Article already exists in allArticlesNav.ts, skipping nav insertion.");
  } else {
    const newNavItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN,
      published_at: NOW_ISO,
      reading_time_minutes: READING_TIME_MINUTES,
      author_id: AUTHOR.id,
      author_name_bn: AUTHOR.name_bn,
      category_id: QURANIC_CATEGORY.id,
      category_name_bn: QURANIC_CATEGORY.name_bn,
      category_slug: QURANIC_CATEGORY.slug,
      categories: CATEGORIES.map((c) => ({
        id: c.id,
        name_bn: c.name_bn,
        name_en: c.name_en,
        slug: c.slug,
      })),
      tags: TAGS,
    };

    const navMatch = navContent.match(
      /export const ALL_ARTICLES_NAV(?::\s*ArticleNavItem\[\])?\s*=\s*\[\r?\n/
    );
    if (!navMatch || navMatch.index === undefined) {
      throw new Error("Could not find ALL_ARTICLES_NAV start");
    }
    const navInsertEnd = navMatch.index + navMatch[0].length;
    const formattedNav = JSON.stringify(newNavItem, null, 2) + ",\n";
    fs.writeFileSync(
      navPath,
      navContent.slice(0, navInsertEnd) + formattedNav + navContent.slice(navInsertEnd),
      "utf-8"
    );
    console.log("Prepended article to src/lib/allArticlesNav.ts");
  }

  // 4. Generate SQL file for Cloudflare D1 insertion
  const d1SqlPath = path.resolve("scripts/insert-article-earth-grave-barzakh.sql");
  const escapeSql = (str) => {
    if (str === null || str === undefined) return "NULL";
    return "'" + String(str).replace(/'/g, "''") + "'";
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
  ${escapeSql(CONTENT_EN)},
  ${escapeSql(`/og/articles/${SLUG}.png`)},
  1,
  ${escapeSql(NOW_ISO)},
  ${escapeSql(NOW_ISO)},
  ${escapeSql(NOW_ISO)},
  ${escapeSql(AUTHOR.id)},
  ${escapeSql(QURANIC_CATEGORY.id)},
  ${escapeSql(JSON.stringify(CATEGORIES.map((c) => c.id)))},
  0,
  ${READING_TIME_MINUTES},
  0,
  ${escapeSql(JSON.stringify(TAGS))}
);
`;

  fs.writeFileSync(d1SqlPath, sql, "utf-8");
  console.log("Generated D1 SQL file at:", d1SqlPath);

  // 5. Optional best-effort Supabase mirror (non-fatal if RLS requires authenticated session)
  try {
    const envPath = path.resolve(".env");
    const env = {};
    if (fs.existsSync(envPath)) {
      fs.readFileSync(envPath, "utf-8")
        .split(/\r?\n/)
        .forEach((line) => {
          const [k, ...v] = line.split("=");
          if (k && v.length) env[k.trim()] = v.join("=").trim().replace(/^["']|["']$/g, "");
        });
    }
    const sbUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
    const sbKey =
      env.SUPABASE_SERVICE_ROLE_KEY ||
      env.VITE_SUPABASE_PUBLISHABLE_KEY ||
      env.SUPABASE_PUBLISHABLE_KEY;
    if (sbUrl && sbKey) {
      const { createClient } = await import("@supabase/supabase-js");
      const sb = createClient(sbUrl, sbKey);
      const { error } = await sb.from("articles").upsert(
        {
          id: ARTICLE_ID,
          slug: SLUG,
          title_bn: TITLE_BN,
          title_en: TITLE_EN,
          excerpt_bn: EXCERPT_BN,
          excerpt_en: EXCERPT_EN,
          content_bn: CONTENT_BN,
          content_en: CONTENT_EN,
          cover_image_url: `/og/articles/${SLUG}.png`,
          published: true,
          published_at: NOW_ISO,
          created_at: NOW_ISO,
          updated_at: NOW_ISO,
          author_id: AUTHOR.id,
          category_id: QURANIC_CATEGORY.id,
          category_ids: CATEGORIES.map((c) => c.id),
          tags: TAGS,
          reading_time_minutes: READING_TIME_MINUTES,
        },
        { onConflict: "id" }
      );
      if (error) {
        console.log("Supabase mirror skipped/RLS:", error.message);
      } else {
        console.log("Mirrored article to Supabase PostgreSQL.");
      }
    }
  } catch (e) {
    console.log("Supabase mirror skipped:", e?.message || String(e));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

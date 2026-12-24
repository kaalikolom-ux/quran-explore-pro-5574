import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "f40a40c8-9b7d-4e3a-8c21-557400404001";
const SLUG = "surah-ghafir-40-40-eternal-punishment";
const TITLE_BN = "মন্দ কাজের প্রতিফল কি অনন্তকালীন হতে পারে?";
const TITLE_EN =
  "Can the Recompense for Evil Be Eternal? Surah Ghafir (40:40), Justice, and the Horizon of Hellfire in the Quran";
const EXCERPT_BN =
  "সূরা গাফির (৪০:৪০)-এর আলোকে জাহান্নামের স্থায়িত্ব, ন্যায়বিচার এবং কুরআনের সামগ্রিক বক্তব্যের নিরপেক্ষ ভাষাগত ও মূলধাতুভিত্তিক অনুসন্ধান: সূরা আন-নিসা (৪:৮২), আনআম (৬:১৬০), বাকারা (২:৮১-৮২), হুদ (১১:১০৬-১০৮), যুখরুফ (৪৩:৭৪-৭৭), জিন (৭২:২৩), বাইয়্যিনাহ (৯৮:৬) ও যুমার (৩৯:৫৩-৫৪)-এর তুলনামূলক পাঠ।";
const EXCERPT_EN =
  "A neutral linguistic and root-word examination of Surah Ghafir (40:40), divine justice, and the duration of Hellfire across An-Nisa (4:82, 4:14, 4:93), Al-An'am (6:160), Al-Baqarah (2:81-82), Hud (11:106-108), Az-Zukhruf (43:74-77), Al-Jinn (72:23), Al-Bayyinah (98:6), and Az-Zumar (39:53-54).";

const NOW_ISO = new Date().toISOString();
const READING_TIME_MINUTES = 12;

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সূরা গাফির ৪০:৪০",
  "জাহান্নাম",
  "খালিদুন",
  "আবাদান",
  "ন্যায়বিচার",
  "মূলধাতু বিশ্লেষণ",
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

const ayahLink = (surahSlug, ayah, label) =>
  `<a href="/surah/${surahSlug}/${ayah}" class="text-primary font-semibold underline decoration-[#d4af37]/60 underline-offset-4 hover:text-[#b88e58] transition-colors">${label}</a>`;

const dictLink = (slug, label) =>
  `<a href="/dictionary/${slug}" class="text-primary font-semibold hover:underline">${label}</a>`;

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Subtitle & Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      কুরআনিক গবেষণা ও শব্দমূল বিশ্লেষণ
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      <a href="/surah/40-ghafir/40" class="no-underline hover:underline">সূরা ৪০:৪০</a> • ন্যায়বিচার • <a href="/dictionary/khalidina-kxld" class="no-underline hover:underline">خ ل د</a>
    </span>
  </div>

  <p class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
    ${ayahLink("40-ghafir", 40, "সুরা ৪০:৪০")}-এর আলোকে জাহান্নামের স্থায়িত্ব, ন্যায়বিচার এবং কুরআনের সামগ্রিক বক্তব্য
  </p>

  <div class="rounded-xl bg-primary/5 border border-primary/25 p-4 sm:p-5 space-y-2">
    <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">মূল গবেষণার প্রশ্ন</div>
    <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
      কুরআন যদি ঘোষণা করে যে, কোনো মন্দ কাজের প্রতিফল তার সমপরিমাণের বেশি দেওয়া হবে না, তাহলে সেই কাজের জন্য একজন মানুষকে অনন্তকাল জাহান্নামে রাখা কীভাবে ন্যায়সংগত হয়?
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এ প্রশ্নের উত্তর খুঁজতে গিয়ে দুটি বিপরীত সিদ্ধান্তের কোনোটিই আগে থেকে গ্রহণ করা যাবে না:
  </p>

  <ul class="space-y-2 list-disc pl-5 text-base sm:text-lg text-foreground/90">
    <li>জাহান্নাম অবশ্যই অনন্তকাল স্থায়ী, তাই সব আয়াতকে সেই ধারণার সঙ্গে মেলাতে হবে।</li>
    <li>জাহান্নামের শাস্তি অবশ্যই একসময় শেষ হবে, তাই স্থায়িত্বের আয়াতগুলোকে সাময়িক অর্থে অনুবাদ করতে হবে।</li>
  </ul>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    দুটিই পূর্বনির্ধারিত সিদ্ধান্ত। আমাদের কাজ হলো আরবি শব্দের প্রকৃত ব্যবহার, বাক্যের গঠন, আয়াতের প্রসঙ্গ এবং কুরআনের অন্যান্য বক্তব্য একসঙ্গে পরীক্ষা করা।
  </p>
</div>

<!-- Criterion 4:82 Card -->
<section class="space-y-4">
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/4-an-nisa/82" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        গবেষণার প্রধান মানদণ্ড: সুরা আন-নিসা ৪:৮২ ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">An-Nisa 4:82</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Afala yatadabbaruna al-Qur'ana, wa law kana min 'indi ghayri Allahi lawajadu fihi ikhtilafan kathira.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা-গবেষণা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তাহলে তারা এর মধ্যে বহু অসংগতি পেত।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — ${ayahLink("4-an-nisa", 82, "সুরা আন-নিসা, ৪:৮২")}
      </footer>
    </blockquote>

    <p class="text-base sm:text-lg font-medium text-foreground/95 leading-relaxed">
      অতএব, কোনো আয়াতের এমন অনুবাদ বা ব্যাখ্যা গ্রহণযোগ্য নয়, যা অন্য আয়াতের বক্তব্যকে অস্বীকার করে।
    </p>
  </div>
</section>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      মূল ভিত্তি: <a href="/surah/40-ghafir/40" class="text-primary hover:underline">সুরা গাফির ৪০:৪০</a>
    </h2>
  </div>

  <!-- Ayah 40:40 Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/40-ghafir/40" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সুরা গাফির (আয়াত ৪০) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Ghafir 40:40</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      مَنْ عَمِلَ سَيِّئَةً فَلَا يُجْزَىٰ إِلَّا مِثْلَهَا ۖ وَمَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَأُولَٰئِكَ يَدْخُلُونَ الْجَنَّةَ يُرْزَقُونَ فِيهَا بِغَيْرِ حِسَابٍ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Man 'amila sayyi'atan fala yujza illa mithlaha, wa man 'amila salihan min zakarin aw untha wa huwa mu'minun fa ula'ika yadkhulunal-jannata yurzaquna fiha bighayri hisab.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “যে মন্দ কাজ করে, তাকে কেবল তার অনুরূপ প্রতিফলই দেওয়া হবে। আর যে পুরুষ বা নারী সৎকর্ম করে এবং বিশ্বাসী হয়, তারা জান্নাতে প্রবেশ করবে। সেখানে তাদের দেওয়া হবে অপরিমেয় জীবিকা।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — ${ayahLink("40-ghafir", 40, "সুরা গাফির, ৪০:৪০")}
      </footer>
    </blockquote>
  </div>

  <div class="space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">গুরুত্বপূর্ণ শব্দের বিশ্লেষণ:</h3>

    <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
      <table class="w-full text-left border-collapse font-sans">
        <thead>
          <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
            <th scope="col" class="px-4 sm:px-5 py-3.5">শব্দ</th>
            <th scope="col" class="px-4 sm:px-5 py-3.5">মূলধাতু</th>
            <th scope="col" class="px-4 sm:px-5 py-3.5">অর্থ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60 text-sm sm:text-base">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium text-foreground">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">عَمِلَ</span> (আমিলা)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("tamaluna-eml", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ع م ل</span>')}
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">কাজ করা, সম্পাদন করা</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium text-foreground">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">سَيِّئَةً</span> (সাইয়্যিআতান)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("saa-swa", '<span class="font-arabic text-lg" dir="rtl" lang="ar">س و أ</span>')}
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">মন্দ, অকল্যাণকর কাজ</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium text-foreground">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">يُجْزَىٰ</span> (ইউজযা)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("najzi-jzy", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ج ز ي</span>')}
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">প্রতিফল দেওয়া হবে</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium text-foreground">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">مِثْلَهَا</span> (মিছলাহা)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("kamathali-mtvl", '<span class="font-arabic text-lg" dir="rtl" lang="ar">م ث ل</span>')}
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">তার অনুরূপ, সমপরিমাণ</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium text-foreground">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">صَالِحًا</span> (সালিহান)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("l-salihati-svlhx", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ص ل ح</span>')}
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">কল্যাণকর, সংশোধনমূলক</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium text-foreground">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">بِغَيْرِ حِسَابٍ</span> (বিগাইরি হিসাব)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("l-hisabi-hxsb", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ح س ب</span>')}
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">হিসাবের সীমা ছাড়া</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 sm:p-5 space-y-2.5 text-base sm:text-lg">
    <p class="text-foreground/90 leading-relaxed">
      এখানে <span class="font-arabic font-bold text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">يُجْزَىٰ</span> (ইউজযা) কর্মবাচ্য ক্রিয়া। অর্থাৎ ব্যক্তি নিজে প্রতিফল নির্ধারণ করছে না; তাকে প্রতিফল দেওয়া হচ্ছে। আর <span class="font-arabic font-bold text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">مِثْلَهَا</span> (মিছলাহা) শব্দটি সমতা বা অনুরূপতার ধারণা প্রকাশ করছে।
    </p>
    <p class="text-foreground/90 leading-relaxed">
      এখানে লক্ষণীয়, আয়াতটি শুধু শাস্তির কথা বলছে না; ভালো ও মন্দ কাজের প্রতিদানের মধ্যে ন্যায়বিচারের পার্থক্যও তুলে ধরছে। মন্দ কাজের প্রতিফল তার সমপরিমাণের বেশি নয়। অন্যদিকে কল্যাণকর কাজের ক্ষেত্রে পুরুষ-নারী নির্বিশেষে বিশ্বাসীদের জন্য জান্নাত ও অপরিমেয় জীবিকার কথা বলা হয়েছে।
    </p>
  </div>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      একই নীতির পুনরাবৃত্তি: <a href="/surah/6-al-anam/160" class="text-primary hover:underline">সুরা আনআম ৬:১৬০</a>
    </h2>
  </div>

  <!-- Ayah 6:160 Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/6-al-anam/160" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সুরা আনআম (আয়াত ১৬০) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Al-An'am 6:160</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      مَن جَاءَ بِالْحَسَنَةِ فَلَهُ عَشْرُ أَمْثَالِهَا وَمَن جَاءَ بِالسَّيِّئَةِ فَلَا يُجْزَىٰ إِلَّا مِثْلَهَا وَهُمْ لَا يُظْلَمُونَ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Man ja'a bil-hasanati falahu 'ashru amthaliha, wa man ja'a bis-sayyi'ati fala yujza illa mithlaha wa hum la yuzlamun.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “যে কল্যাণকর কাজ নিয়ে আসবে, তার জন্য থাকবে তার দশগুণ প্রতিদান। আর যে মন্দ কাজ নিয়ে আসবে, তাকে তার সমপরিমাণ প্রতিফল ছাড়া আর কিছুই দেওয়া হবে না। তাদের প্রতি কোনো অন্যায় করা হবে না।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — ${ayahLink("6-al-anam", 160, "সুরা আনআম, ৬:১৬০")}
      </footer>
    </blockquote>
  </div>

  <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-3">
    <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">অতিরিক্ত বাক্যাংশের তাৎপর্য</div>
    <p class="text-xl sm:text-2xl font-arabic font-bold text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
      وَهُمْ لَا يُظْلَمُونَ
    </p>
    <p class="text-sm font-mono text-muted-foreground">Wa hum la yuzlamun. — অর্থ: তাদের প্রতি কোনো অন্যায় করা হবে না।</p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এটি অত্যন্ত গুরুত্বপূর্ণ। কারণ ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর প্রতিফলের নীতি ${ayahLink("6-al-anam", 160, "৬:১৬০")}-এ সরাসরি অন্যায় না করার নীতির সঙ্গে যুক্ত হয়েছে।
    </p>
  </div>

  <div class="rounded-xl bg-primary/5 border-l-4 border-primary p-4 sm:p-5 space-y-2 text-base sm:text-lg">
    <p class="font-semibold text-foreground">
      এখানে প্রশ্ন দাঁড়ায়: একটি নির্দিষ্ট মন্দ কাজের প্রতিফল যদি তার সমপরিমাণ হয়, তাহলে সেই কাজের প্রতিফল হিসেবে অনন্তকালীন শাস্তি নির্ধারণের ক্ষেত্রে সমতার পরিমাপ কী?
    </p>
    <p class="text-foreground/90 leading-relaxed">
      কুরআন এই আয়াত দুটিতে সময়ের একক, শাস্তির মেয়াদ কিংবা প্রতিফলের স্থায়িত্বের কোনো নির্দিষ্ট হিসাব দেয়নি। অতএব, শুধু এই দুটি আয়াত থেকে অনন্তকালীন শাস্তি প্রমাণিত হয় না। আবার অসম্ভবও প্রমাণিত হয় না।
    </p>
  </div>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৩</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      <span class="font-arabic text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">سَيِّئَةٌ</span> এবং <span class="font-arabic text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَطِيئَةٌ</span>: একটি মন্দ কাজ বনাম অপরাধে পরিবেষ্টিত অবস্থা
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে ${ayahLink("2-al-baqarah", 81, "সুরা বাকারা ২:৮১")} অত্যন্ত গুরুত্বপূর্ণ।
  </p>

  <!-- Ayah 2:81 Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/2-al-baqarah/81" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সুরা বাকারা (আয়াত ৮১) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Al-Baqarah 2:81</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      بَلَىٰ مَن كَسَبَ سَيِّئَةً وَأَحَاطَتْ بِهِ خَطِيئَتُهُ فَأُولَٰئِكَ أَصْحَابُ النَّارِ هُمْ فِيهَا خَالِدُونَ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Bala man kasaba sayyi'atan wa ahatat bihi khati'atuhu fa ula'ika ashabun-nari hum fiha khalidun.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “বরং যে মন্দ অর্জন করে এবং তার অপরাধ তাকে চারদিক থেকে পরিবেষ্টন করে ফেলে, তারাই আগুনের অধিবাসী; তারা সেখানে স্থায়ীভাবে অবস্থান করবে।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — ${ayahLink("2-al-baqarah", 81, "সুরা বাকারা, ২:৮১")}
      </footer>
    </blockquote>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে দুটি শব্দের পার্থক্য লক্ষণীয়।
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div class="rounded-2xl border border-[#d4af37]/35 bg-card p-5 shadow-xs space-y-2">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="font-bold font-sans text-base text-foreground">ক. <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">سَيِّئَةً</span> (সাইয়্যিআতান)</span>
        ${dictLink("saa-swa", '<span class="font-arabic text-lg" dir="rtl" lang="ar">س و أ</span>')}
      </div>
      <p class="text-xs font-sans font-semibold text-muted-foreground">মূলধাতু: س و أ (সা-ওয়া-আ)</p>
      <p class="text-base text-foreground/90">অর্থ: মন্দ, অকল্যাণ, ক্ষতিকর কাজ।</p>
    </div>

    <div class="rounded-2xl border border-[#d4af37]/35 bg-card p-5 shadow-xs space-y-2">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <span class="font-bold font-sans text-base text-foreground">খ. <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَطِيئَةٌ</span> (খাতীআতুন)</span>
        ${dictLink("khatiina-kxtxa", '<span class="font-arabic text-lg" dir="rtl" lang="ar">خ ط أ</span>')}
      </div>
      <p class="text-xs font-sans font-semibold text-muted-foreground">মূলধাতু: خ ط أ (খা-তা-আ)</p>
      <p class="text-base text-foreground/90">অর্থ: ভুল, অপরাধ, বিচ্যুতি।</p>
    </div>
  </div>

  <div class="rounded-xl bg-muted/40 border-l-4 border-[#d4af37] p-4 sm:p-5 space-y-2 text-base sm:text-lg">
    <div class="font-sans font-bold text-primary text-xs uppercase tracking-wider">আয়াতের বিশেষ বাক্যাংশ</div>
    <p class="text-xl sm:text-2xl font-arabic font-bold text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
      وَأَحَاطَتْ بِهِ خَطِيئَتُهُ
    </p>
    <p class="text-sm font-mono text-muted-foreground">উচ্চারণ: Wa ahatat bihi khati'atuhu. — শব্দগত অর্থ: তার অপরাধ তাকে পরিবেষ্টন করেছে।</p>
    <p class="text-foreground/90 leading-relaxed">
      এখানে <span class="font-arabic font-bold text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">أَحَاطَتْ</span> (আহাতাত) এসেছে ${dictLink("ahata-hxwtx", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ح و ط</span>')} মূল থেকে। অর্থ কোনো কিছুকে চারদিক থেকে ঘিরে ফেলা বা পরিবেষ্টন করা। এটি সাধারণভাবে একটি ভুল করে ফেলার বর্ণনা নয়। বরং এমন একটি অবস্থা বর্ণনা করছে, যেখানে অপরাধ ব্যক্তিকে সম্পূর্ণভাবে পরিবেষ্টন করেছে।
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখন ${ayahLink("2-al-baqarah", 81, "২:৮১")}-এর পরের আয়াতটি দেখুন:
  </p>

  <!-- Ayah 2:82 Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/2-al-baqarah/82" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সুরা বাকারা (আয়াত ৮২) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Al-Baqarah 2:82</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَالَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ أَصْحَابُ الْجَنَّةِ هُمْ فِيهَا خَالِدُونَ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Walladhina amanu wa 'amilus-salihati ula'ika ashabul-jannati hum fiha khalidun.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “আর যারা বিশ্বাস স্থাপন করে এবং কল্যাণকর কাজ করে, তারাই জান্নাতের অধিবাসী; তারা সেখানে স্থায়ীভাবে অবস্থান করবে।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — ${ayahLink("2-al-baqarah", 82, "সুরা বাকারা, ২:৮২")}
      </footer>
    </blockquote>
  </div>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5">আয়াত</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">মূল অবস্থা ও কর্ম</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">ঘোষিত পরিণতি</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-sm sm:text-base">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold">${ayahLink("2-al-baqarah", 81, "সূরা বাকারা ২:৮১")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">মন্দ অর্জন ও অপরাধ কর্তৃক পরিবেষ্টিত অবস্থা (<span class="font-arabic" dir="rtl" lang="ar">أَحَاطَتْ بِهِ خَطِيئَتُهُ</span>)</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">আগুনের অধিবাসী; স্থায়ী অবস্থান (<span class="font-arabic" dir="rtl" lang="ar">خَالِدُونَ</span>)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold">${ayahLink("2-al-baqarah", 82, "সূরা বাকারা ২:৮২")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">বিশ্বাস স্থাপন ও কল্যাণকর কাজ (<span class="font-arabic" dir="rtl" lang="ar">عَمِلُوا الصَّالِحَاتِ</span>)</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">জান্নাতের অধিবাসী; স্থায়ী অবস্থান (<span class="font-arabic" dir="rtl" lang="ar">خَالِدُونَ</span>)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="rounded-xl border border-amber-500/35 bg-amber-500/5 p-4 sm:p-5 space-y-2 text-base sm:text-lg text-foreground/90">
    <p class="leading-relaxed">
      <strong class="font-sans text-amber-700 dark:text-amber-400">সতর্কতা:</strong> ${ayahLink("2-al-baqarah", 81, "২:৮১")}-এর <span class="font-arabic font-bold text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَطِيئَةٌ</span> শব্দটি একাধিক অপরাধের সমষ্টি বোঝাতে পারে, কিন্তু শুধু বহুবচন বা সংখ্যাগত অপরাধের ধারণা থেকে এটি নির্ধারণ করা যাবে না। মূল বক্তব্য হলো অপরাধের পরিবেষ্টনকারী অবস্থা।
    </p>
    <p class="leading-relaxed">
      এটি ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর সঙ্গে সাংঘর্ষিক নয়। কারণ ${ayahLink("40-ghafir", 40, "৪০:৪০")} প্রতিফলের নীতি জানাচ্ছে, আর ${ayahLink("2-al-baqarah", 81, "২:৮১")} একটি নির্দিষ্ট অপরাধী অবস্থার পরিণতি জানাচ্ছে। তবে এই পার্থক্য দিয়ে অনন্তকালীন শাস্তির ন্যায়সংগততা পুরোপুরি ব্যাখ্যা হয়ে যায় না।
    </p>
  </div>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৪</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      <span class="font-arabic text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَالِدُونَ</span> (খালিদুন): শব্দটি কি সব জায়গায় অনন্তকাল বোঝায়?
    </h2>
  </div>

  <div class="rounded-2xl border border-[#d4af37]/40 bg-card p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
    <div class="space-y-1.5 flex-1 min-w-[230px]">
      <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary block">শব্দমূল (Root) পরিসংখ্যান</span>
      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        <span class="font-arabic font-bold text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَالِدُونَ</span> (খালিদুন)-এর মূলধাতু ${dictLink("khalidina-kxld", '<span class="font-arabic text-lg" dir="rtl" lang="ar">خ ل د</span>')} (খা-লাম-দাল)। এই মূল থেকে কুরআনের বিভিন্ন স্থানে মোট ৮৭ বার শব্দ এসেছে, যার মধ্যে ৭৪ বার সক্রিয় কর্তৃবাচক বিশেষণ <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">خَالِد</span> (খালিদ) রূপে ব্যবহৃত হয়েছে।
      </p>
    </div>
    <div class="px-4 py-2 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 text-center shrink-0">
      <span class="font-arabic text-2xl sm:text-3xl text-[#0b0f13] dark:text-[#ecd599] block leading-relaxed" dir="rtl" lang="ar">خ ل د</span>
      <span class="text-xs font-sans font-semibold text-muted-foreground block">৮৭ বার (৭৪ বার خَالِد)</span>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    শব্দটির প্রধান ধারণা হলো স্থায়ীভাবে থাকা, অবস্থান করা, দীর্ঘস্থায়ী হওয়া বা অব্যাহত থাকা। কিন্তু একটি গুরুত্বপূর্ণ ভাষাগত নিয়ম মনে রাখতে হবে: কোনো শব্দের অভিধানগত মূল অর্থ এবং কোনো নির্দিষ্ট আয়াতে তার প্রয়োগিক অর্থ এক বিষয় নয়। মূলধাতু খুঁজে পেলেই সব আয়াতে একই সময়সীমা বসিয়ে দেওয়া যায় না। এটি বোঝার জন্য কুরআনের আরও দুটি প্রয়োগ দেখা যাক।
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <!-- 4.1 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/7-al-araf/176" class="text-sm font-sans font-bold text-primary hover:underline">৪.১ সুরা আরাফ ৭:১৭৬ ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Al-A'raf 7:176</span>
      </div>
      <p class="text-xl sm:text-2xl font-arabic font-bold text-center leading-loose py-1 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        وَلَوْ شِئْنَا لَرَفَعْنَاهُ بِهَا وَلَٰكِنَّهُ أَخْلَدَ إِلَى الْأَرْضِ وَاتَّبَعَ هَوَاهُ
      </p>
      <div class="rounded-lg bg-muted/35 p-3 text-xs sm:text-sm font-mono text-muted-foreground border border-border/60">
        Wa law shi'na larafa'nahu biha wa lakinnahu akhlada ilal-ardi wattaba'a hawahu.
      </div>
      <blockquote class="rounded-xl bg-primary/5 p-3.5 border border-primary/20 text-sm sm:text-base font-medium text-foreground">
        “আমি চাইলে এর মাধ্যমে তাকে উচ্চ মর্যাদায় উন্নীত করতে পারতাম; কিন্তু সে পৃথিবীর দিকে ঝুঁকে পড়েছে এবং নিজের প্রবৃত্তির অনুসরণ করেছে।”
        <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("7-al-araf", 176, "সুরা আরাফ, ৭:১৭৬")}</footer>
      </blockquote>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">أَخْلَدَ</span> (আখলাদা) এসেছে একই <span class="font-arabic" dir="rtl" lang="ar">خ ل د</span> মূল থেকে। কিন্তু এখানে অনন্তকাল থাকার অর্থ নেই; বরং পৃথিবীর দিকে ঝুঁকে থাকা বা তাতে আসক্ত হয়ে পড়ার অর্থ প্রকাশ করছে।
      </p>
    </div>

    <!-- 4.2 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/104-al-humazah/3" class="text-sm font-sans font-bold text-primary hover:underline">৪.২ সুরা হুমাযাহ ১০৪:৩ ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Al-Humazah 104:3</span>
      </div>
      <p class="text-xl sm:text-2xl font-arabic font-bold text-center leading-loose py-1 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ
      </p>
      <div class="rounded-lg bg-muted/35 p-3 text-xs sm:text-sm font-mono text-muted-foreground border border-border/60">
        Yahsabu anna malahu akhladahu.
      </div>
      <blockquote class="rounded-xl bg-primary/5 p-3.5 border border-primary/20 text-sm sm:text-base font-medium text-foreground">
        “সে মনে করে তার সম্পদ তাকে চিরস্থায়ী করে দিয়েছে।”
        <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("104-al-humazah", 3, "সুরা হুমাযাহ, ১০৪:৩")}</footer>
      </blockquote>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">أَخْلَدَهُ</span> (আখলাদাহু) শব্দটি সম্পদের মাধ্যমে অমর হয়ে যাওয়ার ধারণা প্রকাশ করছে। অর্থাৎ শব্দটির ব্যবহার প্রসঙ্গনির্ভর।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    তবে এখান থেকে এমন সিদ্ধান্ত নেওয়া যাবে না যে, জাহান্নাম-সম্পর্কিত <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">خَالِدُونَ</span> শব্দের অর্থও অবশ্যই সাময়িক। সেখানে প্রসঙ্গ, বাক্যগঠন ও অন্যান্য আয়াতের বক্তব্য আলাদাভাবে পরীক্ষা করতে হবে।
  </p>

  <!-- 4.3 Table Comparison -->
  <div class="space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ৪.৩ <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَالِدِينَ</span> এবং <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">أَبَدًا</span>-এর পার্থক্য
    </h3>

    <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
      <table class="w-full text-left border-collapse font-sans">
        <thead>
          <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
            <th scope="col" class="px-4 sm:px-5 py-3.5">আরবি শব্দ</th>
            <th scope="col" class="px-4 sm:px-5 py-3.5">মূলধাতু ও ব্যাকরণ</th>
            <th scope="col" class="px-4 sm:px-5 py-3.5">অর্থ ও প্রাসঙ্গিক সীমা</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60 text-sm sm:text-base">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَالِدِينَ</span> (খালিদিনা)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("khalidina-kxld", '<span class="font-arabic text-lg" dir="rtl" lang="ar">خ ل د</span>')} (সক্রিয় কর্তৃবাচক বিশেষণ)
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">স্থায়ীভাবে অবস্থানকারী, দীর্ঘস্থায়ী থাকা</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium">
              <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">أَبَدًا</span> (আবাদান)
            </td>
            <td class="px-4 sm:px-5 py-3">
              ${dictLink("abadan-abd", '<span class="font-arabic text-lg" dir="rtl" lang="ar">أ ب د</span>')} (সময়বাচক অব্যয় / যামান)
            </td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">সর্বদা, চিরকাল, অনন্তকাল</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      কুরআনে কখনো <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">خَالِدِينَ</span> একা এসেছে, কখনো <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">خَالِدِينَ فِيهَا أَبَدًا</span> একসঙ্গে এসেছে। এখানে দুটি ভুল এড়িয়ে চলতে হবে:
    </p>
    <ol class="space-y-2 list-decimal pl-5 text-base sm:text-lg text-foreground/90">
      <li>যেখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">أَبَدًا</span> নেই, সেখানে খালিদুন শব্দের অর্থ অবশ্যই সাময়িক, এমন দাবি করা যাবে না।</li>
      <li>যেখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">أَبَدًا</span> আছে, সেখানে শব্দটিকে দীর্ঘকাল বা সাময়িক বলে অনুবাদ করারও ভাষাগত ভিত্তি নেই।</li>
    </ol>
    <p class="text-base sm:text-lg font-medium text-foreground leading-relaxed">
      অতএব, শুধু <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">أَبَدًا</span> আছে কি নেই, সেটিই চূড়ান্ত সিদ্ধান্তের একমাত্র মানদণ্ড নয়।
    </p>
  </div>
</section>

<!-- Section 5 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৫</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      কুরআনেই জাহান্নামের অবস্থানের ক্ষেত্রে ব্যতিক্রমের উল্লেখ আছে
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এবার সুরা হুদ ${ayahLink("11-hud", 106, "১১:১০৬")}–${ayahLink("11-hud", 108, "১০৮")} অত্যন্ত মনোযোগ দিয়ে পড়তে হবে।
  </p>

  <div class="space-y-5">
    <!-- 11:106 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/11-hud/106" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সুরা হুদ ১১:১০৬ ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Hud 11:106</span>
      </div>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        فَأَمَّا الَّذِينَ شَقُوا فَفِي النَّارِ لَهُمْ فِيهَا زَفِيرٌ وَشَهِيقٌ
      </p>
      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Fa ammal-ladhina shaqoo fa fin-nari lahum fiha zafirun wa shahiq.
      </div>
      <blockquote class="rounded-xl bg-primary/5 p-4 border border-primary/20">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “আর যারা দুর্ভাগ্যগ্রস্ত হয়েছে, তারা আগুনের মধ্যে থাকবে। সেখানে তাদের জন্য থাকবে দীর্ঘশ্বাস ও শ্বাস-প্রশ্বাসের কষ্টকর শব্দ।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("11-hud", 106, "সুরা হুদ, ১১:১০৬")}</footer>
      </blockquote>
    </div>

    <!-- 11:107 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/11-hud/107" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          সুরা হুদ ১১:১০৭ ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Hud 11:107</span>
      </div>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        خَالِدِينَ فِيهَا مَا دَامَتِ السَّمَاوَاتُ وَالْأَرْضُ إِلَّا مَا شَاءَ رَبُّكَ ۚ إِنَّ رَبَّكَ فَعَّالٌ لِّمَا يُرِيدُ
      </p>
      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Khalidina fiha ma damatis-samawatu wal-ardu illa ma sha'a rabbuk, inna rabbaka fa''alul lima yuridu.
      </div>
      <blockquote class="rounded-xl bg-primary/5 p-4 border border-primary/20">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “তারা সেখানে স্থায়ীভাবে অবস্থান করবে, যতদিন আকাশমণ্ডলী ও পৃথিবী বিদ্যমান থাকবে; তবে তোমার প্রতিপালক যা ইচ্ছা করবেন, তা ব্যতিক্রম। নিশ্চয়ই তোমার প্রতিপালক যা ইচ্ছা করেন, তা কার্যকর করেন।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("11-hud", 107, "সুরা হুদ, ১১:১০৭")}</footer>
      </blockquote>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-sm sm:text-base">
        <div class="rounded-xl bg-muted/40 p-4 border border-border/60 space-y-1.5">
          <div class="text-xs font-sans font-bold text-primary">প্রথম অংশ</div>
          <p class="font-arabic text-xl font-bold text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَالِدِينَ فِيهَا</p>
          <p class="text-xs font-mono text-muted-foreground">Khalidina fiha</p>
          <p class="text-foreground/90">সেখানে স্থায়ীভাবে অবস্থানকারী।</p>
        </div>

        <div class="rounded-xl bg-muted/40 p-4 border border-border/60 space-y-1.5">
          <div class="text-xs font-sans font-bold text-primary">দ্বিতীয় অংশ</div>
          <p class="font-arabic text-xl font-bold text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">مَا دَامَتِ السَّمَاوَاتُ وَالْأَرْضُ</p>
          <p class="text-xs font-mono text-muted-foreground">Ma damatis-samawatu wal-ard</p>
          <p class="text-foreground/90">যতদিন আকাশমণ্ডলী ও পৃথিবী বিদ্যমান থাকবে। এখানে <span class="font-arabic" dir="rtl" lang="ar">مَا دَامَتْ</span> সময়সাপেক্ষ স্থায়িত্বের প্রকাশ—একটি শর্তের সঙ্গে অবস্থান যুক্ত।</p>
        </div>

        <div class="rounded-xl bg-muted/40 p-4 border border-[#d4af37]/50 space-y-1.5">
          <div class="text-xs font-sans font-bold text-primary">তৃতীয় অংশ (সবচেয়ে গুরুত্বপূর্ণ)</div>
          <p class="font-arabic text-xl font-bold text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">إِلَّا مَا شَاءَ رَبُّكَ</p>
          <p class="text-xs font-mono text-muted-foreground">Illa ma sha'a rabbuk</p>
          <p class="text-foreground/90">তবে তোমার প্রতিপালক যা ইচ্ছা করবেন, তা ব্যতিক্রম।</p>
        </div>
      </div>

      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        এখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">إِلَّا</span> (ইল্লা) ব্যতিক্রম বা সীমাবদ্ধতা বোঝায়। আর <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">شَاءَ</span> (শা-আ) এসেছে ${dictLink("shayin-sxya", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ش ي أ</span>')} মূল থেকে, যার অর্থ ইচ্ছা করা। অর্থাৎ আয়াতটি জাহান্নামের অবস্থান সম্পর্কে বক্তব্য দেওয়ার পর আল্লাহর ইচ্ছার জন্য একটি ব্যতিক্রম রেখেছে। এই ব্যতিক্রমকে অস্বীকার করা যায় না। তবে এটিও মনে রাখতে হবে, আল্লাহর ইচ্ছার ব্যতিক্রম উল্লেখ করা মানেই তিনি অবশ্যই একসময় সবাইকে জাহান্নাম থেকে বের করে দেবেন, এমন ঘোষণা নয়; আয়াতটি সেই নির্দিষ্ট ফলাফলটি জানায় না।
      </p>
    </div>

    <!-- 5.1 Surah Hud 11:108 -->
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <a href="/surah/11-hud/108" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
          ৫.১ সুরা হুদ ১১:১০৮ (জান্নাতের ক্ষেত্রেও একই কাঠামো) ↗
        </a>
        <span class="text-xs text-muted-foreground font-mono">Hud 11:108</span>
      </div>
      <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        وَأَمَّا الَّذِينَ سُعِدُوا فَفِي الْجَنَّةِ خَالِدِينَ فِيهَا مَا دَامَتِ السَّمَاوَاتُ وَالْأَرْضُ إِلَّا مَا شَاءَ رَبُّكَ ۖ عَطَاءً غَيْرَ مَجْذُوذٍ
      </p>
      <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
        <strong class="font-sans text-foreground/80">উচ্চারণ:</strong> Wa ammal-ladhina su'idu fa fil-jannati khalidina fiha ma damatis-samawatu wal-ardu illa ma sha'a rabbuk, 'ata'an ghayra majdhudh.
      </div>
      <blockquote class="rounded-xl bg-primary/5 p-4 border border-primary/20">
        <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
          “আর যারা সৌভাগ্যপ্রাপ্ত হয়েছে, তারা জান্নাতে থাকবে; যতদিন আকাশমণ্ডলী ও পৃথিবী বিদ্যমান থাকবে। তবে তোমার প্রতিপালক যা ইচ্ছা করবেন, তা ব্যতিক্রম। এটি এমন এক দান, যা বিচ্ছিন্ন বা শেষ করা হবে না।”
        </p>
        <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("11-hud", 108, "সুরা হুদ, ১১:১০৮")}</footer>
      </blockquote>

      <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
        <table class="w-full text-left border-collapse font-sans">
          <thead>
            <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
              <th scope="col" class="px-4 sm:px-5 py-3.5">তুলনামূলক দিক</th>
              <th scope="col" class="px-4 sm:px-5 py-3.5">${ayahLink("11-hud", 107, "জাহান্নাম (১১:১০৭)")}</th>
              <th scope="col" class="px-4 sm:px-5 py-3.5">${ayahLink("11-hud", 108, "জান্নাত (১১:১০৮)")}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/60 text-sm sm:text-base">
            <tr class="hover:bg-muted/30 transition-colors">
              <td class="px-4 sm:px-5 py-3 font-medium">অবস্থান</td>
              <td class="px-4 sm:px-5 py-3 font-arabic text-lg" dir="rtl" lang="ar">خَالِدِينَ فِيهَا</td>
              <td class="px-4 sm:px-5 py-3 font-arabic text-lg" dir="rtl" lang="ar">خَالِدِينَ فِيهَا</td>
            </tr>
            <tr class="hover:bg-muted/30 transition-colors">
              <td class="px-4 sm:px-5 py-3 font-medium">সময়সূচক শর্ত</td>
              <td class="px-4 sm:px-5 py-3 font-arabic text-lg" dir="rtl" lang="ar">مَا دَامَتِ السَّمَاوَاتُ وَالْأَرْضُ</td>
              <td class="px-4 sm:px-5 py-3 font-arabic text-lg" dir="rtl" lang="ar">مَا دَامَتِ السَّمَاوَاتُ وَالْأَرْضُ</td>
            </tr>
            <tr class="hover:bg-muted/30 transition-colors">
              <td class="px-4 sm:px-5 py-3 font-medium">ইচ্ছাধীন ব্যতিক্রম</td>
              <td class="px-4 sm:px-5 py-3 font-arabic text-lg" dir="rtl" lang="ar">إِلَّا مَا شَاءَ رَبُّكَ</td>
              <td class="px-4 sm:px-5 py-3 font-arabic text-lg" dir="rtl" lang="ar">إِلَّا مَا شَاءَ رَبُّكَ</td>
            </tr>
            <tr class="hover:bg-muted/30 transition-colors">
              <td class="px-4 sm:px-5 py-3 font-medium">আয়াতের সমাপ্তি বক্তব্য</td>
              <td class="px-4 sm:px-5 py-3 text-foreground/90">
                <span class="font-arabic text-lg block" dir="rtl" lang="ar">إِنَّ رَبَّكَ فَعَّالٌ لِّمَا يُرِيدُ</span>
                তোমার প্রতিপালক যা ইচ্ছা করেন, তা কার্যকর করেন।
              </td>
              <td class="px-4 sm:px-5 py-3 text-foreground/90">
                <span class="font-arabic text-lg block" dir="rtl" lang="ar">عَطَاءً غَيْرَ مَجْذُوذٍ</span>
                অবিচ্ছিন্ন দান—যা শেষ করা হবে না।
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
        লক্ষ করুন, ${ayahLink("11-hud", 107, "১১:১০৭")} এবং ${ayahLink("11-hud", 108, "১১:১০৮")}-এ একই সময়সূচক কাঠামো ব্যবহার করা হলেও শেষের বক্তব্য এক নয়। তাই একটির বক্তব্য অন্যটির ওপর চাপিয়ে দেওয়া যাবে না।
      </p>
      <p class="text-sm sm:text-base rounded-xl bg-muted/40 p-4 border-l-4 border-primary text-foreground/90">
        <strong class="font-sans text-primary">গবেষণাগত পর্যবেক্ষণ:</strong> ${ayahLink("11-hud", 107, "১১:১০৭")}-এ জাহান্নামের অবস্থানের সঙ্গে আল্লাহর ইচ্ছাধীন ব্যতিক্রম স্পষ্টভাবে উল্লেখিত। কিন্তু সেই ব্যতিক্রম বাস্তবে কীভাবে কার্যকর হবে, আয়াতটি তা নির্দিষ্ট করে না। একইভাবে ${ayahLink("11-hud", 108, "১১:১০৮")}-এ জান্নাতের দানকে অবিচ্ছিন্ন বলা হয়েছে।
      </p>
    </div>
  </div>
</section>

<!-- Section 6 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৬</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      তাহলে কি কুরআন জাহান্নামে অনন্তকাল থাকার কথাও বলেছে?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    হ্যাঁ। নিরপেক্ষ গবেষণার স্বার্থে এই আয়াতগুলোও স্বীকার করতে হবে। এগুলো বাদ দিয়ে জাহান্নামের শাস্তি সাময়িক প্রমাণ করার চেষ্টা করলে সেটিও ${ayahLink("4-an-nisa", 82, "৪:৮২")}-এর পরীক্ষায় উত্তীর্ণ হবে না।
  </p>

  <!-- 6.1 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
      <a href="/surah/4-an-nisa/14" class="text-sm font-sans font-bold text-primary hover:underline">৬.১ সুরা নিসা ৪:১৪ ↗</a>
      <span class="text-xs text-muted-foreground font-mono">An-Nisa 4:14</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
      وَمَن يَعْصِ اللَّهَ وَرَسُولَهُ وَيَتَعَدَّ حُدُودَهُ يُدْخِلْهُ نَارًا خَالِدًا فِيهَا وَلَهُ عَذَابٌ مُّهِينٌ
    </p>
    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      Wa man ya'si Allaha wa rasulahu wa yata'adda hududahu yudkhilhu naran khalidan fiha wa lahu 'adhabun muhin.
    </div>
    <blockquote class="rounded-xl bg-primary/5 p-4 border border-primary/20">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “আর যে আল্লাহ ও তাঁর রাসূলের অবাধ্য হয় এবং তাঁর নির্ধারিত সীমা অতিক্রম করে, তাকে আগুনে প্রবেশ করানো হবে; সেখানে সে স্থায়ীভাবে থাকবে এবং তার জন্য থাকবে অপমানজনক শাস্তি।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("4-an-nisa", 14, "সুরা নিসা, ৪:১৪")}</footer>
    </blockquote>
    <p class="text-base text-foreground/90 leading-relaxed">
      এখানে দুটি বিষয় গুরুত্বপূর্ণ: <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">يَعْصِ</span> (ইয়া'সি — অবাধ্য হওয়া, মূল ${dictLink("asaw-esvy", '<span class="font-arabic" dir="rtl" lang="ar">ع ص ي</span>')}) এবং <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">يَتَعَدَّ</span> (ইয়াতা'আদ্দা — সীমা অতিক্রম করা, মূল ${dictLink("aduwwun-edw", '<span class="font-arabic" dir="rtl" lang="ar">ع د و</span>')})। এখানে শুধু একটি বিচ্ছিন্ন ভুলের কথা বলা হয়নি; আল্লাহর নির্দেশ অমান্য করা এবং সীমা অতিক্রম করার কথা একসঙ্গে এসেছে। তবে এ আয়াতেও <span class="font-arabic font-bold" dir="rtl" lang="ar">خَالِدًا</span> ব্যবহৃত হয়েছে, <span class="font-arabic font-bold" dir="rtl" lang="ar">أَبَدًا</span> নয়।
    </p>
  </div>

  <!-- 6.2 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
      <a href="/surah/4-an-nisa/93" class="text-sm font-sans font-bold text-primary hover:underline">৬.২ সুরা নিসা ৪:৯৩ ↗</a>
      <span class="text-xs text-muted-foreground font-mono">An-Nisa 4:93</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
      وَمَن يَقْتُلْ مُؤْمِنًا مُّتَعَمِّدًا فَجَزَاؤُهُ جَهَنَّمُ خَالِدًا فِيهَا وَغَضِبَ اللَّهُ عَلَيْهِ وَلَعَنَهُ وَأَعَدَّ لَهُ عَذَابًا عَظِيمًا
    </p>
    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      Wa man yaqtul mu'minan muta'ammidan fajaza'uhu jahannamu khalidan fiha wa ghadiballahu 'alayhi wa la'anahu wa a'adda lahu 'adhaban 'azima.
    </div>
    <blockquote class="rounded-xl bg-primary/5 p-4 border border-primary/20">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “আর যে ইচ্ছাকৃতভাবে একজন মুমিনকে হত্যা করে, তার প্রতিফল জাহান্নাম; সেখানে সে স্থায়ীভাবে থাকবে। তার ওপর আল্লাহর ক্রোধ এবং অভিশাপ রয়েছে এবং তার জন্য প্রস্তুত রয়েছে মহাশাস্তি।”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("4-an-nisa", 93, "সুরা নিসা, ৪:৯৩")}</footer>
    </blockquote>
    <div class="space-y-2.5 text-base text-foreground/90 leading-relaxed">
      <p>
        এখানে বিশেষ শব্দ: <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">مُتَعَمِّدًا</span> (মুতা'আম্মিদান), মূল ${dictLink("amadin-emd", '<span class="font-arabic" dir="rtl" lang="ar">ع م د</span>')} (অর্থ: ইচ্ছাকৃতভাবে, জেনে-বুঝে, উদ্দেশ্যপ্রণোদিতভাবে)। কুরআন শুধু হত্যাকাণ্ডের কথা বলেনি; বলেছে ইচ্ছাকৃতভাবে একজন মুমিনকে হত্যা করা এবং আয়াতটিতে সরাসরি <span class="font-arabic font-bold" dir="rtl" lang="ar">خَالِدًا فِيهَا</span> এসেছে।
      </p>
      <p>
        এখানে ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর সঙ্গে সম্পর্কটি গভীরভাবে পরীক্ষা করা প্রয়োজন। ${ayahLink("40-ghafir", 40, "৪০:৪০")}-কে এমনভাবে অনুবাদ করা যাবে না যাতে ${ayahLink("4-an-nisa", 93, "৪:৯৩")}-এর বক্তব্য অস্বীকার হয়ে যায়; আবার ${ayahLink("4-an-nisa", 93, "৪:৯৩")}-কে এমনভাবে ব্যবহার করাও যাবে না যাতে ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর ন্যায়বিচারের নীতি বাতিল হয়ে যায়। কারণ ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর <span class="font-arabic" dir="rtl" lang="ar">مِثْلَهَا</span> প্রতিফলের সমতা বোঝালেও সেই সমতার পরিমাপ সময়ের হিসাবে নির্ধারিত হয়েছে কি না, আয়াতটি তা বলেনি। অতএব, শাস্তির সময়কাল অপরাধের সময়কালের সমান হবে, এমন দাবি আরবি বাক্য থেকে পাওয়া যায় না।
      </p>
    </div>
  </div>

  <!-- 6.3 Az-Zukhruf 43:74-77 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
      <div class="flex flex-wrap items-center gap-1.5 text-sm font-sans font-bold text-primary">
        <span>৬.৩ সুরা যুখরুফ</span>
        <span>(${ayahLink("43-az-zukhruf", 74, "৪৩:৭৪")}, ${ayahLink("43-az-zukhruf", 75, "৭৫")}, ${ayahLink("43-az-zukhruf", 76, "৭৬")}, ${ayahLink("43-az-zukhruf", 77, "৭৭")})</span>
      </div>
      <span class="text-xs text-muted-foreground font-mono">Az-Zukhruf 43:74-77</span>
    </div>

    <div class="space-y-4">
      <div class="rounded-xl bg-muted/30 p-4 border border-border/60 space-y-2">
        <div class="flex items-center justify-between">
          ${ayahLink("43-az-zukhruf", 74, "আয়াত ৪৩:৭৪ ↗")}
        </div>
        <p class="text-xl sm:text-2xl font-arabic font-bold text-center text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
          إِنَّ الْمُجْرِمِينَ فِي عَذَابِ جَهَنَّمَ خَالِدُونَ
        </p>
        <p class="text-xs font-mono text-muted-foreground">Innal-mujrimina fi 'adhabi jahannama khalidun.</p>
        <p class="text-base font-medium text-foreground">“নিশ্চয়ই অপরাধীরা জাহান্নামের শাস্তির মধ্যে স্থায়ীভাবে অবস্থান করবে।”</p>
      </div>

      <div class="rounded-xl bg-muted/30 p-4 border border-border/60 space-y-2">
        <div class="flex items-center justify-between">
          ${ayahLink("43-az-zukhruf", 75, "আয়াত ৪৩:৭৫ ↗")}
        </div>
        <p class="text-xl sm:text-2xl font-arabic font-bold text-center text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
          لَا يُفَتَّرُ عَنْهُمْ وَهُمْ فِيهِ مُبْلِسُونَ
        </p>
        <p class="text-xs font-mono text-muted-foreground">La yufattaru 'anhum wa hum fihi mublisun.</p>
        <p class="text-base font-medium text-foreground">“তাদের থেকে শাস্তি হালকা করা হবে না এবং তারা সেখানে হতাশ অবস্থায় থাকবে।”</p>
      </div>

      <div class="rounded-xl bg-muted/30 p-4 border border-border/60 space-y-2">
        <div class="flex items-center justify-between">
          ${ayahLink("43-az-zukhruf", 76, "আয়াত ৪৩:৭৬ ↗")}
        </div>
        <p class="text-xl sm:text-2xl font-arabic font-bold text-center text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
          وَمَا ظَلَمْنَاهُمْ وَلَٰكِن كَانُوا هُمُ الظَّالِمِينَ
        </p>
        <p class="text-xs font-mono text-muted-foreground">Wa ma zalamnahum wa lakin kanu humuz-zalimin.</p>
        <p class="text-base font-medium text-foreground">“আমি তাদের প্রতি কোনো অন্যায় করিনি; বরং তারাই নিজেদের প্রতি অন্যায়কারী ছিল।”</p>
      </div>

      <div class="rounded-xl bg-muted/30 p-4 border border-border/60 space-y-2">
        <div class="flex items-center justify-between">
          ${ayahLink("43-az-zukhruf", 77, "আয়াত ৪৩:৭৭ ↗")}
        </div>
        <p class="text-xl sm:text-2xl font-arabic font-bold text-center text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
          وَنَادَوْا يَا مَالِكُ لِيَقْضِ عَلَيْنَا رَبُّكَ قَالَ إِنَّكُم مَّاكِثُونَ
        </p>
        <p class="text-xs font-mono text-muted-foreground">Wa nadaw ya Maliku liyaqdi 'alayna rabbuk, qala innakum makithun.</p>
        <p class="text-base font-medium text-foreground">“তারা ডাকবে, হে মালিক! তোমার প্রতিপালক যেন আমাদের শেষ করে দেন। তিনি বলবেন, তোমরা অবস্থান করতে থাকবে।”</p>
      </div>
    </div>

    <p class="text-base text-foreground/90 leading-relaxed">
      এখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">مَاكِثُونَ</span> (মাকিছুন) শব্দটি বিশেষভাবে লক্ষণীয়। মূলধাতু ${dictLink("umkuthu-mktv", '<span class="font-arabic text-lg" dir="rtl" lang="ar">م ك ث</span>')} (মীম-কাফ-ছা), অর্থ অবস্থান করা, থেকে যাওয়া, অবস্থান অব্যাহত রাখা। অপরাধীরা নিজেরাই অবস্থানের অবসান চাচ্ছে, কিন্তু উত্তরে বলা হচ্ছে তারা অবস্থান করতে থাকবে। অতএব, এই আয়াতগুলোকে শুধু সাময়িক শাস্তির বর্ণনা বলে অনুবাদ করা যাবে না।
    </p>
  </div>

  <!-- 6.4 -->
  <div class="space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ৬.৪ যেখানে <span class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">أَبَدًا</span> স্পষ্টভাবে এসেছে
    </h3>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-4">
        <div class="flex items-center justify-between border-b border-border/60 pb-2">
          <a href="/surah/72-al-jinn/23" class="text-sm font-sans font-bold text-primary hover:underline">সুরা জিন ৭২:২৩ ↗</a>
          <span class="text-xs text-muted-foreground font-mono">Al-Jinn 72:23</span>
        </div>
        <p class="text-xl sm:text-2xl font-arabic font-bold text-center leading-loose py-1 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
          وَمَن يَعْصِ اللَّهَ وَرَسُولَهُ فَإِنَّ لَهُ نَارَ جَهَنَّمَ خَالِدِينَ فِيهَا أَبَدًا
        </p>
        <div class="rounded-lg bg-muted/35 p-3 text-xs sm:text-sm font-mono text-muted-foreground border border-border/60">
          Wa man ya'si Allaha wa rasulahu fa inna lahu nara jahannama khalidina fiha abada.
        </div>
        <blockquote class="rounded-xl bg-primary/5 p-3.5 border border-primary/20 text-sm sm:text-base font-medium text-foreground">
          “আর যে আল্লাহ ও তাঁর রাসূলের অবাধ্য হয়, তার জন্য রয়েছে জাহান্নামের আগুন; সেখানে তারা চিরকাল অবস্থান করবে।”
          <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("72-al-jinn", 23, "সুরা জিন, ৭২:২৩")}</footer>
        </blockquote>
      </div>

      <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-4">
        <div class="flex items-center justify-between border-b border-border/60 pb-2">
          <a href="/surah/98-al-bayyinah/6" class="text-sm font-sans font-bold text-primary hover:underline">সুরা বাইয়্যিনাহ ৯৮:৬ ↗</a>
          <span class="text-xs text-muted-foreground font-mono">Al-Bayyinah 98:6</span>
        </div>
        <p class="text-xl sm:text-2xl font-arabic font-bold text-center leading-loose py-1 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
          إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ
        </p>
        <div class="rounded-lg bg-muted/35 p-3 text-xs sm:text-sm font-mono text-muted-foreground border border-border/60">
          Innal-ladhina kafaru min ahlil-kitabi wal-mushrikina fi nari jahannama khalidina fiha ula'ika hum sharrul-bariyyah.
        </div>
        <blockquote class="rounded-xl bg-primary/5 p-3.5 border border-primary/20 text-sm sm:text-base font-medium text-foreground">
          “নিশ্চয়ই আহলে কিতাবের মধ্যে যারা সত্য প্রত্যাখ্যান করেছে এবং যারা অংশীদার স্থাপন করেছে, তারা জাহান্নামের আগুনে থাকবে; সেখানে তারা চিরকাল অবস্থান করবে। তারাই সৃষ্টির মধ্যে নিকৃষ্টতম।”
          <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("98-al-bayyinah", 6, "সুরা বাইয়্যিনাহ, ৯৮:৬")}</footer>
        </blockquote>
      </div>
    </div>

    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানে <span class="font-arabic font-bold" dir="rtl" lang="ar">خَالِدِينَ فِيهَا أَبَدًا</span> অথবা <span class="font-arabic font-bold" dir="rtl" lang="ar">خَالِدِينَ فِيهَا</span>-এর সঙ্গে সংশ্লিষ্ট স্থায়িত্বের বক্তব্য এসেছে। বিশেষ করে ${ayahLink("72-al-jinn", 23, "৭২:২৩")}-এ <span class="font-arabic font-bold" dir="rtl" lang="ar">أَبَدًا</span> স্পষ্টভাবে রয়েছে। তাই এখানে চিরস্থায়ী অবস্থানের অর্থকে অস্বীকার করার সুযোগ নেই। লক্ষণীয়: ${ayahLink("72-al-jinn", 23, "৭২:২৩")}-এর প্রসঙ্গ আল্লাহ ও তাঁর রাসূলের অবাধ্যতা, এবং ${ayahLink("98-al-bayyinah", 6, "৯৮:৬")}-এর প্রসঙ্গ সত্য প্রত্যাখ্যান ও অংশীদার স্থাপন। এসব আয়াতের বক্তব্যকে ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর সাধারণ নীতির সঙ্গে মিলিয়ে বুঝতে হবে।
    </p>
  </div>
</section>

<!-- Section 7 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৭</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      আল্লাহর ক্ষমা ও প্রত্যাবর্তনের সুযোগ: সুরা যুমার ${ayahLink("39-az-zumar", 53, "৩৯:৫৩")}–${ayahLink("39-az-zumar", 54, "৫৪")}
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    শুধু শাস্তির আয়াত পড়লে গবেষণা অসম্পূর্ণ থেকে যাবে। অপরাধ, ক্ষমা এবং প্রত্যাবর্তনের আয়াতও দেখতে হবে।
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/39-az-zumar/53" class="text-sm font-sans font-bold text-primary hover:underline">সুরা যুমার ৩৯:৫৩ ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Az-Zumar 39:53</span>
      </div>
      <p class="text-xl sm:text-2xl font-arabic font-bold text-center leading-loose py-1 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ
      </p>
      <div class="rounded-lg bg-muted/35 p-3 text-xs sm:text-sm font-mono text-muted-foreground border border-border/60">
        Qul ya 'ibadiyalladhina asrafu 'ala anfusihim la taqnatu min rahmatillah, innallaha yaghfirudh-dhunuba jami'an, innahu huwal-ghafurur-rahim.
      </div>
      <blockquote class="rounded-xl bg-primary/5 p-3.5 border border-primary/20 text-sm sm:text-base font-medium text-foreground">
        “বলো, হে আমার সেই বান্দারা, যারা নিজেদের ওপর সীমালঙ্ঘন করেছ, তোমরা আল্লাহর অনুগ্রহ থেকে নিরাশ হয়ো না। নিশ্চয়ই আল্লাহ সমস্ত অপরাধ ক্ষমা করেন। নিশ্চয়ই তিনি ক্ষমাশীল, পরম দয়ালু।”
        <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("39-az-zumar", 53, "সুরা যুমার, ৩৯:৫৩")}</footer>
      </blockquote>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        গুরুত্বপূর্ণ শব্দ: <span class="font-arabic font-bold" dir="rtl" lang="ar">أَسْرَفُوا</span> (আসরাফু — সীমালঙ্ঘন করা, মূল ${dictLink("l-musrifina-srf", '<span class="font-arabic" dir="rtl" lang="ar">س ر ف</span>')}) এবং <span class="font-arabic font-bold" dir="rtl" lang="ar">يَغْفِرُ</span> (ইয়াগফিরু — ক্ষমা করা, মূল ${dictLink("ghafurun-gfr", '<span class="font-arabic" dir="rtl" lang="ar">غ ف ر</span>')})। <span class="font-arabic font-bold" dir="rtl" lang="ar">جَمِيعًا</span>-এর মাধ্যমে সব অপরাধের ব্যাপকতা প্রকাশ করা হয়েছে।
      </p>
    </div>

    <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-2">
        <a href="/surah/39-az-zumar/54" class="text-sm font-sans font-bold text-primary hover:underline">সুরা যুমার ৩৯:৫৪ ↗</a>
        <span class="text-xs text-muted-foreground font-mono">Az-Zumar 39:54</span>
      </div>
      <p class="text-xl sm:text-2xl font-arabic font-bold text-center leading-loose py-1 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
        وَأَنِيبُوا إِلَىٰ رَبِّكُمْ وَأَسْلِمُوا لَهُ مِن قَبْلِ أَن يَأْتِيَكُمُ الْعَذَابُ ثُمَّ لَا تُنصَرُونَ
      </p>
      <div class="rounded-lg bg-muted/35 p-3 text-xs sm:text-sm font-mono text-muted-foreground border border-border/60">
        Wa anibu ila rabbikum wa aslimu lahu min qabli an ya'tiyakumul-'adhabu thumma la tunsarun.
      </div>
      <blockquote class="rounded-xl bg-primary/5 p-3.5 border border-primary/20 text-sm sm:text-base font-medium text-foreground">
        “তোমরা তোমাদের প্রতিপালকের দিকে ফিরে এসো এবং তাঁর কাছে আত্মসমর্পণ করো, তোমাদের কাছে শাস্তি আসার আগেই। অন্যথায় তোমাদের সাহায্য করা হবে না।”
        <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("39-az-zumar", 54, "সুরা যুমার, ৩৯:৫৪")}</footer>
      </blockquote>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        এখানে <span class="font-arabic font-bold" dir="rtl" lang="ar">أَنِيبُوا</span> (আনিবু) এসেছে ${dictLink("anaba-nwb", '<span class="font-arabic" dir="rtl" lang="ar">ن و ب</span>')} মূল থেকে, অর্থ ফিরে আসা বা প্রত্যাবর্তন করা। ${ayahLink("39-az-zumar", 53, "৩৯:৫৩")}-এর ক্ষমার আহ্বানের পর ${ayahLink("39-az-zumar", 54, "৩৯:৫৪")}-এ প্রত্যাবর্তনের নির্দেশ এসেছে। তবে এই আয়াতগুলো থেকে মৃত্যুর পর বা বিচার সম্পন্ন হওয়ার পর প্রত্যেক অপরাধীর জন্য ক্ষমা নিশ্চিত, এমন সিদ্ধান্ত নেওয়া যাবে না।
      </p>
    </div>
  </div>
</section>

<!-- Section 8 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৮</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      তাহলে ${ayahLink("40-ghafir", 40, "৪০:৪০")} এবং চিরস্থায়ী শাস্তির আয়াতগুলোর মধ্যে সামঞ্জস্য কোথায়?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এবার সব বক্তব্য পাশাপাশি রাখি:
  </p>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5">আয়াত</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">মূল বক্তব্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-sm sm:text-base">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("40-ghafir", 40, "৪০:৪০")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">মন্দ কাজের প্রতিফল তার সমপরিমাণ</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("6-al-anam", 160, "৬:১৬০")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">মন্দ কাজের প্রতিফল বাড়ানো হবে না; অন্যায় করা হবে না</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("2-al-baqarah", 81, "২:৮১")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">অপরাধ যখন ব্যক্তিকে পরিবেষ্টন করে, তার পরিণতি আগুন</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("4-an-nisa", 93, "৪:৯৩")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">ইচ্ছাকৃত হত্যার জন্য জাহান্নামে স্থায়ী অবস্থানের ঘোষণা</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("11-hud", 107, "১১:১০৭")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">জাহান্নামের অবস্থানের সঙ্গে আল্লাহর ইচ্ছাধীন ব্যতিক্রম</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">
            ${ayahLink("43-az-zukhruf", 74, "৪৩:৭৪")}–${ayahLink("43-az-zukhruf", 77, "৭৭")}
          </td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">অপরাধীদের অব্যাহত শাস্তি ও অবস্থানের বক্তব্য</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("72-al-jinn", 23, "৭২:২৩")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">জাহান্নামে <span class="font-arabic" dir="rtl" lang="ar">أَبَدًا</span>-সহ অবস্থানের বক্তব্য</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("98-al-bayyinah", 6, "৯৮:৬")}</td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">সত্য প্রত্যাখ্যানকারী ও অংশীদার স্থাপনকারীদের জন্য <span class="font-arabic" dir="rtl" lang="ar">أَبَدًا</span>-সহ অবস্থান</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">
            ${ayahLink("39-az-zumar", 53, "৩৯:৫৩")}–${ayahLink("39-az-zumar", 54, "৫৪")}
          </td>
          <td class="px-4 sm:px-5 py-3 text-foreground/90">অপরাধী মানুষের জন্য ক্ষমা ও প্রত্যাবর্তনের আহ্বান</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-1.5">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">প্রথম পর্যবেক্ষণ</div>
      <p class="text-base text-foreground/90 leading-relaxed">
        কুরআন মন্দ কাজের প্রতিফলকে ন্যায়বিচারের সীমার মধ্যে রেখেছে। ${ayahLink("40-ghafir", 40, "৪০:৪০")} ও ${ayahLink("6-al-anam", 160, "৬:১৬০")}-এর বক্তব্যকে অস্বীকার করার সুযোগ নেই।
      </p>
    </div>

    <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-1.5">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">দ্বিতীয় পর্যবেক্ষণ</div>
      <p class="text-base text-foreground/90 leading-relaxed">
        কুরআন কিছু অপরাধী শ্রেণির জন্য জাহান্নামে স্থায়ী অবস্থানের কথাও বলেছে। ${ayahLink("4-an-nisa", 93, "৪:৯৩")}, ${ayahLink("72-al-jinn", 23, "৭২:২৩")} এবং ${ayahLink("98-al-bayyinah", 6, "৯৮:৬")}-এর বক্তব্যকে সাময়িক শাস্তি বলে অনুবাদ করা যায় না।
      </p>
    </div>

    <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-1.5">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">তৃতীয় পর্যবেক্ষণ</div>
      <p class="text-base text-foreground/90 leading-relaxed">
        ${ayahLink("11-hud", 107, "১১:১০৭")}-এ আল্লাহর ইচ্ছাধীন ব্যতিক্রম রয়েছে। এই ব্যতিক্রমের বাস্তব প্রয়োগ সম্পর্কে আয়াতটি কোনো নির্দিষ্ট সময় বা সর্বজনীন মুক্তির ঘোষণা দেয় না।
      </p>
    </div>

    <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-1.5">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">চতুর্থ পর্যবেক্ষণ</div>
      <p class="text-base text-foreground/90 leading-relaxed">
        কুরআন অপরাধের ক্ষমা ও প্রত্যাবর্তনের সুযোগ রেখেছে। কিন্তু ক্ষমার এই সুযোগকে মৃত্যুর পর প্রত্যেকের জন্য নিশ্চিত মুক্তি হিসেবে ঘোষণা করেনি।
      </p>
    </div>
  </div>
</section>

<!-- Section 9 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৯</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      একটি গুরুত্বপূর্ণ ব্যাকরণগত বিষয়: ${ayahLink("40-ghafir", 40, "৪০:৪০")} কি শুধু একটি অপরাধের কথা বলছে?
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-4">
    <p class="text-2xl font-arabic font-bold text-center text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
      مَنْ عَمِلَ سَيِّئَةً
    </p>
    <p class="text-sm font-mono text-center text-muted-foreground">Man 'amila sayyi'atan — অর্থ: যে কোনো মন্দ কাজ করে।</p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      এখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">مَنْ</span> (মান) একটি শর্তসূচক সর্বনাম। আর <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">سَيِّئَةً</span> একবচন অনির্দিষ্ট বিশেষ্য। আরবি ভাষায় এ ধরনের গঠন সাধারণ বা ব্যাপক অর্থ প্রকাশ করতে পারে। অর্থাৎ শুধু একজন ব্যক্তি একটি নির্দিষ্ট অপরাধ করেছে, এমন সীমিত অর্থে বাক্যটিকে আটকে রাখা যায় না।
    </p>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      অন্যদিকে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">مِثْلَهَا</span> (মিছলাহা) শব্দটি সমরূপতা বা সমতুল্য প্রতিফল বোঝায়। কিন্তু এখানে একটি প্রশ্নের উত্তর কুরআন সরাসরি দেয়নি: প্রতিফলের সমতা কি অপরাধের প্রকৃতি ও মাত্রার সমতা, নাকি শাস্তির সময়কালের সমতাও? আয়াতটিতে কোনো সময়ের একক উল্লেখ নেই। কত বছর, কত দিন কিংবা কত সময়ের শাস্তি একটি মন্দ কাজের সমপরিমাণ হবে, সেটিও বলা হয়নি।
    </p>
    <p class="text-base sm:text-lg font-medium text-foreground leading-relaxed border-t border-border/60 pt-3">
      তাই <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">مِثْلَهَا</span>-কে এমনভাবে অনুবাদ করা যাবে না, যাতে শাস্তির সময়কাল অপরাধ সংঘটনের সময়ের সমান হয়ে যায়। আবার এর বিপরীতে অনন্তকালীন শাস্তির সঙ্গে সমতার সম্পর্ক কীভাবে প্রতিষ্ঠিত হয়, সেটিও ব্যাখ্যা ছাড়া ধরে নেওয়া যাবে না। এখানেই গবেষণার প্রকৃত সীমা।
    </p>
  </div>
</section>

<!-- Section 10 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১০</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      চূড়ান্ত গবেষণালব্ধ সিদ্ধান্ত
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখন পর্যন্ত আলোচিত আয়াতগুলোর ভিত্তিতে কয়েকটি সিদ্ধান্তে পৌঁছানো যায়:
  </p>

  <ol class="space-y-3 list-none pl-0">
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">১.</strong> মন্দ কাজের প্রতিফল অন্যায়ভাবে বাড়ানো হবে না। ${ayahLink("40-ghafir", 40, "৪০:৪০")} ও ${ayahLink("6-al-anam", 160, "৬:১৬০")} এই নীতি স্পষ্ট করেছে। এই নীতি কুরআনের অন্য কোনো আয়াতের কারণে বাতিল হয় না।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">২.</strong> কুরআনে জাহান্নামে স্থায়ী অবস্থানের স্পষ্ট ঘোষণা রয়েছে। ${ayahLink("2-al-baqarah", 81, "২:৮১")}, ${ayahLink("4-an-nisa", 93, "৪:৯৩")}, ${ayahLink("4-an-nisa", 14, "৪:১৪")}, ${ayahLink("43-az-zukhruf", 74, "৪৩:৭৪")} এবং ${ayahLink("72-al-jinn", 23, "৭২:২৩")}-এর বক্তব্য অস্বীকার করা যাবে না।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">৩.</strong> <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">خَالِدِينَ</span> শব্দটি সর্বত্র একই সময়সীমা বোঝায়, এমন সিদ্ধান্ত শুধু মূলধাতু দিয়ে প্রতিষ্ঠা করা যায় না। আবার যেখানে <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">أَبَدًا</span> রয়েছে, সেখানে অনন্তকালীন অর্থকে অস্বীকার করারও সুযোগ নেই।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">৪.</strong> জাহান্নামের অবস্থান সম্পর্কে আল্লাহর ইচ্ছাধীন ব্যতিক্রম রয়েছে। ${ayahLink("11-hud", 107, "১১:১০৭")}-এ <span class="font-arabic font-bold text-lg" dir="rtl" lang="ar">إِلَّا مَا شَاءَ رَبُّكَ</span> বাক্যাংশটি উপেক্ষা করা যাবে না। তবে এর মাধ্যমে সবাই একসময় মুক্তি পাবে, এমন সিদ্ধান্তও সরাসরি পাওয়া যায় না।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">৫.</strong> কুরআন সর্বপ্রকার অপরাধীর পরিণতিকে এক করে দেখায়নি। অপরাধ, অপরাধের প্রকৃতি, ব্যক্তির অবস্থান, সত্য প্রত্যাখ্যান, সীমালঙ্ঘন এবং অপরাধে পরিবেষ্টিত হওয়ার বিষয়গুলো বিভিন্ন আয়াতে এসেছে।
    </li>
    <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base sm:text-lg text-foreground/90 leading-relaxed">
      <strong class="font-sans text-primary mr-1">৬.</strong> ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর সমপরিমাণ প্রতিফল এবং ${ayahLink("4-an-nisa", 93, "৪:৯৩")} বা ${ayahLink("72-al-jinn", 23, "৭২:২৩")}-এর স্থায়ী শাস্তির মধ্যে সম্পর্কের পূর্ণ ব্যাখ্যা কুরআনের কোনো আয়াতে সরাসরি দেওয়া হয়নি। এখানে প্রতিফলের সমতার পরিমাপ এবং স্থায়িত্বের প্রকৃতি সম্পর্কে অতিরিক্ত অনুমান না করে সতর্ক থাকতে হবে।
    </li>
  </ol>

  <!-- Final Stance -->
  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h3 class="text-xl sm:text-2xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      আমার চূড়ান্ত অবস্থান
    </h3>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      ${ayahLink("40-ghafir", 40, "৪০:৪০")}-এর ভিত্তিতে বলা যায় না যে, কোনো মানুষই জাহান্নামে অনন্তকাল থাকবে না। আবার প্রত্যেক পাপী, প্রত্যেক ভুলকারী কিংবা প্রত্যেক মন্দ কাজ করা মানুষই অনন্তকাল জাহান্নামে থাকবে, এমন সিদ্ধান্তও কুরআনের সামগ্রিক বক্তব্য থেকে পাওয়া যায় না।
    </p>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      কুরআন একদিকে ন্যায়বিচারের সীমা নির্ধারণ করেছে, অন্যদিকে নির্দিষ্ট অপরাধী শ্রেণির জন্য স্থায়ী শাস্তির কথা বলেছে। পাশাপাশি আল্লাহর ইচ্ছাধীন ব্যতিক্রম ও ক্ষমার সুযোগও উল্লেখ করেছে।
    </p>
    <p class="text-base sm:text-lg font-bold text-foreground leading-relaxed">
      যেখানে কুরআন স্পষ্ট, সেখানে স্পষ্ট বক্তব্য গ্রহণ করতে হবে। যেখানে কুরআন কোনো বিষয় নির্দিষ্ট করেনি, সেখানে নিজের ধারণাকে কুরআনের বক্তব্য হিসেবে চালানো যাবে না। আমার মতে, ${ayahLink("4-an-nisa", 82, "৪:৮২")} মেনে চলার সবচেয়ে গুরুত্বপূর্ণ শর্ত এটিই।
    </p>
  </div>
</section>

<!-- Referenced Verses & Primary Sources -->
<section class="space-y-5 pt-4 border-t border-border/70">
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <h3 class="text-lg font-bold font-sans text-foreground">
      গবেষণায় ব্যবহৃত প্রধান উৎস ও কুরআনিক রেফারেন্স
    </h3>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
      এ গবেষণায় কুরআনের আরবি পাঠ, শব্দের রূপতত্ত্ব, মূলধাতু ও বাক্যগত বিশ্লেষণের তুলনামূলক সহায়তা হিসেবে University of Leeds-এর Quranic Arabic Corpus ব্যবহার করা হয়েছে:
    </p>
    <ul class="space-y-2 text-sm sm:text-base list-disc pl-5 text-foreground/90">
      <li>
        <a href="https://corpus.quran.com/qurandictionary.jsp?q=xld" target="_blank" rel="noopener noreferrer" class="text-primary font-medium hover:underline">
          <span class="font-arabic" dir="rtl" lang="ar">خ ل د</span> — মূলধাতুর পূর্ণাঙ্গ কুরআনিক তালিকা (Quranic Arabic Corpus)
        </a>
      </li>
      <li>
        ${ayahLink("40-ghafir", 40, "সুরা গাফির ৪০:৪০ (quraan.bd)")} • <a href="https://corpus.quran.com/translation.jsp?chapter=40&verse=40" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">শব্দ ও তুলনামূলক অনুবাদ</a>
      </li>
      <li>
        ${ayahLink("2-al-baqarah", 81, "সুরা বাকারা ২:৮১ (quraan.bd)")} • <a href="https://corpus.quran.com/translation.jsp?chapter=2&verse=81" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">শব্দ ও তুলনামূলক অনুবাদ</a>
      </li>
      <li>
        ${ayahLink("11-hud", 107, "সুরা হুদ ১১:১০৭ (quraan.bd)")} • <a href="https://corpus.quran.com/translation.jsp?chapter=11&verse=107" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">শব্দ ও তুলনামূলক অনুবাদ</a>
      </li>
      <li>
        ${ayahLink("43-az-zukhruf", 74, "সুরা যুখরুফ ৪৩:৭৪ (quraan.bd)")} • <a href="https://corpus.quran.com/translation.jsp?chapter=43&verse=74" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">শব্দ ও তুলনামূলক অনুবাদ</a>
      </li>
      <li>
        ${ayahLink("72-al-jinn", 23, "সুরা জিন ৭২:২৩ (quraan.bd)")} • <a href="https://corpus.quran.com/translation.jsp?chapter=72&verse=23" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">শব্দ ও তুলনামূলক অনুবাদ</a>
      </li>
      <li>
        ${ayahLink("98-al-bayyinah", 6, "সুরা বাইয়্যিনাহ ৯৮:৬ (quraan.bd)")} • <a href="https://corpus.quran.com/translation.jsp?chapter=98&verse=6" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">শব্দ ও তুলনামূলক অনুবাদ</a>
      </li>
    </ul>

    <div class="pt-3 border-t border-border/60">
      <p class="text-base font-medium text-foreground/95 leading-relaxed">
        <strong class="font-sans text-primary">শেষ কথা:</strong> কুরআনকে কোনো পূর্বনির্ধারিত ধর্মীয় মতবাদের পক্ষে দাঁড় করানো আমাদের গবেষণার উদ্দেশ্য নয়। কুরআনের একটি আয়াতকে অন্য আয়াতের বিরুদ্ধে দাঁড় করানোও নয়। বরং প্রতিটি আয়াতকে তার নিজস্ব ভাষা, ব্যাকরণ ও প্রেক্ষাপটে বুঝে সামগ্রিক বক্তব্য প্রতিষ্ঠা করাই গবেষণার লক্ষ্য। ${ayahLink("4-an-nisa", 82, "৪:৮২")} আমাদের সেই দায়িত্বের কথাই স্মরণ করিয়ে দেয়।
      </p>
    </div>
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
      <a href="/surah/40-ghafir/40" class="no-underline hover:underline">Surah 40:40</a> • Justice • <a href="/dictionary/khalidina-kxld" class="no-underline hover:underline">خ ل د</a>
    </span>
  </div>

  <p class="text-lg sm:text-xl font-bold font-sans text-foreground leading-snug">
    Hellfire's Duration, Divine Justice, and the Holistic Message of the Quran in Light of ${ayahLink("40-ghafir", 40, "Surah 40:40")}
  </p>

  <div class="rounded-xl bg-primary/5 border border-primary/25 p-4 sm:p-5 space-y-2">
    <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">Core Research Question</div>
    <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
      If the Quran declares that an evil deed is repaid only with its equivalent measure, how can keeping a human being in Hellfire eternally for such deeds align with justice?
    </p>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    In seeking an answer, neither of two opposing presuppositions can be assumed beforehand:
  </p>

  <ul class="space-y-2 list-disc pl-5 text-base sm:text-lg text-foreground/90">
    <li>Hellfire must be eternal, so every verse must be forced to fit that assumption.</li>
    <li>Hellfire must eventually end, so verses expressing permanence must be translated as temporary.</li>
  </ul>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    Both are predetermined conclusions. Our task is to examine Arabic lexical usage, sentence structure, immediate context, and the Quran's broader statements together.
  </p>
</div>

<!-- Criterion 4:82 -->
<section class="space-y-4">
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/4-an-nisa/82" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Primary Research Criterion: Surah An-Nisa 4:82 ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">An-Nisa 4:82</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “Then do they not deeply reflect upon the Quran? If it had been from any other than Allah, they would have found within it much contradiction.”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">
        — ${ayahLink("4-an-nisa", 82, "Surah An-Nisa, 4:82")}
      </footer>
    </blockquote>

    <p class="text-base sm:text-lg font-medium text-foreground/95 leading-relaxed">
      Therefore, no translation or interpretation of any verse is acceptable if it negates the explicit statement of another verse.
    </p>
  </div>
</section>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">1</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Primary Foundation: <a href="/surah/40-ghafir/40" class="text-primary hover:underline">Surah Ghafir 40:40</a>
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/40-ghafir/40" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Surah Ghafir (40:40) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Ghafir 40:40</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">
      مَنْ عَمِلَ سَيِّئَةً فَلَا يُجْزَىٰ إِلَّا مِثْلَهَا ۖ وَمَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَأُولَٰئِكَ يَدْخُلُونَ الْجَنَّةَ يُرْزَقُونَ فِيهَا بِغَيْرِ حِسَابٍ
    </p>
    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20">
      <p class="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
        “Whoever does an evil deed will only be recompensed with the like thereof; but whoever does righteousness, whether male or female, while being a believer — those will enter Paradise, being provided therein without account.”
      </p>
      <footer class="text-xs font-sans text-muted-foreground pt-1">— ${ayahLink("40-ghafir", 40, "Surah Ghafir, 40:40")}</footer>
    </blockquote>
  </div>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5">Word</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">Root</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">Meaning</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-sm sm:text-base">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3"><span class="font-arabic text-xl" dir="rtl" lang="ar">عَمِلَ</span> ('amila)</td>
          <td class="px-4 sm:px-5 py-3">${dictLink("tamaluna-eml", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ع م ل</span>')}</td>
          <td class="px-4 sm:px-5 py-3">To do, perform, work</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3"><span class="font-arabic text-xl" dir="rtl" lang="ar">سَيِّئَةً</span> (sayyi'atan)</td>
          <td class="px-4 sm:px-5 py-3">${dictLink("saa-swa", '<span class="font-arabic text-lg" dir="rtl" lang="ar">س و أ</span>')}</td>
          <td class="px-4 sm:px-5 py-3">Evil, harmful deed</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3"><span class="font-arabic text-xl" dir="rtl" lang="ar">يُجْزَىٰ</span> (yujza)</td>
          <td class="px-4 sm:px-5 py-3">${dictLink("najzi-jzy", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ج ز ي</span>')}</td>
          <td class="px-4 sm:px-5 py-3">Will be recompensed (passive voice)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3"><span class="font-arabic text-xl" dir="rtl" lang="ar">مِثْلَهَا</span> (mithlaha)</td>
          <td class="px-4 sm:px-5 py-3">${dictLink("kamathali-mtvl", '<span class="font-arabic text-lg" dir="rtl" lang="ar">م ث ل</span>')}</td>
          <td class="px-4 sm:px-5 py-3">Its equivalent, proportional measure</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3"><span class="font-arabic text-xl" dir="rtl" lang="ar">صَالِحًا</span> (salihan)</td>
          <td class="px-4 sm:px-5 py-3">${dictLink("l-salihati-svlhx", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ص ل ح</span>')}</td>
          <td class="px-4 sm:px-5 py-3">Righteous, constructive action</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3"><span class="font-arabic text-xl" dir="rtl" lang="ar">بِغَيْرِ حِسَابٍ</span> (bighayri hisab)</td>
          <td class="px-4 sm:px-5 py-3">${dictLink("l-hisabi-hxsb", '<span class="font-arabic text-lg" dir="rtl" lang="ar">ح س ب</span>')}</td>
          <td class="px-4 sm:px-5 py-3">Without limit or reckoning</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    Notice that <span class="font-arabic font-bold" dir="rtl" lang="ar">يُجْزَىٰ</span> is passive and <span class="font-arabic font-bold" dir="rtl" lang="ar">مِثْلَهَا</span> expresses equivalence. Evil is never repaid beyond its measure, whereas righteous deeds by believing men and women receive boundless provision in Paradise.
  </p>
</section>

<!-- Section 2 & 3 Combined Concisely -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">2–3</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Justice Without Wrong (${ayahLink("6-al-anam", 160, "6:160")}) &amp; Encompassing Sin (${ayahLink("2-al-baqarah", 81, "2:81")}–${ayahLink("2-al-baqarah", 82, "82")})
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ${ayahLink("6-al-anam", 160, "Surah Al-An'am 6:160")} repeats the same principle of ${ayahLink("40-ghafir", 40, "40:40")} and explicitly adds: <em>wa hum la yuzlamun</em> (“and they will not be wronged”). Neither verse specifies temporal units—years, days, or duration—when defining equivalence.
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    Meanwhile, ${ayahLink("2-al-baqarah", 81, "Surah Al-Baqarah 2:81")} introduces an encompassing state: <em>wa ahatat bihi khati'atuhu</em> (“and his sin has encompassed him from every side,” from ${dictLink("ahata-hxwtx", '<span class="font-arabic" dir="rtl" lang="ar">ح و ط</span>')}), distinguishing an isolated misdeed (${dictLink("saa-swa", '<span class="font-arabic" dir="rtl" lang="ar">س و أ</span>')}) from total moral encirclement (${dictLink("khatiina-kxtxa", '<span class="font-arabic" dir="rtl" lang="ar">خ ط أ</span>')}), contrasted immediately with ${ayahLink("2-al-baqarah", 82, "2:82")}.
  </p>
</section>

<!-- Section 4 & 5 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">4–5</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Usage of <span class="font-arabic text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَالِدُونَ</span> (<a href="/dictionary/khalidina-kxld" class="text-primary hover:underline">خ ل د</a>), <span class="font-arabic text-2xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">أَبَدًا</span>, and the Exception Clause (${ayahLink("11-hud", 107, "11:107")})
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    The root <span class="font-arabic font-bold" dir="rtl" lang="ar">خ ل د</span> appears 87 times in the Quran (74 times as <span class="font-arabic font-bold" dir="rtl" lang="ar">خَالِد</span>). In ${ayahLink("7-al-araf", 176, "7:176")} (<em>akhlada ilal-ard</em>) and ${ayahLink("104-al-humazah", 3, "104:3")} (<em>akhladahu</em>), meaning depends on context. However, the presence or absence of ${dictLink("abadan-abd", '<span class="font-arabic" dir="rtl" lang="ar">أَبَدًا</span>')} alone does not justify assuming every instance of <em>khalidun</em> in Hellfire verses means temporary stay, nor diluting verses where <em>abada</em> explicitly appears.
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    In Surah Hud (${ayahLink("11-hud", 106, "11:106")}, ${ayahLink("11-hud", 107, "107")}, ${ayahLink("11-hud", 108, "108")}), both Hellfire and Paradise carry the clause <em>ma damatis-samawatu wal-ard illa ma sha'a rabbuk</em> (“except what your Lord wills,” ${dictLink("shayin-sxya", '<span class="font-arabic" dir="rtl" lang="ar">ش ي أ</span>')}). Yet while ${ayahLink("11-hud", 108, "11:108")} adds “a gift uninterrupted” for Paradise, ${ayahLink("11-hud", 107, "11:107")} leaves the practical operation of the divine exception unspecified.
  </p>
</section>

<!-- Section 6, 7 & 8 Summary Table -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">6–8</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Harmonizing Justice, Permanence, and Forgiveness Across the Quran
    </h2>
  </div>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5">Verse</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">Core Statement</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-sm sm:text-base">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("40-ghafir", 40, "40:40")}</td>
          <td class="px-4 sm:px-5 py-3">Evil is repaid strictly with its equivalent</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("6-al-anam", 160, "6:160")}</td>
          <td class="px-4 sm:px-5 py-3">No disproportionate increase; none will be wronged</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("2-al-baqarah", 81, "2:81")}</td>
          <td class="px-4 sm:px-5 py-3">Total encirclement by sin leads to lasting Fire</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("4-an-nisa", 14, "4:14")} &amp; ${ayahLink("4-an-nisa", 93, "4:93")}</td>
          <td class="px-4 sm:px-5 py-3">Abiding punishment for willful defiance or intentional murder of a believer</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("11-hud", 107, "11:107")}</td>
          <td class="px-4 sm:px-5 py-3">Abiding in Hellfire subject to the exception of Allah's will</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("43-az-zukhruf", 74, "43:74")}–${ayahLink("43-az-zukhruf", 77, "77")}</td>
          <td class="px-4 sm:px-5 py-3">Unrelenting torment; criminals told “you will remain (<em>makithun</em>)”</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("72-al-jinn", 23, "72:23")} &amp; ${ayahLink("98-al-bayyinah", 6, "98:6")}</td>
          <td class="px-4 sm:px-5 py-3">Permanent abode explicitly stated (<span class="font-arabic" dir="rtl" lang="ar">خَالِدِينَ فِيهَا أَبَدًا</span> in 72:23)</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-semibold whitespace-nowrap">${ayahLink("39-az-zumar", 53, "39:53")}–${ayahLink("39-az-zumar", 54, "54")}</td>
          <td class="px-4 sm:px-5 py-3">Call to repentance and mercy before punishment arrives</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<!-- Conclusion -->
<section class="space-y-5 pt-2">
  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      Final Research Position
    </h2>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      On the basis of ${ayahLink("40-ghafir", 40, "40:40")}, one cannot claim that no human being will remain in Hellfire forever—since verses such as ${ayahLink("2-al-baqarah", 81, "2:81")}, ${ayahLink("4-an-nisa", 93, "4:93")}, ${ayahLink("43-az-zukhruf", 74, "43:74")}, and ${ayahLink("72-al-jinn", 23, "72:23")} state permanent abiding clearly. Yet neither does the Quran teach that every sinner or wrongdoer suffers eternal punishment. Where the Quran is explicit, we accept its clear statement; where it leaves temporal equivalence or Allah's exception in ${ayahLink("11-hud", 107, "11:107")} unspecified, we must not impose conjecture as Quranic doctrine—fulfilling the standard of ${ayahLink("4-an-nisa", 82, "4:82")}.
    </p>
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
  const sqlOutFlagIdx = process.argv.indexOf("--sql-out");
  const d1SqlPath =
    sqlOutFlagIdx !== -1 && process.argv[sqlOutFlagIdx + 1]
      ? path.resolve(process.argv[sqlOutFlagIdx + 1])
      : path.resolve("scripts/insert-article-surah-40-40-eternal-punishment.sql");
  fs.mkdirSync(path.dirname(d1SqlPath), { recursive: true });

  const escapeSql = (str) => {
    if (str === null || str === undefined) return "NULL";
    return "'" + String(str).replace(/'/g, "''") + "'";
  };

  const splitChunks = (str, maxLen = 18000) => {
    const out = [];
    for (let i = 0; i < str.length; i += maxLen) {
      out.push(str.slice(i, i + maxLen));
    }
    return out;
  };

  const bnChunks = splitChunks(CONTENT_BN, 18000);
  const enChunks = splitChunks(CONTENT_EN, 18000);

  const sqlStatements = [
    `INSERT OR REPLACE INTO articles (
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
  ${escapeSql(bnChunks[0] || "")},
  ${escapeSql(enChunks[0] || "")},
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
);`,
    ...bnChunks.slice(1).map(
      (chunk) =>
        `UPDATE articles SET content_bn = content_bn || ${escapeSql(chunk)} WHERE id = ${escapeSql(ARTICLE_ID)};`
    ),
    ...enChunks.slice(1).map(
      (chunk) =>
        `UPDATE articles SET content_en = content_en || ${escapeSql(chunk)} WHERE id = ${escapeSql(ARTICLE_ID)};`
    ),
  ];

  const sql = sqlStatements.join("\n\n") + "\n";

  fs.writeFileSync(d1SqlPath, sql, "utf-8");
  console.log(
    "Generated chunked D1 SQL file at:",
    d1SqlPath,
    `(bnChunks=${bnChunks.length}, enChunks=${enChunks.length})`
  );

  // 5. Optional best-effort Supabase mirror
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

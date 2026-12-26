import fs from "node:fs";
import path from "node:path";

const ARTICLE_ID = "e4229a8f-6b1c-4d93-9e42-557400422901";
const SLUG = "surah-shura-42-29-life-beyond-earth";
const TITLE_BN =
  "সূরা ৪২:২৯ এবং পৃথিবীর বাইরে প্রাণের অস্তিত্ব: কুরআনের ভাষা, শব্দার্থ ও পারস্পরিক সামঞ্জস্যের আলোকে একটি পর্যালোচনা";
const TITLE_EN =
  "Surah Ash-Shura (42:29) and Life Beyond Earth: A Linguistic, Semantic, and Intra-Quranic Consistency Review";
const EXCERPT_BN =
  "সূরা আশ-শূরা (৪২:২৯)-এ 'দাব্বাহ' (دَابَّة) ও 'আকাশমণ্ডলী-পৃথিবী' কি পৃথিবীর বাইরে প্রাণের অস্তিত্ব প্রমাণ করে? সূরা আন-নিসা (৪:৮২)-এর সামঞ্জস্যের মানদণ্ডে সূরা আশ-শূরা (৪২:২৯, ৪২:৩০), আন-নূর (২৪:৪৫) এবং আন-নাহল (১৬:৪৯)-এর শব্দমূল ও ব্যাকরণভিত্তিক পর্যালোচনা।";
const EXCERPT_EN =
  "Does Surah Ash-Shura (42:29) prove life beyond Earth? A root-word, grammatical, and intra-Quranic consistency review of dabbah and 'the heavens and the earth' alongside An-Nisa (4:82), An-Nur (24:45), An-Nahl (16:49), and Ash-Shura (42:30).";

const NOW_ISO = new Date().toISOString();
const READING_TIME_MINUTES = 9;

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "সূরা আশ-শূরা ৪২:২৯",
  "দাব্বাহ",
  "সূরা আন-নূর ২৪:৪৫",
  "সূরা আন-নাহল ১৬:৪৯",
  "সূরা আন-নিসা ৪:৮২",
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

const arInline = (text) =>
  `<bdi class="font-arabic font-bold text-lg sm:text-xl inline-block px-0.5 text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">${text}</bdi>`;

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      কুরআনিক গবেষণা ও শব্দমূল বিশ্লেষণ
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      সূরা ৪২:২৯ • <span class="font-arabic" dir="rtl" lang="ar">د ب ب</span> • ৪:৮২ মানদণ্ড
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ${ayahLink("42-ash-shura", 29, "সূরা আশ-শূরা ৪২:২৯")}-এ ব্যবহৃত ${arInline("دَابَّة")} (দাব্বাহ) এবং ${arInline("السَّمَاوَاتِ وَالْأَرْضِ")} (আকাশমণ্ডলী ও পৃথিবী) শব্দযুগলের প্রকৃত অর্থ কী—এবং তা কি পৃথিবীর বাইরে প্রাণের অস্তিত্বের অকাট্য প্রমাণ হিসেবে উপস্থাপন করা যায়? ${ayahLink("4-an-nisa", 82, "সূরা আন-নিসা ৪:৮২")}-এর পারস্পরিক সামঞ্জস্যের নীতিতে ${ayahLink("24-an-nur", 45, "সূরা ২৪:৪৫")}, ${ayahLink("16-an-nahl", 49, "১৬:৪৯")} ও ${ayahLink("42-ash-shura", 30, "৪২:৩০")}-এর আলোকে একটি নির্মোহ ভাষাগত ও ব্যাকরণভিত্তিক পর্যালোচনা।
  </p>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      গবেষণার মূল প্রশ্ন
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা আশ-শূরা (${ayahLink("42-ash-shura", 29, "৪২:২৯")})-এর একটি প্রচলিত ব্যাখ্যা হলো, আল্লাহ আকাশমণ্ডলী ও পৃথিবী উভয়ের মধ্যে প্রাণী ছড়িয়ে দিয়েছেন। এই ব্যাখ্যার ভিত্তিতে অনেকে পৃথিবীর বাইরেও প্রাণের অস্তিত্বের প্রমাণ হিসেবে আয়াতটি উপস্থাপন করেন।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কিন্তু প্রশ্ন হলো, আয়াতটি কি সত্যিই পৃথিবীর বাইরে প্রাণের অস্তিত্ব প্রমাণ করে? নাকি এখানে কুরআনের শব্দ, বাক্যগঠন ও প্রসঙ্গের বাইরে গিয়ে একটি সম্ভাবনাকে নিশ্চিত বক্তব্যে পরিণত করা হচ্ছে?
  </p>

  <div class="rounded-2xl bg-card border border-border/80 p-5 sm:p-6 shadow-xs space-y-3">
    <h3 class="text-base sm:text-lg font-bold font-sans text-primary">
      এই গবেষণায় চারটি বিষয়কে গুরুত্ব দেওয়া হবে:
    </h3>
    <ol class="space-y-2.5 list-none pl-0">
      <li class="flex items-start gap-2.5 text-base text-foreground/90">
        <span class="inline-flex items-center justify-center size-6 rounded-md bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs shrink-0 mt-0.5">১</span>
        <span>দাব্বাহ (${arInline("دَابَّة")}) শব্দের প্রকৃত অর্থ ও ব্যবহার।</span>
      </li>
      <li class="flex items-start gap-2.5 text-base text-foreground/90">
        <span class="inline-flex items-center justify-center size-6 rounded-md bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs shrink-0 mt-0.5">২</span>
        <span>আকাশমণ্ডলী ও পৃথিবী সম্পর্কে কুরআনের বক্তব্য।</span>
      </li>
      <li class="flex items-start gap-2.5 text-base text-foreground/90">
        <span class="inline-flex items-center justify-center size-6 rounded-md bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs shrink-0 mt-0.5">৩</span>
        <span>সূরা ৪২:২৯-এর সঙ্গে সূরা ${ayahLink("24-an-nur", 45, "২৪:৪৫")} ও ${ayahLink("16-an-nahl", 49, "১৬:৪৯")}-এর সম্পর্ক।</span>
      </li>
      <li class="flex items-start gap-2.5 text-base text-foreground/90">
        <span class="inline-flex items-center justify-center size-6 rounded-md bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] font-sans font-bold text-xs shrink-0 mt-0.5">৪</span>
        <span>সূরা ${ayahLink("4-an-nisa", 82, "৪:৮২")}-এর সামঞ্জস্যের নীতিতে প্রচলিত ব্যাখ্যাগুলোর পরীক্ষা।</span>
      </li>
    </ol>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে একটি মৌলিক পার্থক্য শুরুতেই পরিষ্কার করা দরকার:
  </p>

  <div class="rounded-xl bg-primary/5 border border-primary/25 p-4 sm:p-5 space-y-2">
    <p class="text-base sm:text-lg font-bold text-foreground leading-relaxed">
      কোনো আয়াত থেকে একটি বিষয়ের সম্ভাবনা তৈরি হওয়া আর সেই বিষয়টি আয়াত দ্বারা প্রমাণিত হওয়া এক কথা নয়।
    </p>
    <p class="text-sm sm:text-base text-foreground/85 leading-relaxed">
      কুরআনের গবেষণায় এই পার্থক্য অক্ষুণ্ণ রাখা জরুরি।
    </p>
  </div>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      গবেষণার মূল মানদণ্ড: সূরা আন-নিসা ৪:৮২
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/4-an-nisa/82" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আন-নিসা ৪:৮২ ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">An-Nisa 4:82</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِنْدِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Afalā yatadabbarūnal-Qur'ān, wa law kāna min ʿindi ghayrillāhi lawajadū fīhi ikhtilāfan kathīrā.
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rounded-xl bg-muted/30 p-4 border border-border/70 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-muted-foreground">প্রচলিত অনুবাদ</div>
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
          তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা-ভাবনা করে না? যদি এটি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে অনেক অসংগতি পেত।
        </p>
      </div>
      <div class="rounded-xl bg-primary/5 p-4 border border-primary/25 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">গবেষণাভিত্তিক অনুবাদ</div>
        <p class="text-sm sm:text-base font-medium text-foreground leading-relaxed">
          তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা-গবেষণা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তাহলে তারা এর মধ্যে প্রচুর অসামঞ্জস্য খুঁজে পেত।
        </p>
      </div>
    </div>
  </div>

  <div class="space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">গুরুত্বপূর্ণ শব্দের বিশ্লেষণ</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold font-sans text-foreground">${arInline("يَتَدَبَّرُونَ")} — ইয়াতাদাব্বারূন</span>
          <span class="text-xs px-2 py-0.5 rounded bg-muted font-sans">মূল: ${dictLink("mudbirina-dbr", '<span class="font-arabic" dir="rtl" lang="ar">د ب ر</span>')} (দা-বা-রা)</span>
        </div>
        <p class="text-sm sm:text-base text-foreground/90"><strong>অর্থ:</strong> কোনো বিষয়ের পরিণতি, অন্তর্নিহিত সম্পর্ক ও গভীর তাৎপর্য নিয়ে চিন্তা করা।</p>
        <p class="text-xs sm:text-sm text-muted-foreground font-sans"><strong>রূপ:</strong> Form V, مضارع (বর্তমান/ভবিষ্যৎ ক্রিয়া), বহুবচন।</p>
      </div>

      <div class="p-4 sm:p-5 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold font-sans text-foreground">${arInline("اخْتِلَافًا")} — ইখতিলাফান</span>
          <span class="text-xs px-2 py-0.5 rounded bg-muted font-sans">মূল: ${dictLink("yakhtalifuna-kxlf", '<span class="font-arabic" dir="rtl" lang="ar">خ ل ف</span>')} (খা-লাম-ফা)</span>
        </div>
        <p class="text-sm sm:text-base text-foreground/90"><strong>অর্থ:</strong> পার্থক্য, বিরোধ, অসামঞ্জস্য, পরস্পরবিরোধী অবস্থান।</p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এই আয়াতের আলোকে গবেষণার নীতি হলো, একটি আয়াতের ব্যাখ্যা দাঁড় করাতে গিয়ে অন্য আয়াতের বক্তব্যকে উপেক্ষা করা যাবে না। একটি সম্ভাব্য অর্থকে প্রতিষ্ঠা করতে গিয়ে অন্যত্র ব্যবহৃত একই শব্দের সুস্পষ্ট অর্থ ও প্রাসঙ্গিকতা নষ্ট করা যাবে না।
  </p>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৩</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      সূরা আশ-শূরা ৪২:২৯: মূল আলোচ্য আয়াত
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/42-ash-shura/29" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আশ-শূরা ৪২:২৯ ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Ash-Shura 42:29</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَثَّ فِيهِمَا مِنْ دَابَّةٍ ۚ وَهُوَ عَلَىٰ جَمْعِهِمْ إِذَا يَشَاءُ قَدِيرٌ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Wa min āyātihī khalqu as-samāwāti wal-arḍi wa mā baththa fīhimā min dābbah, wa huwa ʿalā jamʿihim idhā yashāʾu qadīr.
    </div>

    <blockquote class="rounded-xl bg-primary/5 p-4 sm:p-5 border border-primary/20 space-y-2">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">প্রচলিত অনুবাদ</div>
      <p class="text-base sm:text-lg font-medium text-foreground leading-relaxed">
        “তাঁর নিদর্শনাবলির মধ্যে রয়েছে আকাশমণ্ডলী ও পৃথিবীর সৃষ্টি এবং এ দুটিতে তিনি যেসব জীবজন্তু ছড়িয়ে দিয়েছেন সেগুলোর সৃষ্টি। আর তিনি যখন ইচ্ছা করেন, তখন তাদের সবাইকে একত্রিত করতে সক্ষম।”
      </p>
    </blockquote>
  </div>

  <!-- Word Analysis Table -->
  <div class="space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">শব্দের বিশ্লেষণ</h3>
    <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
      <table class="w-full text-left border-collapse font-sans">
        <thead>
          <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
            <th scope="col" class="px-4 sm:px-5 py-3.5">আরবি</th>
            <th scope="col" class="px-4 sm:px-5 py-3.5">উচ্চারণ</th>
            <th scope="col" class="px-4 sm:px-5 py-3.5">অর্থ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60 text-sm sm:text-base">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">وَمِنْ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">ওয়া মিন</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">এবং এর মধ্যে</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">آيَاتِهِ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">আয়াতিহি</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">তাঁর নিদর্শনসমূহ</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">خَلْقُ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">খালকু</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">সৃষ্টি / সৃজন</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">السَّمَاوَاتِ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">আস-সামাওয়াতি</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">আকাশমণ্ডলীসমূহ</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">وَالْأَرْضِ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">ওয়াল-আরদি</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">এবং পৃথিবী</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">وَمَا</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">ওয়া মা</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">এবং যা কিছু</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">بَثَّ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">বাথ্থা</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">ছড়িয়ে দিয়েছেন / বিস্তার করেছেন</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">فِيهِمَا</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">ফীহিমা</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">এ দুটির মধ্যে</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">مِنْ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">মিন</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">কোনো / যা কিছু</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors bg-[#d4af37]/5">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl font-bold text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">دَابَّةٍ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-bold">দাব্বাহ</td>
            <td class="px-4 sm:px-5 py-2.5 font-semibold text-foreground">বিচরণশীল প্রাণী</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">وَهُوَ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">ওয়া হুয়া</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">এবং তিনি</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">عَلَىٰ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">আলা</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">করতে / উপর</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">جَمْعِهِمْ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">জামইহিম</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">তাদের একত্রিত করা</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">إِذَا</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">ইযা</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">যখন</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">يَشَاءُ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">ইয়াশাউ</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">তিনি ইচ্ছা করেন</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-2.5"><bdi class="font-arabic text-xl text-[#0b0f13] dark:text-[#ecd599]" dir="rtl" lang="ar">قَدِيرٌ</bdi></td>
            <td class="px-4 sm:px-5 py-2.5 font-medium">কাদীর</td>
            <td class="px-4 sm:px-5 py-2.5 text-foreground/90">পূর্ণ ক্ষমতাবান</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Root analysis cards -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 shadow-xs space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      দাব্বাহ (${arInline("دَابَّة")}) শব্দের রুট বিশ্লেষণ
    </h3>
    <p class="text-sm sm:text-base font-sans text-muted-foreground">
      <strong class="text-foreground">মূল:</strong> ${dictLink("dabbatin-dbb", '<span class="font-arabic text-lg" dir="rtl" lang="ar">د ب ب</span>')} (দা-বা-বা)। এই মূলের শব্দের মধ্যে চলাচল, ধীরে অগ্রসর হওয়া ও বিচরণ করার ধারণা রয়েছে।
    </p>
    <p class="text-base text-foreground/90 leading-relaxed">
      ${arInline("دَابَّة")} হলো এই মূল থেকে গঠিত একটি বিশেষ্য। এটি এমন চলমান প্রাণী বা প্রাণিজ সত্তাকে বোঝায়, যা নিজস্বভাবে চলাচল করে। এখানে একটি গুরুত্বপূর্ণ পার্থক্য রয়েছে:
    </p>
    <ul class="space-y-1.5 list-disc pl-5 text-base text-foreground/90">
      <li>${arInline("دَابَّة")} একটি বিশেষ্য।</li>
      <li>শুধু বিচরণশীল একটি বিশেষণধর্মী প্রকাশ।</li>
      <li>‘সত্তা’ শব্দটি মূল আরবিতে নেই।</li>
      <li>‘গ্রহ-নক্ষত্র’ শব্দটিরও এখানে কোনো উল্লেখ নেই।</li>
    </ul>
    <p class="text-base font-medium text-foreground">
      তাই দাব্বাহকে কেবল ‘বিচরণশীল সত্তা’ অনুবাদ করলে অর্থের পরিসর অযথা বিস্তৃত হয়ে যায়। আবার ‘গ্রহ-নক্ষত্র’ বোঝানোও শব্দটির প্রতিষ্ঠিত অর্থ নয়।
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2.5">
      <h3 class="text-lg font-bold font-sans text-foreground">${arInline("بَثَّ")} — বাথ্থা</h3>
      <p class="text-sm font-sans text-muted-foreground"><strong>মূল:</strong> ${dictLink("wabatha-btvtv", '<span class="font-arabic text-base" dir="rtl" lang="ar">ب ث ث</span>')} (বা-ছা-ছা)</p>
      <p class="text-base text-foreground/90"><strong>অর্থ:</strong> ছড়িয়ে দেওয়া, বিস্তার করা, বিভিন্ন স্থানে ছড়িয়ে দেওয়া। এখানে সৃষ্টির পাশাপাশি বিস্তারের বিষয়টি এসেছে।</p>
    </div>
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2.5">
      <h3 class="text-lg font-bold font-sans text-foreground">${arInline("فِيهِمَا")} — ফীহিমা</h3>
      <p class="text-sm font-sans text-muted-foreground">এটি দুটি বিষয়ের প্রতি নির্দেশ করছে:</p>
      <ul class="space-y-1 list-disc pl-5 text-sm sm:text-base text-foreground/90">
        <li>${dictLink("l-samawati-smw", '<span class="font-arabic text-base" dir="rtl" lang="ar">السَّمَاوَاتِ</span>')} — আকাশমণ্ডলীসমূহ।</li>
        <li>${dictLink("l-ardi-ardx", '<span class="font-arabic text-base" dir="rtl" lang="ar">الْأَرْضِ</span>')} — পৃথিবী।</li>
      </ul>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ব্যাকরণগতভাবে ${arInline("فِيهِمَا")} দ্বিবচন। সুতরাং বাক্যটির সরাসরি গঠন হলো, আকাশমণ্ডলী ও পৃথিবী উভয়ের মধ্যে দাব্বাহ বিস্তার করা হয়েছে। কিন্তু এখানেই একটি গুরুত্বপূর্ণ ব্যাখ্যাগত সীমারেখা আছে:
  </p>

  <div class="rounded-2xl bg-amber-500/10 border border-amber-500/35 p-5 sm:p-6 space-y-3">
    <p class="text-base sm:text-lg font-bold text-foreground leading-relaxed">
      আকাশমণ্ডলী ও পৃথিবী উভয়ের উল্লেখ থাকলেই পৃথিবীর বাইরে গ্রহ-নক্ষত্রে প্রাণের অস্তিত্ব প্রমাণিত হয় না।
    </p>
    <p class="text-sm sm:text-base text-foreground/90">কারণ আয়াতটি কোথাও বলে না যে:</p>
    <ul class="space-y-1.5 list-disc pl-5 text-sm sm:text-base text-foreground/90">
      <li>পৃথিবীর বাইরে অন্য কোনো গ্রহে প্রাণ রয়েছে;</li>
      <li>অন্য কোনো গ্যালাক্সিতে প্রাণ রয়েছে;</li>
      <li>পৃথিবীর বাইরের কোনো প্রাণের বৈশিষ্ট্য কী;</li>
      <li>কিংবা পৃথিবীর প্রাণিজগতের অনুরূপ প্রাণ অন্য কোথাও রয়েছে।</li>
    </ul>
    <p class="text-sm sm:text-base font-medium text-foreground">
      আয়াতটি এসব বিষয়ে নীরব। অতএব, আয়াতের বক্তব্যকে আধুনিক জ্যোতির্বিজ্ঞানের নির্দিষ্ট কোনো ধারণার সঙ্গে অভিন্ন করে ফেলা যাবে না।
    </p>
  </div>
</section>

<!-- Section 4 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৪</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      সূরা আন-নূর ২৪:৪৫: দাব্বাহ শব্দের অর্থ নির্ধারণে গুরুত্বপূর্ণ প্রমাণ
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ৪২:২৯-এর দাব্বাহ শব্দটি বোঝার জন্য কুরআনের আরেকটি ব্যবহার অত্যন্ত গুরুত্বপূর্ণ।
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/24-an-nur/45" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আন-নূর ২৪:৪৫ ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">An-Nur 24:45</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَاللَّهُ خَلَقَ كُلَّ دَابَّةٍ مِنْ مَاءٍ ۖ فَمِنْهُمْ مَنْ يَمْشِي عَلَىٰ بَطْنِهِ وَمِنْهُمْ مَنْ يَمْشِي عَلَىٰ رِجْلَيْنِ وَمِنْهُمْ مَنْ يَمْشِي عَلَىٰ أَرْبَعٍ ۚ يَخْلُقُ اللَّهُ مَا يَشَاءُ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Wallāhu khalaqa kulla dābbatin min māʾ. Fa-minhum man yamshī ʿalā baṭnihi wa-minhum man yamshī ʿalā rijlayni wa-minhum man yamshī ʿalā arbaʿ. Yakhluqu Allāhu mā yashāʾ. Inna Allāha ʿalā kulli shayʾin qadīr.
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rounded-xl bg-muted/30 p-4 border border-border/70 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-muted-foreground">প্রচলিত অনুবাদ</div>
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
          আল্লাহ প্রত্যেক প্রাণীকে পানি থেকে সৃষ্টি করেছেন। তাদের কেউ পেটের ওপর ভর করে চলে, কেউ দুই পায়ে চলে এবং কেউ চার পায়ে চলে। আল্লাহ যা ইচ্ছা সৃষ্টি করেন। নিশ্চয়ই আল্লাহ সবকিছুর ওপর ক্ষমতাবান।
        </p>
      </div>
      <div class="rounded-xl bg-primary/5 p-4 border border-primary/25 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">গবেষণাভিত্তিক অনুবাদ</div>
        <p class="text-sm sm:text-base font-medium text-foreground leading-relaxed">
          আল্লাহ প্রত্যেক দাব্বাহকে পানি থেকে সৃষ্টি করেছেন। তাদের মধ্যে কেউ পেটের ওপর ভর করে চলাচল করে, কেউ দুই পায়ে চলাচল করে এবং কেউ চার পায়ে চলাচল করে। আল্লাহ যা ইচ্ছা সৃষ্টি করেন। নিশ্চয়ই আল্লাহ সবকিছুর ওপর পূর্ণ ক্ষমতাবান।
        </p>
      </div>
    </div>
  </div>

  <!-- Grammar & Root Breakdown -->
  <div class="space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">শব্দ ও ব্যাকরণ বিশ্লেষণ</h3>
    <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
      <table class="w-full text-left border-collapse font-sans">
        <thead>
          <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
            <th scope="col" class="px-4 sm:px-5 py-3">শব্দ</th>
            <th scope="col" class="px-4 sm:px-5 py-3">মূলধাতু</th>
            <th scope="col" class="px-4 sm:px-5 py-3">ব্যাখ্যা ও অর্থ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60 text-sm sm:text-base">
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium">${arInline("كُلَّ")} (কুল্লা)</td>
            <td class="px-4 sm:px-5 py-3 text-muted-foreground">—</td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">প্রত্যেক, সব</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium">${arInline("دَابَّةٍ")} (দাব্বাতিন)</td>
            <td class="px-4 sm:px-5 py-3">${dictLink("dabbatin-dbb", '<span class="font-arabic text-lg" dir="rtl" lang="ar">د ب ب</span>')} (দা-বা-বা)</td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">এখানে দাব্বাহ শব্দটি ${arInline("كُلَّ")}-এর সঙ্গে যুক্ত হয়ে প্রত্যেক চলমান প্রাণীকে নির্দেশ করছে</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium">${arInline("مِنْ مَاءٍ")} (মিন মা-ইন)</td>
            <td class="px-4 sm:px-5 py-3">${dictLink("maan-mwh", '<span class="font-arabic text-lg" dir="rtl" lang="ar">م و ه</span>')}</td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">পানি থেকে</td>
          </tr>
          <tr class="hover:bg-muted/30 transition-colors">
            <td class="px-4 sm:px-5 py-3 font-medium">${arInline("يَمْشِي")} (ইয়ামশী)</td>
            <td class="px-4 sm:px-5 py-3">${dictLink("yamshi-msxy", '<span class="font-arabic text-lg" dir="rtl" lang="ar">م ش ي</span>')} (মীম-শীন-ইয়া)</td>
            <td class="px-4 sm:px-5 py-3 text-foreground/90">হাঁটা, চলাচল করা</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-3">
    <p class="text-base text-foreground/90 font-medium">এই আয়াতে দাব্বাহর পরিচয় পরবর্তী বাক্যের মাধ্যমে আরও পরিষ্কার হয়েছে:</p>
    <ul class="space-y-1.5 list-disc pl-5 text-base text-foreground/90">
      <li>কেউ পেটের ওপর ভর করে চলে।</li>
      <li>কেউ দুই পায়ে চলে।</li>
      <li>কেউ চার পায়ে চলে।</li>
    </ul>
    <p class="text-base text-foreground/90 leading-relaxed pt-1">
      এখানে আলোচ্য বিষয় নিঃসন্দেহে প্রাণিজগতের চলাচল ও সৃষ্টির বৈচিত্র্য। এখানে গ্রহ, নক্ষত্র, গ্যালাক্সি কিংবা জ্যোতির্বৈজ্ঞানিক কক্ষপথের কোনো প্রসঙ্গ নেই।
    </p>
  </div>

  <div class="space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
      ${ayahLink("24-an-nur", 45, "২৪:৪৫")} থেকে ${ayahLink("42-ash-shura", 29, "৪২:২৯")}-এর জন্য কী শিক্ষা পাওয়া যায়?
    </h3>
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
      দুটি আয়াতেই দাব্বাহ শব্দটি এসেছে। ২৪:৪৫-এ শব্দটির অর্থ প্রাণিজগতের সঙ্গে সুস্পষ্টভাবে সম্পর্কিত। তাই ৪২:২৯-এ এসে দাব্বাহ শব্দটিকে হঠাৎ গ্রহ-নক্ষত্র বা যেকোনো চলমান বস্তুর অর্থে ব্যবহার করা ভাষাগতভাবে সমর্থনযোগ্য নয়। তবে ২৪:৪৫-এর বাক্যগত প্রসঙ্গ থেকে ৪২:২৯-এর আকাশমণ্ডলীতে কী ধরনের দাব্বাহ রয়েছে, তা নিশ্চিত করে বলা যায় না।
    </p>
    <ol class="space-y-2.5 list-none pl-0">
      <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base text-foreground/90">
        <strong class="font-sans text-primary mr-1.5">১.</strong> দাব্বাহকে গ্রহ-নক্ষত্রের সমার্থক করা যাবে না।
      </li>
      <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base text-foreground/90">
        <strong class="font-sans text-primary mr-1.5">২.</strong> ৪২:২৯-এর আকাশমণ্ডলী-সংক্রান্ত অংশের প্রকৃতি সম্পর্কে অতিরিক্ত সিদ্ধান্ত চাপিয়ে দেওয়া যাবে না।
      </li>
    </ol>
  </div>
</section>

<!-- Section 5 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৫</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      সূরা আন-নাহল ১৬:৪৯: দাব্বাহ ও মালাইকার পৃথক উল্লেখ
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    আগের আলোচনায় এই আয়াতটি উল্লেখ করা হয়েছিল। তাই এর ভাষাগত অবস্থানও পরীক্ষা করা প্রয়োজন।
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/16-an-nahl/49" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আন-নাহল ১৬:৪৯ ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">An-Nahl 16:49</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَلِلَّهِ يَسْجُدُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مِنْ دَابَّةٍ وَالْمَلَائِكَةُ وَهُمْ لَا يَسْتَكْبِرُونَ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Wa lillāhi yasjudu mā fis-samāwāti wa mā fil-arḍi min dābbatin wal-malāʾikatu wa hum lā yastakbirūn.
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rounded-xl bg-muted/30 p-4 border border-border/70 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-muted-foreground">প্রচলিত অনুবাদ</div>
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
          আকাশমণ্ডলী ও পৃথিবীতে যা কিছু জীবজন্তু রয়েছে এবং ফেরেশতাগণ, সবাই আল্লাহকে সিজদা করে। আর তারা অহংকার করে না।
        </p>
      </div>
      <div class="rounded-xl bg-primary/5 p-4 border border-primary/25 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">গবেষণাভিত্তিক অনুবাদ</div>
        <p class="text-sm sm:text-base font-medium text-foreground leading-relaxed">
          আকাশমণ্ডলী ও পৃথিবীতে যা কিছু রয়েছে, তাদের মধ্যে বিচরণশীল প্রাণী এবং মালাইকারাও আল্লাহর কাছে আনুগত্য প্রকাশ করে; তারা অহংকার করে না।
        </p>
      </div>
    </div>
  </div>

  <div class="space-y-3">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">শব্দ বিশ্লেষণ</h3>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-4 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
        <div class="font-bold font-sans text-foreground">${arInline("يَسْجُدُ")} — ইয়াসজুদু</div>
        <div class="text-xs font-sans text-muted-foreground">মূল: ${dictLink("l-masjidi-sjd", '<span class="font-arabic text-base" dir="rtl" lang="ar">س ج د</span>')} (সীন-জীম-দাল)</div>
        <p class="text-sm text-foreground/90">প্রচলিত অর্থ: সিজদা করা, অবনত হওয়া। গবেষণায় ব্যবহৃত অর্থগত পার্থক্য অনুযায়ী এখানে আল্লাহর প্রতি আনুগত্য ও তাঁর বিধানের অধীনতা প্রকাশের দিকটিও বিবেচনাযোগ্য।</p>
      </div>
      <div class="p-4 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
        <div class="font-bold font-sans text-foreground">${arInline("دَابَّةٍ")} — দাব্বাতিন</div>
        <div class="text-xs font-sans text-muted-foreground">মূল: ${dictLink("dabbatin-dbb", '<span class="font-arabic text-base" dir="rtl" lang="ar">د ب ب</span>')} (দা-বা-বা)</div>
        <p class="text-sm text-foreground/90">অর্থ: বিচরণশীল প্রাণী।</p>
      </div>
      <div class="p-4 rounded-xl bg-card border border-border/80 shadow-xs space-y-2">
        <div class="font-bold font-sans text-foreground">${arInline("الْمَلَائِكَةُ")} — আল-মালাইকা</div>
        <div class="text-xs font-sans text-muted-foreground">মূল: ${dictLink("l-malaikatu-mlk", '<span class="font-arabic text-base" dir="rtl" lang="ar">م ل ك</span>')}</div>
        <p class="text-sm text-foreground/90">একটি পৃথকভাবে উল্লেখিত শব্দ।</p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে বাক্যগঠনের একটি বিষয় লক্ষণীয়: দাব্বাহ এবং মালাইকা আলাদা করে উল্লেখ করা হয়েছে। এই আয়াত থেকে পৃথিবীর বাইরে প্রাণের অস্তিত্বের কোনো নির্দিষ্ট প্রমাণ প্রতিষ্ঠিত হয় না। আবার আকাশমণ্ডলীর উল্লেখ আছে বলে দাব্বাহকে গ্রহ-নক্ষত্রের অর্থে নেওয়ারও সুযোগ তৈরি হয় না। এখানে মূল বক্তব্য হলো, আল্লাহর প্রতি সৃষ্টির আনুগত্য।
  </p>

  <div class="rounded-2xl bg-card border-l-4 border-[#d4af37] p-5 shadow-xs space-y-2.5">
    <h3 class="text-base sm:text-lg font-bold font-sans text-foreground">একটি ব্যাকরণগত সতর্কতা</h3>
    <p class="text-base text-center font-arabic font-bold text-[#0b0f13] dark:text-[#ecd599] py-1" dir="rtl" lang="ar">
      مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مِنْ دَابَّةٍ وَالْمَلَائِكَةُ
    </p>
    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
      এখানে দাব্বাহর উল্লেখ এবং মালাইকার পৃথক উল্লেখ আছে। তবে বাক্যের গঠনকে এমনভাবে অনুবাদ করা উচিত নয়, যাতে মালাইকা ও দাব্বাহর পার্থক্য মুছে যায়। এ আয়াতকে ৪২:২৯-এর সঙ্গে মিলিয়ে কোনো নতুন প্রাণিজগতের অস্তিত্ব ঘোষণা করার ভিত্তি হিসেবে ব্যবহার করাও যুক্তিসংগত নয়।
    </p>
  </div>
</section>

<!-- Section 6 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৬</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      সূরা আশ-শূরা ৪২:৩০: পরবর্তী বক্তব্যের প্রাসঙ্গিকতা
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/42-ash-shura/30" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আশ-শূরা ৪২:৩০ ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Ash-Shura 42:30</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَمَا أَصَابَكُمْ مِنْ مُصِيبَةٍ فَبِمَا كَسَبَتْ أَيْدِيكُمْ وَيَعْفُو عَنْ كَثِيرٍ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Wa mā aṣābakum min muṣībatin fa-bimā kasabat aydīkum wa yaʿfū ʿan kathīr.
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rounded-xl bg-muted/30 p-4 border border-border/70 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-muted-foreground">প্রচলিত অনুবাদ</div>
        <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
          তোমাদের ওপর যে বিপদ-আপদ আসে, তা তোমাদের নিজেদের কৃতকর্মের ফল। আর তিনি অনেক কিছু ক্ষমা করে দেন।
        </p>
      </div>
      <div class="rounded-xl bg-primary/5 p-4 border border-primary/25 space-y-1.5">
        <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">গবেষণাভিত্তিক অনুবাদ</div>
        <p class="text-sm sm:text-base font-medium text-foreground leading-relaxed">
          তোমাদের ওপর যে বিপর্যয়ই আপতিত হয়, তা তোমাদের নিজেদের হাতের অর্জিত কর্মের কারণে; আর তিনি অনেক কিছু উপেক্ষা করে দেন।
        </p>
      </div>
    </div>
  </div>

  <div class="rounded-xl bg-card border border-border/80 p-5 space-y-2">
    <h3 class="text-base sm:text-lg font-bold font-sans text-primary">প্রাসঙ্গিকতা</h3>
    <p class="text-base text-foreground/90 leading-relaxed">
      ৪২:২৯-এ সৃষ্টিজগতের নিদর্শন এবং আল্লাহর একত্রিত করার ক্ষমতা উল্লেখ করার পর ${ayahLink("42-ash-shura", 30, "৪২:৩০")}-এ মানুষের কর্ম ও তার পরিণতির প্রসঙ্গ এসেছে। তবে ৪২:৩০-কে ৪২:২৯-এর দাব্বাহর প্রকৃতি নির্ধারণের প্রমাণ হিসেবে ব্যবহার করা যাবে না। এটি একটি পৃথক বক্তব্য। গবেষণায় প্রাসঙ্গিক আয়াতের সঙ্গে সম্পর্কহীন আয়াতকে জোর করে যুক্ত করা ঠিক নয়।
    </p>
  </div>
</section>

<!-- Section 7 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৭</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      আকাশমণ্ডলী ও পৃথিবী: দুটি শব্দের অর্থ এক করে ফেলার সমস্যা
    </h2>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div class="p-4 rounded-xl bg-card border border-border/80 shadow-xs flex items-center justify-between">
      <span class="font-bold font-sans text-foreground">আস-সামাওয়াত</span>
      <span class="text-lg">${dictLink("l-samawati-smw", '<span class="font-arabic text-xl" dir="rtl" lang="ar">السَّمَاوَاتِ</span>')}</span>
    </div>
    <div class="p-4 rounded-xl bg-card border border-border/80 shadow-xs flex items-center justify-between">
      <span class="font-bold font-sans text-foreground">আল-আরদ</span>
      <span class="text-lg">${dictLink("l-ardi-ardx", '<span class="font-arabic text-xl" dir="rtl" lang="ar">الْأَرْضِ</span>')}</span>
    </div>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআনে এই দুটি শব্দের উল্লেখ বহু জায়গায় পাশাপাশি এসেছে। এখানে একটি পদ্ধতিগত ভুল প্রায়ই ঘটে। আকাশমণ্ডলী শব্দটিকে সরাসরি আধুনিক জ্যোতির্বিজ্ঞানের মহাবিশ্ব, গ্রহ-নক্ষত্র ও গ্যালাক্সির সমার্থক ধরে নেওয়া হয়। কিন্তু আরবি শব্দের অর্থ এবং আধুনিক বিজ্ঞানের কোনো নির্দিষ্ট পরিভাষার অর্থ অভিন্ন ধরে নেওয়ার আগে কুরআনের নিজস্ব ব্যবহার পরীক্ষা করা প্রয়োজন।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ${ayahLink("42-ash-shura", 29, "৪২:২৯")}-এ আকাশমণ্ডলী ও পৃথিবী উভয়ের সৃষ্টি আল্লাহর নিদর্শন হিসেবে এসেছে। এর মধ্যে দাব্বাহ বিস্তারের কথাও এসেছে। এখানে যা বলা হয়েছে, তা অক্ষুণ্ণ রাখতে হবে। কিন্তু এর সঙ্গে আধুনিক জ্যোতির্বিজ্ঞানের অজানা গ্রহে প্রাণের অস্তিত্বের ধারণা জুড়ে দেওয়ার জন্য আলাদা প্রমাণ প্রয়োজন।
  </p>

  <div class="rounded-xl bg-primary/5 border border-primary/25 p-4 sm:p-5">
    <p class="text-base sm:text-lg font-bold text-foreground">
      কুরআনের কোনো বক্তব্যকে বিজ্ঞানের কোনো অনুমান দিয়ে পূরণ করা গবেষণার সঠিক পদ্ধতি নয়।
    </p>
  </div>
</section>

<!-- Section 8 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৮</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      প্রচলিত ব্যাখ্যার কোথায় সমস্যা?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    ${ayahLink("42-ash-shura", 29, "৪২:২৯")}-এর প্রচলিত ব্যাখ্যায় সাধারণত বলা হয়: আল্লাহ আকাশমণ্ডলী ও পৃথিবীতে অসংখ্য প্রাণী ছড়িয়ে দিয়েছেন। এর অর্থ, পৃথিবীর বাইরেও প্রাণের অস্তিত্ব রয়েছে। এই ব্যাখ্যার মধ্যে কয়েকটি সমস্যা রয়েছে:
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
      <h3 class="text-base font-bold font-sans text-primary">প্রথম সমস্যা: শব্দের অর্থের পরিসর পরিবর্তন</h3>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        দাব্বাহ একটি বিশেষ্য। ২৪:৪৫-এ এটি পানি থেকে সৃষ্ট এবং বিভিন্নভাবে চলাচলকারী প্রাণিজগতের প্রসঙ্গে এসেছে। অথচ ৪২:২৯-এ এসে শব্দটিকে কখনো ‘বিচরণশীল সত্তা’ বলা হচ্ছে। এতে প্রাণিজগতের নির্দিষ্ট অর্থের পরিবর্তে যেকোনো চলমান সত্তাকে অন্তর্ভুক্ত করার সুযোগ তৈরি হচ্ছে।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
      <h3 class="text-base font-bold font-sans text-primary">দ্বিতীয় সমস্যা: সম্ভাবনাকে প্রমাণে রূপান্তর</h3>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        আকাশমণ্ডলী ও পৃথিবীর উল্লেখ থেকে সরাসরি অন্য গ্রহে প্রাণের অস্তিত্ব ঘোষণা করা হচ্ছে। কিন্তু আয়াতটি অন্য গ্রহ, সৌরজগৎ কিংবা গ্যালাক্সিতে প্রাণের অস্তিত্ব সম্পর্কে কোনো নির্দিষ্ট বক্তব্য দেয়নি।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
      <h3 class="text-base font-bold font-sans text-primary">তৃতীয় সমস্যা: একটি শব্দের প্রসঙ্গ উপেক্ষা</h3>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        ২৪:৪৫-এ দাব্বাহর অর্থ স্পষ্টভাবে প্রাণিজগতের সঙ্গে সম্পর্কিত। সেই ব্যবহারকে পাশ কাটিয়ে ৪২:২৯-এ শব্দটির অর্থ ইচ্ছেমতো প্রসারিত করা যায় না।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
      <h3 class="text-base font-bold font-sans text-primary">চতুর্থ সমস্যা: অনুবাদে অতিরিক্ত তথ্য যোগ</h3>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        ‘বিচরণশীল সত্তা’ বললে সত্তা শব্দটি মূল আরবিতে না থাকা সত্ত্বেও অনুবাদে যুক্ত হচ্ছে। এরপর সেই বিস্তৃত অর্থের ভিত্তিতে গ্রহ-নক্ষত্র বা মহাজাগতিক বস্তুকে অন্তর্ভুক্ত করা হচ্ছে। এভাবে অনুবাদ ক্রমশ মূল পাঠ থেকে দূরে সরে যেতে পারে।
      </p>
    </div>
  </div>
</section>

<!-- Section 9 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">৯</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      তাহলে ৪২:২৯-এর প্রকৃত বক্তব্য কী?
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    এখানে আমাদের দুটি স্তর আলাদা রাখতে হবে:
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="p-5 rounded-2xl bg-card border border-primary/25 shadow-xs space-y-2">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">প্রথম স্তর</div>
      <h3 class="text-lg font-bold font-sans text-foreground">সরাসরি ভাষাগত বক্তব্য</h3>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        আল্লাহর নিদর্শন হলো আকাশমণ্ডলী ও পৃথিবীর সৃষ্টি এবং এ দুটির মধ্যে দাব্বাহর বিস্তার। তিনি ইচ্ছা করলে তাদের একত্রিত করতে সক্ষম। এখানে ${arInline("فِيهِمَا")} শব্দটি আকাশমণ্ডলী ও পৃথিবী উভয়কে নির্দেশ করছে। এই ব্যাকরণগত তথ্য অস্বীকার করার সুযোগ নেই।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-[#d4af37]/35 shadow-xs space-y-2">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-[#b88e58]">দ্বিতীয় স্তর</div>
      <h3 class="text-lg font-bold font-sans text-foreground">ব্যাখ্যার সীমা</h3>
      <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
        আয়াতটি পৃথিবীর বাইরে অন্য গ্রহে প্রাণের অস্তিত্ব, গ্যালাক্সিভিত্তিক প্রাণিজগত কিংবা ভিনগ্রহের জীব সম্পর্কে কোনো সুনির্দিষ্ট তথ্য দেয় না। আকাশমণ্ডলী বলতে ঠিক কোন সৃষ্টিগত পরিসর বোঝানো হয়েছে এবং সেখানে দাব্বাহর প্রকৃতি কী, তা এই আয়াত থেকে নির্দিষ্ট করা সম্ভব নয়।
      </p>
    </div>
  </div>

  <div class="space-y-2.5">
    <p class="text-base sm:text-lg font-semibold text-foreground">সুতরাং দুটি ভুল এড়াতে হবে:</p>
    <ol class="space-y-2 list-none pl-0">
      <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base text-foreground/90">
        <strong class="font-sans text-primary mr-1.5">১.</strong> ৪২:২৯ দিয়ে পৃথিবীর বাইরের গ্রহে প্রাণের অস্তিত্ব নিশ্চিত করা।
      </li>
      <li class="p-4 rounded-xl bg-card border border-border/80 shadow-xs text-base text-foreground/90">
        <strong class="font-sans text-primary mr-1.5">২.</strong> নিজের সিদ্ধান্ত প্রতিষ্ঠার জন্য আয়াতের ${arInline("فِيهِمَا")} শব্দের দ্বিবচন অর্থ মুছে ফেলা।
      </li>
    </ol>
    <p class="text-base font-medium text-foreground/90 pt-1">দুটিই অনুচিত।</p>
  </div>
</section>

<!-- Section 10 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১০</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      গবেষণার ফলাফল: কোন বিষয় প্রমাণিত, কোনটি অপ্রমাণিত?
    </h2>
  </div>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5">আলোচ্য বিষয়</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">কুরআনিক প্রমাণের অবস্থা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-sm sm:text-base">
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-medium">আল্লাহ আকাশমণ্ডলী ও পৃথিবী সৃষ্টি করেছেন</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">সুস্পষ্ট</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-medium">আল্লাহ দাব্বাহ সৃষ্টি ও বিস্তার করেছেন</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">সুস্পষ্ট</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-medium">দাব্বাহ শব্দের প্রাণিজগত-সম্পর্কিত ব্যবহার রয়েছে</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">${ayahLink("24-an-nur", 45, "২৪:৪৫")} দ্বারা সুস্পষ্ট</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-medium">প্রাণের সৃষ্টির সঙ্গে পানির সম্পর্ক রয়েছে</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">${ayahLink("24-an-nur", 45, "২৪:৪৫")} দ্বারা সুস্পষ্ট</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-amber-500/5">
          <td class="px-4 sm:px-5 py-3 font-medium">পৃথিবীর বাইরের অন্য গ্রহে প্রাণ রয়েছে</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-amber-600 dark:text-amber-400">আলোচিত আয়াতগুলো দ্বারা প্রমাণিত নয়</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors bg-amber-500/5">
          <td class="px-4 sm:px-5 py-3 font-medium">অন্য গ্যালাক্সিতে প্রাণ রয়েছে</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-amber-600 dark:text-amber-400">আলোচিত আয়াতগুলো দ্বারা প্রমাণিত নয়</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-medium">পৃথিবীই একমাত্র প্রাণের আবাস</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-muted-foreground">আলোচিত আয়াতগুলো দ্বারা চূড়ান্তভাবে প্রমাণিত নয়</td>
        </tr>
        <tr class="hover:bg-muted/30 transition-colors">
          <td class="px-4 sm:px-5 py-3 font-medium">${ayahLink("42-ash-shura", 29, "৪২:২৯")}-এর আকাশমণ্ডলীতে দাব্বাহর প্রকৃতি কী</td>
          <td class="px-4 sm:px-5 py-3 font-semibold text-muted-foreground">নির্দিষ্ট নয়</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="rounded-2xl bg-card border border-border/80 p-5 sm:p-6 shadow-xs space-y-3">
    <p class="text-base text-foreground/95 leading-relaxed">
      শেষের দুটি বিষয় বিশেষভাবে গুরুত্বপূর্ণ। এই গবেষণায় যে অবস্থান তুলে ধরা হয়েছে, অর্থাৎ পৃথিবীর বাইরে প্রাণের অস্তিত্বের কোনো কুরআনিক প্রমাণ নেই, তা এই আলোচিত আয়াতগুলোর ক্ষেত্রে যথার্থ। তবে পৃথিবীই সমগ্র সৃষ্টিজগতের একমাত্র প্রাণের আবাস, এই একচেটিয়া সিদ্ধান্তও কেবল এই আয়াতগুলো দিয়ে চূড়ান্তভাবে প্রতিষ্ঠা করা যায় না।
    </p>
    <p class="text-base font-semibold text-foreground leading-relaxed">
      কুরআনের বক্তব্যের বাইরে গিয়ে কোনো সম্ভাবনাকে যেমন সত্য ঘোষণা করা যাবে না, তেমনি পর্যাপ্ত প্রমাণ ছাড়া কোনো সম্ভাবনাকে অসম্ভবও ঘোষণা করা যাবে না।
    </p>
  </div>
</section>

<!-- Section 11 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১১</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      চূড়ান্ত গবেষণাভিত্তিক অনুবাদ
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/45 shadow-xs space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/42-ash-shura/29" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        সূরা আশ-শূরা ৪২:২৯ (প্রস্তাবিত অনুবাদ) ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Ash-Shura 42:29</span>
    </div>

    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَثَّ فِيهِمَا مِنْ دَابَّةٍ ۚ وَهُوَ عَلَىٰ جَمْعِهِمْ إِذَا يَشَاءُ قَدِيرٌ
    </p>

    <div class="rounded-lg bg-muted/35 px-4 py-2.5 text-sm font-mono text-muted-foreground border border-border/60">
      <strong class="font-sans text-foreground/80">Transliteration:</strong> Wa min āyātihī khalqu as-samāwāti wal-arḍi wa mā baththa fīhimā min dābbah, wa huwa ʿalā jamʿihim idhā yashāʾu qadīr.
    </div>

    <blockquote class="rounded-xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent p-5 border-l-4 border-[#d4af37] space-y-2">
      <div class="text-xs font-sans font-bold uppercase tracking-wider text-primary">প্রস্তাবিত অনুবাদ</div>
      <p class="text-base sm:text-lg font-bold text-foreground leading-relaxed">
        “তাঁর নিদর্শনসমূহের মধ্যে রয়েছে আকাশমণ্ডলী ও পৃথিবীর সৃষ্টি এবং এ দুটির মধ্যে তিনি যেসব বিচরণশীল প্রাণী বিস্তার করেছেন, সেগুলোও। আর তিনি যখন ইচ্ছা করবেন, তখন তাদের একত্রিত করার পূর্ণ ক্ষমতা তাঁর রয়েছে।”
      </p>
    </blockquote>

    <p class="text-sm sm:text-base text-foreground/90 leading-relaxed">
      এখানে ‘বিচরণশীল প্রাণী’ ব্যবহার করা হয়েছে দাব্বাহর প্রাণিজগত-সম্পর্কিত অর্থ বিবেচনায় রেখে। তবে আকাশমণ্ডলীর মধ্যে সেই প্রাণিজগতের প্রকৃতি কী, তা অনুবাদে নির্ধারণ করে দেওয়া হয়নি।
    </p>
  </div>
</section>

<!-- Section 12 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">১২</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      উপসংহার
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    কুরআন গবেষণায় একটি বড় বিপদ হলো, কোনো আধুনিক ধারণাকে আগে সত্য ধরে নিয়ে পরে কুরআনের শব্দের মধ্যে সেই ধারণার সমর্থন খুঁজে বের করা। পৃথিবীর বাইরে প্রাণের অস্তিত্ব নিয়ে মানুষের কৌতূহল থাকতে পারে। বিজ্ঞান এ বিষয়ে অনুসন্ধানও করতে পারে। কিন্তু সেই অনুসন্ধানের সম্ভাব্য ফলাফলকে কুরআনের নিশ্চিত বক্তব্য হিসেবে উপস্থাপন করার অধিকার আমাদের নেই।
  </p>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    সূরা ${ayahLink("24-an-nur", 45, "২৪:৪৫")}-এ দাব্বাহ শব্দের প্রাণিজগত-সম্পর্কিত ব্যবহার সুস্পষ্ট। সূরা ${ayahLink("16-an-nahl", 49, "১৬:৪৯")}-এ দাব্বাহ ও মালাইকার পৃথক উল্লেখ রয়েছে। সূরা ${ayahLink("42-ash-shura", 29, "৪২:২৯")}-এ আকাশমণ্ডলী ও পৃথিবী উভয়ের সঙ্গে দাব্বাহর বিস্তারের কথা এসেছে। কিন্তু এই আয়াতগুলোর কোনোটি সরাসরি অন্য গ্রহে, সৌরজগতে কিংবা গ্যালাক্সিতে প্রাণের অস্তিত্বের বৈজ্ঞানিক প্রমাণ নয়। একই সঙ্গে ৪২:২৯-এর দ্বিবচন বাক্যগঠন অক্ষুণ্ণ রেখে আকাশমণ্ডলীর উল্লেখকে সম্পূর্ণ অপ্রাসঙ্গিক বলেও বাদ দেওয়া যাবে না।
  </p>

  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      আমাদের গবেষণার মূল সিদ্ধান্ত হলো:
    </h3>
    <p class="text-base sm:text-lg text-foreground/95 leading-relaxed">
      কুরআন যা বলেছে, সেটুকুই কুরআনের নামে বলতে হবে। যা বলেনি, তা কুরআনের বক্তব্য হিসেবে চালানো যাবে না। আর যা নির্দিষ্ট করেনি, সেখানে নিজের অনুমানকে চূড়ান্ত সিদ্ধান্ত বানানো যাবে না।
    </p>
    <p class="text-base text-foreground/90 leading-relaxed">
      সূরা ${ayahLink("4-an-nisa", 82, "৪:৮২")} আমাদের সেই সতর্কতাই শেখায়। কুরআনের একটি আয়াতের ব্যাখ্যা যেন অন্য আয়াতের বক্তব্যের সঙ্গে অসামঞ্জস্য সৃষ্টি না করে।
    </p>
    <p class="text-base sm:text-lg font-bold text-primary pt-1">
      অনুবাদ আমাদের প্রচেষ্টা, কিন্তু মানদণ্ড কুরআন নিজেই।
    </p>
  </div>
</section>

<!-- Editorial Note & Verse Reference Box -->
<section class="space-y-5 pt-4 border-t border-border/70">
  <div class="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
    <div class="text-sm sm:text-base italic text-foreground/90 leading-relaxed">
      <strong class="not-italic font-sans text-primary">সম্পাদনাগত নোট:</strong> এই নিবন্ধে পৃথিবীর বাইরে প্রাণের অস্তিত্বকে কুরআন দ্বারা প্রমাণিত দাবি হিসেবে প্রত্যাখ্যান করা হয়েছে। তবে পৃথিবীই একমাত্র প্রাণের আবাস, সেটিকে কুরআনের অকাট্য ঘোষণা হিসেবে উপস্থাপন করা হয়নি। এই পার্থক্যটি রাখা হয়েছে ৪:৮২-এর সামঞ্জস্য এবং প্রমাণের সীমা অক্ষুণ্ণ রাখার জন্য।
    </div>

    <div class="pt-3 border-t border-border/60 space-y-2">
      <h4 class="text-sm font-bold font-sans uppercase tracking-wider text-muted-foreground">আলোচিত আয়াতসমূহ (quraan.bd পাঠক লিংক)</h4>
      <div class="flex flex-wrap gap-2 text-xs sm:text-sm font-sans">
        <a href="/surah/42-ash-shura/29" class="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20 hover:bg-primary/20 transition-colors">সূরা আশ-শূরা ৪২:২৯ ↗</a>
        <a href="/surah/42-ash-shura/30" class="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20 hover:bg-primary/20 transition-colors">সূরা আশ-শূরা ৪২:৩০ ↗</a>
        <a href="/surah/24-an-nur/45" class="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20 hover:bg-primary/20 transition-colors">সূরা আন-নূর ২৪:৪৫ ↗</a>
        <a href="/surah/16-an-nahl/49" class="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20 hover:bg-primary/20 transition-colors">সূরা আন-নাহল ১৬:৪৯ ↗</a>
        <a href="/surah/4-an-nisa/82" class="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20 hover:bg-primary/20 transition-colors">সূরা আন-নিসা ৪:৮২ ↗</a>
      </div>
    </div>
  </div>
</section>

</div>`;

const CONTENT_EN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- Introduction Banner Card -->
<div class="rounded-2xl bg-gradient-to-r from-[#d4af37]/12 via-primary/5 to-transparent border-l-4 border-[#d4af37] p-5 sm:p-7 shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
    <span class="text-xs font-sans font-bold uppercase tracking-wider text-primary">
      Quranic Research &amp; Root-Word Analysis
    </span>
    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-[#d4af37]/15 text-[#0b0f13] dark:text-[#ecd599] border border-[#d4af37]/35">
      Surah 42:29 • <span class="font-arabic" dir="rtl" lang="ar">د ب ب</span> • 4:82 Criterion
    </span>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    What do the terms ${arInline("دَابَّة")} (<em>dābbah</em>) and ${arInline("السَّمَاوَاتِ وَالْأَرْضِ")} (the heavens and the earth) truly denote in ${ayahLink("42-ash-shura", 29, "Surah Ash-Shura 42:29")}—and do they constitute conclusive proof of extraterrestrial life? Under the internal consistency criterion of ${ayahLink("4-an-nisa", 82, "Surah An-Nisa 4:82")}, this study examines ${ayahLink("42-ash-shura", 29, "42:29")} alongside ${ayahLink("24-an-nur", 45, "An-Nur 24:45")}, ${ayahLink("16-an-nahl", 49, "An-Nahl 16:49")}, and ${ayahLink("42-ash-shura", 30, "Ash-Shura 42:30")}.
  </p>
</div>

<!-- Section 1 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">1</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Core Research Question
    </h2>
  </div>

  <p class="text-base sm:text-lg text-foreground/90 leading-relaxed">
    A widespread interpretation of Surah Ash-Shura (${ayahLink("42-ash-shura", 29, "42:29")}) holds that Allah dispersed living creatures across both the heavens and the earth, leading many to cite the verse as scriptural evidence for life beyond Earth. Yet the critical question remains: does this verse actually establish extraterrestrial life, or is a mere textual possibility being transformed into a definitive claim outside the Quran's vocabulary, syntax, and context?
  </p>

  <div class="rounded-2xl bg-card border border-border/80 p-5 sm:p-6 shadow-xs space-y-3">
    <h3 class="text-base sm:text-lg font-bold font-sans text-primary">Four Pillars of This Study:</h3>
    <ol class="space-y-2 list-decimal pl-5 text-base text-foreground/90">
      <li>The exact linguistic meaning and usage of <em>dābbah</em> (${arInline("دَابَّة")}).</li>
      <li>Quranic discourse regarding the heavens and the earth.</li>
      <li>The textual relationship between 42:29, ${ayahLink("24-an-nur", 45, "24:45")}, and ${ayahLink("16-an-nahl", 49, "16:49")}.</li>
      <li>Testing conventional interpretations against the consistency rule of ${ayahLink("4-an-nisa", 82, "4:82")}.</li>
    </ol>
  </div>

  <div class="rounded-xl bg-primary/5 border border-primary/25 p-4 sm:p-5">
    <p class="text-base sm:text-lg font-bold text-foreground">
      Allowing a conceptual possibility in a verse is not identical to the verse proving that proposition. Preserving this distinction is essential in Quranic research.
    </p>
  </div>
</section>

<!-- Section 2 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">2</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Primary Standard: Surah An-Nisa 4:82
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/4-an-nisa/82" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Surah An-Nisa 4:82 ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">An-Nisa 4:82</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِنْدِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>
    <p class="text-base text-foreground/90">
      <em>Research Translation:</em> “Do they not deeply reflect upon and investigate the Quran? Had it been from other than Allah, they would surely have found within it abundant inconsistency.” (Roots: ${dictLink("mudbirina-dbr", "د ب ر")} <em>yatadabbarūn</em>, Form V imperfect plural; ${dictLink("yakhtalifuna-kxlf", "خ ل ف")} <em>ikhtilāf</em>, disparity/contradiction.)
    </p>
  </div>
</section>

<!-- Section 3 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">3</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Surah Ash-Shura 42:29: Word-by-Word &amp; Root Scope
    </h2>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-[#d4af37]/40 shadow-xs space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <a href="/surah/42-ash-shura/29" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary font-sans border border-primary/20 hover:bg-primary/20 transition-colors">
        Surah Ash-Shura 42:29 ↗
      </a>
      <span class="text-xs text-muted-foreground font-mono">Ash-Shura 42:29</span>
    </div>
    <p class="text-2xl sm:text-3xl font-arabic font-bold text-center leading-loose py-2 text-[#0b0f13] dark:text-[#ecd599] select-text" dir="rtl" lang="ar">
      وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَثَّ فِيهِمَا مِنْ دَابَّةٍ ۚ وَهُوَ عَلَىٰ جَمْعِهِمْ إِذَا يَشَاءُ قَدِيرٌ
    </p>
    <p class="text-sm font-mono text-muted-foreground">
      Wa min āyātihī khalqu as-samāwāti wal-arḍi wa mā baththa fīhimā min dābbah, wa huwa ʿalā jamʿihim idhā yashāʾu qadīr.
    </p>
    <p class="text-base text-foreground/90 leading-relaxed">
      From root ${dictLink("dabbatin-dbb", "د ب ب")}, <em>dābbah</em> is a noun meaning a creature that moves on its own—not generic “beings” and never stars or planets. ${dictLink("wabatha-btvtv", "ب ث ث")} (<em>baththa</em>) means to disperse, and the dual pronoun <em>fīhimā</em> refers to ${dictLink("l-samawati-smw", "السَّمَاوَاتِ")} and ${dictLink("l-ardi-ardx", "الْأَرْضِ")}. Yet mentioning both never specifies alien biospheres, other planets, or galaxies.
    </p>
  </div>
</section>

<!-- Sections 4, 5 & 6 -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">4–6</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      Cross-Examining An-Nur 24:45, An-Nahl 16:49, and Ash-Shura 42:30
    </h2>
  </div>

  <div class="space-y-4">
    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
      <h3 class="text-lg font-bold font-sans text-primary">${ayahLink("24-an-nur", 45, "Surah An-Nur 24:45")}</h3>
      <p class="text-base text-foreground/90 leading-relaxed">
        “Allah created every <em>dābbah</em> from water (${dictLink("maan-mwh", "م و ه")}): some walk (${dictLink("yamshi-msxy", "م ش ي")}) on their bellies, some on two legs, and some on four.” This anchors <em>dābbah</em> firmly in the biological realm—leaving no linguistic room to stretch 42:29 into planets or celestial mechanics, though 24:45 itself does not define the unseen domain of the heavens in 42:29.
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
      <h3 class="text-lg font-bold font-sans text-primary">${ayahLink("16-an-nahl", 49, "Surah An-Nahl 16:49")}</h3>
      <p class="text-base text-foreground/90 leading-relaxed">
        Distinguishes explicitly between what is in the heavens and earth of <em>dābbah</em> and <em>al-malāʾikah</em> (${dictLink("l-malaikatu-mlk", "م ل ك")}) submitting (${dictLink("l-masjidi-sjd", "س ج د")}) without arrogance. Its focus is universal obedience to Allah rather than proving extraterrestrial worlds.
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
      <h3 class="text-lg font-bold font-sans text-primary">${ayahLink("42-ash-shura", 30, "Surah Ash-Shura 42:30")}</h3>
      <p class="text-base text-foreground/90 leading-relaxed">
        Addresses human moral consequence (“Whatever misfortune befalls you is for what your own hands have earned, and He overlooks much”)—a separate thematic statement that cannot be forced to define <em>dābbah</em> in 42:29.
      </p>
    </div>
  </div>
</section>

<!-- Section 7-10 Evidence Table -->
<section class="space-y-5 pt-2">
  <div class="flex items-center gap-3 border-b border-border/60 pb-3">
    <span class="inline-flex items-center justify-center size-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">7–10</span>
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground">
      What Is Proven vs. Unproven by the Verses?
    </h2>
  </div>

  <div class="overflow-x-auto rounded-2xl border border-[#d4af37]/45 bg-card shadow-xs">
    <table class="w-full text-left border-collapse font-sans">
      <thead>
        <tr class="border-b-2 border-[#d4af37]/40 bg-muted/50 text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
          <th scope="col" class="px-4 sm:px-5 py-3.5">Proposition</th>
          <th scope="col" class="px-4 sm:px-5 py-3.5">Quranic Evidentiary Status</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-sm sm:text-base">
        <tr><td class="px-4 sm:px-5 py-3">Allah created the heavens and the earth</td><td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">Explicit</td></tr>
        <tr><td class="px-4 sm:px-5 py-3">Allah created and dispersed <em>dābbah</em></td><td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">Explicit</td></tr>
        <tr><td class="px-4 sm:px-5 py-3"><em>Dābbah</em> has biological/zoological usage</td><td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">Explicit via ${ayahLink("24-an-nur", 45, "24:45")}</td></tr>
        <tr><td class="px-4 sm:px-5 py-3">Creation of <em>dābbah</em> is connected to water</td><td class="px-4 sm:px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">Explicit via ${ayahLink("24-an-nur", 45, "24:45")}</td></tr>
        <tr><td class="px-4 sm:px-5 py-3">Life exists on other planets outside Earth</td><td class="px-4 sm:px-5 py-3 font-semibold text-amber-600 dark:text-amber-400">Not proven by the discussed verses</td></tr>
        <tr><td class="px-4 sm:px-5 py-3">Life exists in other galaxies</td><td class="px-4 sm:px-5 py-3 font-semibold text-amber-600 dark:text-amber-400">Not proven by the discussed verses</td></tr>
        <tr><td class="px-4 sm:px-5 py-3">Earth is the sole abode of life</td><td class="px-4 sm:px-5 py-3 text-muted-foreground font-semibold">Not conclusively proven by these verses</td></tr>
        <tr><td class="px-4 sm:px-5 py-3">Exact nature of <em>dābbah</em> in the heavens (${ayahLink("42-ash-shura", 29, "42:29")})</td><td class="px-4 sm:px-5 py-3 text-muted-foreground font-semibold">Unspecified</td></tr>
      </tbody>
    </table>
  </div>
</section>

<!-- Section 11 & 12 Conclusion -->
<section class="space-y-5 pt-2">
  <div class="rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-primary/10 via-card to-[#d4af37]/10 p-6 sm:p-7 shadow-xs space-y-4">
    <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground border-b border-border/60 pb-2.5">
      11–12. Proposed Translation &amp; Conclusion
    </h2>
    <p class="text-base sm:text-lg font-bold text-foreground leading-relaxed">
      “And among His signs is the creation of the heavens and the earth and the living creatures that He has dispersed within them both; and He is fully able to gather them together whenever He wills.” (${ayahLink("42-ash-shura", 29, "42:29")})
    </p>
    <p class="text-base text-foreground/95 leading-relaxed">
      Scientific hypotheses about extraterrestrial life must not be projected onto the Quran as settled scriptural proof—nor should the dual pronoun <em>fīhimā</em> be erased to suit a preconception. What the Quran states clearly, we affirm; where it remains silent, we refrain from turning speculation into revelation, honoring the standard of ${ayahLink("4-an-nisa", 82, "4:82")}.
    </p>
    <p class="text-sm sm:text-base italic text-foreground/90 pt-2 border-t border-border/60">
      <strong class="not-italic text-primary">Editorial Note:</strong> This article rejects the claim that the Quran proves life on other planets based on these verses, while likewise refraining from asserting as an absolute Quranic decree that Earth is the only habitat of life.
    </p>
  </div>
</section>

</div>`;

async function main() {
  const forceUpdate = process.argv.includes("--update");
  console.log(forceUpdate ? "Updating rich-text article:" : "Publishing rich-text article:", TITLE_BN);
  console.log("Canonical SEO Slug:", SLUG, `(${SLUG.length} chars)`);

  // 1. Update src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
  const metaContent = fs.readFileSync(metaPath, "utf-8");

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

  if (metaContent.includes(SLUG) || metaContent.includes(ARTICLE_ID)) {
    if (forceUpdate) {
      const idIdx = metaContent.indexOf(`"id": "${ARTICLE_ID}"`);
      const objStart = metaContent.lastIndexOf("{", idIdx);
      const nextBoundary = metaContent.indexOf('\n},\n{\n  "id":', objStart);
      if (objStart !== -1 && nextBoundary !== -1) {
        const objEnd = nextBoundary + "\n}".length;
        fs.writeFileSync(
          metaPath,
          metaContent.slice(0, objStart) + JSON.stringify(newMetaObj, null, 2) + metaContent.slice(objEnd),
          "utf-8"
        );
        console.log("Updated existing entry in src/lib/staticArticlesMeta.ts");
      }
    } else {
      console.log("Article already exists in staticArticlesMeta.ts, skipping meta insertion.");
    }
  } else {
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

  if (dataContent.includes(ARTICLE_ID)) {
    if (forceUpdate) {
      const idIdx = dataContent.indexOf(`"id": "${ARTICLE_ID}"`);
      const objStart = dataContent.lastIndexOf("{", idIdx);
      const nextBoundary = dataContent.indexOf('\n},\n{\n  "id":', objStart);
      if (objStart === -1 || nextBoundary === -1) {
        throw new Error("Could not locate existing entry bounds in staticArticlesData.ts");
      }
      const objEnd = nextBoundary + "\n}".length;
      const replacement = JSON.stringify(newDataObj, null, 2);
      fs.writeFileSync(
        dataPath,
        dataContent.slice(0, objStart) + replacement + dataContent.slice(objEnd),
        "utf-8"
      );
      console.log("Updated existing entry in src/lib/staticArticlesData.ts");
    } else {
      console.log("Article already exists in staticArticlesData.ts, skipping data insertion.");
    }
  } else {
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
      : path.resolve("scripts/insert-article-surah-42-29-life-beyond-earth.sql");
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
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

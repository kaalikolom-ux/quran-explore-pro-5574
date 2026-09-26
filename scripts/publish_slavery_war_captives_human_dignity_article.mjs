import fs from 'fs';
import path from 'path';

const articleId = "f2b84120-7a35-4cb6-92d1-789012345bc2";
const articleSlug = "slavery-war-captives-and-human-dignity-quranic-perspective";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "কুরআনের আলোকে দাসত্ব, যুদ্ধবন্দী ও মানবমর্যাদা";
const titleEn = "Slavery, War Captives, and Human Dignity in Light of the Quran";

const excerptBn = "ইসলামের নামে দাসত্ব, যুদ্ধবন্দী নারী ও যৌনদাসত্বের বৈধতা নিয়ে যে প্রশ্নগুলো ওঠে—কুরআনের নিজস্ব ভাষা, সূরা মুহাম্মদ ৪৭:৪-এর বিধান, মানবমর্যাদা (১৭:৭০) এবং ৪:৮২ ফিল্টারের সামগ্রিক সামঞ্জস্যের আলোকে আলম এম.-এর এক গভীর গবেষণা।";
const excerptEn = "A comprehensive linguistic and contextual Quranic research by Alam M on slavery, war captives, and human dignity, analyzing Surah Muhammad 47:4, human inviolability in 17:70, and the systematic coherence of the Quran.";

const authorData = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryResearch = {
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

const categoryQuranic = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
  description_en: "Direct verse-by-verse Quranic study and reflection.",
  sort_order: 1,
  is_restricted: false,
  show_in_menu: true
};

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "দাসত্ব",
  "যুদ্ধবন্দী",
  "মানবমর্যাদা",
  "সূরা মুহাম্মদ ৪৭:৪",
  "শব্দতত্ত্ব",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “ইসলামের নামে দাসত্ব, যুদ্ধবন্দী নারী এবং যৌনদাসত্বের বৈধতা নিয়ে যে প্রশ্নগুলো ওঠে, সেগুলো কোনো আবেগ দিয়ে নয়—কুরআনের নিজস্ব ভাষা, বক্তব্যের ধারাবাহিকতা এবং পারস্পরিক সামঞ্জস্যের আলোকে দেখা প্রয়োজন। কোনো একটি শব্দ বা বিচ্ছিন্ন বক্তব্যের ওপর চূড়ান্ত সিদ্ধান্ত না নিয়ে কুরআনের সামগ্রিক বয়ানের সঙ্গে তা মিলিয়ে দেখা জরুরি।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআন নিজেই দ্ব্যর্থহীনভাবে সতর্ক করেছে—আল্লাহর নামে এমন কোনো বিধান বা দাবি আরোপ করা যাবে না যার সুস্পষ্ট ভিত্তি ঐশী টেক্সটে নেই। পরবর্তী শতাব্দীর ঐতিহাসিক প্রথা, সামাজিক বাস্তবতা বা আইনি পরিভাষাকে যদি সরাসরি কুরআনের ওপর চাপিয়ে দেওয়া হয়, তবে তা কুরআনের মূল মানবিক ও নৈতিক সুরকে আবৃত করে ফেলে।
</p>

<!-- SECTION 1: আল্লাহর নামে হালাল-হারাম আরোপের নিষেধ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. আল্লাহর নামে হালাল-হারাম আরোপের সুস্পষ্ট নিষেধাজ্ঞা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    পবিত্র কুরআনে আল্লাহ তাআলা মানুষের নিজস্ব মনগড়া বিধানকে ঐশী অনুমোদনের মোড়কে বৈধতা দেওয়ার প্রবণতাকে কঠোরভাবে প্রতিহত করেছেন:
  </p>

  <!-- আয়াত কার্ড ১৬:১১৬ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নাহল (১৬:১১৬)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَا تَقُولُوا لِمَا تَصِفُ أَلْسِنَتُكُمُ الْكَذِبَ هَٰذَا حَلَالٌ وَهَٰذَا حَرَامٌ لِّتَفْتَرُوا عَلَى اللَّهِ الْكَذِبَ ۚ إِنَّ الَّذِينَ يَفْتَرُونَ عَلَى اللَّهِ الْكَذِبَ لَا يُفْلِحُونَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa lā taqūlū limā taṣifu alsinatukumu al-kadhiba hādhā ḥalālun wa-hādhā ḥarāmun li-taftarū ‘alā Allāhi al-kadhib, inna alladhīna yaftarūna ‘alā Allāhi al-kadhiba lā yufliḥūn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “তোমাদের জিহ্বা যে মিথ্যা বর্ণনা করে তার ভিত্তিতে বলো না, ‘এটি হালাল এবং এটি হারাম’, যাতে তোমরা আল্লাহর ওপর মিথ্যা আরোপ করো। নিশ্চয়ই যারা আল্লাহর ওপর মিথ্যা আরোপ করে তারা সফল হয় না।”
      </p>
    </div>
  </div>

  <!-- শব্দতাত্ত্বিক বিশ্লেষণ: তাস্তাফু ও হালাল-হারাম -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
    <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-lg font-arabic font-bold text-primary">تَصِفُ — তাস্তাফু</span>
        <span class="text-xs font-mono px-2.5 py-0.5 rounded bg-primary/10 text-primary font-bold">و ص ف</span>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>و-ص-ف (wa-ṣa-fa):</strong> কোনো কিছুর বৈশিষ্ট্য বর্ণনা করা, রূপরেখা দেওয়া বা গুণ আরোপ করা। অর্থাৎ মানুষের মুখনিঃসৃত বর্ণনা কোনো কিছুকে আল্লাহর নামে বিধিবদ্ধ বিধান বানিয়ে দেয় না।
      </p>
    </div>

    <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-lg font-arabic font-bold text-primary">حَلَال ও حَرَام</span>
        <span class="text-xs font-mono px-2.5 py-0.5 rounded bg-primary/10 text-primary font-bold">ح ل ل / ح ر م</span>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        কোনো মানুষের স্বাধীনতা হরণ করা বা তাকে নিজের সম্পদে রূপান্তর করার মতো গুরুতর বিষয়কে আল্লাহর নামে ‘হালাল’ বা বৈধ ঘোষণা করতে হলে তার প্রত্যক্ষ কুরআনিক সনদ থাকা অপরিহার্য।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: যুদ্ধের পর কুরআনের নির্দেশ কী? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. যুদ্ধের পর বন্দীদের বিষয়ে কুরআনের সুনির্দিষ্ট নির্দেশ</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    দাসত্ব ও যুদ্ধবন্দীদের আলোচনায় সবচেয়ে মৌলিক, চূড়ান্ত ও কেন্দ্রীয় টেক্সট হলো সূরা মুহাম্মদের ৪ নম্বর আয়াত। যুদ্ধকালীন সংঘাত ও যুদ্ধপরবর্তী বন্দীদের বিধান নিয়ে কুরআন কী বলছে:
  </p>

  <!-- আয়াত কার্ড ৪৭:৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা মুহাম্মদ (৪৭:৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      فَإِذَا لَقِيتُمُ الَّذِينَ كَفَرُوا فَضَرْبَ الرِّقَابِ حَتَّىٰ إِذَا أَثْخَنتُمُوهُمْ فَشُدُّوا الْوَثَاقَ فَإِمَّا مَنًّا بَعْدُ وَإِمَّا فِدَاءً حَتَّىٰ تَضَعَ الْحَرْبُ أَوْزَارَهَا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Fa-idhā laqītumu alladhīna kafarū fa-ḍarba ar-riqābi ḥattā idhā athkhantumūhum fa-shuddū al-wathāqa fa-immā mannan ba‘du wa-immā fidā’an ḥattā taḍa‘a al-ḥarbu awzārahā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “অতএব তোমরা যখন অবিশ্বাসীদের মুখোমুখি হও, তখন আঘাত করো ঘাড়ে; অবশেষে যখন তাদের শক্তি ক্ষয় করে দাও, তখন বন্ধন দৃঢ় করো। এরপর হয় অনুগ্রহ করে মুক্তি (মান্নান), নয় মুক্তিপণের বিনিময়ে মুক্তি (ফিদা’আন), যতক্ষণ না যুদ্ধ তার ভার নামিয়ে রাখে।”
      </p>
    </div>
  </div>

  <!-- বন্দীদের মাত্র দুটি পথ: মান্নান ও ফিদা -->
  <div class="my-6 space-y-3">
    <h3 class="text-lg font-semibold font-serif text-foreground">কুরআনে যুদ্ধবন্দীদের নিষ্পত্তির মাত্র দুটি পথ:</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="p-5 rounded-xl border border-primary/30 bg-primary/5 space-y-2 text-center">
        <span class="text-xs font-mono font-bold text-primary uppercase block">১. প্রথম পথ</span>
        <span class="text-2xl font-arabic font-bold text-primary block">مَنًّا (Mannan)</span>
        <p class="text-sm sm:text-base font-serif text-foreground/90 font-medium">নিঃশর্ত অনুগ্রহ প্রদর্শন করে মুক্তি দেওয়া</p>
        <p class="text-xs font-serif text-muted-foreground">কোনো বিনিময় বা শর্ত ছাড়াই মানবিক অনুগ্রহে বন্দীকে মুক্ত করে দেওয়া।</p>
      </div>

      <div class="p-5 rounded-xl border border-primary/30 bg-primary/5 space-y-2 text-center">
        <span class="text-xs font-mono font-bold text-primary uppercase block">২. দ্বিতীয় পথ</span>
        <span class="text-2xl font-arabic font-bold text-primary block">فِدَاءً (Fidā’an)</span>
        <p class="text-sm sm:text-base font-serif text-foreground/90 font-medium">বিনিময় বা মুক্তিপণের মাধ্যমে মুক্তি</p>
        <p class="text-xs font-serif text-muted-foreground">পারস্পরিক বন্দিবিনিময় বা ক্ষতিপূরণের বিনিময়ে স্বাধীনতা ফিরিয়ে দেওয়া।</p>
      </div>
    </div>
  </div>

  <!-- মূল বিশ্লেষণ ও শব্দমূল ফিদা -->
  <div class="p-5 rounded-2xl border-l-4 border-amber-500 bg-amber-500/10 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded text-xs font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold">ধাতু: ف د ي (fa-dā-ya)</span>
      <span class="text-base font-bold font-serif text-foreground">فِدَاء (ফিদা) — মুক্তির ধারণা</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>ف-د-ي</strong> মূলের মৌলিক ধারণা হলো কোনো কিছুর বিনিময়ে মুক্ত করা, খালাস দেওয়া বা প্রতিদান প্রদান করা।
    </p>
    <p class="text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed pt-1">
      বিশেষভাবে লক্ষণীয়: এই কেন্দ্রীয় আয়াতে যুদ্ধবন্দীদের ‘দাসে পরিণত করা’, ‘ক্রীতদাস হিসেবে বাজারে বিক্রি করা’ কিংবা ‘যৌনদাসী হিসেবে বণ্টন করার’ কোনো প্রকার তৃতীয় নির্দেশের অস্তিত্ব নেই।
    </p>
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
      কুরআন যুদ্ধবন্দী অবস্থাকে কোনো স্থায়ী সামাজিক মালিকানায় রূপান্তরের পরিবর্তে একটি সাময়িক যুদ্ধকালীন পরিস্থিতি হিসেবে দেখেছে, যার একমাত্র সমাপ্তি হলো হয় অনুগ্রহমূলক মুক্তি, নয়তো বিনিময়ভিত্তিক মুক্তি।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: রাসুলের ভূমিকা ও কুরআনের সীমা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. রাসুলের ভূমিকা ও কুরআনিক ওহীর সীমারেখা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    রাসুলুল্লাহ (সা.)-এর কর্তৃত্ব ও বাণীর উৎস সম্পর্কে পবিত্র কুরআন স্পষ্ট সীমানা নির্ধারণ করেছে:
  </p>

  <!-- আয়াত কার্ড ৫৩:৩-৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নাজম (৫৩:৩–৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَمَا يَنطِقُ عَنِ الْهَوَىٰ ۝ إِنْ هُوَ إِلَّا وَحْيٌ يُوحَىٰ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-mā yanṭiqu ‘ani al-hawā. In huwa illā waḥyun yūḥā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “তিনি নিজ প্রবৃত্তি থেকে কথা বলেন না। এটি তো ওহি, যা তাঁর প্রতি প্রত্যাদেশ করা হয়।”
      </p>
    </div>
  </div>

  <!-- শব্দমূল: না-তা-কা ও হা-ওয়া-য়া -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="text-xs font-mono font-bold text-primary uppercase">يَنطِقُ — ধাতু: ن ط ق (na-ṭa-qa)</span>
      <p class="text-base font-serif font-bold text-foreground">বক্তব্য ও উচ্চারণ</p>
      <p class="text-sm font-serif text-muted-foreground">কথা বলা, বিধানগত রায় বা স্পষ্ট ঘোষণা প্রদান।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="text-xs font-mono font-bold text-primary uppercase">الْهَوَىٰ — ধাতু: ه و ي (ha-wa-ya)</span>
      <p class="text-base font-serif font-bold text-foreground">প্রবৃত্তি ও কামনা</p>
      <p class="text-sm font-serif text-muted-foreground">ব্যক্তিগত খেয়ালখুশি বা সামাজিক পক্ষপাতিত্ব।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    এই আয়াতের বক্তব্য অনুযায়ী রাসুলের রিসালাতকে কোনো সামন্ততান্ত্রিক স্বেচ্ছাচারিতা বা ব্যক্তিগত খেয়ালখুশির উৎস হিসেবে উপস্থাপন করা যায় না। যেখানে কুরআন যুদ্ধবন্দীকে মুক্তি দেওয়ার আদেশ দেয়, সেখানে রাসুলের ওপর এমন কোনো বিধানের দায় চাপানো যায় না যা মানুষের মর্যাদা হরণ করে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: “রহমাতুল্লিল আলামিন” এবং রাসুলের পরিচয় -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. “রহমাতুল্লিল আলামিন” এবং নবুওয়াতী লক্ষ্যের স্বরূপ</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে রাসুলের সমগ্র অস্তিত্ব ও আগমনের উদ্দেশ্যকে একটি মাত্র সমন্বিত সংজ্ঞায় বিধৃত করা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ২১:১০৭ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-আম্বিয়া (২১:১০৭)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-mā arsalnāka illā raḥmatan lil-‘ālamīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “আমি তোমাকে জগতসমূহের জন্য রহমত ছাড়া অন্য কোনোভাবে প্রেরণ করিনি।”
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ر ح م (ra-ḥi-ma)</span>
      <span class="text-base font-bold font-serif text-foreground">رَحْمَة (রাহমাহ) — সার্বিক কল্যাণ ও মমতা</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>ر-ح-م</strong> মূলের সঙ্গে দয়া, অনুকম্পা, সুরক্ষা, গভীর স্নেহ ও সার্বিক মঙ্গলের ধারণা যুক্ত।
    </p>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      যিনি সমগ্র জগতের জন্য ‘রহমত’ হিসেবে প্রেরিত, তাঁর নবুওয়াতী মিশন মানুষের স্থায়ী সামাজিক বন্দিত্ব, দাসত্ব কিংবা অসহায় বন্দী নারীকে ভোগ্যপণ্য হিসেবে বৈধতা দিতে পারে—এমন দাবি আয়াতটির পরম ঘোষণার সরাসরি বিপরীত।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: কুরআনের শব্দকে কুরআনের মধ্যেই বোঝা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. কুরআনের শব্দকে কুরআনের মধ্যেই বোঝা: স্বস্থানচ্যুতির বিপদ</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের কোনো শব্দের অর্থ নির্ধারণে পরবর্তী শতাব্দীর কোনো পারিভাষিক বা ঐতিহাসিক ধারণাকে সরাসরি ঐশী টেক্সটের অর্থ হিসেবে গ্রহণ করলে বিরাট বিচ্যুতির সৃষ্টি হয়। কুরআন এই আচরণকে চিহ্নিত করেছে:
  </p>

  <!-- আয়াত কার্ড ৪:৪৬ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:৪৬)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      يُحَرِّفُونَ الْكَلِمَ عَن مَّوَاضِعِهِ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Yuḥarrifūna al-kalima ‘an mawāḍi‘ih.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “তারা শব্দগুলোকে তাদের স্থানসমূহ থেকে পরিবর্তন (স্থানচ্যুত) করে।”
      </p>
    </div>
  </div>

  <!-- শব্দমূল: হা-রা-ফা ও ওয়া-দা-আ -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="text-xs font-mono font-bold text-primary uppercase">يُحَرِّفُونَ — ধাতু: ح ر ف (ḥa-ra-fa)</span>
      <p class="text-base font-serif font-bold text-foreground">স্থানচ্যুতি ও বিকৃতি</p>
      <p class="text-sm font-serif text-muted-foreground">শব্দকে তার নিজস্ব প্রসঙ্গ ও গতিপথ থেকে সরিয়ে নেওয়া।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="text-xs font-mono font-bold text-primary uppercase">مَوَاضِع — ধাতু: و ض ع (wa-ḍa-‘a)</span>
      <p class="text-base font-serif font-bold text-foreground">নির্ধারিত অবস্থান ও প্রেক্ষিত</p>
      <p class="text-sm font-serif text-muted-foreground">কুরআনের যে কাঠামোতে শব্দটি যথাযথভাবে স্থাপিত।</p>
    </div>
  </div>

  <div class="p-4 rounded-xl border-l-4 border-primary bg-primary/5">
    <p class="text-base font-serif text-foreground/90 font-medium">
      অতএব, কোনো শব্দকে তার কুরআনিক সামগ্রিক প্রেক্ষাপট থেকে বিচ্ছিন্ন করে তার ওপর মনগড়া সামন্ততান্ত্রিক ব্যাখ্যা চাপিয়ে দেওয়া স্পষ্টতই শব্দের স্বস্থানচ্যুতির (তাহরীফ) নামান্তর।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: দাসমুক্তির ভাষা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. দাসমুক্তির ভাষা: ফাক্কু ও তাহরীর</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে যেখানেই মানুষের অধীনতার প্রসঙ্গ এসেছে, সেখানেই তার গতিমুখ ছিল মুক্তির দিকে। মুক্তির জন্য কুরআন দুটি জোরালো শব্দ ব্যবহার করেছে—<strong>‘ফাক্ক’ (فَكّ)</strong> এবং <strong>‘তাহরীর’ (تَحْرِير)</strong>:
  </p>

  <!-- আয়াত কার্ড ৯০:১৩ ও ৪:৯২ -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- ৯০:১৩ -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3">
      <div class="text-xs font-semibold uppercase text-primary">সূরা আল-বালাদ (৯০:১৩)</div>
      <p class="text-2xl font-arabic text-right leading-loose text-foreground font-medium">
        فَكُّ رَقَبَةٍ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">Fakku raqabah.</p>
      <p class="text-base font-serif text-foreground/90 font-medium">“একটি বন্ধনমুক্ত করা (ঘাড়ের শৃঙ্খল খুলে দেওয়া)।”</p>
      <div class="border-t border-border/60 pt-2 text-xs font-serif text-muted-foreground space-y-1">
        <p><strong>فَكّ [ধাতু: ف-ك-ك]:</strong> খুলে দেওয়া, বন্ধন ছিন্ন করা, মুক্ত করা।</p>
        <p><strong>رَقَبَة [ধাতু: ر-ق-ب]:</strong> ঘাড়, নজরদারি বা ব্যক্তির অধীনতার শৃঙ্খল।</p>
      </div>
    </div>

    <!-- ৪:৯২ -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3">
      <div class="text-xs font-semibold uppercase text-primary">সূরা আন-নিসা (৪:৯২)</div>
      <p class="text-2xl font-arabic text-right leading-loose text-foreground font-medium">
        فَتَحْرِيرُ رَقَبَةٍ مُّؤْمِنَةٍ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">Fa-taḥrīru raqabatin mu’minah.</p>
      <p class="text-base font-serif text-foreground/90 font-medium">“তাহলে একজন মুমিন ব্যক্তিকে স্বাধীন/বন্ধনমুক্ত করা।”</p>
      <div class="border-t border-border/60 pt-2 text-xs font-serif text-muted-foreground space-y-1">
        <p><strong>تَحْرِير [ধাতু: ح-ر-ر]:</strong> মুক্ত করা, স্বাধীন করা, মুক্তি দান।</p>
        <p>ভুলবশত হত্যার কাফফারাতেও কুরআন প্রথম প্রায়শ্চিত্ত হিসেবে ‘দাসমুক্তি’কে বাধ্যতামূলক করেছে।</p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআন যেখানে প্রতিটি সামাজিক বিচ্যুতির প্রায়শ্চিত্ত হিসেবে দাসমুক্তির নির্দেশ দেয় এবং সমাজে বিদ্যমান বন্ধন ছিন্ন করাকে শ্রেষ্ঠ পুণ্য ঘোষণা করে, সেখানে যুদ্ধবন্দীকে নতুন করে দাসে পরিণত করার কোনো আইন কুরআন দিতে পারে না।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: মানবমর্যাদা: বনী আদম -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭. সার্বজনীন মানবমর্যাদা: বনী আদমের সম্মান</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে মানুষের মর্যাদাকে কোনো জাতি, বর্ণ বা ভৌগোলিক সীমানায় আবদ্ধ করা হয়নি; বরং সমগ্র মানবজাতিকে নিঃশর্তভাবে সম্মানিত ঘোষণা করা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ১৭:৭০ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-ইসরা (১৭:৭০)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُم مِّنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِّمَّنْ خَلَقْنَا تَفْضِيلًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-laqad karramnā banī Ādama wa-ḥamalnāhum fī al-barri wal-baḥri wa-razaqnāhum mina aṭ-ṭayyibāti wa-faḍḍalnāhum ‘alā kathīrin mimman khalaqnā tafḍīlā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “নিশ্চয়ই আমরা বনী আদমকে মর্যাদা দিয়েছি; স্থলে ও সমুদ্রে তাদের বহন করেছি; তাদের উত্তম বস্তুসমূহ থেকে রিজিক দিয়েছি এবং আমরা যাদের সৃষ্টি করেছি তাদের অনেকের ওপর তাদের বিশেষ মর্যাদা দিয়েছি।”
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ك ر م (ka-ra-ma)</span>
      <span class="text-base font-bold font-serif text-foreground">كَرَّمْنَا (কাররামনা) — সহজাত মর্যাদা</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>ك-ر-م</strong> ধাতুর অর্থ হলো মূল্যায়ন করা, সম্মানিত করা ও শ্রেষ্ঠত্ব দেওয়া। এই আয়াতে <strong>بَنِي آدَم (বনী আদম)</strong> বলতে কোনো বিশেষ বিশ্বাসী সম্প্রদায় নয়, সমগ্র আদম সন্তান বা মানবগোষ্ঠীকে বোঝানো হয়েছে।
    </p>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed font-medium">
      যে মানবসন্তানকে আল্লাহ তাআলা সৃষ্টিগতভাবে সম্মানিত (কাররামনা) করেছেন, তাকে বলপ্রয়োগে পশুর মতো পণ্য বানিয়ে বিক্রি করা বা তার মৌলিক মর্যাদা কেড়ে নেওয়া কুরআনের এই ঘোষণার সরাসরি পরিপন্থী।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: শিশুর প্রসঙ্গ ও সম্মতি -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৮. শিশুর প্রসঙ্গ: দুর্বলতা বনাম জোরপূর্বক অধিকার</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    মানবমর্যাদার প্রশ্নে শিশুকে কুরআন একটি বিশেষ দুর্বল ও নির্ভরশীল সত্তা হিসেবে বিবেচনা করেছে। কুরআনে মানুষের শৈশবকে তার পূর্ণ সামর্থ্য ও পরিণত বুদ্ধিমত্তার পূর্ববর্তী এক সংবেদনশীল পর্যায় হিসেবে উপস্থাপন করা হয়েছে।
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-card/70 border border-border/80 space-y-4">
    <h3 class="text-lg font-bold font-serif text-primary">সম্মতি (রিদা) বনাম বলপ্রয়োগ:</h3>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      যুদ্ধের সঙ্গে সম্পর্কিত কোনো সামাজিক শ্রেণির অন্তর্ভুক্ত হলেই একজন নিষ্পাপ শিশুর ব্যক্তিগত সম্মতি তৈরি হয়ে যায়—এমন ধারণার পক্ষে কুরআনের সরাসরি কোনো ভাষাগত বা আইনগত ভিত্তি নেই।
    </p>
    <div class="p-4 rounded-xl bg-secondary/50 border border-primary/20 space-y-2">
      <p class="text-base font-serif text-foreground/90 font-medium">
        <strong>رِضَا (রিদা — সম্মতি):</strong> আত্মিক সন্তুষ্টি, পূর্ণ সচেতন সম্মতি ও স্বাধীন নির্বাচন।
      </p>
      <p class="text-sm font-serif text-muted-foreground">
        কোনো ব্যক্তির জন্মস্থান, বংশপরিচয় বা রাষ্ট্রের রাজনৈতিক পরাজয়কে তার ব্যক্তিগত সম্মতি হিসেবে ধরে নিয়ে তার ওপর অধিকার প্রতিষ্ঠা করা কুরআনের নৈতিক কাঠামোর সম্পূর্ণ বাইরের একটি দাবি।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 9: নারী ও পুরুষের ক্ষেত্রে একই কুরআনিক নীতি -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৯. নারী ও পুরুষের ক্ষেত্রে সমান্তরাল কুরআনিক নীতি</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের অন্যতম বৈশিষ্ট্য হলো—নৈতিক, আধ্যাত্মিক ও আইনি ক্ষেত্রে পুরুষ ও নারীকে সমান্তরালভাবে পাশাপাশি রাখা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ৩৩:৩৫ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-আহযাব (৩৩:৩৫)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْقَانِتِينَ وَالْقَانِتَاتِ وَالصَّادِقِينَ وَالصَّادِقَاتِ ...
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Inna al-muslimīna wal-muslimāti wal-mu’minīna wal-mu’mināti wal-qānitīna wal-qānitāti waṣ-ṣādiqīna waṣ-ṣādiqāt...
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “নিশ্চয়ই আত্মসমর্পণকারী পুরুষ ও আত্মসমর্পণকারী নারী, বিশ্বাসী পুরুষ ও বিশ্বাসী নারী, অনুগত পুরুষ ও অনুগত নারী, সত্যনিষ্ঠ পুরুষ ও সত্যনিষ্ঠ নারী...”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে কুরআন ধারাবাহিকভাবে পুরুষ ও নারীকে পাশাপাশি রেখেছে। অতএব, কুরআনের কোনো একটি বিধানের ক্ষেত্রে পুরুষের ক্ষেত্রে এক নিয়ম এবং নারীর ক্ষেত্রে সম্পূর্ণ ভিন্ন বা অবমাননাকর অর্থ (যেমন যুদ্ধবন্দী নারীকে যৌনদাসী বানানো) প্রতিষ্ঠা করতে হলে তার জন্য কুরআনের ভেতর থেকেই দ্ব্যর্থহীন ভাষাগত সনদ থাকা প্রয়োজন—যা কুরআনে সম্পূর্ণ অনুপস্থিত।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 10: কুরআনের বক্তব্যকে একসঙ্গে পড়া ও ৪:৮২ ফিল্টার -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১০. কুরআনের বক্তব্যকে একসঙ্গে পড়া এবং ৪:৮২ ফিল্টার</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    উপরে আলোচিত প্রতিটি আয়াতকে যখন একটি সুসংহত ফ্রেমে পাশাপাশি রাখা হয়, তখন কুরআনের সমন্বিত চিত্রটি স্পষ্ট হয়ে ওঠে:
  </p>

  <!-- ৬টি পয়েন্টের সুবিন্যস্ত তালিকা -->
  <div class="space-y-3 my-6">
    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">১</span>
      <p class="text-base font-serif text-foreground/90">
        <strong>মিথ্যা বিধান নিষেধ:</strong> আল্লাহর নামে ভিত্তিহীনভাবে হালাল-হারাম ঘোষণা করা কঠোরভাবে নিষিদ্ধ — <strong>সূরা আন-নাহল ১৬:১১৬</strong>।
      </p>
    </div>

    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">২</span>
      <p class="text-base font-serif text-foreground/90">
        <strong>মুক্তির সুনির্দিষ্ট পথ:</strong> যুদ্ধের পর বন্দীদের বিষয়ে কুরআন কেবল <strong>অনুগ্রহমূলক মুক্তি</strong> অথবা <strong>মুক্তিপণের বিনিময়ে মুক্তি</strong> উল্লেখ করেছে; দাসে পরিণত করার কোনো নির্দেশ নেই — <strong>সূরা মুহাম্মদ ৪৭:৪</strong>।
      </p>
    </div>

    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">৩</span>
      <p class="text-base font-serif text-foreground/90">
        <strong>রিসালাতের লক্ষ্য:</strong> রাসুলের সমগ্র প্রেরণকে কুরআন <strong>রহমত</strong> হিসেবে নির্ধারণ করেছে — <strong>সূরা আল-আম্বিয়া ২১:১০৭</strong>।
      </p>
    </div>

    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">৪</span>
      <p class="text-base font-serif text-foreground/90">
        <strong>প্রবৃত্তিহীন ওহী:</strong> রাসুলের বক্তব্যকে ব্যক্তিগত প্রবৃত্তি বা খেয়ালখুশির উৎস হিসেবে উপস্থাপন করা যায় না — <strong>সূরা আন-নাজম ৫৩:৩–৪</strong>।
      </p>
    </div>

    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">৫</span>
      <p class="text-base font-serif text-foreground/90">
        <strong>বন্ধনমুক্তির অবিরাম তাগিদ:</strong> কুরআন <strong>رَقَبَة (ঘাড়ের বন্ধন)</strong> মুক্ত করাকে শ্রেষ্ঠ পুণ্য ও প্রায়শ্চিত্তের বিধান করেছে — <strong>সূরা আল-বালাদ ৯০:১৩, সূরা আন-নিসা ৪:৯২</strong>।
      </p>
    </div>

    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">৬</span>
      <p class="text-base font-serif text-foreground/90">
        <strong>সার্বজনীন সম্মান:</strong> কুরআন সমগ্র বনী আদমকে প্রকৃতিগতভাবে মর্যাদাপ্রাপ্ত ঘোষণা করেছে — <strong>সূরা আল-ইসরা ১৭:৭০</strong>।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কোনো পরবর্তী ব্যাখ্যা যদি কুরআনের কোনো শব্দের এমন অর্থ দাঁড় করায় যা উপরোক্ত স্পষ্ট আয়াতগুলোর সঙ্গে সরাসরি সাংঘর্ষিক হয়ে দাঁড়ায়, তবে সেই ব্যাখ্যা পুনরায় পরীক্ষা করা বুদ্ধি ও সততার দাবি।
  </p>

  <!-- আয়াত কার্ড ৪:৮২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/15 via-secondary/70 to-card border border-primary/30 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      চূড়ান্ত পদ্ধতিগত মানদণ্ড — সূরা আন-নিসা (৪:৮২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Afalā yatadabbarūna al-Qur’āna, wa-law kāna min ‘indi ghayri Allāhi la-wajadū fīhi ikhtilāfan kathīrā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা (তাদাব্বুর) করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও কাছ থেকে হতো, তবে তারা এতে বহু অসামঞ্জস্য (পরস্পরবিরোধ) পেত।”
      </p>
    </div>
  </div>

  <!-- তাদাব্বুরের সমাপনী ভাবনা -->
  <div class="p-6 rounded-2xl bg-secondary/60 border border-primary/20 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: د ب ر (da-ba-ra)</span>
      <span class="text-base font-bold font-serif text-foreground">تَدَبُّر (তাদাব্বুর) — দূরদর্শী পর্যবেক্ষণ</span>
    </div>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      <strong>د-ب-র</strong> মূলের সঙ্গে কোনো বিষয়ের পরিণতি, অন্তর্নিহিত মূল কারণ ও সমগ্রতাকে সামনে রেখে সুদূরপ্রসারী চিন্তা করার ধারণা যুক্ত।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground font-semibold border-t border-border/60 pt-3">
      অতএব, কুরআনের কোনো একটি শব্দ বা বাক্যকে বিচ্ছিন্নভাবে তুলে নিয়ে দাসত্ব ও অমানবিকতার পক্ষে দাঁড় করানো নয়; বরং তার ভাষা, প্রেক্ষাপট এবং সমগ্র কুরআনের সামঞ্জস্যের সঙ্গে মিলিয়ে পড়াই হলো কুরআনিক সত্যে পৌঁছানোর একমাত্র প্রামাণ্য পথ।
    </p>
  </div>
</section>
`;

const fullArticle = {
  id: articleId,
  slug: articleSlug,
  title_bn: titleBn,
  title_en: titleEn,
  excerpt_bn: excerptBn,
  excerpt_en: excerptEn,
  content_bn: richHtmlContent,
  content_en: null,
  cover_image_url: null,
  published: true,
  published_at: publishedAt,
  created_at: createdAt,
  updated_at: updatedAt,
  author_id: authorData.id,
  category_id: categoryResearch.id,
  category_ids: [categoryResearch.id, categoryQuranic.id],
  tags: tags,
  author: authorData,
  category: categoryResearch,
  categories: [categoryResearch, categoryQuranic]
};

const metaArticle = {
  id: articleId,
  slug: articleSlug,
  title_bn: titleBn,
  title_en: titleEn,
  excerpt_bn: excerptBn,
  excerpt_en: excerptEn,
  cover_image_url: null,
  published: true,
  published_at: publishedAt,
  created_at: createdAt,
  updated_at: updatedAt,
  author_id: authorData.id,
  category_id: categoryResearch.id,
  category_ids: [categoryResearch.id, categoryQuranic.id],
  tags: tags,
  author: authorData,
  category: categoryResearch,
  categories: [categoryResearch, categoryQuranic]
};

const navItem = {
  id: articleId,
  slug: articleSlug,
  title_bn: titleBn,
  title_en: titleEn
};

console.log('1. Updating src/lib/staticArticlesMeta.ts...');
const metaFilePath = path.resolve('src/lib/staticArticlesMeta.ts');
let metaContent = fs.readFileSync(metaFilePath, 'utf8');

const metaArrayMarker = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
const metaIdx = metaContent.indexOf(metaArrayMarker);
if (metaIdx === -1) {
  console.error('❌ Could not find STATIC_ARTICLES_META marker!');
  process.exit(1);
}

// Remove old occurrence if present
const metaRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
metaContent = metaContent.replace(metaRegex, '');

const newMetaIdx = metaContent.indexOf(metaArrayMarker);
const metaFormatted = JSON.stringify(metaArticle, null, 2);
const indentedMeta = metaFormatted.split('\n').map(l => '  ' + l).join('\n');

metaContent = metaContent.slice(0, newMetaIdx + metaArrayMarker.length) + '\n' + indentedMeta + ',\n' + metaContent.slice(newMetaIdx + metaArrayMarker.length).trimStart();
fs.writeFileSync(metaFilePath, metaContent, 'utf8');
console.log('✅ src/lib/staticArticlesMeta.ts updated successfully.');

console.log('2. Updating src/lib/staticArticlesData.ts...');
const dataFilePath = path.resolve('src/lib/staticArticlesData.ts');
let dataContent = fs.readFileSync(dataFilePath, 'utf8');

const dataArrayMarker = 'export const STATIC_ARTICLES: StaticArticle[] = [';
const dataIdx = dataContent.indexOf(dataArrayMarker);
if (dataIdx === -1) {
  console.error('❌ Could not find STATIC_ARTICLES marker!');
  process.exit(1);
}

// Remove old occurrence if present
const dataRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
dataContent = dataContent.replace(dataRegex, '');

const newDataIdx = dataContent.indexOf(dataArrayMarker);
const dataFormatted = JSON.stringify(fullArticle, null, 2);
const indentedData = dataFormatted.split('\n').map(l => '  ' + l).join('\n');

dataContent = dataContent.slice(0, newDataIdx + dataArrayMarker.length) + '\n' + indentedData + ',\n' + dataContent.slice(newDataIdx + dataArrayMarker.length).trimStart();
fs.writeFileSync(dataFilePath, dataContent, 'utf8');
console.log('✅ src/lib/staticArticlesData.ts updated successfully.');

console.log('3. Updating src/lib/allArticlesNav.ts...');
const navFilePath = path.resolve('src/lib/allArticlesNav.ts');
let navContent = fs.readFileSync(navFilePath, 'utf8');

const navArrayMarker = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [';
const navIdx = navContent.indexOf(navArrayMarker);
if (navIdx !== -1) {
  const navRegex = new RegExp(`\\s*\\{[\\s\\S]*?"id":\\s*"${articleId}"[\\s\\S]*?\\},?`, 'g');
  navContent = navContent.replace(navRegex, '');
  const newNavIdx = navContent.indexOf(navArrayMarker);
  const navFormatted = JSON.stringify(navItem, null, 2);
  const indentedNav = navFormatted.split('\n').map(l => '  ' + l).join('\n');
  navContent = navContent.slice(0, newNavIdx + navArrayMarker.length) + '\n' + indentedNav + ',\n' + navContent.slice(newNavIdx + navArrayMarker.length).trimStart();
  fs.writeFileSync(navFilePath, navContent, 'utf8');
  console.log('✅ src/lib/allArticlesNav.ts updated successfully.');
}

console.log('4. Generating Supabase SQL file for the database...');
const sqlFilePath = path.resolve('scripts/insert_slavery_war_captives_human_dignity_article.sql');
const escapedContentBn = richHtmlContent.replace(/'/g, "''");
const escapedTitleBn = titleBn.replace(/'/g, "''");
const escapedTitleEn = titleEn.replace(/'/g, "''");
const escapedExcerptBn = excerptBn.replace(/'/g, "''");
const escapedExcerptEn = excerptEn.replace(/'/g, "''");
const tagsArraySql = `ARRAY[${tags.map(t => `'${t.replace(/'/g, "''")}'`).join(', ')}]`;

const sqlScript = `
-- Insert or Update Article: ${titleBn}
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
  author_id,
  category_id,
  published,
  published_at,
  created_at,
  updated_at,
  tags
) VALUES (
  '${articleId}',
  '${articleSlug}',
  '${escapedTitleBn}',
  '${escapedTitleEn}',
  '${escapedExcerptBn}',
  '${escapedExcerptEn}',
  '${escapedContentBn}',
  NULL,
  NULL,
  '${authorData.id}',
  '${categoryResearch.id}',
  true,
  '${publishedAt}',
  '${createdAt}',
  '${updatedAt}',
  ${tagsArraySql}
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  updated_at = EXCLUDED.updated_at,
  tags = EXCLUDED.tags;
`;

fs.writeFileSync(sqlFilePath, sqlScript.trim(), 'utf8');
console.log('✅ scripts/insert_slavery_war_captives_human_dignity_article.sql created successfully.');
console.log('🎉 Article publication complete!');

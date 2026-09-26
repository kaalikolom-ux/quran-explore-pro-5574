import fs from 'fs';
import path from 'path';

const articleId = "f1a84210-b994-4c87-92e1-456789abcdef";
const articleSlug = "what-losing-salah-means-quran-19-59-children-of-israel";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "সালাত নষ্ট করা বলতে কী বোঝায়: বনী ইসরাইলের প্রসঙ্গে কুরআন ১৯:৫৯";
const titleEn = "What Does 'Losing the Salah' Mean: Quran 19:59 in the Context of the Children of Israel";

const excerptBn = "সূরা মারইয়াম ১৯:৫৯-এ ব্যবহৃত ‘আদাউস সালাতা’ (أَضَاعُوا الصَّلَاةَ) বাক্যাংশের ভাষাতাত্ত্বিক বিশ্লেষণ, বনী ইসরাইলের ধর্মীয় পরিবর্তন, শাহারিত-মিনহা-মারিভ প্রার্থনা ও শেমা ইসরায়েল এবং সালাতের সঙ্গে প্রবৃত্তির অনুসরণের সম্পর্ক নিয়ে আলম এম.-এর গভীর গবেষণা।";
const excerptEn = "A profound linguistic and theological research by Alam M on Surah Maryam 19:59, analyzing 'ada'u as-salata' (losing the prayer), the religious transformations of the Children of Israel, and the intrinsic link between Salah and overcoming desires.";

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
  "সালাত",
  "সূরা মারইয়াম",
  "১৯:৫৯",
  "বনী ইসরাইল",
  "শব্দতত্ত্ব",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “ধর্মীয় কোনো বিধান বা উপাসনাপদ্ধতির বাহ্যিক কাঠামো এবং তার অন্তর্নিহিত উদ্দেশ্য সবসময় এক বিষয় নয়। একটি ধর্মীয় কর্ম নির্দিষ্ট নিয়ম ও আনুষ্ঠানিকতার মধ্যে পরিচালিত হতে পারে, কিন্তু সেই কর্মের প্রকৃত উদ্দেশ্য থেকে বিচ্যুতি ঘটলে কুরআনের ভাষায় সেটি ‘নষ্ট’ হয়ে যেতে পারে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  বনী ইসরাইলের প্রসঙ্গে কুরআনের একটি আয়াত এই বিষয়টি বিশেষভাবে সামনে আনে। সেটি হলো সূরা মারইয়াম ১৯:৫৯। আয়াতটির তাৎপর্য বুঝতে হলে এর আগের ও পরের আয়াত এবং বিশেষ করে <strong>أَضَاعُوا الصَّلَاةَ</strong> (<em>aḍā‘ū aṣ-ṣalāta</em>) বাক্যাংশটি ভাষাগতভাবে দেখা প্রয়োজন।
</p>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: বনী ইসরাইলের ধর্মীয় জীবনের পরিবর্তন -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>বনী ইসরাইলের ধর্মীয় জীবনের পরিবর্তন</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ইহুদি ধর্মীয় ঐতিহ্যে বর্তমানে প্রার্থনা একটি সুসংগঠিত কাঠামোর মধ্যে পালিত হয়। প্রচলিত ইহুদি ব্যবস্থায় প্রতিদিনের প্রার্থনার সঙ্গে তিনটি সময় বিশেষভাবে যুক্ত:
  </p>

  <!-- ৩টি প্রার্থনার রেসপনসিভ কলাম/গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center shadow-xs">
      <span class="text-xs font-mono font-bold uppercase tracking-wider text-primary px-2 py-0.5 rounded bg-primary/10">প্রভাতী উপাসনা</span>
      <h3 class="text-lg font-bold font-serif text-foreground">শাখারিত (Shacharit)</h3>
      <p class="text-sm font-serif text-muted-foreground">সকালের নিয়মিত প্রার্থনা</p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center shadow-xs">
      <span class="text-xs font-mono font-bold uppercase tracking-wider text-primary px-2 py-0.5 rounded bg-primary/10">অপরাহ্নিক উপাসনা</span>
      <h3 class="text-lg font-bold font-serif text-foreground">মিনহা (Mincha)</h3>
      <p class="text-sm font-serif text-muted-foreground">দিনের মধ্যভাগের পরের প্রার্থনা</p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 text-center shadow-xs">
      <span class="text-xs font-mono font-bold uppercase tracking-wider text-primary px-2 py-0.5 rounded bg-primary/10">নৈশ উপাসনা</span>
      <h3 class="text-lg font-bold font-serif text-foreground">মারিভ (Ma'ariv)</h3>
      <p class="text-sm font-serif text-muted-foreground">সন্ধ্যা বা রাতের প্রার্থনা</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    প্রার্থনার ক্ষেত্রে <strong>সিদ্দুর</strong> (<em>Siddur</em>) নামের প্রার্থনাগ্রন্থ ব্যবহৃত হয়। এতে বিভিন্ন প্রার্থনা, পাঠ ও আশীর্বাদ সংকলিত থাকে।
  </p>

  <!-- শেমা ইসরায়েল কার্ড (Hebrew Text Callout) -->
  <div class="my-6 p-6 rounded-2xl border border-primary/25 bg-secondary/40 space-y-4">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      ঐতিহাসিক হিব্রু ঘোষণা — শেমা ইসরায়েল (Shema Yisrael)
    </div>

    <div class="p-4 rounded-xl bg-card/80 border border-border/80 space-y-3">
      <div class="text-center space-y-1">
        <p class="text-2xl sm:text-3xl font-serif text-primary font-bold tracking-wide" dir="rtl">
          שְׁמַע יִשְׂרָאֵל
        </p>
        <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">উচ্চারণ: Shema Yisrael</p>
        <p class="text-base font-serif text-foreground font-semibold">অর্থ: “হে ইসরায়েল, শোনো।”</p>
      </div>

      <div class="border-t border-border/70 pt-3 text-center space-y-1">
        <p class="text-2xl sm:text-3xl font-serif text-primary font-bold tracking-wide" dir="rtl">
          יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד
        </p>
        <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">উচ্চারণ: Adonai Eloheinu, Adonai Echad</p>
        <p class="text-base font-serif text-foreground font-semibold">অর্থ: “আমাদের প্রভু এক।”</p>
      </div>
    </div>

    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed pt-1">
      ইহুদি প্রার্থনার সঙ্গে জেরুজালেমের দিকে মুখ করা, নির্দিষ্ট পাঠ করা, দেহকে সামনের দিকে-পেছনের দিকে দোলানো এবং বিশেষ কিছু দিনে ভূমিতে নত হওয়ার মতো বিভিন্ন আচরণও যুক্ত রয়েছে।
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-amber-500 bg-amber-500/10 space-y-2">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      তবে বর্তমান ইহুদি প্রার্থনাপদ্ধতির প্রতিটি বৈশিষ্ট্যকে প্রাচীন বনী ইসরাইলের সময়কার অবিকল পদ্ধতি হিসেবে ধরে নেওয়া যায় না। ধর্মীয় ইতিহাসে দীর্ঘ সময় ধরে নানা পরিবর্তন ঘটেছে।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      এই পরিবর্তনের প্রসঙ্গেই কুরআনের ১৯:৫৯ আয়াতটি অনন্য এক গভীরতা নিয়ে উপস্থিত হয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: কুরআনের ১৯:৫৮-৫৯: একটি ধারাবাহিক বক্তব্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>কুরআনের ১৯:৫৮–৫৯: একটি ধারাবাহিক বক্তব্য</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ১৯:৫৯-এর আগে কুরআন একদল নবী ও তাদের প্রতি আল্লাহর অনুগ্রহের কথা উল্লেখ করেছে:
  </p>

  <!-- আয়াত ১৯:৫৮ কার্ড -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা মারইয়াম (১৯:৫৮)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أُولَٰئِكَ الَّذِينَ أَنْعَمَ اللَّهُ عَلَيْهِم مِّنَ النَّبِيِّينَ مِن ذُرِّيَّةِ آدَمَ وَمِمَّنْ حَمَلْنَا مَعَ نُوحٍ وَمِن ذُرِّيَّةِ إِبْرَاهِيمَ وَإِسْرَائِيلَ وَمِمَّنْ هَدَيْنَا وَاجْتَبَيْنَا ۚ إِذَا تُتْلَىٰ عَلَيْهِمْ آيَاتُ الرَّحْمَٰنِ خَرُّوا سُجَّدًا وَبُكِيًّا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Ulā'ika alladhīna an‘ama Allāhu ‘alayhim mina an-nabiyyīna min dhurriyyati Ādama wa mimman ḥamalnā ma‘a Nūḥin wa min dhurriyyati Ibrāhīma wa Isrā'īla wa mimman hadaynā wajtabaynā. Idhā tutlā ‘alayhim āyātu ar-Raḥmāni kharrū sujjadan wa bukiyyā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “এরাই তারা, যাদের প্রতি আল্লাহ অনুগ্রহ করেছেন নবীদের মধ্য থেকে, আদমের বংশধরদের মধ্য থেকে এবং যাদের আমরা নূহের সঙ্গে বহন করেছিলাম তাদের মধ্য থেকে, আর ইবরাহীম ও ইসরাইলের বংশধরদের মধ্য থেকে এবং যাদের আমরা পথনির্দেশ দিয়েছি ও মনোনীত করেছি তাদের মধ্য থেকে। যখন তাদের সামনে পরম দয়াময়ের আয়াতসমূহ পাঠ করা হতো, তারা নত হয়ে এবং ক্রন্দন করতে করতে লুটিয়ে পড়ত।”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এর পরেই আসে সেই ঐতিহাসিক ও আত্মিক পরিবর্তনের উল্লেখ:
  </p>

  <!-- আয়াত ১৯:৫৯ কার্ড -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা মারইয়াম (১৯:৫৯)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      فَخَلَفَ مِن بَعْدِهِمْ خَلْفٌ أَضَاعُوا الصَّلَاةَ وَاتَّبَعُوا الشَّهَوَاتِ ۖ فَسَوْفَ يَلْقَوْنَ غَيًّا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Fa-khalafa min ba‘dihim khalfun aḍā‘ū aṣ-ṣalāta wattaba‘ū ash-shahawāti fa-sawfa yalqawna ghayyan.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “অতঃপর তাদের পরে এমন উত্তরসূরি এলো, যারা সালাত নষ্ট করল এবং আকাঙ্ক্ষাগুলোর অনুসরণ করল। ফলে তারা অচিরেই গয়্য (পথভ্রষ্টতার পরিণতি)-এর সম্মুখীন হবে।”
      </p>
    </div>
  </div>

  <div class="p-4 rounded-xl bg-primary/10 border border-primary/30 text-center font-serif text-lg font-semibold text-primary">
    এখানে মূল বিবেচ্য বিষয় হলো: “সালাত নষ্ট করা” (أَضَاعُوا الصَّلَاةَ)।
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: أَضَاعُوا الصَّلَاةَ — “তারা সালাত নষ্ট করল” -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>أَضَاعُوا الصَّلَاةَ — “তারা সালাত নষ্ট করল”</span>
    </h2>
  </div>

  <!-- শব্দ বিশ্লেষণ গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-xl font-arabic font-bold text-primary">أَضَاعُوا (aḍā‘ū)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ض ي ع (ḍa-ya-‘a)</span>
      <p class="text-base font-serif text-foreground/90">
        অর্থ: তারা নষ্ট করল / হারিয়ে ফেলল। এই ধাতুর অর্থগত পরিসরে রয়েছে হারিয়ে যাওয়া, নষ্ট হওয়া, অবহেলায় কোনো কিছুর গুরুত্ব নষ্ট করা বা অপচয় করে বিনষ্ট করা।
      </p>
      <p class="text-xs font-mono text-muted-foreground pt-1">
        * أَضَاعَ (aḍā‘a) হলো চতুর্থ ক্রিয়াপদ-রূপ (Form IV)। আর أَضَاعُوا (aḍā‘ū) তার ৩য় পুরুষ বহুবচন অতীত রূপ।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-xl font-arabic font-bold text-primary">الصَّلَاةَ (aṣ-ṣalāta)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">কুরআনিক পরিভাষা</span>
      <p class="text-base font-serif text-foreground/90">
        অর্থ: সালাতকে। এটি আল্লাহর সঙ্গে সুদৃঢ় সংযোগ, আনুগত্য, সার্বক্ষণিক নৈতিক জবাবদিহিতা ও বিনম্র উপাসনার সমগ্র ব্যবস্থা।
      </p>
    </div>
  </div>

  <!-- তূলনামূলক কন্ট্রাস্ট কার্ড (The Critical Distinction) -->
  <div class="p-6 rounded-2xl border-2 border-primary/30 bg-primary/5 space-y-4 my-6">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2">
      <span>ভাষাতাত্ত্বিক সূক্ষ্মতা: ‘ছেড়ে দেওয়া’ বনাম ‘নষ্ট করা’</span>
    </h3>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="p-4 rounded-xl bg-card border border-border/80 space-y-1">
        <span class="text-xs font-mono text-muted-foreground uppercase">কুরআন যা বলেনি:</span>
        <p class="text-xl font-arabic text-muted-foreground font-medium">تَرَكُوا الصَّلَاةَ</p>
        <p class="text-sm font-sans text-muted-foreground italic">(tarakū aṣ-ṣalāta)</p>
        <p class="text-base font-serif text-foreground font-semibold">“তারা সালাত ছেড়ে দিল।”</p>
      </div>

      <div class="p-4 rounded-xl bg-card border-2 border-primary/50 space-y-1 shadow-xs">
        <span class="text-xs font-mono text-primary uppercase font-bold">কুরআন যা বলেছে:</span>
        <p class="text-xl font-arabic text-primary font-bold">أَضَاعُوا الصَّلَاةَ</p>
        <p class="text-sm font-sans text-muted-foreground italic">(aḍā‘ū aṣ-ṣalāta)</p>
        <p class="text-base font-serif text-foreground font-semibold">“তারা সালাত নষ্ট করল।”</p>
      </div>
    </div>

    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 pt-2 font-medium">
      এই দুই বক্তব্য ভাষাগত ও অর্থগতভাবে কখনোই এক নয়। তারা হয়তো বাহ্যিক আচার-অনুষ্ঠান বা উপাসনার রুটিন বজায় রেখেছিল, কিন্তু সালাতের আসল প্রাণ, নৈতিক বাধ্যবাধকতা ও অন্তর্নিহিত উদ্দেশ্যকে নষ্ট করে ফেলেছিল!
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: صَلَاة — সালাত শব্দের দিকে তাকানো -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>صَلَاة — সালাত শব্দের দিকে তাকানো</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>الصَّلَاة</strong> (<em>aṣ-ṣalāh</em>) কুরআনের একটি অত্যন্ত গুরুত্বপূর্ণ শব্দ। প্রচলিত বাংলা অনুবাদে এটি সাধারণত “নামাজ” বা “প্রার্থনা” হিসেবে অনূদিত হয়।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিন্তু কুরআনের কোনো শব্দের অর্থ নির্ধারণ করতে হলে শুধু একটি প্রচলিত বাংলা প্রতিশব্দের ওপর নির্ভর না করে কুরআনে শব্দটির বিভিন্ন ব্যবহার দেখতে হয়।
  </p>

  <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-3">
    <div class="font-bold font-serif text-primary text-base">সালাতের মূলধাতু নিয়ে ভাষাতাত্ত্বিক আলোচনা:</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="p-3 rounded-lg bg-secondary/50 border border-border/60">
        <span class="text-primary font-bold font-mono">১. ص ل و (ṣa-la-wa)</span>
        <p class="text-sm font-serif text-foreground/80 mt-1">সংযোগ স্থাপন, অনুগমন করা ও সুদৃঢ় সম্পর্ক রক্ষা করা।</p>
      </div>
      <div class="p-3 rounded-lg bg-secondary/50 border border-border/60">
        <span class="text-primary font-bold font-mono">২. ص ل ي (ṣa-la-ya)</span>
        <p class="text-sm font-serif text-foreground/80 mt-1">প্রবিষ্ট হওয়া, উষ্ণতা ও ঘনিষ্ঠ সংযোগের রূপক।</p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    তাই কোনো একটি মাত্র অভিধানগত অর্থকে সব আয়াতে যান্ত্রিকভাবে বসিয়ে দেওয়া যথেষ্ট নয়। প্রসঙ্গের মধ্যেই শব্দটির অর্থগত পরিসর নির্ধারিত হয়।
  </p>

  <div class="p-4 rounded-xl bg-secondary/50 border-l-4 border-primary">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      ১৯:৫৯-এর বিশেষত্ব হলো, <strong>الصَّلَاةَ</strong> (<em>aṣ-ṣalāta</em>) শব্দটির সঙ্গে সরাসরি <strong>أَضَاعُوا</strong> (<em>aḍā‘ū</em>) এবং তার ঠিক পরেই <strong>اتَّبَعُوا الشَّهَوَاتِ</strong> (<em>ittaba‘ū ash-shahawāt</em>) যুক্ত হয়েছে। এই বাক্য-সম্পর্কটি আয়াতটি সঠিকভাবে অনুধাবনের প্রধান চাবিকাঠি।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: “তারা আকাঙ্ক্ষাগুলোর অনুসরণ করল” -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>“তারা আকাঙ্ক্ষাগুলোর অনুসরণ করল”</span>
    </h2>
  </div>

  <div class="text-center py-2">
    <span class="text-2xl sm:text-3xl font-arabic font-bold text-primary">وَاتَّبَعُوا الشَّهَوَاتِ</span>
    <span class="block text-sm font-sans text-muted-foreground italic mt-1">(Wattaba‘ū ash-shahawāt)</span>
    <span class="block text-lg font-serif text-foreground font-semibold mt-1">“এবং তারা আকাঙ্ক্ষাগুলোর অনুসরণ করল।”</span>
  </div>

  <!-- শব্দ বিশ্লেষণ -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">اتَّبَعُوا (ittaba‘ū)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ت ب ع (ta-ba-‘a)</span>
      <p class="text-sm font-serif text-foreground/90">
        এর মূল ধারণা হলো: অনুসরণ করা, পেছনে পেছনে চলা, কারও বা কোনো কিছুর পথ ধরে পদচিহ্ন অনুকরণ করা।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">الشَّهَوَاتِ (ash-shahawāt)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ش ه و (sha-ha-wa)</span>
      <p class="text-sm font-serif text-foreground/90">
        একবচন: <strong>شَهْوَة (shahwah)</strong> — অর্থ তীব্র আকাঙ্ক্ষা, কামনা বা প্রবল ইচ্ছা। বহুবচন: <strong>شَهَوَات (shahawāt)</strong> = আকাঙ্ক্ষাসমূহ বা প্রবৃত্তির তাড়না।
      </p>
    </div>
  </div>

  <!-- সমন্বিত পাঠ -->
  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <h3 class="font-bold font-serif text-foreground text-base">আয়াতের দুটি অংশের যুগপৎ পাঠ:</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="text-lg font-arabic font-bold text-primary block">أَضَاعُوا الصَّلَاةَ</span>
        <span class="text-sm font-serif text-foreground font-medium">“তারা সালাত নষ্ট করল”</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="text-lg font-arabic font-bold text-primary block">وَاتَّبَعُوا الشَّهَوَاتِ</span>
        <span class="text-sm font-serif text-foreground font-medium">“এবং তারা আকাঙ্ক্ষাগুলোর অনুসরণ করল”</span>
      </div>
    </div>
    <p class="text-base font-serif text-foreground/90 pt-1 text-center font-medium">
      কুরআন এই দুটি বিষয়কে একই বাক্যে অবিচ্ছেদ্যভাবে যুক্ত করেছে—একটি ঘটলে অবধারিতভাবে অন্যটি ঘটে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: “গয়্য” বলতে কী বোঝানো হয়েছে? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>“গয়্য” বলতে কী বোঝানো হয়েছে?</span>
    </h2>
  </div>

  <div class="text-center py-2">
    <span class="text-2xl sm:text-3xl font-arabic font-bold text-primary">فَسَوْفَ يَلْقَوْنَ غَيًّا</span>
    <span class="block text-sm font-sans text-muted-foreground italic mt-1">(Fa-sawfa yalqawna ghayyan)</span>
    <span class="block text-lg font-serif text-foreground font-semibold mt-1">“ফলে তারা অচিরেই গয়্য (পথভ্রষ্টতার পরিণতি)-এর সম্মুখীন হবে।”</span>
  </div>

  <!-- বাক্যের ব্যাকরণিক বিশ্লেষণ কলাম -->
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
    <div class="p-3 rounded-xl border border-border/70 bg-card/60 text-center">
      <span class="font-arabic font-bold text-primary text-lg block">فَ (fa)</span>
      <span class="text-xs text-muted-foreground">ফলে / অতঃপর</span>
    </div>
    <div class="p-3 rounded-xl border border-border/70 bg-card/60 text-center">
      <span class="font-arabic font-bold text-primary text-lg block">سَوْفَ (sawfa)</span>
      <span class="text-xs text-muted-foreground">অচিরে / ভবিষ্যতে</span>
    </div>
    <div class="p-3 rounded-xl border border-border/70 bg-card/60 text-center">
      <span class="font-arabic font-bold text-primary text-lg block">يَلْقَوْنَ (yalqawna)</span>
      <span class="text-xs text-muted-foreground">সাক্ষাৎ / সম্মুখীন হবে</span>
    </div>
    <div class="p-3 rounded-xl border border-border/70 bg-card/60 text-center">
      <span class="font-arabic font-bold text-primary text-lg block">غَيًّا (ghayyan)</span>
      <span class="text-xs text-muted-foreground">গয়্য / বিপথগামিতা</span>
    </div>
  </div>

  <div class="p-5 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      <strong>غَيّ (ghayy)</strong> এসেছে <strong>غ و ي</strong> (<em>gha-wa-ya</em>) ধাতু থেকে। এর অর্থগত পরিসরে রয়েছে সঠিক পথ থেকে বিচ্যুতি, বিপথগামিতা ও পথভ্রষ্টতা।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      তাই <strong>غَيًّا</strong> শব্দটিকে শুধু “গয়্য” বলে রেখে দিলে বাংলা পাঠকের কাছে অর্থটি অস্পষ্ট হতে পারে। আবার একে কোনো নির্দিষ্ট পৌরাণিক শাস্তির নাম হিসেবে রূপান্তর করাও অনুচিত, যার অর্থ আয়াত নিজে নির্ধারণ করেনি।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      এখানে “গয়্য”কে কোনো কাল্পনিক স্থান বা বস্তু হিসেবে ধরে নেওয়ার প্রয়োজন নেই। শব্দটির নিজস্ব অর্থগত ক্ষেত্র হলো পথভ্রষ্টতা ও সত্য পথ থেকে বিচ্যুতির অনিবার্য প্রতিফল।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: পরবর্তী আয়াত: ফিরে আসার পথ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>পরবর্তী আয়াত: ফিরে আসার পথ</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ১৯:৫৯-এর কঠোর সতর্কবাণীর পর কুরআন ১৯:৬০-এ একটি অসাধারণ ব্যতিক্রম ও আশার দিগন্ত উন্মোচন করেছে:
  </p>

  <!-- আয়াত ১৯:৬০ কার্ড -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা মারইয়াম (১৯:৬০)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِلَّا مَن تَابَ وَآمَنَ وَعَمِلَ صَالِحًا فَأُولَٰئِكَ يَدْخُلُونَ الْجَنَّةَ وَلَا يُظْلَمُونَ شَيْئًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Illā man tāba wa āmana wa ‘amila ṣāliḥan fa-ulā'ika yadkhulūna al-jannata wa lā yuẓlamūna shay'ā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “তবে যে তওবা করল, ঈমান আনল এবং সৎকর্ম করল, তারা জান্নাতে প্রবেশ করবে এবং তাদের প্রতি কোনো জুলুম করা হবে না।”
      </p>
    </div>
  </div>

  <!-- ৩টি সংশোধনের স্তম্ভ -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
    <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 text-center space-y-1">
      <span class="text-xl font-arabic font-bold text-primary block">تَابَ (tāba)</span>
      <span class="font-serif font-bold text-foreground">১. তওবা করল</span>
      <p class="text-xs font-serif text-muted-foreground">ভুল উপলব্ধি করে ফিরে এলো</p>
    </div>

    <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 text-center space-y-1">
      <span class="text-xl font-arabic font-bold text-primary block">آمَنَ (āmana)</span>
      <span class="font-serif font-bold text-foreground">২. ঈমান আনল</span>
      <p class="text-xs font-serif text-muted-foreground">একত্ববাদ ও আনুগত্যে অবিচল হলো</p>
    </div>

    <div class="p-4 rounded-xl border border-primary/30 bg-primary/5 text-center space-y-1">
      <span class="text-xl font-arabic font-bold text-primary block">عَمِلَ صَالِحًا (‘amila ṣāliḥan)</span>
      <span class="font-serif font-bold text-foreground">৩. সৎকর্ম করল</span>
      <p class="text-xs font-serif text-muted-foreground">ন্যায্য ও সংশোধনমূলক কাজে লিপ্ত হলো</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    অর্থাৎ ১৯:৫৯-এর অধঃপতনের বিবরণের পরেই কুরআন সংশোধনের জীবন্ত ও ব্যবহারিক পথ উন্মুক্ত করে দিয়েছে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: কুরবানি এবং বাহ্যিক আচারের প্রশ্ন -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>কুরবানি এবং বাহ্যিক আচারের প্রশ্ন</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    বনী ইসরাইলের ধর্মীয় ইতিহাসে পশুবলি ও মন্দিরকেন্দ্রিক উপাসনার গুরুত্বপূর্ণ ভূমিকা ছিল। পরবর্তী সময়ে মন্দির ধ্বংসের ফলে সেই ব্যবস্থায় বড় পরিবর্তন আসে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    তবে ধর্মীয় আচারের বাহ্যিক রূপের সঙ্গে তার উদ্দেশ্যের সম্পর্ক বোঝার ক্ষেত্রে কুরআনের কুরবানি-সংক্রান্ত একটি আয়াত বিশেষভাবে দিকনির্দেশনামূলক:
  </p>

  <!-- আয়াত ২২:৩৭ কার্ড -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-হাজ্জ (২২:৩৭)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Lan yanāla Allāha luḥūmuhā wa lā dimā'uhā wa lākin yanāluhu at-taqwā minkum.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “আল্লাহর কাছে তাদের মাংস এবং তাদের রক্ত পৌঁছায় না; বরং তোমাদের পক্ষ থেকে তাকওয়াই তাঁর কাছে পৌঁছে।”
      </p>
    </div>
  </div>

  <!-- শব্দ বিশ্লেষণ গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="text-lg font-arabic font-bold text-primary">لُحُوم (luḥūm)</span>
      <p class="text-xs font-mono text-muted-foreground">لَحْم (laḥm)-এর বহুবচন</p>
      <p class="text-sm font-serif text-foreground/90">অর্থ: রক্তমাংস বা বাহ্যিক উৎসর্গীকৃত উপাদান।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="text-lg font-arabic font-bold text-primary">دِمَاء (dimā’)</span>
      <p class="text-xs font-mono text-muted-foreground">دَم (dam)-এর বহুবচন</p>
      <p class="text-sm font-serif text-foreground/90">অর্থ: রক্ত বা আনুষ্ঠানিক তরল বলিদান।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="text-lg font-arabic font-bold text-primary">التَّقْوَىٰ (at-taqwā)</span>
      <span class="inline-block px-1.5 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: و ق ي (wa-qa-ya)</span>
      <p class="text-sm font-serif text-foreground/90">নিজেকে রক্ষা করা, সচেতন থাকা ও আল্লাহর প্রতি দায়িত্বশীলতা।</p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-primary bg-primary/5">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      এই আয়াতের সুস্পষ্ট বার্তা হলো: যে কোনো ধর্মীয় বিধানের বাহ্যিক উপাদানের চেয়ে মানুষের অন্তরের <strong>তাকওয়া</strong> ও আন্তরিকতাই আল্লাহর কাছে আসল বিচার্য।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 9: ৭০ খ্রিস্টাব্দের পর পরিবর্তন -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭০ খ্রিস্টাব্দের পর পরিবর্তন</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ইহুদি ইতিহাসে ৭০ খ্রিস্টাব্দ একটি সুদূরপ্রসারী ঘটনা। রোমান বাহিনীর হাতে জেরুজালেমের দ্বিতীয় মন্দির ধ্বংস হওয়ার পর মন্দিরকেন্দ্রিক বলিদানব্যবস্থা আর আগের অবস্থায় থাকেনি।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এরপর ইহুদি ধর্মীয় জীবনে সিনাগগ, ধর্মীয় পাঠ এবং প্রার্থনার ভূমিকা আরও গুরুত্বপূর্ণ হয়ে ওঠে। পরবর্তী শতাব্দীগুলোতে প্রার্থনাগুলো সংকলিত ও প্রাতিষ্ঠানিক রূপ লাভ করে এবং সিদ্দুরের মতো প্রার্থনাগ্রন্থের ব্যবহার প্রতিষ্ঠিত হয়।
  </p>

  <div class="p-5 rounded-xl border border-amber-500/30 bg-amber-500/10 space-y-3">
    <h3 class="font-bold font-serif text-foreground text-base">ইতিহাস বনাম কুরআনিক বক্তব্যের সীমারেখা:</h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      ৭০ খ্রিস্টাব্দের মন্দির ধ্বংসের ইতিহাস এক বিষয়। আর সূরা মারইয়াম ১৯:৫৯-এ <strong>“সালাত নষ্ট করা”</strong> বলতে ঠিক কোন ঐতিহাসিক পরিবর্তনকে বোঝানো হয়েছে, সেটি আরেক বিষয়।
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      কুরআন ১৯:৫৯-এ ৭০ খ্রিস্টাব্দের ঘটনা উল্লেখ করেনি এবং বর্তমান ইহুদি তিন সময়ের প্রার্থনাকে সরাসরি সেই আয়াতের ব্যাখ্যা হিসেবেও নির্ধারণ করেনি।
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed font-semibold text-primary">
      তাই ঐতিহাসিক ঘটনাকে কুরআনের বক্তব্যের সঙ্গে সম্পর্কিত করে আলোচনা করা যেতে পারে, কিন্তু দুটিকে এক ও অভিন্ন বক্তব্য হিসেবে গুলিয়ে ফেলা যায় না।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 10: সালাত নষ্ট করার তাৎপর্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>সালাত নষ্ট করার সামগ্রিক তাৎপর্য</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা মারইয়াম ১৯:৫৮–৬০ একসঙ্গে পাঠ করলে ঐশী বাণীর এক অবিচ্ছেদ্য কার্যকারণ শৃঙ্খল উন্মোচিত হয়:
  </p>

  <!-- ৫ ধাপের রূপরেখা কার্ড -->
  <div class="space-y-3 my-6">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div class="space-y-1">
        <span class="text-xs font-mono font-bold text-primary uppercase">১. আদি আদর্শ</span>
        <h4 class="font-serif font-bold text-foreground text-base">আয়াত পাঠে ক্রন্দনরত অবস্থায় সিজদায় লুটিয়ে পড়া</h4>
      </div>
      <div class="text-right">
        <span class="text-lg font-arabic font-bold text-primary">خَرُّوا سُجَّدًا وَبُكِيًّا</span>
      </div>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div class="space-y-1">
        <span class="text-xs font-mono font-bold text-amber-500 uppercase">২. ঐতিহাসিক বিচ্যুতি</span>
        <h4 class="font-serif font-bold text-foreground text-base">সালাতের মূল উদ্দেশ্য নষ্ট করা</h4>
      </div>
      <div class="text-right">
        <span class="text-lg font-arabic font-bold text-amber-500">أَضَاعُوا الصَّلَاةَ</span>
      </div>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div class="space-y-1">
        <span class="text-xs font-mono font-bold text-destructive uppercase">৩. অধঃপতনের কারণ</span>
        <h4 class="font-serif font-bold text-foreground text-base">প্রবৃত্তি ও জৈবিক আকাঙ্ক্ষার অন্ধ অনুসরণ</h4>
      </div>
      <div class="text-right">
        <span class="text-lg font-arabic font-bold text-destructive">وَاتَّبَعُوا الشَّهَوَاتِ</span>
      </div>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div class="space-y-1">
        <span class="text-xs font-mono font-bold text-destructive uppercase">৪. অনিবার্য পরিণতি</span>
        <h4 class="font-serif font-bold text-foreground text-base">বিপথগামিতার প্রতিফল (গয়্য)-এর সম্মুখীন হওয়া</h4>
      </div>
      <div class="text-right">
        <span class="text-lg font-arabic font-bold text-destructive">فَسَوْفَ يَلْقَوْنَ غَيًّا</span>
      </div>
    </div>

    <div class="p-4 rounded-xl border-2 border-emerald-500/40 bg-emerald-500/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div class="space-y-1">
        <span class="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase">৫. চিরন্তন মুক্তির পথ</span>
        <h4 class="font-serif font-bold text-foreground text-base">তওবা, দৃঢ় ঈমান এবং বাস্তবমুখী সৎকর্ম</h4>
      </div>
      <div class="text-right">
        <span class="text-lg font-arabic font-bold text-emerald-600 dark:text-emerald-400">إِلَّا مَن تَابَ وَآمَنَ وَعَمِلَ صَالِحًا</span>
      </div>
    </div>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-secondary/40 border border-primary/20 space-y-4">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      এই ধারাবাহিকতায় কুরআন যে বিষয়টি স্পষ্ট করে তা হলো: <strong>সালাতের সঙ্গে মানুষের জীবনাচরণ এবং প্রবৃত্তির অনুসরণের সরাসরি সংঘাত রয়েছে।</strong>
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      তাই ১৯:৫৯-এর <strong>أَضَاعُوا الصَّلَاةَ</strong> (<em>aḍā‘ū aṣ-ṣalāta</em>) কেবল কোনো একটি বাহ্যিক প্রার্থনাপদ্ধতি পরিত্যাগ করার সমার্থক নয়। আয়াতের ভাষা হলো “সালাতকে নষ্ট করা”, আর তার অব্যবহিত পরেই এসেছে “আকাঙ্ক্ষাগুলোর অনুসরণ”।
    </p>
  </div>

  <!-- সমাপ্তি কোট -->
  <blockquote class="p-6 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/10 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed my-6 shadow-xs">
    “কুরআনের নিজস্ব শব্দ ও বাক্য-সম্পর্কের আলোকে ১৯:৫৯-এর বক্তব্য তাই বাহ্যিক আচার কতবার সম্পন্ন করা হলো, তার চেয়ে বৃহত্তর একটি বিষয়কে সামনে রাখে: সালাতের সঙ্গে যে আনুগত্য, নৈতিকতা ও সঠিক পথের সম্পর্ক রয়েছে, সেটি হারিয়ে ফেলা।<br /><br />
    এবং এই কারণেই ১৯:৫৯-এর পরবর্তী আয়াত ১৯:৬০-এ ফিরে আসার পথ হিসেবে দ্ব্যর্থহীনভাবে উল্লেখ করে:<br />
    তওবা, ঈমান এবং সৎকর্ম।”
  </blockquote>
</section>
`.trim();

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
const sqlFilePath = path.resolve('scripts/insert_surah_19_59_salah_article.sql');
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
console.log('✅ scripts/insert_surah_19_59_salah_article.sql created successfully.');
console.log('🎉 Article publication complete!');

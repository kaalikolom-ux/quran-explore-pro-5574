import fs from 'fs';
import path from 'path';

const articleId = "b8c54120-7f28-4da6-9f43-123456789abc";
const articleSlug = "is-maidah-merely-a-dining-table-quran-5-112-114";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "মাইদা কি শুধু খাবারের দস্তরখান? সূরা আল-মায়িদা ৫:১১২–১১৪-এর আলোকে বিশ্লেষণ";
const titleEn = "Is Ma'idah Merely a Dining Table? A Quranic Linguistic Analysis of 5:112–114";

const excerptBn = "কুরআনে বর্ণিত ঈসা (আ.)-এর হাওয়ারিয়্যুনদের আসমান থেকে ‘মাইদা’ নাযিলের আবেদন—এটি কি কেবল নিছক খাবারের দস্তরখান, নাকি খাদ্য, রিযিক, ঐশী নিদর্শন, জ্ঞান, অন্তরের প্রশান্তি ও সাক্ষ্যের এক সমন্বিত কুরআনিক ব্যবস্থা? সূরা আল-মায়িদা ৫:১১২–১১৪-এর ভাষাতাত্ত্বিক পাঠ।";
const excerptEn = "A deep linguistic inquiry by Alam M into Surah Al-Ma'idah 5:112–114, examining whether the heavenly Ma'idah was merely a spread of food or a profound synthesis of sustenance, divine signs, inner tranquility, and prophetic testimony.";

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
  "মাইদা",
  "সূরা আল-মায়িদা",
  "৫:১১২-১১৪",
  "ঈসা (আ.)",
  "শব্দতত্ত্ব",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনে ঈসা (আ.)-এর অনুসারীদের একটি বিশেষ আবেদন উল্লেখ করা হয়েছে। তারা আল্লাহর কাছে আকাশ থেকে একটি ‘মাইদা’ নাযিল করার কথা বলেছিল। প্রচলিত অনুবাদ ও ব্যাখ্যায় মাইদা বলতে সাধারণত খাবারে সাজানো একটি টেবিল বা দস্তরখান বোঝানো হয়। কিন্তু কুরআনের সংশ্লিষ্ট আয়াতগুলো পাশাপাশি পড়লে বিষয়টি শুধু একটি খাবারের টেবিলের মধ্যে সীমাবদ্ধ থাকে কি না, সে প্রশ্নটি অনিবার্যভাবে সামনে আসে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  ঘটনাটি শুরু হয় সূরা আল-মায়িদার ১১২ নম্বর আয়াতে, যেখানে ঈসা (আ.)-এর হাওয়ারিয়্যুনরা আল্লাহর শক্তিমত্তা ও আসমানি অনুগ্রহের সরাসরি নিদর্শন প্রত্যক্ষ করার আবেদন নিয়ে উপস্থিত হয়।
</p>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: সূরা আল-মায়িদা ৫:১১২ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>সূরা আল-মায়িদা ৫:১১২ — আবেদনের সূচনা</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৫:১১২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-মায়িদা (৫:১১২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِذْ قَالَ الْحَوَارِيُّونَ يَا عِيسَى ابْنَ مَرْيَمَ هَلْ يَسْتَطِيعُ رَبُّكَ أَن يُنَزِّلَ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ ۖ قَالَ اتَّقُوا اللَّهَ إِن كُنتُم مُّؤْمِنِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Idh qālal-ḥawāriyyūna yā ʿīsabna maryama hal yastaṭīʿu rabbuka an yunazzila ʿalaynā māʾidatan minas-samāʾ. Qāla ittaqūllāha in kuntum muʾminīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> যখন হাওয়ারিয়্যুনরা বলল, “হে মারইয়ামের পুত্র ঈসা, তোমার রব কি আমাদের ওপর আসমান থেকে একটি মাইদা নাযিল করতে সক্ষম?” তিনি বললেন, “তোমরা আল্লাহ-সচেতন হও, যদি তোমরা বিশ্বাসী হয়ে থাকো।”
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-primary bg-primary/5">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      এখানে লক্ষণীয় বিষয় হলো, তাদের আবেদনের কেন্দ্রবিন্দুতে রয়েছে <strong>مَائِدَةً (মায়িদাতান)</strong>। তারা আসমান থেকে একটি <em>মাইদা</em> চেয়েছিল।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: মাইদা শব্দটি কী বোঝায়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>মাইদা শব্দটি কী বোঝায়?</span>
    </h2>
  </div>

  <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-3">
    <div class="text-xl font-arabic font-bold text-primary">مَائِدَة (মায়িদাহ) — মূলধাতু ও কুরআনিক প্রেক্ষাপট</div>
    <span class="inline-block px-2.5 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: م-ي-د (মা-ই-দ)</span>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>مَائِدَة (মায়িদাহ)</strong> শব্দটির মূল নিয়ে আরবি ভাষাতাত্ত্বিক আলোচনায় <strong>م-ي-د</strong> ধাতুর সঙ্গে সম্পর্ক উল্লেখ করা হয়। তবে এখানে একটি অত্যন্ত গুরুত্বপূর্ণ বিষয় হলো, কুরআনে ব্যবহৃত <strong>مَائِدَة</strong>-এর অর্থ নির্ধারণ করতে শুধু একটি সম্ভাব্য ধাতুগত ব্যুৎপত্তির ওপর নির্ভর করা যথেষ্ট নয়।
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    শব্দটি সমগ্র কুরআনে মাত্র দুইবার এসেছে এবং অর্থ নির্ধারণের প্রধান উপায় হলো তার বাক্যগত ও প্রসঙ্গগত প্রত্যক্ষ ব্যবহার:
  </p>

  <!-- কুরআনিক উপস্থিতির গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
    <div class="p-4 rounded-xl border border-primary/20 bg-secondary/50 text-center space-y-1">
      <span class="text-xs font-mono font-bold text-primary uppercase">১. সূরা আল-মায়িদা ৫:১১২</span>
      <p class="text-xl font-arabic font-bold text-foreground">مَائِدَةً مِّنَ السَّمَاءِ</p>
      <p class="text-sm font-serif text-muted-foreground">হাওয়ারিয়্যুনদের প্রাথমিক আবেদন</p>
    </div>

    <div class="p-4 rounded-xl border border-primary/20 bg-secondary/50 text-center space-y-1">
      <span class="text-xs font-mono font-bold text-primary uppercase">২. সূরা আল-মায়িদা ৫:১১৪</span>
      <p class="text-xl font-arabic font-bold text-foreground">مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا</p>
      <p class="text-sm font-serif text-muted-foreground">ঈসা (আ.)-এর দোয়া ও নিদর্শনের স্বীকৃতি</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অতএব, শব্দটির কুরআনিক অর্থ নির্ণয়ের ক্ষেত্রে এই দুই আয়াতই মূল প্রত্যক্ষ প্রমাণ। এখানে প্রচলিত অর্থটি হলো খাবার পরিবেশনের জন্য ব্যবহৃত একটি ব্যবস্থা বা টেবিল। কিন্তু কুরআনের বক্তব্য লক্ষ্য করলে দেখা যায়, হাওয়ারিয়্যুনরা শুধু খাবারের আকাঙ্ক্ষা প্রকাশ করেনি।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: তাদের প্রকৃত আবেদন কী ছিল? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>তাদের প্রকৃত আবেদন কী ছিল?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    পরের আয়াতটি বিষয়টিকে আরও দ্ব্যর্থহীনভাবে পরিষ্কার করে:
  </p>

  <!-- আয়াত কার্ড ৫:১১৩ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-মায়িদা (৫:১১৩)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      قَالُوا نُرِيدُ أَن نَّأْكُلَ مِنْهَا وَتَطْمَئِنَّ قُلُوبُنَا وَنَعْلَمَ أَن قَدْ صَدَقْتَنَا وَنَكُونَ عَلَيْهَا مِنَ الشَّاهِدِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Qālū nurīdu an naʾkula minhā wa-taṭmaʾinna qulūbunā wa-naʿlama an qad ṣadaqtanā wa-nakūna ʿalayhā minash-shāhidīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> তারা বলল, “আমরা তা থেকে খেতে চাই, আমাদের অন্তরসমূহ প্রশান্ত হোক, আমরা জানতে পারি যে তুমি আমাদের সত্য বলেছ এবং আমরা তার ওপর সাক্ষীদের অন্তর্ভুক্ত হতে পারি।”
      </p>
    </div>
  </div>

  <!-- আবেদনের ৫টি স্তর (৫ কলাম/গ্রিড কার্ড) -->
  <div class="my-6 space-y-3">
    <h3 class="text-lg font-semibold font-serif text-foreground">হাওয়ারিয়্যুনদের বক্তব্যের বহুমাত্রিক স্তর:</h3>
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <div class="p-3 rounded-xl border border-border/80 bg-card/60 text-center space-y-1">
        <span class="font-arabic font-bold text-primary text-lg block">نَأْكُلَ</span>
        <span class="text-xs font-mono text-muted-foreground block">(naʾkula)</span>
        <span class="text-sm font-serif text-foreground/90">আমরা খাই</span>
      </div>

      <div class="p-3 rounded-xl border border-border/80 bg-card/60 text-center space-y-1">
        <span class="font-arabic font-bold text-primary text-lg block">تَطْمَئِنَّ</span>
        <span class="text-xs font-mono text-muted-foreground block">(taṭmaʾinna)</span>
        <span class="text-sm font-serif text-foreground/90">প্রশান্ত/স্থির হয়</span>
      </div>

      <div class="p-3 rounded-xl border border-border/80 bg-card/60 text-center space-y-1">
        <span class="font-arabic font-bold text-primary text-lg block">قُلُوبُنَا</span>
        <span class="text-xs font-mono text-muted-foreground block">(qulūbunā)</span>
        <span class="text-sm font-serif text-foreground/90">আমাদের অন্তর</span>
      </div>

      <div class="p-3 rounded-xl border border-border/80 bg-card/60 text-center space-y-1">
        <span class="font-arabic font-bold text-primary text-lg block">نَعْلَمَ</span>
        <span class="text-xs font-mono text-muted-foreground block">(naʿlama)</span>
        <span class="text-sm font-serif text-foreground/90">আমরা জানি</span>
      </div>

      <div class="p-3 rounded-xl border border-border/80 bg-card/60 text-center space-y-1">
        <span class="font-arabic font-bold text-primary text-lg block">صَدَقْتَنَا</span>
        <span class="text-xs font-mono text-muted-foreground block">(ṣadaqtanā)</span>
        <span class="text-sm font-serif text-foreground/90">সত্য বলেছ</span>
      </div>

      <div class="p-3 rounded-xl border border-border/80 bg-card/60 text-center space-y-1">
        <span class="font-arabic font-bold text-primary text-lg block">الشَّاهِدِينَ</span>
        <span class="text-xs font-mono text-muted-foreground block">(ash-shāhidīn)</span>
        <span class="text-sm font-serif text-foreground/90">সাক্ষীগণ</span>
      </div>
    </div>
  </div>

  <div class="p-5 rounded-2xl border-l-4 border-primary bg-primary/5 space-y-3">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      অর্থাৎ তাদের বক্তব্যে খাবারের বিষয়টি অবশ্যই আছে। তারা স্পষ্টভাবেই বলেছে:
    </p>
    <div class="text-center py-1">
      <span class="text-xl font-arabic font-bold text-primary">أَن نَّأْكُلَ مِنْهَا (আন না'কুলা মিনহা)</span> — <span class="font-serif font-medium">“আমরা তা থেকে খেতে চাই।”</span>
    </div>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      সুতরাং <em>মাইদা</em>-কে সম্পূর্ণভাবে খাদ্যের সঙ্গে সম্পর্কহীন কোনো বিমূর্ত ধারণা হিসেবে গ্রহণ করা এই আয়াতের সরাসরি বক্তব্যের সঙ্গে সামঞ্জস্যপূর্ণ হবে না।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      কিন্তু একই সঙ্গে এটাও স্পষ্ট যে তাদের আকাঙ্ক্ষা কেবল খাবার পাওয়ার জৈবিক চাহিদায় সীমাবদ্ধ ছিল না। তারা চেয়েছিল তাদের অন্তর প্রশান্ত হোক, তারা জানতে পারুক ঈসা (আ.) তাদের সত্য বলেছেন এবং তারা এর প্রত্যক্ষ সাক্ষী হতে পারে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: ‘আয়াত’ শব্দটির উপস্থিতি -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>‘আয়াত’ ও ‘ঈদ’ শব্দটির উপস্থিতি</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এরপর তাদের আবেদনের আরেকটি অত্যন্ত তাৎপর্যপূর্ণ অংশ আসে:
  </p>

  <!-- আয়াত কার্ড ৫:১১৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-মায়িদা (৫:১১৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      قَالَ عِيسَى ابْنُ مَرْيَمَ اللَّهُمَّ رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا لِّأَوَّلِنَا وَآخِرِنَا وَآيَةً مِّنكَ ۖ وَارْزُقْنَا وَأَنتَ خَيْرُ الرَّازِقِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Qāla ʿīsabnu maryamallāhumma rabbanā anzil ʿalaynā māʾidatan minas-samāʾi takūnu lanā ʿīdan li-awwalinā wa-ākhirinā wa-āyatan minka, warzuqnā wa-anta khayrur-rāziqīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> মারইয়ামের পুত্র ঈসা বলল, “হে আল্লাহ, আমাদের রব, আমাদের ওপর আসমান থেকে একটি মাইদা নাযিল কর, যা আমাদের প্রথম ও পরবর্তীদের জন্য একটি উপলক্ষ হবে এবং তোমার পক্ষ থেকে একটি নিদর্শন হবে। আর আমাদের রিযিক দাও। তুমি সর্বোত্তম রিযিকদাতা।”
      </p>
    </div>
  </div>

  <!-- ৩টি ধারণার সমন্বিত কলাম -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="text-lg font-arabic font-bold text-primary">مَائِدَةً (māʾidatan)</div>
      <span class="text-xs font-mono text-muted-foreground">উপাদান</span>
      <p class="text-sm font-serif text-foreground/90">আসমান থেকে প্রেরিত বিশেষ ব্যবস্থা</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="text-lg font-arabic font-bold text-primary">عِيدًا (ʿīdan)</div>
      <span class="text-xs font-mono text-muted-foreground">ঐতিহাসিক ব্যাপ্তি</span>
      <p class="text-sm font-serif text-foreground/90">প্রথম ও পরবর্তীদের জন্য পুনরাবর্তিত স্মরণোৎসব</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2 text-center">
      <div class="text-lg font-arabic font-bold text-primary">آيَةً مِّنكَ (āyatan minka)</div>
      <span class="text-xs font-mono text-muted-foreground">আধ্যাত্মিক উদ্দেশ্য</span>
      <p class="text-sm font-serif text-foreground/90">আল্লাহর পক্ষ থেকে প্রত্যক্ষ প্রমাণ ও নিদর্শন</p>
    </div>
  </div>

  <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-3">
    <div class="font-bold font-serif text-foreground text-base">আয়াহ (آيَة) শব্দের গভীরতা:</div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এর মূল ধাতু <strong>أ-ي-ي (আ-ই-ই)</strong> বলে আরবি শব্দতত্ত্বে আলোচনা করা হয়। কুরআনে <em>আয়াত</em> সাধারণত এমন কোনো চিহ্ন, নিদর্শন বা অকাট্য প্রমাণকে বোঝায় যার মাধ্যমে কোনো অদৃশ্য বা গভীর সত্য প্রত্যক্ষভাবে শনাক্ত ও উপলব্ধি হয়।
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed font-medium text-primary">
      এখানে ঈসা (আ.)-এর দোয়ায় মাইদাটি কেবল খাদ্য নয়, বরং “তোমার পক্ষ থেকে একটি নিদর্শন” (آيَةً مِّنكَ) হিসেবে প্রার্থিত হয়েছে। অর্থাৎ মাইদার সঙ্গে খাদ্যের সম্পর্ক থাকলেও ঘটনাটির উদ্দেশ্য কেবল উদরপূর্তি নয়; খাদ্যগ্রহণের সঙ্গে যুক্ত হয়েছে গভীর আধ্যাত্মিক উপলব্ধি, অন্তরের স্থিরতা, সত্যের জ্ঞান এবং অকাট্য সাক্ষ্য।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: ‘রিযিক’ও একই আয়াতে -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>‘রিযিক’ও একই আয়াতে</span>
    </h2>
  </div>

  <div class="text-center py-2">
    <span class="text-2xl font-arabic font-bold text-primary">وَارْزُقْنَا وَأَنتَ خَيْرُ الرَّازِقِينَ</span>
    <span class="block text-sm font-sans text-muted-foreground italic mt-1">(warzuqnā wa-anta khayrur-rāziqīn)</span>
    <span class="block text-lg font-serif text-foreground font-semibold mt-1">“আর আমাদের রিযিক দাও। তুমি সর্বোত্তম রিযিকদাতা।”</span>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">رَزَقَ (razaqa) — মূল: ر-ز-ق (রা-যা-ক্ব)</div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এই ধাতুর মৌলিক অর্থের মধ্যে রয়েছে কাউকে কোনো উপকরণ, প্রাপ্তি বা জীবনধারণের প্রয়োজনীয় বস্তু প্রদান করা। কুরআনে <em>রিযিক</em> কেবল একটি নির্দিষ্ট খাদ্যবস্তুর নাম নয়; এতে বস্তুগত ও অবস্তুগত উভয় প্রাপ্তির বিস্তৃত ধারণা নিহিত।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">খাদ্যের বাস্তব উপস্থিতি</div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        কিন্তু এই আয়াতে খাদ্যের প্রসঙ্গ অস্বীকার করার কোনো সুযোগ নেই। কারণ ঠিক আগের আয়াতেই তারা সুস্পষ্টভাবে উচ্চারণ করেছে: <strong>أَن نَّأْكُلَ مِنْهَا</strong> (“আমরা তা থেকে খেতে চাই”)। অতএব, কুরআনের অভ্যন্তরীণ পাঠ অনুযায়ী খাদ্যের উপাদানটি এখানে অত্যন্ত বাস্তব এবং সরাসরি উপস্থিত।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: তাহলে ‘মাইদা’ কি শুধু একটি খাবারের টেবিল? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>তাহলে ‘মাইদা’ কি শুধু একটি খাবারের টেবিল?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের এই তিনটি আয়াত (৫:১১২, ৫:১১৩, ৫:১১৪) একত্রে পড়লে একটি পরিপূর্ণ ও ভারসাম্যপূর্ণ চিত্র পাওয়া যায়:
  </p>

  <!-- ৬টি অনস্বীকার্য সত্যের তালিকা -->
  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2 my-4">
    <ul class="list-disc list-inside space-y-2 text-base font-serif text-foreground/90 pl-2">
      <li>হাওয়ারিয়্যুনরা একটি <strong>মাইদা</strong> চেয়েছিল।</li>
      <li>তারা স্পষ্টভাবে বলেছিল, তারা <strong>তা থেকে খেতে চায়</strong>।</li>
      <li>তারা চেয়েছিল তাদের <strong>অন্তর প্রশান্ত ও সুদৃঢ় হোক</strong>।</li>
      <li>তারা চেয়েছিল তারা <strong>জানতে পারে যে ঈসা (আ.) তাদের সত্য বলেছেন</strong>।</li>
      <li>তারা চেয়েছিল তারা সেই সত্যের ওপর <strong>সাক্ষীদের অন্তর্ভুক্ত হতে পারে</strong>।</li>
      <li>ঈসা (আ.)-এর দোয়ায় মাইদাটিকে বলা হয়েছে <strong>আল্লাহর পক্ষ থেকে একটি নিদর্শন (আয়াত)</strong>।</li>
      <li>এবং একই সঙ্গে <strong>রিযিকের</strong> কথাও ঘোষণা করা হয়েছে।</li>
    </ul>
  </div>

  <div class="p-5 rounded-2xl border-2 border-primary/30 bg-primary/5 space-y-3">
    <h3 class="font-bold font-serif text-foreground text-base">দুই প্রান্তিকতার মধ্যে ভারসাম্য:</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base font-serif">
      <div class="p-3 rounded-xl bg-card border border-destructive/30 space-y-1">
        <span class="font-bold text-destructive">❌ সংকীর্ণ দৃষ্টিভঙ্গি:</span>
        <p class="text-foreground/90">কুরআনের বক্তব্য উপেক্ষা করে মাইদাকে নিছক সাধারণ “খাবারের টেবিল” বানিয়ে দেওয়া, যা ঘটনাটির আধ্যাত্মিক উদ্দেশ্যকে আড়াল করে।</p>
      </div>

      <div class="p-3 rounded-xl bg-card border border-destructive/30 space-y-1">
        <span class="font-bold text-destructive">❌ অতি-রূপক দৃষ্টিভঙ্গি:</span>
        <p class="text-foreground/90">খাদ্যের স্পষ্ট উল্লেখ থাকা সত্ত্বেও মাইদাকে সম্পূর্ণ শরীরহীন বিমূর্ত “তথ্যসারণি বা জ্ঞানব্যবস্থা” বলে দাবি করা, যা সরাসরি কুরআনিক প্রমাণের পরিপন্থী।</p>
      </div>
    </div>
    <p class="text-base font-serif text-foreground/90 pt-1 text-center font-medium">
      কুরআনের নিজস্ব বয়ান এই দুই প্রান্তিকতার ঊর্ধ্বে—এটি একই সঙ্গে বাস্তব খাদ্য এবং সত্যের এক চিরভাস্বর ঐশী নিদর্শন।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: আকাশ থেকে নাযিল হওয়ার বিষয়টি -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>আকাশ থেকে নাযিল হওয়ার বিষয়টি</span>
    </h2>
  </div>

  <div class="text-center py-2">
    <span class="text-2xl font-arabic font-bold text-primary">أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ</span>
    <span class="block text-sm font-sans text-muted-foreground italic mt-1">(Anzil ʿalaynā māʾidatan minas-samāʾ)</span>
    <span class="block text-lg font-serif text-foreground font-semibold mt-1">“আমাদের ওপর আসমান থেকে একটি মাইদা নাযিল কর”</span>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">أَنزِلْ (anzil) — মূল: ن-ز-ل (নূন-যাল-লাম)</div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        এই ধাতুর কেন্দ্রীয় ধারণার মধ্যে রয়েছে উপর থেকে নিচে আসা, অবতরণ বা নাযিল হওয়া। কুরআনে <strong>نَزَّلَ</strong> এবং <strong>أَنزَلَ</strong>-এর রূপ বিভিন্ন ঐশী অবতরণের প্রসঙ্গে ব্যবহৃত হয়েছে।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">مِنَ السَّمَاءِ (minas-samāʾ)</div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        “আসমান থেকে” — কথাটি দ্ব্যর্থহীন। অতএব, ঘটনাটিকে নিছক মানুষের তৈরি কোনো পার্থিব তথ্য-সারণি বা সামাজিক আয়োজন হিসেবে রূপান্তর করার কোনো ভাষাগত বা প্রাসঙ্গিক ভিত্তি এই আয়াতগুলোতে নেই।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: কুরআনের বক্তব্য কোথায় শেষ হয়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>কুরআনের বক্তব্য কোথায় শেষ হয়?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানেই গবেষণার একটি অত্যন্ত গুরুত্বপূর্ণ পদ্ধতিগত সীমারেখা টানা প্রয়োজন:
  </p>

  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      কুরআন আমাদের জানায়: হাওয়ারিয়্যুনরা মাইদা চেয়েছিল। তারা তা থেকে খেতে চেয়েছিল। তারা এটিকে আল্লাহর পক্ষ থেকে একটি নিদর্শন হিসেবে দেখতে চেয়েছিল। তারা অন্তরের প্রশান্তি, সত্যের জ্ঞান এবং সাক্ষ্য লাভের কথাও বলেছিল।
    </p>
    <div class="p-4 rounded-xl bg-secondary/50 border-l-4 border-amber-500 text-foreground/90 text-base font-serif">
      <strong>কিন্তু কুরআন যা বলেনি:</strong> কুরআন মাইদার ওপর কী কী খাবার ছিল, খাবারের সংখ্যা বা পদ কত ছিল, মাছ ছিল কি রুটি ছিল, কীভাবে তা রান্না হয়েছিল, কীভাবে তা সংরক্ষিত হয়েছিল—ইত্যাদি অপ্রয়োজনীয় দৃশ্যকল্পের বিস্তারিত বিবরণ কুরআন দেয় না।
    </div>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      তাই এসব বিষয়ে সুনির্দিষ্ট কাল্পনিক চিত্র তৈরির জন্য কুরআনের বাইরে অতিরিক্ত বর্ণনার ওপর নির্ভর করতে হয়, যা ঐশী বাণীর মূল লক্ষ্যের সঙ্গে সম্পর্কিত নয়।
    </p>
  </div>

  <!-- ৬টি প্রধান শব্দের সমন্বিত ব্যাজ -->
  <div class="my-6 space-y-3">
    <h3 class="text-lg font-semibold font-serif text-foreground">কুরআনের নিজস্ব ৬টি মূল নির্দেশক শব্দ:</h3>
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="font-arabic font-bold text-primary text-lg block">مَائِدَة</span>
        <span class="text-xs text-muted-foreground">মাইদা</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="font-arabic font-bold text-primary text-lg block">نَأْكُلَ</span>
        <span class="text-xs text-muted-foreground">আমরা খাই</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="font-arabic font-bold text-primary text-lg block">تَطْمَئِنَّ</span>
        <span class="text-xs text-muted-foreground">প্রশান্ত হয়</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="font-arabic font-bold text-primary text-lg block">نَعْلَمَ</span>
        <span class="text-xs font-muted-foreground">আমরা জানতে পারি</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="font-arabic font-bold text-primary text-lg block">آيَةً</span>
        <span class="text-xs text-muted-foreground">নিদর্শন</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="font-arabic font-bold text-primary text-lg block">ارْزُقْنَا</span>
        <span class="text-xs text-muted-foreground">রিযিক দাও</span>
      </div>
    </div>
  </div>

  <blockquote class="p-6 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/10 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed my-6 shadow-xs text-center">
    “কুরআনের বক্তব্যের পরিধি যতটুকু, ঠিক ততটুকুই গ্রহণ করা নিরাপদ। মাইদা যে তাদের জন্য খাদ্যগ্রহণের সঙ্গে সম্পর্কিত ছিল, তা আয়াত নিজেই দ্ব্যর্থহীনভাবে বলে। একই সঙ্গে সেটি তাদের কাছে আল্লাহর পক্ষ থেকে একটি ‘নিদর্শন’ হওয়ার সুউচ্চ প্রত্যাশাও বহন করেছিল।<br /><br />
    তাই প্রশ্নটি কেবল ‘মাইদা কি একটি খাবারের টেবিল?’ নয়—বরং কুরআনের বর্ণনায় মাইদা কীভাবে খাদ্য, রিযিক, নিদর্শন, জ্ঞান, অন্তরের প্রশান্তি এবং সাক্ষ্যের সঙ্গে একই ঘটনার মধ্যে একীভূত হয়েছে, সেটিই শব্দটির প্রকৃত কুরআনিক প্রেক্ষাপট বোঝার মূল মানদণ্ড।”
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
const sqlFilePath = path.resolve('scripts/insert_surah_5_112_maidah_article.sql');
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
console.log('✅ scripts/insert_surah_5_112_maidah_article.sql created successfully.');
console.log('🎉 Article publication complete!');

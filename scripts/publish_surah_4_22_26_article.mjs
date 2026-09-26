import fs from 'fs';
import path from 'path';

const articleId = "e7b93150-a335-4f76-88a2-f6789b142026";
const articleSlug = "surah-an-nisa-22-26-beyond-conventional-translations";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "সূরা আন-নিসা ২২–২৬: প্রচলিত অনুবাদের বাইরে কিছু প্রশ্ন";
const titleEn = "Surah An-Nisa 22–26: Questions Beyond Conventional Translations";

const excerptBn = "সূরা আন-নিসার ২২ থেকে ২৬ নম্বর আয়াত নারীদের সঙ্গে সম্পর্ক, বিবাহ ও পারিবারিক বিধান নিয়ে যে মৌলিক প্রশ্নগুলোর সামনে দাঁড় করায়—মূল আরবি শব্দতত্ত্ব, সামাজিক প্রথা এবং কুরআনিক সামগ্রিক বক্তব্যের আলোকে আলম এম.-এর এক গভীর গবেষণা।";
const excerptEn = "A deep linguistic and structural examination of Surah An-Nisa verses 22–26 by Alam M, investigating prohibited relationships, guardianship, mutual consent, and questions beyond traditional translations.";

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
  "সূরা আন-নিসা",
  "২২-২৬",
  "শব্দতত্ত্ব",
  "পারিবারিক বিধান",
  "বিবাহ",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কোনো প্রশ্ন যদি শত শত বছর ধরে করা না হয়, তাতে প্রশ্নটির সত্যতা নষ্ট হয়ে যায় না। বরং কখনো কখনো সময়ের সঙ্গে সঙ্গে প্রশ্নটি ধুলোর নিচে চাপা পড়ে যায়, আর সেই ধুলোকেই আমরা একসময় সত্য বলে ধরে নিই।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  সূরা আন-নিসার ২২ থেকে ২৬ নম্বর আয়াত এমনই কিছু প্রশ্নের সামনে দাঁড় করায়। বিশেষ করে নারীদের সঙ্গে সম্পর্ক, বিবাহ এবং পারিবারিক বিধান নিয়ে এই আয়াতগুলো দীর্ঘকাল ধরে যে অর্থে অনুবাদ ও ব্যাখ্যা করা হয়েছে, তার পাশাপাশি আরবি শব্দগুলোর মূল অর্থ এবং আয়াতগুলোর সামগ্রিক বক্তব্যও নতুন করে দেখার প্রয়োজন রয়েছে।
</p>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: ২২ নম্বর আয়াত -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>পূর্বপুরুষের অনুসরণ নাকি একটি পুরোনো প্রথার অবসান?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা আন-নিসার ২২ নম্বর আয়াতে বলা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ২২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:২২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَنكِحُوا مَا نَكَحَ آبَاؤُكُم مِّنَ النِّسَاءِ إِلَّا مَا قَدْ سَلَفَ ۚ إِنَّهُ كَانَ فَاحِشَةً وَمَقْتًا وَسَاءَ سَبِيلًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Yā ayyuhalladhīna āmanū lā tankiḥū mā nakaḥa ābā’ukum mina an-nisā’i illā mā qad salaf. Innahū kāna fāḥishatan wa-maqtan wa-sā’a sabīlā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> হে বিশ্বাসীগণ, তোমাদের পিতৃগণ যে নারীদের সঙ্গে সম্পর্ক স্থাপন করেছিল, তোমরা তাদের সঙ্গে সম্পর্ক স্থাপন করো না, যা পূর্বে হয়ে গেছে তা ব্যতীত। নিশ্চয়ই এটি ছিল অশ্লীলতা, ঘৃণ্যতা এবং একটি মন্দ পথ।
      </p>
    </div>
  </div>

  <!-- শব্দতাত্ত্বিক বিশ্লেষণ গ্রিড (Columns) -->
  <div class="my-6 space-y-3">
    <h3 class="text-lg font-semibold font-serif text-foreground">মূল শব্দতাত্ত্বিক বিশ্লেষণ (Lexical Breakdown):</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">آبَاؤُكُمْ (ābā’ukum)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: أ ب (a-ba)</span>
        <p class="text-sm font-serif text-foreground/90">প্রচলিত অর্থ পিতা, কিন্তু শব্দটির মধ্যে সম্মানিত বা পূর্ববর্তী প্রজন্মের ধারণাও যুক্ত হয়ে থাকে।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">سَلَف (salaf)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: س ل ف (sa-la-fa)</span>
        <p class="text-sm font-serif text-foreground/90">পূর্বে চলে যাওয়া, অতীত হওয়া বা পূর্ববর্তী হওয়ার অর্থ প্রকাশ করে।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">فَاحِشَة (fāḥishah)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ف ح ش (fa-ḥa-sha)</span>
        <p class="text-sm font-serif text-foreground/90">নির্ধারিত সীমা অতিক্রম করা, নির্লজ্জতা, অশ্লীলতা বা স্পষ্ট সীমালঙ্ঘন।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">مَقْت (maqt)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: م ق ت (ma-qa-ta)</span>
        <p class="text-sm font-serif text-foreground/90">প্রবল ঘৃণা, জঘন্যতা বা অত্যন্ত নিন্দনীয় কোনো বিষয়।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">سَبِيل (sabīl)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: س ب ل (sa-bi-la)</span>
        <p class="text-sm font-serif text-foreground/90">চলার পথ, পদ্ধতি বা কোনো সামাজিক প্রথাগত ধারা।</p>
      </div>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-amber-500 bg-amber-500/10 space-y-2">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      এই শব্দগুলোর সমন্বয়ে আয়াতটি এমন একটি সম্পর্ক বা প্রথার কথা সামনে আনে, যা পূর্ববর্তী সমাজে প্রচলিত ছিল এবং কুরআন সেটিকে <strong>ফাহিশাহ (fāḥishah)</strong>, <strong>মাকত (maqt)</strong> এবং <strong>সাঈয়া সাবিল (sayyi’a sabīl)</strong> হিসেবে চিহ্নিত করছে।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      অর্থাৎ, এখানে শুধু একটি ব্যক্তিগত সম্পর্ক নিষিদ্ধ করার বিষয় নয়; বরং একটি পূর্ববর্তী সামাজিক প্রথার বিরুদ্ধে অবস্থানও দৃশ্যমান।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: ২৩ নম্বর আয়াত -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২৩ নম্বর আয়াত: সম্পর্কের সীমারেখা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এর পরের আয়াতে নিষিদ্ধ সম্পর্কগুলোর একটি বিস্তৃত তালিকা দেওয়া হয়েছে:
  </p>

  <!-- আয়াত কার্ড ২৩ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:২৩)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      حُرِّمَتْ عَلَيْكُمْ أُمَّهَاتُكُمْ وَبَنَاتُكُمْ وَأَخَوَاتُكُمْ وَعَمَّاتُكُمْ وَخَالَاتُكُمْ وَبَنَاتُ الْأَخِ وَبَنَاتُ الْأُخْتِ وَأُمَّهَاتُكُمُ اللَّاتِي أَرْضَعْنَكُمْ وَأَخَوَاتُكُم مِّنَ الرَّضَاعَةِ وَأُمَّهَاتُ نِسَائِكُمْ وَرَبَائِبُكُمُ اللَّاتِي فِي حُجُورِكُم مِّن نِّسَائِكُمُ اللَّاتِي دَخَلْتُم بِهِنَّ فَإِن لَّمْ تَكُونُوا دَخَلْتُم بِهِنَّ فَلَا جُنَاحَ عَلَيْكُمْ وَحَلَائِلُ أَبْنَائِكُمُ الَّذِينَ مِنْ أَصْلَابِكُمْ وَأَن تَجْمَعُوا بَيْنَ الْأُخْتَيْنِ إِلَّا مَا قَدْ سَلَفَ ۗ إِنَّ اللَّهَ كَانَ غَفُورًا رَّحِيمًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Ḥurrimat ʿalaykum ummahātukum wa-banātukum wa-akhawātukum wa-ʿammātukum wa-khālātukum wa-banātu al-akhī wa-banātu al-ukhti wa-ummahātukum allātī arḍaʿnakum wa-akhawātukum mina ar-raḍāʿati wa-ummahātu nisā’ikum wa-rabā’ibukumu allātī fī ḥujūrikum min nisā’ikum allātī dakhaltum bihinna fa-in lam takūnū dakhaltum bihinna fa-lā junāḥa ʿalaykum wa-ḥalā’ilu abnā’ikumu alladhīna min aṣlābikum wa-an tajmaʿū bayna al-ukhtayni illā mā qad salaf. Innallāha kāna ghafūran raḥīmā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> তোমাদের জন্য নিষিদ্ধ করা হয়েছে তোমাদের মায়েরা, তোমাদের কন্যারা, তোমাদের বোনেরা, তোমাদের ফুফুরা, তোমাদের খালারা, ভাইয়ের কন্যারা, বোনের কন্যারা, তোমাদের সেই মায়েরা যারা তোমাদের দুধ পান করিয়েছে, দুধ-সম্পর্কের বোনেরা, তোমাদের স্ত্রীদের মায়েরা এবং তোমাদের স্ত্রীদের সেই কন্যারা যারা তোমাদের তত্ত্বাবধানে রয়েছে, তোমাদের সেই নারীদের পক্ষ থেকে যাদের সঙ্গে তোমরা সম্পর্ক স্থাপন করেছ। আর যদি তাদের সঙ্গে সম্পর্ক স্থাপন না করে থাকো, তাহলে তোমাদের ওপর কোনো অপরাধ নেই। আর তোমাদের ঔরসজাত পুত্রদের স্ত্রীগণ এবং দুই বোনকে একত্র করাও নিষিদ্ধ। যা পূর্বে হয়ে গেছে তা ব্যতীত। নিশ্চয়ই আল্লাহ ক্ষমাশীল, পরম দয়ালু।
      </p>
    </div>
  </div>

  <!-- সম্পর্কের শ্রেণিবিন্যাস (কলাম কাঠামো) -->
  <div class="my-6 grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-3">
      <div class="font-bold font-serif text-primary text-base flex items-center gap-2">
        <span>১. রক্ত ও দুগ্ধ সম্পর্কীয় নিষেধাজ্ঞা</span>
      </div>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/90 pl-1">
        <li>মায়েরা (أُمَّهَاتُكُمْ) ও কন্যারা (بَنَاتُكُمْ)</li>
        <li>বোনেরা (أَخَوَاتُكُمْ)</li>
        <li>ফুফুরা (عَمَّاتُكُمْ) ও খালারা (خَالَاتُكُمْ)</li>
        <li>ভ্রাতুষ্পুত্রী ও ভাগিনীগণ (বংশের কন্যারা)</li>
        <li>দুগ্ধদানকারী মা ও দুধ-সম্পর্কের বোন</li>
      </ul>
    </div>

    <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-3">
      <div class="font-bold font-serif text-primary text-base flex items-center gap-2">
        <span>২. বৈবাহিক ও অভিভাবকত্ব সম্পর্কীয় নিষেধাজ্ঞা</span>
      </div>
      <ul class="list-disc list-inside space-y-1 text-sm sm:text-base font-serif text-foreground/90 pl-1">
        <li>স্ত্রীদের মায়েরা (শ্বাশুড়ি)</li>
        <li>তত্ত্বাবধানে থাকা সৎকন্যাগণ (শর্তসাপেক্ষ)</li>
        <li>ঔরসজাত পুত্রদের স্ত্রীগণ (পুত্রবধূ)</li>
        <li>একই সময়ে দুই বোনকে একত্র করা</li>
      </ul>
    </div>
  </div>

  <div class="space-y-4">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      এই আয়াতের একটি বিশেষ শব্দ হলো <strong>دَخَلْتُم بِهِنَّ</strong> (dakhaltum bihinna)।
    </p>

    <div class="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">دَخَلَ (dakhala) — মূল: د خ ل (da-kha-la)</div>
      <p class="text-base font-serif text-foreground/90">
        মৌলিক অর্থ প্রবেশ করা। স্ক্রিপ্টে এটিকে শারীরিক সম্পর্কের সংকীর্ণ অর্থের পরিবর্তে অভিভাবকত্বে নেওয়া বা কোনো আনুষ্ঠানিক সম্পর্কের মধ্যে প্রবেশ করার অর্থে বিবেচনা করা হয়েছে।
      </p>
    </div>

    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      এই জায়গাটিই অত্যন্ত গুরুত্বপূর্ণ, কারণ আয়াতের পরের অংশে একই শব্দ পুনরায় এসেছে:
    </p>

    <div class="p-4 rounded-xl bg-secondary/60 border-l-4 border-primary text-center">
      <p class="text-xl font-arabic text-primary font-bold">فَإِن لَّمْ تَكُونُوا دَخَلْتُم بِهِنَّ فَلَا جُنَاحَ عَلَيْكُمْ</p>
      <p class="text-sm font-sans text-muted-foreground italic mt-1">(fa-in lam takūnū dakhaltum bihinna fa-lā junāḥa ʿalaykum)</p>
      <p class="text-base font-serif text-foreground/90 mt-2 font-medium">
        অর্থাৎ, তাদের সঙ্গে সেই সম্পর্ক প্রতিষ্ঠিত না হলে সংশ্লিষ্ট কন্যাদের বিষয়ে কোনো অপরাধ নেই।
      </p>
    </div>
  </div>

  <!-- সাব-সেকশন: দুই বোনকে একত্র করা -->
  <div class="my-6 p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/40 space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground flex items-center gap-2">
      <span>দুই বোনকে একত্র করা</span>
    </h3>

    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      আয়াতের শেষদিকে বলা হয়েছে:
    </p>

    <div class="text-center py-2">
      <span class="text-2xl font-arabic font-bold text-primary">وَأَن تَجْمَعُوا بَيْنَ الْأُخْتَيْنِ</span>
      <span class="block text-sm font-sans text-muted-foreground italic mt-1">(wa-an tajmaʿū bayna al-ukhtayn)</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
      <div class="p-3 rounded-lg border border-border/70 bg-card/60 text-center">
        <span class="font-arabic font-bold text-primary text-lg block">تَجْمَعُوا</span>
        <span class="text-xs font-mono text-muted-foreground block">মূল: ج م ع</span>
        <span class="text-sm font-serif text-foreground/90">একত্র করা, সমবেত করা বা এক জায়গায় আনা</span>
      </div>
      <div class="p-3 rounded-lg border border-border/70 bg-card/60 text-center">
        <span class="font-arabic font-bold text-primary text-lg block">بَيْنَ</span>
        <span class="text-xs font-mono text-muted-foreground block">অর্থ</span>
        <span class="text-sm font-serif text-foreground/90">মধ্যে বা দুই পক্ষের মাঝখানে</span>
      </div>
      <div class="p-3 rounded-lg border border-border/70 bg-card/60 text-center">
        <span class="font-arabic font-bold text-primary text-lg block">الأُخْتَيْنِ</span>
        <span class="text-xs font-mono text-muted-foreground block">দ্বিবচন</span>
        <span class="text-sm font-serif text-foreground/90">দুই বোন</span>
      </div>
    </div>

    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      অর্থাৎ দুই বোনকে একই সঙ্গে একত্র করার বিষয়টি এখানে স্পষ্ট ভাষায় নিষিদ্ধ করা হয়েছে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: ২৪ নম্বর আয়াত -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২৪ নম্বর আয়াত: সম্পর্ক, সুরক্ষা ও প্রতিদান</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এরপর আয়াতটি বিশেষ পরিস্থিতিতে থাকা নারীদের প্রসঙ্গে যায়:
  </p>

  <!-- আয়াত কার্ড ২৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:২৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَالْمُحْصَنَاتُ مِنَ النِّسَاءِ إِلَّا مَا مَلَكَتْ أَيْمَانُكُمْ ۖ كِتَابَ اللَّهِ عَلَيْكُمْ ۚ وَأُحِلَّ لَكُم مَّا وَرَاءَ ذَٰلِكُمْ أَن تَبْتَغُوا بِأَمْوَالِكُم مُّحْصِنِينَ غَيْرَ مُسَافِحِينَ ۚ فَمَا اسْتَمْتَعْتُم بِهِ مِنْهُنَّ فَآتُوهُنَّ أُجُورَهُنَّ فَرِيضَةً ۚ وَلَا جُنَاحَ عَلَيْكُمْ فِيمَا تَرَاضَيْتُم بِهِ مِن بَعْدِ الْفَرِيضَةِ ۚ إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wal-muḥṣanātu mina an-nisā’i illā mā malakat aymānukum. Kitāballāhi ʿalaykum. Wa-uḥilla lakum mā warā’a dhālikum an tabtaghū bi-amwālikum muḥṣinīna ghayra musāfiḥīn. Fa-mā istamtaʿtum bihi minhunna fa-ātūhunna ujūrahunna farīḍah. Wa-lā junāḥa ʿalaykum fīmā tarāḍaytum bihi min baʿdi al-farīḍah. Innallāha kāna ʿalīman ḥakīmā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> নারীদের মধ্যে যারা সুরক্ষিত, তাদের ব্যাপারে বিধান রয়েছে, তোমাদের অধিকারাধীনদের ব্যতীত। এটি তোমাদের ওপর আল্লাহর বিধান। এগুলো ছাড়া অন্যদের তোমাদের জন্য বৈধ করা হয়েছে, তোমাদের সম্পদ দ্বারা তাদের অনুসন্ধান করার জন্য, পবিত্রতা রক্ষাকারী হিসেবে, অবাধ সম্পর্কে লিপ্ত না হয়ে। অতঃপর তাদের মধ্যে যাদের সঙ্গে তোমরা সম্পর্ক স্থাপন করো, তাদের নির্ধারিত প্রতিদান প্রদান করো। নির্ধারিত প্রতিদানের পর পারস্পরিক সম্মতিতে যা করো, তাতে তোমাদের কোনো অপরাধ নেই। নিশ্চয়ই আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়।
      </p>
    </div>
  </div>

  <!-- শব্দ বিশ্লেষণ গ্রিড -->
  <div class="my-6 space-y-3">
    <h3 class="text-lg font-semibold font-serif text-foreground">এখানে কয়েকটি শব্দ বিশেষভাবে লক্ষণীয়:</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">مُحْصَنَات (muḥṣanāt)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ح ص ن (ḥa-ṣa-na)</span>
        <p class="text-sm font-serif text-foreground/90">সুরক্ষা, দুর্গ, সংরক্ষণ ও নিরাপত্তার সুদৃঢ় ধারণা যুক্ত।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">أُجُور (ujūr)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: أ ج ر (a-ja-ra)</span>
        <p class="text-sm font-serif text-foreground/90">প্রতিদান, পারিতোষিক বা দায়িত্বের বিপরীতে অর্জিত পাওনা।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">فَرِيضَة (farīḍah)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ف ر ض (fa-ra-ḍa)</span>
        <p class="text-sm font-serif text-foreground/90">সুস্পষ্টভাবে নির্ধারিত করা বা আবশ্যিকভাবে স্থির করা।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
        <div class="text-lg font-arabic font-bold text-primary">تَرَاضَيْتُم (tarāḍaytum)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ر ض و (ra-ḍi-ya)</span>
        <p class="text-sm font-serif text-foreground/90">উভয় পক্ষের পরস্পর সন্তুষ্ট হওয়া বা দ্বিধাহীন সম্মতিতে পৌঁছানো।</p>
      </div>

      <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2 sm:col-span-2 lg:col-span-2">
        <div class="text-lg font-arabic font-bold text-primary">مُسَافِحِينَ (musāfiḥīn)</div>
        <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: س ف ح (sa-fa-ḥa)</span>
        <p class="text-sm font-serif text-foreground/90">এখানে এমন অবাধ সম্পর্কের ধারণা রয়েছে যা বৈধ, সামাজিক ও সুরক্ষিত বন্ধনের কাঠামোকে অতিক্রম করে অপব্যয় বা দায়িত্বহীনতায় রূপ নেয়।</p>
      </div>
    </div>
  </div>

  <div class="p-5 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
    <h4 class="font-bold font-serif text-foreground text-base">এই আয়াতের কেন্দ্রীয় ৪টি স্তম্ভ:</h4>
    <ul class="list-disc list-inside space-y-1 text-base font-serif text-foreground/90 pl-1">
      <li><strong>সম্পর্কের বৈধতা:</strong> নিয়মসিদ্ধ অনুসন্ধানের মাধ্যমে সম্পর্ক গড়ে তোলা।</li>
      <li><strong>নৈতিক পবিত্রতা:</strong> কেবল লালসা নয়, বরং সুরক্ষা প্রদানকারী (مُحْصِنِينَ) হিসেবে থাকা।</li>
      <li><strong>পারস্পরিক সম্মতি:</strong> উভয় পক্ষের সন্তুষ্টি ও সমঝোতা (تَرَاضَيْتُم)।</li>
      <li><strong>নির্ধারিত প্রতিদানের অধিকার:</strong> প্রাপ্য অধিকার হিসেবে প্রতিদান (أُجُور) নিশ্চিত করা।</li>
    </ul>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: ২৫ নম্বর আয়াত -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২৫ নম্বর আয়াত: পারস্পরিক সম্পর্ক ও দায়িত্ব</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    পরবর্তী আয়াতে বলা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ২৫ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:২৫)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَمَن لَّمْ يَسْتَطِعْ مِنكُمْ طَوْلًا أَن يَنكِحَ الْمُحْصَنَاتِ الْمُؤْمِنَاتِ فَمِن مَّا مَلَكَتْ أَيْمَانُكُم مِّن فَتَيَاتِكُمُ الْمُؤْمِنَاتِ ۚ وَاللَّهُ أَعْلَمُ بِإِيمَانِكُم ۚ بَعْضُكُم مِّن بَعْضٍ ۚ فَانكِحُوهُنَّ بِإِذْنِ أَهْلِهِنَّ وَآتُوهُنَّ أُجُورَهُنَّ بِالْمَعْرُوفِ مُحْصَنَاتٍ غَيْرَ مُسَافِحَاتٍ وَلَا مُتَّخِذَاتِ أَخْدَانٍ ۚ فَإِذَا أُحْصِنَّ فَإِنْ أَتَيْنَ بِفَاحِشَةٍ فَعَلَيْهِنَّ نِصْفُ مَا عَلَى الْمُحْصَنَاتِ مِنَ الْعَذَابِ ۚ ذَٰلِكَ لِمَنْ خَشِيَ الْعَنَتَ مِنكُمْ ۚ وَأَن تَصْبِرُوا خَيْرٌ لَّكُمْ ۗ وَاللَّهُ غَفُورٌ رَّحِيمٌ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-man lam yastaṭiʿ minkum ṭawlan an yankiḥa al-muḥṣanāti al-mu’mināti fa-mim-mā malakat aymānukum min fatayātikumu al-mu’mināt. Wallāhu aʿlamu bi-īmānikum baʿḍukum min baʿḍ. Fankiḥūhunna bi-idhni ahlihinna wa-ātūhunna ujūrahunna bil-maʿrūfi muḥṣanātin ghayra musāfiḥātin wa-lā muttakhidhāti akhdān. Fa-idhā uḥṣinna fa-in atayna bi-fāḥishatin fa-ʿalayhinna niṣfu mā ʿalā al-muḥṣanāti mina al-ʿadhāb. Dhālika liman khashiya al-ʿanata minkum. Wa-an taṣbirū khayrun lakum. Wallāhu ghafūrun raḥīm.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> তোমাদের মধ্যে যে ব্যক্তি বিশ্বাসী সুরক্ষিত নারীদের সঙ্গে নিকাহ করার সামর্থ্য রাখে না, সে তোমাদের অধিকারাধীন বিশ্বাসী তরুণীদের মধ্য থেকে গ্রহণ করতে পারে। আল্লাহ তোমাদের ঈমান সম্পর্কে সর্বাধিক অবগত। তোমরা পরস্পরেরই অংশ। অতএব তাদের অভিভাবকদের অনুমতিতে তাদের সঙ্গে নিকাহ করো এবং প্রচলিত নিয়ম অনুযায়ী তাদের নির্ধারিত প্রতিদান দাও। তারা যেন সুরক্ষিত থাকে, অবাধ সম্পর্কে লিপ্ত না হয় এবং গোপন সঙ্গী গ্রহণ না করে। অতঃপর তারা সুরক্ষিত হওয়ার পর কোনো অশ্লীলতায় লিপ্ত হলে, তাদের ওপর সুরক্ষিত নারীদের ওপর নির্ধারিত শাস্তির অর্ধেক থাকবে। এটি তোমাদের মধ্যে যারা কঠিন পরিস্থিতির আশঙ্কা করে তাদের জন্য। আর তোমরা ধৈর্য ধারণ করাই তোমাদের জন্য উত্তম। আল্লাহ ক্ষমাশীল, পরম দয়ালু।
      </p>
    </div>
  </div>

  <!-- ২৫ নম্বর আয়াতের শব্দতত্ত্ব ও বিশ্লেষণ -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">يَسْتَطِعْ (yastaṭiʿ)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ط و ع (ṭa-wa-ʿa)</span>
      <p class="text-sm font-serif text-foreground/90">এর সঙ্গে সামর্থ্য, অনুকূল অবস্থা বা সক্ষমতার ধারণা রয়েছে।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">طَوْلًا (ṭawlan)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ط و ل (ṭa-wa-la)</span>
      <p class="text-sm font-serif text-foreground/90">মূল ধারণা দীর্ঘতা বা ব্যাপ্তি; প্রসঙ্গভেদে আর্থিক ও সামাজিক প্রাচুর্য বা সামর্থ্য প্রকাশ করে।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">فَتَيَات (fatayāt)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">মূল: ف ت ي (fa-ta-ya)</span>
      <p class="text-sm font-serif text-foreground/90">তরুণী, যুবতী বা সামাজিক সুরক্ষার প্রয়োজনযুক্ত নবপ্রজন্মের নারী।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <div class="text-lg font-arabic font-bold text-primary">أَخْدَان (akhdān)</div>
      <span class="inline-block px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary">শব্দার্থ</span>
      <p class="text-sm font-serif text-foreground/90">গোপন সঙ্গী বা দায়িত্বহীন কোনো গোপন সম্পর্কের ধারণার সঙ্গে যুক্ত।</p>
    </div>
  </div>

  <div class="space-y-4">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      এখানে আবারও <strong>مُحْصَنَات</strong> (muḥṣanāt) এবং <strong>مُسَافِحَات</strong> (musāfiḥāt)-এর মধ্যে একটি সুস্পষ্ট অর্থগত পার্থক্য দেখা যায়। একদিকে সুরক্ষিত ও বৈধ সম্পর্ক, অন্যদিকে এমন সম্পর্ক যা সেই সুরক্ষিত কাঠামোর বাইরে।
    </p>

    <div class="p-4 sm:p-5 rounded-xl bg-secondary/40 border border-border/80 space-y-3">
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
        আয়াতটি এরপর বলে:
      </p>
      
      <div class="text-center py-1">
        <span class="text-2xl font-arabic font-bold text-primary">فَإِذَا أُحْصِنَّ</span>
        <span class="block text-sm font-sans text-muted-foreground italic mt-1">(fa-idhā uḥṣinna) — অর্থাৎ যখন তারা সুরক্ষিত অবস্থায় থাকে।</span>
      </div>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
        এরপর কোনো <strong>فَاحِشَة</strong> (fāḥishah) সংঘটিত হলে <strong>نِصْف</strong> (niṣf), অর্থাৎ অর্ধেকের কথা বলা হয়েছে।
      </p>

      <div class="p-3 rounded-lg bg-card/80 border border-primary/20 text-sm font-serif text-foreground/90">
        <strong>نِصْف (niṣf)</strong> — মূল <strong>ن ص ف</strong> (na-ṣa-fa), যার অর্থ অর্ধেক বা দুই সমান অংশের একটি।
      </div>

      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
        শেষে বলা হয়েছে:
      </p>

      <div class="text-center py-1">
        <span class="text-2xl font-arabic font-bold text-primary">وَأَن تَصْبِرُوا خَيْرٌ لَّكُمْ</span>
        <span class="block text-sm font-sans text-muted-foreground italic mt-1">(wa-an taṣbirū khayrun lakum) — অর্থাৎ, ধৈর্য ধারণ করাই তোমাদের জন্য উত্তম।</span>
      </div>

      <div class="p-3 rounded-lg bg-card/80 border border-primary/20 text-sm font-serif text-foreground/90">
        <strong>صَبْر (ṣabr)</strong> — মূল <strong>ص ب ر</strong> (ṣa-ba-ra)। এর মধ্যে স্থির থাকা, সংযম করা এবং নিজেকে নিয়ন্ত্রণে রাখার গভীর আত্মিক ধারণা রয়েছে।
      </div>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: ২৬ নম্বর আয়াত -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২৬ নম্বর আয়াত: বিষয়টি স্পষ্ট করার ঘোষণা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই ধারাবাহিকতার পর ২৬ নম্বর আয়াতে বলা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ২৬ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:২৬)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      يُرِيدُ اللَّهُ لِيُبَيِّنَ لَكُمْ وَيَهْدِيَكُمْ سُنَنَ الَّذِينَ مِن قَبْلِكُمْ وَيَتُوبَ عَلَيْكُمْ ۗ وَاللَّهُ عَلِيمٌ حَكِيمٌ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Yurīdu Allāhu li-yubayyina lakum wa-yahdiyakum sunana alladhīna min qablikum wa-yatūba ʿalaykum. Wallāhu ʿalīmun ḥakīm.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> আল্লাহ তোমাদের জন্য বিষয়গুলো স্পষ্ট করতে চান, তোমাদের পূর্ববর্তীদের পথসমূহের দিকে তোমাদের পরিচালিত করতে চান এবং তোমাদের প্রতি অনুগ্রহ করতে চান। আর আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়।
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-primary bg-primary/5 space-y-2">
    <div class="text-lg font-arabic font-bold text-primary">لِيُبَيِّنَ (li-yubayyina) — মূল: ب ي ن (ba-ya-na)</div>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      অর্থ স্পষ্ট করা, পরিষ্কারভাবে প্রকাশ করা বা কোনো বিষয়কে পৃথক করে দেখানো।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      অর্থাৎ, বিধান দেওয়ার সঙ্গে সঙ্গে তার বিষয়বস্তুকে মানবজাতির কাছে স্পষ্ট করার শাশ্বত ইচ্ছার কথাও আয়াতটি সামনে আনে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: উপসংহার ও চিন্তার আহ্বান -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>একটি শব্দ, একটি অর্থ, নাকি পুরো কুরআনের বক্তব্য?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই আয়াতগুলো নিয়ে আলোচনার সবচেয়ে গুরুত্বপূর্ণ জায়গাটি সম্ভবত এখানেই।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    একটি শব্দের একটি প্রচলিত অর্থকে ধরে পুরো আয়াতের অর্থ নির্ধারণ করলে কখনো কখনো আয়াতের সামগ্রিক বক্তব্য অস্পষ্ট হয়ে যেতে পারে। আবার কোনো প্রচলিত অর্থ পছন্দ না হলেই শব্দটির সম্পূর্ণ ভিন্ন অর্থ নির্ধারণ করাও একই ধরনের সমস্যা তৈরি করতে পারে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    তাই কুরআনের শব্দকে তার মূলধাতু, বাক্যগত অবস্থান এবং পারিপার্শ্বিক বক্তব্যের সঙ্গে দেখতে হয়।
  </p>

  <!-- গুরুত্বপূর্ণ শব্দমালার হাইলাইট ব্যাজ -->
  <div class="flex flex-wrap gap-2 my-4">
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">دَخَلْتُم</span>
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">تَجْمَعُوا</span>
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">مُحْصَنَات</span>
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">مُسَافِحَات</span>
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">نِصْف</span>
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">فَرِيضَة</span>
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">أُجُور</span>
    <span class="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary font-bold font-arabic text-base">تَرَاضَيْتُم</span>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    প্রতিটি শব্দই আয়াতের অর্থ নির্মাণে সক্রিয় ভূমিকা রাখে। এই দৃষ্টিতে সূরা আন-নিসার ২২–২৬ নম্বর আয়াত শুধু কিছু সম্পর্ক নিষিদ্ধ করার একটি বিচ্ছিন্ন তালিকা নয়। এখানে সম্পর্কের সীমা, পবিত্রতা, পারস্পরিক সম্মতি, দায়িত্ব, প্রতিদান, সামাজিক সুরক্ষা এবং পূর্ববর্তী প্রথা থেকে ভিন্ন একটি সুউচ্চ নৈতিক কাঠামোর কথাও সামনে আসে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আর এই জায়গাতেই কুরআনের একটি মৌলিক নির্দেশ মনে পড়ে:
  </p>

  <!-- আয়াত কার্ড ৪:৮২ ফিল্টার -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/30 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:৮২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Afalā yatadabbarūna al-Qur’ān? Wa-law kāna min ʿindi ghayri Allāhi la-wajadū fīhi ikhtilāfan kathīrā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? আর এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু বৈপরীত্য পেত।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনকে বোঝার ক্ষেত্রে তাই শুধু প্রচলিত অনুবাদ মুখস্থ করে থেমে থাকা যথেষ্ট নয়। প্রতিটি শব্দের দিকে ফিরে তাকানো, তার মূল অনুসন্ধান করা, বাক্যের সঙ্গে তার সম্পর্ক দেখা এবং সমগ্র কুরআনের বক্তব্যের সঙ্গে তাকে মিলিয়ে দেখা প্রয়োজন।
  </p>

  <!-- ৪টি স্তম্ভ গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-4 rounded-xl border border-primary/20 bg-primary/5 text-center">
      <span class="text-primary font-bold text-lg block">১. শব্দের গভীরে যাওয়া</span>
      <span class="text-sm font-serif text-foreground/80">শব্দের মূলধাতু ও ব্যুৎপত্তি অন্বেষণ</span>
    </div>
    <div class="p-4 rounded-xl border border-primary/20 bg-primary/5 text-center">
      <span class="text-primary font-bold text-lg block">২. প্রশ্ন উত্থাপন করা</span>
      <span class="text-sm font-serif text-foreground/80">যুগ যুগ ধরে প্রচলিত প্রথার চুলচেরা বিচার</span>
    </div>
    <div class="p-4 rounded-xl border border-primary/20 bg-primary/5 text-center">
      <span class="text-primary font-bold text-lg block">৩. সামগ্রিক সামঞ্জস্য</span>
      <span class="text-sm font-serif text-foreground/80">একটি আয়াতের সাথে পুরো কুরআনের মেলবন্ধন</span>
    </div>
    <div class="p-4 rounded-xl border border-primary/20 bg-primary/5 text-center">
      <span class="text-primary font-bold text-lg block">৪. কুরআনের বক্তব্যকেই মানদণ্ড মানা</span>
      <span class="text-sm font-serif text-foreground/80">পরবর্তী পরিভাষার বদলে ঐশী বাণীর শ্রেষ্ঠত্ব</span>
    </div>
  </div>

  <blockquote class="p-6 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/10 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed my-6 shadow-xs text-center">
    “কারণ সত্যকে পুরোনো বলে মেনে নিতে হয় না, আবার নতুন বলেও গ্রহণ করতে হয় না।<br /><br />
    শব্দের গভীরে যেতে হয়।<br />
    প্রশ্ন করতে হয়।<br /><br />
    তারপর কুরআনের নিজের বক্তব্যকেই মানদণ্ড হিসেবে সামনে রাখতে হয়।”
  </blockquote>

  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      আমাদের এই অনুসন্ধানে যদি কোনো সত্য প্রকাশিত হয়ে থাকে, তবে সেই সত্য আল্লাহর পক্ষ থেকে। আর কোনো ভুল থেকে থাকলে, সেটি আমাদের সীমাবদ্ধতা। শেষ পর্যন্ত সত্যকে খুঁজে নেওয়ার দায়িত্ব পাঠকেরও নিজের।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-primary font-semibold">
      কারণ কুরআন নিয়ে চিন্তা করার আহ্বানটি প্রত্যেক মানুষের জন্যই উন্মুক্ত।
    </p>
  </div>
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
const sqlFilePath = path.resolve('scripts/insert_surah_4_22_26_article.sql');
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
console.log('✅ scripts/insert_surah_4_22_26_article.sql created successfully.');
console.log('🎉 Article publication complete!');

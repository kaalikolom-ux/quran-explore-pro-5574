import fs from 'fs';
import path from 'path';

const articleId = "b9c45130-8d46-4cb7-93e2-890123456cd3";
const articleSlug = "for-allah-pleasure-and-wrath-what-is-lost-in-translation";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "আল্লাহর জন্য, আল্লাহর সন্তুষ্টি, আল্লাহর রাগ: অনুবাদের আড়ালে কী হারিয়ে যায়?";
const titleEn = "For Allah, Allah's Pleasure, and Allah's Wrath: What is Lost Behind the Translations?";

const excerptBn = "কুরআনের প্রচলিত অনুবাদে ‘আল্লাহর জন্য’, ‘আল্লাহর সন্তুষ্টি’ কিংবা ‘আল্লাহর রাগ’ পড়তে গিয়ে কি আমরা আল্লাহকে মানুষের মতো আবেগপ্রবণ ও মুখাপেক্ষী সত্তা ভেবে ভুল করি? ‘আল-গণিয়্য’, ‘রিদওয়ান’, ‘গাদাব’ ও ‘লিল্লাহ’-এর গভীর কুরআনিক শব্দতাত্ত্বিক পাঠ।";
const excerptEn = "Do conventional translations of 'For Allah', 'Allah's pleasure', or 'Allah's anger' mistakenly anthropomorphize the Divine as emotionally needy? A profound linguistic inquiry by Alam M analyzing Al-Ghaniyy, Ridwan, Ghadab, and Lillahi.";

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
  "শব্দতত্ত্ব",
  "আল-গণিয়্য",
  "রিদওয়ান",
  "গাদাব",
  "অনুবাদ সংকট",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের অনুবাদ পড়তে গিয়ে অনেক চিন্তাশীল মানুষের মনেই একটি দ্বিধা জাগে: আমরা প্রায়ই পড়ি ‘আল্লাহর জন্য করো’, ‘আল্লাহর সন্তুষ্টির জন্য করো’, ‘আল্লাহ অসন্তুষ্ট হবেন’ কিংবা ‘আল্লাহ রাগ করবেন’। কিন্তু একটু গভীরভাবে ভাবলে প্রশ্ন আসে—সৃষ্টিকর্তার কি কোনো কিছুর অভাব বা প্রয়োজন আছে? মানুষের কাজকর্মে কি তিনি ব্যক্তিগতভাবে লাভবান হন? আর আল্লাহর ‘রাগ’ কি মানুষের অনুভূতির মতো কোনো অনিয়ন্ত্রিত আবেগ?”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই প্রশ্নগুলো অযৌক্তিক বা নিষিদ্ধ নয়; বরং কুরআন নিজেই মানুষকে অন্ধ অনুকরণ পরিহার করে শব্দের গভীরে প্রবেশ করতে, প্রতিটি অভিব্যক্তি নিয়ে গভীর পর্যবেক্ষণ ও চিন্তা (তাদাব্বুর) করতে আহ্বান জানায়।
</p>

<!-- কোরআনিক মূলভিত্তি: অমুখাপেক্ষী আল্লাহ -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
  <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
    <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
    কুরআনিক মৌলিক ভিত্তি — আল্লাহর অমুখাপেক্ষিতা
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
    <!-- ৩:৯৭ -->
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium">
        إِنَّ اللَّهَ غَنِيٌّ عَنِ الْعَالَمِينَ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Inna Allāha ghaniyyun ‘ani al-‘ālamīn.
      </p>
      <p class="text-sm font-serif text-foreground/90">
        “নিশ্চয়ই আল্লাহ বিশ্বজগতের মুখাপেক্ষী নন।” <span class="text-xs text-primary font-semibold">(সূরা আলে ইমরান ৩:৯৭)</span>
      </p>
    </div>

    <!-- ৩৯:৭ -->
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
      <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium">
        إِن تَكْفُرُوا فَإِنَّ اللَّهَ غَنِيٌّ عَنكُمْ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        In takfurū fa-inna Allāha ghaniyyun ‘ankum.
      </p>
      <p class="text-sm font-serif text-foreground/90">
        “যদি তোমরা কুফর (অস্বীকার) করো, তবে নিশ্চয়ই আল্লাহ তোমাদের মুখাপেক্ষী নন।” <span class="text-xs text-primary font-semibold">(সূরা আয-যুমার ৩৯:৭)</span>
      </p>
    </div>
  </div>

  <p class="text-base font-serif text-foreground/90 leading-relaxed pt-2">
    এখানে এক পরম ও অকাট্য সত্য প্রতিষ্ঠিত হয়েছে: আল্লাহ এমন কোনো সত্তা নন যাঁর সম্মান, ক্ষমতা বা অস্তিত্ব মানুষের আনুগত্যের ওপর নির্ভরশীল। সমগ্র মানবজাতি তাঁকে মান্য করুক বা অমান্য করুক—তাতে আল্লাহর কোনো অভাব, লাভ বা অপূর্ণতা সৃষ্টি হয় না।
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: “আল্লাহর জন্য” বলতে কী বোঝায়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. “আল্লাহর জন্য” (لِلَّهِ / Lillāhi) বলতে আসলে কী বোঝায়?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে বহু স্থানে <strong>لِلَّهِ (লিল্লাহি)</strong> বাক্যাংশটি ব্যবহৃত হয়েছে। বাংলা ভাষায় সাধারণ অনুবাদে একে বলা হয় “আল্লাহর জন্য”। কিন্তু বাংলা বাকরীতিতে ‘কারও জন্য কিছু করা’ বলতে প্রায়শ এমন এক ধারণা জন্মে যেন কাজটি সেই ব্যক্তির কোনো ব্যক্তিগত প্রয়োজন বা উপকারে আসবে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আরবি ভাষায় এর অর্থক্ষেত্র বহু বিস্তৃত ও গভীর। যখন বলা হয় <strong>لِلَّهِ (লিল্লাহ)</strong>, তখন এর প্রকৃত অর্থ দাঁড়ায়:
  </p>

  <!-- ৪টি অর্থগত বিস্তার -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="size-2 rounded-full bg-primary mt-2 shrink-0"></span>
      <p class="text-sm sm:text-base font-serif text-foreground/90"><strong>কেন্দ্রবিন্দু:</strong> আল্লাহকে জীবনের কেন্দ্রবিন্দু নির্ধারণ করে চলা।</p>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="size-2 rounded-full bg-primary mt-2 shrink-0"></span>
      <p class="text-sm sm:text-base font-serif text-foreground/90"><strong>নির্দেশনা:</strong> তাঁর প্রদত্ত মহাজাগতিক ও নৈতিক বিধানের অনুসারী হওয়া।</p>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="size-2 rounded-full bg-primary mt-2 shrink-0"></span>
      <p class="text-sm sm:text-base font-serif text-foreground/90"><strong>উদ্দেশ্য:</strong> ক্ষুদ্র পার্থিব স্বার্থ ও ব্যক্তিস্বার্থের ঊর্ধ্বে পরম সত্যের প্রতি নিবেদিত থাকা।</p>
    </div>
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="size-2 rounded-full bg-primary mt-2 shrink-0"></span>
      <p class="text-sm sm:text-base font-serif text-foreground/90"><strong>নিঃস্বার্থতা:</strong> কোনো মানবীয় বন্দনা বা প্রত্যাশা ছাড়া সত্যের পথে অটল থাকা।</p>
    </div>
  </div>

  <!-- আয়াত কার্ড ৬:১৬২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-আন‘আম (৬:১৬২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Qul inna ṣalātī wa-nusukī wa-maḥyāya wa-mamātī lillāhi rabbi al-‘ālamīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>প্রচলিত অনুবাদ:</strong> “বল, নিশ্চয়ই আমার সালাত, আমার কুরবানি, আমার জীবন ও আমার মৃত্যু আল্লাহর জন্য—যিনি বিশ্বজগতের প্রতিপালক।”
      </p>

      <div class="p-4 rounded-xl bg-background border border-primary/20 mt-3">
        <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
          <strong>গভীর ভাবার্থ:</strong> “আমার জীবনব্যবস্থা, আমার কর্ম, আমার সমগ্র অস্তিত্ব এবং আমার চূড়ান্ত পরিণতি বিশ্বজগতের প্রতিপালকের সত্য ও নির্দেশনার প্রতি নিবেদিত।”
        </p>
      </div>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-primary bg-primary/5">
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানে কোনো কর্মকাণ্ড দ্বারা স্রষ্টা লাভবান হচ্ছেন না; বরং মানুষ সত্যের পরম মানদণ্ডের সঙ্গে নিজেকে সংযুক্ত করে নিজের অবস্থানকে সঠিকভাবে নির্ধারণ করছে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: “আল্লাহর সন্তুষ্টি” বলতে কী বোঝায়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. “আল্লাহর সন্তুষ্টি” (رِضْوَان / Riḍwān) বলতে আসলে কী বোঝায়?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে বহুল ব্যবহৃত একটি পরিভাষা হলো <strong>‘রিদওয়ান’ (رِضْوَان)</strong> বা <strong>‘রিদা’ (رِضَا)</strong>।
  </p>

  <!-- ধাতু বিশ্লেষণ: র-দ-ওয়াহ -->
  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ر ض و (ra-ḍa-wa)</span>
      <span class="text-base font-bold font-serif text-foreground">رِضْوَان (রিদওয়ান) — অনুমোদন ও সামঞ্জস্য</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>ر-ض-و</strong> মূলের কেন্দ্রবিন্দুতে রয়েছে অনুমোদন (Approval), গ্রহণযোগ্যতা (Acceptance), অনুকূলতা এবং সম্মতির অর্থ।
    </p>
  </div>

  <!-- মানবীয় ভ্রান্তি বনাম কুরআনিক সত্য -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-xl border border-red-500/30 bg-red-500/5 space-y-2">
      <span class="text-xs font-mono px-2 py-0.5 rounded bg-red-500/10 text-red-600 dark:text-red-400 font-bold uppercase">অনুবাদপ্রসূত বিভ্রান্তি</span>
      <h3 class="text-base font-bold font-serif text-foreground">আল্লাহকে স্তাবকতা দিয়ে খুশি করা?</h3>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “আল্লাহর সন্তুষ্টি অর্জন” বাক্যটি পাঠ করে সাধারণ মানুষের মনে এমন ধারণা হতে পারে যেন কোনো ক্ষমতাধর রাজাকে স্তুতিবাক্য বা প্রশংসায় সন্তুষ্ট করতে হয়, আর তিনি তোষামোদে আনন্দিত হন। এটি নিছক একটি মানবীয় আবেগীয় কল্পনা।
      </p>
    </div>

    <div class="p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-2">
      <span class="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold uppercase">কুরআনিক দর্শন</span>
      <h3 class="text-base font-bold font-serif text-foreground">সত্যের সাথে সামঞ্জস্যপূর্ণ অবস্থা</h3>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        মানুষ যখন তার মনস্তত্ত্ব, চিন্তা ও কর্মকে আল্লাহর নির্ধারিত সত্য ও ন্যায়ের কাঠামোর সঙ্গে একাত্ম করে, তখন সে আল্লাহর <em>অনুমোদনযোগ্য (Acceptable)</em> অবস্থায় উত্তীর্ণ হয়। পরিবর্তনটি মানুষের নিজের ভেতরের স্তরে ঘটে, আল্লাহর মধ্যে নয়।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    মানুষ যখন সত্য ও ন্যায়ের পথে ধাবিত হয়ে নিজের আত্মাকে পরিশুদ্ধ করে, তখন সেই শুদ্ধ অবস্থাকেই কুরআন <strong>‘রিদওয়ান’</strong> বলে ব্যক্ত করে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: “আল্লাহ রাগ করেন” বলতে কী বোঝায়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. “আল্লাহ রাগ করেন” (غَضَب / Ghaḍab) বলতে কী বোঝায়?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে অন্যায়ের প্রসঙ্গে <strong>‘গাদাব’ (غَضَب)</strong> শব্দটি বারবার ব্যবহৃত হয়েছে, যা এসেছে <strong>غ ض ب (gha-ḍa-ba)</strong> মূল থেকে। বাংলা অনুবাদে একে প্রায়শ সরাসরি “রাগ” বা “ক্রোধ” হিসেবে অনুবাদ করা হয়।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিন্তু মানবীয় অনুভূতির প্রেক্ষাপটে ‘রাগ’ মানে হলো:
  </p>
  <ul class="text-sm sm:text-base font-serif text-foreground/90 space-y-1.5 list-disc list-inside">
    <li>হঠাৎ মেজাজ হারিয়ে ফেলা বা উত্তেজিত হওয়া;</li>
    <li>বিরক্তি ও মানসিক ভারসাম্যহীনতা থেকে প্রতিক্রিয়া দেখানো;</li>
    <li>আবেগীয় ক্ষোভের বশবর্তী হয়ে আচরণ করা।</li>
  </ul>

  <!-- বিচারকের অনন্য উপমা -->
  <div class="p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 my-6">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary"></span>
      বিচারিক দৃষ্টান্ত: আবেগ বনাম ন্যায়বিচার
    </div>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      কুরআনের সার্বিক বক্তব্যের আলোকেই এটি নিশ্চিত যে আল্লাহ কোনো আবেগতাড়িত ভারসাম্যহীন সত্তা নন। কুরআনে আল্লাহর <strong>‘গাদাব’</strong> বলতে অধিকাংশ ক্ষেত্রে বোঝানো হয়েছে:
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="text-xs font-mono text-primary font-bold block mb-1">১. নীতিগত অবস্থান</span>
        <span class="text-sm font-serif text-foreground/90">অন্যায়ের বিরুদ্ধে ন্যায়ভিত্তিক দৃঢ় অবস্থান</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="text-xs font-mono text-primary font-bold block mb-1">২. প্রত্যাখ্যান</span>
        <span class="text-sm font-serif text-foreground/90">জুলুম ও অপকর্মের প্রাতিষ্ঠানিক অসন্তোষ</span>
      </div>
      <div class="p-3 rounded-xl bg-card border border-border/80">
        <span class="text-xs font-mono text-primary font-bold block mb-1">৩. কর্মফল কার্যকরীকরণ</span>
        <span class="text-sm font-serif text-foreground/90">অপরাধের স্বাভাবিক বিচারিক পরিণতি প্রতিষ্ঠা</span>
      </div>
    </div>
    <p class="text-sm sm:text-base font-serif text-foreground/90 border-t border-border/60 pt-3 leading-relaxed">
      <strong>বাস্তব উপমা:</strong> একজন বিচারক যখন আদালতে কোনো ঘৃণ্য অপরাধীর বিরুদ্ধে যাবজ্জীবন কারাদণ্ড বা শাস্তির রায় দেন, তখন কেউ বলে না যে বিচারক “ব্যক্তিগত মেজাজ হারিয়েছেন” বা “উত্তেজিত হয়েছেন”। বরং তিনি <em>আইনের শাসন ও ন্যায়বিচার প্রতিষ্ঠা করেছেন</em>। কুরআনের ভাষায় আল্লাহর ‘গাদাব’ হলো অন্যায়ের বিরুদ্ধে এই সুনির্দিষ্ট বিচারিক প্রতিক্রিয়া—কোনো আবেগীয় বিস্ফোরণ নয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: অনুবাদে কোথায় সমস্যা তৈরি হয়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. অনুবাদে কোথায় সমস্যা তৈরি হয়? ভাষাগত সীমাবদ্ধতা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের অনুবাদগুলোকে এককভাবে দোষারোপ করা যায় না; কারণ কোনো অনুবাদই মূল আরবি ভাষার বহুমাত্রিক দার্শনিক স্তরকে একটি মাত্র সমার্থক শব্দে নিখুঁতভাবে ধারণ করতে পারে না।
  </p>

  <!-- ৩টি শব্দের তুলনামূলক টেবিল -->
  <div class="my-6 overflow-hidden rounded-2xl border border-border/80 bg-card/60 shadow-xs">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
        <thead>
          <tr class="border-b border-border/80 bg-secondary/60">
            <th class="p-4 font-bold text-foreground">আরবি শব্দ</th>
            <th class="p-4 font-bold text-foreground">সাধারণ বাংলা অনুবাদ</th>
            <th class="p-4 font-bold text-primary">কুরআনিক অন্তর্নিহিত গভীর অর্থ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60 text-foreground/90">
          <tr>
            <td class="p-4 font-arabic font-bold text-lg text-primary">لِلَّهِ (লিল্লাহ)</td>
            <td class="p-4 text-muted-foreground">“আল্লাহর জন্য”</td>
            <td class="p-4">আল্লাহকে কেন্দ্র করে, তাঁর নির্দেশনার প্রতি নিবেদিত হয়ে সত্যের পথে অবস্থান।</td>
          </tr>
          <tr>
            <td class="p-4 font-arabic font-bold text-lg text-primary">رِضْوَان (রিদওয়ান)</td>
            <td class="p-4 text-muted-foreground">“আল্লাহর সন্তুষ্টি”</td>
            <td class="p-4">অনুমোদন, গ্রহণযোগ্যতা ও ঐশী সত্যের সঙ্গে নিজের চিন্তা-কর্মের পূর্ণ সামঞ্জস্য।</td>
          </tr>
          <tr>
            <td class="p-4 font-arabic font-bold text-lg text-primary">غَضَب (গাদাব)</td>
            <td class="p-4 text-muted-foreground">“আল্লাহর রাগ/ক্রোধ”</td>
            <td class="p-4">অন্যায়ের বিচারিক অসন্তোষ, প্রত্যাখ্যান ও অনিবার্য ন্যায়সঙ্গত পরিণতি কার্যকর হওয়া।</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="p-5 rounded-2xl border-l-4 border-amber-500 bg-amber-500/10 space-y-2">
    <p class="text-base font-serif text-foreground/90 font-medium">
      এই ভাষাগত সীমাবদ্ধতার কারণে সাধারণ পাঠক অনেক সময় ধরে নেয় যে—আল্লাহ মানুষের মতো আবেগপ্রবণ, মানুষের মতো লাভ-ক্ষতির হিসাব করেন কিংবা প্রশংসা পাওয়ার অহমিকায় আনন্দিত হন। অথচ কুরআনের সামগ্রিক মূলনীতি এই ধরনের মানবিক কল্পনাকে সম্পূর্ণ নাকচ করে দেয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: কুরআনের মূল দৃষ্টিভঙ্গি: আল-গণিয়্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. কুরআনের মূল দৃষ্টিভঙ্গি: আল-গণিয়্য (ٱلْغَنِيُّ) এবং মানুষের নিজস্ব কল্যাণ</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের সামগ্রিক শিক্ষার কেন্দ্রে রয়েছে এক পরম ঘোষণা: <strong>আল্লাহ হলেন ‘আল-গণিয়্য’ (ٱلْغَنِيُّ)</strong>—যিনি স্বয়ংসম্পূর্ণ, অভাবাতীত ও অমুখাপেক্ষী।
  </p>

  <!-- দ্বিমুখী বাস্তবতা: স্রষ্টা বনাম সৃষ্টি -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3">
      <div class="flex items-center gap-2 text-primary font-bold text-base">
        <span class="size-2 rounded-full bg-primary"></span>
        আল্লাহর অমুখাপেক্ষিতা
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        মানুষের কোনো উপাসনা বা সেজদায় আল্লাহর মর্যাদার এক তিল বৃদ্ধি পায় না; আবার কোনো মানুষের ঔদ্ধত্য বা অস্বীকৃতিতে আল্লাহর ক্ষমতার এক বিন্দু ক্ষয় হয় না।
      </p>
    </div>

    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3">
      <div class="flex items-center gap-2 text-primary font-bold text-base">
        <span class="size-2 rounded-full bg-primary"></span>
        মানুষের অপরিহার্য দায়
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        ইবাদত, দান, ন্যায়পরায়ণতা, সংযম ও সত্যের অনুসরণ—এর প্রতিটি উপাদান মানুষের নিজের মানসিক প্রশান্তি, সামাজিক শৃঙ্খলা ও পরকালীন মুক্তির জন্যই কল্যাণকর।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    মানুষ যখন আল্লাহর নির্দেশনার সঙ্গে নিজেকে সামঞ্জস্যপূর্ণ করে, তখন সে নিজেই একটি উন্নত, প্রশান্ত ও সফল সত্তায় রূপান্তরিত হয়। আর যখন সে সত্য ত্যাগ করে অন্যায় বেছে নেয়, তখন ক্ষতিগ্রস্তও সে নিজেই হয়।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: উপসংহার ও সমাপনী ভাবনা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. সমাপনী ভাবনা: সামঞ্জস্যপূর্ণ হওয়ার নৈতিক সাধনা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    পরিশেষে এটি অনুধাবন করা অপরিহার্য যে—‘আল্লাহর জন্য’, ‘আল্লাহর সন্তুষ্টির জন্য’ এবং ‘আল্লাহ রাগ করবেন’ বাক্যগুলো মূল আরবি প্রত্যয়ের একটি সংকীর্ণ ভাষান্তরিত রূপ মাত্র।
  </p>

  <div class="space-y-3 my-6">
    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">১</span>
      <p class="text-base font-serif text-foreground/90">
        এগুলোকে মানুষের দুর্বল আবেগ বা মানসিক চাহিদার আলোকে বিচার করলে স্বাভাবিকভাবেই বহু প্রশ্ন ও অস্বস্তির জন্ম হয়।
      </p>
    </div>
    <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">২</span>
      <p class="text-base font-serif text-foreground/90">
        কুরআনের সামগ্রিক বয়ান আল্লাহর কোনো অভাব বা আবেগীয় অস্থিরতার কথা বলে না; বরং মানুষের নৈতিক দায়িত্ব, মানবিক অবস্থান এবং আল্লাহর নিখুঁত ন্যায়বিচারের বাস্তবতা তুলে ধরে।
      </p>
    </div>
  </div>

  <!-- সমাপ্তি গোল্ডেন কার্ড -->
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/15 via-secondary/70 to-card border border-primary/30 space-y-3 shadow-xs">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      কুরআনের দৃষ্টিতে মানুষ আল্লাহকে খুশি করার জন্য কোনো স্তুতি গায় না; বরং সত্য, সুবিচার এবং আল্লাহর নির্ধারিত সঠিক পথের সঙ্গে <strong>নিজেকে সামঞ্জস্যপূর্ণ করার সাধনা করে</strong>।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground font-semibold border-t border-border/60 pt-3">
      আর সেই পরম সামঞ্জস্যপূর্ণ ও গ্রহণযোগ্য অবস্থানকেই কুরআন কখনও ‘লিল্লাহ’, কখনও ‘রিদওয়ান’, আবার কখনও ‘আল্লাহর সন্তুষ্টি ও অনুকূলতা’র প্রাঞ্জল ভাষায় বর্ণনা করে।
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
const sqlFilePath = path.resolve('scripts/insert_for_allah_pleasure_wrath_translation_article.sql');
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
console.log('✅ scripts/insert_for_allah_pleasure_wrath_translation_article.sql created successfully.');
console.log('🎉 Article publication complete!');

import fs from 'fs';
import path from 'path';

const articleId = "5dd42897-9052-4d82-bc23-66fd58b1f2f9";
const articleSlug = "surah-ar-rum-30-39-amwal-not-just-money";

const publishedAt = "2026-09-26T00:15:00.000Z";
const createdAt = "2026-09-26T00:15:00.000Z";
const updatedAt = "2026-09-26T00:15:00.000Z";

const titleBn = "সূরা আর-রূম ৩০:৩৯ — ‘মানুষের সম্পদ’ কি শুধু অর্থ-সম্পদ?";
const titleEn = "Surah Ar-Rum 30:39 — Is 'People\\'s Wealth' (Amwal) Merely Monetary Assets?";

const excerptBn = "সূরা আর-রূম ৩০:৩৯ আয়াতে রিবন (رِبًا), ইয়ারবূ (يَرْبُو), আমওয়াল (أَمْوَال) ও যাকাত (زَكَوٰة) শব্দসমূহের গভীর শব্দতাত্ত্বিক বিশ্লেষণ। মানুষের সম্পদ বলতে কি কেবল নগদ অর্থ, নাকি অধিকার ও মূল্যমানের বৃহত্তর পরিসর? ৪:৮২ মূলনীতির আলোকে একটি প্রামাণ্য ভাষাগত ও পদ্ধতিগত গবেষণা।";
const excerptEn = "A comprehensive root-level linguistic and conceptual research on Surah Ar-Rum 30:39 by Alam M, examining whether 'Amwal an-Nas' denotes exclusively cash wealth or a broader scope of human value and rights under the 4:82 Quranic consistency framework.";

const authorData = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryData = {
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

const tags = [
  "গবেষণা",
  "কুরআনিক",
  "সূরা আর-রূম",
  "৩০:৩৯",
  "আমওয়াল",
  "রিবা",
  "যাকাত",
  "শব্দতত্ত্ব",
  "৪:৮২",
  "অর্থনীতি",
  "ভাষাতত্ত্ব",
  "আলম এম."
];

// Rich HTML formatted content with headings, responsive tables, blockquotes, numbered & bullet lists, and calligraphy
const richHtmlContent = `
<!-- Lead Intro -->
<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
  কুরআনের কোনো একটি শব্দকে প্রচলিত অর্থে অনুবাদ করলেই তার সম্পূর্ণ অর্থ প্রকাশিত হয় না। বিশেষ করে এমন শব্দের ক্ষেত্রে, যেগুলো কুরআনে একটি বৃহত্তর ধারণাগত পরিসরে ব্যবহৃত হয়েছে।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
  সূরা আর-রূমের ৩৯ নম্বর আয়াত এমনই একটি গুরুত্বপূর্ণ উদাহরণ। এখানে <strong>رِبًا (ribā)</strong>, <strong>يَرْبُو (yarbū)</strong>, <strong>أَمْوَال (amwāl)</strong> এবং <strong>زَكَوٰة (zakāh)</strong> শব্দগুলো একই আয়াতের মধ্যে এমনভাবে এসেছে, যা শুধু প্রচলিত “সুদ বনাম দান” ব্যাখ্যার চেয়ে গভীর ভাষাগত বিশ্লেষণের দাবি রাখে।
</p>

<!-- মূল আয়াত কার্ড -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
  <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
    <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
    পবিত্র কুরআন — সূরা আর-রূম (৩০:৩৯)
  </div>
  
  <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
    وَمَآ ءَاتَيْتُم مِّن رِّبًا لِّيَرْبُوَا۟ فِيٓ أَمْوَٰلِ ٱلنَّاسِ فَلَا يَرْبُوا۟ عِندَ ٱللَّهِ ۖ وَمَآ ءَاتَيْتُم مِّن زَكَوٰةٍ تُرِيدُونَ وَجْهَ ٱللَّهِ فَأُو۟لَٰٓئِكَ هُمُ ٱلْمُضْعِفُونَ
  </p>

  <div class="border-t border-border/80 pt-4 space-y-2">
    <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
      <strong>উচ্চারণ:</strong> Wa mā ātaytum min riban li-yarbuwā fī amwāli n-nāsi fa-lā yarbū ʿinda llāh; wa mā ātaytum min zakātin turīdūna wajha llāhi fa-ulāʾika humu l-muḍʿifūn.
    </p>
    
    <div class="p-4 rounded-xl bg-background/80 border border-border/60 text-foreground font-serif leading-relaxed text-sm sm:text-base">
      <strong class="text-primary font-sans block mb-1">একটি প্রসঙ্গনির্ভর অনুবাদ:</strong>
      “আর মানুষের <strong>أَمْوَال (amwāl)</strong>-এর মধ্যে তা বৃদ্ধি পাওয়ার উদ্দেশ্যে তোমরা <strong>رِبًا (ribā)</strong> থেকে যা দাও, তা আল্লাহর কাছে বৃদ্ধি পায় না। আর আল্লাহর <strong>وَجْه (wajh)</strong>-এর অভিমুখ প্রত্যাশা করে তোমরা <strong>زَكَوٰة (zakāh)</strong> থেকে যা দাও, তারাই বহুগুণ বৃদ্ধিকারী।”
    </div>
  </div>
</div>

<p class="text-sm sm:text-base font-serif italic text-muted-foreground">
  এখানে অনুবাদের উদ্দেশ্য প্রচলিত কোনো ব্যাখ্যাকে প্রতিষ্ঠা করা নয়; বরং আরবি বাক্যটির গঠন যতটা সম্ভব অক্ষুণ্ণ রাখা।
</p>

<hr class="my-8 border-border/80" />

<!-- টেবিল ১: শব্দভিত্তিক বিশ্লেষণ ছক -->
<div class="my-8 space-y-3">
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    📊 আয়াত ৩০:৩৯-এর মূল শব্দসমূহের রূপতাত্ত্বিক ও ধারণাগত ম্যাট্রিক্স
  </h3>
  <div class="overflow-x-auto rounded-2xl border border-border shadow-xs">
    <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
      <thead class="bg-muted/80 text-foreground font-bold border-b border-border">
        <tr>
          <th class="py-3.5 px-4 font-bold">কুরআনিক শব্দ</th>
          <th class="py-3.5 px-4 font-bold">মূলধাতু (Root)</th>
          <th class="py-3.5 px-4 font-bold">প্রচলিত অনুবাদ</th>
          <th class="py-3.5 px-4 font-bold text-primary">গভীর ধারণাগত অর্থপরিসর (Semantic Scope)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-foreground/90">
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">رِبًا (ribā)</td>
          <td class="py-3 px-4 font-mono text-xs">ر ب و (r-b-w)</td>
          <td class="py-3 px-4">সুদ / বাড়তি</td>
          <td class="py-3 px-4">অতিরিক্ত স্ফীতি, একতরফা কৃত্রিম বৃদ্ধি বা উদ্বৃত্ত।</td>
        </tr>
        <tr class="hover:bg-muted/20 bg-muted/5">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">لِّيَرْبُوَا۟ (li-yarbuwā)</td>
          <td class="py-3 px-4 font-mono text-xs">ر ب و (r-b-w)</td>
          <td class="py-3 px-4">যাতে বৃদ্ধি পায়</td>
          <td class="py-3 px-4">উদ্দেশ্যমূলক সম্প্রসারণ; মানবীয় প্রত্যাশায় স্ফীত হওয়া।</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">أَمْوَالِ النَّاسِ</td>
          <td class="py-3 px-4 font-mono text-xs">م و ل + ن و س</td>
          <td class="py-3 px-4">মানুষের সম্পদ</td>
          <td class="py-3 px-4 font-semibold text-foreground">মানুষের অধিকারভুক্ত, নিয়ন্ত্রিত বা অর্জিত সকল মূল্যবান উপাত্ত।</td>
        </tr>
        <tr class="hover:bg-muted/20 bg-muted/5">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">فَلَا يَرْبُوا۟</td>
          <td class="py-3 px-4 font-mono text-xs">ر ب ও (r-b-w)</td>
          <td class="py-3 px-4">তা বৃদ্ধি পায় না</td>
          <td class="py-3 px-4">ঐশ্বরিক মানদণ্ডে সে আপাত প্রবৃদ্ধিকে বাতিল বা অকার্যকর ঘোষণা।</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">زَكَوٰةٍ (zakāh)</td>
          <td class="py-3 px-4 font-mono text-xs">ز ك و / ز ك ا</td>
          <td class="py-3 px-4">যাকাত / দান</td>
          <td class="py-3 px-4">পরিশুদ্ধতা, সামগ্রিক কল্যাণকর প্রবৃদ্ধি ও সুষম ভারসাম্যপূর্ণ বিকাশ।</td>
        </tr>
        <tr class="hover:bg-muted/20 bg-muted/5">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">وَجْهَ اللَّهِ (wajha llāh)</td>
          <td class="py-3 px-4 font-mono text-xs">و ج ه (w-j-h)</td>
          <td class="py-3 px-4">আল্লাহর মুখ / সন্তুষ্টি</td>
          <td class="py-3 px-4">আল্লাহর উদ্দেশ্যের অভিমুখ; পরম স্রষ্টার সাথে আত্মিক ও পদ্ধতিগত সংযোগ।</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">الْمُضْعِفُونَ</td>
          <td class="py-3 px-4 font-mono text-xs">ض ع ف (ḍ-ʿ-f)</td>
          <td class="py-3 px-4">বহুগুণ লাভকারী</td>
          <td class="py-3 px-4">গুণিতক হারে অনন্ত ও অবিনশ্বর প্রকৃত বৃদ্ধির অধিকারী দল।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<hr class="my-8 border-border/80" />

<!-- ১. মূল প্রশ্ন -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ১. মূল প্রশ্ন: أَمْوَال (amwāl) কি শুধু “টাকা-পয়সা”?
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতে ব্যবহৃত হয়েছে: <strong>أَمْوَالِ النَّاسِ (amwāli n-nās)</strong>। প্রচলিত অনুবাদ:
  </p>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-lg sm:text-xl font-serif text-foreground font-semibold my-4">
    “মানুষের সম্পদ”
  </blockquote>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই অনুবাদ ভুল নয়। কিন্তু মৌলিক প্রশ্ন হচ্ছে, <strong>“সম্পদ” বলতে এখানে ঠিক কী বোঝানো হচ্ছে?</strong>
  </p>

  <ul class="list-disc list-inside space-y-2 text-base sm:text-lg font-serif text-foreground/90 pl-2">
    <li><strong>أَمْوَال (amwāl)</strong> হলো <strong>مَال (māl)</strong>-এর বহুবচন।</li>
    <li><strong>مَال (māl)</strong> শব্দটির মূলধাতু সাধারণভাবে <strong>م و ل (m-w-l)</strong> হিসেবে দেওয়া হয়।</li>
    <li>আরবি <strong>مَال (māl)</strong> বলতে এমন বস্তু বা সম্পদ বোঝাতে পারে যা মানুষের অধিকারভুক্ত, যার ওপর তার মালিকানা বা নিয়ন্ত্রণ রয়েছে এবং যা সে অর্জন বা সংরক্ষণ করে।</li>
  </ul>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অতএব “সম্পদ” এর একটি যথার্থ অভিধানগত অনুবাদ। কিন্তু এখানেই বিশ্লেষণ শেষ হয় না। কারণ কুরআন কোনো শব্দকে শুধু অভিধানের একটি অর্থে ব্যবহার করেছে ধরে নেওয়া যায় না। শব্দটির অর্থ নির্ধারণ করতে হয় <strong>বাক্য, প্রসঙ্গ এবং কুরআনের অন্যান্য ব্যবহার</strong> মিলিয়ে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ২. কেন্দ্রীয় শব্দ -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ২. আয়াতের কেন্দ্রীয় শব্দ: رِبًا (ribā)
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>رِبًا (ribā)</strong> এসেছে মূলধাতু: <strong>ر ب و (r-b-w)</strong>, উচ্চারণ: <em>ra-ba-wa</em>।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই মূলের মৌলিক ধারণার মধ্যে রয়েছে:
  </p>

  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-base font-serif text-foreground/90 my-3">
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center gap-2">
      <span class="text-primary font-bold">✔</span> বৃদ্ধি পাওয়া
    </li>
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center gap-2">
      <span class="text-primary font-bold">✔</span> বেড়ে ওঠা
    </li>
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center gap-2">
      <span class="text-primary font-bold">✔</span> প্রবৃদ্ধি লাভ করা
    </li>
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center gap-2">
      <span class="text-primary font-bold">✔</span> কোনো কিছুর ওপর অতিরিক্ত হওয়া
    </li>
  </ul>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    একই আয়াতে আমরা পাই: <strong>لِّيَرْبُوَا (li-yarbuwā)</strong>। মূল: <strong>رَبَا / يَرْبُو (raba / yarbū)</strong>। অর্থের কেন্দ্র:
  </p>

  <blockquote class="p-4 rounded-xl bg-secondary/40 border-l-4 border-amber-500 font-serif italic text-base sm:text-lg text-foreground">
    “যাতে তা বৃদ্ধি পায়।”
  </blockquote>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অর্থাৎ <strong>رِبًا (ribā)</strong> এবং <strong>يَرْبُو (yarbū)</strong> একই অর্থক্ষেত্রের সঙ্গে সম্পর্কিত। এটি অত্যন্ত গুরুত্বপূর্ণ; কারণ আয়াতটি শুরু থেকেই <strong>বৃদ্ধি</strong> ধারণাকে সামনে নিয়ে আসছে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ৩. মানুষের সম্পদের মধ্যে বৃদ্ধি -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৩. “মানুষের সম্পদের মধ্যে বৃদ্ধি”
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতের অংশ: <strong>لِّيَرْبُوَا۟ فِيٓ أَمْوَٰلِ ٱلنَّاسِ</strong> (উচ্চারণ: <em>li-yarbuwā fī amwāli n-nās</em>)।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    শব্দে শব্দে বিশ্লেষণ:
  </p>

  <ol class="list-decimal list-inside space-y-2 text-base sm:text-lg font-serif text-foreground/90 pl-2">
    <li><strong>لِـ (li)</strong> = জন্য / যাতে</li>
    <li><strong>يَرْبُوَا (yarbuwā)</strong> = বৃদ্ধি পায়</li>
    <li><strong>فِي (fī)</strong> = মধ্যে / ভেতরে</li>
    <li><strong>أَمْوَال (amwāl)</strong> = সম্পদসমূহ</li>
    <li><strong>النَّاس (an-nās)</strong> = মানুষদের</li>
  </ol>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সুতরাং একটি অত্যন্ত কাছাকাছি rendering হতে পারে:
  </p>

  <blockquote class="p-4 rounded-xl bg-primary/10 border-l-4 border-primary font-serif font-semibold text-lg text-primary">
    “যাতে তা মানুষের সম্পদের মধ্যে বৃদ্ধি পায়।”
  </blockquote>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে <strong>فِي (fī)</strong> গুরুত্বপূর্ণ। এটি “মধ্যে” বা “ভিতরে” অর্থের preposition। অর্থাৎ আয়াতটি শুধু কোনো কিছু “মানুষকে দেওয়া” বলছে না; বরং এমন একটি বৃদ্ধির কথা বলছে যা <strong>মানুষের amwāl-এর মধ্যে</strong> সংঘটিত হবে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ৪. বৃদ্ধিকে প্রত্যাখ্যান -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৪. কিন্তু আয়াত সঙ্গে সঙ্গে সেই বৃদ্ধিকে প্রত্যাখ্যান করছে
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এর পরেই বলা হচ্ছে: <strong>فَلَا يَرْبُوا۟ عِندَ ٱللَّهِ</strong> (উচ্চারণ: <em>fa-lā yarbū ʿinda llāh</em>)। অর্থ:
  </p>

  <blockquote class="p-4 rounded-xl bg-rose-500/10 border-l-4 border-rose-500 font-serif font-semibold text-base sm:text-lg text-foreground">
    “কিন্তু তা আল্লাহর কাছে বৃদ্ধি পায় না।”
  </blockquote>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে একই ক্রিয়া আবার এসেছে: <strong>يَرْبُوا (yarbū)</strong>। অর্থাৎ মানুষের দৃষ্টিতে একটি বৃদ্ধি ঘটতে পারে, কিন্তু সেই বৃদ্ধি আল্লাহর কাছে প্রকৃত বৃদ্ধি হিসেবে গণ্য নাও হতে পারে।
  </p>

  <div class="p-5 rounded-2xl bg-secondary/80 border border-border text-center space-y-2 my-4">
    <div class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">তৈরি হওয়া গভীর দ্বৈততা</div>
    <div class="text-lg sm:text-xl font-bold font-serif text-primary">
      মানুষের amwāl-এর মধ্যে বৃদ্ধি &nbsp; ⟷ &nbsp; আল্লাহর কাছে বৃদ্ধি
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অর্থাৎ প্রশ্নটি শুধু “কত টাকা বাড়ল?” নয়। প্রশ্নটি হলো:
  </p>

  <blockquote class="p-4 rounded-xl bg-secondary/40 border-l-4 border-primary font-serif italic text-lg sm:text-xl text-foreground font-semibold">
    “যে বৃদ্ধিকে মানুষ বৃদ্ধি হিসেবে গণ্য করছে, সেটি কি আল্লাহর মানদণ্ডেও প্রকৃত বৃদ্ধি?”
  </blockquote>
</section>

<hr class="my-8 border-border/80" />

<!-- ৫. বিস্তৃত অর্থের সম্ভাবনা -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৫. এখানেই أَمْوَال (amwāl)-এর বিস্তৃত অর্থের সম্ভাবনা
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    যদি <strong>أَمْوَال (amwāl)</strong>-কে কেবল “টাকা” হিসেবে অনুবাদ করা হয়, তাহলে আয়াতটি খুব দ্রুত একটি নির্দিষ্ট আর্থিক লেনদেনের বিধানে সীমাবদ্ধ হয়ে যায়। কিন্তু <strong>مَال (māl)</strong>-এর ধারণা “টাকা”র চেয়ে অনেক বিস্তৃত। “সম্পদ” বলতে অর্থ, সম্পত্তি, মালিকানাধীন বস্তু, অর্জিত মূল্য ইত্যাদি বোঝাতে পারে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    তাই “সম্পদ” অনুবাদটি রাখা যেতে পারে; কিন্তু এটিকে শুধু আধুনিক অর্থে <strong>cash / money</strong> হিসেবে সীমাবদ্ধ করা ভাষাগতভাবে প্রয়োজনীয় নয়। আর এখানেই আরও একটি সম্ভাবনা দেখা যায়:
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>أَمْوَالِ النَّاسِ (amwāli n-nās)</strong> মানুষের দৃশ্যমান বস্তুগত সম্পদের পাশাপাশি মানুষের <strong>অর্জিত মূল্য, অধিকার, মালিকানা বা ভোগযোগ্য সম্পদের বৃহত্তর ধারণা</strong> নির্দেশ করছে কি না, সেটি কুরআনের সামগ্রিক ব্যবহার দেখে পরীক্ষা করা দরকার।
  </p>

  <div class="my-6 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
    <p class="font-serif text-base sm:text-lg text-foreground leading-relaxed">
      অতএব <em>“أَمْوَال (amwāl) অবশ্যই রূপক”</em> — এমন একতরফা সিদ্ধান্ত এখনই দেওয়া ঠিক হবে না। বরং বলা বেশি নির্ভুল:
    </p>
    <blockquote class="font-serif font-bold text-lg sm:text-xl text-primary leading-relaxed pl-2 border-l-2 border-primary">
      أَمْوَال (amwāl)-এর আক্ষরিক অর্থ সম্পদ হলেও, ৩০:৩৯-এ এর অর্থকে শুধু টাকা-পয়সার মধ্যে সীমাবদ্ধ করার যথেষ্ট ভাষাগত কারণ নেই। এটি মানুষের অধিকারভুক্ত ও মূল্যবান সম্পদের একটি বিস্তৃত ধারণা বহন করতে পারে।
    </blockquote>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- ৬. দ্বিতীয় অংশ বনাম প্রথম অংশ -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৬. আয়াতের দ্বিতীয় অংশ প্রথম অংশের বিপরীতে দাঁড় করানো হয়েছে
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতের দ্বিতীয় অংশ:
  </p>

  <div class="p-4 rounded-xl bg-secondary/50 border border-border">
    <p class="text-xl sm:text-2xl font-arabic text-right text-primary font-medium">
      وَمَآ ءَاتَيْتُم مِّن زَكَوٰةٍ تُرِيدُونَ وَجْهَ ٱللَّهِ
    </p>
    <p class="text-sm font-sans text-muted-foreground italic mt-2">
      উচ্চারণ: Wa mā ātaytum min zakātin turīdūna wajha llāh.
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে এসেছে: <strong>زَكَوٰة (zakāh)</strong>। এর মূলধাতু: <strong>ز ك و (z-k-w)</strong>, এবং সংশ্লিষ্ট আরবি মূলধাতু <strong>ز ك ا (z-k-a)</strong>-এর অর্থক্ষেত্রে রয়েছে:
  </p>

  <ul class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-base font-serif text-foreground/90 my-3">
    <li class="p-2.5 rounded-lg bg-secondary/50 border border-border/60 text-center font-semibold">১. বৃদ্ধি</li>
    <li class="p-2.5 rounded-lg bg-secondary/50 border border-border/60 text-center font-semibold">২. বিকাশ</li>
    <li class="p-2.5 rounded-lg bg-secondary/50 border border-border/60 text-center font-semibold">৩. পরিশুদ্ধতা</li>
    <li class="p-2.5 rounded-lg bg-secondary/50 border border-border/60 text-center font-semibold">৪. উন্নতি</li>
    <li class="p-2.5 rounded-lg bg-secondary/50 border border-border/60 text-center font-semibold col-span-2 sm:col-span-2 text-primary">৫. কল্যাণকর প্রবৃদ্ধি</li>
  </ul>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অর্থাৎ আশ্চর্যজনকভাবে <strong>رِبًا (ribā)</strong> এবং <strong>زَكَوٰة (zakāh)</strong> দুটিই বৃদ্ধির ধারণার সঙ্গে যুক্ত। কিন্তু কুরআন তাদের ফলকে বিপরীতভাবে উপস্থাপন করছে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ৭. দুই ধরনের বৃদ্ধি ও টেবিল ২ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৭. দুই ধরনের বৃদ্ধি: কুরআনিক কাঠামোর তুলনা
    </h2>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <!-- প্রথম পথ -->
    <div class="p-5 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-3">
      <div class="font-bold text-base text-destructive flex items-center gap-1.5">
        <span>❌ প্রথম ধারা (স্বার্থের স্ফীতি):</span>
      </div>
      <div class="font-mono text-sm sm:text-base font-semibold text-foreground">
        رِبًا → يَرْبُو → أَمْوَالِ النَّاس
      </div>
      <p class="text-sm font-sans italic text-muted-foreground">Ribā → yarbū → amwāl an-nās</p>
      <p class="text-sm font-serif text-foreground/90">মানুষের সম্পদের মধ্যে আপাত বৃদ্ধি।</p>
      <div class="p-2.5 rounded-lg bg-background text-sm font-semibold text-destructive border border-destructive/20">
        فَلَا يَرْبُوا عِندَ اللَّهِ (আল্লাহর কাছে তা বাড়ে না)
      </div>
    </div>

    <!-- দ্বিতীয় পথ -->
    <div class="p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
      <div class="font-bold text-base text-primary flex items-center gap-1.5">
        <span>✔ দ্বিতীয় ধারা (কল্যাণের প্রবৃদ্ধি):</span>
      </div>
      <div class="font-mono text-sm sm:text-base font-semibold text-foreground">
        زَكَوٰة → وَجْهَ اللَّه → الْمُضْعِفُون
      </div>
      <p class="text-sm font-sans italic text-muted-foreground">Zakāh → wajh Allāh → al-muḍʿifūn</p>
      <p class="text-sm font-serif text-foreground/90">আল্লাহর সন্তুষ্টি ও সামগ্রিক পরিশুদ্ধি।</p>
      <div class="p-2.5 rounded-lg bg-background text-sm font-semibold text-primary border border-primary/20">
        الْمُضْعِفُونَ (তারাই বহুগুণ বৃদ্ধি অর্জনকারী)
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এবং শেষ শব্দ: <strong>الْمُضْعِفُونَ (al-muḍʿifūn)</strong>। মূলধাতু: <strong>ض ع ف (ḍ-ʿ-f)</strong>। অর্থক্ষেত্র: <em>বহুগুণ করা, বৃদ্ধি করা, একাধিক গুণে পরিণত করা</em>। অর্থাৎ আয়াতের শেষেও আবার <strong>বৃদ্ধির ধারণা</strong> ফিরে এসেছে।
  </p>

  <!-- টেবিল ২: বৃদ্ধির দুই বিপরীতমুখী মডেল -->
  <div class="my-6 space-y-2">
    <h3 class="text-base sm:text-lg font-bold font-serif text-foreground">
      📋 ছক: বৃদ্ধির দুটি ভিন্ন অর্থনৈতিক ও নৈতিক মডেলের তুলনামূলক বিশ্লেষণ
    </h3>
    <div class="overflow-x-auto rounded-2xl border border-border shadow-xs">
      <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
        <thead class="bg-muted/80 text-foreground font-bold border-b border-border">
          <tr>
            <th class="py-3 px-4 font-bold">তুলনার ক্ষেত্র</th>
            <th class="py-3 px-4 font-bold text-rose-500">১. মানুষের আমওয়ালের বৃদ্ধি (Ribā Model)</th>
            <th class="py-3 px-4 font-bold text-primary">২. আল্লাহর নৈকট্যমূলক বৃদ্ধি (Zakāh Model)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60 text-foreground/90">
          <tr class="hover:bg-muted/20">
            <td class="py-3 px-4 font-bold text-foreground">মৌলিক তাড়না</td>
            <td class="py-3 px-4">ব্যক্তিগত লাভের আকাঙ্ক্ষা বা একতরফা উদ্বৃত্ত আদায়।</td>
            <td class="py-3 px-4 text-primary font-medium">আল্লাহর সন্তুষ্টি ও সামষ্টিক নৈতিক বিকাশ।</td>
          </tr>
          <tr class="hover:bg-muted/20 bg-muted/5">
            <td class="py-3 px-4 font-bold text-foreground">বৃদ্ধির ক্ষেত্র</td>
            <td class="py-3 px-4">মানুষের অধিকারভুক্ত দৃশ্যমান সম্পদের ভেতরে (فِي أَمْوَالِ النَّاسِ)।</td>
            <td class="py-3 px-4 text-primary font-medium">আল্লাহর মানদণ্ডে ও পরম নৈতিক বাস্তবতায় (عِندَ اللَّهِ)।</td>
          </tr>
          <tr class="hover:bg-muted/20">
            <td class="py-3 px-4 font-bold text-foreground">মানুষের দৃষ্টিতে মূল্যায়ন</td>
            <td class="py-3 px-4">উদ্বৃত্ত অংক বেড়ে যাওয়া (apparent increase)।</td>
            <td class="py-3 px-4 text-primary font-medium">দৃশ্যত হাতছাড়া হওয়া বা দান মনে হলেও তা বীজবপন।</td>
          </tr>
          <tr class="hover:bg-muted/20 bg-muted/5">
            <td class="py-3 px-4 font-bold text-foreground">আল্লাহর মানদণ্ডে পরিণতি</td>
            <td class="py-3 px-4 font-semibold text-rose-500">ফলাফল শূন্য: فَلَا يَرْبُوا۟ (বৃদ্ধি পায় না)।</td>
            <td class="py-3 px-4 font-semibold text-primary">বহুগুণ গুণিতক: هُمُ الْمُضْعِفُونَ (অনন্ত বৃদ্ধি)।</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- ৮. তাহলে আয়াতটি কী বলছে? -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৮. তাহলে আয়াতটি কী বলছে?
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতের ভাষাগত কাঠামোকে খুব সরলভাবে সাজালে:
  </p>

  <div class="p-6 rounded-2xl bg-secondary/50 border border-border/80 font-serif space-y-2 text-center text-sm sm:text-base">
    <div class="font-bold text-primary">رِبًا (ribā)</div>
    <div class="text-muted-foreground">↓</div>
    <div class="font-bold text-foreground">يَرْبُو (yarbū)</div>
    <div class="text-muted-foreground">↓</div>
    <div class="font-bold text-foreground">أَمْوَالِ النَّاس (amwāli n-nās)</div>
    <div class="text-muted-foreground">↓</div>
    <div class="font-semibold text-foreground">মানুষের সম্পদের মধ্যে আপাত বৃদ্ধি</div>
    <div class="text-muted-foreground">↓</div>
    <div class="font-bold text-rose-500">فَلَا يَرْبُوا عِندَ اللَّه (fa-lā yarbū ʿinda llāh)</div>
    <div class="text-sm text-muted-foreground italic">আল্লাহর কাছে সেই বৃদ্ধি বৃদ্ধি নয়।</div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 text-center font-bold">
    — অন্যদিকে —
  </p>

  <div class="p-6 rounded-2xl bg-primary/10 border border-primary/20 font-serif space-y-2 text-center text-sm sm:text-base">
    <div class="font-bold text-primary">زَكَوٰة (zakāh)</div>
    <div class="text-muted-foreground">↓</div>
    <div class="font-bold text-foreground">وَجْهَ اللَّه (wajh Allāh)-এর অভিমুখে</div>
    <div class="text-muted-foreground">↓</div>
    <div class="font-bold text-primary text-lg">الْمُضْعِفُون (al-muḍʿifūn)</div>
    <div class="text-sm text-primary font-semibold">ঐশ্বরিক মানদণ্ডে বহুগুণ প্রকৃত বৃদ্ধি।</div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অর্থাৎ আয়াতটি শুধু দুই ধরনের লেনদেনের নাম বলছে না। এটি <strong>বৃদ্ধির দুটি মূল্যায়ন-পদ্ধতি</strong> পাশাপাশি স্থাপন করছে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ৯. وَجْهُ اللَّهِ এবং ৪:৮২ ফিল্টার -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৯. “وَجْهُ اللَّهِ (wajh Allāh)” — এখানেও আক্ষরিক অনুবাদ যথেষ্ট নয়
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতে আছে: <strong>تُرِيدُونَ وَجْهَ ٱللَّهِ</strong> (উচ্চারণ: <em>turīdūna wajha llāh</em>)। প্রচলিত আক্ষরিক অনুবাদ: <em>“তোমরা আল্লাহর মুখ কামনা কর।”</em>
  </p>

  <!-- ৪:৮২ মেথডোলজি বক্স -->
  <div class="my-6 p-6 rounded-2xl bg-secondary/80 border border-primary/30 space-y-3">
    <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
      <span>📖</span> পদ্ধতিগত মূলনীতি — সূরা আন-নিসা (৪:৮২)
    </div>
    <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>
    <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">
      Afalā yatadabbarūna l-qurʾān; wa-law kāna min ʿindi ghayri llāhi la-wajadū fīhi ikhtilāfan kathīrā.
    </p>
    <p class="text-sm sm:text-base font-serif text-foreground/90 border-t border-border pt-2">
      <strong>মূলভাব:</strong> কুরআনের শব্দকে বিচ্ছিন্নভাবে না দেখে তার সামগ্রিক ব্যবহারের সাথে মিলিয়ে দেখতে হবে। কুরআনে কোনো পরস্পরবিরোধিতা বা অসংগতি নেই।
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    তাই <strong>وَجْه (wajh)</strong>-এর অর্থ এখানে কেবল শারীরিক “মুখ” কি না, সেটি অন্য আয়াতের ব্যবহার দেখে নির্ণয় করতে হবে। এখানে “আল্লাহর অভিমুখ”, “আল্লাহকে উদ্দেশ্য করে”, অথবা “আল্লাহর উদ্দেশ্য/সন্তুষ্টির অভিমুখে” ধরনের অর্থের সম্ভাবনা পরীক্ষা করা যায়।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ১০. তাহলে কি ৩০:৩৯ শুধু সুদের আয়াত নয়? -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ১০. তাহলে কি ৩০:৩৯ শুধু সুদের আয়াত নয়?
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে অত্যন্ত সতর্ক থাকা জরুরি। আয়াতটি অর্থনৈতিক লেনদেনের সঙ্গে সম্পর্কিত হতে পারে। <strong>رِبًا (ribā)</strong>-এর আর্থিক অর্থ অস্বীকার করার কোনো প্রয়োজন নেই।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিন্তু একই সঙ্গে এটাও বলা যায় না যে: <em>“رِبًا মানেই সরাসরি আধুনিক ব্যাংকিংয়ের সুদ।”</em> কারণ আধুনিক “interest” একটি নির্দিষ্ট আর্থিক-প্রযুক্তিগত কাঠামো। কুরআনের <strong>رِبًا (ribā)</strong> শব্দকে তার নিজস্ব আরবি অর্থক্ষেত্র, কুরআনিক ব্যবহার এবং প্রসঙ্গের ভিত্তিতে বুঝতে হবে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    একইভাবে: <strong>أَمْوَال (amwāl) = শুধু টাকা</strong> — এটিও ভাষাগতভাবে সীমাবদ্ধ করা প্রয়োজনীয় নয়। বরং আয়াতের ভাষা এমন একটি বৃহত্তর ধারণার দিকে ইঙ্গিত করতে পারে যেখানে <strong>মানুষের অধিকারভুক্ত সম্পদ বা মূল্যমানের মধ্যে প্রত্যাশিত বৃদ্ধি</strong> এবং <strong>আল্লাহর মানদণ্ডে প্রকৃত বৃদ্ধি</strong> একে অপরের বিপরীতে দাঁড়িয়েছে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ১১. একটি গুরুত্বপূর্ণ পার্থক্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ১১. একটি গুরুত্বপূর্ণ পার্থক্য: তিনটি পৃথক স্তর
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে তিনটি বিষয় পরিষ্কারভাবে আলাদা করা দরকার:
  </p>

  <div class="space-y-4 font-serif">
    <!-- ১. পর্যবেক্ষণ -->
    <div class="p-5 rounded-2xl bg-secondary/50 border border-border/80 space-y-2">
      <h3 class="text-lg font-bold text-primary flex items-center gap-2">
        <span class="size-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-sans">১</span>
        সরাসরি টেক্সট পর্যবেক্ষণ (Observation)
      </h3>
      <p class="text-base leading-relaxed text-foreground/90">
        কুরআন বলছে: <strong>رِبًا (ribā)</strong> → <strong>يَرْبُو (yarbū)</strong> → <strong>أَمْوَالِ النَّاس (amwāli n-nās)</strong> এবং সেই বৃদ্ধি: <strong>فَلَا يَرْبُوا عِندَ اللَّه</strong>। অন্যদিকে: <strong>زَكَوٰة (zakāh)</strong> → <strong>الْمُضْعِفُون (al-muḍʿifūn)</strong>।
      </p>
    </div>

    <!-- ২. ভাষাগত ডিডাকশন -->
    <div class="p-5 rounded-2xl bg-secondary/50 border border-border/80 space-y-2">
      <h3 class="text-lg font-bold text-primary flex items-center gap-2">
        <span class="size-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-sans">২</span>
        ভাষাগত সিদ্ধান্ত (Linguistic Deduction)
      </h3>
      <p class="text-base leading-relaxed text-foreground/90">
        এখানে “বৃদ্ধি” ধারণাটি আয়াতের কেন্দ্রীয় <strong>semantic axis</strong> (অর্থের মূল অক্ষ)।
      </p>
    </div>

    <!-- ৩. সতর্কতা -->
    <div class="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
      <h3 class="text-lg font-bold text-amber-500 flex items-center gap-2">
        <span class="size-6 rounded-full bg-amber-500/20 text-amber-500 text-xs flex items-center justify-center font-sans">৩</span>
        যে সিদ্ধান্ত এখনই দেওয়া উচিত নয় (Methodological Caution)
      </h3>
      <p class="text-base leading-relaxed text-foreground/90">
        <strong>أَمْوَال (amwāl) অবশ্যই কেবল রূপক</strong>, অথবা <strong>رِبًا অবশ্যই কেবল আধুনিক ব্যাংকিং সুদ</strong>—এমন চূড়ান্ত সিদ্ধান্ত কেবল এই একটি আয়াতের ভিত্তিতে দেওয়া যায় না। কুরআনের অন্যান্য <strong>مَال / أَمْوَال</strong>, <strong>ر ب و</strong>, <strong>ز ك و / ز ك ا</strong> এবং <strong>ض ع ف</strong>-এর ব্যবহারও একত্রে পরীক্ষা করতে হবে।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- উপসংহার -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      উপসংহার
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা আর-রূম ৩০:৩৯-এ “মানুষের সম্পদ” অনুবাদটি নিজে ভুল নয়। <strong>أَمْوَال (amwāl)</strong>-এর স্বাভাবিক অর্থের মধ্যেই সম্পদ, মালিকানাধীন মূল্য ও অধিকারভুক্ত বস্তু রয়েছে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিন্তু <strong>أَمْوَال (amwāl)</strong>-কে শুধু “টাকা” হিসেবে সংকুচিত করা আরবি শব্দটির সম্ভাব্য অর্থপরিসরকে অযথা ছোট করে দেয়।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আর আয়াতের সবচেয়ে গুরুত্বপূর্ণ বৈশিষ্ট্য হলো, এখানে <strong>رِبًا (ribā)</strong>, <strong>يَرْبُو (yarbū)</strong>, <strong>زَكَوٰة (zakāh)</strong> এবং <strong>الْمُضْعِفُون (al-muḍʿifūn)</strong>—সবকিছুই কোনো না কোনোভাবে <strong>বৃদ্ধি</strong> ধারণার সঙ্গে যুক্ত।
  </p>

  <blockquote class="p-6 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/10 to-transparent border-l-4 border-primary text-base sm:text-xl font-serif text-foreground font-semibold leading-relaxed my-6 shadow-xs">
    “তাই ৩০:৩৯-এর গভীর প্রশ্ন সম্ভবত শুধু ‘কত সম্পদ বাড়ল?’ নয়; এটি আরও মৌলিক প্রশ্ন: <span class="text-primary">মানুষ যে বৃদ্ধিকে বৃদ্ধি মনে করছে, কুরআনের মানদণ্ডে সেটিই কি প্রকৃত বৃদ্ধি?</span>”
  </blockquote>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই প্রশ্নের উত্তর খুঁজতে হলে <strong>অর্থনৈতিক অঙ্কের পাশাপাশি কুরআনের semantic system</strong>-টিও দেখতে হবে। আর সেখানেই <strong>أَمْوَال (amwāl)</strong>-এর সম্ভাব্য বিস্তৃত বা ধারণাগত অর্থটি তাৎপর্যপূর্ণ হয়ে ওঠে।
  </p>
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
  category_id: categoryData.id,
  category_ids: [categoryData.id, "9397b0e6-f196-47a1-80bd-fdfc98f82015"],
  tags: tags,
  author: authorData,
  category: categoryData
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
  category_id: categoryData.id,
  category_ids: [categoryData.id, "9397b0e6-f196-47a1-80bd-fdfc98f82015"],
  tags: tags,
  author: authorData,
  category: categoryData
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
  // Remove old occurrence if present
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
const sqlFilePath = path.resolve('scripts/insert_surah_30_39_article.sql');
// Escape single quotes for SQL string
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
  '${categoryData.id}',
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
console.log('✅ scripts/insert_surah_30_39_article.sql created successfully.');
console.log('🎉 Article setup complete!');

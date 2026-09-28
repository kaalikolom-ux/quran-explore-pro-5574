import fs from 'fs';
import path from 'path';

const ARTICLE_ID = "9826463c-8df1-4b3b-b3b6-d3ffe50d6c60";
const SLUG = "literal-translation-pitfalls-and-quranic-coherence";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.
const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "আক্ষরিক অনুবাদের বিভ্রান্তি ও কুরআনের অলৌকিক অবৈপরীত্য: একটি মনস্তাত্ত্বিক ও আধ্যাত্মিক পুনর্পাঠ";
const TITLE_EN = "The Pitfalls of Literal Translation and the Quran’s Miraculous Incoherence-Free Structure: A Psychological and Spiritual Re-reading";

const EXCERPT_BN = "সূরা আত-তাওবাহর ৯:৫ আয়াতের আক্ষরিক অনুবাদের বিভ্রান্তি নিরসনে ৯:১-৪ আয়াতের মনস্তাত্ত্বিক বিশ্লেষণ, আল্লাহর হাত ও চেহারার রূপক ভাষা এবং ৪:৮২ ফিল্টারের আলোকে এক অনন্য অবৈপরীত্যহীন পুনর্পাঠ।";
const EXCERPT_EN = "Resolving the literalist pitfalls of Surah At-Tawbah 9:5 through a psychological re-reading of verses 9:1-4, metaphorical language (Hand & Face of Allah), and the universal coherence filter of 4:82.";

const PUBLISHED_AT = "2026-09-28T19:10:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Subtitle & Quote -->
<div class="my-6">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
    <span>🧭 মনস্তাত্ত্বিক ও আধ্যাত্মিক পুনর্পাঠ</span>
  </div>
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “তারা কি কুরআন নিয়ে গভীর চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে প্রচুর বৈপরীত্য ও অসঙ্গতি পেত।” — সূরা আন-নিসা (৪:৮২)<br/>
    <span class="block mt-2 text-sm text-foreground/80 font-normal">
      পবিত্র কুরআনের এই শাশ্বত মূলনীতি নিশ্চিত করে যে, কুরআনের অভ্যন্তরীণ কাঠামোর মাঝে কোনো পরস্পরবিরোধী বক্তব্য থাকা অসম্ভব। অথচ, সূরা আত-তাওবাহর ৫ নম্বর (৯:৫) আয়াতের বহুল প্রচলিত আক্ষরিক অনুবাদটি লক্ষ্য করুন।
    </span>
  </blockquote>
</div>

<!-- Foundation Verse Card: 4:82 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অভ্যন্তরীণ অবৈপরীত্যের শাশ্বত ফিল্টার</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُواْ فِيهِ ٱخْتِلَٰفًا كَثِيرًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    উচ্চারণ: আফালা ইয়াতাদাব্বারূনাল কুরআন; ওয়া লাও কানা মিন ইনদি গায়রিল্লাহি লাওয়াজাদূ ফীহি খতিলাফান কাছীকা।
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>ভাবার্থ:</strong> “তারা কি কুরআন নিয়ে গভীর চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে প্রচুর বৈপরীত্য ও অসঙ্গতি পেত।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই আয়াতটি নিশ্চিত করে যে, <strong>কুরআনের অভ্যন্তরীণ কাঠামোর মাঝে কোনো পরস্পরবিরোধী বক্তব্য থাকা অসম্ভব</strong>। অথচ, সূরা আত-তাওবাহর ৫ নম্বর (৯:৫) আয়াতের বহুল প্রচলিত আক্ষরিক অনুবাদটি লক্ষ্য করুন:
</p>

<!-- Literal 9:5 Contrast Warning Box -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-destructive/20 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/15 text-destructive border border-destructive/30">
      ⚠️ প্রচলিত আক্ষরিক অনুবাদ — সূরা আত-তাওবাহ (৯:৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আক্ষরিকতার সংকট</span>
  </div>
  <blockquote class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed italic border-l-2 border-destructive/50 pl-4 py-1">
    “অতঃপর যখন নিষিদ্ধ মাসগুলো অতিবাহিত হয়ে যাবে, তখন তোমরা মুশরিকদেরকে যেখানেই পাও হত্যা কর এবং তাদেরকে পাকড়াও কর, তাদেরকে অবরোধ কর এবং তাদের জন্য প্রতিটি ঘাঁটিতে বসে থাক। তবে যদি তারা তাওবা করে এবং সালাত কায়েম করে, আর যাকাত দেয়, তাহলে তাদের পথ ছেড়ে দাও। নিশ্চয় আল্লাহ বড়ই ক্ষমাশীল, পরম দয়ালু।”
  </blockquote>
  <div class="mt-4 pt-3 border-t border-destructive/20 flex flex-col sm:flex-row items-start sm:items-center gap-2 text-xs sm:text-sm text-foreground/80">
    <span class="font-bold text-destructive">সংকট:</span>
    <span>প্রেক্ষাপটহীন এই প্রচলিত আক্ষরিক অনুবাদটি কুরআনের অন্য বহু শাশ্বত ও মৌলিক আয়াতের সাথে সরাসরি ১০০% সাংঘর্ষিক হয়ে দাঁড়ায় এবং মানুষকে দ্বীন থেকে দূরে সরিয়ে দেয়।</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  মানুষের তৈরি কোনো কাহিনীর আশ্রয় না নিয়ে, শুধুমাত্র কুরআনের নিজস্ব টেক্সট এবং এর গভীর আলঙ্কারিক ও রূপক ভাষার মনস্তাত্ত্বিক পর্যালোচনার মাধ্যমেই প্রমাণিত হয় যে এই প্রচলিত আক্ষরিক অনুবাদটি সম্পূর্ণ ভুল ও বিভ্রান্তিকর।
</p>

<hr class="my-8 border-border/60" />

<!-- Section 1 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">১</span>
  মূল ভিত্তি: ৯:১-৪ আয়াতের মনস্তাত্ত্বিক বিশ্লেষণ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  ৯:৫ আয়াতের কঠোরতাকে বুঝতে হলে তার ঠিক আগের ১ থেকে ৪ নম্বর আয়াতের শব্দ ও ভাবের গভীরতা বিবেচনা করা অনিবার্য। আসুন কোনো মনগড়া কাহিনী ছাড়া সরাসরি কুরআনের সেই বাণীগুলো পর্যালোচনা করি:
</p>

<!-- 9:1-2 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আত-তাওবাহ (৯:১-২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সম্পর্কচ্ছেদ ও আত্মদর্শনের সময়</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
    بَرَاءَةٌ مِّنَ ٱللَّهِ وَرَسُولِهِۦٓ إِلَى ٱلَّذِينَ عَٰهَدتُّم مِّنَ ٱلْمُشْرِكِينَ ۝ فَسِيحُواْ فِي ٱلْأَرْضِ أَرْبَعَةَ أَشْهُرٍ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Barāʾatun mina Allāhi wa-rasūlihi ilā alladhīna ʿāhadttum mina al-mushrikīn. Fa-sīḥū fī al-arḍi arbaʿata ash-hur.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>ভাবার্থ:</strong> “সম্পর্কচ্ছেদ করা হলো আল্লাহ ও তাঁর রাসূলের পক্ষ থেকে... অতঃপর তোমরা পরিভ্রমণ করো/অন্যায় হতে দূরে থাকো চার মাসকাল।”
  </div>
  
  <!-- Psychological Dimension Box -->
  <div class="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    <div class="flex items-center gap-2 font-bold text-primary mb-1.5">
      <span>🧠 মনস্তাত্ত্বিক রূপ:</span>
    </div>
    মানুষের চেতনা যখন কুপ্রবৃত্তি দ্বারা আক্রান্ত হয়, তখন স্রষ্টার পবিত্র শক্তি সেই কুবৃত্তির সাথে সম্পর্ক ছিন্ন করে (বারাআত)। এই 'চার মাস' হলো মানুষের নিজের ভুলগুলো বোঝার, আত্মদর্শন করার এবং অন্যায় থেকে দূরে থেকে মনকে শান্ত করার একটি নির্দিষ্ট আত্মশুদ্ধির সময়কাল।
  </div>
</div>

<!-- 9:3-4 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আত-তাওবাহ (৯:৩-৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">চেতনার ভারসাম্য ও শুভ শক্তির সুরক্ষা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
    إِلَّا ٱلَّذِينَ عَٰهَدتُّم مِّنَ ٱلْمُشْرِكِينَ ثُمَّ لَمْ يَنقُصُوكُمْ شَيْـًٔا وَلَمْ يُظَٰهِرُواْ عَلَيْكُمْ أَحَدًا فَأَتِمُّوٓاْ إِلَيْهِمْ عَهْدَهُمْ إِلَىٰ مُدَّتِهِمْ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Illā alladhīna ʿāhadttum mina al-mushrikīna thumma lam yanquṣūkum shayʾan wa-lam yuẓāhirū ʿalaykum aḥadan fa-atimmū ilayhim ʿahdahum ilā muddatihim.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>ভাবার্থ:</strong> “তবে অংশীবাদীদের (মুশরেকি কর্মের) মধ্যে যাদের সাথে তোমরা চুক্তিতে আবদ্ধ ও পরে যারা তোমাদের চুক্তি রক্ষায় কোনো ত্রুটি করেনি... তোমরা তাদের সাথে নির্দিষ্ট মেয়াদ পর্যন্ত চুক্তি পালন করো।”
  </div>
  
  <!-- Psychological Dimension Box -->
  <div class="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    <div class="flex items-center gap-2 font-bold text-primary mb-1.5">
      <span>🌱 মনস্তাত্ত্বিক রূপ:</span>
    </div>
    মানুষের মনের সব চিন্তাই খারাপ নয়। আপনার অবচেতনের যে ইতিবাচক শক্তি বা সুস্থ চিন্তাগুলো অন্যায়ের কাছে পুরোপুরি আত্মসমর্পণ করেনি (ত্রুটি করেনি), সেগুলোকে ধ্বংস করা যাবে না। মনস্তাত্ত্বিক রূপান্তরের সময় সেই শুভ চুক্তিগুলোকে রক্ষা করতে হবে। এই ৪টি আয়াতই প্রমাণ করে যে ৯:৫ আয়াতে কোনো নির্বিচার মানুষ হত্যার কথা বলা হচ্ছে না, বাণীটি মনের ভেতরের কুবৃত্তির বিন্যাসের কথাই বলছে।
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 2 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">২</span>
  আক্ষরিক অনুবাদের বড় বিপদ: আল্লাহর হাত ও চেহারা সংক্রান্ত বিভ্রান্তি
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের রূপক ও অলঙ্কারিক ভাষাগুলোকে যদি আক্ষরিকভাবে অনুবাদ করা হয়, তবে তা অত্যন্ত বিপদজনক এবং কুফরির সমতুল্য বিকৃতি ঘটায়। উদাহরণস্বরূপ আল্লাহর গুণাবলি সংক্রান্ত এই আয়াতগুলো লক্ষ্য করুন:
</p>

<!-- 2-Column Anthropomorphic Metaphor Cards -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Card 1: Hand of Allah -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2.5 py-1 rounded bg-primary/10 border border-primary/20">• আল্লাহর হাত (সূরা আল-ফাতহ, ১০ নম্বর আয়াত)</span>
        <span class="font-mono text-muted-foreground">يَدُ اللَّهِ</span>
      </div>
      <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
        إِنَّ ٱلَّذِينَ يُبَايِعُونَكَ إِنَّمَا يُبَايِعُونَ ٱللَّهَ يَدُ ٱللَّهِ فَوْقَ أَيْدِيهِمْ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">
        উচ্চারণ: ইন্নাল্লাযীনা ইয়ুবায়িঊনাকা ইন্নামা ইয়ুবায়িঊনাল্লাহ; ইয়াদুল্লাহি ফাওকা আইদীহিম।
      </p>
      <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
        <strong>প্রচলিত আক্ষরিক অনুবাদ:</strong> “...আল্লাহর হাত তাদের হাতের ওপর রয়েছে।”
      </div>
    </div>
    <div class="mt-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-serif text-foreground/90 leading-relaxed">
      <span class="font-bold text-destructive">বিপদ:</span> এই আয়াতের আক্ষরিক অনুবাদ করলে অর্থ দাঁড়াবে যে আল্লাহর মানুষের মতো শারীরিক কোনো অবয়ব বা হাত আছে! যা ইসলামের মূল ভিত্তি ‘তাওহীদ’-এর পরিপন্থী। এখানে "হাত" মূলত আল্লাহর সাহায্য, ক্ষমতা ও একচ্ছত্র রাজত্বকে নির্দেশ করে।
    </div>
  </div>

  <!-- Card 2: Face of Allah -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2.5 py-1 rounded bg-primary/10 border border-primary/20">• আল্লাহর চেহারা (সূরা আল-কাসাস, ৮৮ নম্বর আয়াত)</span>
        <span class="font-mono text-muted-foreground">وَجْهَهُ</span>
      </div>
      <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
        كُلُّ شَيْءٍ هَالِكٌ إِلَّا وَجْهَهُۥ ۚ لَهُ ٱلْحُكْمُ وَإِلَيْهِ تُرْجَعُونَ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">
        উচ্চারণ: কুল্লু শাইয়িন হালিকুন ইল্লা ওয়াজহাহ; লাহুল হুকমু ওয়া ইলাইহি তুরজাঊন।
      </p>
      <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
        <strong>প্রচলিত আক্ষরিক অনুবাদ:</strong> “...তাঁর চেহারা (মুখমণ্ডল) ব্যতীত সবকিছুই ধ্বংসশীল।”
      </div>
    </div>
    <div class="mt-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-serif text-foreground/90 leading-relaxed">
      <span class="font-bold text-destructive">বিপদ:</span> আক্ষরিক অনুবাদ করলে মনে হবে স্রষ্টার কেবল একটি মুখমণ্ডল বা অবয়ব আছে (নাউযুবিল্লাহ)। অথচ আরবি অলঙ্কার শাস্ত্রে ‘ওয়াজহ’ বা চেহারা বলতে আল্লাহর সমগ্র সত্তা ও তাঁর চিরন্তন অস্তিত্বকে বোঝানো হয়েছে।
    </div>
  </div>
</div>

<!-- Key Insight Callout -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>স্পষ্ট প্রমাণ:</strong> অতএব, এটি প্রমাণিত যে কোরআনের বহু আয়াত আক্ষরিক অনুবাদের ঊর্ধ্বে। ঠিক একইভাবে, ৯:৫ আয়াতের মতো যুদ্ধকালীন বা মনস্তাত্ত্বিক পরিভাষাকে আক্ষরিক অর্থে আটকে রাখলে তা মানুষের মাঝে হিংসা ও ধর্মের বিকৃতি ছড়ায়, যা অত্যন্ত বিপদজনক।
  </p>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 3 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৩</span>
  শব্দবিন্যাসের অলৌকিক প্রজ্ঞা: যেখানে সাধারণ লজিক স্তব্ধ হয়
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আল্লাহ যেভাবে কুরআনে বর্ণিত শব্দগুলো উপস্থাপন করেন, সেটার পেছনে আমাদের গভীর চিন্তা করার সুযোগ রয়েছে। আল্লাহ মানুষের জাগতিক লজিককে চ্যালেঞ্জ করে সূরা আল-মুলকের ২ নম্বর আয়াতে মৃত্যুকে আগে এনেছেন:
</p>

<!-- Ayah 67:2 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মুলক (৬৭:২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মৃত্যু ও জীবন</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    ٱلَّذِي خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    উচ্চারণ: আল্লাযী খালাকাল মাওতা ওয়াল হাযায়াতা লিইয়াবলুয়াকুম আইয়্যুকুম আহসানূ আমালা।
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>ভাবার্থ:</strong> “যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন, তোমাদেরকে পরীক্ষা করার জন্য—কে তোমাদের মধ্যে আমলের দিক থেকে উত্তম।”
  </div>
</div>

<!-- Ayah 2:28 Connection Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">কুরআনিক সমর্থন — সূরা আল-বাকারাহ (২:২৮)</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">أَمْوَٰتًا فَأَحْيَٰكُمْ</span>
  </div>
  <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
    كَيْفَ تَكْفُرُونَ بِٱللَّهِ وَكُنتُمْ أَمْوَٰتًا فَأَحْيَٰكُمْ ۖ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ ثُمَّ إِلَيْهِ تُرْجَعُونَ
  </p>
  <p class="text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50 leading-relaxed">
    “তোমরা কীভাবে আল্লাহর সাথে কুফরি করো? অথচ তোমরা ছিলে মৃত (নির্জীব), অতঃপর তিনি তোমাদের জীবিত করেছেন; আবার তিনি তোমাদের মৃত্যু দেবেন ও পুনরায় জীবিত করবেন।”
  </p>
</div>

<!-- Philosophy Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs">
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    আমরা এই পৃথিবীতে আসার আগে একটি দীর্ঘ সময় নিথর, প্রাণহীন জড় উপাদান (মাটি) হিসেবে ছিলাম, যা ছিল আমাদের প্রথম ‘মৃত’ অবস্থা। এই পরম সত্যটি আল্লাহ স্পষ্ট করেছেন ২:২৮ আয়াতে। পরীক্ষার ডেডলাইন বা সমাপ্তির ঘণ্টা (মৃত্যু) মাথায় রাখলে মানুষ যেমন সৎপথে চলে, এটি বোঝানোর জন্যই আল্লাহ ‘জীবন’-এর আগে ‘মৃত্যু’ শব্দটিকে উপস্থাপন করেছেন।
  </p>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 4 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৪</span>
  বিশ্বাসের স্বাধীনতা ও নবীর দায়িত্বের সাথে সাংঘর্ষিকতা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  প্রচলিত ৯:৫ অনুবাদে মানুষের স্বাধীনতা কেড়ে নেওয়ার যে রূপ দেখা যায়, তা কুরআনের মূল ও শাশ্বত আয়াতগুলোর সাথে সরাসরি সাংঘর্ষিক:
</p>

<!-- 5 Ayahs Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <!-- 2:256 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">• সূরা আল-বাকারাহ (২:২৫৬)</div>
      <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
        لَا إِكْرَاهَ فِي ٱلدِّينِ
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “দ্বীনের ব্যাপারে কোনো জবরদস্তি বা জোর খাটানো নেই।”
    </p>
  </div>

  <!-- 18:29 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">• সূরা আল-কাহাফ (১৮:২৯)</div>
      <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
        فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “যার ইচ্ছা বিশ্বাস করুক এবং যার ইচ্ছা প্রত্যাখ্যান (কুফরি) করুক।”
    </p>
  </div>

  <!-- 50:45 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">• সূরা কাফ (৫০:৪৫)</div>
      <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
        وَمَا أَنتَ عَلَيْهِم بِجَبَّارٍ
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “তুমি তাদের উপর কোনো জোর-জবরদস্তিকারী নও।”
    </p>
  </div>

  <!-- 88:21-22 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">• সূরা আল-গাশিয়াহ (৮৮:২১-২২)</div>
      <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
        فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ ۝ لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “সুতরাং তুমি উপদেশ দাও, তুমি তো কেবল একজন উপদেশদাতা। তুমি তাদের ওপর কোনো দারোগা নও।”
    </p>
  </div>

  <!-- 5:32 (Span 2) -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between md:col-span-2">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">• সূরা আল-মায়িদাহ (৫:৩২)</div>
      <p class="text-right font-arabic text-base sm:text-lg text-foreground leading-relaxed py-1" dir="rtl">
        مَن قَتَلَ نَفْسًۢا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي ٱلْأَرْضِ فَكَأَنَّمَا قَتَلَ ٱلنَّاسَ جَمِيعًا
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 pt-2 border-t border-border/50">
      “...যে ব্যক্তি কোনো নিরপরাধ মানুষকে হত্যা করল, সে যেন সমগ্র মানবজাতিকেই হত্যা করল।”
    </p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 5 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৫</span>
  ৯:৫ নম্বর আয়াতের সঠিক ও অবৈপরীত্যহীন ভাবানুবাদ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের ৯:১-৪ আয়াতের গভীর সংযোগ, শব্দ চয়নের অলৌকিক প্রজ্ঞা এবং আল্লাহর হাত ও চেহারার মতো শব্দের রূপক গভীরতার ওপর ভিত্তি করে ৯:৫ নম্বর আয়াতের সঠিক ও অবৈপরীত্যহীন ভাবানুবাদটি নিম্নরূপ:
</p>

<!-- Reformed 9:5 Ayah Card -->
<div class="my-6 rounded-2xl border-2 border-primary/40 bg-card p-6 sm:p-7 shadow-md">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
      ✨ অবৈপরীত্যহীন ভাবানুবাদ — সূরা আত-তাওবাহ (৯:৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মনস্তাত্ত্বিক ও আত্মশুদ্ধিমূলক পাঠ</span>
  </div>
  
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    فَإِذَا ٱنسَلَخَ ٱلْأَشْهُرُ ٱلْحُرُمُ فَٱقْتُلُواْ ٱلْمُشْرِكِينَ حَيْثُ وَجَدتُّمُوهُمْ وَخُذُوهُمْ وَٱحْصُرُوهُمْ وَٱقْعُدُواْ لَهُمْ كُلَّ مَرْصَدٍۢ ۚ فَإِن تَابُواْ وَأَقَامُواْ ٱلصَّلَوٰةَ وَءَاتَوُاْ ٱلزَّكَوٰةَ فَخَلُّواْ سَبِيلَهُمْ ۚ إِنَّ ٱللَّهَ غَفُورٌۭ رَّحِيمٌۭ
  </p>
  
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fa-idhā insalakha al-ashhuru al-ḥurumu fa-qtulū al-mushrikīna ḥaythu wajadtumūhum wa-khudhūhum waḥṣurūhum waqʿudū lahum kulla marṣad, fa-in tābū wa-aqāmū aṣ-ṣalāta wa-ātawū az-zakāta fa-khallū sabīlahum, inna Allāha ghafūrun raḥīm.
  </div>

  <div class="mt-5 p-5 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground leading-relaxed font-semibold">
    “যখন অতিবাহিত করো অন্যায় হতে দূরে থাকার নির্দিষ্ট সময়গুলি, তখন বিসর্জন দাও/পরাস্ত করো মুশরেকি কর্ম, যখন যেখানেই উহা থাকে বা পাও তাহা চিহ্নিত করো আর সেগুলি দমন/নিশ্চিহ্ন করো, তোমরা স্থির করো ভুলের/অন্যায়ের ঘাঁটি বা জায়গা, তারপরও অনুশোচনা করো, সালাতে/সংযোগে থেকে পরিশুদ্ধ হও; তোমরা মুক্ত হও সেই কাঙ্ক্ষিত পথ থেকে, নিশ্চয়ই অদৃশ্য ক্ষমাশীল ও দয়াশীলতাই স্রষ্টা।”
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 6 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৬</span>
  উপসংহার
</h2>

<div class="my-6 p-6 rounded-2xl bg-secondary/30 border border-border/80 shadow-xs">
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
    নিবন্ধের শুরুতে উল্লেখিত ৯:৫ আয়াতের প্রচলিত আক্ষরিক অনুবাদটি সম্পূর্ণ ভ্রান্ত ও বিপদজনক। 
  </p>
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিন্তু যখনই আমরা <strong>৯:১-৪ আয়াতের মনস্তাত্ত্বিক ভিত্তির ওপর দাঁড়িয়ে আল্লাহর হাত, চেহারা কিংবা জীবনের আগে মৃত্যু আনার মতো অলৌকিক শব্দ চয়নের প্রজ্ঞাকে অনুধাবন করি</strong>, তখন সমস্ত বৈপরীত্য দূর হয়ে যায়। তখন প্রতিটি আয়াতের সুর এক সুতোয় গেঁথে <em>মানুষের অন্তরের কুপ্রবৃত্তিকে পরাস্ত করে পরম শান্তি ও আত্মশুদ্ধির মূল বার্তাটি</em> ফুটিয়ে তোলে।
  </p>
</div>`;

const CONTENT_EN = `<!-- Lead Intro Subtitle & Quote -->
<div class="my-6">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
    <span>🧭 A Psychological & Spiritual Re-reading</span>
  </div>
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “Do they not then ponder upon the Qur'an? Had it been from other than Allah, they would surely have found therein much contradiction and discrepancy.” — Surah An-Nisa (4:82)<br/>
    <span class="block mt-2 text-sm text-foreground/80 font-normal">
      This eternal divine axiom confirms that the internal architecture of the Quran is free of self-contradiction. Yet observe how the isolated literal translation of Surah At-Tawbah 9:5 is commonly presented.
    </span>
  </blockquote>
</div>

<!-- Foundation Verse Card: 4:82 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah An-Nisa (4:82)
    </span>
    <span class="text-xs text-muted-foreground font-mono">The Universal Filter of Coherence</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُواْ فِيهِ ٱخْتِلَٰفًا كَثِيرًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    A-fa-lā yatadabbarūna al-qurʾāna wa-law kāna min ʿindi ghayri Allāhi la-wajadū fīhi ikhtilāfan kathīrā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “Do they not then reflect upon the Qur'an? Had it been from other than Allah, they would certainly have found within it much inconsistency.”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  This verse establishes beyond doubt that <strong>internal contradiction within the Quran is impossible</strong>. Yet observe the widespread literal translation of Surah At-Tawbah 9:5:
</p>

<!-- Literal 9:5 Warning Card -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-destructive/20 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/15 text-destructive border border-destructive/30">
      ⚠️ Conventional Literal Rendering — Surah At-Tawbah (9:5)
    </span>
    <span class="text-xs text-muted-foreground font-mono">The Pitfall of Literalism</span>
  </div>
  <blockquote class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed italic border-l-2 border-destructive/50 pl-4 py-1">
    “And when the sacred months have passed, then kill the polytheists wherever you find them and capture them and besiege them and sit in wait for them at every place of ambush. But if they should repent, establish prayer, and give zakah, let them go on their way. Indeed, Allah is Forgiving and Merciful.”
  </blockquote>
  <div class="mt-4 pt-3 border-t border-destructive/20 flex flex-col sm:flex-row items-start sm:items-center gap-2 text-xs sm:text-sm text-foreground/80">
    <span class="font-bold text-destructive">Crisis:</span>
    <span>Decontextualized, this conventional literal reading creates a 100% direct clash with foundational Quranic axioms, alienating seekers of truth.</span>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 1 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">1</span>
  The Essential Foundation: Psychological Analysis of Verses 9:1–4
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Understanding the rigor of verse 9:5 necessitates examining the depth of words and meaning in the preceding verses 9:1 to 9:4:
</p>

<div class="space-y-5 my-6">
  <!-- 9:1-2 -->
  <div class="rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
    <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-3">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
        📖 Surah At-Tawbah (9:1-2)
      </span>
      <span class="text-xs text-muted-foreground font-mono">Severing Ties & Introspection</span>
    </div>
    <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
      بَرَاءَةٌ مِّنَ ٱللَّهِ وَرَسُولِهِۦٓ إِلَى ٱلَّذِينَ عَٰهَدتُّم مِّنَ ٱلْمُشْرِكِينَ ۝ فَسِيحُواْ فِي ٱلْأَرْضِ أَرْبَعَةَ أَشْهُرٍ
    </p>
    <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90">
      <strong>Essence:</strong> “Freedom from obligation [is announced] from Allah and His Messenger... so travel freely [or refrain from wrongdoing] throughout the land for four months.”
    </div>
    <div class="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
      <strong>Psychological Dimension:</strong> When human consciousness is besieged by lower impulses, divine purity severs allegiance to those base habits (<em>Bara'ah</em>). The 'four months' represent a sacred incubation period for self-reflection, diagnosing personal fallacies, and subduing the unruly ego.
    </div>
  </div>

  <!-- 9:3-4 -->
  <div class="rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
    <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-3">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
        📖 Surah At-Tawbah (9:3-4)
      </span>
      <span class="text-xs text-muted-foreground font-mono">Inner Equilibrium & Safeguarding Positive Thought</span>
    </div>
    <p class="text-right font-arabic text-xl sm:text-2xl text-foreground leading-loose py-2" dir="rtl">
      إِلَّا ٱلَّذِينَ عَٰهَدتُّم مِّنَ ٱلْمُشْرِكِينَ ثُمَّ لَمْ يَنقُصُوكُمْ شَيْـًٔا وَلَمْ يُظَٰهِرُواْ عَلَيْكُمْ أَحَدًا فَأَتِمُّوٓاْ إِلَيْهِمْ عَهْدَهُمْ إِلَىٰ مُدَّتِهِمْ
    </p>
    <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90">
      <strong>Essence:</strong> “Excepted are those with whom you made a treaty... and who have not subsequently failed you in anything... so complete for them their treaty until their term.”
    </div>
    <div class="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20 text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
      <strong>Psychological Dimension:</strong> Not all faculties of the psyche are corrupted. Wholesome impulses and positive conscience that did not surrender to evil must be protected during spiritual transformation. Verses 9:1–4 demonstrate that 9:5 is not an indiscriminate mandate to kill people, but an inward dismantlement of spiritual idolatry.
    </div>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 2 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">2</span>
  The Danger of Literalism: Anthropomorphic Metaphors of the Hand and Face
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
    <span class="text-xs font-semibold text-primary">• Hand of Allah (Surah Al-Fath 48:10)</span>
    <p class="text-right font-arabic text-xl text-foreground leading-loose py-2" dir="rtl">
      يَدُ ٱللَّهِ فَوْقَ أَيْدِيهِمْ
    </p>
    <p class="text-xs font-serif text-foreground/80 mt-2">
      <strong>Hazard:</strong> Literalism attributes physical limbs to the Almighty, violating Tawhid. It signifies divine covenant, supreme dominion, and assistance.
    </p>
  </div>

  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
    <span class="text-xs font-semibold text-primary">• Face of Allah (Surah Al-Qasas 28:88)</span>
    <p class="text-right font-arabic text-xl text-foreground leading-loose py-2" dir="rtl">
      كُلُّ شَيْءٍ هَالِكٌ إِلَّا وَجْهَهُۥ
    </p>
    <p class="text-xs font-serif text-foreground/80 mt-2">
      <strong>Hazard:</strong> Literalism imagines only a face surviving while the rest ceases. <em>Wajh</em> signifies Allah's transcendent, eternal Essence.
    </p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 3 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">3</span>
  Miraculous Word Sequencing: Why Death Precedes Life
</h2>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <span class="text-xs font-semibold text-primary">📖 Surah Al-Mulk (67:2)</span>
  <p class="text-right font-arabic text-2xl text-foreground leading-loose py-2" dir="rtl">
    ٱلَّذِي خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا
  </p>
  <p class="text-sm font-serif text-foreground/90 mt-2">
    “[He] who created death and life to test you as to which of you is best in deed.” Supported by 2:28, humans were first inanimate (dead matter). Prioritizing death underscores our humble origin and the pressing deadline of existence.
  </p>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 4 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">4</span>
  Freedom of Conscience & Limits of the Prophetic Mission
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">2:256 — No Compulsion</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">“There is no compulsion in religion.”</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">18:29 — Freedom to Choose</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">“Whoever wills - let him believe; and whoever wills - let him disbelieve.”</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">50:45 — No Coercion</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">“You are not one to compel them.”</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">88:21-22 — Admonisher Only</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">“So remind; you are only a reminder. You are not over them a controller.”</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs md:col-span-2">
    <div class="text-xs font-semibold text-primary mb-1">5:32 — Sanctity of Life</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">“Whoever kills a soul... it is as if he had slain all mankind.”</p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 5 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">5</span>
  A Coherent and Harmonized Spiritual Translation of 9:5
</h2>

<div class="my-6 rounded-2xl border-2 border-primary/40 bg-card p-6 shadow-md">
  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30 mb-3">
    ✨ Coherent Re-reading — Surah At-Tawbah (9:5)
  </span>
  <p class="text-right font-arabic text-2xl text-foreground leading-loose py-2" dir="rtl">
    فَإِذَا ٱنسَلَخَ ٱلْأَشْهُرُ ٱلْحُرُمُ فَٱقْتُلُواْ ٱلْمُشْرِكِينَ حَيْثُ وَجَدتُّمُوهُمْ وَخُذُوهُمْ وَٱحْصُرُوهُمْ وَٱقْعُدُواْ لَهُمْ كُلَّ مَرْصَدٍۢ ...
  </p>
  <div class="mt-4 p-5 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground leading-relaxed font-semibold">
    “When the designated periods of refraining from transgression have elapsed, overcome and dismantle the idolatrous actions; wherever they manifest or are found, identify and neutralize them; pinpoint the ambushes and roots of corruption; then turn back with remorse, align yourselves through prayer/connection, and be purified—free yourselves towards the desired path; indeed, the Unseen Creator is all-forgiving, supremely merciful.”
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Section 6 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">6</span>
  Conclusion
</h2>

<div class="my-6 p-6 rounded-2xl bg-secondary/30 border border-border/80 shadow-xs">
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Rooted in the psychological foundation of verses 9:1–4, and recognizing the allegorical nuance of divine expressions and purposeful word sequencing, apparent conflicts vanish. Every verse coalesces into an unbroken message of vanquishing base impulses and attaining ultimate spiritual tranquility.
  </p>
</div>`;

async function main() {
  console.log("Updating article literal-translation-pitfalls-and-quranic-coherence with user revision...");

  // 1. Update src/lib/staticArticlesData.ts
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  const updatedArticleData = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    content_bn: CONTENT_BN,
    content_en: CONTENT_EN,
    cover_image_url: null,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: new Date().toISOString(),
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: ["কুরআনিক", "গবেষণা", "আক্ষরিক অনুবাদ", "অবৈপরীত্য", "সূরা তাওবাহ", "৯:৫", "৯:১-৪", "৪:৮২", "তাওহীদ", "স্বাধীনতা", "আলম এম."],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic"
    },
    categories: [
      {
        id: CATEGORY_QURANIC_ID,
        name_bn: "কুরআনিক",
        name_en: "Quranic",
        slug: "quranic"
      },
      {
        id: CATEGORY_RESEARCH_ID,
        name_bn: "গবেষণা",
        name_en: "Research",
        slug: "research"
      }
    ]
  };

  // Replace existing item in staticArticlesData.ts
  const articleRegex = new RegExp(`\\{\\s*"id":\\s*"${ARTICLE_ID}"[\\s\\S]*?\\n  \\},?`, 'm');
  if (articleRegex.test(dataContent)) {
    dataContent = dataContent.replace(articleRegex, `${JSON.stringify(updatedArticleData, null, 2)},`);
    fs.writeFileSync(dataPath, dataContent, 'utf8');
    console.log("✅ Replaced existing article in src/lib/staticArticlesData.ts successfully.");
  } else {
    console.warn("Could not find article by regex in staticArticlesData.ts, prepending...");
    const articleTarget = 'export const STATIC_ARTICLES: StaticArticle[] = [';
    dataContent = dataContent.replace(articleTarget, `${articleTarget}\n  ${JSON.stringify(updatedArticleData, null, 2)},`);
    fs.writeFileSync(dataPath, dataContent, 'utf8');
    console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");
  }

  // 2. Update src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  const updatedArticleMeta = {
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
    updated_at: new Date().toISOString(),
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: ["কুরআনিক", "গবেষণা", "আক্ষরিক অনুবাদ", "অবৈপরীত্য", "সূরা তাওবাহ", "৯:৫", "৯:১-৪", "৪:৮২", "তাওহীদ", "স্বাধীনতা", "আলম এম."],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic"
    },
    categories: [
      {
        id: CATEGORY_QURANIC_ID,
        name_bn: "কুরআনিক",
        name_en: "Quranic",
        slug: "quranic"
      },
      {
        id: CATEGORY_RESEARCH_ID,
        name_bn: "গবেষণা",
        name_en: "Research",
        slug: "research"
      }
    ]
  };

  const metaRegex = new RegExp(`\\{\\s*"id":\\s*"${ARTICLE_ID}"[\\s\\S]*?\\n  \\},?`, 'm');
  if (metaRegex.test(metaContent)) {
    metaContent = metaContent.replace(metaRegex, `${JSON.stringify(updatedArticleMeta, null, 2)},`);
    fs.writeFileSync(metaPath, metaContent, 'utf8');
    console.log("✅ Replaced existing meta in src/lib/staticArticlesMeta.ts successfully.");
  } else {
    console.warn("Could not find meta by regex in staticArticlesMeta.ts, prepending...");
    const metaTarget = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
    metaContent = metaContent.replace(metaTarget, `${metaTarget}\n  ${JSON.stringify(updatedArticleMeta, null, 2)},`);
    fs.writeFileSync(metaPath, metaContent, 'utf8');
    console.log("✅ Added to src/lib/staticArticlesMeta.ts successfully.");
  }

  // 3. Update SQL migration file
  const migrationPath = path.resolve('supabase/migrations/20260928191000_insert_literal_translation_pitfalls_article.sql');
  const sql = `-- Migration: Insert / Update Rich Text Article: literal-translation-pitfalls-and-quranic-coherence
INSERT INTO articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  tags
) VALUES (
  '${ARTICLE_ID}',
  '${SLUG}',
  ${JSON.stringify(TITLE_BN)},
  ${JSON.stringify(TITLE_EN)},
  ${JSON.stringify(EXCERPT_BN)},
  ${JSON.stringify(EXCERPT_EN)},
  ${JSON.stringify(CONTENT_BN)},
  ${JSON.stringify(CONTENT_EN)},
  true,
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  NOW(),
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY['কুরআনিক', 'গবেষণা', 'আক্ষরিক অনুবাদ', 'অবৈপরীত্য', 'সূরা তাওবাহ', '৯:৫', '৯:১-৪', '৪:৮২', 'তাওহীদ', 'স্বাধীনতা', 'আলম এম.']
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  updated_at = NOW();
`;

  fs.writeFileSync(migrationPath, sql, 'utf8');
  console.log("✅ Updated migration file: " + migrationPath);
  console.log("🎉 Complete! Article revision successfully applied.");
}

main().catch(console.error);

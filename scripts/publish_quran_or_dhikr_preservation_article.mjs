import fs from 'fs';
import path from 'path';

const ARTICLE_ID = "c9e4b7a1-5f28-4893-b6d1-827364501a9f";
const SLUG = "quran-preservation-or-dhikr-preservation";
const AUTHOR_ID = "36db4dd6-c85d-472c-9685-66488486c8b8"; // এম. লিয়াকত
const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "কুরআন হেফাজত, না যিকর হেফাজত?";
const TITLE_EN = "Preservation of the Quran or Preservation of Dhikr? A Reflection on Surah Al-Hijr 15:9";

const EXCERPT_BN = "কুরআন সম্পর্কে প্রচলিত ধারণা হলো আল্লাহ কুরআন সংরক্ষণের প্রতিশ্রুতি দিয়েছেন। কিন্তু ১৫:৯ আয়াতে “কুরআন” নয়, এসেছে “আয-যিকর”। যিকর কি শুধুই একটি গ্রন্থ, নাকি সমগ্র মহাবিশ্ব, ফিতরাহ, কদর ও মানবসত্তার গভীরে স্থাপিত এক জীবন্ত স্মারক? সূরা হিজর ১৫:৯, ফুসসিলাত ৪১:৫৩ ও অন্যান্য আয়াতের আলোকে এক গভীর অনুসন্ধান।";
const EXCERPT_EN = "A widely held belief is that Allah promised to protect the Quran. But in 15:9, the word used is not 'Quran', but 'Adh-Dhikr'. Is Dhikr merely a book, or an all-encompassing reality spanning the cosmos, human fitrah, divine qadar, and living remembrance? An in-depth inquiry into 15:9, 41:53, and the cosmic expanse of divine guidance.";

const PUBLISHED_AT = "2026-09-28T13:40:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআন সম্পর্কে একটি বহুল প্রচলিত ধারণা হলো, আল্লাহ কুরআনকে সংরক্ষণ করার প্রতিশ্রুতি দিয়েছেন। কিন্তু কুরআনের নিজের ভাষাটি একটু খেয়াল করলে দেখা যায়, সূরা আল-হিজর ১৫:৯-এ ‘কুরআন’ শব্দটি নয়, এসেছে <strong>আয-যিকর (ٱلذِّكْرَ)</strong>। এই যিকর কি শুধুই একটি বাঁধাইকৃত কিতাব, নাকি সমগ্র মহাবিশ্ব, প্রাকৃতিক বিধান, মানব ফিতরাহ ও চেতনার গভীরে প্রোথিত এক জীবন্ত স্মরণিকা? কুরআনের ভাষাকে কুরআনের ভেতরেই পরীক্ষা করলে যিকরের হেফাজতের এক অভূতপূর্ব মহাজাগতিক পরিসর উন্মোচিত হয়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআন সম্পর্কে একটি বহুল প্রচলিত ধারণা হলো, আল্লাহ কুরআনকে সংরক্ষণ করার প্রতিশ্রুতি দিয়েছেন। কিন্তু কুরআনের নিজের ভাষাটি একটু খেয়াল করলে দেখা যায়, সূরা আল-হিজর ১৫:৯-এ “কুরআন” শব্দটি নয়, এসেছে <strong>আয-যিকর (ٱلذِّكْرَ)</strong>।
</p>

<!-- Core Verse: 15:9 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হিজর (১৫:৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আয-যিকরের হেফাজত</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ وَإِنَّا لَهُۥ لَحَٰفِظُونَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Innā naḥnu nazzalnā adh-dhikra wa-innā lahu la-ḥāfiẓūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “নিশ্চয়ই আমরাই যিকর অবতীর্ণ করেছি এবং নিশ্চয়ই আমরাই এর হেফাজতকারী।”
  </div>
</div>

<!-- Linguistic Root Card: Dha-Ka-Ra -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">ভাষাতাত্ত্বিক বিশ্লেষণ (Root Analysis)</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">ذ ك ر</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    এখানে <strong>ذِكْر (যিকর)</strong> শব্দটি এসেছে <strong>ذ ك ر (ধা-কা-রা)</strong> মূল থেকে। এই মূলের মৌলিক অর্থের মধ্যে রয়েছে:
  </p>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3 text-center">
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">স্মরণ করা</span>
      <span class="text-[11px] text-muted-foreground">Remembrance</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">মনে রাখা</span>
      <span class="text-[11px] text-muted-foreground">Retention</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">স্মরণ করিয়ে দেওয়া</span>
      <span class="text-[11px] text-muted-foreground">Reminder / Warning</span>
    </div>
    <div class="p-2.5 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">স্মারক ও উপদেশ</span>
      <span class="text-[11px] text-muted-foreground">Chronicle / Admonition</span>
    </div>
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed mt-2">
    ফলে যিকরকে শুধু একটি লিখিত গ্রন্থের নাম হিসেবে সীমাবদ্ধ করলে শব্দটির পূর্ণ অর্থগত পরিসর ধরা পড়ে না।
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআন নিজেই এই সম্পর্কটি একাধিক আয়াতে দ্ব্যর্থহীনভাবে স্পষ্ট করেছে:
</p>

<!-- 2-Column Ayahs: 21:50 & 38:87 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Ayah 21:50 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2 py-0.5 rounded bg-primary/10">সূরা আল-আম্বিয়া (২১:৫০)</span>
        <span class="font-mono text-muted-foreground">ذِكْرٌ مُّبَارَكٌ</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        هَٰذَا ذِكْرٌ مُّبَارَكٌ أَنزَلْنَاهُ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">Hādhā dhikrun mubārakun anzalnāhu.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “এটি এক বরকতময় যিকর, যা আমরা অবতীর্ণ করেছি।”
    </p>
  </div>

  <!-- Ayah 38:87 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2 py-0.5 rounded bg-primary/10">সূরা সাদ (৩৮:৮৭)</span>
        <span class="font-mono text-muted-foreground">ذِكْرٌ لِّلْعَٰلَمِينَ</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        إِنْ هُوَ إِلَّا ذِكْرٌ لِّلْعَٰلَمِينَ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">In huwa illā dhikrun lil-ʿālamīn.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “এটি তো সমগ্র জগতের জন্য একটি যিকর ছাড়া আর কিছু নয়।”
    </p>
  </div>
</div>

<!-- Harmonization Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    ⚖️
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>সমন্বয়মূলক সিদ্ধান্ত:</strong> অতএব কুরআন এবং যিকরকে দুটি পৃথক বিষয় হিসেবে দাঁড় করানোর প্রয়োজন নেই। <em>কুরআন নিজেই যিকর।</em> ফলে ১৫:৯-এ যিকরের হেফাজতের ঘোষণা কুরআনের হেফাজতের ধারণার সঙ্গে বিরোধ সৃষ্টি করে না। বরং কুরআনের একটি মৌলিক পরিচয় হিসেবেই যিকরকে সামনে আনে।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১.</span> যিকর শুধু পাঠযোগ্য বাণী নয়
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের যিকর-ধারণা মানুষের স্মৃতি, চিন্তা, উপলব্ধি এবং জীবনযাপনের সঙ্গে গভীরভাবে যুক্ত।
</p>

<!-- Ayah 54:17 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-কামার (৫৪:১৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">লিল-যিকরি ও মুদ্দাকির</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    وَلَقَدْ يَسَّرْنَا ٱلْقُرْءَانَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa laqad yassarnā al-qurʾāna li-dh-dhikri fa-hal min muddakir.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed">
    “নিশ্চয়ই আমরা কুরআনকে যিকরের জন্য সহজ করে দিয়েছি। অতএব কোনো স্মরণকারী আছে কি?”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>لِلذِّكْرِ (লিয্-যিকর)</strong> এবং <strong>مُدَّكِر (মুদ্দাকির)</strong> একই অর্থক্ষেত্রের সঙ্গে যুক্ত। কুরআনকে যিকরের জন্য সহজ করা হয়েছে, যাতে মানুষ তা গ্রহণ করে স্মরণ করে এবং সেই স্মরণের আলোকে জীবনকে পরিচালিত করে।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  সুতরাং যিকর কেবল উচ্চারণ নয়। এটি এমন একটি স্মরণযোগ্য সত্য, যা মানুষের চিন্তা ও কর্মের সঙ্গে সম্পর্কিত।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">২.</span> মহাবিশ্বও কি আল্লাহর একটি উন্মুক্ত কিতাব?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন মানুষকে শুধু লিখিত বাণীর দিকে তাকাতে বলেনি। আসমান, পৃথিবী, রাত, দিন, জীবন, মৃত্যু এবং মানুষের নিজের অস্তিত্বের মধ্যেও আল্লাহর আয়াত দেখতে বলেছে।
</p>

<!-- Ayah 3:190-191 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে ইমরান (৩:১৯০-১৯১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মহাজাগতিক আয়াত</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    إِنَّ فِي خَلْقِ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱخْتِلَٰفِ ٱلَّيْلِ وَٱلنَّهَارِ لَآيَٰتٍ لِّأُولِي ٱلْأَلْبَٰبِ ۝ ٱلَّذِينَ يَذْكُرُونَ ٱللَّهَ قِيَٰمًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Inna fī khalqi as-samāwāti wal-arḍi wakhtilāfi al-layli wan-nahāri la-āyātin li-ulī al-albāb... Wa yatafakkarūna fī khalqi as-samāwāti wal-arḍ.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed space-y-1">
    <p>“নিশ্চয়ই আসমানসমূহ ও পৃথিবীর সৃষ্টিতে এবং রাত ও দিনের পরিবর্তনে বোধসম্পন্নদের জন্য বহু নিদর্শন রয়েছে।” (৩:১৯০)</p>
    <p>“...এবং তারা আসমানসমূহ ও পৃথিবীর সৃষ্টি নিয়ে চিন্তা ও গবেষণা করে।” (৩:১৯১)</p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>آيَات (আয়াত)</strong> শব্দটি অত্যন্ত তাৎপর্যপূর্ণ। আয়াত অর্থ নিদর্শন, চিহ্ন, প্রমাণ। কুরআনের লিখিত বাক্য যেমন আয়াত, তেমনি সৃষ্টিজগতের বাস্তব ঘটনাবলি ও নিয়মতান্ত্রিকতাও আল্লাহর আয়াত বা নিদর্শন। অর্থাৎ সৃষ্টিজগত মানুষের পাঠযোগ্য। প্রকৃতির নিয়ম, জীবনের বিন্যাস এবং মহাবিশ্বের শৃঙ্খলা মানুষের জন্য গভীর চিন্তার বিষয়।
</p>

<!-- Ayah 41:53 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ফুসসিলাত (৪১:৫৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দিগন্ত ও সত্তা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    سَنُرِيهِمْ ءَايَٰتِنَا فِي ٱلْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ ٱلْحَقُّ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Sanurīhim āyātinā fī al-āfāqi wa-fī anfusihim ḥattā yatabayyana lahum annahu al-ḥaqq.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “আমরা তাদেরকে আমাদের নিদর্শনসমূহ দিগন্তসমূহে এবং তাদের নিজেদের মধ্যে দেখাব, যতক্ষণ না তাদের কাছে স্পষ্ট হয়ে যায় যে, এটিই পরম সত্য।”
  </div>
</div>

<!-- 2-Field Focus Box: Afaq vs Anfus -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-secondary/20">
    <div class="flex items-center gap-2 text-primary font-bold text-sm mb-1.5">
      <span>🌌 الْآفَاق (আল-আফাক)</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      দিগন্তসমূহ, মহাবিশ্বের গ্যালাক্সি, নক্ষত্রপুঞ্জ, গ্রহমণ্ডল, প্রকৃতির পদার্থ ও রাসায়নিক নিয়ম—অর্থাৎ সমগ্র বহির্বিশ্ব।
    </p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-secondary/20">
    <div class="flex items-center gap-2 text-primary font-bold text-sm mb-1.5">
      <span>🧬 أَنفُس (আনফুস)</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      নিজেদের সত্তা, কোষীয় কাঠামো, জেনেটিক তথ্যপ্রবাহ, স্নায়ুতন্ত্র, আত্মোপলব্ধি এবং নৈতিক মনস্তত্ত্ব—অর্থাৎ সমগ্র অন্তর্জগৎ।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  তাহলে কুরআনের বাইরের জগতকে কুরআন-বিচ্ছিন্ন কোনো বাস্তবতা হিসেবে দেখার সুযোগ নেই। সৃষ্টিজগতও আল্লাহর নিদর্শনে পরিপূর্ণ।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৩.</span> কদর: সৃষ্টিজগতের নির্ধারিত পরিমাপ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আল্লাহ সুবহানাহু ওয়া তা‘আলা ঘোষণা করেন:
</p>

<!-- 2-Column Ayahs: 54:49 & 25:2 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Ayah 54:49 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2 py-0.5 rounded bg-primary/10">সূরা আল-কামার (৫৪:৪৯)</span>
        <span class="font-mono text-muted-foreground">بِقَدَرٍ</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        إِنَّا كُلَّ شَيْءٍ خَلَقْنَٰهُ بِقَدَرٍ
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">Innā kulla shayʾin khalaqnāhu bi-qadar.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “নিশ্চয়ই আমরা প্রত্যেক বিষয়কে কদর (সুনির্দিষ্ট পরিমাপ) অনুযায়ী সৃষ্টি করেছি।”
    </p>
  </div>

  <!-- Ayah 25:2 -->
  <div class="rounded-2xl border border-border/80 bg-card p-5 shadow-xs flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3 text-primary font-semibold text-xs">
        <span class="px-2 py-0.5 rounded bg-primary/10">সূরা আল-ফুরকান (২৫:২)</span>
        <span class="font-mono text-muted-foreground">فَقَدَّرَهُ تَقْدِيرًا</span>
      </div>
      <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
        وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا
      </p>
      <p class="text-xs font-mono text-muted-foreground italic mt-1">Wa khalaqa kulla shayʾin fa-qaddarahu taqdīrā.</p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50">
      “তিনি সবকিছু সৃষ্টি করেছেন এবং প্রত্যেকটির জন্য যথাযথ পরিমাপ নির্ধারণ করেছেন।”
    </p>
  </div>
</div>

<!-- Root Q-D-R Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-mono text-muted-foreground">শব্দমূল ব্যবচ্ছেদ</span>
    <span class="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">ق د ر</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>قَدَر (কদর)</strong> এসেছে <strong>ق د ر (ক্বা-দা-রা)</strong> মূল থেকে। এর অর্থক্ষেত্রে রয়েছে <em>পরিমাপ, সুনির্দিষ্ট নির্ধারণ, সামর্থ্য, পরিমাণ এবং নির্দিষ্ট সীমা</em>। ২৫:২ আয়াতে <strong>فَقَدَّرَهُ (ফাকাদ্দারাহু)</strong> এবং <strong>تَقْدِيرًا (তাকদীরান)</strong> একই শব্দমূল থেকে এসেছে। সৃষ্টি এবং পরিমিত গাণিতিক বিন্যাস এখানে পাশাপাশি সংযুক্ত।
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই দৃষ্টিকোণ থেকে মহাবিশ্বকে একটি সুশৃঙ্খল, নিয়মাধীন ব্যবস্থা হিসেবে দেখা যায়। বস্তুজগতের ক্ষুদ্রতম কোয়ান্টাম স্তর থেকে জীবদেহের জটিলতম জৈব-রাসায়নিক কার্যপ্রণালী পর্যন্ত একটি নির্দিষ্ট নিয়মের অধীনতা লক্ষ্য করা যায়।
</p>

<!-- Nuance Caution Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-400 font-bold">
    ⚠️
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    <strong>তাত্ত্বিক সতর্কতা:</strong> কুরআন সরাসরি DNA-এর নাম উল্লেখ করেনি। তাই আধুনিক DNA-কে সরাসরি কুরআনের “কদর” বলে ঘোষণা করা কুরআনের বক্তব্যের অতিরিক্ত দাবি হবে। তবে জীবনের সুনির্দিষ্ট তথ্যনির্ভর (Information-based) ও নিয়মবদ্ধ বিন্যাসকে <em>কদর</em> এবং <em>তাকদীর</em>-এর ধারণার আলোকে পর্যবেক্ষণ করা যুক্তিযুক্ত।
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৪.</span> আল্লাহর সৃষ্টিব্যবস্থায় অভিন্নতা: ফিতরাহ ও সুন্নাতুল্লাহ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন আল্লাহর প্রতিষ্ঠিত সৃষ্টিব্যবস্থার একটি মৌলিক বৈশিষ্ট্য হিসেবে ধারাবাহিকতা ও অপরিবর্তনীয়তার কথা বলে:
</p>

<!-- Ayah 30:30 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আর-রূম (৩০:৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ফিতরাতুল্লাহ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    فِطْرَتَ ٱللَّهِ ٱلَّتِي فَطَرَ ٱلنَّاسَ عَلَيْهَا ۚ لَا تَبْدِيلَ لِخَلْقِ ٱللَّهِ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fiṭrata Allāhi allatī faṭara an-nāsa ʿalayhā, lā tabdīla li-khalqi Allāh.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “আল্লাহর সেই ফিতরাহ, যার ওপর তিনি মানুষকে সৃষ্টি করেছেন। আল্লাহর সৃষ্টিব্যবস্থায় কোনো পরিবর্তন নেই।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>فِطْرَة (ফিতরাহ)</strong> এসেছে <strong>ف ط ر (ফা-ত্বা-রা)</strong> মূল থেকে, যার সঙ্গে সৃষ্টি করা, আদি প্রকৃতি বা স্বভাবজাত সৃষ্টিগত বিন্যাসের ধারণা যুক্ত। এবং <strong>لَا تَبْدِيلَ (লা তাবদীল)</strong> এসেছে <strong>ب د ل (বা-দা-লা)</strong> মূল থেকে, যার মধ্যে পরিবর্তন বা প্রতিস্থাপনের অর্থ রয়েছে।
</p>

<!-- Ayah 35:43 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ফাতির (৩৫:৪৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সুন্নাতুল্লাহ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    فَلَن تَجِدَ لِسُنَّتِ ٱللَّهِ تَبْدِيلًا ۖ وَلَن تَجِدَ لِسُنَّتِ ٱللَّهِ تَحْوِيلًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Fa-lan tajida li-sunnati Allāhi tabdīlā, wa-lan tajida li-sunnati Allāhi taḥwīlā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “তুমি আল্লাহর বিধানে কোনো পরিবর্তন পাবে না এবং আল্লাহর বিধানে কোনো রূপান্তরও পাবে না।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>سُنَّة (সুন্নাহ)</strong> বলতে আল্লাহর প্রতিষ্ঠিত কার্যপদ্ধতি বা শাশ্বত প্রাকৃতিক ও সামাজিক বিধানের ধারণা পাওয়া যায়। অর্থাৎ আল্লাহর সৃষ্টিজগত কোনো খামখেয়ালিপূর্ণ বা এলোমেলো ব্যবস্থা নয়। এর মধ্যে অটল নিয়ম আছে, সুনির্দিষ্ট পরিমাপ আছে, ধারাবাহিকতা আছে এবং কারণ-ফল (Cause and Effect) সম্পর্ক রয়েছে।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৫.</span> মানুষও একটি নির্ধারিত ব্যবস্থার অংশ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  মানুষ নিজেকে যত স্বাধীনই ভাবুক, তার জন্ম, জৈবিক গঠন, শ্বাস-প্রশ্বাস, বিপাক, কোষীয় কার্যক্রম, বার্ধক্য এবং মৃত্যু তার ব্যক্তিগত ইচ্ছায় বা সিদ্ধান্তে নির্ধারিত হয় না।
</p>

<!-- Ayah 87:2-3 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ'লা (৮৭:২-৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সৃষ্টি ও হেদায়াত</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    ٱلَّذِي خَلَقَ فَسَوَّىٰ ۝ وَٱلَّذِي قَدَّرَ فَهَدَىٰ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Alladhī khalaqa fa-sawwā, walladhī qaddara fa-hadā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “যিনি সৃষ্টি করেছেন, অতঃপর সুবিন্যস্ত করেছেন; এবং যিনি পরিমাপ নির্ধারণ করেছেন, অতঃপর পথনির্দেশ দিয়েছেন।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>সৃষ্টি (খলাক্বা) → সুবিন্যস্তকরণ (সাওওয়া) → পরিমাপ নির্ধারণ (ক্বাদ্দারা) → পথনির্দেশ (হাদা)</strong> একটি নিরবচ্ছিন্ন ধারায় এসেছে।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এ কারণেই আধুনিক ভাষায় “প্রোগ্রামড” শব্দটি রূপক অর্থে ব্যবহার করলে এর সঙ্গে কুরআনের <strong>কদর</strong>, <strong>তাকদীর</strong>, <strong>ফিতরাহ</strong> এবং <strong>হিদায়াহ</strong>-এর কিছু ধারণাগত সাদৃশ্য দেখা যায়। তবে আধুনিক কম্পিউটার প্রোগ্রাম এবং কুরআনিক কদরকে আক্ষরিক অর্থে এক করে ফেলা সমীচীন নয়।
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৬.</span> কোনো সমাজ কি যিকরের কিছু অংশ বাস্তবে ধারণ করতে পারে?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  একটি সমাজ কুরআনকে আনুষ্ঠানিকভাবে ধর্মগ্রন্থ হিসেবে গ্রহণ না করেও বাস্তব জগতের কিছু মৌলিক প্রাকৃতিক ও নৈতিক নিয়ম সফলভাবে অনুসরণ করতে পারে:
</p>

<!-- Practical Grid Checklist -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-border/80 bg-card shadow-xs">
    <h3 class="text-sm font-bold text-primary mb-3 flex items-center gap-2">
      <span>⚙️ কার্যকরী পার্থিব মূল্যবোধ</span>
    </h3>
    <ul class="text-xs sm:text-sm font-serif text-foreground/85 space-y-2 list-disc list-inside">
      <li>সামাজিক শৃঙ্খলা ও নাগরিক দায়িত্ববোধ</li>
      <li>বিজ্ঞানচর্চা, গবেষণা ও বুদ্ধিবৃত্তিক সততা</li>
      <li>সময়ের মূল্যায়ন ও নিয়মের সমপ্রয়োগ</li>
      <li>ন্যায়বিচার ও প্রতিষ্ঠানগত স্বচ্ছতা</li>
      <li>কারণ-ফলভিত্তিক বৈজ্ঞানিক সিদ্ধান্ত</li>
    </ul>
  </div>

  <div class="p-5 rounded-2xl border border-border/80 bg-card shadow-xs">
    <h3 class="text-sm font-bold text-primary mb-3 flex items-center gap-2">
      <span>🌍 সার্বজনীন বাস্তবতার প্রভাব</span>
    </h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      সৃষ্টিজগতের নিয়ম কারও ব্যক্তিগত বিশ্বাসের ওপর নির্ভর করে না। আগুনের তাপ যেমন একজন মুমিনের জন্য যা, অন্য সবার জন্যও তা-ই। মাধ্যাকর্ষণ ধর্মবিশ্বাস দেখে কাজ করে না। এই অর্থে কোনো সমাজ আল্লাহর সৃষ্টিব্যবস্থার কার্যপদ্ধতি মেনে উপকৃত হতে পারে, যদিও তারা সেই নিয়মের স্রষ্টাকে স্বীকার না-ও করতে পারে।
    </p>
  </div>
</div>

<!-- Crucial Distinction Callout -->
<div class="my-6 p-5 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/40 to-transparent border border-primary/30 text-center">
  <p class="text-base sm:text-lg font-serif font-bold text-foreground">
    “কোনো সত্য অনুযায়ী কাজ করা এবং সেই সত্যের উৎসকে জেনে বিশ্বাস করা এক বিষয় নয়।”
  </p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৭.</span> ঈমানের বিচার মানুষের হাতে নয়
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআন মানুষকে অন্যের অন্তরের অবস্থা বা পারলৌকিক গন্তব্য সম্পর্কে চূড়ান্ত সিদ্ধান্ত দেওয়ার অনুমতি দেয় না:
</p>

<!-- Ayah 17:84 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-ইসরা (১৭:৮৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">শাকিলাহ ও রব্ব</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    قُلْ كُلٌّ يَعْمَلُ عَلَىٰ شَاكِلَتِهِۦ فَرَبُّكُمْ أَعْلَمُ بِمَنْ هُوَ أَهْدَىٰ سَبِيلًا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Qul kullun yaʿmalu ʿalā shākilatihi fa-rabbukum aʿlamu bi-man huwa ahdā sabīlā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “বলুন, প্রত্যেকেই তার নিজস্ব গঠন ও পদ্ধতি অনুযায়ী কাজ করে। অতএব তোমাদের প্রতিপালকই ভালো জানেন কে অধিক সঠিক পথে আছে।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এখানে <strong>شَاكِلَة (শাকিলাহ)</strong> এসেছে <strong>ش ك ل (শা-কা-লা)</strong> মূল থেকে, যার মধ্যে গঠন, প্রকৃতি, ধরন, পদ্ধতি বা কার্যধারার ধারণা রয়েছে। আয়াতটি একটি গভীর সীমারেখা তৈরি করে: মানুষ মানুষের কেবল বাহ্যিক আচরণ দেখতে পারে। কিন্তু কার অন্তরে সত্য কতটা প্রতিষ্ঠিত, তা মানুষের জানা সম্ভব নয়।
</p>

<!-- Ayah 48:18 Reference -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-2">
    <span class="text-xs font-semibold text-primary">সূরা আল-ফাতহ (৪৮:১৮) / সূরা আল-বাকারাহ</span>
    <span class="text-xs font-mono text-muted-foreground">অন্তরের জ্ঞান</span>
  </div>
  <p class="text-right font-arabic text-lg sm:text-xl text-foreground leading-loose py-1" dir="rtl">
    وَلَٰكِنَّ ٱللَّهَ أَعْلَمُ بِمَا فِي قُلُوبِهِمْ
  </p>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2">
    “কিন্তু তাদের অন্তরে যা আছে সে সম্পর্কে আল্লাহই সম্যক অবগত।”
  </p>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  সুতরাং কোনো সমাজের বাহ্যিক উন্নয়ন দেখে তাদের প্রত্যেক ব্যক্তির ঈমান ঘোষণা করা যায় না। আবার কোনো সমাজের ধর্মীয় বাহ্যিক পরিচয় দেখে তার প্রতিটি ব্যক্তির অন্তরের ঈমানও নিশ্চিত করা যায় না।
</p>

<!-- Highlighting 17:84 Ending -->
<div class="my-4 text-center">
  <span class="font-arabic text-2xl text-primary font-bold">فَرَبُّكُمْ أَعْلَمُ</span>
  <p class="text-sm font-sans text-muted-foreground mt-1"><em>Fa-rabbukum aʿlam</em> — “তোমাদের প্রতিপালকই অধিক জ্ঞানী।”</p>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৮.</span> যিকরের হেফাজত কোথায়?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  যিকরের হেফাজতকে শুধু একটি গ্রন্থের কাগজ, মুদ্রণ বা মুখস্থ পাঠের মধ্যে সীমাবদ্ধ করলে কুরআনের বৃহত্তর যিকর-ধারণাটি আড়ালে পড়ে যায়। কুরআনের সার্বিক দৃষ্টিভঙ্গি অনুযায়ী:
</p>

<!-- Multidimensional Preservation Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <span class="text-primary font-bold text-sm block mb-1">📜 বাণীর সংরক্ষণ</span>
    <p class="text-xs font-serif text-foreground/85">কুরআনের মূল পাঠ ও অপরিবর্তনীয় শব্দমালার অটুট নিরাপত্তা।</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <span class="text-primary font-bold text-sm block mb-1">🧠 চেতনার স্মরণ</span>
    <p class="text-xs font-serif text-foreground/85">মানুষের বিবেক, অনুশোচনা ও স্মৃতির গভীরে সত্যের স্থায়ী উপস্থিতি।</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <span class="text-primary font-bold text-sm block mb-1">🌱 ফিতরাতের নিরাপত্তা</span>
    <p class="text-xs font-serif text-foreground/85">সৃষ্টিগত মানবপ্রকৃতি ও ন্যায়বোধে তাওহীদের শাশ্বত ছাপ।</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <span class="text-primary font-bold text-sm block mb-1">🌌 দিগন্তের আয়াত</span>
    <p class="text-xs font-serif text-foreground/85">বহির্জগতের দৃশ্যমান নিয়মতান্ত্রিকতা ও অটল বৈজ্ঞানিক নিদর্শন।</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <span class="text-primary font-bold text-sm block mb-1">⚖️ সুন্নাতুল্লাহর স্থায়িত্ব</span>
    <p class="text-xs font-serif text-foreground/85">আল্লাহর প্রতিষ্ঠিত কার্যপদ্ধতি ও কার্যকারণ বিধির অপরিবর্তনীয়তা।</p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <span class="text-primary font-bold text-sm block mb-1">💡 জীবন্ত আহ্বান</span>
    <p class="text-xs font-serif text-foreground/85">যুগে যুগে সত্যকে চিনতে পেরে মুক্তির পথে মানুষের পুনর্জাগরণ।</p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই হেফাজতকে কেবল একটি গ্রন্থের অক্ষর সংরক্ষণে সীমাবদ্ধ না করে, <strong>আল্লাহর অবতীর্ণ যিকরের সত্য, স্মরণীয়তা, প্রাসঙ্গিকতা এবং কার্যকর নির্দেশনাকে মানবজগত ও সৃষ্টিজগতের মধ্যে অটুট রাখার বৃহত্তর ব্যবস্থার</strong> আলোকে দেখা যায়।
</p>

<!-- Final Summary Card -->
<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/5 to-card p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3 text-primary font-bold text-base">
    <span>💎 উপসংহার ও পরম বিনয়</span>
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed mb-4">
    কুরআন তাই শুধু হাতে ধরা একটি কাগুজে কিতাব নয়। এর আয়াত পড়তে হয় কিতাবের ভাষায়, আবার এর নিদর্শন পড়তে হয় সৃষ্টিজগত ও নিজেদের অস্তিত্বের গভীরেও। তবে চূড়ান্ত কুরআনিক দাবি হিসেবে বৈজ্ঞানিক তত্ত্বকে সরাসরি আরোপ করার ক্ষেত্রে সতকর্তা জরুরি। আর মানুষের জ্ঞানের সীমা যেখানে শেষ হয়, সেখানে কুরআনের শাশ্বত ঘোষণাটি থেকেই যায়:
  </p>
  <div class="text-center py-2 border-t border-primary/20 pt-4">
    <p class="font-arabic text-xl sm:text-2xl text-primary font-medium" dir="rtl">
      وَمَا أُوتِيتُم مِّنَ ٱلْعِلْمِ إِلَّا قَلِيلًا
    </p>
    <p class="text-xs font-mono text-muted-foreground italic mt-1">Wa-mā ūtītum mina al-ʿilmi illā qalīlā.</p>
    <p class="text-sm font-serif font-bold text-foreground mt-2">
      “তোমাদেরকে জ্ঞান দেওয়া হয়েছে অতি সামান্য।” (সূরা আল-ইসরা ১৭:৮৫)
    </p>
  </div>
</div>
`;

const CONTENT_EN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    "A widely held assumption regarding the Quran is that Allah promised specifically to protect the 'Quran'. However, a careful examination of the Quran's own linguistic formulation reveals that in Surah Al-Hijr 15:9, the word used is not 'Quran', but <strong>Adh-Dhikr (ٱلذِّكْرَ)</strong>. Is Dhikr merely a bound volume, or an all-encompassing reality spanning the cosmos, natural laws, human fitrah, and the deepest layers of conscious remembrance? When the Quran's language is examined from within the Quran itself, an extraordinary cosmic dimension of preservation unfolds."
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  In Surah Al-Hijr (15:9), the divine promise of preservation is stated:
</p>

<!-- Core Verse 15:9 -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Al-Hijr (15:9)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Preservation of Adh-Dhikr</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ وَإِنَّا لَهُۥ لَحَٰفِظُونَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Innā naḥnu nazzalnā adh-dhikra wa-innā lahu la-ḥāfiẓūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    "Indeed, it is We who sent down the Dhikr (the Reminder), and indeed, We will be its guardian."
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">1.</span> Dhikr as the Quran and Beyond
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The root of <strong>Dhikr (ذ ك ر)</strong> encompasses remembrance, retention, mindfulness, chronicling, and admonition. The Quran explicitly establishes that it is itself Dhikr (Surah Al-Anbiya 21:50, Surah Sad 38:87). Thus, there is no ontological conflict between the preservation of the Quran and the preservation of Dhikr; the Quran is the living embodiment of the divine reminder.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">2.</span> The Cosmos as an Open Book of Signs
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Quran invites mankind to reflect not only upon textual verses, but upon the cosmic signs inscribed into the heavens, the earth, and the alternation of night and day (Surah Ali 'Imran 3:190-191). Furthermore, Surah Fussilat (41:53) states:
</p>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah Fussilat (41:53)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Horizons & Souls</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-1" dir="rtl">
    سَنُرِيهِمْ ءَايَٰتِنَا فِي ٱلْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ ٱلْحَقُّ
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    "We will show them Our signs in the horizons (al-āfāq) and within themselves (anfusihim) until it becomes clear to them that it is the truth."
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">3.</span> Qadar, Fitrah, and the Invariable Order
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Everything in existence is created in accordance with <strong>Qadar</strong> (precise measurement and design, 54:49, 25:2) and governed by the immutable <strong>Sunnatullah</strong> (35:43) and <strong>Fitrah</strong> (30:30). From the fundamental constants of physics to the programmed genetic code within living cells, the universe operates under a coherent, rule-based architecture.
</p>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">4.</span> Operational Alignment vs Conscious Faith
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  A society may uphold certain universal operational principles—such as justice, research, institutional accountability, and empirical cause-and-effect—and reap worldly benefits, because natural laws are non-partisan. However, functioning in alignment with systemic truths is distinct from conscious spiritual recognition and devotion to the Creator. Surah Al-Isra 17:84 reminds us:
</p>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <p class="text-right font-arabic text-xl text-foreground leading-loose" dir="rtl">
    قُلْ كُلٌّ يَعْمَلُ عَلَىٰ شَاكِلَتِهِۦ فَرَبُّكُمْ أَعْلَمُ بِمَنْ هُوَ أَهْدَىٰ سَبِيلًا
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90">
    "Say, 'Each works according to his manner (shākilah), but your Lord is most knowing of who is best guided in the path.'" (17:84)
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">5.</span> The Expanse of Dhikr's Preservation
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The divine preservation declared in 15:9 is not confined to ink on parchment or spoken phonemes. It is the enduring preservation of the truth, relevance, and operational reality of the divine reminder across human consciousness, historical epochs, and the cosmic order.
</p>

<div class="my-8 rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/5 to-card p-6 text-center">
  <p class="font-arabic text-xl sm:text-2xl text-primary font-medium" dir="rtl">
    وَمَا أُوتِيتُم مِّنَ ٱلْعِلْمِ إِلَّا قَلِيلًا
  </p>
  <p class="text-sm font-serif font-bold text-foreground mt-2">
    "And you have not been given of knowledge except a little." (Surah Al-Isra 17:85)
  </p>
</div>
`;

async function main() {
  console.log("==================================================");
  console.log("🚀 PUBLISHING ARTICLE: " + TITLE_BN);
  console.log("==================================================");

  const author = {
    id: AUTHOR_ID,
    name_bn: "এম. লিয়াকত",
    name_en: "Md Liakat",
    bio_bn: "পার্থিব জীবনে কর্মব্যস্ত আর আত্মিক জীবনে 'মুফলিহুন' বা সফলতার সন্ধানী। পেশাগত দায়িত্ব পালনের পাশাপাশি রাতের নীরবতায় মহান স্রষ্টার সান্নিধ্য ও প্রার্থনায় প্রশান্তি খোঁজার এক সাধারণ পথিক।",
    bio_en: "Busy with worldly duties by day, and a seeker of ultimate success as a 'Muflihun' by night. A simple traveler who balances professional responsibilities with finding peace through prayer and closeness to the Almighty in the silence of the night.",
    image_url: "https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg"
  };

  const primaryCategory = {
    id: CATEGORY_QURANIC_ID,
    name_bn: "কুরআনিক",
    name_en: "Quranic",
    slug: "quranic",
    description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
    sort_order: 2,
    is_restricted: false,
    show_in_menu: true
  };

  const researchCategory = {
    id: CATEGORY_RESEARCH_ID,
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
    "কুরআনিক",
    "গবেষণা",
    "যিকর",
    "কুরআন",
    "হেফাজত",
    "কদর",
    "ফিতরাহ",
    "সুন্নাতুল্লাহ",
    "১৫:৯",
    "এম. লিয়াকত"
  ];

  const newArticleData = {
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
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    categories: [primaryCategory, researchCategory],
    tags: tags,
    author: author,
    category: primaryCategory
  };

  const newArticleMeta = {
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
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: tags,
    author: author,
    category: primaryCategory
  };

  // 1. Update src/lib/staticArticlesData.ts
  console.log("1. Updating src/lib/staticArticlesData.ts...");
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  if (dataContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesData.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    dataContent = dataContent.replace(regex, JSON.stringify(newArticleData, null, 2) + ',');
  } else {
    const target = 'export const STATIC_ARTICLES: StaticArticle[] = [';
    dataContent = dataContent.replace(target, `${target}\n  ${JSON.stringify(newArticleData, null, 2)},`);
  }
  fs.writeFileSync(dataPath, dataContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");

  // 2. Update src/lib/staticArticlesMeta.ts
  console.log("2. Updating src/lib/staticArticlesMeta.ts...");
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  if (metaContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesMeta.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    metaContent = metaContent.replace(regex, JSON.stringify(newArticleMeta, null, 2) + ',');
  } else {
    const target = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
    metaContent = metaContent.replace(target, `${target}\n  ${JSON.stringify(newArticleMeta, null, 2)},`);
  }
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesMeta.ts successfully.");

  // 3. Update src/lib/allArticlesNav.ts
  console.log("3. Updating src/lib/allArticlesNav.ts...");
  const navPath = path.resolve('src/lib/allArticlesNav.ts');
  let navContent = fs.readFileSync(navPath, 'utf8');
  if (!navContent.includes(SLUG)) {
    const navItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN
    };
    const navTarget = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [';
    navContent = navContent.replace(navTarget, `${navTarget}\n  ${JSON.stringify(navItem, null, 2)},`);
    fs.writeFileSync(navPath, navContent, 'utf8');
    console.log("✅ Added to src/lib/allArticlesNav.ts successfully.");
  } else {
    console.log("Article already in allArticlesNav.ts.");
  }

  // 4. Create SQL migration file
  console.log("4. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20260928134000_insert_quran_preservation_or_dhikr_preservation.sql');
  const sql = `-- Migration: Insert Rich Text Article: quran-preservation-or-dhikr-preservation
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
  '${PUBLISHED_AT}',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY['কুরআনিক', 'গবেষণা', 'যিকর', 'কুরআন', 'হেফাজত', 'কদর', 'ফিতরাহ', 'সুন্নাতুল্লাহ', '১৫:৯', 'এম. লিয়াকত']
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
  console.log("✅ Generated migration file: " + migrationPath);
  console.log("🎉 Complete! Article " + SLUG + " successfully registered.");
}

main().catch(console.error);

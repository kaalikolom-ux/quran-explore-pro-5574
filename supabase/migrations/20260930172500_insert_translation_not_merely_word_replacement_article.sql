-- ==============================================================================
-- Migration: Insert Rich Text Article: translation-is-not-merely-word-replacement-quranic-word-weight
-- Author: আলম এম. (38aa28c8-3535-4a1b-ba06-3d1e2792a9c1)
-- Categories: কুরআনিক (9397b0e6-f196-47a1-80bd-fdfc98f82015), গবেষণা (e5a19d08-41fb-489d-905e-88c9f52a71b2)
-- ==============================================================================

INSERT INTO public.articles (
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
  '7b8c9d01-5e6f-4a8b-91c2-3d4e5f6a7b8c',
  'translation-is-not-merely-word-replacement-quranic-word-weight',
  'অনুবাদ যখন শুধু শব্দ বদল নয়: কুরআনের একটি শব্দের ওজন',
  'Translation is Not Merely Word Replacement: The Weight of a Single Quranic Word',
  'অনুবাদকে আমরা অনেক সময় এক ভাষার শব্দকে অন্য ভাষার শব্দ দিয়ে প্রতিস্থাপন ভাবি, কিন্তু কুরআনের শব্দ নির্বাচন, ব্যাকরণিক অবস্থান ও শব্দমূল অত্যন্ত সুনির্দিষ্ট। ''আকছার'' বনাম ''কাছীর'', ''হাসবুনাল্লাহ'' বনাম ''হাসীব'' এবং ''ন-যা-ল'' মূলের বৈচিত্র্যের ওপর আলম এম.-এর বিশেষ ভাষাতাত্ত্বিক ও গবেষণামূলক প্রবন্ধ।',
  'Translation is often perceived as mere word substitution, yet Quranic lexical roots, grammatical syntactic roles, and context carry profound weight. An analytical research essay examining the roots N-Z-L, Akthar vs Kathir, and Hasbunallah vs Haseeb by Alam M.',
  '<div class="space-y-6 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Box -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “অনুবাদকে আমরা অনেক সময় এক ভাষার শব্দকে অন্য ভাষার শব্দ দিয়ে প্রতিস্থাপন করার কাজ হিসেবে দেখি। কিন্তু কুরআনের মতো একটি গ্রন্থের ক্ষেত্রে বিষয়টি এত সরল নয়। একটি শব্দের নির্বাচন, তার ব্যাকরণগত অবস্থান, শব্দমূল, বাক্যে তার ভূমিকা এবং একই শব্দের অন্যত্র ব্যবহারের ধরন একসঙ্গে বিবেচনা না করলে অনুবাদ মূল বক্তব্য থেকে সরে যেতে পারে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে একটি বিষয় শুরুতেই পরিষ্কার করা দরকার। অনুপযুক্ত অনুবাদ মানেই যে সম্পূর্ণ ভুল অনুবাদ, তা নয়। কখনো অনুবাদটি মোটামুটি গ্রহণযোগ্য মনে হলেও মূল আরবি শব্দের বিশেষ অর্থ, ব্যাকরণগত ভূমিকা কিংবা প্রসঙ্গের একটি গুরুত্বপূর্ণ দিক হারিয়ে যেতে পারে। ফলে পাঠক এমন একটি অর্থ গ্রহণ করতে পারেন, যা মূল আরবি বাক্যটি সরাসরি বলছে না।
</p>

<!-- Ayah 4:82 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাদাব্বুর ও সামগ্রিক সামঞ্জস্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخْتِلَٰفًا كَثِيرًا ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Afalā yatadabbarūnal-qur’ān, wa law kāna min ‘indi ghayrillāhi lawajadū fīhikh-tilāfan kathīrā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>অনুবাদ:</strong> তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? আর এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু অসংগতি খুঁজে পেত।
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অর্থাৎ একটি শব্দের অর্থ নির্ধারণের সময় শুধু একটি অভিধানের অর্থ নয়, কুরআনের সামগ্রিক ব্যবহারও সমানভাবে গুরুত্বপূর্ণ।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 1 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">১</span>
  শব্দমূল: একটি শব্দের ভেতরের কাঠামো
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আরবি ভাষার একটি গুরুত্বপূর্ণ বৈশিষ্ট্য হলো বহু শব্দের গঠন তিনটি মৌলিক ব্যঞ্জনধ্বনির ওপর প্রতিষ্ঠিত। একে সাধারণভাবে <strong class="text-primary font-bold">ثُلَاثِي (ছুলাছী)</strong> বলা হয়, অর্থাৎ তিন-অক্ষরবিশিষ্ট মূল।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  তবে এখানে একটি সতর্কতা জরুরি। একটি শব্দের তিনটি মূল অক্ষর জানলেই তার সব রূপের অর্থ স্বয়ংক্রিয়ভাবে নির্ধারিত হয়ে যায় না। মূলের সঙ্গে ক্রিয়াপদ বা শব্দের গঠন, রূপ, ব্যাকরণ এবং প্রসঙ্গ যুক্ত হয়ে নির্দিষ্ট অর্থ তৈরি করে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  যেমন <strong class="text-primary font-bold">ن ز ل (ন-যা-ল)</strong> মূলের সঙ্গে সম্পর্কিত কয়েকটি কুরআনিক রূপ দেখা যায়:
</p>

<!-- 3-Column Root Derivation Cards -->
<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">অতীতকাল (Verb Form I)</span>
      <span class="font-arabic font-bold text-lg text-foreground">نَزَلَ</span>
    </div>
    <div class="font-bold text-sm text-foreground">নাযালা</div>
    <p class="text-xs text-muted-foreground mt-1">নামা বা অবতরণ করা (স্বতঃস্ফূর্ত অবতরণ)।</p>
  </div>

  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">ক্রিয়া (Verb Form IV)</span>
      <span class="font-arabic font-bold text-lg text-foreground">أَنْزَلَ</span>
    </div>
    <div class="font-bold text-sm text-foreground">আনযালা</div>
    <p class="text-xs text-muted-foreground mt-1">নামানো বা অবতীর্ণ করা (নির্দিষ্ট সত্তার মাধ্যমে প্রেরণ)।</p>
  </div>

  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs hover:border-primary/40 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-primary">ক্রিয়াবাচক বিশেষ্য (Maṣdar)</span>
      <span class="font-arabic font-bold text-lg text-foreground">تَنْزِيل</span>
    </div>
    <div class="font-bold text-sm text-foreground">তানযীল</div>
    <p class="text-xs text-muted-foreground mt-1">ধারাবাহিক অবতরণ বা নাযিলকরণ, যা কুরআনে ওহীর অবতরণের প্রসঙ্গে ব্যবহৃত।</p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এগুলোকে শুধু একই অর্থের বিভিন্ন শব্দ হিসেবে দেখলে আরবি ক্রিয়ার গঠনগত পার্থক্যটি হারিয়ে যায়। তাই কুরআনের কোনো শব্দ অনুবাদ করার সময় তার <strong>মূল, রূপ, বাক্যে অবস্থান এবং প্রসঙ্গ</strong> একসঙ্গে দেখা দরকার।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 2 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">২</span>
  “অধিকাংশ” শব্দটি কি সবসময় একই অর্থ বহন করে?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে একটি গুরুত্বপূর্ণ উদাহরণ পাওয়া যায় <strong class="text-primary font-bold">أَكْثَر (আকছার)</strong> এবং <strong class="text-primary font-bold">كَثِير (কাছীর)</strong>-এর ব্যবহারে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কোনো কোনো আলোচনায় দাবি করা হয় যে সূরা আল-বাকারাহ ২:২৪৩-এ <strong>أَكْثَر (আকছার)</strong> নাকি মানুষের সংখ্যা বোঝায় না, বরং তাদের কৃতজ্ঞতার পরিপূর্ণতার মাত্রা বোঝায়। কিন্তু কুরআনের আরবি বাক্যটি সরাসরি পরীক্ষা করলে এই দাবিটি টেকে না।
</p>

<!-- Ayah 2:243 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারাহ (২:২৪৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আকছারান্-নাস ও কৃতজ্ঞতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ۞ أَلَمْ تَرَ إِلَى ٱلَّذِينَ خَرَجُوا۟ مِن دِيَٰرِهِمْ وَهُمْ أُلُوفٌ حَذَرَ ٱلْمَوْتِ فَقَالَ لَهُمُ ٱللَّهُ مُوتُوا۟ ثُمَّ أَحْيَٰهُمْ ۚ إِنَّ ٱللَّهَ لَذُو فَضْلٍ عَلَى ٱلنَّاسِ وَلَٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يَشْكُرُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Alam tara ilalladhīna kharajū min diyārihim wa hum ulūfun ḥadharal-mawt. Faqāla lahumullāhu mūtū thumma aḥyāhum. Innallāha ladhū faḍlin ‘alan-nāsi wa lakinna aktharan-nāsi lā yashkurūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>অনুবাদ:</strong> তুমি কি তাদের দেখনি, যারা মৃত্যুর ভয়ে নিজেদের আবাসস্থল থেকে বের হয়েছিল, যদিও তারা ছিল অসংখ্য? অতঃপর আল্লাহ তাদের বলেছিলেন, “মৃত হও”, তারপর তিনি তাদের জীবিত করেছিলেন। নিশ্চয়ই আল্লাহ মানুষের প্রতি অনুগ্রহের অধিকারী। কিন্তু অধিকাংশ মানুষ কৃতজ্ঞতা প্রকাশ করে না।
  </div>
</div>

<div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 my-6 leading-relaxed font-serif text-sm sm:text-base">
  🔍 <strong>ভাষাগত সমীকরণ:</strong> এখানে <span class="font-arabic font-bold text-lg text-primary">أَكْثَرَ ٱلنَّاسِ</span> (আকছারান্-নাস) সরাসরি <strong>“অধিকাংশ মানুষ”</strong>। কারণ <strong>أَكْثَرَ (আকছার)</strong>-এর সঙ্গে <strong>النَّاسِ (আন্-নাস)</strong> ইদাফাহ (সংযুক্ত পদ) রূপে যুক্ত হয়েছে।
  <div class="mt-3 p-3 rounded-xl bg-card border border-border text-foreground">
    সুতরাং এই আয়াতকে এমনভাবে অনুবাদ করা যে “মানুষের কৃতজ্ঞতা পূর্ণ নয়” এবং সেখানে মানুষের সংখ্যাগত অধিকাংশের অর্থ নেই, তা আরবি বাক্যটির সরাসরি গঠন দ্বারা সমর্থিত নয়। এখানে কুরআনের শব্দকে তার নিজের বাক্যগঠন অনুযায়ী পড়াই অধিক নিরাপদ।
  </div>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 3 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৩</span>
  সূরা আল-আন‘আম ৬:১১৬ এবং “অধিকাংশের অনুসরণ”
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এই আলোচনায় আরও গুরুত্বপূর্ণ একটি আয়াত হলো সূরা আল-আন‘আমের ১১৬ নং আয়াত:
</p>

<!-- Ayah 6:116 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আন‘আম (৬:১১৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অধিকাংশ মানুষ ও অনুমাননির্ভরতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِن تُطِعْ أَكْثَرَ مَن فِى ٱلْأَرْضِ يُضِلُّوكَ عَن سَبِيلِ ٱللَّهِ ۚ إِن يَتَّبِعُونَ إِلَّا ٱلظَّنَّ وَإِنْ هُمْ إِلَّا يَخْرُصُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa in tuṭi‘ akthara man fīl-arḍi yuḍillūka ‘an sabīlillāh. In yattabi‘ūna illaz-ẓanna wa in hum illā yakhruṣūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>অনুবাদ:</strong> আর তুমি যদি পৃথিবীতে যারা আছে তাদের অধিকাংশের অনুসরণ করো, তারা তোমাকে আল্লাহর পথ থেকে বিচ্যুত করবে। তারা তো কেবল অনুমান অনুসরণ করে এবং তারা কেবল অনুমাননির্ভর কথা বলে।
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে <strong class="text-primary font-bold">أَكْثَرَ مَن فِي الْأَرْضِ (আকছারা মান ফিল-আরদ)</strong> একটি স্পষ্ট পরিমাণগত প্রকাশ। অর্থাৎ পৃথিবীতে যারা আছে তাদের অধিকাংশ।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  তারপর আয়াত নিজেই সেই অনুসরণের সমস্যাটি নিখুঁতভাবে ব্যাখ্যা করেছে:
</p>

<div class="my-4 p-4 rounded-xl border border-border bg-secondary/30">
  <div class="font-arabic font-bold text-lg text-foreground text-right" dir="rtl">إِن يَتَّبِعُونَ إِلَّا ٱلظَّنَّ</div>
  <div class="text-xs text-muted-foreground font-mono italic mt-1">In yattabi‘ūna illaz-ẓann</div>
  <div class="text-sm sm:text-base font-serif text-foreground font-medium mt-1">অর্থাৎ তারা কেবল <strong>الظَّنّ (আয-যান্ন)</strong> অনুসরণ করে।</div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে <strong>ظَنّ (যান্ন)</strong>-এর মধ্যে অনুমান, ধারণা বা নিশ্চিত জ্ঞানবিহীন বিশ্বাসের অর্থক্ষেত্র রয়েছে। ফলে আয়াতের সতর্কতাটি শুধু “সংখ্যাগরিষ্ঠ” হওয়ার বিরুদ্ধে নয়। বরং সংখ্যাগরিষ্ঠ অনুসরণের সঙ্গে যে <strong>অনুমাননির্ভর অনুসরণ</strong> যুক্ত হয়েছে, আয়াত সেটিকেও দ্ব্যর্থহীনভাবে স্পষ্ট করে দিয়েছে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4 font-medium text-destructive">
  📌 অর্থাৎ একটি অনুবাদে “অধিকাংশ” শব্দটি রাখা হলেও তার পরের অংশটি বাদ দিলে আয়াতের যুক্তির কাঠামো অসম্পূর্ণ হয়ে যায়।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 4 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৪</span>
  “হাসবুনাল্লাহ” কি শুধু “আল্লাহ আমাদের জন্য যথেষ্ট”?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আরেকটি গুরুত্বপূর্ণ শব্দ হলো <strong class="text-primary font-bold">حَسْب (হাসব)</strong> এবং এর সঙ্গে সম্পর্কিত <strong class="text-primary font-bold">حَسِيب (হাসীব)</strong>।
</p>

<!-- Ayah 3:173 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে ইমরান (৩:১৭৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">হাসবুনাল্লাহু ওয়া নি‘মাল ওয়াকীল</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ٱلَّذِينَ قَالَ لَهُمُ ٱلنَّاسُ إِنَّ ٱلنَّاسَ قَدْ جَمَعُوا۟ لَكُمْ فَٱخْشَوْهُمْ فَزَادَهُمْ إِيمَٰنًا وَقَالُوا۟ حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Alladhīna qāla lahumun-nāsu innan-nāsa qad jama‘ū lakum fakhshawhum fazādahum īmānan wa qālū ḥasbunallāhu wa ni‘mal-wakīl.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>অনুবাদ:</strong> যাদেরকে মানুষ বলেছিল, “মানুষ তোমাদের বিরুদ্ধে সমবেত হয়েছে, অতএব তাদের ভয় করো।” কিন্তু তা তাদের ঈমান বৃদ্ধি করেছিল এবং তারা বলেছিল, “আল্লাহ আমাদের জন্য যথেষ্ট এবং তিনি কত উত্তম কর্মবিধায়ক।”
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে <strong>حَسْبُنَا (হাসবুনা)</strong>-কে শুধু “সম্মানীয়” বা “মর্যাদাবান” হিসেবে অনুবাদ করলে বাক্যের প্রসঙ্গটি দুর্বল হয়ে যায়। কারণ বক্তারা কঠিন বিপদের মুখে বলছে:
</p>

<div class="p-4 rounded-xl border-l-4 border-emerald-500 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200 font-serif text-base sm:text-lg font-bold my-4">
  حَسْبُنَا اللَّهُ (হাসবুনাল্লাহ) — অর্থাৎ আল্লাহ তাদের জন্য যথেষ্ট।
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  বাক্যের পরবর্তী অংশ: <strong>وَنِعْمَ الْوَكِيلُ (ওয়া নি‘মাল-ওয়াকীল)</strong> আল্লাহর ওপর নির্ভরতার একই প্রসঙ্গকে আরও স্পষ্ট করে। তাই এখানে “আল্লাহ আমাদের জন্য যথেষ্ট” অর্থটি কুরআনের বাক্যগত প্রসঙ্গের সঙ্গে সরাসরি সামঞ্জস্যপূর্ণ।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 5 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৫</span>
  “حَسِيب (হাসীব)” কি “حَسْب (হাসব)” থেকে একই অর্থ?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানেই অনুবাদের সূক্ষ্মতা আরও স্পষ্ট হয়। সূরা আন-নিসা ৪:৬-এ এসেছে:
</p>

<!-- Ayah 4:6 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কাফা বিল্লাহি হাসীবা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَكَفَىٰ بِٱللَّهِ حَسِيبًا ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa kafā billāhi ḥasībā.
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে দুটি পৃথক শব্দ রয়েছে:
</p>

<!-- Two Separate Words Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5">
    <div class="font-arabic font-bold text-lg text-primary mb-1">كَفَىٰ (কাফা)</div>
    <div class="text-sm font-bold text-foreground">যথেষ্ট হওয়া / পর্যাপ্ত হওয়া</div>
    <p class="text-xs text-muted-foreground mt-1">ক্রিয়াপদ হিসেবে কোনো কিছু অভাব মোচন করা বা যথেষ্ট হওয়া বোঝায়।</p>
  </div>
  <div class="p-4 rounded-xl border border-border bg-card">
    <div class="font-arabic font-bold text-lg text-foreground mb-1">حَسِيب (হাসীব)</div>
    <div class="text-sm font-bold text-foreground">হিসাব গ্রহণকারী / পরিগণক</div>
    <p class="text-xs text-muted-foreground mt-1">হিসাব সংরক্ষণকারী বা হিসাব নেওয়ার বিশেষ ভূমিকা বোঝায়।</p>
  </div>
</div>

<!-- Word Breakdown Table for 4:6 -->
<div class="my-6 overflow-x-auto">
  <table class="w-full text-left text-xs sm:text-sm border-collapse rounded-xl overflow-hidden border border-border">
    <thead class="bg-secondary/60 text-foreground font-semibold">
      <tr>
        <th class="p-3 border-b border-border font-arabic text-right">আরবি অংশ</th>
        <th class="p-3 border-b border-border font-mono">উচ্চারণ</th>
        <th class="p-3 border-b border-border">ব্যাকরণিক ভূমিকা</th>
        <th class="p-3 border-b border-border">শব্দগত অর্থ</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/60 font-serif">
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-primary">كَفَىٰ</td>
        <td class="p-3 font-mono text-muted-foreground">কাফা</td>
        <td class="p-3 text-foreground font-mono text-xs">অতীতকাল ক্রিয়া</td>
        <td class="p-3 text-foreground font-medium">যথেষ্ট হওয়া</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-foreground">بِٱللَّهِ</td>
        <td class="p-3 font-mono text-muted-foreground">বিল্লাহি</td>
        <td class="p-3 text-foreground font-mono text-xs">বা-হরফে জর + বিশেষ্য</td>
        <td class="p-3 text-foreground font-medium">আল্লাহই / আল্লাহর দ্বারা</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-emerald-600">حَسِيبًا</td>
        <td class="p-3 font-mono text-muted-foreground">হাসীবা</td>
        <td class="p-3 text-foreground font-mono text-xs">তাময়ীয / হাল</td>
        <td class="p-3 text-foreground font-bold">হিসাব গ্রহণকারী হিসেবে</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="p-5 rounded-2xl border-l-4 border-primary bg-primary/10 my-6 font-serif text-base sm:text-lg font-bold text-foreground">
  সঠিক অর্থ: “হিসাবকারী হিসেবে আল্লাহই যথেষ্ট।”
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে <strong>كَفَىٰ (কাফা)</strong> এবং <strong>حَسِيب (হাসীব)</strong> একই অর্থের দুটি শব্দ নয়। বরং একটি “যথেষ্টতা” প্রকাশ করছে, অন্যটি আল্লাহর হিসাবগ্রহণকারী ভূমিকা প্রকাশ করছে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4 font-semibold text-primary">
  💡 এটি অনুবাদের একটি মৌলিক শিক্ষা। একই বাক্যে দুটি ভিন্ন শব্দ থাকলে শুধু কাছাকাছি কোনো বাংলা অর্থ বসিয়ে দুটিকে এক করে দেওয়া উচিত নয়।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 6: Comparative Lexical Table -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৬</span>
  মৌলিক ভাষাতাত্ত্বিক তুলনামূলক সারণি
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  নিচের সারণিতে আলোচিত প্রধান শব্দগুলোর গঠনগত ও প্রাসঙ্গিক বৈশিষ্ট্যের সারসংক্ষেপ দেওয়া হলো:
</p>

<div class="my-6 overflow-x-auto">
  <table class="w-full text-left text-xs sm:text-sm border-collapse rounded-xl overflow-hidden border border-border">
    <thead class="bg-secondary/80 text-foreground font-semibold">
      <tr>
        <th class="p-3.5 border-b border-border font-arabic text-right">শব্দরূপ</th>
        <th class="p-3.5 border-b border-border">আয়াত রেফারেন্স</th>
        <th class="p-3.5 border-b border-border">শব্দমূল (Root)</th>
        <th class="p-3.5 border-b border-border">ব্যাকরণিক ভূমিকা</th>
        <th class="p-3.5 border-b border-border">সতর্ক অনুবাদ ও তাৎপর্য</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/60 font-serif">
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-primary">أَكْثَرَ ٱلنَّاسِ</td>
        <td class="p-3 font-mono text-xs text-muted-foreground">সূরা আল-বাকারাহ ২:২৪৩</td>
        <td class="p-3 font-mono text-xs">ك ث ر</td>
        <td class="p-3 text-foreground">ইদাফাহ (সংযুক্ত পরিমাণ)</td>
        <td class="p-3 text-foreground font-medium">“অধিকাংশ মানুষ”; পরিমাণগত সংখ্যা, কেবল গুণগত মাত্রা নয়।</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-primary">أَكْثَرَ مَن فِى ٱلْأَرْضِ</td>
        <td class="p-3 font-mono text-xs text-muted-foreground">সূরা আল-আন‘আম ৬:১১৬</td>
        <td class="p-3 font-mono text-xs">ك ث ر</td>
        <td class="p-3 text-foreground">পরিমাণগত ইদাফাহ</td>
        <td class="p-3 text-foreground font-medium">“পৃথিবীতে যারা আছে তাদের অধিকাংশ”; অনুমানের অন্ধ অনুসরণ।</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-primary">حَسْبُنَا ٱللَّهُ</td>
        <td class="p-3 font-mono text-xs text-muted-foreground">সূরা আলে ইমরান ৩:১৭৩</td>
        <td class="p-3 font-mono text-xs">ح س ب</td>
        <td class="p-3 text-foreground">বিশেষ্য + সর্বনাম</td>
        <td class="p-3 text-foreground font-medium">“আল্লাহ আমাদের জন্য যথেষ্ট”; বিপদমুহূর্তে পূর্ণ নির্ভরতা।</td>
      </tr>
      <tr class="hover:bg-secondary/30">
        <td class="p-3 font-arabic text-base text-right font-bold text-primary">حَسِيبًا</td>
        <td class="p-3 font-mono text-xs text-muted-foreground">সূরা আন-নিসা ৪:৬</td>
        <td class="p-3 font-mono text-xs">ح س ب</td>
        <td class="p-3 text-foreground">বিশেষণ / তাময়ীয</td>
        <td class="p-3 text-foreground font-medium">“হিসাব গ্রহণকারী হিসেবে”; কাফা (যথেষ্টতা)-র সাথে ভিন্ন অর্থ।</td>
      </tr>
    </tbody>
  </table>
</div>

<hr class="my-8 border-border/60">

<!-- SECTION 7 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৭</span>
  কুরআনের ভেতরেই শব্দের পার্থক্য খুঁজতে হবে
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনের ভাষা বোঝার সবচেয়ে শক্তিশালী পদ্ধতিগুলোর একটি হলো কুরআনের নিজের ব্যবহারের মাধ্যমে একটি শব্দের অর্থ যাচাই করা।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কোনো শব্দের অভিধানে পাঁচটি অর্থ পাওয়া গেলেই পাঁচটিই প্রত্যেক আয়াতে বসানো যাবে না। আবার প্রচলিত অনুবাদে একটি অর্থ বহু বছর ধরে ব্যবহৃত হয়েছে বলেই সেটিই প্রতিটি প্রসঙ্গে চূড়ান্ত হয়ে যায় না।
</p>

<!-- 9-Step Checklist Grid -->
<div class="my-6 p-6 rounded-2xl border border-border bg-card shadow-xs">
  <h3 class="font-bold text-sm sm:text-base text-foreground mb-4 flex items-center gap-2">
    <span class="text-primary font-bold">✔</span> শব্দ যাচাইয়ের ৯-দফা ভাষাতাত্ত্বিক চেকলিস্ট:
  </h3>
  <ol class="space-y-3 font-serif text-sm sm:text-base text-foreground/90 list-decimal pl-5">
    <li class="pl-1"><strong>শব্দটির মূল কী?</strong> (যেমন: ك ث ر, ح س ب, ইত্যাদি)</li>
    <li class="pl-1"><strong>কোন রূপে শব্দটি এসেছে?</strong> (Form I, Form IV, Maṣdar ইত্যাদি)</li>
    <li class="pl-1"><strong>এটি ক্রিয়া, বিশেষ্য, বিশেষণ না অন্য কোনো গঠন?</strong></li>
    <li class="pl-1"><strong>বাক্যে এর সঙ্গে কোন শব্দ যুক্ত হয়েছে?</strong> (ইদাফাহ বা হরফে জর কী?)</li>
    <li class="pl-1"><strong>কর্তা, কর্ম বা অন্য পদের সঙ্গে এর সম্পর্ক কী?</strong></li>
    <li class="pl-1"><strong>কুরআনের অন্যত্র একই রূপ কীভাবে ব্যবহৃত হয়েছে?</strong></li>
    <li class="pl-1"><strong>একই বাক্যে কাছাকাছি অর্থের অন্য কোনো শব্দ থাকলে তাদের আলাদা ভূমিকা কী?</strong> (যেমন: কাফা ও হাসীব)</li>
    <li class="pl-1"><strong>প্রসঙ্গটি কী বলছে?</strong> (উৎস, শ্রোতা এবং পরিস্থিতি)</li>
    <li class="pl-1"><strong>এবং সবচেয়ে গুরুত্বপূর্ণ:</strong> একটি অনুবাদ কি কুরআনের অন্য আয়াতের সঙ্গে সাংঘর্ষিক হয়ে যাচ্ছে? (সূরা ৪:৮২ ফিল্টার)</li>
  </ol>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এই পদ্ধতি অনুসরণ না করলে অনুবাদক অজান্তেই নিজের পরিচিত ধারণাকে মূল আরবি শব্দের ওপর চাপিয়ে দিতে পারেন।
</p>

<hr class="my-8 border-border/60">

<!-- SECTION 8 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-mono font-bold">৮</span>
  অনুবাদকের কাজ শুধু শব্দ খোঁজা নয়
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনের অনুবাদ তাই নিছক শব্দ প্রতিস্থাপন নয়। অনুবাদকের কাজ হলো একটি আরবি বাক্যের অর্থকে অন্য ভাষায় এমনভাবে পৌঁছে দেওয়া, যাতে মূল বাক্যের যতটা সম্ভব বেশি তথ্য অক্ষুণ্ণ থাকে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  একটি শব্দের অভিধানগত অর্থ, শব্দমূল, রূপতত্ত্ব, বাক্যতত্ত্ব এবং প্রসঙ্গকে আলাদা আলাদা করে দেখলে পূর্ণ অর্থ পাওয়া যায় না। এগুলোকে একসঙ্গে দেখতে হয়।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  তবে এর বিপরীত ভুলটিও সমান গুরুত্বপূর্ণ। কোনো শব্দের একটি সম্ভাব্য গভীর বা প্রতীকী অর্থ পাওয়া গেলেই সেটিকে প্রত্যেক আয়াতে বসিয়ে দেওয়া যাবে না। কুরআনের একটি শব্দ যেখানে সরাসরি সংখ্যাগত অর্থে ব্যবহৃত হয়েছে, সেখানে তাকে অন্য কোনো বিমূর্ত অর্থে নিয়ে যাওয়ার আগে শক্তিশালী ভাষাগত প্রমাণ প্রয়োজন।
</p>

<!-- 3 Pillar Summary Box -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-primary/30 bg-primary/5">
    <span class="text-xs font-mono font-bold text-primary uppercase block mb-1">সতর্কতার উদাহরণ ০১</span>
    <p class="text-xs sm:text-sm text-foreground/90 font-serif leading-relaxed">
      ২:২৪৩-এর <strong>أَكْثَرَ النَّاسِ</strong> এবং ৬:১১৬-এর <strong>أَكْثَرَ مَن فِي الْأَرْضِ</strong> দেখায়, যেখানে স্পষ্ট পরিমাণগত সংখ্যা রয়েছে সেখানে জোরপূর্বক বিমূর্ত অর্থ চাপানো ভাষাগতভাবে ত্রুটিপূর্ণ।
    </p>
  </div>
  <div class="p-4 rounded-xl border border-border bg-card">
    <span class="text-xs font-mono font-bold text-foreground uppercase block mb-1">সতর্কতার উদাহরণ ০২</span>
    <p class="text-xs sm:text-sm text-foreground/90 font-serif leading-relaxed">
      ৪:৬-এর <strong>كَفَىٰ</strong> এবং <strong>حَسِيبًا</strong> দেখায়, কাছাকাছি শব্দমূলের সঙ্গে সম্পর্ক থাকলেও বাক্যে তাদের কাজ ও অর্থ সম্পূর্ণ আলাদা এবং অনন্য।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনকে কুরআনের ভাষায় বোঝার চেষ্টা তাই কোনো একটি শব্দের জন্য পছন্দের অর্থ বেছে নেওয়া নয়। বরং শব্দটি যেখানে যেখানে এসেছে, সেখানে তার ব্যবহার পরীক্ষা করা।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  শেষ পর্যন্ত অনুবাদের লক্ষ্য হওয়া উচিত নিজের ধারণাকে কুরআনের ওপর চাপিয়ে দেওয়া নয়, বরং কুরআনের শব্দচয়ন যতটা সম্ভব সততার সঙ্গে পাঠকের কাছে পৌঁছে দেওয়া।
</p>

<!-- Conclusion Banner -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white shadow-lg text-center">
  <p class="text-sm sm:text-base text-emerald-200 uppercase tracking-wider font-mono font-bold mb-2">
    চূড়ান্ত সারসংক্ষেপ
  </p>
  <p class="text-base sm:text-xl font-serif font-medium leading-relaxed max-w-2xl mx-auto">
    একটি অনুবাদ যত সুন্দরই হোক, সেটি মূল কুরআন নয়। মূল কুরআনের আরবি শব্দ, তার গঠন, বাক্য এবং পারস্পরিক সম্পর্কই অনুবাদের আসল মানদণ্ড।
  </p>
  <div class="mt-4 pt-4 border-t border-emerald-700/60 inline-block font-bold text-lg sm:text-2xl text-emerald-300 font-serif">
    “অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড।”
  </div>
</div>

</div>',
  'Translation is often treated as the simple substitution of words from one language to another. However, in a text as syntactically dense and lexically deliberate as the Qur''an, translation is far more demanding. A comprehensive analytical investigation into root derivations (N-Z-L), Akthar vs Kathir, and Hasbunallah vs Haseeb by Alam M.',
  true,
  NOW(),
  NOW(),
  NOW(),
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1',
  '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  ARRAY['কুরআনিক', 'গবেষণা', 'ভাষাতত্ত্ব', 'অনুবাদ', 'শব্দার্থ', 'তাদাব্বুর', 'আলম এম.']
)
ON CONFLICT (slug) DO UPDATE SET
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  updated_at = NOW(),
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags;

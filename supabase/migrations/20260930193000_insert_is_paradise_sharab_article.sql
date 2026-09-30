-- Migration: Insert article "জান্নাতের ‘সারাব’ কি মদ? কুরআনের শব্দ, মূলধাতু ও প্রসঙ্গের আলোকে একটি পাঠ"
-- Author: Alam M (38aa28c8-3535-4a1b-ba06-3d1e2792a9c1)
-- Categories: কুরআনিক & গবেষণা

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
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  category_ids,
  tags
) VALUES (
  '9d0e1f23-8a9b-4c0d-a3e4-5f6a7b8c9d0e',
  'is-paradise-sharab-alcohol-quranic-roots-context',
  'জান্নাতের ‘সারাব’ কি মদ? কুরআনের শব্দ, মূলধাতু ও প্রসঙ্গের আলোকে একটি পাঠ',
  'Is Paradise''s ''Sharab'' Wine? A Linguistic Analysis in Light of Quranic Roots and Context',
  'জান্নাত-বর্ণনায় ৪৭:১৫-এর ''খামর'' ও ''শারাব'' কি পার্থিব মদ? ''মাসাল'' (উপমা), আরবি মূলধাতু (খ-ম-র ও শ-র-ব) এবং তুলনামূলক আয়াতের আলোকে একটি মৌলিক ভাষাতাত্ত্বিক পাঠ। আলম এম.-এর বিশ্লেষণ।',
  'Is Paradise''s ''Sharab'' wine? A linguistic analysis of Surah Muhammad 47:15, root words (sh-r-b, kh-m-r), and Quranic cross-references by Alam M.',
  $$<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের জান্নাত-বর্ণনা নিয়ে সবচেয়ে প্রচলিত ধারণাগুলোর একটি হলো, সেখানে নাকি বাস্তব অর্থেই পানির নদী, দুধের নদী, মধুর নদী এবং মদের নদী থাকবে। বিশেষ করে <strong>সূরা মুহাম্মাদ ৪৭:১৫</strong>-এর <span class="font-arabic font-bold text-primary text-lg">خَمْر</span> (খামর) শব্দটিকে সরাসরি ‘মদ’ এবং <span class="font-arabic font-bold text-primary text-lg">شَرَاب</span> (শারাব) শব্দটিকে ‘মদ্যপ পানীয়’ হিসেবে ধরে নেওয়া হয়েছে। কিন্তু কুরআনের ভাষা বিশ্লেষণ করলে এখানে একটি গুরুত্বপূর্ণ পার্থক্য সামনে আসে। <strong>شَرَاب (শারাব) আর خَمْر (খামর) এক শব্দ নয়</strong>। আবার <strong>مَثَل (মাসাল)</strong> শব্দটিকেও উপেক্ষা করলে ৪৭:১৫-এর বাক্যগত কাঠামো ঠিকভাবে বোঝা যায় না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  তাই বিষয়টি বোঝার জন্য কোনো একটি অনুবাদের ওপর নির্ভর না করে কুরআনের নিজস্ব শব্দব্যবহার, মূলধাতু, ব্যাকরণ এবং পারস্পরিক প্রসঙ্গ দেখা প্রয়োজন।
</p>

<!-- Section 1 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১.</span> সূরা মুহাম্মাদ ৪৭:১৫: প্রথম শব্দটিই গুরুত্বপূর্ণ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আয়াতটি শুরু হচ্ছে একটি গভীর অলংকারিক ভিত্তির ওপর:
</p>

<!-- Ayah 47:15 Opening Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা মুহাম্মাদ (৪৭:১৫) — প্রথমাংশ
    </span>
    <span class="text-xs text-muted-foreground font-mono">উপমার প্রারম্ভিক ঘোষণা</span>
  </div>
  <p class="text-right font-arabic text-2xl sm:text-3xl leading-loose text-foreground py-2" dir="rtl">
    مَّثَلُ ٱلْجَنَّةِ ٱلَّتِى وُعِدَ ٱلْمُتَّقُونَ ۖ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Mathalu al-jannati allatī wu‘ida al-muttaqūn...
  </div>
  <div class="mt-2 text-xs sm:text-sm text-foreground/80 font-serif">
    <strong>উচ্চারণ:</strong> মাসালুল জান্নাতিল্লাতী উ‘ইদাল মুত্তাকূন
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “যে জান্নাতের প্রতিশ্রুতি মুত্তাকীদের দেওয়া হয়েছে, তার দৃষ্টান্ত হলো...”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এরপর আয়াতে পূর্ণাঙ্গভাবে বলা হয়েছে:
</p>

<!-- Full Ayah 47:15 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-foreground border border-border">
      📖 পূর্ণাঙ্গ আয়াত: সূরা মুহাম্মাদ ৪৭:১৫
    </span>
    <span class="text-xs text-muted-foreground font-mono">চারটি নহর ও চূড়ান্ত বৈপরীত্য</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    مَّثَلُ ٱلْجَنَّةِ ٱلَّتِى وُعِدَ ٱلْمُتَّقُونَ ۖ فِيهَآ أَنْهَٰرٌ مِّن مَّآءٍ غَيْرِ ءَاسِنٍ وَأَنْهَٰرٌ مِّن لَّبَنٍ لَّمْ يَتَغَيَّرْ طَعْمُهُۥ وَأَنْهَٰرٌ مِّنْ خَمْرٍ لَّذَّةٍ لِّلشَّٰرِبِينَ وَأَنْهَٰرٌ مِّنْ عَسَلٍ مُّصَفًّى ۖ وَلَهُمْ فِيهَا مِن كُلِّ ٱلثَّمَرَٰتِ وَمَغْفِرَةٌ مِّن رَّبِّهِمْ ۖ كَمَنْ هُوَ خَٰلِدٌ فِى ٱلنَّارِ وَسُقُوا۟ مَآءً حَمِيمًا فَقَطَّعَ أَمْعَآءَهُمْ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-serif leading-relaxed">
    <strong>উচ্চারণ:</strong> ফীহা আনহারুম মিন মা-ইন গাইরি আ-সিন, ওয়া আনহারুম মিল্লাবানিল লাম ইয়াতাগাইয়ার ত্বা’মুহু, ওয়া আনহারুম মিন খামরিল লাযযাতিল লিশ-শারিবীন, ওয়া আনহারুম মিন ‘আসালিম মুছাফ্ফা, ওয়া লাহুম ফীহা মিন কুল্লিছ-ছামারাত, ওয়া মাগফিরাতুম মির রব্বিহিম, কামান হুওয়া খালিদুন ফিন-নারি ওয়া সুকু মা-আন হামীমান ফাক্বাত্তা‘আ আম‘আ-আহুম।
  </div>
  <div class="mt-4 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “তাতে রয়েছে এমন পানির নহর যা দূষিত হয় না; এমন দুধের নহর যার স্বাদ অপরিবর্তিত থাকে; এমন খামরের নহর যা পানকারীদের জন্য সুস্বাদু; এবং পরিশোধিত মধুর নহর। আর তাদের জন্য সেখানে রয়েছে সব ধরনের ফলমূল এবং তাদের প্রতিপালকের পক্ষ থেকে ক্ষমা। তারা কি তাদের মতো, যারা চিরকাল আগুনে থাকবে এবং যাদের ফুটন্ত পানি পান করানো হবে, যা তাদের নাড়িভুঁড়ি ছিন্নভিন্ন করে দেবে?”
  </div>
</div>

<!-- Highlight Box -->
<div class="my-6 p-5 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
  <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-lg">
    💡
  </div>
  <div>
    <h4 class="font-bold text-foreground text-sm sm:text-base">উপমার প্রাথমিক চাবিকাঠি:</h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed mt-1">
      এখানে শুরুতেই <span class="font-arabic font-bold text-primary">مَثَل</span> (মাসাল) শব্দটি দিয়ে বিষয়টি তুলে ধরা হয়েছে। অর্থাৎ জান্নাতের এই বর্ণনাটি কোনো পার্থিব ভৌগোলিক বাস্তবতার হুবহু বিবরণ নয়, বরং এটি একটি উপমা, দৃষ্টান্ত বা ধারণাগত উপস্থাপনা।
    </p>
  </div>
</div>

<!-- Section 2 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">২.</span> ‘মাসাল’ (مَثَل) শব্দের অর্থ কী?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আরবি ভাষায় <span class="font-arabic font-bold text-primary">م-ث-ل</span> (ম-ছ-ল) মূলধাতুটির অর্থ হলো:
</p>

<!-- Semantic List -->
<div class="grid grid-cols-2 sm:grid-cols-5 gap-3 my-4">
  <div class="p-3 rounded-xl bg-card border border-border text-center">
    <span class="text-primary font-bold block text-sm">১. সাদৃশ্য</span>
    <span class="text-[11px] text-muted-foreground">Similarity</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border text-center">
    <span class="text-primary font-bold block text-sm">২. তুলনা</span>
    <span class="text-[11px] text-muted-foreground">Comparison</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border text-center">
    <span class="text-primary font-bold block text-sm">৩. উপমা</span>
    <span class="text-[11px] text-muted-foreground">Parable / Metaphor</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border text-center">
    <span class="text-primary font-bold block text-sm">৪. দৃষ্টান্ত</span>
    <span class="text-[11px] text-muted-foreground">Example</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border text-center col-span-2 sm:col-span-1">
    <span class="text-primary font-bold block text-sm">৫. রূপক উপস্থাপনা</span>
    <span class="text-[11px] text-muted-foreground">Allegorical Model</span>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনে এই শব্দটি বহু জায়গায় এমন অর্থে এসেছে যেখানে কোনো গভীর সত্যকে মানুষের পরিচিত বিষয়ের মাধ্যমে বোঝানো হয়েছে। যেমন সূরা আল-হাশর ৫৯:২১-এ বলা হয়েছে:
</p>

<!-- Ayah 59:21 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary text-foreground">
      📖 সূরা আল-হাশর (৫৯:২১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দৃষ্টান্তের উদ্দেশ্য</span>
  </div>
  <p class="text-right font-arabic text-xl leading-loose text-foreground py-1" dir="rtl">
    وَتِلْكَ ٱلْأَمْثَٰلُ نَضْرِبُهَا لِلنَّاسِ لَعَلَّهُمْ يَتَفَكَّرُونَ
  </p>
  <div class="mt-2 text-sm font-serif text-foreground/90 font-medium">
    “আমি মানুষের জন্য এই সব দৃষ্টান্ত (الأَمْثَال) পেশ করি, যাতে তারা চিন্তা করে।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  সুতরাং সূরা মুহাম্মাদ ৪৭:১৫-এর শুরুতে যখন বলা হচ্ছে <span class="font-arabic font-bold text-primary">مَثَلُ الْجَنَّةِ</span> (জান্নাতের দৃষ্টান্ত), তখন বাক্যটির কাঠামোই বলে দিচ্ছে যে এর ভেতরের উপাদানগুলো মানুষের চেনা রূপকের মাধ্যমে জান্নাতের পরম কল্যাণ, তৃপ্তি ও নির্মলতাকে বোঝানোর জন্য আনা হয়েছে।
</p>

<!-- Section 3 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৩.</span> চারটি নহর: পার্থিব উপাদান নাকি গুণবাচক রূপক?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  আয়াতে চারটি মৌলিক উপাদানের প্রবাহের কথা বলা হয়েছে:
</p>

<!-- 4 Rivers Cards Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <!-- River 1 -->
  <div class="p-5 rounded-2xl border border-primary/30 bg-card shadow-xs">
    <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
      <span class="font-bold text-foreground text-base">১. অবিকৃত বিশুদ্ধ পানি</span>
      <span class="font-arabic text-primary font-bold text-lg" dir="rtl">مَاءٍ غَيْرِ آسِنٍ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <strong>প্রতীকী অর্থ:</strong> জীবন, অস্তিত্ব ও অনন্ত সজীবতার প্রতীক। পার্থিব পানি বদ্ধ হলে দুর্গন্ধযুক্ত ও দূষিত হয়, কিন্তু জান্নাতের পানি চিরস্থায়ী নির্মল।
    </p>
  </div>

  <!-- River 2 -->
  <div class="p-5 rounded-2xl border border-primary/30 bg-card shadow-xs">
    <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
      <span class="font-bold text-foreground text-base">২. স্বাদ অক্ষুণ্ণ দুধ</span>
      <span class="font-arabic text-primary font-bold text-lg" dir="rtl">لَبَنٍ لَمْ يَتَغَيَّرْ طَعْمُهُ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <strong>প্রতীকী অর্থ:</strong> পুষ্টি, কোমলতা ও সহজাত বিশুদ্ধতার প্রতীক। পার্থিব দুধ দ্রুত টকে যায় বা পচে যায়, কিন্তু জান্নাতের দুধের স্বাদ চির অপরিবর্তনীয়।
    </p>
  </div>

  <!-- River 3 -->
  <div class="p-5 rounded-2xl border border-accent/40 bg-card shadow-xs">
    <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
      <span class="font-bold text-foreground text-base">৩. আনন্দদায়ক খামর</span>
      <span class="font-arabic text-accent font-bold text-lg" dir="rtl">خَمْرٍ لَذَّةٍ لِلشَّارِبِينَ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <strong>প্রতীকী অর্থ:</strong> অনাবিল আনন্দ, পরমানন্দ ও গভীর তৃপ্তির প্রতীক। এটি বুদ্ধি হরণকারী পার্থিব নেশা নয়, বরং পবিত্র আত্মার নির্মল প্রফুল্লতা।
    </p>
  </div>

  <!-- River 4 -->
  <div class="p-5 rounded-2xl border border-accent/40 bg-card shadow-xs">
    <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
      <span class="font-bold text-foreground text-base">৪. পরিশোধিত মধু</span>
      <span class="font-arabic text-accent font-bold text-lg" dir="rtl">عَسَلٍ مُصَفًّى</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <strong>প্রতীকী অর্থ:</strong> নিরাময়, মিষ্টতা ও সার্বিক কল্যাণের প্রতীক। পার্থিব মধুতে মোম ও আবর্জনা মেশানো থাকে, কিন্তু জান্নাতের মধু সম্পূর্ণ পরিশোধিত ও নিখাদ।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  পার্থিব জীবনে এই চারটি উপাদানই মানুষের তৃপ্তি ও পুষ্টির প্রধান মাধ্যম। কিন্তু পার্থিব জগতে পানি দূষিত হয়, দুধ নষ্ট হয়, মদ বুদ্ধি নষ্ট করে এবং মধুতে ভেজাল থাকে। কুরআনে জান্নাতের রূপকে প্রতিটি উপাদানের সাথে এমন বিশেষণ যোগ করা হয়েছে যা তার <strong>পার্থিব ত্রুটিকে সম্পূর্ণ বাতিল</strong> করে দেয়।
</p>

<!-- Section 4 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৪.</span> খামর (خَمْر): কুরআনে এর মূলধাতু ও ব্যবহার
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  খামর শব্দটি এসেছে <span class="font-arabic font-bold text-primary">خ-م-র</span> (খ-ম-র) মূলধাতু থেকে। এই মূলধাতুর প্রাথমিক অর্থ হলো: <strong>ঢেকে ফেলা, আচ্ছন্ন করা, গোপন করা</strong>।
</p>

<!-- Khimar Box -->
<div class="my-6 p-5 rounded-2xl border border-border/80 bg-card shadow-xs space-y-3">
  <div class="flex items-center justify-between border-b border-border/60 pb-2">
    <h3 class="font-bold text-foreground text-base">ভাষাতাত্ত্বিক প্রমাণ: ‘খিমার’ (خِمَار)</h3>
    <span class="text-xs font-mono text-muted-foreground">সূরা আন-নূর ২৪:৩১</span>
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    আরবি ভাষায় নারীর ওড়না বা মাথার কাপড়কে বলা হয় <span class="font-arabic font-bold text-primary">خِمَار</span> (খিমার)। সূরা আন-নূর ২৪:৩১-এ এই শব্দটি এসেছে:
  </p>
  <p class="text-right font-arabic text-xl text-primary font-bold py-1" dir="rtl">
    وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ
  </p>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 font-medium">
    “তারা যেন তাদের ওড়না দিয়ে বক্ষদেশ ঢেকে রাখে।” কারণ তা মাথা ও রূপকে আবৃত করে ফেলে।
  </p>
  <div class="pt-2 border-t border-border/40 text-xs font-serif text-foreground/80">
    পার্থিব মদকে <strong>খামর</strong> বলা হয় এই কারণেই যে, তা মানুষের বিবেক বা বুদ্ধিকে ঢেকে ফেলে (<span class="font-arabic font-semibold">مَا خَامَرَ الْعَقْلَ</span>)।
  </div>
</div>

<h3 class="text-lg font-bold font-serif text-foreground mt-6 mb-3">পার্থিব খামর সম্পর্কে কুরআনের অবস্থান:</h3>

<!-- Verses on Worldly Khamr -->
<div class="space-y-4 my-4">
  <!-- 2:219 -->
  <div class="p-4 rounded-xl border border-destructive/20 bg-destructive/5 space-y-2">
    <div class="flex items-center justify-between text-xs font-semibold text-destructive">
      <span>📖 সূরা আল-বাকারাহ (২:২১৯)</span>
      <span class="font-mono">পাপ ও ক্ষতি উপকারের চেয়ে বড়</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
      “তারা তোমাকে খামর ও জুয়া সম্পর্কে জিজ্ঞেস করে। বল, এ দুটোর মধ্যে বড় পাপ রয়েছে এবং মানুষের জন্য কিছু উপকারও রয়েছে, কিন্তু এগুলোর পাপ উপকারের চেয়ে অনেক বড়।”
    </p>
  </div>

  <!-- 5:90 -->
  <div class="p-4 rounded-xl border border-destructive/30 bg-destructive/10 space-y-2">
    <div class="flex items-center justify-between text-xs font-semibold text-destructive">
      <span>📖 সূরা আল-মায়িদাহ (৫:৯০)</span>
      <span class="font-mono">শয়তানের অপবিত্র কাজ</span>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed font-medium">
      “নিশ্চয়ই খামর, জুয়া, প্রতিমা এবং ভাগ্যনির্ধারক তীর—এসবই ঘৃণ্য বস্তু, শয়তানের কাজ; সুতরাং তোমরা এগুলো বর্জন কর।”
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  এখানে স্পষ্ট যে, পার্থিব খামর বর্জনীয় কারণ তা মানুষের চেতনা ও বিবেককে আচ্ছন্ন করে শয়তানের পথ সুগম করে।
</p>

<!-- Section 5 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৫.</span> জান্নাতের খামর কি পার্থিব মদ?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  জান্নাতের খামর সম্পর্কে কুরআন নিজেই অন্য আয়াতে সুস্পষ্ট ব্যাখ্যা দিয়েছে। সূরা আস-সাফফাত ৩৭:৪৫-৪৭-এ বলা হয়েছে:
</p>

<!-- Ayah 37:45-47 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আস-সাফফাত (৩৭:৪৫–৪৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নেশামুক্ত জান্নাতী পানপাত্র</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يُطَافُ عَلَيْهِم بِكَأْسٍ مِّن مَّعِينٍۭ * بَيْضَآءَ لَذَّةٍ لِّلشَّٰرِبِينَ * لَا فِيهَا غَوْلٌ وَلَا هُمْ عَنْهَا يُنزَفُونَ
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “তাদের চারদিকে ঘুরিয়ে দেওয়া হবে প্রবহমান ঝর্ণার পানপাত্র—শুভ্র, পানকারীদের জন্য সুস্বাদু। তাতে থাকবে না কোনো ক্ষতিকর প্রভাব (<span class="font-arabic font-bold text-destructive">غَوْل</span>) এবং তারা তাতে মাতালও হবে না (<span class="font-arabic font-bold text-destructive">يُنْزَفُونَ</span>)।”
  </div>
</div>

<!-- 2 Key Words Explained -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <span class="font-arabic text-xl text-primary font-bold block" dir="rtl">غَوْل (গাওল)</span>
    <h4 class="font-bold text-foreground text-sm">শারীরিক বা মানসিক বিষক্রিয়া নেই</h4>
    <p class="text-xs font-serif text-muted-foreground leading-relaxed">
      মাথা ধরা, পেটে অস্বস্তি, বুক জ্বালাপোড়া, চেতনা লোপ বা কোনো ধরনের শারীরিক-মানসিক ক্ষতি।
    </p>
  </div>
  <div class="p-4 rounded-xl bg-card border border-border space-y-1">
    <span class="font-arabic text-xl text-primary font-bold block" dir="rtl">يُنْزَفُونَ (ইউনযাফূন)</span>
    <h4 class="font-bold text-foreground text-sm">নেশাগ্রস্ত বা বুদ্ধিভ্রষ্ট হওয়া নেই</h4>
    <p class="text-xs font-serif text-muted-foreground leading-relaxed">
      মাতাল হওয়া, প্রলাপ বকা, বুদ্ধিভ্রষ্ট হওয়া বা আত্মনিয়ন্ত্রণ ও আত্মমর্যাদা হারানো।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  একইভাবে সূরা আল-ওয়াকি‘আহ ৫৬:১৯-এ দ্ব্যর্থহীন ভাষায় ঘোষণা করা হয়েছে:
</p>

<!-- Ayah 56:19 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary text-foreground">
      📖 সূরা আল-ওয়াকি‘আহ (৫৬:১৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মাথাব্যথা ও নেশার পূর্ণ অস্বীকৃতি</span>
  </div>
  <p class="text-right font-arabic text-xl leading-loose text-foreground py-1" dir="rtl">
    لَّا يُصَدَّعُونَ عَنْهَا وَلَا يُنزِفُونَ
  </p>
  <div class="mt-2 text-sm font-serif text-foreground/90 font-medium">
    “তা পান করে তাদের মাথা ব্যথা করবে না এবং তারা জ্ঞানও হারাবে না।”
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  তাহলে দেখা যাচ্ছে, জান্নাতের খামর থেকে মদের প্রধান দুটি বৈশিষ্ট্যই কুরআন সরাসরি নাকচ করে দিয়েছে: <strong>নেশা এবং ক্ষতিকর প্রভাব</strong>। পার্থিব যে কারণে মদ নিষিদ্ধ—বুদ্ধি লোপ পাওয়া এবং ক্ষতি হওয়া—জান্নাতের খামরে তার কোনোটিই নেই। তাহলে এটি কেমন খামর? এটি এমন এক পবিত্র ও নির্মল আত্মিক আনন্দ যা পার্থিব কলুষমুক্ত।
</p>

<!-- Section 6 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৬.</span> শরাব (شَرَاب) শব্দের মূলধাতু ও কুরআনিক অর্থ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  অনেকে মনে করেন ‘শরাব’ মানেই বুঝি মদ। কিন্তু আরবি ভাষায় শরাব শব্দের অর্থ অত্যন্ত ব্যাপক। শরাব এসেছে <span class="font-arabic font-bold text-primary">ش-ر-ب</span> (শীন-রা-বা) মূলধাতু থেকে। এর সাধারণ অর্থ: <strong>পান করা, তরল পদার্থ গ্রহণ করা</strong>।
</p>

<h3 class="text-lg font-bold font-serif text-foreground mt-4 mb-3">কুরআনে এই মূলধাতুর বিভিন্ন ব্যবহার:</h3>

<div class="space-y-3 my-4">
  <div class="p-4 rounded-xl bg-card border border-border flex items-start gap-3">
    <span class="font-bold text-primary text-base shrink-0">•</span>
    <div class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
      <strong>সূরা আন-নাহল ১৬:১০:</strong> “তিনিই আকাশ থেকে পানি বর্ষণ করেন, যার মধ্যে তোমাদের জন্য রয়েছে শরাব (পানীয়)...” — এখানে সাধারণ <em>মিষ্টি পানিকে</em> <span class="font-arabic font-bold text-primary">شَرَاب</span> বলা হয়েছে।
    </div>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border flex items-start gap-3">
    <span class="font-bold text-primary text-base shrink-0">•</span>
    <div class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
      <strong>সূরা আন-নাহল ১৬:৬৯:</strong> মৌমাছির পেট থেকে মধু বের হওয়া সম্পর্কে বলা হয়েছে: “তার পেট থেকে নির্গত হয় বিভিন্ন রঙের শরাব (পানীয়), যাতে মানুষের জন্য রয়েছে নিরাময়।” — এখানে <em>মধুকে</em> <span class="font-arabic font-bold text-primary">شَرَاب</span> বলা হয়েছে।
    </div>
  </div>

  <div class="p-4 rounded-xl bg-card border border-border flex items-start gap-3">
    <span class="font-bold text-primary text-base shrink-0">•</span>
    <div class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
      <strong>সূরা ফাতির ৩৫:১২:</strong> সুপেয় মিঠা পানি সম্পর্কে বলা হয়েছে: “এটি সুমিষ্ট, তৃষ্ণা নিবারক, এর শরাব (পান) সহজসাধ্য...”
    </div>
  </div>

  <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-3">
    <span class="font-bold text-primary text-base shrink-0">•</span>
    <div class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
      <strong>সূরা আল-ইনসান ৭৬:২১:</strong> “এবং তাদের প্রতিপালক তাদের পান করাবেন পরম পবিত্র পানীয় (<span class="font-arabic font-bold text-primary">شَرَابًا طَهُورًا</span> - শারাবান ত্বহূরা)।”
    </div>
  </div>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  সুতরাং কুরআনের পরিভাষায় <span class="font-arabic font-bold text-primary">شَرَاب</span> (শারাব) মানে মদ নয়; শারাব মানে <strong>যেকোনো পানীয়</strong>। আর জান্নাতের শারাব হলো ‘ত্বহূর’ (পরম পবিত্র ও পরিশুদ্ধ পানীয়)।
</p>

<!-- Section 7 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৭.</span> শব্দ দুটির মধ্যে তুলনামূলক পর্যালোচনা
</h2>

<!-- Responsive Comparison Table -->
<div class="my-6 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs">
  <div class="bg-secondary/50 px-5 py-3 border-b border-border/70 flex items-center justify-between">
    <h3 class="text-xs sm:text-sm font-bold text-foreground">খামর ও শারাব: শব্দার্থ ও কুরআনিক প্রয়োগ</h3>
    <span class="text-[11px] font-mono text-muted-foreground">Semantic Comparison</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-serif">
      <thead>
        <tr class="border-b border-border/60 bg-muted/40 text-muted-foreground">
          <th class="py-3 px-4 font-semibold">শব্দ (Arabic)</th>
          <th class="py-3 px-4 font-semibold">মূলধাতু</th>
          <th class="py-3 px-4 font-semibold">মৌলিক ভাষাতাত্ত্বিক অর্থ</th>
          <th class="py-3 px-4 font-semibold">কুরআনে জান্নাতের ক্ষেত্রে অর্থ</th>
          <th class="py-3 px-4 font-semibold">কুরআনে পার্থিব ক্ষেত্রে অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/50">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3.5 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">خَمْر (খামর)</td>
          <td class="py-3.5 px-4 font-mono">
            <span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">خ م ر</span>
          </td>
          <td class="py-3.5 px-4 text-foreground/90">ঢেকে ফেলা, আচ্ছন্ন করা</td>
          <td class="py-3.5 px-4 text-primary font-medium">অনাবিল আনন্দ ও তৃপ্তিময় রূপক পানীয় (নেশা ও ক্ষতিমুক্ত)</td>
          <td class="py-3.5 px-4 text-destructive font-medium">বুদ্ধি আচ্ছন্নকারী নিষিদ্ধ মদ (সূরা ২:২১৯, ৫:৯০)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="py-3.5 px-4 font-arabic text-lg text-primary font-bold" dir="rtl">شَرَاب (শারাব)</td>
          <td class="py-3.5 px-4 font-mono">
            <span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-xs">ش ر ب</span>
          </td>
          <td class="py-3.5 px-4 text-foreground/90">পান করা, সাধারণ তরল পানীয়</td>
          <td class="py-3.5 px-4 text-primary font-medium">পরম পবিত্র পানীয় (<span class="font-arabic">شَرَابًا طَهُورًا</span>)</td>
          <td class="py-3.5 px-4 text-foreground/90">বৃষ্টির সুপেয় পানি (১৬:১০), প্রাকৃতিক মধু (১৬:৬৯), সাধারণ তরল</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 8 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৮.</span> নহরের বিপরীত চিত্র: জাহান্নামের পানীয়
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  সূরা মুহাম্মাদ ৪৭:১৫-এর গঠন গভীরভাবে লক্ষ্য করলে দেখা যায়, সেখানে জান্নাতের চার নহরের বিপরীতে জাহান্নামীদের জন্য একটি পানীয়ের উল্লেখ রয়েছে:
</p>

<!-- Contrast Ayah Card -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-destructive/20 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/10 text-destructive border border-destructive/20">
      🔥 সূরা মুহাম্মাদ (৪৭:১৫) — শেষাংশ
    </span>
    <span class="text-xs text-destructive/80 font-mono">জাহান্নামের বিপরীত বাস্তবতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَسُقُوا۟ مَآءً حَمِيمًا فَقَطَّعَ أَمْعَآءَهُمْ
  </p>
  <div class="mt-3 pt-3 border-t border-destructive/20 text-sm sm:text-base font-serif text-destructive font-semibold leading-relaxed">
    “...এবং যাদের ফুটন্ত পানি পান করানো হবে, যা তাদের নাড়িভুঁড়ি ছিন্নভিন্ন করে দেবে।”
  </div>
</div>

<!-- 2-Column Paradise vs Hell Contrast -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-2">
    <h3 class="font-bold text-primary text-base flex items-center gap-2">
      <span>🌿</span> জান্নাতের চার নহর (পরম শান্তি)
    </h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      অবিকৃত পানি, অক্ষুণ্ণ দুধ, আনন্দদায়ক খামর ও পরিশোধিত মধু — যা অনন্ত তৃপ্তি, সুস্বাস্থ্য, সজীবতা ও পরম আত্মিক শান্তির প্রতীক।
    </p>
  </div>
  <div class="p-5 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-2">
    <h3 class="font-bold text-destructive text-base flex items-center gap-2">
      <span>🔥</span> জাহান্নামের তরল (চরম শাস্তি)
    </h3>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      ফুটন্ত বিষাক্ত পানি (<span class="font-arabic font-bold">مَاءً حَمِيمًا</span>) — যা অন্তরের অবর্ণনীয় দহন ও নাড়িভুঁড়ি ছিন্নকারী সর্বগ্রাসী যন্ত্রণার প্রতীক।
    </p>
  </div>
</div>

<!-- Section 9: Grand Conclusion -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">৯.</span> উপসংহার: জান্নাতের শারাব পার্থিব মদের লাইসেন্স নয়
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  কুরআনের পাঠ থেকে এটি সম্পূর্ণ পরিষ্কার ও সংশয়াতীত:
</p>

<!-- 4 Key Conclusions -->
<div class="space-y-4 my-6">
  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-4">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
      ১
    </div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm sm:text-base">উপমার অলংকারিক কাঠামো:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        সূরা মুহাম্মাদ ৪৭:১৫-এর বর্ণনাটি শুরু হয়েছে <span class="font-arabic font-bold text-primary">مَثَل</span> (দৃষ্টান্ত/উপমা) শব্দ দিয়ে। এটি মানুষের উপলব্ধিযোগ্য পার্থিব রূপকের মাধ্যমে পরকালীন চূড়ান্ত কল্যাণকে তুলে ধরার একটি অনন্য ঐশী ভাষা।
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-4">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
      ২
    </div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm sm:text-base">ক্ষতি ও নেশার প্রত্যক্ষ অস্বীকৃতি:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        কুরআনে ‘খামর’ শব্দটি পার্থিব ক্ষেত্রে বুদ্ধি আচ্ছন্নকারী মদের জন্য ব্যবহৃত হলেও জান্নাতের ক্ষেত্রে তার সমস্ত ক্ষতিকর উপাদান ও নেশা সরাসরি নাকচ করা হয়েছে (সূরা আস-সাফফাত ৩৭:৪৭, সূরা আল-ওয়াকি‘আহ ৫৬:১৯)।
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-4">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
      ৩
    </div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm sm:text-base">শারাব মদের সমার্থক নয়:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        ‘শারাব’ শব্দটি কোনোভাবেই মদের সমার্থক নয়। কুরআনে পানি এবং মধুকেও ‘শারাব’ বলা হয়েছে। জান্নাতের শারাব হলো পরম পবিত্র পানীয় (<span class="font-arabic font-bold text-primary">شَرَابًا طَهُورًا</span>)।
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-4">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
      ৪
    </div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm sm:text-base">পার্থিব নিষিদ্ধ বস্তুর ন্যায্যতা নয়:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        জান্নাতের এই আত্মিক ও পরম পবিত্র আনন্দের রূপককে পার্থিব জীবনের নিষিদ্ধ মাদক বা মদের সাথে গুলিয়ে ফেলা কুরআনের ভাষার সাথে চরম অবিচার।
      </p>
    </div>
  </div>
</div>

<!-- Author Summary Footer -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm">
  <p class="text-base sm:text-lg font-serif text-foreground font-semibold leading-relaxed mb-4">
    “কুরআনকে তার নিজস্ব মূলধাতু, ব্যাকরণ ও তুলনামূলক আয়াতের আলোকেই পড়তে হবে। তখনই তার শব্দের আসল গভীরতা ও সৌন্দর্য উদ্ভাসিত হয়।”
  </p>
  <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-muted-foreground">
    <span>✍️ লেখক:</span>
    <strong class="text-foreground">আলম এম.</strong>
  </div>
</div>
$$,
  NULL,
  NULL,
  true,
  '2026-09-30T13:30:00.000Z',
  '2026-09-30T13:30:00.000Z',
  '2026-09-30T13:30:00.000Z',
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1',
  '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  ARRAY['9397b0e6-f196-47a1-80bd-fdfc98f82015', 'e5a19d08-41fb-489d-905e-88c9f52a71b2']::uuid[],
  ARRAY['কুরআনিক', 'গবেষণা', 'জান্নাত', 'শারাব', 'খামর', 'শব্দার্থ', 'আলম এম.']
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  category_id = EXCLUDED.category_id,
  category_ids = EXCLUDED.category_ids,
  tags = EXCLUDED.tags,
  author_id = EXCLUDED.author_id,
  published = EXCLUDED.published,
  updated_at = NOW();

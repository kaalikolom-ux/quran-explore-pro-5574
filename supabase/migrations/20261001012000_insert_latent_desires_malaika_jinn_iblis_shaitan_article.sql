-- Migration: Insert Research Article "অন্তরালবর্তী প্রবৃত্তি ও নেতিবাচকতার রূপক: ৪:৮২ আয়াতের কষ্টিপাথরে 'মালাইকা', 'জ্বিন', 'ইবলিস' ও 'শয়তান'-এর পুনর্মূল্যায়ন" by Alam M
-- Categories: 'কুরআনিক' (9397b0e6-f196-47a1-80bd-fdfc98f82015) and 'গবেষণা' (e5a19d08-41fb-489d-905e-88c9f52a71b2)
-- Author: 'আলম এম.' (38aa28c8-3535-4a1b-ba06-3d1e2792a9c1)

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
)
VALUES (
  'a1b2c3d4-e5f6-4789-8012-3456789abcde'::uuid,
  'latent-desires-negativity-4-82-malaika-jinn-iblis-shaitan',
  "অন্তরালবর্তী প্রবৃত্তি ও নেতিবাচকতার রূপক: ৪:৮২ আয়াতের কষ্টিপাথরে 'মালাইকা', 'জ্বিন', 'ইবলিস' ও 'শয়তান'-এর পুনর্মূল্যায়ন",
  "Latent Desires & Metaphors of Negativity: Re-evaluating 'Malaika', 'Jinn', 'Iblis', and 'Shaitan' Through the Prism of Verse 4:82",
  "সূরা আন-নিসা ৪:৮২-এর অভ্যন্তরীণ অখণ্ডতার কষ্টিপাথরে 'মালাইকা', 'জ্বিন', 'ইবলিস' ও 'শয়তান'-এর গভীর ভাষাতাত্ত্বিক ও মনস্তাত্ত্বিক পুনর্মূল্যায়ন। 'মিন নার' (অস্থির আগুন) বনাম 'মিন ত্বীন' (স্থির মাটি) এবং সূরা আল-বাকারা ২:৩৪-এর নিখুঁত সমন্বিত ব্যাখ্যা। আলম এম.-এর বিশেষ গবেষণামূলক নিবন্ধ।",
  "A profound linguistic and psychological re-evaluation of 'Malaika', 'Jinn', 'Iblis', and 'Shaitan' under the consistency benchmark of Surah An-Nisa 4:82. Deconstructing 'Min Nar' (restless fire) vs 'Min Teen' (stable clay) and synthesizing Al-Baqarah 2:34 by Alam M.",
  $$<div class="space-y-6 text-foreground font-serif leading-relaxed">

<!-- Central Benchmark Callout Card: Surah An-Nisa 4:82 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ কেন্দ্রীয় কষ্টিপাথর: সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অভ্যন্তরীণ স্ব-সমন্বয় ও অখণ্ডতা</span>
  </div>

  <div>
    <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
    </p>
  </div>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> আফালা ইয়াতাদাব্বারূনাল কুরআনা ওয়ালাও কানা মিন ‘ইনদি গাইরিল্লাহি লাওয়াজাদু ফীহি ইখতিলাফান কাছীরা।
  </div>

  <blockquote class="p-4 sm:p-5 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed">
    “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তাভাবনা করে না? এটা যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে এতে তারা অবশ্যই অনেক বৈপরীত্য (অসংগতি) পেত।” [৪:৮২]
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের একটি মৌলিক ও চিরন্তন মূলনীতি হলো স্ব-সমন্বয় ও অভ্যন্তরীণ অখণ্ডতা। এই মহাজাগতিক কষ্টিপাথরের ওপর ভিত্তি করে যখন আমরা প্রচলিত অনুবাদ ও রূপকথার চশমা খুলে আরবী শব্দমূল (Root Words) এবং ব্যাকরণের আলোয় কুরআনের মূল পরিভাষাগুলো বিশ্লেষণ করি, তখন সমস্ত বৈপরীত্য দূর হয়ে এক পরম মনস্তাত্ত্বিক ও সৃষ্টিতাত্ত্বিক সত্য উন্মোচিত হয়।
</p>

<!-- Section 1: Root Word Etymology -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">১</span>
  শব্দমূলের আলোয় প্রকৃত ভাষাতাত্ত্বিক অর্থ
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  প্রচলিত ধারণায় এদেরকে ডানাওয়ালা বা শিংওয়ালা কোনো ভৌতিক অবয়বে কল্পনা করা হলেও, আরবী অভিধান ও ভাষার মূল উৎস এদের সম্পূর্ণ ভিন্ন ও বিজ্ঞানসম্মত অর্থ প্রকাশ করে:
</p>

<!-- Root Entities Cards -->
<div class="space-y-4 my-6">
  <!-- Malaika Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center gap-2.5">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">
        •
      </div>
      <h3 class="text-base sm:text-lg font-bold text-foreground">
        ‘মালাইকা’ (<span class="font-arabic text-primary">مَلَائِكَة</span>) — ঐশ্বরিক নির্বাহী শক্তি
      </h3>
    </div>
    <ul class="space-y-1.5 text-xs sm:text-sm font-serif pl-9">
      <li>
        <strong class="text-foreground">শব্দমূল (Root Word):</strong> আলিফ-লাম-কাফ (<span class="font-arabic font-bold">أ - ل - ك</span>), মূল ভাবার্থ ‘আল-আলুকা’ অর্থাৎ বার্তা বা দায়িত্বপূর্ণ বার্তা বহন করা।
      </li>
      <li>
        <strong class="text-foreground">কুরআনিক ও প্রায়োগিক অর্থ:</strong> যিনি মহাবিশ্বের ‘মালিক’ (অধিপতি), তাঁর ‘মুলক’ (রাজত্ব ও পরিচালন ব্যবস্থা) সুশৃঙ্খলভাবে পরিচালনা করার জন্য যে সকল ‘বার্তাবাহক’ বা ‘নির্বাহী চালিকাশক্তি’ নিয়োজিত রয়েছে, তারাই হলো ‘মালাইকা’।
      </li>
    </ul>
  </div>

  <!-- Jinn Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center gap-2.5">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">
        •
      </div>
      <h3 class="text-base sm:text-lg font-bold text-foreground">
        ‘জ্বিন’ (<span class="font-arabic text-primary">جِنّ</span>) — যা কিছু দৃষ্টির আড়ালে বা সুপ্ত
      </h3>
    </div>
    <ul class="space-y-1.5 text-xs sm:text-sm font-serif pl-9">
      <li>
        <strong class="text-foreground">শব্দমূল (Root Word):</strong> জিম-নুন-নুন (<span class="font-arabic font-bold">ج - ن - ن</span>)।
      </li>
      <li>
        <strong class="text-foreground">মূল ধাতব অর্থ:</strong> কোনো কিছু লুকানো, আবৃত থাকা, ছদ্মবেশ ধারণ করা বা সাধারণ মানুষের দৃষ্টির আড়ালে থাকা।
      </li>
      <li>
        <strong class="text-foreground">কুরআনিক ও প্রায়োগিক অর্থ:</strong> এটি কোনো নির্দিষ্ট ভৌতিক বা দানবীয় প্রজাতি নয়। কুরআনের প্রেক্ষাপটে ‘জ্বিন’ হলো মানুষের মনস্তত্ত্বের গভীরে লুকিয়ে থাকা অবদমিত অদৃশ্য প্রবৃত্তি, কিংবা প্রকৃতির এমন কিছু অদৃশ্য অণু-পরমাণু বা শক্তি যা খালি চোখে দেখা যায় না।
      </li>
    </ul>
  </div>

  <!-- Iblis Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
    <div class="flex items-center gap-2.5">
      <div class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">
        •
      </div>
      <h3 class="text-base sm:text-lg font-bold text-foreground">
        ‘ইবলিস’ (<span class="font-arabic text-primary">إِبْلِيس</span>) — চরম হতাশা ও নেতিবাচকতার শক্তি
      </h3>
    </div>
    <ul class="space-y-1.5 text-xs sm:text-sm font-serif pl-9">
      <li>
        <strong class="text-foreground">শব্দমূল (Root Word):</strong> বা-লাম-সিন (<span class="font-arabic font-bold">ب - ل - س</span>)।
      </li>
      <li>
        <strong class="text-foreground">মূল ধাতব অর্থ:</strong> চরম হতাশ হওয়া, জেদ ও অহংকারের কারণে স্থবির হয়ে পড়া, কিংবা ঐশ্বরিক কল্যাণ থেকে বঞ্চিত হওয়া।
      </li>
      <li>
        <strong class="text-foreground">কুরআনিক ও প্রায়োগিক অর্থ:</strong> ইবলিস কোনো ব্যক্তির নাম নয়, বরং এটি একটি মানসিক অবস্থা ও নেতিবাচক শক্তির রূপক। মহাবিশ্বের বা মানবচেতনার ভেতরের যে অহংকার, স্থবিরতা ও চরম নেতিবাচক শক্তি কল্যাণের পথ থেকে নিজেকে গুটিয়ে নেয় এবং আশাহত হয়, তা-ই হলো ‘ইবলিস’।
      </li>
    </ul>
  </div>
</div>

<!-- Section 2: Min Nar vs Min Teen -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">২</span>
  ‘মিন নার’ (আগুনের তৈরি) বনাম ‘মিন ত্বীন’ (মাটির তৈরি): শক্তির গাঠনিক রূপক
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-6">
  কুরআনে ইবলিস বা জ্বিনকে ‘মিন নার’ (<span class="font-arabic font-bold">مِنْ نَارٍ</span> — আগুনের/উত্তাপের তৈরি) এবং মানুষকে ‘মিন ত্বীন’ (<span class="font-arabic font-bold">مِنْ طِينٍ</span> — মাটির/কাদার তৈরি) বলা হয়েছে। এর ভাষাতাত্ত্বিক ও বৈজ্ঞানিক তাৎপর্য ৪:৮২ আয়াতের সাথে সম্পূর্ণ সঙ্গতিপূর্ণ:
</p>

<!-- 2-Column Comparison: Teen vs Nar -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <!-- Teen Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-primary/20 space-y-3 shadow-xs">
    <div class="flex items-center gap-2 text-primary font-bold text-base">
      <span>🌱</span>
      <h4>মিন ত্বীন (<span class="font-arabic">مِنْ طِينٍ</span> — মাটির স্বভাব)</h4>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      ‘ত্বীন’ বা মাটির বৈশিষ্ট্য হলো এটি স্থির, শান্ত, ধারণক্ষমতাসম্পন্ন, উর্বর এবং এর মধ্যে বিনয় ও নম্রতা রয়েছে। মাটি থেকে যেমন নতুন প্রাণের জন্ম হয়, তেমনি মানুষের মূল চেতনা বা আদিম স্বভাব হলো গঠনমূলক, সহনশীল এবং ধারণক্ষমতাসম্পন্ন।
    </p>
    <div class="pt-2 text-xs font-semibold text-primary">
      বৈশিষ্ট্য: স্থিরতা • সহনশীলতা • উর্বরতা • গঠনমূলক চেতনা
    </div>
  </div>

  <!-- Nar Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-destructive/20 space-y-3 shadow-xs">
    <div class="flex items-center gap-2 text-destructive font-bold text-base">
      <span>🔥</span>
      <h4>মিন নার (<span class="font-arabic">مِنْ نَارٍ</span> — আগুনের স্বভাব)</h4>
    </div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      ‘নার’ শব্দের মূল ধাতব অর্থ কেবল দৃশ্যমান আগুন নয়, বরং এর অর্থ উত্তাপ, তীব্র শক্তি, অস্থিরতা, লোহা বা খনিজকে গলিয়ে ফেলার মতো প্রচণ্ড তেজ এবং ধোঁয়াহীন শিখা (শক্তির বিশুদ্ধ রূপ)। আগুনের সহজাত বৈশিষ্ট্য হলো এটি সদা অস্থির, ঊর্ধ্বগামী (অহংকারের প্রতীক) এবং এটি কোনো কিছুকে ধারণ করে না, বরং পুড়িয়ে ছারখার করে দেয়।
    </p>
    <div class="pt-2 text-xs font-semibold text-destructive">
      বৈশিষ্ট্য: অস্থিরতা • ঊর্ধ্বগামিতা (অহংকার) • তীব্র তেজ • ধ্বংসাত্মক রূপ
    </div>
  </div>
</div>

<!-- Harmonization Box -->
<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-card to-card border border-primary/20 shadow-xs space-y-2">
  <h4 class="font-bold text-primary text-base flex items-center gap-2">
    <span>⚖️</span> মনস্তাত্ত্বিক সমন্বয়: চিরন্তন অভ্যন্তরীণ দ্বন্দ্ব
  </h4>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    মানুষের ভেতরের যে অংশটি স্থির, গঠনমূলক ও কল্যাণকামী—তা হলো তার <strong>‘ত্বীন’ বা মাটির স্বভাব</strong>। আর মানুষের মনস্তত্ত্বে লুকিয়ে থাকা (জ্বিন) যে প্রবৃত্তিটি অস্থির, ধ্বংসাত্মক, নিজেকে সবার ওপরে তোলার অহংকারে মত্ত (ইবলিস)—তা হলো তার <strong>‘নার’ বা আগুনের স্বভাব</strong>। এটি কোনো দৈহিক উপাদানের সংঘাত নয়, বরং মানুষের ভেতরের দুটি বিপরীতমুখী প্রবৃত্তির চিরন্তন মনস্তাত্ত্বিক দ্বন্দ্ব।
  </p>
</div>

<!-- Section 3: Shaitan Definition -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৩</span>
  ‘শয়তান’ (<span class="font-arabic">شَيْطَان</span>): বিচ্যুত ও ক্ষয়প্রাপ্ত মানসিকতার চূড়ান্ত সংজ্ঞা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনে ‘ইবলিস’ ও ‘শয়তান’ শব্দ দুটিকে অনেক সময় সমার্থক মনে করা হলেও, ভাষাতাত্ত্বিক দিক থেকে ‘শয়তান’ শব্দটি মানুষের বিচ্যুত, অবাঞ্ছিত এবং ভারসাম্যহীন মানসিকতাকে আরও সুনির্দিষ্ট ও গভীরভাবে সংজ্ঞায়িত করে।
</p>

<!-- Shaitan Root Details Card -->
<div class="p-5 sm:p-6 rounded-2xl bg-card border border-border space-y-4 my-6 shadow-xs">
  <div class="space-y-1">
    <h4 class="font-bold text-foreground text-sm sm:text-base">
      শব্দমূল (Root Word): শীন-তয়া-নুন (<span class="font-arabic font-bold text-primary">ش - ط - ن</span>)
    </h4>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      <strong>মূল ধাতব অর্থ:</strong> সত্য, উৎস বা কেন্দ্র থেকে দূরবর্তী হওয়া (To be distant/remote), বিপথগামী হওয়া, অথবা কোনো কিছু ক্রমাগত ক্ষয়ে যাওয়া বা ধ্বংসের দিকে যাওয়া। আরবী ভাষার নিয়ম অনুযায়ী, ‘শাত্বানা’ (<span class="font-arabic font-bold">شَطَنَ</span>) মানে হলো সোজা পথ থেকে ছিটকে দূরে সরে যাওয়া।
    </p>
  </div>

  <div class="border-t border-border/70 pt-3 space-y-2.5">
    <h5 class="text-xs font-bold uppercase tracking-wider text-primary">কুরআনিক ও প্রায়োগিক অর্থ:</h5>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      ইবলিস যখন তার ভেতরের অহংকার ও জেদের কারণে (নার বা আগুনের স্বভাব) প্রগতির স্বাভাবিক ও ভারসাম্যপূর্ণ পথ থেকে বিচ্যুত হয়ে পড়ে, তখন তার সেই ক্রিয়াশীল ও ক্ষতিকারক রূপটিই হলো <strong>‘শয়তান’</strong>।
    </p>
    <ul class="space-y-2 text-xs sm:text-sm font-serif">
      <li class="flex items-start gap-2">
        <span class="text-primary font-bold">•</span>
        <div>
          কুরআনে শয়তানকে কোনো সুনির্দিষ্ট একক জীব হিসেবে সীমাবদ্ধ করা হয়নি, বরং মানুষের ভেতরের কুপ্রবৃত্তি এবং কুপ্ররোচনামূলক শক্তিকেই ‘শয়তান’ বলা হয়েছে।
        </div>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-primary font-bold">•</span>
        <div>
          এমনকি কুরআন স্পষ্ট করে দিয়েছে যে, শয়তান মানুষের মাঝ থেকেও হতে পারে, আবার অদৃশ্য সুপ্ত প্রবৃত্তির (জ্বিন) মাঝ থেকেও হতে পারে—<span class="font-arabic font-bold text-primary">مِنَ الْجِنَّةِ وَالنَّاسِ</span> <em>“মিনাল জিন্নাতি ওয়ান নাস”</em> (সূরা আন-নাস: ৬)।
        </div>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-primary font-bold">•</span>
        <div>
          যখনই একজন মানুষ বা কোনো অদৃশ্য চালিকাশক্তি পরম সত্যের কেন্দ্র থেকে দূরবর্তী (শাত্বান) হয়ে পড়ে এবং নিজের ভেতরের ইতিবাচক চেতনাকে ক্ষয় করে ফেলে, তখনই সে ‘শয়তান’-এর ভূমিকায় অবতীর্ণ হয়।
        </div>
      </li>
    </ul>
  </div>
</div>

<!-- Section 4: Surah Al-Baqarah 2:34 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৪</span>
  সূরা আল-বাকারা ২:৩৪ আয়াতের বিস্তারিত ও সমন্বিত ব্যাখ্যা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  প্রচলিত অনুবাদে এই আয়াতটি নিয়ে একটি বড় বৈপরীত্য (ইখতিলাফ) তৈরি হয়। বলা হয়—আদেশ করা হয়েছিল ফেরেশতাদের, কিন্তু অবাধ্য হলো অন্য প্রজাতির এক জ্বিন (ইবলিস)। ৪:৮২ আয়াতের আলোকে এই অসঙ্গতি দূর করতে শব্দমূল ভিত্তিক প্রকৃত অনুবাদটি লক্ষ্য করি:
</p>

<!-- Ayah 2:34 Card -->
<div class="my-8 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-sm space-y-5">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:৩৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আদেশ, সেজদা ও ইবলিসের বিচ্যুতি</span>
  </div>

  <div>
    <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
      وَإِذْ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ أَبَىٰ وَاسْتَكْبَرَ وَكَانَ مِنَ الْكَافِرِينَ ۝
    </p>
  </div>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> ওয়া ইজ কুলনা লিল-মালাইকাতিছ জুদূ লি-আদামা ফাসাজাদূ ইল্লা ইবলিছা আবা ওয়াছতাকবারা ওয়াকানা মিনাল কাফিরীন।
  </div>

  <!-- Translation Contrast 2-col -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
    <div class="p-4 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1.5">
      <div class="text-xs font-bold text-destructive flex items-center gap-1.5">
        <span>❌</span> প্রচলিত অনুবাদ
      </div>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 leading-relaxed">
        “আর যখন আমি ফেরেশতাদের বললাম, ‘তোমরা আদমকে সেজদা করো’, তখন ইবলিস ছাড়া তারা সবাই সেজদা করল। সে অমান্য করল ও অহংকার করল এবং সে কাফেরদের অন্তর্ভুক্ত হলো।”
      </p>
    </div>
    <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-1.5">
      <div class="text-xs font-bold text-primary flex items-center gap-1.5">
        <span>✅</span> প্রকৃত ভাষাতাত্ত্বিক অনুবাদ
      </div>
      <p class="text-xs sm:text-sm font-serif text-foreground/90 font-medium leading-relaxed">
        “আর যখন আমি মহাজাগতিক ও আধ্যাত্মিক নির্বাহী শক্তিসমূহকে (মালাইকা) নির্দেশ দিলাম, ‘তোমরা মানবসত্তার (আদম) প্রতি অনুকূল ও সমর্পিত হও (যাতে মানুষ তার মেধা দিয়ে এই শক্তিগুলোকে কাজে লাগাতে পারে)’, তখন চরম নেতিবাচকতা ও অহংকারের শক্তি (ইবলিস) ছাড়া বাকি সব চালিকাশক্তি অনুকূল হয়ে গেল। সে (এই প্রগতির ধারাকে) অস্বীকার করল ও অহংকার প্রদর্শন করল এবং সে সত্যকে আড়ালকারীদের অন্তর্ভুক্ত হলো।”
      </p>
    </div>
  </div>
</div>

<!-- 2:34 Internal Harmonization Points -->
<h3 class="text-lg sm:text-xl font-bold font-serif text-foreground tracking-tight mt-6 mb-3">
  ২:৩৪ আয়াতের অভ্যন্তরীণ সমন্বয় ও ৪:৮২ আয়াতের সত্যতা:
</h3>

<div class="space-y-4 my-6">
  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-4">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
      ১
    </div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm sm:text-base">আদেশ ও প্রাকৃতিক শক্তির সমর্পণ:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        আল্লাহ যখন মানুষের ভেতর জ্ঞান ও চেতনার (আদম) বিকাশ ঘটালেন, তখন মহাবিশ্বের সমস্ত ‘মালাইকা’ বা চালিকাশক্তিকে (আলো, বাতাস, মহাকর্ষ, ও প্রাকৃতিক নিয়মাবলী) মানুষের জন্য অনুগত বা অনুকূল (সুজুদ) করে দিলেন। প্রকৃতির এই সমস্ত স্থির ও সুশৃঙ্খল শক্তি মানুষের বুদ্ধিমত্তার কাছে সমর্পিত হলো (‘ফাসাজাদু’)।
      </p>
    </div>
  </div>

  <div class="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-start gap-4">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
      ২
    </div>
    <div class="space-y-1">
      <h4 class="font-bold text-foreground text-sm sm:text-base">ব্যতিক্রম ও বিচ্যুতির যৌক্তিকতা:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
        যেহেতু ইবলিস হলো জ্বিন বা দৃষ্টির অগোচরে থাকা সুপ্ত প্রবৃত্তি এবং তার উপাদান হলো ‘নার’ বা অস্থির অহংকারী আগুন, তাই সে মানুষের এই প্রগতির সামনে নত হতে অস্বীকার করল (‘আবা ওয়াছতাকবারা’)। স্থির ও শান্ত মাটির স্বভাবের (আদম) সামনে অস্থির ও ধ্বংসাত্মক আগুনের স্বভাব (ইবলিস) কখনোই স্বতঃস্ফূর্তভাবে অনুগত হতে পারে না। আর এই অবাধ্যতা ও অহংকারের মাধ্যমেই সে সত্য ও কল্যাণের কেন্দ্র থেকে সম্পূর্ণ বিচ্যুত বা দূরবর্তী (শয়তান) হয়ে পড়ল।
      </p>
    </div>
  </div>
</div>

<!-- Section 5: Scannable Overview Table -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">৫</span>
  একটি দৃষ্টিগ্রাহ্য সংক্ষিপ্ত রূপরেখা (Scannable Overview)
</h2>

<div class="my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
  <div class="bg-muted/60 px-5 py-3 border-b border-border">
    <h3 class="font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span>📊</span> ৪:৮২ আয়াতের কষ্টিপাথরে ৫টি প্রধান পরিভাষার তুলনামূলক ম্যাট্রিক্স
    </h3>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm border-collapse">
      <thead>
        <tr class="border-b border-border bg-muted/30">
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">পরিভাষা / শব্দ</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/4">শব্দমূল ও উপাদান</th>
          <th class="p-3 sm:p-4 font-bold text-foreground w-1/2">৪:৮২ আয়াতের আলোয় প্রকৃত অর্থ ও মনস্তাত্ত্বিক অবস্থান</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">
            মালাইকা (<span class="font-arabic">مَلَائِكَة</span>)
          </td>
          <td class="p-3 sm:p-4 text-foreground/85">
            <span class="font-arabic font-bold">أ - ل - ك</span> (নির্বাহী শক্তি)
          </td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">
            মহাবিশ্ব ও প্রকৃতির সমস্ত ইতিবাচক, সুশৃঙ্খল ও আজ্ঞাবহ চালিকাশক্তি।
          </td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">
            আদম (<span class="font-arabic">آدَم</span>)
          </td>
          <td class="p-3 sm:p-4 text-foreground/85">
            মিন ত্বীন (মাটির স্বভাব)
          </td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">
            মানুষের ভেতরের স্থির, ধারণক্ষমতাসম্পন্ন, বিনয়ী ও গঠনমূলক চেতনা।
          </td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">
            জ্বিন (<span class="font-arabic">جِنّ</span>)
          </td>
          <td class="p-3 sm:p-4 text-foreground/85">
            <span class="font-arabic font-bold">ج - ن - ن</span> (সুপ্ত/অদৃশ্য)
          </td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">
            মানুষের চেতনায় বা প্রকৃতিতে লুকিয়ে থাকা অদৃশ্য বা অন্তরালবর্তী প্রবৃত্তি/উপাদান।
          </td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">
            ইবলিস (<span class="font-arabic">إِبْلِيس</span>)
          </td>
          <td class="p-3 sm:p-4 text-foreground/85">
            মিন নার (আগুনের স্বভাব)
          </td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">
            মানুষের ভেতরের সুপ্ত অস্থির, ধ্বংসাত্মক, অহংকারী ও নেতিবাচক চালিকাশক্তি।
          </td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">
            শয়তান (<span class="font-arabic">شَيْطَان</span>)
          </td>
          <td class="p-3 sm:p-4 text-foreground/85">
            <span class="font-arabic font-bold">ش - ط - ن</span> (বিচ্যুত/ক্ষয়প্রাপ্ত)
          </td>
          <td class="p-3 sm:p-4 text-foreground/90 font-medium">
            সত্যের কেন্দ্র থেকে ছিটকে পড়া, বিপথগামী ও অবক্ষয়িত ক্ষতিকারক মানসিকতা।
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Conclusion Section -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4">
  <div class="text-2xl">💎</div>
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    উপসংহার: অখণ্ড সমন্বয়ে মুক্ত মনন
  </h3>
  <blockquote class="text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “যখন আমরা ৪:৮২ আয়াতের কষ্টিপাথরে কুরআনকে বিচার করি, তখন দেখতে পাই কুরআনে কোনো কাল্পনিক রূপকথা বা স্ববিরোধী তত্ত্ব নেই। আল্লাহ প্রকৃতির সমস্ত দৃশ্য ও অদৃশ্য শক্তিকে মানুষের অনুকূল হওয়ার আদেশ দিয়েছিলেন। কিন্তু মানুষের মনস্তত্ত্বের ভেতরে সুপ্ত থাকা (জ্বিন) এবং আগুনের মতো অস্থির ও অহংকারী নেতিবাচকতা (ইবলিস) প্রগতির শান্ত ও গঠনমূলক মাটির স্বভাবের (আদম) সামনে কখনো মাথা নোয়ায় না। আর এই নেতিবাচকতা যখন মানুষকে সত্যের মূল উৎস থেকে দূরে (শয়তান) সরিয়ে নিয়ে যায়, তখনই মানুষের মনস্তাত্ত্বিক বিপর্যয় ঘটে। এই বৈজ্ঞানিক ও মনস্তাত্ত্বিক ব্যাখ্যা গ্রহণ করলে কুরআনের সমস্ত আয়াত স্বয়ংক্রিয়ভাবে কোনো বৈপরীত্য ছাড়াই এক সুতোয় গেঁথে যায়।”
  </blockquote>
  <div class="pt-2">
    <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-muted-foreground">
      <span>✍️ লেখক ও গবেষক:</span>
      <strong class="text-foreground">আলম এম.</strong>
    </div>
  </div>
</div>

</div>$$,
  NULL,
  NULL,
  true,
  '2026-10-01T01:20:00.000Z',
  '2026-10-01T01:20:00.000Z',
  '2026-10-01T01:20:00.000Z',
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'::uuid,
  '9397b0e6-f196-47a1-80bd-fdfc98f82015'::uuid,
  ARRAY['9397b0e6-f196-47a1-80bd-fdfc98f82015', 'e5a19d08-41fb-489d-905e-88c9f52a71b2']::uuid[],
  ARRAY['কুরআনিক', 'গবেষণা', '৪:৮২ ফিল্টার', 'মালাইকা', 'জ্বিন', 'ইবলিস', 'শয়তান', 'ভাষাতত্ত্ব', 'মনস্তত্ত্ব', 'আলম এম.']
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

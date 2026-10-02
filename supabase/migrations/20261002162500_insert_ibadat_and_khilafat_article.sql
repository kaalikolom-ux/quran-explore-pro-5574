-- Migration: Insert Research Article "সুগম পথ ও ঐশ্বরিক প্রতিনিধিত্ব: ৪:৮২ আয়াতের কষ্টিপাথরে 'ইবাদত' এবং 'খিলাফত' শব্দের পুনর্মূল্যায়ন" by Alam M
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
  tags
)
VALUES (
  '3b8eb2f3-3c03-40f4-ae42-9fdb30e1c7e1'::uuid,
  'ibadat-and-khilafat-path-paving-divine-representation-surah-4-82',
  $BODY$সুগম পথ ও ঐশ্বরিক প্রতিনিধিত্ব: ৪:৮২ আয়াতের কষ্টিপাথরে 'ইবাদত' এবং 'খিলাফত' শব্দের পুনর্মূল্যায়ন$BODY$,
  $BODY$Paved Path and Divine Representation: Re-evaluating 'Ibadat' and 'Khilafat' in Light of Verse 4:82$BODY$,
  $BODY$'ইবাদত' (عِبَادَة) মানে কেবল আনুষ্ঠানিক আচার বা দাসত্ব নয়, বরং প্রবৃত্তি ভেঙে ঐশী সত্যের পথ মসৃণ করা; আর 'খিলাফত' (خِلَافَة) রাজনৈতিক রাজত্ব নয়, বরং মহাবিশ্বের ভারসাম্য রক্ষার মানবিক প্রতিনিধিত্ব। সূরা আন-নিসা ৪:৮২ ও আল-বাকারা ২:৩০-এর শব্দার্থতাত্ত্বিক গবেষণা।$BODY$,
  $BODY$A linguistic re-evaluation of 'Ibadat' (smoothing the path for divine justice) and 'Khilafat' (cosmic representation, not political reign) through the prism of Surah An-Nisa 4:82 and Al-Baqarah 2:30 by Alam M.$BODY$,
  $BODY$<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Box -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের যেকোনো পরিভাষার সঠিক অনুধাবন এবং তার যৌক্তিকতা বোঝার সবচেয়ে বড় কষ্টিপাথর হলো সূরা আন-নিসার ৮২ নম্বর আয়াত, যেখানে পরম সত্তা আল্লাহ ঘোষণা করেছেন—গভীর চিন্তাভাবনা করলে কুরআনে কোনো বৈপরীত্য বা অসংগতি পাওয়া যাবে না। প্রজন্মের পর প্রজন্ম ধরে চলে আসা প্রচলিত অনুবাদ এবং প্রথাগত চশমা সরিয়ে যখন আমরা আরবী শব্দমূলের (Root Words) আলোয় কুরআনের মূল শব্দগুলো বিশ্লেষণ করি, তখন দ্বীনের প্রকৃত বাস্তবমুখী রূপ আমাদের সামনে উন্মোচিত হয়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই তাত্ত্বিক আলোকেই কুরআনের অত্যন্ত গুরুত্বপূর্ণ দুটি মৌলিক পরিভাষা—<strong>'ইবাদত' (عِبَادَة)</strong> এবং <strong>'খিলাফত' (خِلَافَة)</strong>—এর শব্দমূল ও প্রায়োগিক অর্থকে ৪:৮২ আয়াতের কষ্টিপাথরে পুনর্মূল্যায়ন করা প্রয়োজন। কারণ, প্রচলিত সংকীর্ণ অনুবাদ এই শব্দ দুটিকে কেবল কিছু আনুষ্ঠানিক উপাসনা এবং রাজনৈতিক ক্ষমতার ফ্রেমে বন্দি করে ফেলেছে, যা কুরআনের সামগ্রিক ও সার্বজনীন দর্শনের সাথে সাংঘর্ষিক।
</p>

<!-- Ayah 4:82 Card: The Universal Filter -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ সার্বজনীন কষ্টিপাথর • সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাদাব্বুর ও বৈপরীত্যহীনতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخْتِلَـٰفًا كَثِيرًا ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Afalā yatadabbarūnal-Qur’ān, walaw kāna min ‘indi ghayrillāhi lawajadū fīhikh-tilāfan kathīrā.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তা-ভাবনা করে না? যদি এটি আল্লাহ ছাড়া অন্য কারো পক্ষ থেকে হতো, তবে অবশ্যই তারা এতে বহু বৈপরীত্য ও অসঙ্গতি দেখতে পেত।”
  </blockquote>
</div>

<!-- Section 1: ইবাদত -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    'ইবাদত' (عِبَادَة): অন্ধ দাসত্ব নয়, বরং অনুগত হয়ে পথ সুগম করা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  প্রচলিত সমাজব্যবস্থায় 'ইবাদত' বলতে কেবল সালাত, সিয়াম, তাসবীহ বা কিছু নির্দিষ্ট আনুষ্ঠানিক ধর্মীয় আচার-অনুষ্ঠানকে বোঝানো হয়। কিন্তু আরবী ভাষার শব্দার্থতত্ত্বের গভীরে প্রবেশ করলে এর সম্পূর্ণ ভিন্ন, প্রায়োগিক ও মনস্তাত্ত্বিক অর্থ প্রকাশ পায়:
</p>

<!-- Root Card: Ayn-Ba-Dal -->
<div class="my-6 p-6 rounded-2xl border-2 border-primary/25 bg-card shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
        শব্দমূল বিশ্লেষণ (Root Analysis)
      </span>
      <span class="font-mono text-xs text-muted-foreground">ইবাদত ও আবদ</span>
    </div>
    <span class="font-arabic text-2xl font-bold text-primary tracking-widest" dir="rtl">ع - ب - د</span>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">মূল ব্যঞ্জনধ্বনি:</strong> <em>আইন - বা - দাল (‘ayn - bā - dāl)</em>
    </div>
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">ধাতব আদি অর্থ:</strong> নরম করা, মসৃণ করা, উপযোগী বা সুগম করা
    </div>
  </div>

  <div class="p-4 rounded-xl bg-primary/5 border border-primary/20 text-xs sm:text-sm font-sans text-foreground/90 space-y-2">
    <div class="font-bold text-primary text-sm">💡 ক্লাসিক্যাল আরবী ভাষার প্রত্যক্ষ ব্যবহার:</div>
    <p class="font-serif leading-relaxed">
      প্রাচীন আরবরা ব্যবহার করত—<strong class="font-arabic text-base">طَرِيقٌ مُعَبَّدٌ</strong> (<em>তারীকুন মু‘আব্বাদ</em>), যার আক্ষরিক অর্থ হলো এমন রাস্তা যা মানুষের নিরাপদে ও স্বাচ্ছন্দ্যে চলাচলের জন্য পিটিয়ে সমান, মসৃণ ও সুগম করা হয়েছে (<em>A paved and smoothed road made accessible for travelers</em>)।
    </p>
  </div>
</div>

<h3 class="text-lg sm:text-xl font-bold font-sans text-foreground mt-6 mb-3">
  ৪:৮২ আয়াতের আলোয় ইবাদতের প্রকৃত রূপ:
</h3>
<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  কুরআনের পরম ও বৈপরীত্যহীন দর্শনে <strong>'ইবাদত'</strong> হলো—মানুষ নিজের ভেতরের অহংকার, অন্ধ জেদ এবং নেতিবাচক আত্মকেন্দ্রিক প্রবৃত্তিকে (ইবলিসী স্বভাব) পিটিয়ে নরম ও দমন করে আল্লাহর দেওয়া প্রাকৃতিক, আধ্যাত্মিক ও নৈতিক বিধানের সাথে নিজেকে সম্পূর্ণ অনুকূল বা মখমল করে নেওয়া।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  যখন একজন মানুষ সমাজ ও প্রকৃতিতে পরম আল্লাহর সত্য, শান্তি, ইনসাফ ও কল্যাণ বাস্তবায়নের জন্য নিজেকে একটি 'সুগম পথ' বা মাধ্যম হিসেবে উৎসর্গ করে, তখন তার প্রতিটি গঠনমূলক, নৈতিক ও সৃষ্টিশীল কাজই 'ইবাদত' হয়ে ওঠে। এটি কেবল কিছু আনুষ্ঠানিক আচারের নাম নয়, বরং আল্লাহর পরম ইচ্ছার কাছে নিজের অহংকারকে মসৃণ করার এক সার্বক্ষণিক সচেতন জীবনদর্শন।
</p>

<!-- Section 2: খিলাফত -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    'খিলাফত' (خِلَافَة): রাজত্ব বা শাসন ক্ষমতা নয়, বরং প্রতিনিধিত্ব ও উত্তরাধিকার
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  প্রচলিত রাজনৈতিক অনুবাদ ও প্রাতিষ্ঠানিক ধারণায় 'খিলাফত' বলতে কেবল সাম্রাজ্য, রাজত্ব বা কোনো নির্দিষ্ট ভূখণ্ডে রাজনৈতিক শাসনভার পরিচালনা করা বোঝানো হয়। কিন্তু এই সংকীর্ণ অর্থ কুরআনের মূল সৃষ্টিতাত্ত্বিক ভাবধারায় বিরাট অসংগতি তৈরি করে।
</p>

<!-- Root Card: Kha-Lam-Fa -->
<div class="my-6 p-6 rounded-2xl border-2 border-primary/25 bg-card shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
        শব্দমূল বিশ্লেষণ (Root Analysis)
      </span>
      <span class="font-mono text-xs text-muted-foreground">খিলাফত ও খলিফা</span>
    </div>
    <span class="font-arabic text-2xl font-bold text-primary tracking-widest" dir="rtl">خ - ل - ف</span>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">মূল ব্যঞ্জনধ্বনি:</strong> <em>খা - লাম - ফা (khā - lām - fā)</em>
    </div>
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">ধাতব আদি অর্থ:</strong> স্থলাভিষিক্ত হওয়া, প্রতিনিধিত্ব করা বা পরে আসা
    </div>
  </div>

  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed pt-2">
    ধাতুগতভাবে এর অর্থ হলো: কারো পেছনে বা পরে আসা (<em>To succeed / come after</em>), কারো দায়িত্ব, আদর্শ ও গুণাবলীর প্রতিনিধিত্ব করা বা তার অর্পিত আমানত বহন করে পৃথিবীতে স্থলাভিষিক্ত হওয়া (<em>Representation / Succession</em>)।
  </p>
</div>

<!-- Ayah 2:30 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
      📖 কেন্দ্রীয় সৃষ্টিতাত্ত্বিক আয়াত • সূরা আল-বাকারা (২:৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মানবিক প্রতিনিধিত্বের সূচনা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِذْ قَالَ رَبُّكَ لِلْمَلَـٰٓئِكَةِ إِنِّى جَاعِلٌ فِى ٱلْأَرْضِ خَلِيفَةً ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa idh qāla rabbuka lil-malā’ikati innī jā‘ilun fil-arḍi khalīfah.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর স্মরণ কর, যখন তোমার প্রতিপালক মালাইকাদের (নির্বাহী শক্তিসমূহকে) বলেছিলেন: নিশ্চয়ই আমি পৃথিবীতে একজন প্রতিনিধি বা স্থলাভিষিক্ত (খলিফা) সৃষ্টি করছি।”
  </blockquote>
</div>

<h3 class="text-lg sm:text-xl font-bold font-sans text-foreground mt-6 mb-3">
  ৪:৮২ আয়াতের আলোয় খিলাফতের প্রকৃত তাৎপর্য:
</h3>
<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এখানে 'খলিফা' শব্দের অর্থ এই নয় যে আল্লাহ পৃথিবীতে কোনো পার্থিব রাজনৈতিক রাজা বা শাসক নিযুক্ত করছেন। এর প্রকৃত ভাষাতাত্ত্বিক ও কুরআনিক অর্থ হলো—আল্লাহ মানুষকে এই পৃথিবীতে তাঁর দেওয়া <strong>জ্ঞান, প্রজ্ঞা, দয়া, ইনসাফ এবং সৃজনশীল গুণাবলীর 'প্রতিনিধি' বা 'স্থলাভিষিক্ত'</strong> হিসেবে প্রেরণ করেছেন।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  মাটি (ত্বীন) যেমন যাবতীয় সম্ভাবনা ধারণ করে এবং নির্বাহী শক্তিসমূহ (মালাইকা) যেমন আল্লাহর পরম আজ্ঞাবহ প্রাকৃতিক চালিকাশক্তি, মানুষও তেমনি পৃথিবীতে আল্লাহর পরম গুণাবলীর বস্তুগত প্রকাশ ঘটানোর দায়িত্বপ্রাপ্ত প্রতিনিধি। সুতরাং, খিলাফত কোনো একক রাজনৈতিক দলের ক্ষমতা দখলের লড়াই নয়; এটি হলো সৃষ্টির সেরা জীব হিসেবে মহাবিশ্ব ও প্রকৃতির ভারসাম্য রক্ষা করা এবং আল্লাহর রহমতের মিশনকে পৃথিবীতে ধারণ করার সামষ্টিক মানবিক দায়িত্ব।
</p>

<!-- Section 3: ইবাদত ও খিলাফতের নিখুঁত সৃষ্টিতাত্ত্বিক সমন্বয় -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    ইবাদত ও খিলাফতের নিখুঁত সৃষ্টিতাত্ত্বিক সমন্বয়
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  যখন আমরা এই দুটি শব্দমূলের প্রকৃত অর্থ পাশাপাশি রাখি, তখন কুরআনের দর্শনে কোনো ধরনের অসংগতি থাকে না, বরং একটি অপরটির অবিচ্ছেদ্য পরিপূরক হিসেবে প্রতিভাত হয়:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 font-sans">
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-2xs space-y-2">
    <div class="flex items-center justify-between">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">ধাপ ১: আত্মশুদ্ধি</span>
      <span class="font-arabic text-xl font-bold text-primary" dir="rtl">عَبْد</span>
    </div>
    <h3 class="font-bold text-foreground text-base">আবদ (অনুগত ও মসৃণ মাধ্যম)</h3>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed font-serif">
      একজন মানুষ যখন নিজের ভেতরের অহংকার ও অস্থির আগুন-স্বভাব (ইবলিসী প্রবৃত্তি) দূর করে পরম আল্লাহর সত্যের অনুগত হয়, তখন সে নিজেকে ঐশী সত্য প্রকাশের জন্য একটি মসৃণ রাস্তা বা 'আবদ'-এ রূপান্তর করে। এই রূপান্তরের প্রক্রিয়াই হলো 'ইবাদত'।
    </p>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-2xs space-y-2">
    <div class="flex items-center justify-between">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">ধাপ ২: বৈশ্বিক ভূমিকা</span>
      <span class="font-arabic text-xl font-bold text-primary" dir="rtl">خَلِيفَة</span>
    </div>
    <h3 class="font-bold text-foreground text-base">খলিফা (ঐশ্বরিক প্রতিনিধি)</h3>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed font-serif">
      আর এই ইবাদতের পথ ধরেই, অর্থাৎ নিজের অহংকারকে মসৃণ ও সমর্পিত করেই সে পৃথিবীতে আল্লাহর প্রকৃত প্রতিনিধি বা 'খলিফা' হিসেবে 'খিলাফত'-এর মহাজাগতিক ও সামষ্টিক দায়িত্ব পালনের উপযুক্ততা অর্জন করে।
    </p>
  </div>
</div>

<!-- Comparative Table -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/70 px-5 py-3.5 border-b border-border font-semibold text-sm sm:text-base text-foreground flex items-center gap-2">
    <span>📊 শব্দমূলের আলোয় ইবাদত ও খিলাফতের তুলনামূলক পুনর্মূল্যায়ন</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border bg-muted/40 font-semibold text-muted-foreground text-xs uppercase">
          <th class="p-3 sm:p-4">পরিভাষা (আরবী রূপ)</th>
          <th class="p-3 sm:p-4">শব্দমূল ও মূল ধাতব অর্থ</th>
          <th class="p-3 sm:p-4">প্রচলিত সংকীর্ণ ধারণা</th>
          <th class="p-3 sm:p-4">৪:৮২ আয়াতের আলোয় প্রকৃত সামঞ্জস্যপূর্ণ অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 font-serif">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans text-base">
            ইবাদত (<span class="font-arabic font-bold">عِبَادَة</span>)
          </td>
          <td class="p-3 sm:p-4 font-sans">
            <strong>আইন-বা-দাল (ع-ب-د)</strong><br />
            রাস্তা মসৃণ, নরম ও সুগম করা
          </td>
          <td class="p-3 sm:p-4 text-muted-foreground">
            কেবল অন্ধ দাসত্ব বা নির্দিষ্ট আনুষ্ঠানিক আচার-অনুষ্ঠান
          </td>
          <td class="p-3 sm:p-4 text-foreground/95">
            নিজের প্রবৃত্তি ও অহংকারকে পিটিয়ে শান্ত করে আল্লাহর পরম সত্য ও ন্যায়ের জন্য অনুগত ও সুগম মাধ্যমে পরিণত হওয়া।
          </td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans text-base">
            খিলাফত (<span class="font-arabic font-bold">خِلَافَة</span>)
          </td>
          <td class="p-3 sm:p-4 font-sans">
            <strong>খা-লাম-ফা (خ-ل-ف)</strong><br />
            স্থলাভিষিক্ত হওয়া বা প্রতিনিধিত্ব করা
          </td>
          <td class="p-3 sm:p-4 text-muted-foreground">
            পার্থিব সাম্রাজ্য, সিংহাসন বা রাজনৈতিক শাসনক্ষমতা দখল
          </td>
          <td class="p-3 sm:p-4 text-foreground/95">
            পৃথিবীতে আল্লাহর ন্যায়বিচার, জ্ঞান, ইনসাফ ও দয়া প্রতিষ্ঠা করার জন্য মানুষের মহাজাগতিক প্রতিনিধিত্ব ও সামষ্টিক দায়িত্ব।
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Grand Conclusion Box -->
<div class="my-10 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4 font-serif">
  <div class="text-3xl">🌟</div>
  <h3 class="text-lg sm:text-xl font-bold text-foreground">
    উপসংহার: অহংকারের অবলুপ্তি ও ঐশী প্রতিনিধিত্বের জাগরণ
  </h3>
  <blockquote class="text-base sm:text-lg text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “কুরআনের ৪:৮২ আয়াতের কষ্টিপাথরে বিচার করলে এটি স্পষ্ট হয়ে যায় যে, ইসলাম কোনো অবাস্তব আচারসর্বস্ব ধর্ম কিংবা সংকীর্ণ রাজনৈতিক তত্ত্ব নয়, বরং এটি মানুষের সামগ্রিক জীবনের এক পরম যৌক্তিক বিজ্ঞান। নিজের অহংকারকে ভেঙে আল্লাহর বিধানের জন্য পথ সুগম করাই হলো ইবাদত, আর সেই সুগম পথের ওপর দাঁড়িয়ে সৃষ্টির কল্যাণ সাধন ও মহাজাগতিক দায়িত্ব পালন করাই হলো খিলাফত। এই বৈজ্ঞানিক ও ভাষাতাত্ত্বিক ব্যাখ্যা গ্রহণ করলে কুরআনের সমস্ত আয়াত স্বয়ংক্রিয়ভাবে কোনো বৈপরীত্য ছাড়াই এক অখণ্ড সুতোয় গেঁথে যায়।”
  </blockquote>
  <div class="pt-3">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-muted-foreground">
      <span>✍️ লেখক ও গবেষক:</span>
      <strong class="text-foreground">আলম এম.</strong>
    </div>
  </div>
</div>

</div>$BODY$,
  NULL,
  NULL,
  true,
  '2026-10-02T16:25:00.000Z',
  '2026-10-02T16:25:00.000Z',
  '2026-10-02T16:25:00.000Z',
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'::uuid,
  '9397b0e6-f196-47a1-80bd-fdfc98f82015'::uuid,
  ARRAY['কুরআনিক', 'গবেষণা', 'ইবাদত', 'খিলাফত', '৪:৮২', '২:৩০', 'শব্দার্থতত্ত্ব', 'ভাষাতত্ত্ব', 'তাদাব্বুর', 'প্রতিনিধিত্ব', 'আলম এম.']
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  author_id = EXCLUDED.author_id,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  updated_at = NOW();

DO $$
BEGIN
  IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'article_categories') THEN
    INSERT INTO public.article_categories (article_id, category_id)
    VALUES 
      ('3b8eb2f3-3c03-40f4-ae42-9fdb30e1c7e1'::uuid, '9397b0e6-f196-47a1-80bd-fdfc98f82015'::uuid),
      ('3b8eb2f3-3c03-40f4-ae42-9fdb30e1c7e1'::uuid, 'e5a19d08-41fb-489d-905e-88c9f52a71b2'::uuid)
    ON CONFLICT DO NOTHING;
  END IF;
END $$;

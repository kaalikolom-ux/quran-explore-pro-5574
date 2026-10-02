-- Migration: Insert Research Article "দরুদ ও সালাত: ৪:৮২ আয়াতের কষ্টিপাথরে 'মালাইকা' শব্দের তাত্ত্বিক পুনর্মূল্যায়ন" by Alam M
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
  '16cdc889-18bb-4e0c-a61d-d4d83ff72530'::uuid,
  'durood-and-salat-theoretical-reevaluation-malaika-surah-4-82',
  $BODY$দরুদ ও সালাত: ৪:৮২ আয়াতের কষ্টিপাথরে 'মালাইকা' শব্দের তাত্ত্বিক পুনর্মূল্যায়ন$BODY$,
  $BODY$Durood and Salat: Theoretical Re-evaluation of 'Malaika' in the Light of Verse 4:82$BODY$,
  $BODY$সূরা আন-নিসার ৪:৮২ আয়াতের কষ্টিপাথরে সালাত (صَلَاة), ইউসাল্লু (يُصَلِّي) এবং মালাইকা (مَلَائِكَة) শব্দের আরবী শব্দমূলভিত্তিক গভীর তাত্ত্বিক বিশ্লেষণ। সূরা আল-আহযাব ৩৩:৪৩ ও ৩৩:৫৬-এর তুলনামূলক পাঠ, অনারবী ফার্সি 'দরুদ' ধারণার উৎস এবং কুরআনিক দ্বিপাক্ষিক সম্পর্কের স্বরূপ নিয়ে আলম এম.-এর মৌলিক গবেষণা।$BODY$,
  $BODY$A deep linguistic and root-level re-evaluation of Salat, Yusalli, and Malaika in light of Surah An-Nisa 4:82. A comparative analysis of Surah Al-Ahzab 33:43 and 33:56, examining the non-Quranic Persian origin of 'Durood' and universal divine connectivity by Alam M.$BODY$,
  $BODY$<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Box -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “ইসলামের মূল ভিত্তি এবং দ্বীনের প্রকৃত রূপ কেবল পরম সত্তা আল্লাহ তাআলা এবং তাঁর অবতীর্ণ মহাগ্রন্থ আল-কুরআনের অখণ্ড বার্তার ওপর প্রতিষ্ঠিত। প্রজন্মের পর প্রজন্ম ধরে চলে আসা প্রথা, ঐতিহ্য কিংবা মানুষের তৈরি ফিকহ ও ফতোয়ার প্রিজম সরিয়ে যদি আমরা কোরআনের দিকে তাকাই, তবে অনেক স্পষ্ট সত্য আমাদের সামনে নতুনভাবে উন্মোচিত হয়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের নির্দেশনাবলীর যৌক্তিকতা ও স্ব-সমন্বয় বোঝার সবচেয়ে বড় কষ্টিপাথর হলো সূরা আন-নিসার ৮২ নম্বর আয়াত, যেখানে দ্ব্যর্থহীনভাবে ঘোষণা করা হয়েছে—নিবিড় চিন্তা ও তাদাব্বুর করলে কুরআনে কোনো বৈপরীত্য, অসঙ্গতি বা অভ্যন্তরীণ বিরোধ পাওয়া সম্ভব নয়।
</p>

<!-- Ayah 4:82 Card: The Criterion -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ পরম কষ্টিপাথর • সূরা আন-নিসা (৪:৮২)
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
    <strong>অনুবাদ:</strong> “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তা করে না? যদি এটি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা অবশ্যই এতে বহু অসঙ্গতি ও বৈপরীত্য দেখতে পেত।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই তাত্ত্বিক আলোতেই আমাদের দৈনন্দিন <strong>সালাত (صَلَاة)</strong>, সমাজে প্রচলিত <strong>দরুদ</strong> এবং এর সাথে জড়িয়ে থাকা বিভিন্ন পরিভাষা ও প্রথাকে বিশুদ্ধ শব্দমূলের (Root Words) ভিত্তিতে পুনর্মূল্যায়ন করা অপরিহার্য।
</p>

<!-- Section 1: সালাত ও ইউসাল্লু -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    'সালাত' (صَلَاة) ও 'ইউসাল্লু' (يُصَلِّي) শব্দের ভাষাতাত্ত্বিক উৎস
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  প্রচলিত সমাজব্যবস্থায় 'সালাত' বলতে কেবল একটি নির্দিষ্ট শারীরিক নিয়ম বা উপাসনাকে বোঝানো হয় এবং রাসূলের ওপর 'সালাত' বর্ষণের অর্থ করা হয় মুখে উচ্চারিত বিশেষ প্রার্থনা বা দরুদ পাঠ। কিন্তু আরবী শব্দার্থতত্ত্বের গভীরে প্রবেশ করলে এর সম্পূর্ণ ভিন্ন, গতিশীল ও প্রায়োগিক অর্থ উন্মোচিত হয়:
</p>

<!-- Root Callout Card: Salat -->
<div class="my-6 p-6 rounded-2xl border-2 border-primary/25 bg-card shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
        শব্দমূল বিশ্লেষণ (Root Word)
      </span>
      <span class="font-mono text-xs text-muted-foreground">সালাত ও ইউসাল্লু</span>
    </div>
    <span class="font-arabic text-2xl font-bold text-primary tracking-widest" dir="rtl">ص - ل - و</span>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">মূল ব্যঞ্জনধ্বনি:</strong> <em>সাদ - লাম - ওয়া (ṣād - lām - wāw)</em>
    </div>
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">ধাতব মৌলিক অর্থ:</strong> সংযোগ স্থাপন, সহযোগিতা ও নিরবচ্ছিন্ন যোগসূত্র
    </div>
  </div>

  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed pt-2">
    আরবী ভাষায় <strong>صَلَاة (সালাত)</strong>-এর ধাতব অর্থ হলো: দুটি বিষয়ের মধ্যে গভীর সংযোগ বা সম্পর্ক স্থাপন করা, রদবদল বা দ্বিপাক্ষিক সম্পর্ক গড়ে তোলা, সক্রিয় সমর্থন ও সহযোগিতা প্রদান করা (<em>To connect, support, or establish an active two-way link</em>)।
  </p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের পরিভাষায় যখন আল্লাহ তাআলা মানুষের ওপর বা রাসূলের ওপর ‘সালাত’ করার কথা বলেন, তার অর্থ কোনো প্রথাগত উপাসনামূলক প্রার্থনা বা কেবলই মুখে দরুদ আওড়ানো নয়; বরং এটি হলো একটি <strong>জীবন্ত আধ্যাত্মিক, নৈতিক ও ব্যবহারিক সম্পর্ক বা ঐশ্বরিক রহমতের সংযোগ প্রতিষ্ঠা করা</strong>।
</p>

<!-- Section 2: মালাইকা -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    'মালাইকা' (مَلَائِكَة): মহাজাগতিক ও আধ্যাত্মিক নির্বাহী শক্তি
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  ঠিক একইভাবে, প্রচলিত অনুবাদে 'মালাইকা' শব্দটিকে 'ডানাওয়ালা অদৃশ্য স্বর্গীয় জীব' বা 'ফেরেশতা' হিসেবে কল্পনা করা হলেও এর প্রকৃত সেমিটিক শব্দমূল আমাদের এক গভীর মহাজাগতিক সত্যের মুখোমুখি করে:
</p>

<!-- Root Dual Card: Malaika -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 font-sans">
  <div class="p-5 rounded-2xl bg-card border border-border shadow-2xs space-y-2">
    <div class="flex items-center justify-between">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">শব্দমূল ১</span>
      <span class="font-arabic text-xl font-bold text-primary" dir="rtl">أ - ل - ك</span>
    </div>
    <h3 class="font-bold text-foreground text-base">আলিফ - লাম - কাফ (রিসালাত ও বার্তা)</h3>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed font-serif">
      এর মূল অর্থ হলো ‘বার্তা’ (Message), বার্তা প্রেরণ করা বা অর্পিত দায়িত্ব নিখুঁতভাবে পৌঁছে দেওয়া।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border shadow-2xs space-y-2">
    <div class="flex items-center justify-between">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">শব্দমূল ২</span>
      <span class="font-arabic text-xl font-bold text-primary" dir="rtl">م - ل - ك</span>
    </div>
    <h3 class="font-bold text-foreground text-base">মীম - লাম - কাফ (মুলক ও সার্বভৌমত্ব)</h3>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed font-serif">
      অর্থ নিয়ন্ত্রণ, রাজত্ব বা সার্বভৌম কর্তৃত্ব। মহাবিশ্বের মালিকের সুশৃঙ্খল প্রশাসনিক কাঠামো কার্যকর রাখার সূত্র।
    </p>
  </div>
</div>

<div class="p-5 my-5 rounded-2xl bg-primary/5 border border-primary/20 text-foreground/95 text-base leading-relaxed font-serif">
  <strong>💡 মূল সিদ্ধান্ত:</strong> যিনি মহাবিশ্বের <strong>'মালিক' (مَالِك - অধিপতি)</strong>, তাঁর <strong>'মুলক' (مُلْك - সাম্রাজ্য)</strong> সুশৃঙ্খলভাবে পরিচালনা করার জন্য যে সকল 'বার্তাবাহক' বা 'executive চালিকাশক্তি' সার্বক্ষণিক কর্মরত, তারাই হলো <strong>'মালাইকা'</strong>। এদের নিজস্ব কোনো স্বাধীন ইচ্ছা (Free Will) নেই; এরা সম্পূর্ণভাবে পরম প্রতিপালকের প্রাকৃতিক ও আধ্যাত্মিক নিয়মের অধীন।
</div>

<!-- Section 3: দ্বিপাক্ষিক সংযোগের স্বরূপ -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    কুরআনের আয়াতের আলোকে দ্বিপাক্ষিক সংযোগের স্বরূপ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-6">
  কুরআনে সাধারণ মুমিন এবং রাসূলের ক্ষেত্রে এই ‘সালাত’ ও ‘মালাইকা’ শব্দের প্রয়োগ কীভাবে এসেছে, তা সূরা আল-আহযাবের দুটি আয়াতের সমান্তরাল পাঠ থেকে প্রস্ফুটিত হয় এবং প্রচলিত ‘দরুদ’ ধারণার ভিত্তি স্পষ্ট করে:
</p>

<!-- Table 1: Comparative Table between 33:43 and 33:56 -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/70 px-5 py-3.5 border-b border-border font-semibold text-sm sm:text-base text-foreground flex items-center gap-2">
    <span>📊 সূরা আল-আহযাব ৩৩:৪৩ ও ৩৩:৫৬-এর সমান্তরাল কাঠামোগত তুলনা</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border bg-muted/40 font-semibold text-muted-foreground text-xs uppercase">
          <th class="p-3 sm:p-4">তুলনার ক্ষেত্র</th>
          <th class="p-3 sm:p-4">মুমিনদের প্রতি (সূরা আল-আহযাব ৩৩:৪৩)</th>
          <th class="p-3 sm:p-4">নবীর প্রতি (সূরা আল-আহযাব ৩৩:৫৬)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 font-serif">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans">মূল আরবী পাঠ</td>
          <td class="p-3 sm:p-4 font-arabic text-base sm:text-lg" dir="rtl">هُوَ ٱلَّذِى يُصَلِّى عَلَيْكُمْ وَمَلَـٰٓئِكَتُهُۥ</td>
          <td class="p-3 sm:p-4 font-arabic text-base sm:text-lg" dir="rtl">إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans">সমর্থনকারী পক্ষ</td>
          <td class="p-3 sm:p-4">স্বয়ং আল্লাহ এবং তাঁর নির্বাহী শক্তিসমূহ (মালাইকা)</td>
          <td class="p-3 sm:p-4">স্বয়ং আল্লাহ এবং তাঁর নির্বাহী শক্তিসমূহ (মালাইকা)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans">ক্রিয়ার রূপ</td>
          <td class="p-3 sm:p-4">يُصَلِّى (ইউসাল্লি - একবচন বর্তমান রূপ)</td>
          <td class="p-3 sm:p-4">يُصَلُّونَ (ইউসাল্লূনা - বহুবচন বর্তমান রূপ)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans">উদ্দেশ্য ও লক্ষ্য</td>
          <td class="p-3 sm:p-4">মানুষকে অন্ধকার থেকে আলোতে নিয়ে আসা (لِيُخْرِجَكُم مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ)</td>
          <td class="p-3 sm:p-4">নবীর ঐশী মিশনকে শক্তিশালী করা ও মুমিনদের সমর্পিত সমর্থন (صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans">কুরআনিক অর্থ</td>
          <td class="p-3 sm:p-4">ঐশ্বরিক অনুগ্রহ, দিকনির্দেশনা ও সার্বক্ষণিক আত্মিক সংযোগ</td>
          <td class="p-3 sm:p-4">ঐশ্বরিক সহায়তা ও মুমিনদের দ্বারা জীবন্ত দ্বিপাক্ষিক মিশন-সহযোগিতা</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Ayah 33:43 Detailed Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
      ক) মুমিনদের প্রতি ঐশ্বরিক সমর্থন • সূরা আল-আহযাব (৩৩:৪৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অন্ধকার থেকে আলো</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    هُوَ ٱلَّذِى يُصَلِّى عَلَيْكُمْ وَمَلَـٰٓئِكَتُهُۥ لِيُخْرِجَكُم مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ ۚ وَكَانَ بِٱلْمُؤْمِنِينَ رَحِيمًا ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Huwalladhī yuṣallī ‘alaykum wa malā’ikatuhū liyukhrijakum minaẓ-ẓulumāti ilan-nūr, wa kāna bil-mu’minīna raḥīmā.</em>
  </div>
  <div class="p-4 rounded-xl bg-muted/20 border border-border text-xs sm:text-sm font-sans space-y-1">
    <div><strong class="text-primary font-arabic text-base">يُصَلِّى (ইউসাল্লি):</strong> রুট (ص-ل-و) — সংযোগ রক্ষা করেন, সমর্থন ও সক্রিয় সহযোগিতা প্রদান করেন।</div>
    <div><strong class="text-primary font-arabic text-base">وَمَلَـٰٓئِكَتُهُۥ (ওয়ামালাইকাতুহু):</strong> রুট (أ-ل-ك) — এবং তাঁর মহাজাগতিক ও আধ্যাত্মিক নির্বাহী শক্তিসমূহ।</div>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>প্রকৃত ভাষাতাত্ত্বিক অনুবাদ:</strong> “তিনিই সেই সত্তা, যিনি তোমাদের ওপর সালাত অর্থাৎ সহযোগিতা, সমর্থন ও দুই তরফা রহমতের সংযোগ প্রতিষ্ঠা করেন এবং তাঁর মহাজাগতিক ও আধ্যাত্মিক নির্বাহী শক্তিসমূহও (মালাইকা); যাতে তিনি তোমাদেরকে অন্ধকার থেকে বের করে আলোতে নিয়ে আসেন; আর তিনি মুমিনদের প্রতি পরম দয়ালু।”
  </blockquote>
</div>

<!-- Ayah 33:56 Detailed Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      খ) রাসূলের মিশনের প্রতি মহাজাগতিক ও মানবিক সমর্থন • সূরা আল-আহযাব (৩৩:৫৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কুরআনিক মিশনের সংযোগ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innallāha wa malā’ikatahū yuṣallūna ‘alan-nabiyyi, yā ayyuhalladhīna āmanū ṣallū ‘alayhi wa sallimū taslīmā.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>প্রকৃত ভাষাতাত্ত্বিক অনুবাদ:</strong> “নিশ্চয়ই আল্লাহ ও তাঁর মহাজাগতিক নির্বাহী শক্তিসমূহ (মালাইকা) নবীর ওপর সালাত অর্থাৎ সহযোগিতা, সমর্থন ও দুই তরফা গভীর সংযোগ বর্ষণ করেন; হে মুমিনগণ! তোমরাও তার ওপর সালাত করো অর্থাৎ (তার সেই মিশন ও কাজে) সমর্থন ও সম্পর্ক স্থাপন করো এবং পূর্ণাঙ্গভাবে সমর্পিত হও।”
  </blockquote>
</div>

<!-- Linguistic Insight Box on 'Durood' -->
<div class="my-6 p-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 space-y-3 font-serif">
  <h3 class="font-bold text-foreground text-base sm:text-lg flex items-center gap-2">
    <span>📜</span> তাত্ত্বিক বিশ্লেষণ ও 'দরুদ' শব্দের অনারবী ফার্সি উৎস
  </h3>
  <p class="text-sm sm:text-base leading-relaxed text-foreground/90">
    ৪৩ নম্বর এবং ৫৬ নম্বর আয়াতের ব্যাকরণ ও বাক্যগঠন সম্পূর্ণ এক। নবীর যুগে রাসূলুল্লাহ যখন আল্লাহর অর্পিত দায়িত্ব পালন করছিলেন, তখন আল্লাহ ও তাঁর নির্বাহী শক্তিসমূহ তাঁর সেই মহৎ কাজে সার্বিক সমর্থন ও সংযোগ বজায় রাখছিলেন। একইভাবে মুমিনদেরও নির্দেশ দেওয়া হয়েছিল—তোমরাও নবীর সেই কুরআনিক মিশনের সাথে দ্বিপাক্ষিক মজবুত সম্পর্ক গড়ে তোলো এবং সক্রিয়ভাবে সমর্থন জানাও।
  </p>
  <p class="text-sm sm:text-base leading-relaxed text-foreground/90">
    কুরআনের মূল আরবী টেক্সটে প্রচলিত <strong>'দরুদ' (دُرُود)</strong> শব্দটি কোথাও বিদ্যমান নেই। এটি মূলত একটি ফার্সি শব্দ, যার অর্থ 'শুভেচ্ছা', 'প্রশংসা' বা 'প্রার্থনা'। যেহেতু শব্দটি আরবী নয় এবং কুরআনে এর অস্তিত্ব নেই, তাই কুরআনিক শব্দমূলের আলোকে এর কোনো বিশ্লেষণ সম্ভব নয়। কুরআনের এই প্রাঞ্জল দ্বিপাক্ষিক সম্পর্কের (সালাত) অর্থকে পাশ কাটিয়ে একে কেবল একটি অনারব মুখের প্রথাগত দোয়ায় (দরুদ) রূপান্তর করার কোনো কুরআনিক নির্দেশ এই আয়াতে বিদ্যমান নেই।
  </p>
</div>

<!-- Section 4: মনস্তাত্ত্বিক ও একাডেমিক পর্যালোচনা -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    প্রচলিত দরুদ ও সালাতের ধারণার মনস্তাত্ত্বিক ও একাডেমিক পর্যালোচনা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-6">
  কুরআনের একক মানদণ্ডের আলোকে যখন আমরা প্রচলিত 'ইব্রাহিমী দরুদ' কিংবা নামের শেষে নির্দিষ্ট ট্যাগ বা টাইটেল যুক্ত করার প্রথাকে নিরপেক্ষভাবে বিশ্লেষণ করি, তখন কিছু মৌলিক প্রশ্ন ও অসঙ্গতি সামনে আসে:
</p>

<!-- 4 Critical Analysis Cards -->
<div class="space-y-4 my-6 font-sans">
  <!-- Point 1 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-xs space-y-2">
    <div class="flex items-center gap-3">
      <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">১</span>
      <h3 class="font-bold text-foreground text-base sm:text-lg">ঐশ্বরিক পূর্ণতায় মানুষের সংযোজনের সীমাবদ্ধতা</h3>
    </div>
    <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed pl-10">
      যদি ধরে নেওয়া হয় সালাত ও দরুদের অর্থ আল্লাহর পক্ষ থেকে বিশেষ রহমত নাযিল হওয়া এবং স্বয়ং আল্লাহ ও তাঁর নির্বাহী শক্তিসমূহ সার্বক্ষণিকভাবে তা রাসূলের ওপর বর্ষণ করছেন, তবে সেখানে একজন সাধারণ মানুষের নতুন করে কিছু বৃদ্ধি বা সংযোজন করার কোনো যৌক্তিক ভূমিকা থাকতে পারে না।
    </p>
  </div>

  <!-- Point 2 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-xs space-y-2">
    <div class="flex items-center gap-3">
      <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">২</span>
      <h3 class="font-bold text-foreground text-base sm:text-lg">পুনরাবৃত্তির যৌক্তিক সংকট</h3>
    </div>
    <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed pl-10">
      আল্লাহ তাআলা কোনো কিছু ভুলে যান না। তিনি যদি ইতিমধ্যেই নবীর ওপর তাঁর সালাত ও আত্মিক সংযোগ বজায় রেখে থাকেন, তবে সালাতে বসে বারবার আল্লাহকে স্মরণ করিয়ে দেওয়া যে, “হে আল্লাহ! তুমি তাঁর ওপর দরুদ পাঠাও”—কুরআনের পরম জ্ঞানের সার্বভৌমত্বের সাথে সামঞ্জস্যপূর্ণ নয়।
    </p>
  </div>

  <!-- Point 3 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-xs space-y-2">
    <div class="flex items-center gap-3">
      <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">৩</span>
      <h3 class="font-bold text-foreground text-base sm:text-lg">শ্রেণী বৈষম্য বনাম তাকওয়া</h3>
    </div>
    <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed pl-10">
      ইসলামে বংশীয় বা রক্তসম্পর্কীয় কোনো শ্রেষ্ঠত্ব নেই; মানুষের মর্যাদার একমাত্র একক মানদণ্ড হলো <strong>তাকওয়া (تَقْوَى - আত্মশুদ্ধি ও খোদাভীতি)</strong>। কিন্তু প্রচলিত দরুদে বারবার প্রার্থনা করা হয় যেন রাসূলের পরিবারের ওপর ঠিক তেমন রহমত হয় যেমনটি ইব্রাহিমের বংশধরের ওপর হয়েছিল। এর মাধ্যমে একটি বিশেষ রক্তসম্পর্কীয় আভিজাত্য ব্যবস্থার পরোক্ষ স্বীকৃতি তৈরি হয়—যা বনী ইসরাইলের সেই বিভ্রান্তিকর বংশীয় শ্রেষ্ঠত্ববাদের কথা মনে করিয়ে দেয়। অথচ রাসূল নিজেই ইব্রাহিমীয় বংশধারার অংশ, তাই পৃথক করে পুনরায় একই রহমত চাওয়ার পেছনের যুক্তি প্রশ্নবিদ্ধ।
    </p>
  </div>

  <!-- Point 4 -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-xs space-y-3">
    <div class="flex items-center gap-3">
      <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">৪</span>
      <h3 class="font-bold text-foreground text-base sm:text-lg">রাসূলদের মধ্যে তারতম্য না করার সুস্পষ্ট কুরআনিক নির্দেশ</h3>
    </div>
    <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed pl-10">
      সূরা আল-বাকারার ২৮৫ নম্বর আয়াতে প্রকৃত মুমিনদের অন্যতম প্রধান মৌলিক বিশ্বাস ও বৈশিষ্ট্য ঘোষণা করা হয়েছে:
    </p>

    <!-- Ayah 2:285 Snippet -->
    <div class="ml-10 p-4 rounded-xl bg-muted/40 border border-border space-y-2">
      <p class="text-right font-arabic text-lg sm:text-xl leading-relaxed text-foreground" dir="rtl">
        لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِۦ ۝
      </p>
      <div class="text-xs text-muted-foreground font-mono">
        উচ্চারণ: Lā nufarriqu bayna aḥadim mir-rusulih.
      </div>
      <div class="text-xs sm:text-sm font-serif text-foreground/90 font-medium">
        অনুবাদ: “আমরা তাঁর রাসূলদের কারো মধ্যে কোনো তারতম্য বা ভেদাভেদ করি না।”
      </div>
    </div>

    <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed pl-10">
      কুরআন যেখানে দ্ব্যর্থহীন কণ্ঠে রাসূলদের মধ্যে পর্যায়ক্রম বা কৃত্রিম পার্থক্য করতে নিষেধ করছে, সেখানে সালাতের ভেতরে কেবল একজনকে খাস করে সমাদর করা এবং বিশেষ দরুদ না পড়লে গুনাহ বা নামাজ নষ্ট হওয়ার ফতোয়া দেওয়া কুরআনের এই মৌলিক মূলনীতির সাথে গভীর বৈপরীত্য সৃষ্টি করে।
    </p>
  </div>
</div>

<!-- Section 5: পরম একত্ববাদের কষ্টিপাথর -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    পরম একত্ববাদের কষ্টিপাথরে মানুষের মানসিকতা
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআন মানুষকে স্বাধীনভাবে চিন্তা করার পূর্ণ আহ্বান জানায় এবং সত্যকে কোনো অন্ধ প্রথার চশমা ছাড়া প্রত্যক্ষ করতে বলে। সূরা আজ-যুমারের ৪৫ নম্বর আয়াতে মানুষের এক নিখুঁত মনস্তাত্ত্বিক চিত্র তুলে ধরা হয়েছে:
</p>

<!-- Ayah 39:45 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-7 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আজ-যুমার (৩৯:৪৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">একক আল্লাহর আলোচনা ও মানসিক সংবেদন</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِذَا ذُكِرَ ٱللَّهُ وَحْدَهُ ٱشْمَأَزَّتْ قُلُوبُ ٱلَّذِينَ لَا يُؤْمِنُونَ بِٱلْـَٔاخِرَةِ ۖ وَإِذَا ذُكِرَ ٱلَّذِينَ مِن دُونِهِۦٓ إِذَا هُمْ يَسْتَبْشِرُونَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa idhā dhukirallāhu waḥdahu-shma’azzat qulūbulladhīna lā yu’minūna bil-ākhirah, wa idhā dhukiralladhīna min dūnihī idhā hum yastabshirūn.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর যখন এক একক আল্লাহর আলোচনা করা হয়, তখন যারা আখেরাতে বিশ্বাস করে না তাদের অন্তর সংকুচিত ও অসন্তুষ্ট হয়ে পড়ে; আর যখন আল্লাহ ছাড়া অন্যদের কথা উল্লেখ করা হয়, তখনই তারা আনন্দে প্রফুল্ল হয়ে ওঠে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আজ আমাদের নিজেদের অন্তরে অত্যন্ত সততার সাথে পরীক্ষা করে দেখতে হবে—আমরা কি কেবল এক আল্লাহ এবং তাঁর অবতীর্ণ পবিত্র কুরআনের সরল, বিশুদ্ধ ও নির্ভেজাল বার্তা শুনে পরিতৃপ্ত হতে পারি, নাকি আল্লাহর বাণীর সাথে মানুষের তৈরি অন্য কোনো নাম, উপাধি বা দরুদ প্রথা যুক্ত না দেখলে আমাদের অন্তর সংকুচিত হয়ে পড়ে?
</p>

<!-- Grand Conclusion Box -->
<div class="my-10 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4 font-serif">
  <div class="text-3xl">🌟</div>
  <h3 class="text-lg sm:text-xl font-bold text-foreground">
    উপসংহার: জীবিত আধ্যাত্মিক সংযোগ বনাম ফার্সি দরুদের সংকীর্ণতা
  </h3>
  <blockquote class="text-base sm:text-lg text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “আরবী শব্দমূলের সঠিক অনুধাবন আমাদের শেখায় যে, 'মালাইকা' কোনো কাল্পনিক চরিত্র নয়, বরং আল্লাহর সার্বভৌমত্বের অধীনস্থ মহাজাগতিক ও আধ্যাত্মিক নির্বাহী শক্তি। আর 'সালাত' হলো সেই পরম শক্তির সাথে এবং রাসূলের দেখানো কুরআনিক মিশনের সাথে মানুষের সক্রিয় ও জীবন্ত দ্বিপাক্ষিক সংযোগ রক্ষা করা—যাকে প্রচলিত প্রথায় কেবল ফার্সি শব্দমূলের মুখে উচ্চারিত দরুদে সীমাবদ্ধ করা হয়েছে। মানুষের তৈরি কৃত্রিম ঐতিহ্য থেকে বের হয়ে এসে কেবল আল্লাহর বাণীর আলোয় নিজেদের জীবন ও সালাতকে পুনর্গঠিত করাই প্রকৃত সত্য অনুসন্ধানী মুমিনের মূল দায়িত্ব।”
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
  '2026-10-02T15:35:00.000Z',
  '2026-10-02T15:35:00.000Z',
  '2026-10-02T15:35:00.000Z',
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'::uuid,
  '9397b0e6-f196-47a1-80bd-fdfc98f82015'::uuid,
  ARRAY['কুরআনিক', 'গবেষণা', 'দরুদ', 'সালাত', 'মালাইকা', 'সূরা আহযাব', '৩৩:৪৩', '৩৩:৫৬', '৪:৮২', 'ভাষাতত্ত্ব', 'শব্দার্থ', 'তাদাব্বুর', 'আলম এম.']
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
  tags = EXCLUDED.tags,
  author_id = EXCLUDED.author_id,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  updated_at = NOW();

-- Map to second category 'গবেষণা' if article_categories junction table exists
DO $$
BEGIN
  IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'article_categories') THEN
    INSERT INTO public.article_categories (article_id, category_id)
    VALUES 
      ('16cdc889-18bb-4e0c-a61d-d4d83ff72530'::uuid, '9397b0e6-f196-47a1-80bd-fdfc98f82015'::uuid),
      ('16cdc889-18bb-4e0c-a61d-d4d83ff72530'::uuid, 'e5a19d08-41fb-489d-905e-88c9f52a71b2'::uuid)
    ON CONFLICT DO NOTHING;
  END IF;
END $$;

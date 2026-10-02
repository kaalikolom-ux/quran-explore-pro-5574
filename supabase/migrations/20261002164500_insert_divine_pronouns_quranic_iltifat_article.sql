-- Migration: Insert article 'কুরআনে আল্লাহ কখনো “আমি”, কখনো “আমরা”, আবার কখনো “আল্লাহ” বা “তিনি” কেন বলেন?'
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
  'fe9ba945-bd96-4e3e-9ba1-52ce3d98233d',
  'why-allah-says-i-we-he-divine-pronouns-quranic-iltifat',
  'কুরআনে আল্লাহ কখনো “আমি”, কখনো “আমরা”, আবার কখনো “আল্লাহ” বা “তিনি” কেন বলেন?',
  'Why Does Allah Refer to Himself as ''I'', ''We'', ''He'', or ''Allah''? A Study on Quranic Pronouns and Iltifat',
  'কুরআনে আল্লাহর জন্য ''আমি'' (أَنَا), ''আমরা'' (نَحْنُ), ''তিনি'' (هُوَ) ও ''আল্লাহ'' নামের ব্যবহার: অলংকারিক রীতি বনাম ব্যাকরণিক দৃষ্টিকোণ ও প্রাসঙ্গিক অর্থস্তর। সূরা ত্বা-হা, আল-হিজর, আল-হাদীদ, আল-ফাতিহা ও আন-নিসা ৪:৮২-এর শব্দার্থতাত্ত্বিক ও ইলতিফাত পর্যালোচনা।',
  'An analytical linguistic inquiry into the grammatical shifts between ''I'' (Ana), ''We'' (Nahnu), ''He'' (Huwa), and ''Allah'' in the Quran. Examining grammatical perspective, semantic focus, and Iltifat across Surah Taha, Al-Hijr, Al-Hadid, and An-Nisa 4:82 by Alam M.',
  '<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Box -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআন পাঠের একটি সূক্ষ্ম ভাষাগত বৈশিষ্ট্য হলো, আল্লাহ নিজের কথা সব জায়গায় একই সর্বনাম দিয়ে প্রকাশ করেননি। কোথাও এসেছে <strong class="font-arabic text-lg text-primary">أَنَا</strong> (আনা), কোথাও <strong class="font-arabic text-lg text-primary">نَحْنُ</strong> (নাহনু), আবার কোথাও বক্তব্যের কর্তা হিসেবে এসেছে <strong class="font-arabic text-lg text-primary">اللَّهُ</strong> (আল্লাহ) অথবা <strong class="font-arabic text-lg text-primary">هُوَ</strong> (হুয়া)। প্রথম দৃষ্টিতে মনে হতে পারে, এটি শুধু আরবি ভাষার একটি অলংকারিক রীতি। কিন্তু কুরআনের ভেতরের ব্যবহারগুলো পাশাপাশি রাখলে দেখা যায়, সর্বনাম পরিবর্তনের সঙ্গে বক্তব্যের ধরন, প্রসঙ্গ এবং গুরুত্বেরও গভীর সম্পর্ক রয়েছে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  তবে শুরুতেই একটি মূলনীতি পরিষ্কার রাখা আবশ্যক: <strong>কুরআন কোথাও সরাসরি বলে না যে “আমি” বাদ দিয়ে “তিনি” বলার নির্দিষ্ট কারণ এই বা সেই।</strong> তাই গবেষণার ক্ষেত্রে মানবীয় অনুমান ও ভাষাগত পর্যবেক্ষণকে কুরআনের মূল ব্যবহার থেকে আলাদা করে দেখতে হবে।
</p>

<!-- Section 1: আল্লাহর নিজের কথা: “আমি” -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    আল্লাহর নিজের কথা: “আমি” (أَنَا)
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনে পরম সত্তা আল্লাহ সরাসরি প্রথম পুরুষ একবচন (First Person Singular) সর্বনাম ব্যবহার করেছেন। এতে কোনো ধরনের সংকোচ নেই, বরং প্রত্যক্ষ ঐশ্বরিক কর্তৃত্ব ও সান্নিধ্যের এক অবিসংবাদিত রূপ প্রকাশিত হয়েছে:
</p>

<!-- Ayah 20:14 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ত্বা-হা (২০:১৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">প্রত্যক্ষ একবচন • أَنَا</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innanī ana Allāhu lā ilāha illā anā faʿbudnī wa-aqimiṣ-ṣalāta lidhikrī</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই আমিই আল্লাহ। আমি ছাড়া কোনো ইলাহ নেই। অতএব আমার প্রতি দায়িত্বশীল হও এবং আমার স্মরণের জন্য সংযোগ প্রতিষ্ঠা করো।”
  </blockquote>
</div>

<div class="p-4 rounded-xl bg-muted/40 border border-border text-sm font-sans leading-relaxed">
  <p>
    এখানে পরপর দুইবার <strong class="font-arabic text-base text-primary">أَنَا</strong> (আনা) এসেছে। <strong>أَنَا</strong> হলো প্রথম পুরুষ একবচন সর্বনাম, অর্থাৎ <em>“আমি”</em>।
  </p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আবার বান্দার ব্যাকুল প্রার্থনা ও নৈকট্যের ক্ষেত্রেও এই প্রথম পুরুষের প্রকাশ অত্যন্ত নিবিড়:
</p>

<!-- Ayah 2:186 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
      📖 সূরা আল-বাকারা (২:১৮৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">নৈকট্য ও সাড়া • فَإِنِّي قَرِيبٌ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa-idhā sa’alaka ʿibādī ʿannī fa-innī qarīb, ujību daʿwata d-dāʿi idhā daʿān, falyastajībū lī walyu’minū bī laʿallahum yarshudūn</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আমার বান্দারা যখন আমার সম্পর্কে তোমাকে জিজ্ঞেস করে, তখন নিশ্চয়ই আমি নিকটবর্তী। আহ্বানকারী যখন আমাকে আহ্বান করে, আমি তার আহ্বানে সাড়া দিই। অতএব তারা যেন আমার প্রতি সাড়া দেয় এবং আমার ওপর আস্থা রাখে, যাতে তারা সঠিক পথে পরিচালিত হতে পারে।”
  </blockquote>
</div>

<div class="p-4 rounded-xl bg-muted/40 border border-border text-sm font-sans leading-relaxed">
  <p>
    এখানে <strong class="font-arabic text-base">فَإِنِّي</strong> (ফা-ইন্নী), <strong class="font-arabic text-base">أُجِيبُ</strong> (উজীবু), <strong class="font-arabic text-base">دَعَانِ</strong> (দা‘আনী), <strong class="font-arabic text-base">لِي</strong> (লী), <strong class="font-arabic text-base">بِي</strong> (বী) ইত্যাদির মাধ্যমে প্রথম পুরুষের সরাসরি উপস্থিতি সুস্পষ্ট। অর্থাৎ কুরআনে আল্লাহর নিজের বক্তব্যে “আমি” ব্যবহারের কোনো রূপ দ্বিধা বা সংকোচ নেই।
  </p>
</div>

<!-- Section 2: তাহলে “আমরা” কেন? -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    তাহলে “আমরা” (نَحْنُ) কেন?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনে আরেকটি বহুল আলোচিত ও বহুল ব্যবহৃত সর্বনাম হলো <strong class="font-arabic text-lg text-primary">نَحْنُ</strong> (নাহনু = আমরা)।
</p>

<!-- Ayah 15:9 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হিজর (১৫:৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মহিমান্বিত বহুবচন • إِنَّا نَحْنُ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innā naḥnu nazzalnā adh-dhikra wa-innā lahu laḥāfiẓūn</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই আমরাই এই স্মরণবাণী অবতীর্ণ করেছি এবং নিশ্চয়ই আমরাই তার সংরক্ষণকারী।”
  </blockquote>
</div>

<!-- Breakdown Card: 15:9 -->
<div class="my-6 p-6 rounded-2xl border-2 border-primary/25 bg-card shadow-xs space-y-3 font-sans">
  <div class="font-bold text-foreground text-sm border-b border-border/70 pb-2">
    🔍 পদান্বয় বিশ্লেষণ:
  </div>
  <ul class="space-y-2 text-sm text-foreground/90">
    <li class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-primary"></span>
      <strong class="font-arabic text-base text-primary">إِنَّا</strong> (ইন্না) = নিশ্চয়ই আমরা
    </li>
    <li class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-primary"></span>
      <strong class="font-arabic text-base text-primary">نَحْنُ</strong> (নাহনু) = আমরা
    </li>
    <li class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-primary"></span>
      <strong class="font-arabic text-base text-primary">نَزَّلْنَا</strong> (নাযযালনা) = আমরা অবতীর্ণ করেছি
    </li>
    <li class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-primary"></span>
      <strong class="font-arabic text-base text-primary">لَحَافِظُونَ</strong> (লাহাফিযূন) = নিশ্চয়ই সংরক্ষণকারী
    </li>
  </ul>
</div>

<div class="my-6 p-5 rounded-xl bg-primary/5 border border-primary/20 text-sm sm:text-base font-serif leading-relaxed text-foreground/90">
  <p>
    এখানে “আমরা” দেখে আল্লাহর পাশাপাশি অন্য কোনো স্বাধীন অংশীদার সত্তাকে ধরে নেওয়া ভাষাগতভাবে সম্পূর্ণ অযৌক্তিক। আরবি ভাষায় <strong>Plural of Majesty / Pluralis Majestatis</strong> (মর্যাদাসূচক রাজকীয় বহুবচন)-এর প্রয়োগ সুপরিচিত। তবে কুরআনের নিজস্ব ব্যবহারের ক্ষেত্রে সবচেয়ে অকাট্য প্রমাণ হলো—<strong>একই কুরআনে আল্লাহ নিজের জন্য একবচন “আমি” এবং বহুবচন “আমরা” উভয়ই ব্যবহার করেছেন।</strong>
  </p>
  <p class="mt-2 font-medium text-foreground">
    অতএব “আমরা”কে আক্ষরিক সংখ্যাগত বহুবচন ধরে আল্লাহর পরম একত্বের (তাওহীদ) সঙ্গে বিরোধ কল্পনা করা কুরআনের অখণ্ড দর্শনের সাথে মোটেই সামঞ্জস্যপূর্ণ নয়।
  </p>
</div>

<!-- Section 3: কিন্তু সবচেয়ে আকর্ষণীয় বিষয়: “আমি” থেকে “তিনি” -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    কিন্তু সবচেয়ে আকর্ষণীয় বিষয়: “আমি” থেকে “তিনি” (هُوَ)
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানেই আলোচনার সবচেয়ে সূক্ষ্ম দিকটি আসে। কখনো আল্লাহ নিজের বক্তব্যে <strong class="font-arabic text-base text-primary">أنا</strong> (আনা) ব্যবহার করছেন, আবার অন্য জায়গায় নিজের নাম <strong class="font-arabic text-base text-primary">اللَّهُ</strong> (আল্লাহ) অথবা তৃতীয় পুরুষের সর্বনাম <strong class="font-arabic text-base text-primary">هُوَ</strong> (হুয়া) ব্যবহার করছেন।
</p>

<!-- Ayah 57:4 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হাদীদ (৫৭:৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তৃতীয় পুরুষ ও নাম • هُوَ ও اللَّهُ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    هُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ ۚ يَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا وَمَا يَنزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا ۖ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Huwa alladhī khalaqa as-samāwāti wal-arḍa fī sittati ayyāmin thumma istawā ʿalā al-ʿarsh; yaʿlamu mā yaliju fī al-arḍi wa-mā yakhruju minhā wa-mā yanzilu mina as-samā’i wa-mā yaʿruju fīhā; wa-huwa maʿakum ayna mā kuntum; wallāhu bimā taʿmalūna baṣīr.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তিনিই আসমানসমূহ ও পৃথিবী ছয় পর্যায়ে সৃষ্টি করেছেন। তারপর কর্তৃত্বের কেন্দ্রে প্রতিষ্ঠিত হয়েছেন। তিনি জানেন যা পৃথিবীতে প্রবেশ করে এবং যা তা থেকে বের হয়; যা আসমান থেকে অবতীর্ণ হয় এবং যা তাতে আরোহণ করে। আর তোমরা যেখানেই থাকো, তিনি তোমাদের সঙ্গে আছেন। তোমরা যা করো, আল্লাহ তা প্রত্যক্ষভাবে অবগত।”
  </blockquote>
</div>

<div class="p-4 rounded-xl bg-muted/40 border border-border text-sm font-sans leading-relaxed">
  <p class="font-semibold text-foreground mb-1">
    লক্ষ করুন, একই আয়াতের মধ্যে ধারাবাহিক ব্যাকরণিক রূপান্তর:
  </p>
  <p class="font-mono text-primary text-base">
    هُوَ (হুয়া) → يَعْلَمُ (ইয়া‘লামু) → وَهُوَ (ওয়া হুয়া) → وَاللَّهُ (ওয়াল্লাহু)
  </p>
  <p class="text-muted-foreground text-xs sm:text-sm mt-2 font-serif">
    অর্থাৎ এখানে “তিনি” (তৃতীয় পুরুষ সর্বনাম) এবং “আল্লাহ” (কর্তা বিশেষ্য) উভয় কাঠামোই নিখুঁত শৃঙ্খলায় এসেছে।
  </p>
</div>

<!-- Section 4: এটা কি ইলতিফাত? -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    এটা কি ইলতিফাত (الالتفات)?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আরবি অলংকারশাস্ত্রে (বালাগাত) <strong class="font-arabic text-lg text-primary">الالتفات</strong> (আল-ইলতিফাত) অত্যন্ত তাৎপর্যপূর্ণ একটি পরিভাষা। এর মূল ধারণা হলো বক্তব্যের ব্যাকরণিক পুরুষ (Grammatical Person) বা সম্বোধনের ধরন পরিবর্তন করা। যেমন: প্রথম পুরুষ থেকে দ্বিতীয় পুরুষ, দ্বিতীয় থেকে তৃতীয়, অথবা তৃতীয় থেকে প্রথম পুরুষে রূপান্তর।
</p>

<!-- Root Card: Lam-Fa-Ta -->
<div class="my-6 p-6 rounded-2xl border-2 border-primary/25 bg-card shadow-xs space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
        শব্দমূল বিশ্লেষণ (Root Analysis)
      </span>
      <span class="font-mono text-xs text-muted-foreground">ইলতিফাত • Iltifāt</span>
    </div>
    <span class="font-arabic text-2xl font-bold text-primary tracking-widest" dir="rtl">ل - ف - ت</span>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">মূল ব্যঞ্জনধ্বনি:</strong> <em>লাম - ফা - তা (lām - fā - tā)</em>
    </div>
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
      <strong class="text-foreground">ধাতব আদি অর্থ:</strong> ফিরে তাকানো, দৃষ্টি ঘোরানো, মনোযোগ অন্যদিকে ফেরানো
    </div>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে এই শৈলীর চমৎকার দৃষ্টান্ত বিদ্যমান। উদাহরণস্বরূপ, সূরা আল-ফাতিহায় শুরুতে তৃতীয় পুরুষ:
</p>

<div class="my-4 p-4 rounded-xl bg-card border border-border space-y-2">
  <p class="text-right font-arabic text-xl text-foreground" dir="rtl">
    الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝
  </p>
  <p class="text-xs sm:text-sm font-sans text-muted-foreground">
    <em>Al-ḥamdu lillāhi rabbil-ʿālamīn</em> — “সমস্ত প্রশংসা আল্লাহর জন্য, যিনি সমস্ত জগতের প্রতিপালক।” (তৃতীয় পুরুষ কাঠামো)
  </p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এরপর মুহূর্তের মধ্যে সরাসরি দ্বিতীয় পুরুষে রূপান্তর:
</p>

<div class="my-4 p-4 rounded-xl bg-card border border-border space-y-2">
  <p class="text-right font-arabic text-xl text-primary font-bold" dir="rtl">
    إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝
  </p>
  <p class="text-xs sm:text-sm font-sans text-muted-foreground">
    <em>Iyyāka naʿbudu wa-iyyāka nastaʿīn</em> — “আমরা কেবল তোমারই প্রতি দায়িত্বশীল হই এবং কেবল তোমারই সাহায্য চাই।” (সরাসরি দ্বিতীয় পুরুষ)
  </p>
</div>

<div class="p-4 rounded-xl bg-muted/40 border border-border text-sm font-sans leading-relaxed">
  <p>
    এখানে তৃতীয় পুরুষ <strong class="font-arabic text-base">اللَّهِ</strong> (আল্লাহ) থেকে সরাসরি দ্বিতীয় পুরুষ <strong class="font-arabic text-base text-primary">إِيَّاكَ</strong> (ইয়্যাকা = তোমাকেই)-তে পরিবর্তন ঘটেছে। এটি ইলতিফাতের একটি ধ্রুপদী উদাহরণ।
  </p>
  <p class="mt-2 text-foreground/90 font-serif">
    তবে এখান থেকে একতরফা সিদ্ধান্ত টানা যাবে না যে <em>প্রতিবার “আল্লাহ” বা “তিনি” ব্যবহারের উদ্দেশ্য পাঠকের মস্তিষ্কে কেবল মনস্তাত্ত্বিক ঝাঁকুনি তৈরি করা।</em> এটি একটি সম্ভাব্য সাহিত্যিক ব্যাখ্যা হতে পারে, কিন্তু কুরআন নিজে এমন কোনো একক কারণ নির্ধারণ করে দেয়নি।
  </p>
</div>

<!-- Section 5: তৃতীয় পুরুষে নিজের নাম ব্যবহার -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    তৃতীয় পুরুষে নিজের নাম ব্যবহার: একটি গুরুত্বপূর্ণ পার্থক্য
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আরেকটি গভীর পর্যবেক্ষণ খেয়াল করা প্রয়োজন। আল্লাহ যখন ঘোষণা করেন:
</p>

<div class="my-3 p-4 rounded-xl bg-card border border-border text-center">
  <span class="font-arabic text-2xl font-bold text-primary" dir="rtl">إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ</span>
  <div class="text-xs sm:text-sm font-sans text-muted-foreground mt-1"><em>Inna Allāha ghafūrun raḥīm</em></div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  তখন এখানে শুধুই “তিনি” বলা হয়নি, বরং <strong>আল্লাহ</strong> নামটি সরাসরি এসেছে। যেমন:
</p>

<!-- Ayah 7:153 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:১৫৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">গুণবাচক কাঠামো • إِنَّ رَبَّكَ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَالَّذِينَ عَمِلُوا السَّيِّئَاتِ ثُمَّ تَابُوا مِن بَعْدِهَا وَآمَنُوا إِنَّ رَبَّكَ مِن بَعْدِهَا لَغَفُورٌ رَّحِيمٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Walladhīna ʿamilū as-sayyi’āti thumma tābū min baʿdihā wa-āmanū inna rabbaka min baʿdihā laghafūrun raḥīm.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আর যারা মন্দ কাজ করার পর তার পরবর্তী সময়ে প্রত্যাবর্তন করে এবং আস্থাবান হয়, নিশ্চয়ই তোমার রব তার পরেও অবশ্যই ক্ষমাশীল, দয়াময়।”
  </blockquote>
</div>

<div class="p-4 rounded-xl bg-muted/40 border border-border text-sm font-sans space-y-2">
  <p class="font-semibold text-foreground">এখানে সূক্ষ্ম রূপান্তরটি দেখুন:</p>
  <ul class="space-y-1 text-foreground/90">
    <li>• <strong class="font-arabic text-base text-primary">رَبَّكَ</strong> (রব্বাকা) = তোমার রব</li>
    <li>• <strong class="font-arabic text-base text-primary">لَغَفُورٌ</strong> (লাগাফূর) = অবশ্যই অতিশয় ক্ষমাশীল</li>
    <li>• <strong class="font-arabic text-base text-primary">رَحِيمٌ</strong> (রহীম) = অবিরাম দয়াময়</li>
  </ul>
  <p class="font-serif pt-1 text-muted-foreground">
    অর্থাৎ ক্ষমার বিষয়টি কেবল ব্যক্তিগত “আমি তোমাকে ক্ষমা করব” কাঠামোতে না এসে <strong>رَبّ</strong> (রব) এবং <strong>غَفُور</strong> (গাফূর) ও <strong>رَحِيم</strong> (রহীম)-এর মতো গভীর অর্থবাহী গুণবাচক রূপের মাধ্যমে প্রকাশিত হয়েছে।
  </p>
</div>

<!-- Section 6: “গাফূর” ও “রহীম” শুধু অলংকার নয় -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    “গাফূর” ও “রহীম” শুধু অলংকার নয়
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এখানে শব্দের রূপমূলতত্ত্ব (Morphology / সরফ) অত্যন্ত গুরুত্বপূর্ণ ভূমিকা পালন করে:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 font-sans">
  <!-- Ghafur Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-2xs space-y-3">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">শব্দমূল ও প্যাটার্ন</span>
      <span class="font-arabic text-2xl font-bold text-primary" dir="rtl">غَفُور</span>
    </div>
    <div class="text-xs sm:text-sm space-y-1">
      <div><strong>মূল ধাতু:</strong> <span class="font-arabic text-base">غ - ف - ر</span> (গা-ফা-রা)</div>
      <div><strong>ধাতব অর্থ:</strong> আচ্ছাদন করা, ঢেকে রাখা, সুরক্ষা দেওয়া।</div>
      <div><strong>ছাঁচ (Pattern):</strong> <span class="font-arabic text-base">فَعُول</span> (ফা‘ঊল)</div>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed font-serif pt-1">
      এই ছাঁচ কোনো গুণের পরম ব্যাপকতা ও প্রবলতা প্রকাশ করে। তাই নিছক “ক্ষমাশীল” বললে শব্দটির ব্যাকরণিক গভীরতা পুরোপুরি ধরা পড়ে না।
    </p>
  </div>

  <!-- Raheem Card -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-2xs space-y-3">
    <div class="flex items-center justify-between border-b border-border/70 pb-2">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">শব্দমূল ও প্যাটার্ন</span>
      <span class="font-arabic text-2xl font-bold text-emerald-600 dark:text-emerald-400" dir="rtl">رَحِيم</span>
    </div>
    <div class="text-xs sm:text-sm space-y-1">
      <div><strong>মূল ধাতু:</strong> <span class="font-arabic text-base">ر - ح - م</span> (রা-হা-মীম)</div>
      <div><strong>সম্পর্কিত পদ:</strong> রাহমাহ (দয়া), রাহমান, রহীম।</div>
      <div><strong>ছাঁচ (Pattern):</strong> <span class="font-arabic text-base">فَعِيل</span> (ফা‘ঈল)</div>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed font-serif pt-1">
      এই ছাঁচ স্থায়ী ও নিরবচ্ছিন্ন দয়া প্রকাশ করে। ফলে আয়াতে যখন <strong class="font-arabic text-sm">لَغَفُورٌ رَّحِيمٌ</strong> আসে, তখন বক্তব্য শুধু ব্যক্তিগত প্রতিশ্রুতি নয়, বরং কার্যের সাথে সংশ্লিষ্ট আল্লাহর নিরবচ্ছিন্ন ক্ষমা ও রহমতের নীতি প্রতিষ্ঠিত হয়।
    </p>
  </div>
</div>

<!-- Section 7: একই বিষয় বিপরীত প্রসঙ্গেও দেখা যায় -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    একই বিষয় বিপরীত প্রসঙ্গেও দেখা যায় (শাস্তি ও সতর্কতা)
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  শুধু ক্ষমার ক্ষেত্রেই নয়, বরং সতর্কবার্তা কিংবা পরিণামগত শাস্তির প্রসঙ্গেও আল্লাহর নাম ও সংশ্লিষ্ট গুণগত বৈশিষ্ট্যের কাঠামো সামনে আনা হয়:
</p>

<!-- Ayah 8:25 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
      📖 সূরা আল-আনফাল (৮:২৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সতর্কবার্তা • شَدِيدُ الْعِقَابِ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَاتَّقُوا فِتْنَةً لَّا تُصِيبَنَّ الَّذِينَ ظَلَمُوا مِنكُمْ خَاصَّةً ۖ وَاعْلَمُوا أَنَّ اللَّهَ شَدِيدُ الْعِقَابِ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wattaqū fitnatan lā tuṣībanna alladhīna ẓalamū minkum khāṣṣah; waʿlamū anna Allāha shadīdu al-ʿiqāb.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমরা এমন এক বিপর্যয় থেকে সতর্ক থাকো, যা তোমাদের মধ্যকার কেবল যারা জুলুম করেছে তাদেরই বিশেষভাবে আক্রান্ত করবে না। আর জেনে রাখো, আল্লাহ শাস্তি প্রয়োগে কঠোর।”
  </blockquote>
</div>

<!-- Root Card: Shadeed and Iqab -->
<div class="my-6 p-6 rounded-2xl border-2 border-primary/25 bg-card shadow-xs space-y-4 font-sans text-sm">
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
      <div class="font-bold text-foreground flex items-center justify-between">
        <span>شَدِيد (শাদীদ)</span>
        <span class="font-arabic text-primary text-lg">ش - د - د</span>
      </div>
      <p class="text-muted-foreground text-xs leading-relaxed">
        মূল ভাব: শক্ত, দৃঢ়, তীব্র ও অটল।
      </p>
    </div>
    <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
      <div class="font-bold text-foreground flex items-center justify-between">
        <span>عِقَاب (ই‘কাব)</span>
        <span class="font-arabic text-primary text-lg">ع - ق - ب</span>
      </div>
      <p class="text-muted-foreground text-xs leading-relaxed">
        মৌলিক অর্থ: কোনো কিছুর পরে আসা বা পরিণামে অনুসরণ করা; কর্মের অনিবার্য ফলাফল বা প্রতিফল।
      </p>
    </div>
  </div>
  <p class="text-muted-foreground text-xs sm:text-sm font-serif pt-1">
    এখানেও ব্যক্তিগত “আমি শাস্তি দেব” বলার বদলে আল্লাহর পবিত্র নাম এবং সংশ্লিষ্ট কার্যকারণগত কঠোর পরিণামের বর্ণনাকে সামনে আনা হয়েছে।
  </p>
</div>

<!-- Section 8: “আল্লাহ” নামটি কেন ব্যবহার করা হয়? -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    “আল্লাহ” নামটি কেন ব্যবহার করা হয়?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  কুরআনে বক্তব্যভেদে কখনো ব্যবহৃত হয় <strong class="font-arabic text-base">أَنَا</strong> (আমি), কখনো <strong class="font-arabic text-base">نَحْنُ</strong> (আমরা), কখনো <strong class="font-arabic text-base">هُوَ</strong> (তিনি), কখনো <strong class="font-arabic text-base">اللَّهُ</strong> (আল্লাহ), আবার কখনো <strong class="font-arabic text-base">رَبُّكَ</strong> (তোমার রব)। এছাড়া সুনির্দিষ্ট গুণাবলী—<strong class="font-arabic text-base">غَفُور</strong>, <strong class="font-arabic text-base">رَحِيم</strong>, <strong class="font-arabic text-base">عَلِيم</strong>, <strong class="font-arabic text-base">حَكِيم</strong>, <strong class="font-arabic text-base">شَدِيدُ الْعِقَاب</strong>।
</p>

<div class="p-5 rounded-2xl bg-card border border-border shadow-xs text-sm sm:text-base font-serif leading-relaxed text-foreground/90 space-y-2">
  <p>
    এই বৈচিত্র্যময় রূপান্তরগুলোকে একটিমাত্র একমুখী মানসিক কারণ দিয়ে সংজ্ঞায়িত করা অসম্ভব।
  </p>
  <p class="font-semibold text-primary">
    বরং প্রতিটি আয়াতের বাক্যরীতি (Syntax) + প্রসঙ্গ (Context) + সুনির্দিষ্ট শব্দ নির্বাচন (Diction)—সবকিছুকে সমন্বিতভাবে দেখতে হবে।
  </p>
</div>

<!-- Section 9: সূরা আল-হাশর ৫৯:১৮-এ একই প্যাটার্ন -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    সূরা আল-হাশর ৫৯:১৮-এ একই প্যাটার্ন
  </h2>
</div>

<!-- Ayah 59:18 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হাশর (৫৯:১৮)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সম্বোধন ও তৃতীয় পুরুষ • اتَّقُوا اللَّهَ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ ۖ وَاتَّقُوا اللَّهَ ۚ إِنَّ اللَّهَ خَبِيرٌ بِمَا تَعْمَلُونَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā ayyuhā alladhīna āmanū ittaqū Allāha waltanẓur nafsun mā qaddamat lighad; wattaqū Allāha; inna Allāha khabīrun bimā taʿmalūn.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে যারা আস্থাবান হয়েছে, তোমরা আল্লাহর প্রতি দায়িত্বশীল হও। প্রত্যেক সত্তা যেন লক্ষ্য করে সে আগামী দিনের জন্য কী অগ্রিম পাঠিয়েছে। আর আল্লাহর প্রতি দায়িত্বশীল হও। নিশ্চয়ই তোমরা যা করো, আল্লাহ সে বিষয়ে সম্যক অবগত।”
  </blockquote>
</div>

<div class="p-4 rounded-xl bg-muted/40 border border-border text-sm font-sans leading-relaxed">
  <p>
    এখানে প্রথমে সরাসরি শ্রোতাকে দায়িত্বশীলতার আদেশ দেওয়া হলো: <strong class="font-arabic text-base text-primary">اتَّقُوا اللَّهَ</strong> (ইত্তাকুল্লাহ = আল্লাহর প্রতি দায়িত্বশীল হও)। এরপরই সমাপ্তি ঘটল তৃতীয় পুরুষ কাঠামোয়: <strong class="font-arabic text-base text-primary">إِنَّ اللَّهَ خَبِيرٌ</strong> (নিশ্চয়ই আল্লাহ অবগত)।
  </p>
</div>

<!-- Section 10: সূরা আল-বাকারা ২:২৭৮-এও একই রীতি -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১০</span>
    সূরা আল-বাকারা ২:২৭৮-২৭৯-এও একই রীতি
  </h2>
</div>

<!-- Ayah 2:278 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:২৭৮)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আইন ও ঘোষণা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِن كُنتُم مُّؤْمِنِينَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā ayyuhā alladhīna āmanū ittaqū Allāha wa-dharū mā baqiya mina ar-ribā in kuntum mu’minīn.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে যারা আস্থাবান হয়েছে, তোমরা আল্লাহর প্রতি দায়িত্বশীল হও এবং সুদের যা অবশিষ্ট আছে তা ছেড়ে দাও, যদি তোমরা আস্থাবান হয়ে থাকো।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে আল্লাহ নিজেকে “আমি” বলেননি, বরং <strong class="font-arabic text-base">اللَّهَ</strong> নামটি সরাসরি ব্যবহৃত হয়েছে। কিন্তু এর ঠিক পরের আয়াতেই:
</p>

<!-- Ayah 2:279 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
      📖 সূরা আল-বাকারা (২:২৭৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">সার্বভৌম ঘোষণা • مِنَ اللَّهِ وَرَسُولِهِ</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    فَإِن لَّمْ تَفْعَلُوا فَأْذَنُوا بِحَرْبٍ مِّنَ اللَّهِ وَرَسُولِهِ ۖ وَإِن تُبْتُمْ فَلَكُمْ رُءُوسُ أَمْوَالِكُمْ لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Fa-in lam tafʿalū fa’dhanū biḥarbin mina Allāhi wa-rasūlih; wa-in tubtum falakum ru’ūsu amwālikum lā taẓlimūna wa-lā tuẓlamūn.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমরা যদি তা না করো, তবে আল্লাহ ও তাঁর রাসূলের পক্ষ থেকে যুদ্ধের ঘোষণা সম্পর্কে অবগত হও। আর যদি তোমরা ফিরে আসো, তবে তোমাদের মূলধন তোমাদেরই; তোমরা জুলুম করবে না এবং তোমাদের ওপরও জুলুম করা হবে না।”
  </blockquote>
</div>

<div class="p-4 rounded-xl bg-muted/40 border border-border text-sm font-sans leading-relaxed">
  <p>
    এখানে <strong class="font-arabic text-base text-primary">مِنَ اللَّهِ وَرَسُولِهِ</strong> এসেছে। বক্তব্যের কাঠামোগত এই পরিবর্তন আইন প্রণয়ন ও বিধান বাস্তবায়নের প্রাতিষ্ঠানিক রূপ নির্দেশ করে।
  </p>
</div>

<!-- Section 11: সূরা আল-হুজুরাত ৪৯:১৪-এ “আল্লাহ” ও “রাসূল” -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১১</span>
    সূরা আল-হুজুরাত ৪৯:১৪-এ “আল্লাহ” ও “রাসূল”
  </h2>
</div>

<!-- Ayah 49:14 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হুজুরাত (৪৯:১৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">আনুগত্য ও ক্ষমা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قَالَتِ الْأَعْرَابُ آمَنَّا ۖ قُل لَّمْ تُؤْمِنُوا وَلَٰكِن قُولُوا أَسْلَمْنَا وَلَمَّا يَدْخُلِ الْإِيمَانُ فِي قُلُوبِكُمْ ۖ وَإِن تُطِيعُوا اللَّهَ وَرَسُولَهُ لَا يَلِتْكُم مِّنْ أَعْمَالِكُمْ شَيْئًا ۚ إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qālati al-aʿrābu āmannā; qul lam tu’minū wa-lākin قūlū aslamnā wa-lammā yadkhuli al-īmānu fī qulūbikum; wa-in tuṭīʿū Allāha wa-rasūlahu lā yalitkum min aʿmālikum shay’an; inna Allāha ghafūrun raḥīm.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “মরুবাসীরা বলল, ‘আমরা আস্থা স্থাপন করেছি।’ বলো, ‘তোমরা আস্থা স্থাপন করোনি; বরং বলো, আমরা আত্মসমর্পণ করেছি।’ কারণ এখনো আস্থা তোমাদের অন্তরে প্রবেশ করেনি। আর তোমরা যদি আল্লাহ ও তাঁর রাসূলের প্রতি আনুগত্য করো, তবে তিনি তোমাদের কর্মের কোনো কিছুই কমিয়ে দেবেন না। নিশ্চয়ই আল্লাহ ক্ষমাশীল, দয়াময়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে বিশেষভাবে লক্ষণীয়—একই প্রসঙ্গে <strong class="font-arabic text-base">اللَّهَ</strong> নামটি বিভিন্ন ব্যাকরণিক অবস্থানে এসেছে এবং পরিশেষে <strong class="font-arabic text-base text-primary">إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ</strong> কাঠামোয় আল্লাহর নামের সঙ্গে পরম গুণাবলি সংযুক্ত হয়েছে।
</p>

<!-- Section 12: তাহলে কি “তিনি” ব্যবহারের উদ্দেশ্য মস্তিষ্কে ধাক্কা দেওয়া? -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১২</span>
    তাহলে কি “তিনি” ব্যবহারের উদ্দেশ্য পাঠকের মস্তিষ্কে ধাক্কা দেওয়া?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  এটি একটি <strong>সম্ভাব্য সাহিত্যিক ব্যাখ্যা</strong>, কিন্তু কুরআনিকভাবে কোনো নিশ্চিত বা ঘোষিত সিদ্ধান্ত নয়। ইলতিফাত সত্যিই পাঠের গতি ও দৃষ্টিকোণ পরিবর্তন করে, ফলে পাঠকের চিন্তাশক্তি নতুনভাবে জাগ্রত হতে পারে। কিন্তু “আল্লাহ মানুষের ব্রেইনের একঘেয়েমি ভাঙার জন্য থার্ড পারসন ব্যবহার করেছেন”—এমন কোনো যান্ত্রিক বক্তব্য কুরআনে নেই।
</p>

<div class="my-6 p-6 rounded-2xl border border-border bg-muted/30 space-y-3 font-sans text-sm">
  <div class="font-bold text-foreground text-base border-b border-border pb-2">
    ⚖️ গবেষণার বস্তুনিষ্ঠ তিন স্তর:
  </div>
  <div class="space-y-2">
    <div><strong>১. প্রত্যক্ষ পর্যবেক্ষণ:</strong> কুরআনে ব্যাকরণিক পুরুষের (Grammatical Person) রূপান্তর নিয়মিত ঘটে।</div>
    <div><strong>২. সম্ভাব্য প্রভাব:</strong> এই পরিবর্তন বক্তব্যের দৃষ্টিকোণ, জোর, সম্বোধন ও চিন্তার গতিকে সমৃদ্ধ করে।</div>
    <div><strong>৩. যা নিশ্চিতভাবে দাবি করা যায় না:</strong> এর একমাত্র লক্ষ্য ছিল স্নায়বিক মনোযোগ বা ব্রেন স্টিমুলেশন তৈরি করা।</div>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে সূরা আন-নিসার ৮২ নম্বর আয়াতের কেন্দ্রীয় নীতিটি আলোকবর্তিকার মতো কাজ করে:
</p>

<!-- Ayah 4:82 Card -->
<div class="my-6 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      ⚖️ সার্বজনীন কষ্টিপাথর • সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাদাব্বুর ও বৈপরীত্যহীনতা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا ۝
  </p>
  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Afalā yatadabbarūna al-Qur’ān; wa-law kāna min ʿindi ghayri Allāhi lawajadū fīhi ikhtilāfan kathīrā.</em>
  </div>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু অসামঞ্জস্য পেত।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong class="font-arabic text-base text-primary">يَتَدَبَّرُونَ</strong> এসেছে <strong class="font-arabic text-base">د - ب - ر</strong> (দাল-বা-রা) ধাতু থেকে। <strong>তাদাব্বুর (تَدَبُّر)</strong>-এর মৌলিক অর্থের মধ্যে কোনো বিষয়ের পরিণাম, পরবর্তী স্তর এবং অন্তর্নিহিত যোগসূত্র গভীরভাবে অনুসরণ করার ধারণা নিহিত। অতএব সর্বনাম পরিবর্তনও বিচ্ছিন্নভাবে না দেখে কুরআনের সমগ্র ব্যবহারের সাথে মিলিয়ে দেখা আবশ্যক।
</p>

<!-- Section 13: “ব্যক্তিগত আবেগ” বনাম “বিধানের কর্তৃত্ব” কি? -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৩</span>
    সবচেয়ে গুরুত্বপূর্ণ পার্থক্য: “ব্যক্তিগত আবেগ” বনাম “বিধানের কর্তৃত্ব” কি?
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  একটি বহুল প্রচলিত সরলীকরণ হলো—“আমি” যেন কেবল ব্যক্তিগত আবেগের প্রকাশ এবং “আল্লাহ” বা “তিনি” ব্যবহৃত হলে তা কেবল নিরপেক্ষ বা আইনগত কর্তৃত্ব বোঝায়। কিন্তু কুরআনের সামগ্রিক ব্যবহারের আলোকে এই সরল দ্বৈততা সম্পূর্ণ গ্রহণযোগ্য নয়।
</p>

<div class="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-3 font-serif leading-relaxed text-foreground/90">
  <p>
    কারণ, আল্লাহ <strong>“আমি”</strong> (أَنَا) রূপেও মহাশক্তিশালী ও চূড়ান্ত কর্তৃত্বপূর্ণ ঘোষণা দিয়েছেন: <strong class="font-arabic text-base text-primary">إِنَّنِي أَنَا اللَّهُ</strong> (“নিশ্চয়ই আমিই আল্লাহ”)। আবার তৃতীয় পুরুষে <strong>اللَّهُ</strong> ব্যবহার করেও দয়া, ক্ষমা, করুণা, সৃষ্টি, নৈকট্য ইত্যাদি বিভিন্ন প্রসঙ্গ তুলে ধরেছেন।
  </p>
  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-medium">
    💡 <strong>অধিক নিরাপদ ও ভারসাম্যপূর্ণ পর্যবেক্ষণ:</strong><br />
    কুরআনে ব্যাকরণিক পুরুষের পরিবর্তন বক্তব্যের দৃষ্টিকোণকে (Perspective) রূপান্তর করে; আর আল্লাহর নাম বা নির্দিষ্ট গুণবাচক পদের ব্যবহারের ফলে বক্তব্যের সাথে সেই নামের সুনির্দিষ্ট অর্থগত ও প্রায়োগিক সম্পর্ক সামনে চলে আসে।
  </blockquote>
</div>

<!-- Section 14: নামের পরিবর্তে গুণ সামনে আসার কুরআনিক শক্তি -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৪</span>
    নামের পরিবর্তে গুণ সামনে আসার কুরআনিক শক্তি
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  ধরা যাক কোনো প্রসঙ্গে বলা হলো: <strong class="font-arabic text-xl text-primary">إِنَّ اللَّهَ عَلِيمٌ حَكِيمٌ</strong> (<em>নিশ্চয়ই আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়</em>)। এখানে শুধুই “আল্লাহ জানেন” বলা হয়নি; বরং দুটি অর্থগর্ভ গুণ সামনে আনা হয়েছে:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 font-sans text-sm">
  <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
    <div class="font-bold text-foreground flex items-center justify-between">
      <span>عَلِيم (আলীম)</span>
      <span class="font-arabic text-primary">ع - ل - م</span>
    </div>
    <p class="text-muted-foreground text-xs leading-relaxed">
      জ্ঞান, অসীম জানা ও নিবিড়ভাবে অবগত হওয়া।
    </p>
  </div>
  <div class="p-4 rounded-xl bg-muted/40 border border-border space-y-1">
    <div class="font-bold text-foreground flex items-center justify-between">
      <span>حَكِيم (হাকীম)</span>
      <span class="font-arabic text-primary">ح - ك - م</span>
    </div>
    <p class="text-muted-foreground text-xs leading-relaxed">
      সুবিচার, নিখুঁত নিয়ন্ত্রণ, চূড়ান্ত সিদ্ধান্ত ও অনুপম প্রজ্ঞা।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  একইভাবে কুরআনের বিভিন্ন আয়াতের সমাপ্তিতে ভিন্ন ভিন্ন গুণাবলি আসে:
</p>

<ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-sm my-4">
  <li class="p-3 rounded-xl bg-card border border-border flex items-center justify-between">
    <span><strong class="text-foreground">غَفُورٌ رَّحِيمٌ</strong></span>
    <span class="text-xs text-muted-foreground">ক্ষমা ও রহমতের নীতি</span>
  </li>
  <li class="p-3 rounded-xl bg-card border border-border flex items-center justify-between">
    <span><strong class="text-foreground">سَمِيعٌ عَلِيمٌ</strong></span>
    <span class="text-xs text-muted-foreground">নিখুঁত শ্রবণ ও অখণ্ড জ্ঞান</span>
  </li>
  <li class="p-3 rounded-xl bg-card border border-border flex items-center justify-between">
    <span><strong class="text-foreground">عَزِيزٌ حَكِيمٌ</strong></span>
    <span class="text-xs text-muted-foreground">অপরাজেয় শক্তি ও প্রজ্ঞা</span>
  </li>
  <li class="p-3 rounded-xl bg-card border border-border flex items-center justify-between">
    <span><strong class="text-foreground">شَدِيدُ الْعِقَابِ</strong></span>
    <span class="text-xs text-muted-foreground">শাস্তি ও পরিণামের কঠোরতা</span>
  </li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এভাবে কুরআনের ভাষা শুধু “কে বলছেন” তা জানায় না; বরং <strong>কোন প্রসঙ্গে তাঁর কোন বৈশিষ্ট্য সর্বাধিক প্রাসঙ্গিক</strong>, সেটিও সুনির্দিষ্ট করে দেয়।
</p>

<!-- Section 15: “আল্লাহ” বনাম “তিনি”কে এক করে দেখা যাবে না -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৫</span>
    “আল্লাহ” বনাম “তিনি”কে এক করে দেখা যাবে না
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  আরবি ব্যাকরণের (নাহু) দিক থেকেও একটি মৌলিক কাঠামোগত পার্থক্য রয়েছে:
</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 font-sans">
  <div class="p-5 rounded-2xl bg-card border border-border space-y-2">
    <div class="flex items-center justify-between">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">সর্বনাম (Pronoun)</span>
      <span class="font-arabic text-xl font-bold text-primary" dir="rtl">هُوَ</span>
    </div>
    <h3 class="font-bold text-foreground text-sm sm:text-base">হুয়া (তিনি)</h3>
    <p class="text-xs text-muted-foreground leading-relaxed font-serif">
      তৃতীয় পুরুষ একবচন বিচ্ছিন্ন সর্বনাম (ضمير منفصل)। যেমন: <em>هُوَ الَّذِي خَلَقَ</em> (তিনিই যিনি সৃষ্টি করেছেন)।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-card border border-border space-y-2">
    <div class="flex items-center justify-between">
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">বিশেষ্য / নাম (Noun / Subject)</span>
      <span class="font-arabic text-xl font-bold text-emerald-600 dark:text-emerald-400" dir="rtl">اللَّهُ</span>
    </div>
    <h3 class="font-bold text-foreground text-sm sm:text-base">আল্লাহু (আল্লাহ)</h3>
    <p class="text-xs text-muted-foreground leading-relaxed font-serif">
      সত্তাবাচক মূল নাম এবং বাক্যের স্বয়ংসম্পূর্ণ কর্তা বিশেষ্য। যেমন: <em>وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ</em> (আর তোমরা যা করো, আল্লাহ তা সম্যক প্রত্যক্ষকারী)।
    </p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  দুটোকে বাংলায় অনেক সময় সাধারণভাবে “তিনি” অনুবাদ করা হলেও আরবিতে এগুলো একই ব্যাকরণিক শ্রেণি নয়। এই সূক্ষ্ম পার্থক্য অনুবাদের সময় হারিয়ে গেলে মূল বাণীর ওজন অনেকটাই ফিকে হয়ে যায়।
</p>

<!-- Section 16: কুরআনের ভাষায় একটি গভীর প্যাটার্ন -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১৬</span>
    কুরআনের ভাষায় একটি গভীর সমন্বিত প্যাটার্ন
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 mb-4">
  সবগুলো আয়াতকে একত্রে রাখলে বিষয়টি দিবালোকের মতো স্পষ্ট হয়ে ওঠে। আল্লাহ নিজের পরিচয় ও বিধানকে বিভিন্ন কাঠামোয় প্রকাশ করেন:
</p>

<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 font-sans text-center my-6">
  <div class="p-3 rounded-xl bg-card border border-border">
    <span class="font-arabic text-xl font-bold text-primary block">أَنَا</span>
    <span class="text-xs text-muted-foreground">আমি</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border">
    <span class="font-arabic text-xl font-bold text-primary block">نَحْنُ</span>
    <span class="text-xs text-muted-foreground">আমরা</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border">
    <span class="font-arabic text-xl font-bold text-primary block">هُوَ</span>
    <span class="text-xs text-muted-foreground">তিনি</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border">
    <span class="font-arabic text-xl font-bold text-primary block">اللَّهُ</span>
    <span class="text-xs text-muted-foreground">আল্লাহ</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border">
    <span class="font-arabic text-xl font-bold text-primary block">رَبُّكَ</span>
    <span class="text-xs text-muted-foreground">তোমার রব</span>
  </div>
  <div class="p-3 rounded-xl bg-card border border-border">
    <span class="font-arabic text-lg font-bold text-primary block">أَسْمَاء</span>
    <span class="text-xs text-muted-foreground">গুণবাচক নাম</span>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এগুলো একে অপরের কোনো বৈপরীত্য নয়। বরং বক্তব্যের <strong>Grammatical Perspective (ব্যাকরণিক দৃষ্টিকোণ)</strong> এবং <strong>Semantic Focus (অর্থগত কেন্দ্রবিন্দু)</strong> পরিবর্তিত হচ্ছে।
</p>

<!-- Comparative Table -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/70 px-5 py-3.5 border-b border-border font-semibold text-sm sm:text-base text-foreground flex items-center gap-2">
    <span>📊 সর্বনাম ও ঐশ্বরিক সম্বোধনের তুলনামূলক বিশ্লেষণ সারণী</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border bg-muted/40 font-semibold text-muted-foreground text-xs uppercase">
          <th class="p-3 sm:p-4">সর্বনাম / প্রকাশভঙ্গি</th>
          <th class="p-3 sm:p-4">ব্যাকরণিক শ্রেণি</th>
          <th class="p-3 sm:p-4">দৃষ্টিকোণ (Perspective)</th>
          <th class="p-3 sm:p-4">প্রায়োগিক ও প্রাসঙ্গিক অর্থস্তর</th>
          <th class="p-3 sm:p-4">কুরআনিক দৃষ্টান্ত</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 font-serif">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans text-base">
            আমি (<span class="font-arabic font-bold">أَنَا</span>)
          </td>
          <td class="p-3 sm:p-4 font-sans">১ম পুরুষ একবচন</td>
          <td class="p-3 sm:p-4 font-sans text-foreground/90">প্রত্যক্ষ উপস্থিতি ও সান্নিধ্য</td>
          <td class="p-3 sm:p-4 text-foreground/95">
            একত্ববাদের মূল ঘোষণা, সরাসরি আনুগত্যের দাবি কিংবা বান্দার প্রার্থনায় তাৎক্ষণিক সাড়া।
          </td>
          <td class="p-3 sm:p-4 font-mono text-xs text-muted-foreground">সূরা ত্বা-হা ২০:১৪, আল-বাকারা ২:১৮৬</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans text-base">
            আমরা (<span class="font-arabic font-bold">نَحْنُ</span>)
          </td>
          <td class="p-3 sm:p-4 font-sans">১ম পুরুষ বহুবচন (Plural of Majesty)</td>
          <td class="p-3 sm:p-4 font-sans text-foreground/90">মর্যাদা, সার্বভৌমত্ব ও অখণ্ড ব্যবস্থা</td>
          <td class="p-3 sm:p-4 text-foreground/95">
            ওহী অবতীর্ণকরণ, কিতাব সংরক্ষণ ও মহাজাগতিক সৃষ্টির অলঙ্ঘনীয় ক্ষমতা ও শক্তি প্রদর্শন।
          </td>
          <td class="p-3 sm:p-4 font-mono text-xs text-muted-foreground">সূরা আল-হিজর ১৫:৯, আল-কদর ৯৭:১</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans text-base">
            তিনি (<span class="font-arabic font-bold">هُوَ</span>)
          </td>
          <td class="p-3 sm:p-4 font-sans">৩য় পুরুষ একবচন সর্বনাম</td>
          <td class="p-3 sm:p-4 font-sans text-foreground/90">বস্তুনিষ্ঠ বাস্তবতা ও পর্যবেক্ষণ</td>
          <td class="p-3 sm:p-4 text-foreground/95">
            সৃষ্টিজগতে আল্লাহর নিদর্শন, সার্বভৌম নিয়ম এবং জ্ঞান ও উপস্থিতির সার্বজনীনতা।
          </td>
          <td class="p-3 sm:p-4 font-mono text-xs text-muted-foreground">সূরা আল-হাদীদ ৫৭:৪, আল-ইখলাস ১১২:১</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans text-base">
            আল্লাহ (<span class="font-arabic font-bold">اللَّهُ</span>)
          </td>
          <td class="p-3 sm:p-4 font-sans">স্বয়ংসম্পূর্ণ বিশেষ্য / নাম</td>
          <td class="p-3 sm:p-4 font-sans text-foreground/90">আইনগত ও প্রাতিষ্ঠানিক প্রামাণ্যতা</td>
          <td class="p-3 sm:p-4 text-foreground/95">
            বিধান জারি, সীমারেখা নির্ধারণ এবং চূড়ান্ত সার্বভৌম কর্তৃত্বের সুস্পষ্ট ঘোষণা।
          </td>
          <td class="p-3 sm:p-4 font-mono text-xs text-muted-foreground">সূরা আল-হাশর ৫৯:১৮, আল-বাকারা ২:২৭৮</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-sans text-base">
            রব্বুকা (<span class="font-arabic font-bold">رَبُّكَ</span>)
          </td>
          <td class="p-3 sm:p-4 font-sans">সম্বন্ধযুক্ত বিশেষ্যপদ (মুদাফ)</td>
          <td class="p-3 sm:p-4 font-sans text-foreground/90">প্রতিপালন, স্নেহ ও পথনির্দেশ</td>
          <td class="p-3 sm:p-4 text-foreground/95">
            ব্যক্তিগত তত্ত্বাবধান, আত্মিক বিকাশ এবং বান্দার প্রতি নিরবচ্ছিন্ন করুণার প্রবাহ।
          </td>
          <td class="p-3 sm:p-4 font-mono text-xs text-muted-foreground">সূরা আল-আ‘রাফ ৭:১৫৩, আদ-দুহা ৯৩:৩</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Grand Conclusion Box -->
<div class="my-10 rounded-2xl border-2 border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card p-6 sm:p-8 text-center shadow-sm space-y-4 font-serif">
  <div class="text-3xl">🌟</div>
  <h3 class="text-lg sm:text-xl font-bold text-foreground">
    উপসংহার: ভাষার সচেতন শৃঙ্খলা ও প্রসঙ্গের সার্বভৌমত্ব
  </h3>
  <blockquote class="text-base sm:text-lg text-foreground font-medium leading-relaxed max-w-3xl mx-auto italic">
    “কুরআনে ‘আমি’, ‘আমরা’, ‘তিনি’ এবং ‘আল্লাহ’ ব্যবহারের বিষয়টি শুধু অনুবাদের সমস্যা নয়; এটি কুরআনের ভাষা ও বাক্যগঠনের এক অনন্য অনুপম বৈশিষ্ট্য। এখানে ‘আমি’ থেকে ‘তিনি’-তে রূপান্তর কোনো ব্যাকরণিক বিশৃঙ্খলা নয়, বরং ঐশ্বরিক বাণীর সুনির্দিষ্ট ও সচেতন অর্থস্তর। কোনো একটি খেলো মনস্তাত্ত্বিক তত্ত্ব বা যান্ত্রিক সূত্রের ওপর নির্ভর না করে আমাদের অনুসরণ করতে হবে অখণ্ড ভাষাতাত্ত্বিক ধারা:<br /><br />
    <span class="font-sans font-semibold text-primary not-italic">শব্দ → রুট → সরফ → নাহু → সর্বনামের ধরন → বাক্যের গঠন → প্রসঙ্গ → সমজাতীয় আয়াত → সামগ্রিক কুরআনিক অর্থ।</span><br /><br />
    এই পদ্ধতিতেই ৪:৮২ আয়াতের কষ্টিপাথরে কুরআনের প্রতিটি অক্ষরের অন্তর্নিহিত সামঞ্জস্য ও ঐশী ভারসাম্য প্রস্ফুটিত হয়ে ওঠে।”
  </blockquote>
  <div class="pt-3">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-muted-foreground">
      <span>✍️ লেখক ও গবেষক:</span>
      <strong class="text-foreground">আলম এম.</strong>
    </div>
  </div>
</div>

</div>',
  NULL,
  NULL,
  true,
  '2026-10-02T16:45:00.000Z',
  '2026-10-02T16:45:00.000Z',
  '2026-10-02T16:45:00.000Z',
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1',
  '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  ARRAY['9397b0e6-f196-47a1-80bd-fdfc98f82015', 'e5a19d08-41fb-489d-905e-88c9f52a71b2']::uuid[],
  ARRAY['কুরআনিক', 'গবেষণা', 'সর্বনাম', 'আমি', 'আমরা', 'তিনি', 'আল্লাহ', 'ইলতিফাত', 'ভাষাতত্ত্ব', '৪:৮২', 'আলম এম.']::text[]
) ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  category_id = EXCLUDED.category_id,
  category_ids = EXCLUDED.category_ids,
  tags = EXCLUDED.tags,
  updated_at = EXCLUDED.updated_at;

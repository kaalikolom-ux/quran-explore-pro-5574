import fs from 'fs';
import path from 'path';

const articleId = "a7f92034-4b51-4e76-88c9-56789abcdef0";
const articleSlug = "quranic-language-external-reality-or-inner-mirror";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "কুরআনের ভাষা: বাহ্যিক বাস্তবতা, নাকি অন্তর্জজগতেরও এক আয়না?";
const titleEn = "The Language of the Quran: External Reality or a Mirror of the Inner Realm?";

const excerptBn = "কুরআনের শব্দাবলি কি শুধুই বাহ্যিক ভৌত জগতের বিবরণ, নাকি মানুষের আত্মিক ও মনস্তাত্ত্বিক অন্তর্জজগতেরও এক গভীর আয়না? খালাকা বনাম জা‘আলা, নৈকট্য, ফাসাদ, গায়েব ও তাদাব্বুরের কুরআনিক ভাষাতাত্ত্বিক অনুসন্ধান।";
const excerptEn = "A profound linguistic inquiry by Alam M exploring whether Quranic expressions describe physical external realities or reflect the inner psychological landscape—analyzing Khalaqa vs Ja'ala, Divine proximity, fasad, ghayb, and tadabbur.";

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
  "কুরআনের ভাষা",
  "খলক ও জাল",
  "নৈকট্য",
  "গায়েব",
  "তাদাব্বুর",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআন পাঠ করতে গেলে আমরা এমন বহু শব্দের মুখোমুখি হই, যেগুলোকে সাধারণত একটি নির্দিষ্ট অর্থের মধ্যে সীমাবদ্ধ করে দেখা হয়। আসমান, জমিন, সৃষ্টি, মালাইকা, জান্নাত, জাহান্নাম, শয়তান, অন্তর, নফস, নূর, অন্ধকার কিংবা নৈকট্য—প্রতিটি শব্দেরই কুরআনের ভেতরে নিজস্ব ব্যবহার ও প্রসঙ্গ রয়েছে। কোনো একটি শব্দের অর্থ নির্ধারণের ক্ষেত্রে শুধু প্রচলিত অর্থের ওপর নির্ভর না করে কুরআনে শব্দটি কোথায়, কীভাবে এবং কোন প্রসঙ্গে ব্যবহৃত হয়েছে, সেটি দেখা জরুরি।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কুরআন কেবল কিছু আনুষ্ঠানিক ধর্মীয় অনুশাসনের সমষ্টি নয়; এটি সচেতন সত্তার প্রতি আল্লাহর এক সার্বক্ষণিক আহ্বান। কুরআন নিজেই মানুষকে পর্যবেক্ষণ, চিন্তা ও অন্তর্দৃষ্টির (তাদাব্বুর) নির্দেশ দেয়। কিন্তু মূল প্রশ্ন হলো: কুরআনের এই পরিভাষাগুলো কি কেবল চোখে দেখা বস্তুজগতের রূপরেখা আঁকে, নাকি মানুষের মনস্তাত্ত্বিক, নৈতিক ও আধ্যাত্মিক অন্তর্জগতেরও এক নিখুঁত দর্পণ?
</p>

<div class="p-4 sm:p-5 rounded-xl border border-primary/20 bg-primary/5 my-6">
  <div class="flex items-center gap-2 text-primary font-bold text-sm tracking-wide uppercase mb-1">
    <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
    মূল অন্বেষণ
  </div>
  <p class="text-base font-serif text-foreground/90 leading-relaxed">
    শব্দের আক্ষরিক বাহ্যিক কাঠামো এবং তার অন্তর্নিহিত মনস্তাত্ত্বিক তাৎপর্যের ভারসাম্য কীভাবে রক্ষা করতে হয়—কুরআনিক পরিভাষার বহুস্তরীয় ব্যবহারের আলোকেই এখানে তার ভাষাতাত্ত্বিক ও চিন্তামূলক পর্যালোচনা করা হয়েছে।
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: সৃষ্টি বোঝাতে কুরআনের ভাষা: খালাকা বনাম জা‘আলা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. সৃষ্টি বোঝাতে কুরআনের ভাষা: خَلَقَ (খালাকা) ও جَعَلَ (জা‘আলা)</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আরবি ভাষায় কোনো কিছুকে অস্তিত্বে আনা, সৃষ্টি করা বা রূপান্তরের ধারণা প্রকাশের জন্য একাধিক ক্রিয়ামূলক শব্দ ব্যবহৃত হয়েছে। এর মধ্যে দুটি মৌলিক এবং অতি-ব্যবহৃত শব্দ হলো <strong>خَلَقَ (খালাকা)</strong> এবং <strong>جَعَلَ (জা‘আলা)</strong>। প্রচলিত অনুবাদে প্রায়শ উভয় শব্দকেই নির্বিচারে “সৃষ্টি করেছেন” হিসেবে অনুবাদ করা হয়, যা তাদের মধ্যকার সূক্ষ্ম ও অর্থপূর্ণ ব্যবধানকে আবৃত করে ফেলে।
  </p>

  <!-- Subsection: খালাকা -->
  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <div class="text-xl font-arabic font-bold text-primary">خَلَقَ — খালাকা: পরিমিত গঠন ও রূপদান</div>
      <span class="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: خ ل ق (kha-la-qa)</span>
    </div>
    
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>خ ل ق</strong> ধাতুর মৌলিক ভাষাতাত্ত্বিক তাৎপর্যের সঙ্গে পরিমাপ করা, সুষম অনুপাত নির্ধারণ করা, সুবিন্যস্ত গঠন দেওয়া এবং অস্তিত্বে আনার ধারণা ওতপ্রোতভাবে জড়িত।
    </p>

    <!-- আয়াত কার্ড ৯৬:২ -->
    <div class="p-5 rounded-xl bg-secondary/50 border border-primary/20 space-y-3">
      <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        পবিত্র কুরআন — সূরা আল-‘আলাক (৯৬:২)
      </div>
      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-1">
        خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ
      </p>
      <div class="border-t border-border/80 pt-3 space-y-1">
        <p class="text-sm font-sans text-muted-foreground italic">
          <strong>উচ্চারণ:</strong> Khalaqa al-insāna min ‘alaq.
        </p>
        <p class="text-base font-serif text-foreground leading-relaxed">
          <strong>অনুবাদ:</strong> তিনি মানুষকে সৃষ্টি করেছেন ‘আলাক’ (সংলগ্ন ঝুলন্ত বস্তু) থেকে।
        </p>
      </div>
    </div>

    <!-- ব্যাকরণ ও তাৎপর্য -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
      <div class="p-3 rounded-lg border border-border/60 bg-background/50 text-center">
        <span class="text-xs font-mono text-muted-foreground block uppercase">ক্রিয়া (فعل)</span>
        <span class="font-arabic font-bold text-primary text-base">خَلَقَ</span>
        <span class="text-xs font-serif text-foreground/80 block">অতীতকালীন ক্রিয়া (কর্তা: আল্লাহ)</span>
      </div>
      <div class="p-3 rounded-lg border border-border/60 bg-background/50 text-center">
        <span class="text-xs font-mono text-muted-foreground block uppercase">কর্মপদ (مفعول به)</span>
        <span class="font-arabic font-bold text-primary text-base">الْإِنسَانَ</span>
        <span class="text-xs font-serif text-foreground/80 block">মানুষ (সৃষ্টির বস্তু)</span>
      </div>
      <div class="p-3 rounded-lg border border-border/60 bg-background/50 text-center">
        <span class="text-xs font-mono text-muted-foreground block uppercase">উপাদান (جار ومجرور)</span>
        <span class="font-arabic font-bold text-primary text-base">مِنْ عَلَقٍ</span>
        <span class="text-xs font-serif text-foreground/80 block">পূর্ববর্তী অবস্থা বা উপাদান</span>
      </div>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এই আয়াতটি স্পষ্ট করে যে <strong>خَلَقَ (খালাকা)</strong> কোনো পূর্ববর্তী উপাদান বা ধারাবাহিক জৈবিক অবস্থা থেকে সৃষ্টির প্রসঙ্গে ব্যবহৃত হয়েছে। তবে একই সঙ্গে এটিও মনে রাখা আবশ্যক—এখান থেকে এমন কোনো একপাক্ষিক নিয়ম তৈরি করা যায় না যে <em>খালাকা</em> কেবল পূর্বে বিদ্যমান বস্তু থেকেই সৃষ্টি বোঝাবে। কুরআনের সামগ্রিক ব্যবহারের পরিসর আরও সুবিস্তৃত ও সার্বিক।
    </p>
  </div>

  <!-- Subsection: জা‘আলা -->
  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
      <div class="text-xl font-arabic font-bold text-primary">جَعَلَ — জা‘আলা: সৃষ্টি, স্থাপন ও কার্যকারিতা নির্ধারণ</div>
      <span class="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ج ع ل (ja-‘a-la)</span>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>جَعَلَ</strong>-এর মূল ধাতু <strong>ج ع ل</strong>। এর মৌলিক ব্যবহারের মধ্যে রয়েছে কোনো কিছুকে কোনো অবস্থায় স্থাপন করা, সুনির্দিষ্ট কার্যপ্রণালীতে রূপান্তর করা, কার্যকর ভূমিকা দেওয়া কিংবা কোনো ব্যবস্থায় নির্ধারিত করা।
    </p>

    <!-- আয়াত কার্ড ২৫:৬২ -->
    <div class="p-5 rounded-xl bg-secondary/50 border border-primary/20 space-y-3">
      <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        পবিত্র কুরআন — সূরা আল-ফুরকান (২৫:৬২)
      </div>
      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-1">
        وَهُوَ الَّذِي جَعَلَ اللَّيْلَ وَالنَّهَارَ خِلْفَةً لِّمَنْ أَرَادَ أَن يَذَّكَّرَ أَوْ أَرَادَ شُكُورًا
      </p>
      <div class="border-t border-border/80 pt-3 space-y-1">
        <p class="text-sm font-sans text-muted-foreground italic">
          <strong>উচ্চারণ:</strong> Wa huwa alladhī ja‘ala al-layla wan-nahāra khilfatan liman arāda an yadhdhakkara aw arāda shukūrā.
        </p>
        <p class="text-base font-serif text-foreground leading-relaxed">
          <strong>অনুবাদ:</strong> আর তিনিই রাত ও দিনকে পরস্পরের পরিবর্তনশীল করেছেন, তার জন্য যে স্মরণ করতে চায় অথবা কৃতজ্ঞ হতে চায়।
        </p>
      </div>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানে <strong>جَعَلَ (জা‘আলা)</strong> সরাসরি “শূন্য থেকে সৃষ্টি করা” নয়; বরং রাত ও দিনকে এমন একটি ধারাবাহিক ও ভারসাম্যপূর্ণ আবর্তনশীল ব্যবস্থার মধ্যে স্থাপন করার কথা বলা হয়েছে।
    </p>

    <!-- আয়াত কার্ড ১৫:১৬ -->
    <div class="p-5 rounded-xl bg-secondary/50 border border-primary/20 space-y-3">
      <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        পবিত্র কুরআন — সূরা আল-হিজর (১৫:১৬)
      </div>
      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-1">
        وَلَقَدْ جَعَلْنَا فِي السَّمَاءِ بُرُوجًا وَزَيَّنَّاهَا لِلنَّاظِرِينَ
      </p>
      <div class="border-t border-border/80 pt-3 space-y-1">
        <p class="text-sm font-sans text-muted-foreground italic">
          <strong>উচ্চারণ:</strong> Wa laqad ja‘alnā fī as-samā’i burūjan wa zayyannāhā lin-nāẓirīn.
        </p>
        <p class="text-base font-serif text-foreground leading-relaxed">
          <strong>অনুবাদ:</strong> আর অবশ্যই আমরা আসমানে বুরুজসমূহ স্থাপন করেছি এবং দর্শনকারীদের জন্য তাকে সুশোভিত করেছি।
        </p>
      </div>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানেও <strong>جَعَلْنَا (জা‘আলনা)</strong> অর্থকে শুধু অস্তিত্বহীনতা থেকে অস্তিত্বে আনয়ন হিসেবে সীমাবদ্ধ করার প্রয়োজন নেই। আয়াতের স্পষ্ট বক্তব্য হলো আসমানের মধ্যে <strong>بُرُوجًا (বুরুজসমূহ)</strong> স্থাপন বা একটি সুসংবদ্ধ কাঠামোরূপে নির্ধারণ করা।
    </p>
  </div>

  <!-- তুলনামূলক কলাম গ্রিড -->
  <div class="my-6">
    <h3 class="text-lg font-semibold font-serif text-foreground mb-3">তুলনামূলক পর্যালোচনা: খালাকা বনাম জা‘আলা</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-5 rounded-xl border border-primary/30 bg-primary/5 space-y-2">
        <div class="flex items-center gap-2 text-primary font-bold text-lg font-arabic">
          <span>خَلَقَ (খালাকা)</span>
          <span class="text-xs font-mono font-normal text-muted-foreground">(খ-ল-ক)</span>
        </div>
        <ul class="text-sm sm:text-base font-serif text-foreground/90 space-y-2 list-disc list-inside">
          <li>মৌলিক গঠন, পরিমিত আকার ও রূপদানের উপর জোর দেয়।</li>
          <li>কোনো কিছুকে অস্তিত্বে আনা বা প্রাথমিক উপাদান থেকে রূপায়নের প্রেক্ষাপট নির্দেশ করে।</li>
          <li>সৃষ্টির সত্তাগত ও কাঠামোগত বৈশিষ্ট্যের ভিত্তি তৈরি করে।</li>
        </ul>
      </div>

      <div class="p-5 rounded-xl border border-border/80 bg-secondary/40 space-y-2">
        <div class="flex items-center gap-2 text-foreground font-bold text-lg font-arabic">
          <span>جَعَلَ (জা‘আলা)</span>
          <span class="text-xs font-mono font-normal text-muted-foreground">(জ-ع-ল)</span>
        </div>
        <ul class="text-sm sm:text-base font-serif text-foreground/90 space-y-2 list-disc list-inside">
          <li>অবস্থা, ভূমিকা, উপযোগিতা ও কার্যকারিতা নির্ধারণের উপর জোর দেয়।</li>
          <li>একটি সত্তাকে অন্য ব্যবস্থার সঙ্গে সম্পর্কযুক্ত বা কার্যোপযোগী করায় ব্যবহৃত হয়।</li>
          <li>মহাজাগতিক ও নৈতিক বিধানের পারম্পর্য ও অবস্থান সুনির্দিষ্ট করে।</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="p-4 rounded-xl border-l-4 border-amber-500 bg-amber-500/10">
    <p class="text-base font-serif text-foreground/90 font-medium">
      অতএব, <strong>خَلَقَ (খালাকা)</strong> এবং <strong>جَعَلَ (জা‘আলা)</strong>-কে নির্বিচারে একটি মাত্র বাঁধাধরা সংজ্ঞায় বেঁধে ফেলা কুরআনের সামগ্রিক ও বৈচিত্র্যময় ব্যবহারের সঙ্গে সঙ্গতিপূর্ণ নয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: কুরআনের বাস্তবতা কি শুধু চোখে দেখা জগত? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. কুরআনের বাস্তবতা কি শুধু চোখে দেখা জগত? — গায়েবের বিস্তৃতি</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে এমন বহু বিষয়ের উল্লেখ রয়েছে যেগুলো মানুষের প্রত্যক্ষ ইন্দ্রিয়গ্রাহ্য অভিজ্ঞতার মধ্যে সীমাবদ্ধ নয়। কিন্তু কোনো বিষয় চোখে দেখা যায় না বলেই সেটিকে কেবল রূপক বা কেবল মনের ভেতরের প্রতীকী অবস্থা বলে নির্ধারণ করাও কুরআনের নিজস্ব নীতি থেকে স্বয়ংক্রিয়ভাবে প্রমাণিত হয় না।
  </p>

  <!-- আয়াত কার্ড ২:৩ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-বাকারা (২:৩)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Alladhīna yu’minūna bil-ghayb.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> যারা গায়েবে (অদৃশ্যে) বিশ্বাস করে।
      </p>
    </div>
  </div>

  <!-- ধাতু বিশ্লেষণ -->
  <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: غ ي ب (gha-ya-ba)</span>
      <span class="text-sm font-semibold font-serif text-foreground">الْغَيْبِ (আল-গায়ব)</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এই ধাতুর সঙ্গে যা কিছু মানুষের চাক্ষুষ প্রত্যক্ষতার বাইরে, অপ্রকাশ্য, অনুপস্থিত বা ইন্দ্রিয়ের নাগালের বাইরে থাকে—তার ধারণা সম্পর্কিত। অতএব, কুরআনের দৃষ্টিতে বাস্তবতার পরিধি কেবল মানবচক্ষুর দৃশ্যমানতার মধ্যে সীমাবদ্ধ নয়।
    </p>
  </div>

  <div class="p-5 rounded-2xl border-l-4 border-primary bg-primary/5 space-y-2">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      তবে এর বিপরীত প্রান্তিকতাও সমান বিভ্রান্তিকর:
    </p>
    <p class="text-base font-serif leading-relaxed text-foreground/90">
      এর অর্থ এই নয় যে কুরআনে উল্লিখিত প্রত্যেকটি অদৃশ্য বিষয়কে মানুষের অন্তর্জগতের কোনো প্রতীক হিসেবেই জোরপূর্বক ব্যাখ্যা করতে হবে। কোনো শব্দের এমন বিমূর্ত অর্থ নির্ধারণ করতে হলে কুরআনের সামগ্রিক ব্যবহারের অভ্যন্তরীণ সাক্ষ্য থাকতে হবে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: আল্লাহর নৈকট্য: দূরত্বের মাপ নয় -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. আল্লাহর নৈকট্য: দূরত্বের মাপ নয়</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে আল্লাহর নৈকট্য বর্ণনায় যে অনন্য রূপক ব্যবহৃত হয়েছে, তা মানুষের অস্তিত্বের বাহ্যিক অঙ্গসংস্থান ও অভ্যন্তরীণ ভাবনার মেলবন্ধনকে স্পষ্ট করে।
  </p>

  <!-- আয়াত কার্ড ৫০:১৬ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা ক্বাফ (৫০:১৬)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa laqad khalaqnā al-insāna wa na‘lamu mā tuwaswisu bihi nafsuhu wa naḥnu aqrabu ilayhi min ḥabli al-warīd.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> আর অবশ্যই আমরা মানুষকে সৃষ্টি করেছি এবং তার নফস তাকে যে কুমন্ত্রণা দেয় তা আমরা জানি; আর আমরা তার প্রতি তার শিরার চেয়েও অধিক নিকটবর্তী।
      </p>
    </div>
  </div>

  <!-- শব্দতাত্ত্বিক বিশ্লেষণ গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
    <div class="p-4 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <span class="text-xs font-mono font-bold text-primary uppercase">أَقْرَبُ — ধাতু: ق ر ب (qa-ra-ba)</span>
      <p class="text-lg font-serif font-bold text-foreground">নৈকট্য ও সান্নিধ্য</p>
      <p class="text-sm font-serif text-muted-foreground leading-relaxed">
        দূরত্বের সংকোচন, পরম সান্নিধ্য এবং অবিচ্ছেদ্য সংযোগের ধারণা।
      </p>
    </div>

    <div class="p-4 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <span class="text-xs font-mono font-bold text-primary uppercase">حَبْلِ الْوَرِيدِ — হাবলিল-ওয়ারীদ</span>
      <p class="text-lg font-serif font-bold text-foreground">গ্রীবাস্থ জীবনরক্তের শিরা</p>
      <p class="text-sm font-serif text-muted-foreground leading-relaxed">
        মানুষের দৈহিক অস্তিত্বের সবচেয়ে সংবেদনশীল শিরা, যার বিচ্ছিন্নতা মানুষের তাৎক্ষণিক মৃত্যু ঘটায়।
      </p>
    </div>
  </div>

  <!-- আয়াতটির গভীর সমন্বয় -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card/70 border border-border/80 space-y-4">
    <h3 class="text-lg font-bold font-serif text-primary">আয়াতটির অভ্যন্তরীণ সমন্বয় ও সুর:</h3>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      আল্লাহর নৈকট্যের কথা বলার অব্যবহিত পূর্বেই বলা হয়েছে:
    </p>
    <div class="p-3 rounded-lg bg-background text-center font-arabic text-xl text-primary font-bold">
      وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ
    </div>
    <p class="text-center text-sm font-serif text-muted-foreground italic">
      “তার নফস তাকে যে কুমন্ত্রণা দেয়, আমরা তা জানি।”
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      অর্থাৎ আয়াতটি মানুষের অন্তর্গত মনস্তাত্ত্বিক অবস্থা, গোপন আবেগ ও ভাবনার প্রতি আল্লাহর নিখুঁত জ্ঞানের প্রসঙ্গের ভেতরেই তাঁর এই পরম নৈকট্যের কথা ঘোষণা করছে।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium border-t border-border/60 pt-3">
      এখানে নৈকট্যকে কেবল বাহ্যিক স্থানগত বা ভৌগোলিক দূরত্ব হিসেবে পাঠ করা কুরআনের গভীর আধ্যাত্মিক ও জ্ঞানতাত্ত্বিক বক্তব্যকে চরমভাবে সংকুচিত করে দেয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: ‘জমিনে ফাসাদ’ বলতে কী বোঝায়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. ‘জমিনে ফাসাদ’ বলতে কী বোঝায়?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা আল-বাকারার শুরুতেই মুনাফিক চরিত্রের স্বরূপ উন্মোচন করতে গিয়ে যে দ্বৈত পরিভাষা ব্যবহার করা হয়েছে, তা নৈতিক ও সামাজিক বাস্তবতার ভারসাম্যকে নির্দেশ করে:
  </p>

  <!-- আয়াত কার্ড ২:১১-১২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-5 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-বাকারা (২:১১–১২)
    </div>
    
    <div class="space-y-2">
      <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
        وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ
      </p>
      <p class="text-sm font-sans text-muted-foreground italic">
        <strong>উচ্চারণ:</strong> Wa idhā qīla lahum lā tufsidū fī al-arḍi qālū innamā naḥnu muṣliḥūn.
      </p>
      <p class="text-base font-serif text-foreground leading-relaxed">
        <strong>অনুবাদ:</strong> আর যখন তাদের বলা হয়, “তোমরা জমিনে ফাসাদ সৃষ্টি করো না”, তারা বলে, “আমরা তো কেবল সংশোধনকারী।”
      </p>
    </div>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
        أَلَا إِنَّهُمْ هُمُ الْمُفْسِدُونَ وَلَٰكِن لَّا يَشْعُرُونَ
      </p>
      <p class="text-sm font-sans text-muted-foreground italic">
        <strong>উচ্চারণ:</strong> Alā innahum humu al-mufsidūna wa lākin lā yash‘urūn.
      </p>
      <p class="text-base font-serif text-foreground leading-relaxed">
        <strong>অনুবাদ:</strong> সাবধান, তারাই ফাসাদ সৃষ্টিকারী; কিন্তু তারা উপলব্ধি করে না।
      </p>
    </div>
  </div>

  <!-- বিপরীতধর্মী শব্দের গ্রিড -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-xl border border-red-500/30 bg-red-500/5 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-lg font-arabic font-bold text-red-600 dark:text-red-400">تُفْسِدُوا — الْمُفْسِدُونَ</span>
        <span class="text-xs font-mono px-2 py-0.5 rounded bg-red-500/10 text-red-600 dark:text-red-400 font-bold">ف س د</span>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>ফাসাদ (فساد):</strong> বিনষ্ট হওয়া, ভারসাম্যের অপমৃত্যু, বিকৃত হওয়া, প্রাতিষ্ঠানিক ও সামাজিক শৃঙ্খলা চূর্ণ করা। এটি কেবল তরবারি চালিয়ে যুদ্ধ বা ভৌত অবকাঠামো ধ্বংসের মধ্যে সীমাবদ্ধ নয়।
      </p>
    </div>

    <div class="p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-lg font-arabic font-bold text-emerald-600 dark:text-emerald-400">مُصْلِحُونَ — ইসলাহ</span>
        <span class="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">ص ل ح</span>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>ইসলাহ (إصلاح):</strong> সংশোধন, সঠিকতা, ন্যায়সঙ্গত শৃঙ্খলা পুনঃস্থাপন ও ভারসাম্যের সুরক্ষা।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে <strong>الْمُفْسِدُونَ (আল-মুফসিদূন)</strong> এবং <strong>مُصْلِحُونَ (মুসলিহূন)</strong> পরস্পরের বিপরীতে দাঁড়িয়ে আছে। আয়াতের মূল সতর্কবাণী নিহিত রয়েছে <strong>لَّا يَشْعُرُونَ</strong> (“তারা উপলব্ধি করে না”) বাক্যাংশের ভেতর।
  </p>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-primary bg-primary/5">
    <p class="text-base font-serif leading-relaxed text-foreground/90">
      সুতরাং <strong>فَسَاد (ফাসাদ)</strong> যেমন শুধু অস্ত্র হাতে দৃশ্যমান রক্তপাত নয়, তেমনি একে শুধুমাত্র “নিজের মনের অভ্যন্তরীণ ফাসাদ” হিসেবে সংকুচিত করে সামাজিক বা বস্তুগত বাস্তবতাকে অবহেলা করারও সুযোগ নেই। কুরআনে এর ব্যবহার প্রেক্ষাপটভেদে দৃশ্যমান অন্যায় ও অন্তর্গত কপটতা—উভয় রূপকেই উন্মোচিত করে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: ‘মসজিদুল হারাম’-এর প্রসঙ্গ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. ‘মসজিদুল হারাম’-এর প্রসঙ্গ: ভৌগোলিক আদেশ ও আধ্যাত্মিক পবিত্রতা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা আত-তাওবায় একটি স্পষ্ট ঐতিহাসিক ও ভৌগোলিক অনুশাসন বর্ণিত হয়েছে:
  </p>

  <!-- আয়াত কার্ড ৯:২৮ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আত-তাওবা (৯:২৮)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِنَّمَا الْمُشْرِكُونَ نَجَسٌ فَلَا يَقْرَبُوا الْمَسْجِدَ الْحَرَامَ بَعْدَ عَامِهِمْ هَٰذَا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Innamā al-mushrikūna najasun fa-lā yaqrabū al-masjida al-ḥarāma ba‘da ‘āmihim hādhā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> মুশরিকরা অপবিত্র; অতএব এই বছরের পর তারা যেন মসজিদুল হারামের নিকটবর্তী না হয়।
      </p>
    </div>
  </div>

  <!-- ৩টি মূল ধাতুর গভীর বিশ্লেষণ গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 text-center space-y-2">
      <span class="text-xs font-mono font-bold text-primary uppercase block">১. يَقْرَبُوا</span>
      <span class="text-xs font-mono text-muted-foreground">ধাতু: ق ر ب</span>
      <p class="text-sm font-serif text-foreground/90">ভৌগোলিক সীমানায় নৈকট্য বা পদার্পণ না করার নির্দেশ।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 text-center space-y-2">
      <span class="text-xs font-mono font-bold text-primary uppercase block">২. الْمَسْجِدِ</span>
      <span class="text-xs font-mono text-muted-foreground">ধাতু: س ج د</span>
      <p class="text-sm font-serif text-foreground/90">সিজদা, বিনম্র প্রণিপাত ও সত্তার নিঃশর্ত আত্মসমর্পণের স্থান।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 text-center space-y-2">
      <span class="text-xs font-mono font-bold text-primary uppercase block">৩. الْحَرَام</span>
      <span class="text-xs font-mono text-muted-foreground">ধাতু: ح ر م</span>
      <p class="text-sm font-serif text-foreground/90">মর্যাদাপ্রাপ্ত, সুরক্ষিত, অলঙ্ঘনীয় ও পবিত্র ঘোষিত পরিমণ্ডল।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতটি স্পষ্টভাবে একটি বাহ্যিক ভৌগোলিক অবস্থানের প্রশাসনিক ও ধর্মীয় বিধান বহন করে। একই সঙ্গে <strong>مُشْرِكُونَ (মুশরিকূন)</strong>, <strong>نَجَس (নাজাস)</strong> এবং <strong>الْمَسْجِدِ الْحَرَام (আল-মাসজিদিল-হারাম)</strong>-এর পারস্পরিক সম্পর্ক আয়াতের সুদৃঢ় নৈতিক ও আইনগত দিক বিনির্মাণ করে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    তাই এই আয়াতকে কেবল একটি অন্তর্জাগতিক রূপক বানিয়ে ভৌগোলিক আদেশকে গৌণ করার কোনো সুযোগ নেই; এর প্রত্যক্ষ বাহ্যিক বাস্তবতাকে পূর্ণ মর্যাদায় বিবেচনায় রেখেই তার আধ্যাত্মিক ব্যঞ্জনা উপলব্ধি করতে হয়।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: ‘তিন’ ও ‘যাইতুন’: শব্দের আক্ষরিকতার বাইরে কি আরও কিছু আছে? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. ‘তিন’ ও ‘যাইতুন’: শব্দের আক্ষরিকতার বাইরে কি আরও কিছু আছে?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা আত-তীনের প্রারম্ভে একটি অনন্য শপথের অবতারণা করা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ৯৫:১-২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আত-তীন (৯৫:১–২)
    </div>
    
    <div class="space-y-3">
      <div>
        <p class="text-2xl font-arabic text-right leading-loose text-foreground font-medium">
          وَالتِّينِ وَالزَّيْتُونِ
        </p>
        <p class="text-sm font-sans text-muted-foreground italic">
          <strong>উচ্চারণ:</strong> Wat-tīni waz-zaytūn.
        </p>
        <p class="text-base font-serif text-foreground">
          <strong>অনুবাদ:</strong> শপথ ডুমুরের (তীন) এবং জলপাইয়ের (যাইতুন)।
        </p>
      </div>

      <div class="border-t border-border/60 pt-3">
        <p class="text-2xl font-arabic text-right leading-loose text-foreground font-medium">
          وَطُورِ سِينِينَ
        </p>
        <p class="text-sm font-sans text-muted-foreground italic">
          <strong>উচ্চারণ:</strong> Wa ṭūri sīnīn.
        </p>
        <p class="text-base font-serif text-foreground">
          <strong>অনুবাদ:</strong> এবং সিনীন পর্বতের।
        </p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে কুরআন <strong>التِّين (আত-তীন)</strong> এবং <strong>الزَّيْتُون (আয-যাইতুন)</strong> শব্দ ব্যবহার করেছে। উভয়ই চেনা উদ্ভিদ ও সুপরিচিত ফলের নাম। কিন্তু সঙ্গে সঙ্গে যুক্ত হয়েছে <strong>طُورِ سِينِينَ (তূর সিনীন)</strong>—যা সরাসরি মুসা (আ.)-এর ওহীপ্রাপ্তির ঐতিহাসিক পাহাড়ি উপত্যকাকে নির্দেশ করে।
  </p>

  <div class="p-5 rounded-2xl border-l-4 border-amber-500 bg-amber-500/10 space-y-3">
    <h3 class="text-base font-bold font-serif text-foreground">পদ্ধতিগত ভারসাম্য: আক্ষরিকতা ও প্রতীকের দ্বন্দ্ব</h3>
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
      কুরআনে এগুলোর প্রতীকী তাৎপর্য (যেমন বিশেষ অঞ্চলের নবুওয়াতী ধারাবাহিকতা বা পুষ্টিকর আশীর্বাদ) আছে কি না, তা নিয়ে চিন্তা করা সম্পূর্ণ বৈধ ও যৌক্তিক। কিন্তু কেবল শপথের উপস্থিতি থেকেই নিশ্চিত কোনো গোপন রূপককে চূড়ান্ত অর্থ হিসেবে ঘোষণা করা সমীচীন নয়।
    </p>
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
      কুরআনের বক্তব্যের একটি প্রধান নীতি হলো: আক্ষরিক অর্থ এবং গভীর অন্তর্নিহিত ব্যঞ্জনা সব সময় একই কাঠামোর অধীন হয় না। কোনো শব্দের অতিরিক্ত তাৎপর্য নির্ধারণ করতে হলে সংশ্লিষ্ট অন্যান্য কুরআনিক আয়াতের পারস্পরিক সম্পর্ক (তাফসীরুল কুরআন বিল কুরআন) প্রমাণ হিসেবে থাকা আবশ্যক।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: কুরআনের ভাষা কি সম্পূর্ণ আক্ষরিক? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭. কুরআনের ভাষা কি সম্পূর্ণ আক্ষরিক? — তাদাব্বুরের ডাক</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে বাস্তব জগতের দৃশ্য, মানুষের মনোজগত, নৈতিক অবস্থা, সামাজিক সম্পর্ক এবং অদৃশ্য জগত—সবকিছুর সুনিপুণ সমন্বয় ঘটেছে। এই কারণে কুরআনের ভাষাকে এক কথায় “শুধুই আক্ষরিক” বা “শুধুই প্রতীকী” বলে কোনো একটি চরম প্রান্তে ঠেলে দেওয়া যায় না।
  </p>

  <!-- আয়াত কার্ড ৪:৮২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:৮২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Afalā yatadabbarūna al-Qur’āna.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তা (তাদাব্বুর) করে না?
      </p>
    </div>
  </div>

  <!-- তাদাব্বুরের ধাতুগত অনুসন্ধান -->
  <div class="p-5 rounded-xl border border-primary/20 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: د ب ر (da-ba-ra)</span>
      <span class="text-base font-bold font-serif text-foreground">يَتَدَبَّرُونَ (ইয়াতাদাব্বারূন) — তাদাব্বুর</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>د ب ر</strong> ধাতুর অর্থ কোনো বিষয়ের পশ্চাৎস্থিত দিক, পরিণতি, গভীর কার্যকারণ এবং সমগ্রতাকে গভীরভাবে পর্যালোচনা করা।
    </p>
  </div>

  <div class="space-y-3 my-4">
    <h3 class="text-lg font-semibold font-serif text-foreground">তাদাব্বুরের তিনটি মৌলিক স্তম্ভ:</h3>
    <div class="space-y-3">
      <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
        <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">১</span>
        <p class="text-base font-serif text-foreground/90">
          <strong>শব্দ উচ্চারণের ঊর্ধ্বে অনুধাবন:</strong> কুরআন পাঠ কেবল ব্যাকরণগত ধ্বনি উচ্চারণে সীমাবদ্ধ নয়; আয়াতের মূল লক্ষ্য মানুষের বুদ্ধিবৃত্তিকে জাগিয়ে তোলা।
        </p>
      </div>

      <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
        <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">২</span>
        <p class="text-base font-serif text-foreground/90">
          <strong>পারস্পরিক সম্পর্ক অনুসন্ধান (Intertextuality):</strong> একটি আয়াতের মর্মোদ্ধারে সমগ্র কুরআনের অন্যান্য প্রাসঙ্গিক আয়াতকে পাশাপাশি রেখে দেখা।
        </p>
      </div>

      <div class="flex items-start gap-3 p-4 rounded-xl border border-border/80 bg-secondary/40">
        <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs shrink-0">৩</span>
        <p class="text-base font-serif text-foreground/90">
          <strong>চরমপন্থা বর্জন:</strong> অতিরিক্ত আক্ষরিকতা যেমন অর্থকে কাঠখোট্টা করে, তেমনি অতিরিক্ত রূপকায়ন মূল বিধানকে বিলুপ্ত করে। তাদাব্বুর এই দুইয়ের ভারসাম্যপূর্ণ পথ।
        </p>
      </div>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: বিচ্ছিন্ন অক্ষর: আলিফ-লাম-মীম -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৮. বিচ্ছিন্ন অক্ষর: আলিফ-লাম-মীম ও মানব জ্ঞানের বিনম্রতা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের কয়েকটি সূরার শুরুতে এমন কিছু স্বতন্ত্র অক্ষর এসেছে, যেগুলোকে ঐতিহ্যগতভাবে <strong>الحروف المقطعات (আল-হুরূফুল-মুকাত্তা‘আত)</strong> বা বিচ্ছিন্ন অক্ষর বলা হয়।
  </p>

  <!-- আয়াত কার্ড ২:১-২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-বাকারা (২:১–২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      الم ۚ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Alif-Lām-Mīm. Dhālika al-kitābu lā rayba fīhi hudan lil-muttaqīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> আলিফ-লাম-মীম। এই কিতাব, এতে কোনো সন্দেহ নেই; মুত্তাকীদের জন্য পথনির্দেশ।
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl border-l-4 border-primary bg-primary/5 space-y-3">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      এখানে <strong>الم (আলিফ-লাম-মীম)</strong>-এর পরপরই কিতাবের স্পষ্টতার ঘোষণা এসেছে। এই অক্ষরগুলোর সুনির্দিষ্ট অর্থ কুরআন নিজে কোথাও সরাসরি ব্যক্ত করেনি।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      এটি মানুষকে স্মরণ করিয়ে দেয় যে ওহীর এমন কিছু দিক রয়েছে যা চূড়ান্তভাবে আল্লাহর জ্ঞানের অধীন। তাই এগুলোর ওপর মনগড়া রূপক আরোপ করার ক্ষেত্রে সর্বোচ্চ বুদ্ধিবৃত্তিক সততা ও সতর্কতা অবলম্বন করা বাঞ্ছনীয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 9: কুরআনের শব্দ: বাহির ও ভিতরের সম্পর্ক -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৯. কুরআনের শব্দ: বাহির ও ভিতরের দ্বান্দ্বিক সম্পর্ক</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের দৃষ্টিতে বাহ্যিক মহাবিশ্ব এবং মানুষের অভ্যন্তরীণ মনোজগৎ সম্পূর্ণ বিচ্ছিন্ন দুটি রাজ্য নয়; বরং তারা একই পরম সত্যের দুটি সমান্তরাল আয়না।
  </p>

  <!-- পাশাপাশি দুই কলামের তুলনা -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- কলাম ১: বাহিরের জগৎ -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-4">
      <div class="flex items-center gap-2 text-primary font-bold text-base">
        <span class="size-2 rounded-full bg-primary"></span>
        বাহ্যিক মহাবিশ্ব (الْآفَاق)
      </div>

      <p class="text-xl font-arabic text-right leading-loose text-foreground">
        إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ
      </p>

      <div class="text-sm font-serif space-y-1">
        <p class="text-muted-foreground italic">সূরা আলে ইমরান ৩:১৯০</p>
        <p class="text-foreground/90">“নিশ্চয়ই আসমানসমূহ ও জমিনের সৃষ্টিতে এবং রাত ও দিনের আবর্তনে জ্ঞানীদের জন্য নিদর্শন রয়েছে...”</p>
      </div>

      <p class="text-xs sm:text-sm font-serif text-muted-foreground border-t border-border/60 pt-2">
        কুরআন মানুষকে প্রথমে তাকিয়ে দেখতে বলে মহাশূন্যের সুবিশাল শৃঙ্খলা ও ভৌত সৃষ্টির দিকে।
      </p>
    </div>

    <!-- কলাম ২: ভিতরের জগৎ -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-4">
      <div class="flex items-center gap-2 text-primary font-bold text-base">
        <span class="size-2 rounded-full bg-primary"></span>
        অভ্যন্তরীণ আত্মসত্তা (أَنفُس)
      </div>

      <p class="text-xl font-arabic text-right leading-loose text-foreground">
        وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ
      </p>

      <div class="text-sm font-serif space-y-1">
        <p class="text-muted-foreground italic">সূরা আয-যারিয়াত ৫১:২১</p>
        <p class="text-foreground/90">“এবং তোমাদের নিজেদের মধ্যেও; তবে কি তোমরা দেখতে পাও না?”</p>
      </div>

      <p class="text-xs sm:text-sm font-serif text-muted-foreground border-t border-border/60 pt-2">
        <strong>أَنفُس (আনফুস)</strong> এসেছে <strong>نَفْس (নাফস)</strong> ধাতু থেকে (ন-ফ-স), যা মানুষের আত্মপরিচয়, ব্যক্তিসত্তা ও বিবেকের স্তর নির্দেশ করে।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    ফলে কুরআনের দৃষ্টিতে অনুসন্ধানের ক্ষেত্র কেবল বাইরের ভূগোল বা গ্রহ-নক্ষত্র নয়; মানুষের নিজের অন্তঃসত্তা ও মনস্তত্ত্বও সেই অনুসন্ধানের অবিচ্ছেদ্য অংশ।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 10: শেষ কথা: সমাপনী ভাবনা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১০. শেষ কথা: দিগন্ত ও নিজের আয়নায় কুরআনিক উপলব্ধি</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের শব্দগুলোকে বোঝার ক্ষেত্রে দুটি বিষয় পাশাপাশি রাখা অত্যন্ত জরুরি:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="font-bold font-serif text-primary">১. প্রত্যক্ষ ভাষাগত অর্থ</span>
      <p class="text-sm font-serif text-foreground/90">শব্দটির মূল ধাতু, ব্যাকরণগত অবস্থান এবং যে ঐতিহ্যে তা অবতীর্ণ হয়েছে তার সুস্পষ্ট প্রকাশ।</p>
    </div>

    <div class="p-4 rounded-xl border border-border/80 bg-card/60 space-y-1">
      <span class="font-bold font-serif text-primary">২. সামগ্রিক প্রেক্ষাপট ও অর্থক্ষেত্র</span>
      <p class="text-sm font-serif text-foreground/90">শব্দটি পুরো কুরআনে কীভাবে বিন্যস্ত হয়েছে এবং মানুষের চিন্তা ও আচরণের সঙ্গে তার যোগসূত্র।</p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>خَلَقَ (খালাকা)</strong>, <strong>جَعَلَ (জা‘আলা)</strong>, <strong>قَرُبَ (কারুবা)</strong>, <strong>فَسَدَ (ফাসাদা)</strong>, <strong>صَلَحَ (সালাহা)</strong>, <strong>نَفْس (নাফস)</strong>—প্রতিটি শব্দের নিজস্ব ধাতু, নির্দিষ্ট ব্যাকরণ এবং বহুমাত্রিক কুরআনিক ব্যবহার রয়েছে। তাই কুরআনের কোনো একটি শব্দকে প্রচলিত অনুবাদের একটি সংকীর্ণ শব্দ দিয়ে চূড়ান্তভাবে সংজ্ঞায়িত করা যেমন যথেষ্ট নয়, তেমনি প্রতিটি শব্দের আড়ালে ইচ্ছামাফিক রূপক চাপিয়ে দেওয়াও কুরআনিক শৃঙ্খলার পরিপন্থী।
  </p>

  <!-- কুরআনের চূড়ান্ত দিগন্তীয় আয়াত ৪১:৫৩ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/15 via-secondary/70 to-card border border-primary/30 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      চূড়ান্ত সিন্থেসিস — সূরা ফুসসিলাত (৪১:৫৩)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Sanurīhim āyātinā fī al-āfāqi wa fī anfusihim ḥattā yatabayyana lahum annahu al-ḥaqq.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> অচিরেই আমরা তাদেরকে আমাদের নিদর্শনসমূহ দেখাব দিগন্তসমূহে (মহাবিশ্বে) এবং তাদের নিজেদের মধ্যেও, যতক্ষণ না তাদের কাছে স্পষ্ট হয়ে ওঠে যে এটিই সত্য।
      </p>
    </div>
  </div>

  <!-- সমাপনী চিন্তাশীল প্রশ্ন -->
  <div class="p-6 rounded-2xl bg-secondary/60 border border-primary/20 space-y-3">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      এখানে <strong>الْآفَاق (আল-আফাক — দিগন্তসমূহ)</strong> এবং <strong>أَنفُس (আনফুস — আত্মসত্তা)</strong> এক সূত্রে গাঁথা। কুরআনের অনুসন্ধানে বাহ্যিক জগত এবং মানুষের নিজস্ব সত্তা—উভয় ক্ষেত্রই অঙ্গাঙ্গিভাবে জড়িত।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground font-semibold border-t border-border/60 pt-3">
      প্রশ্ন তাই শুধু এই নয় যে আমরা কুরআনের পৃষ্ঠায় কী শব্দ পড়ছি। মূল প্রশ্ন হলো—কুরআনের দেখানো মহাজাগতিক ও অভ্যন্তরীণ জগতকে আমরা কতটা সততার সঙ্গে উপলব্ধি করতে পারছি এবং সেই উপলব্ধি আমাদের নিজেদের পরিচয় ও স্রষ্টার সঙ্গে সম্পর্ককে কতটা রূপান্তরিত করছে।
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
const sqlFilePath = path.resolve('scripts/insert_quranic_language_reality_inner_mirror_article.sql');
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
console.log('✅ scripts/insert_quranic_language_reality_inner_mirror_article.sql created successfully.');
console.log('🎉 Article publication complete!');

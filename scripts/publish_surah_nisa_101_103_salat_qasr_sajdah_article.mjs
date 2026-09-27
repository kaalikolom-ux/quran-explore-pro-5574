import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// Parse .env manually
function loadEnv() {
  const envPath = path.resolve('.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    lines.forEach(line => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || '';
        if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
        if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
        process.env[key] = value.trim();
      }
    });
  }
}

loadEnv();

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const articleId = "c7a45140-9e57-4db8-a4f3-901234567de4";
const articleSlug = "surah-nisa-101-103-salat-qasr-sajdah-linguistic-perspective";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "সূরা নিসা ১০১–১০৩: সালাত, কসর ও সিজদার প্রচলিত পাঠের বাইরে একটি ভাষাতাত্ত্বিক পাঠ";
const titleEn = "Surah An-Nisa 101–103: A Linguistic Inquiry Beyond the Conventional Reading of Salat, Qasr, and Sajdah";

const excerptBn = "সূরা নিসার ১০১ থেকে ১০৩ নম্বর আয়াতে সফর, সালাত কসর, যুদ্ধাবস্থার সালাত ও সিজদা—এগুলো কি কেবল খণ্ডকালীন শারীরিক আচার ও যুদ্ধক্ষেত্রের দৃশ্য, নাকি বহুমাত্রিক বুদ্ধিবৃত্তিক ও আদর্শিক সংযোগের এক শাশ্বত রূপরেখা? আলম এম.-এর এক গভীর ভাষাতাত্ত্বিক বিশ্লেষণ।";
const excerptEn = "A profound linguistic inquiry by Alam M analyzing Surah An-Nisa 101–103, exploring whether Salat, Qasr, Aslihah, and Sajdah represent mere temporary physical combat rituals or an invariant framework for intellectual and systemic connection.";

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
  "সূরা নিসা",
  "সালাত",
  "কসর",
  "সিজদা",
  "মালাইকা",
  "শব্দতত্ত্ব",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “সূরা নিসার ১০১ থেকে ১০৩ নম্বর আয়াত সাধারণত সফরে সালাত সংক্ষিপ্ত করা এবং যুদ্ধ বা ভয়াবহ পরিস্থিতিতে বিশেষভাবে সালাত আদায়ের বিধান হিসেবে উপস্থাপিত হয়। প্রচলিত পাঠে এখানে একটি যুদ্ধক্ষেত্রের দৃশ্য তৈরি হয়: একদল মানুষ অস্ত্র হাতে নিয়ে সালাতে দাঁড়ায়, তারা সিজদা করার পর পেছনে সরে যায়, অন্য দল সামনে এসে সালাতে অংশ নেয় এবং সবাইকে অস্ত্র ও সতর্কতা বজায় রাখতে বলা হয়।<br/><br/>
    কিন্তু আয়াতগুলোর আরবি শব্দ, ক্রিয়াপদ এবং আশপাশের বক্তব্যকে অন্যভাবে পাঠ করলে একটি ভিন্ন কাঠামোও প্রস্তাব করা যায়। এই পাঠে মূল প্রশ্ন হয়ে দাঁড়ায়: এখানে ব্যবহৃত শব্দগুলো কি কেবল শারীরিক উপাসনা ও যুদ্ধাস্ত্র বোঝাচ্ছে, নাকি এগুলোর বিস্তৃত ভাষাগত অর্থও আয়াতের বক্তব্যকে অন্যভাবে বোঝার সুযোগ দেয়?”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কোনো প্রশ্ন যদি শত শত বছর ধরে করা না হয়, তাতে প্রশ্নটির সত্যতা নষ্ট হয়ে যায় না। বরং কখনো কখনো সময়ের সঙ্গে সঙ্গে প্রশ্নটি ধুলোর নিচে চাপা পড়ে যায়, আর সেই ধুলোকেই আমরা একসময় মূল সত্য বলে ধরে নিই। কুরআনের চিরন্তন আয়াতসমূহকে যখন আমরা নির্দিষ্ট ঐতিহাসিক বা প্রচলিত সামাজিক গণ্ডির বাইরে নিয়ে শব্দমূল (Root) ও সামগ্রিক সামঞ্জস্যের (سِيَاق ও ৪:৮২) নিরিখে পাঠ করি, তখন সম্পূর্ণ নতুন ও গভীর এক বুদ্ধিবৃত্তিক দিগন্ত উন্মোচিত হয়।
</p>

<!-- SECTION 1: ১০১ নম্বর আয়াত: কসর কি শুধু ‘সংক্ষিপ্ত করা’? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. ১০১ নম্বর আয়াত: কসর কি শুধু ‘সংক্ষিপ্ত করা’?</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৪:১০১ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:১০১)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَن تَقْصُرُوا مِنَ الصَّلَاةِ إِنْ خِفْتُمْ أَن يَفْتِنَكُمُ الَّذِينَ كَفَرُوا ۚ إِنَّ الْكَافِرِينَ كَانُوا لَكُمْ عَدُوًّا مُّبِينًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-idhā ḍarabtum fī al-arḍi fa-laysa ʿalaykum junāḥun an taqṣurū minaṣ-ṣalāti, in khiftum an yaftinakumu alladhīna kafarū, inna al-kāfirīna kānū lakum ʿaduwwan mubīnā.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “আর যখন তোমরা পৃথিবীতে চলাচল কর, তখন তোমাদের ওপর কোনো অপরাধ নেই যে তোমরা সালাতের কিছু অংশ কসর করবে, যদি তোমরা আশঙ্কা কর যে যারা কুফর করেছে তারা তোমাদের বিপথে ফেলবে বা বিপন্ন করবে। নিশ্চয়ই যারা কুফর করেছে তারা তোমাদের জন্য সুস্পষ্ট বিরোধী।”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে বিশেষভাবে গুরুত্বপূর্ণ দুটি শব্দ হলো <strong>تَقْصُرُوا (taqṣurū)</strong> এবং <strong>الصَّلَاةِ (aṣ-ṣalāh)</strong>।
  </p>

  <!-- ধাতু বিশ্লেষণ কার্ড: ক-স-র -->
  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ق ص ر (qāf-ṣād-rā)</span>
      <span class="text-base font-bold font-serif text-foreground">قصر — কসর (সংকোচন ও সীমাবদ্ধকরণ)</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      মূল ধারণার মধ্যে রয়েছে কোনো কিছুকে <strong>সীমিত করা, সংকুচিত করা, নির্দিষ্ট পরিসরের মধ্যে রাখা</strong>। একই মূল থেকে <strong>قَصْر (qaṣr)</strong> শব্দটি এসেছে, যার অর্থ প্রাসাদ—যেখানে একটি নির্দিষ্ট সুরক্ষিত ও সীমিত প্রাচীরঘেরা পরিসরের ইঙ্গিত বিদ্যমান।
    </p>
    <div class="p-4 rounded-xl bg-background border border-primary/20 mt-2">
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        অতএব, <strong>تَقْصُرُوا (taqṣurū)</strong>-কে শুধু “সংখ্যায় কমিয়ে দেওয়া” হিসেবে গ্রহণ না করে “সীমিত করা”, “পরিধি সংকুচিত করা” কিংবা “যোগাযোগের মাত্রা সংক্ষিপ্ত করা” অর্থেও পাঠ করা সম্পূর্ণরূপে সংগত।
      </p>
    </div>
    <p class="text-xs sm:text-sm font-serif text-muted-foreground pt-1">
      * প্রচলিত আরবি ব্যবহারে <em>قصر الصلاة</em>-এর অর্থ সালাত সংক্ষেপ করা। তবে শব্দমূল বিশ্লেষণ শব্দটির বিস্তৃত অর্থপরিসর ও প্রায়োগিক গভীরতাকে উন্মুক্ত করে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: সালাত: শারীরিক আচার, নাকি সংযোগ? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. সালাত: শারীরিক আচার, নাকি সংযোগ?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>الصَّلَاة (aṣ-ṣalāh)</strong> কুরআনের অন্যতম কেন্দ্রীয় ও তাৎপর্যপূর্ণ শব্দ। বিকল্প পাঠে সালাতকে নিছক নির্দিষ্ট অঙ্গভঙ্গির শারীরিক আচারে আবদ্ধ না রেখে <strong>“সংযোগ” (Connection)</strong>, আন্তঃযোগাযোগ ও কার্যকর সম্পর্ক হিসেবে পরীক্ষা করা হয়।
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-3">
      <div class="flex items-center gap-2">
        <span class="size-2 rounded-full bg-primary"></span>
        <h3 class="text-base font-bold font-serif text-foreground">উচ্চতর শব্দার্থতত্ত্ব (Semantics)</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        আরবি ভাষার “বৃহত্তর শব্দমূল তত্ত্ব” (ইশতিকাক আল-আকবার) অনুযায়ী, <strong>الصَّلَاة</strong> (সালাত) এবং <strong>صِلَة</strong> (সিলা - সম্পর্ক/সংযোগ) বাহ্যিক ব্যাকরণে কিছুটা ভিন্ন মনে হলেও তাদের মূল আধ্যাত্মিক ও ভাষাগত উৎস অভিন্ন।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="size-2 rounded-full bg-primary"></span>
        <h3 class="text-base font-bold font-serif text-foreground">ধ্বনির অন্তর্নিহিত সুর: 'ص' ও 'ل'</h3>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        আরবিতে 'ص' (সদ) এবং 'ل' (লাম) অক্ষরের জোড়টি যেখানেই সন্নিবেশিত হয়, সেখানেই একত্রিত করা, জোড়া দেওয়া বা একটি দৃঢ় যোগসূত্র ও মেলবন্ধন তৈরি করার অর্থ স্বতঃস্ফূর্তভাবে প্রকাশ পায়।
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      অতএব, কুরআনিক প্রয়োগে সালাত হলো একটি <strong>কার্যকর সংযোগ, সমর্থন, যোগাযোগ বা আনুগত্যমূলক ব্যবস্থা</strong>, যা মানুষকে আল্লাহর বিধান ও সার্বিক মহাজাগতিক ব্যবস্থাপনার সাথে অবিচ্ছেদ্যভাবে সংযুক্ত করে। কুরআনে সালাত শব্দটির এমন কার্যকর সম্পর্ক ও সংযোগের অর্থ কোথায় কীভাবে ব্যবহৃত হয়েছে, তা বোঝার জন্য আল্লাহ ও মালাইকাদের সালাত সম্পর্কিত আয়াতগুলো পরীক্ষা করা অত্যন্ত জরুরি।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: আল্লাহ ও মালাইকাদের সালাত -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. আল্লাহ ও মালাইকাদের সালাত: ভাষাতাত্ত্বিক তাৎপর্য</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের আয়াতগুলোতে সালাতের প্রকৃত পরিধি ও অর্থ বুঝতে <strong>‘মালাইকা’</strong> শব্দটির ভাষাতাত্ত্বিক মূল অনুধাবন করা অপরিহার্য:
  </p>

  <!-- মালাইকা ধারণার রুট বিশ্লেষণ -->
  <div class="p-6 rounded-2xl border border-primary/20 bg-primary/5 space-y-4">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary"></span>
      ভাষাতাত্ত্বিক বিশ্লেষণ — মালাইকা, মালিক ও মুলক
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      প্রচলিত অনুবাদে ‘মালাইকা’ বলতে কেবল ডানাবিশিষ্ট অদৃশ্য সৃষ্টি কল্পনা করা হলেও, ভাষাতাত্ত্বিকভাবে <strong>মালিক (অধিকারী/নিয়ন্তা)</strong> এবং <strong>মুলক (শাসন/কর্তৃত্ব/সার্বভৌমত্ব)</strong> শব্দসমূহের সাথে এর গভীর রুটগত সংযোগ রয়েছে।
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      সেই দিক থেকে, ‘মালাইকা’ কোনো স্বাধীন ব্যক্তিসত্তা বা আল্লাহর থেকে পৃথক কোনো স্বতন্ত্র সত্তা নয়; বরং তারা সরাসরি আল্লাহর মহাজাগতিক শাসনব্যবস্থায় ও সার্বভৌমত্বে নিয়োজিত <strong>স্বীকৃত নিয়ামক শক্তি, নির্বাহী কর্তৃপক্ষ কিংবা শাসন কাঠামোর অন্তর্ভুক্ত সক্রিয় চালিকাশক্তি ও নির্দেশনা</strong>।
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- সূরা আল-আহযাব ৩৩:৫৬ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center justify-between text-xs font-semibold text-primary">
        <span>সূরা আল-আহযাব (৩৩:৫৬)</span>
        <span class="font-mono text-muted-foreground">৩:৫৬</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium py-1">
        إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Inna Allāha wa-malāʾikatahu yuṣallūna ʿalā an-nabiyy.
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90">
        “নিশ্চয়ই আল্লাহ এবং তাঁর সার্বভৌমত্বের নিয়ামক শক্তিসমূহ (মালাইকা) নবীর ওপর সালাত করেন...”
      </p>
    </div>

    <!-- সূরা আল-আহযাব ৩৩:৪৩ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center justify-between text-xs font-semibold text-primary">
        <span>সূরা আল-আহযাব (৩৩:৪৩)</span>
        <span class="font-mono text-muted-foreground">৩:৪৩</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium py-1">
        هُوَ الَّذِي يُصَلِّي عَلَيْكُمْ وَمَلَائِكَتُهُ لِيُخْرِجَكُم مِّنَ الظُّلُمَاتِ إِلَى النُّورِ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Huwa alladhī yuṣallī ʿalaykum wa-malāʾikatuhu liyukhrijakum minaẓ-ẓulumāti ilā an-nūr.
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90">
        “তিনিই তোমাদের ওপর সালাত করেন এবং তাঁর শাসন কাঠামোর দায়িত্বশীল চালিকাশক্তিসমূহও (মালাইকা), যাতে তিনি তোমাদের অন্ধকারসমূহ থেকে আলোতে বের করে আনেন।”
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <h3 class="text-base font-bold font-serif text-foreground">যৌক্তিক ও ব্যাকরণিক সমাধান</h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এই আয়াতগুলোতে <strong>يُصَلِّي (yuṣallī)</strong>-কে যদি মানুষের প্রচলিত শারীরিক রুকু-সিজদার নামাজের অর্থে গ্রহণ করা হয়, তবে তা সরাসরি ব্যাকরণিক ও তাত্ত্বিক অসঙ্গতি তৈরি করে। কারণ স্বয়ং আল্লাহ বা তাঁর মহাজাগতিক সার্বভৌম নির্বাহী ব্যবস্থা মানুষের মতো উপাসনা করে না।
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      অতএব, ‘মালাক/মালাইকা’-কে আল্লাহর মহাজাগতিক শাসনব্যবস্থার অবিচ্ছেদ্য চালিকাশক্তি হিসেবে দেখলে এবং ‘সালাত’ শব্দকে <strong>কার্যকর সংযোগ, ঐশী সমর্থন ও আনুকূল্য</strong> হিসেবে গ্রহণ করলে আয়াতের প্রকৃত সৌন্দর্য পরিস্ফুট হয়:
    </p>
    <blockquote class="p-4 rounded-xl bg-background border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
      “স্বয়ং আল্লাহ এবং তাঁর সার্বভৌম রাজত্বের সমস্ত নিয়ামক ও নির্বাহী শক্তি (মালাইকা) নবী ও মুমিনদের লক্ষ্য বাস্তবায়নে প্রতিনিয়ত সমর্থন, সংযোগ ও আনুকূল্য দিয়ে যাচ্ছে, যাতে তারা অন্ধকার থেকে আলোর পথে সুপ্রতিষ্ঠিত হতে পারে।”
    </blockquote>
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed pt-1">
      এখান থেকে স্পষ্ট হয় যে ৪:১০১–১০৩-এ সালাতকে কেবল একটি শারীরিক আচার হিসেবে না দেখে, একটি <strong>“সংযোগ, কার্যকর যোগাযোগ বা নীতিগত আলোচনা”র কাঠামো</strong> হিসেবে পরীক্ষা করার জোরালো ভাষাগত ক্ষেত্র বিদ্যমান।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: ১০২ নম্বর আয়াত: যুদ্ধক্ষেত্রের সালাত -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. ১০২ নম্বর আয়াত: যুদ্ধক্ষেত্রের সালাত ও শব্দের ব্যবচ্ছেদ</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৪:১০২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:১০২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَإِذَا كُنتَ فِيهِمْ فَأَقَمْتَ لَهُمُ الصَّلَاةَ فَلْتَقُمْ طَائِفَةٌ مِّنْهُم مَّعَكَ وَلْيَأْخُذُوا أَسْلِحَتَهُمْ فَإِذَا سَجَدُوا فَلْيَكُونُوا مِن وَرَائِكُمْ وَلْتَأْتِ طَائِفَةٌ أُخْرَىٰ لَمْ يُصَلُّوا فَلْيُصَلُّوا مَعَكَ وَلْيَأْخُذُوا حِذْرَهُمْ وَأَسْلِحَتَهُمْ ۗ وَدَّ الَّذِينَ كَفَرُوا لَوْ تَغْفُلُونَ عَنْ أَسْلِحَتِكُمْ وَأَمْتِعَتِكُمْ فَيَمِيلُونَ عَلَيْكُم مَّيْلَةً وَاحِدَةً ۚ وَلَا جُنَاحَ عَلَيْكُمْ إِن كَانَ بِكُمْ أَذًى مِّن مَّطَرٍ أَوْ كُنتُم مَّرْضَىٰ أَن تَضَعُوا أَسْلِحَتَكُمْ ۖ وَخُذُوا حِذْرَكُمْ ۗ إِنَّ اللَّهَ أَعَدَّ لِلْكَافِرِينَ عَذَابًا مُّهِينًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-idhā kunta fīhim fa-aqamta lahumuṣ-ṣalāta faltakum ṭāʾifatun minhum maʿaka walyakhudhū asliḥatahum fa-idhā sajadū falyakūnū min warāʾikum waltati ṭāʾifatun ukhrā lam yuṣallū falyuṣallū maʿaka walyakhudhū ḥidhrahum wa-asliḥatahum. Wadda alladhīna kafarū law taghfulūna ʿan asliḥatikum wa-amtiʿatikum fayamīlūna ʿalaykum maylatan wāḥidah. Wa-lā junāḥa ʿalaykum in kāna bikum adhā min maṭarin aw kuntum marḍā an taḍaʿū asliḥatakum wa-khudhū ḥidhrakum. Inna Allāha aʿadda lil-kāfirīna ʿadhāban muhīnā.
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    প্রচলিত পাঠে এখানে <strong>أَسْلِحَة (asliḥah)</strong> অর্থ অস্ত্র, <strong>سَجَدُوا (sajadū)</strong> অর্থ মাটিতে সিজদা করা এবং <strong>صَلُّوا (ṣallū)</strong> অর্থ সালাত আদায় করা। কিন্তু বিকল্প পাঠে প্রতিটি শব্দকে তার মূল অর্থপরিসর ও ধাতুগত ব্যঞ্জনায় পরীক্ষা করা হয়।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: أَسْلِحَة — আসলিহা: অস্ত্রের বাইরেও কি অর্থ আছে? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. أَسْلِحَة — আসলিহা: অস্ত্রের বাইরেও কি অর্থ আছে?</span>
    </h2>
  </div>

  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: س ل ح (sīn-lām-ḥā)</span>
      <span class="text-base font-bold font-serif text-foreground">سِلَاح (সিলাহ) ও أَسْلِحَة (আসলিহা)</span>
    </div>
    
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>سِلَاح (silāḥ)</strong> অর্থ অস্ত্র বা যুদ্ধের উপকরণ, যার বহুবচন <strong>أَسْلِحَة (asliḥah)</strong>। কিন্তু আরবি ভাষার আদি সুর ও রুট অর্থ অনুযায়ী, <em>س ل ح</em> ধাতুর মূল অর্থ হলো <strong>“প্রতিরক্ষা বা সুরক্ষার ঢাল/উপকরণ”</strong>—যার দ্বারা নিজেকে নিরাপদ রাখা যায় কিংবা প্রতিপক্ষকে মোকাবিলা করা যায়।
    </p>

    <div class="p-5 rounded-xl bg-background border border-primary/20 space-y-2">
      <h3 class="text-base font-bold font-serif text-foreground">বুদ্ধিবৃত্তিক ও আদর্শিক সুরক্ষাকবচ</h3>
      <p class="text-base font-serif text-foreground/90 leading-relaxed">
        একটি বুদ্ধিবৃত্তিক, সামাজিক বা আদর্শিক দ্বন্দ্বে মানুষের সবচেয়ে বড় সুরক্ষার ঢাল এবং প্রতিপক্ষকে মোকাবিলার প্রধানতম উপকরণই হলো <strong>“যুক্তি, প্রমাণ ও অকাট্য দলিল”</strong>। সেই অর্থে বিকল্প পাঠটি <em>أَسْلِحَة</em>-কে “প্রতিপক্ষের মোকাবিলার উপকরণ বা অকাট্য যুক্তি ও প্রমাণ” হিসেবে সামগ্রিকভাবে দেখতে চায়। রুট অর্থের এই সম্প্রসারণ কোনো কৃত্রিম রূপক নয়, বরং শব্দের আদি সুরের প্রকৃত প্রতিফলন।
      </p>
    </div>

    <!-- ধারা রূপরেখা -->
    <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-4 p-4 rounded-xl bg-secondary/60 text-sm sm:text-base font-bold font-serif text-foreground">
      <span class="px-3 py-1 rounded-lg bg-card border border-border">ভৌতিক অস্ত্র</span>
      <span class="text-primary font-mono text-lg">➔</span>
      <span class="px-3 py-1 rounded-lg bg-card border border-border">মোকাবিলার উপকরণ</span>
      <span class="text-primary font-mono text-lg">➔</span>
      <span class="px-3 py-1 rounded-lg bg-primary/20 border border-primary text-primary">অকাট্য যুক্তি ও প্রমাণ</span>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: سَجَدُوا — সিজদা: শুধু শারীরিক অবনত হওয়া? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. سَجَدُوا — সিজদা: শুধু শারীরিক অবনত হওয়া?</span>
    </h2>
  </div>

  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: س ج د (sīn-jīm-dāl)</span>
      <span class="text-base font-bold font-serif text-foreground">سَجَدَ (সাজাদা) — নতি স্বীকার ও সমর্পণ</span>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>سَجَدَ (sajada)</strong> মূলত <em>অবনত হওয়া, নত হওয়া বা আত্মসমর্পণের ধারণা</em> বহন করে। কুরআনের সামগ্রিক ব্যবহারে এটি শারীরিক সিজদার বাইরেও দ্বিধাহীন আনুগত্য প্রকাশের ক্ষেত্রে একাধিক স্থানে ব্যবহৃত হয়েছে।
    </p>

    <!-- আয়াত বাক্যাংশ -->
    <div class="p-4 rounded-xl bg-secondary/50 border border-primary/20 space-y-2">
      <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium">
        فَإِذَا سَجَدُوا فَلْيَكُونُوا مِن وَرَائِكُمْ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Fa-idhā sajadū falyakūnū min warāʾikum.
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 font-medium">
        “অতঃপর যখন তারা সিজদা করে, তখন তারা যেন তোমাদের পেছনে থাকে।”
      </p>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      প্রচলিত পাঠে এটিকে যুদ্ধের ময়দানে মাটিতে কপাল ঠেকিয়ে শারীরিক সিজদা ধরা হয়। তবে বিকল্প পাঠে <strong>سَجَدُوا</strong>-কে “নত হওয়া”, “মেনে নেওয়া” বা “সত্যের কাছে আত্মসমর্পণ করা” অর্থে পাঠ করা হয়।
    </p>

    <div class="p-4 rounded-xl bg-background border border-primary/20">
      <p class="text-base font-serif text-foreground/90 leading-relaxed">
        এর ফলে একটি তাৎপর্যপূর্ণ দৃশ্য উন্মোচিত হয়: কোনো যৌক্তিক বিতর্ক বা সাক্ষ্যের মুখোমুখি হওয়ার পর একটি পক্ষ যখন সেই অকাট্য সত্যকে দ্বিধাহীনভাবে মেনে নিয়ে নতি স্বীকার করে, তখন তারা অবস্থান পরিবর্তন করে পেছনে সরে যায় এবং পরবর্তী দল আলোচনার পুরোভাগে অংশ নিতে এগিয়ে আসে।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: ১০২ নম্বর আয়াতের বিকল্প দৃশ্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭. ১০২ নম্বর আয়াতের বিকল্প দৃশ্য: এক সুশৃঙ্খল সংলাপের কাঠামো</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    শব্দগুলোর মূল ভাষাতাত্ত্বিক সুরকে যদি একত্রে সংযুক্ত করা যায়, তবে আয়াতটির এক অনন্য প্রাতিষ্ঠানিক রূপ ফুটে ওঠে:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="flex size-7 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-xs shrink-0 mt-0.5">১</span>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>সালাত / সংযোগ স্থাপন:</strong> একটি পক্ষ অপর পক্ষের সঙ্গে সালাত অর্থাৎ সুসংগঠিত প্রাতিষ্ঠানিক সংযোগ বা আলোচনার টেবিলে বসে।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="flex size-7 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-xs shrink-0 mt-0.5">২</span>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>আসলিহা / প্রমাণের প্রস্তুতি:</strong> তাদের সঙ্গে থাকে আসলিহা অর্থাৎ মোকাবিলার উপকরণ, আত্মরক্ষার ঢাল ও অকাট্য যুক্তি-প্রমাণ।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="flex size-7 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-xs shrink-0 mt-0.5">৩</span>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>সিজদা / সত্যে নতি স্বীকার:</strong> যখন একটি পক্ষ সিজদা অর্থাৎ পরম সত্য বা অকাট্য যুক্তির কাছে মাথা নত করে তা মেনে নেয়, তখন তারা পেছনে সরে যায়।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 flex items-start gap-3">
      <span class="flex size-7 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-xs shrink-0 mt-0.5">৪</span>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>ধারাবাহিক বিনিময়:</strong> এরপর অপর একটি দল সামনে আসে এবং একই বুদ্ধিবৃত্তিক প্রক্রিয়ায় পর্যায়ক্রমে অংশগ্রহণ করে।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এভাবে আয়াতটিকে কোনো খণ্ডকালীন রক্তক্ষয়ী যুদ্ধের নিয়মের বদলে এক <strong>ধারাবাহিক বুদ্ধিবৃত্তিক বা আদর্শিক সংলাপ ও সমঝোতার প্রাতিষ্ঠানিক কাঠামো</strong> হিসেবেও অত্যন্ত অর্থপূর্ণভাবে পাঠ করা যায়।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: বৃষ্টি ও অসুস্থতার প্রসঙ্গ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৮. বৃষ্টি ও অসুস্থতার প্রসঙ্গ: প্রতিকূল পরিবেশ ও শিথিলতা</span>
    </h2>
  </div>

  <!-- আয়াত বাক্যাংশ -->
  <div class="p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4">
    <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
      وَلَا جُنَاحَ عَلَيْكُمْ إِن كَانَ بِكُمْ أَذًى مِّن مَّطَرٍ أَوْ كُنتُم مَّرْضَىٰ أَن تَضَعُوا أَسْلِحَتَكُمْ ۖ وَخُذُوا حِذْرَكُمْ
    </p>

    <div class="border-t border-border/80 pt-3 space-y-2">
      <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">
        Wa-lā junāḥa ʿalaykum in kāna bikum adhā min maṭarin aw kuntum marḍā an taḍaʿū asliḥatakum wa-khudhū ḥidhrakum.
      </p>
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed">
        “আর যদি বৃষ্টির কারণে তোমাদের কোনো কষ্ট থাকে অথবা তোমরা অসুস্থ হও, তাহলে তোমাদের অস্ত্র নামিয়ে রাখায় তোমাদের কোনো অপরাধ নেই; তবে তোমরা সতর্কতা অবলম্বন কর।”
      </p>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <h3 class="text-base font-bold font-serif text-foreground">প্রচলিত বাহ্যিক পাঠ</h3>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        বাস্তব যুদ্ধক্ষেত্রে প্রবল বৃষ্টিতে ভারী লোহার অস্ত্র বহন করা কঠিন হলে কিংবা যোদ্ধা শারীরিকভাবে অসুস্থ হলে সাময়িকভাবে অস্ত্র নিচে রাখা যায়, তবে সবসময় শত্রুর আক্রমণ সম্পর্কে পূর্ণ সতর্কতা বজায় রাখতে হবে।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <h3 class="text-base font-bold font-serif text-foreground">বিকল্প ভাষাতাত্ত্বিক পাঠ</h3>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>مَطَر (maṭar)</strong> ও <strong>مَرْضَىٰ (marḍā)</strong> প্রতিকূল বাহ্যিক পরিবেশ বা মানসিক ধকলের ইঙ্গিতবাহী। কোনো আলোচনা বা আদর্শিক মোকাবিলার পরিবেশ যদি অত্যন্ত প্রতিকূল হয়, তবে সাময়িকভাবে বাহাস বা যুক্তি পেশ স্থগিত রাখা যেতে পারে। তবে অন্তর্নিহিত আত্মরক্ষা ও সার্বক্ষণিক সতর্কতা (ḥidhr) কখনোই শিথিল করা যাবে না।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 9: ১০৩ নম্বর আয়াত: সালাতের পর জিকির -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৯. ১০৩ নম্বর আয়াত: সালাতের পর জিকির ও অব্যাহত সচেতনতা</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড ৪:১০৩ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:১০৩)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      فَإِذَا قَضَيْتُمُ الصَّلَاةَ فَاذْكُرُوا اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِكُمْ ۚ فَإِذَا اطْمَأْنَنتُمْ فَأَقِيمُوا الصَّلَاةَ ۚ إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Fa-idhā qaḍaytumuṣ-ṣalāta fadhkurū Allāha qiyāman wa-quʿūdan wa-ʿalā junūbikum. Fa-idhā iṭmaʾnantum fa-aqīmūṣ-ṣalāta. Innaṣ-ṣalāta kānat ʿalā al-muʾminīna kitāban mawqūtan.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “অতঃপর যখন তোমরা সালাত সম্পন্ন কর, তখন দাঁড়িয়ে, বসে এবং তোমাদের পার্শ্বদেশে আল্লাহকে স্মরণ কর। অতঃপর যখন তোমরা নিরাপদ ও নিশ্চিন্ত হও, তখন সালাত প্রতিষ্ঠিত কর। নিশ্চয়ই সালাত মুমিনদের ওপর নির্ধারিত একটি বিধান, নির্দিষ্ট সময়ের সঙ্গে।”
      </p>
    </div>
  </div>

  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ذ ك ر (dhāl-kāf-rā)</span>
      <span class="text-base font-bold font-serif text-foreground">ذِكْر (জিকির) — অব্যাহত মনন ও চেতনা</span>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      ধাতুগত মূল অর্থ হলো <strong>স্মরণ করা, মনে রাখা, উল্লেখ করা ও সার্বক্ষণিক সচেতন থাকা</strong>। <em>فَاذْكُرُوا اللَّهَ</em> অর্থ “আল্লাহকে স্মরণ করো”।
    </p>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      প্রচলিত পাঠে এটি শারীরিক নামাজ শেষে দাঁড়িয়ে, বসে বা শুয়ে মুখে তসবীহ-তাহলীল পাঠ করা। কিন্তু বিকল্প গভীর পাঠে এটিকে কেবল নির্দিষ্ট শব্দের পুনরাবৃত্তির পরিবর্তে একটি <strong>অব্যাহত মানসিক ও আত্মিক সচেতনতা</strong> হিসেবে দেখা হয়—যেখানে প্রাতিষ্ঠানিক আলোচনা বা যোগাযোগ সমাপ্ত হলেও সত্যের মূল চেতনা ও দিকনির্দেশনা নিয়ে সার্বক্ষণিক চিন্তা, বিশ্লেষণ ও মননশীলতা সচল থাকে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 10: أَقِيمُوا الصَّلَاةَ — সালাত প্রতিষ্ঠা করা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১০. أَقِيمُوا الصَّلَاةَ — সালাত প্রতিষ্ঠা করা</span>
    </h2>
  </div>

  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ق و م (qāf-wāw-mīm)</span>
      <span class="text-base font-bold font-serif text-foreground">قَامَ ও أَقَامَ — স্থায়িত্ব ও প্রতিষ্ঠাকরণ</span>
    </div>

    <div class="p-4 rounded-xl bg-secondary/50 border border-primary/20 space-y-2">
      <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium">
        فَإِذَا اطْمَأْنَنتُمْ فَأَقِيمُوا الصَّلَاةَ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Fa-idhā iṭmaʾnantum fa-aqīmū aṣ-ṣalāh.
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 font-medium">
        “অতঃপর যখন তোমরা নিরাপদ ও নিশ্চিন্ত হও, তখন সালাতকে প্রতিষ্ঠিত করো।”
      </p>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানে <strong>أَقِيمُوا (aqīmū)</strong> এসেছে <em>ق و م</em> মূল থেকে। <strong>قَامَ (qāma)</strong> = দাঁড়ানো, আর <strong>أَقَامَ (aqāma)</strong> = দাঁড় করানো, প্রতিষ্ঠিত করা বা টেকসই কাঠামোতে স্থাপন করা। অতএব <em>أَقِيمُوا الصَّلَاةَ</em>-এর আক্ষরিক অর্থ হলো “সালাতকে প্রতিষ্ঠিত করো”।
    </p>

    <div class="p-5 rounded-xl bg-background border border-primary/20">
      <p class="text-base font-serif text-foreground/90 leading-relaxed">
        এই জায়গাটিই বিকল্প পাঠের এক মূল স্তম্ভ। যদি সালাতকে কেবল সাময়িক শারীরিক আচার হিসেবে না নিয়ে একটি <strong>সুপ্রতিষ্ঠিত ঐশী সংযোগ ও কার্যকর সামাজিক-আধ্যাত্মিক ব্যবস্থা</strong> হিসেবে পড়া হয়, তবে <em>أَقِيمُوا الصَّلَاةَ</em>-এর অর্থ দাঁড়ায়: প্রতিকূলতা ও ভীতিকর অস্থিরতা কেটে যাওয়ার পর সেই সংযোগ ও ব্যবস্থাকে পুনরায় পূর্ণাঙ্গরূপে সমাজের বুকে সুপ্রতিষ্ঠিত করা।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 11: তাহলে ১০১–১০৩-এর সামগ্রিক কাঠামো কী দাঁড়ায়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১১. ১০১–১০৩-এর সামগ্রিক কাঠামোগত তুলনা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    দুটো ভিন্ন পাঠপদ্ধতির মাধ্যমে আয়াত তিনটির যে সম্পূর্ণ চিত্র ফুটে ওঠে, তা নিচে সাজানো হলো:
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- প্রচলিত পাঠের প্রবাহ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center gap-2">
        <span class="size-2 rounded-full bg-amber-500"></span>
        <h3 class="text-base font-bold font-serif text-foreground">প্রচলিত বাহ্যিক পাঠের প্রবাহ</h3>
      </div>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        সফর ➔ সালাত সংক্ষেপ (কসর) ➔ বিপদের আশঙ্কা ➔ যুদ্ধক্ষেত্রে সালাত ➔ অস্ত্র বহন ➔ জমিনে সিজদা ➔ সতর্কতা ➔ বৃষ্টি/অসুস্থতায় অস্ত্র নামিয়ে রাখা ➔ সালাত শেষে জিকির ➔ নিরাপত্তা ফিরে এলে পূর্ণ সালাত।
      </p>
    </div>

    <!-- বিকল্প পাঠের প্রবাহ -->
    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-3">
      <div class="flex items-center gap-2">
        <span class="size-2 rounded-full bg-primary"></span>
        <h3 class="text-base font-bold font-serif text-foreground">বিকল্প ভাষাতাত্ত্বিক পাঠের প্রবাহ</h3>
      </div>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        পরিস্থিতির পরিবর্তন ➔ সংযোগ বা বক্তব্য সীমিতকরণ ➔ বিরোধী পক্ষের সাথে প্রাতিষ্ঠানিক সংযোগ ➔ মোকাবিলার যুক্তি ও উপকরণ ➔ সত্য মেনে নিয়ে নতি স্বীকার (সিজদা) ➔ অবস্থান পরিবর্তন ➔ প্রতিকূলতায় সাময়িক বিরতি ➔ সার্বক্ষণিক পর্যালোচনা ও সচেতনতা ➔ সুস্থির পরিবেশে সংযোগ পুনঃপ্রতিষ্ঠা।
      </p>
    </div>
  </div>

  <!-- ৩-কলাম বিশিষ্ট তুলনামূলক সারণী -->
  <div class="overflow-x-auto my-6 rounded-2xl border border-border/80 shadow-xs">
    <table class="w-full text-left border-collapse">
      <thead>
        <tr class="bg-secondary/80 border-b border-border text-foreground font-serif">
          <th class="p-4 text-sm font-bold">আরবি শব্দ</th>
          <th class="p-4 text-sm font-bold">প্রচলিত অর্থ</th>
          <th class="p-4 text-sm font-bold">বিকল্প পাঠে প্রস্তাবিত ধারণা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-sm font-serif text-foreground/90">
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="p-4 font-arabic text-lg font-bold text-primary">الصَّلَاة (aṣ-ṣalāh)</td>
          <td class="p-4">শারীরিক সালাত / নামাজ</td>
          <td class="p-4 font-medium text-foreground">কার্যকর সংযোগ, যোগাযোগ ও আনুগত্যমূলক ব্যবস্থা</td>
        </tr>
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="p-4 font-arabic text-lg font-bold text-primary">تَقْصُرُوا (taqṣurū)</td>
          <td class="p-4">সংখ্যায় সংক্ষিপ্ত করা</td>
          <td class="p-4 font-medium text-foreground">পরিসর বা মাত্রা সীমিত ও সংকুচিত করা</td>
        </tr>
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="p-4 font-arabic text-lg font-bold text-primary">أَسْلِحَة (asliḥah)</td>
          <td class="p-4">যুদ্ধাস্ত্র (তলোয়ার/ঢাল)</td>
          <td class="p-4 font-medium text-foreground">মোকাবিলার উপকরণ / অকাট্য যুক্তি ও প্রমাণ</td>
        </tr>
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="p-4 font-arabic text-lg font-bold text-primary">سَجَدُوا (sajadū)</td>
          <td class="p-4">মাটিতে কপাল রেখে সিজদা</td>
          <td class="p-4 font-medium text-foreground">সত্য মেনে নিয়ে নত হওয়া / আত্মসমর্পণ করা</td>
        </tr>
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="p-4 font-arabic text-lg font-bold text-primary">ذِكْر (dhikr)</td>
          <td class="p-4">মুখে শব্দোচ্চারণ / জিকির</td>
          <td class="p-4 font-medium text-foreground">অব্যাহত মননশীলতা, চিন্তা ও সজাগ সচেতনতা</td>
        </tr>
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="p-4 font-arabic text-lg font-bold text-primary">أَقِيمُوا (aqīmū)</td>
          <td class="p-4">নামাজ কায়েম করো</td>
          <td class="p-4 font-medium text-foreground">সংযোগ ও সার্বিক ব্যবস্থাকে টেকসইভাবে সুপ্রতিষ্ঠিত করা</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 12: প্রসঙ্গ বা سِيَاق (siyāq) -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১২. প্রসঙ্গ বা سِيَاق (siyāq): পূর্বাপর অবিচ্ছিন্ন ধারাবাহিকতা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই পাঠের অন্যতম অপরিহার্য ভিত্তি হলো <strong>سِيَاق (siyāq)</strong>—অর্থাৎ বক্তব্যের পূর্বাপর ধারাবাহিকতা ও পরিপ্রেক্ষিত। কুরআনের যেকোনো আয়াতকে বিচ্ছিন্নভাবে না দেখে তার আগের ও পরের সংযোগ পরীক্ষা করা বাধ্যতামূলক।
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- পূর্ববর্তী আয়াত ৪:১০০ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center justify-between text-xs font-semibold text-primary">
        <span>পূর্ববর্তী আয়াত — সূরা নিসা (৪:১০০)</span>
        <span class="font-mono text-muted-foreground">৪:১০০</span>
      </div>
      <p class="text-lg font-arabic text-right leading-loose text-foreground font-medium">
        وَمَن يُهَاجِرْ فِي سَبِيلِ اللَّهِ يَجِدْ فِي الْأَرْضِ مُرَاغَمًا كَثِيرًا وَسَعَةً
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “আর যে আল্লাহর পথে হিজরত করে, সে পৃথিবীতে বহু আশ্রয় ও প্রশস্ততা খুঁজে পাবে।”
      </p>
      <p class="text-xs font-serif text-muted-foreground pt-1">
        এখানে পৃথিবীতে বিচরণ ও পরিবর্তনের বৈশ্বিক প্রেক্ষাপট তৈরি করা হয়েছে।
      </p>
    </div>

    <!-- পরবর্তী আয়াত ৪:১০৪ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
      <div class="flex items-center justify-between text-xs font-semibold text-primary">
        <span>পরবর্তী আয়াত — সূরা নিসা (৪:১০৪)</span>
        <span class="font-mono text-muted-foreground">৪:১০৪</span>
      </div>
      <p class="text-lg font-arabic text-right leading-loose text-foreground font-medium">
        وَلَا تَهِنُوا فِي ابْتِغَاءِ الْقَوْمِ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Wa-lā tahinū fī ibtighāʾi al-qawm.
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “আর সেই সম্প্রদায়ের সন্ধানে তোমরা দুর্বল বা উদ্যমহীন হয়ো না।”
      </p>
      <p class="text-xs font-serif text-muted-foreground pt-1">
        এখানে ধারাবাহিক আদর্শিক উদ্যম ও লক্ষ্য অনুসরণের স্পষ্ট তাগিদ রয়েছে।
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অতএব, ১০১–১০৩ নম্বর আয়াতকে বিচ্ছিন্ন একগুচ্ছ ধর্মীয় বিধান হিসেবে না দেখে, ৪:১০০ থেকে ৪:১০৪ পর্যন্ত বিস্তৃত এক বৃহত্তর আদর্শিক ও সামাজিক সংগ্রামের প্রেক্ষাপটে পড়া দরকার।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 13: সময়ের বিষয়টি -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১৩. সময়ের বিষয়টি: كِتَابًا مَّوْقُوتًا</span>
    </h2>
  </div>

  <div class="p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4">
    <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
      إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا
    </p>

    <div class="border-t border-border/80 pt-3 space-y-2">
      <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">
        Innaṣ-ṣalāta kānat ʿalā al-muʾminīna kitāban mawqūtan.
      </p>
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed">
        “নিশ্চয়ই সালাত মুমিনদের ওপর নির্ধারিত একটি বিধান, নির্দিষ্ট সময়ের সঙ্গে।”
      </p>
    </div>
  </div>

  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: و ق ت (wāw-qāf-tā)</span>
      <span class="text-base font-bold font-serif text-foreground">مَوْقُوت (মাওকূত) — সুনির্দিষ্ট পর্যায় ও পরিমিতি</span>
    </div>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      এখানে <strong>مَوْقُوت (mawqūt)</strong> এসেছে <em>و ق ت</em> মূল থেকে, যার সঙ্গে নির্ধারিত সময়, পর্যায় বা সময়সীমার ধারণা যুক্ত।
    </p>

    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      প্রচলিত পাঠে এটিকে প্রতিদিন ঘড়ি ধরে নির্দিষ্ট পাঁচ ওয়াক্ত নামাজ আদায়ের অন্যতম দলীল হিসেবে ব্যবহার করা হয়। কিন্তু বিকল্প পাঠের ক্ষেত্রে মূল প্রশ্নটি অন্য জায়গায় উন্নীত হয়:
    </p>

    <div class="p-4 rounded-xl bg-background border border-primary/20">
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed italic">
        “‘মাওকূত’ কি কেবল একটি নির্দিষ্ট শারীরিক আচার পালনের ঘড়িভিত্তিক সময়কে নির্দেশ করে, নাকি প্রতিষ্ঠিত কোনো সামগ্রিক মহাজাগতিক ও সামাজিক কার্যক্রমের নির্ধারিত পর্যায়, পরিমিত মাত্রা ও সুসংবদ্ধ সময়কালকে নির্দেশ করে?”
      </p>
    </div>

    <p class="text-xs sm:text-sm font-serif text-muted-foreground pt-1">
      এই মৌলিক প্রশ্নের সমাধান নির্ভর করে <em>الصَّلَاة</em> শব্দটির অর্থ পুরো কুরআনের ব্যবহারের সঙ্গে কতটা সামঞ্জস্যপূর্ণভাবে নির্ধারণ করা হচ্ছে তার ওপর।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- CONCLUSION -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>উপসংহার: ৪:৮২ ফিল্টারে নিখুঁত সামঞ্জস্য</span>
    </h2>
  </div>

  <!-- ৪:৮২ কোট -->
  <div class="p-5 sm:p-6 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
    <div class="flex items-center gap-2 text-xs font-semibold text-primary">
      <span>চিরন্তন ঐশী মানদণ্ড — সূরা নিসা (৪:৮২)</span>
    </div>
    <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
      “তবে কি তারা কুরআন নিয়ে গভীর চিন্তা (তাদাব্বুর) করে না? যদি তা আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু অসঙ্গতি ও বৈপরীত্য খুঁজে পেত।”
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা নিসা ১০১–১০৩-এর প্রচলিত পাঠে সফর, ভয়, যুদ্ধ ও নির্দিষ্ট সময়ে শারীরিক সালাতের একটি খণ্ডকালীন কাঠামো পাওয়া যায়। তবে সূরা নিসার ৮২ নম্বর আয়াতের চিরন্তন ঘোষণা অনুযায়ী—কুরআনে কোনো বৈপরীত্য বা অসঙ্গতি থাকতে পারে না। এই মানদণ্ডকে সামনে রেখে যখন আমরা শব্দগুলোর মূল ভাষাতাত্ত্বিক সুরকে অবলোকন করি, তখন আপাত কৃত্রিম বিভাজনগুলো দূর হয়ে যায়।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    যখন আমরা ‘মালাইকা’-র মতো গুরুত্বপূর্ণ পরিভাষার ভাষাতাত্ত্বিক মূলকে কোনো স্বাধীন বা ভিন্ন সৃষ্টি সত্তা হিসেবে না দেখে, সরাসরি আল্লাহর একচ্ছত্র রাজকীয় ক্ষমতা ও শাসন কাঠামোর নির্বাহী চালিকাশক্তি বা নিয়ামক শক্তি (মালিক/মুলক) হিসেবে বিবেচনা করি, তখন কুরআনের পারস্পরিক নির্দেশনাসমূহের মধ্যে একটি অনন্য আধ্যাত্মিক ও তাত্ত্বিক গভীরতা প্রকাশ পায়।
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      আরবি ভাষার গভীরতম শব্দার্থতত্ত্ব (Semantics) অনুযায়ী, <strong>الصَّلَاة (সালাত)</strong> এবং <strong>صِلَة (সিলা)</strong>-এর মূল ভাষাগত উৎস অভিন্ন; যা মূলত আল্লাহর সার্বভৌম শাসনব্যবস্থার সাথে মানুষের <em>'কার্যকর সংযোগ ও যোগাযোগ'</em> নির্দেশ করে। একইভাবে <strong>أَسْلِحَة (আসলিহা)</strong> কেবল লোহার তৈরি জড় অস্ত্র নয়, বরং যেকোনো বৈরী পরিস্থিতি বা প্রতিপক্ষকে <em>'মোকাবিলার কার্যকর উপকরণ বা অকাট্য যুক্তি'</em>।
    </p>
  </div>

  <div class="p-5 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary">
    <p class="text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed">
      অতএব, ৪:৮২ আয়াতের নিরিখে এই বিকল্প পাঠটি কুরআনের আয়াতগুলোর মধ্যে কোনো অসামঞ্জস্য বা বৈপরীত্য তৈরি করে না; বরং তা আক্ষরিকতার সংকীর্ণ গণ্ডি পেরিয়ে কেয়ামত পর্যন্ত মানুষের প্রতিটি সামাজিক, বুদ্ধিবৃত্তিক ও আদর্শিক যোগাযোগের ক্ষেত্রে এক অনন্য, নিখুঁত এবং সুসংবদ্ধ মহাজাগতিক গাইডলাইন হিসেবে আত্মপ্রকাশ করে।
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

console.log('4. Updating public/sitemap.xml...');
const sitemapPath = path.resolve('public/sitemap.xml');
let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');

// Check if slug is already in sitemap
if (!sitemapContent.includes(articleSlug)) {
  const dateStr = now.toISOString().split('T')[0];
  const countMatch = sitemapContent.match(/<!-- সর্বমোট (\d+)টি প্রকাশিত আর্টিকেল -->/);
  let totalArticles = 276;
  if (countMatch) {
    totalArticles = parseInt(countMatch[1], 10) + 1;
    sitemapContent = sitemapContent.replace(countMatch[0], `<!-- সর্বমোট ${totalArticles}টি প্রকাশিত আর্টিকেল -->`);
  }

  const newUrlEntry = `  <url>
    <loc>https://wooniche.com/articles/${articleSlug}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;

  const marker = `<!-- সর্বমোট ${totalArticles}টি প্রকাশিত আর্টিকেল -->\n`;
  if (sitemapContent.includes(marker)) {
    sitemapContent = sitemapContent.replace(marker, marker + newUrlEntry);
  } else {
    // Fallback: place before closing urlset
    sitemapContent = sitemapContent.replace('</urlset>', newUrlEntry + '</urlset>');
  }
  fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
  console.log(`✅ public/sitemap.xml updated with new article (${totalArticles} total articles).`);
}

console.log('5. Generating Supabase SQL file...');
const sqlFilePath = path.resolve('scripts/insert_surah_nisa_101_103_salat_qasr_sajdah_article.sql');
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
console.log('✅ scripts/insert_surah_nisa_101_103_salat_qasr_sajdah_article.sql created successfully.');

// 6. Direct Supabase Upsert
if (SUPABASE_URL && SUPABASE_KEY) {
  console.log('6. Syncing to remote Supabase articles table...');
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

  const dbPayload = {
    id: fullArticle.id,
    slug: fullArticle.slug,
    title_bn: fullArticle.title_bn,
    title_en: fullArticle.title_en,
    excerpt_bn: fullArticle.excerpt_bn,
    excerpt_en: fullArticle.excerpt_en,
    content_bn: fullArticle.content_bn,
    content_en: fullArticle.content_en,
    cover_image_url: fullArticle.cover_image_url,
    published: fullArticle.published,
    published_at: fullArticle.published_at,
    created_at: fullArticle.created_at,
    updated_at: fullArticle.updated_at,
    author_id: fullArticle.author_id,
    category_id: fullArticle.category_id,
    tags: fullArticle.tags
  };

  const { data, error } = await supabase.from('articles').upsert(dbPayload, { onConflict: 'id' });
  if (error) {
    console.warn('⚠️ Supabase upsert note:', error.message);
  } else {
    console.log('✅ Successfully synced to Supabase articles table!');
  }
}

console.log('🎉 Article publication process complete!');

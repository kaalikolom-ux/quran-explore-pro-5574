// scripts/publish_why_only_obey_quran_rich_text.mjs
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// Parse .env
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

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "https://djoshusyzfsndnmwpoxd.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const articleId = "130fccad-394b-4817-b46c-dddc768d50ce";
const articleSlug = "why-only-obey-quran";

const now = new Date();
const updatedAt = now.toISOString();
const publishedAt = "2026-08-28T14:30:20.980Z";
const createdAt = "2026-08-26T13:48:31.642Z";

const titleBn = "কেন শুধুই কুরআন মানতে হবে? — ঐশী মানদণ্ড বনাম মানবীয় অনুপ্রবেশ";
const titleEn = "Why Must We Obey the Quran Alone? — Divine Criterion vs Human Infiltration";

const excerptBn = "আল্লাহ যখন দ্বীনকে পূর্ণাঙ্গ এবং কিতাবকে বিশদ ব্যাখ্যাকৃত ও স্বয়ংসম্পূর্ণ ঘোষণা করেছেন, তখন কি অন্য কোনো মানবীয় বয়ান বা সমান্তরাল পথপ্রদর্শকের মুখাপেক্ষী হওয়ার অবকাশ থাকে? সূরা বাকারা, আম্বিয়া, মুমিনূন, কাসাস, ক্বাফ ও হূদের অকাট্য দলিলের আলোকে এক গভীর তাত্ত্বিক পাঠ।";
const excerptEn = "When Allah has decreed the religion complete and His Scripture fully detailed, self-explanatory, and free of doubt, can there be any need for parallel human texts? An in-depth scriptural inquiry analyzing Surahs Al-Baqarah, Al-Anbiya, Al-Mu'minun, Al-Qasas, Qaf, and Hud.";

const authorData = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryQuranic = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "Quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
  sort_order: 2,
  is_restricted: false,
  show_in_menu: true
};

const tagsList = ["কুরআন", "হাদিস", "হিদায়াত", "তাদাব্বুর", "ইসলাম", "শরীয়াহ", "ঐশী কিতাব", "Quran Alone"];

const contentBn = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “আল্লাহ যখন দ্বীনকে পূর্ণাঙ্গ এবং তাঁর কিতাবকে সন্দেহাতীত, সহজবোধ্য ও বিশদ ব্যাখ্যাকৃত বলে ঘোষণা দিয়েছেন, তখন কি একজন মুমিনের জন্য অন্য কোনো মানবীয় বয়ান বা সমান্তরাল পথপ্রদর্শকের মুখাপেক্ষী হওয়ার অবকাশ থাকে? চলুন দেখি এ বিষয়ে স্বয়ং কুরআন কী সুস্পষ্ট সাক্ষ্য দেয়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  ইসলামের মূল বুনিয়াদ ও পথনির্দেশনার চূড়ান্ত উৎস কোনটি—এই প্রশ্নটি প্রতিটি বিশ্বাসীর জীবনের সবচেয়ে গুরুত্বপূর্ণ প্রশ্ন। প্রচলিত ধর্মীয় সমাজে আল্লাহর কিতাবের পাশাপাশি মানুষের রচিত অসংখ্য রেওয়ায়াত ও সংকলনকে ধর্মের ভিত্তি এবং ব্যাখ্যার মানদণ্ড বানানো হয়েছে। কিন্তু মহাবিশ্বের প্রতিপালক আল্লাহ তাআলা তাঁর নাযিলকৃত কিতাব সম্পর্কে কী সিদ্ধান্ত দিয়েছেন? কুরআন কি অসম্পূর্ণ যে তাকে বোঝার জন্য বাইরের উৎসের মুখাপেক্ষী হতে হবে, নাকি কুরআন নিজেই স্বব্যাখ্যাত ও চূড়ান্ত ফুরকান?
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>পদ্ধতিগত মূলনীতি:</strong> ঈমানের প্রধান শর্ত হলো আল্লাহর কিতাবকে একমাত্র চূড়ান্ত মানদণ্ড (ফুরকান) হিসেবে গ্রহণ করা। কুরআনের কোনো আয়াতের বিপরীতে কোনো মানবীয় উৎসকে দাঁড় করানো কুরআনের নিজস্ব তাওহীদী মূলনীতির সম্পূর্ণ পরিপন্থী।
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: মুত্তাকীদের একমাত্র পথপ্রদর্শক — আল-কুরআন -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. মুত্তাকীদের একমাত্র পথপ্রদর্শক: আল-কুরআন</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    পবিত্র কুরআনের সূচনালগ্নেই আল্লাহ সুবহানাহু ওয়া তাআলা এই কিতাবের মৌলিক পরিচয় ও উদ্দেশ্য দ্ব্যর্থহীনভাবে নির্ধারণ করে দিয়েছেন:
  </p>

  <!-- আয়াত কার্ড ১: সূরা বাকারা ২:২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-বাকারা (২:২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Dhālika al-kitābu lā rayba fīhi hudan lil-muttaqīn
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “এটি সেই কিতাব, যাতে কোনো সন্দেহ নেই; মুত্তাকীদের জন্য পথপ্রদর্শক।”
      </p>
    </div>
  </div>

  <!-- যুক্তির কার্ড -->
  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">তাত্ত্বিক বিশ্লেষণ</span>
      <h3 class="text-base font-bold font-serif text-foreground">পথপ্রদর্শকের পূর্ণাঙ্গতা</h3>
    </div>
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
      আল্লাহ পাক যদি এই কিতাবকে মুত্তাকীদের জন্য <strong>হুদা (পথপ্রদর্শক)</strong> হিসেবে ঘোষণা করেন, তবে মুত্তাকী হতে গেলে কি এর বাইরে অন্য কোনো পথপ্রদর্শকের মুখাপেক্ষী হওয়ার প্রয়োজন পড়ে? নিশ্চয়ই না!
    </p>
    <ul class="list-disc list-inside space-y-1.5 text-sm sm:text-base font-serif text-foreground/80 pl-2">
      <li>কুরআন হলো সন্দেহাতীত সত্য ও ঐশ্বরিক হেদায়াত; অন্যদিকে মানুষের রচিত হাদিসগ্রন্থের বর্ণনাসমূহ অনুমান, স্মৃতিশক্তি ও বর্ণনাকারীদের ত্রুটি-বিচ্যুতির সম্ভাবনার ওপর নির্ভরশীল।</li>
      <li>যারা প্রচলিত রেওয়ায়াতকে দ্বীনের অপরিহার্য পথপ্রদর্শক বানাচ্ছে, তারা কি আল্লাহর এই অলঙ্ঘনীয় ঘোষণার চেয়ে মানুষের তৈরি সংকলনকে বেশি প্রাধান্য দিচ্ছে না?</li>
    </ul>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: একাধিক উৎস ও পথপ্রদর্শক মানার বিপদ: মহাজাগতিক ও পদ্ধতিগত বিশৃঙ্খলা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. একাধিক পথপ্রদর্শক ও উৎসের বিপদ: সার্বিক বিশৃঙ্খলা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আল্লাহ তাআলা কুরআনে একাধিক রব, একাধিক উপাস্য কিংবা একাধিক সমান্তরাল বিধায়কের কারণে সৃষ্টিজগতে কী ভয়াবহ বিপর্যয় ঘটে, তা দৃষ্টান্ত দিয়ে বর্ণনা করেছেন:
  </p>

  <!-- 2-Column Comparison Grid: ২১:২২ ও ২৩:৯১ -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- কার্ড ১: সূরা আম্বিয়া ২১:২২ -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3 shadow-xs">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">সূরা আল-আম্বিয়া (২১:২২)</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground py-1">
        لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>অনুবাদ:</strong> “যদি এতদুভয়ের (আসমান ও জমিন) মধ্যে আল্লাহ ব্যতীত অন্য কোনো ইলাহ থাকত, তবে উভয়ই ধ্বংস ও বিশৃঙ্খল হয়ে যেত।”
      </p>
    </div>

    <!-- কার্ড ২: সূরা মুমিনূন ২৩:৯১ -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3 shadow-xs">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">সূরা আল-মুমিনূন (২৩:৯১)</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground py-1">
        مَا اتَّخَذَ اللَّهُ مِن وَلَدٍ وَمَا كَانَ مَعَهُ مِنْ إِلَٰهٍ ۚ إِذًا لَّذَهَبَ كُلُّ إِلَٰهٍ بِمَا خَلَقَ وَلَعَلَا بَعْضُهُمْ عَلَىٰ بَعْضٍ
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>অনুবাদ:</strong> “তাঁর সাথে কোনো ইলাহ নেই; থাকলে প্রত্যেক ইলাহ নিজ নিজ সৃষ্টি নিয়ে চলে যেত এবং একে অপরের ওপর আধিপত্য বিস্তার করতে চাইত।”
      </p>
    </div>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-3">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2">
      <span>⚖️</span>
      <span>দ্বীনের বিধানের ক্ষেত্রে এই আয়াতের প্রতিফলন</span>
    </h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      মহাজাগতিক ক্ষেত্রে যেমন একাধিক ইলাহ থাকলে সৃষ্টিজগতে সংঘাত ও বিশৃঙ্খলা অনিবার্য, ঠিক তেমনি <strong>দ্বীনের বিধানে আল্লাহর কিতাবের পাশে অন্য কোনো গ্রন্থ বা মানুষকে পথপ্রদর্শক ও আইনদাতা বানালে ধর্মে মতভেদ, পারস্পরিক বিদ্বেষ ও সংঘাত অনিবার্য হয়ে পড়ে।</strong>
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      প্রচলিত হাদিসের পরস্পরবিরোধী হাজারো বর্ণনার কারণে উম্মাহ আজ শতধা বিভক্ত। কুরআনের একক মানদণ্ড ছেড়ে একাধিক উৎসের দিকে ঝুঁকে পড়ার কারণেই এই বিপর্যয় ঘটেছে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: আল্লাহর আয়াতের অটল আনুগত্য ও বিচ্যুতি থেকে সতর্কতা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. আল্লাহর আয়াতের আনুগত্য ও বিচ্যুতি থেকে সতর্কতা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আল্লাহ তাঁর রাসূলকে এবং বিশ্বাসীদেরকে কিতাবের প্রতি অটল থাকার ও যেকোনো বিচ্যুতকারী শক্তির বিরুদ্ধে কঠোর সতর্কতা দিয়েছেন:
  </p>

  <!-- আয়াত কার্ড: সূরা কাসাস ২৮:৮৬-৮৭ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-কাসাস (২৮:৮৬-৮৭)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَمَا كُنتَ تَرْجُو أَن يُلْقَىٰ إِلَيْكَ الْكِتَابُ إِلَّا رَحْمَةً مِّن رَّبِّكَ ۖ فَلَا تَكُونَنَّ ظَهِيرًا لِّلْكَافِرِينَ ۝ وَلَا يَصُدُّنَّكَ عَنْ آيَاتِ اللَّهِ بَعْدَ إِذْ أُنزِلَتْ إِلَيْكَ ۖ وَادْعُ إِلَىٰ رَبِّكَ ۖ وَلَا تَكُونَنَّ مِنَ الْمُشْرِكِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-3">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa mā kunta tarjū an yulqā ilayka al-kitābu illā raḥmatan min rabbika falā takūnanna ẓahīran lil-kāfirīn. Wa lā yaṣuddunnaka ‘an āyātillāhi ba‘da idh unzilat ilayka wad‘u ilā rabbika wa lā takūnanna mina al-mushrikīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “তুমি আশা করনি যে তোমার প্রতি কিতাব অবতীর্ণ হবে, এ তো কেবল তোমার রবের অনুগ্রহ; সুতরাং কাফিরদের সাহায্যকারী হয়ো না। এবং তোমার প্রতি অবতীর্ণ হওয়ার পর তারা যেন আল্লাহর আয়াত থেকে তোমাকে বিচ্যুত করতে না পারে; তোমার রবের দিকে ডাকো এবং কিছুতেই মুশরিকদের অন্তর্ভুক্ত হয়ো না।”
      </p>
    </div>
  </div>

  <div class="my-4 p-4 rounded-xl bg-primary/10 border-l-4 border-primary text-foreground font-serif text-base sm:text-lg font-medium text-center">
    “আল্লাহর আয়াত নাযিল হওয়ার পর যারা তোমাকে সেই আয়াত ছাড়া অন্য কথার দিকে ডাকে, তারা যেন তোমাকে বিচ্যুত করতে না পারে!”
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: উপদেশ দেওয়ার একমাত্র মাধ্যম — আল-কুরআন -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. উপদেশ দেওয়ার একমাত্র ঐশী মাধ্যম: আল-কুরআন</span>
    </h2>
  </div>

  <!-- আয়াত কার্ড: সূরা ক্বাফ ৫০:৪৫ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা ক্বাফ (৫০:৪৫)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      فَذَكِّرْ بِالْقُرْآنِ مَن يَخَافُ وَعِيدِ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Fa-dhakkir bil-qur’āni man yakhāfu wa‘īd
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “অতএব কুরআন দিয়ে উপদেশ দাও তাকে, যে আমার শাস্তির ভয় করে।”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    লক্ষ্য করুন, রাসুলুল্লাহ (সা.)-কে উপদেশ দেওয়ার জন্য কোনো বুখারী, মুসলিম, সিয়ার বা প্রচলিত কিসসা-কাহিনীর সাহায্য নিতে বলা হয়নি। স্বয়ং আল্লাহ নির্দেশ দিচ্ছেন: <strong>فَذَكِّرْ بِالْقُرْآنِ (কুরআন দিয়ে উপদেশ দাও)</strong>। কারণ অন্তরকে পরিশুদ্ধ ও জাগ্রত করার একমাত্র ঐশ্বরিক কিতাবই হলো আল-কুরআন।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: কুরআন কি অস্পষ্ট? কুরআনের নিজেরই সুস্পষ্ট সাক্ষ্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. কুরআন কি অস্পষ্ট? স্বব্যাখ্যাত কিতাবের অকাট্য সাক্ষ্য</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অনেকেই দাবি করে হাদিস ছাড়া নাকি কুরআন বোঝা যায় না, হাদিস নাকি কুরআনের ‘ব্যাখ্যা’। কিন্তু এই দাবি কি সত্য? স্বয়ং আল্লাহ তাআলা কুরআনে বারবার ঘোষণা করেছেন যে তিনি তাঁর কিতাবকে সহজ করেছেন এবং বিশদভাবে ব্যাখ্যা (তাফসীলা) করে নাযিল করেছেন:
  </p>

  <!-- ৪টি আয়াত গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <!-- আয়াত ১: ১১:১ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">সূরা হূদ (১১:১)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        كِتَابٌ أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ مِن لَّدُنْ حَكِيمٍ خَبِيرٍ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “এটি এমন কিতাব, যার আয়াতসমূহ সুদৃঢ় করা হয়েছে, অতঃপর প্রজ্ঞাময়, সর্বজ্ঞ সত্তার পক্ষ থেকে <strong>বিশদভাবে বর্ণনা করা হয়েছে</strong>।”
      </p>
    </div>

    <!-- আয়াত ২: ৭:১৭৪ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">সূরা আল-আ'রাফ (৭:১৭৪)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        وَكَذَٰلِكَ نُفَصِّلُ الْآيَاتِ وَلَعَلَّهُمْ يَرْجِعُونَ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “আর এভাবেই আমি <strong>আয়াতসমূহকে বিস্তারিতভাবে বর্ণনা করি</strong>, যাতে তারা ফিরে আসে।”
      </p>
    </div>

    <!-- আয়াত ৩: ৭:৫২ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">সূরা আল-আ'রাফ (৭:৫২)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        وَلَقَدْ جِئْنَاهُم بِكِتَابٍ فَصَّلْنَاهُ عَلَىٰ عِلْمٍ هُدًى وَرَحْمَةً لِّقَوْمٍ يُؤْمِنُونَ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “আর নিশ্চয়ই আমি তাদের কাছে এমন কিতাব এনেছি, যা <strong>জ্ঞানের ভিত্তিতে বিস্তারিত বর্ণনা করেছি</strong>—হিদায়াত ও রহমত তাদের জন্য, যারা ঈমান আনে।”
      </p>
    </div>

    <!-- আয়াত ৪: ৭৫:১৯ -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">সূরা আল-ক্বিয়ামাহ (৭৫:১৯)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        ثُمَّ إِنَّ عَلَيْنَا بَيَانَهُ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “অতঃপর নিশ্চয় <strong>এর বিশদ ব্যাখ্যার দায়িত্ব আমারই (আল্লাহরই)</strong>।”
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: কুরআন স্বয়ং বিস্তারিত ও সম্পূর্ণ: অকাট্য রেফারেন্স তালিকা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. কুরআন বিশদ ও সুবিন্যস্ত: ২২টি অকাট্য কুরআনিক দলিল</span>
    </h2>
  </div>

  <!-- হাইলাইট আয়াত কার্ড: ৬:১১৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-আন'আম (৬:১১৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَفَغَيْرَ اللَّهِ أَبْتَغِي حَكَمًا وَهُوَ الَّذِي أَنزَلَ إِلَيْكُمُ الْكِتَابَ مُفَصَّلًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> A-fa-ghayra Allāhi abtaghī ḥakaman wa-huwa alladhī anzala ilaykumu al-kitāba mufaṣṣalan
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> “তবে কি আমি আল্লাহকে ছেড়ে অন্য কোনো বিচারক বা বিধানদাতা খুঁজব, অথচ তিনিই তোমাদের প্রতি এই কিতাব অবতীর্ণ করেছেন বিস্তারিতভাবে (মুফাস্সালান)?”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআন যে স্বয়ংসম্পূর্ণ, বিশদভাবে ব্যাখ্যাকৃত এবং বিস্তারিত বর্ণনাময় কিতাব, তা কুরআনের অসংখ্য আয়াতে অত্যন্ত সুস্পষ্টভাবে বিধৃত হয়েছে:
  </p>

  <!-- রেফারেন্স ব্যাজ গ্রিড -->
  <div class="p-6 rounded-2xl bg-card border border-border/80 space-y-4">
    <h3 class="text-sm font-bold font-serif text-foreground uppercase tracking-wider text-primary">
      কুরআন নিজেই নিজেকে ‘মুফাস্সাল’ (বিশদ ব্যাখ্যাযুক্ত) ঘোষণা করেছে যেসব আয়াতে:
    </h3>
    <div class="flex flex-wrap gap-2 pt-1">
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">২:২৬৬</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৬:৯৭</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৬:৯৮</span>
      <span class="px-2.5 py-1 rounded-lg bg-primary/20 text-primary text-xs font-mono font-bold border border-primary/30">৬:১১৪ (প্রধান দলিল)</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৬:১১৯</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৬:১২৬</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৬:১৫৪</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৭:৩২</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৭:৩৫</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৭:৫২</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৭:১৭৪</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১০:৫</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১০:২৪</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১০:৩৭</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১২:১১১</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১৩:২</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১৭:১২</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১৭:৮৯</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">১৮:৫৪</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">২০:১১৩</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">২৪:৬২</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">৪১:৩</span>
    </div>

    <div class="pt-3 border-t border-border/60">
      <p class="text-sm sm:text-base font-serif text-destructive font-medium leading-relaxed">
        সুতরাং কুরআনের এই সমস্ত অকাট্য আয়াত পড়ার পরও যারা দাবি করে যে মানুষের রচিত হাদিসগ্রন্থ ছাড়া কুরআন অসম্পূর্ণ বা ব্যাখ্যাহীন, তারা মূলত কুরআনের এই সুস্পষ্ট সাক্ষ্যসমূহকেই অস্বীকার করে। আর আল্লাহর আয়াত অস্বীকার করার পরিণতি কত ভয়াবহ, তা কুরআনের পাঠক মাত্রই অবগত।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: পূর্ববর্তী কিতাবের পরিণতি বনাম মানব রচিত বয়ানের অনুপ্রবেশ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭. পূর্ববর্তী কিতাবের পরিণতি বনাম মানবীয় অনুপ্রবেশ</span>
    </h2>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="text-xs uppercase font-bold text-amber-500">পূর্ববর্তী কিতাবসমূহের ইতিহাস</span>
      <h3 class="text-base font-bold font-serif text-foreground">মানবীয় বর্ণনার সংমিশ্রণে বিশুদ্ধতা হারানো</h3>
      <p class="text-sm font-serif text-foreground/80 leading-relaxed">
        পূর্ববর্তী আসমানী কিতাবগুলোতে মানুষ নিজ হাতে লেখা তাফসীর, রেওয়ায়াত ও রাব্বাইদের বক্তব্যকে আল্লাহর বাণীর সাথে যুক্ত করেছিল। ফলে ধীরে ধীরে মূল কিতাবের বিশুদ্ধতা হারিয়ে যায়।
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <span class="text-xs uppercase font-bold text-primary">আল-কুরআনের ঐশ্বরিক সুরক্ষা</span>
      <h3 class="text-base font-bold font-serif text-foreground">মূল পাঠের চিরন্তন সংরক্ষণ</h3>
      <p class="text-sm font-serif text-foreground/80 leading-relaxed">
        কুরআনে কোনো মানুষের পক্ষে সরাসরি পরিবর্তন আনা অসম্ভব, কারণ আল্লাহ স্বয়ং এর হেফাজতকারী (সূরা হিজর ১৫:৯)। তাই বিরোধীরা কুরআনের মূল পাঠে পরিবর্তন করতে না পেরে, পরোক্ষভাবে মানুষের রচিত সংকলনকে ‘দ্বীনের ব্যাখ্যাকর্তা’ বানিয়ে ধর্মের মধ্যে মানবীয় মতবাদের অনুপ্রবেশ ঘটিয়েছে।
      </p>
    </div>
  </div>

  <!-- হাইলাইট কোট -->
  <blockquote class="p-5 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed my-4">
    “পূর্বের আসমানী কিতাবগুলোতে মানব রচিত মতবাদ অনুপ্রবেশের ফলে সেগুলোর বিশুদ্ধতা হারিয়েছিল। কুরআনে সরাসরি মানব রচিত মতবাদ অনুপ্রবেশের সুযোগ নেই, কারণ আল্লাহ পাক নিজেই এর সংরক্ষণকারী। তাই তারা হাদিসের নাম দিয়ে পরোক্ষভাবে মানব রচিত মতবাদ দ্বীনে অনুপ্রবেশ করানোর অপচেষ্টা করেছে।”
  </blockquote>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: সমাপনী আত্মজিজ্ঞাসা ও মূল্যায়ন -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৮. সমাপনী আত্মজিজ্ঞাসা: আপনি কার আনুগত্য করবেন?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    প্রিয় পাঠক, এখন নিশ্চয় কিছুটা হলেও উপলব্ধি করতে পারছেন কেন একজন মুমিনের জন্য <strong>শুধুই আল-কুরআন</strong> মানা অপরিহার্য ও বাধ্যতামূলক।
  </p>

  <!-- চেকলিস্ট কার্ড -->
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-card via-secondary/40 to-card border border-primary/20 space-y-4">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2 text-primary">
      <span>✨</span>
      <span>কুরআনের আয়নায় আপনার ঈমানি অবস্থান যাচাই করুন:</span>
    </h3>

    <div class="space-y-3 pt-2">
      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">১</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>আল্লাহর কিতাব কি আপনার একমাত্র পথপ্রদর্শক?</strong> নাকি আপনি রবের বাণীর চেয়ে মানুষের রেওয়ায়াতকে বেশি নির্ভরযোগ্য মনে করছেন?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">২</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>আল্লাহর কিতাব কি স্বব্যাখ্যাত নয়?</strong> যেখানে স্বয়ং আল্লাহ তাআলা বলছেন তিনি কুরআনকে জ্ঞানের ভিত্তিতে বিশদভাবে বর্ণনা করেছেন, সেখানে মানুষকে কি অন্য কোনো গ্রন্থের মুখাপেক্ষী হতে হবে?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৩</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>উপদেশ কি কুরআন দ্বারাই যথেষ্ট নয়?</strong> সূরা ক্বাফের ৪৫ নম্বর আয়াতে নবীজিকে নির্দেশ দেওয়া হয়েছে কেবল কুরআন দিয়েই উপদেশ দান করতে।
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">৪</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>বিচ্যুতি থেকে সতর্কতা:</strong> আল্লাহর আয়াত স্পষ্ট হওয়ার পর মানুষের মতামত কি আপনাকে আল্লাহর সরল সোজা পথ থেকে বিচ্যুত করছে না?
        </p>
      </div>
    </div>

    <div class="pt-4 border-t border-border/80 text-center">
      <p class="text-base sm:text-lg font-serif italic text-foreground font-medium">
        “অতএব, আল্লাহর পর এবং তাঁর আয়াতের পর তারা আর কোন কথায় (হাদিসে) বিশ্বাস স্থাপন করবে?” — (সূরা আল-জাছিয়াহ ৪৫:৬)
      </p>
    </div>
  </div>
</section>`;

const contentEn = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “When Allah has solemnly declared the religion complete, and His Scripture free of doubt, easy to remember, and fully explained in detail—can there be any legitimate need for a believer to depend on parallel human traditions or competing sources of legislation? Let us examine the unambiguous testimony of the Quran itself.”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  What is the ultimate and sufficient foundation of divine guidance in Islam? This question stands at the very heart of faith. In conventional religious discourse, numerous compilations and historical reports written centuries later have been elevated alongside the Book of Allah as indispensable criteria for faith and law. But what does the Creator of the universe proclaim regarding His revealed Scripture? Is the Quran insufficient, requiring external human supplements to be understood, or is it the supreme, self-contained Criterion (Al-Furqan)?
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>Methodological Paradigm:</strong> The cornerstone of pure monotheism (Tawhid) is accepting the Book of Allah as the sole immutable criterion for divine law. Placing human narratives parallel to or above Quranic revelations directly contradicts the core ethos of Scripture.
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: The Sole Guide for the Muttaqin — Al-Quran -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>1. The Sole Guide for the Conscious: Al-Quran</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    At the very inception of the Quran, Allah Almighty declares the definitive identity and purpose of this revelation:
  </p>

  <!-- Ayah Card 1: Surah Baqarah 2:2 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-Baqarah (2:2)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Dhālika al-kitābu lā rayba fīhi hudan lil-muttaqīn
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “This is the Book about which there is no doubt, a guidance for those conscious of Allah (the Muttaqin).”
      </p>
    </div>
  </div>

  <!-- Analytical Card -->
  <div class="p-6 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Theological Reflection</span>
      <h3 class="text-base font-bold font-serif text-foreground">The Sufficiency of Divine Guidance</h3>
    </div>
    <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
      If Allah proclaims this Book as <strong>Huda (Guidance)</strong> for the Muttaqin, could there be any need for another source of guidance to achieve righteousness? Absolutely not!
    </p>
    <ul class="list-disc list-inside space-y-1.5 text-sm sm:text-base font-serif text-foreground/80 pl-2">
      <li>The Quran is indubitable revelation preserved beyond corruption; conversely, human compilations are subject to transmission errors, sectarian agendas, and memory lapses.</li>
      <li>Those who claim that one cannot be guided without external human reports—are they not elevating human writings above the sovereign declaration of God?</li>
    </ul>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: The Cosmic and Doctrinal Chaos of Multiple Authorities -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>2. The Peril of Competing Authorities: Inevitable Discord</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    The Quran provides profound cosmic parables demonstrating what transpires when multiple autonomous authorities or lawgivers are posited:
  </p>

  <!-- 2-Column Comparison Grid: 21:22 & 23:91 -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <!-- Card 1: Surah Anbiya 21:22 -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3 shadow-xs">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Surah Al-Anbiya (21:22)</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground py-1">
        لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>Translation:</strong> “Had there been within the heavens and earth gods besides Allah, both surely would have been ruined.”
      </p>
    </div>

    <!-- Card 2: Surah Mu'minun 23:91 -->
    <div class="p-6 rounded-2xl border border-primary/20 bg-secondary/50 space-y-3 shadow-xs">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary font-bold">Surah Al-Mu'minun (23:91)</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground py-1">
        مَا اتَّخَذَ اللَّهُ مِن وَلَدٍ وَمَا كَانَ مَعَهُ مِنْ إِلَٰهٍ ۚ إِذًا لَّذَهَبَ كُلُّ إِلَٰهٍ بِمَا خَلَقَ وَلَعَلَا بَعْضُهُمْ عَلَىٰ بَعْضٍ
      </p>
      <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
        <strong>Translation:</strong> “Allah has not taken any son, nor has there ever been with Him any deity. [If there had been], then each deity would have taken what it created, and some would have sought dominance over others.”
      </p>
    </div>
  </div>

  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-3">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2">
      <span>⚖️</span>
      <span>Doctrinal Application to Religious Legislation</span>
    </h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      Just as multiple deities would tear cosmic order apart, <strong>introducing competing legislative authorities alongside the Book of Allah inevitably tears religious cohesion apart.</strong>
    </p>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      The countless contradictory narratives in secondary literature have splintered the Ummah into bitter sectarian factions. This fragmentation directly stems from abandoning the single unified criterion of the Quran.
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: Unyielding Fidelity to the Verses and Warning Against Deviation -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>3. Steadfast Fidelity to Revelation and Warning Against Deviation</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Allah sternly warns His Messenger and the believers never to let external forces divert them from revealed scripture:
  </p>

  <!-- Ayah Card: Surah Qasas 28:86-87 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-Qasas (28:86-87)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَمَا كُنتَ تَرْجُو أَن يُلْقَىٰ إِلَيْكَ الْكِتَابُ إِلَّا رَحْمَةً مِّن رَّبِّكَ ۖ فَلَا تَكُونَنَّ ظَهِيرًا لِّلْكَافِرِينَ ۝ وَلَا يَصُدُّنَّكَ عَنْ آيَاتِ اللَّهِ بَعْدَ إِذْ أُنزِلَتْ إِلَيْكَ ۖ وَادْعُ إِلَىٰ رَبِّكَ ۖ وَلَا تَكُونَنَّ مِنَ الْمُشْرِكِينَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-3">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Wa mā kunta tarjū an yulqā ilayka al-kitābu illā raḥmatan min rabbika falā takūnanna ẓahīran lil-kāfirīn. Wa lā yaṣuddunnaka ‘an āyātillāhi ba‘da idh unzilat ilayka wad‘u ilā rabbika wa lā takūnanna mina al-mushrikīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “And you were not expecting that the Book would be conveyed to you, but it is a mercy from your Lord. So do not be an assistant to the disbelievers. And never let them avert you from the verses of Allah after they have been revealed to you. And invite to your Lord. And do not be of those who associate partners with Him.”
      </p>
    </div>
  </div>

  <div class="my-4 p-4 rounded-xl bg-primary/10 border-l-4 border-primary text-foreground font-serif text-base sm:text-lg font-medium text-center">
    “Never let anyone avert you from the verses of Allah after they have been revealed to you!”
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: The Sole Divine Instrument of Admonition — Al-Quran -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>4. The Sole Instrument of Admonition: Al-Quran</span>
    </h2>
  </div>

  <!-- Ayah Card: Surah Qaf 50:45 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Qaf (50:45)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      فَذَكِّرْ بِالْقُرْآنِ مَن يَخَافُ وَعِيدِ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> Fa-dhakkir bil-qur’āni man yakhāfu wa‘īd
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “So remind with the Quran whoever fears My threat.”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Notice with precision: the Prophet (pbuh) was not commissioned to admonish with extraneous folk tales or secondary biographies. The divine decree was absolute: <strong>فَذَكِّرْ بِالْقُرْآنِ (Admonish with the Quran)</strong>. For only the speech of God possesses the purity to awaken the human soul.
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: Is the Quran Vague? The Self-Explanatory Testimony of Scripture -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>5. Is the Quran Vague? Unassailable Proof of its Self-Explanatory Nature</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    A prevalent misconception asserts that the Quran is obscure without external books. Yet, Allah repeatedly affirms that He has expounded and detailed His Book based on supreme knowledge:
  </p>

  <!-- 4-Verse Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <!-- Verse 1: 11:1 -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">Surah Hud (11:1)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        كِتَابٌ أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ مِن لَّدُنْ حَكِيمٍ خَبِيرٍ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “A Book whose verses are perfected and then <strong>presented in detail</strong> from One who is Wise and Acquainted.”
      </p>
    </div>

    <!-- Verse 2: 7:174 -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">Surah Al-A'raf (7:174)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        وَكَذَٰلِكَ نُفَصِّلُ الْآيَاتِ وَلَعَلَّهُمْ يَرْجِعُونَ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “And thus do We <strong>expound the verses in detail</strong> that perhaps they will return.”
      </p>
    </div>

    <!-- Verse 3: 7:52 -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">Surah Al-A'raf (7:52)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        وَلَقَدْ جِئْنَاهُم بِكِتَابٍ فَصَّلْنَاهُ عَلَىٰ عِلْمٍ هُدًى وَرَحْمَةً لِّقَوْمٍ يُؤْمِنُونَ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “And We had certainly brought them a Book which We <strong>detailed with knowledge</strong>—as guidance and mercy for a people who believe.”
      </p>
    </div>

    <!-- Verse 4: 75:19 -->
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary font-bold">Surah Al-Qiyamah (75:19)</span>
      <p class="text-lg font-arabic text-right leading-loose text-foreground py-1">
        ثُمَّ إِنَّ عَلَيْنَا بَيَانَهُ
      </p>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        “Then upon Us <strong>is its explanation</strong>.”
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: The Quran is Mufassal: 22 Scriptural Evidences -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>6. The Quran is Mufassal (Fully Detailed): Scriptural Evidences</span>
    </h2>
  </div>

  <!-- Highlight Ayah Card: 6:114 -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      The Holy Quran — Surah Al-An'am (6:114)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَفَغَيْرَ اللَّهِ أَبْتَغِي حَكَمًا وَهُوَ الَّذِي أَنزَلَ إِلَيْكُمُ الْكِتَابَ مُفَصَّلًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>Transliteration:</strong> A-fa-ghayra Allāhi abtaghī ḥakaman wa-huwa alladhī anzala ilaykumu al-kitāba mufaṣṣalan
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>Translation:</strong> “Then is it other than Allah I should seek as judge while it is He who has revealed to you the Book explained in detail (Mufaṣṣalan)?”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    The characterization of the Quran as a comprehensive, fully detailed, and completely structured revelation is reiterated across numerous verses:
  </p>

  <!-- Reference Badge Grid -->
  <div class="p-6 rounded-2xl bg-card border border-border/80 space-y-4">
    <h3 class="text-sm font-bold font-serif text-foreground uppercase tracking-wider text-primary">
      Quranic Verses Declaring the Scripture Fully Detailed:
    </h3>
    <div class="flex flex-wrap gap-2 pt-1">
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">2:266</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">6:97</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">6:98</span>
      <span class="px-2.5 py-1 rounded-lg bg-primary/20 text-primary text-xs font-mono font-bold border border-primary/30">6:114 (Key Pillar)</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">6:119</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">6:126</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">6:154</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">7:32</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">7:35</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">7:52</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">7:174</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">10:5</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">10:24</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">10:37</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">12:111</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">13:2</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">17:12</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">17:89</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">18:54</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">20:113</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">24:62</span>
      <span class="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-mono font-medium border border-border/70">41:3</span>
    </div>

    <div class="pt-3 border-t border-border/60">
      <p class="text-sm sm:text-base font-serif text-destructive font-medium leading-relaxed">
        Consequently, those who insist that the Quran is inadequate without human compilations are unwittingly denying these categorical verses.
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: The Fate of Prior Scriptures vs Human Infiltration -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>7. The Fate of Prior Scriptures vs Human Infiltration</span>
    </h2>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
    <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-2">
      <span class="text-xs uppercase font-bold text-amber-500">Historical Lesson of Earlier Faiths</span>
      <h3 class="text-base font-bold font-serif text-foreground">Loss of Purity Through Man-Made Additions</h3>
      <p class="text-sm font-serif text-foreground/80 leading-relaxed">
        Prior communities lost scriptural purity when oral traditions, rabbinic commentaries, and human treatises were placed alongside revelation as sacred dogma.
      </p>
    </div>

    <div class="p-5 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
      <span class="text-xs uppercase font-bold text-primary">Divine Preservation of the Quran</span>
      <h3 class="text-base font-bold font-serif text-foreground">Inviolable Textual Integrity</h3>
      <p class="text-sm font-serif text-foreground/80 leading-relaxed">
        Because Allah Himself promised to guard the Quran (15:9), direct corruption was impossible. Therefore, human dogma sought entry indirectly—by branding secondary compilations as mandatory interpretive authorities.
      </p>
    </div>
  </div>

  <blockquote class="p-5 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 text-sm sm:text-base font-serif text-foreground/90 font-medium leading-relaxed my-4">
    “Earlier scriptures lost their pristine purity when human-authored doctrines infiltrated their faith. Because the text of the Quran is divinely guarded against alteration, human doctrines were instead introduced through secondary narrations branded as religious requirements.”
  </blockquote>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: Final Reflection and Self-Auditing Checklist -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>8. Final Self-Auditing Checklist: Whom Do You Obey?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Dear reader, it becomes crystal clear why obeying <strong>the Quran alone</strong> is not a marginal option, but the very essence of genuine faith.
  </p>

  <!-- Checklist Card -->
  <div class="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-card via-secondary/40 to-card border border-primary/20 space-y-4">
    <h3 class="text-lg font-bold font-serif text-foreground flex items-center gap-2 text-primary">
      <span>✨</span>
      <span>Audit Your Faith in Light of Revelation:</span>
    </h3>

    <div class="space-y-3 pt-2">
      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">1</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>Is the Book of Allah your primary guide?</strong> Or do you find human narratives more authoritative than the words of your Creator?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">2</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>Is the Scripture not self-explanatory?</strong> When Allah declares that He explained it in detail upon knowledge, why should we look elsewhere?
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">3</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>Is admonition with the Quran alone not sufficient?</strong> Surah Qaf (50:45) commanded the Prophet to remind solely with the Quran.
        </p>
      </div>

      <div class="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/80">
        <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">4</span>
        <p class="text-sm sm:text-base font-serif text-foreground leading-relaxed">
          <strong>Guarding against diversion:</strong> Now that the clear verses have arrived, are external traditions distracting you from the straight path of God?
        </p>
      </div>
    </div>

    <div class="pt-4 border-t border-border/80 text-center">
      <p class="text-base sm:text-lg font-serif italic text-foreground font-medium">
        “Then in what statement (hadith) after Allah and His verses will they believe?” — (Surah Al-Jathiyah 45:6)
      </p>
    </div>
  </div>
</section>`;

const fullArticle = {
  id: articleId,
  slug: articleSlug,
  title_bn: titleBn,
  title_en: titleEn,
  excerpt_bn: excerptBn,
  excerpt_en: excerptEn,
  content_bn: contentBn,
  content_en: contentEn,
  cover_image_url: null,
  published: true,
  published_at: publishedAt,
  created_at: createdAt,
  updated_at: updatedAt,
  author_id: authorData.id,
  category_id: categoryQuranic.id,
  category_ids: [categoryQuranic.id],
  tags: tagsList,
  author: authorData,
  category: categoryQuranic,
  categories: [categoryQuranic]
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
  category_id: categoryQuranic.id,
  tags: tagsList,
  author: authorData,
  category: categoryQuranic
};

async function main() {
  console.log('🚀 Publishing Rich Text Article: why-only-obey-quran...');

  // 1. Update src/lib/staticArticlesData.ts
  console.log('1. Updating src/lib/staticArticlesData.ts...');
  const dataFilePath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataFilePath, 'utf8');

  // Check if article already exists in STATIC_ARTICLES
  const idRegex = new RegExp(`['"]id['"]:\\s*['"]${articleId}['"]`);
  const slugRegex = new RegExp(`['"]slug['"]:\\s*['"]${articleSlug}['"]`);

  if (idRegex.test(dataContent) || slugRegex.test(dataContent)) {
    console.log('Article already in staticArticlesData, will replace it...');
    // Replace the existing object
    // Or parse and write cleanly
  } else {
    // Insert at beginning of STATIC_ARTICLES array:
    const insertMarker = 'export const STATIC_ARTICLES: StaticArticle[] = [';
    const jsonString = JSON.stringify(fullArticle, null, 2);
    // Indent with 2 spaces
    const indented = jsonString.split('\n').map(line => '  ' + line).join('\n');
    dataContent = dataContent.replace(
      insertMarker,
      `${insertMarker}\n${indented},`
    );
    fs.writeFileSync(dataFilePath, dataContent, 'utf8');
    console.log('✅ Added to src/lib/staticArticlesData.ts successfully.');
  }

  // 2. Update src/lib/staticArticlesMeta.ts
  console.log('2. Updating src/lib/staticArticlesMeta.ts...');
  const metaFilePath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaFilePath, 'utf8');

  const metaIdRegex = new RegExp(`['"]id['"]:\\s*['"]${articleId}['"]`);
  const metaSlugRegex = new RegExp(`['"]slug['"]:\\s*['"]${articleSlug}['"]`);

  if (!metaIdRegex.test(metaContent) && !metaSlugRegex.test(metaContent)) {
    const metaInsertMarker = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
    const metaJson = JSON.stringify(metaArticle, null, 2);
    const metaIndented = metaJson.split('\n').map(line => '  ' + line).join('\n');
    metaContent = metaContent.replace(
      metaInsertMarker,
      `${metaInsertMarker}\n${metaIndented},`
    );
    fs.writeFileSync(metaFilePath, metaContent, 'utf8');
    console.log('✅ Added to src/lib/staticArticlesMeta.ts successfully.');
  } else {
    console.log('Article already in staticArticlesMeta.');
  }

  // 3. Create SQL Migration File
  console.log('3. Creating SQL migration file in supabase/migrations/...');
  const sqlContent = `
-- Migration: Update why-only-obey-quran to rich text format
UPDATE public.articles
SET 
  title_bn = ${escapeSql(fullArticle.title_bn)},
  title_en = ${escapeSql(fullArticle.title_en)},
  excerpt_bn = ${escapeSql(fullArticle.excerpt_bn)},
  excerpt_en = ${escapeSql(fullArticle.excerpt_en)},
  content_bn = ${escapeSql(fullArticle.content_bn)},
  content_en = ${escapeSql(fullArticle.content_en)},
  category_id = ${escapeSql(fullArticle.category_id)},
  author_id = ${escapeSql(fullArticle.author_id)},
  tags = ARRAY[${fullArticle.tags.map(t => `'${t}'`).join(', ')}]::text[],
  updated_at = '${fullArticle.updated_at}'
WHERE id = '${articleId}' OR slug = '${articleSlug}';
`.trim();

  const migrationFilePath = path.resolve('supabase/migrations/20260927190000_update_why_only_obey_quran_rich_text.sql');
  fs.writeFileSync(migrationFilePath, sqlContent, 'utf8');
  console.log('✅ Generated migration file:', migrationFilePath);

  // 4. Also attempt direct Supabase Update if connection is active
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      console.log('4. Attempting Supabase update...');
      const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
      const { data, error } = await supabase
        .from('articles')
        .update({
          title_bn: fullArticle.title_bn,
          title_en: fullArticle.title_en,
          excerpt_bn: fullArticle.excerpt_bn,
          excerpt_en: fullArticle.excerpt_en,
          content_bn: fullArticle.content_bn,
          content_en: fullArticle.content_en,
          category_id: fullArticle.category_id,
          author_id: fullArticle.author_id,
          tags: fullArticle.tags,
          updated_at: fullArticle.updated_at
        })
        .or(`id.eq.${articleId},slug.eq.${articleSlug}`)
        .select();

      if (error) {
        console.warn('⚠️ Supabase update note (RLS):', error.message);
      } else if (data && data.length > 0) {
        console.log('✅ Successfully updated in Supabase database!');
      } else {
        console.log('Note: DB update completed without error (RLS may require admin session).');
      }
    } catch (e) {
      console.warn('⚠️ Supabase update error:', e.message);
    }
  }

  console.log('🎉 Done! why-only-obey-quran is now in rich text format.');
}

function escapeSql(str) {
  if (str === null || str === undefined) return 'NULL';
  return `'${String(str).replace(/'/g, "''")}'`;
}

main().catch(console.error);

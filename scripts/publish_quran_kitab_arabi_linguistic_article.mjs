import fs from 'fs';
import path from 'path';

const articleId = "e8a93140-5c62-4f87-99d0-67890abcdef1";
const articleSlug = "quran-kitab-arabi-linguistic-analysis-beyond-conventional-views";

const now = new Date();
const publishedAt = now.toISOString();
const createdAt = now.toISOString();
const updatedAt = now.toISOString();

const titleBn = "কুরআন, কিতাব ও ‘আরবি’: প্রচলিত ধারণার বাইরে কুরআনিক শব্দতত্ত্বের আলোকে এক গভীর অনুসন্ধান";
const titleEn = "Quran, Kitab, and 'Arabi': A Deep Inquiry Beyond Conventional Views in Light of Quranic Lexicology";

const excerptBn = "কুরআন কি কেবল ১১৪ সূরার বাঁধাই করা একটি প্রাচীন আরবি বই, নাকি মানুষের অন্তর্জাগতিক চেতনা ও প্রতিটি জাতির বোধগম্য ভাষায় প্রকাশিত এক জীবন্ত নির্দেশিকা? সূরা ইউসুফ, নাহল, কিয়ামাহ ও ইব্রাহীমের আলোকে ‘আরবি’, ‘আ‘জামী’, ‘কিতাব’ ও ‘কুরআন’-এর ভাষাতাত্ত্বিক গবেষণা।";
const excerptEn = "Is the Quran merely a bound historical Arabic book of 114 surahs, or an active manifestation of internal human consciousness and lucid guidance in every people's tongue? A linguistic and theological study by Alam M analyzing 'Arabi', 'A'jami', 'Kitab', and 'Quran'.";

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
  "আরবি শব্দতত্ত্ব",
  "কিতাবুল মুবীন",
  "আ‘জামী",
  "উম্মুল কিতাব",
  "তাদাব্বুর",
  "আলম এম."
];

const richHtmlContent = `
<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “সাধারণভাবে সমাজে একটি বদ্ধমূল ধারণা রয়েছে যে, ‘কুরআন’ মানে ১১৪টি সূরায় সন্নিবেশিত মলাটবদ্ধ একটি নির্দিষ্ট ভৌগোলিক ভাষার ধর্মীয় পুস্তক; আর ‘আরবি’ বলতে মধ্যপ্রাচ্যের ঐতিহ্যবাহী জাতিগত ভাষাকেই বোঝায়। কিন্তু স্বয়ং কুরআনের আয়াতগুলো যখন গভীর পর্যবেক্ষণ ও ভাষাতাত্ত্বিক সূত্রে বিশ্লেষণ করা হয়, তখন এই ধারণার সামনে মৌলিক কিছু প্রশ্ন উন্মোচিত হয়। কুরআন কি কেবল একটি অক্ষরের সমষ্টি, নাকি মানুষের অন্তর্জাগতিক চেতনা ও বোধের এক জীবন্ত প্রকাশ?”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  কোনো ধর্মীয় টেক্সটকে সঠিকভাবে বুঝতে হলে তার নিজস্ব পরিভাষাগুলোকে তার নিজস্ব ব্যবহারের আলোকেই বিশ্লেষণ করা অপরিহার্য। কুরআনে ব্যবহৃত <strong>‘আল-কিতাব’ (Al-Kitāb)</strong>, <strong>‘আল-কুরআন’ (Al-Qur’ān)</strong>, <strong>‘আরবি’ (‘Arabiyy)</strong> এবং <strong>‘আ‘জামী’ (A‘jamiyy)</strong> শব্দগুলোর মূল ধাতু ও কুরআনিক প্রয়োগ বিশ্লেষণ করলে স্পষ্ট হয়ে ওঠে যে, এই ধারণাগুলো কেবল একটি আঞ্চলিক সীমারেখা বা কাগজের বাঁধাই করা অবয়বের চেয়ে বহুগুণে গভীর, সর্বজনীন ও জ্ঞানতাত্ত্বিক।
</p>

<div class="p-4 sm:p-5 rounded-xl border border-primary/20 bg-primary/5 my-6">
  <div class="flex items-center gap-2 text-primary font-bold text-sm tracking-wide uppercase mb-1">
    <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
    গবেষণার মূল ফ্রেমওয়ার্ক
  </div>
  <p class="text-base font-serif text-foreground/90 leading-relaxed">
    এই নিবন্ধে কোনো মনগড়া ব্যাখ্যার আশ্রয় না নিয়ে সরাসরি পবিত্র কুরআনের সুস্পষ্ট আয়াতসমূহ, আরবি মূলধাতু (Roots) এবং পারস্পরিক সম্পর্কের ভিত্তিতে ‘কিতাব’, ‘কুরআন’ ও ‘আরবি’র প্রকৃত স্বরূপ অনুসন্ধান করা হয়েছে।
  </p>
</div>

<hr class="my-8 border-border/80" />

<!-- SECTION 1: কিতাবুল মুবীন কী? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১. ‘কিতাবুল মুবীন’ (Kitābul Mubīn) কী এবং কার জন্য স্পষ্ট?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা ইউসুফের প্রথম আয়াতেই আল্লাহ তাআলা এই কিতাবের প্রধান বৈশিষ্ট্য তুলে ধরেছেন:
  </p>

  <!-- আয়াত কার্ড ১২:১ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা ইউসুফ (১২:১)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Alif-Lām-Rā. Tilka āyātu al-kitābi al-mubīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> আলিফ-লাম-রা; এগুলো সুস্পষ্ট কিতাবের আয়াত।
      </p>
    </div>
  </div>

  <!-- শব্দতাত্ত্বিক বিশ্লেষণ: মুবীন -->
  <div class="p-5 rounded-2xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ب ي ن (ba-ya-na)</span>
      <span class="text-base font-bold font-serif text-foreground">الْمُبِينِ (আল-মুবীন)</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>ب ي ن</strong> ধাতুর অর্থ হলো এমন কিছু যা স্বয়ং পরিষ্কার, দ্ব্যর্থহীন, প্রকাশিত এবং যা অন্য বিষয়কে স্পষ্ট ও সহজবোধ্য করে তোলে। অর্থাৎ <strong>‘কিতাবুল মুবীন’ (Kitābul Mubīn)</strong> হলো এমন কিতাব বা বার্তা যা প্রত্যেকের নিকট স্পষ্ট ও সহজে বোধগম্য।
    </p>
  </div>

  <div class="p-4 sm:p-5 rounded-xl border-l-4 border-amber-500 bg-amber-500/10 space-y-2">
    <h3 class="text-base font-bold font-serif text-foreground">বুদ্ধিবৃত্তিক প্রশ্ন:</h3>
    <p class="text-base font-serif leading-relaxed text-foreground/90">
      এখন প্রশ্ন হলো—একটি নির্দিষ্ট আঞ্চলিক ভাষার ১১৪ সূরার মলাটবদ্ধ গ্রন্থ কি পৃথিবীর সকল মানুষের কাছে সরাসরি সহজবোধ্য? একজন বাংলা, চীনা, স্প্যানিশ বা সোয়াহিলি ভাষাভাষী মানুষের কাছে কি অনুবাদ ও নিজস্ব ভাষা ব্যতিরেকে এটি স্বয়ংক্রিয়ভাবে ‘মুবীন’ বা সুস্পষ্ট হতে পারে? এই প্রশ্নটিই পরবর্তী আয়াতের গভীর তাৎপর্যের দিকে দৃষ্টি নিবদ্ধ করে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 2: আরবি কুরআন ও আকলের সম্পর্ক -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>২. ‘আরবি কুরআন’ (Qur’ānan ‘Arabiyyan) এবং বুদ্ধি (আকল)-এর সম্পর্ক</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা ইউসুফের দ্বিতীয় আয়াতে বলা হয়েছে:
  </p>

  <!-- আয়াত কার্ড ১২:২ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা ইউসুফ (১২:২)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Innā anzalnāhu qur’ānan ‘arabiyyan la‘allakum ta‘qilūn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> নিশ্চয়ই আমরা এটি নাযিল করেছি ‘আরবি কুরআন’ রূপে, যাতে তোমরা বুদ্ধি ব্যবহার করতে পারো (আকল খাটাও)।
      </p>
    </div>
  </div>

  <div class="p-5 rounded-2xl border-l-4 border-primary bg-primary/5 space-y-3">
    <h3 class="text-base font-bold font-serif text-foreground">প্রচলিত ব্যাখ্যার অসঙ্গতি:</h3>
    <p class="text-base font-serif leading-relaxed text-foreground/90">
      পরম্পরাগত সাধারণ ব্যাখ্যা বলে—যেহেতু এটি মধ্যপ্রাচ্যের আরবি ভাষায় নাযিল হয়েছে, তাই মানুষ বুদ্ধি ব্যবহার করতে পারবে। কিন্তু এই যুক্তি গভীরভাবে পর্যবেক্ষণ করলে বড় ধরনের প্রশ্ন দেখা দেয়:
    </p>
    <ul class="text-sm sm:text-base font-serif text-foreground/90 space-y-2 list-disc list-inside">
      <li>তবে কি মধ্যপ্রাচ্যের ভৌগোলিক ভাষা না জানলে কোনো মানুষ আকল বা বুদ্ধি খাটাতে অক্ষম?</li>
      <li>পৃথিবীর কোটি কোটি বাংলা, হিন্দি, ইংরেজি, ফরাসি কিংবা মান্দারিন ভাষাভাষী মানুষ কি বুদ্ধিহীন?</li>
      <li>সৃষ্টিকর্তা কি এমন কোনো শর্ত আরোপ করবেন যা বিশ্বের সিংহভাগ মানুষের পক্ষে তার মাতৃভাষার বাইরে সরাসরি পালন করা অসম্ভব?</li>
    </ul>
    <p class="text-base font-serif leading-relaxed text-foreground/90 font-medium pt-2">
      এই আপাত দ্বন্দ্ব নিরসনের একমাত্র উপায় হলো—কুরআনে স্বয়ং <strong>‘আরবি’ (‘Arabiyy)</strong> শব্দটিকে কীভাবে সংজ্ঞায়িত করা হয়েছে তা অনুসন্ধান করা।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 3: আরবির বিপরীত শব্দ কি? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৩. ‘আরবি’র বিপরীত শব্দ কী? — কুরআনিক বৈপরীত্যের মানদণ্ড</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের যেকোনো শব্দের প্রকৃত তাৎপর্য উন্মোচিত হয় তার বিপরীত শব্দের (Antonym) ব্যবহারের মাধ্যমে। কুরআন স্বয়ং ‘আরবি’র বিপরীতে যে শব্দটি স্থাপন করেছে তা হলো <strong>‘আ‘জামী’ (أَعْجَمِيّ / A‘jamiyy)</strong>।
  </p>

  <!-- আয়াত কার্ড ১৬:১০৩ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নাহল (১৬:১০৩)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      لِّسَانُ الَّذِي يُلْحِدُونَ إِلَيْهِ أَعْجَمِيٌّ وَهَٰذَا لِسَانٌ عَرَبِيٌّ مُّبِينٌ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Lisānu alladhī yulḥidūna ilayhi a‘jamiyyun wa-hādhā lisānun ‘arabiyyun mubīn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> তারা যার প্রতি ইঙ্গিত করে তার ভাষা আ‘জামী (অস্পষ্ট/দুর্বোধ্য), আর এটি হলো সুস্পষ্ট আরবি ভাষা।
      </p>
    </div>
  </div>

  <!-- আয়াত কার্ড ৪১:৪৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা ফুসসিলাত (৪১:৪৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَوْ جَعَلْنَاهُ قُرْآنًا أَعْجَمِيًّا لَّقَالُوا لَوْلَا فُصِّلَتْ آيَاتُهُ ۖ أَأَعْجَمِيٌّ وَعَرَبِيٌّ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-law ja‘alnāhu qur’ānan a‘jamiyyan la-qālū lawlā fuṣṣilat āyātuhu, a-a‘jamiyyun wa-‘arabiyy.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> আর যদি আমরা একে আ‘জামী (দুর্বোধ্য/অস্পষ্ট) কুরআন করতাম, তবে তারা বলত, “এর আয়াতসমূহ বিশদভাবে বলা হলো না কেন? বার্তা কি আ‘জামী (দুর্বোধ্য), আর সম্বোধিত ব্যক্তি কি আরবি (স্পষ্টভাষী)?”
      </p>
    </div>
  </div>

  <!-- শব্দমূল বিশ্লেষণ ও দ্বিমুখী কলাম -->
  <div class="my-6">
    <h3 class="text-lg font-semibold font-serif text-foreground mb-3">ভাষাতাত্ত্বিক ধাতু বিশ্লেষণ: ع ر ب বনাম ع ج م</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-5 rounded-xl border border-primary/30 bg-primary/5 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-lg font-arabic font-bold text-primary">عَرَبِيّ — আরবি</span>
          <span class="text-xs font-mono px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">ع ر ب</span>
        </div>
        <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
          <strong>ع ر ب (ʿa-ra-ba):</strong> প্রকাশ করা, স্পষ্ট করা, প্রাঞ্জল ও সহজে বোধগম্য করে তোলা। আরবি ব্যাকরণে ‘ই‘রাব’ (الإعرাব) বলা হয় কারণ তা বাক্যের অন্তর্গত ভাব ও অর্থকে স্পষ্টভাবে প্রকাশ করে। অতএব, ‘আরবি’ মানে যা স্বয়ং প্রকাশমান, প্রাঞ্জল ও পরিষ্কার।
        </p>
      </div>

      <div class="p-5 rounded-xl border border-border/80 bg-secondary/40 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-lg font-arabic font-bold text-foreground">أَعْجَمِيّ — আ‘জামী</span>
          <span class="text-xs font-mono px-2 py-0.5 rounded bg-foreground/10 text-foreground font-bold">ع ج م</span>
        </div>
        <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
          <strong>ع ج م (ʿa-ja-ma):</strong> অস্পষ্ট হওয়া, দুর্বোধ্য হওয়া, জিহ্বায় জড়তা থাকা বা যা বোঝা যায় না। মুখে খাদ্য থাকলে কথা অস্পষ্ট হওয়াকে আরবিতে ‘আজমা’ বলা হয়। অতএব, ‘আ‘জামী’ মানে যা অচেনা, দুর্বোধ্য ও অস্পষ্ট।
        </p>
      </div>
    </div>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/60 border border-primary/20 space-y-2">
    <h3 class="text-base font-bold font-serif text-primary">কুরআনিক সিদ্ধান্ত:</h3>
    <p class="text-base font-serif leading-relaxed text-foreground/90">
      কুরআনের নিজস্ব প্রয়োগে ‘আরবি’ হলো যা মানুষের কাছে <strong>সুস্পষ্ট, সহজবোধ্য ও প্রাঞ্জল</strong>; আর ‘আ‘জামী’ হলো যা মানুষের কাছে <strong>অস্পষ্ট, দুর্বোধ্য ও অচেনা</strong>। একজন বাংলাভাষীর কাছে যখন তার নিজের ভাষায় বার্তা স্পষ্ট হয়, তখন সেই ভাষাই তার জন্য ‘আরবি’ (প্রাঞ্জল ও বোধগম্য)। বিপরীতে, যে ভাষা সে বোঝে না (হোক তা চীনা, রুশ বা হিব্রু), তা-ই তার নিকট ‘আ‘জামী’।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 4: কুরআন শব্দের অর্থ ও প্রক্রিয়া -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৪. ‘কুরআন’ (Qur’ān) শব্দের অর্থ: নিশ্চল বই নাকি জীবন্ত সংকলন ও প্রকাশ?</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সূরা আল-কিয়ামাহ-তে স্বয়ং আল্লাহ তাআলা ‘কুরআন’-এর সংজ্ঞা ও প্রক্রিয়াকে একটি ধারাবাহিক বুদ্ধিবৃত্তিক অভিযাত্রা হিসেবে উপস্থাপন করেছেন:
  </p>

  <!-- আয়াত কার্ড ৭৫:১৭-১৯ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-কিয়ামাহ (৭৫:১৭–১৯)
    </div>
    
    <div class="space-y-4">
      <div>
        <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
          إِنَّ عَلَيْنَا جَمْعَهُ وَقُرْآنَهُ ۝ فَإِذَا قَرَأْنَاهُ فَاتَّبِعْ قُرْآنَهُ ۝ ثُمَّ إِنَّ عَلَيْنَا بَيَانَهُ
        </p>
      </div>

      <div class="border-t border-border/80 pt-3 space-y-2">
        <p class="text-sm font-sans text-muted-foreground italic leading-relaxed">
          <strong>উচ্চারণ:</strong> Innā ‘alaynā jam‘ahu wa-qur’ānah. Fa-idhā qara’nāhu fattabi‘ qur’ānah. Thumma innā ‘alaynā bayānah.
        </p>
        
        <div class="text-base font-serif text-foreground space-y-1">
          <p><strong>১৭:</strong> নিশ্চয়ই একে একত্রিত (সংকলন) করা এবং প্রকাশ/পাঠ করা আমাদেরই দায়িত্ব।</p>
          <p><strong>১৮:</strong> সুতরাং যখন তা প্রকাশিত/পাঠ করা হয়, তখন সেই সংকলন ও প্রকাশের অনুসরণ করো।</p>
          <p><strong>১৯:</strong> তারপর নিশ্চয়ই এর বিশদ ব্যাখ্যা করার দায়িত্ব আমাদের।</p>
        </div>
      </div>
    </div>
  </div>

  <!-- ধাতু বিশ্লেষণ: ক্ব-র-আ -->
  <div class="p-5 rounded-xl border border-border/80 bg-card/60 space-y-3">
    <div class="flex items-center gap-2">
      <span class="px-3 py-1 rounded text-xs font-mono bg-primary/10 text-primary font-bold">ধাতু: ق ر أ (qa-ra-a)</span>
      <span class="text-base font-bold font-serif text-foreground">قُرْآن (কুরআন)</span>
    </div>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      <strong>ق ر أ</strong> ধাতুর মৌলিক অর্থ হলো কোনো কিছুকে একত্রিত করা, সুসংহতভাবে সংকলন করা এবং ক্রমান্বয়ে প্রকাশ করা। এখানে কুরআন কোনো মলাটবদ্ধ জড় কাগজের বই নয়; বরং এটি হলো সত্যের সংকলন, প্রকাশের প্রক্রিয়া এবং আল্লাহর পক্ষ থেকে তার জীবন্ত ব্যাখ্যা।
    </p>
  </div>

  <!-- সহজবোধ্যতার অঙ্গীকার -->
  <div class="my-6 p-6 rounded-2xl bg-secondary/50 border border-primary/20 space-y-3">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      পবিত্র কুরআন — সূরা আল-ক্বামার (৫৪:১৭, ২২, ৩২, ৪০)
    </div>
    <p class="text-2xl font-arabic text-right leading-loose text-foreground font-medium">
      وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ
    </p>
    <p class="text-sm font-sans text-muted-foreground italic">
      <strong>উচ্চারণ:</strong> Wa-laqad yassarnā al-qur’āna lidh-dhikri fahal min muddakir.
    </p>
    <p class="text-base font-serif text-foreground">
      <strong>অনুবাদ:</strong> আর আমরা নিশ্চয়ই কুরআনকে স্মরণের জন্য সহজ করে দিয়েছি; অতএব কোনো শিক্ষা গ্রহণকারী আছে কি?
    </p>
    <p class="text-sm sm:text-base font-serif text-muted-foreground border-t border-border/60 pt-2">
      যদি কুরআন কেবল একটি বিশেষ আঞ্চলিক ভাষায় সীমাবদ্ধ হতো, তবে বিশ্বের ৯৫% অ-আরবিভাষী মানুষের জন্য তা স্মরণে ‘সহজ’ হতো না। কুরআন সহজ তখনই, যখন তা মানুষের নিজস্ব ভাষা ও চেতনার সঙ্গে সরাসরি সংযোগ স্থাপন করে।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 5: ‘হাযাল কুরআন’ এবং সমস্ত উদাহরণের দাবি -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৫. ‘হাযাল কুরআন’ (Hādhā al-Qur’ān): সমস্ত উদাহরণের কুরআনিক দাবি</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে বারবার <strong>‘হাযাল কুরআন’ (هَٰذَا الْقُرْآن — এই কুরআন)</strong> শব্দযুগল ব্যবহার করে একটি যুগান্তকারী ঘোষণা দেওয়া হয়েছে:
  </p>

  <!-- আয়াত কার্ড ১৭:৮৯ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা বনী ইসরাঈল (১৭:৮৯)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَلَقَدْ صَرَّفْنَا لِلنَّاسِ فِي هَٰذَا الْقُرْآنِ مِن كُلِّ مَثَلٍ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-laqad ṣarrafnā lin-nāsi fī hādhā al-qur’āni min kulli mathal.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> আর অবশ্যই আমরা মানুষের জন্য এই কুরআনে সব ধরনের উদাহরণ বিশদভাবে বর্ণনা করেছি।
      </p>
    </div>
  </div>

  <p class="text-sm font-serif text-muted-foreground">
    (অনুরূপ ঘোষণা এসেছে সূরা আল-কাহাফ ১৮:৫৪, সূরা আর-রূম ৩০:৫৮ এবং সূরা আয-যুমার ৩৯:২৭ আয়াতে)।
  </p>

  <!-- গভীর চিন্তার বিশ্লেষণ -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card/70 border border-border/80 space-y-4">
    <h3 class="text-lg font-bold font-serif text-primary">এই ঘোষণার দার্শনিক ও প্রায়োগিক তাৎপর্য:</h3>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      এখন প্রশ্ন হলো—একটি ১১৪ সূরার বাঁধাই করা পুস্তকে কি রক্তচাপ নিয়ন্ত্রণ, ডায়াবেটিস চিকিৎসা, মানসিক স্বাস্থ্য, কম্পিউটার বিজ্ঞান, মহাকাশ প্রকৌশল ইত্যাদির বাস্তব উদাহরণ সরাসরি লেখা আছে? নিশ্চয়ই তা নেই।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium border-t border-border/60 pt-3">
      তাহলে “আমরা সব রকম উদাহরণ বিশদ করেছি” এই ঐশী দাবি কীভাবে সত্য হয়? এর উত্তর হলো—কুরআন কোনো পার্থিব বিষয়ের ডেটাবেজ নয়; বরং এটি মানুষের চেতনার জন্য প্রয়োজনীয় প্রতিটি মৌলিক মানবিক, নৈতিক ও অস্তিত্বিক সংকটের সার্বিক সূত্র ও নীতিমালার এক জীবন্ত আধার।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 6: আল-কিতাব আমাদের ভেতরেই -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৬. ‘আল-কিতাব’ (Al-Kitāb): মানুষের ভেতরে নিহিত সহজাত লিপি</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে ‘কিতাব’ শব্দটিকে এমনভাবে উপস্থাপন করা হয়েছে যা মানুষের মন, বিবেক ও সহজাত ফিতরাতের সঙ্গে নিবিড়ভাবে যুক্ত।
  </p>

  <!-- ৩টি আয়াত সম্বলিত গ্রিড -->
  <div class="space-y-4 my-6">
    <!-- আয়াত ১: ২:১৪৬ -->
    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <div class="flex items-center justify-between text-xs font-semibold text-primary uppercase">
        <span>সূরা আল-বাকারা (২:১৪৬)</span>
        <span class="font-mono">الْكِتَاب</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground">
        الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمُ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Alladhīna ātaynāhumu al-kitāba ya‘rifūnahu kamā ya‘rifūna abnā’ahum.
      </p>
      <p class="text-sm font-serif text-foreground/90">
        “যাদেরকে আমরা কিতাব দিয়েছি, তারা তা চেনে যেভাবে নিজেদের সন্তানকে চেনে।”
      </p>
      <p class="text-xs font-serif text-primary border-t border-border/60 pt-1">
        মানসিক পরিচিতি: একজন পিতা বা মাতা যেভাবে বিনা দ্বিধায় নিজের সন্তানকে চেনে, কিতাবের সত্যতাও অন্তরের ভেতরে তেমনই স্বতস্ফূর্তভাবে পরিচিত।
      </p>
    </div>

    <!-- আয়াত ২: ১৭:১৪ -->
    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <div class="flex items-center justify-between text-xs font-semibold text-primary uppercase">
        <span>সূরা বনী ইসরাঈল (১৭:১৪)</span>
        <span class="font-mono">اقْرَأْ كِتَابَكَ</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground">
        اقْرَأْ كِتَابَكَ كَفَىٰ بِنَفْسِكَ الْيَوْمَ عَلَيْكَ حَسِيبًا
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Iqra’ kitābaka kafā binafsika al-yawma ‘alayka ḥasībā.
      </p>
      <p class="text-sm font-serif text-foreground/90">
        “পাঠ করো তোমার কিতাব; আজ তোমার নিজের হিসাবের জন্য তুমি নিজেই যথেষ্ট।”
      </p>
      <p class="text-xs font-serif text-primary border-t border-border/60 pt-1">
        সহজাত আমলনামা ও লিপি: প্রত্যেকের নিজের কর্মকাণ্ড, অনুভূতি ও বিবেকের সংকলনই তার নিজের কিতাব।
      </p>
    </div>

    <!-- আয়াত ৩: ২১:১০ -->
    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <div class="flex items-center justify-between text-xs font-semibold text-primary uppercase">
        <span>সূরা আল-আম্বিয়া (২১:১০)</span>
        <span class="font-mono">فِيهِ ذِكْرُكُمْ</span>
      </div>
      <p class="text-xl font-arabic text-right leading-loose text-foreground">
        لَقَدْ أَنزَلْنَا إِلَيْكُمْ كِتَابًا فِيهِ ذِكْرُكُمْ ۖ أَفَلَا تَعْقِلُونَ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Laqad anzalnā ilaykum kitāban fīhi dhikrukum afalā ta‘qilūn.
      </p>
      <p class="text-sm font-serif text-foreground/90">
        “আমরা তোমাদের কাছে এমন এক কিতাব নাযিল করেছি যাতে রয়েছে তোমাদেরই আলোচনা/স্মরণ; তবে কি তোমরা বুদ্ধি খাটাবে না?”
      </p>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অতএব, <strong>الْكِتَاب (আল-কিতাব)</strong> কেবল বাহিরের কোনো বস্তু নয়; এটি আমাদের মনের গভীরে প্রোথিত সচেতনতা, অস্তিত্বের বিধিবিধান এবং স্রষ্টার সঙ্গে সম্পর্কের অন্তর্গত সহজাত লিপি।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 7: সবার জন্য নিজের ভাষায় বার্তা -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৭. সবার জন্য নিজ নিজ ভাষায় ঐশী বার্তা</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ঐশী বার্তার প্রচার ও অনুধাবনে ভাষার ভূমিকা কী—সূরা ইব্রাহীমে আল্লাহ তাআলা তা দ্ব্যর্থহীন ভাষায় ঘোষণা করেছেন:
  </p>

  <!-- আয়াত কার্ড ১৪:৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা ইব্রাহীম (১৪:৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَمَا أَرْسَلْنَا مِن رَّسُولٍ إِلَّا بِلِسَانِ قَوْمِهِ لِيُبَيِّنَ لَهُمْ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa-mā arsalnā mir-rasūlin illā bi-lisāni qawmihī li-yubayyina lahum.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> আর আমরা প্রত্যেক রাসূলকেই কেবল তার জাতির নিজস্ব ভাষায় পাঠিয়েছি, যাতে সে তাদের কাছে স্পষ্টভাবে ব্যাখ্যা করতে পারে।
      </p>
    </div>
  </div>

  <!-- আয়াত কার্ড ৪৪:৫৮ -->
  <div class="my-6 p-6 rounded-2xl bg-card/60 border border-border/80 space-y-3">
    <div class="text-xs font-semibold uppercase tracking-wider text-primary">
      পবিত্র কুরআন — সূরা আদ-দুখান (৪৪:৫৮)
    </div>
    <p class="text-xl font-arabic text-right leading-loose text-foreground font-medium">
      فَإِنَّمَا يَسَّرْنَاهُ بِلِسَانِكَ لَعَلَّهُمْ يَتَذَكَّرُونَ
    </p>
    <p class="text-sm font-sans text-muted-foreground italic">
      <strong>উচ্চারণ:</strong> Fa-innamā yassarnāhu bi-lisānika la‘allahum yatadhakkarūn.
    </p>
    <p class="text-base font-serif text-foreground">
      <strong>অনুবাদ:</strong> আমরা তো তোমার ভাষায় একে সহজ করে দিয়েছি, যাতে তারা স্মরণ করতে ও শিক্ষা গ্রহণ করতে পারে।
    </p>
  </div>

  <div class="p-5 rounded-2xl border-l-4 border-primary bg-primary/5 space-y-2">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
      যদি আল্লাহর অপরিবর্তনীয় নীতিই হয় যে প্রতিটি বার্তা মানুষের নিজস্ব ভাষায় পৌঁছাতে হবে যাতে তা স্পষ্ট হয়—তাহলে মানবজাতির জন্য প্রেরিত সর্বশেষ ও সর্বজনীন বার্তা কেন শুধু একটি বিশেষ আঞ্চলিক ভাষায় সীমাবদ্ধ থাকবে?
    </p>
    <p class="text-base font-serif leading-relaxed text-foreground/90">
      বাস্তবতা হলো: ওহীর বাণী সব যুগেই মানুষের বোধগম্য ভাষায় নেমে আসে। যখন একজন মানুষ তার নিজের মাতৃভাষায় সত্যকে গভীরভাবে অনুধাবন করে, তখনই ওহীর প্রকৃত লক্ষ্য অর্জিত হয়।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 8: আল-কিতাবের বিশালতা ও উম্মুল কিতাব -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৮. আল-কিতাবের অসীম ব্যাপ্তি ও ‘উম্মুল কিতাব’</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আল্লাহর বাণীর বিশালতা কোনো জাগতিক খাতা বা বাঁধাই করা গ্রন্থে কখনোই সমাপ্ত হতে পারে না। কুরআন নিজেই সেই অসীমতাকে রূপক ও প্রত্যক্ষতায় বর্ণনা করেছে:
  </p>

  <!-- তুলনামূলক গ্রিড: সমুদ্রের কালি ও বৃক্ষের কলম -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-3">
      <div class="text-xs font-semibold uppercase text-primary">সূরা আল-কাহাফ (১৮:১০৯)</div>
      <p class="text-lg font-arabic text-right leading-loose text-foreground">
        قُل لَّوْ كَانَ الْبَحْرُ مِدَادًا لِّكَلِمَاتِ رَبِّي لَنَفِدَ الْبَحْرُ قَبْلَ أَن تَنفَدَ كَلِمَاتُ رَبِّي
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Qul law kāna al-baḥru midādan li-kalimāti rabbī lanafida al-baḥru qabla an tanfada kalimātu rabbī...
      </p>
      <p class="text-sm font-serif text-foreground/90">
        “বল, সমুদ্র যদি আমার রবের বাণী লেখার কালি হতো, তবে আমার রবের বাণী নিঃশেষ হওয়ার আগেই সমুদ্র নিঃশেষ হয়ে যেত...”
      </p>
    </div>

    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-3">
      <div class="text-xs font-semibold uppercase text-primary">সূরা লুকমান (৩১:২৭)</div>
      <p class="text-lg font-arabic text-right leading-loose text-foreground">
        وَلَوْ أَنَّمَا فِي الْأَرْضِ مِن شَجَرَةٍ أَقْلَامٌ وَالْبَحْرُ يَمُدُّهُ مِن بَعْدِهِ سَبْعَةُ أَبْحُرٍ مَّا نَفِدَتْ كَلِمَاتُ اللَّهِ
      </p>
      <p class="text-xs font-sans text-muted-foreground italic">
        Wa-law annamā fī al-arḍi min shajaratin aqlāmun wal-baḥru yamudduhu mim-ba‘dihī sab‘atu abḥurin mā nafidat kalimātu Allāh.
      </p>
      <p class="text-sm font-serif text-foreground/90">
        “পৃথিবীর সমস্ত বৃক্ষ যদি কলম হতো আর সাত সমুদ্র কালি হতো, তবুও আল্লাহর বাণী শেষ হতো না।”
      </p>
    </div>
  </div>

  <!-- উম্মুল কিতাব কার্ড -->
  <div class="p-6 rounded-2xl bg-card/70 border border-border/80 space-y-3">
    <div class="text-xs font-semibold uppercase tracking-wider text-primary">
      পবিত্র কুরআন — সূরা আয-যুখরুফ (৪৩:৪)
    </div>
    <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
      وَإِنَّهُ فِي أُمِّ الْكِتَابِ لَدَيْنَا لَعَلِيٌّ حَكِيمٌ
    </p>
    <p class="text-sm font-sans text-muted-foreground italic">
      <strong>উচ্চারণ:</strong> Wa-innahu fī ummi al-kitābi ladaynā la-‘aliyyun ḥakīm.
    </p>
    <p class="text-base font-serif text-foreground">
      <strong>অনুবাদ:</strong> আর নিশ্চয়ই তা আমাদের কাছে ‘উম্মুল কিতাবে’ (মূল গ্রন্থে) রয়েছে সমুচ্চ ও প্রজ্ঞাময়।
    </p>
    <p class="text-sm sm:text-base font-serif text-foreground/90 border-t border-border/60 pt-2">
      <strong>أُمِّ الْكِتَابِ (উম্মুল কিতাব):</strong> সৃষ্টির আদি উৎস ও সর্বজনীন প্রজ্ঞার মূল কেন্দ্র। এই অসীম জ্ঞানকে ১১৪ সূরার সীমিত পৃষ্ঠায় আবদ্ধ মনে করা আল্লাহর কালিমাত ও কিতাবের ব্যাপ্তিকে খর্ব করার শামিল।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 9: কুরআন পড়ার সত্যিকার উদ্দেশ্য -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>৯. কুরআন তিলাওয়াতের প্রকৃত উদ্দেশ্য: মুখস্থ আবৃত্তি বনাম আকল ও আমল</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিতাব তিলাওয়াত নিয়ে কুরআনে এক স্পষ্ট সতর্কবার্তা এসেছে সূরা আল-বাকারায়:
  </p>

  <!-- আয়াত কার্ড ২:৪৪ -->
  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আল-বাকারা (২:৪৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      أَتَأْمُرُونَ النَّاسَ بِالْبِرِّ وَتَنسَوْنَ أَنفُسَكُمْ وَأَنتُمْ تَتْلُونَ الْكِتَابَ ۚ أَفَلَا تَعْقِلُونَ
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> A-ta’murūna an-nāsa bil-birri wa tansawna anfusakum wa antum tatlūna al-kitāba afalā ta‘qilūn.
      </p>
      
      <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed pt-2">
        <strong>অনুবাদ:</strong> তোমরা কি মানুষকে সৎকাজের নির্দেশ দাও আর নিজেদের ভুলে যাও, অথচ তোমরা কিতাব তিলাওয়াত করো? তবে কি তোমরা বুদ্ধি খাটাবে না (আকল ব্যবহার করবে না)?
      </p>
    </div>
  </div>

  <!-- কার্যকর দৃষ্টান্ত / উপমা -->
  <div class="p-5 rounded-2xl border-l-4 border-amber-500 bg-amber-500/10 space-y-2">
    <h3 class="text-base font-bold font-serif text-foreground">চিকিৎসকের প্রেসক্রিপশনের বাস্তব দৃষ্টান্ত:</h3>
    <p class="text-base font-serif leading-relaxed text-foreground/90">
      একজন জটিল রোগী যদি চিকিৎসকের দেওয়া প্রেসক্রিপশনটির একটি শব্দও না বুঝে কেবল সকাল-সন্ধ্যা সুর করে মুখস্থ পাঠ করে যায়—সে কি কখনো আরোগ্য লাভ করবে? কখনোই না। প্রেসক্রিপশনের সার্থকতা তার নির্দেশ অনুযায়ী ঔষধ সেবন ও পথ্য গ্রহণের মধ্যে।
    </p>
    <p class="text-base font-serif leading-relaxed text-foreground/90 font-medium pt-1">
      অনুরূপভাবে, কুরআন হলো মানুষের আত্মিক ও সামাজিক ব্যাধির নিরাময়। না বুঝে শুধু ধ্বনি আবৃত্তির মধ্যে কুরআন অবতীর্ণ হয়নি; এর উদ্দেশ্য হলো বুদ্ধি (আকল) দিয়ে এর নির্দেশ উপলব্ধি করা এবং জীবনে তার প্রতিফলন ঘটানো।
    </p>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- SECTION 10: উপসংহার ও সারসংক্ষেপ -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span class="inline-block size-3 rounded-full bg-primary"></span>
      <span>১০. সারসংক্ষেপ ও চূড়ান্ত পর্যবেক্ষণ</span>
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনিক শব্দতত্ত্ব ও আয়াতসমূহের সামগ্রিক তুলনামূলক বিশ্লেষণে যে মূল সত্য উন্মোচিত হয়, তা নিম্নে সংক্ষেপে তুলে ধরা হলো:
  </p>

  <!-- ৪টি মূল স্তম্ভের গ্রিড -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs">১</span>
      <h3 class="font-bold font-serif text-primary text-base">আল-কিতাব (الْكِتَاب)</h3>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        আমাদের ভেতরের সহজাত লিপি, বিবেক ও সৃষ্টিগত সার্বিক বিধান—যা আমাদের মন ও অস্তিত্বের চেতনায় আল্লাহ নিহিত রেখেছেন।
      </p>
    </div>

    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs">২</span>
      <h3 class="font-bold font-serif text-primary text-base">আল-কুরআন (الْقُرْآن)</h3>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        সেই অভ্যন্তরীণ কিতাব ও ওহীর সত্যের গতিশীল সংকলন ও প্রকাশ—যা জীবন্ত বাণীরূপে মানুষের বোধগম্য ভাষায় কথা বলে ও পথ দেখায়।
      </p>
    </div>

    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs">৩</span>
      <h3 class="font-bold font-serif text-primary text-base">আরবি (عَرَبِيّ)</h3>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        ভাষাতাত্ত্বিক অর্থে ‘স্পষ্ট ও প্রাঞ্জল বোধগম্য প্রকাশ’। এটি কোনো নির্দিষ্ট ভৌগোলিক ভূখণ্ডের একচেটিয়া ভাষা নয়; যে ভাষায় সত্য স্পষ্ট হয়, সেটাই শ্রোতার নিকট আরবি।
      </p>
    </div>

    <div class="p-5 rounded-xl border border-primary/20 bg-secondary/50 space-y-2">
      <span class="flex items-center justify-center size-7 rounded-full bg-primary text-primary-foreground font-bold text-xs">৪</span>
      <h3 class="font-bold font-serif text-primary text-base">আ‘জামী (أَعْجَمِيّ)</h3>
      <p class="text-sm font-serif text-foreground/90 leading-relaxed">
        যা মানুষের নিকট অচেনা, দুর্বোধ্য ও অস্পষ্ট। বোধহীন ধ্বনি মানুষের জন্য হেদায়াত হতে পারে না।
      </p>
    </div>
  </div>

  <!-- সমাপ্তি ভাবনার কার্ড -->
  <div class="p-6 rounded-2xl bg-gradient-to-br from-primary/15 via-secondary/70 to-card border border-primary/30 space-y-3">
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
      কুরআন শুধু একটি দূরবর্তী মরুভূমির অতীতের ঐতিহাসিক গ্রন্থে সীমাবদ্ধ কোনো ঐতিহ্য নয়। কুরআন হলো আপনার এবং আমার ভেতরের সেই বিবেক ও চেতনার জীবন্ত রূপ যা প্রতিটি মানুষকে সৎপথ দেখায়, ন্যায় ও অন্যায়ের পার্থক্য করতে উদ্বুদ্ধ করে।
    </p>
    <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground font-semibold border-t border-border/60 pt-3">
      সূরা ইব্রাহীমের সেই চিরন্তন মূলনীতি সর্বদা স্মর্তব্য: <em>“আমরা প্রত্যেক বার্তাবাহককে তার জাতির নিজস্ব ভাষায় পাঠিয়েছি...”</em>। আপনার রব আপনার সাথে আপনারই বোধগম্য ভাষায় কথা বলেন। মূল প্রশ্ন হলো—আমরা কি সেই বার্তা উপলব্ধি করার জন্য প্রস্তুত?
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
const sqlFilePath = path.resolve('scripts/insert_quran_kitab_arabi_linguistic_article.sql');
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
console.log('✅ scripts/insert_quran_kitab_arabi_linguistic_article.sql created successfully.');
console.log('🎉 Article publication complete!');

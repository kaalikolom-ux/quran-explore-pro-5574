import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ARTICLE_ID = 'b4c9e821-7140-4f90-8b12-turarticle5574';
const SLUG = 'tur';
const TITLE_BN = 'তূর (طُور) : পাহাড়, নাকি এক বিশেষ দৃষ্টিভঙ্গি ও জ্ঞানের স্তর?';
const TITLE_EN = 'At-Tur (طُور): A Mountain, or a Cognitive Paradigm and Level of Consciousness?';
const EXCERPT_BN = 'তূর (طُور) শব্দের মূল অর্থ পর্যায়, ধাপ বা দৃষ্টিভঙ্গি, পাহাড় নয়। কুরআনে কোথাও জাবাল শব্দের সাথে তূর ব্যবহার হয়নি। সূরা বাকারা ২:৬৩-এ তূরকে পাহাড় ধরলে ধারণ ও স্মরণের নির্দেশ অসঙ্গত হয়। কিন্তু জ্ঞানগত স্তর হিসেবে বোঝালে মিসাক, ফীহি ও ফাওকাকুম অর্থবহ হয় এবং আয়াত সর্বকালের জন্য কার্যকর থাকে — ৪:৮২ ফিল্টারে আলম এম.-এর পদ্ধতিগত গবেষণা।';
const EXCERPT_EN = 'A root-level linguistic and systemic examination of the Quranic term At-Tur (طُور). Exploring root Ta-Waw-Ra, syntactic coherence in 2:63, and demonstrating that Tur signifies an elevated cognitive paradigm and station of consciousness rather than a physical geological mountain by Alam M.';

const AUTHOR_ID = '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1'; // আলম এম.
const CATEGORY_ID = '9397b0e6-f196-47a1-80bd-fdfc98f82015'; // কুরআনিক
const RESEARCH_CATEGORY_ID = 'e5a19d08-41fb-489d-905e-88c9f52a71b2'; // গবেষণা
const CATEGORY_IDS = [CATEGORY_ID, RESEARCH_CATEGORY_ID];

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'তূর',
  'طُور',
  'সূরা বাকারা ২:৬৩',
  'রুট বিশ্লেষণ',
  '৪:৮২ ফিল্টার',
  'আলম এম.',
  'কুরআন অন্বেষা'
];

const CONTENT_BN = `<div class="space-y-10 text-foreground font-serif leading-relaxed">

<!-- সারসংক্ষেপ সূচনা কার্ড -->
<div class="my-6">
  <div class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/15 via-primary/5 to-transparent border-l-4 border-[#d4af37] shadow-sm">
    <p class="text-base sm:text-lg text-foreground/90 leading-relaxed font-sans font-medium">
      কুরআনের বহু শব্দকে যুগে যুগে এমনভাবে অনুবাদ করা হয়েছে, যেখানে অনুবাদকের প্রচলিত বিশ্বাস বা ঐতিহাসিক ধারণা মূল শব্দের উপর প্রভাব ফেলেছে। <strong>“তূর” (طُور)</strong> শব্দটি তার একটি উজ্জ্বল ও অত্যন্ত গুরুত্বপূর্ণ উদাহরণ। সাধারণভাবে বলা হয়, “তূর” মিশরের একটি নির্দিষ্ট পাহাড়ের নাম। কিন্তু কুরআনের অভ্যন্তরীণ সামগ্রিক সামঞ্জস্য, শব্দের ভাষাতাত্ত্বিক রুট বিশ্লেষণ এবং সংশ্লিষ্ট আয়াতগুলোর প্রেক্ষাপট একত্রে বিবেচনা করলে দেখা যায়—তূরকে শুধুমাত্র একটি ভৌগোলিক পাহাড় হিসেবে গ্রহণ করা সূরা আন-নিসার ৪:৮২ আয়াতের নির্দেশিত নীতির সাথে সংগতিপূর্ণ নয়।
    </p>
    <div class="mt-4 pt-3 border-t border-border/50 flex flex-wrap gap-4 text-xs font-sans text-muted-foreground">
      <span class="flex items-center gap-1.5"><strong class="text-[#d4af37]">লেখক:</strong> আলম এম.</span>
      <span class="flex items-center gap-1.5"><strong class="text-[#d4af37]">ক্যাটাগরি:</strong> কুরআনিক ও গবেষণা</span>
      <span class="flex items-center gap-1.5"><strong class="text-[#d4af37]">পদ্ধতিগত ফিল্টার:</strong> ৪:৮২ (কুরআনিক সামঞ্জস্য)</span>
      <span class="flex items-center gap-1.5"><strong class="text-[#d4af37]">মূল টার্ম:</strong> তূর (طُور) ও বাকারা ২:৬৩</span>
    </div>
  </div>
</div>

<!-- ৪:৮২ মূলনীতি সেকশন -->
<div class="space-y-4">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      ৪:৮২ নীতি ও গভীর তাদাব্বুরের আহ্বান
    </h2>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    কুরআনের যেকোনো মৌলিক পরিভাষা বিশ্লেষণের ক্ষেত্রে সর্বপ্রথম মানদণ্ড হলো স্বয়ং কুরআনের দেওয়া অভ্যন্তরীণ অবৈপরীত্যের অলঙ্ঘনীয় নীতি। সূরা আন-নিসার ৪:৮২ আয়াতে মহান আল্লাহ দ্ব্যর্থহীনভাবে ঘোষণা করেছেন:
  </p>

  <div class="my-6 p-5 sm:p-6 rounded-2xl bg-card/90 border border-primary/30 space-y-3 shadow-xs">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] uppercase tracking-wider">সূরা আন-নিসা ৪:৮২</span>
      <span class="text-xs font-mono text-muted-foreground">কুরআনের সার্বজনীন মানদণ্ড</span>
    </div>
    <p class="text-xl sm:text-2xl font-serif text-right text-[#f5e1a4] leading-loose" dir="rtl" lang="ar">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>
    <p class="text-sm sm:text-base font-sans italic text-muted-foreground">
      <strong>উচ্চারণ:</strong> আফালা ইয়াতাদাব্বারূনাল কুরআন, ওয়ালাও কানা মিন ইনদি গাইরিল্লাহি লাওয়াজাদূ ফীহিখতিলাফান কাসীরা।
    </p>
    <p class="text-base sm:text-lg font-serif text-foreground/95 pt-1 border-t border-border/40">
      <strong>অর্থ:</strong> “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা (তাদাব্বুর) করে না? যদি এটি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু অসামঞ্জস্য ও বৈপরীত্য পেত।”
    </p>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    এই মৌলিক নীতিকে সামনে রেখেই আমাদের “তূর” শব্দটি পর্যালোচনা করা জরুরি। কুরআনের সত্য কোনো ঐতিহাসিক রূপকথা বা ভৌগোলিক সীমানায় আবদ্ধ নয়; বরং তা স্থান-কাল-পাত্র নির্বিশেষে প্রতিটি মানবচেতনার জন্য জীবন্ত পথপ্রদর্শক।
  </p>
</div>

<!-- তূর (طُور) শব্দের রুট বিশ্লেষণ -->
<div class="space-y-5">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      তূর (طُور) শব্দের ভাষাতাত্ত্বিক রুট বিশ্লেষণ
    </h2>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    আরবি ভাষাতত্ত্ব এবং আধুনিক সেমান্টিক বিশ্লেষণে দেখা যায়, “তূর” (طُور) শব্দটি কোনো বিচ্ছিন্ন নামবাচক শব্দ নয়। এটি সরাসরি এসেছে ত্রিপদীয় মূলধাতু বা রুট থেকে:
  </p>

  <div class="p-5 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 text-center font-sans space-y-2">
    <span class="text-xs uppercase tracking-widest text-[#d4af37] font-bold">মূলধাতু / আরবী রুট</span>
    <div class="text-2xl sm:text-4xl font-bold font-mono text-[#f5e1a4]">
      ṭa-wa-ra &nbsp;—&nbsp; (ط &nbsp;و &nbsp;ر)
    </div>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    ভাষাতাত্ত্বিকভাবে <strong>ṭ-w-r (ط و ر)</strong> রুটের মৌলিক এবং মূল অর্থসমূহ হলো:
  </p>

  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 font-sans text-center">
    <div class="p-3.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 transition-all">
      <div class="text-lg">🔄</div>
      <div class="text-sm font-bold text-foreground mt-1">পর্যায়</div>
      <div class="text-[11px] text-muted-foreground">Stage / Phase</div>
    </div>
    <div class="p-3.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 transition-all">
      <div class="text-lg">🪜</div>
      <div class="text-sm font-bold text-foreground mt-1">ধাপ</div>
      <div class="text-[11px] text-muted-foreground">Step / Degree</div>
    </div>
    <div class="p-3.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 transition-all">
      <div class="text-lg">🌐</div>
      <div class="text-sm font-bold text-foreground mt-1">অবস্থা</div>
      <div class="text-[11px] text-muted-foreground">State / Condition</div>
    </div>
    <div class="p-3.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 transition-all">
      <div class="text-lg">⚡</div>
      <div class="text-sm font-bold text-foreground mt-1">রূপান্তর</div>
      <div class="text-[11px] text-muted-foreground">Transformation</div>
    </div>
    <div class="p-3.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 transition-all">
      <div class="text-lg">🎨</div>
      <div class="text-sm font-bold text-foreground mt-1">ধরণ / রূপ</div>
      <div class="text-[11px] text-muted-foreground">Manner / Form</div>
    </div>
    <div class="p-3.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 transition-all">
      <div class="text-lg">👁️</div>
      <div class="text-sm font-bold text-foreground mt-1">দৃষ্টিকোণ</div>
      <div class="text-[11px] text-muted-foreground">Perspective</div>
    </div>
    <div class="p-3.5 rounded-xl bg-card border border-border/70 hover:border-primary/50 transition-all col-span-2">
      <div class="text-lg">📈</div>
      <div class="text-sm font-bold text-foreground mt-1">বিকাশমান স্তর</div>
      <div class="text-[11px] text-muted-foreground">Evolutionary Level / Progression</div>
    </div>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    আরবি, ফারসি ও উর্দু সাহিত্যেও এই রুটের বহুবিধ ব্যবহার দৃশ্যমান—যেমন <em>“তরীকাহ”</em> (পদ্ধতি/পথ), <em>“তৌর”</em> (ধরণ বা স্বভাব), <em>“তরজ”</em> (শৈলী), <em>“আন্দাজ”</em> বা রূপান্তর অর্থে।
  </p>

  <div class="my-6 p-5 sm:p-6 rounded-2xl bg-card border border-border/70 space-y-4">
    <h3 class="text-lg sm:text-xl font-bold font-sans text-primary">
      কুরআনে এই রুটের পরিসংখ্যান ও প্রমাণ
    </h3>
    <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
      সমগ্র কুরআনে <strong>ṭ-w-r (ط و ر)</strong> রুটটি মোট <strong>১১ বার</strong> ব্যবহৃত হয়েছে:
    </p>
    <ul class="list-disc list-inside space-y-2 text-base sm:text-lg font-serif text-foreground/90 pl-2">
      <li><strong>১০ বার:</strong> “তূর” (طُور) বিশেষ্য রূপে।</li>
      <li><strong>১ বার:</strong> “أَطْوَارًا” (আত্বওয়ারান) বহুবচন রূপে।</li>
    </ul>

    <div class="p-4 rounded-xl bg-primary/10 border-l-4 border-primary space-y-2">
      <div class="text-xs font-sans font-bold text-primary uppercase">সূরা নূহ ৭১:১৪-এর অকাট্য সাক্ষ্য</div>
      <p class="text-xl sm:text-2xl font-serif text-right text-[#f5e1a4] leading-loose" dir="rtl" lang="ar">
        وَقَدْ خَلَقَكُمْ أَطْوَارًا
      </p>
      <p class="text-sm font-sans italic text-muted-foreground">
        wa qad khalaqakum aṭwāran
      </p>
      <div class="overflow-x-auto pt-2">
        <table class="w-full text-left text-xs sm:text-sm font-sans border-collapse">
          <thead>
            <tr class="border-b border-border/50 text-[#d4af37]">
              <th class="p-2">শব্দ</th>
              <th class="p-2">উচ্চারণ</th>
              <th class="p-2">শব্দে শব্দে অর্থ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/30">
            <tr><td class="p-2 font-serif text-base text-[#f5e1a4]">وَ</td><td class="p-2">wa</td><td class="p-2">এবং</td></tr>
            <tr><td class="p-2 font-serif text-base text-[#f5e1a4]">قَدْ</td><td class="p-2">qad</td><td class="p-2">অবশ্যই / নিশ্চিতভাবে</td></tr>
            <tr><td class="p-2 font-serif text-base text-[#f5e1a4]">خَلَقَكُمْ</td><td class="p-2">khalaqakum</td><td class="p-2">তিনি তোমাদের সৃষ্টি করেছেন</td></tr>
            <tr class="bg-primary/5 font-bold"><td class="p-2 font-serif text-base text-[#d4af37]">أَطْوَارًا</td><td class="p-2 text-[#d4af37]">aṭwāran</td><td class="p-2 text-[#d4af37]">বিভিন্ন পর্যায়ে / ধাপে ধাপে / বিকাশমান অবস্থায়</td></tr>
          </tbody>
        </table>
      </div>
      <p class="text-sm sm:text-base font-serif text-foreground/90 pt-2">
        এখানে রুটের অর্থ সুস্পষ্টভাবেই <strong>“পর্যায়”</strong> বা <strong>“ধাপ”</strong> নির্দেশ করছে—কোনো ভৌগোলিক পাহাড় নয়।
      </p>
    </div>
  </div>
</div>

<!-- তূর কি সত্যিই পাহাড়? -->
<div class="space-y-4">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      তূর কি সত্যিই পাহাড়? কুরআনিক টেক্সটের সাক্ষ্য
    </h2>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    প্রচলিত বহু অনুবাদে “তূর” লেখার পর পাশে বন্ধনীতে (পাহাড়) লিখে দেওয়া হয়েছে; কেউ কেউ সরাসরি ফারসি ধার করা শব্দে “কোহে তূর” (তূর পর্বত) বলে অনুবাদ করেছেন। কিন্তু কুরআনের মূল আরবী পাঠ গভীরভাবে পর্যবেক্ষণ করলে একটি অত্যন্ত তাৎপর্যপূর্ণ সত্য উদঘাটিত হয়:
  </p>

  <div class="p-5 sm:p-6 rounded-2xl bg-destructive/10 border-l-4 border-destructive space-y-3">
    <div class="flex items-center gap-2 font-bold font-sans text-destructive text-base">
      <span>⚠️</span>
      <span>কুরআনিক পাঠের সরাসরি সাক্ষ্য</span>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      কুরআনের কোথাও “তূর” শব্দের সাথে পাহাড় বোঝাতে ব্যবহৃত সুপরিচিত শব্দ:
      <br/>
      <strong>১. জাবাল (جَبَل) = পাহাড়</strong>
      <br/>
      <strong>২. কোহ (كوه) = পাহাড়</strong>
      <br/>
      —জাতীয় কোনো শব্দ তূরের সমার্থক বা বিশেষ্য-বিশেষণ হিসেবে একবারও ব্যবহৃত হয়নি।
    </p>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    অর্থাৎ, স্বয়ং কুরআনের মূল পাঠে “তূর”-কে একটি জড় পাথুরে পাহাড় বলার কোনো সরাসরি ভাষাগত ভিত্তি নেই। বরং অনুবাদকগণ মধ্যযুগীয় ঐতিহাসিক ও লোকগাথা ভিত্তিক ধারণা থেকে এই “পাহাড়” অর্থটি মূল টেক্সটের ওপর আরোপ করেছেন।
  </p>
</div>

<!-- সূরা আল-বাকারা ২:৬৩ এর বিশদ বিশ্লেষণ -->
<div class="space-y-5">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      সূরা আল-বাকারা ২:৬৩-এর গঠন ও শব্দভিত্তিক ব্যবচ্ছেদ
    </h2>
  </div>

  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-card/90 border-2 border-[#d4af37]/40 space-y-4 shadow-sm">
    <div class="flex items-center justify-between border-b border-border/60 pb-2">
      <span class="text-xs font-sans font-bold text-[#d4af37] uppercase tracking-wider">পবিত্র কুরআনের মূল পাঠ</span>
      <span class="text-xs font-mono text-muted-foreground">সূরা আল-বাকারা (২:৬৩)</span>
    </div>

    <p class="text-2xl sm:text-3xl font-serif text-right text-[#f5e1a4] leading-loose" dir="rtl" lang="ar">
      وَإِذْ أَخَذْنَا مِيثَاقَكُمْ وَرَفَعْنَا فَوْقَكُمُ الطُّورَ خُذُوا مَا آتَيْنَاكُم بِقُوَّةٍ وَاذْكُرُوا مَا فِيهِ لَعَلَّكُمْ تَتَّقُونَ
    </p>

    <p class="text-sm sm:text-base font-sans italic text-muted-foreground border-t border-border/40 pt-3">
      <strong>উচ্চারণ:</strong> ওয়া ইয আখাযনা মীসাকাকুম ওয়া রাফা'না ফাওকাকুমুত-তূরা খুযূ মা আতায়নাকুম বিকুউওয়াতিন ওয়াযকুরূ মা ফীহি লা'আল্লাকুম তাত্তাকূন।
    </p>

    <!-- পূর্ণাঙ্গ ইন্টারলিনিয়ার টেবিল -->
    <div class="overflow-x-auto pt-3">
      <table class="w-full text-left text-xs sm:text-sm font-sans border-collapse">
        <thead>
          <tr class="border-b-2 border-border/70 text-[#d4af37]">
            <th class="p-2.5">আরবি শব্দ</th>
            <th class="p-2.5">উচ্চারণ</th>
            <th class="p-2.5">শব্দভিত্তিক অর্থ</th>
            <th class="p-2.5">বিশ্লেষণ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/30 font-serif">
          <tr>
            <td class="p-2.5 text-base text-[#f5e1a4]">وَإِذْ</td>
            <td class="p-2.5 font-sans">wa idh</td>
            <td class="p-2.5">এবং যখন</td>
            <td class="p-2.5 font-sans text-xs text-muted-foreground">সময়ানুক্রমিক সূচনা</td>
          </tr>
          <tr>
            <td class="p-2.5 text-base text-[#f5e1a4]">أَخَذْنَا</td>
            <td class="p-2.5 font-sans">akhadhnā</td>
            <td class="p-2.5">আমরা গ্রহণ করেছিলাম</td>
            <td class="p-2.5 font-sans text-xs text-muted-foreground">ঐশ্বরিক অঙ্গীকার গ্রহণ</td>
          </tr>
          <tr>
            <td class="p-2.5 text-base text-[#f5e1a4]">مِيثَاقَكُمْ</td>
            <td class="p-2.5 font-sans">mīthāqakum</td>
            <td class="p-2.5">তোমাদের দৃঢ় অঙ্গীকার / প্রতিশ্রুতি</td>
            <td class="p-2.5 font-sans text-xs text-muted-foreground">w-th-q রুট (দৃঢ় বন্ধন)</td>
          </tr>
          <tr class="bg-[#d4af37]/5 font-bold">
            <td class="p-2.5 text-base text-[#d4af37]">وَرَفَعْنَا</td>
            <td class="p-2.5 font-sans text-[#d4af37]">wa rafaʿnā</td>
            <td class="p-2.5 text-[#d4af37]">এবং আমরা উন্নীত করেছিলাম</td>
            <td class="p-2.5 font-sans text-xs text-[#d4af37]">উচ্চ মর্যাদায় উত্তোলন</td>
          </tr>
          <tr class="bg-[#d4af37]/5 font-bold">
            <td class="p-2.5 text-base text-[#d4af37]">فَوْقَكُمُ</td>
            <td class="p-2.5 font-sans text-[#d4af37]">fawqakumu</td>
            <td class="p-2.5 text-[#d4af37]">তোমাদের উপর / ঊর্ধ্বতম স্তরে</td>
            <td class="p-2.5 font-sans text-xs text-[#d4af37]">f-w-q রুট (মর্যাদা ও অবস্থানের উচ্চতা)</td>
          </tr>
          <tr class="bg-[#d4af37]/5 font-bold">
            <td class="p-2.5 text-base text-[#d4af37]">الطُّورَ</td>
            <td class="p-2.5 font-sans text-[#d4af37]">aṭ-ṭūra</td>
            <td class="p-2.5 text-[#d4af37]">তূরকে (উচ্চ জ্ঞানগত পর্যায় / দৃষ্টিভঙ্গি)</td>
            <td class="p-2.5 font-sans text-xs text-[#d4af37]">ṭ-w-r রুট (পর্যায়/স্তর)</td>
          </tr>
          <tr>
            <td class="p-2.5 text-base text-[#f5e1a4]">خُذُوا</td>
            <td class="p-2.5 font-sans">khudhū</td>
            <td class="p-2.5">ধারণ করো / আঁকড়ে ধরো</td>
            <td class="p-2.5 font-sans text-xs text-muted-foreground">অন্তরে ধারণ করার নির্দেশ</td>
          </tr>
          <tr>
            <td class="p-2.5 text-base text-[#f5e1a4]">مَا آتَيْنَاكُم</td>
            <td class="p-2.5 font-sans">mā ātaynākum</td>
            <td class="p-2.5">যা আমরা তোমাদের দিয়েছি (কিতাব ও প্রজ্ঞা)</td>
            <td class="p-2.5 font-sans text-xs text-muted-foreground">ঐশ্বরিক নির্দেশনা</td>
          </tr>
          <tr class="bg-primary/5">
            <td class="p-2.5 text-base text-primary">بِقُوَّةٍ</td>
            <td class="p-2.5 font-sans">biquwwatin</td>
            <td class="p-2.5 font-bold">দৃঢ়তার সাথে / নিষ্ঠা ও শক্তির সাথে</td>
            <td class="p-2.5 font-sans text-xs text-muted-foreground">q-w-y রুট (মানসিক ও নীতিগত সংকল্প)</td>
          </tr>
          <tr class="bg-primary/5 font-bold">
            <td class="p-2.5 text-base text-primary">وَاذْكُرُوا مَا فِيهِ</td>
            <td class="p-2.5 font-sans">waḏkurū mā fīhi</td>
            <td class="p-2.5">এবং এর মধ্যে যা রয়েছে তা স্মরণ রাখো</td>
            <td class="p-2.5 font-sans text-xs text-primary">“ফীহি” সর্বনামটি তূর-এর অভ্যন্তরীণ শিক্ষাকে নির্দেশ করে</td>
          </tr>
          <tr>
            <td class="p-2.5 text-base text-[#f5e1a4]">لَعَلَّكُمْ تَتَّقُونَ</td>
            <td class="p-2.5 font-sans">laʿallakum tattaqūn</td>
            <td class="p-2.5">যাতে তোমরা সচেতন ও মুত্তাকী হতে পারো</td>
            <td class="p-2.5 font-sans text-xs text-muted-foreground">চূড়ান্ত লক্ষ্য (তাকওয়া)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- চারটি মৌলিক প্রশ্ন ও পদ্ধতিগত পর্যালোচনা -->
<div class="space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      চারটি মৌলিক প্রশ্ন ও পদ্ধতিগত পর্যালোচনা
    </h2>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    যদি আমরা এই আয়াতটির প্রতিটি বাক্য ও সর্বনামকে নিরপেক্ষভাবে পর্যবেক্ষণ করি, তবে চারটি অনিবার্য যৌক্তিক প্রশ্ন সামনে উপস্থিত হয়:
  </p>

  <!-- প্রশ্ন ১ -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-3">
    <div class="flex items-center gap-3">
      <span class="flex items-center justify-center size-8 rounded-full bg-[#d4af37]/20 text-[#d4af37] font-bold font-mono text-sm">১</span>
      <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
        “পাহাড়” শব্দটি আয়াতে কোথায়?
      </h3>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed pl-11">
      আয়াতে “জাবাল” (পাহাড়) বা পাথর-মাটি সংক্রান্ত কোনো শব্দই বিদ্যমান নেই; রয়েছে কেবল <strong>“তূর”</strong>। তাহলে প্রশ্ন ওঠে—অনুবাদকদের মনে “পাহাড়” অনুবাদ করার তাগিদ কোথা থেকে এলো? স্পষ্টতই তা এসেছে কুরআনের বাইরের ইসরাঈলিয়াত এবং লোকগাথা থেকে, সরাসরি কুরআনের শব্দমূল থেকে নয়।
    </p>
  </div>

  <!-- প্রশ্ন ২ -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-3">
    <div class="flex items-center gap-3">
      <span class="flex items-center justify-center size-8 rounded-full bg-[#d4af37]/20 text-[#d4af37] font-bold font-mono text-sm">২</span>
      <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
        মিসাক (مِيثَاق) কিসের সাথে সম্পর্কিত?
      </h3>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed pl-11">
      “মিসাক” শব্দটি এসেছে <strong>w-th-q (و ث ق)</strong> রুট থেকে, যার অর্থ দৃঢ় বন্ধন, চুক্তি বা আত্মিক অঙ্গীকার। কুরআনের সামগ্রিক বিবরণ অনুযায়ী আল্লাহর সাথে মানুষের এই মিসাক কোনো জড় পাহাড়ের সাথে নয়; বরং তা আল্লাহর <strong>কিতাব, বিধান ও পথনির্দেশনার</strong> সাথে গভীরভাবে সম্পৃক্ত।
    </p>
  </div>

  <!-- প্রশ্ন ৩ -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-3">
    <div class="flex items-center gap-3">
      <span class="flex items-center justify-center size-8 rounded-full bg-[#d4af37]/20 text-[#d4af37] font-bold font-mono text-sm">৩</span>
      <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
        “ধরে রাখো” (خُذُوا مَا آتَيْنَاكُم بِقُوَّةٍ) নির্দেশটি কীভাবে বোঝা যায়?
      </h3>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed pl-11">
      আয়াতে নির্দেশ দেওয়া হয়েছে: <em>“শক্তভাবে ধারণ করো যা আমরা দিয়েছি।”</em> এই বাক্যটি কুরআনে একাধিক স্থানে অপরিবর্তিতভাবে পুনরাবৃত্ত হয়েছে:
    </p>
    <div class="pl-11 space-y-2 text-sm sm:text-base font-sans">
      <div class="p-2.5 rounded-lg bg-secondary/40 border border-border/50"><strong>সূরা আল-বাকারা (২:৬৩):</strong> خُذُوا مَا آتَيْنَاكُم بِقُوَّةٍ وَاذْكُرُوا مَا فِيهِ</div>
      <div class="p-2.5 rounded-lg bg-secondary/40 border border-border/50"><strong>সূরা আল-বাকারা (২:৯৩):</strong> خُذُوا مَا آتَيْنَاكُم بِقُوَّةٍ وَاسْمَعُوا</div>
      <div class="p-2.5 rounded-lg bg-secondary/40 border border-border/50"><strong>সূরা আল-আ'রাফ (৭:১৭১):</strong> خُذُوا مَا آتَيْنَاكُم بِقُوَّةٍ وَاذْكُرُوا مَا فِيهِ</div>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed pl-11">
      এখানে <strong>قُوَّة (quwwah)</strong> শব্দটি এসেছে <strong>q-w-y (ق و ي)</strong> রুট থেকে, যার মূল অর্থ আত্মিক দৃঢ়তা, বুদ্ধিবৃত্তিক সক্ষমতা ও স্থিতিশীলতা। যদি এখানে মানুষের মাথার ওপর একটি আস্ত ভৌগোলিক পাহাড় তুলে ধরে ভয় দেখিয়ে চুক্তি করানো বোঝাত, তবে মানুষের পক্ষে কিতাব “আন্তরিকভাবে ধারণ” করার নির্দেশটি তার নৈতিক ও মনস্তাত্ত্বিক তাৎপর্য হারিয়ে ফেলে। কিন্তু তূর যদি হয় <strong>দৃষ্টিকোণ, জ্ঞানের স্তর ও উপলব্ধির পর্যায়</strong>—তবেই পুরো বক্তব্যটি সুসংগত ও জীবন্ত হয়ে ওঠে।
    </p>
  </div>

  <!-- প্রশ্ন ৪ -->
  <div class="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-3">
    <div class="flex items-center gap-3">
      <span class="flex items-center justify-center size-8 rounded-full bg-[#d4af37]/20 text-[#d4af37] font-bold font-mono text-sm">৪</span>
      <h3 class="text-lg sm:text-xl font-bold font-sans text-foreground">
        “যা এর মধ্যে আছে” (وَاذْكُرُوا مَا فِيهِ) — ফীহি সর্বনামের রহস্য
      </h3>
    </div>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed pl-11">
      আয়াতে বলা হচ্ছে: <em>“এতে যা আছে তা স্মরণ রাখো।”</em> ব্যাকরণগতভাবে এখানে <strong>“ফীহি” (فِيهِ)</strong> সর্বনামটি একক পুরুষবাচক এবং তা সরাসরি <strong>“তূর”-এর</strong> দিকে প্রত্যাবর্তন করছে।
      <br/><br/>
      যদি “তূর” একটি জড় পাথুরে পাহাড় হয়, তবে “পাহাড়ের পেটের ভেতর বা মধ্যে কী আছে তা স্মরণ করার” নির্দেশটি অর্থহীন ও রহস্যজনক হয়ে পড়ে। কিন্তু তূর যদি হয় একটি <strong>জ্ঞানভিত্তিক অবস্থান, সত্যদর্শনের মানদণ্ড বা ঐশ্বরিক কিতাবের স্তর</strong>—তবে “এর মধ্যে যা আছে” অর্থ দাঁড়ায়: ঐশ্বরিক প্রজ্ঞা, পথনির্দেশনা, হিদায়াত এবং গভীর শিক্ষাবোধ।
    </p>
  </div>
</div>

<!-- ফাওকাকুম এর তাৎপর্য -->
<div class="space-y-4">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      “ফাওকাকুম” (فَوْقَكُمْ) এবং সর্বকালের হিদায়াত
    </h2>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    আরবিতে <strong>“ফাওকা” (فَوْقَ)</strong> এসেছে <strong>f-w-q (ف و ق)</strong> রুট থেকে। এর অর্থ শুধু ভৌগোলিক বা শারীরিক উচ্চতা নয়; বরং মর্যাদা, কর্তৃত্ব, জ্ঞান এবং অবস্থানের উচ্চতম অবস্থানকেও “ফাওকা” বলা হয়।
  </p>

  <div class="p-6 rounded-2xl bg-[#d4af37]/10 border-l-4 border-[#d4af37] space-y-3">
    <p class="text-xl sm:text-2xl font-serif text-[#f5e1a4] font-bold">
      وَرَفَعْنَا فَوْقَكُمُ الطُّورَ (Wa rafa‘nā fawqakumuṭ-ṭūr)
    </p>
    <p class="text-base sm:text-lg font-serif text-foreground/90 leading-relaxed">
      এর বিশুদ্ধ ও গভীর অর্থ হলো: <strong>“আমরা তোমাদের ওপর এক উচ্চতর জ্ঞানগত দৃষ্টিভঙ্গি ও চেতনার পর্যায়কে সমুন্নত করেছিলাম।”</strong>
    </p>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    পবিত্র কুরআন নিজেকে কোনো প্রত্নতাত্ত্বিক ইতিহাসের কিতাব হিসেবে উপস্থাপন করেনি; বরং তা নিজেকে <strong>সকল যুগের সকল মানুষের জন্য জীবন্ত হিদায়াত</strong> বলে ঘোষণা করে। 
  </p>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    আজ একবিংশ শতাব্দীতে একজন মানুষ যদি বাংলাদেশ, ভারত, আফ্রিকা বা আমেরিকায় বসে এই আয়াত তিলাওয়াত করেন, তবে তার মাথার ওপর মিশরের কোনো পাহাড় থাকার বাস্তব প্রশ্নই আসে না। কিন্তু “তূর” যদি হয় <strong>জ্ঞানের স্তর, সত্যোপলব্ধির উচ্চতা এবং আল্লাহর কিতাবভিত্তিক মহাজাগতিক দৃষ্টিভঙ্গি</strong>—তবে এই আয়াতটি আজকের প্রতিটি সচেতন মানুষের আত্মার জন্য হুবহু সমভাবে প্রযোজ্য এবং চিরন্তন অর্থবহ।
  </p>
</div>

<!-- তূর : একটি বিকল্প সামঞ্জস্যপূর্ণ উপলব্ধি -->
<div class="my-10 space-y-6">
  <div class="border-b border-border/60 pb-3">
    <h2 class="text-2xl sm:text-3xl font-bold font-sans text-[#f5e1a4]">
      তূর : বিকল্প সামঞ্জস্যপূর্ণ উপলব্ধি ও চূড়ান্ত পর্যালোচনা
    </h2>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    কুরআনের অভ্যন্তরীণ ভাষাতাত্ত্বিক সামঞ্জস্য অনুযায়ী “তূর” (طُور)-কে সামগ্রিকভাবে এভাবে উপলব্ধি করা যায়:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
    <div class="p-4 sm:p-5 rounded-2xl bg-card border border-primary/30 flex items-start gap-3">
      <span class="text-xl text-[#d4af37]">✦</span>
      <div>
        <h4 class="font-bold text-foreground">জ্ঞানগত পর্যায়</h4>
        <p class="text-xs sm:text-sm text-muted-foreground mt-1">মানুষের চেতনার ধাপে ধাপে উত্তরণ ও পরিপক্বতা।</p>
      </div>
    </div>
    <div class="p-4 sm:p-5 rounded-2xl bg-card border border-primary/30 flex items-start gap-3">
      <span class="text-xl text-[#d4af37]">✦</span>
      <div>
        <h4 class="font-bold text-foreground">উপলব্ধির উচ্চতা</h4>
        <p class="text-xs sm:text-sm text-muted-foreground mt-1">জড়বাদী বস্তুবাদী ধারণার ঊর্ধ্বে উঠে সত্যের স্তরে উপনীত হওয়া।</p>
      </div>
    </div>
    <div class="p-4 sm:p-5 rounded-2xl bg-card border border-primary/30 flex items-start gap-3">
      <span class="text-xl text-[#d4af37]">✦</span>
      <div>
        <h4 class="font-bold text-foreground">কিতাবভিত্তিক দৃষ্টিভঙ্গি</h4>
        <p class="text-xs sm:text-sm text-muted-foreground mt-1">ঐশ্বরিক মহাজাগতিক অপারেটিং সিস্টেমের ফিল্টারে জগতকে পাঠ করা।</p>
      </div>
    </div>
    <div class="p-4 sm:p-5 rounded-2xl bg-card border border-primary/30 flex items-start gap-3">
      <span class="text-xl text-[#d4af37]">✦</span>
      <div>
        <h4 class="font-bold text-foreground">বুদ্ধিবৃত্তিক সমুন্নয়ন</h4>
        <p class="text-xs sm:text-sm text-muted-foreground mt-1">অঙ্গীকার গ্রহণের মাধ্যমে চেতনার সর্বোচ্চ স্তরে প্রবেশ।</p>
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg leading-relaxed text-foreground/90">
    অর্থাৎ, যখন মানুষ আল্লাহর সাথে সত্যের মিসাক স্থাপন করে এবং তাঁর কিতাবকে নিষ্ঠা ও শক্তির সাথে ধারণ করে, তখনই তার ওপর “তূর” সমুন্নত হয়—সে এক নতুন জ্ঞানগত স্তরে প্রবেশ করে।
  </p>

  <!-- গ্র্যান্ড সামঞ্জস্য সিনথেসিস বক্স -->
  <div class="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#d4af37]/15 via-card to-card border-2 border-[#d4af37]/50 shadow-md text-center space-y-4 font-sans">
    <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/30 uppercase tracking-widest">
      ৪:৮২ ফিল্টারের পরিপূর্ণতা
    </span>
    <h3 class="text-xl sm:text-2xl font-bold font-serif text-[#f5e1a4]">
      কুরআনিক সামঞ্জস্যের চার অক্ষুণ্ণ স্তম্ভ
    </h3>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left pt-2">
      <div class="p-3 rounded-xl bg-card/80 border border-border/60">
        <div class="text-emerald-500 font-bold text-xs">✓ স্তম্ভ ১</div>
        <div class="text-sm font-semibold text-foreground mt-1">মিসাক অর্থবহ হয়</div>
      </div>
      <div class="p-3 rounded-xl bg-card/80 border border-border/60">
        <div class="text-emerald-500 font-bold text-xs">✓ স্তম্ভ ২</div>
        <div class="text-sm font-semibold text-foreground mt-1">ধারণের নির্দেশ সার্থক হয়</div>
      </div>
      <div class="p-3 rounded-xl bg-card/80 border border-border/60">
        <div class="text-emerald-500 font-bold text-xs">✓ স্তম্ভ ৩</div>
        <div class="text-sm font-semibold text-foreground mt-1">“ফীহি” সর্বনাম সুসংগত হয়</div>
      </div>
      <div class="p-3 rounded-xl bg-card/80 border border-border/60">
        <div class="text-emerald-500 font-bold text-xs">✓ স্তম্ভ ৪</div>
        <div class="text-sm font-semibold text-foreground mt-1">“ফাওকাকুম” জীবন্ত হয়</div>
      </div>
    </div>
    <p class="text-sm sm:text-base font-serif text-foreground/90 pt-3 border-t border-border/40 leading-relaxed max-w-2xl mx-auto">
      “তূর”কে শুধুমাত্র ভৌগোলিক পাহাড় হিসেবে ব্যাখ্যা করলে বহু আয়াতে অসংগতি ও প্রশ্ন তৈরি হয়। কিন্তু রুট বিশ্লেষণ, ব্যাকরণ ও সার্বজনীন ভাষাকে একত্রে গ্রহণ করলে দেখা যায়—তূর হলো এক বিশেষ দৃষ্টিভঙ্গি, জ্ঞানের স্তর ও উপলব্ধির সমুন্নত পর্যায়। এভাবেই ৪:৮২ নীতির আলোকে কুরআনের নিখুঁত অভ্যন্তরীণ সামঞ্জস্য সর্বদা অক্ষুণ্ণ থাকে।
    </p>
  </div>
</div>

</div>`;

async function main() {
  console.log('🚀 Publishing article: ' + TITLE_BN);
  console.log('🔗 Target URL: https://www.quraan.bd/articles/' + SLUG);

  // 1. Update src/lib/staticArticlesMeta.ts
  const metaFilePath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaFileContent = fs.readFileSync(metaFilePath, 'utf8');

  const newArticleMeta = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: '2026-11-12T23:00:00.000Z',
    created_at: '2026-11-12T23:00:00.000Z',
    updated_at: '2026-11-12T23:00:00.000Z',
    reading_time_minutes: 8,
    views_count: 0,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_ID,
    category_ids: CATEGORY_IDS,
    tags: TAGS,
    author: {
      id: AUTHOR_ID,
      name_bn: 'আলম এম.',
      name_en: 'Alam M',
      bio_bn: 'কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।',
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: 'https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp'
    },
    category: {
      id: CATEGORY_ID,
      name_bn: 'কুরআনিক',
      name_en: 'Quranic',
      slug: 'quranic',
      description_bn: 'পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।',
      description_en: 'Quranic reflections, deep contemplation, and thematic explorations.',
      sort_order: 1,
      is_restricted: false,
      show_in_menu: true
    },
    categories: [
      {
        id: CATEGORY_ID,
        name_bn: 'কুরআনিক',
        name_en: 'Quranic',
        slug: 'quranic',
        description_bn: 'পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।',
        description_en: 'Quranic reflections, deep contemplation, and thematic explorations.',
        sort_order: 1,
        is_restricted: false,
        show_in_menu: true
      },
      {
        id: RESEARCH_CATEGORY_ID,
        name_bn: 'গবেষণা',
        name_en: 'Research',
        slug: 'research',
        description_bn: 'পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।',
        description_en: 'Root-level linguistic, systemic, and philosophical Quranic research by Alam M.',
        sort_order: 4,
        is_restricted: false,
        show_in_menu: true
      }
    ]
  };

  // Remove existing with same slug or id if any
  const metaObjRegex = new RegExp(`{\\s*"id":\\s*"(?:${ARTICLE_ID}|${SLUG})"[\\s\\S]*?^  },?\\n`, 'm');
  metaFileContent = metaFileContent.replace(metaObjRegex, '');

  const metaInsertMarker = 'export const STATIC_ARTICLES_META = [\n';
  const metaJsonString = '  ' + JSON.stringify(newArticleMeta, null, 2).replace(/\n/g, '\n  ') + ',\n';
  metaFileContent = metaFileContent.replace(metaInsertMarker, metaInsertMarker + metaJsonString);
  fs.writeFileSync(metaFilePath, metaFileContent, 'utf8');
  console.log('✅ Updated src/lib/staticArticlesMeta.ts');

  // 2. Update src/lib/staticArticlesData.ts
  const dataFilePath = path.resolve('src/lib/staticArticlesData.ts');
  let dataFileContent = fs.readFileSync(dataFilePath, 'utf8');

  const newArticleData = {
    ...newArticleMeta,
    content_bn: CONTENT_BN,
    content_en: null
  };

  // Remove existing with same slug or id if any
  const dataObjRegex = new RegExp(`{\\s*"id":\\s*"(?:${ARTICLE_ID}|${SLUG})"[\\s\\S]*?^  },?\\n`, 'm');
  dataFileContent = dataFileContent.replace(dataObjRegex, '');

  const dataInsertMarker = 'export const STATIC_ARTICLES = [\n';
  const dataJsonString = '  ' + JSON.stringify(newArticleData, null, 2).replace(/\n/g, '\n  ') + ',\n';
  dataFileContent = dataFileContent.replace(dataInsertMarker, dataInsertMarker + dataJsonString);
  fs.writeFileSync(dataFilePath, dataFileContent, 'utf8');
  console.log('✅ Updated src/lib/staticArticlesData.ts');

  // 3. Update Cloudflare D1 Database (Remote)
  // Delete any pre-existing row with this id or slug first
  console.log('🌀 Syncing with Cloudflare D1 remote database...');
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --command="DELETE FROM articles WHERE id = '${ARTICLE_ID}' OR slug = '${SLUG}';"`, { stdio: 'inherit' });

  // Insert into Cloudflare D1
  const sqlTempPath = path.resolve('scratch/insert-tur-article.sql');
  const escapeSql = (str) => (str ? str.replace(/'/g, "''") : '');
  const insertSql = `INSERT INTO articles (
    id, slug, title_bn, title_en, excerpt_bn, excerpt_en, content_bn, content_en,
    cover_image_url, published, published_at, created_at, updated_at,
    reading_time_minutes, views_count, author_id, category_id, category_ids, tags
  ) VALUES (
    '${ARTICLE_ID}',
    '${SLUG}',
    '${escapeSql(TITLE_BN)}',
    '${escapeSql(TITLE_EN)}',
    '${escapeSql(EXCERPT_BN)}',
    '${escapeSql(EXCERPT_EN)}',
    '${escapeSql(CONTENT_BN)}',
    NULL,
    NULL,
    1,
    '2026-11-12T23:00:00.000Z',
    '2026-11-12T23:00:00.000Z',
    '2026-11-12T23:00:00.000Z',
    8,
    0,
    '${AUTHOR_ID}',
    '${CATEGORY_ID}',
    '${JSON.stringify(CATEGORY_IDS)}',
    '${JSON.stringify(TAGS)}'
  );`;

  fs.writeFileSync(sqlTempPath, insertSql, 'utf8');
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --file="${sqlTempPath}"`, { stdio: 'inherit' });
  console.log('✅ Successfully inserted into Cloudflare D1!');

  console.log('🎉 Article published successfully at /articles/tur!');
}

main().catch((err) => {
  console.error('❌ Error publishing article:', err);
  process.exit(1);
});

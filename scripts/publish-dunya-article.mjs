// scripts/publish-dunya-article.mjs
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ARTICLE_ID = crypto.randomUUID();
const SLUG = 'al-ard-and-al-hayat-ud-dunya-is-dunya-earth-in-the-quran';
const NOW_ISO = new Date().toISOString();

const AUTHOR = {
  id: '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1',
  name_bn: 'আলম এম.',
  name_en: 'Alam M',
  bio_bn: 'কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।',
  bio_en: 'The Quran’s words and numbers invite deep thought. I trace those traces. I\'m Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.',
  image_url: 'https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp'
};

const CATEGORY_QURANIC = {
  id: '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  name_bn: 'কুরআনিক',
  name_en: 'Quranic',
  slug: 'quranic',
  description_bn: 'পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।',
  description_en: 'Quranic reflections, deep contemplation, and thematic explorations.',
  sort_order: 2,
  is_restricted: false
};

const CATEGORY_RESEARCH = {
  id: 'e5a19d08-41fb-489d-905e-88c9f52a71b2',
  name_bn: 'গবেষণা',
  name_en: 'Research',
  slug: 'research',
  description_bn: 'পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।',
  description_en: 'Root-level linguistic, systemic, and philosophical Quranic research by Alam M.',
  sort_order: 4,
  is_restricted: false
};

const TITLE_BN = 'আল-আরদ ও আল-হায়াতুদ্-দুনইয়া: কুরআনে ‘দুনিয়া’ কি পৃথিবী?';
const TITLE_EN = 'Al-Ard and Al-Hayat ud-Dunya: Is \'Dunya\' in the Quran Earth?';
const EXCERPT_BN = 'কুরআনে ‘আল-আরদ’ (الْأَرْض) ভৌত পৃথিবী বা ভূমির পরিসর, আর ‘আদ্-দুনইয়া’ (الدُّنْيَا) নিকটবর্তী ও নিম্নতর জীবনপর্যায়। ‘দুনিয়া’ মানেই পৃথিবী নয়—শব্দমূল د ن و ও أ ر ض-এর ভাষাতাত্ত্বিক বিশ্লেষণ এবং আল-হায়াতুদ্-দুনইয়া বনাম আল-আখিরাহর কাঠামোগত তুলনামূলক পাঠ। আলম এম.-এর গবেষণা নিবন্ধ।';
const EXCERPT_EN = 'A rigorous Quranic linguistic and semantic study by Alam M. examining why \'Al-Ard\' (Earth/land) and \'Al-Hayat ud-Dunya\' (the proximate/lower life) are not synonymous, exploring roots d-n-w and ʾ-r-ḍ, and contrasting Al-Dunya with Al-Akhirah.';

const TAGS = [
  'কুরআনিক',
  'গবেষণা',
  'আল-আরদ',
  'দুনিয়া',
  'আল-হায়াতুদ্-দুনইয়া',
  'আখিরাত',
  'শব্দমূল',
  'ভাষাতত্ত্ব',
  'আলম এম.'
];

const CONTENT_BN = `<div class="space-y-8 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Card -->
<div class="my-6">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “আমাদের দৈনন্দিন ভাষায় ‘দুনিয়া’ বলতে সাধারণত পৃথিবী, এই জগত, পার্থিব জীবন এবং আমরা যে গ্রহে বাস করি—সবকিছুকেই ঢালাওভাবে বোঝানো হয়। ফলে ‘দুনিয়া ছেড়ে চলে যেতে হবে’ বললে সাধারণত মনে হয় মানুষ একদিন পৃথিবী গ্রহটি ত্যাগ করবে। কিন্তু কুরআনের শব্দব্যবহারকে সরাসরি ও নিরপেক্ষভাবে পর্যবেক্ষণ করলে এক অত্যন্ত সুস্পষ্ট ভাষাগত ও অস্তিত্বমূলক পার্থক্য উন্মোচিত হয়। কুরআনে ভৌত পৃথিবী বা মাটির ভূমণ্ডলের জন্য নির্দিষ্ট শব্দ হলো <strong>الْأَرْضُ (আল-আরদ)</strong>; আর <strong>الدُّنْيَا (আদ্-দুনইয়া)</strong> মূলত একটি অবস্থানগত বা গুণবাচক শব্দ, যা বিশেষভাবে <strong>الْحَيَاةُ الدُّنْيَا (আল-হায়াতুদ্-দুনইয়া)</strong> অর্থাৎ একটি নির্দিষ্ট কালিক ও মানসিক জীবনপর্যায়কে নির্দেশ করে। এই দুই শব্দকে সমার্থক মনে করলে কুরআনের মহাজাগতিক ও দার্শনিক বার্তার এক বিশাল দিগন্ত আড়াল হয়ে যায়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের নিজস্ব পাঠে ফিরে গেলে আমরা দেখতে পাই, পৃথিবী (الْأَرْض) আল্লাহর অপার সৃষ্টি ও নিদর্শনের আধার, যা পর্যবেক্ষণ ও গবেষণার জন্য মানুষকে সুস্পষ্ট নির্দেশ দেওয়া হয়েছে। পক্ষান্তরে, ‘আল-হায়াতুদ্-দুনইয়া’ (الْحَيَاةُ الدُّنْيَا) সম্পর্কে দেওয়া হয়েছে গভীর সতর্কতা—যাতে মানুষ সাময়িক মোহে পড়ে তার চিরস্থায়ী গন্তব্যকে ভুলে না যায়। অতএব, কুরআনে ‘দুনিয়া’ কি কেবলই আমাদের গ্রহ পৃথিবী? নাকি এর পেছনে ক্রিয়াশীল রয়েছে বিশেষ ভাষাতাত্ত্বিক ও মনস্তাত্ত্বিক ব্যাকরণ? এই গবেষণাপত্রে আমরা কুরআনের শব্দমূল, ব্যাকরণ ও তুলনামূলক আয়াতের মাধ্যমে সেই সত্যটি উন্মোচন করব।
</p>

<!-- ==================== TABLE 1: ROOT LINGUISTIC ANALYSIS ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">📊</span>
      সারণি ১: মূলশব্দ ও ব্যুৎপত্তিগত ভাষাতাত্ত্বিক বিশ্লেষণ (Root & Etymological Framework)
    </h3>
    <span class="text-xs text-muted-foreground font-mono">কুরআনিক শব্দমূল</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">মূলধাতু (Root)</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক মূলশব্দ</th>
          <th class="p-3.5 font-bold text-foreground">প্রাথমিক ব্যুৎপত্তিগত অর্থ</th>
          <th class="p-3.5 font-bold text-foreground">কুরআনিক প্রয়োগ ও গভীর তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">أ ر ض</td>
          <td class="p-3.5 font-bold">الْأَرْض (আল-আরদ)</td>
          <td class="p-3.5 text-foreground/90">তলদেশ, ভিত্তি, ভূমি, বিস্তীর্ণ সমতল ক্ষেত্র, মহাজাগতিক মাটি।</td>
          <td class="p-3.5 text-muted-foreground">কুরআনে ৪৬১ বার এসেছে। এটি ভৌত পৃথিবী, ভূখণ্ড, শস্যভূমি ও মহাজাগতিক ক্ষেত্রকে নির্দেশ করে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">د ن و</td>
          <td class="p-3.5 font-bold">الدُّنْيَا / أَدْنَىٰ (আদ্-দুনইয়া / আদনা)</td>
          <td class="p-3.5 text-foreground/90">কাছে আসা, নিকটবর্তী হওয়া, নিচে অবস্থান করা, প্রাথমিক বা নিম্নতর পর্যায়।</td>
          <td class="p-3.5 text-muted-foreground">কুরআনে ১৩৩ বার ব্যবহৃত হয়েছে। স্থানিক, কালিক ও মর্যাদাগত নৈকট্য ও নিম্ন অবস্থান বোঝায়।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">أ خ ر</td>
          <td class="p-3.5 font-bold">الْآخِرَة (আল-আখিরাহ)</td>
          <td class="p-3.5 text-foreground/90">পেছনে থাকা, পরবর্তী হওয়া, পরে আসা, চূড়ান্ত সমাপ্তি বা পরিণতি।</td>
          <td class="p-3.5 text-muted-foreground">কুরআনে ১১৫ বার এসেছে। সর্বদা ‘দুনইয়া’র ক্ষণস্থায়ী পর্বের বিপরীতে চিরন্তন ও চূড়ান্ত পর্ব হিসেবে চিত্রিত।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">غ ر ر</td>
          <td class="p-3.5 font-bold">الْغُرُور / مَتَاعُ الْغُرُور</td>
          <td class="p-3.5 text-foreground/90">অসতর্ক করা, মোহাচ্ছন্ন করা, মরীচিকার ন্যায় বিভ্রান্ত করা।</td>
          <td class="p-3.5 text-muted-foreground">পার্থিব জীবনের অস্থায়ী চটক যখন মানুষের চূড়ান্ত গন্তব্য আড়াল করে ফেলে (৩:১৮৫, ৩১:৩৩)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">س ي ر</td>
          <td class="p-3.5 font-bold">سِيرُوا (সীরূ)</td>
          <td class="p-3.5 text-foreground/90">গতিশীল পরিভ্রমণ, অনুসন্ধানমূলক চলাফেরা, মাঠপর্যায়ের অনুসন্ধান।</td>
          <td class="p-3.5 text-muted-foreground">আল-আরদে বিচরণ করে সৃষ্টির সূচনা ও অতীত জাতির পরিণতি প্রত্যক্ষ করার ঐশী আহ্বান (২৯:২০)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">ن ظ ر</td>
          <td class="p-3.5 font-bold">فَانظُرُوا (ফানযুরূ)</td>
          <td class="p-3.5 text-foreground/90">তাকানো, গভীর চিন্তা সহকারে পর্যবেক্ষণ করা, কারণ অনুসন্ধান।</td>
          <td class="p-3.5 text-muted-foreground">কেবল চর্মচক্ষে দেখা নয়, বুদ্ধিবৃত্তিক গবেষণা ও অনুধাবনের নির্দেশ (২৯:২০, ৩:১৩৭)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">آ ث ر</td>
          <td class="p-3.5 font-bold">تُؤْثِرُونَ (তুথিরূন)</td>
          <td class="p-3.5 text-foreground/90">অগ্রাধিকার দেওয়া, অন্য কিছুর ওপর বাছাই করে বেছে নেওয়া।</td>
          <td class="p-3.5 text-muted-foreground">স্থায়ী আখিরাতের চেয়ে ক্ষণস্থায়ী নিকটবর্তী জীবনকে অগ্রাধিকার দেওয়ার মানসিক রোগ (৮৭:১৬)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-arabic text-base font-bold text-primary">م ت ع</td>
          <td class="p-3.5 font-bold">مَتَاع (মাতা‘)</td>
          <td class="p-3.5 text-foreground/90">সীমিত সময়ের ব্যবহার্য আসবাবপত্র, সাময়িক ভোগসামগ্রী।</td>
          <td class="p-3.5 text-muted-foreground">পার্থিব সুযোগ-সুবিধা যা গন্তব্য নয়, বরং পথের ক্ষণস্থায়ী উপকরণ (২৮:৬০, ৫৭:২০)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 1 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১</span>
    ‘আল-আরদ’ (الْأَرْض) কী? কুরআনে ভৌত পৃথিবী ও মহাজাগতিক পরিসর
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  পবিত্র কুরআনে <strong>الْأَرْض (আল-আরদ)</strong> শব্দটি ভূমি, মাটি, ভূখণ্ড এবং সামগ্রিক মহাজাগতিক গ্রহ হিসেবে পৃথিবী নির্দেশ করতে ব্যবহৃত হয়েছে। যখনই আল্লাহ তায়ালা জড় সৃষ্টি, মহাকাশ, বৃষ্টিপাত, নদ-নদী কিংবা উদ্ভিদজগতের আলোচনা করেছেন, তখন প্রায় সর্বত্রই ‘আল-আরদ’ শব্দটিকে আকাশমণ্ডল (السَّمَاوَات)-এর সমান্তরালে উপস্থাপন করেছেন।
</p>

<!-- Ayah Card 1: 20:53 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ত্ব-হা (২০:৫৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">ভৌত পরিসর • الَّذِي جَعَلَ لَكُمُ الْأَرْضَ مَهْدًا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    الَّذِي جَعَلَ لَكُمُ الْأَرْضَ مَهْدًا وَسَلَكَ لَكُمْ فِيهَا سُبُلًا وَأَنزَلَ مِنَ السَّمَاءِ مَاءً فَأَخْرَجْنَا بِهِ أَزْوَاجًا مِّن نَّبَاتٍ شَتَّىٰ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Alladhī ja‘ala lakumul-arḍa mahdan, wa salaka lakum fīhā subulan, wa anzala minas-samā’i mā’an, fa-akhrajnā bihī azwājan min nabātin shattā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “যিনি তোমাদের জন্য <strong>আল-আরদ</strong>কে বিস্তৃত আবাসস্থল করেছেন, তাতে তোমাদের চলাচলের পথসমূহ স্থাপন করেছেন এবং আকাশ থেকে পানি বর্ষণ করেছেন; অতঃপর তা দ্বারা আমরা বিভিন্ন প্রকার উদ্ভিদ উৎপন্ন করেছি।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে লক্ষ্য করুন: <strong>الْأَرْضَ (আল-আরদ)</strong>-এর সঙ্গে সরাসরি যুক্ত রয়েছে রাস্তাঘাট (سُبُلًا), আকাশ থেকে পতিত বৃষ্টি এবং বিচিত্র জাতের উদ্ভিদ (نَبَاتٍ شَتَّىٰ)। অর্থাৎ এখানে ‘আল-আরদ’ কোনো রূপক বা ধারণাগত বিষয় নয়, বরং সম্পূর্ণ বাস্তব, স্পর্শযোগ্য এক ভৌত গ্রহ বা ভূমণ্ডল।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  একইভাবে মহাজাগতিক উৎপত্তির বর্ণনায় কুরআনে আকাশসমূহ এবং পৃথিবীর সংযোগ ও পৃথকীকরণের কথা এসেছে:
</p>

<!-- Ayah Card 2: 21:30 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনবিয়া (২১:৩০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মহাজাগতিক আদি ঐক্য • أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا ۖ وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ ۖ أَفَلَا يُؤْمِنُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Awalam yaralladhīna kafarū annas-samāwāti wal-arḍa kānatā ratqan fafataqnāhumā, wa ja‘alnā minal-mā’i kulla shay’in ḥayy, afalā yu’minūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “যারা সত্য প্রত্যাখ্যান করেছে তারা কি দেখেনি যে, আকাশসমূহ ও <strong>আল-আরদ</strong> ওতপ্রোতভাবে সংযুক্ত অবস্থায় ছিল, অতঃপর আমরা উভয়কে পৃথক করেছি? এবং পানি থেকে আমরা প্রতিটি জীবন্ত বস্তু সৃষ্টি করেছি। তবুও কি তারা উপলব্ধি ও বিশ্বাস স্থাপন করবে না?”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানেও <strong>আস্-সামাওয়াত (আকাশসমূহ)</strong> এবং <strong>আল-আরদ (পৃথিবী)</strong> একটি মহাজাগতিক ও পদার্থবিজ্ঞানের বাস্তব বর্ণনায় এসেছে। কুরআন কোথাও বলেনি যে ‘আকাশসমূহ এবং দুনইয়া সংযুক্ত ছিল’। বরং বলা হয়েছে ‘আকাশসমূহ ও আল-আরদ’। অতএব, অস্তিত্বমূলক অর্থে পৃথিবী হলো ‘আল-আরদ’।
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">২</span>
    তাহলে ‘আদ্-দুনইয়া’ (الدُّنْيَا) কী? রুটগত ব্যুৎপত্তি ও অবস্থানগত অর্থ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আরবি ভাষায় <strong>الدُّنْيَا (আদ্-দুনইয়া)</strong> কোনো গ্রহের ভৌগোলিক নাম নয়। শব্দটির মূল ধাতু হলো:
</p>

<div class="my-6 p-4 rounded-xl bg-primary/5 border border-primary/20 text-center font-sans">
  <span class="text-xs uppercase tracking-wider text-muted-foreground font-semibold">আরবি শব্দমূল (Arabic Root)</span>
  <div class="text-2xl font-bold text-primary font-arabic my-1">د ن و — দা-নূন-ওয়াও (d-n-w)</div>
  <p class="text-xs sm:text-sm text-foreground/80">কাছে আসা • নিকটবর্তী হওয়া • নিম্নবর্তী হওয়া • হাতের নাগালে থাকা</p>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই মূলধাতু থেকে নির্গত অন্যান্য রূপগুলোর দিকে তাকালে অর্থ আরও পরিষ্কার হয়:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li><strong>دَنَا (দানা):</strong> সে কাছে এলো, নিকটবর্তী হলো (যেমন সূরা আন-নাজম ৫৩:৮: <em>ছুম্মা দানা ফাতাদাল্লা</em> — অতঃপর তিনি নিকটবর্তী হলেন)।</li>
  <li><strong>أَدْنَىٰ (আদনা):</strong> অধিকতর নিকটবর্তী, নিম্নতর বা ক্ষুদ্রতর (যেমন সূরা আল-বাকারা ২:৬১: <em>আতাসতাবদিলূনাল্লাযী হুয়া আদনা</em> — তোমরা কি উৎকৃষ্টের বিনিময়ে নিকৃষ্ট/নিম্নতর বস্তু গ্রহণ করতে চাও?)।</li>
  <li><strong>دَانِيَةٌ (দানিয়াহ):</strong> ফলভারে অবনত বা হাতের কাছে থাকা (যেমন সূরা আল-হাক্কাহ ৬৯:২৩: <em>কুতূফুহা দানিয়াহ</em> — যার ফলসমূহ অতি নিকটে অবনত)।</li>
  <li><strong>الدُّنْيَا (আদ্-দুনইয়া):</strong> এটি ব্যাকরণগতভাবে ‘আদনা’ (أَدْنَىٰ)-এর স্ত্রীলিঙ্গ রূপ (Superlative Feminine Noun), যার অর্থ <strong>‘সর্বাধিক নিকটবর্তী’</strong> বা <strong>‘নিম্নতম’</strong>।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এর অকাট্য প্রমাণ রয়েছে সূরা আল-আনফালের একটি ঐতিহাসিক আয়াতে, যেখানে যুদ্ধের ময়দানে ভৌগোলিক অবস্থানের বর্ণনা দিতে গিয়ে ‘দুনইয়া’ শব্দটি ব্যবহৃত হয়েছে:
</p>

<!-- Ayah Card 3: 8:42 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনফাল (৮:৪২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">স্থানিক নৈকট্যের অকাট্য প্রমাণ • بِالْعُدْوَةِ الدُّنْيَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِذْ أَنتُم بِالْعُدْوَةِ الدُّنْيَا وَهُم بِالْعُدْوَةِ الْقُصْوَىٰ وَالرَّكْبُ أَسْفَلَ مِنكُمْ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Idh antum bil-‘udwatid-dunyā wa hum bil-‘udwatil-quṣwā war-rakbu asfala minkum.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “স্মরণ করো, যখন তোমরা ছিলে উপত্যকার <strong>নিকটবর্তী প্রান্তে (বিল-‘উদওয়াতিদ্-দুনইয়া)</strong> এবং তারা ছিল <strong>দূরবর্তী প্রান্তে (বিল-‘উদওয়াতিল-কুসওয়া)</strong>, আর কাফেলাটি ছিল তোমাদের চেয়েও নিম্নভূমিতে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">الْعُدْوَةِ الدُّنْيَا</code>-কে কোনোভাবেই “পৃথিবী উপত্যকা” বলা অসম্ভব! এখানে এর অর্থ শতভাগ সুস্পষ্ট: <strong>“নিকটতম প্রান্ত”</strong>। কারণ তার বিপরীতে রয়েছে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">الْعُدْوَةِ الْقُصْوَىٰ</code> অর্থাৎ “সবচেয়ে দূরবর্তী প্রান্ত”। এর দ্বারা প্রমাণিত হয় যে, ‘দুনইয়া’ শব্দের ভেতরে মূলত <em>নিকটবর্তী হওয়া</em> ও <em>নিম্নবর্তী থাকা</em>-র দ্যোতনা কাজ করে।
</p>

<!-- ==================== SECTION 3 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৩</span>
    ‘আল-হায়াতুদ্-দুনইয়া’: এক বিশেষ অস্তিত্বগত ও কালিক পর্যায়
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন যখন জীবন বোঝাতে চায়, তখন শুধু ‘দুনইয়া’ বলে না; বরং প্রায় সর্বত্র শব্দবন্ধটি আসে এভাবে:
</p>

<div class="my-6 p-5 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row items-center justify-around gap-4 text-center">
  <div class="space-y-1">
    <span class="text-xs text-muted-foreground font-mono">বিশেষ্য (Noun)</span>
    <div class="text-xl font-bold font-arabic text-primary">الْحَيَاةُ (আল-হায়াতু)</div>
    <span class="text-xs font-semibold text-foreground/80">জীবন / প্রাণের অস্তিত্ব</span>
  </div>
  <div class="text-2xl font-bold text-muted-foreground">+</div>
  <div class="space-y-1">
    <span class="text-xs text-muted-foreground font-mono">বিশেষণ (Adjective)</span>
    <div class="text-xl font-bold font-arabic text-primary">الدُّنْيَا (আদ্-দুনইয়া)</div>
    <span class="text-xs font-semibold text-foreground/80">নিকটবর্তী / প্রাথমিক / নিম্নতর</span>
  </div>
  <div class="text-2xl font-bold text-muted-foreground">=</div>
  <div class="space-y-1">
    <span class="text-xs text-muted-foreground font-mono">যৌগিক ধারণা (Compound Concept)</span>
    <div class="text-xl font-bold font-arabic text-primary">الْحَيَاةُ الدُّنْيَا</div>
    <span class="text-xs font-semibold text-primary">বর্তমান নিকটতর জীবনপর্যায়</span>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন এই নিকটবর্তী জীবনকে সর্বদা <strong>الْآخِرَة (আল-আখিরাহ)</strong> অর্থাৎ ‘পরবর্তী বা চূড়ান্ত জীবনপর্যায়ের’ মুখোমুখি স্থাপন করেছে। যেমন সূরা আল-বাকারায় বলা হয়েছে:
</p>

<!-- Ayah Card 4: 2:86 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বাকারা (২:৮৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">বিনিময়ের ভ্রান্তি • اشْتَرَوُا الْحَيَاةَ الدُّنْيَا بِالْآخِرَةِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الْحَيَاةَ الدُّنْيَا بِالْآخِرَةِ ۖ فَلَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنصَرُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Ulā’ikalladhīnash-tarawul-ḥayātad-dunyā bil-ākhirati falā yukhaffafu ‘anhumul-‘adhābu wa lā hum yunṣarūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তারাই তারা, যারা আল-আখিরাহর (পরবর্তী জীবনের) বিনিময়ে আল-হায়াতুদ্-দুনইয়াকে (নিকটবর্তী জীবনকে) খরিদ করেছে; অতএব তাদের থেকে শাস্তি লাঘব করা হবে না এবং তারা কোনো সাহায্যও পাবে না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  একই তুলনামূলক সমীকরণ ধ্বনিত হয়েছে সূরা আল-আ‘লা-তে:
</p>

<!-- Ayah Card 5: 87:16-17 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘লা (৮৭:১৬-১৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">অগ্রাধিকার বনাম স্থায়িত্ব • خَيْرٌ وَأَبْقَىٰ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا ۝ وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Bal tu’thirūnal-ḥayātad-dunyā, wal-ākhiratu khayrun wa abqā.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “বরং তোমরা আল-হায়াতুদ্-দুনইয়াকেই (নিকটবর্তী পার্থিব জীবনকে) অগ্রাধিকার দিয়ে থাকো; অথচ আল-আখিরাহই হলো সর্বোত্তম এবং অধিকতর স্থায়ী।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে <strong>أَبْقَىٰ (আবকা)</strong> শব্দের অর্থ ‘অধিক স্থায়ী’। এর বিপরীত মেরুতে থাকা ‘দুনইয়া’ শব্দের অর্থ দাঁড়ায় ‘ক্ষণস্থায়ী, প্রাথমিক ও দ্রুত বিলীন হয়ে যাওয়া নিকটবর্তী অবস্থা’। অর্থাৎ এটি কোনো ভূগোলের নাম নয়, মানুষের আয়ুষ্কালের বর্তমান অধ্যায়।
</p>

<!-- ==================== SECTION 4 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৪</span>
    ‘দুনিয়া’ কি পৃথিবীর নাম? ‘আস-সামা-আদ্-দুনইয়া’ বা নিকটবর্তী মহাকাশের সাক্ষ্য
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  আমাদের প্রচলিত ধারণার সবচেয়ে বড় বিভ্রান্তি হলো:
</p>

<div class="my-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-center font-sans font-semibold text-rose-600 dark:text-rose-400">
  ❌ প্রচলিত ভ্রান্ত সমীকরণ: দুনিয়া = পৃথিবী = আল-আরদ
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন নিজেই এই সরল সমীকরণকে সম্পূর্ণরূপে বাতিল করে দেয়। কুরআন বহু স্থানে মহাকাশ ও আকাশমণ্ডলের বর্ণনায় ‘দুনইয়া’ শব্দ ব্যবহার করেছে:
</p>

<!-- Ayah Card 6: 37:6 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আস-সাফফাত (৩৭:৬)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মহাজাগতিক নিকটবর্তী স্তর • السَّمَاءَ الدُّنْيَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    إِنَّا زَيَّنَّا السَّمَاءَ الدُّنْيَا بِزِينَةٍ الْكَوَاكِبِ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Innā zayyannas-samā’ad-dunyā bizīnatinil-kawākib.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “নিশ্চয় আমরা <strong>নিকটবর্তী আকাশকে (আস্-সামা-আদ্-দুনইয়া)</strong> গ্রহ-নক্ষত্রের শোভা দ্বারা সুসজ্জিত করেছি।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অনুরূপ আয়াত রয়েছে সূরা আল-মুলকেও:
</p>

<!-- Ayah Card 7: 67:5 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-মুলক (৬৭:৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মহাজাগতিক প্রদীপমালা • بِمَصَابِيحَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِّلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa laqad zayyannas-samā’ad-dunyā bimaṣābīḥa wa ja‘alnāhā rujūman lish-shayāṭīni wa a‘tadnā lahum ‘adhābas-sa‘īr.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “এবং আমরা <strong>নিকটবর্তী আকাশকে</strong> প্রদীপমালা (উজ্জ্বল জ্যোতিষ্ক) দ্বারা শোভিত করেছি এবং সেগুলোকে শয়তানদের প্রতি নিক্ষেপের উপকরণ করেছি...”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  যদি ‘দুনইয়া’ অর্থ পৃথিবী হতো, তবে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">السَّمَاءَ الدُّنْيَا</code>-র অনুবাদ কী হতো? “পৃথিবী আকাশ”? যা একেবারেই অর্থহীন! এখানে ‘দুনইয়া’ শব্দটি <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">السَّمَاء</code> (আকাশ)-এর গুণবাচক বিশেষণ (Adjective) হিসেবে বসেছে, যার অর্থ: <strong>“মানুষের দৃষ্টির সর্বাধিক নিকটবর্তী আকাশ বা দৃশ্যমান মহাজাগতিক দিগন্ত”</strong>। এটি প্রমাণ করে যে, ‘দুনইয়া’ কোনো বস্তুর নিজস্ব নাম নয়; বরং পর্যবেক্ষকের সাপেক্ষে নৈকট্য নির্দেশক একটি আপেক্ষিক শব্দ।
</p>

<!-- ==================== TABLE 2: AL-ARD VS AL-DUNYA ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚖️</span>
      সারণি ২: ‘আল-আরদ’ (الْأَرْض) বনাম ‘আদ্-দুনইয়া’ (الدُّنْيَا) — কুরআনিক তুলনামূলক পার্থক্য
    </h3>
    <span class="text-xs text-muted-foreground font-mono">কাঠামোগত তুলনা</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">তুলনার ক্ষেত্র</th>
          <th class="p-3.5 font-bold text-primary">‘আল-আরদ’ (الْأَرْض)</th>
          <th class="p-3.5 font-bold text-primary">‘আদ্-দুনইয়া’ (الدُّنْيَا)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">শব্দতাত্ত্বিক পরিচয়</td>
          <td class="p-3.5 text-foreground/90">নির্দিষ্ট বিশেষ্য (Proper Noun / Substance); ভৌত গ্রহ ও ভূমণ্ডলের নাম।</td>
          <td class="p-3.5 text-foreground/90">গুণবাচক বিশেষণ (Superlative Adjective); নিকটবর্তী বা নিম্নতর অবস্থান নির্দেশক।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">মূলধাতু ও রূপ</td>
          <td class="p-3.5 font-arabic text-base font-bold text-primary">أ ر ض</td>
          <td class="p-3.5 font-arabic text-base font-bold text-primary">د ن و</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কুরআনিক নির্দেশনার ধরন</td>
          <td class="p-3.5 text-emerald-600 dark:text-emerald-400 font-semibold">সৃষ্টি গবেষণা ও পর্যবেক্ষণ: <span class="font-arabic font-normal">سِيرُوا فِي الْأَرْضِ فَانظُرُوا</span> (বিচরণ করো ও গবেষণা করো)।</td>
          <td class="p-3.5 text-amber-600 dark:text-amber-400 font-semibold">মোহ ও আসক্তি বর্জন: <span class="font-arabic font-normal">فَلَا تَغُرَّنَّكُمُ الْحَيَاةُ الدُّنْيَا</span> (নিকট জীবনের মোহে প্রতারিত হয়ো না)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">মহাজাগতিক সম্পর্ক</td>
          <td class="p-3.5 text-foreground/90">আকাশমণ্ডলের ভৌত জোড়: <span class="font-arabic font-semibold">السَّمَاوَاتِ وَالْأَرْضَ</span> (আকাশসমূহ ও পৃথিবী)।</td>
          <td class="p-3.5 text-foreground/90">আকাশের স্থানিক নৈকট্য: <span class="font-arabic font-semibold">السَّمَاءِ الدُّنْيَا</span> (নিকটবর্তী আকাশ/দিগন্ত)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কুরআনে পুনরাবৃত্তির সংখ্যা</td>
          <td class="p-3.5 font-mono font-bold text-foreground">৪৬১ বার</td>
          <td class="p-3.5 font-mono font-bold text-foreground">১৩৩ বার (রুট d-n-w) / ১১৫ বার (দুনইয়া বিশেষ্য)</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">চূড়ান্ত পরিণতি</td>
          <td class="p-3.5 text-foreground/90">ভৌগোলিক পুনর্গঠন: কিয়ামতের দিন এই জমিন অন্য জমিনে রূপান্তরিত হবে (১৪:৪৮)।</td>
          <td class="p-3.5 text-foreground/90">কালিক অবসান: এই সাময়িক অধ্যায় সমাপ্ত হয়ে স্থায়ী আখিরাত পর্ব উন্মোচিত হবে।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">মানুষের সাপেক্ষে অবস্থান</td>
          <td class="p-3.5 text-foreground/90">যেখানে মানুষ শারীরিকভাবে বাস করে, খাদ্য ফলায় ও বিজ্ঞান চর্চা করে।</td>
          <td class="p-3.5 text-foreground/90">মানুষের মনস্তাত্ত্বিক দৃষ্টিভঙ্গি, অগ্রাধিকার, লোভ, ভোগ ও অহংকারের প্রতিযোগিতা।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 5 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৫</span>
    ‘আল-হায়াতুদ্-দুনইয়া’ নিয়ে এত সতর্কতা কেন? মনস্তাত্ত্বিক প্রতিযোগিতা ও ফসলের রূপক
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা আল-হাদীদে আল্লাহ তায়ালা ‘আল-হায়াতুদ্-দুনইয়া’র এক অবিস্মরণীয় সমাজতাত্ত্বিক ও মনস্তাত্ত্বিক ব্যবচ্ছেদ উপস্থাপন করেছেন:
</p>

<!-- Ayah Card 8: 57:20 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-হাদীদ (৫৭:২০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মানসিক ব্যবচ্ছেদ • اعْلَمُوا أَنَّمَا الْحَيَاةُ الدُّنْيَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    اعْلَمُوا أَنَّمَا الْحَيَاةُ الدُّنْيَا لَعِبٌ وَلَهْوٌ وَزِينَةٌ وَتَفَاخُرٌ بَيْنَكُمْ وَتَكَاثُرٌ فِي الْأَمْوَالِ وَالْأَوْلَادِ ۖ كَمَثَلِ غَيْثٍ أَعْجَبَ الْكُفَّارَ نَبَاتُهُ ثُمَّ يَهِيجُ فَتَرَاهُ مُصْفَرًّا ثُمَّ يَكُونُ حُطَامًا ۖ وَفِي الْآخِرَةِ عَذَابٌ شَدِيدٌ وَمَغْفِرَةٌ مِّنَ اللَّهِ وَرِضْوَانٌ ۚ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>I‘lamū annamal-ḥayātud-dunyā la‘ibun wa lahwun wa zīnatun wa tafākhurun baynakum wa takāthurun fīl-amwāli wal-awlād; kamathali ghaythin a‘jabal-kuffāra nabātuhu thumma yahīju fatarāhu muṣfarran thumma yakūnu ḥuṭāmā; wa fīl-ākhirati ‘adhābun shadīdun wa maghfiratun minallāhi wa riḍwān; wa mal-ḥayātud-dunyā illā matā‘ul-ghurūr.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমরা জেনে রাখো, আল-হায়াতুদ্-দুনইয়া তো কেবল খেলাধুলা, অনর্থক আমোদ-প্রমোদ, চাকচিক্যময় সাজসজ্জা, তোমাদের পরস্পরের মাঝে অহংকার প্রদর্শন এবং ধন-সম্পদ ও সন্তান-সন্ততিতে একে অপরকে ছাড়িয়ে যাওয়ার অন্ধ প্রতিযোগিতা। এর দৃষ্টান্ত এক বৃষ্টির মতো, যার উৎপন্ন শস্য কৃষকদের মুগ্ধ করে; অতঃপর তা শুকিয়ে যায়, ফলে তুমি তাকে বিবর্ণ হলুদ দেখতে পাও, তারপর তা শুষ্ক খড়কুটোয় পরিণত হয়। আর আল-আখিরাতে রয়েছে কঠোর শাস্তি এবং আল্লাহর পক্ষ থেকে ক্ষমা ও পরম সন্তুষ্টি। আর আল-হায়াতুদ্-দুনইয়া তো প্রতারণাময় সাময়িক ভোগ ছাড়া আর কিছুই নয়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই অসাধারণ আয়াতে লক্ষ্য করুন: আল্লাহ তায়ালা পৃথিবী, বাতাস, মাটি, খনিজ সম্পদ বা বৈজ্ঞানিক আবিষ্কারকে ‘প্রতারণা’ বলেননি। বরং তিনি মানুষের <strong>৬টি নির্দিষ্ট মানসিক ও আচরণিক ফাঁদকে</strong> ‘দুনইয়া’ জীবনের লক্ষণ বলে চিহ্নিত করেছেন:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-6 font-sans">
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">১. لَعِبٌ (লা‘ইব)</span>
    <p class="text-xs text-muted-foreground mt-1">উদ্দেশ্যহীন ক্রীড়া-কৌতুক ও জীবনের মূল লক্ষ্য ভুলিয়ে দেওয়া সময়ক্ষেপণ।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">২. لَهْوٌ (লাহউ)</span>
    <p class="text-xs text-muted-foreground mt-1">অনর্থক বিনোদন যা মানবমনকে গুরুতর দায়িত্ব ও চেতনা থেকে অসতর্ক রাখে।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">৩. زِينَةٌ (যীনাহ)</span>
    <p class="text-xs text-muted-foreground mt-1">বাহ্যিক মেকি চাকচিক্য ও লোকদেখানো প্রদর্শনে মত্ত থাকা।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">৪. تَفَاخُرٌ بَيْنَكُمْ (তাফাখুর)</span>
    <p class="text-xs text-muted-foreground mt-1">বংশমর্যাদা, ক্ষমতা ও আভিজাত্যের পারস্পরিক অহমিকা ও বড়াই।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">৫. تَكَاثُرٌ فِي الْأَمْوَالِ (তাকাসুর ফিল-আমওয়াল)</span>
    <p class="text-xs text-muted-foreground mt-1">অধিক ধন-সম্পদ পুঞ্জীভূত করে অন্যের চেয়ে ধনী হওয়ার উন্মাদনা।</p>
  </div>
  <div class="p-3.5 rounded-xl border border-border bg-card">
    <span class="text-xs font-bold text-primary">৬. تَكَاثُرٌ فِي الْأَوْلَادِ (তাকাসুর ফিল-আওলাদ)</span>
    <p class="text-xs text-muted-foreground mt-1">লোকবল ও বংশধর সংখ্যা নিয়ে শক্তিমত্তা জাহির করা।</p>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অতএব, কুরআনিক সতর্কবার্তাটি পৃথিবীর মাটির বিরুদ্ধে নয়; এটি মানুষের মনস্তাত্ত্বিক বিচ্যুতি ও লক্ষ্যভ্রষ্টতার বিরুদ্ধে।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৬</span>
    প্রকৃতি ও সৃষ্টি পর্যবেক্ষণ কি নিষিদ্ধ? ‘আল-আরদে’ বৈজ্ঞানিক অনুসন্ধানের প্রত্যক্ষ ঐশী নির্দেশ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কেউ যদি মনে করে “দুনিয়া ত্যাগ করা মানেই পৃথিবীর প্রকৃতি ও বিজ্ঞান ত্যাগ করা”, তবে সে কুরআনের চরম বিরুদ্ধাচরণ করে। কারণ কুরআন সরাসরি মানুষের প্রতি নির্দেশ দিয়েছে পৃথিবীর আনাচে-কানাচে পরিভ্রমণ করে সৃষ্টির সূচনালগ্ন আবিষ্কার করতে:
</p>

<!-- Ayah Card 9: 29:20 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আনকাবূত (২৯:২০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">বিজ্ঞানের মহানির্দেশ • سِيرُوا فِي الْأَرْضِ فَانظُرُوا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ ۚ ثُمَّ اللَّهُ يُنشِئُ النَّشْأَةَ الْآخِرَةَ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qul sīrū fīl-arḍi fanẓurū kayfa bada’al-khalq; thummallāhu yunshi’un-nash’atal-ākhirah; innallāha ‘alā kulli shay’in qadīr.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “বলুন: তোমরা <strong>আল-আরদে (পৃথিবীতে)</strong> বিচরণ করো এবং গভীর অভিনিবেশ সহকারে পর্যবেক্ষণ করো—কীভাবে তিনি সৃষ্টির সূচনা করেছেন! অতঃপর আল্লাহ পরবর্তী সৃষ্টি-পর্যায় (আখিরাত) উদ্ভূত করবেন। নিশ্চয়ই আল্লাহ সবকিছুর ওপর সর্বশক্তিমান।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই একটি আয়াতই পুরো বিষয়টি স্ফটিকের মতো পরিষ্কার করে দেয়:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li>এখানে ব্যবহৃত শব্দ হলো <strong class="text-primary font-arabic">فِي الْأَرْضِ (ফিল-আরদ)</strong> — অর্থাৎ এই ভৌত পৃথিবীতে।</li>
  <li>নির্দেশ হলো <strong class="text-primary font-arabic">سِيرُوا (সীরূ)</strong> — পরিভ্রমণ ও অনুসন্ধান করো।</li>
  <li>উদ্দেশ্য হলো <strong class="text-primary font-arabic">فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ</strong> — কসমোলজি, ভূতত্ত্ব, জীবাশ্মবিজ্ঞান ও জীববিজ্ঞানের মাধ্যমে সৃষ্টিপ্রক্রিয়ার সূচনা আবিষ্কার ও পাঠ করো।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  যদি পৃথিবী বা জড়জগতই ‘প্রতারণা’ বা অপবিত্র হতো, তবে আল্লাহ তায়ালা এর মাটি ও সৃষ্টিতত্ত্ব নিয়ে গবেষণার আদেশ দিতেন না। স্পষ্টতই, ‘আল-আরদ’ হলো গবেষণার গবেষণাগার, আর ‘আল-হায়াতুদ্-দুনইয়া’ হলো সতর্কতার মনস্তাত্ত্বিক আঙিনা।
</p>

<!-- ==================== SECTION 7 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৭</span>
    পার্থিব রিযিক ও সৌন্দর্য কি হারাম? মুমিনদের জন্য বৈধ অনুগ্রহ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনিক দৃষ্টিভঙ্গি কোনো বৈরাগ্যবাদী বা সন্ন্যাসবাদী (monastic) দর্শন নয়। সূরা আল-আ‘রাফে স্বয়ং আল্লাহ তায়ালা সেই সব সংকীর্ণমনা মনোভাবকে প্রত্যাখ্যান করেছেন যারা আল্লাহর সৃষ্টি ও সৌন্দর্যকে পরিহার করতে বলে:
</p>

<!-- Ayah Card 10: 7:32 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:৩২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">বৈধ সৌন্দর্য ও রিযিক • مَنْ حَرَّمَ زِينَةَ اللَّهِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قُلْ مَنْ حَرَّمَ زِينَةَ اللَّهِ الَّتِي أَخْرَجَ لِعِبَادِهِ وَالطَّيِّبَاتِ مِنَ الرِّزْقِ ۚ قُلْ هِيَ لِلَّذِينَ آمَنُوا فِي الْحَيَاةِ الدُّنْيَا خَالِصَةً يَوْمَ الْقِيَامَةِ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Qul man ḥarrama zīnatallāhillatī akhraja li‘ibādihī waṭ-ṭayyibāti minar-rizq; qul hiya lilladhīna āmanū fīl-ḥayātid-dunyā khāliṣatan yawmal-qiyāmah.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “বলুন: আল্লাহর সেই সৌন্দর্য ও অলংকারকে কে হারাম করেছে যা তিনি তাঁর বান্দাদের জন্য উদ্ভাবন করেছেন, এবং পবিত্র উত্তম রিযিকসমূহকে কে নিষিদ্ধ করেছে? বলুন: এগুলো <strong>আল-হায়াতুদ্-দুনইয়াতেও (বর্তমান পার্থিব জীবনেও)</strong> ঈমানদারদের জন্য, আর কিয়ামতের দিনে তা বিশেষভাবে কেবল তাদেরই জন্য নির্ধারিত হবে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই আয়াতটি দ্ব্যর্থহীনভাবে জানিয়ে দেয়: <strong>পার্থিব জীবনের সৌন্দর্য ও রিযিক ভোগ করা কোনো অপরাধ নয়</strong>। সমস্যা ঘটে তখন, যখন এই সাময়িক উপকরণকে মানুষ চূড়ান্ত লক্ষ্য বানিয়ে ফেলে এবং এর মোহে পড়ে আল্লাহর স্মরণ ও আখিরাতকে বিস্মৃত হয়।
</p>

<!-- ==================== TABLE 3: AL-DUNYA VS AL-AKHIRAH ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">⚖️</span>
      সারণি ৩: ‘আল-হায়াতুদ্-দুনইয়া’ বনাম ‘আল-আখিরাহ’ — অস্তিত্বগত ও কাঠামোগত সম্পর্ক
    </h3>
    <span class="text-xs text-muted-foreground font-mono">দুই অস্তিত্বগত স্তর</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">বৈশিষ্ট্যের মাত্রা</th>
          <th class="p-3.5 font-bold text-amber-600 dark:text-amber-400">আল-হায়াতুদ্-দুনইয়া (الْحَيَاةُ الدُّنْيَا)</th>
          <th class="p-3.5 font-bold text-primary">আল-আখিরাহ (الْآخِرَة)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">ব্যুৎপত্তিগত অবস্থান</td>
          <td class="p-3.5 text-foreground/90">নিকটবর্তী, নিম্নতর, প্রাথমিক স্তর (রুট: د ن و)।</td>
          <td class="p-3.5 text-foreground/90">পরবর্তী, চূড়ান্ত, অন্তিম স্থায়ী স্তর (রুট: أ خ ر)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কালের স্থায়িত্ব</td>
          <td class="p-3.5 text-foreground/90">ক্ষণস্থায়ী; শুকিয়ে যাওয়া খড়কুটো বা আবর্জনার মতো ভঙ্গুর (حُطَامًا)।</td>
          <td class="p-3.5 text-foreground/90">অনন্তকাল ও চিরস্থায়ী; যা উত্তম ও অক্ষয় (خَيْرٌ وَأَبْقَىٰ)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কার্যগত ভূমিকা</td>
          <td class="p-3.5 text-foreground/90">পরীক্ষাক্ষেত্র (دَارُ الِابْتِلَاء); কর্ম ও পাথেয় অর্জনের মঞ্চ।</td>
          <td class="p-3.5 text-foreground/90">প্রতিফলের ক্ষেত্র (دَارُ الْجَزَاء); চূড়ান্ত ফসল তোলার নিবাস।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">ভোগের স্বরূপ</td>
          <td class="p-3.5 text-foreground/90">মাতা‘ (مَتَاع); সীমিত ও ক্ষণস্থায়ী আসবাব, যা শেষ হয়ে যায়।</td>
          <td class="p-3.5 text-foreground/90">দারুল কারার (دَارُ الْقَرَار); চিরন্তন শান্তি, সন্তুষ্টি ও পরম সাফল্য।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">কুরআনিক ভারসাম্য বিধান</td>
          <td class="p-3.5 text-foreground/90">পার্থিব বৈধ অংশ গ্রহণ করো, মোহে আত্মহারা হয়ো না (২৮:৭৭)।</td>
          <td class="p-3.5 text-foreground/90">আখিরাতকে জীবনের চূড়ান্ত লক্ষ্য ও একমাত্র অভীষ্ট বানাও।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 8 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৮</span>
    ‘দুনইয়া’ ও ‘আখিরাহ’: দুটি পরপর অস্তিত্বগত ধাপ (২৮:৬০)
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনে <strong>الدُّنْيَا</strong> এবং <strong>الْآخِرَة</strong>-কে সময়ের একটি অবিচ্ছিন্ন রেখার দুটি ধাপ হিসেবে তুলে ধরা হয়েছে:
</p>

<!-- Ayah Card 11: 28:60 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-কাসাস (২৮:৬০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">বুদ্ধিবৃত্তিক আহ্বান • أَفَلَا تَعْقِلُونَ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَمَا أُوتِيتُم مِّن شَيْءٍ فَمَتَاعُ الْحَيَاةِ الدُّنْيَا وَزِينَتُهَا ۚ وَمَا عِندَ اللَّهِ خَيْرٌ وَأَبْقَىٰ ۚ أَفَلَا تَعْقِلُونَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wa mā ūtītum min shay’in famatā‘ul-ḥayātid-dunyā wa zīnatuhā; wa mā ‘indallāhi khayrun wa abqā; afalā ta‘qilūn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “তোমাদেরকে যা কিছু দেওয়া হয়েছে, তা তো কেবল আল-হায়াতুদ্-দুনইয়ার ক্ষণস্থায়ী ভোগসামগ্রী ও তার বাহ্যিক চাকচিক্য মাত্র; আর আল্লাহর কাছে যা রয়েছে তা বহুগুণে উত্তম এবং অধিকতর স্থায়ী। তবুও কি তোমরা তোমাদের বুদ্ধি-বিবেক প্রয়োগ করবে না?”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে আল্লাহ বিবেকবানদের প্রশ্ন করেছেন: <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">أَفَلَا تَعْقِلُونَ</code> — তোমরা কি বোধশক্তি প্রয়োগ করবে না? একজন সুস্থ বিবেকসম্পন্ন মানুষ কোনোদিন একটি ক্ষণস্থায়ী আসবাবের বিনিময়ে তার অনন্তকালের সৌভাগ্য বিসর্জন দিতে পারে না।
</p>

<!-- ==================== SECTION 9 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">৯</span>
    ‘দুনইয়া’ মানে কেবল পাপ বা পঙ্কিলতা নয়: ইউসুফ (আ.)-এর দোয়া ও উভয় জগতে অভিভাবকত্ব
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  অনেকে ভুলবশত মনে করেন ‘দুনইয়া’ শব্দটি উচ্চারিত হওয়াই যেন কোনো মন্দ বা অভিশপ্ত বিষয়ের ইঙ্গিত। কিন্তু কুরআন এই ভ্রান্তিকেও চূর্ণ করেছে। আল্লাহর সম্মানিত নবী ইউসুফ (আ.) স্বয়ং দোয়া করেছেন এই শব্দ ব্যবহার করে:
</p>

<!-- Ayah Card 12: 12:101 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা ইউসুফ (১২:১০১)
    </span>
    <span class="text-xs text-muted-foreground font-mono">উভয় জগতে ঐশী অভিভাবকত্ব • أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ وَعَلَّمْتَنِي مِن تَأْوِيلِ الْأَحَادِيثِ ۚ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ ۖ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Rabbi qad ātaytanī minal-mulki wa ‘allamtanī min ta’wīlil-aḥādīth; fāṭiras-samāwāti wal-arḍi anta waliyyī fid-dunyā wal-ākhirah; tawaffanī musliman wa alḥiqnī biṣ-ṣāliḥīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে আমার প্রতিপালক! আপনি আমাকে রাষ্ট্রশাসনের ক্ষমতা দিয়েছেন এবং আমাকে বিষয়সমূহের অন্তর্নিহিত তাৎপর্য ব্যাখ্যা করার জ্ঞান শিখিয়েছেন। হে আকাশসমূহ ও <strong>আল-আরদের</strong> আদি স্রষ্টা! আপনিই <strong>আদ্-দুনইয়া (বর্তমান জীবন)</strong> এবং <strong>আল-আখিরাতে (পরবর্তী জীবনে)</strong> আমার অভিভাবক ও বন্ধু। আমাকে মুসলিম হিসেবে মৃত্যুদান করুন এবং আমাকে সৎকর্মশীলদের দলভুক্ত করুন।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই দোয়ার বাক্যবিন্যাসটি গভীর অনুধ্যানের দাবি রাখে:
</p>

<ul class="list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li>এখানে ভৌত মহাবিশ্বের ক্ষেত্রে ব্যবহৃত হয়েছে: <strong class="text-primary font-arabic">فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ</strong> (আকাশসমূহ ও <strong>আল-আরদের</strong> স্রষ্টা)।</li>
  <li>আর অস্তিত্ব ও সময়ের দুই পর্বের ক্ষেত্রে ব্যবহৃত হয়েছে: <strong class="text-primary font-arabic">فِي الدُّنْيَا وَالْآخِرَةِ</strong> (<strong>দুনইয়া</strong> ও আখিরাতে)।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  যদি ‘দুনইয়া’ অপবিত্র বা পরিত্যাজ্য কোনো বিষয় হতো, তবে নবী ইউসুফ (আ.) বলতেন না যে “আপনি দুনইয়াতেও আমার ওলী বা অভিভাবক”। অতএব, ‘দুনইয়া’ হলো মানব অভিযাত্রার বর্তমান পর্যায়—যার মধ্যে আল্লাহর অভিভাবকত্ব কামনা করা এক মহান নববী আদর্শ।
</p>

<!-- ==================== SECTION 10 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১০</span>
    ‘দুনিয়ার মোহ’ বনাম ‘পৃথিবী’: غ ر ر শব্দমূল এবং সতর্কতার প্রকৃত কেন্দ্র
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআন যখন বলে <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">مَتَاعُ الْغُرُورِ</code>, তখন প্রশ্ন ওঠে: ‘আল-গুরূর’ (الْغُرُور) শব্দটির তাৎপর্য কী?
</p>

<!-- Ayah Card 13: 3:185 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আলে ইমরান (৩:১৮৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">চূড়ান্ত বার্তা • وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ ۖ فَمَن زُحْزِحَ عَنِ النَّارِ وَأُدْخِلَ الْجَنَّةَ فَقَدْ فَازَ ۗ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Kullu nafsin dhā’iqatul-mawt; wa innamā tuwaffawna ujūrakum yawmal-qiyāmah; faman zuḥziḥa ‘anin-nāri wa udkhilal-jannata faqad fāz; wa mal-ḥayātud-dunyā illā matā‘ul-ghurūr.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “প্রতিটি প্রাণই মৃত্যুর স্বাদ গ্রহণ করবে। আর কেবল কিয়ামতের দিনই তোমাদের পূর্ণ প্রতিদান দেওয়া হবে। অতএব যাকে জাহান্নামের আগুন থেকে দূরে রাখা হলো এবং জান্নাতে প্রবেশ করানো হলো, সে-ই প্রকৃত সফলকাম হলো। আর <strong>আল-হায়াতুদ্-দুনইয়া</strong> প্রতারণাপূর্ণ সাময়িক ভোগ ছাড়া আর কিছুই নয়।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  <strong>الْغُرُور (আল-গুরূর)</strong> শব্দটি এসেছে <span class="font-arabic font-bold text-primary">غ-ر-ر</span> মূল থেকে। এর মূল অর্থ হলো অসতর্কতার সুযোগে কাউকে ভ্রান্তিতে নিপতিত করা, এমন কিছুর প্রতি চিত্তাকর্ষণ যা দেখতে চমৎকার মনে হলেও বাস্তবে ক্ষণস্থায়ী ও অসার।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  সূরা লুকমানেও একই সতর্কবাণী উচ্চারিত হয়েছে দ্বৈত শক্তির বিরুদ্ধে:
</p>

<!-- Ayah Card 14: 31:33 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা লুকমান (৩১:৩৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">দ্বিমুখী প্রবঞ্চনা থেকে নিবৃত্তির আহ্বান</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ وَاخْشَوْا يَوْمًا لَّا يَجْزِي وَالِدٌ عَن وَلَدِهِ وَلَا مَوْلُودٌ هُوَ جَازٍ عَن وَالِدِهِ شَيْئًا ۚ إِنَّ وَعْدَ اللَّهِ حَقٌّ ۖ فَلَا تَغُرَّنَّكُمُ الْحَيَاةُ الدُّنْيَا وَلَا يَغُرَّنَّكُم بِاللَّهِ الْغَرُورُ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Yā ayyuhan-nāsut-taqū rabbakum wakhshaw yawman lā yajzī wālidun ‘an waladihī wa lā mawlūdun huwa jāzin ‘an wālidihi shay’ā; inna wa‘dallāhi ḥaqqun falā taghurrannakumul-ḥayātud-dunyā wa lā yaghurrannakum billāhil-gharūr.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “হে মানুষ! তোমরা তোমাদের প্রতিপালককে ভয় করো এবং সেই দিনকে ভয় করো, যেদিন কোনো পিতা তার সন্তানের পক্ষ থেকে কোনো উপকারে আসবে না এবং কোনো সন্তানও তার পিতার পক্ষ থেকে সামান্যতম কিছু লাঘব করতে পারবে না। নিশ্চয়ই আল্লাহর প্রতিশ্রুতি সত্য; অতএব <strong>আল-হায়াতুদ্-দুনইয়া যেন তোমাদের কিছুতেই প্রতারিত না করে</strong>, এবং সেই মহাপ্রবঞ্চক (ইবলিস শয়তান) যেন আল্লাহ সম্পর্কে তোমাদের বিভ্রান্ত না করে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে লক্ষ্য করুন: মানুষকে সতর্ক করা হচ্ছে দুটি বিষয় থেকে—এক, নিকটবর্তী জীবনের মোহাবিষ্টতা; দুই, শয়তানের প্রতারণা। পৃথিবী নামক গ্রহটিকে কোথাও প্রতারক বলা হয়নি। প্রতারক হলো মানুষের অন্তরের ভুল মূল্যায়ন ও অগ্রাধিকারের ভ্রষ্টতা।
</p>

<!-- ==================== SECTION 11 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১১</span>
    পৃথিবী ছেড়ে নয়, মোহের দাসত্ব থেকে মুক্তি: পরম ভারসাম্য ও ‘নাসীবাকা মিনাদ্-দুনইয়া’
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনের সার্বিক দর্শনের সবচেয়ে ভারসাম্যপূর্ণ ও বিস্ময়কর রূপরেখা তুলে ধরা হয়েছে সূরা আল-কাসাসের ৭৭ নম্বর আয়াতে। এখানে কারূনের ঘটনার মাধ্যমে পুরো মানবজাতিকে একটি স্বর্গীয় মূলনীতি দান করা হয়েছে:
</p>

<!-- Ayah Card 15: 28:77 -->
<div class="my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4">
  <div class="flex items-center justify-between border-b border-border/70 pb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-কাসাস (২৮:৭৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">জীবনের মহাসনদ • وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا ۖ وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ ۖ وَلَا تَبْغِ الْفَسَادَ فِي الْأَرْضِ ۖ إِنَّ اللَّهَ لَا يُحِبُّ الْمُفْسِدِينَ ۝
  </p>

  <div class="p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground">
    <strong class="text-foreground">উচ্চারণ:</strong> <em>Wabtaghi fīmā ātākallāhud-dāral-ākhirata, wa lā tansa naṣībaka minad-dunyā, wa aḥsin kamā aḥsanallāhu ilayka, wa lā tabghil-fasāda fīl-arḍ; innallāha lā yuḥibbul-mufsidīn.</em>
  </div>

  <blockquote class="p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed">
    <strong>অনুবাদ:</strong> “আল্লাহ তোমাকে যা কিছু দান করেছেন তার মাধ্যমে তুমি <strong>আল-আখিরাহর আবাস অনুসন্ধান করো</strong>; এবং <strong>দুনিয়া থেকে তোমার বৈধ অংশটুকু ভুলে যেয়ো না</strong>। আর মানুষের প্রতি সেরূপ সদাচরণ ও অনুগ্রহ করো যেরূপ আল্লাহ তোমার প্রতি অনুগ্রহ করেছেন; এবং <strong>আল-আরদে (পৃথিবীতে) বিশৃঙ্খলা ও বিপর্যয় সৃষ্টি করতে চেয়ো না</strong>। নিশ্চয়ই আল্লাহ বিপর্যয় সৃষ্টিকারীদের ভালোবাসেন না।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই একটি আয়াতের ভেতরেই চারটি চতুর্মুখী কুরআনিক মূলনীতি সন্নিবেশিত হয়েছে:
</p>

<ol class="list-decimal list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base">
  <li><strong>চূড়ান্ত লক্ষ্য:</strong> <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ</code> — সমস্ত মেধা, সম্পদ ও সুযোগ কাজে লাগিয়ে আখিরাতের মুক্তি অর্জন করা।</li>
  <li><strong>বাস্তববাদী ভারসাম্য:</strong> <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا</code> — দুনিয়ার বৈধ প্রয়োজন, খাদ্য, বস্ত্র, বাসস্থান, জ্ঞানার্জন ও জীবনধারণের অংশ অবহেলা না করা।</li>
  <li><strong>সামাজিক পরোপকার:</strong> <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ</code> — আল্লাহর রহমতের কৃতজ্ঞতাস্বরূপ সৃষ্টির কল্যাণে নিয়োজিত থাকা।</li>
  <li><strong>পৃথিবী সংরক্ষণ:</strong> <code class="px-2 py-0.5 rounded bg-muted font-arabic text-primary">وَلَا تَبْغِ الْفَسَادَ فِي الْأَرْضِ</code> — ভৌত পৃথিবী বা সমাজে কোনো ধরনের ধ্বংসাত্মক ফ্যাসাদ না ছড়ানো।</li>
</ol>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে লক্ষ্য করুন: ফ্যাসাদ নিষিদ্ধ করা হয়েছে <strong>فِي الْأَرْضِ (ফিল-আরদ)</strong> অর্থাৎ ভৌত পৃথিবীতে। আর নিজের অংশ ভুলে যেতে নিষেধ করা হয়েছে <strong>مِنَ الدُّنْيَا (মিনাদ্-দুনইয়া)</strong> অর্থাৎ পার্থিব জীবন থেকে। শব্দদ্বয়ের এমন নিখুঁত ও ওজনদার প্রয়োগ কুরআনের অলৌকিক ভাষাতত্ত্বেরই পরিচায়ক।
</p>

<!-- ==================== TABLE 4: MULTI-FACETED USAGE OF DUNYA ==================== -->
<div class="my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
  <div class="bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between">
    <h3 class="font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
      <span class="inline-flex p-1 rounded-md bg-primary/10 text-primary">📑</span>
      সারণি ৪: কুরআনে ‘দুনইয়া’ (الدُّنْيَا) শব্দের বহুমুখী প্রয়োগ ও বিভিন্ন প্রেক্ষাপট
    </h3>
    <span class="text-xs text-muted-foreground font-mono">অর্থের বৈচিত্র্য</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm font-sans">
      <thead>
        <tr class="border-b border-border/80 bg-muted/30">
          <th class="p-3.5 font-bold text-foreground">প্রয়োগের প্রেক্ষাপট</th>
          <th class="p-3.5 font-bold text-primary">কুরআনিক শব্দবন্ধ</th>
          <th class="p-3.5 font-bold text-foreground">আয়াত রেফারেন্স</th>
          <th class="p-3.5 font-bold text-foreground">প্রসঙ্গ ও তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">স্থানিক নৈকট্য (Spatial Proximity)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">الْعُدْوَةِ الدُّنْيَا</td>
          <td class="p-3.5 font-mono text-muted-foreground">৮:৪২</td>
          <td class="p-3.5 text-foreground/90">বদর যুদ্ধের উপত্যকার ‘নিকটবর্তী প্রান্ত’; এখানে গ্রহ বা পৃথিবীর কোনো সম্পর্ক নেই।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">মহাজাগতিক স্তর (Cosmic Horizon)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">السَّمَاءَ الدُّنْيَا</td>
          <td class="p-3.5 font-mono text-muted-foreground">৩৭:৬, ৬৭:৫</td>
          <td class="p-3.5 text-foreground/90">পৃথিবীর মানুষের দৃষ্টির সবচেয়ে কাছের আকাশ বা দৃশ্যমান সৌর-মহাজাগতিক স্তর।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">জীবনপর্যায় (Life Stage)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">الْحَيَاةَ الدُّنْيَا</td>
          <td class="p-3.5 font-mono text-muted-foreground">২:৮৬, ৮৭:১৬</td>
          <td class="p-3.5 text-foreground/90">মানুষের জন্ম ও মৃত্যুর মধ্যবর্তী বর্তমান পরীক্ষামূলক প্রাথমিক জীবনপর্ব।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">ঐশী অভিভাবকত্ব (Divine Guardianship)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">فِي الدُّنْيَا وَالْآخِرَةِ</td>
          <td class="p-3.5 font-mono text-muted-foreground">১২:১০১</td>
          <td class="p-3.5 text-foreground/90">বর্তমান ও পরবর্তী উভয় জগতে আল্লাহর অভিভাবকত্ব কামনা (ইউসুফ আ.-এর দোয়া)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">বৈধ অংশ ও উপভোগ (Legitimate Provision)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">نَصِيبَكَ مِنَ الدُّنْيَا</td>
          <td class="p-3.5 font-mono text-muted-foreground">২৮:৭৭, ৭:৩২</td>
          <td class="p-3.5 text-foreground/90">পার্থিব জীবনের প্রয়োজনীয় খাদ্য, বাসস্থান ও রিযিকের স্বাভাবিক অধিকার।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3.5 font-bold text-foreground">মানসিক ফাঁদ ও মোহ (Cognitive Delusion)</td>
          <td class="p-3.5 font-arabic font-bold text-primary">مَتَاعُ الْغُرُورِ</td>
          <td class="p-3.5 font-mono text-muted-foreground">৩:১৮৫, ৫৭:২০</td>
          <td class="p-3.5 text-foreground/90">আখিরাত ভুলে পার্থিব ভোগ-বিলাস ও অহমিকাকেই জীবনের পরম সত্য মনে করার মানসিক ভ্রান্তি।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 12 ==================== -->
<div class="mt-12 mb-6 border-b border-border pb-4">
  <h2 class="text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2">
    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold">১২</span>
    সামগ্রিক সংশ্লেষ ও রূপরেখা: শব্দগুলোর সম্পর্ক ও চূড়ান্ত পাঠ
  </h2>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  কুরআনিক শব্দব্যবহারের এই গভীর পাঠ আমাদের একটি মৌলিক উপলব্ধি এনে দেয়:
</p>

<div class="my-6 p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">১</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">الْأَرْض (আল-আরদ) ➔ ভৌত মঞ্চ</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">এটি মাটি, পর্বতমালা, মহাসমুদ্র ও গ্রহমণ্ডল। এর মধ্যে রয়েছে সৃষ্টিতত্ত্বের আদি নিদর্শন। একে পর্যবেক্ষণ, অন্বেষণ ও গবেষণা করার নির্দেশ দেওয়া হয়েছে (<span class="font-arabic">سِيرُوا فِي الْأَرْضِ فَانظُرُوا</span>)।</p>
    </div>
  </div>

  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">২</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">الدُّنْيَا (আদ্-দুনইয়া) ➔ অবস্থানগত নৈকট্য ও কালিক অধ্যায়</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">এটি <span class="font-arabic font-bold text-primary">د ن و</span> মূল থেকে আগত এমন একটি স্তর যা মানুষের হাতের নাগালে ও বর্তমানে বিরাজমান। আকাশের ক্ষেত্রে এটি ‘নিকটবর্তী আকাশ’ (<span class="font-arabic">السَّمَاءَ الدُّنْيَا</span>), উপত্যকার ক্ষেত্রে ‘নিকটবর্তী প্রান্ত’ (<span class="font-arabic">الْعُدْوَةِ الدُّنْيَا</span>)।</p>
    </div>
  </div>

  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">৩</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">الْحَيَاةُ الدُّنْيَا (আল-হায়াতুদ্-দুনইয়া) ➔ পরীক্ষার মানসিক পর্যায়</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">এটি মানুষের জন্ম ও মৃত্যুর মধ্যবর্তী ক্ষণস্থায়ী জীবনপর্যায়। এর সাথে জড়িয়ে আছে অহংকার, সম্পদ পুঞ্জীভূতকরণ ও সন্তান-সন্ততির প্রতিযোগিতা। একেই বলা হয়েছে সাময়িক উপকরণ (<span class="font-arabic">مَتَاع</span>) এবং এতে মোহাচ্ছন্ন না হওয়ার চূড়ান্ত সতর্কতা এসেছে (<span class="font-arabic">فَلَا تَغُرَّنَّكُمُ</span>)।</p>
    </div>
  </div>

  <div class="flex items-start gap-3">
    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0 mt-0.5">৪</span>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base font-sans">الْآخِرَة (আল-আখিরাহ) ➔ চূড়ান্ত পরিণতি ও স্থায়ী আবাস</h4>
      <p class="text-xs sm:text-sm text-foreground/80 font-serif mt-1">এটি <span class="font-arabic font-bold text-primary">أ خ ر</span> মূল থেকে আগত পরবর্তী ও অন্তিম জীবনপর্যায়, যা উত্তম এবং চিরস্থায়ী (<span class="font-arabic">خَيْرٌ وَأَبْقَىٰ</span>)।</p>
    </div>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এই কারণে “পৃথিবী ছেড়ে চলে যাওয়া” এবং “দুনিয়ার মোহের অবসান” এক বিষয় নয়। একজন মানুষ যদি ভবিষ্যতে রকেটে চড়ে মঙ্গল গ্রহে বা অন্য কোনো নক্ষত্রমণ্ডলে বসতি গড়ে, তবুও সে <strong>আল-হায়াতুদ্-দুনইয়া</strong> থেকে মুক্তি পাবে না! কারণ ‘দুনইয়া’ কোনো ভূগোলের নাম নয়, বরং মানুষের বর্তমান আয়ুষ্কালের অস্তিত্বগত সীমানা।
</p>

<!-- Summary Quote Box -->
<div class="my-8">
  <blockquote class="p-6 sm:p-8 rounded-2xl bg-muted/60 border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের ভাষায় মানুষের লক্ষ্য পৃথিবী ত্যাগ করা নয়, বরং পৃথিবীর বুকে আল্লাহর প্রতিনিধি হিসেবে দায়িত্বশীলভাবে অবস্থান করে অন্তরের মোহ, অহমিকা ও অন্ধ বস্তুবাদ থেকে মুক্ত হওয়া। পৃথিবী আল্লাহর আয়াত ও নিদর্শনের উন্মুক্ত কিতাব, আর ‘দুনইয়া’ হলো সতর্কতার সাথে পাড়ি দেওয়ার এক ক্ষণস্থায়ী সাকো—যার ওপারে অপেক্ষা করছে চিরস্থায়ী আল-আখিরাহ।”
  </blockquote>
</div>

<p class="text-xs sm:text-sm font-sans text-muted-foreground text-right italic">
  — গবেষণা ও পর্যালোচনা: <strong>আলম এম.</strong> (Alam M.)
</p>

</div>`;

// Function to update staticArticlesMeta.ts
function updateMeta() {
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let content = fs.readFileSync(metaPath, 'utf8');

  const metaObj = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: NOW_ISO,
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH]
  };

  const metaJson = JSON.stringify(metaObj, null, 2);
  const anchor = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n';

  if (!content.includes(anchor)) {
    throw new Error('Anchor not found in staticArticlesMeta.ts');
  }

  content = content.replace(anchor, anchor + metaJson + ',\n');
  fs.writeFileSync(metaPath, content, 'utf8');
  console.log('Successfully updated src/lib/staticArticlesMeta.ts');
}

// Function to update staticArticlesData.ts
function updateData() {
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let content = fs.readFileSync(dataPath, 'utf8');

  const dataObj = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: NOW_ISO,
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH],
    content_bn: CONTENT_BN
  };

  const dataJson = JSON.stringify(dataObj, null, 2);
  const anchor = 'export const STATIC_ARTICLES: StaticArticleData[] = [\n';

  if (!content.includes(anchor)) {
    throw new Error('Anchor not found in staticArticlesData.ts');
  }

  content = content.replace(anchor, anchor + dataJson + ',\n');
  fs.writeFileSync(dataPath, content, 'utf8');
  console.log('Successfully updated src/lib/staticArticlesData.ts');
}

updateMeta();
updateData();
console.log('Article successfully inserted! ID:', ARTICLE_ID, 'Slug:', SLUG);

import fs from 'fs';
import path from 'path';

const articleId = "ca2679a5-74b5-4f00-af3f-041a33bfedaf";
const articleSlug = "quran-mahr-saduqat-surah-4-4-linguistic-reading";

const publishedAt = "2026-09-26T00:30:00.000Z";
const createdAt = "2026-09-26T00:30:00.000Z";
const updatedAt = "2026-09-26T00:30:00.000Z";

const titleBn = "কুরআনে ‘মহর’: প্রচলিত ধারণা, صَدُقَات (ṣaduqāt) এবং ৪:৪-এর ভাষাগত পাঠ";
const titleEn = "The Concept of 'Mahr' in the Quran: Conventional Perceptions, Saduqat, and a Linguistic Reading of 4:4";

const excerptBn = "কুরআনে কি ‘মহর’ (مَهْر) শব্দটি আদৌ আছে? সূরা আন-নিসা ৪:৪-এ ব্যবহৃত ছাদুক্বাত (صَدُقَات), নিহলাহ (نِحْلَة), উজূর (أُجُور) ও ফারিদাহ (فَرِيضَة) পরিভাষাসমূহের গভীর শব্দতাত্ত্বিক বিশ্লেষণ এবং ৪:৮২ মূলনীতির আলোকে বিবাহের আর্থিক প্রদানের স্বরূপ অন্বেষণ।";
const excerptEn = "A deep linguistic analysis of Surah An-Nisa 4:4 and marital giving in the Quran by Alam M, examining Saduqat, Nihlah, Ujur, and Faridah, and exploring whether 'Mahr' is a Quranic word or a subsequent jurisprudential construct.";

const authorData = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryData = {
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

const tags = [
  "গবেষণা",
  "কুরআনিক",
  "সূরা আন-নিসা",
  "৪:৪",
  "মহর",
  "ছাদুক্বাত",
  "শব্দতত্ত্ব",
  "৪:৮২",
  "বিবাহ",
  "নারী অধিকার",
  "আলম এম."
];

// Rich HTML formatted content with headings, responsive tables, blockquotes, numbered & bullet lists, and Arabic calligraphy
const richHtmlContent = `
<!-- Lead Intro -->
<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
  বিয়ের সঙ্গে ‘মহর’ শব্দটি আমাদের সমাজে এত গভীরভাবে যুক্ত যে, শব্দটি শুনলেই একটি নির্দিষ্ট ধর্মীয় ও সামাজিক বিধানের কথা মনে হয়। কিন্তু কুরআনকে যদি তার নিজের ভাষায় পড়তে চাই, তাহলে প্রথম প্রশ্নটি হওয়া উচিত খুব সরল:
</p>

<blockquote class="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-lg sm:text-xl font-serif text-foreground font-semibold my-4">
  “কুরআনে কি مَهْر (mahr) শব্দটি আদৌ আছে?”
</blockquote>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
  কুরআনের শব্দভাণ্ডারে <strong>مَهْر (mahr)</strong> শব্দটি নেই। কিন্তু এর অর্থ এই নয় যে বিবাহের ক্ষেত্রে নারীর জন্য কোনো আর্থিক প্রদান বা অধিকার কুরআনে নেই। বরং কুরআনে ব্যবহৃত শব্দটি হলো <strong>صَدُقَات (ṣaduqāt)</strong>, যার একবচন <strong>صَدُقَة (ṣaduqah)</strong>।
</p>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
  এখানে মূল প্রশ্ন তাই ‘মহর আছে কি নেই’—এত সরল নয়। প্রকৃত প্রশ্ন হলো:
</p>

<ul class="list-disc list-inside space-y-2 text-base sm:text-lg font-serif text-foreground/90 pl-2 my-3">
  <li><strong>صَدُقَات (ṣaduqāt) বলতে কুরআন ঠিক কী বোঝাচ্ছে?</strong></li>
  <li><strong>আমরা কি কুরআনের শব্দের অর্থ নির্ধারণ করছি কুরআনের নিজস্ব ভাষাগত ব্যবহারের মাধ্যমে, নাকি পরবর্তী সামাজিক-ধর্মীয় পরিভাষা দিয়ে কুরআনের শব্দকে অনুবাদ করছি?</strong></li>
</ul>

<hr class="my-8 border-border/80" />

<!-- সূরা আন-নিসা ৪:৪ আয়াত কার্ড -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground flex items-center gap-2">
      <span>সূরা আন-নিসা ৪:৪: আলোচনার কেন্দ্রবিন্দু</span>
    </h2>
  </div>

  <div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
    <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
      পবিত্র কুরআন — সূরা আন-নিসা (৪:৪)
    </div>
    
    <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2">
      وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً ۚ فَإِن طِبْنَ لَكُمْ عَن شَيْءٍ مِّنْهُ نَفْسًا فَكُلُوهُ هَنِيئًا مَّرِيئًا
    </p>

    <div class="border-t border-border/80 pt-4 space-y-2">
      <p class="text-sm sm:text-base font-sans text-muted-foreground italic leading-relaxed">
        <strong>উচ্চারণ:</strong> Wa ātū an-nisā’a ṣaduqātihinna niḥlatan. Fa-in ṭibna lakum ‘an shay’in minhu nafsan fa-kulūhu hanī’an marī’an.
      </p>
      
      <div class="p-4 rounded-xl bg-background/80 border border-border/60 text-foreground font-serif leading-relaxed text-sm sm:text-base">
        <strong class="text-primary font-sans block mb-1">একটি তুলনামূলকভাবে আক্ষরিক অনুবাদ:</strong>
        “আর নারীদের তাদের <strong>صَدُقَات (ṣaduqāt)</strong>-সমূহ প্রদান করো, স্বতঃস্ফূর্তভাবে। অতঃপর তারা যদি সেখান থেকে কোনো কিছু তোমাদের জন্য স্বতঃস্ফূর্তভাবে ছেড়ে দেয়, তবে তা গ্রহণ করো, তৃপ্তিকর ও উপভোগ্যরূপে।”
      </div>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে সবচেয়ে লক্ষণীয় বিষয় হলো, কুরআন বলেনি:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3">
    <div class="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 text-foreground font-serif text-sm sm:text-base">
      ❌ <em>“তোমাদের স্ত্রীদের যৌন সম্পর্কের বিনিময়ে অর্থ দাও।”</em>
    </div>
    <div class="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 text-foreground font-serif text-sm sm:text-base">
      ❌ <em>“বিবাহের মাধ্যমে যৌন সম্পর্ক বৈধ করার মূল্য হিসেবে অর্থ প্রদান করো।”</em>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতের প্রকৃত শব্দগুলো পরীক্ষা করলে আমরা সম্পূর্ণ ভিন্ন একটি বিশুদ্ধ ভাষাগত ও মানবিক কাঠামো দেখতে পাই।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- টেবিল ১: পরিভাষাসমূহের ছক -->
<div class="my-8 space-y-3">
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    📊 কুরআনে বিবাহের আর্থিক ও সম্মানসূচক প্রদান সম্পর্কিত মূল পরিভাষাসমূহ
  </h3>
  <div class="overflow-x-auto rounded-2xl border border-border shadow-xs">
    <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
      <thead class="bg-muted/80 text-foreground font-bold border-b border-border">
        <tr>
          <th class="py-3.5 px-4 font-bold">কুরআনিক শব্দ</th>
          <th class="py-3.5 px-4 font-bold">মূলধাতু (Root)</th>
          <th class="py-3.5 px-4 font-bold">কুরআনিক রেফারেন্স</th>
          <th class="py-3.5 px-4 font-bold">প্রচলিত অনুবাদ (ফিকহি)</th>
          <th class="py-3.5 px-4 font-bold text-primary">কুরআনের নিজস্ব ভাষাগত অর্থক্ষেত্র</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-foreground/90">
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">صَدُقَات (ṣaduqāt)</td>
          <td class="py-3 px-4 font-mono text-xs">ص ـ د ـ ق</td>
          <td class="py-3 px-4">সূরা ৪:৪</td>
          <td class="py-3 px-4 font-semibold text-rose-500">মহর (দেনমোহর)</td>
          <td class="py-3 px-4">সত্যতা, আন্তরিকতা, নিষ্ঠাবান ভালোবাসার প্রতীকী উপহার ও প্রদেয় অধিকার।</td>
        </tr>
        <tr class="hover:bg-muted/20 bg-muted/5">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">نِحْلَةً (niḥlatan)</td>
          <td class="py-3 px-4 font-mono text-xs">ن ـ ح ـ ل</td>
          <td class="py-3 px-4">সূরা ৪:৪</td>
          <td class="py-3 px-4">খুশিমনে / বাধ্যতামূলক</td>
          <td class="py-3 px-4">কোনো ব্যবসায়িক বিনিময় বা বাধ্যবাধকতা ছাড়া আন্তরিক ও স্বতঃস্ফূর্ত দান।</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">أُجُور (ujūr)</td>
          <td class="py-3 px-4 font-mono text-xs">أ ـ ج ـ ر</td>
          <td class="py-3 px-4">সূরা ৪:২৪</td>
          <td class="py-3 px-4 font-semibold text-rose-500">মহর</td>
          <td class="py-3 px-4">পারস্পরিক সম্মানজনক প্রতিদান, অর্জিত মূল্য ও সম্পর্কের ফলস্বরূপ প্রাপ্য অংশ।</td>
        </tr>
        <tr class="hover:bg-muted/20 bg-muted/5">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">فَرِيضَةً (farīḍatan)</td>
          <td class="py-3 px-4 font-mono text-xs">ف ـ ر ـ ض</td>
          <td class="py-3 px-4">সূরা ৪:২৪</td>
          <td class="py-3 px-4 font-semibold text-rose-500">মহর ধার্যকরণ</td>
          <td class="py-3 px-4">সুনির্দিষ্টভাবে স্থিরকৃত, নির্ধারিত ও অলঙ্ঘনীয় অংশ বা দায়িত্ব।</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-primary font-arabic text-lg">مَا آتَيْتُمُوهُنَّ</td>
          <td class="py-3 px-4 font-mono text-xs">أ ـ ت ـ ي</td>
          <td class="py-3 px-4">সূরা ৪:১৯</td>
          <td class="py-3 px-4">প্রদত্ত দেনমোহর</td>
          <td class="py-3 px-4">নারীদের তোমরা যা প্রদান করেছ—তার সামগ্রিক আর্থিক ও বস্তুগত পরিসর।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<hr class="my-8 border-border/80" />

<!-- صَدُقَات (ṣaduqāt): শব্দটির উৎস কী? -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ১. صَدُقَات (ṣaduqāt): শব্দটির উৎস ও অর্থক্ষেত্র কী?
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>صَدُقَات (ṣaduqāt)</strong> শব্দটি এসেছে মূল ধাতু: <strong>ص ـ د ـ ق (ṣād – dāl – qāf)</strong> থেকে। ধাতুটির মৌলিক অর্থক্ষেত্রের মধ্যে রয়েছে: <em>সত্যতা, সত্যনিষ্ঠতা, আন্তরিকতা, সত্য প্রমাণ করা, এবং সত্যের সঙ্গে সামঞ্জস্যপূর্ণ হওয়া।</em>
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এই একই ধাতু থেকে উদ্ভূত কুরআনের সুপরিচিত শব্দসমূহ:
  </p>

  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-base font-serif text-foreground/90 my-3">
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center justify-between">
      <span><strong>صِدْق (ṣidq)</strong></span>
      <span class="text-muted-foreground">সত্যতা</span>
    </li>
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center justify-between">
      <span><strong>صَادِق (ṣādiq)</strong></span>
      <span class="text-muted-foreground">সত্যনিষ্ঠ ব্যক্তি</span>
    </li>
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center justify-between">
      <span><strong>صَدَقَ (ṣadaqa)</strong></span>
      <span class="text-muted-foreground">সে সত্য বলল / প্রমাণ করল</span>
    </li>
    <li class="p-3 rounded-lg bg-secondary/60 border border-border/60 flex items-center justify-between">
      <span><strong>صَدَقَة (ṣadaqah)</strong></span>
      <span class="text-muted-foreground">দান / সত্যনিষ্ঠতার প্রকাশ</span>
    </li>
  </ul>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ৪:৪-এ ব্যবহৃত রূপটি হলো: <strong>صَدُقَاتِهِنَّ (ṣaduqātihinna)</strong>।
  </p>

  <div class="p-4 rounded-xl bg-primary/10 border border-primary/20 font-serif text-base sm:text-lg space-y-1">
    <div><strong>صَدُقَات (ṣaduqāt)</strong> = صَدُقَة (ṣaduqah)-এর বহুবচন</div>
    <div><strong>هِنَّ (hinna)</strong> = তাদের (স্ত্রীলিঙ্গ বহুবচন)</div>
    <div class="text-primary font-bold pt-1">⇨ صَدُقَاتِهِنَّ = “তাদের صَدُقَات (ṣaduqāt)”</div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে কুরআনের শব্দটি <strong>مَهْر (mahr)</strong> নয়। তাই অনুবাদে সরাসরি “মহর” বসিয়ে দিলে পাঠকের সামনে কুরআনের মূল শব্দটি আর থাকে না। তখন একটি পরবর্তী পরিভাষা কুরআনের শব্দের জায়গা দখল করে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- نِحْلَةً (niḥlatan) -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ২. نِحْلَةً (niḥlatan): প্রদানের প্রকৃতি নির্দেশক শব্দ
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আয়াতের পরের শব্দ: <strong>نِحْلَةً (niḥlatan)</strong>। এর মূল ধাতু: <strong>ن ـ ح ـ ل (nūn – ḥā – lām)</strong>।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>نِحْلَة (niḥlah)</strong> শব্দের অর্থক্ষেত্রে রয়েছে: <em>দান, স্বেচ্ছাপ্রদান, আন্তরিকভাবে কিছু প্রদান করার ধারণা।</em>
  </p>

  <blockquote class="p-4 rounded-xl bg-secondary/50 border-l-4 border-primary font-serif font-semibold text-lg text-primary">
    وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً
  </blockquote>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এর মধ্যে শুধু “অর্থ প্রদান” নয়, প্রদানের প্রকৃতি সম্পর্কেও একটি স্পষ্ট ঐশ্বরিক নির্দেশ রয়েছে। অর্থাৎ নারীদের তাদের <strong>صَدُقَات (ṣaduqāt)</strong> প্রদান করতে হবে <strong>نِحْلَة (niḥlah)</strong> বা আন্তরিক স্বেচ্ছাপ্রদান হিসেবে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium text-foreground">
    এখানে অর্থ প্রদানের সঙ্গে কোনো ‘যৌন অধিকারের মূল্য’ বা ব্যবসায়িক দেনা-পাওনার ধারণা সরাসরি প্রকাশিত হয় না।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ৪:৪-এর দ্বিতীয় অংশ -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৩. ৪:৪-এর দ্বিতীয় অংশ: নারীর নিজস্ব ইচ্ছার প্রাধান্য
    </h2>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-border">
    <p class="text-xl sm:text-2xl font-arabic text-right text-foreground font-medium">
      فَإِن طِبْنَ لَكُمْ عَن شَيْءٍ مِّنْهُ نَفْسًا فَكُلُوهُ هَنِيئًا مَّرِيئًا
    </p>
    <p class="text-xs sm:text-sm font-sans text-muted-foreground italic mt-2">
      উচ্চারণ: Fa-in ṭibna lakum ‘an shay’in minhu nafsan fa-kulūhu hanī’an marī’an.
    </p>
  </div>

  <div class="space-y-3 font-serif text-base sm:text-lg text-foreground/90">
    <p>
      এখানে দুটি শব্দ অত্যন্ত তাৎপর্যপূর্ণ:
    </p>
    <ul class="list-disc list-inside space-y-2 pl-2">
      <li><strong>طِبْنَ (ṭibna):</strong> ধাতু হলো <strong>ط ـ ي ـ ب (ṭ-y-b)</strong>। মূল অর্থক্ষেত্র: ভালো, মনোরম, বিশুদ্ধ, স্বাচ্ছন্দ্যকর হওয়া।</li>
      <li><strong>نَفْسًا (nafsan):</strong> ধাতু হলো <strong>ن ـ ف ـ س (n-f-s)</strong>। এখানে <strong>نَفْسًا</strong> বিশেষভাবে ব্যক্তির নিজস্ব ইচ্ছা বা অন্তঃসত্তাগত আন্তরিক সম্মতির দিকটি প্রকাশ করে।</li>
    </ul>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অর্থাৎ আয়াতটি এমন একটি পরিস্থিতির কথা বলছে যেখানে নারী নিজের ইচ্ছায় তার প্রাপ্য কোনো অংশ ছেড়ে দিলে তা পুরুষ গ্রহণ করতে পারে। কিন্তু এখানে একটি অলঙ্ঘনীয় শর্ত রয়েছে:
  </p>

  <blockquote class="p-4 rounded-xl bg-amber-500/10 border-l-4 border-amber-500 font-serif font-bold text-lg text-foreground">
    “তাকে সম্পূর্ণ স্বেচ্ছায় তা করতে হবে — কোনো প্রকার সামাজিক জবরদস্তি, পারিবারিক চাপ বা মানসিক ব্ল্যাকমেইলের মাধ্যমে নয়।”
  </blockquote>
</section>

<hr class="my-8 border-border/80" />

<!-- আর্থিক অধিকার নেই? -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৪. তাহলে কি কুরআনে নারীর জন্য কোনো আর্থিক অধিকার নেই?
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে কোনো অতিরঞ্জিত সিদ্ধান্তে যাওয়াও ঠিক হবে না। কুরআন ৪:৪-এ নারীদের উদ্দেশ্যে কোনো কিছু <strong>প্রদান করার নির্দেশ</strong> দিয়েছে। তাই “কুরআনে নারীর জন্য কোনো আর্থিক প্রদান নেই” বলা ৪:৪-এর সরাসরি বিরোধী হবে।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কিন্তু অন্যদিকে এটাও বলা যাবে না যে কুরআন ৪:৪-এ সরাসরি “যৌন সম্পর্কের মূল্য” নির্ধারণ করেছে। আয়াতের ভাষায় এমন কোনো শব্দ নেই যার অর্থ:
  </p>

  <div class="p-4 rounded-xl bg-secondary/80 border border-border space-y-1.5 font-serif text-base text-foreground/90">
    <div>❌ “যৌন সম্পর্কের বিনিময়মূল্য”</div>
    <div>❌ “নারীর শরীরের আর্থিক মূল্য”</div>
    <div>❌ “যৌন সম্পর্ক বৈধ করার জন্য প্রদেয় অর্থ”</div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 font-medium">
    এগুলো কুরআনের সরাসরি শব্দ নয়; বরং পরবর্তী পুরুষতান্ত্রিক বা আইনি ব্যাখ্যার অতিরিক্ত সংযোজন।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- أُجُور (ujūr) এবং فَرِيضَةً (farīḍatan) -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৫. বিবাহের ক্ষেত্রে অন্যান্য কুরআনিক শব্দ: أُجُور (ujūr) ও فَرِيضَةً (farīḍatan)
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনে বিবাহ-সম্পর্কিত প্রসঙ্গে <strong>أُجُور (ujūr)</strong> শব্দও এসেছে। যেমন সূরা আন-নিসা ৪:২৪:
  </p>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-border space-y-2">
    <p class="text-xl sm:text-2xl font-arabic text-right text-foreground font-medium">
      فَمَا اسْتَمْتَعْتُم بِهِ مِنْهُنَّ فَآتُوهُنَّ أُجُورَهُنَّ فَرِيضَةً
    </p>
    <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">
      উচ্চারণ: Fa-mā istamta‘tum bihi minhunna fa-ātūhunna ujūrahunna farīḍatan.
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    প্রচলিত অনুবাদে এখানে <strong>أُجُور (ujūr)</strong>-কে নির্বিচারে ‘মহর’ বলা হয়। কিন্তু শব্দটির মূল ধাতু: <strong>أ ـ ج ـ ر (hamzah – jīm – rā)</strong>।
  </p>

  <ul class="list-disc list-inside space-y-1.5 text-base font-serif text-foreground/90 pl-2">
    <li><strong>أَجْر (ajr):</strong> প্রতিদান, সম্মানজনক পাওনা, কাজের বিনিময়, ফলস্বরূপ প্রাপ্য।</li>
    <li><strong>أُجُور (ujūr):</strong> তার বহুবচন।</li>
  </ul>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    অতএব <strong>أُجُور (ujūr)</strong>-কে শুধু “মহর” বললে শব্দটির বৃহত্তর কুরআনিক অর্থক্ষেত্র অদৃশ্য হয়ে যায়। একই শব্দমূল কুরআনে সৎকাজের প্রতিদান, আল্লাহর পক্ষ থেকে প্রতিদান ইত্যাদি অর্থেও ব্যাপকভাবে ব্যবহৃত হয়েছে।
  </p>

  <div class="p-5 rounded-2xl bg-secondary/60 border border-border/80 space-y-3">
    <h3 class="text-lg font-bold font-serif text-primary">فَرِيضَةً (farīḍatan) কী?</h3>
    <p class="text-base font-serif text-foreground/90 leading-relaxed">
      ৪:২৪-এর একই বাক্যে আছে <strong>فَرِيضَةً (farīḍatan)</strong>। ধাতু: <strong>ف ـ ر ـ ض (fā – rā – ḍād)</strong>। মূল অর্থক্ষেত্র: <em>নির্ধারণ করা, নির্দিষ্ট করা, বাধ্যতামূলকভাবে স্থির করা, নির্ধারিত অংশ।</em>
    </p>
    <div class="p-3 rounded-xl bg-background border border-border/60 font-serif text-sm sm:text-base">
      <strong>فَرِيضَة (farīḍah)</strong> = নির্ধারিত / স্থিরকৃত দায়িত্ব বা অংশ। এখানেও এটিকে শুধু “মহর” বলা একটি ব্যাখ্যাগত সিদ্ধান্ত, কুরআনের সরাসরি আভিধানিক অনুবাদ নয়।
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- ৪:১৯-এর সঙ্গে ৪:৪ মিলিয়ে পড়লে -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৬. ৪:১৯-এর সঙ্গে ৪:৪ মিলিয়ে পড়লে
    </h2>
  </div>

  <div class="p-5 rounded-2xl bg-secondary/50 border border-border space-y-2">
    <p class="text-xl sm:text-2xl font-arabic text-right text-foreground font-medium">
      يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَحِلُّ لَكُمْ أَن تَرِثُوا النِّسَاءَ كَرْهًا ۖ وَلَا تَعْضُلُوهُنَّ لِتَذْهَبُوا بِبَعْضِ مَا آتَيْتُمُوهُنَّ إِلَّا أَن يَأْتِينَ بِفَاحِشَةٍ مُّبَيِّنَةٍ
    </p>
    <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">
      উচ্চারণ: Yā ayyuhā alladhīna āmanū lā yaḥillu lakum an tarithū an-nisā’a karhan, wa lā ta‘ḍulūhunna li-tadhhabū bi-ba‘ḍi mā ātaytumūhunna illā an ya’tīna bi-fāḥishatin mubayyinah.
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে একটি গুরুত্বপূর্ণ অংশ: <strong>بِبَعْضِ مَا آتَيْتُمُوهُنَّ (bi-ba‘ḍi mā ātaytumūhunna)</strong> — অর্থ: <em>“তোমরা তাদের যা দিয়েছ, তার কিছু অংশ...”</em>।
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে আবার নারীদের সম্পদ দেওয়ার কথা এসেছে। কিন্তু কুরআন এখানেও <strong>مَهْر (mahr)</strong> শব্দ ব্যবহার করেনি। এটি প্রমাণ করে যে কুরআন নারীদের দেওয়া সম্পদ বা অধিকারের প্রসঙ্গকে তার নিজস্ব বিস্তৃত পরিভাষায় প্রকাশ করেছে।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- ৪:৮২ এর মূলনীতি -->
<section class="my-10 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৭. কুরআনের ভাষাকে পরবর্তী পরিভাষার অধীন করা উচিত কি?
    </h2>
  </div>

  <!-- ৪:৮২ মেথডোলজি বক্স -->
  <div class="my-6 p-6 rounded-2xl bg-secondary/80 border border-primary/30 space-y-3">
    <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
      <span>📖</span> পদ্ধতিগত মূলনীতি — সূরা আন-নিসা (৪:৮২)
    </div>
    <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-foreground font-medium">
      أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
    </p>
    <p class="text-xs sm:text-sm font-sans text-muted-foreground italic">
      উচ্চারণ: Afalā yatadabbarūna al-qur’āna, wa law kāna min ‘indi ghayri Allāhi lawajadū fīhi ikhtilāfan kathīrā.
    </p>
    <p class="text-sm sm:text-base font-serif text-foreground/90 border-t border-border pt-2">
      <strong>অর্থ:</strong> “তবে কি তারা কুরআন নিয়ে গভীরভাবে চিন্তা করে না? আর যদি তা আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে প্রচুর বৈপরীত্য পেত।”
    </p>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    এখানে <strong>يَتَدَبَّرُونَ (yatadabbarūn)</strong> শব্দটি এসেছে: <strong>د ـ ب ـ ر (d-b-r)</strong> মূলধাতু থেকে, যার সঙ্গে কোনো বিষয়ের পরিণতি, গভীরতা ও অন্তর্নিহিত ধারাবাহিকতা অনুসরণ করার ধারণা যুক্ত। অর্থাৎ কুরআনের একটি শব্দকে আলাদা করে নিয়ে তার ওপর মনগড়া সিদ্ধান্ত দাঁড় করানো নয়; বরং শব্দটি কুরআনের অন্যান্য ব্যবহারের সঙ্গে মিলিয়ে দেখা জরুরি।
  </p>
</section>

<hr class="my-8 border-border/80" />

<!-- টেবিল ২: তুলনামূলক ছক -->
<div class="my-8 space-y-3">
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground">
    📋 তুলনামূলক ছক: কুরআনিক সরাসরি পাঠ বনাম প্রচলিত ফিকহি কাঠামো
  </h3>
  <div class="overflow-x-auto rounded-2xl border border-border shadow-xs">
    <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
      <thead class="bg-muted/80 text-foreground font-bold border-b border-border">
        <tr>
          <th class="py-3 px-4 font-bold">মূল্যায়নের ক্ষেত্র</th>
          <th class="py-3 px-4 font-bold text-primary">কুরআনের নিজস্ব পাঠ (৪:৪, ৪:২৪)</th>
          <th class="py-3 px-4 font-bold text-muted-foreground">প্রচলিত সামাজিক/ফিকহি ধারণা</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/60 text-foreground/90">
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-foreground">মূল পরিভাষা</td>
          <td class="py-3 px-4 text-primary font-bold">صَدُقَات (ṣaduqāt), أُجُور (ujūr), فَرِيضَة (farīḍah)</td>
          <td class="py-3 px-4">مَهْر (Mahr) — কুরআনে শব্দটি নেই</td>
        </tr>
        <tr class="hover:bg-muted/20 bg-muted/5">
          <td class="py-3 px-4 font-bold text-foreground">প্রদানের প্রকৃতি</td>
          <td class="py-3 px-4 text-primary font-medium">نِحْلَة (স্বতঃস্ফূর্ত ও আন্তরিক উপহার, শ্রদ্ধার প্রকাশ)</td>
          <td class="py-3 px-4">বিবাহ চুক্তির আবশ্যিক দেনা বা পণ্যমূল্য</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-foreground">যৌন সম্পর্কের দৃষ্টিভঙ্গি</td>
          <td class="py-3 px-4 text-primary font-medium">কোথাও শরীরের বা সম্পর্কের 'মূল্য' বলা হয়নি</td>
          <td class="py-3 px-4">বহু ফতোয়ায় 'যৌন অধিকারের বিনিময়মূল্য' হিসেবে চিত্রিত</td>
        </tr>
        <tr class="hover:bg-muted/20 bg-muted/5">
          <td class="py-3 px-4 font-bold text-foreground">নারীর স্বাধিকার</td>
          <td class="py-3 px-4 text-primary font-medium">সম্পূর্ণ নারী নিজেই এর পূর্ণ মালিক এবং স্বেচ্ছায় ছাড় দিতে পারে</td>
          <td class="py-3 px-4">সামাজিক জটিলতা, দেনমোহর বাকি রাখা ও কাজির মধ্যস্থতা</td>
        </tr>
        <tr class="hover:bg-muted/20">
          <td class="py-3 px-4 font-bold text-foreground">পদ্ধতিগত উৎস</td>
          <td class="py-3 px-4 text-primary font-medium">সূরা ৪:৮২ ফিল্টার (শব্দতত্ত্ব ও কুরআনিক আন্তঃপাঠ)</td>
          <td class="py-3 px-4">পরবর্তী ঐতিহাসিক রেওয়াজ ও সামাজিক কাঠামোর আরোপ</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<hr class="my-8 border-border/80" />

<!-- প্রচলিত ধারণার সমস্যা কোথায়? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৮. তাহলে প্রচলিত ‘মহর’ ধারণার সমস্যা কোথায়?
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    সমস্যাটি মূলত তিনটি সুনির্দিষ্ট স্তরে চিহ্নিত করা যায়:
  </p>

  <div class="space-y-4 font-serif">
    <div class="p-5 rounded-2xl bg-secondary/50 border border-border/80 space-y-2">
      <h3 class="text-lg font-bold text-primary flex items-center gap-2">
        <span class="size-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-sans">১</span>
        প্রথম স্তর: শব্দতাত্ত্বিক স্তর
      </h3>
      <p class="text-base leading-relaxed text-foreground/90">
        কুরআনে <strong>مَهْر (mahr)</strong> শব্দটি নেই। কুরআনে রয়েছে <strong>صَدُقَات (ṣaduqāt)</strong>, <strong>أُجُور (ujūr)</strong>, এবং <strong>فَرِيضَة (farīḍah)</strong>। এই শব্দগুলোকে একটিমাত্র পরবর্তী পরিভাষা “মহর” দিয়ে প্রতিস্থাপন করলে কুরআনের মূল শব্দগত পার্থক্য হারিয়ে যায়।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-secondary/50 border border-border/80 space-y-2">
      <h3 class="text-lg font-bold text-primary flex items-center gap-2">
        <span class="size-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-sans">২</span>
        দ্বিতীয় স্তর: ধারণাগত অর্থ
      </h3>
      <p class="text-base leading-relaxed text-foreground/90">
        ৪:৪-এ নারীদের কিছু প্রদান করার নির্দেশ আছে; কিন্তু সেখানে “যৌন সম্পর্কের মূল্য” কথাটি নেই। তাই “নারীর সঙ্গে যৌন সম্পর্কের বিনিময়ে মূল্য প্রদান”কে আয়াতের সরাসরি অর্থ বলা একটি অযাচিত অতিরিক্ত সংযোজন।
      </p>
    </div>

    <div class="p-5 rounded-2xl bg-secondary/50 border border-border/80 space-y-2">
      <h3 class="text-lg font-bold text-primary flex items-center gap-2">
        <span class="size-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-sans">৩</span>
        তৃতীয় স্তর: পরবর্তী সামাজিক বিধান
      </h3>
      <p class="text-base leading-relaxed text-foreground/90">
        কুরআনের একটি শব্দের অনুবাদ থেকে পরবর্তীতে যদি বিশাল সামাজিক ও আইনি কাঠামো তৈরি হয়—কত টাকা, কখন দিতে হবে, না দিলে কী হবে, কীভাবে নির্ধারণ করতে হবে—তাহলে প্রতিটি নিয়মের জন্য আলাদা কুরআনিক ভিত্তি খুঁজতে হবে। শুধু একটি অনুবাদ সেই পুরো কাঠামোর অকাট্য প্রমাণ হতে পারে না।
      </p>
    </div>
  </div>
</section>

<hr class="my-8 border-border/80" />

<!-- ৪:৪ আমাদের কী নিশ্চিতভাবে বলে? -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      ৯. ৪:৪ আমাদের কী নিশ্চিতভাবে বলে?
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কুরআনের মূল পাঠ্যের ভিত্তিতে অন্তত ৭টি বিষয় অত্যন্ত স্পষ্ট ও নিশ্চিত:
  </p>

  <ol class="list-decimal list-inside space-y-3 text-base sm:text-lg font-serif text-foreground/90 pl-2">
    <li>কুরআনে <strong>مَهْر (mahr)</strong> শব্দটি নেই।</li>
    <li>৪:৪-এ নারীদের <strong>صَدُقَات (ṣaduqāt)</strong> প্রদান করার দ্ব্যর্থহীন নির্দেশ আছে।</li>
    <li>এই প্রদানের সঙ্গে <strong>نِحْلَة (niḥlah)</strong> শব্দ ব্যবহৃত হয়েছে (স্বতঃস্ফূর্ত আন্তরিক দান)।</li>
    <li>নারীর নিজের ইচ্ছায় প্রদত্ত কোনো অংশ ছেড়ে দেওয়ার বিষয়টি বিশেষভাবে উল্লেখ করা হয়েছে।</li>
    <li>আয়াতে “নারীর শরীরের মূল্য” বা “যৌন সম্পর্কের মূল্য” কথাটি সরাসরি অনুপস্থিত।</li>
    <li>বিবাহ-সম্পর্কিত অন্য আয়াতে <strong>أُجُور (ujūr)</strong> এবং <strong>فَرِيضَة (farīḍah)</strong> শব্দও ব্যবহৃত হয়েছে।</li>
    <li>তাই এসব পৃথক কুরআনিক শব্দকে একটি মাত্র পরবর্তী পরিভাষা দিয়ে প্রতিস্থাপন করার আগে তাদের নিজস্ব ভাষাগত অর্থ ও কুরআনিক ব্যবহার পরীক্ষা করা অবশ্যকর্তব্য।</li>
  </ol>
</section>

<hr class="my-8 border-border/80" />

<!-- উপসংহার -->
<section class="my-10 space-y-6">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground">
      উপসংহার: প্রশ্নটি ‘মহর আছে কি নেই’ নয়
    </h2>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    আসল প্রশ্ন আরও গভীর। আমরা যখন কুরআন পড়ি, তখন কি কুরআনের শব্দকে তার নিজের অর্থক্ষেত্রে বুঝতে চেষ্টা করি? নাকি আগে থেকেই আমাদের কাছে থাকা একটি ধারণা নিয়ে কুরআনের আয়াতের কাছে যাই, তারপর সেই ধারণার সঙ্গে সামঞ্জস্যপূর্ণ একটি শব্দ বেছে নিই?
  </p>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    <strong>مَهْر (mahr)</strong> কুরআনের শব্দ নয়; কিন্তু নারীদের প্রদান সম্পর্কিত কুরআনিক নির্দেশ অবশ্যই আছে। তাই সঠিক গবেষণার পথ চরমপন্থী কোনো প্রান্তিকতা নয়:
  </p>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 font-serif">
    <div class="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-foreground">
      ❌ <em>“মহর শব্দ নেই, অতএব কোনো আর্থিক প্রদান নেই।”</em>
    </div>
    <div class="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-foreground">
      ❌ <em>“মহর প্রচলিত ধারণা, অতএব ৪:৪-এর অর্থ অবশ্যই যৌন সম্পর্কের বিনিময়মূল্য।”</em>
    </div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    বরং কুরআনের প্রতিটি শব্দকে তার মূল ধাতু, রূপ, ব্যাকরণ, বাক্যগত অবস্থান এবং অন্যান্য কুরআনিক ব্যবহারের সঙ্গে মিলিয়ে দেখতে হবে:
  </p>

  <div class="p-5 rounded-2xl bg-secondary/80 border border-primary/20 text-center font-serif text-base sm:text-lg text-primary font-semibold space-y-1">
    <div>صَدُقَات (ṣaduqāt) কী? &nbsp; | &nbsp; نِحْلَة (niḥlah) কী?</div>
    <div>أُجُور (ujūr) কী? &nbsp; | &nbsp; فَرِيضَة (farīḍah) কী?</div>
  </div>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কারণ কুরআন বোঝার ক্ষেত্রে সবচেয়ে নিরাপদ পদ্ধতি হলো একটি প্রচলিত শব্দ দিয়ে কুরআনের শব্দকে ঢেকে না দেওয়া।
  </p>

  <blockquote class="p-6 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/10 to-transparent border-l-4 border-primary text-base sm:text-xl font-serif text-foreground font-semibold leading-relaxed my-6 shadow-xs text-center">
    “শব্দের কাছে ফিরে যাওয়া।<br />
    আয়াতের কাছে ফিরে যাওয়া।<br />
    প্রসঙ্গের কাছে ফিরে যাওয়া।”
  </blockquote>

  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    কোনো প্রচলিত ধারণা সত্য হতে পারে। কিন্তু তার সত্যতা প্রমাণের জন্য কেবল প্রচলন যথেষ্ট নয়। কুরআনের বক্তব্য জানতে হলে শেষ পর্যন্ত ফিরে যেতে হয় কুরআনের কাছেই।
  </p>
</section>
`.trim();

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
  category_id: categoryData.id,
  category_ids: [categoryData.id, "9397b0e6-f196-47a1-80bd-fdfc98f82015"],
  tags: tags,
  author: authorData,
  category: categoryData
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
  category_id: categoryData.id,
  category_ids: [categoryData.id, "9397b0e6-f196-47a1-80bd-fdfc98f82015"],
  tags: tags,
  author: authorData,
  category: categoryData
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
  // Remove old occurrence if present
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
const sqlFilePath = path.resolve('scripts/insert_surah_4_4_mahr_article.sql');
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
  '${categoryData.id}',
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
console.log('✅ scripts/insert_surah_4_4_mahr_article.sql created successfully.');
console.log('🎉 Article setup complete!');

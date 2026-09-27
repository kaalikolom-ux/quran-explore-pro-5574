import fs from 'fs';
import path from 'path';

const ARTICLE_ID = "e937a085-9a37-4b37-9e37-da7ab37e9037";
const SLUG = "an-nasi-quran-9-37-lexical-research";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.
const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "'নাসি' (ٱلنَّسِيٓءُ) ও ৯:৩৭ এর স্বরূপ: ৩৩টি পদের ব্যুৎপত্তি, শব্দমূল ও পারমুটেশনভিত্তিক গবেষণা";
const TITLE_EN = "An-Nasi' (Surah At-Tawbah 9:37): 33-Word Root Lexical Breakdown and Permutation-Based Research";

const EXCERPT_BN = "সূরা আত-তাওবাহর ৩৭ নম্বর আয়াতে উল্লিখিত 'নাসি' (ٱلنَّسِيٓءُ) কেন কুফরির বৃদ্ধি? ৩৩টি শব্দের মূল ধাতু (Roots), পুঙ্খানুপুঙ্খ শব্দার্থ, তিন ভিন্ন পারমুটেশনভিত্তিক অনুবাদ এবং জাহেলি ক্যালেন্ডার সংস্কারের তাত্ত্বিক ও পদ্ধতিগত বিশ্লেষণ।";
const EXCERPT_EN = "Why is 'An-Nasi'' (9:37) declared an increase in disbelief? A rigorous root-word breakdown of all 33 words, permutation translations, and a structural analysis of calendar manipulation versus divine cosmic order.";

// 33-Word vocabulary dataset
const WORDS_DATA = [
  { no: 1, ar: "إِنَّمَا", tr: "Innamā", root: "أ ن م", bn: "শুধুমাত্র, অবশ্যই", en: "Only, indeed, surely" },
  { no: 2, ar: "ٱلنَّسِيٓءُ", tr: "an-nasīʾu", root: "ن س ء", bn: "পুনঃস্থাপন / সময় স্থানান্তর / পিছনে ধরা", en: "Postponing / translocation / intercalation" },
  { no: 3, ar: "زِيَادَةࣱ", tr: "ziyādah", root: "ز ي د", bn: "বৃদ্ধি, বৃদ্ধি করা", en: "An increase, addition" },
  { no: 4, ar: "فِي", tr: "fī", root: "ف ي", bn: "মধ্যে", en: "In" },
  { no: 5, ar: "ٱلْكُفْرِ", tr: "al-kufri", root: "ك ف ر", bn: "অবিশ্বাস, কুফর", en: "Disbelief, denial" },
  { no: 6, ar: "يُضَلُّ", tr: "yuḍallu", root: "ض ل ل", bn: "পথভ্রষ্ট করা, বিভ্রান্ত করা", en: "Is led astray, misdirected" },
  { no: 7, ar: "بِهِ", tr: "bihi", root: "ب ه", bn: "তার দ্বারা", en: "By it, thereby" },
  { no: 8, ar: "ٱلَّذِينَ", tr: "alladhīna", root: "ذ ي ن", bn: "যারা", en: "Those who" },
  { no: 9, ar: "كَفَرُواْ", tr: "kafarū", root: "ك ف ر", bn: "অবিশ্বাসী হয়েছে", en: "Disbelieved" },
  { no: 10, ar: "يُحِلُّونَهُۥ", tr: "yuḥillūnahu", root: "ح ل ل", bn: "তারা হালাল করে", en: "They make it lawful" },
  { no: 11, ar: "عَامࣰا", tr: "ʿāman", root: "ع و م", bn: "একটি বছর, সময়কাল", en: "One year, a period" },
  { no: 12, ar: "وَ", tr: "wa", root: "و", bn: "এবং", en: "And" },
  { no: 13, ar: "يُحَرِّمُونَهُۥ", tr: "yuḥarrimūnahu", root: "ح ر م", bn: "তারা হারাম করে", en: "They make it unlawful / forbidden" },
  { no: 14, ar: "عَامࣰا", tr: "ʿāman", root: "ع و م", bn: "একটি বছর, সময়কাল", en: "Another year, a period" },
  { no: 15, ar: "لِّيُوَاطِئُواْ", tr: "li-yuwāṭiʾū", root: "و ط ئ", bn: "মিলে রাখতে, মিলিয়ে চলতে", en: "To match, adjust, make agree" },
  { no: 16, ar: "عِدَّةَ", tr: "ʿiddata", root: "ع د د", bn: "সংখ্যা, পরিমাণ", en: "The count, number" },
  { no: 17, ar: "مَا", tr: "mā", root: "م ا", bn: "যা", en: "What, that which" },
  { no: 18, ar: "حَرَّمَ", tr: "ḥarrama", root: "ح ر م", bn: "হারাম করেছে", en: "Has forbidden" },
  { no: 19, ar: "ٱللَّهُ", tr: "Allāhu", root: "أ ل ه", bn: "আল্লাহ", en: "Allah" },
  { no: 20, ar: "فَيُحِلُّواْ", tr: "fa-yuḥillū", root: "ح ل ل", bn: "তারা হালাল করে", en: "So they make lawful" },
  { no: 21, ar: "مَا", tr: "mā", root: "م ا", bn: "যা", en: "What" },
  { no: 22, ar: "حَرَّمَ", tr: "ḥarrama", root: "ح ر م", bn: "হারাম করেছে", en: "Has forbidden" },
  { no: 23, ar: "ٱللَّهُ", tr: "Allāhu", root: "أ ل ه", bn: "আল্লাহ", en: "Allah" },
  { no: 24, ar: "زُيِّنَ", tr: "zuyyina", root: "ز ي ن", bn: "সুশোভিত করা হয়েছে, আলোকিত করা হয়েছে", en: "Is made alluring / fair-seeming" },
  { no: 25, ar: "لَهُمۡ", tr: "lahum", root: "ل ه م", bn: "তাদের জন্য", en: "To them" },
  { no: 26, ar: "سُوٓءُ", tr: "sūʾu", root: "س و ء", bn: "মন্দ, খারাপ", en: "The evil, wickedness" },
  { no: 27, ar: "أَعۡمَٰلِهِمۡ", tr: "aʿmālihimu", root: "ع م ل", bn: "তাদের কাজ, তাদের কর্ম", en: "Of their deeds" },
  { no: 28, ar: "وَ", tr: "wa", root: "و", bn: "এবং", en: "And" },
  { no: 29, ar: "ٱللَّهُ", tr: "Allāhu", root: "أ ل ه", bn: "আল্লাহ", en: "Allah" },
  { no: 30, ar: "لَا", tr: "lā", root: "ل ا", bn: "না", en: "Does not" },
  { no: 31, ar: "يَهۡدِي", tr: "yahdī", root: "ه د ي", bn: "হিদায়ত দেন", en: "Guide" },
  { no: 32, ar: "ٱلۡقَوۡمَ", tr: "al-qawma", root: "ق و م", bn: "জনগণ, কওম", en: "The people" },
  { no: 33, ar: "ٱلۡكَٰفِرِينَ", tr: "al-kāfirīn", root: "ك ف ر", bn: "অবিশ্বাসীরা", en: "The disbelieving" },
];

function generateWordTableBn() {
  return `
<div class="my-8 overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-sm">
  <div class="border-b border-primary/15 bg-primary/5 px-4 py-3 sm:px-6">
    <h3 class="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
      <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-semibold">৩</span>
      সূরা আত-তাওবাহ (৯:৩৭) এর ৩৩টি পদের পুঙ্খানুপুঙ্খ শব্দার্থ ও শব্দমূল
    </h3>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm">
      <thead class="bg-secondary/40 text-foreground font-semibold border-b border-border/60">
        <tr>
          <th class="py-3 px-3 text-center w-12">#</th>
          <th class="py-3 px-4 font-arabic text-base text-right">আরবি পদ</th>
          <th class="py-3 px-4">উচ্চারণ</th>
          <th class="py-3 px-4 text-center">শব্দমূল (Root)</th>
          <th class="py-3 px-4">শব্দার্থ ও প্রাঞ্জল অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/40">
        ${WORDS_DATA.map(w => `
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="py-2.5 px-3 text-center text-muted-foreground font-mono font-medium">${w.no}</td>
          <td class="py-2.5 px-4 font-arabic text-lg sm:text-xl text-primary text-right font-medium">${w.ar}</td>
          <td class="py-2.5 px-4 font-medium text-foreground/90">${w.tr}</td>
          <td class="py-2.5 px-4 text-center">
            <span class="inline-block px-2 py-0.5 rounded-md bg-secondary text-primary font-arabic text-sm font-bold border border-primary/15">${w.root}</span>
          </td>
          <td class="py-2.5 px-4 text-foreground/85">${w.bn}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
</div>
`;
}

function generateWordTableEn() {
  return `
<div class="my-8 overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-sm">
  <div class="border-b border-primary/15 bg-primary/5 px-4 py-3 sm:px-6">
    <h3 class="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
      <span class="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-semibold">3</span>
      Complete 33-Word Lexical & Root Breakdown of Surah At-Tawbah (9:37)
    </h3>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs sm:text-sm">
      <thead class="bg-secondary/40 text-foreground font-semibold border-b border-border/60">
        <tr>
          <th class="py-3 px-3 text-center w-12">#</th>
          <th class="py-3 px-4 font-arabic text-base text-right">Arabic Word</th>
          <th class="py-3 px-4">Transliteration</th>
          <th class="py-3 px-4 text-center">Root</th>
          <th class="py-3 px-4">Lexical Meaning</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border/40">
        ${WORDS_DATA.map(w => `
        <tr class="hover:bg-primary/5 transition-colors">
          <td class="py-2.5 px-3 text-center text-muted-foreground font-mono font-medium">${w.no}</td>
          <td class="py-2.5 px-4 font-arabic text-lg sm:text-xl text-primary text-right font-medium">${w.ar}</td>
          <td class="py-2.5 px-4 font-medium text-foreground/90">${w.tr}</td>
          <td class="py-2.5 px-4 text-center">
            <span class="inline-block px-2 py-0.5 rounded-md bg-secondary text-primary font-arabic text-sm font-bold border border-primary/15">${w.root}</span>
          </td>
          <td class="py-2.5 px-4 text-foreground/85">${w.en}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
  </div>
</div>
`;
}

const CONTENT_BN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “আল্লাহর নির্ধারিত বারো মাসের হিসাব ও চারটি সম্মানিত মাসকে মানুষের নিজস্ব সুবিধা ও গোত্রীয় খেয়ালখুশি অনুযায়ী পেছানো বা পরিবর্তন করা সাধারণ কোনো অপরাধ নয়, বরং তা ‘কুফরির বৃদ্ধি’ (زِيَادَةࣱ فِي ٱلۡكُفۡرِ)। সূরা আত-তাওবাহ (৯:৩৭) এর শব্দভিত্তিক ব্যবচ্ছেদ সেই গূঢ় সত্যকেই উন্মোচিত করে।”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  পবিত্র কুরআনে সময়, কালপঞ্জি ও মহাজাগতিক পরিমাপ অত্যন্ত সুনির্দিষ্ট এবং অপরিবর্তনীয় বিধানের অংশ। সূরা আত-তাওবাহর ৩৬ নম্বর আয়াতে আল্লাহ পরিষ্কারভাবে ঘোষণা করেছেন যে, আসমান ও জমিন সৃষ্টির দিন থেকেই আল্লাহর বিধানে মাসের সংখ্যা বারোটি, যার মধ্যে চারটি সম্মানিত বা নিষিদ্ধ (حُرُم)। কিন্তু জাহেলি যুগের আরবরা নিজেদের যুদ্ধ, গোত্রীয় সংঘাত কিংবা বাণিজ্যের স্বার্থে এই নিষিদ্ধ মাসগুলোর হিসাবকে এলোমেলো করে দিত। এই অপকৌশলকেই কুরআনে <strong>'নাসি' (ٱلنَّسِيٓءُ)</strong> আখ্যা দেওয়া হয়েছে।
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>পদ্ধতিগত মূলনীতি (৪:৮২ লজিক্যাল কনসিস্টেন্সি):</strong> কুরআনের কোনো শব্দ আকস্মিক বা অপ্রাসঙ্গিক নয়। 'নাসি' শব্দের মূল ধাতু (ن س ء) থেকে ব্যুৎপত্তি হওয়া পদগুলোর অর্থ ও পারমুটেশন কীভাবে একটি নির্ভুল ঐতিহাসিক ও তাত্ত্বিক কাঠামো নির্দেশ করে, তা এই গবেষণায় পুঙ্খানুপুঙ্খভাবে উদ্ঘাটন করা হয়েছে।
  </p>
</div>

<!-- Ayah Presentation Card -->
<div class="my-8 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-xs">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3 mb-5">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আত-তাওবাহ (৯:৩৭)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মাক্বাম: মাদানী • রুকু: ৫</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl md:text-3xl leading-loose sm:leading-loose text-foreground py-2" dir="rtl">
    إِنَّمَا ٱلنَّسِيٓءُ زِيَادَةࣱ فِي ٱلۡكُفۡرِۖ يُضَلُّ بِهِ ٱلَّذِينَ كَفَرُواْ يُحِلُّونَهُۥ عَامࣰا وَيُحَرِّمُونَهُۥ عَامࣰا لِّيُوَاطِئُواْ عِدَّةَ مَا حَرَّمَ ٱللَّهُ فَيُحِلُّواْ مَا حَرَّمَ ٱللَّهُۚ زُيِّنَ لَهُمۡ سُوٓءُ أَعۡمَٰلِهِمۡۗ وَٱللَّهُ لَا يَهۡدِي ٱلۡقَوۡमَ ٱلۡكَٰفِرِينَ
  </p>

  <div class="mt-4 pt-4 border-t border-border/50 text-xs sm:text-sm font-sans text-muted-foreground leading-relaxed">
    <strong>উচ্চারণ:</strong> <em>Innamā an-nasīʾu ziyādatun fī al-kufri yuḍallu bihi alladhīna kafarū yuḥillūnahu ʿāman wa-yuḥarrimūnahu ʿāman li-yuwāṭiʾū ʿiddata mā ḥarrama Allāhu fa-yuḥillū mā ḥarrama Allāhu; zuyyina lahum sūʾu aʿmālihim; wa-Allāhu lā yahdī al-qawma al-kāfirīn.</em>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">১.</span> 'নাসি' শব্দের তিন ভিন্ন অর্থ ও পারমুটেশনভিত্তিক অনুবাদ
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  আরবি ভাষাতত্ত্ব ও শব্দমূলের গভীর গবেষণায় দেখা যায়, 'নাসি' (ن س ء) শব্দটির তিনটি প্রধান প্রয়োগ রয়েছে: (১) পুনঃস্থাপন বা সংযোজন, (২) সময় বা স্থান স্থানান্তর করা, এবং (৩) পিছিয়ে দেওয়া বা পিছনে ধরা। নিচে এই তিনটি ভিন্ন মাত্রার আলোকে আয়াতের পূর্ণ অনুবাদ উপস্থাপন করা হলো:
</p>

<!-- 3-Column Permutation Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-5 my-8">
  <!-- Permutation 1 -->
  <div class="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 flex flex-col justify-between shadow-xs">
    <div>
      <div class="flex items-center justify-between mb-3">
        <span class="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">পারমুটেশন ১</span>
        <span class="text-xs font-mono text-muted-foreground">নাসি = পুনঃস্থাপন</span>
      </div>
      <h3 class="text-base font-bold text-foreground mb-3">পুনঃস্থাপন (Intercalation)</h3>
      <p class="text-sm font-serif leading-relaxed text-foreground/90">
        “নিশ্চয়ই <strong>পুনঃস্থাপন (নাসি)</strong> অবিশ্বাস বৃদ্ধি করে। এর দ্বারা কাফিররা পথভ্রষ্ট হয়, তারা এক বছর হালাল করে এবং আরেক বছর হারাম করে, যাতে আল্লাহ যা হারাম করেছেন তার সংখ্যা মেলাতে পারে। ফলে আল্লাহ যা হারাম করেছেন, তা তারা হালাল করে। তাদের মন্দ আমলসমূহ তাদের জন্য সুশোভিত করা হয়েছে। আল্লাহ কাফির কওমকে হিদায়ত দেন না।”
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-emerald-500/20 text-[11px] text-muted-foreground">
      প্রাসঙ্গিকতা: সৌর ও চান্দ্র বছরের ব্যবধান মেটাতে অতিরিক্ত মাস পুনঃস্থাপন করা।
    </div>
  </div>

  <!-- Permutation 2 -->
  <div class="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex flex-col justify-between shadow-xs">
    <div>
      <div class="flex items-center justify-between mb-3">
        <span class="px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">পারমুটেশন ২</span>
        <span class="text-xs font-mono text-muted-foreground">নাসি = সময় স্থানান্তর</span>
      </div>
      <h3 class="text-base font-bold text-foreground mb-3">সময় স্থানান্তর (Translocation)</h3>
      <p class="text-sm font-serif leading-relaxed text-foreground/90">
        “নিশ্চয়ই <strong>সময় স্থানান্তর (নাসি)</strong> অবিশ্বাস বৃদ্ধি করে। এর দ্বারা কাফিররা পথভ্রষ্ট হয়, তারা এক বছর হালাল করে এবং আরেক বছর হারাম করে, যাতে আল্লাহ যা হারাম করেছেন তার সংখ্যা মেলাতে পারে। ফলে আল্লাহ যা হারাম করেছেন, তা তারা হালাল করে। তাদের মন্দ আমলসমূহ তাদের জন্য সুশোভিত করা হয়েছে। আল্লাহ কাফির কওমকে হিদায়ত দেন না।”
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-amber-500/20 text-[11px] text-muted-foreground">
      প্রাসঙ্গিকতা: নিষিদ্ধ মাসের পবিত্রতাকে সুবিধামতো অন্য কোনো মাসে স্থানান্তরিত করা।
    </div>
  </div>

  <!-- Permutation 3 -->
  <div class="rounded-2xl border border-sky-500/30 bg-sky-500/5 p-5 flex flex-col justify-between shadow-xs">
    <div>
      <div class="flex items-center justify-between mb-3">
        <span class="px-2.5 py-1 rounded-md bg-sky-500/15 text-sky-700 dark:text-sky-300 text-xs font-bold uppercase tracking-wider">পারমুটেশন ৩</span>
        <span class="text-xs font-mono text-muted-foreground">নাসি = পিছনে ধরা</span>
      </div>
      <h3 class="text-base font-bold text-foreground mb-3">পিছনে ধরা (Postponement)</h3>
      <p class="text-sm font-serif leading-relaxed text-foreground/90">
        “নিশ্চয়ই <strong>পিছনে ধরা (নাসি)</strong> অবিশ্বাস বৃদ্ধি করে। এর দ্বারা কাফিররা পথভ্রষ্ট হয়, তারা এক বছর হালাল করে এবং আরেক বছর হারাম করে, যাতে আল্লাহ যা হারাম করেছেন তার সংখ্যা মেলাতে পারে। ফলে আল্লাহ যা হারাম করেছেন, তা তারা হালাল করে। তাদের মন্দ আমলসমূহ তাদের জন্য সুশোভিত করা হয়েছে। আল্লাহ কাফির কওমকে হিদায়ত দেন না।”
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-sky-500/20 text-[11px] text-muted-foreground">
      প্রাসঙ্গিকতা: যুদ্ধবিরতির মাসকে সাময়িকভাবে বিলম্বিত বা পিছিয়ে রাখা।
    </div>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">২.</span> মূল আয়াতের শব্দভিত্তিক ব্যুৎপত্তি ও বিশ্লেষণ (৩৩টি শব্দ ও রুট)
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  সূরা তাওবার ৩৭ নম্বর আয়াতটি মোট ৩৩টি মৌলিক শব্দ ও ব্যাকরণগত এককের সমন্বয়ে গঠিত। প্রতিটি শব্দের মূল ধাতু (Root) বিশ্লেষণ করলে দেখা যায়, কুরআনের বাক্য গঠন কতটা নিখুঁত এবং গাণিতিকভাবে সুবিন্যস্ত:
</p>

${generateWordTableBn()}

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৩.</span> তাত্ত্বিক বিশ্লেষণ: কেন 'নাসি' কুফরির বৃদ্ধি (زِيَادَةࣱ فِي ٱلۡكُفۡرِ)?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  আল্লাহ সাধারণ গুনাহ বা ভুলত্রুটিকে সরাসরি <em>‘কুফরির বৃদ্ধি’</em> বলেননি। কিন্তু নাসি প্রথাকে কেন এত কঠোর ভাষায় তীব্র নিন্দা করা হলো? এর পেছনে চারটি মৌলিক মনস্তাত্ত্বিক ও প্রাতিষ্ঠানিক কারণ নিহিত রয়েছে:
</p>

<!-- Bullet Points with Icons -->
<ul class="space-y-4 my-6 list-none p-0">
  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 font-bold text-sm">
      ১
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">ঐশী সার্বভৌমত্বের ওপর মানুষের আইন প্রণয়ন:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        আল্লাহ মহাবিশ্বের গতিপ্রকৃতি ও সময়ের পরিমাপক নির্ধারণ করেছেন। মানুষ যখন নিজস্ব খেয়ালখুশিমতো কোনো মাসকে হারাম থেকে হালাল অথবা হালাল থেকে হারামে রূপান্তর করে, তখন সে কার্যত নিজেকে আল্লাহর সমকক্ষ আইনপ্রণেতা হিসেবে দাঁড় করায়।
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-sm">
      ২
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">সংখ্যার বাহানা দিয়ে মূল বিধান লঙ্ঘন (لِّيُوَاطِئُواْ عِدَّةَ):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        জাহেলি আরবরা বলত, <em>“আল্লাহ ৪টি মাস সম্মানিত করেছেন, আমরাও তো বছরে মোট ৪টি মাসই যুদ্ধ বন্ধ রাখছি!”</em> কিন্তু তারা মুহাররমের বদলে সফর মাসকে নিষিদ্ধ বানিয়ে নিজেদের সুবিধামতো সময়ে যুদ্ধ চালিয়ে যেত। বাহ্যিক সংখ্যা মিল রাখলেও তারা বিধানের প্রাণ ও উদ্দেশ্যকে হত্যা করত।
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold text-sm">
      ৩
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">হজ্জ ও ইবাদতের সার্বজনীন সময় বিভ্রান্ত করা:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        ক্যালেন্ডারে অতিরিক্ত মাস (Intercalation) বা মাস পেছানোর ফলে গোটা উপদ্বীপের মানুষের কাছে যুল-হিজ্জাহ মাসের প্রকৃত অবস্থান হারিয়ে যেত। ফলে বিভিন্ন গোত্র ভিন্ন ভিন্ন সময়ে হজ্জ করত, যা ঐশী ইবাদতের ঐক্যে বিভেদ সৃষ্টি করত।
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold text-sm">
      ৪
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">স্বার্থান্ধ অপকর্মকে যুক্তি দিয়ে সুশোভিত করা (زُيِّنَ لَهُمۡ):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        পাপ করার চেয়ে মারাত্মক হলো পাপকে ধার্মিকতার চাদরে ঢেকে দেওয়া। তারা সাধারণ মানুষকে বোঝাত যে এটি সময়ের সুবিধার্থে করা হচ্ছে। কুরআন এই আত্মপ্রবঞ্চনাকেই বলেছে—তাদের মন্দ কাজ তাদের কাছে সুশোভিত করা হয়েছে।
      </p>
    </div>
  </li>
</ul>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৪.</span> তুলনামূলক বিশ্লেষণ: ঐশী কালপঞ্জি বনাম মানবীয় কারসাজি
</h2>

<!-- 2-Column Comparative Table Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <div class="rounded-2xl border border-primary/20 bg-card p-5 sm:p-6 shadow-xs">
    <div class="flex items-center gap-2 mb-4 text-emerald-600 dark:text-emerald-400">
      <span class="flex size-6 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-bold">✓</span>
      <h3 class="text-base sm:text-lg font-bold">আল্লাহর শাশ্বত কালপঞ্জি (সূরা ৯:৩৬)</h3>
    </div>
    <ul class="space-y-3 text-xs sm:text-sm font-serif text-foreground/85 list-disc pl-5">
      <li>মহাবিশ্ব সৃষ্টির দিন থেকেই বছরের মাসের সংখ্যা সুনির্দিষ্ট <strong>বারোটি</strong>।</li>
      <li>এর মধ্যে <strong>চারটি মাস সম্মানিত ও যুদ্ধমুক্ত</strong> (মুহাররম, রজব, যুল-ক্বাদাহ, যুল-হিজ্জাহ)।</li>
      <li>প্রাকৃতিক ও অপরিবর্তনীয় চান্দ্র চক্র—যেখানে কোনো রাজনৈতিক হস্তক্ষেপ চলে না।</li>
      <li>উদ্দেশ্য: সমাজের রক্তপাত রোধ, বাণিজ্যিক ও ধর্মীয় নিরাপত্তা এবং বৈশ্বিক শান্তি।</li>
    </ul>
  </div>

  <div class="rounded-2xl border border-destructive/20 bg-card p-5 sm:p-6 shadow-xs">
    <div class="flex items-center gap-2 mb-4 text-destructive">
      <span class="flex size-6 items-center justify-center rounded-full bg-destructive/10 text-xs font-bold">✗</span>
      <h3 class="text-base sm:text-lg font-bold">জাহেলি আরবের 'নাসি' প্রথা (সূরা ৯:৩৭)</h3>
    </div>
    <ul class="space-y-3 text-xs sm:text-sm font-serif text-foreground/85 list-disc pl-5">
      <li>নিজেদের পছন্দমতো সময়ে যুদ্ধ ও লুটতরাজ চালাতে মাস পেছানো বা আগানো।</li>
      <li>এক বছর মুহাররমকে হালাল বানিয়ে পরের বছরকে হারাম ঘোষণা করা।</li>
      <li>কেবল হিসাবের সংখ্যা (৪ মাস) ঠিক রেখে বিধানের মূল চেতনা ধূলিসাৎ করা।</li>
      <li>ফলাফল: আল্লাহর হারামকৃতকে হালাল করা এবং কুফরিতে নিমজ্জিত হওয়া।</li>
    </ul>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">৫.</span> গবেষকের উপসংহার ও সমকালীন শিক্ষা
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  আলম এম.-এর গবেষণায় স্পষ্ট হয় যে, 'নাসি' কেবলমাত্র প্রাচীন আরবের একটি ঐতিহাসিক ক্যালেন্ডার সমস্যা নয়; এটি একটি শাশ্বত চারিত্রিক ব্যাধি। যখনই মানুষ ধর্মের বাহ্যিক আচার বা সংখ্যা ঠিক রেখে নিজস্ব পার্থিব বা প্রাতিষ্ঠানিক স্বার্থে মূল বিধানকে স্থানান্তর বা স্থগিত করে, তখনই সেখানে 'নাসি'র পুনরাবৃত্তি ঘটে।
</p>

<!-- Numbered Takeaways -->
<ol class="space-y-3 my-6 list-decimal pl-6 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
  <li><strong>প্রাকৃতিক সময়ের পবিত্রতা:</strong> আল্লাহর সৃষ্টি নিয়মে সময় স্বয়ংক্রিয়ভাবে প্রবহমান; একে মানবীয় স্বার্থে বিকৃত করার কোনো এখতিয়ার কারো নেই।</li>
  <li><strong>আইনি চাতুরীর অসারতা:</strong> শব্দের ফাঁদ ফেলে কিংবা সংখ্যার সমতা দেখিয়ে আল্লাহর চূড়ান্ত নিষেধাজ্ঞাকে শিথিল করার চেষ্টা কুফরিকে বহুগুণে বাড়িয়ে দেয়।</li>
  <li><strong>কুরআনের শব্দমূলভিত্তিক স্বয়ংসম্পূর্ণতা:</strong> 'নাসি'র মতো জটিল পরিভাষা বুঝতে বাইরের কাল্পনিক গল্পের প্রয়োজন নেই; কুরআনের নিজস্ব শব্দমূল (ن س ء) ও পারমুটেশনই এর অকাট্য প্রমাণ দেয়।</li>
</ol>

<div class="my-8 p-5 rounded-2xl bg-primary/5 border border-primary/20 text-center font-serif text-sm sm:text-base text-foreground/90">
  <em>“সত্য সুস্পষ্ট হয়েছে মিথ্যা থেকে। যিনি আল্লাহর কিতাবকে আঁকড়ে ধরেন, তিনি কখনো মানবীয় বিকৃতির চোরাবালিতে পথভ্রষ্ট হন না।”</em>
</div>
`;

const CONTENT_EN = `<!-- Lead Intro Quote -->
<div class="my-6">
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “Altering, postponing, or translocating the twelve divine months and the four sacred months ordained by Allah to suit human convenience or tribal interests is no ordinary sin—it is explicitly designated as 'an increase in disbelief' (زِيَادَةࣱ فِي ٱلۡكُفۡرِ). The root-level lexical breakdown of Surah At-Tawbah (9:37) unveils this foundational truth.”
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  In the Quranic worldview, time and cosmic chronology are integral parts of the immutable divine decree. In Surah At-Tawbah (9:36), Allah unequivocally decrees that the count of months with Allah has been twelve since the creation of the heavens and the earth, four of which are inviolable and sacred (حُرُم). However, pre-Islamic Arabian society systematically tampered with these sacred months to accommodate warfare, trade, and seasonal expeditions. This corrupt manipulation is termed <strong>'An-Nasi'' (ٱلنَّسِيٓءُ)</strong>.
</p>

<!-- Informational Callout Box -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
    💡
  </div>
  <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
    <strong>Methodological Principle (4:82 Logical Consistency):</strong> Not a single word in the Quran is arbitrary. By analyzing the triliteral root (N-S-A) and exploring the semantic permutations of 'An-Nasi'', this paper reconstructs the historical and theological mechanisms condemned in 9:37.
  </p>
</div>

<!-- Ayah Presentation Card -->
<div class="my-8 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-xs">
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3 mb-5">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 Surah At-Tawbah (9:37)
    </span>
    <span class="text-xs text-muted-foreground font-mono">Classification: Madani • Ruku: 5</span>
  </div>

  <p class="text-right font-arabic text-xl sm:text-2xl md:text-3xl leading-loose sm:leading-loose text-foreground py-2" dir="rtl">
    إِنَّمَا ٱلنَّسِيٓءُ زِيَادَةࣱ فِي ٱلۡكُفۡرِۖ يُضَلُّ بِهِ ٱلَّذِينَ كَفَرُواْ يُحِلُّونَهُۥ عَامࣰا وَيُحَرِّمُونَهُۥ عَامࣰا لِّيُوَاطِئُواْ عِدَّةَ مَا حَرَّمَ ٱللَّهُ فَيُحِلُّواْ مَا حَرَّمَ ٱللَّهُۚ زُيِّنَ لَهُمۡ سُوٓءُ أَعۡمَٰلِهِمۡۗ وَٱللَّهُ لَا يَهۡدِي ٱلۡقَوۡمَ ٱلۡكَٰفِرِينَ
  </p>

  <div class="mt-4 pt-4 border-t border-border/50 text-xs sm:text-sm font-sans text-muted-foreground leading-relaxed">
    <strong>Transliteration:</strong> <em>Innamā an-nasīʾu ziyādatun fī al-kufri yuḍallu bihi alladhīna kafarū yuḥillūnahu ʿāman wa-yuḥarrimūnahu ʿāman li-yuwāṭiʾū ʿiddata mā ḥarrama Allāhu fa-yuḥillū mā ḥarrama Allāhu; zuyyina lahum sūʾu aʿmālihim; wa-Allāhu lā yahdī al-qawma al-kāfirīn.</em>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-10 mb-4 flex items-center gap-2">
  <span class="text-primary">1.</span> Three Semantic Permutations of 'An-Nasi''
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-6">
  Linguistic and epigraphic analysis reveals three primary semantic dimensions of the root (ن س ء): (1) Intercalation / re-establishment, (2) Translocation / time-shifting, and (3) Postponement / delay. Below are the full translations reflecting each permutation:
</p>

<!-- 3-Column Permutation Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-5 my-8">
  <!-- Permutation 1 -->
  <div class="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 flex flex-col justify-between shadow-xs">
    <div>
      <div class="flex items-center justify-between mb-3">
        <span class="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">Permutation 1</span>
        <span class="text-xs font-mono text-muted-foreground">Nasi = Intercalation</span>
      </div>
      <h3 class="text-base font-bold text-foreground mb-3">Intercalation / Re-establishment</h3>
      <p class="text-sm font-serif leading-relaxed text-foreground/90">
        “Indeed, <strong>intercalation (an-Nasi')</strong> is only an increase in disbelief. By it those who disbelieve are led astray: they make it lawful one year and make it unlawful another year in order to match the count of what Allah has made unlawful, and thus they make lawful what Allah has made unlawful. Adorned for them is the evil of their deeds. And Allah does not guide the disbelieving people.”
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-emerald-500/20 text-[11px] text-muted-foreground">
      Context: Adding leap months to synchronize the lunar calendar with seasonal trade.
    </div>
  </div>

  <!-- Permutation 2 -->
  <div class="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex flex-col justify-between shadow-xs">
    <div>
      <div class="flex items-center justify-between mb-3">
        <span class="px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">Permutation 2</span>
        <span class="text-xs font-mono text-muted-foreground">Nasi = Translocation</span>
      </div>
      <h3 class="text-base font-bold text-foreground mb-3">Time Translocation / Shifting</h3>
      <p class="text-sm font-serif leading-relaxed text-foreground/90">
        “Indeed, <strong>time translocation (an-Nasi')</strong> is only an increase in disbelief. By it those who disbelieve are led astray: they make it lawful one year and make it unlawful another year in order to match the count of what Allah has made unlawful, and thus they make lawful what Allah has made unlawful. Adorned for them is the evil of their deeds. And Allah does not guide the disbelieving people.”
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-amber-500/20 text-[11px] text-muted-foreground">
      Context: Shifting the sanctity of a prohibited month to another month for warfare.
    </div>
  </div>

  <!-- Permutation 3 -->
  <div class="rounded-2xl border border-sky-500/30 bg-sky-500/5 p-5 flex flex-col justify-between shadow-xs">
    <div>
      <div class="flex items-center justify-between mb-3">
        <span class="px-2.5 py-1 rounded-md bg-sky-500/15 text-sky-700 dark:text-sky-300 text-xs font-bold uppercase tracking-wider">Permutation 3</span>
        <span class="text-xs font-mono text-muted-foreground">Nasi = Postponement</span>
      </div>
      <h3 class="text-base font-bold text-foreground mb-3">Postponement / Delaying</h3>
      <p class="text-sm font-serif leading-relaxed text-foreground/90">
        “Indeed, <strong>postponement (an-Nasi')</strong> is only an increase in disbelief. By it those who disbelieve are led astray: they make it lawful one year and make it unlawful another year in order to match the count of what Allah has made unlawful, and thus they make lawful what Allah has made unlawful. Adorned for them is the evil of their deeds. And Allah does not guide the disbelieving people.”
      </p>
    </div>
    <div class="mt-4 pt-3 border-t border-sky-500/20 text-[11px] text-muted-foreground">
      Context: Postponing the armistice month to continue fighting without immediate pause.
    </div>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">2.</span> Complete 33-Word Root & Lexical Breakdown
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Surah At-Tawbah (9:37) comprises 33 distinct morphological units. The table below details each token, its root, transliteration, and exact lexical value:
</p>

${generateWordTableEn()}

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">3.</span> Why is Nasi' an 'Increase in Disbelief' (زِيَادَةࣱ فِي ٱلۡكُفۡرِ)?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Unlike private individual sins, Nasi' represents an institutional rebellion against divine order. The Quran condemns it as an amplification of disbelief due to four structural mechanisms:
</p>

<ul class="space-y-4 my-6 list-none p-0">
  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 font-bold text-sm">
      1
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">Usurping Divine Legislative Authority:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        Allah established the natural celestial clock. When mortals alter the legal status of months, they arrogate to themselves the sovereign right of divine legislation.
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-sm">
      2
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">Formalistic Compliance to Circumvent Law (لِّيُوَاطِئُواْ عِدَّةَ):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        They argued: <em>“Allah consecrated four months, and we observe four months!”</em> Yet they swapped Muharram for Safar to prolong bloodshed, preserving numerical tally while gutting divine intent.
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold text-sm">
      3
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">Corrupting the Universal Pilgrimage Timeline:</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        Intercalation drifted the true Hajj month, causing various tribes to gather at disparate seasons and fracturing the unity of the Abrahamic rites.
      </p>
    </div>
  </li>

  <li class="p-4 rounded-xl bg-card border border-border/80 flex items-start gap-3.5 shadow-xs">
    <div class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold text-sm">
      4
    </div>
    <div>
      <h4 class="font-bold text-foreground text-sm sm:text-base">Rationalizing Transgression (زُيِّنَ لَهُمۡ):</h4>
      <p class="text-xs sm:text-sm font-serif text-foreground/80 mt-1 leading-relaxed">
        Packaging sinful pragmatism as enlightened civic necessity deceives the masses. The Quran defines this self-delusion as evil deeds made fair-seeming.
      </p>
    </div>
  </li>
</ul>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">4.</span> Comparative Matrix: Divine Order vs Human Subversion
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
  <div class="rounded-2xl border border-primary/20 bg-card p-5 sm:p-6 shadow-xs">
    <div class="flex items-center gap-2 mb-4 text-emerald-600 dark:text-emerald-400">
      <span class="flex size-6 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-bold">✓</span>
      <h3 class="text-base sm:text-lg font-bold">Divine Chronology (9:36)</h3>
    </div>
    <ul class="space-y-3 text-xs sm:text-sm font-serif text-foreground/85 list-disc pl-5">
      <li>Fixed count of <strong>twelve months</strong> since cosmic genesis.</li>
      <li>Four immutable sacred months ensuring non-violence.</li>
      <li>Pure astronomical lunar cycle independent of political meddling.</li>
      <li>Guarantees global justice, safety of pilgrimage, and peace.</li>
    </ul>
  </div>

  <div class="rounded-2xl border border-destructive/20 bg-card p-5 sm:p-6 shadow-xs">
    <div class="flex items-center gap-2 mb-4 text-destructive">
      <span class="flex size-6 items-center justify-center rounded-full bg-destructive/10 text-xs font-bold">✗</span>
      <h3 class="text-base sm:text-lg font-bold">Jahili Nasi' Manipulation (9:37)</h3>
    </div>
    <ul class="space-y-3 text-xs sm:text-sm font-serif text-foreground/85 list-disc pl-5">
      <li>Arbitrary shifting of armistice months to wage plunder.</li>
      <li>Making Muharram lawful one year and unlawful the next.</li>
      <li>Hollow mathematical conformity masking spiritual disobedience.</li>
      <li>Consequence: Legalization of what Allah prohibited.</li>
    </ul>
  </div>
</div>

<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-12 mb-4 flex items-center gap-2">
  <span class="text-primary">5.</span> Research Conclusion & Modern Reflection
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Alam M.'s lexical inquiry underscores that Nasi' is not merely an extinct calendar dispute; it is a timeless psychological archetype. Whenever communities preserve religious formalities while re-engineering core injunctions for worldly convenience, the spirit of Nasi' is revived.
</p>

<ol class="space-y-3 my-6 list-decimal pl-6 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
  <li><strong>Sanctity of Natural Time:</strong> Time flows under divine orchestration; altering cosmic cycles for tribal gains invites spiritual blindness.</li>
  <li><strong>The Pitfall of Legalism:</strong> Employing formalistic loopholes to evade moral commands compounds wrongdoing.</li>
  <li><strong>Quranic Self-Sufficiency:</strong> The internal morphology of the root (N-S-A) yields an airtight explanation without relying on extraneous traditions.</li>
</ol>

<div class="my-8 p-5 rounded-2xl bg-primary/5 border border-primary/20 text-center font-serif text-sm sm:text-base text-foreground/90">
  <em>“Truth stands out clear from falsehood. Whoever adheres to Allah's Book is preserved from the quicksand of human alterations.”</em>
</div>
`;

async function main() {
  console.log("🚀 Publishing Article: " + SLUG);

  const newArticleData = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    published: true,
    published_at: "2026-09-27T19:30:00.000Z",
    created_at: "2026-09-27T19:30:00.000Z",
    updated_at: "2026-09-27T19:30:00.000Z",
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: [
      "কুরআনিক",
      "গবেষণা",
      "নাসি",
      "সূরা আত-তাওবাহ",
      "আয়াত ৯:৩৭",
      "শব্দার্থ ও শব্দমূল",
      "পারমুটেশন",
      "আলম এম."
    ],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো পর্যবেক্ষণ করি, হিসাব মেলাই, আর বিস্ময়ে নীরব হই।",
      bio_en: "The words and numbers of the Quran invite deep thought. I follow those signs, compute the patterns, and marvel in silence.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/v1790221447/alam.jpg"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic",
      is_restricted: false
    },
    content_bn: CONTENT_BN,
    content_en: CONTENT_EN
  };

  const newArticleMeta = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: "2026-09-27T19:30:00.000Z",
    created_at: "2026-09-27T19:30:00.000Z",
    updated_at: "2026-09-27T19:30:00.000Z",
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: [
      "কুরআনিক",
      "গবেষণা",
      "নাসি",
      "সূরা আত-তাওবাহ",
      "আয়াত ৯:৩৭",
      "শব্দার্থ ও শব্দমূল",
      "পারমুটেশন",
      "আলম এম."
    ],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো পর্যবেক্ষণ করি, হিসাব মেলাই, আর বিস্ময়ে নীরব হই।",
      bio_en: "The words and numbers of the Quran invite deep thought. I follow those signs, compute the patterns, and marvel in silence.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/v1790221447/alam.jpg"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic",
      is_restricted: false
    }
  };

  // 1. Update src/lib/staticArticlesData.ts
  console.log("1. Updating src/lib/staticArticlesData.ts...");
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  // Check if article already exists
  if (dataContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesData.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    dataContent = dataContent.replace(regex, JSON.stringify(newArticleData, null, 2) + ',');
  } else {
    // Insert at beginning of STATIC_ARTICLES array
    const target = 'export const STATIC_ARTICLES: StaticArticle[] = [';
    dataContent = dataContent.replace(target, `${target}\n  ${JSON.stringify(newArticleData, null, 2)},`);
  }
  fs.writeFileSync(dataPath, dataContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");

  // 2. Update src/lib/staticArticlesMeta.ts
  console.log("2. Updating src/lib/staticArticlesMeta.ts...");
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  if (metaContent.includes(SLUG)) {
    console.log("Article already exists in staticArticlesMeta.ts, replacing...");
    const regex = new RegExp(`{\\s*"id":\\s*"[^"]*",\\s*"slug":\\s*"${SLUG}"[\\s\\S]*?\\n  },?`);
    metaContent = metaContent.replace(regex, JSON.stringify(newArticleMeta, null, 2) + ',');
  } else {
    const target = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
    metaContent = metaContent.replace(target, `${target}\n  ${JSON.stringify(newArticleMeta, null, 2)},`);
  }
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Added to src/lib/staticArticlesMeta.ts successfully.");

  // 3. Create SQL migration file
  console.log("3. Creating SQL migration file in supabase/migrations/...");
  const migrationPath = path.resolve('supabase/migrations/20260927193500_insert_an_nasi_quran_9_37_lexical_research.sql');
  const sql = `-- Migration: Insert Rich Text Article: an-nasi-quran-9-37-lexical-research
INSERT INTO articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  tags
) VALUES (
  '${ARTICLE_ID}',
  '${SLUG}',
  ${JSON.stringify(TITLE_BN)},
  ${JSON.stringify(TITLE_EN)},
  ${JSON.stringify(EXCERPT_BN)},
  ${JSON.stringify(EXCERPT_EN)},
  ${JSON.stringify(CONTENT_BN)},
  ${JSON.stringify(CONTENT_EN)},
  true,
  '2026-09-27T19:30:00.000Z',
  '2026-09-27T19:30:00.000Z',
  '2026-09-27T19:30:00.000Z',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY['কুরআনিক', 'গবেষণা', 'নাসি', 'সূরা আত-তাওবাহ', 'আয়াত ৯:৩৭', 'শব্দার্থ ও শব্দমূল', 'পারমুটেশন', 'আলম এম.']
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags,
  updated_at = NOW();
`;

  fs.writeFileSync(migrationPath, sql, 'utf8');
  console.log("✅ Generated migration file: " + migrationPath);

  console.log("🎉 Complete! Article " + SLUG + " successfully registered.");
}

main().catch(console.error);

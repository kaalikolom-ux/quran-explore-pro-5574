// scripts/publish_bani_israil_apes_article.mjs
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ARTICLE_ID = "657594d7-935e-4351-a9af-8f8fa29c7adc";
const ARTICLE_SLUG = "bani-israil-apes-literal-punishment-or-character-degeneration";
const PUBLISHED_DATE = "2026-10-18T08:35:00.000Z";

const title_bn = "বনি ইসরাইলের 'বানর' হওয়ার ঘটনা: আক্ষরিক আজাব নাকি স্বভাবগত বিকৃতি?";
const title_en = "The Transformation of Bani Israil into Apes: Literal Chastisement or Psychological Degeneration?";

const excerpt_bn = "কুরআনের সূরা আল-বাকারা (২:৬৫) ও সূরা আল-আ'রাফ (৭:১৬৬)-এ অবাধ্য বনি ইসরাইল সম্প্রদায়ের প্রতি 'কূণূ ক্বিরাদাতান খাসিঈন' নির্দেশের গভীর ভাষাতাত্ত্বিক ও গবেষণামূলক পর্যালোচনা। এটি কি শারীরিক রূপান্তর ছিল, নাকি নৈতিক মর্যাদা হরণ ও চারিত্রিক বিকৃতি? আরবি অলঙ্কারশাস্ত্র ও রূপক প্রকাশের আলোকে আলম এম.-এর বিশ্লেষণ।";
const excerpt_en = "A rigorous linguistic and metaphorical investigation of Surah Al-Baqarah 2:65 and Al-A'raf 7:166 ('Koonoo Qiradatan Khaasi'een'). Was the punishment of the Sabbath-breakers a literal biological transmutation or a severe psychological and moral degradation? Analysis by Alam M.";

const author = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const categoryPrimary = {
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

const categorySecondary = {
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

const categories = [categoryPrimary, categorySecondary];

const tags = [
  "কুরআনিক",
  "গবেষণা",
  "বনি ইসরাইল",
  "সূরা আল-বাকারা",
  "সূরা আল-আ'রাফ",
  "ভাষাতত্ত্ব ও রূপক",
  "আলম এম."
];

const content_bn = `<div class="space-y-10 font-serif text-foreground/90 leading-relaxed text-base sm:text-lg">

  <!-- ভূমিকা / সেকশন ১ -->
  <section class="space-y-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>১. আক্ষরিক আজাব নাকি স্বভাবগত বিকৃতি?</span>
      </h2>
    </div>

    <!-- মূল প্রতিপাদ্য কলআউট কোট -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl bg-primary/10 border-l-4 border-primary space-y-2 shadow-xs">
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95 italic">
        “পবিত্র কুরআনের সূরা আল-বাকারা এবং সূরা আল-আ'রাফ-এ বনি ইসরাইলের একটি অবাধ্য সম্প্রদায়ের ওপর নেমে আসা শাস্তির বিবরণ দিতে গিয়ে একটি বিশেষ শব্দগুচ্ছ ব্যবহার করা হয়েছে। প্রচলিত অনুবাদগুলোতে একে সরাসরি শারীরিক রূপান্তর হিসেবে দেখানো হলেও, আরবি ভাষার অলঙ্কারশাস্ত্র (Rhetoric) এবং কুরআনের নিজস্ব প্রকাশভঙ্গি বিশ্লেষণ করলে এর একটি গভীর ও যৌক্তিক মনস্তাত্ত্বিক অর্থ প্রকাশ পায়।”
      </p>
    </div>

    <p class="my-3.5">
      কুরআনের বহু বর্ণনায় মানুষের নৈতিক অবক্ষয়, অন্ধ অনুকরণপ্রিয়তা এবং বিবেকহীন আচরণকে বিভিন্ন প্রাণীর রূপক উপমায় উপস্থাপন করা হয়েছে। বনি ইসরাইলের ওই বিশেষ গোষ্ঠীর ওপর আল্লাহর নির্দেশ—<strong>“কূণূ ক্বিরাদাতান খাসিঈন”</strong>—শারীরিক কাঠামোগত রূপান্তর ছিল নাকি তাদের সম্মান, মর্যাদা ও মানসিকতাকে পশুর স্তরে নামিয়ে দেওয়ার ঐশ্বরিক ঘোষণা ছিল, তা অনুধাবন করতে হলে কুরআনের ভাষাশৈলী ও শব্দমূলের গভীরে প্রবেশ করা অপরিহার্য।
    </p>
  </section>

  <!-- সেকশন ২: আয়াত দুটির তুলনামূলক বিশ্লেষণ ও টেবিল -->
  <section class="space-y-6 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>২. আয়াত দুটির প্রচলিত আক্ষরিক অনুবাদ ও প্রকৃত অনুবাদের তুলনা</span>
      </h2>
    </div>

    <p class="my-3.5">
      নিচে সংশ্লিষ্ট আয়াত দুটির মূল আরবি পাঠ, উচ্চারণ, প্রচলিত অনুবাদ এবং আরবি ভাষার অন্তর্নিহিত অলঙ্কারভিত্তিক প্রকৃত অনুবাদের বিস্তৃত তুলনা তুলে ধরা হলো:
    </p>

    <!-- ১. সূরা আল-বাকারা ২:৬৫ কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আল-বাকারা ২:৬৫
        </span>
        <span class="text-xs text-muted-foreground font-sans">শনিবারের সীমালঙ্ঘনকারীদের পরিণতি</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        وَلَقَدْ عَلِمْتُمُ الَّذِينَ اعْتَدَوْا مِنْكُمْ فِي السَّبْتِ فَقُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong>Transliteration:</strong> Wa laqad 'alimtumu alladheena i'tadaw minkum fee as-sabti faqulnaa lahum koonoo qiradatan khaasi'een.
        </p>
        <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed">
          <strong class="text-foreground">প্রচলিত আক্ষরিক অনুবাদ:</strong> “আর তোমরা তো তাদের কথা ভালো করেই জানো, যারা শনিবারের ব্যাপারে সীমালঙ্ঘন করেছিল। ফলে আমি তাদেরকে বলেছিলাম, 'তোমরা ধিকৃত বানর হয়ে যাও।'”
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">ভাষার গভীর অলঙ্কারভিত্তিক অনুবাদ:</strong> “আর তোমরা তো তোমাদের মধ্যকার সেই শনিবারের বিধি লঙ্ঘনকারীদের ভালো করেই চেনো; আমি তাদের [মানসিকতা ও চরিত্রে] বলেছিলাম, 'তোমরা চরম অপমানিত ও ঘৃণিত বানরের মতো [নীতিহীন ও অনুকরণপ্রিয়] হয়ে যাও।'”
        </div>
      </div>
    </div>

    <!-- ২. সূরা আল-আ'রাফ ৭:১৬৬ কার্ড -->
    <div class="my-6 p-5 sm:p-7 rounded-2xl border border-primary/30 bg-card/70 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b border-border/60 pb-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
          সূরা আল-আ'রাফ ৭:১৬৬
        </span>
        <span class="text-xs text-muted-foreground font-sans">চরম ঔদ্ধত্যের ফলাফল</span>
      </div>

      <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium py-2 select-all" dir="rtl">
        فَلَمَّا عَتَوْا عَنْ مَا نُهُوا عَنْهُ قُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ
      </p>

      <div class="space-y-2 pt-1">
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong>Transliteration:</strong> Falammaa 'ataw 'am-maa nuhoo 'anhu qulnaa lahum koonoo qiradatan khaasi'een.
        </p>
        <p class="text-sm sm:text-base font-serif text-muted-foreground leading-relaxed">
          <strong class="text-foreground">প্রচলিত আক্ষরিক অনুবাদ:</strong> “অতঃপর যখন তারা নিষিদ্ধ কাজ থেকে বিরত থাকতে অস্বীকৃতি জানাল এবং চরম ঔদ্ধত্য দেখাল, তখন আমি তাদেরকে বললাম, 'তোমরা লাঞ্ছিত বানর হয়ে যাও।'”
        </p>
        <div class="p-3.5 rounded-xl bg-primary/10 border-l-3 border-primary text-base sm:text-lg font-serif leading-relaxed text-foreground">
          <strong class="text-primary font-bold">ভাষার গভীর অলঙ্কারভিত্তিক অনুবাদ:</strong> “অতঃপর যখন তারা নিষিদ্ধ কাজ থেকে বিরত হতে চরম ঔদ্ধত্য ও অহংকার দেখাল, তখন আমি তাদের [পরিণতি সম্পর্কে] বললাম, 'তোমরা স্বভাবে ও অপমানে লাঞ্ছিত বানরের মতো হয়ে যাও।'”
        </div>
      </div>
    </div>

    <!-- বিশেষ তুলনামূলক টেবিল -->
    <div class="pt-4 space-y-3">
      <h3 class="text-lg sm:text-xl font-bold font-serif text-primary/95 flex items-center gap-2">
        <span>📊</span>
        <span>অনুবাদ ও ভাবার্থের তুলনামূলক সারসংক্ষেপ</span>
      </h3>

      <div class="overflow-hidden rounded-2xl border border-border/80 shadow-xs bg-card">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
            <thead>
              <tr class="bg-primary/10 border-b border-border/80 text-foreground font-bold">
                <th class="py-3.5 px-4 sm:px-6 whitespace-nowrap text-primary">সূরা ও আয়াত</th>
                <th class="py-3.5 px-4 sm:px-6 text-primary">মূল আরবি ও উচ্চারণ</th>
                <th class="py-3.5 px-4 sm:px-6 text-primary">প্রচলিত আক্ষরিক অনুবাদ</th>
                <th class="py-3.5 px-4 sm:px-6 text-primary">গভীর অলঙ্কারভিত্তিক প্রকৃত অনুবাদ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border/60">
              <tr class="hover:bg-muted/40 transition-colors">
                <td class="py-4 px-4 sm:px-6 font-bold whitespace-nowrap text-primary">সূরা আল-বাকারা (২:৬৫)</td>
                <td class="py-4 px-4 sm:px-6 space-y-2">
                  <div class="font-arabic font-bold text-lg sm:text-xl text-primary dark:text-[#ecd599] text-right" dir="rtl">
                    وَلَقَدْ عَلِمْتُمُ الَّذِينَ اعْتَدَوْا مِنْكُمْ فِي السَّبْتِ فَقُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ
                  </div>
                  <div class="text-xs font-sans text-muted-foreground italic">
                    (ওয়া লাকাদ আলিমতু মুল্লাযীনাই' তাদাও মিনকুম ফিস-সাবতি ফাকুলনা লাহুম কূণূ ক্বিরাদাতান খসিয়ীন)
                  </div>
                </td>
                <td class="py-4 px-4 sm:px-6 font-serif text-muted-foreground">
                  “আর তোমরা তো তাদের কথা ভালো করেই জানো, যারা শনিবারের ব্যাপারে সীমালঙ্ঘন করেছিল। ফলে আমি তাদেরকে বলেছিলাম, 'তোমরা ধিকৃত বানর হয়ে যাও।'”
                </td>
                <td class="py-4 px-4 sm:px-6 font-serif font-medium text-foreground">
                  “আর তোমরা তো তোমাদের মধ্যকার সেই শনিবারের বিধি লঙ্ঘনকারীদের ভালো করেই চেনো; আমি তাদের [মানসিকতা ও চরিত্রে] বলেছিলাম, 'তোমরা চরম অপমানিত ও ঘৃণিত বানরের মতো [নীতিহীন ও অনুকরণপ্রিয়] হয়ে যাও।'”
                </td>
              </tr>
              <tr class="hover:bg-muted/40 transition-colors">
                <td class="py-4 px-4 sm:px-6 font-bold whitespace-nowrap text-primary">সূরা আল-আ'রাফ (৭:১৬৬)</td>
                <td class="py-4 px-4 sm:px-6 space-y-2">
                  <div class="font-arabic font-bold text-lg sm:text-xl text-primary dark:text-[#ecd599] text-right" dir="rtl">
                    فَلَمَّا عَتَوْا عَنْ مَا نُهُوا عَنْهُ قُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ
                  </div>
                  <div class="text-xs font-sans text-muted-foreground italic">
                    (ফালাম্মা 'আতাও 'আম্মা নুূঊ 'আনহু কুলনা লাহুম কূণূ ক্বিরাদাতান খসিয়ীন)
                  </div>
                </td>
                <td class="py-4 px-4 sm:px-6 font-serif text-muted-foreground">
                  “অতঃপর যখন তারা নিষিদ্ধ কাজ থেকে বিরত থাকতে অস্বীকৃতি জানাল এবং চরম ঔদ্ধত্য দেখাল, তখন আমি তাদেরকে বললাম, 'তোমরা লাঞ্ছিত বানর হয়ে যাও।'”
                </td>
                <td class="py-4 px-4 sm:px-6 font-serif font-medium text-foreground">
                  “অতঃপর যখন তারা নিষিদ্ধ কাজ থেকে বিরত হতে চরম ঔদ্ধত্য ও অহংকার দেখাল, তখন আমি তাদের [পরিণতি সম্পর্কে] বললাম, 'তোমরা স্বভাবে ও অপমানে লাঞ্ছিত বানরের মতো হয়ে যাও।'”
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <!-- সেকশন ৩: কুরআনিক রূপকের সাহায্যে প্রকৃত অনুবাদের যৌক্তিকতা -->
  <section class="space-y-6 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৩. কুরআনিক রূপকের সাহায্যে প্রকৃত অনুবাদের যৌক্তিকতা</span>
      </h2>
    </div>

    <p class="my-3.5">
      কুরআনের বাণী যথার্থভাবে অনুধাবন করার জন্য <strong>'আক্ষরিক অর্থ' (Literal meaning)</strong> এবং <strong>'রূপক অর্থ' (Metaphorical meaning)</strong>-এর সূক্ষ্ম পার্থক্য বোঝা অপরিহার্য। কুরআনের বহু আয়াতে এমন কিছু শব্দ ব্যবহৃত হয়েছে, যা আক্ষরিক অর্থে গ্রহণ করলে গুরুতর বিভ্রান্তি তৈরি হয়, কিন্তু রূপক অর্থে নিলেই তার প্রকৃত মাহাত্ম্য ও যৌক্তিক রূপ স্পষ্ট হয়ে ওঠে। যেমন:
    </p>

    <!-- সাব-সেকশন ১: আল্লাহর হাত (ইয়াদুল্লাহ) -->
    <div class="p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4 shadow-xs">
      <h3 class="text-lg sm:text-xl font-bold font-serif text-primary flex items-center gap-2">
        <span>১.</span>
        <span>আল্লাহর হাত (ইয়াদুল্লাহ — يَدُ اللَّهِ):</span>
      </h3>

      <div class="space-y-4">
        <!-- সূরা আল-ফাতহ ৪৮:১০ কার্ড -->
        <div class="p-4 sm:p-5 rounded-xl border border-primary/20 bg-card/80 space-y-2">
          <div class="flex items-center justify-between border-b border-border/50 pb-2">
            <span class="text-xs font-bold text-primary font-sans">সূরা আল-ফাতহ ৪৮:১০</span>
          </div>
          <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium" dir="rtl">
            يَدُ اللَّهِ فَوْقَ أَيْدِيهِمْ
          </p>
          <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
            <strong>Transliteration:</strong> Yadullaahi fawqa aydeehim.
          </p>
          <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
            এর আক্ষরিক অনুবাদ হলো <em>“আল্লাহর হাত তাদের হাতের ওপর”</em>। কিন্তু এর প্রকৃত ও প্রায়োগিক অর্থ হলো <strong>“আল্লাহর ক্ষমতা, সাহায্য ও কর্তৃত্ব তাদের ওপর রয়েছে”</strong>। কারণ আল্লাহ তাআলা কোনো শারীরিক অঙ্গপ্রত্যঙ্গ বা সীমাবদ্ধ রক্তমাংসের হাত থেকে সম্পূর্ণরূপে পবিত্র।
          </p>
        </div>

        <!-- সূরা আল-মায়েদাহ ৫:৬৪ কার্ড -->
        <div class="p-4 sm:p-5 rounded-xl border border-primary/20 bg-card/80 space-y-2">
          <div class="flex items-center justify-between border-b border-border/50 pb-2">
            <span class="text-xs font-bold text-primary font-sans">সূরা আল-মায়েদাহ ৫:৬৪</span>
          </div>
          <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium" dir="rtl">
            بَلْ يَدَاهُ مَبْسُوطَتَانِ
          </p>
          <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
            <strong>Transliteration:</strong> Bal yadaahu mabsootataan.
          </p>
          <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
            আক্ষরিক অর্থে <em>“বরং আল্লাহর উভয় হাত প্রসারিত”</em>, কিন্তু প্রকৃত অর্থ হলো <strong>“আল্লাহর দয়া, দানশীলতা ও অনুগ্রহ অবারিত”</strong>।
          </p>
        </div>
      </div>
    </div>

    <!-- সাব-সেকশন ২: আল্লাহর চেহারা/মুখমণ্ডল (ওয়াজহুল্লাহ) -->
    <div class="p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/60 space-y-4 shadow-xs">
      <h3 class="text-lg sm:text-xl font-bold font-serif text-primary flex items-center gap-2">
        <span>২.</span>
        <span>আল্লাহর চেহারা / মুখমণ্ডল (ওয়াজহুল্লাহ — وَجْهُ اللَّهِ):</span>
      </h3>

      <div class="p-4 sm:p-5 rounded-xl border border-primary/20 bg-card/80 space-y-2">
        <div class="flex items-center justify-between border-b border-border/50 pb-2">
          <span class="text-xs font-bold text-primary font-sans">সূরা আল-বাকারা ২:১১৫</span>
        </div>
        <p class="text-xl sm:text-2xl font-arabic text-right leading-loose text-primary dark:text-[#ecd599] font-medium" dir="rtl">
          فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ
        </p>
        <p class="text-xs sm:text-sm font-sans italic text-muted-foreground">
          <strong>Transliteration:</strong> Fa-aynamaa tuwalloo fa-thamma wajhullaah.
        </p>
        <p class="text-sm sm:text-base font-serif text-foreground/90 leading-relaxed">
          আক্ষরিক অনুবাদ: <em>“তোমরা যেদিকেই মুখ ফেরাও, সেদিকেই আল্লাহর চেহারা বিদ্যমান”</em>। কিন্তু এর প্রকৃত ও গভীর অর্থ হলো <strong>“সেদিকেই আল্লাহর দিক, সন্তুষ্টি বা আল্লাহর রহমত অভিমুখী হয়ে আছে”</strong>।
        </p>
      </div>
    </div>

    <!-- সিদ্ধান্তমূলক ইনসাইট বক্স -->
    <div class="my-5 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 space-y-2">
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        💡 <strong>যৌক্তিক সিদ্ধান্ত:</strong> এই আয়াতগুলো সুস্পষ্টভাবে প্রমাণ করে যে, কুরআনে বহু জায়গায় দৃশ্যমান বা ইন্দ্রিয়গ্রাহ্য পরিচিত শব্দ ব্যবহার করে কোনো গভীর গুণ, শক্তি বা অবস্থাকে রূপকভাবে বোঝানো হয়েছে। সুতরাং, বনি ইসরাইলকে <em>“বানর হয়ে যাও”</em> বলার অর্থ তাদের শারীরিক অবয়ব বানরে রূপান্তরিত করা নয়, বরং তাদের মানবীয় চেতনা ও আত্মমর্যাদা হরণ করে পশুর হীন স্তরে নামিয়ে দেওয়া।
      </p>
    </div>
  </section>

  <!-- সেকশন ৪: বিশেষ বিশেষ শব্দের রুট (মূলাক্ষর) বিশ্লেষণ -->
  <section class="space-y-6 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৪. বিশেষ বিশেষ শব্দের রুট (মূলাক্ষর) বিশ্লেষণ</span>
      </h2>
    </div>

    <p class="my-3.5">
      আয়াতের প্রকৃত বক্তব্য ও অন্তর্নিহিত তাৎপর্য অনুধাবন করতে হলে মূল আরবি শব্দগুলোর ধাতুমূল বা রুট বিশ্লেষণ করা প্রয়োজন:
    </p>

    <!-- রুট বিশ্লেষণ বিস্তারিত টেবিল -->
    <div class="overflow-hidden rounded-2xl border border-border/80 shadow-xs bg-card">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm sm:text-base font-serif">
          <thead>
            <tr class="bg-primary/10 border-b border-border/80 text-foreground font-bold">
              <th class="py-3.5 px-4 sm:px-6 text-primary whitespace-nowrap">শব্দ</th>
              <th class="py-3.5 px-4 sm:px-6 text-primary whitespace-nowrap">রুট / মূলাক্ষর</th>
              <th class="py-3.5 px-4 sm:px-6 text-primary whitespace-nowrap">ব্যাকরণগত রূপ</th>
              <th class="py-3.5 px-4 sm:px-6 text-primary">ভাষাতাত্ত্বিক ও প্রায়োগিক বিশ্লেষণ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/60">
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="py-4 px-4 sm:px-6">
                <span class="font-arabic font-bold text-xl sm:text-2xl text-primary dark:text-[#ecd599]" dir="rtl">كُونُوا</span>
                <div class="text-xs font-sans text-muted-foreground mt-0.5">Koonoo (কূণূ)</div>
              </td>
              <td class="py-4 px-4 sm:px-6 whitespace-nowrap">
                <span class="font-arabic font-bold text-lg text-primary dark:text-[#ecd599]" dir="rtl">ك - و - ن</span>
                <div class="text-xs font-sans text-muted-foreground">ক্বাফ-ওয়াও-নুন (k-w-n)</div>
              </td>
              <td class="py-4 px-4 sm:px-6 whitespace-nowrap text-xs sm:text-sm font-sans">
                আদেশসূচক ক্রিয়া (امر / Imperative plural)
              </td>
              <td class="py-4 px-4 sm:px-6 font-serif leading-relaxed">
                এর মূল ক্রিয়াপদ হলো <em>‘কানা’</em> (ছিল/হওয়া)। <em>‘কূণূ’</em> হলো বহুবচনাত্মক আদেশসূচক রূপ। এর অর্থ “তোমরা হও”। এটি কেবল বাহ্যিক পরিবর্তনের জন্য নয়, বরং কোনো সত্তার অভ্যন্তরীণ অবস্থা, মানসিক স্থিতি বা চরিত্র পরিবর্তনের ক্ষেত্রেও ব্যাপকভাবে ব্যবহৃত হয়।
              </td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="py-4 px-4 sm:px-6">
                <span class="font-arabic font-bold text-xl sm:text-2xl text-primary dark:text-[#ecd599]" dir="rtl">قِرَدَةً</span>
                <div class="text-xs font-sans text-muted-foreground mt-0.5">Qiradatan (ক্বিরাদাতান)</div>
              </td>
              <td class="py-4 px-4 sm:px-6 whitespace-nowrap">
                <span class="font-arabic font-bold text-lg text-primary dark:text-[#ecd599]" dir="rtl">ق - ر - د</span>
                <div class="text-xs font-sans text-muted-foreground">ক্বাফ-রা-দাল (q-r-d)</div>
              </td>
              <td class="py-4 px-4 sm:px-6 whitespace-nowrap text-xs sm:text-sm font-sans">
                বহুবচন বিশেষ্য (قِرْد -এর বহুবচন)
              </td>
              <td class="py-4 px-4 sm:px-6 font-serif leading-relaxed">
                এটি একক শব্দ <em>‘ক্বিরদুন’</em> (বানর)-এর বহুবচন। প্রাচীন আরবি ভাষায় এই রুটের ব্যবহার কেবল একটি প্রাণীকে বোঝাত না। মানুষ যখন নিজের বিবেক-বুদ্ধি বিসর্জন দিয়ে অন্ধ অনুকরণ করে, ধূর্ততা ও হীন লোভের বশবর্তী হয়ে নৈতিকতাহীন আচরণ প্রদর্শন করে, তখন তাকে রূপক অর্থে <strong>‘ক্বিরদ’ (বানর)</strong> বলা হতো। বনি ইসরাইলের ওই গোষ্ঠীটি আল্লাহর বিধান এড়িয়ে চলতে চাতুর্যপূর্ণ চালাকি বা 'হিইলাহ' (কৌশল) করেছিল, যা ছিল বানরের মতো চপল ও ধূর্ত নৈতিকতাবিবর্জিত আচরণের চরম বহিঃপ্রকাশ।
              </td>
            </tr>
            <tr class="hover:bg-muted/40 transition-colors">
              <td class="py-4 px-4 sm:px-6">
                <span class="font-arabic font-bold text-xl sm:text-2xl text-primary dark:text-[#ecd599]" dir="rtl">خَاسِئِينَ</span>
                <div class="text-xs font-sans text-muted-foreground mt-0.5">Khaasi'een (খসিয়ীন)</div>
              </td>
              <td class="py-4 px-4 sm:px-6 whitespace-nowrap">
                <span class="font-arabic font-bold text-lg text-primary dark:text-[#ecd599]" dir="rtl">خ - س - أ</span>
                <div class="text-xs font-sans text-muted-foreground">খা-সিন-হামজা (kh-s-')</div>
              </td>
              <td class="py-4 px-4 sm:px-6 whitespace-nowrap text-xs sm:text-sm font-sans">
                কর্তাবাচক বিশেষ্য (اسم فاعل / Plural)
              </td>
              <td class="py-4 px-4 sm:px-6 font-serif leading-relaxed">
                এর মূল অর্থ হলো কোনো কিছুকে চরম অপমান, ঘৃণা বা ধিক্কার দিয়ে দূর-দূর করে তাড়িয়ে দেওয়া (যেমনটি নিকৃষ্ট কোনো প্রাণীকে তাড়াতে ব্যবহৃত হয়)। এর মাধ্যমে নির্দেশ করা হয়েছে যে, সমাজে তাদের সম্মান ও মর্যাদা সমূলে বিনষ্ট হয়ে গিয়েছিল এবং তারা মানুষের চোখে চরম লাঞ্ছিত, অপদস্থ ও ধিকৃত ব্যক্তিবর্গে পরিণত হয়েছিল।
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ৩টি কার্ড গ্রিড ভিউ (মোবাইল ও ডেসকটপ ফ্রেন্ডলি) -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
      <!-- Card 1 -->
      <div class="p-4 sm:p-5 rounded-2xl border border-border/70 bg-card/60 space-y-2">
        <div class="flex items-center justify-between border-b border-border/40 pb-2">
          <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-2xl" dir="rtl">كُونُوا</span>
          <span class="text-xs text-muted-foreground font-sans">কূণূ</span>
        </div>
        <p class="text-xs sm:text-sm"><strong>রুট:</strong> ك - و - ن (ক্বাফ-ওয়াও-নুন)</p>
        <p class="text-xs sm:text-sm"><strong>অর্থ:</strong> “তোমরা হও” (আদেশসূচক রূপ)</p>
        <p class="text-xs sm:text-sm text-foreground/80">অভ্যন্তরীণ চরিত্র ও নৈতিক অবস্থার রূপান্তর নির্দেশ করে।</p>
      </div>

      <!-- Card 2 -->
      <div class="p-4 sm:p-5 rounded-2xl border border-border/70 bg-card/60 space-y-2">
        <div class="flex items-center justify-between border-b border-border/40 pb-2">
          <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-2xl" dir="rtl">قِرَدَةً</span>
          <span class="text-xs text-muted-foreground font-sans">ক্বিরাদাতান</span>
        </div>
        <p class="text-xs sm:text-sm"><strong>রুট:</strong> ق - ر - د (ক্বাফ-রা-দাল)</p>
        <p class="text-xs sm:text-sm"><strong>অর্থ:</strong> বানরসদৃশ (অন্ধ অনুকরণপ্রিয় ও ধূর্ত)</p>
        <p class="text-xs sm:text-sm text-foreground/80">আল্লাহর আইনের সাথে চালাকি বা হিলারূপ নৈতিক পতন।</p>
      </div>

      <!-- Card 3 -->
      <div class="p-4 sm:p-5 rounded-2xl border border-border/70 bg-card/60 space-y-2">
        <div class="flex items-center justify-between border-b border-border/40 pb-2">
          <span class="font-arabic font-bold text-primary dark:text-[#ecd599] text-2xl" dir="rtl">خَاسِئِينَ</span>
          <span class="text-xs text-muted-foreground font-sans">খসিয়ীন</span>
        </div>
        <p class="text-xs sm:text-sm"><strong>রুট:</strong> خ - س - أ (খা-সিন-হামজা)</p>
        <p class="text-xs sm:text-sm"><strong>অর্থ:</strong> চরম অপমানিত ও ধিকৃত হয়ে বিতাড়িত</p>
        <p class="text-xs sm:text-sm text-foreground/80">সমাজে আত্মমর্যাদা হারিয়ে ঘৃণিত শ্রেণিতে পরিণত হওয়া।</p>
      </div>
    </div>
  </section>

  <!-- সেকশন ৫: উপসংহার -->
  <section class="space-y-4 pt-4">
    <div class="border-b border-border/80 pb-3">
      <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
        <span class="inline-block size-2.5 rounded-full bg-primary"></span>
        <span>৫. উপসংহার</span>
      </h2>
    </div>

    <!-- চূড়ান্ত সিদ্ধান্ত বক্স -->
    <div class="my-6 p-6 sm:p-7 rounded-2xl bg-primary/10 border-2 border-primary/40 space-y-3 shadow-xs">
      <div class="text-primary font-bold text-lg font-serif flex items-center gap-2">
        <span>✨</span>
        <span>সারসংক্ষেপ ও চূড়ান্ত উপলব্ধি:</span>
      </div>
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        শব্দার্থ, রুট বিশ্লেষণ এবং কুরআনের নিজস্ব রূপক শৈলী (যেমন আল্লাহর হাত বা চেহারা সংক্রান্ত আয়াতসমূহ) পর্যালোচনা করলে এটি সম্পূর্ণ স্পষ্ট হয় যে—<strong>বনি ইসরাইলের ওপর আসা শাস্তিটি ছিল মূলত চরিত্রগত ও মর্যাদাগত অবক্ষয়।</strong>
      </p>
      <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/95">
        তারা মানুষের জৈবিক অবয়বেই সমাজে বেঁচে ছিল, কিন্তু সমাজে তাদের আত্মমর্যাদা, আধ্যাত্মিক অবস্থান ও মানসিক চেতনা এতটাই নিচে নেমে গিয়েছিল যে, তারা একটি লাঞ্ছিত, ধিকৃত ও নীতিহীন 'বানর সুলভ' সম্প্রদায়ে পরিণত হয়েছিল।
      </p>
    </div>

    <p class="my-3.5 font-medium text-foreground">
      অতএব, অন্ধ অনুকরণ ও ধূর্ত চাতুর্যের মাধ্যমে স্রষ্টার বিধিমালার সারমর্ম নষ্ট করা যে মানবসত্তাকে পশুর স্তরে নামিয়ে দেয়—বনি ইসরাইলের এই ঘটনা ইতিহাসের পাতায় তারই এক চিরন্তন ও জীবন্ত স্মারক।
    </p>
  </section>

</div>`;

const articleMeta = {
  id: ARTICLE_ID,
  slug: ARTICLE_SLUG,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  cover_image_url: null,
  published: true,
  published_at: PUBLISHED_DATE,
  created_at: PUBLISHED_DATE,
  updated_at: PUBLISHED_DATE,
  tags,
  author_id: author.id,
  category_id: categoryPrimary.id,
  category_ids: [categoryPrimary.id, categorySecondary.id],
  author,
  category: categoryPrimary,
  categories
};

console.log("1. Injecting article meta into src/lib/staticArticlesMeta.ts...");
const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
let metaContent = fs.readFileSync(metaPath, 'utf8');
const metaAnchor = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [\n';
if (!metaContent.includes(ARTICLE_ID)) {
  const metaItemStr = '  ' + JSON.stringify(articleMeta, null, 2) + ',\n';
  metaContent = metaContent.replace(metaAnchor, metaAnchor + metaItemStr);
  fs.writeFileSync(metaPath, metaContent, 'utf8');
  console.log("✅ Injected into src/lib/staticArticlesMeta.ts");
} else {
  console.log("ℹ️ Already present in staticArticlesMeta.ts");
}

console.log("2. Injecting article into src/lib/allArticlesNav.ts...");
const navPath = path.resolve('src/lib/allArticlesNav.ts');
let navContent = fs.readFileSync(navPath, 'utf8');
const navAnchor = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [\n';
const navItem = {
  id: ARTICLE_ID,
  slug: ARTICLE_SLUG,
  title_bn,
  title_en,
  published_at: PUBLISHED_DATE,
  category_id: categoryPrimary.id
};
if (!navContent.includes(ARTICLE_ID)) {
  const navItemStr = JSON.stringify(navItem, null, 2) + ',\n';
  navContent = navContent.replace(navAnchor, navAnchor + navItemStr);
  fs.writeFileSync(navPath, navContent, 'utf8');
  console.log("✅ Injected into src/lib/allArticlesNav.ts");
} else {
  console.log("ℹ️ Already present in allArticlesNav.ts");
}

console.log("3. Injecting URL into public/sitemap.xml...");
const sitemapPath = path.resolve('public/sitemap.xml');
let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
const sitemapEntry = `  <url>
    <loc>https://quraan.bd/articles/${ARTICLE_SLUG}</loc>
    <lastmod>${PUBLISHED_DATE.split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;
if (!sitemapContent.includes(ARTICLE_SLUG)) {
  sitemapContent = sitemapContent.replace('</urlset>', sitemapEntry + '</urlset>');
  fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
  console.log("✅ Injected into public/sitemap.xml");
} else {
  console.log("ℹ️ Already in sitemap.xml");
}

console.log("4. Inserting article into Cloudflare D1 database...");
const escapeSql = (str) => {
  if (str === null || str === undefined) return 'NULL';
  return "'" + String(str).replace(/'/g, "''") + "'";
};

const sql = `INSERT OR REPLACE INTO articles (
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
  tags,
  author_id,
  category_id,
  category_ids
) VALUES (
  ${escapeSql(ARTICLE_ID)},
  ${escapeSql(ARTICLE_SLUG)},
  ${escapeSql(title_bn)},
  ${escapeSql(title_en)},
  ${escapeSql(excerpt_bn)},
  ${escapeSql(excerpt_en)},
  ${escapeSql(content_bn)},
  NULL,
  NULL,
  1,
  ${escapeSql(PUBLISHED_DATE)},
  ${escapeSql(PUBLISHED_DATE)},
  ${escapeSql(PUBLISHED_DATE)},
  ${escapeSql(JSON.stringify(tags))},
  ${escapeSql(author.id)},
  ${escapeSql(categoryPrimary.id)},
  ${escapeSql(JSON.stringify([categoryPrimary.id, categorySecondary.id]))}
);`;

const tempSqlFile = path.resolve('scratch/insert_bani_israil_apes_article.sql');
fs.mkdirSync(path.dirname(tempSqlFile), { recursive: true });
fs.writeFileSync(tempSqlFile, sql, 'utf8');

try {
  console.log("Executing SQL in remote Cloudflare D1...");
  execSync(`bun x wrangler d1 execute quran-explore-db --remote --file="${tempSqlFile}"`, { stdio: 'inherit' });
  console.log("✅ Article successfully inserted into Cloudflare D1!");
} catch (e) {
  console.error("❌ Failed to execute D1 insert:", e.message);
  process.exit(1);
}

console.log("🎉 All metadata, navigation, sitemap, and D1 database records updated successfully!");

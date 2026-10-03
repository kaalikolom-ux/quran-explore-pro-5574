// scripts/add-article-why-allah-seals-hearts.mjs
import fs from 'fs';
import path from 'path';

const ARTICLE_SLUG = 'why-allah-seals-human-hearts';
const ARTICLE_ID = '8d2f5a11-b4c6-4e33-97ae-78c6e289bf01';
const PUBLISHED_AT = '2026-10-03T07:35:00.000Z';
const CREATED_AT = '2026-10-03T07:35:00.000Z';

const AUTHOR = {
  id: "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  name_bn: "আলম এম.",
  name_en: "Alam M",
  bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
  bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
  image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
};

const CATEGORY_QURANIC = {
  id: "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  name_bn: "কুরআনিক",
  name_en: "Quranic",
  slug: "quranic",
  description_bn: "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
  description_en: "Quranic reflections, deep contemplation, and thematic explorations.",
  sort_order: 2,
  is_restricted: false
};

const CATEGORY_RESEARCH = {
  id: "e5a19d08-41fb-489d-905e-88c9f52a71b2",
  name_bn: "গবেষণা",
  name_en: "Research",
  slug: "research",
  description_bn: "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
  description_en: "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
  sort_order: 4,
  is_restricted: false
};

const TITLE_BN = "আল্লাহ কেন মানুষের অন্তরে মোহর লাগিয়ে দেন?";
const TITLE_EN = "Why Does Allah Seal Human Hearts?";
const EXCERPT_BN = "কুরআনে অন্তরে মোহর লাগানো কোনো পূর্বনির্ধারিত দৈব অবিচার নয়; বরং সত্য জেনেও অহংকার, অব্যাহত কুফর ও কুপ্রবৃত্তির দাসত্বের মনস্তাত্ত্বিক পরিণতি। সূরা আল-বাকারা, আন-নিসা, আল-আ‘রাফ ও ইউনুসের আলোকে আলম এম.-এর মৌলিক গবেষণা নিবন্ধ।";
const EXCERPT_EN = "A profound Quranic investigation by Alam M. examining why and how Allah seals human hearts: not as a predetermined injustice, but as the consequence of persistent rejection, arrogance, and transgression.";

const TAGS = [
  "কুরআনিক",
  "গবেষণা",
  "অন্তরে মোহর",
  "খাতামাল্লাহ",
  "কলব",
  "কুফর",
  "শব্দমূল",
  "সূরা আল-বাকারা",
  "সূরা আন-নিসা",
  "আলম এম."
];

// Rich Text HTML Content
const CONTENT_BN = `<div class=\"space-y-8 text-foreground font-serif leading-relaxed\">

<!-- Lead Intro Quote Card -->
<div class=\"my-6\">
  <blockquote class=\"p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs\">
    “কুরআনে মানুষের অন্তরে মোহর লাগানোর কথা একাধিকবার এসেছে। বিষয়টি শুধু একটি বিচ্ছিন্ন আয়াতের বক্তব্য নয়। কুরআনের বিভিন্ন স্থানে একই ধরনের শব্দ ও ভিন্ন ভিন্ন প্রেক্ষাপটের মাধ্যমে বোঝানো হয়েছে, কীভাবে মানুষের সত্য গ্রহণের ক্ষমতা সংকুচিত হয়ে আসে এবং কোন অবস্থাকে কুরআন অন্তর, শ্রবণ ও দৃষ্টির ওপর মোহর বা সীলমোহর হিসেবে বর্ণনা করে। মোহর কি জন্মলগ্নে চাপিয়ে দেওয়া কোনো পূর্বনির্ধারিত ভাগ্যলিপি, নাকি মানুষের ক্রমাগত সত্য অস্বীকার ও অহংকারের অনিবার্য মনস্তাত্ত্বিক পরিণতি? কুরআনিক শব্দমূল ও প্রাসঙ্গিক আয়াতের আন্তঃসংযোগের আলোকেই উন্মোচিত হয় এই পরম সত্য।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  সাধারণ চিন্তায় অনেক সময় একটি প্রাথমিক সংশয় বা প্রশ্ন জাগে: যদি আল্লাহ নিজেই কারও অন্তরে মোহর লাগিয়ে দেন, তবে সত্য গ্রহণ না করার দায় কেন সেই ব্যক্তির ওপর বর্তাবে? কিংবা মোহর লাগানোর প্রক্রিয়াটি কি শুরুতেই আরোপিত হয়, নাকি এর পেছনে মানুষের নিজস্ব কোনো আচরণিক বা চিন্তাগত ভূমিকা কাজ করে? এই প্রশ্নের বস্তুনিষ্ঠ ও নির্ভুল উত্তর পাওয়ার জন্য কুরআনকে কোনো বিচ্ছিন্ন এক বা দুটি বাক্য দিয়ে নয়, বরং সমগ্র কুরআনিক শব্দসম্ভার ও কার্যকারণ ধারার আলোকে সামগ্রিকভাবে পাঠ করা আবশ্যক।
</p>

<!-- ==================== SECTION 1 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">১</span>
    অন্তরে ও শ্রবণে মোহর: সূরা আল-বাকারা ২:৭-এর প্রেক্ষাপট
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  আলোচনার সূচনায় প্রথমেই যে আয়াতটি আমাদের সামনে আসে, তা হলো সূরা আল-বাকারার ৭ নম্বর আয়াত:
</p>

<!-- Ayah Card 1: 2:7 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-বাকারা (২:৭)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">মূল ঘোষণা • خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Khatamallāhu ‘alā qulūbihim wa-‘alā sam‘ihim, wa-‘alā abṣārihim ghishāwatun, wa-lahum ‘adhābun ‘aẓīm.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “আল্লাহ তাদের অন্তরসমূহের ওপর এবং তাদের শ্রবণশক্তির ওপর মোহর লাগিয়ে দিয়েছেন; আর তাদের দৃষ্টির ওপর রয়েছে একটি আবরণ। তাদের জন্য রয়েছে মহাশাস্তি।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এখানে সবচেয়ে গুরুত্বপূর্ণ ক্রিয়াপদটি হলো <strong class=\"text-primary font-arabic text-xl\">خَتَمَ (খাতামা)</strong>।
</p>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এর মূল ধাতু হলো <span class=\"font-arabic font-bold text-primary text-lg\">خ-ت-م</span> (খা-তা-মা)। ধ্রুপদী আরবি অভিধানে এর মূল অর্থ কোনো কিছুর সমাপ্তি টানা, সীলমোহর মেরে বন্ধ করে দেওয়া, অথবা এমনভাবে সিলগালা করা যাতে তার ভেতরে বাইরে অবাধ প্রবেশের সুযোগ আর অবশিষ্ট থাকে না।
</p>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  আয়াতে সুস্পষ্টভাবে এসেছে <strong class=\"font-arabic text-foreground\">خَتَمَ اللَّهُ</strong>—অর্থাৎ মোহর লাগানোর কাজটি সরাসরি আল্লাহর দিকে সম্বন্ধিত। কিন্তু এই আয়াতটি কেবল একা পড়লে মনে মৌলিক প্রশ্ন থেকেই যায়: <em>আল্লাহ কেন তাদের ওপর এই মোহর আরোপ করলেন? কোন অবস্থার প্রেক্ষিতে একজন মানুষের হৃদয় এমন অবস্থায় পৌঁছে?</em> এই উত্তর খুঁজতে হলে আমাদের কুরআনে ‘অন্তর’ এবং ‘কুফর’-এর প্রকৃত ধারণার গভীরে প্রবেশ করতে হবে।
</p>

<!-- ==================== SECTION 2 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">২</span>
    অন্তর (قَلْب) বলতে কুরআন কী বোঝায়?
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  কুরআনে <strong class=\"font-arabic text-primary text-lg\">قَلْب (ক্বলব)</strong> বা তার বহুবচন <strong class=\"font-arabic text-primary text-lg\">قُلُوب (কুলূব)</strong> শুধু রক্ত সঞ্চালনকারী শারীরিক হৃৎপিণ্ড বোঝাতে ব্যবহৃত হয়নি। কুরআন অন্তরকে মানুষের উপলব্ধি, বিবেক, গভীর চিন্তা, সত্য গ্রহণ এবং নৈতিক ও আত্মিক বিচারের মূল কেন্দ্রবিন্দু হিসেবে স্থাপন করেছে।
</p>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  সূরা আল-হজ ২২:৪৬-এ বিষয়টি অকাট্যভাবে বর্ণনা করা হয়েছে:
</p>

<!-- Ayah Card 2: 22:46 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-হজ (২২:৪৬)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">দৃষ্টি বনাম অন্তরের অন্ধত্ব • تَعْمَى الْقُلُوبُ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    فَإِنَّهَا لَا تَعْمَى الْأَبْصَارُ وَلَٰكِن تَعْمَى الْقُلُوبُ الَّتِي فِي الصُّدُورِ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Fa-innahā lā ta‘mā al-abṣāru wa-lākin ta‘mā al-qulūbu allatī fīṣ-ṣudūr.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই তাদের চোখগুলো অন্ধ হয় না; বরং অন্ধ হয় সেই অন্তরসমূহ, যা বক্ষসমূহের মধ্যে রয়েছে।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  অর্থাৎ বাহ্যিক দৃষ্টিশক্তি থাকা এবং সত্যকে প্রত্যক্ষ করতে পারা সম্পূর্ণ ভিন্ন বিষয়। একইভাবে কান থাকা সত্ত্বেও সত্য শ্রবণে অনীহা এবং অন্তর থাকা সত্ত্বেও সত্য উপলব্ধিতে অপারগতা মানুষের আত্মিক পতনের লক্ষণ। এই বাস্তবতা আরও স্পষ্ট হয়েছে সূরা আল-আ‘রাফ ৭:১৭৯-এ:
</p>

<!-- Ayah Card 3: 7:179 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-আ‘রাফ (৭:১৭৯)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">অনুপলব্ধির স্তর • لَّا يَفْقَهُونَ بِهَا</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    لَهُمْ قُلُوبٌ لَّا يَفْقَهُونَ بِهَا وَلَهُمْ أَعْيُنٌ لَّا يُبْصِرُونَ بِهَا وَلَهُمْ آذَانٌ لَّا يَسْمَعُونَ بِهَا ۚ أُولَٰئِكَ كَالْأَنْعَامِ بَلْ هُمْ أَضَلُّ ۚ أُولَٰئِكَ هُمُ الْغَافِلُونَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Lahum qulūbun lā yafqahūna bihā, wa-lahum a‘yunun lā yubṣirūna bihā, wa-lahum ādhānun lā yasma‘ūna bihā. Ulā’ika kal-an‘āmi bal hum aḍallu. Ulā’ika humul-ghāfilūn.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “তাদের অন্তর রয়েছে, কিন্তু তা দিয়ে তারা উপলব্ধি করে না; তাদের চোখ রয়েছে, কিন্তু তা দিয়ে তারা দেখে না; তাদের কান রয়েছে, কিন্তু তা দিয়ে তারা শোনে না। তারা চতুষ্পদ জন্তুর মতো; বরং তারা আরও অধিক পথভ্রষ্ট। তারাই প্রকৃত গাফেল।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এখানে <strong class=\"font-arabic text-primary text-xl\">يَفْقَهُونَ (ইয়াফক্বাহূনা)</strong> শব্দটি অত্যন্ত অর্থবহ। এর মূল ধাতু হলো <span class=\"font-arabic font-bold text-primary\">ف-ق-ه</span> (ফা-ক্বাফ-হা), যা নিছক কোনো তথ্য জানা নয়; বরং তথ্যের অন্তর্নিহিত তাৎপর্য ও সত্যকে গভীরভাবে অনুধাবন করার মানসিক ক্ষমতাকে বোঝায়। সুতরাং কুরআনের সংজ্ঞায় অন্তর হলো এমন এক ইন্দ্রিয়গত ও আত্মিক ভিত্তি, যা সক্রিয় থাকলে মানুষ সত্যকে বরণ করে, আর নিষ্ক্রিয় বা বিকৃত হলে সে চতুষ্পদ জন্তুর চেয়েও অধম গাফেল স্তরে নেমে যায়।
</p>

<!-- ==================== SECTION 3 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">৩</span>
    মোহর কি শুরুতেই লাগানো হয়? কার্যকারণ নীতির অকাট্য প্রমাণ
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  কুরআনের একটি অত্যন্ত সুস্পষ্ট আয়াত সরাসরি এই প্রশ্নের নিষ্পত্তি করে দেয়। সূরা আন-নিসা ৪:১৫৫-এ মোহর বা সিলমোহরের পেছনের কারণ দ্ব্যর্থহীন ভাষায় প্রকাশ করা হয়েছে:
</p>

<!-- Ayah Card 4: 4:155 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আন-নিসা (৪:১৫৫)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">সরাসরি কারণ • بَلْ طَبَعَ اللَّهُ عَلَيْهَا بِكُفْرِهِمْ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    فَبِمَا نَقْضِهِم مِّيثَاقَهُمْ وَكُفْرِهِم بِآيَاتِ اللَّهِ وَقَتْلِهِمُ الْأَنبِيَاءَ بِغَيْرِ حَقٍّ وَقَوْلِهِمْ قُلُوبُنَا غُلْفٌ ۚ بَلْ طَبَعَ اللَّهُ عَلَيْهَا بِكُفْرِهِمْ فَلَا يُؤْمِنُونَ إِلَّا قَلِيلًا ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Fa-bimā naqḍihim mīthāqahum wa-kufrihim bi-āyātillāhi wa-qatlihimul-anbiyā’a bi-ghayri ḥaqqin wa-qawlihim qulūbunā ghulf. Bal ṭaba‘allāhu ‘alayhā bi-kufrihim fa-lā yu’minūna illā qalīlā.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “অতএব তাদের অঙ্গীকার ভঙ্গ, আল্লাহর নিদর্শনসমূহের প্রতি তাদের কুফর, অন্যায়ভাবে তাদের নবীদের হত্যা এবং তাদের এই কথার কারণে যে, ‘আমাদের অন্তর আবৃত’—বরং তাদের কুফরের কারণেই আল্লাহ সেগুলোর ওপর ছাপ এঁটে দিয়েছেন। ফলে অল্পসংখ্যক ছাড়া তারা আর ঈমান আনবে না।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এই আয়াতে ব্যবহৃত শব্দ হলো <strong class=\"font-arabic text-primary text-xl\">طَبَعَ (ত্বাবা‘আ)</strong>। এর মূল ধাতু <span class=\"font-arabic font-bold text-primary\">ط-ب-ع</span> (ত্বা-বা-‘আ), যার অর্থ কোনো কিছুর ওপর স্থায়ী মুদ্রাঙ্কন বা ছাপ মারা।
</p>

<div class=\"my-6 p-5 rounded-2xl bg-card border border-border shadow-xs space-y-2\">
  <h4 class=\"font-sans font-bold text-foreground text-base flex items-center gap-2\">
    <span class=\"text-primary\">🔍</span> মূল ব্যাকরণিক সূত্র: بِكُفْرِهِمْ (বি-কুফরিহিম)
  </h4>
  <p class=\"text-sm sm:text-base text-foreground/90 leading-relaxed font-sans\">
    এখানে আরবি অব্যয় <strong>بِـ (বা)</strong> কারণবোধক (سببية - সাবাবিয়্যাহ)। অর্থাৎ <em>“তাদের কুফরের কারণে / তাদের ক্রমাগত অস্বীকৃতির দরুন”</em>। কুরআন পরিষ্কারভাবে পূর্ববর্তী অপরাধ ও কুফরের শৃঙ্খলাকে উল্লেখ করেছে:
  </p>
  <ul class=\"list-disc list-inside space-y-1.5 text-sm sm:text-base text-foreground/80 pl-2 font-sans\">
    <li><strong>১. অঙ্গীকার ভঙ্গ করা</strong> (নাক্বদিহিম মীসাক্বাহুম)</li>
    <li><strong>২. আল্লাহর আয়াতসমূহের সঙ্গে কুফর করা</strong> (কুফরিহিম বি-আয়াতিল্লাহ)</li>
    <li><strong>৩. অন্যায়ভাবে সত্যের পথপ্রদর্শকদের হত্যা ও অবদমন করা</strong> (ক্বাতলিহিমুল আম্বিয়া)</li>
    <li><strong>৪. নিজেদের অহংকার প্রকাশ করা:</strong> “আমাদের অন্তর আবৃত, তোমাদের কথা আমাদের হৃদয়ে ঢুকবে না” (ক্বাওলিহিম কুলূবুনা গুলফ)</li>
    <li><strong>৫. চূড়ান্ত ফলশ্রুতি:</strong> আল্লাহ তাদের কুফরের কারণেই তাদের হৃদয়ে সীলমোহর মেরে দেন (বাল ত্বাবা‘আল্লাহু ‘আলাইহা বি-কুফরিহিম)।</li>
  </ul>
</div>

<!-- ==================== SECTION 4 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">৪</span>
    কুফর: শুধুই কি না জানা, নাকি জেনে-বুঝে অস্বীকার করা?
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  <strong class=\"font-arabic text-primary text-lg\">كُفْر (কুফর)</strong> শব্দের মূল ধাতু হলো <span class=\"font-arabic font-bold text-primary\">ك-ف-ر</span> (কাফ-ফা-রা)। ব্যুৎপত্তিগতভাবে এর অর্থ ঢেকে দেওয়া, গোপন করা বা আচ্ছাদিত করা। আরবের কৃষকদের বীজ মাটির নিচে ঢেকে রাখার কারণে ‘কাফির’ বলা হতো। কুরআনিক পরিভাষায় কুফর মানে নিছক তথ্যের অজ্ঞতা নয়; বরং <em>সত্যকে জানার পরও তাকে ঢেকে ফেলা, উপেক্ষা করা এবং অহংকারবশত প্রত্যাখ্যান করা</em>।
</p>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এর উজ্জ্বলতম সাক্ষ্য পাওয়া যায় সূরা আন-নামল ২৭:১৪-এ:
</p>

<!-- Ayah Card 5: 27:14 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আন-নামল (২৭:১৪)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">জেনে-বুঝে অস্বীকার • وَاسْتَيْقَنَتْهَا أَنفُسُهُمْ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    وَجَحَدُوا بِهَا وَاسْتَيْقَنَتْهَا أَنفُسُهُمْ ظُلْمًا وَعُلُوًّا ۚ فَانظُرْ كَيْفَ كَانَ عَاقِبَةُ الْمُفْسِدِينَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Wa-jaḥadū bihā wastayqanathā anfusuhum ẓulman wa-‘uluwwan, fanẓur kayfa kāna ‘āqibatul-mufsidīn.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “তারা সেগুলোকে অস্বীকার করেছিল, অথচ তাদের অন্তর সেগুলোর সত্যতার বিষয়ে সম্পূর্ণ নিশ্চিত ছিল; নিছক জুলুম ও ঔদ্ধত্যের কারণে। অতএব দেখো, বিপর্যয় সৃষ্টিকারীদের পরিণতি কেমন হয়েছিল।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  লক্ষ্য করুন, কুরআন এখানে মনস্তাত্ত্বিক দ্বন্দ্বের দুটি প্রান্ত উন্মোচন করেছে:
</p>

<div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 my-6\">
  <div class=\"p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 text-center\">
    <span class=\"text-xs font-bold text-rose-500 font-mono\">বাহ্যিক আচরণ</span>
    <div class=\"text-lg font-bold font-arabic text-rose-600 dark:text-rose-400 my-1\">وَجَحَدُوا بِهَا</div>
    <p class=\"text-xs sm:text-sm text-foreground/80 font-sans\">তারা মুখে বা কর্মে অস্বীকার করেছিল</p>
  </div>
  <div class=\"p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-center\">
    <span class=\"text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono\">অভ্যন্তরীণ উপলব্ধি</span>
    <div class=\"text-lg font-bold font-arabic text-emerald-600 dark:text-emerald-400 my-1\">وَاسْتَيْقَنَتْهَا أَنفُسُهُمْ</div>
    <p class=\"text-xs sm:text-sm text-foreground/80 font-sans\">তাদের অন্তর সম্পূর্ণ নিশ্চিত ও প্রত্যয়ী ছিল</p>
  </div>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  আর এই অস্বীকৃতির মূল কারণ ছিল দুটি বিষাক্ত মনস্তাত্ত্বিক ব্যাধি: <strong>ظُلْمًا (জুলুম—ন্যায়পরায়ণতার বিপরীত)</strong> এবং <strong>عُلُوًّا (উলুও—ঔদ্ধত্য ও শ্রেষ্ঠত্বের দম্ভ)</strong>। যখন মানুষ সত্য স্পষ্ট জানার পরও অহংকারের কারণে তা প্রত্যাখ্যান করে, তখন অন্তরের সেই সংবেদনশীলতা ধ্বংস হতে শুরু করে।
</p>

<!-- ==================== SECTION 5 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">৫</span>
    সত্য স্পষ্ট হওয়ার পরও সীমালঙ্ঘন: সূরা আল-বাকারা ২:৯৯
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  আল্লাহর নিদর্শন মানুষের জন্য গোপন বা অস্পষ্ট কোনো গোলকধাঁধা নয়। কুরআন দ্ব্যর্থহীন ভাষায় ঘোষণা করেছে যে, ঐশী নির্দেশনা স্বতঃপ্রকাশ্য ও উজ্জ্বল:
</p>

<!-- Ayah Card 6: 2:99 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-বাকারা (২:৯৯)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">স্পষ্ট নিদর্শন • آيَاتٍ بَيِّنَاتٍ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    وَلَقَدْ أَنزَلْنَا إِلَيْكَ آيَاتٍ بَيِّنَاتٍ ۖ وَمَا يَكْفُرُ بِهَا إِلَّا الْفَاسِقُونَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Wa-laqad anzalnā ilayka āyātin bayyinātin, wa-mā yakfuru bihā illal-fāsiqūn.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “আমি অবশ্যই তোমার প্রতি সুস্পষ্ট নিদর্শনসমূহ নাযিল করেছি; আর ফাসিকরা ছাড়া অন্য কেউ সেগুলোর প্রতি কুফর করে না।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এখানে <strong class=\"font-arabic text-primary\">بَيِّنَات (বাইয়্যিনাত)</strong> শব্দটি এসেছে <code class=\"px-2 py-0.5 rounded bg-muted font-arabic text-primary\">ب-ي-ن</code> মূল থেকে, যার অর্থ পৃথক, স্পষ্ট ও উজ্জ্বল হয়ে প্রকাশিত হওয়া। অন্যদিকে <strong class=\"font-arabic text-primary\">فَاسِق (ফাসিক)</strong> শব্দটি এসেছে <code class=\"px-2 py-0.5 rounded bg-muted font-arabic text-primary\">ف-س-ق</code> ধাতু থেকে, যার আদি অর্থ কোনো খেজুর বা ফলের খোসা ফেটে বাইরে বেরিয়ে যাওয়া। অর্থাৎ যে ব্যক্তি সত্যের স্বাভাবিক নৈতিক পরিমণ্ডল থেকে ইচ্ছাকৃতভাবে ছিটকে বেরিয়ে অবাধ্যতায় লিপ্ত হয়, কেবল সেই সত্য নিদর্শন অস্বীকার করে।
</p>

<!-- ==================== SECTION 6 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">৬</span>
    অন্তর কঠিন হয়ে যাওয়ার ধারাবাহিকতা: ثُمَّ قَسَتْ قُلُوبُكُم
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  সূরা আল-বাকারার ৭৪ নম্বর আয়াতে অন্তরের কঠোর হয়ে যাওয়ার এই জৈব-মনস্তাত্ত্বিক প্রক্রিয়াটি অসাধারণ উপমার মাধ্যমে তুলে ধরা হয়েছে:
</p>

<!-- Ayah Card 7: 2:74 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-বাকারা (২:৭৪)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">পাথরের চেয়েও কঠিন • أَشَدُّ قَسْوَةً</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    ثُمَّ قَسَتْ قُلُوبُكُم مِّن بَعْدِ ذَٰلِكَ فَهِيَ كَالْحِجَارَةِ أَوْ أَشَدُّ قَسْوَةً ۚ وَإِنَّ مِنَ الْحِجَارَةِ لَمَا يَتَفَجَّرُ مِنْهُ الْأَنْهَارُ ۚ وَإِنَّ مِنْهَا لَمَا يَشَّقَّقُ فَيَخْرُجُ مِنْهُ الْمَاءُ ۚ وَإِنَّ مِنْهَا لَمَا يَهْبِطُ مِنْ خَشْيَةِ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Thumma qasat qulūbukum min ba‘di dhālika fa-hiya kal-ḥijārati aw ashaddu qaswah...</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “এরপর এসবের পর তোমাদের অন্তর কঠিন হয়ে গেল; তা পাথরের মতো, বরং কঠোরতায় তার চেয়েও বেশি কঠিন। আর নিশ্চয়ই পাথরের মধ্যে কিছু এমন রয়েছে যেখান থেকে নদী প্রবাহিত হয়; কিছু এমন রয়েছে যা বিদীর্ণ হয় এবং তা থেকে পানি নির্গত হয়; আবার কিছু এমন রয়েছে যা আল্লাহর ভয়ে নিচে খসে পড়ে। আর তোমরা যা করো, আল্লাহ তা থেকে মোটেই গাফেল নন।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এখানে দুটি বিষয় অতি সূক্ষ্ম ও গভীর:
</p>

<ol class=\"list-decimal list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base\">
  <li>
    <strong>‘ثُمَّ’ (ছুম্মা — তারপর / কালবিলম্বের পর):</strong> এটি তাৎক্ষণিক কোনো ঘটনা নয়। একের পর এক অলৌকিক নিদর্শন প্রত্যক্ষ করা এবং তা অগ্রাহ্য করার পর ধীরে ধীরে মন পাথরের মতো শক্ত হয়ে গেছে।
  </li>
  <li>
    <strong>‘قَسَتْ’ (ক্বাসাত):</strong> মূল ধাতু <code class=\"px-2 py-0.5 rounded bg-muted font-arabic text-primary\">ق-س-و</code>। এর অর্থ আর্দ্রতা বা কোমলতাহীন কঠিন রূপ ধারণ করা। এমন মন যা আল্লাহর স্মরণেও আর বিগলিত হয় না।
  </li>
</ol>

<!-- ==================== SECTION 7 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">৭</span>
    সতর্ক করা হলেও নির্বিকার থাকার দশা: ২:৬ ও ২:৭-এর যুগলসূত্র
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  ২:৭ আয়াতে বর্ণিত মোহর লাগানোর কথা পড়ার আগে ঠিক তার আগের আয়াতটি—সূরা আল-বাকারা ২:৬—পাঠ করলেই পুরো প্রসঙ্গটি স্পষ্ট হয়ে যায়:
</p>

<!-- Ayah Card 8: 2:6 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-বাকারা (২:৬–৭)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">পূর্বশর্ত ও ফলাফল • إِنَّ الَّذِينَ كَفَرُوا</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا يُؤْمِنُونَ ۝ خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Innal-ladhīna kafarū sawā’un ‘alayhim a-andhartahum am lam tundhirhum lā yu’minūn. Khatamallāhu ‘alā qulūbihim...</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই যারা কুফর করেছে, তুমি তাদের সতর্ক করো অথবা সতর্ক না করো, তাদের জন্য উভয়ই সমান; তারা আর ঈমান আনবে না। আল্লাহ তাদের অন্তরসমূহের ওপর এবং তাদের শ্রবণের ওপর মোহর লাগিয়ে দিয়েছেন...”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  লক্ষ্য করুন: ২:৬ আয়াতে এমন একটি দলের কথা বলা হয়েছে যারা ইতোমধ্যেই <strong class=\"font-arabic text-primary\">كَفَرُوا (কাফারূ)</strong>—অর্থাৎ তারা সত্য জেনেও প্রত্যাখ্যানের পথ চূড়ান্তভাবে বেছে নিয়েছে এবং এমন এক অনমনীয় পর্যায়ে পৌঁছেছে যেখানে সতর্ক করা বা না করার মধ্যে আর কোনো পার্থক্য থাকে না। ঠিক তখনই ২:৭-এ ঘোষণা করা হয়েছে যে, আল্লাহ তাদের সেই অনড় মনোভাবের ওপরই মোহর লাগিয়ে দিয়েছেন।
</p>

<!-- ==================== SECTION 8 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">৮</span>
    শুধু خَتْم নয়: طَبْع এবং غُلْف-এর ত্রিভুজ
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  কুরআন একই ধারণাকে কেবল একটি একক শব্দের ভেতর সীমাবদ্ধ রাখেনি। মানুষের অন্তরের এই রুদ্ধ দশাকে তিনটি প্রধান শব্দের পারস্পরিক সমন্বয়ে উপস্থাপন করা হয়েছে:
</p>

<div class=\"my-6 grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans text-center\">
  <div class=\"p-5 rounded-2xl bg-card border border-border shadow-xs space-y-2\">
    <span class=\"text-xs font-bold text-amber-500 font-mono\">১. সমাপ্তি ও সিলগালা</span>
    <div class=\"text-2xl font-bold font-arabic text-amber-600 dark:text-amber-400\">خَتَمَ اللَّهُ</div>
    <p class=\"text-xs text-muted-foreground\">হৃদয়ের গ্রহণক্ষমতা সিলগালা করে বন্ধ করে দেওয়া (২:৭, ৪৫:২৩)।</p>
  </div>
  <div class=\"p-5 rounded-2xl bg-card border border-border shadow-xs space-y-2\">
    <span class=\"text-xs font-bold text-rose-500 font-mono\">২. কুফরের স্থায়ী ছাপ</span>
    <div class=\"text-2xl font-bold font-arabic text-rose-600 dark:text-rose-400\">طَبَعَ اللَّهُ</div>
    <p class=\"text-xs text-muted-foreground\">কুফরের কারণে অন্তরের স্বভাব বিকৃত হয়ে স্থায়ী চিহ্ন পড়া (৪:১৫৫, ১৬:১০৮)।</p>
  </div>
  <div class=\"p-5 rounded-2xl bg-card border border-border shadow-xs space-y-2\">
    <span class=\"text-xs font-bold text-cyan-500 font-mono\">৩. আত্মপ্রবঞ্চনামূলক আবরণ</span>
    <div class=\"text-2xl font-bold font-arabic text-cyan-600 dark:text-cyan-400\">قُلُوبُنَا غُلْفٌ</div>
    <p class=\"text-xs text-muted-foreground\">মানুষ নিজেই যখন দম্ভভরে বলে: ‘আমাদের অন্তর আচ্ছাদিত’ (৪:১৫৫)।</p>
  </div>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  <strong class=\"font-arabic text-primary\">غُلْف (গুলফ)</strong> এসেছে <code class=\"px-2 py-0.5 rounded bg-muted font-arabic text-primary\">غ-ل-ف</code> ধাতু থেকে, যা কোনো পাত্রের ঢাকনা বা মোড়ককে বোঝায়। অবাধ্য মানুষ নিজেরাই অহংকার করে বলত: “আমাদের হৃদয় সুরক্ষিত আবরণে আবৃত, তোমাদের কোনো সত্য এখানে ঢুকবে না।” আর আল্লাহ তাদের সেই অহংকারী দাবিকেই উল্টে দিয়ে বলেন: না, বরং তাদের অব্যাহত কুফরের ফলেই আল্লাহ সেটার ওপর চিরস্থায়ী ছাপ মেরে দিয়েছেন!
</p>

<!-- ==================== SECTION 9 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">৯</span>
    কুফরের জন্য বক্ষ উন্মুক্ত করা ও নফসকে উপাস্য বানানোর পরিণাম
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  সূরা আন-নাহল ১৬:১০৬–১০৮ এই প্রক্রিয়াটিকে আরও সুস্পষ্ট করে তোলে। যারা স্বজ্ঞানে ও তৃপ্তির সঙ্গে কুফরকে আপন করে নেয়:
</p>

<!-- Ayah Card 9: 16:108 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আন-নাহল (১৬:১০৮)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">কুফরের জন্য বক্ষ উন্মুক্ত • مَن شَرَحَ بِالْكُفْرِ صَدْرًا</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    أُولَٰئِكَ الَّذِينَ طَبَعَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَسَمْعِهِمْ وَأَبْصَارِهِمْ ۖ وَأُولَٰئِكَ هُمُ الْغَافِلُونَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Ulā’ika alladhīna ṭaba‘allāhu ‘alā qulūbihim wa-sam‘ihim wa-abṣārihim, wa-ulā’ika humul-ghāfilūn.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “তারাই তারা, যাদের অন্তরসমূহ, শ্রবণশক্তি এবং দৃষ্টিশক্তির ওপর আল্লাহ মোহর বা ছাপ এঁটে দিয়েছেন; আর তারাই হলো প্রকৃত গাফেল।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  আর এই মনস্তাত্ত্বিক অধঃপতনের চূড়ান্ত চিত্রটি রূপায়িত হয়েছে সূরা আল-জাসিয়া ৪৫:২৩-এ:
</p>

<!-- Ayah Card 10: 45:23 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-জাসিয়াহ (৪৫:২৩)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">প্রবৃত্তির উপাসনা • مَنِ اتَّخَذَ إِلَٰهَهُ هَوَاهُ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    أَفَرَأَيْتَ مَنِ اتَّخَذَ إِلَٰهَهُ هَوَاهُ وَأَضَلَّهُ اللَّهُ عَلَىٰ عِلْمٍ وَخَتَمَ عَلَىٰ سَمْعِهِ وَقَلْبِهِ وَجَعَلَ عَلَىٰ بَصَرِهِ غِشَاوَةً فَمَن يَهْدِيهِ مِن بَعْدِ اللَّهِ ۚ أَفَلَا تَذَكَّرُونَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>A-fa-ra’ayta manittakhadha ilāhahū hawāhu wa-aḍallahu Allāhu ‘alā ‘ilmin wa-khatama ‘alā sam‘ihi wa-qalbihi wa-ja‘ala ‘alā baṣarihi ghishāwatan, fa-man yahdīhi min ba‘dillāh? A-fa-lā tadhakkarūn.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “তুমি কি তাকে দেখেছ, যে নিজের প্রবৃত্তিকে তার ইলাহ (উপাস্য) বানিয়েছে? আর আল্লাহ তাকে জ্ঞান থাকা সত্ত্বেও পথভ্রষ্টতায় ছেড়ে দিয়েছেন এবং তার শ্রবণ ও অন্তরের ওপর মোহর লাগিয়েছেন এবং তার দৃষ্টির ওপর রেখেছেন একটি আবরণ। অতএব আল্লাহর পরে কে তাকে পথ দেখাবে? তবুও কি তোমরা চিন্তা ও স্মরণ করবে না?”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  ৪৫:২৩ আয়াতের ক্রমবিন্যাসটি বিস্ময়কর ও বৈজ্ঞানিক:
</p>

<div class=\"my-6 p-5 rounded-2xl bg-card border border-border shadow-xs flex flex-col md:flex-row items-center justify-between gap-3 text-center font-sans text-xs sm:text-sm\">
  <div class=\"p-3 rounded-xl bg-muted/40 w-full\">
    <div class=\"font-bold text-rose-500\">১. প্রথম পদক্ষেপ</div>
    <div class=\"font-arabic font-bold text-base my-1\">اتَّخَذَ إِلَٰهَهُ هَوَاهُ</div>
    <div class=\"text-muted-foreground\">নিজের খেয়ালখুশি ও প্রবৃত্তিকে প্রভু বানানো</div>
  </div>
  <div class=\"text-xl font-bold text-muted-foreground hidden md:block\">➔</div>
  <div class=\"p-3 rounded-xl bg-muted/40 w-full\">
    <div class=\"font-bold text-amber-500\">২. দ্বিতীয় পদক্ষেপ</div>
    <div class=\"font-arabic font-bold text-base my-1\">أَضَلَّهُ اللَّهُ عَلَىٰ عِلْمٍ</div>
    <div class=\"text-muted-foreground\">জ্ঞান সত্ত্বেও অবাধ্যতার কারণে বিচ্যুত হওয়া</div>
  </div>
  <div class=\"text-xl font-bold text-muted-foreground hidden md:block\">➔</div>
  <div class=\"p-3 rounded-xl bg-muted/40 w-full\">
    <div class=\"font-bold text-primary\">৩. চূড়ান্ত পরিণতি</div>
    <div class=\"font-arabic font-bold text-base my-1\">وَخَتَمَ عَلَىٰ سَمْعِهِ وَقَلْبِهِ</div>
    <div class=\"text-muted-foreground\">শ্রবণ ও অন্তরে চূড়ান্ত মোহর অঙ্কিত হওয়া</div>
  </div>
</div>

<!-- ==================== TABLE 1: ROOT LINGUISTIC FRAMEWORK ==================== -->
<div class=\"my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs\">
  <div class=\"bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between\">
    <h3 class=\"font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2\">
      <span class=\"inline-flex p-1 rounded-md bg-primary/10 text-primary\">📊</span>
      সারণি ১: মোহর ও সত্য উপলব্ধির কুরআনিক শব্দমূল ও ভাষাতাত্ত্বিক বিশ্লেষণ (Linguistic Matrix)
    </h3>
    <span class=\"text-xs text-muted-foreground font-mono\">মূলশব্দতত্ত্ব</span>
  </div>
  <div class=\"overflow-x-auto\">
    <table class=\"w-full text-left border-collapse text-xs sm:text-sm font-sans\">
      <thead>
        <tr class=\"border-b border-border/80 bg-muted/30\">
          <th class=\"p-3.5 font-bold text-foreground\">কুরআনিক শব্দ</th>
          <th class=\"p-3.5 font-bold text-primary\">মূলধাতু (Root)</th>
          <th class=\"p-3.5 font-bold text-foreground\">প্রাথমিক ব্যুৎপত্তিগত ধারণা</th>
          <th class=\"p-3.5 font-bold text-foreground\">কুরআনিক প্রয়োগ ও তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class=\"divide-y divide-border/60\">
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">خَتَمَ (খাতামা)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">خ - ت - م</td>
          <td class=\"p-3.5 text-foreground/90\">মোহর, সীলমোহর, সমাপ্তি বা সিলগালা করে রুদ্ধ করা।</td>
          <td class=\"p-3.5 text-muted-foreground\">অবাধ্যতার চূড়ান্ত পর্যায়ে সত্য প্রবেশের পথ বন্ধ হওয়া (২:৭, ৪৫:২৩)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">طَبَعَ (ত্বাবা‘আ)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">ط - ب - ع</td>
          <td class=\"p-3.5 text-foreground/90\">মুদ্রাঙ্কন করা, ছাপ বা স্থায়ী চিহ্ন খোদাই করা।</td>
          <td class=\"p-3.5 text-muted-foreground\">কুফর ও বিশ্বাসঘাতকতার কারণে অন্তরে স্থায়ী স্বভাব বসে যাওয়া (৪:১৫৫, ১৬:১০৮)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">قَسَتْ (ক্বাসাত)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">ق - س - و</td>
          <td class=\"p-3.5 text-foreground/90\">কঠিন, রুক্ষ ও কোমলতাহীন হওয়া।</td>
          <td class=\"p-3.5 text-muted-foreground\">বারংবার নিদর্শন দেখেও অন্তরে কোনো নরম ভাব বা ভয় সৃষ্টি না হওয়া (২:৭৪)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">كُفْر (কুফর)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">ك - ف - ر</td>
          <td class=\"p-3.5 text-foreground/90\">ঢেকে দেওয়া, আচ্ছাদিত করা, সত্য গোপন করা।</td>
          <td class=\"p-3.5 text-muted-foreground\">সত্য সুস্পষ্ট জানার পরও নিজের ভেতর তা চেপে রাখা ও অস্বীকার করা (২:৬, ৪:১৫৫)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">جَحَدَ (জাহাদা)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">ج - ح - د</td>
          <td class=\"p-3.5 text-foreground/90\">নিশ্চিত জ্ঞান থাকা সত্ত্বেও জেদবশত মুখে অস্বীকার করা।</td>
          <td class=\"p-3.5 text-muted-foreground\">অন্তর নিশ্চিত প্রত্যয়ী ছিল, অথচ ঔদ্ধত্যের কারণে প্রত্যাখ্যান করেছিল (২৭:১৪)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">غَفْلَة (গাফলাহ)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">غ - ف - ل</td>
          <td class=\"p-3.5 text-foreground/90\">উদাসীনতা, অসতর্কতা, চরম উপেক্ষা ও গাফিলতি।</td>
          <td class=\"p-3.5 text-muted-foreground\">ইন্দ্রিয় থাকা সত্ত্বেও সত্যের আহ্বানের প্রতি সম্পূর্ণ বধির হয়ে থাকা (৭:১৭৯)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">غُلْف (গুলফ)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">غ - ل - ف</td>
          <td class=\"p-3.5 text-foreground/90\">খোলস, আবরণ, মোড়ক বা ঢাকনা।</td>
          <td class=\"p-3.5 text-muted-foreground\">সত্যের সামনে মানুষের অহংকারী দেয়াল: “আমাদের হৃদয় আবৃত” (৪:১৫৫, ২:৮৮)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">هَوَىٰ (হাওয়া)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">ه - و - ي</td>
          <td class=\"p-3.5 text-foreground/90\">অধঃপতন, খেয়ালখুশি, অন্ধ পাশবিক আসক্তি।</td>
          <td class=\"p-3.5 text-muted-foreground\">নিজের জৈবিক কামনা ও খেয়ালখুশিকে প্রভুর আসনে বসানো (৪৫:২৩)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">أَنَابَ (আনাবা)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">ن - و - ب</td>
          <td class=\"p-3.5 text-foreground/90\">বারবার ফিরে আসা, কোনো নির্দিষ্ট কেন্দ্রের দিকে অভিমুখী হওয়া।</td>
          <td class=\"p-3.5 text-muted-foreground\">আল্লাহর হেদায়াত তাদের জন্যই যারা নিষ্ঠার সাথে আল্লাহর দিকে প্রত্যাবর্তন করে (১৩:২৭)।</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold font-arabic text-base\">تَابَ (তাবা)</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">ت - و - ب</td>
          <td class=\"p-3.5 text-foreground/90\">বিচ্যুত পথ থেকে মূল সঠিক অবস্থানে প্রত্যাবর্তন করা।</td>
          <td class=\"p-3.5 text-muted-foreground\">অনুতপ্ত হয়ে ফিরে আসা, নিজেকে সংশোধন করা এবং সত্যকে স্পষ্ট করা (২:১৬০)।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== TABLE 2: 5-STAGE DEGRADATION FLOW ==================== -->
<div class=\"my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs\">
  <div class=\"bg-muted/60 px-5 py-3.5 border-b border-border flex items-center justify-between\">
    <h3 class=\"font-sans font-bold text-sm sm:text-base text-foreground flex items-center gap-2\">
      <span class=\"inline-flex p-1 rounded-md bg-primary/10 text-primary\">🪜</span>
      সারণি ২: অন্তরে মোহর লাগার ৫-স্তরীয় কুরআনিক কার্যকারণ ধারা (Step-by-Step Flow)
    </h3>
    <span class=\"text-xs text-muted-foreground font-mono\">ধারাবাহিক ক্রম</span>
  </div>
  <div class=\"overflow-x-auto\">
    <table class=\"w-full text-left border-collapse text-xs sm:text-sm font-sans\">
      <thead>
        <tr class=\"border-b border-border/80 bg-muted/30\">
          <th class=\"p-3.5 font-bold text-foreground\">ক্রম ও স্তর</th>
          <th class=\"p-3.5 font-bold text-primary\">কুরআনিক পরিভাষা</th>
          <th class=\"p-3.5 font-bold text-foreground\">মানসিক ও আচরণিক পর্যায়</th>
          <th class=\"p-3.5 font-bold text-foreground\">আয়াত ও সনদ</th>
        </tr>
      </thead>
      <tbody class=\"divide-y divide-border/60\">
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold text-emerald-600 dark:text-emerald-400\">১. প্রথম স্তর</td>
          <td class=\"p-3.5 font-arabic font-bold text-foreground text-base\">آيَاتٍ بَيِّنَاتٍ</td>
          <td class=\"p-3.5 text-foreground/90\">আল্লাহর সুস্পষ্ট নিদর্শন প্রকাশ পায়; বিবেক তা অবলোকন করতে পারে।</td>
          <td class=\"p-3.5 text-muted-foreground\">সূরা আল-বাকারা ২:৯৯</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold text-amber-500\">২. দ্বিতীয় স্তর</td>
          <td class=\"p-3.5 font-arabic font-bold text-foreground text-base\">ظُلْمًا وَعُلُوًّا</td>
          <td class=\"p-3.5 text-foreground/90\">অন্তর নিশ্চিত জানা সত্ত্বেও অহংকার ও স্বার্থের দ্বন্দ্বে তা প্রকাশ্যে প্রত্যাখ্যান করে।</td>
          <td class=\"p-3.5 text-muted-foreground\">সূরা আন-নামল ২৭:১৪</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold text-orange-500\">৩. তৃতীয় স্তর</td>
          <td class=\"p-3.5 font-arabic font-bold text-foreground text-base\">ثُمَّ قَسَتْ قُلُوبُكُم</td>
          <td class=\"p-3.5 text-foreground/90\">ক্রমাগত অন্যায়ের ফলে অন্তরের সংবেদনশীলতা শুকিয়ে পাথরের চেয়েও শক্ত রূপ নেয়।</td>
          <td class=\"p-3.5 text-muted-foreground\">সূরা আল-বাকারা ২:৭৪</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold text-rose-500\">৪. চতুর্থ স্তর</td>
          <td class=\"p-3.5 font-arabic font-bold text-foreground text-base\">اتَّخَذَ إِلَٰهَهُ هَوَاهُ</td>
          <td class=\"p-3.5 text-foreground/90\">বিবেক সম্পূর্ণ অবদমিত হয়ে নিজের প্রবৃত্তি ও কুআকাঙ্ক্ষাই চূড়ান্ত চালিকাশক্তি হয়ে দাঁড়ায়।</td>
          <td class=\"p-3.5 text-muted-foreground\">সূরা আল-জাসিয়াহ ৪৫:২৩</td>
        </tr>
        <tr class=\"hover:bg-muted/20 transition-colors\">
          <td class=\"p-3.5 font-bold text-rose-600 dark:text-rose-400\">৫. পঞ্চম স্তর</td>
          <td class=\"p-3.5 font-arabic font-bold text-primary text-base\">خَتَمَ اللَّهُ / بَلْ طَبَعَ اللَّهُ</td>
          <td class=\"p-3.5 text-foreground/90\">তাদের কুফরের অবধারিত ফলস্বরূপ আল্লাহ হৃদয় ও শ্রবণে মোহর এঁটে সিলগালা করে দেন।</td>
          <td class=\"p-3.5 text-muted-foreground\">সূরা আল-বাকারা ২:৭, আন-নিসা ৪:১৫৫</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== SECTION 10 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">১০</span>
    আল্লাহ কি মানুষের ওপর জুলুম করেন?
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  কুরআনে মহাজাগতিক ইনসাফ ও ঐশী ন্যায়বিচারের মূল সূত্রটি দ্ব্যর্থহীন ভাষায় প্রতিষ্ঠিত হয়েছে সূরা ইউনুস ১০:৪৪-এ:
</p>

<!-- Ayah Card 11: 10:44 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা ইউনুস (১০:৪৪)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">ঐশী ইনসাফের বিধান • لَا يَظْلِمُ النَّاسَ شَيْئًا</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    إِنَّ اللَّهَ لَا يَظْلِمُ النَّاسَ شَيْئًا وَلَٰكِنَّ النَّاسَ أَنفُسَهُمْ يَظْلِمُونَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Innallāha lā yaẓlimun-nāsa shay’an wa-lākinnan-nāsa anfusahum yaẓlimūn.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “নিশ্চয়ই আল্লাহ মানুষের প্রতি সামান্যতমও জুলুম করেন না; বরং মানুষ নিজেরাই নিজেদের ওপর জুলুম করে।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  <strong class=\"font-arabic text-primary text-lg\">ظَلَمَ (জালামা)</strong> শব্দের মূল অর্থ কোনো কিছুকে তার যথাযথ স্থান থেকে চ্যুত করা বা অধিকার নষ্ট করা। আল্লাহ কারও অন্তর থেকে সত্য উপলব্ধি করার জন্মগত সহজাত বিবেক (ফিতরাত) জোরপূর্বক কেড়ে নেন না। বরং মানুষ যখন নিজেই বারবার বিবেককে হত্যা করে মিথ্যার পক্ষে দাঁড়ায়, তখন মহাজাগতিক নিয়মে সে সত্য উপলব্ধির সংবেদনশীলতা চিরতরে হারিয়ে ফেলে।
</p>

<!-- ==================== SECTION 11 ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">১১</span>
    প্রত্যাবর্তনের পথ কি চিরতরে রুদ্ধ? তওবা ও ইনাবাহর উন্মুক্ত দ্বার
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  কুরআনের সৌন্দর্য হলো—যেখানে কুরআন মোহর, কঠোরতা ও আত্মিক অন্ধত্বের কথা বলেছে, ঠিক সেখানেই মানুষ যতদিন জীবিত আছে এবং নিজের ভুল স্বীকার করার সদিচ্ছা রাখে, ততদিন তার জন্য প্রত্যাবর্তনের মহাসড়ক উন্মুক্ত রেখেছে:
</p>

<!-- Ayah Card 12: 2:160 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আল-বাকারা (২:১৬০)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">প্রত্যাবর্তনের ৩ শর্ত • تَابُوا وَأَصْلَحُوا وَبَيَّنُوا</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    إِلَّا الَّذِينَ تَابُوا وَأَصْلَحُوا وَبَيَّنُوا فَأُولَٰئِكَ أَتُوبُ عَلَيْهِمْ ۚ وَأَنَا التَّوَّابُ الرَّحِيمُ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Illalladhīna tābū wa-aṣlaḥū wa-bayyanū fa-ulā’ika atūbu ‘alayhim, wa-anat-tawwābur-raḥīm.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “তবে যারা তওবা (প্রত্যাবর্তন) করে, নিজেদের আচরণ সংশোধন করে এবং সত্যকে স্পষ্টভাবে প্রকাশ করে দেয়—তাদের তওবা আমি গ্রহণ করব। আর আমি তওবা গ্রহণকারী, পরম দয়ালু।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  এখানে তওবার তিনটি বাস্তবমুখী স্তম্ভ লক্ষণীয়:
</p>

<ul class=\"list-disc list-inside space-y-2 text-foreground/90 my-4 pl-2 font-sans text-sm sm:text-base\">
  <li><strong class=\"font-arabic text-primary\">تَابُوا (তাবূ):</strong> আন্তরিকভাবে ভুল স্বীকার করে আল্লাহর দিকে ফিরে আসা।</li>
  <li><strong class=\"font-arabic text-primary\">أَصْلَحُوا (আসলাহূ):</strong> পূর্বে যে ক্ষতি ও বিকৃতি ঘটিয়েছিল তা নিজ আচরণে সংশোধন করা।</li>
  <li><strong class=\"font-arabic text-primary\">بَيَّنُوا (বাইয়্যানূ):</strong> সত্যকে আর চেপে না রেখে অকপটে সবার সামনে স্পষ্ট করা।</li>
</ul>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  আর এই প্রত্যাবর্তনের আকুতিকে আল্লাহ পথনির্দেশের পূর্বশর্ত বানিয়েছেন সূরা আর-রাদ ১৩:২৭-এ:
</p>

<!-- Ayah Card 13: 13:27 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আর-রাদ (১৩:২৭)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">হেদায়াতের প্রাপক • وَيَهْدِي إِلَيْهِ مَنْ أَنَابَ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    قُلْ إِنَّ اللَّهَ يُضِلُّ مَن يَشَاءُ وَيَهْدِي إِلَيْهِ مَنْ أَنَابَ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Qul innallāha yuḍillu man yashā’u wa-yahdī ilayhi man anāb.</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “বলো, নিশ্চয়ই আল্লাহ যাকে ইচ্ছা পথভ্রষ্টতায় রাখেন এবং যে ব্যক্তি তাঁর দিকে বিনীতভাবে প্রত্যাবর্তন করে (ইনাবাহ), তাকে তিনি নিজের দিকে পথ দেখান।”
  </blockquote>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  আর সমস্ত সীমালঙ্ঘন সত্ত্বেও চূড়ান্ত ক্ষমার বার্তা ঘোষিত হয়েছে সূরা আয-যুমার ৩৯:৫৩-এ:
</p>

<!-- Ayah Card 14: 39:53 -->
<div class=\"my-8 rounded-2xl border-2 border-primary/30 bg-card p-6 sm:p-8 shadow-xs space-y-4\">
  <div class=\"flex items-center justify-between border-b border-border/70 pb-3\">
    <span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20\">
      📖 সূরা আয-যুমার (৩৯:৫৩)
    </span>
    <span class=\"text-xs text-muted-foreground font-mono\">রহমতের ডাক • لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ</span>
  </div>

  <p class=\"text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2\" dir=\"rtl\">
    قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ ۝
  </p>

  <div class=\"p-3.5 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm font-sans text-muted-foreground\">
    <strong class=\"text-foreground\">উচ্চারণ:</strong> <em>Qul yā ‘ibādiyal-ladhīna asrafū ‘alā anfusihim lā taqnaṭū mir-raḥmatillāh. Innallāha yaghfirudh-dhunūba jamī‘ā...</em>
  </div>

  <blockquote class=\"p-4 rounded-xl bg-primary/5 border-l-4 border-primary text-sm sm:text-base font-serif text-foreground/95 font-medium leading-relaxed\">
    <strong>অনুবাদ:</strong> “বলুন, ‘হে আমার সেই বান্দারা যারা নিজেদের বিরুদ্ধে সীমালঙ্ঘন করেছ! তোমরা আল্লাহর রহমত থেকে কখনো নিরাশ হয়ো না। নিশ্চয়ই আল্লাহ সমস্ত পাপ ক্ষমা করে দেন। নিশ্চয়ই তিনিই ক্ষমাশীল, পরম দয়ালু’।”
  </blockquote>
</div>

<!-- ==================== SECTION 12: CONCLUSION ==================== -->
<div class=\"mt-12 mb-6 border-b border-border pb-4\">
  <h2 class=\"text-xl sm:text-2xl font-bold font-sans text-foreground flex items-center gap-2\">
    <span class=\"inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold\">১২</span>
    উপসংহার: ঐশী প্রজ্ঞা ও মানুষের স্বাধীন দায়
  </h2>
</div>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  কুরআনের সামগ্রিক ভাষাতাত্ত্বিক ও প্রাসঙ্গিক পর্যালোচনা থেকে একটি পরম সত্য সুস্পষ্ট হয়ে ওঠে: <strong>“অন্তরে মোহর লাগানো” কোনো অন্যায় বা অযৌক্তিক পূর্বনির্ধারিত দৈব চাপ নয়।</strong>
</p>

<p class=\"text-base sm:text-lg leading-relaxed text-foreground/90 my-4\">
  বরং এটি সত্যের এক অমোঘ প্রাকৃতিক ও মহাজাগতিক আইন। একজন মানুষ যখন চোখ থাকতেও বারবার চোখ বন্ধ করে থাকে, তখন একপর্যায়ে তার চোখের জ্যোতি লোপ পায়। একজন মানুষ যখন কান থাকতেও বধিরের ভান করে, তখন তার শ্রবণে অবক্ষয় ঘটে। একইভাবে, মানুষ যখন সুস্পষ্ট সত্য জানার পরও অহংকারবশত নিজের কুপ্রবৃত্তি ও ঔদ্ধত্যকে লালন করে এবং সত্যকে ঢেকে রাখে (কুফর), তখন মহাজাগতিক নিয়মে তার অন্তরের সত্যান্বেষার দ্বার চিরতরে সিলগালা হয়ে যায়।
</p>

<!-- Key Takeaway Callout Card -->
<div class=\"my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-background border-2 border-primary/20 shadow-sm space-y-4\">
  <h4 class=\"font-sans font-bold text-base sm:text-lg text-foreground flex items-center gap-2\">
    <span class=\"text-primary text-xl\">✨</span> গবেষণার মূল সারসংক্ষেপ (Key Findings)
  </h4>
  <ul class=\"space-y-2.5 text-sm sm:text-base text-foreground/90 font-sans list-none pl-0\">
    <li class=\"flex items-start gap-2.5\">
      <span class=\"text-primary font-bold mt-0.5\">✓</span>
      <span><strong>মোহর প্রারম্ভিক নয়, অন্তিম পরিণতি:</strong> মানুষ জন্মগতভাবে মোহর নিয়ে জন্মায় না; বরং অব্যাহত অঙ্গীকার ভঙ্গ ও সত্য প্রত্যাখ্যানের পরেই মোহর আসে (৪:১৫৫)।</span>
    </li>
    <li class=\"flex items-start gap-2.5\">
      <span class=\"text-primary font-bold mt-0.5\">✓</span>
      <span><strong>কুফর অজ্ঞতা নয়, সত্য গোপনের অহংকার:</strong> জেনে-বুঝে নিশ্চিত প্রত্যয় থাকার পরও জুলুম ও শ্রেষ্ঠত্বের দম্ভে সত্য প্রত্যাখ্যান করাই কুফর (২৭:১৪)।</span>
    </li>
    <li class=\"flex items-start gap-2.5\">
      <span class=\"text-primary font-bold mt-0.5\">✓</span>
      <span><strong>আল্লাহ জুলুম করেন না:</strong> আল্লাহ কোনো মানুষের ওপর অণুপরিমাণও জুলুম করেন না; মানুষ নিজেই নিজ সত্তার ওপর অবিচার করে মোহরের ক্ষেত্র তৈরি করে (১০:৪৪)।</span>
    </li>
    <li class=\"flex items-start gap-2.5\">
      <span class=\"text-primary font-bold mt-0.5\">✓</span>
      <span><strong>প্রত্যাবর্তনই মুক্তির চাবিকাঠি:</strong> যতদিন নিশ্বাস ও অনুতাপের সুযোগ আছে, তওবা, সংশোধন ও সত্য স্পষ্ট করার মাধ্যমে আল্লাহর অসীম রহমতের ছায়াতলে ফিরে আসা সম্ভব (২:১৬০, ৩৯:৫৩)।</span>
    </li>
  </ul>
</div>

</div>`;

async function run() {
  console.log('🚀 Adding article:', ARTICLE_SLUG);

  // 1. Update staticArticlesMeta.ts
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  const metaItem = {
    id: ARTICLE_ID,
    slug: ARTICLE_SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: CREATED_AT,
    updated_at: PUBLISHED_AT,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH]
  };

  const metaMarker = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
  if (!metaContent.includes(ARTICLE_SLUG)) {
    const metaInsertPos = metaContent.indexOf(metaMarker);
    if (metaInsertPos === -1) {
      throw new Error('STATIC_ARTICLES_META marker not found in staticArticlesMeta.ts');
    }
    const metaIndent = '\n' + JSON.stringify(metaItem, null, 2) + ',\n';
    metaContent = metaContent.slice(0, metaInsertPos + metaMarker.length) + metaIndent + metaContent.slice(metaInsertPos + metaMarker.length);
    fs.writeFileSync(metaPath, metaContent, 'utf8');
    console.log('✅ Updated staticArticlesMeta.ts with new article metadata');
  } else {
    console.log('ℹ️ Article already in staticArticlesMeta.ts');
  }

  // 2. Update staticArticlesData.ts
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  const dataItem = {
    id: ARTICLE_ID,
    slug: ARTICLE_SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    content_bn: CONTENT_BN,
    content_en: null,
    cover_image_url: null,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: CREATED_AT,
    updated_at: PUBLISHED_AT,
    tags: TAGS,
    author_id: AUTHOR.id,
    category_id: CATEGORY_QURANIC.id,
    category_ids: [CATEGORY_QURANIC.id, CATEGORY_RESEARCH.id],
    author: AUTHOR,
    category: CATEGORY_QURANIC,
    categories: [CATEGORY_QURANIC, CATEGORY_RESEARCH]
  };

  const dataMarker = 'export const STATIC_ARTICLES: StaticArticleData[] = [';
  const dataMarkerAlt = 'export const STATIC_ARTICLES: StaticArticle[] = [';
  const actualMarker = dataContent.includes(dataMarker) ? dataMarker : (dataContent.includes(dataMarkerAlt) ? dataMarkerAlt : null);

  if (!dataContent.includes(ARTICLE_SLUG)) {
    if (!actualMarker) {
      throw new Error('STATIC_ARTICLES marker not found in staticArticlesData.ts');
    }
    const dataInsertPos = dataContent.indexOf(actualMarker);
    const dataIndent = '\n' + JSON.stringify(dataItem, null, 2) + ',\n';
    dataContent = dataContent.slice(0, dataInsertPos + actualMarker.length) + dataIndent + dataContent.slice(dataInsertPos + actualMarker.length);
    fs.writeFileSync(dataPath, dataContent, 'utf8');
    console.log('✅ Updated staticArticlesData.ts with new full rich text article');
  } else {
    console.log('ℹ️ Article already in staticArticlesData.ts');
  }

  // 3. Update articleTopics.ts keyword if needed
  const topicsPath = path.resolve('src/lib/articleTopics.ts');
  let topicsContent = fs.readFileSync(topicsPath, 'utf8');
  if (!topicsContent.includes('অন্তরে মোহর')) {
    // Add "অন্তরে মোহর", "মোহর" to intellect-free-will subtopic
    topicsContent = topicsContent.replace(
      'keywords: ["আকল ও বিবেক", "ঈমান ও ইচ্ছা", "চিন্তা ও গবেষণা", "স্বাধীন চেতনা", "মনস্তাত্ত্বিক"]',
      'keywords: ["আকল ও বিবেক", "ঈমান ও ইচ্ছা", "চিন্তা ও গবেষণা", "স্বাধীন চেতনা", "মনস্তাত্ত্বিক", "অন্তরে মোহর", "মোহর", "খাতামাল্লাহ", "কলব"]'
    );
    topicsContent = topicsContent.replace(
      'keywords: [\n      "৪:৮২", "লজিক্যাল কনসিস্টেন্সি", "আকল ও বিবেক"',
      'keywords: [\n      "৪:৮২", "লজিক্যাল কনসিস্টেন্সি", "আকল ও বিবেক", "অন্তরে মোহর", "মোহর", "খাতামাল্লাহ"'
    );
    fs.writeFileSync(topicsPath, topicsContent, 'utf8');
    console.log('✅ Updated articleTopics.ts with thematic keywords');
  }

  console.log('🎉 Done inserting article!');
}

run().catch((err) => {
  console.error('❌ Error:', err);
  process.exit(1);
});

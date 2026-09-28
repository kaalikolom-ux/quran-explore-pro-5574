import fs from 'fs';
import path from 'path';

const ARTICLE_ID = "df1ed0cc-aad5-4616-84a0-a7ff66408e2b";
const SLUG = "where-is-allah-why-suffering-why-islam";
const AUTHOR_ID = "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1"; // আলম এম.
const CATEGORY_QURANIC_ID = "9397b0e6-f196-47a1-80bd-fdfc98f82015"; // কুরআনিক
const CATEGORY_RESEARCH_ID = "e5a19d08-41fb-489d-905e-88c9f52a71b2"; // গবেষণা

const TITLE_BN = "আল্লাহ কোথায়, পৃথিবীতে এত কষ্ট কেন, আর ইসলাম কেন?";
const TITLE_EN = "Where is Allah, Why is There Suffering in the World, and Why Islam? A Quranic & Rational Inquiry";

const EXCERPT_BN = "ইসলাম গ্রহণের পূর্বে একজন জিজ্ঞাসুর তিনটি মৌলিক প্রশ্ন: আল্লাহ কোথায় ও তাঁকে দেখা যায় না কেন? পরম দয়ালু আল্লাহর পৃথিবীতে এত দুঃখ-কষ্ট কেন? এবং এত ধর্মের ভিড়ে ইসলাম কেন? বাহ্যিক কোনো মতবাদ নয়, সরাসরি কুরআনের নিজস্ব ভাষা, শব্দমূল ও যৌক্তিক অবৈপরীত্যের আলোকে এক গভীর অনুসন্ধান।";
const EXCERPT_EN = "Three foundational inquiries raised before embracing Islam: Where is Allah and why can't He be seen? Why is there suffering and injustice if Allah is all-merciful? And why choose Islam among countless religions? An exhaustive, coherent examination through the Quran’s own linguistic, root-level, and rational framework.";

const PUBLISHED_AT = "2026-09-28T23:10:00.000Z";

const CONTENT_BN = `<!-- Lead Intro Subtitle & Core Questions -->
<div class="my-6">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
    <span>🧭 ৩টি মৌলিক প্রশ্ন ও কুরআনিক অনুসন্ধান</span>
  </div>
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    ইসলাম গ্রহণের আগে একজন সত্যানুসন্ধানী ব্যক্তি তিনটি গভীর মৌলিক প্রশ্ন তুলেছিলেন:<br/>
    <span class="block mt-2 text-sm sm:text-base text-foreground/85 font-normal">
      ১. আল্লাহ যদি সত্যিই থাকেন, তাহলে তিনি কোথায়? তাঁকে দেখা যায় না কেন? তিনি আমাদের কাছ থেকে নিজেকে আড়াল করে রেখেছেন কেন?<br/>
      ২. আল্লাহ যদি সর্বশক্তিমান ও পরম দয়ালু হন, তাহলে পৃথিবীতে এত দুঃখ-কষ্ট কেন? নিরপরাধ মানুষ ও নিষ্পাপ শিশুরা কেন নিপীড়ন ও রোগের শিকার হয়?<br/>
      ৩. পৃথিবীতে হাজার হাজার ধর্মের ভিড়ে কীভাবে জানা যাবে যে ইসলামই সত্য? কেন অন্য কোনো ধর্মের পরিবর্তে ইসলামকে গ্রহণ করা হবে?
    </span>
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  এই তিনটি প্রশ্নের উত্তর খুঁজতে হলে বাইরের কোনো মতবাদ বা মানুষের মনগড়া দর্শন দিয়ে কুরআনকে ব্যাখ্যা না করে <strong>কুরআনের নিজস্ব ভাষা, শব্দমূল, প্রসঙ্গ এবং অভ্যন্তরীণ অবৈপরীত্যের (তাদাব্বুর)</strong> দিকে তাকাতে হবে।
</p>

<!-- 3 Question Cards Overview -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
  <div class="p-4 rounded-2xl border border-primary/20 bg-card shadow-xs">
    <div class="text-xs font-bold text-primary mb-1">প্রশ্ন ১: অস্তিত্ব ও দর্শন</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">আল্লাহ কোথায়? তাঁকে চোখে দেখা যায় না কেন? তিনি স্থানিক সত্তা নন কেন?</p>
  </div>
  <div class="p-4 rounded-2xl border border-primary/20 bg-card shadow-xs">
    <div class="text-xs font-bold text-primary mb-1">প্রশ্ন ২: দুর্ভোগ ও ইনসাফ</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">দয়ালু আল্লাহর সৃষ্টিতে এত দুঃখ-কষ্ট কেন? শিশুর রোগ ও নিরপরাধের কষ্ট কেন?</p>
  </div>
  <div class="p-4 rounded-2xl border border-primary/20 bg-card shadow-xs">
    <div class="text-xs font-bold text-primary mb-1">প্রশ্ন ৩: সত্যের মানদণ্ড</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">হাজারো ধর্মের মাঝে ইসলাম কেন? সত্য কি সংখ্যায় নাকি অকাট্য প্রমাণের ভিত্তিতে?</p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- PART 1 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">১</span>
  প্রথম প্রশ্ন: আল্লাহ কোথায়? তাঁকে দেখা যায় না কেন?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  প্রথমেই একটি মৌলিক বিষয় পরিষ্কার করা দরকার: <strong>কুরআন আল্লাহকে সৃষ্টিজগতের কোনো বস্তু, সসীম আকৃতি বা স্থানিক সত্তা হিসেবে উপস্থাপন করে না।</strong> মূসা (আ.) যখন আল্লাহকে দেখার আকাঙ্ক্ষা প্রকাশ করেছিলেন, তখন কুরআনে সেই পরম সত্যটি উন্মোচিত হয়:
</p>

<!-- Ayah 7:143 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-আ‘রাফ (৭:১৪৩)
    </span>
    <span class="text-xs text-muted-foreground font-mono">লান তারানী — চাক্ষুষ দর্শনের সীমানা</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    وَلَمَّا جَآءَ مُوسَىٰ لِمِيقَٰتِنَا وَكَلَّمَهُۥ رَبُّهُۥ قَالَ رَبِّ أَرِنِيٓ أَنظُرۡ إِلَيۡكَ ۚ قَالَ لَن تَرَىٰنِي وَلَٰكِنِ ٱنظُرۡ إِلَى ٱلۡجَبَلِ فَإِنِ ٱسۡتَقَرَّ مَكَانَهُۥ فَسَوۡفَ تَرَىٰنِي ۚ فَلَمَّا تَجَلَّىٰ رَبُّهُۥ لِلۡجَبَلِ جَعَلَهُۥ دَكࣰّا وَخَرَّ مُوسَىٰ صَعِقࣰا ۚ فَلَمَّآ أَفَاقَ قَالَ سُبۡحَٰنَكَ تُبۡتُ إِلَيۡكَ وَأَنَا۠ أَوَّلُ ٱلۡمُؤۡمِنِينَ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Wa lammā jā’a Mūsā limīqātinā wa kallamahu rabbuhū qāla rabbi arinī anẓur ilayka, qāla lan tarānī wa lākin unẓur ilal-jabali fa-inistaqarra makānahū fa-sawfa tarānī, fa-lammā tajallā rabbuhū lil-jabali ja‘alahū dakkan wa kharra Mūsā ṣa‘iqā, fa-lammā afāqa qāla subḥānaka tubtu ilayka wa anā awwalul-mu’minīn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “যখন মূসা আমাদের নির্ধারিত সময়ে উপস্থিত হলো এবং তার রব তার সঙ্গে কথা বললেন, তখন সে বলল, ‘হে আমার রব, আমাকে দেখান, আমি আপনার দিকে তাকাব।’ তিনি বললেন, ‘তুমি আমাকে দেখতে পারবে না। তবে পাহাড়ের দিকে তাকাও; যদি তা নিজ স্থানে স্থির থাকে, তাহলে তুমি আমাকে দেখতে পারবে।’ অতঃপর তার রব যখন পাহাড়ের ওপর তাজাল্লি করলেন, তখন সেটিকে চূর্ণ করে দিলেন এবং মূসা অচেতন হয়ে পড়ল। পরে যখন তার চেতনা ফিরে এলো, সে বলল, ‘আপনি পবিত্র। আমি আপনার কাছে প্রত্যাবর্তন করলাম এবং আমি মুমিনদের মধ্যে প্রথম।’”
  </div>
</div>

<!-- Grammatical Callout: Lan Tarani -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20">
  <div class="flex items-center gap-2 font-bold text-primary mb-2 text-sm sm:text-base">
    <span>🔍 ভাষাতাত্ত্বিক বিশ্লেষণ: لَن تَرَانِي — Lan Tarānī</span>
  </div>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    এখানে সবচেয়ে গুরুত্বপূর্ণ বাক্যটি হলো <strong>لَن تَرَانِي (তুমি আমাকে দেখতে পারবে না)</strong>। আরবি ব্যাকরণে <strong>لَن (lan)</strong> ভবিষ্যৎ ক্রিয়াকে চিরতরে বা দ্ব্যর্থহীনভাবে নাকচ করে। আয়াতটিতে “শুধু দুনিয়ায়” বা “এই পার্থিব অবস্থায়” এমন কোনো সংকীর্ণ সীমাবদ্ধতা জুড়ে দেওয়া হয়নি। সৃষ্ট সত্তা এবং মহান স্রষ্টার প্রকাশের মধ্যে এটি এক মৌলিক অস্তিত্বগত পার্থক্য।
  </p>
</div>

<!-- Sub-section: Mountain breakdown -->
<h3 class="text-lg sm:text-xl font-bold font-serif text-foreground tracking-tight mt-6 mb-3">
  পাহাড়ের ঘটনাটি কী দেখায়?
</h3>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">পাহাড়ের ওপর তাজাল্লি ও চূর্ণ হওয়া</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      আল্লাহ যখন পাহাড়ের ওপর তাজাল্লি করলেন (تَجَلَّىٰ رَبُّهُۥ لِلۡجَبَلِ), তখন সুদৃঢ় পর্বত চূর্ণ-বিচূর্ণ হয়ে গেল (جَعَلَهُۥ دَكࣰّা) এবং মূসা (আ.) জ্ঞান হারিয়ে পড়ে গেলেন (وَخَرَّ مُوسَىٰ صَعِقࣰا)।
    </p>
  </div>
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">অস্তিত্বের রূপগত অসমতা</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
      এটি কেবল চোখের দৃষ্টিশক্তির সীমাবদ্ধতা নয়; বরং সৃষ্টজগতের সসীম কোনো মাধ্যম পরম অসীম সত্তার প্রত্যক্ষ প্রকাশ ধারণ করতে সম্পূর্ণ অক্ষম।
    </p>
  </div>
</div>

<!-- Verse 6:103 Card -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-semibold text-primary">📖 সূরা আল-আন‘আম (৬:১০৩)</span>
    <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-mono">দ-র-ক (د ر ك)</span>
  </div>
  <p class="text-right font-arabic text-xl text-foreground leading-loose py-1" dir="rtl">
    لَّا تُدۡرِكُهُ ٱلۡأَبۡصَٰرُ وَهُوَ يُدۡرِكُ ٱلۡأَبۡصَٰرَ ۖ وَهُوَ ٱللَّطِيفُ ٱلۡخَبِيرُ
  </p>
  <p class="text-xs font-mono text-muted-foreground italic mt-1">
    Lā tudrikuhul-abṣāru wa huwa yudrikul-abṣāra wa huwal-laṭīful-khabīr.
  </p>
  <p class="text-sm font-serif text-foreground/90 mt-3 pt-3 border-t border-border/50 leading-relaxed">
    <strong>অর্থ:</strong> “দৃষ্টিসমূহ তাঁকে উপলব্ধিতে ধারণ করতে পারে না; অথচ তিনি দৃষ্টিসমূহকে উপলব্ধিতে ধারণ করেন।”
  </p>
  <p class="text-xs font-serif text-muted-foreground mt-2">
    এখানে <strong>تُدْرِكُ (tudrik)</strong> এসেছে <strong>د ر ك (দা-রা-কা)</strong> মূল থেকে, যার অর্থ পরিবেষ্টন করা, নাগাল পাওয়া, ধারণ করা। দৃষ্টি তাঁকে ধারণ করতে পারে না।
  </p>
</div>

<!-- 2-Column: 42:11 & 2:115 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <!-- 42:11 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">সাদৃশ্যহীন সত্তা — সূরা আশ-শূরা (৪২:১১)</div>
      <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
        لَيۡسَ كَمِثۡلِهِۦ شَيۡءࣱ ۖ وَهُوَ ٱلسَّمِيعُ ٱلۡبَصِيرُ
      </p>
    </div>
    <div class="mt-2 pt-2 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
      “তাঁর মতো কোনো কিছুই নেই; আর তিনি সর্বশ্রোতা, সর্বদ্রষ্টা।” <strong>مِثْل (mithl)</strong> অর্থ সমতুল্য বা সদৃশ। আল্লাহ সৃষ্টির কোনো চাক্ষুষ আকৃতির মতো নন।
    </div>
  </div>

  <!-- 2:115 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">দিকহীন পরিব্যাপ্তি — সূরা আল-বাকারা (২:১১৫)</div>
      <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
        فَأَيۡنَمَا تُوَلُّوا۟ فَثَمَّ وَجۡهُ ٱللَّهِ ۚ إِنَّ ٱللَّهَ وَٰسِعٌ عَلِيمࣱ
      </p>
    </div>
    <div class="mt-2 pt-2 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
      “অতএব তোমরা যেদিকেই মুখ ফেরাও, সেখানেই আল্লাহর উপস্থিতি/অভিমুখ (ওয়াজহ)।” আল্লাহ কোনো এক কোণে বা স্থানে সীমাবদ্ধ নন।
    </div>
  </div>
</div>

<!-- 50:16 & Liqa' Allah -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-semibold text-primary">আল্লাহ নিকট, কিন্তু স্থানিক অর্থে নয় — সূরা ক্বাফ (৫০:১৬)</span>
    <span class="text-xs font-mono text-muted-foreground">أَقْرَبُ مِنْ حَبْلِ الْوَرِيدِ</span>
  </div>
  <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
    وَنَحۡنُ أَقۡرَبُ إِلَيۡهِ مِنۡ حَبۡلِ ٱلۡوَرِيدِ
  </p>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 leading-relaxed">
    “আর আমি তার গলার শিরার চেয়েও তার নিকটতর।” কারণ এর সাথে সাথেই বলা হয়েছে: <em>“তার নফস তাকে যা কুমন্ত্রণা দেয় তা আমি জানি।”</em> অর্থাৎ এটি শারীরিক বা স্থানিক নৈকট্য নয়, এটি সর্বজ্ঞ ও সর্বব্যাপী চৈতন্যিক নৈকট্য।
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/85 leading-relaxed">
    <strong>তাহলে “আল্লাহর সাক্ষাৎ” (لِقَاء ٱللَّهِ — ১৮:১১০ ও ২৯:৫) কী?</strong><br/>
    <strong>لِقَاء (liqā’)</strong> এসেছে <strong>ل ق ي (লা-কী-ইয়া)</strong> মূল থেকে, যার অর্থ কোনো বাস্তবতার সামনে উপনীত হওয়া বা মুখোমুখি হওয়া। ২৯:৫-এ এর সাথে সরাসরি যুক্ত হয়েছে <strong>أَجَلُ ٱللَّهِ (আল্লাহর নির্ধারিত সময়)</strong>। অর্থাৎ “সাক্ষাৎ” মানে চাক্ষুষ শারীরিক দর্শন নয়, বরং চূড়ান্ত বাস্তবতার মুখোমুখি হওয়া।
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- PART 2 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">২</span>
  দ্বিতীয় প্রশ্ন: আল্লাহ যদি দয়ালু হন, তাহলে এত কষ্ট কেন?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এই প্রশ্নের উত্তর পেতে প্রথমে একটি ভ্রান্ত ধারণা দূর করতে হবে: <strong>কুরআন পৃথিবীকে এমন কোনো জায়গা হিসেবে উপস্থাপন করে না যেখানে মানুষের জীবন কষ্ট, মৃত্যু বা বিপদমুক্ত কোনো অমরাবতী হবে।</strong>
</p>

<!-- 90:4 Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আল-বালাদ (৯০:৪)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কা-বা-দ (ك ب د)</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    لَقَدۡ خَلَقۡنَا ٱلۡإِنسَٰنَ فِي كَبَدٍ
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Laqad khalaqnal-insāna fī kabad.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    “নিশ্চয়ই আমি মানুষকে কষ্টের/সংগ্রামের মধ্যে সৃষ্টি করেছি।”
  </div>
  <p class="text-xs font-serif text-muted-foreground mt-2">
    <strong>كَبَد (kabad)</strong> অর্থ সংগ্রাম, কঠিন পরিস্থিতি ও দুরূহতা। পার্থিব জীবন কাঠামোগতভাবেই একটি সংগ্রামক্ষেত্র।
  </p>
</div>

<!-- Clarification on "Testing" -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-card border border-border/80 shadow-xs">
  <h3 class="text-sm sm:text-base font-bold text-primary mb-2">
    পরীক্ষা কি আল্লাহর অজানা কিছু জানার জন্য?
  </h3>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed">
    কুরআনে যখন বলা হয় <em>“যিনি মৃত্যু ও জীবন সৃষ্টি করেছেন যাতে তোমাদের পরীক্ষা করা যায়...” (৬৭:২)</em> কিংবা <em>“যতক্ষণ না আমি সংগ্রামকারীদের জেনে নিই” (৪৭:৩১)</em>—এর অর্থ এই নয় যে আল্লাহ আগে জানতেন না! আল্লাহ ভূত-ভবিষ্যতের সবকিছুই জানেন। <strong>মানুষের কর্ম মানুষের জীবনেই বাস্তবে রূপ পায় এবং সেই বাস্তব প্রকাশিত প্রমাণের ভিত্তিতেই ন্যায়সংগত জবাবদিহিতা ও প্রতিদান প্রতিষ্ঠিত হয়।</strong>
  </p>
</div>

<!-- 2-Column: Human Corruption vs Natural Hardship -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <!-- 30:41 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">মানুষের নিজের হাতের অর্জন — সূরা আর-রূম (৩০:৪১)</div>
      <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
        ظَهَرَ ٱلۡفَسَادُ فِي ٱلۡبَرِّ وَٱلۡبَحۡرِ بِمَا كَسَبَتۡ أَيۡدِي ٱلنَّاسِ
      </p>
    </div>
    <div class="mt-2 pt-2 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
      “স্থল ও সমুদ্রে বিপর্যয় (আল-ফাসাদ) প্রকাশ পেয়েছে মানুষের হাতের অর্জনের কারণে।” যুদ্ধ, ক্ষুধা, দারিদ্র্য ও পরিবেশ দূষণের বহু দুর্ভোগ মানুষের অন্যায় শাসন ও লোভের ফল।
    </div>
  </div>

  <!-- 2:155 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs flex flex-col justify-between">
    <div>
      <div class="text-xs font-semibold text-primary mb-1.5">ঘাটতি ও ধৈর্য — সূরা আল-বাকারা (২:১৫৫)</div>
      <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
        وَلَنَبۡلُوَنَّكُم بِشَيۡءࣲ مِّنَ ٱلۡخَوۡفِ وَٱلۡجُوعِ وَنَقۡصࣲ مِّنَ ٱلۡأَمۡوَٰلِ...
      </p>
    </div>
    <div class="mt-2 pt-2 border-t border-border/50 text-xs sm:text-sm font-serif text-foreground/90">
      “তোমাদের জীবনে অবশ্যই ভয়, ক্ষুধা এবং সম্পদ ও জীবনের কিছু ঘাটতি আসবে; আর সুসংবাদ দাও ধৈর্যশীলদের।” এটি অস্তিত্বের স্বাভাবিক নিয়মের অংশ।
    </div>
  </div>
</div>

<!-- Children and Innocents Suffering -->
<div class="my-6 rounded-2xl border border-border/80 bg-secondary/30 p-5 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
    <span class="text-xs font-semibold text-primary">শিশুর কষ্ট কি কোনো পাপের শাস্তি? — সূরা আল-আন‘আম (৬:১৬৪)</span>
    <span class="text-xs font-mono text-muted-foreground">وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ</span>
  </div>
  <p class="text-right font-arabic text-lg text-foreground leading-relaxed py-1" dir="rtl">
    وَلَا تَكۡسِبُ كُلُّ نَفۡسٍ إِلَّا عَلَيۡهَا ۚ وَلَا تَزِرُ وَازِرَةࣱ وِزۡرَ أُخۡرَىٰ
  </p>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 leading-relaxed">
    “প্রত্যেক নফস যা অর্জন করে, তা তারই ওপর বর্তায়; আর কোনো ভারবহনকারী অন্যের পাপের ভার বহন করবে না।”<br/>
    <strong>সিদ্ধান্ত:</strong> কোনো শিশুর রোগ বা কষ্টকে তার নিজের বা পূর্বপুরুষের পাপের ফল বলা কুরআনের ন্যায়নীতির সাথে সরাসরি সাংঘর্ষিক।
  </p>
</div>

<!-- Ultimate Justice Callout: 23:115 & 18:49 -->
<div class="my-6 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20">
  <div class="text-sm font-bold text-primary mb-2">তাহলে নিরপরাধ মানুষের কষ্টের পূর্ণ ন্যায়বিচার কোথায়?</div>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 leading-relaxed mb-2">
    যদি এই ক্ষণস্থায়ী পার্থিব জীবনই সবকিছুর সমাপ্তি হতো, তবে বহু অন্যায়ের কোনো বিচার থাকত না। কিন্তু কুরআন ঘোষণা করে:
  </p>
  <blockquote class="text-xs sm:text-sm font-serif text-foreground/85 italic border-l-2 border-primary/50 pl-3 py-1">
    “তোমরা কি মনে করেছিলে যে আমি তোমাদেরকে অনর্থক (عَبَثًا) সৃষ্টি করেছি এবং তোমাদেরকে আমার দিকে ফিরিয়ে আনা হবে না?” (২৩:১১৫)<br/>
    “তারা যা করেছে তা উপস্থিত পাবে; আর তোমার রব কারও প্রতি সামান্য জুলুমও করেন না।” (১৮:৪৯)
  </blockquote>
  <p class="text-xs sm:text-sm font-serif text-foreground/90 mt-2 font-medium">
    কোনো ত্যাগ, কোনো নিরপরাধের কষ্ট এবং কোনো ক্ষুদ্র সৎকর্মও হারিয়ে যায় না। পার্থিব জীবন কেবলই প্রথম অধ্যায়; চূড়ান্ত ইনসাফ অনন্ত পরকালে প্রতিষ্ঠিত।
  </p>
</div>

<hr class="my-8 border-border/60" />

<!-- PART 3 -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৩</span>
  তৃতীয় প্রশ্ন: এত ধর্মের মধ্যে ইসলাম কেন?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  এখানে প্রথমেই মৌলিক সত্যটি মনে রাখতে হবে: <strong>সত্য সংখ্যাগরিষ্ঠতার বিষয় নয়।</strong> একটি জটিল গাণিতিক প্রশ্নের হাজারটি ভুল উত্তর থাকলেও সত্য উত্তর কেবল একটিই হতে পারে। তাই মূল প্রশ্ন “কতটি ধর্ম বিদ্যমান?” তা নয়, বরং <strong>“কোন দাবির পক্ষে কী প্রমাণ রয়েছে?”</strong>
</p>

<!-- 4:82 Coherence Card -->
<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-3">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা আন-নিসা (৪:৮২)
    </span>
    <span class="text-xs text-muted-foreground font-mono">তাদাব্বুর (د ب ر)</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    أَفَلَا يَتَدَبَّرُونَ ٱلۡقُرۡءَانَ ۚ وَلَوۡ كَانَ مِنۡ عِندِ غَيۡرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخۡتِلَٰفࣰا كَثِيرࣰا
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Afalā yatadabbarūnal-qur’āna wa law kāna min ‘indi ghayrillāhi lawajadū fīhi ikhtilāfan kathīrā.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে অনেক বৈপরীত্য পেত।”
  </div>
  <p class="text-xs font-serif text-muted-foreground mt-2">
    কুরআন অন্ধ বিশ্বাসের দাবি করে না; বরং তার নিজস্ব অভ্যন্তরীণ যৌক্তিক সামঞ্জস্য যাচাইয়ের উন্মুক্ত আহ্বান জানায়।
  </p>
</div>

<!-- 2x2 Faith vs Evidence Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <!-- 2:170 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">পূর্বপুরুষের অন্ধ অনুসরণ নিষিদ্ধ — ২:১৭০</div>
    <p class="text-right font-arabic text-base text-foreground leading-relaxed py-1" dir="rtl">
      بَلۡ نَتَّبِعُ مَآ أَلۡفَيۡنَا عَلَيۡهِ ءَابَآءَنَا
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 mt-2 pt-2 border-t border-border/50">
      কোনো বিশ্বাস পারিবারিক বা সামাজিক উত্তরাধিকার হলেই সত্য হয়ে যায় না।
    </p>
  </div>

  <!-- 2:111 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">প্রমাণের দাবি (বুরহান) — ২:১১১</div>
    <p class="text-right font-arabic text-base text-foreground leading-relaxed py-1" dir="rtl">
      قُلۡ هَاتُوا۟ بُرۡهَٰنَكُمۡ إِن كُنتُمۡ صَٰدِقِينَ
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 mt-2 pt-2 border-t border-border/50">
      “বলো, তোমরা যদি সত্যবাদী হও তবে তোমাদের সুস্পষ্ট প্রমাণ উপস্থিত করো।”
    </p>
  </div>

  <!-- 6:116 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">সংখ্যাগরিষ্ঠতা সত্যের মাপকাঠি নয় — ৬:১১৬</div>
    <p class="text-right font-arabic text-base text-foreground leading-relaxed py-1" dir="rtl">
      وَإِن تُطِعۡ أَكۡثَرَ مَن فِي ٱلۡأَرۡضِ يُضِلُّوكَ عَن سَبِيلِ ٱللَّهِ
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 mt-2 pt-2 border-t border-border/50">
      “পৃথিবীর অধিকাংশ মানুষের অনুসরণ করলে তারা তোমাকে পথভ্রষ্ট করবে; তারা কেবল অনুমানের পেছনে ছোটে।”
    </p>
  </div>

  <!-- 3:190-191 -->
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">চিন্তা ও বিশ্বাসের মেলবন্ধন — ৩:১৯০</div>
    <p class="text-right font-arabic text-base text-foreground leading-relaxed py-1" dir="rtl">
      وَيَتَفَكَّرُونَ فِي خَلۡقِ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ
    </p>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 mt-2 pt-2 border-t border-border/50">
      “এবং তারা আসমান ও পৃথিবীর সৃষ্টি নিয়ে চিন্তা ও গবেষণা করে।” বিশ্বাস ও প্রজ্ঞা এখানে পরস্পরের হাত ধরে চলে।
    </p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- Synthesis Matrix -->
<div class="my-6 rounded-2xl border border-border/80 bg-card p-5 shadow-xs overflow-x-auto">
  <h3 class="text-sm sm:text-base font-bold text-foreground mb-3 flex items-center gap-2">
    <span>⚖️ তিনটি প্রশ্নের কুরআনিক সমন্বয় সারসংক্ষেপ</span>
  </h3>
  <table class="w-full text-left text-xs sm:text-sm border-collapse">
    <thead>
      <tr class="border-b border-border/70 text-muted-foreground">
        <th class="py-2.5 px-3 font-semibold">মৌলিক প্রশ্ন</th>
        <th class="py-2.5 px-3 font-semibold">কুরআনের দ্ব্যর্থহীন অবস্থান</th>
        <th class="py-2.5 px-3 font-semibold">প্রধান আয়াত ও শব্দমূল</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border/50 font-serif">
      <tr>
        <td class="py-2.5 px-3 font-medium text-foreground">১. আল্লাহ কোথায়? দেখা যায় না কেন?</td>
        <td class="py-2.5 px-3 text-foreground/90">তিনি কোনো দৃশ্যমান সসীম বস্তু নন; সৃষ্টির চোখ অসীম সত্তাকে ধারণ করতে পারে না; তিনি সর্বব্যাপী উপস্থিত ও নিকটতম।</td>
        <td class="py-2.5 px-3 text-primary font-mono">৭:১৪৩ (لَن تَرَانِي), ৬:১০৩ (د ر ك), ৪২:১১ (مِثْل), ২:১১৫, ৫০:১৬</td>
      </tr>
      <tr>
        <td class="py-2.5 px-3 font-medium text-foreground">২. পৃথিবীতে এত দুঃখ-কষ্ট কেন?</td>
        <td class="py-2.5 px-3 text-foreground/90">জীবন সংগ্রামপূর্ণ কর্মক্ষেত্র; বিপর্যয় মানুষের হাতের কামাই; নিরপরাধের কোনো আমল নষ্ট হয় না এবং পূর্ণ ইনসাফ পরকালে।</td>
        <td class="py-2.5 px-3 text-primary font-mono">৯০:৪ (ك ب د), ৩০:৪১ (ف س د), ২:১৫৫, ৬:১৬৪, ২৩:১১৫, ১৮:৪৯</td>
      </tr>
      <tr>
        <td class="py-2.5 px-3 font-medium text-foreground">৩. এত ধর্মের ভিড়ে ইসলাম কেন?</td>
        <td class="py-2.5 px-3 text-foreground/90">সত্য সংখ্যা বা উত্তরাধিকারে নয়; অকাট্য প্রমাণ (বুরহান), অভ্যন্তরীণ অবৈপরীত্য এবং অবাধ চিন্তার ভিত্তিতে সত্য নির্ধারিত হয়।</td>
        <td class="py-2.5 px-3 text-primary font-mono">৪:৮২ (د ب ر), ২:১১১ (بُرْهَان), ২:১৭০, ৬:১১৬, ৩:১৯০ (ف ك ر)</td>
      </tr>
    </tbody>
  </table>
</div>

<hr class="my-8 border-border/60" />

<!-- CONCLUSION -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">৪</span>
  তাহলে ইসলাম গ্রহণের প্রশ্নটি কোথায় এসে দাঁড়ায়?
</h2>

<div class="my-6 p-6 rounded-2xl bg-secondary/30 border border-border/80 shadow-xs">
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
    প্রশ্নের মাঝে অনেক সময় ভাষাগত চাতুর্য থাকে। সেই বিবেচনায় শেষ প্রশ্নটি “পৃথিবীতে কত ধর্ম আছে?” না হয়ে যেমন হওয়া উচিত ছিল—
  </p>
  <ul class="text-sm sm:text-base font-serif text-foreground/90 space-y-2 list-disc list-inside mb-4">
    <li><strong>কোন দাবির পক্ষে প্রমাণ (বুরহান) আছে?</strong></li>
    <li><strong>কোন বক্তব্য তার নিজের ভাষায় পরস্পর সামঞ্জস্যপূর্ণ?</strong></li>
    <li><strong>কোন গ্রন্থ মানুষকে মুক্তভাবে চিন্তা ও যাচাই করার আহ্বান জানায়?</strong></li>
    <li><strong>কোন দাবিকে পূর্বপুরুষের অন্ধ প্রথা ও সামাজিক সুবিধা থেকে আলাদা করে পরীক্ষা করা যায়?</strong></li>
  </ul>
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
    কুরআন তার নিজের সত্যতা প্রমাণের জন্য ৪টি স্পষ্ট মানদণ্ড সামনে রেখেছে:
  </p>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3 text-center">
    <div class="p-3 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">তাদাব্বুর</span>
      <span class="text-[11px] text-muted-foreground">গভীরভাবে ভাবো</span>
    </div>
    <div class="p-3 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">বুরহান</span>
      <span class="text-[11px] text-muted-foreground">প্রমাণ অনুসন্ধান</span>
    </div>
    <div class="p-3 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">যুক্তিভিত্তিক</span>
      <span class="text-[11px] text-muted-foreground">অন্ধ অনুকরণ বর্জন</span>
    </div>
    <div class="p-3 rounded-xl bg-card border border-border/60">
      <span class="block text-primary font-bold text-sm">গুণগত মান</span>
      <span class="text-[11px] text-muted-foreground">সংখ্যাগরিষ্ঠতা নয়</span>
    </div>
  </div>
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mt-4">
    অতএব কুরআনকে গ্রহণ করার প্রশ্নটি শুধু অন্ধ বিশ্বাসের প্রশ্ন নয়; এটি এক অন্তহীন জ্ঞানতাত্ত্বিক অনুসন্ধানের আহ্বান। আল্লাহকে চোখে দেখা নয়, বরং তাঁর নিদর্শন নিয়ে চিন্তা করা; পৃথিবীর কষ্টকে অর্থহীন ভাবা নয়, বরং মানুষের কর্ম ও জবাবদিহির ভারসাম্য বোঝা; আর ধর্মকে সংখ্যাগরিষ্ঠতায় নয়, বরং <strong>বুরহান</strong> ও <strong>তাদাব্বুরের</strong> আলোকে যাচাই করা।
  </p>
</div>

<!-- Closing Quranic Axiom -->
<div class="my-6 p-5 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/40 to-transparent border border-primary/30 text-center">
  <p class="text-lg sm:text-xl font-serif font-bold text-foreground mb-2">
    أَفَلَا يَتَدَبَّرُونَ ٱلْقُرۡءَانَ ۚ وَلَوۡ كَانَ مِنۡ عِندِ غَيۡرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخۡتِلَٰفࣰا كَثِيرࣰا
  </p>
  <p class="text-sm sm:text-base font-serif text-foreground/90">
    “তারা কি কুরআন নিয়ে গভীরভাবে চিন্তা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে প্রচুর বৈপরীত্য পেত।” (৪:৮২)
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-xs sm:text-sm font-serif text-primary font-semibold">
    قُلۡ هَاتُوا۟ بُرۡهَٰنَكُمۡ إِن كُنتُمۡ صَٰدِقِينَ — “বলো, তোমরা যদি সত্যবাদী হও, তবে তোমাদের অকাট্য প্রমাণ উপস্থিত করো।” (২:১১১)
  </div>
</div>`;

const CONTENT_EN = `<!-- Lead Intro Subtitle & Core Questions -->
<div class="my-6">
  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
    <span>🧭 Three Foundational Inquiries & Quranic Exposition</span>
  </div>
  <blockquote class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    Prior to embracing Islam, an earnest truth-seeker posed three profound questions:<br/>
    <span class="block mt-2 text-sm sm:text-base text-foreground/85 font-normal">
      1. If God truly exists, where is He? Why can He not be seen? Why does He conceal Himself from us?<br/>
      2. If God is omnipotent and all-merciful, why is there immense suffering in the world? Why do innocent people, poverty, disease, oppression, and children suffer?<br/>
      3. Amid thousands of religions on Earth, how can one determine that Islam is the truth? Why choose Islam over any other belief system?
    </span>
  </blockquote>
</div>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-4">
  Answering these questions demands setting aside external dogma and scrutinizing <strong>the Quran’s own vocabulary, linguistic roots, context, and internal structural harmony (Tadabbur)</strong>.
</p>

<!-- 3 Questions Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
  <div class="p-4 rounded-2xl border border-primary/20 bg-card shadow-xs">
    <div class="text-xs font-bold text-primary mb-1">Question 1: Existence & Vision</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">Where is Allah? Why cannot eyes encompass Him? Why is He non-spatial?</p>
  </div>
  <div class="p-4 rounded-2xl border border-primary/20 bg-card shadow-xs">
    <div class="text-xs font-bold text-primary mb-1">Question 2: Suffering & Justice</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">Why suffering in the creation of a Merciful God? Why infant disease and innocent pain?</p>
  </div>
  <div class="p-4 rounded-2xl border border-primary/20 bg-card shadow-xs">
    <div class="text-xs font-bold text-primary mb-1">Question 3: Criteria of Truth</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/90">Why Islam among thousands of creeds? Is truth validated by popularity or conclusive proof?</p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- PART 1 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">1</span>
  First Question: Where is Allah? Why Can He Not Be Seen?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Quran never depicts Allah as a physical object, bounded form, or spatial entity within creation. When Moses asked to see Him:
</p>

<div class="my-6 rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
    📖 Surah Al-A'raf (7:143)
  </span>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    قَالَ لَن تَرَىٰنِي وَلَٰكِنِ ٱنظُرۡ إِلَى ٱلۡجَبَلِ فَإِنِ ٱسۡتَقَرَّ مَكَانَهُۥ فَسَوۡفَ تَرَىٰنِي ۚ فَلَمَّا تَجَلَّىٰ رَبُّهُۥ لِلۡجَبَلِ جَعَلَهُۥ دَكࣰّا وَخَرَّ مُوسَىٰ صَعِقࣰا
  </p>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm font-serif text-foreground/90 leading-relaxed font-medium">
    “He said: 'You cannot see Me [Lan Tarānī], but look upon the mountain; if it remains in place, then you shall see Me.' But when his Lord manifested His glory to the mountain, He leveled it to dust, and Moses fell down unconscious.”
  </div>
</div>

<p class="text-xs sm:text-sm font-serif text-foreground/90 my-3">
  The phrase <strong>لَن تَرَانِي (Lan Tarānī)</strong> employs <em>Lan</em>, denoting absolute future negation without temporal qualifiers like "only in this world". Furthermore, Surah Al-An'am (6:103) declares: <em>“Vision perceives Him not, but He perceives all vision; and He is the Subtle, the Acquainted.”</em> The root <strong>د ر ك (Da-ra-ka)</strong> means encompassing or grasping in perception; physical sight cannot grasp an infinite Creator.
</p>

<hr class="my-8 border-border/60" />

<!-- PART 2 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">2</span>
  Second Question: If Allah is Merciful, Why is There Suffering?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  The Quran clarifies that Earth was never engineered as an effortless utopia: <em>“We have certainly created man into hardship and toil [Kabad]” (90:4)</em>.
</p>

<div class="space-y-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <strong class="text-xs font-semibold text-primary">Testing as Manifestation of Deeds (67:2, 47:31)</strong>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 mt-1">
      Testing is not for God to acquire unknown information; rather, life is the actualized domain where human deeds are objectively manifested so that moral accountability is established.
    </p>
  </div>

  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <strong class="text-xs font-semibold text-primary">Human Tyranny and Corruption (30:41)</strong>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 mt-1">
      Corruption (Al-Fasad) across land and sea has appeared by what the hands of people have earned—wars, exploitation, and ecological devastation are consequences of human arrogance.
    </p>
  </div>

  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <strong class="text-xs font-semibold text-primary">Suffering of Innocents and Children (6:164)</strong>
    <p class="text-xs sm:text-sm font-serif text-foreground/85 mt-1">
      <em>“No bearer of burdens will bear the burden of another.”</em> Attributing infant disease to personal or inherited sin contradicts divine justice.
    </p>
  </div>
</div>

<p class="text-xs sm:text-sm font-serif text-foreground/90 my-3">
  Earth is not the closing chapter. As Surah Al-Mu'minun (23:115) reminds: <em>“Did you think that We created you uselessly and that to Us you would not be returned?”</em> In the eternal realm, not a single injustice or tear is overlooked (18:49).
</p>

<hr class="my-8 border-border/60" />

<!-- PART 3 EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">3</span>
  Third Question: Why Islam Among Countless Religions?
</h2>

<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 mb-4">
  Truth is never a matter of majority consensus; out of thousands of erroneous opinions, only one mathematical reality is true. The Quran demands rigorous verification:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">Internal Coherence (4:82)</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      <em>“Had it been from other than Allah, they would surely have found within it much inconsistency.”</em>
    </p>
  </div>

  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">Demand for Proof — Burhān (2:111)</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      <em>“Say: Produce your proof if you are truthful.”</em> Religious claims require compelling evidence.
    </p>
  </div>

  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">Rejecting Blind Tradition (2:170)</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      Rejecting dogmatic conformity simply because our forebears practiced it.
    </p>
  </div>

  <div class="p-4 rounded-xl border border-border/80 bg-card shadow-xs">
    <div class="text-xs font-semibold text-primary mb-1">Popularity is Not Validity (6:116)</div>
    <p class="text-xs sm:text-sm font-serif text-foreground/85">
      <em>“If you obey most of those upon the earth, they will mislead you from the way of Allah.”</em>
    </p>
  </div>
</div>

<hr class="my-8 border-border/60" />

<!-- CONCLUSION EN -->
<h2 class="text-xl sm:text-2xl font-bold font-serif text-foreground tracking-tight mt-8 mb-4 flex items-center gap-2">
  <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-base font-bold">4</span>
  Conclusion: The Rational Mandate
</h2>

<div class="my-6 p-6 rounded-2xl bg-secondary/30 border border-border/80 shadow-xs">
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    Accepting the Quran is not an exercise in credulity; it is an invitation to lifelong intellectual investigation. We do not demand physical sight of the Infinite Creator, but reflect upon His cosmic signs; we do not deny human pain, but perceive the framework of free agency and ultimate accountability; and we evaluate faith not by majority vote, but through the luminous standards of <strong>Burhān</strong> (proof) and <strong>Tadabbur</strong> (coherence).
  </p>
</div>`;

async function main() {
  console.log("Publishing article: " + SLUG);

  // 1. Update src/lib/staticArticlesData.ts
  const dataPath = path.resolve('src/lib/staticArticlesData.ts');
  let dataContent = fs.readFileSync(dataPath, 'utf8');

  const newArticleData = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    content_bn: CONTENT_BN,
    content_en: CONTENT_EN,
    cover_image_url: null,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: ["কুরআনিক", "গবেষণা", "আল্লাহ কোথায়", "কষ্ট ও দুর্ভোগ", "কেন ইসলাম", "বুরহান", "তাদাব্বুর", "তাওহীদ", "সুন্নাতুল্লাহ", "আলম এম."],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic"
    },
    categories: [
      {
        id: CATEGORY_QURANIC_ID,
        name_bn: "কুরআনিক",
        name_en: "Quranic",
        slug: "quranic"
      },
      {
        id: CATEGORY_RESEARCH_ID,
        name_bn: "গবেষণা",
        name_en: "Research",
        slug: "research"
      }
    ]
  };

  const articleTarget = 'export const STATIC_ARTICLES: StaticArticle[] = [';
  if (!dataContent.includes(SLUG)) {
    dataContent = dataContent.replace(articleTarget, `${articleTarget}\n  ${JSON.stringify(newArticleData, null, 2)},`);
    fs.writeFileSync(dataPath, dataContent, 'utf8');
    console.log("✅ Added to src/lib/staticArticlesData.ts successfully.");
  } else {
    console.log("Article already exists in staticArticlesData.ts.");
  }

  // 2. Update src/lib/staticArticlesMeta.ts
  const metaPath = path.resolve('src/lib/staticArticlesMeta.ts');
  let metaContent = fs.readFileSync(metaPath, 'utf8');

  const newArticleMeta = {
    id: ARTICLE_ID,
    slug: SLUG,
    title_bn: TITLE_BN,
    title_en: TITLE_EN,
    excerpt_bn: EXCERPT_BN,
    excerpt_en: EXCERPT_EN,
    cover_image_url: null,
    published: true,
    published_at: PUBLISHED_AT,
    created_at: PUBLISHED_AT,
    updated_at: PUBLISHED_AT,
    author_id: AUTHOR_ID,
    category_id: CATEGORY_QURANIC_ID,
    category_ids: [CATEGORY_QURANIC_ID, CATEGORY_RESEARCH_ID],
    tags: ["কুরআনিক", "গবেষণা", "আল্লাহ কোথায়", "কষ্ট ও দুর্ভোগ", "কেন ইসলাম", "বুরহান", "তাদাব্বুর", "তাওহীদ", "সুন্নাতুল্লাহ", "আলম এম."],
    author: {
      id: AUTHOR_ID,
      name_bn: "আলম এম.",
      name_en: "Alam M",
      bio_bn: "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      bio_en: "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      image_url: "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    category: {
      id: CATEGORY_QURANIC_ID,
      name_bn: "কুরআনিক",
      name_en: "Quranic",
      slug: "quranic"
    },
    categories: [
      {
        id: CATEGORY_QURANIC_ID,
        name_bn: "কুরআনিক",
        name_en: "Quranic",
        slug: "quranic"
      },
      {
        id: CATEGORY_RESEARCH_ID,
        name_bn: "গবেষণা",
        name_en: "Research",
        slug: "research"
      }
    ]
  };

  const metaTarget = 'export const STATIC_ARTICLES_META: StaticArticleMeta[] = [';
  if (!metaContent.includes(SLUG)) {
    metaContent = metaContent.replace(metaTarget, `${metaTarget}\n  ${JSON.stringify(newArticleMeta, null, 2)},`);
    fs.writeFileSync(metaPath, metaContent, 'utf8');
    console.log("✅ Added to src/lib/staticArticlesMeta.ts successfully.");
  } else {
    console.log("Article already exists in staticArticlesMeta.ts.");
  }

  // 3. Update src/lib/allArticlesNav.ts
  const navPath = path.resolve('src/lib/allArticlesNav.ts');
  let navContent = fs.readFileSync(navPath, 'utf8');
  if (!navContent.includes(SLUG)) {
    const navItem = {
      id: ARTICLE_ID,
      slug: SLUG,
      title_bn: TITLE_BN,
      title_en: TITLE_EN
    };
    const navTarget = 'export const ALL_ARTICLES_NAV: ArticleNavItem[] = [';
    navContent = navContent.replace(navTarget, `${navTarget}\n  ${JSON.stringify(navItem, null, 2)},`);
    fs.writeFileSync(navPath, navContent, 'utf8');
    console.log("✅ Added to src/lib/allArticlesNav.ts successfully.");
  } else {
    console.log("Article already in allArticlesNav.ts.");
  }

  // 4. Create SQL migration file
  const migrationPath = path.resolve('supabase/migrations/20260928231000_insert_where_is_allah_why_suffering_article.sql');
  const sql = `-- Migration: Insert Rich Text Article: where-is-allah-why-suffering-why-islam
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
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${PUBLISHED_AT}',
  '${AUTHOR_ID}',
  '${CATEGORY_QURANIC_ID}',
  ARRAY['কুরআনিক', 'গবেষণা', 'আল্লাহ কোথায়', 'কষ্ট ও দুর্ভোগ', 'কেন ইসলাম', 'বুরহান', 'তাদাব্বুর', 'তাওহীদ', 'সুন্নাতুল্লাহ', 'আলম এম.']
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

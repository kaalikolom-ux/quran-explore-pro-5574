-- ==============================================================================
-- Migration: Insert Rich Text Article: rivers-of-paradise-khamr-and-sharab-quranic-metaphor-semantics
-- Author: আলম এম. (38aa28c8-3535-4a1b-ba06-3d1e2792a9c1)
-- Categories: কুরআনিক (9397b0e6-f196-47a1-80bd-fdfc98f82015), গবেষণা (e5a19d08-41fb-489d-905e-88c9f52a71b2)
-- ==============================================================================

INSERT INTO public.articles (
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
  '8c9d0e12-7f8a-4b9c-92d3-4e5f6a7b8c9d',
  'rivers-of-paradise-khamr-and-sharab-quranic-metaphor-semantics',
  $$জান্নাতের নহর, খামর ও শরাব: কুরআনের ভাষায় রূপক ও শব্দার্থের অনুসন্ধান$$,
  $$Rivers of Paradise, Khamr, and Sharab: Exploring Metaphor and Semantics in Quranic Language$$,
  $$কুরআনের জান্নাতের বর্ণনা, সূরা মুহাম্মদ ৪৭:১৫-এর ৪টি নহর (পানি, দুধ, খামর, মধু), এবং ‘মাছাল’, ‘খামর’, ‘শরাব’ ও ‘মাগফিরাত’ শব্দের মূলধাতুভিত্তিক গভীর ভাষাতাত্ত্বিক বিশ্লেষণ। আলম এম.-এর বিশেষ গবেষণামূলক নিবন্ধ।$$,
  $$An analytical semantic study exploring the four rivers of Paradise in Surah Muhammad 47:15, distinguishing between Khamr and Sharab, and analyzing Mathal, N-H-R, and Maghfirah through Quran-by-Quran intertextuality by Alam M.$$,
  $$<div class="space-y-6 text-foreground font-serif leading-relaxed">

<!-- Lead Intro Quote Box -->
<div class="my-6">
  <blockquote class="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-l-4 border-primary text-base sm:text-lg font-serif text-foreground font-medium leading-relaxed shadow-xs">
    “কুরআনের কোনো শব্দকে শুধু প্রচলিত অনুবাদের ওপর নির্ভর করে বোঝার চেষ্টা করলে অনেক সময় শব্দটির ভেতরের অর্থগত পরিসর আমাদের চোখের আড়ালে থেকে যায়। বিশেষ করে জান্নাত, নহর, খামর, শরাব এবং মাগফিরাত-এর মতো শব্দের ক্ষেত্রে কুরআনের নিজস্ব ব্যবহার, বাক্যগঠন এবং পারস্পরিক সম্পর্ক বিবেচনা করা জরুরি।”
  </blockquote>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-4">
  এখানে একটি অত্যন্ত তাৎপর্যপূর্ণ ও মৌলিক নীতি সামনে রাখা যায়: <strong>কুরআনের কোনো শব্দের অর্থ নির্ধারণে কেবল একটি আয়াত নয়, বরং কুরআনের বিভিন্ন স্থানে সেই শব্দ ও সংশ্লিষ্ট শব্দগুলোর পারস্পরিক ব্যবহার দেখতে হবে।</strong> কুরআন নিজেই কুরআনের শব্দভাণ্ডার ও ভাবার্থ উন্মোচনের সবচেয়ে প্রামাণ্য ও নির্ভরযোগ্য উৎস। এই গবেষণার কেন্দ্রীয় আলোচ্য বিষয় হলো <em>সূরা মুহাম্মদ (৪৭:১৫)</em>।
</p>

<!-- Central Ayah Card 47:15 -->
<div class="my-8 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 shadow-sm">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      📖 সূরা মুহাম্মদ (৪৭:১৫)
    </span>
    <span class="text-xs text-muted-foreground font-mono">কেন্দ্রীয় আয়াত • জান্নাতের দৃষ্টান্ত</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-3" dir="rtl">
    مَّثَلُ ٱلْجَنَّةِ ٱلَّتِى وُعِدَ ٱلْمُتَّقُونَ ۖ فِيهَآ أَنْهَٰرٌ مِّن مَّآءٍ غَيْرِ ءَاسِنٍ وَأَنْهَٰرٌ مِّن لَّبَنٍ لَّمْ يَتَغَيَّرْ طَعْمُهُۥ وَأَنْهَٰرٌ مِّنْ خَمْرٍ لَّذَّةٍ لِّلشَّٰرِبِينَ وَأَنْهَٰرٌ مِّنْ عَسَلٍ مُّصَفًّى ۖ وَلَهُمْ فِيهَا مِن كُلِّ ٱلثَّمَرَٰتِ وَمَغْفِرَةٌ مِّن رَّبِّهِمْ ۖ كَمَنْ هُوَ خَٰلِدٌ فِى ٱلنَّارِ وَسُقُوا۟ مَآءً حَمِيمًا فَقَطَّعَ أَمْعَآءَهُمْ ۝
  </p>
  <div class="mt-3 text-xs sm:text-sm text-muted-foreground font-mono italic leading-relaxed">
    Mathalul-jannatillatī wu‘idal-muttaqūn, fīhā anhārum mim-mā’in ghayri āsin, wa anhārum mil-labanil lam yataghayyar ṭa‘muh, wa anhārum min khamril ladhdhatil lish-shāribīn, wa anhārum min ‘asalim muṣaffā, wa lahum fīhā min kullith-thamarāti wa maghfiratum mir rabbihim, kaman huwa khālidun fin-nāri wa suqū mā’an ḥamīman faqaṭṭa‘a am‘ā’ahum.
  </div>
  <div class="mt-4 pt-4 border-t border-border/60 text-sm sm:text-base font-serif text-foreground/95 leading-relaxed">
    <strong>অনুবাদ:</strong> “মুত্তাকীদের যে জান্নাতের প্রতিশ্রুতি দেওয়া হয়েছে, তার দৃষ্টান্ত হলো: সেখানে রয়েছে এমন পানির নহরসমূহ যা কখনো দূষিত বা স্বাদহীন হয় না; এমন দুধের নহরসমূহ যার স্বাদ কখনো পরিবর্তিত হয় না; এমন খামরের (পানীয়ের) নহরসমূহ যা পানকারীদের জন্য পরম উপভোগ্য (লাযযাত); এবং পরিশোধিত স্বচ্ছ মধুর নহরসমূহ। সেখানে তাদের জন্য রয়েছে সর্বপ্রকার ফলমূল এবং তাদের প্রতিপালকের পক্ষ থেকে মাগফিরাত। (এই ব্যক্তিরা কি) তার মতো, যে আগুনে চিরস্থায়ী হবে এবং যাকে ফুটন্ত পানি পান করানো হবে, যা তার নাড়িভুঁড়ি ছিন্নভিন্ন করে দেবে?”
  </div>
</div>

<!-- Section 1: মাছাল -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  জান্নাতের বর্ণনার শুরুতেই রয়েছে ‘মাসাল’ (مَثَل)
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  আয়াতটির একদম প্রথম শব্দটি হলো <strong>مَثَلُ (মাছালু)</strong>। আরবি ভাষায় <em>مَثَل (মাছাল)</em> শব্দটি দৃষ্টান্ত, উপমা, সাদৃশ্য, রূপক উপস্থান বা মডেলের ধারণা বহন করে। ফলে আয়াতটি সরাসরি জান্নাতের কোনো নিছক বস্তুগত বা ভৌগোলিক মানচিত্রের বিবরণ দিয়ে শুরু হচ্ছে না; বরং বলা হচ্ছে <em>জান্নাতের মাছাল</em>—অর্থাৎ জান্নাতের এক অতুলনীয় দৃষ্টান্তমূলক বর্ণনা।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এটি অত্যন্ত তাৎপর্যপূর্ণ একটি পর্যবেক্ষণ। কারণ পরবর্তী বর্ণনায় আসা পানির নহর, দুধের নহর, খামরের নহর এবং মধুর নহরকে আমরা কীভাবে পাঠ করব ও অনুধাবন করব, তার সামগ্রিক পাঠপদ্ধতিতে এই প্রারম্ভিক শব্দটি এক গভীর দিগদর্শন নির্দেশ করে।
</p>

<div class="p-5 my-5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-foreground/90 text-sm sm:text-base">
  <strong>💡 সতর্ক ভাষাগত ভারসাম্য:</strong> এখান থেকে সরাসরি এমন চরম সিদ্ধান্তে উপনীত হওয়াও ঠিক হবে না যে আয়াতের প্রতিটি উপাদানই কেবল অবাস্তব রূপক এবং তার কোনো বাস্তব অস্তিত্ব নেই। বরং <em>মাছাল</em> শব্দটি অন্তত এতটুকু দ্ব্যর্থহীনভাবে নির্দেশ করে যে এটি মানুষের বোধগম্য করার জন্য এক দৃষ্টান্তমূলক উপস্থাপন। সেই দৃষ্টান্তের উপাদানগুলো কীভাবে কাজ করছে, তা কুরআনের অন্যান্য ব্যবহারের আলোকেই নির্ণয় করতে হবে।
</div>

<!-- Section 2: নহর -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  ‘নহর’ (أَنْهَارٌ) কেন এত গুরুত্বপূর্ণ?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  আয়াতে চারবার এসেছে বহুবচন শব্দ: <strong>أَنْهَارٌ (আনহার)</strong> — যার অর্থ নহরসমূহ, নদীসমূহ বা সতত প্রবাহমান জলধারা।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  মরুভূমির পরিবেশে আবদ্ধ ও স্থির পানির বিপরীতে প্রবাহমান নির্মল পানি নিঃসন্দেহে প্রাচুর্য, জীবন, নিরাপত্তা, স্থায়িত্ব এবং সহজলভ্যতার সবচেয়ে শক্তিশালী প্রতীক। কুরআনের ভাষায় নদী বা প্রবাহমান ধারা কেবল তৃষ্ণা মেটানোর সাধারণ বস্তু নয়; এটি পরম জীবন ও অফুরন্ত ঐশ্বরিক প্রাচুর্যের প্রতীক।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  সূরা মুহাম্মদ ৪৭:১৫-এর অনন্য কাঠামোটি লক্ষ্য করলে দেখা যায়, একই <em>‘আনহার’</em> ধারণার অধীনে পানি, দুধ, খামর এবং মধু—এই চারটি ভিন্ন ভিন্ন উপাদানকে একই সূত্রে গ্রন্থন করা হয়েছে। অর্থাৎ পাঠককে এমন এক মহাসমৃদ্ধির চিত্রকল্পে প্রবেশ করানো হচ্ছে যা মানুষের সকল শারীরিক ও আত্মিক চাহিদাকে তৃপ্ত করে।
</p>

<!-- Table 1: Four Rivers Analysis -->
<div class="my-8 overflow-hidden rounded-2xl border border-border shadow-xs">
  <div class="bg-muted/70 px-5 py-3.5 border-b border-border font-semibold text-sm sm:text-base text-foreground flex items-center gap-2">
    <span>🌊 জান্নাতের ৪টি নহর ও তাদের রূপক/গুণগত গভীর তাৎপর্য</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm">
      <thead>
        <tr class="border-b border-border bg-muted/40 font-medium text-muted-foreground">
          <th class="p-3 sm:p-4">উপাদান</th>
          <th class="p-3 sm:p-4">কুরআনিক শব্দবন্ধ</th>
          <th class="p-3 sm:p-4">আক্ষরিক বৈশিষ্ট্য</th>
          <th class="p-3 sm:p-4">গভীর রূপক ও আধ্যাত্মিক তাৎপর্য</th>
        </tr>
      </thead>
      <tbody class="divide-y border-border">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">১. পানি (ماء)</td>
          <td class="p-3 sm:p-4 font-arabic text-base sm:text-lg">مَّآءٍ غَيْرِ ءَاسِنٍ</td>
          <td class="p-3 sm:p-4">দূষণহীন, পচনহীন ও গন্ধহীন পানি</td>
          <td class="p-3 sm:p-4">পরম জীবন, অস্তিত্বের সতেজতা, অবিকৃত মৌলিক পরিচ্ছন্নতা ও অস্তিত্বের ধারাবাহিকতা।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">২. দুধ (لبن)</td>
          <td class="p-3 sm:p-4 font-arabic text-base sm:text-lg">لَّبَنٍ لَّمْ يَتَغَيَّرْ طَعْمُهُۥ</td>
          <td class="p-3 sm:p-4">যার স্বাদ ও মিষ্টতা কখনো নষ্ট হয় না</td>
          <td class="p-3 sm:p-4">উন্নত পুষ্টি, আদিম সুস্থতা, তৃপ্তি এবং অবিরত ও নিরাপদ শারীরিক-মানসিক সংস্থান।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">৩. খামর (خمر)</td>
          <td class="p-3 sm:p-4 font-arabic text-base sm:text-lg">خَمْرٍ لَّذَّةٍ لِّلشَّٰرِبِينَ</td>
          <td class="p-3 sm:p-4">পানকারীদের জন্য নিখাদ আনন্দ ও পরম লাযযাত</td>
          <td class="p-3 sm:p-4">আত্মার পরম উল্লাস, আনন্দের আবেশ, যাবতীয় দুশ্চিন্তা ঢেকে দেওয়া পরম প্রশান্তি (কোনো মাদকতা বা মাতলামিহীন)।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary">৪. মধু (عسل)</td>
          <td class="p-3 sm:p-4 font-arabic text-base sm:text-lg">عَسَلٍ مُّصَفًّى</td>
          <td class="p-3 sm:p-4">পরিশোধিত, খাঁটি ও গাদহীন মধু</td>
          <td class="p-3 sm:p-4">পরিপূর্ণ আরোগ্য (শিফা), পরম মাধুর্য, কল্যাণ এবং ভেজালহীন ঐশী নৈকট্যের স্বাদ।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 3: খামর -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  ‘খামর’ কি শুধু মদ?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এখানে আসে সবচেয়ে আলোচিত ও সংবেদনশীল শব্দটি: <strong>خَمْر (খামর)</strong>।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এর মূল ব্যঞ্জনধ্বনি হলো: <strong>خ – م – ر (খা-মীম-রা / খা-ম-র)</strong>। আরবি ভাষার মূল অর্থক্ষেত্রে এই ধাতুর সাথে <em>ঢেকে দেওয়া, আচ্ছাদিত করা, আবৃত করা বা আড়াল করা</em>-র ধারণা অঙ্গাঙ্গিভাবে যুক্ত।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  যেমন এই একই মূল ধাতু থেকে এসেছে <strong>خِمَار (খিমার)</strong> শব্দটি—যার মৌলিক অর্থের মধ্যে রয়েছে কোনো কিছুকে ঢেকে রাখা বা আচ্ছাদন করা (যেমন ওড়না বা মাথার আচ্ছাদন)।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এখান থেকেই একটি অতীব গুরুত্বপূর্ণ ভাষাতাত্ত্বিক প্রশ্ন তৈরি হয়: <em>কোনো বস্তুকে কি তার মূল ধাতুর সাধারণ অর্থ দিয়ে অনুবাদ করা হবে, নাকি কুরআনে সেই নির্দিষ্ট শব্দটি যে প্রায়োগিক অর্থক্ষেত্রে ব্যবহৃত হয়েছে সেটি বিবেচনা করা হবে?</em>
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  কারণ একটি ধাতুর মৌলিক বিমূর্ত অর্থ এবং তার থেকে গঠিত ব্যবহারিক শব্দের সুনির্দিষ্ট অর্থ এক জিনিস নয়। প্রাচীন আরবি ব্যবহারে <em>খামর</em> মাদকতাসৃষ্টিকারী পানীয় বোঝাতে বহুল ব্যবহৃত হতো—যেহেতু তা মানুষের সুস্থ বিচারবুদ্ধিকে “আচ্ছন্ন বা ঢেকে ফেলে”। কিন্তু শব্দটির মূলের সঙ্গে “আচ্ছাদন” বা “আবরণ”-এর গভীর ধারণাগত সম্পর্কও ভাষাতাত্ত্বিক গবেষণায় অনস্বীকার্য।
</p>

<div class="p-5 my-5 rounded-xl border border-primary/20 bg-primary/5 text-foreground/90 text-sm sm:text-base">
  <strong>📌 সারসংক্ষেপ:</strong> সুতরাং কেবল <em>“খামর = মদ”</em> বলেই আলোচনা সমাপ্ত করা যেমন চরম সরলীকরণ ও অসম্পূর্ণ, তেমনি কেবল <em>“খামর = গোপন আচ্ছন্নতা”</em> বলে তার ঐতিহাসিক আরবি ভাষাগত অর্থকে সম্পূর্ণ মুছে ফেলাও পর্যাপ্ত পাঠপ্রমাণ ছাড়া গ্রহণযোগ্য নয়। এর সঠিক উত্তর খুঁজতে আমাদের কুরআনের অভ্যন্তরীণ শব্দব্যবহার দেখতে হবে।
</div>

<!-- Section 4: শরাব ও খামর -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  ‘শরাব’ ও ‘খামর’ এক শব্দ নয়
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  গবেষণার একটি জায়গায় অত্যন্ত জরুরি সংশোধন প্রয়োজন। কুরআনে <strong>شَرَاب (শারাব)</strong> এবং <strong>خَمْر (খামর)</strong> মোটেই এক শব্দ নয়।
</p>

<ul class="list-disc list-inside space-y-2 text-base sm:text-lg text-foreground/90 pl-2 my-4">
  <li><strong>شَرَاب (শারাব):</strong> গঠিত হয়েছে ধাতু <strong>ش – ر – ب (শীন-রা-বা / শা-র-ব)</strong> থেকে। এর মূল অর্থক্ষেত্র হলো <em>পান করা</em> বা যেকোনো ধরনের <em>পানীয়</em>।</li>
  <li><strong>خَمْر (খামর):</strong> গঠিত হয়েছে ধাতু <strong>خ – م – ر (খা-মীম-রা / খা-ম-র)</strong> থেকে। এর মূল অর্থক্ষেত্র হলো <em>আচ্ছাদন করা</em> বা <em>বুদ্ধি ঢেকে দেওয়া পানীয়</em>।</li>
</ul>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এই দুটি ভিন্ন ধাতুর শব্দকে মিলিয়ে গুলিয়ে ফেলা কিংবা “সারাব” নামে মনগড়া কোনো একটি অভিন্ন ধারণা ধরে নেওয়া ভাষাগতভাবে গুরুতর বিভ্রান্তি তৈরি করে। এই পার্থক্যটি বিশেষভাবে স্পষ্ট হয়ে ওঠে যখন আমরা দেখি স্বয়ং কুরআন <em>شَرَاب (শারাব)</em> শব্দটি মৌমাছির প্রসঙ্গে প্রয়োগ করেছে।
</p>

<!-- Ayah Card 16:69 -->
<div class="my-6 rounded-2xl border border-border bg-card p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
      📖 সূরা আন-নাহল (১৬:৬৯)
    </span>
    <span class="text-xs text-muted-foreground font-mono">মৌমাছির উদর থেকে নির্গত শরাব</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    ثُمَّ كُلِى مِن كُلِّ ٱلثَّمَرَٰتِ فَٱسْلُكِى سُبُلَ رَبِّكِ ذُلُلًا ۚ يَخْرُجُ مِنۢ بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَٰنُهُۥ فِيهِ شِفَآءٌ لِّلنَّاسِ ۗ إِنَّ فِى ذَٰلِكَ لَـَٔايَةً لِّقَوْمٍ يَتَفَكَّرُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Thumma kulī min kullith-thamarāti faslukī subula rabbiki dhululā, yakhruju mim buṭūnihā sharābum mukhtalifun alwānuhū fīhi shifā’ul lin-nās, inna fī dhālika la-āyatal liqawmiy yatafakkarūn.
  </div>
  <div class="mt-3 pt-3 border-t border-border/50 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>অনুবাদ:</strong> “অতঃপর প্রত্যেক ফল থেকে আহার কর এবং তোমার রবের সহজীকৃত পথসমূহ অনুসরণ কর। তার উদরসমূহ থেকে বিভিন্ন বর্ণের একটি পানীয় (شَرَاب) বের হয়; তাতে মানুষের জন্য রয়েছে আরোগ্য। নিশ্চয়ই এতে চিন্তাশীল সম্প্রদায়ের জন্য নিদর্শন রয়েছে।”
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এখানে শব্দটি স্পষ্টতই <strong>شَرَاب (শারাব)</strong>, এটি <em>خَمْر (খামর)</em> নয়। অতএব এই আয়াত দিয়ে এটি প্রমাণ করা যায় না যে “কুরআনে শারাব মানেই শুধুই মধু”। বরং আয়াতটি আমাদের শেখায় যে <em>শারাব</em> শব্দের অর্থ সাধারণ <strong>পানীয়</strong>, যা মৌমাছি থেকে উৎপন্ন আরোগ্যকারী মধুর ক্ষেত্রেও প্রযোজ্য হতে পারে।
</p>

<!-- Other Usages of Sharab: 38:51 & 76:21 -->
<h3 class="text-lg sm:text-xl font-bold tracking-tight text-foreground mt-6 mb-3">
  শরাব শব্দের অন্যান্য কুরআনিক ব্যবহার ও ‘শারাবান তহুরান’
</h3>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <!-- 38:51 Card -->
  <div class="p-5 rounded-xl border border-border bg-card shadow-2xs flex flex-col justify-between">
    <div>
      <span class="inline-block px-2.5 py-0.5 rounded text-xs font-semibold bg-muted text-muted-foreground mb-2">
        সূরা সাদ (৩৮:৫১)
      </span>
      <p class="text-right font-arabic text-lg sm:text-xl leading-relaxed py-1" dir="rtl">
        مُتَّكِـِٔينَ فِيهَا يَدْعُونَ فِيهَا بِفَٰكِهَةٍ كَثِيرَةٍ وَشَرَابٍ ۝
      </p>
      <p class="text-xs text-muted-foreground font-mono mt-1">Muttaki’īna fīhā yad‘ūna fīhā bifākihatin kathīratiw-wa sharāb.</p>
    </div>
    <div class="mt-3 pt-2 border-t border-border/50 text-xs sm:text-sm text-foreground/90 font-serif">
      “সেখানে তারা হেলান দিয়ে বসবে এবং তারা সেখানে প্রচুর ফলমূল ও <strong>পানীয় (شَرَاب)</strong> চাইবে।”
    </div>
  </div>

  <!-- 76:21 Card -->
  <div class="p-5 rounded-xl border border-border bg-card shadow-2xs flex flex-col justify-between">
    <div>
      <span class="inline-block px-2.5 py-0.5 rounded text-xs font-semibold bg-primary/10 text-primary mb-2">
        সূরা আল-ইনসান (৭৬:২১)
      </span>
      <p class="text-right font-arabic text-lg sm:text-xl leading-relaxed py-1" dir="rtl">
        وَسَقَىٰهُمْ رَبُّهُمْ شَرَابًا طَهُورًا ۝
      </p>
      <p class="text-xs text-muted-foreground font-mono mt-1">Wa saqāhum rabbuhum sharāban ṭahūrā.</p>
    </div>
    <div class="mt-3 pt-2 border-t border-border/50 text-xs sm:text-sm text-foreground/90 font-serif">
      “এবং তাদের প্রতিপালক তাদের পান করাবেন <strong>পবিত্র ও পরিশোধিত পানীয় (شَرَابًا طَهُورًا)</strong>।”
    </div>
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  সূরা আল-ইনসানের ৭৬:২১-এ দুটি শব্দ প্রণিধানযোগ্য: <em>شَرَابًا (শারাবান = পানীয়)</em> এবং <em>طَهُورًا (তহূরান = অত্যন্ত পবিত্র ও পরিশুদ্ধ)</em>। অর্থাৎ <em>শারাব</em> শব্দটি নিজে কোনো ‘মদ’ বা মাদকতার দ্যোতনা দেয় না; এর অর্থক্ষেত্র কেবল পানীয়। নির্দিষ্ট পানীয়ের প্রকৃতি নির্ধারিত হয় তার প্রসঙ্গ ও তার সাথে যুক্ত বিশেষণ দ্বারা। তাই <em>শারাবান তহুরান</em>-কে কোনো পার্থিব মদের ধারণায় সংকুচিত করা ব্যাকরণগতভাবে একেবারেই অমূলক।
</p>

<!-- Section 5: তাহলে ৪৭:১৫-এর খামর কী? -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  তাহলে ৪৭:১৫-এর ‘খামর’ কী?
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  ৪৭:১৫ আয়াতে খামর-এর সাথে যে বিশেষণ যুক্ত হয়েছে তা লক্ষণীয়:
  <strong class="font-arabic text-lg px-1">خَمْرٍ لَّذَّةٍ لِّلشَّارِبِينَ</strong> (খামরিল লাযযাতিল লিশ-শারিবীন)।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এখানে <strong>لَذَّة (লাযযাহ)</strong> শব্দটি আনন্দ, পরম পরিতৃপ্তি, অতুলনীয় স্বাদ ও নিখাদ উপভোগের ধারণার সাথে সম্পর্কিত। আর <strong>الشَّارِبِينَ (আশ-শারিবীন)</strong> এসেছে সেই <em>শ-র-ব</em> মূল থেকে—যাদের অর্থ যারা তা পান বা গ্রহণ করে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  এখন মৌলিক প্রশ্নটি হলো: <em>কুরআন কি এই শব্দ দিয়ে পার্থিব অ্যালকোহল বোঝাচ্ছে, নাকি জান্নাতের ক্ষেত্রে শব্দটি এক বিশেষ অর্থগত রূপ ও বিশুদ্ধ তাৎপর্য ধারণ করেছে?</em>
</p>

<!-- Ayah 5:90 vs 47:15 Comparison -->
<div class="my-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 shadow-xs">
  <div class="flex items-center justify-between border-b border-destructive/20 pb-3 mb-4">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/10 text-destructive border border-destructive/20">
      ⚠️ সূরা আল-মায়িদাহ (৫:৯০)
    </span>
    <span class="text-xs text-muted-foreground font-mono">পার্থিব খামর বনাম জান্নাত</span>
  </div>
  <p class="text-right font-arabic text-xl sm:text-2xl leading-loose text-foreground py-2" dir="rtl">
    يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِنَّمَا ٱلْخَمْرُ وَٱلْمَيْسِرُ وَٱلْأَنصَابُ وَٱلْأَزْلَٰمُ رِجْسٌ مِّنْ عَمَلِ ٱلشَّيْطَٰنِ فَٱجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ ۝
  </p>
  <div class="mt-2 text-xs sm:text-sm text-muted-foreground font-mono italic">
    Yā ayyuhalladhīna āmanū innamal-khamru wal-maysiru wal-anṣābu wal-azlāmu rijsum min ‘amalish-shayṭāni fajtanibūhu la‘allakum tufliḥūn.
  </div>
  <div class="mt-3 pt-3 border-t border-destructive/20 text-sm sm:text-base font-serif text-foreground/90 leading-relaxed font-medium">
    <strong>অনুবাদ:</strong> “হে ঈমানদারগণ, নিশ্চয়ই খামর (মাদকদ্রব্য), জুয়া, পূজার বেদি এবং ভাগ্য নির্ণায়ক তীরসমূহ হচ্ছে শয়তানের নিকৃষ্ট অপবিত্র কাজ। অতএব তা পুরোপুরি বর্জন কর, যাতে তোমরা সফলকাম হতে পার।”
  </div>
</div>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  সূরা আল-মায়িদাহ ৫:৯০-এ <em>খামর</em> স্পষ্টতই এক অপবিত্র (রিজস) ও সামাজিক-আত্মিক বিপর্যয়ের কারণ, যা মানুষের সুস্থ বিচারবুদ্ধি হরণ করে। পক্ষান্তরে ৪৭:১৫-এ একই শব্দ এসেছে জান্নাতের <strong>‘মাছাল’ বা দৃষ্টান্তের</strong> অনন্য কাঠামোর ভেতরে, যেখানে তার বৈশিষ্ট্য বলা হয়েছে <em>‘লাযযাহ’ (পরম উপভোগ্য)</em>। ফলে শুধুমাত্র সাধারণ অভিধানের একটি পার্থিব অর্থ বসিয়ে দুটি ভিন্ন প্রেক্ষাপটের পাঠ সম্পন্ন করা যায় না। কুরআনের প্রসঙ্গের রূপান্তরকে গভীর গুরুত্ব দিতে হয়।
</p>

<!-- Table 2: Comparative Lexical Roots -->
<div class="my-8 overflow-hidden rounded-2xl border border-border shadow-xs">
  <div class="bg-muted/70 px-5 py-3.5 border-b border-border font-semibold text-sm sm:text-base text-foreground flex items-center gap-2">
    <span>🔍 শব্দমূল ও ভাষাতাত্ত্বিক তুলনামূলক বিশ্লেষণ</span>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse text-xs sm:text-sm">
      <thead>
        <tr class="border-b border-border bg-muted/40 font-medium text-muted-foreground">
          <th class="p-3 sm:p-4">শব্দ</th>
          <th class="p-3 sm:p-4">মূলধাতু</th>
          <th class="p-3 sm:p-4">ধাতুগত মৌলিক অর্থ</th>
          <th class="p-3 sm:p-4">কুরআনিক প্রয়োগের প্রেক্ষাপট</th>
          <th class="p-3 sm:p-4">সতর্ক ভারসাম্যপূর্ণ অর্থ</th>
        </tr>
      </thead>
      <tbody class="divide-y border-border">
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-arabic text-base">مَثَل (মাছাল)</td>
          <td class="p-3 sm:p-4 font-mono">م ث ل</td>
          <td class="p-3 sm:p-4">সাদৃশ্য, দৃষ্টান্ত, উদাহরণ, মডেল</td>
          <td class="p-3 sm:p-4">জান্নাতের অবস্থার বোধগম্য মানসিক চিত্রায়ন (৪৭:১৫)</td>
          <td class="p-3 sm:p-4">সম্পূর্ণ কল্পকাহিনীও নয়, আবার নিছক স্থূল পার্থিব মানচিত্রও নয়; বরং এক গভীর উপমামূলক চিত্র।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-arabic text-base">خَمْر (খামর)</td>
          <td class="p-3 sm:p-4 font-mono">خ م ر</td>
          <td class="p-3 sm:p-4">ঢেকে ফেলা, আচ্ছাদন, আচ্ছন্ন করা</td>
          <td class="p-3 sm:p-4">পার্থিব জীবনে অপবিত্রতা (৫:৯০); জান্নাতে লাযযাতপূর্ণ পানীয় (৪৭:১৫)</td>
          <td class="p-3 sm:p-4">পার্থিব বিকৃত মাদকতা বর্জিত; আত্মাকে পরম আনন্দে আচ্ছন্নকারী ঐশী পানীয়ের দৃষ্টান্ত।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-arabic text-base">شَرَاب (শারাব)</td>
          <td class="p-3 sm:p-4 font-mono">ش ر ب</td>
          <td class="p-3 sm:p-4">পান করা, তরল গ্রহণ করা</td>
          <td class="p-3 sm:p-4">মৌমাছির মধু (১৬:৬৯), সাধারণ পানীয় (৩৮:৫১), পবিত্র সুধা (৭৬:২১)</td>
          <td class="p-3 sm:p-4">যেকোনো স্বাস্থ্যকর পানীয়; এটি নিজে কখনো ‘মদ’ নির্দেশ করে না।</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
          <td class="p-3 sm:p-4 font-bold text-primary font-arabic text-base">مَغْفِرَة (মাগফিরাত)</td>
          <td class="p-3 sm:p-4 font-mono">غ ف ر</td>
          <td class="p-3 sm:p-4">আচ্ছাদন করা, সুরক্ষা দেওয়া, আবৃত রাখা</td>
          <td class="p-3 sm:p-4">জান্নাতবাসীদের জন্য রবের পক্ষ থেকে সুরক্ষা ও পরম অনুকম্পা (৪৭:১৫)</td>
          <td class="p-3 sm:p-4">কেবল সাধারণ ক্ষমা নয়; বরং যাবতীয় গ্লানি ঢেকে দিয়ে ঐশী নিরাপত্তার চাদরে আশ্রয় দান।</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- Section 6: মাগফিরাত -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  ‘মাগফিরাত’ও একই ধারার অংশ
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  সূরা মুহাম্মদ ৪৭:১৫-এর বর্ণনার শেষে একটি অপূর্ব শব্দ এসেছে:
  <strong class="font-arabic text-lg px-1">وَمَغْفِرَةٌ مِّن رَّبِّهِمْ</strong> (ওয়া মাগফিরাতুম মির-রব্বিহিম)।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  প্রচলিতভাবে <em>مَغْفِرَة (মাগফিরাহ)</em>-কে কেবল পাপমোচন বা সাধারণ ‘ক্ষমা’ হিসেবে অনুবাদ করা হয়। কিন্তু শব্দটির মূল ধাতু হলো: <strong>غ – ف – ر (গাইন-ফা-রা / গা-ফ-র)</strong>। এর আদি অর্থক্ষেত্রে রয়েছে <em>আচ্ছাদন করা, ঢেকে রাখা, আবৃত করা ও সুরক্ষা দান</em> (যেমন আরবরা বর্মের টুপিকে <em>মিগফার</em> বলে যা মাথাকে আঘাত থেকে ঢেকে রাখে ও সুরক্ষা দেয়)।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  তাই জান্নাতে প্রবেশ করার পর ‘মাগফিরাত’ থাকার অর্থ কেবল অতীত ভুলের মাফ নয়; বরং এটি হলো রবের পক্ষ থেকে বান্দাকে যাবতীয় গ্লানি, ত্রুটি ও ভয় থেকে চিরতরে আবৃত করে পূর্ণ ঐশী সুরক্ষার চাদরে ধারণ করা।
</p>

<!-- Section 7: কুরআনকে কুরআন দিয়ে পড়ার ৫-দফা পদ্ধতি -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  কুরআনকে কুরআন দিয়ে পড়ার ৫-দফা পদ্ধতিগত কাঠামো
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  একটি শব্দের প্রচলিত বাংলা অনুবাদ দেখে তার চূড়ান্ত অর্থ স্থির করে ফেলা কখনো কুরআনিক গবেষণার মানদণ্ড হতে পারে না। গবেষক ও সত্যান্বেষীদের জন্য একটি নিখুঁত পদ্ধতিগত ধাপ অনুসরণ করা বাঞ্ছনীয়:
</p>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-primary/20 bg-card hover:border-primary/40 transition-all shadow-2xs">
    <div class="flex items-center gap-3 mb-2">
      <span class="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">১</span>
      <h3 class="font-bold text-foreground text-base">মূলধাতু (Root) নির্ণয়</h3>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      শব্দটির মৌলিক ত্রি-ব্যঞ্জনধ্বনি মূল (Root) কী এবং আরবি অভিধানে তার আদি অর্থক্ষেত্র কী ছিল তা নিখুঁতভাবে চিহ্নিত করা।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-primary/20 bg-card hover:border-primary/40 transition-all shadow-2xs">
    <div class="flex items-center gap-3 mb-2">
      <span class="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">২</span>
      <h3 class="font-bold text-foreground text-base">রূপতাত্ত্বিক গঠন (Morphology)</h3>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      ধাতুটি কোন সিগা বা রূপে ব্যবহৃত হয়েছে (যেমন বিশেষ্য, ক্রিয়া, কর্তৃবাচক না কর্মবাচক) তা সঠিকভাবে পর্যবেক্ষণ করা।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-primary/20 bg-card hover:border-primary/40 transition-all shadow-2xs">
    <div class="flex items-center gap-3 mb-2">
      <span class="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">৩</span>
      <h3 class="font-bold text-foreground text-base">বাক্যতাত্ত্বিক অবস্থান (Syntax)</h3>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      বাক্যে শব্দটি মুবতাদা, খবর, সিফাত (বিশেষণ) নাকি হাল হিসেবে ভূমিকা পালন করছে তা নির্ধারণ করা।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-primary/20 bg-card hover:border-primary/40 transition-all shadow-2xs">
    <div class="flex items-center gap-3 mb-2">
      <span class="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">৪</span>
      <h3 class="font-bold text-foreground text-base">কুরআনের অভ্যন্তরীণ সিঙ্ক</h3>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      কুরআনের অন্যান্য আয়াতে শব্দটি একই বা ভিন্ন প্রসঙ্গে কীভাবে ব্যবহৃত হয়েছে তার ইন্টারটেক্সচুয়াল ম্যাপিং করা।
    </p>
  </div>

  <div class="p-5 rounded-2xl border border-primary/20 bg-card hover:border-primary/40 transition-all shadow-2xs sm:col-span-2 lg:col-span-2">
    <div class="flex items-center gap-3 mb-2">
      <span class="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">৫</span>
      <h3 class="font-bold text-foreground text-base">সামগ্রিক ভাবার্থের সামঞ্জস্য ও ভারসাম্য</h3>
    </div>
    <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
      প্রাপ্ত অর্থটি সংশ্লিষ্ট আয়াতের সার্বিক নৈতিক উদ্দেশ্য ও মহান আল্লাহর প্রজ্ঞার সাথে সামঞ্জস্যপূর্ণ কি না তা যাচাই করা।
    </p>
  </div>
</div>

<!-- Section 8: আক্ষরিকতা বনাম রূপক ও চূড়ান্ত বৈপরীত্য -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  আক্ষরিকতা বনাম রূপক: চূড়ান্ত বৈপরীত্যের শিক্ষা
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  কোনো আয়াতে <em>মাছাল (مَثَل)</em> থাকলেই তার সব শব্দকে যেমন কাল্পনিক বলে উড়িয়ে দেওয়া অনুচিত, তেমনি কোনো বস্তুগত শব্দ থাকলেই সেটিকে স্থূল পার্থিব অর্থে নামিয়ে আনাও ঠিক নয়। কুরআনের ভাষা একই সঙ্গে দৃশ্যমান উপমা, বিমূর্ত ধারণা এবং পরম নৈতিক সত্যকে চমৎকার ভারসাম্যে প্রকাশ করে।
</p>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  ৪৭:১৫ আয়াতের পরম তাৎপর্য শুধু “জান্নাতে কী কী উপাদান থাকবে” তাতে সীমাবদ্ধ নয়। বরং কুরআন এখানে দুটি বিপরীত পরিণতির চূড়ান্ত সংঘাতকে পাশাপাশি স্থাপন করেছে:
</p>

<!-- Contrast Box -->
<div class="my-6 p-6 rounded-2xl border border-border bg-gradient-to-br from-card via-muted/30 to-card shadow-xs">
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
    <div class="p-4 rounded-xl border border-primary/30 bg-primary/5">
      <div class="text-xs font-semibold text-primary uppercase tracking-wider mb-1">মুত্তাকীদের পরিণতি</div>
      <div class="text-base font-bold text-foreground mb-2">চারটি অবিকৃত ঐশী নহর ও মাগফিরাত</div>
      <p class="text-xs sm:text-sm text-muted-foreground">
        পানি, দুধ, নিষ্কলুষ উপভোগের খামর, পরিশোধিত মধু এবং রবের অনন্ত ক্ষমার পরম নিরাপত্তা।
      </p>
    </div>
    <div class="p-4 rounded-xl border border-destructive/30 bg-destructive/5">
      <div class="text-xs font-semibold text-destructive uppercase tracking-wider mb-1">জাহান্নামীদের পরিণতি</div>
      <div class="text-base font-bold text-foreground mb-2">চিরস্থায়ী আগুন ও ফুটন্ত বিষাক্ত জল</div>
      <p class="text-xs sm:text-sm text-muted-foreground">
        <span class="font-arabic text-base">وَسُقُوا۟ مَآءً حَمِيمًا فَقَطَّعَ أَمْعَآءَهُمْ</span> — “যাদের ফুটন্ত পানি পান করানো হবে, যা তাদের নাড়িভুঁড়ি ছিন্নভিন্ন করে দেবে।”
      </p>
    </div>
  </div>
</div>

<!-- Section 9: উপসংহার -->
<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-primary mt-8 mb-4 flex items-center gap-2">
  <span class="inline-block w-2.5 h-6 bg-primary rounded-full"></span>
  উপসংহার: কুরআনের শব্দভাণ্ডারের কাছে আমাদের দৃষ্টিভঙ্গি
</h2>

<p class="text-base sm:text-lg leading-relaxed text-foreground/90 my-3">
  কুরআনের ভাষাকে বুঝতে হলে প্রচলিত অনুবাদকে অন্ধভাবে মুখস্থ করার যেমন প্রয়োজন নেই, তেমনি প্রচলিত ভিত্তিকে অস্বীকার করার উদ্দেশ্যে মনগড়া কোনো আধুনিক অর্থ জোর করে চাপিয়ে দেওয়ারও কোনো সুযোগ নেই।
</p>

<ul class="space-y-2 text-base sm:text-lg text-foreground/90 pl-2 my-4">
  <li class="flex items-start gap-2">
    <span class="text-primary font-bold mt-1">✔</span>
    <span><strong>مَثَل (মাছাল):</strong> আমাদের উপমা ও বোধগম্য দৃষ্টান্তের মহত্ত্বের কথা বলে।</span>
  </li>
  <li class="flex items-start gap-2">
    <span class="text-primary font-bold mt-1">✔</span>
    <span><strong>أَنْهَار (আনহার):</strong> অফুরন্ত প্রবাহ, সতেজতা ও জীবন প্রাচুর্যের চিত্র তুলে ধরে।</span>
  </li>
  <li class="flex items-start gap-2">
    <span class="text-primary font-bold mt-1">✔</span>
    <span><strong>شَرَاب (শারাব):</strong> যেকোনো কল্যাণকর পানীয়ের সামগ্রিক ধারণা প্রকাশ করে (যেমন মৌমাছির মধু বা পবিত্র সুধা)।</span>
  </li>
  <li class="flex items-start gap-2">
    <span class="text-primary font-bold mt-1">✔</span>
    <span><strong>خَمْر (খামর):</strong> একটি অনন্য শব্দ, যার সাথে পানীয়ের বহুল প্রচলিত অর্থের পাশাপাশি <em>خ-ম-র</em> মূলের আচ্ছাদন ও পরম মানসিক প্রশান্তির সুগভীর সম্পর্ক রয়েছে।</span>
  </li>
  <li class="flex items-start gap-2">
    <span class="text-primary font-bold mt-1">✔</span>
    <span><strong>مَغْفِرَة (মাগফিরাহ):</strong> এমন এক ঐশী সুরক্ষার চাদর, যা বুঝতে এর মূল <em>غ-ফ-র</em> এবং সামগ্রিক কুরআনিক প্রয়োগ গভীর পর্যালোচনা দাবি করে।</span>
  </li>
</ul>

<!-- Final Conclusion Banner -->
<div class="my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/15 via-primary/5 to-card border border-primary/30 text-center shadow-xs">
  <h3 class="text-lg sm:text-xl font-bold text-foreground mb-3">
    কুরআনের গভীরতম গবেষণা: আয়াত দিয়ে আয়াতের উন্মোচন
  </h3>
  <p class="text-sm sm:text-base text-foreground/90 font-serif max-w-2xl mx-auto leading-relaxed">
    কুরআনের ভাষা নিয়ে সত্যিকারের গবেষণা শুরু হয় তখনই, যখন কোনো অনুবাদকে শেষ কথা না ধরে মূল শব্দ, মূলধাতু, ব্যাকরণগত কাঠামো, প্রেক্ষাপট এবং কুরআনের অভ্যন্তরীণ পারস্পরিক সাক্ষ্যকে একসঙ্গে বিচার করা হয়। একটি অনুবাদ আমাদের একটি সাময়িক প্রাথমিক ধারণা দিতে পারে, কিন্তু কুরআনের সামগ্রিক অভ্যন্তরীণ ভাষাব্যবস্থাই শব্দটির অনন্ত বিস্তার ও সত্যকে আমাদের সামনে উদ্ভাসিত করে।
  </p>
  <div class="mt-4 pt-3 border-t border-primary/20 text-xs sm:text-sm font-semibold text-primary">
    — আলম এম.
  </div>
</div>

</div>$$,
  $$An in-depth semantic and theological research study by Alam M. investigating the language of Paradise in Surah Muhammad 47:15. It analyzes the four rivers of water, milk, khamr, and honey through root etymology (Mathal, N-H-R, Kh-M-R, Sh-R-B, Gh-F-R) and Quranic intertextuality, highlighting the careful balance between metaphor and divine reality.$$,
  true,
  '2026-09-30T17:35:00.000Z',
  '2026-09-30T17:35:00.000Z',
  '2026-09-30T17:35:00.000Z',
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1',
  '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  ARRAY['কুরআনিক', 'গবেষণা', 'জান্নাত', 'খামর', 'শরাব', 'মাগফিরাত', 'ভাষাতত্ত্ব', 'শব্দার্থ', 'আলম এম.']
)
ON CONFLICT (slug) DO UPDATE SET
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  updated_at = EXCLUDED.updated_at,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags;

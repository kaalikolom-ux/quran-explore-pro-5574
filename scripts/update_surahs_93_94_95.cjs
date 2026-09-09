const fs = require('fs');
const path = require('path');

function updateSurah(surahNum, updates) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${surahNum}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let count = 0;
  data.ayahs.forEach(a => {
    if (updates[a.ayah]) {
      const u = updates[a.ayah];
      a.modern_translation_bn = u.bn;
      a.modern_translation_en = u.en;
      if (u.lexicon) a.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.core_meaning_bn = u.core_bn;
      if (u.core_en) a.core_meaning_en = u.core_en;
      if (!a.metadata) a.metadata = {};
      a.metadata.consistency_4_82 = true;
      if (u.lexicon) a.metadata.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.metadata.core_meaning_bn = u.core_bn;
      if (u.core_en) a.metadata.core_meaning_en = u.core_en;
      count++;
    }
  });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Surah ${surahNum}: successfully updated ${count} ayahs.`);
}

// ==========================================
// Surah 93: Ad-Duha (11 ayahs)
// ==========================================
const s93 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে আলোকোজ্জ্বল পূর্বাহ্ণ ও মধ্যাহ্নের প্রদীপ্ত সূর্যালোক (ওয়াদ-দুহা- - waḍ-ḍuḥā),",
    en: "By the morning brightness as solar illumination ascends (waḍ-ḍuḥā),",
    lexicon: "Root ض-ح-و (ḍ-ḥ-w): ascending morning light, radiant clarity.",
    core_bn: "শপথ সকালের উজ্জ্বল আলোর,",
    core_en: "By the morning brightness,"
  },
  2: {
    bn: "এবং সাক্ষ্য নিঝুম রজনী, যখন তা গভীর শান্ত ও নিস্তব্ধতায় স্থির হয়ে যায় (ওয়াল-লাইলি ইযা- সাজা- - wal-layli idhā sajā),",
    en: "And by the night when it settles into profound tranquility and calm stillness (wal-layli idhā sajā),",
    lexicon: "Root س-ج-و (s-j-w): quietness, serene homeostatic stillness of the nocturnal biosphere.",
    core_bn: "এবং রাতের শপথ যখন তা শান্ত ও নিঝুম হয়,",
    core_en: "And by the night when it covers with stillness,"
  },
  3: {
    bn: "তোমার প্রতিপালক তোমাকে কখনোই পরিত্যাগ করেননি এবং তিনি তোমার প্রতি অসন্তুষ্টও হননি (মা- ওয়াদ্দা‘আকা রাব্বুকা ওয়া-মা- কালা- - mā wadda‘aka rabbuka wa-mā qalā),",
    en: "Your Sustaining Lord has neither forsaken you nor is He displeased (mā wadda‘aka rabbuka wa-mā qalā),",
    lexicon: "Root و-د-ع (w-d-'): abandonment; ق-ل-ي (q-l-y): aversion; complete affirmation of uninterrupted divine care.",
    core_bn: "তোমার রব তোমাকে পরিত্যাগ করেননি এবং অসন্তুষ্ট হননি,",
    core_en: "Your Lord has not taken leave of you, nor has He detested you."
  },
  4: {
    bn: "এবং নিশ্চয়ই তোমার ভবিষ্যৎ ও পরকালীন জীবন তোমার বর্তমান প্রাথমিক অবস্থার তুলনায় অনেক বেশি উৎকৃষ্ট ও মহিমান্বিত (ওয়া-লাল-আ-খিরাতু খাইরুল লাকা মিনাল-ঊলা- - wa-lal-ākhiratu khayrul laka mina l-ūlā)।",
    en: "And indeed, what is to come in the ultimate future and Hereafter is far superior for you than the initial beginning (wa-lal-ākhiratu khayrul laka mina l-ūlā).",
    lexicon: "Root أ-خ-ر ('-kh-r): ultimate culmination; continuous upward evolutionary trajectory of divine guidance.",
    core_bn: "এবং অবশ্যই পরকাল তোমার জন্য ইহকালের চেয়ে শ্রেষ্ঠ।",
    core_en: "And the Hereafter is better for you than the first life."
  },
  5: {
    bn: "এবং অচিরেই তোমার প্রতিপালক তোমাকে এত অধিক অনুগ্রহ দান করবেন যে তুমি পরম পরিতৃপ্তিতে সন্তুষ্ট হয়ে যাবে (ওয়া-লাসাওফা ইউ‘তীকা রাব্বুকা ফাতারদা- - wa-la-sawfa yu‘ṭīka rabbuka fa-tarḍā)।",
    en: "And your Sustaining Lord shall surely bestow upon you in abundance until you are thoroughly satisfied (wa-la-sawfa yu‘ṭīka rabbuka fa-tarḍā).",
    lexicon: "Root ع-ط-و ('-ṭ-w): continuous generous endowment; ر-ض-و (r-ḍ-w): complete existential fulfillment.",
    core_bn: "এবং শীঘ্রই তোমার রব তোমাকে এমন দান করবেন যাতে তুমি সন্তুষ্ট হবে।",
    core_en: "And your Lord is going to give you, and you will be satisfied."
  },
  6: {
    bn: "তিনি কি তোমাকে পিতৃহীন নিঃসঙ্গ এতিম হিসেবে পাননি, অতঃপর তিনি তোমাকে পরম নিরাপদ আশ্রয় দান করেছিলেন (আলাম ইয়াজিদকা ইয়াতীমান ফা-আ-ওয়া- - alam yajidka yatīman fa-āwā)?",
    en: "Did He not find you an orphan and provide you with loving, secure refuge and sustenance (alam yajidka yatīman fa-āwā)?",
    lexicon: "Root أ-و-ي ('-w-y): providing protective shelter and biological refuge.",
    core_bn: "তিনি কি তোমাকে এতিম অবস্থায় পাননি, অতঃপর আশ্রয় দেননি?",
    core_en: "Did He not find you an orphan and give you refuge?"
  },
  7: {
    bn: "এবং তিনি তোমাকে সত্যের অন্বেষণে ব্যাকুল ও দিকনির্দেশনাহীন পেয়েছিলেন, অতঃপর তিনি তোমাকে নির্ভুল সত্যপথের সন্ধান দান করেছিলেন (ওয়া-ওয়াজাদাকা দা-ল্লান ফাহাদা- - wa-wajadaka ḍāllan fa-hadā),",
    en: "And He found you earnestly seeking direction, and guided you unto absolute truth (wa-wajadaka ḍāllan fa-hadā),",
    lexicon: "Root ض-ل-ل (ḍ-l-l): wandering in earnest search of ultimate truth prior to revelation; ه-د-ي (h-d-y): divine guidance.",
    core_bn: "এবং তিনি তোমাকে পথসন্ধানী পেয়েছিলেন, অতঃপর সঠিক পথ দেখিয়েছেন,",
    core_en: "And He found you lost and guided you,"
  },
  8: {
    bn: "এবং তিনি তোমাকে নিঃস্ব ও অভাবগ্রস্ত পেয়েছিলেন, অতঃপর তিনি তোমাকে স্বাবলম্বী ও অমুখাপেক্ষী করে দিয়েছেন (ওয়া-ওয়াজাদাকা ‘আ-ইলাং ফা-আগনা- - wa-wajadaka ‘ā’ilan fa-aghnā)।",
    en: "And He found you economically constrained, and enriched you with abundance and independence (wa-wajadaka ‘ā’ilan fa-aghnā).",
    lexicon: "Root ع-ي-ل ('-y-l): material poverty; غ-ن-ي (gh-n-y): sufficiency, wealth of heart and resources.",
    core_bn: "এবং তিনি তোমাকে নিঃস্ব পেয়েছিলেন, অতঃপর অভাবমুক্ত করেছেন।",
    core_en: "And He found you poor and made you self-sufficient."
  },
  9: {
    bn: "অতএব পিতা-মাতাহীন নিঃস্ব এতিমের প্রতি তুমি কখনোই কঠোরতা বা অন্যায় আধিপত্য প্রদর্শন করবে না (ফা-আম্মাল ইয়াতীমা ফালা- তাকহার - fa-ammā l-yatīma fa-lā taqhar),",
    en: "Therefore, as for the vulnerable orphan, do not oppress, subjugate, or treat with harshness (fa-ammā l-yatīma fa-lā taqhar),",
    lexicon: "Root ق-ه-ر (q-h-r): coercive domination, exploitation of the weak.",
    core_bn: "অতএব তুমি এতিমের প্রতি কঠোর আচরণ কর না,",
    core_en: "So as for the orphan, do not oppress him."
  },
  10: {
    bn: "এবং সাহায্যপ্রার্থী জ্ঞানপিপাসু ও যাচনাকারীকে কখনোই ধমক দিয়ে ফিরিয়ে দেবে না (ওয়া-আম্মাস সা-ইলা ফালা- তানহার - wa-ammā s-sā’ila fa-lā tanhar),",
    en: "And as for the petitioner seeking assistance or truth, do not chide, rebuff, or dismiss harshly (wa-ammā s-sā’ila fa-lā tanhar),",
    lexicon: "Root ن-ه-ر (n-h-r): harsh verbal repulse; universal duty to honor legitimate seekers.",
    core_bn: "এবং সাহায্যপ্রার্থী যাচককে ধমক দিও না,",
    core_en: "And as for the petitioner, do not repel him."
  },
  11: {
    bn: "এবং তোমার প্রতিপালকের দেওয়া অপার অনুগ্রহ ও নি’আমতের কথা কৃতজ্ঞতার সাথে প্রকাশ ও প্রচার করতে থাক (ওয়া-আম্মা- বিনি‘মাতি রাব্বিকা ফাহাদ্দিছ - wa-ammā bi-ni‘mati rabbika fa-ḥaddith)।",
    en: "And as for the grace and bounties of your Sustaining Lord, proclaim, share, and manifest them with active gratitude (wa-ammā bi-ni‘mati rabbika fa-ḥaddith).",
    lexicon: "Root ح-د-ث (ḥ-d-th): openly sharing and transmitting divine benevolence.",
    core_bn: "এবং তোমার রবের নিয়ামতকে প্রকাশ করতে থাক।",
    core_en: "And as for the favor of your Lord, report it."
  }
};

// ==========================================
// Surah 94: Ash-Sharh (8 ayahs)
// ==========================================
const s94 = {
  1: {
    bn: "আমি কি তোমার হৃদয় ও বক্ষদেশকে সত্যের সুদূরপ্রসারী ধারণক্ষমতায় উন্মুক্ত ও প্রশস্ত করে দেইনি (আলাম নাশরাহ লাকা সাদরাক - alam nashraḥ laka ṣadrak)?",
    en: "Have We not expanded for you your chest, elevating your cognitive and spiritual capacity (alam nashraḥ laka ṣadrak)?",
    lexicon: "Root ش-ر-ح (sh-r-ḥ): opening, expanding cognitive horizon and emotional resilience; ص-د-ر (ṣ-d-r): inner consciousness.",
    core_bn: "আমি কি তোমার বক্ষদেশকে প্রশস্ত করে দেইনি?",
    core_en: "Did We not expand for you your breast?"
  },
  2: {
    bn: "এবং আমি তোমার হতে অপসারিত করেছি তোমার সেই আত্মিক ও সামাজিক গুরুভার (ওয়া-ওয়াদা‘না- ‘আনকা উইযরাক - wa-waḍa‘nā ‘anka wizrak),",
    en: "And We removed from you the heavy, exhausting psychological burden (wa-waḍa‘nā ‘anka wizrak),",
    lexicon: "Root و-ض-ع (w-ḍ-'): lifting away weight; و-ز-ر (w-z-r): weighty responsibility and distress.",
    core_bn: "এবং তোমার থেকে সরিয়ে দিয়েছি তোমার গুরুভার,",
    core_en: "And We removed from you your burden,"
  },
  3: {
    bn: "যা তোমার মেরুদণ্ড ও পৃষ্ঠদেশকে প্রায় ভেঙে দিচ্ছিল (আল্লাযী আনকাদা যাহরাক - alladhī anqaḍa ẓahrak),",
    en: "Which was severely straining and weighing down your back (alladhī anqaḍa ẓahrak),",
    lexicon: "Root ن-ق-ض (n-q-ḍ): creaking under excessive physical and mental strain; ظ-ه-ر (ẓ-h-r): vertebral spine.",
    core_bn: "যা তোমার মেরুদণ্ডকে ঝুঁকিয়ে দিচ্ছিল,",
    core_en: "Which had weighed upon your back,"
  },
  4: {
    bn: "এবং আমি তোমার মর্যাদা ও সুখ্যাতিকে সমগ্র বিশ্বে সুউচ্চে সমুন্নত করেছি (ওয়া-রাফা‘না- লাকা যিকরাক - wa-rafa‘nā laka dhikrak)।",
    en: "And We have exalted high for you your global renown and historic remembrance (wa-rafa‘nā laka dhikrak).",
    lexicon: "Root ر-ف-ع (r-f-'): elevated ontological rank; ذ-ك-ر (dh-k-r): enduring commemoration across time and space.",
    core_bn: "এবং তোমার মর্যাদাকে সমুন্নত করেছি।",
    core_en: "And raised high for you your repute."
  },
  5: {
    bn: "অতএব নিশ্চয়ই প্রতিটি কঠিন সংকটের সাথেই অবিচ্ছেদ্যভাবে জড়িয়ে থাকে স্বস্তি ও সহজ সমাধান (ফা-ইন্না মা‘আল ‘উসরি ইউসরা- - fa-inna ma‘a l-‘usri yusrā),",
    en: "For indeed, alongside every hardship there is inevitable ease (fa-inna ma‘a l-‘usri yusrā),",
    lexicon: "Root ع-س-ر ('-s-r): difficult constraint; ي-س-ر (y-s-r): ease; physical law of homeostatic rebalancing.",
    core_bn: "নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে,",
    core_en: "For indeed, with hardship [will be] ease."
  },
  6: {
    bn: "নিঃসন্দেহে সেই কঠিন সংকটের সাথেই অবশ্যম্ভাবীভাবে সংযুক্ত থাকে পরম স্বস্তি ও মুক্তি (ইন্না মা‘আল ‘উসরি ইউসরা- - inna ma‘a l-‘usri yusrā)।",
    en: "Indeed, alongside that very hardship there is true, liberating ease (inna ma‘a l-‘usri yusrā).",
    lexicon: "Cognitive reinforcement demonstrating that relief is mathematically paired with the hardship itself.",
    core_bn: "নিঃসন্দেহে কষ্টের সাথেই স্বস্তি রয়েছে।",
    core_en: "Indeed, with hardship [will be] ease."
  },
  7: {
    bn: "অতএব যখনই তুমি একটি দায়িত্ব ও কর্ম সম্পন্ন করে অবসর পাও, তখনই পরবর্তী কল্যাণকর প্রচেষ্টায় আত্মনিয়োগ কর (ফা-ইযা- ফারাগতা ফানসাব - fa-idhā faraghta fanṣab),",
    en: "So whenever you conclude a significant mission, dedicate yourself vigorously to the next constructive endeavor (fa-idhā faraghta fanṣab),",
    lexicon: "Root ف-ر-غ (f-r-gh): concluding a phase; ن-ص-ب (n-ṣ-b): proactive, disciplined exertion without stagnation.",
    core_bn: "কাজেই যখনই অবসর পাও, তখন কঠোর সাধনায় আত্মনিয়োগ কর,",
    core_en: "So when you have finished [your duties], then stand up [for worship],"
  },
  8: {
    bn: "এবং একান্তভাবে তোমার প্রতিপালকের সান্নিধ্য ও সন্তুষ্টি লাভের প্রতিই গভীর অনুরাগী হও (ওয়া-ইলা- রাব্বিকা ফারগাব - wa-ilā rabbika farghab)।",
    en: "And unto your Sustaining Lord alone direct your wholehearted desire and ultimate longing (wa-ilā rabbika farghab).",
    lexicon: "Root ر-غ-ب (r-gh-b): single-minded devotion directed towards the Source of all existence.",
    core_bn: "এবং তোমার রবের প্রতিই গভীর অনুরাগী হও।",
    core_en: "And to your Lord direct [your] longing."
  }
};

// ==========================================
// Surah 95: At-Tin (8 ayahs)
// ==========================================
const s95 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে পুষ্টিগুণে সমৃদ্ধ ফল ‘তীন’ (ডুমুর) এবং তৈলসমৃদ্ধ বরকতময় বৃক্ষ ‘যায়তূন’ (জলপাই) (ওয়াত-তীনী ওয়ায্-যাইতূন - wat-tīni waz-zaytūn),",
    en: "By the biochemically rich fig and the nutrient-dense olive (wat-tīni waz-zaytūn),",
    lexicon: "Root ت-ي-ن (t-y-n): fig; ز-ي-ت (z-y-t): olive tree; geographic regions of prophetic revelations in the Levant.",
    core_bn: "শপথ তীন ও জলপাইয়ের,",
    core_en: "By the fig and the olive,"
  },
  2: {
    bn: "এবং শপথ সিনাই পর্বতের—যেখানে মূসাকে ঐশী ব্যবস্থা প্রদান করা হয়েছিল (ওয়া-তূরি সীনীন - wa-ṭūri sīnīn),",
    en: "And by Mount Sinai, where the divine law was entrusted unto Moses (wa-ṭūri sīnīn),",
    lexicon: "Root ط-و-ر (ṭ-w-r): sacred mountain; historic locus of prophetic legislation.",
    core_bn: "এবং সিনাই পর্বতের শপথ,",
    core_en: "And by Mount Sinai,"
  },
  3: {
    bn: "এবং শপথ মক্কার এই পরম নিরাপদ ও মর্যাদাময় অভয়ারণ্য নগরীর (ওয়া-হা-যাল বালাদিল আমীন - wa-hādhā l-baladi l-amīn),",
    en: "And by this secure, sacred sanctuary city of Mecca (wa-hādhā l-baladi l-amīn),",
    lexicon: "Root أ-م-ن ('-m-n): inviolable sanctuary of security and spiritual origin.",
    core_bn: "এবং এই নিরাপদ নগরীর শপথ,",
    core_en: "And by this secure city,"
  },
  4: {
    bn: "নিশ্চয়ই আমি মানবজাতিকে সৃষ্টি করেছি সর্বোৎকৃষ্ট শারীরিক ও মানসিক সামঞ্জস্যপূর্ণ ভারসাম্য ও অনন্য সুঠাম গঠনে (লাকাদ খালাকনাল ইনসা-না ফী আহসানি তাকবীম - laqad khalaqnā l-insāna fī aḥsani taqwīm),",
    en: "Verily, We have created the human being in the most exquisite, optimal morphological and cognitive design (laqad khalaqnā l-insāna fī aḥsani taqwīm),",
    lexicon: "Root ق-و-م (q-w-m): upright biological posture, anatomical optimization, peak cognitive potential.",
    core_bn: "নিশ্চয়ই আমি মানুষকে সৃষ্টি করেছি সুন্দরতম গঠনে,",
    core_en: "We have certainly created man in the best of stature;"
  },
  5: {
    bn: "অতঃপর নৈতিক স্খলন ও সত্যপ্রত্যাখ্যানের কারণে তাকে আমি নামিয়ে দিয়েছি নিকৃষ্টতমদের সর্বনিম্নে (ছুম্মা রাদাদনা-হু আসফালা সা-ফিলীন - thumma radadnāhu asfala sāfilīn),",
    en: "Then, upon his moral degeneration, We reduce him to the lowest of the low in entropic degradation (thumma radadnāhu asfala sāfilīn),",
    lexicon: "Root س-ف-ل (s-f-l): lowest depth, moral degradation falling below even feral animals.",
    core_bn: "অতঃপর তাকে নামিয়ে দিয়েছি হীনদের হীনতম স্তরে,",
    core_en: "Then We return him to the lowest of the low,"
  },
  6: {
    bn: "কেবল তারা ব্যতীত যারা পরম সত্যে ঈমান এনেছে এবং পরিশুদ্ধ কর্ম সম্পাদন করেছে; তাদের জন্য রয়েছে এক নিরবচ্ছিন্ন ও চিরন্তন মহাপুরস্কার (ইল্লাল্লাযীনা আ-মানূ ওয়া-‘আমিলুস সা-লিহা-তি ফালাহুম আজরুন গাইরু মামনূন - illā lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti fa-lahum ajrun ghayru mamnūn)।",
    en: "Except those who attain faith and perform righteous harmonizing deeds; for them is an uninterrupted, unceasing reward (illā lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti fa-lahum ajrun ghayru mamnūn).",
    lexicon: "Root م-ن-ن (m-n-n): perpetual flow of divine reward without diminishment.",
    core_bn: "তবে যারা ঈমান এনেছে ও সৎকাজ করেছে তারা ছাড়া; তাদের জন্য রয়েছে নিরবচ্ছিন্ন পুরস্কার।",
    core_en: "Except for those who believe and do righteous deeds, for they will have a reward uninterrupted."
  },
  7: {
    bn: "অতএব এর পর কিসে তোমাকে চূড়ান্ত কর্মফল ও বিচার দিবস সম্পর্কে অবিশ্বাসী ও অস্বীকারকারী করে তোলে (ফা-মা- ইউকায্যিবুকা বা‘দু বিদ-দীন - fa-mā yukadhdhibuka ba‘du bid-dīn)?",
    en: "What then causes you, despite this manifest design, to repudiate the ultimate Day of Moral Accountability (fa-mā yukadhdhibuka ba‘du bid-dīn)?",
    lexicon: "Logical demand for cosmic justice conforming to supreme architectural design.",
    core_bn: "কাজেই এর পর কিসে তোমাকে কর্মফল দিবস অস্বীকার করতে প্ররোচিত করে?",
    core_en: "So what yet causes you to deny the Recompense?"
  },
  8: {
    bn: "আল্লাহ কি সমস্ত বিচারক ও বিজ্ঞ মহাজ্ঞানীদের মধ্যে শ্রেষ্ঠতম বিচারক ও পরম প্রজ্ঞাময় নন (আলাইসাল্লা-হু বি-আহকামিল হা-কিমীন - a-laysa l-lāhu bi-aḥkami l-ḥākimīn)?",
    en: "Is not Allah the Supreme and Most Just of all arbiters and judges (a-laysa l-lāhu bi-aḥkami l-ḥākimīn)?",
    lexicon: "Root ح-ك-م (ḥ-k-m): ultimate wisdom and infallible justice governing the universe.",
    core_bn: "আল্লাহ কি বিচারকদের মধ্যে সর্বশ্রেষ্ঠ বিচারক নন?",
    core_en: "Is not Allah the most just of judges?"
  }
};

updateSurah(93, s93);
updateSurah(94, s94);
updateSurah(95, s95);

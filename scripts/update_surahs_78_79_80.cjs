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
// Surah 78: An-Naba (40 ayahs)
// ==========================================
const s78 = {
  1: {
    bn: "তারা কোন মহাজাগতিক ও অস্তিত্বের পরম পরিবর্তন সম্পর্কে পরস্পর জিজ্ঞাসাবাদ করছে (আম্মা ইয়াতাসা-আলূন - ‘amma yatasā’alūn)?",
    en: "About what momentous cosmic reality are they mutually inquiring among themselves (ʿamma yatasā’alūn)?",
    lexicon: "Root س-أ-ل (s-'-l): reciprocal inquiry, intellectual interrogation concerning ultimate reality.",
    core_bn: "তারা কোন মহাজাগতিক বিষয়ে পরস্পর জিজ্ঞাসাবাদ করছে?",
    core_en: "About what momentous event are they questioning one another?"
  },
  2: {
    bn: "সেই অবধারিত মহা সংবাদ ও রূপান্তরের ঘোষণা সম্পর্কে (আনিন নাবায়িল ‘আযীম - ‘ani n-naba’i l-‘aẓīm),",
    en: "About the momentous announcement of universal transition and resurrection (‘ani n-naba’i l-‘aẓīm),",
    lexicon: "Root ن-ب-أ (n-b-'): momentous verified information; ع-ظ-م ('-ẓ-m): supreme magnitude.",
    core_bn: "সেই মহাসংবাদ সম্পর্কে,",
    core_en: "Concerning the great announcement,"
  },
  3: {
    bn: "যে বিষয়ে তারা গভীর মতভেদ ও বিভ্রান্তিতে লিপ্ত রয়েছে (আল্লাযী হুম ফীহি মুখতালিফূন - alladhī hum fīhi mukhtalifūn)।",
    en: "Wherein they are in persistent divergence and ontological doubt (alladhī hum fīhi mukhtalifūn).",
    lexicon: "Root خ-ل-ف (kh-l-f): fundamental discord, divergence in conviction.",
    core_bn: "যে বিষয়ে তারা পরস্পর মতভেদ করছে।",
    core_en: "Wherein they are in disagreement."
  },
  4: {
    bn: "কখনোই নয়! তারা শীঘ্রই প্রত্যক্ষ বাস্তবতা প্রত্যক্ষ করবে এবং জানতে পারবে (কাল্লা- সাইয়া‘লামূন - kallā saya‘lamūn);",
    en: "Nay, they will soon come to comprehend the manifest truth with absolute certainty (kallā saya‘lamūn);",
    lexicon: "Root ع-ل-م ('-l-m): cognitive realization based on empirical manifestation.",
    core_bn: "কখনোই নয়, তারা শীঘ্রই জানতে পারবে;",
    core_en: "Nay, they shall soon know;"
  },
  5: {
    bn: "অতঃপর আবারও বলছি, কখনোই নয়! তারা অবশ্যম্ভাবীভাবেই তা প্রত্যক্ষ করবে (সুম্মা কাল্লা- সাইয়া‘লামূন - thumma kallā saya‘lamūn)।",
    en: "Again nay, they will unequivocally come to know through direct experience (thumma kallā saya‘lamūn).",
    lexicon: "Repetition for empirical confirmation and absolute ontological certainty.",
    core_bn: "অতঃপর কখনোই নয়, তারা অবশ্যই জানতে পারবে।",
    core_en: "Then nay, they shall soon know."
  },
  6: {
    bn: "আমি কি এই পৃথিবীকে প্রাণের বিকাশ ও স্থিতিশীলতার উপযোগী এক সুবিস্তৃত উন্মুক্ত শয্যা করিনি (আলাম নাজ‘আলিল আরদা মিহা-দা- - alam naj‘ali l-arḍa mihādā)?",
    en: "Have We not established the earth as a stabilized, habitable planetary cradle (alam naj‘ali l-arḍa mihādā)?",
    lexicon: "Root م-ه-د (m-h-d): expansive, supportive planetary bed suitable for sustaining life.",
    core_bn: "আমি কি পৃথিবীকে সুগম ও বাসযোগ্য শয্যা করিনি?",
    core_en: "Have We not made the earth a cradle for life?"
  },
  7: {
    bn: "এবং ভূত্বকীয় পর্বতমালাকে গভীর প্রোথিত কীলক ও ভারসাম্যকারী নোঙর (আওতাদা- - awtādā) করিনি?",
    en: "And the mountain ranges as deep-rooted tectonic stabilizers and isostatic pegs (awtādā)?",
    lexicon: "Root و-ت-د (w-t-d): deep-rooted peg or stake, aligning with isostatic crustal balance.",
    core_bn: "এবং পর্বতমালাকে ভূত্বকের কীলক করিনি?",
    core_en: "And the mountains as deep stabilizing pegs?"
  },
  8: {
    bn: "এবং আমি তোমাদের সৃষ্টি করেছি ভারসাম্যপূর্ণ বিপরীত ও পরিপূরক জোড়ায় জোড়ায় (ওয়া-খালাকনা-কুম আযওয়া-জা- - wa-khalaqnākum azwājā),",
    en: "And We created you in complementary binary pairs and biological sexes (wa-khalaqnākum azwājā),",
    lexicon: "Root ز-و-ج (z-w-j): dual complementary pairing, polarity across biological and physical systems.",
    core_bn: "এবং তোমাদের জোড়ায় জোড়ায় সৃষ্টি করেছি,",
    core_en: "And created you in complementary pairs,"
  },
  9: {
    bn: "এবং তোমাদের নিদ্রাকে করেছি স্নায়বিক ও শারীরবৃত্তীয় ক্লান্তি অবসানের পুনরুজ্জীবনকারী বিশ্রাম (ওয়া-জা‘আলনা- নাওমাকুম সুবা-তা- - wa-ja‘alnā nawmakum subātā),",
    en: "And established your sleep as a restorative physiological state of neurological renewal and homeostasis (wa-ja‘alnā nawmakum subātā),",
    lexicon: "Root س-ب-ت (s-b-t): cessation of exhausting activity, restorative neurological shutdown.",
    core_bn: "এবং তোমাদের নিদ্রাকে করেছি ক্লান্তি দূরকারী বিশ্রাম,",
    core_en: "And made your sleep for rest and renewal,"
  },
  10: {
    bn: "এবং রাত্রিকে করেছি প্রতিরক্ষামূলক আবরণী আচ্ছাদন (ওয়া-জা‘আলনাল লাইলা লিবা-সা- - wa-ja‘alnā l-layla libāsā),",
    en: "And made the night an enveloping thermal and visual mantle (wa-ja‘alnā l-layla libāsā),",
    lexicon: "Root ل-ب-س (l-b-s): protective garment, atmospheric shielding and diurnal rhythm.",
    core_bn: "এবং রাতকে করেছি আচ্ছাদন,",
    core_en: "And made the night an enveloping cover,"
  },
  11: {
    bn: "এবং দিবসকে করেছি কর্মব্যস্ততা ও জীবিকা অন্বেষণের অনুকূল সময় (ওয়া-জা‘আলনান নাহা-রা মা‘আ-শা- - wa-ja‘alnā n-nahāra ma‘āshā),",
    en: "And designated the illuminated daylight for dynamic activity and subsistence acquisition (wa-ja‘alnā n-nahāra ma‘āshā),",
    lexicon: "Root ع-ي-ش ('-y-sh): metabolic living, active procurement of livelihood.",
    core_bn: "এবং দিনকে করেছি জীবিকা উপার্জনের সময়,",
    core_en: "And made the day for seeking livelihood,"
  },
  12: {
    bn: "এবং তোমাদের ঊর্ধ্বদেশে নির্মাণ করেছি সাতটি সুদৃঢ় ও স্থিতিস্থাপক মহাজাগতিক ও বায়ুমণ্ডলীয় স্তর (ওয়া-বানায়না- ফাওকাকুম সাব‘আন শিদা-দা- - wa-banaynā fawqakum sab‘an shidādā),",
    en: "And constructed above you seven robust, interconnected atmospheric and celestial strata (wa-banaynā fawqakum sab‘an shidādā),",
    lexicon: "Root ش-د-د (sh-d-d): structurally resilient, cohesive layers protecting the terrestrial biosphere.",
    core_bn: "এবং তোমাদের উপরে নির্মাণ করেছি সাতটি সুদৃঢ় আকাশস্তর,",
    core_en: "And constructed above you seven mighty spheres,"
  },
  13: {
    bn: "এবং স্থাপন করেছি এক প্রজ্বলিত, নিরবচ্ছিন্ন বিকিরণকারী উজ্জ্বল সৌর প্রদীপ (ওয়া-জা‘আলনা- সিরা-জান ওয়াহ্হা-জা- - wa-ja‘alnā sirājan wahhājā),",
    en: "And established a radiant, thermonuclear furnace radiating continuous heat and photons (wa-ja‘alnā sirājan wahhājā),",
    lexicon: "Root و-ه-ج (w-h-j): intense self-luminous thermal radiation; س-ر-ج (s-r-j): central illuminator.",
    core_bn: "এবং স্থাপন করেছি একটি প্রদীপ্ত ভাস্বর সূর্য,",
    core_en: "And placed a blazing radiant lamp,"
  },
  14: {
    bn: "এবং ঘনীভূত মেঘমালা হতে বর্ষণ করেছি প্রবল ও অবিরাম জলধারা (ওয়া-আনযালনা- মিনাল মু‘সিরা-তি মা-য়ান ছাজ্জা-জা- - wa-anzalnā mina l-mu‘ṣirāti mā’an thajjājā),",
    en: "And precipitated from convective rain-clouds torrential, life-giving water (wa-anzalnā mina l-mu‘ṣirāti mā’an thajjājā),",
    lexicon: "Root ع-ص-ر ('-ṣ-r): pressurized condensation clouds; ث-ج-ج (th-j-j): abundant surging flow.",
    core_bn: "এবং মেঘমালা থেকে বর্ষণ করেছি প্রচুর বৃষ্টিধারা,",
    core_en: "And sent down from rain clouds pouring water,"
  },
  15: {
    bn: "যাতে তা দ্বারা আমি উদ্গত করি পুষ্টিদায়ক শস্যকণা এবং বিচিত্র উদ্ভিদরাজি (লিনুখরিজা বিহী হাব্বান ওয়া-নাবা-তা- - li-nukhrija bihī ḥabban wa-nabātā),",
    en: "That We may bring forth thereby germinating grains and diverse botanical vegetation (li-nukhrija bihī ḥabban wa-nabātā),",
    lexicon: "Root ح-ب-ب (ḥ-b-b): nutritional grains; ن-ب-ت (n-b-t): sprouting flora.",
    core_bn: "যাতে তা দিয়ে উৎপন্ন করি শস্য ও উদ্ভিদ,",
    core_en: "To produce thereby grain and plants,"
  },
  16: {
    bn: "এবং ঘনসন্নিবিষ্ট, শাখা-প্রশাখায় পরস্পর জড়িয়ে থাকা মনোরম উদ্যানসমূহ (ওয়া-জান্না-তিন আলফা-ফা- - wa-jannātin alfāfā)।",
    en: "And dense, intertwined canopies of thriving orchards (wa-jannātin alfāfā).",
    lexicon: "Root ل-ف-ف (l-f-f): dense, intertwined foliage forming ecological canopies.",
    core_bn: "এবং ঘন বৃক্ষবিশিষ্ট মনোরম বাগান।",
    core_en: "And luxuriant gardens of thick foliage."
  },
  17: {
    bn: "নিশ্চয়ই চূড়ান্ত মীমাংসা ও পার্থক্যের দিনটি এক নির্ধারিত অবধারিত সময় (ইন্না ইয়াওমাল ফাসলি কা-না মীকা-তা- - inna yawma l-faṣli kāna mīqātā),",
    en: "Indeed, the Day of Ultimate Demarcation is an immutably calibrated appointment (inna yawma l-faṣli kāna mīqātā),",
    lexicon: "Root ف-ص-ل (f-ṣ-l): precise separation and demarcation; و-ق-ت (w-q-t): mathematically exact epoch.",
    core_bn: "নিশ্চয়ই ফয়সালার দিনটি একটি সুনির্দিষ্ট সময়,",
    core_en: "Indeed, the Day of Decision is an appointed time,"
  },
  18: {
    bn: "যেদিন শিঙ্গায় ফুৎকার দেওয়া হবে এবং মহাজাগতিক আহ্বানে তোমরা দলে দলে সমবেত হবে (ইয়াওমা ইউনফাখু ফিস-সূরি ফাতা’তূনা আফওয়া-জা- - yawma yunfakhu fīṣ-ṣūri fa-ta’tūna afwājā),",
    en: "The Day when the cosmic acoustic trigger is sounded in the Trumpet, and you shall arrive in successive cohorts (yawma yunfakhu fīṣ-ṣūri fa-ta’tūna afwājā),",
    lexicon: "Root ن-ف-خ (n-f-kh): acoustic resonant impulse; ف-و-ج (f-w-j): surging masses.",
    core_bn: "যেদিন শিঙ্গায় ফুঁক দেওয়া হবে এবং তোমরা দলে দলে আসবে,",
    core_en: "The Day the Trumpet is blown and you come forth in crowds,"
  },
  19: {
    bn: "এবং মহাকাশের স্তরসমূহ উন্মুক্ত করে দেওয়া হবে, ফলে তা হয়ে যাবে বহু উন্মুক্ত প্রবেশদ্বার (ওয়া-ফুতিহাতিস সামা-উ ফাকা-নাত আবওয়া-বা- - wa-futiḥati s-samā’u fa-kānat abwābā),",
    en: "And the celestial framework shall be cleaved open, becoming expansive multidimensional portals (wa-futiḥati s-samā’u fa-kānat abwābā),",
    lexicon: "Root ف-ت-ح (f-t-ḥ): splitting open structural boundaries; ب-و-ب (b-w-b): gateways.",
    core_bn: "এবং আকাশ উন্মুক্ত করা হবে, ফলে তা বহু দরজায় পরিণত হবে,",
    core_en: "And the sky is opened, becoming wide gateways,"
  },
  20: {
    bn: "এবং পর্বতমালাকে স্বস্থান থেকে সঞ্চালিত করা হবে, ফলে তা শূন্যে ভাসমান মরীচিকায় পর্যবসিত হবে (ওয়া-সুইয়িরাতিল জিবা-লু ফাকা-নাত সারা-বা- - wa-suyyirati l-jibālu fa-kānat sarābā)।",
    en: "And the rigid mountains shall be disintegrated and mobilized, dissolving like an evanescent mirage (wa-suyyirati l-jibālu fa-kānat sarābā).",
    lexicon: "Root س-ي-ر (s-y-r): displacement and momentum; س-ر-ب (s-r-b): optical mirage, molecular dispersion.",
    core_bn: "এবং পর্বতমালা অপসারিত হয়ে মরীচিকায় পরিণত হবে।",
    core_en: "And the mountains are set in motion, becoming as a mirage."
  },
  21: {
    bn: "নিশ্চয়ই জাহান্নাম ওঁত পেতে থাকা এক মহাকর্ষীয় ও দহনকারী ফাঁদ (ইন্না জাহান্নামা কা-নাত মিরসা-দা- - inna jahannama kānat mirṣādā),",
    en: "Indeed, Hell is an awaiting trap lying in ambush (inna jahannama kānat mirṣādā),",
    lexicon: "Root ر-ص-د (r-ṣ-d): watchful surveillance, deterministic energy entrapment.",
    core_bn: "নিশ্চয়ই জাহান্নাম ওঁৎ পেতে থাকা এক স্থান,",
    core_en: "Indeed, Hell lies in vigilant ambush,"
  },
  22: {
    bn: "সীমালঙ্ঘনকারী ও সত্যপ্রত্যাখ্যানকারীদের চূড়ান্ত আশ্রয়স্থল (লিত-তা-গীনা মা’আ-বা- - liṭ-ṭāghīna ma’ābā),",
    en: "A deterministic destination for the rebellious transgressors (liṭ-ṭāghīna ma’ābā),",
    lexicon: "Root ط-غ-ي (ṭ-gh-y): exceeding ontological balance; أ-و-ب ('-w-b): ultimate return.",
    core_bn: "সীমালঙ্ঘনকারীদের প্রত্যাবর্তনস্থল,",
    core_en: "A destination for the transgressors,"
  },
  23: {
    bn: "যেখানে তারা অবিরাম অতিবাহিত করবে অনন্ত মহাযুগ ও কালপরম্পরা (লা-বিছীনা ফীহা- আহকা-বা- - lābithīna fīhā aḥqābā);",
    en: "Remaining confined therein for countless cosmic epochs and endless ages (lābithīna fīhā aḥqābā);",
    lexicon: "Root ح-ق-ب (ḥ-q-b): successive epochs, immense expanses of time.",
    core_bn: "তারা সেখানে যুগ যুগ ধরে অবস্থান করবে;",
    core_en: "Dwelling therein for endless ages;"
  },
  24: {
    bn: "সেখানে তারা আস্বাদন করতে পারবে না কোনো প্রশান্তিদায়ক শৈত্য কিংবা কোনো তৃষ্ণা নিবারক পানীয় (লা- ইয়াযূকূনা ফীহা- বারদান ওয়া-লা- শারা-বা- - lā yadhūqūna fīhā bardan wa-lā sharābā),",
    en: "They shall taste therein neither thermal cooling nor refreshing sustenance (lā yadhūqūna fīhā bardan wa-lā sharābā),",
    lexicon: "Root ذ-و-ق (dh-w-q): experiential perception; ب-ر-د (b-r-d): thermal relief.",
    core_bn: "তারা সেখানে কোনো শীতলতা বা কোনো পানীয় আস্বাদন করবে না,",
    core_en: "Tasting therein neither coolness nor drink,"
  },
  25: {
    bn: "কেবল তীব্র ফুটন্ত তরল এবং হিমশীতল বিষাক্ত ক্ষরণ ছাড়া (ইল্লা- হামীমান ওয়া-গাস্সা-কা- - illā ḥamīman wa-ghassāqā),",
    en: "Except scalding hydrothermal fluid and purulent icy discharge (illā ḥamīman wa-ghassāqā),",
    lexicon: "Root ح-م-م (ḥ-m-m): boiling fluid; غ-س-ق (gh-s-q): intense freezing, corrupt discharge.",
    core_bn: "কেবল ফুটন্ত পানি এবং বিষাক্ত রক্ত-পুঁজ ছাড়া,",
    core_en: "Except boiling water and intensely freezing discharge,"
  },
  26: {
    bn: "তাদের কৃতকর্মের সম্পূর্ণ যথাযথ ও সুসংগত প্রতিদানস্বরূপ (জাযা-য়ান উইফা-কা- - jazā’an wifāqā)।",
    en: "An exact, commensurate recompense conforming precisely to their choices (jazā’an wifāqā).",
    lexicon: "Root و-ف-ق (w-f-q): exact equivalence, symmetrical ethical outcome.",
    core_bn: "উপযুক্ত ও সমপরিমাণ প্রতিফল হিসেবে।",
    core_en: "A fully fitting and commensurate reward."
  },
  27: {
    bn: "নিশ্চয়ই তারা কোনো চূড়ান্ত হিসাব ও জবাবদিহির আশঙ্কা বা প্রত্যাশা করত না (ইন্নাহুম কা-নূ লা- ইয়ারজূনা হিসা-বা- - innahum kānū lā yarjūna ḥisābā),",
    en: "Indeed, they never anticipated an ultimate reckoning or quantitative audit of deeds (innahum kānū lā yarjūna ḥisābā),",
    lexicon: "Root ح-س-ب (ḥ-s-b): quantitative audit, moral accountability.",
    core_bn: "তারা কোনো হিসাব-নিকাশের প্রত্যাশা করত না,",
    core_en: "For they did not anticipate an ultimate reckoning,"
  },
  28: {
    bn: "এবং তারা আমার সমস্ত মহাজাগতিক ও প্রেরিত নিদর্শনসমূহকে চরম ঔদ্ধত্যের সাথে প্রত্যাখ্যান করেছিল (ওয়া-কায্যাবূ বি-আ-য়া-তিনা- কিয্যা-বা- - wa-kadhdhabū bi-āyātinā kidhdhābā)।",
    en: "And they repudiated Our divine signs and empirical evidence with obstinate denial (wa-kadhdhabū bi-āyātinā kidhdhābā).",
    lexicon: "Root ك-ذ-ب (k-dh-b): denial of truth, cognitive resistance.",
    core_bn: "এবং তারা আমার নিদর্শনসমূহকে চরমভাবে অস্বীকার করেছিল।",
    core_en: "And rejected Our signs with complete denial."
  },
  29: {
    bn: "অথচ প্রতিটি বিষয় ও ঘটনাই আমি সুনির্দিষ্টভাবে সংরক্ষণ করে লিপিবদ্ধ রেখেছি (ওয়া-কুল্লা শাই’ইন আহসাইনা-হু কিতা-বা- - wa-kulla shay’in aḥṣaynāhu kitābā)।",
    en: "Yet every single entity and action We have precisely enumerated and preserved in an immutable record (wa-kulla shay’in aḥṣaynāhu kitābā).",
    lexicon: "Root ح-ص-ي (ḥ-ṣ-y): exact mathematical computation; ك-ت-ب (k-t-b): codified registry.",
    core_bn: "এবং সমস্ত কিছুই আমি কিতাবে পুঙ্খানুপুঙ্খ লিখে রেখেছি।",
    core_en: "And all things We have precisely enumerated in a record."
  },
  30: {
    bn: "অতএব আস্বাদন কর! আমি তোমাদের শাস্তি ও অনুশোচনা ছাড়া আর কিছুই বৃদ্ধি করব না (ফা-যূকূ ফালান নাযীদাকুম ইল্লা- ‘আযা-বা- - fa-dhūqū fa-lan nazīdakum illā ‘adhābā)।",
    en: "Taste therefore! For We shall never increase you in anything except punitive agony (fa-dhūqū fa-lan nazīdakum illā ‘adhābā).",
    lexicon: "Root ع-ذ-ب ('-dh-b): punitive degradation, loss of equilibrium.",
    core_bn: "অতএব আস্বাদন কর, আমি কেবল শাস্তিই বৃদ্ধি করব।",
    core_en: "So taste, for We will not increase you except in punishment."
  },
  31: {
    bn: "নিশ্চয়ই আল্লাহ-সচেতন ও ভারসাম্যশীলদের জন্য রয়েছে পরম সাফল্য ও মুক্তির স্থান (ইন্না লিল-মুত্তাকীনা মাফা-যা- - inna lil-muttaqīna mafāzā),",
    en: "Indeed, for the reverently conscious who preserved moral equilibrium is supreme triumph (inna lil-muttaqīna mafāzā),",
    lexicon: "Root ف-و-ز (f-w-z): absolute achievement, attainment of salvation.",
    core_bn: "নিশ্চয়ই মুত্তাকীদের জন্য রয়েছে পরম সাফল্য,",
    core_en: "Indeed, for the righteous is supreme attainment,"
  },
  32: {
    bn: "মনোরম ফলবতী উদ্যানরাজি এবং আঙ্গুরের সুস্বাদু বাগানসমূহ (হাদা-ইকা ওয়া-আ‘না-বা- - ḥadā’iqa wa-a‘nābā),",
    en: "Lush walled orchards and fertile vineyards (ḥadā’iqa wa-a‘nābā),",
    lexicon: "Root ح-د-ق (ḥ-d-q): enclosed gardens of rich abundance; ع-ن-ب ('-n-b): grape vines.",
    core_bn: "মনোরম উদ্যান এবং আঙ্গুরসমূহ,",
    core_en: "Orchards and grapevines,"
  },
  33: {
    bn: "এবং সমমর্যাদাসম্পন্ন, সমুন্নত ও প্রফুল্ল চিরসঙ্গিনীগণ (ওয়া-কাওয়া-‘ইবা আতরা-বা- - wa-kawā‘iba atrābā),",
    en: "And harmonious, youthful companions of matched elegance and age (wa-kawā‘iba atrābā),",
    lexicon: "Root ك-ع-ب (k-'-b): youthfulness and prominence; ت-ر-ب (t-r-b): peer matching.",
    core_bn: "এবং সমবয়সী নবযৌবনা সঙ্গীগণ,",
    core_en: "And harmonious companions of well-matched age,"
  },
  34: {
    bn: "এবং কানায় কানায় পূর্ণ অমীয় পানপাত্র (ওয়া-কা’সান দিহা-কা- - wa-ka’san dihāqā)।",
    en: "And brimming goblets filled to the brim with pure invigorating nectar (wa-ka’san dihāqā).",
    lexicon: "Root د-ه-ق (d-h-q): filled to the maximum brim, abundance.",
    core_bn: "এবং উপচে পড়া কানায় কানায় পূর্ণ পানপাত্র।",
    core_en: "And cups filled to the brim."
  },
  35: {
    bn: "তারা সেখানে কোনো অসার অর্থহীন বাক্য শুনবে না এবং শুনবে না কোনো মিথ্যাচার (লা- ইয়াসমা‘ঊনা ফীহা- লাগওয়ান ওয়া-লা- কিয্যা-বা- - lā yasma‘ūna fīhā laghwan wa-lā kidhdhābā),",
    en: "They shall hear therein neither frivolous utterance nor deceptive falsehood (lā yasma‘ūna fīhā laghwan wa-lā kidhdhābā),",
    lexicon: "Root ل-غ-و (l-gh-w): entropy in speech, void of meaning; ك-ذ-ب (k-dh-b): deceit.",
    core_bn: "তারা সেখানে কোনো অসার বা মিথ্যা কথা শুনবে না,",
    core_en: "They shall not hear therein vanity or falsehood,"
  },
  36: {
    bn: "তোমার প্রতিপালকের পক্ষ হতে উপযুক্ত প্রতিদান এবং এক সুগণিত ও মহা অনুগ্রহ (জাযা-য়ান মির রাব্বিকা ‘আতা-য়ান হিসা-বা- - jazā’an min rabbika ‘aṭā’an ḥisābā),",
    en: "A recompense from your Lord, a bountiful and calculated divine bestowal (jazā’an min rabbika ‘aṭā’an ḥisābā),",
    lexicon: "Root ع-ط-و ('-ṭ-w): generous grant; ح-س-ب (ḥ-s-b): mathematically abundant reckoning.",
    core_bn: "তোমার রবের পক্ষ থেকে পুরস্কার ও নির্ধারিত দান হিসেবে,",
    core_en: "As reward from your Lord, an abundant calculated gift,"
  },
  37: {
    bn: "যিনি আকাশমণ্ডল, পৃথিবী এবং উভয়ের অন্তর্বর্তী সর্বকিছুর প্রতিপালক, পরম করুণাময়; তাঁর সম্মুখে কথা বলার সাহস বা কর্তৃত্ব কারও থাকবে না (রাব্বিস সামা-ওয়া-তি ওয়াল-আরদি ওয়া-মা- বাইনাহুমার রাহমা-নি লা- ইয়ামলিকূনা মিনহু খিতা-বা- - rabbi s-samāwāti wal-arḍi wa-mā baynahumā r-raḥmāni lā yamlikūna minhu khiṭābā)।",
    en: "The Sustainer of the heavens, the earth, and all existing between them, the Most Merciful; none possess the authority to initiate speech before Him (rabbi s-samāwāti wal-arḍi wa-mā baynahumā r-raḥmāni lā yamlikūna minhu khiṭābā).",
    lexicon: "Root ر-ب-ب (r-b-b): universal sustainer and evolver; خ-ط-ب (kh-ṭ-b): direct address.",
    core_bn: "আসমান, জমিন ও তাদের মধ্যকার সবকিছুর রব, দয়াময়; তাঁর সামনে কেউ কথা বলার অধিকার পাবে না।",
    core_en: "Lord of the heavens and earth and all between, the Merciful; none shall address Him without leave."
  },
  38: {
    bn: "যেদিন রূহ (জিবরাঈল) এবং ফেরেশতাগণ সুশৃঙ্খল সারিবদ্ধ হয়ে দণ্ডায়মান হবে; কেউ কথা বলতে পারবে না কেবল সে ব্যতীত যাকে পরম করুণাময় অনুমতি দেবেন এবং যে বলবে পরম যথার্থ ও সত্য বাক্য (ইয়াওমা ইয়াকূমুর রূহু ওয়াল-মালা-ইকাতু সাফ্ফাল লা- ইয়াতাকাল্লামূনা ইল্লা- মান আযিনা লাহুর্ রাহমা-নু ওয়া-কা-লা সাওয়া-বা- - yawma yaqūmu r-rūḥu wal-malā’ikatu ṣaffan lā yatakallamūna illā man adhina lahu r-raḥmānu wa-qāla ṣawābā)।",
    en: "The Day when the Spirit and the angels stand in precise alignment; none shall speak except he whom the Most Merciful permits, and who speaks absolute truth and righteousness (yawma yaqūmu r-rūḥu wal-malā’ikatu ṣaffan lā yatakallamūna illā man adhina lahu r-raḥmānu wa-qāla ṣawābā).",
    lexicon: "Root ص-ف-ف (ṣ-f-f): coherent alignment; ص-و-ب (ṣ-w-b): exact truth, rectitude.",
    core_bn: "যেদিন রূহ ও ফেরেশতারা সারিবদ্ধভাবে দাঁড়াবে; দয়াময়ের অনুমতিপ্রাপ্ত সত্যবাদী ছাড়া কেউ কথা বলবে না।",
    core_en: "The Day the Spirit and angels stand in rows; none shall speak except by the Merciful's leave, speaking truth."
  },
  39: {
    bn: "সেই দিনটিই হলো পরম অবধারিত সত্য দিন; অতএব যার ইচ্ছা সে যেন তার প্রতিপালকের সমীপে নিরাপদ আশ্রয় ও প্রত্যাবর্তনস্থল গ্রহণ করে (যা-লিকাল ইয়াওমুল হাক্কু ফামান শা-আত্তাযা ইলা- রাব্বিহী মা’আ-বা- - dhālika l-yawmu l-ḥaqqu fa-man shā’a ttakhadha ilā rabbihī ma’ābā)।",
    en: "That is the absolute Day of Reality; so whoever wills, let him adopt unto his Sustainer a secure recourse and path of return (dhālika l-yawmu l-ḥaqqu fa-man shā’a ttakhadha ilā rabbihī ma’ābā).",
    lexicon: "Root ح-ق-ق (ḥ-q-q): ontological certainty and inescapable reality; أ-و-ب ('-w-b): safe return.",
    core_bn: "সেই দিনটি সুনিশ্চিত সত্য; কাজেই যার ইচ্ছা সে তার রবের কাছে আশ্রয়স্থল গ্রহণ করুক।",
    core_en: "That is the true Day; so whoever wills, let him take a way of return to his Lord."
  },
  40: {
    bn: "নিশ্চয়ই আমি তোমাদের এক আসন্ন ও নিকটবর্তী শাস্তি সম্পর্কে সতর্ক করেছি; যেদিন মানুষ স্বচক্ষে প্রত্যক্ষ করবে তার দুই হাত অগ্রে কী প্রেরণ করেছে, এবং সত্যপ্রত্যাখ্যানকারী হাহাকার করে বলবে: 'হায়, আমি যদি নিছক ধূলিকণাই হয়ে থাকতাম' (ইন্না- আনযারনা-কুম ‘আযা-বান কারীবাই ইয়াওমা ইয়ানযুরুল মার’উ মা- কাদ্দামাত ইয়াদা-হু ওয়া-ইয়াকূলুল কা-ফিরু ইয়া-লাইতানী কুনতু তুরা-বা- - innā andharnākum ‘adhāban qarīban yawma yanẓuru l-mar’u mā qaddamat yadāhu wa-yaqūlu l-kāfiru yā-laytanī kuntu turābā)।",
    en: "Indeed, We have forewarned you of an imminent retribution, on the Day when each individual shall observe all that his hands have sent forth, and the denier shall cry: 'Would that I were mere elemental dust!' (innā andharnākum ‘adhāban qarīban yawma yanẓuru l-mar’u mā qaddamat yadāhu wa-yaqūlu l-kāfiru yā-laytanī kuntu turābā).",
    lexicon: "Root ق-ر-ب (q-r-b): imminent spatio-temporal proximity; ت-ر-ب (t-r-b): baseline soil/dust.",
    core_bn: "আমি তোমাদের এক আসন্ন শাস্তি সম্পর্কে সতর্ক করেছি, যেদিন মানুষ দেখবে তার কৃতকর্ম এবং কাফির বলবে- হায়, আমি যদি মাটি হতাম!",
    core_en: "Indeed, We have warned you of a near punishment, when man sees what his hands did and the disbeliever says: 'Would that I were dust!'"
  }
};

// ==========================================
// Surah 79: An-Nazi'at (46 ayahs)
// ==========================================
const s79 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে সেই মৌলিক মহাজাগতিক ও বলীয়ান শক্তিসমূহ, যা গভীর তলদেশ হতে প্রবল শক্তিতে আকর্ষণ ও নিষ্কাশন করে (ওয়ান-না-যি‘আ-তি গারকা- - wan-nāzi‘āti gharqā),",
    en: "By the primary forces that extract with forceful, deep-reaching traction (wan-nāzi‘āti gharqā),",
    lexicon: "Root ن-ز-ع (n-z-'): pulling out, gravitational or energetic extraction; غ-ر-ق (gh-r-q): profound depth.",
    core_bn: "শপথ সেই শক্তিসমূহের, যারা তীব্র শক্তিতে টেনে বের করে,",
    core_en: "By those forces who tear out violently,"
  },
  2: {
    bn: "এবং সাক্ষ্য সেই শক্তিসমূহ, যা পরম স্বাচ্ছন্দ্য ও ক্ষিপ্রতার সাথে সক্রিয় ও সঞ্চালিত করে (ওয়ান-না-শিতা-তি নাশতা- - wan-nāshiṭāti nashṭā),",
    en: "And by those operating with smooth, frictionless release and agile motion (wan-nāshiṭāti nashṭā),",
    lexicon: "Root ن-ش-ط (n-sh-ṭ): energetic activation, nimble kinetic release.",
    core_bn: "এবং শপথ তাদের, যারা স্বাচ্ছন্দ্যে সক্রিয় করে,",
    core_en: "And by those who release gently and swiftly,"
  },
  3: {
    bn: "এবং সাক্ষ্য সেই নভোমণ্ডলের মহাজাগতিক বস্তুপুঞ্জ, যা মহাকাশীয় সমুদ্রে অবাধে সন্তরণ করে ভেসে বেড়ায় (ওয়াস-সা-বিহা-তি সাবহা- - was-sābiḥāti sabḥā),",
    en: "And by celestial bodies gliding smoothly along their orbital trajectories (was-sābiḥāti sabḥā),",
    lexicon: "Root س-ب-ح (s-b-ḥ): orbital hydrodynamics, effortless celestial gliding.",
    core_bn: "এবং শপথ তাদের, যারা মহাকাশে বিচরণ ও সন্তরণ করে,",
    core_en: "And by those that glide serenely through space,"
  },
  4: {
    bn: "অতঃপর সাক্ষ্য সেই শক্তিসমূহ, যা পরম গতিতে অগ্রবর্তী হয়ে প্রতিযোগিতা করে (ফাস-সা-বিকা-তি সাবকা- - fas-sābiqāti sabqā),",
    en: "And by those outstripping and accelerating forward with decisive speed (fas-sābiqāti sabqā),",
    lexicon: "Root س-ب-ق (s-b-q): acceleration, precedent velocities in cosmic law.",
    core_bn: "অতঃপর শপথ তাদের, যারা দ্রুতবেগে অগ্রগামী হয়,",
    core_en: "And by those that outstrip and lead the way,"
  },
  5: {
    bn: "অতঃপর যারা মহাজাগতিক বিধান ও কার্যনির্বাহ সুশৃঙ্খলভাবে নিয়ন্ত্রণ করে (ফাল-মুদাব্বিরা-তি আমরা- - fal-mudabbirāti amrā),",
    en: "And by those regulatory agencies executing the cosmic ordinance and universal governance (fal-mudabbirāti amrā),",
    lexicon: "Root د-ب-ر (d-b-r): systemic regulation, orchestrating outcomes according to divine decree.",
    core_bn: "অতঃপর যারা কার্যনির্বাহ ও নির্দেশনা পরিচালনা করে,",
    core_en: "And by those that orchestrate the cosmic affairs,"
  },
  6: {
    bn: "যেদিন প্রলয়ঙ্করী প্রাথমিক মহাকম্পন সমগ্র অস্তিত্বকে প্রকম্পিত করে তুলবে (ইয়াওমা তারজুফুর রা-জিফাহ - yawma tarjufu r-rājifah),",
    en: "On the Day the primary convulsive seismic resonance violently shakes the cosmos (yawma tarjufu r-rājifah),",
    lexicon: "Root ر-ج-ف (r-j-f): violent vibration, initial terrestrial and cosmic quake.",
    core_bn: "যেদিন প্রথম কম্পন সবকিছু প্রকম্পিত করবে,",
    core_en: "The Day the first violent convulsion convulses all,"
  },
  7: {
    bn: "যার পশ্চাতে তাকে অনুসরণ করবে পরবর্তী ধারাবাহিক দ্বিতীয় মহাধ্বংসী কম্পন (তাতবা‘উহার রা-দিফাহ - tatba‘uhā r-rādifah);",
    en: "Followed immediately by the secondary, culminating shockwave (tatba‘uhā r-rādifah);",
    lexicon: "Root ر-د-ف (r-d-f): successive wave, following acoustic shock.",
    core_bn: "যার পেছনে আসবে দ্বিতীয় কম্পন;",
    core_en: "Followed by the subsequent shockwave;"
  },
  8: {
    bn: "সেদিন বহু অন্তর চরম ত্রাসে স্পন্দিত ও ভীতসন্ত্রস্ত হয়ে পড়বে (কূলূবুই ইয়াওমাইযিন ওয়া-জিফাহ - qulūbuy yawma’idhin wājifah),",
    en: "Hearts on that Day shall be violently palpitating with dread and anxiety (qulūbun yawma’idhin wājifah),",
    lexicon: "Root و-ج-ف (w-j-f): violent throbbing from existential terror.",
    core_bn: "সেদিন বহু অন্তর শঙ্কিত ও কম্পিত হবে,",
    core_en: "Hearts on that Day will palpitate in dread,"
  },
  9: {
    bn: "তাদের দৃষ্টিসমূহ অবনমিত ও হতবিহ্বল হয়ে পড়বে (আবসা-রুহা- খা-শি‘আহ - abṣāruhā khāshi‘ah)।",
    en: "Their gazes cast down in sheer humiliation and awe (abṣāruhā khāshi‘ah).",
    lexicon: "Root خ-ش-ع (kh-sh-'): humbled, downcast vision.",
    core_bn: "তাদের দৃষ্টি হবে অবনত ও শঙ্কিত।",
    core_en: "Their eyes downcast in humility."
  },
  10: {
    bn: "তারা উপহাস করে বলে: 'আমাদের কি সত্যিই পূর্বের মৌলিক জীবিতাবস্থায় ফিরিয়ে আনা হবে (ইয়াকূলূনা আ-ইন্না- লামারদূদূনা ফিল-হা-ফিরাহ - yaqūlūna a-innā la-mardūdūna fī l-ḥāfirah)?",
    en: "They say skeptically: 'Shall we truly be restored to our original primal state of life (yaqūlūna a-innā la-mardūdūna fī l-ḥāfirah)?",
    lexicon: "Root ح-ف-ر (ḥ-f-r): initial footprint, original biological state.",
    core_bn: "তারা বলে: আমরা কি পূর্বাবস্থায় ফিরে যাব?",
    core_en: "They say: 'Are we really to be restored to our former state?'"
  },
  11: {
    bn: "এমনকি যখন আমরা জীর্ণ-শীর্ণ ক্ষয়ে যাওয়া অস্থিমজ্জায় পরিণত হয়ে যাব (আ-ইযা- কুন্না- ‘ইযা-মান নাখিরাহ - a-idhā kunnā ‘iẓāman nakhirah)?'",
    en: "'Even after we have crumbled into hollow, decomposed bones (a-idhā kunnā ‘iẓāman nakhirah)?'",
    lexicon: "Root ن-خ-ر (n-kh-r): decayed, porous osseous remnants.",
    core_bn: "যখন আমরা ক্ষয়ে যাওয়া হাড়ে পরিণত হব?",
    core_en: "'Even after we are decayed bones?'"
  },
  12: {
    bn: "তারা বলে: 'যদি তাই হয়, তবে তা তো হবে এক চরম ক্ষতি ও সর্বনাশা প্রত্যাবর্তন (কা-লূ তিলকা ইযাল কাররাতুন খা-সিরাহ - qālū tilka idhan karratun khāsirah)!'",
    en: "They say: 'That indeed would then be a ruined, disastrous return (qālū tilka idhan karratun khāsirah)!'",
    lexicon: "Root ك-ر-ر (k-r-r): cycle of return; خ-س-ر (kh-s-r): complete loss.",
    core_bn: "তারা বলে: তা হলে তো এটা এক চরম ক্ষতির প্রত্যাবর্তন!",
    core_en: "They say: 'That then would be a losing return!'"
  },
  13: {
    bn: "অথচ তা কেবল একটিমাত্র তীব্র মহাজাগতিক হুঙ্কার ও অনুনাদী ধ্বনি (ফা-ইন্নামা- হিয়া যাঝরাতুওঁ ওয়া-হিদাহ - fa-innamā hiya zajratun wāḥidah),",
    en: "Yet it shall be nothing but a single, commanding acoustic trigger (fa-innamā hiya zajratun wāḥidah),",
    lexicon: "Root ز-ج-ر (z-j-r): sudden commanding acoustic blast.",
    core_bn: "অথচ তা তো হবে কেবল একটিমাত্র তীব্র গর্জন,",
    core_en: "It will be but a single sharp cry,"
  },
  14: {
    bn: "আর তখনই তারা উন্মুক্ত শুভ্র ভূভাগে পুনরুত্থিত হয়ে সজাগ হয়ে উঠবে (ফা-ইযা- হুম বিস-সা-হিরাহ - fa-idhā hum bis-sāhirah)।",
    en: "And instantaneously they shall find themselves fully conscious upon the wide-open planetary expanse (fa-idhā hum bis-sāhirah).",
    lexicon: "Root س-ه-ر (s-h-r): wide, barren surface; wakefulness.",
    core_bn: "অতঃপর তারা হঠাৎ ময়দানে সমবেত হবে।",
    core_en: "And behold, they are awakened on the open plain."
  },
  15: {
    bn: "তোমার নিকট কি মূসার সেই ঐতিহাসিক বিবরণ পৌঁছেছে (হাল আতা-কা হাদীছু মূসা- - hal atāka ḥadīthu mūsā)?",
    en: "Has there reached you the historic account of Moses (hal atāka ḥadīthu mūsā)?",
    lexicon: "Root ح-د-ث (ḥ-d-th): historical narrative of profound pedagogical impact.",
    core_bn: "তোমার কাছে কি মূসার সংবাদ এসেছে?",
    core_en: "Has the story of Moses reached you?"
  },
  16: {
    bn: "যখন তাঁর প্রতিপালক পবিত্র উপত্যকা ‘তুয়া’-তে তাঁকে আহ্বান করেছিলেন (ইয না-দা-হু রাব্বুহূ বিল-ওয়া-দিল মুকাদ্দাসি তুওয়া- - idh nādāhu rabbuhū bil-wādi l-muqaddasi ṭuwā):",
    en: "When his Sustainer called him in the sanctified valley of Tuwa (idh nādāhu rabbuhū bil-wādi l-muqaddasi ṭuwā):",
    lexicon: "Root ق-د-س (q-d-s): consecrated, purified dimensional space.",
    core_bn: "যখন তাঁর রব তাঁকে পবিত্র তুওয়া উপত্যকায় আহ্বান করেছিলেন:",
    core_en: "When his Lord called him in the holy valley of Tuwa:"
  },
  17: {
    bn: "'তুমি ফেরাউনের নিকট যাও, নিশ্চয়ই সে সীমালঙ্ঘন ও স্বৈরাচারী ঔদ্ধত্যে চরম পর্যায়ে পৌঁছেছে (ইযহাব ইলা- ফির‘আউনা ইন্নাহূ তাগা- - idh-hab ilā fir‘awna innahū ṭaghā),",
    en: "'Go to Pharaoh; indeed, he has transgressed all bounds of justice and balance (idh-hab ilā fir‘awna innahū ṭaghā),",
    lexicon: "Root ط-غ-ي (ṭ-gh-y): authoritarian rebellion against natural order.",
    core_bn: "ফেরাউনের কাছে যাও, নিশ্চয় সে সীমালঙ্ঘন করেছে,",
    core_en: "'Go to Pharaoh; indeed, he has transgressed,'"
  },
  18: {
    bn: "এবং তাকে বল: তোমার কি আত্মিক ও নৈতিক পরিশুদ্ধি অর্জনের কোনো আগ্রহ আছে (ফাকুল হাল লাকা ইলা- আন তাযাক্কা- - fa-qul hal laka ilā an tazakkā)?",
    en: "'And say to him: Have you any disposition to achieve moral purification and spiritual growth (fa-qul hal laka ilā an tazakkā)?",
    lexicon: "Root ز-ك-و (z-k-w): moral refinement, soul purification.",
    core_bn: "এবং বলো: তোমার কি পবিত্র হওয়ার আগ্রহ আছে?",
    core_en: "'And say: Would you like to purify yourself?'"
  },
  19: {
    bn: "আর আমি তোমাকে তোমার প্রতিপালকের সত্য পথের সন্ধান দেব, যেন তুমি তাঁকে বিনম্র শ্রদ্ধায় ভয় কর (ওয়া-আহদিয়াকা ইলা- রাব্বিকা ফাতাক্শা- - wa-ahdiyaka ilā rabbika fa-takhshā)।'",
    en: "'And that I may guide you to your Sustainer so that you develop reverent, conscious awe (wa-ahdiyaka ilā rabbika fa-takhshā)?'",
    lexicon: "Root خ-ش-ي (kh-sh-y): perceptive awe based on knowledge.",
    core_bn: "এবং তোমাকে তোমার রবের দিকে পথ দেখাই যেন তুমি তাঁকে ভয় কর?",
    core_en: "'And let me guide you to your Lord so you may fear Him?'"
  },
  20: {
    bn: "অতঃপর মূসা তাকে মহানিদর্শন প্রদর্শন করলেন (ফা-আরা-হুল আ-য়াতাল কুবরা- - fa-arāhu l-āyata l-kubrā)।",
    en: "Then Moses displayed before him the supreme transformative sign (fa-arāhu l-āyata l-kubrā).",
    lexicon: "Root أ-ي-ي ('-y-y): manifest empirical sign; ك-ب-ر (k-b-r): superlative greatness.",
    core_bn: "অতঃপর তিনি তাকে মহান নিদর্শন দেখালেন।",
    core_en: "Then he showed him the greatest sign."
  },
  21: {
    bn: "কিন্তু সে সত্যকে অস্বীকার করল এবং অবাধ্যতা প্রদর্শন করল (ফাকায্যাবা ওয়া-‘আসা- - fa-kadhdhaba wa-‘aṣā)।",
    en: "Yet he repudiated the evidence and defied the truth (fa-kadhdhaba wa-‘aṣā).",
    lexicon: "Root ع-ص-ي ('-ṣ-y): rebellion, refusing alignment with truth.",
    core_bn: "কিন্তু সে মিথ্যা প্রতিপন্ন করল এবং অবাধ্য হলো।",
    core_en: "But he denied and disobeyed."
  },
  22: {
    bn: "অতঃপর সে বিরুদ্ধাচরণে তৎপর হয়ে প্রস্থান করল (সুম্মা আদবারা ইয়াস‘আ- - thumma adbara yas‘ā)।",
    en: "Then he turned his back, actively striving in opposition (thumma adbara yas‘ā).",
    lexicon: "Root د-ب-ر (d-b-r): turning away; س-ع-ي (s-'-y): purposeful exertion against truth.",
    core_bn: "অতঃপর সে পেছনে ফিরে বিরোধিতায় লিপ্ত হলো।",
    core_en: "Then he turned his back, striving against truth."
  },
  23: {
    bn: "অতঃপর সে সকলকে সমবেত করল এবং উচ্চকণ্ঠে ঘোষণা করল (ফাহাশারা ফানা-দা- - fa-ḥashara fa-nādā),",
    en: "And he assembled his people and proclaimed aloud (fa-ḥashara fa-nādā),",
    lexicon: "Root ح-ش-ر (ḥ-sh-r): mass gathering; ن-د-ي (n-d-y): public declaration.",
    core_bn: "অতঃপর সে জনসমাবেশ করল এবং ডাক দিল,",
    core_en: "And he gathered his people and proclaimed,"
  },
  24: {
    bn: "সে বলল: 'আমিই তোমাদের সর্বোচ্চ প্রতিপালক ও বিধাতা (ফাকা-লা আনা রাব্বুকুমুল আ‘লা- - fa-qāla anā rabbukumu l-a‘lā)!'",
    en: "Declaring: 'I am your supreme sustainer and ultimate sovereign (fa-qāla anā rabbukumu l-a‘lā)!'",
    lexicon: "Root ع-ل-و ('-l-w): claim to supreme elevation, tyrannical delusion.",
    core_bn: "সে বলল: আমিই তোমাদের সর্বোচ্চ প্রভু!",
    core_en: "Saying: 'I am your Lord, most high!'"
  },
  25: {
    bn: "ফলে আল্লাহ তাকে পরকালের চূড়ান্ত শাস্তি ও ইহকালের দৃষ্টান্তমূলক ধ্বংস দ্বারা পাকড়াও করলেন (ফা-আখাযাহুল্লা-হু নাকা-লাল আ-খিরাতি ওয়াল-ঊলা- - fa-akhadhahu l-lāhu nakāla l-ākhirati wal-ūlā)।",
    en: "So Allah seized him with exemplary punishment of the Hereafter and the present realm (fa-akhadhahu l-lāhu nakāla l-ākhirati wal-ūlā).",
    lexicon: "Root ن-ك-ل (n-k-l): deterrent punishment, irreversible systemic retribution.",
    core_bn: "ফলে আল্লাহ তাকে আখেরাত ও দুনিয়ার শাস্তিতে পাকড়াও করলেন।",
    core_en: "So Allah seized him with exemplary punishment in the Hereafter and the first life."
  },
  26: {
    bn: "নিশ্চয়ই এর মধ্যে রয়েছে গভীর পর্যবেক্ষণমূলক শিক্ষা তার জন্য, যে অনুধাবন করে ভয় করে (ইন্না ফী যা-লিকা লা-‘ইবরাতাল লিমাই ইয়াক্শা- - inna fī dhālika la-‘ibratan li-man yakhshā)।",
    en: "Indeed, in that is an empirical lesson for whoever possesses reverent awareness (inna fī dhālika la-‘ibratan li-man yakhshā).",
    lexicon: "Root ع-ب-ر ('-b-r): crossing from observation to profound cognitive insight.",
    core_bn: "নিশ্চয় এতে শিক্ষা রয়েছে তার জন্য, যে ভয় করে।",
    core_en: "Indeed, in that is an instructive lesson for whoever fears."
  },
  27: {
    bn: "তোমাদের সৃষ্টি করা কি অধিকতর জটিল ও কঠিন, নাকি এই মহাবিশ্ব আকাশমণ্ডল, যা তিনি সুনিপুণভাবে নির্মাণ করেছেন (আ-আনতুম আশাদ্দু খালকান আমিস সামা-উ বানা-হা- - a-antum ashaddu khalqan ami s-samā’u banāhā)?",
    en: "Are you more formidable and complex in architectural creation, or the cosmos which He constructed (a-antum ashaddu khalqan ami s-samā’u banāhā)?",
    lexicon: "Root ش-د-د (sh-d-d): structural intricacy and energy threshold; ب-ن-ي (b-n-y): cosmic architecture.",
    core_bn: "তোমাদের সৃষ্টি কি অধিক কঠিন, নাকি আকাশের, যা তিনি নির্মাণ করেছেন?",
    core_en: "Are you a more difficult creation, or the heaven which He built?"
  },
  28: {
    bn: "তিনি এর মহাশূন্যের উচ্চতাকে সমপ্রসারিত ও সমুন্নত করেছেন এবং তাকে সুষম ভারসাম্যে সুবিন্যস্ত করেছেন (রাফা‘আ সামকাহা- ফাসাওওয়া-হা- - rafa‘a samkahā fa-sawwāhā),",
    en: "He elevated its vast celestial canopy and perfected its cosmic equilibrium (rafa‘a samkahā fa-sawwāhā),",
    lexicon: "Root س-م-ك (s-m-k): spatial thickness, cosmic canopy; س-و-ي (s-w-y): symmetrical calibration.",
    core_bn: "তিনি তার উচ্চতাকে সুউচ্চ করেছেন এবং তাকে সুবিন্যস্ত করেছেন,",
    core_en: "He raised its ceiling and balanced it with perfection,"
  },
  29: {
    bn: "এবং তিনি এর রজনীকে করেছেন ঘন অন্ধকারাচ্ছন্ন এবং এর দিবসের প্রদীপ্ত আলোকে উদ্ভাসিত করেছেন (ওয়া-আগতাশা লাইলাহা- ওয়া-আখরাজা দুহা-হা- - wa-aghṭasha laylahā wa-akhraja ḍuḥāhā),",
    en: "And He darkened its night and brought forth its radiant daylight illumination (wa-aghṭasha laylahā wa-akhraja ḍuḥāhā),",
    lexicon: "Root غ-ط-ش (gh-ṭ-sh): photon depletion/night darkness; ض-ح-و (ḍ-ḥ-w): solar radiance.",
    core_bn: "এবং তার রাতকে অন্ধকারাচ্ছন্ন করেছেন আর তার দিনের আলো বের করেছেন,",
    core_en: "And He darkened its night and brought forth its morning glow,"
  },
  30: {
    bn: "এবং এর পর তিনি পৃথিবীকে সুবিস্তৃত ও উপবৃত্তাকার ভারসাম্যপূর্ণ গ্রহমণ্ডলে রূপায়িত করেছেন (ওয়াল-আরদা বা‘দা যা-লিকা দাহা-হা- - wal-arḍa ba‘da dhālika daḥāhā),",
    en: "And the earth thereafter He spread out and calibrated into an ellipsoid planetary crust (wal-arḍa ba‘da dhālika daḥāhā),",
    lexicon: "Root د-ح-و (d-ḥ-w): expanding, flattening out, shaping like an egg or oval nest for life suitability.",
    core_bn: "এবং এরপর জমিনকে তিনি বিস্তৃত ও ভারসাম্যপূর্ণ করেছেন,",
    core_en: "And the earth after that He smoothed and spread out,"
  },
  31: {
    bn: "তিনি তা হতে নিঃসরণ করেছেন তার অভ্যন্তরীণ জলরাশি ও চারণভূমি (আখরাজা মিনহা- মা-আহা- ওয়া-মার‘আ-হা- - akhraja minhā mā’ahā wa-mar‘āhā),",
    en: "He extracted from within it its hydrological reserves and botanical pastures (akhraja minhā mā’ahā wa-mar‘āhā),",
    lexicon: "Root م-و-ه (m-w-h): subterranean and atmospheric water; ر-ع-ي (r-'-y): vegetative ecosystems.",
    core_bn: "তিনি তা থেকে পানি ও চারণভূমি বের করেছেন,",
    core_en: "He brought forth from it its water and its pasture,"
  },
  32: {
    bn: "এবং পর্বতমালাকে ভূত্বকের গভীর স্তরে সুদৃঢ়ভাবে প্রোথিত করেছেন (ওয়াল-জিবা-লা আরসা-হা- - wal-jibāla arsāhā),",
    en: "And the mountain ranges He firmly anchored into the lithosphere (wal-jibāla arsāhā),",
    lexicon: "Root ر-س-و (r-s-w): deep anchoring, isostatic crustal roots.",
    core_bn: "এবং পর্বতসমূহকে স্থির ও সুদৃঢ় করেছেন,",
    core_en: "And the mountains He anchored firmly,"
  },
  33: {
    bn: "তোমাদের এবং তোমাদের গবাদি পশুদের জীবনধারণ ও জীবিকার উপকরণ হিসেবে (মাতা-‘আল লাকুম ওয়ালি-আন‘আ-মিকুম - matā‘an lakum wa-li-an‘āmikum)।",
    en: "As biological sustenance for you and for your grazing livestock (matā‘an lakum wa-li-an‘āmikum).",
    lexicon: "Root م-ت-ع (m-t-'): sustained provision, biological energy supply.",
    core_bn: "তোমাদের ও তোমাদের গৃহপালিত পশুর কল্যাণের জন্য।",
    core_en: "As provision for you and your livestock."
  },
  34: {
    bn: "অতঃপর যখন সেই সর্বগ্রাসী মহাবিপর্যয় ও চরম সংকট উপস্থিত হবে (ফা-ইযা- জা-আতিত তা-ম্মাতুল কুবরা- - fa-idhā jā’ati ṭ-ṭāmmatu l-kubrā),",
    en: "Then when the Supreme Overwhelming Cataclysm arrives (fa-idhā jā’ati ṭ-ṭāmmatu l-kubrā),",
    lexicon: "Root ط-م-م (ṭ-m-m): engulfing catastrophe that overwhelms all parameters.",
    core_bn: "অতঃপর যখন মহাবিপর্যয় উপস্থিত হবে,",
    core_en: "Then when there comes the Great Overwhelming Event,"
  },
  35: {
    bn: "সেদিন মানুষ পুঙ্খানুপুঙ্খ স্মরণ করবে সে জীবদ্দশায় কী প্রচেষ্টা চালিয়েছিল (ইয়াওমা ইয়াতাযাক্কারুল ইনসা-নু মা- সা‘আ- - yawma yatadhakkaru l-insānu mā sa‘ā),",
    en: "On that Day the human being shall clearly recollect all that he had consciously striven for (yawma yatadhakkaru l-insānu mā sa‘ā),",
    lexicon: "Root ذ-ك-ر (dh-k-r): total cognitive recall of all lifetime inputs.",
    core_bn: "সেদিন মানুষ স্মরণ করবে সে কী চেষ্টা ও কাজ করেছিল,",
    core_en: "The Day when man will remember all that he strove for,"
  },
  36: {
    bn: "এবং প্রত্যক্ষদর্শীদের জন্য প্রজ্বলিত জাহান্নামকে উন্মোচিত ও প্রকাশিত করা হবে (ওয়া-বুররিযাতিল জাহীমু লিমাই ইয়ারা- - wa-burrizati l-jaḥīmu li-man yarā),",
    en: "And the Blazing Fire of Hell shall be manifestly unveiled for all who observe (wa-burrizati l-jaḥīmu li-man yarā),",
    lexicon: "Root ب-ر-ز (b-r-z): manifest unveiling; ج-ح-م (j-ḥ-m): intense thermodynamic fire.",
    core_bn: "এবং প্রত্যক্ষকারীদের জন্য জাহান্নামকে প্রকাশ করা হবে।",
    core_en: "And Hellfire will be displayed for all who see."
  },
  37: {
    bn: "অতএব যে ব্যক্তি সকল প্রাকৃতিক ও নৈতিক সীমা লঙ্ঘন করেছিল (ফা-আম্মা- মান তাগা- - fa-ammā man ṭaghā),",
    en: "Then as for him who rebelled and transgressed all bounds (fa-ammā man ṭaghā),",
    lexicon: "Root ط-غ-ي (ṭ-gh-y): unrestrained violation of universal boundaries.",
    core_bn: "অতঃপর যে ব্যক্তি সীমালঙ্ঘন করেছে,",
    core_en: "Then as for him who transgressed,"
  },
  38: {
    bn: "এবং পরকালের তুলনায় পার্থিব জীবনকে অগ্রাধিকার দিয়েছিল (ওয়া-আ-ছারাল হায়া-তাদ দুনিয়া- - wa-āthara l-ḥayāta d-dunyā),",
    en: "And preferred the ephemeral worldly existence over everlasting reality (wa-āthara l-ḥayāta d-dunyā),",
    lexicon: "Root أ-ث-ر ('-th-r): prioritizing the temporary lower baseline.",
    core_bn: "এবং পার্থিব জীবনকে প্রাধান্য দিয়েছে,",
    core_en: "And preferred the life of this world,"
  },
  39: {
    bn: "নিশ্চয়ই প্রজ্বলিত জাহান্নামই হবে তার একমাত্র ঠিকানা ও আশ্রয় (ফা-ইন্নাল জাহীমা হিয়াল মা’ওয়া- - fa-inna l-jaḥīma hiya l-ma’wā)।",
    en: "Then indeed the Blazing Fire will be his inevitable abode (fa-inna l-jaḥīma hiya l-ma’wā).",
    lexicon: "Root أ-و-ي ('-w-y): final deterministic settling place.",
    core_bn: "নিশ্চয়ই জাহান্নামই হবে তার চূড়ান্ত ঠিকানা।",
    core_en: "Then indeed, Hell will be his refuge."
  },
  40: {
    bn: "আর যে ব্যক্তি তার প্রতিপালকের সমীপে দাঁড়ানোর জবাবদিহিতা ভয় করেছে এবং কুপ্রবৃত্তি হতে আত্মাকে সংযত রেখেছে (ওয়া-আম্মা- মান খা-ফা মাকা-মা রাব্বিহী ওয়া-নাহান নাফসা ‘আনিল হাওয়া- - wa-ammā man khāfa maqāma rabbihī wa-nahā n-nafsa ‘ani l-hawā),",
    en: "But as for him who revered the majestic standing before his Sustainer and restrained the lower self from base impulses (wa-ammā man khāfa maqāma rabbihī wa-nahā n-nafsa ‘ani l-hawā),",
    lexicon: "Root ن-ه-ي (n-h-y): conscious inhibition and impulse control; ه-و-ي (h-w-y): base entropic desires.",
    core_bn: "আর যে ব্যক্তি তার রবের সামনে দাঁড়ানোকে ভয় করেছে এবং কুপ্রবৃত্তি দমন করেছে,",
    core_en: "And as for him who feared the standing before his Lord and restrained his soul from passion,"
  },
  41: {
    bn: "নিশ্চয়ই জান্নাতই হবে তার চূড়ান্ত পরম আশ্রয় ও প্রশান্তিনিবাস (ফা-ইন্নাল জান্নাতা হিয়াল মা’ওয়া- - fa-inna l-jannata hiya l-ma’wā)।",
    en: "Then indeed Paradise will be his eternal sanctuary (fa-inna l-jannata hiya l-ma’wā).",
    lexicon: "Root ج-ن-ن (j-n-n): transcendent garden of eternal peace and bliss.",
    core_bn: "নিশ্চয়ই জান্নাতই হবে তার পরম আশ্রয়।",
    core_en: "Then indeed, Paradise will be his refuge."
  },
  42: {
    bn: "তারা আপনাকে কিয়ামতের সুনির্দিষ্ট সময় সম্পর্কে জিজ্ঞাসা করে: 'কখন তা নির্ধারিতরূপে ঘটবে (ইয়াস’আলূনাকা ‘আনিস সা-‘আতি আইয়্যা-না মুরসা-হা- - yas’alūnaka ‘ani s-sā‘ati ayyāna mursāhā)?'",
    en: "They question you concerning the Final Hour: 'When is its appointed arrival and manifestation (yas’alūnaka ‘ani s-sā‘ati ayyāna mursāhā)?'",
    lexicon: "Root ر-س-و (r-s-w): landing, terminal anchorage in spacetime.",
    core_bn: "তারা তোমাকে কেয়ামত সম্পর্কে জিজ্ঞেস করে: তা কখন ঘটবে?",
    core_en: "They ask you about the Hour: 'When is its arrival?'"
  },
  43: {
    bn: "তার সুনির্দিষ্ট সময়সীমা বর্ণনায় আপনার কী ভূমিকা বা জ্ঞান থাকতে পারে (ফীমা আনতা মিন যিকরা-হা- - fīma anta min dhikrāhā)?",
    en: "In what capacity are you to declare its precise cosmic schedule (fīma anta min dhikrāhā)?",
    lexicon: "Root ذ-ك-ر (dh-k-r): disclosing the temporal coordinates of the Hour.",
    core_bn: "তা জানানোর বিষয়ে তোমার কী দায়িত্ব?",
    core_en: "In what position are you to mention its time?"
  },
  44: {
    bn: "কেবল আপনার প্রতিপালকের সমীক্ষাতেই রয়েছে এর চূড়ান্ত জ্ঞান ও সমাপ্তি (ইলা- রাব্বিকা মুনতাহা-হা- - ilā rabbika muntahāhā)।",
    en: "Unto your Sustainer alone belongs its ultimate culmination and exact timing (ilā rabbika muntahāhā).",
    lexicon: "Root ن-ه-ي (n-h-y): ultimate boundary and sovereign prerogative.",
    core_bn: "তার চূড়ান্ত পরিণতি ও জ্ঞান তোমার রবের কাছেই।",
    core_en: "To your Lord belongs its final determination."
  },
  45: {
    bn: "আপনি তো কেবল তারই সতর্ককারী, যে এই মহাদিনকে ভয় ও সচেতন শ্রদ্ধায় বিবেচনা করে (ইন্নামা- আনতা মুনযিরু মাই ইয়াক্শা-হা- - innamā anta mundhiru man yakhshāhā)।",
    en: "You are only a warner to whoever maintains reverent awe of its reality (innamā anta mundhiru man yakhshāhā).",
    lexicon: "Root ن-ذ-ر (n-dh-r): forewarning that inspires ethical caution.",
    core_bn: "তুমি তো কেবল তাদেরই সতর্ককারী, যারা তা ভয় করে।",
    core_en: "You are only a warner for whoever fears it."
  },
  46: {
    bn: "যেদিন তারা তা প্রত্যক্ষ করবে, সেদিন তাদের কাছে মনে হবে যেন তারা পার্থিব জীবনে মাত্র একটি অপরাহ্ন বা তার প্রাতঃকালটুকুই অবস্থান করেছিল (কা-আন্নাহুম ইয়াওমা ইয়ারাওনাহা- লাম ইয়ালবাছূ ইল্লা- ‘আশিইয়্যাতান আও দুহা-হা- - ka-annahum yawma yarawnahā lam yalbathū illā ‘ashiyyatan aw ḍuḥāhā)।",
    en: "On the Day they behold it, it will seem to them as if they had remained in worldly life for nothing more than a single evening twilight or its morning radiance (ka-annahum yawma yarawnahā lam yalbathū illā ‘ashiyyatan aw ḍuḥāhā).",
    lexicon: "Root ع-ش-و ('-sh-w): evening twilight; ض-ح-و (ḍ-ḥ-w): morning sunlight; relativity of perceived earthly time.",
    core_bn: "যেদিন তারা তা দেখবে, মনে হবে তারা যেন এক সন্ধ্যা বা এক সকাল ছাড়া দুনিয়ায় থাকেনি।",
    core_en: "On the Day they see it, it will be as if they had stayed only an evening or its morning."
  }
};

// ==========================================
// Surah 80: 'Abasa (42 ayahs)
// ==========================================
const s80 = {
  1: {
    bn: "তিনি অন্যমনস্কতায় কিছুটা সংকুচিত হলেন এবং মুখ ফিরিয়ে নিলেন ( ‘আবাসা ওয়া-তাওয়াল্লা- - ‘abasa wa-tawallā),",
    en: "He frowned and turned away in momentary distraction (‘abasa wa-tawallā),",
    lexicon: "Root ع-ب-س ('-b-s): contracting facial expression in preoccupation; ও-ل-ي (w-l-y): turning focus away.",
    core_bn: "তিনি ভ্রু কুঁচকালেন এবং মুখ ফিরিয়ে নিলেন,",
    core_en: "He frowned and turned away,"
  },
  2: {
    bn: "যেহেতু তাঁর নিকট দৃষ্টিহীন অনুসন্ধিৎসু ব্যক্তি আগমন করেছিল (আন জা-আহুল আ‘মা- - an jā’ahu l-a‘mā)।",
    en: "Because there came to him the sight-impaired seeker of guidance (an jā’ahu l-a‘mā).",
    lexicon: "Root ع-م-ي ('-m-y): physical visual impairment, though spiritually perceptive.",
    core_bn: "কারণ তাঁর কাছে সেই অন্ধ ব্যক্তি এসেছিল।",
    core_en: "Because there came to him the blind man."
  },
  3: {
    bn: "আর আপনি কি জানেন, সম্ভবত সে আত্মিক ও নৈতিক পরিশুদ্ধি লাভ করত (ওয়া-মা- ইউদরীকা লা‘আল্লাহূ ইয়াযযাক্কা- - wa-mā yudrīka la‘allahū yazzakkā),",
    en: "And what would convey to you that he might purify his soul and grow in righteousness (wa-mā yudrīka la‘allahū yazzakkā)?",
    lexicon: "Root ز-ك-و (z-k-w): internal purification and spiritual elevation.",
    core_bn: "তুমি কীভাবে জানবে, হয়তো সে নিজেকে পরিশুদ্ধ করত,",
    core_en: "And what could make you know that he might be purified?"
  },
  4: {
    bn: "কিংবা সে ঐশী উপদেশ গ্রহণ করত, অতঃপর সেই উপদেশ তার আত্মিক কল্যাণে আসত (আও ইয়াযযাক্কারু ফাতানফা‘আহুয যিকরা- - aw yadhdhakkaru fa-tanfa‘ahu dh-dhikrā)?",
    en: "Or that he might absorb the reminder and the reminder would benefit him (aw yadhdhakkaru fa-tanfa‘ahu dh-dhikrā)?",
    lexicon: "Root ذ-ك-ر (dh-k-r): deep cognitive assimilation of divine counsel.",
    core_bn: "অথবা উপদেশ গ্রহণ করত এবং সেই উপদেশ তার উপকারে আসত?",
    core_en: "Or be reminded and the reminder would benefit him?"
  },
  5: {
    bn: "পক্ষান্তরে যে ব্যক্তি ঔদ্ধত্যে নিজেকে অমুখাপেক্ষী ও স্বয়ংসম্পূর্ণ মনে করে (আম্মা- মানিসতাগনা- - ammā mani staghnā),",
    en: "As for him who deems himself self-sufficient and indifferent to divine guidance (ammā mani staghnā),",
    lexicon: "Root غ-ن-ي (gh-n-y): illusory self-sufficiency, arrogance.",
    core_bn: "পক্ষান্তরে যে নিজেকে অমুখাপেক্ষী মনে করে,",
    core_en: "As for him who considers himself self-sufficient,"
  },
  6: {
    bn: "আপনি তার প্রতিই সর্বশক্তি দিয়ে মনোনিবেশ করছেন (ফা-আনতা লাহু তাসাদ্বা- - fa-anta lahū taṣaddā),",
    en: "Unto him you direct your wholehearted attention (fa-anta lahū taṣaddā),",
    lexicon: "Root ص-د-ي (ṣ-d-y): focusing concentrated effort toward someone.",
    core_bn: "তুমি তার প্রতিই মনোযোগ দাও,",
    core_en: "To him you attend with devotion,"
  },
  7: {
    bn: "অথচ সে যদি পরিশুদ্ধ না হয়, তবে আপনার উপর তো কোনো দায় নেই (ওয়া-মা- ‘আলাইকা আল্লা- ইয়াযযাক্কা- - wa-mā ‘alayka allā yazzakkā)।",
    en: "Even though no culpability rests upon you if he chooses not to purify himself (wa-mā ‘alayka allā yazzakkā).",
    lexicon: "Root ز-ك-و (z-k-w): voluntary moral responsibility; no coercion in faith.",
    core_bn: "অথচ সে যদি শুদ্ধ না হয়, তাতে তোমার কোনো দোষ নেই।",
    core_en: "And no blame is upon you if he is not purified."
  },
  8: {
    bn: "আর পক্ষান্তরে যে ব্যক্তি আপনার নিকট অত্যন্ত ব্যাকুল হয়ে দ্রুতগতিতে ছুটে এলো (ওয়া-আম্মা- মান জা-আকা ইয়াস‘আ- - wa-ammā man jā’aka yas‘ā),",
    en: "While as for him who came to you eagerly striving and earnestly seeking truth (wa-ammā man jā’aka yas‘ā),",
    lexicon: "Root س-ع-ي (s-'-y): dynamic striving with genuine spiritual motivation.",
    core_bn: "আর যে তোমার কাছে ব্যাকুল হয়ে দৌড়ে এলো,",
    core_en: "But as for him who came to you eagerly striving,"
  },
  9: {
    bn: "এবং সে অন্তরে বিনম্র আল্লাহভীতি ও গভীর শ্রদ্ধা পোষণ করে (ওয়া-হুওয়া ইয়াক্শা- - wa-huwa yakhshā),",
    en: "While in his heart he harbors reverent awe of his Sustainer (wa-huwa yakhshā),",
    lexicon: "Root خ-ش-ي (kh-sh-y): humble piety grounded in awareness.",
    core_bn: "এবং সে ভয় করে,",
    core_en: "While he is fearful of God,"
  },
  10: {
    bn: "অথচ আপনি তার প্রতি অনাগ্রহ দেখিয়ে অন্যমনস্ক রইলেন (ফা-আনতা ‘আনহু তালাহ্হা- - fa-anta ‘anhu talahhā)! ",
    en: "Yet from him you were preoccupied and distracted (fa-anta ‘anhu talahhā)!",
    lexicon: "Root ل-ه-و (l-h-w): diversion of attention towards lesser priorities.",
    core_bn: "অথচ তুমি তার প্রতি উদাসীন হলে!",
    core_en: "Yet from him you are distracted!"
  },
  11: {
    bn: "কখনোই এমন নয়! নিশ্চয়ই এই কুরআন এক পরম উপদেশ ও স্মারক (কাল্লা- ইন্নাহা- তাযকিরাহ - kallā innahā tadhkirah),",
    en: "Nay indeed! Verily this revelation is an enduring universal reminder (kallā innahā tadhkirah),",
    lexicon: "Root ذ-ك-ر (dh-k-r): universal reminder accessible to all seekers regardless of worldly status.",
    core_bn: "কখনোই নয়! নিশ্চয়ই এটি একটি পরম উপদেশ,",
    core_en: "No indeed! Surely this is a reminder,"
  },
  12: {
    bn: "অতএব যার ইচ্ছা, সে যেন তা আত্মস্থ ও ধারণ করে (ফামান শা-আ যাঝারাহ - fa-man shā’a dhakarah)।",
    en: "So let whoever wills internalize and remember it (fa-man shā’a dhakarah).",
    lexicon: "Free will and conscious assimilation of divine truth.",
    core_bn: "অতএব যার ইচ্ছা সে তা স্মরণ করুক।",
    core_en: "So let whoever wills remember it."
  },
  13: {
    bn: "যা সংরক্ষিত রয়েছে অতীব সম্মানিত, মহিমান্বিত গ্রন্থসমূহে (ফী সুহুফিম মুকাররামাহ - fī ṣuḥufim mukarramah),",
    en: "Recorded in honored, revered celestial scrolls (fī ṣuḥufim mukarramah),",
    lexicon: "Root ص-ح-ف (ṣ-ḥ-f): written archives; ك-ر-م (k-r-m): supreme nobility.",
    core_bn: "তা সম্মানিত কিতাবসমূহে সংরক্ষিত রয়েছে,",
    core_en: "Inscribed in honored sheets,"
  },
  14: {
    bn: "যা অত্যন্ত সমুন্নত এবং সম্পূর্ণরূপে নিষ্কলুষ ও পবিত্র (মারফূ‘আতিম মুতাহ্হারাহ - marfū‘atin muṭahharah),",
    en: "Exalted in rank and thoroughly purified from corruption (marfū‘atin muṭahharah),",
    lexicon: "Root ر-ف-ع (r-f-'): elevated ontological station; ط-ه-ر (ṭ-h-r): immaculate purity.",
    core_bn: "যা অত্যন্ত উন্নত ও পবিত্র,",
    core_en: "Exalted and purified,"
  },
  15: {
    bn: "যা ন্যস্ত রয়েছে সম্মানিত দূত ও লিপিকর ফেরেশতাদের হস্তমূলে (বি-আইদী সাফারাহ - bi-aydī safarah),",
    en: "Borne by the hands of noble emissaries and recording scribes (bi-aydī safarah),",
    lexicon: "Root س-ف-ر (s-f-r): angelic ambassadors carrying and transcribing revelation.",
    core_bn: "যা লিপিকারদের হাতে অর্পিত,",
    core_en: "By the hands of scribes,"
  },
  16: {
    bn: "যারা স্বভাবগুণে অত্যন্ত মর্যাদাবান ও আনুগত্যশীল পুণ্যবান (কিরা-মিম বারারাহ - kirāmim bararah)।",
    en: "Noble, immaculate, and righteous in obedience (kirāmim bararah).",
    lexicon: "Root ب-ر-ر (b-r-r): righteous, pious fidelity to universal laws.",
    core_bn: "যারা অত্যন্ত সম্মানিত ও সৎকর্মশীল।",
    core_en: "Noble and dutiful."
  },
  17: {
    bn: "ধ্বংস হোক এই অকৃতজ্ঞ মানুষ! কী মারাত্মক তার সত্যপ্রত্যাখ্যান ও অবাধ্যতা (কুতিলাল ইনসা-নু মা- আকফারাহ - qutila l-insānu mā akfarah)!",
    en: "Woe to the obstinate human being! How persistently ungrateful and defiant he remains (qutila l-insānu mā akfarah)!",
    lexicon: "Root ك-ف-ر (k-f-r): ingratitude, willful denial of manifest reality.",
    core_bn: "মানুষ ধ্বংস হোক! সে কতই না অকৃতজ্ঞ!",
    core_en: "Cursed is man! How ungrateful he is!"
  },
  18: {
    bn: "আল্লাহ তাকে কী উপাদান হতে সৃষ্টি করেছেন (মিন আইয়্যি শাই’ইন খালাকাহ - min ayyi shay’in khalaqah)?",
    en: "From what fundamental element did He synthesize and create him (min ayyi shay’in khalaqah)?",
    lexicon: "Root خ-ل-ق (kh-l-q): bringing into existence through precise physical design.",
    core_bn: "কোন বস্তু থেকে তিনি তাকে সৃষ্টি করেছেন?",
    core_en: "From what thing did He create him?"
  },
  19: {
    bn: "এক অতি ক্ষুদ্র ফোঁটা নিষিক্ত শুক্রকীট ও ডিম্বাণুর মিলনকোষ হতে তিনি তাকে সৃষ্টি করেছেন এবং তার জিনগত গঠন ও ভাগ্য পরিমিতভাবে নির্ধারণ করেছেন (মিন নুতফাতিন খালাকাহূ ফাকাদ্দারাহ - min nuṭfatin khalaqahū fa-qaddarah),",
    en: "From a microscopic zygotic drop (gametic fluid) He created him, and precisely calibrated his biological proportions and genetic parameters (min nuṭfatin khalaqahū fa-qaddarah),",
    lexicon: "Root ن-ط-ف (n-ṭ-f): microscopic fluid drop/gamete; ق-د-ر (q-d-r): precise molecular quantification and genetic programming.",
    core_bn: "এক শুক্রবিন্দু থেকে তিনি তাকে সৃষ্টি করেছেন, অতঃপর তার পরিমাপ নির্ধারণ করেছেন,",
    core_en: "From a sperm-drop He created him and proportioned him,"
  },
  20: {
    bn: "অতঃপর মাতৃগর্ভ হতে তার জন্মের জীবনপথকে অত্যন্ত সুগম ও সহজসাধ্য করেছেন (সুম্মাস সাবীলা ইয়াস্সারাহ - thumma s-sabīla yassarah),",
    en: "Then He facilitated his biological passage through the birth pathway into the living world (thumma s-sabīla yassarah),",
    lexicon: "Root ي-س-ر (y-s-r): facilitating biological labor and natural parturition pathway.",
    core_bn: "অতঃপর তার পথ সহজ করে দিয়েছেন,",
    core_en: "Then He made the pathway easy for him,"
  },
  21: {
    bn: "অতঃপর তিনি তার শারীরিক মৃত্যু ঘটান এবং তাকে সমাধিস্থ করেন (সুম্মা আমা-তাহূ ফা-আকবারাহ - thumma amātahū fa-aqbarah),",
    en: "Then He brings about his biological death and assigns him a resting grave in the earth (thumma amātahū fa-aqbarah),",
    lexicon: "Root ق-ب-ر (q-b-r): entombment in earth, biological recycling in soil.",
    core_bn: "অতঃপর তাকে মৃত্যু দেন এবং কবরে স্থান দেন,",
    core_en: "Then He causes him to die and provides a grave for him,"
  },
  22: {
    bn: "অতঃপর যখন তিনি ইচ্ছা করবেন, তখন তাকে পুনরুজ্জীবিত ও উত্থিত করবেন (সুম্মা ইযা- শা-আ আনশারাহ - thumma idhā shā’a ansharah)।",
    en: "Then, when He determines, He shall reconstitute and resurrect him (thumma idhā shā’a ansharah).",
    lexicon: "Root ن-ش-ر (n-sh-r): resurrection, biological reconstitution.",
    core_bn: "অতঃপর যখন ইচ্ছা করবেন, তাকে পুনরুত্থিত করবেন।",
    core_en: "Then when He wills, He will resurrect him."
  },
  23: {
    bn: "কখনোই নয়! মানুষ এখনও পূর্ণ করেনি যা তার স্রষ্টা তাকে আদেশ করেছিলেন (কাল্লা- লাম্মা- ইয়াকদি মা- আমারাহ - kallā lammā yaqḍi mā amarah)।",
    en: "Nay, mankind has not yet fulfilled what their Creator commanded them to accomplish (kallā lammā yaqḍi mā amarah).",
    lexicon: "Root ق-ض-ي (q-ḍ-y): fulfillment of duty, ontological deficit in human obedience.",
    core_bn: "কখনোই নয়! তিনি তাকে যা আদেশ করেছেন, সে তা এখনও পূর্ণ করেনি।",
    core_en: "Nay, man has not accomplished what He commanded him."
  },
  24: {
    bn: "অতএব মানুষ যেন গভীর বৈজ্ঞানিক দৃষ্টিতে তার আহার্য খাদ্যের মৌলিক উৎসের দিকে তাকায় (ফালিয়ানযুরিল ইনসা-নু ইলা- তা‘আ-মিহী - fal-yanẓuri l-insānu ilā ṭa‘āmih),",
    en: "Then let the human being scrutinize with empirical reflection the origins of his nourishment (fal-yanẓuri l-insānu ilā ṭa‘āmih),",
    lexicon: "Root ن-ظ-ر (n-ẓ-r): empirical contemplation of biochemical food webs.",
    core_bn: "অতএব মানুষ যেন তার খাদ্যের দিকে দৃষ্টিপাত করে,",
    core_en: "Then let man look at his food,"
  },
  25: {
    bn: "আমিই মহাকাশ হতে প্রবল ধারায় পর্যাপ্ত পানি বর্ষণ করেছি (আন্না- সাবাবনাল মা-আ সাব্বা- - annā ṣababnā l-mā’a ṣabbā),",
    en: "How We poured down atmospheric precipitation in torrential abundance (annā ṣababnā l-mā’a ṣabbā),",
    lexicon: "Root ص-ب-ب (ṣ-b-b): downpouring precipitation in the hydrological cycle.",
    core_bn: "আমি প্রচুর পানি বর্ষণ করেছি,",
    core_en: "How We poured down water in torrents,"
  },
  26: {
    bn: "অতঃপর বীজ অঙ্কুরোদগমে মৃত্তিকাকে বিদীর্ণ ও চূর্ণ-বিচূর্ণ করেছি (সুম্মা শাকাকনাল আরদা শাক্কা- - thumma shaqaqnā l-arḍa shaqqā),",
    en: "Then We split the terrestrial soil crust with mechanical and biochemical germination (thumma shaqaqnā l-arḍa shaqqā),",
    lexicon: "Root ش-ق-ق (sh-q-q): cleaving open soil crust as sprouts emerge.",
    core_bn: "অতঃপর জমিনকে বিদীর্ণ করেছি,",
    core_en: "Then We cleaved the earth splitting it open,"
  },
  27: {
    bn: "অতঃপর তাতে আমি উৎপাদন করেছি জীবনধারণের শস্যকণা (ফা-আনবাতনা- ফীহা- হাব্বা- - fa-anbatnā fīhā ḥabbā),",
    en: "And caused to sprout therein nutritional cereal grains (fa-anbatnā fīhā ḥabbā),",
    lexicon: "Root ن-ب-ت (n-b-t): sprouting flora; ح-ب-ب (ḥ-b-b): seed grains.",
    core_bn: "অতঃপর তাতে উৎপন্ন করেছি শস্য,",
    core_en: "And caused to grow therein grain,"
  },
  28: {
    bn: "এবং আঙ্গুর ও রসালো পুষ্টিকর শাকসবজি (ওয়া-‘ইনাবাওঁ ওয়া-কাদবা- - wa-‘inaban wa-qaḍbā),",
    en: "And nutrient-dense grapes and fresh edible greens (wa-‘inaban wa-qaḍbā),",
    lexicon: "Root ق-ض-ب (q-ḍ-b): harvestable succulent greens and forage.",
    core_bn: "এবং আঙ্গুর ও শাকসবজি,",
    core_en: "And grapes and fresh vegetation,"
  },
  29: {
    bn: "এবং তৈলসমৃদ্ধ জলপাই ও বরকতময় খেজুর (ওয়া-যাইতূনাওঁ ওয়া-নাখলা- - wa-zaytūnan wa-nakhlā),",
    en: "And lipid-rich olives and energy-dense date palms (wa-zaytūnan wa-nakhlā),",
    lexicon: "Root ز-ي-ت (z-y-t): olive oils; ن-خ-ل (n-kh-l): date palm ecosystems.",
    core_bn: "এবং জলপাই ও খেজুরগাছ,",
    core_en: "And olives and date palms,"
  },
  30: {
    bn: "এবং বিশাল মহীরুহবিশিষ্ট সুগভীর ঘন উদ্যানরাজি (ওয়া-হাদা-ইকা গুলবা- - wa-ḥadā’iqa ghulbā),",
    en: "And dense, deep-rooted orchards with interlocking tree canopies (wa-ḥadā’iqa ghulbā),",
    lexicon: "Root غ-ل-ب (gh-l-b): dense, luxuriant, towering arboriculture.",
    core_bn: "এবং ঘন বৃক্ষশোভিত বাগানসমূহ,",
    core_en: "And luxuriant dense gardens,"
  },
  31: {
    bn: "এবং বিচিত্র সুমিষ্ট ফলমূল ও গবাদিপশুর উপযোগী চারণঘাস (ওয়া-ফা-কিহাতাওঁ ওয়া-আব্বা- - wa-fākihatan wa-abbā),",
    en: "And diverse sweet fruits for humans and succulent fodder for animals (wa-fākihatan wa-abbā),",
    lexicon: "Root أ-ب-ب ('-b-b): pasture grass, natural fodder for herbivores.",
    core_bn: "এবং ফলমূল ও চারণভূমি,",
    core_en: "And fruit and fodder,"
  },
  32: {
    bn: "তোমাদের এবং তোমাদের গৃহপালিত পশুদের সার্বিক জীবনধারণের উপকরণ হিসেবে (মাতা-‘আল লাকুম ওয়ালি-আন‘আ-মিকুম - matā‘an lakum wa-li-an‘āmikum)।",
    en: "As biological sustenance for you and for your domestic herds (matā‘an lakum wa-li-an‘āmikum).",
    lexicon: "Root م-ت-ع (m-t-'): sustained provision across ecosystems.",
    core_bn: "তোমাদের ও তোমাদের গবাদি পশুর উপকারের জন্য।",
    core_en: "As provision for you and your grazing animals."
  },
  33: {
    bn: "অতঃপর যখন উপস্থিত হবে কানফাটা কর্ণবিদারক বজ্রধ্বনি ও মহাজাগতিক গর্জন (ফা-ইযা- জা-আতিস সা-খ্খাহ - fa-idhā jā’ati ṣ-ṣākhkhah),",
    en: "Then when the deafening, piercing cosmic shockblast arrives (fa-idhā jā’ati ṣ-ṣākhkhah),",
    lexicon: "Root ص-خ-خ (ṣ-kh-kh): deafening acoustic resonance penetrating auditory faculties.",
    core_bn: "অতঃপর যখন কর্ণবিদারক বিকট শব্দ আসবে,",
    core_en: "Then when the deafening blast arrives,"
  },
  34: {
    bn: "সেদিন মানুষ পলায়ন করবে তার নিজেরই সহোদর ভাই হতে (ইয়াওমা ইয়াফিররুল মার’উ মিন আখীহ - yawma yafirru l-mar’u min akhīh),",
    en: "On that Day an individual shall flee in psychological terror from his own brother (yawma yafirru l-mar’u min akhīh),",
    lexicon: "Root ف-ر-ر (f-r-r): flight from accountability, social atomization.",
    core_bn: "সেদিন মানুষ নিজের ভাই থেকে পালাবে,",
    core_en: "The Day a person will flee from his brother,"
  },
  35: {
    bn: "এবং নিজের গর্ভধারিণী মা ও স্নেহময় পিতা হতে (ওয়া-উম্মিহী ওয়া-আবীহ - wa-ummihī wa-abīh),",
    en: "And from his mother and his father (wa-ummihī wa-abīh),",
    lexicon: "Primary biological bonds severed under cosmic crisis.",
    core_bn: "এবং নিজের মা ও বাবা থেকে,",
    core_en: "And from his mother and his father,"
  },
  36: {
    bn: "এবং নিজের জীবনসঙ্গিনী ও প্রিয় সন্তানাদি হতে (ওয়া-সা-হিবাতিহী ওয়া-বানীহ - wa-ṣāḥibatihī wa-banīh);",
    en: "And from his spouse and his offspring (wa-ṣāḥibatihī wa-banīh);",
    lexicon: "Root ص-ح-ب (ṣ-ḥ-b): companion/spouse; ب-ن-ي (b-n-y): progeny.",
    core_bn: "এবং তার স্ত্রী ও সন্তান থেকে;",
    core_en: "And from his companion and his children;"
  },
  37: {
    bn: "সেদিন তাদের প্রত্যেকের জন্য থাকবে এমন এক চরম অবস্থা, যা তাকে অন্য সবার থেকে সম্পূর্ণ উদাসীন ও ব্যতিব্যস্ত রাখবে (লিকুল্লিম রি’ইম মিনহুম ইয়াওমাইযিন শানুই ইয়ুগনীহ - li-kulli mri’in minhum yawma’idhin sha’nun yughnīh)।",
    en: "For every single individual on that Day shall have an existential condition entirely absorbing and preoccupying him (li-kulli mri’in minhum yawma’idhin sha’nun yughnīh).",
    lexicon: "Root ش-أ-ن (sh-'-n): existential state of being; غ-ن-ي (gh-n-y): complete personal absorption.",
    core_bn: "সেদিন তাদের প্রত্যেকের এমন ব্যস্ততা থাকবে যা তাকে অন্যের থেকে উদাসীন রাখবে।",
    core_en: "For every man among them that Day will have enough to make him heedless of others."
  },
  38: {
    bn: "সেদিন বহু মুখমণ্ডল হবে উজ্জ্বল, প্রদীপ্ত ও দ্যুতিময় (উজূহুই ইয়াওমাইযিম মুসফিরাহ - wujūhun yawma’idhin musfirah),",
    en: "Countenances on that Day shall be radiant, luminous with serenity and joy (wujūhun yawma’idhin musfirah),",
    lexicon: "Root س-ف-ر (s-f-r): luminescence, dawn-like radiance from salvation.",
    core_bn: "সেদিন কিছু মুখ হবে উজ্জ্বল ও জ্যোতির্ময়,",
    core_en: "Faces on that Day will be radiant and bright,"
  },
  39: {
    bn: "হাস্যোজ্জ্বল এবং মহাসাফল্যের সুসংবাদে প্রফুল্ল (দা-হিকাতুম মুস্তাবশিরাহ - ḍāḥikatun mustabshirah);",
    en: "Rejoicing with laughter, elated at the glad tidings of grace (ḍāḥikatun mustabshirah);",
    lexicon: "Root ض-ح-ك (ḍ-ḥ-k): joyous laughter; ب-ش-ر (b-sh-r): glad anticipation.",
    core_bn: "হাস্যময় ও আনন্দিত;",
    core_en: "Laughing, rejoicing in good tidings;"
  },
  40: {
    bn: "এবং সেদিন বহু মুখমণ্ডলের উপর ছেয়ে থাকবে ধূলিমলিন অন্ধকার ও বিষাদ (ওয়া-উজূহুই ইয়াওমাইযিন ‘আলাইহা- গাবারাহ - wa-wujūhun yawma’idhin ‘alayhā ghabarah),",
    en: "And countenances on that Day shall be covered with gloomy dust of despair (wa-wujūhun yawma’idhin ‘alayhā ghabarah),",
    lexicon: "Root غ-ب-ر (gh-b-r): layer of fine dust, optical darkening from gloom.",
    core_bn: "আর কিছু মুখে সেদিন থাকবে ধূলি ও মলিনতা,",
    core_en: "And faces that Day will have upon them dust,"
  },
  41: {
    bn: "তাকে আচ্ছন্ন করে রাখবে গাঢ় কৃষ্ণবর্ণ কালিমা ও অপমান (তারহাকুহা- কাতারাহ - tarhaquhā qatarah)।",
    en: "Enveloped by a pitch-black mantle of humiliation and remorse (tarhaquhā qatarah).",
    lexicon: "Root ق-ت-ر (q-t-r): soot-like blackness of cognitive despair.",
    core_bn: "তাকে ঢেকে ফেলবে ঘোর অন্ধকার।",
    core_en: "Darkness will cover them."
  },
  42: {
    bn: "তারাই তো সেই উদ্ধত সত্যপ্রত্যাখ্যানকারী ও দুরাচারী পাপাচারী দল (উলা-ইকা হুমুল কাফারাতুল ফাজারাহ - ulā’ika humu l-kafaratu l-fajarah)।",
    en: "Those are the persistent deniers of ultimate truth, the hardened transgressors (ulā’ika humu l-kafaratu l-fajarah).",
    lexicon: "Root ك-ف-ر (k-f-r): deliberate denial of reality; ف-ج-ر (f-j-r): bursting through moral boundaries.",
    core_bn: "তারাই মূলত সত্যপ্রত্যাখ্যানকারী ও পাপাচারী দল।",
    core_en: "Those are the persistent disbelievers, the wicked."
  }
};

updateSurah(78, s78);
updateSurah(79, s79);
updateSurah(80, s80);

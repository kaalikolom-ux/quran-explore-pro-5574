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
// Surah 89: Al-Fajr (30 ayahs)
// ==========================================
const s89 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে আলোকোজ্জ্বল উষালগ্ন ও প্রভাতকালীন বিচ্ছুরণ (ওয়াল-ফাজর - wal-fajr),",
    en: "By the dawn as light breaks through the atmospheric horizon (wal-fajr),",
    lexicon: "Root ف-ج-ر (f-j-r): sudden bursting forth of optical photons at dawn.",
    core_bn: "শপথ উষার আলোর,",
    core_en: "By the dawn,"
  },
  2: {
    bn: "এবং সাক্ষ্য পবিত্র দশ রজনীর বিশেষ আধ্যাত্মিক সময়কাল (ওয়া-লায়া-লিন ‘আশর - wa-layālin ‘ashr),",
    en: "And by the ten consecrated nights of intense spiritual calibration (wa-layālin ‘ashr),",
    lexicon: "Root ع-ش-ر ('-sh-r): ten nights, specific sacred chronometric intervals.",
    core_bn: "এবং দশ রাতের শপথ,",
    core_en: "And by the ten nights,"
  },
  3: {
    bn: "এবং সাক্ষ্য জোড় এবং বিজোড়—মহাবিশ্বের যাবতীয় প্রতিসম ও অপ্রতিসম গাণিতিক বিন্যাস (ওয়াশ-শাফ‘ই ওয়াল-ওয়াত্র - wash-shaf‘i wal-watr),",
    en: "And by the even and the odd—the foundational binary and singular mathematical symmetries across the cosmos (wash-shaf‘i wal-watr),",
    lexicon: "Root ش-ف-ع (sh-f-'): paired/even parity; و-ت-ر (w-t-r): odd/singular unity; cosmic binary and discrete quantum states.",
    core_bn: "এবং জোড় ও বিজোড়ের শপথ,",
    core_en: "And by the even and the odd,"
  },
  4: {
    bn: "এবং সাক্ষ্য রজনীর, যখন তা আপন মহাজাগতিক নিয়মে প্রস্থান করে (ওয়াল-লাইলি ইযা- ইয়াসর - wal-layli idhā yasr),",
    en: "And by the night as it departs and flows in continuous diurnal transition (wal-layli idhā yasr),",
    lexicon: "Root س-ر-ي (s-r-y): smooth kinetic departure of nocturnal darkness.",
    core_bn: "এবং রাতের শপথ যখন তা চলে যায়,",
    core_en: "And by the night when it passes,"
  },
  5: {
    bn: "নিশ্চয়ই এর মধ্যে সুবিবেচক ও প্রজ্ঞাবান ব্যক্তির জন্য রয়েছে অকাট্য শপথ ও অনুধাবনযোগ্য প্রমাণ (হাল ফী যা-লিকা কাসামুল লিযী হিজর - hal fī dhālika qasamul li-dhī ḥijr)।",
    en: "Is there not in all these manifestations an undeniable oath and empirical verification for whoever possesses discerning intellect (hal fī dhālika qasamul li-dhī ḥijr)?",
    lexicon: "Root ح-ج-ر (ḥ-j-r): disciplined rational intellect that restrains from irrational delusion.",
    core_bn: "নিশ্চয়ই এতে বুদ্ধিমানদের জন্য রয়েছে এক মহা শপথ।",
    core_en: "Is there not in that an oath sufficient for one of perception?"
  },
  6: {
    bn: "তুমি কি অনুধাবন করনি তোমার প্রতিপালক প্রাচীন ‘আদ জাতির সাথে কিরূপ আচরণ করেছিলেন (আলাম তারা কাইফা ফা‘আলা রাব্বুকা বি-‘আ-দ - alam tara kayfa fa‘ala rabbuka bi-‘ād),",
    en: "Have you not observed how your Sustaining Lord dealt with the ancient people of 'Ad (alam tara kayfa fa‘ala rabbuka bi-‘ād),",
    lexicon: "Historical analysis of civilizational collapse resulting from ethical entropy.",
    core_bn: "তুমি কি দেখনি তোমার রব আদ জাতির সাথে কী করেছিলেন?",
    core_en: "Have you not considered how your Lord dealt with 'Aad -"
  },
  7: {
    bn: "সুউচ্চ স্তম্ভ ও সুউচ্চ স্থাপত্যের অধিকারী ‘ইরাম’ নগরীর সাথে (ইরামা যা-তিল ‘ইমা-দ - irama dhāti l-‘imād),",
    en: "The historic city of Iram, renowned for its towering architectural pillars and monoliths (irama dhāti l-‘imād),",
    lexicon: "Root ع-م-দ ('-m-d): towering structural columns and architectural monuments.",
    core_bn: "সুউচ্চ স্তম্ভের অধিকারী ইরাম নগরীর সাথে,",
    core_en: "Iram - who had lofty pillars,"
  },
  8: {
    bn: "সমগ্র বিশ্বে যার মতো সুবিশাল ও শক্তিশালী নগরী পূর্বে কখনোই নির্মিত হয়নি (আল্লাতী লাম ইউখলাক মিছলুহা- ফিল-বিলা-দ - allatī lam yukhlaq mithluhā fī l-bilād),",
    en: "The like of which had never been engineered or constructed throughout the lands (allatī lam yukhlaq mithluhā fī l-bilād),",
    lexicon: "Peak technological and structural achievement unprecedented in ancient geography.",
    core_bn: "যার সমতুল্য কোনো দেশে সৃষ্টি করা হয়নি,",
    core_en: "The likes of which had not been created in the land?"
  },
  9: {
    bn: "এবং সামূদ জাতির সাথে, যারা উপত্যকায় বিশাল প্রস্তরখণ্ড কেটে সুদৃঢ় বাসস্থান গড়ে তুলেছিল (ওয়া-ছামূদাল লাযীনা জা-বুস সাখরা বিল-ওয়া-দ - wa-thamūda lladhīna jābū ṣ-ṣakhra bil-wād),",
    en: "And with Thamud, who carved and excavated immense monolithic rocks throughout the valley (wa-thamūda lladhīna jābū ṣ-ṣakhra bil-wād),",
    lexicon: "Root ج-و-ب (j-w-b): carving, excavating solid geological bedrock.",
    core_bn: "এবং সামূদ জাতি, যারা উপত্যকায় পাথর কেটে বাসস্থান বানিয়েছিল,",
    core_en: "And Thamud, who carved out the rocks in the valley?"
  },
  10: {
    bn: "এবং সুবিশাল সৈন্যবাহিনী ও কীলকাকার ক্ষমতার অধিকারী ফেরাউনের সাথে (ওয়া-ফির‘আউনা যিল-আওতা-দ - wa-fir‘awna dhi l-awtād),",
    en: "And with Pharaoh, lord of entrenched military stakes and deep-rooted pyramidal structures (wa-fir‘awna dhi l-awtād),",
    lexicon: "Root و-ت-د (w-t-d): deeply entrenched military garrisons and architectural pegs.",
    core_bn: "এবং কীলকসমূহের অধিপতি ফেরাউনের সাথে,",
    core_en: "And Pharaoh, owner of the stakes? -"
  },
  11: {
    bn: "যারা পৃথিবীর জনপদসমূহে সীমাহীন ঔদ্ধত্য ও স্বৈরাচারী আচরণ প্রদর্শন করেছিল (আল্লাযীনা তাগাও ফিল-বিলা-দ - alladhīna ṭaghaw fī l-bilād),",
    en: "All of whom transgressed and rebelled with tyrannical violence throughout the inhabited lands (alladhīna ṭaghaw fī l-bilād),",
    lexicon: "Root ط-غ-ي (ṭ-gh-y): authoritarian transgression of human and natural rights.",
    core_bn: "যারা জনপদসমূহে চরম সীমালঙ্ঘন করেছিল,",
    core_en: "Those who oppressed within the lands,"
  },
  12: {
    bn: "এবং তথায় সীমাহীন দুর্নীতি, ধ্বংস ও বিপর্যয় বৃদ্ধি করেছিল (ফা-আকছারূ ফীহাল ফাসা-দ - fa-aktharū fīhā l-fasād)।",
    en: "And multiplied therein widespread ecological, moral, and social corruption (fa-aktharū fīhā l-fasād).",
    lexicon: "Root ف-س-দ (f-s-d): systemic decay, entropy in civilization.",
    core_bn: "এবং সেখানে প্রচুর বিপর্যয় সৃষ্টি করেছিল।",
    core_en: "And caused therein much corruption."
  },
  13: {
    bn: "অতঃপর তোমার প্রতিপালক তাদের উপর আকস্মিক ধ্বংসাত্মক শাস্তির কষাঘাত বর্ষণ করলেন (ফাসাব্বা ‘আলাইহিম রাব্বুকা সাওতা ‘আযা-ব - fa-ṣabba ‘alayhim rabbuka sawṭa ‘adhāb),",
    en: "So your Sustainer poured down upon them a devastating scourge of retribution (fa-ṣabba ‘alayhim rabbuka sawṭa ‘adhāb),",
    lexicon: "Root ص-ب-ব (ṣ-b-b): torrential pouring down; س-و-ط (s-w-ṭ): lashes/whip of physical catastrophe.",
    core_bn: "ফলে তোমার রব তাদের উপর শাস্তির চাবুক হানলেন,",
    core_en: "So your Lord poured upon them a scourge of punishment."
  },
  14: {
    bn: "নিশ্চয়ই তোমার প্রতিপালক সার্বক্ষণিক সতর্ক নজরদারিতে ওঁত পেতে রয়েছেন (ইন্না রাব্বাকা লাবিল-মিরসা-দ - inna rabbaka la-bil-mirṣād)।",
    en: "Indeed, your Sustaining Lord is ever in watchful, deterministic surveillance over all cosmic reality (inna rabbaka la-bil-mirṣād).",
    lexicon: "Root ر-ص-د (r-ṣ-d): watchful observation, uninterrupted systemic tracking.",
    core_bn: "নিশ্চয়ই তোমার রব সদা সতর্ক দৃষ্টি রাখছেন।",
    core_en: "Indeed, your Lord is in observation."
  },
  15: {
    bn: "মানুষের মনস্তাত্ত্বিক অবস্থা এমন যে, যখন তার প্রতিপালক তাকে পরীক্ষা করেন এবং তাকে সম্মান ও প্রাচুর্য দান করেন, তখন সে আত্মতুষ্টিতে বলে: 'আমার প্রতিপালক আমাকে সম্মানিত করেছেন' (ফা-আম্মাল ইনসা-নু ইযা- মাবতালা-হু রাব্বুহূ ফা-আকরামাহূ ওয়া-না‘‘আমাহূ ফায়াকূলু রাব্বী আকরামান - fa-ammā l-insānu idhā ma btalāhu rabbuhū fa-akramahū wa-na‘‘amahū fa-yaqūlu rabbī akraman),",
    en: "Now as for the human being, when his Sustainer tests him by granting him honor and abundance, he complacently remarks: 'My Lord has elevated me!' (fa-ammā l-insānu idhā ma btalāhu rabbuhū fa-akramahū wa-na‘‘amahū fa-yaqūlu rabbī akraman),",
    lexicon: "Root ب-ل-و (b-l-w): testing through trial; superficial attribution of material privilege to intrinsic merit.",
    core_bn: "মানুষকে যখন তার রব পরীক্ষা করেন এবং সম্মান ও নিয়ামত দেন, সে বলে: আমার রব আমাকে সম্মানিত করেছেন,",
    core_en: "And as for man, when his Lord tries him and is generous to him, he says: 'My Lord has honored me.'"
  },
  16: {
    bn: "আর যখন তিনি তাকে পরীক্ষা করেন এবং তার জীবিকার উপকরণকে সীমিত ও সংকুচিত করে দেন, তখন সে হতাশায় বলে: 'আমার প্রতিপালক আমাকে লাঞ্ছিত করেছেন' (ওয়া-আম্মা- ইযা- মাবতালা-হু ফাকাদারা ‘আলাইহি রিযকাহূ ফায়াকূলু রাব্বী আহা-নান - wa-ammā idhā ma btalāhu fa-qadara ‘alayhi rizqahū fa-yaqūlu rabbī ahānan)।",
    en: "But when He tests him by constraining his material provision, he despondently laments: 'My Lord has humiliated me!' (wa-ammā idhā ma btalāhu fa-qadara ‘alayhi rizqahū fa-yaqūlu rabbī ahānan).",
    lexicon: "Root ق-د-ر (q-d-r): calibrating to minimal measure; psychological cognitive distortion equating poverty with divine disfavor.",
    core_bn: "আর যখন তাকে পরীক্ষা করে তার রিজিক সংকুচিত করেন, সে বলে: আমার রব আমাকে হেয় করেছেন।",
    core_en: "But when He tries him and restricts his provision, he says: 'My Lord has humiliated me.'"
  },
  17: {
    bn: "কখনোই নয়! বরং আসল সংকট হলো তোমরা সমাজের পিতা-মাতাহীন এতিমদের যথাযথ সম্মান ও সুরক্ষা প্রদান কর না (কাল্লা- বাল লা- তুকরিমূনাল ইয়াতীম - kallā bal lā tukrimūna l-yatīm),",
    en: "No indeed! Rather, the real systemic failing is that you do not honor and nurture the vulnerable orphan (kallā bal lā tukrimūna l-yatīm),",
    lexicon: "Root ك-ر-م (k-r-m): proactive dignity and welfare given to the defenseless.",
    core_bn: "কখনোই নয়! বরং তোমরা এতিমদের সম্মান কর না,",
    core_en: "No! But you do not honor the orphan,"
  },
  18: {
    bn: "এবং নিঃস্ব-দরিদ্রদের অন্ন সংস্থানে তোমরা পরস্পরকে উৎসাহিত ও ঐক্যবদ্ধ কর না (ওয়া-লা- তাহা-দ্দূনা ‘আলা- তা‘আ-মিল মিসকীন - wa-lā taḥāḍḍūna ‘alā ṭa‘āmi l-miskīn),",
    en: "Nor do you collectively urge and mobilize one another to feed and sustain the destitute (wa-lā taḥāḍḍūna ‘alā ṭa‘āmi l-miskīn),",
    lexicon: "Root ح-ض-ض (ḥ-ḍ-ḍ): mutual social mobilization for structural food security.",
    core_bn: "এবং মিসকিনদের খাদ্যদানে পরস্পরকে উৎসাহিত কর না,",
    core_en: "And you do not encourage one another to feed the poor,"
  },
  19: {
    bn: "এবং তোমরা দুর্বলের উত্তরাধিকারের সম্পদকে গোগ্রাসে গ্রাস করে নাও (ওয়া-তা’কুলূনাত তুরা-ছা আকলাল লাম্মা- - wa-ta’kulūna t-turātha aklal lammā),",
    en: "And you voraciously devour inheritance, consuming all shares indiscriminately (wa-ta’kulūna t-turātha aklal lammā),",
    lexicon: "Root ل-م-م (l-m-m): indiscriminate hoarding, consuming illicit and lawful together.",
    core_bn: "এবং উত্তরাধিকারের সম্পদ নির্বিচারে গ্রাস কর,",
    core_en: "And you consume inheritance, devouring completely,"
  },
  20: {
    bn: "এবং পার্থিব ধন-সম্পদ ও মূলধনের প্রতি তোমরা সীমাহীন মোহগ্রস্ত গভীর ভালোবাসা পোষণ কর (ওয়া-তুহিব্বূনাল মা-লা হুব্বান জাম্মা- - wa-tuḥibbūna l-māla ḥubban jammā)।",
    en: "And you harbor an overwhelming, insatiable love for accumulated capital and wealth (wa-tuḥibbūna l-māla ḥubban jammā).",
    lexicon: "Root ج-م-م (j-m-m): boundless, overflowing greed.",
    core_bn: "এবং ধন-সম্পদকে অত্যধিক ভালোবাস।",
    core_en: "And you love wealth with immense love."
  },
  21: {
    bn: "কখনোই এমন নয়! যখন এই ভূত্বককে অবিরাম আঘাত ও সংঘর্ষে চূর্ণবিচূর্ণ করে ধূলিসাৎ করা হবে (কাল্লা- ইযা- দুক্কাতিল আরদু দাক্কান দাক্কা- - kallā idhā dukkati l-arḍu dakkan dakkā),",
    en: "No indeed! When the planetary crust is pulverized and shattered by successive seismic shocks, pounding after pounding (kallā idhā dukkati l-arḍu dakkan dakkā),",
    lexicon: "Root د-ك-ك (d-k-k): repeated kinetic impacts leveling geological structures.",
    core_bn: "কখনোই নয়! যখন জমিন চূর্ণ-বিচূর্ণ হয়ে সমান হবে,",
    core_en: "No! When the earth has been leveled - pounded and crushed -"
  },
  22: {
    bn: "এবং তোমার প্রতিপালকের বিচারিক আদেশ কার্যকর হবে এবং ফেরেশতাগণ সুশৃঙ্খল সারিবদ্ধ হয়ে উপস্থিত হবে (ওয়া-জা-আ রাব্বুকা ওয়াল-মালাকু সাফ্ফান সাফ্ফা- - wa-jā’a rabbuka wal-malaku ṣaffan ṣaffā),",
    en: "And the sovereignty of your Lord becomes manifest, while celestial forces arrive aligned in precise successive ranks (wa-jā’a rabbuka wal-malaku ṣaffan ṣaffā),",
    lexicon: "Root ص-ف-ف (ṣ-f-f): strict geometrical alignment of cosmic emissaries.",
    core_bn: "এবং তোমার রবের আদেশ আসবে আর ফেরেশতারা সারিবদ্ধভাবে দাঁড়াবে,",
    core_en: "And your Lord has come and the angels, rank upon rank,"
  },
  23: {
    bn: "এবং সেদিন প্রত্যক্ষদর্শনের জন্য জাহান্নামকে সম্মুখভাগে আনা হবে; সেদিন মানুষ তার অতীতকে পুঙ্খানুপুঙ্খ স্মরণ করবে, অথচ সেই ক্ষণে এই অনুধাবন তার কী উপকারে আসবে (ওয়া-জী’আ ইয়াওমাইযিম বিজাহান্নামা ইয়াওমাইযিয় ইয়াতাযাক্কারুল ইনসা-নু ওয়া-আন্না- লাহুয যিকরা- - wa-jī’a yawma’idhim bi-jahannama yawma’idhiy yatadhakkaru l-insānu wa-annā lahu dh-dhikrā)?",
    en: "And Hell is brought into direct proximity on that Day; on that Day the human being shall clearly recollect his actions, yet what will this retrospective realization avail him then (wa-jī’a yawma’idhim bi-jahannama yawma’idhiy yatadhakkaru l-insānu wa-annā lahu dh-dhikrā)?",
    lexicon: "Root ذ-ك-ر (dh-k-r): retrospective realization when corrective action is thermodynamically impossible.",
    core_bn: "এবং সেদিন জাহান্নামকে আনা হবে, সেদিন মানুষ স্মরণ করবে কিন্তু এই স্মরণ তার কী উপকারে আসবে?",
    core_en: "And brought within view, that Day, is Hell - that Day, man will remember, but what good to him will be the remembrance?"
  },
  24: {
    bn: "সে চরম আক্ষেপে হাহাকার করে বলবে: 'হায়! আমি যদি আমার এই অনন্ত প্রকৃত জীবনের জন্য অগ্রে সৎকর্ম প্রেরণ করতাম' (ইয়াকূলু ইয়া-লাইতানী কাদ্দামতু লিহায়া-তী - yaqūlu yā-laytanī qaddamtu li-ḥayātī)!",
    en: "He shall lament: 'Alas for me! Would that I had sent forward good deeds for this, my true, enduring life!' (yaqūlu yā-laytanī qaddamtu li-ḥayātī)!",
    lexicon: "Root ح-ي-ي (ḥ-y-y): true consciousness and eternal existence realized in the ultimate realm.",
    core_bn: "সে বলবে: হায়! আমি যদি আমার এই জীবনের জন্য কিছু আগে পাঠাতাম!",
    core_en: "He will say: 'Oh, I wish I had sent ahead for my life.'"
  },
  25: {
    bn: "অতএব সেই মহা বিচারের দিনে তাঁর প্রদত্ত শাস্তির ন্যায় কঠোর শাস্তি আর কেউ দিতে পারবে না (ফায়াওমাইযিল লা- ইউ‘আযযিবু ‘আযা-বাহূ আহাদ - fa-yawma’idhil lā yu‘adhdhibu ‘adhābahū aḥad),",
    en: "So on that Day, none can inflict a retribution comparable to His sovereign retribution (fa-yawma’idhil lā yu‘adhdhibu ‘adhābahū aḥad),",
    lexicon: "Absolute peerless judicial authority in the cosmos.",
    core_bn: "অতএব সেদিন তাঁর শাস্তির মতো শাস্তি আর কেউ দিতে পারবে না,",
    core_en: "So on that Day, none will punish as His punishment,"
  },
  26: {
    bn: "এবং তাঁর বাঁধার ন্যায় দুর্ভেদ্য বন্ধনে আর কেউ বাঁধতে পারবে না (ওয়া-লা- ইয়ূছিকু ওয়াছা-কাহূ আহাদ - wa-lā yūthiqu wathāqahū aḥad)।",
    en: "And none can bind in irreversible entrapment as His binding (wa-lā yūthiqu wathāqahū aḥad).",
    lexicon: "Root ও-ث-ق (w-th-q): unbreakable deterministic constraint.",
    core_bn: "এবং তাঁর বাঁধনের মতো কেউ বাঁধতে পারবে না।",
    core_en: "And none will bind as His binding."
  },
  27: {
    bn: "পক্ষান্তরে নেককারদের সম্বোধন করা হবে: 'হে পরম প্রশান্ত ও ভারসাম্যে স্থিতিশীল আত্মা (ইয়া-আইয়্যাতুহান নাফসুল মুতমায়িন্নাহ - yā-ayyatuhā n-nafsu l-muṭma’innah),",
    en: "To the righteous soul it shall be proclaimed: 'O soul at complete peace, serene in absolute truth and moral equilibrium (yā-ayyatuhā n-nafsu l-muṭma’innah),",
    lexicon: "Root ط-م-ن (ṭ-m-n): homeostatic serenity, consciousness stabilized in divine alignment.",
    core_bn: "হে প্রশান্ত আত্মা,",
    core_en: "O reassured soul,"
  },
  28: {
    bn: "তুমি তোমার প্রতিপালকের সান্নিধ্যে ফিরে এসো সন্তুষ্টচিত্তে এবং তাঁর সন্তুষ্টিপ্রাপ্ত হয়ে (ইরজি‘ঈ ইলা- রাব্বিকি রা-দিয়াতাম মারদিয়্যাহ - irji‘ī ilā rabbiki rāḍiyatam marḍiyyah),",
    en: "Return unto your Sustaining Lord, well-pleased with His grace and pleasing unto Him (irji‘ī ilā rabbiki rāḍiyatam marḍiyyah),",
    lexicon: "Root ر-ض-و (r-ḍ-w): symmetrical mutual contentment between the Creator and the purified soul.",
    core_bn: "তোমার রবের দিকে ফিরে এসো সন্তুষ্ট ও সন্তোষভাজন হয়ে,",
    core_en: "Return to your Lord, well-pleased and pleasing to Him,"
  },
  29: {
    bn: "অতএব তুমি আমার খাঁটি ও সম্মানিত বান্দাদের মহাসম্মিলনে শামিল হও (ফাদখুলী ফী ‘ইবা-দী - fadkhulī fī ‘ibādī),",
    en: "Enter then into the blessed assembly of My devoted servants (fadkhulī fī ‘ibādī),",
    lexicon: "Root ع-ب-দ ('-b-d): conscious servants united in cosmic harmony.",
    core_bn: "অতএব আমার নেক বান্দাদের মধ্যে শামিল হও,",
    core_en: "And enter among My righteous servants,"
  },
  30: {
    bn: "এবং সানন্দে প্রবেশ কর আমার চিরস্থায়ী শান্তির জান্নাতে (ওয়াদখুলী জান্নাতী - wadkhulī jannatī)।'",
    en: "And enter into My transcendent sanctuary of eternal bliss!' (wadkhulī jannatī).",
    lexicon: "Direct divine invitation to the eternal celestial sanctuary.",
    core_bn: "এবং আমার জান্নাতে প্রবেশ কর।",
    core_en: "And enter My Paradise."
  }
};

// ==========================================
// Surah 90: Al-Balad (20 ayahs)
// ==========================================
const s90 = {
  1: {
    bn: "আমি শপথ করছি এই পবিত্র মক্কার নিরাপদ ঐতিহাসিক জনপদের (লা- উকসিমু বিহা-যাল বালাদ - lā uqsimu bi-hādhā l-balad),",
    en: "Nay, I call to witness this consecrated city of Mecca (lā uqsimu bi-hādhā l-balad),",
    lexicon: "Root ب-ل-দ (b-l-d): urban habitat, sanctuary city of monotheism.",
    core_bn: "আমি শপথ করছি এই নগরীর,",
    core_en: "I swear by this city, Mecca -"
  },
  2: {
    bn: "এবং হে নবী! আপনি এই সম্মানিত জনপদের এক বৈধ ও উন্মুক্ত অধিবাসী (ওয়া-আনতা হিল্লুম বিহা-যাল বালাদ - wa-anta ḥillum bi-hādhā l-balad),",
    en: "And you, O Prophet, are a free dweller and inhabitant in this city (wa-anta ḥillum bi-hādhā l-balad),",
    lexicon: "Root ح-ل-ل (ḥ-l-l): lawful residence and honorable presence.",
    core_bn: "এবং তুমি এই নগরীর অধিবাসী,",
    core_en: "And you are free of restriction in this city -"
  },
  3: {
    bn: "এবং শপথ জনকের—আদি মানব পিতার, এবং সে যা জন্ম দিয়েছে তার প্রজন্মমালার (ওয়া-ওয়া-লিদিওঁ ওয়া-মা- ওয়ালাদ - wa-wālidiw wa-mā walad),",
    en: "And by the progenitor father and all the biological generations he brought forth (wa-wālidiw wa-mā walad),",
    lexicon: "Root و-ل-দ (w-l-d): biological lineage, human generational descent.",
    core_bn: "এবং শপথ জনকের ও যা সে জন্ম দিয়েছে তার,",
    core_en: "And by the begetter and that which he begot,"
  },
  4: {
    bn: "নিশ্চয়ই আমি মানবজাতিকে কঠোর শ্রম, সংগ্রাম ও ক্লান্তিহীন সহনশীলতার মাঝে সৃষ্টি করেছি (লাকাদ খালাকনাল ইনসা-না ফী কাবাদ - laqad khalaqnā l-insāna fī kabad)।",
    en: "Verily, We have created the human being into a continuum of arduous struggle, labor, and perseverance (laqad khalaqnā l-insāna fī kabad).",
    lexicon: "Root ك-ب-দ (k-b-d): relentless physical, intellectual and existential struggle inherent to human development.",
    core_bn: "নিশ্চয়ই আমি মানুষকে সৃষ্টি করেছি কষ্ট ও শ্রমের মাঝে।",
    core_en: "We have certainly created man into hardship."
  },
  5: {
    bn: "সে কি অহংকারে মনে করে যে, তার উপর কারো কোনো কর্তৃত্ব বা নিয়ন্ত্রণ নেই (আয়াহসাবূ আল্লাই ইয়াকদিরা ‘আলাইহি আহাদ - a-yaḥsabu al lay yaqdira ‘alayhi aḥad)?",
    en: "Does he arrogantly presume that none possesses power or authority over him (a-yaḥsabu al lay yaqdira ‘alayhi aḥad)?",
    lexicon: "Root ق-দ-ر (q-d-r): sovereign jurisdiction; delusion of absolute human autonomy.",
    core_bn: "সে কি ভাবে যে তার উপর কারও কোনো ক্ষমতা নেই?",
    core_en: "Does he think that never will anyone overcome him?"
  },
  6: {
    bn: "সে আত্মম্ভরিতায় দম্ভভরে বলে: 'আমি স্তূপীকৃত বিপুল পরিমাণ ধন-সম্পদ উড়িয়ে দিয়েছি' (ইয়াকূলু আহলাকতু মা-লাল লুবা-দা- - yaqūlu ahlaktu mālal lubādā)!",
    en: "He boasts boastfully: 'I have squandered vast, accumulated piles of wealth!' (yaqūlu ahlaktu mālal lubādā)!",
    lexicon: "Root ل-ب-দ (l-b-d): densely stacked wealth; boastful consumption.",
    core_bn: "সে বলে: আমি প্রচুর ধনসম্পদ উড়িয়ে দিয়েছি!",
    core_en: "He says: 'I have spent wealth in abundance.'"
  },
  7: {
    bn: "সে কি ধারণা করে যে, তাকে কেউই পর্যবেক্ষণ বা প্রত্যক্ষ করেনি (আয়াহসাবূ আল্লাম ইয়্যারাহূ আহাদ - a-yaḥsabu al lam yarahū aḥad)?",
    en: "Does he think that no one has observed him in his actions (a-yaḥsabu al lam yarahū aḥad)?",
    lexicon: "Root ر-أ-ي (r-'-y): continuous empirical observation by the Omnipresent Creator.",
    core_bn: "সে কি ভাবে যে কেউ তাকে দেখেনি?",
    core_en: "Does he think that no one has seen him?"
  },
  8: {
    bn: "আমি কি তার জন্য দুটি আলোকগ্রাহী পর্যবেক্ষণকারী চোখ সৃষ্টি করিনি (আলাম নাজ‘আল লাহূ ‘আইনাঈন - alam naj‘al lahū ‘aynayn),",
    en: "Have We not fashioned for him two optical photoreceptors (eyes) for visual perception (alam naj‘al lahū ‘aynayn),",
    lexicon: "Root ع-ي-ن ('-y-n): optical sensory apparatus capable of processing visual data.",
    core_bn: "আমি কি তার জন্য দুটি চোখ বানাইনি?",
    core_en: "Have We not made for him two eyes?"
  },
  9: {
    bn: "এবং মনের ভাব প্রকাশের জন্য একটি জিহ্বা ও দুটি ওষ্ঠাধর (ওয়া-লিসা-নাওঁ ওয়া-শাফাতাইন - wa-lisānaw wa-shafatayn),",
    en: "And a tongue and two lips for articulate linguistic communication (wa-lisānaw wa-shafatayn),",
    lexicon: "Root ل-س-ن (l-s-n): speech organ; ش-ف-ه (sh-f-h): lips facilitating phonetic precision.",
    core_bn: "এবং একটি জিহ্বা ও দুটি ঠোঁট?",
    core_en: "And a tongue and two lips?"
  },
  10: {
    bn: "এবং তাকে সুস্পষ্টভাবে উন্মোচিত দুটি বিকল্প জীবনপথ—কল্যাণ ও ধ্বংসের পথ প্রদর্শন করিনি (ওয়া-হাদায়না-হুন্ নাজদাইন - wa-hadaynāhu n-najdayn)?",
    en: "And guided him clearly to the two prominent pathways—the uphill path of moral virtue and the downward path of corruption (wa-hadaynāhu n-najdayn)?",
    lexicon: "Root ن-ج-দ (n-j-d): elevated, distinct topographical highway; bifurcated moral choice.",
    core_bn: "এবং তাকে দুটি পথ দেখিয়েছি?",
    core_en: "And have shown him the two ways?"
  },
  11: {
    bn: "অথচ সে সেই দুর্গম আত্মত্যাগমূলক চড়াই ও সংকীর্ণ নৈতিক গিরিপথে আরোহণ করার সাহসী প্রয়াস চালাল না (ফালাক তাহামাল ‘আকাবাহ - fa-laqtaḥama l-‘aqabah)! ",
    en: "Yet he has not boldly embarked upon the steep, demanding uphill ascent of moral responsibility (fa-laqtaḥama l-‘aqabah)!",
    lexicon: "Root ق-ح-م (q-ḥ-m): storming through difficult terrain; ع-ق-ب ('-q-b): steep mountain pass demanding altruistic struggle.",
    core_bn: "অথচ সে দুর্গম গিরিপথে প্রবেশ করল না!",
    core_en: "But he has not broken through the difficult pass."
  },
  12: {
    bn: "আর কিসে তোমাকে উপলব্ধি করাবে সেই দুর্গম নৈতিক গিরিপথ কী (ওয়া-মা- আদরা-কা মাল ‘আকাবাহ - wa-mā adrāka ma l-‘aqabah)?",
    en: "And what can convey to you what that arduous, steep moral ascent truly requires (wa-mā adrāka ma l-‘aqabah)?",
    lexicon: "Cognitive inquiry defining systemic social justice.",
    core_bn: "কিসে তোমাকে জানাবে সেই দুর্গম পথ কী?",
    core_en: "And what can make you know what is the difficult pass?"
  },
  13: {
    bn: "তা হলো দাসত্ব, বন্দিত্ব ও নিপীড়নের শৃঙ্খল হতে কোনো মানুষের জীবনকে মুক্ত করা (ফাক্কু রাকাবাহ - fakku raqabah),",
    en: "It is the liberating of human beings from the bonds of slavery, oppression, and systemic indebtedness (fakku raqabah),",
    lexicon: "Root ف-ك-ك (f-k-k): untying knots, emancipation; ر-ق-ب (r-q-b): neck, legal emancipation of slaves.",
    core_bn: "তা হচ্ছে দাসমুক্তি,",
    core_en: "It is the freeing of a slave,"
  },
  14: {
    bn: "অথবা চরম দুর্ভিক্ষের দিনে ক্ষুধার্ত মানুষকে খাদ্য প্রদান করা (আও ইত‘আ-মুন ফী ইয়াওমিন যী মাসগাবাহ - aw iṭ‘āmun fī yawmin dhī masghabah),",
    en: "Or the provision of food in days of severe economic scarcity and systemic starvation (aw iṭ‘āmun fī yawmin dhī masghabah),",
    lexicon: "Root س-غ-ب (s-gh-b): acute famine, severe nutritional deprivation.",
    core_bn: "অথবা দুর্ভিক্ষের দিনে খাদ্য দান করা,",
    core_en: "Or feeding on a day of severe hunger,"
  },
  15: {
    bn: "নিকটাত্মীয় কোনো নিঃস্ব অনাথ শিশুকে (ইয়াতীমান যা- মাকরাবাহ - yatīman dhā maqrabah),",
    en: "To a vulnerable orphan possessing close kinship ties (yatīman dhā maqrabah),",
    lexicon: "Root ق-ر-ب (q-r-b): familial proximity and structural responsibility.",
    core_bn: "নিকটাত্মীয় এতিমকে,",
    core_en: "An orphan of near relationship,"
  },
  16: {
    bn: "কিংবা ধূলিমলিন ও চরম দারিদ্র্যপীড়িত গৃহহীন নিঃস্বকে (আও মিসকীনান যা- মাত্রাবাহ - aw miskīnan dhā matrabah),",
    en: "Or to an utterly destitute person brought low into the literal dust of misery (aw miskīnan dhā matrabah),",
    lexicon: "Root ت-ر-ب (t-r-b): clinging to the soil/dust from sheer homelessness and poverty.",
    core_bn: "অথবা ধূলিমলিন নিঃস্ব মিসকিনকে,",
    core_en: "Or a needy person in misery,"
  },
  17: {
    bn: "তদুপরি সে যেন সেই বিশ্বাসীদের অন্তর্ভুক্ত হয় যারা পরস্পরকে অবিচল ধৈর্য ও সহনশীলতার উপদেশ দেয় এবং পরস্পরকে পারস্পরিক সহানুভূতি ও দয়া প্রদর্শনের তাগিদ দেয় (ছুম্মা কা-না মিনাল্লাযীনা আ-মানূ ওয়া-তাওয়া-সাও বিস-সাবরি ওয়া-তাওয়া-সাও বিল-মারহামাহ - thumma kāna mina lladhīna āmanū wa-tawāṣaw biṣ-ṣabri wa-tawāṣaw bil-marḥamah)।",
    en: "And furthermore, to be of those who attain faith and continually counsel one another to steadfast endurance and mutual compassion (thumma kāna mina lladhīna āmanū wa-tawāṣaw biṣ-ṣabri wa-tawāṣaw bil-marḥamah).",
    lexicon: "Root ص-ب-ر (ṣ-b-r): systemic resilience; ر-ح-م (r-ḥ-m): universal social empathy and active mercy.",
    core_bn: "তদুপরি সে যেন তাদের অন্তর্ভুক্ত হয় যারা ঈমান এনেছে এবং পরস্পরকে ধৈর্য ও দয়ার উপদেশ দেয়।",
    core_en: "And then to be among those who believed and advised one another to patience and advised one another to compassion."
  },
  18: {
    bn: "তারাই তো সেই পরম সৌভাগ্যবান ও পুণ্যবান ডানপন্থী দল (উলা-ইকা আসহা-বুল মাইমানাহ - ulā’ika aṣḥābu l-maymanah)।",
    en: "Those are the companions of the right hand—the people of ultimate felicity, righteousness, and honor (ulā’ika aṣḥābu l-maymanah).",
    lexicon: "Root ي-م-ن (y-m-n): right hand; state of equilibrium, blessing, and success.",
    core_bn: "তারাই ডানপন্থী সৌভাগ্যবান দল।",
    core_en: "Those are the companions of the right."
  },
  19: {
    bn: "আর যারা আমার মহাজাগতিক ও ঐশী নিদর্শনসমূহকে অস্বীকার করেছে, তারাই হলো হতভাগা বামপন্থী দল (ওয়াল্লাযীনা কাফারূ বি-আ-য়া-তিনা- হুম আসহা-বুল মাশ’আমাহ - walladhīna kafarū bi-āyātinā hum aṣḥābu l-mash’amah),",
    en: "While those who obstinately repudiated Our manifest divine signs are the companions of the left—the people of wretchedness and ruin (walladhīna kafarū bi-āyātinā hum aṣḥābu l-mash’amah),",
    lexicon: "Root ش-أ-م (sh-'-m): left side, denoting systemic ignominy and debasement.",
    core_bn: "আর যারা আমার আয়াত অস্বীকার করেছে তারাই বামপন্থী হতভাগা দল,",
    core_en: "But they who disbelieved in Our signs - those are the companions of the left."
  },
  20: {
    bn: "তাদেরকে চতুর্দিক হতে অবরুদ্ধ করে ঘিরে রাখবে এক দুর্ভেদ্য প্রজ্বলিত অগ্নিকুণ্ড ( ‘আলাইহিম না-রুম মু’সাদাহ - ‘alayhim nārum mu’ṣadah)।",
    en: "Enveloping over them shall be a sealed, inescapable vault of thermodynamic fire (ʿalayhim nārum mu’ṣadah).",
    lexicon: "Root أ-ص-দ ('-ṣ-d): vaulted closure, inescapable thermal containment.",
    core_bn: "তাদের উপর থাকবে অবরুদ্ধ অগ্নিকুণ্ড।",
    core_en: "Over them will be fire closed in."
  }
};

// ==========================================
// Surah 91: Ash-Shams (15 ayahs)
// ==========================================
const s91 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে স্বয়ং ভাস্বর সূর্য এবং তার প্রদীপ্ত মধ্যাহ্নকালীন আলোকরশ্মি (ওয়াশ-শামসি ওয়া-দুহা-হা- - wash-shamsi wa-ḍuḥāhā),",
    en: "By the sun and its radiant daytime luminescence (wash-shamsi wa-ḍuḥāhā),",
    lexicon: "Root ض-ح-و (ḍ-ḥ-w): bright solar radiance at its apex; thermonuclear emission.",
    core_bn: "শপথ সূর্যের ও তার উজ্জ্বল আলোর,",
    core_en: "By the sun and its brightness,"
  },
  2: {
    bn: "এবং শপথ চন্দ্রের, যখন তা সূর্যের পশ্চাতে আবর্তিত হয়ে প্রতিফলিত আলোয় তাকে অনুসরণ করে (ওয়াল-কামারি ইযা- তালা-হা- - wal-qamari idhā talāhā),",
    en: "And by the moon as it follows it in orbital sequence and reflects its light (wal-qamari idhā talāhā),",
    lexicon: "Root ت-ل-و (t-l-w): orbital succession, reflecting solar light after sunset.",
    core_bn: "এবং চাঁদের যখন তা সূর্যের পেছনে আসে,",
    core_en: "And by the moon when it follows it,"
  },
  3: {
    bn: "এবং শপথ দিবসের, যখন তা সূর্যের ঔজ্জ্বল্যকে সমগ্র ভূমণ্ডলে পূর্ণরূপে উদ্ভাসিত করে (ওয়ান-নাহা-রি ইযা- জাল্লা-হা- - wan-nahāri idhā jallāhā),",
    en: "And by the day as it unveils and makes fully manifest its radiant clarity (wan-nahāri idhā jallāhā),",
    lexicon: "Root ج-ل-و (j-l-w): luminous unveiling of terrestrial landscape through daylight.",
    core_bn: "এবং দিনের যখন তা প্রকাশ করে,",
    core_en: "And by the day when it displays it,"
  },
  4: {
    bn: "এবং শপথ রজনীর, যখন তা সূর্যালোককে অন্ধকারে আচ্ছাদিত ও আবৃত করে নেয় (ওয়াল-লাইলি ইযা- ইয়াগশা-হা- - wal-layli idhā yaghshāhā),",
    en: "And by the night as it shrouds it in darkness and obscures illumination (wal-layli idhā yaghshāhā),",
    lexicon: "Root غ-ش-ي (gh-sh-y): enveloping planetary surface in nocturnal shadows.",
    core_bn: "এবং রাতের যখন তা ঢেকে নেয়,",
    core_en: "And by the night when it covers it,"
  },
  5: {
    bn: "এবং শপথ আকাশমণ্ডলের এবং তাঁর, যিনি তাকে সুদৃঢ় মহাজাগতিক স্থাপত্যে নির্মাণ করেছেন (ওয়াস-সামা-ই ওয়া-মা- বানা-হা- - was-samā’i wa-mā banāhā),",
    en: "And by the celestial canopy and the Divine Agency that engineered its vast architecture (was-samā’i wa-mā banāhā),",
    lexicon: "Root ب-ن-ي (b-n-y): cosmic structural architecture and physical cohesion.",
    core_bn: "এবং আকাশের ও যিনি তা নির্মাণ করেছেন তাঁর,",
    core_en: "And by the sky and He who built it,"
  },
  6: {
    bn: "এবং শপথ পৃথিবীর এবং তাঁর, যিনি তাকে জীবনের উপযোগী করে সুষমভাবে বিস্তৃত করেছেন (ওয়াল-আরদি ওয়া-মা- তাহা-হা- - wal-arḍi wa-mā ṭaḥāhā),",
    en: "And by the earth and the Divine Agency that spread its planetary crust for the flourishing of life (wal-arḍi wa-mā ṭaḥāhā),",
    lexicon: "Root ط-ح-و (ṭ-ḥ-w): expanding, smoothing out planetary topography for biosystems.",
    core_bn: "এবং জমিনের ও যিনি তা বিস্তৃত করেছেন তাঁর,",
    core_en: "And by the earth and He who spread it,"
  },
  7: {
    bn: "এবং শপথ মানবাত্মার ও মানসিক সত্তার এবং তাঁর, যিনি তাকে নিখুঁত ভারসাম্যে সুবিন্যস্ত ও সামঞ্জস্যপূর্ণ করেছেন (ওয়া-নাফসিওঁ ওয়া-মা- সাওয়া-হা- - wa-nafsiw wa-mā sawwāhā),",
    en: "And by the conscious soul and the Divine Agency that calibrated and harmonized its cognitive faculties (wa-nafsiw wa-mā sawwāhā),",
    lexicon: "Root س-و-ي (s-w-y): establishing psychological and moral equilibrium.",
    core_bn: "এবং আত্মার ও যিনি তাকে সুষম করেছেন তাঁর,",
    core_en: "And by the soul and He who proportioned it,"
  },
  8: {
    bn: "অতঃপর তিনি তার অন্তরে তার পাপ ও অবক্ষয়ের পথ এবং তার আত্মরক্ষা ও তাকওয়ার পথকে স্পষ্টরূপে অনুপ্রাণিত ও প্রতিভাত করেছেন (ফা-আলহামাহা- ফুজূরাহা- ওয়া-তাকওয়া-হা- - fa-alhamahā fujūrahā wa-taqwāhā),",
    en: "And inspired into its consciousness discernment of its moral corruption and its protective righteousness (fa-alhamahā fujūrahā wa-taqwāhā),",
    lexicon: "Root ل-ه-م (l-h-m): innate cognitive instinct; ف-ج-ر (f-j-r): moral disintegration; ও-ق-ي (w-q-y): protective ethical mindfulness.",
    core_bn: "অতঃপর তাকে তার পাপ ও পুণ্য অনুধাবনের জ্ঞান দিয়েছেন,",
    core_en: "And inspired it with discernment of its wickedness and its righteousness,"
  },
  9: {
    bn: "নিশ্চয়ই পরম সাফল্য ও উৎকর্ষ লাভ করেছে সেই ব্যক্তি, যে নিজের আত্মাকে নৈতিক ও আধ্যাত্মিকভাবে পরিশুদ্ধ করেছে (কাদ আফলাহা মান যাক্কা-হা- - qad aflaḥa man zakkāhā),",
    en: "He has certainly succeeded and attained flourishing who purifies it through moral discipline and divine alignment (qad aflaḥa man zakkāhā),",
    lexicon: "Root ز-ك-و (z-k-w): nurturing virtue, shedding entropic vices.",
    core_bn: "নিশ্চয়ই সফল হয়েছে সে যে নিজেকে পবিত্র করেছে,",
    core_en: "He has succeeded who purifies it,"
  },
  10: {
    bn: "আর নিশ্চয়ই চরম ব্যর্থতায় ধ্বংস হয়েছে সেই ব্যক্তি, যে নিজের আত্মাকে পাপে কলুষিত ও অবদমিত করেছে (ওয়া-কাদ খা-বা মান দাস্সা-হা- - wa-qad khāba man dassāhā)।",
    en: "And he has certainly failed and suffered ruin who corrupts, degrades, and buries it in darkness (wa-qad khāba man dassāhā).",
    lexicon: "Root د-س-س (d-s-s): burying conscience under layers of sin; ethical degradation.",
    core_bn: "এবং ব্যর্থ হয়েছে সে যে নিজেকে কলুষিত করেছে।",
    core_en: "And he has failed who instills it with corruption."
  },
  11: {
    bn: "প্রাচীন সামূদ জাতি তাদের চরম ঔদ্ধত্য ও সীমালঙ্ঘনের কারণে সত্যের বাণীকে মিথ্যা প্রতিপন্ন করেছিল (কায্যাবাত ছামূদু বিতাওয়া-হা- - kadhdhabat thamūdu bi-ṭaghwāhā),",
    en: "The ancient people of Thamud rejected the truth through their pervasive arrogance and tyrannical rebellion (kadhdhabat thamūdu bi-ṭaghwāhā),",
    lexicon: "Root ط-غ-ي (ṭ-gh-y): rebellion against moral order causing systemic ruin.",
    core_bn: "সামূদ জাতি তাদের সীমালঙ্ঘনের কারণে সত্য অস্বীকার করেছিল,",
    core_en: "Thamud denied by reason of their transgression,"
  },
  12: {
    bn: "যখন তাদের মধ্যকার সবচেয়ে দুর্ভাগা ও চরম পাপাচারী ব্যক্তিটি অপরাধ সাধনে তৎপর হয়ে মাথাচাড়া দিয়ে উঠল (ইযিম বা‘আছা আশকা-হা- - idhi mba‘atha ashqāhā),",
    en: "When the most wretched of them stepped forward to perpetrate the heinous crime (idhi mba‘atha ashqāhā),",
    lexicon: "Root ب-ع-ث (b-'-th): inciting action; ش-ق-و (sh-q-w): supreme moral depravity.",
    core_bn: "যখন তাদের সবচেয়ে হতভাগা লোকটি মাথাচাড়া দিয়ে উঠল,",
    core_en: "When the most wretched of them was sent forth."
  },
  13: {
    bn: "তখন তাদের নিকট আল্লাহর প্রেরিত রাসূল সালেহ বলেছিলেন: 'আল্লাহর এই মোজেজাস্বরূপ উষ্ট্রী এবং তার পানি পানের অধিকারকে সতর্কতার সাথে সংরক্ষণ কর' (ফাকা-লা লাহুম রাসূলুল্লা-হি না-কাতাল্লা-হি ওয়া-সুকইয়া-হা- - fa-qāla lahum rasūlu l-lāhi nāqata l-lāhi wa-suqyāhā),",
    en: "Then the Messenger of Allah (Salih) warned them: 'Respect this miraculous she-camel of Allah and preserve her designated water quota!' (fa-qāla lahum rasūlu l-lāhi nāqata l-lāhi wa-suqyāhā),",
    lexicon: "Root س-ق-ي (s-q-y): equitable hydrological sharing; biological rights of living beings.",
    core_bn: "তখন আল্লাহর রাসূল তাদের বলেছিলেন: আল্লাহর উটনী এবং তার পানি পান করার অধিকার রক্ষা কর,",
    core_en: "And the messenger of Allah said to them: 'Do not harm the she-camel of Allah or prevent her from drinking.'"
  },
  14: {
    bn: "কিন্তু তারা তাকে অবজ্ঞাভরে অস্বীকার করল এবং পা কেটে নির্মমভাবে উটটিকে হত্যা করল; ফলে তাদের প্রতিপালক তাদের এই মহাপাপের কারণে তাদের উপর সর্বগ্রাসী ধ্বংসের মহাবিপর্যয় নামিয়ে দিয়ে সবাইকে সমূলে ধূলিসাৎ করে দিলেন (ফাকায্যাবূহু ফা‘আকারূহা- ফাদামদামা ‘আলাইহিম রাব্বুহুম বিযামবিহিম ফাসাওওয়া-হা- - fa-kadhdhabūhu fa-‘aqarūhā fa-damdama ‘alayhim rabbuhum bi-dhanbihim fa-sawwāhā),",
    en: "Yet they repudiated his counsel and hamstrung her; so their Sustaining Lord crushed them with a devastating cataclysm for their crime and leveled them to the dust in complete extinction (fa-kadhdhabūhu fa-‘aqarūhā fa-damdama ‘alayhim rabbuhum bi-dhanbihim fa-sawwāhā),",
    lexicon: "Root ع-ق-ر ('-q-r): hamstringing/slaughtering; د-م-দ-م (d-m-d-m): pulverized obliteration, crushing into planetary dust.",
    core_bn: "কিন্তু তারা তাকে অস্বীকার করল ও উটটিকে হত্যা করল; ফলে তাদের পাপের কারণে তাদের রব তাদের ধ্বংস করে মাটিতে মিশিয়ে দিলেন,",
    core_en: "But they denied him and hamstrung her. So their Lord brought down destruction upon them for their sin and leveled them."
  },
  15: {
    bn: "এবং তিনি এই অপরাধীদের ধ্বংসাবশেষের কোনো খারাপ পরিণতির আদৌ কোনো আশঙ্কা করেন না (ওয়া-লা- ইয়াখা-ফু ‘উকবা-হা- - wa-lā yakhāfu ‘uqbāhā)।",
    en: "And He harbors no fear whatsoever of any systemic consequence or retribution for executing this cosmic justice (wa-lā yakhāfu ‘uqbāhā).",
    lexicon: "Root ع-ق-ب ('-q-b): consequence, backlash; absolute sovereignty in the execution of natural laws.",
    core_bn: "এবং তিনি এর পরিণতির কোনো ভয় করেন না।",
    core_en: "And He does not fear the consequence thereof."
  }
};

// ==========================================
// Surah 92: Al-Layl (21 ayahs)
// ==========================================
const s92 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে রজনী, যখন তা তার অন্ধকারের চাদরে সমগ্র পৃথিবীকে ঢেকে ফেলে (ওয়াল-লাইলি ইযা- ইয়াগশা- - wal-layli idhā yaghshā),",
    en: "By the night as it envelops and cloaks the terrestrial realm in darkness (wal-layli idhā yaghshā),",
    lexicon: "Root غ-ش-ي (gh-sh-y): covering completely, diurnal photon shielding.",
    core_bn: "শপথ রাতের যখন তা ঢেকে ফেলে,",
    core_en: "By the night when it covers,"
  },
  2: {
    bn: "এবং সাক্ষ্য দিবস, যখন তা সূর্যের দীপ্তিতে সমোজ্জ্বলভাবে প্রকাশিত হয় (ওয়ান-নাহা-রি ইযা- তাজাল্লা- - wan-nahāri idhā tajallā),",
    en: "And by the day as it unveils in full radiance and luminous clarity (wan-nahāri idhā tajallā),",
    lexicon: "Root ج-ل-و (j-l-w): manifest disclosure, atmospheric light diffusion.",
    core_bn: "এবং দিনের যখন তা উদ্ভাসিত হয়,",
    core_en: "And by the day when it shines,"
  },
  3: {
    bn: "এবং শপথ তাঁর, যিনি সৃষ্টি করেছেন পরিপূরক নর এবং নারী—জীবের দ্বৈত লিঙ্গীয় রূপ (ওয়া-মা- খালাকায যাকারা ওয়াল-উনছা- - wa-mā khalaqa dh-dhakara wal-unthā),",
    en: "And by the Divine Agency that engineered the male and the female—the foundational binary complementary sexes of biological life (wa-mā khalaqa dh-dhakara wal-unthā),",
    lexicon: "Root ذ-ك-ر (dh-k-r): male gamete/organism; أ-ن-ث ('-n-th): female; binary biological differentiation across reproductive systems.",
    core_bn: "এবং যিনি পুরুষ ও নারী সৃষ্টি করেছেন তাঁর শপথ,",
    core_en: "And He who created the male and female,"
  },
  4: {
    bn: "নিশ্চয়ই তোমাদের কর্মপ্রচেষ্টা ও জীবনধারা সম্পূর্ণ ভিন্নমুখী ও বৈচিত্র্যময় (ইন্না সা‘ইয়াকুম লাশাত্তা- - inna sa‘yakum la-shattā)।",
    en: "Indeed, your human strivings and life trajectories are fundamentally divergent in nature and outcome (inna sa‘yakum la-shattā).",
    lexicon: "Root ش-ت-ت (sh-t-t): divergent vectors, diametrically opposite moral trajectories.",
    core_bn: "নিশ্চয়ই তোমাদের কর্মপ্রচেষ্টা বিভিন্নমুখী।",
    core_en: "Indeed, your efforts are diverse."
  },
  5: {
    bn: "অতএব যে ব্যক্তি নিঃস্বার্থে সম্পদ দান করে এবং পরম স্রষ্টাকে ভয় করে নিজেকে সংযত রাখে (ফা-আম্মা- মান আ‘তা- ওয়াত্তা কা- - fa-ammā man a‘ṭā wattaqā),",
    en: "Then as for him who gives generously from his wealth and maintains protective reverence (fa-ammā man a‘ṭā wattaqā),",
    lexicon: "Root ع-ط-و ('-ṭ-w): open altruism; ও-ق-ي (w-q-y): mindful self-restraint.",
    core_bn: "কাজেই যে দান করে ও তাকওয়া অবলম্বন করে,",
    core_en: "As for he who gives and fears Allah,"
  },
  6: {
    bn: "এবং পরম কল্যাণ ও ন্যায়সংগত সত্যকে অন্তরে দৃঢ়ভাবে বিশ্বাস করে ও প্রত্যয়ন করে (ওয়া-সাদ্দাকা বিল-হুসনা- - wa-ṣaddaqa bil-ḥusnā),",
    en: "And affirms the supreme truth, goodness, and ultimate moral reward (wa-ṣaddaqa bil-ḥusnā),",
    lexicon: "Root ص-د-ق (ṣ-d-q): cognitive and behavioral verification; ح-س-ن (ḥ-s-n): peak moral excellence.",
    core_bn: "এবং উত্তম বিষয়কে সত্য বলে বিশ্বাস করে,",
    core_en: "And believes in the best reward,"
  },
  7: {
    bn: "আমি অচিরেই তার জন্য সহজ ও পুণ্যময় জীবনের পথকে অত্যন্ত সুগম করে দেব (ফাসানুয়াসসিরুহূ লিল-ইউসরা- - fa-sanuyassiruhū lil-yusrā)।",
    en: "We will facilitate for him the path of effortless harmony and virtuous ease (fa-sanuyassiruhū lil-yusrā).",
    lexicon: "Root ي-س-ر (y-s-r): frictionless alignment, positive moral feedback loop.",
    core_bn: "আমি তার জন্য সহজ পথকে সুগম করে দেব।",
    core_en: "We will ease him toward ease."
  },
  8: {
    bn: "আর পক্ষান্তরে যে ব্যক্তি কৃপণতা করে এবং অহংকারে নিজেকে স্বয়ংসম্পূর্ণ ও অমুখাপেক্ষী মনে করে (ওয়া-আম্মা- মাম বাখিলা ওয়াসতাগনা- - wa-ammā mam bakhila wastaghnā),",
    en: "But as for him who hoards with miserliness and deems himself self-sufficient and independent of truth (wa-ammā mam bakhila wastaghnā),",
    lexicon: "Root ب-خ-ل (b-kh-l): withholding resources; غ-ن-ي (gh-n-y): illusion of complete self-sufficiency.",
    core_bn: "আর যে কৃপণতা করে ও নিজেকে অমুখাপেক্ষী ভাবে,",
    core_en: "But as for he who withholds and considers himself free of need,"
  },
  9: {
    bn: "এবং পরম কল্যাণ ও অবধারিত সত্যকে মিথ্যা মনে করে প্রত্যাখ্যান করে (ওয়া-কায্যাবা বিল-হুসনা- - wa-kadhdhabā bil-ḥusnā),",
    en: "And repudiates the supreme truth and goodness as falsehood (wa-kadhdhabā bil-ḥusnā),",
    lexicon: "Root ك-ذ-ب (k-dh-b): persistent denial of moral reality.",
    core_bn: "এবং উত্তম বিষয়কে মিথ্যা বলে প্রত্যাখ্যান করে,",
    core_en: "And denies the best reward,"
  },
  10: {
    bn: "আমি অচিরেই তার জন্য কঠিন ও সংকটময় ধ্বংসের পথকে সুগম ও নিশ্চিত করে দেব (ফাসানুয়াসসিরুহূ লিল-‘উসরা- - fa-sanuyassiruhū lil-‘usrā)।",
    en: "We will facilitate for him the descending spiral into hardship, conflict, and ruin (fa-sanuyassiruhū lil-‘usrā).",
    lexicon: "Root ع-س-ر ('-s-r): intractable hardship, entropic collapse of character.",
    core_bn: "আমি তার জন্য কঠিন পথকে সহজ করে দেব।",
    core_en: "We will ease him toward difficulty."
  },
  11: {
    bn: "আর যখন সে বিনাশ ও কবরে নিপতিত হবে, তখন তার পুঞ্জীভূত ধন-সম্পদ তার কোনো কাজেই আসবে না (ওয়া-মা- ইউগনী ‘আনহু মা-লুহূ ইযা- তারাদ্দা- - wa-mā yughnī ‘anhu māluhū idhā taraddā)।",
    en: "And of what benefit will his accumulated wealth be to him when he plunges into irreversible destruction (wa-mā yughnī ‘anhu māluhū idhā taraddā)?",
    lexicon: "Root ر-د-ي (r-d-y): fatal downfall, plunging into the grave or hellfire.",
    core_bn: "আর তার ধ্বংসের সময় তার ধনসম্পদ কোনো কাজে আসবে না।",
    core_en: "And what will his wealth avail him when he falls?"
  },
  12: {
    bn: "নিশ্চয়ই সত্য ও হেদায়েতের পথ স্পষ্টভাবে প্রদর্শন করা একান্তই আমার দায়িত্ব (ইন্না ‘আলাইনা- লালহুদা- - inna ‘alaynā la-l-hudā),",
    en: "Indeed, upon Us alone rests the obligation to provide clear divine guidance (inna ‘alaynā la-l-hudā),",
    lexicon: "Root ه-د-ي (h-d-y): infallible universal guidance and moral clarity.",
    core_bn: "নিশ্চয়ই সঠিক পথ দেখানো আমারই দায়িত্ব,",
    core_en: "Indeed, [incumbent] upon Us is guidance."
  },
  13: {
    bn: "এবং নিশ্চয়ই পরকাল এবং ইহকালের একচ্ছত্র মালিকানা ও সার্বভৌমত্ব একমাত্র আমারই (ওয়া-ইন্না লানা- লাল-আ-খিরাতা ওয়াল-ঊলা- - wa-inna lanā la-l-ākhirata wal-ūlā)।",
    en: "And indeed, unto Us alone belongs the ultimate Afterlife and the initial worldly existence (wa-inna lanā la-l-ākhirata wal-ūlā).",
    lexicon: "Comprehensive temporal and eternal sovereignty over all reality.",
    core_bn: "এবং নিশ্চয়ই পরকাল ও ইহকাল আমারই অধীন।",
    core_en: "And indeed, to Us belongs the Hereafter and the first life."
  },
  14: {
    bn: "অতএব আমি তোমাদের প্রজ্বলিত লেলিহান এক অগ্নিশিখা সম্পর্কে সতর্ক করে দিয়েছি (ফা-আনযারতুকুম না-রান তালায্যা- - fa-andhartukum nāran talaẓẓā),",
    en: "So I have forewarned you of a fiercely raging, thermodynamic inferno of blazing fire (fa-andhartukum nāran talaẓẓā),",
    lexicon: "Root ل-ظ-ي (l-ẓ-y): leaping, intensely furious combustion flames.",
    core_bn: "অতএব আমি তোমাদের প্রজ্বলিত আগুন সম্পর্কে সতর্ক করেছি,",
    core_en: "So I have warned you of a Fire which is blazing,"
  },
  15: {
    bn: "যাতে কেবল সেই ব্যক্তিই প্রবেশ করে দগ্ধ হবে, যে চরম হতভাগা ও দুর্ভাগ্যপীড়িত (লা- ইয়াসলা-হা- ইল্লাল আশকা- - lā yaṣlāhā illā l-ashqā),",
    en: "None shall enter to burn therein except the most wretched rebel (lā yaṣlāhā illā l-ashqā),",
    lexicon: "Root ش-ق-و (sh-q-w): extreme obstinacy, self-willed damnation.",
    core_bn: "যার মধ্যে কেবল চরম হতভাগা ছাড়া কেউ প্রবেশ করবে না,",
    core_en: "None will burn therein except the most wretched,"
  },
  16: {
    bn: "যে ব্যক্তি সত্যকে অস্বীকার করেছে এবং সত্য হতে মুখ ফিরিয়ে নিয়েছে (আল্লাযী কায্যাবা ওয়া-তাওয়াল্লা- - alladhī kadhdhaba wa-tawallā)।",
    en: "He who denied the verified truth and turned away in obstinate defiance (alladhī kadhdhaba wa-tawallā).",
    lexicon: "Root ك-ذ-ب (k-dh-b): cognitive rejection; ও-ل-ي (w-l-y): physical and behavioral aversion.",
    core_bn: "যে মিথ্যা বলেছে এবং মুখ ফিরিয়ে নিয়েছে।",
    core_en: "Who had denied and turned away."
  },
  17: {
    bn: "আর তা হতে বহু দূরে নিরাপদে রাখা হবে পরম আল্লাহ-সচেতন ও মুত্তাকী ব্যক্তিকে (ওয়াসাইউজন্নাবুহাল আতকা- - wa-sa-yujannabuhā l-atqā),",
    en: "While safely removed far from it shall be the deeply righteous, God-conscious soul (wa-sa-yujannabuhā l-atqā),",
    lexicon: "Root و-ق-ي (w-q-y): superlative moral shield and preservation.",
    core_bn: "আর তার থেকে দূরে রাখা হবে পরম মুত্তাকীকে,",
    core_en: "But the righteous one will avoid it -"
  },
  18: {
    bn: "যে ব্যক্তি আত্মিক ও নৈতিক পরিশুদ্ধি অর্জনের লক্ষ্যে তার সম্পদ অকাতরে দান করে (আল্লাযী ইউ’তী মা-লাহূ ইয়াতাযাক্কা- - alladhī yu’tī mālahū yatazakkā),",
    en: "He who dispenses his wealth solely to purify his consciousness and foster communal flourishing (alladhī yu’tī mālahū yatazakkā),",
    lexicon: "Root ز-ك-و (z-k-w): purification of self and society through generous redistribution of wealth.",
    core_bn: "যে পরিশুদ্ধ হওয়ার জন্য নিজের ধনসম্পদ দান করে,",
    core_en: "[He] who gives from his wealth to purify himself,"
  },
  19: {
    bn: "এবং তার উপর কারো এমন কোনো অনুগ্রহ বা প্রতিদান নেই যা পরিশোধ করা তার জন্য আবশ্যক (ওয়া-মা- লি-আহাদিন ‘ইনদাহূ মিন নি‘মাতিন তুঝযা- - wa-mā li-aḥadin ‘indahū min ni‘matin tujzā),",
    en: "And possessing no debt of past favor from anyone that he is merely reciprocating (wa-mā li-aḥadin ‘indahū min ni‘matin tujzā),",
    lexicon: "Pure disinterested altruism, untainted by transactional motives.",
    core_bn: "এবং তার কাছে কারো এমন কোনো অনুগ্রহ নেই যার প্রতিদান দিতে হবে,",
    core_en: "And not for anyone who has done him a favor to be rewarded,"
  },
  20: {
    bn: "কেবলমাত্র তার সর্বোচ্চ মহিমান্বিত প্রতিপালকের সন্তুষ্টি ও অনুগ্রহ লাভের উদ্দেশ্যে (ইল্লাব তিগা-আ ওয়াজহি রাব্বিহিল আ‘লা- - illā btighā’a wajhi rabbihi l-a‘lā),",
    en: "Seeking exclusively the sublime countenance and pleasure of his Sustaining Lord, the Most High (illā btighā’a wajhi rabbihi l-a‘lā),",
    lexicon: "Root و-ج-ه (w-j-h): Divine Countenance; highest transcendent focus.",
    core_bn: "একমাত্র তার সর্বোচ্চ রবের সন্তুষ্টি কামনায়,",
    core_en: "But only seeking the countenance of his Lord, Most High."
  },
  21: {
    bn: "এবং অচিরেই সে পরম পরিতৃপ্তি ও অনাবিল আনন্দে সন্তুষ্ট হয়ে যাবে (ওয়া-লাকাওফা ইয়ারদা- - wa-la-sawfa yarḍā)।",
    en: "And he shall surely, without doubt, attain absolute contentment and joy in the divine recompense (wa-la-sawfa yarḍā).",
    lexicon: "Root ر-ض-و (r-ḍ-w): complete serenity, fulfillment in the eternal sanctuary.",
    core_bn: "এবং অচিরেই সে পরম সন্তুষ্ট হবে।",
    core_en: "And he is going to be satisfied."
  }
};

updateSurah(89, s89);
updateSurah(90, s90);
updateSurah(91, s91);
updateSurah(92, s92);

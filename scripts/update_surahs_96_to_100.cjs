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
// Surah 96: Al-'Alaq (19 ayahs)
// ==========================================
const s96 = {
  1: {
    bn: "পাঠ কর তোমার প্রতিপালকের নামে, যিনি সমগ্র মহাবিশ্ব ও অস্তিত্বের প্রথম সূচনা ও সৃষ্টি করেছেন (ইকরা’ বিসমি রাব্বিকাল্লাযী খালাক - iqra’ bismi rabbika lladhī khalaq),",
    en: "Read and investigate in the name of your Sustaining Lord Who originated all physical existence (iqra’ bismi rabbika lladhī khalaq),",
    lexicon: "Root ق-ر-أ (q-r-'): reading, analytical investigation, cognitive decoding; خ-ل-ق (kh-l-q): primordial cosmic genesis.",
    core_bn: "পাঠ কর তোমার রবের নামে যিনি সৃষ্টি করেছেন,",
    core_en: "Recite in the name of your Lord who created -"
  },
  2: {
    bn: "যিনি মানবজাতিকে সৃষ্টি করেছেন মাতৃগর্ভের দেয়ালে সংলগ্ন জরায়ুমুখী ঝুলন্ত ভ্রূণকোষ হতে (খালাকাল ইনসা-না মিন ‘আলাক - khalaqa l-insāna min ‘alaq),",
    en: "Who created the human organism from an implanted, clinging embryo suspended upon the uterine wall (khalaqa l-insāna min ‘alaq),",
    lexicon: "Root ع-ل-ق ('-l-q): clinging, adhering like a leech; blastocyst attaching to the endometrium during early embryogenesis.",
    core_bn: "যিনি মানুষকে সৃষ্টি করেছেন সংলগ্ন ঝুলন্ত ভ্রূণ থেকে,",
    core_en: "Created man from a clinging substance."
  },
  3: {
    bn: "পাঠ কর! আর তোমার প্রতিপালক হলেন পরম সম্মানিত ও সর্বাধিক অনুগ্রহশীল (ইকরা’ ওয়া-রাব্বুকাল আকরাম - iqra’ wa-rabbuka l-akram),",
    en: "Read! And your Sustaining Lord is the Most Bountiful, Generous, and Exalted (iqra’ wa-rabbuka l-akram),",
    lexicon: "Root ك-ر-ম (k-r-m): boundless generosity without depletion.",
    core_bn: "পাঠ কর, আর তোমার রব পরম সম্মানিত ও দাতা,",
    core_en: "Recite, and your Lord is the most Generous -"
  },
  4: {
    bn: "যিনি কলমের মাধ্যমে সংরক্ষিত ও প্রজ্ঞাময় জ্ঞান শিক্ষা দিয়েছেন (আল্লাযী ‘আল্লামা বিল-কালাম - alladhī ‘allama bil-qalam),",
    en: "Who imparted systematic knowledge through the encoded inscription of the pen and codified data (alladhī ‘allama bil-qalam),",
    lexicon: "Root ق-ل-ম (q-l-m): pen, instrument of codified literacy, documentation and knowledge transfer.",
    core_bn: "যিনি কলমের সাহায্যে শিক্ষা দিয়েছেন,",
    core_en: "Who taught by the pen -"
  },
  5: {
    bn: "যিনি মানুষকে শিক্ষা দিয়েছেন এমন জ্ঞান যা সে ইতিপূর্বে কখনোই জানত না ( ‘আল্লামাল ইনসা-না মা- লাম ইয়া‘লাম - ‘allama l-insāna mā lam ya‘lam)।",
    en: "Imparted unto humanity knowledge of reality which they did not previously comprehend (ʿallama l-insāna mā lam ya‘lam).",
    lexicon: "Root ع-ل-ম ('-l-m): exponential cognitive expansion through revelation and scientific inquiry.",
    core_bn: "মানুষকে শিক্ষা দিয়েছেন যা সে জানত না।",
    core_en: "Taught man that which he knew not."
  },
  6: {
    bn: "কখনোই নয়! মানুষ তো অবশ্যই উদ্ধত সীমালঙ্ঘন ও স্বৈরাচারী আচরণ করে থাকে (কাল্লা- ইন্নাল ইনসা-না লায়াতগা- - kallā inna l-insāna la-yaṭghā),",
    en: "Nay, verily the human being transgresses all natural and moral boundaries (kallā inna l-insāna la-yaṭghā),",
    lexicon: "Root ط-غ-ي (ṭ-gh-y): authoritarian rebellion, exceeding balanced limits.",
    core_bn: "কখনোই নয়, মানুষ অবশ্যই সীমালঙ্ঘন করে,",
    core_en: "No! Indeed, man transgresses,"
  },
  7: {
    bn: "যেহেতু সে নিজেকে অর্থসম্পদ ও শক্তিতে স্বয়ংসম্পূর্ণ ও অমুখাপেক্ষী মনে করে (আর রাআ-হুস তাগনা- - ar ra’āhu staghnā)।",
    en: "Because he illusory perceives himself as totally self-sufficient and independent of higher accountability (ar ra’āhu staghnā).",
    lexicon: "Root غ-ن-ي (gh-n-y): false sense of complete autonomy.",
    core_bn: "কারণ সে নিজেকে অমুখাপেক্ষী মনে করে।",
    core_en: "Because he sees himself self-sufficient."
  },
  8: {
    bn: "অথচ নিশ্চিতভাবেই তোমার প্রতিপালকের দিকেই প্রত্যেকের চূড়ান্ত প্রত্যাবর্তন (ইন্না ইলা- রাব্বিকার রুজ‘আ- - inna ilā rabbika r-ruj‘ā)।",
    en: "Indeed, unto your Sustaining Lord is the ultimate and unavoidable return of all existence (inna ilā rabbika r-ruj‘ā).",
    lexicon: "Root ر-ج-ع (r-j-'): systemic return to origin for final reckoning.",
    core_bn: "নিশ্চয়ই তোমার রবের দিকেই ফিরে যেতে হবে।",
    core_en: "Indeed, to your Lord is the return."
  },
  9: {
    bn: "তুমি কি তাকে প্রত্যক্ষ করেছ যে ঔদ্ধত্যের সাথে বাধা প্রদান করে (আরা’আইতাল লাযী ইয়ানহা- - ara’ayta lladhī yanhā),",
    en: "Have you observed the obstinate oppressor who forbids and prevents (ara’ayta lladhī yanhā),",
    lexicon: "Root ن-ه-ي (n-h-y): prohibiting, active obstruction of spiritual duty.",
    core_bn: "তুমি কি তাকে দেখেছ যে বাধা দেয়,",
    core_en: "Have you seen the one who forbids,"
  },
  10: {
    bn: "এক নিষ্ঠাবান বান্দাকে, যখন সে সালাতে একাগ্রভাবে দাঁড়িয়ে প্রার্থনা করে ( ‘আবদান ইযা- সাল্লা- - ‘abdan idhā ṣallā)?",
    en: "A devoted servant of Allah when he aligns himself in prayer and conscious devotion (ʿabdan idhā ṣallā)?",
    lexicon: "Root ص-ل-و (ṣ-l-w): prayer, conscious connection with the Divine.",
    core_bn: "এক বান্দাকে যখন সে সালাত আদায় করে?",
    core_en: "A servant when he prays?"
  },
  11: {
    bn: "তুমি কি ভেবে দেখেছ, যদি সেই বান্দা সত্য ও হেদায়েতের সরল পথে প্রতিষ্ঠিত থাকে (আরা’আইতা ইন কা-না ‘আলাল হুদা- - ara’ayta in kāna ‘alā l-hudā),",
    en: "Have you considered if that persecuted servant is firmly established upon true guidance (ara’ayta in kāna ‘alā l-hudā),",
    lexicon: "Root ه-د-ي (h-d-y): authentic guidance grounded in divine reality.",
    core_bn: "তুমি কি ভেবেছ, যদি সে সঠিক পথে থাকে,",
    core_en: "Have you seen if he is upon guidance,"
  },
  12: {
    bn: "কিংবা সে সমাজকে আল্লাহভীতি ও তাকওয়া অবলম্বনের সৎ নির্দেশ প্রদান করে থাকে (আও আমারা বিত-তাকওয়া- - aw amara bit-taqwā)?",
    en: "Or if he commands and inspires protective moral mindfulness and righteous equilibrium (aw amara bit-taqwā)?",
    lexicon: "Root و-ق-ي (w-q-y): protective conscientiousness and moral restraint.",
    core_bn: "অথবা তাকওয়ার নির্দেশ দেয়?",
    core_en: "Or enjoins righteousness?"
  },
  13: {
    bn: "তুমি কি ভেবে দেখেছ, যদি সেই নিষেধকারী অহংকারে সত্যকে প্রত্যাখ্যান করে এবং মুখ ফিরিয়ে নেয় (আরা’আইতা ইন কায্যাবা ওয়া-তাওয়াল্লা- - ara’ayta in kadhdhaba wa-tawallā),",
    en: "Have you considered if that obstinate denier repudiates the truth and turns away in defiance (ara’ayta in kadhdhaba wa-tawallā),",
    lexicon: "Root ك-ذ-ব (k-dh-b): denial of verified truth; و-ل-ي (w-l-y): aversion.",
    core_bn: "তুমি কি ভেবেছ, যদি সে সত্য অস্বীকার করে ও মুখ ফিরিয়ে নেয়,",
    core_en: "Have you seen if he denies and turns away -"
  },
  14: {
    bn: "সে কি জানে না যে, আল্লাহ তার প্রতিটি কার্যকলাপ প্রত্যক্ষভাবে দেখছেন (আলাম ইয়া‘লাম বি-আন্নাল্লা-হা ইয়ারা- - alam ya‘lam bi-annallāha yarā)?",
    en: "Does he not comprehend that Allah observes all things with continuous, exhaustive surveillance (alam ya‘lam bi-annallāha yarā)?",
    lexicon: "Root ر-أ-ي (r-'-y): absolute divine omniscience over every human deed.",
    core_bn: "সে কি জানে না যে আল্লাহ সবকিছু দেখছেন?",
    core_en: "Does he not know that Allah sees?"
  },
  15: {
    bn: "কখনোই নয়! সে যদি এই অবাধ্যতা হতে বিরত না হয়, তবে আমি অবশ্যই তাকে মস্তিষ্কের অগ্রভাগ—তার সম্মুখ কপালের চুলগুচ্ছ ধরে হেঁচড়ে টানব (কাল্লা- লা’ইল লাম ইয়ানতাহি লানাসফা‘আম বিন-না-সিয়াহ - kallā la’il lam yantahi la-nasfa‘am bin-nāṣiyah),",
    en: "Nay! If he does not desist, We shall surely seize him decisively by the prefrontal cortex—his executive forelock (kallā la’il lam yantahi la-nasfa‘am bin-nāṣiyah),",
    lexicon: "Root س-ف-ع (s-f-'): violent dragging/seizure; ن-ص-ي (n-ṣ-y): prefrontal cortex, the neurological seat of intentional decision-making, deceit and moral agency.",
    core_bn: "কখনোই নয়! সে বিরত না হলে আমি অবশ্যই তার কপালের সামনের অংশ ধরে হেঁচড়ে নেব,",
    core_en: "No! If he does not desist, We will surely drag him by the forelock -"
  },
  16: {
    bn: "সেই চরম মিথ্যাবাদী, ইচ্ছাকৃত পাপাচারী মস্তিষ্কের সম্মুখভাগ (না-সিয়াতিন কা-যিবাতিন খা-তি’আহ - nāṣiyatin kādhibatin khāṭi’ah)! ",
    en: "A lying, persistently sinful prefrontal forelock that plans deception and intentional error (nāṣiyatin kādhibatin khāṭi’ah)!",
    lexicon: "Precise neurological attribution: the frontal lobe generating cognitive deceit (kādhibah) and conscious sin (khāṭi'ah).",
    core_bn: "মিথ্যাচারী, পাপাচারী কপাল!",
    core_en: "A lying, sinning forelock."
  },
  17: {
    bn: "অতএব সে তার পরিষদ, রাজনৈতিক সমর্থক ও পরিষদবর্গকে আহ্বান করুক (ফালইয়াদ‘উ না-দিয়াহ - fal-yad‘u nādiyah),",
    en: "Then let him summon his worldly council, political allies, and assemblies (fal-yad‘u nādiyah),",
    lexicon: "Root ن-د-و (n-d-w): council assembly, collective political faction.",
    core_bn: "কাজেই সে তার পরিষদকে ডাকুক,",
    core_en: "Then let him call his associates;"
  },
  18: {
    bn: "অচিরেই আমি শাস্তি কার্যকরকারী পরাক্রমশালী ফেরেশতাদের তলব করব (সানাদ‘উয যাবা-নিয়াহ - sanad‘u z-zabāniyah),",
    en: "We shall summon the stern, inescapable executive angels of retribution (sanad‘u z-zabāniyah),",
    lexicon: "Root ز-ب-ن (z-b-n): forceful wardens executing deterministic divine judgment.",
    core_bn: "আমিও শাস্তির ফেরেশতাদের ডাকব।",
    core_en: "We will call the angels of Hell."
  },
  19: {
    bn: "কখনোই নয়! তুমি তার কোনো হুকুম বা নিষেধ মান্য করবে না; বরং তুমি বিনীতভাবে সিজদায় অবনত হও এবং তোমার প্রতিপালকের পরম সান্নিধ্যে নৈকট্য লাভ কর (কাল্লা- লা- তুতি‘হু ওয়াসজুদ ওয়াকতারিব - kallā lā tuṭi‘hu wasjud waqtarib)।",
    en: "Nay! Never obey or yield unto him; but prostrate in humble submission and draw near unto your Sustaining Lord (kallā lā tuṭi‘hu wasjud waqtarib).",
    lexicon: "Root س-ج-দ (s-j-d): total submission; ق-ر-ب (q-r-b): drawing near to the divine source of peace.",
    core_bn: "কখনোই নয়! তুমি তার কথা শুনবে না; সিজদা কর এবং নৈকট্য অর্জন কর।",
    core_en: "No! Do not obey him. But prostrate and draw near to Allah."
  }
};

// ==========================================
// Surah 97: Al-Qadr (5 ayahs)
// ==========================================
const s97 = {
  1: {
    bn: "নিশ্চয়ই আমি এই কুরআন অবতীর্ণ করেছি মহিমান্বিত ক্বদরের রজনীতে—যে রাত মহাজাগতিক ভাগ্য ও পরিমাপের সুনির্দিষ্ট ক্ষণ (ইন্না- আনযালনা-হু ফী লাইলাতিল কাদর - innā anzalnāhu fī laylati l-qadr),",
    en: "Indeed, We initiated the descent of this divine revelation in the Night of Cosmic Destiny and Quantum Calibration (innā anzalnāhu fī laylati l-qadr),",
    lexicon: "Root ق-د-ر (q-d-r): precise quantitative determination, supreme cosmic honor and destiny.",
    core_bn: "নিশ্চয়ই আমি একে কদরের রাতে নাযিল করেছি,",
    core_en: "Indeed, We sent the Quran down during the Night of Decree."
  },
  2: {
    bn: "এবং কিসে তোমাকে উপলব্ধি করাবে সেই মহিমান্বিত ক্বদরের রজনী কী (ওয়া-মা- আদরা-কা মা- লাইলাতুল কাদর - wa-mā adrāka mā laylatu l-qadr)?",
    en: "And what can convey to you the transcendent magnitude of the Night of Destiny (wa-mā adrāka mā laylatu l-qadr)?",
    lexicon: "Interrogation emphasizing the extraordinary spiritual and cosmic significance.",
    core_bn: "কিসে তোমাকে জানাবে কদরের রাত কী?",
    core_en: "And what can make you know what is the Night of Decree?"
  },
  3: {
    bn: "ক্বদরের এই এক রজনী হাজার মাসের চেয়েও অধিক কল্যাণময় ও উৎকৃষ্ট (লাইলাতুল কাদরি খাইরুম মিন আলফি শাহর - laylatu l-qadri khayrum min alfi shahr),",
    en: "The Night of Destiny is superior in spiritual value and divine convergence to a thousand months (laylatu l-qadri khayrum min alfi shahr),",
    lexicon: "Over 83 years of continuous lifetime worship concentrated into a single transformative temporal window.",
    core_bn: "কদরের রাত হাজার মাসের চেয়েও শ্রেষ্ঠ,",
    core_en: "The Night of Decree is better than a thousand months."
  },
  4: {
    bn: "সে রাতে ফেরেশতাগণ এবং পরম রূহ (জিবরাঈল) তাঁদের প্রতিপালকের অনুমতিক্রমে প্রতিটি মহাজাগতিক বিধান ও আদেশের দায়িত্ব নিয়ে অবতরণ করে (তানায্যালুল মালা-ইকাতু ওয়ার-রূহু ফীহা- বি-ইযনি রাব্বিহিম মিন কুল্লি আমর - tanazzalu l-malā’ikatu war-rūḥu fīhā bi-idhni rabbihim min kulli amr),",
    en: "Therein descend the celestial angels and the supreme Spirit (Gabriel) by leave of their Sustaining Lord with every decreed cosmic ordinance (tanazzalu l-malā’ikatu war-rūḥu fīhā bi-idhni rabbihim min kulli amr),",
    lexicon: "Root ن-ز-ل (n-z-l): dimensional descent; ر-و-ح (r-w-ḥ): the Holy Spirit; أ-م-ر ('-m-r): cosmic decrees of universal balance.",
    core_bn: "সে রাতে ফেরেশতা ও রূহ তাদের রবের নির্দেশে সমস্ত আদেশ নিয়ে অবতীর্ণ হয়,",
    core_en: "The angels and the Spirit descend therein by permission of their Lord for every matter."
  },
  5: {
    bn: "তা এক অনাবিল শান্তি, নিরাপত্তা ও পরম কল্যাণ—যা অবিরাম বিরাজ করে ঊষার আলোকচ্ছটা উদিত হওয়া পর্যন্ত (সালা-মুন হিয়া হাত্তা- মাতলা‘ইল ফাজর - salāmun hiya ḥattā maṭla‘i l-fajr)।",
    en: "Peace, security, and absolute divine harmony it is, prevailing continuously until the emergence of the dawn (salāmun hiya ḥattā maṭla‘i l-fajr).",
    lexicon: "Root س-ل-ম (s-l-m): complete systemic peace and homeostatic balance; ط-ل-ع (ṭ-l-'): ascent of dawn photons.",
    core_bn: "তা এক পরম শান্তি, যা ফজর উদয় পর্যন্ত অব্যাহত থাকে।",
    core_en: "Peace it is until the emergence of dawn."
  }
};

// ==========================================
// Surah 98: Al-Bayyinah (8 ayahs)
// ==========================================
const s98 = {
  1: {
    bn: "ঐশী কিতাবপ্রাপ্তদের মধ্যকার সত্যপ্রত্যাখ্যানকারী কাফিরগণ এবং অংশীবাদী মুশরিকরা কখনোই তাদের বিভ্রান্তি হতে সরে আসার ছিল না, যতক্ষণ না তাদের নিকট এক সুস্পষ্ট প্রত্যক্ষ প্রমাণ উপস্থিত হতো (লাম ইয়াকুনিল লাযীনা কাফারূ মিন আহলিল কিতা-বি ওয়াল-মুশরিকীনা মুনফাক্কীনা হাত্তা- তা’তিয়াহুমুল বাইয়্যিনাহ - lam yakuni lladhīna kafarū min ahli l-kitābi wal-mushrikīna munfakkīna ḥattā ta’tiyahumu l-bayyinah),",
    en: "Those who disbelieved among the People of the Scripture and the polytheists were not to abandon their entrenched dogmas until there came unto them the manifest, empirical proof (lam yakuni lladhīna kafarū min ahli l-kitābi wal-mushrikīna munfakkīna ḥattā ta’tiyahumu l-bayyinah),",
    lexicon: "Root ف-ك-ك (f-k-k): dislodging entrenched dogmas; ب-ي-ن (b-y-n): clear empirical verification.",
    core_bn: "কিতাবি ও মুশরিক কাফিররা বিরত হওয়ার ছিল না যতক্ষণ না স্পষ্ট প্রমাণ আসত,",
    core_en: "Those who disbelieved were not to be parted from their disbelief until there came to them clear evidence -"
  },
  2: {
    bn: "আল্লাহর পক্ষ হতে প্রেরিত একজন সত্যবাদী রাসূল, যিনি তিলাওয়াত করেন সম্পূর্ণ নিষ্কলুষ ও পবিত্র ঐশী গ্রন্থসমূহ (রাসূলুম মিনাল্লা-হি ইয়াতলূ সুহুফাম মুতাহহারাহ - rasūlum minallāhi yatlū ṣuḥufam muṭahharah),",
    en: "A Messenger from Allah reciting immaculate, thoroughly purified scriptures (rasūlum minallāhi yatlū ṣuḥufam muṭahharah),",
    lexicon: "Root ط-ه-ر (ṭ-h-r): immaculate purity, completely shielded from myth or distortion.",
    core_bn: "আল্লাহর পক্ষ থেকে একজন রাসূল, যিনি পবিত্র গ্রন্থ তিলাওয়াত করেন,",
    core_en: "A Messenger from Allah, reciting purified scriptures,"
  },
  3: {
    bn: "যাতে রয়েছে সুদৃঢ়, চিরন্তন ও নির্ভুল বিধানাবলি (ফীহা- কুতুবুন কাইয়্যিমাহ - fīhā kutubun qayyimah)।",
    en: "Containing immutable, upright, and equitable universal statutes of truth (fīhā kutubun qayyimah).",
    lexicon: "Root ق-و-ম (q-w-m): upright, steadfast principles governing individual and societal flourishing.",
    core_bn: "যাতে রয়েছে নির্ভুল ও শাশ্বত বিধান।",
    core_en: "Within which are correct writings."
  },
  4: {
    bn: "আর যাদের কিতাব দেওয়া হয়েছিল তারা তো কেবল তাদের নিকট সুস্পষ্ট অকাট্য সত্য আসার পরেই পরস্পর বিচ্ছিন্ন ও দল-উপদলে বিভক্ত হয়েছিল (ওয়া-মা- তাফাররাকাল লাযীনা ঊতুল কিতা-বা ইল্লা- মিম বা‘দি মা- জা-আতহুমুল বাইয়্যিনাহ - wa-mā tafarraqa lladhīna ūtū l-kitāba illā mim ba‘di mā jā’athumu l-bayyinah)।",
    en: "And those who were given the Scripture did not divide into factional schisms except after the clear empirical proof had reached them (wa-mā tafarraqa lladhīna ūtū l-kitāba illā mim ba‘di mā jā’athumu l-bayyinah).",
    lexicon: "Root ف-ر-ق (f-r-q): sectarian divergence driven by tribal and egoistic motives despite clear evidence.",
    core_bn: "কিতাবিরা বিভক্ত হয়েছিল কেবল স্পষ্ট প্রমাণ পাওয়ার পরেই।",
    core_en: "Nor did those who were given the Scripture become divided until after there had come to them clear evidence."
  },
  5: {
    bn: "অথচ তাদের এছাড়া অন্য কোনো আদেশ দেওয়া হয়নি যে, তারা একনিষ্ঠ খাঁটি চিত্তে একমাত্র আল্লাহর ইবাদত করবে, যাবতীয় মিথ্যা হতে মুখ ফিরিয়ে সত্যে অবিচল থাকবে, সালাত কায়েম করবে এবং যাকাত আদায় করবে; আর এটাই হলো শাশ্বত ও ভারসাম্যপূর্ণ সত্য জীবনবিধান (ওয়া-মা- উমিরূ ইল্লা- লিইয়া‘বুদুল্লা-হা মুখলিসীনা লাহুদ্ দীনা হুনাফা-আ ওয়া-ইউকীমুস সালা-তা ওয়া-ইউ’তুয যাকা-তা ওয়া-যা-লিকা দীনুল কাইয়্যিমাহ - wa-mā umirū illā li-ya‘budullāha mukhliṣīna lahu d-dīna ḥunafā’a wa-yuqīmu ṣ-ṣalāta wa-yu’tu z-zakāta wa-dhālika dīnu l-qayyimah)।",
    en: "And they were commanded nothing else but to worship Allah in sincere devotion, turning away from all falsehood onto pure monotheism, establish conscious prayer, and dispense purifying social wealth; and that is the enduring, upright religion (wa-mā umirū illā li-ya‘budullāha mukhliṣīna lahu d-dīna ḥunafā’a wa-yuqīmu ṣ-ṣalāta wa-yu’tu z-zakāta wa-dhālika dīnu l-qayyimah).",
    lexicon: "Root ح-ن-ف (ḥ-n-f): uncompromising monotheism; خ-ل-ص (kh-l-ṣ): absolute sincerity.",
    core_bn: "তাদের আদেশ দেওয়া হয়েছিল একনিষ্ঠভাবে আল্লাহর ইবাদত করতে, সালাত কায়েম করতে ও যাকাত দিতে; এটাই সঠিক দ্বীন।",
    core_en: "And they were not commanded except to worship Allah, sincere to Him in religion, upright, and to establish prayer and give zakah. And that is the correct religion."
  },
  6: {
    bn: "নিশ্চয়ই কিতাবধারীদের মধ্যকার কাফিরগণ এবং অংশীবাদী মুশরিকরা অনন্তকাল প্রজ্বলিত জাহান্নামের অগ্নিকুণ্ডে অবস্থান করবে; তারাই তো সমগ্র সৃষ্টির মধ্যে চরম নিকৃষ্ট ও অধম (ইন্নাল্লাযীনা কাফারূ মিন আহলিল কিতা-বি ওয়াল-মুশরিকীনা ফী না-রি জাহান্নামা খা-লিদীনা ফীহা- উলা-ইকা হুম শাররুল বারিয়্যাহ - inna lladhīna kafarū min ahli l-kitābi wal-mushrikīna fī nāri jahannama khālidīna fīhā ulā’ika hum sharru l-bariyyah)।",
    en: "Indeed, those who stubbornly disbelieve among the People of the Scripture and the polytheists shall abide in the Fire of Hell; they are the most degraded of all creation (inna lladhīna kafarū min ahli l-kitābi wal-mushrikīna fī nāri jahannama khālidīna fīhā ulā’ika hum sharru l-bariyyah).",
    lexicon: "Root ب-ر-أ (b-r-'): biological creation; moral corruption reducing conscious humans below non-conscious entities.",
    core_bn: "কিতাবি ও মুশরিক কাফিররা জাহান্নামে চিরকাল থাকবে; তারাই সৃষ্টির নিকৃষ্টতম।",
    core_en: "Indeed, they who disbelieved among the People of the Scripture and the polytheists will be in the fire of Hell, abiding eternally therein. Those are the worst of creatures."
  },
  7: {
    bn: "নিশ্চয়ই যারা পরম সত্যে ঈমান এনেছে এবং পরিশুদ্ধ সৎকর্ম সম্পাদন করেছে, তারাই হলো সমগ্র সৃষ্টির মধ্যে সর্বশ্রেষ্ঠ ও সর্বোত্তম (ইন্নাল্লাযীনা আ-মানূ ওয়া-‘আমিলুস সা-লিহা-তি উলা-ইকা হুম খাইরুল বারিয়্যাহ - inna lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti ulā’ika hum khayru l-bariyyah)।",
    en: "Indeed, those who attained faith and performed righteous harmonizing deeds; they are the supreme and most noble of all creation (inna lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti ulā’ika hum khayru l-bariyyah).",
    lexicon: "Root خ-ي-ر (kh-y-r): supreme moral excellence; peak evolutionary realization of human purpose.",
    core_bn: "নিশ্চয়ই যারা ঈমান এনেছে ও সৎকাজ করেছে তারাই সৃষ্টির শ্রেষ্ঠ।",
    core_en: "Indeed, they who have believed and done righteous deeds - those are the best of creatures."
  },
  8: {
    bn: "তাদের প্রতিপালকের নিকট তাদের উপযুক্ত প্রতিদান হলো চিরস্থায়ী বসবাসের ‘আদন জান্নাতসমূহ, যার তলদেশ দিয়ে অবিরাম নদীমালা প্রবাহিত; সেখানে তারা চিরকাল থাকবে; আল্লাহ তাদের প্রতি পরম সন্তুষ্ট এবং তারাও তাঁর প্রতি পরম সন্তুষ্ট; এই মহাসাফল্য তার জন্যই, যে তার প্রতিপালককে ভয় ও গভীর ভক্তিতে সমর্পণ করে (জাযা-উহুম ‘ইনদা রাব্বিহিম জান্না-তু ‘আদনিন তাজরী মিন তাহতিহাল আনহা-রু খা-লিদীনা ফীহা- আবাদা-, রাদিয়াল্লা-হু ‘আনহুম ওয়া-রাদূ ‘আনহু যা-লিকা লিমান খাশিয়া রাব্বাহ - jazā’uhum ‘inda rabbihim jannātu ‘adnin tajrī min taḥtihā l-anhāru khālidīna fīhā abadā, raḍiyallāhu ‘anhum wa-raḍū ‘anhu dhālika li-man khashiya rabbah)।",
    en: "Their reward with their Sustaining Lord is the gardens of perpetual residence beneath which rivers flow, dwelling therein forever; Allah is well-pleased with them and they are well-pleased with Him; that ultimate attainment is for whoever maintains reverent awe of his Sustainer (jazā’uhum ‘inda rabbihim jannātu ‘adnin tajrī min taḥtihā l-anhāru khālidīna fīhā abadā, raḍiyallāhu ‘anhum wa-raḍū ‘anhu dhālika li-man khashiya rabbah).",
    lexicon: "Root ع-د-ن ('-d-n): permanent stability; mutual divine-human contentment rooted in reverence.",
    core_bn: "তাদের রবের কাছে তাদের পুরস্কার চিরস্থায়ী জান্নাত; আল্লাহ তাদের প্রতি সন্তুষ্ট আর তারাও তাঁর প্রতি সন্তুষ্ট; এটি তার জন্য যে রবকে ভয় করে।",
    core_en: "Their reward with their Lord will be gardens of perpetual residence beneath which rivers flow, wherein they will abide forever, Allah being pleased with them and they with Him. That is for whoever has feared his Lord."
  }
};

// ==========================================
// Surah 99: Az-Zalzalah (8 ayahs)
// ==========================================
const s99 = {
  1: {
    bn: "যখন এই পৃথিবীকে তার চরম ও সর্বগ্রাসী মহাকম্পনে প্রকম্পিত করে তোলা হবে (ইযা- যুলযিলাতিল আরদু যিলযা-লাহা- - idhā zulzilati l-arḍu zilzālahā),",
    en: "When the terrestrial earth is convulsed with its supreme, cataclysmic seismic upheaval (idhā zulzilati l-arḍu zilzālahā),",
    lexicon: "Root ز-ل-ز-ل (z-l-z-l): total tectonic convulsion, global resonance fracturing the lithosphere.",
    core_bn: "যখন জমিন তার প্রবল কম্পনে প্রকম্পিত হবে,",
    core_en: "When the earth is shaken with its earthquake,"
  },
  2: {
    bn: "এবং পৃথিবী তার ভূগর্ভের সমুদয় ভারী বোঝা ও অভ্যন্তরীণ উপাদান বাহিরে নিক্ষেপ করে উন্মুক্ত করবে (ওয়া-আখরাজাতিল আরদু আসকা-লাহা- - wa-akhrajati l-arḍu athqālahā),",
    en: "And the earth discharges all its dense internal mineral burdens and hidden contents from within its crust (wa-akhrajati l-arḍu athqālahā),",
    lexicon: "Root ث-ق-ل (th-q-l): heavy geological core and mantle mass, together with biological remnants.",
    core_bn: "এবং জমিন তার ভেতরের বোঝা বের করে দেবে,",
    core_en: "And the earth discharges its burdens,"
  },
  3: {
    bn: "এবং হতভম্ব মানুষ চরম আতঙ্কে চিৎকার করে বলবে: 'এর কী ঘটেছে' (ওয়া-কা-লাল ইনসা-নু মা- লাহা- - wa-qāla l-insānu mā lahā)?",
    en: "And the bewildered human being cries out in shock: 'What has happened to its physical stability' (wa-qāla l-insānu mā lahā)?",
    lexicon: "Cognitive panic as fundamental geophysical assumptions collapse.",
    core_bn: "এবং মানুষ বলবে: এর কী হয়েছে?",
    core_en: "And man says: 'What is wrong with it?'"
  },
  4: {
    bn: "সেদিন এই পৃথিবী তার ওপর সংঘটিত সমগ্র ঐতিহাসিক বিবরণ ও তথ্য পুঙ্খানুপুঙ্খ ব্যক্ত করবে (ইয়াওমাইযিন তুহাদ্দিছু আখবা-রাহা- - yawma’idhin tuḥaddithu akhbārahā),",
    en: "On that Day the planetary surface shall forensically recount its stored historical record of all human actions enacted upon it (yawma’idhin tuḥaddithu akhbārahā),",
    lexicon: "Root خ-ب-ر (kh-b-r): encoded physical and energetic record imprinted upon terrestrial atoms.",
    core_bn: "সেদিন জমিন তার সমস্ত বৃত্তান্ত বর্ণনা করবে,",
    core_en: "That Day, it will report its news,"
  },
  5: {
    bn: "কারণ তোমার প্রতিপালক তাকে এই প্রকাশ ও সাক্ষ্যের জন্য সরাসরি আদেশ ও নির্দেশ প্রদান করেছেন (বি-আন্না রাব্বাকা আওহা- লাহা- - bi-anna rabbaka awḥā lahā)।",
    en: "Because your Sustaining Lord has directly inspired and commanded it to disclose its reality (bi-anna rabbaka awḥā lahā).",
    lexicon: "Root و-ح-ي (w-ḥ-y): direct sovereign decree animating physical laws.",
    core_bn: "কারণ তোমার রব তাকে আদেশ করেছেন।",
    core_en: "Because your Lord has commanded it."
  },
  6: {
    bn: "সেদিন সমগ্র মানুষ বিভিন্ন শ্রেণিতে বিভক্ত হয়ে দলে দলে সমবেত হবে, যেন তাদের কৃতকর্মের প্রকৃত রূপ তাদের দেখানো যায় (ইয়াওমাইযিয় ইয়াসদুরুন না-সু আশতা-তাল লিইউরাও আ‘মা-লাহুম - yawma’idhiy yaṣduru n-nāsu ashtātal li-yuraw a‘mālahum)।",
    en: "On that Day humanity shall emerge in diverse, sorted cohorts to be shown the transparent reality of their lifetime deeds (yawma’idhiy yaṣduru n-nāsu ashtātal li-yuraw a‘mālahum).",
    lexicon: "Root ص-د-ر (ṣ-d-r): emerging from source; ش-ت-ت (sh-t-t): differentiated according to ethical vectors.",
    core_bn: "সেদিন মানুষ দলে দলে বের হবে যাতে তাদের আমল তাদের দেখানো যায়।",
    core_en: "That Day, the people will depart separated [into categories] to be shown their deeds."
  },
  7: {
    bn: "অতএব যে ব্যক্তি অণু পরিমাণ কিংবা একটি অতিপারমাণবিক কণার সমপরিমাণও নেক কাজ করবে, সে তা স্বচক্ষে প্রত্যক্ষ করবে (ফামাই ইয়া‘মাল মিছকা-লা যাররাতিন খাইরাই যারাহ - fa-may ya‘mal mithqāla dharratin khayray yarah),",
    en: "So whoever performs even an infinitesimal, subatomic particle’s weight of good shall behold it manifested (fa-may ya‘mal mithqāla dharratin khayray yarah),",
    lexicon: "Root ذ-ر-ر (dh-r-r): subatomic quantum particle, absolute baseline of mass; mathematically non-zero accounting.",
    core_bn: "অতএব কেউ অণু পরিমাণও সৎকাজ করলে সে তা দেখবে,",
    core_en: "So whoever does an atom's weight of good will see it,"
  },
  8: {
    bn: "এবং যে ব্যক্তি অণু পরিমাণ কিংবা একটি অতিপারমাণবিক কণার সমপরিমাণও মন্দ কাজ করবে, সেও তা স্বচক্ষে প্রত্যক্ষ করবে (ওয়া-মাই ইয়া‘মাল মিছকা-লা যাররাতিন শাররাই যারাহ - wa-may ya‘mal mithqāla dharratin sharray yarah)।",
    en: "And whoever performs even an infinitesimal, subatomic particle’s weight of evil shall behold it manifested (wa-may ya‘mal mithqāla dharratin sharray yarah).",
    lexicon: "Conservation of ethical mass and consequence down to the single quantum particle.",
    core_bn: "এবং কেউ অণু পরিমাণও অসৎকাজ করলে সেও তা দেখবে।",
    core_en: "And whoever does an atom's weight of evil will see it."
  }
};

// ==========================================
// Surah 100: Al-'Adiyat (11 ayahs)
// ==========================================
const s100 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে সেই অশ্বারোহী দ্রুতগামী দল, যারা ঊর্ধ্বশ্বাসে হাঁপাতে হাঁপাতে তীব্র গতিতে ধাবিত হয় (ওয়াল-‘আ-দিয়া-তি দাবহা- - wal-‘ādiyāti ḍabḥā),",
    en: "By the swift chargers panting and snorting in dynamic, high-velocity gallop (wal-‘ādiyāti ḍabḥā),",
    lexicon: "Root ع-د-و ('-d-w): rapid sprinting; ض-ب-ح (ḍ-b-ḥ): pulmonary panting under kinetic exertion.",
    core_bn: "শপথ সেই দ্রুতগামী অশ্বসমূহের যারা হাঁপাতে হাঁপাতে দৌড়ায়,",
    core_en: "By the racers, panting,"
  },
  2: {
    bn: "অতঃপর কঠিন ভূমিতে ক্ষুরের তীব্র ঘর্ষণে অগ্নিস্ফুলিঙ্গ বিচ্ছুরণ ঘটায় (ফাল-মূরিয়া-তি কাদহা- - fal-mūriyāti qadḥā),",
    en: "And striking fiery sparks through intense friction of their hooves upon bedrock (fal-mūriyāti qadḥā),",
    lexicon: "Root و-ر-ي (w-r-y): producing fire; ق-د-ح (q-d-ḥ): frictional kinetic impact generating thermal sparks.",
    core_bn: "অতঃপর খুরের ঘর্ষণে আগুন ছড়ায়,",
    core_en: "And the producers of sparks [when] striking,"
  },
  3: {
    bn: "অতঃপর প্রত্যুষের আলোকচ্ছটায় ক্ষিপ্র আক্রমণ পরিচালনা করে (ফাল-মুগী-রা-তি সুবহা- - fal-mughīrāti ṣubḥā),",
    en: "And launching swift offensive raids at the break of dawn (fal-mughīrāti ṣubḥā),",
    lexicon: "Root غ-و-ر (gh-w-r): dynamic tactical charge in diurnal transition.",
    core_bn: "অতঃপর প্রভাতে হঠাৎ আক্রমণ চালায়,",
    core_en: "And the chargers at dawn,"
  },
  4: {
    bn: "ফলে সে সময় প্রচণ্ড গতিবেগে ধূলিপটলের ঝড় উৎক্ষিপ্ত করে (ফা-আছারনা বিহী নাক‘আ- - fa-atharna bihī naq‘ā),",
    en: "Raising thereby dense clouds of billowing kinetic dust in their trail (fa-atharna bihī naq‘ā),",
    lexicon: "Root ن-ق-ع (n-q-'): aerodynamic dust vortex raised by sudden rapid acceleration.",
    core_bn: "এবং সে সময় ধূলি উড়ায়,",
    core_en: "Stirring up thereby [clouds of] dust,"
  },
  5: {
    bn: "অতঃপর অতর্কিতে বিপক্ষের জনসমাবেশের একেবারে কেন্দ্রে ঢুকে পড়ে (ফা-ওয়াসাতনা বিহী জাম‘আ- - fa-wasaṭna bihī jam‘ā),",
    en: "Penetrating thereby directly into the very center of the opposing assembly (fa-wasaṭna bihī jam‘ā),",
    lexicon: "Root ও-س-ط (w-s-ṭ): breaching defensive perimeters to strike the structural core.",
    core_bn: "অতঃপর দলের কেন্দ্রস্থলে ঢুকে পড়ে,",
    core_en: "Arriving thereby in the center collectively,"
  },
  6: {
    bn: "নিশ্চয়ই মানুষ তার প্রতিপালকের প্রতি বড়ই অকৃতজ্ঞ ও চরম অস্বীকৃতিপরায়ণ (ইন্নাল ইনসা-না লিরাব্বিহী লাকানূদ - inna l-insāna li-rabbihī la-kanūd),",
    en: "Indeed, the human being is persistently ungrateful and defiant toward his Sustaining Lord (inna l-insāna li-rabbihī la-kanūd),",
    lexicon: "Root ك-ن-দ (k-n-d): obstinate ingratitude, enumerating afflictions while concealing endless bounties.",
    core_bn: "নিশ্চয়ই মানুষ তার রবের প্রতি চরম অকৃতজ্ঞ,",
    core_en: "Indeed mankind, to his Lord, is ungrateful."
  },
  7: {
    bn: "এবং সে নিজেই নিজের আচরণ ও কর্মের মাধ্যমে এর উপর এক প্রত্যক্ষ সাক্ষী (ওয়া-ইন্নাহূ ‘আলা- যা-লিকা লাশাহীদ - wa-innahū ‘alā dhālika la-shahīd),",
    en: "And indeed, he himself is an undeniable eyewitness to this reality through his own actions (wa-innahū ‘alā dhālika la-shahīd),",
    lexicon: "Behavioral evidence acting as self-indicting testimony.",
    core_bn: "এবং সে নিজেই এ বিষয়ে সাক্ষী,",
    core_en: "And indeed, to that he is to witness."
  },
  8: {
    bn: "এবং নিশ্চয়ই পার্থিব ধন-সম্পদ ও মূলধনের মোহগ্রস্ত ভালোবাসায় সে অত্যন্ত আসক্ত ও অন্ধ (ওয়া-ইন্নাহূ লিহুব্বিল খাইরি লাশাদীদ - wa-innahū li-ḥubbi l-khayri la-shadīd)।",
    en: "And indeed, in his intense passion for material wealth and physical capital he is fiercely obsessive (wa-innahū li-ḥubbi l-khayri la-shadīd).",
    lexicon: "Root ش-দ-দ (sh-d-d): excessive grip, hyper-attachment to financial accumulation.",
    core_bn: "এবং সে ধনসম্পদের ভালোবাসায় অত্যন্ত প্রবল।",
    core_en: "And indeed, in the love of wealth, he is intense."
  },
  9: {
    bn: "সে কি তবে জানে না, যখন ভূগর্ভস্থ সমাধিসমূহের অভ্যন্তরে যা কিছু নিহিত রয়েছে তা বের করে পুনরুত্থিত করা হবে (আফালা- ইয়া‘লামু ইযা- বু‘ছিরা মা- ফিল-কুবূর - a-fa-lā ya‘lamu idhā bu‘thira mā fī l-qubūr),",
    en: "Does he not know then, when all that is contained within the biological graves is unearthed and reconstituted (a-fa-lā ya‘lamu idhā bu‘thira mā fī l-qubūr),",
    lexicon: "Root ب-ع-ث-ر (b-'-th-r): overturning matter to reveal somatic remnants.",
    core_bn: "সে কি জানে না যখন কবরে যা আছে তা উত্থিত হবে,",
    core_en: "But does he not know that when the contents of the graves are scattered"
  },
  10: {
    bn: "এবং মানুষের অন্তরের গভীরে গোপন রাখা সমস্ত উদ্দেশ্য ও মানসিক ভাবনাসমূহকে পুঙ্খানুপুঙ্খরূপে যাচাই ও উন্মোচিত করা হবে (ওয়া-হুসসিলা মা- ফিস-সুদূর - wa-ḥuṣṣila mā fī ṣ-ṣudūr),",
    en: "And all hidden motives, neural thoughts, and concealed intents harbored within chests are forensically extracted and cataloged (wa-ḥuṣṣila mā fī ṣ-ṣudūr),",
    lexicon: "Root ح-ص-ল (ḥ-ṣ-l): harvesting, distilling, extracting internal cognitive data.",
    core_bn: "এবং অন্তরে যা গোপন আছে তা উন্মোচিত হবে,",
    core_en: "And that within the breasts is obtained,"
  },
  11: {
    bn: "নিশ্চয়ই তাদের প্রতিপালক সেই মহা বিচারের দিনে তাদের যাবতীয় কর্মকাণ্ড সম্পর্কে পূর্ণরূপে পরিজ্ঞাত ও সম্যক অবগত (ইন্না রাব্বাহুম বিহিম ইয়াওমাইযিল লাখাবীর - inna rabbahum bihim yawma’idhil la-khabīr)।",
    en: "Indeed, their Sustaining Lord on that Day possesses exhaustive, all-encompassing awareness of them (inna rabbahum bihim yawma’idhil la-khabīr).",
    lexicon: "Root خ-ب-ر (kh-b-r): exhaustive quantum and biographical knowledge.",
    core_bn: "নিশ্চয়ই তাদের রব সেদিন তাদের সম্পর্কে পুরোপুরি অবহিত।",
    core_en: "Indeed, their Lord with them, that Day, is [fully] Acquainted."
  }
};

updateSurah(96, s96);
updateSurah(97, s97);
updateSurah(98, s98);
updateSurah(99, s99);
updateSurah(100, s100);

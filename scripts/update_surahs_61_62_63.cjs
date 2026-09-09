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

// Surah 61 (As-Saff)
const s61 = {
  1: {
    bn: "মহাজাগতিক আকাশমণ্ডলী ও পৃথিবীর জীবমণ্ডলে যা কিছু বিদ্যমান, সবই আল্লাহর মহিমা ও পবিত্রতা ঘোষণা করে (সাব্বাহা লিল্লা-হি মা- ফিস-সামা-ওয়া-তি ওয়া মা- ফিল আরদ্ব - sabbaḥa lillāhi mā fī s-samāwāti wa-mā fī l-arḍ); এবং তিনিই পরম পরাক্রমশালী ও প্রজ্ঞাময় (ওয়া হুওয়াল ‘অাযীযুল হাকীম - wa-huwa l-‘azīzu l-ḥakīm)।",
    en: "Whatever exists throughout the celestial realms and the terrestrial biosphere glorifies Allah (sabbaḥa lillāhi mā fī s-samāwāti wa-mā fī l-arḍ); and He is the Almighty, the All-Wise (wa-huwa l-‘azīzu l-ḥakīm).",
    lexicon: "سَبَّحَ لِلَّهِ: all cosmic entities oscillate in harmonic resonance and praise of the Sovereign Creator.",
    core_bn: "নভোমণ্ডল ও ভূমণ্ডলের সবকিছু আল্লাহর পবিত্রতা ঘোষণা করে; তিনি পরাক্রমশালী ও প্রজ্ঞাময়।",
    core_en: "Whatever is in the heavens and whatever is on the earth glorifies Allah."
  },
  2: {
    bn: "হে ঈমানদারগণ, তোমরা কেন এমন কথা বলো যা তোমরা নিজেরা বাস্তবে কার্যকর করো না (ইয়া-আইয়ুহাল্লাযীনা আ-মানূ লিমা তাক্বূলূনা মা- লা- তাফ‘আলূন - yā-ayyuhā lladhīna āmanū lima taqūlūna mā lā taf‘alūn)?",
    en: "O you who have attained faith, why do you profess that which you do not put into practice (lima taqūlūna mā lā taf‘alūn)?",
    lexicon: "لِمَ تَقُولُونَ مَا لَا تَفْعَلُونَ: severe critique of cognitive dissonance and ethical discrepancy between speech and deed.",
    core_bn: "হে মুমিনগণ, তোমরা যা করো না তা কেন মুখে বলো?",
    core_en: "O you who have believed, why do you say what you do not do?"
  },
  3: {
    bn: "তোমরা যা করো না তা মুখে বলা আল্লাহর নিকট চরম ক্রোধোদ্দীপক ও মারাত্মক গর্হিত অপরাধ (কাবুরা মাক্বতান ‘ইনদাল্লা-হি আন তাক্বূলূ মা- লা- তাফ‘আলূন - kabura maqtan ‘indallāhi an taqūlū mā lā taf‘alūn)।",
    en: "Most odious and severely abhorrent it is in the sight of Allah that you say what you do not do (kabura maqtan ‘indallāhi an taqūlū mā lā taf‘alūn).",
    lexicon: "كَبُرَ مَقْتًا عِندَ اللَّهِ: immense hatred and systemic violation in the sight of divine justice.",
    core_bn: "তোমরা যা করো না তা বলা আল্লাহর দৃষ্টিতে অতিশয় অসন্তোষজনক।",
    core_en: "Great is hatred in the sight of Allah that you say what you do not do."
  },
  4: {
    bn: "নিশ্চয়ই আল্লাহ তাদেরকে ভালোবাসেন যারা তাঁর সত্যের পথে সুদৃঢ় সারিবদ্ধভাবে দাঁড়িয়ে সংগ্রাম করে (ইউক্বা-তিলূনা ফী সাবীলিহী সাফ্ফা - yuqātilūna fī sabīlihī ṣaffā), যেন তারা সিসা-ঢালা এক দুর্ভেদ্য প্রাচীর (কা-আন্নাহুম বুনয়া-নুম মারসূস - ka-annahum bunyānum marṣūṣ)।",
    en: "Indeed, Allah loves those who strive and fight in His cause in cohesive disciplined ranks (ṣaffā), as though they were a solid cemented structure bonded with molten lead (bunyānum marṣūṣ).",
    lexicon: "بُنْيَانٌ مَّرْصُوصٌ: a monolithic architectural formation locked without seam, representing unbroken solidarity.",
    core_bn: "আল্লাহ তাদের ভালোবাসেন যারা তাঁর পথে সুদৃঢ় সীসাঢালা প্রাচীরের মতো কাতারবদ্ধ হয়ে লড়াই করে।",
    core_en: "Indeed, Allah loves those who fight in His cause in a row as though they are a single structure joined firmly."
  },
  5: {
    bn: "আর স্মরণ করো, যখন মূসা তার সম্প্রদায়কে বলেছিল, ‘হে আমার সম্প্রদায়, কেন তোমরা আমাকে কষ্ট দিচ্ছ (ইয়া- ক্বাওমি লিমা তু'যূনানী - yā-qawmi lima tu'dhūnanī), অথচ তোমরা নিশ্চিত জানো যে আমি তোমাদের কাছে প্রেরিত আল্লাহরই রাসূল (ওয়া ক্বাদ তা‘লামূনা আন্নী রাসূলুল্লা-হি ইলাইকুম - wa-qad ta‘lamūna annī rasūlullāhi ilaykum)?’ অতঃপর যখন তারা সত্যের সরল পথ থেকে বক্রতা অবলম্বন করল, তখন আল্লাহ তাদের অন্তরকে আরও বক্র করে দিলেন (ফালাম্মা- যা-গূ- আযা-গাল্লা-হু ক্বুলূবাহুম - falammā zāghū azāghallāhu qulūbahum); আর আল্লাহ অবাধ্য পাপাচারী সম্প্রদায়কে হিদায়াত করেন না (ওয়াল্লা-হু লা- ইয়াহদিল ক্বাওমাল ফা-সিক্বীন - wallāhu lā yahdī l-qawma l-fāsiqīn)।",
    en: "And recall when Moses said to his people: 'O my people, why do you harm me when you know with certainty that I am the Messenger of Allah sent unto you?' Then when they willfully deviated, Allah caused their hearts to deviate further (azāghallāhu qulūbahum); and Allah guides not the defiantly rebellious collective.",
    lexicon: "فَلَمَّا زَاغُوا أَزَاغَ اللَّهُ قُلُوبَهُمْ: when psychological agents intentionally swerve from truth, moral entropy cements their cognitive blindness.",
    core_bn: "মূসা যখন বলেছিল, ‘কেন আমাকে কষ্ট দিচ্ছ যখন জানো আমি আল্লাহর রসূল?’ যখন তারা বাঁকা হলো, আল্লাহ তাদের অন্তর বাঁকা করে দিলেন।",
    core_en: "And when Moses said to his people: 'Why do you harm me while you know that I am the messenger of Allah to you?'"
  },
  6: {
    bn: "আর স্মরণ করো, যখন মারইয়াম-পুত্র ঈসা বলেছিল, ‘হে বনী ইসরাঈল, নিশ্চয়ই আমি তোমাদের নিকট প্রেরিত আল্লাহর রাসূল (ইন্নী রাসূলুল্লা-হি ইলাইকুম - innī rasūlullāhi ilaykum), আমার পূর্ববর্তী তাওরাতের সমর্থক ও সত্যায়নকারী (মুসাদ্দিক্বাল লিমা- বাইনা ইয়াদাইয়্যা মিনাত-তাওরা-তি - muṣaddiqal limā bayna yadayya mina t-tawrāti) এবং আমার পরে আগমনকারী একজন রাসূলের সুসংবাদদাতা—যার নাম হবে আহমাদ (মুবাশশিরাম বিরাসূলিয়ঁ ইয়া'তী মিম বা‘দীসমুহূ আহমাদ - mubashshiram bi-rasūliy ya'tī mim ba‘dī smuhū aḥmad);’ অতঃপর যখন সে সুস্পষ্ট প্রমাণাদিসহ তাদের কাছে উপস্থিত হলো, তখন তারা বলল, ‘এ তো এক সুস্পষ্ট জাদু’ (হা-যা- সিহরুম মুবীন - hādhā siḥrum mubīn)! ",
    en: "And recall when Jesus, son of Mary, said: 'O Children of Israel, indeed I am the Messenger of Allah sent unto you, confirming that which preceded me of the Torah and bringing glad tidings of an Emissary to come after me, whose name shall be Ahmad.' But when he came to them with clear evidential proofs, they dismissed it: 'This is obvious sorcery!'",
    lexicon: "مُبَشِّرًا بِرَسُولٍ يَأْتِي مِن بَعْدِي اسْمُهُ أَحْمَدُ: prophecy of the final universal Prophet, confirming unbroken chain of truth.",
    core_bn: "ঈসা বলেছিল, ‘আমি তোমাদের কাছে আল্লাহর রাসূল, তাওরাতের সত্যায়নকারী এবং আমার পরে আহমাদ নামের রাসূলের সুসংবাদদাতা।’",
    core_en: "And when Jesus, the son of Mary, said: 'O children of Israel, indeed I am the messenger of Allah to you.'"
  },
  7: {
    bn: "আর তার চেয়ে বড় সীমালঙ্ঘনকারী অত্যাচারী আর কে হতে পারে, যে আল্লাহর উপর মিথ্যা আরোপ করে অথচ তাকে ইসলামের শান্তিপূর্ণ আত্মসমর্পণের দিকে আহ্বান করা হচ্ছে (ওয়া মান আযলামু মিম্মানিফতারা- ‘আলাল্লা-হিল কাযিবা ওয়া হুওয়া ইয়ুদ‘আ- ইলাল ইসলাম - wa-man aẓlamu mimmani ftarā ‘alallāhi l-kadhiba wa-huwa yud‘ā ila l-islām)? আর আল্লাহ অত্যাচারী অবিচারক সম্প্রদায়কে সৎপথে পরিচালিত করেন না (ওয়াল্লা-হু লা- ইয়াহদিল ক্বাওমায-যা-লিমীন - wallāhu lā yahdī l-qawma ẓ-ẓālimīn)।",
    en: "And who does greater wrong than one who invents a lie against Allah while being called to peaceful submission in Islam (wa-huwa yud‘ā ila l-islām)? And Allah does not guide the unjust wrongdoing people.",
    lexicon: "مِمَّنِ افْتَرَىٰ عَلَى اللَّهِ الْكَذِبَ: the pinnacle of ethical and theological injustice: fabricating falsehood against ultimate truth.",
    core_bn: "তার চেয়ে বড় অত্যাচারী কে যে আল্লাহর প্রতি মিথ্যা আরোপ করে অথচ তাকে ইসলামের দিকে ডাকা হচ্ছে?",
    core_en: "And who is more unjust than one who invents about Allah untruth while he is being invited to Islam?"
  },
  8: {
    bn: "তারা তাদের মুখের ফুৎকারে আল্লাহর আলোকবর্তিকাকে নিভিয়ে দিতে চায় (ইউরীদূনা লিইউত্বফি'ঊ নূরুল্লা-হি বি-আফওয়া-হিহিম - yurīdūna li-yuṭfi'ū nūrallāhi bi-afwāhihim); অথচ আল্লাহ তাঁর নূর ও আলোকে পূর্ণতাদানকারী (ওয়াল্লা-হু মুতিম্মু নূরিহী - wallāhu mutimmu nūrih), যদিও সত্য অস্বীকারকারী কাফিররা তা অপছন্দ করে (ওয়া লাও কারিহাল কা-ফিরূন - wa-law kariha l-kāfirūn)।",
    en: "They desire to extinguish the transcendent light of Allah with their frail vocal utterances (yurīdūna li-yuṭfi'ū nūrallāhi bi-afwāhihim); but Allah will consummate and perfect His radiant Light, even though the truth-deniers detest it (wa-law kariha l-kāfirūn).",
    lexicon: "وَاللَّهُ مُتِمُّ نُورِهِ: the cosmic guarantee that foundational divine guidance will triumph despite human obstruction.",
    core_bn: "তারা মুখের ফুৎকারে আল্লাহর আলো নিভিয়ে দিতে চায়, কিন্তু আল্লাহ তাঁর নূরকে পূর্ণতাদানকারী কাফিরদের অপছন্দ সত্ত্বেও।",
    core_en: "They want to extinguish the light of Allah with their mouths, but Allah will perfect His light."
  },
  9: {
    bn: " তিনিই সেই পরম সত্তা যিনি তাঁর রাসূলকে সুস্পষ্ট পথনির্দেশ ও সত্য দ্বীনসহ প্রেরণ করেছেন (হুওয়াল্লাযী- আরসালা রাসূলাহূ বিল-হুদা- ওয়া দীনিল হাক্বক্বি - huwa lladhī arsala rasūlahū bil-hudā wa-dīni l-ḥaqq), যেন তিনি একে সমস্ত বিকৃত জীবনাদর্শের উপর বিজয়ী ও প্রতিষ্ঠিত করেন (লিইউযহিরাহূ ‘অালাদ্-দীনি কুল্লিহ - li-yuẓhirahū ‘ala d-dīni kullih), যদিও অংশীবাদী মুশরিকরা তা যতই অপ্রীতিকর মনে করুক না কেন (ওয়া লাও কারিহাল মুশরিকূন - wa-law kariha l-mushrikūn)।",
    en: "It is He Who sent His Messenger with genuine guidance and the religion of verifiable truth (bil-hudā wa-dīni l-ḥaqq), to make it prevail over all rival systems of belief, even though polytheists may detest it.",
    lexicon: "لِيُظْهِرَهُ عَلَى الدِّينِ كُلِّهِ: establishing the supremacy of ethical truth over all flawed societal ideologies.",
    core_bn: "তিনিই রাসূলকে হিদায়াত ও সত্য দ্বীনসহ পাঠিয়েছেন যাতে একে সকল মতাদর্শের উপর বিজয়ী করেন।",
    core_en: "It is He who sent His Messenger with guidance and the religion of truth to manifest it over all religion."
  },
  10: {
    bn: "হে ঈমানদারগণ, আমি কি তোমাদের এমন এক বাণিজ্যিক লেনদেনের সন্ধান দেব যা তোমাদেরকে রক্ষা করবে এক যন্ত্রণাদায়ক মর্মন্তুদ শাস্তি থেকে (হাল আদুল্লুকুম ‘অালা- তিজা-রাতিন তুনজীকুম মিন ‘আযা-বিন আলীম - hal adullukum ‘alā tijāratin tunjīkum min ‘adhābin alīm)?",
    en: "O you who have attained faith, shall I guide you to a commercial transaction and spiritual investment that will rescue you from an agonizing retribution (hal adullukum ‘alā tijāratin tunjīkum)?",
    lexicon: "تِجَارَةٍ تُنجِيكُم: the supreme high-yield spiritual commerce guaranteeing cosmic security.",
    core_bn: "হে মুমিনগণ, আমি কি তোমাদের এমন এক বাণিজ্যের সন্ধান দেব যা তোমাদের যন্ত্রণাদায়ক শাস্তি থেকে রক্ষা করবে?",
    core_en: "O you who have believed, shall I guide you to a transaction that will save you from a painful punishment?"
  },
  11: {
    bn: "তোমরা আল্লাহর প্রতি ও তাঁর রাসূলের প্রতি অবিচল বিশ্বাস স্থাপন করবে (তু'মিনূনা বিল্লা-হি ওয়া রাসূলিহ - tu'minūna billāhi wa-rasūlih) এবং আল্লাহর পথে তোমাদের জান ও মাল দিয়ে সর্বাত্মক সংগ্রাম করবে (ওয়া তুজা-হিদূনা ফী সাবীলিল্লা-হি বি-আমওয়া-লিকুম ওয়া আনফুসিকুম - wa-tujāhidūna fī sabīlillāhi bi-amwālikum wa-anfusikum); এটাই তোমাদের জন্য সর্বাপেক্ষা কল্যাণকর, যদি তোমরা তা উপলব্ধি করো (যা-লিকুম খাইরুল লাকুম ইন কুনতুম তা‘লামূন - dhālikum khayrul lakum in kuntum ta‘lamūn)।",
    en: "That you hold firm faith in Allah and His Messenger (tu'minūna billāhi wa-rasūlih) and dedicate your resources and your very selves in the path of Allah (wa-tujāhidūna fī sabīlillāh); that is infinitely superior for you, if you only knew!",
    lexicon: "تُجَاهِدُونَ فِي سَبِيلِ اللَّهِ بِأَمْوَالِكُمْ وَأَنفُسِكُمْ: active mobilization of material wealth and physical life in the defense of moral truth.",
    core_bn: "আল্লাহ ও তাঁর রসূলে ঈমান আনো এবং আল্লাহর পথে ধন-প্রাণ দিয়ে সংগ্রাম করো; এটাই তোমাদের জন্য শ্রেয়।",
    core_en: "You believe in Allah and His Messenger and strive in the cause of Allah with your wealth and your lives."
  },
  12: {
    bn: "তিনি তোমাদের সমস্ত পাপরাশি মার্জনা করে দেবেন (ইয়াগফির লাকুম যুনূবাকুম - yaghfir lakum dhunūbakum) এবং তোমাদেরকে প্রবেশ করাবেন এমন উদ্যানসমূহে যার তলদেশ দিয়ে নদীমালা প্রবাহিত (ওয়া ইয়ুদখিলকুম জান্না-তিন তাজরী মিন তাহতিহাল আনহা-রু - wa-yudkhilkum jannātin tajrī min taḥtihā l-anhār), এবং চিরস্থায়ী জান্নাতে উত্তম সুরম্য বাসস্থানে (ওয়া মাসা-কিনা ত্বাইয়িবাতান ফী জান্না-তি ‘আদন - wa-masākina ṭayyibatan fī jannāti ‘adn); এটিই হলো মহাসাফল্য (যা-লিকাল ফাওযুল ‘অালীম - dhālika l-fawzu l-‘aẓīm)।",
    en: "He will forgive your sins and admit you into lush gardens beneath which rivers flow (jannātin tajrī min taḥtihā l-anhār), and into splendid dwellings within gardens of perpetual residency ('Adn); that is the magnificent ultimate triumph (al-fawzul-'aẓīm)!",
    lexicon: "ذَٰلِكَ الْفَوْزُ الْعَظِيمُ: the supreme existential triumph, achieving permanent psychological and metaphysical fulfillment.",
    core_bn: "তিনি তোমাদের পাপ ক্ষমা করবেন, প্রবহমান নদীময় জান্নাতে প্রবেশ করাবেন এবং অনন্ত উদ্যানে উত্তম বাসগৃহ দেবেন।",
    core_en: "He will forgive for you your sins and admit you to gardens beneath which rivers flow."
  },
  13: {
    bn: "এবং আরও একটি মহা অনুগ্রহ তিনি দেবেন যা তোমরা একান্তই ভালোবাসো—আল্লাহর পক্ষ থেকে বিজয় ও সাহায্য (নাসরুম মিনাল্লা-হি - naṣrum minallāh) এবং এক অতি আসন্ন সাফল্য (ওয়া ফাতহুন ক্বারীব - wa-fatḥun qarīb); আর মু’মিনদেরকে তুমি এই শুভসংবাদ দাও (ওয়া বাশশিরিল মু'মিনীন - wa-bashshiri l-mu'minīn)।",
    en: "And another favor which you passionately cherish—divine support from Allah (naṣrum minallāh) and an imminent victory and breakthrough (wa-fatḥun qarīb); and deliver these glad tidings to the faithful believers (wa-bashshiri l-mu'minīn)!",
    lexicon: "نَصْرٌ مِّنَ اللَّهِ وَفَتْحٌ قَرِيبٌ: divine triumph in the terrestrial realm preceding the ultimate hereafter.",
    core_bn: "এবং আরও একটি অনুগ্রহ যা তোমরা ভালোবাসো—আল্লাহর সাহায্য ও আসন্ন বিজয়; মুমিনদের সুসংবাদ দাও।",
    core_en: "And another [favor] which you love—victory from Allah and an imminent conquest."
  },
  14: {
    bn: "হে ঈমানদারগণ, তোমরা আল্লাহর সত্যের সাহায্যকারী অনুসারী হও (কূনূ- আনসা-রাল্লা-হি - kūnū anṣārallāh), যেমন মারইয়াম-পুত্র ঈসা তার একান্ত সাথী হাওয়ারীদের বলেছিল, ‘আল্লাহর পথে আমার সাহায্যকারী কে হবে (মান আনসা-রী- ইলাল্লা-হ - man anṣārī ilallāh)?’ হাওয়ারীগণ বলল, ‘আমরাই আল্লাহর দ্বীনের সাহায্যকারী (নাহনু আনসা-রুল্লা-হ - naḥnu anṣārullāh)!’ অতঃপর বনী ইসরাঈলের একদল বিশ্বাস স্থাপন করল এবং আরেকদল অস্বীকার করল (ফা-আ-মানাত ত্বা-ইফাতুম মিম বানী- ইসরা-ঈলা ওয়া কাফারাত ত্বা-ইফাহ - fa-āmanat ṭā'ifatum mim banī isrā'īla wa-kafarat ṭā'ifah); ফলে যারা বিশ্বাস এনেছিল তাদেরকে আমি তাদের শত্রুদের বিরুদ্ধে শক্তি দান করলাম, যাতে তারা বিজয়ী ও পরাক্রমশালী হতে পারল (ফা-আইয়াদনা-ল্লাযীনা আ-মানূ ‘অালা- ‘আদুওয়িহিম ফা-আসবা Walter - fa-ayyadna lladhīna āmanū ‘alā ‘aduwwihim fa-aṣbaḥū ẓāhirīn)।",
    en: "O you who have attained faith, be supporters of Allah (kūnū anṣārallāh), as Jesus, son of Mary, said to the disciples: 'Who are my helpers for Allah?' The disciples replied: 'We are the helpers of Allah!' Then a faction of the Children of Israel believed while a faction disbelieved; so We fortified those who believed against their adversaries, and they became dominant (ẓāhirīn).",
    lexicon: "كُونُوا أَنصَارَ اللَّهِ: a permanent mandate for moral agency: dedicating one's capacity to divine justice and truth.",
    core_bn: "হে মুমিনগণ, তোমরা আল্লাহর সাহায্যকারী হও যেমন ঈসা বলেছিল, ‘আল্লাহর পথে কে সাহায্যকারী?’ শিষ্যরা বলেছিল, ‘আমরা।’",
    core_en: "O you who have believed, be supporters of Allah, as when Jesus, the son of Mary, said to the disciples."
  }
};
updateSurah(61, s61);

// Surah 62 (Al-Jumu'ah)
const s62 = {
  1: {
    bn: "নভোমণ্ডলে ও ভূমণ্ডলে যা কিছু বিদ্যমান সবই আল্লাহর মহিমা ও পবিত্রতা ঘোষণা করে (ইউসাব্বিহু লিল্লা-হি মা- ফিস-সামা-ওয়া-তি ওয়া মা- ফিল আরদ্বি - yusabbiḥu lillāhi mā fī s-samāwāti wa-mā fī l-arḍ), যিনি পরম সার্বভৌম অধিপতি, পরম পবিত্র, পরাক্রমশালী ও প্রজ্ঞাময় (আল-মালিকিল কুদ্দূসিল ‘অাযীযিল হাকীম - al-maliki l-quddūsi l-‘azīzi l-ḥakīm)।",
    en: "Whatever exists throughout the celestial realms and across the terrestrial earth glorifies Allah (yusabbiḥu lillāh)—the Sovereign King, the Holy, the Almighty, the All-Wise (al-maliki l-quddūsi l-‘azīzi l-ḥakīm).",
    lexicon: "الْمَلِكِ الْقُدُّوسِ: the transcendent Sovereign Ruler, pure from all imperfection and entropy.",
    core_bn: "আকাশ ও পৃথিবীর সবকিছু আল্লাহর পবিত্রতা ঘোষণা করে, যিনি সার্বভৌম রাজা, পরম পবিত্র, পরাক্রমশালী, প্রজ্ঞাময়।",
    core_en: "Whatever is in the heavens and whatever is on the earth is exalting Allah."
  },
  2: {
    bn: "তিনিই সেই সত্তা যিনি নিরক্ষর উম্মীদের মধ্য থেকে তাদেরই একজনকে রাসূল হিসেবে পাঠিয়েছেন (হুওয়াল্লাযী বা‘আছা ফিল উম্মিয়্যীনা রাসূলাম মিনহুম - huwa lladhī ba‘atha fī l-ummiyyīna rasūlam minhum), যে তাদের কাছে তাঁর বাণী পাঠ করে শোনায়, তাদেরকে আত্মিক ও মনস্তাত্ত্বিকভাবে পরিশুদ্ধ করে (ইয়াতলূ ‘আলাইহিম আ-য়া-তিহী ওয়া ইউযাক্কীহিম - yatlū ‘alayhim āyātihī wa-yuzakkīhim) এবং তাদেরকে গ্রন্থ ও হিকমত শিক্ষা দেয় (ওয়া ইউ‘আল্লিমুহুমুল কিতা-বা ওয়াল হিকমাহ - wa-yu‘allimuhumu l-kitāba wal-ḥikmah); অথচ ইতিপূর্বে তারা স্পষ্ট বিভ্রান্তির মধ্যেই নিমজ্জিত ছিল (ওয়া ইন কা-নূ মিন ক্বাবলু লাফী দ্বালা-লিম মুবীন - wa-in kānū min qablu lafī ḍalālim mubīn)।",
    en: "It is He Who raised among the unlettered people an Emissary from among themselves (rasūlam minhum), reciting unto them His verses, purifying their cognitive and moral state (wa-yuzakkīhim), and instructing them in the Scripture and profound wisdom (wal-ḥikmah), though formerly they were in manifest error.",
    lexicon: "يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ: pedagogical and moral transformation: revelation, psychological purification, and philosophy.",
    core_bn: "তিনিই উম্মীদের মধ্যে তাদের মধ্য থেকেই একজন রাসূল পাঠিয়েছেন, যে তাদের কিতাব ও হিকমত শেখায়।",
    core_en: "It is He who has sent among the unlettered a Messenger from themselves."
  },
  3: {
    bn: "এবং তাদের অন্তর্ভুক্ত আরও অন্যান্য অনাগত প্রজন্মের জন্যও—যারা এখনো এদের সাথে এসে মিলিত হয়নি (ওয়া আ-খারীনা মিনহুম লাম্মা- ইয়ালহাক্বূ বিহিম - wa-ākharīna minhum lammā yalḥaqū bihim); আর তিনি পরম পরাক্রমশালী ও সুবিজ্ঞানী (ওয়া হুওয়াল ‘অাযীযুল হাকীম - wa-huwa l-‘azīzu l-ḥakīm)।",
    en: "And He dispatches this Messenger for other successor generations who have not yet joined with them (wa-ākharīna minhum lammā yalḥaqū bihim); and He is the Almighty, the All-Wise.",
    lexicon: "وَآخَرِينَ مِنْهُمْ لَمَّا يَلْحَقُوا بِهِمْ: trans-historical scope of the prophetic message embracing all subsequent human generations.",
    core_bn: "এবং তাদের মধ্যকার অন্যান্যদের জন্যও, যারা এখনো তাদের সাথে মিলিত হয়নি।",
    core_en: "And [He has sent him to] others of them who have not yet joined them."
  },
  4: {
    bn: "এ হলো আল্লাহর বিশেষ অনুগ্রহ, তিনি যাকে ইচ্ছা তা দান করেন (যা-লিকা ফাদ্বলুল্লা-হি ইউ'তীহি মাইঁ ইয়াশা-উ - dhālika faḍlullāhi yu'tīhi may yashā'); আর আল্লাহ মহা অনুগ্রহের অধিকারী (ওয়াল্লা-হু যুল ফাদ্বলিল ‘অালীম - wallāhu dhu l-faḍli l-‘aẓīm)।",
    en: "That is the sovereign bounty of Allah, which He bestows upon whom He wills (dhālika faḍlullāh); and Allah is the Possessor of boundless bounty (dhu l-faḍli l-‘aẓīm).",
    lexicon: "ذَٰلِكَ فَضْلُ اللَّهِ: unmerited divine grace bestowed upon humanity through prophetic revelation.",
    core_bn: "এ আল্লাহর অনুগ্রহ, তিনি যাকে ইচ্ছা তা দান করেন; আল্লাহ মহা অনুগ্রহশীল।",
    core_en: "That is the bounty of Allah, which He gives to whom He wills."
  },
  5: {
    bn: "যাদের উপর তাওরাতের গুরুদায়িত্ব অর্পণ করা হয়েছিল কিন্তু তারা তা উপলব্ধি ও বাস্তবায়ন করতে ব্যর্থ হয়েছে, তাদের দৃষ্টান্ত হলো এমন গর্দভের মতো যে বহু কিতাবের বিশাল ভার বহন করে চলেছে (কামাফালিল হিমারি ইয়াহমিলু আসফা-রা - ka-mathali l-ḥimāri yaḥmilu asfārā); কতই না নিকৃষ্ট সেই সম্প্রদায়ের উদাহরণ যারা আল্লাহর অকাট্য নিদর্শনাবলিকে অস্বীকার করে (বি'সা মাফালুল ক্বাওমিল্লাযীনা কাযযাবূ বি-আ-য়া-তিল্লা-হ - bi'sa mathalu l-qawmi lladhīna kadhdhabū bi-āyātillāh); আর আল্লাহ অত্যাচারী সম্প্রদায়কে হিদায়াত করেন না (ওয়াল্লা-হু লা- ইয়াহদিল ক্বাওমায-যা-লিমীন - wallāhu lā yahdī l-qawma ẓ-ẓālimīn)।",
    en: "The similitude of those entrusted with the obligations of the Torah who subsequently failed to internalize its wisdom is like that of a donkey carrying heavy tomes of scripture without comprehension (ka-mathali l-ḥimāri yaḥmilu asfārā); wretched is the example of the people who deny the revelations of Allah!",
    lexicon: "كَمَثَلِ الْحِمَارِ يَحْمِلُ أَسْفَارًا: carrying heavy cognitive information without processing or embodying its ethical truth.",
    core_bn: "যাদের তাওরাত দেওয়া হয়েছিল কিন্তু তা ধারণ করেনি, তাদের উপমা পুস্তকবাহী গর্দভের মতো।",
    core_en: "The example of those who were entrusted with the Torah and then did not take it on is like that of a donkey who carries volumes."
  },
  6: {
    bn: "তুমি বলো, ‘হে ইহুদী সম্প্রদায়, তোমরা যদি ধারণা করো যে অন্য সব মানুষকে বাদ দিয়ে কেবল তোমরাই আল্লাহর একান্ত প্রিয় বন্ধু (ইন যা‘আমতুম আন্নাকুম আওলিয়া-উ লিল্লা-হি মিন দূনিন-না-সি - in za‘amtum annakum awliyā'u lillāhi min dūni n-nās), তবে তোমরা মৃত্যুর আকাঙ্ক্ষা করো, যদি তোমরা সত্যবাদী হয়ে থাকো (ফাতামান্নাওল মাওতা ইন কুনতুম সা-দিক্বীন - fa-tamannawu l-mawta in kuntum ṣādiqīn)!’",
    en: "Say: 'O you who are Jews, if you claim that you alone are allies of Allah to the exclusion of all other humanity, then wish for death (fa-tamannawu l-mawt), if you are indeed truthful in your claim!'",
    lexicon: "فَتَمَنَّوُا الْمَوْتَ إِن كُنتُمْ صَادِقِينَ: the ultimate empirical test of psychological certainty regarding righteous standing.",
    core_bn: "বলো, ‘হে ইয়াহুদীগণ, তোমরা যদি দাবি করো তোমরাই আল্লাহর বন্ধু অন্য কেউ নয়, তবে মৃত্যু কামনা করো।’",
    core_en: "Say: 'O you who are Jews, if you claim that you are allies of Allah to the exclusion of the [other] people, then wish for death.'"
  },
  7: {
    bn: "কিন্তু তারা নিজেদের পূর্বকৃত অপরাধ ও পাপের কারণে কখনো মৃত্যু কামনা করবে না (ওয়া লা- ইয়াতামান্নাওনাহূ আবাদাম বিমা- ক্বাদ্দামাত আইদীহিম - wa-lā yatamannawnahū abadam bimā qaddamat aydīhim); আর আল্লাহ অত্যাচারী পাপাচারীদের সম্যক অবগত (ওয়াল্লা-হু ‘অালীমুম বিয-যা-লিমীন - wallāhu ‘alīmum biẓ-ẓālimīn)।",
    en: "Yet they will never wish for it, because of what their hands have sent forth in moral transgression (bimā qaddamat aydīhim); and Allah is fully aware of the wrongdoers.",
    lexicon: "بِمَا قَدَّمَتْ أَيْدِيهِمْ: conscience burdened by forensic record of prior ethical transgressions.",
    core_bn: "কিন্তু তারা তাদের কৃতকর্মের কারণে কখনোই মৃত্যু কামনা করবে না; আল্লাহ অত্যাচারীদের ভালোভাবেই জানেন।",
    core_en: "But they will not wish for it, ever, because of what their hands have put forth."
  },
  8: {
    bn: "তুমি বলো, ‘তোমরা যে মৃত্যু থেকে পলায়ন করছ, সেই মৃত্যু অবশ্যই তোমাদের মুখোমুখি হবে (ইন্নাল মাওতাল্লাযী তাফিররূনা মিনহু ফা-ইন্নাহূ মুলা-ক্বীকুম - inna l-mawta lladhī tafirrūna minhu fa-innahū mulāqīkum); অতঃপর তোমাদের ফিরিয়ে নেওয়া হবে দৃশ্য ও অদৃশ্যের সর্বজ্ঞানী সত্তার সমীপে (ছুম্মা তুরাদ্দূনা ইলা- ‘অা-লিমিল গাইবি wash-shaha-dah - thumma turaddūna ilā ‘ālimi l-ghaybi wash-shahādah), অতঃপর তিনি তোমাদেরকে জানিয়ে দেবেন তোমরা যা কিছু আমল করতে (ফাইয়ুনাব্বি'উকুম বিমা- কুনতুম তা‘মালূন - fa-yunabbi'ukum bimā kuntum ta‘malূন)।’",
    en: "Say: 'Indeed, the biological death from which you flee will inevitably encounter you (fa-innahū mulāqīkum); then you will be returned unto the Knower of the unseen and the witnessed (al-ghaybi wash-shahādah), and He will confront you with all that you used to do.'",
    lexicon: "إِنَّ الْمَوْتَ الَّذِي تَفِرُّونَ مِنْهُ فَإِنَّهُ مُلَاقِيكُمْ: the inescapable biological certainty of mortality encountering every organism.",
    core_bn: "বলো, ‘যে মৃত্যু থেকে তোমরা পালাচ্ছ, তা তোমাদের সাথে সাক্ষাৎ করবেই; অতঃপর অদৃশ্যের জ্ঞানীর কাছে তোমাদের ফেরানো হবে।’",
    core_en: "Say: 'Indeed, the death from which you flee - indeed, it will meet you.'"
  },
  9: {
    bn: "হে ঈমানদারগণ, যখন জুমার দিনে সালাতের জন্য আহ্বান করা হয় (ইয়া-আইয়ুহাল্লাযীনা আ-মানূ ইযা- নূরদিয়া লিস-সালা-তি মিওঁ ইয়াওমিল জুমু‘আহ - yā-ayyuhā lladhīna āmanū idhā nūdiya liṣ-ṣalāti miw yawmi l-jumu‘ah), তখন তোমরা আল্লাহর স্মরণে দ্রুত ধাবিত হও (ফাস‘আও ইলা- যিকরিল্লা-হি - fas‘aw ilā dhikrillāh) এবং পার্থিব বেচাকেনা স্থগিত রাখো (ওয়া যারুল বাই‘ - wa-dharu l-bay‘); এটিই তোমাদের জন্য সর্বাপেক্ষা কল্যাণকর, যদি তোমরা উপলব্ধি করো (যা-লিকুম খাইরুল লাকুম ইন কুনতুম তা‘লামূন - dhālikum khayrul lakum in kuntum ta‘lamūn)।",
    en: "O you who have attained faith, when the call is proclaimed for the communal prayer on the Day of Gathering (Jumu'ah), hasten urgently to the conscious remembrance of Allah (fas‘aw ilā dhikrillāh) and leave off all trade; that is far better for you, if you only knew!",
    lexicon: "فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ: prioritizing communal conscious alignment and suspending commercial transactions.",
    core_bn: "হে মুমিনগণ, জুমার দিনে সালাতের জন্য ডাকা হলে আল্লাহর স্মরণের দিকে ধাবিত হও এবং বেচাকেনা বন্ধ করো।",
    core_en: "O you who have believed, when the prayer is called on the day of Jumu'ah, proceed to the remembrance of Allah and leave trade."
  },
  10: {
    bn: "অতঃপর যখন সালাত সমাপ্ত হবে, তখন তোমরা জমিনে ছড়িয়ে পড়ো এবং আল্লাহর অনুগ্রহ সন্ধান করো (ফা-ইযা- কুদ্বিয়াতিস-সালা-তু ফান্তাশিরূ ফিল আরদ্বি ওয়াবতাগূ মিন ফাদ্বলিল্লা-হ - fa-idhā quḍiyati ṣ-ṣalātu fantashirū fī l-arḍi wabtaghū min faḍlillāh) এবং আল্লাহকে অধিক স্মরণ রাখো, যাতে তোমরা সার্বিক সাফল্য লাভ করতে পারো (ওয়াযকুরুল্লা-হা কাছীরাল লা‘আল্লাকুম তুফলিহূন - wadhkurullāha kathīral la‘allakum tufliḥūn)।",
    en: "And when the prayer is concluded, disperse throughout the land and seek from the bounty of Allah (fantashirū fī l-arḍi wabtaghū min faḍlillāh), and remember Allah frequently so that you may achieve comprehensive prosperity and success!",
    lexicon: "فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ: constructive balance: spiritual communion followed by industrious economic engagement.",
    core_bn: "সালাত শেষ হলে পৃথিবীতে ছড়িয়ে পড়ো এবং আল্লাহর অনুগ্রহ তালাশ করো; আল্লাহকে বেশি বেশি স্মরণ করো।",
    core_en: "And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah."
  },
  11: {
    bn: "আর যখন তারা কোনো বাণিজ্যিক লাভ কিংবা ক্রীড়াকৌতুক দেখতে পায়, তখন তারা সেদিকে বিভ্রান্ত হয়ে ছুটে যায় এবং তোমাকে দাঁড়ানো অবস্থায় ফেলে রেখে যায় (ইনফাদ্বদ্বূ- ইলাইহা- ওয়া তারাকূকা ক্বা-ইমা - infaḍḍū ilayhā wa-tarakūka qā'imā); তুমি বলো, ‘আল্লাহর নিকট যা রয়েছে তা তুচ্ছ বিনোদন ও পার্থিব বাণিজ্যের চেয়ে বহুগুণে উত্তম (মা- ‘ইনদাল্লা-হি খাইরুম মিনাল লাহউই ওয়া মিনাত-তিজা-রাহ - mā ‘indallāhi khayrum mina l-lahwi wa-mina t-tijārah); আর আল্লাহই হলেন সর্বোত্তম জীবিকাদাতা (ওয়াল্লা-হু খাইরুর-রা-যিক্বীন - wallāhu khayru r-rāziqīn)।’",
    en: "Yet when they see commerce or mere amusement, they disperse toward it, leaving you standing; say: 'That which resides with Allah is far superior to trivial amusement and commerce (mā ‘indallāhi khayrun); and Allah is the Best of sustainers!'",
    lexicon: "وَاللَّهُ خَيْرُ الرَّازِقِينَ: the ultimate Provider of holistic sustenance, far surpassing transient commercial profits.",
    core_bn: "তারা বাণিজ্য ও খেলাধুলা দেখলে সেদিকে ছুটে যায় এবং তোমাকে দাঁড়ানো অবস্থায় ফেলে যায়; বলো, আল্লাহর নিকট যা আছে তা উত্তম।",
    core_en: "But when they saw a transaction or a diversion, they rushed to it and left you standing."
  }
};
updateSurah(62, s62);

// Surah 63 (Al-Munafiqun)
const s63 = {
  1: {
    bn: "যখন মুনাফিক কপট ব্যক্তিরা তোমার কাছে আসে, তখন তারা মুখে বলে, ‘আমরা সাক্ষ্য দিচ্ছি যে আপনি নিশ্চয়ই আল্লাহর রাসূল’ (নাশাহাদু ইন্নাকা লারাসূলুল্লা-হ - nash-hadu innaka la-rasūlullāh); আর আল্লাহ জানেন যে তুমি অবশ্যই তাঁর রাসূল (ওয়াল্লা-হু ইয়া‘লামু ইন্নাকা লারাসূলুহ - wallāhu ya‘lamu innaka la-rasūluh); আর আল্লাহ সাক্ষ্য দিচ্ছেন যে মুনাফিকরা নিঃসন্দেহে চরম মিথ্যাবাদী (ওয়াল্লা-হু ইয়্যাশহাদু ইন্নাল মুনা-ফিক্বীনা লাকা-যিবূন - wallāhu yash-hadu inna l-munāfiqīna la-kādhibūn)।",
    en: "When the hypocrites come to you, they profess: 'We bear witness that you are indeed the Messenger of Allah.' And Allah knows that you are His Messenger, and Allah bears witness that the hypocrites are consummate liars (inna l-munāfiqīna la-kādhibūn).",
    lexicon: "إِنَّ الْمُنَافِقِينَ لَكَاذِبُونَ: cognitive and linguistic deception: uttering true words with corrupt, insincere internal intent.",
    core_bn: "মুনাফিকরা এসে বলে, ‘আমরা সাক্ষ্য দিচ্ছি আপনি আল্লাহর রাসূল’; আল্লাহ জানেন আপনি তাঁর রাসূল, আর মুনাফিকরা নিশ্চিত মিথ্যাবাদী।",
    core_en: "When the hypocrites come to you, they say: 'We testify that you are the Messenger of Allah.'"
  },
  2: {
    bn: "তারা নিজেদের শপথগুলোকে আত্মরক্ষার বর্ম বা মিথ্যা ঢাল বানিয়ে নিয়েছে (ইত্তাখাযূ- আইমা-নাহুম জুন্নাতান - ittakhadhū aymānahum junnatan), অতঃপর তারা মানুষকে আল্লাহর সরল পথ থেকে নিবৃত্ত করে (ফাসাদ্দূ ‘আন সাবীলিল্লা-হ - fa-ṣaddū ‘an sabīlillāh); নিশ্চয়ই তারা যা করছে তা অত্যন্ত গর্হিত ও নিকৃষ্ট (ইন্নাহুম সা-আ মা- কা-নূ ইয়া‘মালূন - innahum sā'a mā kānū ya‘malūn)।",
    en: "They have taken their deceptive oaths as a protective shield (ittakhadhū aymānahum junnatan), and they avert people from the path of Allah; vile indeed is that which they habitually perpetrate!",
    lexicon: "اتَّخَذُوا أَيْمَانَهُمْ جُنَّةً: weaponizing religious oaths as psychological shields to camouflage sabotage.",
    core_bn: "তারা তাদের শপথগুলোকে ঢাল বানায় এবং আল্লাহর পথ থেকে মানুষকে বাধা দেয়; তারা যা করে তা কতই না নিকৃষ্ট!",
    core_en: "They have taken their oaths as a cover, so they averted [people] from the way of Allah."
  },
  3: {
    bn: "এ কারণে যে তারা প্রথমে মৌখিক ঈমান এনেছিল, কিন্তু পরে মনে মনে কুফরী করেছে (যা-লিকা বি-আন্নাহুম আ-মানূ ছুম্মা কাফারূ - dhālika bi-annahum āmanū thumma kafarū); ফলে তাদের অন্তরে মোহর মেরে দেওয়া হয়েছে, তাই তারা সত্য উপলব্ধি করতে পারে না (ফাত্বুবি‘আ ‘অালা- ক্বুলূবিহিম ফাহুম লা- ইয়াফক্বাহূন - fa-ṭubi‘a ‘alā qulūbihim fa-hum lā yafqahūn)।",
    en: "That is because they believed and subsequently disbelieved; therefore a seal has been imprinted upon their cognitive faculties so they do not comprehend (ṭubi‘a ‘alā qulūbihim fa-hum lā yafqahūn).",
    lexicon: "فَطُبِعَ عَلَىٰ قُلُوبِهِمْ: the neurological and psychological hardening resulting from repeated conscious hypocrisy.",
    core_bn: "কারণ তারা ঈমান এনে আবার কুফরী করেছে; ফলে তাদের অন্তরে মোহর লেগে গেছে, তারা বোঝে না।",
    core_en: "That is because they believed, and then they disbelieved; so their hearts were sealed."
  },
  4: {
    bn: "আর যখন তুমি তাদেরকে দেখো, তখন তাদের সুঠাম দেহাবয়ব তোমাকে মুগ্ধ করে (ওয়া ইযা- রা'আইতাহুম তু‘জিবুকা আজসা-মুহুম - wa-idhā ra'aytahum tu‘jibuka ajsāmuhum); আর তারা যখন কথা বলে, তুমি মুগ্ধ হয়ে তাদের বাক্যালাপ শোনো (ওয়া ইঁই ইয়াক্বূলূ তাসমা‘ লিক্বাওলিহিম - wa-iy yaqūlū tasma‘ li-qawlihim); অথচ তারা দেয়ালের সাথে ঠেকানো কাঠের গুঁড়ির মতো প্রাণহীন (কা-আন্নাহুম খুশুবুম মুসান্নাদাহ - ka-annahum khushubum musannadah); তারা যেকোনো তীব্র ধ্বনিকেই নিজেদের বিরুদ্ধে বিপদজনক মনে করে ভীত হয় (ইয়াহসাবূনা কুল্লা সাইহাতিন ‘আলাইহিম - yaḥsabūna kulla ṣayḥatin ‘alayhim); তারাই প্রকৃত শত্রু, অতএব তাদের থেকে সতর্ক থাকো (হুমুল ‘আদুউয়ু ফাহযারহুম - humu l-‘aduwwu faḥdharhum); আল্লাহ তাদের ধ্বংস করুন, তারা কোন বিভ্রান্তির দিকে ধাবিত হচ্ছে (ক্বা-তালাহুমুল্লা-হু আন্না- ইউ'ফাকূন - qātalahumu llāhu annā yu'fakūn)! ",
    en: "And when you gaze upon them, their physical forms impress you; and when they speak, you listen intently to their articulate rhetoric; yet they are like propped-up hollow timber logs (khushubum musannadah), paranoidly assuming every loud shout is directed against them; they are the true enemy, so beware of them; may Allah destroy them—how are they deluded away!",
    lexicon: "خُشُبٌ مُّسَنَّدَةٌ: hollow, lifeless timbers propped against walls: impressive outward appearance concealing complete internal moral emptiness.",
    core_bn: "তাদের চেহারা ও কথা তোমাকে মুগ্ধ করবে, কিন্তু তারা প্রপ-করা কাঠের গুঁড়ির মতো; প্রতিটি চিৎকার তারা নিজেদের বিরুদ্ধে ভাবে।",
    core_en: "And when you see them, their forms please you, and if they speak, you listen to their speech. [They are] as if they were pieces of wood propped up."
  },
  5: {
    bn: "আর যখন তাদেরকে বলা হয়, ‘এসো, আল্লাহর রাসূল তোমাদের জন্য ক্ষমা প্রার্থনা করবেন’ (তা‘আ-লাও ইয়াস্তাগফির লাকুম রাসূলুল্লা-হি - ta‘ālaw yastaghfir lakum rasūlullāh), তখন তারা ঔদ্ধত্যে মাথা ঘুরিয়ে নেয় (লাওওয়াও রু'ঊসাহুম - lawwaw ru'ūsahum) এবং তুমি তাদেরকে সদম্ভে অহংকারে মুখ ফিরিয়ে নিতে দেখো (ওয়া রা'আইতাহুম ইয়াসুদ্দূনা ওয়া হুম মুস্তাকবিরূন - wa-ra'aytahum yaṣuddūna wa-hum mustakbirūn)।",
    en: "And when it is said to them: 'Come, the Messenger of Allah will ask forgiveness for you,' they arrogantly twist their heads, and you witness them turning away in entrenched pride (wa-hum mustakbirūn).",
    lexicon: "لَوَّوْا رُءُوسَهُمْ: somatic gesture of contemptuous rejection and intellectual arrogance.",
    core_bn: "বলা হলে ‘এসো রাসূল ক্ষমা চাইবেন’, তারা মাথা ঘুরিয়ে নেয় এবং তুমি তাদের অহংকারে মুখ ফেরাতে দেখবে।",
    core_en: "And when it is said to them: 'Come, the Messenger of Allah will ask forgiveness for you,' they turn their heads."
  },
  6: {
    bn: "তুমি তাদের জন্য ক্ষমা প্রার্থনা করো কিংবা ক্ষমা প্রার্থনা না করো—উভয়ই তাদের জন্য সমান (সাওয়া-উন ‘আলাইহিম আসতাগফারতা লাহুম আম লাম তাস্তাগফির লাহুম - sawā'un ‘alayhim astaghfarta lahum am lam tastaghfir lahum); আল্লাহ তাদেরকে কখনোই ক্ষমা করবেন না (লাইঁ ইয়াগফিরাল্লা-হু লাহুম - lay yaghfirallāhu lahum); নিশ্চয়ই আল্লাহ সত্যত্যাগী পাপাচারী সম্প্রদায়কে হিদায়াত করেন না (ইন্নাল্লা-হা লা- ইয়াহদিল ক্বাওমাল ফা-সিক্বীন - innallāha lā yahdī l-qawma l-fāsiqīn)।",
    en: "It is identical for them whether you ask forgiveness for them or do not ask forgiveness for them; Allah will never forgive them (lay yaghfirallāhu lahum); indeed, Allah does not guide the defiantly rebellious people.",
    lexicon: "لَن يَغْفِرَ اللَّهُ لَهُمْ: systematic impossibility of forgiveness for incorrigible, entrenched bad-faith actors.",
    core_bn: "তুমি ক্ষমা চাও বা না চাও সমান; আল্লাহ তাদের কখনোই ক্ষমা করবেন না; আল্লাহ পাপাচারীদের পথ দেখান না।",
    core_en: "It is all the same for them whether you ask forgiveness for them or do not ask forgiveness for them."
  },
  7: {
    bn: "তারাই তো বলে, ‘আল্লাহর রাসূলের সঙ্গীদের জন্য তোমরা কোনো সম্পদ ব্যয় করো না, যাতে তারা তাকে ছেড়ে চারদিকে ছড়িয়ে পড়ে’ (হুমুল্লাযীনা ইয়াক্বূলূনা লা- তুনফিক্বূ ‘অালা- মান ‘ইনদা রাসূলিল্লা-হি হাত্তা- ইয়ানফাদ্বদ্বূ - humu lladhīna yaqūlūna lā tunfiqū ‘alā man ‘inda rasūlillāhi ḥattā yanfaḍḍū); অথচ আকাশমণ্ডলী ও পৃথিবীর সমস্ত ধনভাণ্ডার তো আল্লাহরই মালিকানাধীন (ওয়া লিল্লা-হি খাযা-ইনুস-সামা-ওয়া-তি ওয়াল আরদ্বি - wa-lillāhi khazā'inu s-samāwāti wal-arḍ), কিন্তু মুনাফিকরা তা উপলব্ধি করতে পারে না (ওয়ালা-কিন্নাল মুনা-ফিক্বীনা লা- ইয়াফক্বাহূন - walākinna l-munāfiqīna lā yafqahūn)।",
    en: "They are the ones who urge: 'Do not spend on those who are with the Messenger of Allah until they disperse!' Yet to Allah belong the treasuries of the heavens and the earth (khazā'inu s-samāwāti wal-arḍ), but the hypocrites do not comprehend.",
    lexicon: "وَلِلَّهِ خَزَائِنُ السَّمَاوَاتِ وَالْأَرْضِ: absolute cosmic resource abundance belonging to Allah, rendering mortal boycotts futile.",
    core_bn: "তারাই বলে ‘রাসূলের সঙ্গীদের দিও না যাতে তারা সরে পড়ে’; আকাশ ও পৃথিবীর ভাণ্ডার তো আল্লাহরই, কিন্তু মুনাফিকরা বোঝে না।",
    core_en: "They are the ones who say: 'Do not spend on those who are with the Messenger of Allah until they disperse.'"
  },
  8: {
    bn: "তারা দম্ভভরে বলে, ‘আমরা যদি মদিনায় ফিরে যাই, তবে প্রতাপশালীরা অবশ্যই হীন দুর্বলদের সেখান থেকে বের করে দেবে’ (লায়ির রাজা‘না- ইলাল মাদীনাতী লাইউখরিজান্নাল আ‘আয্যু মিনহাল আযাল্লা - la'ir raja‘nā ila l-madīnati la-yukhrijanna l-a‘azzu minhā l-adhall); অথচ সমস্ত সম্মান ও প্রতাপ তো কেবল আল্লাহর, তাঁর রাসূলের এবং মু’মিনদের জন্য (ওয়া লিল্লা-হিল ‘ইযযাতু ওয়া লিরাসূলিহী ওয়া লিল-মু'মিনীন - wa-lillāhi l-‘izzatu wa-li-rasūlihī wa-lil-mu'minīn); কিন্তু মুনাফিকরা তা জানে না (ওয়ালা-কিন্নাল মুনা-ফিক্বীনা লা- ইয়া‘লামূন - walākinna l-munāfiqīna lā ya‘lamūn)।",
    en: "They boast: 'If we return to Madinah, the more honorable will surely expel therefrom the weaker!' But all true honor belongs to Allah, His Messenger, and the believers (wa-lillāhi l-‘izzah); but the hypocrites do not possess knowledge.",
    lexicon: "وَلِلَّهِ الْعِزَّةُ وَلِرَسُولِهِ وَلِلْمُؤْمِنِينَ: true institutional and existential honor belongs inviolably to the divine truth-bearers.",
    core_bn: "তারা বলে ‘মদীনায় ফিরলে সম্মানী দল হীনদের বের করে দেবে’; প্রকৃত সম্মান তো আল্লাহর, তাঁর রসূলের ও মুমিনদের।",
    core_en: "They say: 'If we return to al-Madinah, the more honored [for power] will surely expel therefrom the more humble.'"
  },
  9: {
    bn: "হে ঈমানদারগণ, তোমাদের ধন-সম্পদ ও সন্তান-সন্ততি যেন তোমাদেরকে আল্লাহর স্মরণ থেকে উদাসীন করে না ফেলে (লা- তুলহিকুম আমওয়া-লুকুম ওয়া লা- আওলা-দুকুম ‘আন যিকরিল্লা-হি - lā tulhikum amwālukum wa-lā awlādukum ‘an dhikrillāh); আর যারা এমন উদাসীন হবে তারাই চূড়ান্ত ক্ষতিগ্রস্ত ও দেউলিয়া (ওয়া মাইঁ ইয়াফ‘আল যা-লিকা ফা-উলা-ইকা হুমুল খা-সিরূন - wa-may yaf‘al dhālika fa-ulā'ika humu l-khāsirūn)।",
    en: "O you who have attained faith, let not your wealth nor your children divert you from the remembrance of Allah (dhikrillāh); and whoever does that—it is they who are the ultimate losers!",
    lexicon: "لَا تُلْهِكُمْ أَمْوَالُكُمْ وَلَا أَوْلَادُكُمْ عَن ذِكْرِ اللَّهِ: safeguarding against the cognitive and emotional distraction of material attachments.",
    core_bn: "হে মুমিনগণ, তোমাদের ধন ও সন্তান যেন তোমাদের আল্লাহর স্মরণ থেকে ভুলিয়ে না দেয়; যারা এমন করবে তারাই ক্ষতিগ্রস্ত।",
    core_en: "O you who have believed, let not your wealth and your children divert you from remembrance of Allah."
  },
  10: {
    bn: "আর তোমাদের কারো নিকট মৃত্যু উপস্থিত হওয়ার পূর্বেই আমি তোমাদেরকে যে রিজিক দান করেছি তা থেকে আল্লাহর পথে ব্যয় করো (ওয়া আনফিক্বূ মিম্মা- রাযাক্বনা-কুম মিন ক্বাবলি আইঁ ইয়া'তিয়া আহাদাকুমুল মাওতু - wa-anfiqū mimmā razaqnākum min qabli ay ya'tiya aḥadakumu l-mawt), অন্যথায় মৃত্যু উপস্থিত হলে সে অনুশোচনায় বলবে, ‘হে আমার রব, আমাকে যদি আর সামান্য অবকাশ দিতে, তবে আমি দান-সদকা করতাম এবং সৎকর্মশীলদের অন্তর্ভুক্ত হতাম’ (ফাইয়াক্বূলা রাব্বি লাওলা- আখখারতানী- ইলা- আজালিন ক্বারীবিন ফা-আসসাদ্দাক্বা ওয়া আকুম মিনাস-সা-লিহীন - fa-yaqūla rabbi lawlā akhkhartanī ilā ajalin qarībin fa-aṣṣaddaqa wa-akum mina ṣ-ṣāliḥīn)! ",
    en: "And spend of that which We have provided you before death confronts one of you and he pleads: 'My Lord, if only You would delay me for a brief respite so I would give charity and be among the righteous!'",
    lexicon: "لَوْلَا أَخَّرْتَنِي إِلَىٰ أَجَلٍ قَرِيبٍ: tragic terminal regret at biological cessation: yearning for a second chance to disburse charity.",
    core_bn: "মৃত্যু আসার আগেই ব্যয় করো; নয়তো সে বলবে, ‘হে রব, কেন কিছু সময় অবকাশ দিলে না, তবে সদকা করতাম ও সৎ হতাম!’",
    core_en: "And spend [in the way of Allah] from what We have provided you before death approaches one of you."
  },
  11: {
    bn: "কিন্তু আল্লাহ কখনোই কোনো প্রাণকে তার নির্ধারিত মেয়াদ এসে যাওয়ার পর আর এক মুহূর্তও বিলম্ব বা অবকাশ দেন না (ওয়া লাইঁ ইউআখখিরল্লা-হু নাফসান ইযা- জা-আ আজালুহা- - wa-lay yu'akhkhirallāhu nafsan idhā jā'a ajaluhā); আর তোমরা যা কিছু করো সে বিষয়ে আল্লাহ পূর্ণরূপে সম্যক অবগত (ওয়াল্লা-হু খাবীরুম বিমা- তা‘মালূন - wallāhu khabīrum bimā ta‘malūn)।",
    en: "But never will Allah delay a soul when its appointed term has arrived (idhā jā'a ajaluhā); and Allah is fully aware of all that you do.",
    lexicon: "وَلَن يُؤَخِّرَ اللَّهُ نَفْسًا إِذَا جَاءَ أَجَلُهَا: the absolute immutability of the programmed biological lifespan timestamp.",
    core_bn: "কিন্তু নির্ধারিত সময় এসে গেলে আল্লাহ কাউকে অবকাশ দেন না; তোমরা যা করো আল্লাহ তা ভালোভাবেই জানেন।",
    core_en: "But never will Allah delay a soul when its time has come."
  }
};
updateSurah(63, s63);

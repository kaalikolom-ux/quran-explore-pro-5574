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
      if (u.meta_bn) a.meta_bn = u.meta_bn;
      if (u.meta_en) a.meta_en = u.meta_en;
      if (u.lexicon) a.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.core_meaning_bn = u.core_bn;
      if (u.core_en) a.core_meaning_en = u.core_en;
      if (!a.metadata) a.metadata = {};
      a.metadata.consistency_4_82 = true;
      if (u.meta_en) a.metadata.theme = u.meta_en;
      if (u.lexicon) a.metadata.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.metadata.core_meaning_bn = u.core_bn;
      if (u.core_en) a.metadata.core_meaning_en = u.core_en;
      count++;
    }
  });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Surah ${surahNum}: updated ${count} ayahs.`);
}

// Surah 58 (Al-Mujadila)
updateSurah(58, {
  1: {
    bn: "নিশ্চয়ই আল্লাহ শুনেছেন সেই নারীর বক্তব্য (ক্বাদ সামি‘আল্লা-হু ক্বাওলাল্লাতী - qad sami‘allāhu qawla llatī) যে তার স্বামীর ব্যাপারে তোমার সাথে বাদানুবাদ করছিল এবং আল্লাহর কাছে তার অনুযোগ পেশ করছিল (তুজা-দিলুকা ফী যাওজিহা- ওয়া তাশতাকী ইলাল্লা-হি - tujādiluka fī zawjihā wa-tashtakī ilallāh); আর আল্লাহ তোমাদের দুজনের কথোপকথন নিবিড়ভাবে শুনছিলেন (ওয়াল্লা-হু ইয়াসমা‘উ তাহাওউরাকুমা- - wallāhu yasma‘u taḥāwurakumā); নিশ্চয়ই আল্লাহ সর্বশ্রোতা ও সর্বদর্শী (ইন্নাল্লা-হা সামী‘উম বাসীর - innallāha samī‘um baṣīr)।",
    en: "Allah has indeed heard the speech of the pleading woman who disputes with you regarding her spouse and presents her grievance unto Allah (qad sami‘allāhu qawla llatī); and Allah listens to your mutual dialogue; verily Allah is All-Hearing, All-Seeing (innallāha samī‘um baṣīr).",
    lexicon: "قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي: Allah has processed the auditory transmission of the petitioning woman.",
    core_bn: "আল্লাহ সেই নারীর কথা শুনেছেন যে তার স্বামীর বিষয়ে তোমার সাথে বাদানুবাদ করছিল।",
    core_en: "Allah has heard the speech of the woman who disputes with you."
  },
  2: {
    bn: "তোমাদের মধ্যে যারা স্ত্রীদের সাথে ‘যিহার’ করে (আল্লাযীনা ইউযা-হিরূনা মিনকুম মিন নিসা-ইহিম - alladhīna yuẓāhirūna minkum min nisā'ihim), জেনে রাখুক যে তারা তাদের গর্ভধারিণী মা নয় (মা- হুন্না উম্মাহা-তিহিম - mā hunna ummahātihim); তাদের মা তো কেবল তারাই যারা তাদেরকে গর্ভে ধারণ করে জন্ম দিয়েছে (ইন উম্মাহা-তুহুম ইল্লাল-লা-ঈ ওয়ালাদনাহুম - in ummahātuhum illa l-lā'ī waladnahum); নিশ্চয়ই তারা এক চরম গর্হিত ও ভিত্তিহীন অসত্য কথা বলে (ওয়া ইন্নাহুম লাইয়াক্বূলূনা মুনকারাম মিনাল ক্বাওলি ওয়া যূরা - wa-innahum la-yaqūlūna munkaram mina l-qawli wa-zūrā); তবে নিশ্চয়ই আল্লাহ পরম পাপমোচনকারী ও পরম ক্ষমাশীল (ওয়া ইন্নাল্লা-হা লা‘আফুউউন গাফূর - wa-innallāha la-‘afuwwun ghafūr)।",
    en: "Those among you who declare zihar against their wives—they are not their mothers (mā hunna ummahātihim); their mothers are none other than those who gave birth to them (in ummahātuhum illa l-lā'ī waladnahum); and indeed, they utter an abominable assertion and a blatant falsehood (munkaram mina l-qawli wa-zūrā); yet Allah is Pardoning, Forgiving.",
    lexicon: "مُنكَرًا مِّنَ الْقَوْلِ وَزُورًا: an abhorrent statement grounded in structural falsehood and biological absurdity.",
    core_bn: "তোমাদের মধ্যে যারা স্ত্রীদের সাথে যিহার করে, তাদের স্ত্রীরা তাদের মা নয়; তাদের মা কেবল জন্মদাত্রীগণই।",
    core_en: "Those who declare unlawful their wives—they are not their mothers; none are their mothers except those who gave birth to them."
  },
  3: {
    bn: "আর যারা নিজেদের স্ত্রীদের সাথে যিহার করে এবং পরে নিজেদের উচ্চারিত বক্তব্য প্রত্যাহার করে নেয় (ওয়াল্লাযীনা ইউযা-হিরূনা মিন নিসা-ইহিম ছুম্মা ইয়া‘ঊদূনা লিমা- ক্বা-লূ - walladhīna yuẓāhirūna min nisā'ihim thumma ya‘ūdūna limā qālū), তবে পরস্পরকে স্পর্শ করার পূর্বে তাদের প্রায়শ্চিত্ত হলো একজন দাসকে দাসত্ব থেকে মুক্ত করা (ফাতাহরীরু রাাক্বাবাতিম মিন ক্বাবলি আইঁ ইয়াতামা-স্সা- - fa-taḥrīru raqabatim min qabli ay yatamāssā); এর মাধ্যমে তোমাদেরকে আত্মশুদ্ধির শিক্ষা দেওয়া হচ্ছে (যা-লিকুম তূ‘আযূনা বিহ - dhālikum tū‘aẓūna bih); আর তোমরা যা কিছু করো সে বিষয়ে আল্লাহ পূর্ণরূপে সম্যক অবগত (ওয়াল্লা-হু বিমা- তা‘মালূনা খাবীর - wallāhu bimā ta‘malūna khabīr)।",
    en: "And those who declare zihar against their spouses and then revoke their speech—their atonement is the liberation of a bonded captive prior to mutual physical contact (fa-taḥrīru raqabatim min qabli ay yatamāssā); by this you are admonished; and Allah is fully aware of all you execute.",
    lexicon: "فَتَحْرِيرُ رَقَبَةٍ: liberation of a subjugated person, converting marital error into humanitarian restoration.",
    core_bn: "যারা যিহারের পর প্রত্যাহার করে, মিলনপূর্ব তাদের কাফফারা একজন দাস মুক্ত করা।",
    core_en: "Those who pronounce zihar and then retract—freeing a slave before physical contact."
  },
  4: {
    bn: "অতঃপর যার সেই আর্থিক সামর্থ্য নেই, সে পরস্পরকে স্পর্শ করার পূর্বে একনাগাড়ে পূর্ণ দুই মাস সিয়াম পালন করবে (ফামান লাম ইয়াজিদ ফাসিয়া-মু শাহরাইনি মুতাতা-বি‘আইনি মিন ক্বাবলি আইঁ ইয়াতামা-স্সা- - fa-man lam yajid fa-ṣiyāmu shahrayni mutatābi‘ayni min qabli ay yatamāssā); আর যে এতেও শারীরিক অক্ষম, সে ষাটজন অভাবগ্রস্ত মিসকিনকে অন্নদান করবে (ফামান লাম ইয়াস্তাত্বি‘ ফা-ইত্ব‘আ-মু সিত্তীনা মিসকীনা - fa-man lam yastati‘ fa-it‘āmu sittīna miskīnā); এই নৈতিক বিধান এ জন্যই যেন তোমরা আল্লাহ ও তাঁর রাসূলের নির্দেশনায় অবিচল বিশ্বাস স্থাপন করো (যা-লিকা লিতু'মিনূ বিল্লা-হি ওয়া রাসূলিহ - dhālika li-tu'minū billāhi wa-rasūlih); আর এগুলোই হলো আল্লাহর নির্ধারিত সামাজিক সীমারেখা (ওয়া তিলকা হুদূদুল্লা-হি - wa-tilka ḥudūdullāh); আর সত্য অস্বীকারকারীদের জন্য রয়েছে যন্ত্রণাদায়ক শাস্তি (ওয়া লিল-কা-ফিরীনা ‘আযা-বুন আলীম - wa-lil-kāfirīna ‘adhābun alīm)।",
    en: "And whoever lacks the means must fast two consecutive months prior to physical contact (fa-man lam yajid fa-ṣiyāmu shahrayni mutatābi‘ayni); and whoever is unable must feed sixty destitute persons (fa-it‘āmu sittīna miskīnā); this is so that you may have firm faith in Allah and His Messenger; these are the boundary limits of Allah (wa-tilka ḥudūdullāh); and for the deniers is a painful retribution.",
    lexicon: "تِلْكَ حُدُودُ اللَّهِ: these are the unalterable systemic and ethical boundaries established by the Almighty.",
    core_bn: "সামর্থ্যহীন হলে দুই মাস লাগাতার রোজা, আর অক্ষম হলে ষাটজন মিসকিনকে অন্নদান করতে হবে।",
    core_en: "Whoever cannot must fast two consecutive months or feed sixty needy persons."
  },
  5: {
    bn: "নিশ্চয়ই যারা আল্লাহ ও তাঁর রাসূলের সার্বজনীন বিধানের সরাসরি বিরোধিতা করে (ইন্নাল্লাযীনা ইউহা-দ্দূনাল্লা-হা ওয়া রাসূলাহূ - innalladhīna yuḥāddūnallāha wa-rasūlahū), তাদেরকে তেমনি লাঞ্ছিত ও ধ্বংস করা হবে যেমন লাঞ্ছিত করা হয়েছিল তাদের পূর্ববর্তীদেরকে (কুূবিতূ কামা- কুূবিতাল্লাযীনা মিন ক্বাবলিহিম - kubitū kamā kubita lladhīna min qablihim); আর আমি সুস্পষ্ট নিদর্শনাবলি অবতীর্ণ করেছি (ওয়া ক্বাদ আনযালনা- আ-য়া-তিম বাইয়িনা-ত - wa-qad anzalnā āyātim bayyināt); আর সত্য প্রত্যাখ্যানকারীদের জন্য রয়েছে অবমাননাকর লাঞ্ছনাপূর্ণ শাস্তি (ওয়া লিল-কা-ফিরীনা ‘আযা-বুম মুহীন - wa-lil-kāfirīna ‘adhābum muhīn)।",
    en: "Indeed, those who oppose Allah and His Messenger shall be abased just as their predecessors were abased (kubitū kamā kubita lladhīna min qablihim); and We have sent down manifest proofs; and for the truth-deniers is a humiliating retribution (wa-lil-kāfirīna ‘adhābum muhīn).",
    lexicon: "كُبِتُوا كَمَا كُبِتَ: disgraced, thwarted, and broken just as ancient hostile factions were shattered.",
    core_bn: "নিশ্চয়ই যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে, তারা লাঞ্ছিত হবে যেমন পূর্ববর্তীরা হয়েছিল।",
    core_en: "Indeed, those who oppose Allah and His Messenger are degraded as those before them."
  },
  6: {
    bn: "যেদিন আল্লাহ তাদের সকলকে পুনরুজ্জীবিত করে সমবেত করবেন (ইয়াওমা ইয়াব‘আছুহুমুল্লা-হু জামী‘আন - yawma yab‘athuhumu llāhu jamī‘an) এবং তাদেরকে জানিয়ে দেবেন তারা অতীতে কী কী কর্ম সম্পাদন করেছিল (ফাইয়ুনাব্বি'উহুম বিমা- ‘আমিলূ - fa-yunabbi'uhum bimā ‘amilū); আল্লাহ তার পুঙ্খানুপুঙ্খ হিসাব লিপিবদ্ধ করে রেখেছেন (আহসা-হুল্লা-হু - aḥṣāhullāh) যদিও তারা তা বিস্মৃত হয়ে গিয়েছিল (ওয়া নাসূহু - wa-nasūh); আর আল্লাহ প্রতিটি বিষয়ের প্রত্যক্ষদর্শী ও সাক্ষী (ওয়াল্লা-হু ‘অালা- কুল্লি শাই'ইন শাহীদ - wallāhu ‘alā kulli shay'in shahīd)।",
    en: "On the Day when Allah will resurrect all of them together and inform them of all they executed (fa-yunabbi'uhum bimā ‘amilū); Allah has precisely recorded it all while they forgot it (aḥṣāhullāhu wa-nasūh); and Allah is Witness over all things.",
    lexicon: "أَحْصَاهُ اللَّهُ وَنَسُوهُ: Allah has forensically tabulated every deed while mortal memory lapsed.",
    core_bn: "যেদিন আল্লাহ সবাইকে পুনরুত্থিত করবেন এবং জানিয়ে দেবেন তারা যা করত; আল্লাহ সব গণনা করে রেখেছেন।",
    core_en: "On the Day when Allah will resurrect them all and inform them of what they did."
  },
  7: {
    bn: "তুমি কি গভীরভাবে অনুধাবন করো না যে নভোমণ্ডল ও ভূমণ্ডলে যা কিছু বিদ্যমান আল্লাহ তার সবই জানেন (আলাম তারা আন্নাল্লা-হা ইয়া‘লামু মা- ফিস-সামা-ওয়া-তি ওয়া মা- ফিল আরদ্বি - alam tara annallāha ya‘lamu mā fī s-samāwāti wa-mā fī l-arḍ)? তিনজনের এমন কোনো গোপন পরামর্শ অনুষ্ঠিত হয় না যাতে চতুর্থজন হিসেবে তিনি উপস্থিত থাকেন না (মা- ইয়াকূনু মিন নাজওয়া- ছালা-ছাতিন ইল্লা- হুওয়া রা-বি‘উহুম - mā yakūnu min najwā thalāthatin illā huwa rābi‘uhum), কিংবা পাঁচজনের পরামর্শে ষষ্ঠজন হিসেবে তিনি থাকেন না (ওয়া লা- খামসাতিন ইল্লা- হুওয়া সা-দিসুহুম - wa-lā khamsatin illā huwa sādisuhum), কিংবা এর চেয়ে কম বা বেশি যা-ই হোক না কেন—তারা যেখানেই থাকুক না কেন তিনি সর্বত্র তাদের সাথে জ্ঞান ও উপস্থিতিতে বিদ্যমান (ওয়া লা- আদনা- মিন যা-লিকা ওয়া লা- আকছারা ইল্লা- হুওয়া মা‘আহুম আইনা মা- কা-নূ - wa-lā adnā min dhālika wa-lā akthara illā huwa ma‘ahum aynamā kānū); অতঃপর কিয়ামতের দিনে তিনি তাদেরকে তাদের কৃতকর্মের স্বরূপ জানিয়ে দেবেন (ছুম্মা ইউনাব্বি'উহুম বিমা- ‘আমিলূ ইয়াওমাল ক্বিয়া-মাহ - thumma yunabbi'uhum bimā ‘amilū yawma l-qiyāmah); নিশ্চয়ই আল্লাহ প্রতিটি বিষয়ে সর্বজ্ঞানী (ইন্নাল্লা-হা বিকুল্লি শাই'ইন ‘অালীম - innallāha bi-kulli shay'in ‘alīm)।",
    en: "Do you not see that Allah knows whatever is in the celestial realms and the earth? There is no private counsel of three but He is their fourth, nor five but He is their sixth, nor fewer than that nor more, but He is with them in knowledge wherever they may be; then on the Day of Resurrection He will inform them of what they did; indeed, Allah is Knower of all things.",
    lexicon: "مَا يَكُونُ مِن نَّجْوَىٰ ثَلَاثَةٍ إِلَّا هُوَ رَابِعُهُمْ: absolute omnipresent telemetry; zero hidden variables in reality.",
    core_bn: "তুমি কি জানো না নভোমণ্ডল ও ভূমণ্ডলের সব আল্লাহ জানেন? তিনজনের গোপনে পরামর্শ হলে তিনি চতুর্থ, পাঁচজনের হলে ষষ্ঠ।",
    core_en: "Do you not see that Allah knows what is in the heavens and earth? There is no private conversation but He is the fourth."
  },
  9: {
    bn: "হে সচেতন বিশ্বাসীগণ, তোমরা যখন পরস্পরে গোপনে কোনো পরামর্শ করো (ইয়া-আইয়ুহাল্লাযীনা আ-মানূ ইযা- তানা-জাইতুম - yā-ayyuhā lladhīna āmanū idhā tanājaytum), তখন অন্যায়, সীমালঙ্ঘন ও রাসূলের নির্দেশ অমান্য করার মতো ধ্বংসাত্মক বিষয়ে কোনো চক্রান্ত করো না (ফালা- তাতানা-জাও বিল-ইছমি ওয়াল-‘উদুওয়া-নি ওয়া মা‘সিয়াতির-রাসূল - fa-lā tatanājaw bil-ithmi wal-‘udwāni wa-ma‘ṣiyati r-rasūl); বরং তোমরা পারস্পরিক কল্যাণ, ন্যায়পরায়ণতা ও আত্মিক সচেতনতার বিষয়ে শলাপরামর্শ করো (ওয়া তানা-জাও বিল-বিররি ওয়াত-তাক্বওয়া- - wa-tanājaw bil-birri wat-taqwā); এবং আল্লাহকে সমীহ করে চলো যাঁর সমীপে তোমাদেরকে সমবেত করা হবে (ওয়াত্তাক্বুল্লা-হাল্লাযী ইলাইহি তুহশারূন - wattaqullāha lladhī ilayhi tuḥsharūn)।",
    en: "O you who have attained faith, when you confer privately, do not confer in sin, transgression, and defiance of the Messenger, but confer in virtue, righteousness, and conscious integrity (wa-tanājaw bil-birri wat-taqwā); and remain conscious of Allah, unto Whom you shall all be gathered.",
    lexicon: "وَتَنَاجَوْا بِالْبِرِّ وَالتَّقْوَىٰ: direct collective consultation towards constructive societal goodness and ethical safeguarding.",
    core_bn: "হে মুমিনগণ, তোমরা গোপনে কথা বললে পাপ ও অবাধ্যতার পরামর্শ করো না; বরং সৎকর্ম ও তাকওয়ার পরামর্শ করো।",
    core_en: "O you who believe, when you converse privately, do not converse in sin and aggression, but in righteousness."
  },
  10: {
    bn: "ক্ষতিকর গোপন ষড়যন্ত্রমূলক চক্রান্ত তো কেবল শয়তানি বিভ্রান্তিপ্রসূত (ইন্নামান-নাজওয়া- মিনাশ-শাইত্বা-নি - innamā n-najwā mina sh-shayṭān), যার উদ্দেশ্য হলো বিশ্বাসীদের অন্তরে বিষাদ ও উদ্বেগ সৃষ্টি করা (লিয়াহযুনাল্লাযীনা আ-মানূ - li-yaḥzuna lladhīna āmanū); অথচ আল্লাহর সার্বভৌম অনুমতি ছাড়া তা তাদের বিন্দুমাত্র ক্ষতি করতে পারে না (ওয়া লাইসা বিদ্বররিহিম শাই'আন ইল্লা- বি'ইযনিল্লা-হি - wa-laysa bi-ḍārrihim shay'an illā bi-idhnillāh); অতএব মু’মিনদের কর্তব্য কেবল আল্লাহর উপরই পরম ভরসা স্থাপন করা (ওয়া ‘আলাল্লা-হি ফালইয়াতাওয়াক্কালিল মু'মিনূন - wa-‘alallāhi fal-yatawakkali l-mu'minūn)।",
    en: "Private malicious conspiring is only from Satan that he may cause grief unto those who believe (li-yaḥzuna lladhīna āmanū); yet it cannot harm them in the least except by the leave of Allah; and upon Allah alone let the believers place their operational trust.",
    lexicon: "إِنَّمَا النَّجْوَىٰ مِنَ الشَّيْطَانِ: covert conspiratorial whisperings stem from destructive psychological entropy and deception.",
    core_bn: "গোপন কু-পরামর্শ তো শয়তানের পক্ষ থেকে, মুমিনদের চিন্তিত করার জন্য; তবে আল্লাহর হুকুম ছাড়া তা কোনো ক্ষতি করতে পারে না।",
    core_en: "Private conversation is only from Satan that he may grieve those who have believed."
  },
  12: {
    bn: "হে ঈমানদারগণ, তোমরা যখন রাসূলের সাথে একান্ত পরামর্শে মিলিত হতে চাও (ইয়া-আইয়ুহাল্লাযীনা আ-মানূ ইযা- না-জাইতুমুর-রাসূলা - yā-ayyuhā lladhīna āmanū idhā nājaytumu r-rasūla), তখন তোমাদের এই পরামর্শের পূর্বে সমাজকল্যাণে দান-সদকা পেশ করো (ফাক্বাদ্দিমূ বাইনা ইয়াদাই নাজওয়া-কুম সাদাক্বাহ - fa-qaddimū bayna yaday najwākum ṣadaqah); এটি তোমাদের সামাজিক ও আত্মিক পবিত্রতার জন্য অধিক কল্যাণকর ও নিষ্কলুষ (যা-লিকুম খাইরুল লাকুম ওয়া আত়হার - dhālika khayrul lakum wa-aṭhar); কিন্তু যদি তোমরা সদকার সংস্থান না পাও, তবে নিশ্চয়ই আল্লাহ ক্ষমাশীল ও পরম দয়ালু (ফা-ইল লাম তাজিদূ ফা-ইন্নাল্লা-হা গাফূরুর রাহীম - fa-il lam tajidū fa-innallāha ghafūrur raḥīm)।",
    en: "O you who have attained faith, when you consult privately with the Messenger, offer an act of charitable contribution prior to your consultation (fa-qaddimū bayna yaday najwākum ṣadaqah); that is superior for you and purer; but if you find not the means, then indeed Allah is Forgiving, Merciful.",
    lexicon: "فَقَدِّمُوا بَيْنَ يَدَيْ نَجْوَاكُمْ صَدَقَةً: precede private audience with philanthropic charity to deter frivolous claims.",
    core_bn: "হে মুমিনগণ, তোমরা রাসূলের সাথে গোপনে পরামর্শ করতে চাইলে তার আগে সদকা দাও; এটা তোমাদের জন্য শ্রেয় ও পবিত্র।",
    core_en: "O you who believe, when you consult the Messenger privately, spend in charity before your consultation."
  },
  13: {
    bn: "তোমরা কি একান্ত পরামর্শের পূর্বে সমাজকল্যাণে দান-সদকা প্রদানে সংকুচিত হয়ে পড়লে (আ-আশফাক্বতুম আন তুক্বাদ্দিমূ বাইনা ইয়াদাই নাজওয়া-কুম সাদাক্বা-ত - a-ashfaqtum an tuqaddimū bayna yaday najwākum ṣadaqāt)? যেহেতু তোমরা তা করতে পারলে না এবং আল্লাহ তোমাদের দুর্বলতা ক্ষমা করলেন (ফা-ইয লাম তাফ‘আলূ ওয়া তা-বাল্লা-হু ‘আলাইকুম - fa-idh lam taf‘alū wa-tāballāhu ‘alaykum), তবে তোমরা যথাযথভাবে সালাত কায়েম করো (ফা-আক্বীমুস-সালা-তা - fa-aqīmu ṣ-ṣalāt), নিয়মিত জাকাত আদায় করো (ওয়া আ-তুয-যাকা-তা - wa-ātu z-zakāt) এবং আল্লাহ ও তাঁর রাসূলের অনুশাসন মেনে চলো (ওয়া আতত্বী‘উল্লা-হা ওয়া রাসূলাহ - wa-aṭī‘ullāha wa-rasūlah); আর তোমরা যা কিছু কর্ম সম্পাদন করো সে বিষয়ে আল্লাহ পূর্ণরূপে সম্যক অবগত (ওয়াল্লা-হু খাবীরুম বিমা- তা‘মালূন - wallāhu khabīrum bimā ta‘malūn)।",
    en: "Did you hesitate out of apprehension to offer charities prior to your consultation? Since you did not execute it and Allah has pardoned you, then establish prayer (fa-aqīmu ṣ-ṣalāt), disburse purifying charity (wa-ātu z-zakāt), and obey Allah and His Messenger; and Allah is fully aware of all you do.",
    lexicon: "فَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ: focus upon the foundational institutional pillars of systemic prayer and economic purification.",
    core_bn: "তোমরা কি পরামর্শের আগে সদকা দিতে ভয় পেলে? তোমরা যখন তা পারলে না এবং আল্লাহ ক্ষমা করলেন, তখন সালাত কায়েম ও যাকাত দাও।",
    core_en: "Are you afraid to present charity before your consultation? Since you did not, establish prayer and give zakah."
  },
  14: {
    bn: "তুমি কি তাদের মানসিক অবস্থা পর্যবেক্ষণ করোনি যারা এমন এক জনগোষ্ঠীর সাথে মৈত্রী গড়ে তুলেছে যাদের উপর আল্লাহর ক্রোধ পতিত হয়েছে (আলাম তারা ইলাল্লাযীনা তাওয়াল্লাও ক্বাওমান গাদ্বিবাল্লা-হু ‘আলাইহিম - alam tara ila lladhīna tawallaw qawman ghaḍiballāhu ‘alayhim)? তারা না তোমাদের পক্ষের, আর না তাদের নিজেদের পক্ষের (মা- হুম মিনকুম ওয়া লা- মিনহুম - mā hum minkum wa-lā minhum); এবং তারা জেনেশুনেই মিথ্যা প্রতারণার উপর দৃঢ় শপথ করে (ওয়া ইয়াহলিফূনা ‘আলাল কাযিবি ওয়া হুম ইয়া‘লামূন - wa-yaḥlifūna ‘ala l-kadhibi wa-hum ya‘lamūn)।",
    en: "Have you not observed those who allied with a people with whom Allah is wrathful? They belong neither to you nor to them; and they swear to known falsehood with full cognitive awareness of their deceit (wa-yaḥlifūna ‘ala l-kadhibi wa-hum ya‘lamūn).",
    lexicon: "وَيَحْلِفُونَ عَلَى الْكَذِبِ وَهُمْ يَعْلَمُونَ: swearing deliberate false oaths while fully conscious of their deceit.",
    core_bn: "তুমি কি তাদের দেখনি যারা এমন এক জাতির সাথে বন্ধুত্ব করেছে যাদের প্রতি আল্লাহ ক্রুদ্ধ? তারা তোমাদেরও নয়, তাদেরও নয়।",
    core_en: "Have you not seen those who made allies of a people with whom Allah has become angry?"
  },
  15: {
    bn: "আল্লাহ তাদের আত্মঘাতী কপটতার জন্য প্রস্তুত রেখেছেন অত্যন্ত কঠোর শাস্তি (আ‘আদ্দাল্লা-হু লাহুম ‘আযা-বান শাদীদা - a‘addallāhu lahum ‘adhāban shadīdā); নিশ্চয়ই তারা যা কিছু করছে তা কতই না নিকৃষ্ট (ইন্নাহুম সা-আ মা- কা-নূ ইয়া‘মালূন - innahum sā'a mā kānū ya‘malūn)!",
    en: "Allah has prepared for them a severe retribution (a‘addallāhu lahum ‘adhāban shadīdā); vile indeed is that which they habitually perpetrate!",
    lexicon: "أَعَدَّ اللَّهُ لَهُمْ عَذَابًا شَدِيدًا: Allah has prepared for them an intensely harsh retributive consequence.",
    core_bn: "আল্লাহ তাদের জন্য কঠিন শাস্তি প্রস্তুত রেখেছেন; নিশ্চয়ই তারা যা করে তা অত্যন্ত নিকৃষ্ট!",
    core_en: "Allah has prepared for them a severe punishment. Indeed, it was evil that they were doing."
  },
  16: {
    bn: "তারা নিজেদের শপথগুলোকে আত্মরক্ষার বর্ম বা মিথ্যা ঢাল বানিয়ে নিয়েছে (ইত্তাখাযূ- আইমা-নাহুম জুন্নাহ - ittakhadhū aymānahum junnah), এবং এভাবে তারা মানুষকে আল্লাহর সরল পথ থেকে নিবৃত্ত করে (ফাসাদ্দূ ‘আন সাবীলিল্লা-হি - fa-ṣaddū ‘an sabīlillāh); ফলে তাদের জন্য রয়েছে চরম লাঞ্ছনাপূর্ণ শাস্তি (ফালাহুম ‘আযা-বুম মুহীন - fa-lahum ‘adhābum muhīn)।",
    en: "They took their deceptive oaths as a protective shield (ittakhadhū aymānahum junnah), thereby turning others away from the path of Allah; therefore for them is an abasing and humiliating retribution (fa-lahum ‘adhābum muhīn).",
    lexicon: "اتَّخَذُوا أَيْمَانَهُمْ جُنَّةً: employing solemn oaths cynically as shields to camouflage hypocrisy and subversion.",
    core_bn: "তারা তাদের শপথগুলোকে ঢাল বানিয়ে নিয়েছে এবং মানুষকে আল্লাহর পথ থেকে বাধা দেয়; সুতরাং তাদের জন্য লাঞ্ছনাদায়ক শাস্তি।",
    core_en: "They took their oaths as a cover, so they averted [people] from the way of Allah; for them is a humiliating punishment."
  },
  18: {
    bn: "যেদিন আল্লাহ তাদের সবাইকে পুনরায় জীবিত করে সমবেত করবেন (ইয়াওমা ইয়াব‘আছুহুমুল্লা-হু জামী‘আ - yawma yab‘athuhumu llāhu jamī‘ā), তখন তারা তাঁর কাছেও তেমনি মিথ্যা শপথ করবে যেমন তারা তোমাদের কাছে শপথ করে থাকে (ফায়াহলিফূনা লাহূ কামা- ইয়াহলিফূনা লাকুম - fa-yaḥlifūna lahū kamā yaḥlifūna lakum), এবং তারা আত্মপ্রবঞ্চনায় মনে করে যে তাদের কথার কোনো সত্য ভিত্তি আছে (ওয়া ইয়াহসাবূনা আন্নাহুম ‘অালা- শাই' - wa-yaḥsabūna annahum ‘alā shay'); জেনে রাখো, তারা নিঃসন্দেহে চূড়ান্ত মিথ্যাবাদী (আলা- ইন্নাহুম হুমুল কা-যিবূন - alā innahum humu l-kādhibূন)! ",
    en: "On the Day when Allah resurrects them all together, they will swear to Him just as they swear to you, deluding themselves that they stand upon some valid ground; know with certainty that they are indeed the consummate liars!",
    lexicon: "يَحْسَبُونَ أَنَّهُمْ عَلَىٰ شَيْءٍ: completely self-deluded into believing that their fraudulent pretense holds existential weight.",
    core_bn: "যেদিন আল্লাহ তাদের সবাইকে পুনরুত্থিত করবেন, তখন তারা তাঁর সামনেও তেমনি শপথ করবে যেমন তোমাদের সামনে করে।",
    core_en: "On the Day when Allah will resurrect them all and they will swear to Him as they swear to you."
  },
  19: {
    bn: "শয়তানি প্ররোচনা তাদের চিন্তাশক্তিকে সম্পূর্ণরূপে আচ্ছন্ন করে ফেলেছে (ইসতাহওয়াযা ‘আলাইহিমুশ-শাইত্বা-নু - istaḥwadha ‘alayhimu sh-shayṭān), ফলে সে তাদেরকে আল্লাহর আত্মসচেতন স্মরণ ভুলিয়ে দিয়েছে (ফা-আনসা-হুম যিকরুল্লা-হ - fa-ansāhum dhikrallāh); এরা তো শয়তানেরই দলভুক্ত (উলা-ইকা হিযবুশ-শাইত্বা-ন - ulā'ika ḥizbu sh-shayṭān); জেনে রাখো, শয়তানের দলই হলো চূড়ান্ত ক্ষতিগ্রস্ত ও দেউলিয়া (আলা- ইন্না হিযবাশ-শাইত্বা-নি হুমুল খা-সিরূন - alā inna ḥizba sh-shayṭāni humu l-khāsirūn)।",
    en: "Satan has completely overcome their cognitive agency (istaḥwadha ‘alayhimu sh-shayṭān), causing them to forget the conscious remembrance of Allah; they are the faction of Satan; indeed, it is the faction of Satan that are the utter losers!",
    lexicon: "اسْتَحْوَذَ عَلَيْهِمُ الشَّيْطَانُ: completely subjugated and overridden by cognitive entropy and delusion.",
    core_bn: "শয়তান তাদের ওপর প্রভাব বিস্তার করেছে এবং আল্লাহর স্মরণ ভুলিয়ে দিয়েছে; তারা শয়তানের দল। শয়তানের দলই ক্ষতিগ্রস্ত।",
    core_en: "Satan has overcome them and made them forget the remembrance of Allah. Those are the party of Satan."
  },
  20: {
    bn: "নিশ্চয়ই যারা আল্লাহ ও তাঁর রাসূলের সত্যবাণীর বিরুদ্ধে বৈরিতা ও শত্রুতা করে (ইন্নাল্লাযীনা ইউহা-দ্দূনাল্লা-হা ওয়া রাসূলাহূ - innalladhīna yuḥāddূনallāha wa-rasūlahū), তারাই সর্বাধিক লাঞ্ছিত ও অপদস্থদের অন্তর্ভুক্ত হবে (উলা-ইকা ফিল আযাল্লীন - ulā'ika fī l-adhallīn)।",
    en: "Verily, those who trigger hostile opposition against Allah and His Messenger—they shall be numbered among the most humiliated and degraded of beings (ulā'ika fī l-adhallīn).",
    lexicon: "فِي الْأَذَلِّينَ: consigned to the lowest tier of objective moral and spiritual ignominy.",
    core_bn: "নিশ্চয়ই যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে, তারাই চরম লাঞ্ছিতদের অন্তর্ভুক্ত।",
    core_en: "Indeed, the ones who oppose Allah and His Messenger - those will be among the most humbled."
  },
  21: {
    bn: "আল্লাহ চিরন্তন নিয়মে নির্ধারণ করে রেখেছেন: ‘আমি এবং আমার প্রেরিত রাসূলগণই চূড়ান্তভাবে বিজয়ী হব’ (কাতাবাল্লা-হু লা-আগলিমান্না আনা- ওয়া রুসুলী - kataballāhu la-aghlibanna anā wa-rusulī); নিশ্চয়ই আল্লাহ সর্বশক্তিমান ও পরম পরাক্রমশালী (ইন্নাল্লা-হা ক্বাউইয়ুন ‘অাযীয - innallāha qawiyyun ‘azīz)।",
    en: "Allah has irrevocably decreed: 'I and My messengers shall most certainly prevail!' (kataballāhu la-aghlibanna anā wa-rusulī); indeed, Allah is All-Powerful, Almighty (innallāha qawiyyun ‘azīz).",
    lexicon: "كَتَبَ اللَّهُ لَأَغْلِبَنَّ أَنَا وَرُسُلِي: an absolute systemic decree that foundational divine truth ultimately triumphs over falsehood.",
    core_bn: "আল্লাহ সিদ্ধান্ত নিয়েছেন, ‘আমি এবং আমার রাসুলগণ অবশ্যই বিজয়ী হব’; নিশ্চয়ই আল্লাহ মহাশক্তিধর, পরাক্রমশালী।",
    core_en: "Allah has written, 'I will surely overcome, I and My messengers.' Indeed, Allah is Powerful and Exalted in Might."
  }
});

// Surah 59 (Al-Hashr) Ayah 12
updateSurah(59, {
  12: {
    bn: "যদি তাদেরকে বহিষ্কার করা হয়, তবে তারা কখনো তাদের সাথে বের হয়ে যাবে না (লা'ইন উখরিজূ লা- ইয়াখরুজূনা মা‘আহুম - la'in ukhrijū lā yakhrujūna ma‘ahum); আর যদি তাদের বিরুদ্ধে যুদ্ধ সংঘটিত হয়, তবে তারা তাদেরকে কোনো সাহায্য করবে না (ওয়া লা'ইন ক্বূতিহূ লা- ইয়ানসুরূনাহুম - wa-la'in qūtilū lā yanṣurūnahum); আর যদি তারা কখনো সাহায্য করতে এগিয়েও আসে, তবে তারা যুদ্ধক্ষেত্র থেকে পৃষ্ঠপ্রদর্শন করে পলায়ন করবে (ওয়া লা'ইন নাসারূহুম লাইউওয়াল্লুন্নাল আদবা-র - wa-la'in naṣarūhum la-yuwallunna l-adbār); অতঃপর তারা নিজেরাও কোনো প্রকার সাহায্যপ্রাপ্ত হবে না (ছুম্মা লা- ইউনসারূন - thumma lā yunṣarūn)।",
    en: "If they are expelled, they will never depart alongside them (la'in ukhrijū lā yakhrujūna ma‘ahum); and if they are fought against, they will never deliver them aid; and even if they attempted to assist them, they would turn their backs in flight, and thereafter they will receive no help (thumma lā yunṣarūn).",
    lexicon: "لَئِنْ أُخْرِجُوا لَا يَخْرُجُونَ مَعَهُمْ: exposure of hypocritical false promises of solidarity; cowardice under crisis.",
    core_bn: "যদি তাদের বের করে দেওয়া হয়, তবে তারা তাদের সাথে বের হবে না; আর আক্রান্ত হলে তারা সাহায্য করবে না।",
    core_en: "If they are expelled, they will not go out with them; and if they are fought, they will not aid them."
  }
});

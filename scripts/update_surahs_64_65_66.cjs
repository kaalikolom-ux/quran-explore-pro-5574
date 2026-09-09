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

// Surah 64: At-Taghabun (18 ayahs)
const s64 = {
  1: {
    bn: "মহাজাগতিক আকাশমণ্ডলী ও পৃথিবীর জীবমণ্ডলে যা কিছু বিদ্যমান, সবই পরম স্রষ্টা আল্লাহর প্রশংসাপূর্ণ মহিমা ঘোষণা করে (ইউসাব্বিহু লিল্লা-হি মা- ফিস-সামা-ওয়া-তি ওয়া মা- ফিল আরদ্ব - yusabbiḥu lillāhi mā fī s-samāwāti wa-mā fī l-arḍ); সার্বভৌম রাজত্ব একমাত্র তাঁরই এবং সমস্ত প্রশংসা কেবল তাঁরই প্রাপ্য (লাহুল মুলকু ওয়া লাহুল হামদ - lahu l-mulku wa-lahu l-ḥamd); আর তিনি সমস্ত কিছুর ওপর পূর্ণ ক্ষমতাবান (ওয়া হুওয়া ‘অালা- কুল্লি শাইয়িন ক্বাদীর - wa-huwa ‘alā kulli shay’in qadīr)।",
    en: "Whatever exists throughout the celestial realms and the terrestrial biosphere glorifies Allah (yusabbiḥu lillāhi mā fī s-samāwāti wa-mā fī l-arḍ); unto Him belongs sovereign dominion and unto Him is all praise (lahu l-mulku wa-lahu l-ḥamd), and He possesses absolute power over all things (wa-huwa ‘alā kulli shay’in qadīr).",
    lexicon: "يُسَبِّحُ لِلَّهِ: continuous oscillation and cosmic attunement of all entities toward the Creator; لَهُ الْمُلْكُ: ultimate sovereignty and lawful control.",
    core_bn: "আকাশমণ্ডল ও পৃথিবীর সবকিছু আল্লাহর মহিমা ঘোষণা করে; রাজত্ব ও প্রশংসা তাঁরই, আর তিনি সব কিছুর ওপর ক্ষমতাবান।",
    core_en: "Whatever is in the heavens and whatever is on the earth glorifies Allah; to Him belongs dominion, and to Him belongs praise, and He is over all things competent."
  },
  2: {
    bn: "তিনিই তোমাদের সৃষ্টি করেছেন (হুওয়াল্লাযী খালাক্বাকুম - huwalladhī khalaqakum); অতঃপর তোমাদের মধ্যকার কেউ সত্য অস্বীকারকারী অবিশ্বাসী (ফামিনকুম কা-ফির - fa-minkum kāfir), আবার কেউ সত্যে আস্থাবান বিশ্বাসী (ওয়া মিনকুম মু'মিন - wa-minkum mu’min); আর তোমরা যা কিছু কর্ম সম্পাদন করো, আল্লাহ তার সম্যক দ্রষ্টা (ওয়াল্লা-হু বিমা- তা‘মালূনা বাসীর - wallāhu bimā ta‘malūna baṣīr)।",
    en: "He is the One Who created you (huwalladhī khalaqakum); yet among you is the denier of truth (fa-minkum kāfir) and among you is the sincere believer (wa-minkum mu’min); and Allah is fully observant of all that you do (wallāhu bimā ta‘malūna baṣīr).",
    lexicon: "خَلَقَكُمْ: biological and conscious creation; كَافِرٌ / مُّؤْمِنٌ: human cognitive bifurcation into truth-rejection versus truth-affirmation.",
    core_bn: "তিনি তোমাদের সৃষ্টি করেছেন, অতঃপর তোমাদের মধ্যে কেউ কাফির এবং কেউ মুমিন; তোমরা যা করো আল্লাহ তা দেখেন।",
    core_en: "It is He who created you, and among you is the disbeliever, and among you is the believer. And Allah of what you do is Seeing."
  },
  3: {
    bn: "তিনি নভোমণ্ডল ও ভূমণ্ডলকে পরম সত্য ও সুনির্দিষ্ট মহাজাগতিক নিয়মে সৃষ্টি করেছেন (খালাক্বাস-সামা-ওয়া-তি ওয়াল আরদ্বা বিল-হাক্বক্ব - khalaqa s-samāwāti wal-arḍa bil-ḥaqq) এবং তিনি তোমাদের আকৃতি দান করেছেন ও তোমাদের রূপকে করেছেন সর্বোত্তম ও সুষম (ওয়া সাওয়ারাকুম ফা-আহসানা সুওয়ারাকুম - wa-ṣawwarakum fa-aḥsana ṣuwarakum); আর চূড়ান্ত প্রত্যাবর্তন তাঁরই সমীপে (ওয়া ইলাইহিল মাসীর - wa-ilayhi l-maṣīr)।",
    en: "He created the celestial domains and the earth in ultimate truth and physical precision (khalaqa s-samāwāti wal-arḍa bil-ḥaqq), and He fashioned your anatomical form and perfected your morphology (wa-ṣawwarakum fa-aḥsana ṣuwarakum); and unto Him is the ultimate destination (wa-ilayhi l-maṣīr).",
    lexicon: "بِالْحَقِّ: established upon undeniable empirical laws and cosmic balance; فَأَحْسَنَ صُوَرَكُمْ: morphological optimization of the human organism.",
    core_bn: "তিনি আসমান ও জমিনকে যথাযথভাবে সৃষ্টি করেছেন এবং তোমাদের আকৃতি দান করে তা সুন্দর করেছেন; আর তাঁরই কাছে প্রত্যাবর্তন।",
    core_en: "He created the heavens and earth in truth and formed you and perfected your forms; and to Him is the final arrival."
  },
  4: {
    bn: "তিনি জানেন যা কিছু আকাশমণ্ডল ও পৃথিবীতে রয়েছে (ইয়া‘লামু মা- ফিস-সামা-ওয়া-তি ওয়াল আরদ্ব - ya‘lamu mā fī s-samāwāti wal-arḍ), এবং তিনি অবগত যা কিছু তোমরা গোপনে রাখো ও যা প্রকাশ করো (ওয়া ইয়া‘লামু মা- তুসিররূনা ওয়া মা- তু‘লিনূন - wa-ya‘lamu mā tusirrūna wa-mā tu‘linūn); আর আল্লাহ অন্তরের অন্তঃস্থ গোপন সংকল্প সম্পর্কেও সম্যক পরিজ্ঞাত (ওয়াল্লা-হু ‘অালীমুম বিযা-তিস-সুদূর - wallāhu ‘alīmum bi-dhāti ṣ-ṣudūr)।",
    en: "He knows whatever is within the heavens and the earth, and He knows what you conceal and what you reveal (wa-ya‘lamu mā tusirrūna wa-mā tu‘linūn); and Allah is fully aware of the innermost states of human consciousness and hearts (wallāhu ‘alīmum bi-dhāti ṣ-ṣudūr).",
    lexicon: "بِذَاتِ الصُّدُورِ: the subtle neuro-spiritual contents and subconscious intents concealed within human minds.",
    core_bn: "তিনি নভোমণ্ডল ও ভূমণ্ডলের সবকিছু জানেন এবং তোমাদের গোপন ও প্রকাশ্য বিষয়ও অবগত; তিনি অন্তরের বিষয়ও জানেন।",
    core_en: "He knows what is within the heavens and earth and knows what you conceal and what you declare. And Allah is Knowing of that within the breasts."
  },
  5: {
    bn: "তোমাদের নিকট কি সেই সব সত্য অস্বীকারকারীদের সংবাদ পৌঁছেনি যারা ইতিপূর্বে কুফরি করেছিল (আলাম ইয়া'তিকুম নাবা'উল্লাযীনা কাফারূ মিন ক্বাবলু - alam ya’tikum naba’u lladhīna kafarū min qablu)? অতঃপর তারা তাদের কৃতকর্মের মারাত্মক পরিণতি আস্বাদন করেছিল (ফাযা-ক্বূ ওয়াবা-লা আমরিহিম - fa-dhāqū wabāla amrihim); আর পরকালে তাদের জন্য রয়েছে এক যন্ত্রণাদায়ক শাস্তি (ওয়া লাহুম ‘আযা-বুন আলীম - wa-lahum ‘adhābun alīm)।",
    en: "Has there not reached you the historical report of those who denied the truth before (alam ya’tikum naba’u lladhīna kafarū min qablu)? They tasted the devastating consequence of their conduct (fa-dhāqū wabāla amrihim); and for them is an excruciating penalty (wa-lahum ‘adhābun alīm).",
    lexicon: "وَبَالَ أَمْرِهِمْ: the inevitable catastrophic reaction resulting from moral corruption and systemic defiance.",
    core_bn: "তোমাদের কাছে কি পূর্ববর্তী কাফিরদের খবর আসেনি? তারা নিজেদের কাজের অশুভ পরিণতি ভোগ করেছিল এবং তাদের জন্য রয়েছে যন্ত্রণাদায়ক শাস্তি।",
    core_en: "Has there not come to you the news, of those who disbelieved before? So they tasted the bad consequence of their affair, and they will have a painful punishment."
  },
  6: {
    bn: "তা এজন্য যে, তাদের কাছে তাদের রাসূলগণ সুস্পষ্ট প্রমাণাদিসহ আসতেন (কা-নাত তা'তীহিম রুসুলুহুম বিল-বাইয়িনা-তি - kānat ta’tīhim rusuluhum bil-bayyināt), তখন তারা বলত, ‘একজন সাধারণ মানুষই কি আমাদের পথনির্দেশ করবে (আ-বাশারুইঁ ইয়াহদূনানা- - a-basharun yahdūnanā)?’ অতঃপর তারা সত্য অস্বীকার করল এবং মুখ ফিরিয়ে নিল (ফাকাফারূ ওয়া তাওয়াল্লাও - fa-kafarū wa-tawallaw); অথচ আল্লাহ তাদের কোনো কিছুর পরোয়া করেন না (ওয়াসতাগনাল্লা-হ - wastaghnallāh); আর আল্লাহ চির-অমুখাপেক্ষী ও পরম প্রশংসিত (ওয়াল্লা-হু গানিয়্যুন হামীদ - wallāhu ghaniyyun ḥamīd)।",
    en: "That was because their messengers used to come to them with lucid evidential signs (bil-bayyināt), but they argued: 'Shall mere mortal human beings guide us?' So they disbelieved and turned away (fa-kafarū wa-tawallaw); and Allah had no need of them, for Allah is Self-Sufficient and Worthy of all Praise (wallāhu ghaniyyun ḥamīd).",
    lexicon: "أَبَشَرٌ يَهْدُونَنَا: arrogance rejecting mortal human agency in divine transmission; اسْتَغْنَى اللَّهُ: absolute divine independence and self-sufficiency.",
    core_bn: "রাসূলগণ সুস্পষ্ট প্রমাণসহ তাদের নিকট আসত, কিন্তু তারা বলত ‘মানুষই কি আমাদের পথ দেখাবে?’ ফলে তারা কুফরি করল ও মুখ ফিরিয়ে নিল; আল্লাহ কারও মুখাপেক্ষী নন।",
    core_en: "That is because their messengers used to come to them with clear proofs, but they said, 'Shall human beings guide us?' and they disbelieved and turned away."
  },
  7: {
    bn: "সত্য অস্বীকারকারীরা দাবি করে যে তাদেরকে কখনই পুনরুত্থিত করা হবে না (যা‘আমাল্লাযীনা কাফারূ- আল লাইঁ ইউব‘আছূ - za‘ama lladhīna kafarū an lan yub‘athū); বলো, ‘অবশ্যই হ্যাঁ! আমার প্রতিপালকের শপথ, তোমাদেরকে নিশ্চয়ই পুনরুজ্জীবিত করা হবে (বালা- ওয়া রাব্বী লাতুব‘আছুন্না - balā wa-rabbī latub‘athunna), অতঃপর তোমরা যা আমল করেছিলে সে সম্পর্কে তোমাদের নিশ্চিতভাবে অবহিত করা হবে (ছুম্মা লাতুনাব্বা'উন্না বিমা- ‘আমিলতুম - thumma latunabba’unna bimā ‘amiltum); আর এ পুনরুত্থান আল্লাহর পক্ষে অতীব সহজ’ (ওয়া যা-লিকা ‘অালাল্লা-হি ইয়াসীর - wa-dhālika ‘alallāhi yasīr)।",
    en: "Those who disbelieve claim that they will never be resurrected (za‘ama lladhīna kafarū an lan yub‘athū). Say: 'Yes, by my Lord, you will surely be resurrected (balā wa-rabbī latub‘athunna), and then you will surely be informed of the exact records of what you did; and that is effortless for Allah' (wa-dhālika ‘alallāhi yasīr).",
    lexicon: "لَتُبْعَثُنَّ ثُمَّ لَتُنَبَّؤُنَّ: irrevocable resurrection followed by comprehensive forensic accountability; يَسِيرٌ: mathematically and energetically trivial for the Infinite Creator.",
    core_bn: "কাফিররা মনে করে তাদের পুনরুত্থিত করা হবে না; বলুন, ‘অবশ্যই আমার রবের শপথ, তোমাদের পুনরুজ্জীবিত করা হবে এবং যা করেছিলে তা জানানো হবে।’",
    core_en: "Those who disbelieve have claimed that they will never be resurrected. Say, 'Yes, by my Lord, you will surely be resurrected; then you will surely be informed of what you did.'"
  },
  8: {
    bn: "অতএব তোমরা ঈমান আনো আল্লাহর প্রতি, তাঁর রাসূলের প্রতি এবং সেই আলোর প্রতি যা আমরা অবতীর্ণ করেছি (ফা-আ-মিনূ বিল্লা-হি ওয়া রাসূলিহী ওয়ান-নূরি ল্লাযী- আনযালনা- - fa-āminū billāhi wa-rasūlihī wan-nūri lladhī anzalnā); আর তোমরা যা কিছু করো সে সম্পর্কে আল্লাহ সম্যক অবহিত (ওয়াল্লা-হু বিমা- তা‘মালূনা খাবীর - wallāhu bimā ta‘মালূনা khabīr)।",
    en: "Therefore, believe in Allah and His Messenger and the illuminating light which We have revealed (wan-nūri lladhī anzalnā); and Allah is fully acquainted with everything you do (wallāhu bimā ta‘malūna khabīr).",
    lexicon: "النُّورِ: the divine radiant guidance of the Quran illuminating existential darkness; خَبِيرٌ: possessing exhaustive insight into all actions.",
    core_bn: "অতএব তোমরা আল্লাহ, তাঁর রাসূল ও অবতীর্ণ নূরের প্রতি ঈমান আনো; তোমরা যা করো আল্লাহ সে বিষয়ে সম্যক অবগত।",
    core_en: "So believe in Allah and His Messenger and the light which We have sent down. And Allah is Aware of what you do."
  },
  9: {
    bn: "যেদিন তিনি তোমাদের সবাইকে সমবেত করবেন সেই মহা সমাবেশের দিবসে (ইয়াওমা ইয়াজমা‘উকুম লিইয়াওমিল জাম‘ - yawma yajma‘ukum li-yawmi l-jam‘); সেটিই হবে লাভ-ক্ষতির চূড়ান্ত প্রকাশের দিন (যা-লিকা ইয়াওমুত-তাগা-বুন - dhālika yawmu t-taghābun); আর যে ব্যক্তি আল্লাহর প্রতি বিশ্বাস স্থাপন করে এবং সৎকর্ম সম্পাদন করে, তিনি তার পাপসমূহ মোচন করে দেবেন (ইউকাফ্ফির ‘আনহু সাইয়িআ-তিহী - yukaffir ‘anhu sayyi’ātih) এবং তাকে প্রবেশ করাবেন এমন উদ্যানে যার তলদেশ দিয়ে নদীমালা প্রবাহিত (তাজরী মিন তাহতিহাল আনহা-র - tajrī min taḥtihā l-anhār), সেখানে তারা চিরকাল থাকবে (খা-লিদীনা ফীহা- আবাদা- - khālidīna fīhā abadā); আর এটিই মহাসাফল্য (যা-লিকাল ফাওযুল ‘অাযীম - dhālika l-fawzu l-‘aẓīm)।",
    en: "On the Day when He will assemble you for the Day of Gathering (yawmi l-jam‘)—that will be the Day of Mutual Loss and Gain, the systemic revelation of true value (dhālika yawmu t-taghābun). And whoever believes in Allah and works righteousness, He will expiate their misdeeds and admit them into gardens beneath which rivers flow, abiding therein forever; that is the supreme triumph (dhālika l-fawzu l-‘aẓīm).",
    lexicon: "يَوْمُ التَّغَابُنِ: the day of mutual loss and gain, where illusion dissipates and the actual ontological balance of all human investments is exposed.",
    core_bn: "সেদিন আল্লাহ তোমাদের সমাবেশের দিনে একত্র করবেন, সেটি লাভ-লোকসানের দিন; যে ঈমান আনে ও সৎকাজ করে আল্লাহ তার পাপ ক্ষমা করে জান্নাতে প্রবেশ করাবেন।",
    core_en: "The Day He will assemble you for the Day of Assembly - that is the Day of Deprivation. And whoever believes in Allah and does righteousness - He will remove from him his misdeeds."
  },
  10: {
    bn: "আর যারা সত্য অস্বীকার করেছে এবং আমাদের নিদর্শনগুলোকে মিথ্যা প্রতিপন্ন করেছে, তারাই অগ্নিকুণ্ডের অধিবাসী (উলা-ইকা আসহা-বুন না-র - ulā’ika aṣḥābu n-nār), সেখানে তারা স্থায়ী হবে (খা-লিদীনা ফীহা- - khālidīna fīhā); আর তা কতই না নিকৃষ্ট গন্তব্য (ওয়া বি’সাল মাসীর - wa-bi’sa l-maṣīr)! ",
    en: "But those who disbelieved and rejected Our signs—they are the companions of the Fire (aṣḥābu n-nār), abiding therein eternally; and wretched is that destination (wa-bi’sa l-maṣīr)!",
    lexicon: "أَصْحَابُ النَّارِ: those whose persistent denial condemns them to the intense energy-state of retribution.",
    core_bn: "আর যারা কুফরি করেছে ও নিদর্শনসমূহ অস্বীকার করেছে তারা জাহান্নামের অধিবাসী, সেখানেই তারা চিরকাল থাকবে।",
    core_en: "But the ones who disbelieved and denied Our verses - those are the companions of the Fire, abiding eternally therein; and wretched is the destination."
  },
  11: {
    bn: "আল্লাহর অনুমতি ও কার্যকারণ ছাড়া কোনো বিপদই আপতিত হয় না (মা- আসা-বা মিম মুসীবাতিন ইল্লা- বি-ইযনিল্লা-হি - mā aṣāba min muṣībatin illā bi-idhnillāh); আর যে ব্যক্তি আল্লাহর প্রতি আন্তরিক বিশ্বাস স্থাপন করে, তিনি তার অন্তরকে সঠিক পথে পরিচালিত করেন (ওয়া মাইঁ ইউ'মিম বিল্লা-হি ইয়াহদি ক্বালবাহ - wa-man yu’mim billāhi yahdi qalbah); আর আল্লাহ প্রতিটি বিষয় সম্পর্কে সম্যক পরিজ্ঞাত (ওয়াল্লা-হু বিকুল্লি শাইয়িন ‘অালীম - wallāhu bi-kulli shay’in ‘alīm)।",
    en: "No calamity strikes except by the permission and cosmic ordinance of Allah (illā bi-idhnillāh); and whoever truly believes in Allah, He guides their heart to equanimity and insight (yahdi qalbah); and Allah is fully Cognizant of all things (wallāhu bi-kulli shay’in ‘alīm).",
    lexicon: "مَا أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ: no catastrophic shock occurs outside divine cosmic laws; يَهْدِ قَلْبَهُ: neurological and spiritual stabilization under stress.",
    core_bn: "আল্লাহর অনুমতি ছাড়া কোনো বিপদ আসে না; যে আল্লাহর প্রতি ঈমান রাখে তিনি তার হৃদয়কে সঠিক পথ দেখান।",
    core_en: "No disaster strikes except by permission of Allah. And whoever believes in Allah - He will guide his heart. And Allah is Knowing of all things."
  },
  12: {
    bn: "আর তোমরা আল্লাহর আনুগত্য করো এবং রাসূলের আনুগত্য করো (ওয়া আতী‘উল্লা-হা ওয়া আতী‘উর-রাসূল - wa-aṭī‘ullāha wa-aṭī‘u r-rasūl); অতঃপর যদি তোমরা মুখ ফিরিয়ে নাও, তবে আমাদের রাসূলের দায়িত্ব কেবল সুস্পষ্ট বার্তা পৌঁছে দেওয়া (ফা-ইন্নামা- ‘অালা- রাসূলিনাল বালা-গুল মুবীন - fa-innamā ‘alā rasūlinā l-balāghu l-mubīn)।",
    en: "And obey Allah and obey the Messenger (wa-aṭī‘ullāha wa-aṭī‘u r-rasūl); but if you turn away, then the duty incumbent upon Our Messenger is only to deliver the message clearly and unambiguously (al-balāghu l-mubīn).",
    lexicon: "الْبَلَاغُ الْمُبِينُ: clear, definitive conveyance of truth without coercion.",
    core_bn: "তোমরা আল্লাহর আনুগত্য করো এবং রাসূলের আনুগত্য করো; যদি তোমরা মুখ ফিরিয়ে নাও তবে রাসূলের দায়িত্ব কেবল স্পষ্টভাবে পৌঁছে দেওয়া।",
    core_en: "And obey Allah and obey the Messenger; but if you turn away - then upon Our Messenger is only the clear notification."
  },
  13: {
    bn: "আল্লাহ—তিনি ব্যতীত কোনো সত্য উপাস্য নেই (আল্লা-হু লা- ইলা-হা ইল্লা- হু - allāhu lā ilāha illā hū); অতএব মুমিনদের উচিত কেবল আল্লাহর ওপরই ভরসা ও তাওয়াক্কুল করা (ওয়া ‘অালাল্লা-হি ফালইয়াতাওয়াক্কালিল মু'মিনূন - wa-‘alallāhi falyatawakkali l-mu’minūn)।",
    en: "Allah—there is no deity worthy of worship except Him (allāhu lā ilāha illā hū); and upon Allah alone let the believers place their complete trust and reliance (wa-‘alallāhi falyatawakkali l-mu’minūn).",
    lexicon: "فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ: foundational spiritual resilience and cognitive reliance upon the Ultimate Sustainer.",
    core_bn: "আল্লাহ ছাড়া কোনো সত্য ইলাহ নেই; অতএব মুমিনরা কেবল আল্লাহর ওপরই ভরসা করুক।",
    core_en: "Allah - there is no deity except Him. And upon Allah let the believers rely."
  },
  14: {
    bn: "হে ঈমানদারগণ, নিশ্চয়ই তোমাদের স্ত্রী ও সন্তানদের মধ্যে কেউ কেউ তোমাদের শত্রু হতে পারে, কাজেই তাদের ব্যাপারে সতর্ক থেকো (ফাঝারূহুম - faḥdharūhum); আর যদি তোমরা তাদের মার্জনা করো, এড়িয়ে চলো এবং ক্ষমা করে দাও (ওয়া ইন তা‘ফূ ওয়া তাসফাহূ ওয়া তাগফিরূ - wa-in ta‘fū wa-taṣfaḥū wa-taghfirū), তবে নিশ্চয়ই আল্লাহ পরম ক্ষমাশীল ও পরম দয়ালু (ফা-ইন্নাল্লা-হা গাফূরুর রাহীম - fa-innallāha ghafūrur raḥīm)।",
    en: "O you who have attained faith, indeed among your spouses and your offspring are adversaries to your spiritual path, so beware of their distractions (faḥdharūhum); but if you pardon, overlook, and forgive (wa-in ta‘fū wa-taṣfaḥū wa-taghfirū), then indeed Allah is Most Forgiving, Merciful (fa-innallāha ghafūrur raḥīm).",
    lexicon: "عَدُوًّا لَّكُمْ: potential emotional and ethical compromise caused by familial attachments; تَصْفَحُوا: conscious emotional de-escalation and gracious forbearance.",
    core_bn: "হে মুমিনগণ, তোমাদের স্ত্রী ও সন্তানদের মধ্যে কেউ কেউ তোমাদের শত্রু হতে পারে, অতএব সতর্ক থেকো; আর যদি ক্ষমা করো তবে আল্লাহ ক্ষমাশীল।",
    core_en: "O you who have believed, indeed, among your spouses and your children are enemies to you, so beware of them. But if you pardon and overlook and forgive - then indeed, Allah is Forgiving and Merciful."
  },
  15: {
    bn: "তোমাদের ধন-সম্পদ ও সন্তান-সন্ততি এক মহাপরীক্ষা মাত্র (ইন্নামা- আমওয়া-লুকুম ওয়া আওলা-দুকুম ফিতনাতুন - innamā amwālukum wa-awlādukum fitnah); আর আল্লাহর কাছেই রয়েছে মহাপুরস্কার (ওয়াল্লা-হু ‘ইনদাহূ- আজরুন ‘অাযীম - wallāhu ‘indahū ajrun ‘aẓīm)।",
    en: "Your wealth and your children are solely an ethical test and existential trial (fitnah); and with Allah is a tremendous and magnificent reward (wallāhu ‘indahū ajrun ‘aẓīm).",
    lexicon: "فِتْنَةٌ: an existential diagnostic crucible testing human devotion and integrity against material attachments.",
    core_bn: "তোমাদের ধন-সম্পদ ও সন্তানাদি পরীক্ষা মাত্র; আর আল্লাহর নিকট রয়েছে মহাপুরস্কার।",
    core_en: "Your wealth and your children are but a trial, and Allah has with Him a great reward."
  },
  16: {
    bn: "অতএব তোমরা সাধ্যানুযায়ী আল্লাহকে ভয় করো ও সচেতন থাকো (ফাত্তাক্বুল্লা-হা মাসতাত্বা‘তুম - fa-ttaqullāha mā staṭa‘tum), তাঁর নির্দেশ শ্রবণ করো এবং আনুগত্য প্রদর্শন করো (ওয়াসমা‘ঊ ওয়া আতী‘ঊ - wasma‘ū wa-aṭī‘ū), আর তোমাদের নিজেদের মঙ্গলের জন্যই ব্যয় করো (ওয়া আনফিক্বূ খাইরাল লিআনফুসিকুম - wa-anfiqū khayran li-anfusikum); আর যাদের অন্তরের কৃপণতা ও লোভ থেকে মুক্ত রাখা হয়েছে, তারাই সফলকাম (ওয়া মাইঁ ইঊক্বা শুহ্হা নাফসিহী ফা-উলা-ইকা হুমুল মুফলিহূন - wa-man yūqa shuḥḥa nafsihī fa-ulā’ika humu l-mufliḥūn)।",
    en: "Therefore, maintain reverent consciousness of Allah as much as you are able (fa-ttaqullāha mā staṭa‘tum), listen and obey, and spend charitably for the benefit of your own souls (wa-anfiqū khayran li-anfusikum); and whoever is shielded from the stinginess and greed of their own ego—it is they who are truly prosperous and fulfilled (humu l-mufliḥūn).",
    lexicon: "شُحَّ نَفْسِهِ: selfish grasping and psychological hoarding; الْمُفْلِحُونَ: those who achieve holistic spiritual and psychological thriving.",
    core_bn: "তোমরা যথাসাধ্য আল্লাহকে ভয় করো, শোনো ও আনুগত্য করো এবং নিজেদের কল্যাণে দান করো; যাদের অন্তরের লোভ থেকে রক্ষা করা হয়েছে তারাই সফলকাম।",
    core_en: "So fear Allah as much as you are able and listen and obey and spend; it is better for your selves. And whoever is protected from the stinginess of his soul - it is those who will be the successful."
  },
  17: {
    bn: "তোমরা যদি আল্লাহকে উত্তম ঋণ প্রদান করো (ইন তুক্বরিদু্ল্লা-হা ক্বারদ্বান হাসানাইঁ - in tuqriḍullāha qarḍan ḥasanā), তবে তিনি তোমাদের জন্য তা বহুগুণ বাড়িয়ে দেবেন (ইউদা-‘ইফহু লাকুম - yuḍā‘ifhu lakum) এবং তোমাদের ক্ষমা করে দেবেন (ওয়া ইয়াগফির লাকুম - wa-yaghfir lakum); আর আল্লাহ অত্যন্ত গুণগ্রাহী ও পরম ধৈর্যশীল (ওয়াল্লা-হু শাকূরুন হালীম - wallāhu shakūrun ḥalīm)।",
    en: "If you loan Allah a goodly loan of sincere charity (qarḍan ḥasanā), He will multiply it manifold for you (yuḍā‘ifhu lakum) and forgive you; and Allah is Most Appreciative and Forbearing (wallāhu shakūrun ḥalīm).",
    lexicon: "قَرْضًا حَسَنًا: selfless socio-economic expenditure dedicated to divine service; شَكُورٌ: acknowledging and rewarding the smallest sincere human contribution.",
    core_bn: "তোমরা যদি আল্লাহকে উত্তম ঋণ দাও তবে তিনি তা তোমাদের জন্য বহুগুণ বাড়িয়ে দেবেন এবং ক্ষমা করবেন; আল্লাহ গুণগ্রাহী ও সহনশীল।",
    core_en: "If you loan Allah a goodly loan, He will multiply it for you and forgive you. And Allah is Most Appreciative and Forbearing."
  },
  18: {
    bn: "তিনি অদৃশ্য ও দৃশ্যের সম্যক পরিজ্ঞাত (‘অা-লিমুল গাইবি wash-শাহা-দাহ - ‘ālimu l-ghaybi wash-shahādah), পরম পরাক্রমশালী ও প্রজ্ঞাময় (আল-‘অাযীযুল হাকীম - al-‘azīzu l-ḥakīm)।",
    en: "Knower of the unseen dimensions and the visible physical universe (‘ālimu l-ghaybi wash-shahādah), the Almighty, the All-Wise (al-‘azīzu l-ḥakīm).",
    lexicon: "عَالِمُ الْغَيْبِ وَالشَّهَادَةِ: total ontological awareness spanning both unmanifest quantum/cosmic realms and manifest reality.",
    core_bn: "তিনি অদৃশ্য ও দৃশ্যের জ্ঞাতা, মহাপরাক্রান্ত, মহাপ্রজ্ঞাময়।",
    core_en: "Knower of the unseen and the witnessed, the Exalted in Might, the Wise."
  }
};

// Surah 65: At-Talaq (12 ayahs)
const s65 = {
  1: {
    bn: "হে নবী, তোমরা যখন নারীদের তালাক দিতে উদ্যত হও, তখন তাদের ইদ্দতের প্রতি লক্ষ্য রেখে তালাক দাও (ফা-ত্বাল্লিক্বূহুন্না লি‘ইদ্দাতিহিন্না - fa-ṭalliqūhunna li-‘iddatihinna) এবং ইদ্দতের হিসাব নিখুঁতভাবে গণনা করো (ওয়া আহসুল ‘ইদ্দাহ - wa-aḥṣu l-‘iddah); আর তোমাদের প্রতিপালক আল্লাহকে ভয় করো (ওয়াত্তাক্বুল্লা-হা রাব্বাকুম - wat-taqullāha rabbakum); তোমরা তাদেরকে তাদের বাসস্থান থেকে বহিষ্কার করো না এবং তারাও যেন বের না হয় (লা- তুখরিজূহুন্না মিম বুয়ূতিহিন্না ওয়া লা- ইয়াখরুজনা - lā tukhrijūhunna mim buyūtihinna wa-lā yakhrujna), যদি না তারা সুস্পষ্ট নির্লজ্জতায় লিপ্ত হয় (ইল্লা- আইঁ ইয়া'তীনা বিফা-হিশাতিম মুবাইয়িনাহ - illā ay ya’tīna bi-fāḥishatim mubayyinah); এগুলো আল্লাহর নির্ধারিত সীমারেখা (ওয়া তিলকা হুদূদুল্লা-হ - wa-tilka ḥudūdullāh); আর যে ব্যক্তি আল্লাহর সীমারেখা লঙ্ঘন করে, সে মূলত নিজের আত্মার ওপরই অত্যাচার করে (ওয়া মাইঁ ইয়াতা‘আদ্দা হুদূদাল্লা-হি ফাক্বাদ যালামা নাফসাহ - wa-man yata‘adda ḥudūdallāhi faqad ẓalama nafsah); তুমি জানো না, হয়তো আল্লাহ এরপর পুনর্মিলনের কোনো নতুন অনুকূল পরিস্থিতি সৃষ্টি করে দেবেন (লা‘আল্লাল্লা-হা ইউহদিছু বা‘দা যা-লিকা আমরা- - la‘allallāha yuḥdithu ba‘da dhālika amrā)।",
    en: "O Prophet, when you divorce women, divorce them at the onset of their prescribed waiting periods (li-‘iddatihinna) and calculate the term meticulously (wa-aḥṣu l-‘iddata); and remain conscious of Allah, your Sustainer. Do not expel them from their homes nor should they depart, unless they commit evident obscenity; and these are the boundary limits decreed by Allah (ḥudūdullāh). Whoever transgresses the limits of Allah has wronged his own soul. You do not know; perhaps Allah will thereafter bring about a new reconciliation (yuḥdithu ba‘da dhālika amrā).",
    lexicon: "لِعِدَّتِهِنَّ وَأَحْصُوا الْعِدَّةَ: precise temporal counting of biological cycles ensuring paternity clarity and emotional de-escalation; حُدُودُ اللَّهِ: inviolable ethical and legal boundaries.",
    core_bn: "নারীদের ইদ্দতের হিসাব রেখে তালাক দাও এবং ইদ্দত গণনা করো; তাদের ঘর থেকে বের করে দিয়ো না; আল্লাহর সীমারেখা লঙ্ঘন কোরো না।",
    core_en: "O Prophet, when you divorce women, divorce them for their prescribed periods and count the period, and fear Allah, your Lord."
  },
  2: {
    bn: "অতঃপর যখন তারা তাদের ইদ্দতের শেষ সীমায় উপনীত হয় (ফা-ইযা- বালাগনা আজালাহুন্না - fa-idhā balaghna ajalahunna), তখন হয় তাদেরকে যথাবিধি সসম্মানে রেখে দাও (ফা-আমসিকূহুন্না বিমা‘রূফিন - fa-amsikūhunna bi-ma‘rūf) অথবা সসম্মানে তাদের মুক্ত করে দাও (আও ফা-রিক্বূহুন্না বিমা‘রূফিন - aw fāriqūhunna bi-ma‘rūf); আর তোমাদের মধ্য থেকে দুজন নির্ভরযোগ্য ও ন্যায়পরায়ণ ব্যক্তিকে সাক্ষী রাখো (ওয়া আশহিদূ যাওয়াই ‘আদলিম মিনকুম - wa-ash-hidū dhaway ‘adlim minkum) এবং আল্লাহর উদ্দেশ্যে সাক্ষ্যকে যথাযথভাবে প্রতিষ্ঠা করো (ওয়া আক্বীমুশ-শাহা-দাতা লিল্লা-হ - wa-aqīmu sh-shahādata lillāh); এ উপদেশ তাকেই দেওয়া হচ্ছে যে আল্লাহ ও পরকালের প্রতি ঈমান রাখে (যা-লিকুম ইউ‘অাযু বিহী মান কা-না ইউ'মিনু বিল্লা-হি ওয়াল ইয়াওমিল আ-খির - dhālikum yū‘aẓu bihī man kāna yu’minu billāhi wal-yawmi l-ākhir); আর যে ব্যক্তি আল্লাহকে ভয় করে ও সচেতন থাকে, তিনি তার জন্য উত্তরণের পথ উন্মুক্ত করে দেন (ওয়া মাইঁ ইয়াত্তাক্বিল্লা-হা ইয়াজ‘আল লাহূ মাখরাজা- - wa-man yattaqillāha yaj‘al lahū makhrajā)।",
    en: "Then when they have reached the completion of their appointed term (balaghna ajalahunna), either retain them in honorable equity (bi-ma‘rūf) or release them in honorable separation; and call to witness two equitable and just persons from among you (dhaway ‘adlim minkum) and establish the testimony for Allah. This is an admonition for whoever believes in Allah and the Last Day; and whoever maintains reverent awareness of Allah, He will appoint for him a way out of every impasse (yaj‘al lahū makhrajā).",
    lexicon: "بِمَعْرُوفٍ: recognized societal standard of dignity and fairness; مَخْرَجًا: a viable exit and systemic liberation from distress.",
    core_bn: "ইদ্দত পূর্ণ হলে তাদের সসম্মানে রাখো অথবা সসম্মানে বিদায় দাও এবং দুজনকে সাক্ষী রাখো; যে আল্লাহকে ভয় করে তিনি তার পথ সহজ করে দেন।",
    core_en: "And when they have reached their term, retain them in kindness or part from them in kindness. And bring to witness two just men from among you."
  },
  3: {
    bn: "এবং তিনি তাকে এমন স্থান থেকে জীবনোপকরণ ও রিযিক প্রদান করেন যার কল্পনাও সে করতে পারে না (ওয়া ইয়ারযুক্বহু মিন হাইছু লা- ইয়াহতাসিব - wa-yarzuqhu min ḥaythu lā yaḥtasib); আর যে ব্যক্তি আল্লাহর ওপর পূর্ণ ভরসা রাখে, তার জন্য তিনিই যথেষ্ট (ওয়া মাইঁ ইয়াতাওয়াক্কাল ‘অালাল্লা-হি ফাহুওয়া হাসবুহ - wa-man yatawakkal ‘alallāhi fahuwa ḥasbuh); নিশ্চয়ই আল্লাহ তাঁর কার্য বাস্তবায়নকারী (ইন্নাল্লা-হা বা-লিগু আমরিহী - innallāha bālighu amrih); নিঃসন্দেহে আল্লাহ প্রতিটি বস্তুর জন্য একটি সুনির্দিষ্ট পরিমাপ ও সময়সূচি নির্ধারণ করে রেখেছেন (ক্বাদ জা‘অালাল্লা-হু লিকুল্লি শাইয়িন ক্বাদরা- - qad ja‘alallāhu li-kulli shay’in qadrā)।",
    en: "And He will provide for him from sources he could never anticipate (min ḥaythu lā yaḥtasib); and whoever places their trust in Allah, He is fully sufficient for him (fahuwa ḥasbuh). Indeed, Allah accomplishes His decreed purpose (innallāha bālighu amrih); Allah has set a precise measure and schedule for everything (li-kulli shay’in qadrā).",
    lexicon: "لِكُلِّ شَيْءٍ قَدْرًا: universal deterministic equilibrium and calibrated measurement across all cosmic phenomena.",
    core_bn: "তিনি ধারণাতীত উৎস থেকে রিযিক দেন; যে আল্লাহর ওপর ভরসা করে তিনি তার জন্য যথেষ্ট; আল্লাহ সবকিছুর জন্য পরিমাপ নির্ধারণ করেছেন।",
    core_en: "And will provide for him from where he does not expect. And whoever relies upon Allah - then He is sufficient for him. Allah has already set for everything a decree."
  },
  4: {
    bn: "আর তোমাদের স্ত্রীদের মধ্যে যাদের ঋতুস্রাব বন্ধ হয়ে গেছে (ওয়াল-লা-ঈ ইয়া'ইছনা মিনাল মাহীদ্বি - wal-lā’ī ya’isna mina l-maḥīḍ), তাদের ব্যাপারে যদি তোমাদের সংশয় থাকে, তবে তাদের ইদ্দত হবে তিন মাস (ফা‘ইদ্দাতুহুন্না ছালা-ছাতু আশহুর - fa-‘iddatuhunna thalāthatu ashhur); এবং যাদের এখনও ঋতুস্রাব শুরু হয়নি তাদের ক্ষেত্রেও একই বিধান (ওয়াল-লা-ঈ লাম ইয়াহিদনা - wal-lā’ī lam yaḥiḍn); আর গর্ভবতী নারীদের ইদ্দতকাল হলো তাদের সন্তান প্রসব পর্যন্ত (ওয়া উলা-তুল আহমা-লি আজালুহুন্না আইঁ ইয়াদ্বা‘না হামলাহুন্না - wa-ulātu l-aḥmāli ajaluhunna ay yaḍa‘na ḥamlahunn); আর যে আল্লাহকে ভয় করে ও সচেতন থাকে, তিনি তার সার্বিক বিষয়কে সহজসাধ্য করে দেন (ইয়াজ‘আল লাহূ মিন আমরিহী ইউসরা- - yaj‘al lahū min amrihī yusrā)।",
    en: "And those of your women who have ceased menstruating—if you have doubts, their waiting period is three lunar cycles (thalāthatu ashhur), as well as for those whose menstruation has not yet regularized; and for those who are pregnant, their term ends when they deliver their burden (ay yaḍa‘na ḥamlahunn). And whoever is consciously reverent of Allah, He makes his matter easy for him (yaj‘al lahū min amrihī yusrā).",
    lexicon: "الْمَحِيضِ: biological cessation of menses (menopause); أُولَاتُ الْأَحْمَالِ: pregnant status terminating at biological parturition.",
    core_bn: "ঋতুবন্ধ নারীদের ইদ্দত তিন মাস এবং গর্ভবতীদের ইদ্দত সন্তান প্রসব পর্যন্ত; যে আল্লাহকে ভয় করে তিনি তার কাজ সহজ করেন।",
    core_en: "And those who no longer expect menstruation, their period is three months, and for those who have not menstruated. And for those who are pregnant, their term is until they give birth."
  },
  5: {
    bn: "এটি আল্লাহর নির্দেশিত বিধান যা তিনি তোমাদের নিকট অবতীর্ণ করেছেন (যা-লিকা আমরুল্লা-হি আনযালাহূ- ইলাইকুম - dhālika amrullāhi anzalahū ilaykum); আর যে ব্যক্তি আল্লাহকে ভয় করে ও সচেতন থাকে, তিনি তার পাপরাশি দূর করে দেবেন (ইউকাফ্ফির ‘আনহু সাইয়িআ-তিহী - yukaffir ‘anhu sayyi’ātih) এবং তার প্রতিদানকে করবেন মহিমান্বিত (ওয়া ইউ‘যিম লাহূ- আজরা- - wa-yu‘ẓim lahū ajrā)।",
    en: "That is the authoritative decree of Allah which He has sent down unto you (amrullāhi anzalahū ilaykum); and whoever remains reverently conscious of Allah, He will expiate their offenses and magnify their reward immensely (wa-yu‘ẓim lahū ajrā).",
    lexicon: "أَمْرُ اللَّهِ: the authoritative divine legislation ordering human social systems.",
    core_bn: "এটা আল্লাহর বিধান যা তিনি অবতীর্ণ করেছেন; যে আল্লাহকে ভয় করে তিনি তার পাপ দূর করবেন ও পুরস্কার বাড়িয়ে দেবেন।",
    core_en: "That is the command of Allah, which He has sent down to you; and whoever fears Allah - He will remove for him his misdeeds and make great for him his reward."
  },
  6: {
    bn: "তোমরা তাদেরকে তোমাদের সামর্থ্য অনুযায়ী সেখানেই বসবাস করতে দাও যেখানে তোমরা বাস করো (আসকিনূহুন্না মিন হাইছু সাকানতুম মিঁও উজদিকুম - askinūhunna min ḥaythu sakantum min wujdikum), এবং তাদের সংকটাপন্ন করার উদ্দেশ্যে তাদেরকে কোনো কষ্ট দিয়ো না (ওয়া লা- তুদ্বা-ররূহুন্না লিতুদ্বাইয়িক্বূ ‘আলাইহিন্না - wa-lā tuḍārrūhunna li-tuḍayyiqū ‘alayhinn); আর তারা যদি গর্ভবতী হয়ে থাকে, তবে সন্তান প্রসব করা পর্যন্ত তাদের যাবতীয় ব্যয়ভার বহন করো (ওয়া ইন কুন্না উলা-তি হামলিন ফা-আনফিক্বূ ‘আলাইহিন্না হাত্তা- ইয়াদ্বা‘না হামলাহুন্না - wa-in kunna ulāti ḥamlin fa-anfiqū ‘alayhinna ḥattā yaḍa‘na ḥamlahunn); অতঃপর যদি তারা তোমাদের সন্তানদের স্তন্যদান করে, তবে তাদেরকে তাদের ন্যায্য পারিশ্রমিক দাও (ফা-ইন আরদ্বা‘না লাকুম ফা-আ-তূহুন্না উজূরাহুন্না - fa-in arḍa‘na lakum fa-ātūhunna ujūrahunn) এবং নিজেদের মধ্যে পারস্পরিক উত্তম রীতিতে সমঝোতা করো (ওয়া'তামিরূ বাইনাকুম বিমা‘রূফ - wa’tamirū baynakum bi-ma‘rūf); আর যদি তোমরা পারস্পরিক বনিবনা না করো, তবে পিতার পক্ষে অন্য কোনো নারী স্তন্যদান করবে (ফা-সাতুরদ্বি‘উ লাহূ- উখরা- - fa-saturḍi‘u lahū ukhrā)।",
    en: "House them during their waiting term where you live, according to your means (min wujdikum), and do not harm them so as to distress them; and if they are pregnant, spend on their sustenance until they give birth (ḥattā yaḍa‘na ḥamlahunn). Then if they suckle the infant for you, render them their due remuneration (fa-ātūhunna ujūrahunn) and confer among yourselves with honorable kindness (bi-ma‘rūf); but if you face difficulty or dispute, another female may suckle the child on the father's behalf (fa-saturḍi‘u lahū ukhrā).",
    lexicon: "مِن وُجْدِكُمْ: proportional socio-economic capacity; وَأْتَمِرُوا بَيْنَكُم بِمَعْرُوفٍ: civilized negotiation and ethical mediation protecting maternal and child welfare.",
    core_bn: "সামর্থ্য অনুযায়ী তাদের বাসস্থান দাও, ক্ষতি কোরো না; গর্ভবতী হলে সন্তান প্রসব পর্যন্ত ব্যয়ভার বহন করো এবং সন্তানকে দুধ দিলে ন্যায্য পারিশ্রমিক দাও।",
    core_en: "Lodge them where you dwell according to your means and do not harm them in order to oppress them. And if they should be pregnant, then spend on them until they give birth."
  },
  7: {
    bn: "বিত্তবান ব্যক্তি যেন তার সামর্থ্য অনুযায়ী ব্যয় করে (লিইউনফিক্ব যূ সা‘আতিম মিন সা‘আতিহী - liyunfiq dhū sa‘atim min sa‘atih), আর যার জীবনোপকরণ সীমিত করা হয়েছে, সে যেন আল্লাহ তাকে যা দিয়েছেন তা থেকে ব্যয় করে (ওয়া মান কুদিরা ‘আলাইহি রিযক্বুহূ ফালইউনফিক্ব মিম্মা- আ-তা-হুল্লা-হ - wa-man qudira ‘alayhi rizquhū falyunfiq mimmā ātāhullāh); আল্লাহ কাউকে তার প্রদত্ত সামর্থ্যের অতিরিক্ত বোঝা চাপান না (লা- ইউকাল্লিফুল্লা-হু নাফসান ইল্লা- মা- আ-তা-হা- - lā yukallifullāhu nafsan illā mā ātāhā); আল্লাহ অচিরেই কঠিন সংকটের পর স্বস্তি ও প্রাচুর্য দান করবেন (সাইয়াজ‘আলুল্লা-হু বা‘দা ‘উসরিয়ঁ ইউসরা- - sayaj‘alullāhu ba‘da ‘usriy yusrā)।",
    en: "Let the person of abundance spend from his abundance (dhū sa‘atim min sa‘atih); and whoever has his provision measured out, let him spend from whatever Allah has granted him; Allah does not burden any soul beyond what He has given it (lā yukallifullāhu nafsan illā mā ātāhā). Allah will soon bring ease and relief after hardship (sayaj‘alullāhu ba‘da ‘usriy yusrā).",
    lexicon: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا مَا آتَاهَا: ethical principle of proportionality: divine expectations never exceed actual capability.",
    core_bn: "সচ্ছল ব্যক্তি সামর্থ্য অনুযায়ী ব্যয় করবে, আর যার রিযিক সীমিত সে প্রাপ্ত রিযিক থেকে ব্যয় করবে; কষ্টের পর আল্লাহ স্বস্তি দেবেন।",
    core_en: "Let a man of wealth spend from his wealth, and he whose provision is restricted - let him spend from what Allah has given him. Allah does not charge a soul except according to what He has given it."
  },
  8: {
    bn: "কত জনপদ তাদের প্রতিপালক ও তাঁর রাসূলগণের নির্দেশের অবাধ্যতা করেছিল (ওয়া কা-আইয়িম মিন ক্বারইয়াতিন ‘আতাত ‘আন আমরি রাব্বিহা- ওয়া রুসুলিহী - wa-ka’ayyim min qaryatin ‘atat ‘an amri rabbihā wa-rusulih), ফলে আমরা তাদের নিকট থেকে কঠোর হিসাব নিয়েছিলাম (ফাহা-সাবনা-হা- হিসা-বান শাদীদা- - fa-ḥāsabnāhā ḥisāban shadīdā) এবং তাদেরকে চরম শাস্তি প্রদান করেছিলাম (ওয়া ‘আয্যাবনা-হা- ‘আযা-বান নুকরা- - wa-‘adhdhabnāhā ‘adhāban nukrā)।",
    en: "How many communities arrogantly rebelled against the command of their Sustainer and His messengers! So We called them to a rigorous audit and severe account (ḥisāban shadīdā), and subjected them to an unprecedented and catastrophic retribution (wa-‘adhdhabnāhā ‘adhāban nukrā).",
    lexicon: "حِسَابًا شَدِيدًا: comprehensive historical reckoning and catastrophic systemic collapse of arrogant civilizations.",
    core_bn: "অনেক জনপদ তাদের রবের ও রাসূলদের নির্দেশ অমান্য করেছিল; ফলে আমি তাদের কঠিন হিসাব নিয়েছিলাম এবং কঠোর শাস্তি দিয়েছিলাম।",
    core_en: "And how many a city was insolent toward the command of its Lord and His messengers, so We took it to severe account and punished it with a terrible punishment."
  },
  9: {
    bn: "অতঃপর তারা তাদের কার্যকলাপের মারাত্মক প্রতিফল আস্বাদন করল (ফাযা-ক্বাত ওয়াবা-লা আমরিহা- - fa-dhāqat wabāla amrihā); আর তাদের সামগ্রিক কর্মের চূড়ান্ত পরিণতি ছিল চরম ক্ষতি ও বিনাশ (ওয়া কা-না ‘অা-ক্বিবাতু আমরিহা- খুসরা- - wa-kāna ‘āqibatu amrihā khusrā)।",
    en: "Thus they tasted the catastrophic consequence of their deeds (wabāla amrihā); and the final outcome of their enterprise was total loss and ruin (wa-kāna ‘āqibatu amrihā khusrā).",
    lexicon: "خُسْرًا: entropy and total deficit resulting from systemic ethical violations.",
    core_bn: "তারা তাদের কাজের প্রতিফল আস্বাদন করল এবং ক্ষতিই ছিল তাদের চূড়ান্ত পরিণতি।",
    core_en: "And it tasted the bad consequence of its affair, and the outcome of its affair was loss."
  },
  10: {
    bn: "আল্লাহ তাদের জন্য কঠোর শাস্তি প্রস্তুত রেখেছেন (আ‘আদ্দাল্লা-হু লাহুম ‘আযা-বান শাদীদা- - a‘addallāhu lahum ‘adhāban shadīdā); অতএব হে বোধসম্পন্ন ব্যক্তিগণ যারা ঈমান এনেছ, তোমরা আল্লাহকে ভয় করো ও সচেতন থাকো (ফাত্তাক্বুল্লা-হা ইয়া- উলিল আলবা-বিল-লাযীনা আ-মানূ - fa-ttaqullāha yā-ulī l-albābi lladhīna āmanū); নিশ্চয়ই আল্লাহ তোমাদের নিকট এক স্মারক ও দিকনির্দেশনা অবতীর্ণ করেছেন (ক্বাদ আনযাল্লা-হু ইলাইকুম যিকরা- - qad anzalallāhu ilaykum dhikrā)।",
    en: "Allah has prepared for them a severe retribution; so maintain reverent consciousness of Allah, O people of profound intellect who have attained faith (yā-ulī l-albāb). Allah has indeed sent down unto you an illuminating reminder and message (dhikrā).",
    lexicon: "أُولِي الْأَلْبَابِ: possessors of analytical intellect capable of discerning cause and systemic effect.",
    core_bn: "আল্লাহ তাদের জন্য কঠোর শাস্তি রেখেছেন; অতএব হে বুদ্ধিমান মুমিনগণ, আল্লাহকে ভয় করো; আল্লাহ তোমাদের প্রতি উপদেশ অবতীর্ণ করেছেন।",
    core_en: "Allah has prepared for them a severe punishment; so fear Allah, O you of understanding who have believed. Allah has sent down to you a message."
  },
  11: {
    bn: "একজন রাসূল, যিনি তোমাদের নিকট আল্লাহর সুস্পষ্ট আয়াতসমূহ তিলাওয়াত করেন (রাসূলাইঁ ইয়াতলূ ‘আলাইকুম আ-য়া-তিল্লা-হি মুবাইয়িনা-তিল - rasūlay yatlū ‘alaykum āyātillāhi mubayyināt), যাতে যারা ঈমান এনেছে ও সৎকর্ম করেছে তাদেরকে অজ্ঞতার অন্ধকার থেকে বের করে আলোকের দিকে নিয়ে আসা যায় (লিইউখরিজাল্লাযীনা আ-মানূ ওয়া ‘আমিলুস-সা-লিহা-তি মিনায-যুলুমা-তি ইলান-নূর - li-yukhrija lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti mina ẓ-ẓulumāti ila n-nūr); আর যে ব্যক্তি আল্লাহর প্রতি ঈমান রাখে এবং সৎকর্ম সম্পাদন করে, তিনি তাকে এমন জান্নাতে প্রবেশ করাবেন যার তলদেশ দিয়ে নদীমালা প্রবাহিত (তাজরী মিন তাহতিহাল আনহা-র - tajrī min taḥtihā l-anhār), সেখানে তারা চিরকাল থাকবে (খা-লিদীনা ফীহা- আবাদা- - khālidīna fīhā abadā); আল্লাহ তার জন্য উত্তম জীবনোপকরণের ব্যবস্থা রেখেছেন (ক্বাদ আহসানাল্লা-হু লাহূ রিযক্বা- - qad aḥsanallāhu lahū rizqā)।",
    en: "A Messenger reciting to you the lucid, unambiguous revelations of Allah (āyātillāhi mubayyināt), that he may bring forth those who have believed and done righteous deeds from the multiple depths of darkness into the radiant light (mina ẓ-ẓulumāti ila n-nūr). And whoever believes in Allah and does righteousness, He will admit them into gardens beneath which rivers flow, to abide therein forever; Allah has truly granted them an excellent provision (qad aḥsanallāhu lahū rizqā).",
    lexicon: "مِنَ الظُّلُمَاتِ إِلَى النُّورِ: the fundamental cognitive transition from pluralistic epistemic confusion into unified radiant truth.",
    core_bn: "এক রাসূল যিনি স্পষ্ট আয়াত তিলাওয়াত করেন যাতে মুমিনদের অন্ধকার থেকে আলোতে আনা যায়; যে ঈমান আনে ও সৎকাজ করে আল্লাহ তাকে চিরস্থায়ী জান্নাতে প্রবেশ করাবেন।",
    core_en: "A Messenger reciting to you the distinct verses of Allah that he may bring out those who believed and did righteous deeds from darknesses into the light."
  },
  12: {
    bn: "আল্লাহই সেই সত্তা যিনি সৃষ্টি করেছেন সপ্ত আসমান এবং পৃথিবী থেকেও অনুরূপ সংখ্যক স্তর (আল্লা-হুল্লাযী খালাক্বা সাব‘আ সামা-ওয়া-তিঁও ওয়া মিনাল আরদ্বি মিছলাহুন্না - allāhulladhī khalaqa sab‘a samāwātiw wa-mina l-arḍi mithlahunn); তাদের মধ্য দিয়ে তাঁর নির্দেশ ও প্রাকৃতিক নিয়মাবলি অবিরত বাস্তবায়িত ও কার্যকর হয় (ইয়াতানাযযালুল আমরু বাইনাহুন্না - yatanazzalu l-amru baynahunn), যাতে তোমরা জানতে পারো যে নিশ্চয়ই আল্লাহ সমস্ত কিছুর ওপর সর্বশক্তিমান (লিতায়‘লামূ- আন্নাল্লা-হা ‘অালা- কুল্লি শাইয়িন ক্বাদীর - li-ta‘lamū annallāha ‘alā kulli shay’in qadīr) এবং আল্লাহ তাঁর জ্ঞান দ্বারা প্রতিটি বস্তুকে পরিবেষ্টন করে রেখেছেন (ওয়া আন্নাল্লা-হা ক্বাদ আহা-ত্বা বিকুল্লি শাইয়িন ‘ইলমা- - wa-annallāha qad aḥāṭa bi-kulli shay’in ‘ilmā)।",
    en: "Allah is the One Who created seven heavens and of the earth a comparable structure (sab‘a samāwātiw wa-mina l-arḍi mithlahunn); His decree and governing laws continuously descend between them (yatanazzalu l-amru baynahunn), so that you may know that Allah has absolute power over all things (annallāha ‘alā kulli shay’in qadīr) and that Allah has encompassed all entities in exhaustive knowledge (wa-annallāha qad aḥāṭa bi-kulli shay’in ‘ilmā).",
    lexicon: "سَبْعَ سَمَاوَاتٍ وَمِنَ الْأَرْضِ مِثْلَهُنَّ: multi-layered atmospheric/cosmic strata and analogous planetary crust/mantle stratification; يَتَنَزَّلُ الْأَمْرُ: continuous execution of physical and informational laws across celestial and terrestrial systems; أَحَاطَ بِكُلِّ شَيْءٍ عِلْمًا: universal omniscience encompassing all energy, matter, and entropy.",
    core_bn: "আল্লাহই সাত আসমান ও সমরূপ জমিন সৃষ্টি করেছেন; তাদের মাঝে তাঁর নির্দেশ জারি হয় যাতে তোমরা জানো আল্লাহ সর্বশক্তিমান ও সবকিছু তাঁর জ্ঞানে পরিবেষ্টিত।",
    core_en: "It is Allah who has created seven heavens and of the earth, the like of them. His command descends among them so that you may know that Allah is over all things competent."
  }
};

// Surah 66: At-Tahrim (12 ayahs)
const s66 = {
  1: {
    bn: "হে নবী, আল্লাহ তোমার জন্য যা বৈধ করেছেন তা কেন তুমি নিজের জন্য নিষিদ্ধ করছ (লিমা তুহাররিমু মা- আহাল্লাল্লা-হু লাকা - lima tuḥarrimu mā aḥallallāhu lak), তোমার স্ত্রীদের সন্তুষ্টি লাভের উদ্দেশ্যে (তাবতাগী মারদ্বা-তা আযওয়া-জিক - tabtaghī marḍāta azwājik)? অথচ আল্লাহ পরম ক্ষমাশীল ও পরম দয়ালু (ওয়াল্লা-হু গাফূরুর রাহীম - wallāhu ghafূরur raḥīm)।",
    en: "O Prophet, why do you prohibit for yourself that which Allah has made lawful unto you (lima tuḥarrimu mā aḥallallāhu lak), seeking to please your spouses (tabtaghī marḍāta azwājik)? And Allah is Most Forgiving, Merciful (wallāhu ghafūrur raḥīm).",
    lexicon: "لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ: critique of personal ascetic over-restriction contradictory to divine allowances.",
    core_bn: "হে নবী, স্ত্রীদের সন্তুষ্টির জন্য আল্লাহ যা হালাল করেছেন তা কেন নিজের জন্য হারাম করছেন? আল্লাহ ক্ষমাশীল ও পরম দয়ালু।",
    core_en: "O Prophet, why do you prohibit what Allah has made lawful for you, seeking the approval of your wives? And Allah is Forgiving and Merciful."
  },
  2: {
    bn: "নিশ্চয়ই আল্লাহ তোমাদের জন্য কসমসমূহ থেকে দায়মুক্তির বিধান নির্ধারণ করে দিয়েছেন (ক্বাদ ফারাদ্বাল্লা-হু লাকুম তাহিল্লাতা আইমা-নিকুম - qad faraḍallāhu lakum taḥillata aymānikum); আর আল্লাহই তোমাদের অভিভাবক ও সহায় (ওয়াল্লা-হু মাওলা-কুম - wallāhu mawlākum); এবং তিনিই সর্বজ্ঞ ও পরম প্রজ্ঞাময় (ওয়া হুওয়াল ‘অালীমুল হাকীম - wa-huwa l-‘alīmu l-ḥakīm)।",
    en: "Allah has already ordained for you the lawful dissolution and expiation of your inadvertent oaths (taḥillata aymānikum); and Allah is your Protector and Guardian (wallāhu mawlākum), and He is the All-Knowing, the All-Wise (wa-huwa l-‘alīmu l-ḥakīm).",
    lexicon: "تَحِلَّةَ أَيْمَانِكُمْ: legal mechanisms for dissolving self-imposed unfeasible vows to maintain psycho-social balance.",
    core_bn: "আল্লাহ তোমাদের কসম থেকে মুক্তির উপায় নির্ধারণ করে দিয়েছেন; আল্লাহই তোমাদের অভিভাবক, তিনি সর্বজ্ঞ ও প্রজ্ঞাময়।",
    core_en: "Allah has already ordained for you the dissolution of your oaths. And Allah is your protector, and He is the Knowing, the Wise."
  },
  3: {
    bn: "আর স্মরণ করো, যখন নবী তার স্ত্রীদের একজনের কাছে একটি গোপন কথা ব্যক্ত করেছিলেন (ওয়া ইয আসাররান-নাবিয়্যু ইলা- বা‘দ্বি আযওয়া-জিহী হাদীছা- - wa-idh asarra n-nabiyyu ilā ba‘ḍi azwājihī ḥadīthā); অতঃপর যখন সে তা প্রকাশ করে দিল এবং আল্লাহ নবীকে সে বিষয়ে অবগত করলেন (ফালাম্মা- নাব্বা'আত বিহী ওয়া আযহারাহুল্লা-হু ‘আলাইহি - falammā nabba’at bihī wa-aẓharahullāhu ‘alayh), তখন নবী এর কিছু অংশ প্রকাশ করলেন এবং কিছু অংশ এড়িয়ে গেলেন (‘আররাফা বা‘দ্বাহূ ওয়া আ‘রাদ্বা ‘আম বা‘দ্ব - ‘arrafa ba‘ḍahū wa-a‘raḍa ‘am ba‘ḍ); অতঃপর নবী যখন তাকে সে বিষয়ে জানাল, তখন সে বলল, ‘কে আপনাকে এ সম্পর্কে অবহিত করল (মান আমবা'আকা হা-যা- - man amba’aka hādhā)?’ তিনি বললেন, ‘আমাকে সেই সর্বজ্ঞ ও সর্ববিষয়ে সম্যক পরিজ্ঞাত সত্তা অবহিত করেছেন’ (নাব্বা'আনিয়াল ‘অালীমুল খাবীর - nabba’aniya l-‘alīmu l-khabīr)।",
    en: "And recall when the Prophet confided a private matter to one of his wives (ḥadīthā); but when she disclosed it and Allah revealed it unto him, he confirmed part of it and tactfully overlooked another part; so when he informed her of it, she asked: 'Who informed you of this?' He said: 'I was informed by the All-Knowing, the All-Aware' (nabba’aniya l-‘alīmu l-khabīr).",
    lexicon: "أَسَرَّ ... حَدِيثًا: high-integrity confidential communication; عَرَّفَ بَعْضَهُ وَأَعْرَضَ عَن بَعْضٍ: supreme diplomatic and psychological emotional intelligence, withholding unnecessary confrontation.",
    core_bn: "নবী তাঁর এক স্ত্রীর কাছে এক কথা গোপনে বলেছিলেন, সে তা প্রকাশ করলে আল্লাহ নবীকে তা জানালেন; নবী আংশিক প্রকাশ করলেন; স্ত্রী জিজ্ঞেস করল কে জানাল? বললেন, সর্বজ্ঞ ও সর্বজ্ঞাত আল্লাহ।",
    core_en: "And when the Prophet confided to one of his wives a statement; and when she informed [another] of it and Allah showed it to him, he made known part of it and ignored a part."
  },
  4: {
    bn: "তোমরা দুজন যদি অনুশোচনাভরে আল্লাহর সমীপে প্রত্যাবর্তন করো (ইন তাতূবা- ইলাল্লা-হি - in tatūbā ilallāh), তবে নিশ্চয়ই তোমাদের হৃদয় সত্যের প্রতি অনুগত ও বিনীত হয়েছে (ফাক্বাদ সাগাত ক্বুলূবুকুমা- - faqad ṣaghat qulūbukumā); আর যদি তোমরা নবীর বিরুদ্ধে পরস্পর একে অন্যকে সহযোগিতা করো (ওয়া ইন তাযা-হারা- ‘আলাইহি - wa-in taẓāharā ‘alayh), তবে নিশ্চয়ই আল্লাহ স্বয়ং তাঁর অভিভাবক ও সাহায্যকারী (ফা-ইন্নাল্লা-হা হুওয়া মাওলা-হু - fa-innallāha huwa mawlāh), এবং জিবরীল ও পুণ্যবান বিশ্বাসীগণও (ওয়া জিবরীলু ওয়া সা-লিহুল মু'মিনীন - wa-jibrīlu wa-ṣāliḥu l-mu’minīn); তদুপরি ফেরেশতাগণও তাঁর সহায়তাকারী (ওয়াল মালা-ইকাতু বা‘দা যা-লিকা যাহীর - wal-malā’ikatu ba‘da dhālika ẓahīr)।",
    en: "If you two wives turn in sincere repentance unto Allah, then your hearts have indeed inclined toward truth (faqad ṣaghat qulūbukumā); but if you collude against him, then know that Allah is his Protector and Guardian (huwa mawlāh), along with Gabriel and the righteous among the believers, and the angels moreover are his supporters and allies (ẓahīr).",
    lexicon: "صَغَتْ قُلُوبُكُمَا: emotional convergence back to alignment and sincerity; ظَهِيرٌ: reinforced ontological and societal backing.",
    core_bn: "তোমরা দুজন তওবা করলে তোমাদের অন্তর সত্যে ঝুঁকবে; আর যদি তাঁর বিরুদ্ধে সহযোগিতা করো তবে আল্লাহ, জিবরিল, নেককার মুমিন ও ফেরেশতারা তাঁর সাহায্যকারী।",
    core_en: "If you two repent to Allah, [it is best], for your hearts have deviated. But if you cooperate against him - then indeed Allah is his protector, and Gabriel and the righteous of the believers and the angels."
  },
  5: {
    bn: "নবী যদি তোমাদের সবাইকে তালাক দেন, তবে তার প্রতিপালক হয়তো তোমাদের পরিবর্তে তাকে এমন স্ত্রীগণ প্রদান করবেন যারা তোমাদের চেয়েও উত্তম হবে (‘আসা- রাব্বুহূ- ইন ত্বাল্লাক্বাকুন্না আইঁ ইউবদিলাহূ- আযওয়া-জান খাইরাম মিনকুন্না - ‘asā rabbuhū in ṭallaqakunna ay yubdilahū azwājan khayram minkunn)—যারা অনুগত মুসলিম (মুসলিমাতিন - muslimāt), সত্যে সুদৃঢ় বিশ্বাসী (মু'মিনা-তিন - mu’mināt), আন্তরিক বিনম্র প্রার্থনাকারিণী (ক্বা-নিতা-তিন - qānitāt), তওবাকারী (তা-ইবা-তিন - tā’ibāt), উপাসনাকারিণী (‘অা-বিদা-তিন - ‘ābidāt), সিয়ামব্রত পালনকারিণী (সা-ইহা-তিন - sā’iḥāt)—তা সে পূর্বে বিবাহিতাই হোক বা কুমারী (ছাইয়িবা-তিঁও ওয়া আবকা-রা- - thayyibātiw wa-abkārā)।",
    en: "Perhaps his Sustainer, if he divorces you, will substitute for him wives better than you: submissive Muslims (muslimāt), steadfast in faith (mu’mināt), devoutly obedient (qānitāt), penitent (tā’ibāt), dedicated in worship (‘ābidāt), inclined to fasting and spiritual travel (sā’iḥāt)—both previously married and virgins (thayyibātiw wa-abkārā).",
    lexicon: "مُسْلِمَاتٍ مُّؤْمِنَاتٍ قَانِتَاتٍ تَائِبَاتٍ عَابِدَاتٍ سَائِحَاتٍ: the multi-dimensional ethical, spiritual, and psychological virtues of ideal companions.",
    core_bn: "নবী যদি তোমাদের তালাক দেন তবে তাঁর রব তোমাদের চেয়ে উত্তম স্ত্রী দিতে পারেন—যারা মুসলিম, মুমিন, অনুগত, তওবাকারী, ইবাদতকারী, রোযাদার—বিবাহিতা বা কুমারী।",
    core_en: "Perhaps his Lord, if he divorced you, would substitute for him wives better than you - submitting, believing, devoutly obedient, repentant, worshipping, and traveling - previously married and virgins."
  },
  6: {
    bn: "হে ঈমানদারগণ, তোমরা নিজেদেরকে এবং তোমাদের পরিবার-পরিজনকে এমন এক অগ্নিকুণ্ড থেকে রক্ষা করো (ক্বূ- আনফুসাকুম ওয়া আহলীকুম না-রান - qū anfusakum wa-ahlīkum nārā), যার জ্বালানি হবে মানুষ ও পাথর (ওয়াক্বূদুহান-না-সু ওয়াল হিজা-রাতু - waqūduhā n-nāsu wal-ḥijārah); যার দায়িত্বে নিয়োজিত রয়েছে কঠোর ও সুদৃঢ় ফেরেশতামণ্ডলী (‘আলাইহা- মালা-ইকাতুন গিলা-যুন শিদা-দুল - ‘alayhā malā’ikatun ghilāẓun shidād), যারা আল্লাহর কোনো আদেশের অবাধ্য হয় না (লা- ইয়া‘সূনাল্লা-হা মা- আমarahum - lā ya‘ṣūnallāha mā amarahum) এবং তারা যা আদিষ্ট হয় তা যথাযথভাবে কার্যকর করে (ওয়া ইয়াফ‘আলূনা মা- ইউ'মারূন - wa-yaf‘alūna mā yu’marūn)।",
    en: "O you who have attained faith, protect your own souls and your families from a Fire (qū anfusakum wa-ahlīkum nārā) whose fuel is men and volcanic stones (waqūduhā n-nāsu wal-ḥijārah); over which are appointed formidable, steadfast angels (ghilāẓun shidād) who never disobey Allah in whatever He commands them, executing precisely that which they are commanded (wa-yaf‘alūna mā yu’marūn).",
    lexicon: "وَقُودُهَا النَّاسُ وَالْحِجَارَةُ: catastrophic thermal state fueled by dense mineral matter and corrupt beings; غِلَاظٌ شِدَادٌ: rigorously disciplined cosmological forces operating with unyielding precision.",
    core_bn: "হে মুমিনগণ, নিজেদের ও পরিবারকে জাহান্নামের আগুন থেকে বাঁচাও যার জ্বালানি মানুষ ও পাথর; যার দায়িত্বে আছে কঠোর ফেরেশতারা যারা নির্দেশ অক্ষরে অক্ষরে পালন করে।",
    core_en: "O you who have believed, protect yourselves and your families from a Fire whose fuel is people and stones, over which are angels, harsh and severe; they do not disobey Allah in what He commands."
  },
  7: {
    bn: "হে সত্য অস্বীকারকারী কাফির সম্প্রদায়, আজ কোনো অজুহাত বা ওজর পেশ কোরো না (লা- তা‘তাযিরুল ইয়াওম - lā ta‘tadhiru l-yawm); তোমরা যা আমল করতে তোমাদেরকে কেবল তারই যথাযথ প্রতিফল দেওয়া হচ্ছে (ইন্নামা- তুজযাওনা মা- কুনতুম তা‘মালূন - innamā tujzawna mā kuntum ta‘malūn)।",
    en: "O you who persistently denied the truth, offer no excuses this Day (lā ta‘tadhiru l-yawm); you are only being recompensed for the exact deeds that you used to perpetrate (innamā tujzawna mā kuntum ta‘malūn).",
    lexicon: "لَا تَعْتَذِرُوا: the irreversible termination of the phase of repentance and rationalization.",
    core_bn: "হে কাফিররা, আজ কোনো ওজর পেশ কোরো না; তোমরা যা করতে কেবল তারই প্রতিফল পাচ্ছ।",
    core_en: "O you who have disbelieved, make no excuses that Day. You will only be recompensed for what you used to do."
  },
  8: {
    bn: "হে ঈমানদারগণ, তোমরা আল্লাহর সমীপে আন্তরিক ও খাঁটি তওবা করো (তূবূ- ইলাল্লা-হি তাওবাতান নাসূহ্বা- - tūbū ilallāhi tawbatan naṣūḥā); আশা করা যায় তোমাদের প্রতিপালক তোমাদের পাপসমূহ ক্ষমা করে দেবেন (‘অাসা- রাব্বুকুম আইঁ ইউকাফ্ফিরা ‘আনকুম সাইয়িআ-তিকুম - ‘asā rabbukum ay yukaffira ‘ankum sayyi’ātikum) এবং তোমাদের প্রবেশ করাবেন এমন জান্নাতে যার তলদেশে নদীমালা প্রবাহিত (তাজরী মিন তাহতিহাল আনহা-রু - tajrī min taḥtihā l-anhār); যেদিন আল্লাহ নবী এবং তাঁর সাথে যারা ঈমান এনেছে তাদের অপদস্থ করবেন না (ইয়াওমা লা- ইউখযিল্লা-হুন-নাবিয়্যা ওয়াল্লাযীনা আ-মানূ মা‘আহু - yawma lā yukhzīllāhu n-nabiyya walladhīna āmanū ma‘ah); তাদের জ্যোতি তাদের সম্মুখভাগে এবং তাদের ডান পাশে ধাবিত হবে (নূরুহুম ইয়াস‘আ- বাইনা আইদীহিম ওয়া বি-আইমা-নিহিম - nūruhum yas‘ā bayna aydīhim wa-bi-aymānihim); তারা প্রার্থনা করে বলবে, ‘হে আমাদের প্রতিপালক, আমাদের জন্য আমাদের নূরকে পূর্ণতা দান করুন (রাব্বানা- আতমিম লানা- নূরানা- - rabbanā atmim lanā nūranā) এবং আমাদের ক্ষমা করুন (ওয়াগফির লানা- - waghfir lanā); নিশ্চয়ই আপনি সমস্ত কিছুর ওপর পূর্ণ ক্ষমতাবান’ (ইন্নাকা ‘অালা- কুল্লি শাইয়িন ক্বাদীর - innaka ‘alā kulli shay’in qadīr)।",
    en: "O you who have attained faith, turn unto Allah in sincere and resolute repentance (tawbatan naṣūḥā); it may be that your Sustainer will expiate your sins and admit you into gardens beneath which rivers flow. On the Day when Allah will not humiliate the Prophet and those who believed with him; their radiant light will surge before them and on their right (nūruhum yas‘ā bayna aydīhim wa-bi-aymānihim); they will say: 'Our Sustainer, consummate our light for us (atmim lanā nūranā) and forgive us; indeed You possess absolute power over all things' (innaka ‘alā kulli shay’in qadīr).",
    lexicon: "تَوْبَةً نَّصُوحًا: pure, structurally transformative repentance; نُورُهُمْ يَسْعَىٰ: bio-energetic and spiritual luminance navigating across metaphysical coordinates.",
    core_bn: "হে মুমিনগণ, খাঁটি তওবা করো, যাতে তোমাদের পাপ মোচন হয় ও জান্নাতে প্রবেশ করতে পারো; সেদিন মুমিনদের আলো সামনে ও ডানে ছুটবে এবং তারা বলবে হে রব আমাদের নূর পূর্ণ করে দিন।",
    core_en: "O you who have believed, repent to Allah with sincere repentance. Perhaps your Lord will remove from you your misdeeds and admit you to gardens beneath which rivers flow."
  },
  9: {
    bn: "হে নবী, সত্য অস্বীকারকারী কাফির ও কপট মুনাফিকদের বিরুদ্ধে সংগ্রাম করো (জা-হিদিল কুফ্ফা-রা ওয়াল মুনা-ফিক্বীনা - jāhidi l-kuffāra wal-munāfiqīn) এবং তাদের প্রতি কঠোর নীতি অবলম্বন করো (ওয়াগলুয ‘আলাইহিম - waghluẓ ‘alayhim); আর তাদের চূড়ান্ত আবাসস্থল জাহান্নাম (ওয়া মা'ওয়া-হুম জাহান্নাম - wa-ma’wāhum jahannam); এবং তা কতই না নিকৃষ্ট গন্তব্য (ওয়া বি’সাল মাসীর - wa-bi’sa l-maṣīr)! ",
    en: "O Prophet, strive diligently against the deniers of truth and the hypocrites (jāhidi l-kuffāra wal-munāfiqīn), and remain firm against them (waghluẓ ‘alayhim); and their final refuge is Hell (jahannam), and wretched is that destination (wa-bi’sa l-maṣīr)!",
    lexicon: "جَاهِدِ الْكُفَّارَ وَالْمُنَافِقِينَ: persistent intellectual, moral, and defensive struggle against subversive and corrupting forces.",
    core_bn: "হে নবী, কাফির ও মুনাফিকদের বিরুদ্ধে সংগ্রাম করুন ও তাদের প্রতি কঠোর হোন; জাহান্নামই তাদের ঠিকানা এবং তা নিকৃষ্ট গন্তব্য।",
    core_en: "O Prophet, strive against the disbelievers and the hypocrites and be harsh upon them. And their refuge is Hell, and wretched is the destination."
  },
  10: {
    bn: "আল্লাহ সত্য অস্বীকারকারীদের জন্য নূহের স্ত্রী ও লূতের স্ত্রীর দৃষ্টান্ত তুলে ধরেছেন (দ্বারাবাল্লা-হু মাছালাল লিল্লাযীনা কাফারুমরা'আতা নূহিঁও ওয়ামরা'আতা লূত - ḍaraballāhu mathalan lilladhīna kafarū mra’ata nūḥiw wamra’ata lūṭ); তারা আমাদের সৎকর্মশীল বান্দাদের দুজনের অধীনে ছিল (কা-নাতা- তাহতা ‘আবদাইনি মিন ‘ইবা-দিনা- সা-লিহাইন - kānatā taḥta ‘abdayni min ‘ibādinā ṣāliḥayn), অতঃপর তারা তাদের সাথে বিশ্বাসঘাতকতা করল (ফাখা-নাতা-হুমা- - fa-khānatāhumā); ফলে নূহ ও লূত আল্লাহর শাস্তির মোকাবেলায় তাদের কোনো কাজে আসল না (ফালাম ইয়ুগনিয়া- ‘আনহুমা- মিনাল্লা-হি শাইয়া- - falam yughniyā ‘anhumā minallāhi shay’ā); এবং তাদের বলা হলো, ‘তোমরা উভয় প্রবেশকারীদের সাথে জাহান্নামের আগুনে প্রবেশ করো’ (ওয়াক্বীলাদখুলান-না-রা মা‘আদ-দা-খিলীন - wa-qīla dkhulā n-nāra ma‘a d-dākhilīn)।",
    en: "Allah presents as an archetype for those who deny the truth the wife of Noah and the wife of Lot (mra’ata nūḥiw wamra’ata lūṭ); they were under two of Our righteous servants, but they betrayed them (fa-khānatāhumā); so the prophets could avail them nothing against Allah, and it was said: 'Enter the Fire along with all who enter' (dkhulā n-nāra ma‘a d-dākhilīn).",
    lexicon: "فَخَانَتَاهُمَا: personal ideological and moral betrayal proving that proximity to prophetic excellence confers no inherited salvation without individual righteousness.",
    core_bn: "কাফিরদের জন্য আল্লাহ নূহ ও লূতের স্ত্রীর দৃষ্টান্ত দিয়েছেন—তারা নেককার বান্দাদের অধীনে থেকেও খেয়ানত করেছিল, ফলে কোনো সাহায্য পায়নি এবং জাহান্নামে নিক্ষিপ্ত হয়েছিল।",
    core_en: "Allah presents an example of those who disbelieved: the wife of Noah and the wife of Lot. They were under two of Our righteous servants but betrayed them."
  },
  11: {
    bn: "আর আল্লাহ মুমিনদের জন্য দৃষ্টান্ত পেশ করেছেন ফেরাউনের স্ত্রীর (ওয়া দ্বারাবাল্লা-হু মাছালাল লিল্লাযীনা আ-মানুমরা'আতা ফির‘আওন - wa-ḍaraballāhu mathalan lilladhīna āmanu mra’ata fir‘awn); যখন সে বলেছিল, ‘হে আমার প্রতিপালক, আপনার সমীপে জান্নাতে আমার জন্য একটি বাসস্থান নির্মাণ করুন (রাব্বিবনি লী ‘ইনদাকা বাইতান ফিল জান্নাহ - rabbi bni lī ‘indaka baytan fī l-jannah), এবং আমাকে উদ্ধার করুন ফেরাউন ও তার দুষ্কর্ম থেকে (ওয়া নাজ্জিনী মিন ফির‘আওনা ওয়া ‘আমালিহী - wa-najjinī min fir‘awna wa-‘amalih), আর আমাকে রক্ষা করুন এই অত্যাচারী সম্প্রদায় থেকে’ (ওয়া নাজ্জিনী মিনাল ক্বাওমিয-যা-লিমীন - wa-najjinī mina l-qawmi ẓ-ẓālimīn)।",
    en: "And Allah presents as an exemplar for those who believe the wife of Pharaoh (mra’ata fir‘awn), when she prayed: 'My Sustainer, build for me near You a house in Paradise (rabbi bni lī ‘indaka baytan fī l-jannah), and rescue me from Pharaoh and his corrupt deeds, and deliver me from the unjust oppressive people' (mina l-qawmi ẓ-ẓālimīn).",
    lexicon: "امْرَأَتَ فِرْعَوْنَ: ultimate spiritual autonomy of the individual mind transcending tyrannical marital and political environments.",
    core_bn: "মুমিনদের জন্য আল্লাহ ফেরাউনের স্ত্রীর দৃষ্টান্ত দিয়েছেন, যে দোয়া করেছিল: ‘হে প্রভু জান্নাতে আমার জন্য ঘর নির্মাণ করুন এবং ফেরাউন ও যালেমদের হাত থেকে বাঁচান।’",
    core_en: "And Allah presents an example of those who believed: the wife of Pharaoh, when she said, 'My Lord, build for me near You a house in Paradise and save me from Pharaoh.'"
  },
  12: {
    bn: "এবং দৃষ্টান্ত স্থাপন করেছেন ইমরান-কন্যা মারইয়ামের, যে তার সতীত্বকে সুরক্ষিত রেখেছিল (ওয়া মারইয়ামাব নাতা ‘ইমরা-নাল্লাতী- আহসানাত ফারজাহা- - wa-maryama bnata ‘imrāna llatī aḥṣanat farjahā); অতঃপর আমরা তার মধ্যে আমাদের রূহ সঞ্চার করেছিলাম (ফানাফাখনা- ফীহি মির রূহিনা- - fa-nafakhnā fīhi mir rūḥinā); এবং সে তার প্রতিপালকের বাণীসমূহ ও তাঁর কিতাবসমূহকে সত্য বলে সত্যায়ন করেছিল (ওয়া সাদ্দাক্বাত বিকালিমা-তি রাব্বিহা- ওয়া কুতুবিহী - wa-ṣaddaqat bi-kalimāti rabbihā wa-kutubih); আর সে ছিল একান্ত অনুগতদের অন্তর্ভুক্ত (ওয়া কা-নাত মিনাল ক্বা-নিতীন - wa-kānat mina l-qānitīn)।",
    en: "And Maryam, the daughter of 'Imran, who rigorously guarded her chastity (aḥṣanat farjahā); whereupon We breathed into her from Our spirit (fa-nafakhnā fīhi mir rūḥinā); and she authenticated the decrees of her Sustainer and His revealed Scriptures, and was numbered among the devoutly obedient (wa-kānat mina l-qānitīn).",
    lexicon: "أَحْصَنَتْ فَرْجَهَا: complete biological and psychological purity; فَنَفَخْنَا فِيهِ مِن رُّوحِنَا: the divine energetic infusion initiating virgin conception; مِنَ الْقَانِتِينَ: lifelong devout adherence to ontological truth.",
    core_bn: "আর ইমরানের কন্যা মারইয়ামের দৃষ্টান্ত, যে সতীত্ব রক্ষা করেছিল, আমি তার মধ্যে রূহ ফুঁকে দিয়েছিলাম; সে কিতাব সত্যায়ন করেছিল এবং অনুগত ছিল।",
    core_en: "And Mary, the daughter of 'Imran, who guarded her chastity, so We blew into [her garment] through Our angel, and she believed in the words of her Lord and His scriptures."
  }
};

updateSurah(64, s64);
updateSurah(65, s65);
updateSurah(66, s66);

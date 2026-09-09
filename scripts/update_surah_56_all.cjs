const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/56.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  3: {
    bn: "তা কাউকে অবনমিত ও লাঞ্ছিত করবে (খা-ফিদাহ - khāfiḍah) এবং কাউকে সমুন্নত ও মহিমান্বিত করবে (রা-ফি‘আহ - rāfi‘ah)।",
    en: "It will debase and bring low the arrogant (khāfiḍah), while elevating the truthful to cosmic honor (rāfi‘ah).",
    lexicon: "خَافِضَةٌ رَّافِعَةٌ: lowering the haughty oppressors and elevating the righteous believers in objective hierarchy.",
    core_bn: "তা কাউকে অবনমিত করবে এবং কাউকে সমুন্নত করবে।",
    core_en: "Debasing some and exalting others."
  },
  23: {
    bn: "যেন তারা সুরক্ষিত ও সংরক্ষিত মুক্তো-সদৃশ শুক্তিসমূহ (কা-আমছা-লিল লু'লু'ইল মাকনূন - ka-amthāli l-lu'lu'i l-maknūn)।",
    en: "In their pristine radiance, like unto guarded and carefully preserved pearls (ka-amthāli l-lu'lu'i l-maknūn).",
    lexicon: "كَأَمْثَالِ اللُّؤْلُؤِ الْمَكْنُونِ: resembling sheltered, unblemished pearls kept securely within their shells.",
    core_bn: "যেন তারা সুরক্ষিত ও সংরক্ষিত মুক্তার ন্যায়।",
    core_en: "Like unto preserved pearls."
  },
  26: {
    bn: "কেবল ধ্বনিত হবে পরম প্রশান্তি ও সৌহার্দ্যের অভিবাদন: ‘শান্তি! শান্তি!’ (ইল্লা- ক্বীলা- সালা-মান সালা-মা - illā qīlan salāman salāmā)।",
    en: "There shall be heard only the sublime greeting of harmonic tranquility: 'Peace! Peace!' (illā qīlan salāman salāmā).",
    lexicon: "إِلَّا قِيلًا سَلَامًا سَلَامًا: zero toxic acoustic entropy; only pure harmony and recurring peace.",
    core_bn: "কেবল বলা হবে, ‘শান্তি, শান্তি!’",
    core_en: "Only the saying: 'Peace! Peace!'"
  },
  28: {
    bn: "তারা অবস্থান করবে কাঁটাবিহীন সুশোভিত কুলবৃক্ষের বাগানে (ফী সিদরিম মাখদূদ - fī sidrim makhḍūd),",
    en: "Dwelling peacefully amid thornless, abundantly fruited lote trees (fī sidrim makhḍūd),",
    lexicon: "فِي سِدْرٍ مَّخْضُودٍ: among thornless, cultivated lote trees yielding sweet botanical nourishment.",
    core_bn: "কাঁটাহীন কুলবৃক্ষের ছায়ায়।",
    core_en: "Among thornless lote-trees."
  },
  30: {
    bn: "এবং সুবিস্তৃত চিরন্তন প্রশান্তিময় ছায়াতলে (ওয়া জিল্লিম মামদূদ - wa-ẓillim mamdūd),",
    en: "And beneath expansive, perpetual, and temperate shade (wa-ẓillim mamdūd),",
    lexicon: "وَظِلٍّ مَّمْدُودٍ: an extensive, continuous microclimatic shade sustaining thermal equilibrium.",
    core_bn: "এবং সুবিস্তৃত চিরন্তন ছায়াতলে।",
    core_en: "And extended shade."
  },
  37: {
    bn: "পরম অনুরাগিণী ও সমবয়সী সঙ্গিনী (উরুবা-ন আতরা-বা - ‘uruban atrābā),",
    en: "Affectionate, devoted companions, matched in youth and harmonic compatibility (‘uruban atrābā),",
    lexicon: "عُرُبًا أَتْرَابًا: deeply loving, mutually compatible partners equal in developmental maturity.",
    core_bn: "সোহাগিনী ও সমবয়সী সঙ্গিনী।",
    core_en: "Devoted and of equal age."
  },
  44: {
    bn: "যা স্নিগ্ধও নয় এবং কোনোভাবেই সম্মানজনক বা প্রশান্তিদায়কও নয় (লা- বা-রিদিওঁ ওয়া লা- কারীম - lā bāridiw wa-lā karīm)।",
    en: "Neither thermally cooling nor providing any comfort or dignity (lā bāridiw wa-lā karīm).",
    lexicon: "لَّا بَارِدٍ وَلَا كَرِيمٍ: devoid of any refreshing coolness or honorable hospitality.",
    core_bn: "যা শীতলও নয় এবং আরামদায়কও নয়।",
    core_en: "Neither cool nor refreshing."
  },
  47: {
    bn: "এবং তারা উদ্ধত হয়ে বলত, ‘আমরা যখন মৃত্যুবরণ করব এবং মাটি ও অস্থিতে পরিণত হব, তখনও কি আমাদের পুনরায় জীবিত করে উঠানো হবে (আইয্না- লামাব‘ঊছূন - a-innā la-mab‘ūthūn)?’",
    en: "And they used to scoff: 'When we are dead and reduced to mineral dust and bare bones, shall we truly be resurrected (a-innā la-mab‘ūthūn)?'",
    lexicon: "أَئِذَا مِتْنَا وَكُنَّا تُرَابًا وَعِظَامًا أَئِنَّا لَمَبْعُوثُونَ: biological skepticism rejecting cellular reconstruction from disintegrated dust.",
    core_bn: "তারা বলত, ‘আমরা যখন মরে মাটি ও হাড়ে পরিণত হব, তখনও কি আমরা পুনরুত্থিত হব?’",
    core_en: "And they used to say: 'When we die and become dust and bones, are we indeed to be resurrected?'"
  },
  48: {
    bn: "‘এমনকি আমাদের প্রাচীন পূর্বপুরুষদেরও কি উঠানো হবে (আওয়া আ-বা-উুনাল আওওয়ালূন - awa ābā'unā l-awwalūn)?’",
    en: "'Even our earliest ancestral forefathers (awa ābā'unā l-awwalūn)?'",
    lexicon: "أَوَآبَاؤُنَا الْأَوَّلُونَ: expressing doubt regarding the re-creation of ancient ancestral generations.",
    core_bn: "‘আমাদের অতীত পূর্বপুরুষরাও কি পুনরুত্থিত হবে?’",
    core_en: "'Even our forefathers of old?'"
  },
  49: {
    bn: "তুমি বলে দাও, ‘নিশ্চয়ই পূর্ববর্তী ও পরবর্তী সকল মানুষকেই (ক্বুল ইন্নাল আওওয়ালীনা ওয়াল-আ-খিরীন - qul inna l-awwalīna wal-ākhirīn),",
    en: "Say unto them: 'Indeed, all the ancient ancestors and all succeeding generations alike (qul inna l-awwalīna wal-ākhirīn),",
    lexicon: "إِنَّ الْأَوَّلِينَ وَالْآخِرِينَ: all chronological cohorts of human consciousness from origin to termination.",
    core_bn: "বলে দাও, ‘নিশ্চয়ই পূর্ববর্তী ও পরবর্তী সকল মানুষকেই,’",
    core_en: "Say: 'Indeed, the earlier and later generations,'"
  },
  54: {
    bn: "‘অতঃপর তার উপর তোমরা পান করবে ফুটন্ত উত্তপ্ত পানি (ফাশা-রিবূনা ‘আলাইহি মিনাল হামীম - fa-shāribūna ‘alayhi mina l-ḥamīm),",
    en: "'And drinking atop it scalding, boiling fluid (fa-shāribūna ‘alayhi mina l-ḥamīm),",
    lexicon: "فَشَارِبُونَ عَلَيْهِ مِنَ الْحَمِيمِ: consuming boiling, hyper-thermal fluid under extreme thermodynamic penalty.",
    core_bn: "অতঃপর তার উপর তোমরা পান করবে ফুটন্ত পানি,",
    core_en: "And drinking over it scalding boiling water,"
  },
  55: {
    bn: "‘তীব্র তৃষ্ণার্ত পিপাসিত উটের মতো তোমরা তা ঢকঢক করে পান করবে (ফাশা-রিবূনা শুরবাল হীম - fa-shāribūna shurba l-hīm)।’",
    en: "'Drinking it insatiably like the thirst-maddened camels suffering from unquenchable disease (fa-shāribūna shurba l-hīm).' ",
    lexicon: "شُرْبَ الْهِيمِ: drinking frantically like camels afflicted with the disease of insatiable thirst.",
    core_bn: "পিপাসিত উটের মতো তোমরা তা পান করবে।",
    core_en: "Drinking like the thirst-stricken camels."
  },
  56: {
    bn: "প্রতিদান দিবসে এই হবে তাদের প্রাথমিক অভ্যর্থনা ও আপ্যায়ন (হা-যা- নুযুলুহুম ইয়াওমাদ্-দীন - hādhā nuzuluhum yawma d-dīn)।",
    en: "This shall be their retributive reception on the Day of Judgment and Accountability (hādhā nuzuluhum yawma d-dīn)!",
    lexicon: "هَٰذَا نُزُلُهُمْ يَوْمَ الدِّينِ: this is their grim welcoming banquet on the Day of Reckoning.",
    core_bn: "কর্মফল দিবসে এই হবে তাদের আপ্যায়ন।",
    core_en: "This is their reception on the Day of Recompense."
  },
  57: {
    bn: "আমিই তোমাদের প্রথমবার সৃষ্টি করেছি; তবে কেন তোমরা পুনরুত্থানের পরম সত্যকে বিশ্বাস করো না (নাহনু খালাক্বনা-কুম ফালাওলা- তুসাদ্দিক্বূন - naḥnu khalaqnākum falawlā tuṣaddiqūn)?",
    en: "We created you in the initial genesis—why then do you not accept the empirical reality of resurrection (naḥnu khalaqnākum falawlā tuṣaddiqūn)?",
    lexicon: "نَحْنُ خَلَقْنَاكُمْ فَلَوْلَا تُصَدِّقُونَ: We authored your biological genesis from nonexistence; why doubt the second cycle?",
    core_bn: "আমিই তোমাদের সৃষ্টি করেছি, তবে কেন তোমরা বিশ্বাস করো না?",
    core_en: "We created you, so why do you not admit the truth?"
  },
  58: {
    bn: "তোমরা কি কখনো নিবিড়ভাবে ভেবে দেখেছ যে শুক্রবিন্দু তোমরা নির্গত করো (আফারা'আইতুম মা- তুমূন - a-fa-ra'aytum mā tumnūn)?",
    en: "Have you ever deeply investigated the seminal fluid which you emit during reproduction (a-fa-ra'aytum mā tumnūn)?",
    lexicon: "أَفَرَأَيْتُم مَّا تُمْنُونَ: observe the biological gamete fluid carrying the genetic coding for human morphogenesis.",
    core_bn: "তোমরা কি ভেবে দেখেছ যে বীর্য তোমরা নির্গত করো?",
    core_en: "Have you seen that which you emit?"
  },
  59: {
    bn: "তোমরা কি তাকে পূর্ণাঙ্গ মানবে রূপান্তরিত করো, নাকি আমিই তার একমাত্র রূপদানকারী ও স্রষ্টা (আ-আনতুম তাখলুক্বূনাহূ আম নাহনুল খা-লিক্বূন - a-antum takhluqūnahū am naḥnu l-khāliqūn)?",
    en: "Is it you who synthesize and orchestrate its cellular morphogenesis into a human, or are We the sole Creator (a-antum takhluqūnahū am naḥnu l-khāliqūn)?",
    lexicon: "أَأَنتُمْ تَخْلُقُونَهُ: do you engineer the complex genetic expression, or are We the prime biological Creator?",
    core_bn: "তোমরা কি তাকে সৃষ্টি করো, নাকি আমিই তার স্রষ্টা?",
    core_en: "Is it you who creates it, or are We the Creator?"
  },
  60: {
    bn: "আমিই তোমাদের মাঝে মৃত্যুর স্বাভাবিক বিধান নির্ধারণ করেছি (নাহনু ক্বাদ্দারনা- বাইনাকুমুল মাওতা - naḥnu qaddarnā baynakumu l-mawt), এবং আমাকে কখনোই অক্ষম বা পরাভূত করা যায় না (ওয়া মা- নাহনু বিমাসবূক্বীন - wa-mā naḥnu bi-masbūqīn)—",
    en: "We have calibrated the biological timeline of mortality among you (naḥnu qaddarnā baynakumu l-mawt), and We are never to be outpaced or thwarted (wa-mā naḥnu bi-masbūqīn)—",
    lexicon: "قَدَّرْنَا بَيْنَكُمُ الْمَوْتَ: We calibrated the programmed biological senescence and finite lifespan for all organisms.",
    core_bn: "আমি তোমাদের মাঝে মৃত্যু নির্ধারণ করেছি এবং আমি কখনো পরাভূত নই—",
    core_en: "We have decreed death among you, and We are not to be outdone—"
  },
  62: {
    bn: "এবং তোমরা তো নিশ্চিতভাবে তোমাদের প্রথম সৃষ্টির পর্যায় সম্পর্কে অবগত রয়েছ (ওয়া লাক্বাদ ‘আলিমতুমুন-নাশ'আতাল ঊলা- - wa-laqad ‘alimtumu n-nash'ata l-ūlā); তবে কেন তোমরা শিক্ষা ও উপদেশ গ্রহণ করো না (ফালাওলা- তাযাক্কারূন - falawlā tadhakkarūn)?",
    en: "And you certainly know the reality of the initial biological emergence (wa-laqad ‘alimtumu n-nash'ata l-ūlā); why then do you not reflect upon the certainty of the second (falawlā tadhakkarūn)?",
    lexicon: "النَّشْأَةَ الْأُولَىٰ: the primary biological synthesis and embryogenesis observed empirically.",
    core_bn: "তোমরা তো প্রথম সৃষ্টি সম্বন্ধে জেনেছ, তবে কেন উপদেশ গ্রহণ করো না?",
    core_en: "And you have already known the first creation, so will you not remember?"
  },
  63: {
    bn: "তোমরা কি কখনো ভেবে দেখেছ যে বীজ তোমরা ভূমিতে বপন করো (আফারা'আইতুম মা- তাহরুছূন - a-fa-ra'aytum mā taḥruthūn)?",
    en: "Have you ever contemplated the botanical seeds which you sow into the soil (a-fa-ra'aytum mā taḥruthūn)?",
    lexicon: "أَفَرَأَيْتُم مَّا تَحْرُثُونَ: examine the agricultural seeds and grains placed within the soil matrix.",
    core_bn: "তোমরা কি ভেবে দেখেছ যে শস্য তোমরা মাটিতে বপন করো?",
    core_en: "Have you seen that which you sow?"
  },
  64: {
    bn: "তোমরা কি তাকে অঙ্কুরিত ও ফলবান করে তোলো, নাকি আমিই তার মূল উৎপাদনকারী ও বৃদ্ধিদানকারী (আ-আনতুম তাযরা‘ঊনাহূ আম নাহনুয-যা-রি‘ঊন - a-antum tazra‘ūnahū am naḥnu z-zāri‘ūn)?",
    en: "Is it you who trigger its cellular germination and growth, or are We the true Grower and Sustainer of life (a-antum tazra‘ūnahū am naḥnu z-zāri‘ūn)?",
    lexicon: "أَمْ نَحْنُ الزَّارِعُونَ: or are We the prime biological catalyst driving photosynthetic germination and harvest?",
    core_bn: "তোমরা কি তাকে অঙ্কুরিত করো, নাকি আমিই উৎপন্নকারী?",
    core_en: "Is it you who makes it grow, or are We the Grower?"
  },
  65: {
    bn: "আমি ইচ্ছা করলে তাকে ভঙ্গুর খড়কুটোয় পরিণত করতে পারতাম (লাও নাশা-উ লাজা‘আলনা-হু হুত্বা-মান - law nashā'u la-ja‘alnāhu ḥuṭāman), তখন তোমরা কেবলই অনুশোচনায় হাহাকার করতে (ফাযালতুম তাফাক্কাহূন - fa-ẓaltum tafakkahūn):",
    en: "Were it Our will, We could reduce it to dry, barren chaff (law nashā'u la-ja‘alnāhu ḥuṭāman), leaving you lamenting in utter dismay (fa-ẓaltum tafakkahūn):",
    lexicon: "حُطَامًا: desiccated, pulverized chaff devoid of economic or nutritional value.",
    core_bn: "আমি ইচ্ছা করলে তাকে খড়কুটোয় পরিণত করতে পারতাম, তখন তোমরা হতবুদ্ধি হয়ে বিলাপ করতে:",
    core_en: "If We willed, We could make it dry debris, and you would remain wondering:"
  },
  66: {
    bn: "‘আমরা তো দেনায় দেউলিয়া ও ক্ষতিগ্রস্ত হয়ে পড়েছি (ইন্না- লামুগরামূন - innā la-mughramūn);",
    en: "'Indeed, we are economically ruined and burdened with debt (innā la-mughramūn);",
    lexicon: "إِنَّا لَمُغْرَمُونَ: we are financially crippled and ruined by ecological loss.",
    core_bn: "‘আমরা তো দেনায় জর্জরিত ও ক্ষতিগ্রস্ত হয়ে গেলাম;",
    core_en: "'Indeed, we are ruined in debt;"
  },
  67: {
    bn: "‘বরং আমরা খাদ্য ও ফসল থেকে সম্পূর্ণরূপে বঞ্চিত হলাম (বাল নাহনু মাহরূমূন - bal naḥnu maḥrūmūn)!’",
    en: "'Nay, we have been stripped and completely deprived of our harvest (bal naḥnu maḥrūmūn)!'",
    lexicon: "بَلْ نَحْنُ مَحْرُومُونَ: entirely deprived of biological yield and sustenance.",
    core_bn: "‘বরং আমরা বঞ্চিত হয়ে গেলাম!’",
    core_en: "'Rather, we are deprived!'"
  },
  68: {
    bn: "তোমরা কি কখনো গভীরভাবে লক্ষ্য করেছ যে সুপেয় পানি তোমরা তৃষ্ণা নিবারণে পান করো (আফারা'আইতুমুল মা-আল্লাযী তাশরাবূন - a-fa-ra'aytumul mā'alladhī tashrabūn)?",
    en: "Have you ever deeply considered the fresh potable water which you drink to sustain life (a-fa-ra'aytumul mā'alladhī tashrabūn)?",
    lexicon: "الْمَاءَ الَّذِي تَشْرَبُونَ: the pure hydrological solvent essential for cellular biochemistry.",
    core_bn: "তোমরা কি ভেবে দেখেছ যে পানি তোমরা পান করো?",
    core_en: "Have you seen the water that you drink?"
  },
  70: {
    bn: "আমি ইচ্ছা করলে তাকে তীব্র লবণাক্ত ও তিক্ত করে দিতে পারতাম (লাও নাশা-উ জা‘আলনা-হু উজা-জান - law nashā'u ja‘alnāhu ujājan); তবুও কেন তোমরা কৃতজ্ঞতা প্রকাশ করো না (ফালাওলা- তাশকুরূন - falawlā tashkurūn)?",
    en: "Had We willed, We could have rendered it intensely saline and undrinkable (law nashā'u ja‘alnāhu ujājan); why then do you not render gratitude (falawlā tashkurūn)?",
    lexicon: "أُجَاجًا: hyper-saline, bitter, and metabolically unpotable water.",
    core_bn: "আমি ইচ্ছা করলে তাকে অতি লবণাক্ত করে দিতে পারতাম; তবে কেন তোমরা কৃতজ্ঞ হও না?",
    core_en: "If We willed, We could make it bitter, so why do you not offer thanks?"
  },
  71: {
    bn: "তোমরা কি কখনো ভেবে দেখেছ সেই আগুনের কথা যা তোমরা প্রজ্বলিত করো (আফারা'আইতুমুন-না-রাল্লাতী তূরূন - a-fa-ra'aytumu n-nāra llatī tūrūn)?",
    en: "Have you ever contemplated the fire which you kindle for energy and combustion (a-fa-ra'aytumu n-nāra llatī tūrūn)?",
    lexicon: "النَّارَ الَّتِي تُورُونَ: the exothermic chemical combustion providing thermal energy.",
    core_bn: "তোমরা কি ভেবে দেখেছ সেই আগুন সম্বন্ধে যা তোমরা প্রজ্বলিত করো?",
    core_en: "Have you seen the fire which you ignite?"
  },
  72: {
    bn: "তোমরা কি তার কাষ্ঠের বৃক্ষ সৃষ্টি করেছ, নাকি আমিই তার মূল প্রস্তুতকারী ও উদ্ভাবক (আ-আনতুম আনশা'তুম শাজারাতাহা- আম নাহনুল মুনশি'ঊন - a-antum ansha'tum shajaratahā am naḥnu l-munshi'ūn)?",
    en: "Is it you who engineered the photosynthesis of its cellulosic trees, or are We the prime Originator and Sustainer (a-antum ansha'tum shajaratahā am naḥnu l-munshi'ūn)?",
    lexicon: "أَأَنتُمْ أَنشَأْتُمْ شَجَرَتَهَا: did you originate the botanical cellulose storing solar chemical energy?",
    core_bn: "তোমরা কি তার বৃক্ষ সৃষ্টি করেছ, নাকি আমিই তার সৃষ্টিকর্তা?",
    core_en: "Is it you who produced its tree, or are We the Producer?"
  },
  74: {
    bn: "অতএব তুমি তোমার সুমহান ও পরাক্রমশালী প্রতিপালকের নামের পবিত্রতা ও মহিমা ঘোষণা করো (ফাসাব্বিহ বিসমি রাব্বিকাল ‘অালীম - fa-sabbiḥ bi-ismi rabbika l-‘aẓīm)।",
    en: "So glorify and exalt the magnificent Name of your Supreme Sustainer (fa-sabbiḥ bi-ismi rabbika l-‘aẓīm)!",
    lexicon: "فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ: declare the transcendent perfection of your Supreme Lord above all limits.",
    core_bn: "অতএব তুমি তোমার মহান রবের নামের পবিত্রতা ঘোষণা করো।",
    core_en: "So glorify the name of your Lord, the Most Great."
  },
  76: {
    bn: "এবং নিশ্চয়ই এটি এক মহা মহাজাগতিক সাক্ষ্য ও শপথ, যদি তোমরা তার বৈজ্ঞানিক তাৎপর্য ও পরিধি জানতে (ওয়া ইন্নাহূ লাক্বাসামুল লাও তা‘লামূনা ‘অালীম - wa-innahū la-qasamul law ta‘lamūna ‘aẓīm)!",
    en: "And indeed, it is an immense cosmic oath, if you only possessed the knowledge to comprehend its magnitude (wa-innahū la-qasamul law ta‘lamūna ‘aẓīm)!",
    lexicon: "وَإِنَّهُ لَقَسَمٌ لَّوْ تَعْلَمُونَ عَظِيمٌ: a majestic attestation whose astrophysics and depth transcend human imagination.",
    core_bn: "এবং নিশ্চয়ই এ এক মহা শপথ, যদি তোমরা জানতে!",
    core_en: "And indeed, it is an oath—if you could know—[most] great."
  },
  77: {
    bn: "নিশ্চয়ই এটি এক মহিমান্বিত ও পরম সম্মানিত গ্রন্থ কুরআন (ইন্নাহূ লাকুর'আ-নুন কারীম - innahū la-qur'ānun karīm),",
    en: "Indeed, this is a magnificent, noble, and deeply generous Qur'an (innahū la-qur'ānun karīm),",
    lexicon: "إِنَّهُ لَقُرْآنٌ كَرِيمٌ: an honorable, bountiful recitative revelation imparting limitless wisdom.",
    core_bn: "নিশ্চয়ই এটি এক সম্মানিত কুরআন,",
    core_en: "Indeed, it is a noble Qur'an,"
  },
  78: {
    bn: "যা এক পরম সুরক্ষিত ও সংরক্ষিত মূলগ্রন্থে লিপিবদ্ধ (ফী কিতা-বিম মাকনূন - fī kitābim maknūn),",
    en: "Preserved within a well-guarded and inviolable celestial Master Ledger (fī kitābim maknūn),",
    lexicon: "فِي كِتَابٍ مَّكْنُونٍ: preserved within a protected, pristine celestial record safe from tampering.",
    core_bn: "এক সুরক্ষিত কিতাবে সংরক্ষিত,",
    core_en: "In a Register well-protected;"
  },
  80: {
    bn: "যা সমগ্র বিশ্বজগতের পালনকর্তা ও পরিচালকের পক্ষ থেকে পর্যায়ক্রমে অবতীর্ণ (তানযীলুম মির-রাব্বিল ‘আ-লামীন - tanzīlum mir-rabbi l-‘ālamīn)।",
    en: "A revelation sent down step by step from the Sustainer of all creation and all existing worlds (tanzīlum mir-rabbi l-‘ālamīn).",
    lexicon: "تَنزِيلٌ مِّن رَّبِّ الْعَالَمِينَ: a systematic descent of divine telemetry from the Lord of all realms.",
    core_bn: "যা বিশ্বজগতের রবের পক্ষ থেকে অবতীর্ণ।",
    core_en: "A revelation from the Lord of the worlds."
  },
  81: {
    bn: "তবে কি তোমরা এই মহাসত্য বাণীর ব্যাপারে শৈথিল্য প্রদর্শন ও অবমূল্যায়ন করছ (আফাবিহা-যাল হাদীছি আনতুম মুদহিনূন - a-fa-bi-hādhā l-ḥadīthi antum mud-hinūn)?",
    en: "Is it then this profound discourse that you take lightly and treat with disdain (a-fa-bi-hādhā l-ḥadīthi antum mud-hinūn)?",
    lexicon: "أَفَبِهَٰذَا الْحَدِيثِ أَنتُم مُّدْهِنُونَ: treating this definitive prophetic transmission with cynicism and neglect.",
    core_bn: "তবে কি তোমরা এই বাণীর প্রতি উদাসীনতা দেখাচ্ছ?",
    core_en: "Then is it to this statement that you are indifferent?"
  },
  83: {
    bn: "অতঃপর মৃত্যুকালে যখন প্রাণবায়ু কণ্ঠনালীতে এসে পৌঁছে (ফালাওলা- ইযা- বালাগাতিল হুলক্বূম - falawlā idhā balaghati l-ḥulqūm),",
    en: "Then why, when the vital breath reaches the throat at biological cessation (falawlā idhā balaghati l-ḥulqūm),",
    lexicon: "إِذَا بَلَغَتِ الْحُلْقُومَ: when the terminal vital signs collapse and breath ascends into the larynx.",
    core_bn: "অতঃপর যখন প্রাণ কণ্ঠাগত হয়,",
    core_en: "Then why do you not [intervene] when the soul reaches the throat?"
  },
  84: {
    bn: "এবং তোমরা সেই সংকটমুহূর্তে কেবল অসহায়ভাবে তাকিয়ে দেখো (ওয়া আনতুম হীনা'ইযিন তানযুরূন - wa-antum ḥīna'idhin tanẓurūn),",
    en: "And you at that decisive moment stand helplessly looking on (wa-antum ḥīna'idhin tanẓurūn)—",
    lexicon: "وَأَنتُمْ حِينَئِذٍ تَنظُرُونَ: observing the irreversible somatic shutdown without the power to halt it.",
    core_bn: "এবং তোমরা তখন চেয়ে চেয়ে দেখতে থাকো—",
    core_en: "And you at that moment are looking on—"
  },
  85: {
    bn: "আর আমি তোমাদের চেয়েও তার অতি নিকটে অবস্থান করি, কিন্তু তোমরা তা চর্মচক্ষে প্রত্যক্ষ করো না (ওয়া নাহনু আক্বরাবু ইলাইহি মিনকুম ওয়ালা-কিল লা- তুবসিরূন - wa-naḥnu aqrabu ilayhi minkum walākil lā tubṣirūn)—",
    en: "And We are closer to that departing soul than you are, yet you do not perceive (wa-naḥnu aqrabu ilayhi minkum walākil lā tubṣirūn)—",
    lexicon: "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنكُمْ: divine presence and the angelic operators are closer than mortal observers.",
    core_bn: "আর আমি তোমাদের চেয়েও তার অতি সন্নিকটে, কিন্তু তোমরা দেখতে পাও না—",
    core_en: "And We are closer to him than you, but you do not see—"
  },
  86: {
    bn: "যদি তোমরা কারো অধীনস্থ বা জবাবদিহিতার আওতাধীন না হয়ে থাকো (ফালাওলা- ইন কুনতুম গাইরা মাদীনীন - falawlā in kuntum ghayra madīnīn),",
    en: "Why then, if you truly are exempt from cosmic accountability and divine sovereignty (falawlā in kuntum ghayra madīnīn),",
    lexicon: "غَيْرَ مَدِينِينَ: not subject to any supreme sovereign authority or ultimate reckoning.",
    core_bn: "তোমরা যদি কোনো বিচার বা জবাবদিহিতার অধীন না হও,",
    core_en: "Then why do you not, if you are not to be recompensed,"
  },
  87: {
    bn: "তবে সেই নির্গত প্রাণকে ফিরিয়ে আনো না কেন, যদি তোমরা তোমাদের দাবিতে সত্যবাদী হও (তারজি‘ঊনাহা- ইন কুনতুম সা-দিক্বীন - tarji‘ūnahā in kuntum ṣādiqīn)?",
    en: "Why do you not restore that departed vital force, if you are indeed truthful in your assertions (tarji‘ūnahā in kuntum ṣādiqīn)?",
    lexicon: "تَرْجِعُونَهَا: restore the biological consciousness and reanimate the collapsed organism.",
    core_bn: "তবে সেই প্রাণকে ফিরিয়ে আনো না কেন, যদি তোমরা সত্যবাদী হও?",
    core_en: "Bring it back, if you should be truthful?"
  },
  89: {
    bn: "তবে তার জন্য রয়েছে পরম বিশ্রাম, সুগন্ধময় প্রশান্তি এবং সুখের অনুপম উদ্যান (ফারায়হুওঁ ওয়া রাইহা-নুওঁ ওয়া জান্নাতু না‘ঈম - fa-rawḥuw wa-rayḥānuw wa-jannatu na‘īm)।",
    en: "Then for him is blissful rest, fragrant grace, and a garden of supreme delights (fa-rawḥuw wa-rayḥānuw wa-jannatu na‘īm).",
    lexicon: "فَرَوْحٌ وَرَيْحَانٌ وَجَنَّتُ نَعِيمٍ: total release from fatigue, celestial fragrant bounty, and paradisiacal delight.",
    core_bn: "তবে তার জন্য রয়েছে পরম বিশ্রাম, সুবাসিত রিযিক এবং সুখের জান্নাত।",
    core_en: "Then for him is rest and satisfaction and a garden of pleasure."
  },
  91: {
    bn: "তবে তার প্রতি ঘোষণা: ‘তোমার উপর শান্তি ও নিরাপত্তা, তুমি তো সৌভাগ্যবান দক্ষিণপন্থীদের অন্তর্ভুক্ত (ফাসালা-মুল লাকা মিন আসহা-বিল ইয়ামীন - fa-salāmul laka min aṣḥābi l-yamīn)!’",
    en: "Then there is greeting of peace: 'Peace be unto you, for you are among the Companions of the Right (fa-salāmul laka min aṣḥābi l-yamīn)!'",
    lexicon: "فَسَلَامٌ لَّكَ مِنْ أَصْحَابِ الْيَمِينِ: complete safety and reciprocal peace among the companions of honor.",
    core_bn: "তবে তার প্রতি বলা হবে, ‘তোমার জন্য শান্তি, তুমি ডানদিকের লোকদের একজন!’",
    core_en: "Then [the greeting] 'Peace for you' from the companions of the right."
  },
  92: {
    bn: "আর যদি সে সত্য অস্বীকারকারী ও বিপথগামীদের অন্তর্ভুক্ত হয় (ওয়া আম্মা- ইন কা-না মিনাল মুকাযযিবীনাদ্-দ্বা-ল্লীন - wa-ammā in kāna mina l-mukadhdhibīna ḍ-ḍāllīn),",
    en: "But if he is of those who denied the truth and wandered astray (wa-ammā in kāna mina l-mukadhdhibīna ḍ-ḍāllīn),",
    lexicon: "الْمُكَذِّبِينَ الضَّالِّينَ: deliberate rejecters who deviated from foundational truth into intellectual ruin.",
    core_bn: "আর যদি সে অস্বীকারকারী পথভ্রষ্টদের একজন হয়,",
    core_en: "But if he was of the deniers [who were] astray,"
  },
  93: {
    bn: "তবে তার অভ্যর্থনা হবে চরম ফুটন্ত পানি দিয়ে (ফানূযুলুম মিন হামীম - fa-nuzulum min ḥamīm),",
    en: "Then his reception shall be scalding boiling water (fa-nuzulum min ḥamīm),",
    lexicon: "فَنُزُلٌ مِّنْ حَمِيمٍ: a horrific banquet of searing, scalding fluid.",
    core_bn: "তবে তার আপ্যায়ন হবে ফুটন্ত উত্তপ্ত পানি দিয়ে,",
    core_en: "Then hospitality of scalding water,"
  },
  94: {
    bn: "এবং প্রজ্বলিত জাহান্নামের অগ্নিদহনে প্রবেশ (ওয়া তাসলিয়াতু জাহীম - wa-taṣliyatu jaḥīm)।",
    en: "And burning exposure within the raging blazing Inferno (wa-taṣliyatu jaḥīm).",
    lexicon: "وَتَصْلِيَةُ جَحِيمٍ: full thermodynamic exposure to the roaring blaze.",
    core_bn: "এবং জাহান্নামের আগুনে প্রবেশ।",
    core_en: "And burning in Hellfire."
  },
  95: {
    bn: "নিশ্চয়ই এই বার্তা এক অকাট্য, সুনিশ্চিত ও চিরন্তন সত্য (ইন্না হা-যা- লাহুওয়া হাক্বক্বুল ইয়াক্বীন - inna hādhā la-huwa ḥaqqu l-yaqīn)।",
    en: "Indeed, this is the absolute, verified, and incontrovertible truth (inna hādhā la-huwa ḥaqqu l-yaqīn).",
    lexicon: "إِنَّ هَٰذَا لَهُوَ حَقُّ الْيَقِينِ: the pinnacle of epistemological certainty verified beyond all doubt.",
    core_bn: "নিশ্চয়ই এ হলো পরম ধ্রুব সত্য।",
    core_en: "Indeed, this is the true certainty."
  },
  96: {
    bn: "অতএব তুমি তোমার মহান ও পরাক্রমশালী প্রতিপালকের পবিত্র নামের তাসবীহ ও মহিমা ঘোষণা করো (ফাসাব্বিহ বিসমি রাব্বিকাল ‘অালীম - fa-sabbiḥ bi-ismi rabbika l-‘aẓīm)!",
    en: "So glorify and exalt the magnificent Name of your Supreme Sustainer (fa-sabbiḥ bi-ismi rabbika l-‘aẓīm)!",
    lexicon: "فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ: dedicate perpetual praise and glorification unto your Supreme Lord.",
    core_bn: "অতএব তুমি তোমার মহান রবের নামের পবিত্রতা ঘোষণা করো।",
    core_en: "So glorify the name of your Lord, the Most Great."
  }
};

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
console.log(`Surah 56: successfully updated ${count} ayahs.`);

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/51.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  31: {
    bn: "ইবরাহীম বলল, ‘হে প্রেরিত মহাজাগতিক দূতগণ, আপনাদের মূল অভিযান ও দায়িত্ব কী (ফা-মা- খাত্ববুকুম আইয়ুহাল মুরসালূন - fa-mā khaṭbukum ayyuhā l-mursalūn)?’",
    en: "Abraham inquired: 'What then is your monumental operational assignment, O cosmic emissaries (fa-mā khaṭbukum ayyuhā l-mursalūn)?'",
    meta_bn: "Operational Inquiries: প্রেরিত ফেরেশতাদের দায়িত্ব ও মিশন অনুসন্ধান",
    meta_en: "Operational Inquiries: Abraham Inquiring About the Emissaries' Mission",
    lexicon: "مَا خَطْبُكُمْ: what is your grave and momentous assignment, O dispatched delegates?",
    core_bn: "ইবরাহীম বলল, ‘হে প্রেরিত দূতগণ, তোমাদের বিশেষ কাজটি কী?’",
    core_en: "Abraham said: 'What is your errand, O messengers?'"
  },
  32: {
    bn: "তারা বলল, ‘নিশ্চয়ই আমাদেরকে এক চরম পাপাচারী ও বিপর্যয় সৃষ্টিকারী জাতির বিরুদ্ধে পাঠানো হয়েছে (ইন্না- উরシルনা- ইলা- ক্বাওমিম মুজরিমীন - innā ursilnā ilā qawmim mujrimīn),",
    en: "They replied: 'Indeed, we have been dispatched against a population of chronic transgressors and systemic corrupters (innā ursilnā ilā qawmim mujrimīn),",
    meta_bn: "Judicial Mission: অপরাধী জাতির উপর শাস্তির মিশন",
    meta_en: "Judicial Mission: Dispatched Against an Incorrigible Population",
    lexicon: "قَوْمٍ مُّجْرِمِينَ: a hardened criminal collective addicted to corruption and systemic perversion.",
    core_bn: "তারা বলল, ‘আমাদের এক চরম অপরাধী জাতির উদ্দেশ্যে পাঠানো হয়েছে।’",
    core_en: "They said: 'We have been sent to a people who are criminals.'"
  },
  33: {
    bn: "যেন আমরা তাদের উপর নিক্ষেপ করি চরম উত্তাপে শক্ত পোড়ামাটির প্রস্তরখণ্ড (লিনুরসিলা ‘আলাইহিম হিজা-রাতাম মিন ত্বীন - li-nursila ‘alayhim ḥijāratam min ṭīn),",
    en: "To unleash upon them devastating projectiles of hardened, baked mineral clay (li-nursila ‘alayhim ḥijāratam min ṭīn),",
    meta_bn: "Kinetic Retribution: পোড়ামাটির অগ্নিগর্ভ পাথরের বর্ষণ",
    meta_en: "Kinetic Retribution: Raining Projectiles of Baked Clay",
    lexicon: "حِجَارَةً مِّن طِينٍ: petrified, pyroclastic stones of baked shale clay.",
    core_bn: "যাতে আমরা তাদের উপর শক্ত পোড়ামাটির পাথর নিক্ষেপ করতে পারি।",
    core_en: "That we may send down upon them stones of baked clay."
  },
  34: {
    bn: "যা তোমার প্রতিপালকের নিকট সীমালঙ্ঘনকারীদের জন্য সুস্পষ্টভাবে চিহ্নিত (মুসাউওয়ামাতান ‘ইনদা রাব্বিকা লিল-মুসরিফীন - musawwamatan ‘inda rabbika lil-musrifīn)।’",
    en: "Explicitly designated and calibrated in the presence of your Sustainer for the extreme transgressors (musawwamatan ‘inda rabbika lil-musrifīn).'",
    meta_bn: "Designated Projectiles: সীমালঙ্ঘনকারীদের জন্য চিহ্নিত আঘাত",
    meta_en: "Designated Projectiles: Individually Marked for Transgressors",
    lexicon: "مُّسَوَّمَةً: marked and calibrated with deterministic forensic precision.",
    core_bn: "যা তোমার প্রতিপালকের নিকট সীমালঙ্ঘনকারীদের জন্য বিশেষভাবে চিহ্নিত।",
    core_en: "Marked by your Lord for the transgressors who exceeded all bounds."
  },
  35: {
    bn: "অতঃপর সেখানে যেসব সত্যনিষ্ঠ মু’মিন বিদ্যমান ছিল, আমরা তাদেরকে সুরক্ষিত অবস্থায় বের করে নিয়ে এলাম (ফা-আখরাজনা- মান কা-না ফীহা- মিনাল মু'মিনীন - fa-akhrajnā man kāna fīhā mina l-mu'minīn),",
    en: "So We evacuated from within those dwellings whoever was among the conscious believers (fa-akhrajnā man kāna fīhā mina l-mu'minīn),",
    meta_bn: "Evacuation Protocol: ধ্বংসের পূর্বাহ্নে মুমিনদের নিরাপদ নিষ্কাশন",
    meta_en: "Evacuation Protocol: Rescuing the Believers Before Catastrophe",
    lexicon: "فَأَخْرَجْنَا: so We safely extracted and segregated the righteous nodes prior to cataclysm.",
    core_bn: "অতঃপর সেখানে থাকা মুমিনদের আমি নিরাপদ আশ্রয়ে বের করে আনলাম।",
    core_en: "So We brought out whoever was in the cities of the believers."
  },
  36: {
    bn: "কিন্তু সেখানে আনুগত্যশীল সমর্পিত একটিমাত্র পরিবার ছাড়া আর কাউকেই আমরা পাইনি (ফামা- ওয়াজাদনা- ফীহা- গাইরা বায়তিম মিনাল মুসলিমীন - fa-mā wajadnā fīhā ghayra baytim mina l-muslimīn)।",
    en: "Yet We found not therein except a single household of surrendered servants (fa-mā wajadnā fīhā ghayra baytim mina l-muslimīn).",
    meta_bn: "Solitary Integrity: একটিমাত্র সমর্পিত পরিবারের উপস্থিতি",
    meta_en: "Solitary Integrity: Only One Submissive Household Found",
    lexicon: "غَيْرَ بَيْتٍ مِّنَ الْمُسْلِمِينَ: not found except a solitary domestic dwelling of Muslims.",
    core_bn: "কিন্তু সেখানে অনুগত মুসলিমদের একটিমাত্র ঘর ছাড়া আর কাউকেই পাইনি।",
    core_en: "And We found not there except one house of Muslims."
  },
  37: {
    bn: "এবং যারা বেদনাদায়ক শাস্তিকে সমীহ ও ভয় করে, তাদের জন্য সেখানে একটি অকাট্য ঐতিহাসিক নিদর্শন আমরা রেখে দিলাম (ওয়া তারাকনা- ফীহা- আ-য়াতাল লিল্লাযীনা ইয়াখা-ফূনাল ‘আযা-বাল আলীম - wa-taraknā fīhā āyatal lilladhīna yakhāfūna l-‘adhāba l-alīm)।",
    en: "And We preserved therein an enduring historical sign for those who comprehend and fear the agonizing retribution (wa-taraknā fīhā āyatal lilladhīna yakhāfūna l-‘adhāba l-alīm).",
    meta_bn: "Enduring Archaeological Proof: শিক্ষণীয় সতর্কবার্তা ও ঐতিহাসিক স্মারক",
    meta_en: "Enduring Archaeological Proof: Preserving Historical Evidences of Retribution",
    lexicon: "وَتَرَكْنَا فِيهَا آيَةً: and We left behind geological and historical remnants as empirical lessons.",
    core_bn: "এবং সেখানে যন্ত্রণাদায়ক শাস্তিকে ভয়কারীদের জন্য আমি নিদর্শন রেখে দিয়েছি।",
    core_en: "And We left therein a sign for those who fear the painful punishment."
  },
  38: {
    bn: "এবং মূসার ঐতিহাসিক বিবরণেও রয়েছে শিক্ষণীয় প্রমাণ, যখন আমি তাকে স্পষ্ট অকাট্য প্রমাণসহ ফেরাউনের কাছে পাঠিয়েছিলাম (ওয়া ফী মূসা- ইয আরসালনা-হু ইলা- ফির‘আওনা বিসুলত্বা-নিম মুবীন - wa-fī mūsā idh arsalnāhu ilā fir‘awna bi-sulṭānim mubīn),",
    en: "And in the narrative of Moses is a clear empirical sign, when We deployed him unto Pharaoh armed with manifest authority and evident truth (wa-fī mūsā idh arsalnāhu ilā fir‘awna bi-sulṭānim mubīn),",
    meta_bn: "Empirical Mandate: মূসার প্রকাশ্য ও অকাট্য প্রমাণাদি",
    meta_en: "Empirical Mandate: Moses Sent with Clear Authority to Pharaoh",
    lexicon: "بِسُلْطَانٍ مُّبِينٍ: with undeniable empirical authority and evident logical proof.",
    core_bn: "এবং মূসার ঘটনাতেও নিদর্শন রয়েছে, যখন তাকে স্পষ্ট সনদসহ ফেরাউনের কাছে পাঠানো হয়েছিল।",
    core_en: "And in Moses, when We sent him to Pharaoh with clear authority."
  },
  39: {
    bn: "কিন্তু সে তার সামরিক ও রাজনৈতিক ক্ষমতার দম্ভে সত্য থেকে মুখ ফিরিয়ে নিল এবং উদ্ধত হয়ে বলল, ‘এ লোকটি একজন জাদুকর অথবা উন্মাদ’ (ফাতাওয়াল্লা- বিরুকনিহী ওয়া ক্বা-লা সা-হিরুন আও মাজনূন - fa-tawallā bi-rukrihī wa-qāla sāḥirun aw majnūn)! ",
    en: "Yet Pharaoh turned away relying upon his military and political power-structure, sneering: 'He is either a sorcerer or an irrational fanatic!' (fa-tawallā bi-rukrihī wa-qāla sāḥirun aw majnūn)!",
    meta_bn: "Arrogance of Tyranny: ক্ষমতার মোহে সত্যের বিরুদ্ধাচারণ ও মিথ্যা অপবাদ",
    meta_en: "Arrogance of Tyranny: Pharaoh's Defiance Relying on State Power",
    lexicon: "فَتَوَلَّىٰ بِرُكْنِهِ: he turned away stubbornly along with his military pillars and cohorts.",
    core_bn: "কিন্তু সে তার ক্ষমতার অহংকারে মুখ ফিরিয়ে বলল, ‘সে এক যাদুকর অথবা পাগল।’",
    core_en: "But he turned away with his supporters and said: 'A magician or a madman.'"
  },
  40: {
    bn: "পরিণতিতে আমি তাকে ও তার সৈন্যবাহিনীকে পাকড়াও করলাম এবং তাদেরকে অতল সাগরে নিমজ্জিত করলাম (ফা-আখাযনা-হু ওয়া জুনূদাহূ ফানাবাযনা-হুম ফিল ইয়াম্মি - fa-akhadhnāhu wa-junūdahū fa-nabadhnāhum fī l-yammi), আর সে নিজেই ছিল আত্মঘাতী তিরস্কারযোগ্য (ওয়া হুওয়া মুলীম - wa-huwa mulīm)।",
    en: "Consequently, We seized him and his imperial legions and cast them into the oceanic depths (fa-akhadhnāhu wa-junūdahū fa-nabadhnāhum fī l-yammi), while he was entirely blameworthy and condemned (wa-huwa mulīm).",
    meta_bn: "Oceanic Liquidation: ফেরাউন ও তার বাহিনীর সলিল সমাধি",
    meta_en: "Oceanic Liquidation: Drowning Pharaoh and His Armies in the Deep",
    lexicon: "فَنَبَذْنَاهُمْ فِي الْيَمِّ: so We hurled them discarded into the swirling deep sea.",
    core_bn: "অতঃপর আমি তাকে ও তার সৈন্যবাহিনীকে পাকড়াও করে সাগরে নিক্ষেপ করলাম; সে তো নিন্দিত কাজই করেছিল।",
    core_en: "So We took him and his forces and cast them into the sea, while he was blameworthy."
  },
  41: {
    bn: "এবং ‘আদ জাতির বিবরণেও রয়েছে অকাট্য প্রমাণ, যখন আমি তাদের উপর পাঠিয়েছিলাম ধ্বংসাত্মক ও শুষ্ক প্রাণঘাতী বায়ুঝড় (ওয়া ফী ‘আ-দিন ইয আরসালনা- ‘আলাইহিমুর-রীহাল ‘আক্বীম - wa-fī ‘ādin idh arsalnā ‘alayhimu r-rīḥa l-‘aqīm),",
    en: "And in the historical ruin of 'Aad is an enduring lesson, when We unleashed upon them the devastating, barren gale-force wind (wa-fī ‘ādin idh arsalnā ‘alayhimu r-rīḥa l-‘aqīm),",
    meta_bn: "Barren Gale: আদ জাতির উপর কল্যাণহীন ও ধ্বংসাত্মক ঝড়ের আঘাত",
    meta_en: "Barren Gale: Unleashing the Devastating Wind on 'Aad",
    lexicon: "الرِّيحَ الْعَقِيمَ: the barren wind, bearing zero reproductive rain, carrying only absolute kinetic annihilation.",
    core_bn: "এবং ‘আদ জাতির ইতিহাসেও নিদর্শন আছে, যখন তাদের উপর পাঠিয়েছিলাম কল্যাণহীন প্রবল ধ্বংসকারী ঝড়।",
    core_en: "And in 'Aad, when We sent against them the barren wind."
  },
  42: {
    bn: "তা যা কিছুর উপর দিয়েই বয়ে গিয়েছিল তাকে জীর্ণ-শীর্ণ চূর্ণবিচূর্ণ ধূলিকণায় পরিণত না করে ছাড়েনি (মা- তাযারু মিন শাই'ইন আতাত ‘আলাইহি ইল্লা- জা‘আলাতহু কার-রামীম - mā tadharu min shay'in atat ‘alayhi illā ja‘alathu kar-ramīm)।",
    en: "It left nothing of whatever it traversed without disintegrating it into pulverized dust and crumbling ruin (mā tadharu min shay'in atat ‘alayhi illā ja‘alathu kar-ramīm).",
    meta_bn: "Absolute Disintegration: সবকিছুকে ভস্ম ও কঙ্কালে পরিণত করার ক্ষমতা",
    meta_en: "Absolute Disintegration: Reducing Material Structures to Dust",
    lexicon: "كَالرَّمِيمِ: like decayed, rotted, pulverized skeletal fragments.",
    core_bn: "তা যা কিছুর উপর দিয়ে বয়ে গেল, তাকে চূর্ণ-বিচূর্ণ ও জীর্ণ বস্তু ছাড়া আর কিছুই রাখল না।",
    core_en: "It spared nothing it came upon, but made it like decayed bones."
  },
  43: {
    bn: "এবং সামূদ জাতির ইতিহাসেও রয়েছে নিদর্শন, যখন তাদেরকে বলা হয়েছিল, ‘তোমরা একটি নির্দিষ্ট সময় পর্যন্ত পার্থিব জীবনে সুযোগ ভোগ করে নাও’ (ওয়া ফী ছামূদা ইয ক্বীলা লাহুম তামাকত্তা‘ঊ হাত্তা- হীন - wa-fī thamūda idh qīla lahum tamatta‘ū ḥattā ḥīn),",
    en: "And in the nation of Thamud is a profound warning, when it was proclaimed to them: 'Enjoy your transient worldly existence for an appointed interval' (wa-fī thamūda idh qīla lahum tamatta‘ū ḥattā ḥīn),",
    meta_bn: "Designated Respite: সামূদ জাতির জন্য দেওয়া নির্দিষ্ট সময়সীমা",
    meta_en: "Designated Respite: Limited Interval Granted to Thamud",
    lexicon: "تَمَتَّعُوا حَتَّىٰ حِينٍ: enjoy your temporal sustenance until the fixed expiration time.",
    core_bn: "এবং সামূদ জাতির ইতিহাসেও নিদর্শন রয়েছে, যখন তাদের বলা হয়েছিল, ‘তোমরা নির্দিষ্ট সময় পর্যন্ত ভোগ করে নাও।’",
    core_en: "And in Thamud, when it was said to them: 'Enjoy yourselves for a time.'"
  },
  44: {
    bn: "কিন্তু তারা অহংকারে তাদের প্রতিপালকের বিধানকে লঙ্ঘন করল; ফলে তাদের চোখের সামনেই প্রচণ্ড বজ্রাঘাত ও মহাজাগতিক ধ্বংসধ্বনি তাদেরকে পাকড়াও করল (ফা‘আতাও ‘আন আমরি রাব্বিহিম ফা-আখাযাতহুমুস-সা-‘ইক্বাতু ওয়া হুম ইয়ানযুরূন - fa-‘ataw ‘an amri rabbihim fa-akhadhat-humu ṣ-ṣā‘iqatu wa-hum yanẓurūn)।",
    en: "Yet they insolently defied the cosmic mandate of their Sustainer; consequently, a cataclysmic acoustic blast and thunderbolt seized them while they were looking on in horror (fa-‘ataw ‘an amri rabbihim fa-akhadhat-humu ṣ-ṣā‘iqatu wa-hum yanẓurūn).",
    meta_bn: "Cataclysmic Shockwave: অহংকারের কারণে বজ্রাঘাত ও আকস্মিক ধ্বংস",
    meta_en: "Cataclysmic Shockwave: Seized by the Acoustic Bolt and Shockwave",
    lexicon: "فَأَخَذَتْهُمُ الصَّاعِقَةُ: so the deafening shockwave and destructive lightning seized them abruptly.",
    core_bn: "কিন্তু তারা তাদের রবের আদেশ লঙ্ঘন করল; অতঃপর তাদের চোখের সামনেই এক প্রচণ্ড বজ্রপাত তাদের পাকড়াও করল।",
    core_en: "But they insolently rebelled against the command of their Lord, so the thunderbolt struck them."
  },
  45: {
    bn: "অতঃপর তারা উঠে দাঁড়াতেও সক্ষম হলো না এবং নিজেদের রক্ষা করার মতো কোনো শক্তিও তাদের ছিল না (ফামাসতাত্বা-‘ঊ মিন ক্বিয়া-মিওঁ ওয়া মা- কা-নূ মুনতাসিরীন - fa-mastatā‘ū min qiyāmiw wa-mā kānū muntaṣirīn)।",
    en: "Whereupon they could neither rise to their feet nor summon any capacity to defend themselves (fa-mastatā‘ū min qiyāmiw wa-mā kānū muntaṣirīn).",
    meta_bn: "Total Helplessness: দাঁড়িয়ে থাকার বা আত্মরক্ষার অসামর্থ্য",
    meta_en: "Total Helplessness: Paralyzed from Recovery or Self-Defense",
    lexicon: "فَمَا اسْتَطَاعُوا مِن قِيَامٍ: they could not muster the physiological strength to rise up or flee.",
    core_bn: "ফলে তারা উঠে দাঁড়াতেও পারল না এবং নিজেদের সাহায্য করতেও সমর্থ হলো না।",
    core_en: "And they were unable to stand up, nor could they defend themselves."
  },
  46: {
    bn: "এবং এর পূর্বে আমি নূহের জাতিকে নিশ্চিহ্ন করেছিলাম; নিশ্চয়ই তারা ছিল চূড়ান্ত সত্যত্যাগী ও পাপাচারী জাতি (ওয়া ক্বাওমা নূরহিম মিন ক্বাবলু ইন্নাহুম কা-নূ ক্বাওমান ফা-সিক্বীন - wa-qawma nūḥim min qablu innahum kānū qawman fāsiqīn)।",
    en: "And prior to them, We eradicated the people of Noah; indeed, they were a chronically defiant and corrupt collective (wa-qawma nūḥim min qablu innahum kānū qawman fāsiqīn).",
    meta_bn: "Ancient Precedents: নূহের অবাধ্য ও ফাসেক জাতির ধ্বংস",
    meta_en: "Ancient Precedents: Annihilation of Noah's Defiant Collective",
    lexicon: "قَوْمًا فَاسِقِينَ: an incorrigibly corrupt, transgressive, and morally bankrupt population.",
    core_bn: "আর ইতোপূর্বে ধ্বংস করেছিলাম নূহের জাতিকে; তারা তো ছিল চরম সত্যত্যাগী অবাধ্য লোক।",
    core_en: "And the people of Noah before; indeed, they were a rebellious people."
  },
  47: {
    bn: "আর এই মহাবিশ্ব—আমরা তাকে সুদৃঢ় মহাশক্তি ও নিখুঁত মহাজাগতিক প্রকৌশলে নির্মাণ করেছি (ওয়াস-সামা-আ বানায়না-হা- বি-আইদিওঁ - was-samā'a banaynāhā bi-aydin), এবং নিশ্চয়ই আমরা তাকে অবিরাম সম্প্রসারিত করে চলেছি (ওয়া ইন্না- লামূসি‘ঊন - wa-innā la-mūsi‘ūn)!",
    en: "And the vast cosmos—We constructed it with boundless power and sublime engineering (was-samā'a banaynāhā bi-aydin), and indeed, We are steadily and continuously expanding its cosmic fabric (wa-innā la-mūsi‘ūn)!",
    meta_bn: "Cosmic Metric Expansion: মহাশূন্যের বিস্তার ও বিশ্বব্রহ্মাণ্ডের অবিরাম প্রসারণ",
    meta_en: "Cosmic Metric Expansion: The Continuous Expansion of the Universe",
    lexicon: "وَإِنَّا لَمُوسِعُونَ: and verily We are steadily expanding the fabric of space-time continuously.",
    core_bn: "আমি নিজ শক্তিবলে আকাশ নির্মাণ করেছি এবং আমিই একে নিরন্তর সম্প্রসারিত করে চলেছি।",
    core_en: "And the heaven We constructed with strength, and indeed, We are its expander."
  },
  48: {
    bn: "আর এই পৃথিবীকে আমরা প্রাণমণ্ডলীর জন্য উপযুক্ত সমতল শয্যা হিসেবে প্রসারিত করেছি (ওয়াল-আরদ্বা ফারাসনা-হা- - wal-arḍa farashnāhā); অতএব আমরা কতই না নিখুঁত ও চমৎকার আয়োজনকারী (ফানি‘মাল মা-হিদূন - fa-ni‘ma l-māhidūn)! ",
    en: "And the terrestrial earth We prepared and contoured as a hospitable cradle for biological life (wal-arḍa farashnāhā); and how exquisitely optimal are We as the ultimate arranger (fa-ni‘ma l-māhidūn)!",
    meta_bn: "Geospheric Preparation: জীবমণ্ডলের জন্য পৃথিবীর নিখুঁত বিন্যাস ও প্রসারণ",
    meta_en: "Geospheric Preparation: The Earth as a Finely Contoured Cradle",
    lexicon: "فَنِعْمَ الْمَاهِدُونَ: how magnificent and optimal are We as providers and preparers of the habitable cradle.",
    core_bn: "এবং আমি পৃথিবীকে বিছিয়ে দিয়েছি; আর কতই না সুন্দর ও নিপুণ প্রস্তুতকারী আমি!",
    core_en: "And the earth We have spread out, and how excellent a preparer are We!"
  },
  49: {
    bn: "এবং মহাবিশ্বের প্রতিটি বস্তুই আমি সৃষ্টি করেছি বিপরীতধর্মী যুগল ও জোড়ায় জোড়ায় (ওয়া মিন কুল্লি শাই'ইন খালাক্বনা- যাওজায়নি - wa-min kulli shay'in khalaqnā zawjayn), যাতে তোমরা শিক্ষা নাও ও অনুধাবন করো (লা‘আল্লাকুম তাযাক্কারূন - la‘allakum tadhakkarūn)।",
    en: "And of everything in creation We engineered complementary binary pairs and dual polarities (wa-min kulli shay'in khalaqnā zawjayn), so that you may reflect upon universal systemic design (la‘allakum tadhakkarūn).",
    meta_bn: "Universal Binary Pairing: মহাবিশ্বের সকল কিছুর জোড়ায় জোড়ায় সৃষ্টি",
    meta_en: "Universal Binary Pairing: Complementary Dualities Throughout Creation",
    lexicon: "خَلَقْنَا زَوْجَيْنِ: We brought forth two complementary partners, polarities, and opposite pairs.",
    core_bn: "এবং আমি সব কিছুর মধ্য থেকে জোড়ায় জোড়ায় সৃষ্টি করেছি, যাতে তোমরা গভীরভাবে অনুধাবন করো।",
    core_en: "And of all things We created two mates, perhaps you will remember."
  },
  50: {
    bn: "অতএব তোমরা অবিলম্বে পরম সত্তা আল্লাহর দিকে ধাবিত হও (ফাফিররূ- ইলাল্লা-হি - fa-firrū ilallāh); নিশ্চয়ই আমি তাঁর পক্ষ থেকে তোমাদের জন্য সুস্পষ্ট সতর্ককারী (ইন্নী লাকুম মিনহু নাযীরুম মুবীন - innī lakum minhu nadhīrum mubīn)।",
    en: "Therefore, turn with urgency unto the Supreme Source Allah (fa-firrū ilallāh); indeed, I am an articulate and clear warner dispatched from Him unto you (innī lakum minhu nadhīrum mubīn).",
    meta_bn: "Refuge in the Source: সকল ভ্রান্তি পরিহার করে আল্লাহর পানে দ্রুত প্রত্যাবর্তন",
    meta_en: "Refuge in the Source: Fleeing from Destruction to the Divine Core",
    lexicon: "فَفِرُّوا إِلَى اللَّهِ: so take flight from chaos, ignorance, and entropy unto the Supreme Creator.",
    core_bn: "অতএব তোমরা আল্লাহর দিকে ধাবিত হও; নিশ্চয়ই আমি তাঁর পক্ষ থেকে তোমাদের জন্য এক প্রকাশ্য সতর্ককারী।",
    core_en: "So flee to Allah. Indeed, I am to you from Him a clear warner."
  },
  51: {
    bn: "এবং তোমরা আল্লাহর সাথে কোনো মনগড়া উপাস্য বা প্রতিদ্বন্দ্বী শক্তি স্থাপন করো না (ওয়া লা- তাজ‘আলূ মা‘আল্লা-হি ইলা-হান আ-খার - wa-lā taj‘alū ma‘allāhi ilāhan ākhar); নিশ্চয়ই আমি তাঁর পক্ষ থেকে তোমাদের জন্য এক সুস্পষ্ট সতর্ককারী (ইন্নী লাকুম মিনহু নাযীরুম মুবীন - innī lakum minhu nadhīrum mubīn)।",
    en: "And do not set up any fictitious deities alongside Allah (wa-lā taj‘alū ma‘allāhi ilāhan ākhar); indeed, I am an articulate warner sent from Him unto you (innī lakum minhu nadhīrum mubīn).",
    meta_bn: "Pure Monotheism: শিরকমুক্ত সার্বভৌম একত্ববাদের আহ্বান",
    meta_en: "Pure Monotheism: Rejecting All Artificial Counter-Powers",
    lexicon: "لَا تَجْعَلُوا مَعَ اللَّهِ إِلَٰهًا آخَرَ: establish no alternative authority or partner with the Supreme Sovereign.",
    core_bn: "এবং আল্লাহর সাথে অন্য কোনো ইলাহ স্থির করো না; নিশ্চয়ই আমি তাঁর পক্ষ হতে এক সুস্পষ্ট সতর্ককারী।",
    core_en: "And do not make with Allah another deity. Indeed, I am to you from Him a clear warner."
  },
  52: {
    bn: "এভাবেই, তাদের পূর্বে যখনই কোনো বার্তাবাহক সত্যের বাণী নিয়ে উপস্থিত হয়েছেন, তখনই উদ্ধতরা বলেছে, ‘সে একজন জাদুকর কিংবা উন্মাদ’ (কাযা-লিকা মা- আতাল্লাযীনা মিন ক্বাবলিহিম মির-রাসূলিন ইল্লা- ক্বা-লূ সা-হিরুন আও মাজনূন - kadhālika mā ata lladhīna min qablihim mir-rasūlin illā qālū sāḥirun aw majnūn)।",
    en: "Similarly, there never came any messenger to those before them except that the arrogant retorted: 'He is either a sorcerer or mentally afflicted' (kadhālika mā ata lladhīna min qablihim mir-rasūlin illā qālū sāḥirun aw majnūn).",
    meta_bn: "Historical Psychological Denial: সত্যের বার্তাবাহকদের প্রতি চিরাচরিত অন্ধ অপবাদ",
    meta_en: "Historical Psychological Denial: Universal Reactionary Derision Against Messengers",
    lexicon: "سَاحِرٌ أَوْ مَجْنُونٌ: dismissed as a charlatan or cognitive misfit out of inability to refute.",
    core_bn: "এভাবেই তাদের পূর্ববর্তীদের নিকট যখনই কোনো রাসুল এসেছে, তারা বলেছে, ‘সে তো যাদুকর বা উন্মাদ!’",
    core_en: "Likewise, no messenger came to those before them except they said: 'A magician or a madman.'"
  },
  53: {
    bn: "তারা কি বংশপরম্পরায় একে অপরকে এই ভ্রান্ত আচরণেরই উপদেশ দিয়ে গেছে (আতাওয়া-সাও বিহ - atawāṣaw bih)? বরং তারা নিজেরাই সীমা অতিক্রমকারী এক অবাধ্য জাতি (বাল হুম ক্বাওমুন ত্বা-গূন - bal hum qawmun ṭāghūn)।",
    en: "Did they bequeath this deceptive defiance across generations (atawāṣaw bih)? Rather, they are themselves a chronically rebellious and transgressing collective (bal hum qawmun ṭāghūn).",
    meta_bn: "Inter-Generational Rebellion: বংশপরম্পরায় অবাধ্যতার মানসিকতা",
    meta_en: "Inter-Generational Rebellion: Inherent Transgression Fueling Historical Repetition",
    lexicon: "قَوْمٌ طَاغُونَ: a people completely unbounded in arrogance and lawless defiance.",
    core_bn: "তারা কি একে অপরকে এরই উপদেশ দিয়ে গেছে? বরং তারা তো এক চরম সীমালঙ্ঘনকারী সম্প্রদায়।",
    core_en: "Did they suggest it, one to another? Rather, they are a transgressing people."
  },
  54: {
    bn: "অতএব তুমি তাদের ঔদ্ধত্য থেকে আত্মমর্যাদার সাথে মুখ ফিরিয়ে নাও (ফাতাওয়াল্লা ‘আনহুম - fa-tawalla ‘anhum); এর জন্য তুমি কোনোভাবেই তিরস্কৃত হবে না (ফামা- আনতা বিমালূম - fa-mā anta bi-malūm)।",
    en: "Therefore, turn away from them with dignified disengagement (fa-tawalla ‘anhum); you incur no blame whatsoever for their obstinacy (fa-mā anta bi-malūm).",
    meta_bn: "Dignified Disengagement: অবাধ্যদের বিরুদ্ধাচরণ উপেক্ষা করে নিজের অবস্থানে অবিচল থাকা",
    meta_en: "Dignified Disengagement: Freedom from Blame Through Measured Detachment",
    lexicon: "فَمَا أَنتَ بِمَلُومٍ: you bear no fault, liability, or condemnation for their calculated refusal.",
    core_bn: "কাজেই তুমি তাদের উপেক্ষা করো; এর জন্য তুমি মোটেই তিরস্কৃত হবে না।",
    core_en: "So leave them, for you are not to be blamed."
  },
  55: {
    bn: "এবং তুমি সত্যের স্মরণ ও উপদেশ প্রদান অব্যাহত রাখো (ওয়া যাক্কির - wa-dhakkir); কারণ সত্যের এই উপদেশ ও স্মরণ বিবেকবান বিশ্বাসীদের জন্য অত্যন্ত কল্যাণকর (ফা-ইন্নায-যিকরা- তানফা‘উল মু'মিনীন - fa-inna dh-dhikrā tanfa‘u l-mu'minīn)।",
    en: "And continue to deliver the foundational reminder (wa-dhakkir); for indeed, the reminder profoundly benefits the conscious believers (fa-inna dh-dhikrā tanfa‘u l-mu'minīn).",
    meta_bn: "Continuous Reminder: সত্যের সার্বক্ষণিক স্মরণ ও মুমিনদের অন্তরে এর সুফল",
    meta_en: "Continuous Reminder: The Productive Efficacy of Truth on Believers",
    lexicon: "وَذَكِّرْ: persistently illuminate cognitive awareness and deliver the revelation.",
    core_bn: "এবং উপদেশ দিতে থাকো; কেননা উপদেশ মুমিনদের প্রভূত উপকার করে।",
    core_en: "And remind, for indeed, the reminder benefits the believers."
  },
  56: {
    bn: "এবং আমি অদৃশ্য উচ্চ-শক্তির জিন ও সচেতন মানবজাতিকে কেবল এ জন্যই সৃষ্টি করেছি যেন তারা একাগ্রচিত্তে আমারই সার্বজনীন অনুশাসন ও ইবাদত পালন করে (ওয়া মা- খালাক্বতুল জিন্না ওয়াল-ইনসা ইল্লা- লিইয়া‘বুদূন - wa-mā khalaqtu l-jinna wal-insa illā li-ya‘budūn)।",
    en: "And I did not create subtle high-energy beings (Jinn) and conscious human observers (Ins) except that they align in servitude and voluntary devotion unto Me (wa-mā khalaqtu l-jinna wal-insa illā li-ya‘budūn).",
    meta_bn: "Teleological Purpose of Consciousness: জিন ও মানব সৃষ্টির একমাত্র উদ্দেশ্য আল্লাহর ইবাদত",
    meta_en: "Teleological Purpose of Consciousness: Creation Grounded in Divine Alignment",
    lexicon: "لِيَعْبُدُونِ: strictly to yield systemic obedience, worship, and conscious alignment to My universal reality.",
    core_bn: "আমি জিন এবং মানুষকে একমাত্র আমারই ‘ইবাদাত করার উদ্দেশ্য ছাড়া অন্য কোনো কারণে সৃষ্টি করিনি।",
    core_en: "And I did not create the jinn and mankind except to worship Me."
  },
  57: {
    bn: "আমি তাদের কাছে কোনো জীবিকা দাবি করি না (মা- উরীদু মিনহুম মির-রিযক্বি - mā urīdu minhum mir-rizq), এবং তারা আমাকে আহার করাবে এমন চাহিদাও আমার নেই (ওয়া মা- উরীদু আইঁ ইউত্ব‘ইমূন - wa-mā urīdu ay yuṭ‘imūn)।",
    en: "I seek no sustenance or material provision from them (mā urīdu minhum mir-rizq), nor do I require that they feed Me (wa-mā urīdu ay yuṭ‘imūn).",
    meta_bn: "Absolute Self-Sufficiency: সৃষ্টির কোনো খাদ্যের মুখাপেক্ষিতা থেকে মহান রবের পবিত্রতা",
    meta_en: "Absolute Self-Sufficiency: Freedom from Any External Need or Provision",
    lexicon: "مَا أُرِيدُ مِنْهُم مِّن رِّزْقٍ: I depend on zero resources, inputs, or calories from any created node.",
    core_bn: "আমি তাদের কাছে কোনো রিযিক চাই না এবং এও চাই না যে তারা আমাকে আহার করাবে।",
    core_en: "I do not want from them any provision, nor do I want them to feed Me."
  },
  58: {
    bn: "নিশ্চয়ই আল্লাহ নিজেই হলেন পরম রিজিকদাতা (ইন্নাল্লা-হা হুওয়ার-রাযযা-ক্বু - innallāha huwa r-razzāq), অসীম মহাশক্তিধর ও চিরন্তন অটল সত্তা (যুল-ক্বুওয়াতিল মাতীন - dhu l-quwwati l-matīn)।",
    en: "Indeed, Allah alone is the Absolute Sustenance-Provider (innallāha huwa r-razzāq), Possessor of Supreme Unshakeable Might and Invariant Strength (dhu l-quwwati l-matīn).",
    meta_bn: "Absolute Sovereignty: মহিমান্বিত রাযযাক ও অটল মহাশক্তিধর আল্লাহর সত্তা",
    meta_en: "Absolute Sovereignty: The Sustainer, Possessor of Firm and Invariant Might",
    lexicon: "ذُو الْقُوَّةِ الْمَتِينُ: the Possessor of absolute force and structurally indestructible, unshakeable power.",
    core_bn: "নিশ্চয়ই আল্লাহই তো মহাসমর্থ রিযিকদাতা, পরাক্রমশালী, সুদৃঢ় শক্তির অধিকারী।",
    core_en: "Indeed, it is Allah who is the Continual Provider, the Firm Possessor of Strength."
  },
  59: {
    bn: "নিশ্চয়ই যারা অবিচার ও সিস্টেমিক জুলুম করেছে, তাদের জন্য রয়েছে পূর্ববর্তী সমমনা পাপাচারীদের অনুরূপ শাস্তির অনিবার্য অংশ (ফা-ইন্না লিল্লাযীনা যালামূ যানূবাম মিছলা যানূবি আসহা-বিহিম - fa-inna lilladhīna ẓalamū dhanūbam mithla dhanūbi aṣḥābihim); কাজেই তারা যেন তা ত্বরান্বিত করার জন্য ব্যতিব্যস্ত না হয় (ফালা- ইয়াস্তা‘জিলূন - fa-lā yasta‘jilūn)।",
    en: "Indeed, for those who commit systemic injustice and oppression is an allotted share of retribution equivalent to that of their predecessors (fa-inna lilladhīna ẓalamū dhanūbam mithla dhanūbi aṣḥābihim); so let them not impatiently urge Me to expedite it (fa-lā yasta‘jilūn).",
    meta_bn: "Forensic Parity: পূর্বসূরীদের মতোই অবিচারকারীদের জন্য প্রাপ্য শাস্তির সমতা",
    meta_en: "Forensic Parity: Equivalent Retribution for Oppressors Across History",
    lexicon: "ذَنُوبًا: a measured, proportional bucket of retribution mirroring ancient precedents.",
    core_bn: "সুতরাং যারা সীমালঙ্ঘন করেছে তাদের জন্য রয়েছে পূর্ববর্তীদের মতো শাস্তির প্রাপ্য অংশ; কাজেই তারা যেন দ্রুত শাস্তি না চায়।",
    core_en: "And indeed, for those who have wronged is a portion like the portion of their companions, so let them not ask Me to hasten."
  },
  60: {
    bn: "অতএব সত্য অস্বীকারকারী কাফিরদের জন্য চরম দুর্ভোগ ও ধ্বংস সেই প্রতিশ্রুত দিনে, যেদিনের ব্যাপারে তাদেরকে বারবার সতর্ক করা হয়েছিল (ফাওয়াইলুল লিল্লাযীনা কাফারূ মিওঁ ইয়াওমিহিমুল্লাযী ইউ‘আদূন - fa-waylul lilladhīna kafarū miw yawmihimu lladhī yū‘adūn)! ",
    en: "Woe then to those who willfully deny and suppress the truth, from that promised Day of theirs against which they were continually warned (fa-waylul lilladhīna kafarū miw yawmihimu lladhī yū‘adūn)!",
    meta_bn: "Ultimate Warning: সত্য প্রত্যাখ্যানকারীদের জন্য প্রতিশ্রুত দিবসের মহাধ্বংস",
    meta_en: "Ultimate Warning: Severe Ruin Awaiting the Deniers on the Day of Promise",
    lexicon: "فَوَيْلٌ لِّلَّذِينَ كَفَرُوا: utter destruction and tragedy for those who deliberately suppressed verified truth.",
    core_bn: "অতএব ধ্বংস সেই কাফিরদের জন্য তাদের প্রতিশ্রুত দিবসে, যেদিনের ভয় তাদের দেখানো হতো!",
    core_en: "And woe to those who have disbelieved from their Day which they are promised."
  }
};

let count = 0;
data.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.bn;
    a.modern_translation_en = u.en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon;
    a.core_meaning_bn = u.core_bn;
    a.core_meaning_en = u.core_en;
    if (!a.metadata) a.metadata = {};
    a.metadata.consistency_4_82 = true;
    a.metadata.theme = u.meta_en;
    a.metadata.lexicon_modern_notes = u.lexicon;
    a.metadata.core_meaning_bn = u.core_bn;
    a.metadata.core_meaning_en = u.core_en;
    count++;
  }
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 51 (Part 2: 31-60).`);

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/41.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  34: {
    bn: "আর ভালো ও মন্দ কখনোই সমতুল্য হতে পারে না (লা তাসতাবিল হাসানাতু ওয়ালাস সায়্যি'আহ - lā tastawī l-ḥasanatu wa-la s-sayyi'ah); তুমি মন্দকে প্রতিহত করো এমন উৎকৃষ্ট আচরণ দিয়ে যা সর্বোত্তম ও ভারসাম্যপূর্ণ (ইদফা' বিল্লাতী হিয়া আহসান - idfa' bi-llatī hiya aḥsan); ফলে লক্ষ্য করবে, তোমার এবং যার মাঝে চরম শত্রুতা ছিল, সে যেন এক পরম আন্তরিক ও বিশ্বস্ত বন্ধুতে রূপান্তরিত হয়ে গেছে (কা-আন্নাহূ ওয়ালিয়্যুন হামীম - ka-annahū waliyyun ḥamīm)।",
    en: "And good and evil are never equivalent. Repel negativity and malice with that behavioral response which is optimal and morally superior; whereupon behold, the one between whom and you was entrenched hostility will transform as though he were an intimate, devoted ally.",
    core_bn: "উত্তম আচরণ দ্বারা মন্দকে প্রতিহত করা এবং শত্রুর রূপান্তর",
    core_en: "Kinetic transformation of social hostility: repelling negativity with optimal benevolence converts adversaries into loyal allies",
    meta_bn: "প্রতিশোধের চক্র কেবল সহিংসতা বাড়ায়; ক্ষমার মহত্ত্ব ও ইতিবাচক মনস্তাত্ত্বিক আচরণ শত্রুর হৃদয়েও অপরাধবোধ তৈরি করে তাকে পরম বন্ধুতে পরিণত করতে পারে।",
    meta_en: "Psychological de-escalation: responding with asymmetric moral excellence disrupts negative feedback loops, neutralizing conflict matrices.",
    lexicon: "لَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ: good and evil are not equal; ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ: repel with that which is best; وَلِيٌّ حَمِيمٌ (waliyyun ḥamīm): an intimate friend/ally."
  },
  35: {
    bn: "আর এই মহৎ চরিত্রের স্তরে কেবল তারাই পৌঁছাতে সক্ষম হয় যারা পরম ধৈর্য ও আত্মসংযম প্রদর্শন করে (ইল্লাল্লাযীনা সাবারূ - illā lladhīna ṣabarū), এবং এর অধিকারী কেবল তারাই হতে পারে যারা অপরিসীম সৌভাগ্য ও প্রজ্ঞার অধিকারী (যূ হায্জ্বিন 'আজ়ীম - dhū ḥaẓẓin 'aẓīm)।",
    en: "Yet none can attain this elevated psychological mastery except those who exercise disciplined resilience, and none attains it except the possessor of immense existential good fortune.",
    core_bn: "ধৈর্য ও পরম সৌভাগ্যের মাধ্যমে মহৎ গুণের অর্জন",
    core_en: "Emotional self-regulation and disciplined resilience required to master asymmetric benevolence, marking supreme existential achievement",
    meta_bn: "আঘাতের মুখে শান্ত থেকে ভালোবাসা দিয়ে জয় করা সাধারণ মনের কাজ নয়; এর জন্য প্রয়োজন প্রচণ্ড মানসিক পরিপক্বতা ও আত্মসংযম।",
    meta_en: "High-order emotional intelligence and impulse suppression (Sabr) are mathematically indispensable to absorb social entropy constructively.",
    lexicon: "إِلَّا الَّذِينَ صَبَرُوا: except those who are patient; ذُو حَظٍّ عَظِيمٍ (dhū ḥaẓẓin 'aẓīm): possessor of great fortune/share."
  },
  38: {
    bn: "অতঃপর তারা যদি উদ্ধত অহংকার প্রদর্শন করে তবে জেনে রাখুক, তোমার প্রতিপালকের সান্নিধ্যে যারা রয়েছে তারা দিন-রাত তাঁর মহাজাগতিক পবিত্রতা ও মহিমা ঘোষণা করছে, এবং তারা কখনোই বিন্দুমাত্র ক্লান্তি বা অবসাদবোধ করে না (ওয়া হুম লা ইয়াস'আমূন - wa-hum lā yas'amūn)।",
    en: "Yet if they persist in haughty arrogance, then those in the transcendent presence of your Sustainer glorify His cosmic perfection day and night, and they never experience exhaustion or fatigue.",
    core_bn: "ফেরেশতাদের সার্বক্ষণিক অহংকারহীন মহিমাকীর্তন",
    core_en: "Continuous, non-fatiguing cosmic glorification by angelic entities transcending mortal arrogance",
    meta_bn: "মানুষের অহংকার স্রষ্টার সাম্রাজ্যে কোনো শূন্যতা তৈরি করে না; সমগ্র মহাবিশ্ব অবিরাম তাঁর স্তুতি ও নিয়মে পরিচালিত হচ্ছে।",
    meta_en: "Cosmic thermodynamic processes operate continuously; human refusal to align creates zero deficit in the universal execution of order.",
    lexicon: "اسْتَكْبَرُوا: they were arrogant; يُسَبِّحُونَ لَهُ بِاللَّيْلِ وَالنَّهَارِ: they glorify Him by night and day; لَا يَسْأَمُونَ (lā yas'amūn): they do not weary/tire."
  },
  39: {
    bn: "এবং তাঁর প্রামাণ্য বৈজ্ঞানিক নিদর্শনাবলীর অন্যতম হলো এই যে, তুমি জমিনকে দেখতে পাও সম্পূর্ণ শুষ্ক, বিশীর্ণ ও সুপ্তাবস্থায় পড়ে রয়েছে (খাশিয়া'আতান - khāshi'atan); অতঃপর আমরা যখন তার ওপর বৃষ্টিধারা বর্ষণ করি, তখন তা সজীবতায় আন্দোলিত হয় (ইহতায্যাত - ihtazzat) এবং উদ্ভিদের অঙ্কুরোদগমে স্ফীত ও বিকশিত হয়ে ওঠে (ওয়া রাবাত - wa-rabat); নিশ্চয়ই যিনি এই মৃত মাটিকে পুনরুজ্জীবিত করেন, তিনি অবশ্যই মৃত মানুষদেরকেও পুনরুজ্জীবিত করবেন (লা-মুহইয়িল মাওতা - la-muḥyi l-mawtā); নিশ্চয়ই তিনি প্রতিটি বিষয়ের ওপর সর্বশক্তিমান ও পূর্ণ নিয়ন্ত্রণকারী।",
    en: "And among His empirical signs is that you observe the terrestrial earth dormant and desiccated; but when We pour down hydrological precipitation upon it, it stirs with cellular respiration and swells with botanical growth; surely He who revives this dead terrain will unequivocally resurrect the dead; indeed, He possesses absolute power over all physical phenomena.",
    core_bn: "বৃষ্টির মাধ্যমে শুষ্ক মাটির কম্পন, স্ফীতি ও পুনর্জন্মের জীববিজ্ঞান",
    core_en: "Hydrological soil reanimation: cellular respiration, imbibition, and volume expansion of desiccated soil proving biological resurrection capacity",
    meta_bn: "শুকনো মাটিতে পানি পড়লে আণুবীক্ষণিক স্তরে গ্যাসের বুদবুদ তৈরি হয়ে মাটির কণাগুলোর যে স্ফীতি ও আলোড়ন (ইহতাজ্জাত ওয়া রাবাত) ঘটে এবং সুপ্ত বীজ জেগে ওঠে—তা অবিকল জীববিজ্ঞানের পুনরুজ্জীবন প্রক্রিয়া।",
    meta_en: "Soil physics and micro-botany: hydration triggers colloidal clay expansion and microbial respiration (ihtazzat wa rabat), modeling thermodynamic reconstitution from inert matter.",
    lexicon: "خَاشِعَةً (khāshi'atan): dormant/withered/submissive; اهْتَزَّتْ (ihtazzat): stirred/vibrated; رَبَتْ (rabat): swelled/grew; لَمُحْيِي الْمَوْتَىٰ: surely Giver of life to the dead."
  },
  41: {
    bn: "নিশ্চয়ই যারা তাদের কাছে পরম উপদেশবাণী পৌঁছার পর তা হঠকারিতাবশত প্রত্যাখ্যান করে (কাফারূ বিয-যিকরি লাম্মা জা'আহুম - kafarū bi-dh-dhikri lammā jā'ahum); আর নিশ্চয়ই এ হলো এক অপরাজেয় ও মহাশক্তিশালী প্রামাণ্য গ্রন্থ (কিতাবুন 'আযীয - kitābun 'azīz),",
    en: "Indeed, those who enact deliberate denial of this scientific Reminder when it reaches them are not hidden; and surely, it is an unassailable, invincible Scripture,",
    core_bn: "অপরাজেয় মহাগ্রন্থের সত্যপ্রত্যাখ্যানের পরিণতি",
    core_en: "Denial of delivered empirical revelation, contrasting with the invincible, unassailable structural integrity of the Scripture",
    meta_bn: "কুরআন একটি 'আযীয' (অপরাজেয়) কিতাব; এর সত্যতা ও যুক্তি কোনো শতাব্দীর কোনো শক্তিই খণ্ডন করতে পারেনি এবং পারবে না।",
    meta_en: "Information security: the codex possesses structural inviolability (Kitabun 'Aziz), maintaining semantic integrity against adversarial corruption.",
    lexicon: "كَفَرُوا بِالذِّكْرِ: disbelieved in the reminder; لَكِتَابٌ عَزِيزٌ (kitābun 'azīz): surely an invincible/mighty Book."
  },
  43: {
    bn: "তোমাকে কেবল তা-ই বলা হচ্ছে যা ইতিপূর্বে তোমার পূর্ববর্তী সমস্ত সত্যের রাসূলগণকেও দ্ব্যর্থহীনভাবে বলা হয়েছিল; নিশ্চয়ই তোমার প্রতিপালক হলেন অফুরন্ত ক্ষমা ও ক্ষমার মহান অধিকারী (যূ মাগফিরাহ - dhū maghfirah), আবার তিনি চরম যন্ত্রণাদায়ক শাস্তিরও সুকঠোর বিধানদাতা (যূ 'ইক্বাবিন আলীম - dhū 'iqābin alīm)।",
    en: "Nothing is communicated unto you except what was already transmitted unto the messengers before you: indeed, your Sustainer is the Possessor of vast absolution, yet the Administrator of severe, painful retribution.",
    core_bn: "ঐতিহাসিক ঐশী বাণীর ধারাবাহিকতা এবং ক্ষমা ও শাস্তির সমন্বয়",
    core_en: "Historical continuity of prophetic core principles: harmonizing boundless systemic pardon with decisive retributive justice",
    meta_bn: "ইসলাম কোনো বিচ্ছিন্ন নতুন মতবাদ নয়; মানব ইতিহাসের সকল সত্য নবীর মূল বার্তা ছিল একই—স্রষ্টার ক্ষমা ও তাঁর অমোঘ বিধানের সতর্কবার্তা।",
    meta_en: "Constitutional invariant: prophetic telemetry delivers an identical moral equation across all epochs, balancing restorative grace with energetic feedback.",
    lexicon: "مَا يُقَالُ لَكَ: nothing is said to you; ذُو مَغْفِرَةٍ: Possessor of forgiveness; ذُو عِقَابٍ أَلِيمٍ: Possessor of painful retribution."
  },
  44: {
    bn: "আর আমরা যদি একে কোনো অনারবি বা দুর্বোধ্য ভাষায় রচিত কুরআন করতাম, তবে তারা অবশ্যই বলত: 'এর প্রতিটি আয়াত কেন বিস্তারিত বিশ্লেষণসহ সুস্পষ্ট করা হলো না? একি এক অদ্ভুত বৈপরীত্য—কিতাব অনারবি আর তার রাসূল আরবিভাষী (আ'আজামিয়্যুও ওয়া 'আরাবিয়্য - a'ajamiyyuw wa-'arabiyy)?' তুমি বলে দাও: 'এই কুরআন সত্যেVerified বিশ্বাসীদের জন্য এক সুস্পষ্ট জীবনপথের নির্দেশক (হুদা - hudā) এবং সর্বতোমুখী অন্তরের নিরাময়কারী (শিফা'উন - shifā'); কিন্তু যারা সত্যকে অস্বীকার করে তাদের কর্ণকুহরে রয়েছে গভীর বধিরতা এবং তাদের চোখে এটি চরম অন্ধকারতুল্য অন্ধত্ব; এদেরকেই যেন সুদূর এক অচেনা দূরপ্রান্ত থেকে আহ্বান করা হচ্ছে (ইউনাদাওনা মিম মাকানিম বা'ঈদ - yunādawna mim makānim ba'īd)।'",
    en: "And had We synthesized it as a foreign, non-Arabic Quran, they would have protested: 'Why are its verses not expounded in detail? What! A non-Arabic transmission and an Arab messenger?' Say: 'For those who attain verified faith, it is pure guidance and intellectual healing; but for those who deny, there is heavy acoustic occlusion in their ears and it remains total blindness upon their eyes; they are as if summoned from an immensely remote distance.'",
    core_bn: "আরবি কুরআনের স্পষ্টতা, বিশ্বাসীদের জন্য নিরাময় এবং অবিশ্বাসীদের দূরবর্তী বধিরতা",
    core_en: "Epistemological clarity of the native Arabic transmission serving as guidance and healing, contrasted with the remote cognitive blindness of deniers",
    meta_bn: "কুরআন তার মাতৃভাষার নিখুঁত অলঙ্কার ও স্পষ্টতায় অবতীর্ণ হয়েছে যাতে কোনো অজুহাত না থাকে; সত্যে বিশ্বাসীদের জন্য এটি মানসিক সুস্থতা ও নিরাময়।",
    meta_en: "Linguistic optimization: transmitting in the target vernacular maximizes signal-to-noise ratio; yet uncalibrated minds experience high transmission as distant unintelligible noise.",
    lexicon: "أَعْجَمِيٌّ وَعَرَبِيٌّ: a foreign tongue and an Arab; هُدًى وَشِفَاءٌ (hudan wa-shifā'): guidance and healing; مَّكَانٍ بَعِيدٍ: a distant place."
  },
  45: {
    bn: "আর আমরা অবশ্যই ইতিপূর্বে মূসাকে কিতাব প্রদান করেছিলাম, অতঃপর তাতেও মারাত্মক মতভেদ সৃষ্টি করা হয়েছিল (ফাখতুলিফা ফীহ - fakhtulifa fīh); আর যদি তোমার প্রতিপালকের পক্ষ থেকে পূর্বঘোষিত অবকাশের ফয়সালা না থাকত (কালিমাতুন সাবাক্বাত মির রাব্বিক - kalimatun sabaqat mir rabbik), তবে তাদের মাঝে অবিলম্বে চূড়ান্ত ফয়সালা কার্যকর হয়ে যেত; আর নিশ্চয়ই তারা এ বিষয়ে এক গভীর বিভ্রান্তিকর ও অস্বস্তিকর সন্দেহে নিমজ্জিত (লাফী শাক্কিম মিনহু মুরীব - la-fī shakkin minhu murīb)।",
    en: "And We certainly gave Moses the Scripture beforehand, but systemic disputes and schisms erupted concerning it; and had it not been for a prior decree already issued from your Sustainer, adjudication would have been terminated between them immediately; and indeed, they remain in paralyzing, disquieting skepticism regarding it.",
    core_bn: "মূসার কিতাবে অতীতের মতভেদ এবং পূর্বনির্ধারিত অবকাশ",
    core_en: "Historical precedent of sectarian fragmentation following the Mosaic revelation, preserved from immediate collapse solely by divine temporal latency",
    meta_bn: "মানুষ অতীতেও ধর্মগ্রন্থ নিয়ে দলাদলি ও মতবিরোধ করেছে; অবিলম্বে ধ্বংস না করে তাদের স্বাধীন চিন্তার সুযোগ দিয়ে পরীক্ষা সম্পন্ন করাই ঐশ্বরিক নিয়ম।",
    meta_en: "Historical divergence: sectarian fragmentation is a recurrent social pathology; divine temporal latency prevents premature systemic termination.",
    lexicon: "فَاخْتُلِفَ فِيهِ: so difference was made in it; كَلِمَةٌ سَبَقَتْ: a word that preceded; شَكٍّ مُّرِيبٍ (shakkin murīb): disquieting doubt."
  },
  46: {
    bn: "যে ব্যক্তি কোনো গঠনমূলক সৎকর্ম সম্পাদন করে, সে তা নিজের আত্মিক ও বাস্তব মঙ্গলের জন্যই করে (মান 'আমিলা সালিহান ফালিনাফসিহ - man 'amila ṣāliḥan fa-linafsih); আর যে ব্যক্তি কোনো অন্যায় বা পাপের চর্চা করে, তার ক্ষতিকর বিষময় ফল কেবল তার নিজের ওপরই বর্তায় (ওয়া মান আসা'আ ফা'আলাইহা - wa man asā'a fa-'alayhā); আর তোমার প্রতিপালক তাঁর দাসদের প্রতি কখনোই সামান্যতম অবিচারকারী নন (ওয়া মা রাব্বুকা বি-জ্বল্লামিল লিল-'আবীদ - wa mā rabbuka bi-ẓallāmil lil-'abīd)।",
    en: "Whoever executes constructive righteous deeds does so strictly to the benefit of his own soul; and whoever perpetrates destructive evil does so solely against his own self; and your Sustainer is never in the slightest degree unjust unto His servants.",
    core_bn: "ব্যক্তিগত কর্মের অবধারিত ফল এবং পরম ঐশ্বরিক সুবিচার",
    core_en: "Conservation of moral causality: net ethical output accrues strictly to the human actor, with zero injustice in cosmic feedback",
    meta_bn: "মহাবিশ্বের কর্মফলের সূত্র সম্পূর্ণ গাণিতিক ও নিরপেক্ষ; ভালো কাজ নিজেকে উন্নত করে, খারাপ কাজ নিজেকে ধ্বংস করে, আর স্রষ্টা সম্পূর্ণ পক্ষপাতহীন সুবিচারক।",
    meta_en: "Ethical thermodynamics: positive work decreases internal entropy, while malicious output degrades the perpetrator's own state vector, under absolute divine justice.",
    lexicon: "مَنْ عَمِلَ صَالِحًا فَلِنَفْسِهِ: whoever does righteousness it is for himself; مَنْ أَسَاءَ فَعَلَيْهَا: whoever does evil it is against it; لَّيْسَ بِظَلَّامٍ لِّلْعَبِيدِ: not unjust to the servants."
  },
  47: {
    bn: "মহাপ্রলয় ও কিয়ামতের আগমনকাল সম্পর্কে চূড়ান্ত জ্ঞান কেবল তাঁরই দরবারে প্রত্যর্পিত (ইলাইহি ইউরাদ্দু 'ইলমুস সা'আহ - ilayhi yuraddu 'ilmu s-sā'ah); আর কোনো ফলই তার বৃন্ত বা সুরক্ষাকারী আবরণী ভেদ করে প্রস্ফুটিত হয় না (মা তাখরুজু মিন থামারাতিন মিন আক্বমামিহা - mā takhruju min thamarātim min akmāmihā), এবং কোনো নারীই গর্ভধারণ করে না আর সন্তান প্রসবও করে না তাঁর নিখুঁত সার্বক্ষণিক জ্ঞান ব্যতিরেকে; আর যেদিন তিনি তাদের আহ্বান করে বলবেন: 'আমার সেই কল্পিত অংশীদারেরা আজ কোথায়?' তখন তারা আর্তনাদ করে বলবে: 'আমরা আপনার সমীপে ঘোষণা করছি যে, আমাদের মধ্যে এর কোনো প্রত্যক্ষদর্শী সাক্ষী নেই!'",
    en: "Unto Him alone is relegated the absolute knowledge of the final Hour; and zero fruit emerges from its protective floral calyx, nor does any female biologically conceive or deliver her progeny except within His all-encompassing telemetry; and on the Day when He summons them: 'Where are My fabricated partners?' they will plead: 'We confess unto You that none among us is an empirical witness thereto!'",
    core_bn: "কিয়ামতের সময়, উদ্ভিদের মুকুলোদগম ও জীববিজ্ঞানের প্রজননের সর্বময় জ্ঞান",
    core_en: "Exhaustive biological and astronomical telemetry: timing of universal collapse, botanical emergence from floral calyces, and all mammalian gestation",
    meta_bn: "গাছের ফুলের আবরণী (Akmam) থেকে ফল বের হওয়ার কোষীয় পর্যায় এবং প্রাণীর গর্ভধারণের প্রতিটি আণবিক রূপান্তর স্রষ্টার সরাসরি বিজ্ঞানের অন্তর্ভুক্ত।",
    meta_en: "Botanical morphogenesis (fruit dehiscence from calyces) and mammalian embryological gestation operate under real-time divine informational monitoring.",
    lexicon: "عِلْمُ السَّاعَةِ: knowledge of the Hour; مِن ثَمَرَاتٍ مِّنْ أَكْمَامِهَا (akmāmihā): fruits from their calyces/sheaths; أُنثَىٰ وَلَا تَضَعُ: female conceives nor brings forth."
  },
  48: {
    bn: "এবং তারা ইতিপূর্বে যাদেরকে উপাস্য হিসেবে আহ্বান করত তারা তাদের দৃষ্টির সামনে থেকে সম্পূর্ণ বিলীন ও অদৃশ্য হয়ে যাবে (দ্বাল্লা 'আনহুম - ḍalla 'anhum); আর তারা নিশ্চিতভাবে উপলব্ধি করবে যে, তাদের পলায়ন বা আত্মরক্ষার আর কোনো অবকাশই অবশিষ্ট নেই (মা লাহুম মিম মাহীস - mā lahum mim maḥīṣ)।",
    en: "And everything they used to invoke beforehand will vanish completely from their awareness; and they will arrive at the absolute realization that they hold zero vector of escape.",
    core_bn: "কাল্পনিক উপাস্যদের অন্তর্ধান ও আত্মরক্ষার শূন্য অবকাশ",
    core_en: "Total vanishing of illusory deities and terminal cognitive realization of zero exit vectors",
    meta_bn: "বিপদের দিনে মিথ্যা আশ্রয় ও অলীক শক্তিগুলো ধূলিসাৎ হয়ে যায়; সত্যকে অস্বীকারকারীদের পালানোর আর কোনো দিগন্ত বাকি থাকে না।",
    meta_en: "Total phase collapse of mythological proxies leaves the denier face-to-face with absolute reality, with zero escape topology.",
    lexicon: "ضَلَّ عَنْهُم: vanished from them; مَّا لَهُم مِّن مَّحِيصٍ (mim maḥīṣ): having no place of escape/refuge."
  },
  49: {
    bn: "মানুষ পার্থিব কল্যাণ ও সম্পদ প্রার্থনা করতে কখনোই ক্লান্ত বা বিরক্তিবোধ করে না (লা ইয়াস'আমুল ইনসানু মিন দু'আ'ইল খাইর - lā yas'amu l-insānu min du'ā'i l-khayr); কিন্তু যদি তাকে কোনো সংকট, অভাব বা বিপদ স্পর্শ করে, তবে সে তৎক্ষণাৎ চূড়ান্ত হতাশায় ভেঙে পড়ে এবং চরম নিরাশ হয়ে যায় (ফাহুওয়া ইয়া'ঊসুন ক্বনূত্ব - fa-huwa ya'ūsun qanūṭ)।",
    en: "Humanity never tires of petitioning for material wealth and physical flourishing; but when adversity or systemic distress touches him, he immediately collapses into acute psychological despair and hopeless despondency.",
    core_bn: "অফুরন্ত বৈষয়িক লিপ্সা বনাম বিপদে চরম হতাশার মানব মনস্তত্ত্ব",
    core_en: "Human psychological pathology: tireless appetite for material acquisition contrasted with rapid emotional collapse into acute despondency during distress",
    meta_bn: "মানুষের মনস্তত্ত্ব বড়ই অস্থির; পাওয়ার সময় সে অফুরন্ত চায়, কিন্তু সামান্য কষ্টে পড়লেই ভরসা হারিয়ে হতাশ হয়ে পড়ে।",
    meta_en: "Asymmetric psychological volatility: unconstrained greed during resource influx coupled with catastrophic loss aversion and affective collapse under deprivation.",
    lexicon: "لَا يَسْأَمُ الْإِنسَانُ: man does not tire; دُعَاءِ الْخَيْرِ: praying for good/wealth; يَئُوسٌ قَنُوطٌ (ya'ūsun qanūṭ): despairing, hopeless."
  },
  51: {
    bn: "এবং যখন আমরা মানুষের প্রতি আমাদের বিশেষ নেয়ামত ও অনুগ্রহ দান করি, তখন সে অহংকারভরে সত্য থেকে মুখ ফিরিয়ে নেয় এবং দূরত্ব বজায় রেখে দূরে সরে যায় (আ'রাদ্বা ওয়া না'আ বি-জানিবীহ - a'raḍa wa-na'ā bi-jānibih); কিন্তু যখনই তাকে কোনো বিপদ বা সংকট স্পর্শ করে, তখন সে সুদীর্ঘ ও অনুনয়-বিনয়পূর্ণ প্রার্থনায় রত হয়ে পড়ে (ফাযূ দু'আ'ইন 'আরীদ্ব - fa-dhū du'ā'in 'arīḍ)।",
    en: "And when We bestow favorable grace upon humanity, he turns away in hubris and arrogantly withdraws onto his own side; but when adversity touches him, he suddenly becomes the author of prolonged, elaborate supplications.",
    core_bn: "স্বচ্ছলতায় দাম্ভিক দূরত্ব এবং বিপদে দীর্ঘ প্রার্থনার সুবিধাবাদিতা",
    core_en: "Opportunistic behavioral divergence: arrogant aloofness during abundance contrasting with exhaustive desperate supplication during crisis",
    meta_bn: "সুবিধাবাদী মানুষের বৈশিষ্ট্য হলো ভালো অবস্থায় সে স্রষ্টাকে ভুলে অহংকার করে, আর বিপদে পড়লে সারাক্ষণ অনুনয়-বিনয় করতে থাকে।",
    meta_en: "Opportunistic behavioral oscillation: self-aggrandizing distancing when resources are abundant versus frantic, low-integrity pleading when systemic stress spikes.",
    lexicon: "أَعْرَضَ وَنَأَىٰ بِجَانِبِهِ: turned away and withdrew to his side; مَسَّهُ الشَّرُّ: adversity touched him; دُعَاءٍ عَرِيضٍ (du'ā'in 'arīḍ): prolonged/broad supplication."
  },
  54: {
    bn: "জেনে রেখো! নিশ্চয়ই তারা তাদের প্রতিপালকের সাথে চূড়ান্ত মহা সাক্ষাতের বিষয়ে গভীর সংশয় ও দোলাচলে নিমজ্জিত (ফী মিরইয়াতিম মিললিক্বা'ই রাব্বিহিম - fī miryatim mil-liqā'i rabbihim); সাবধান! নিশ্চয়ই তিনি সমগ্র সৃষ্টিজগত ও সমস্ত বস্তুকে তাঁর সর্বাত্মক জ্ঞানে ও নিয়ন্ত্রণে পরিপূর্ণ পরিবেষ্টন করে রেখেছেন (ইন্নাহূ বি-কুল্লি শাই'ইম মুহীত্ব - innahū bi-kulli shay'im muḥīṭ)।",
    en: "Be acutely aware! Indeed, they remain in paralyzing skepticism concerning the ultimate encounter with their Sustainer! Behold! Indeed He encompasses all cosmological and physical entities with comprehensive omniscience and absolute governance!",
    core_bn: "জবাবদিহিতায় মানুষের সংশয় এবং সর্বময় মহাজাগতিক পরিবেষ্টন",
    core_en: "Exposing skepticism regarding the cosmic encounter, contrasted with the supreme reality of total divine informational and physical encirclement",
    meta_bn: "মানুষ সংশয় প্রকাশ করলেও বাস্তবতা বদলায় না; পরম স্রষ্টা মহাবিশ্বের প্রতিটি অণু-পরমাণু এবং প্রতিটি ঘটনাকে তাঁর সর্বব্যাপী জ্ঞান দিয়ে ঘিরে রেখেছেন।",
    meta_en: "Comprehensive topological containment: reality is completely enclosed (Muhit) by foundational causality, rendering skepticism an irrelevant local delusion.",
    lexicon: "فِي مِرْيَةٍ (fī miryatin): in doubt/skepticism; لِقَاءِ رَبِّهِمْ: meeting of their Lord; بِكُلِّ شَيْءٍ مُّحِيطٌ (bi-kulli shay'im muḥīṭ): encompassing all things."
  }
};

let count = 0;
for (const ayah of surah.ayahs) {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    if (u.core_bn) ayah.core_meaning_bn = u.core_bn;
    if (u.core_en) ayah.core_meaning_en = u.core_en;
    if (u.meta_bn) ayah.meta_bn = u.meta_bn;
    if (u.meta_en) ayah.meta_en = u.meta_en;
    if (u.lexicon) {
      ayah.lexicon_modern_notes = u.lexicon;
    }
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 41 (Part 2).`);

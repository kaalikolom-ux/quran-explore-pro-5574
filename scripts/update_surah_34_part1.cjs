const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/34.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  4: {
    bn: "যাতে তিনি তাঁদেরকে সুবিচারমূলক পূর্ণ প্রতিদান দিতে পারেন যাঁরা সত্যে নিষ্ঠাবান ও গঠনমূলক সৎকর্মশীল (আল্লাযীনা আমানূ ওয়া 'আমিলুস সালিহাত - alladhīna āmanū wa 'amilu ṣ-ṣāliḥāt); তাঁদেরই জন্য রয়েছে ত্রুটি-বিচ্যুতির ক্ষমা এবং মর্যাদাপূর্ণ টেকসই জীবিকা ও প্রাচুর্য (মাগফিরাতুও ওয়া রিযক্বুন কারীম - maghfiratuw wa rizqun karīm)।",
    en: "So that He may reward those who attained verified conviction and engineered constructive deeds. For them is systemic pardon and an honorable, sustained provision.",
    core_bn: "বিশ্বাস ও সৎকর্মের ভিত্তিতে সুবিচারমূলক প্রতিদান",
    core_en: "Systemic reward and sustainable noble provision based on evidentiary faith and constructive deeds",
    meta_bn: "সৎকর্ম ও প্রজ্ঞার চর্চাকারীদের জন্য মহাজাগতিক পরিমণ্ডলে রয়েছে স্থায়ী শান্তি ও অফুরন্ত প্রাচুর্য।",
    meta_en: "Universal justice ensures that constructive human labor yields sustainable thermodynamic and spiritual dividends.",
    lexicon: "لِّيَجْزِيَ: that He may recompense; مَّغْفِرَةٌ وَرِزْقٌ كَرِيمٌ: forgiveness and noble provision."
  },
  5: {
    bn: "আর যারা আমাদের অকাট্য নিদর্শন ও সত্যবার্তাগুলোকে ব্যর্থ ও অকার্যকর করার জন্য অপচেষ্টা চালায় (মু'আজিযীন - mu'ājizīn), তাদের জন্যই অপেক্ষা করছে এক চরম যন্ত্রণাদায়ক অবক্ষয়মূলক শাস্তির মহা বিপর্যয় (রিজযুম মিন 'আযাবিন আলীম - rijzum min 'adhābin alīm)।",
    en: "And those who exert effort against Our empirical signs striving to invalidate them, for them is a torment born of painful systemic degradation.",
    core_bn: "সত্যের নিদর্শন ধ্বংসের অপচেষ্টাকারীদের শাস্তি",
    core_en: "Painful punitive collapse facing those who actively attempt to sabotage universal truth",
    meta_bn: "প্রাকৃতিক বিধান ও সত্যের বিরুদ্ধে যুদ্ধ ঘোষণা করা মানে নিজের ধ্বংস নিজেই ডেকে আনা।",
    meta_en: "Combating fundamental cosmic truths inevitably triggers catastrophic systemic feedback against the aggressor.",
    lexicon: "مُعَاجِزِينَ (mu'ājizīn): seeking to thwart/defeat; رِجْزٌ مِّنْ عَذَابٍ أَلِيمٌ: painful agony of retribution."
  },
  10: {
    bn: "আর আমরা অবশ্যই দাউদের প্রতি আমাদের বিশেষ অনুগ্রহ ও জ্ঞান দান করেছিলাম; (আমরা নির্দেশ দিয়েছিলাম): 'হে পর্বতমালা! তোমরা দাউদের সাথে সুরে সুরে মহাজাগতিক পবিত্রতা অনুরণিত করো (আওউইবী মা'আহু - awwibī ma'ah), এবং পাখিরাও!' এবং আমরা তার জন্য কঠিন লোহাকে নমনীয় ও রূপান্তরযোগ্য করে দিয়েছিলাম (আলান্না লাহুল হাদীদ - alannā lahu l-ḥadīd)।",
    en: "And We certainly endowed David with transcendent bounty from Us, decreeing: 'O mountain ranges! Resonate with him in harmonic glorification, and birds likewise!' And We softened iron for him to manipulate with metallurgical malleability.",
    core_bn: "দাউদের প্রতি ধাতুর নমনীয়তা ও প্রকৃতির সুরেলা ঐকতান",
    core_en: "Metallurgical mastery of malleable iron and harmonic acoustic resonance with natural topography",
    meta_bn: "লোহাকে উত্তপ্ত করে পিটিয়ে রূপ দেওয়ার ধাতববিদ্যা (Metallurgy) এবং প্রকৃতির ধ্বনিগত ঐকতান মানব সভ্যতার বিকাশে এক বিরাট পদক্ষেপ।",
    meta_en: "Mastery of thermal metal malleability revolutionized industrial engineering and defensive manufacturing.",
    lexicon: "أَوِّبِي مَعَهُ (awwibī ma'ahu): echo/resonate with him; أَلَنَّا لَهُ الْحَدِيدَ: We made iron pliable for him."
  },
  11: {
    bn: "এই নির্দেশ দিয়ে যে: 'তুমি পূর্ণাঙ্গ সুরক্ষাকারী ধাতব বর্ম নির্মাণ করো (সাবিগাত - sābighāt) এবং বর্মের প্রতিটি কড়া ও রিংয়ের পারস্পরিক ভারসাম্য নিখুঁতভাবে পরিমাপ ও বিন্যস্ত করো (ক্বাদ্দির ফিস সারদ - qaddir fī s-sard), এবং তোমরা সবাই গঠনমূলক সৎকর্ম সম্পাদন করো; নিশ্চয়ই তোমরা যা কিছু করো আমি তার পুঙ্খানুপুঙ্খ প্রত্যক্ষদর্শী।'",
    en: "Instructing him: 'Manufacture protective interlocking chainmail and precisely calculate the structural mesh and distribution of links, and work constructive righteousness; indeed, I am fully observant of all your engineering operations.'",
    core_bn: "বর্মের কড়ার নিখুঁত পরিমাপ ও প্রকৌশলগত দক্ষতা",
    core_en: "Engineering interlocking flexible armor with precisely calibrated link density and load distribution",
    meta_bn: "বর্মের ধাতব রিংগুলোকে নিখুঁত অনুপাতে জোড়া দেওয়ার প্রযুক্তিগত নির্দেশ বিজ্ঞানসম্মত কারিগরি উৎকর্ষের প্রাচীনতম প্রমাণ।",
    meta_en: "Calibrating link dimensions in chainmail optimizes mechanical load distribution and kinetic energy dissipation.",
    lexicon: "سَابِغَاتٍ (sābighātin): extensive coats of mail; قَدِّرْ فِي السَّرْدِ (qaddir fī s-sard): measure/calculate the link knitting."
  },
  12: {
    bn: "আর সুলাইমানের জন্য আমরা বায়ুপ্রবাহকে অনুগত করে দিয়েছিলাম (আর-রীহ - ar-rīḥ)—তার প্রাতঃকালীন গতি এক মাসের দূরত্ব অতিক্রম করত এবং তার বৈকালিক গতি এক মাসের দূরত্ব অতিক্রম করত; এবং আমরা তার জন্য গলিত তামার ঝরনা বা খনিজ তরল প্রস্রবণ প্রবাহিত করেছিলাম ('আইনাল ক্বিত্বরি - 'ayna l-qiṭr); এবং জিনদের মধ্যে এমন কিছু ছিল যারা তার প্রতিপালকের অনুমতিক্রমে তার সম্মুখে বিশেষ কারিগরি নির্মাণে নিয়োজিত ছিল; আর তাদের মধ্য থেকে যে কেউ আমাদের নির্দেশ থেকে বিচ্যুত হতো, আমরা তাকে জ্বলন্ত লেলিহান অগ্নির শাস্তির স্বাদ আস্বাদন করাতাম।",
    en: "And to Solomon We harnessed the dynamic atmospheric wind—its morning transit spanned a month's march and its evening transit spanned a month's march; and We caused a spring of molten copper to liquefy for him; and among the jinn were operatives who labored before him by the mandate of his Sustainer; and whoever of them deviated from Our directive, We subjected him to the blazing retribution.",
    core_bn: "বায়ুপ্রবাহের দ্রুত পরিবহন ও গলিত তামার ধাতববিদ্যা",
    core_en: "Aeronautical/wind propulsion logistics and molten copper metallurgical hydrometallurgy under Solomon",
    meta_bn: "উন্নত বায়ুবিজ্ঞান ও তামা গলিয়ে আধুনিক ব্রোঞ্জ যুগের স্থাপত্য ও নির্মাণ শিল্পকে সুলাইমান (আঃ) এক অনন্য উচ্চতায় নিয়ে গিয়েছিলেন।",
    meta_en: "Fluid dynamics of atmospheric currents coupled with pyrometallurgical copper extraction catalyzed massive infrastructure synthesis.",
    lexicon: "الرِّيحَ (ar-rīḥ): wind/air currents; عَيْنَ الْقِطْرِ ('ayna l-qiṭr): spring of molten copper/bronze; سَعِيرٍ: blazing fire."
  },
  13: {
    bn: "তারা সুলাইমানের অভিপ্রায় অনুযায়ী নির্মাণ করত সুউচ্চ দুর্গ ও উপাসনালয় (মাহারীবা - maḥārīb), শিল্পকলা ও ভাস্কর্য (তামাছীল - tamāthīl), বৃহদাকার কৃত্রিম জলাধারের মতো পাত্র (কা-জাওয়াবি - ka-l-jawāb) এবং সুদৃঢ়ভাবে স্থাপিত বিশালাকার চুল্লি ও ডেগ (রূসিয়াত - rāsiyāt)। আমরা বলেছিলাম: 'হে দাউদ পরিবার! কৃতজ্ঞতার সাথে গঠনমূলক কাজ করে যাও; অথচ আমার দাসদের মধ্যে খুব অল্পসংখ্যকই প্রকৃত কৃতজ্ঞতা প্রকাশ করে।'",
    en: "They engineered for him whatever he designated: majestic citadels, sculptures, reservoirs expansive as basins, and immense anchored cauldrons. We decreed: 'Work with profound gratitude, O family of David!' Yet remarkably few among My servants are truly grateful.",
    core_bn: "বিশাল জলসংগ্রহাগার, স্থাপত্য ও কৃতজ্ঞতাময় শিল্পকর্ম",
    core_en: "Advanced monumental architecture, expansive water storage basins, and massive culinary infrastructure",
    meta_bn: "প্রকৌশলবিদ্যা ও পানির বিশাল জলাধার নির্মাণের মাধ্যমে প্রাচীন যুগের নগর জীবনকে সুসংগঠিত করা হয়েছিল।",
    meta_en: "Hydraulic engineering via vast storage reservoirs enabled arid urban sustainability, serving as models of civic technology.",
    lexicon: "مَحَارِيبَ (maḥārīb): citadels/sanctuaries; كَالْجَوَابِ (ka-l-jawāb): like giant water basins/reservoirs; رَاسِيَاتٍ (rāsiyāt): firmly fixed/anchored."
  },
  14: {
    bn: "অতঃপর যখন আমরা সুলাইমানের শারীরিক মৃত্যু অবধারিত করলাম, তখন কাঠের ঘুনে পোকা বা উইপোকা ব্যতিরেকে কোনো কিছুই জিনদের তার মৃত্যুর বিষয়টি বোঝাতে পারল না, যা ধীরে ধীরে তার ভরসা করা লাঠিটি কুরে কুরে খাচ্ছিল (মিংসা'আতাহ - minsa'atah); ফলে যখন তার দেহ ভূপাতিত হলো, তখন জিনেরা স্পষ্ট বুঝতে পারল যে, তারা যদি সত্যি সত্যিই অদৃশ্যের গুপ্ত তথ্য (আল-গাইব - al-ghayb) জানত, তবে তারা এই লাঞ্ছনাদায়ক দাসত্ব ও কঠোর শ্রমে নিমজ্জিত থাকত না।",
    en: "Then when We executed the decree of mortality upon him, nothing revealed his demise to the laboring jinn except a subterranean wood-boring termite consuming his staff; so when he collapsed, the jinn realized that had they possessed unmediated knowledge of the unseen, they would not have endured in degrading labor.",
    core_bn: "সুলাইমানের প্রয়াণ, উইপোকা দ্বারা লাঠি ক্ষয় এবং অদৃশ্যের জ্ঞানহীনতা",
    core_en: "Termite cellulose bio-degradation exposing the mortality of Solomon and demolishing claims of jinn omniscience",
    meta_bn: "উইপোকা কর্তৃক কাঠের সেলুলোজ ভক্ষণ একটি ধীর জৈবিক প্রক্রিয়া; এ থেকে প্রমাণিত হয় জিনেরা কোনো গোপন ভবিষ্যৎ বা অদৃশ্যের খবর জানত না।",
    meta_en: "Biological cellulose decomposition by micro-invertebrates serves as the empirical nexus debunking metaphysical omniscience of subservient beings.",
    lexicon: "دَابَّةُ الْأَرْضِ (dābbatu l-arḍ): creature of the earth (wood termite); مِنسَأَتَهُ (minsa'atah): his staff; الْغَيْبَ: the unseen."
  },
  15: {
    bn: "নিশ্চয়ই সাবা সম্প্রদায়ের জন্য তাদের নিজস্ব আবাসভূমিতে ছিল এক অনুপম নিদর্শন—ডানে ও বামে সমন্বিত দুটি সুবিন্যস্ত ফলবান উদ্যানমালা (জান্নাতানি 'আন ইয়ামীনিন ওয়া শিমাল - jannatāni 'an yamīnin wa-shimāl)। তাদের বলা হয়েছিল: 'তোমরা তোমাদের প্রতিপালকের প্রদত্ত টেকসই জীবিকা গ্রহণ করো এবং তাঁর প্রতি কৃতজ্ঞতা প্রকাশ করো; এ এক অতীব উৎকৃষ্ট শস্যশ্যামল নগরী এবং তিনি অতীব ক্ষমাশীল প্রতিপালক।'",
    en: "There was certainly for the civilization of Saba in their homeland a profound empirical sign: two flourishing garden complexes flanking the right and the left. It was proclaimed: 'Consume from the wholesome provision of your Sustainer and express functional gratitude to Him: a splendid territory and a deeply Forgiving Sustainer!'",
    core_bn: "সাবা জাতির দুই উদ্যান ও টেকসই কৃষি বিপ্লব",
    core_en: "The agrarian agro-ecological oasis of the Sabaean civilization supported by flanking terrace gardens",
    meta_bn: "সাবা সভ্যতার বিখ্যাত মারিব বাঁধের মাধ্যমে পাহাড়ের বৃষ্টির পানি নিয়ন্ত্রণ করে মরুভূমিতে দুটি সুষম কৃষিবলয় গড়ে তোলা হয়েছিল।",
    meta_en: "Sabaean agricultural hydrology optimized flood irrigation across dual arable corridors, establishing peak regional carrying capacity.",
    lexicon: "لِسَبَإٍ (li-saba'in): for Saba; جَنَّتَانِ عَن يَمِينٍ وَشِمَالٍ: two gardens on the right and left; بَلْدَةٌ طَيِّبَةٌ: a wholesome land."
  },
  17: {
    bn: "এভাবেই আমরা তাদের সত্যপ্রত্যাখ্যান ও অকৃতজ্ঞতার কারণে তাদেরকে উপযুক্ত প্রতিফল দিয়েছিলাম (যালিকা জাযায়নাহুম বিমা কাফারূ - dhālika jazaynāhum bimā kafarū); আর আমরা কি চরম অকৃতজ্ঞ ও সত্যদ্রোহী ছাড়া অন্য কাউকে এভাবে শাস্তি দিয়ে থাকি?",
    en: "Thus We penalized them for their systemic denial and ingratitude; and do We ever execute such retributive entropy upon anyone except the habitually ungrateful repudiators?",
    core_bn: "অকৃতজ্ঞতার কারণে প্রাকৃতিক শাস্তি",
    core_en: "Systemic ecological retribution exacted proportionally upon habitual ingratitude and denial",
    meta_bn: "প্রাকৃতিক সম্পদ ও বিজ্ঞানের আশীর্বাদ পেয়েও নৈতিকতা ও পরিবেশের যত্ন না নিলে সেই সমৃদ্ধি ধ্বংসের কারণ হয়ে দাঁড়ায়।",
    meta_en: "Societal collapse correlates mathematically with resource exploitation coupled with ethical breakdown.",
    lexicon: "جَزَيْنَاهُم بِمَا كَفَرُوا: We repaid them for what they disbelieved; الْكَفُورَ (al-kafūr): the ungrateful/denier."
  },
  18: {
    bn: "এবং আমরা তাদের এবং যে সমস্ত নগরীকে আমরা আশীর্বাদপুষ্ট করেছিলাম তার মধ্যবর্তী স্থানে এমন বহু নগরী স্থাপন করেছিলাম যা পরস্পরের দৃষ্টিসীমায় সংযুক্ত ছিল (ক্বুরান দ্বাহিরাহ - quran ẓāhirah), এবং এগুলোর মধ্যে ভ্রমণের সুষম পর্যায়ক্রম ও দূরত্ব নির্ধারণ করেছিলাম (ক্বাদ্দারনা ফীহাস সায়ের - qaddarnā fīha s-sayr); আমরা বলেছিলাম: 'তোমরা এগুলোতে দিনে ও রাতে পরম নিরাপত্তার সাথে ভ্রমণ করো।'",
    en: "And We established between them and the settlements We had blessed contiguous inter-visible settlements, and We calibrated between them regular travel stages, directing: 'Travel through them securely by night and by day!'",
    core_bn: "দূরত্ব পরিমাপকৃত নিরাপদ বাণিজ্য পথ ও আন্তঃনগর সংযোগ",
    core_en: "Urban planning featuring contiguous transit hubs and calibrated spatial transit stages for trade security",
    meta_bn: "এক নগর থেকে আরেক নগরের নিরাপদ দূরত্ব ও ধারাবাহিক বাণিজ্য নেটওয়ার্ক প্রাচীন ধূপ ও মসলা বাণিজ্যের প্রাণকেন্দ্র ছিল।",
    meta_en: "Spatial transit optimization between visible nodal settlements minimizes supply chain vulnerability and logistical friction.",
    lexicon: "قُرًى ظَاهِرَةً (quran ẓāhiratan): visible/conspicuous towns; قَدَّرْنَا فِيهَا السَّيْرَ: We calibrated the travel between them; آمِنِينَ: safe/secure."
  },
  19: {
    bn: "কিন্তু তারা অহংকারের বশে বলল: 'হে আমাদের প্রতিপালক! আমাদের ভ্রমণ-পর্যায়গুলোর মধ্যকার দূরত্ব বাড়িয়ে দিন (বা'ইদ বাইনা আসফারিনা - bā'id bayna asfārinā)'—এভাবে তারা নিজেদের সত্তার ওপরই চরম জুলুম করল; ফলে আমরা তাদের ঐতিহাসিক শিক্ষণীয় আখ্যানে পরিণত করলাম (আহাদীছ - aḥādīth) এবং তাদের সমগ্র সমাজকাঠামোকে সম্পূর্ণ ছিন্নভিন্ন ও বিক্ষিপ্ত করে দিলাম (মাম্মাযক্বনাহুম কুল্লা মুমাম্মাযাক্ব - mamazzaqnāhum kulla mumazzaq); নিশ্চয়ই এতে প্রতিটি ধৈর্যশীল ও কৃতজ্ঞ মানুষের জন্য রয়েছে গভীর বৈজ্ঞানিক নিদর্শন।",
    en: "Yet in their hubris they pleaded: 'Our Sustainer! Lengthen the distance between our travel intervals'—thus they destabilized their own societal ecosystem; so We reduced their memory to historical cautionary legends and fragmented their population in total dispersion; indeed, in that are rigorous signs for every resilient, deeply grateful observer.",
    core_bn: "দূরত্ব বৃদ্ধির অহংকারী প্রার্থনা এবং সাবা জাতির পূর্ণ বিপর্যয় ও ছিন্নভিন্ন অবস্থা",
    core_en: "Hubristic demand for transit divergence resulting in total demographic fragmentation and dam collapse",
    meta_bn: "সাবার মারিব বাঁধ ভেঙে যাওয়ায় (সায়লুল আরিম) তাদের সেচব্যবস্থা ধ্বংস হয়ে যায় এবং তাদের জনগণ পুরো আরব উপদ্বীপে ছড়িয়ে পড়ে যা ঐতিহাসিক সত্য।",
    meta_en: "Civilizational overreach and catastrophic dam failure (Sayl al-Arim) dispersed the Sabaean demographic matrix across the Arabian Peninsula.",
    lexicon: "بَاعِدْ بَيْنَ أَسْفَارِنَا: lengthen distance between our journeys; أَحَادِيثَ (aḥādīth): cautionary tales/histories; مَزَّقْنَاهُمْ: We shattered/dispersed them."
  },
  21: {
    bn: "আর তাদের ওপর ইবলিসের কোনো বাধ্যতামূলক কর্তৃত্ব বা বলপ্রয়োগের ক্ষমতা ছিল না (মা কানা লাহু 'আলাইহিম মিন সুলত্বান - mā kāna lahu 'alayhim min sulṭān), কেবল এজন্য ছাড়া যে—আমরা স্পষ্টভাবে পৃথক ও প্রমাণ করতে চেয়েছিলাম কে আখেরাত ও অনন্ত জবাবদিহিতায় দৃঢ় বিশ্বাস রাখে আর কে সে ব্যাপারে সংশয়গ্রস্ত ও দোলাচলে নিমজ্জিত; আর তোমার প্রতিপালক সবকিছুর ওপর সতর্ক পর্যবেক্ষক ও সংরক্ষণকারী (হাফীয - ḥafīẓ)।",
    en: "And Iblis possessed zero coercive authority over them, except that We might empirically distinguish who maintains verified conviction in the Hereafter from one harboring persistent doubt; and your Sustainer is the ultimate Preserver over all entities.",
    core_bn: "ইবলিসের বলপ্রয়োগহীনতা এবং মানুষের স্বাধীন নির্বাচনের পরীক্ষা",
    core_en: "Absence of satanic physical coercion, highlighting autonomous moral testing regarding cosmic accountability",
    meta_bn: "মন্দ শক্তি মানুষকে বাধ্য করতে পারে না; কেবল মানুষের নিজস্ব দুর্বল ইচ্ছা ও অহংকার তাকে বিভ্রান্তির খাদে ঠেলে দেয়।",
    meta_en: "Malevolent psychological suggestions lack deterministic agency; moral failure stems entirely from autonomous human vulnerability.",
    lexicon: "سُلْطَانٍ (sulṭānin): authority/compulsion; لِنَعْلَمَ: that We might distinguish/know; حَفِيظٌ (ḥafīẓ): watchful guardian/preserver."
  },
  25: {
    bn: "তুমি বলে দাও: 'আমরা অতীতে যে ভুল বা অপরাধ করেছি সে সম্পর্কে তোমরা দায়বদ্ধ হবে না, আর তোমরা যা করছো সে সম্পর্কে আমাদেরকেও জবাবদিহি করতে হবে না (লা তুস'আলূনা 'আম্মা আজরামনা - lā tus'alūna 'ammā ajramnā)।'",
    en: "Say: 'You will not be held accountable for our past errors, nor will we be questioned regarding the actions you systematically execute.'",
    core_bn: "ব্যক্তিগত দায়বদ্ধতা ও জবাবদিহিতার স্বাতন্ত্র্য",
    core_en: "Individual moral autonomy and non-transference of existential accountability",
    meta_bn: "প্রত্যেক ব্যক্তি তার নিজস্ব চিন্তা ও কাজের জন্য দায়ী; একজনের অপরাধের বোঝা অন্যের ওপর চাপানো মহাজাগতিক ন্যায়ের পরিপন্থী।",
    meta_en: "Individual moral autonomy guarantees that personal actions cannot be imputed to unrelated social actors.",
    lexicon: "لَا تُسْأَلُونَ عَمَّا أَجْرَمْنَا: you will not be questioned about our offenses; عَمَّا تَعْمَلُونَ: about what you do."
  },
  26: {
    bn: "তুমি বলে দাও: 'আমাদের প্রতিপালক একদিন আমাদের সকলকে একত্রিত করবেন (ইয়াজমা'উ বাইনানা রাব্বুনা - yajma'u baynanā rabbunā), অতঃপর তিনি আমাদের মাঝে পরম সত্য ও ন্যায়সঙ্গত ফয়সালা করে দেবেন (ইয়াফতাহু বাইনানা বিল হাক্বক্ব - yaftaḥu baynanā bi-l-ḥaqq); আর তিনিই হলেন চূড়ান্ত মীমাংসাকারী ও শ্রেষ্ঠ ফয়সালাকারী (আল-ফাত্তাহ - al-fattāḥ) এবং সর্বজ্ঞানী (আল-'আলীম - al-'alīm)।'",
    en: "Say: 'Our Sustainer will assemble us all together, then He will authoritatively arbitrate between us in absolute objective truth; and He is the Supreme Arbiter, the Omniscient.'",
    core_bn: "চূড়ান্ত বিচার দিবসে সত্যের ভিত্তিতে মহা মীমাংসা",
    core_en: "Universal assembly and definitive objective adjudication by the Omniscient Supreme Arbiter",
    meta_bn: "মানুষের সমস্ত মতভেদ, সংঘাত ও ঐতিহাসিক বিতর্কের চূড়ান্ত ও নির্ভুল মীমাংসা পরম স্রষ্টার বিচারে সত্যের ভিত্তিতে বাস্তবায়িত হবে।",
    meta_en: "Cosmic adjudication harmonizes all moral telemetry, rendering definitive resolution through complete epistemological omniscience.",
    lexicon: "يَجْمَعُ بَيْنَنَا رَبُّنَا: our Lord will gather us; يَفْتَحُ بَيْنَنَا بِالْحَقِّ: arbitrate/decide between us with truth; الْفَتَّاحُ الْعَلِيمُ: the Supreme Judge, All-Knowing."
  },
  28: {
    bn: "আর আমরা তোমাকে সমগ্র মানবজাতির জন্য সুসংবাদদাতা ও সতর্ককারী ছাড়া অন্য কিছু হিসেবে পাঠাইনি (কাফ্ফাতাল লিন-নাসি বাশীরাও ওয়া নাযী্রা - kāffatal lin-nāsi bashīraw wa-nadhīrā); কিন্তু অধিকাংশ মানুষই এই সর্বজনীন ঐশ্বরিক মিশনের বাস্তবতা জানে না।",
    en: "And We have not dispatched you except to the entirety of humanity as a herald of positive potential and a realistic warner; but the majority of humankind does not possess scientific insight.",
    core_bn: "সমগ্র মানবজাতির জন্য সর্বজনীন পয়গাম",
    core_en: "Universal planetary mandate of prophetic guidance addressing all humanity across geographic boundaries",
    meta_bn: "কুরআনের শিক্ষা কোনো নির্দিষ্ট জাতি বা ভূখণ্ডের মধ্যে সীমাবদ্ধ নয়, বরং এটি সমগ্র মানবজাতির জন্য এক সার্বজনীন জীবনবিধান।",
    meta_en: "The prophetic transmission transcends localized cultural boundaries, establishing a globally scalable cognitive framework.",
    lexicon: "كَافَّةً لِّلنَّاسِ (kāffatan lin-nās): inclusively to all humanity; بَشِيرًا وَنَذِيرًا: herald and warner; لَا يَعْلَمُونَ: they do not know."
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
console.log(`Successfully updated ${count} ayahs in Surah 34 (Part 1).`);

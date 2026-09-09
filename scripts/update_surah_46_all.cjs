const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/46.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "হা-মীম (হ়ামীম - Ḥā-Mīm)—পরম মহিমান্বিত ও বিজ্ঞানময় বিধাতার চিরায়ত সাংকেতিক কোড।",
    en: "Ha-Meem: Divine coded cipher inaugurating transcendent cosmic revelation.",
    core_bn: "ঐশী সাংকেতিক কোড ও মহাজাগতিক সত্য",
    core_en: "Transcendent divine code initiating universal truths",
    meta_bn: "কুরআনের বর্ণভিত্তিক কোড মানুষকে ভাবায় এবং গভীর সত্যের অনুসন্ধানে উদ্বুদ্ধ করে।",
    meta_en: "Inaugural linguistic cipher establishing transcendent resonance.",
    lexicon: "حمٓ (Ḥā-Mīm): Primordial benchmark and divine cipher."
  },
  6: {
    bn: "আর যখন হাশরের ময়দানে মানবজাতিকে একত্রিত করা হবে (ওয়া ইযা হুশিরান নাসু - wa-idhā ḥushira n-nāsu), তখন সেই বানোয়াট উপাস্যগুলো তাদের চরম শত্রুতে পরিণত হবে (কানূ লাহুম আ'দা'আ - kānū lahum a'dā'ā), এবং তারা এদের যাবতীয় উপাসনা ও আনুগত্য সম্পূর্ণ অস্বীকার ও প্রত্যাখ্যান করবে (ওয়া কানূ বি'ইবাদাতিহিম কাফিরীন - wa-kānū bi-'ibādatihim kāfirīn)।",
    en: "And when humanity is assembled on the Day of Resurrection, those fabricated false deities shall become their hostile adversaries, and shall completely repudiate their worship.",
    core_bn: "মিথ্যা উপাস্যদের বৈরিতা ও উপাসনা অস্বীকার",
    core_en: "Inversion of false allegiances: worshipped entities repudiating idolatrous devotion",
    meta_bn: "যাদের ওপর অন্ধ ভক্তি স্থাপন করা হয়েছিল, পরকালে তারাই মানুষের চরম শত্রু হয়ে তাদের বিরুদ্ধে সাক্ষ্য দেবে।",
    meta_en: "Ontological repudiation: inanimate and deified proxies completely dissociate from human idolatry (bi-'ibādatihim kāfirīn), collapsing all proxy intercession.",
    lexicon: "حُشِرَ النَّاسُ (ḥushira n-nās): humanity is gathered/assembled; أَعْدَاءً (a'dā'): hostile enemies; بِعِبَادَتِهِمْ كَافِرِينَ: rejecters/deniers of their worship."
  },
  9: {
    bn: "আপনি বলুন: 'আমি রাসুলদের মধ্যে কোনো অভিনব বা নজিরবিহীন ব্যক্তি নই (মা কুন্তু বিদ'আম মিনার রুসুল - mā kuntu bid'am mina r-rusul), আর আমি নিজ থেকে জানি না আমার সাথে বা তোমাদের সাথে ভবিষ্যতে কী আচরণ করা হবে (ওয়া মা আদ্রী মা ইউফ'আলু বী ওয়া লা বিকুম - wa-mā adrī mā yuf'alu bī wa-lā bikum); আমি কেবল আমার প্রতি ওহিকৃত বার্তারই অনুসরণ করি (ইন আত্তাবি'উ ইল্লা মা ইউহা ইলাইয়া - in attabi'u illā mā yūḥā ilayya), আর আমি তো কেবল এক সুস্পষ্ট ও প্রকাশ্য সতর্ককারী (ওয়া মা আনা ইল্লা নাযীরুম মুবীন - wa-mā ana illā nadhīrum mubīn)।'",
    en: "Say: 'I am not an unprecedented novelty among the emissaries of truth, nor do I possess autonomous knowledge of what shall be executed with me or with you. I solely adhere unto what is communicated unto me via divine revelation; and I am nothing other than an explicit, calibrated warner.'",
    core_bn: "ঐশী বার্তার ধারাবাহিকতা ও রাসুলের সীমাবদ্ধতা ও সততা",
    core_en: "Historical continuity of messengers and strict adherence to revelation",
    meta_bn: "রাসুল কোনো অলৌকিক দাবিদার নন, বরং সত্যের চিরায়ত ধারার এক বিশ্বস্ত অনুসারী যিনি ওহির বাইরে ব্যক্তিগত কোনো অলৌকিক ক্ষমতার দাবি করেন না।",
    meta_en: "Epistemic humility: the Messenger operates within invariant prophetic traditions (not Bid'an), adhering strictly to algorithmic divine inputs (Yuha ilayya).",
    lexicon: "بِدْعًا مِّنَ الرُّسُلِ (bid'am mina r-rusul): an unprecedented innovation/novelty among messengers; نَذِيرٌ مُّبِينٌ (nadhīrum mubīn): an explicit/clear warner."
  },
  10: {
    bn: "বলুন: 'তোমরা কি ভেবে দেখেছ যদি এই কুরআন আল্লাহর পক্ষ থেকে এসে থাকে আর তোমরা একে প্রত্যাখ্যান করো, অথচ বনি ইসরাঈলের একজন সাক্ষী এর অনুরূপ সত্যের সাক্ষ্য প্রদান করে ঈমান এনেছে এবং তোমরা দাম্ভিক অহংকার প্রদর্শন করেছ? নিশ্চয় আল্লাহ অবিচারকারী অত্যাচারী সম্প্রদায়কে সৎপথে পরিচালিত করেন না (ইন্নাল্লাহা লা ইয়াহদিল কাওমায যালিমীন - inna llāha lā yahdi l-qawma ẓ-ẓālimīn)।'",
    en: "Say: 'Have you considered: if this revelation originates from Allah and you reject it in denial, while a witness from the Children of Israel testified to its truth and integrated faith while you swelled with arrogance? Indeed, Allah does not guide the unjust violators.'",
    core_bn: "ঐশী বাণীর পক্ষে প্রত্যক্ষদর্শীর সাক্ষ্য ও অহংকারের অসারতা",
    core_en: "Empirical testimony validating scriptural authenticity versus dogmatic hubris",
    meta_bn: "পূর্ববর্তী কিতাবের পণ্ডিতদের সাক্ষ্য কুরআনের সত্যতার ঐতিহাসিক ও প্রায়োগিক প্রমাণ বহন করে।",
    meta_en: "Empirical verification: independent corroboration by an expert witness from the previous epistemic paradigm dismantles denialist allegations.",
    lexicon: "شَهِدَ شَاهِدٌ: a witness testified; اسْتَكْبَرْتُمْ: you waxed arrogant; لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ: guides not the unjust."
  },
  12: {
    bn: "অথচ এর পূর্বে মূসার কিতাব অবতীর্ণ হয়েছিল এক সার্বিক পথনির্দেশক ও রহমতস্বরূপ (ইমামাও ওয়া রাহমাহ - imāmaw wa-raḥmah); আর এই কুরআন হলো সেই পূর্ববর্তী কিতাবসমূহের সত্যায়নকারী এক বিশুদ্ধ আরবি ভাষার মহাগ্রন্থ (কিতাবুম মুসাদ্দিকুল লিসানান 'আরাবীয়্যা - kitābum muṣaddiqul lisānan 'arabiyyā), যাতে অত্যাচারী সীমালঙ্ঘনকারীদের সতর্ক করা যায় (লিইউনযিরাল্লাযীনা জ়ালামূ - liyundhira lladhīna ẓalamū) এবং সৎকর্মশীলদের জন্য রয়েছে মহা সুসংবাদ (ওয়া বুশরা লিলমুহসিনীন - wa-bushrā lil-muḥsinīn)।",
    en: "Yet prior to it, the Scripture of Moses was deployed as an authoritative guide and a mercy; and this Book is a confirming verification in articulate Arabic speech, to warn the unjust violators and to transmit joyful tidings unto the virtuous system-builders.",
    core_bn: "পূর্ববর্তী কিতাবের সত্যায়ন ও আরবি ভাষার প্রাঞ্জল সতর্কবার্তা",
    core_en: "Inter-scriptural verification: Quran confirming the Mosaic paradigm in articulate Arabic",
    meta_bn: "ঐশী গ্রন্থগুলো একে অপরের বিরোধী নয় বরং পরিপূরক ও সত্যায়নকারী; সত্যের ধারাবাহিকতা ইতিহাসের প্রতিটি অধ্যায়ে দৃশ্যমান।",
    meta_en: "Systemic coherence across scriptures: the Quran functions as cryptographic and semantic validation (Muṣaddiq) of the Mosaic legal framework.",
    lexicon: "إِمَامًا وَرَحْمَةً (imāman wa-raḥmah): a guide/leader and mercy; مُصَدِّقٌ (muṣaddiq): confirming, verifying; لِّلْمُحْسِنِينَ: unto the doers of good/system-builders."
  },
  15: {
    bn: "আর আমরা মানুষকে তার পিতা-মাতার প্রতি সর্বোত্তম সদ্ব্যবহারের নির্দেশ দিয়েছি (বিওয়ালিদাইহি ইহসানা - bi-wālidayhi iḥsānā); তার মা তাকে অত্যন্ত কষ্টের সাথে গর্ভে ধারণ করেছে (হামালাতহু উম্মুহূ কুরহা - ḥamalathu ummuhū kurhā) এবং চরম যন্ত্রণার মধ্য দিয়ে প্রসব করেছে (ওয়া ওয়াদ়া'আতহু কুরহা - wa-waḍa'athu kurhā); আর তাকে গর্ভে ধারণ ও দুধপান ছাড়ানোর মোট সময়কাল হলো ত্রিশ মাস (ওয়া হামলুহূ ওয়া ফিসালুহূ ছালাছূনা শাহরা - wa-ḥamluhū wa-fiṣāluhū thalāthūna shahrā); অবশেষে সে যখন পূর্ণ শারীরিক ও মানসিক শক্তিতে উপনীত হয় এবং চল্লিশ বছর বয়সে পৌঁছায় (বালাগা আরবা'ঈনা সানাহ - balagha arba'īna sanah), তখন সে প্রার্থনা করে: 'হে আমার প্রতিপালক! আমাকে সামর্থ্য দিন যেন আমি আপনার সেই নিয়ামতের কৃতজ্ঞতা আদায় করতে পারি (আন আশকুরা নি'মাতাক - an ashkura ni'matak) যা আপনি আমাকে ও আমার পিতা-মাতাকে দান করেছেন, এবং যেন এমন সৎকাজ করতে পারি যা আপনি পছন্দ করেন (ওয়া আন আ'মালা সালিহান তারদাহু - wa-an a'mala ṣāliḥan tarḍāh), আর আমার সন্তানদেরকে সৎ ও যোগ্য বানিয়ে আমার পরিবারে সংশোধন এনে দিন (ওয়া আসলিহ লী ফী যুররিইয়্যাতী - wa-aṣliḥ lī fī dhurriyyatī); নিশ্চয় আমি অনুতপ্ত হয়ে আপনার দিকে ফিরে আসছি, আর নিশ্চয় আমি পূর্ণ আত্মসমর্পণকারীদের অন্তর্ভুক্ত (ইন্নী মিনাল মুসলিমীন - innī mina l-muslimīn)।'",
    en: "And We have mandated upon the human entity supreme benevolence toward his parents. His mother bore him through arduous physical strain and delivered him with agonizing labor; and his gestation and weaning duration spans precisely thirty months. Until, when he reaches full cognitive maturity and attains forty years of age, he petitions: 'O my Sustainer! Grant me the spiritual capacity to maintain proactive gratitude for the bounties You bestowed upon me and my parents, and empower me to execute constructive deeds that meet Your divine pleasure, and optimize my lineage in moral integrity. Indeed, I turn unto You in sincere repentance, and indeed, I am among the surrendered entities (Muslims).'",
    core_bn: "পিতা-মাতার প্রতি সদাচরণ, গর্ভধারণের সময়কাল ও ৪০ বছর বয়সের পরিপক্বতা",
    core_en: "Embryological gestation duration (30 months combined), filial benevolence, and 40-year cognitive maturity inflection",
    meta_bn: "গর্ভধারণ ও দুগ্ধপানের এই ৩০ মাসের হিসাব ভ্রূণতত্ত্বের এক অনন্য বৈজ্ঞানিক নির্দেশক (২৪ মাস দুগ্ধপান বাদ দিলে সর্বনিম্ন গর্ভকাল ৬ মাস)। চল্লিশ বছরে মানুষের মস্তিষ্ক ও প্রজ্ঞার পূর্ণ বিকাশ ঘটে।",
    meta_en: "Embryological and neurological milestones: 30-month gestation-weaning baseline mathematically correlates with 6-month minimum viability (2:233). Age 40 marks neuro-cognitive crystallization and generational responsibility.",
    lexicon: "حَمَلَتْهُ كُرْهًا (ḥamalathu kurhā): bore him with strenuous hardship; حَمْلُهُ وَفِصَالُهُ ثَلَاثُونَ شَهْرًا: his gestation and weaning is 30 months; أَرْبَعِينَ سَنَةً: forty years; أَصْلِحْ لِي فِي ذُرِّيَّتِي: optimize my progeny in righteousness."
  },
  21: {
    bn: "আর স্মরণ করুন আদ জাতির ভাই হূদের কথা (আখা 'আদিন - akhā 'ād); যখন সে বালুকাময় মরুউপত্যকা আল-আহক্বাফে অবস্থিত তার সম্প্রদায়কে সতর্ক করেছিল (ইয আনযারা কাওমাহূ বিল-আহক্বাফ - idh andhara qawmahū bil-aḥqāf)—আর তার পূর্বে এবং পরেও বহু সতর্ককারী গত হয়েছিল—বলেছিল: 'তোমরা একমাত্র আল্লাহ ছাড়া কারও উপাসনা করো না (আল্লা তা'বুদূ ইল্লাল্লাহ - allā ta'budū illallāh); নিশ্চয় আমি তোমাদের ওপর এক মহাদিবসের যন্ত্রণাদায়ক শাস্তির আশঙ্কা করছি ('আযাবা ইয়াওমিন 'আজ়ীম - 'adhāba yawmin 'aẓīm)।'",
    en: "And recall the brother of Aad, Hud, when he warned his community dwelling amid the winding sand dunes of Al-Ahqaf—while warners had passed before him and after him—admonishing: 'Serve none other than Allah; indeed, I dread over you the catastrophic retribution of a momentous Day!'",
    core_bn: "আহকাফ মরুপ্রান্তরে হূদ (আ.)-এর ঐতিহাসিক সতর্কবার্তা",
    core_en: "Historical warning in the geological sand dune region of Al-Ahqaf against idolatry",
    meta_bn: "আহকাফের সুবিশাল বালুকাময় মরুভূমি এককালে সমৃদ্ধ নগরী ছিল; কিন্তু স্রষ্টার অবাধ্যতায় তা আজ সম্পূর্ণ জনশূন্য মরুপ্রান্তর।",
    meta_en: "Geological and historical geography: Al-Ahqaf signifies vast crescent sand formations burying ancient fossilized civilizations that rejected systemic moral law.",
    lexicon: "بِالْأَحْقَافِ (bil-aḥqāf): in the winding sand-dunes; أَلَّا تَعْبُدُوا إِلَّا اللَّهَ: serve none except Allah; عَذَابَ يَوْمٍ عَظِيمٍ: punishment of a momentous Day."
  },
  22: {
    bn: "তারা ঔদ্ধত্যে বলল: 'তুমি কি আমাদেরকে আমাদের পিতৃপুরুষের উপাস্যগুলো থেকে বিচ্যুত করতে এসেছ (আজি'তানা লিতা'ফিকানা 'আন আলিহাতিনা - aji'tanā lita'fikanā 'an ālihatinā)? তবে নিয়ে এসো সেই মহা দুর্যোগ ও শাস্তি যার ভয় তুমি আমাদের দেখাচ্ছ (ফা'তিনা বিমা তা'ইদুনা - fa'tinā bimā ta'idunā), যদি তুমি সত্যবাদী হয়ে থাকো (ইন কুন্তা মিনাস সাদিক্বীন - in kunta mina ṣ-ṣādiqīn)!'",
    en: "They retorted: 'Have you arrived to divert us away from our traditional deities? Bring forth upon us that catastrophe which you threaten us with, if you are among the truthful!'",
    core_bn: "কুসংস্কার রক্ষায় ঔদ্ধত্য এবং শাস্তির হঠকারী দাবি",
    core_en: "Reactionary defensiveness: demanding immediate catastrophe to validate prophetic credibility",
    meta_bn: "অন্ধ ধর্মান্ধরা সত্যের প্রমাণ না খুঁজে বরং ধ্বংসের চ্যালেঞ্জ ছুড়ে দিয়ে নিজেদের পতন ডেকে আনে।",
    meta_en: "Cognitive entrenchment: dogmatic traditionalists challenge empirical warnings with catastrophic risk, demanding premature execution of negative feedback.",
    lexicon: "لِتَأْفِكَنَا (lita'fikanā): to divert, turn us away by deception; بِمَا تَعِدُنَا: with what you threaten/promise us."
  },
  24: {
    bn: "অতঃপর যখন তারা তাদের মরু উপত্যকার দিকে এক সুবিশাল ঘন মেঘমালা ধেয়ে আসতে দেখল (ফালাম্মা রা'আওহু 'আরিদ়াম মুস্তাক্ববিলা আওদিয়াতিহিম - falammā ra'awhu 'āriḍam mustaqbila awdiyatihim), তখন তারা উল্লসিত হয়ে বলল: 'এ তো এক সুশীতল মেঘমালা যা আমাদের ওপর প্রচুর বৃষ্টি বর্ষণ করবে (হাযা 'আরিদ়ুম মুমতিরুনা - hādhā 'āriḍum mumṭirunā)!' হূদ বলল: 'কখনোই নয়! বরং এ-ই হলো সেই প্রলয় যা তোমরা দ্রুত চেয়েছিলে (বাল হুওয়া মাস তা'জালতুম বিহী - bal huwa ma sta'jaltum bih); এক প্রলয়ঙ্করী ঝড়োবায়ু যাতে রয়েছে এক তীব্র যন্ত্রণাদায়ক মহাআযাব (রীহুন ফীহা 'আযাবুন আলীম - rīḥun fīhā 'adhābun alīm);'",
    en: "Then, when they witnessed a dense atmospheric front advancing toward their valleys, they rejoiced: 'This is a rain-bearing front bringing us precipitation!' Nay, it is precisely that which you impatiently demanded to hasten—a furious tempest carrying an agonizing, destructive retribution;",
    core_bn: "মরুঝড় ও প্রলয়ঙ্করী বায়ুর আঘাত",
    core_en: "Meteorological misinterpretation: mistaking a catastrophic sandstorm front for a beneficial rain cloud",
    meta_bn: "আদ জাতি বিশাল ধূলিঝড়কে সাধারণ বৃষ্টিবাহী মেঘ মনে করে আনন্দ করেছিল; প্রকৃতির শক্তি যখন আঘাত হানে তখন তার রূপ চেনা মানুষের পক্ষে অসম্ভব হয়ে পড়ে।",
    meta_en: "Meteorological inversion: severe cyclonic sandstorm fronts ('Arid) visually resemble nimbostratus rain fronts, masking lethal kinetic dissipation until impact.",
    lexicon: "عَارِضًا مُّسْتَقْبِلَ أَوْدِيَتِهِمْ ('āriḍam mustaqbila awdiyatihim): a dense cloud front advancing toward their valleys; رِيحٌ فِيهَا عَذَابٌ أَلِيمٌ: a furious storming wind containing painful punishment."
  },
  25: {
    bn: "যা তার প্রতিপালকের নির্দেশে প্রতিটি জিনিসকে গুঁড়িয়ে ধূলিসাৎ ও ধ্বংস করে দেয় (তুদাম্মিরু কুল্লা শাইয়িম বি'আমরি রাব্বিহা - tudammiru kulla shay'im bi-amri rabbiha); ফলে প্রভাতকালে এমন পরিস্থিতি সৃষ্টি হলো যে তাদের পরিত্যক্ত ধ্বংসপ্রাপ্ত বাসস্থান ছাড়া আর কিছুই দৃশ্যমান রইল না (ফা-আসবাহূ লা ইউরা ইল্লা মাসাকিনুহুম - fa-aṣbaḥū lā yurā illā masākinuhum); এভাবেই আমরা চরম অপরাধী ও অহংকারী জাতিকে উপযুক্ত প্রতিফল দিয়ে থাকি (কাযালিকা নাজযিল ক্বাওমাল মুজরিমীন - kadhālika najzi l-qawma l-mujrimīn)।",
    en: "Pulverizing and obliterating everything by the sovereign command of its Sustainer! So morning arrived such that nothing remained visible except their devastated, desolate ruins; thus do We definitively recompense the criminal populace.",
    core_bn: "প্রলয়ঙ্করী ঝড়ে পরাক্রমশালী সভ্যতার সার্বিক ধ্বংস",
    core_en: "Total structural pulverization and geopolitical erasure leaving only architectural remnants",
    meta_bn: "আদ জাতির সুবিশাল অট্টালিকা ও প্রযুক্তি তাদেরকে মরুঝড়ের প্রচণ্ড গতিশক্তি থেকে বাঁচাতে পারেনি; অপরাধী জাতির নামনিশানা মুছে ফেলা হয়।",
    meta_en: "Structural pulverization: high-velocity particulate abrasion (Tudammiru kulla shay') erodes organic and mechanical infrastructure down to bare mineral shells.",
    lexicon: "تُدَمِّرُ كُلَّ شَيْءٍ (tudammiru kulla shay'): obliterates/pulverizes everything; لَا يُرَىٰ إِلَّا مَسَاكِنُهُمْ: nothing is seen except their dwellings; نَجْزِي الْقَوْمَ الْمُجْرِمِينَ: We recompense the criminal society."
  },
  27: {
    bn: "আর নিশ্চয় আমরা তোমাদের চতুষ্পার্শ্বের বহু সমৃদ্ধ জনপদকে তাদের অবাধ্যতার কারণে ধ্বংস করে দিয়েছি (ওয়া লাক্বাদ আহলাকনা মা হাওলাকুম মিনাল ক্বুরা - wa-laqad ahlaknā mā ḥawlakum mina l-qurā), এবং আমরা তাদের নিকট বহুভাবে আমাদের নিদর্শনসমূহ বারবার সুস্পষ্ট করেছি যাতে তারা সত্যের পথে ফিরে আসে (ওয়া সাররাফনাল আয়াতি লা'আল্লাহুম ইয়ারজি'ঊন - wa-ṣarrafna l-āyāti la'allahum yarji'ūn)।",
    en: "And We certainly eradicated the thriving civilizations that surrounded your geographic domain, and We systematically diversified the empirical signs through varied expressions so that they might recalibrate and return unto balance.",
    core_bn: "আশপাশের ধ্বংসপ্রাপ্ত জনপদ ও নিদর্শনের বৈচিত্র্য",
    core_en: "Archaeological precedents: eradication of surrounding civilizations despite diversified pedagogical signs",
    meta_bn: "ইতিহাস ও প্রত্নতাত্ত্বিক নিদর্শন মানুষকে বারবার সতর্ক করে যাতে অতীতের ভুলগুলো পুনরাবৃত্তি না করা হয়।",
    meta_en: "Archaeological pedagogy: diversified systemic warnings (Sarrafna al-Ayat) are deployed around surviving cultures as geo-historical proof vectors.",
    lexicon: "مَا حَوْلَكُم مِّنَ الْقُرَىٰ: the settlements surrounding you; صَرَّفْنَا الْـَٔايَاتِ (ṣarrafnā l-āyāt): We diversified the signs/proofs; يَرْجِعُونَ (yarji'ūn): they might return/reorient."
  },
  29: {
    bn: "আর স্মরণ করুন, যখন আমরা আপনার দিকে জিনদের এক বিশেষ দলকে আকৃষ্ট করেছিলাম যারা মনোযোগসহকারে কুরআন শ্রবণ করছিল (সাররাফনা ইলাইকা নাফারাম মিনাল জিন্নি ইয়াসতামি'ঊনাল কুর'আন - ṣarrafnā ilayka nafaram mina l-jinni yastami'ūna l-qur'ān); অতঃপর যখন তারা সেখানে উপস্থিত হলো, তখন তারা পরস্পরকে বলল: 'শান্ত হও এবং পরম নীরবতায় শ্রবণ করো (আনসিতূ - anṣitū)!' অতঃপর পাঠ সমাপ্ত হলে তারা নিজেদের সম্প্রদায়ের কাছে ফিরে গেল সতর্ককারী হিসেবে (ওয়াল্লাও ইলা ক্বাওমিহিম মুনযিরীন - wallaw ilā qawmihim mundhirīn)।",
    en: "And recall when We directed toward you a contingent of subtle entities (Jinn) listening attentively to the recitative discourse of the Qur'an; when they entered its presence, they whispered among themselves: 'Listen in profound silence!' And when the recitation concluded, they returned unto their community as active warning emissaries.",
    core_bn: "জিনদের কুরআন শ্রবণ ও স্বজাতির নিকট দাওয়াতি দায়িত্ব পালন",
    core_en: "Trans-dimensional audience: subtle energetic entities (Jinn) absorbing revelation and functioning as warning ambassadors",
    meta_bn: "কুরআনের বাণী কেবল দৃশ্যমান মানুষের জন্যই নয়, বরং অন্যান্য সচেতন মহাজাগতিক ও সূক্ষ্ম সৃষ্টির জন্যও পথপ্রদর্শক।",
    meta_en: "Inter-dimensional reception: subtle energetic cognitive entities (Jinn) process linguistic-spiritual data matrices and immediately assume systemic pedagogical responsibilities.",
    lexicon: "نَفَرًا مِّنَ الْجِنِّ (nafaram mina l-jinn): a group/band of the Jinn; أَنصِتُوا (anṣitū): be quiet and listen intently; مُنذِرِينَ (mundhirīn): as warners."
  },
  30: {
    bn: "তারা তাদের জাতিকে গিয়ে বলল: 'হে আমাদের সম্প্রদায়! নিশ্চয় আমরা এমন এক কিতাবের পাঠ শুনেছি যা মূসার কিতাবের পরে অবতীর্ণ হয়েছে (উনযিলা মিম বা'দি মূসা - unzila mim ba'di mūsā), যা তার পূর্ববর্তী সকল আসমানী কিতাবের সত্যতা প্রতিপন্ন করে (মুসাদ্দিক্বাল লিমা বায়না ইয়াদায়হি - muṣaddiqal limā bayna yadayhi), যা পরম সত্যের দিকে এবং এক সরল-সঠিক রাজপথের দিকে পরিচালিত করে (ইয়াহদী ইলাল হাক্বক্বি ওয়া ইলা তারীক্বিম মুস্তাক্বীম - yahdī ila l-ḥaqqi wa-ilā ṭarīqim mustaqīm)।",
    en: "They proclaimed: 'O our people! Indeed, we have listened to the recitation of a divine Scripture revealed subsequent to Moses, confirming the preceding revelations, guiding unto the absolute truth and unto a straight, balanced trajectory.'",
    core_bn: "তাওরাতের পরবর্তী কিতাব হিসেবে কুরআনের সত্যায়ন",
    core_en: "Cosmic recognition of revealed continuity: post-Mosaic authentication and rectilinear guidance",
    meta_bn: "জিনরা উপলব্ধি করেছিল যে কুরআন মূসার উপর অবতীর্ণ তাওরাতের মূল বার্তার সাথে সম্পূর্ণ সামঞ্জস্যপূর্ণ এবং সত্যের একমাত্র সঠিক পথ।",
    meta_en: "Epistemological alignment across cognitive domains: recognizing scriptural congruence between Moses and Muhammad along the optimal rectilinear vector (Tariqin Mustaqim).",
    lexicon: "مِنۢ بَعْدِ مُوسَىٰ: after Moses; مُصَدِّقًا (muṣaddiqan): confirming, verifying; طَرِيقٍ مُّسْتَقِيمٍ (ṭarīqim mustaqīm): straight, balanced trajectory."
  },
  35: {
    bn: "অতএব আপনি পরম ধৈর্য ধারণ করুন যেভাবে দৃঢ়প্রতিজ্ঞ ও সংকল্পবান রাসুলগণ ধৈর্য প্রদর্শন করেছিলেন (ফাসবির কামা সাবারা উলুল 'আযমি মিনার রুসুল - faṣbir kamā ṣabara ulu l-'azmi mina r-rusul), আর এই অবাধ্য লোকদের শাস্তির জন্য কোনো তাড়াহুড়ো করবেন না (ওয়া লা তাস্তা'জিল লাহুম - wa-lā tasta'jil lahum); যেদিন তারা তাদের প্রতিশ্রুত শাস্তি প্রত্যক্ষ করবে, সেদিন তাদের কাছে মনে হবে তারা যেন পার্থিব জীবনে দিনের এক দণ্ড বা সামান্য সময়ের বেশি অবস্থান করেনি (লাম ইয়ালবাছূ ইল্লা সা'আতাম মিন নাহার - lam yalbathū illā sā'atam min nahār); এ এক সুস্পষ্ট ঘোষণা ও পরম বার্তা (বালাগ - balāgh); অতএব চরম সত্যত্যাগী ও ফাসেক জাতি ছাড়া আর কাউকে কি ধ্বংস করা হবে (ফাহাল ইউহলাকু ইল্লাল ক্বাওমুল ফাসিক্বূন - fa-hal yuhlaku illa l-qawmu l-fāsiqūn)?",
    en: "Therefore maintain disciplined, patient resilience just as the resolute messengers of supreme fortitude demonstrated patience; and seek not to expedite retribution for them. On the Day they behold that which they were guaranteed, it will seem to them as though they had lingered in worldly life but an hour of a single day! This is an exhaustive proclamation: shall any then be destroyed except the defiantly corrupt, transgressive populace?",
    core_bn: "উলুল আজম রাসুলদের অবিচল ধৈর্য ও পার্থিব জীবনের ক্ষণস্থায়িত্ব",
    core_en: "Supreme patience of Ulu al-Azm messengers and the extreme perceptual compression of earthly time upon reckoning",
    meta_bn: "কঠিন প্রতিকূলতায় সবচেয়ে বড় শক্তি হলো 'সবর' বা দৃঢ়তা; অনন্ত জীবনের তুলনায় এই পার্থিব জীবন কেবল কয়েক মুহূর্তের মতো।",
    meta_en: "Temporal compression at singularity: compared to post-cosmic eternity, the totality of earthly existence undergoes extreme subjective relativistic compression down to a single hour (Sa'atam min Nahar).",
    lexicon: "أُولُو الْعَزْمِ (ūlu l-'azm): possessors of resolute determination/fortitude; لَمْ يَلْبَثُوا إِلَّا سَاعَةً: they lingered not except an hour; بَلَاغٌ (balāgh): clear conveyance, sufficient proclamation; الْقَوْمُ الْفَاسِقُونَ: the corrupt, defiantly rebellious people."
  }
};

let count = 0;
for (const [ayahNumStr, u] of Object.entries(updates)) {
  const aNum = parseInt(ayahNumStr, 10);
  const ayah = surah.ayahs.find(a => a.ayah === aNum);
  if (ayah) {
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    ayah.core_meaning_bn = u.core_bn;
    ayah.core_meaning_en = u.core_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

// Clean any bracket remnants across all ayahs in Surah 46
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 46.`);

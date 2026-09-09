const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/43.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  43: {
    bn: "কাজেই আপনার প্রতি যা ওহির মাধ্যমে অবতীর্ণ হয়েছে তা আপনি দৃঢ়ভাবে আঁকড়ে ধরে থাকুন (ফাসতামসিক বিল্লাযী ঊহিয়া ইলাইকা - fastamsik bi-lladhī ūḥiya ilayka); নিশ্চয় আপনি এক সরল-সঠিক ও ভারসাম্যপূর্ণ রাজপথে প্রতিষ্ঠিত রয়েছেন (ইন্নাকা 'আলা সিরাতিম মুস্তাক্বীম - innaka 'alā ṣirāṭim mustaqīm)।",
    en: "Therefore hold tenaciously unto that which has been transmitted unto you via divine revelation; surely you are securely established upon a balanced, rectilinear trajectory.",
    core_bn: "ঐশী নির্দেশনায় অবিচল থাকা ও সরল রাজপথ",
    core_en: "Unyielding adherence to revealed protocols along the optimal rectilinear path",
    meta_bn: "সামাজিক চাপ বা বিরোধিতার মুখেও সত্যের আদর্শে অবিচল থাকাই হলো আত্মিক ও নৈতিক বিজয়ের মূল ভিত্তি।",
    meta_en: "Systemic resilience: unwavering commitment to optimal revealed principles maintains ethical equilibrium despite environmental turbulence.",
    lexicon: "فَاسْتَمْسِكْ (fastamsik): hold firmly, cling tenaciously; صِرَاطٍ مُّسْتَقِيمٍ (ṣirāṭim mustaqīm): rectilinear trajectory, straight and balanced path."
  },
  44: {
    bn: "আর নিশ্চয় এই কুরআন আপনার জন্য এবং আপনার জাতির জন্য এক পরম সম্মান ও দিকনির্দেশক স্মারক (ওয়া ইন্নাহূ লাযিকরুল লাকা ওয়া লিকাওমিকা - wa-innahū ladhikrul laka wa-liqawmika); আর অচিরেই তোমাদের সকলকে জবাবদিহিতার মুখোমুখি হতে হবে (ওয়া সাওফা তুস'আলূন - wa-sawfa tus'alūn)।",
    en: "And indeed, this revelation is a profound elevation and analytical reminder for you and your people, and soon you shall all be called to systemic accountability.",
    core_bn: "ঐশী বাণীর সম্মান ও সার্বজনীন জবাবদিহিতা",
    core_en: "Intellectual elevation through revelation and universal systemic accountability",
    meta_bn: "কুরআন কেবল ধর্মীয় অনুশাসন নয়, বরং তা মানব মর্যাদার আলোকবর্তিকা এবং পরকালে প্রতিটি কাজের নিখুঁত জবাবদিহিতার স্মারক।",
    meta_en: "Epistemic legacy: revelation confers civilization-defining intellectual elevation (Dhikr) while imposing rigorous ethical accountability (tus'alun).",
    lexicon: "لَذِكْرٌ (ladhikr): an elevation, honor, analytical reminder; تُسْأَلُونَ (tus'alūn): you will be questioned/audited."
  },
  46: {
    bn: "আর আমরা মূসাকে আমাদের সুস্পষ্ট নিদর্শনসমূহ সহকারে পাঠিয়েছিলাম ফেরাউন ও তার পারিষদবর্গের কাছে (ওয়া লাক্বাদ আরসালনা মূসা বি'আয়াতিনা ইলা ফির'আউনা ওয়া মালা'ইহী - wa-laqad arsalnā mūsā bi-āyātinā ilā fir'awna wa-mala'ihī); অতঃপর সে ঘোষণা করেছিল: 'নিশ্চয় আমি সমস্ত সৃষ্টিজগতের প্রতিপালকের পক্ষ হতে প্রেরিত বার্তাবাহক (ইন্নী রাসূলু রাব্বিল 'আলামীন - innī rasūlu rabbi l-'ālamīn)।'",
    en: "And We certainly dispatched Moses with Our verifiable empirical signs unto Pharaoh and his ruling council, whereupon he declared: 'Indeed, I am a Messenger from the Sustainer of all cosmic realms.'",
    core_bn: "অহংকারী স্বৈরশাসনের মুখে সত্যের নির্ভীক উপস্থাপন",
    core_en: "Confronting totalitarian oppression with verified empirical proof and cosmic authority",
    meta_bn: "মূসা (আ.)-এর সংগ্রাম প্রমাণ করে যে ক্ষমতার দাম্ভিকতার চেয়ে সত্যের প্রমাণ ও মানবিক মুক্তির সংগ্রাম বহু গুণ শক্তিশালী।",
    meta_en: "Anti-tyrannical interface: empirical verification and transcendent legitimacy dismantle arbitrary autocratic monopolies on power.",
    lexicon: "بِـَٔايَاتِنَا (bi-āyātinā): with Our empirical proofs/signs; مَلَإِي۟هِ (mala'ihi): his ruling assembly/oligarchs; رَسُولُ رَبِّ الْعَالَمِينَ: Messenger of the Sustainer of all existence."
  },
  47: {
    bn: "কিন্তু যখনই সে আমাদের সুস্পষ্ট নিদর্শনসমূহ তাদের সম্মুখে উপস্থিত করল, তখনই তারা তা নিয়ে ব্যঙ্গ-বিদ্রূপ ও উপহাস করতে লাগল (ইযা হুম মিনহা ইয়াদহাকূন - idhā hum minhā yaḍḥakūn)।",
    en: "Yet the moment he presented Our empirical proofs unto them, behold, they immediately began ridiculing and laughing at them in derision.",
    core_bn: "যৌক্তিক প্রমাণের মুখে অহংকারী উপহাস",
    core_en: "Psychological deflection: weaponizing mockery against overwhelming empirical proof",
    meta_bn: "যুক্তিহীন দাম্ভিক ব্যক্তিরা যখন সত্যের মুখোমুখি হয় এবং যুক্তি দিয়ে তা খণ্ডন করতে পারে না, তখন উপহাস করে নিজেদের হীনমন্যতা ঢাকতে চায়।",
    meta_en: "Cognitive suppression: mockery functions as an intellectual evasion mechanism when authoritarian structures cannot refute verifiable evidence.",
    lexicon: "يَضْحَكُونَ (yaḍḥakūn): they laugh derisively, mock, ridicule."
  },
  48: {
    bn: "আর আমরা তাদের যে নিদর্শনই প্রদর্শন করতাম তা ছিল তার পূর্ববর্তী নিদর্শনের চেয়েও অধিকতর প্রভাবশালী ও সুস্পষ্ট (ইল্লা হিয়া আকবারু মিন উখতিহা - illā hiya akbaru min ukhtihā); এবং আমরা তাদেরকে সতর্কতামূলক শাস্তি দিয়ে পাকড়াও করেছিলাম যাতে তারা সত্যের পথে ফিরে আসে (লা'আল্লাহুম ইয়ারজি'ঊন - la'allahum yarji'ūn)।",
    en: "And never did We display a sign unto them except that it was far greater in scale and impact than its predecessor; and We seized them with calibrated corrective afflictions so that they might realign and return to equilibrium.",
    core_bn: "ক্রমান্বয়ে শক্তিশালী নিদর্শন ও সংশোধনের সুযোগ",
    core_en: "Progressively amplifying corrective signals designed to induce ontological realignment",
    meta_bn: "প্রাকৃতিক দুর্যোগ বা সতর্কবার্তা মানুষকে ধ্বংস করার জন্য নয়, বরং ভুল পথ ছেড়ে আত্মসংশোধনের সুযোগ দেওয়ার জন্যই ক্রমান্বয়ে প্রেরিত হয়।",
    meta_en: "Escalating systemic feedback: corrective shocks amplify in magnitude to compel systemic reconfiguration before terminal failure occurs.",
    lexicon: "أَكْبَرُ مِنْ أُخْتِهَا (akbaru min ukhtihā): greater than its counterpart/precursor; لَعَلَّهُمْ يَرْجِعُونَ (la'allahum yarji'ūn): so that they might return/reorient."
  },
  49: {
    bn: "আর দুর্যোগের মুখে তারা কাতর হয়ে বলেছিল: 'হে প্রজ্ঞাবান জাদুকর! তোমার প্রতিপালকের সাথে কৃত অঙ্গীকারের উসিলায় আমাদের জন্য দোয়া করো (ইদ'উ লানা রাব্বাকা বিমা 'আহিদা 'ইনদাকা - id'u lanā rabbaka bimā 'ahida 'indaka); নিশ্চয় আমরা এবার সঠিক পথ অবলম্বন করব (ইন্নানা লামুহ্তাদূন - innanā la-muhtadūn)।'",
    en: "And under the crushing weight of disaster, they implored: 'O adept master! Petition your Sustainer for our relief according to the covenant He made with you; indeed, we shall definitively adopt guidance!'",
    core_bn: "বিপদের মুখে সুযোগসন্ধানী প্রতিশ্রুতি ও কৃত্রিম বিনয়",
    core_en: "Opportunistic submission under duress: insincere pledges of moral reform",
    meta_bn: "মানুষ যখন চরম বিপদে পড়ে তখন সাময়িকভাবে বিনয়ী হয়ে প্রতিশ্রুতি দেয়, কিন্তু সংকট কাটলেই পূর্বের অহংকারে ফিরে যায়—এটি চরম মানসিক দ্বিমুখিতা।",
    meta_en: "Crisis-induced hypocrisy: transient stress invokes deceptive behavioral compliance without deep cognitive or moral restructuring.",
    lexicon: "ٱلسَّاحِرُ (as-sāḥir): the magician, expert manipulator; عَهِدَ عِندَكَ ('ahida 'indaka): He covenanted with you; لَمُهْتَدُونَ (la-muhtadūn): surely guided."
  },
  50: {
    bn: "কিন্তু যখনই আমরা তাদের থেকে সেই বিপদ ও শাস্তি প্রত্যাহার করে নিলাম, তখনই তারা তাদের অঙ্গীকার ভঙ্গ করল (ইযা হুম ইয়ানকুছূন - idhā hum yankuthūn)।",
    en: "Yet as soon as We lifted the punitive calamity from them, behold, they systematically breached their solemn covenant!",
    core_bn: "সংকট মুক্তির পর অঙ্গীকারভঙ্গ ও নৈতিক বিশ্বাসঘাতকতা",
    core_en: "Relapse into systemic violation upon dissipation of environmental stress",
    meta_bn: "বিপদ কেটে যাওয়ার সাথে সাথে পূর্বের ন্যায় পাপাচার ও কুসংস্কারে ফিরে যাওয়া নৈতিক দেউলিয়াত্বের প্রমাণ।",
    meta_en: "Hysteresis of corruption: the systemic relaxation after external pressure exposes underlying moral deficit, resulting in immediate breach of covenant (yankuthun).",
    lexicon: "كَشَفْنَا (kashafnā): We removed, lifted away; يَنكُثُونَ (yankuthūn): they break/violate their pledges."
  },
  52: {
    bn: "ফেরাউন দম্ভভরে বলল: 'আমি কি এই ব্যক্তির চেয়ে বহুগুণে শ্রেষ্ঠ নই যে নিতান্ত দুর্বল ও অসমর্থ (হুয়া মাহীন - huwa mahīn), এবং যে নিজের বক্তব্যও স্পষ্টভাবে তুলে ধরতে পারে না (ওয়া লা ইয়াকাদু ইউবীন - wa-lā yakādu yubīn)?'",
    en: "Pharaoh bragged arrogantly: 'Am I not far superior to this vulnerable person who commands no status, and who can scarcely articulate his speech with aristocratic polish?'",
    core_bn: "শারীরিক ত্রুটি ও বাহ্যিক সীমাবদ্ধতার ভিত্তিতে অহংকারী শ্রেষ্ঠত্ব দাবি",
    core_en: "Superficial elitism: discounting profound truth due to speech impediment or socio-economic vulnerability",
    meta_bn: "স্বৈরাচারীরা সত্যের বাণীর গভীরতা না দেখে প্রচারকের বাহ্যিক রূপ, বেশভূষা বা বাগ্মিতার খুঁত ধরে আত্মতুষ্টি পেতে চায়।",
    meta_en: "Authoritarian bias: despots conflate truth with ornamental rhetoric and socioeconomic privilege, trivializing substantive systemic critiques.",
    lexicon: "مَهِينٌ (mahīn): lowly, vulnerable, lacking worldly power; لَا يَكَادُ يُبِينُ (lā yakādu yubīn): scarcely articulates clearly."
  },
  54: {
    bn: "এভাবে সে তার সম্প্রদায়কে বুদ্ধিহীন ও মানসিক দাসত্বে নিমজ্জিত করল (ফাসতাখাফফা কাওমাহূ - fastakhaffa qawmahū), ফলে তারা অন্ধভাবে তার আনুগত্য করল (ফা-আতা'ঊহু - fa-aṭā'ūhu); নিশ্চয় তারা ছিল সীমালঙ্ঘনকারী এক পথভ্রষ্ট জাতি (কাওমান ফাসিক্বীন - qawman fāsiqīn)।",
    en: "Thus he manipulated and degraded the cognitive faculties of his subjects into subservience, and they obeyed him blindly; indeed, they were an inherently corrupt, transgressing society.",
    core_bn: "স্বৈরশাসকের মনস্তাত্ত্বিক অপপ্রচার ও জনতার বুদ্ধিবৃত্তিক দাসত্ব",
    core_en: "Mass manipulation: psychological subjugation of populace enabling despotic hegemony",
    meta_bn: "স্বৈরতন্ত্র টিকে থাকে জনতার স্বাধীন চিন্তাশক্তিকে ভোঁতা করে দেওয়ার মাধ্যমে। যখন জনগণ প্রশ্ন করার ক্ষমতা হারায়, তখন ফ্যাসিবাদের শাসন সহজ হয়ে যায়।",
    meta_en: "Psychological manipulation and totalitarian control: despots systematically undermine collective critical thinking (istakhaffa) to manufacture docile obedience.",
    lexicon: "فَاسْتَخَفَّ قَوْمَهُ (fastakhaffa qawmahū): he belittled/manipulated his people's minds; فَأَطَاعُوهُ (fa-aṭā'ūh): so they complied/obeyed him; قَوْمًا فَاسِقِينَ: corrupt, transgressive society."
  },
  55: {
    bn: "অবশেষে যখন তারা তাদের অবিরাম ঔদ্ধত্য দিয়ে আমাদের অসন্তুষ্ট করল, তখন আমরা তাদের ওপর অনিবার্য ন্যায়বিচার কার্যকর করলাম (ইনতাক্বামনা মিনহুম - intaqamnā minhum), এবং তাদের সকলকে সাগরে নিমজ্জিত করে বিনাশ করলাম (ফা-আগরাক্বনাহুম আজমা'ঈন - fa-aghraqnāhum ajma'īn)।",
    en: "So when they persistently provoked Our cosmic justice through intractable tyranny, We exacted deterministic retribution upon them and drowned them every single one.",
    core_bn: "স্বৈরাচারী শাসনের চূড়ান্ত পতন ও নিমজ্জনের প্রাকৃতিক বিচার",
    core_en: "Hydrodynamic eradication of entrenched despotism: absolute civilizational drowning",
    meta_bn: "অবিরাম অবিচার এবং সত্যের অবমাননা যখন চরমসীমায় পৌঁছায়, তখন প্রকৃতির অমোঘ নিয়মে জালিমদের পতন ঘটে এবং তারা সমূলে ধ্বংস হয়।",
    meta_en: "Terminal hydraulic threshold: when systemic oppression exhausts all stabilization buffers, nature's deterministic forces (hydrodynamic inundation) eradicate the corrupt node entirely.",
    lexicon: "ءَاسَفُونَا (āsafūnā): they provoked/angered Us; فَأَغْرَقْنَاهُمْ أَجْمَعِينَ: so We drowned them all entirely."
  },
  56: {
    bn: "অতঃপর আমরা তাদেরকে পরিণত করলাম ইতিহাসের এক অতীত নজির (ফা-জা'আলনাহুম সালাফাও - fa-ja'alnāhum salafan) এবং পরবর্তী সকল প্রজন্মের জন্য এক শিক্ষণীয় মহা-দৃষ্টান্তে (ওয়া মাছালাল লিল-আখিরীন - wa-mathalal lil-ākhirīn)।",
    en: "And We rendered them an archived historical antecedent and a sobering paradigm for all subsequent generations.",
    core_bn: "ইতিহাসের পাতায় ধ্বংসপ্রাপ্ত জালেমদের চিরন্তন শিক্ষণীয় দৃষ্টান্ত",
    core_en: "Historical archiving: preserving the archetypal collapse of tyranny as an eternal didactic lesson",
    meta_bn: "ফেরাউনের ধ্বংসাবশেষ ভবিষ্যৎ প্রজন্মের জন্য এক স্থায়ী বার্তা যে অহংকার ও ক্ষমতার নেশায় মত্ত কেউই প্রাকৃতিক বিচারের ঊর্ধ্বে নয়।",
    meta_en: "Didactic historiography: catastrophic historical collapses serve as invariant empirical case studies warned against moral and civilizational entropy.",
    lexicon: "سَلَفًا (salafan): an antecedent, past precedent; مَثَلًا لِّلْـَٔاخِرِينَ: an exemplary warning/paradigm for posterity."
  },
  57: {
    bn: "আর যখন মরিয়ম-পুত্র ঈসার দৃষ্টান্ত পেশ করা হলো, তখন আপনার সম্প্রদায়ের লোকেরা শোরগোল ও চিৎকার করে উপহাস শুরু করল (ইযা কাওমুকা মিনহু ইয়াসিদ্দূন - idhā qawmuka minhu yaṣiddūn);",
    en: "And when the case of the son of Mary, Jesus, was cited as an example, behold, your people began shouting in clamorous, cynical contention;",
    core_bn: "ঈসা (আ.)-এর দৃষ্টান্ত নিয়ে হঠকারী কোলাহল ও বিতর্ক",
    core_en: "Partisan uproar: cynical weaponization of Jesus's example to derail logical debate",
    meta_bn: "কুরাইশরা যুক্তি দিয়ে কথা না বলে উল্লাস ও বিশৃঙ্খলা তৈরি করে সত্যের আলোচনাকে থামিয়ে দিতে চেয়েছিল।",
    meta_en: "Discursive derailment: engaging in sensory clamor (yaṣiddūn) to suppress rational comparative analysis of theological models.",
    lexicon: "ضُرِبَ مَثَلًا (ḍuriba mathalan): cited as an example/paradigm; يَصِدُّونَ (yaṣiddūn): they shout clamorously, raise a tumult in mockery."
  },
  58: {
    bn: "এবং তারা তর্ক জুড়ে দিল: 'আমাদের উপাস্যরা শ্রেষ্ঠ, নাকি সে (ঈসা) শ্রেষ্ঠ?' তারা কেবল কূটতর্ক ও বিবাদের উদ্দেশ্যেই আপনার সামনে এই দৃষ্টান্ত উপস্থাপন করেছিল (মা দ়ারাবূহু লাকা ইল্লা জাদালা - mā ḍarabūhu laka illā jadalā); প্রকৃতপক্ষে তারা হলো এক চরম ঝগড়াটে ও বিবাদপ্রিয় জাতি (বাল হুম কাওমুন খাসিমূন - bal hum qawmun khaṣimūn)।",
    en: "And they argued: 'Are our deities superior, or is he?' They cited this comparison before you purely for contentious sophistry; nay, but they are a chronic, aggressively argumentative people.",
    core_bn: "কূটতর্ক, উদ্দেশ্যপ্রণোদিত বিতর্ক ও সত্যের অবমাননা",
    core_en: "Dialectical sophistry: argumentative contention prioritized over objective truth",
    meta_bn: "যখন মানুষের নিয়ত সত্য খোঁজা নয় বরং বিরোধ তৈরি করা হয়, তখন প্রতিটি আলোচনা জটিল ও কুযুক্তিপূর্ণ ঝগড়ায় রূপ নেয়।",
    meta_en: "Epistemic dishonesty: sophistry (Jadal) replaces genuine truth-seeking when the underlying objective is socio-political dominance.",
    lexicon: "جَدَلًا (jadalā): for mere argumentation/sophistry; قَوْمٌ خَصِمُونَ (qawmun khaṣimūn): an aggressively contentious society."
  },
  59: {
    bn: "সে (ঈসা) তো কেবল আমাদেরই এক বিশেষ বান্দা ও সৃষ্টি যার ওপর আমরা অনুগ্রহ করেছিলাম (ইন হুওয়া ইল্লা 'আবদুন আন'আমনা 'আলাইহি - in huwa illā 'abdun an'amnā 'alayh), এবং তাকে বনি ইসরাঈলের জন্য এক অনন্য শিক্ষণীয় নিদর্শন বানিয়েছিলাম (ওয়া জা'আলনাহু মাছালাল লিবানী ইসরা'ঈল - wa-ja'alnāhu mathalal libanī isrā'īl)।",
    en: "Jesus was nothing more than a devoted servant upon whom We bestowed divine grace, and We designated him as an extraordinary sign and exemplar for the Children of Israel.",
    core_bn: "ঈসা (আ.)-এর খাঁটি দাসত্ব ও ঐশী নিদর্শন হিসেবে মর্যাদা",
    core_en: "Rejection of divinity: Jesus as a recipient of grace and a miraculous paradigm",
    meta_bn: "কুরআন খ্রিস্টীয় দেবত্বারোপ এবং পৌত্তলিক ভ্রান্তি উভয়কেই প্রত্যাখ্যান করে ঈসা (আ.)-কে স্রষ্টার সম্মানিত বান্দা ও সুস্পষ্ট অলৌকিক নিদর্শন হিসেবে স্পষ্ট করেছে।",
    meta_en: "Monotheistic ontological clarity: stripping supernatural mythological projections while affirming prophetic excellence and empirical sign-value.",
    lexicon: "عَبْدٌ (abdun): a servant, created being; أَنْعَمْنَا عَلَيْهِ (an'amnā 'alayh): We bestowed grace upon him; مَثَلًا (mathalā): a paradigm, an exemplary proof."
  },
  61: {
    bn: "আর নিশ্চয় ঈসার দৃষ্টান্ত ও আগমন পুনরুত্থান ও মহাপ্রলয়ের আগমনী ঘণ্টার এক নিশ্চিত বৈজ্ঞানিক নিদর্শন ('ইলমুল লিস-সা'আহ - 'ilmul lis-sā'ah); অতএব তোমরা এ বিষয়ে কখনোই সন্দেহ পোষণ করো না (ফালা তামতারুন্না বিহা - falā tamtarunna bihā) এবং আমার অনুসরণ করো; এটাই পরম সরল ও ভারসাম্যপূর্ণ পথ (হাযা সিরাতুম মুস্তাক্বীম - hādhā ṣirāṭum mustaqīm)।",
    en: "And indeed, this revelation and Jesus's emergence represent definitive empirical knowledge concerning the Final Cosmic Hour; therefore harbor zero skepticism regarding its arrival, and follow My guidance; this is the optimal rectilinear pathway.",
    core_bn: "মহাপ্রলয়ের সুস্পষ্ট বৈজ্ঞানিক আলামত ও সন্দেহের অবসান",
    core_en: "Definitive marker of universal convergence (the Hour) and the rectilinear path",
    meta_bn: "ইতিহাস ও সৃষ্টির সমাপ্তিলগ্ন এক সুনির্দিষ্ট নিয়মে বাঁধা; পুনরুত্থানের বিষয়টি কোনো রূপকথা নয়, বরং মহাবিশ্বের পরম পরিণতির অবশ্যম্ভাবী বৈজ্ঞানিক পরিণতি।",
    meta_en: "Cosmic entropy threshold: terminal convergence toward the Hour represents an absolute thermodynamic singularity demanding ontological preparedness.",
    lexicon: "عِلْمٌ لِّلسَّاعَةِ ('ilmul lis-sā'ah): verifiable knowledge/marker of the Hour; لَا تَمْتَرُنَّ (lā tamtarunna): do not doubt, harbor no skepticism; صِرَاطٌ مُّسْتَقِيمٌ: rectilinear, optimal path."
  },
  62: {
    bn: "আর শয়তানের নেতিবাচক প্ররোচনা যেন তোমাদেরকে কিছুতেই সত্য পথ থেকে বিভ্রান্ত ও বিচ্যুত করতে না পারে (ওয়া লা ইয়াসুদ্দান্নাকুমুশ শায়তান - wa-lā yaṣuddannakumu sh-shayṭān); নিশ্চয় সে তোমাদের সুস্পষ্ট ও প্রকাশ্য শত্রু ('আদুওউম মুবীন - 'aduwwum mubīn)।",
    en: "And never let Satanic deception divert you from the truth; indeed, he is unto you an overt, declared adversary.",
    core_bn: "শয়তানের বিভ্রান্তি থেকে সতর্কীকরণ ও প্রকাশ্য শত্রুতা",
    core_en: "Psychological immunization against deceptive diversion by the declared adversary",
    meta_bn: "মানুষের অবচেতন প্রবৃত্তিকে অপব্যবহার করে সত্য থেকে সরিয়ে দেওয়াই শয়তানের প্রধান কৌশল; এর বিরুদ্ধে সার্বক্ষণিক সচেতনতাই মুক্তির পথ।",
    meta_en: "Cognitive defense: recognizing malicious cognitive interference (Shaytan) preserves ethical vector and prevents systemic subversion.",
    lexicon: "لَا يَصُدَّنَّكُمُ (lā yaṣuddannakum): let him not divert/obstruct you; عَدُوٌّ مُّبِينٌ ('aduwwum mubīn): an overt, manifest enemy."
  },
  65: {
    bn: "অতঃপর তাদের মধ্য থেকে বিভিন্ন দল-উপদল নিজেদের মধ্যে তীব্র মতভেদে লিপ্ত হলো (ফাখতালাফাল আহযাবু মিম বায়নাহিম - fakhtalafa l-aḥzābu mim baynihim); সুতরাং ধ্বংস ও চরম দুর্ভোগ সেই অত্যাচারী সীমালঙ্ঘনকারীদের জন্য, এক যন্ত্রণাদায়ক দিনের মহাশাস্তির মুখে (ফাওয়ায়েলুল লিল্লাযীনা জ়ালামূ মিন 'আযাবি ইয়াওমিন আলীম - fa-waylul lilladhīna ẓalamū min 'adhābi yawmin alīm)!",
    en: "Yet disparate sectarian factions fractured into bitter dispute among themselves; so woe unto those who perpetrated systemic injustice from the catastrophic torment of an agonizing Day!",
    core_bn: "ধর্মীয় দলবাজি ও মতভেদের মারাত্মক সামাজিক ও পরকালীন পরিণতি",
    core_en: "Sectarian schisms and the inescapable retribution awaiting oppressive dogmatists",
    meta_bn: "সত্যের সরল পথ ছেড়ে মানুষ যখন স্বার্থ ও অহংকারে দলবাজিতে লিপ্ত হয়, তখন সমাজে বিভক্তি ও চূড়ান্ত অবক্ষয় নেমে আসে।",
    meta_en: "Sectarian entropy: ideological splintering motivated by power disputes fragments societal cohesion, precipitating existential collapse.",
    lexicon: "اخْتَلَفَ الْأَحْزَابُ (ikhtalafa l-aḥzāb): the factions differed/fractured; وَيْلٌ لِّلَّذِينَ ظَلَمُوا: woe unto those who committed injustice; عَذَابِ يَوْمٍ أَلِيمٍ: torment of an agonizing day."
  },
  66: {
    bn: "তারা কি কেবল এই অপেক্ষাতেই রয়েছে যে মহাপ্রলয়ের ক্ষণ তাদের ওপর অতর্কিতে এসে আঘাত হানবে (আন তা'তিয়াহুম বাগতাতাও - an ta'tiyahum baghtatan), যখন তারা টেরও পাবে না (ওয়া হুম লা ইয়্যাশ'উরূন - wa-hum lā yash'urūn)?",
    en: "Are they awaiting anything except that the Final Cosmic Hour should strike them suddenly, while they remain entirely unaware and oblivious?",
    core_bn: "মহাপ্রলয়ের অতর্কিত আঘাত ও অসচেতনতার বিপদ",
    core_en: "Sudden onset of cosmic terminal state catching oblivious entities unaware",
    meta_bn: "মহাজাগতিক পরিবর্তন প্রায়শই এক মুহূর্তে ঘটে যায়; অসচেতন মানুষ যখন প্রস্তুতিবিহীন থাকে তখনই সিস্টেমের চূড়ান্ত সমাপন উপস্থিত হয়।",
    meta_en: "Non-linear phase transitions: systemic collapse (the Hour) executes abruptly without subjective sensory forewarning for uncalibrated observers.",
    lexicon: "بَغْتَةً (baghtatan): suddenly, unexpectedly, instantaneously; لَا يَشْعُرُونَ (lā yash'urūn): they do not perceive/anticipate."
  },
  67: {
    bn: "সেই দিনে অন্তরঙ্গ বন্ধুরাও একে অপরের ঘোর শত্রুতে পরিণত হবে (আল-আখিল্লা'উ ইয়াওমা'ইযিম বা'দুহুম লিবা'দিন 'আদুওউন - al-akhillā'u yawma'idhim ba'ḍuhum liba'ḍin 'aduww), কেবল সচেতন আল্লাহভীরু মুত্তাকিরা ব্যতীত (ইল্লাল মুত্তাক্বীন - illal-muttaqīn)।",
    en: "Intimate worldly companions on that Day will transform into mutual enemies, except the firewall-protected, conscientiously disciplined entities (Al-Muttaqin).",
    core_bn: "পার্থিব অসৎ বন্ধুত্বের বৈরিতায় রূপান্তর এবং তাকওয়ার স্থায়ী বন্ধন",
    core_en: "Inversion of superficial camaraderie into terminal hostility versus the permanent bond of Muttaqin",
    meta_bn: "স্বার্থ বা অন্যায়ের ভিত্তিতে গড়ে ওঠা বন্ধুত্ব পরকালে তীব্র ঘৃণায় রূপান্তরিত হবে; কেবল সততা ও নীতিবোধের ভিত্তিতে গড়া সম্পর্কই অনন্তকাল টিকে থাকবে।",
    meta_en: "Relational volatility: bonds forged upon mutual corruption convert to volatile hostility when mutual culpability is audited; only principled integrity (Taqwa) preserves coherence.",
    lexicon: "الْأَخِلَّاءُ (al-akhillā'): intimate friends, close companions; عَدُوٌّ ('aduww): hostile enemy; إِلَّا الْمُتَّقِينَ: except the firewall-protected/righteous."
  },
  68: {
    bn: "তাদেরকে বলা হবে: 'হে আমার অনুগত বান্দাগণ! আজকের দিনে তোমাদের কোনো ভয় নেই (লা খাওফুন 'আলাইকুমুল ইয়াওম - lā khawfun 'alaykumu l-yawm), আর না তোমরা বিন্দুমাত্র দুঃখিত ও হতাশ হবে (ওয়া লা আনতুম তাহযানূন - wa-lā antum taḥzanūn);",
    en: "It will be proclaimed unto them: 'O My devoted servants! Zero fear shall compromise you this Day, nor shall you experience any grief or sorrow;",
    core_bn: "পরম নিরাপত্তা ও সকল মানসিক বেদনার অবসান",
    core_en: "Absolute ontological security: complete eradication of fear and remorse",
    meta_bn: "মুত্তাকিদের জন্য আখিরাত হলো সমস্ত অনিশ্চয়তা ও মনস্তাত্ত্বিক যন্ত্রণার চিরতরে অবসান—এক পরম প্রশান্তির রাজ্য।",
    meta_en: "Psychological stabilization: elimination of existential dread (Khawf) and chronic remorse (Huzn) in the optimized eternal domain.",
    lexicon: "يَا عِبَادِ (yā 'ibād): O My servants; لَا خَوْفٌ عَلَيْكُمُ (lā khawfun 'alaykum): no fear shall be upon you; لَا أَنتُمْ تَحْزَنُونَ: nor will you grieve."
  },
  69: {
    bn: "যারা আমাদের আয়াত ও বৈজ্ঞানিক নিদর্শনে দৃঢ় বিশ্বাস স্থাপন করেছিল (আল্লাযীনা আমানূ বি'আয়াতিনা - alladhīna āmanū bi-āyātinā) এবং পরম আনুগত্যে আত্মসমর্পণকারী ছিল (ওয়া কানূ মুসলিমীন - wa-kānū muslimīn)।",
    en: "Those who verified and trusted Our signs with absolute conviction, and were consciously surrendered in total harmony with universal law.'",
    core_bn: "ঐশী নিদর্শনে বিশ্বাস ও সচেতন আত্মসমর্পণ",
    core_en: "Cognitive validation of universal signs aligned with systemic surrender",
    meta_bn: "জ্ঞানভিত্তিক বিশ্বাস এবং কর্মের মাধ্যমে স্রষ্টার নিয়মের কাছে সম্পূর্ণ আত্মসমর্পণই হলো পরকালীন স্থায়ী মুক্তির একমাত্র মাপকাঠি।",
    meta_en: "Systemic alignment: cognitive validation (Iman) fused with operational compliance (Islam) secures harmonic integration into ultimate reality.",
    lexicon: "ءَامَنُوا بِـَٔايَاتِنَا: believed in Our empirical signs/revelations; مُسْلِمِينَ (muslimīn): surrendered, harmoniously compliant."
  },
  71: {
    bn: "তাদের সম্মুখে চক্রাকারে পরিবেশন করা হবে স্বর্ণনির্মিত সুরম্য থালা ও পানপাত্র (ইউতাফু 'আলাইহিম বিসিহাফিম মিন যাহাবিব ওয়া আকওয়াব - yuṭāfu 'alayhim bi-ṣiḥāfim min dhahabiw wa-akwāb); আর সেখানে উপস্থিত থাকবে এমন সব উপভোগ্য উপাদান যা মানবচেতনা কামনা করে এবং যা দৃষ্টিকে পরম তৃপ্তি দেয় (ওয়া ফীহা মা তাশতাহীহিল আনফুসু ওয়া তালাযযুল আ'ইউন - wa-fīhā mā tashtahīhi l-anfusu wa-taladhdhu l-a'yun); আর তোমরা সেখানে অনন্তকাল অবস্থান করবে (ওয়া আনতুম ফীহা খালিদূন - wa-antum fīhā khālidūn)।",
    en: "Golden platters and luminous goblets will be circulated among them; and therein is whatever conscious souls deeply yearn for and whatever brings sublime ecstasy unto the eyes; and you shall abide therein eternally.",
    core_bn: "জান্নাতের পরম নান্দনিক সুখ ও অনন্ত স্থায়িত্ব",
    core_en: "Sublime sensory fulfillment and eternal equilibrium in the transcendent domain",
    meta_bn: "জান্নাত হলো এমন এক পরম ভারসাম্যের জগৎ যেখানে মানুষের মানসিক আকাঙ্ক্ষা এবং নান্দনিক পরিতৃপ্তি কোনো সীমাবদ্ধতা ছাড়াই চিরস্থায়ী হয়।",
    meta_en: "Optimal entropy-free state: total fulfillment of cognitive and sensory matrices (tashtahihi al-anfus) sustained across indefinite temporal duration (Khalidun).",
    lexicon: "صِحَافٍ مِّن ذَهَبٍ (ṣiḥāfin min dhahab): platters of gold; تَشْتَهِيهِ الْأَنفُسُ: souls desire/crave; تَلَذُّ الْأَعْيُنُ: eyes delight/relish; خَالِدُونَ (khālidūn): eternal dwellers."
  },
  73: {
    bn: "তোমাদের জন্য সেখানে রয়েছে অফুরন্ত ফলমূল ও পুষ্টিকর খাদ্যসম্ভার (লাকুম ফীহা ফাকিহাতুন কাছীরহ - lakum fīhā fākihatun kathīrah), যা থেকে তোমরা তৃপ্তির সাথে আহার করবে (মিনহা তা'কুলূন - minhā ta'kulūn)।",
    en: "Therein for you is an inexhaustible diversity of wholesome fruits from which you shall partake in perpetual nourishment.",
    core_bn: "অনন্ত প্রাচুর্যের পুষ্টি ও সতেজ ফলমূল",
    core_en: "Infinite biological abundance and exquisite nutritional variety",
    meta_bn: "পার্থিব খাদ্যের মতো সেখানে কোনো অভাব বা ক্ষতিকর পার্শ্বপ্রতিক্রিয়া থাকবে না; তা হবে নিখুঁত সতেজতা ও তৃপ্তির উৎস।",
    meta_en: "Exquisite nutritional entropy-free consumption: non-depleting biochemical nourishment engineered for ultimate sensorial delight.",
    lexicon: "فَاكِهَةٌ كَثِيرَةٌ (fākihatun kathīrah): abundant, varied fruits; تَأْكُلُونَ (ta'kulūn): you eat/consume."
  },
  75: {
    bn: "তাদের থেকে এই কঠোর শাস্তি কখনো শিথিল বা লাঘব করা হবে না (লা ইউফাত্তারু 'আনহুম - lā yufattaru 'anhum), এবং তারা এতে চরম হতাশায় নিমজ্জিত থাকবে (ওয়া হুম ফীহি মুবলিসূন - wa-hum fīhi mublisūn)।",
    en: "The punitive consequence will never be attenuated for them, and therein they shall remain trapped in desolate, silent despair.",
    core_bn: "শাস্তির অবিরাম তীব্রতা ও চরম হতাশা",
    core_en: "Unmitigated punitive retribution and terminal cognitive despair (Mublisun)",
    meta_bn: "অনুতাপহীন অপরাধীদের শাস্তি কখনো কোনো বিরতি পায় না, কারণ তারা নিজেদের মনোজগৎকে চিরতরে অন্ধকারে আবদ্ধ করে ফেলেছে।",
    meta_en: "Non-attenuation of entropic punishment: continuous dissipation of negative energy states with zero mitigation, inducing irreversible cognitive collapse (Mublisun).",
    lexicon: "لَا يُفَتَّرُ (lā yufattar): is not mitigated/alleviated/relaxed; مُبْلِسُونَ (mublisūn): dumbfounded in despair, utterly hopeless."
  },
  76: {
    bn: "আর আমরা তাদের ওপর বিন্দুমাত্র জুলুম বা অবিচার করিনি (ওয়া মা জ়ালামনাহুম - wa-mā ẓalamnāhum), বরং তারা নিজেরাই নিজেদের ওপর জুলুমকারী ছিল (ওয়া লাকিন কানূ হুমুজ় জ়ালিমীন - wa-lākin kānū humu ẓ-ẓālimīn)।",
    en: "And We did them zero injustice; but it was they themselves who systematically generated oppression and self-destruction.",
    core_bn: "ঐশী অবিচারের অনুপস্থিতি ও মানুষের আত্মবিধ্বংসী কর্মফল",
    core_en: "Absolute absence of divine injustice: intrinsic self-infliction of ruin",
    meta_bn: "জাহান্নামের শাস্তি কোনো প্রতিশোধমূলক অবিচার নয়, বরং মানুষের নিজের করা অপকর্ম ও ধ্বংসাত্মক পছন্দের অবশ্যম্ভাবী প্রতিফলন।",
    meta_en: "Conservation of ethical causality: punitive outcomes are strictly reflective outputs of human inputs; the system maintains zero intrinsic malevolence.",
    lexicon: "مَا ظَلَمْنَاهُمْ (mā ẓalamnāhum): We wronged them not; كَانُوا هُمُ الظَّالِمِينَ: they themselves were the unjust perpetrators."
  },
  78: {
    bn: "আমরা তো তোমাদের কাছে অকাট্য পরম সত্য নিয়ে উপস্থিত হয়েছিলাম (লাক্বাদ জি'নাকুম বিল হাক্ক - laqad ji'nākum bil-ḥaqq), কিন্তু তোমাদের অধিকাংশ লোকই সত্যের প্রতি অনীহা ও চরম বিদ্বেষ পোষণ করতে (ওয়া লাকিন্না আকছারাকুম লিল হাক্কি কারিহূন - wa-lākinna aktharakum lil-ḥaqqi kārihūn)।",
    en: "We certainly presented the foundational truth directly unto you, but the overwhelming majority of you were pathologically averse to the truth.",
    core_bn: "অকাট্য সত্যের উপস্থিতি বনাম সংখ্যাগরিষ্ঠের সত্যবিদ্বেষ",
    core_en: "Psychological aversion to objective truth by cognitive dogmatists",
    meta_bn: "সত্যের অভাবের কারণে মানুষ বিভ্রান্ত হয় না, বরং মনের সংকীর্ণতা ও ব্যক্তিগত স্বার্থহানির ভয়ে মানুষ সত্যকে ঘৃণা করতে শুরু করে।",
    meta_en: "Cognitive resistance: truth-aversion (Karihun) stems from narcissistic preservation of ego structures against objective empirical disruption.",
    lexicon: "جِئْنَاكُم بِالْحَقِّ: We brought you the foundational truth; كَارِهُونَ (kārihūn): averse, loathing, resistant."
  },
  80: {
    bn: "তারা কি ধারণা করে যে আমরা তাদের গোপন ষড়যন্ত্র ও ফিসফিস পরামর্শ শুনতে পাই না (আম ইয়াহসাবূনা আন্না লা নাসমা'উ সিররাহুম ওয়া নাজওয়াহুম - am yaḥsabūna annā lā nasma'u sirrahum wa-najwāhum)? অবশ্যই আমরা শুনি! আর আমাদের তত্ত্বাবধায়ক ফেরেশতারা সার্বক্ষণিকভাবে তাদের পাশে থেকে সবকিছু লিপিবদ্ধ করছে (ওয়া রুসুলুনা লাদাইহিম ইয়াকতুবূন - wa-rusulunā ladayhim yaktubūn)।",
    en: "Do they presume that We perceive not their concealed thoughts and clandestine conspiracies? Verily, We do; and Our celestial recorders stationed right beside them are actively logging every data-point!",
    core_bn: "গোপন ষড়যন্ত্রের অবধারিত পর্যবেক্ষণ ও নির্ভুল ডাটা লগিং",
    core_en: "Omniscient surveillance: absolute acoustic recording and data logging of clandestine conspiracies",
    meta_bn: "মানুষ গোপনে যা ভাবে বা ষড়যন্ত্র করে, তার কোনো কিছুই মহাজাগতিক পর্যবেক্ষণ ব্যবস্থার আড়ালে থাকে না; প্রতিটি তথ্য পরম নিখুঁতভাবে সংরক্ষিত হয়।",
    meta_en: "Comprehensive information preservation: subterranean human conspiracies undergo quantum-level logging and verification by celestial observers.",
    lexicon: "سِرَّهُمْ وَنَجْوَاهُم (sirrahum wa-najwāhum): their secrets and private conspiracies; يَكْتُبُونَ (yaktubūn): they record, log with precision."
  },
  81: {
    bn: "আপনি বলুন: 'পরম দয়াময় আল্লাহর যদি কোনো সন্তান থাকত (ইন কানা লির-রাহমানি ওয়ালাদুন - in kāna lir-raḥmāni walad), তবে আমিই হতাম তার সর্বপ্রথম আনুগত্যকারী ও উপাসক (ফা-আনা আউওয়ালুল 'আবিদীন - fa-ana awwalu l-'ābidīn)।'",
    en: "Say: 'Were there a child attributed in truth to the Most Merciful, I would have been the foremost to worship and serve it!'",
    core_bn: "যৌক্তিক শর্ত ও চরম একেশ্বরবাদী প্রমাণের সাবলীলতা",
    core_en: "Hypothetical reduction: demonstrating absolute readiness to bow to truth wherever proven",
    meta_bn: "রাসুল (সা.)-এর এই উক্তি প্রমাণ করে যে ইসলাম অন্ধ জেদ নয়, বরং সত্যের প্রতি শর্তহীন আনুগত্য শেখায়; যেহেতু স্রষ্টার সন্তান হওয়া যৌক্তিকভাবে ও সৃষ্টিগতভাবে অসম্ভব, তাই কেবল এক স্রষ্টাই উপাস্য।",
    meta_en: "Logical reductio ad absurdum: expressing hypothetical readiness to submit to empirical truth unmasks the complete metaphysical impossibility of divine biological progeny.",
    lexicon: "إِن كَانَ لِلرَّحْمَـٰنِ وَلَدٌ: if the Most Merciful had a child; أَوَّلُ الْعَابِدِينَ: foremost of worshippers/servants."
  },
  83: {
    bn: "অতএব তাদেরকে বিভ্রান্তির কূটতর্কে মগ্ন থাকতে দিন এবং খেলাধুলায় মেতে থাকতে দিন (ফাযারহুম ইয়াহূদূ ওয়া ইয়াল'আবূ - fadharhum yakhūḍū wa-yal'abū), যে পর্যন্ত না তারা সেই অবধারিত দিবসের মুখোমুখি হয় যার প্রতিশ্রুতি তাদের দেওয়া হয়েছে (হাত্তা ইউলাক্বূ ইয়াওমাহুমুল্লাযী ইউ'আদূন - ḥattā yulāqū yawmahumu lladhī yū'adūn)।",
    en: "Therefore leave them to plunge into argumentative sophistry and amuse themselves until they collide with their appointed Day which they are guaranteed.",
    core_bn: "কূটতর্ককারীদের ছাড় দেওয়া ও অবধারিত পরিণতির মুখোমুখি হওয়া",
    core_en: "Strategic disengagement: leaving frivolous sophists to encounter their deterministic day of reckoning",
    meta_bn: "যারা সত্য বুঝতে চায় না তাদের সাথে নিরর্থক তর্ক না করে সময়ের নিয়মে তাদের অনিবার্য কর্মফলের মুখোমুখি হতে দেওয়া উচিত।",
    meta_en: "Systemic detachment: finite computational effort should not be squandered on bad-faith sophistry; entropic outcomes inevitably execute upon the timeline.",
    lexicon: "يَخُوضُوا وَيَلْعَبُوا (yakhūḍū wa-yal'abū): plunge into idle disputes and play frivolously; يُلَاقُوا يَوْمَهُمُ: they encounter their Day."
  },
  89: {
    bn: "অতএব আপনি তাদেরকে উপেক্ষা করে ধৈর্য প্রদর্শন করুন (ফাসফাহ 'আনহুম - fasfaḥ 'anhum) এবং বলুন: 'শান্তি!' (ওয়া ক্বুল সালাম - wa-qul salām); অতঃপর অচিরেই তারা তাদের কৃতকর্মের চূড়ান্ত পরিণতি জানতে পারবে (ফাসাওফা ইয়া'লামূন - fa-sawfa ya'lamūn)।",
    en: "Therefore turn away from them with magnanimous forbearance, and declare: 'Peace!' For soon they shall definitively realize the consequences of their choices.",
    core_bn: "উদার ক্ষমা, শান্তির বার্তা ও পরিণতির অনিবার্য উপলব্ধি",
    core_en: "Magnanimous disengagement: proactive peaceful coexistence pending systemic outcome",
    meta_bn: "অসৎ ও আগ্রাসী বিরোধীদের প্রতিও শান্তির বার্তা দেওয়া মহৎ চরিত্রের ভূষণ; সত্য তার নিজের প্রমাণ নিজেই প্রতিষ্ঠা করবে।",
    meta_en: "Ethical asymmetry: extending greeting of peace (Salam) and noble forbearance (Safh) avoids destructive escalation, allowing cosmic justice to adjudicate.",
    lexicon: "فَاصْفَحْ عَنْهُمْ (fasfaḥ 'anhum): turn aside with forbearance, pardon magnanimously; قُلْ سَلَامٌ (qul salām): say peace; فَسَوْفَ يَعْلَمُونَ: soon they will know."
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

// Clean any bracket remnants across all ayahs in Surah 43
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 43 (Part 2).`);

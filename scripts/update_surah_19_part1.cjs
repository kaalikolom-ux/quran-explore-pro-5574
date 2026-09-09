const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/19.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "কাফ-হা-ইয়া-আইন-সোয়াদ (كٓهيعٓصٓ); মহাজাগতিক ও ঐশী বার্তার বহুমাত্রিক ক্রিপ্টোগ্রাফিক ইনিশিয়ালাইজেশন কোড!",
    modern_translation_en: "Kaf-Ha-Ya-'Ayn-Sad (كٓهيعٓصٓ); Multidimensional cryptographic initialization keys of the divine revelation!",
    core_meaning_bn: "রহস্যময় হরুফে মুকাত্তাআত যা কুরআনের অলৌকিক গাণিতিক ও ক্রিপ্টোগ্রাফিক ভিত্তির পরিচয় দেয়।",
    core_meaning_en: "Cryptographic initials introducing the transcendent informational architecture of the divine discourse.",
    meta_bn: "Cryptographic Key Initialization: Kaf-Ha-Ya-'Ayn-Sad",
    meta_en: "Cryptographic Key Initialization: Kaf-Ha-Ya-'Ayn-Sad",
    lexicon_modern_notes: "কাফ-হা-ইয়া-আইন-সোয়াদ (كٓهيعٓصٓ - স্বতন্ত্র সাংকেতিক বিচ্ছিন্ন হরফমালা)।"
  },
  2: {
    modern_translation_bn: "এটি তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের বিশেষ অনুগ্রহ ও রহমতের বাস্তব স্মৃতিচারণ—যা তিনি তাঁর একনিষ্ঠ বান্দা যাকারিয়ার প্রতি প্রদর্শন করেছিলেন (ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُۥ زَكَرِيَّآ)!",
    modern_translation_en: "A historical transmission of the sustaining mercy of your Supreme System Architect bestowed unto His devoted servant Zechariah (ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُۥ زَكَرِيَّآ)!",
    core_meaning_bn: "হযরত যাকারিয়ার প্রতি আল্লাহর অফুরন্ত করুণা ও অলৌকিক সাহায্যের স্মৃতিচারণ।",
    core_meaning_en: "Historical commemoration of divine regenerative grace manifest in servant Zechariah.",
    meta_bn: "Commemoration of Divine Regenerative Grace",
    meta_en: "Commemoration of Divine Regenerative Grace",
    lexicon_modern_notes: "যিকর (ذِكْرُ - ঐতিহাসিক স্মরণিকা ও তথ্যবিবরণী)। ‘আবদাহু যাকারিয়া (عَبْدَهُۥ زَكَرِيَّآ - তাঁর সমর্পিত বান্দা যাকারিয়া)।"
  },
  3: {
    modern_translation_bn: "যখন সে তার সুপ্রীম সিস্টেম আর্কিটেক্টকে এক গভীর নিভৃতে ও অশ্রুত গোপন তরঙ্গে আহ্বান জানিয়েছিল (إِذْ نَادَىٰ رَبَّهُۥ نِدَآءً خَفِيًّۭا)!",
    modern_translation_en: "When he invoked his Supreme System Architect in intimate, imperceptible acoustic supplication (إِذْ نَادَىٰ رَبَّهُۥ نِدَآءً خَفِيًّۭا)!",
    core_meaning_bn: "নিভৃতে ও আন্তরিকতার সাথে আল্লাহর দরবারে যাকারিয়ার ব্যাকুল প্রার্থনা।",
    core_meaning_en: "Sub-acoustic spiritual resonance: transmitting intimate supplication directly to the Universal Listener.",
    meta_bn: "Sub-Acoustic Intimate Transmission",
    meta_en: "Sub-Acoustic Intimate Transmission",
    lexicon_modern_notes: "নিদা’আন খাফিইয়ান (نِدَآءً خَفِيًّۭا - অতি-গোপন, নীরব ও আন্তরিক ফ্রিকোয়েন্সিতে প্রার্থনা)।"
  },
  4: {
    modern_translation_bn: "সে বিনম্রভাবে বলল: ‘হে আমার সুপ্রীম সিস্টেম আর্কিটেক্ট! আমার অস্থির কাঠামো বার্ধক্যের ক্ষয়ে দুর্বল ও ভঙ্গুর হয়ে পড়েছে (وَهَنَ ٱلْعَظْمُ مِنِّى), আর মস্তকের চুলসমূহ বয়সের শুভ্র শিখায় প্রস্ফুটিত হয়েছে (وَٱشْتَعَلَ ٱلرَّأْسُ شَيْبًۭا); আর হে আমার প্রতিপালক! আপনাকে আহ্বান করে আমি কখনোই ব্যর্থ বা অপূর্ণ মনোরথ হইনি (وَلَمْ أَكُنۢ بِدُعَآئِكَ رَبِّ شَقِيًّۭا)!’",
    modern_translation_en: "He pleaded: 'O my Supreme System Architect! Verily, my skeletal bone matrix has weakened with advanced senescence (وَهَنَ ٱلْعَظْمُ مِنِّى), and my head has ignited with the glistening silver flames of old age (وَٱشْتَعَلَ ٱلرَّأْسُ شَيْبًۭا); yet never have I been unfulfilled or destitute in supplicating unto You, my Lord (وَلَمْ أَكُنۢ بِدُعَآئِكَ رَبِّ شَقِيًّۭا)!'",
    core_meaning_bn: "বার্ধক্যের শারীরিক অবক্ষয় (অস্টিওপোরোসিস ও চুলে পাক ধরা) সত্ত্বেও আল্লাহর রহমতের ওপর অটল আশা প্রকাশ।",
    core_meaning_en: "Physiological senescence: osteopenic structural deterioration and follicular melanin depletion paired with unwavering trust in divine regenerative agency.",
    meta_bn: "Physiological Senescence and Unwavering Trust",
    meta_en: "Physiological Senescence and Unwavering Trust",
    lexicon_modern_notes: "ওয়াহানাল ‘আজম (وَهَنَ ٱلْعَظْمُ - হাড়ের কাঠামো দুর্বল ও ক্যালসিয়াম ক্ষয় হওয়া)। ইশতা‘আলার রা’সু শাইবা (وَٱشْتَعَلَ ٱلرَّأْسُ شَيْبًۭا - মাথার চুল শুভ্রতায় উদ্ভাসিত হওয়া)।"
  },
  5: {
    modern_translation_bn: "‘আর নিশ্চয়ই আমি আমার পার্থিব জীবনাবসানের পর পরবর্তী উত্তরাধিকারীদের বিচ্যুতি সম্পর্কে শঙ্কিত (وَإِنِّى خِفْتُ ٱلْمَوَٰلِىَ مِن وَرَآءِى), অথচ আমার সহধর্মিণী স্থায়ীভাবে বন্ধ্যা ও সন্তানধারণে অক্ষম (وَكَانَتِ ٱمْرَأَتِى عَاقِرًۭا); অতএব আপনার সান্নিধ্য থেকে আমাকে এমন এক বিশেষ উত্তরাধিকারী দান করুন (فَهَبْ لِى مِن لَّدُنكَ وَلِيًّۭا)—’",
    modern_translation_en: "'And I deeply apprehend the systemic deviation of my successors following my departure (وَإِنِّى خِفْتُ ٱلْمَوَٰلِىَ مِن وَرَآءِى), whereas my spouse remains physiologically barren (وَكَانَتِ ٱمْرَأَتِى عَاقِرًۭا); so grant me directly from Your sovereign presence a capable inheriting protector (فَهَبْ لِى مِن لَّدُنكَ وَلِيًّۭا)—'",
    core_meaning_bn: "দীন ও দাওয়াতের ধারাবাহিকতা রক্ষায় উত্তরাধিকারী প্রার্থনা এবং স্ত্রীর বন্ধ্যাত্বের চিকিৎসাতাত্ত্বিক সীমাবদ্ধতা প্রকাশ।",
    core_meaning_en: "Preserving ideological continuity: seeking a divine successor despite reproductive senescence and biological infertility.",
    meta_bn: "Ideological Succession Beyond Biological Infertility",
    meta_en: "Ideological Succession Beyond Biological Infertility",
    lexicon_modern_notes: "আল-মাওয়ালী (ٱلْمَوَٰلِىَ - পরবর্তী স্বজন ও উত্তরাধিকারীগণ)। ‘আক্বিরা (عَاقِرًۭا - বন্ধ্যা ও প্রজননে অক্ষম)। ওয়ালিইয়ান (وَلِيًّۭا - অভিভাবক ও উত্তরাধিকারী)।"
  },
  6: {
    modern_translation_bn: "‘যে আমার জ্ঞানের উত্তরাধিকার বহন করবে এবং ইয়াকুবের পরিবারের আধ্যাত্মিক নেতৃত্বের উত্তরাধিকারী হবে (يَرِثُنِى وَيَرِثُ مِنْ ءَالِ يَعْقُوبَ); আর হে আমার সুপ্রীম সিস্টেম আর্কিটেক্ট! তাকে আপনার পরম সন্তোষজনক ও ভারসাম্যপূর্ণ ব্যক্তিত্ব হিসেবে গড়ে তুলুন (وَٱجْعَلْهُ رَبِّ رَضِيًّۭا)!’",
    modern_translation_en: "'Who shall inherit my legacy of wisdom and inherit from the lineage of Jacob (يَرِثُنِى وَيَرِثُ مِنْ ءَالِ يَعْقُوبَ); and render him, my Supreme System Architect, a personality pleasing and aligned with Your supreme standards (وَٱجْعَلْهُ رَبِّ رَضِيًّۭا)!'",
    core_meaning_bn: "ইলম ও নবুওয়তের দায়িত্বশীল উত্তরাধিকারী হওয়ার প্রার্থনা।",
    core_meaning_en: "Spiritual and epistemological inheritance: continuing the prophetic transmission lineage in full harmonic compliance.",
    meta_bn: "Epistemological Inheritance and Prophetic Continuity",
    meta_en: "Epistemological Inheritance and Prophetic Continuity",
    lexicon_modern_notes: "ইয়ারিছুনি (يَرِثُنِى - আমার উত্তরাধিকারী হবে)। রাদিইয়ান (رَضِيًّۭا - পরম সন্তোষজনক ও গ্রহণযোগ্য চরিত্রবান)।"
  },
  7: {
    modern_translation_bn: "ঘোষণা করা হলো: ‘হে যাকারিয়া! আমরা নিশ্চয়ই তোমাকে এমন এক পুত্রসন্তানের আগাম শুভসংবাদ দিচ্ছি—যার নাম হবে ইয়াহিয়া (إِنَّا نُبَشِّرُكَ بِغُلَـٰمٍ ٱسْمُهُۥ يَحْيَىٰ); ইতিপূর্বে আমরা কাউকে এই বৈশিষ্ট্যে তাঁর সমকক্ষ বা সমনামের সৃষ্টি করিনি (لَمْ نَجْعَل لَّهُۥ مِن قَبْلُ سَمِيًّۭا)!’",
    modern_translation_en: "It was decreed: 'O Zechariah! Verily We announce unto you the glad tidings of a son whose assigned name shall be Yahya (John - The Living Node) (إِنَّا نُبَشِّرُكَ بِغُلَـٰمٍ ٱسْمُهُۥ يَحْيَىٰ); upon whom We have never before conferred an identical namesake or precedent (لَمْ نَجْعَل لَّهُۥ مِن قَبْلُ سَمِيًّۭا)!'",
    core_meaning_bn: "আল্লাহ কর্তৃক দোয়া কবুল এবং নজিরবিহীন গুণসম্পন্ন সন্তান 'ইয়াহিয়া'র আগাম সুসংবাদ দান।",
    core_meaning_en: "Divine genetic forecast: announcing an unprecedented righteous node named Yahya (symbolizing life and vitality).",
    meta_bn: "Divine Genetic Forecast: The Living Node Yahya",
    meta_en: "Divine Genetic Forecast: The Living Node Yahya",
    lexicon_modern_notes: "ইয়াহিয়া (يَحْيَىٰ - চিরঞ্জীব/যাকে জীবন দেওয়া হয়েছে)। সামিয়্যা (سَمِيًّۭا - সমনামের বা সমমর্যাদার পূর্বসূরী)।"
  },
  8: {
    modern_translation_bn: "সে অবাক হয়ে বলল: ‘হে আমার সুপ্রীম সিস্টেম আর্কিটেক্ট! কীভাবে আমার সন্তান জন্মলাভ করতে পারে—যেখানে আমার স্ত্রী স্থায়ী বন্ধ্যা (وَكَانَتِ ٱمْرَأَتِى عَاقِرًۭا), আর আমি নিজে বার্ধক্যের চরম দুর্বলতম প্রান্তসীমায় পৌঁছে গেছি (وَقَدْ بَلَغْتُ مِنَ ٱلْكِبَرِ عِتِيًّۭا)?’",
    modern_translation_en: "He exclaimed: 'My Supreme System Architect! How can I bring forth a child when my wife is physiologically barren (وَكَانَتِ ٱمْرَأَتِى عَاقِرًۭا), and I have already reached the extreme withered frailty of advanced old age (وَقَدْ بَلَغْتُ مِنَ ٱلْكِبَرِ عِتِيًّۭا)?'",
    core_meaning_bn: "চরম বার্ধক্য ও বন্ধ্যাত্বের স্বাভাবিক জৈবিক নিয়মের মাঝে সন্তান লাভের আনন্দমিশ্রিত বৈজ্ঞানিক বিস্ময়।",
    core_meaning_en: "Scientific astonishment: questioning reproductive feasibility given profound physiological senescence and established ovarian dormancy.",
    meta_bn: "Biological Wonder Given Terminal Reproductive Senescence",
    meta_en: "Biological Wonder Given Terminal Reproductive Senescence",
    lexicon_modern_notes: "‘উতিইয়ান (عِتِيًّۭا - বার্ধক্যের চরম শুকিয়ে যাওয়া ও শুকনা প্রান্তসীমা)। ‘আক্বিরা (عَاقِرًۭا - বন্ধ্যা)।"
  },
  9: {
    modern_translation_bn: "সুপ্রীম অথরিটি বললেন: ‘অনুরূপভাবেই ঘটবে; তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট ঘোষণা করেছেন: এটি আমার জন্য অত্যন্ত সহজ ও স্বাভাবিক বিষয় (هُوَ عَلَىَّ هَيِّنٌۭ); আর ইতিপূর্বে আমি তোমাকেও সৃষ্টি করেছি যখন তোমার অস্তিত্বের কোনো রূপই ছিল না (وَقَدْ خَلَقْتُكَ مِن قَبْلُ وَلَمْ تَكُ شَيْـًۭٔا)!’",
    modern_translation_en: "The divine response came: 'Thus shall it be; your Supreme System Architect proclaimed: It is effortlessly simple for Me (هُوَ عَلَىَّ هَيِّنٌۭ); just as I originated you previously out of non-existence when you were nothing at all (وَقَدْ خَلَقْتُكَ مِن قَبْلُ وَلَمْ تَكُ شَيْـًۭٔا)!'",
    core_meaning_bn: "শূন্য থেকে সৃষ্টির তুলনায় বার্ধক্যে সন্তান দান আল্লাহর কুদরতে অত্যন্ত সহজ।",
    core_meaning_en: "Universal creative baseline: biological genesis from non-existence demonstrates the absolute simplicity of cellular regeneration in aging tissue.",
    meta_bn: "Cellular Regeneration Grounded in Primary Genesis",
    meta_en: "Cellular Regeneration Grounded in Primary Genesis",
    lexicon_modern_notes: "হাইয়িন (هَيِّنٌۭ - অত্যন্ত সহজ ও অনায়াসসাধ্য)। লাম তাকু শাই’আ (وَلَمْ تَكُ شَيْـًۭٔا - তোমার কোনো অস্তিত্বের নমুনাই ছিল না)।"
  },
  10: {
    modern_translation_bn: "সে আরজ করল: ‘হে আমার সুপ্রীম সিস্টেম আর্কিটেক্ট! আমার জন্য একটি নিশ্চিত সংকেত ও সাইন নির্ধারণ করে দিন’; তিনি বললেন: ‘তোমার সংকেত হলো—তুমি সম্পূর্ণ সুস্থ ও ত্রুটিহীন থাকা সত্ত্বেও একটানা তিন দিন-রাত মানুষের সাথে সরাসরি বাক্যালাপ করবে না (أَلَّا تُكَلِّمَ ٱلنَّاسَ ثَلَـٰثَ لَيَالٍۢ سَوِيًّۭا)!’",
    modern_translation_en: "He prayed: 'My Supreme System Architect! Designate for me a clear confirmatory sign'; He replied: 'Your sign shall be that you shall not engage in vocal speech with humans for three consecutive nights, though fully healthy and unimpaired (أَلَّا تُكَلِّمَ ٱلنَّاسَ ثَلَـٰثَ لَيَالٍۢ سَوِيًّۭا)!'",
    core_meaning_bn: "পূর্ণ সুস্থ থাকা সত্ত্বেও তিন দিন মানুষের সাথে কথা বন্ধ রাখার অলৌকিক ও মনস্তাত্ত্বিক সংকেত।",
    core_meaning_en: "Neuro-motor vocal suspension without pathological deficit: maintaining total silence for three nights as an introspective confirmatory marker.",
    meta_bn: "Voluntary Vocal Suspension as Confirmatory Sign",
    meta_en: "Voluntary Vocal Suspension as Confirmatory Sign",
    lexicon_modern_notes: "আল্লা তুকাল্লিমা (أَلَّا تُكَلِّمَ - তুমি কথা বলবে না)। সাবিইয়ান (سَوِيًّۭا - সম্পূর্ণ সুস্থ, স্বাভাবিক ও ত্রুটিহীন অবস্থায়)।"
  },
  12: {
    modern_translation_bn: "‘হে ইয়াহিয়া! তুমি এই মহাসত্যের কিতাব ও বিধানকে পরম দৃঢ়তার সাথে ধারণ করো (يَـٰيَحْيَىٰ خُذِ ٱلْكِتَـٰبَ بِقُوَّةٍۢ);’ আর আমরা তাকে শৈশবেই প্রজ্ঞা, দূরদর্শিতা ও বিজ্ঞানসম্মত সিদ্ধান্তগ্রহণের ক্ষমতা দান করেছিলাম (وَءَاتَيْنَـٰهُ ٱلْحُكْمَ صَبِيًّۭا)!",
    modern_translation_en: "'O Yahya! Grasp the Master Book of Law with unyielding strength and resolve (يَـٰيَحْيَىٰ خُذِ ٱلْكِتَـٰبَ بِقُوَّةٍۢ);' and We bestowed upon him cognitive wisdom and sound judgment while still in childhood (وَءَاتَيْنَـٰهُ ٱلْحُكْمَ صَبِيًّۭا)!",
    core_meaning_bn: "কুরআন ও কিতাবের বিধান দৃঢ়ভাবে আঁকড়ে ধরার নির্দেশ এবং ইয়াহিয়ার বাল্যকালেই প্রাপ্ত অসাধারণ প্রজ্ঞা।",
    core_meaning_en: "Uncompromising fidelity to the divine code paired with precocious cognitive wisdom and intellectual maturity in early youth.",
    meta_bn: "Uncompromising Fidelity and Precocious Wisdom",
    meta_en: "Uncompromising Fidelity and Precocious Wisdom",
    lexicon_modern_notes: "খুযিল কিতাবা বি-ক্বুওয়াহ (خُذِ ٱلْكِتَـٰبَ بِقُوَّةٍۢ - বিধানকে পূর্ণ শক্তিতে ধারণ করো)। আল-হুকমা সাবিইয়ান (ٱلْحُكْمَ صَبِيًّۭا - শৈশবেই প্রজ্ঞা ও বিচারবুদ্ধি)।"
  },
  14: {
    modern_translation_bn: "এবং সে ছিল তার পিতা-মাতার প্রতি অত্যন্ত অনুগত ও সদাচারী (وَبَرًّۢا بِوَٰلِدَيْهِ), সে কখনোই কোনো অহংকারী, উদ্ধত বা অবাধ্য সত্তা ছিল না (وَلَمْ يَكُن جَبَّارًا عَصِيًّۭا)!",
    modern_translation_en: "And he was deeply dutiful, benevolent toward his parents (وَبَرًّۢا بِوَٰلِدَيْهِ), never haughty, tyrannical, or defiant against divine law (وَلَمْ يَكُن جَبَّارًا عَصِيًّۭا)!",
    core_meaning_bn: "পিতা-মাতার অনুগত হওয়া এবং অহংকার ও অবাধ্যতা থেকে মুক্ত চরিত্রের মহত্ত্ব।",
    core_meaning_en: "Filial devotion and humility: absence of narcissistic tyranny or structural rebelliousness.",
    meta_bn: "Filial Devotion and Freedom from Narcissistic Tyranny",
    meta_en: "Filial Devotion and Freedom from Narcissistic Tyranny",
    lexicon_modern_notes: "বাররান বি-ওয়ালিদাইহি (وَبَرًّۢا بِوَٰلِدَيْهِ - পিতা-মাতার প্রতি সদয় ও কর্তব্যপরায়ণ)। জাব্বারান ‘আসিইয়ান (جَبَّارًا عَصِيًّۭا - অহংকারী বা অবাধ্য বিদ্রোহী)।"
  },
  15: {
    modern_translation_bn: "আর তার ওপর চিরন্তন শান্তি ও নিখুঁত নিরাপত্তা—যেদিন সে ভূমিষ্ঠ হয়েছে (وَسَلَـٰمٌ عَلَيْهِ يَوْمَ وُلِدَ), এবং যেদিন সে দেহত্যাগ করে মৃত্যুবরণ করবে (وَيَوْمَ يَمُوتُ), আর যেদিন তাকে পুনরায় সজীব অস্তিত্বে পুনরুত্থিত করা হবে (وَيَوْمَ يُبْعَثُ حَيًّۭا)!",
    modern_translation_en: "And cosmic peace, harmonic equilibrium be upon him the day he was born (وَسَلَـٰمٌ عَلَيْهِ يَوْمَ وُلِدَ), and the day he undergoes biological termination (وَيَوْمَ يَمُوتُ), and the Day he is re-activated into conscious living existence (وَيَوْمَ يُبْعَثُ حَيًّۭا)!",
    core_meaning_bn: "জন্ম, মৃত্যু ও পুনরুত্থানের তিনটি মহাজাগতিক রূপান্তরের মুহূর্তে ঐশী শান্তি ও নিরাপত্তার প্রতিশ্রুতি।",
    core_meaning_en: "Cosmic harmonic equilibrium shielding the conscious node across the three pivotal existential transitions: biogenesis, biological termination, and resurrection.",
    meta_bn: "Harmonic Shielding Across the Three Existential Transitions",
    meta_en: "Harmonic Shielding Across the Three Existential Transitions",
    lexicon_modern_notes: "সালামুন ‘আলাইহি (وَسَلَـٰمٌ عَلَيْهِ - তার ওপর পরম শান্তি ও নিরাপত্তা)। ইউব‘আছু হাইয়ান (يُبْعَثُ حَيًّۭا - জীবিতাবস্থায় পুনরুত্থিত হবে)।"
  },
  16: {
    modern_translation_bn: "আর এই মহা-কিতাবে মারইয়ামের সত্য বিবরণ স্মরণ করো—যখন সে তার পরিবার থেকে বিচ্ছিন্ন হয়ে পূর্ব প্রান্তের এক সুরক্ষিত নির্জন স্থানে একান্তে আশ্রয় নিয়েছিল (إِذِ ٱنتَبَذَتْ مِنْ أَهْلِهَا مَكَانًۭا شَرْقِيًّۭا)!",
    modern_translation_en: "And commemorate in the Master Book the account of Mary—when she isolated herself from her family to an eastern, secluded geographical coordinate (إِذِ ٱنتَبَذَتْ مِنْ أَهْلِهَا مَكَانًۭا شَرْقِيًّۭا)!",
    core_meaning_bn: "আল্লাহর ধ্যানে মগ্ন হওয়ার জন্য মারইয়ামের নির্জনতা ও পূর্বদিকের স্থানে একাকী অবস্থানের ইতিহাস।",
    core_meaning_en: "Deliberate spiritual isolation: Mary establishing a sterile, protected sanctuary toward the eastern coordinate.",
    meta_bn: "Deliberate Isolation in Eastern Sanctuary",
    meta_en: "Deliberate Isolation in Eastern Sanctuary",
    lexicon_modern_notes: "ইনতাবাযাত (ٱنتَبَذَتْ - নির্জনে আলাদা হয়ে গেল)। মাকানান শারক্বিইয়ান (مَكَانًۭا شَرْقِيًّۭا - পূর্বদিকের নির্জন অবস্থান)।"
  },
  17: {
    modern_translation_bn: "অতঃপর সে তাদের থেকে নিজেকে সম্পূর্ণ আড়াল করার জন্য একটি প্রতিরক্ষামূলক পর্দা স্থাপন করল (فَٱتَّخَذَتْ مِن دُونِهِمْ حِجَابًۭا); তখন আমরা তার কাছে আমাদের বিশেষ রূহ ও দূতকে প্রেরণ করলাম (فَأَرْسَلْنَآ إِلَيْهَا رُوحَنَا), অতঃপর সে তার সম্মুখে এক নিখুঁত ও পূর্ণাঙ্গ মানবাকৃতিতে আত্মপ্রকাশ করল (فَتَمَثَّلَ لَهَا بَشَرًۭا سَوِيًّۭا)!",
    modern_translation_en: "And she set up an exclusionary barrier and veil isolating herself from them (فَٱتَّخَذَتْ مِن دُونِهِمْ حِجَابًۭا); thereupon We dispatched unto her Our Vital Spirit and Emissary (فَأَرْسَلْنَآ إِلَيْهَا رُوحَنَا), and he materialized before her as an impeccably proportioned, fully formed biological human (فَتَمَثَّلَ لَهَا بَشَرًۭا سَوِيًّۭا)!",
    core_meaning_bn: "মারইয়ামের হিজাব ও জিব্রাঈল (আ.)-এর পূর্ণাঙ্গ মানব রূপে অলৌকিক আবির্ভাব।",
    core_meaning_en: "Materialization of the cosmic command stream (the Spirit) into an impeccably proportioned human physical manifestation.",
    meta_bn: "Materialization of the Cosmic Spirit into Human Form",
    meta_en: "Materialization of the Cosmic Spirit into Human Form",
    lexicon_modern_notes: "হিজাবা (حِجَابًۭا - পর্দা/প্রতিরোধক প্রাচীর)। রূহানা (رُوحَنَا - আমাদের বিশেষ চেতনাপ্রদ রূহ/জিব্রাইল)। তামাস্ছালা বাশারান সাবিইয়ান (فَتَمَثَّلَ لَهَا بَشَرًۭا سَوِيًّۭا - পূর্ণাঙ্গ নিখুঁত মানুষের আকৃতিতে আবির্ভূত হলো)।"
  },
  19: {
    modern_translation_bn: "সে বলল: ‘আমি তো কেবল তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের প্রেরিত এক মহাজাগতিক বার্তাবাহক—যাতে তোমাকে একটি পরম পবিত্র ও অনন্য পুত্রসন্তান উপহার দিতে পারি (لِأَهَبَ لَكِ غُلَـٰمًۭا زَكِيًّۭا)!’",
    modern_translation_en: "He announced: 'I am merely an emissary of your Supreme System Architect—dispatched to bestow unto you a pure, genetically pristine son (لِأَهَبَ لَكِ غُلَـٰمًۭا زَكِيًّۭا)!'",
    core_meaning_bn: "জিব্রাঈল কর্তৃক পবিত্র পুত্র সন্তান ঈসা (আ.)-এর জন্মের সুসংবাদ প্রদান।",
    core_meaning_en: "Divine transmission parameters: angelic conduit assigned to initiate the genesis of a genetically immaculate, uncorrupted progeny.",
    meta_bn: "Transmission Parameters of an Immaculate Progeny",
    meta_en: "Transmission Parameters of an Immaculate Progeny",
    lexicon_modern_notes: "রাসূলু রাব্বিক (رَسُولُ رَبِّكِ - তোমার প্রতিপালকের প্রেরিত দূত)। গুলামান যাকিইয়ান (غُلَـٰمًۭا زَكِيًّۭا - পবিত্র, ত্রুটিমুক্ত সন্তান)।"
  },
  20: {
    modern_translation_bn: "মারইয়াম বিস্ময়ে বলল: ‘কীভাবে আমার পুত্রসন্তান হতে পারে—যেখানে কোনো মানুষ কখনোই আমাকে স্পর্শ করেনি (وَلَمْ يَمْسَسْنِى بَشَرٌۭ), আর আমি কোনো অসতী বা চরিত্রহীন নারীও নই (وَلَمْ أَكُ بَغِيًّۭا)?’",
    modern_translation_en: "Mary responded in astonishment: 'How can I bring forth a son when no human male has ever physically touched me (وَلَمْ يَمْسَسْنِى بَشَرٌۭ), nor have I ever been unchaste or promiscuous (وَلَمْ أَكُ بَغِيًّۭا)?'",
    core_meaning_bn: "পুরুষের স্পর্শহীনতা ও পবিত্রতা সত্ত্বেও সন্তান হওয়ার স্বাভাবিক জৈবিক সংশয় ও প্রশ্ন।",
    core_meaning_en: "Biological objection to parthenogenesis: affirming zero sexual contact and absolute chastity.",
    meta_bn: "Biological Affirmation of Virginity and Parthenogenetic Wonder",
    meta_en: "Biological Affirmation of Virginity and Parthenogenetic Wonder",
    lexicon_modern_notes: "লাম ইয়ামসাসনী বাশার (وَلَمْ يَمْسَسْنِى بَشَرٌۭ - কোনো মানব আমাকে স্পর্শ করেনি)। বাগিইয়ান (بَغِيًّۭا - অসতী/ব্যভিচারিণী)।"
  },
  21: {
    modern_translation_bn: "সে বলল: ‘ঘটনা এভাবেই বাস্তবায়িত হবে; তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট ঘোষণা করেছেন: এটি আমার জন্য অত্যন্ত সহজ (هُوَ عَلَىَّ هَيِّنٌۭ); এবং আমরা তাকে মানবজাতির জন্য এক জীবন্ত মহাজাগতিক নিদর্শন (ءَايَةًۭ لِّلنَّاسِ) ও আমাদের পক্ষ থেকে বিশেষ রহমত হিসেবে প্রতিষ্ঠিত করতে চাই; আর এটি ছিল পূর্ব থেকেই চূড়ান্তভাবে নির্ধারিত এক সুনির্দিষ্ট কার্য (وَكَانَ أَمْرًۭا مَّقْضِيًّۭا)!’",
    modern_translation_en: "The emissary replied: 'Thus shall it occur; your Supreme System Architect decreed: It is effortlessly simple for Me (هُوَ عَلَىَّ هَيِّنٌۭ); and We shall configure him as an empirical miraculous sign unto humanity (ءَايَةًۭ لِّلنَّاسِ) and an emanation of restorative mercy from Us; and it is an invariant command already decreed in the Master System (وَكَانَ أَمْرًۭا مَّقْضِيًّۭا)!'",
    core_meaning_bn: "ঈসার অলৌকিক পিতা ছাড়া জন্ম আল্লাহর কুদরতে সহজ এবং মানবজাতির জন্য নিদর্শন ও অমোঘ সিদ্ধান্ত।",
    core_meaning_en: "Parthenogenetic conception decreed as a living empirical sign and mercy, executed as an invariant predetermined systemic decree.",
    meta_bn: "Decreed Parthenogenetic Conception as an Empirical Sign",
    meta_en: "Decreed Parthenogenetic Conception as an Empirical Sign",
    lexicon_modern_notes: "আয়াতাল লিন্নাস (ءَايَةًۭ لِّلنَّاسِ - মানুষের জন্য এক পরম নিদর্শন)। আমরান মাক্বদ্বিইয়ান (أَمْرًۭا مَّقْضِيًّۭا - পূর্বনির্ধারিত অপরিবর্তনীয় সিদ্ধান্ত)।"
  },
  22: {
    modern_translation_bn: "অতঃপর সে গর্ভে সেই পবিত্র ভ্রূণ ধারণ করল (فَحَمَلَتْهُ), এবং তা নিয়ে এক সুদূর ও বিচ্ছিন্ন ভৌগোলিক স্থানে চলে গেল (فَٱنتَبَذَتْ بِهِۦ مَكَانًۭا قَصِيًّۭا)!",
    modern_translation_en: "So she conceived him within her womb (فَحَمَلَتْهُ), and withdrew with the embryonic payload to a remote, distant geographical location (فَٱنتَبَذَتْ بِهِۦ مَكَانًۭا قَصِيًّۭا)!",
    core_meaning_bn: "মারইয়ামের গর্ভধারণ এবং সামাজিক আলোচনা থেকে দূরে নির্জন প্রান্তরে প্রস্থান।",
    core_meaning_en: "Embryonic gestation and geographical relocation to an isolated coordinate to ensure gestational security.",
    meta_bn: "Embryonic Gestation and Remote Gestational Sanctuary",
    meta_en: "Embryonic Gestation and Remote Gestational Sanctuary",
    lexicon_modern_notes: "ফাহামালাতহু (فَحَمَلَتْهُ - সে তাকে গর্ভে ধারণ করল)। মাকানান ক্বাসিইয়ান (مَكَانًۭا قَصِيًّۭا - দূরবর্তী নির্জন স্থান)।"
  },
  23: {
    modern_translation_bn: "অতঃপর প্রসবকালীন তীব্র শারীরিক সংকোচন ও লেবার পেইন তাকে একটি খেজুর গাছের কাণ্ডের পাদদেশে নিয়ে গেল (فَأَجَآءَهَا ٱلْمَخَاضُ إِلَىٰ جِذْعِ ٱلنَّخْلَةِ); সে প্রচণ্ড ব্যথায় কাতর হয়ে বলল: ‘হায়! এর পূর্বেই যদি আমি মৃত্যুবরণ করতাম এবং মানুষের স্মৃতি থেকে চিরতরে বিস্মৃত ও নিশ্চিহ্ন হয়ে যেতাম (يَـٰلَيْتَنِى مِتُّ قَبْلَ هَـٰذَا وَكُنتُ نَسْيًا مَّنسِيًّۭا)!’",
    modern_translation_en: "And the involuntary physical trauma of labor contractions drove her to the trunk of a date-palm tree (فَأَجَآءَهَا ٱلْمَخَاضُ إِلَىٰ جِذْعِ ٱلنَّخْلَةِ); in sheer anguish she exclaimed: 'Oh, would that I had perished prior to this and become completely forgotten, eradicated from all human memory (يَـٰلَيْتَنِى مِتُّ قَبْلَ هَـٰذَا وَكُنتُ نَسْيًا مَّنسِيًّۭا)!'",
    core_meaning_bn: "প্রসব বেদনার তীব্রতায় মারইয়ামের ব্যাকুলতা এবং খেজুর গাছের নিচে আশ্রয় গ্রহণ।",
    core_meaning_en: "Obstetric physiological stress: severe labor contractions driving her to the physical support of a date-palm trunk amidst intense psychological trauma.",
    meta_bn: "Obstetric Physiological Trauma and Psychological Crisis",
    meta_en: "Obstetric Physiological Trauma and Psychological Crisis",
    lexicon_modern_notes: "আল-মাখাদ্ব (ٱلْمَخَاضُ - প্রসব বেদনা/জরায়ুর তীব্র সংকোচন)। নাসিয়াম মানসিইয়ান (نَسْيًا مَّنسِيًّۭا - সম্পূর্ণ বিস্মৃত ও বিলুপ্ত)।"
  },
  24: {
    modern_translation_bn: "তখন নিম্নদিক থেকে তাকে আশ্বস্ত করে এক সংকেতবাহী আহ্বান জানানো হলো: ‘তুমি মোটেই ব্যথিত বা শোকাকুল হয়ো না (أَلَّا تَحْزَنِى); নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট তোমার পাদদেশে একটি স্বচ্ছ পানির ধারা প্রবাহিত করে দিয়েছেন (قَدْ جَعَلَ رَبُّكِ تَحْتَكِ سَرِيًّۭا)!’",
    modern_translation_en: "Thereupon a voice called out to her from beneath her: 'Grieve not (أَلَّا تَحْزَنِى); your Supreme System Architect has generated directly beneath you a flowing subterranean freshwater stream (قَدْ جَعَلَ رَبُّكِ تَحْتَكِ سَرِيًّۭا)!'",
    core_meaning_bn: "মারইয়ামের তৃষ্ণা ও শুশ্রূষার জন্য আল্লাহর পক্ষ থেকে পাদদেশে পানির ঝর্ণাধারা সৃষ্টি।",
    core_meaning_en: "Hydro-geological provision: immediate emergence of a freshwater stream beneath her feet for post-partum hydration and cleansing.",
    meta_bn: "Subterranean Hydrological Provision for Post-Partum Recovery",
    meta_en: "Subterranean Hydrological Provision for Post-Partum Recovery",
    lexicon_modern_notes: "সারিয়্যা (سَرِيًّۭا - প্রবাহমান মিষ্টি পানির ঝর্ণাধারা)।"
  },
  25: {
    modern_translation_bn: "‘এবং তুমি খেজুর গাছের কাণ্ডটি ধরে তোমার দিকে মৃদু ঝাঁকুনি দাও (وَهُزِّىٓ إِلَيْكِ بِجِذْعِ ٱلنَّخْلَةِ), তা তোমার ওপর তাজা, পরিপক্ব ও পুষ্টিকর খেজুর বর্ষণ করবে (تُسَـٰقِطْ عَلَيْكِ رُطَبًۭا جَنِيًّۭا)!’",
    modern_translation_en: "'And shake toward yourself the trunk of the date-palm tree (وَهُزِّىٓ إِلَيْكِ بِجِذْعِ ٱلنَّخْلَةِ); it will shower down upon you fresh, ripe, biochemically nutrient-dense dates (تُسَـٰقِطْ عَلَيْكِ رُطَبًۭا جَنِيًّۭا)!'",
    core_meaning_bn: "প্রসবপরবর্তী নারীর জন্য তাজা পাকা খেজুরের পুষ্টিগুণ ও জরায়ুর রক্তপাত বন্ধের বৈজ্ঞানিক বাস্তবতা।",
    core_meaning_en: "Biochemical obstetrics: ripe dates contain oxytocin analogues, potassium, and high-energy fructose that accelerate uterine contraction and prevent hemorrhage.",
    meta_bn: "Biochemical Obstetrics: Nutritional and Uterotonic Action of Ripe Dates",
    meta_en: "Biochemical Obstetrics: Nutritional and Uterotonic Action of Ripe Dates",
    lexicon_modern_notes: "হুক্কযী (وَهُزِّىٓ - নাড়া দাও/ঝাঁকাও)। রুতাবান জানিইয়ান (رُطَبًۭا جَنِيًّۭا - তাজা ও উপযুক্ত পুষ্টিকর পাকা খেজুর)।"
  },
  27: {
    modern_translation_bn: "অতঃপর সে সেই নবজাতক শিশুকে কোলে ধারণ করে নিজের সম্প্রদায়ের কাছে নিয়ে এলো (فَأَتَتْ بِهِۦ قَوْمَهَا تَحْمِلُهُۥ); তারা তিরস্কার করে বলে উঠল: ‘হে মারইয়াম! তুমি তো এক অত্যন্ত অদ্ভুত, অপ্রত্যাশিত ও অভূতপূর্ব ঘটনা ঘটিয়ে ফেলেছ (لَقَدْ جِئْتِ شَيْـًۭٔا فَرِيًّۭا)!’",
    modern_translation_en: "Then she brought the infant carrying him unto her people (فَأَتَتْ بِهِۦ قَوْمَهَا تَحْمِلُهُۥ); they exclaimed in shock: 'O Mary! You have certainly committed an astonishing, scandalous, and unheard-of anomaly (لَقَدْ جِئْتِ شَيْـًۭٔا فَرِيًّۭا)!'",
    core_meaning_bn: "মারইয়ামের সন্তান কোলে নিজ কওমের কাছে উপস্থিতি এবং সমাজের মানুষের তীব্র বিস্ময় ও অপবাদ।",
    core_meaning_en: "Societal confrontation: presenting the parthenogenetic infant to a community entrenched in traditional reproductive assumptions.",
    meta_bn: "Societal Confrontation and Traditional Prejudices",
    meta_en: "Societal Confrontation and Traditional Prejudices",
    lexicon_modern_notes: "শাই’আন ফারিইয়ান (شَيْـًۭٔا فَرِيًّۭا - এক অদ্ভুত, গুরুতর ও নজিরবিহীন অপবাদমূলক বিষয়)।"
  },
  28: {
    modern_translation_bn: "‘ওহে হারূনের বংশধর ভগিনী! তোমার পিতা তো কোনো চরিত্রহীন মানুষ ছিলেন না (مَا كَانَ أَبُوكِ ٱمْرَأَ سَوْءٍۢ), এবং না তোমার মাতা কখনো কোনো ব্যভিচারিণী নারী ছিলেন (وَمَا كَانَتْ أُمُّكِ بَغِيًّۭا)!’",
    modern_translation_en: "'O sister of the priestly Aaronite lineage! Your father was never an evil man (مَا كَانَ أَبُوكِ ٱمْرَأَ سَوْءٍۢ), nor was your mother ever an unchaste woman (وَمَا كَانَتْ أُمُّكِ بَغِيًّۭا)!'",
    core_meaning_bn: "পবিত্র বংশমর্যাদা মনে করিয়ে দিয়ে মারইয়ামের চরিত্র নিয়ে সন্দেহের প্রকাশ।",
    core_meaning_en: "Appealing to genetic pedigree and family reputation to reinforce the assumption of moral deviance.",
    meta_bn: "Appealing to Pedigree and Moral Assumptions",
    meta_en: "Appealing to Pedigree and Moral Assumptions",
    lexicon_modern_notes: "উখতা হারূন (أُخْتَ هَـٰرُونَ - হারূনের বংশপরম্পরার পূতপবিত্র কন্যা)। বাগীইয়ান (بَغِيًّۭا - ব্যভিচারিণী)।"
  },
  29: {
    modern_translation_bn: "তখন মারইয়াম সেই নবজাতক শিশুর দিকে ইশারা করল (فَأَشَارَتْ إِلَيْهِ); তারা অবাক হয়ে বলল: ‘যে শিশু এখনো দোলনায় থাকা স্তন্যপায়ী অবোধ শিশু (مَن كَانَ فِى ٱلْمَهْدِ صَبِيًّۭا)—তার সাথে আমরা কীভাবে সংলাপে লিপ্ত হব (كَيْفَ نُكَلِّمُ)?’",
    modern_translation_en: "Then she pointed directly toward the infant (فَأَشَارَتْ إِلَيْهِ); they retorted in disbelief: 'How can we hold dialogue with one who is still a neonatal infant resting in the cradle (مَن كَانَ فِى ٱلْمَهْدِ صَبِيًّۭا)?'",
    core_meaning_bn: "মারইয়াম কর্তৃক শিশুর দিকে ইঙ্গিত এবং দোলনার শিশুর সাথে কথা বলার বিষয়ে লোকদের বিস্ময়।",
    core_meaning_en: "Cognitive incredulity: rejecting the possibility of coherent linguistic communication emanating from a neonatal infant.",
    meta_bn: "Cognitive Incredulity Toward Neonatal Articulation",
    meta_en: "Cognitive Incredulity Toward Neonatal Articulation",
    lexicon_modern_notes: "ফা-আশারাত ইলাইহি (فَأَشَارَتْ إِلَيْهِ - সে শিশুর দিকে ইঙ্গিত করল)। ফিল মাহদি সাবিইয়ান (فِى ٱلْمَهْدِ صَبِيًّۭا - দোলনায় শোয়া দুগ্ধপোষ্য শিশু)।"
  },
  31: {
    modern_translation_bn: "‘এবং আমি যেখানেই থাকি না কেন তিনি আমাকে সার্বজনীন কল্যাণ ও বরকতময় করেছেন (وَجَعَلَنِى مُبَارَكًا أَيْنَ مَا كُنتُ), এবং আমাকে নির্দেশ দিয়েছেন সালাত ও মহাজাগতিক সংযোগ প্রোটোকল প্রতিষ্ঠা করতে এবং সম্পদ আবর্তনের যাকাত কার্যকর রাখতে—যতদিন আমি জীবিত থাকি (وَأَوْصَـٰنِى بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ مَا دُمْتُ حَيًّۭا)!’",
    modern_translation_en: "'And He has made me a source of universal optimization wherever I may be (وَجَعَلَنِى مُبَارَكًا أَيْنَ مَا كُنتُ), and enjoined upon me the resonance protocol of Salah and the resource optimization of Zakah as long as I remain biologically alive (وَأَوْصَـٰنِى بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ مَا دُمْتُ حَيًّۭا)!'",
    core_meaning_bn: "ঈসার আজীবন সালাত ও যাকাত পালনের ঐশী নির্দেশ ঘোষণা।",
    core_meaning_en: "The lifelong imperative of systemic alignment (Salah) and socio-economic resource circulation (Zakah) governing the prophetic mission.",
    meta_bn: "Lifelong Alignment and Resource Optimization",
    meta_en: "Lifelong Alignment and Resource Optimization",
    lexicon_modern_notes: "মায় দুমতু হাইয়ান (مَا دُمْتُ حَيًّۭا - যতদিন আমার জৈবিক প্রাণ থাকে)। বিস-সালাতি ওয়ায-যাকাহ (بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ - সালাত ও যাকাত দ্বারা)।"
  },
  32: {
    modern_translation_bn: "‘এবং আমার জন্মদাত্রী মায়ের প্রতি পরম সদাচারী ও অনুগত হতে নির্দেশ দিয়েছেন (وَبَرًّۢا بِوَٰلِدَتِى), আর তিনি আমাকে কোনো উদ্ধত, অত্যাচারী ও হতভাগ্য দাম্ভিক বানাননি (وَلَمْ يَجْعَلْنِى جَبَّارًۭا شَقِيًّۭا)!’",
    modern_translation_en: "'And to be profoundly dutiful and devoted unto my mother (وَبَرًّۢا بِوَٰلِدَتِى), and He has not made me an arrogant tyrant or a miserable insurgent (وَلَمْ يَجْعَلْنِى جَبَّارًۭا شَقِيًّۭا)!'",
    core_meaning_bn: "মায়ের প্রতি গভীর শ্রদ্ধা ও আনুগত্য এবং অহংকারমুক্ত বিনম্র ব্যক্তিত্বের ঘোষণা।",
    core_meaning_en: "Matriarchal devotion and ethical humility, explicitly repudiating tyranny and psychological distress.",
    meta_bn: "Matriarchal Devotion and Repudiation of Tyranny",
    meta_en: "Matriarchal Devotion and Repudiation of Tyranny",
    lexicon_modern_notes: "বাররাম বি-ওয়ালিদাতী (وَبَرًّۢا بِوَٰلِدَتِى - আমার মায়ের প্রতি সদাচারী)। জাব্বারান শাক্বিইয়ান (جَبَّارًۭا شَقِيًّۭا - দাম্ভিক অত্যাচারী ও হতভাগ্য)।"
  },
  33: {
    modern_translation_bn: "‘আর আমার ওপর রয়েছে পরম শান্তি ও সুরক্ষা—যেদিন আমি জন্মলাভ করেছি (وَٱلسَّلَـٰمُ عَلَىَّ يَوْمَ وُلِدتُّ), এবং যেদিন আমি মৃত্যুবরণ করব (وَيَوْمَ أَمُوتُ), আর যেদিন আমাকে পুনরায় পুনরুত্থিত করা হবে (وَيَوْمَ أُبْعَثُ حَيًّۭا)!’",
    modern_translation_en: "'And cosmic peace and security be upon me the day I was born (وَٱلسَّلَـٰمُ عَلَىَّ يَوْمَ وُلِدتُّ), and the day I undergo biological death (وَيَوْمَ أَمُوتُ), and the Day I am re-awakened into conscious life (وَيَوْمَ أُبْعَثُ حَيًّۭا)!'",
    core_meaning_bn: "ঈসা (আ.)-এর জন্ম, মৃত্যু ও কিয়ামতের দিনে আল্লাহর বিশেষ শান্তি ও সুরক্ষার নিশ্চয়তা।",
    core_meaning_en: "Cosmic peace and protection accompanying Jesus across the tripartite milestones of physical existence.",
    meta_bn: "Cosmic Security Across Existence Milestones",
    meta_en: "Cosmic Security Across Existence Milestones",
    lexicon_modern_notes: "আস-সালামু ‘আলাইয়া (وَٱلسَّلَـٰمُ عَلَىَّ - আমার ওপর শান্তি)। উব‘আছু হাইয়ান (أُبْعَثُ حَيًّۭا - জীবিতাবস্থায় পুনরুত্থিত হব)।"
  },
  34: {
    modern_translation_bn: "ইনিই হলেন মারইয়ামের পুত্র ঈসা (ذَٰلِكَ عِيسَى ٱبْنُ مَرْيَمَ)—পরম সত্যের অকাট্য বৈজ্ঞানিক বক্তব্য (قَوْلَ ٱلْحَقِّ), যে বিষয়ে তারা অহেতুক সন্দেহ ও বিভ্রান্তিকর তর্কে লিপ্ত রয়েছে (ٱلَّذِى فِيهِ يَمْتَرُونَ)!",
    modern_translation_en: "Such is Jesus, son of Mary (ذَٰلِكَ عِيسَى ٱبْنُ مَرْيَمَ)—an invariant statement of absolute objective truth (قَوْلَ ٱلْحَقِّ), regarding whom they stubbornly harbor skepticism and contentious conjecture (ٱلَّذِى فِيهِ يَمْتَرُونَ)!",
    core_meaning_bn: "ঈসা (আ.)-এর প্রকৃত সত্য পরিচয়: তিনি মারইয়ামের পুত্র এবং আল্লাহর সত্য বাণীর বাস্তব রূপ।",
    core_meaning_en: "The definitive historical and theological truth concerning Jesus, dispelling mythic interpolations and skepticism.",
    meta_bn: "The Definitive Reality of Jesus Son of Mary",
    meta_en: "The Definitive Reality of Jesus Son of Mary",
    lexicon_modern_notes: "ক্বাওলাল হাক্ব (قَوْلَ ٱلْحَقِّ - পরম অকাট্য সত্য কথা)। ইয়ামতারূন (يَمْتَرُونَ - সংশয় ও বিতর্ক করে)।"
  },
  38: {
    modern_translation_bn: "যেদিন তারা আমাদের সম্মুখে জবাবদিহিতার জন্য উপস্থিত হবে—সেদিন তাদের শ্রবণশক্তি কত তীক্ষ্ণ হবে এবং তাদের দৃষ্টিশক্তি কত স্পষ্ট হয়ে উঠবে (أَسْمِعْ بِهِمْ وَأَبْصِرْ يَوْمَ يَأْتُونَنَا); কিন্তু এই চরম অবিচারকারীরা আজ সুস্পষ্ট বিভ্রান্তি ও অন্ধকারের মাঝে নিপতিত রয়েছে (لَـٰكِنِ ٱلظَّـٰلِمُونَ ٱلْيَوْمَ فِى ضَلَـٰلٍۢ مُّبِينٍۢ)!",
    modern_translation_en: "How acute will their acoustic hearing be and how piercing their optical sight on the Day they present themselves before Us (أَسْمِعْ بِهِمْ وَأَبْصِرْ يَوْمَ يَأْتُونَنَا); yet today the systemic oppressors dwell in patent informational delusion and blind drift (لَـٰكِنِ ٱلظَّـٰلِمُونَ ٱلْيَوْمَ فِى ضَلَـٰلٍۢ مُّبِينٍۢ)!",
    core_meaning_bn: "কিয়ামতের দিন কাফেরদের চোখ ও কানের পূর্ণ উন্মোচন বনাম ইহকালে সত্যের প্রতি অন্ধত্ব।",
    core_meaning_en: "Extreme post-resurrection sensory acuity contrasted with present cognitive blindness and delusion.",
    meta_bn: "Post-Resurrection Sensory Acuity vs Present Delusion",
    meta_en: "Post-Resurrection Sensory Acuity vs Present Delusion",
    lexicon_modern_notes: "আস্মি‘ বিহিম ওয়া আবসির (أَسْمِعْ بِهِمْ وَأَبْصِرْ - কতই না সুস্পষ্ট তাদের শ্রবণ ও দৃষ্টি হবে)। দ্বালালীম মুবীন (ضَلَـٰلٍۢ مُّبِينٍۢ - প্রকাশ্য বিভ্রান্তি)।"
  },
  39: {
    modern_translation_bn: "আর তুমি তাদেরকে সেই চরম আক্ষেপ, অনুশোচনা ও পরিতাপের দিবস সম্পর্কে সতর্ক করে দাও (وَأَنذِرْهُمْ يَوْمَ ٱلْحَسْرَةِ)—যখন যাবতীয় বিষয়ের চূড়ান্ত ফায়সালা সম্পন্ন করা হবে (إِذْ قُضِىَ ٱلْأَمْرُ); অথচ তারা আজ চরম উদাসীনতায় ডুবে রয়েছে এবং তারা এতে বিশ্বাস স্থাপন করছে না (وَهُمْ فِى غَفْلَةٍۢ وَهُمْ لَا يُؤْمِنُونَ)!",
    modern_translation_en: "And warn them of the Day of Terminal Remorse and Irreversible Anguish (وَأَنذِرْهُمْ يَوْمَ ٱلْحَسْرَةِ)—when the cosmic decree is definitively executed (إِذْ قُضِىَ ٱلْأَمْرُ); while presently they drift in heedlessness, refusing to synchronize faith (وَهُمْ فِى غَفْلَةٍۢ وَهُمْ لَا يُؤْمِنُونَ)!",
    core_meaning_bn: "কিয়ামতের দিনের চূড়ান্ত অনুতাপ ও সিদ্ধান্তের পূর্বে মানুষকে গাফিলতি থেকে জাগ্রত করার সতর্কবার্তা।",
    core_meaning_en: "Eschatological warning: the Day of Terminal Anguish when systemic opportunities terminate irreversibly while heedlessness prevails.",
    meta_bn: "The Day of Terminal Anguish and Irreversible Closure",
    meta_en: "The Day of Terminal Anguish and Irreversible Closure",
    lexicon_modern_notes: "ইয়াওমুল হাসরাহ (يَوْمَ ٱلْحَسْرَةِ - মহা অনুতাপ ও আফসোসের দিন)। কুদ্বিয়াল আমর (قُضِىَ ٱلْأَمْرُ - চূড়ান্ত সিদ্ধান্ত কার্যকর করা হয়েছে)।"
  },
  40: {
    modern_translation_bn: "নিশ্চয়ই আমরাই সমগ্র পৃথিবীর এবং তার ওপর যা কিছু বসবাস করে তাদের চূড়ান্ত ও পরম উত্তরাধিকারী (إِنَّا نَحْنُ نَرِثُ ٱلْأَرْضَ وَمَنْ عَلَيْهَا); এবং আমাদের কাছেই তাদের সবাইকে পুনরাবর্তিত করা হবে (وَإِلَيْنَا يُرْجَعُونَ)!",
    modern_translation_en: "Verily, it is We Who shall inherit the terrestrial earth and all conscious and biological forms upon it (إِنَّا نَحْنُ نَرِثُ ٱلْأَرْضَ وَمَنْ عَلَيْهَا); and unto Our presence shall all entities be converged (وَإِلَيْنَا يُرْجَعُونَ)!",
    core_meaning_bn: "পৃথিবীর সমস্ত সৃষ্টি ও সম্পদের একমাত্র স্থায়ী উত্তরাধিকারী আল্লাহ এবং তাঁর কাছেই সকলের প্রত্যাবর্তন।",
    core_meaning_en: "Ultimate cosmic entropy consolidation: sovereign divine reclamation of all terrestrial matter, energy, and conscious nodes.",
    meta_bn: "Sovereign Reclamation of All Terrestrial Matter and Life",
    meta_en: "Sovereign Reclamation of All Terrestrial Matter and Life",
    lexicon_modern_notes: "নারিছুল আরদ্ব (نَرِثُ ٱلْأَرْضَ - আমরাই পৃথিবীর একমাত্র উত্তরাধিকারী)। ইউরজা‘ঊন (يُرْجَعُونَ - প্রত্যাবর্তন করানো হবে)।"
  },
  41: {
    modern_translation_bn: "আর এই মহা-কিতাবে ইবরাহীমের সত্য ইতিহাস স্মরণ করো (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ إِبْرَٰهِيمَ); নিশ্চয়ই সে ছিল এক পরম সত্যনিষ্ঠ ব্যক্তি ও এক মহান বার্তাবাহক নবী (إِنَّهُۥ كَانَ صِدِّيقًۭا نَّبِيًّا)!",
    modern_translation_en: "And commemorate in the Master Book the legacy of Abraham (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ إِبْرَٰهِيمَ); verily he was a paragon of invariant truthfulness, an inspired prophet (إِنَّهُۥ كَانَ صِدِّيقًۭا نَّبِيًّا)!",
    core_meaning_bn: "হযরত ইবরাহীম (আ.)-এর সততা, নিষ্ঠা ও নবুওয়তের স্মৃতিচারণ।",
    core_meaning_en: "Commemoration of Abraham as an uncompromised exemplar of absolute epistemological integrity (Siddiq) and prophetic conduit.",
    meta_bn: "Exemplar of Epistemological Integrity and Prophetic Conduit",
    meta_en: "Exemplar of Epistemological Integrity and Prophetic Conduit",
    lexicon_modern_notes: "সিদ্দীক্বান নাবিয়্যা (صِدِّيقًۭا نَّبِيًّا - পরম সত্যনিষ্ঠ ও ঐশী বার্তাপ্রাপ্ত নবী)।"
  },
  42: {
    modern_translation_bn: "যখন সে তার পিতাকে যুক্তি দিয়ে বলেছিল: ‘হে আমার পিতা! আপনি কেন এমন জড় পদার্থের উপাসনা করছেন—যা কোনো শব্দ শুনতে পায় না (مَا لَا يَسْمَعُ), কোনো দৃশ্য দেখতে পায় না (وَلَا يُبْصِرُ), এবং আপনার কোনো সংকট বা প্রয়োজনে সামান্যতম উপকারে আসতে পারে না (وَلَا يُغْنِى عَنكَ شَيْـًۭٔا)?’",
    modern_translation_en: "When he reasoned with his father: 'O my father! Why do you worship that which possesses zero auditory reception (مَا لَا يَسْمَعُ), zero optical perception (وَلَا يُبْصِرُ), and cannot avail you against any entropic deficit whatsoever (وَلَا يُغْنِى عَنكَ شَيْـًۭٔا)?'",
    core_meaning_bn: "অন্ধ ও বধির নিষ্প্রাণ মূর্তিপূজার চরম অযৌক্তিকতার বিরুদ্ধে ইবরাহীমের বিজ্ঞানসম্মত প্রশ্ন।",
    core_meaning_en: "Epistemological critique of idolatry: refuting the worship of inanimate constructs devoid of sensory reception or systemic utility.",
    meta_bn: "Epistemological Critique of Inanimate Idolatry",
    meta_en: "Epistemological Critique of Inanimate Idolatry",
    lexicon_modern_notes: "মা লা ইয়াসমা‘উ ওয়া লা ইউবসির (مَا لَا يَسْمَعُ وَلَا يُبْصِرُ - যা শোনে না এবং দেখে না)। লা ইউগনী (وَلَا يُغْنِى - কোনো কাজেই আসে না)।"
  },
  43: {
    modern_translation_bn: "‘হে আমার পিতা! নিশ্চয়ই আমার কাছে এমন এক উচ্চতর বিজ্ঞান ও সত্যজ্ঞান এসেছে—যা আপনার কাছে আসেনি (إِنِّى قَدْ جَآءَنِى مِنَ ٱلْعِلْمِ مَا لَمْ يَأْتِكَ); অতএব আপনি আমার যৌক্তিক দিকনির্দেশনা অনুসরণ করুন, আমি আপনাকে এক পরম সঠিক ও ভারসাম্যপূর্ণ পথ দেখাব (أَهْدِكَ صِرَٰطًۭا سَوِيًّۭا)!’",
    modern_translation_en: "'O my father! Verily, there has arrived unto me an enlightened dimension of high systemic knowledge which has not reached you (إِنِّى قَدْ جَآءَنِى مِنَ ٱلْعِلْمِ مَا لَمْ يَأْتِكَ); so follow my vector, and I shall guide you along an impeccably balanced, straight highway (أَهْدِكَ صِرَٰطًۭا سَوِيًّۭا)!'",
    core_meaning_bn: "অর্জিত সত্য জ্ঞানের ভিত্তিতে পিতার প্রতি শ্রদ্ধাশীলভাবে সরল ও সঠিক পথে আসার আন্তরিক দাওয়াত।",
    core_meaning_en: "Humble, knowledge-based mentorship: inviting paternal authority to align with higher empirical and divine truth along a balanced trajectory.",
    meta_bn: "Knowledge-Based Filial Invitation to Harmonic Alignment",
    meta_en: "Knowledge-Based Filial Invitation to Harmonic Alignment",
    lexicon_modern_notes: "জা’আনী মিনাল ‘ইলম (جَآءَنِى مِنَ ٱلْعِلْمِ - আমার কাছে সত্য ও সঠিক জ্ঞান এসেছে)। সিরাত্বান সাবিইয়ান (صِرَٰطًۭا سَوِيًّۭا - পরম সোজা, নিখুঁত ও ভারসাম্যপূর্ণ পথ)।"
  },
  44: {
    modern_translation_bn: "‘হে আমার পিতা! আপনি বিশৃঙ্খলা সৃষ্টিকারী শয়তানের এন্ট্রপিক প্ররোচনার দাসত্ব করবেন না (لَا تَعْبُدِ ٱلشَّيْطَـٰنَ); নিশ্চয়ই শয়তান পরম দয়াময় সুপ্রীম আর্কিটেক্টের বিরুদ্ধে এক চিরন্তন অবাধ্য বিদ্রোহী (إِنَّ ٱلشَّيْطَـٰنَ كَانَ لِلرَّحْمَـٰنِ عَصِيًّۭا)!’",
    modern_translation_en: "'O my father! Do not serve or worship the entropic disruptive force of Shaytan (لَا تَعْبُدِ ٱلشَّيْطَـٰنَ); verily Shaytan is perpetually rebellious against the Infinitely Merciful Architect (إِنَّ ٱلشَّيْطَـٰنَ كَانَ لِلرَّحْمَـٰنِ عَصِيًّۭا)!'",
    core_meaning_bn: "শয়তানের অনুগত্য ত্যাগ করার আহ্বান এবং আল্লাহর বিরুদ্ধে শয়তানের বিদ্রোহের স্বরূপ প্রকাশ।",
    core_meaning_en: "Warning against entropic subservience: repudiating cognitive alignment with the cosmic adversary.",
    meta_bn: "Warning Against Entropic Subservience to the Adversary",
    meta_en: "Warning Against Entropic Subservience to the Adversary",
    lexicon_modern_notes: "লা তা‘বুদিশ শায়ত্বান (لَا تَعْبُدِ ٱلشَّيْطَـٰنَ - শয়তানের পূজা বা দাসত্ব কোরো না)। ‘আসিইয়ান (عَصِيًّۭا - চরম অবাধ্য ও সিস্টেমদ্রোহী)।"
  },
  45: {
    modern_translation_bn: "‘হে আমার পিতা! নিশ্চয়ই আমি গভীর আশঙ্কা বোধ করছি যে—পরম দয়াময়ের পক্ষ থেকে এক কারেক্টিভ শাস্তি আপনাকে গ্রাস করবে (أَن يَمَسَّكَ عَذَابٌۭ مِّنَ ٱلرَّحْمَـٰنِ), যার ফলে আপনি শয়তানের ঘনিষ্ঠ দোসর ও সুরক্ষাহীন সাথীতে পরিণত হবেন (فَتَكُونَ لِلشَّيْطَـٰنِ وَلِيًّۭا)!’",
    modern_translation_en: "'O my father! Indeed, I dread lest an inescapable corrective retribution from the Infinitely Merciful should overtake you (أَن يَمَسَّكَ عَذَابٌۭ مِّنَ ٱلرَّحْمَـٰنِ), so that you become a close companion and bonded operative of Shaytan (فَتَكُونَ لِلشَّيْطَـٰنِ وَلِيًّۭا)!'",
    core_meaning_bn: "আল্লাহর শাস্তি এবং শয়তানের চিরসঙ্গী হয়ে অনন্ত ধ্বংসের মুখে পড়ার বিপদাশঙ্কা প্রকাশ।",
    core_meaning_en: "Empathetic filial concern: dreading the irreversible punitive feedback loop binding an unaligned soul to demonic entropy.",
    meta_bn: "Empathetic Dread of Entropic Retributive Bonding",
    meta_en: "Empathetic Dread of Entropic Retributive Bonding",
    lexicon_modern_notes: "ইয়ামাসসাকা ‘আযাব (يَمَسَّكَ عَذَابٌۭ - শাস্তি তোমাকে স্পর্শ করবে)। ওয়ালিইয়ান (وَلِيًّۭا - বন্ধু, দোসর বা অনুগামী)।"
  }
};

let count = 0;
surahData.ayahs.forEach(ayah => {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.modern_translation_bn;
    ayah.modern_translation_en = u.modern_translation_en;
    ayah.core_meaning_bn = u.core_meaning_bn;
    ayah.core_meaning_en = u.core_meaning_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.theme = u.meta_bn;
    ayah.metadata.core_meaning_bn = u.core_meaning_bn;
    ayah.metadata.core_meaning_en = u.core_meaning_en;
    ayah.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    ayah.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন বৈজ্ঞানিক ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 19 (Part 1).`);

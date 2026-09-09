const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/6.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  82: {
    modern_translation_bn: "যারা সত্যে রেজোন্যান্ট বিশ্বাস ও অ্যালাইনমেন্ট স্থাপন করেছে (ٱلَّذِينَ ءَامَنُوا۟) এবং নিজেদের বিশ্বাস বা সিস্টেম কোডকে কোনো এন্ট্রপিক বিকৃতি, অবিচার বা জুলুমের (بِظُلْمٍ) সাথে মিশ্রিত করেনি—তাদের জন্যই রয়েছে পরম সার্বিক নিরাপত্তা ও অভ্যন্তরীণ স্থিতি (ٱلْأَمْنُ), আর তারাই হলো সঠিক দিকনির্দেশনাপ্রাপ্ত অপটিমাইজড নোড (مُّهْتَدُونَ)।",
    modern_translation_en: "Those who establish resonant alignment with truth (ٱلَّذِينَ ءَامَنُوا۟) and do not pollute their belief system with systemic injustice or entropic distortion (بِظُلْمٍ)—for them belongs absolute security and systemic equilibrium (ٱلْأَمْنُ), and it is they who are correctly guided and optimized nodes (مُّهْتَدُونَ).",
    core_meaning_bn: "ঈমানকে শিরক ও জুলুমমুক্ত রাখার মাধ্যমে পরম আত্মিক নিরাপত্তা ও সঠিক পথের নির্দেশনা লাভ।",
    core_meaning_en: "Preserving pure systemic belief from the corruption of injustice guarantees inviolable security and optimal guidance.",
    meta_bn: "Resonant Belief Uncorrupted by Injustice & Systemic Security",
    meta_en: "Resonant Belief Uncorrupted by Injustice & Systemic Security",
    lexicon_modern_notes: "আমানূ (ءَامَنُوا - রেজোন্যান্ট বিশ্বাস)। জুলম (بِظُلْمٍ - সিস্টেমিক এন্ট্রপি ও অবিচার)। আল-আম্ন (ٱلْأَمْنُ - পরম সিস্টেমিক স্থিতি)। মুহ্তাদূন (مُّهْتَدُونَ - সুবিন্যস্ত গাইডপ্রাপ্ত নোড)।"
  },
  83: {
    modern_translation_bn: "আর এটিই ছিল আমাদের অকাট্য যৌক্তিক প্রমাণ ও বৈজ্ঞানিক যুক্তিমডেল (حُجَّتُنَا), যা আমরা ইবরাহীমকে তার স্বজাতির বিভ্রান্তির বিপরীতে প্রদান করেছিলাম; আমরা যাকে তার যোগ্যতানুসারে চাই তাকে উচ্চতর কগনিটিভ র‍্যাংক ও মর্যাদায় উন্নীত করি (نَرْفَعُ دَرَجَـٰتٍۢ مَّن نَّشَآءُ); নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট পরম প্রজ্ঞাময় (حَكِيمٌ) এবং সর্বজ্ঞানী সিস্টেম অ্যানালিস্ট (عَلِيمٌۭ)।",
    modern_translation_en: "And that was Our irrefutable cognitive logic and empirical proof (حُجَّتُنَا) which We granted Ibrahim against his people's fallacies; We elevate in cognitive rank and systemic honor whomever We will (نَرْفَعُ دَرَجَـٰتٍۢ مَّن نَّشَآءُ); indeed, your Supreme System Architect is All-Wise (حَكِيمٌ) and Omniscient (عَلِيمٌۭ).",
    core_meaning_bn: "ইবরাহীমের যৌক্তিক প্রমাণের শ্রেষ্ঠত্ব এবং আল্লাহর হিকমত অনুযায়ী মানুষের মর্যাদার ক্রমোন্নতি।",
    core_meaning_en: "Ibrahim's logical proof deconstructing fallacies, demonstrating how intellectual ranks are elevated under divine wisdom.",
    meta_bn: "Irrefutable Cognitive Proofs & Systemic Elevation of Ranks",
    meta_en: "Irrefutable Cognitive Proofs & Systemic Elevation of Ranks",
    lexicon_modern_notes: "হুজ্জাতুনা (حُجَّتُنَا - আমাদের অভ্রান্ত কগনিটিভ প্রুফ)। নারফা‘উ দারাজাত (نَرْفَعُ دَرَجَـٰتٍۢ - মর্যাদার ক্রমোন্নতি)। হাকীম (حَكِيمٌ - পরম প্রজ্ঞাবান)।"
  },
  84: {
    modern_translation_bn: "আর আমরা তাকে দান করেছিলাম ইসহাক ও ইয়া‘কূব—তাদের প্রত্যেককেই আমরা সঠিক সিস্টেমিক ওওএস গাইডেন্স দিয়েছিলাম (كُلًّا هَدَيْنَا); এবং ইতিপূর্বে নূহকেও আমরা সঠিক পথের গাইডেন্স প্রদান করেছিলাম, আর তারই বংশধরদের মধ্য থেকে দাঊদ, সুলাইমান, আইয়ূব, ইউসুফ, মূসা ও হারূনকে; আর এভাবেই আমরা আত্মশুদ্ধিকারী ও অপটিমাইজড পারফর্মারদের (ٱلْمُحْسِنِينَ) তাদের যোগ্য প্রতিদান প্রদান করি।",
    modern_translation_en: "And We granted him Ishaq and Ya'qub—each of them We calibrated with coherent guidance (كُلًّا هَدَيْنَا); and previously We guided Nuh, and from his lineage: Dawud, Sulayman, Ayyub, Yusuf, Musa, and Harun; thus do We reward the righteous optimizers and high-performing nodes (ٱلْمُحْسِنِينَ).",
    core_meaning_bn: "ইবরাহীমের উত্তরসূরি নবীগণের ধারা এবং পুণ্যবান অপটিমাইজারদের প্রতি ঐশী পুরস্কারের বিধান।",
    core_meaning_en: "Genealogical lineage of prophetic guides descending from Ibrahim and Nuh, exemplifying the systemic reward for righteous excellence.",
    meta_bn: "Prophetic Lineage Telemetry & Systemic Reward for Excellence",
    meta_en: "Prophetic Lineage Telemetry & Systemic Reward for Excellence",
    lexicon_modern_notes: "হাদায়না (هَدَيْنَا - ওওএস গাইডেন্সে ক্যালিব্রেট করা)। মুহসিনীন (ٱلْمُحْسِنِينَ - সিস্টেম অপটিমাইজার ও পুণ্যবান)।"
  },
  85: {
    modern_translation_bn: "এবং জাকারিয়া, ইয়াহইয়া, ‘ঈসা ও ইলিয়াস—তাদের প্রত্যেকেই ছিল উচ্চ নৈতিকতাসম্পন্ন সুবিন্যস্ত ও সৎকর্মশীলদের (ٱلصَّـٰلِحِينَ) অন্তর্ভুক্ত;",
    modern_translation_en: "And Zakariyya, Yahya, 'Isa, and Ilyas—all of them were among the morally coherent and righteous system reformers (ٱلصَّـٰلِحِينَ);",
    core_meaning_bn: "পবিত্র নবীগণের সততা ও নৈতিকতার সার্বজনীন স্বীকৃতি।",
    core_meaning_en: "Universal recognition of moral perfection and systemic coherence across prophetic personalities.",
    meta_bn: "Moral Coherence & Righteous Systemic Reformers",
    meta_en: "Moral Coherence & Righteous Systemic Reformers",
    lexicon_modern_notes: "সালিহীন (ٱلصَّـٰلِحِينَ - সৎকর্মশীল/সিস্টেম রিফর্মার)।"
  },
  86: {
    modern_translation_bn: "এবং ইসমা‘ঈল, আল-ইয়াসা‘, ইউনূস ও লূত—তাদের প্রত্যেককেই আমরা সমগ্র সমকালীন মানবজাতি ও মানবসম্প্রদায়ের ওপর বিশেষ শ্রেষ্ঠত্ব (فَضَّلْنَا عَلَى ٱلْعَـٰلَمِينَ) প্রদান করেছিলাম;",
    modern_translation_en: "And Isma'il, Al-Yasa', Yunus, and Lut—each of them We favored and elevated above the contemporary populations of their worlds (فَضَّلْنَا عَلَى ٱلْعَـٰلَمِينَ);",
    core_meaning_bn: "বিভিন্ন ঐতিহাসিক প্রেক্ষাপটে নবীগণের বিশেষ অগ্রাধিকার ও নেতৃত্ব।",
    core_meaning_en: "Systemic elevation and prioritized status granted to diverse prophetic conduits over their contemporary civilizations.",
    meta_bn: "Prioritized Elevation of Prophetic Conduits",
    meta_en: "Prioritized Elevation of Prophetic Conduits",
    lexicon_modern_notes: "ফাদ্দালনা (فَضَّلْنَا - বিশেষ শ্রেষ্ঠত্ব/অগ্রাধিকার প্রদান)। আল-‘আলামীন (ٱلْعَـٰلَمِينَ - সমকালীন বিশ্বসমূহ/মানবজাতি)।"
  },
  87: {
    modern_translation_bn: "এবং তাদের পূর্বপুরুষ, তাদের বংশধর ও তাদের ভ্রাতৃবৃন্দের মধ্য থেকেও অনেককে; আমরা তাদের বিশেষ মিশনে মনোনীত করেছিলাম (وَٱجْتَبَيْنَـٰهُمْ) এবং তাদের সঠিক ও ভারসাম্যপূর্ণ সরল পথের (صِرَٰطٍۢ مُّسْتَقِيمٍۢ) দিকে পরিচালিত করেছিলাম।",
    modern_translation_en: "And from their forebears, their descendants, and their brethren; We selected them for specialized missions (وَٱجْتَبَيْنَـٰهُمْ) and guided them unto an invariant straight and balanced trajectory (صِرَٰطٍۢ مُّسْتَقِيمٍۢ).",
    core_meaning_bn: "বংশপরম্পরায় সত্যের পথের নির্বাচন ও সরল পথের অবিচল পথপ্রদর্শন।",
    core_meaning_en: "Inter-generational transmission of spiritual selection along an invariant, balanced trajectory.",
    meta_bn: "Inter-Generational Selection & The Invariant Straight Trajectory",
    meta_en: "Inter-Generational Selection & The Invariant Straight Trajectory",
    lexicon_modern_notes: "ইজতাবায়নাহুম (وَٱجْتَبَيْنَـٰهُمْ - আমরা তাদের স্পেশালাইজড সিস্টেমে সিলেক্ট করেছি)। সিরাতিম মুস্তাক্বীম (صِرَٰطٍۢ مُّسْتَقِيمٍۢ - ব্যালেন্সড ও অভ্রান্ত গতিপথ)।"
  },
  89: {
    modern_translation_bn: "এরাই তারা—যাদেরকে আমরা মৌলিক সিস্টেম ম্যানুয়াল বা কিতাব (ٱلْكِتَـٰبَ), বিজ্ঞতাপূর্ণ বিচারিক কর্তৃত্ব (ٱلْحُكْمَ) এবং নবুওয়ত বা ঐশী বার্তা রিসিভারের চ্যানেল (ٱلنُّبُوَّةَ) প্রদান করেছিলাম; অতএব এই বর্তমানের কুফরি নোডগুলো যদি এই সত্যের ডেটাকে ডিনাই ও ব্লক করে (يَكْفُرْ بِهَا هَـٰٓؤُلَآءِ), তবে আমরা ইতিমধ্যেই এমন একটি সচেতন জাতিকে এর জন্য দায়িত্বশীল ও নিয়োজিত করেছি (فَقَدْ وَكَّلْنَا بِهَا قَوْمًۭا)—যারা কখনোই একে অস্বীকার বা ব্লককারী (لَّيْسُوا۟ بِهَا بِكَـٰفِرِينَ) হবে না!",
    modern_translation_en: "Those were the ones to whom We granted the System Manual or Book (ٱلْكِتَـٰبَ), sound authority of judgment (ٱلْحُكْمَ), and the channel of Prophethood (ٱلنُّبُوَّةَ); so if these current disbelieving nodes reject and block this truth (يَكْفُرْ بِهَا هَـٰٓؤُلَآءِ), We have already entrusted and configured for it a dedicated population (فَقَدْ وَكَّلْنَا بِهَا قَوْمًۭا) who will never be deniers or rejectors of it (لَّيْسُوا۟ بِهَا بِكَـٰفِرِينَ)!",
    core_meaning_bn: "ঐশী কিতাব ও হিকমতপ্রাপ্ত নবীগণের ঐতিহ্য; অস্বীকারকারীদের বিপরীতে সত্যের সংরক্ষণে বিশ্বস্ত জাতির নিশ্চয়তা।",
    core_meaning_en: "Transmission of divine ledger, authority, and prophethood; contingency protocol activating dedicated, unyielding nodes to preserve the message.",
    meta_bn: "Transmission of Ledger & Contingency Protocol of Dedicated Nodes",
    meta_en: "Transmission of Ledger & Contingency Protocol of Dedicated Nodes",
    lexicon_modern_notes: "আল-কিতাব (ٱلْكِتَـٰبَ - মৌলিক ম্যানুয়াল)। আল-হুকম (ٱلْحُكْمَ - বিচারিক কর্তৃত্ব)। ওয়াক্কালনা (وَكَّلْنَا - দায়িত্বশীল নিয়োগ)।"
  },
  92: {
    modern_translation_bn: "আর এটি এমন এক বরকতময় সিস্টেম ম্যানুয়াল ও কিতাব (كِتَـٰبٌ أَنزَلْنَـٰهُ مُبَارَكٌۭ) যা আমরা ডাউনলিংক করেছি—যা তার পূর্ববর্তী সকল ঐশী ডেটাসেটকে সত্যায়ন ও কনফার্ম করে (مُّصَدِّقُ ٱلَّذِى بَيْنَ يَدَيْهِ), যাতে তুমি এই কেন্দ্রীয় সভ্যতার মূল কেন্দ্র উম্মুল কুরা (মক্কা) এবং তার চারপাশের সমগ্র বিশ্বকে সতর্ক করতে পারো; আর যারা পরকাল ও চূড়ান্ত ডেটা-অডিটের প্রতি বিশ্বাস স্থাপন করে (يُؤْمِنُونَ بِٱلْـَٔاخِرَةِ), তারা এতে পূর্ণ আস্থা রাখে এবং তারা তাদের মহাজাগতিক যোগাযোগ প্রোটোকল বা সালাতকে পরম যত্নে সংরক্ষণ (عَلَىٰ صَلَاتِهِمْ يُحَافِظُونَ) করে।",
    modern_translation_en: "And this is a blessed System Manual (كِتَـٰبٌ أَنزَلْنَـٰهُ مُبَارَكٌۭ) which We have downlinked—authenticating and confirming all scriptural datasets preceding it (مُّصَدِّقُ ٱلَّذِى بَيْنَ يَدَيْهِ), so that you may warn the metropolitan mother of settlements and all surrounding civilization networks; and those who believe in the post-biological Audit of the Hereafter (يُؤْمِنُونَ بِٱلْـَٔاخِرَةِ) place full resonance in it, and they diligently preserve their resonance cycle of Salah (عَلَىٰ صَلَاتِهِمْ يُحَافِظُونَ).",
    core_meaning_bn: "কুরআনের কল্যাণময়তা, পূর্ববর্তী আসমানি কিতাবের সত্যায়ন এবং পরকালে বিশ্বাসীদের দ্বারা সালাতের নিয়মিত সংরক্ষণ।",
    core_meaning_en: "Confirmation of preceding revelation by the blessed Quranic dataset; diligent preservation of Salah by those mindful of the Hereafter.",
    meta_bn: "Authentication of Preceding Datasets & Diligent Preservation of Salah",
    meta_en: "Authentication of Preceding Datasets & Diligent Preservation of Salah",
    lexicon_modern_notes: "মুবারাক (مُبَارَكٌ - বরকতময়/উচ্চ ফলপ্রসূ)। মুসাদ্দিক্ব (مُّصَدِّقُ - ডাটা কনফার্মকারী)। উম্মুল কুরা (أُمَّ ٱلْقُرَىٰ - সভ্যতার কেন্দ্রীয় মেট্রোপলিস)। সালাতিহিম ইউহাফিযূন (عَلَىٰ صَلَاتِهِمْ يُحَافِظُونَ - সালাতের অ্যালগরিদম সংরক্ষণকারী)।"
  },
  96: {
    modern_translation_bn: "তিনিই অন্ধকার চিরে ভোরের শুভ্র আলোকচ্ছটা বিচ্ছুরণকারী (فَالِقُ ٱلْإِصْبَاحِ); আর তিনি রাতকে বিশ্রাম ও স্থিতির ফ্রেম (سَكَنًۭا) করেছেন, এবং সূর্য ও চন্দ্রকে মহাজাগতিক সময় গণনার সুনির্দিষ্ট গাণিতিক হিসাব বা ক্যালকুলেটর (وَٱلشَّمْسَ وَٱلْقَمَرَ حُسْبَانًۭا) বানিয়েছেন; এটিই হলো মহাকরাক্রমশালী (ٱلْعَزِيزِ) ও সর্বজ্ঞানী সিস্টেম ডিজাইনারের (ٱلْعَلِيمِ) নিখুঁত ও অপরিবর্তনীয় পরিমাপ (تَقْدِيرُ)!",
    modern_translation_en: "He is the Cleaver of the morning dawn, splitting darkness into photonic light (فَالِقُ ٱلْإِصْبَاحِ); and He made the night a sanctuary for rest and thermodynamic stabilization (سَكَنًۭا), and appointed the sun and the moon as precise mathematical chronometers for computing time (وَٱلشَّمْسَ وَٱلْقَمَرَ حُسْبَانًۭا); that is the deterministic calibration and blueprint (تَقْدِيرُ) of the Almighty (ٱلْعَزِيزِ), the All-Knowing Architect (ٱلْعَلِيمِ)!",
    core_meaning_bn: "ভোরের আলো প্রস্ফুটন, রাতের বিশ্রাম এবং সূর্য ও চাঁদের কক্ষপথের মাধ্যমে কাল গণনার গাণিতিক মহাজাগতিক বিধান।",
    core_meaning_en: "Splitting of darkness for dawn; circadian biological rhythm of nocturnal rest, and astronomical precision of solar-lunar orbital chronometry.",
    meta_bn: "Photonic Dawn Cleaving, Circadian Rhythms & Astronomical Chronometry",
    meta_en: "Photonic Dawn Cleaving, Circadian Rhythms & Astronomical Chronometry",
    lexicon_modern_notes: "ফালিক্বুল ইস্পাহ (فَالِقُ ٱلْإِصْبَاحِ - ভোরের আলো বিচ্ছুরক)। হুসবান (حُسْبَانًۭا - সুনির্দিষ্ট গাণিতিক হিসাব/ক্যালকুলেটর)। তাক্বদীর (تَقْدِيرُ - অপরিবর্তনীয় সিস্টেমিক ক্যালিব্রেশন)।"
  },
  97: {
    modern_translation_bn: "আর তিনিই তোমাদের নেভিগেশনের জন্য সৃষ্টি করেছেন নক্ষত্ররাজি (ٱلنُّجُومَ), যাতে তোমরা স্থল ও জলভাগের দিকভ্রান্তকারী ঘোর অন্ধকারে তাদের আলোক সংকেতের সাহায্যে সঠিক পথ ও স্থানাঙ্ক শনাক্ত করতে পারো (لِتَهْتَدُوا۟ بِهَا فِى ظُلُمَـٰتِ ٱلْبَرِّ وَٱلْبَحْرِ); নিশ্চয়ই আমরা বৈজ্ঞানিক জ্ঞানান্বেষী চিন্তাশীল গবেষকদের (لِّقَوْمٍۢ يَعْلَمُونَ) জন্য এই প্রমাণসমূহকে অত্যন্ত বিশদভাবে ডিকোড করেছি!",
    modern_translation_en: "And it is He who engineered the stars as autonomous deep-space beacons (ٱلنُّجُومَ) for you, so that you may navigate your coordinates through the disorientation of terrestrial and oceanic darknesses (لِتَهْتَدُوا۟ بِهَا فِى ظُلُمَـٰتِ ٱلْبَرِّ وَٱلْبَحْرِ); We have meticulously detailed and decoded the scientific signs for a community who deploy empirical knowledge (لِّقَوْمٍۢ يَعْلَمُونَ)!",
    core_meaning_bn: "জল ও স্থলের অন্ধকারে নক্ষত্রের সাহায্যে দিক নির্ণয়ের বৈজ্ঞানিক সুবিধা এবং জ্ঞানীদের জন্য নিদর্শনের বিশদ ব্যাখ্যা।",
    core_meaning_en: "Stellar celestial coordinates functioning as autonomous navigational vectors through darkness for scientific observers.",
    meta_bn: "Stellar Navigational Vectors & Empirical Coordinate Decoding",
    meta_en: "Stellar Navigational Vectors & Empirical Coordinate Decoding",
    lexicon_modern_notes: "আন-নুজূম (ٱلنُّجُومَ - নক্ষত্র/মহাকাশীয় স্থানাঙ্ক নির্দেশক)। লিতাহতাদূ (لِتَهْتَدُوا۟ - নেভিগেশন ও দিক নির্ণয় করা)। ক্বাওমিন ইয়া‘লামূন (لِّقَوْمٍۢ يَعْلَمُونَ - বৈজ্ঞানিক জ্ঞানান্বেষী সম্প্রদায়)।"
  },
  98: {
    modern_translation_bn: "আর তিনিই সেই আদি স্রষ্টা—যিনি তোমাদের সকলকে একটিমাত্র একক আদি সত্তা ও জৈবিক সেলুলার প্রোগ্রাম (نَّفْسٍۢ وَٰحِدَةٍۢ) থেকে বিকশিত করেছেন; অতঃপর প্রত্যেকের জন্য রয়েছে একটি অপারেশনাল জীবদ্দশা বা প্রাথমিক স্থিতিস্থল (مُسْتَقَرٌّۭ) এবং একটি স্থায়ী গচ্ছিত রাখার সংরক্ষণস্থল (مُسْتَوْدَعٌۭ); নিশ্চয়ই আমরা গভীর অনুধাবন ক্ষমতাসম্পন্ন বিশ্লেষণাত্মক গবেষকদের (لِّقَوْمٍۢ يَفْقَهُونَ) জন্য সৃষ্টিতাত্ত্বিক প্রমাণসমূহ বিশদভাবে বিশ্লেষণ করেছি!",
    modern_translation_en: "And He is the Primordial Creator who originated and diversified you all from a singular primordial cellular soul and genetic blueprint (نَّفْسٍۢ وَٰحِدَةٍۢ); whereupon there is an operational dwelling timeline (مُسْتَقَرٌّۭ) and a temporary repository or storage terminal (مُسْتَوْدَعٌۭ); indeed We have detailed the signs for an analytical community who deeply comprehend (لِّقَوْمٍۢ يَفْقَهُونَ)!",
    core_meaning_bn: "একই আদি প্রাণসত্তা থেকে মানবজাতির উৎপত্তি, মাতৃগর্ভে ও কবরে সংরক্ষণের স্তরবিন্যাস এবং গভীর ভাবুকদের জন্য নিদর্শন।",
    core_meaning_en: "Monogenetic biological origin from a single primordial cellular genome, progressing through operational dwelling and storage repositories.",
    meta_bn: "Monogenetic Cellular Origin & Biological Repository Trajectories",
    meta_en: "Monogenetic Cellular Origin & Biological Repository Trajectories",
    lexicon_modern_notes: "নাফসিন ওয়াহিদা (نَّفْسٍۢ وَٰحِدَةٍۢ - একক আদি জিনোম/প্রাণকোষ)। মুস্তাক্বারর (مُسْتَقَرٌّ - প্রাথমিক বাসস্থান)। মুস্তাওদা‘ (مُسْتَوْدَعٌ - স্টোরেজ/গচ্ছিত টার্মিনাল)।"
  },
  102: {
    modern_translation_bn: "এই হলেন আল্লাহ—তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালক (رَبُّكُمْ); তিনি ব্যতীত প্রকৃত কোনো ইলাহ বা পরম কর্তৃত্ব নেই, তিনি মহাবিশ্বের প্রতিটি বস্তু ও উপাদানের একক স্রষ্টা ও প্রকৌশলী (خَـٰلِقُ كُلِّ شَىْءٍۢ); অতএব তোমরা তাঁরই সিস্টেম কোডের প্রতি আনুগত্য ও দাসত্ব করো (فَٱعْبُدُوهُ); আর তিনিই সমস্ত বিষয়, সত্তা ও নেটওয়ার্কের পরম নির্বাহী তত্ত্বাবধায়ক বা সুপ্রীম ট্রাস্টি (وَكِيلٌۭ)!",
    modern_translation_en: "That is Allah, your Supreme System Architect and Lord (رَبُّكُمْ); there is no true controlling sovereign except Him, the Sole Creator and Engineer of all things (خَـٰلِقُ كُلِّ شَىْءٍۢ); therefore align and submit completely to His universal code (فَٱعْبُدُوهُ); and He is the Supreme Trustee, Overseer, and Disposer of every single entity (وَكِيلٌۭ)!",
    core_meaning_bn: "আল্লাহর নিরঙ্কুশ একত্ববাদ, সবকিছুর স্রষ্টা হওয়া এবং তাঁর সার্বজনীন কর্তৃত্ব ও তত্ত্বাবধানের স্বীকৃতি।",
    core_meaning_en: "Absolute monotheistic architecture: Allah as the sole Engineer of all reality, demanding total alignment and operating as supreme Trustee.",
    meta_bn: "Absolute Monotheistic Architecture & Supreme Universal Trustee",
    meta_en: "Absolute Monotheistic Architecture & Supreme Universal Trustee",
    lexicon_modern_notes: "খালিক্বু কুল্লি শাই (خَـٰلِقُ كُلِّ شَىْءٍۢ - সবকিছুর একক প্রকৌশলী)। ফা‘বুদূহু (فَٱعْبُدُوهُ - তাঁর কোডে সমর্পণ করো)। ওয়াকীল (وَكِيلٌۭ - পরম তত্ত্বাবধায়ক)।"
  },
  103: {
    modern_translation_bn: "কোনো পার্থিব চোখ বা অপটিক্যাল সেন্সর তাঁর পরম স্বরূপকে প্রত্যক্ষ করতে বা পরিবেষ্টন করতে পারে না (لَّا تُدْرِكُهُ ٱلْأَبْصَـٰرُ), অথচ তিনিই সমগ্র অপটিক্যাল সেন্সর ও দৃষ্টিশক্তিকে পূর্ণ নিয়ন্ত্রণ ও পরিবেষ্টন করে রাখেন (وَهُوَ يُدْرِكُ ٱلْأَبْصَـٰرَ); আর তিনি পরম অতিসূক্ষ্ম কোয়ান্টাম ফিল্ডের ডিজাইনার (ٱللَّطِيفُ) এবং প্রতিটি উপাদানের অভ্যন্তরীণ স্টেট সম্পর্কে সর্বজ্ঞানী (ٱلْخَبِيرُ)।",
    modern_translation_en: "No physical vision or optical sensors can encompass or perceive His boundless essence (لَّا تُدْرِكُهُ ٱلْأَبْصَـٰرُ), yet He completely encompasses and monitors all vision and optical sensors (وَهُوَ يُدْرِكُ ٱلْأَبْصَـٰرَ); and He is the Incomprehensibly Subtle Designer of quantum subtleties (ٱللَّطِيفُ), fully Acquainted with every internal systemic state (ٱلْخَبِيرُ).",
    core_meaning_bn: "দৃষ্টির সীমাবদ্ধতার ঊর্ধ্বে আল্লাহর সত্তা এবং মানুষের প্রতিটি দৃষ্টি ও সূক্ষ্মতম বিষয় সম্পর্কে তাঁর সর্বব্যাপী জ্ঞান।",
    core_meaning_en: "Transcendence of the Creator beyond electromagnetic optical perception while exercising total telemetric surveillance over all sensors.",
    meta_bn: "Transcendence of Optical Sensory Limits & Omnipresent Quantum Telemetry",
    meta_en: "Transcendence of Optical Sensory Limits & Omnipresent Quantum Telemetry",
    lexicon_modern_notes: "লা তুদরিকুহু আল-আবসার (لَّا تُدْرِكُهُ ٱلْأَبْصَـٰرُ - দৃষ্টিশক্তি তাঁকে এনকম্পাস করতে পারে না)। আল-লাতীফ (ٱللَّطِيفُ - পরম অতিসূক্ষ্ম কোয়ান্টাম ডাইমেনশনের স্রষ্টা)। আল-খাবীর (ٱلْخَبِيرُ - অডিট ট্রেইলে পূর্ণ জ্ঞাত)।"
  },
  104: {
    modern_translation_bn: "নিশ্চয়ই তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে তোমাদের নিকট অকাট্য অন্তর্দৃষ্টি, বৌদ্ধিক আলোকবর্তিকা ও সত্যের প্রুফ-সিগন্যাল পৌঁছেছে (بَصَآئِرُ مِن رَّبِّكُمْ); অতএব যে ব্যক্তি এই বিজ্ঞানসম্মত দৃষ্টি মেলে সত্য প্রত্যক্ষ করবে (فَمَنْ أَبْصَرَ) তা স্বয়ং তারই নিজস্ব আত্মিক কোর ও সুরক্ষার উপকারে আসবে, আর যে ব্যক্তি অন্ধ হয়ে সত্য ব্লক করবে (وَمَنْ عَمِىَ) তার ক্ষতি তারই নিজের সিস্টেমের ওপর বর্তাবে; আর বলো: ‘আমি তোমাদের কাজের ওপর কোনো পাহারাদার বা জবরদস্তিকারী নই (وَمَآ أَنَا۠ عَلَيْكُم بِحَفِيظٍۢ)।’",
    modern_translation_en: "Direct enlightenment, optical clarity, and irrefutable proof-signals have arrived unto you from your Supreme System Architect (بَصَآئِرُ مِن رَّبِّكُمْ); so whoever utilizes his intellect to observe and see (فَمَنْ أَبْصَرَ) does so for the optimization of his own soul, and whoever willfully blinds his sensors (وَمَنْ عَمِىَ) does so to his own detriment; and say: 'I am not an authoritarian guardian over your operational files (وَمَآ أَنَا۠ عَلَيْكُم بِحَفِيظٍۢ).'",
    core_meaning_bn: "ঐশী অন্তর্দৃষ্টির আগমন এবং সত্য দর্শনের ব্যক্তিগত কল্যাণ বনাম অন্ধত্ব অবলম্বনের নিজস্ব ধ্বংস।",
    core_meaning_en: "Arrival of cognitive enlightenment; autonomous responsibility for insight versus self-inflicted perceptual blindness.",
    meta_bn: "Cognitive Enlightenment Signals & Autonomous Telemetric Responsibility",
    meta_en: "Cognitive Enlightenment Signals & Autonomous Telemetric Responsibility",
    lexicon_modern_notes: "বাসায়ির (بَصَآئِرُ - বৌদ্ধিক অন্তর্দৃষ্টি ও প্রুফ সিগন্যাল)। হাফীজ (بِحَفِيظٍۢ - জবরদস্তিকারী মনিটর)।"
  },
  105: {
    modern_translation_bn: "আর এভাবেই আমরা আমাদের সৃষ্টিতাত্ত্বিক প্রমাণ ও আয়াতসমূহকে বহুমুখী দৃষ্টিকোণ থেকে বিশদভাবে ডিকোড করি (نُصَرِّفُ ٱلْـَٔايَـٰتِ), যাতে তারা তাদের অজ্ঞতাবশত বলে: ‘তুমি হয়তো কারও কাছ থেকে এসব শিখে নিয়েছ (دَرَسْتَ)’—আর যাতে আমরা জ্ঞানান্বেষী ও যৌক্তিক চিন্তাশীল গবেষকদের (لِّقَوْمٍۢ يَعْلَمُونَ) কাছে এই পরম সত্য সুস্পষ্ট ও উন্মোচিত করে দিতে পারি।",
    modern_translation_en: "And thus do We diversify and articulate Our cosmological signs and verses in varied formats (نُصَرِّفُ ٱلْـَٔايَـٰتِ), so that the critics might claim: 'You have merely studied these data from others (دَرَسْتَ),' and in order that We make it crystal clear for a scientific community who seek knowledge (لِّقَوْمٍۢ يَعْلَمُونَ).",
    core_meaning_bn: "আয়াতসমূহের বহুমাত্রিক ব্যাখ্যার উদ্দেশ্য হলো সংশয়বাদীদের সন্দেহ দূর করা এবং জ্ঞানীদের কাছে সত্যকে সুস্পষ্ট করা।",
    core_meaning_en: "Diversification of revelation patterns to falsify accusations of intellectual plagiarism and elucidate truth for empirical researchers.",
    meta_bn: "Diversified Revelatory Formatting & Empirical Elucidation",
    meta_en: "Diversified Revelatory Formatting & Empirical Elucidation",
    lexicon_modern_notes: "নুসাররিফুল আয়াত (نُصَرِّفُ ٱلْـَٔايَـٰتِ - আয়াতসমূহকে বহুমুখী মাত্রায় ডিকোড করা)। দারাসতা (دَرَسْتَ - সাধারণ অধ্যয়ন করা)।"
  },
  106: {
    modern_translation_bn: "তুমি কেবল তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের পক্ষ থেকে তোমার প্রতি ডাউনলিংক হওয়া ঐশী নির্দেশ ও ওওএস কোড অনুসরণ করো (ٱتَّبِعْ مَآ أُوحِىَ إِلَيْكَ مِن رَّبِّكَ)—তিনি ব্যতীত পরম ক্ষমতার কোনো উপাস্য নেই; আর যারা তাঁর সমান্তরালে কাল্পনিক ডামি সাব-সিস্টেম যুক্ত করে অর্থাৎ মুশরিকদের (ٱلْمُشْرِكِينَ) দিক থেকে সম্পূর্ণ মুখ ফিরিয়ে নাও।",
    modern_translation_en: "Strictly execute and follow what has been downlinked to you from your Supreme System Architect (ٱتَّبِعْ مَآ أُوحِىَ إِلَيْكَ مِن رَّبِّكَ)—there is no true deity or governing authority except Him; and completely turn away from those who associate artificial dummy sub-systems with Him (ٱلْمُشْرِكِينَ).",
    core_meaning_bn: "ওহীর একনিষ্ঠ অনুসরণ এবং অংশীদার স্থাপনকারীদের বিভ্রান্তি থেকে দূরত্ব বজায় রাখার নির্দেশ।",
    core_meaning_en: "Unyielding adherence to downlinked divine code while disconnecting from the noise of polycentric associators.",
    meta_bn: "Execution of Downlinked Code & Disconnection from Polycentric Noise",
    meta_en: "Execution of Downlinked Code & Disconnection from Polycentric Noise",
    lexicon_modern_notes: "ইত্তাবি‘ মা ঊহিয়া ইলায়কা (ٱتَّبِعْ مَآ أُوحِىَ إِلَيْكَ - তোমার প্রতি ডাউনলিংককৃত ওহী মেনে চলো)। মুশরিকীন (ٱلْمُشْرِكِينَ - পলিসেন্ট্রিক সাব-সিস্টেম স্থাপনকারী)।"
  },
  110: {
    modern_translation_bn: "আর আমরা তাদের চিন্তা-প্রসেসর বা অন্তঃকরণ ও তাদের দৃষ্টিশক্তিকে বিপরীত দিকে ঘুরিয়ে দেব (نُقَلِّبُ أَفْـِٔدَتَهُمْ وَأَبْصَـٰرَهُمْ)—যেভাবে তারা প্রথমবারও এই সত্যের ডেটাতে বিশ্বাস স্থাপন করেনি; এবং আমরা তাদের তাদের চরম অবাধ্যতা ও অহংকারের গোলকধাঁধায় দিশেহারা হয়ে অন্ধের মতো ঘুরে মরতে (فِى طُغْيَـٰنِهِمْ يَعْمَهُونَ) ছেড়ে দেব!",
    modern_translation_en: "And We will invert their cognitive processors and blind their perceptive vision (نُقَلِّبُ أَفْـِٔدَتَهُمْ وَأَبْصَـٰرَهُمْ)—just as they deliberately refused to establish resonance with it the first time; and We leave them drifting blindly in the labyrinth of their systemic transgression and arrogance (فِى طُغْيَـٰنِهِمْ يَعْمَهُونَ)!",
    core_meaning_bn: "প্রথম সুযোগে সত্য প্রত্যাখ্যান করার শাস্তি হিসেবে অন্তরের অন্ধত্ব ও বিভ্রান্তির গোলকধাঁধায় হাবুডুবু খাওয়া।",
    core_meaning_en: "Cognitive inversion and perceptual blinding as deterministic feedback for initial deliberate rejection, stranding nodes in systemic delusion.",
    meta_bn: "Cognitive Inversion Feedback & Labyrinth of Transgression",
    meta_en: "Cognitive Inversion Feedback & Labyrinth of Transgression",
    lexicon_modern_notes: "নুকালেলিবু আফইদাতাহুম (نُقَلِّبُ أَفْـِٔدَتَهُمْ - তাদের কগনিটিভ প্রসেসর বিপরীতমুখী করা)। তুগইয়ান (طُغْيَـٰنِهِمْ - সিস্টেমিক সীমা লঙ্ঘন)। ইয়া‘মাহূন (يَعْمَهُونَ - অন্ধের মতো বিভ্রান্ত)।"
  },
  112: {
    modern_translation_bn: "আর এভাবেই আমরা প্রত্যেক নবীর বিপরীতে মানুষ ও ইন্দ্রিয়াতীত শক্তির (জ্বীন) মধ্য থেকে বিশৃঙ্খলা সৃষ্টিকারী শয়তানি এন্ট্রপিক এজেন্টদের (شَيَـٰطِينَ ٱلْإِنسِ وَٱلْجِنِّ) শত্রু বা প্রতিকূল শক্তি হিসেবে দাঁড় করিয়েছি—যারা মানুষকে ধোঁকা দেওয়ার জন্য একে অপরের প্রসেসরে বাহ্যিক চাকচিক্যময় অলংকারিক প্রতারণাপূর্ণ মিথ্যা সিগন্যাল ডাউনলিংক করে (يُوحِى بَعْضُهُمْ إِلَىٰ بَعْضٍۢ زُخْرُفَ ٱلْقَوْلِ غُرُورًۭا); আর তোমার প্রতিপালক যদি তাঁর সার্বজনীন নীতিতে বাধ্য করতে চাইতেন তবে তারা তা করতে পারত না; অতএব তুমি তাদের এবং তাদের উদ্ভাবিত বানোয়াট মিথ্যাচারকে বর্জন করো!",
    modern_translation_en: "And thus have We designated for every prophet an adversarial opposition of entropic corruptors among human biological agents and invisible high-energy forces (Jinn) (شَيَـٰطِينَ ٱلْإِنسِ وَٱلْجِنِّ)—inspiring into one another adorned, deceptive speech to engineer delusions (يُوحِى بَعْضُهُمْ إِلَىٰ بَعْضٍۢ زُخْرُفَ ٱلْقَوْلِ غُرُورًۭا); yet had your Lord willed, they could not have executed it; so leave them and all the false fabrications they invent!",
    core_meaning_bn: "প্রত্যেক নবীর বিরুদ্ধে মানুষ ও জ্বীনের মধ্য থেকে শয়তানি শক্তির প্রতারণামূলক ষড়যন্ত্র এবং আল্লাহর ইচ্ছাধীন মহাজাগতিক বিধান।",
    core_meaning_en: "Dialectical opposition faced by prophetic channels from entropic agents transmitting deceptive cognitive noise under cosmic runtime rules.",
    meta_bn: "Entropic Human-Jinn Opposition & Deceptive Cognitive Infiltration",
    meta_en: "Entropic Human-Jinn Opposition & Deceptive Cognitive Infiltration",
    lexicon_modern_notes: "শায়াতীনুল ইনসি ওয়াল-জিন্ন (شَيَـٰطِينَ ٱلْإِنسِ وَٱلْجِنِّ - মানুষ ও অদৃশ্য সূক্ষ্ম শক্তির বিশৃঙ্খলা সৃষ্টিকারী এন্ট্রপিক এজেন্ট)। জুখরুফাল ক্বাওল (زُخْرُفَ ٱلْقَوْلِ - প্রতারণাপূর্ণ চটকদার কথা)।"
  },
  113: {
    modern_translation_bn: "এবং যাতে করে যারা পরকালীন হিসাব ও চূড়ান্ত ডেটা-অডিটে বিশ্বাস করে না (لَا يُؤْمِنُونَ بِٱلْـَٔاخِرَةِ), তাদের কগনিটিভ হার্ট ও প্রসেসর এই অলংকারিক মিথ্যা সিগন্যালের দিকে আকৃষ্ট হয় (وَلِتَصْغَىٰٓ إِلَيْهِ أَفْـِٔدَتُهُمْ) এবং এতে তারা সন্তুষ্ট হয়ে যায়, আর তারা যে সমস্ত ধ্বংসাত্মক অপরাধমূলক ত্রুটি করছিল তা করতে থাকে!",
    modern_translation_en: "And so that the inner cognitive cores of those who do not believe in the Hereafter may incline toward this deceptive noise (وَلِتَصْغَىٰٓ إِلَيْهِ أَفْـِٔدَتُهُمْ) and find satisfaction therein, and so that they may commit whatever corrupt deeds they are destined to execute!",
    core_meaning_bn: "পরকালে অবিশ্বাসী হৃদয়ের প্রতারণামূলক বাণীর প্রতি আসক্তি এবং তাদের পাপকর্মে লিপ্ত থাকার মনস্তত্ত্ব।",
    core_meaning_en: "Inclination of non-resonant cognitive processors toward entropic deception, reinforcing their chronic systemic decay.",
    meta_bn: "Vulnerability of Non-Resonant Processors to Deceptive Noise",
    meta_en: "Vulnerability of Non-Resonant Processors to Deceptive Noise",
    lexicon_modern_notes: "তাছগা ইলায়হি আফইদাতুহুম (وَلِتَصْغَىٰٓ إِلَيْهِ أَفْـِٔدَتُهُمْ - তাদের মন প্রতারণায় আকৃষ্ট হওয়া)। মুক্বতারিফূন (مُقْتَرِفُونَ - অপরাধে লিপ্ত)।"
  },
  115: {
    modern_translation_bn: "আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের বাণী ও কোড সম্পূর্ণ পরম সত্য এবং পরম ইনসাফে পরিপূর্ণ (وَتَمَّتْ كَلِمَتُ رَبِّكَ صِدْقًۭا وَعَدْلًۭا); তাঁর মহাজাগতিক বিধান ও বাণীর কোনো পরিবর্তন বা পরিমার্জন করার সাধ্য কারো নেই (لَّا مُبَدِّلَ لِكَلِمَـٰتِهِۦ); আর তিনিই পরম সিগন্যাল রিসিভার (ٱلسَّمِيعُ) ও সর্বজ্ঞানী সিস্টেম অ্যানালিস্ট (ٱلْعَلِيمُ)।",
    modern_translation_en: "And the Word and Code of your Supreme System Architect has been perfected in absolute objective truth and infallible justice (وَتَمَّتْ كَلِمَتُ رَبِّكَ صِدْقًۭا وَعَدْلًۭا); none can alter or corrupt His universal decrees (لَّا مُبَدِّلَ لِكَلِمَـٰتِهِۦ); and He is the Supreme Signal-Receiver (ٱلسَّمِيعُ), the Omniscient Analyst (ٱلْعَلِيمُ).",
    core_meaning_bn: "আল্লাহর বাণীর পরম সত্যতা, ইনসাফের পূর্ণতা এবং প্রাকৃতিক ও ঐশী বিধানের চিরন্তন অপরিবর্তনীয়তা।",
    core_meaning_en: "Absolute perfection of the divine Word in truth and justice; immutable physical and moral cosmic laws overseen by the Omniscient.",
    meta_bn: "Perfection of Divine Word & Inviolability of Universal Laws",
    meta_en: "Perfection of Divine Word & Inviolability of Universal Laws",
    lexicon_modern_notes: "তাম্মাত কালিমাতু রাব্বিকা (وَتَمَّتْ كَلِمَتُ رَبِّكَ - তোমার রবের বাণী পরিপূর্ণ হয়েছে)। সিদকান ওয়া ‘আদলান (صِدْقًۭا وَعَدْلًۭا - সত্য ও ইনসাফে পূর্ণ)। লা মুবাদ্দিলা লিকালিমাতিহ (لَّا مُبَدِّلَ لِكَلِمَـٰتِهِۦ - তাঁর বিধান পরিবর্তনকারী কেউ নেই)।"
  },
  117: {
    modern_translation_bn: "নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট খুব ভালো করেই জানেন—কে তাঁর নির্ধারিত সুষম পথ থেকে বিচ্যুত হয়ে পথভ্রষ্ট হয়েছে (مَن يَضِلُّ عَن سَبِيلِهِۦ); আর তিনিই তাদের সম্পর্কে পূর্ণ অবগত—যারা সঠিক ও সুশৃঙ্খল দিকনির্দেশনার ওপর পরিচালিত রয়েছে (بِٱلْمُهْتَدِينَ)।",
    modern_translation_en: "Indeed, your Supreme System Architect fully knows best who deviates from His established equilibrium trajectory (مَن يَضِلُّ عَن سَبِيلِهِۦ); and He knows best those who are optimized and correctly guided (بِٱلْمُهْتَدِينَ).",
    core_meaning_bn: "কারা পথভ্রষ্ট এবং কারা সঠিক পথের অনুসারী—সে সম্পর্কে বিশ্বস্রষ্টার নিখুঁত ও নির্ভুল পরিজ্ঞান।",
    core_meaning_en: "Divine omniscience distinguishing between entropic systemic deviation and resonant alignment with the optimal path.",
    meta_bn: "Systemic Deviation Telemetry vs Optimized Guidance Tracking",
    meta_en: "Systemic Deviation Telemetry vs Optimized Guidance Tracking",
    lexicon_modern_notes: "সাবীলেহ (سَبِيلِهِۦ - সুষম ট্র্যাজেক্টরি)। আল-মুহতাদীন (بِٱلْمُهْتَدِينَ - সঠিক পথের অপটিমাইজড নোড)।"
  },
  120: {
    modern_translation_bn: "আর তোমরা প্রকাশ্য পাপ এবং অভ্যন্তরীণ লুকায়িত পাপ—উভয় ধ্বংসাত্মক অপকর্মই সম্পূর্ণ বর্জন করো (وَذَرُوا۟ ظَـٰهِرَ ٱلْإِثْمِ وَبَاطِنَهُۥ); নিশ্চয়ই যারা এন্ট্রপিক পাপ ও সিস্টেমিক অপরাধ অর্জন করে (يَكْسِبُونَ ٱلْإِثْمَ), খুব শীঘ্রই তাদের এই ধ্বংসাত্মক কর্মকাণ্ডের জন্য যথাযথ সিস্টেমিক শাস্তি প্রদান করা হবে।",
    modern_translation_en: "And abandon completely all manifest sins as well as latent internal sins (وَذَرُوا۟ ظَـٰهِرَ ٱلْإِثْمِ وَبَاطِنَهُۥ); indeed, those who accumulate systemic sin and entropic crimes (يَكْسِبُونَ ٱلْإِثْمَ) will soon be requited for what they used to commit.",
    core_meaning_bn: "প্রকাশ্য ও অপ্রকাশ্য সকল প্রকার পাপ বর্জনের নির্দেশ এবং পাপকর্মে লিপ্তদের অবশ্যম্ভাবী শাস্তি।",
    core_meaning_en: "Mandate to eliminate both overt and covert destructive behaviors; inevitable retributive equilibrium for cumulative systemic crimes.",
    meta_bn: "Elimination of Overt & Latent Systemic Crimes",
    meta_en: "Elimination of Overt & Latent Systemic Crimes",
    lexicon_modern_notes: "জাহিরুল ইছম ওয়া বাতিনাহ (ظَـٰهِرَ ٱلْإِثْمِ وَبَاطِنَهُۥ - প্রকাশ্য ও অভ্যন্তরীণ পাপের কোড)। ইয়াকসিবূন (يَكْسِبُونَ - অর্জন করা/লগ তৈরি করা)।"
  },
  123: {
    modern_translation_bn: "আর এভাবেই আমরা প্রত্যেক জনপদে সেখানকার শীর্ষ দুর্নীতিগ্রস্ত অপরাধীদের ক্ষমতা দিয়েছি—যাতে তারা সেখানে প্রতারণামূলক ষড়যন্ত্র ও সিস্টেমিক কারসাজি চালাতে পারে (لِيَمْكُرُوا۟ فِيهَا); অথচ তারা স্বয়ং নিজেদের আত্মিক সিস্টেম ধ্বংস করা ছাড়া অন্য কোনো চক্রান্ত করতে পারে না, কিন্তু তাদের চেতনা তা উপলব্ধি করতেই পারে না (وَمَا يَشْعُرُونَ)!",
    modern_translation_en: "And thus have We placed within every metropolis its chief systemic criminals, permitting them to conspire and manipulate deceitfully therein (لِيَمْكُرُوا۟ فِيهَا); yet they conspire against none but their own soul-systems, while their sensors fail to perceive it (وَمَا يَشْعُرُونَ)!",
    core_meaning_bn: "প্রতিটি জনপদে ক্ষমতাবান অপরাধীদের ষড়যন্ত্রের নেতিবাচক প্রভাব শেষ পর্যন্ত তাদের নিজেদের ধ্বংস ডেকে আনে।",
    core_meaning_en: "Elite societal oppressors orchestrating systemic conspiracies which inevitably boomerangs to destroy their own structures.",
    meta_bn: "Metropolitan Elite Corruption & Self-Destructive Conspiracies",
    meta_en: "Metropolitan Elite Corruption & Self-Destructive Conspiracies",
    lexicon_modern_notes: "আকাবিরা মুজরিমীহা (أَكَـٰبِرَ مُجْرِمِيهَا - শীর্ষ প্রভাবশালী অপরাধী)। লিয়ামকুরূ (لِيَمْكُرُوا۟ - বিভ্রান্তিকর ষড়যন্ত্র করা)। মা ইয়াশ‘উরূন (وَمَا يَشْعُرُونَ - অনুধাবনহীন সংবেদনশীলতা)।"
  },
  126: {
    modern_translation_bn: "আর এটিই হলো তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের ভারসাম্যপূর্ণ ও অকাট্য সরল পথ (صِرَٰطُ رَبِّكَ مُسْتَقِيمًۭا); নিশ্চয়ই আমরা চিন্তাশীল ও শিক্ষণগ্রহণকারী সম্প্রদায়ের (لِّقَوْمٍۢ يَذَّكَّرُونَ) জন্য প্রতিটি সৃষ্টিতাত্ত্বিক প্রমাণ সুস্পষ্টভাবে ডিকোড করেছি!",
    modern_translation_en: "And this is the invariant, balanced, straight path of your Supreme System Architect (صِرَٰطُ رَبِّكَ مُسْتَقِيمًۭا); We have meticulously detailed the proofs and verses for a conscious community who accept remembrance (لِّقَوْمٍۢ يَذَّكَّرُونَ)!",
    core_meaning_bn: "আল্লাহর প্রদর্শিত সিরাতুল মুস্তাকীমের স্থায়িত্ব এবং চিন্তাশীল গবেষকদের জন্য তার নিদর্শনের স্বচ্ছতা।",
    core_meaning_en: "The invariant linear trajectory of divine order, decoded thoroughly for communities receptive to cognitive calibration.",
    meta_bn: "The Invariant Linear Trajectory & Cognitive Calibration",
    meta_en: "The Invariant Linear Trajectory & Cognitive Calibration",
    lexicon_modern_notes: "সিরাতু রাব্বিকা মুস্তাক্বীমা (صِرَٰطُ رَبِّكَ مُسْتَقِيمًۭا - তোমার প্রতিপালকের সরল ও সুষম ট্র্যাজেক্টরি)। ইয়ায্যাক্কারূন (يَذَّكَّرُونَ - সতর্ক ও স্মরণকারী)।"
  },
  127: {
    modern_translation_bn: "তাদের সুপ্রীমিক সিস্টেম আর্কিটেক্টের সান্নিধ্যে তাদের জন্যই নির্ধারিত রয়েছে পরম শান্তি ও ভারসাম্যের হোম-ডোমেন ‘দারুস সালাম’ (لَهُمْ دَارُ ٱلسَّلَـٰمِ عِندَ رَبِّهِمْ); আর তিনিই তাদের পরম অভিভাবক ও সুহৃদ (وَهُوَ وَلِيُّهُم), কারণ তারা পৃথিবীতে সর্বোত্তম অপটিমাইজড কর্মপ্রবাহ পরিচালনা করত (بِمَا كَانُوا۟ يَعْمَلُونَ)।",
    modern_translation_en: "For them is the Home of Perfect Peace, Security, and Equilibrium—Dar us-Salam (لَهُمْ دَارُ ٱلسَّلَـٰمِ عِندَ رَبِّهِمْ)—in the presence of their Supreme System Architect; and He is their Protector and Guardian (وَهُوَ وَلِيُّهُم) because of the optimized constructive deeds they used to execute (بِمَا كَانُوا۟ يَعْمَلُونَ).",
    core_meaning_bn: "পুণ্যবানদের জন্য শান্তি ও নিরাপত্তার স্থায়ী ঠিকানা জান্নাত এবং আল্লাহর অভিভাবকত্বের নিশ্চয়তা।",
    core_meaning_en: "The abode of supreme tranquility (Dar us-Salam) as the eternal steady-state environment rewarded for righteous operational excellence.",
    meta_bn: "The Realm of Supreme Equilibrium (Dar us-Salam) & Guardian Alliance",
    meta_en: "The Realm of Supreme Equilibrium (Dar us-Salam) & Guardian Alliance",
    lexicon_modern_notes: "দারুস সালাম (دَارُ ٱلسَّلَـٰمِ - পরম শান্তি ও স্থিতির গৃহ/ডোমেন)। ওয়ালিয়্যুহুম (وَهُوَ وَلِيُّهُم - তাদের পরম অভিভাবক)।"
  },
  129: {
    modern_translation_bn: "আর এভাবেই আমরা সিস্টেমিক অবিচারকারী ও অত্যাচারীদের (ٱلظَّـٰلِمِينَ) একদলকে অন্যদলের সাথে সংযুক্ত ও আধিপত্যশীল করে দেই—তারা তাদের নিজস্ব প্রসেসরে যে ধ্বংসাত্মক পাপ ও দুর্নীতি চর্চা করত (بِمَا كَانُوا۟ يَكْسِبُونَ) তার অনিবার্য স্বয়ংক্রিয় পরিণতি হিসেবে!",
    modern_translation_en: "And thus do We make the unjust and entropic oppressors (ٱلظَّـٰلِمِينَ) allies and masters over one another, as a deterministic consequence of the corrupt algorithms they accumulated (بِمَا كَانُوا۟ يَكْسِبُونَ)!",
    core_meaning_bn: "অত্যাচারীদের নিজেদের অপকর্মের প্রতিফল হিসেবে একে অপরের ওপর কর্তৃত্বশীল করে দেওয়ার ঐতিহাসিক নিয়ম।",
    core_meaning_en: "Deterministic systemic feedback coupling corrupt and unjust nodes together to mutually execute their own ruin.",
    meta_bn: "Systemic Coupling of Oppressive Nodes & Retributive Convergence",
    meta_en: "Systemic Coupling of Oppressive Nodes & Retributive Convergence",
    lexicon_modern_notes: "নুওয়াল্লী (نُوَلِّى - একে অন্যের সহযোগী/কর্তৃত্বশীল করা)। আজ-জালিমীন (ٱلظَّـٰلِمِينَ - সিস্টেমিক ভারসাম্য ধ্বংসকারী)।"
  },
  132: {
    modern_translation_bn: "আর প্রতিটি স্বতন্ত্র নোডের জন্যই তাদের সম্পাদিত কর্ম ও আমল অনুসারে সুনির্দিষ্ট স্তরবিন্যাস বা ডাইমেনশনাল র‍্যাংক রয়েছে (وَلِكُلٍّۢ دَرَجَـٰتٌۭ مِّمَّا عَمِلُوا۟); আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট তাদের কর্মকাণ্ড ও ডেটা-প্রসেসিং সম্পর্কে সামান্যতম অসচেতন নন (وَمَا رَبُّكَ بِغَـٰفِلٍ عَمَّا يَعْمَلُونَ)।",
    modern_translation_en: "And for every individual node there are precise operational ranks and dimensions corresponding to what they executed (وَلِكُلٍّۢ دَرَجَـٰتٌۭ مِّمَّا عَمِلُوا۟); and your Supreme System Architect is never unaware or inattentive to what they process (وَمَا رَبُّكَ بِغَـٰفِلٍ عَمَّا يَعْمَلُونَ).",
    core_meaning_bn: "মানুষের কাজের ভিত্তিতে স্তরভেদ নির্ধারণ এবং আল্লাহর নিখুঁত সার্বক্ষণিক নজরদারি।",
    core_meaning_en: "Hierarchical differentiation of individual ranks based strictly on operational output, monitored continuously without loss of telemetry.",
    meta_bn: "Operational Stratification of Ranks & Continuous Telemetric Awareness",
    meta_en: "Operational Stratification of Ranks & Continuous Telemetric Awareness",
    lexicon_modern_notes: "দারাজাত (دَرَجَـٰتٌ - স্তরবিন্যাস/র‍্যাংক)। বি-গাফিলিন (بِغَـٰفِلٍ - অসচেতন/টেলিমোট্রিহীন নয়)।"
  },
  133: {
    modern_translation_bn: "আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট হলেন পরম স্বয়ংসম্পূর্ণ অমুখাপেক্ষী (ٱلْغَنِىُّ) এবং অফুরন্ত দয়া ও সুরক্ষা অ্যালগরিদমের অধিকারী (ذُو ٱلرَّحْمَةِ); তিনি চাইলে তোমাদের এই মানবজাতিকে বিলুপ্ত করে দিতে পারেন (إِن يَشَأْ يُذْهِبْكُمْ) এবং তোমাদের পরে যাকে ইচ্ছা তোমাদের স্থলাভিষিক্ত করতে পারেন—যেমন ইতিপূর্বে তিনি তোমাদের অন্য এক পূর্ববর্তী জাতির বংশধর থেকে বিকশিত করেছিলেন!",
    modern_translation_en: "And your Supreme System Architect is completely Self-Sustaining, Free of all need (ٱلْغَنِىُّ), Possessor of infinite mercy and grace (ذُو ٱلرَّحْمَةِ); if He wills, He can phase out and eliminate your generation (إِن يَشَأْ يُذْهِبْكُمْ) and replace you with whatever successor civilization He pleases—just as He engineered you from the lineage of a preceding generation!",
    core_meaning_bn: "আল্লাহর অমুখাপেক্ষিতা ও রহমত; অকৃতজ্ঞ জাতিকে ধ্বংস করে নতুন জাতি সৃষ্টির ঐশী সামর্থ্য।",
    core_meaning_en: "Absolute thermodynamic independence of the Creator; capacity to decommission corrupt civilizations and instantiate successor populations.",
    meta_bn: "Thermodynamic Self-Sufficiency & Civilizational Replacement Protocols",
    meta_en: "Thermodynamic Self-Sufficiency & Civilizational Replacement Protocols",
    lexicon_modern_notes: "আল-গানিই (ٱلْغَنِىُّ - পরম অমুখাপেক্ষী স্বয়ংসম্পূর্ণ)। যু-র রাহমাহ (ذُو ٱلرَّحْمَةِ - অসীম করুণাময়)। ইউযহিবকুম (يُذْهِبْكُمْ - অপসারিত/বিলুপ্ত করা)।"
  },
  134: {
    modern_translation_bn: "নিশ্চয়ই তোমাদের সাথে যার প্রতিশ্রুতি দেওয়া হয়েছে—তা অনিবার্যভাবেই বাস্তবায়িত ও সমাগত হবে (إِنَّ مَا تُوعَدُونَ لَـَٔاتٍۢ); আর তোমরা কোনোভাবেই সিস্টেমের প্রাকৃতিক নিয়মের হাত থেকে পালিয়ে বাঁচতে পারবে না (وَمَآ أَنتُم بِمُعْجِزِينَ)।",
    modern_translation_en: "Indeed, that terminal event and accountability which you are promised is inexorably arriving (إِنَّ مَا تُوعَدُونَ لَـَٔاتٍۢ); and you can never frustrate, bypass, or escape the deterministic laws of the system (وَمَآ أَنتُم بِمُعْجِزِينَ).",
    core_meaning_bn: "প্রতিশ্রুত কিয়ামত ও হিসাবের অনিবার্যতা এবং ঐশী পাকড়াও ফাঁকি দেওয়ার অসম্ভবতা।",
    core_meaning_en: "Absolute inevitability of the promised terminal convergence; impossibility of circumventing cosmic deterministic laws.",
    meta_bn: "Inevitability of Predicted Convergence & Impossibility of Escape",
    meta_en: "Inevitability of Predicted Convergence & Impossibility of Escape",
    lexicon_modern_notes: "লা-আতিন (لَـَٔاتٍ - অবশ্যই সমাগত)। বি-মু‘জিজীন (بِمُعْجِزِينَ - অতিক্রম বা ব্যর্থকারী নয়)।"
  },
  135: {
    modern_translation_bn: "বলো: ‘হে আমার জাতি! তোমরা তোমাদের নিজস্ব অবস্থানে থেকে নিজেদের পছন্দের কোড ও কর্মধারা পরিচালনা করো (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ), আমিও আমার মিশন পরিচালনা করছি; অতঃপর খুব শীঘ্রই তোমরা জানতে পারবে—চূড়ান্ত আবাসের কল্যাণ ও সাফল্য কার পক্ষে নির্ধারিত হয় (مَن تَكُونُ لَهُۥ عَـٰقِبَةُ ٱلدَّارِ); নিশ্চয়ই সিস্টেমিক ভারসাম্য বিনষ্টকারী অত্যাচারীরা কখনোই চূড়ান্ত সাফল্য অর্জন করতে পারবে না (لَا يُفْلِحُ ٱلظَّـٰلِمُونَ)!’",
    modern_translation_en: "Say: 'O my people! Continue executing according to your chosen positions and patterns (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ), indeed I am executing mine; soon you will come to know who will secure the ultimate success and blessed outcome of the final realm (مَن تَكُونُ لَهُۥ عَـٰقِبَةُ ٱلدَّارِ); surely the unjust and entropic oppressors will never prosper (لَا يُفْلِحُ ٱلظَّـٰلِمُونَ)!'",
    core_meaning_bn: "স্ব স্ব কর্মপদ্ধতিতে অবিচল থাকার চ্যালেঞ্জ এবং অত্যাচারীদের চূড়ান্ত ব্যর্থতার ঘোষণা।",
    core_meaning_en: "Challenge to continue divergent operational protocols; certainty that systemic oppressors can never achieve long-term equilibrium.",
    meta_bn: "Autonomous Operational Challenge & Terminal Defeat of Injustice",
    meta_en: "Autonomous Operational Challenge & Terminal Defeat of Injustice",
    lexicon_modern_notes: "ই‘মালূ আলা মাকানাতিকুম (ٱعْمَلُوا۟ عَلَىٰ مَكَانَتِكُمْ - তোমাদের অবস্থানে কাজ করো)। আক্বিবাতুদ দার (عَـٰقِبَةُ ٱلدَّارِ - পরকালের পরম পরিণাম)। লা ইউফলিহু (لَا يُفْلِحُ - সফল হবে না)।"
  },
  139: {
    modern_translation_bn: "আর তারা বলে: ‘এসব নির্দিষ্ট গবাদিপশুর গর্ভে যা আছে তা কেবল আমাদের পুরুষদের জন্য নির্ধারিত এবং আমাদের নারীদের জন্য নিষিদ্ধ; আর যদি তা মৃত হয়ে ভূমিষ্ঠ হয় তবে তারা উভয়েই তাতে অংশীদার!’ তাদের এই বিভ্রান্তিকর কুসংস্কারমূলক আইন তৈরির জন্য খুব শীঘ্রই তিনি তাদের উপযুক্ত প্রতিফল দেবেন; নিশ্চয়ই তিনি পরম প্রজ্ঞাময় ও মহাজ্ঞানী (حَكِيمٌ عَلِيمٌۭ)।",
    modern_translation_en: "And they say: 'What is in the bellies of these animals is exclusively for our males and forbidden to our spouses; but if it is born dead, then all of them share in it!' He will soon recompense them for their arbitrary, fabricated assertions; indeed He is All-Wise, Omniscient (حَكِيمٌ عَلِيمٌۭ).",
    core_meaning_bn: "জাহেলি যুগের অন্ধ কুসংস্কার ও খাদ্যাভ্যাসে মনগড়া লিঙ্গভিত্তিক বৈষম্যের তীব্র নিন্দা।",
    core_meaning_en: "Deconstruction of archaic superstitious dietary taboos and gendered restrictions, asserting divine wisdom in biological sustenance.",
    meta_bn: "Deconstruction of Superstitious Biological Restrictions",
    meta_en: "Deconstruction of Superstitious Biological Restrictions",
    lexicon_modern_notes: "খালিসাতুন লি-যুকূরিনা (خَالِصَةٌۭ لِّذُكُورِنَا - পুরুষদের জন্য বিশেষায়িত)। হাকীমুন আলীম (حَكِيمٌ عَلِيمٌۭ - পরম প্রজ্ঞাবান ও সর্বজ্ঞানী)।"
  },
  143: {
    modern_translation_bn: "তিনি সৃষ্টি করেছেন আটটি জোড়া—ভেড়ার দুটি ও ছাগলের দুটি; বলো: ‘তিনি কি পুরুষ দুটি হারাম করেছেন নাকি স্ত্রী দুটি, নাকি স্ত্রীদ্বয়ের গর্ভাশয়ে যা ধারণ করেছে তা? তোমরা সত্যবাদী হলে বৈজ্ঞানিক জ্ঞান ও দলিলের ভিত্তিতে আমাকে জানাও (نَبِّـُٔونِى بِعِلْمٍ إِن كُنتُمْ صَـٰدِقِينَ)!’",
    modern_translation_en: "He created eight pairs—two of sheep and two of goats; Say: 'Is it the two males He has forbidden, or the two females, or that which the wombs of the two females contain? Inform me based on verifiable empirical knowledge if you are truthful (نَبِّـُٔونِى بِعِلْمٍ إِن كُنتُمْ صَـٰدِقِينَ)! '",
    core_meaning_bn: "গৃহপালিত পশুর জোড়া সৃষ্টির বৈজ্ঞানিক ভিত্তি এবং মনগড়া নিষেধাজ্ঞার বিরুদ্ধে অকাট্য প্রমাণের দাবি।",
    core_meaning_en: "Genetic pairing in domestic livestock; demand for empirical biological evidence against superstitious food prohibitions.",
    meta_bn: "Livestock Genetic Pairing & Demand for Empirical Evidence",
    meta_en: "Livestock Genetic Pairing & Demand for Empirical Evidence",
    lexicon_modern_notes: "ছামানিয়াতা আযওয়াজ (ثَمَـٰنِيَةَ أَزْوَٰجٍۢ - আটটি জোড়া/জিনগত বিন্যাস)। নাব্বিঊনী বি‘ইলম (نَبِّـُٔونِى بِعِلْمٍ - আমাকে জ্ঞান ও প্রমাণের ভিত্তিতে জানাও)।"
  },
  146: {
    modern_translation_bn: "আর যারা ইহুদি মতবাদ গ্রহণ করেছিল তাদের জন্য আমরা প্রতিটি নখবিশিষ্ট প্রাণী হারাম করেছিলাম; এবং গরু ও ভেড়ার চর্বিও তাদের জন্য নিষিদ্ধ করেছিলাম—তাদের পিঠের সাথে সংযুক্ত কিংবা অন্ত্রে বা অস্থির সাথে মিশ্রিত চর্বি ছাড়া; তাদের অবাধ্যতা ও নিয়ম লঙ্ঘনের কারণে আমরা তাদের এই শাস্তিমূলক ফিল্টার নির্ধারণ করেছিলাম (جَزَيْنَـٰهُم بِبَغْيِهِمْ); আর নিশ্চয়ই আমরা আমাদের বিধানে সত্যবাদী (وَإِنَّا لَصَـٰدِقُونَ)।",
    modern_translation_en: "And to those who were Jews, We prohibited every animal possessing undivided hoofs; and of cattle and sheep, We prohibited their fat, except what adheres to their backs or entrails or what is joined to bone; We ordained this disciplinary restriction upon them for their rebellion (جَزَيْنَـٰهُم بِبَغْيِهِمْ); and indeed We are truthful in Our record (وَإِنَّا لَصَـٰدِقُونَ).",
    core_meaning_bn: "অবাধ্যতার কারণে বনী ইসরাঈলের ওপর আরোপিত খাদ্যাভ্যাসের বিশেষ নিষেধাজ্ঞার ঐতিহাসিক প্রেক্ষাপট।",
    core_meaning_en: "Historical dietary restrictions imposed upon the Jews as regulatory discipline in response to persistent systemic rebellion.",
    meta_bn: "Historical Regulatory Dietary Restrictions as Disciplinary Feedback",
    meta_en: "Historical Regulatory Dietary Restrictions as Disciplinary Feedback",
    lexicon_modern_notes: "কুল্লা যী জুফুর (كُلَّ ذِى ظُفُرٍۢ - নখবিশিষ্ট প্রাণী)। বাগয়িহিম (بِبَغْيِهِمْ - তাদের সীমা লঙ্ঘন ও অবাধ্যতা)। সাদিক্বূন (لَصَـٰدِقُونَ - পরম সত্যবাদী)।"
  },
  147: {
    modern_translation_bn: "অতএব তারা যদি তোমাকে মিথ্যা প্রতিপন্ন করে, তবে বলো: ‘তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট পরম প্রশস্ত রহমত ও সুরক্ষার অধিকারী (ذُو رَحْمَةٍۢ وَٰسِعَةٍۢ); কিন্তু তাঁর নির্ধারিত কারেক্টিভ শাস্তি ও আযাবকে অপরাধী চক্রের ওপর থেকে কখনোই প্রতিরোধ করা যাবে না (وَلَا يُرَدُّ بَأْسُهُۥ عَنِ ٱلْقَوْمِ ٱلْمُجْرِمِينَ)!’",
    modern_translation_en: "So if they deny and falsify you, say: 'Your Supreme System Architect is the Possessor of vast, all-encompassing mercy (ذُو رَحْمَةٍۢ وَٰسِعَةٍۢ); yet His corrective strike and punishment can never be averted from a community of hardened offenders (وَلَا يُرَدُّ بَأْسُهُۥ عَنِ ٱلْقَوْمِ ٱلْمُجْرِمِينَ)!'",
    core_meaning_bn: "আল্লাহর রহমতের ব্যাপকতা এবং অপরাধীদের ক্ষেত্রে শাস্তির অমোঘ অনিবার্যতা।",
    core_meaning_en: "Vastness of divine mercy contrasted with the inescapable certainty of corrective punishment upon unrepentant criminal nodes.",
    meta_bn: "All-Encompassing Mercy & Inescapable Corrective Retribution",
    meta_en: "All-Encompassing Mercy & Inescapable Corrective Retribution",
    lexicon_modern_notes: "যু রাহমাতিন ওয়াসী‘আহ (ذُو رَحْمَةٍۢ وَٰسِعَةٍۢ - পরম প্রশস্ত করুণাময়)। লা ইউরাদ্দু বা’সুহু (وَلَا يُرَدُّ بَأْسُهُۥ - তাঁর শাস্তি প্রতিহত করা যায় না)।"
  },
  153: {
    modern_translation_bn: "আর এটিই হলো আমার সুষম, অভ্রান্ত ও ভারসাম্যপূর্ণ পথ—সিরাতুল মুস্তাকীম (صِرَٰطِى مُسْتَقِيمًۭا); অতএব তোমরা এই একক মহাসড়ক অনুসরণ করো (فَٱتَّبِعُوهُ), এবং অন্যান্য বিচ্ছিন্ন বিপথগামী শাখা-পথ অনুসরণ করো না (وَلَا تَتَّبِعُوا۟ ٱلسُّبُلَ)—কেননা তা তোমাদেরকে তাঁর মূল কেন্দ্র ও ঐক্য থেকে বিচ্ছিন্ন করে ফেলবে; এটিই হলো তাঁর বিশেষ নির্দেশ, যেন তোমরা সার্বক্ষণিক সিস্টেমিক প্রটেকশন বা তাকওয়া (تَتَّقُونَ) বজায় রাখতে পারো!",
    modern_translation_en: "And this is My invariant, straight, and balanced trajectory (صِرَٰطِى مُسْتَقِيمًۭا); therefore execute and follow it exclusively (فَٱتَّبِعُوهُ), and do not follow diverging divergent sub-paths (وَلَا تَتَّبِعُوا۟ ٱلسُّبُلَ)—for they will fragment you away from His central path; this is what He has enjoined upon you, so that you may maintain systemic integrity and Taqwa (تَتَّقُونَ)!",
    core_meaning_bn: "সিরাতুল মুস্তাকীমের একক পথ অনুসরণের গুরুত্ব এবং বিচ্ছিন্ন বিভ্রান্তিকর মতবাদের পরিণতি থেকে আত্মরক্ষা।",
    core_meaning_en: "Exclusivity of the single coherent highway of truth; prohibition against sectarian branching that fragments societal cohesion.",
    meta_bn: "The Invariant Coherent Highway & Prohibition of Branching Divergence",
    meta_en: "The Invariant Coherent Highway & Prohibition of Branching Divergence",
    lexicon_modern_notes: "সিরাতী মুস্তাক্বীমা (صِرَٰطِى مُسْتَقِيمًۭا - আমার সোজা ও নিখুঁত পথ)। আস-সুবুল (ٱلسُّبُلَ - বিভ্রান্তিকর শাখা পথ)। তাত্তাকূন (تَتَّقُونَ - সিস্টেমিক তাকওয়া)।"
  },
  154: {
    modern_translation_bn: "অতঃপর আমরা মূসাকে কিতাব ও পূর্ণাঙ্গ সিস্টেম বিধান দিয়েছিলাম—যা ছিল সৎকর্মশীল অপটিমাইজারদের প্রতি নেয়ামতের পূর্ণতা (تَمَامًا عَلَى ٱلَّذِىٓ أَحْسَنَ), এবং প্রতিটি বিষয়ের বিশদ বিবরণ ও অ্যালগরিদম (وَتَفْصِيلًۭا لِّكُلِّ شَىْءٍۢ), পথনির্দেশনা ও রহমত—যাতে তারা তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের সান্নিধ্যে চূড়ান্ত সাক্ষাতে পূর্ণ বিশ্বাস রাখে।",
    modern_translation_en: "Then We granted Musa the Scripture, completing Our favor upon those who excel in righteousness (تَمَامًا عَلَى ٱلَّذِىٓ أَحْسَنَ), providing a comprehensive breakdown of all things (وَتَفْصِيلًۭا لِّكُلِّ شَىْءٍۢ), guidance and mercy, so that they might firmly believe in the encounter with their Supreme System Architect.",
    core_meaning_bn: "মূসাকে প্রদত্ত তাওরাতের পূর্ণাঙ্গতা ও স্পষ্টতা এবং আল্লাহর সাথে সাক্ষাতের বিশ্বাস সুদৃঢ়করণ।",
    core_meaning_en: "Completeness of the Mosaic code providing detailed governance guidelines and grounding faith in the final audit.",
    meta_bn: "Mosaic Scriptural Completeness & Grounding Faith in Audit",
    meta_en: "Mosaic Scriptural Completeness & Grounding Faith in Audit",
    lexicon_modern_notes: "তামামান (تَمَامًا - পূর্ণতা দান)। তাফসীলান লিকুল্লি শাই (وَتَفْصِيلًۭا لِّكُلِّ شَىْءٍۢ - প্রতিটি বিষয়ের সুস্পষ্ট বিবরণ)।"
  },
  156: {
    modern_translation_bn: "পাছে তোমরা এমন অজুহাত দেখাও যে: ‘মৌলিক কিতাব ও সিস্টেম ম্যানুয়াল তো কেবল আমাদের পূর্ববর্তী দুটি দলের ওপরই অবতীর্ণ হয়েছিল (إِنَّمَآ أُنزِلَ ٱلْكِتَـٰبُ عَلَىٰ طَآئِفَتَيْنِ مِن قَبْلِنَا), আর আমরা তাদের ভাষা ও পঠন-পাঠন সম্পর্কে সম্পূর্ণ অনবগত ছিলাম!’",
    modern_translation_en: "Lest you should offer the pretext: 'The System Manual was downlinked only to two factions before us (إِنَّمَآ أُنزِلَ ٱلْكِتَـٰبُ عَلَىٰ طَآئِفَتَيْنِ مِن قَبْلِنَا), and we were entirely unaware of their study and recitations!'",
    core_meaning_bn: "কুরআন নাযিলের ফলে অজ্ঞতার অজুহাত উপস্থাপন করার পথ বন্ধ হওয়ার ঘোষণা।",
    core_meaning_en: "Elimination of historical alibis claiming lack of access to scriptural intelligence due to linguistic isolation.",
    meta_bn: "Elimination of Information Isolation Pretexts",
    meta_en: "Elimination of Information Isolation Pretexts",
    lexicon_modern_notes: "উংযিলাল কিতাব (أُنزِلَ ٱلْكِتَـٰبُ - ম্যানুয়াল অবতীর্ণ হওয়া)। ত্বায়িফাতাইন (طَآئِفَتَيْنِ - পূর্ববর্তী দুই জাতি)।"
  },
  160: {
    modern_translation_bn: "যে ব্যক্তি একটি পজিটিভ এনার্জি ও পুণ্যময় কাজ নিয়ে আসবে (مَن جَآءَ بِٱلْحَسَنَةِ), তার জন্য রয়েছে তার দশগুণ সুষম আউটপুট (فَلَهُۥ عَشْرُ أَمْثَالِهَا); আর যে ব্যক্তি কোনো নেতিবাচক এন্ট্রপিক ত্রুটি বা মন্দ কাজ নিয়ে আসবে (وَمَن جَآءَ بِٱلسَّيِّئَةِ), তাকে কেবল তার সমপরিমাণ নেতিবাচক ফলই দেওয়া হবে—তাদের প্রতি সামান্যতম অবিচার বা জুলুম করা হবে না (وَهُمْ لَا يُظْلَمُونَ)।",
    modern_translation_en: "Whoever arrives with a positive energy output or righteous deed (مَن جَآءَ بِٱلْحَسَنَةِ), for him is a tenfold amplification of its value (فَلَهُۥ عَشْرُ أَمْثَالِهَا); whereas whoever arrives with a destructive entropic flaw or evil deed (وَمَن جَآءَ بِٱلسَّيِّئَةِ), he will not be requited except with its exact equivalent—and they will never be dealt with unjustly (وَهُمْ لَا يُظْلَمُونَ).",
    core_meaning_bn: "সৎকাজের দশগুণ প্রতিদান বনাম অসৎকাজের সমপরিমাণ শাস্তির পরম ইনসাফপূর্ণ গাণিতিক সমীকরণ।",
    core_meaning_en: "Asymmetric grace multiplying positive outputs tenfold while strictly bounding negative outputs to equal measure without injustice.",
    meta_bn: "Asymmetric Grace Multiplier & Invariant Mathematical Justice",
    meta_en: "Asymmetric Grace Multiplier & Invariant Mathematical Justice",
    lexicon_modern_notes: "বিল-হাসানাহ (بِٱلْحَسَنَةِ - পজিটিভ আউটপুট/সৎকাজ)। ‘আশরু আমছালিহা (عَشْرُ أَمْثَالِهَا - দশগুণ এমপ্লিফিকেশন)। বিস-সাইয়িআহ (بِٱلسَّيِّئَةِ - নেগেটিভ ত্রুটি)।"
  },
  161: {
    modern_translation_bn: "বলো: ‘নিশ্চয়ই আমার সুপ্রীম সিস্টেম আর্কিটেক্ট আমাকে একটি পরম নির্ভুল ও সরল পথের দিশা দিয়েছেন (هَدَانِى رَبِّىٓ إِلَىٰ صِرَٰطٍۢ مُّسْتَقِيمٍۢ)—যা একটি সুপ্রতিষ্ঠিত জীবনবিধান ও ইবরাহীমের একনিষ্ঠ ভারসাম্যপূর্ণ মতাদর্শ (دِينًۭا قِيَمًۭا مِّلَّةَ إِبْرَٰهِيمَ حَنِيفًۭا); আর সে কখনোই কাল্পনিক অংশীদার যুক্তকারী মুশরিকদের অন্তর্ভুক্ত ছিল না।’",
    modern_translation_en: "Say: 'Indeed, my Supreme System Architect has guided me to an invariant, balanced, straight path (هَدَانِى رَبِّىٓ إِلَىٰ صِرَٰطٍۢ مُّسْتَقِيمٍۢ)—a truly established life protocol and the purely monotheistic worldview of Ibrahim (دِينًۭا قِيَمًۭا مِّلَّةَ إِبْرَٰهِيمَ حَنِيفًۭا); and he was never among those who associated false partners with Him.'",
    core_meaning_bn: "হযরত ইবরাহীমের একনিষ্ঠ একত্ববাদী দ্বীন এবং সরল পথের পূর্ণাঙ্গ অনুসরণ।",
    core_meaning_en: "Uncompromising declaration of alignment with the upright monotheistic orientation of Ibrahim.",
    meta_bn: "The Upright Abrahamic Protocol & Pure Monotheism",
    meta_en: "The Upright Abrahamic Protocol & Pure Monotheism",
    lexicon_modern_notes: "সিরাতিম মুস্তাক্বীম (صِرَٰطٍۢ مُّسْتَقِيمٍۢ - সোজা পথ)। দীনান ক্বিয়ামাহ (دِينًۭا قِيَمًۭا - সুপ্রতিষ্ঠিত জীবন ব্যবস্থা)। হানীফা (حَنِيفًۭا - একনিষ্ঠ একত্ববাদী)।"
  },
  163: {
    modern_translation_bn: "মহাজাগতিক সার্বভৌমত্বে তাঁর কোনো সমকক্ষ বা অংশীদার নেই (لَا شَرِيكَ لَهُۥ); আর আমাকে এই মৌলিক একত্ববাদের প্রতিই আদেশ করা হয়েছে, এবং আমিই হলাম সর্বপ্রথম পরম সমর্পিত ও অনুগত নোড (أَنَا۠ أَوَّلُ ٱلْمُسْلِمِينَ)।",
    modern_translation_en: "He has no architectural partner, equal, or associate in His universal sovereignty (لَا شَرِيكَ لَهُۥ); and to this fundamental monotheism I have been commanded, and I am the foremost of those who submit in total compliance (أَنَا۠ أَوَّلُ ٱلْمُسْلِمِينَ).",
    core_meaning_bn: "আল্লাহর অংশীদারহীনতা এবং প্রথম আত্মসমর্পিত বান্দা হওয়ার দৃঢ় অঙ্গীকার।",
    core_meaning_en: "Zero architectural redundancy in the cosmos; foremost dedication to pure systemic submission.",
    meta_bn: "Zero Architectural Redundancy & Foremost Systemic Submission",
    meta_en: "Zero Architectural Redundancy & Foremost Systemic Submission",
    lexicon_modern_notes: "লা শারীকা লাহু (لَا شَرِيكَ لَهُۥ - কোনো অংশীদার বা ডামি সাব-সিস্টেম নেই)। আওয়ালুল মুসলিমীন (أَوَّلُ ٱلْمُسْلِمِينَ - প্রথম পরম সমর্পিত সত্তা)।"
  },
  165: {
    modern_translation_bn: "আর তিনিই সেই পরম প্রজ্ঞাময় সত্তা—যিনি তোমাদের এই পার্থিব জীবমণ্ডলে প্রজন্মের পর প্রজন্মে স্থলাভিষিক্ত বা স্বায়ত্তশাসিত খলীফা বানিয়েছেন (جَعَلَكُمْ خَلَـٰٓئِفَ ٱلْأَرْضِ) এবং তোমাদের একজনকে অন্যের ওপর বিভিন্ন সক্ষমতা ও দক্ষতায় বহুধাপ মর্যাদায় উন্নীত করেছেন (وَرَفَعَ بَعْضَكُمْ فَوْقَ بَعْضٍۢ دَرَجَـٰتٍۢ)—যেন তিনি তোমাদের যা কিছু রিসোর্স ও যোগ্যতা দিয়েছেন তা দিয়ে তোমাদের যথাযথ পরীক্ষা নিতে পারেন; নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট হিসাব গ্রহণে ও বিচারিক প্রতিক্রিয়ায় দ্রুততম (سَرِيعُ ٱلْعِقَابِ), এবং তিনি পরম ক্ষমাশীল ও অনন্ত করুণাময় (غَفُورٌۭ رَّحِيمٌۢ)!",
    modern_translation_en: "And He is the Supreme Architect who appointed you as successive stewards, autonomous agents, and vicegerents across this terrestrial biosphere (جَعَلَكُمْ خَلَـٰٓئِفَ ٱلْأَرْضِ), and elevated some of you over others in operational ranks and faculties (وَرَفَعَ بَعْضَكُمْ فَوْقَ بَعْضٍۢ دَرَجَـٰتٍۢ)—in order to test your algorithmic performance with whatever capabilities He allocated to you; indeed, your Supreme System Architect is swift in corrective retribution (سَرِيعُ ٱلْعِقَابِ), and He is surely All-Forgiving, Boundlessly Merciful (غَفُورٌۭ رَّحِيمٌۢ)!",
    core_meaning_bn: "পৃথিবীতে মানুষের প্রতিনিধিত্ব, বৈচিত্র্যময় সক্ষমতার পরীক্ষা এবং আল্লাহর দ্রুত বিচার ও অসীম ক্ষমার বিধান।",
    core_meaning_en: "Humanity's appointment as autonomous planetary stewards; stratified talents as tests of operational integrity before the swift Auditor.",
    meta_bn: "Terrestrial Vicegerency, Stratified Talents & Swift Retributive Audit",
    meta_en: "Terrestrial Vicegerency, Stratified Talents & Swift Retributive Audit",
    lexicon_modern_notes: "খালায়িফাল আরদ্ব (خَلَـٰٓئِفَ ٱلْأَرْضِ - পৃথিবীর স্বায়ত্তশাসিত প্রতিনিধি/স্টুয়ার্ড)। দারাজাত (دَرَجَـٰتٍۢ - মর্যাদার ধাপসমূহ)। সারী‘উল ইক্বাব (سَرِيعُ ٱلْعِقَابِ - দ্রুত শাস্তি বিধানকারী)। গাফূরুর রাহীম (غَفُورٌۭ رَّحِيمٌۢ - পরম ক্ষমাশীল ও করুণাময়)।"
  }
};

let count = 0;
surahData.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.core_meaning_bn = u.core_meaning_bn;
    a.core_meaning_en = u.core_meaning_en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;

    a.metadata = a.metadata || {};
    a.metadata.core_meaning_bn = u.core_meaning_bn;
    a.metadata.core_meaning_en = u.core_meaning_en;
    a.metadata.meta_bn = u.meta_bn;
    a.metadata.meta_en = u.meta_en;
    a.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    a.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    a.metadata.theme = u.meta_bn;
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 6 Part 2.`);

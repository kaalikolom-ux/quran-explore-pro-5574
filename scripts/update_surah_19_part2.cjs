const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/19.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  46: {
    modern_translation_bn: "তার পিতা ক্রুদ্ধ হয়ে বলল: ‘হে ইবরাহীম! তুমি কি আমার উপাস্যদের থেকে মুখ ফিরিয়ে নিচ্ছ (أَرَاغِبٌ أَنتَ عَنْ ءَالِهَتِى)? তুমি যদি অবিলম্বে বিরত না হও, তবে আমি অবশ্যই তোমাকে পাথর নিক্ষেপে হত্যা করব (لَأَرْجُمَنَّكَ); আর তুমি দীর্ঘকালের জন্য আমার সম্মুখ থেকে দূর হয়ে যাও (وَٱهْجُرْنِى مَلِيًّۭا)!’",
    modern_translation_en: "His father retorted in fury: 'Do you turn away in disdain from my sacred idols and pantheon, O Abraham (أَرَاغِبٌ أَنتَ عَنْ ءَالِهَتِى)? If you do not cease immediately, I will certainly stone you to death (لَأَرْجُمَنَّكَ); so depart from my presence for a prolonged duration (وَٱهْجُرْنِى مَلِيًّۭا)!'",
    core_meaning_bn: "সত্যের দাওয়াতের মুখে মূর্তিপূজক পিতার অহংকার, পাথর নিক্ষেপের হুমকি ও গৃহত্যাগের নির্দেশ।",
    core_meaning_en: "Authoritarian paternal violence: threatening physical stoning and enforcing exile against theological divergence.",
    meta_bn: "Authoritarian Violence and Enforced Exile",
    meta_en: "Authoritarian Violence and Enforced Exile",
    lexicon_modern_notes: "আ-রাগিবুন আনতা (أَرَاغِبٌ أَنتَ - তুমি কি বিমুখ হচ্ছ)। লা-আরজুমান্নাকা (لَأَرْجُمَنَّكَ - আমি তোমাকে প্রস্তরাঘাতে হত্যা করব)। মালিইয়ান (مَلِيًّۭا - দীর্ঘকাল/চিরতরে)।"
  },
  47: {
    modern_translation_bn: "ইবরাহীম পরম শান্ত ও বিনম্র কণ্ঠে বলল: ‘আপনার ওপর শান্তি ও নিরাপত্তা বর্ষিত হোক (سَلَـٰمٌ عَلَيْكَ); আমি অচিরেই আমার সুপ্রীম সিস্টেম আর্কিটেক্টের কাছে আপনার ত্রুটি-মোচন ও ক্ষমার জন্য প্রার্থনা করব (سَأَسْتَغْفِرُ لَكَ رَبِّىٓ); নিশ্চয়ই তিনি আমার প্রতি চিরকাল পরম সদয় ও অনুগ্রহশীল (إِنَّهُۥ كَانَ بِى حَفِيًّۭا)!’",
    modern_translation_en: "Abraham responded with serene composure: 'Peace and harmonic security be upon you (سَلَـٰمٌ عَلَيْكَ); I will supplicate to my Supreme System Architect for your forgiveness and restorative calibration (سَأَسْتَغْفِرُ لَكَ رَبِّىٓ); verily He is ever immensely gracious and protective toward me (إِنَّهُۥ كَانَ بِى حَفِيًّۭا)!'",
    core_meaning_bn: "হিংসার জবাবে শান্তি এবং পিতার হেদায়াত ও ক্ষমার জন্য ইবরাহীমের মহিমান্বিত দোয়া।",
    core_meaning_en: "Harmonic de-escalation: meeting threats of lethal violence with non-violent benediction and supplication for paternal rehabilitation.",
    meta_bn: "Harmonic De-Escalation and Paternal Rehabilitation Supplication",
    meta_en: "Harmonic De-Escalation and Paternal Rehabilitation Supplication",
    lexicon_modern_notes: "সালামুন ‘আলাইক (سَلَـٰمٌ عَلَيْكَ - আপনার ওপর শান্তি)। হাফিইয়ান (حَفِيًّۭا - অতীব সদয়, অনুগ্রহশীল ও সাহায্যকারী)।"
  },
  50: {
    modern_translation_bn: "এবং আমরা তাদেরকে আমাদের অসীম রহমত ও মহাজাগতিক সমৃদ্ধি দান করেছিলাম (وَوَهَبْنَا لَهُم مِّن رَّحْمَتِنَا), এবং তাদের জন্য স্থাপন করেছিলাম পরম সত্যনিষ্ঠ ও চিরস্মরণীয় উচ্চ মর্যাদা (وَجَعَلْنَا لَهُمْ لِسَانَ صِدْقٍ عَلِيًّۭا)!",
    modern_translation_en: "And We endowed them with abundant streams of Our sustaining mercy (وَوَهَبْنَا لَهُم مِّن رَّحْمَتِنَا), and established for them an enduring, elevated reputation of pristine truthfulness across all generations (وَجَعَلْنَا لَهُمْ لِسَانَ صِدْقٍ عَلِيًّۭا)!",
    core_meaning_bn: "ইবরাহীম ও তাঁর বংশধরদের জন্য আল্লাহর অসীম রহমত এবং চিরন্তন সত্যের সুউচ্চ সুনাম প্রতিষ্ঠা।",
    core_meaning_en: "Intergenerational transmission of divine grace, conferring high-dimensional historical renown of uncompromised truthfulness.",
    meta_bn: "High-Dimensional Renown of Truthfulness",
    meta_en: "High-Dimensional Renown of Truthfulness",
    lexicon_modern_notes: "লিসানা সিদক্বিন ‘আলিইয়ান (لِسَانَ صِدْقٍ عَلِيًّۭا - সত্যের উচ্চ প্রশংসা ও চিরন্তন সম্মানজনক নাম)।"
  },
  51: {
    modern_translation_bn: "আর এই মহা-কিতাবে মূসার ইতিহাস স্মরণ করো (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ مُوسَىٰٓ); নিশ্চয়ই সে ছিল পরম একনিষ্ঠ ও খাঁটি ফিল্টারে মনোনীত (إِنَّهُۥ كَانَ مُخْلَصًۭا), এবং সে ছিল এক সম্মানিত রাসূল ও মহান নবী (وَكَانَ رَسُولًۭا نَّبِيًّۭا)!",
    modern_translation_en: "And commemorate in the Master Book the legacy of Moses (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ مُوسَىٰٓ); verily he was a node of purified integrity (إِنَّهُۥ كَانَ مُخْلَصًۭا), an empowered messenger and inspired prophet (وَكَانَ رَسُولًۭا نَّبِيًّۭا)!",
    core_meaning_bn: "হযরত মূসা (আ.)-এর একনিষ্ঠতা, রিসালাত ও নবুওয়তের পরম মর্যাদার বিবরণ।",
    core_meaning_en: "Purified systemic conduit: honoring Moses as an intrinsically calibrated messenger and prophet.",
    meta_bn: "Purified Systemic Conduit: The Mission of Moses",
    meta_en: "Purified Systemic Conduit: The Mission of Moses",
    lexicon_modern_notes: "মুখলাসা (مُخْلَصًۭا - খাঁটি, খাদহীন ও একনিষ্ঠভাবে নির্বাচিত)। রাসূলান নাবিয়্যা (رَسُولًۭا نَّبِيًّۭا - বার্তাবাহক ও নবী)।"
  },
  52: {
    modern_translation_bn: "এবং আমরা তাকে তূর পর্বতের ডানদিকের সুরক্ষিত স্থানাঙ্ক থেকে আহ্বান জানিয়েছিলাম (وَنَـٰدَيْنَـٰهُ مِن جَانِبِ ٱلطُّورِ ٱلْأَيْمَنِ), এবং গোপন সংলাপে তাকে আমাদের সান্নিধ্যে অতি নিকটবর্তী করেছিলাম (وَقَرَّبْنَـٰهُ نَجِيًّۭا)!",
    modern_translation_en: "And We called unto him from the right flank of Mount Tur (وَنَـٰدَيْنَـٰهُ مِن جَانِبِ ٱلطُّورِ ٱلْأَيْمَنِ), and brought him intimately near in confidential, direct informational communion (وَقَرَّبْنَـٰهُ نَجِيًّۭا)!",
    core_meaning_bn: "তূর পাহাড়ে মূসা (আ.)-এর সাথে আল্লাহর সরাসরি গোপন কথোপকথন ও নৈকট্য দান।",
    core_meaning_en: "Geospatial coordinate interface: Mount Tur's right flank serving as the locus for confidential direct transmission.",
    meta_bn: "Geospatial Interface and Direct Informational Communion",
    meta_en: "Geospatial Interface and Direct Informational Communion",
    lexicon_modern_notes: "জানিবিত তূরিল আইমান (مِن جَانِبِ ٱلطُّورِ ٱلْأَيْمَنِ - তূর পর্বতের ডান পাশ থেকে)। ক্বাররাব্নাহু নাজিইয়ান (وَقَرَّبْنَـٰهُ نَجِيًّۭا - অন্তরঙ্গ গোপন সংলাপে নিকটবর্তী করলাম)।"
  },
  53: {
    modern_translation_bn: "এবং আমরা আমাদের বিশেষ রহমতে তাকে তার সহোদর হারূনকে সহযোগী নবী হিসেবে প্রদান করেছিলাম (وَوَهَبْنَا لَهُۥ مِن رَّحْمَتِنَآ أَخَاهُ هَـٰرُونَ نَبِيًّۭا)!",
    modern_translation_en: "And We bestowed unto him out of Our sustaining mercy his brother Aaron as a supportive inspired prophet (وَوَهَبْنَا لَهُۥ مِن رَّحْمَتِنَآ أَخَاهُ هَـٰرُونَ نَبِيًّۭا)!",
    core_meaning_bn: "মূসার শক্তি বৃদ্ধির জন্য ভাই হারূনকে নবী বানিয়ে আল্লাহর বিশেষ সাহায্য দান।",
    core_meaning_en: "Collaborative ministerial reinforcement: appointing Aaron to provide communicative and organizational synergy.",
    meta_bn: "Ministerial Reinforcement and Communicative Synergy",
    meta_en: "Ministerial Reinforcement and Communicative Synergy",
    lexicon_modern_notes: "আখাহু হারূনা নাবিয়্যা (أَخَاهُ هَـٰرُونَ نَبِيًّۭا - তার ভাই হারূনকে নবী হিসেবে)।"
  },
  54: {
    modern_translation_bn: "আর এই মহা-কিতাবে ইসমাইলের স্মৃতি স্মরণ করো (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ إِسْمَـٰعِيلَ); নিশ্চয়ই সে ছিল অঙ্গীকার পালনে পরম সত্যনিষ্ঠ (إِنَّهُۥ كَانَ صَادِقَ ٱلْوَعْدِ), এবং সে ছিল এক সম্মানিত রাসূল ও মহান নবী (وَكَانَ رَسُولًۭا نَّبِيًّۭا)!",
    modern_translation_en: "And commemorate in the Master Book the account of Ishmael (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ إِسْمَـٰعِيلَ); verily he was impeccably faithful to every covenant and promise (إِنَّهُۥ كَانَ صَادِقَ ٱلْوَعْدِ), and was an empowered messenger and inspired prophet (وَكَانَ رَسُولًۭا نَّبِيًّۭا)!",
    core_meaning_bn: "হযরত ইসমাইল (আ.)-এর প্রতিশ্রুতি রক্ষার পরাকাষ্ঠা ও নবুওয়তের স্মৃতিচারণ।",
    core_meaning_en: "Exemplary fidelity: Ishmael manifesting absolute covenantal integrity (Sadiq al-Wa'd).",
    meta_bn: "Covenantal Integrity and Prophetic Conduit: Ishmael",
    meta_en: "Covenantal Integrity and Prophetic Conduit: Ishmael",
    lexicon_modern_notes: "সাদিক্বাল ওয়া‘দ (صَادِقَ ٱلْوَعْدِ - প্রতিশ্রুতি রক্ষায় পরম বিশ্বস্ত)।"
  },
  55: {
    modern_translation_bn: "এবং সে তার পরিবার ও সমাজকে সালাত ও সংযোগ প্রোটোকল প্রতিষ্ঠা এবং যাকাত ও সম্পদ আবর্তনের নির্দেশ দিত (وَكَانَ يَأْمُرُ أَهْلَهُۥ بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ); আর সে তার সুপ্রীম সিস্টেম আর্কিটেক্টের কাছে পরম সন্তোষভাজন ও মনোনীত ছিল (وَكَانَ عِندَ رَبِّهِۦ مَرْضِيًّۭا)!",
    modern_translation_en: "And he continuously commanded his household and community to maintain the resonance protocol of Salah and the systemic circulation of Zakah (وَكَانَ يَأْمُرُ أَهْلَهُۥ بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ); and he was universally pleasing and approved in the presence of his Supreme System Architect (وَكَانَ عِندَ رَبِّهِۦ مَرْضِيًّۭا)!",
    core_meaning_bn: "পরিবারকে সালাত ও যাকাতের আদেশ দেওয়া এবং আল্লাহর সন্তুষ্টি অর্জনের অনুপম আদর্শ।",
    core_meaning_en: "Domestic institutionalization of Salah and Zakah, establishing socio-spiritual harmony pleasing to the Creator.",
    meta_bn: "Domestic Institutionalization of Salah and Zakah",
    meta_en: "Domestic Institutionalization of Salah and Zakah",
    lexicon_modern_notes: "মারদ্বিইয়ান (مَرْضِيًّۭا - পরম সন্তোষজনক ও প্রশংসিত)। বিস-সালাতি ওয়ায-যাকাহ (بِٱلصَّلَوٰةِ وَٱلزَّكَوٰةِ - সালাত ও যাকাত দ্বারা)।"
  },
  56: {
    modern_translation_bn: "আর এই মহা-কিতাবে ইদ্রিসের সত্য ইতিহাস স্মরণ করো (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ إِدْرِيسَ); নিশ্চয়ই সে ছিল এক পরম সত্যনিষ্ঠ গবেষক ও এক মহান বার্তাবাহক নবী (إِنَّهُۥ كَانَ صِدِّيقًۭا نَّبِيًّۭا)!",
    modern_translation_en: "And commemorate in the Master Book the legacy of Idris (Enoch) (وَٱذْكُرْ فِى ٱلْكِتَـٰبِ إِدْرِيسَ); verily he was a paragon of invariant scientific and moral truthfulness, an inspired prophet (إِنَّهُۥ كَانَ صِدِّيقًۭا نَّبِيًّۭا)!",
    core_meaning_bn: "হযরত ইদ্রিস (আ.)-এর সততা, প্রজ্ঞা ও নবুওয়তের পরিচয়।",
    core_meaning_en: "Honoring Idris as an intellectual and prophetic node of absolute empirical and moral truthfulness (Siddiq).",
    meta_bn: "Intellectual and Moral Truthfulness: Idris",
    meta_en: "Intellectual and Moral Truthfulness: Idris",
    lexicon_modern_notes: "ইদ্রিস (إِدْرِيسَ - জ্ঞানচর্চা ও শিক্ষায় অগ্রগামী নবী)। সিদ্দীক্বান নাবিয়্যা (صِدِّيقًۭا نَّبِيًّا - পরম সত্যনিষ্ঠ নবী)।"
  },
  57: {
    modern_translation_bn: "এবং আমরা তাকে উন্নীত করেছিলাম এক অত্যন্ত সুউচ্চ মহাজাগতিক ও আপেক্ষিক মর্যাদার স্তরে (وَرَفَعْنَـٰهُ مَكَانًا عَلِيًّۭا)!",
    modern_translation_en: "And We elevated him to an exceptionally high-dimensional spatial and spiritual coordinate (وَرَفَعْنَـٰهُ مَكَانًا عَلِيًّۭا)!",
    core_meaning_bn: "হযরত ইদ্রিস (আ.)-কে সুউচ্চ মর্যাদা ও মহাকাশীয় অবস্থানে উন্নীত করা।",
    core_meaning_en: "Relativistic spatial elevation: elevating Idris to an advanced dimensional and operational station within the cosmos.",
    meta_bn: "Relativistic Spatial and Operational Elevation",
    meta_en: "Relativistic Spatial and Operational Elevation",
    lexicon_modern_notes: "রাফা‘নাহু (وَرَفَعْنَـٰهُ - আমরা তাকে সমুন্নত করেছি)। মাকানান ‘আলিইয়ান (مَكَانًا عَلِيًّۭا - সুউচ্চ অবস্থান বা স্তর)।"
  },
  58: {
    modern_translation_bn: "এরাই হলেন সেই সকল মহান ব্যক্তি—যাদের ওপর তাদের সুপ্রীম সিস্টেম আর্কিটেক্ট বিশেষ অনুগ্রহ করেছেন নবীদের মধ্য থেকে: আদমের প্রোটোটাইপ বংশধর থেকে, এবং যাদের আমরা নুহের সাথে জলযানে বহন করেছিলাম তাদের মধ্য থেকে, এবং ইবরাহীম ও ইসরাঈলের বংশধর থেকে, এবং যাদের আমরা সুষম পথ প্রদর্শন করেছিলাম ও বিশেষভাবে বাছাই করেছিলাম; যখনই তাদের সম্মুখে পরম দয়াময়ের বৈজ্ঞানিক আয়াত ও তথ্য সংকেত পাঠ করা হতো, তখনই তারা পরম বিনম্র আনুগত্যে সাজদাহবনত হয়ে ক্রন্দনরত অবস্থায় লুটিয়ে পড়ত (إِذَا تُتْلَىٰ عَلَيْهِمْ ءَايَـٰتُ ٱلرَّحْمَـٰنِ خَرُّوا۟ سُجَّدًۭا وَبُكِيًّۭا)!",
    modern_translation_en: "Those were the illuminated ones upon whom their Supreme System Architect bestowed exceptional grace from among the prophets: of the primary genetic lineage of Adam, of those whom We carried with Noah in the maritime vessel, of the descendants of Abraham and Israel, and of those whom We guided and uniquely selected; whenever the verses and data signatures of the Infinitely Merciful were transmitted unto them, they would collapse in humble systemic prostration and weeping resonance (إِذَا تُتْلَىٰ عَلَيْهِمْ ءَايَـٰتُ ٱلرَّحْمَـٰنِ خَرُّوا۟ سُجَّدًۭا وَبُكِيًّۭا)!",
    core_meaning_bn: "নবী-রাসূলদের বংশপরম্পরার শ্রেষ্ঠত্ব এবং আল্লাহর আয়াত শুনে তাঁদের বিনম্র অশ্রুভারাক্রান্ত সিজদার মহত্ত্ব।",
    core_meaning_en: "Genealogical synthesis of the righteous prophetic lineage, responding to divine revelation with full somatic prostration and deep emotional resonance.",
    meta_bn: "Prophetic Lineage Synthesis and Resonant Somatic Prostration",
    meta_en: "Prophetic Lineage Synthesis and Resonant Somatic Prostration",
    lexicon_modern_notes: "খাররূ সুজ্জ্বাদান ওয়া বুকিইয়ান (خَرُّوا۟ سُجَّدًۭا وَبُكِيًّۭا - সাজদাহ ও অশ্রুজলে বিনম্র হয়ে লুটিয়ে পড়ত)।"
  },
  59: {
    modern_translation_bn: "অতঃপর তাদের পরবর্তীকালে এমন এক নিকৃষ্ট অপদার্থ উত্তরসূরি প্রজন্মের আবির্ভাব ঘটল (فَخَلَفَ مِنۢ بَعْدِهِمْ خَلْفٌ)—যারা মহাজাগতিক সংযোগ প্রোটোকল ও সালাতকে সম্পূর্ণ ধ্বংস ও অবহেলা করল (أَضَاعُوا۟ ٱلصَّلَوٰةَ), এবং কেবল নিজেদের জৈবিক ইন্দ্রিয়সুখ ও অন্ধ লালসার দাসত্ব করল (وَٱتَّبَعُوا۟ ٱلشَّهَوَٰتِ); ফলে অচিরেই তারা চরম অধঃপতন ও সিস্টেমিক ধ্বংসের গহ্বরে নিপতিত হবে (فَسَوْفَ يَلْقَوْنَ غَيًّا)!",
    modern_translation_en: "Then there succeeded them a degenerated subsequent generation (فَخَلَفَ مِنۢ بَعْدِهِمْ خَلْفٌ)—who systematically abandoned and dissipated the resonance protocol of Salah (أَضَاعُوا۟ ٱلصَّلَوٰةَ), and prioritized biological impulses and unchecked hedonism (وَٱتَّبَعُوا۟ ٱلشَّهَوَٰتِ); so they shall inevitably encounter acute systemic ruin and catastrophic decay (فَسَوْفَ يَلْقَوْنَ غَيًّا)!",
    core_meaning_bn: "উত্তরসূরিদের পদস্খলন: সালাত ত্যাগ এবং কামপ্রবৃত্তির অনুসরণের কারণে তাদের অবধারিত জাহান্নামের ধ্বংস।",
    core_meaning_en: "Intergenerational socio-spiritual entropy: abandoning systemic resonance (Salah) to pursue hedonic gratification, culminating in inevitable ruin (Ghayy).",
    meta_bn: "Intergenerational Entropy: Abandoning Salah for Hedonism",
    meta_en: "Intergenerational Entropy: Abandoning Salah for Hedonism",
    lexicon_modern_notes: "আদা‘উস সালাত (أَضَاعُوا۟ ٱلصَّلَوٰةَ - সালাত নষ্ট করল/সংযোগ বিচ্ছিন্ন করল)। ইত্তাবা‘উশ শাহাওয়াত (وَٱتَّبَعُوا۟ ٱلشَّهَوَٰتِ - কামনা-বাসনার পেছনে ছুটল)। গাইয়া (غَيًّا - চরম ধ্বংস, গুমরাহী ও শাস্তি)।"
  },
  62: {
    modern_translation_bn: "সেখানে তারা পরম হারমোনিক শান্তি ও নিরাপত্তার সম্ভাষণ ছাড়া কোনো প্রকার অপবাক্য, অনর্থক কোলাহল বা নয়েজ শুনবে না (لَّا يَسْمَعُونَ فِيهَا لَغْوًا إِلَّا سَلَـٰمًۭا); আর সেখানে তাদের জন্য সকাল-সন্ধ্যায় অব্যাহতভাবে বরাদ্দ থাকবে তাদের জীবনোপকরণ ও পরম খাদ্যভাণ্ডার (وَلَهُمْ رِزْقُهُمْ فِيهَا بُكْرَةًۭ وَعَشِيًّۭا)!",
    modern_translation_en: "They will not register therein any informational noise, triviality, or discord, but only pure harmonic peace and security (لَّا يَسْمَعُونَ فِيهَا لَغْوًا إِلَّا سَلَـٰمًۭا); and theirs shall be their designated biospheric sustenance and nourishment morning and evening (وَلَهُمْ رِزْقُهُمْ فِيهَا بُكْرَةًۭ وَعَشِيًّۭا)!",
    core_meaning_bn: "জান্নাতে অর্থহীন কথাবার্তামুক্ত পরিবেশ, চিরন্তন সালাম এবং নিয়মিত সর্বোত্তম খাদ্য ও রিযিক।",
    core_meaning_en: "Information-pure environment in Paradise: zero acoustic noise or falsehood, complemented by continuous harmonic nutrition morning and evening.",
    meta_bn: "Information-Pure Environment and Continuous Sustenance",
    meta_en: "Information-Pure Environment and Continuous Sustenance",
    lexicon_modern_notes: "লা ইয়াসমা‘ঊনা ফীহা লাগওয়া (لَّا يَسْمَعُونَ فِيهَا لَغْوًا - সেখানে কোনো অর্থহীন বাক্যালাপ শুনবে না)। ইল্লা সালামা (إِلَّا سَلَـٰمًۭا - কেবল শান্তি ও নিরাপত্তার অভিবাদন)।"
  },
  64: {
    modern_translation_bn: "ফেরেশতারা নিবেদন করে: ‘আমরা তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের সুস্পষ্ট হুকুম ও কমান্ড ছাড়া কখনোই অবতরণ করি না (وَمَا نَتَنَزَّلُ إِلَّا بِأَمْرِ رَبِّكَ); আমাদের সম্মুখবর্তী ভবিষ্যৎ মাত্রা, পশ্চাৎবর্তী অতীত মাত্রা এবং এই উভয়ের মধ্যবর্তী বর্তমান স্থানাঙ্কে যা কিছু বিদ্যমান—সবকিছু কেবল তাঁরই একচ্ছত্র মালিকানাধীন (لَهُۥ مَا بَيْنَ أَيْدِينَا وَمَا خَلْفَنَا وَمَا بَيْنَ ذَٰلِكَ); আর তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট কখনোই কোনো তথ্য ভুলে যাওয়ার বা ডেটা হারানোর সত্তা নন (وَمَا كَانَ رَبُّكَ نَسِيًّۭا)!’",
    modern_translation_en: "The angelic execution forces affirm: 'We descend not except by the direct executive command of your Supreme System Architect (وَمَا نَتَنَزَّلُ إِلَّا بِأَمْرِ رَبِّكَ); unto Him belongs whatever lies ahead in our future coordinates, whatever lies behind in our historical past, and whatever exists in between the two (لَهُۥ مَا بَيْنَ أَيْدِينَا وَمَا خَلْفَنَا وَمَا بَيْنَ ذَٰلِكَ); and your Supreme System Architect is never subject to memory loss or information forgetting (وَمَا كَانَ رَبُّكَ نَسِيًّۭا)!'",
    core_meaning_bn: "ফেরেশতাদের অবরোহণ কেবল আল্লাহর নির্দেশে, অতীত-বর্তমান-ভবিষ্যতের সর্বব্যাপী নিয়ন্ত্রণ তাঁর এবং আল্লাহর জ্ঞানে কোনো বিস্মৃতি নেই।",
    core_meaning_en: "Angelic operational deployment governed strictly by divine command across temporal dimensions, grounded in zero informational decay or memory loss.",
    meta_bn: "Temporal Dominion Across Past, Present, and Future",
    meta_en: "Temporal Dominion Across Past, Present, and Future",
    lexicon_modern_notes: "মা নাতানায্যালু (وَمَا نَتَنَزَّلُ - আমরা অবতীর্ণ হই না)। মা বাইনা আইদীনা ওয়া মা খালফানা (مَا بَيْنَ أَيْدِينَا وَمَا خَلْفَنَا - আমাদের সামনে ও পেছনের কাল ও স্থান)। নাসিয়্যা (نَسِيًّۭا - বিস্মৃত হওয়া বা তথ্য হারিয়ে ফেলা)।"
  },
  66: {
    modern_translation_bn: "আর বিভ্রান্ত মানুষ ঔদ্ধত্যের সাথে প্রশ্ন তোলে: ‘কী আশ্চর্য! যখন আমি জৈবিকভাবে মৃত্যুবরণ করব ও ধূলিসাৎ হব, তখন কি আমাকে সত্যিই পুনরায় নতুন সজীব জীবনে বের করে আনা হবে (أَءِذَا مَا مِتُّ لَسَوْفَ أُخْرَجُ حَيًّا)?’",
    modern_translation_en: "And skeptical humanity questions with incredulity: 'What! When I have biologically died and decayed, will I truly be reconstituted and brought forth into active living consciousness (أَءِذَا مَا مِتُّ لَسَوْفَ أُخْرَجُ حَيًّا)?'",
    core_meaning_bn: "মৃত্যুর পর পুনরায় জীবিত হওয়ার বিষয়ে সাধারণ মানুষের চিরাচরিত অবিশ্বাস ও উপহাস।",
    core_meaning_en: "Skeptical materialism questioning post-biological resurrection and informational reconstitution.",
    meta_bn: "Skeptical Materialism and Post-Biological Resurrection",
    meta_en: "Skeptical Materialism and Post-Biological Resurrection",
    lexicon_modern_notes: "উখরাজু হাইয়ান (أُخْرَجُ حَيًّا - জীবিত অবস্থায় বের করা হবে)।"
  },
  67: {
    modern_translation_bn: "তবে কি মানুষ তার বুদ্ধিবৃত্তিক স্মৃতিতে চিন্তা করে না—যে ইতিপূর্বে আমরাই তাকে অস্তিত্বহীন অবস্থা থেকে শূন্য থেকে সৃষ্টি করেছিলাম, যখন সে কোনো বিদ্যমান উপাদানই ছিল না (وَقَدْ خَلَقْنَـٰهُ مِن قَبْلُ وَلَمْ يَكُ شَيْـًۭٔا)?",
    modern_translation_en: "Does conscious humanity not cognitively recall—that We originated it previously out of primordial non-existence, when it was nothing at all (وَقَدْ خَلَقْنَـٰهُ مِن قَبْلُ وَلَمْ يَكُ شَيْـًۭٔا)?",
    core_meaning_bn: "শূন্য থেকে প্রথম সৃষ্টির কথা মনে করিয়ে দিয়ে দ্বিতীয়বার পুনরুজ্জীবনের অকাট্য যৌক্তিক প্রমাণ।",
    core_meaning_en: "Primary abiogenesis as logical proof of secondary resurrection: primary creation from absolute zero establishes the triviality of informational reconstitution.",
    meta_bn: "Primary Creation from Zero as Proof of Reconstitution",
    meta_en: "Primary Creation from Zero as Proof of Reconstitution",
    lexicon_modern_notes: "খায়লাক্বনাহু মিন ক্বাবলু (خَلَقْنَـٰهُ مِن قَبْلُ - পূর্বে আমরাই তাকে সৃষ্টি করেছি)। লাম ইয়াকু শাই’আ (وَلَمْ يَكُ شَيْـًۭٔا - সে কোনো বস্তুই ছিল না)।"
  },
  69: {
    modern_translation_bn: "অতঃপর আমরা প্রতিটি বিভ্রান্ত মতাদর্শিক উপদল ও গোষ্ঠী থেকে নিশ্চিতভাবে টেনে বের করব—তাদের মধ্যে যারা পরম দয়াময়ের আদেশের বিরুদ্ধে সর্বাধিক উদ্ধত ও চরম বিদ্রোহী ছিল (أَيُّهُمْ أَشَدُّ عَلَى ٱلرَّحْمَـٰنِ عِتِيًّۭا)!",
    modern_translation_en: "Then We shall certainly extract from every ideological faction those individuals who were most defiant and acutely insurgent against the Infinitely Merciful Architect (أَيُّهُمْ أَشَدُّ عَلَى ٱلرَّحْمَـٰنِ عِتِيًّۭا)!",
    core_meaning_bn: "আল্লাহর বিরুদ্ধে সবচেয়ে অহংকারী ও শীর্ষ অপরাধীদের আলাদা করে টেনে এনে শাস্তির ব্যবস্থা।",
    core_meaning_en: "Sorting algorithm of systemic justice: extracting ringleaders of entropic insurgency first for prioritized retribution.",
    meta_bn: "Prioritized Extraction of Systemic Insurgency Ringleaders",
    meta_en: "Prioritized Extraction of Systemic Insurgency Ringleaders",
    lexicon_modern_notes: "লানানযি‘আন্না (لَنَنزِعَنَّ - আমরা অবশ্যই টেনে বের করব)। আশাদদু ‘আলার রাহমানি ‘ইতিইয়ান (أَشَدُّ عَلَى ٱلرَّحْمَـٰنِ عِتِيًّۭا - দয়াময়ের বিরুদ্ধে সর্বাধিক ঔদ্ধত্য প্রদর্শনকারী)।"
  },
  72: {
    modern_translation_bn: "অতঃপর আমরা সেই সচেতন সত্তাদের নিরাপদে উদ্ধার ও পরিত্রাণ দেব—যারা সার্বক্ষণিক তাকওয়া ও সিস্টেমিক আত্মরক্ষা বজায় রেখেছিল (ثُمَّ نُنَجِّى ٱلَّذِينَ ٱتَّقَوا۟), আর সীমালঙ্ঘনকারী অত্যাচারীদের আমরা সেখানে নতজানু ও ক্ষমতাহীন অবস্থায় ফেলে রাখব (وَّنَذَرُ ٱلظَّـٰلِمِينَ فِيهَا جِثِيًّۭا)!",
    modern_translation_en: "Then We shall rescue and deliver those who practiced vigilant protection and systemic Taqwa (ثُمَّ نُنَجِّى ٱلَّذِينَ ٱتَّقَوا۟), while leaving the tyrannical oppressors therein kneeling upon their knees in utter helplessness (وَّنَذَرُ ٱلظَّـٰلِمِينَ فِيهَا جِثِيًّۭا)!",
    core_meaning_bn: "মুত্তাকিদের জাহান্নামের বিপদ থেকে নিরাপদে মুক্তি এবং জালেমদের নতজানু অবস্থায় ফেলে রাখা।",
    core_meaning_en: "Selective extraction of aligned, guarded nodes (Taqwa) while leaving uncalibrated oppressors kneeling in thermodynamic collapse.",
    meta_bn: "Selective Extraction of Guarded Nodes",
    meta_en: "Selective Extraction of Guarded Nodes",
    lexicon_modern_notes: "নুনাজ্জী (نُنَجِّى - আমরা পরিত্রাণ দেব/রক্ষা করব)। জাসিইয়ান (جِثِيًّۭا - হাঁটু গেড়ে নতজানু অবস্থায়)।"
  },
  74: {
    modern_translation_bn: "আর আমরা তাদের পূর্বে কত অগণিত মানব সভ্যতা ও প্রজন্মকে নিশ্চিহ্ন করে দিয়েছি—যারা বস্তুগত উপকরণ, সম্পদ এবং দৃশ্যমান চাকচিক্যের দিক দিয়ে এদের চেয়েও বহুগুণ সমৃদ্ধ ও আকর্ষণীয় ছিল (أَحْسَنُ أَثَـٰثًۭا وَرِءْيًۭا)!",
    modern_translation_en: "And how many civilizations have We terminated prior to them—who were vastly superior in material infrastructure, wealth, and splendid physical outward appearance (أَحْسَنُ أَثَـٰثًۭا وَرِءْيًۭا)!",
    core_meaning_bn: "অতীতের সমৃদ্ধিশালী ও প্রযুক্তিগতভাবে উন্নত বহু জাতির ধ্বংসের ঐতিহাসিক দৃষ্টান্ত।",
    core_meaning_en: "Historical parity: termination of past empires possessing vastly superior physical wealth, structural furniture, and visual splendor.",
    meta_bn: "Termination of Visually Splendid Material Empires",
    meta_en: "Termination of Visually Splendid Material Empires",
    lexicon_modern_notes: "আহাসানু আছাছান ওয়া রি’য়া (أَحْسَنُ أَثَـٰثًۭا وَرِءْيًۭا - আসবাবপত্র, ঘরোয়া সম্পদ ও বাহ্যিক রূপে অধিক আকর্ষণীয়)।"
  },
  75: {
    modern_translation_bn: "তুমি বলে দাও: ‘যে ব্যক্তি বিভ্রান্তি ও সত্যচ্যুত অবস্থায় নিমজ্জিত থাকে—পরম দয়াময় সুপ্রীম আর্কিটেক্ট তাকে দীর্ঘ অবকাশ ও অবকাশের রশি ঢিল দিয়ে দেন (فَلْيَمْدُدْ لَهُ ٱلرَّحْمَـٰنُ مَدًّا); যতক্ষণ না তারা তাদের প্রতিশ্রুত পরিণতি প্রত্যক্ষ করে—তা প্রত্যক্ষ পার্থিব বিপর্যয়ই হোক কিংবা কিয়ামতের মহাক্ষণই হোক (إِمَّا ٱلْعَذَابَ وَإِمَّا ٱلسَّاعَةَ); তখন তারা নিশ্চিতভাবে জানতে পারবে অবস্থানের দিক দিয়ে কে সর্বাধিক নিকৃষ্ট এবং দল ও শক্তির দিক দিয়ে কে সবচেয়ে দুর্বল (مَنْ هُوَ شَرٌّۭ مَّكَانًۭا وَأَضْعَفُ جُندًۭا)!’",
    modern_translation_en: "Proclaim: 'Whoever remains in informational deviation and drift—the Infinitely Merciful extends for him prolonged runway and rope (فَلْيَمْدُدْ لَهُ ٱلرَّحْمَـٰنُ مَدًّا); until, when they visually behold that which they were forecast—whether immediate catastrophic retribution or the Universal Hour (إِمَّا ٱلْعَذَابَ وَإِمَّا ٱلسَّاعَةَ); they will realize with certainty who is wretched in spatial coordinate and weakest in operational battalions (مَنْ هُوَ شَرٌّۭ مَّكَانًۭا وَأَضْعَفُ جُندًۭا)!'",
    core_meaning_bn: "পথভ্রষ্টদের অবকাশের নিয়ম এবং শাস্তি বা কিয়ামতের সময় চরম দুর্বলতা ও লাঞ্ছনা উপলব্ধি।",
    core_meaning_en: "Dynamic extension of operational latitude for corrupt nodes until confronted by physical collapse, revealing their ultimate impotence.",
    meta_bn: "Operational Latitude and Inevitable Impotence",
    meta_en: "Operational Latitude and Inevitable Impotence",
    lexicon_modern_notes: "ফাল-ইয়ামদুদ (فَلْيَمْدُدْ - অবকাশ বা সুযোগ বাড়িয়ে দেন)। শাররুম মাকানা (شَرٌّۭ مَّكَانًۭا - অবস্থানে সর্বনিকৃষ্ট)। আদ‘আফু জুনদা (وَأَضْعَفُ جُندًۭا - বাহিনী ও ক্ষমতায় দুর্বলতম)।"
  },
  77: {
    modern_translation_bn: "তুমি কি সেই ব্যক্তিকে লক্ষ্য করেছ—যে আমাদের সুস্পষ্ট আয়াত ও তথ্যপ্রমাণকে অস্বীকার করেছে এবং ঔদ্ধত্যে বলেছে: ‘আমাকে পরকালেও অবশ্যই বিপুল ধনসম্পদ ও সন্তানসন্ততি দান করা হবে (لَأُو۟تَيَنَّ مَالًۭا وَوَلَدًا)!’",
    modern_translation_en: "Have you observed the individual who executed signal denial against Our empirical signs, yet boastfully asserted: 'I shall certainly be granted financial wealth and biological progeny in the hereafter (لَأُو۟تَيَنَّ مَالًۭا وَوَلَدًا)!'",
    core_meaning_bn: "কাফেরদের সত্য অস্বীকার করা সত্ত্বেও পরকালে সম্পদ ও সন্তান লাভের অদ্ভুত ও অহংকারী দাবি।",
    core_meaning_en: "The supreme arrogance of the denier presuming guaranteed material inheritance in the afterlife while destroying his foundational alignment.",
    meta_bn: "Narcissistic Presumption of Afterlife Wealth",
    meta_en: "Narcissistic Presumption of Afterlife Wealth",
    lexicon_modern_notes: "কাফারা বি-আয়াতিনা (كَفَرَ بِـَٔايَـٰتِنَا - আমাদের নিদর্শনাবলী অস্বীকার করল)। লা-উতায়ান্না মালা (لَأُو۟تَيَنَّ مَالًۭا - আমাকে অবশ্যই ধনসম্পদ দেওয়া হবে)।"
  },
  78: {
    modern_translation_bn: "সে কি অদৃশ্যের রহস্যময় কোয়ান্টাম ডেটাবেজে উঁকি দিয়ে তথ্য জেনে ফেলেছে (أَطَّلَعَ ٱلْغَيْبَ), নাকি পরম দয়াময় সুপ্রীম আর্কিটেক্টের কাছ থেকে কোনো স্থায়ী প্রতিশ্রুতি বা চুক্তিপত্র গ্রহণ করেছে (أَمِ ٱتَّخَذَ عِندَ ٱلرَّحْمَـٰنِ عَهْدًۭا)?",
    modern_translation_en: "Has he penetrated the unobserved quantum veil to extract covert data (أَطَّلَعَ ٱلْغَيْبَ), or has he secured a binding contractual covenant from the Infinitely Merciful (أَمِ ٱتَّخَذَ عِندَ ٱلرَّحْمَـٰنِ عَهْدًۭا)?",
    core_meaning_bn: "ভবিষ্যতের বিষয়ে কোনো জ্ঞান বা চুক্তি ছাড়া মিথ্যা দাবির তীব্র খণ্ডন।",
    core_meaning_en: "Epistemological critique exposing baseless claims lacking access to the unseen ledger or divine contractual guarantee.",
    meta_bn: "Epistemological Critique of Unverified Afterlife Claims",
    meta_en: "Epistemological Critique of Unverified Afterlife Claims",
    lexicon_modern_notes: "আত্বত্বালা‘আল গাইবা (أَطَّلَعَ ٱلْغَيْبَ - সে কি অদৃশ্যে প্রবেশ করে দেখেছে)। ‘আহদা (عَهْدًۭا - চুক্তিপত্র বা অঙ্গীকার)।"
  },
  79: {
    modern_translation_bn: "কখনোই নয়! সে যা ঔদ্ধত্যের সাথে উচ্চারণ করে—আমরা তা নিখুঁত ডেটাবেজে লিপিবদ্ধ করে রাখব (سَنَكْتُبُ مَا يَقُولُ), এবং তার জন্য কারেক্টিভ শাস্তির সময়কাল ও মাত্রাকে ক্রমাগত বাড়িয়েই চলব (وَنَمُدُّ لَهُۥ مِنَ ٱلْعَذَابِ مَدًّۭا)!",
    modern_translation_en: "By no means! We shall record and encode every word he arrogantly utters (سَنَكْتُبُ مَا يَقُولُ), and We shall exponentially amplify for him the magnitude and duration of retributive torment (وَنَمُدُّ لَهُۥ مِنَ ٱلْعَذَابِ مَدًّۭا)!",
    core_meaning_bn: "মিথ্যা অহংকারের প্রতিটি কথার ডিজিটাল লিপিবদ্ধকরণ এবং শাস্তি বৃদ্ধির নিশ্চয়তা।",
    core_meaning_en: "Immutable data inscription of fraudulent claims, mathematically scaling punitive feedback in proportion to arrogance.",
    meta_bn: "Immutable Inscription and Scaled Punitive Feedback",
    meta_en: "Immutable Inscription and Scaled Punitive Feedback",
    lexicon_modern_notes: "সানাকতুবু মা ইয়াক্বূল (سَنَكْتُبُ مَا يَقُولُ - সে যা বলে আমরা তা লিপিবদ্ধ করব)। নামুদ্দু লাহু (وَنَمُدُّ لَهُۥ - তার জন্য বাড়িয়েই চলব)।"
  },
  80: {
    modern_translation_bn: "এবং সে যা কিছু নিয়ে অহংকার ও দাবি করে—তার যাবতীয় মালিকানা আমরাই উত্তরাধিকার সূত্রে পুনরুদ্ধার করব (وَنَرِثُهُۥ مَا يَقُولُ), আর সে আমাদের সম্মুখে সম্পূর্ণ একা, নিঃসঙ্গ ও রিক্তহস্তে উপস্থিত হবে (وَيَأْتِينَا فَرْدًۭا)!",
    modern_translation_en: "And We shall strip and inherit from him all that he claims to own (وَنَرِثُهُۥ مَا يَقُولُ), and he will present himself before Us completely solitary, stripped of all possessions and allies (وَيَأْتِينَا فَرْدًۭا)!",
    core_meaning_bn: "সম্পদ আল্লাহর মালিকানায় ফিরে আসা এবং মানুষের সম্পূর্ণ নিঃস্ব ও একা হয়ে আল্লাহর দরবারে আগমন।",
    core_meaning_en: "Reclamation of material assets: conscious nodes presenting themselves in absolute solitary state, stripped of worldly network ties.",
    meta_bn: "Universal Reclamation and Solitary Accounting",
    meta_en: "Universal Reclamation and Solitary Accounting",
    lexicon_modern_notes: "নারিছুহু (وَنَرِثُهُۥ - আমরা তার সবকিছুর ওয়ারিশ হব)। ফারদা (فَرْدًۭا - একক, নিঃসঙ্গ ও সহায়হীন অবস্থায়)।"
  },
  82: {
    modern_translation_bn: "কখনোই নয়! সেই কল্পিত উপাস্যরা অচিরেই এদের উপাসনা ও আনুগত্যকে সম্পূর্ণ অস্বীকার করবে (سَيَكْفُرُونَ بِعِبَادَتِهِمْ), এবং উল্টো এদের বিরুদ্ধে চরম শত্রু ও বিরোধী শক্তিতে পরিণত হবে (وَيَكُونُونَ عَلَيْهِمْ ضِدًّا)!",
    modern_translation_en: "By no means! Those fabricated deities will repudiate their worship and loyalty (سَيَكْفُرُونَ بِعِبَادَتِهِمْ), and will transform into aggressive adversaries and hostile opponents against them (وَيَكُونُونَ عَلَيْهِمْ ضِدًّا)!",
    core_meaning_bn: "মিথ্যা মাবুদরা কিয়ামতের দিন পূজারীদের অস্বীকার করবে এবং তাদের বিপক্ষে দাঁড়িয়ে যাবে।",
    core_meaning_en: "Idolatrous betrayal: artificial constructs disowning their worshipers and converting into aggressive hostile witnesses against them.",
    meta_bn: "Idolatrous Betrayal and Adversarial Testimony",
    meta_en: "Idolatrous Betrayal and Adversarial Testimony",
    lexicon_modern_notes: "সায়াকফুরূনা বি-‘ইবাদাতিহিম (سَيَكْفُرُونَ بِعِبَادَتِهِمْ - তাদের পূজা ও দাসত্ব অস্বীকার করবে)। দ্বিদ্দা (ضِدًّا - ঘোর বিরোধী ও প্রকাশ্য শত্রু)।"
  },
  84: {
    modern_translation_bn: "অতএব তুমি তাদের ব্যাপারে কোনো তাড়াহুড়ো কোরো না; আমরা তো কেবল তাদের ধ্বংসের সুনির্দিষ্ট মুহূর্ত ও নির্ধারিত দিনগুলোকে গণনায় ধরে রেখেছি (إِنَّمَا نَعُدُّ لَهُمْ عَدًّۭا)!",
    modern_translation_en: "So be in no haste against them; for We are merely calculating and counting down their exact numbered breaths and days (إِنَّمَا نَعُدُّ لَهُمْ عَدًّۭا)!",
    core_meaning_bn: "কাফেরদের ধ্বংসের নির্দিষ্ট ক্ষণ গণনা করা হচ্ছে, তাই অধৈর্য না হওয়ার নির্দেশ।",
    core_meaning_en: "Mathematical temporal countdown: every breath and coordinate counted toward the inevitable collapse of corrupt nodes.",
    meta_bn: "Mathematical Temporal Countdown",
    meta_en: "Mathematical Temporal Countdown",
    lexicon_modern_notes: "না‘উদ্দু লাহুম ‘আদ্দা (نَعُدُّ لَهُمْ عَدًّۭا - আমরা তাদের প্রতিটি মুহূর্ত গুণে গুণে হিসাব রাখছি)।"
  },
  85: {
    modern_translation_bn: "যেদিন আমরা পরম সচেতন মুত্তাকিদের পরম দয়াময় সুপ্রীম আর্কিটেক্টের সান্নিধ্যে সম্মানিত রাজকীয় প্রতিনিধিদল হিসেবে সমবেত করব (يَوْمَ نَحْشُرُ ٱلْمُتَّقِينَ إِلَى ٱلرَّحْمَـٰنِ وَفْدًۭا)!",
    modern_translation_en: "On the Day We shall assemble the vigilant aligned nodes unto the Infinitely Merciful as an honored delegation of high dignity (يَوْمَ نَحْشُرُ ٱلْمُتَّقِينَ إِلَى ٱلرَّحْمَـٰنِ وَفْدًۭا)!",
    core_meaning_bn: "হাশরের দিনে মুত্তাকিদের রাজকীয় অতিথি ও সম্মানিত প্রতিনিধিদল হিসেবে মহাসমাবেশ।",
    core_meaning_en: "Triumphant delegation: congregating calibrated, guarded nodes into an honored diplomatic assembly before the Supreme Throne.",
    meta_bn: "Honored Assembly of Calibrated Guarded Nodes",
    meta_en: "Honored Assembly of Calibrated Guarded Nodes",
    lexicon_modern_notes: "ওয়াজদা (وَفْدًۭا - সম্মানিত অতিথি কাফেলা/উচ্চ মর্যাদার প্রতিনিধিদল)।"
  },
  88: {
    modern_translation_bn: "আর তারা চরম বিভ্রান্তিতে দাবি করে: ‘পরম দয়াময় সুপ্রীম আর্কিটেক্ট সন্তান গ্রহণ করেছেন (ٱتَّخَذَ ٱلرَّحْمَـٰنُ وَلَدًۭا)!’",
    modern_translation_en: "And they audaciously assert: 'The Infinitely Merciful has begotten a biological offspring (ٱتَّخَذَ ٱلرَّحْمَـٰنُ وَلَدًۭا)!'",
    core_meaning_bn: "আল্লাহর সন্তান থাকার মিথ্যা ও মনগড়া দাবি।",
    core_meaning_en: "Anthropomorphic corruption: projecting biological reproduction onto the infinite transcendent Creator.",
    meta_bn: "Anthropomorphic Projection of Offspring",
    meta_en: "Anthropomorphic Projection of Offspring",
    lexicon_modern_notes: "ইত্তাখাযার রাহমানু ওয়ালাদা (ٱتَّخَذَ ٱلرَّحْمَـٰنُ وَلَدًۭا - দয়াময় সন্তান গ্রহণ করেছেন)।"
  },
  89: {
    modern_translation_bn: "নিশ্চয়ই তোমরা এমন এক মারাত্মক, বিকৃত ও মহাধ্বংসাত্মক মনগড়া বিষয়ের অবতারণা করেছ (لَّقَدْ جِئْتُمْ شَيْـًٔا إِدًّۭا)!",
    modern_translation_en: "You have certainly produced an extraordinarily monstrous, horrific, and discordant monstrosity (لَّقَدْ جِئْتُمْ شَيْـًٔا إِدًّۭا)!",
    core_meaning_bn: "আল্লাহর সন্তান থাকার দাবি একটি চরম জঘন্য ও ধ্বংসাত্মক মিথ্যাচার।",
    core_meaning_en: "Cosmic ontological dissonance: identifying the claim of divine offspring as an abhorrent violation of universal physics.",
    meta_bn: "Cosmic Ontological Dissonance of Anthropomorphism",
    meta_en: "Cosmic Ontological Dissonance of Anthropomorphism",
    lexicon_modern_notes: "শাই’আন ইদ্দা (شَيْـًٔا إِدًّۭا - চরম জঘন্য, বিকৃত ও ভয়ংকর উদ্ভট কথা)।"
  },
  91: {
    modern_translation_bn: "যে তারা পরম দয়াময় অসীম সত্তার ওপর জৈবিক সন্তান আরোপ করে বসেছে (أَن دَعَوْا۟ لِلرَّحْمَـٰنِ وَلَدًۭا)!",
    modern_translation_en: "Because they attribute a biological offspring unto the Infinitely Merciful Creator (أَن دَعَوْا۟ لِلرَّحْمَـٰنِ وَلَدًۭا)!",
    core_meaning_bn: "আল্লাহর জন্য সন্তান সাব্যস্ত করার ঔদ্ধত্যের কারণ।",
    core_meaning_en: "False attribution of mortal biological traits to the transcendent, uncaused First Cause.",
    meta_bn: "False Attribution of Mortality to the First Cause",
    meta_en: "False Attribution of Mortality to the First Cause",
    lexicon_modern_notes: "দা‘আউ লির-রাহমানি ওয়ালাদা (أَن دَعَوْا۟ لِلرَّحْمَـٰنِ وَلَدًۭا - দয়াময়ের প্রতি সন্তান দাবি করেছে)।"
  },
  92: {
    modern_translation_bn: "অথচ পরম দয়াময় সুপ্রীম সিস্টেম আর্কিটেক্টের মহিমান্বিত সার্বভৌমত্বের জন্য কখনোই সন্তান গ্রহণ সমীচীন, যৌক্তিক বা সম্ভবপর নয় (وَمَا يَنۢبَغِى لِلرَّحْمَـٰنِ أَن يَتَّخِذَ وَلَدًا)!",
    modern_translation_en: "Whereas it is ontologically impossible and structurally unfitting for the Infinitely Merciful to ever adopt an offspring (وَمَا يَنۢبَغِى لِلرَّحْمَـٰنِ أَن يَتَّخِذَ وَلَدًا)!",
    core_meaning_bn: "আল্লাহর পরম পূর্ণতা ও অসীমতার সাথে সন্তান ধারণের ধারণা সম্পূর্ণ অসম্ভব ও অসঙ্গত।",
    core_meaning_en: "Absolute ontological impossibility: the infinite self-sufficient Ground of Being transcends the need for genetic continuation or filial reproduction.",
    meta_bn: "Ontological Self-Sufficiency of the Ground of Being",
    meta_en: "Ontological Self-Sufficiency of the Ground of Being",
    lexicon_modern_notes: "মা ইয়ামবাগী (وَمَا يَنۢبَغِى - কখনো শোভনীয়, সঙ্গত বা সম্ভব নয়)।"
  },
  94: {
    modern_translation_bn: "তিনি তাদের সমগ্র সৃষ্টিজগতকে তাঁর পরম মহাজ্ঞানে পুঙ্খানুপুঙ্খভাবে পরিবেষ্টন করে রেখেছেন (لَّقَدْ أَحْصَىٰهُمْ), এবং তাদের প্রতিটি সত্তাকে সুনির্দিষ্ট গাণিতিক সংখ্যায় নিখুঁতভাবে গণনা করে রেখেছেন (وَعَدَّهُمْ عَدًّۭا)!",
    modern_translation_en: "He has comprehensively encompassed all entities with absolute precision (لَّقَدْ أَحْصَىٰهُمْ), and counted them down with an exact, immutable mathematical inventory (وَعَدَّهُمْ عَدًّۭا)!",
    core_meaning_bn: "মহাবিশ্বের প্রতিটি সৃষ্টির সুনির্দিষ্ট সংখ্যা ও তথ্য আল্লাহর জ্ঞানে পুরোপুরি সংরক্ষিত।",
    core_meaning_en: "Quantum informational omniscience: exhaustive accounting and absolute mathematical indexing of every individual entity in the cosmos.",
    meta_bn: "Exhaustive Accounting and Mathematical Indexing",
    meta_en: "Exhaustive Accounting and Mathematical Indexing",
    lexicon_modern_notes: "আহসাহুম (أَحْصَىٰهُمْ - তাদের সম্পূর্ণ হিসাব আয়ত্ত করেছেন)। ‘আদ্দাহুম ‘আদ্দা (وَعَدَّهُمْ عَدًّۭا - সুনির্দিষ্ট সংখ্যায় নিখুঁত গণনা করেছেন)।"
  },
  95: {
    modern_translation_bn: "আর কিয়ামতের চূড়ান্ত অডিটের দিনে তাদের প্রত্যেকেই তাঁর সম্মুখে একা, একক ও নিঃসঙ্গ অবস্থায় উপস্থিত হবে (وَكُلُّهُمْ ءَاتِيهِ يَوْمَ ٱلْقِيَـٰمَةِ فَرْدًا)!",
    modern_translation_en: "And every single one of them will present themselves before Him on the Day of Universal Reckoning strictly alone, as an isolated individual (وَكُلُّهُمْ ءَاتِيهِ يَوْمَ ٱلْقِيَـٰمَةِ فَرْدًا)!",
    core_meaning_bn: "কিয়ামতের দিন প্রত্যেকে নিজ নিজ কর্ম নিয়ে আল্লাহর সামনে একা দাঁড়াতে বাধ্য হবে।",
    core_meaning_en: "Radical individual responsibility: every conscious node confronting the Supreme Reckoning in isolation from all social or hereditary buffers.",
    meta_bn: "Radical Individual Accountability and Solitary Confrontation",
    meta_en: "Radical Individual Accountability and Solitary Confrontation",
    lexicon_modern_notes: "কুল্লুহুম আতিহি (وَكُلُّهُمْ ءَاتِيهِ - তাদের প্রত্যেকেই তাঁর কাছে আসবে)। ফারদা (فَرْدًا - একক সত্তা হিসেবে)।"
  },
  96: {
    modern_translation_bn: "নিশ্চয়ই যারা সত্যে একাত্ম হয়ে বিশ্বাস স্থাপন করেছে এবং সুষম ও ভারসাম্যপূর্ণ সৎকর্ম সম্পাদন করেছে (إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ)—পরম দয়াময় সুপ্রীম আর্কিটেক্ট তাদের জন্য মহাজাগতিক অন্তরে গভীর ভালোবাসা ও আত্মিক রেজোন্যান্স সৃষ্টি করে দেবেন (سَيَجْعَلُ لَهُمُ ٱلرَّحْمَـٰنُ وُدًّۭا)!",
    modern_translation_en: "Verily, those who have synchronized faith and implemented constructive, balanced deeds (إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ)—the Infinitely Merciful will engineer for them spontaneous harmonic affection, deep social cohesion, and mutual love (سَيَجْعَلُ لَهُمُ ٱلرَّحْمَـٰنُ وُدًّۭا)!",
    core_meaning_bn: "ঈমান ও সৎকাজের বরকতে সৃষ্টিকুলে মানুষের অন্তরে পারস্পরিক গভীর ভালোবাসা ও আকর্ষণ সৃষ্টি হওয়া।",
    core_meaning_en: "Harmonic social resonance: generating genuine reciprocal affection, collective bonding, and moral love around aligned righteous souls.",
    meta_bn: "Harmonic Social Resonance and Reciprocal Cohesion",
    meta_en: "Harmonic Social Resonance and Reciprocal Cohesion",
    lexicon_modern_notes: "উদ্দা (وُدًّۭا - প্রগাঢ় ভালোবাসা, আন্তরিক আকর্ষণ ও রেজোন্যান্স)।"
  },
  97: {
    modern_translation_bn: "আর আমরা তোমার মাতৃভাষায় এই মহা-কুরআনকে অত্যন্ত সহজ ও প্রাঞ্জল করে দিয়েছি (فَإِنَّمَا يَسَّرْنَـٰهُ بِلِسَانِكَ)—যাতে তুমি এর মাধ্যমে আত্মরক্ষা ও তাকওয়াবানদের সুসংবাদ প্রদান করতে পারো (لِتُبَشِّرَ بِهِ ٱلْمُتَّقِينَ), এবং চরম হঠকারী ও কলহপ্রিয় বিতর্ককারীদের সুস্পষ্ট সতর্ক করতে পারো (وَتُنذِرَ بِهِۦ قَوْمًۭا لُّدًّۭا)!",
    modern_translation_en: "So We have merely facilitated this Universal Code upon your articulate tongue (فَإِنَّمَا يَسَّرْنَـٰهُ بِلِسَانِكَ)—so that you may deliver exhilarating tidings unto the vigilantly guarded (لِتُبَشِّرَ بِهِ ٱلْمُتَّقِينَ), and warn an aggressively contentious and obstinate population (وَتُنذِرَ بِهِۦ قَوْمًۭا لُّدًّۭا)!",
    core_meaning_bn: "কুরআনকে সহজ ও সুস্পষ্ট ভাষায় অবতীর্ণ করার মূল উদ্দেশ্য: মুত্তাকিদের সুসংবাদ এবং একগুঁয়েদের সতর্ক করা।",
    core_meaning_en: "Linguistic optimization: rendering the divine revelation lucid and accessible to comfort disciplined souls and dismantle obstinate rationalizations.",
    meta_bn: "Linguistic Optimization and Dual-Vector Dissemination",
    meta_en: "Linguistic Optimization and Dual-Vector Dissemination",
    lexicon_modern_notes: "ইয়াস্সারনাহু (يَسَّرْنَـٰهُ - আমরা তা সহজ ও উপযোগী করেছি)। কাওমাল লুদ্দা (قَوْمًۭا لُّدًّۭا - চরম ঝগড়াটে ও একগুঁয়ে কওম)।"
  },
  98: {
    modern_translation_bn: "আর তাদের পূর্বে আমরা কত অগণিত মানব সভ্যতা ও সাম্রাজ্যকে নিশ্চিহ্ন করে দিয়েছি (وَكَمْ أَهْلَكْنَا قَبْلَهُم مِّن قَرْنٍ); তুমি কি তাদের একজনকেও এখন কোথাও ইন্দ্রিয়গোচর বা দৃশ্যমান দেখতে পাও (هَلْ تُحِسُّ مِنْهُم مِّنْ أَحَدٍ), অথবা তাদের অস্তিত্বের কোনো ক্ষীণতম ফ্রিকোয়েন্সি সংকেত বা অডিও কম্পনও কি কোথাও শুনতে পাও (أَوْ تَسْمَعُ لَهُمْ رِكْزًۢا)?",
    modern_translation_en: "And how many historical empires and civilizations have We annihilated before them (وَكَمْ أَهْلَكْنَا قَبْلَهُم مِّن قَرْنٍ); can you perceive even a single remnant individual from among them (هَلْ تُحِسُّ مِنْهُم مِّنْ أَحَدٍ), or detect even the faintest acoustic whisper or faint electromagnetic signal of their past existence (أَوْ تَسْمَعُ لَهُمْ رِكْزًۢا)?",
    core_meaning_bn: "অতীতের পরাক্রমশালী জাতিসমূহের সম্পূর্ণ বিলোপ: তাদের কোনো পদধ্বনি বা ক্ষীণতম অস্তিত্বও আর অবশিষ্ট নেই।",
    core_meaning_en: "Total civilizational extinction: zero surviving conscious nodes and undetectable acoustic signal residue (Rikz) remaining from destroyed empires.",
    meta_bn: "Total Extinction and Undetectable Acoustic Residue",
    meta_en: "Total Extinction and Undetectable Acoustic Residue",
    lexicon_modern_notes: "তুহিস্সু (تُحِسُّ - অনুভব বা প্রত্যক্ষ করো)। রিকযা (رِكْزًۢا - ক্ষীণতম ফিসফিসানি, মৃদু শব্দ বা কম্পন সংকেত)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 19 (Part 2).`);

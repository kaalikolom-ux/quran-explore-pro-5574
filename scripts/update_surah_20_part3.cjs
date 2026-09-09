const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/20.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  66: {
    modern_translation_bn: "মূসা বলল: ‘বরং তোমরাই প্রথমে নিক্ষেপ করো!’ অতঃপর হঠাৎ তাদের অপটিক্যাল বিভ্রান্তি ও সম্মোহনী কলাকৌশলের কারণে মূসার কাছে মনে হলো—তাদের দড়ি ও লাঠিগুলো যেন জীবন্ত সাপের মতো দ্রুতগতিতে ছুটোছুটি করছে (يُخَيَّلُ إِلَيْهِ مِن سِحْرِهِمْ أَنَّهَا تَسْعَىٰ)!",
    modern_translation_en: "Moses said: 'Nay, you cast down first!' And behold, by virtue of their optical illusion, sensory trickery, and sorcery, it appeared to his visual perception as though their ropes and rods were dynamically slithering with motile velocity (يُخَيَّلُ إِلَيْهِ مِن سِحْرِهِمْ أَنَّهَا تَسْعَىٰ)!",
    core_meaning_bn: "জাদুকরদের দড়ি ও লাঠির কৃত্রিম দৃষ্টিবিভ্রম ও চলৎশক্তি প্রদর্শন।",
    core_meaning_en: "Advanced optical trickery: manipulating sensory perception (Yukhayyalu ilayh) to simulate active biological locomotion from inert ropes and wood.",
    meta_bn: "Advanced Optical Trickery and Simulated Locomotion",
    meta_en: "Advanced Optical Trickery and Simulated Locomotion",
    lexicon_modern_notes: "ইউখায়্যালু ইলাইহি (يُخَيَّلُ إِلَيْهِ - তার দৃষ্টিতে বিভ্রম বা কল্পিত হলো)। তাস‘আ (تَسْعَىٰ - দ্রুতগতিতে দৌড়াদৌড়ি করছে)।"
  },
  67: {
    modern_translation_bn: "তখন মূসা তার নিজের মনন ও কগনিটিভ প্রসেসরে এক মুহূর্তের জন্য কিছুটা শঙ্কা ও জড়তা অনুভব করল (فَأَوْجَسَ فِى نَفْسِهِۦ خِيفَةًۭ مُّوسَىٰ)!",
    modern_translation_en: "Thereupon Moses sensed an instantaneous involuntary apprehension and tension within his psychological core (فَأَوْجَسَ فِى نَفْسِهِۦ خِيفَةًۭ مُّوسَىٰ)!",
    core_meaning_bn: "চক্ষুসম্মোহনের দৃশ্য দেখে মূসার সাময়িক মনস্তাত্ত্বিক উদ্বেগ ও ভীতি।",
    core_meaning_en: "Transient psychological tension: a natural human stress response triggered by an overwhelming mass optical deception.",
    meta_bn: "Transient Stress Response to Mass Optical Deception",
    meta_en: "Transient Stress Response to Mass Optical Deception",
    lexicon_modern_notes: "আউজাসা ফী নাফসিহী খীফাহ (فَأَوْجَسَ فِى نَفْسِهِۦ خِيفَةًۭ - নিজের ভেতরে কিছুটা ভীতি ও শঙ্কা অনুভব করল)।"
  },
  68: {
    modern_translation_bn: "আমরা তৎক্ষণাৎ কমান্ড পাঠালাম: ‘তুমি মোটেই ভয় পেয়ো না (لَا تَخَفْ); নিশ্চয়ই তুমি স্বয়ং থাকবে সর্বোচ্চ বিজয়ী ও আধিপত্যশীল (إِنَّكَ أَنتَ ٱلْأَعْلَىٰ)!’",
    modern_translation_en: "We commanded instantaneously: 'Fear not (لَا تَخَفْ); for it is you who shall decisively prevail supreme in dominance (إِنَّكَ أَنتَ ٱلْأَعْلَىٰ)!'",
    core_meaning_bn: "আল্লাহর অভয়বাণী: সত্যের নিশ্চিত বিজয় এবং মূসার শ্রেষ্ঠত্ব প্রতিষ্ঠার ঘোষণা।",
    core_meaning_en: "Immediate divine psychological reinforcement: reassuring the prophet of ultimate systemic superiority over synthetic illusions.",
    meta_bn: "Psychological Reinforcement and Guaranteed Dominance",
    meta_en: "Psychological Reinforcement and Guaranteed Dominance",
    lexicon_modern_notes: "আনতাল আ‘লা (أَنتَ ٱلْأَعْلَىٰ - তুমিই বিজয়ী ও সুউচ্চ থাকবে)।"
  },
  69: {
    modern_translation_bn: "‘এবং তোমার ডান হাতে যা রয়েছে তা মাটিতে নিক্ষেপ করো (وَأَلْقِ مَا فِى يَمِينِكَ); তা তাদের তৈরি করা যাবতীয় কৃত্রিম প্রতারণাকে নিমেষে গ্রাস করে ধ্বংস করে ফেলবে (تَلْقَفْ مَا صَنَعُوٓا۟); নিশ্চয়ই তারা যা প্রদর্শন করেছে তা কেবল এক বিভ্রান্ত জাদুকরের সাজানো চক্রান্ত ও অপটিক্যাল ফ্রড (إِنَّمَا صَنَعُوا۟ كَيْدُ سَـٰحِرٍۢ); আর জাদুকর বা প্রতারক যেখানেই আসুক না কেন, সে কখনোই সফল হতে পারে না (وَلَا يُفْلِحُ ٱلسَّاحِرُ حَيْثُ أَتَىٰ)!’",
    modern_translation_en: "'And cast down what is in your right hand (وَأَلْقِ مَا فِى يَمِينِكَ); it will swallow up and completely neutralize all that they have synthetically fabricated (تَلْقَفْ مَا صَنَعُوٓا۟); for what they engineered is merely the hollow deceptive trick of a sorcerer (إِنَّمَا صَنَعُوا۟ كَيْدُ سَـٰحِرٍۢ); and the optical deceiver can never achieve systemic flourishing wherever he approaches (وَلَا يُفْلِحُ ٱلسَّاحِرُ حَيْثُ أَتَىٰ)!'",
    core_meaning_bn: "লাঠি নিক্ষেপ করে জাদুকরদের ভেল্কিবাজি গ্রাস করা এবং জাদুর নিশ্চিত ব্যর্থতা প্রমাণ।",
    core_meaning_en: "True molecular reality engulfing synthetic illusions: the living biological serpent neutralizing artificial mechanical ropes, exposing fraudulent trickery.",
    meta_bn: "Objective Molecular Reality Engulfing Synthetic Illusions",
    meta_en: "Objective Molecular Reality Engulfing Synthetic Illusions",
    lexicon_modern_notes: "তালক্বাফ মা সানা‘ঊ (تَلْقَفْ مَا صَنَعُوٓا۟ - তাদের বানানো সবকিছু গিলে ফেলবে)। কাইদু সাহির (كَيْدُ سَـٰحِرٍۢ - জাদুকরের চক্রান্ত ও কৌশল)। লা ইউফলিহু (وَلَا يُفْلِحُ - কখনোই সফলকাম হয় না)।"
  },
  71: {
    modern_translation_bn: "ফেরাউন ক্ষিপ্ত হয়ে গর্জন করল: ‘কী দুঃসাহস! আমি তোমাদের অনুমোদন ও লাইসেন্স দেওয়ার পূর্বেই তোমরা এর প্রতি ঈমান ও আনুগত্য স্থাপন করলে (ءَامَنتُمْ لَهُۥ قَبْلَ أَنْ ءَاذَنَ لَكُمْ)? নিশ্চয়ই এ তোমাদের সেই বড় গুরু ও মাস্টারমাইন্ড—যে তোমাদের জাদুবিদ্যা ও প্রযুক্তি শিক্ষা দিয়েছে (إِنَّهُۥ لَكَبِيرُكُمُ ٱلَّذِى عَلَّمَكُمُ ٱلسِّحْرَ); অতএব আমি নিশ্চিতভাবে তোমাদের হাত ও পা বিপরীত দিক থেকে কেটে ফেলব (فَلَأُقَطِّعَنَّ أَيْدِيَكُمْ وَأَرْجُلَكُم مِّنْ خِلَـٰفٍۢ), এবং খেজুর গাছের গুঁড়িতে তোমাদের সবাইকে শূলে চড়াব (وَلَأُوصَلِّبَنَّكُمْ فِى جُذُوعِ ٱلنَّخْلِ); আর তোমরা অবশ্যই হাড়ে হাড়ে জানতে পারবে আমাদের দুজনের মধ্যে কার শাস্তি সর্বাধিক কঠোর ও দীর্ঘস্থায়ী (وَلَتَعْلَمُنَّ أَيُّنَآ أَشَدُّ عَذَابًۭا وَأَبْقَىٰ)!’",
    modern_translation_en: "Pharaoh thundered in rage: 'Have you synchronized faith in him before I granted you state authorization and clearance (ءَامَنتُمْ لَهُۥ قَبْلَ أَنْ ءَاذَنَ لَكُمْ)? He must surely be your chief ringleader who instructed you in this subversive sorcery (إِنَّهُۥ لَكَبِيرُكُمُ ٱلَّذِى عَلَّمَكُمُ ٱلسِّحْرَ); therefore I shall certainly amputate your hands and feet on opposite sides (فَلَأُقَطِّعَنَّ أَيْدِيَكُمْ وَأَرْجُلَكُم مِّنْ خِلَـٰفٍۢ), and crucify you upon the high trunks of date-palms (وَلَأُوصَلِّبَنَّكُمْ فِى جُذُوعِ ٱلنَّخْلِ); and you will register with certainty which of us commands retribution that is more devastatingly severe and enduring (وَلَتَعْلَمُنَّ أَيُّنَآ أَشَدُّ عَذَابًۭا وَأَبْقَىٰ)!'",
    core_meaning_bn: "অনুমোদন ছাড়া ঈমান আনায় জাদুকরদের প্রতি ফেরাউনের অমানবিক হাত-পা কাটা ও শূলিতে চড়ানোর নিষ্ঠুর হুমকি।",
    core_meaning_en: "State terrorism and totalitarian torture: retaliating against non-sanctioned ideological conversion with cross-amputation, public crucifixion, and claims of supreme punitive duration.",
    meta_bn: "Totalitarian State Terrorism and Cross-Amputation Threats",
    meta_en: "Totalitarian State Terrorism and Cross-Amputation Threats",
    lexicon_modern_notes: "ক্বাবলা আন আযানা লাকুম (قَبْلَ أَنْ ءَاذَنَ لَكُمْ - আমি অনুমতি দেওয়ার পূর্বে)। মিন খিলাফ (مِّنْ خِلَـٰفٍۢ - বিপরীত দিক থেকে/ডান হাত ও বাঁ পা)। আবক্বা (وَأَبْقَىٰ - অধিকতর স্থায়ী ও দীর্ঘস্থায়ী)।"
  },
  72: {
    modern_translation_bn: "তারা নির্ভীক চিত্তে ঘোষণা করল: ‘আমাদের কাছে যে অকাট্য স্পষ্ট বৈজ্ঞানিক সত্য ও নিদর্শন উপস্থিত হয়েছে (مَا جَآءَنَا مِنَ ٱلْبَيِّنَـٰتِ) এবং যিনি আমাদের অস্তিত্ব দান করেছেন তাঁর তুলনায়—আমরা কখনোই তোমাকে অগ্রাধিকার দেব না (لَن نُّؤْثِرَكَ); অতএব তোমার যা ইচ্ছা তুমি সেই হুকুমই কার্যকর করো (فَٱقْضِ مَآ أَنتَ قَاضٍ); তুমি তো কেবল আমাদের এই পার্থিব ক্ষণস্থায়ী জীবনের ওপরই তোমার হুকুম চালাতে পারো (إِنَّمَا تَقْضِى هَـٰذِهِ ٱلْحَيَوٰةَ ٱلدُّنْيَآ)!’",
    modern_translation_en: "They boldly proclaimed: 'Never shall we give you algorithmic priority over the undeniable empirical proofs that have arrived unto us (مَا جَآءَنَا مِنَ ٱلْبَيِّنَـٰتِ) and over Him Who originated our physical existence (وَٱلَّذِى فَطَرَنَا); so execute whatever terminal verdict you intend to decree (فَٱقْضِ مَآ أَنتَ قَاضٍ); you can only enforce your jurisdiction over this transient lower terrestrial life (إِنَّمَا تَقْضِى هَـٰذِهِ ٱلْحَيَوٰةَ ٱلدُّنْيَآ)!'",
    core_meaning_bn: "অকাট্য সত্য দেখার পর জাদুকরদের আপসহীন ঈমান: পার্থিব মৃত্যুর ভয়কে তুচ্ছজ্ঞান করে আল্লাহর সার্বভৌমত্বকে অগ্রাধিকার দেওয়া।",
    core_meaning_en: "Heroic moral fortitude: aligned souls rejecting totalitarian coercion, recognizing that imperial tyranny can only terminate transient biological runtime.",
    meta_bn: "Heroic Moral Fortitude and Transience of State Violence",
    meta_en: "Heroic Moral Fortitude and Transience of State Violence",
    lexicon_modern_notes: "লান নু’ছিরাকা (لَن نُّؤْثِرَكَ - আমরা কখনোই তোমাকে প্রাধান্য দেব না)। ফাক্বদ্বি মা আনতা ক্বাদ্ব (فَٱقْضِ مَآ أَنتَ قَاضٍ - তোমার যা ইচ্ছা ফায়সালা করো)।"
  },
  75: {
    modern_translation_bn: "আর যে ব্যক্তি তাঁর দরবারে একজন সচেতন বিশ্বাসী হয়ে উপস্থিত হবে—যে আজীবন সুষম ও সংস্কারমূলক সৎকর্ম সম্পাদন করেছে (قَدْ عَمِلَ ٱلصَّـٰلِحَـٰتِ); তাদের জন্যই নির্ধারিত রয়েছে সর্বোচ্চ মহাজাগতিক ও আধ্যাত্মিক মর্যাদার স্তরসমূহ (فَأُو۟لَـٰٓئِكَ لَهُمُ ٱلدَّرَجَـٰتُ ٱلْعُلَىٰ)!",
    modern_translation_en: "And whoever presents themselves before Him as an aligned believer who implemented constructive, balanced enterprise (قَدْ عَمِلَ ٱلصَّـٰلِحَـٰتِ)—theirs shall be the elevated dimensions and supreme ranks of systemic excellence (فَأُو۟لَـٰٓئِكَ لَهُمُ ٱلدَّرَجَـٰتُ ٱلْعُلَىٰ)!",
    core_meaning_bn: "ঈমান ও সৎকাজ নিয়ে হাশরে উপস্থিত হওয়া ব্যক্তিদের জন্য জান্নাতের সুউচ্চ মর্যাদার স্তর।",
    core_meaning_en: "High-dimensional systemic allocation: bestowing elevated dimensional stations and ranks upon calibrated nodes of constructive enterprise.",
    meta_bn: "Elevated Dimensions for Calibrated Righteous Nodes",
    meta_en: "Elevated Dimensions for Calibrated Righteous Nodes",
    lexicon_modern_notes: "আদ-দারাজাতুল ‘উলা (ٱلدَّرَجَـٰتُ ٱلْعُلَىٰ - সর্বোচ্চ মর্যাদার স্তর ও মাত্রা)।"
  },
  77: {
    modern_translation_bn: "আর আমরা মূসার কাছে ওহি পাঠিয়ে নির্দেশ দিলাম: ‘তুমি রাতের অন্ধকারে আমার বান্দাদের নিয়ে গোপনে যাত্রা করো (أَنْ أَسْرِ بِعِبَادِى), অতঃপর তাদের জন্য সমুদ্রের বুক চিরে এক শুষ্ক ও সুদৃঢ় পথ তৈরি করো (فَٱضْرِبْ لَهُمْ طَرِيقًۭا فِى ٱلْبَحْرِ يَبَسًۭا); পেছনে শত্রুর আক্রমণ বা তলিয়ে যাওয়ার কোনো আশঙ্কা কোরো না এবং উত্তাল জলরাশিকেও ভয় পেয়ো না (لَّا تَخَـٰفُ دَرَكًۭا وَلَا تَخْشَىٰ)!’",
    modern_translation_en: "And We revealed unto Moses: 'Evacuate My servants under the cover of night (أَنْ أَسْرِ بِعِبَادِى), then strike for them across the marine sea a dry, solid causeway path (فَٱضْرِبْ لَهُمْ طَرِيقًۭا فِى ٱلْبَحْرِ يَبَسًۭا); harboring zero fear of being overtaken by the pursuing army, and fearing no drowning in the surging waters (لَّا تَخَـٰفُ دَرَكًۭا وَلَا تَخْشَىٰ)!'",
    core_meaning_bn: "রাতের আঁধারে সমুদ্রের মাঝে শুকনো পথ দিয়ে বনী ইসরাঈলকে নিরাপদে পার করার ঐশী কমান্ড।",
    core_meaning_en: "Tactical marine evacuation: parting fluidic water masses to engineer a dry, consolidated geological causeway across the sea floor, eliminating fear of capture or drowning.",
    meta_bn: "Fluidic Parting and Consolidated Marine Causeway",
    meta_en: "Fluidic Parting and Consolidated Marine Causeway",
    lexicon_modern_notes: "ত্বারীক্বান ফিল বাহরি ইয়াবাসা (طَرِيقًۭا فِى ٱلْبَحْرِ يَبَسًۭا - সমুদ্রের মাঝে শুষ্ক ও নিরেট রাস্তা)। লা তাখাফু দারাকা (لَّا تَخَـٰفُ دَرَكًۭا - ধরা পড়ার কোনো ভয় কোরো না)।"
  },
  78: {
    modern_translation_bn: "অতঃপর ফেরাউন তার বিশাল সশস্ত্র সৈন্যবাহিনী নিয়ে উন্মত্তের মতো তাদের পশ্চাদ্ধাবন করল (فَأَتْبَعَهُمْ فِرْعَوْنُ بِجُنُودِهِۦ), তখন সমুদ্রের উত্তাল খরস্রোতা জলরাশি তাদের সম্পূর্ণভাবে প্লাবিত ও নিমজ্জিত করে চিরতরে গ্রাস করে নিল (فَغَشِيَهُم مِّنَ ٱلْيَمِّ مَا غَشِيَهُمْ)!",
    modern_translation_en: "Then Pharaoh aggressively pursued them with his heavily armed military legions (فَأَتْبَعَهُمْ فِرْعَوْنُ بِجُنُودِهِۦ); whereupon the surging oceanic fluid completely overwhelmed, inundated, and engulfed them beyond all measure (فَغَشِيَهُم مِّنَ ٱلْيَمِّ مَا غَشِيَهُمْ)!",
    core_meaning_bn: "সমুদ্রের বুকে ফেরাউন ও তার বাহিনীর অহংকারী তাড়া এবং মহাসাগরের ঢেউয়ে সলিল সমাধি।",
    core_meaning_en: "Hydrodynamic collapse: the collapsed marine causeway overwhelming the totalitarian army in total hydrodynamic inundation.",
    meta_bn: "Hydrodynamic Collapse and Total Inundation of the Tyrant",
    meta_en: "Hydrodynamic Collapse and Total Inundation of the Tyrant",
    lexicon_modern_notes: "ফা-গাশিয়াহুম মিনাল ইয়াম্ম (فَغَشِيَهُم مِّنَ ٱلْيَمِّ - সমুদ্রের জলরাশি তাদের তলিয়ে গ্রাস করে ফেলল)।"
  },
  79: {
    modern_translation_bn: "এবং ফেরাউন তার সমগ্র জাতিকে চরম বিভ্রান্তি ও আত্মবিনাশের পথে পরিচালিত করল (وَأَضَلَّ فِرْعَوْنُ قَوْمَهُۥ), সে তাদেরকে কখনোই কোনো সঠিক ও সুষম পথ প্রদর্শন করেনি (وَمَا هَدَىٰ)!",
    modern_translation_en: "And Pharaoh actively led his population into terminal misdirection and systemic ruin (وَأَضَلَّ فِرْعَوْنُ قَوْمَهُۥ), and he never guided them toward a path of harmonic rectitude (وَمَا هَدَىٰ)!",
    core_meaning_bn: "স্বৈরাচারী শাসকের জাতিকে বিপথগামী করা এবং সুপথ প্রদর্শনে চরম ব্যর্থতা।",
    core_meaning_en: "Totalitarian misleadership: guiding a nation into catastrophic systemic annihilation while projecting the illusion of leadership.",
    meta_bn: "Totalitarian Misleadership and National Catastrophe",
    meta_en: "Totalitarian Misleadership and National Catastrophe",
    lexicon_modern_notes: "আদ্বাল্লা (وَأَضَلَّ - পথভ্রষ্ট ও বিপথগামী করল)। ওয়া মা হাদা (وَمَا هَدَىٰ - এবং সে সঠিক পথ দেখাল না)।"
  },
  80: {
    modern_translation_bn: "‘হে বনী ইসরাঈল! আমরা তোমাদেরকে তোমাদের চরম শত্রুর হাত থেকে মুক্ত ও উদ্ধার করেছিলাম (قَدْ أَنجَيْنَـٰكُم مِّنْ عَدُوِّكُمْ), এবং তূর পর্বতের ডানদিকের সুরক্ষিত স্থানাঙ্কে তোমাদের সাথে অঙ্গীকার করেছিলাম (وَوَٰعَدْنَـٰكُمْ جَانِبَ ٱلطُّورِ ٱلْأَيْمَنَ), আর মরুভূমির চরম পরিস্থিতিতে তোমাদের ওপর পুষ্টিকর মান্না ও সুস্বাদু সালওয়া অবতীর্ণ করেছিলাম (وَنَزَّلْنَا عَلَيْكُمُ ٱلْمَنَّ وَٱلسَّلْوَىٰ)!’",
    modern_translation_en: "'O Children of Israel! We certainly delivered you from your mortal oppressor (قَدْ أَنجَيْنَـٰكُم مِّنْ عَدُوِّكُمْ), and established an invariant covenant with you along the right flank of Mount Tur (وَوَٰعَدْنَـٰكُمْ جَانِبَ ٱلطُّورِ ٱلْأَيْمَنَ), and downlinked upon you the energy-rich Manna and nutrient-dense Salwa (وَنَزَّلْنَا عَلَيْكُمُ ٱلْمَنَّ وَٱلسَّلْوَىٰ)!'",
    core_meaning_bn: "শত্রুর হাত থেকে উদ্ধার, তূর পাহাড়ে নিয়ামত এবং মরুভূমিতে মান্না ও সালওয়ার পুষ্টির সংস্থান।",
    core_meaning_en: "Deliverance from slavery, covenantal initialization at Mount Tur, and emergency ecological sustenance through carbohydrate-dense Manna and proteinaceous Salwa in arid terrain.",
    meta_bn: "Ecological Sustenance: Manna and Salwa in Arid Terrain",
    meta_en: "Ecological Sustenance: Manna and Salwa in Arid Terrain",
    lexicon_modern_notes: "আল-মান্না ওয়াস-সালওয়া (ٱلْمَنَّ وَٱلسَّلْوَىٰ - মিষ্টি আঠালো পুষ্টিকর খাদ্য ও পুষ্টিকর পক্ষী মাংস)।"
  },
  81: {
    modern_translation_bn: "‘আমরা তোমাদেরকে যে পবিত্র ও উৎকৃষ্ট রিযিক দান করেছি তা থেকে আহার করো (كُلُوا۟ مِن طَيِّبَـٰتِ مَا رَزَقْنَـٰكُمْ), এবং এতে কখনোই সীমালঙ্ঘন ও অবিচার কোরো না (وَلَا تَطْغَوْا۟ فِيهِ)—অন্যথায় তোমাদের ওপর আমার কারেক্টিভ ক্রোধ ও কঠোর শাস্তি অবধারিত হয়ে পড়বে (فَيَحِلَّ عَلَيْكُمْ غَضَبِى); আর যার ওপর আমার ক্রোধ নিপতিত হয়—সে নিশ্চয়ই চূড়ান্ত ধ্বংস ও অতল গহ্বরে পতিত হয় (وَمَن يَحْلِلْ عَلَيْهِ غَضَبِى فَقَدْ هَوَىٰ)!’",
    modern_translation_en: "'Consume of the pure, wholesome nutrients which We have provisioned for you (كُلُوا۟ مِن طَيِّبَـٰتِ مَا رَزَقْنَـٰكُمْ), and commit zero transgression or hoarding therein (وَلَا تَطْغَوْا۟ فِيهِ)—lest My punitive feedback and wrath descend upon you (فَيَحِلَّ عَلَيْكُمْ غَضَبِى); and whoever incurs My wrath has inevitably plunged into catastrophic gravitational collapse (وَمَن يَحْلِلْ عَلَيْهِ غَضَبِى فَقَدْ هَوَىٰ)!'",
    core_meaning_bn: "হালাল রিযিক ভোগ, খাদ্যে অপচয় ও সীমালঙ্ঘন না করার তাগিদ এবং আল্লাহর গযবের ধ্বংসশীলতা।",
    core_meaning_en: "Ethical consumption and anti-hoarding injunction: consuming pure allocations while warning that economic and moral transgression triggers catastrophic systemic collapse (Hawa).",
    meta_bn: "Ethical Consumption and Anti-Hoarding Directive",
    meta_en: "Ethical Consumption and Anti-Hoarding Directive",
    lexicon_modern_notes: "ত্বাইয়্যিবাত (طَيِّبَـٰتِ - পবিত্র ও পুষ্টিকর খাদ্যসমূহ)। ফাক্বাদ হাওয়া (فَقَدْ هَوَىٰ - সে ধ্বংসের অতলে নিপতিত হলো)।"
  },
  82: {
    modern_translation_bn: "‘এবং নিশ্চয়ই আমি সেই ব্যক্তির প্রতি অত্যন্ত ক্ষমাশীল ও পরম পুনর্বাসনকারী—যে ভুল বুঝতে পেরে প্রত্যাবর্তন করেছে ও তওবা করেছে (تَابَ), সত্যে বিশ্বাস স্থাপন করেছে (وَءَامَنَ), এবং সুষম ও সংস্কারমূলক আমল সম্পাদন করেছে (وَعَمِلَ صَـٰلِحًۭا), অতঃপর আজীবন সঠিক হেদায়াতের রাজপথে অবিচল থেকেছে (ثُمَّ ٱهْتَدَىٰ)!’",
    modern_translation_en: "'And verily, I am perpetually forgiving and restorative unto whoever repents in systemic realignment (تَابَ), synchronizes faith (وَءَامَنَ), implements constructive harmonic deeds (وَعَمِلَ صَـٰلِحًۭا), and thereafter remains steadfast along the vector of guidance (ثُمَّ ٱهْتَدَىٰ)!'",
    core_meaning_bn: "তওবা, ঈমান, নেক আমল এবং অবিচলতার শর্তে আল্লাহর অপার ক্ষমার ঘোষণা।",
    core_meaning_en: "The fourfold equation of divine restorative reconciliation: cognitive realignment (Tawbah), faith synchronization, constructive enterprise, and steadfast directional integrity.",
    meta_bn: "The Fourfold Equation of Systemic Reconciliation",
    meta_en: "The Fourfold Equation of Systemic Reconciliation",
    lexicon_modern_notes: "গাফ্ফার (غَفَّارٌۭ - পরম ক্ষমাশীল ও পুনর্বাসনকারী)। ছুম্মাহ্-তাদা (ثُمَّ ٱهْتَدَىٰ - অতঃপর সঠিক পথে অবিচল রইল)।"
  },
  83: {
    modern_translation_bn: "সুপ্রীম অথরিটি জিজ্ঞাসা করলেন: ‘হে মূসা! তোমার জাতিকে পেছনে ফেলে এই পবিত্র ময়দানে উপস্থিত হতে তোমাকে কিসে এত ত্বরান্বিত করল (وَمَآ أَعْجَلَكَ عَن قَوْمِكَ يَـٰمُوسَىٰ)?’",
    modern_translation_en: "The Supreme Architect queried: 'And what caused you to rush ahead in such haste away from your people, O Moses (وَمَآ أَعْجَلَكَ عَن قَوْمِكَ يَـٰمُوسَىٰ)?'",
    core_meaning_bn: "জাতিকে পেছনে রেখে একা তূর পাহাড়ে দ্রুত আসার কারণ সম্পর্কে আল্লাহর স্নেহময় প্রশ্ন।",
    core_meaning_en: "Pedagogical inquiry regarding temporal acceleration: evaluating the prophet's eager haste in departing ahead of his community.",
    meta_bn: "Pedagogical Inquiry Regarding Eager Acceleration",
    meta_en: "Pedagogical Inquiry Regarding Eager Acceleration",
    lexicon_modern_notes: "মা আ‘জালাকা (وَمَآ أَعْجَلَكَ - কিসে তোমাকে ত্বরান্বিত/তাড়াহুড়ো করাল)।"
  },
  84: {
    modern_translation_bn: "সে বলল: ‘তারা তো আমার পদচিহ্ন অনুসরণ করে অচিরেই আসছে (هُمْ أُو۟لَآءِ عَلَىٰٓ أَثَرِى); আর হে আমার সুপ্রীম সিস্টেম আর্কিটেক্ট! আমি আপনার সান্নিধ্যে দ্রুত ছুটে এসেছি কেবল এজন্য—যাতে আপনি আমার প্রতি পরম সন্তুষ্ট হন (وَعَجِلْتُ إِلَيْكَ رَبِّ لِتَرْضَىٰ)!’",
    modern_translation_en: "He replied: 'They are close upon my footsteps following my trajectory (هُمْ أُو۟لَآءِ عَلَىٰٓ أَثَرِى); and I rushed with eagerness unto Your presence, my Lord, so that You might be supremely pleased (وَعَجِلْتُ إِلَيْكَ رَبِّ لِتَرْضَىٰ)!'",
    core_meaning_bn: "আল্লাহর সন্তুষ্টি লাভের গভীর ব্যাকুলতায় মূসার দ্রুত উপস্থিত হওয়ার আবেগঘন উত্তর।",
    core_meaning_en: "Love-driven spiritual velocity: justifying urgency through the profound yearning to attain divine satisfaction (Rida).",
    meta_bn: "Love-Driven Spiritual Velocity for Divine Satisfaction",
    meta_en: "Love-Driven Spiritual Velocity for Divine Satisfaction",
    lexicon_modern_notes: "‘আলা আছারী (عَلَىٰٓ أَثَرِى - আমার পদচিহ্নে/পেছনে আসছে)। লিতারদ্বা (لِتَرْضَىٰ - যাতে আপনি সন্তুষ্ট হন)।"
  },
  85: {
    modern_translation_bn: "তিনি বললেন: ‘নিশ্চয়ই আমরা তোমার প্রস্থানের পর তোমার অনুপস্থিতিতে তোমার জাতিকে এক গভীর পরীক্ষায় ফেলেছি (فَإِنَّا قَدْ فَتَنَّا قَوْمَكَ مِنۢ بَعْدِكَ), আর সামিরী তাদেরকে পথভ্রষ্ট ও সংকেতচ্যুত করে ফেলেছে (وَأَضَلَّهُمُ ٱلسَّامِرِىُّ)!’",
    modern_translation_en: "He revealed: 'Verily, We have tested and audited your people in your absence following your departure (فَإِنَّا قَدْ فَتَنَّا قَوْمَكَ مِنۢ بَعْدِكَ), and the Samiri has severely misdirected and derailed them into corruption (وَأَضَلَّهُمُ ٱلسَّامِرِىُّ)!'",
    core_meaning_bn: "মূসার অনুপস্থিতিতে কওমের ঈমানের পরীক্ষা এবং সামিরীর চক্রান্তে তাদের পথভ্রষ্ট হওয়ার দুঃসংবাদ।",
    core_meaning_en: "Systemic test of absent leadership: the community failing the resilience test, succumbing to the charismatic subversion engineered by the Samiri.",
    meta_bn: "Vulnerability to Subversion in Absent Leadership",
    meta_en: "Vulnerability to Subversion in Absent Leadership",
    lexicon_modern_notes: "ফাতান্না ক্বাওমাক (فَتَنَّا قَوْمَكَ - তোমার কওমকে পরীক্ষায় ফেলেছি)। আস-সামিরিয়্যু (ٱلسَّامِرِىُّ - সামিরী নামক চতুর কুচক্রী)।"
  },
  86: {
    modern_translation_bn: "তখন মূসা অত্যন্ত ক্ষুব্ধ ও বেদনাহত চিত্তে নিজের জাতির কাছে ফিরে এলো (فَرَجَعَ مُوسَىٰٓ إِلَىٰ قَوْمِهِۦ غَضْبَـٰنَ أَسِفًۭا); সে চিৎকার করে বলল: ‘হে আমার জাতি! তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট কি তোমাদের সাথে এক উত্তম ও স্থায়ী প্রতিশ্রুতি করেননি (أَلَمْ يَعِدْكُمْ رَبُّكُمْ وَعْدًا حَسَنًا)? তবে কি সেই অঙ্গীকারের সময়কাল তোমাদের কাছে দীর্ঘ ও অসহনীয় মনে হয়েছিল (أَفَطَالَ عَلَيْكُمُ ٱلْعَهْدُ), নাকি তোমরা ইচ্ছা করেই চেয়েছিলে যে তোমাদের ওপর তোমাদের প্রতিপালকের কারেক্টিভ ক্রোধ নেমে আসুক—যার কারণে তোমরা আমার সাথে করা প্রতিশ্রুতি ভঙ্গ করলে (فَأَخْلَفْتُم مَّوْعِدِى)?’",
    modern_translation_en: "So Moses returned unto his people in fierce righteous anger and profound sorrow (فَرَجَعَ مُوسَىٰٓ إِلَىٰ قَوْمِهِۦ غَضْبَـٰنَ أَسِفًۭا); he demanded: 'O my people! Did not your Supreme System Architect promise you a magnificent, optimal covenant (أَلَمْ يَعِدْكُمْ رَبُّكُمْ وَعْدًا حَسَنًا)? Did the temporal duration seem too prolonged to you (أَفَطَالَ عَلَيْكُمُ ٱلْعَهْدُ), or did you willfully desire that retributive wrath descend upon you from your Lord, such that you breached your covenant with me (فَأَخْلَفْتُم مَّوْعِدِى)?'",
    core_meaning_bn: "জাতির শিরক দেখে মূসার তীব্র ক্ষোভ ও অনুতাপ এবং অঙ্গীকার ভঙ্গের কারণ নিয়ে ক্ষুব্ধ প্রশ্ন।",
    core_meaning_en: "Righteous indignation confronting systemic relapse: reprimanding covenantal breach and collective psychological impatience.",
    meta_bn: "Righteous Indignation Confronting Covenantal Relapse",
    meta_en: "Righteous Indignation Confronting Covenantal Relapse",
    lexicon_modern_notes: "গাদ্ববানা আসিফা (غَضْبَـٰنَ أَسِفًۭا - ক্ষুব্ধ ও ব্যথিত চিত্তে)। ওয়া‘দান হাসানা (وَعْدًا حَسَنًا - এক সর্বোত্তম প্রতিশ্রুতি)।"
  },
  88: {
    modern_translation_bn: "অতঃপর সামিরী তাদের সামনে গলিত সোনা দিয়ে একটি গো-বৎসের ধাতব মূর্তি বের করে নিয়ে এলো—যার মধ্যে বাতাসের প্রবাহে কৃত্রিম হাম্বা রব ও শাব্দিক অনুরণন ছিল (فَأَخْرَجَ لَهُمْ عِجْلًۭا جَسَدًۭا لَّهُۥ خُوَارٌۭ); তখন পথভ্রষ্টরা বলে উঠল: ‘এটাই হলো তোমাদের উপাস্য এবং মূসারও উপাস্য, কিন্তু মূসা তা ভুলে এখানে ফেলে গেছে (فَنَسِىَ)!’",
    modern_translation_en: "Then the Samiri fabricated and cast for them the metallic effigy of a golden calf—a hollow body possessing an acoustic resonant bellow (فَأَخْرَجَ لَهُمْ عِجْلًۭا جَسَدًۭا لَّهُۥ خُوَارٌۭ); whereupon the deviants proclaimed: 'This is your sovereign god and the god of Moses, but he forgot and left it behind (فَنَسِىَ)!'",
    core_meaning_bn: "সামিরী কর্তৃক সোনার তৈরি শব্দকারী বাছুর মূর্তি নির্মাণ এবং একে খোদা আখ্যা দিয়ে বিভ্রান্তি সৃষ্টি।",
    core_meaning_en: "Acoustic idol design: casting a metallic bovine idol engineered with internal wind channels producing an acoustic bellow (Khuwar), deceiving the gullible.",
    meta_bn: "Acoustic Resonance Engineering of the Golden Calf",
    meta_en: "Acoustic Resonance Engineering of the Golden Calf",
    lexicon_modern_notes: "‘ইজলান জাসাদান (عِجْلًۭا جَسَدًۭا - রক্তমাংসহীন কেবল ধাতব বাছুরের অবয়ব)। খুওয়ার (خُوَارٌۭ - বাতাসের চাপে উৎপন্ন হওয়া বাছুরের হাম্বা ডাক)।"
  },
  91: {
    modern_translation_bn: "তারা গোঁড়ামির সাথে বলল: ‘যতক্ষণ না মূসা আমাদের মাঝে ফিরে আসে—ততক্ষণ পর্যন্ত আমরা কখনোই এর আরাধনা ও পূজা ত্যাগ করব না (لَن نَّبْرَحَ عَلَيْهِ عَـٰكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ)!’",
    modern_translation_en: "They stubbornly retorted: 'Never shall we cease being devoted in ritual worship before it until Moses returns unto us (لَن نَّبْرَحَ عَلَيْهِ عَـٰكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ)!'",
    core_meaning_bn: "মূসার প্রত্যাবর্তন পর্যন্ত বাছুর পূজায় অনড় থাকার গোঁড়ামি।",
    core_meaning_en: "Obstinate idolatrous attachment: collective refusal to terminate illicit idol veneration until physical confrontation by the prophet.",
    meta_bn: "Obstinate Idolatrous Attachment",
    meta_en: "Obstinate Idolatrous Attachment",
    lexicon_modern_notes: "লান নাবরাহা ‘আলাইহি ‘আকিফীন (لَن نَّبْرَحَ عَلَيْهِ عَـٰكِفِينَ - আমরা কখনোই এর পূজা ছাড়ব না)।"
  },
  92: {
    modern_translation_bn: "মূসা বলল: ‘হে হারূন! যখন তুমি স্বচক্ষে দেখলে যে তারা সত্য সংকেত থেকে পথভ্রষ্ট ও বিভ্রান্ত হয়ে গেছে (إِذْ رَأَيْتَهُمْ ضَلُّوا۟)—তখন কিসে তোমাকে নিবৃত্ত রেখেছিল (مَا مَنَعَكَ)—’",
    modern_translation_en: "Moses demanded: 'O Aaron! What restrained you when you visually observed that they had deviated and fallen into error (إِذْ رَأَيْتَهُمْ ضَلُّوا۟)—'",
    core_meaning_bn: "জাতির পথভ্রষ্টতা দেখে নীরব থাকার কারণ নিয়ে হারূনকে মূসার জবাবদিহিতা তলব।",
    core_meaning_en: "Executive interrogation: demanding an immediate account from the appointed deputy regarding inaction during ideological relapse.",
    meta_bn: "Executive Interrogation of Deputy Authority",
    meta_en: "Executive Interrogation of Deputy Authority",
    lexicon_modern_notes: "মা মানা‘আকা (مَا مَنَعَكَ - কিসে তোমাকে বাধা দিল)। দ্বাল্লূ (ضَلُّوا۟ - তারা পথভ্রষ্ট হলো)।"
  },
  93: {
    modern_translation_bn: "‘যে তুমি তাদের ছেড়ে আমার পেছনে চলে এলে না (أَلَّا تَتَّبِعَنِ); তবে কি তুমি জেনেশুনে আমার সুনির্দিষ্ট প্রশাসনিক আদেশ অমান্য করলে (أَفَعَصَيْتَ أَمْرِى)?’",
    modern_translation_en: "'From following my direct directive (أَلَّا تَتَّبِعَنِ)? Have you then consciously disobeyed my operational command (أَفَعَصَيْتَ أَمْرِى)?'",
    core_meaning_bn: "আদেশ অমান্যের আশঙ্কায় হারূনের প্রতি মূসার ক্ষোভ ও কঠোর প্রশ্ন।",
    core_meaning_en: "Accountability regarding operational compliance and potential insubordination under crisis.",
    meta_bn: "Crisis Accountability and Insubordination Inquiry",
    meta_en: "Crisis Accountability and Insubordination Inquiry",
    lexicon_modern_notes: "আ-ফা‘আসায়তা আমরী (أَفَعَصَيْتَ أَمْرِى - তবে কি তুমি আমার আদেশ অমান্য করলে?)।"
  },
  94: {
    modern_translation_bn: "হারূন বলল: ‘হে আমার সহোদর মায়ের পুত্র! আমার দাঁড়ি ধরে টেনো না এবং আমার মস্তকের চুলও টেনো না (لَا تَأْخُذْ بِلِحْيَتِى وَلَا بِرَأْسِىٓ); আমি আসলে এই রাজনৈতিক ও সামাজিক বিপর্যয়ের আশঙ্কা করেছিলাম—যে তুমি ফিরে এসে বলবে: ‘তুমি বনী ইসরাঈলের ঐক্যের মাঝে বিভেদ ও গৃহযুদ্ধ সৃষ্টি করেছ (فَرَّقْتَ بَيْنَ بَنِىٓ إِسْرَٰٓءِيلَ) এবং আমার নির্দেশিত কৌশলের অপেক্ষা করোনি (وَلَمْ تَرْقُبْ قَوْلِى)!’",
    modern_translation_en: "Aaron pleaded: 'O son of my mother! Seize me not by my beard nor by the hair of my head (لَا تَأْخُذْ بِلِحْيَتِى وَلَا بِرَأْسِىٓ); verily, I apprehended that you would charge: 'You have fractured the unity of the Children of Israel into civil war (فَرَّقْتَ بَيْنَ بَنِىٓ إِسْرَٰٓءِيلَ) and failed to respect my tactical counsel (وَلَمْ تَرْقُبْ قَوْلِى)!'",
    core_meaning_bn: "গৃহযুদ্ধ ও বিভেদ এড়াতে বিচক্ষণতার সাথে পরিস্থিতি সামাল দেওয়ার বিষয়ে হারূনের যৌক্তিক কৈফিয়ত।",
    core_meaning_en: "Prioritizing social cohesion over premature confrontation: Aaron mitigating civil war while awaiting central prophetic arbitration.",
    meta_bn: "Mitigating Civil War and Preserving Social Cohesion",
    meta_en: "Mitigating Civil War and Preserving Social Cohesion",
    lexicon_modern_notes: "ফাররাক্বতা বাইনা বানী ইসরাঈল (فَرَّقْتَ بَيْنَ بَنِىٓ إِسْرَٰٓءِيلَ - বনী ইসরাঈলের মধ্যে বিভক্তি সৃষ্টি করেছ)। লাম তারক্বুব ক্বাওলী (وَلَمْ تَرْقُبْ قَوْلِى - আমার কথার অপেক্ষা বা যত্ন নিলে না)।"
  },
  95: {
    modern_translation_bn: "মূসা এবার মূল অপরাধীর দিকে ফিরে বলল: ‘এখন তোমার কী কৈফিয়ত ও চক্রান্ত ছিল, হে সামিরী (قَالَ فَمَا خَطْبُكَ يَـٰسَـٰمِرِىُّ)?’",
    modern_translation_en: "Moses turned toward the instigator: 'What then was your covert objective and motive, O Samiri (قَالَ فَمَا خَطْبُكَ يَـٰسَـٰمِرِىُّ)?'",
    core_meaning_bn: "সামিরীকে সরাসরি জিজ্ঞাসাবাদের মাধ্যমে ষড়যন্ত্রের উৎস উন্মোচন।",
    core_meaning_en: "Direct judicial interrogation of the primary agent of subversion.",
    meta_bn: "Judicial Interrogation of the Primary Subverter",
    meta_en: "Judicial Interrogation of the Primary Subverter",
    lexicon_modern_notes: "ফামা খাত্ববুকা (فَمَا خَطْبُكَ - তোমার ব্যাপার বা উদ্দেশ্য কী ছিল?)।"
  },
  96: {
    modern_translation_bn: "সে বলল: ‘আমি এমন এক সূক্ষ্ম সংকেত প্রত্যক্ষ করেছিলাম যা সাধারণ লোকেরা দেখতে পায়নি (بَصُرْتُ بِمَا لَمْ يَبْصُرُوا۟ بِهِۦ); অতঃপর আমি প্রেরিত বার্তাবাহকের পদচিহ্ন ও শক্তিপ্রবাহের প্রভাব থেকে একমুঠ বিশেষ উপাদান গ্রহণ করেছিলাম (فَقَبَضْتُ قَبْضَةًۭ مِّنْ أَثَرِ ٱلرَّسُولِ), তারপর আমি তা এর ওপর নিক্ষেপ করে সংমিশ্রণ ঘটিয়েছিলাম (فَنَبَذْتُهَا); আর আমার নিজের বিভ্রান্ত মন ও কুপ্রবৃত্তিই আমাকে এই প্ররোচনা দিয়েছিল (وَكَذَٰلِكَ سَوَّلَتْ لِى نَفْسِى)!’",
    modern_translation_en: "The Samiri confessed: 'I perceived an energetic residue which the masses failed to discern (بَصُرْتُ بِمَا لَمْ يَبْصُرُوا۟ بِهِۦ); so I seized a handful of kinetic catalyst from the footprint of the emissary (فَقَبَضْتُ قَبْضَةًۭ مِّنْ أَثَرِ ٱلرَّسُولِ), and cast it into the matrix (فَنَبَذْتُهَا); for thus did my rebellious cognitive bias and ego seduce me (وَكَذَٰلِكَ سَوَّلَتْ لِى نَفْسِى)!'",
    core_meaning_bn: "বিশেষ জ্ঞান ও শক্তির অপব্যবহার করে মনগড়া কুপ্রবৃত্তির তাড়নায় সামিরীর বাছুর তৈরির স্বীকারোক্তি।",
    core_meaning_en: "Confession of esoteric technological hijacking: exploiting a catalytic imprint to engineer an idol, driven by narcissistic cognitive vanity.",
    meta_bn: "Esoteric Technological Hijacking and Cognitive Vanity",
    meta_en: "Esoteric Technological Hijacking and Cognitive Vanity",
    lexicon_modern_notes: "বাসুরতু (بَصُرْتُ - আমি দেখলাম/উপলব্ধি করলাম)। ক্বাবদ্বাতাম মিন আছারির্ রাসূল (قَبْضَةًۭ مِّنْ أَثَرِ ٱلرَّسُولِ - বার্তাবাহকের পদচিহ্ন থেকে এক মুঠ)। সাওওয়ালাত লী নাফসী (سَوَّلَتْ لِى نَفْسِى - আমার প্রবৃত্তি আমাকে এটি আকর্ষণীয় দেখিয়েছে)।"
  },
  97: {
    modern_translation_bn: "মূসা বলল: ‘বের হয়ে দূর হয়ে যা তুই! তোর জন্য এই পার্থিব জীবনে শাস্তি হলো এই—যে তুই চিরকাল আর্তনাদ করে বলবি: ‘আমাকে কেউ স্পর্শ কোরো না’ (فَإِنَّ لَكَ فِى ٱلْحَيَوٰةِ أَن تَقُولَ لَا مِسَاسَ); আর তোর জন্য পরকালে রয়েছে এক চূড়ান্ত শাস্তির নির্ধারিত ক্ষণ—যার কোনো ব্যতিক্রম বা অব্যাহতি হবে না (وَإِنَّ لَكَ مَوْعِدًۭا لَّن تُخْلَفَهُۥ); আর তোর সেই তথাকথিত মাবুদের দিকে তাকা—যার পূজায় তুই নিরবচ্ছিন্নভাবে মগ্ন হয়ে বসেছিলি (ٱلَّذِى ظَلْتَ عَلَيْهِ عَاكِفًۭا); আমরা নিশ্চিতভাবে আগুনে পুড়িয়ে একে গলিয়ে ছাই করে দেব (لَّنُحَرِّقَنَّهُۥ), অতঃপর তাকে তীব্র শক্তিতে বিচূর্ণ করে সমুদ্রের তরল স্রোতে সম্পূর্ণরূপে ছড়িয়ে দেব (ثُمَّ لَنَنسِفَنَّهُۥ فِى ٱلْيَمِّ نَسْفًا)!’",
    modern_translation_en: "Moses pronounced judgment: 'Begone! Verily for you in this terrestrial life is the perpetual affliction that you will scream: 'Touch me not!' in pathological isolation (فَإِنَّ لَكَ فِى ٱلْحَيَوٰةِ أَن تَقُولَ لَا مِسَاسَ); and you have an invariant deadline of reckoning which will never fail (وَإِنَّ لَكَ مَوْعِدًۭا لَّن تُخْلَفَهُۥ); and look upon your fabricated god unto which you remained persistently devoted (ٱلَّذِى ظَلْتَ عَلَيْهِ عَاكِفًۭا); we shall certainly incinerate and melt it with extreme thermal energy (لَّنُحَرِّقَنَّهُۥ), then pulverize and scatter its particulate dust into the oceanic depths completely (ثُمَّ لَنَنسِفَنَّهُۥ فِى ٱلْيَمِّ نَسْفًا)!'",
    core_meaning_bn: "সামিরীর ওপর সংক্রামক স্পর্শহীনতার অভিশাপ ও নির্বাসন এবং বাছুরমূর্তিকে পুড়িয়ে ছাই করে সাগরে ভাসিয়ে দেওয়ার ধ্বংসপ্রক্রিয়া।",
    core_meaning_en: "Pathological quarantine sentence (La Misas - untouchability) for the demagogue, paired with the total thermal incineration and hydraulic particulate dispersal of the golden calf.",
    meta_bn: "Pathological Quarantine and Thermal Demolition of the Idol",
    meta_en: "Pathological Quarantine and Thermal Demolition of the Idol",
    lexicon_modern_notes: "লা মিসাস (لَا مِسَاسَ - কোনো স্পর্শ নেই/চরম ছোঁয়াচে রোগ ও কোয়ারেন্টাইন)। লানুহাররিক্বান্নাহু (لَّنُحَرِّقَنَّهُۥ - আমরা নিশ্চিতভাবে একে পুড়িয়ে ছাই করে দেব)। নাসফা (نَسْفًا - ছড়িয়ে ছিটিয়ে ধূলিসাৎ করে ফেলা)।"
  },
  99: {
    modern_translation_bn: "এভাবেই আমরা অতীতে অতিবাহিত হওয়া ঐতিহাসিক ও বৈজ্ঞানিক ঘটনার বাস্তব তথ্য তোমার কাছে বর্ণনা করছি (كَذَٰلِكَ نَقُصُّ عَلَيْكَ مِنْ أَنۢبَآءِ مَا قَدْ سَبَقَ); এবং আমরা আমাদের সান্নিধ্য থেকে তোমাকে প্রদান করেছি এক মহাসত্যের তথ্যপ্রবাহ ও কেন্দ্রীয় যিকর (وَقَدْ ءَاتَيْنَـٰكَ مِن لَّدُنَّا ذِكْرًۭا)!",
    modern_translation_en: "Thus do We transmit unto you empirical historical accounts of past epochs (كَذَٰلِكَ نَقُصُّ عَلَيْكَ مِنْ أَنۢبَآءِ مَا قَدْ سَبَقَ); and We have certainly endowed you directly from Our presence with the Central Information Stream and Remembrance (وَقَدْ ءَاتَيْنَـٰكَ مِن لَّدُنَّا ذِكْرًۭا)!",
    core_meaning_bn: "অতীতের ঐতিহাসিক বিবরণ প্রকাশের মাধ্যমে কুরআনের তথ্যসমৃদ্ধ নবুওয়তের সত্যতা প্রমাণ।",
    core_meaning_en: "Epistemological revelation: transmitting immutable historical intelligence (Anba') and the central memory stream directly from the Divine Core.",
    meta_bn: "Historical Intelligence and the Central Information Stream",
    meta_en: "Historical Intelligence and the Central Information Stream",
    lexicon_modern_notes: "আনবা’ই মা ক্বাদ সাবাক্ব (أَنۢبَآءِ مَا قَدْ سَبَقَ - অতীতে যা গত হয়েছে তার বাস্তব সংবাদ)। যিকরা (ذِكْرًۭا - কেন্দ্রীয় মহাজাগতিক তথ্যবার্তা ও কুরআন)।"
  },
  100: {
    modern_translation_bn: "যে ব্যক্তি এই কেন্দ্রীয় তথ্যপ্রবাহ থেকে অহংকারে মুখ ফিরিয়ে নেবে (مَنْ أَعْرَضَ عَنْهُ)—সে নিশ্চিতভাবেই কিয়ামতের মহাদিবসে এক মহাভারী পাপের বোঝা বহন করবে (فَإِنَّهُۥ يَحْمِلُ يَوْمَ ٱلْقِيَـٰمَةِ وِزْرًا)!",
    modern_translation_en: "Whoever turns away in cognitive denial from this Central Information Code (مَنْ أَعْرَضَ عَنْهُ)—he shall certainly bear on the Day of Universal Reckoning a crushing gravitational payload of retributive burden (فَإِنَّهُۥ يَحْمِلُ يَوْمَ ٱلْقِيَـٰمَةِ وِزْرًا)!",
    core_meaning_bn: "কুরআন উপেক্ষা করার মারাত্মক পরিণতি: পরকালে পাপের ভারী বোঝা বহন করা।",
    core_meaning_en: "Gravitational consequence of truth rejection: bearing a crushing entropic payload (Wizr) on the Day of Resurrection.",
    meta_bn: "Crushing Entropic Payload of Truth Rejection",
    meta_en: "Crushing Entropic Payload of Truth Rejection",
    lexicon_modern_notes: "আ‘রাদ্বা ‘আনহু (أَعْرَضَ عَنْهُ - তা থেকে মুখ ফিরিয়ে নিল)। বিযরা (وِزْرًا - মহাভারী বোঝা বা পাপের অভিশাপ)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 20 (Part 3).`);

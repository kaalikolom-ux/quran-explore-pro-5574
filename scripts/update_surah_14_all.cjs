const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/14.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "আলিফ-লাম-রা; এটি এমন এক সার্বজনীন সিস্টেম ম্যানুয়াল ও কিতাব—যা আমরা তোমার প্রসেসরে ডাউনলিংক করেছি (كِتَـٰبٌ أَنزَلْنَـٰهُ إِلَيْكَ), যাতে করে তুমি মানবজাতিকে তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের নির্দেশিত নিয়মে অজ্ঞতা ও বিভ্রান্তির গভীর অন্ধকার স্তরসমূহ থেকে (مِنَ ٱلظُّلُمَـٰتِ) পরম অবজেক্টিভ সত্য ও মহাজাগতিক আলোর দিকে (إِلَى ٱلنُّورِ) বের করে আনতে পারো—মহাপরাক্রমশালী ও চিরপ্রশংসিত সত্তার পরম ভারসাম্যপূর্ণ মহাসড়কের দিকে!",
    modern_translation_en: "Alif, Lam, Ra; This is a universal System Manual and Book—which We have downlinked unto your processor (كِتَـٰبٌ أَنزَلْنَـٰهُ إِلَيْكَ), so that you may extract all humanity by the operational laws of their Supreme System Architect from the dense darknesses of ignorance and systemic entropy (مِنَ ٱلظُّلُمَـٰتِ) into photonic objective truth and cosmic light (إِلَى ٱلنُّورِ)—unto the invariant balanced highway of the Almighty, the Supremely Praised!",
    core_meaning_bn: "কুরআন নাযিলের মূল উদ্দেশ্য: মানবজাতিকে জাহেলিয়াতের অন্ধকার থেকে হেদায়াতের আলো ও সরল পথের দিকে পরিচালিত করা।",
    core_meaning_en: "The primary teleological purpose of the Quran: extracting humanity from cognitive entropy and darkness into universal photonic truth.",
    meta_bn: "Extraction from Cognitive Darkness into Photonic Truth",
    meta_en: "Extraction from Cognitive Darkness into Photonic Truth",
    lexicon_modern_notes: "মিনায জুলুমাতি ইলান নূর (مِنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ - অজ্ঞতা ও অন্ধকারের স্তর থেকে সত্যের আলো ও শক্তিতে)। আল-আযীযুল হামীদ (ٱلْعَزِيزِ ٱلْحَمِيدِ - মহাপরাক্রমশালী ও প্রশংসিত)।"
  },
  7: {
    modern_translation_bn: "আর স্মরণ করো, যখন তোমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট ঘোষণা করেছিলেন: ‘তোমরা যদি প্রাপ্ত রিসোর্সের মর্যাদা দিয়ে পজিটিভ এনার্জি ফিডব্যাক ও কৃতজ্ঞতা প্রকাশ করো (لَئِن شَكَرْتُمْ), তবে নিশ্চয়ই আমি তোমাদের জন্য এর সক্ষমতা ও সমৃদ্ধি বহুগুণ বাড়িয়ে দেব (لَأَزِيدَنَّكُمْ); আর যদি তোমরা অকৃতজ্ঞতা দেখাও এবং সত্যের সিগন্যাল ডিনাই ও ব্লক করো (وَلَئِن كَفَرْتُمْ), তবে নিশ্চিত জেনো—আমার কারেক্টিভ শাস্তি অত্যন্ত মারাত্মক ও কঠোর (إِنَّ عَذَابِى لَشَدِيدٌۭ)!’",
    modern_translation_en: "And recall when your Supreme System Architect proclaimed: 'If you generate positive feedback and show gratitude for systemic allocations (لَئِن شَكَرْتُمْ), I will exponentially amplify your capacity, resources, and abundance (لَأَزِيدَنَّكُمْ); but if you commit signal suppression and ingratitude (وَلَئِن كَفَرْتُمْ), know with certainty that My corrective retribution is devastatingly severe (إِنَّ عَذَابِى لَشَدِيدٌۭ)!'",
    core_meaning_bn: "কৃতজ্ঞতার জন্য নেয়ামত বৃদ্ধি এবং অকৃতজ্ঞতা ও কুফরির কারণে কঠোর শাস্তির সার্বজনীন গাণিতিক সমীকরণ।",
    core_meaning_en: "The exponential feedback equation: grateful utilization amplifies capacity, while entropic suppression activates catastrophic corrective feedback.",
    meta_bn: "The Exponential Feedback Equation: Amplification vs Retribution",
    meta_en: "The Exponential Feedback Equation: Amplification vs Retribution",
    lexicon_modern_notes: "শাকরতুম (شَكَرْتُمْ - কৃতজ্ঞতা/পজিটিভ ফিডব্যাক দিলে)। লা-আযীদান্নাকুম (لَأَزِيدَنَّكُمْ - অবশ্যই বহুগুণ বৃদ্ধি করে দেব)। কাফারতুম (كَفَرْتُمْ - সত্য ব্লক করলে)।"
  },
  14: {
    modern_translation_bn: "‘এবং তাদের ধ্বংসের পর আমরা অবশ্যই তোমাদের এই পার্থিব জীবমণ্ডলে সুপ্রতিষ্ঠিত ও স্থলাভিষিক্ত করব (وَلَنُسْكِنَنَّكُمُ ٱلْأَرْضَ مِنۢ بَعْدِهِمْ); এটি তাদের জন্যই নির্ধারিত—যারা আমার কেন্দ্রীয় অডিটের উপস্থিতিকে ভয় করে (خَافَ مَقَامِى) এবং আমার সতর্কবার্তা ও শাস্তির প্রতিশ্রুতিকে গুরুত্বের সাথে উপলব্ধি করে (وَخَافَ وَعِيدِ)!’",
    modern_translation_en: "'And We shall certainly settle and establish you across the terrestrial platform after their demise (وَلَنُسْكِنَنَّكُمُ ٱلْأَرْضَ مِنۢ بَعْدِهِمْ); that is for whoever consciously reveres My central presence of accountability (خَافَ مَقَامِى) and dreads My forecasted warning of retribution (وَخَافَ وَعِيدِ)! '",
    core_meaning_bn: "জালেমদের পতনের পর মুমিনদের পৃথিবীতে উত্তরাধিকারী করার ঐশী অঙ্গীকার।",
    core_meaning_en: "Divine inheritance covenant: establishing humble, accountable nodes to inherit terrestrial governance after the removal of oppressors.",
    meta_bn: "Terrestrial Inheritance for Accountable Nodes",
    meta_en: "Terrestrial Inheritance for Accountable Nodes",
    lexicon_modern_notes: "লানুসকিনান্নাকুমুল আরদ্ব (وَلَنُسْكِنَنَّكُمُ ٱلْأَرْضَ - তোমাদের জমিনে বসতি দেব)। খাফা মাক্বামী (خَافَ مَقَامِى - আমার উপস্থিতিকে ভয় করে)।"
  },
  17: {
    modern_translation_bn: "সে অতি কষ্টে তা এক এক ঢোক করে গলাধঃকরণ করার চেষ্টা করবে (يَتَجَرَّعُهُۥ), কিন্তু তা সহজে গিলতে পারবে না; আর প্রতিটি দিক থেকে তার কাছে মৃত্যুর সমতুল্য যন্ত্রণা ও ধ্বংস সংকেত আছড়ে পড়বে (وَيَأْتِيهِ ٱلْمَوْتُ مِن كُلِّ مَكَانٍۢ), অথচ সে মৃত্যুবরণ করবে না; আর তার পেছনে অপেক্ষা করছে এক মহা-কঠোর ও অবিরাম কারেক্টিভ শাস্তি (عَذَابٌ غَلِيظٌۭ)!",
    modern_translation_en: "He will sip it in agonizing, forced increments (يَتَجَرَّعُهُۥ) and can barely swallow it; and terminal agony will assault him from every vector and coordinate (وَيَأْتِيهِ ٱلْمَوْتُ مِن كُلِّ مَكَانٍۢ), yet he shall not perish into non-existence; and behind him is an unrelenting, massive corrective torment (عَذَابٌ غَلِيظٌۭ)!",
    core_meaning_bn: "জাহান্নামের বীভৎস পানীয় এবং সর্বদিক থেকে মৃত্যুর মতো তীব্র যন্ত্রণা ভোগ করেও মৃত্যু না হওয়ার অনন্ত আজাব।",
    core_meaning_en: "Perpetual biological crisis in terminal punishment: constant multi-vector fatal trauma without the release of biological non-existence.",
    meta_bn: "Perpetual Multi-Vector Trauma Without Biological Release",
    meta_en: "Perpetual Multi-Vector Trauma Without Biological Release",
    lexicon_modern_notes: "ইয়াতাজাররা‘উহু (يَتَجَرَّعُهُۥ - কষ্টে ঢোক গিলবে)। মিন কুল্লি মাকান (مِن كُلِّ مَكَانٍۢ - প্রতিটি কোণ ও স্থানাঙ্ক থেকে)। আযাবুন গালীজ (عَذَابٌ غَلِيظٌۭ - অতি ভারী ও কঠোর শাস্তি)।"
  },
  18: {
    modern_translation_bn: "যারা তাদের সুপ্রীম সিস্টেম আর্কিটেক্টকে অস্বীকার করেছে তাদের কৃতকর্মের তুলনামূলক উপমা হলো ভস্ম বা ছাইয়ের স্তূপের মতো (مَثَلُ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ ۖ أَعْمَـٰلُهُمْ كَرَمَادٍ)—যার ওপর এক মহাপ্রলয়ংকারী ঝড়ের দিনে প্রচণ্ড গতিশীল সাইক্লোনিক বাতাস আঘাত হানে (ٱشْتَدَّتْ بِهِ ٱلرِّيحُ فِى يَوْمٍ عَاصِفٍۢ); তারা আজীবন যা উপার্জন ও কোডিং করেছিল তার সামান্যতম কণার ওপরও তাদের কোনো নিয়ন্ত্রণ বা ধারণক্ষমতা অবশিষ্ট থাকবে না (لَّا يَقْدِرُونَ مِمَّا كَسَبُوا۟ عَلَىٰ شَىْءٍۢ); এটিই হলো পরম সুস্পষ্ট পথভ্রষ্টতা ও অপূরণীয় সিস্টেমিক ক্ষতি (ٱلضَّلَـٰلُ ٱلْبَعِيدُ)!",
    modern_translation_en: "The computational model of those who execute signal denial against their Supreme System Architect: their works are like fragile ashes (أَعْمَـٰلُهُمْ كَرَمَادٍ) upon which a violent cyclonic tempest strikes on a stormy day (ٱشْتَدَّتْ بِهِ ٱلرِّيحُ فِى يَوْمٍ عَاصِفٍۢ); they have zero operational control over anything they accumulated (لَّا يَقْدِرُونَ مِمَّا كَسَبُوا۟ عَلَىٰ شَىْءٍۢ); that is the ultimate, far-reaching systemic deviation and loss (ٱلضَّلَـٰلُ ٱلْبَعِيدُ)!",
    core_meaning_bn: "ঈমানহীন ভালো কাজের অসারতা: ঝড়ের মুখে ছাই উবে যাওয়ার মতো পরকালে কাফেরদের আমল পুরোপুরি ধ্বংস ও নিষ্ফল হওয়া।",
    core_meaning_en: "Aerodynamic analogy of faithless enterprise: moral works lacking ontological grounding scattered into total dissipation like ashes in a storm.",
    meta_bn: "Aerodynamic Dissipation of Ungrounded Enterprise",
    meta_en: "Aerodynamic Dissipation of Ungrounded Enterprise",
    lexicon_modern_notes: "কা-রামাদের (كَرَمَادٍ - ভস্ম বা ছাইয়ের মতো)। ইয়ামুন ‘আসিফ (يَوْمٍ عَاصِفٍۢ - প্রচণ্ড ঝড়ের দিন)। আদ-দ্বালালাল বা‘ঈদ (ٱلضَّلَـٰلُ ٱلْبَعِيدُ - দূরবর্তী গভীর পথভ্রষ্টতা)।"
  },
  26: {
    modern_translation_bn: "আর ধ্বংসাত্মক ও অপবিত্র ভ্রান্ত কথার তুলনামূলক উপমা হলো একটি বিষাক্ত ক্ষতিকর উদ্ভিদের মতো (وَمَثَلُ كَلِمَةٍ خَبِيثَةٍۢ كَشَجَرَةٍ خَبِيثَةٍ)—যাকে মাটির উপরিভাগ থেকেই সমূলে উপড়ে ফেলা হয়েছে (ٱجْتُثَّتْ مِن فَوْقِ ٱلْأَرْضِ), যার কোনো কাঠামোগত স্থায়িত্ব বা ভারসাম্য নেই (مَا لَهَا مِن قَرَارٍۢ)!",
    modern_translation_en: "And the systemic model of a toxic, corrupt word is like a malignant, rotten tree (وَمَثَلُ كَلِمَةٍ خَبِيثَةٍۢ كَشَجَرَةٍ خَبِيثَةٍ)—uprooted entirely from the surface of the earth (ٱجْتُثَّتْ مِن فَوْقِ ٱلْأَرْضِ), devoid of any foundational stability or equilibrium (مَا لَهَا مِن قَرَارٍۢ)!",
    core_meaning_bn: "অসৎ ও ভ্রান্ত মতবাদের ভঙ্গুরতা: শিকড়হীন গাছের মতো যার কোনো স্থায়িত্ব নেই।",
    core_meaning_en: "Botanical analogy of falsehood: superficial corrupt ideologies lacking deep grounding, easily uprooted and discarded without stability.",
    meta_bn: "Botanical Analogy of Falsehood: Rootless Ideological Decay",
    meta_en: "Botanical Analogy of Falsehood: Rootless Ideological Decay",
    lexicon_modern_notes: "কালিমাতিন খাবীছাতিন (كَلِمَةٍ خَبِيثَةٍۢ - বিষাক্ত ও অপবিত্র শব্দ)। উজতুছ্ছাত (ٱجْتُثَّتْ - সমূলে উপড়ে ফেলা হয়েছে)। মা লাহা মিন ক্বারার (مَا لَهَا مِن قَرَارٍۢ - কোনো স্থায়িত্ব বা শিকড় নেই)।"
  },
  31: {
    modern_translation_bn: "আমার সেই দাসদের—যারা সত্যে রেজোন্যান্ট বিশ্বাস স্থাপন করেছে—বলো: ‘তারা যেন মহাজাগতিক সংযোগ প্রোটোকল বা সালাত কায়েম রাখে (يُقِيمُوا۟ ٱلصَّلَوٰةَ), এবং আমরা তাদের যে জীবনোপকরণ ও রিসোর্স বরাদ্দ দিয়েছি তা থেকে গোপনে ও প্রকাশ্যে সিস্টেমিক কল্যাণে ব্যয় করে (وَيُنفِقُوا۟ مِمَّا رَزَقْنَـٰهُمْ سِرًّۭا وَعَلَانِيَةً)—সেই চূড়ান্ত অডিট দিবস সমাগত হওয়ার পূর্বে, যেদিন কোনো প্রকার ক্রয়-বিক্রয়, আপস বা ব্যক্তিগত বন্ধুত্ব কার্যকর হবে না!’",
    modern_translation_en: "Instruct My servient nodes who have established resonant faith: 'Establish the operational prayer protocol of Salah (يُقِيمُوا۟ ٱلصَّلَوٰةَ), and circulate from the energetic provisions We have allocated unto them privately and openly (وَيُنفِقُوا۟ مِمَّا رَزَقْنَـٰهُمْ سِرًّۭا وَعَلَانِيَةً)—before the arrival of a Day wherein there is neither commercial transaction nor personal friendship!'",
    core_meaning_bn: "সালাত কায়েম এবং গোপনে ও প্রকাশ্যে আল্লাহর পথে ব্যয়ের নির্দেশ, পরকালের নিঃস্বতার আগে পাথেয় সংগ্রহের তাগিদ।",
    core_meaning_en: "Mandate to operationalize the Salah communication link and execute continuous resource circulation before the cashless audit day.",
    meta_bn: "Continuous Resource Circulation & Cashless Terminal Audit",
    meta_en: "Continuous Resource Circulation & Cashless Terminal Audit",
    lexicon_modern_notes: "ইউক্বীমূস সালাহ (يُقِيمُوا۟ ٱلصَّلَوٰةَ - সালাত প্রতিষ্ঠা করে)। ইউনফিক্বূ (يُنفِقُوا۟ - রিসোর্স আবর্তন ও দান করে)।"
  },
  33: {
    modern_translation_bn: "এবং তিনি তোমাদের সার্বিক প্রাকৃতিক ভারসাম্যের স্বার্থে সূর্য ও চন্দ্রকে অনুগত ও নিয়ন্ত্রণাধীন করে দিয়েছেন (وَسَخَّرَ لَكُمُ ٱلشَّمْسَ وَٱلْقَمَرَ)—যারা অবিরাম সুনির্দিষ্ট মহাকর্ষীয় কক্ষপথে পরিক্রমণরত (دَآئِبَيْنِ); এবং তিনি তোমাদের কল্যাণে দিন ও রাতকে নিয়োজিত করেছেন!",
    modern_translation_en: "And He subjected for your systemic benefit the sun and the moon (وَسَخَّرَ لَكُمُ ٱلشَّمْسَ وَٱلْقَمَرَ)—both orbiting tirelessly and continuously along their precise gravitational geodesics (دَآئِبَيْنِ); and He subjected for your life-cycles the day and the night!",
    core_meaning_bn: "সূর্য ও চন্দ্রের অবিরাম পরিক্রমা এবং দিবারাত্রির আবর্তন মানুষের কল্যাণে আল্লাহর নিয়ামতের অকাট্য প্রমাণ।",
    core_meaning_en: "Gravitational synchronization of the solar-lunar orbital chronometers and diurnal cycles engineered for biosphere stability.",
    meta_bn: "Orbital Geodesic Synchronization & Biosphere Stability",
    meta_en: "Orbital Geodesic Synchronization & Biosphere Stability",
    lexicon_modern_notes: "দা-ইবাইনি (دَآئِبَيْنِ - নিরবচ্ছিন্নভাবে কক্ষপথে ঘূর্ণনরত)। সাখ্খারা লাকুম (وَسَخَّرَ لَكُمُ - তোমাদের কাজে অনুগত করেছেন)।"
  },
  35: {
    modern_translation_bn: "আর স্মরণ করো, যখন ইবরাহীম মহাজাগতিক প্রার্থনায় বলেছিল: ‘হে আমার সুপ্রীম রব! এই মক্কা নগরীকে পরম শান্তি, স্থিতি ও নিরাপত্তার এক আশ্রয়স্থল বানিয়ে দিন (ٱجْعَلْ هَـٰذَا ٱلْبَلَدَ ءَامِنًۭا); এবং আমাকে ও আমার সন্তান-বংশধরদের জড় মূর্তি ও ডামি উপাস্যসমূহের পূজা করা থেকে সম্পূর্ণ দূরে ও সুরক্ষিত রাখুন (وَٱجْنُبْنِى وَبَنِىَّ أَن نَّعْبُدَ ٱلْأَصْنَامَ)!’",
    modern_translation_en: "And recall when Ibrahim petitioned: 'O my Supreme Lord! Render this urban territory a sanctuary of peace and security (ٱجْعَلْ هَـٰذَا ٱلْبَلَدَ ءَامِنًۭا); and preserve me and my lineage from serving inanimate idols and dummy constructs (وَٱجْنُبْنِى وَبَنِىَّ أَن نَّعْبُدَ ٱلْأَصْنَامَ)!'",
    core_meaning_bn: "মক্কা নগরীর শান্তির জন্য ইবরাহীম (আঃ)-এর দোয়া এবং পরিবারকে মূর্তিপূজা থেকে রক্ষার আকুল মোনাজাত।",
    core_meaning_en: "Foundational prayer of Ibrahim establishing the urban sanctuary of Mecca as a secure hub while shielding his lineage from idolatrous entropy.",
    meta_bn: "Establishing the Secure Urban Hub & Shielding Against Idolatry",
    meta_en: "Establishing the Secure Urban Hub & Shielding Against Idolatry",
    lexicon_modern_notes: "বালাদান আমিনা (ٱلْبَلَدَ ءَامِنًۭا - নিরাপদ ও শান্তিপূর্ণ শহর)। আল-আসনান (ٱلْأَصْنَامَ - জড় মূর্তি/ডামি উপাস্য)।"
  },
  36: {
    modern_translation_bn: "‘হে আমার সুপ্রীম রব! নিশ্চয়ই এই কাল্পনিক উপাস্যগুলো মানবজাতির এক বিরাট অংশকে বিভ্রান্ত ও পথভ্রষ্ট করেছে (أَضْلَلْنَ كَثِيرًۭا مِّنَ ٱلنَّاسِ); অতএব যে ব্যক্তি আমার আদর্শিক পথ অনুসরণ করবে সে আমার দলভুক্ত, আর যে আমার অবাধ্য হবে—নিশ্চয়ই আপনি তো পরম ক্ষমাশীল ও অনন্ত করুণাময় (غَفُورٌۭ رَّحِيمٌۭ)!’",
    modern_translation_en: "'O my Supreme Lord! Indeed, these fabricated idols have caused a vast multitude of human nodes to deviate into error (أَضْلَلْنَ كَثِيرًۭا مِّنَ ٱلنَّاسِ); so whoever follows my monotheistic path is of my alignment, and whoever disobeys me—surely You are All-Forgiving, Boundlessly Merciful (غَفُورٌۭ رَّحِيمٌۭ)!'",
    core_meaning_bn: "মূর্তিপূজার বিধ্বংসী প্রভাব তুলে ধরা এবং অবাধ্যদের প্রতিও ইবরাহীম (আঃ)-এর ক্ষমা ও করুণাসূচক প্রার্থনা।",
    core_meaning_en: "Diagnosing widespread ideological deviation induced by idols, paired with compassionate reliance upon divine mercy for transgressors.",
    meta_bn: "Ideological Deviation Induced by Idols & Compassionate Reliance",
    meta_en: "Ideological Deviation Induced by Idols & Compassionate Reliance",
    lexicon_modern_notes: "আদলালনা কাসীরা (أَضْلَلْنَ كَثِيرًۭا - বহু মানুষকে পথভ্রষ্ট করেছে)। তাবি‘আনী (تَبِعَنِى - আমার অনুসরণ করেছে)।"
  },
  37: {
    modern_translation_bn: "‘হে আমাদের সুপ্রীম সিস্টেম আর্কিটেক্ট! নিশ্চয়ই আমি আমার কিছু বংশধরকে আপনার সুরক্ষিত ঘরের (বাইটুল হারাম) সন্নিকটে এক অনুৎপাদনশীল শুষ্ক উপত্যকায় পুনর্বাসিত করেছি (بِوَادٍ غَيْرِ ذِى زَرْعٍ عِندَ بَيْتِكَ ٱلْمُحَرَّمِ)—হে আমাদের প্রতিপালক, যেন তারা সালাতের মহাজাগতিক সংযোগ প্রোটোকল কায়েম রাখতে পারে (لِيُقِيمُوا۟ ٱلصَّلَوٰةَ); অতএব আপনি মানুষের কিছু দলের কগনিটিভ হৃদয়কে তাদের প্রতি গভীর ভালোবাসায় আকৃষ্ট করে দিন (فَٱجْعَلْ أَفْـِٔدَةًۭ مِّنَ ٱلنَّاسِ تَهْوِىٓ إِلَيْهِمْ), এবং তাদের প্রচুর খাদ্য ও ফলমূল দিয়ে রিযিক দান করুন—যাতে তারা পরম কৃতজ্ঞ ও অনুগত থাকে!’",
    modern_translation_en: "'O our Supreme System Architect! I have settled a portion of my biological offspring in an uncultivated, arid valley beside Your Inviolable Sanctuary (بِوَادٍ غَيْرِ ذِى زَرْعٍ عِندَ بَيْتِكَ ٱلْمُحَرَّمِ)—our Lord, so that they may establish the operational prayer protocol of Salah (لِيُقِيمُوا۟ ٱلصَّلَوٰةَ); therefore, incline the cognitive hearts of a multitude of people with deep affection toward them (فَٱجْعَلْ أَفْـِٔدَةًۭ مِّنَ ٱلنَّاسِ تَهْوِىٓ إِلَيْهِمْ), and provide them with abundant fruits and sustenance—so that they may generate positive grateful feedback!'",
    core_meaning_bn: "অনুর্বর মক্কায় সন্তান রেখে যাওয়ার উদ্দেশ্য: সালাত প্রতিষ্ঠা, মানুষের ভালোবাসার আকর্ষণ এবং ফলমূলের বরকত প্রার্থনা।",
    core_meaning_en: "Strategic settlement in the barren valley of Mecca engineered strictly around the Salah resonance protocol, coupled with prayers for sustenance.",
    meta_bn: "Strategic Arid Valley Settlement Engineered Around Salah",
    meta_en: "Strategic Arid Valley Settlement Engineered Around Salah",
    lexicon_modern_notes: "ওয়াদিন গাইরি যী যার‘ (بِوَادٍ غَيْرِ ذِى زَرْعٍ - ফসলহীন শুষ্ক উপত্যকায়)। বাইতিকাল মুহাররাম (بَيْتِكَ ٱلْمُحَرَّمِ - তোমার পবিত্র সম্মানিত ঘর)। আফইদাতান মিনা ন্নাস (أَفْـِٔدَةًۭ مِّنَ ٱلنَّاسِ - মানুষের কগনিটিভ হৃদয়)।"
  },
  40: {
    modern_translation_bn: "‘হে আমার সুপ্রীম রব! আমাকে সালাতের রেজোন্যান্স ও সিস্টেমিক সংযোগ প্রতিষ্ঠাকারী হিসেবে ক্যালিব্রেট করুন (ٱجْعَلْنِى مُقِيمَ ٱلصَّلَوٰةِ), এবং আমার অনাগত ভবিষ্যৎ বংশধরদের মধ্য থেকেও; হে আমাদের প্রতিপালক! আমার এই আন্তরিক প্রার্থনা আপনি কবুল করে নিন (وَتَقَبَّلْ دُعَآءِ)!’",
    modern_translation_en: "'O my Supreme Lord! Calibrate and establish me as an unyielding executor of the Salah protocol (ٱجْعَلْنِى مُقِيمَ ٱلصَّلَوٰةِ), and from my descendants as well; our Lord, accept my earnest telemetry of supplication (وَتَقَبَّلْ دُعَآءِ)!'",
    core_meaning_bn: "নিজে এবং ভবিষ্যৎ বংশধরদের সালাত প্রতিষ্ঠাকারী বানানোর জন্য হযরত ইবরাহীম (আঃ)-এর চিরন্তন দোয়া।",
    core_meaning_en: "Perpetual prayer of Ibrahim: intergenerational transmission of the rigorous operational protocol of Salah.",
    meta_bn: "Intergenerational Transmission of the Salah Protocol",
    meta_en: "Intergenerational Transmission of the Salah Protocol",
    lexicon_modern_notes: "মুক্বীমাস সালাহ (مُقِيمَ ٱلصَّلَوٰةِ - সালাতের সংযোগ প্রতিষ্ঠাকারী)। তাক্বাব্বাল দু‘আ (وَتَقَبَّلْ دُعَآءِ - প্রার্থনা কবুল করুন)।"
  },
  41: {
    modern_translation_bn: "‘হে আমাদের সুপ্রীম প্রতিপালক! যেদিন চূড়ান্ত অডিট ট্রেইল ও হিসাব প্রতিষ্ঠিত হবে (يَوْمَ يَقُومُ ٱلْحِسَابُ)—সেদিন আমাকে, আমার পিতামাতাকে এবং সমস্ত বিশ্বাসী মুমিনদের ক্ষমা ও সিস্টেমিক সুরক্ষার ফিল্টারে আবৃত করে নিন (ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِلْمُؤْمِنِينَ)!’",
    modern_translation_en: "'Our Supreme System Architect! Grant algorithmic forgiveness and protection unto me, unto my parents, and unto all resonant believers on the Day the cosmic Audit is established (يَوْمَ يَقُومُ ٱلْحِسَابُ)!'",
    core_meaning_bn: "হিসাব দিবসে নিজের, পিতা-মাতার এবং সকল মুমিনের জন্য সার্বজনীন ক্ষমা ও সুরক্ষার ব্যাকুল প্রার্থনা।",
    core_meaning_en: "Universal eschatological intercession: petitioning for systemic error-forgiveness covering the self, parents, and all coherent nodes on Audit Day.",
    meta_bn: "Universal Intercession for Coherent Nodes on Audit Day",
    meta_en: "Universal Intercession for Coherent Nodes on Audit Day",
    lexicon_modern_notes: "ইয়াউমা ইয়াক্বূমুল হিসেব (يَوْمَ يَقُومُ ٱلْحِسَابُ - যেদিন চূড়ান্ত হিসাব ট্রেইল প্রতিষ্ঠিত হবে)। ইগফির লী (ٱغْفِرْ لِى - আমাকে ক্ষমা ও সংস্কার করুন)।"
  },
  43: {
    modern_translation_bn: "সেদিন তারা তাদের মস্তক ঊর্ধ্বমুখী করে ত্রস্তপদে ছুটতে থাকবে (مُهْطِعِينَ مُقْنِعِى رُءُوسِهِمْ), তাদের অপটিক্যাল চোখের পলক নিজেদের দিকে ফিরে তাকাবে না এবং তাদের কগনিটিভ অন্তঃকরণ ও হৃদয় সম্পূর্ণ শূন্য ও স্তব্ধ হয়ে যাবে (وَأَفْـِٔدَتُهُمْ هَوَآءٌۭ)!",
    modern_translation_en: "On that Day they will be rushing forward with heads outstretched in sheer terror (مُهْطِعِينَ مُقْنِعِى رُءُوسِهِمْ), their transfixed gaze never blinking back to them, and their cognitive cores and hearts rendered totally void, hollow, and paralyzed (وَأَفْـِٔدَتُهُمْ هَوَآءٌۭ)!",
    core_meaning_bn: "কিয়ামতের দিনে জালেমদের আতঙ্কের চূড়ান্ত দৃশ্য: পলকহীন দৃষ্টি এবং হৃদয়ের পরম শূন্যতা ও স্তব্ধতা।",
    core_meaning_en: "Sensory and cognitive paralysis under overwhelming audit shock: transfixed optical sensors and completely evacuated cognitive cores.",
    meta_bn: "Sensory & Cognitive Paralysis Under Overwhelming Audit Shock",
    meta_en: "Sensory & Cognitive Paralysis Under Overwhelming Audit Shock",
    lexicon_modern_notes: "মুহতি‘ঈন (مُهْطِعِينَ - ভীতসন্ত্রস্ত হয়ে দ্রুত দৌড়মান)। আফইদাতুহুম হাওয়া (وَأَفْـِٔدَتُهُمْ هَوَآءٌۭ - তাদের হৃদয় সম্পূর্ণ ফাঁকা ও স্তব্ধ)।"
  },
  45: {
    modern_translation_bn: "‘আর তোমরা তো সেই সমস্ত অতীত জাতির আবাসস্থলেই বসবাস করেছিলে যারা অতীতে স্বয়ং নিজেদের আত্মিক কোরকে ধ্বংস ও জুলুম করেছিল (ظَلَمُوٓا۟ أَنفُسَهُمْ), আর তাদের সাথে আমরা কেমন ধ্বংসাত্মক পরিণতি বাস্তবায়ন করেছিলাম তা তোমাদের সামনে সুস্পষ্টভাবে দৃশ্যমান ছিল, এবং আমরা তোমাদের জন্য বহু বাস্তব দৃষ্টান্ত ও সিমুলেশন পেশ করেছিলাম!’",
    modern_translation_en: "'And you inhabited the very geographical settlements of those who had committed structural injustice against their own soul-nodes (ظَلَمُوٓا۟ أَنفُسَهُمْ), and it was made crystal clear to you how We executed catastrophic retribution upon them, and We articulated for you numerous empirical paradigms!'",
    core_meaning_bn: "অতীতের ধ্বংসপ্রাপ্ত ধ্বংসাবশেষে বসবাস করেও শিক্ষা না নেওয়া এবং দৃষ্টান্ত অবহেলার তীব্র তিরস্কার।",
    core_meaning_en: "Reprimand for spatial and historical amnesia: occupying the archaeological ruins of collapsed oppressors without gleaning structural wisdom.",
    meta_bn: "Archaeological Spatial Amnesia & Ignored Historical Precedents",
    meta_en: "Archaeological Spatial Amnesia & Ignored Historical Precedents",
    lexicon_modern_notes: "জালামূ আনফুসাহুম (ظَلَمُوٓا۟ أَنفُسَهُمْ - নিজেদের ওপর জুলুম করেছিল)। দারাবনা লাকুমুল আমছাল (وَضَرَبْنَا لَكُمُ ٱلْأَمْثَالَ - তোমাদের জন্য বহু দৃষ্টান্ত দিয়েছিলাম)।"
  },
  49: {
    modern_translation_bn: "আর সেদিন তুমি অপরাধী ও দুর্নীতিগ্রস্ত আউটলায়ারদের (ٱلْمُجْرِمِينَ) দেখতে পাবে তারা নিবিড়ভাবে ধাতব শৃঙ্খল ও কোল্ড-প্যাকিংয়ে একসাথে আবদ্ধ রয়েছে (مُقَرَّنِينَ فِى ٱلْأَصْفَادِ);",
    modern_translation_en: "And you will observe the criminal, corrupt nodes on that Day bound tightly together in restrictive systemic shackles and containment bonds (مُقَرَّنِينَ فِى ٱلْأَصْفَادِ);",
    core_meaning_bn: "কিয়ামতের দিনে অপরাধীদের কঠিন শৃঙ্খলে দলবদ্ধভাবে আবদ্ধ করার দৃশ্য।",
    core_meaning_en: "Terminal confinement architecture: entropic criminal nodes coupled together in inescapable topological shackles.",
    meta_bn: "Terminal Confinement & Inescapable Topological Shackling",
    meta_en: "Terminal Confinement & Inescapable Topological Shackling",
    lexicon_modern_notes: "আল-মুজরিমীন (ٱلْمُجْرِمِينَ - অপরাধী চক্র)। মুক্বাররানীন ফিল আসফাদ (مُقَرَّنِينَ فِى ٱلْأَصْفَادِ - শৃঙ্খলে একসাথে বাঁধা)।"
  },
  50: {
    modern_translation_bn: "তাদের পোশাক হবে অত্যন্ত দাহ্য আলকাতরা বা রাসায়নিক পিচ দ্বারা তৈরি (سَرَابِيلُهُم مِّن قَطِرَانٍۢ), এবং জ্বলন্ত এন্ট্রপিক আগুন তাদের মুখমণ্ডলকে আচ্ছন্ন করে রাখবে (وَتَغْشَىٰ وُجُوهَهُمُ ٱلنَّارُ);",
    modern_translation_en: "Their garments shall be engineered of volatile pitch and sulfurous combustible tar (سَرَابِيلُهُم مِّن قَطِرَانٍۢ), and blazing entropic fire will envelop their faces (وَتَغْشَىٰ وُجُوهَهُمُ ٱلنَّارُ);",
    core_meaning_bn: "জাহান্নামিদের দাহ্য আলকাতরার পোশাক এবং চেহারায় আগুন ছড়িয়ে পড়ার ভয়াল চিত্র।",
    core_meaning_en: "Thermodynamic combustion envelope: combustible chemical garments maximizing heat conductivity over the facial sensors.",
    meta_bn: "Thermodynamic Combustion Envelope & Maximum Heat Conductivity",
    meta_en: "Thermodynamic Combustion Envelope & Maximum Heat Conductivity",
    lexicon_modern_notes: "সারাবীলুহুম মিন ক্বাত্বিরান (سَرَابِيلُهُم مِّن قَطِرَانٍۢ - তাদের পোশাক দাহ্য আলকাতরার)। তাগশা উজুহাহুমুন্নার (وَتَغْشَىٰ وُجُوهَهُمُ ٱلنَّارُ - আগুন তাদের মুখমণ্ডল ঢেকে ফেলবে)।"
  },
  52: {
    modern_translation_bn: "এটি হলো সমগ্র মানবজাতির জন্য একটি পরম উন্মুক্ত ব্রডকাস্ট ও সুস্পষ্ট বার্তা (بَلَـٰغٌۭ لِّلنَّاسِ)—যাতে এর মাধ্যমে তারা সতর্ক হতে পারে (وَلِيُنذَرُوا۟ بِهِۦ), এবং যাতে তারা বৈজ্ঞানিকভাবে জানতে পারে যে তিনিই একমাত্র অদ্বিতীয় সুপ্রীম আর্কিটেক্ট ও উপাস্য (أَنَّمَا هُوَ إِلَـٰهٌۭ وَٰحِدٌۭ), আর যাতে গভীর প্রজ্ঞাবান ও বুদ্ধিমান চিন্তাশীল গবেষকগণ (أُو۟لُوا۟ ٱلْأَلْبَـٰبِ) যথাযথ শিক্ষা ও আত্মিক সংস্কার গ্রহণ করতে পারে!",
    modern_translation_en: "This Quran is a universal open transmission and notification for all mankind (بَلَـٰغٌۭ لِّلنَّاسِ)—so that they may receive telemetric warning thereby (وَلِيُنذَرُوا۟ بِهِۦ), and so that they may empirically know that He is exclusively the Singular Supreme Sovereign (أَنَّمَا هُوَ إِلَـٰهٌۭ وَٰحِدٌۭ), and in order that conscious observers of profound intellect (أُو۟لُوا۟ ٱلْأَلْبَـٰبِ) may accept remembrance and systemic calibration!",
    core_meaning_bn: "কুরআনের সার্বজনীন ঘোষণা: মানুষকে সতর্ক করা, তাওহীদের জ্ঞান দান করা এবং বুদ্ধিমানদের চিন্তার দুয়ার খুলে দেওয়া।",
    core_meaning_en: "Grand concluding broadcast of Surah Ibrahim: open-access telemetric transmission grounding monotheism for analytical thinkers.",
    meta_bn: "Universal Open-Access Broadcast Grounding Monotheism",
    meta_en: "Universal Open-Access Broadcast Grounding Monotheism",
    lexicon_modern_notes: "বালাগুন লিন-নাস (بَلَـٰغٌۭ لِّلنَّاسِ - সমগ্র মানুষের জন্য উন্মুক্ত ঘোষণা)। ইলাহুন ওয়াহিদ (إِلَـٰهٌۭ وَٰحِدٌۭ - একক অদ্বিতীয় উপাস্য)। উলুল আলবাব (أُو۟لُوا۟ ٱلْأَلْبَـٰبِ - গভীর বিবেকবান ও প্রজ্ঞাশীল গবেষকগণ)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 14.`);

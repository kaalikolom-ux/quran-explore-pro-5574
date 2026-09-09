const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/20.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  101: {
    modern_translation_bn: "তারা চিরকাল এই এনট্রপিক দায় ও ধ্বংসাত্মক বিকিরণের মধ্যে নিমজ্জিত থাকবে (خَٰلِدِينَ فِيهِ); আর পুনরুত্থানের মহাদিবসে (يَوْمَ ٱلْقِيَٰمَةِ) তাদের এই বোঝাবহন ও দায় হবে চরম বিপর্যয়কর (وَسَآءَ لَهُمْ يَوْمَ ٱلْقِيَٰمَةِ حِمْلًا)!",
    modern_translation_en: "Abiding permanently therein under irreversible entropic degradation (خَٰلِدِينَ فِيهِ); and catastrophic indeed will be that burdensome liability for them on the Day of Universal Resurrection (وَسَآءَ لَهُمْ يَوْمَ ٱلْقِيَٰمَةِ حِمْلًا)!",
    core_meaning_bn: "অন্যায় ও অহংকারের দায়ভারের দীর্ঘমেয়াদী ধ্বংসাত্মক পরিণতি ও চূড়ান্ত প্রতিকূলতা।",
    core_meaning_en: "Irreversible moral inertia and entropic liability: the eternal consequence of carrying corrupt actions without systemic recalibration.",
    meta_bn: "Irreversible Liability and Entropic Accountability",
    meta_en: "Irreversible Liability and Entropic Accountability",
    lexicon_modern_notes: "খালিদীনা ফীহি (خَٰلِدِينَ فِيهِ - স্থায়ীভাবে তাতে নিমজ্জিত)। হিমলা (حِمْلًا - ভারী বোঝা, বহনযোগ্য দায়ভার)।"
  },
  102: {
    modern_translation_bn: "যেদিন বিশ্বব্রহ্মাণ্ডের শক্তিপুঞ্জ ও রেজোন্যান্স শিঙায় তীব্র কম্পাঙ্কের ফুঁক দেয়া হবে (يَوْمَ يُنفَخُ فِى ٱلصُّورِ), আর সেদিন আমি অপরাধীদেরকে চরম আতঙ্ক ও আলোহীন স্তব্ধ দৃষ্টিতে মহাসমাবেশে একত্রিত করব (وَنَحْشُرُ ٱلْمُجْرِمِينَ يَوْمَئِذٍ زُرْقًا)!",
    modern_translation_en: "The Day when the cosmic resonant frequency is blasted through the Trumpet (يَوْمَ يُنفَخُ فِى ٱلصُّورِ), and We will aggregate the conscious transgressors that Day blinded, terror-stricken, and with bleary, glazed vision (وَنَحْشُرُ ٱلْمُجْرِمِينَ يَوْمَئِذٍ زُرْقًا)!",
    core_meaning_bn: "কসমিক রেজোন্যান্সে পুনরুত্থান এবং আতঙ্কগ্রস্ত অপরাধীদের চোখের মণি ও দৃষ্টিশক্তি বিবর্ণ হওয়া।",
    core_meaning_en: "Cosmic acoustic re-activation: resurrecting all sentient entities through vibrational frequency, while corrupt actors suffer acute sensory paralysis and ophthalmic blanching (Zurqa).",
    meta_bn: "Cosmic Resonance Resuscitation and Ophthalmic Blanching",
    meta_en: "Cosmic Resonance Resuscitation and Ophthalmic Blanching",
    lexicon_modern_notes: "ইয়ুনফাখু ফিস-সূর (يُنفَخُ فِى ٱلصُّورِ - শিঙায় ফুঁক দেওয়া হবে / মৌলিক রেজোন্যান্স কম্পন)। যুরকান (زُرْقًا - নীলবর্ণ বা ফ্যাকাসে অক্ষিগোলক, চরম ভয় ও ছানি পড়ার মতো অন্ধত্ব)।"
  },
  103: {
    modern_translation_bn: "তারা পরস্পরের মাঝে ফিসফিস করে অত্যন্ত সংকুচিত হয়ে বলবে: ‘তোমরা পার্থিব সময়রেখায় মাত্র দশ দিনের মতো কালই অবস্থান করেছিলে (إِن لَّبِثْتُمْ إِلَّا عَشْرًا)’!",
    modern_translation_en: "They will murmur in low, terrified frequencies among themselves: 'You lingered in the spacetime continuum of terrestrial life but ten fleeting intervals (إِن لَّبِثْتُمْ إِلَّا عَشْرًا)!'",
    core_meaning_bn: "মহাজাগতিক স্কেলে পার্থিব সময়ের তীব্র আপেক্ষিক সংকোচন ও স্বল্পতার উপলব্ধি।",
    core_meaning_en: "Relativistic time perception: the realization of earthly biological existence as an infinitesimal interval when contrasted with universal cosmic eternity.",
    meta_bn: "Relativistic Spacetime Perception and Earthly Fleetingness",
    meta_en: "Relativistic Spacetime Perception and Earthly Fleetingness",
    lexicon_modern_notes: "ইয়াতাখাফাতুনা (يَتَخَٰفَتُونَ - নিচু স্বরে ফিসফিস করা)। আশরান (عَشْرًا - দশ দিন / দশটি প্রতীকী ক্ষুদ্র একক)।"
  },
  104: {
    modern_translation_bn: "তারা পরস্পরে কী আলোচনা করছে তা আমি পরম সূক্ষ্মতায় অবগত (نَّحْنُ أَعْلَمُ بِمَا يَقُولُونَ); যখন তাদের মধ্যে সর্বাধিক যুক্তিবাদী ও প্রখর উপলব্ধির অধিকারী ব্যক্তি বলবে: ‘তোমরা তো পার্থিব জীবনে মাত্র একটি দিনের বেশি কাল অবস্থান করনি (إِن لَّبِثْتُمْ إِلَّا يَوْمًا)’!",
    modern_translation_en: "We are fully cognizant with infinite precision of what they whisper (نَّحْنُ أَعْلَمُ بِمَا يَقُولُونَ), when the most perceptive and analytical among them will declare: 'You remained within earthly existence for no more than a single diurnal cycle (إِن لَّبِثْتُمْ إِلَّا يَوْمًا)!'",
    core_meaning_bn: "সময়ের সর্বোচ্চ আপেক্ষিকতা: বস্তুগত জীবনের স্থায়িত্ব মহাকালের তুলনায় মাত্র একটি দিনের সমতুল্য।",
    core_meaning_en: "Extreme time dilation perception: analytical recognition that terrestrial lifespan is functionally negligible against cosmic timelines.",
    meta_bn: "Extreme Time Dilation and Diurnal Relativity",
    meta_en: "Extreme Time Dilation and Diurnal Relativity",
    lexicon_modern_notes: "আমছালুহুম ত্বরীকাহ (أَمْثَلُهُمْ طَرِيقَةً - তাদের মধ্যে চিন্তা ও বুদ্ধিবৃত্তিক মূল্যায়নে সর্বোত্তম)। ইয়াওমা (يَوْمًا - একটি একক দিন)।"
  },
  105: {
    modern_translation_bn: "আর তারা তোমাকে সুউচ্চ টেকটোনিক পর্বতমালা সম্পর্কে জিজ্ঞাসা করে; অতএব তুমি বলো: ‘আমার প্রতিপালক মহাজাগতিক শক্তিতে সেগুলোকে চূর্ণ-বিচূর্ণ করে ধূলিকণার মতো উড়িয়ে দেবেন (فَقُلْ يَنسِفُهَا رَبِّى نَسْفًا)’!",
    modern_translation_en: "And they question you concerning the massive tectonic mountain ranges; say: 'My Sustaining Lord will pulverize them into atomized dust and blast them away completely (فَقُلْ يَنسِفُهَا رَبِّى نَسْفًا)!'",
    core_meaning_bn: "মহাজাগতিক রূপান্তরের সময় ভূ-তাত্ত্বিক পর্বতমালার ক্যাটাক্লিজমিক বিভাজন ও ধূলিসাৎ হওয়া।",
    core_meaning_en: "Cataclysmic geological destabilization: the complete disintegration of massive tectonic lithospheres into pulverized airborne particulate.",
    meta_bn: "Tectonic Lithosphere Pulverization and Earth Flattening",
    meta_en: "Tectonic Lithosphere Pulverization and Earth Flattening",
    lexicon_modern_notes: "ইয়ানসিফুহা নাসফা (يَنسِفُهَا نَسْفًا - সমূলে উৎপাটিত ও চূর্ণ করে বাতাসে উড়িয়ে দেবেন)। আল-জিবাল (ٱلْجِبَالَ - পর্বতমালা/ভূত্বকীয় শিকড়)।"
  },
  106: {
    modern_translation_bn: "অতঃপর তিনি সমগ্র ভূপৃষ্ঠকে একটি মসৃণ, তরঙ্গহীন সমতল প্রান্তররূপে উন্মুক্ত রেখে দেবেন (فَيَذَرُهَا قَاعًا صَفْصَفًا)!",
    modern_translation_en: "Leaving the terrestrial surface as a completely leveled, uniform, and barren expanse (فَيَذَرُهَا قَاعًا صَفْصَفًا)!",
    core_meaning_bn: "পর্বতহীন পৃথিবীর মসৃণ, সমতল ও অভিন্ন ভৌগোলিক সমতলে রূপান্তর।",
    core_meaning_en: "Geomorphic leveling: transforming planetary topography into an unobstructed, uniform planar expanse.",
    meta_bn: "Planetary Topographical Planarization",
    meta_en: "Planetary Topographical Planarization",
    lexicon_modern_notes: "ক্বা‘আন সাফসাফা (قَاعًا صَفْصَفًا - মসৃণ সমতল, গাছপালা ও টিলাবিহীন সমান ভূমি)।"
  },
  107: {
    modern_translation_bn: "যেখানে তুমি কোনো প্রকার নিম্নগর্ভ খাদ, ঢাল কিংবা কোনো প্রকার উচ্চতা ও অসমতলতা দেখতে পাবে না (لَّا تَرَىٰ فِيهَا عِوَجًا وَلَآ أَمْتًا)!",
    modern_translation_en: "Wherein you will observe neither topological depression nor undulating elevation (لَّا تَرَىٰ فِيهَا عِوَجًا وَلَآ أَمْتًا)!",
    core_meaning_bn: "ভূ-পৃষ্ঠের পরম সমতলতা—কোনো খানাখন্দ বা ঢিবি ব্যতীত শূন্য-উচ্চতার টপোগ্রাফি।",
    core_meaning_en: "Absolute zero-gradient topography: eliminating all topographical deviations, hills, or ravines for absolute planetary uniform visibility.",
    meta_bn: "Zero-Gradient Topographical Uniformity",
    meta_en: "Zero-Gradient Topographical Uniformity",
    lexicon_modern_notes: "ইওয়াজা (عِوَجًا - বক্রতা বা নিচু খাত)। আমতা (أَمْتًا - উচ্চতা, অসমতল ঢিবি বা টিলা)।"
  },
  108: {
    modern_translation_bn: "সেই মহাদিবসে সকল সৃষ্টি মহাজাগতিক আহ্বানকারীর নির্দেশ নির্ভুলভাবে অনুসরণ করবে—যার থেকে বিচ্যুত হওয়ার কোনো পথ থাকবে না (يَوْمَئِذٍ يَتَّبِعُونَ ٱلدَّاعِىَ لَا عِوَجَ لَهُۥ); আর পরম করুণাময় সত্তার (ٱلرَّحْمَٰنِ) মহিমান্বিত উপস্থিতিতে সকল কণ্ঠ ও শব্দ তরঙ্গ সম্পূর্ণ নিস্তব্ধ হয়ে যাবে, ফলে মৃদু পদশব্দ ও ফিসফিসানি ছাড়া তুমি আর কিছুই শুনতে পাবে না (فَلَا تَسْمَعُ إِلَّا هَمْسًا)!",
    modern_translation_en: "On that Day, all creations will strictly converge upon the cosmic Herald, deviation from whom is impossible (يَوْمَئِذٍ يَتَّبِعُونَ ٱلدَّاعِىَ لَا عِوَجَ لَهُۥ); and all acoustic vibrations will be stilled in reverence before the Infinitely Merciful (ٱلرَّحْمَٰنِ), so you will perceive nothing except subdued footfalls and faint murmuring (فَلَا تَسْمَعُ إِلَّا هَمْسًا)!",
    core_meaning_bn: "মহাজাগতিক আহ্বানে সৃষ্টির অপরিবর্তনীয় সমাহার এবং ধ্বনিতরঙ্গের পরম নিস্তব্ধতা।",
    core_meaning_en: "Cosmic sonic attenuation: universal acoustic suppression and absolute convergence under the sovereign summons of the Divine Herald.",
    meta_bn: "Universal Acoustic Attenuation and Sovereign Convergence",
    meta_en: "Universal Acoustic Attenuation and Sovereign Convergence",
    lexicon_modern_notes: "আদ-দা‘ঈ (ٱلدَّاعِىَ - আহ্বানকারী/সমাবেশকারী সংকেত)। খাশা‘আতি আল-আস্বওয়াত (خَشَعَتِ ٱلْأَصْوَاتُ - শব্দতরঙ্গসমূহ বিনীত ও স্তব্ধ হয়ে গেল)। হামসা (هَمْسًا - অত্যন্ত মৃদু গুঞ্জন, নিচু নিঃশ্বাসের স্বর বা মৃদু পদধ্বনি)।"
  },
  109: {
    modern_translation_bn: "সেই মহাদিবসে কোনো প্রকার মধ্যস্থতা বা সুপারিশ কার্যকর হবে না (يَوْمَئِذٍ لَّا تَنفَعُ ٱلشَّفَٰعَةُ)—কেবল সে ব্যতীত যাকে পরম করুণাময় আল্লাহ পূর্বানুমতি দান করবেন (إِلَّا مَنْ أَذِنَ لَهُ ٱلرَّحْمَٰنُ) এবং যার যৌক্তিক ও সত্যনিষ্ঠ বক্তব্যকে তিনি অনুমোদন করবেন (وَرَضِىَ لَهُۥ قَوْلًا)!",
    modern_translation_en: "On that Day, no systemic mediation or intercession will avail (يَوْمَئِذٍ لَّا تَنفَعُ ٱلشَّفَٰعَةُ) except for one whom the Infinitely Merciful permits (إِلَّا مَنْ أَذِنَ لَهُ ٱلرَّحْمَٰنُ) and whose testimony of absolute truth He accepts (وَرَضِىَ لَهُۥ قَوْلًا)!",
    core_meaning_bn: "পরম সার্বভৌম ন্যায়বিচার: অনুমোদন ও সত্যনিষ্ঠ সাক্ষ্য ব্যতীত যেকোনো অযৌক্তিক সুপারিশের অকার্যকারিতা।",
    core_meaning_en: "Regulated systemic advocacy: intercession is purely algorithmic, restricted to authorized truth-bearers whose testimonies align with divine justice.",
    meta_bn: "Authorized Systemic Mediation and Algorithmic Justice",
    meta_en: "Authorized Systemic Mediation and Algorithmic Justice",
    lexicon_modern_notes: "আশ-শাফা‘আহ (ٱلشَّفَٰعَةُ - সুপারিশ, মধ্যস্থতা, পক্ষসমর্থন)। আধিনা লাহু (أَذِنَ لَهُ - যাকে অনুমোদন ও অধিকার প্রদান করলেন)।"
  },
  110: {
    modern_translation_bn: "তিনি তাদের অতীত, বর্তমান এবং তাদের ভবিষ্যতের প্রতিটি ঘটনা ও অবস্থা পরিপূর্ণরূপে জানেন (يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ); অথচ তাদের সীমাবদ্ধ জ্ঞান কখনোই তাঁর পরম অনন্ত জ্ঞানকে পরিবেষ্টন করতে পারে না (وَلَا يُحِيطُونَ بِهِۦ عِلْمًا)!",
    modern_translation_en: "He encompasses with infinite precision whatever is before them and whatever lies behind them along their spacetime trajectories (يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ), while their finite cognitive capacity can never encompass Him in comprehensive knowledge (وَلَا يُحِيطُونَ بِهِۦ عِلْمًا)!",
    core_meaning_bn: "আল্লাহর সর্বব্যাপী পরম জ্ঞান বনাম সৃষ্ট জীবের পরিমিত ও সীমাবদ্ধ জ্ঞান।",
    core_meaning_en: "Omniscient information topology: God holds total informational surveillance of all temporal vectors, whereas finite intellects cannot encompass the infinite Creator.",
    meta_bn: "Omniscient Information Topology and Epistemological Limits",
    meta_en: "Omniscient Information Topology and Epistemological Limits",
    lexicon_modern_notes: "মা বায়না আইদীহিম ওয়া মা খালফাহুম (مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ - তাদের সামনের ও পেছনের সামগ্রিক অবস্থা/স্থান ও কাল)। লা ইউহীতূনা (لَا يُحِيطُونَ - পরিবেষ্টন বা সামগ্রিক আয়ত্ত করতে পারে না)।"
  },
  111: {
    modern_translation_bn: "আর সকল মুখমণ্ডল ও অস্তিত্ব সেই চিরঞ্জীব, স্বয়ম্ভূ ও বিশ্বচরাচরের পরম পরিচালকের (ٱلْحَىِّ ٱلْقَيُّومِ) সম্মুখে শ্রদ্ধাবনত ও আত্মসমর্পিত হবে (وَعَنَتِ ٱلْوُجُوهُ لِلْحَىِّ ٱلْقَيُّومِ); আর সে চরমভাবে ব্যর্থ ও ক্ষতিগ্রস্ত হলো, যে অবিচার, অন্যায় ও শোষণের বোঝা বহন করেছে (وَقَدْ خَابَ مَنْ حَمَلَ ظُلْمًا)!",
    modern_translation_en: "And all faces and sentient identities will submit in absolute humility before the Self-Subsisting, Eternal Sustainer of all existence (وَعَنَتِ ٱلْوُجُوهُ لِلْحَىِّ ٱلْقَيُّومِ); and thoroughly ruined is whoever bears the corrosive burden of injustice and oppression (وَقَدْ خَابَ مَنْ حَمَلَ ظُلْمًا)!",
    core_meaning_bn: "চিরঞ্জীব সত্তার সামনে সকল অহংকারের বিনম্র পতন এবং জুলুমের অনিবার্য ধ্বংস।",
    core_meaning_en: "Universal ontological submission before the Eternal Sustainer (Al-Hayy Al-Qayyum), sealing the downfall of systemic oppressors.",
    meta_bn: "Ontological Humility and the Bankruptcy of Injustice",
    meta_en: "Ontological Humility and the Bankruptcy of Injustice",
    lexicon_modern_notes: "‘আনাতিল উজূহ (وَعَنَتِ ٱلْوُجُوهُ - মুখমণ্ডলসমূহ নত ও বিনম্র হলো)। আল-হাইয়্যিল ক্বাইয়্যূম (ٱلْحَىِّ ٱلْقَيُّومِ - চিরঞ্জীব, সমস্ত অস্তিত্বের স্বয়ম্ভূ নিয়ন্ত্রক)। খ্বাবা (خَابَ - ব্যর্থ, নিঃস্ব ও ধ্বংস হলো)।"
  },
  112: {
    modern_translation_bn: "আর যে ব্যক্তি যথার্থ ঈমান ও সুদৃঢ় প্রত্যয় নিয়ে কল্যাণকর ও সংশোধনমূলক কাজ করবে (وَمَن يَعْمَلْ مِنَ ٱلصَّٰلِحَٰتِ وَهُوَ مُؤْمِنٌ), সে কোনো প্রকার অবিচার বা প্রাপ্য প্রতিদান হ্রাসের সামান্যতম আশঙ্কাও করবে না (فَلَا يَخَافُ ظُلْمًا وَلَا هَضْمًا)!",
    modern_translation_en: "And whoever performs constructive, righteous deeds while being grounded in conscious faith (وَمَن يَعْمَلْ مِنَ ٱلصَّٰلِحَٰتِ وَهُوَ مُؤْمِنٌ) will fear neither systemic injustice nor arbitrary diminution of lawful merit (فَلَا يَخَافُ ظُلْمًا وَلَا هَضْمًا)!",
    core_meaning_bn: "সৎকর্মশীল মুমিনের জন্য পরম গ্যারান্টি: কোনো অধিকার খর্ব বা অবিচারের সম্ভাবনা নেই।",
    core_meaning_en: "Algorithmic preservation of moral equity: righteous faith-driven deeds are conserved with zero arbitrary decrement or prejudice.",
    meta_bn: "Conservation of Moral Equity and Reward Integrity",
    meta_en: "Conservation of Moral Equity and Reward Integrity",
    lexicon_modern_notes: "জুলমান (ظُلْمًا - অতিরিক্ত শাস্তি বা অবিচার)। হাদ্বমা (هَضْمًا - ন্যায্য পাওনা বা প্রতিদান হ্রাস করা)।"
  },
  115: {
    modern_translation_bn: "আর ইতিপূর্বে আমি আদমের সাথে একটি দায়িত্বশীল অঙ্গীকার ও বিধিবিধান সাব্যস্ত করেছিলাম (وَلَقَدْ عَهِدْنَآ إِلَىٰٓ ءَادَمَ مِن قَبْلُ), কিন্তু সে তা বিস্মৃত হলো (فَنَسِىَ), আর আমি তার মধ্যে কোনো প্রকার অবিচল সংকল্প ও দৃঢ়তা দেখতে পাইনি (وَلَمْ نَجِدْ لَهُۥ عَزْمًا)!",
    modern_translation_en: "And We had indeed established a covenant with Adam beforehand (وَلَقَدْ عَهِدْنَآ إِلَىٰٓ ءَادَمَ مِن قَبْلُ), but he suffered memory lapse and cognitive distraction (فَنَسِىَ), and We found in him no resolute firmness of resolve (وَلَمْ نَجِدْ لَهُۥ عَزْمًا)!",
    core_meaning_bn: "আদমের মানবিক স্মৃতিবিভ্রম ও সংকল্পের শিথিলতার আদি মনস্তাত্ত্বিক রূপরেখা।",
    core_meaning_en: "Human cognitive vulnerability: primeval covenantal lapse through selective memory dissipation and lack of sustained willpower.",
    meta_bn: "Cognitive Vulnerability and Covenantal Dissipation",
    meta_en: "Cognitive Vulnerability and Covenantal Dissipation",
    lexicon_modern_notes: "আহিদনা (عَهِدْنَآ - আমরা অঙ্গীকার গ্রহণ ও নির্দেশ দান করেছিলাম)। ফানাসিয়া (فَنَسِىَ - অতঃপর সে ভুলে গেল)। আযমা (عَزْمًا - দৃঢ় সংকল্প, অবিচল স্থায়িত্ব)।"
  },
  119: {
    modern_translation_bn: "এবং এই উদ্যানে তোমার এমন নিশ্চয়তা ছিল যে তুমি তৃষ্ণার্ত হবে না এবং সূর্যের তীব্র তাপ ও ক্ষতিকর বিকিরণে কষ্ট পাবে না (وَأَنَّكَ لَا تَظْمَؤُا۟ فِيهَا وَلَا تَضْحَىٰ)!",
    modern_translation_en: "And that you would never suffer dehydration therein, nor be exposed to scorching solar heat and radiative stress (وَأَنَّكَ لَا تَظْمَؤُا۟ فِيهَا وَلَا تَضْحَىٰ)!",
    core_meaning_bn: "জান্নাতি প্রতিবেশে আদি মানবের জন্য পরম বায়োক্লাইমেটিক ভারসাম্য—তৃষ্ণা ও তাপদাহমুক্ত পরিবেশ।",
    core_meaning_en: "Thermoregulatory homeostasis: primeval paradise granted optimal cellular hydration and total shielding from solar and radiative extremes.",
    meta_bn: "Thermoregulatory Equilibrium and Radiative Shielding",
    meta_en: "Thermoregulatory Equilibrium and Radiative Shielding",
    lexicon_modern_notes: "লা তাযমা’উ (لَا تَظْمَؤُا۟ - পিপাসার্ত হবে না / পানিশূন্যতা হবে না)। লা তাদ্বহা (وَلَا تَضْحَىٰ - রৌদ্রের তাপে দগ্ধ হবে না)।"
  },
  122: {
    modern_translation_bn: "অতঃপর তার প্রতিপালক তাকে তাঁর পরম অনুগ্রহের জন্য মনোনীত করলেন (ثُمَّ ٱجْتَبَٰهُ رَبُّهُۥ), তার অনুশোচনা ও প্রত্যাবর্তন কবুল করলেন (فَتَابَ عَلَيْهِ) এবং তাকে সঠিক প্রজ্ঞার পথে পরিচালিত করলেন (وَهَدَىٰ)!",
    modern_translation_en: "Subsequently, his Sustaining Lord elected him for honor (ثُمَّ ٱجْتَبَٰهُ رَبُّهُۥ), turned to him in restorative reconciliation (فَتَابَ عَلَيْهِ), and guided his trajectory (وَهَدَىٰ)!",
    core_meaning_bn: "ভুলের পর অনুশোচনার মাধ্যমে আদমের আত্মিক ও মনস্তাত্ত্বিক পুনঃস্থাপন এবং হেদায়েত লাভ।",
    core_meaning_en: "Systemic restorative reconciliation: divine selection, psychological reset via repentance (Tawbah), and directional alignment.",
    meta_bn: "Systemic Restorative Reconciliation and Cognitive Reset",
    meta_en: "Systemic Restorative Reconciliation and Cognitive Reset",
    lexicon_modern_notes: "इजতাবাহু (ٱجْتَبَٰهُ - তাকে বাছাই করলেন, মর্যাদা দিলেন)। ফাতাবা আলাইহি (فَتَابَ عَلَيْهِ - তার প্রতি কৃপাদৃষ্টি দিলেন, তাওবা কবুল করলেন)।"
  },
  123: {
    modern_translation_bn: "তিনি নির্দেশ দিলেন: ‘তোমরা উভয়ে সম্মিলিতভাবে এই স্বর্গীয় স্তর থেকে পৃথিবীতে অবতরণ করো—তোমরা পরস্পরের প্রতিদ্বন্দী ও বৈরী হবে (ٱهْبِطَا مِنْهَا جَمِيعًۭا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّۭ); অতঃপর যদি আমার পক্ষ থেকে তোমাদের কাছে কোনো হেদায়াত ও নির্দেশক জীবনবিধান আসে, তখন যে আমার সেই বিধান অনুসরণ করবে, সে কখনো পথভ্রষ্ট হবে না এবং কোনো দুর্দশাগ্রস্ত কষ্টে নিপতিত হবে না (فَمَنِ ٱتَّبَعَ هُدَاىَ فَلَا يَضِلُّ وَلَا يَشْقَىٰ)’!",
    modern_translation_en: "He commanded: 'Descend from this realm collectively, all of you—with inherent divergence and conflict among your ranks (ٱهْبِطَا مِنْهَا جَمِيعًۭا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّۭ); and whenever there comes to you divine guidance from Me, then whoever follows My structured guidance will neither stray into intellectual error nor collapse into miserable ruin (فَمَنِ ٱتَّبَعَ هُدَاىَ فَلَا يَضِلُّ وَلَا يَشْقَىٰ)!'",
    core_meaning_bn: "মানব প্রজাতির পার্থিব স্তরে অবতরণ এবং ঐশী হেদায়েত অনুসরণের মাধ্যমে পথভ্রষ্টতা ও দুর্ভোগ থেকে মুক্তির বিধান।",
    core_meaning_en: "Terrestrial biological transition: entering socio-evolutionary trial, where adherence to divine cognitive architecture guarantees immunity against intellectual degradation and existential agony.",
    meta_bn: "Terrestrial Biological Transition and Heuristic Immunity",
    meta_en: "Terrestrial Biological Transition and Heuristic Immunity",
    lexicon_modern_notes: "ইহবিতা (ٱهْبِطَا - তোমরা নিচে নেমে যাও/অবতরণ করো)। লা ইয়াদ্বিল্লু (فَلَا يَضِلُّ - বিভ্রান্ত হবে না)। লা ইয়াশকুয়া (وَلَا يَشْقَىٰ - দুর্ভাগা বা কষ্টে পতিত হবে না)।"
  },
  124: {
    modern_translation_bn: "আর যে ব্যক্তি আমার স্মারক মহাসত্য ও উপদেশমালা থেকে মুখ ফিরিয়ে নেবে (وَمَنْ أَعْرَضَ عَن ذِكْرِى), নিশ্চয়ই তার জন্য নির্ধারিত হবে এক অত্যন্ত সংকীর্ণ ও মানসিক চাপে ন্যুব্জ জীবন (فَإِنَّ لَهُۥ مَعِيشَةًۭ ضَنكًا); আর পুনরুত্থানের মহাদিবসে আমি তাকে অন্ধ ও অন্তর্দৃষ্টিহীন অবস্থায় পুনরুত্থিত করব (وَنَحْشُرُهُۥ يَوْمَ ٱلْقِيَٰمَةِ أَعْمَىٰ)!",
    modern_translation_en: "And whoever turns away from My cognitive Remembrance and structured Revelation (وَمَنْ أَعْرَضَ عَن ذِكْرِى), for him indeed shall be an existence of acute existential constriction and distress (فَإِنَّ لَهُۥ مَعِيشَةًۭ ضَنكًا); and We shall assemble him on the Day of Resurrection blind to all reality (وَنَحْشُرُهُۥ يَوْمَ ٱلْقِيَٰمَةِ أَعْمَىٰ)!",
    core_meaning_bn: "ঐশী দিকনির্দেশনা অস্বীকারের পরিণতি: পার্থিব জীবনে তীব্র আত্মিক সংকট ও সংকীর্ণতা এবং আখেরাতে অন্ধত্ব।",
    core_meaning_en: "Psychological constriction and sensory atrophy: turning away from Divine truth induces chronic existential anguish (Ma'ishatan Dhanka) and complete epistemological blindness upon resurrection.",
    meta_bn: "Existential Constriction and Epistemological Atrophy",
    meta_en: "Existential Constriction and Epistemological Atrophy",
    lexicon_modern_notes: "মাঈশাতান দ্বাঙ্কা (مَعِيشَةًۭ ضَنكًا - সংকীর্ণ, অতৃপ্ত ও চরম মানসিক পীড়াদায়ক জীবনযাত্রা)। আ'মা (أَعْمَىٰ - অন্ধ, দৃষ্টিহীন বা বিভ্রান্ত)।"
  },
  125: {
    modern_translation_bn: "সে বিলাপ করে বলবে: ‘হে আমার প্রতিপালক! কেন আপনি আমাকে অন্ধ অবস্থায় পুনরুত্থিত করলেন, অথচ আমি তো পূর্বে পার্থিব জীবনে পূর্ণ দৃষ্টিসম্পন্ন ও পর্যবেক্ষক ছিলাম (قَالَ رَبِّ لِمَ حَشَرْتَنِىٓ أَعْمَىٰ وَقَدْ كُنتُ بَصِيرًا)?’",
    modern_translation_en: "He will cry in dismay: 'My Sustaining Lord, why have You resurrected me blind, while I was previously endowed with functioning sight and acute perception (قَالَ رَبِّ لِمَ حَشَرْتَنِىٓ أَعْمَىٰ وَقَدْ كُنتُ بَصِيرًا)?'",
    core_meaning_bn: "পুনরুত্থানের দিনে নিজের শারীরিক ও আত্মিক অন্ধত্ব দেখে অপরাধীর বিস্মিত আর্তনাদ।",
    core_meaning_en: "Sensory deprivation shock: the resurrected denier protests the catastrophic loss of sensory cognition after taking earthly perception for granted.",
    meta_bn: "Post-Resurrection Sensory Deprivation Shock",
    meta_en: "Post-Resurrection Sensory Deprivation Shock",
    lexicon_modern_notes: "কুন্তু বাসীরা (كُنتُ بَصِيرًا - আমি তো চক্ষুষ্মান বা পর্যবেক্ষণক্ষম ছিলাম)।"
  },
  127: {
    modern_translation_bn: "আর এভাবেই আমি প্রতিফল প্রদান করি তাকে, যে সত্যের ভারসাম্য লঙ্ঘন করে অপচয় করেছে এবং তার প্রতিপালকের মহাজাগতিক নিদর্শনসমূহে ঈমান আনেনি (وَكَذَٰلِكَ نَجْزِى مَنْ أَسْرَفَ وَلَمْ يُؤْمِنۢ بِـَٔايَٰتِ رَبِّهِۦ); আর পরকালের শাস্তি ও দণ্ড নিশ্চয়ই বহুগুণে তীব্র এবং সর্বাপেক্ষা স্থায়ী (وَلَعَذَابُ ٱلْـَٔاخِرَةِ أَشَدُّ وَأَبْقَىٰٓ)!",
    modern_translation_en: "And thus do We requite whoever exceeds thermodynamic and moral limits and refuses to accept the cosmological signs of his Sustainer (وَكَذَٰلِكَ نَجْزِى مَنْ أَسْرَفَ وَلَمْ يُؤْمِنۢ بِـَٔايَٰتِ رَبِّهِۦ); and the reckoning of the Hereafter is far more severe and enduring (وَلَعَذَابُ ٱلْـَٔاخِرَةِ أَشَدُّ وَأَبْقَىٰٓ)!",
    core_meaning_bn: "সীমালঙ্ঘন ও প্রাকৃতিক নিদর্শন অবজ্ঞাকারীদের জন্য পরকালীন তীব্র ও চিরস্থায়ী শাস্তির অলঙ্ঘনীয় বিধান।",
    core_meaning_en: "Universal equilibrium enforcement: retribution for transgression (Israf) and systemic denial is mathematically severe and eternally enduring.",
    meta_bn: "Systemic Recompense for Transgression and Denial",
    meta_en: "Systemic Recompense for Transgression and Denial",
    lexicon_modern_notes: "আসরাফা (أَسْرَفَ - সীমা লঙ্ঘন করল, অপচয় বা ভারসাম্য বিনষ্ট করল)। আশ্বাদ্দু ওয়া আবক্বা (أَشَدُّ وَأَبْقَىٰٓ - অধিকতর তীব্র ও অত্যন্ত দীর্ঘস্থায়ী)।"
  },
  128: {
    modern_translation_bn: "এ সত্য কি তাদের চিন্তাশক্তিকে পথ দেখায়নি যে, তাদের পূর্বে আমি কত মানবসভ্যতাকে বিলুপ্ত করে দিয়েছি, যাদের বাসস্থানের ধ্বংসাবশেষের মধ্য দিয়ে আজ এরা চলাচল করে (أَفَلَمْ يَهْدِ لَهُمْ كَمْ أَهْلَكْنَا قَبْلَهُم مِّنَ ٱلْقُرُونِ يَمْشُونَ فِى مَسَٰكِنِهِمْ) নিশ্চয়ই এর মধ্যে গভীর অন্তর্দৃষ্টিসম্পন্ন চিন্তাশীলদের জন্য সুস্পষ্ট নিদর্শন রয়েছে (إِنَّ فِى ذَٰلِكَ لَـَٔايَٰتٍۢ لِّأُو۟لِى ٱلنُّهَىٰ)!",
    modern_translation_en: "Has it not served as a cognitive guidance for them to reflect on how many extinct civilizations We annihilated before them, among whose ruined dwellings they now traverse (أَفَلَمْ يَهْدِ لَهُمْ كَمْ أَهْلَكْنَا قَبْلَهُم مِّنَ ٱلْقُرُونِ يَمْشُونَ فِى مَسَٰكِنِهِمْ)? Indeed, in those archaeological traces are undeniable signposts for individuals of penetrating intellect (إِنَّ فِى ذَٰلِكَ لَـَٔايَٰتٍۢ لِّأُو۟لِى ٱلنُّهَىٰ)!",
    core_meaning_bn: "পূর্ববর্তী বিলুপ্ত সভ্যতার প্রত্নতাত্ত্বিক ধ্বংসাবশেষ পর্যবেক্ষণ করে বুদ্ধিমানদের শিক্ষা গ্রহণের আহবান।",
    core_meaning_en: "Archaeological epistemology: ancient ruined settlements serve as empirical historical evidence for minds capable of rational analysis (Ulin-Nuha).",
    meta_bn: "Archaeological Epistemology and Civilizational Collapse",
    meta_en: "Archaeological Epistemology and Civilizational Collapse",
    lexicon_modern_notes: "আল-কুরূন (ٱلْقُرُونِ - যুগ, প্রজন্ম বা সভ্যতা)। উলিন-নুহা (لِّأُو۟لِى ٱلنُّهَىٰ - বিবেকবান, চিন্তাশীল ও প্রজ্ঞাবান ব্যক্তিবর্গ)।"
  },
  129: {
    modern_translation_bn: "আর যদি তোমার প্রতিপালকের পক্ষ থেকে পূর্ব-নির্ধারিত বিধান এবং একটি সুনির্দিষ্ট মেয়াদ নির্ধারিত না থাকত (وَلَوْلَا كَلِمَةٌۭ سَبَقَتْ مِن رَّبِّكَ لَكَانَ لِزَامًۭا وَأَجَلٌۭ مُّسَمًّى), তবে তাৎক্ষণিক ধ্বংস অনিবার্যভাবেই তাদের গ্রাস করত!",
    modern_translation_en: "And were it not for a foundational principle that preceded from your Sustaining Lord and an explicitly designated temporal deadline (وَلَوْلَا كَلِمَةٌۭ سَبَقَتْ مِن رَّبِّكَ لَكَانَ لِزَامًۭا وَأَجَلٌۭ مُّسَمًّى), immediate annihilation would have been unavoidable!",
    core_meaning_bn: "ঐশী মূলনীতি ও নির্ধারিত কালসীমার কারণে পাপীদের তাৎক্ষণিক ধ্বংস না হয়ে অবকাশ প্রদান।",
    core_meaning_en: "Cosmic grace and determinism: predetermined temporal moratorium (Ajalun Musamma) prevents immediate cataclysmic retribution, allowing systemic free will to unfold.",
    meta_bn: "Cosmic Grace and Predetermined Temporal Moratorium",
    meta_en: "Cosmic Grace and Predetermined Temporal Moratorium",
    lexicon_modern_notes: "কালিমাতুন সাবাক্বাত (كَلِمَةٌۭ سَبَقَتْ - পূর্ব-নির্ধারিত সিদ্ধান্ত বা বিধান)। লিজামা (لِزَامًا - অনিবার্য বা অমোঘ ধ্বংস)। আজালুম মুসাম্মা (وَأَجَلٌۭ مُّسَمًّى - নির্দিষ্ট নির্ধারিত সময়সীমা)।"
  },
  130: {
    modern_translation_bn: "অতএব তারা যেসব অযৌক্তিক দাবি তোলে তাতে তুমি ধৈর্য ধারণ করো (فَٱصْبِرْ عَلَىٰ مَا يَقُولُونَ), আর সূর্যোদয়ের পূর্বে ও সূর্যাস্তের পূর্বে তোমার প্রতিপালকের মহিমা ও প্রশংসাসূচক জিকির কর (وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ ٱلشَّمْسِ وَقَبْلَ غُرُوبِهَا); এবং রজনীর নিস্তব্ধ প্রহরে ও দিবসের প্রান্তসীমায় তাঁর পবিত্রতা মহিমান্বিত করো, যাতে তোমার মন সন্তুষ্টি ও প্রশান্তিতে পূর্ণ হতে পারে (وَمِنْ ءَانَآىِٕ ٱلَّيْلِ فَسَبِّحْ وَأَطْرَافَ ٱلنَّهَارِ لَعَلَّكَ تَرْضَىٰ)!",
    modern_translation_en: "So maintain steadfast patience over what they assert (فَٱصْبِرْ عَلَىٰ مَا يَقُولُونَ), and celebrate the limitless perfection and praise of your Sustaining Lord before the rising of the sun and before its setting (وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ ٱلشَّمْسِ وَقَبْلَ غُرُوبِهَا); and glorify Him during cycles of the night and at the diurnal peripheries, that you may attain deep contentment and psychological serenity (وَمِنْ ءَانَآىِٕ ٱلَّيْلِ فَسَبِّحْ وَأَطْرَافَ ٱلنَّهَارِ لَعَلَّكَ تَرْضَىٰ)!",
    core_meaning_bn: "সূর্যের উদয়-অস্ত ও দিবারাত্রির পরিবর্তনের সাথে ছন্দ মিলিয়ে সার্বক্ষণিক তাসবীহ ও আত্মিক প্রশান্তি অর্জন।",
    core_meaning_en: "Circadian bio-spiritual synchronization: glorifying the Creator aligned with solar cycles to calibrate neurological serenity and emotional equilibrium.",
    meta_bn: "Circadian Bio-Spiritual Synchronization and Serenity",
    meta_en: "Circadian Bio-Spiritual Synchronization and Serenity",
    lexicon_modern_notes: "সাব্বিহ বিহামদি রাব্বিকা (سَبِّحْ بِحَمْدِ رَبِّكَ - তোমার রবের প্রশংসাসহ পবিত্রতা ঘোষণা করো)। আনায়িল লাইল (ءَانَآىِٕ ٱلَّيْلِ - রাতের বিভিন্ন প্রহর)। আতরাফান নাহার (أَطْرَافَ ٱلنَّهَارِ - দিনের প্রান্তসমূহ/সকাল-সন্ধ্যা)।"
  },
  131: {
    modern_translation_bn: "আর আমি তাদের বিভিন্ন গোষ্ঠীকে পার্থিব পরীক্ষার জন্য চোখ ধাঁধানো যে ক্ষণস্থায়ী জাঁকজমক ও ভোগসামগ্রী দিয়েছি, তুমি কখনো সেদিকে লোলুপ দৃষ্টি নিক্ষেপ করো না (وَلَا تَمُدَّنَّ عَيْنَيْكَ إِلَىٰ مَا مَتَّعْنَا بِهِۦٓ أَزْوَٰجًۭا مِّنْهُمْ زَهْرَةَ ٱلْحَيَوٰةِ ٱلدُّنْيَا لِنَفْتِنَهُمْ فِيهِ); তোমার প্রতিপালকের প্রদত্ত আধ্যাত্মিক ও স্থায়ী জীবিকা বহুগুণে উৎকৃষ্ট এবং চিরস্থায়ী (وَرِزْقُ رَبِّكَ خَيْرٌۭ وَأَبْقَىٰ)!",
    modern_translation_en: "And never strain your gaze covetously toward the ephemeral splendor of this worldly life that We have granted various classes among them merely as a trial (وَلَا تَمُدَّنَّ عَيْنَيْكَ إِلَىٰ مَا مَتَّعْنَا بِهِۦٓ أَزْوَٰجًۭا مِّنْهُمْ زَهْرَةَ ٱلْحَيَوٰةِ ٱلدُّنْيَا لِنَفْتِنَهُمْ فِيهِ); for the sustained spiritual and eternal provision of your Lord is vastly superior and permanently enduring (وَرِزْقُ رَبِّكَ خَيْرٌۭ وَأَبْقَىٰ)!",
    core_meaning_bn: "পার্থিব ক্ষণস্থায়ী ভোগের মোহমুক্ত থাকা এবং আল্লাহর চিরন্তন রিজিক ও অনুগ্রহের শ্রেষ্ঠত্ব উপলব্ধি।",
    core_meaning_en: "Detachment from ephemeral material illusions: worldly opulence is merely an experimental trial variable (Fitnah), whereas divine spiritual provision is transcendent and enduring.",
    meta_bn: "Material Decoupling and Enduring Transcendence",
    meta_en: "Material Decoupling and Enduring Transcendence",
    lexicon_modern_notes: "যাহরাতাল হায়াতিদ দুনিয়া (زَهْرَةَ ٱلْحَيَوٰةِ ٱلدُّنْيَا - পার্থিব জীবনের ক্ষণস্থায়ী ফুল/চটকদার চাকচিক্য)। লিনাফতিনাহুম ফীহি (لِنَفْتِنَهُمْ فِيهِ - যেন এর মাধ্যমে তাদের পরীক্ষা করতে পারি)।"
  },
  132: {
    modern_translation_bn: "আর তোমার পরিবার ও সমাজকে সালাত ও সংযোগ প্রতিষ্ঠার নির্দেশ দাও এবং নিজে তাতে অবিচল দৃঢ়তা রক্ষা করো (وَأْمُرْ أَهْلَكَ بِٱلصَّلَوٰةِ وَٱصْطَبِرْ عَلَيْهَا); আমি তোমার কাছে কোনো বস্তুগত রিযক চাই না, বরং আমিই তোমাকে সার্বিক রিযক ও পুষ্টি দান করি (لَا نَسْـَٔلُكَ رِزْقًۭا نَّحْنُ نَرْزُقُكَ); আর চূড়ান্ত কল্যাণকর ও মহিমান্বিত পরিণাম তো একমাত্র তাকওয়া ও সংযমশীলদের জন্যই সংরক্ষিত (وَٱلْعَٰقِبَةُ لِلتَّقْوَىٰ)!",
    modern_translation_en: "And enjoin regular communion and prayer upon your household and remain constant in enduring steadfastness therein (وَأْمُرْ أَهْلَكَ بِٱلصَّلَوٰةِ وَٱصْطَبِرْ عَلَيْهَا); We demand no material provision from you—rather, We are the ultimate Sustainer providing for you (لَا نَسْـَٔلُكَ رِزْقًۭا نَّحْنُ نَرْزُقُكَ); and the supreme ultimate outcome is designated solely for mindful righteousness (وَٱلْعَٰقِبَةُ لِلتَّقْوَىٰ)!",
    core_meaning_bn: "সালাতে পরিবারকে উদ্বুদ্ধকরণ, আল্লাহর রিজিকদাতা হওয়ার অকাট্য সত্য এবং তাকওয়ার চূড়ান্ত বিজয়।",
    core_meaning_en: "Socio-spiritual institutionalization: regular prayer anchors domestic coherence; God is the self-sufficient Sustainer, and ultimate success belongs to disciplined consciousness (Taqwa).",
    meta_bn: "Socio-Spiritual Anchoring and Energetic Self-Sufficiency",
    meta_en: "Socio-Spiritual Anchoring and Energetic Self-Sufficiency",
    lexicon_modern_notes: "ওয়াসত্বাবির আলাইহা (وَٱصْطَبِرْ عَلَيْهَا - এবং তার উপর চরম অধ্যবসায়ের সাথে অটল থাকো)। আল-‘আক্বিবাহ লিত-তাক্বওয়া (وَٱلْعَٰقِبَةُ لِلتَّقْوَىٰ - শুভ পরিণাম খোদাভীতি ও সুনীতির জন্য)।"
  },
  133: {
    modern_translation_bn: "আর তারা বলে: ‘সে তার প্রতিপালকের পক্ষ থেকে আমাদের কাছে কোনো প্রত্যক্ষ অলৌকিক প্রমাণ নিয়ে আসে না কেন (وَقَالُوا۟ لَوْلَا يَأْتِينَا بِـَٔايَةٍۢ مِّن رَّبِّهِۦٓ)?’ তাদের কাছে কি পূর্ববর্তী সহিফাসমূহ ও ঐশী গ্রন্থসমূহের যাবতীয় মৌলিক তথ্যের সুস্পষ্ট বিশদ প্রমাণ আসেনি (أَوَلَمْ تَأْتِهِم بَيِّنَةُ مَا فِى ٱلصُّحُفِ ٱلْأُولَىٰ)!",
    modern_translation_en: "And they say: 'Why does he not produce for us a miraculous sign from his Sustaining Lord (وَقَالُوا۟ لَوْلَا يَأْتِينَا بِـَٔايَةٍۢ مِّن رَّبِّهِۦٓ)?' Has there not already arrived unto them the lucid validation of all truth recorded in the earliest celestial scriptures (أَوَلَمْ تَأْتِهِم بَيِّنَةُ مَا فِى ٱلصُّحُفِ ٱلْأُولَىٰ)!",
    core_meaning_bn: "অযৌক্তিক কুসংস্কারমূলক নিদর্শন প্রার্থনার জবাবে পূর্ববর্তী ঐশী জ্ঞানের ধারাবাহিক সত্যায়ন উপস্থাপনা।",
    core_meaning_en: "Epistemic historical continuity: the Quran validates and substantiates previous revelatory corpuses, rendering sensational demands for ocular miracles intellectually obsolete.",
    meta_bn: "Epistemic Historical Continuity and Proof of Revelation",
    meta_en: "Epistemic Historical Continuity and Proof of Revelation",
    lexicon_modern_notes: "বায়্যিনাতু মা ফিস সুহুফিল ঊলা (بَيِّنَةُ مَا فِى ٱلصُّحُفِ ٱلْأُولَىٰ - আদি ঐশী গ্রন্থাবলিতে থাকা তথ্যাদির স্পষ্ট দলিল ও বিবরণ)।"
  },
  134: {
    modern_translation_bn: "আর যদি আমি এই রাসুলের আগমনের পূর্বেই তাদেরকে মহাজাগতিক বিপর্যয় বা শাস্তিতে ধ্বংস করে দিতাম, তবে তারা অবশ্যই বলত: ‘হে আমাদের প্রতিপালক! আপনি কেন আমাদের কাছে কোনো পথপ্রদর্শক রাসুল প্রেরণ করলেন না, যাতে অপমানিত ও লাঞ্ছিত হওয়ার পূর্বেই আমরা আপনার নির্দেশিত নিদর্শন ও বিধানসমূহ মেনে চলতে পারতাম (رَبَّنَا لَوْلَآ أَرْسَلْتَ إِلَيْنَا رَسُولًۭا فَنَتَّبِعَ ءَايَٰتِكَ مِن قَبْلِ أَن نَّذِلَّ وَنَخْزَىٰ)?’",
    modern_translation_en: "And had We obliterated them with a catastrophic judgment prior to his mission, they would have protested: 'Our Sustaining Lord, why did You not dispatch a messenger to us so that we might have adhered to Your revelations before we were humiliated and disgraced (رَبَّنَا لَوْلَآ أَرْسَلْتَ إِلَيْنَا رَسُولًۭا فَنَتَّبِعَ ءَايَٰتِكَ مِن قَبْلِ أَن نَّذِلَّ وَنَخْزَىٰ)?'",
    core_meaning_bn: "শাস্তি প্রয়োগের পূর্বে বার্তা প্রেরণের ন্যায়সংগত নীতি: যাতে মানুষের অজ্ঞতার কোনো অজুহাত অবশিষ্ট না থাকে।",
    core_meaning_en: "Universal jurisprudence principle of prior warning: dispatching divine messengers establishes inescapable accountability before systemic consequences take effect.",
    meta_bn: "Jurisprudential Accountability and Prior Warning",
    meta_en: "Jurisprudential Accountability and Prior Warning",
    lexicon_modern_notes: "মিন কাবলি আন নাযিল্লা ওয়া নাখযা (مِن قَبْلِ أَن نَّذِلَّ وَنَخْزَىٰ - আমরা লাঞ্ছিত ও অপদস্থ হওয়ার পূর্বে)।"
  },
  135: {
    modern_translation_bn: "তুমি বলো: ‘প্রত্যেকেই স্ব-স্ব পরিণতির অপেক্ষায় পর্যবেক্ষণ করছে, অতএব তোমরাও অপেক্ষা করো (قُلْ كُلٌّۭ مُّتَرَبِّصٌۭ فَتَرَبَّصُوا۟); অচিরেই তোমরা চূড়ান্তভাবে জানতে পারবে যে কারা ভারসাম্যপূর্ণ ও অবিচল সরল পথের যাত্রী এবং কারা প্রকৃত সত্যের দিকনির্দেশনা প্রাপ্ত (فَسَتَعْلَمُونَ مَنْ أَصْحَٰبُ ٱلصِّرَٰطِ ٱلسَّوِىِّ وَمَنِ ٱهْتَدَىٰ)!’",
    modern_translation_en: "Proclaim: 'Each observer is waiting in suspense, so continue to wait (قُلْ كُلٌّۭ مُّتَرَبِّصٌۭ فَتَرَبَّصُوا۟); for soon you will definitively recognize who are the adherents of the balanced, level trajectory and who are truly guided to ultimate reality (فَسَتَعْلَمُونَ مَنْ أَصْحَٰبُ ٱلصِّرَٰطِ ٱلسَّوِىِّ وَمَنِ ٱهْتَدَىٰ)!'",
    core_meaning_bn: "ঐতিহাসিক পরিণতির জন্য নিরপেক্ষ পর্যবেক্ষণ এবং ভারসাম্যপূর্ণ সরল পথের চূড়ান্ত বিজয়।",
    core_meaning_en: "Empirical historical vindication: patient observance will inexorably demonstrate the superiority and ultimate triumph of the balanced, rectified trajectory (As-Sirat As-Sawiyy).",
    meta_bn: "Empirical Historical Vindication of the Balanced Trajectory",
    meta_en: "Empirical Historical Vindication of the Balanced Trajectory",
    lexicon_modern_notes: "কুল্লুম মুতারাব্বিস (كُلٌّۭ مُّتَرَبِّصٌۭ - সকলেই প্রতীক্ষারত)। আসহাবিস সিরাতিস সাবিয়্যি (أَصْحَٰبُ ٱلصِّرَٰطِ ٱلسَّوِىِّ - সোজা, সুষম ও ভারসাম্যপূর্ণ সরল পথের অনুসারী)।"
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
    ayah.metadata = ayah.metadata || {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 20 (Part 4).`);

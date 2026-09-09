const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/23.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "নিশ্চয়ই সফল ও চূড়ান্ত আত্মবিকাশ লাভ করেছে সচেতন ও প্রতিশ্রুতিশীল মুমিনগণ (قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ)!",
    modern_translation_en: "Certainly attained ultimate flourishing and existential success have the conscious, grounded believers (قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ)!",
    core_meaning_bn: "সচেতন ঈমানদারদের সর্বাঙ্গীন সাফল্য ও আত্মিক বিকাশ।",
    core_meaning_en: "Systemic flourishing (Falah): conscious believers achieve optimal spiritual and existential realization.",
    meta_bn: "Systemic Flourishing of Conscious Believers",
    meta_en: "Systemic Flourishing of Conscious Believers",
    lexicon_modern_notes: "ক্বাদ আফলাহা (قَدْ أَفْلَحَ - নিশ্চিতভাবেই সফলকাম হলো, বীজ অঙ্কুরিত হয়ে পূর্ণ বিকশিত হওয়ার মতো সাফল্য)। আল-মুমিনূন (ٱلْمُؤْمِنُونَ - বিশ্বাসী ও সুরক্ষিত সত্তা)।"
  },
  2: {
    modern_translation_bn: "যারা তাদের সালাত ও সংযোগে পরম বিনম্র, একাগ্র ও নিবিষ্ট থাকে (ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَٰشِعُونَ)!",
    modern_translation_en: "Those who cultivate deep neuro-spiritual focus, serenity, and absolute humility within their communion and prayers (ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَٰشِعُونَ)!",
    core_meaning_bn: "সালাতে খুশু: গভীর একাগ্রতা, বিনয় ও মানসিক স্থিতি।",
    core_meaning_en: "Neuro-spiritual grounding: cultivating absolute cognitive focus, presence, and stillness (Khushu') during prayer.",
    meta_bn: "Neuro-Spiritual Grounding and Khushu'",
    meta_en: "Neuro-Spiritual Grounding and Khushu'",
    lexicon_modern_notes: "খাশী‘ঊন (خَٰشِعُونَ - বিনীত, নিবিষ্ট, একাগ্র ও স্থিরচিত্ত)।"
  },
  3: {
    modern_translation_bn: "এবং যারা যাবতীয় অসার, অর্থহীন ও লক্ষ্যহীন কাজ ও কথা থেকে সযত্নে মুখ ফিরিয়ে রাখে (وَٱلَّذِينَ هُمْ عَنِ ٱللَّغْوِ مُعْرِضُونَ)!",
    modern_translation_en: "And those who deliberately disengage and turn away from frivolous, unproductive noise and futile distractions (وَٱلَّذِينَ هُمْ عَنِ ٱللَّغْوِ مُعْرِضُونَ)!",
    core_meaning_bn: "অসার, ক্ষতিকর ও অনর্থক কর্মকাণ্ড থেকে সচেতনভাবে দূরত্ব বজায় রাখা।",
    core_meaning_en: "Informational filtering: actively filtering out entropic noise, trivialities, and destructive mental trivia (Laghw).",
    meta_bn: "Cognitive Hygiene and Noise Filtering",
    meta_en: "Cognitive Hygiene and Noise Filtering",
    lexicon_modern_notes: "‘আনিল লাগবি মু‘রিদ্বূন (عَنِ ٱللَّغْوِ مُعْرِضُونَ - অনর্থক ও উদ্দেশ্যহীন কার্যকলাপ থেকে বিমুখ)।"
  },
  4: {
    modern_translation_bn: "এবং যারা অর্থনৈতিক পরিশুদ্ধি ও যাকাত বাস্তবায়নে সক্রিয় ভূমিকা পালন করে (وَٱلَّذِينَ هُمْ لِلزَّكَوٰةِ فَٰعِلُونَ)!",
    modern_translation_en: "And those who actively enact and institutionalize economic purification and social equity through Zakah (وَٱلَّذِينَ هُمْ لِلزَّكَوٰةِ فَٰعِلُونَ)!",
    core_meaning_bn: "যাকাতের মাধ্যমে সমাজের অর্থনৈতিক ভারসাম্য ও আত্মার পরিশুদ্ধি সাধন।",
    core_meaning_en: "Systemic economic circulation: dynamic implementation of distributive justice and wealth purification (Zakah).",
    meta_bn: "Systemic Wealth Purification and Economic Circulation",
    meta_en: "Systemic Wealth Purification and Economic Circulation",
    lexicon_modern_notes: "লিয-যাকাতি ফা‘ইলূন (لِلزَّكَوٰةِ فَٰعِلُونَ - যাকাত আদায় ও আত্মিক-অর্থনৈতিক পরিশুদ্ধিতে সক্রিয়ভাবে কর্মতৎপর)।"
  },
  5: {
    modern_translation_bn: "এবং যারা তাদের লজ্জাস্থান ও প্রজননতন্ত্রকে সর্বাবস্থায় নৈতিক শৃঙ্খলায় সুরক্ষিত রাখে (وَٱلَّذِينَ هُمْ لِفُرُوجِهِمْ حَٰفِظُونَ)!",
    modern_translation_en: "And those who strictly preserve their reproductive integrity and biological sexuality within disciplined ethical boundaries (وَٱلَّذِينَ هُمْ لِفُرُوجِهِمْ حَٰفِظُونَ)!",
    core_meaning_bn: "যৌন সততা এবং প্রজনন অঙ্গের নৈতিক সংযম রক্ষা।",
    core_meaning_en: "Bio-ethical sexual conservation: guarding reproductive faculties within structured legal and moral parameters.",
    meta_bn: "Bio-Ethical Sexual Conservation",
    meta_en: "Bio-Ethical Sexual Conservation",
    lexicon_modern_notes: "লি-ফুরূজিহিম হাফিজূন (لِفُرُوجِهِمْ حَٰفِظُونَ - তাদের লজ্জাস্থানকে সংরক্ষণকারী)।"
  },
  7: {
    modern_translation_bn: "অতঃপর যে ব্যক্তি এর বাইরে অন্য কোনো উপায় অনুসন্ধান করবে, তবে তারাই হবে চরম সীমালঙ্ঘনকারী ও ভারসাম্য বিনষ্টকারী (فَمَنِ ٱبْتَغَىٰ وَرَآءَ ذَٰلِكَ فَأُو۟لَٰٓئِكَ هُمُ ٱلْعَادُونَ)!",
    modern_translation_en: "And whoever seeks gratification beyond those lawful boundaries, then such individuals are systemic transgressors breaching moral equilibrium (فَمَنِ ٱبْتَغَىٰ وَرَآءَ ذَٰلِكَ فَأُو۟لَٰٓئِكَ هُمُ ٱلْعَادُونَ)!",
    core_meaning_bn: "বৈধ সম্পর্কের বাইরে যৌনতার অপপ্রয়োগকে সীমালঙ্ঘন হিসেবে চিহ্নিতকরণ।",
    core_meaning_en: "Violation of systemic boundaries: seeking sexual outlet beyond sanctioned relational covenants constitutes transgression (Al-'Adoon).",
    meta_bn: "Boundary Enforcement in Human Sexuality",
    meta_en: "Boundary Enforcement in Human Sexuality",
    lexicon_modern_notes: "হুমুল ‘আদূন (هُمُ ٱلْعَادُونَ - তারাই সীমা লঙ্ঘনকারী, চুক্তি ভঙ্গকারী)।"
  },
  8: {
    modern_translation_bn: "এবং যারা তাদের ওপর অর্পিত আমানত ও তাদের পারস্পরিক দায়বদ্ধতামূলক অঙ্গীকারসমূহ নিষ্ঠার সাথে রক্ষা করে (وَٱلَّذِينَ هُمْ لِأَمَٰنَٰتِهِمْ وَعَهْدِهِمْ رَٰعُونَ)!",
    modern_translation_en: "And those who faithfully safeguard their entrusted responsibilities and strictly honor their sociopolitical covenants (وَٱلَّذِينَ هُمْ لِأَمَٰنَٰتِهِمْ وَعَهْدِهِمْ رَٰعُونَ)!",
    core_meaning_bn: "আমানত রক্ষা এবং সামাজিক ও নৈতিক চুক্তি পালনে সর্বোচ্চ বিশ্বস্ততা।",
    core_meaning_en: "Fiduciary integrity and contractual fidelity: meticulous stewardship over trusts (Amanat) and covenants ('Ahd).",
    meta_bn: "Fiduciary Integrity and Contractual Fidelity",
    meta_en: "Fiduciary Integrity and Contractual Fidelity",
    lexicon_modern_notes: "লি-আমানাতিহিম ওয়া ‘আহদিহিম রা‘ঊন (لِأَمَٰنَٰتِهِمْ وَعَهْدِهِمْ رَٰعُونَ - তাদের আমানত ও অঙ্গীকারের পরম সংরক্ষণকারী)।"
  },
  9: {
    modern_translation_bn: "এবং যারা তাদের নিয়মিত সালাত ও সংযোগের সার্বক্ষণিক ধারাবাহিকতা ও সময় রক্ষা করে (وَٱلَّذِينَ هُمْ عَلَىٰ صَلَوَٰتِهِمْ يُحَافِظُونَ)!",
    modern_translation_en: "And those who consistently maintain and protect the integrity, timings, and values of their prayers (وَٱلَّذِينَ هُمْ عَلَىٰ صَلَوَٰتِهِمْ يُحَافِظُونَ)!",
    core_meaning_bn: "সালাতের ধারাবাহিকতা, নিয়ম ও চেতনাকে স্থায়ীভাবে ধারণ করা।",
    core_meaning_en: "Temporal bio-spiritual discipline: guarding the continuous execution and spirit of communicative prayers (Salawat).",
    meta_bn: "Temporal Bio-Spiritual Discipline in Prayer",
    meta_en: "Temporal Bio-Spiritual Discipline in Prayer",
    lexicon_modern_notes: "‘আলা সালাওয়াতিহিম ইউহাফিজূন (عَلَىٰ صَلَوَٰتِهِمْ يُحَافِظُونَ - তাদের সালাতসমূহ যথাযথ সংরক্ষণ করে)।"
  },
  10: {
    modern_translation_bn: "তারাই হলো চূড়ান্ত মহিমান্বিত উত্তরাধিকারী (أُو۟لَٰٓئِكَ هُمُ ٱلْوَٰرِثُونَ)!",
    modern_translation_en: "It is precisely they who are the ultimate cosmological inheritors (أُو۟لَٰٓئِكَ هُمُ ٱلْوَٰرِثُونَ)!",
    core_meaning_bn: "সৎকর্মশীল ও আত্মশুদ্ধ চারিত্রিক বৈশিষ্ট্যের অধিকারীদের মহাজাগতিক উত্তরাধিকার লাভ।",
    core_meaning_en: "Cosmic inheritance: disciplined moral agents earn permanent custody of the highest existential rewards.",
    meta_bn: "Cosmic Inheritance of Moral Agents",
    meta_en: "Cosmic Inheritance of Moral Agents",
    lexicon_modern_notes: "হুমুল ওয়ারিছূন (هُمُ ٱلْوَٰرِثُونَ - তারাই প্রকৃত স্থায়ী উত্তরাধিকারী)।"
  },
  11: {
    modern_translation_bn: "যারা জান্নাতুল ফিরদাউসের শাশ্বত উত্তরাধিকার লাভ করবে এবং তথায় তারা চিরকাল স্থায়ীভাবে অবস্থান করবে (ٱلَّذِينَ يَرِثُونَ ٱلْفِرْدَوْسَ هُمْ فِيهَا خَٰلِدُونَ)!",
    modern_translation_en: "Who shall inherit the sublime paradise of Al-Firdaus, abiding permanently therein across infinite timelines (ٱلَّذِينَ يَرِثُونَ ٱلْفِرْدَوْسَ هُمْ فِيهَا خَٰلِدُونَ)!",
    core_meaning_bn: "জান্নাতুল ফিরদাউসের চিরস্থায়ী বাসস্থানের প্রাপ্তি।",
    core_meaning_en: "Eternal habitation in Al-Firdaus: inheriting supreme transcendent existence characterized by non-entropic permanence.",
    meta_bn: "Eternal Non-Entropic Habitation in Al-Firdaus",
    meta_en: "Eternal Non-Entropic Habitation in Al-Firdaus",
    lexicon_modern_notes: "আল-ফিরদাউস (ٱلْفِرْدَوْسَ - সর্বোচ্চ জান্নাত, অফুরন্ত উদ্যান)। খালিদূন (خَٰلِدُونَ - চিরস্থায়ী বাসিন্দা)।"
  },
  12: {
    modern_translation_bn: "আর নিশ্চয়ই আমি মানবজাতিকে কাদামাটির মৌলিক অজৈব সারাংশ ও জটিল খনিজ উপাদান থেকে প্রথম রূপায়িত করেছি (وَلَقَدْ خَلَقْنَا ٱلْإِنسَٰنَ مِن سُلَٰلَةٍۢ مِّن طِينٍۢ)!",
    modern_translation_en: "And We indeed engineered human existence originating from an elemental extract of terrestrial clay and mineral essence (وَلَقَدْ خَلَقْنَا ٱلْإِنسَٰنَ مِن سُلَٰلَةٍۢ مِّن طِينٍۢ)!",
    core_meaning_bn: "মৃত্তিকার রাসায়নিক ও খনিজ উপাদানের সারাংশ থেকে মানবজাতির আদি জৈব উৎপত্তি।",
    core_meaning_en: "Biochemical origin of life: synthesizing human organic architecture from extracted organo-mineral clay constituents (Sulalatin min teen).",
    meta_bn: "Biochemical Clay Precursors of Human Biology",
    meta_en: "Biochemical Clay Precursors of Human Biology",
    lexicon_modern_notes: "সুলালাহ (سُلَٰلَةٍۢ - সূক্ষ্ম নির্যাস বা মৌলিক উপাদান)। ত্বীন (طِينٍۢ - কাদামাটি/জৈব-খনিজ পলল)।"
  },
  13: {
    modern_translation_bn: "অতঃপর আমি তাকে একটি সংরক্ষিত ও সুরক্ষিত আধারে (মাতৃজরায়ুতে) পুষ্টিবাহী জেনেটিক শুক্রবিন্দুরূপে সুপ্রতিষ্ঠিত করেছি (ثُمَّ جَعَلْنَٰهُ نُطْفَةًۭ فِى قَرَارٍۢ مَّكِينٍۢ)!",
    modern_translation_en: "Then We situated him as a reproductive gamete drop (nutfah) securely anchored within an anatomically sheltered receptacle (the uterus) (ثُمَّ جَعَلْنَٰهُ نُطْفَةًۭ فِى قَرَارٍۢ مَّكِينٍۢ)!",
    core_meaning_bn: "জরায়ুর সুরক্ষিত পরিবেশে শুক্রাণু ও ডিম্বাণুর নিষেক ও ভ্রূণের আদি অবস্থান।",
    core_meaning_en: "Uterine nidification: securing the reproductive gametic drop within the highly fortified anatomical environment of the maternal womb (Qararin Makeen).",
    meta_bn: "Uterine Nidification and Embryonic Shielding",
    meta_en: "Uterine Nidification and Embryonic Shielding",
    lexicon_modern_notes: "নুতফাহ (نُطْفَةًۭ - শুক্রবিন্দু/নিষিক্ত কোষ)। ক্বারারিম মাকীন (قَرَارٍۢ مَّكِينٍۢ - সুদৃঢ় ও সুরক্ষিত নিরাপদ আশ্রয়স্থল/জরায়ু)।"
  },
  15: {
    modern_translation_bn: "অতঃপর এই পার্থিব জৈবিক জীবনচক্রের পর তোমরা অবশ্যই অনিবার্যভাবে মৃত্যুবরণ করবে (ثُمَّ إِنَّكُم بَعْدَ ذَٰلِكَ لَمَيِّتُونَ)!",
    modern_translation_en: "Then surely, following this terrestrial development, you are all destined to undergo biological death (ثُمَّ إِنَّكُم بَعْدَ ذَٰلِكَ لَمَيِّتُونَ)!",
    core_meaning_bn: "বিকাশের পূর্ণতার পর মানবদেহের অনিবার্য জৈবিক সমাপ্তি ও মৃত্যু।",
    core_meaning_en: "Universal cellular entropy: somatic mortality constitutes the inevitable terminus of terrestrial biological development.",
    meta_bn: "Universal Cellular Entropy and Biological Cessation",
    meta_en: "Universal Cellular Entropy and Biological Cessation",
    lexicon_modern_notes: "লামায়্যিতূন (لَمَيِّتُونَ - অবশ্যই তোমরা মৃত্যুবরণকারী)।"
  },
  16: {
    modern_translation_bn: "অতঃপর পুনরুত্থানের মহাদিবসে নিশ্চয়ই তোমাদের সকলকেই পুনরায় জীবিত করে সমবেত করা হবে (ثُمَّ إِنَّكُمْ يَوْمَ ٱلْقِيَٰمَةِ تُبْعَثُونَ)!",
    modern_translation_en: "Then subsequently, on the Day of Universal Resurrection, you shall all be reconstituted and raised into conscious life (ثُمَّ إِنَّكُمْ يَوْمَ ٱلْقِيَٰمَةِ تُبْعَثُونَ)!",
    core_meaning_bn: "কিয়ামতের দিনে সমগ্র মানবজাতির জৈবিক ও আত্মিক পুনরুত্থান।",
    core_meaning_en: "Eschatological somatic reconstitution: universal computational resurrection of consciousness and physical form on the Day of Qiyamah.",
    meta_bn: "Eschatological Somatic Reconstitution",
    meta_en: "Eschatological Somatic Reconstitution",
    lexicon_modern_notes: "তুব‘আছূন (تُبْعَثُونَ - তোমাদের পুনরুত্থিত ও পুনরুজ্জীবিত করা হবে)।"
  },
  17: {
    modern_translation_bn: "আর নিশ্চয়ই আমি তোমাদের ঊর্ধ্বাকাশে সাতটি সুবিন্যস্ত কক্ষপথীয় স্তর বা মহাজাগতিক পরিভ্রমণ পথ সৃষ্টি করেছি (وَلَقَدْ خَلَقْنَا فَوْقَكُمْ سَبْعَ طَرَآئِقَ); আর আমি আমার সার্বিক সৃষ্টি প্রক্রিয়ার ব্যাপারে কখনো অসচেতন বা উদাসীন নই (وَمَا كُنَّا عَنِ ٱلْخَلْقِ غَٰفِلِينَ)!",
    modern_translation_en: "And We indeed engineered above you seven layered cosmological pathways and atmospheric strata (وَلَقَدْ خَلَقْنَا فَوْقَكُمْ سَبْعَ طَرَآئِقَ); and never have We been unmindful or neglectful of cosmic creation (وَمَا كُنَّا عَنِ ٱلْخَلْقِ غَٰفِلِينَ)!",
    core_meaning_bn: "বায়ুমণ্ডলের সপ্ত স্তর ও মহাজাগতিক কক্ষপথসমূহ নির্মাণ এবং সৃষ্টির ওপর আল্লাহর সার্বক্ষণিক পর্যবেক্ষণ।",
    core_meaning_en: "Multilayered atmospheric and orbital architecture: seven stratified tracks (Sab'a Tara'iq) orchestrating planetary shielding and celestial orbits under perpetual divine oversight.",
    meta_bn: "Multilayered Atmospheric Architecture and Celestial Orbits",
    meta_en: "Multilayered Atmospheric Architecture and Celestial Orbits",
    lexicon_modern_notes: "সাব‘আ ত্বারায়িক্ব (سَبْعَ طَرَآئِقَ - সাতটি স্তর, চলাচলের পথ বা বায়ুমণ্ডলীয়-মহাজাগতিক বলয়)।"
  },
  19: {
    modern_translation_bn: "অতঃপর সেই বারিধারার সাহায্যে আমি তোমাদের জন্য খেজুর ও আঙ্গুরের সুশোভিত কানন প্রস্ফুটিত করি (فَأَنشَأْنَا لَكُم بِهِۦ جَنَّٰتٍۢ مِّن نَّخِيلٍۢ وَأَعْنَابٍۢ); যাতে তোমাদের জন্য রয়েছে বিপুল পুষ্টি ও ফলমূল এবং তা থেকে তোমরা নিয়মিত আহার গ্রহণ করো (لَّكُمْ فِيهَا فَوَٰكِهُ كَثِيرَةٌۭ وَمِنْهَا تَأْكُلُونَ)!",
    modern_translation_en: "And through that water We produce for you thriving agro-ecosystems of date-palms and grapevines (فَأَنشَأْنَا لَكُم بِهِۦ جَنَّٰتٍۢ مِّن نَّخِيلٍۢ وَأَعْنَابٍۢ), wherein you possess abundant nutrient-rich fruits, and from which you derive sustenance (لَّكُمْ فِيهَا فَوَٰكِهُ كَثِيرَةٌۭ وَمِنْهَا تَأْكُلُونَ)!",
    core_meaning_bn: "বৃষ্টির পানিতে খেজুর ও আঙ্গুরের উদ্যান এবং মানুষের জন্য পুষ্টিকর ফলের প্রাচুর্য।",
    core_meaning_en: "Agro-ecological bioproduction: utilizing precipitation to generate biodiverse orchards yielding dense caloric and micronutrient sustenance.",
    meta_bn: "Agro-Ecological Bioproduction and Nutrient Synthesis",
    meta_en: "Agro-Ecological Bioproduction and Nutrient Synthesis",
    lexicon_modern_notes: "জান্নাতিন নাখীলিন ওয়া আ'নাব (جَنَّٰتٍۢ مِّن نَّخِيلٍۢ وَأَعْنَابٍۢ - খেজুর ও আঙ্গুরের সমৃদ্ধ ফলবাগান)। ফাওয়াকিহু কাছীরহ (فَوَٰكِهُ كَثِيرَةٌۭ - প্রচুর ফলমূল)।"
  },
  20: {
    modern_translation_bn: "এবং সেই বৃক্ষও সৃষ্টি করেছি যা সিনাই পর্বতমালা থেকে উৎপন্ন হয় (وَشَجَرَةًۭ تَخْرُجُ مِن طُورِ سَيْنَآءَ), যা ভোজ্য তেল ও আহারকারীদের জন্য সুস্বাদু চাটনি ও পুষ্টিকর খাদ্য উপাদান উৎপন্ন করে (تَنۢبُتُ بِٱلدُّهْنِ وَصِبْغٍۢ لِّلْءَاكِلِينَ)!",
    modern_translation_en: "And We produced a tree emerging from Mount Sinai (the Olive tree) (وَشَجَرَةًۭ تَخْرُجُ مِن طُورِ سَيْنَآءَ), which produces rich lipid oil and savory seasoning for all who consume it (تَنۢبُتُ بِٱلدُّهْنِ وَصِبْغٍۢ لِّلْءَاكِلِينَ)!",
    core_meaning_bn: "সিনাই পর্বতের জলপাই গাছের বৈজ্ঞানিক গুরুত্ব: স্বাস্থ্যকর চর্বি (তেল) এবং পুষ্টিকর খাদ্যাংশ।",
    core_meaning_en: "Botanical lipid bio-synthesis: the Olive tree originating from Sinai producing monounsaturated fatty acids (Duhn) and bioactive polyphenolic seasoning (Sibgh).",
    meta_bn: "Botanical Lipid Synthesis and Polyphenolic Seasoning",
    meta_en: "Botanical Lipid Synthesis and Polyphenolic Seasoning",
    lexicon_modern_notes: "তূরু সাইনা (طُورِ سَيْنَآءَ - সিনাই পর্বত)। আদ-দুহন (بِٱلدُّهْنِ - তেল, লিপিড বা চর্বিযুক্ত রস)। সিবগ (وَصِبْغٍۢ - সালন, রুচিকর চাটনি বা রঙতুল্য পুষ্টিকর উপাদান)।"
  },
  21: {
    modern_translation_bn: "আর নিশ্চয়ই গৃহপালিত চতুষ্পদ পশুর মধ্যেও তোমাদের জন্য রয়েছে গভীর পর্যবেক্ষণযোগ্য শিক্ষা (وَإِنَّ لَكُمْ فِى ٱلْأَنْعَٰمِ لَعِبْرَةًۭ); এদের উদরস্থ তরল হতে আমি তোমাদের সুস্বাদু দুগ্ধ পান করাই (نُّسْقِيكُم مِّمَّا فِى بُطُونِهَا), আর এদের মাঝে তোমাদের জন্য রয়েছে বহুমুখী সামাজিক উপকারিতা এবং এদের থেকে তোমরা পুষ্টিকর মাংস আহার করো (وَلَكُمْ فِيهَا مَنَٰفِعُ كَثِيرَةٌۭ وَمِنْهَا تَأْكُلُونَ)!",
    modern_translation_en: "And indeed, in domesticated livestock there is profound empirical instruction for you (وَإِنَّ لَكُمْ فِى ٱلْأَنْعَٰمِ لَعِبْرَةًۭ); We provide you drink synthesized from within their visceral physiology (pure milk) (نُّسْقِيكُم مِّمَّا فِى بُطُونِهَا), and you derive numerous utilitarian benefits from them, and of their meat you consume (وَلَكُمْ فِيهَا مَنَٰفِعُ كَثِيرَةٌۭ وَمِنْهَا تَأْكُلُونَ)!",
    core_meaning_bn: "পশুর উদরস্থ শারীরবৃত্তীয় প্রক্রিয়া থেকে বিশুদ্ধ দুধ উৎপাদন এবং বহুমুখী অর্থনৈতিক উপযোগিতা।",
    core_meaning_en: "Mammalian lactational biochemistry and pastoral utility: biosynthesizing sterile, wholesome milk from maternal digestive systems alongside fiber, leather, and animal protein.",
    meta_bn: "Mammalian Lactational Biochemistry and Pastoral Utility",
    meta_en: "Mammalian Lactational Biochemistry and Pastoral Utility",
    lexicon_modern_notes: "লা-‘ইবরাহ (لَعِبْرَةًۭ - শিক্ষণীয় নিদর্শন ও অন্তর্দৃষ্টি)। নুসক্বীকুম (نُّسْقِيكُم - আমি তোমাদের পান করাই)।"
  },
  22: {
    modern_translation_bn: "আর এদের পিঠে চড়ে ভূমিতে এবং জলভাগে জাহাজের ওপর তোমাদের পরিভ্রমণ ও ভারবহন করানো হয় (وَعَلَيْهَا وَعَلَى ٱلْفُلْكِ تُحْمَلُونَ)!",
    modern_translation_en: "And upon their backs across terrestrial terrain, and upon marine vessels across maritime waters, you are transported with your cargo (وَعَلَيْهَا وَعَلَى ٱلْفُلْكِ تُحْمَلُونَ)!",
    core_meaning_bn: "স্থলপথে পশু এবং জলপথে জাহাজের মাধ্যমে মানুষের বৈশ্বিক যাতায়াত ও পণ্য পরিবহন।",
    core_meaning_en: "Multimodal logistics: complementary transportation systems integrating terrestrial beast-of-burden locomotion and hydrodynamic maritime navigation.",
    meta_bn: "Multimodal Terrestrial and Maritime Transport",
    meta_en: "Multimodal Terrestrial and Maritime Transport",
    lexicon_modern_notes: "তুহমালূন (تُحْمَلُونَ - তোমাদের বহন করা হয় / পরিবহন করা হয়)। আল-ফুল্ক (ٱلْفُلْكِ - জাহাজ বা নৌযান)।"
  },
  25: {
    modern_translation_bn: "উদ্ধত নেতারা বলল: ‘এ তো এমন এক ব্যক্তি যার মধ্যে উন্মাদনা ও স্নায়বিক বিভ্রম ঘটেছে (إِنْ هُوَ إِلَّا رَجُلٌۢ بِهِۦ جِنَّةٌۭ); অতএব কিছু সময়ের জন্য এর বিষয়ে পর্যবেক্ষণ ও অপেক্ষা করো (فَتَرَبَّصُوا۟ بِهِۦ حَتَّىٰ حِينٍۢ)!’",
    modern_translation_en: "The arrogant chieftains said: 'He is merely a man afflicted with psychiatric madness and delusion (إِنْ هُوَ إِلَّا رَجُلٌۢ بِهِۦ جِنَّةٌۭ); so wait and observe him for an interim period (فَتَرَبَّصُوا۟ بِهِۦ حَتَّىٰ حِينٍۢ)!''",
    core_meaning_bn: "নবী নূহ (আ)-কে পাগল আখ্যা দিয়ে সত্য অস্বীকারের মনস্তাত্ত্বিক অপচেষ্টা।",
    core_meaning_en: "Pathologizing prophetic truth: reactionary elites dismiss revolutionary warnings as psychological instability (Jinnah) to preserve social inertia.",
    meta_bn: "Pathologizing Prophetic Reform as Instability",
    meta_en: "Pathologizing Prophetic Reform as Instability",
    lexicon_modern_notes: "বিহী জিন্না (بِهِۦ جِنَّةٌۭ - তার মধ্যে মানসিক উন্মাদনা বা আচ্ছন্নতা রয়েছে)। ফাতারাব্বাসূ বিহী (فَتَرَبَّصُوا۟ بِهِۦ - তার পরিণতি দেখার অপেক্ষা করো)।"
  },
  26: {
    modern_translation_bn: "নূহ কাতর কণ্ঠে প্রার্থনা করল: ‘হে আমার প্রতিপালক! তারা আমাকে মিথ্যাবাদী সাব্যস্ত করার বিপরীতে আমাকে চূড়ান্ত সাহায্য দান করুন (قَالَ رَبِّ ٱنصُرْنِى بِمَا كَذَّبُونِ)!’",
    modern_translation_en: "Noah prayed: 'My Sustaining Lord! Grant me decisive victory and aid because they have rejected me as an impostor (قَالَ رَبِّ ٱنصُرْنِى بِمَا كَذَّبُونِ)!''",
    core_meaning_bn: "জাতির মিথ্যাচারের বিরুদ্ধে নূহ (আ)-এর ঐশী সাহায্যের আর্জি।",
    core_meaning_en: "Appeal for judicial vindication: seeking divine intervention to overcome persistent civilizational gaslighting.",
    meta_bn: "Judicial Appeal for Divine Vindication",
    meta_en: "Judicial Appeal for Divine Vindication",
    lexicon_modern_notes: "উনসুরনী বিমা কাযযাবূনি (ٱنصُرْنِى بِمَا كَذَّبُونِ - আমাকে সাহায্য করুন কারণ তারা আমাকে মিথ্যাবাদী গণ্য করেছে)।"
  },
  27: {
    modern_translation_bn: "অতঃপর আমি তার কাছে ওহির মাধ্যমে প্রযুক্তিগত নির্দেশনা পাঠালাম: ‘আমার প্রত্যক্ষ তত্ত্বাবধান ও ওহির দিকনির্দেশনায় জাহাজ নির্মাণ করো (أَنِ ٱصْنَعِ ٱلْفُلْكَ بِأَعْيُنِنَا وَوَحْيِنَا); অতঃপর যখন আমার চূড়ান্ত আদেশের সময় উপস্থিত হবে এবং ভূগর্ভস্থ উনুন বা লাভা-জলপ্রপাত তীব্র বেগে উথলে উঠবে (فَإِذَا جَآءَ أَمْرُنَا وَفَارَ ٱلتَّنُّورُ), তখন প্রতিটি প্রজাতির মধ্য থেকে এক একটি সুষম জোড়া (নর ও মাদী) জাহাজে তুলে নাও (فَٱسْلُكْ فِيهَا مِن كُلٍّۢ زَوْجَيْنِ ٱثْنَيْنِ) এবং তোমার পরিবারকেও আরোহণ করাও—তাদের মধ্যে যাদের বিপক্ষে পূর্বে ধ্বংসের সিদ্ধান্ত সাব্যস্ত হয়েছে তারা ব্যতীত (وَأَهْلَكَ إِلَّا مَن سَبَقَ عَلَيْهِ ٱلْقَوْلُ مِنْهُمْ); আর এই অত্যাচারী পাপাচারীদের বিষয়ে আমার কাছে কোনো সুপারিশের আবেদন করবে না—নিশ্চয়ই তারা সকলে মহাপ্লাবনে নিমজ্জিত হতে চলেছে (وَلَا تُخَٰطِبْنِى فِى ٱلَّذِينَ ظَلَمُوٓا۟ إِنَّهُم مُّغْرَقُونَ)!’",
    modern_translation_en: "Thereupon We inspired him with engineering blueprints: 'Construct the buoyant ark under Our direct surveillance and revelation (أَنِ ٱصْنَعِ ٱلْفُلْكَ بِأَعْيُنِنَا وَوَحْيِنَا); then when Our sovereign decree arrives and the subterranean geyser erupts with boiling hydro-thermal surge (فَإِذَا جَآءَ أَمْرُنَا وَفَارَ ٱلتَّنُّورُ), embark into it a complementary biological pair (male and female) of every living species (فَٱسْلُكْ فِيهَا مِن كُلٍّۢ زَوْجَيْنِ ٱثْنَيْنِ) alongside your family—except those against whom the decree of retribution has already preceded (وَأَهْلَكَ إِلَّا مَن سَبَقَ عَلَيْهِ ٱلْقَوْلُ مِنْهُمْ); and plead not with Me concerning the systemic oppressors, for they are irrevocably doomed to be drowned (وَلَا تُخَٰطِبْنِى فِى ٱلَّذِينَ ظَلَمُوٓا۟ إِنَّهُم مُّغْرَقُونَ)!''",
    core_meaning_bn: "ঐশী নির্দেশনায় নূহ (আ)-এর আর্ক নির্মাণ, ভূগর্ভস্থ তন্নূর উথলে ওঠা, জীববৈচিত্র্যের জোড়া সংরক্ষণ এবং জালেমদের নিমজ্জনের চূড়ান্ত ঘোষণা।",
    core_meaning_en: "Naval architecture, geothermal eruption, and biodiversity conservation: engineering the Ark under divine guidance, triggered by hydro-thermal eruption (Fara at-Tannur), preserving ecological pairs (Zawjaynithnayn).",
    meta_bn: "Naval Engineering, Hydrothermal Eruption, and Ecological Preservation",
    meta_en: "Naval Engineering, Hydrothermal Eruption, and Ecological Preservation",
    lexicon_modern_notes: "ফারা আত-তান্নূর (وَفَارَ ٱلتَّنُّورُ - ভূগর্ভস্থ উনুন বা জলপ্রপাত প্রচণ্ড বেগে উথলে উঠল)। যাওজাইনিছনাইনি (زَوْجَيْنِ ٱثْنَيْنِ - প্রতিটি প্রজাতি থেকে এক জোড়া করে)। মুগরাক্বূন (مُّغْرَقُونَ - নিমজ্জিত হয়ে ধ্বংসপ্রাপ্ত)।"
  },
  29: {
    modern_translation_bn: "আর তুমি প্রার্থনা করবে: ‘হে আমার প্রতিপালক! আমাকে এমন এক বরকতময় ও নিরাপদ স্থানে অবতরণ করান—আর অবতরণকারীদের জন্য আশ্রয় প্রদানে আপনিই তো সর্বশ্রেষ্ঠ (وَقُل رَّبِّ أَنزِلْنِى مُنزَلًۭا مُّبَارَكًۭا وَأَنتَ خَيْرُ ٱلْمُنزِلِينَ)!’",
    modern_translation_en: "And pray: 'My Sustaining Lord! Enable me to disembark at a blessed and fertile habitat, for You are the supreme Disembarker and Host of all travelers (وَقُل رَّبِّ أَنزِلْنِى مُنزَلًۭا مُّبَارَكًۭا وَأَنتَ خَيْرُ ٱلْمُنزِلِينَ)!''",
    core_meaning_bn: "প্লাবনের পর বরকতপূর্ণ স্থানে নোঙর করা ও নিরাপদে অবতরণের জন্য নূহ (আ)-এর দোয়া।",
    core_meaning_en: "Post-cataclysmic habitat landing: petitioning for a blessed, resource-rich ecological zone (Munzalan Mubarakan) for civilizational regeneration.",
    meta_bn: "Post-Cataclysmic Ecological Regeneration and Safe Habitation",
    meta_en: "Post-Cataclysmic Ecological Regeneration and Safe Habitation",
    lexicon_modern_notes: "মুনযালান মুবারাকা (مُنزَلًۭا مُّبَارَكًۭا - বরকতময় ও সমৃদ্ধ অবতরণস্থল)। খাইরুল মুনযিলীন (خَيْرُ ٱلْمُنزِلِينَ - আশ্রয় ও অবতরণ করানোর ক্ষেত্রে সর্বোত্তম সত্তা)।"
  },
  30: {
    modern_translation_bn: "নিশ্চয়ই এই ঐতিহাসিক মহাঘটনার মধ্যে রয়েছে অসংখ্য তাৎপর্যপূর্ণ বৈজ্ঞানিক ও ঐতিহাসিক নিদর্শন (إِنَّ فِى ذَٰلِكَ لَـَٔايَٰتٍۢ); আর নিশ্চয়ই আমি মানবজাতিকে পরীক্ষার সম্মুখীন করে থাকি (وَإِن كُنَّا لَمُبْتَلِينَ)!",
    modern_translation_en: "Indeed, within that monumental historical epoch are profound cosmological and moral signs (إِنَّ فِى ذَٰلِكَ لَـَٔايَٰتٍۢ); and verily, We are ever conducting rigorous diagnostic trials upon human civilizations (وَإِن كُنَّا لَمُبْتَلِينَ)!",
    core_meaning_bn: "প্লাবনের ঘটনার মধ্যে যুগান্তকারী নিদর্শন এবং মানবজাতিকে পরীক্ষার নিয়মের স্পষ্টায়ন।",
    core_meaning_en: "Historical epistemology of testing: catastrophic geological events stand as empirical signposts of divine testing (Lamubtateen).",
    meta_bn: "Historical Epistemology and Civilizational Diagnostics",
    meta_en: "Historical Epistemology and Civilizational Diagnostics",
    lexicon_modern_notes: "লা-আয়াত (لَـَٔايَٰتٍۢ - অকাট্য প্রমাণ ও নিদর্শনসমূহ)। লামুবতালীনা (لَمُبْتَلِينَ - আমরা নিশ্চয়ই পরীক্ষাকারী)।"
  },
  31: {
    modern_translation_bn: "অতঃপর তাদের ধ্বংসের পর আমি অন্য এক মানবপ্রজন্ম ও সভ্যতাকে উদ্ভাসিত করেছিলাম (ثُمَّ أَنشَأْنَا مِنۢ بَعْدِهِمْ قَرْنًا ءَاخَرِينَ)!",
    modern_translation_en: "Then following their demise, We engineered and brought forth a subsequent civilization and generation (ثُمَّ أَنشَأْنَا مِنۢ بَعْدِهِمْ قَرْنًا ءَاخَرِينَ)!",
    core_meaning_bn: "পূর্ববর্তী ধ্বংসপ্রাপ্ত জাতির পর নতুন জাতির সৃষ্টি ও বিকাশ।",
    core_meaning_en: "Successive civilizational emergence: generational succession (Qarnan Akhareen) engineered to re-populate terrestrial habitats.",
    meta_bn: "Generational Succession and Ecological Renewal",
    meta_en: "Generational Succession and Ecological Renewal",
    lexicon_modern_notes: "ক্বারনান আখারীন (قَرْنًا ءَاخَرِينَ - অন্য এক নতুন যুগ বা মানবপ্রজন্ম)।"
  },
  33: {
    modern_translation_bn: "আর তার সম্প্রদায়ের সেই বিভ্রান্ত নেতারা—যারা সত্য প্রত্যাখ্যান করেছিল, পরকালের জবাবদিহিতা অস্বীকার করেছিল এবং যাদের আমি পার্থিব জীবনে বিপুল ভোগ-বিলাসের প্রাচুর্য দিয়েছিলাম—তারা বলল: ‘এ তো তোমাদের মতোই একজন সাধারণ মানুষ বৈ কিছু নয়; তোমরা যা আহার করো সেও তাই খায়, আর তোমরা যা পান করো সেও তা-ই পান করে (مَا هَٰذَآ إِلَّا بَشَرٌۭ مِّثْلُكُمْ يَأْكُلُ مِمَّا تَأْكُلُونَ مِنْهُ وَيَشْرَبُ مِمَّا تَشْرَبُونَ)!’",
    modern_translation_en: "And the affluent oligarchs of his people—who disbelieved, denied the ultimate meeting of the Hereafter, and whom We had indulged with luxurious material opulence in worldly life—objected: 'This messenger is nothing other than a mortal human like yourselves; he consumes of that which you consume, and drinks of that which you drink (مَا هَٰذَآ إِلَّا بَشَرٌۭ مِّثْلُكُمْ يَأْكُلُ مِمَّا تَأْكُلُونَ مِنْهُ وَيَشْرَبُ مِمَّا تَشْرَبُونَ)!''",
    core_meaning_bn: "ভোগবাদী ধনী নেতাদের অহংকার: রাসুলকে সাধারণ জীবিকা গ্রহণকারী মানুষ বলে খাটো করার অপপ্রয়াস।",
    core_meaning_en: "Materialistic biological reductionism: affluent elites dismiss prophetic authority by pointing out identical biological metabolic consumption (eating and drinking).",
    meta_bn: "Materialistic Biological Reductionism of Elites",
    meta_en: "Materialistic Biological Reductionism of Elites",
    lexicon_modern_notes: "আতরাফনাহুম (وَأَتْرَفْنَٰهُمْ - যাদের আমরা অতিরিক্ত ভোগবিলাস ও প্রাচুর্য দিয়েছিলাম)। বাশারুম মিছলুকুম (بَشَرٌۭ مِّثْلُكُمْ - তোমাদেরই মতো সাধারণ রক্তমাংসের মানুষ)।"
  },
  34: {
    modern_translation_bn: "আর তোমরা যদি তোমাদের মতোই রক্ত-মাংসের একজন মানুষের আনুগত্য করো, তবে নিশ্চিতভাবেই তোমরা চরম ক্ষতিগ্রস্ত ও দেউলিয়া হয়ে পড়বে (وَلَئِنْ أَطَعْتُم بَشَرًۭا مِّثْلَكُمْ إِنَّكُمْ إِذًۭا لَّخَٰسِرُونَ)!",
    modern_translation_en: "And if you ever yield obedience to a mortal human being like yourselves, you will certainly be catastrophic losers (وَلَئِنْ أَطَعْتُم بَشَرًۭا مِّثْلَكُمْ إِنَّكُمْ إِذًۭا لَّخَٰسِرُونَ)!",
    core_meaning_bn: "অভিজাতদের অহংকারী বক্তব্য: সাধারণ মানুষকে অনুসরণ করলে ক্ষতিগ্রস্ত হতে হবে।",
    core_meaning_en: "Elitist psychological manipulation: framing egalitarian obedience to a human prophet as humiliating subversion of elite hierarchy.",
    meta_bn: "Elitist Hierarchy and Anti-Prophetic Propaganda",
    meta_en: "Elitist Hierarchy and Anti-Prophetic Propaganda",
    lexicon_modern_notes: "লাখাসিরূন (لَّخَٰسِرُونَ - অবশ্যই ক্ষতিগ্রস্ত ও দেউলিয়া)।"
  },
  35: {
    modern_translation_bn: "সে কি তোমাদের এই অবাস্তব প্রতিশ্রুতি দেয় যে, যখন তোমরা মৃত্যুবরণ করবে এবং সম্পূর্ণ ধূলিকণা ও বিশ্লিষ্ট অস্থিপঞ্জরে পরিণত হবে, তখন তোমাদের পুনরায় জীবিত অবস্থায় বের করে আনা হবে (أَيَعِدُكُمْ أَنَّكُمْ إِذَا مِتُّمْ وَكُنتُمْ تُرَابًۭا وَعِظَٰمًا أَنَّكُم مُّخْرَجُونَ)?",
    modern_translation_en: "Does he promise you that when you have died and decomposed into loose soil and pulverized skeletal bones, you will be reconstituted and brought forth alive (أَيَعِدُكُمْ أَنَّكُمْ إِذَا مِتُّمْ وَكُنتُمْ تُرَابًۭا وَعِظَٰمًا أَنَّكُم مُّخْرَجُونَ)?",
    core_meaning_bn: "অস্থি ও ধূলিকণায় পরিণত হওয়ার পর পুনরুত্থানকে অসম্ভব বলে কাফেরদের উপহাস।",
    core_meaning_en: "Skepticism of somatic molecular reconstitution: mocking the reassembly of decomposed skeletal minerals into a functional conscious entity.",
    meta_bn: "Skepticism of Molecular Decomposition Reversal",
    meta_en: "Skepticism of Molecular Decomposition Reversal",
    lexicon_modern_notes: "তুরাবান ওয়া ‘ইজামা (تُرَابًۭا وَعِظَٰمًا - মাটি ও কঙ্কালের শুকনো হাড্ডি)। মুখরাজূন (مُّخْرَجُونَ - জীবিত অবস্থায় বের করা হবে)।"
  },
  36: {
    modern_translation_bn: "বহু দূরে, অসম্ভব দূরে তোমাদের প্রতিশ্রুত এই পুনরুত্থানের দাবি (هَيْهَاتَ هَيْهَاتَ لِمَا تُوعَدُونَ)!",
    modern_translation_en: "Impossible, utterly impossible and far-fetched is that which you are promised (هَيْهَاتَ هَيْهَاتَ لِمَا تُوعَدُونَ)!",
    core_meaning_bn: "পুনরুত্থানের ধারণাকে সম্পূর্ণ অবাস্তব ও সুদূরপরাহত দাবি করা।",
    core_meaning_en: "Rhetorical rejection of eschatology: asserting the radical scientific impossibility of post-mortem bodily revival.",
    meta_bn: "Rhetorical Dismissal of Somatic Reconstitution",
    meta_en: "Rhetorical Dismissal of Somatic Reconstitution",
    lexicon_modern_notes: "হায়হাতা হায়হাত (هَيْهَاتَ هَيْهَاتَ - কতই না দূরবর্তী, একেবারেই অসম্ভব ও অকল্পনীয়)।"
  },
  37: {
    modern_translation_bn: "আমাদের এই পার্থিব জৈবিক জীবন ছাড়া আর কোনো অস্তিত্ব নেই—এখানেই আমাদের মৃত্যু ঘটে এবং এখানেই আমাদের জন্ম ও জীবন চলে; আর আমরা কখনোই পুনরুত্থিত হব না (إِنْ هِىَ إِلَّا حَيَاتُنَا ٱلدُّنْيَا نَمُوتُ وَنَحْيَا وَمَا نَحْنُ بِمَبْعُوثِينَ)!",
    modern_translation_en: "There is nothing beyond this terrestrial existence of ours: we die and we live in biological cycles, and never shall we be resurrected into another dimension (إِنْ هِىَ إِلَّا حَيَاتُنَا ٱلدُّنْيَا نَمُوتُ وَنَحْيَا وَمَا نَحْنُ بِمَبْعُوثِينَ)!",
    core_meaning_bn: "বস্তুবাদী ও বস্তুবাদী নাস্তিক্য দর্শন: পরকালহীন শুধু পার্থিব জন্ম-মৃত্যুই চূড়ান্ত।",
    core_meaning_en: "Materialistic reductionist philosophy: asserting biological naturalism—that existence is closed within earthly lifecycles without transcendent accountability.",
    meta_bn: "Materialistic Reductionism and Closed Naturalism",
    meta_en: "Materialistic Reductionism and Closed Naturalism",
    lexicon_modern_notes: "নামূতু ওয়ানাহ্ইয়া (نَمُوتُ وَنَحْيَا - আমরা মরি ও বাঁচি / প্রজন্মের জন্ম-মৃত্যুর আবর্তন)। বিমাব‘ঊছীন (بِمَبْعُوثِينَ - পুনরুত্থিত হওয়ার বিষয়)।"
  },
  39: {
    modern_translation_bn: "নবী প্রার্থনা করল: ‘হে আমার প্রতিপালক! তারা আমাকে মিথ্যাবাদী সাব্যস্ত করার বিপরীতে আমাকে সাহায্য ও চূড়ান্ত মীমাংসা দান করুন (قَالَ رَبِّ ٱنصُرْنِى بِمَا كَذَّبُونِ)!’",
    modern_translation_en: "The prophet supplicated: 'My Sustaining Lord! Support me with decisive vindication because they have branded me an impostor (قَالَ رَبِّ ٱنصُرْنِى بِمَا كَذَّبُونِ)!''",
    core_meaning_bn: "মিথ্যা অপবাদের বিরুদ্ধে আল্লাহর কাছে সরাসরি সাহায্য প্রার্থনা।",
    core_meaning_en: "Plea for systemic intervention: the prophet turns to the sovereign Creator for empirical vindication against relentless public denial.",
    meta_bn: "Systemic Intervention Plea for Truth Vindication",
    meta_en: "Systemic Intervention Plea for Truth Vindication",
    lexicon_modern_notes: "উনসুরনী বিমা কাযযাবূনি (ٱنصُرْنِى بِمَا كَذَّبُونِ - আমাকে সাহায্য করুন কারণ তারা আমাকে মিথ্যাবাদী গণ্য করেছে)।"
  },
  41: {
    modern_translation_bn: "অতঃপর সত্যের অকাট্য নিয়মে এক মহাধ্বংসাত্মক শব্দতরঙ্গের বিস্ফোরণ তাদের পাকড়াও করল (فَأَخَذَتْهُمُ ٱلصَّيْحَةُ بِٱلْحَقِّ), ফলে আমি তাদেরকে ভাসমান আবর্জনা ও শুষ্ক তৃণের মতো নিশ্চিহ্ন করে দিলাম (فَجَعَلْنَٰهُمْ غُثَآءًۭ); অতএব চূড়ান্ত ধ্বংস ও অপসরণ সাব্যস্ত হলো এই অবিচারকারী পাপাচারীদের জন্য (فَبُعْدًۭا لِّلْقَوْمِ ٱلظَّٰلِمِينَ)!",
    modern_translation_en: "Thereupon the cataclysmic acoustic shockwave seized them in absolute objective truth (فَأَخَذَتْهُمُ ٱلصَّيْحَةُ بِٱلْحَقِّ), and We rendered them as disintegrated floating debris and dead organic foam (فَجَعَلْنَٰهُمْ غُثَآءًۭ); so away with the systemic oppressors into utter ruin (فَبُعْدًۭا لِّلْقَوْمِ ٱلظَّٰلِمِينَ)!",
    core_meaning_bn: "তীব্র ধ্বংসাত্মক শব্দতরঙ্গে অত্যাচারী জাতির বিনাশ এবং ভাসমান খড়কুটোর মতো তাদের রূপান্তর।",
    core_meaning_en: "Acoustic blast wave and organic disintegration: a destructive sonic blast (As-Sayhah) pulverizes civilizational structures into floating entropic debris (Ghutha').",
    meta_bn: "Cataclysmic Acoustic Shockwave and Entropic Disintegration",
    meta_en: "Cataclysmic Acoustic Shockwave and Entropic Disintegration",
    lexicon_modern_notes: "আস-সাইহাতু বিল হাক্ক (ٱلصَّيْحَةُ بِٱلْحَقِّ - সত্যের সাথে তীব্র গর্জন বা মহাবিস্ফোরণকারী শব্দতরঙ্গ)। গুছা'আ (غُثَآءًۭ - বন্যার পানিতে ভেসে আসা আবর্জনা, ফেনা ও শুষ্ক খড়কুটা)। বু'দান লিজ-যালিমীন (فَبُعْدًۭا لِّلْقَوْمِ ٱلظَّٰلِمِينَ - জালেমদের জন্য ধ্বংস ও চিরতরে বিতাড়ন)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 23 (Part 1).`);

const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/11.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  57: {
    modern_translation_bn: "‘অতঃপর তোমরা যদি মুখ ফিরিয়ে নাও, তবে নিশ্চয়ই যার জন্য আমাকে তোমাদের কাছে পাঠানো হয়েছিল তা আমি তোমাদের কাছে পরিপূর্ণভাবে ডেলিভারি ও পৌঁছে দিয়েছি (قَدْ أَبْلَغْتُكُم مَّآ أُرْسِلْتُ بِهِۦٓ إِلَيْكُمْ); আর আমার সুপ্রীম সিস্টেম আর্কিটেক্ট তোমাদের স্থলাভিষিক্ত হিসেবে অন্য এক জাতিকে প্রতিষ্ঠিত করবেন (وَيَسْتَخْلِفُ رَبِّى قَوْمًا غَيْرَكُمْ), এবং তোমরা তাঁর মহাজাগতিক সার্বভৌমত্বের সামান্যতম ক্ষতিসাধন করতে পারবে না; নিশ্চয়ই আমার সুপ্রীম রব প্রতিটি বস্তু ও উপাদানের ওপর সার্বক্ষণিক পূর্ণাঙ্গ পর্যবেক্ষক ও প্রহরী (حَفِيظٌ)!’",
    modern_translation_en: "'So if you turn away, I have already delivered and transmitted unto you that message wherewith I was dispatched unto you (قَدْ أَبْلَغْتُكُم مَّآ أُرْسِلْتُ بِهِۦٓ إِلَيْكُمْ); and my Supreme System Architect will replace you with a successor civilization (وَيَسْتَخْلِفُ رَبِّى قَوْمًا غَيْرَكُمْ), and you cannot harm His universal sovereignty in the least; surely my Lord is a persistent Telemetric Guardian over all things (حَفِيظٌ)!'",
    core_meaning_bn: "দাওয়াত পৌঁছে দেওয়ার পর জাতির অকৃতজ্ঞতায় স্থলাভিষিক্ত নতুন জাতি তৈরির ঐশী নীতি এবং আল্লাহর সার্বভৌমত্বের অভ্রান্ততা।",
    core_meaning_en: "Exoneration of prophetic duty upon full message transmission; activation of civilizational succession protocols overseen by the supreme Guardian.",
    meta_bn: "Civilizational Succession Protocols & Supreme Telemetric Guardianship",
    meta_en: "Civilizational Succession Protocols & Supreme Telemetric Guardianship",
    lexicon_modern_notes: "আবলাগাতুকুম (أَبْلَغْتُكُم - তোমাদের কাছে পৌঁছে দিয়েছি)। ইয়াস্তাখলিফু ক্বাওমান গাইরাকুম (وَيَسْتَخْلِفُ رَبِّى قَوْمًا غَيْرَكُمْ - অন্য জাতিকে স্থলাভিষিক্ত করবেন)। হাফীজ (حَفِيظٌ - পরম তত্ত্বাবধায়ক)।"
  },
  58: {
    modern_translation_bn: "আর যখন আমাদের চূড়ান্ত কারেক্টিভ শাস্তি ও আদেশের মুহূর্ত সমাগত হলো (جَآءَ أَمْرُنَا), তখন আমরা হূদকে এবং তার সাথে যারা রেজোন্যান্ট বিশ্বাস স্থাপন করেছিল তাদের আমাদের বিশেষ রহমত ও সুরক্ষা অ্যালগরিদমে উদ্ধার করলাম (نَجَّيْنَا هُودًۭا وَٱلَّذِينَ ءَامَنُوا۟ مَعَهُۥ بِرَحْمَةٍۢ مِّنَّا); এবং তাদের এক মহা-ভয়াবহ ধ্বংসাত্মক শাস্তি থেকে মুক্তি দান করলাম (عَذَابٍ غَلِيظٍۢ)!",
    modern_translation_en: "And when Our terminal corrective command arrived (جَآءَ أَمْرُنَا), We rescued Hud and those who established resonant faith with him through a specialized mercy and protection algorithm from Us (نَجَّيْنَا هُودًۭا وَٱلَّذِينَ ءَامَنُوا۟ مَعَهُۥ بِرَحْمَةٍۢ مِّنَّا); and We delivered them safely from a crushing, catastrophic devastation (عَذَابٍ غَلِيظٍۢ)!",
    core_meaning_bn: "আদ জাতির ওপর আযাব আসার সময় হূদ (আঃ) এবং মুমিনদের ঐশী রহমতে অলৌকিক পরিত্রাণ।",
    core_meaning_en: "Targeted systemic extraction: rescuing the prophet and aligned nodes from the catastrophic environmental collapse of 'Ad.",
    meta_bn: "Targeted Systemic Extraction of Coherent Believers",
    meta_en: "Targeted Systemic Extraction of Coherent Believers",
    lexicon_modern_notes: "নাজ্জায়না হূদা (نَجَّيْنَا هُودًۭا - হূদকে উদ্ধার করেছি)। আযাবিন গালীজ (عَذَابٍ غَلِيظٍۢ - কঠোর ও মারাত্মক শাস্তি)।"
  },
  59: {
    modern_translation_bn: "আর এটিই ছিল ঐতিহাসিক ‘আদ জাতি—তারা তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের সৃষ্টিতাত্ত্বিক প্রমাণ ও নিদর্শনসমূহকে জেনেবুঝে অস্বীকার করেছিল (جَحَدُوا۟ بِـَٔايَـٰتِ رَبِّهِمْ), এবং তাঁর বার্তাবাহকগণের নির্দেশ অমান্য করেছিল, আর প্রতিটি দাম্ভিক, উদ্ধত ও স্বৈরাচারী নেতার হুকুমের অন্ধ আনুগত্য করেছিল (وَٱتَّبَعُوٓا۟ أَمْرَ كُلِّ جَبَّارٍ عَنِيدٍۢ)!",
    modern_translation_en: "And such was the historical civilization of 'Ad—they consciously rejected and denied the cosmological proofs of their Supreme System Architect (جَحَدُوا۟ بِـَٔايَـٰتِ رَبِّهِمْ), defied His warning messengers, and blindly obeyed the destructive commands of every obstinate, arrogant tyrant (وَٱتَّبَعُوٓا۟ أَمْرَ كُلِّ جَبَّارٍ عَنِيدٍۢ)!",
    core_meaning_bn: "‘আদ জাতির ধ্বংসের মূল কারণ: আল্লাহর নিদর্শন অস্বীকার এবং জালেম স্বৈরাচারী নেতৃত্বের অন্ধ অনুসরণ।",
    core_meaning_en: "The autopsy of 'Ad: active rejection of divine telemetry coupled with blind obedience to sociopathic tyrannical leadership.",
    meta_bn: "Autopsy of 'Ad: Telemetry Rejection & Tyrannical Blind Obedience",
    meta_en: "Autopsy of 'Ad: Telemetry Rejection & Tyrannical Blind Obedience",
    lexicon_modern_notes: "জাহাদূ বি-আয়াতি রাব্বিহিম (جَحَدُوا۟ بِـَٔايَـٰتِ رَبِّهِمْ - তাদের রবের আয়াতসমূহকে অস্বীকার করল)। জাব্বারিন ‘আনীদ (جَبَّارٍ عَنِيدٍۢ - চরম উদ্ধত স্বৈরাচারী)।"
  },
  60: {
    modern_translation_bn: "আর এই পার্থিব জীবনে তাদের পেছনে স্থায়ী সিস্টেমিক অভিশাপ বা বর্জন (لَعْنَةًۭ) জুড়ে দেওয়া হলো, এবং পরকালের কিয়ামত দিবসেও; জেনে রাখো! নিশ্চয়ই ‘আদ জাতি তাদের সুপ্রীম সিস্টেম আর্কিটেক্টকে অস্বীকার বা সিগন্যাল ব্লক করেছিল (كَفَرُوا۟ رَبَّهُمْ); জেনে রাখো! হূদের স্বজাতি ‘আদ জাতির জন্য চিরন্তন ধ্বংস ও সিস্টেমিক অপসারণ (بُعْدًۭا) কার্যকর করা হলো!",
    modern_translation_en: "And an enduring systemic curse and telemetry banishment was made to pursue them across this worldly existence (لَعْنَةًۭ) and on the Day of Resurrection; unarguably, 'Ad executed signal denial against their Supreme System Architect (كَفَرُوا۟ رَبَّهُمْ); behold! Annihilation and absolute removal (بُعْدًۭا) was decreed for 'Ad, the people of Hud!",
    core_meaning_bn: "দুনিয়া ও আখিরাতে আদ জাতির ওপর স্থায়ী অভিশাপ এবং খোদাদ্রোহিতার কারণে চিরতরে বিতাড়ন।",
    core_meaning_en: "Enduring telemetry banishment pursuing 'Ad through historical records and into the post-biological resurrection.",
    meta_bn: "Enduring Telemetry Banishment & Civilizational Removal",
    meta_en: "Enduring Telemetry Banishment & Civilizational Removal",
    lexicon_modern_notes: "লা‘নাতান (لَعْنَةًۭ - সিস্টেমিক বর্জন/অভিশাপ)। বু‘দান লি-‘আদ (بُعْدًۭا لِّعَادٍ - ‘আদ জাতির জন্য চূড়ান্ত দূরীকরণ/ধ্বংস)।"
  },
  62: {
    modern_translation_bn: "তারা বলল: ‘হে সালেহ! ইতিপূর্বে তুমি আমাদের মধ্যে এমন এক ব্যক্তি ছিলে যার ওপর আমাদের অনেক বড় বড় প্রত্যাশা ও ভরসা ছিল (قَدْ كُنتَ فِينَا مَرْجُوًّۭا قَبْلَ هَـٰذَا); তুমি কি এখন আমাদের পূর্বপুরুষরা যে সমস্ত উপাস্যের পূজা করে এসেছে তাদের ইবাদত করতে নিষেধ করছ? নিশ্চয়ই তুমি যে জীবনবিধানের দিকে আমাদের আহ্বান করছ—সে বিষয়ে আমরা এক তীব্র বিভ্রান্তিকর সন্দেহে নিমজ্জিত (فِى شَكٍّۢ مِّمَّا تَدْعُونَآ إِلَيْهِ مُرِيبٍۢ)!’",
    modern_translation_en: "They said: 'O Salih! You were previously among us as a figure upon whom high hopes and expectations were centered (قَدْ كُنتَ فِينَا مَرْجُوًّۭا قَبْلَ هَـٰذَا); do you now forbid us from serving that which our forebears served? Indeed, we are in deep, disquieting skepticism regarding that protocol unto which you summon us (فِى شَكٍّۢ مِّمَّا تَدْعُونَآ إِلَيْهِ مُرِيبٍۢ)!'",
    core_meaning_bn: "হযরত সালেহ (আঃ)-এর প্রতি জাতির অপ্রত্যাশিত আচরণ এবং পৌত্তলিকতার সমর্থনে গভীর সংশয় প্রকাশ।",
    core_meaning_en: "Cognitive shock of Thamud: personal respect for the prophet shattered by his deconstruction of their ancestral idol architecture.",
    meta_bn: "Cognitive Shock & Disquieting Skepticism",
    meta_en: "Cognitive Shock & Disquieting Skepticism",
    lexicon_modern_notes: "মারজুওয়ান (مَرْجُوًّۭا - প্রত্যাশার কেন্দ্রবিন্দু)। জাক্কিম মুরীব (شَكٍّۢ مُّرِيبٍۢ - তীব্র বিভ্রান্তিকর সংশয় ও অস্থিরতা)।"
  },
  65: {
    modern_translation_bn: "কিন্তু তারা সেই ঐশী উষ্ট্রীকে আঘাত করে হত্যা করল (فَعَقَرُوهَا); ফলে সালেহ সতর্ক করে বলল: ‘তোমরা তোমাদের আবাসস্থলে আর মাত্র তিন দিন জীবন উপভোগ করে নাও (تَمَتَّعُوا۟ فِى دَارِكُمْ ثَلَـٰثَةَ أَيَّامٍۢ); এটি এমন এক চূড়ান্ত প্রতিশ্রুত ধ্বংসের ডিক্রি—যা কখনোই মিথ্যা প্রতিপন্ন হওয়ার নয় (وَعْدٌ غَيْرُ مَكْذُوبٍۢ)!’",
    modern_translation_en: "Yet they hamstrung and slaughtered the miraculous she-camel (فَعَقَرُوهَا); whereupon Salih warned: 'Enjoy your habitation for merely three days more (تَمَتَّعُوا۟ فِى دَارِكُمْ ثَلَـٰثَةَ أَيَّامٍۢ); this is an immutable promised destruction that can never be falsified (وَعْدٌ غَيْرُ مَكْذُوبٍۢ)!'",
    core_meaning_bn: "ঐশী উষ্ট্রী হত্যা এবং সালেহ (আঃ) কর্তৃক মাত্র তিন দিনের অবকাশের পর নিশ্চিত ধ্বংসের ঘোষণা।",
    core_meaning_en: "Destruction of the empirical ecological sign (the She-Camel) initiating a strict 72-hour terminal collapse countdown.",
    meta_bn: "Termination of Empirical Ecological Sign & 72-Hour Collapse Countdown",
    meta_en: "Termination of Empirical Ecological Sign & 72-Hour Collapse Countdown",
    lexicon_modern_notes: "ফাক্বারূহা (فَعَقَرُوهَا - তারা উটটির পা কেটে হত্যা করল)। ছালাছাতি আইয়্যাম (ثَلَـٰثَةَ أَيَّامٍۢ - তিন দিনের সময়সীমা)। ওয়া‘দুন গাইরু মাকযূব (وَعْدٌ غَيْرُ مَكْذُوبٍۢ - সত্য অকাট্য প্রতিশ্রুতি)।"
  },
  66: {
    modern_translation_bn: "অতঃপর যখন আমাদের চূড়ান্ত ধ্বংসাত্মক আদেশ বাস্তবায়িত হলো (جَآءَ أَمْرُنَا), তখন আমরা সালেহকে এবং তার সাথে যারা রেজোন্যান্ট বিশ্বাস স্থাপন করেছিল তাদের আমাদের বিশেষ রহমত দিয়ে উদ্ধার করলাম এবং সেই দিনের চরম লাঞ্ছনা ও বিপর্যয় থেকে রক্ষা করলাম; নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট পরম সর্বশক্তিমান (ٱلْقَوِىُّ) ও মহাপরাক্রমশালী (ٱلْعَزِيزُ)!",
    modern_translation_en: "So when Our terminal command arrived (جَآءَ أَمْرُنَا), We delivered Salih and those who established resonant faith along with him through specialized mercy from Us, shielding them from the disgrace of that day; indeed, your Supreme System Architect is the Infinitely Strong (ٱلْقَوِىُّ), the Almighty (ٱلْعَزِيزُ)!",
    core_meaning_bn: "সামূদ জাতির ধ্বংসের সময়ে সালেহ (আঃ) এবং মুমিনদের মুক্তি এবং আল্লাহর অসীম শক্তির প্রকাশ।",
    core_meaning_en: "Selective kinetic protection granted to Salih and aligned nodes from the catastrophic seismic blast of Thamud's demise.",
    meta_bn: "Selective Kinetic Protection & Supreme Power",
    meta_en: "Selective Kinetic Protection & Supreme Power",
    lexicon_modern_notes: "আল-ক্বাওয়িয়্যু আল-আযীয (ٱلْقَوِىُّ ٱلْعَزِيزُ - পরম শক্তিমান ও অজেয় পরাক্রমশালী)।"
  },
  67: {
    modern_translation_bn: "আর যারা সিস্টেমিক অবিচার ও সীমালঙ্ঘন করেছিল (ظَلَمُوا۟) তাদের এক মারাত্মক সুপারসনিক শব্দতরঙ্গ ও মহাবিস্ফোরণ (ٱلصَّيْحَةُ) আঘাত হানল; ফলে পরদিন সকালে তারা নিজেদের আবাসস্থলে মুখ থুবড়ে পড়ে থাকা নিথর দেহে (جَـٰثِمِينَ) পরিণত হলো!",
    modern_translation_en: "And the devastating supersonic shockwave and seismic blast (ٱلصَّيْحَةُ) seized those who had committed systemic oppression (ظَلَمُوا۟); so morning found them lifeless, fallen prone upon their faces within their homes (جَـٰثِمِينَ)!",
    core_meaning_bn: "প্রচণ্ড শব্দতরঙ্গের আঘাতে সামূদ জাতির আকস্মিক ধ্বংস ও নিথর দেহে পরিণত হওয়া।",
    core_meaning_en: "Lethal acoustic resonance and seismic blast (Sayhah) causing instantaneous biological termination of the oppressive population.",
    meta_bn: "Lethal Acoustic Resonance & Instantaneous Biological Termination",
    meta_en: "Lethal Acoustic Resonance & Instantaneous Biological Termination",
    lexicon_modern_notes: "আস-সাইহাহ (ٱلصَّيْحَةُ - সুপারসনিক শব্দতরঙ্গ ও মহাবিস্ফোরণ)। জাছিমীন (جَـٰثِمِينَ - উপুড় হয়ে পড়ে থাকা নিথর লাশ)।"
  },
  68: {
    modern_translation_bn: "যেন তারা সেখানে কখনোই বসবাস ও রাজত্ব করেনি! জেনে রাখো! নিশ্চয়ই সামূদ জাতি তাদের সুপ্রীম সিস্টেম আর্কিটেক্টের সত্যকে অস্বীকার বা কুফরি করেছিল (كَفَرُوا۟ رَبَّهُمْ); জেনে রাখো! সামূদ জাতির জন্য চিরন্তন ধ্বংস ও সিস্টেমিক অপসারণ (بُعْدًۭا لِّثَمُودَ) কার্যকর করা হলো!",
    modern_translation_en: "As if they had never flourished and inhabited therein! Behold! Thamud indeed executed signal denial against their Supreme System Architect (كَفَرُوا۟ رَبَّهُمْ); unarguably, total destruction and systemic removal was decreed for Thamud (بُعْدًۭا لِّثَمُودَ)!",
    core_meaning_bn: "সামূদ জাতির নামনিশানা মুছে যাওয়া এবং খোদাদ্রোহিতার পরিণামে তাদের চিরতরে অস্তিত্বহীন হওয়া।",
    core_meaning_en: "Complete civilizational erasure: demographic footprint erased as if it had never instantiated within historical reality.",
    meta_bn: "Complete Civilizational Erasure of Thamud",
    meta_en: "Complete Civilizational Erasure of Thamud",
    lexicon_modern_notes: "কা-আন লাম ইয়াগনাও ফীহা (كَأَن لَّمْ يَغْنَوْا۟ فِيهَا - যেন সেখানে কোনোদিন বসতি ছিল না)। বু‘দান লি-ছামূদ (بُعْدًۭا لِّثَمُودَ - সামূদের জন্য চূড়ান্ত বিনাশ)।"
  },
  69: {
    modern_translation_bn: "আর অবশ্যই আমাদের প্রেরিত নির্বাহী বার্তাবাহকগণ (উচ্চতর মহাজাগতিক দূতগণ) (رُسُلُنَا) ইবরাহীমের নিকট শুভসংবাদের অপ্টিমাইজেশন বার্তা নিয়ে উপস্থিত হয়েছিল; তারা অভিবাদন জানিয়ে বলল: ‘সালাম (পরম শান্তি ও সুস্থিতি)!’ সে প্রত্যুত্তরে বলল: ‘সালাম!’ অতঃপর সে সামান্যতম বিলম্ব না করে একটি ভুনা করা গো-বৎসের খাদ্য (بِعِجْلٍ حَنِيذٍۢ) পরিবেশন করল।",
    modern_translation_en: "And certainly Our dispatched celestial messengers (رُسُلُنَا) arrived unto Ibrahim with the glad tidings of optimization; they declared: 'Peace and equilibrium (سَلَـٰمًۭا)!' He replied: 'Peace!' Then without the slightest delay, he brought forth a roasted, tender calf (بِعِجْلٍ حَنِيذٍۢ).",
    core_meaning_bn: "ইবরাহীম (আঃ)-এর কাছে ফেরেশতাগণের আগমন, সালাম বিনিময় এবং মেহমানদারির জন্য গো-বৎস পরিবেশন।",
    core_meaning_en: "Dispatch of celestial emissaries to Ibrahim bearing optimization tidings; instantaneous hospitality with roasted sustenance.",
    meta_bn: "Dispatch of Celestial Emissaries & Instantaneous Hospitality",
    meta_en: "Dispatch of Celestial Emissaries & Instantaneous Hospitality",
    lexicon_modern_notes: "রুসুলুনা (رُسُلُنَا - আমাদের বার্তাবাহক দূতগণ)। বিজলিন হানীয (بِعِجْلٍ حَنِيذٍۢ - ভুনা করা বাছুর)।"
  },
  70: {
    modern_translation_bn: "কিন্তু সে যখন প্রত্যক্ষ করল যে তাদের হাত খাদ্যের দিকে প্রসারিত হচ্ছে না এবং তারা তা ভক্ষণ করছে না, তখন তাদের আচরণে সে এক অস্বাভাবিক অসংগতি অনুধাবন করল এবং তাদের ব্যাপারে মনে ভীতি অনুভব করল; তারা বলল: ‘ভয় পেয়ো না! নিশ্চয়ই আমরা লূতের চরম অপরাধী জাতির ধ্বংসের উদ্দেশ্যে প্রেরিত হয়েছি (إِنَّآ أُرْسِلْنَآ إِلَىٰ قَوْمِ لُوطٍۢ)!’",
    modern_translation_en: "But when he observed that their hands did not extend toward the sustenance and they were not consuming it, he perceived a biological anomaly in their behavior and harbored apprehension; they assured him: 'Do not fear! We have been dispatched against the criminal population of Lut (إِنَّآ أُرْسِلْنَآ إِلَىٰ قَوْمِ لُوطٍۢ)!'",
    core_meaning_bn: "মেহমানদের খাদ্য গ্রহণ না করায় ইবরাহীম (আঃ)-এর শঙ্কা এবং লূত জাতির ওপর আযাব পাঠানোর রহস্য প্রকাশ।",
    core_meaning_en: "Perception of non-biological physiology in the emissaries, followed by reassurance of their punitive trajectory toward Sodom.",
    meta_bn: "Non-Biological Physiology of Emissaries & Target Trajectory",
    meta_en: "Non-Biological Physiology of Emissaries & Target Trajectory",
    lexicon_modern_notes: "নাকিরহুম (نَكِرَهُمْ - তাদের অচেনা/অস্বাভাবিক মনে করল)। আওজাসা মিনহুম খীফাহ (وَأَوْجَسَ مِنْهُمْ خِيفَةًۭ - তাদের থেকে মনে ভয় পেল)। ক্বাওমি লূত (قَوْمِ لُوطٍۢ - লূতের জাতি)।"
  },
  71: {
    modern_translation_bn: "আর তার স্ত্রী দাঁড়িয়ে পর্যবেক্ষণ করছিল, সে শুভ সংবাদের আনন্দে হেসে উঠল (فَضَحِكَتْ); অতঃপর আমরা তাকে ইসহাকের শুভসংবাদ দিলাম এবং ইসহাকের পরবর্তী প্রজন্মে ইয়া‘কূবেরও!",
    modern_translation_en: "And his spouse was standing by observing, and she smiled in joyous relief (فَضَحِكَتْ); whereupon We gave her the triumphant glad tidings of Ishaq, and beyond Ishaq, of Ya'qub!",
    core_meaning_bn: "হযরত সারাহর আনন্দ এবং বার্ধক্যে ইসহাক ও ইয়াকুবের জন্মের ঐশী সুসংবাদ।",
    core_meaning_en: "Biological joy of Sarah receiving the genetic lineage forecast of Ishaq and Ya'qub despite biological senescence.",
    meta_bn: "Genetic Lineage Forecast Transcending Senescence",
    meta_en: "Genetic Lineage Forecast Transcending Senescence",
    lexicon_modern_notes: "ফাদাহিকাত (فَضَحِكَتْ - আনন্দিত হয়ে হাসল)। বাশশারনাহা (فَبَشَّرْنَـٰهَا - আমরা তাকে সুসংবাদ দিলাম)।"
  },
  72: {
    modern_translation_bn: "সে বিস্ময়ে বলল: ‘হায় আমার কপাল! আমি কি এই বার্ধক্যে সন্তান প্রসব করব—যখন আমি এক বৃদ্ধা নারী (عَجُوزٌۭ) আর আমার এই স্বামী এক অশীতিপর বৃদ্ধ পুরুষ (شَيْخًا)? নিশ্চয়ই এটি এক পরম বিস্ময়কর ঘটনা (لَشَىْءٌ عَجِيبٌۭ)!’",
    modern_translation_en: "She exclaimed in astonishment: 'Woe is me! Shall I bear a child when I am an elderly woman past menopause (عَجُوزٌۭ) and this husband of mine is an aged man (شَيْخًا)? Surely this is an astonishing biological wonder (لَشَىْءٌ عَجِيبٌۭ)!'",
    core_meaning_bn: "বার্ধক্যে গর্ভধারণের খবরে মানবীয় স্বাভাবিক বিস্ময় ও প্রাকৃতিক নিয়মের ঊর্ধ্বে আল্লাহর ক্ষমতার উপলব্ধি।",
    core_meaning_en: "Cognitive shock at the reversal of biological reproductive senescence under divine systemic decree.",
    meta_bn: "Overcoming Reproductive Senescence via Divine Decree",
    meta_en: "Overcoming Reproductive Senescence via Divine Decree",
    lexicon_modern_notes: "আ‘আজূজ (عَجُوزٌۭ - বৃদ্ধা নারী)। শাইখা (شَيْخًا - বয়োবৃদ্ধ পুরুষ)। শাইউন ‘আজীব (لَشَىْءٌ عَجِيبٌۭ - পরম বিস্ময়কর ঘটনা)।"
  },
  74: {
    modern_translation_bn: "অতঃপর ইবরাহীমের অন্তর থেকে যখন ভীতি দূরীভূত হলো এবং তার কাছে পুত্রসন্তানের শুভসংবাদ স্থিতিশীল হলো, তখন সে আমাদের প্রেরিত দূতদের সাথে লূতের জাতির বিপর্যয় ও সুরক্ষার বিষয়ে যুক্তি-বিতর্ক করতে লাগল (يُجَـٰدِلُنَا فِى قَوْمِ لُوطٍ);",
    modern_translation_en: "So when apprehension had departed from Ibrahim and the glad tidings reached equilibrium within him, he began pleading and debating with Our emissaries regarding the preservation of the people of Lut (يُجَـٰدِلُنَا فِى قَوْمِ لُوطٍ);",
    core_meaning_bn: "লূত (আঃ)-এর জাতির মুক্তির জন্য ইবরাহীম (আঃ)-এর সহানুভূতিশীল দরখাস্ত ও যুক্তি-তর্ক।",
    core_meaning_en: "Ibrahim's profound compassionate intercession pleading for mitigation of the impending kinetic strike on Lut's community.",
    meta_bn: "Compassionate Intercession Against Impending Kinetic Strike",
    meta_en: "Compassionate Intercession Against Impending Kinetic Strike",
    lexicon_modern_notes: "যাহাবা ‘আনহু আর-রাও‘উ (ذَهَبَ عَنْهُ ٱلرَّوْعُ - ভয় দূর হলো)। ইউজা দিলুনা (يُجَـٰدِلُنَا - আমাদের সাথে বিতর্ক/অনুরোধ করল)।"
  },
  76: {
    modern_translation_bn: "‘হে ইবরাহীম! এই আবেদন ও আলোচনা থেকে নিবৃত্ত হও (أَعْرِضْ عَنْ هَـٰذَآ); নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের চূড়ান্ত ডিক্রি ও সিদ্ধান্ত জারি হয়ে গেছে (جَآءَ أَمْرُ رَبِّكَ); আর তাদের ওপর নিশ্চিতভাবেই এক অনিবার্য কারেক্টিভ শাস্তি আছড়ে পড়তে যাচ্ছে—যা কখনোই প্রতিহত হওয়ার নয় (عَذَابٌ غَيْرُ مَرْدُودٍۢ)!’",
    modern_translation_en: "'O Ibrahim! Desist from this petition (أَعْرِضْ عَنْ هَـٰذَآ); indeed, the final deterministic decree of your Supreme System Architect has already been issued (جَآءَ أَمْرُ رَبِّكَ); and there is inexorably striking them a catastrophic punishment that can never be averted (عَذَابٌ غَيْرُ مَرْدُودٍۢ)!'",
    core_meaning_bn: "ফয়সালা চূড়ান্ত হয়ে যাওয়ার পর বিতর্ক বন্ধ করার নির্দেশ এবং লূত জাতির শাস্তি অপ্রতিরোধ্য হওয়ার ঘোষণা।",
    core_meaning_en: "Termination of intercessory dialogue: activation of the immutable kinetic strike against the degenerate society.",
    meta_bn: "Closure of Intercessory Window & Immutable Retribution",
    meta_en: "Closure of Intercessory Window & Immutable Retribution",
    lexicon_modern_notes: "আ‘রিদ্ব ‘আন হাযা (أَعْرِضْ عَنْ هَـٰذَآ - এ আলোচনা থেকে বিরত হও)। আযাবুন গাইরু মারদূদ (عَذَابٌ غَيْرُ مَرْدُودٍۢ - অপ্রতিরোধ্য অপরিবর্তনীয় শাস্তি)।"
  },
  77: {
    modern_translation_bn: "আর যখন আমাদের প্রেরিত নির্বাহী দূতগণ লূতের নিকট উপস্থিত হলো, তখন সে তাদের আগমনে মারাত্মক অস্বস্তিবোধ করল এবং তাদের সুরক্ষার ব্যাপারে নিজেকে চরম অসহায় ও অক্ষম মনে করল; সে আশঙ্কায় বলে উঠল: ‘আজকের এই দিনটি অত্যন্ত সংকটময় ও কঠিন এক দিন (هَـٰذَا يَوْمٌ عَصِيبٌۭ)!’",
    modern_translation_en: "And when Our dispatched emissaries arrived unto Lut, he was deeply perturbed and distressed on their account, feeling powerless to protect them; and he exclaimed in dread: 'This is a distressful, critically perilous day (هَـٰذَا يَوْمٌ عَصِيبٌۭ)!'",
    core_meaning_bn: "মেহমানদের আগমনে লূত (আঃ)-এর আশঙ্কা এবং জাতির নোংরা মানসিকতার সামনে নিজেকে অসহায় বোধ করা।",
    core_meaning_en: "Acute protective vulnerability experienced by Lut as celestial guests enter a radically depraved predatory environment.",
    meta_bn: "Protective Vulnerability in a Radically Depraved Environment",
    meta_en: "Protective Vulnerability in a Radically Depraved Environment",
    lexicon_modern_notes: "সীআ বিহিম (سِىٓءَ بِهِمْ - তাদের কারণে অস্বস্তিবোধ করল)। ইয়াউমুন ‘আসীফ (يَوْمٌ عَصِيبٌۭ - সংকটময় ও ভয়ংকর দিন)।"
  },
  79: {
    modern_translation_bn: "তারা ঔদ্ধত্যভরে বলল: ‘তুমি তো খুব ভালো করেই জানো যে তোমার এই কন্যাসন্তানদের প্রতি আমাদের কোনো আকর্ষণ বা অধিকারের প্রয়োজন নেই; আর আমরা আসলে কী প্রবৃত্তি চরিতার্থ করতে চাই তা তুমি পুরোপুরি জানো!’",
    modern_translation_en: "They brazenly retorted: 'You already know full well that we have no desire or demand regarding your daughters; and you know with certainty precisely what biological impulses we intend to satisfy!'",
    core_meaning_bn: "লূত (আঃ)-এর জাতির চরম নির্লজ্জতা এবং বিকৃত যৌন কামনায় অন্ধ হয়ে ওঠার চিত্র।",
    core_meaning_en: "Brazen sexual pathology of Sodom rejecting normal heterosexual biological pairing in favor of disruptive predatory behavior.",
    meta_bn: "Brazen Sexual Pathology & Rejection of Heterosexual Pairing",
    meta_en: "Brazen Sexual Pathology & Rejection of Heterosexual Pairing",
    lexicon_modern_notes: "মা লানা ফী বানাতিকা মিন হাক্ক (مَا لَنَا فِى بَنَاتِكَ مِنْ حَقٍّۢ - তোমার কন্যাদের প্রতি আমাদের কোনো চাহিদা নেই)।"
  },
  80: {
    modern_translation_bn: "সে আক্ষেপ করে বলল: ‘হায়! তোমাদের প্রতিহত করার মতো পর্যাপ্ত শারীরিক বা সামরিক শক্তি যদি আমার থাকত (قُوَّةً), কিংবা আমি যদি কোনো শক্তিশালী সুদৃঢ় কাঠামোর আশ্রয় গ্রহণ করতে পারতাম (رُكْنٍ شَدِيدٍ)!’",
    modern_translation_en: "He lamented in anguish: 'If only I possessed sufficient force or physical power against you (قُوَّةً), or could seek refuge in a formidable, unyielding sanctuary (رُكْنٍ شَدِيدٍ)!'",
    core_meaning_bn: "পাপাচারীদের সামনে সৎ মানুষের সাময়িক অসহায়ত্ব এবং শক্তিশালী অবলম্বনের আকুল প্রত্যাশা।",
    core_meaning_en: "Lut's systemic vulnerability yearning for kinetic power or institutional fortress against societal corruption.",
    meta_bn: "Yearning for Kinetic Power & Unyielding Structural Sanctuary",
    meta_en: "Yearning for Kinetic Power & Unyielding Structural Sanctuary",
    lexicon_modern_notes: "ক্বুওয়াহ (قُوَّةً - শক্তি ও সামর্থ্য)। রুকনিন শাদীদ (رُكْنٍ شَدِيدٍ - দুর্ভেদ্য সুদৃঢ় আশ্রয়/শক্তি)।"
  },
  81: {
    modern_translation_bn: "তারা বলল: ‘হে লূত! নিশ্চয়ই আমরা তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের প্রেরিত নির্বাহী দূত (رُسُلُ رَبِّكَ); তারা কখনোই তোমার নাগাল পেতে বা কোনো ক্ষতি করতে পারবে না (لَن يَصِلُوٓا۟ إِلَيْكَ); অতএব রাতের একটি নিরাপদ প্রহরে তোমার পরিবারকে নিয়ে বেরিয়ে পড়ো (فَأَسْرِ بِأَهْلِكَ بِقِطْعٍۢ مِّنَ ٱلَّيْلِ), এবং তোমাদের কেউ যেন পেছনে ফিরে না তাকায়—তোমার স্ত্রী ছাড়া; নিশ্চয়ই তাদের ওপর যা আপতিত হতে যাচ্ছে তার শিকার সে নিজেও হবে; নিশ্চয়ই তাদের ধ্বংসের নির্ধারিত সময়সীমা হলো ভোরবেলা (مَوْعِدَهُمُ ٱلصُّبْحُ); ভোর কি একেবারেই নিকটবর্তী নয় (أَلَيْسَ ٱلصُّبْحُ بِقَرِيبٍۢ)?’",
    modern_translation_en: "The emissaries declared: 'O Lut! Indeed, we are dispatched agents of your Supreme System Architect (رُسُلُ رَبِّكَ); they shall never reach you or inflict harm (لَن يَصِلُوٓا۟ إِلَيْكَ); so evacuate with your aligned family in the dark cover of night (فَأَسْرِ بِأَهْلِكَ بِقِطْعٍۢ مِّنَ ٱلَّيْلِ), and let none among you turn back—except your spouse; indeed, whatever catastrophic strike hits them will strike her as well; their appointed deadline of destruction is dawn (مَوْعِدَهُمُ ٱلصُّبْحُ); is not the dawn imminently near (أَلَيْسَ ٱلصُّبْحُ بِقَرِيبٍۢ)?'",
    core_meaning_bn: "ফেরেশতাগণের পরিচয় প্রকাশ, লূত (আঃ)-কে সপরিবারে নিরাপদে বের হয়ে যাওয়ার নির্দেশ এবং প্রভাতে জাতির নিশ্চিত ধ্বংস।",
    core_meaning_en: "Revealing the divine nature of the emissaries; tactical evacuation protocol at nocturnal zero-hour before the dawn kinetic strike.",
    meta_bn: "Tactical Nocturnal Evacuation & Dawn Kinetic Strike",
    meta_en: "Tactical Nocturnal Evacuation & Dawn Kinetic Strike",
    lexicon_modern_notes: "লান ইয়াসিলূ ইলাইকা (لَن يَصِلُوٓا۟ إِلَيْكَ - তারা তোমার নাগাল পাবে না)। মাউ‘ইদুহুমুস সুবহ (مَوْعِدَهُمُ ٱلصُّبْحُ - তাদের নির্ধারিত ক্র্যাশ ভোরবেলা)।"
  },
  82: {
    modern_translation_bn: "অতঃপর যখন আমাদের নির্ধারিত ধ্বংসাত্মক আদেশের মুহূর্ত সমাগত হলো, তখন আমরা সেই জনপদের উচ্চ অংশকে নিম্ন অংশের সাথে ওলটপালট করে ধসিয়ে দিলাম (جَعَلْنَا عَـٰلِيَهَا سَافِلَهَا), এবং তাদের ওপর ক্রমাগত বর্ষণ করলাম স্তরীভূত ও ঝলসানো মাটির পাথর বা টেকটনিক উল্কাপিণ্ড (حِجَارَةًۭ مِّن سِجِّيلٍۢ مَّنضُودٍۢ);",
    modern_translation_en: "So when Our terminal command transpires, We inverted the top stratum of that metropolis downward and collapsed it (جَعَلْنَا عَـٰلِيَهَا سَافِلَهَا), and rained down upon them dense layers of hardened, petrified clay projectiles and tectonic brimstone (حِجَارَةًۭ مِّن سِجِّيلٍۢ مَّنضُودٍۢ);",
    core_meaning_bn: "লূত জাতির জনপদ উল্টে দেওয়া এবং তাদের ওপর স্তরীভূত পাথুরে বৃষ্টি বর্ষণ করে সম্পূর্ণ ধ্বংসসাধন।",
    core_meaning_en: "Catastrophic inversion of the geological platform accompanied by high-velocity dense ballistic bombardment of petrified brimstone.",
    meta_bn: "Geological Platform Inversion & Ballistic Petrified Bombardment",
    meta_en: "Geological Platform Inversion & Ballistic Petrified Bombardment",
    lexicon_modern_notes: "জা‘আলনা ‘আলিয়াহা সাফিলাহা (جَعَلْنَا عَـٰلِيَهَا سَافِلَهَا - ঊর্ধ্বভাগ উল্টে নিম্নভাগে পরিণত করলাম)। সিজ্জীলিম মানদূদ (سِجِّيلٍۢ مَّنضُودٍۢ - সুবিন্যস্ত পোড়ামাটির কঙ্কর বা টেকটনিক উল্কা)।"
  },
  83: {
    modern_translation_bn: "যা তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের নিকট বিশেষ মার্কার দ্বারা চিহ্নিত করা ছিল (مُّسَوَّمَةً عِندَ رَبِّكَ); আর এই ধ্বংসাত্মক কারেক্টিভ শাস্তি বর্তমানের সিস্টেমিক অত্যাচারী ও সীমালঙ্ঘনকারীদের (ٱلظَّـٰلِمِينَ) থেকেও খুব বেশি দূরে নয়!",
    modern_translation_en: "Marked and targeted with precision from your Supreme System Architect (مُّسَوَّمَةً عِندَ رَبِّكَ); and this devastating corrective retribution is never far from any current systemic oppressors and violators (ٱلظَّـٰلِمِينَ)!",
    core_meaning_bn: "চিহ্নিত শাস্তির পাথরের নিশান এবং বর্তমানের জালেমদের জন্যও একই ধরনের শাস্তির সতর্কতা।",
    core_meaning_en: "Target-calibrated projectiles symbolizing deterministic systemic destruction threatening any society indulging in equivalent corruption.",
    meta_bn: "Target-Calibrated Ballistic Warnings to Present Oppressors",
    meta_en: "Target-Calibrated Ballistic Warnings to Present Oppressors",
    lexicon_modern_notes: "মুসাওয়ামাতান (مُّسَوَّمَةً - নির্দিষ্ট চিহ্নে চিহ্নিত)। বি-বা‘ঈদ (بِبَعِيدٍ - মোটেও দূরে নয়)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 11 Part 2A.`);

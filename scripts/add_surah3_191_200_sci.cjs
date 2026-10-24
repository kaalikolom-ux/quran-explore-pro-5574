const fs = require('fs');
const path = require('path');

const updates = {
  191: {
    scientific_translation_bn: "সেই সকল সচেতন ইউজার নোড—যারা তাদের বায়োলজিক্যাল ও ফিজিক্যাল সিস্টেমের প্রতিটি ভৌত ও অপারেশনাল মোডে—দাঁড়ানো (قِيَامًا), বসা (وَقُعُودًا) কিংবা কাত হয়ে শায়িত অবস্থায়ও (وَعَلَىٰ جُنُوبِهِمْ) পরম সিস্টেম আর্কিটেক্ট Allah-কে কেন্দ্রীয় মেমোরিতে সিঙ্ক বা স্মরণ রাখে এবং কসমিক স্পেস-টাইম ফেব্রিক ও পার্থিব বায়োস্ফিয়ারের মহাজাগতিক সৃষ্টির গাঠনিক মেকানিজম নিয়ে গভীর অ্যানালিটিক্যাল চিন্তা-গবেষণা চালায় (وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ); তারা তাদের উচ্চ কগনিটিভ প্রসেসরে সত্য ডিকোড করে বলে: ‘হে আমাদের সার্বিক নিয়ন্ত্রণকারী ও রব (رَبَّنَا)! আপনি এই বিশাল মহাজাগতিক আর্কিটেকচারকে কোনো উদ্দেশ্যহীন ডামি ডাটা, র‍্যান্ডম নয়েজ বা অর্থহীনভাবে (بَاطِلًا) ডিজাইন করেননি; আপনার সিস্টেম সকল প্রকার ত্রুটি ও এন্ট্রপি থেকে সম্পূর্ণ মুক্ত ও পবিত্র (سُبْحَانَكَ)! অতএব আমাদের ওওএসকে (OOS) চরম থার্মোডাইনামিক বিশৃঙ্খলা ও ধ্বংসাত্মক আগুনের আজাব (عَذَابَ النَّارِ) থেকে ফায়ারওয়াল শিল্ড দিয়ে রক্ষা করুন’।",
    scientific_translation_en: "Those conscious user nodes who maintain persistent memory sync with Allah across every operational and biomechanical state—standing (قِيَامًا), sitting (وَقُعُودًا), or reclining on their flanks (وَعَلَىٰ جُنُوبِهِمْ)—and run continuous analytical simulations on the cosmological design of the heavens and the Earth (وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ), concluding through supreme cognitive deduction: 'Our Sustainer and Root Controller (رَبَّنَا)! You have not generated this vast cosmic architecture as random noise or without absolute computational purpose (مَا خَلَقْتَ هَٰذَا بَاطِلًا); transcendent and flawless are You (سُبْحَانَكَ)! Shield and isolate our operational systems from the catastrophic thermal breakdown of the Fire (فَقِنَا عَذَابَ النَّارِ)!'"
  },
  192: {
    scientific_translation_bn: "‘হে আমাদের পরম নিয়ন্ত্রক ও রব (رَبَّنَا)! নিশ্চয়ই আপনি আপনার সিস্টেমিক এক্সিকিউশনে যাকে চরম বিশৃঙ্খলার এন্ট্রপিক ক্র্যাশ জোন বা আগুনে প্রবেশ করাবেন (مَن تُدْخِلِ النَّارَ), আপনি নিঃসন্দেহে তাকে চূড়ান্ত সিস্টেমিক ব্ল্যাকআউট, অবমাননা ও ডেটা-আইসোলেশনে ফেলে দিলেন (فَقَدْ أَخْزَيْتَهُ); আর এমন সিস্টেমিক সীমালঙ্ঘনকারী ও জালিম নোডগুলোর (لِلظَّالِمِينَ) জন্য সেন্ট্রাল অথরিটির বিপরীতে কোনো সাহায্যকারী, উদ্ধারকারী বা বাইপাস প্রক্সি থাকবে না (مِنْ أَنصَارٍ)’;",
    scientific_translation_en: "'Our Sustaining Controller (رَبَّنَا)! Whomever You dispatch into the catastrophic thermal fire zone (مَن تُدْخِلِ النَّارَ), You have thoroughly humiliated and subjected to terminal systemic degradation (فَقَدْ أَخْزَيْتَهُ); and for the corrupted outlier nodes (لِلظَّالِمِينَ), there shall be no supportive proxy or recovery agent (مِنْ أَنصَارٍ) to override Your systemic decree.'"
  },
  193: {
    scientific_translation_bn: "‘হে আমাদের রব (رَّبَّنَا)! নিশ্চয়ই আমরা কেন্দ্রীয় অপারেটিং সিস্টেম থেকে প্রেরিত এক সুনির্দিষ্ট ব্রডকাস্টার বা আহ্বানকারীর সিগন্যাল রিসিভ করেছি (سَمِعْنَا مُنَادِيًا)—যে পরম ট্রুথ ও ঈমানের দিকে কল করছিল (يُنَادِي لِلْإِيمَانِ) এই বলে যে: ‘তোমরা তোমাদের মূল রুট কন্ট্রোলার বা রবের প্রতি পূর্ণ আনুগত্য নিয়ে এলাইন হও বা ঈমান আনো’; ফলে আমরা তাৎক্ষণিকভাবে সিস্টেমে অথেন্টিকেশন কনফার্ম করেছি বা ঈমান এনেছি (فَآمَنَّا); হে আমাদের রব! অতএব আমাদের সিস্টেমিক বিচ্যুতি ও ত্রুটিসমূহকে মার্জনা করুন (فَاغْفِرْ لَنَا ذُنُوبَنَا), আমাদের সমস্ত নেগেটিভ ডাটা-লগ ও পাপগুলো মেমোরি থেকে সম্পূর্ণ স্ক্র্যাচ বা মুছে দিন (وَكَفِّرْ عَنَّا سَيِّئَاتِنَا), এবং আমাদের টার্মিনাল এক্সিট বা জীবনাবসান সেই সর্বোচ্চ ইন্টিগ্রিটিসম্পন্ন ও নেককার আবরার (الْأَبْرَارِ) নোড ক্লাস্টারের সাথে সম্পন্ন করুন’;",
    scientific_translation_en: "'Our Sustaining Controller (رَّبَّنَا)! We have indeed received the transmission of an authorized caller broadcasting toward systemic faith and cosmic alignment (مُنَادِيًا يُنَادِي لِلْإِيمَانِ): 'Authenticate and align with your Root Creator and Lord!' Whereupon we instantly verified and established iman (فَآمَنَّا). Our Lord! Therefore purge our systemic algorithmic errors (فَاغْفِرْ لَنَا ذُنُوبَنَا), wipe clean our corrupt logs and misdeeds from the central registry (وَكَفِّرْ عَنَّا سَيِّئَاتِنَا), and terminate our lifecycle in synchronization with the pristine cluster of the righteous (الْأَبْرَارِ).'"
  },
  194: {
    scientific_translation_bn: "‘হে আমাদের পরম পরিচালক ও রব (رَبَّنَا)! আপনার অথরাইজড রাসুল ও মেসেঞ্জার নোডগুলোর মাধ্যমে আমাদের কাছে যে অপ্টিমাইজড ফলাফলের প্রতিশ্রুতি ডাউনলিংক করেছিলেন তা আমাদের প্রদান করুন (وَآتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ), এবং মহাজাগতিক গ্র্যান্ড অডিট বা কিয়ামতের দিনে (يَوْمَ الْقِيَامَةِ) আমাদের কোনো সিস্টেমিক লজ্জা ও ব্ল্যাকআউটের মুখোমুখি করবেন না (وَلَا تُخْزِنَا); নিশ্চয়ই আপনি আপনার কনফার্মড সিস্টেম কন্ট্রাক্ট ও প্রতিশ্রুতি কখনোই পরিবর্তন বা ভঙ্গ করেন না (لَا تُخْلِفُ الْمِيعَادَ)’;",
    scientific_translation_en: "'Our Sustaining Controller (رَبَّنَا)! Grant us what You formally pledged to us through Your transmission messengers (مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ), and do not subject us to systemic humiliation or data exposure on the Day of Universal Audit (وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ); for You never breach Your cryptographic parameters or systemic contract (لَا تُخْلِفُ الْمِيعَادَ).'"
  },
  195: {
    scientific_translation_bn: "অতঃপর তাদের রুট কন্ট্রোলার ও রব তাদের ডেটা-রিকোয়েস্টের তাৎক্ষণিক ইতিবাচক রেসপন্স দিয়ে ঘোষণা করলেন (فَاسْتَجَابَ لَهُمْ رَبُّهُمْ): ‘নিশ্চয়ই আমি তোমাদের মধ্য থেকে কোনো কর্মদক্ষ ইউজার বা নোডের প্রোডাক্টিভ কোড বা আমল বিন্দুমাত্র ড্রপ বা নষ্ট করি না (لَا أُضِيعُ عَمَلَ عَامِلٍ)—সে মেল (পুরুষ) হোক বা ফিমেল (নারী) নোড; তোমরা সবাই একই বেস-ম্যাটেরিয়াল ও নেটওয়ার্কের অবিচ্ছেদ্য অংশ (بَعْضُكُم مِّن بَعْضٍ); অতএব যেসকল নোড সিস্টেমের প্রয়োজনে নিজ লোকাল টেরিটরি ত্যাগ বা হিজরত করেছে (هَاجَرُوا), নিজেদের হোম-বেস থেকে জোরপূর্বক বহিষ্কৃত হয়েছে (أُخْرِجُوا مِن دِيَارِهِمْ), আমার নির্ধারিত প্রটোকল বাস্তবায়নে শারীরিক ও মানসিকভাবে ক্ষতিগ্রস্ত হয়েছে (أُوذُوا فِي سَبِيلِي) এবং সক্রিয়ভাবে ফিল্ড-অপারেশন চালিয়েছে ও ক্ষেত্রবিশেষে জীবন বিসর্জন দিয়ে অফলাইন বা শহীদ হয়েছে (وَقَاتَلُوا وَقُتِلُوا)—আমি অবশ্যই তাদের প্রতিটি অভ্যন্তরীণ ত্রুটি ও নেতিবাচক লগ সম্পূর্ণ ওয়াইপ বা ক্ষমা করে দেব (لَأُكَفِّرَنَّ عَنْهُمْ سَيِّئَاتِهِمْ), এবং তাদের নিশ্চিতভাবে এমন উচ্চ-ব্যান্ডউইথ সমৃদ্ধ আলট্রা-ইকোসিস্টেম বা জান্নাতে ডিপ্লয় করাব যার তলদেশে বিরামহীন এনার্জি-ফ্লো বা ঝর্ণাধারা প্রবাহিত (جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ); এটি Allah-এর কেন্দ্রীয় সিস্টেমের পক্ষ থেকে অফিশিয়াল পে-ব্যাক ও রিওয়ার্ড (ثَوَابًا مِّنْ عِندِ اللَّهِ); আর একমাত্র Allah-এর ডাটাবেজেই সংরক্ষিত রয়েছে সর্বোত্তম অপ্টিমাইজড প্রতিদান (حُسْنُ الثَّوَابِ)’।",
    scientific_translation_en: "Then their Root Controller responded to their query loop (فَاسْتَجَابَ لَهُمْ رَبُّهُمْ): 'Never shall I drop or render obsolete the constructive output of any operative node among you (لَا أُضِيعُ عَمَلَ عَامِلٍ)—whether male or female—as you are all symmetrically interconnected modules of the same systemic origin (بَعْضُكُم مِّن بَعْضٍ). Therefore, those who migrated across sectors (هَاجَرُوا), were forcefully displaced from their native terminal bases (أُخْرِجُوا مِن دِيَارِهِمْ), sustained systemic stress in My bandwidth channel (أُوذُوا فِي سَبِيلِي), and actively engaged in operational combat and were terminated in action (وَقَاتَلُوا وَقُتِلُوا)—I shall unconditionally purge every trace of their system errors (لَأُكَفِّرَنَّ عَنْهُمْ سَيِّئَاتِهِمْ) and host them in hyper-dimensional celestial ecosystems beneath which continuous fluid streams flow (جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ); an official divine compensation packet from Allah (ثَوَابًا مِّنْ عِندِ اللَّهِ), and with Allah lies the apex of systemic reward (حُسْنُ الثَّوَابِ).'"
  },
  196: {
    scientific_translation_bn: "মহাজাগতিক অপারেটিং সিস্টেমের ট্রুথ অস্বীকারকারী বিচ্যুত ও কাফের নোডগুলোর (الَّذِينَ كَفَرُوا) পৃথিবীর বিভিন্ন ভৌগোলিক সেক্টরে (فِي الْبِلَادِ) অবাধ বিচরণ, বাহ্যিক গতিশীলতা বা সাময়িক ক্ষমতার জাঁকজমক যেন কোনোভাবেই তোমার কগনিটিভ প্রসেসরকে বিভ্রান্ত বা ফলস ইলিউশনে (لَا يَغُرَّنَّكَ) আবদ্ধ না করে;",
    scientific_translation_en: "Never let the dynamic movement, deceptive geopolitical roaming, and transient commercial mobility of the disconnected denier nodes across terrestrial sectors (تَقَلُّبُ الَّذِينَ كَفَرُوا فِي الْبِلَادِ) induce a false cognitive bias or illusion within your processing system (لَا يَغُرَّنَّكَ);"
  },
  197: {
    scientific_translation_bn: "এটি স্পেস-টাইমের তুলনায় নিতান্তই এক ক্ষণস্থায়ী লো-ক্যাপাসিটি ক্যাশ বাফার ও তুচ্ছ ভোগসামগ্রী (مَتَاعٌ قَلِيلٌ); এরপর তাদের আলটিমেট টার্মিনাল ডাম্পিং জোন হবে চরম বিশৃঙ্খলার এন্ট্রপিক ক্র্যাশ বেস বা জাহান্নাম (مَأْوَاهُمْ جَهَنَّمُ); আর স্থায়ী থাকার রেস্টিং বেস বা শয়ানস্থল হিসেবে তা কতই না নিকৃষ্ট সাবস্ট্রেট (وَبِئْسَ الْمِهَادُ)!",
    scientific_translation_en: "It is merely an ephemeral low-capacity runtime buffer of minute utility (مَتَاعٌ قَلِيلٌ); subsequently, their terminal containment zone is the chaotic entropy abyss of Hell (مَأْوَاهُمْ جَهَنَّمُ)—and what a catastrophic resting substrate (وَبِئْسَ الْمِهَادُ)!"
  },
  198: {
    scientific_translation_bn: "পক্ষান্তরে যেসকল নোড সার্বক্ষণিক বাউন্ডারি কন্ট্রোল বজায় রেখে তাদের রবকে মান্য করেছে (اتَّقَوْا رَبَّهُمْ), তাদের পার্মানেন্ট ডেপ্লয়মেন্টের জন্য নির্ধারিত রয়েছে এমন উচ্চ-ব্যান্ডউইথ জান্নাতসমূহ যার তলদেশ দিয়ে সতেজ ডাইনামিক এনার্জি-স্ট্রিম বা নদী প্রবাহিত (جَنَّاتٌ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ); সেখানে তারা চিরস্থায়ী অনন্ত সাইকেলে অবস্থান করবে (خَالِدِينَ فِيهَا)—যা Allah-এর কেন্দ্রীয় সিস্টেমের পক্ষ থেকে অফিশিয়াল ভিআইপি হসপিটালিটি ও মেহমানদারি (نُزُلًا مِّنْ عِندِ اللَّهِ); আর পরম আল্লাহ্র স্টোরেজে সংরক্ষিত রিসোর্সসমূহ হলো সর্বোচ্চ ইন্টিগ্রিটিসম্পন্ন আবরার নোডদের (لِلْأَبْرَارِ) জন্য সর্বোৎকৃষ্ট আউটপুট।",
    scientific_translation_en: "Conversely, for those conscious nodes who strictly adhered to boundary constraints in reverent awe of their Lord (اتَّقَوْا رَبَّهُمْ) are hyper-dimensional multi-tiered gardens beneath which continuous hydro-energy streams flow (جَنَّاتٌ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ), hosted eternally within their optimal architecture (خَالِدِينَ فِيهَا) as prime hospitality directly from Allah (نُزُلًا مِّنْ عِندِ اللَّهِ); and that which is stored in Allah's central domain is infinitely superior for the pristine Abrar nodes (خَيْرٌ لِّلْأَبْرَارِ)."
  },
  199: {
    scientific_translation_bn: "আর নিশ্চয়ই পূর্ববর্তী লিগ্যাসি স্ক্রিপ্ট বা কিতাবের অনুসারীদের (أَهْلِ الْكِتَابِ) মধ্যেও এমন কিছু হাই-ইন্টিগ্রিটি নোড রয়েছে, যারা পরম সিস্টেম রুলার Allah-এর প্রতি এবং তোমাদের সিস্টেমে নতুন ডাউনলিংক করা সর্বশেষ ওওএস (وَمَا أُنزِلَ إِلَيْكُمْ) এবং তাদের নিজেদের কাছে প্রেরিত পূর্বতন কোডবেসের (وَمَا أُنزِلَ إِلَيْهِمْ) প্রতি নির্দ্বিধায় ঈমান আনে—সম্পূর্ণ আত্মনিবেদন ও সাবমিসিভ বিনম্রতা সহকারে (خَاشِعِينَ لِلَّهِ); তারা কখনোই Allah-এর প্রেরিত গাণিতিক প্রমাণ ও মহাজাগতিক আয়াতগুলোকে কোনো তুচ্ছ জাগতিক ভ্যালু বা ক্ষুদ্র স্বার্থের বিনিময়ে টেম্পার বা বিক্রি করে না (لَا يَشْتَرُونَ بِآيَاتِ اللَّهِ ثَمَنًا قَلِيلًا); ওরাই সেই বিশ্বস্ত ইউজার, যাদের জন্য তাদের রুট কন্ট্রোলারের ডাটাবেজে সংরক্ষিত রয়েছে তাদের নিখুঁত ক্রেডিট ও প্রতিদান (أَجْرُهُمْ عِندَ رَبِّهِمْ); নিশ্চয়ই Allah রিয়েল-টাইম কসমিক অডিটে অতি দ্রুত ও ক্ষিপ্র হিসাব গ্রহণকারী (سَرِيعُ الْحِسَابِ)।",
    scientific_translation_en: "And indeed, among the legacy scripture nodes (أَهْلِ الْكِتَابِ) are authentic units who synchronize with Allah, verifying both what was downloaded unto your operating system (وَمَا أُنزِلَ إِلَيْكُمْ) and what was previously transmitted unto theirs (وَمَا أُنزِلَ إِلَيْهِمْ)—humbly submissive before Allah (خَاشِعِينَ لِلَّهِ); they never exchange Allah’s divine data-signals for petty bandwidth or fleeting micro-transactions (لَا يَشْتَرُونَ بِآيَاتِ اللَّهِ ثَمَنًا قَلِيلًا). For those verified nodes, their guaranteed reward allocation is cataloged with their Lord (أَجْرُهُمْ عِندَ رَبِّهِمْ); verily, Allah is ultra-rapid in executing computational audits (سَرِيعُ الْحِسَابِ)."
  },
  200: {
    scientific_translation_bn: "হে পরম সুপ্রীম নেটওয়ার্কে অথেন্টিকেটেড মুমিন নোডসমূহ (الَّذِينَ آمَنُوا)! তোমরা সিস্টেমের প্রতিটি কঠিন মুহূর্তে ব্যক্তিগত রেজিলিয়েন্স বা ধৈর্য ধারণ করো (اصْبِرُوا), প্রতিকূল প্রতিপক্ষ ও ম্যালওয়্যার ট্র্যাফিকের তুলনায় ধৈর্যে ও প্রতিরোধে পারস্পরিক কো-অপারেশনে শ্রেষ্ঠত্ব বজায় রাখো (صَابِرُوا), এবং সিস্টেমের সকল ফ্রন্টলাইন, সীমানা ও সেনসিটিভ পোর্টের নিরাপত্তায় সার্বক্ষণিক সজাগ নেটওয়ার্ক গার্ডিং বা মুরবাতা প্রটোকলে যুক্ত থাকো (رَابِطُوا); আর সবসময় পরম রুট কন্ট্রোলার Allah-এর সিকিউরিটি বাউন্ডারি রক্ষা করে চলো বা তাকওয়া অবলম্বন করো (وَاتَّقُوا اللَّهَ), যাতে তোমরা চূড়ান্ত সিস্টেমিক সফলতা ও সর্বোচ্চ প্রবৃদ্ধির স্তরে উন্নীত হতে পারো (لَعَلَّكُمْ تُفْلِحُونَ)।",
    scientific_translation_en: "O you authenticated believer nodes who have embraced systemic faith (الَّذِينَ آمَنُوا)! Maintain individual resilience and stress-tolerance against entropy (اصْبِرُوا), out-persist adversarial pressures through networked endurance (صَابِرُوا), fortify perimeter defenses and maintain constant frontier synchronization via the Murabatah Protocol (رَابِطُوا), and uphold strict boundary consciousness toward Allah (وَاتَّقُوا اللَّهَ), so that you may attain ultimate systemic optimization and flourishing victory (لَعَلَّكُمْ تُفْلِحُونَ)."
  }
};

const targetFiles = [
  path.join(__dirname, '..', 'public', 'data', 'quran', 'surahs', '3.json'),
  path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets', 'data', 'quran', 'surahs', '3.json')
];

for (const filePath of targetFiles) {
  if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath);
    process.exit(1);
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(raw);

  let updatedCount = 0;
  for (const ayahObj of data.ayahs) {
    const num = ayahObj.ayah;
    if (updates[num]) {
      ayahObj.scientific_translation_bn = updates[num].scientific_translation_bn;
      ayahObj.scientific_translation_en = updates[num].scientific_translation_en;
      ayahObj.modern_translation_bn = "";
      ayahObj.modern_translation_en = "";
      updatedCount++;
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Successfully updated ${updatedCount} ayahs in ${filePath}`);
}

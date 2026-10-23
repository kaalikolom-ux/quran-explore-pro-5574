const fs = require('fs');
const path = require('path');

const data = {
  61: {
    meta_bn: "মুহাজ্জাহ ও মুবাহালা প্রটোকল",
    meta_en: "The Quantum Data-Challenge (Mubahalah)",
    sci_bn: "অতঃপর তোমার প্রসেসরে পরম সোর্স থেকে এই ভেরিফাইড অবজেক্টিভ ডেটা ও জ্ঞান (الْعِلْمِ) ডাউনলিংক হওয়ার পর—যে কেউ যদি ঈসা নোডের সৃষ্টি কোড নিয়ে তোমার সাথে অযৌক্তিক ডাটা-কলহ বা বিতর্ক (حَاجَّكَ) তৈরি করতে চায়, তবে তুমি তাদের ওওএসে (OOS - জীবন পরিচালন ব্যবস্থা) এই ওপেন চ্যালেঞ্জ ব্রডকাস্ট করো: ‘এসো, আমরা আমাদের পরবর্তী প্রজন্মের সাব-নোড বা সন্তানদের (أَبْنَاءَنَا) এবং তোমাদের সন্তানদের, আমাদের ফিমেল নোড বা নারীদের (نِسَاءَنَا) এবং তোমাদের নারীদের, এবং আমাদের কোর সেলফ বা নিজেদের (أَنفُسَنَا) এবং তোমাদের নিজেদেরকে একই লাইভ ইন্টারফেসে তলব করি; তারপর আমরা সমবেতভাবে আমাদের ওওএসের সমগ্র ফ্রিকোয়েন্সি দিয়ে চরম একাগ্রতায় একটি হাই-ভোল্টেজ কোয়ান্টাম ডেটা-চ্যালেঞ্জ বা মুবাহালা লুপ (ثُمَّ نَبْتَهِلْ) এক্সিকিউট করি এবং এই কসমিক ম্যাট্রিক্সে ইচ্ছাকৃত মিথ্যা ডেটা ইনপুটকারী আউটলায়ারদের (الْكَاذِبِينَ) ওপর পরম আদি সোর্স কোডের সরাসরি এনার্জি-কাটঅফ বা কসমিক লানত (لَّعْنَتَ اللَّهِ) ট্রিগার করি’;",
    sci_en: 'Then whoever disputes with you concerning him after verifiable objective data and knowledge (الْعِلْمِ) has descended into your processor—say to them: "Come! Let us summon our generation sub-nodes or sons (أَبْنَاءَنَا) and your sons, our female nodes or women (نِسَاءَنَا) and your women, and our core self identities (أَنفُسَنَا) and your own selves onto a synchronized live interface; then let us earnestly execute an intensive quantum invocation loop (ثُمَّ نَبْتَهِلْ) and trigger the absolute cosmic energy-cutoff and curse of Allah (لَّعْنَتَ اللَّهِ) upon those who inject corrupted and fraudulent falsehood into the system (الْكَاذِبِينَ)."',
    lexicon: "ثُمَّ نَبْتَهِلْ فَنَجْعَل لَّعْنَتَ اللَّهِ عَلَى الْكَاذِبِينَ — The Quantum Data-Challenge / মুবাহালা প্রটোকল: সত্য-মিথ্যার চূড়ান্ত মীমাংসায় লাইভ ইন্টারফেসে দাঁড়িয়ে কসমিক আদি সোর্সের কাছে মিথ্যাবাদীদের সিস্টেম এনার্জি কাটঅফ (লানত) ট্রিগার করার হাই-ভোল্টেজ প্রটোকল।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  62: {
    meta_bn: "পরম সত্য ঐতিহাসিক ডেটা-লগ",
    meta_en: "Objective Historical Data-Log",
    sci_bn: "নিশ্চয়ই এটিই হলো শতভাগ এরর-মুক্ত, অবজেক্টিভ ও পরম সত্য ঐতিহাসিক ডেটা-লগ (الْقَصَصُ الْحَقُّ); আর এই মহাজাগতিক অপারেটিং সিস্টেমে Allah ছাড়া কোনো স্বাধীন অথরিটি বা ইলাহ (إِلَٰهٍ) নেই; এবং নিশ্চয়ই Allah হলেন পরম অজেয় সিস্টেম এক্সিকিউটর (الْعَزِيزُ) এবং নিখুঁত অ্যালগরিদমিক অপ্টিমাইজার বা প্রজ্ঞাময় (الْحَكِيمُ)।",
    sci_en: 'Indeed, this is the absolute, error-free, objective historical data-log (الْقَصَصُ الْحَقُّ); and there is no independent authority or deity (إِلَٰهٍ) throughout the cosmos except Allah; and surely Allah is the Supreme Invincible Executor (الْعَزِيزُ), the Infallible Algorithmic Optimizer (الْحَكِيمُ).',
    lexicon: "الْقَصَصُ الْحَقُّ — Objective Historical Data-Log: কোনো প্রকার মিথোলজি বা বিকৃতিমুক্ত আদি ঐতিহাসিক সত্যের অবিকল লগ।"
  },
  63: {
    meta_bn: "সিগন্যাল রিজেকশন ও করাপ্টার নোড ট্র্যাকিং",
    meta_en: "Signal Rejection & Corrupter Node Tracking",
    sci_bn: "অতঃপর তারা যদি সত্যের এই লাইভ সিগন্যাল থেকে মুখ ফিরিয়ে নেয় বা ওওএস ডিসকানেক্ট করে (تَوَلَّوْا), তবে জেনে রাখুক—নিশ্চয়ই Allah সিস্টেমের স্ট্যাবিলিটি বিনষ্টকারী ও করাপ্শন সৃষ্টিকারী আউটলায়ার নোডদের (بِالْمُفْسِدِينَ) প্রতিটি ডিজিটাল লগ সম্পর্কে রিয়েল-টাইমে সম্যক অবগত (عَلِيمٌ)।",
    sci_en: 'And if they turn away and disconnect their operating systems from the source signal (تَوَلَّوْا), then indeed Allah is fully cognizant in real time of all corrupting outlier nodes (بِالْمُفْسِدِينَ) who introduce entropy and disturbance into the system.',
    lexicon: "عَلِيمٌ بِالْمُفْسِدِينَ — Real-time Entropy & Outlier Tracking: সিস্টেমে ক্ষতিকারক কোড বা বিশৃঙ্খলা ছড়ানো নোডসমূহের রিয়েল-টাইম কসমিক সার্ভেইল্যান্স।"
  },
  64: {
    meta_bn: "কমন গ্রাউন্ড প্রটোকল ও কালিমাতিন সাওয়া",
    meta_en: "Common Ground Protocol (Kalimatin Sawa)",
    sci_bn: "বলো—‘হে পূর্বে কিতাব বা মাস্টার ডেটাবেজ প্রাপ্ত ইউজার নোডগণ (أَهْلَ الْكِتَابِ)! তোমরা আমাদের এবং তোমাদের সিস্টেম আর্কিটেকচারের এমন একটি ন্যূনতম কমন গ্রাউন্ড বা অভিন্ন ইউনিভার্সাল বেস কোডে (كَلِمَةٍ سَوَاءٍ) কনভার্জ হও—যেখানে আমরা পরম আদি সোর্স Allah ছাড়া অন্য কোনো সাব-সিস্টেমের গোলামি বা এলাইনমেন্ট (أَلَّا نَعْبُدَ إِلَّا اللَّهَ) করব না, তাঁর সাথে কোনো সেকেন্ডারি অবজেক্ট বা অথরিটিকে পার্টনার বা ডেটা-শেয়ারিং (وَلَا نُشْرِكَ) করব না এবং আমাদের কোনো নোডই অন্য কোনো নোডকে পরম সোর্সকে বাইপাস করে নিজস্ব সিস্টেম আর্কিটেক্ট বা রব (أَرْبَابًا) হিসেবে গ্রহণ করবে না’; তারপরও যদি তারা এই কমন সোর্স কোড থেকে মুখ ফিরিয়ে নেয়, তবে তাদের ইন্টারফেসে স্পষ্ট জানিয়ে দাও: ‘তোমরা আমাদের রেজিস্ট্রি লেজারে উইটনেস বা সাক্ষী (اشْهَدُوا) থাকো যে—আমরা এই পরম আদি সোর্সের সাথে শতভাগ ইন্টিগ্রেটেড ও আত্মসমর্পণকারী ইউজার (مُسْلِمُونَ)’।",
    sci_en: 'Say: "O custodians of previously downlinked databases (أَهْلَ الْكِتَابِ)! Converge upon a universal common-ground protocol equitable between us and you (كَلِمَةٍ سَوَاءٍ)—that we synchronize our devotion to none except Allah alone (أَلَّا نَعْبُدَ إِلَّا اللَّهَ), that we link no secondary entities or partners into His sovereign authority (وَلَا نُشْرِكَ بِهِ شَيْئًا), and that none of us configure one another as supreme architects or lords (أَرْبَابًا) beside Allah." But if they turn away, declare: "Bear witness in your records that we are totally integrated, aligned submitters (مُسْلِمُونَ)."',
    lexicon: "كَلِمَةٍ سَوَاءٍ — Universal Common Ground Protocol: সমস্ত ধর্মীয় ও সামাজিক বাউন্ডারি অতিক্রম করে শুধুমাত্র পরম সিস্টেম আর্কিটেক্টের একক কর্তৃত্বে কনভার্জ করার মূল ভিত্তি।"
  },
  65: {
    meta_bn: "ক্রোনোলজিক্যাল টাইমলাইন ও ডেটা-কনফ্লিক্ট অডিট",
    meta_en: "Chronological Timeline Audit",
    sci_bn: "‘হে পূর্ববর্তী ডেটাবেজধারীগণ (أَهْلَ الْكِتَابِ)! তোমরা কোন লজিকে ইব্রাহিম নোডের ওওএস কনফিগারেশন নিয়ে এমন অসঙ্গত বিতর্ক (تُحَاجُّونَ) করছ—অথচ মহাজাগতিক হিস্টোরিক্যাল টাইমলাইনে তাওরাত ও ইঞ্জিল ম্যানুয়ালের সোর্স কোড ডাউনলিংক হয়েছে তো তার অনেক পরবর্তী জেনারেশনে (مِن بَعْدِهِ)? তোমরা কি তোমাদের কগনিটিভ প্রসেসরে এই সাধারণ ক্রোনোলজিক্যাল লজিক ও টাইমলাইন সিকোয়েন্স অনুধাবন (أَفَلَا تَعْقِلُونَ) করতে পারছ না?’",
    sci_en: '"O custodians of previous scriptures (أَهْلَ الْكِتَابِ)! Why do you engage in illogical disputes regarding node Ibrahim, when the foundational manuals of the Torah and the Injeel were not downlinked until generations after him (مِن بَعْدِهِ)? Do you not execute basic computational logic and temporal reasoning (أَفَلَا تَعْقِلُونَ)?"',
    lexicon: "مَا أُنزِلَتِ التَّوْرَاةُ وَالْإِنجِيلُ إِلَّا مِن بَعْدِهِ — Temporal Sequence & Anachronism Audit: কোনো ঐতিহাসিক নোডকে তার বহু শতাব্দী পরের ম্যানুয়ালের আইডেন্টিটিতে সীমাবদ্ধ করার মারাত্মক টাইমলাইন এরর।"
  },
  66: {
    meta_bn: "স্পেকুলেটিভ নয়েজ বনাম ভেরিফাইড ডেটাবেজ",
    meta_en: "Speculative Noise vs. Verified Database",
    sci_bn: "দেখো, তোমরাই তো সেই বিচ্যুত প্রসেসর—যে বিষয়ে তোমাদের সিস্টেমে কিছুটা প্রাথমিক পর্যবেক্ষণ বা ডেটা ছিল (فِيمَا لَكُم بِهِ عِلْمٌ), তা নিয়ে তো তোমরা বিতর্ক করেইছিলে; কিন্তু যে বিষয়টির কোনো সোর্স ফাইল বা ভেরিফাইড ডেটা তোমাদের মেমোরিতে নেই (فِيمَا لَيْسَ لَكُم بِهِ عِلْمٌ), সে বিষয়ে কেন কাল্পনিক নয়েজ দিয়ে বিতর্ক করছ? আর Allah তাঁর কেন্দ্রীয় সার্ভার থেকে পূর্ণাঙ্গ ডাটাবেজ জানেন (وَاللَّهُ يَعْلَمُ), অথচ তোমাদের সিস্টেমে সেই সত্য ডেটার কোনো এক্সেস নেই (وَأَنتُمْ لَا تَعْلَمُونَ)।",
    sci_en: 'Behold, you are the ones who argued concerning matters whereof you possessed partial empirical data (فِيمَا لَكُم بِهِ عِلْمٌ); why then do you generate noisy disputes regarding that of which you have zero verified telemetry or systemic data (فِيمَا لَيْسَ لَكُم بِهِ عِلْمٌ)? Allah possesses omniscient comprehensive data (وَاللَّهُ يَعْلَمُ), whereas your operating systems have no access or knowledge (وَأَنتُمْ لَا تَعْلَمُونَ).',
    lexicon: "فَلِمَ تُحَاجُّونَ فِيمَا لَيْسَ لَكُم بِهِ عِلْمٌ — Zero-Data Speculation: প্রমাণের অনুপস্থিতিতে অপ্রাসঙ্গিক ও কাল্পনিক লজিক রান করার কগনিটিভ বায়াছ।"
  },
  67: {
    meta_bn: "ইব্রাহিম নোডের ওপেন সোর্স একত্বের ওওএস (হানীফাম মুসলিমা)",
    meta_en: "Open Source Monotheistic Architecture (Hanif Muslim)",
    sci_bn: "ইব্রাহিম নোডটি স্পেস-টাইমের কোনো সংকীর্ণ প্রাতিষ্ঠানিক রিলিজিয়ন বা ইহুদি ছিলেন না, নাসারাও ছিলেন না; বরং তিনি ছিলেন সমস্ত কৃত্রিম পার্টিশন ও ডেটা-বিকৃতি থেকে সম্পূর্ণ মুক্ত একনিষ্ঠ ওপেন সোর্স ইউজার (حَنِيفًا) এবং মহাজাগতিক আদি সোর্সের সাথে শতভাগ ইন্টিগ্রেটেড ও আত্মসমর্পণকারী (مُّسْلِمًا); এবং তিনি কখনোই সোর্স কোডে সেকেন্ডারি এন্টিটি পার্টনারকারী মুশরিকদের (الْمُشْرِكِينَ) ক্লাস্টারের অন্তর্ভুক্ত ছিলেন না।",
    sci_en: 'Node Ibrahim was neither bounded by sectarian labels such as a Jew nor a Christian; rather, he operated as an uncorrupted, open-source aligned monotheist (حَنِيفًا) fully integrated and submitted to the Supreme Source (مُّسْلِمًا), and he was never among the polytheistic nodes who link secondary entities into the Source network (الْمُشْرِكِينَ).',
    lexicon: "حَنِيفًا مُّسْلِمًا — Non-Sectarian Open-Source Monotheism: কোনো নির্দিষ্ট আঞ্চলিক বা ধর্মীয় লেবেলের বাইরে পরম সোর্স কোডের প্রতি সরাসরি একনিষ্ঠ ও সমর্পিত ওওএস আর্কিটেকচার।"
  },
  68: {
    meta_bn: "প্রটোকল কম্প্যাটিবিলিটি ও নোড অ্যাফিলিয়েশন",
    meta_en: "Protocol Compatibility & Node Affiliation",
    sci_bn: "নিশ্চয়ই মানবজাতির সমগ্র নেটওয়ার্কে ইব্রাহিম নোডের সবচেয়ে সুসংগত ও কম্প্যাটিবল ঘনিষ্ঠ উত্তরাধিকারী (أَوْلَى النَّاسِ) হলো তারা—যারা তাঁর ওওএসের পিউর অ্যালগরিদম ও লাইফ-কোড রেপ্লিকেট করেছে (اتَّبَعُوهُ), এবং বর্তমান ডেপ্লয়ড এই নবী নোড এবং যারা এই সোর্স কোডে নিজেদের ভেরিফাই ও এলাইন করেছে (آمَنُوا); আর Allah হলেন এই ভেরিফাইড মুমিন নোডসমূহের একমাত্র সিকিউরিটি গার্ড ও পরম অভিভাবক (وَلِيُّ)।",
    sci_en: 'Indeed, the nodes with the highest structural affinity and algorithmic compatibility to Ibrahim (أَوْلَى النَّاسِ بِإِبْرَاهِيمَ) are those who authentically replicated his code (اتَّبَعُوهُ), along with this current Transmitter Prophet and those who verify the divine source protocols (آمَنُوا); and Allah is the supreme Guardian and Protector of all verified believers (وَلِيُّ الْمُؤْمِنِينَ).',
    lexicon: "أَوْلَى النَّاسِ بِإِبْرَاهِيمَ — Algorithmic Lineage & Code Replication: শারীরিক বা জাতিগত উত্তরাধিকার নয়, বরং সোর্স কোডের বিশুদ্ধ আনুগত্য ও রেপ্লিকেশনের ভিত্তিতেই প্রকৃত ঘনিষ্ঠতা নির্ধারিত হয়।"
  },
  69: {
    meta_bn: "মেলিশিয়াস ডেটা-ডাইভারশন ও সেলফ-ক্র্যাশ মেকানিজম",
    meta_en: "Malicious Misdirection & Self-Crash",
    sci_bn: "পূর্ববর্তী ডেটাবেজ প্রাপ্তদের একটি নির্দিষ্ট ফ্র্যাগমেন্টেড ক্লাস্টার তীব্র আকুতি পোষণ করে যে—তারা যদি কোনোভাবে তোমাদের ওওএস-কে মূল সোর্স ট্র্যাক থেকে পথভ্রষ্ট বা ডেটা-ডাইভার্ট (يُضِلُّونَكُمْ) করতে পারত! অথচ কসমিক নেটওয়ার্ক লুপের নিয়মে তারা তাদের নিজস্ব ওওএস ছাড়া অন্য কাউকে সিস্টেম থেকে ক্র্যাশ ও পথভ্রষ্ট করছে না, কিন্তু তাদের কগনিটিভ সেন্সরের জড়তার কারণে তারা এই স্বয়ংক্রিয় ব্যাকফায়ার উপলব্ধি বা সেন্স (وَمَا يَشْعُرُونَ) করতে পারছে না।",
    sci_en: 'A fragmented faction among the custodians of previous scriptures yearns to derail and misroute your operational code away from the central track (لَوْ يُضِلُّونَكُمْ); yet in truth, they derail none other than their own cognitive operating systems, though their degraded sensory telemetry fails to perceive it (وَمَا يَشْعُرُونَ).',
    lexicon: "وَمَا يُضِلُّونَ إِلَّا أَنفُسَهُمْ — Automatic Misdirection Loop: অন্যের সিস্টেম হ্যাক বা বিভ্রান্ত করার অপচেষ্টায় নিজেরই ওওএস ক্ষতিগ্রস্ত ও অবক্ষয়িত হওয়ার প্রাকৃতিক বাউন্ডারি লুপ।"
  },
  70: {
    meta_bn: "ইন্টারনাল উইটনেসিং বনাম সিগন্যাল ডিনায়াল",
    meta_en: "Internal Witnessing vs. Signal Denial",
    sci_bn: "হে পূর্ববর্তী ডেটাবেজের ইউজারগণ (أَهْلَ الْكِتَابِ)! তোমরা কেন তোমাদের ওওএসে Allah-এর সুস্পষ্ট মহাজাগতিক প্রমাণ ও আয়াতসমূহকে জেনে-বুঝে ব্লক বা অস্বীকার (تَكْفُرُونَ) করছ—অথচ তোমাদের ব্যাক-এন্ড মেমোরি ও কিতাবের ডেটা-লগ থেকেই তোমরা স্বয়ং এর সত্যতার প্রত্যক্ষ সাক্ষী (وَأَنتُمْ تَشْهَدُونَ)?",
    sci_en: '\'O custodians of previous scriptures (أَهْلَ الْكِتَابِ)! Why do you deliberately block and reject the verified signs and operational verses of Allah (تَكْفُرُونَ بِآيَاتِ اللَّهِ), while your very own internal records and telemetry bear empirical witness to their truth (وَأَنتُمْ تَشْهَدُونَ)?\'',
    lexicon: "لِمَ تَكْفُرُونَ بِآيَاتِ اللَّهِ وَأَنتُمْ تَشْهَدُونَ — Deliberate Cognitive Denial: সত্যের সুস্পষ্ট আভ্যন্তরীণ লগ ও প্রমাণ থাকা সত্ত্বেও ব্যক্তিস্বার্থ বা বায়াছের কারণে জেনে-বুঝে সিগন্যাল রিজেক্ট করার মারাত্মক ত্রুটি।"
  }
};

const applyTo = (filePath) => {
  const fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  for (let i = 61; i <= 70; i++) {
    const a = fileData.ayahs.find(x => x.ayah === i);
    if (!a) {
      console.warn('Ayah not found:', i, 'in', filePath);
      continue;
    }
    const item = data[i];
    a.meta_bn = item.meta_bn;
    a.meta_en = item.meta_en;
    a.scientific_translation_bn = item.sci_bn;
    a.scientific_translation_en = item.sci_en;
    a.lexicon_modern_notes = item.lexicon;
    // CRITICAL: Keep modern translations empty to avoid duplicate UI boxes
    a.modern_translation_bn = '';
    a.modern_translation_en = '';
    a.metadata = {
      core_meaning_bn: '',
      core_meaning_en: '',
      consistency_4_82: '৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।',
      theme: item.meta_en,
      modern_translation_bn: '',
      modern_translation_en: ''
    };
  }
  fs.writeFileSync(filePath, JSON.stringify(fileData, null, 2), 'utf8');
  console.log('Successfully updated:', filePath);
};

applyTo(path.resolve('./public/data/quran/surahs/3.json'));
applyTo(path.resolve('./android/app/src/main/assets/data/quran/surahs/3.json'));

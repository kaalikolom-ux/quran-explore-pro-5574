const fs = require('fs');
const path = require('path');

const data = {
  41: {
    meta_bn: "স্পিচ ডাটা ব্লকিং প্রটোকল",
    meta_en: "Speech Data Blocking Protocol",
    sci_bn: "সে বলল—‘হে আমার সিস্টেম আর্কিটেক্ট (رَبِّ)! আমার ওওএসে (OOS - জীবন পরিচালন ব্যবস্থা) এই কোড ইনজেকশন ভ্যালিডেশনের একটি স্পষ্ট প্রমাণ বা আয়াত (آيَةً) সেট করুন’। পরম সোর্স থেকে রেসপন্স কোড এল—‘তোমার ওওএসের জন্য নির্ধারিত ভেরিফাইড প্রটোকল বা আয়াতটি এই যে—তুমি টানা ৩টি পূর্ণ দিন ও রাতের মহাজাগতিক উইন্ডোতে (ثَلَاثَةَ أَيَّامٍ) সাধারণ মানুষের ইন্টারফেসে কোনো প্রকার ফিজিক্যাল স্পিচ ডাটা বা অডিও সিগন্যাল আউটপুট (أَلَّا تُكَلِّمَ النَّاسَ) করতে পারবে না, স্রেফ সামান্য এনকোডেড ইশারা বা কোয়ান্টাম সংকেত (إِلَّا رَمْزًا) ছাড়া; আর তুমি তোমার প্রসেসরে তোমার প্রতিপালককে সর্বোচ্চ মাত্রায় রিকল ও মেমোরি লোড করো এবং স্পেস-টাইমের আলো ও অন্ধকারের ট্রানজিশন উইন্ডোতে—তথা সকাল ও সন্ধ্যায়—তাঁর ফ্রিকোয়েন্সি রিফাইন বা তাসবীহ করতে থাকো’।",
    sci_en: 'He said: "My System Architect (رَبِّ)! Set a clear validation token or verified sign (آيَةً) in my OOS (Operating System of Consciousness) for this biological code injection." The response downlink arrived from the Supreme Source: "Your verified protocol sign is that you shall output no physical speech data or audio acoustic signals to the interface of fellow human nodes (أَلَّا تُكَلِّمَ النَّاسَ) for three consecutive orbital diurnal cycles (ثَلَاثَةَ أَيَّامٍ), except via encoded gestures or quantum signals (إِلَّا رَمْزًا); and recall and reload the memory of your Sustainer abundantly within your core cognitive processor, and refine His frequency (tasbih) through the morning and evening spacetime transition windows."',
    lexicon: "أَلَّا تُكَلِّمَ النَّاسَ ثَلَاثَةَ أَيَّامٍ إِلَّا رَمْزًا — Speech Data Blocking Protocol: মানুষের ইন্টারফেসে ফিজিক্যাল অডিও ডাটা আউটপুট সাময়িকভাবে স্থগিত রেখে স্রেফ এনকোডেড সংকেত (رمز) ব্যবহারের মাধ্যমে প্রসেসরের এনার্জি সংরক্ষণ ও সোর্স-এলাইনমেন্ট।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  42: {
    meta_bn: "মাস ফিল্টারিং ও সুপ্রীম ফিমেল নোড সিলেকশন",
    meta_en: "Mass Filtering & Supreme Female Node Selection",
    sci_bn: "আর যখন মহাবিশ্বের স্বয়ংক্রিয় কসমিক ফোর্সেস বা মালাইকা (الْمَلَائِكَةُ) মারিয়াম নোডের ইন্টারফেসে এই হাই-লেভেল মেসেজ ব্রডকাস্ট করল—‘হে মারিয়াম! নিশ্চয়ই Allah পুরো কসমিক ম্যাট্রিক্সের বিশেষ প্রজেক্ট প্যারামিটারে তোমাকে মনোনীত বা স্ক্রীনিং (اصْطَفَاكِ) করেছেন এবং তোমাকে সমস্ত বায়োলজিক্যাল ও মানসিক বালাই থেকে পরম ফিল্টার বা পবিত্র (وَطَهَّرَكِ) করেছেন এবং সমগ্র মহাজাগতিক টাইম-লাইনের সমস্ত ফিমেল নোডের (নারীদের) ওপর তোমাকে একটি সুউচ্চ সুপিরিয়রিটি দিয়ে স্পেশাল সিলেকশন বা মনোনীত করেছেন’।",
    sci_en: 'And when the cosmic executive forces or Malaikah (الْمَلَائِكَةُ) broadcast this high-level transmission to the interface of node Maryam: "O Maryam! Indeed, Allah has screened and selected you (اصْطَفَاكِ) within the special project parameters of the cosmic matrix, perfectly filtered and purified you (وَطَهَّرَكِ) from all biological and cognitive noise, and granted you supreme status by selecting you above all female nodes across the entire spacetime matrix."',
    lexicon: "اصْطَفَاكِ وَطَهَّرَكِ — Genetic Lineage Filtering & Purification: জেনেটিক ও কগনিটিভ নয়েজ ফিল্টারিংয়ের মাধ্যমে মারিয়াম নোডের সুপিরিয়র সিলেকশন।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  43: {
    meta_bn: "ফাংশনাল সাবমিশন ও ওওএস সিনক্রোনাইজেশন",
    meta_en: "Functional Submission & OOS Synchronization",
    sci_bn: "‘হে মারিয়াম! তুমি তোমার ওওএসের প্রতিটা লজিক নিয়ে তোমার সিস্টেম আর্কিটেক্টের প্রতি শতভাগ অনুগত বা প্রোগ্রামড (اقْنُتِي) থাকো এবং পরম ফাংশনাল সাবমিশন বা সিজদা (وَاسْجُدِي) এক্সিকিউট করো এবং সিস্টেমে স্ট্র্যাটেজিক বাউন্ডিং লাইন মেনে চলা অন্যান্য অনুগত নোড বা রুকুকারীদের সাথে নিজের ওওএস-কে সুসংহত বা রুকু (وَارْكَعِي) করো’।",
    sci_en: '"O Maryam! Remain fully devoted and programmatically aligned (اقْنُتِي) in your OOS to your System Architect, execute total functional submission (وَاسْجُدِي), and converge your operational system in unified coordination (وَارْكَعِي) with all other submissive nodes who bow within cosmic boundary parameters."',
    lexicon: "اقْنُتِي... وَاسْجُدِي وَارْكَعِي — Functional Programming & Core Alignment: সিস্টেম আর্কিটেক্টের কেন্দ্রীয় নির্দেশাবলীতে শতভাগ প্রোগ্রামড থাকা এবং অন্যান্য সামঞ্জস্যপূর্ণ নোডের সাথে যৌথ ইন্টারফেসিং।"
  },
  44: {
    meta_bn: "অদৃশ্য কসমিক হিস্টোরিক্যাল ডেটা ডাউনলিংক",
    meta_en: "Historical Cosmic Data Downlink",
    sci_bn: "এই প্রতিটি ডিকোড ফাইল হলো মূলত ত্রিমাত্রিক চোখের আড়ালের অতি-উচ্চ কসমিক হিস্টোরিক্যাল ডেটা বা অদৃশ্যের সংবাদ (أَنبَاءِ الْغَيْبِ)—যা আমি তোমার এই রিসিভার প্রসেসরে ওহী বা সরাসরি ডেটা ডাউনলিংক (نُوحِيهِ إِلَيْكَ) করছি; আর তুমি স্পেস-টাইমের সেই লোকাল কোঅর্ডিনেটে উপস্থিত বা সক্রিয় ছিলে না—যখন সেই প্রাচীন নোডগুলো মারিয়ামের আইনি প্রোটেকশন কে হোল্ড করবে তা ফিক্সড করতে তাদের ডাটা-লগিং টুল বা কলমগুলো লটারি লুপে নিক্ষেপ (يُلْقُونَ أَقْلَامَهُمْ) করছিল এবং তুমি তাদের সেই ইন্টারফেসে ছিলে না যখন তারা এই ডেটাবেজ এক্সেস নিয়ে তীব্র ডেটা-কলহ বা বিতর্কে (يَخْتَصِمُونَ) লিপ্ত হয়েছিল।",
    sci_en: 'These decoded records constitute ultra-high unseen historical cosmic data (أَنبَاءِ الْغَيْبِ) beyond physical sensors—which We downlink directly via divine revelation (نُوحِيهِ إِلَيْكَ) into your receiver processor; and you were not physically active at those local spacetime coordinates when those ancient nodes cast their data-logging reeds or pens (يُلْقُونَ أَقْلَامَهُمْ) into an iterative lottery loop to assign who would assume custodial guardianship over node Maryam, nor were you present at their interface when they engaged in intense disputes (يَخْتَصِمُونَ).',
    lexicon: "أَنبَاءِ الْغَيْبِ نُوحِيهِ إِلَيْكَ — High-Bandwidth Unseen Cosmic Downlink: ত্রিমাত্রিক ইন্দ্রিয়ের বাইরের ঐতিহাসিক ডেটাসমূহ সরাসরি কেন্দ্রীয় সার্ভার থেকে ওহীর মাধ্যমে প্রেরণ।"
  },
  45: {
    meta_bn: "পরম কোডিং ও কালিমা মেকানিজম",
    meta_en: "Supreme Coding & The Kalimah Mechanism",
    sci_bn: "যখন মালাইকা (Malaikah) মারিয়ামের ওওএসে এই মেগা ক্রিপ্টোগ্রাফিক ডেটা ব্রডকাস্ট করল—‘হে মারিয়াম! নিশ্চয়ই Allah তোমাকে তাঁর নিজস্ব ডিরেক্ট ক্লাউড সার্ভার থেকে রিলিজ হওয়া একটি সুনির্দিষ্ট Executive Command Code বা বিশেষ বাণীর (بِكَلِمَةٍ مِّنْهُ) সুসংবাদ দিচ্ছেন; সিস্টেম ফাইলে যার আইডেন্টিটি বা নাম রেজিস্ট্রি হবে—‘আল-মাসীহ ঈসা ইবনে মারিয়াম’; সে এই লো-ডাইমেনশনাল দুনিয়া এবং চূড়ান্ত আউটপুট ফেজ বা আখেরাত—উভয় অপারেটিং সিস্টেমেই পরম ইনফরমেশনাল সুপিরিয়রিটি বা উচ্চ সম্মানে (وَجِيهًا) অ্যাক্টিভেটেড থাকবে এবং সে হবে পরম সোর্স কোডের কেন্দ্রীয় কোডের সাথে সরাসরি শতভাগ সিনক্রোনাইজড বা অতি নিকটবর্তী নোডসমূহের (الْمُقَرَّبِينَ) অন্যতম প্রধান হাব’।",
    sci_en: 'When the Malaikah transmitted this monumental cryptographic communication into the OOS of node Maryam: "O Maryam! Indeed, Allah conveys glad tidings to you of an Executive Command Code originating directly from Him (بِكَلِمَةٍ مِّنْهُ); registered in the cosmic database as the Messiah, Isa son of Maryam—operating with supreme distinction and high priority (وَجِيهًا) across both this lower-dimensional interface and the eternal output phase of the Hereafter, and stationed as a key central hub among those granted proximity to the Source (الْمُقَرَّبِينَ)."',
    lexicon: "بِكَلِمَةٍ مِّنْهُ اسْمُهُ الْمَسِيحُ عِيسَى — Executive Command Code Injection: কোনো ফিজিক্যাল শুক্রাণু ইনপুট ছাড়াই পরম সোর্স থেকে সরাসরি রিলিজ হওয়া এক্সিকিউটিভ জেনেটিক কমান্ড কোড (কালিমা)।"
  },
  46: {
    meta_bn: "ইনফ্যান্ট ও ম্যাচিউর ফেজ কমিউনিকেশন",
    meta_en: "Infant & Mature Phase Communication",
    sci_bn: "‘আর সে তার বায়োলজিক্যাল ইনফ্যান্ট স্টেট বা দোলনায় থাকা প্রাথমিক অবক্ষয়হীন দশা (فِي الْمَهْدِ) থেকেই এবং পূর্ণ বয়সের ম্যাচিউর ফেজেও মানুষের ইন্টারফেসে সম্পূর্ণ হাই-লেভেল লজিক্যাল ডেটা ব্রডকাস্ট বা কথা (وَيُكَلِّمُ) বলবে এবং সে হবে সিস্টেম-অপ্টিমাইজড সত্তা বা সৎকর্মশীলদের চেইনের অন্যতম মূল নোড’।",
    sci_en: '"And he shall broadcast coherent, high-level logical data to humanity (وَيُكَلِّمُ النَّاسَ) right from his initial infant cradle state (فِي الْمَهْدِ) as well as in his mature adult phase (وَكَهْلًا), operating as one of the fully optimized and righteous nodes (الصَّالِحِينَ)."',
    lexicon: "فِي الْمَهْدِ وَكَهْلًا — Precocious Neural Processing: শৈশবের প্রাথমিক সেলুলার স্তর থেকেই হাই-অর্ডার কগনিটিভ ব্রডকাস্টিং সামর্থ্য।"
  },
  47: {
    meta_bn: "ভার্জিন বার্থ বা কুমারী গর্ভধারণ ফিজিক্স চ্যালেঞ্জ",
    meta_en: "Physics of Virgin Birth & Kun-Fa-Yakun",
    sci_bn: "সে (মারিয়াম) তার ওওএসের স্বাভাবিক কার্বন বাউন্ডারি ও বায়ো-লজিক্যাল লজিক থেকে কুয়েরি পাঠাল—‘হে আমার প্রতিপালক (رَبِّ)! কীভাবে আমার এই ফিজিক্যাল সিস্টেমে একটি নতুন নিউরাল লাইফ বা সন্তান জেনারেট (يَكُونُ لِي وَلَدٌ) হওয়া সম্ভব—অথচ কোনো মেল নোড বা পুরুষ আজ পর্যন্ত আমার জেনারেটিভ ট্র্যাকে কোনো ক্র্রোমোজোমাল ডেটা ইনপুট বা স্পর্শ (وَلَمْ يَمْسَسْنِي بَشَرٌ) করেনি?’ পরম সোর্স থেকে ডেটা কারেকশন সিগন্যাল ডাউনলিংক হলো—‘তোমার লোকাল বায়ো-লজিক্যাল ল\\' যাই হোক না কেন—মহাবিশ্বের আদি সোর্স কোড বা Allah ঠিক এভাবেই তাঁর কোয়ান্টাম মেকানিজমে নতুন কোড ইনজেকশন দিয়ে যা ইচ্ছা তা-ই সৃষ্টি ও কনফিগার (يَخْلُقُ مَا يَشَاءُ) করেন; তিনি যখনই তাঁর মাস্টার ডেটাবেজে কোনো বিশেষ নতুন ক্রিয়েশন বা বিষয়ের চূড়ান্ত ফয়সালা (قَضَىٰ أَمْرًا) করেন—তখন তিনি তাঁর কেন্দ্রীয় প্রসেসর থেকে স্রেফ সেই এক্সিকিউটিভ জেনারেটিভ কোড বা কমান্ড ট্রিগার করে বলেন: ‘Kun’ [Be/অ্যাক্টিভেট হও], তাৎক্ষণিকভাবে স্পেস-টাইম ফ্যাব্রিকে সেই আণবিক ও সেলুলার ডাটাবেজ মেনিফেস্ট বা সচল (فَيَكُونُ) হয়ে যায়’।",
    sci_en: 'She queried based on standard local biological boundary constraints: "My System Architect (رَبِّ)! How can a new neural life or child materialize within my physical biology (يَكُونُ لِي وَلَدٌ) when no male biological node has ever interfaced with or introduced chromosomal data into my reproductive tract (وَلَمْ يَمْسَسْنِي بَشَرٌ)?" The downlink replied: "Even so, Allah creates and configures whatever He wills (يَخْلُقُ مَا يَشَاءُ) through quantum code injection; whenever He decrees an operational program or matter (قَضَىٰ أَمْرًا), He merely issues the generative execution trigger: \\"Kun\\" [Be / Activate], and instantly it manifests and runs into physical reality (فَيَكُونُ)."',
    lexicon: "إِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُن فَيَكُونُ — কোয়ান্টাম জেনারেটিভ কমান্ড ইনজেকশন অ্যালগরিদম: ৪৭ নম্বর আয়াতে কুমারী গর্ভধারণের (Virgin Birth) ফিজিক্স চ্যালেঞ্জ ব্রেক করার ঐশী মেকানিজম। মারিয়ামের ওওএসে মেল নোডের শুক্রাণুর ২৩টি ক্রোমোজোমের অনুপস্থিতিতে পরম সোর্স থেকে 'কুন' (Kun - Be) ডিজিটাল এক্সিকিউটিভ কোড ইনজেকশনের মাধ্যমে তাৎক্ষণিক হ্যাপ্লয়েড থেকে কমপ্লিট ডিপ্লয়েড ৪৬টি ক্রোমোজোমের জাইগোট মেনিফেস্টেশন।"
  },
  48: {
    meta_bn: "কসমিক মাস্টার ডেটাবেজ ও হিকমাহ ডাউনলিংক",
    meta_en: "Cosmic Database & Hikmah Downlink",
    sci_bn: "আর তিনি ঈসা নোডের কগনিটিভ প্রসেসরে সরাসরি এই মহাজাগতিক মাস্টার ডেটাবেজ বা কিতাব (الْكِتَابَ), পরম সিস্টেম অপ্টিমাইজিং লজিক বা প্রজ্ঞা (الْحِكْمَةَ) এবং তাওরাত ও ইঞ্জিল ম্যানুয়ালের প্রতিটি গভীর সোর্স ফাইল ডাউনলিংক বা শিক্ষা (وَيُعَلِّمُهُ) দেবেন—",
    sci_en: 'And He will download directly into the cognitive processor of node Isa the cosmic master database (الْكِتَابَ), the supreme system-optimizing logic or wisdom (الْحِكْمَةَ), and the comprehensive source files of the Torah and the Injeel manuals (التَّوْرَاةَ وَالْإِنجِيلَ)—',
    lexicon: "وَيُعَلِّمُهُ الْكِتَابَ وَالْحِكْمَةَ — Direct Cognitive Download: কেন্দ্রীয় মহাজাগতিক কিতাব, সিস্টেম অপ্টিমাইজেশন অ্যালগরিদম (হিকমাহ) এবং পূর্ববর্তী ও সমসাময়িক ঐশী ম্যানুয়ালের প্রত্যক্ষ ডাউনলিংক।"
  },
  49: {
    meta_bn: "কাইনেটিক এনার্জি ইগনিশন ও লাইভ সেলুলার এক্টিভেশন",
    meta_en: "Kinetic Energy Ignition & Live Cellular Activation",
    sci_bn: "এবং বনী ইসরাইলের সেই সুনির্দিষ্ট এনক্রিপ্টেড ও হার্ড-লকড নোডগোষ্ঠীর জন্য তাকে প্রধান ডাটা-ট্রান্সমিটার বা রাসুল (وَرَسُولًا) হিসেবে ডেপ্লয় করবেন; সে তার লাইভ ইন্টারফেসে এসে ডিক্লেয়ার করবে—‘নিশ্চয়ই আমি তোমাদের কাছে তোমাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের পক্ষ থেকে এক মেগা ভেরিফাইড আয়াত বা বৈজ্ঞানিক প্রমাণ নিয়ে উপস্থিত হয়েছি যে—আমি তোমাদের সামনে এই গ্রাউন্ড লেভেলের সাধারণ শুষ্ক খনিজ কণা বা কাদা মাটি (الطِّينِ) দিয়ে একটি এভিয়ান মডেল বা পাখির নিখুঁত জ্যামিতিক অবয়ব স্ট্রাকচার ডিজাইন করব, অতঃপর আমি আমার ওওএস থেকে এক বিশেষ কাইনেটিক এনার্জি বা লাইভ কোয়ান্টাম ফুঁ (فَأَنفُخُ فِيهِ) তাতে ট্রান্সমিট বা ইনজেক্ট করব—তাৎক্ষণিকভাবে মহাজাগতিক আদি সোর্স কোডের সুনির্দিষ্ট পারমিশন লুপ ও বাউন্ডারি আইনে (بِإِذْنِ اللَّهِ) সেই নিষ্প্রাণ জড় মাটির কণাগুলোর ভেতরের আণবিক বন্ড রি-কনফিগারড হয়ে তা একটি সচল বায়োলজিক্যাল ডাইনামিক লাইভ পাখিতে রূপান্তরিত হয়ে উড়তে শুরু করবে; এবং আমি সিস্টেমের ডিফল্ট কমান্ডে জেনারেটিভ স্তরের কনজেনিটাল এরর বা জন্মান্ধতা (الْأَكْمَهَ) এবং মেলানিন টিস্যু ড্যামেজ বা কুষ্ঠরোগীকে (وَالْأَبْرَصَ) রিয়াল টাইমে নিরাময় ও কোড প্যাচিং করব এবং আল্লাহর তৈরি ডিফল্ট বায়ো-লজিক্যাল নিয়মে সম্পূর্ণ নিষ্ক্রিয় ও মৃত ম্যাটার স্টেটকে পুনরায় সেলুলার লাইফে রি-বুট বা জীবিত (وَأُحْيِي الْمَوْتَىٰ) করব; এবং তোমরা তোমাদের লোকাল হোম-নোড বা ঘরবাড়িতে মেটাবলিক রিসিভারে কী খাদ্য ইনপুট করছ (بِمَا تَأْكُلُونَ) এবং তোমাদের ব্যাক-এন্ড মেমোরি বা স্টোরেজে কী পরিমাণ রিসোর্স হাইড বা জমা (وَمَا تَدَّخِرُونَ) রাখছ—তার প্রতিটি গোপন ডিজিটাল লগ আমি রিড করে তোমাদের নিখুঁত প্যাটার্ন রিকগনিশনে জানিয়ে দেব। গাণিতিকভাবে এটি শতভাগ নিশ্চিত যে—এই প্রতিটি মেকানিজমের ভেতরেই তোমাদের ওওএসের জন্য একটি চূড়ান্ত সায়েন্টিফিক প্রমাণ (لآيَةً) মেনিফেস্ট হয়ে আছে, যদি তোমরা তোমাদের ওওএস-কে এই পরম আদি সোর্সের সাথে শতভাগ সিনক্রোনাইজড বা ভেরিফাইড ইউজার রাখতে চাও’।",
    sci_en: 'And deploying him as a primary data-transmitter or Messenger (وَرَسُولًا) to the locked network of the Children of Israel, declaring: "I have arrived bearing an empirical proof and verified sign from your Sustainer: that I design for you from terrestrial mineral clay (الطِّينِ) the exact geometric matrix of an avian form, then I transmit into it a dynamic burst of kinetic and quantum life energy (فَأَنفُخُ فِيهِ), whereby—by the strict authorization loop of Allah\'s source laws (بِإِذْنِ اللَّهِ)—its inert molecular bonds reconfigure instantaneously into a functioning, living biological bird; and I restore real-time code patches to congenital optic defects (الْأَكْمَهَ) and degenerate epidermal tissue (وَالْأَبْرَصَ), and reboot dormant dead organic matter into active cellular life (وَأُحْيِي الْمَوْتَىٰ) by the permission laws of Allah; and I inform you of the exact nutritional inputs entering your consumption receivers (بِمَا تَأْكُلُونَ) and what resources you accumulate in your offline domestic storage nodes (وَمَا تَدَّخِرُونَ). Surely within these verifiable operational events is a definitive sign for your operating systems, if you truly operate in synchrony with the Source."',
    lexicon: "أَخْلُقُ لَكُم مِّنَ الطِّينِ... فَأَنفُخُ فِيهِ فَيَكُونُ طَيْرًا — Kinetic Energy Ignition & Matter Re-assembly: মাটির অজৈব সিলিকন-কার্বন কণার আণবিক বিন্যাসকে কোয়ান্টাম ফ্রিকোয়েন্সি এনার্জি (فَنَفَخْنَا / فَأَنفُخُ) দ্বারা মুহূর্তের মধ্যে প্রোটিন ও জীবন্ত এভিয়ান বায়োম্যাট্রিক্সে রূপান্তর।\n\nوَأُنَبِّئُكُم بِمَا تَأْكُلُونَ وَمَا تَدَّخِرُونَ فِي بُيُوتِكُمْ — Live Quantum Telemetry & Neural Tracking: মানব ইন্টারফেসের গোপনীয় খাদ্য ও ডেটা-লগ দূরবর্তী সিস্টেমে নিখুঁতভাবে রিড করার মেকানিজম।"
  },
  50: {
    meta_bn: "তাওরাত ডেটাবেজ সত্যায়ন ও পারমিশন লুপ রিলিজ",
    meta_en: "Torah Database Verification & Permission Loop Release",
    sci_bn: "‘এবং আমি আমার পূর্ববর্তী টাইম-লাইনের তাওরাত ম্যানুয়ালের মূল ডাটাবেজের নিখুঁত সত্যায়নকারী হিসেবে ডেপ্লয় হয়েছি এবং এটি এজন্য যে—তোমাদের ওওএসে পূর্বে যেসকল বায়ো-কেমিক্যাল ও সামাজিক ডেটা ক্ষণস্থায়ী এররের কারণে রাইট-প্রটেক্টেড বা ব্লক (حُرِّمَ عَلَيْكُمْ) করা হয়েছিল, তার একটি সুনির্দিষ্ট অংশকে পুনরায় ওওএসে রিলিজ বা অনুমোদন (وَلِأُحِلَّ لَكُم) করে দেওয়ার জন্য; আর আমি তোমাদের কাছে তোমাদের প্রতিপালকের পক্ষ থেকে এক মেগা ভেরিফাইড আয়াত বা প্রমাণ নিয়ে এসেছি, অতএব তোমরা মহাজাগতিক আদি সোর্স কোডের বাউন্ডারি মেনে চলো (فَاتَّقُوا اللَّهَ) এবং আমার এই ডাটা-ট্রান্সমিশন চেইনের প্রতিটি প্রটোকল শতভাগ এক্সিকিউট বা আনুগত্য করো’ [৪,৫]।",
    sci_en: '"And validating that which preceded me of the foundational Torah database, and releasing the programmatic write-protection from certain nutritional and social parameters previously locked against you (وَلِأُحِلَّ لَكُم بَعْضَ الَّذِي حُرِّمَ عَلَيْكُمْ); and I have brought you a verified proof from your Sustainer, so maintain conscious alignment with the boundaries of Allah (فَاتَّقُوا اللَّهَ) and execute compliance with my transmission protocols (وَأَطِيعُونِ)."',
    lexicon: "وَلِأُحِلَّ لَكُم بَعْضَ الَّذِي حُرِّمَ عَلَيْكُمْ — Dynamic Protocol Modification: পূর্ববর্তী ক্ষণস্থায়ী শাস্তিমূলক নিষেধাজ্ঞা ও লকড ডেটাবেজ কোড রিলিজ করে সিস্টেমকে পুনরায় অপ্টিমাইজ করার অনুমতি।"
  }
};

const applyTo = (filePath) => {
  const fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  for (let i = 41; i <= 50; i++) {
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
    // CRITICAL: Keep modern translations empty to prevent duplicate rendering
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

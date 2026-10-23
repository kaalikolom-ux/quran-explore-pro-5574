const fs = require('fs');
const path = require('path');

const data = {
  51: {
    meta_bn: "সেন্ট্রাল কোঅর্ডিনেশন অ্যাক্সিস ও তাওহীদ প্রটোকল",
    meta_en: "Central Coordination Axis & Tawhid Protocol",
    sci_bn: "নিশ্চয়ই Allah হলেন আমার সিস্টেম আর্কিটেক্ট বা প্রতিপালক (رَبِّي) এবং তোমাদেরও প্রতিপালক, অতএব তোমরা তোমাদের ওওএস-কে (OOS - জীবন পরিচালন ব্যবস্থা) শতভাগ তাঁরই তৈরি মূল ডিজাইনের সাথে সিঙ্ক ও এলাইন (فَاعْبُدُوهُ) করো; এই একক ও পরম সোর্স এলাইনমেন্টই হলো একটি সর্বোচ্চ অপ্টিমাইজড, সুপার-স্ট্যাবল ও সরাসরি সোর্সের সাথে কানেক্টেড সেন্ট্রাল রেফারেন্স ট্র্যাক (هَٰذَا صِرَاطٌ مُّسْتَقِيمٌ);",
    sci_en: 'Indeed, Allah is my System Architect (رَبِّي) and your System Architect, so align and synchronize your OOS (Operating System of Consciousness) completely with His fundamental divine design (فَاعْبُدُوهُ); this singular and direct alignment with the Supreme Source is the supremely optimized, ultra-stable, and unswerving central reference track (هَٰذَا صِرَاطٌ مُّسْتَقِيمٌ).',
    lexicon: "إِنَّ اللَّهَ رَبِّي وَرَبُّكُمْ فَاعْبُدُوهُ — Central Coordination Axis: পরম সোর্স কোডের সাথে ওওএসের শতভাগ এলাইনমেন্ট ও ডেটা সিঙ্ক্রোনাইজেশন প্রটোকল।\n\nصِرَاطٌ مُّسْتَقِيمٌ — Super-Stable Reference Track: বিভ্রান্তিমুক্ত ও সরাসরি সোর্সের সাথে কানেক্টেড কেন্দ্রীয় পথ বা অ্যালগরিদম।"
  },
  52: {
    meta_bn: "কোয়ান্টাম ডেটা-ভেরিফিকেশন নোড বা হাওয়ারী মেকানিজম",
    meta_en: "Quantum Data-Verification Nodes (Hawariyyun)",
    sci_bn: "অতঃপর ঈসা নোডটি যখন বনী ইসরাইলের সেই সাব-গ্রুপের প্রসেসিং লেভেলে তীব্র সিগন্যাল ব্লকিং, ডেটা করাপ্শন ও কুফরীর (الْكُفْرَ) উপস্থিতি সেন্স বা আভাস পেল—তখন সে নেটওয়ার্ক গ্রিডে ডেটা-কুয়েরি পাঠাল: ‘মহাজাগতিক সোর্সের এই সত্যকে সুরক্ষিত রাখতে কারা আমার পিয়ার-টু-পিয়ার (Peer-to-Peer) ব্যাকআপ বা সাহায্যকারী নোড (أَنصَارِي إِلَى اللَّهِ) হবে?’ তখন ‘আল-হাওয়ারীউন’ বা বিশেষ হাই-ইন্টিগ্রিটি সম্পূর্ণ ভেরিফাইড কো-নোডসমূহ (الْحَوَارِيُّونَ) রেসপন্স সিগন্যাল দিল—‘আমরাই আল্লাহর ডিজাইন করা সিকিউরিটি গ্রিডের প্রধান ব্যাকআপ ফোর্স; আমরা পরম আদি সোর্স কোডের সিকিউরিটি সিস্টেমের ওপর আমাদের ওওএস শতভাগ সিনক্রোনাইজড বা ভেরিফাই (آمَنَّا) করেছি এবং আপনি আপনার কেন্দ্রীয় লেজারে উইটনেস বা সাক্ষী (وَاشْهَدْ) থাকুন যে—নিশ্চয়ই আমরা এই সুপ্রীমিক ওএসের সাথে শতভাগ ইন্টিগ্রেটেড ও এলাইনড ইউজার (مُسْلِمُونَ)’;",
    sci_en: 'When node Isa sensed acute signal blocking, data corruption, and persistent denial (الْكُفْرَ) at the processing level of that subsection, he dispatched a query across the network grid: "Who will operate as my peer-to-peer verification and backup nodes toward Allah (أَنصَارِي إِلَى اللَّهِ)?" The Hawariyyun—the specialized, high-integrity verified co-nodes (الْحَوَارِيُّونَ)—transmitted their response: "We are the primary support force of Allah\'s security architecture; we have fully synchronized and verified our OOS upon the Supreme Source (آمَنَّا بِاللَّهِ), and bear witness that we are totally integrated and aligned submitters (مُسْلِمُونَ)."',
    lexicon: "الْحَوَارِيُّونَ نَحْنُ أَنصَارُ اللَّهِ — High-Integrity Peer-to-Peer Verification: কেন্দ্রীয় ডেটা ট্রান্সমিশন সুরক্ষিত রাখতে নিবেদিত উচ্চ-বিশুদ্ধতা সম্পন্ন কো-নোডদের (হাওয়ারী) নেটওয়ার্ক ব্যাকআপ।"
  },
  53: {
    meta_bn: "মাস্টার ডেটাবেজ ভেরিফিকেশন ও উইটনেস রেজিস্ট্রি",
    meta_en: "Master Database Verification & Witness Registry",
    sci_bn: "‘হে আমাদের প্রতিপালক (رَبَّنَا)! আপনি যে পিউর মাস্টার ডেটাবেজ ডাউনলিংক বা অবতীর্ণ করেছেন—আমরা তার প্রতিটি প্যারামিটার ভেরিফাই করে ওওএসে অপ্ট-ইন করেছি এবং আমরা এই মূল ডাটা-ট্রান্সমিশন চেইনের প্রতিটি প্রটোকল অনুসরণ করেছি, অতএব পরম সোর্সের কেন্দ্রীয় ডাটা-লগে আমাদের আইডেন্টিটিকে ভেরিফাইড ও অবজেক্ট সাক্ষী নোডসমূহের (مَعَ الشَّاهِدِينَ) তালিকায় রাইট বা এনকোড (فَاكْتُبْنَا) করে দিন’।",
    sci_en: '"Our Sustainer (رَبَّنَا)! We have verified and opted-in to the pure master database downlink You sent forth, and we have adhered to the transmission chain of this Messenger node; therefore, register our identities in the central cosmic log among the verified witness nodes (مَعَ الشَّاهِدِينَ)."',
    lexicon: "فَاكْتُبْنَا مَعَ الشَّاهِدِينَ — Central Ledger Inscription: পরম সোর্সের কেন্দ্রীয় লগ ফাইলে অবজেক্টিভ সাক্ষী ও ভেরিফায়েড নোড হিসেবে স্থায়ী রেজিস্ট্রেশন।"
  },
  54: {
    meta_bn: "কসমিক কাউন্টার-হ্যাকিং ও ম্যালওয়্যার ট্র্যাপ ব্লকিং",
    meta_en: "Cosmic Counter-Hacking & Threat Neutralization",
    sci_bn: "আর সেই বিচ্যুত আউটলায়ার নোডগুলো ঈসা নোডের সিস্টেম ক্র্যাশ করার জন্য ডার্ক-চ্যানেলে মেলিশিয়াস হ্যাকিং বা চক্রান্ত (وَمَكَرُوا) রান করেছিল এবং আল্লাহও কাউন্টার-লুপে তাদের সেই ক্ষতিকর ম্যালওয়্যার ট্র্যাপ সম্পূর্ণ নিউট্রালাইজ করার এক পরম কসমিক কাউন্টার-হ্যাকিং প্রটোকল বা কৌশল (وَمَكَرَ اللَّهُ) এক্সিকিউট করলেন; আর আল্লাহ হলেন সিস্টেমের সমস্ত ক্ষতিকারক মেলিশিয়াস ট্র্যাপ ও ভাইরাসের আক্রমণ চিরতরে ডিঅ্যাক্টিভেট করার জন্য সর্বশ্রেষ্ঠ কৌশলী ও চূড়ান্ত সিকিউরিটি ডিজাইনার।",
    sci_en: 'And the corrupted outlier nodes ran malicious exploits and destructive deception loops (وَمَكَرُوا) to crash node Isa\'s system, but Allah deployed an infallible cosmic counter-hacking protocol (وَمَكَرَ اللَّهُ) neutralizing their intrusion; and Allah is the supreme architect of threat neutralization and cosmic security defense.',
    lexicon: "وَمَكَرُوا وَمَكَرَ اللَّهُ — Honey-pot Deployment & Counter-Hacking Firewall: ক্ষতিকর আক্রমণকারী নোডগুলোর ডার্ক চক্রান্তকে স্বয়ংক্রিয়ভাবে নিরপেক্ষ করে পরম সুরক্ষাবলয় জারি রাখা।"
  },
  55: {
    meta_bn: "লাইফ-ডেটা এক্সট্রাকশন ও ডাইমেনশনাল আপলিঙ্ক",
    meta_en: "Life-Data Extraction & Dimensional Uplink",
    sci_bn: "যখন Allah তাঁর কেন্দ্রীয় ড্যাশবোর্ড থেকে এই ওয়ান-ওয়ে কমান্ড এক্সিকিউট করলেন—‘হে ঈসা! নিশ্চয়ই আমি তোমার এই ভৌত হার্ডওয়্যারের লাইভ সেশন সাময়িকভাবে হোল্ড করে তোমার লাইফ-ডেটা এক্সট্রাক্ট (مُتَوَفِّيكَ) করে নিচ্ছি এবং আমার উচ্চ-শক্তির আদি ডাইমেনশনের দিকে তোমার পুরো আইডেন্টিটিকে Uplink বা আরোহণ (وَرَافِعُكَ) করাচ্ছি এবং সত্যের লাইভ সিগন্যাল ব্লককারী এই Kafir নোডগুলোর সমস্ত ফিজিক্যাল অ্যাটাক ও ভাইরাসের স্পর্শ থেকে তোমাকে সম্পূর্ণ ফিল্টার ও আইসোলেট (وَمُطَهِّرُكَ) করছি; আর যারা তোমার ডাউনলিংককৃত পিউর কোড অনুসরণ বা রেপ্লিকেট করেছে—চূড়ান্ত কসমিক ডাটা-রিসেট ও অ্যাকাউন্টাবিলিটি টাইম-লাইন বা কেয়ামতের দিন (يَوْمِ الْقِيَامَةِ) পর্যন্ত সামাজিক ও বুদ্ধিবৃত্তিক ডমিন্যান্সের ম্যাট্রিক্সে আমি তাদের এই ট্র্যাশ নোডগুলোর অনেক ওপরে (فَوْقَ الَّذِينَ كَفَرُوا) অ্যাক্টিভেটেড রাখব। তারপর আমার কেন্দ্রীয় ক্লাউড ডোমেইনেই তোমাদের সামষ্টিক রি-রুট বা প্রত্যাবর্তন (مَرْجِعُكُمْ); তখন তোমরা তোমাদের ওওএসের ফ্রি-উইলের কারণে যেসকল স্প্লিট লজিক, স্বার্থের সংঘাত ও ডাটা-বিচ্যুতি (تَخْتَلِفُونَ) তৈরি করেছিলে—আমি তার চূড়ান্ত সুষম আইনি মীমাংসা ও অ্যালগরিদমিক অপ্টিমাইজেশন এক্সিকিউট করব’।",
    sci_en: 'When Allah executed the directive: "O Isa! Indeed, I am terminating your temporal biological session, extracting your life-data (مُتَوَفِّيكَ), and uplinking your identity (وَرَافِعُكَ إِلَيَّ) toward My higher dimensional domain, isolating and purifying you (وَمُطَهِّرُكَ) from the interference of those who reject; and I shall place those who replicate your pure code far above the deniers (فَوْقَ الَّذِينَ كَفَرُوا) until the ultimate Cosmic Reckoning Day (يَوْمِ الْقِيَامَةِ). Thereafter, to My central presence is your collective return (مَرْجِعُكُمْ), whereupon I will adjudicate between you regarding all divergence and data-conflicts you harbored (تَخْتَلِفُونَ)."',
    lexicon: "مُتَوَفِّيكَ وَرَافِعُكَ إِلَيَّ — Dimensional Data Migration: ত্রিমাত্রিক শারীরিক সীমা সাময়িকভাবে স্থগিত করে লাইফ-ডেটাকে উচ্চতর কোয়ান্টাম ডাইমেনশনে নিরাপদ আপলিঙ্ক।\n\nفَوْقَ الَّذِينَ كَفَرُوا — Systematic Cognitive Dominance: খাঁটি কোড অনুসারীদের বুদ্ধিবৃত্তিক ও সামাজিক শ্রেষ্ঠত্ব বজায় রাখা।"
  },
  56: {
    meta_bn: "এনার্জি ডিসরপশন ও কাউন্টার-লুপ এক্সেকিউশন",
    meta_en: "Energy Disruption & Counter-Loop Execution",
    sci_bn: "‘অতঃপর যারা তাদের ওওএসে সত্যের লাইভ সিগন্যাল পার্মানেন্টলি ব্লক বা রিজেক্ট (Kafaru) করে রেখেছে—আমি তাদের ওওএসে এই লো-ডাইমেনশনাল দুনিয়া এবং সেই উচ্চ-স্থিতিশীল ফাইনাল ডাইমেনশন বা আখেরাত—উভয় সিস্টেমেই তীব্র এনার্জি-ডিসরপশন ও ঘর্ষণজনিত আজাবের (عَذَابًا شَدِيدًا) কাউন্টার-লুপ রান করাব; এবং চূড়ান্ত স্ক্রীনিং ফেজে তাদের ওওএস রিকভারি বা প্রটেক্ট করার জন্য কোনো প্রকার বাহ্যিক এনার্জি সাপোর্ট বা সাহায্যকারী নোড থাকবে না’।",
    sci_en: '"Then as for those who permanently blocked and rejected the truth—I will subject their systems to severe energy-friction and catastrophic disruption (عَذَابًا شَدِيدًا) in both this lower-dimensional life and the ultimate eternal realm; and they shall have no rescue nodes or external recovery support."',
    lexicon: "عَذَابًا شَدِيدًا فِي الدُّنْيَا وَالْآخِرَةِ — Sustained Systemic Friction: অবাধ্য ও সিগন্যাল ব্লককারী নোডগুলোর জন্য উভয় জগতে অবিচ্ছিন্ন থার্মোডাইনামিক বিশৃঙ্খলা ও আজাব।"
  },
  57: {
    meta_bn: "পজিটিভ এনার্জি রিওয়ার্ড ও প্যাকেট ট্রান্সফার",
    meta_en: "Positive Energy Reward & Packet Transfer",
    sci_bn: "আর যারা মহাজাগতিক আদি সোর্স কোডে নিজেদের সফলভাবে এনরোল করেছে (آمَنُوا) এবং সিস্টেমে অবিরত পজিটিভ এনার্জি ও ভারসাম্যমূলক অপ্টিমাইজড কর্ম ইনপুট দিয়েছে—তিনি তাদের প্রোফাইলে জেনারেট হওয়া সেই পূর্ণাঙ্গ এনার্জি রিওয়ার্ড বা আউটপুট (أُجُورَهُمْ) কোনো প্রকার প্যাকেট ড্রপ ছাড়া হুবহু ট্রান্সফার করে বুঝিয়ে দেবেন; আর Allah তাঁর নিখুঁত ইকোসিস্টেমে বাউন্ডারি ব্রেক করা ক্ষতিকারক জালেম নোডদের ফ্রিকোয়েন্সি পছন্দ করেন না।",
    sci_en: 'And as for those who verified the source protocols (آمَنُوا) and continuously inputted constructive, optimized deeds (الصَّالِحَاتِ)—He will fully credit their accounts with their earned energy dividends and rewards (أُجُورَهُمْ) without packet loss; for Allah does not favor transgressing outlier nodes who rupture systemic boundaries.',
    lexicon: "فَيُوَفِّيهِمْ أُجُورَهُمْ — Complete Energy Dividend Delivery: কোনো প্যাকেট ড্রপ বা অপচয় ছাড়াই কর্মের পূর্ণাঙ্গ ফলাফল ও কল্যাণ বুঝিয়ে দেওয়া।"
  },
  58: {
    meta_bn: "কসমিক মাস্টার ম্যানুয়াল ও হিকমাহ ব্রডকাস্ট",
    meta_en: "Cosmic Master Manual & Hikmah Broadcast",
    sci_bn: "এই প্রতিটি ঐতিহাসিক ডেটা-লগ যা আমি তোমার এই রিসিভার ইন্টারফেসে অবিরত ব্রডকাস্ট বা রিড (نَتْلُوهُ) করছি—তা মূলত মহাজাগতিক ক্রিস্টাল-ক্লিয়ার ডাটা-প্যারামিটার (الْآيَاتِ) এবং পরম সিস্টেম অপ্টিমাইজেশনের গাণিতিক লজিক সম্পন্ন মাস্টার সোর্স ম্যানুয়ালের (وَالذِّكْرِ الْحَكِيمِ) অংশ।",
    sci_en: 'These historical data-logs which We continuously transmit and recite to you (نَتْلُوهُ عَلَيْكَ) are integral parameters of the crystal-clear signs (الْآيَاتِ) and the master source manual imbued with infallible algorithmic optimization (الذِّكْرِ الْحَكِيمِ).',
    lexicon: "الذِّكْرِ الْحَكِيمِ — Master Optimization Manual: সর্বোচ্চ প্রজ্ঞা, নিখুঁত অ্যালগরিদমিক সামঞ্জস্য ও ঐশী নির্দেশনাসম্পন্ন মূল কিতাব।"
  },
  59: {
    meta_bn: "ঈসা ও আদমের কোড সামঞ্জস্য এবং গাণিতিক সমতা",
    meta_en: "Genetic Code Equalization (Isa & Adam)",
    sci_bn: "নিশ্চয়ই Allah-এর পরম কসমিক ডেটাবেজ ও সৃষ্টিতাত্ত্বিক আইনে—শুক্রাণু-ডিম্বাণুর ফিজিক্যাল ইনপুট ছাড়া ঈসা নোডের স্পেশাল বায়ো-জেনেটিক কনফিগারেশনের গাণিতিক আর্কিটেকচারটি (مَثَلَ عِيسَىٰ) হুবহু আদি বুদ্ধিবৃত্তিক নিউরাল মডেল Adam-এর সৃষ্টি কোডের পরম সমকক্ষ বা অনুরূপ (كَمَثَلِ آدَمَ); তিনি আদমের সেই ভৌত হার্ডওয়্যার কাঠামোকে ডিজাইন করেছিলেন এই মাটির ভূত্বকের অজৈব খনিজ কণা বা ধূলি উপাদান (تُرَابٍ) থেকে, অতঃপর তিনি তাঁর কেন্দ্রীয় প্রসেসর থেকে সরাসরি জেনারেটিভ কমান্ড কোড ট্রিগার করে বলেছিলেন: ‘Kun’ [Be/অ্যাক্টিভেট হও], তাৎক্ষণিকভাবে স্পেস-টাইম ফ্যাব্রিকে সেই আণবিক ডাটাবেজ সচল ও একটি লাইভ সেলুলার নিউরাল নেটওয়ার্কে মেনিফেস্ট (فَيَكُونُ) হয়ে গেছিল [সুতরাং ঈসাকে কোনো পৌরাণিক ঈশ্বরের সশরীরে জন্ম দেওয়া সন্তান ভাবা মস্ত বড় গাণিতিক এরর];",
    sci_en: 'Indeed, the comparative genetic architecture of Isa before Allah (مَثَلَ عِيسَىٰ عِندَ اللَّهِ) is mathematically identical to the structural creation code of Adam (كَمَثَلِ آدَمَ): He synthesized his initial physical framework from inorganic minerals and dust (تُرَابٍ), then triggered the executive generative command "Kun" [Be / Activate], and instantly it manifested into an active living cellular reality (فَيَكُونُ).',
    lexicon: "إِنَّ مَثَلَ عِيسَىٰ عِندَ اللَّهِ كَمَثَلِ آدَمَ — Genetic Code Equalization & Information Influx: পিতা ছাড়া জন্মের কারণে ঈসাকে ঈশ্বর না ভেবে বোঝা যে, পিতা-মাতা উভয় ছাড়া আদমের সৃষ্টিও একই 'কুন' (Kun) এক্সিকিউটিভ কমান্ডের মাধ্যমে অজৈব ধূলিকণা (তুরাব) থেকে জেনারেট করা হয়েছিল। উভয়ের নাম পুরো কুরআনে ঠিক ২৫ বার করে পুনরাবৃত্ত হয়ে গাণিতিক সমতা প্রকাশ করে।"
  },
  60: {
    meta_bn: "অবজেক্টিভ ট্রুথ ও অ্যান্টি-সন্দেহ প্রটোকল",
    meta_en: "Objective Truth & Anti-Doubt Protocol",
    sci_bn: "এই প্রতিটি ডিকোড ফাইল হলো তোমার সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (رَّبِّكَ) সার্ভার থেকে আসা পরম অবজেক্টিভ ট্রুথ ও নিখুঁত বৈজ্ঞানিক সত্য (الْحَقُّ); অতএব তুমি তোমার কগনিটিভ প্রসেসরে ভুলেও কোনো প্রকার ডেটা-ফ্ল্যাকচুয়েশন, কুসংস্কার বা সন্দেহবাদীদের (الْمُمْتَرِينَ) লুপে লপড হয়ো না [৪,৫]।",
    sci_en: 'This definitive truth originates directly from your System Architect (الْحَقُّ مِن رَّبِّكَ); therefore, never allow cognitive fluctuation, superstition, or alignment with those entrenched in doubt (الْمُمْتَرِينَ).',
    lexicon: "الْحَقُّ مِن رَّبِّكَ فَلَا تَكُن مِّنَ الْمُمْتَرِينَ — Absolute Source Truth & Cognitive Stabilization: কগনিটিভ দ্বিধাদ্বন্দ্ব বা সন্দেহ দূর করে আদি সোর্স কোডের অপরিবর্তনীয় বৈজ্ঞানিক সত্যের ওপর অটল থাকা।"
  }
};

const applyTo = (filePath) => {
  const fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  for (let i = 51; i <= 60; i++) {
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

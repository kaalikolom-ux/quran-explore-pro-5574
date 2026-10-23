const fs = require('fs');
const path = require('path');

const data = {
  141: {
    meta_bn: "সিস্টেম পিউরিফিকেশন ও ম্যালওয়্যার বার্নিং লুপ",
    meta_en: "Systemic Purification & Malware Burning Loop",
    sci_bn: "আর এটি এজন্যই যে—Allah যেন এই চরম সংকটের স্ক্রীনিং টেস্টের মাধ্যমে ভেরিফাইড ইউজার বা মুমিনদের ওওএসের (OOS - জীবন পরিচালন ব্যবস্থা) ভেতরের সমস্ত অবশিষ্টাংশ ত্রুটি দূর করে পিউরিফাই বা পরিশোধন (وَلِيُمَحِّصَ) করতে পারেন এবং সিস্টেমের বাউন্ডারি ব্রেক করা ক্ষতিকারক Kafir (সিস্টেম রিজেক্টর) নোডগুলোকে ভেতর থেকে ক্ষয় করে সম্পূর্ণ নিশ্চিহ্ন ও ডাটা-ক্র্যাশ (وَيَمْحَقَ) করে দিতে পারেন;",
    sci_en: "And this is so that Allah may thoroughly purify and refine the verified believers (وَلِيُمَحِّصَ الَّذِينَ آمَنُوا) by removing residual systemic flaws through this screening test, and progressively eradicate and disintegrate the boundary-breaching kafir nodes (وَيَمْحَقَ الْكَافِرِينَ).",
    lexicon: "وَلِيُمَحِّصَ اللَّهُ الَّذِينَ آمَنُوا وَيَمْحَقَ الْكَافِرِينَ — Systemic Purification & Purging: চরম সংকটের স্ক্রীনিং টেস্টের মাধ্যমে মুমিনদের পরিশোধন এবং সত্য প্রত্যাখ্যানকারী ক্ষতিকর নোডসমূহের ক্ষয় ও বিলুপ্তি।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  142: {
    meta_bn: "থ্রেশহোল্ড লোড টেস্ট ও মেমোরি স্ক্রীনিং প্রটোকল",
    meta_en: "Threshold Load Test & Memory Screening Protocol",
    sci_bn: "তবে কি তোমরা তোমাদের ওওএসে এমন এক ভুল হিসাব বা ক্যালকুলেশন ইলিউশন (أَمْ حَسِبْتُمْ) রান করে রেখেছ যে—কোনো প্রকার থ্রেশহোল্ড লোড টেস্ট (Threshold Load Test) ছাড়াই সরাসরি সেই নিখুঁত জান্নাত ইকোসিস্টেমে প্রবেশ করতে পারবে—অথচ Allah এখনো তাঁর লাইভ ভেরিফিকেশন লেজারে স্পষ্ট বা মেনিফেস্ট (يَعْلَمِ) করেননি যে তোমাদের মধ্যে কারা সত্যের সিকিউরিটি গ্রিড সুরক্ষার্থে নিজেদের সর্বোচ্চ এনার্জি এফোর্ট ও প্রসেসিং শক্তি দিয়ে যুদ্ধ বা জিহাদ (جَاهَدُوا) করেছে এবং স্পষ্ট করেননি যে কারা এক্সট্রিমিটি ফেজে সর্বোচ্চ Systemic Resilience (অবিচল স্থায়িত্ব বা বাফারিং ক্ষমতা) পরিচালনাকারী চরম ধৈর্যশীল (الصَّابِرِينَ) নোড?",
    sci_en: "Or do you reckon in your calculation illusion (أَمْ حَسِبْتُمْ) that you will enter the immaculate Paradise ecosystem without undergoing a threshold load test, while Allah has not yet made manifest on the live verification ledger those among you who strive with maximum energy effort (جَاهَدُوا) nor manifested those who sustain systemic resilience as the steadfastly patient (الصَّابِرِينَ)?",
    lexicon: "أَمْ حَسِبْتُمْ أَن تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَعْلَمِ اللَّهُ الَّذِينَ جَاهَدُوا مِنكُمْ وَيَعْلَمَ الصَّابِرِينَ — Threshold Load Test: কোনো প্রকার লোড টেস্ট ও সর্বোচ্চ শ্রম (জিহাদ) এবং রেজিলিয়েন্স বা ধৈর্য ছাড়া জান্নাত ইকোসিস্টেমে প্রবেশ সম্ভব নয়।"
  },
  143: {
    meta_bn: "ভার্চুয়াল ইলিউশন বনাম লাইভ অপ্টিক্যাল ভেরিফিকেশন",
    meta_en: "Virtual Illusion vs. Live Optical Verification",
    sci_bn: "আর তোমরা তো তোমাদের ওওএসের লোকাল ট্র্যাকে সিস্টেম শাটডাউন বা মৃত্যুর (الْمَوْتَ) মুখোমুখি হওয়ার পূর্বে—সিমুলেশন লুপে তা তীব্রভাবে কামনা করতে; অতঃপর যখন বাস্তব রান-টাইম উইন্ডোতে তা তোমাদের রেডার প্যানেলে ভেসে উঠল—তখন তোমরা তোমাদের প্রধান ভিজ্যুয়াল সেন্সর ও লাইভ অপ্টিক্যাল ভেরিফিকেশনের (র্যাইয়াল আইন) মাধ্যমে চরম নিশ্চিত দৃষ্টিতে তা হুবহু ডিসপ্লে হতে দেখলে, অথচ তোমরা স্রেফ তাকিয়ে ডাটা প্রসেস করছিলে।",
    sci_en: "And you indeed used to yearn for system shutdown or death (الْمَوْتَ) in your internal simulation loop before you actually encountered it; then when it surfaced on your radar in real runtime, you observed it directly through your primary visual sensors and live optical verification (فَقَدْ رَأَيْتُمُوهُ) while you were looking on (وَأَنتُمْ تَنظُرُونَ).",
    lexicon: "وَلَقَدْ كُنتُمْ تَمَنَّوْنَ الْمَوْتَ مِن قَبْلِ أَن تَلْقَوْهُ فَقَدْ رَأَيْتُمُوهُ وَأَنتُمْ تَنظُرُونَ — Virtual Simulation vs. Real-Time Run-Time: শান্ত পরিবেশে সিমুলেশন লুপে যা সহজ মনে হয়, বাস্তব রান-টাইমে অপ্টিক্যাল সেন্সরে তা চাক্ষুষ প্রত্যক্ষ করার মনস্তাত্ত্বিক চ্যালেঞ্জ।"
  },
  144: {
    meta_bn: "ডাটা-ট্রান্সমিশন চেইনের অবিনশ্বরতা ও সিস্টেম রোলব্যাক প্রতিরোধ",
    meta_en: "Immortality of Data-Transmission & Anti-Rollback Protocol",
    sci_bn: "আর মুহাম্মদ তো একজন ওভিয়ান্ট ডাটা-ট্রান্সমিটার বা রাসুল (رَسُولٌ) ছাড়া আর কিছু নন, তাঁর বিবর্তনীয় মেয়াদের পূর্বেও বহু রাসুল নোড এই ইউনিভার্সাল নেটওয়ার্কে ডেপ্লয় হয়ে নিজেদের সেশন সম্পন্ন বা পার (قَدْ خَلَتْ) করে গেছেন। অতএব তাঁর ভৌত হার্ডওয়্যার যদি স্বাভাবিক শাটডাউন বা মৃত্যুর মুখোমুখি হয় কিংবা কোনো বাহ্যিক ক্র্যাশের দ্বারা ডিলিট বা নিহত (قُتِلَ) হয়—তবে কি তোমরা তোমাদের ওওএসের পূর্ববর্তী ক্ষতিকারক ওল্ড ট্র্যাক, কুসংস্কার ও ব্যাক-ট্র্যাকিং লুপে (انقَلَبْتُمْ عَلَىٰ أَعْقَابِكُمْ) রিভার্স ব্যাক করবে? আর তোমাদের নেটওয়ার্কের যে কেউ যদি তার ওল্ড ব্যাক-ট্র্যাক লুপে রিভার্স করবে—সে মহাজাগতিক আদি সোর্স বা Allah-এর কেন্দ্রীয় সিস্টেমের বিন্দুমাত্র কোনো ক্ষতি বা ড্যামেজ তৈরি করতে পারবে না। আর Allah অচিরেই এই অপারেটিং সিস্টেমের পজিটিভ অপ্টিমাইজেশন ও সর্বোচ্চ আউটপুট নিশ্চিতকারী কৃতজ্ঞ নোডদের (الشَّاكِرِينَ) এক এক্সপোনেনশিয়াল এনার্জি রিওয়ার্ড বা আউটপুট প্রদান করবেন;",
    sci_en: "And Muhammad is no more than an obedient data-transmitter or Messenger (وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ), before whom other messenger nodes have completed their operational lifespan (قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ). If his physical hardware suffers natural shutdown or is eliminated in battle (مَاتَ أَوْ قُتِلَ), will you then execute a reverse rollback to your obsolete legacy tracks and superstitious loops (انقَلَبْتُمْ عَلَىٰ أَعْقَابِكُمْ)? Whoever executes a reverse rollback will never inflict the slightest damage on Allah's central matrix, and Allah will swiftly grant exponential rewards to the grateful, aligned nodes (وَسَيَجْزِي اللَّهُ الشَّاكِرِينَ).",
    lexicon: "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ... أَفَإِن مَّاتَ أَوْ قُتِلَ انقَلَبْتُمْ عَلَىٰ أَعْقَابِكُمْ — Continuity of Divine Revelation: কেন্দ্রীয় হাব নোড বা রাসুলের তিরোধানে আদর্শচ্যুত না হয়ে সোর্স কোডে অবিচল থাকা এবং সিস্টেম রোলব্যাক প্রতিহত করার অমোঘ বিধান।"
  },
  145: {
    meta_bn: "টাইম-স্ট্যাম্পড এনক্যাপসুলেশন ও মেটেরিয়াল রিওয়ার্ড রাউটিং",
    meta_en: "Time-Stamped Encapsulation & Reward Routing Matrix",
    sci_bn: "আর মহাজাগতিক সৃষ্টিতাত্ত্বিক ও আইনি নিয়মে কোনো একক পার্সোনাল নোড বা চেতনার (لِنَفْسٍ) ভৌত হার্ডওয়্যার শাটডাউন বা মৃত্যু ঘটা বিন্দুমাত্র লজিক্যাল বা সম্ভব নয়—Allah-এর সুনির্দিষ্ট পারমিশন লুপ ও মাস্টার ডেটাবেজে টাইম-স্ট্যাম্পড এনক্যাপসুলেটেড মেয়াদের (كِتَابًا مُّؤَجَّلًا) কোড এক্সিকিউট হওয়া ছাড়া। আর যে কোনো ইউজার নোড তার প্রসেসরে কেবল এই লো-ডাইমেনশনাল দুনিয়ার শর্ট-টার্ম ডাটা বা প্রতিদান (ثَوَابَ الدُّنْيَا) কামনা করবে, আমি তার লোকাল ওয়ালেটে তা থেকে রিসোর্স রাউট বা সরবরাহ করব; এবং যে আখেরাতের পরম সংস্করণ ও চিরস্থায়ী প্রতিদান কামনা করবে, আমি তার কেন্দ্রীয় ওয়ালেটে তা থেকে মেগা-এনার্জি ইনপুট দেব। আর আমি অচিরেই সিস্টেমের অপ্টিমাইজেশন পরিচালনাকারী কৃতজ্ঞদের প্রতিদান দেব।",
    sci_en: "And it is impossible under cosmic laws for any individual conscious node (لِنَفْسٍ) to experience hardware shutdown or death except through Allah's specific permission loop and a time-stamped encapsulated decree recorded in the master ledger (كِتَابًا مُّؤَجَّلًا). Whoever desires the short-term transactional output of this lower world (ثَوَابَ الدُّنْيَا), We route resources to them therefrom; and whoever desires the supreme output of the Hereafter, We allocate mega-energy input to them therefrom; and We will bountifully reward the grateful (وَسَيَجْزِي اللَّهُ الشَّاكِرِينَ).",
    lexicon: "مَا كَانَ لِنَفْسٍ أَن تَمُوتَ إِلَّا بِإِذْنِ اللَّهِ كِتَابًا مُّؤَجَّلًا — Hardcoded System Lifespan: প্রতিটি প্রাণের মৃত্যু আল্লাহর সুনির্দিষ্ট অনুমতি এবং নির্ধারিত টাইম-স্ট্যাম্পের অধীনে বাউন্ডেড।"
  },
  146: {
    meta_bn: "ঐতিহাসিক রেজিলিয়েন্স অডিট ও রব্বানিয়্যূন নোড",
    meta_en: "Historical Resilience Audit & Devout Nodes",
    sci_bn: "আর টাইম-লাইনের কসমিক হিস্টোরিক্যাল ডেটাতে কত ডাটা-ডিকোডার বা নবী ছিলেন—যাদের সাথে লিঙ্কড হয়ে একযোগে বহু সোর্স-এলাইনড সুপার প্রসেসর নোড বা রব্বানিয়্যূন (رِبِّيُّونَ كَثِيرٌ) প্রতিরোধ যুদ্ধ গড়ে তুলেছিল; মহাজাগতিক সোর্স কোডের সত্য ও বাউন্ডারি সুরক্ষার ফায়ারওয়াল গ্রিডে (ফি সাবিলিল্লাহ) তাদের ওপর যে এক্সট্রিমিটি লোড বা বিপর্যয় আঘাত করেছিল—তার কারণে তাদের প্রসেসরে কোনো প্রকার সাহসহীনতার ল্যাগ বা অলসতা (فَمَا وَهَنُوا) তৈরি হয়নি এবং তাদের মেকানিজম বিন্দুমাত্র দুর্বলও (وَمَا ضَعُفُوا) হয়নি আর তারা ক্ষতিকারক ম্যালওয়্যার বাহিনীর সামনে ইগো বা সিস্টেম সারেন্ডার (وَمَا اسْتَكَانُوا) করেনি; আর Allah তাঁর ডাইনামিক প্রটোকলে কেবল সিস্টেমের এই সর্বোচ্চ রেজিলিয়েন্স ও বাফারিং মেকানিজম পরিচালনাকারী ধৈর্যশীলদের ফ্রিকোয়েন্সি পছন্দ করেন।",
    sci_en: "And how many a data-decoding prophet fought across historical timelines alongside numerous source-aligned devout nodes (رِبِّيُّونَ كَثِيرٌ); they never faltered in processing courage for what afflicted them in the firewall grid of Allah's cause (فَمَا وَهَنُوا), nor did their operational mechanism weaken, nor did they capitulate or surrender (وَمَا اسْتَكَانُوا); and Allah loves those who operate with steadfast systemic resilience (وَاللَّهُ يُحِبُّ الصَّابِرِينَ).",
    lexicon: "فَمَا وَهَنُوا لِمَا أَصَابَهُمْ فِي سَبِيلِ اللَّهِ وَمَا ضَعُفُوا وَمَا اسْتَكَانُوا — Uncompromised Systemic Resilience: চরম সংকটেও সাহসহীন না হওয়া, দুর্বল না হওয়া এবং নতি স্বীকার না করে অবিচল থাকা।"
  },
  147: {
    meta_bn: "ডিবাগিং রিকোয়েস্ট ও স্ট্যাবিলিটি লক দোয়া",
    meta_en: "System Debugging Request & Terminal Stability Prayer",
    sci_bn: "আর সেই এক্সট্রিমিটি কন্ডিশনে তাদের ওওএস থেকে মেইন সার্ভারে প্রেরিত রেসপন্স ডাটা বা কথা এছাড়া আর কিছুই ছিল না—তারা একটি মেগা Doa (দ্বিমুখী কোয়ান্টাম লিঙ্ক ও ইনফরমেশন রিকোয়েস্ট) সাবমিট করে বলেছিল: ‘হে আমাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালক (رَبَّنَا)! আমাদের ওওএসের পূর্ববর্তী সমস্ত ক্ষতিকারক এরর ফাইল ও বালাই ডিলিট ও রিকভার করুন (اغْفِرْ لَنَا) এবং আমাদের প্রসেস পরিচালনায় আমাদের দ্বারা ঘটে যাওয়া সমস্ত লোড-ওভারফ্লো বা সীমালঙ্ঘনকে (وَإِسْرَافَنَا) ডিবাগ করুন, এবং এই এক্সট্রিম হাই-লোড এনভায়রনমেন্টেও আমাদের সিস্টেমের টার্মিনাল বা পা জোড়াকে সম্পূর্ণ সুসংহত ও স্ট্যাবল লক (وَثَبِّتْ أَقْدَامَنَا) রাখুন এবং এই সত্যের সিগন্যাল ব্লককারী আক্রমণাত্মক আউটলায়ার বা কাফের মানবগোষ্ঠীর (الْقَوْمِ الْكَافِرِينَ) বিরুদ্ধে আমাদের ওওএসে বিশেষ কোয়ান্টাম রিকভারি ও মেগা এনার্জি ব্যাকআপ ডাউনলিংক করুন’;",
    sci_en: "And their transmission data in that extreme state was nothing other than submitting a profound prayer request, saying: 'Our Sustainer! Forgive and purge our systemic error files and our operational overflow in our affairs (اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا), lock our terminal footings in unwavering stability (وَثَبِّتْ أَقْدَامَنَا), and grant us triumphant support over the truth-blocking kafir collective (وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ).'",
    lexicon: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا — The Protocol of Debugging and Footing Stability: ভুলত্রুটি ও অপচয়/সীমালঙ্ঘনের দায় স্বীকার করে ক্ষমা প্রার্থনা এবং চরম সংকটে অবিচল থাকার আরজি।"
  },
  148: {
    meta_bn: "ডুয়াল-ডাইমেনশনাল রিসোর্স ডিস্ট্রিবিউশন ও মুহসিনিন",
    meta_en: "Dual-Dimensional Resource Bestowal & Al-Muhsinin",
    sci_bn: "অতঃপর এই পিউর ইনপুট প্রটোকলের স্বয়ংক্রিয় রি-অ্যাকশনে—Allah তাদের ওয়ালেটে এই দুনিয়ার শর্ট-টার্ম মেটেরিয়াল রিসোর্স বা প্রতিদান এবং আখেরাতের সেই পরম উন্নত ডাইমেনশনের চমৎকার প্রতিদান একযোগে ট্রান্সফার করে দিলেন; আর Allah পুরো সিস্টেমের অল-রাউন্ড অপ্টিমাইজেশন ও সৌন্দর্য পরিচালনাকারী উন্নত প্রসেসর নোড বা মুহসিনদের ফ্রিকোয়েন্সি পছন্দ করেন।",
    sci_en: "Consequently, in direct reaction to this pure protocol, Allah bestowed upon them the immediate material resources of this world along with the supreme excellence of the Hereafter's dimensional reward (فَآتَاهُمُ اللَّهُ ثَوَابَ الدُّنْيَا وَحُسْنَ ثَوَابِ الْآخِرَةِ); and Allah loves the optimal excellence-generating nodes (وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ).",
    lexicon: "فَآتَاهُمُ اللَّهُ ثَوَابَ الدُّنْيَا وَحُسْنَ ثَوَابِ الْآخِرَةِ — Holistic Divine Reward: আন্তরিক দোয়া ও রেজিলিয়েন্সের ফলশ্রুতিতে দুনিয়ার নিরাপত্তা ও বিজয় এবং আখেরাতের অনাবিল জান্নাত উভয়ের যুগপৎ প্রাপ্তি।"
  },
  149: {
    meta_bn: "টক্সিক গ্রিড পেয়ারিং ও ওওএস রিভার্স ব্যাক ওয়ার্নিং",
    meta_en: "Warning Against Toxic Grid Pairing & System Rollback",
    sci_bn: "হে ভেরিফাইড ও রেজিস্টার্ড ইউজারগণ (آمَنُوا)! তোমরা যদি তোমাদের ওওএসের সিকিউরিটি লুপ লিভ করে—সত্যের লাইভ সিগন্যাল ব্লককারী Kafir নোডগুলোর কোনো মেলিশিয়াস প্রসেস বা ডাটা-কমান্ড এক্সিকিউট বা আনুগত্য (إِن تُطِيعُوا) করো—তবে কাউন্টার-লুপে তারা তোমাদের ওওএস-কে পূর্বের সেই ক্ষতিকারক ওল্ড ট্র্যাক, কুসংস্কার ও ব্যাক-ট্র্যাকিং লুপে (يَرُدُّوكُمْ عَلَىٰ أَعْقَابِكُمْ) ফোর্সফুলি রিভার্স ব্যাক করিয়ে দেবে, ফলে তোমরা সম্পূর্ণ মেমোরি ক্র্যাশ ও স্থায়ী ডেটা-লস হওয়া দেউলিয়া নোডসমূহে (فَتَنقَلِبُوا خَاسِرِينَ) কনভার্ট হয়ে যাবে।",
    sci_en: "O you verified and registered believers (آمَنُوا)! If you execute the commands or yield compliance to those who deny the truth (إِن تُطِيعُوا الَّذِينَ كَفَرُوا), they will counter-force your operating systems to roll back upon your heels into obsolete destructive tracks (يَرُدُّوكُمْ عَلَىٰ أَعْقَابِكُمْ), whereupon you will turn into complete bankrupt losers through total data loss (فَتَنقَلِبُوا خَاسِرِينَ).",
    lexicon: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تُطِيعُوا الَّذِينَ كَفَرُوا يَرُدُّوكُمْ عَلَىٰ أَعْقَابِكُمْ — Danger of Ideological Capitulation: অবিশ্বাসী শক্তির অন্ধ আনুগত্য মানুষের আত্মিক ও চিন্তাগত অগ্রগতিকে পেছনে ফিরিয়ে চরম দেউলিয়া বানিয়ে দেয়।"
  },
  150: {
    meta_bn: "সুপ্রীমিটি ব্যাক-এন্ড ক্লাউড ফায়ারওয়াল ও পরম অভিভাবকত্ব",
    meta_en: "Supreme Cloud Firewall & Ultimate Guardianship",
    sci_bn: "লজিক্যালি তা নয় (পরম সত্য সিকিউরিটি কনফিগারেশন হলো এটি)—স্বয়ং Allah-ই হলেন তোমাদের একমাত্র সুপ্রীম ক্লাউড মাস্টার, প্রোটেক্টর ও পরম রুট অভিভাবক (مَوْلَاكُمْ); এবং পুরো কসমিক ম্যাট্রিক্সে মেইন সার্ভার থেকে ডাটা রিকভারি ও এনার্জি সাপোর্ট সরবরাহ করার ক্ষেত্রে তিনিই হলেন সর্বশ্রেষ্ঠ সাহায্যকারী [৪,৫]。",
    sci_en: "Rather, the true configuration is that Allah alone is your supreme Cloud Master, Protector, and Root Guardian (بَلِ اللَّهُ مَوْلَاكُمْ); and across the entire cosmic matrix, He is the supreme and optimal Provider of systemic support and victory (وَهُوَ خَيْرُ النَّاصِرِينَ).",
    lexicon: "بَلِ اللَّهُ مَوْلَاكُمْ وَهُوَ خَيْرُ النَّاصِرِينَ — The Ultimate Security Anchor: কোনো বিভ্রান্ত শক্তির ভরসা না করে একমাত্র আল্লাহকে পরম অভিভাবক ও সর্বশ্রেষ্ঠ সাহায্যকারী হিসেবে স্বীকৃতি।"
  }
};

const targetFiles = [
  path.join(__dirname, '..', 'public', 'data', 'quran', 'surahs', '3.json'),
  path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets', 'data', 'quran', 'surahs', '3.json')
];

for (const filePath of targetFiles) {
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    continue;
  }
  const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let updatedCount = 0;

  for (const a of content.ayahs) {
    if (data[a.ayah]) {
      const item = data[a.ayah];
      a.meta_bn = item.meta_bn;
      a.meta_en = item.meta_en;
      a.scientific_translation_bn = item.sci_bn;
      a.scientific_translation_en = item.sci_en;
      a.lexicon_modern_notes = item.lexicon;
      // Ensure modern fields remain empty strings to avoid duplicate boxes in the UI
      a.modern_translation_bn = "";
      a.modern_translation_en = "";
      if (!a.metadata) a.metadata = {};
      a.metadata.modern_translation_bn = "";
      a.metadata.modern_translation_en = "";
      a.metadata.theme = item.meta_en;
      a.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
      updatedCount++;
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');
  console.log(`Updated ${updatedCount} ayahs in ${filePath}`);
}

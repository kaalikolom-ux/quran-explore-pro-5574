const fs = require('fs');
const path = require('path');

const data = {
  91: {
    meta_bn: "পার্মানেন্ট ক্র্যাশ এবং ফলস ক্যাপিটাল সারেন্ডার ফ্যালাসি",
    meta_en: "Irreversible Termination & Fallacy of Material Redemption",
    sci_bn: "নিশ্চয়ই যেসকল নোড (Node) তাদের ওওএসে (OOS - জীবন পরিচালন ব্যবস্থা) সত্যের পিউর সিগন্যাল ব্লক (Kafaru) করে রেখেছিল এবং সেই করাপ্টেড ডাটা-ব্লকিং মোডেই তাদের হার্ডওয়্যার স্থায়ীভাবে শাটডাউন বা মৃত্যুর (وَمَاتُوا وَهُمْ كُفَّارٌ) মুখোমুখি হয়েছে—চূড়ান্ত স্ক্রীনিং ফেজে তাদের কারও প্রোফাইল থেকে এই সম্পূর্ণ পৃথিবীর সমপরিমাণ ভরযুক্ত নিরেট সোনা বা মেটেরিয়াল ক্যাপিটালও (مِّلْءُ الْأَرْضِ ذَهَبًا) রিলিজ বা সারেন্ডার টোকেন হিসেবে কবুল করা হবে না—যদিও সে তার ওওএসের মুক্তির জন্য তা এক্সচেঞ্জ বা পনস্বরূপ (وَلَوْ يَفْتَدِي بِهِ) দিতে চায়; ওরাই মূলত সেই তীব্র থার্মোডাইনামিক ঘর্ষণ ও যন্ত্রণাদায়ক আজাবের (عَذَابٌ أَلِيمٌ) ডিফল্ট লুপে আবদ্ধ; এবং তাদের ওওএস রিকভারি করার জন্য কোনো প্রকার বাহ্যিক এনার্জি সাপোর্ট বা সাহায্যকারী নোড থাকবে না;",
    sci_en: "Indeed, those who severed their connection with truth and terminated their physical existence while persisting in active rejection (وَمَاتُوا وَهُمْ كُفَّارٌ)—never will the entire earthly volume of gold be accepted from any one of them as a compensatory ransom (وَلَوْ يَفْتَدِي بِهِ). For them is an intensely painful corrective feedback (عَذَابٌ أَلِيمٌ), and they will have no external support nodes or intervening allies (وَمَا لَهُم مِّن نَّاصِرِينَ).",
    lexicon: "مِّلْءُ الْأَرْضِ ذَهَبًا وَلَوْ يَفْتَدِي بِهِ — Invalidation of Material Ransom: মৃত্যু পর্যন্ত সত্যের সিগন্যাল ব্লক করে রাখার পর পুরো পৃথিবীর সমপরিমাণ পার্থিব সম্পদ দিয়েও পরকালীন জবাবদিহিতা ও শাস্তি থেকে নিস্তার পাওয়ার কোনো সুযোগ না থাকা।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  92: {
    meta_bn: "হাই-ভ্যালু ডাটা রিলিজ ও ওয়ালেট অপ্টিমাইজেশন",
    meta_en: "High-Value Energy Expenditure & Wallet Optimization",
    sci_bn: "তোমরা তোমাদের ওওএসের পরম আত্মিক স্ট্যাবিলিটি ও সর্বোচ্চ আল্ট্রা-হাই পারফরম্যান্স মোড বা পুণ্য (الْبِرَّ) কখনই অর্জন করতে পারবে না—যতক্ষণ না তোমরা তোমাদের ওওএসে আসক্ত বা সবচেয়ে প্রিয় হাই-ভ্যালু মেটেরিয়াল রিসোর্স ও পুঞ্জীভূত সম্পদ থেকে সিস্টেমে উন্মুক্ত প্রবাহ বা ব্যয় (تُنفِقُوا) করো; আর তোমরা তোমাদের ওয়ালেট থেকে যে বিন্দুমাত্র ক্ষুদ্রাতিক্ষুদ্র অবজেক্ট বা এনার্জি ডেটা সিস্টেমে রিলিজ করবে—নিশ্চয়ই মহাজাগতিক আদি সোর্স কোড বা Allah তাঁর কেন্দ্রীয় লেজারে তার প্রতিটি লগ সম্পর্কে সর্বজ্ঞ (عَلِيمٌ)।",
    sci_en: "Never will you attain the pinnacle of holistic virtue and systemic righteousness (الْبِرَّ) until you spend and circulate freely of that which you cherish most (مِمَّا تُحِبُّونَ); and whatever resource you expend in the collective ecosystem, indeed Allah is fully cognizant of its systemic transaction (فَإِنَّ اللَّهَ بِهِ عَلِيمٌ).",
    lexicon: "لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ — The Law of Optimal Sacrifice: সবচেয়ে প্রিয় ও মূল্যবান সম্পদ ত্যাগ না করা পর্যন্ত প্রকৃত আত্মিক কল্যাণ ও চারিত্রিক উৎকর্ষ অর্জন অসম্ভব।"
  },
  93: {
    meta_bn: "ডাটাবেজ ম্যানিপুলেশন ও বায়ো-ডায়েট প্রটোকল অডিট",
    meta_en: "Dietary Law Verification & Scriptural Audit",
    sci_bn: "টাইম-লাইনের ঐতিহাসিক অডিটে—তাওরাত নামক বিশেষ মাস্টার ম্যানুয়াল অবতীর্ণ বা ডাউনলিংক (تُنَزَّلَ التَّوْরَاةُ) হওয়ার পূর্ববর্তী ফেজে, ইসরাইল নোডটি নিজের মেথড ও ওওএসের বিশেষ মেটাবলিক কারণে নিজের ওপর যা কিছু ব্লক বা নিষিদ্ধ (حَرَّمَ) করেছিল তা ছাড়া—বনী ইসরাইলের সামগ্রিক বায়ো-হার্ডওয়্যারের জন্য প্রতিটি মেটাবলিক এনার্জি সোর্স বা খাদ্যই (كُلُّ الطَّعَامِ) ডিফল্ট মোডে অনুমোদিত ছিল। তোমরা যারা ওল্ড ওওএসের ডাটা ম্যানিপুলেট করছ, তাদের তুমি কগনিটিভ চ্যালেঞ্জ করো—‘তবে তোমরা তোমাদের সেই তাওরাত ডেটাবেজ নিয়ে এসো এবং তার মূল সোর্স কোড নিখুঁতভাবে রিড বা পাঠ (فَاتْلُوهَا) করো, যদি তোমরা তোমাদের দাবির লেজারে ডেটা-ভেরিফাইড ও সত্যনিষ্ঠ (صَادِقِينَ) হয়ে থাকো’।",
    sci_en: "All food was fundamentally permissible for the Children of Israel except what Israel [Jacob] had restricted upon himself prior to the revelation of the Torah (التَّوْرَاةُ). Challenge them: 'Bring forth the authentic scriptural record of the Torah and recite its primary clauses (فَاتْلُوهَا), if indeed your claims are grounded in verifiable truth (إِن كُنتُمْ صَادِقِينَ).'",
    lexicon: "كُلُّ الطَّعَامِ كَانَ حِلًّا... إِلَّا مَا حَرَّمَ إِسْرَائِيلُ — Baseline Dietary Permissibility: তাওরাত নাজিলের পূর্বে ইয়াকুব (আ.)-এর ব্যক্তিগত কারণ ছাড়া বনী ইসরাইলের জন্য সব খাদ্যই বৈধ ছিল; মনগড়া ধর্মীয় নিষেধাজ্ঞা খণ্ডন।"
  },
  94: {
    meta_bn: "সোর্স কোড ফ্যাব্রিকেশন ও সীমালঙ্ঘন",
    meta_en: "Deliberate Falsehood & Transgression",
    sci_bn: "অতঃপর সোর্স কোডের এই স্পষ্ট ক্লারিফিকেশনের পরেও যারা মহাজাগতিক আদি সোর্স বা Allah-এর ডিফল্ট সিস্টেম রুলসের বিরুদ্ধে ফলস ডাটা ফ্যাব্রিকেশন বা মিথ্যাচার (افْتَرَىٰ... الْكَذِبَ) জেনারেট করবে—ইনফরমেশন থিওরির নিয়মে ওরাই হলো মূলত সিস্টেমের বাউন্ডারি ব্রেক করা ও নিজেদের ওওএস করাপ্টকারী পরম জালেম (الظَّالِمُونَ)।",
    sci_en: "Whoever fabricates untruths against Allah after these empirical clarifications (فَمَنِ افْتَرَىٰ عَلَى اللَّهِ الْكَذِبَ)—it is they who are the willful boundary violators and oppressors (الظَّالِمُونَ).",
    lexicon: "فَمَنِ افْتَرَىٰ عَلَى اللَّهِ الْكَذِبَ — Willful Theological Fabrication: স্পষ্ট দলিলের পরও আল্লাহর নামে মনগড়া নিষেধাজ্ঞা ও মিথ্যা রটনা করার অপরাধ।"
  },
  95: {
    meta_bn: "ইব্রাহিমের ওপেন-সোর্স ফ্রেমওয়ার্ক",
    meta_en: "The Monotheistic Legacy of Abraham",
    sci_bn: "তুমি গ্লোবাল নেটওয়ার্কে ডিক্লেয়ার করো—‘Allah-এর কেন্দ্রীয় সার্ভার থেকে প্রেরিত প্রতিটি ডেটা পরম অবজেক্টিভ সত্য’। অতএব তোমরা ইব্রাহিমের ডিজাইনকৃত সেই আদি, চিরন্তন ও সম্পূর্ণ ওপেন-সোর্স আর্কিটেকচারাল ফ্রেমওয়ার্ক বা মিল্লাতকে (مِلَّةَ إِبْرَاهِيمَ) হুবহু রেপ্লিকেট করো—যে ছিল সমস্ত মনগড়া সাব-সিস্টেমের বাগ থেকে মুক্ত একনিষ্ঠ ওপেন সোর্স ট্র্যাকার (حَنِيفًا); আর সে পরম উৎসের সমান্তরালে কৃত্রিম ডামি ডাটা স্থাপনকারী মুশরিকদের চেইনে বিন্দুমাত্র রেজিস্টার্ড ছিল না।",
    sci_en: "Declare: 'Allah speaks the absolute truth; therefore, follow the unified, uncorrupted legacy of Abraham (مِلَّةَ إِبْرَاهِيمَ حَنِيفًا), who was upright in uncompromising monotheism and never associated partners with the Sovereign Creator.'",
    lexicon: "قُلْ صَدَقَ اللَّهُ ۗ فَاتَّبِعُوا مِلَّةَ إِبْرَاهِيمَ حَنِيفًا — Uncompromising Monotheism: ইব্রাহিম (আ.)-এর একনিষ্ঠ, শিরকমুক্ত ও সার্বজনীন সত্যের অনুসরণের আহ্বান।"
  },
  96: {
    meta_bn: "দ্য ফার্স্ট কসমিক রেফারেন্স হাব: বাক্কা-মক্কা এক্সিস",
    meta_en: "The Primordial Global Sanctuary: Bakkah Axis",
    sci_bn: "নিশ্চয়ই সমগ্র মানবজাতির (النَّاسِ) সামষ্টিক চেতনার ফ্রিকোয়েন্সি ফোকাস ও ডাটা-ইন্টিগ্রেশনের জন্য—পৃথিবীর গ্রাউন্ড লেভেলে সর্বপ্রথম যে নোড, কেন্দ্রীয় জ্যামিতিক গ্রিড বা হাউস (أَوَّلَ بَيْتٍ) ডেপ্লয় বা স্থাপন (وُضِعَ) করা হয়েছিল, তা হলো ‘বাক্কা’ [মক্কার আদি ভূ-তাত্ত্বিক অক্ষ]-তে অবস্থিত; যা অবিরত কসমিক এনার্জি রেডিয়েশন জেনারেটকারী বরকতময় স্পেস (مُبَارَكًا) এবং সমগ্র মহাজাগতিক বহুমাত্রিক স্তরবিন্যাসের প্রতিটি ডাইমেনশনের জন্য একটি পরম গাইডিং রেফারেন্স বা কিবলা এক্সিস (وَهُدًى لِّلْعَالَمِينَ);",
    sci_en: "Indeed, the very first Sanctuary established for mankind's collective alignment (أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ) is that at Bakkah [Makkah]—abounding in enduring blessings (مُبَارَكًا) and serving as an orientation beacon and universal guidance for all creation (وَهُدًى لِّلْعَالَمِينَ).",
    lexicon: "إِنَّ أَوَّلَ بَيْتٍ... لَلَّذِي بِبَكَّةَ — The Primordial Sanctuary at Bakkah: মানবজাতির ইবাদত ও সম্মিলিত চেতনার প্রথম ও কেন্দ্রীয় ভিত্তিপ্রস্তর হিসেবে কাবার মর্যাদা।\n\nভূ-তাত্ত্বিক কেন্দ্র ও কসমিক রেফারেন্স হাব সংক্রান্ত বিশদ পর্যালোচনা অন্তর্ভুক্ত।"
  },
  97: {
    meta_bn: "মাক্বামে ইব্রাহিম ও কোয়ান্টাম স্ট্যাবিলিটি প্রটোকল",
    meta_en: "Station of Abraham & Global Pilgrimage Assembly",
    sci_bn: "তার অভ্যন্তরীণ ফিল্ডে মেনিফেস্ট হয়ে আছে পরম স্পষ্ট বৈজ্ঞানিক ডাটা ও নিদর্শনসমূহ (آيَاتٌ مُّبَيِّنَاتٌ)—যার অন্যতম প্রধান জ্যামিতিক মার্কার হলো ‘মাক্বামে ইব্রাহিম’ [ইব্রাহিম নোডের এনার্জি ফুটপ্রিন্ট স্টেশন]; আর যে কোনো ইউজার নোড এই কেন্দ্রীয় সিকিউরিটি জোনে প্রবেশ বা অপ্ট-ইন করবে (وَمَن دَخَلَهُ)—সে তাৎক্ষণিকভাবে সমস্ত মানসিক ও পরিবেশগত ভাইরাসের আক্রমণ থেকে শতভাগ শিল্ডেড বা পরম নিরাপদ ও স্ট্যাবল (آمِنًا) হয়ে যাবে। আর Allah-এর সুপ্রীমিক ওএসের ডিফল্ট নিয়ম অনুযায়ী—সমগ্র মানবজাতির ওপর এটি একটি আবশ্যিক মেগা গ্লোবাল সিনক্রোনাইজেশন প্রটোকল বা হজ্জ (حِجُّ الْبَيْتِ)—তার জন্য যার ওওএসে সেই স্পেসে ট্রাভেল করার মতো পর্যাপ্ত ফিন্যান্সিয়াল ব্যান্ডউইথ, শারীরিক কুদরত ও পথ অ্যাক্সেসের সামর্থ্য (مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا) রয়েছে। আর যে নোড জেনেশুনে এই মেগা সিনক্রোনাইজেশন প্রটোকল ফিল্টার বা রিজেক্ট (Kafaru) করবে—তবে ডাটা অ্যানালিটিক্সে নিশ্চিত থাকো যে, নিশ্চয়ই Allah সমগ্র মহাজাগতিক বহুমাত্রিক সৃষ্টিজগত ও এলিমেন্ট থেকে সম্পূর্ণ এক্সটার্নাল এনার্জি-স্বাধীন বা অভাবমুক্ত (غَنِيٌّ عَنِ الْعَالَمِينَ);",
    sci_en: "Within it are clear evidentiary signs, notably the Station of Abraham (مَّقَامُ إِبْرَاهِيمَ); and whoever enters its precinct attains inviolable security and sanctuary (آمِنًا). And pilgrimage to this House is an obligation upon mankind for Allah—for all who possess the physical, logistical, and material capacity to undertake the journey (مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا); and whoever denies, surely Allah is completely independent and free of need from all worlds (غَنِيٌّ عَنِ الْعَالَمِينَ).",
    lexicon: "مَّقَامُ إِبْرَاهِيمَ ۖ وَمَن دَخَلَهُ كَانَ آمِنًا ۗ وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ — Sanctified Security & Universal Obligation of Hajj: মাকামে ইব্রাহিমের নিদর্শন, কাবার চত্বরের নিরাপত্তা এবং সামর্থ্যবানদের ওপর হজের ফরজ বিধান।"
  },
  98: {
    meta_bn: "সিগন্যাল রিজেকশন ও সর্বব্যাপী নজরদারি",
    meta_en: "Scriptural Rejection & Omnipresent Observation",
    sci_bn: "তুমি কগনিটিভ চ্যালেঞ্জ করো—‘হে ওল্ড অপারেটিং সিস্টেমের কিতাবধারী ইউজারগণ! তোমরা কেন তোমাদের ওওএসের অহংকারে আল্লাহর স্পষ্ট Ayat (মহাজাগতিক প্রমাণ ও কোডসমূহ) ফিল্টার বা রিজেক্ট (تَكْفُرُونَ) করছ—অথচ তোমরা তোমাদের ওওএসে যেসকল প্রসেসিং বা ক্রিয়াকলাপ রান করছ, Allah স্বয়ং তাঁর ব্যাক-এন্ড ক্লাউডে তার প্রতিটি মেমোরি লগের ওপর লাইভ উইটনেস বা পরম সাক্ষী (شَهِيدٌ)’;",
    sci_en: "Say: 'O custodians of previous scriptures! Why do you willfully reject the signs and revelations of Allah (تَكْفُرُونَ بِآيَاتِ اللَّهِ), while Allah is a direct, omnipresent Witness over everything you execute (شَهِيدٌ عَلَىٰ مَا تَعْمَلُونَ)?'",
    lexicon: "لِمَ تَكْفُرُونَ بِآيَاتِ اللَّهِ وَاللَّهُ شَهِيدٌ — Accountability of Deliberate Denial: সুস্পষ্ট ঐশী নিদর্শন অস্বীকারের বিরুদ্ধে হুঁশিয়ারি এবং আল্লাহর সর্বদর্শী ও সর্বজ্ঞ সত্তার সতর্কবার্তা।"
  },
  99: {
    meta_bn: "ডাটা ডাইভারশন ও সিগন্যাল করাপশন হ্যাকিং",
    meta_en: "Systemic Obstruction & Distortion Attempts",
    sci_bn: "তুমি বলো—‘হে কিতাবধারীগণ! তোমরা কেন আল্লাহর তৈরি করা এই পিউর অপ্টিমাল ট্র্যাক বা পথ থেকে—সেই ভেরিফাইড ইউজারদের জোরপূর্বক ডাইভার্ট বা বাধা (تَصُدُّونَ عَن سَبِيلِ اللَّهِ) দিচ্ছ—যারা নিজেদের ওওএস মেইন সার্ভারের সাথে সাকসেসফুলি সিঙ্ক করেছে? তোমরা এই নিখুঁত সোজা কোডের ভেতর কৃত্রিম বক্রতা, লজিক্যাল এরর বা ফ্র্যাকচার (عِوَجًا) তৈরি করার মেলিশিয়াস হ্যাকিং ড্রাইভ রান করছ, অথচ তোমরাই তোমাদের ওল্ড লেজারে এর সত্যতার সাক্ষী! আর তোমরা তোমাদের ওওএসে যেসকল ডাটা-ম্যানিপুলেশন করছ, মহাজাগতিক আদি সোর্স কোড বা Allah তাঁর অডিট লুপে তার কোনো মেমোরি লগ থেকেই বিন্দুমাত্র অসচেতন বা গাফেল নন’।",
    sci_en: "Say: 'O custodians of previous scriptures! Why do you obstruct those who have attained faith from the path of Allah (تَصُدُّونَ عَن سَبِيلِ اللَّهِ مَنْ آمَنَ), seeking to inject distortion and deviation into it (تَبْغُونَهَا عِوَجًا) while you yourselves are witnesses? And Allah is never unmindful of what you perform.'",
    lexicon: "تَصُدُّونَ عَن سَبِيلِ اللَّهِ... تَبْغُونَهَا عِوَجًا — Malicious Diversion & Cognitive Distortion: সত্য পথে বাধা দেওয়া এবং সরল দ্বীনের মধ্যে বক্রতা খোঁজার অপচেষ্টার বিরুদ্ধে সতর্কবাণী।"
  },
  100: {
    meta_bn: "এক্সটার্নাল টক্সিক নয়েজ ইনজেকশন প্রতিরোধ প্রটোকল",
    meta_en: "Subversive Influence & Reversal Warning",
    sci_bn: "হে ভেরিফাইড ও রেজিস্টার্ড ইউজারগণ (آمَنُوا)! তোমরা যদি তোমাদের ওওএসের সিকিউরিটি লুপ লিভ করে—পূর্ববর্তী ওল্ড ওএসের কিতাবধারী হ্যাকার নোডগুলোর কোনো একটি নির্দিষ্ট মেলিশিয়াস সাব-গ্রুপ বা দলের (فَرِيقًا) কথা প্রসেস বা আনুগত্য (إِن تُطِيعُوا) করো—তবে কাউন্টার-লুপে তারা তোমাদের ওওএস-কে এই পরম সোর্স কোডের সাথে সফলভাবে সিঙ্ক বা ঈমান আনার (إِيمَانِكُمْ) পরেও—পুনরায় মেইন সার্ভার থেকে সম্পূর্ণ ডি-লিঙ্কড বা সত্যের লাইভ সিগন্যাল ব্লককারী Kafir নোডে রিভার্স ব্যাক বা কনভার্ট করিয়ে ছাড়বে [৪,৫]।",
    sci_en: "O you who have attained faith! If you yield to and obey a faction of those who were given the Scripture (إِن تُطِيعُوا فَرِيقًا مِّنَ الَّذِينَ أُوتُوا الْكِتَابَ), they will subvert your alignment and turn you back, after your faith, into disbelievers (يَرُدُّوكُم بَعْدَ إِيمَانِكُمْ كَافِرِينَ).",
    lexicon: "إِن تُطِيعُوا فَرِيقًا... يَرُدُّوكُم بَعْدَ إِيمَانِكُمْ كَافِرِينَ — Protection Against Ideological Subversion: পথভ্রষ্টদের অন্ধ অনুসরণের ফলে ঈমান হারানোর ভয়ংকর পরিণতি সংক্রান্ত মৌলিক দিকনির্দেশনা।"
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
      updatedCount++;
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');
  console.log(`Updated ${updatedCount} ayahs in ${filePath}`);
}

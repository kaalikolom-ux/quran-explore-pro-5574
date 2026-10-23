const fs = require('fs');
const path = require('path');

const data = {
  101: {
    meta_bn: "সেন্ট্রাল রেফারেন্স ট্র্যাক ও সুরক্ষা লিঙ্ক",
    meta_en: "Central Reference Track & Divine Adherence",
    sci_bn: "আর তোমরা কোন লজিক্যাল ক্যালকুলেশনে তোমাদের ওওএসে (OOS - জীবন পরিচালন ব্যবস্থা) সত্যের পিউর সিগন্যাল ব্লক (Kafaru) করতে পারো—অথচ তোমাদের রিসিভার ইন্টারফেসে (Receiver Interface) অবিরত ব্রডকাস্ট বা রিড (تُتْلَىٰ) করা হচ্ছে Allah-এর পরম স্পষ্ট Ayat (মহাজাগতিক প্রমাণ ও প্যারামিটার) এবং তোমাদের নেটওয়ার্ক গ্রিডেই সচল রয়েছেন তাঁর ডেপ্লয়কৃত প্রধান ডাটা-ট্রান্সমিশন চেইন বা রাসুল (رَسُولُهُ)? আর যে কোনো ইউজার নোড (Node) মহাজাগতিক আদি সোর্স বা Allah-এর কেন্দ্রীয় ফায়ারওয়ালের সাথে নিজেকে শক্তভাবে লিঙ্ক বা আঁকড়ে (يَعْتَصِم) ধরবে—সে গাণিতিকভাবে নিশ্চিতভাবে রি-অ্যালাইন বা হেদায়াত পাবে একটি সর্বোচ্চ অপ্টিমাইজড, সুদৃঢ় ও সরাসরি সোর্সের সাথে কানেক্টেড সেন্ট্রাল রেফারেন্স ট্র্যাকে (صِرَاطٍ مُّسْتَقِيمٍ);",
    sci_en: "How could you sever your connection with truth while the revelations and signs of Allah are being continuously conveyed to you (تُتْلَىٰ عَلَيْكُمْ آيَاتُ اللَّهِ) and His Messenger remains active among you? And whoever firmly adheres to Allah (وَمَن يَعْتَصِم بِاللَّهِ) is assuredly guided unto an unwavering, straight path (صِرَاطٍ مُّسْتَقِيمٍ).",
    lexicon: "وَمَن يَعْتَصِم بِاللَّهِ فَقَدْ هُدِيَ إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ — Steadfast Divine Adherence: আল্লাহর সুস্পষ্ট নিদর্শন ও রাসুলের উপস্থিতির পর আল্লাহর সাথে দৃঢ় সম্পর্ক বজায় রাখাই সরল সঠিক পথের একমাত্র নিশ্চয়তা।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  102: {
    meta_bn: "চূড়ান্ত সিস্টেম বাউন্ডারি ও তাকওয়া কোড",
    meta_en: "Optimal Boundary Compliance & Terminal Integrity",
    sci_bn: "হে ভেরিফাইড ও রেজিস্টার্ড ইউজারগণ (آمَنُوا)! তোমরা মহাজাগতিক আদি সোর্স কোডের বাউন্ডারি কোড ও প্রটোকল সিকিউরিটি যথাযথ গাণিতিক সমতায় মেনে চলো (اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ) এবং তোমাদের এই ভৌত হার্ডওয়্যার যেন পার্মানেন্টলি শাটডাউন বা মৃত্যুর (وَلَا تَمُوتُنَّ) মুখোমুখি না হয়—তোমাদের ওওএস-কে এই সুপ্রীমিক ওএসের সাথে শতভাগ ইন্টিগ্রেটেড ও এলাইনড ইউজার বা মুসলিম (مُّسْلِمُونَ) মোডে লক রাখা ছাড়া;",
    sci_en: "O you who have attained faith! Maintain consciousness and reverence of Allah with the full measure of vigilance due to Him (اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ), and ensure that you do not face physical death except while in a state of complete surrender and systemic alignment as Muslims (مُّسْلِمُونَ).",
    lexicon: "اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ — Absolute Taqwa & Final Devotion: আল্লাহর প্রাপ্য চূড়ান্ত তাকওয়া অবলম্বন এবং জীবনের শেষ মুহূর্ত পর্যন্ত অবিচলভাবে মুসলিম থাকার পরম নির্দেশ।"
  },
  103: {
    meta_bn: "মেগা গ্লোবাল ডাটা-ইন্টিগ্রেশন: হাবলুল্লাহ মেকানিজম",
    meta_en: "Universal Collective Unity: The Rope of Allah",
    sci_bn: "আর তোমরা সামষ্টিক লুপে সমগ্র মানবজাতি নেটওয়ার্ক একযোগে Allah-এর পাঠানো সেই কেন্দ্রীয় সুরক্ষা কম্যুনিকেশন ক্যাবল বা পরম রশিকে (بِحَبْلِ اللَّهِ) শক্তভাবে লিঙ্ক করো এবং পরস্পরের মধ্যে কোনো প্রকার ডাটা-ফ্র্যাকচার, নেটওয়ার্ক স্প্লিট বা বিচ্ছিন্নতা (وَلَا تَفَرَّقُوا) তৈরি করো না; আর তোমরা তোমাদের ওওএসে আল্লাহর সেই বিশেষ সোর্স-রিসোর্স ও নেয়ামত রিকল করো—যখন তোমরা ওল্ড ওওএসের বাগে লুপড হয়ে পরস্পরের বিপরীতমুখী ক্ষতিকারক আউটলায়ার বা শত্রু (أَعْدَاءً) ছিলে, অতঃপর তিনি তোমাদের মূল চিন্তা প্রসেসিং সেন্টার বা হৃদয়গুলোর (قُلُوبِكُمْ) ফ্রিকোয়েন্সি ম্যাচিং করিয়ে প্রীতি স্থাপন করে দিলেন, ফলে তোমরা তাঁর বিশেষ এনার্জি ফিডব্যাকে একটি সুসংহত নেটওয়ার্ক চেইনের কো-নোড বা ভাই ভাই হয়ে গেলে। আর তোমরা তোমাদের ওওএসের উচ্চ-এন্ট্রপির কারণে ধ্বংসাত্মক থার্মোডাইনামিক ক্র্যাশ-জোন বা আগুনের গর্তের (حُفْرَةٍ مِّنَ النَّارِ) একদম ডেড-এন্ড কিনারে ছিলে, অতঃপর তিনি তোমাদের ওওএস-কে সেখান থেকে এক্সট্রাক্ট করে পরম রক্ষা করলেন; ঠিক এভাবেই Allah তোমাদের জন্য প্রতিটি ডাইনামিক ক্রিস্টাল-ক্লিয়ার ডাটা-প্যারামিটার স্পষ্ট ডিকোড করেন—যাতে তোমরা সর্বদা অপ্টিমাল ট্র্যাকে সিনক্রোনাইজড বা হেদায়াত লাভ করতে পারো;",
    sci_en: "And hold firmly to the rope of Allah collectively (وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا) and do not become fractured and divided (وَلَا تَفَرَّقُوا). Remember the profound favor of Allah upon you: how you were once hostile adversaries, then He harmonized your hearts with mutual affinity (فَأَلَّفَ بَيْنَ قُلُوبِكُمْ), so that by His grace you became brothers; and you were balanced on the precipice of a destructive pit of fire, and He rescued you from it. Thus does Allah make clear His revelations that you may remain rightly guided.",
    lexicon: "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا — The Central Bond of Unity: অনৈক্য ও বিভেদ পরিহার করে আল্লাহর দ্বীন ও কুরআনের রশিকে সম্মিলিতভাবে আঁকড়ে ধরার সামাজিক নিরাপত্তা দর্শন।"
  },
  104: {
    meta_bn: "সিস্টেম অডিট ও ফিল্টারিং সাব-নেটওয়ার্ক ডেপ্লয়মেন্ট",
    meta_en: "Institutional Systemic Reform & Oversight",
    sci_bn: "আর তোমাদের মেইন নেটওয়ার্ক গ্রিড থেকে এমন একটি সুনির্দিষ্ট হাই-পারফর্মিং নোড-ক্লাস্টার বা বিশেষ বিশেষজ্ঞ দল (أُمَّةٌ) সর্বদা ডেপ্লয়ড বা সচল থাকা উচিত—যারা অবিরত পুরো সিস্টেমকে পজিটিভ এনার্জি ও পরম কল্যাণের (الْخَيْرِ) দিকে ড্রাইভ বা আহ্বান করবে এবং সমাজে প্রচলিত সর্বোত্তম অপ্টিমাইজড আইনি প্রটোকল বা সৎকাজের (بِالْمَعْرُوفِ) নির্দেশ দেবে এবং ওওএস করাপ্টকারী সমস্ত মেলিশিয়াস কুসংস্কার, অন্যায় ও ক্ষতিকর কাজ বা অসৎকাজকে (الْمُنكَرِ) ফিল্টার আউট বা নিষেধ করবে; আর ওরাই হলো মূলত নিজেদের সিস্টেমকে সর্বোচ্চ মাত্রায় সচল ও চিরস্থায়ী এন্ট্রপি-মুক্ত রাখা পরম সফল ইউজার (الْمُفْلِحُونَ);",
    sci_en: "And let there arise from among you a dedicated community (أُمَّةٌ) actively inviting unto universal good (يَدْعُونَ إِلَى الْخَيْرِ), enjoining that which is objectively ethical and sound (يَأْمُرُونَ بِالْمَعْرُوفِ), and prohibiting what is detrimental and corrupt (وَيَنْهَوْنَ عَنِ الْمُنكَرِ); and it is they who will achieve ultimate prosperity and enduring success (الْمُفْلِحُونَ).",
    lexicon: "أُمَّةٌ يَدْعُونَ إِلَى الْخَيْرِ... وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ — Institutional Oversight & Moral Rectification: সমাজে কল্যাণ প্রতিষ্ঠা এবং অন্যায়ের প্রতিরোধে সর্বদা একটি সক্রিয় কার্যকর দল বহাল রাখার আবশ্যকতা।"
  },
  105: {
    meta_bn: "ডাটা-স্প্লিট এবং মেমোরি করাপশন বালাই নিষেধাজ্ঞা",
    meta_en: "Sectarian Fragmentation & Disciplinary Warning",
    sci_bn: "আর তোমরা ভুলেও ওওএসে সেই প্রাচীন বিচ্যুত ইউজারদের মতো কনফিগারেশন রান করো না—যারা তাদের রিসিভারে ক্রিস্টাল-ক্লিয়ার ডাটা ও গাণিতিক প্রমাণসমূহ (الْبَيِّنَاتُ) ডাউনলিংক হওয়ার পরেও স্রেফ ইগোর কারণে নেটওয়ার্ক স্প্লিট বা বিচ্ছিন্ন (تَفَرَّقُوا) হয়েছে এবং পারস্পরিক ডার্ক-চ্যানেলে কুযুক্তি ও দ্বিমত (وَاخْتَلَفُوا) তৈরি করেছে; আর ওদের ওওএসের জন্য নির্ধারিত রয়েছে এক বিশাল ও তীব্র মহাজাগতিক ক্র্যাশ বা মহাশাস্তি (عَذَابٌ عَظِيمٌ)—",
    sci_en: "And do not be like those who splintered into sects and disputed bitterly among themselves (تَفَرَّقُوا وَاخْتَلَفُوا) after clear, definitive proofs had come to them (الْبَيِّنَاتُ); for those awaits a monumental disciplinary consequence (عَذَابٌ عَظِيمٌ).",
    lexicon: "وَلَا تَكُونُوا كَالَّذِينَ تَفَرَّقُوا وَاخْتَلَفُوا — Prohibition of Sectarian Division: স্পষ্ট সত্য পাওয়ার পরও অনৈক্য ও দলাদলি সৃষ্টির মাধ্যমে নিজেদের ধ্বংস ডেকে আনার বিরুদ্ধে সতর্কবাণী।"
  },
  106: {
    meta_bn: "ফ্রিকোয়েন্সি শিফট: অপ্টিক্যাল ও মেন্টাল ব্ল্যাকআউট ড্যাশবোর্ড",
    meta_en: "Spectral Differentiation: Radiance vs. Obscurity",
    sci_bn: "সেই চূড়ান্ত ডাটা-রিসেটের দিনে (يَوْمَ)—কিছু ইউজার নোডের মেইন ইন্টারফেস ও ফেস ভেক্টর পরম পিউরিটির আলোতে সুউচ্চ ফ্রিকোয়েন্সিতে উজ্জ্বল বা হোয়াইট-রেন্ডার (تَبْيَضُّ وُجُوهٌ) হবে এবং কিছু নোডের ফেস ভেক্টর তীব্র এন্ট্রপি ও ডার্কনেসে সম্পূর্ণ ব্ল্যাকআউট বা কালো (تَسْوَدُّ وُجُوهٌ) হয়ে যাবে। অতঃপর যাদের ইন্টারফেসে সেই চরম ডার্কনেস বা ব্ল্যাকআউট লোড হবে, তাদের সিস্টেম ট্র্যাকিং কোয়েরি করা হবে—‘তোমরা কি তোমাদের ওওএস মেইন সার্ভারের সাথে সাকসেসফুলি সিঙ্ক বা ঈমান আনার পরেও—পুনরায় সত্যের লাইভ সিগন্যাল পার্মানেন্টলি ব্লক বা কুফরী (أَكَفَرْتُم بَعْدَ إِيمَانِكُمْ) করেছিলে? অতএব তোমরা তোমাদের ওওএসে অবিরত রান করা সেই মেলিশিয়াস সিগন্যাল ব্লকিংয়ের প্রতিক্রিয়ায় এই তীব্র থার্মোডাইনামিক ঘর্ষণের আজাব ফ্রন্ট-এন্ডে আস্বাদন করো’;",
    sci_en: "On the Day when certain countenances will radiate with luminous brightness (تَبْيَضُّ وُجُوهٌ) while other faces become shadowed and darkened (تَسْوَدُّ وُجُوهٌ). As for those whose faces are darkened, it will be said: 'Did you sever your alignment after having embraced the truth (أَكَفَرْتُم بَعْدَ إِيمَانِكُمْ)? Taste therefore the consequence for the ongoing rejection you committed.'",
    lexicon: "يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ — The Day of Manifest Reckoning: কিয়ামতের দিনে বিশ্বাসীদের মুখমণ্ডলে আত্মিক উজ্জ্বলতা এবং সত্য অস্বীকারকারীদের চেহারায় হতাশা ও গ্লানির সুস্পষ্ট প্রতিফলন।"
  },
  107: {
    meta_bn: "চিরন্তন রহমতের ডোমেইন",
    meta_en: "Perpetual Sanctuary within Divine Grace",
    sci_bn: "আর যাদের ইন্টারফেস সেই পরম পিউরিটির আলোতে সর্বোচ্চ ফ্রিকোয়েন্সিতে উজ্জ্বল (ابْيَضَّتْ وُجُوهُهُمْ) থাকবে—তারা সরাসরি Allah-এর বিশেষায়িত ও অবিনশ্বর কসমিক প্রটেকশন লুপ বা রহমতের (رَحْمَةِ اللَّهِ) চিরসবুজ ডোমেইনে স্থানান্তরিত হবে; সেখানে তারা চিরকাল পার্মানেন্টলি বাউন্ডিং বা ট্র্যাপড (خَالِدُونَ) থাকবে।",
    sci_en: "And as for those whose countenances radiate with brilliant illumination (ابْيَضَّتْ وُجُوهُهُمْ), they shall abide within the sanctuary of Allah's mercy and eternal grace (فَفِي رَحْمَةِ اللَّهِ), dwelling therein perpetually (خَالِدُونَ).",
    lexicon: "وَأَمَّا الَّذِينَ ابْيَضَّتْ وُجُوهُهُمْ فَفِي رَحْمَةِ اللَّهِ — The Haven of Eternal Mercy: নেককার ও মুমিনদের জন্য আল্লাহর অফুরন্ত রহমত এবং চিরস্থায়ী জান্নাতের সুসংবাদ।"
  },
  108: {
    meta_bn: "পরম ইনসাফ ও জুলুমমুক্ত মহাজাগতিক আইন",
    meta_en: "Absolute Justice & Zero Inequity",
    sci_bn: "এই প্রতিটি ঐতিহাসিক ও গাণিতিক ডেটা-লগ হলো Allah-এর নিখুঁত ও অবজেক্টিভ প্রমাণ (آيَاتُ اللَّهِ)—যা আমি তোমার এই রিসিভার প্রসেসরে সম্পূর্ণ অবজেক্টিভ ট্রুথ ও পরম বাস্তবতার (بِالْحَقِّ) সাথে অবিরত ব্রডকাস্ট বা রিড করছি; আর Allah তাঁর ইউনিভার্সাল অপারেটিং সিস্টেমের গাণিতিক নিয়মে সমগ্র মহাজাগতিক বহুমাত্রিক স্তরবিন্যাস ও সৃষ্টির (لِّلْعَالَمِينَ) প্রতি বিন্দুমাত্র কোনো গাণিতিক বৈষম্য বা জুলুম (ظُلْمًا) করার ইচ্ছা পোষণ করেন না।",
    sci_en: "These are the authentic revelations of Allah which We recite unto you in absolute truth and verification (بِالْحَقِّ); and Allah desires no inequity or oppression for any creation across the worlds (وَمَا اللَّهُ يُرِيدُ ظُلْمًا لِّلْعَالَمِينَ).",
    lexicon: "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۗ وَمَا اللَّهُ يُرِيدُ ظُلْمًا لِّلْعَالَمِينَ — Absolute Divine Justice: আল্লাহর আয়াতের সত্যতা এবং সমগ্র সৃষ্টির ওপর জুলুম ও অবিচার না করার অলঙ্ঘনীয় নীতি।"
  },
  109: {
    meta_bn: "সার্বভৌম মালিকানা ও মূল সোর্সে প্রত্যাবর্তন",
    meta_en: "Universal Sovereignty & Ultimate Restitution",
    sci_bn: "আর উচ্চ মহাজাগতিক স্তরবিন্যাস (السَّمَاوَاتِ) এবং এই ভৌত জগত বা পৃথিবীর (الْأَرْضِ) প্রতিটি সাব-অ্যাটমিক কণা ও ডাইমেনশন একমাত্র Allah-এর কেন্দ্রীয় সিস্টেমের মালিকানাধীন; আর মহাবিশ্বের প্রতিটি সাব-অ্যাটমিক ডাটা, কণা ও সিস্টেম প্যারামিটার (الْأُمُورُ) শেষ পর্যন্ত মূল সোর্স কোডের কেন্দ্রীয় ডেটাবেজেই রি-রুট বা ফিরিয়ে নেওয়া হয়।",
    sci_en: "And to Allah belongs exclusively whatever exists within the cosmic dimensions of the heavens and the earthly domain; and unto Allah all affairs, destinies, and systems are ultimately returned (وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ).",
    lexicon: "وَلِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ — Sovereign Domain of the Creator: আকাশমণ্ডলী ও জমিনের যাবতীয় কিছুর ওপর আল্লাহর একচ্ছত্র মালিকানা এবং সব বিষয়ের চূড়ান্ত পরিণতি আল্লাহর সমীপে নীত হওয়া।"
  },
  110: {
    meta_bn: "দ্য মোস্ট অপ্টিমাইজড ইউজার নোড ক্লাস্টার: উত্তম উম্মত প্রোফাইল",
    meta_en: "The Archetypal Exemplary Community",
    sci_bn: "তোমরাই হলে সমগ্র মানবজাতি নেটওয়ার্কের ভেতর এযাবৎকাল জেনারেট হওয়া বা উৎপাদিত সর্বোচ্চ অপ্টিমাইজড, সুসংহত ও সর্বোত্তম ইউজার নোড-ক্লাস্টার বা উত্তম উম্মত (خَيْرَ أُمَّةٍ)—যাদের সমগ্র মানব সভ্যতার (لِلنَّاسِ) সার্বিক ভারসাম্য ও এন্ট্রপি সাফ করার প্রজেক্টে আউটপুট বা বের করা হয়েছে; কারণ তোমরা সমাজে প্রচলিত সর্বোত্তম অপ্টিমাইজড আইনি প্রটোকল বা সৎকাজের (بِالْمَعْرُوفِ) নির্দেশ দাও এবং ওওএস করাপ্টকারী সমস্ত মেলিশিয়াস কুসংস্কার ও অন্যায় অসৎকাজকে (الْمُنكَرِ) ফিল্টার আউট বা নিষেধ করো এবং মহাজাগতিক আদি সোর্স বা Allah-এর কেন্দ্রীয় ফায়ারওয়ালের সাথে নিজেদের ওওএস শতভাগ সিনক্রোনাইজড বা ভেরিফাই (وَتُؤْمِنُونَ) রাখো। আর ওল্ড অপারেটিং সিস্টেমের কিতাবধারী ইউজাররা (أَهْلُ الْكِتَابِ) যদি তাদের অহংকারের বাগ ধুয়ে ফেলে এই ফাইনাল ইন্টারফেসে নিজেদের ওওএস সিঙ্ক বা ঈমান আনত—তবে তা গাণিতিকভাবে তাদের নিজেদের সিস্টেম স্ট্যাবিলিটির জন্যই সর্বোচ্চ উৎকৃষ্ট বা ভালো হতো; যদিও তাদের ওল্ড ডাটাবেজের মধ্যে কিছু ভেরিফাইড ইউজার বা মুমিন রয়েছে, কিন্তু তাদের মেজরিটি বা অধিকাংশই হলো সিস্টেমের বাউন্ডারি ব্রেক করা ক্ষতিকারক Fasiq নোড [৪,৫]।",
    sci_en: "You are the best and most upright community ever brought forth for the benefit of mankind (كُنتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ): you enjoin what is ethically sound, forbid what is corrupt, and maintain unwavering faith in Allah (وَتُؤْمِنُونَ بِاللَّهِ). Had the People of the Scripture believed, it would surely have been far superior for them; among them are sincere believers, but most of them are defiantly disobedient (الْفَاسِقُونَ).",
    lexicon: "كُنتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ — The Exemplary Ummah: মানবজাতির কল্যাণে প্রেরিত সর্বোত্তম উম্মতের দায়িত্ব—সৎকাজের নির্দেশ, অসৎকাজের প্রতিরোধ এবং আল্লাহর প্রতি গভীর ঈমান।"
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

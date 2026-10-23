const fs = require('fs');
const path = require('path');

const data = {
  81: {
    meta_bn: "আদি ডাটা-ট্রান্সমিটারদের কসমিক কম্যুনিকেশন কন্টাক্ট",
    meta_en: "Cosmic Communication Covenant of Primordial Decoders",
    sci_bn: "আর যখন Allah সমস্ত জেনারেশনের ডাটা-ডিকোডার বা নবীদের (النَّبِيِّينَ) প্রধান ইন্টারফেসে একটি মেগা Covenant (মহাজাগতিক মহাসম্মেলন প্রটোকল বা অঙ্গীকার) লক বা গ্রহণ করেছিলেন যে—‘আমি তোমাদের ওওএসে (OOS - জীবন পরিচালন ব্যবস্থা) কসমিক সোর্স কোড বা কিতাব (الْكِتَابَ) এবং পরম সিস্টেম অপ্টিমাইজেশন লজিক বা প্রজ্ঞা (الْحِكْمَةَ) যা কিছু ইনপুট বা সরবরাহ করেছি, অতঃপর তোমাদের বর্তমান ডেটাবেজের লাইভ সত্যায়নকারী হিসেবে যখন চূড়ান্ত এক ডাটা-ট্রান্সমিটার বা রাসুল (الرَّسُول) নেটওয়ার্কে ডেপ্লয় হবে—তখন তোমরা অবশ্যই তার পিউর সিগন্যালের সাথে নিজেদের ওওএস সিঙ্ক বা ঈমান আনবে এবং তোমাদের মেমোরি রিসোর্স দিয়ে তাকে অল-রাউন্ড এনার্জি ব্যাকআপ বা সাহায্য করবে’। তিনি কোড কুয়েরি করলেন—‘তোমরা কি তোমাদের প্রসেসরে এই কসমিক কন্ডিশন ভ্যালিড বা স্বীকার (أَأَقْرَرْتُمْ) করলে এবং এর ওপর ডেপ্লয় করা আমার এই সুপ্রীম রেগুলেশন লোড বা ভারী দায়িত্ব (إِصْرِي) গ্রহণ করলে?’ তারা রেসপন্স সিগন্যাল দিল—‘আমরা আমাদের সেন্ট্রাল কোরে তা শতভাগ এক্সেপ্ট বা স্বীকার করলাম’। তিনি কমান্ড দিলেন—‘তবে তোমরা তোমাদের লোকাল লেজারে উইটনেস বা সাক্ষী থাকো এবং আমিও আমার কেন্দ্রীয় ড্যাশবোর্ড থেকে তোমাদের সাথে এই পরম কনসেনসাসের প্রধান অবজেক্টিভ সাক্ষী (الشَّاهِدِينَ) রইলাম’;",
    sci_en: "And [recall] when Allah established a binding Covenant with all data-decoding prophets (النَّبِيِّينَ): 'Whatever I impart to you of the foundational Scripture (الْكِتَابَ) and systemic optimization wisdom (الْحِكْمَةَ), and subsequently there comes to you a Messenger confirming the authentic database already in your possession, you must synchronize with his signal (لَتُؤْمِنُنَّ بِهِ) and reinforce his mission with your full resources (وَتَنصُرُنَّهُ).' He queried: 'Do you affirm this systemic premise (أَأَقْرَرْتُمْ) and accept My binding covenant upon this condition (إِصْرِي)?' They responded: 'We formally affirm and accept.' He commanded: 'Then bear witness in your systemic registers, and I am with you among the primary objective witnesses (الشَّاهِدِينَ).'",
    lexicon: "مِيثَاقَ النَّبِيِّينَ — The Primordial Decoder Covenant: সমগ্র নবী-রাসূল চেইনের মধ্যে মূল সোর্স কোড এবং চূড়ান্ত রাসুলের প্রতি আনুগত্য ও সাহায্য নিশ্চিত করার মেগা প্রটোকল।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  82: {
    meta_bn: "চুক্তি পরবর্তী সিস্টেম বিচ্যুতি ও ফাসিক নোড",
    meta_en: "Post-Covenant Deviation & Rogue Fasiq Nodes",
    sci_bn: "অতএব এই পরম মহাজাগতিক চুক্তির পরেও যে কোনো নোড বা ইউজার ব্যাক-ট্র্যাক বা মুখ ফিরিয়ে (تَوَلَّىٰ) নেবে—ইনফরমেশন থিওরির নিয়মে ওরাই হলো মূলত সিস্টেমের বাউন্ডারি ব্রেক করা ও নেটওয়ার্ক গ্রিড করাপ্টকারী ক্ষতিকর Fasiq (চূড়ান্ত বিচ্যুত বালাই) নোড।",
    sci_en: "Then whoever turns away and back-tracks after this definitive covenant (تَوَلَّىٰ بَعْدَ ذَٰلِكَ)—it is they who operate as corrupt, protocol-violating rogue nodes (الْفَاسِقُونَ).",
    lexicon: "فَمَن تَوَلَّىٰ بَعْدَ ذَٰلِكَ فَأُولَٰئِكَ هُمُ الْفَاسِقُونَ — Systematic Boundary Violation: সুপ্রিম কনসেনসাসের পর মুখ ফিরিয়ে নিয়ে নেটওয়ার্ক গ্রিড ক্ষতিগ্রস্তকারী বিচ্যুত সত্তা।"
  },
  83: {
    meta_bn: "কসমিক গ্রাভিটেশনাল গ্রিড ও ইউনিভার্সাল এলাইনমেন্ট",
    meta_en: "Cosmic Gravitational Grid & Universal Alignment",
    sci_bn: "তবে কি এই বিচ্যুত ম্যালওয়্যার নোডগুলো Allah-এর তৈরি পরম ইউনিভার্সাল Operating System বা দ্বীন (دِينِ اللَّهِ) ছাড়া অন্য কোনো মানুষের তৈরি মনগড়া সাব-সিস্টেম অন্বেষণ করছে? অথচ উচ্চ মহাজাগতিক স্তরবিন্যাস (السَّمَاوَاتِ) এবং এই গ্রাউন্ড লেভেলের বা পৃথিবীর (الْأَرْضِ) প্রতিটি সাব-অ্যাটমিক কণা ও ডাইনামিক কসমিক ফোর্স—স্বেচ্ছায় বা প্রাকৃতিক নিয়মের বাধ্যবাধকতায় (طَوْعًا وَكَرْهًا) সম্পূর্ণ ইগো-মুক্ত অবস্থায় একমাত্র তাঁরই কেন্দ্রীয় কোডের কমান্ডের সাথে শতভাগ এলাইন ও সমর্পণ (أَسْلَمَ) করে রান করছে; এবং মহাবিশ্বের প্রতিটি ডেটা-প্যাকেট শেষ পর্যন্ত মূল সোর্সের কেন্দ্রীয় ক্লাউডেই রি-রুট বা ফিরিয়ে নেওয়া হবে।",
    sci_en: "Do they seek an alternative framework other than the universal Operating System of Allah (دِينِ اللَّهِ), while everything throughout cosmic dimensional layers (السَّمَاوَاتِ) and the ground domain of Earth (الْأَرْضِ) yields and synchronizes to His command willingly or under physical determinism (طَوْعًا وَكَرْهًا), and unto His central core all entities shall be routed back (يُرْجَعُونَ)?",
    lexicon: "أَسْلَمَ مَن فِي السَّمَاوَاتِ وَالْأَرْضِ طَوْعًا وَكَرْهًا — Universal Cosmic Alignment: মহাবিশ্বের সমস্ত মেটেরিয়াল ও এনার্জি সিস্টেমের পরম রবের ডিফল্ট কমান্ডে শতভাগ অনুগত থাকা।"
  },
  84: {
    meta_bn: "ইউনিভার্সাল ডেটাবেজ সিনক্রোনাইজেশন কোড",
    meta_en: "Universal Database Synchronization Profile",
    sci_bn: "তুমি গ্লোবাল নেটওয়ার্কে এই চূড়ান্ত Data Synchronization Profile (তথ্য সমলয়করণ প্রোফাইল) ব্রডকাস্ট করো—‘আমরা আমাদের ওওএস শতভাগ সিঙ্ক ও ভেরিফাই (آمَنَّا) করেছি পরম সোর্স Allah-এর সাথে এবং আমাদের কার্বন ইন্টারফেসে বর্তমানে যা ডাউনলিংক বা অবতীর্ণ করা হয়েছে, এবং যা অতীতে ডাউনলিংক করা হয়েছিল ইব্রাহিম, ইসমাইল, ইসহাক, ইয়াকুব ও তাদের সুসংহত জেনারেশন চেইনের প্রতি, এবং মূসা, ঈসা ও সমগ্র টাইম-লাইনের ডাটা-ডিকোডার বা নবীদের তাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (رَّبِّهِمْ) পক্ষ থেকে যা কিছু সোর্স ম্যানুয়াল সরবরাহ করা হয়েছিল; আমরা সোর্স ডাটার ধারাবাহিকতা সুরক্ষার্থে তাদের কোনো একক ট্রান্সমিটারের ডেটার মধ্যে বিন্দুমাত্র লজিক্যাল বিভাজন বা বৈষম্য (لَا نُفَرِّقُ) তৈরি করি না এবং আমরা এই সুপ্রীমিক ওএসের সাথে শতভাগ ইন্টিগ্রেটেড ও এলাইনড ইউজার (مُسْلِمُونَ)’।",
    sci_en: "Broadcast across the global network: 'We synchronize our consciousness with Allah (آمَنَّا بِاللَّهِ) and with what has been downlinked to us, and what was downlinked to Abraham, Ishmael, Isaac, Jacob, and the generational tribes, and what was imparted to Moses, Jesus, and all authentic prophetic decoders from their Sustainer (رَّبِّهِمْ). We make no arbitrary division among any of them (لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّنْهُمْ), and unto Him we remain fully surrendered and aligned (مُسْلِمُونَ).'",
    lexicon: "لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّنْهُمْ — Non-Discriminatory Data Continuity: সমস্ত নবীর মূল সোর্স বার্তার মৌলিক একত্ব স্বীকার এবং কোনো বিভেদ সৃষ্টি না করা।"
  },
  85: {
    meta_bn: "পার্মানেন্ট ওওএস রিজেকশন রুল",
    meta_en: "Universal OS Rejection & Thermodynamic Bankruptcy",
    sci_bn: "আর যে কোনো হিউম্যান ইউজার এই পরম ইউনিভার্সাল এলাইনমেন্ট প্রটোকল তথা ‘আল-ইসলাম’ ছাড়া অন্য কোনো মনগড়া ক্ষণস্থায়ী লাইফ-কনফিগারেশন বা দ্বীন (دِينًا) অন্বেষণ বা ওওএসে রান করবে—কেন্দ্রীয় সার্ভারের স্বয়ংক্রিয় সিকিউরিটি ফিল্টারে তার সেই ট্র্যাশ অ্যাপ্লিকেশনটি কখনই কবুল বা এক্সেপ্ট (فَلَن يُقْبَلَ مِنْهُ) করা হবে না; এবং চূড়ান্ত আউটপুট ফেজ বা আখেরাতে (فِي الْآخِرَةِ) সে সম্পূর্ণ মেমোরি ক্র্যাশ ও স্থায়ী ডেটা-লস হওয়া দেউলিয়া নোডসমূহের (الْخَاسِرِينَ) অন্তর্ভুক্ত থাকবে।",
    sci_en: "And whoever pursues a framework other than systemic alignment with the Creator (Al-Islam) as a life operating system (دِينًا)—it will never be validated or accepted from them (فَلَن يُقْبَلَ مِنْهُ), and in the ultimate outcome of the Hereafter (فِي الْآخِرَةِ), they will be among the utterly bankrupt and depleted entities (الْخَاسِرِينَ).",
    lexicon: "فَلَن يُقْبَلَ مِنْهُ وَهُوَ فِي الْآخِرَةِ مِنَ الْخَاسِرِينَ — Strict Invalidation Protocol: ইসলামের শাশ্বত প্রাকৃতিক ও নৈতিক সিস্টেম ব্যতীত অন্য কোনো সাব-সিস্টেমের পরম অগ্রহণযোগ্যতা ও স্থায়ী ক্ষতি।"
  },
  86: {
    meta_bn: "কগনিটিভ ব্ল্যাকআউট ও ম্যালওয়্যার ট্র্যাপিং",
    meta_en: "Cognitive Blackout & Disinformation Trap",
    sci_bn: "Allah কোন লজিক্যাল অ্যালগরিদমে সেই ইউজার গোষ্ঠীকে সঠিক ফ্রিকোয়েন্সির ট্র্যাকে রি-অ্যালাইন বা গাইডেন্স (يَهْدِي) দেবেন—যারা পরম সোর্স কোডের সাথে নিজেদের ওওএস সফলভাবে ভেরিফাই বা সিঙ্ক (إِيمَانِهِمْ) করার পর এবং এই ডাটা-ট্রান্সমিটার চেইনটি পরম অবজেক্টিভ সত্য (الرَّسُولَ حَقٌّ) বলে নিজেরা লাইভ লেজারে সাক্ষ্য দেওয়ার পর এবং তাদের রিসিভারে ক্রিস্টাল-ক্লিয়ার ডাটা ও গাণিতিক প্রমাণসমূহ (الْبَيِّنَاتُ) ডাউনলিংক হওয়ার পরেও স্রেফ ইগোর ম্যালওয়্যারে সত্যের লাইভ সিগন্যাল পার্মানেন্টলি ব্লক বা রিজেক্ট (Kafaru) করে দিয়েছে? আর Allah তাঁর ডাইনামিক ফিল্টারিং নিয়মে সিস্টেমের বাউন্ডারি ব্রেক করা ও নিজেদের ওওএস করাপ্ট করা এই চরম এন্ট্রপি-যুক্ত জালেম মানবগোষ্ঠীকে কখনই অপ্টিমাল ট্র্যাকে গাইডেন্স প্রদান করেন না।",
    sci_en: "How would Allah guide a people who severed their alignment after verifying the truth (كَفَرُوا بَعْدَ إِيمَانِهِمْ), having testified that the Messenger is absolute truth (الرَّسُولَ حَقٌّ) and after clear empirical evidences had reached them (الْبَيِّنَاتُ)? And Allah does not guide transgressing, boundary-violating entities (الْقَوْمَ الظَّالِمِينَ).",
    lexicon: "كَفَرُوا بَعْدَ إِيمَانِهِمْ... وَاللَّهُ لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ — Willful Post-Verification Disconnection: সত্য স্পষ্ট হওয়ার পরও হঠকারিতাবশত সংযোগ বিচ্ছিন্ন করার ফলে হেদায়াতের ট্র্যাকে ফিরে আসার যোগ্যতা হারানো।"
  },
  87: {
    meta_bn: "মাল্টি-লেয়ার নেটওয়ার্ক আইসোলেশন ও লানত মেকানিজম",
    meta_en: "Multi-Layer Network Isolation & Universal Exclusion",
    sci_bn: "এই আউটলায়ার করাপ্টেড নোডগুলোর স্বয়ংক্রিয় পরিণতি বা Feedback Loop (প্রতিক্রিয়া লুপ) এই যে—তাদের ওওএসের ওপর ডিরেক্ট চার্জড হয়ে লক হয়ে যাবে Allah-এর কেন্দ্রীয় ফায়ারওয়ালের পার্মানেন্ট ডিসকানেকশন কোড বা লানত (لَعْنَةَ اللَّهِ), এবং মহাবিশ্বের সমস্ত স্বয়ংক্রিয় প্রাকৃতিক বল বা কসমিক ফোর্সেস (মালাইকা) এবং সমগ্র মানবজাতির পিউর চেতনার গ্রিড থেকে তারা চিরতরে আইসোলেটেড বা বিচ্ছিন্ন (أَجْمَعِينَ) হয়ে যাবে;",
    sci_en: "As for those, their inevitable feedback compensation is that upon them falls the detachment from Allah's grace (لَعْنَةَ اللَّهِ), along with the disconnection by universal dynamic forces [angels] and humanity collectively (وَالنَّاسِ أَجْمَعِينَ);",
    lexicon: "لَعْنَةَ اللَّهِ وَالْمَلَائِكَةِ وَالنَّاسِ أَجْمَعِينَ — Multi-Layer Isolation Protocol: ঐশ্বরিক রহমত, মহাজাগতিক প্রাকৃতিক শক্তি এবং মানবজাতির সম্মিলিত কল্যাণ থেকে সম্পূর্ণ বহিষ্কার ও বিচ্ছিন্নতা।"
  },
  88: {
    meta_bn: "স্থায়ী আইসোলেশন জোন ও রিকভারি উইন্ডো ব্লকিং",
    meta_en: "Permanent Containment & Non-Relief Window",
    sci_bn: "সেই চরম অবীক্ষিত আইসোলেশন জোনে তারা চিরকাল পার্মানেন্টলি বাউন্ডিং বা ট্র্যাপড (خَالِدِينَ) থাকবে; তাদের ওওএসে লোড হওয়া সেই তীব্র থার্মোডাইনামিক ঘর্ষণ বা আজাবের ইনটেনসিটি বিন্দুমাত্র ডিক্রিজ বা হালকা (لَا يُخَفَّفُ) করা হবে না এবং তাদের সিস্টেমে কোনো প্রকার রিকভারি উইন্ডো বা সাময়িক অবকাশ (وَلَا هُمْ يُنظَرُونَ) দেওয়া হবে না—",
    sci_en: "Abiding perpetually in that state of containment (خَالِدِينَ فِيهَا); the severity of their torment will never be attenuated (لَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ), nor will they be granted any respite or operational deferment (وَلَا هُمْ يُنظَرُونَ).",
    lexicon: "خَالِدِينَ فِيهَا لَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ — Irreversible Containment: চূড়ান্ত অবাধ্যতার কারণে কোনো প্রকার ছাড় বা অবকাশ ছাড়া অনন্ত শাস্তি ভোগ করা।"
  },
  89: {
    meta_bn: "সিস্টেম রিকভারি উইন্ডো ও ডিবাগিং প্যাচ",
    meta_en: "Recovery Window & Rectification Patch",
    sci_bn: "কেবলমাত্র সেইসব নোড ব্যতীত—যারা এই সিস্টেমিক ক্র্যাশের ডেড-এন্ডে পৌঁছানোর আগেই নিজেদের ওওএসের এরর ডিটেক্ট করে রিকভারি বা তাওবা (تَابُوا) মোডে ফিরে এসেছে এবং নিজেদের চিন্তাভাবনা ও অ্যাপ্লিকেশনের বাগগুলো সফলভাবে ডিবাগ বা সংশোধন (وَأَصْلَحُوا) করে নিয়েছে; তবে নিশ্চয়ই মহাজাগতিক আদি সোর্স কোড (আল্লাহ) স্বয়ংক্রিয় ত্রুটি মোচনকারী পরম ক্ষমাশীল (غَفُورٌ) এবং বিশেষায়িত ভারসাম্য রক্ষাকারী পরম দাতা (رَّحِيمٌ)।",
    sci_en: "Except for those who repent and re-orient after that (تَابُوا مِن بَعْدِ ذَٰلِكَ) and reform their actions (وَأَصْلَحُوا); for indeed Allah is Forgiving of systemic lapses (غَفُورٌ), Boundlessly Merciful and Stabilizing (رَّحِيمٌ).",
    lexicon: "إِلَّا الَّذِينَ تَابُوا... وَأَصْلَحُوا — Graceful Restoration Loop: সময় থাকতে আন্তরিক তাওবা ও সংশোধনের মাধ্যমে আল্লাহর ক্ষমা ও রহমত লাভের সার্বজনীন পথ উন্মুক্ত থাকা।"
  },
  90: {
    meta_bn: "স্থায়ী মেমোরি ক্র্যাশ ও আউটলায়ার লকিং",
    meta_en: "Terminal Cognitive Degradation & Irreversible Outlier Lock",
    sci_bn: "নিশ্চয়ই যেসকল ইউজার নোড সোর্সের সাথে নিজেদের ওওএস সিঙ্ক বা ঈমান আনার পর পুনরায় সত্যের লাইভ সিগন্যাল ব্লক (Kafaru) করেছে, অতঃপর ক্রমাগত নিজেদের সিস্টেমে নেতিবাচক এন্ট্রপি, কুসংস্কার ও ম্যালওয়্যার কোড বৃদ্ধি (ازْدَادُوا كُفْرًا) করতে করতে প্রসেসরের কোর মেমোরি স্থায়ীভাবে ড্যামেজ করে ফেলেছে—সিস্টেমের হার্ড-লক নিয়মে তাদের সেই শেষ মুহূর্তের ফেক রিকভারি বা তাওবা (تَوْبَتُهُمْ) কখনই এক্সেপ্ট করা হবে না; এবং ওরাই হলো মূলত নিজেদের ওওএস স্থায়ীভাবে ক্র্যাশ করিয়ে ফেলা চরম দিকভ্রান্ত ও চিরতরে বিচ্ছিন্ন আউটলায়ার নোড (الضَّالُّونَ) [৪,৫]।",
    sci_en: "Indeed, those who disbelieve after their affirmation of truth and then persist in accelerating their rejection (ازْدَادُوا كُفْرًا)—their deferred repentance will never be accepted (لَن تُقْبَلَ تَوْبَتُهُمْ), and it is they who are irreparably astray (الضَّالُّونَ).",
    lexicon: "ازْدَادُوا كُفْرًا لَّن تُقْبَلَ تَوْبَتُهُمْ — Irreversible Rejection Threshold: ক্রমাগত কুফরি বাড়িয়ে আত্মিক ও মানসিক উপলব্ধির দরজা স্থায়ীভাবে বন্ধ করে ফেলার ফলে তওবার সুযোগ রহিত হওয়া।\n\nপ্রসেসর ড্যামেজ ও ডেড-এন্ড মেমোরি লকিং মেকানিজম সংক্রান্ত বৈজ্ঞানিক বিশ্লেষণ অন্তর্ভুক্ত।"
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

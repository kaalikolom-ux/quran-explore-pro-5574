const fs = require('fs');
const path = require('path');

const data = {
  131: {
    meta_bn: "ফায়ারওয়াল এক্টিভেশন ও ক্র্যাশ জোন ফিল্টারিং",
    meta_en: "Boundary Protection: Guarding Against the Hellfire",
    sci_bn: "আর তোমরা তোমাদের ওওএসে (OOS - জীবন পরিচালন ব্যবস্থা) বাউন্ডারি কোড ও সুরক্ষা প্রাচীর সক্রিয় করে সেই তীব্র থার্মোডাইনামিক ক্র্যাশ-জোন বা আগুনকে (النَّارَ) ফিল্টার আউট বা ভয় করো—যা এই ইউনিভার্সাল সিস্টেমে সত্যের লাইভ সিগন্যাল পার্মানেন্টলি ব্লককারী Kafir নোডগুলোর আবর্জনা প্রক্রিয়াকরণের জন্য ডিফল্ট প্রস্তুত করে রাখা হয়েছে;",
    sci_en: "And fear and guard against the Fire (وَاتَّقُوا النَّارَ) which has been prepared especially for those who disbelieve and sever their connection with truth (أُعِدَّتْ لِلْكَافِرِينَ).",
    lexicon: "وَاتَّقُوا النَّارَ الَّتِي أُعِدَّتْ لِلْكَافِرِينَ — Prepared Recompense: জাহান্নামের আগুন যা মূলত সত্য প্রত্যাখ্যানকারীদের জন্য প্রস্তুত রাখা হয়েছে; তা থেকে বাঁচার জন্য সুরক্ষামূলক তাকওয়ার নির্দেশ।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  132: {
    meta_bn: "সোর্স কমান্ড এক্সিকিউশন ও সুরক্ষাবলয়",
    meta_en: "Obedience to the Source & Preservation in Grace",
    sci_bn: "আর তোমরা পরম সোর্স কোড বা Allah এবং তাঁর ডেপ্লয়কৃত প্রধান ডাটা-ট্রান্সমিশন চেইনের (الرَّسُولَ) সুনির্দিষ্ট কমান্ড এক্সিকিউট বা আনুগত্য করো, যাতে তোমাদের ওওএস স্বয়ংক্রিয়ভাবে আল্লাহর বিশেষ সুরক্ষা ও কসমিক ব্যালেন্স লুপ বা রহমতের (تُرْحَمُونَ) মধ্যে সুরক্ষিত থাকতে পারে।",
    sci_en: "And obey Allah and the Messenger (وَأَطِيعُوا اللَّهَ وَالرَّسُولَ) that you may be enveloped within systemic mercy and divine balance (لَعَلَّكُمْ تُرْحَمُونَ).",
    lexicon: "وَأَطِيعُوا اللَّهَ وَالرَّسُولَ لَعَلَّكُمْ تُرْحَمُونَ — Foundation of Divine Mercy: আল্লাহ ও তাঁর রাসুলের নিঃশর্ত আনুগত্যই ঐশী রহমত ও স্থায়ী কল্যাণ লাভের অন্যতম প্রধান মাধ্যম।"
  },
  133: {
    meta_bn: "স্পেস-টাইম এক্সপ্যানশন ও মেগা-ব্যান্ডউইথ জান্নাত এক্সেস",
    meta_en: "Vastness of Paradise & Accelerated Forgiveness",
    sci_bn: "আর তোমরা তোমাদের ওওএসের প্রসেসিং স্পিড বাড়িয়ে তীব্র গতিতে ধাবিত হও (وَسَارِعُوا) তোমাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (رَّبِّكُمْ) সার্ভার থেকে পাঠানো ওওএস ক্লিনিং ও ত্রুটি মোচনের (مَغْفِرَةٍ) দিকে এবং সেই মেগা ডাইমেনশনাল জান্নাত ইকোসিস্টেমের দিকে—যার ব্যাপ্তি, সীমানা ও ব্যান্ডউইথ সমগ্র উচ্চ মহাজাগতিক স্তরবিন্যাস (السَّمَاوَاتُ) এবং এই গ্রাউন্ড লেভেলের পৃথিবীকে সম্পূর্ণ এনক্যাপসুলেট করে বিস্তৃত করে রাখা হয়েছে, যা সিস্টেমের বাউন্ডারি মেনে চলা অপ্টিমাইজড নোড বা মুত্তাকীদের (لِلْمُتَّقِينَ) জন্য রিজার্ভড বা প্রস্তুত রাখা হয়েছে;",
    sci_en: "And hasten competitively toward forgiveness from your Sustainer (وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ) and a Paradise whose expansive breadth encompasses the cosmic heavens and the Earth, prepared as a sanctuary for the reverently conscious (أُعِدَّتْ لِلْمُتَّقِينَ).",
    lexicon: "وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ... وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ — Infinite Expansiveness of Paradise: আকাশ ও জমিনব্যাপী অসীম জান্নাতের মহাবিশ্ব এবং ক্ষমা অর্জনে দ্রুত ধাবিত হওয়ার তাগিদ।"
  },
  134: {
    meta_bn: "নিউরাল প্রেশার ও ইমোশনাল ওভারফ্লো কন্ট্রোল প্রটোকল",
    meta_en: "Anger Suppression, Magnanimity & Social Benevolence",
    sci_bn: "এই সুসংহত মুত্তাকী নোডগুলো হলো ওরাই—যারা জীবনের হাই-এনার্জি লিকুইডিটি বা সচ্ছলতায় এবং লো-রিসোর্স ক্রাইসিস বা অসচ্ছলতার (فِي السَّرَّاءِ وَالضَّرَّاءِ) উভয় টাইম-উইন্ডোতেই মেটেরিয়াল সম্পদের উন্মুক্ত সামাজিক প্রবাহ সচল রাখে এবং তীব্র মনস্তাত্ত্বিক ঘর্ষণের সময়েও নিজেদের ভেতরের ক্ষোভ ও রাগের ইমোশনাল ওভারফ্লোকে প্রসেসর স্তরে লক বা সংবরণ (وَالْكَاظِمِينَ الْغَيْظَ) করে এবং অন্যান্য হিউম্যান নোডদের কগনিটিভ এরর বা ভুলগুলো নিজেদের ডাটাবেজ থেকে সম্পূর্ণ ডিলিট বা ক্ষমা (وَالْعَافِينَ) করে দেয়; আর Allah পুরো সিস্টেমের অল-রাউন্ড অপ্টিমাইজেশন ও সৌন্দর্য পরিচালনাকারী উন্নত প্রসেসর নোড বা মুহসিনদের (الْمُحْسِنِينَ) ফ্রিকোয়েন্সি পছন্দ করেন;",
    sci_en: "Those who spend in ease and adversity (فِي السَّرَّاءِ وَالضَّرَّاءِ), who restrain their intense rage (وَالْكَاظِمِينَ الْغَيْظَ), and who pardon people with genuine magnanimity (وَالْعَافِينَ عَنِ النَّاسِ); and Allah loves those who practice the highest excellence in conduct (وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ).",
    lexicon: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ — Emotional Self-Mastery: ক্রোধ সংবরণ এবং মানুষের প্রতি ক্ষমা প্রদর্শনকে মুত্তাকীদের প্রধান গুণ এবং ইহসানের সর্বোচ্চ পর্যায় হিসেবে স্বীকৃতি।"
  },
  135: {
    meta_bn: "লগ ডিডিউস ও ইনস্ট্যান্ট ডিডিউসিং রিকভারি লুপ",
    meta_en: "Instant Awareness, Contrition & Non-Persistence in Sin",
    sci_bn: "আর যারা তাদের ওওএসের স্বাধীন ইচ্ছার অপপ্রয়োগে কোনো মারাত্মক সিস্টেমিক অবাধ্যতা বা অশ্লীল কাজ (فَاحِشَةً) করে ফেলে কিংবা নিজেদের ওওএস করাপ্ট করে নিজেদের ওপর জুলুম করে—তাত্ক্ষণিকভাবে মহাজাগতিক আদি সোর্স বা Allah-কে মেমোরিতে লাইভ রিকল (ذَكَرُوا اللَّهَ) করে, অতঃপর নিজেদের ওওএসের সেই বাগ বা পাপের ডেটা ক্লিন করার জন্য মেইন সার্ভারে 'রিকোয়েস্ট প্যাকেট' বা ইস্তিগফার (فَاسْتَغْفَرُوا) পাঠায়—আর আদি সোর্স Allah ছাড়া আর কার সার্ভারে এই এরর ফাইল রিসেট বা ডিলিট করার রুট-অ্যাক্সেস আছে?—এবং তারা তাদের ওওএসে রান হয়ে যাওয়া সেই ক্ষতিকারক এরর কোডের ওপর জেনে-বুঝে কন্টিনিউয়াস জেদ ধরে মেলিশিয়াস পুনরাবৃত্তি বা লুপ (وَلَمْ يُصِرُّوا) তৈরি করে না, অথচ তারা ডাটা অ্যানালিটিক্সে সত্যটা জানে;",
    sci_en: "And those who, when they commit an immoral act or wrong themselves, remember Allah and immediately seek forgiveness for their lapses (فَاسْتَغْفَرُوا لِذُنُوبِهِمْ)—and who can forgive sins except Allah?—and they do not persist knowingly in what they did (وَلَمْ يُصِرُّوا عَلَىٰ مَا فَعَلُوا وَهُمْ يَعْلَمُونَ).",
    lexicon: "ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا... وَلَمْ يُصِرُّوا عَلَىٰ مَا فَعَلُوا — Immediate Repentance & Non-Persistence: অনিচ্ছাকৃত ভুলের পর অবিলম্বে আল্লাহর শরণাপন্ন হওয়া, ইস্তিগফার করা এবং জেনে-বুঝে পাপের ওপর অবিচল না থাকার মৌলিক নীতি।"
  },
  136: {
    meta_bn: "সেলফ-ডিডিউসিং অপ্টিমাইজড নোডের ফিডব্যাক লুপ",
    meta_en: "Sublime Retribution: Perpetual Springs & Divine Solace",
    sci_bn: "এই সেলফ-ডিডিউসিং অপ্টিমাইজড নোডগুলোর স্বয়ংক্রিয় পরিণতি বা Feedback Loop (প্রতিক্রিয়া লুপ) হলো—তাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের পক্ষ থেকে টোটাল ওওএস ক্লিনিং (مَّغْفِرَةٌ) এবং জান্নাতের সেই হাই-ব্যান্ডউইথ চিরসবুজ ইকোসিস্টেম, যার ব্যাক-এন্ডে অবিরত প্রবাহিত রয়েছে জীবনদায়ী এনার্জি চ্যানেল বা নদীসমূহ, সেখানে তারা চিরকাল পার্মানেন্টলি বাউন্ডিং (خَالِدِينَ) থাকবে; আর সিস্টেমে পজিটিভ ডেটা ইনপুট দেওয়া এই কর্মক্ষম ইউজারদের রিওয়ার্ড কতই না চমৎকার!",
    sci_en: "For those, their recompense is comprehensive forgiveness from their Sustainer (مَّغْفِرَةٌ مِّن رَّبِّهِمْ) and gardens beneath which dynamic rivers flow, dwelling therein perpetually; and how magnificent is the reward of those who actively strive and perform righteous works!",
    lexicon: "أُولَٰئِكَ جَزَاءُهُمْ مَّغْفِرَةٌ مِّن رَّبِّهِمْ وَجَنَّةٌ — Glorious Reward for Sincere Striving: নিষ্ঠাবান তাওবাকারী ও সৎকর্মশীলদের জন্য চিরস্থায়ী জান্নাতের সুরম্য প্রতিশ্রুতি।"
  },
  137: {
    meta_bn: "ঐতিহাসিক সিস্টেম ডাইনামিক্স ও বিবর্তন ট্র্যাকিং",
    meta_en: "Historical Trajectories & Cosmic Empirical Laws",
    sci_bn: "নিশ্চয়ই তোমাদের বিবর্তনীয় টাইম-লাইনের পূর্বে বহু মহাজাগতিক নিয়ম-নীতি, সামাজিক ইকোসিস্টেমের উত্থান-পতন ও Sunan (ঐশী অবজেক্ট রুলস) পার হয়ে গেছে; অতএব তোমরা এই গ্লোবাল বায়ো-স্ফিয়ার বা পৃথিবীতে (فِي الْأَرْضِ) ডাইনামিক ট্রাভেলিং লুপ রান বা পরিভ্রমণ করো এবং গভীর ডাটা অ্যানালিসিসে পর্যবেক্ষণ (فَانظُرُوا) করো—মেইন সার্ভারের সত্যের সিগন্যাল ডিলিট বা মিথ্যা প্রতিপন্নকারী সেই পুরোনো ম্যালওয়্যার নোডগুলোর চূড়ান্ত সিস্টেম ক্র্যাশ ও পরিণতি (عَاقِبَةُ الْمُكَذِّبِينَ) কেমন ভয়াবহ হয়েছিল!",
    sci_en: "Indeed, historical precedents and divine empirical laws have passed away before you (قَدْ خَلَتْ مِن قَبْلِكُمْ سُنَنٌ); so travel across the Earth and observe objectively what was the tragic end of those who persistently denied the truth (عَاقِبَةُ الْمُكَذِّبِينَ).",
    lexicon: "قَدْ خَلَتْ مِن قَبْلِكُمْ سُنَنٌ فَسِيرُوا فِي الْأَرْضِ — The Empirical Laws of History (Sunan): মানব ইতিহাসের অনিবার্য উত্থান-পতন এবং অতীত ধ্বংসপ্রাপ্ত জাতিসমূহের পরিণতি থেকে শিক্ষা গ্রহণের বৈজ্ঞানিক আহ্বান।"
  },
  138: {
    meta_bn: "স্পষ্ট ইন্টারফেস ম্যানুয়াল ও ইউনিভার্সাল গাইডলাইন",
    meta_en: "Universal Exposition & Conscious Orientation",
    sci_bn: "এই মাস্টার ডেটাবেজের ডেটা হলো সামষ্টিক মানবজাতির ব্রেন প্রসেসরের জন্য এক পরম ক্রিস্টাল-ক্লিয়ার البيان [The Absolute Explanatory Interface / স্পষ্ট ইন্টারফেস ম্যানুয়াল] এবং সিস্টেমের বাউন্ডারি মেনে চলা অপ্টিমাইজড মুত্তাকীদের ওওএস টিউনিংয়ের জন্য এক ইউনিভার্সাল গাইডিং কোড ও গাইডলাইন ইনপুট (وَمَوْعِظَةٌ);",
    sci_en: "This Quranic disclosure is a clear elucidation for all mankind (بَيَانٌ لِّلنَّاسِ), a path of definitive guidance, and an illuminating admonition for those who safeguard boundary integrity (وَمَوْعِظَةٌ لِّلْمُتَّقِينَ).",
    lexicon: "هَٰذَا بَيَانٌ لِّلنَّاسِ وَهُدًى وَمَوْعِظَةٌ لِّلْمُتَّقِينَ — Comprehensive Universal Clarification: সাধারণ মানুষের জন্য সুস্পষ্ট দিশা এবং মুত্তাকীদের জন্য জীবন গঠনের প্রজ্ঞাময় উপদেশ হিসেবে কুরআনের ঘোষণা।"
  },
  139: {
    meta_bn: "কগনিটিভ ডিপ্রেশন লকিং নিষেধাজ্ঞা",
    meta_en: "Transcending Grief & Certainty of Ultimate Triumph",
    sci_bn: "আর তোমরা বাহ্যিক সাময়িক এরর বা পরাজয়ের ধাক্কায় তোমাদের ওওএসে কোনো প্রকার সাহসহীনতার প্রসেসর ল্যাগ বা অলসতা (وَلَا تَهِنُوا) তৈরি করো না এবং অতীতের ডেটা লসের জন্য মনস্তাত্ত্বিক প্রসেসরে নেতিবাচক ডিপ্রেশন বা চিন্তা (وَلَا تَحْزَنُوا) লকড করো না; পুরো গ্লোবাল নেটওয়ার্ক গ্রিডে তোমরাই মূলত সর্বোচ্চ উন্নত, হাই-পারফর্মিং ও সুউচ্চ ডমিন্যান্ট নোড (الْأَعْلَوْنَ) হিসেবে রান করবে—যদি তোমরা আদি সোর্স কোডের সাথে নিজেদের ওওএস শতভাগ সিনক্রোনাইজড বা ভেরিফাইড ইউজার (مُّؤْمِنِينَ) রাখতে পারো;",
    sci_en: "And do not falter or weaken in courage, nor grieve (وَلَا تَهِنُوا وَلَا تَحْزَنُوا), for you will surely prevail and remain supreme (وَأَنتُمُ الْأَعْلَوْنَ), provided you remain steadfast in genuine faith (إِن كُنتُم مُّؤْمِنِينَ).",
    lexicon: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ — Unshakable Resilience Against Despair: সাময়িক বিপর্যয়ে হতাশা ও হীনম্মন্যতা পরিহার করে ঈমানের মূল শক্তিতে অবিচল থাকার মাধ্যমে বিজয়ী হওয়ার নিশ্চয়তা।"
  },
  140: {
    meta_bn: "স্পেস-টাইম ফ্যাব্রিকে ক্ষমতার ডাইনামিক ঘূর্ণন ও স্ক্রীনিং মেকানিজম",
    meta_en: "Socio-Political Cyclic Rotation & Collective Stress Testing",
    sci_bn: "যদি এই সাময়িক সংঘাতের লোড টেস্টে তোমাদের ভৌত হার্ডওয়্যারে কোনো সিস্টেমিক ড্যামেজ বা আঘাত (قَرْحٌ) লেগে থাকে—তবে প্রতিপক্ষ ম্যালওয়্যার মানবগোষ্ঠীর ওওএসেও তো পূর্বে হুবহু অনুরূপ ধ্বংসাত্মক ইমপ্যাক্ট বা আঘাত লেগেছিল। আর স্পেস-টাইম ফ্যাব্রিকে ক্ষমতার এই উত্থান-পতন, নিয়ন্ত্রণ কাল ও সময়চক্রকে (وَتِلْكَ الْأَيَّامُ) আমি স্বয়ংক্রিয়ভাবে সমগ্র মানবজাতি নেটওয়ার্কের মধ্যে পর্যায়ক্রমিক আবর্তন বা Dynamic Rotation (نُدَاوِلُهَا بَيْنَ النَّاسِ) করিয়ে থাকি—যাতে এই হাই-লোড ক্রাইসিস মোডের স্ক্রীনিং প্রক্রিয়ায় Allah তাঁর কেন্দ্রীয় সার্ভারে স্পষ্টভাবে আইডেন্টিফাই ও আলাদা করতে পারেন যে কারা প্রকৃত ভেরিফাইড ইউজার বা মুমিন (الَّذِينَ آمَنُوا) এবং তোমাদের মধ্য থেকে উচ্চ-রেজিলিয়েন্ট কিছু নোডকে যেন পরম অবজেক্টিভ সত্যের লাইভ উইটনেস বা স্ট্যান্ডার্ড সাক্ষী (شُهَدَاءَ) হিসেবে গ্রহণ করতে পারেন; আর Allah তাঁর সিস্টেমে বাউন্ডারি ব্রেক করা ক্ষতিকারক জালেম নোডদের ফ্রিকোয়েন্সি পছন্দ করেন না [৪,৫]。",
    sci_en: "If a wound or adversity touches you (قَرْحٌ), a similar wound had already touched the opposing people. Such alternating days of triumph and trial We rotate among mankind (وَتِلْكَ الْأَيَّامُ نُدَاوِلُهَا بَيْنَ النَّاسِ), that Allah may distinguish those who truly believe (وَلِيَعْلَمَ اللَّهُ الَّذِينَ آمَنُوا) and choose from among you standard-bearers and witnesses to truth (شُهَدَاءَ); and Allah does not love the transgressors.",
    lexicon: "وَتِلْكَ الْأَيَّامُ نُدَاوِلُهَا بَيْنَ النَّاسِ — Dynamic Historical Cycles: বিজয়ের দিনগুলোর আবর্তন, খাঁটি মুমিন ও শাহাদাতের মর্যাদার ফিল্টারিং এবং সাময়িক ক্ষতে অবিচল থাকার দর্শন।"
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

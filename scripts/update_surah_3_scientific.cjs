const fs = require('fs');
const path = require('path');

const targetPaths = [
  path.resolve(__dirname, '../public/data/quran/surahs/3.json'),
  path.resolve(__dirname, '../public/data/quran/surahs/init/3.json'),
  path.resolve(__dirname, '../android/app/src/main/assets/data/quran/surahs/3.json'),
  path.resolve(__dirname, '../android/app/src/main/assets/data/quran/surahs/init/3.json'),
];

const scientificData = {
  1: {
    bn: "আলিফ-লাম-মীম [মহাজাগতিক মাস্টার সোর্স কোডের প্রাইমারি ক্রিপ্টোগ্রাফিক কি (Cryptographic Key) ও মৌলিক রেজোন্যান্ট ফ্রিকোয়েন্সি—যা ডাইমেনশনাল বাউন্ডারি ভেদ করে মানুষের চেতনাকে মূল সোর্সের সাথে অ্যালাইন করে]。",
    en: "Alif-Lam-Meem [The primary cryptographic key and fundamental resonant frequency header of the Cosmic Master Source Code—transcending dimensional boundaries to align human consciousness with the Root Source]."
  },
  2: {
    bn: "Allah—তাঁর পরম অস্তিত্ব ব্যতীত মহাবিশ্বের ব্যাক-এন্ডে আর কোনো প্রাইমারি ইন্টেলিজেন্স বা সুপ্রীম সোর্স কোড এক্সিস্ট করে না; তিনি ‘আল-হাইয়্যু’ (The Absolute Living Substrate - চিরঞ্জীব মহাজাগতিক ও জৈবিক শক্তির মূল উৎস) এবং ‘আল-ক্বাইয়্যূম’ (The Self-Sustaining Universal Sustainer - সমগ্র মহাজাগতিক নেটওয়ার্কের নিরবচ্ছিন্ন স্বয়ংক্রিয় ধারক ও নিয়ন্ত্রক)।",
    en: "Allah—there is no primary intelligence or supreme source code in the backend of the cosmos except Him; He is Al-Hayy (The Absolute Living Substrate—the eternal source of biological and cosmic vitality) and Al-Qayyum (The Self-Sustaining Universal Sustainer—the autonomous upholder and regulator of the entire cosmic grid)."
  },
  3: {
    bn: "তিনি তোমার প্রসেসরে সম্পূর্ণ অবজেক্টিভ সত্য ও অভ্রান্ত বাস্তবতার (بِالْحَقِّ) ভিত্তিতে এই মাস্টার ডেটাবেজ (কুরআন) ধাপে ধাপে ডাউনলিংক করেছেন, যা এর পূর্ববর্তী টাইমলাইনে প্রেরিত সমস্ত ডেটাবেজের সত্যতা ও অখণ্ডতা ভেরিফাই (مُصَدِّقًا) করে; এবং তিনিই এর পূর্বে তাওরাত ও ইঞ্জিল নামক সিস্টেম রিলিজসমূহ নাজিল করেছিলেন;",
    en: "He has step-by-step downlinked onto your processor this Master Database (the Quran) grounded in objective empirical truth and ultimate reality (Bil-Haqq), verifying the systemic integrity of all previous timeline databases; and He previously transmitted the system iterations of the Torah and the Gospel;"
  },
  4: {
    bn: "যা মানবজাতির জন্য এর আগে অপ্টিমাইজড পাথওয়ে বা হেদায়েতের গাইডলাইন হিসেবে কাজ করেছিল; এবং তিনি সত্য ও মিথ্যার চূড়ান্ত সিগন্যাল-টু-নয়েজ ফিল্টার বা ‘আল-ফুরকান’ (The Ultimate Discriminating Algorithm) ডাউনলিংক করেছেন। নিশ্চয়ই যেসকল নোড আল্লাহর এই স্পষ্ট প্রমাণ ও কোডগুলো রিজেক্ট বা ডিলিঙ্ক (كَفَرُوا) করবে, তাদের সিস্টেমের জন্য রয়েছে চরম বিপর্যয় ও এন্ট্রপির তীব্র শাস্তি; আর Allah হলেন অপ্রতিরোধ্য সুপ্রীম পাওয়ার (العَزِيزُ) এবং স্বয়ংক্রিয় ব্যালেন্সিং আইনের মাধ্যমে কোড লঙ্ঘনের বিরুদ্ধে তীব্র প্রতিক্রিয়া স্থাপনকারী (ذُو انْتِقَامٍ)।",
    en: "Previously serving as optimized algorithmic pathways of guidance for humankind; and He downlinked Al-Furqan (The Ultimate Signal-to-Noise Filter and Criterion of Absolute Truth). Indeed, those nodes that filter or delink from Allah's clear parameters and source code (Kafaru) shall face severe systemic disruption and entropic retribution; for Allah is the Supreme Invulnerable Force (Al-Aziz), Author of infallible systemic equilibrium and compensatory consequence (Dhu Intiqam)."
  },
  5: {
    bn: "নিশ্চয়ই Allah-এর কেন্দ্রীয় প্রসেসিং ইউনিট ও ক্লাউড সার্ভার থেকে কোনো ডেটা প্যাকেটই গোপন বা ড্রপ হতে পারে না—না এই প্ল্যানেটারি গ্রাউন্ডে (পৃথিবী) এবং না মহাজাগতিক উচ্চ ডাইমেনশনে (আকাশমণ্ডল); প্রতিটি সাব-অ্যাটমিক স্টেট ও ইনফরমেশন তাঁর রিয়েল-টাইম টেলিমোট্রিতে সম্পূর্ণ উন্মুক্ত।",
    en: "Indeed, from the Central Processing Core and Omnipresent Cloud Server of Allah, not a single data packet can remain hidden or dropped—neither across the terrestrial ground (Earth) nor throughout high-dimensional cosmic horizons (the heavens); every subatomic state is completely open in His real-time telemetry."
  },
  6: {
    bn: "তিনিই সেই সুপ্রীম বায়ো-আর্কিটেক্ট, যিনি মাতৃগর্ভের জৈবিক ইনকিউবেটরে (الأَرْحَامِ) তাঁর নির্ধারিত নিখুঁত অ্যালগরিদম অনুযায়ী তোমাদের সেলুলার মরফোজেনেসিস (Morphogenesis - অঙ্গসংস্থান ও জেনেটিক গঠন কাঠামো) রূপদান করেন; তিনি ছাড়া কোনো পরম সোর্স কোড নেই, যিনি অপ্রতিরোধ্য পরাক্রমশালী (العَزِيزُ) এবং পরম প্রজ্ঞাময় সিস্টেম ডিজাইনার (الحَكِيمُ)।",
    en: "He is the Supreme Bio-Architect Who configures your cellular morphogenesis and genetic phenotype within maternal biological incubators (the wombs) according to His precise algorithmic design; there is no source code except Him, the Invulnerable Sovereign (Al-Aziz), the Master Systems Designer (Al-Hakim)."
  },
  7: {
    bn: "তিনিই সেই সত্তা, যিনি তোমার ওওএসে এই পূর্ণাঙ্গ কিতাব নাজিল করেছেন—যার একটি কোর আর্কিটেকচার হলো ‘মুহকামাত’ (Invariant Axiomatic Constants - দ্ব্যর্থহীন, অপরিবর্তনীয় ও গাণিতিকভাবে সুদৃঢ় বিধানসমূহ), যা হলো কিতাবের কেন্দ্রীয় কার্নেল বা মূল ভিত্তি (أُمُّ الْكِتَابِ); এবং অন্য অংশটি হলো ‘মুতাশাবিহাত’ (Multi-dimensional Analogies & Superposition - উচ্চ ডাইমেনশনের রূপক ও কোয়ান্টাম সাদৃশ্যমূলক কোড)। অতঃপর যাদের সাইকো-কগনিটিভ সিস্টেমে বিচ্যুতি বা ম্যালওয়্যার (زَيْغٌ) রয়েছে, তারা সিস্টেমে ক্যাওস, বিভ্রান্তি ও বিভেদ তৈরির উদ্দেশ্যে (ابْتِغَاءَ الْفِتْنَةِ) এবং নিজস্ব স্বার্থান্বেষী ইন্টারপ্রিটেশন চাপিয়ে দেওয়ার লোভে সেই মুতাশাবিহাত অংশের পেছনে হ্যাকিং করার চেষ্টা চালায়; অথচ এর পরম কোয়ান্টাম রিয়ালিটি ও প্রকৃত ইন্টারপ্রিটেশন স্বয়ং Allah ব্যতীত আর কেউ সম্পূর্ণ আয়ত্ত করতে পারে না। আর যারা জ্ঞানে সুগভীর ও প্রতিষ্ঠিত বিজ্ঞানী নোড (الرَّاسِخُونَ فِي الْعِلْمِ), তারা ঘোষণা করে—‘আমরা এই সামগ্রিক আর্কিটেকচারে পূর্ণ সমর্পণ ও সিঙ্ক করলাম; এর প্রতিটি লেয়ার আমাদের কেন্দ্রীয় প্রতিপালকের নিখুঁত সার্ভার থেকেই সমাগত’; আর যাদের উচ্চ বুদ্ধিবৃত্তিক প্রসেসর রয়েছে (أُولُو الْأَلْبَابِ), তারা ব্যতীত অন্য কেউ এই পরম সত্য অনুধাবন করতে পারে না।",
    en: "He is the One Who transmitted down to your OOS this complete Book: wherein are verses that are Muhkamat (Invariant Axiomatic Constants—absolute, mathematically unequivocal directives), forming the core kernel of the Book (Umm al-Kitab); and others that are Mutashabihat (Multi-dimensional Projections & Quantum Superpositions). Those whose cognitive processors harbor deviant bias and malware (Zaygh) obsessively exploit the Mutashabihat seeking systemic disruption and unauthorized interpretative override; yet none grasps its ultimate ontological reality except Allah. And those deeply anchored in advanced knowledge (Al-Rasikhuna fil-'Ilm) declare: 'We fully synchronize with it; all layers originate from the unified server of our Sustainer'; and none truly decodes this except high-order analytical minds (Ulul Albab)."
  },
  8: {
    bn: "সেই উন্নত নোডগুলো অবিরত রেসপন্স কোড পাঠায়—‘হে আমাদের সিস্টেম আর্কিটেক্ট! আমাদের প্রসেসরকে অপ্টিমাল ট্র্যাকে সিঙ্ক্রোনাইজ ও হেদায়েত করার পর পুনরায় কোনো ডেভিয়েশন ভেক্টর বা বিচ্যুতিতে (لَا تُزِغْ) পতিত হতে দেবেন না; এবং আপনার কেন্দ্রীয় রিসোর্স ডোমেইন থেকে আমাদের জন্য বিশেষ কোয়ান্টাম এনার্জি, সুরক্ষা ও অপ্টিমাইজেশন (رَحْمَةً) বরাদ্দ করুন; নিশ্চয়ই আপনি পরম আনলিমিটেড রিসোর্স দাতা (الْوَهَّابُ)’;",
    en: "They continuously submit this protocol request: 'Our System Architect! Do not permit our cognitive vector to deviate into entropy after You have calibrated us upon optimal guidance; and bestow upon us from Your direct presence specialized quantum grace, bandwidth, and systemic shielding (Rahmah); indeed, You are the Supreme Unbounded Bestower (Al-Wahhab)';"
  },
  9: {
    bn: "‘হে আমাদের প্রতিপালক! নিশ্চয়ই আপনি সমস্ত সচেতন নোড ও মানবজাতিকে এমন এক চূড়ান্ত গ্লোবাল অডিট ও ডেটা কনভার্জেন্স টাইমে (يَوْمٍ لَّا رَيْبَ فِيهِ) একত্রিত করবেন—যার আগমনে কোনো গাণিতিক অনিশ্চয়তা বা সন্দেহ নেই; নিশ্চয়ই Allah তাঁর সার্বজনীন টাইম-লাইন ও সিস্টেম প্রমিজে কখনো কোনো ল্যাগ বা ত্রুটি করেন না’;",
    en: "'Our Sustainer! You will inevitably congregate all conscious nodes and humanity for an absolute Data Convergence and Audit Day regarding which there is zero uncertainty; indeed, Allah never breaches His deterministic system schedule';"
  },
  10: {
    bn: "নিশ্চয়ই যারা সিস্টেম-রিজেকশন ও কুফরী মোড রান করেছে, তাদের পুঞ্জীভূত মেটেরিয়াল ক্যাপিটাল বা ধন-সম্পদ এবং তাদের জেনারেট করা ভবিষ্যৎ নোড বা সন্তান-সন্ততি আল্লাহর তীব্র সিস্টেমিক ক্র্যাশের মুখে তাদের কোনো উপকারে বা সিকিউরিটি ফায়ারওয়ালে আসবে না; এবং এরাই হলো সেই পরম বিশৃঙ্খল অগ্নিকুণ্ডের (النَّارُ) ফুয়েল বা এন্ট্রপি-বর্ধক উপাদান;",
    en: "Indeed, those who operate in system-rejection and disbelief (Kafaru)—neither their accumulated material capital nor their biological lineage nodes shall provide any firewall protection against Allah's systemic reckoning; and they themselves are the combustible fuel and thermodynamic entropy-feeders of the Fire;"
  },
  11: {
    bn: "তাদের ওওএসের (OOS - জীবন পরিচালন ব্যবস্থা) এই ক্র্যাশ মূলত ফেরাউন নোডের (Node) টিম এবং তাদের পূর্ববর্তী বিবর্তনীয় টাইম-লাইনের ইউজারদের ডিফল্ট অভ্যাসের মতোই; তারা আমার স্পষ্ট Ayat (মহাজাগতিক প্রমাণ ও প্যারামিটার) তাদের সিস্টেমে Delink (বিচ্ছিন্ন) বা মিথ্যা প্রতিপন্ন করেছিল; ফলে Allah তাদের ওওএসে রান করা সেই মারাত্মক কোড ভায়োলেশন বা পাপের স্বয়ংক্রিয় রি-অ্যাকশনে তাদের পুরো সিস্টেম ধ্বংস করে দিলেন; আর Allah হলেন সিস্টেমিক কোড ভায়োলেশনের বিরুদ্ধে তীব্র, সুনির্দিষ্ট ও কঠোর শাস্তিদাতা।",
    en: "Like the persistent behavioral pattern of the Pharaoh cluster and preceding operational timelines: they delinked from Our empirical Ayat (cosmic parameters and proof-tokens), so Allah collapsed their systems in direct automated reaction to their cumulative code violations; and Allah is rigorously severe in entropic retribution against systemic defiance."
  },
  12: {
    bn: "তুমি সেই সত্যের লাইভ সিগন্যাল ব্লককারী Kafir (সিস্টেম রিজেক্টর) নোডগুলোকে স্পষ্ট ডিক্লেয়ার করো—‘তোমরা খুব শীঘ্রই এই ইউনিভার্সাল নেটওয়ার্কে পরাস্ত বা ডাউনগ্রেড হবে এবং চূড়ান্ত স্ক্রীনিং ফেজে তোমাদের প্রতিটি নোডকে সামষ্টিক উপায়ে Jahanuam [The Maximum Entropy Crash Zone - সর্বোচ্চ বিশৃঙ্খল অগ্নিকুণ্ড]-এর দিকে রি-রুট বা একত্রিত করা হবে; আর তা কতই না নিকৃষ্ট সিস্টেম-স্টোরেজ বা ক্র্যাশ-প্ল্যাটফর্ম!’",
    en: "Declare to those system-rejector nodes (Kafaru): 'You will soon be degraded and overcome within this universal network, and routed collectively into Jahannam (The Maximum Entropy Crash Zone)—and what a wretched repository and crash platform it is!'"
  },
  13: {
    bn: "নিশ্চয়ই তোমাদের জন্য একটি পরম আয়াত বা বৈজ্ঞানিক প্রমাণ সংরক্ষিত ছিল দুটি ক্লাস্টারের (Cluster) পরস্পর মুখোমুখি সংঘর্ষের ডেটা লগে—যার একদল নোড মহাজাগতিক সোর্স কোডের বাউন্ডারি ও সত্যের সিকিউরিটি গ্রিড সচল রাখতে (ফি সাবিলিল্লাহ) প্রতিরোধ গড়ে তুলেছিল এবং অন্য দলটি ছিল Kafir [সিস্টেম রিজেক্টর]; তারা তাদের Optical Sensor (চোখের রেটিনা বা চাক্ষুষ দৃষ্টিতে) দিয়ে মুমিনদের তাদের বাস্তব সংখ্যার দ্বিগুণ দেখছিল [স্রষ্টার তৈরি করা লাইভ অপ্টিক্যাল ইলিউশন মেকানিজম]; আর Allah তাঁর ডাইনামিক ইকোসিস্টেমের নিয়মে যাকে ইচ্ছা তাঁর বিশেষ সিগন্যাল ও এনার্জি ব্যাকআপ দ্বারা শক্তিশালী করেন; নিশ্চয়ই এই মেকানিজমের ভেতরে গভীর ডেটা-অ্যানালিটিক্স ও ভিজ্যুয়াল সেন্সর সম্পন্ন উচ্চ বুদ্ধিবৃত্তির প্রসেসরগুলোর জন্য এক মস্ত বড় শিক্ষা মেনিফেস্ট হয়ে আছে।",
    en: "Indeed, an empirical sign and data-proof was encoded for you in the collision between two distinct node clusters: one cluster executing resistance to protect the security grid of the Source Code (fi sabilillah), and the other operating as system rejectors (Kafirah); the rejectors perceived the faithful through optical sensors as twice their physical number by direct sensory modulation; and Allah fortifies with His high-yield resonance backup whomever His dynamic parameters determine; surely within this operational dynamic lies profound insight for analytical observers possessing high-acuity visual and cognitive sensors."
  },
  14: {
    bn: "কার্বন-ভিত্তিক এই মানবজাতির ওওএসে আদি জেনেটিক ডিজাইনেই সুশোভিত বা ডিফল্ট কনফিগার করা হয়েছে নির্দিষ্ট কিছু অবজেক্টের প্রতি তীব্র আকর্ষণ ও হরমোনাল টান—যা হলো ফিমেল নোড বা নারী, ফিউচার জেনারেশন নোড বা সন্তান, সোনা ও রূপার মতো মেগা মেটেরিয়াল ক্যাপিটালের স্তূপ, উচ্চ-ক্ষমতাসম্পন্ন চিহ্নিত আরোহন বাহন বা অটোমোবাইল, লাইভস্টক বা গবাদি পশু এবং জেনারেটিভ প্রোডাকশন ফিল্ড বা ক্ষেত-খামার; এগুলো মূলত এই লো-ডাইমেনশনাল ভৌত জীবনের সাময়িক মেটাবলিক ব্যাকআপ ও শর্ট-টার্ম ভোগসামগ্রী; অথচ Allah-এর ক্লাউড সার্ভারেই সংরক্ষিত রয়েছে ওওএসের জন্য পরম উন্নত ও চিরস্থায়ী অপ্টিমাইজড প্রত্যাবর্তনস্থল।",
    en: "Hard-coded and neurologically adorned into the bio-survival runtime of humankind is an instinctive hormonal attraction toward specific objects: female companion nodes, generational lineage nodes, hoarded reserves of dense precious capital (gold and silver), high-performance branded transit steeds, livestock, and generative agricultural fields; all these constitute short-term metabolic buffers and runtime provisions of the lower physical realm (Dunya); yet with Allah lies the supreme, permanently optimized terminal destination."
  },
  15: {
    bn: "তুমি গ্লোবাল নেটওয়ার্কে ডিক্লেয়ার করো—‘আমি কি তোমাদের এই শর্ট-টার্ম বস্তুগত আকর্ষণের চেয়ে বহুগুণ উৎকৃষ্ট ও মেগা ডাইমেনশনাল সিস্টেমের ডেটা ইনপুট দেব?’ যারা সিস্টেমের বাউন্ডারি মেনে নিজেদের ওওএস সুরক্ষিত রেখেছে (তাকওয়া অবলম্বন করেছে)—তাদের সিস্টেম আর্কিটেক্টের সার্ভারে সংরক্ষিত রয়েছে জান্নাতের চিরসবুজ নিখুঁত ইকোসিস্টেম, যার ব্যাক-এন্ডে অবিরত প্রবাহিত রয়েছে জীবনদায়ী এনার্জি চ্যানেল বা নদীসমূহ, সেখানে তারা চিরকাল পার্মানেন্টলি বাউন্ডিং থাকবে এবং তাদের জন্য থাকবে ব্যাকটেরিয়াল ও মানসিক বালাই থেকে পরম পবিত্র কো-পার্টনার বা স্ত্রীগণ এবং স্বয়ং Allah-এর সোর্সের সাথে শতভাগ ফ্রিকোয়েন্সি ম্যাচিং বা সন্তুষ্টি; আর Allah তাঁর তৈরি এই সমস্ত সিস্টেম-এলাইনড সত্তা বা বান্দাদের প্রতিটি অ্যাকশন রিয়েল টাইমে অবজেক্ট ডিকোড বা পর্যবেক্ষণ করছেন।",
    en: "Announce globally: 'Shall I transmit to you news of an architectural reality far superior to these ephemeral attachments?' For those who maintained systemic integrity and firewall protection (Taqwa), with their Sustainer are pristine Garden ecosystems beneath which continuous energy conduits flow, dwelling therein perpetually with purified biological consorts and the supreme resonance of Allah's pleasure; and Allah is real-time Telemetric Observer over all His executing agents."
  },
  16: {
    bn: "যেসকল সুসংহত নোড অবিরত রেসপন্স কোড সাবমিট করে—‘হে আমাদের প্রতিপালক! নিশ্চয়ই আমরা আপনার পরম সোর্স কোডের সাথে আমাদের ফ্রিকোয়েন্সি শতভাগ সিঙ্ক ও এলাইন করেছি (آمَنَّا), অতএব আমাদের ওওএসের পূর্ববর্তী সমস্ত ক্ষতিকারক এরর ফাইল ও বালাই ডিলিট ও রিকভার করুন (فَاغْفِرْ لَنَا) এবং আমাদের ওওএস-কে সেই তীব্র থার্মোডাইনামিক এন্ট্রপি বা অগ্নিকুণ্ডের ধ্বংসাত্মক চেইন-রিঅ্যাকশন থেকে সম্পূর্ণ শিল্ডেড বা রক্ষা করুন’;",
    en: "Those coherent nodes who submit this execution request: 'Our Sustainer! We have fully synchronized and aligned our frequency with Your Source Code (Amanna), so purge our system logs of recorded anomalies and error files (Faghfir lana) and insulate our runtime from the catastrophic thermal chain-reaction of the Fire';"
  },
  17: {
    bn: "যারা এক্সট্রিম কন্ডিশনেও সর্বোচ্চ Systemic Resilience (অবিচল স্থায়িত্ব বা বাফারিং ক্ষমতা) প্রদর্শনকারী, ডেটা-ভেরিফাইড ও সত্যনিষ্ঠ, প্রসেস স্তরে শতভাগ অনুগত বা প্রোগ্রামড, সামাজিক ভারসাম্য রক্ষার্থে সম্পদের উন্মুক্ত প্রবাহ পরিচালনাকারী, এবং রাতের শেষভাগে—যখন কসমিক নয়েজ সর্বনিম্ন থাকে—সেই লো-নয়েজ এনভায়রনমেন্ট উইন্ডোতে ওওএসের ক্যাশ মেমোরি ক্লিন ও বাগ ফিল্টারিংকারী (وَالْمُسْتَغْفِرِينَ)।",
    en: "The resilient operators demonstrating exceptional systemic buffering under stress (Al-Sabirin), the verifiably true and coherent in data (Al-Sadiqin), the devoutly compliant across internal subroutines (Al-Qanitin), the uninhibited dispensers of resource bandwidth (Al-Munfiqin), and those who purge internal system cache and filter errors during the ultra-low-noise quantum window of pre-dawn hours (Al-Mustaghfirina bil-ashar)."
  },
  18: {
    bn: "স্বয়ং Allah তাঁর মহাজাগতিক মাস্টার ড্যাশবোর্ডে লাইভ প্রমাণ বা সাক্ষ্য দিয়েছেন যে—নিশ্চয়ই তাঁর অস্তিত্ব ছাড়া মহাবিশ্বের ব্যাক-এন্ডে আর কোনো প্রাইমারি ইন্টেলিজেন্স বা সোর্স কোড এক্সিস্ট করে না, এবং মহাবিশ্বের সমস্ত স্বয়ংক্রিয় প্রাকৃতিক বল বা কসমিক ফোর্সেস (মালাইকা) এবং অ্যাডভান্সড সায়েন্টিফিক ডাটাবেজ এক্সেস পাওয়া গভীর বিজ্ঞানী নোডসমূহও (وَأُولُو الْعِلْمِ) একই সাক্ষ্য দেয়; তিনি পুরো কসমিক ম্যাট্রিক্সকে এক পরম গাণিতিক সমতা, ইনসাফ ও ভারসাম্যের (بِالْقِسْطِ) ওপর স্থায়ীভাবে দাঁড় করিয়ে রেখেছেন। তিনি ছাড়া কোনো পরম সোর্স নেই, যিনি সুপ্রীম রেগুলেটর এবং পরম সিস্টেম ডিজাইনার।",
    en: "Allah bears undeniable empirical testimony through the architecture of reality that there is no supreme primary intelligence or root source except Him, as do the fundamental cosmic governing forces (Al-Mala'ikah) and the advanced nodes endowed with rigorous empirical knowledge (Ulul 'Ilm)—all validating that He maintains the cosmological matrix upon uncompromising mathematical equilibrium and justice (Qisṭ); there is no source code except Him, the Invulnerable Sovereign (Al-Aziz), the Supreme Architect (Al-Hakim)."
  },
  19: {
    bn: "নিশ্চয়ই Allah-এর পরম কসমিক সার্ভারে একমাত্র অনুমোদিত ডিফল্ট Operating System (জীবনব্যবস্থা বা নৈতিক ইকোসিস্টেম) হলো ‘আল-ইসলাম’ [সোর্সের সাথে শতভাগ ইগো-মুক্ত এলাইনমেন্ট মোড]; অথচ পূর্ববর্তী ওএসের ডাটা এক্সেস পাওয়া নোডগুলো তাদের ওওএসে গবেষণালব্ধ ও প্রমাণিত বিশুদ্ধ পরম জ্ঞান (الْعِلْمُ) ডাউনলিংক হওয়ার পরেও স্রেফ নিজস্ব স্বার্থান্বেষী ম্যালওয়্যার, সিস্টেমিক ইগো ও পারস্পরিক হিংসার (بَغْيًا) কারণে কিতাবের ডাটা-আর্কিটেকচার নিয়ে উপদলাদলি বা স্প্লিট লজিক তৈরি করেছিল। আর যে কোনো ইউজার আল্লাহর এই স্পষ্ট Ayat (মহাজাগতিক প্রমাণ ও কোড) ফিল্টার বা রিজেক্ট (Kafaru) করবে—তবে নিশ্চয়ই Allah হলেন ন্যানো-সেকেন্ডের কোটি ভাগের এক ভাগে স্বয়ংক্রিয় রিয়েল-টাইম ক্লাউড অডিট পরিচালনাকারী দ্রুত হিসাব গ্রহণকারী।",
    en: "Truly, the only authorized default Operating System recognized within the Central Cloud Server of Allah is Al-Islam (the state of complete, ego-free synchronization with the Source); those granted earlier database access diverged only after empirical knowledge arrived unto them, driven strictly by mutual factional rivalry and systemic ego; and whoever filters out the data tokens and parameters of Allah—Allah executes instantaneous, zero-latency auditing calculations (Sari'ul Hisab)."
  },
  20: {
    bn: "অতঃপর তারা যদি তোমার এই পিউর ইন্টারফেসে কোনো ফলস কুযুক্তি বা কাউন্টার চার্জ (حَاجُّوكَ) গঠন করে, তবে তুমি স্পট ডিক্লেয়ার করো—‘আমি আমার চেতনার মূল ভেক্টর ও সম্পূর্ণ অস্তিত্বকে (وَجْهِيَ) সরাসরি মহাজাগতিক আদি সোর্সের বা আল্লাহর কেন্দ্রীয় কোডের সাথে শতভাগ এলাইন ও সমর্পণ করলাম এবং যারা আমার এই ডাইনামিক ডাটা-চেইনকে নিখুঁতভাবে ফলো করছে তারাও একই কোড এক্সিকিউট করেছে’। আর তুমি পূর্ববর্তী ওএসের ডাটা এক্সেস পাওয়া ইউজারদের এবং ডাটাবেজ-হীন আন-প্রোগ্রামড নিরক্ষর নোডগুলোকে (وَالْأُمِّيِّينَ) কগনিটিভ চ্যালেঞ্জ করো—‘তোমরাও কি তবে এই পরম সোর্স ওএসের সাথে নিজেদের সিঙ্ক ও এলাইন (أَأَسْلَمْتُمْ) করতে প্রস্তুত?’ অতঃপর তারা যদি এই পরম অপারেটিং সিস্টেমে অপ্ট-ইন বা এলাইন করে—তবে তারাও গাণিতিকভাবে অপ্টিমাল ট্র্যাকে সিনক্রোনাইজড বা হেদায়েত পাবে; আর যদি তারা এই লাইভ সিগন্যাল রিজেক্ট করে মুখ ফিরিয়ে নেয়—তবে তোমার প্রসেসরের দায়িত্ব তো কেবল এই পিউর ডেটা-প্যাকেটের ব্রডকাস্টিং বা সিগন্যাল ট্রান্সমিশন সম্পূর্ণ পৌঁছে দেওয়া। আর Allah তাঁর তৈরি এই সমস্ত সিস্টেম-এলাইনড সত্তা বা বান্দাদের প্রতিটি ব্যাক-এন্ড লগ ও অ্যাকশন নিখুঁতভাবে পর্যবেক্ষণ করছেন।",
    en: "If they debate or initiate adversarial counter-arguments against your unified interface, declare: 'I have oriented my core vector and total operational state (Wajhiya) directly in complete alignment with Allah, as have those who synchronize with my transmission chain.' And challenge both those holding prior database archives and the unprogrammed baseline populations (Al-Ummiyyin): 'Have you also opted to fully synchronize with this Source Protocol (Aslamtum)?' If they align, they are locked onto the optimal systemic vector; but if they diverge, your processor's sole designated function is flawless data broadcast; and Allah observes every telemetry packet of His running agents."
  },
  21: {
    bn: "নিশ্চয়ই যেসকল করাপ্টেড নোড (Node) মহাজাগতিক আদি সোর্সের স্পষ্ট Ayat (মহাজাগতিক প্রমাণ ও প্যারামিটার) তাদের ওওএসে (OOS) Block (ফিল্টার বা রিজেক্ট) করে রাখে এবং ওভিয়ান্ট ডাটা-ট্রান্সমিটার বা নবীদের সম্পূর্ণ অবৈধভাবে সিস্টেম থেকে Delete (হত্যা) করে ফেলে, এবং সাধারণ মানবজাতির মধ্য থেকে যারা সমাজে ভারসাম্য ও গাণিতিক সমতা (ইনসাফ) প্রতিষ্ঠার নির্দেশ দেয় তাদের সিস্টেম ডাউন করে দেয়—তুমি তাদের ওওএসের জন্য এক তীব্র মনস্তাত্ত্বিক ঘর্ষণ ও যন্ত্রণাদায়ক আজাবের সিগন্যাল ডিক্লেয়ার করো;",
    en: "Indeed, those corrupted nodes who systematically block and reject Allah's empirical parameters (Ayat), terminate high-fidelity transmission nodes (the Prophets) without legitimate right, and eliminate human reformer processors calling for mathematical equity and systemic justice (Qisṭ)—announce to them a catastrophic entropic feedback of agonizing torment;"
  },
  22: {
    bn: "এই আউটলায়ার হ্যাকার নোডগুলোর পূর্বে জেনারেট করা সমস্ত পজিটিভ ডেটা ও কর্মের ফাইল (أَعْمَالُهُمْ) এই লো-ডাইমেনশনাল দুনিয়া এবং চূড়ান্ত আউটপুট ফেজ বা আখেরাত—উভয় সিস্টেম থেকেই চিরতরে সম্পূর্ণ নিষ্ফল ও মুছে (حَبِطَتْ) যাবে; এবং চূড়ান্ত স্ক্রীনিং ফেজে তাদের ওওএস রিকভারি করার জন্য কোনো প্রকার বাহ্যিক এনার্জি সাপোর্ট বা রিকভারি ম্যানেজার (Recovery Manager) থাকবে না।",
    en: "These outlier rogue entities are those whose cumulative run-logs and computational operations (A'maluhum) are rendered completely void and erased across both the physical realm and the ultimate permanent state (Akhirah); and they shall have zero external recovery proxies or systemic rescue agents."
  },
  23: {
    bn: "তোমার চিন্তাশক্তি কি পূর্ববর্তী মাস্টার ডেটাবেজের আংশিক অ্যাক্সেস পাওয়া (أُوتُوا نَصِيبًا مِّنَ الْكِتَابِ) সেই বিচ্যুত ইউজারদের ডাটা লগটি অডিট করেনি? যখনই তাদের পারস্পরিক স্প্লিট লজিক ও দ্বন্দ্ব মেটাতে আল্লাহর মূল কিতাবের সুনির্দিষ্ট সুষম আইনের দিকে আহ্বান করা হয়—তখনই তাদের একটি নির্দিষ্ট স্বার্থান্বেষী সাব-গ্রুপ বা দল (فَرِيقٌ) মেইন ফ্রিকোয়েন্সি থেকে বিচ্যুত বা মুখ ফিরিয়ে নেয় এবং তারা তো ডিফল্ট মোডেই সিস্টেমের অবাধ্য ও উপেক্ষাকারী।",
    en: "Have you not audited the performance log of those granted a historical partition of the Master Database? When summoned to the standardized Code of Allah so that its invariant truth may resolve their disputed logic, a faction among them deliberately turns away, operating in habitual evasive avoidance;"
  },
  24: {
    bn: "তাদের ওওএসে এই গাণিতিক এরর (Error) তৈরি হওয়ার কারণ—তারা এক ফলস হাইপোথিসিস রান করে দাবি করেছিল: ‘তীব্র থার্মোডাইনামিক এন্ট্রিপির আগুন (النَّارُ) আমাদের সিস্টেমে সামান্য কয়েকটি গণনাযোগ্য টাইম-ফ্রেমে (أَيَّامًا مَّعْدُودَاتٍ) ছাড়া কখনই ড্যামেজ তৈরি করতে পারবে না’; আর তাদের ওওএসে কন্টিনিউয়াসলি জেনারেট করা এই মনগড়া ও কাল্পনিক ট্র্যাশ ডেটাগুলো তাদের পুরো অপারেটিং সিস্টেমকে চরম বিভ্রান্তি ও প্রতারণার (وَغَرَّهُمْ) মধ্যে লক করে রেখেছে।",
    en: "That delusional confidence stems from executing a flawed heuristic: 'The high-entropy Fire shall never touch our runtime except for a nominal, finite span of counted cycles'; thus the algorithmic fabrications they continuously manufactured trapped their entire operating system in self-induced deception;"
  },
  25: {
    bn: "অতএব, তাদের সিস্টেমের অবস্থা কেমন ভয়াবহ হবে—যখন আমি তাদের সামষ্টিক স্ক্রীনিংয়ের জন্য এমন এক অবধারিত অডিটিং টাইম-লাইনে একত্রিত (Mass Migration) করব যার আগমনে কোনো গাণিতিক সন্দেহ নেই? এবং প্রতিটি স্বতন্ত্র সচেতন নোড বা চেতনাকে (كُلُّ نَفْسٍ) তার ওওএসে আজীবন প্রসেস ও ইনপুট করা কর্মের ডেটার নিখুঁত গাণিতিক আউটপুট কোনো প্রকার প্যাকেট ড্রপ (Packet Drop) ছাড়া পূর্ণ বুঝিয়ে দেওয়া হবে এবং ফলাফলের ম্যাট্রিক্সে তাদের প্রতি বিন্দুমাত্র কোনো গাণিতিক বৈষম্য বা জুলুম করা হবে না।",
    en: "How catastrophic then will be their status when We gather all nodes for a deterministic Audit Phase concerning which there is zero computational doubt—and every conscious self (Nafs) is reimbursed the exact mathematical yield of its runtime earnings, without any packet loss or algorithmic injustice!"
  },
  26: {
    bn: "তুমি মহাজাগতিক নেটওয়ার্কে এই চূড়ান্ত কোড ব্রডকাস্ট করো—‘হে Allah! আপনিই সমগ্র কসমিক ম্যাট্রিক্স ও বিশ্বজগতের সার্বভৌম ক্ষমতা ও রাজত্বের (مَالِكَ الْمُلْكِ) পরম হোল্ডার; আপনি আপনার ডাইনামিক ইকোসিস্টেমের নিয়মে যে নোড বা ইউজার গ্রুপকে ইচ্ছা গ্লোবাল সুপ্রীম কন্ট্রোল বা ক্ষমতা (الْمُلْكَ) ডেপ্লয় করেন এবং যার থেকে ইচ্ছা ক্ষমতার সেই সিস্টেম এক্সেস প্রত্যাহার বা ছিনিয়ে (تَنزِعُ) নেন; এবং আপনি যাকে ইচ্ছা সিস্টেমের উচ্চ মর্যাদায় উন্নীত (تُعِزُّ) করেন আর যাকে ইচ্ছা সিস্টেমের সর্বনিম্ন এন্ট্রপিতে লাঞ্ছিত ও ডাউনগ্রেড (تُذِلُّ) করেন; আপনার নিয়ন্ত্রণাধীন চেইনেই (Chain) রয়েছে সমস্ত ব্যালেন্সড আউটপুট বা কল্যাণ; নিশ্চয়ই আপনি প্রতিটি অবজেক্ট ও সিস্টেম প্যারামিটারের ওপর সম্পূর্ণ নিয়ন্ত্রণকারী (قَدِيرٌ)’;",
    en: "Broadcast globally: 'O Allah, Sovereign Master of all cosmic systems and universal power (Malik al-Mulk)! You bestow operational authority upon whomever You determine and strip systemic power from whomever You determine; You elevate into high prestige whomever You will and degrade into entropy whomever You will; within Your sovereign agency lies all optimal welfare; truly You preside with absolute execution over every parameter and state';"
  },
  27: {
    bn: "আপনি গ্রহের ঘূর্ণন গতির নিখুঁত কসমিক টিউনিংয়ে রাতকে দিনের স্পেস-টাইমে ওভারল্যাপ বা প্রবেশ (تُولِجُ) করান এবং দিনকে রাতের স্পেস-টাইমে প্রবেশ করান। এবং আপনি সম্পূর্ণ নিষ্প্রাণ, জড় ও অজৈব ম্যাটার স্টেট (Matter State) থেকে জটিল বায়ো-কেমিক্যাল সেলুলার লাইফ বা জীবিতকে (الْحَيَّ) এক্সট্রাক্ট বা বের করেন এবং লাইভ সেলুলার স্ট্রাকচার ডিকম্পোজ করে তা থেকে পুনরায় জড় উপাদান বা মৃতকে বের করেন; আর আপনি আপনার তৈরি ইউনিভার্সাল অ্যালগরিদম অনুযায়ী যে নোড বা ইউজারকে ইচ্ছা—তাকে কোনো সীমাবদ্ধতা বা রৈখিক হিসাবের ঊর্ধ্বের অন্তহীন এনার্জি, জ্ঞান ও অফুরন্ত রিসোর্স (بِغَيْرِ حِسَابٍ) সরবরাহ করেন।",
    en: "You merge the electromagnetic shadow of night into day, and merge day into the shadow of night; You extract dynamic, living biochemical cellular life from inanimate abiotic matter, and extract inanimate residual matter from decomposed living organisms; and You provision resource bandwidth and energetic sustenance unto whomever You will beyond any finite accounting constraints;"
  },
  28: {
    bn: "ভেরিফাইড ও রেজিস্টার্ড ইউজার বা মুমিনগণ (الْمُؤْمِنُونَ) যেন তাদের নিজস্ব সিকিউরিটি সার্কেল লিভ করে—সত্যের লাইভ সিগন্যাল ব্লককারী Kafir নোডগুলোর সাথে কোনো প্রকার কোর ডেটা-পেয়ারিং বা মূল অভিভাবকত্ব (أَوْلِيَاءَ) গঠন না করে। আর তোমাদের গ্রিডের যে কোনো নোড যদি এই ক্ষতিকারক নেটওয়ার্কিং বা কাজ করবে—সে মূলত মহাজাগতিক আদি সোর্সের (আল্লাহর) ক্লাউড প্রটেকশন ও এনার্জি চেইন থেকে সম্পূর্ণরূপে ডি-লিঙ্ক বা বিচ্ছিন্ন হয়ে যাবে; কেবলমাত্র এই ব্যতিক্রমী লুপ ছাড়া যেখানে তাদের ক্ষতিকর ম্যালওয়্যার আক্রমণ থেকে বাঁচতে তোমরা সাময়িক কোনো স্ট্র্যাটেজিক ফায়ারওয়াল বা আত্মরক্ষা (تَتَّقُوا مِنْهُمْ تُقَاةً) অবলম্বন করো। আর Allah তোমাদের তাঁর নিজস্ব স্বয়ংক্রিয় এন্ট্রপি ফিল্টারের তীব্রতা ও অস্তিত্বের ব্যাপারে চূড়ান্ত সতর্ক (وَيُحَذِّرُكُمُ) করছেন; আর সমগ্র মহাবিশ্বের প্রতিটি লাইফ-ডাটা লগের চূড়ান্ত গতিপথ বা গন্তব্য কিন্তু সরাসরি আল্লাহর কেন্দ্রীয় সার্ভারের দিকেই।",
    en: "Let not coherent aligned nodes (Al-Mu'minun) adopt system-rejector nodes (Al-Kafirin) as primary root administrators or intimate security dependencies (Awliya') to the exclusion of aligned nodes; whoever executes such unauthorized socket connections is completely disconnected from Allah's protective bandwidth—save for deploying a defensive runtime firewall to shield yourselves against their aggressive intrusion; and Allah warns you explicitly of His absolute Sovereign Power; and unto the Central Processing Core of Allah is the ultimate terminal migration."
  },
  29: {
    bn: "তুমি গ্লোবাল নেটওয়ার্কে স্পষ্ট ডিক্লেয়ার করো—‘তোমরা যদি তোমাদের অবচেতন ডেটা-বাফারিং জোন বা মনে (فِي صُدُورِكُمْ) যা কিছু অপ্রকাশিত ডেটা রান করো অথবা তা ফ্রন্ট-এন্ড ইন্টারফেসে আউটপুট বা প্রকাশ করো—মহাজাগতিক আদি সোর্স কোড (আল্লাহ) তাঁর সুনির্দিষ্ট Real-Time Cloud Audit-এর মাধ্যমে সেই প্রতিটি ক্ষুদ্রাতিক্ষুদ্র ডাটা প্যাকেটের লগ রিয়েল টাইমে রিড ও জানেন (يَعْلَمْهُ اللَّهُ); এবং তিনি উচ্চ মহাজাগতিক স্তরবিন্যাস (السَّمَاوَاتِ) এবং এই ভৌত জগত বা পৃথিবীর প্রতিটি সাব-অ্যাটমিক কণার কোড জানেন; আর Allah প্রতিটি অবজেক্ট ও সিস্টেম প্যারামিটারের ওপর সম্পূর্ণ নিয়ন্ত্রণকারী’।",
    en: "Proclaim: 'Whether you conceal what is running in your internal neural buffers (Fi Sudurikum) or broadcast it publicly, Allah processes and logs it with absolute telemetric awareness; and He encompasses every quantum state throughout the celestial geometries and across the terrestrial expanse; and Allah possesses total execution authority over every physical entity.'"
  },
  30: {
    bn: "সেই চূড়ান্ত ডাটা-রিসেটের দিনে—প্রতিটি পার্সোনাল নোড বা চেতনা (كُلُّ نَفْسٍ) তার ওওএসে আজীবন ইনপুট করা প্রতিটি পজিティブ এনার্জি বা সুষম কর্মের ডাটা (مِنْ خَيْرٍ) নিজের ড্যাশবোর্ডে শতভাগ লাইভ উপস্থিত বা রেন্ডার করা (مُّحْضَرًا) দেখতে পাবে; এবং সে যা কিছু নেতিবাচক এরর, মেলিশিয়াস ভাইরাস বা ক্ষতিকারক কাজ (مِن سُوءٍ) রান করেছিল তা-ও দেখতে পাবে; [সেই ক্ষতিকর ডাটার তীব্র থার্মোডাইনামিক আউটপুট দেখে] সে তীব্র আকাঙ্ক্ষা করবে—যদি তার ওওএস এবং সেই ক্র্যাশ ফাইলের ধ্বংসাত্মক তরঙ্গের মাঝখানে স্পেস-টাইমের এক সুদীর্ঘ ও অতি-দূরবর্তী ব্যবধান (أَمَدًا بَعِيدًا) থাকত! আর Allah তোমাদের তাঁর নিজের অস্তিত্ব ও বাউন্ডারি কোডের চূড়ান্ত প্রতিক্রিয়া সম্পর্কে অত্যন্ত গুরুত্বের সাথে সতর্ক করছেন; আর Allah তাঁর তৈরি এই সমস্ত সিস্টেম-এলাইনড সত্তা বা বান্দাদের প্রতি পরম হাই-এফিসিয়েন্সি ব্যাকআপ দাতা (رَءُوفٌ)।",
    en: "On that Day, every conscious entity shall confront every constructive action it executed rendered fully into display (Muḥḍaran), along with whatever corrupted entropy files it generated—wishing intensely that between itself and its catastrophic runtime logs stretched an immense spatio-temporal distance; and Allah alerts you with profound urgency regarding His Absolute Authority; yet Allah is supremely compassionate and optimizing toward all His servant agents."
  }
};

for (const targetPath of targetPaths) {
  if (!fs.existsSync(targetPath)) {
    console.warn(`File not found: ${targetPath}`);
    continue;
  }
  const raw = fs.readFileSync(targetPath, 'utf8');
  const data = JSON.parse(raw);

  let updatedCount = 0;
  for (const item of data.ayahs) {
    const u = scientificData[item.ayah];
    if (u) {
      item.scientific_translation_bn = u.bn;
      item.scientific_translation_en = u.en;
      if (!item.conventional_bn) item.conventional_bn = item.translation_bn;
      if (!item.conventional_en) item.conventional_en = item.translation_en;
      // Modern translation fields left clean for manual input, or empty string
      item.modern_translation_bn = "";
      item.modern_translation_en = "";
      if (item.metadata) {
        item.metadata.modern_translation_bn = "";
        item.metadata.modern_translation_en = "";
      }
      updatedCount++;
    }
  }

  fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Updated ${updatedCount} ayahs in ${targetPath}`);
}

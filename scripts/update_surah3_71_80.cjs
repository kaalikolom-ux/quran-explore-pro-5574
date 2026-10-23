const fs = require('fs');
const path = require('path');

const data = {
  71: {
    meta_bn: "ডাটা ফ্যাব্রিকেশন ও সিগন্যাল করাপশন বালাই",
    meta_en: "Data Fabrication & Signal Corruption",
    sci_bn: "হে প্রাচীন ওওএসের (OOS - জীবন পরিচালন ব্যবস্থা) ডেটা এক্সেস পাওয়া ইউজার বা কিতাবধারীগণ (أَهْلَ الْكِتَابِ)! তোমরা কেন তোমাদের প্রসেসরে পরম অবজেক্টিভ সত্য বা পিউর ডেটাকে (الْحَقَّ) মানুষের তৈরি মনগড়া কুসংস্কার, ট্র্যাশ ডাটা ও মিথ্যার (بِالْبَاطِلِ) সাথে মিশ্রিত বা সিগন্যাল করাপ্ট করছ এবং মূল সোর্স কোডের সত্যকে সিস্টেমে হাইড বা এনক্রিপ্ট (وَتَكْتُمُونَ) করে রাখছ, অথচ তোমরা তোমাদের ডেটা অ্যানালিটিক্স অনুযায়ী খুব ভালো করেই তা জানো (وَأَنتُمْ تَعْلَمُونَ)?",
    sci_en: 'O custodians of previous scriptural databases (أَهْلَ الْكِتَابِ)! Why do you corrupt verifiable objective truth and pure data (الْحَقَّ) by mixing it with fabricated noise, human superstitions, and falsehood (بِالْبَاطِلِ), and conceal and suppress the foundational truth in the system (وَتَكْتُمُونَ الْحَقَّ) while your cognitive analytics fully recognize it (وَأَنتُمْ تَعْلَمُونَ)?',
    lexicon: "تَلْبِسُونَ الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُونَ الْحَقَّ — Signal Corruption & Deliberate Data Concealment: পিউর অবজেক্টিভ সত্যকে মানুষের তৈরি মনগড়া নয়েজ ও কুসংস্কারের সাথে মিশ্রিত করা এবং মূল সোর্স কোডকে জেনে-বুঝে চেপে রাখার ক্ষতিকর বাগ।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  72: {
    meta_bn: "টাইম-ফ্রেমেড ম্যালওয়্যার ইনজেকশন কৌশল",
    meta_en: "Time-Framed Malware Injection Tactics",
    sci_bn: "আর কিতাবধারীদের একটি করাপ্টেড সাব-গ্রুপ বা দল (طَّائِفَةٌ) তাদের হ্যাকিং নেটওয়ার্কে পরিকল্পনা করল—‘মুমিন বা ভেরিফাইড ইউজারদের ওওএসে ডাউনলিংককৃত যে কসমিক ম্যানুয়াল রয়েছে—তার প্রতি তোমরা দিনের প্রথমভাগের টাইম-উইন্ডোতে (وَجْهَ النَّهَارِ) ডামি লয়ালটি সিগন্যাল পাঠিয়ে অপ্ট-ইন বা ঈমান আনো, এবং দিনের শেষভাগের টাইম-উইন্ডোতে (آخِرَهُ) তা পুরোপুরি ফিল্টার বা রিজেক্ট (Kafaru) করে দাও; যাতে এই সিস্টেমিক কনফিউশন বা বালাই দেখে প্রকৃত ভেরিফাইড ইউজারদের ওওএস-ও মেইন ট্র্যাক থেকে ব্যাক-ট্র্যাক বা ফিরে যায়’;",
    sci_en: 'A subversive faction among the scriptural custodians declared within their network: "Broadcast dummy verification to what has been downlinked to the believers during the morning operational window (وَجْهَ النَّهَارِ), and repudiate and disconnect from it at its close (آخِرَهُ), so that they may doubt their stability and fall back from the central track (لَعَلَّهُمْ يَرْجَعُونَ)."',
    lexicon: "آمِنُوا... وَجْهَ النَّهَارِ وَاكْفُرُوا آخِرَهُ — Phased Disinformation Exploit: সকালে বিশ্বাস ও বিকালে প্রত্যাহারের মাধ্যমে বিশ্বাসীদের ওওএসে কৃত্রিম অস্থিরতা তৈরি করার ক্ষতিকর সাইকোলজিক্যাল ট্যাকটিক।"
  },
  73: {
    meta_bn: "ক্লোজড-সোর্স বায়াস ও ইউনিভার্সাল গাইডেন্স",
    meta_en: "Closed-Source Bias vs. Universal Guidance",
    sci_bn: "‘আর তোমরা তোমাদের নেটওয়ার্কে কেবল তাকেই ট্রাস্ট বা পারমিশন এক্সেস দাও—যে তোমাদের তৈরি ক্লোজড-সোর্স সাব-সিস্টেম বা দ্বীনকে অনুসরণ করে’। তুমি তাদের এই বায়াস কোড ভেঙে ডিক্লেয়ার করো—‘নিশ্চয়ই প্রকৃত অপ্টিমাল ট্র্যাক বা Universal Guidance (সার্বজনীন পথনির্দেশ) হলো একমাত্র Allah-এর তৈরি ডিফল্ট গাইডেন্স; [তাঁর নিয়ম এটি নয় যে] তোমাদের ওল্ড ওওএসে অতীতে যে পরিমাণ রিসোর্স ও ম্যানুয়াল ইনপুট দেওয়া হয়েছিল—ঠিক অনুরূপ কোনো কসমিক ডেটা অন্য কোনো নতুন টাইম-লাইনের ইউজারকে দেওয়া যাবে না, অথবা চূড়ান্ত স্ক্রীনিং ফেজে তারা তোমাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (عِندَ رَبِّكُمْ) কেন্দ্রীয় কোরে তোমাদের বিরুদ্ধে লজিক্যাল কাউন্টার চার্জ বা দলিল পেশ করবে’। তুমি বলো—‘নিশ্চয়ই মহাজাগতিক এক্সটেন্ডেড এনার্জি, জ্ঞান ও অফুরন্ত রিসোর্সের প্রবাহ (الْفَضْلَ) একমাত্র Allah-এর চেইনে বা নিয়ন্ত্রণে বাউন্ডিং; তিনি তাঁর ইউনিভার্সাল অ্যালগরিদম অনুযায়ী যে নোড বা ইউজারকে ইচ্ছা তা সরবরাহ করেন; আর Allah সীমাহীন ডাইমেনশনে বিস্তৃত বা সর্বব্যাপী (وَاسِعٌ) এবং প্রতিটি সিস্টেম ডেটাবেজ সম্পর্কে সম্পূর্ণ ইনফর্মড বা সর্বজ্ঞ (عَلِيمٌ)’।",
    sci_en: '"And grant trust and authorization only to those who follow your closed-source sectarian system." Declare: "Indeed, true universal guidance is the guidance of Allah alone; and it is not restricted from being granted to any user node just as it was once granted to you, lest they present empirical arguments against you before your Sustainer (عِندَ رَبِّكُمْ)." Say: "All cosmic grace and expansive resources (الْفَضْلَ) reside exclusively in Allah\'s sovereign command; He dispenses it according to cosmic parameters to whomever He wills; and Allah is All-Encompassing across dimensions (وَاسِعٌ), All-Knowing of every operational registry (عَلِيمٌ)."',
    lexicon: "إِنَّ الْهُدَىٰ هُدَى اللَّهِ — Supremacy of Universal Source Guidance: কোনো নির্দিষ্ট আঞ্চলিক বা ক্লোজড-সোর্স গোষ্ঠীর একচেটিয়া অধিকার অস্বীকার করে মহাজাগতিক আদি সোর্সের সার্বজনীন গাইডেন্সের প্রাধান্য।"
  },
  74: {
    meta_bn: "বিশেষায়িত ফিডব্যাক লুপ ও অফুরন্ত অনুগ্রহ",
    meta_en: "Specialized Feedback Loop & Sovereign Bounty",
    sci_bn: "তিনি তাঁর ডাইনামিক ইকোসিস্টেমের নিয়মে যে নোড বা ইউজারকে ইচ্ছা—তাকে তাঁর বিশেষায়িত সুরক্ষা ও ভারসাম্য রক্ষাকারী ফিডব্যাক লুপ বা রহমত (بِرَحْمَتِهِ) দ্বারা স্পেসিফাইড বা বিশেষায়িত করেন; আর Allah হলেন মহাবিশ্বের পরম মেগা-অনুগ্রহ ও অফুরন্ত ডিফল্ট ব্যাকআপ শক্তির পরম উৎস (ذُو الْفَضْلِ الْعَظِيمِ)।",
    sci_en: 'He designates whom He wills for His specialized protective matrix and stabilizing feedback loop of grace (يَخْتَصُّ بِرَحْمَتِهِ مَن يَشَاءُ); and Allah is the Possessor of infinite cosmic bounty and supreme baseline energy (ذُو الْفَضْلِ الْعَظِيمِ).',
    lexicon: "يَخْتَصُّ بِرَحْمَتِهِ مَن يَشَاءُ — Specialized Stabilization Feedback: উপযুক্ত ভেরিফায়েড ইউজার নোডের জন্য সিস্টেম আর্কিটেক্টের বিশেষায়িত কসমিক রহমত ও সুরক্ষাবলয় বরাদ্দকরণ।"
  },
  75: {
    meta_bn: "ক্রিপ্টোগ্রাফিক ট্রাস্ট ভায়োলেশন প্রটোকল: আমানত ট্র্যাকিং",
    meta_en: "Cryptographic Trust Violation & Asset Tracking",
    sci_bn: "আর প্রাচীন ওওএসের ইউজার বা কিতাবধারীদের (أَهْلَ الْكِتَابِ) মধ্যে এমন কিছু হাই-ইন্টিগ্রিটি সম্পূর্ণ ট্রাস্টেড নোড রয়েছে—যার ওয়ালেটে তোমরা যদি মেগা মেটেরিয়াল রিসোর্স বা বিশাল এক খণ্ড ক্যাপিটালও আমানত বা ডেটা-লক (تَأْمَنْهُ بِقِنطَارٍ) করে রাখো, সে বিন্দুমাত্র জালিয়াতি ছাড়া হুবহু তা রিলিজ বা তোমাদের ওয়ালেটে রি-রুট (يُؤَدِّهِ إِلَيْكَ) করে দেবে; আর তাদের নেটওয়ার্কে এমন কিছু মারাত্মক করাপ্টেড ম্যালওয়্যার নোডও সক্রিয় রয়েছে—যার ওয়ালেটে তোমরা যদি একটি মাত্র ক্ষুদ্রতম ক্রিপ্টো টোকেন বা দিনারও (بِدِينَارٍ) আমানত রাখো, সে তা তোমাদের কাছে বিন্দুমাত্র ফেরত বা রিলিজ করবে না—যতক্ষণ না তোমরা কন্টিনিউয়াসলি আইনি প্রেশার দিয়ে তার ওপর মনিটরিং ও কঠোর ট্র্যাকিংয়ে অবিচল খাড়া (قَائِمًا) থাকো। তাদের ওওএসে এই জালিয়াতির বাগ (Bug) তৈরি হওয়ার কারণ—তারা এক ফলস সেলফিশ লজিক রান করে দাবি করেছিল: ‘আমাদের ডেটাবেজ-হীন আন-প্রোগ্রামড নিরক্ষর আউট-সাইডার নোডগুলোর (الْأُمِّيِّينَ) সম্পদ শোষণ করার ক্ষেত্রে আমাদের সিস্টেমে কোনো আইনি ট্র্যাকিং বা বাউন্ডারি লাইনের জরিমানা (سَبِيلٌ) নেই’; আর তারা মহাজাগতিক আদি সোর্স কোড বা Allah-এর ডিফল্ট সিস্টেম রুলসের বিরুদ্ধে সম্পূর্ণ জেনে-বুঝে ফলস ডাটা ফ্যাব্রিকেশন বা মারাত্মক মিথ্যাচার (الْكَذِبَ) জেনারেট করে, অথচ তারা ডাটা অ্যানালিটিক্সে খুব ভালো করেই সত্যটা জানে (وَهُمْ يَعْلَمُونَ)।",
    sci_en: 'Among the scriptural custodians are high-integrity nodes who, if entrusted with a monumental treasury of capital (بِقِنطَارٍ), will execute its return without breach (يُؤَدِّهِ إِلَيْكَ); yet among them are compromised nodes who, if entrusted with a single fractional dinar (بِدِينَارٍ), will not release it unless you remain persistently standing over them in continuous tracking (قَائِمًا). That is because they ran a fraudulent ethical exploit claiming: "We incur no liability or tracking penalties regarding outsider nodes (الْأُمِّيِّينَ)"; thus they deliberately fabricate falsehood against Allah (يَقُولُونَ عَلَى اللَّهِ الْكَذِبَ) while knowing the absolute truth within their internal metrics (وَهُمْ يَعْلَمُونَ).',
    lexicon: "تَأْمَنْهُ بِقِنطَارٍ... بِدِينَارٍ — Cryptographic Custody & Transactional Integrity: আমানতের পরিমাণ নির্বিশেষে নোডগুলোর বিশ্বস্ততা ও সততার কঠোর মূল্যায়ন এবং বহিরাগতদের সম্পদ আত্মসাৎ করার বর্ণবাদী অজুহাতের অডিট।"
  },
  76: {
    meta_bn: "কন্টাক্ট ইন্টিগ্রিটি ও সুরক্ষা প্রাচীর কোড",
    meta_en: "Contract Integrity & Boundary Defense",
    sci_bn: "লজিক্যালি তা নয় (পরম সত্য কোড হলো এই)—যে কোনো ইউজার নোড সোর্সের বা অন্য নোডের সাথে করা তার প্রতিটি সিস্টেম-প্রটোকল বা কন্টাক্ট শতভাগ এক্সিকিউট বা পূর্ণ (أَوْفَىٰ بِعَهْدِهِ) করবে এবং মহাজাগতিক আদি সোর্সের তৈরি করা সিকিউরিটি বাউন্ডারি মেনে ওওএস সুরক্ষিত রাখবে (তাকওয়া অবলম্বন করবে)—তবে গাণিতিকভাবে নিশ্চিত থাকো যে, Allah তাঁর ডাইনামিক প্রটোকলে কেবল এই বাউন্ডারি মেনে চলা অপ্টিমাইজড নোড বা মুত্তাকীদের (الْمُتَّقِينَ) ফ্রিকোয়েন্সি লুপের সাথেই যুক্ত।",
    sci_en: 'Nay, whoever fulfills their systemic covenants with uncompromising integrity (أَوْفَىٰ بِعَهْدِهِ) and preserves security within the cosmic boundary laws (وَاتَّقَىٰ)—surely Allah loves and supports those verified nodes who maintain boundary integrity (الْمُتَّقِينَ).',
    lexicon: "أَوْفَىٰ بِعَهْدِهِ وَاتَّقَىٰ — Protocol Covenant Fulfillment & Boundary Compliance: চুক্তি ও অঙ্গীকারের শতভাগ বাস্তবায়ন এবং সিস্টেমের নৈতিক বাউন্ডারি লাইন সুরক্ষিত রাখা।"
  },
  77: {
    meta_bn: "শর্ট-টার্ম ডাটা এক্সচেঞ্জ ও পার্মানেন্ট মেমোরি ক্র্যাশ",
    meta_en: "Transient Exploits & Permanent Account Disconnection",
    sci_bn: "নিশ্চয়ই যারা মহাজাগতিক আদি সোর্সের সাথে করা সিস্টেম-প্রটোকল (بِعَهْدِ اللَّهِ) এবং নিজেদের আইনি শপথের ডাটাবেজকে—এই ত্রিমাত্রিক ভৌত জগতের সামান্য শর্ট-টার্ম মেটেরিয়াল গেইন বা তুচ্ছ মূল্যের (ثَمَنًا قَلِيلًا) বিনিময়ে ডেটা-এক্সচেঞ্জ বা বিক্রি (يَشْتَرُونَ) করে দেয়; চূড়ান্ত আউটপুট ফেজ বা আখেরাতে (فِي الْآخِرَةِ) তাদের ইউজার প্রোফাইলে কোনো পজিটিভ এনার্জি বা অংশ (خَلَاقَ) অবশিষ্ট থাকবে না; এবং চূড়ান্ত ডাটা-রিসেট টাইম-লাইনে (يَوْمِ الْقِيَامَةِ) Allah তাদের অডিটরি ইন্টারফেসে কোনো পিউর সিগন্যাল বা কথা ব্রডকাস্ট করবেন না, তাদের ক্র্যাশড প্রোফাইলের দিকে কোনো ফেভারেবল সিগন্যাল বা দয়ার দৃষ্টি দেবেন না, এবং তাদের ওওএস থেকে টক্সিক ডাটা-লগ ফিল্টার করে তাদের পিউরিফাইড বা রিফ্রেশ (وَلَا يُزَكِّيهِمْ) করবেন না; আর তাদের ওওএসের জন্য নির্ধারিত রয়েছে এক তীব্র মনস্তাত্ত্বিক ঘর্ষণ ও যন্ত্রণাদায়ক প্রতিক্রিয়া (عَذَابٌ أَلِيمٌ)।",
    sci_en: 'Indeed, those who trade away the covenant of Allah (عَهْدِ اللَّهِ) and their solemn pledges for a petty temporal commodity (ثَمَنًا قَلِيلًا)—no viable share or positive allotment awaits them in the ultimate realm (لَا خَلَاقَ لَهُمْ فِي الْآخِرَةِ); Allah will transmit no communication to them, nor direct favorable oversight toward them on the Day of Reckoning, nor purify their records (وَلَا يُزَكِّيهِمْ); and for them is an agonizing and disruptive feedback penalty (عَذَابٌ أَلِيمٌ).',
    lexicon: "يَشْتَرُونَ بِعَهْدِ اللَّهِ... ثَمَنًا قَلِيلًا — Catastrophic Protocol Subversion: তুচ্ছ পার্থিব স্বার্থে পরম সোর্সের সাথে করা সিস্টেম অঙ্গীকার লঙ্ঘন করার ফলে চূড়ান্ত আউটপুট ফেজে স্থায়ী সিগন্যাল লস ও সংযোগ বিচ্ছিন্নতা।"
  },
  78: {
    meta_bn: "টেক্সট ম্যানিপুলেশন ও ডাটা স্পুফিং ম্যালওয়্যার",
    meta_en: "Voice-Spoofing & Man-in-the-Middle Manipulation",
    sci_bn: "আর নিশ্চয়ই তাদের নেটওয়ার্কের মধ্যে এমন এক মারাত্মক ক্ষতিকারক সাব-গ্রুপ বা হ্যাকার দল (لَفَرِيقًا) সক্রিয় রয়েছে—যারা মাস্টার ডেটাবেজ বা কিতাবের কোড রিড করার সময় নিজেদের ভয়েস সিগন্যাল ও অডিও পিচ বাঁকা করে এক ধরণের Data Spoofing বা জালিয়াতি (يَلْوُونَ أَلْسِنَتَهُم) রান করে—যাতে তোমরা তোমাদের ওওএসের মনস্তাত্ত্বিক প্রসেসরে ভুল হিসাব (لِتَحْسَبُوهُ) করে ধরে নাও যে তা মূল কিতাবেরই ডিফল্ট সোর্স কোড, অথচ প্রকৃত ডাটা স্ট্রাকচারে তা মূল কিতাবের (مِنَ الْكِتَابِ) বিন্দুমাত্র অংশই নয়; আর তারা ফলস আইডেন্টিটি জেনারেট করে দাবি করে—‘এই ডাটা সরাসরি মহাজাগতিক আদি সোর্স বা Allah-এর সার্ভার থেকে ডাউনলিংকড’, অথচ তা আল্লাহর সোর্স থেকে আসা কোনো ডেটা প্যাকেটই নয়; আর তারা আল্লাহর নামের পরম আইনি প্রটোকলের বিরুদ্ধে সম্পূর্ণ জেনে-বুঝে এই মারাত্মক মিথ্যাচার ও ভুয়া কোড ইনজেকশন দেয়, অথচ তারা ডাটা অ্যানালিটিক্সে খুব ভালো করেই সত্যটা জানে।",
    sci_en: 'And among them is a subversive group who twist their vocal frequencies while reading the scripture (يَلْوُونَ أَلْسِنَتَهُم بِالْكِتَابِ)—executing an acoustic data-spoofing exploit so that you compute it as part of the authentic database (لِتَحْسَبُوهُ مِنَ الْكِتَابِ), whereas it is not from the scriptural code at all; and they assert: "This is downlinked directly from Allah," when it never issued from Allah; and they deliberately project fabricated falsehood upon Allah while being fully cognizant of the deception.',
    lexicon: "يَلْوُونَ أَلْسِنَتَهُم بِالْكِتَابِ — Audio-Pitch Spoofing & Phishing Attack: মূল স্ক্রিপ্টের বিকৃতি ঘটিয়ে শ্রোতার কগনিটিভ প্রসেসরে বিভ্রান্তি তৈরির ম্যান-ইন-দ্য-মিডল টেকনিক।"
  },
  79: {
    meta_bn: "ফলস ডিভাইন আইডেন্টিটি ক্লেম লক প্রটোকল",
    meta_en: "Anti-Apostasy & God-Mode Locking Protocol",
    sci_bn: "মহাজাগতিক সৃষ্টিতাত্ত্বিক ও আইনি নিয়মে কোনো কার্বন-ভিত্তিক হিউম্যান নোড বা মানুষের (لِبَشَرٍ) জন্য এটি বিন্দুমাত্র লজিক্যাল বা সম্ভব নয় যে—Allah তাকে মাস্টার ডেটাবেজ বা কিতাব (الْكِتَابَ), পরম রেগুলেশন কোড ও প্রজ্ঞা (الْحُكْمَ) এবং আদি ডাটা-ডিকোর্ডিং লাইসেন্স বা নবুয়ত (النُّبُوَّةَ) সরবরাহ করবেন, আর তারপর সে নিজের ওওএসে মারাত্মক ইগোর বাগ রান করে সাধারণ মানবজাতির ইন্টারফেসে গিয়ে বলবে: ‘তোমরা পরম সোর্স বা আল্লাহকে ডি-লিঙ্ক করে দিয়ে সরাসরি আমার তৈরি সাব-সিস্টেমের গোলাম, অবদমিত নোড বা উপাসক (عِبَادًا لِّي) হয়ে যাও’; বরং একজন প্রকৃত ডাটা-ট্রান্সমিটারের ডিফল্ট আউটপুট কমান্ড সর্বদা এটাই হবে—‘তোমরা তোমাদের সমগ্র ওওএসের প্রসেসিং ফ্রিকোয়েন্সি সরাসরি মূল সোর্সের সাথে সিনক্রোনাইজড করে নিখুঁত রব্বানী বা সোর্স-এলাইনড সত্তা (رَبَّانِيِّينَ) হিসেবে নিজেদের ওওএস সক্রিয় করো—যেহেতু তোমরা অবিরত কিতাবের মাস্টার কোড ও বিজ্ঞান সমাজে শিক্ষা দিচ্ছ (تُعَلِّمُونَ) এবং নিজেরা তা গভীর লজিক্যাল অ্যানালিটিক্সে মেমোরিতে স্টাডি বা অধ্যয়ন (تَدْرُسُونَ) করছ’।",
    sci_en: 'It is structurally impossible for any carbon-based human node (لِبَشَرٍ) to whom Allah entrusts the scriptural database (الْكِتَابَ), executive wisdom (الْحُكْمَ), and prophetic authorization (النُّبُوَّةَ) to thereafter mandate to humanity: "Be subservient worshipping nodes to me beside Allah"; rather, the authentic directive is: "Become Rabbāniyyīn—fully synchronized and aligned entities with the Sustainer (رَبَّانِيِّينَ)—in accordance with how you disseminate the code of the scripture (تُعَلِّمُونَ) and study its systemic analytics deeply (تَدْرُسُونَ)."',
    lexicon: "كُونُوا رَبَّانِيِّينَ — Source-Synchronized Super Processor Mode: মানুষের ব্যক্তিত্বপূজা নিষিদ্ধ করে সমগ্র মানবজাতিকে সরাসরি মহাবিশ্বের সিস্টেম আর্কিটেক্টের সাথে এলাইনড ও জ্ঞানচর্চায় রত সত্তা (রব্বানী) হওয়ার নির্দেশ।"
  },
  80: {
    meta_bn: "কসমিক ফোর্সেস ও ডাটা-ট্রান্সমিটারদের গড-মোড লকিং নিষেধাজ্ঞা",
    meta_en: "Sub-Node Deification Prohibition",
    sci_bn: "আর সে তোমাদের ওওএসে ভুলেও এমন কোনো ক্ষতিকারক কমান্ড বা নির্দেশ (وَلَا يَأْمُرَكُمْ) ইনজেক্ট করবে না যে—তোমরা মহাবিশ্বের স্বয়ংক্রিয় প্রাকৃতিক বল বা কসমিক ফোর্সেস (الْمَلَائِكَةُ) এবং আদি ডাটা-ডিকোদকারী নবীদের (وَالنَّبِيِّينَ) পরম আইনদাতা, প্রতিপালক বা সুপার-ইউজার ‘রব’ (أَرْبَابًا) হিসেবে নিজেদের সিস্টেমে হোল্ড বা পূজা করো; তোমরা তোমাদের ওওএস-কে এই সুপ্রীমিক ওএসের সাথে শতভাগ ইন্টিগ্রেটেড ও এলাইনড ইউজার বা মুসলিম (مُّسْلِمُونَ) হিসেবে কনফিগার করার পর—সে কি তোমাদের ওওএসে পুনরায় সত্যের পিউর লাইভ সিগন্যাল ব্লক করার সেই মারাত্মক সিস্টেমিক অবাধ্যতা ও কুফরীর (بِالْكُفْرِ) ক্ষতিকর অ্যাপ্লিকেশন রান করার কমান্ড দেবে? [তা গাণিতিকভাবে সম্পূর্ণ অসম্ভব] [৪,৫]।",
    sci_en: 'Nor would he ever program you to configure the cosmic forces or Malaikah (الْمَلَائِكَةُ) and the prophetic data-transmitters (النَّبِيِّينَ) as lords or supreme arbiters (أَرْبَابًا). Would he command you to revert into signal rejection and denial (بِالْكُفْرِ) after you have been fully verified and aligned submitters (مُّسْلِمُونَ)?',
    lexicon: "وَلَا يَأْمُرَكُمْ أَن تَتَّخِذُوا الْمَلَائِكَةَ وَالنَّبِيِّينَ أَرْبَابًا — Category Error Firewall: প্রাকৃতিক শক্তি (মালাইকা) বা নবী নোডদের কোনো অবস্থাতেই পরম স্রষ্টার আসনে স্থাপন না করার স্পষ্ট নিরাপত্তা সীমানা।"
  }
};

const applyTo = (filePath) => {
  const fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  for (let i = 71; i <= 80; i++) {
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

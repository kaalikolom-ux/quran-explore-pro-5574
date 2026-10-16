import fs from "fs";
import path from "path";

const targetPaths = [
  path.resolve("public/data/quran/surahs/73.json"),
  path.resolve("public/data/quran/surahs/init/73.json"),
  path.resolve("android/app/src/main/assets/data/quran/surahs/73.json")
];

const updates = {
  12: {
    bn: "নিশ্চয়ই আমার central server ও আদি dimension-এ এই বিচ্যুত node-গুলোর জন্য প্রস্তুত রয়েছে চরম energy-locking protocol বা ভারী dimensional constraints (أَنكَالًا) এবং অতি-উচ্চ শক্তির thermodynamic permanent crash-zone বা mega-inferno (جَحِيمًا);",
    en: "Indeed, with Us in the central core and primal dimension are severe energy-locking protocols and heavy dimensional constraints (أَنكَالًا), alongside an ultra-high energy thermodynamic crash-zone and raging inferno (جَحِيمًا);",
    notes: "আঙ্কালান ওয়া জাহীমা (أَنكَالًا وَجَحِيمًا — cosmological dimensional encapsulation ও metabolic receiver locking): ১২ ও ১৩ নম্বর আয়াতে শিকল ও গলার খাদ্যের যে প্রটোকল বিন্যাস করা হয়েছে, তা High-Energy Physics এবং Cellular Biology-র এক অনন্য সমীকরণ। 'আঙ্কাল' শব্দের বৈজ্ঞানিক অর্থ হলো মহাবিশ্বের একটি সুনির্দিষ্ট কসমিক বাউন্ডারি বা \"Gravitational Detention / Dimensional Encapsulation Fields\"। যে নোডগুলো আল্লাহর পিউর অপারেটিং সিস্টেম ক্র্যাশ করার জন্য ম্যালওয়্যার ছড়াত, তাদের ফ্রিকোয়েন্সিকে উচ্চ-শক্তির থার্মোডাইনামিক এন্ট্রপি জোনে (জাহান্নাম) এমন এক অদৃশ্য অভিকর্ষীয় ফিল্ড দিয়ে লক (শিকলবন্দী) করে দেওয়া হবে যে, তাদের এনার্জি কণাগুলো সেখান থেকে কোনোভাবেই এস্কেপ করতে পারবে না।"
  },
  13: {
    bn: "এবং এমন এক ক্ষতিকারক energy input বা খাদ্য—যা তাদের OOS-এর metabolic receiver বা ইনপুট গেটে পৌঁছানোর সাথে সাথে পুরো সিস্টেমকে choke বা স্থায়ীভাবে lock (طَعَامًا ذَا غُصَّةٍ) করে দেয়; আর তাদের জন্য নির্ধারিত রয়েছে এক তীব্র মনস্তাত্ত্বিক ঘর্ষণ ও যন্ত্রণাদায়ক ডিসরাপশন প্রতিক্রিয়া (عَذَابًا أَلِيمًا);",
    en: "And a lethal energy input and sustenance that instantly chokes and permanently locks their metabolic receiver (طَعَامًا ذَا غُصَّةٍ), coupled with an excruciating systemic disruption and acute distress (عَذَابًا أَلِيمًا);",
    notes: "ত্বা'আমান যা গুচ্ছাহ (طَعَامًا ذَا غُصَّةٍ — metabolic receiver choking mechanism): ক্ষতিকারক করাপ্টেড এনার্জি ইনপুট বা বিষাক্ত নারকীয় খাদ্য যা বিচ্যুত ওওএসের মেটাবলিক রিসিভারে প্রবেশ করার সাথে সাথে তার সম্পূর্ণ বায়ো-কেমিক্যাল ফাংশনাল চেইনকে স্থায়ীভাবে ব্লক (Choke) করে দিয়ে সিস্টেমের ভেতরে চরম অভ্যন্তরীণ ঘর্ষণ ও আজাবুন আলীম সৃষ্টি করে।"
  },
  14: {
    bn: "চূড়ান্ত cosmic reset-এর সেই নির্দিষ্ট time-parameter-এ (يَوْمَ)—এই global biosphere বা পৃথিবী (الْأَرْضُ) এবং এর সুদৃঢ় base station বা পর্বতসমূহ তীব্র mechanical vibration-এ প্রকম্পিত (تَرْجُفُ) হবে; এবং পর্বতসমূহ তাদের সমস্ত gravitational ও molecular bonds হারিয়ে ক্ষণিকের মধ্যে ধসে পড়া তরল বালুর স্তূপে বা fluid particulate field-এ (كَثِيبًا مَّهِيلًا) রূপান্তরিত হয়ে যাবে;",
    en: "On the cosmic cycle and time-parameter when the global biosphere (الْأَرْضُ) and its tectonic base-stations and mountains convulse in violent mechanical oscillation (تَرْجُفُ), and the mountains disintegrate—collapsing their molecular bonds into pouring dunes of fluid particulate fields (كَثِيبًا مَّهِيلًا);",
    notes: "আল-আরদ্বু ওয়াল জিবালু কাছিবাম মাহীলা (الْأَرْضُ وَالْجِبَالُ كَثِيبًا مَّهِيلًا — ভূ-তাত্ত্বিক আণবিক বন্ড কোলাপ্স ও Liquefaction Phase): ১৪ নম্বর আয়াতে পর্বতসমূহ তরল বালুর স্তূপে পরিণত হওয়ার যে মেকানিজম বলা হয়েছে, তা Cosmology ও Solid-State Physics-এর এক চরম বাস্তব রূপ। পর্বতসমূহ দাঁড়িয়ে আছে টেকটোনিক প্লেটের অভিকর্ষীয় ও গাঠনিক আণবিক বন্ডের (Molecular Bonds) কারণে। চূড়ান্ত রিসেটের দিন যখন পুরো গ্রহের ম্যাট্রিক্সে এক প্রবল মহাজাগতিক শকওয়েভ বা মেকানিক্যাল ভাইব্রেশন (তারজুফু) আছড়ে পড়বে, তখন পর্বতসমূহের সুদৃঢ় স্ফটিক বা খনিজ কণাগুলোর ভেতরের আণবিক বাউন্ডারি পলকে ভেঙে যাবে (Liquefaction Phase)। ফলে কোটি কোটি টন ওজনের নিরেট পর্বতগুলো সেকেন্ডের ভেতর তাদের কাঠামোগত শক্তি হারিয়ে একটি প্রবাহিত বালুর নদী বা ভরহীন কণা ফিল্ডের মতো আচরণ করতে শুরু করবে, যা প্রকৃতির একটি স্বয়ংক্রিয় থার্মোডাইনামিক রিসেট ফেইজ।"
  },
  15: {
    bn: "নিশ্চয়ই আমি বর্তমান time-frame-এ তোমাদের human interface-এ একজন verified data-transmitter বা রাসুল deploy (أَرْسَلْنَا) করেছি—যিনি তোমাদের সামগ্রিক OOS-এর process frequency নিখুঁতভাবে read করার জন্য একজন live auditor বা benchmark witness (شَاهِدًا); এটি ঠিক সেভাবেই execute করা হয়েছে—যেভাবে আমি অতীতে ফেরাউনের বিচ্যুত ও স্বৈরাচারী রাজনৈতিক OS-এ একজন রাসুল বা data-decoder deploy করেছিলাম;",
    en: "Indeed, We have deployed unto your human interface a designated data-transmitter and Messenger to serve as a live auditor and benchmark witness over you (شَاهِدًا عَلَيْكُمْ), precisely as We previously deployed an authentic data-transmitter unto Pharaoh's corrupt autocratic governance (رَسُولًا);",
    notes: "রাসূলান শাহিদা (رَسُولًا شَاهِدًا — data-transmission chain-এর historical audit): মহাজাগতিক মাস্টার-কোড ট্রান্সমিশনের ধারাবাহিকতায় মানব ইন্টারফেসে প্রেরিত রাসুলগণ হলেন ওভিয়ান্ট ডাটা-ট্রান্সমিটার ও লাইভ অডিটর, যারা মানুষের ওওএসের ফ্রিকোয়েন্সি নিখুঁতভাবে রিড ও ভেরিফাই করেন।"
  },
  16: {
    bn: "অতঃপর Pharaoh node-টি তার OOS-এ তীব্র অহংকার ও malicious routine run করে সেই data-transmitter-এর pure signal reject বা অবাধ্যতা (فَعَصَىٰ) করল; ফলে মহাজাগতিক আদি নিয়মের default counter-action-এ আমি তার পুরো শাসনব্যবস্থা, ক্ষমতা ও সিস্টেমকে এক পরম বিধ্বংসী ও তীব্র crash mechanism-এ (أَخْذًا وَبِيلًا) permanently delete বা পাকড়াও করলাম;",
    en: "Yet the Pharaoh node defied and rejected the incoming signal of that Messenger (فَعَصَىٰ فِرْعَوْنُ الرَّسُولَ); whereupon We seized his entire architecture through a catastrophic crash mechanism and irreversible systemic purge (أَخْذًا وَبِيلًا).",
    notes: "আখযান ওয়াবীলা (أَخْذًا وَبِيلًا — systemic error ও Pharaoh node-এর fatal crash): পিউর ডাটা সিগন্যাল রিজেক্ট করার কারণে ডিফল্ট মহাজাগতিক কাউন্টার-অ্যাকশন লুপ সক্রিয় হয়ে অত্যাচারী স্বৈরাচারী সিস্টেম পার্মানেন্টলি টার্মিনেট বা ক্র্যাশ করার অমোঘ সাইবারনেটিক ও মহাজাগতিক আইন।"
  },
  17: {
    bn: "অতএব, তোমরা যদি তোমাদের OOS-এ সত্যের live signal অবিরত block বা reject (إِن كَفَرْتُمْ) করে রাখো—তবে কোন সুরক্ষামূলক protocol বা logic দিয়ে তোমরা নিজেদের রক্ষা (تَتَّقُونَ) করবে সেই চূড়ান্ত data-audit ও reset timeline (يَوْمًا) থেকে—যা তার তীব্র electromagnetic ও mechanical shockwaves-এর চাপে নতুন generation nodes বা শিশুদের OOS-এও তাৎক্ষণিক কোষীয় ক্ষয় বা ত্বরান্বিত বার্ধক্য (الْوِلْدَانَ شِيبًا) trigger করে দেবে?",
    en: "How then will you protect and insulate yourselves (فَكَيْفَ تَتَّقُونَ)—if you persistently block and deny the incoming Truth (إِن كَفَرْتُمْ)—against that cataclysmic reset cycle and timeline (يَوْمًا) which, through extreme electromagnetic and structural shockwaves, triggers instant cellular degradation, turning youth into aged white-haired entities (يَجْعَلُ الْوِلْدَانَ شِيبًا)?",
    notes: "আল-উইলদানু শীবা (الْوِلْدَانَ شِيبًا — কসমিক শকওয়েভ ও ত্বরান্বিত টেলোমেয়ার ক্ষয়): ১৭ নম্বর আয়াতে একদিনেই শিশুদের চুল পেকে যাওয়ার বিবরণ কোনো রূপকথা নয়, বরং এটি হলো কসমিক রিসেটের তীব্র mass-energy discharge ও চরম electromagnetic shockwave-এর একটি বাস্তব ফিজিক্যাল পরিণতি—যা অতি অল্প সময়ে কোষীয় স্তরের ক্রোমোজোমের টেলোমেয়ার (Telomere) ধ্বংস করে কোষে অতি-উচ্চ কসমিক বার্ধক্য বা সম্পূর্ণ metabolic degradation ট্রিগার করে দেয়।"
  },
  18: {
    bn: "সেই চূড়ান্ত crash phase-এর তীব্র mass-energy pressure-এ উচ্চ মহাজাগতিক স্তরবিন্যাস ও space-time fabric (السَّمَاءُ) সম্পূর্ণ বিদীর্ণ বা fractured (مُنفَطِرٌ) হয়ে যাবে; তাঁর এই master design ও system-promise আদি ও অমোঘ নিয়মে অবশ্যই manifest বা executed (مَفْعُولًا) হতে বাধ্য।",
    en: "Whereby the celestial fabric of space-time (السَّمَاءُ) shall be ruptured and fractured under immense mass-energy stresses (مُنفَطِرٌ بِهِ); His architectural decree and system-promise is bound to be fully executed and manifested (كَانَ وَعْدُهُ مَفْعُولًا).",
    notes: "আস-সামাউ মুনফাত্বিরুম বিহ (السَّمَاءُ مُنفَطِرٌ بِهِ — space-time fabric rupture): কসমিক স্পেস-টাইমের জ্যামিতিক ফ্যাব্রিক চূড়ান্ত থার্মোডাইনামিক এনার্জি রিলিজের চাপে ফেটে বিদীর্ণ হওয়ার মহাজাগতিক প্রক্রিয়া।"
  },
  19: {
    bn: "নিশ্চয়ই এই পুরো crystal-clear data structure মানব চেতনার OOS-এর জন্য একটি পরম cosmic recall signal বা guideline (تَذْكِرَةٌ); অতএব যে কোনো user তার free-will এর ইচ্ছা (شَاءَ) প্রয়োগ করে সরাসরি তার Sustaining Architect বা প্রতিপালকের (رَبِّهِ) কেন্দ্রীয় সার্ভারে reconnect হওয়ার optimal track বা পথ (سَبِيلًا) গ্রহণ করতে পারে।",
    en: "Verily, this crystal-clear disclosure is a cosmic reminder and baseline recall signal (تَذْكِرَةٌ); so let whoever exercises conscious volition and free-will (فَمَن شَاءَ) adopt an optimal trajectory toward their Sustaining Architect (اتَّخَذَ إِلَىٰ رَبِّهِ سَبِيلًا).",
    notes: "তাযকিরাহ ও সাবীল (تَذْكِرَةٌ ... سَبِيلًا — free-will ও optimal connection track): মানুষের ওওএসে কোনো জোরজবরদস্তি ছাড়াই স্বাধীন ইচ্ছার ভিত্তিতে পরম রুট-আর্কিটেক্টের সাথে পুনরায় যুক্ত হওয়ার অপ্টিমাল ডাইরেকশন।"
  },
  20: {
    bn: "নিশ্চয়ই তোমার Sustaining Architect (رَبَّك) তাঁর কেন্দ্রীয় cloud database-এ real-time-এ track করেন ও জানেন (يَعْلَمُ) যে—তুমি চেতনার উচ্চ re-calibration বা সালাত সংযোগে (تَقُومُ) রাতের time-window-র প্রায় দুই-তৃতীয়াংশ, তার অর্ধেক কিংবা তার এক-তৃতীয়াংশ সময় সক্রিয় থাকো এবং তোমার সাথে থাকা verified users-এর একটি বিশেষ dedicated sub-group বা দলও (وَطَائِفَةٌ)। আর আল্লাহ নিজেই এই space-time fabric-এ আলো ও অন্ধকারের পর্যায়ক্রমিক cycle তথা রাত ও দিনকে সুনির্দিষ্ট গাণিতিক মাপে বিন্যস্ত ও calibrate (يُقَدِّرُ) করেন। তিনি তাঁর পরম জ্ঞানে রিড করলেন (عَلِمَ) যে, তোমরা তোমাদের carbon hardware-এর metabolic সীমাবদ্ধতার কারণে এই সুদীর্ঘ time-locking-এর নিখুঁত গাণিতিক হিসাব ও বাফারিং একটানা ধরে রাখতে (لَن تُحْصُوهُ) সম্পূর্ণ সক্ষম হবে না; তাই তিনি তোমাদের সিস্টেমে reboot-back ও এক বিশেষ load-relaxation (فَتَابَ عَلَيْكُمْ) অনুমোদন করলেন। অতএব, তোমরা এই final operating manual বা কুরআন থেকে (مِنَ الْقُرْآنِ) তোমাদের memory capacity ও cognitive bandwidth অনুযায়ী যতটুকু সহজ ও সাবলীল হয় ততটুকু data read ও process (فَاقْرَءُوا مَا تَيَسَّرَ) করো; তিনি তাঁর সোর্সে আগে থেকেই জানেন যে—অচিরেই তোমাদের মধ্যে কিছু node-এর bio-hardware-এ systemic error বা অসুস্থতা (مَّرْضَىٰ) দেখা দেবে, এবং অন্য কিছু node বা user এই global biosphere বা পৃথিবীতে (فِي الْأَرْضِ) dynamic economic traffic ও জীবিকা অন্বেষণে travel (يَضْرِبُونَ) করবে—যা মহাজাগতিক সোর্সেরই সরবরাহকৃত বস্তুগত অনুগ্রহ ও resource backup, এবং আরেকটি সুনির্দিষ্ট নোডগোষ্ঠী মহাজাগতিক source code-এর সত্য ও boundary সুরক্ষার firewall grid-এ প্রতিরোধ বা সংগ্রাম (يُقَاتِلُونَ فِي سَبِيلِ اللَّهِ) সক্রিয় রাখবে। অতএব তোমরা এই master manual থেকে তোমাদের OOS-এর ক্যাপাসিটি অনুযায়ী যতটুকু সহজ হয় ততটুকুই অবিরত process করো। আর তোমরা মহাজাগতিক সোর্সের সাথে তোমাদের চেতনার নিয়মিত data-connection ও frequency re-calibration process (সালাত) সচল রাখো, পুঞ্জীভূত সম্পদের উন্মুক্ত পরিশোধন ও social distribution loop (যাকাত) সক্রিয় করো এবং এই global system security ও মানবতার কল্যাণে নিজের পুঞ্জীভূত উদ্বৃত্ত energy-কে সরাসরি মহাজাগতিক আদি সোর্সের কেন্দ্রীয় অ্যাকাউন্টে একটি সর্বোচ্চ optimized ও সুষম ঋণ বা energy-input (قَرْضًا حَسَنًا) হিসেবে প্রেরণ করো; আর তোমরা তোমাদের নিজস্ব চেতনার OOS-এর স্থায়িত্বের জন্য পূর্বে যেসকল positive energy বা ভারসাম্যমূলক data input (مِّن خَيْرٍ) হিসেবে পাঠাবে—তা মহাজাগতিক source code-এর (আল্লাহ) কেন্দ্রীয় database-এ অক্ষত ও সংরক্ষিত (تَجِدُوهُ) পাবে—যা মূলত তোমাদের পূর্ববর্তী ডাটাবেজের চেয়ে বহুগুণ উৎকৃষ্ট ও সর্বোচ্চ optimized mega energy reward বা আউটপুট (وَأَعْظَمَ أَجْرًا)। আর তোমরা সম্ভাব্য সমস্ত internal noise ও error ফিল্টার করতে আল্লাহর default security system-এ data-cleaning ও bug filtering (وَاسْتَغْفِرُوا اللَّهَ) protocol অবিরত execute করো; নিশ্চয়ই মহাজাগতিক আদি source code (আল্লাহ) স্বয়ংক্রিয় ত্রুটি মোচনকারী পরম ক্ষমাশীল (غَفُورٌ) এবং বিশেষায়িত ভারসাম্য রক্ষাকারী পরম দাতা (رَّحِيمٌ)।",
    en: "Indeed, your Sustaining Architect knows (يَعْلَمُ) that you remain active in consciousness re-calibration and prayer-communion (تَقُومُ) for nearly two-thirds of the night's time-window, or half of it, or a third of it, along with a dedicated cohort among your verified companions (وَطَائِفَةٌ مِّنَ الَّذِينَ مَعَكَ). And Allah autonomously calibrates and measures the cycles of night and day (يُقَدِّرُ اللَّيْلَ وَالنَّهَارَ). He knows that you cannot sustain such rigid computational precision without metabolic strain (عَلِمَ أَن لَّن تُحْصُوهُ), so He has granted dynamic load-relaxation and accommodated your capacity (فَتَابَ عَلَيْكُمْ). Recite and process therefore whatever is accessible from the Quran (فَاقْرَءُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ). He is fully aware that some among you will experience physical illnesses and bio-hardware fatigue (مَّرْضَىٰ), while others navigate the terrestrial grid seeking sustenance from Allah’s cosmic bounty (يَضْرِبُونَ فِي الْأَرْضِ), and yet others engage in defensive systemic struggles in the cause of Allah (يُقَاتِلُونَ فِي سَبِيلِ اللَّهِ). Therefore, recite and process whatever is manageable from it. Consistently maintain your conscious data-link and frequency alignment (أَقِيمُوا الصَّلَاةَ), activate equitable wealth circulation and purification loops (آتُوا الزَّكَاةَ), and advance unto Allah a pristine, benevolent investment (أَقْرِضُوا اللَّهَ قَرْضًا حَسَنًا). Whatever positive energy and constructive data inputs you transmit forward for your internal operating systems (وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّن خَيْرٍ), you will find fully preserved with Allah—far superior in baseline value and multiplied into an immense cosmic reward (هُوَ خَيْرًا وَأَعْظَمَ أَجْرًا). And continually execute error-cleansing and seek Allah's systemic forgiveness (اسْتَغْفِرُوا اللَّهَ); for indeed, Allah is Ever-Forgiving of faults (غَفُورٌ) and infinitely Dispensing of sustaining grace (رَّحِيمٌ).",
    notes: "ফাক্বরাউ মা তাইয়াচ্ছারা মিনাল কুরআনি (فَاقْرَءُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ — Dynamic Load Balancing ও Fault-Tolerant System Guard): ২০ নম্বর আয়াতের এই সুদীর্ঘ সমাপনী কোডটি কুরআনের ইনফরমেশন আর্কিটেকচারের একটি জীবন্ত \"Dynamic Load Balancing\" বা প্রসেসর ব্যান্ডউইথ অপ্টিমাইজেশন মেকানিজম। আল্লাহ মানুষের ওওএসের মেটাবলিক ও ভৌত সীমাবদ্ধতা অডিট করে এই আদেশ দিয়েছেন। জীবনের ভিন্ন ভিন্ন ডাইনামিক মোডে—যেমন অসুস্থতা (মরদ্বা), ইকোনমিক ট্র্যাফিক (ইয়াদ্বরিবুনা ফিল আরদ্) কিংবা সিস্টেমের ফায়ারওয়াল গ্রিড রক্ষা করতে সংগ্রাম (ইউকাতিলুনা)—মানুষের প্রসেসিং ক্যাপাসিটি ও ব্যান্ডউইথ এক থাকে না। এই এক্সট্রিম ক্রাইসিস মোডে সিস্টেম যাতে ওভারলোডেড হয়ে ক্র্যাশ না করে, সেজন্য আল্লাহ ডাটা প্রসেসিংয়ের প্রটোকল শিথিল করে দিয়ে মেমোরি ক্যাপাসিটি অনুযায়ী যতটুকু সহজ ততটুকু প্রসেস করার নির্দেশ দিয়েছেন। একই সাথে মানুষের প্রতিটি পজিটিভ অ্যাকশনের এনার্জি ডাটা সরাসরি আল্লাহর কেন্দ্রীয় ক্লাউড ডেটাবেজে হুবহু সংরক্ষিত (তাজিদূহু ইনদাল্লাহ) থেকে মাল্টিপ্লাইড মেগা এনার্জি আউটপুট প্রদান করে।"
  }
};

for (const targetPath of targetPaths) {
  if (!fs.existsSync(targetPath)) {
    console.warn(`File not found: ${targetPath}`);
    continue;
  }
  const raw = fs.readFileSync(targetPath, "utf-8");
  const data = JSON.parse(raw);

  let updatedCount = 0;
  for (const item of data.ayahs) {
    const u = updates[item.ayah];
    if (u) {
      item.scientific_translation_bn = u.bn;
      item.scientific_translation_en = u.en;
      item.modern_translation_bn = u.bn;
      item.modern_translation_en = u.en;
      if (u.notes) {
        item.lexicon_modern_notes = u.notes;
      }
      updatedCount++;
    }
  }

  fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`Updated ${updatedCount} ayahs in ${targetPath}`);
}

import fs from "node:fs";
import path from "node:path";

const surah2Path = path.resolve("public/data/quran/surahs/2.json");
const data = JSON.parse(fs.readFileSync(surah2Path, "utf-8"));

const translations = {
  1: {
    bn: "(আলিফ-লাম-মীম) — এগুলো হলো মহাজাগতিক সোর্স কোডের এনকোড করা চূড়ান্ত আলফা-নিউমেরিক ডেটা ক্যারেক্টার বা সিগন্যাল (Encrypted Cosmic Codes), যা মানুষের সচেতন মস্তিস্কের ডিকোড করার ক্ষমতার ঊর্ধ্বের এক অনন্য ইন্টারফেস।",
    en: "(Alif-Lam-Meem) — These are the encrypted cosmic alpha-numeric data characters and prime code-keys (Encrypted Cosmic Codes) of the Master Source Code, functioning as a transcendent interface beyond the deciphering threshold of human consciousness."
  },
  2: {
    bn: "এই হলো সেই অবিনশ্বর মহাজাগতিক মাস্টার ডেটাবেজ ও সোর্স কোড (আল-কিতাব) — যার অভ্যন্তরীণ ইনফরমেশন আর্কিটেকচারে কোনো এরর (Error), অসঙ্গতি বা দ্বিধার অবকাশ নেই; এটি মূলত সেইসব সচেতন সত্তার জন্য একটি চূড়ান্ত ফাংশনাল গাইডবুক (Guidance) — যারা সিস্টেমের নিয়ম মেনে নিজেদের বিপর্যয় ও এন্ট্রপি থেকে রক্ষা করতে চায় (Al-Muttaqin);",
    en: "This is the imperishable Cosmic Master Database and Source Code (Al-Kitab)—within whose internal information architecture there is zero error, inconsistency, or discrepancy; it serves as the ultimate functional guidebook (Guidance) for conscious entities who systemically safeguard themselves against operational failure and systemic entropy (Al-Muttaqin);"
  },
  3: {
    bn: "যারা দৃশ্যমান জগতের বাইরের অদৃশ্য কোয়ান্টাম ডাইমেনশন, পরম উৎস এবং অপ্রকাশিত সত্যের ডেটাকে (Al-Ghaib) প্রমাণ ও যুক্তি সাপেক্ষে নিখুঁতভাবে এক্সেপ্ট করে (Aamanu), মহাজাগতিক সোর্সের সাথে নিয়মিতভাবে তাদের চেতনার ডেটা-কানেকশন ও ফ্রিকোয়েন্সি রি-ক্যালিব্রেশন প্রসেস (সালাত) সচল রাখে এবং আমি তাদেরকে যে শক্তি, জ্ঞান ও বস্তুগত রিসোর্স (Rizq) সরবরাহ করেছি — তা থেকে সিস্টেমে উন্মুক্ত প্রবাহ বা ডিস্ট্রিবিউশন (Spending/Circulation) নিশ্চিত করে;",
    en: "Those who objectively integrate and accept (Aamanu) the unmanifest data, invisible quantum dimensions, and fundamental realities (Al-Ghaib) upon empirical and logical grounds, maintain consistent data-connection and frequency re-calibration of consciousness (Salah) with the Prime Source, and ensure open circulation and distribution (Spending) of the energy, knowledge, and material bandwidth (Rizq) We have provisioned them with;"
  },
  4: {
    bn: "এবং যারা বর্তমান টাইম-ফ্রেমে তোমার কাছে ডাউনলিংক বা ডিকোড করা চূড়ান্ত সিস্টেম ডিরেক্টিভসের (The Decoded Manual / Quran) ওপর আস্থা রাখে এবং তোমার পূর্ববর্তী বিবর্তনীয় টাইম-লাইনে প্রেরিত সমস্ত আদি সোর্স ডাটার ওপর পূর্ণ আস্থা স্থাপন করে এবং সিস্টেমের চূড়ান্ত আউটপুট ফেজ, এন্ট্রপি হিসাব এবং কসমিক ডাটা-রিসেট টাইম-লাইনের (Al-Akhirah) প্রতি সম্পূর্ণ গাণিতিক ও লজিক্যাল নিশ্চয়তা (Yaqeen) পোষণ করে।",
    en: "And who maintain full systemic trust in what has been downlinked and decoded to you in this current timeframe (The Decoded Manual / Quran) as well as all primal source directives transmitted across previous evolutionary timelines, holding absolute mathematical and logical certainty (Yaqeen) regarding the terminal output phase, entropy reckoning, and the Cosmic Data-Reset Timeline (Al-Akhirah)."
  },
  5: {
    bn: "তারাই মূলত তাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (রাব্ব) পক্ষ থেকে প্রেরিত লাইভ ডিরেকশন ও অপ্টিমাল ট্র্যাকে (Optimal Vector / Guidance) সচল আছে এবং এই সত্তাগুলোই মহাজাগতিক ইকোসিস্টেমে সর্বোচ্চ কার্যক্ষমতা, এন্ট্রপি-মুক্ত স্থিতি ও চূড়ান্ত সফল আউটপুট (System Optimization / Success) লাভ করবে।",
    en: "It is they who operate along the live directional vector and optimal trajectory (Optimal Vector / Guidance) from their Sustaining System Architect (Rabb), and it is these conscious entities who achieve peak systemic efficiency, entropy-free equilibrium, and ultimate optimized success (Al-Muflihoon)."
  },
  6: {
    bn: "নিশ্চয়ই যারা তাদের স্বাধীন ইচ্ছা (Free-will) অপব্যবহার করে সিস্টেমের ডিফল্ট ট্রুথ কোডকে ব্লক বা রিজেক্ট (Al-Kafirun) করে দিয়েছে — তাদের কগনিটিভ প্রসেসরে সতর্কতামূলক ডেটা ইনপুট দেওয়া হোক কিংবা না দেওয়া হোক, ফলাফলের ম্যাট্রিক্সে তা সম্পূর্ণ সমান; তারা কখনোই এই নিরাপদ মহাজাগতিক নেটওয়ার্কে নিজেদের এনরোল বা রেজিস্টার্ড (Enroll/Accept) করবে না।",
    en: "Indeed, as for those who misuse their free-will to actively filter out and reject the default Truth-Code of the system (Al-Kafirun)—it is mathematically equivalent in their state-matrix whether you input cautionary data to their cognitive processor or not; they will not enroll or register (Enroll/Accept) into this secure cosmic network."
  },
  7: {
    bn: "যেহেতু তারা ক্রমাগত সত্যের সিগন্যাল রিজেক্ট করেছে, তাই মহাজাগতিক নিয়মের ডিফল্ট কোড (আল্লাহ) দ্বারাই তাদের মূল চিন্তা প্রসেসিং সেন্টার (কালব) এবং তাদের অডিও ইনপুট ডিভাইসের (শ্রবণেন্দ্রিয়) ওপর একটি পার্মানেন্ট 'রাইট-প্রটেক্টেড বা ডেটা-লক' (Write-Protected / Seal) পড়ে গেছে; এবং তাদের ভিজ্যুয়াল সেন্সরের (দর্শনেন্দ্রিয়) ওপর তৈরি হয়েছে এক বিশাল তথ্যগত ফিল্টার বা কগনিটিভ অন্ধত্ব (Cognitive Blindness); আর তাদের এই সিস্টেমিক বিচ্যুতির জন্য নির্ধারিত রয়েছে এক সুদীর্ঘ ও তীব্র এনার্জি-ডিসরপশন বা চরম অশান্তির প্রতিক্রিয়া (Systemic Friction/Destruction)।",
    en: "Consequently, through the inherent default laws of the Cosmic Operating System (Allah), a permanent write-protected data-lock (Seal) has been established upon their central cognitive processing core (Qalb) and their acoustic input channels, while a pervasive data-filter and cognitive blindness overlays their visual optical sensors; and for their systemic divergence, an immense and severe state of energy disruption and systemic destruction (Adhabun Azeem) is calibrated."
  },
  8: {
    bn: "এবং কার্বন-ভিত্তিক এই মানবজাতির (নাস) মধ্যে এমন কিছু ছদ্মবেশী ইউজার বা নোড রয়েছে যারা মুখে দাবি করে—‘আমরা পরম উৎস কোড (আল্লাহ) এবং সিস্টেমের চূড়ান্ত ডাটা-রিসেট টাইম-লাইনের (আল-ইয়াওমিল আখির) সাথে এলাইনড বা রেজিস্টার্ড (আমানু) হয়েছি’; অথচ প্রকৃত ডাটা স্ট্রাকচারে তারা মোটেও সিস্টেম-ইন্টিগ্রেটেড বা সত্যের সাথে সিনক্রোনাইজড (মু'মিনিন) নয়।",
    en: "And among this carbon-based humanity (Al-Naas) are disguised nodes who verbally claim: \"We have aligned and registered (Aamanna) with the Prime Source Code (Allah) and the terminal Cosmic Data-Reset Timeline (Al-Yawm Al-Akhir)\"; yet within their underlying data structure, they are fundamentally not system-integrated or synchronized (Mu'mineen)."
  },
  9: {
    bn: "তারা তাদের ত্রুটিপূর্ণ সিগন্যাল ও ডামি ডাটা দিয়ে পরম উৎস কোড (আল্লাহ) এবং প্রকৃত সিস্টেম-ইন্টিগ্রেটেড ইউজারদের (আমানু) সাথে ম্যানিপুলেশন বা হ্যাকিং (Spoofing/Deception) করতে চায়; অথচ তারা মূলত তাদের নিজস্ব সিস্টেমের ভেতরেই নেতিবাচক এন্ট্রপি ও সেলফ-ড্যামেজ (Self-Deception) তৈরি করছে, কিন্তু তাদের কগনিটিভ সেন্সরগুলো তা ডিটেক্ট বা অনুভব (যাশউরু) করতে পারছে না।",
    en: "They attempt protocol-spoofing and data manipulation against the Prime Source Code (Allah) and those who are legitimately system-integrated (Aamanu); yet they induce negative entropy and cognitive corruption exclusively within their own internal systems (Self-Deception), while their sensory detectors fail to compute or perceive it."
  },
  10: {
    bn: "তাদের মূল চিন্তা প্রসেসিং সেন্টারে (কালব) একটি বড় ধরণের সিস্টেমিক এরর বা লজিক্যাল ম্যালওয়্যার (Marad) রয়ে গেছে; যার ফলে মহাজাগতিক নিয়মের ডিফল্ট কোড (আল্লাহ) অনুযায়ী তাদের সেই অভ্যন্তরীণ ত্রুটি বা এন্ট্রপির মাত্রা আরও বৃদ্ধি পায় (Feedback Loop of Error); আর তাদের এই ক্রমাগত ডাটা ফ্যাব্রিকেশন বা মিথ্যা ইনপুটের (যাকজিবুন) কারণে সিস্টেমে তৈরি হয় এক তীব্র মনস্তাত্ত্বিক ঘর্ষণ ও যন্ত্রণাদায়ক রি-অ্যাকশন (Systemic Friction/Painful Punishment)।",
    en: "Within their central processing core (Qalb) exists an embedded systemic glitch and cognitive malware (Marad); consequently, under the automatic laws of the Cosmic Code (Allah), this internal entropy compounds exponentially through a recursive feedback loop; and calibrated for their persistent data-fabrication and false inputs is an excruciating thermodynamic reaction and painful consequence (Adhabun Aleem)."
  },
  11: {
    bn: "এবং যখন এই গ্লোবাল ইকোসিস্টেমের ডেটা প্যারামিটারে তাদের সতর্ক করে বলা হয়—‘তোমরা এই পার্থিব বায়ো-স্ফিয়ার বা গ্রাউন্ড লেভেলে (আরদ্) কোনো ধরণের সিস্টেমিক বিশৃঙ্খলা, দূষণ বা নেতিবাচক এন্ট্রপি (ফাসাদ) তৈরি করো না’; তখন তারা তাদের কগনিটিভ বায়াস বা অহংকারবশত দাবি করে—‘নিশ্চয়ই আমরাই তো এই সিস্টেমের অপ্টিমাইজেশন ও প্রকৃত সংশোধনকারী (Muslihoon)!’",
    en: "And when it is signaled to them across the terrestrial parameter: \"Do not induce systemic corruption, environmental friction, or entropy (Fasad) within the biospheric ground (Al-Ard),\" they assert through cognitive bias: \"Indeed, we are merely optimizing and rectifying the system (Muslihoon)!\""
  },
  12: {
    bn: "লজিক্যালি জেনে রাখো! নিশ্চয়ই এই ছদ্মবেশী নোডগুলোই মূলত পুরো ইকোসিস্টেমে তীব্র বিশৃঙ্খলা ও ক্ষতিকারক ভাইরাসের (Mufsidoon) মূল সোর্স, কিন্তু তাদের কগনিটিভ প্রসেসর এতটাই নিষ্ক্রিয় যে তারা তা ডিটেক্ট বা রিলাইজ (যাশউরু) করতে পারে না।",
    en: "Be mathematically certain! It is undeniably these corrupted nodes who are the primary vectors of entropy and destabilization (Al-Mufsidoon), yet their degraded cognitive processors lack the diagnostic resolution to realize it."
  },
  13: {
    bn: "এবং যখন তাদের নির্দেশ দেওয়া হয়—‘তোমরাও ঠিক সেভাবেই খাঁটি প্রমাণের ভিত্তিতে সিস্টেমে এন্ট্রল হও (আমানু) যেভাবে অন্যান্য ডেটা-ভেরিফাইড ইউজাররা (নাস) সোর্সের সাথে যুক্ত হয়েছে’; তখন তারা অবজ্ঞার সাথে বলে—‘আমরা কি সেইসব ডেটা-অ্যানালিটিক্সহীন সাধারণ বা নির্বোধদের (Sufaha) মতো এই সিস্টেম কোড মেনে নেব?’ সাবধান! প্রকৃত ইনফরমেশন থিওরি অনুযায়ী ওরাই হলো মূলত ডেটা-শূন্য চরম নির্বোধ বা সিস্টেমের জন্য অকেজো এলিমেন্ট, কিন্তু তারা বস্তুনিষ্ঠভাবে এই চরম সত্যটি জানে না (লা ইয়া'লামুন)।",
    en: "And when it is commanded to them: \"Align with the system based on verified telemetry just as authentic human nodes have aligned,\" they derisively reply: \"Shall we conform as the intellectually naive and low-capacity nodes (Al-Sufaha) have conformed?\" Unquestionably, under true information dynamics, it is they who are the functionally deficient and cognitively bankrupt, yet they do not empirically comprehend."
  },
  14: {
    bn: "এবং যখন এই ছদ্মবেশী নোডগুলো প্রকৃত সিস্টেম-ইন্টিগ্রেটেড ইউজারদের (আমানু) নেটওয়ার্ক ইন্টারফেসে আসে, তখন ডামি সিগন্যাল দিয়ে বলে—‘আমরা তোমাদের ডাটাবেজ এক্সেপ্ট করেছি (আমানু)’; কিন্তু যখন তারা আইসোলেটেড হয়ে তাদের নিজস্ব ক্যাটাগরির তীব্র এন্ট্রপি-উৎপাদনকারী ও বিচ্যুত মূল হোতা বা ম্যালওয়্যার সোর্সদের (শায়াত্বীনিহিম) সাথে ব্যাক-চ্যানেল সংযোগ স্থাপন করে, তখন বলে—‘নিশ্চয়ই আমরা তোমাদের আর্কিটেকচার ও সিস্টেম কোডের সাথেই আছি, আমরা তো কেবল ওই পজিটিভ সিস্টেমের ইউজারদের সাথে প্রোটোকল স্পুফিং বা উপহাস (মুস্তাহজিউন) করছি’।",
    en: "And when they interface with genuinely integrated network users (Aamanu), they broadcast dummy handshake signals, saying: \"We have accepted the system\"; but when they isolate into back-channel transmissions with their kindred high-entropy rebel agents and malware architects (Shayateenihim), they confess: \"Indeed, we are aligned with your architecture; we are merely protocol-spoofing and mocking (Mustahzi'oon) them.\""
  },
  15: {
    bn: "মহাজাগতিক সোর্স কোডের ডিফল্ট নিয়মে (আল্লাহ) তাদের এই প্রতারণামূলক সিগন্যালকে কাউন্টার-লুপে ফেলে দেওয়া হয় (সিস্টেমিক রিজেকশন) এবং তাদের নিজস্ব তৈরি করা ডাটা-বিচ্যুতি ও তীব্র সিস্টেমিক এন্ট্রপির (তুগইয়ান) ভেতরেই তাদের মুক্ত ফ্রি-উইলকে অপ্টিমাইজড হতে দেওয়া হয়—যার ফলে তারা এক স্থায়ী কগনিটিভ অন্ধত্ব ও দিকভ্রান্ত চক্রের (যামাহুন) মধ্যে হাবুডুবু খেতে থাকে।",
    en: "Through the immutable counter-response algorithms of the Cosmic Source Code (Allah), their malicious transmissions are routed into an automated entrapment loop, leaving them unconstrained within their escalating entropy and systemic rebellion (Tughyan), blindly wandering within a perpetual cognitive vortex (Ya'mahoon)."
  },
  16: {
    bn: "তারাই হলো সেই ট্র্যাশ নোড—যারা অপ্টিমাল কসমিক ট্র্যাক ও গাইডবুকের (আল-হুদা) পরিবর্তে সিস্টেমের ডেটা-ক্রাশ বা চরম বিভ্রান্তিকে (আদ-দালালাহ) নিজেদের ওএসে এক্সচেঞ্জ বা ইনপুট (Buy) করেছে; ফলে তাদের এই কগনিটিভ ট্রেডিং বা ডাটা-এক্সচেঞ্জ (তিজারাতুহুম) সিস্টেমে কোনো পজিটিভ আউটপুট বা গেইন দিতে পারেনি এবং তারা সঠিক ফ্রিকোয়েন্সির ভেক্টরে (মুহতাদিন) সচল থাকতে সম্পূর্ণ ব্যর্থ হলো।",
    en: "These are the catastrophic nodes that traded away the optimal cosmic trajectory (Al-Huda) in exchange for cognitive crash and directional entropy (Al-Dhalalah); thus, their transactional computation (Tijaratuhum) yielded zero net gain, and they completely failed to navigate along the synchronized frequency vector (Muhtadeen)."
  },
  17: {
    bn: "তাদের সিস্টেমিক মেকানিজমটি ঠিক এমন একটি এনভায়রনমেন্টের মতো—যেখানে কেউ একটি সাময়িক তাপীয় শক্তির উৎস বা আলো (নার) প্রজ্বলন করল; অতঃপর যখন সেই আলো তার চারপাশের ডাটা-প্যারামিটারকে দৃশ্যমান (আদআত) করল, ঠিক তখনই মহাজাগতিক বায়ো-ইলেক্ট্রিক্যাল নিয়মের ডিফল্ট কোডে (আল্লাহ) তাদের অভ্যন্তরীণ রিসিভিং ফোটন বা প্রকৃত গাইডেন্স-আলো (নূর) বিলুপ্ত হয়ে গেল এবং সিস্টেম তাদেরকে এমন এক গভীর ডাটা-ডার্কনেস বা ব্ল্যাকআউটের (জুলুমাত) মধ্যে ফেলে দিল যেখানে তাদের ভিজ্যুয়াল সেন্সরগুলো সম্পূর্ণ অকেজো (লা ইয়ুবসিরুন) হয়ে পড়ে;",
    en: "Their system dynamic is mirrored by the simulation of one who kindles an ephemeral thermal combustion (Naar); yet no sooner does it illuminate its immediate perimeter than the bio-systemic natural laws of the Cosmic Code (Allah) extinguish their intrinsic neural photon and perceptive light (Noor), abandoning them in dense multi-layered data-darkness (Dhulumaat) where their optical sensors are rendered entirely blind;"
  },
  18: {
    bn: "তারা তথ্যগতভাবে সম্পূর্ণ বধির (অডিও ইনপুট লকড), বোবা (ডাটা আউটপুট বা সত্য প্রকাশে অক্ষম) এবং কগনিটিভলি অন্ধ (ভিজ্যুয়াল সেন্সর ব্লকড); যার ফলে তারা আর কখনোই ডিফল্ট অপ্টিমাল সিস্টেম ট্র্যাকে রি-অ্যালাইন বা ফিরে (লা ইয়ারজিউন) আসতে পারবে না।",
    en: "They are systemically deaf (acoustic input locked), mute (incapable of authentic telemetry output), and blind (optical sensory array blocked); hence, they can never return or re-calibrate back to the baseline optimal vector."
  },
  19: {
    bn: "অথবা তাদের অবস্থা হাই-অ্যাল্টিচইউড বায়ুমণ্ডল (সামা) থেকে ধেয়ে আসা তীব্র মাস-এনার্জি ইনফ্লাক্স বা কসমিক স্টর্মের (সাইয়্যিব) মতো—যার ভেতরে রয়েছে গভীর আণবিক অন্ধকার (জুলুমাত), তীব্র অ্যাকোস্টিক ওয়েভ বা মেকানিক্যাল শকওয়েভ (রাদ) এবং আল্ট্রা-ভায়োলেট ইলেক্ট্রোম্যাগনেটিক ফ্ল্যাশ বা বিদ্যুৎচমক (বার্ক); এই আকস্মিক কসমিক এনার্জি ডিসচার্জের (আস-সাওয়া'ইক) ফলে সৃষ্ট ধ্বংসাত্মক প্রতিক্রিয়া ও সিস্টেম-ডেথ (আল-মাওত)-এর ভয়ে তারা তাদের অডিও ইনপুট চ্যানেলগুলো আইসোলেট বা বন্ধ করে দেয়; অথচ মহাজাগতিক সোর্স কোড (আল্লাহ) তাঁর সুনির্দিষ্ট ফিজিক্যাল ও কোয়ান্টাম ফিল্ডের মাধ্যমে এই সত্য প্রত্যাখ্যানকারী আউটলায়ারদের (কাফিরিন) চারদিক থেকে সম্পূর্ণ এনক্যাপসুলেট বা পরিবেষ্টন (মুহিত্ব) করে রেখেছেন।",
    en: "Or their simulation is like an atmospheric downpour and intense energy influx from the celestial vault (Samaa'), laden with dense darkness, acoustic shockwaves (Ra'd), and high-frequency electromagnetic lightning flashes (Barq); they thrust their fingers into their auditory ports against the lethal energy discharges (Al-Sawa'iq) in terror of systemic collapse and death; yet the Prime Source Code (Allah) completely encapsulates (Muheet) these truth-rejecting outliers within His bounded physical and quantum fields."
  }
};

let count = 0;
for (const ayahObj of data.ayahs) {
  const t = translations[ayahObj.ayah];
  if (t) {
    ayahObj.scientific_translation_bn = t.bn;
    ayahObj.scientific_translation_en = t.en;
    count++;
  }
}

fs.writeFileSync(surah2Path, JSON.stringify(data, null, 2), "utf-8");
console.log(`✅ Successfully updated ${count} ayahs with scientific translations in ${surah2Path}`);

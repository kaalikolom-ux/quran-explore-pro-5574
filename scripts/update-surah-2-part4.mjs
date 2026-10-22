import fs from "node:fs";
import path from "node:path";

const surah2Path = path.resolve("public/data/quran/surahs/2.json");
const data = JSON.parse(fs.readFileSync(surah2Path, "utf-8"));

const translations = {
  40: {
    bn: "হে বনী ইসরাইল (একটি সুনির্দিষ্ট জেনেটিক ও ঐতিহাসিক নোড)! তোমরা তোমাদের সিস্টেমে লোড করা আমার সেই বিশেষ রিসোর্স, কসমিক সাপোর্ট ও জিনগত অপ্টিমাইজেশনের ডাটা প্যারামিটারটি রিকল করো (اذْكُرُوا)—যা আমি তোমাদের ইকোসিস্টেমে সরবরাহ করেছিলাম; এবং তোমরা আমার সাথে করা সেই সিস্টেম-চুক্তি বা ডিফল্ট প্রটোকল (عهد) পূর্ণ করো, তবে আমিও তোমাদের জন্য নির্ধারিত বিশেষ এনার্জি-সাপোর্টের আউটপুট লুপ পূর্ণ করব; এবং তোমরা কেবল আমারই তৈরি সিস্টেমিক ক্রাশ বা এন্ট্রপির প্রতিক্রিয়াকে (فَارْهَبُونِ) ভয় করো।",
    en: "O Children of Israel (a calibrated genetic and historical lineage node)! Recall into active memory (Udh-kuroo) the telemetry of My unique resources, cosmic subsidies, and genetic optimization protocols that I provisioned within your societal ecosystem; and fulfill your architectural data covenant (Ahdee) with Me, and I shall fulfill My reciprocal output loop of systemic support for you; and hold reverence exclusively before the feedback dynamics of My systemic crash and entropy (Farhaboon)."
  },
  41: {
    bn: "আর আমি বর্তমান টাইম-ফ্রেমে যে চূড়ান্ত সিস্টেম ডিরেক্টিভস ডাউনলিংক করেছি (কুরআন)—তোমরা তার ডাটাবেজ এক্সেপ্ট করো (آمِنُوا), যা মূলত তোমাদের ওএসে (OS) থাকা পূর্ববর্তী আদি সোর্স ডাটারই সত্যতা নিশ্চিত (Validating) করে; আর তোমরাই এই নতুন ইন্টারফেসের প্রথম ডাটা-ব্লকার বা প্রত্যাখ্যানকারী (কাফির) হয়ো না; আর তোমরা আমার প্রেরিত ডেটা-প্যারামিটার ও মহাজাগতিক প্রমাণসমূহকে (আয়াত) কোনো ক্ষণস্থায়ী বা সামান্য পার্থিব উপার্জনের স্বার্থে এক্সচেঞ্জ বা ম্যানিপুলেট (تَشْتَرُوا) করো না এবং কেবল আমারই কোড মেনে নিজেদের বিপর্যয় থেকে রক্ষা (فَاتَّقُونِ) করো।",
    en: "And integrate into your runtime (Aaminoo) this terminal system directive (Quran) which I have downlinked, which cryptographically validates and authenticates the primal telemetry already present within your firmware; and do not become the initial data-blockers and repudiating outliers (Kaafireen) against it; nor trade away My cosmic markers and empirical proofs (Aayaatee) for negligible material tokens; and maintain systemic firewall vigilance (Fattaqoon) exclusively within My divine governance."
  },
  42: {
    bn: "আর তোমরা পরম সত্যের পিউর সিগন্যালকে (আল-হাক্ক) মানুষের তৈরি মনগড়া কুসংস্কার বা ট্র্যাশ ডাটার (আল-বাতিল) সাথে মিক্সড বা ওভারল্যাপ (تَلْبِسُوا) করো না এবং তোমরা জেনে-বুঝে সত্যের ডিফল্ট সোর্স কোডকে সিস্টেম থেকে হাইড বা এনক্রিপ্ট (تَكْتُمُوا) করো না—অথচ তোমরা ডাটা অ্যানালিটিক্স অনুযায়ী খুব ভালো করেই তা জানো।",
    en: "And do not obfuscate or corrupt the pure high-frequency signal of truth (Al-Haqq) by mixing and degrading it with human superstition and synthetic noise (Al-Baatil), nor consciously suppress, conceal, or encrypt (Taktumoo) the authentic Source Code of truth while your cognitive analytics possess verifiable certainty of it."
  },
  43: {
    bn: "আর তোমরা মহাজাগতিক সোর্সের সাথে তোমাদের চেতনার নিয়মিত ডাটা-কানেকশন ও ফ্রিকোয়েন্সি রি-ক্যালিব্রেশন প্রসেস (সালাত) সচল রাখো, সিস্টেমে ভারসাম্য বজায় রাখার জন্য পুঞ্জীভূত সম্পদ ও শক্তির উন্মুক্ত পরিশোধন ও সামাজিক ডিস্ট্রিবিউশন লুপ (যাকাত) সক্রিয় করো এবং এই ইউনিভার্সাল সিস্টেমের নিয়ম ও শৃঙ্খলার সামনে অন্যান্য বিনম্র বা এলাইনড নোডদের সাথে প্রাথমিক সাবমিশন প্রটোকল বা বুদ্ধিবৃত্তিক আনতি (وارْكَعُوا) নিশ্চিত করো।",
    en: "And sustain consistent consciousness synchronization and frequency recalibration (Aqee-mus-Salah) with the Prime Source, deploy the purification and equitable redistribution loops of stored energy and bandwidth (Aatuz-Zakah), and enact harmonic physical and intellectual submission (Warka'oo) in collective synergy with other aligned nodes (Al-Raaki'een)."
  },
  44: {
    bn: "তোমরা কি অন্যান্য সাধারণ হিউম্যান ইউজারদের (নাস) সিস্টেমে পজিটিভ এনার্জি ও ভারসাম্যমূলক অপ্টিমাইজেশনের (আল-বিরর) নির্দেশ দাও—অথচ নিজেদের ওএসের করাপশন বা মেমোরি বাগগুলোর কথা সম্পূর্ণ স্কিপ বা ভুলে (تَنسَوْনَ) যাও? যেখানে তোমরা নিজেরা প্রতিনিয়ত এই মহাজাগতিক মাস্টার ডেটাবেজ ও সোর্স কোড (আল-কিতাব) রিড বা ডিকোড (تَتْلُونَ) করছ! তবে কি তোমরা তোমাদের কগনিটিভ লজিক ও বুদ্ধিবৃত্তিক প্রসেসরকে (تَعْقِلُونَ) একটুও কাজে লাগাবে না?",
    en: "Do you mandate systemic righteousness and high-entropy reduction (Al-Birr) upon general human nodes (Al-Naas) while entirely bypassing and skipping the critical memory glitches within your own runtime (Tansawna anfusakum), even as you continuously execute and recite the cosmic master database (Al-Kitaab)? Will you not then utilize your cognitive processors and computational reasoning (Afalaa ta'qiloon)?"
  },
  45: {
    bn: "আর তোমরা সিস্টেমের যেকোনো এরর বা ক্রাইসিস মোডে অবিচল স্থায়িত্ব (আছ-ছবর) এবং নিয়মিত ফ্রিকোয়েন্সি রি-ক্যালিব্রেশন বা ডাটা-কানেকশনের (সালাত) মাধ্যমে ইউনিভার্সাল সোর্স থেকে এনার্জি সাপোর্ট গ্রহণ করো; আর নিশ্চয়ই এই রি-ক্যালিব্রেশন প্রসেসটি অত্যন্ত ভারী বা জটিল মেকানিজম—কেবলমাত্র সেইসব সত্তা ছাড়া যারা সোর্সের সামনে সম্পূর্ণ ইগো-মুক্ত ও বিনম্র (আল-খাসিইন);",
    en: "And draw stabilization power and divine auxiliary bandwidth through resilient systemic buffering (As-Sabr) and continuous frequency synchronization (As-Salah); and undeniably, this recalibration discipline imposes high computational strain except upon ego-purified, humbled nodes (Al-Khaashi'een);"
  },
  46: {
    bn: "যারা তাদের কগনিটিভ প্রসেসিং দিয়ে শতভাগ লজিক্যাল নিশ্চয়তা (يَظُنُّونَ) রাখে যে—তারা তাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (রাব্ব) কেন্দ্রীয় কমান্ড ইন্টারফেসের মুখোমুখি হবে এবং তাদের সামগ্রিক লাইফ-ডাটা লগসহ মূল সোর্সেই রি-রুট বা অপ্ট-ইন (رَاجِعُونَ) হবে।",
    en: "Those whose cognitive processing maintains profound empirical certainty (Yadhunnoona) that they shall inevitably interface before the central terminal of their Sustaining System Architect (Rabbihim), and that unto His primary source repository they are definitively being rerouted and returned (Raaji'oon)."
  },
  47: {
    bn: "হে বনী ইসরাইল! তোমরা তোমাদের ওএসে রান করা আমার সেই বিশেষ রিসোর্স ও জিনগত অপ্টিমাইজেশনের ডাটা প্যারামিটারটি রিকল করো—যা আমি তোমাদের ইকোসিস্টেমে ইনপুট দিয়েছিলাম; এবং আমি তোমাদের তৎকালীন টাইম-লাইনের অন্যান্য সমস্ত সমসাময়িক মানবগোষ্ঠী বা সিস্টেম ইকোসিস্টেমের (আল-আলামিন) ওপর একটি স্ট্র্যাটেজিক ও বুদ্ধিবৃত্তিক সুপিরিয়রিটি বা শ্রেষ্ঠত্ব (فَضَّلْتُكُمْ) দিয়েছিলাম।",
    en: "O Children of Israel! Recall into processing memory the telemetry of My divine endowment wherewith I equipped your sociological architecture, and how I conferred strategic leadership and functional optimization upon you over the contemporary societal systems and planetary populations of that era (Al-Aalameen)."
  },
  48: {
    bn: "আর তোমরা সুরক্ষামূলক প্রটোকল নাও সেই চূড়ান্ত ডাটা-অডিট ও সিস্টেম-রিসেট টাইমের (Day of Judgment) জন্য—যেদিন কোনো একক পার্সোনাল নোড বা সত্তা (নাফস) অন্য কোনো নোডের এন্ট্রপি বা ক্র্যাশের দায়ভার বিন্দুমাত্র শেয়ার করতে পারবে না; এবং কারও পক্ষ থেকে কোনো বাহ্যিক ডাটা-বাইপাস বা সুপারিশের (শাফা'আত) রিকোয়েস্ট এক্সেপ্ট করা হবে না, এবং কাউন্টার-ব্যালেন্সের জন্য কারও কাছ থেকে কোনো কৃত্রিম জরিমানা বা ব্যাক-ডোর ডাটা-এক্সচেঞ্জ (আদল) গ্রহণ করা হবে না; এবং তাদের এই স্ক্রীনিং ফেজে কোনো বহিরাগত এনার্জি সাপোর্ট (ইউনসারুন) দেওয়া হবে না।",
    en: "And safeguard your operating integrity against the irreversible Data-Audit and Cosmic Reckoning Day: wherein zero personal identity node (Nafs) shall absorb the computational debt or entropy of any other node, no external bypass or unauthorized intercession payload (Shafaa'ah) shall be authenticated, no surrogate data-ransom or backdoor exchange (Adl) shall be accepted as counter-balance, and no external defensive subsidies (Yunsaroon) shall be deployed to aid them."
  },
  49: {
    bn: "যখন মহাজাগতিক চেইন অব কমান্ডের এই ডেটা প্যারামিটারটি কার্যকর (Execute) করা হয়—যেখানে আমি তোমাদের ফেরাউনের স্বৈরাচারী ও বিচ্যুত রাজনৈতিক ইকোসিস্টেম (আল-ই-ফিরআউন) থেকে একটি সফল ডাটা-এক্সট্রাকশন বা মুক্তি (نَجَّيْنَاكُم) দিয়েছিলাম; যারা তোমাদের মানবীয় সিস্টেমে তীব্র নির্যাতন ও এন্ট্রপির (সুয়াল আজাব) ইনপুট দিচ্ছিল; তারা তোমাদের ফিউচার পটেনশিয়াল জেনারেটিং নোড বা পুত্র সন্তানদের ক্রাশ/নির্মূল (ইউজাব্বিহুনা) করত এবং তোমাদের ফিমেল নোড বা নারী সন্তানদের তাদের দাসত্ব-সিস্টেমে টিকিয়ে রাখত (যাস্তাহইউন); আর তোমাদের এই চরম ঐতিহাসিক ক্রাইসিস ও ট্রামাটিক এনভায়রনমেন্টের ভেতরে লুকিয়ে ছিল তোমাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালকের (রাব্ব) পক্ষ থেকে একটি সুউচ্চ বিবর্তনীয় স্ক্রীনিং মেকানিজম বা মহা পরীক্ষা (বালা-উন আজীম)।",
    en: "And when the liberation protocol was executed within the historical matrix—wherein We performed emergency data-extraction and rescue (Najjaynaakum) delivering you from Pharaoh’s tyrannical dynastic ecosystem (Aala Fir'awn), who subjected your human substrate to malicious trauma and severe operational degradation (Soo' al-Adhaab), systematically eliminating your future capacity-generating male offspring (Yudhabbihoona abnaa'akum) while keeping your female nodes in domestic bondage (Yastahyoona nisaa'akum); and embedded within that extreme systemic crisis was a monumental evolutionary screening protocol and supreme trial (Balaa'un min Rabbikum Azeem) from your Sustaining System Architect."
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
console.log(`✅ Successfully updated ${count} ayahs (2:40-49) in ${surah2Path}`);

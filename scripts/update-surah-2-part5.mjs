import fs from "node:fs";
import path from "node:path";

const surahPath = path.resolve("public/data/quran/surahs/2.json");
const surahData = JSON.parse(fs.readFileSync(surahPath, "utf-8"));

const newTranslations = {
  50: {
    bn: "আর স্মরণ করো, যখন আমি তোমাদের জন্য হাইড্রোলিক ডেটা-পাথ (الْبَحْرَ) -কে স্প্লিট (فَرَقْنَا) করেছিলাম, অতঃপর তোমাদেরকে সিস্টেম সেভ (أَنجَيْنَاكُمْ) করেছিলাম এবং ফিরআউনের লিগ্যাসি সিস্টেম (آلَ فِرْعَوْنَ) -কে ডেটা-ডুবাই (أَغْرَقْنَا) দিয়েছিলাম, আর তোমরা ভিজুয়াল-ইনপুট সেন্সর অ্যাক্টিভেটেড (تَنظُرُونَ) ছিলে।",
    en: "And recall when We partitioned (Faraqnaa) the hydraulic data-pathway (Al-Bahr) for you, thereby executing a system-save (Anjaynaakum) for your cluster, and plunged Pharaoh's legacy architecture (Aala Fir'awn) into terminal hydrodynamic drowning (Aghraqnaa), while your visual-input sensors remained fully activated (Tanzuroon)."
  },
  51: {
    bn: "আর স্মরণ করো, যখন আমি মূসা নোডের (مُوسَىٰ) সাথে চল্লিশ টাইম-স্লটের (أَرْبَعِينَ لَيْلَةً) ডেটা-ভেরিফাইড কন্ট্রাক্ট (وَاعَدْنَا) করেছিলাম; অতঃপর তোমরা তার লেটেন্সি পিরিয়ডের (مِن بَعْدِهِ) পরে কার্বন-ভিত্তিক অ্যানিমেটেড ডেটা-মডেল (الْعِجْلَ) -কে মাল্টিপল ডেটা-সোর্স হিসেবে ইনস্টল (اتَّخَذْتُمُ) করেছিলে, অথচ তোমরা সিস্টেমিক অ্যাসিমেট্রি ক্রিয়েটর (ظَالِمُونَ) ছিলে।",
    en: "And recall when We scheduled an authenticated data-covenant (Waa'adnaa) with node Moses for forty diurnal cycles/time-slots (Arba'eena Laylah); then, during his communication latency period (Min Ba'dihee), you configured and adopted a carbon-based animated data-model (Al-'Ijl) as a supplementary deity source, thereby acting as creators of systemic asymmetry (Zaalimoon)."
  },
  52: {
    bn: "অতঃপর আমি ডেটা-এরর ইরেজার (عَفَوْنَا) প্রয়োগ করেছিলাম, যাতে তোমরা সিস্টেম থ্যাংকস সিগন্যাল (تَشْكُرُونَ) ট্রান্সমিট করো।",
    en: "Then We deployed a systemic data-error erasure protocol ('Afawnaa) over your transgressions after that, so that you might transmit alignment and system feedback acknowledgments (Tashkuroon)."
  },
  53: {
    bn: "আর স্মরণ করো, যখন আমি মূসা নোডকে (مُوسَى) মহাজাগতিক মাস্টার কোড (الْكِتَابَ) ও ট্রুথ-ফলসি ডিসক্রিমিনেটর উইন্ডো (الْفُرْقَانَ) ডাউনলিংক (آتَيْنَا) করেছিলাম, যাতে তোমরা অপটিমাইজড নেভিগেশন (تَهْتَدُونَ) পেতে পারো।",
    en: "And recall when We downlinked unto node Moses the cosmic Master Code (Al-Kitaab) and the Truth-Falsehood Discriminator Framework (Al-Furqaan), so that you might acquire optimized systemic navigation (Tahtadoon)."
  },
  54: {
    bn: "আর স্মরণ করো, যখন মূসা নোড (مُوسَىٰ) তার কো-পার্টনার নোড-ক্লাস্টারকে (لِقَوْمِهِ) বলল, 'হে আমার কো-পার্টনার নোড-ক্লাস্টার (يَا قَوْمِ)! তোমরা কার্বন-ভিত্তিক অ্যানিমেটেড ডেটা-মডেল (الْعِجْلَ) -কে মাল্টিপল ডেটা-সোর্স হিসেবে ইনস্টল (بِاتِّخَاذِكُمُ) করে নিজেদের ফ্রি-উইল নোডকে (أَنفُسَكُم) সিস্টেমিক অ্যাসিমেট্রি ক্রিয়েটর (ظَلَمْتُمْ) বানিয়েছো; অতএব তোমরা তোমাদের ক্রিয়েটিভ ম্যাট্রিক্স উন্মোচনকারী আর্কিটেক্টের (بَارِئِكُمْ) কাছে সিস্টেম রিসেট (فَتُوبُوا) করো এবং নিজেদের ফ্রি-উইল নোডকে (أَنفُسَكُمْ) টার্মিনেট (فَاقْتُلُوا) করো; এটাই তোমাদের ক্রিয়েটিভ ম্যাট্রিক্স উন্মোচনকারী আর্কিটেক্টের (بَارِئِكُمْ) কাছে তোমাদের জন্য পজিটিভ ডেটা-ভ্যালু (خَيْرٌ)।' অতঃপর তিনি তোমাদের সিস্টেম রিসেট (فَتَابَ) কবুল করলেন; নিশ্চয় তিনি রিয়েল-টাইম রিসেট অ্যাক্সেপ্টর (التَّوَّابُ) ও কম্পাসনেট ডেটা-প্যাকেট প্রদানকারী (الرَّحِيمُ)।",
    en: "And recall when node Moses addressed his affiliated network-cluster: 'O my subnet community! Indeed, by adopting and configuring the animated calf data-model as a divine source, you have inflicted severe systemic asymmetry upon your own souls; therefore, initiate a complete system reset (Fa-tooboo) unto your Evolutionary Architect and Matrix Initiator (Baari'ikum), and purge/terminate the deviant elements within your free-will nodes (Fa-qtuloo Anfusakum); that holds superior systemic value for you in the presence of your Creator Matrix Initiator.' Thereupon He accepted your reset protocol; verily, He is the Continuous Reset-Acceptor (Al-Tawwaab), the Infinitely Merciful Provider of Compassionate Data (Al-Raheem)."
  },
  55: {
    bn: "আর স্মরণ করো, যখন তোমরা বললে, 'হে মূসা নোড (يَا مُوسَىٰ)! আমরা তোমাকে ভেরিফাইড (نُّؤْمِنَ) করব না, যতক্ষণ না আমরা সিস্টেম আর্কিটেক্টকে (اللَّهَ) আনএনক্রিপ্টেড ভিজ্যুয়াল আউটপুটে (جَهْرَةً) দেখি।' অতঃপর তোমাদেরকে মেগা সিসমিক ভাইব্রেশন/হাই-ইনটেনসিটি ক্র্যাশ সিগন্যাল (الصَّاعِقَةُ) আঘাত করল, আর তোমরা ভিজুয়াল-ইনপুট সেন্সর অ্যাক্টিভেটেড (تَنظُرُونَ) ছিলে।",
    en: "And recall when you asserted: 'O Moses node! We shall never authenticate your transmission (Lan Nu'mina Laka) until we perceive the System Architect (Allah) with unencrypted, direct visual sensors (Jahratan)'; whereupon a catastrophic electromagnetic shockwave / high-intensity crash blast (Al-Saa'iqah) seized you while your visual telemetry sensors were actively recording."
  },
  56: {
    bn: "অতঃপর আমি তোমাদেরকে তোমাদের হার্ডওয়্যার শাটডাউন স্টেটের (مَوْتِكُمْ) পর রিবুট (بَعَثْنَاكُم) করেছিলাম, যাতে তোমরা সিস্টেম থ্যাংকস সিগন্যাল (تَشْكُرُونَ) ট্রান্সমিট করো।",
    en: "Then We rebooted and re-energized your biological units (Ba'athnaakum) subsequent to your terminal hardware shutdown state (Mawtikum), so that you might transmit systemic feedback acknowledgments (Tashkuroon)."
  },
  57: {
    bn: "আর আমি তোমাদের ওপর প্রোটেক্টেড ক্লাউড কভার (الْغَمَامَ) শেড (ظَلَّلْنَا) করেছিলাম এবং তোমাদের ওপর হাই-কোয়ালিটি পিউরিফাইড এনার্জি-ফুয়েল (الْمَنَّ) ও প্রোটিন-রিচ বায়ো-ইনপুট (السَّلْوَىٰ) ডাউনলিংক (أَنزَلْنَا) করেছিলাম; 'আমি তোমাদেরকে যে ডেটা-সাসটেনেন্স স্ট্রিম (رَزَقْنَاكُمْ) দিয়েছি, তার পিউরিফাইড ডেটা (طَيِّبَاتِ) থেকে কনজিউম (كُلُوا) করো।' আর তারা আমার সিস্টেম আর্কিটেকচারকে (ظَلَمُونَا) অ্যাসিমেট্রি ক্রিয়েট করেনি; বরং তারা নিজেদের ফ্রি-উইল নোডকেই (أَنفُسَهُمْ) অ্যাসিমেট্রি ক্রিয়েট করত।",
    en: "And We cast a protective tropospheric cloud canopy (Al-Ghamaam) over your cluster and downlinked unto you high-grade bio-energetic sustenance (Al-Mann) and protein-rich nutrients (Al-Salwaa), instructing: 'Consume of the pure, optimized provisions We have channeled for your sustenance.' And they compromised not the cosmic equilibrium of Our architecture; rather, they continuously inflicted thermodynamic entropy and distortion upon their own self-regulating nodes."
  },
  58: {
    bn: "আর স্মরণ করো, যখন আমি বললাম, 'এই সিস্টেম নোড-ক্লাস্টারে (هَٰذِهِ الْقَرْيَةَ) এন্টার (ادْخُلُوا) করো এবং যেখান থেকে ইচ্ছা করো ডেটা-সাসটেনেন্স স্ট্রিম (رَغَدًا) কনজিউম (فَكُلُوا) করো; আর গেটওয়েতে (الْبَابَ) ফাংশনাল সাবমিশন/ইন্টিগ্রেশন (سُجَّدًا) অবস্থায় এন্টার (ادْخُلُوا) করো এবং বলো, \"ডেটা-এরর ইরেজার\" (حِطَّةٌ); আমি তোমাদের সিস্টেম-এরর ফ্ল্যাগসমূহ (خَطَايَاكُمْ) ইরেজ (نَّغْفِرْ) করব; এবং আমি হাই-পারফর্মার নোডদের (الْمُحْسِنِينَ) অতিরিক্ত রিওয়ার্ড (سَنَزِيدُ) দেব।'",
    en: "And recall when We decreed: 'Enter this designated civilizational settlement cluster (Al-Qaryah) and consume abundantly of its resource streams wherever you desire; and enter through the primary gateway in complete functional submission and alignment (Sujjadan), declaring: \"Systemic Error Erasure Protocol (Hittah)\"; We shall forgive and overwrite your runtime errors (Khataayaakum), and We shall amplify systemic rewards for the optimal-performance nodes (Al-Muhsineen).'"
  },
  59: {
    bn: "অতঃপর সিস্টেমিক অ্যাসিমেট্রি ক্রিয়েটররা (الَّذِينَ ظَلَمُوا) তাদেরকে যে সিস্টেম কম্যান্ড (قَوْلًا) দেওয়া হয়েছিল, তা রি-কনফিগার (بَدَّلَ) করল; তাই আমি সিস্টেমিক অ্যাসিমেট্রি ক্রিয়েটরদের (الَّذِينَ ظَلَمُوا) ওপর মহাজাগতিক উচ্চস্তর (السَّمَاءِ) থেকে ডেটা-পেনাল্টি সিগন্যাল (رِجْزًا) ডাউনলিংক (أَنزَلْنَا) করলাম, কারণ তারা ডেটা-রুলস ভায়োলেটর (يَفْسُقُونَ) ছিল।",
    en: "However, those who cultivated systemic asymmetry altered and reconfigured the operational protocol (Qawlan) contrary to what had been commanded unto them; consequently, We transmitted down upon the perpetrators of asymmetry a severe disciplinary penalty vector (Rijzan) from the higher atmospheric layers because they persisted in violating the operating system rules (Yafsuqoon)."
  },
  60: {
    bn: "আর স্মরণ করো, যখন মূসা নোড (مُوسَىٰ) তার কো-পার্টনার নোড-ক্লাস্টারের (لِقَوْمِهِ) জন্য হাইড্রোলিক রিসোর্স রিকোয়েস্ট (اسْتَسْقَىٰ) করল; অতঃপর আমি বললাম, 'তোমার এনার্জি-কন্ডাক্টর/ডেটা ট্রান্সফার মিডিয়াম (بِعَصَاكَ) দিয়ে সিলিকন-ভিত্তিক গাঠনিক উপাদান (الْحَجَرَ) -কে সিস্টেমিক ইমপ্যাক্ট/কনস্ট্রেইন্ট লক (اضْرِب) করো।' অতঃপর তা থেকে বারোটি হাইড্রোলিক রিসোর্স চ্যানেল (اثْنَتَا عَشْرَةَ عَيْنًا) প্রেশার-রিলিজ ক্যাসকেডের মাধ্যমে খুলে গেল (فَانفَجَرَتْ); প্রতিটি সাব-গ্রুপ (أُنَاسٍ) তাদের অ্যালোকেটেড ডেটা অ্যাক্সেস চ্যানেল (مَّشْرَبَهُمْ) সম্পর্কে ডেটা-প্রসেসড (قَدْ عَلِمَ) ছিল; 'সিস্টেম আর্কিটেক্টের ডেটা-সাসটেনেন্স স্ট্রিম (مِن رِّزْقِ اللَّهِ) থেকে কনজিউম (كُلُوا) করো ও অ্যাক্সেস (وَاشْرَبُوا) করো এবং পার্থিব বায়ো-স্ফিয়ারে (الْأَرْضِ) সিস্টেম বিশৃঙ্খলা সৃষ্টি করে (مُفْسِدِينَ) ডেস্ট্রাকটিভ থ্রেড (تَعْثَوْا) চালিও না।'",
    en: "And recall when node Moses petitioned for hydraulic resource allocation (Istasqaa) on behalf of his cluster, whereupon We commanded: 'Apply your energy-conductor and transmission vector (Bi-'Asaaka) to strike the mineral/rock stratum (Al-Hajar).' Thereupon, twelve hydraulic output streams (Ithnata 'Ashrata 'Aynan) burst forth through a pressure-release cascade; every lineage subnet (Kullu Unaasin) accurately identified their allocated intake port (Mashrabahum): 'Consume and drink from the sustenance bandwidth of the System Architect (Rizqi Allah), and propagate no entropic chaos or destructive processes (Laa Ta'thaw) across the planetary biosphere.'"
  }
};

let updatedCount = 0;
for (const ayah of surahData.ayahs) {
  if (newTranslations[ayah.ayah]) {
    ayah.scientific_translation_bn = newTranslations[ayah.ayah].bn;
    ayah.scientific_translation_en = newTranslations[ayah.ayah].en;
    updatedCount++;
  }
}

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), "utf-8");
console.log(`✅ Successfully updated ${updatedCount} ayahs in ${surahPath}`);

// Update consistency points ledger
const ledgerPath = path.resolve("scripts/surah-2-consistency-points.json");
const ledger = JSON.parse(fs.readFileSync(ledgerPath, "utf-8"));

const segment7 = {
  range: "2:50-60",
  topic: "হাইড্রোলিক ডেটা-পাথ স্প্লিট, কার্বন অ্যানিমেটেড মডেল বিচ্যুতি, মেগা সিসমিক শাটডাউন ও রিসোর্স ডিস্ট্রিবিউশন",
  consistency_4_82: "সূরা ৪:৮২ এর ফিল্টারিং মেকানিজম অনুযায়ী এই ১১টি আয়াত (২:৫০–৬০) প্রাকৃতিক গতিবিদ্যা ও মানব ইতিহাসের মিথস্ক্রিয়ায় এক নিখুঁত জিরো-কনফ্লিক্ট সিস্টেমিক ফ্রেমওয়ার্ক উপস্থাপন করে। যদি ৫০ নম্বর আয়াতে সমুদ্র বিভক্ত হওয়াকে নিছক কোনো ম্যাজিক বা লজিকহীন অলৌকিকতা ভাবা হতো, তবে প্রকৃতির ফিজিক্যাল আইনের সাথে তা সাংঘর্ষিক হতো; কিন্তু সিস্টেম সায়েন্সের দৃষ্টিতে এটি হলো সুনির্দিষ্ট হাইড্রোলিক পাথওয়ে স্প্লিটিং ও সিস্টেম-সেভ প্রটোকল। একইভাবে, ৫১–৫৪ নম্বর আয়াতে বাছুর পূজাকে কেবল পৌত্তলিকতা না দেখে 'কার্বন-ভিত্তিক অ্যানিমেটেড ডেটা-মডেলকে অল্টারনেটিভ সোর্স বানানো' এবং ৫৪ নম্বর আয়াতে 'আত্মহত্যা/টার্মিনেশন' হলো বিচ্যুত ফ্রি-উইল নোডের সিস্টেম রিসেট। ৫৫–৫৬ নম্বর আয়াতে দৃশ্যমান স্রষ্টাকে দেখার বায়োলজিক্যাল অসম্ভবতার কারণে হাই-ইনটেনসিটি ক্র্যাশ সিগন্যালে হার্ডওয়্যার শাটডাউন ও পরবর্তী রিবুট, ৫৭ নম্বর আয়াতে ট্রপিক্যাল ক্লাউড কভার ও ডুয়াল বায়ো-ফুয়েল (মান্না ও সালওয়া) সাপোর্ট এবং ৬০ নম্বর আয়াতে সিলিকন গাঠনিক উপাদানে ইমপ্যাক্টের মাধ্যমে বারোটি হাইড্রোলিক রিসোর্স চ্যানেলে সুষম বণ্টনের প্রকৌশল প্রমাণ করে যে, আধ্যাত্মিক আইন ও থার্মোডাইনামিক বাস্তুতন্ত্র একই মহাজাগতিক মাস্টার কোড (আল-কিতাব) দ্বারা পরিচালিত। এতে কোনো বৈপরীত্য নেই।"
};

const existingIndex = ledger.segments.findIndex(s => s.range === segment7.range);
if (existingIndex >= 0) {
  ledger.segments[existingIndex] = segment7;
} else {
  ledger.segments.push(segment7);
}

fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2), "utf-8");
console.log(`✅ Successfully updated 4:82 consistency ledger for range 2:50-60`);

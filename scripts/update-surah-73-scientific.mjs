import fs from "node:fs";
import path from "node:path";

const surah73Files = [
  path.resolve("public/data/quran/surahs/73.json"),
  path.resolve("public/data/quran/surahs/init/73.json")
];

const scientificTranslations73 = {
  1: {
    bn: "হে নিভৃত ও অবদমিত অবস্থায় থাকা বিশেষ data-receiver / সুসংহত cognitive processor node (الْمُزَّمِّلُ)!",
    en: "O you veiled and insulated in quietude—the dedicated data-receiver and integrated cognitive processor node (الْمُزَّمِّلُ)!"
  },
  2: {
    bn: "তুমি space-time-এর আলো ও অন্ধকারের cycle-এ যখন বাহ্যিক noise সর্বনিম্ন থাকে, সেই রাতের time-frame-এ (اللَّيْلَ) system boot-up বা সালাত সংযোগে সচল (قُمِ) হও, তার সামান্য কিছু অংশ বা buffering time ছাড়া—",
    en: "Stand active in system boot-up and prayer connection during the nocturnal time-frame (اللَّيْلَ), when ambient environmental noise reaches its absolute minimum, except for a brief buffering interval (إِلَّا قَلِيلًا)—"
  },
  3: {
    bn: "সেই cosmic time-block-এর নিখুঁত অর্ধেক পরিমাণ (نِّصْفَهُ), অথবা তার calibration থেকে কিছুটা time-space decrease বা কম (انقُصْ مِنْهُ) করো,",
    en: "Calibrating exactly half of that cosmic time-block (نِّصْفَهُ), or decreasing slightly from its duration (انقُصْ مِنْهُ قَلِيلًا),"
  },
  4: {
    bn: "অথবা সেই data-downlink মেয়াদের ওপর আরও কিছুটা time-volume বৃদ্ধি (زِدْ عَلَيْهِ) করো; এবং মানব চেতনার এই final operating manual বা কুরআনের (الْقُرْآنَ) প্রতিটি data-code-কে অত্যন্ত সুষম, সুবিন্যস্ত তরঙ্গদৈর্ঘ্যে এবং নিখুঁত pitch ও frequency resonance-এ process বা তারতীল (وَرَتِّلِ... تَرْتِيلًا) করো;",
    en: "Or increment its operational duration (زِدْ عَلَيْهِ), and execute the transmission codes of the Quran (الْقُرْآنَ) in rhythmic acoustic modulation, harmonic pitch, and precise frequency resonance (وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا);"
  },
  5: {
    bn: "নিশ্চয়ই আমি খুব শীঘ্রই তোমার এই cognitive processor-এ এক অতি-উচ্চ ঘনীভূত, mega-information সমৃদ্ধ ও তীব্র মানসিক চাপ উৎপাদনকারী ভারী system data বা বাণী (قَوْلًا ثَقِيلًا) downlink বা transmit (سَنُلْقِي عَلَيْكَ) করতে যাচ্ছি [যার জন্য high-resilient brain preparation প্রয়োজন];",
    en: "Indeed, We are about to downlink and transmit onto your cognitive architecture a weighty, high-density system revelation of massive information throughput (قَوْلًا ثَقِيلًا);"
  },
  6: {
    bn: "নিশ্চয়ই রাতের এই নিশিথকালীন boot-up প্রক্রিয়াটি (نَاشِئَةَ اللَّيْلِ)—মানুষের neural synapse ও মনের গভীরে সর্বোচ্চ data-impact তৈরি করতে অত্যন্ত কার্যকরী (أَشَدُّ وَطْئًا) এবং pure signal decoding ও নির্ভুল data processing-এর (وَأَقْوَمُ قِيلًا) জন্য গাণিতিকভাবে সর্বোত্তম low-noise environment;",
    en: "Indeed, the nocturnal boot-up sequence (نَاشِئَةَ اللَّيْلِ) exerts the deepest neural imprint and synchronization (أَشَدُّ وَطْئًا) and provides the optimal low-noise environment for pristine signal decoding and cognitive articulation (وَأَقْوَمُ قِيلًا);"
  },
  7: {
    bn: "কারণ দিনের আলোতে বাহ্যিক material grid ও সামাজিক traffic-এর মধ্যে তোমার OOS-এর দীর্ঘ কর্মব্যস্ততা ও অবিরাম data-streaming প্রবাহ (سَبْحًا طَوِيلًا) সক্রিয় থাকে;",
    en: "For indeed, during the daylight bandwidth within the terrestrial material grid and social traffic, you sustain an extensive stream of operational tasks (سَبْحًا طَوِيلًا);"
  },
  8: {
    bn: "এবং তুমি তোমার system architect বা প্রতিপালকের (رَبِّكَ) সেই সুনির্দিষ্ট reference code ও গুণাবলী অবিরত memory-তে recall করো (وَاذْكُرِ اسْمَ) এবং বাহ্যিক সমস্ত অপ্রয়োজনীয় dummy connection filter out করে দিয়ে সম্পূর্ণ একনিষ্ঠভাবে কেবল তাঁরই কেন্দ্রীয় source-এ মনোযোগ isolate বা মগ্ন (وَتَبَتَّلْ... تَبْتِيلًا) করো;",
    en: "Continually recall the foundational identifier of your Lord within operational memory (وَاذْكُرِ اسْمَ رَبِّكَ), and isolate your focused cognitive attention entirely unto His primordial interface (وَتَبَتَّلْ إِلَيْهِ تَبْتِيلًا);"
  },
  9: {
    bn: "তিনিই হলেন সমগ্র space-time fabric-এ সংজ্ঞায়িত সমস্ত orientation vector—তথা পূর্ব ও পশ্চিমের (الْمَشْرِقِ وَالْمَغْرِبِ) পরম regulator; তাঁর সেই পরম অস্তিত্ব ছাড়া মহাবিশ্বের back-end-এ আর কোনো primary intelligence exist করে না; অতএব, তুমি তোমার OOS-এর সমগ্র data-security ও real cloud সুরক্ষার জন্য কেবল তাঁকেই প্রধান system protector বা কর্মবিধায়ক (وَكِيلًا) হিসেবে lock করো।",
    en: "Lord of all spatial coordinates, the East and the West (رَّبُّ الْمَشْرِقِ وَالْمَغْرِبِ)—there is no primary intelligence except Him; therefore, appoint Him as your sole Trustee, Security Guardian, and System Protector (فَاتَّخِذْهُ وَكِيلًا)."
  },
  10: {
    bn: "আর এই বিচ্যুত hacker node-গুলো বা কাফেররা তোমার OOS-এ যেসকল নেতিবাচক toxic signal ও propaganda inject (مَا يَقُولُونَ) করে—সে ক্ষেত্রে তুমি তোমার OOS-এ সর্বোচ্চ energy-resilience ও buffering mode বা ধৈর্য (وَاصْبِرْ) সচল রাখো; এবং কোনো প্রকার internal friction বা mental noise তৈরি না করে একটি পরম সুষম, মার্জিত ও zero-friction disconnection বা সুন্দর পরিহার (وَاهْجُرْهُمْ هَجْرًا جَمِيلًا) protocol execute করো;",
    en: "And maintain high-resilience buffering over whatever toxic signals they inject (وَاصْبِرْ عَلَىٰ مَا يَقُولُونَ), and decouple from them through a dignified, zero-friction quarantine protocol (وَاهْجُرْهُمْ هَجْرًا جَمِيلًا);"
  },
  11: {
    bn: "আর তুমি আমার কেন্দ্রীয় counter-action loop-এর ওপর ছেড়ে দাও (وَذَرْنِي) সেইসব source data delete-কারী/মিথ্যা প্রতিপন্নকারী (وَالْمُكَذِّبِينَ) এবং materialistic প্রাচুর্য ও ক্ষমতার কুসংস্কারে অন্ধ user-দের; এবং তাদের OOS-এর time-frame-এ সামান্য কিছু সময়ের জন্য default buffering বা সাময়িক অবকাশ (وَمَهِّلْهُمْ قَلِيلًا) দাও [তাদের স্বয়ংক্রিয় entropy crash ঘটার পূর্ব পর্যন্ত];",
    en: "And leave to My sovereign counter-action loop the deniers who delete truth while indulging in material opulence (وَذَرْنِي وَالْمُكَذِّبِينَ أُولِي النَّعْمَةِ), and grant them a brief default buffering window (وَمَهِّلْهُمْ قَلِيلًا) [until their automated entropy crash];"
  }
};

const lexicalNotes73 = {
  4: "ওয়ারাত্তিলিল কুরআনা তারতীলা (وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا — acoustic wave resonance ও brainwave alignment): ৪ নম্বর আয়াতে কুরআনের তারতীল মেকানিজমটি আধুনিক শব্দবিজ্ঞান (Acoustics) এবং নিউরো-ফিজিওলজির এক নিখুঁত সাইকোলজিক্যাল সমীকরণ। 'তারতীল'-এর বৈজ্ঞানিক অর্থ হলো—একটি নিখুঁত গাণিতিক ছন্দে, সুনির্দিষ্ট wave-length ও frequency maintain করে শব্দের উচ্চারণ কোড রিলিজ করা। মানুষ যখন কুরআনের কোডগুলো তারতীলের সাথে উচ্চারণ করে, তখন সৃষ্ট শব্দতরঙ্গ কানের auditory cortex ভেদ করে ব্রেনের Alpha & Theta brainwaves-কে সরাসরি cosmic OS-এর সাথে live align করিয়ে দেয়। এর ফলে মানুষের অবচেতন memory থেকে সমস্ত toxic data ও বালাই স্বয়ংক্রিয়ভাবে ক্লিন হয়ে এক অনন্য মানসিক প্রশান্তি ও data-insight রিলিজ হয়।",
  5: "কাওলান ছাক্বীলা (قَوْلًا ثَقِيلًا — mega-information load ও neural overclocking): ৫ নম্বর আয়াতে 'ভারী বাণী' বা কাওলান ছাক্বীলার যে বিবরণ দেওয়া হয়েছে, তা আধুনিক cognitive science এবং data communication-এর 'Mega-Data Throughput & Neural Bandwidth Saturation'-কে নির্দেশ করে। কুরআন সমগ্র মহাবিশ্বের মাস্টার source code। এই অতি-উচ্চ cosmic data যখন একজন মানুষের brain processor-এ live downlink করা হয়, তখন নিউরনের সিন্যাপসে এক অভূতপূর্ব bio-electrical charge ও thermodynamic load তৈরি হয়। এই mega-information load-এর কারণে মানুষের মস্তিষ্ক যাতে ক্র্যাশ না করে—সেজন্য রাতের শান্ত উইন্ডোতে brain processor-কে 'Overclocking' বা দীর্ঘ সময় ধরে সালাতের আল্ট্রা-লো ফ্রিকোয়েন্সিতে টিউন করে neural plasticity বৃদ্ধির মেকানিজম নির্দেশ করা হয়েছে।",
  6: "নাশিআতাল লাইলি হিয়া আশাদ্দু ওয়াত্বআ (نَاشِئَةَ اللَّيْلِ هِيَ أَشَدُّ وَطْئًا — zero-noise environment ও pineal gland activation): ৬ নম্বর আয়াতে রাতের ইবাদতের বৈজ্ঞানিক কার্যকারিতা প্রকাশ করা হয়েছে। দিনের বেলা সূর্যের electromagnetic radiation, মানুষের তৈরি রেডিও-ফ্রিকোয়েন্সি এবং সামষ্টিক cognitive noise সক্রিয় থাকে। কিন্তু গভীর রাতের উইন্ডোতে এই সমস্ত বাহ্যিক noise সর্বনিম্ন স্তরে (Zero-state) নেমে যায়। এই low-noise এনভায়রনমেন্টে মানুষের pineal gland থেকে মেলাটোনিন রিলিজের মাধ্যমে pre-frontal cortex সরাসরি অতি-উচ্চ cosmic signal receive ও decode করার জন্য ১০০% error-মুক্ত universal receiver-এ রূপান্তরিত হয়।"
};

function stripReferenceNumbers(str) {
  if (typeof str !== "string") return str;
  return str.replace(/\s*\[[০-৯0-9,\s]+\]/g, "").trim();
}

for (const targetFile of surah73Files) {
  if (!fs.existsSync(targetFile)) continue;
  const raw = fs.readFileSync(targetFile, "utf8");
  const data = JSON.parse(raw);
  let count = 0;

  for (const ayah of data.ayahs) {
    const entry = scientificTranslations73[ayah.ayah];
    if (entry) {
      ayah.scientific_translation_bn = stripReferenceNumbers(entry.bn);
      ayah.scientific_translation_en = stripReferenceNumbers(entry.en);
      count++;
    }
    const note = lexicalNotes73[ayah.ayah];
    if (note) {
      ayah.lexicon_modern_notes = stripReferenceNumbers(note);
      if (ayah.metadata) {
        ayah.metadata.lexicon_modern_notes = stripReferenceNumbers(note);
      }
    }
  }

  fs.writeFileSync(targetFile, JSON.stringify(data, null, 2), "utf8");
  console.log(`Updated ${count} ayahs in ${targetFile}`);
}

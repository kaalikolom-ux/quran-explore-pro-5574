import fs from "node:fs";
import path from "node:path";

const surah70Files = [
  path.resolve("public/data/quran/surahs/70.json"),
  path.resolve("public/data/quran/surahs/init/70.json")
];

const scientificTranslationsPart2 = {
  14: {
    bn: "এবং এই global biosphere বা পৃথিবীতে (الْأَرْضِ) অস্তিত্বশীল প্রতিটি node, data বা সম্পদের সামষ্টিক memory exchange (جَمِيعًا) করে দিয়ে হলেও—যদি তা তার OOS-কে এই system crash থেকে বাঁচিয়ে recover বা মুক্ত (يُنجِيهِ) করতে পারত [যা গাণিতিকভাবে অসম্ভব];",
    en: "And all collective nodes, data streams, and material reserves existing across this global biosphere or earth (الْأَرْضِ), offering their memory exchange (جَمِيعًا)—if only that could recover and ransom its OOS from this system crash (يُنجِيهِ) [which is mathematically impossible];"
  },
  15: {
    bn: "কখনই নয় (কড়া protocol lock)! নিশ্চয়ই এটি হলো ‘লাজ্বা’ (لَظَىٰ) — তথা একটি অতি-উচ্চ শক্তির thermodynamic permanent crash-zone বা চরম বিশৃঙ্খল plasma অগ্নিকুণ্ড;",
    en: "By no means (an absolute protocol lock)! Indeed, it is 'Lazā' (لَظَىٰ)—an ultra-high-energy thermodynamic permanent crash-zone and entropic raging plasma inferno;"
  },
  16: {
    bn: "যা তার সংস্পর্শে আসা প্রতিটি carbon hardware-এর বাহ্যিক সুরক্ষামূলক আবরণ, তথ্যগত স্তর বা কোষীয় চামড়াকে তাৎক্ষণিকভাবে ঝলসে সম্পূর্ণ extract বা পৃথক (نَزَّاعَةً لِّلشَّوَىٰ) করে ফেলে;",
    en: "Stripping away and extracting (نَزَّاعَةً لِّلشَّوَىٰ) the external protective dermal shields, cellular layers, and data interfaces of all interacting carbon-hardware;"
  },
  17: {
    bn: "এই entropy zone-টি স্বয়ংক্রিয় signal-এ নিজের দিকে টেনে বা route (تَدْعُو) করে নেবে প্রতিটি সেই user node-কে—যে সত্যের pure signal থেকে back-track বা পৃষ্ঠপ্রদর্শন (أَدْبَرَ) করেছিল এবং মূল operating system-এর frequency থেকে বিচ্যুত বা মুখ ফিরিয়ে (وَتَوَلَّىٰ) নিয়েছিল;",
    en: "This entropy zone will automatically summon and route (تَدْعُو) every user node that back-tracked from the pure signal of truth (أَدْبَرَ) and deviated or decoupled from the frequency of the primordial Operating System (وَتَوَلَّىٰ);"
  },
  18: {
    bn: "এবং যে সমাজকে সচল রাখার মূল চালিকাশক্তি বা সম্পদকে কেবল নিজের স্বার্থে কুক্ষিগত ও স্তূপীকৃত (جَمَعَ) করেছিল, অতঃপর তা system-এর বৃহত্তর কল্যাণে সচল না রেখে একটি closed loop-এ আগলে বা lock (فَأَوْعَىٰ) করে রেখেছিল।",
    en: "And hoarded the vital resource packets driving society solely for self-accumulation (جَمَعَ), subsequently locking them within an isolated closed-loop rather than circulating them across the systemic network (فَأَوْعَىٰ)."
  },
  19: {
    bn: "নিশ্চয়ই carbon-ভিত্তিক এই intelligent প্রজাতি বা মানুষকে (الْإِنسَانَ) আদি genetic design-এ এমন এক প্রকার metabolic ও cognitive vulnerability বা চরম অধৈর্য ও সংকীর্ণতার default বালাই (هَلُوعًا) দিয়ে architect বা সৃষ্টি (خُلِقَ) করা হয়েছে—",
    en: "Indeed, the carbon-based intelligent human architecture (الْإِنسَانَ) was initialized with an innate metabolic and cognitive vulnerability of volatile impatience and distress (هَلُوعًا)—"
  },
  20: {
    bn: "যখনই তার system-এ সামান্যতম নেতিবাচক entropy, crisis বা ক্ষতি (الشَّرُّ) স্পর্শ করে—তখনই তার cognitive processor সম্পূর্ণ panic mode বা তীব্র হা-হুতাশ (جَزُوعًا) run করে;",
    en: "Whenever adverse entropy, crisis, or impairment touches its system (الشَّرُّ), its cognitive processor instantly triggers a state of profound panic and disarray (جَزُوعًا);"
  },
  21: {
    bn: "আর যখনই তার OOS-এ কোনো positive energy, সম্পদ বা resource-এর প্রাচুর্য (الْخَيْرُ) স্পর্শ করে—তখনই সে selfish loop-এ আবদ্ধ হয়ে সম্পদের উন্মুক্ত প্রবাহ কৃত্রিমভাবে block বা পরম কৃপণ (مَنُوعًا) হয়ে যায়;",
    en: "And whenever positive energy, prosperity, or surplus resource packets reach its OOS (الْخَيْرُ), it retreats into a selfish loop, withholding open transmission and becoming fiercely stingy (مَنُوعًا);"
  },
  22: {
    bn: "কেবলমাত্র সেইসব optimized ও সুষম user বা node-সমূহ ব্যতীত—যারা মহাজাগতিক source-এর সাথে নিয়মিতভাবে চেতনার data-connection ও frequency re-calibration process বা সালাতের (الْمُصَلِّينَ) সাথে perfectly linked [এরাই এই cognitive বালাই থেকে মুক্ত];",
    en: "Except for the optimized and calibrated user nodes—who maintain a continuous data-connection and frequency re-calibration protocol through Prayer (الْمُصَلِّينَ) [immunizing them from this cognitive defect];"
  },
  23: {
    bn: "যারা তাদের OOS-এর সেই পরম source connection ও live tuning process-টিতে (صَلَاتِهِمْ) অবিরত, স্থায়ী ও নিরবচ্ছিন্ন loop-এ (دَائِمُونَ) সচল থাকে;",
    en: "Those who persistently and perpetually sustain that live source-connection loop within their daily operating routine (دَائِمُونَ);"
  },
  24: {
    bn: "এবং যাদের পুঞ্জীভূত material resource ও সম্পদের (أَمْوَالِهِمْ) digital ledger-এ একটি সুনির্দিষ্ট ও গাণিতিকভাবে নির্ধারিত resource routing code বা অধিকার (حَقٌّ مَّعْلُومٌ) default encode করা থাকে—",
    en: "And within whose accumulated material resources and wealth (أَمْوَالِهِمْ) exists a well-defined, mathematically quantified resource-routing protocol and entitlement (حَقٌّ مَّعْلُومٌ)—"
  },
  25: {
    bn: "systemic সাহায্যপ্রার্থী বা যাচনাকারী node (لِّلسَّائِلِ) এবং প্রাকৃতিক দুর্যোগ বা শোষণের কারণে main network chain থেকে disconnected বা বঞ্চিত node-সমূহের (وَالْمَحْرُومِ) জন্য;",
    en: "Earmarked for the systemic query-emitting petitioner (لِّلسَّائِلِ) and the disconnected, impoverished node structurally deprived of resource streams (وَالْمَحْرُومِ);"
  },
  26: {
    bn: "এবং যারা তাদের cognitive processing দিয়ে চূড়ান্ত মহাজাগতিক data-reset ও accountability operating timeline-কে (بِيَوْمِ الدِّينِ) একশত ভাগ fact হিসেবে verify ও স্বীকৃতি (يُصَدِّقُونَ) দেয়;",
    en: "And who, through rigorous cognitive verification, authenticate and substantiate the ultimate cosmic data-reset and universal Judgment Day (بِيَوْمِ الدِّينِ) as objective reality (يُصَدِّقُونَ);"
  },
  27: {
    bn: "এবং যারা তাদের system architect বা প্রতিপালকের (রাব্ব) তৈরি করা স্বয়ংক্রিয় entropy crash বা আজাবের তীব্র ধ্বংসাত্মক reaction field-এর (عَذَابِ رَبِّهِم) প্রতি সর্বদা সচেতন, সতর্ক ও কম্পনশীল (مُّشْفِقُونَ);",
    en: "And who maintain perpetual systemic vigilance, reverent awe, and apprehension regarding the corrective energy-disruption and crash field instituted by their Sustainer (عَذَابِ رَبِّهِم);"
  },
  28: {
    bn: "নিশ্চয়ই তাদের রবের সেই কঠোর energy-disruption বা আজাবের প্রতিক্রিয়াটি এমন কোনো উপাদান নয়—যাকে কোনো malicious hacking বা ফাঁকফোকর দিয়ে অগ্রাহ্য করা বা নিরাপদ (غَيْرُ مَأْمُونٍ) ভাবা সম্ভব;",
    en: "Indeed, the corrective energy-disruption instituted by their Lord is entirely beyond bypass, immune to security vulnerabilities, and never to be presumed safe from (غَيْرُ مَأْمُونٍ);"
  },
  29: {
    bn: "এবং যারা তাদের OOS-এর bio-genetic reproductive tract, যৌনাঙ্গ ও generative bounding zone-সমূহকে (لِفُرُوجِهِمْ) সমস্ত malicious data-infection ও ব্যভিচার থেকে শতভাগ protect বা lock (حَافِظُونَ) রাখে—",
    en: "And who strictly safeguard and maintain security locks over their bio-genetic reproductive tracts and generative bounding interfaces (لِفُرُوجِهِمْ) against illicit breaches and malicious data-infections (حَافِظُونَ)—"
  },
  30: {
    bn: "কেবলমাত্র তাদের আইনি protocol-verified co-partner বা স্ত্রীদের (أَزْوَاجِهِمْ) ক্ষেত্রে অথবা তাদের legal contact ও system-এর অধীনে থাকা নারী node-দের (مَا مَلَكَتْ أَيْمَانُهُمْ) সাথে verified data fusion বাদে; কারণ এই সুনির্দিষ্ট বৈধ চ্যানেলে data transfer করার কারণে তারা system-এ বিন্দুমাত্র কোনো error charge বা তিরস্কারের (غَيْرُ مَلُومِينَ) মুখোমুখি হবে না;",
    en: "Except with their protocol-verified spouses (أَزْوَاجِهِمْ) or those legally integrated under contractual jurisdiction (مَا مَلَكَتْ أَيْمَانُهُمْ)—for in these authorized channels of data fusion they incur no system penalty or reproach (غَيْرُ مَلُومِينَ);"
  },
  31: {
    bn: "সুতরাং যে কেউ তার OOS-এ এই নির্দিষ্ট অনুমোদিত protocol-এর বাইরে গিয়ে অন্য কোনো অবৈধ malicious channel-এ generative link বা বিকৃতি অন্বেষণ (ابْتَغَىٰ وَرَاءَ ذَٰلِكَ) করবে—information theory-র নিয়মে ওরাই হলো মূলত system-এর bounding line break করা চরম বিপজ্জনক সীমালঙ্ঘনকারী node (الْعَادُونَ);",
    en: "Whoever seeks data fusion beyond these authorized systemic protocols (ابْتَغَىٰ وَرَاءَ ذَٰلِكَ)—it is they who breach systemic boundaries and become entropic transgressor nodes (الْعَادُونَ);"
  },
  32: {
    bn: "এবং যারা তাদের OOS-এর network grid-এ অন্য node কর্তৃক গচ্ছিত রাখা প্রতিটি বিশ্বাসের data বা আমানত (لِأَمَانَاتِهِمْ) এবং source-এর সাথে করা প্রতিটি system-protocol বা চুক্তি (وَعَهْدِهِمْ) নিখুঁত integrity-র সাথে maintain বা রক্ষা (رَاعُونَ) করে;",
    en: "And those who faithfully protect the data trusts deposited by peer nodes (لِأَمَانَاتِهِمْ) and honor their system covenants and protocols with absolute integrity (وَعَهْدِهِمْ رَاعُونَ);"
  },
  33: {
    bn: "এবং যারা আইনি ও সামাজিক grid-এ কোনো প্রকার data fabrication বা মিথ্যা input না দিয়ে পরম objective সত্যের signal ও live সাক্ষ্যে (بِشَهَادَاتِهِمْ) সর্বদা অবিচল ও খাড়া (قَائِمُونَ) থাকে;",
    en: "And those who uphold untampered transmission in social witness and legal arbitration, rejecting all data fabrication to stand firm in objective truth (بِشَهَادَاتِهِمْ قَائِمُونَ);"
  },
  34: {
    bn: "[পুনরায় master filter code lock করা হচ্ছে যে] — এবং যারা তাদের OOS-এর সেই নিয়মিত cosmic data-connection ও frequency re-calibration process বা সালাতের (صَلَاتِهِمْ) চারপাশকে সমস্ত বাহ্যিক noise থেকে শতভাগ firewall protection-এ সুরক্ষিত বা হেফাজত (يُحَافِظُونَ) করে;",
    en: "[Re-locking the master security feedback loop]—And who vigilantly shield and guard their cosmic calibration Prayer process (صَلَاتِهِمْ يُحَافِظُونَ) against all external systemic noise and decoherence;"
  },
  35: {
    bn: "এই ৮টি mega security filter সচল রাখা verified user node-গুলোই (أُولَٰئِكَ)—চূড়ান্ত output phase-এ সেই নিখুঁত, ঘর্ষণহীন চিরসবুজ ecosystem ও mega-resource সমৃদ্ধ উচ্চ dimension-এ (فِي جَنَّاتٍ) সর্বোচ্চ VIP access বা পরম সম্মানে (مُّكْرَمُونَ) আজীবন সক্রিয় থাকবে;",
    en: "These verified user nodes who sustain these eight master security filters (أُولَٰئِكَ) shall dwell honored with supreme VIP access in Gardens of zero-friction ecosystems and infinite high-dimensional abundance (فِي جَنَّاتٍ مُّكْرَمُونَ)."
  }
};

for (const targetFile of surah70Files) {
  if (!fs.existsSync(targetFile)) continue;
  const raw = fs.readFileSync(targetFile, "utf8");
  const data = JSON.parse(raw);
  let count = 0;
  for (const ayah of data.ayahs) {
    const entry = scientificTranslationsPart2[ayah.ayah];
    if (entry) {
      ayah.scientific_translation_bn = entry.bn;
      ayah.scientific_translation_en = entry.en;
      count++;
    }
  }
  fs.writeFileSync(targetFile, JSON.stringify(data, null, 2), "utf8");
  console.log(`Updated ${count} ayahs in ${targetFile}`);
}

import fs from "node:fs";
import path from "node:path";

const surah70Path = path.resolve("public/data/quran/surahs/70.json");
const raw = fs.readFileSync(surah70Path, "utf8");
const surah70 = JSON.parse(raw);

const scientificTranslations = {
  1: {
    bn: "এক query পরিচালনাকারী node বা প্রশ্নকারী (سَائِلٌ) system-এ একটি data-query পাঠিয়েছে—অনিবার্যভাবে ধেয়ে আসা তীব্র dimensional collapse বা energy-disruption-এর চরম আজাব (بِعَذَابٍ وَاقِعٍ) সম্পর্কে;",
    en: "A query-executing node or inquirer (سَائِلٌ) submitted a data-query regarding an impending, inevitable dimensional collapse or extreme energy-disruption (بِعَذَابٍ وَاقِعٍ);"
  },
  2: {
    bn: "যা নির্ধারিত রয়েছে সত্যের live signal ব্লককারী outlier বা কাফেরদের (لِّلْكَافِرِينَ) জন্য; মহাজাগতিক ecosystem-এ এই chain reaction-এর counter-balance বা প্রতিরোধ করার মতো কোনো external protocol বা defense shield (لَيْسَ لَهُ دَافِعٌ) নেই;",
    en: "Destined for the outliers or deniers blocking the live signal of truth (لِّلْكَافِرِينَ); there is no external protocol or defense shield within the cosmic ecosystem capable of countering or averting it (لَيْسَ لَهُ دَافِعٌ);"
  },
  3: {
    bn: "এই চূড়ান্ত screening signal আসবে সরাসরি মহাজাগতিক আদি source code বা আল্লাহর (مِّنَ اللَّهِ) পক্ষ থেকে—যিনি বহুমাত্রিক cosmic স্তরবিন্যাস ও উচ্চ-শক্তির dimensional আরোহণ gateway-সমূহের (ذِي الْمَعَارِجِ) একমাত্র প্রধান architect।",
    en: "From Allah (مِّنَ اللَّهِ), the Primordial Cosmic Source Code—the sole Master Architect of multidimensional cosmic hierarchies and high-energy dimensional ascension gateways (ذِي الْمَعَارِجِ)."
  },
  4: {
    bn: "মহাবিশ্বের সমস্ত স্বয়ংক্রিয় প্রাকৃতিক বল বা cosmic forces (الْمَلَائِكَةُ) এবং অতি-উচ্চ quantum purity-র spirit বা রূহ (وَالرُّوحُ) পরম source-এর কেন্দ্রীয় interface-এর দিকে এমন গতিতে travel বা আরোহণ (تَعْرُجُ) করে—যার আপেক্ষিক space-time fabric-এ একটি মাত্র cosmic cycle বা দিনের পরিমাণ (فِي يَوْمٍ) মানুষের তৈরি করা রৈখিক পার্থিব ঘড়ির হিসাবে পূর্ণ পঞ্চাশ হাজার বছরের (خَمْسِينَ أَلْفَ سَنَةٍ) সমান [আইনস্টাইনের আপেক্ষিকতার চূড়ান্ত relativity ও time dilation loop];",
    en: "The autonomous cosmic forces (الْمَلَائِكَةُ) and the Spirit of supreme quantum purity (وَالرُّوحُ) ascend (تَعْرُجُ) toward His central interface in a cosmic cycle or day (فِي يَوْمٍ) whose measure on the relative space-time fabric equals fifty thousand earthly years (خَمْسِينَ أَلْفَ سَنَةٍ) [the extreme relativistic time dilation loop];"
  },
  5: {
    bn: "অতএব তুমি তোমার OOS-এ পরম সুষম, noise-free ও সর্বোচ্চ optimized buffering mode বা সুন্দর ধৈর্য (صَبْرًا جَمِيلًا) সচল রাখো;",
    en: "So maintain a state of serene equilibrium, noise-free and fully optimized buffering mode—a graceful perseverance (صَبْرًا جَمِيلًا);"
  },
  6: {
    bn: "নিশ্চয়ই এই বিচ্যুত node-গুলো তাদের সীমিত ত্রিমাত্রিক cognitive logic দিয়ে এই চূড়ান্ত cosmic data-reset timeline-কে space-time-এ অনেক দূরবর্তী (بَعِيدًا) বা অবাস্তব calculate করে;",
    en: "Indeed, these deviating nodes calculate this ultimate cosmic data-reset timeline through their restricted three-dimensional cognitive logic as something vastly distant (بَعِيدًا) or improbable;"
  },
  7: {
    bn: "অথচ আমি আমার কেন্দ্রীয় cloud database-এ এবং quantum স্তরে একে real-time-এ সম্পূর্ণ activated এবং পরম নিকটবর্তী (قَرِيبًا) পর্যবেক্ষণ করছি।",
    en: "While We observe it from the Central Cloud Database and at the quantum realm as fully activated in real-time and exceedingly near (قَرِيبًا)."
  },
  8: {
    bn: "চূড়ান্ত cosmic reset-এর সেই নির্দিষ্ট time parameter-এ (يَوْمَ)—উচ্চ মহাজাগতিক স্তরবিন্যাস ও space-time fabric (السَّمَاءُ) অতি-উচ্চ তাপমাত্রায় thermodynamically collapse করে সম্পূর্ণ তরলীকৃত plasma বা গলিত খনিজের (كَالْمُهْلِ) আস্তরণে রূপান্তরিত হবে;",
    en: "On that specific time-parameter of the cosmic reset (يَوْمَ)—the celestial hierarchy and space-time fabric (السَّمَاءُ) will thermodynamically collapse under extreme heat into molten mineral dross and liquefied plasma (كَالْمُهْلِ);"
  },
  9: {
    bn: "এবং এই পৃথিবীর সর্বোচ্চ নিরেট ও গাঠনিক base station বা পর্বতসমূহ (الْجِبَالُ) তাদের সমস্ত gravitational ও molecular bond হারিয়ে চরম হালকা, ভরহীন ও বাতাসে ভাসমান বিক্ষিপ্ত কণা field-এর (كَالْعِهْنِ) মতো আচরণ করবে;",
    en: "And the terrestrial structural base stations or mountains (الْجِبَالُ) will disintegrate their gravitational and molecular bonds, behaving like weightless, dispersed particulate fields and carded wool (كَالْعِهْنِ);"
  },
  10: {
    bn: "এবং সেই mega-crash phase-এ network-এর কোনো একটি highly-linked co-node বা অন্তরঙ্গ বন্ধু (حَمِيمٌ)—অন্য কোনো node-এর data recovery বা সাহায্য করার জন্য বিন্দুমাত্র re-query বা খোঁজ (لَا يَسْأَلُ) করবে না;",
    en: "And during that mega-crash phase, no highly-linked co-node or intimate friend (حَمِيمٌ) will re-query or initiate contact to recover any other node (لَا يَسْأَلُ);"
  },
  11: {
    bn: "যদিও তাদের cognitive interface-এ পরস্পরের data log সম্পূর্ণ visualize বা display (يُبَصَّرُونَهُمْ) করা হবে। system-এর boundary break করা সেই বিচ্যুত অপরাধী node (الْمُجْرِمُ) সেদিন তীব্র আকাঙ্ক্ষা করবে—যদি সে তার OOS-এর release বা মুক্তির জন্য তার নিজস্ব generate করা direct output বা সন্তানদের data (بِبَنِيهِ) exchange token হিসেবে surrender করে সেদিনের সেই ভয়াবহ energy-disruption বা আজাব থেকে বাঁচতে পারত—",
    en: "Though their data streams will be visualized and displayed to each other (يُبَصَّرُونَهُمْ). The transgressing node that breached system boundaries (الْمُجْرِمُ) will desperately yearn to surrender its own directly generated output or offspring (بِبَنِيهِ) as an exchange ransom from the cataclysmic energy-disruption of that Day—"
  },
  12: {
    bn: "এবং তার OOS-এর প্রধান পরিপূরক partner বা স্ত্রী (وَصَاحِبَتِهِ) এবং তার main network chain-এর co-node বা ভাইয়ের (وَأَخِيهِ) material ID exchange করে দিয়ে—",
    en: "And its primary complementary partner or spouse (وَصَاحِبَتِهِ) and its main network co-node or sibling (وَأَخِيهِ), exchanging their material IDs—"
  },
  13: {
    bn: "এবং তার OOS-কে backup ও trusted protection সরবরাহকারী তার সমগ্র আদি genetic loop, বংশ বা গোষ্ঠী node-সমূহের (وَفَصِيلَتِهِ الَّتِي تُؤْوِيهِ) বিনিময়ে নিজেকে reset করতে চাইবে;",
    en: "And its ancestral genetic lineage and sheltering clan nodes (وَفَصِيلَتِهِ الَّتِي تُؤْوِيهِ) that provided trusted backup protection—bartering everything to reset itself;"
  }
};

let updatedCount = 0;
for (const ayah of surah70.ayahs) {
  const trans = scientificTranslations[ayah.ayah];
  if (trans) {
    ayah.scientific_translation_bn = trans.bn;
    ayah.scientific_translation_en = trans.en;
    updatedCount++;
  }
}

fs.writeFileSync(surah70Path, JSON.stringify(surah70, null, 2), "utf8");
console.log(`Successfully updated ${updatedCount} ayahs in Surah 70!`);

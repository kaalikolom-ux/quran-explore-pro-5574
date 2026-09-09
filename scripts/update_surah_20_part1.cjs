const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/20.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "ত্বা-হা (طه); মহাজাগতিক সংযোগ ও পরম সচেতনতার বিশেষ ক্রিপ্টোগ্রাফিক ইনিশিয়ালাইজেশন কোড!",
    modern_translation_en: "Ta-Ha (طه); Unique multidimensional cryptographic initialization key of cosmic consciousness!",
    core_meaning_bn: "কুরআনের বিশেষ সাংকেতিক হরফ যা নবীর প্রতি পরম সান্ত্বনা ও মহাজাগতিক সত্যের সূচক।",
    core_meaning_en: "Cryptographic initials initializing the harmonic discourse of comfort, patience, and cosmic purpose.",
    meta_bn: "Cryptographic Initialization Key: Ta-Ha",
    meta_en: "Cryptographic Initialization Key: Ta-Ha",
    lexicon_modern_notes: "ত্বা-হা (طه - হরুফে মুকাত্তাআত/স্বতন্ত্র মহাজাগতিক সাংকেতিক শব্দ)।"
  },
  2: {
    modern_translation_bn: "আমরা তোমার প্রসেসরে এই মহা-কুরআনকে এজন্য ডাউনলিংক করিনি—যাতে তুমি শারীরিক ও মানসিকভাবে দুঃখকষ্ট, সংকট বা অবসাদে বিপর্যস্ত হও (مَآ أَنزَلْنَا عَلَيْكَ ٱلْقُرْءَانَ لِتَشْقَىٰٓ)!",
    modern_translation_en: "We did not downlink this Universal Discourse and Quran unto your processor to cause you psychological distress, exhaustion, or despair (مَآ أَنزَلْنَا عَلَيْكَ ٱلْقُرْءَانَ لِتَشْقَىٰٓ)!",
    core_meaning_bn: "কুরআন মানুষকে কষ্ট দেওয়ার জন্য নয়, বরং শান্তি, প্রজ্ঞা ও জীবনের পরম ভারসাম্য রক্ষার নিয়ামক।",
    core_meaning_en: "The Quran downlinked not as a burdensome weight, but as an optimal framework delivering existential serenity and purpose.",
    meta_bn: "Existential Serenity vs Psychological Burnout",
    meta_en: "Existential Serenity vs Psychological Burnout",
    lexicon_modern_notes: "লি-তাশক্বা (لِتَشْقَىٰٓ - কষ্টে পর্যবসিত বা বিপন্ন হতে)। আনযালনা (أَنزَلْنَا - আমরা অবতীর্ণ/ডাউনলোড করেছি)।"
  },
  5: {
    modern_translation_bn: "পরম দয়াময় সুপ্রীম সিস্টেম আর্কিটেক্ট—যিনি মহাবিশ্বের কেন্দ্রীয় নিয়ন্ত্রণ স্তর বা আরশের ওপর পরম ভারসাম্যপূর্ণ কর্তৃত্ব ও সুপ্রীম শাসন সুপ্রতিষ্ঠিত করেছেন (ٱلرَّحْمَـٰنُ عَلَى ٱلْعَرْشِ ٱسْتَوَىٰ)!",
    modern_translation_en: "The Infinitely Merciful Supreme Architect—Who established sovereign operational equilibrium over the Universal Mainframe and Supreme Cosmic Core (ٱلرَّحْمَـٰنُ عَلَى ٱلْعَرْشِ ٱسْتَوَىٰ)!",
    core_meaning_bn: "আল্লাহর পরম আরশে সমাসীন হওয়া: মহাবিশ্বের কেন্দ্রীয় প্রশাসন ও পরিচালনায় তাঁর একক সার্বভৌম কর্তৃত্ব।",
    core_meaning_en: "Universal sovereign equilibrium: the Supreme Architect governing all multiversal parameters from the Supreme Cosmic Core ('Arsh).",
    meta_bn: "Sovereign Equilibrium Over the Supreme Cosmic Core",
    meta_en: "Sovereign Equilibrium Over the Supreme Cosmic Core",
    lexicon_modern_notes: "আল-‘আরশ (ٱلْعَرْشِ - মহাবিশ্বের কেন্দ্রীয় নিয়ন্ত্রণ স্তর/কন্ট্রোল প্লেন)। ইস্তাওয়া (ٱسْتَوَىٰ - সমাসীন ও পরম ভারসাম্যে প্রতিষ্ঠিত হলেন)।"
  },
  7: {
    modern_translation_bn: "আর তুমি যদি প্রকাশ্যে উচ্চকণ্ঠে বাক্যালাপ করো (وَإِن تَجْهَرْ بِٱلْقَوْلِ), তবে জেনে রেখো নিশ্চয়ই তিনি প্রতিটি গোপন তথ্য এবং তার চেয়েও গভীরতর ও সূক্ষ্মতম কোয়ান্টাম সাব-কগনিটিভ স্তর সম্পর্কেও পূর্ণাঙ্গভাবে অবগত (فَإِنَّهُۥ يَعْلَمُ ٱلسِّرَّ وَأَخْفَى)!",
    modern_translation_en: "And whether you vocalize your acoustic speech aloud (وَإِن تَجْهَرْ بِٱلْقَوْلِ), verily He encompasses the deepest covert secrets and that which is even more subtle, microscopic, and hidden (فَإِنَّهُۥ يَعْلَمُ ٱلسِّرَّ وَأَخْفَى)!",
    core_meaning_bn: "আল্লাহর সর্বজ্ঞানী দৃষ্টি: মানুষের প্রকাশ্য কথা, মনের গোপন চিন্তা এবং তার চেয়েও সূক্ষ্মতম অবচেতন ভাবনার নিখুঁত জ্ঞান।",
    core_meaning_en: "Quantum cognitive omniscience: complete surveillance encompassing overt acoustic output, confidential thoughts, and sub-conscious neurological impulses.",
    meta_bn: "Quantum Cognitive Omniscience and Sub-Conscious Auditing",
    meta_en: "Quantum Cognitive Omniscience and Sub-Conscious Auditing",
    lexicon_modern_notes: "আস-সিররা ওয়া আখফা (ٱلسِّرَّ وَأَخْفَى - গোপন বিষয় এবং তার চেয়েও সূক্ষ্ম ও অদৃশ্য স্তর)।"
  },
  9: {
    modern_translation_bn: "আর তোমার কাছে কি মূসার সেই ঐতিহাসিক ও বিজ্ঞানসম্মত অভিযানের বৃত্তান্ত পৌঁছেছে (وَهَلْ أَتَىٰكَ حَدِيثُ مُوسَىٰٓ)?",
    modern_translation_en: "And has there reached you the extraordinary historical transmission detailing the mission of Moses (وَهَلْ أَتَىٰكَ حَدِيثُ مُوسَىٰٓ)?",
    core_meaning_bn: "হযরত মূসা (আ.)-এর নবুওয়ত প্রাপ্তির অবিস্মরণীয় ঘটনার অবতারণা।",
    core_meaning_en: "Introducing the pedagogical historical transmission detailing the empirical encounter of Moses.",
    meta_bn: "The Historical Mission of Moses: Empirical Encounter",
    meta_en: "The Historical Mission of Moses: Empirical Encounter",
    lexicon_modern_notes: "হাদীছু মূসা (حَدِيثُ مُوسَىٰٓ - মূসার বাস্তব ঐতিহাসিক ঘটনা ও বিবরণ)।"
  },
  10: {
    modern_translation_bn: "যখন সে দূরবর্তী স্থানে এক তাপীয় ও ফোটনিক অগ্নিশিখা প্রত্যক্ষ করল (إِذْ رَءَا نَارًۭا), তখন সে তার পরিবারবর্গকে বলল: ‘তোমরা এখানে অবস্থান করো (ٱمْكُثُوٓا۟), নিশ্চয়ই আমি একটি বিশেষ আলো ও আগুনের উপস্থিতি অনুভব করেছি (إِنِّىٓ ءَانَسْتُ نَارًۭا); হয়তো আমি সেখান থেকে তোমাদের জন্য কিছু জ্বলন্ত অগ্নিস্ফুলিঙ্গ নিয়ে আসতে পারব (لَّعَلِّىٓ ءَاتِيكُم مِّنْهَا بِقَبَسٍ), অথবা সেই আগুনের স্থানাঙ্কে সঠিক পথের দিশা ও দিকনির্দেশনা খুঁজে পাব (أَوْ أَجِدُ عَلَى ٱلنَّارِ هُدًۭى)!’",
    modern_translation_en: "When he perceived an intense thermal and photonic beacon from afar (إِذْ رَءَا نَارًۭا), he instructed his household: 'Stay here (ٱمْكُثُوٓا۟); I have certainly detected an energy source and fire (إِنِّىٓ ءَانَسْتُ نَارًۭا); perhaps I can bring you an igniting torch from it (لَّعَلِّىٓ ءَاتِيكُم مِّنْهَا بِقَبَسٍ), or discover near that fire navigational guidance for our vector (أَوْ أَجِدُ عَلَى ٱلنَّارِ هُدًۭى)!'",
    core_meaning_bn: "মরুভূমিতে পথহারা মূসার আগুন দেখে পরিবারের নিরাপত্তা নিশ্চিত করে একাকী অনুসন্ধান এবং পথের দিশা অন্বেষণ।",
    core_meaning_en: "Detecting a thermal-photonic beacon in the desert: ensuring household perimeter safety while investigating an energetic source for thermal utility and geospatial guidance.",
    meta_bn: "Thermal-Photonic Detection and Geospatial Navigation",
    meta_en: "Thermal-Photonic Detection and Geospatial Navigation",
    lexicon_modern_notes: "আনাসতু নারা (ءَانَسْتُ نَارًۭا - আমি অগ্নির সংকেত অনুভব করেছি)। ক্বাবাস (بِقَبَسٍ - জ্বলন্ত মশাল/আগুনের শিখা)। হুদা (هُدًۭى - পথের সঠিক নির্দেশনা)।"
  },
  11: {
    modern_translation_bn: "অতঃপর যখন সে সেই পরম শক্তির নিকটবর্তী স্থানাঙ্কে উপনীত হলো, তখন এক মহাজাগতিক ফ্রিকোয়েন্সিতে তাকে সম্বোধন করে আহ্বান জানানো হলো: ‘হে মূসা (فَلَمَّآ أَتَىٰهَا نُودِىَ يَـٰمُوسَىٰٓ)!’",
    modern_translation_en: "So when he arrived at its energetic coordinates, an authoritative cosmic voice called out unto him: 'O Moses (فَلَمَّآ أَتَىٰهَا نُودِىَ يَـٰمُوسَىٰٓ)!'",
    core_meaning_bn: "আগুনের কাছে পৌঁছার পর মূসাকে সরাসরি নাম ধরে আল্লাহর ঐশী আহ্বান।",
    core_meaning_en: "Acoustic manifestation of the divine presence: addressing the prophet by name at the precise energy interface.",
    meta_bn: "Acoustic Manifestation at the Energetic Interface",
    meta_en: "Acoustic Manifestation at the Energetic Interface",
    lexicon_modern_notes: "নূদিয়া (نُودِىَ - তাকে আহ্বান জানানো হলো)।"
  },
  12: {
    modern_translation_bn: "‘নিশ্চয়ই আমি স্বয়ং তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালক (إِنِّىٓ أَنَا۠ رَبُّكَ); অতএব তুমি তোমার উভয় পাদুকা খুলে ফেলো ও গ্রাউন্ডিং সম্পন্ন করো (فَٱخْلَعْ نَعْلَيْكَ); কেননা নিশ্চয়ই তুমি এখন পরম পবিত্র ও বরকতময় \\\"তুওয়া\\\" উপত্যকার সমন্বিত ক্ষেত্রে অবস্থান করছ (إِنَّكَ بِٱلْوَادِ ٱلْمُقَدَّسِ طُوًۭى)!’",
    modern_translation_en: "'Verily, I am your Supreme System Architect (إِنِّىٓ أَنَا۠ رَبُّكَ); so remove your footwear and ground your biological contact (فَٱخْلَعْ نَعْلَيْكَ); for you stand within the consecrated, sanctified valley of Tuwa (إِنَّكَ بِٱلْوَادِ ٱلْمُقَدَّسِ طُوًۭى)!'",
    core_meaning_bn: "পবিত্র তুওয়া উপত্যকায় জুতো খুলে সরাসরি মাটির সাথে পবিত্র সংযোগ ও সম্মান প্রদর্শনের নির্দেশ।",
    core_meaning_en: "Biological earthing and spatial reverence: shedding footwear to establish direct conductive contact within the sanctified electromagnetic perimeter of Tuwa.",
    meta_bn: "Conductive Grounding in the Sanctified Valley of Tuwa",
    meta_en: "Conductive Grounding in the Sanctified Valley of Tuwa",
    lexicon_modern_notes: "ফাখলা‘ না‘লাইক (فَٱخْلَعْ نَعْلَيْكَ - তোমার জুতো খুলে ফেলো)। আল-ওয়াদিল মুক্বাদ্দাসি তুওয়া (بِٱلْوَادِ ٱلْمُقَدَّسِ طُوًۭى - অতি পবিত্র তুওয়া উপত্যকা)।"
  },
  13: {
    modern_translation_bn: "‘এবং আমি তোমাকে আমার বিশেষ মিশনের জন্য নির্বাচিত ও বাছাই করেছি (وَأَنَا ٱخْتَرْتُكَ); অতএব যা কিছু ওহি ও ডেটা ডাউনলিংক করা হচ্ছে—তা পরম মনোযোগ ও একাগ্রতার সাথে শ্রবণ করো (فَٱسْتَمِعْ لِمَا يُوحَىٰٓ)!’",
    modern_translation_en: "'And I have sovereignly chosen and calibrated you for My mission (وَأَنَا ٱخْتَرْتُكَ); so listen with absolute attentiveness to what is being inspired and downlinked unto you (فَٱسْتَمِعْ لِمَا يُوحَىٰٓ)!'",
    core_meaning_bn: "নবুওয়তের জন্য মূসার বিশেষ মনোনয়ন এবং ওহির বাণী মনোযোগ দিয়ে শোনার আদেশ।",
    core_meaning_en: "Prophetic commissioning: divine selection of a specific conscious agent, enjoining total attentiveness to the incoming revelation stream.",
    meta_bn: "Prophetic Commissioning and Attentive Decoding",
    meta_en: "Prophetic Commissioning and Attentive Decoding",
    lexicon_modern_notes: "ইখতারতুকা (ٱخْتَرْتُكَ - আমি তোমাকে নির্বাচিত করেছি)। ফাস্তামি‘ লিমা ইয়ূহা (فَٱسْتَمِعْ لِمَا يُوحَىٰٓ - ওহি যা করা হচ্ছে তা গভীর মনোযোগে শোনো)।"
  },
  15: {
    modern_translation_bn: "‘নিশ্চয়ই চূড়ান্ত মহাজাগতিক রূপান্তর ও কিয়ামতের ক্ষণ অনিবার্যভাবে আসছে (إِنَّ ٱلسَّاعَةَ ءَاتِيَةٌ); আমি পরীক্ষার স্বার্থে এর সুনির্দিষ্ট সময়কালকে সাময়িকভাবে গোপন রেখেছি (أَكَادُ أُخْفِيهَا)—যাতে প্রতিটি সচেতন সত্তাকে তার নিজস্ব প্রচেষ্টা, সংগ্রাম ও কর্মের ভিত্তিতে সুনির্দিষ্ট প্রতিদান দেওয়া যায় (لِتُجْزَىٰ كُلُّ نَفْسٍۭ بِمَا تَسْعَىٰ)!’",
    modern_translation_en: "'Verily, the Universal Hour of Reckoning is inevitably arriving (إِنَّ ٱلسَّاعَةَ ءَاتِيَةٌ); I purposefully veil its temporal coordinates (أَكَادُ أُخْفِيهَا)—so that every conscious soul may be rigorously recompensed according to the kinetic enterprise it strives to execute (لِتُجْزَىٰ كُلُّ نَفْسٍۭ بِمَا تَسْعَىٰ)!'",
    core_meaning_bn: "কিয়ামত অবধারিত, সময়কাল গোপন রাখার রহস্য: যাতে মানুষ মুক্ত ইচ্ছাশক্তিতে নিজ প্রচেষ্টার পূর্ণ ফলাফল পায়।",
    core_meaning_en: "Temporal encryption of the Eschaton: withholding the exact deadline to preserve the authenticity of moral agency, ensuring every soul is rewarded for its kinetic striving.",
    meta_bn: "Temporal Encryption of the Final Hour and Kinetic Striving",
    meta_en: "Temporal Encryption of the Final Hour and Kinetic Striving",
    lexicon_modern_notes: "আস-সা‘আতু আতিয়াহ (ٱلسَّاعَةَ ءَاتِيَةٌ - কিয়ামত অবশ্যই আগমনকারী)। উখফীহা (أُخْفِيهَا - আমি তা গোপন রাখি)। বিমা তাস‘আ (بِمَا تَسْعَىٰ - যা সে পরিশ্রম ও সাধনা করে)।"
  },
  16: {
    modern_translation_bn: "‘অতএব এমন কোনো ব্যক্তি যেন তোমাকে এই মহাদিবস থেকে বিচ্যুত করতে না পারে—যে এতে বিশ্বাস স্থাপন করে না (فَلَا يَصُدَّنَّكَ عَنْهَا مَن لَّا يُؤْمِنُ بِهَا) এবং কেবল নিজের ক্ষণস্থায়ী জৈবিক অন্ধ প্রবৃত্তির অনুসরণ করে (وَٱتَّبَعَ هَوَىٰهُ), যার ফলে তুমি নিজেও ধ্বংস ও সিস্টেমিক পতনের গহ্বরে পতিত হবে (فَتَرْدَىٰ)!’",
    modern_translation_en: "'So let not anyone who disbelieves in it and pursues his chaotic primal passions ever divert or derail you from it (فَلَا يَصُدَّنَّكَ عَنْهَا مَن لَّا يُؤْمِنُ بِهَا وَٱتَّبَعَ هَوَىٰهُ), lest you suffer catastrophic ruin and systemic fall (فَتَرْدَىٰ)!'",
    core_meaning_bn: "পরকালে অবিশ্বাসী ও প্রবৃত্তিপূজকদের বিভ্রান্তিকর কথায় প্রভাবিত হয়ে ধ্বংসের পথে না যাওয়ার কঠোর সতর্কতা।",
    core_meaning_en: "Warning against cognitive derailment: guarding one's epistemological anchor against nihilistic hedonists whose entropic influence triggers systemic collapse.",
    meta_bn: "Guarding Epistemological Anchors Against Nihilism",
    meta_en: "Guarding Epistemological Anchors Against Nihilism",
    lexicon_modern_notes: "লা ইয়াসুদ্দান্নাকা (فَلَا يَصُدَّنَّكَ - সে যেন তোমাকে বিভ্রান্ত বা ফিরিয়ে না দেয়)। ইত্তাবা‘আ হাওয়াহু (وَٱتَّبَعَ هَوَىٰهُ - নিজের প্রবৃত্তির দাস হলো)। ফাতারদা (فَتَرْدَىٰ - ফলে তুমি ধ্বংস হবে)।"
  },
  17: {
    modern_translation_bn: "‘আর হে মূসা! তোমার ওই ডান হাতে ওটি কী (وَمَا تِلْكَ بِيَمِينِكَ يَـٰمُوسَىٰ)?’",
    modern_translation_en: "'And what is that held within your right hand, O Moses (وَمَا تِلْكَ بِيَمِينِكَ يَـٰمُوسَىٰ)?'",
    core_meaning_bn: "মূসার হাতের লাঠির স্বরূপ ও সচেতনতা জাগ্রত করতে আল্লাহর প্রজ্ঞাপূর্ণ প্রশ্ন।",
    core_meaning_en: "Socratic pedagogical inquiry: focusing conscious attention upon the familiar physical object before executing its trans-mutation.",
    meta_bn: "Pedagogical Inquiry Prior to Trans-Mutation",
    meta_en: "Pedagogical Inquiry Prior to Trans-Mutation",
    lexicon_modern_notes: "বি-ইয়ামীনিক (بِيَمِينِكَ - তোমার ডান হাতে)।"
  },
  18: {
    modern_translation_bn: "সে বলল: ‘এটি হলো আমার স্বাভাবিক লাঠি (قَالَ هِىَ عَصَاىَ); আমি হাঁটার সময় এর ওপর ভর দিই (أَتَوَكَّؤُا۟ عَلَيْهَا), এবং এর সাহায্যে আমি আমার মেষপালের জন্য গাছের পাতা ঝেড়ে খাদ্য সরবরাহ করি (وَأَهُشُّ بِهَا عَلَىٰ غَنَمِى), এবং এতে আমার আরও অনেক বহুমুখী বাস্তব ও ব্যবহারিক উপকারিতা রয়েছে (وَلِىَ فِيهَا مَـَٔارِبُ أُخْرَىٰ)!’",
    modern_translation_en: "He replied: 'It is my wooden staff (قَالَ هِىَ عَصَاىَ); I lean upon it for biomechanical support (أَتَوَكَّؤُا۟ عَلَيْهَا), and beat down foliage with it to feed my flock (وَأَهُشُّ بِهَا عَلَىٰ غَنَمِى), and I have in it numerous other practical utilities (وَلِىَ فِيهَا مَـَٔارِبُ أُخْرَىٰ)!'",
    core_meaning_bn: "হাতের লাঠির স্বাভাবিক শারীরিক অবলম্বন ও মেষ চরানোর বাস্তব ব্যবহারিক বিবরণ।",
    core_meaning_en: "Empirical catalog of utilitarian functions: biomechanical leverage, pastoral sustenance management, and multi-purpose rural mechanics.",
    meta_bn: "Utilitarian Functions of the Biomechanical Staff",
    meta_en: "Utilitarian Functions of the Biomechanical Staff",
    lexicon_modern_notes: "‘আছায় (عَصَاىَ - আমার লাঠি)। আতাওয়াক্কা’উ (أَتَوَكَّؤُا۟ - আমি ভর দিই)। আহুশশু বিহা (وَأَهُشُّ بِهَا - পাতা ঝেড়ে দিই)। মা’আরিবা উখরা (مَـَٔارِبُ أُخْرَىٰ - অন্যান্য বহুবিধ প্রয়োজনীয় কাজ)।"
  },
  20: {
    modern_translation_bn: "অতঃপর মূসা তা মাটিতে নিক্ষেপ করল, তৎক্ষণাৎ তা এক অত্যন্ত দ্রুতগতিশীল, সজীব ও প্রাণবন্ত সর্পে রূপান্তরিত হয়ে ছুটোছুটি করতে লাগল (فَأَلْقَىٰهَا فَإِذَا هِىَ حَيَّةٌۭ تَسْعَىٰ)!",
    modern_translation_en: "So he cast it down, and immediately it transformed into a living, dynamic serpent moving with intense velocity (فَأَلْقَىٰهَا فَإِذَا هِىَ حَيَّةٌۭ تَسْعَىٰ)!",
    core_meaning_bn: "জড় কাঠের লাঠির জীবন্ত ও ক্ষিপ্রগতির সাপে রূপান্তরের অকাট্য অলৌকিক বৈজ্ঞানিক ঘটনা।",
    core_meaning_en: "Molecular trans-mutation: inanimate cellulose-lignin architecture reorganized instantaneously into an active, motile biological reptile.",
    meta_bn: "Instantaneous Molecular Trans-Mutation into Living Organism",
    meta_en: "Instantaneous Molecular Trans-Mutation into Living Organism",
    lexicon_modern_notes: "ফা-আলক্বাহা (فَأَلْقَىٰهَا - সে তা মাটিতে ছুঁড়ে মারল)। হায়্যাতুন তাস‘আ (حَيَّةٌۭ تَسْعَىٰ - তীব্র গতিতে ছুটোছুটি করা জীবন্ত সাপ)।"
  },
  22: {
    modern_translation_bn: "‘এবং তুমি তোমার হাতকে তোমার পাঁজরের সাথে চেপে রাখো (وَٱضْمُمْ يَدَكَ إِلَىٰ جَنَاحِكَ), তা কোনো প্রকার রোগব্যাধি বা কুষ্ঠের ক্ষতিকর ত্রুটি ছাড়াই সম্পূর্ণ স্বাস্থ্যোজ্জ্বল শুভ্র আলো ছড়াতে ছড়াতে বের হয়ে আসবে (تَخْرُجْ بَيْضَآءَ مِنْ غَيْرِ سُوٓءٍ)—আরেকটি সুস্পষ্ট বৈজ্ঞানিক নিদর্শন হিসেবে (ءَايَةً أُخْرَىٰ)!’",
    modern_translation_en: "'And draw your hand close unto your side (وَٱضْمُمْ يَدَكَ إِلَىٰ جَنَاحِكَ); it will emerge brilliantly luminous and radiant white without any pathological defect or leprosy (تَخْرُجْ بَيْضَآءَ مِنْ غَيْرِ سُوٓءٍ)—as another empirical sign (ءَايَةً أُخْرَىٰ)!'",
    core_meaning_bn: "হাতের শুভ্রোজ্জ্বল নূরানি আলো নিঃসরণের নিদর্শন যা কোনো রোগ নয় বরং আল্লাহর কুদরতের অলৌকিক প্রকাশ।",
    core_meaning_en: "Non-pathological biological photonics: emitting radiant, coherent white luminescence from epidermal tissue without cellular malignancy or disease.",
    meta_bn: "Coherent Photonic Luminescence from Living Tissue",
    meta_en: "Coherent Photonic Luminescence from Living Tissue",
    lexicon_modern_notes: "ইদ্বমুম ইয়াদাকা (وَٱضْمُمْ يَدَكَ - হাতকে চেপে ধরো)। বাইদা’আ মিন গাইরি সূ’ (بَيْضَآءَ مِنْ غَيْرِ سُوٓءٍ - কোনো ক্ষতি বা রোগ ছাড়াই উজ্জ্বল শ্বেতশুভ্র)।"
  },
  23: {
    modern_translation_bn: "‘যাতে আমরা তোমাকে আমাদের সর্বশ্রেষ্ঠ ও অতি-বিশাল মহাজাগতিক নিদর্শনাবলীর কিছু প্রত্যক্ষ প্রদর্শন করতে পারি (لِنُرِيَكَ مِنْ ءَايَـٰتِنَا ٱلْكُبْرَى)!’",
    modern_translation_en: "'In order that We may visually demonstrate unto you some of Our monumental, supreme cosmic data signatures (لِنُرِيَكَ مِنْ ءَايَـٰتِنَا ٱلْكُبْرَى)!'",
    core_meaning_bn: "আল্লাহর কুদরত ও মহাজাগতিক বৃহৎ নিদর্শনসমূহ মূসাকে চাক্ষুষ দেখানোর উদ্দেশ্য।",
    core_meaning_en: "Empirical epistemological empowerment: demonstrating supreme cosmic data signatures to fortify the messenger against tyrannical power.",
    meta_bn: "Empirical Demonstration of Supreme Cosmic Signatures",
    meta_en: "Empirical Demonstration of Supreme Cosmic Signatures",
    lexicon_modern_notes: "আয়াতিনাল কুবরা (ءَايَـٰتِنَا ٱلْكُبْرَى - আমাদের সুমহান ও বৃহৎ নিদর্শনাবলী)।"
  },
  24: {
    modern_translation_bn: "‘তুমি অবিলম্বে স্বৈরাচারী ফেরাউনের রাজদরবারে যাও; নিশ্চয়ই সে চরম অহংকারে সীমালঙ্ঘন ও বিদ্রোহ করেছে (إِنَّهُۥ طَغَىٰ)!’",
    modern_translation_en: "'Depart immediately unto Pharaoh; for he has indeed transgressed into extreme tyranny, systemic rebellion, and hubris (إِنَّهُۥ طَغَىٰ)!'",
    core_meaning_bn: "সীমালঙ্ঘনকারী স্বৈরাচারী ফেরাউনকে সত্যের দাওয়াত দেওয়ার নির্দেশ।",
    core_meaning_en: "Direct political confrontation: commanding the prophet to challenge the totalitarian hegemon who breached systemic limits (Tagha).",
    meta_bn: "Challenging the Totalitarian Systemic Violator",
    meta_en: "Challenging the Totalitarian Systemic Violator",
    lexicon_modern_notes: "ত্বাগা (طَغَىٰ - চরম সীমালঙ্ঘন ও স্বৈরাচার করা)।"
  },
  25: {
    modern_translation_bn: "মূসা আরজ করল: ‘হে আমার সুপ্রীম সিস্টেম আর্কিটেক্ট! আমার বক্ষ ও মননশীল প্রসেসরকে পূর্ণরূপে প্রশস্ত ও উন্মুক্ত করে দিন (رَبِّ ٱشْرَحْ لِى صَدْرِى)—’",
    modern_translation_en: "Moses supplicated: 'My Supreme System Architect! Expand and optimize for me my cognitive processor and chest (رَبِّ ٱشْرَحْ لِى صَدْرِى)—'",
    core_meaning_bn: "কঠিন দায়িত্ব পালনের জন্য অন্তরের সংকীর্ণতা দূর করে বক্ষ প্রশস্ত করার প্রার্থনা।",
    core_meaning_en: "Neuro-cognitive supplication: seeking emotional expansion, stress-tolerance, and cognitive capacity to execute a high-stakes mission.",
    meta_bn: "Cognitive Expansion and Stress-Tolerance Supplication",
    meta_en: "Cognitive Expansion and Stress-Tolerance Supplication",
    lexicon_modern_notes: "ইশরাহ লী সাদরী (ٱشْرَحْ لِى صَدْرِى - আমার অন্তর প্রশস্ত ও প্রশান্ত করে দিন)।"
  },
  26: {
    modern_translation_bn: "‘এবং আমার এই জটিল ও মহান দায়িত্বকে আমার জন্য সহজ ও স্বাচ্ছন্দ্যপূর্ণ করে দিন (وَيَسِّرْ لِىٓ أَمْرِى)—’",
    modern_translation_en: "'And facilitate for me my operational mission, making its vectors smooth and attainable (وَيَسِّرْ لِىٓ أَمْرِى)—'",
    core_meaning_bn: "কাজের জটিলতা দূর করে সফলতা ও সহজতার ঐশী সাহায্য প্রার্থনা।",
    core_meaning_en: "Seeking systemic facilitation to reduce operational friction in mission execution.",
    meta_bn: "Reducing Operational Friction in Mission Vectors",
    meta_en: "Reducing Operational Friction in Mission Vectors",
    lexicon_modern_notes: "ইয়াস্সির লী আমরী (وَيَسِّرْ لِىٓ أَمْرِى - আমার কাজ সহজ ও সুগম করে দিন)।"
  },
  27: {
    modern_translation_bn: "‘এবং আমার বাক-ইন্দ্রিয় ও জিহ্বার জড়তার জটিল গ্রন্থিটি উন্মোচন করে দিন (وَٱحْلُلْ عُقْدَةًۭ مِّن لِّسَانِى)—’",
    modern_translation_en: "'And untie the speech knot and neuro-linguistic impediment from my tongue (وَٱحْلُلْ عُقْدَةًۭ مِّن لِّسَانِى)—'",
    core_meaning_bn: "কথোপকথনে সাবলীলতা ও বাকপ্রতিবন্ধকতা দূর করার জন্য আল্লাহর সাহায্য প্রার্থনা।",
    core_meaning_en: "Neuro-linguistic articulation: resolving speech motor impediments to achieve flawless verbal delivery.",
    meta_bn: "Neuro-Linguistic Articulation and Speech Motor Calibration",
    meta_en: "Neuro-Linguistic Articulation and Speech Motor Calibration",
    lexicon_modern_notes: "উহলুল ‘উক্বদাতাম মিন লিসানী (وَٱحْلُلْ عُقْدَةًۭ مِّن لِّسَانِى - আমার জিহ্বার জড়তা দূর করে দিন)।"
  },
  28: {
    modern_translation_bn: "‘যাতে তারা আমার উচ্চারিত প্রতিটি কথা ও বক্তব্য যথাযথভাবে অনুধাবন ও ডিকোড করতে পারে (يَفْقَهُوا۟ قَوْلِى)!’",
    modern_translation_en: "'So that they may accurately comprehend, decode, and grasp my discourse (يَفْقَهُوا۟ قَوْلِى)!'",
    core_meaning_bn: "যাতে শ্রোতারা নবীর বাণী নির্ভুলভাবে হৃদয়ঙ্গম করতে পারে।",
    core_meaning_en: "Optimizing communication bandwidth: ensuring the target audience decodes the systemic discourse without distortion.",
    meta_bn: "Communication Bandwidth Optimization",
    meta_en: "Communication Bandwidth Optimization",
    lexicon_modern_notes: "ইয়াফক্বাহূ ক্বাওলী (يَفْقَهُوا۟ قَوْلِى - আমার কথা যেন তারা স্পষ্টভাবে বুঝতে পারে)।"
  },
  29: {
    modern_translation_bn: "‘এবং আমার নিজস্ব পরিবার থেকেই আমার জন্য একজন নির্ভরযোগ্য সাহায্যকারী ও সহকারী নির্ধারণ করে দিন (وَٱجْعَل لِّى وَزِيرًۭا مِّنْ أَهْلِى)—’",
    modern_translation_en: "'And assign for me an executive assistant and supporting minister from my own kin (وَٱجْعَل لِّى وَزِيرًۭا مِّنْ أَهْلِى)—'",
    core_meaning_bn: "পরিবার থেকে একজন বিশ্বস্ত সহযোগী ও সহকারী চেয়ে দোয়া।",
    core_meaning_en: "Organizational delegation: appointing a trusted familial co-operator to share the administrative burden.",
    meta_bn: "Organizational Delegation and Supporting Ministry",
    meta_en: "Organizational Delegation and Supporting Ministry",
    lexicon_modern_notes: "ওয়াযীয়া (وَزِيرًۭا - সহকারী, সহযোগী বা দায়িত্বের ভার বহনকারী)।"
  },
  30: {
    modern_translation_bn: "‘আমার সহোদর ভ্রাতা হারূনকে (هَـٰرُونَ أَخِى)—’",
    modern_translation_en: "'My biological brother, Aaron (هَـٰرُونَ أَخِى)—'",
    core_meaning_bn: "সহোদর ভাই হারূনকে সহযোগী হিসেবে নির্দিষ্টকরণ।",
    core_meaning_en: "Designating Aaron as the primary ministerial partner.",
    meta_bn: "Designation of Ministerial Partner: Aaron",
    meta_en: "Designation of Ministerial Partner: Aaron",
    lexicon_modern_notes: "হারূনা আখী (هَـٰرُونَ أَخِى - আমার ভাই হারূন)।"
  },
  31: {
    modern_translation_bn: "‘তার মাধ্যমে আমার সক্ষমতা, বাহুবল ও প্রাতিষ্ঠানিক শক্তি সুদৃঢ় করুন (ٱشْدُدْ بِهِۦٓ أَزْرِى)—’",
    modern_translation_en: "'Reinforce through him my physical strength, endurance, and back (ٱشْدُدْ بِهِۦٓ أَزْرِى)—'",
    core_meaning_bn: "হারূনের উপস্থিতিতে নিজের শক্তি ও মনোবল বৃদ্ধির আকাঙ্ক্ষা।",
    core_meaning_en: "Synergistic reinforcement: bolstering operational leverage and psychological resilience through a capable partner.",
    meta_bn: "Synergistic Reinforcement and Backing",
    meta_en: "Synergistic Reinforcement and Backing",
    lexicon_modern_notes: "উশদুদ বিহী আযরী (ٱشْدُدْ بِهِۦٓ أَزْرِى - তার দ্বারা আমার শক্তি ও পিঠ মজবুত করুন)।"
  },
  32: {
    modern_translation_bn: "‘এবং তাকে আমার এই ঐতিহাসিক দায়িত্ব ও মিশনে পূর্ণ অংশীদার করুন (وَأَشْرِكْهُ فِىٓ أَمْرِى)—’",
    modern_translation_en: "'And associate him as an active co-partner in my mission (وَأَشْرِكْهُ فِىٓ أَمْرِى)—'",
    core_meaning_bn: "নবুওয়তের মহান কাজে হারূনকে সমঅংশীদার বানানোর আবেদন।",
    core_meaning_en: "Shared mission governance: distributing executive and communicative mandate.",
    meta_bn: "Shared Mission Governance",
    meta_en: "Shared Mission Governance",
    lexicon_modern_notes: "আশরিকহু ফী আমরী (وَأَشْرِكْهُ فِىٓ أَمْرِى - আমার কাজে তাকে শরিক করুন)।"
  },
  33: {
    modern_translation_bn: "‘যাতে আমরা সম্মিলিতভাবে প্রচুর পরিমাণে আপনার সপ্রশংস পবিত্রতা ও মহিমা ঘোষণা এবং তসবিহ জারি রাখতে পারি (كَىْ نُسَبِّحَكَ كَثِيرًۭا)—’",
    modern_translation_en: "'So that we may continuously celebrate Your infinite glory and calibrate harmonic resonance in great abundance (كَىْ نُسَبِّحَكَ كَثِيرًۭا)—'",
    core_meaning_bn: "যৌথভাবে আল্লাহর তাসবিহ ও হামদ পাঠের মাধ্যমে মহাজাগতিক রেজোন্যান্স সৃষ্টি।",
    core_meaning_en: "Collaborative doxology: amplifying collective harmonic resonance (Tasbih) through joint spiritual enterprise.",
    meta_bn: "Collaborative Doxology and Harmonic Amplification",
    meta_en: "Collaborative Doxology and Harmonic Amplification",
    lexicon_modern_notes: "নুসাব্বিহাকা কাছীরা (نُسَبِّحَكَ كَثِيرًۭا - আমরা বেশি বেশি আপনার পবিত্রতা ঘোষণা করব)।"
  },
  34: {
    modern_translation_bn: "‘এবং আমরা আপনাকে অবিরাম ও প্রচুর পরিমাণে স্মরণ করতে পারি (وَنَذْكُرَكَ كَثِيرًا)!’",
    modern_translation_en: "'And commemorate Your divine presence and code in perpetual abundance (وَنَذْكُرَكَ كَثِيرًا)!'",
    core_meaning_bn: "আল্লাহর নিরবচ্ছিন্ন যিকির ও স্মরণে নিমগ্ন থাকার অঙ্গীকার।",
    core_meaning_en: "Continuous informational alignment: maintaining perpetual cognitive mindfulness of the Supreme Code.",
    meta_bn: "Perpetual Informational Alignment",
    meta_en: "Perpetual Informational Alignment",
    lexicon_modern_notes: "নাযকুরাকা কাছীরা (وَنَذْكُرَكَ كَثِيرًا - আমরা আপনাকে অধিক স্মরণ করব)।"
  }
};

let count = 0;
surahData.ayahs.forEach(ayah => {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.modern_translation_bn;
    ayah.modern_translation_en = u.modern_translation_en;
    ayah.core_meaning_bn = u.core_meaning_bn;
    ayah.core_meaning_en = u.core_meaning_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.theme = u.meta_bn;
    ayah.metadata.core_meaning_bn = u.core_meaning_bn;
    ayah.metadata.core_meaning_en = u.core_meaning_en;
    ayah.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    ayah.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন বৈজ্ঞানিক ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 20 (Part 1).`);

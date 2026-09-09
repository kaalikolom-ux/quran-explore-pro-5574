const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/31.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "আলিফ-লাম-মীম (Alif-Lām-Mīm); এগুলো প্রজ্ঞাপূর্ণ বার্তার সংকেতবাহী বর্ণমালা।",
    en: "Alif, Lam, Meem. Disconnected foundational symbols of divine wisdom.",
    core_bn: "ঐশ্বরিক প্রজ্ঞার সংকেত",
    core_en: "Symbolic foundational letters of divine wisdom",
    meta_bn: "মানুষের মননশীলতাকে প্রজ্ঞাপূর্ণ বাণীর দিকে কেন্দ্রীভূত করার প্রারম্ভিক সংকেত।",
    meta_en: "Algorithmic herald preparing the conscious mind for profound philosophical and moral discourse.",
    lexicon: "الم (alif lām mīm): foundational symbolic letters."
  },
  2: {
    bn: "এগুলো হচ্ছে মহাবিজ্ঞান ও প্রজ্ঞাময় মহাবিশ্ব-গ্রন্থের (আল-কিতাবিল হাকীম - al-kitābi l-ḥakīm) তথ্যবহুল ও সুসংহত নিদর্শনাবলী।",
    en: "These are the data-dense verses of the profoundly wise and scientific Book.",
    core_bn: "প্রজ্ঞাময় কিতাবের অকাট্য সংকেত",
    core_en: "Data-dense verses of the profoundly wise divine Book",
    meta_bn: "কুরআনের প্রতিটি আয়াত বৈজ্ঞানিক যুক্তি ও পরম প্রজ্ঞার নিখুঁত সমন্বয়ে গঠিত।",
    meta_en: "The Quranic discourse is structured on foundational wisdom and empirical accuracy.",
    lexicon: "آيَاتُ الْكِتَابِ الْحَكِيمِ: verses of the wise Book."
  },
  3: {
    bn: "যা গঠনমূলক উৎকর্ষশীল সৎকর্মপরায়ণদের (লিল-মুহসিনীন - lil-muḥsinīn) জন্য সঠিক দিকনির্দেশনা ও পরম রহমত।",
    en: "As systematic guidance and transformative mercy for the proactive agents of excellence.",
    core_bn: "সৎকর্মশীলদের জন্য হেদায়াত ও রহমত",
    core_en: "Systemic guidance and divine mercy for agents of moral excellence",
    meta_bn: "যারা জীবনে সততা ও উৎকর্ষ বজায় রাখে, কুরআন তাদের জন্য পথপ্রদর্শক ও শান্তির উৎস।",
    meta_en: "Constructive moral practitioners experience scripture as a functional navigational compass and source of grace.",
    lexicon: "هُدًى وَرَحْمَةً (hudan wa-raḥmatan): guidance and mercy; لِّلْمُحْسِنِينَ: for doers of good/excellence."
  },
  4: {
    bn: "যারা সার্বক্ষণিক সংযোগ ও সালাত সুদৃঢ়ভাবে প্রতিষ্ঠা করে (ইউক্বীমূনা আস-সালাতা - yuqīmūna ṣ-ṣalāta), সম্পদের সুষম পরিশোধন ও যাকাত প্রদান করে (ইউ'তূনা আয-যাকাতা - yu'tūna z-zakāta), এবং চূড়ান্ত ভবিষ্যৎ আখেরাতের ব্যাপারে অবিচল প্রত্যয় পোষণ করে (বিল-আখিরাতি হুম ইয়ূক্বিনূন - bil-ākhirati hum yūqinūn)।",
    en: "Who establish regular spiritual connectivity (as-salah), render the purifying developmental dues (az-zakah), and maintain absolute empirical conviction in the ultimate accountability of the Hereafter.",
    core_bn: "সালাত, যাকাত ও পরকালের প্রতি অটল প্রত্যয়",
    core_en: "Continuous spiritual alignment, economic equity, and profound certainty in the Hereafter",
    meta_bn: "নিয়মিত সালাত, অর্থনৈতিক সমবণ্টন এবং ভবিষ্যতের দায়বদ্ধতা—এই ত্রিমাত্রিক ভিত্তির ওপরই সফল জীবন প্রতিষ্ঠিত।",
    meta_en: "Spiritual connection, socioeconomic justice, and future accountability form the core pillars of character.",
    lexicon: "يُقِيمُونَ الصَّلَاةَ: establish connection; يُؤْتُونَ الزَّكَاةَ: give purifying dues; يُوقِنُونَ: have certainty."
  },
  5: {
    bn: "তারাই তাদের প্রতিপালকের পক্ষ থেকে প্রাপ্ত নির্ভুল হেদায়াত ও সুপথের ওপর প্রতিষ্ঠিত; এবং তারাই সামগ্রিক কল্যাণ ও চূড়ান্ত সাফল্য অর্জনকারী (আল-মুফলিহূন - al-mufliḥūn)।",
    en: "Those are grounded upon verified guidance from their Sustainer, and it is they who are truly triumphant.",
    core_bn: "সুপথে প্রতিষ্ঠা ও চূড়ান্ত বিজয়",
    core_en: "Firm footing upon divine guidance and ultimate sustainable success",
    meta_bn: "স্রষ্টার দেখানো নীতিমালার ওপর যারা অবিচল থাকে, তাদের পার্থিব ও পরকালীন সাফল্য সুনিশ্চিত।",
    meta_en: "Living in harmony with verified cosmic law ensures long-term systemic triumph.",
    lexicon: "عَلَىٰ هُدًى: upon guidance; الْمُفْلِحُونَ (al-mufliḥūna): the prosperous/successful."
  },
  7: {
    bn: "আর যখন তার সমীপে আমাদের সুস্পষ্ট আয়াতসমূহ আবৃত্তি করা হয়, তখন সে চরম অহংকারে মুখ ফিরিয়ে নেয় (ওয়াল্লা মুস্তাকবিরান - wallā mustakbiran), যেন সে তা শুনতেই পায়নি, যেন তার উভয় কর্ণে রয়েছে ভারী বধিরতা বা প্রতিরোধক ছিপি (ফী উযুনাইহি ওয়াক্বরা - fī udhunayhi waqrā); অতএব তাকে এক তীব্র যন্ত্রণাদায়ক শাস্তির সংবাদ দাও।",
    en: "And when Our empirical verses are recited to him, he turns away arrogantly as if he never perceived them, as though there were an acoustic obstruction sealing his ears; so announce to him an excruciating retribution.",
    core_bn: "অহংকারবশত সত্য শ্রবণ না করার ভান ও অবধারিত শাস্তি",
    core_en: "Arrogant psychological rejection pretending deafness to empirical truth",
    meta_bn: "সত্যকে উপেক্ষা করার অহংকারী প্রবণতা মানুষের বিচারবুদ্ধিকে ধীরে ধীরে সম্পূর্ণ বধির করে দেয়।",
    meta_en: "Willful cognitive blindness and simulated deafness toward evidence guarantee systemic ruin.",
    lexicon: "مُسْتَكْبِرًا (mustakbiran): arrogantly; وَقْرًا (waqran): heaviness/deafness; عَذَابٍ أَلِيمٍ: painful punishment."
  },
  14: {
    bn: "আর আমরা মানুষকে তার পিতা-মাতার প্রতি দায়িত্বশীল সদ্ব্যবহারের অমোঘ নির্দেশ দিয়েছি; তার মা তাকে গর্ভে ধারণ করেছে শারীরিক দুর্বলতা ও ক্লান্তির ওপর ক্রমাগত ক্ষয় সহ্য করে (ওয়াহনান 'আলা ওয়াহন - wahnan 'alā wahn), এবং তার পূর্ণ দুধ ছাড়ানো ও পুষ্টির মেয়াদ দুই বছরে সম্পন্ন হয় (ফিসালুহু ফী 'আমাইন - fiṣāluhu fī 'āmayn); নির্দেশ দেওয়া হয়েছে: 'আমার প্রতি কৃতজ্ঞ হও এবং তোমার পিতা-মাতার প্রতিও; আর আমারই সমীপে তোমাদের চূড়ান্ত প্রত্যাবর্তনস্থল।'",
    en: "And We have enjoined upon human beings filial benevolence toward parents; his mother bore him through biological strain upon physical exhaustion, and his nutritional weaning completes in two years: 'Express gratitude unto Me and unto your parents; unto Me is the ultimate destination.'",
    core_bn: "মাতৃত্বের অপরিসীম ত্যাগ, দু'বছরের দুগ্ধপান ও পিতা-মাতার প্রতি কৃতজ্ঞতা",
    core_en: "Maternal physiological sacrifice during gestation, two-year nutritional weaning cycle, and mandate of gratitude",
    meta_bn: "গর্ভধারণের জৈবিক ধকল এবং দুই বছর বয়স পর্যন্ত মাতৃদুগ্ধের অপরিহার্য পুষ্টিদান বিজ্ঞানের নিখুঁত বর্ণনা ও কৃতজ্ঞতার দাবিদার।",
    meta_en: "The physiological toll of pregnancy and the optimal 24-month lactation window highlight biological imperatives of filial gratitude.",
    lexicon: "وَهْنًا عَلَىٰ وَهْنٍ (wahnan 'alā wahn): weakness upon weakness; فِصَالُهُ (fiṣāluhu): his weaning; عَامَيْنِ: two years."
  },
  15: {
    bn: "আর তারা দুজন যদি তোমার সাথে এমন কোনো কিছুকে আমার অংশীদার সাব্যস্ত করার জন্য চাপ প্রয়োগ বা লড়াই করে (জাহাদাকা - jāhadāka) যার পেছনে তোমার কোনো বস্তুনিষ্ঠ বৈজ্ঞানিক জ্ঞান নেই, তবে তাদের সেই বিষয়ে আনুগত্য কোরো না; কিন্তু পার্থিব জীবনে তাদের সাথে যথাযথ সদাচরণ ও সৌজন্য বজায় রেখে সাহচর্য দাও (মা'রূফা - ma'rūfā); এবং যে ব্যক্তি একাগ্রচিত্তে আমার অভিমুখী হয়েছে তার পথের অনুগমন করো; অতঃপর আমারই সমীপে তোমাদের সকলের প্রত্যাবর্তন, তখন তোমরা যা বাস্তব জীবনে অনুশীলন করতে সে সম্পর্কে আমি তোমাদের পুঙ্খানুপুঙ্খ অবহিত করব।",
    en: "But if they endeavor aggressively to make you associate with Me that of which you possess zero empirical knowledge, do not obey them; yet accompany them in this worldly life with dignified kindness and equity, and follow the trajectory of those who turn penitently toward Me; then unto Me is your collective return, and I will thoroughly inform you of what you used to practice.",
    core_bn: "ভিত্তিহীন দাবিতে অবাধ্যতা অথচ পার্থিব সদ্ব্যবহার বজায় রাখা",
    core_en: "Refusing irrational ideological pressure while sustaining compassionate filial companionship",
    meta_bn: "আকিদার ক্ষেত্রে আপসহীন থাকা সত্ত্বেও পিতা-মাতার সাথে পার্থিব জীবনে সর্বোচ্চ মানবিক ভদ্রতা বজায় রাখা এক ভারসাম্যপূর্ণ নৈতিক শিক্ষা।",
    meta_en: "Preserving intellectual integrity against parental pressure while maintaining warm filial companionship illustrates ethical nuance.",
    lexicon: "جَاهَدَاكَ: they strive with you; فَلَا تُطِعْهُمَا: do not obey them; مَعْرُوفًا (ma'rūfan): with appropriate kindness."
  },
  17: {
    bn: "'হে আমার প্রিয় বৎস! তুমি সার্বক্ষণিক সংযোগ ও সালাত প্রতিষ্ঠা করো (আক্বিমিস সালাতা - aqimi ṣ-ṣalāta), সার্বজনীন কল্যাণ ও ন্যায়ের নির্দেশ দাও (ওয়া'মুর বিল-মা'রূফ - wa'mur bi-l-ma'rūf), যাবতীয় অন্যায় ও অকল্যাণ থেকে মানুষকে নিবৃত্ত করো (ওয়ানহা 'আনিল মুনকার - wanha 'ani l-munkar), এবং তোমার ওপর যে কোনো বিপদ-বিপর্যয় আপতিত হোক না কেন তাতে অবিচল ধৈর্য ও স্থৈর্য ধারণ করো; নিশ্চয়ই এগুলো হচ্ছে চরিত্রের সবচেয়ে দৃঢ় সংকল্প ও পরম সাহসির কাজ (মিন 'আযমিল উমূর - min 'azmi l-umūr)।'",
    en: "'O my dear son! Establish regular spiritual connectivity (as-salah), advocate constructive virtue, forbid systemic harm, and endure with steadfast resilience whatever adversity strikes you; indeed, all of that constitutes the most resolute hallmarks of character.'",
    core_bn: "লুকমানের উপদেশ: সালাত, সৎকাজে আদেশ, মন্দ কাজে নিষেধ ও ধৈর্য",
    core_en: "Luqman's pedagogical paradigm: prayer, ethical advocacy, proscribing harm, and resolute resilience",
    meta_bn: "সমাজ সংস্কারের দায়িত্ব নিলে প্রতিকূলতা আসবেই; তাই সৎকাজের নির্দেশের পাশাপাশি অবিচল ধৈর্য ধারণ করা বীরত্বের লক্ষণ।",
    meta_en: "Proactive social reform inevitably encounters friction; steadfast resilience forms an indispensable foundation of character.",
    lexicon: "أَقِمِ الصَّلَاةَ: establish prayer; أْمُرْ بِالْمَعْرُوفِ: enjoin good; انْهَ عَنِ الْمُنكَرِ: forbid evil; عَزْمِ الْأُمُورِ: matters of determination."
  },
  19: {
    bn: "'আর তোমার পদচারণায় ও চলাফেরায় ভারসাম্যপূর্ণ মধ্যম পন্থা অবলম্বন করো (ওয়াক্বসিদ ফী মাশয়িক - waqṣid fī mashyika), এবং তোমার কণ্ঠস্বরের তীব্রতাকে পরিমিত ও মার্জিত রাখো (ওয়াগদ্বুদ্ব মিন সাউতিক - waghḍuḍ min ṣawtika); নিশ্চয়ই সমস্ত শব্দের মধ্যে সবচেয়ে শ্রুতিকটু ও কর্কশ হলো গাধার উচ্চৈঃস্বর চিৎকার।'",
    en: "'And maintain balanced moderation in your walking gait, and lower your acoustic vocal volume; indeed, the most jarring and uncalibrated of all sounds is the dissonant braying of donkeys.'",
    core_bn: "চলাফেরায় মার্জিত ভারসাম্য ও কণ্ঠস্বরের তীব্রতা নিয়ন্ত্রণ",
    core_en: "Biomechanical moderation in walking gait and acoustic voice modulation against dissonant noise",
    meta_bn: "উদ্ধতভাবে না হেঁটে শালীনভাবে হাঁটা এবং চিৎকার পরিহার করে ভদ্রস্বরে কথা বলা একজন আদর্শ মানুষের ভূষণ।",
    meta_en: "Acoustic decibel moderation and biomechanical composure reflect inner emotional and intellectual discipline.",
    lexicon: "اقْصِدْ فِي مَشْيِكَ: be moderate in your pace; اغْضُضْ مِن صَوْتِكَ: lower your voice; صَوْتُ الْحَمِيرِ: voice/braying of donkeys."
  },
  24: {
    bn: "আমরা তাদেরকে ক্ষণস্থায়ী কিছু কালের জন্য সামান্য ভোগসম্ভার উপভোগ করতে দেব; অতঃপর তাদেরকে এক চরম দুঃসহ, ঘন ও নিরেট শাস্তির (আযাবিন গালীয - 'adhābin ghalīẓ) মুখে পতিত হতে সম্পূর্ণ বাধ্য করব।",
    en: "We grant them fleeting material enjoyment for a brief interval; then We shall drive them inexorably into an intensely dense and crushing retribution.",
    core_bn: "ক্ষণস্থায়ী ভোগ বনাম নিরেট ভারী শাস্তি",
    core_en: "Fleeting material indulgence inevitably terminating in dense, inescapable retribution",
    meta_bn: "পার্থিব ক্ষণস্থায়ী ভোগ কখনোই কাউকে অবধারিত কর্মফলের ভারী শাস্তি থেকে বাঁচাতে পারে না।",
    meta_en: "Temporary worldly indulgences quickly expire, leading directly into heavy gravitational retribution.",
    lexicon: "نُمَتِّعُهُمْ قَلِيلًا: We grant them brief enjoyment; نَضْطَرُّهُمْ: We drive/force them; عَذَابٍ غَلِيظٍ (ghalīẓin): severe/dense punishment."
  }
};

let count = 0;
for (const ayah of surah.ayahs) {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    if (u.core_bn) ayah.core_meaning_bn = u.core_bn;
    if (u.core_en) ayah.core_meaning_en = u.core_en;
    if (u.meta_bn) ayah.meta_bn = u.meta_bn;
    if (u.meta_en) ayah.meta_en = u.meta_en;
    if (u.lexicon) {
      ayah.lexicon_modern_notes = u.lexicon;
    }
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 31.`);

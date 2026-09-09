const fs = require('fs');
const path = require('path');

function updateSurah(surahNum, updates) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${surahNum}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let count = 0;
  data.ayahs.forEach(a => {
    if (updates[a.ayah]) {
      const u = updates[a.ayah];
      a.modern_translation_bn = u.bn;
      a.modern_translation_en = u.en;
      if (u.lexicon) a.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.core_meaning_bn = u.core_bn;
      if (u.core_en) a.core_meaning_en = u.core_en;
      if (!a.metadata) a.metadata = {};
      a.metadata.consistency_4_82 = true;
      if (u.lexicon) a.metadata.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.metadata.core_meaning_bn = u.core_bn;
      if (u.core_en) a.metadata.core_meaning_en = u.core_en;
      count++;
    }
  });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Surah ${surahNum}: successfully updated ${count} ayahs.`);
}

// ==========================================
// Surah 81: At-Takwir (29 ayahs)
// ==========================================
const s81 = {
  1: {
    bn: "যখন সূর্যকে তার উজ্জ্বল মহাজাগতিক পরিমণ্ডলসহ সংকুচিত ও গুটিয়ে ফেলা হবে (ইযাশ শামসু কুওওয়িরাত - idhā sh-shamsu kuwwirat),",
    en: "When the sun is compacted, wrapped up and loses its radiant equilibrium (idhā sh-shamsu kuwwirat),",
    lexicon: "Root ك-و-ر (k-w-r): wrapping, spherical folding, collapse of stellar radiation.",
    core_bn: "যখন সূর্যকে গুটিয়ে সংকুচিত করা হবে,",
    core_en: "When the sun is folded up and darkened,"
  },
  2: {
    bn: "এবং যখন দূরবর্তী নক্ষত্রপুঞ্জ তাদের ঔজ্জ্বল্য হারিয়ে খসে পড়বে ও বিদীর্ণ হবে (ওয়া-ইযান নুজূমুন কাদারাাত - wa-idhā n-nujūmu nkadarat),",
    en: "And when the stars lose their luminescence and scatter in entropic decay (wa-idhā n-nujūmu nkadarat),",
    lexicon: "Root ك-د-ر (k-d-r): losing clarity and light, dispersal of stellar mass.",
    core_bn: "এবং যখন নক্ষত্রগুলো নিভে খসে পড়বে,",
    core_en: "And when the stars fall dispersing,"
  },
  3: {
    bn: "এবং যখন সুবিশাল পর্বতমালাকে স্বস্থান হতে বিচ্যুত ও চূর্ণবিচূর্ণ করে সঞ্চালিত করা হবে (ওয়া-ইযাল জিবা-লু সুইয়্যিরাত - wa-idhā l-jibālu suyyirat),",
    en: "And when the towering mountains are mobilized and pulverized into dust (wa-idhā l-jibālu suyyirat),",
    lexicon: "Root س-ي-ر (s-y-r): kinetic displacement of geological structures.",
    core_bn: "এবং যখন পর্বতসমূহকে চলমান করা হবে,",
    core_en: "And when the mountains are set in motion,"
  },
  4: {
    bn: "এবং যখন দশ মাসের মূল্যবান গর্ভবতী উষ্ট্রীসমূহ ও পরম প্রিয় সম্পদসমূহ সম্পূর্ণ উপেক্ষিত ও পরিত্যক্ত হবে (ওয়া-ইযাল ‘ইশা-রু ‘উত্তিলাত - wa-idhā l-‘ishāru ‘uṭṭilat),",
    en: "And when the most prized pregnant camels and treasured biological assets are utterly neglected (wa-idhā l-‘ishāru ‘uṭṭilat),",
    lexicon: "Root ع-ش-ر ('-sh-r): ten-month pregnant camels; ع-ط-ل ('-ṭ-l): complete abandonment.",
    core_bn: "এবং যখন গর্ভবতী উট ও প্রিয় সম্পদ উপেক্ষিত হবে,",
    core_en: "And when full-term she-camels are neglected,"
  },
  5: {
    bn: "এবং যখন বন্য শ্বাপদ প্রাণীকুল চরম আতঙ্কে একত্রিত ও সমবেত হবে (ওয়া-ইযাল উহূশু হুশিরাত - wa-idhā l-wuḥūshu ḥushirat),",
    en: "And when wild predatory animals are gathered together in collective bewilderment (wa-idhā l-wuḥūshu ḥushirat),",
    lexicon: "Root و-ح-ش (w-ḥ-sh): feral beasts; ح-ش-ر (ḥ-sh-r): herding and assembly under crisis.",
    core_bn: "এবং যখন বন্য প্রাণীদের সমবেত করা হবে,",
    core_en: "And when wild beasts are gathered,"
  },
  6: {
    bn: "এবং যখন মহাসমুদ্রসমূহকে উত্তাল অগ্নিকুণ্ডের ন্যায় স্ফীত ও প্রজ্জ্বলিত করা হবে (ওয়া-ইযাল বিহা-রু সুজ্জিরাত - wa-idhā l-biḥāru sujjirat),",
    en: "And when the oceanic reservoirs boil over and surge into blazing hydrothermal fury (wa-idhā l-biḥāru sujjirat),",
    lexicon: "Root س-ج-ر (s-j-r): boiling overflow, ignition of oceanic expanses.",
    core_bn: "এবং যখন সাগরসমূহকে প্রজ্বলিত ও উত্তাল করা হবে,",
    core_en: "And when the seas are set on fire,"
  },
  7: {
    bn: "এবং যখন মানবাত্মাসমূহকে তাদের স্ব স্ব পুনর্গঠিত দেহ ও অনুরূপ কর্মসঙ্গীদের সাথে মিলিত করা হবে (ওয়া-ইযান নুফূসু যুওবিজাত - wa-idhā n-nufūsu zuwwijat),",
    en: "And when conscious souls are reunited with their reconstituted physical forms and moral peers (wa-idhā n-nufūsu zuwwijat),",
    lexicon: "Root ز-و-ج (z-w-j): pairing, conjoining consciousness with its corporeal form.",
    core_bn: "এবং যখন আত্মাসমূহকে জোড়ায় জোড়ায় মিলিত করা হবে,",
    core_en: "And when souls are paired,"
  },
  8: {
    bn: "এবং যখন জীবন্ত সমাহিত কন্যা সন্তানকে সরাসরি জিজ্ঞাসা করা হবে (ওয়া-ইযাল মাও’ঊদাতু সু’ইলাত - wa-idhā l-maw’ūdatu su’ilat),",
    en: "And when the female infant buried alive is interrogated (wa-idhā l-maw’ūdatu su’ilat),",
    lexicon: "Root و-أ-د (w-'-d): burying alive in infancy; historical critique of female infanticide.",
    core_bn: "এবং যখন জীবন্ত প্রোথিত কন্যাকে প্রশ্ন করা হবে,",
    core_en: "And when the girl child buried alive is asked,"
  },
  9: {
    bn: "কোন অপরাধে তাকে এমন নির্মমভাবে হত্যা করা হয়েছিল (বি-আইয়্যি যামবিন কুতিলাত - bi-ayyi dhanbin qutilat)?",
    en: "For what crime or sin was she unjustly extinguished (bi-ayyi dhanbin qutilat)?",
    lexicon: "Root ذ-ن-ب (dh-n-b): transgression; ق-ت-ل (q-t-l): taking human life.",
    core_bn: "কোন অপরাধে তাকে হত্যা করা হয়েছিল?",
    core_en: "For what sin she was killed?"
  },
  10: {
    bn: "এবং যখন প্রত্যেকের কর্মলিপির সংরক্ষিত রেজিস্টার উন্মুক্ত ও প্রকাশিত করা হবে (ওয়া-ইযাস সুহুফু নুশিরাত - wa-idhā ṣ-ṣuḥufu nushirat),",
    en: "And when the codified records of all human actions are laid wide open (wa-idhā ṣ-ṣuḥufu nushirat),",
    lexicon: "Root ص-ح-ف (ṣ-ḥ-f): codified leaves; ن-ش-ر (n-sh-r): open dissemination.",
    core_bn: "এবং যখন আমলনামা উন্মোচিত করা হবে,",
    core_en: "And when the pages are laid open,"
  },
  11: {
    bn: "এবং যখন আকাশমণ্ডলকে তার স্থান হতে উন্মোচিত ও উন্মুক্ত করে খসিয়ে দেওয়া হবে (ওয়া-ইযাস সামা-উ কুশিতাাত - wa-idhā s-samā’u kushiṭat),",
    en: "And when the celestial veil is stripped away and exposed (wa-idhā s-samā’u kushiṭat),",
    lexicon: "Root ك-ش-ط (k-sh-ṭ): stripping off outer layer, exposing cosmic depth.",
    core_bn: "এবং যখন আকাশমণ্ডল অপসারিত করা হবে,",
    core_en: "And when the sky is stripped away,"
  },
  12: {
    bn: "এবং যখন জাহান্নামের প্রজ্বলিত অগ্নিকুণ্ডকে চূড়ান্ত তাপে উত্তপ্ত করা হবে (ওয়া-ইযাল জাহীমু সু‘‘ইরাত - wa-idhā l-jaḥīmu su‘‘irat),",
    en: "And when the thermodynamic inferno of Hell is stoked to peak intensity (wa-idhā l-jaḥīmu su‘‘irat),",
    lexicon: "Root س-ع-ر (s-'-r): stoking combustion to maximum energy density.",
    core_bn: "এবং যখন জাহান্নামকে প্রজ্বলিত করা হবে,",
    core_en: "And when Hellfire is set ablaze,"
  },
  13: {
    bn: "এবং যখন জান্নাতকে মুত্তাকীদের অতীব নিকটবর্তী করা হবে (ওয়া-ইযাল জান্নাতু উযলিফাত - wa-idhā l-jannatu uzlifat),",
    en: "And when Paradise is brought into proximate perceptual reality (wa-idhā l-jannatu uzlifat),",
    lexicon: "Root ز-ل-ف (z-l-f): proximity, bringing near without spatial delay.",
    core_bn: "এবং যখন জান্নাতকে নিকটবর্তী করা হবে,",
    core_en: "And when Paradise is brought near,"
  },
  14: {
    bn: "তখন প্রতিটি সত্তা স্পষ্টভাবে অবগত হবে সে নিজের সাথে কী উপস্থিত করেছে ( ‘আলিমাত নাফসুম মা- আহদারাত - ‘alimat nafsun mā aḥḍarat)।",
    en: "Then every conscious soul shall clearly realize what lifetime actions it has brought forth (ʿalimat nafsun mā aḥḍarat).",
    lexicon: "Root ح-ض-ر (ḥ-ḍ-r): bringing into physical presence, total transparency.",
    core_bn: "প্রত্যেক আত্মা জেনে নেবে সে কী উপস্থিত করেছে।",
    core_en: "A soul will know what it has brought with it."
  },
  15: {
    bn: "অতএব আমি শপথ করছি সেই মহাজাগতিক নক্ষত্র ও গ্রহপুঞ্জের, যা আপন কক্ষপথে প্রতিনিবৃত্ত ও বিপরীতমুখী গতিশীল হয় (ফা-লা- উকসিমু বিল-খুন্নাস - fa-lā uqsimu bil-khunnas),",
    en: "Nay, I call to witness the celestial bodies that retrograde in their orbital paths (fa-lā uqsimu bil-khunnas),",
    lexicon: "Root خ-ن-س (kh-n-s): retrograde orbital motion, receding from sight.",
    core_bn: "অতএব আমি শপথ করছি পশ্চাদপসরণকারী গ্রহ-নক্ষত্রের,",
    core_en: "So I swear by the retreating stars,"
  },
  16: {
    bn: "যা নিজ গতিপথে দ্রুত ধাবিত হয় এবং মহাকাশের ধূলি ও বস্তু ঝেড়ে মুছে আত্মগোপন করে (আল-জাওয়া-রিল কুন্নাস - al-jawāri l-kunnas),",
    en: "Those that swiftly sweep their orbits clean and disappear into cosmic depth (al-jawāri l-kunnas),",
    lexicon: "Root ج-ر-ي (j-r-y): orbital course; ك-ن-س (k-n-s): sweeping clean, gravitational clearance.",
    core_bn: "যা গতিশীল থাকে এবং কক্ষপথ পরিষ্কার করে অদৃশ্য হয়,",
    core_en: "Those that run their course and disappear,"
  },
  17: {
    bn: "এবং শপথ রজনীর, যখন তা বিদায় নেয় ও তার অন্ধকার ক্রমেই অপসৃত হয় (ওয়াল-লাইলি ইযা- ‘আস‘আস - wal-layli idhā ‘as‘as),",
    en: "And by the night as it recedes and departs in its shadows (wal-layli idhā ‘as‘as),",
    lexicon: "Root ع-س-ع-س ('-s-'-s): departure of night, transition of diurnal shadows.",
    core_bn: "এবং রাতের শপথ, যখন তা শেষ হয়ে যায়,",
    core_en: "And by the night as it departs,"
  },
  18: {
    bn: "এবং শপথ ভোরের, যখন তা আলোকের সঞ্চারে সজীব নিঃশ্বাস গ্রহণ করে (ওয়াস-সুবহি ইযা- তানাফ্ফাস - waṣ-ṣubḥi idhā tanaffas),",
    en: "And by the dawn as it breathes and expands with atmospheric illumination (waṣ-ṣubḥi idhā tanaffas),",
    lexicon: "Root ن-ف-س (n-f-s): rhythmic breathing, diffusion of solar photons at dawn.",
    core_bn: "এবং প্রভাতের শপথ, যখন তা আলোকোজ্জ্বল নিঃশ্বাস ফেলে,",
    core_en: "And by the dawn when it breathes,"
  },
  19: {
    bn: "নিশ্চয়ই এই কুরআন এক সম্মানিত মহিমান্বিত দূতের আনীত বাণী (ইন্নাহূ লাকাওলু রাসূলিন কারীম - innahū la-qawlu rasūlin karīm),",
    en: "Indeed, this revelation is the word conveyed by an honored, noble emissary (innahū la-qawlu rasūlin karīm),",
    lexicon: "Root ر-س-ل (r-s-l): divine ambassadorship; ك-ر-م (k-r-m): intrinsic nobility.",
    core_bn: "নিশ্চয়ই এটি এক সম্মানিত রাসূলের বাণী,",
    core_en: "Indeed, it is a word conveyed by a noble messenger,"
  },
  20: {
    bn: "যিনি মহাক্ষমতাবান, এবং আরশের অধিপতির সমীপে অত্যন্ত মর্যাদাবান ও সুপ্রতিষ্ঠিত (যী কুওওয়াতিন ‘ইনদা যিল-‘আরশি মাকীন - dhī quwwatin ‘inda dhi l-‘arshi makīn),",
    en: "Possessor of mighty ontological strength, securely stationed before the Lord of the Cosmic Throne (dhī quwwatin ‘inda dhi l-‘arshi makīn),",
    lexicon: "Root م-ك-ن (m-k-n): firm station, high authority in cosmic hierarchy.",
    core_bn: "যিনি শক্তিশালী এবং আরশের মালিকের কাছে মর্যাদাবান,",
    core_en: "Possessor of power, honored with the Lord of the Throne,"
  },
  21: {
    bn: "যাঁর নির্দেশ ঊর্ধ্বজগতে মান্য করা হয় এবং যিনি পরম বিশ্বস্ত ও আমানতদার (মুতা-‘ইন ছাম্মা আমীন - muṭā‘in thamma amīn),",
    en: "Obeyed therein among celestial ranks, and immutably trustworthy (muṭā‘in thamma amīn),",
    lexicon: "Root ط-و-ع (ṭ-w-'): voluntary obedience; أ-م-ن ('-m-n): absolute integrity.",
    core_bn: "সেখানে তিনি মান্যবর ও বিশ্বস্ত,",
    core_en: "Obeyed there and trustworthy,"
  },
  22: {
    bn: "এবং তোমাদের দীর্ঘদিনের সঙ্গী মুহাম্মদ কোনো অপ্রকৃতিস্থ বা উন্মাদ ব্যক্তি নন (ওয়া-মা- সা-হিবুকুম বি-মাজনূন - wa-mā ṣāḥibukum bi-majnūn),",
    en: "And your companion Muhammad is not intellectually impaired or insane (wa-mā ṣāḥibukum bi-majnūn),",
    lexicon: "Root ج-ن-ن (j-n-n): mental obscuration; defense of the Prophet's cognitive clarity.",
    core_bn: "এবং তোমাদের সঙ্গী উন্মাদ নন,",
    core_en: "And your companion is not mad,"
  },
  23: {
    bn: "এবং তিনি অবশ্যই সেই দূতকে স্পষ্ট ও উন্মুক্ত দিগন্তে স্বচক্ষে প্রত্যক্ষ করেছেন (ওয়া-লাকাদ রা’আ-হু বিল-উফুকিল মুবীন - wa-laqad ra’āhu bil-ufuqi l-mubīn),",
    en: "And he indeed observed him clearly on the manifest celestial horizon (wa-laqad ra’āhu bil-ufuqi l-mubīn),",
    lexicon: "Root أ-ف-ق ('-f-q): astronomical horizon; ب-ي-ن (b-y-n): clear empirical visibility.",
    core_bn: "এবং তিনি তাকে স্পষ্ট দিগন্তে প্রত্যক্ষ করেছেন,",
    core_en: "And he certainly saw him on the clear horizon,"
  },
  24: {
    bn: "এবং তিনি অদৃশ্যের ঐশী সত্য প্রচারের বিষয়ে কোনোভাবেই কৃপণ নন (ওয়া-মা- হুওয়া ‘আলাল গাইবি বিদানী-ন - wa-mā huwa ‘alā l-ghaybi bi-ḍanīn),",
    en: "And he is not withholding or stingy concerning the knowledge of the unseen realm (wa-mā huwa ‘alā l-ghaybi bi-ḍanīn),",
    lexicon: "Root ض-ن-ن (ḍ-n-n): stinginess; unreserved transmission of divine guidance.",
    core_bn: "এবং তিনি অদৃশ্য বিষয়ে কৃপণ নন,",
    core_en: "And he is not a withholder of the unseen,"
  },
  25: {
    bn: "এবং এই মহাগ্রন্থ কোনো বিতাড়িত ও অভিশপ্ত শয়তানের প্ররোচনাপূর্ণ উক্তি নয় (ওয়া-মা- হুওয়া বিকাউলি শায়তা-নির রাজীম - wa-mā huwa bi-qawli shayṭānin rajīm)।",
    en: "Nor is this the utterance of an outcast, entropic demonic force (wa-mā huwa bi-qawli shayṭānin rajīm).",
    lexicon: "Root ر-ج-م (r-j-m): cast out, expelled from universal truth.",
    core_bn: "এবং এটি বিতাড়িত শয়তানের কথা নয়।",
    core_en: "And it is not the word of a cursed devil."
  },
  26: {
    bn: "অতএব সত্যের এমন অকাট্য প্রমাণের পর তোমরা কোন বিভ্রান্তির পথে প্রস্থান করছ (ফা-আইনা তাযহাবূন - fa-ayna tadhhabūn)?",
    en: "Whither then are you departing in cognitive blindness (fa-ayna tadhhabūn)?",
    lexicon: "Root ذ-ه-ب (dh-h-b): logical deviation, walking away from established truth.",
    core_bn: "অতএব তোমরা কোন দিকে যাচ্ছ?",
    core_en: "So where are you going?"
  },
  27: {
    bn: "এই মহাগ্রন্থ তো সমগ্র বিশ্বজগতের মানুষের জন্য কেবল এক অবধারিত স্মারক ও উপদেশ (ইন হুওয়া ইল্লা- যিকরুল লিল-‘আ-লামীন - in huwa illā dhikrul lil-‘ālamīn),",
    en: "This is nothing less than a universal reminder for all rational entities in the cosmos (in huwa illā dhikrul lil-‘ālamīn),",
    lexicon: "Root ذ-ك-ر (dh-k-r): cognitive reminder; ع-ل-م ('-l-m): universal conscious realms.",
    core_bn: "এটি তো বিশ্বজগতের জন্য এক মহা উপদেশ ছাড়া আর কিছুই নয়,",
    core_en: "It is but a reminder to the worlds,"
  },
  28: {
    bn: "তোমাদের মধ্যে যে ব্যক্তি সত্য ও ন্যায়ের সরল পথে সুদৃঢ় থাকতে ইচ্ছা পোষণ করে তার জন্য (লিমান শা-আ মিনকুম আই ইয়াসতাকীম - li-man shā’a minkum ay yastaqīm)।",
    en: "For whoever among you wills to adhere to the straight, balanced trajectory (li-man shā’a minkum ay yastaqīm).",
    lexicon: "Root ق-و-م (q-w-m): straightness, dynamic balance on truth.",
    core_bn: "তোমাদের মধ্যে যে সোজা পথে চলতে চায় তার জন্য।",
    core_en: "To whoever among you wills to go straight."
  },
  29: {
    bn: "আর তোমরা কোনো ইচ্ছা পোষণ করতে পার না, যদি না বিশ্বজগতের প্রতিপালক আল্লাহ তা অনুমোদন করেন (ওয়া-মা- তাশা-ঊনা ইল্লা- আই ইয়াশা-আল্লা-হু রাব্বুল ‘আ-লামীন - wa-mā tashā’ūna illā ay yashā’allāhu rabbu l-‘ālamīn)।",
    en: "And you cannot will anything unless Allah, the Sustainer of all existence, wills it (wa-mā tashā’ūna illā ay yashā’allāhu rabbu l-‘ālamīn).",
    lexicon: "Root ش-ي-أ (sh-y-'): human volitional capacity existing strictly within universal divine parameters.",
    core_bn: "আর তোমরা ইচ্ছা করতে পার না, যতক্ষণ না জগতসমূহের প্রতিপালক আল্লাহ ইচ্ছা করেন।",
    core_en: "And you will not except that Allah wills - Lord of the worlds."
  }
};

// ==========================================
// Surah 82: Al-Infitar (19 ayahs)
// ==========================================
const s82 = {
  1: {
    bn: "যখন আকাশমণ্ডল ও মহাশূন্যের মহাজাগতিক স্তরসমূহ বিদীর্ণ ও ফেটে যাবে (ইযাস সামা-উন ফাতারাত - idhā s-samā’u nfaṭarat),",
    en: "When the celestial canopy is cleaved open and its structural continuity fractures (idhā s-samā’u nfaṭarat),",
    lexicon: "Root ف-ط-ر (f-ṭ-r): splitting, structural cleaving of celestial strata.",
    core_bn: "যখন আসমান বিদীর্ণ হবে,",
    core_en: "When the sky is cleft asunder,"
  },
  2: {
    bn: "এবং যখন নক্ষত্র ও গ্রহমণ্ডলী আপন কক্ষপথ হতে খসে বিক্ষিপ্ত হয়ে পড়বে (ওয়া-ইযাল কাওয়া-কিবুন তাছারাাত - wa-idhā l-kawākibu n-tatharat),",
    en: "And when the planetary and stellar bodies are dispersed from their gravitational orbits (wa-idhā l-kawākibu n-tatharat),",
    lexicon: "Root ن-ث-ر (n-th-r): chaotic scattering, gravitational dispersion of cosmic bodies.",
    core_bn: "এবং যখন তারকাগুলো ঝরে বিক্ষিপ্ত হবে,",
    core_en: "And when the stars are scattered,"
  },
  3: {
    bn: "এবং যখন সমুদ্রসমূহকে স্ফীত করে পরস্পর মিশিয়ে দেওয়া ও উপচে দেওয়া হবে (ওয়া-ইযাল বিহা-রু ফুজ্জিরাত - wa-idhā l-biḥāru fujjirat),",
    en: "And when the ocean basins burst their continental barriers and merge in an immense deluge (wa-idhā l-biḥāru fujjirat),",
    lexicon: "Root ف-ج-ر (f-j-r): bursting through boundaries, explosive hydrological fusion.",
    core_bn: "এবং যখন সাগরসমূহকে উত্তাল করে মিশিয়ে দেওয়া হবে,",
    core_en: "And when the seas are made to gush forth,"
  },
  4: {
    bn: "এবং যখন ভূগর্ভস্থ সমাধিসমূহকে উলটপালট করে তাদের বিষয়বস্তুকে পুনরুত্থিত করা হবে (ওয়া-ইযাল কুবূরু বু‘ছিরাত - wa-idhā l-qubūru bu‘thirat),",
    en: "And when the subterranean graves are overturned and their biological remnants reconstituted (wa-idhā l-qubūru bu‘thirat),",
    lexicon: "Root ب-ع-ث-ر (b-'-th-r): inverting and bringing out the hidden contents of the earth.",
    core_bn: "এবং যখন কবরসমূহ উন্মোচিত ও উত্থিত হবে,",
    core_en: "And when the graves are overturned,"
  },
  5: {
    bn: "তখন প্রতিটি সত্তা স্পষ্টভাবে জেনে নেবে সে অগ্রে কী আমল প্রেরণ করেছে এবং পশ্চাতে কী রেখে এসেছে ( ‘আলিমাত নাফসুম মা- কাদ্দামাত ওয়া-আখ্খারাাত - ‘alimat nafsun mā qaddamat wa-akhkharat)।",
    en: "Then every conscious soul shall clearly realize what lifetime deeds it sent forward and what consequences it left behind (ʿalimat nafsun mā qaddamat wa-akhkharat).",
    lexicon: "Root ق-د-م (q-d-m): prioritizing; أ-خ-ر ('-kh-r): neglecting or leaving behind.",
    core_bn: "প্রত্যেক আত্মা জেনে নেবে সে কী আগে পাঠিয়েছে এবং কী পেছনে ফেলে এসেছে।",
    core_en: "A soul will know what it has put forward and left behind."
  },
  6: {
    bn: "হে মানুষ! কিসে তোমাকে তোমার মহান ও পরম মহিমান্বিত প্রতিপালক সম্পর্কে বিভ্রান্ত ও উদাসীন করল (ইয়া-আইয়্যুহাল ইনসা-নু মা- গাররাকা বি-রাব্বিকাল কারীম - yā-ayyuhā l-insānu mā gharraka bi-rabbika l-karīm)?",
    en: "O human being! What has deluded and distracted you from your Sustaining Lord, the Most Generous (yā-ayyuhā l-insānu mā gharraka bi-rabbika l-karīm)?",
    lexicon: "Root غ-ر-ر (gh-r-r): cognitive delusion, self-deception concerning divine accountability.",
    core_bn: "হে মানুষ, কিসে তোমাকে তোমার মহান প্রতিপালক সম্পর্কে বিভ্রান্ত করল?",
    core_en: "O mankind, what has deceived you concerning your Lord, the Generous,"
  },
  7: {
    bn: "যিনি তোমাকে সৃষ্টি করেছেন, অতঃপর তোমাকে সুষম অঙ্গসংস্থানে সুবিন্যস্ত করেছেন এবং তোমাকে দ্বিপাক্ষিক ভারসাম্য প্রদান করেছেন (আল্লাযী খালাকাকা ফাসাওওয়া-কা ফা-‘আদালাক - alladhī khalaqaka fa-sawwāka fa-‘adalak),",
    en: "Who created your initial biological organism, then perfected your morphological structure, and established you in precise bilateral balance (alladhī khalaqaka fa-sawwāka fa-‘adalak),",
    lexicon: "Root خ-ل-ق (kh-l-q): baseline creation; س-و-ي (s-w-y): morphological calibration; ع-د-ل ('-d-l): structural equilibrium and anatomical symmetry.",
    core_bn: "যিনি তোমাকে সৃষ্টি করেছেন, সুঠাম করেছেন এবং তোমাকে ভারসাম্যপূর্ণ বানিয়েছেন,",
    core_en: "Who created you, proportioned you, and balanced you,"
  },
  8: {
    bn: "যে কোনো অনুপম আকৃতি ও জিনগত বিন্যাসে তিনি ইচ্ছা করেছেন, তোমায় সুসংহতভাবে গঠন করেছেন (ফী আইয়্যি সূরতিম মা- শা-আ রাক্কাবাক - fī ayyi ṣūratim mā shā’a rakkabak)।",
    en: "In whatever genomic pattern and physical morphology He willed, He assembled your integrated organism (fī ayyi ṣūratim mā shā’a rakkabak).",
    lexicon: "Root ر-ك-ب (r-k-b): molecular and anatomical assembly; ص-و-ر (ṣ-w-r): biological phenotype.",
    core_bn: "যে কোনো আকৃতিতে তিনি চেয়েছেন তোমাকে গঠন করেছেন।",
    core_en: "In whatever form He willed has He assembled you."
  },
  9: {
    bn: "কখনোই নয়! বরং তোমরা পরকালীন কর্মফল ও চূড়ান্ত হিসাবকেই সরাসরি অস্বীকার করছ (কাল্লা- বাল তুকায্যিবূনা বিদ-দীন - kallā bal tukadhdhibūna bid-dīn),",
    en: "Nay, but you openly deny the reality of the Final Judgment and Moral Accountability (kallā bal tukadhdhibūna bid-dīn),",
    lexicon: "Root د-ي-ن (d-y-n): systematic moral law, final accounting of debts.",
    core_bn: "কখনোই নয়, বরং তোমরা কর্মফল দিবসকেই অস্বীকার কর,",
    core_en: "No! But you deny the Judgment,"
  },
  10: {
    bn: "অথচ নিশ্চয়ই তোমাদের উপর সার্বক্ষণিক সতর্ক তত্ত্বাবধায়কগণ নিয়োজিত রয়েছে (ওয়া-ইন্না ‘আলাইকুম লা-হা-ফিযীন - wa-inna ‘alaykum la-ḥāfiẓīn),",
    en: "And indeed, appointed over you are vigilant, immutable preservers (wa-inna ‘alaykum la-ḥāfiẓīn),",
    lexicon: "Root ح-ف-ظ (ḥ-f-ẓ): preservation of information, continuous moral recording.",
    core_bn: "অথচ নিশ্চয়ই তোমাদের উপর তত্ত্বাবধায়ক নিযুক্ত রয়েছে,",
    core_en: "And indeed, appointed over you are keepers,"
  },
  11: {
    bn: "সম্মানিত ও নিষ্ঠাবান লিপিবদ্ধকারী ফেরেশতাবৃন্দ (কিরা-মান কা-তিবীন - kirāman kātibīn),",
    en: "Noble scribes recording every conscious deed in the cosmic archive (kirāman kātibīn),",
    lexicon: "Root ك-ت-ب (k-t-b): documentation, codified registry of all actions.",
    core_bn: "সম্মানিত লেখকবৃন্দ,",
    core_en: "Noble recorders,"
  },
  12: {
    bn: "তারা পুঙ্খানুপুঙ্খভাবে অবগত থাকে তোমরা যা কিছু সম্পাদন কর (ইয়া‘লামূনা মা- তাফ‘আলূন - ya‘lamūna mā taf‘alūn)।",
    en: "They possess exhaustive awareness of whatever actions you execute (ya‘lamūna mā taf‘alūn).",
    lexicon: "Root ع-ل-م ('-l-m): comprehensive real-time knowledge of human conduct.",
    core_bn: "তারা জানে তোমরা যা কর।",
    core_en: "They know whatever you do."
  },
  13: {
    bn: "নিশ্চয়ই সৎকর্মপরায়ণ পুণ্যবানগণ থাকবে চিরস্থায়ী পরম আনন্দের জান্নাতে (ইন্নাল আবরা-রা লাফী না‘ঈম - inna l-abrāra la-fī na‘īm),",
    en: "Indeed, the righteous who lived in moral fidelity shall reside in enduring bliss (inna l-abrāra la-fī na‘īm),",
    lexicon: "Root ب-ر-ر (b-r-r): holistic righteousness; ن-ع-م (n-'-m): exquisite peace and provision.",
    core_bn: "নিশ্চয়ই সৎকর্মশীলগণ থাকবে পরম শান্তিময় জান্নাতে,",
    core_en: "Indeed, the righteous will be in pleasure,"
  },
  14: {
    bn: "এবং নিশ্চয়ই সীমাতিরিক্ত পাপাচারীগণ থাকবে প্রজ্বলিত জাহান্নামে (ওয়া-ইন্নাল ফুজ্জা-রা লাফী জাহীম - wa-inna l-fujjāra la-fī jaḥīm),",
    en: "And indeed, the corrupt transgressors shall burn in the thermodynamic inferno (wa-inna l-fujjāra la-fī jaḥīm),",
    lexicon: "Root ف-ج-ر (f-j-r): breaching ethical boundaries; ج-ح-م (j-ḥ-m): intense blazing fire.",
    core_bn: "এবং নিশ্চয়ই পাপাচারীরা থাকবে জাহান্নামে,",
    core_en: "And indeed, the wicked will be in Hellfire,"
  },
  15: {
    bn: "চূড়ান্ত কর্মফল দিবসে তারা তাতে নিক্ষিপ্ত হয়ে দগ্ধ হবে (ইয়াসলাওনাহা- ইয়াওমাদ্দীন - yaṣlawnahā yawmad-dīn),",
    en: "They shall burn therein on the Day of Moral Accountability (yaṣlawnahā yawmad-dīn),",
    lexicon: "Root ص-ل-ي (ṣ-l-y): burning exposure to thermal agony.",
    core_bn: "তারা কর্মফল দিবসে সেখানে প্রবেশ করবে,",
    core_en: "They will burn therein on the Day of Recompense,"
  },
  16: {
    bn: "এবং তারা কখনোই সেখান থেকে অনুপস্থিত বা অপসৃত হতে পারবে না (ওয়া-মা- হুম ‘আনহা- বি-গা-ইবীন - wa-mā hum ‘anhā bi-ghā’ibīn)।",
    en: "And never shall they be absent or able to escape from its perimeter (wa-mā hum ‘anhā bi-ghā’ibīn).",
    lexicon: "Root غ-ي-ب (gh-y-b): absence, evasion of deterministic consequences.",
    core_bn: "এবং তারা সেখান থেকে কখনোই গায়েব বা অনুপস্থিত হতে পারবে না।",
    core_en: "And never will they be absent therefrom."
  },
  17: {
    bn: "আর কিসে তোমাকে উপলব্ধি করাবে সেই প্রতিদান ও কর্মফল দিবস কী (ওয়া-মা- আদরা-কা মা- ইয়াওমুদ্দীন - wa-mā adrāka mā yawmud-dīn)?",
    en: "And what can convey to you the monumental reality of the Day of Recompense (wa-mā adrāka mā yawmud-dīn)?",
    lexicon: "Root د-ر-ي (d-r-y): cognitive apprehension of transcendent magnitude.",
    core_bn: "কিসে তোমাকে জানাবে কর্মফল দিবস কী?",
    core_en: "And what can make you know what is the Day of Recompense?"
  },
  18: {
    bn: "অতঃপর আবারও বলছি, কিসে তোমাকে উপলব্ধি করাবে সেই প্রতিদান ও কর্মফল দিবস কী (সুম্মা মা- আদরা-কা মা- ইয়াওমুদ্দীন - thumma mā adrāka mā yawmud-dīn)?",
    en: "Again, what can convey to you the monumental reality of the Day of Recompense (thumma mā adrāka mā yawmud-dīn)?",
    lexicon: "Cognitive repetition for supreme gravity.",
    core_bn: "আবারও বলি, কিসে তোমাকে জানাবে কর্মফল দিবস কী?",
    core_en: "Then, what can make you know what is the Day of Recompense?"
  },
  19: {
    bn: "সেদিন কোনো আত্মা অপর কোনো সত্তার বিন্দুমাত্র উপকার বা উদ্ধারের ক্ষমতা রাখবে না; এবং সেদিন সমস্ত সার্বভৌম কর্তৃত্ব থাকবে একমাত্র মহান আল্লাহরই (ইয়াওমা লা- তামলিকু নাফসুল লিনাফসিন শাই’আন ওয়াল-আমরু ইয়াওমাইযিল লিল্লা-হ - yawma lā tamliku nafsun li-nafsin shay’ā, wal-amru yawma’idhil lillāh)।",
    en: "The Day when no individual soul shall possess power to intercede or assist another in the least; and absolute sovereign command on that Day belongs exclusively to Allah (yawma lā tamliku nafsun li-nafsin shay’ā, wal-amru yawma’idhil lillāh).",
    lexicon: "Root م-ل-ك (m-l-k): ownership and sovereign capacity; أ-م-ر ('-m-r): cosmic command and governance.",
    core_bn: "সেদিন কোনো মানুষ অন্যের কোনো উপকারে আসবে না, এবং সেদিন সমস্ত কর্তৃত্ব হবে আল্লাহর।",
    core_en: "A Day when no soul will possess for another soul anything; and the command on that Day belongs to Allah."
  }
};

// ==========================================
// Surah 83: Al-Mutaffifin (36 ayahs)
// ==========================================
const s83 = {
  1: {
    bn: "চরম ধ্বংস ও মহা দুর্ভোগ সেই সকল প্রতারকদের জন্য, যারা ওজন ও মাপে কারচুপি করে (ওয়াইলুল লিল-মুতাফ্ফিফীন - waylul lil-muṭaffifīn),",
    en: "Woe to the defrauders who falsify measurements and introduce deceit into transactions (waylul lil-muṭaffifīn),",
    lexicon: "Root ط-ف-ف (ṭ-f-f): fractional cheating, reducing quantitative standards.",
    core_bn: "দুর্ভোগ তাদের জন্য যারা মাপে কম দেয়,",
    core_en: "Woe to those who give less in measure and weight,"
  },
  2: {
    bn: "যারা অন্যদের কাছ থেকে মেপে নেওয়ার সময় সম্পূর্ণ ও পূর্ণমাত্রায় গ্রহণ করে (আল্লাযীনা ইযাকতা-লূ ‘আলান না-সি ইয়াসতাওফূন - alladhīna idhā ktālū ‘alā n-nāsi yastawfūn),",
    en: "Who, when they take measure from people, demand full and complete delivery (alladhīna idhā ktālū ‘alā n-nāsi yastawfūn),",
    lexicon: "Root و-ف-ي (w-f-y): demanding absolute fullness in one's own favor.",
    core_bn: "যারা মানুষের কাছ থেকে মেপে নেওয়ার সময় পুরাপুরি নেয়,",
    core_en: "Those who, when they take by measure from people, take in full,"
  },
  3: {
    bn: "অথচ যখন তারা অন্যদের মেপে দেয় কিংবা ওজন করে দেয়, তখন ঘাটতি ঘটিয়ে ক্ষতিসাধন করে (ওয়া-ইযা- কা-লূহুম আও ওয়াযানূহুম ইউখসিরূন - wa-idhā kālūhum aw wazanūhum yukhsirūn)।",
    en: "Yet when they measure out or weigh for others, they diminish the quantity and cause financial loss (wa-idhā kālūhum aw wazanūhum yukhsirūn).",
    lexicon: "Root خ-س-ر (kh-s-r): introducing artificial entropy and economic shortfall.",
    core_bn: "আর যখন অন্যকে মেপে বা ওজন করে দেয় তখন কম দেয়।",
    core_en: "But if they give by measure or weight to others, they cause them loss."
  },
  4: {
    bn: "তারা কি দৃঢ় বিশ্বাস রাখে না যে, তারা অবশ্যই এক মহাদিবসে পুনরুত্থিত হবে (আলা- ইয়াযুন্নু উলা-ইকা আন্নাহুম মাব‘ঊছূন - a-lā yaẓunnu ulā’ika annahum mab‘ūthūn),",
    en: "Do they not realize with certainty that they shall be reconstituted and resurrected (a-lā yaẓunnu ulā’ika annahum mab‘ūthūn),",
    lexicon: "Root ظ-ن-ن (ẓ-n-n): firm conviction and cognitive realization; ب-ع-ث (b-'-th): resurrection.",
    core_bn: "তারা কি ভাবে না যে তাদের অবশ্যই পুনরুত্থিত করা হবে?",
    core_en: "Do they not think that they will be resurrected?"
  },
  5: {
    bn: "এক সুবিশাল ও মহাগুরুত্বপূর্ণ চূড়ান্ত বিচারের দিনে (লি-ইয়াওমিন ‘আযীম - li-yawmin ‘aẓīm),",
    en: "For a momentous and formidable Day of Reckoning (li-yawmin ‘aẓīm),",
    lexicon: "Root ع-ظ-م ('-ẓ-m): cosmic magnitude of the accounting event.",
    core_bn: "এক মহা দিবসে,",
    core_en: "For a tremendous Day,"
  },
  6: {
    bn: "যেদিন সমগ্র মানবজাতি বিশ্বজগতের প্রতিপালকের সম্মুখে দণ্ডায়মান হবে (ইয়াওমা ইয়াকূমুন না-সু লি-রাব্বিল ‘আ-লামীন - yawma yaqūmu n-nāsu li-rabbi l-‘ālamīn)।",
    en: "The Day when all humanity shall stand in accountability before the Sustainer of all realms (yawma yaqūmu n-nāsu li-rabbi l-‘ālamīn).",
    lexicon: "Root ق-و-م (q-w-m): universal standing for final audit before the Creator.",
    core_bn: "যেদিন মানুষ জগতসমূহের প্রতিপালকের সামনে দাঁড়াবে।",
    core_en: "The Day when mankind will stand before the Lord of the worlds."
  },
  7: {
    bn: "কখনোই এমন নয়! নিশ্চয়ই সীমাতিরিক্ত পাপাচারীদের আমলনামা সংরক্ষিত আছে ‘সিজ্জীনে’ (কাল্লা- ইন্না কিতা-বাল ফুজ্জা-রি লাফী সিজ্জীন - kallā inna kitāba l-fujjāri la-fī sijjīn),",
    en: "Nay, indeed the codified record of the wicked is sealed in Sijjeen (a constricted subterranean ledger) (kallā inna kitāba l-fujjāri la-fī sijjīn),",
    lexicon: "Root س-ج-ن (s-j-n): confinement, subterranean incarceration of degraded actions.",
    core_bn: "কখনোই নয়, নিশ্চয়ই পাপাচারীদের আমলনামা সিজ্জীনে রয়েছে,",
    core_en: "No! Indeed, the record of the wicked is in Sijjeen."
  },
  8: {
    bn: "এবং কিসে তোমাকে জানাবে সেই ‘সিজ্জীন’ কী (ওয়া-মা- আদরা-কা মা- সিজ্জীন - wa-mā adrāka mā sijjīn)?",
    en: "And what can convey to you the exact nature of Sijjeen (wa-mā adrāka mā sijjīn)?",
    lexicon: "Interrogation highlighting the inescapable density of moral entrapment.",
    core_bn: "কিসে তোমাকে জানাবে সিজ্জীন কী?",
    core_en: "And what can make you know what is Sijjeen?"
  },
  9: {
    bn: "তা এক সুনির্দিষ্টভাবে মুদ্রিত ও অপরিবর্তনীয় আমলনামা (কিতা-বুম মারকূম - kitābum marqūm)।",
    en: "An indelible, mathematically encrypted and sealed registry (kitābum marqūm).",
    lexicon: "Root ر-ق-ম (r-q-m): clearly marked, inscribed with numerical precision.",
    core_bn: "তা একটি লিখিত ও চিহ্নিত কিতাব।",
    core_en: "A book inscribed with clear marks."
  },
  10: {
    bn: "সেই দিনে সত্যপ্রত্যাখ্যানকারীদের জন্য রয়েছে চরম দুর্ভোগ ও অনিবার্য শাস্তি (ওয়াইলুই ইয়াওমাইযিল লিল-মুকায্যিবীন - wayluy yawma’idhil lil-mukadhdhibīn),",
    en: "Woe on that Day to the obstinate repudiators of reality (wayluy yawma’idhil lil-mukadhdhibīn),",
    lexicon: "Root ك-ذ-ب (k-dh-b): denial of verified truth.",
    core_bn: "সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য,",
    core_en: "Woe, that Day, to the deniers,"
  },
  11: {
    bn: "যারা চূড়ান্ত কর্মফল ও বিচার দিবসকে মিথ্যা মনে করে প্রত্যাখ্যান করে (আল্লাযীনা ইউকায্যিবূনা বি-ইয়াওমিদ্দীন - alladhīna yukadhdhibūna bi-yawmid-dīn),",
    en: "Those who persistently deny the certainty of the Day of Moral Accountability (alladhīna yukadhdhibūna bi-yawmid-dīn),",
    lexicon: "Root د-ي-ن (d-y-n): systematic retributive judgment.",
    core_bn: "যারা প্রতিফল দিবসকে অস্বীকার করে,",
    core_en: "Who deny the Day of Recompense,"
  },
  12: {
    bn: "অথচ সীমালঙ্ঘনকারী এবং পাপে নিমজ্জিত ব্যক্তি ছাড়া কেউই তা অস্বীকার করে না (ওয়া-মা- ইউকায্যিবু বিহী ইল্লা- কুল্লু মু‘তাদিন আছীম - wa-mā yukadhdhibu bihī illā kullu mu‘tadin athīm),",
    en: "And none denies it except every rebellious transgressor steeped in persistent corruption (wa-mā yukadhdhibu bihī illā kullu mu‘tadin athīm),",
    lexicon: "Root ع-د-و ('-d-w): crossing natural bounds; أ-ث-م ('-th-m): habituated moral crime.",
    core_bn: "আর সীমালঙ্ঘনকারী ও পাপাচারী ছাড়া কেউ তা অস্বীকার করে না।",
    core_en: "And none denies it except every sinful transgressor."
  },
  13: {
    bn: "যখন তার সম্মুখে আমার মহাজাগতিক নিদর্শনসমূহ পাঠ করা হয়, তখন সে বলে: 'এ তো প্রাচীনকালের আদিম রূপকথা মাত্র' (ইযা- তুতলা- ‘আলাইহি আ-য়া-তুনা- কা-লা আসা-তীরুল আওওয়ালীন - idhā tutlā ‘alayhi āyātunā qāla asāṭīru l-awwalīn)।",
    en: "When Our signs and revelations are recited to him, he dismissively claims: 'Mere myths of ancient generations!' (idhā tutlā ‘alayhi āyātunā qāla asāṭīru l-awwalīn).",
    lexicon: "Root س-ط-ر (s-ṭ-r): written myths, surface-level reductionism.",
    core_bn: "তার কাছে আমার আয়াত তিলাওয়াত করা হলে সে বলে: এ তো পুরানোকালের রূপকথা।",
    core_en: "When Our verses are recited to him, he says: 'Stories of the ancients.'"
  },
  14: {
    bn: "কখনোই নয়! বরং তাদের দীর্ঘদিনের সঞ্চিত অপকর্ম ও পাপ তাদের অন্তরে মরিচা ও অন্ধত্বের স্তর ফেলে দিয়েছে (কাল্লা- বাল রা-না ‘আলা- কুলূবিহিম মা- কা-নূ ইয়াকসিবূন - kallā bal rāna ‘alā qulūbihim mā kānū yaksibūn)।",
    en: "Nay, rather the accumulative stain of their deliberate misdeeds has encrusted and rusted their spiritual hearts (kallā bal rāna ‘alā qulūbihim mā kānū yaksibūn).",
    lexicon: "Root ر-ي-ن (r-y-n): oxidized film, corrosion of cognitive clarity from persistent sin.",
    core_bn: "কখনোই নয়, বরং তাদের কৃতকর্মই তাদের অন্তরে মরিচা ধরিয়ে দিয়েছে।",
    core_en: "No! Rather, the stain of that which they were earning has covered their hearts."
  },
  15: {
    bn: "কখনোই নয়! নিশ্চয়ই তারা সেই দিনে তাদের প্রতিপালকের করুণাময় সান্নিধ্য ও দর্শন হতে সম্পূর্ণ অবরুদ্ধ থাকবে (কাল্লা- ইন্নাহুম ‘আর রাব্বিহিম ইয়াওমাইযিল লামাহজূবূন - kallā innahum ‘ar rabbihim yawma’idhil la-maḥjūbūn),",
    en: "Nay, indeed from the transcendent presence of their Lord they shall on that Day be completely veiled and secluded (kallā innahum ‘ar rabbihim yawma’idhil la-maḥjūbūn),",
    lexicon: "Root ح-ج-ب (ḥ-j-b): absolute barrier and deprivation of divine vision.",
    core_bn: "কখনোই নয়, নিশ্চয়ই তারা সেদিন তাদের প্রতিপালকের সাক্ষাৎ থেকে অন্তরালে থাকবে,",
    core_en: "No! Indeed, from their Lord, that Day, they will be partitioned."
  },
  16: {
    bn: "অতঃপর নিশ্চয়ই তারা জাহান্নামের তীব্র দাবানলে পতিত হয়ে দগ্ধ হবে (সুম্মা ইন্নাহুম লাসা-লুল জাহীম - thumma innahum la-ṣālū l-jaḥīm),",
    en: "Then indeed they shall be exposed to burn in the blazing inferno (thumma innahum la-ṣālū l-jaḥīm),",
    lexicon: "Root ص-ل-ي (ṣ-l-y): direct thermal immersion.",
    core_bn: "অতঃপর তারা অবশ্যই জাহান্নামে প্রবেশ করবে,",
    core_en: "Then indeed, they will burn in Hellfire,"
  },
  17: {
    bn: "অতঃপর তাদের বলা হবে: 'এটাই সেই চূড়ান্ত বাস্তব সত্য, যাকে তোমরা প্রতিনিয়ত মিথ্যা বলে উপহাস করতে' (সুম্মা ইউকা-লু হা-যাল্লাযী কুনতুম বিহী তুকায্যিবূন - thumma yuqālu hādhā lladhī kuntum bihī tukadhdhibūn)।",
    en: "Then it shall be proclaimed: 'This is the objective reality which you persistently repudiated!' (thumma yuqālu hādhā lladhī kuntum bihī tukadhdhibūn).",
    lexicon: "Realization of denied empirical truth.",
    core_bn: "অতঃপর বলা হবে: এটাই তা যা তোমরা অস্বীকার করতে।",
    core_en: "Then it will be said: 'This is what you used to deny.'"
  },
  18: {
    bn: "কখনোই এমন নয়! নিশ্চয়ই নেককার ও পুণ্যবানদের আমলনামা সংরক্ষিত আছে পরম সমুন্নত ‘ইল্লিয়্যীনে’ (কাল্লা- ইন্না কিতা-বাল আবরা-রি লাফী ‘ইল্লিয়্যীন - kallā inna kitāba l-abrāri la-fī ‘illiyyīn),",
    en: "Nay, indeed the codified record of the righteous is elevated in ‘Illiyyūn (the highest cosmic station) (kallā inna kitāba l-abrāri la-fī ‘illiyyīn),",
    lexicon: "Root ع-ل-و ('-l-w): supreme elevation, celestial repository of noble records.",
    core_bn: "কখনোই নয়, নিশ্চয়ই পুণ্যবানদের আমলনামা ইল্লিয়্যীনে রয়েছে,",
    core_en: "No! Indeed, the record of the righteous is in Illiyyoon."
  },
  19: {
    bn: "এবং কিসে তোমাকে জানাবে সেই ‘ইল্লিয়্যীন’ কী (ওয়া-মা- আদরা-কা মা- ‘ইল্লিয়্যূন - wa-mā adrāka mā ‘illiyyūn)?",
    en: "And what can convey to you the transcendent nature of ‘Illiyyūn (wa-mā adrāka mā ‘illiyyūn)?",
    lexicon: "Cognitive prompt illuminating the sublime station.",
    core_bn: "কিসে তোমাকে জানাবে ইল্লিয়্যীন কী?",
    core_en: "And what can make you know what is Illiyyoon?"
  },
  20: {
    bn: "তা এক স্পষ্টাক্ষরে লিখিত, মহিমান্বিত ও সংরক্ষিত মহাগ্রন্থ (কিতা-বুম মারকূম - kitābum marqūm),",
    en: "An indelible, mathematically encrypted and honored celestial archive (kitābum marqūm),",
    lexicon: "Root ر-ق-ম (r-q-m): clearly inscribed, codified beyond alteration.",
    core_bn: "তা একটি চিহ্নিত ও সংরক্ষিত কিতাব,",
    core_en: "A book inscribed,"
  },
  21: {
    bn: "আল্লাহর সান্নিধ্যধন্য নৈকট্যপ্রাপ্ত সম্মানিত ফেরেশতাগণ যার পর্যবেক্ষণ ও তদারকি করে (ইয়্যাশহাদুহুল মুকাররাবূন - yashhaduhu l-muqarrabūn)।",
    en: "Attested, observed, and guarded by the proximate celestial entities (yashhaduhu l-muqarrabūn).",
    lexicon: "Root ش-ه-د (sh-h-d): direct verification; ق-ر-ب (q-r-b): highest proximity to the Divine.",
    core_bn: "নৈকট্যপ্রাপ্ত ফেরেশতারা যার প্রত্যক্ষদর্শী হয়।",
    core_en: "Witnessed by those brought near."
  },
  22: {
    bn: "নিশ্চয়ই পুণ্যবান সৎকর্মশীলগণ অবস্থান করবে অফুরন্ত শান্তিময় নি’আমতের মাঝে (ইন্নাল আবরা-রা লাফী না‘ঈম - inna l-abrāra la-fī na‘īm),",
    en: "Indeed, the righteous shall reside in boundless delight and serenity (inna l-abrāra la-fī na‘īm),",
    lexicon: "Root ن-ع-م (n-'-m): sensory, intellectual, and spiritual bliss.",
    core_bn: "নিশ্চয়ই পুণ্যবানগণ থাকবে পরম শান্তিময় নিআমতে,",
    core_en: "Indeed, the righteous will be in pleasure,"
  },
  23: {
    bn: "সুসজ্জিত উচ্চাসনে হেলান দিয়ে তারা জান্নাতের অপার সৌন্দর্য অবলোকন করবে ( ‘আলাল আরা-ইকি ইয়ানযুরূন - ‘alā l-arā’iki yanẓurūn),",
    en: "Reclining upon elevated couches, observing the beauty and justice of the cosmic realm (ʿalā l-arā’iki yanẓurūn),",
    lexicon: "Root أ-ر-ك ('-r-k): high ceremonial thrones; ن-ظ-ر (n-ẓ-r): tranquil visual contemplation.",
    core_bn: "উচ্চ আসনে বসে তারা দেখতে থাকবে,",
    core_en: "On adorned couches, observing,"
  },
  24: {
    bn: "তুমি তাদের উজ্জ্বল মুখমণ্ডলে পরম প্রশান্তি ও পরম নি’আমতের সজীব লাবণ্য চিনতে পারবে (তা‘রিফু ফী উজূহিহিম নাদরাতান না‘ঈম - ta‘rifu fī wujūhihim naḍrata n-na‘īm),",
    en: "You will recognize in their countenances the radiant glow and vitality of ultimate felicity (ta‘rifu fī wujūhihim naḍrata n-na‘īm),",
    lexicon: "Root ن-ض-ر (n-ḍ-r): vibrant, luminous bloom of contentment.",
    core_bn: "তুমি তাদের মুখে স্বাচ্ছন্দ্যের উজ্জ্বল সজীবতা দেখতে পাবে,",
    core_en: "You will recognize in their faces the radiance of pleasure."
  },
  25: {
    bn: "তাদের পান করানো হবে সীলমোহরকৃত বিশুদ্ধ ও নির্মল সুরা (ইউসকাওনা মির রাহীকিওঁ মাখতূম - yusqawna mir raḥīqim makhtūm),",
    en: "They are given to drink of a pristine, sealed vintage nectar (yusqawna mir raḥīqim makhtūm),",
    lexicon: "Root ر-ح-ق (r-ḥ-q): pure unadulterated nectar; خ-ت-م (kh-t-m): preserved under seal.",
    core_bn: "তাদের মোহরাঙ্কিত বিশুদ্ধ পানীয় পান করানো হবে,",
    core_en: "They will be given to drink of pure wine, sealed,"
  },
  26: {
    bn: "যার অন্তিম সমাপ্তি কস্তুরীর সুবাসিত ছোঁয়া; আর এই পরম অর্জনের জন্য প্রতিযোগীদের উচিত অগ্রগামী হয়ে প্রতিযোগিতা করা (খিতা-মুহূ মিসকুন ওয়া-ফী যা-লিকা ফাল-ইয়াতানা-ফাসিল মুতানা-ফিসূন - khitāmuhū miskun wa-fī dhālika fal-yatanāfasi l-mutanāfisūn),",
    en: "Whose final essence is musk; and for such transcendent attainment let all aspiring competitors strive and compete (khitāmuhū miskun wa-fī dhālika fal-yatanāfasi l-mutanāfisūn),",
    lexicon: "Root ن-ف-س (n-f-s): healthy competition for noble, transcendent goals.",
    core_bn: "তার শেষটা কস্তুরীর মতো সুগন্ধিময়; এই বিষয়েই আগ্রহীদের প্রতিযোগিতা করা উচিত,",
    core_en: "The last of it is musk; so for this let the competitors compete,"
  },
  27: {
    bn: "এবং তার সাথে মিশ্রিত উপাদান হবে সমুন্নত ঝর্ণাধারা ‘তাসনীম’ (ওয়া-মিযা-জুহূ মিন তাসনীম - wa-mizājuhū min tasnīm),",
    en: "And its blended essence is drawn from Tasneem (an elevated celestial spring) (wa-mizājuhū min tasnīm),",
    lexicon: "Root س-ن-م (s-n-m): top crest, highest exalted spring in Paradise.",
    core_bn: "এবং তার মিশ্রণ হবে তাসনীম থেকে,",
    core_en: "And its mixture is of Tasneem,"
  },
  28: {
    bn: "একটি বিশেষ ঝর্ণা, যা হতে কেবল পরম নৈকট্যপ্রাপ্ত সম্মানিত ব্যক্তিগণ তৃপ্তিসহ পান করবে ( ‘আইনাই ইয়াশরাবু বিহা-ল মুকাররাবূন - ‘aynay yashrabu bihā l-muqarrabūn)।",
    en: "A sublime spring from which drink the proximate entities of supreme excellence (ʿaynay yashrabu bihā l-muqarrabūn).",
    lexicon: "Exclusive consumption reserved for those of supreme moral attainment.",
    core_bn: "এমন এক ঝর্ণা যা থেকে কেবল নৈকট্যপ্রাপ্তরাই পান করবে।",
    core_en: "A spring not mixed, from which those brought near drink."
  },
  29: {
    bn: "নিশ্চয়ই যারা পাপাচারী অপরাধী ছিল, তারা পার্থিব জীবনে ঈমানদার মু’মিনদের দেখে উপহাস ও উপহাস করত (ইন্নাল্লাযীনা আজরামূ কা-নূ মিনাল্লাযীনা আ-মানূ ইয়াদহাকূন - inna lladhīna ajramū kānū mina lladhīna āmanū yaḍḥakūn),",
    en: "Indeed, those who committed crime were accustomed to mocking those who embraced faith (inna lladhīna ajramū kānū mina lladhīna āmanū yaḍḥakūn),",
    lexicon: "Root ج-ر-ম (j-r-m): criminal guilt; ض-ح-ك (ḍ-ḥ-k): contemptuous mockery.",
    core_bn: "নিশ্চয়ই অপরাধীরা ঈমানদারদের দেখে উপহাস করত,",
    core_en: "Indeed, those who committed crimes used to laugh at those who believed,"
  },
  30: {
    bn: "এবং যখন তারা বিশ্বাসীদের পাশ দিয়ে গমন করত, তখন পরস্পর চোখ টিপে বিদ্রূপাত্মক ইশারা করত (ওয়া-ইযা- মাররূ বিহিম ইয়াতাগা-মাযূন - wa-idhā marrū bihim yataghāmazūn),",
    en: "And when they passed by them, they exchanged derisive winks and condescending gestures (wa-idhā marrū bihim yataghāmazūn),",
    lexicon: "Root غ-م-ز (gh-m-z): nonverbal mockery, derisive gesturing.",
    core_bn: "এবং তাদের পাশ দিয়ে যাওয়ার সময় পরস্পর চোখ টিপে ইশারা করত,",
    core_en: "And when they passed by them, they would exchange derisive glances,"
  },
  31: {
    bn: "এবং যখন তারা নিজেদের পরিবার-পরিজনের নিকট ফিরে যেত, তখন আত্মতৃপ্তির উল্লাসে মেতে ফিরে যেত (ওয়া-ইযানকালাবূ ইলা- আহলিহিমি কালাবূ ফাকিহীন - wa-idhā nqalabū ilā ahlihimu nqalabū fakihīn),",
    en: "And when they returned to their associates, they returned amused and conceited in their arrogance (wa-idhā nqalabū ilā ahlihimu nqalabū fakihīn),",
    lexicon: "Root ف-ك-ه (f-k-h): vain jesting, superficial merriment derived from cruelty.",
    core_bn: "এবং যখন নিজের স্বজনদের কাছে ফিরত তখন উৎফুল্ল হয়ে ফিরত,",
    core_en: "And when they returned to their people, they would return jesting,"
  },
  32: {
    bn: "এবং যখন তারা মু’মিনদের প্রত্যক্ষ করত, তখন অন্ধ অহমিকায় বলত: 'নিশ্চয়ই এরা পথভ্রষ্ট বিভ্রান্ত দল' (ওয়া-ইযা- রা’আওহুম কা-লূ ইন্না হা-উলা-ই লাদা-ল্লূন - wa-idhā ra’awhum qālū inna hā’ulā’i la-ḍāllūn),",
    en: "And whenever they saw them, they proclaimed: 'Indeed, these people are utterly astray!' (wa-idhā ra’awhum qālū inna hā’ulā’i la-ḍāllūn),",
    lexicon: "Root ض-ل-ل (ḍ-l-l): accusing the guided of cognitive disorientation.",
    core_bn: "এবং যখন তাদের দেখত তখন বলত: নিশ্চয় এরা পথভ্রষ্ট,",
    core_en: "And when they saw them, they would say: 'Indeed, those are truly lost!'"
  },
  33: {
    bn: "অথচ তাদের তো মু’মিনদের উপর কোনো পাহারাদার বা অভিভাবক করে পাঠানো হয়নি (ওয়া-মা- উরসিলূ ‘আলাইহিম হা-ফিযীন - wa-mā ursilū ‘alayhim ḥāfiẓīn)।",
    en: "Yet they were never dispatched as appointed overseers or controllers over them (wa-mā ursilū ‘alayhim ḥāfiẓīn).",
    lexicon: "Root ح-ف-ظ (ḥ-f-ẓ): surveillance, unwarranted claim to moral jurisdiction.",
    core_bn: "অথচ তাদের তো মুমিনদের তত্ত্বাবধায়ক করে পাঠানো হয়নি।",
    core_en: "But they had not been sent as guardians over them."
  },
  34: {
    bn: "অতএব আজ এই মহা কর্মফল দিবসে মু’মিনগণ সেই সত্যপ্রত্যাখ্যানকারীদের করুণ পরিণতির দিকে তাকিয়ে সন্তুষ্টচিত্তে থাকবে (ফাল-ইয়াওমাল্লাযীনা আ-মানূ মিনাল কুফফা-রি ইয়াদহাকূন - fal-yawma lladhīna āmanū mina l-kuffāri yaḍḥakūn),",
    en: "So on this Day those who embraced faith are vindicated and observe the folly of the disbelievers (fal-yawma lladhīna āmanū mina l-kuffāri yaḍḥakūn),",
    lexicon: "Cosmic role reversal: justice vindicating patient perseverance.",
    core_bn: "অতএব আজ মুমিনরা কাফিরদের দিকে তাকিয়ে আনন্দিত হবে,",
    core_en: "So Today those who believed are laughing at the disbelievers,"
  },
  35: {
    bn: "উচ্চাসনে উপবিষ্ট হয়ে তারা পরম মহাজাগতিক সত্য ও ন্যায়ের বাস্তবায়ন প্রত্যক্ষ করবে ( ‘আলাল আরা-ইকি ইয়ানযুরূন - ‘alā l-arā’iki yanẓurūn)।",
    en: "Reclining upon elevated couches, observing the manifestation of absolute divine justice (ʿalā l-arā’iki yanẓurūn).",
    lexicon: "Vindication of moral consistency in the cosmic order.",
    core_bn: "উচ্চ আসনে বসে তারা সবকিছু দেখবে।",
    core_en: "On adorned couches, observing."
  },
  36: {
    bn: "সত্যপ্রত্যাখ্যানকারীরা কি তাদের আজীবন কৃতকর্মের সম্পূর্ণ যথাযথ কর্মফল লাভ করেছে না (হাল ছূওবিবাল কুফফা-রু মা- কা-নূ ইয়াফ‘আলূন - hal thuwwiba l-kuffāru mā kānū yaf‘alūn)?",
    en: "Have the deniers not been fully and symmetrically requited for all that they used to perpetrate (hal thuwwiba l-kuffāru mā kānū yaf‘alūn)?",
    lexicon: "Root ث-و-ب (th-w-b): exact thermodynamic recompense, closed-loop moral consequence.",
    core_bn: "কাফিররা কি তাদের কৃতকর্মের উপযুক্ত প্রতিফল পেল তো?",
    core_en: "Have the disbelievers not been rewarded for what they used to do?"
  }
};

// ==========================================
// Surah 84: Al-Inshiqaq (25 ayahs)
// ==========================================
const s84 = {
  1: {
    bn: "যখন আকাশমণ্ডল ও মহাশূন্যের মহাজাগতিক বন্ধন বিদীর্ণ হয়ে ফেটে যাবে (ইযাস সামা-উন শাক্কাত - idhā s-samā’u nshaqqat),",
    en: "When the sky is cleaved open and its structural continuity fissures (idhā s-samā’u nshaqqat),",
    lexicon: "Root ش-ق-ق (sh-q-q): structural rupture of cosmic space-time fabric.",
    core_bn: "যখন আকাশ বিদীর্ণ হবে,",
    core_en: "When the sky has split open,"
  },
  2: {
    bn: "এবং তা আপন প্রতিপালকের আদেশ শ্রবণে অবনত আনুগত্য প্রদর্শন করবে, আর এটিই তার পরম কর্তব্য (ওয়া-আযিনাত লি-রাব্বিহা- ওয়া-হুক্কাত - wa-adhinat li-rabbihā wa-ḥuqqat),",
    en: "And hearkens in absolute obedience to its Sustainer, as it is rightfully incumbent upon it to do (wa-adhinat li-rabbihā wa-ḥuqqat),",
    lexicon: "Root أ-ذ-ن ('-dh-n): receptive hearing and compliance; ح-ق-ق (ḥ-q-q): absolute necessity.",
    core_bn: "এবং তা স্বীয় রবের নির্দেশ মান্য করবে আর তা-ই তার করণীয়,",
    core_en: "And has listened to its Lord and was obligated to do so,"
  },
  3: {
    bn: "এবং যখন পৃথিবীকে সমতল করে প্রসারিত ও সম্প্রসারিত করা হবে (ওয়া-ইযাল আরদু মুদ্দাত - wa-idhā l-arḍu muddat),",
    en: "And when the earth is flattened out and its topographical relief expanded (wa-idhā l-arḍu muddat),",
    lexicon: "Root م-د-د (m-d-d): stretching, flattening planetary topography.",
    core_bn: "এবং যখন জমিনকে প্রসারিত করা হবে,",
    core_en: "And when the earth has been stretched,"
  },
  4: {
    bn: "এবং তা তার গর্ভে নিহিত সমস্ত বস্তু বাহিরে নিক্ষেপ করবে এবং সম্পূর্ণ নিঃশেষ হয়ে খালি হবে (ওয়া-আলকাত মা- ফীহা- ওয়া-তাখাল্লাত - wa-alqat mā fīhā wa-takhallat),",
    en: "And expels all buried physical contents from within it and completely empties itself (wa-alqat mā fīhā wa-takhallat),",
    lexicon: "Root ل-ق-ي (l-q-y): ejecting contents; خ-ل-و (kh-l-w): total evacuation.",
    core_bn: "এবং তা তার ভেতরের সবকিছু বাইরে ফেলে দিয়ে শূন্য হবে,",
    core_en: "And has cast out what was within it and emptied,"
  },
  5: {
    bn: "এবং তা আপন প্রতিপালকের আদেশ বিনম্রভাবে মান্য করবে, আর এটিই তার জন্য অপরিহার্য সত্য (ওয়া-আযিনাত লি-রাব্বিহা- ওয়া-হুক্কাত - wa-adhinat li-rabbihā wa-ḥuqqat)।",
    en: "And hearkens in absolute obedience to its Sustainer, as it is rightfully incumbent upon it to do (wa-adhinat li-rabbihā wa-ḥuqqat).",
    lexicon: "Symmetrical ontological compliance of terrestrial reality.",
    core_bn: "এবং স্বীয় রবের নির্দেশ পালন করবে আর তা-ই তার জন্য অবশ্যম্ভাবী।",
    core_en: "And has listened to its Lord and was obligated to do so."
  },
  6: {
    bn: "হে মানুষ! নিশ্চয়ই তুমি ক্লান্তিহীন প্রচেষ্টায় তোমার প্রতিপালকের দিকে অবিরত ধাবিত হচ্ছ, অতঃপর তুমি অবশ্যম্ভাবীভাবে তাঁর মুখোমুখি সাক্ষাৎ লাভ করবে (ইয়া-আইয়্যুহাল ইনসা-নু ইন্নাকা কা-দিহুন ইলা- রাব্বিকা কাদহান ফামুলা-কীহ - yā-ayyuhā l-insānu innaka kādiḥun ilā rabbika kadḥan fa-mulāqīh)।",
    en: "O human being! Indeed, you are striving toward your Sustaining Lord with relentless, arduous exertion, and you shall inevitably encounter Him (yā-ayyuhā l-insānu innaka kādiḥun ilā rabbika kadḥan fa-mulāqīh).",
    lexicon: "Root ك-د-ح (k-d-ḥ): exhaustive purposeful striving; ل-ق-ي (l-q-y): inevitable ontological encounter.",
    core_bn: "হে মানুষ, তুমি তোমার রবের দিকে কঠোর সাধনায় ধাবিত হচ্ছ, অতঃপর তুমি তাঁর সাক্ষাৎ পাবে।",
    core_en: "O mankind, indeed you are laboring toward your Lord with exertion and will meet Him."
  },
  7: {
    bn: "অতএব যার আমলনামার রেজিস্টার তার ডান হাতে প্রদান করা হবে (ফা-আম্মা- মান ঊতিয়া কিতা-বাহূ বি-ইয়ামীনিহ - fa-ammā man ūtiya kitābahū bi-yamīnih),",
    en: "Then as for him who is given his codified record in his right hand (fa-ammā man ūtiya kitābahū bi-yamīnih),",
    lexicon: "Root ي-م-ن (y-m-n): right hand, denoting honor, felicity, and moral success.",
    core_bn: "যার আমলনামা তার ডান হাতে দেওয়া হবে,",
    core_en: "Then as for him who is given his record in his right hand,"
  },
  8: {
    bn: "তার হিসাব নেওয়া হবে অত্যন্ত সহজ, সাবলীল ও অনায়াস পর্যালোচনায় (ফাসাওফা ইউহা-সাবু হিসা-বাই ইয়াসীরা- - fa-sawfa yuḥāsabu ḥisābay yasīrā),",
    en: "He shall be audited with an effortless, gentle and seamless reckoning (fa-sawfa yuḥāsabu ḥisābay yasīrā),",
    lexicon: "Root ح-س-ب (ḥ-s-b): quantitative audit; ي-س-ر (y-s-r): frictionless ease.",
    core_bn: "তার হিসাব সহজভাবে নেওয়া হবে,",
    core_en: "He will be judged with an easy account,"
  },
  9: {
    bn: "এবং সে আনন্দিত ও প্রফুল্লচিত্তে তার পরিবার ও সহচরদের নিকট ফিরে যাবে (ওয়া-ইয়ানকালিবু ইলা- আহলিহী মাসরূরা- - wa-yanqalibu ilā ahlihī masrūrā)।",
    en: "And he shall return to his spiritual companions jubilant and rejoicing (wa-yanqalibu ilā ahlihī masrūrā).",
    lexicon: "Root س-ر-ر (s-r-r): profound internal joy, bliss of salvation.",
    core_bn: "এবং সে সানন্দে তার পরিবার-পরিজনের কাছে ফিরবে।",
    core_en: "And return to his people in joy."
  },
  10: {
    bn: "আর পক্ষান্তরে যার আমলনামা তার পিঠের পেছন দিক হতে প্রদান করা হবে (ওয়া-আম্মা- মান ঊতিয়া কিতা-বাহূ ওয়ারা-আ যাহরিহ - wa-ammā man ūtiya kitābahū warā’a ẓahrih),",
    en: "While as for him who is given his codified record from behind his back (wa-ammā man ūtiya kitābahū warā’a ẓahrih),",
    lexicon: "Root ظ-ه-ر (ẓ-h-r): back; symbolizing ignominy and systemic rejection.",
    core_bn: "আর যার আমলনামা তার পিঠের পেছন থেকে দেওয়া হবে,",
    core_en: "But as for he who is given his record behind his back,"
  },
  11: {
    bn: "সে অচিরেই আর্তনাদ করে সম্পূর্ণ ধ্বংস ও মৃত্যুকে আহ্বান করবে (ফাসাওফা ইয়াদ‘ঊ ছুবূরা- - fa-sawfa yad‘ū thubūrā),",
    en: "He shall desperately invoke total annihilation and non-existence (fa-sawfa yad‘ū thubūrā),",
    lexicon: "Root ث-ب-ر (th-b-r): total destruction, wishing for irreversible annihilation.",
    core_bn: "সে মৃত্যুকে আহ্বান করবে,",
    core_en: "He will invoke destruction,"
  },
  12: {
    bn: "এবং সে প্রবেশ করবে প্রজ্বলিত জ্বলন্ত অগ্নিকুণ্ডে (ওয়া-ইয়াসলা- সা‘ঈরা- - wa-yaṣlā sa‘īrā)।",
    en: "And he shall enter to burn in the blazing fire of Sa'eer (wa-yaṣlā sa‘īrā).",
    lexicon: "Root س-ع-ر (s-'-r): furiously burning thermodynamic fire.",
    core_bn: "এবং জ্বলন্ত আগুনে পুড়বে।",
    core_en: "And enter to burn in a Blaze."
  },
  13: {
    bn: "নিশ্চয়ই সে পার্থিব জীবনে তার পরিবার-পরিজনের মাঝে আত্মবিস্মৃত ও অহমিকায় মগ্ন ছিল (ইন্নাহূ কা-না ফী আহলিহী মাসরূরা- - innahū kāna fī ahlihī masrūrā),",
    en: "Indeed, in his worldly lifespan he lived among his associates heedless and arrogantly self-satisfied (innahū kāna fī ahlihī masrūrā),",
    lexicon: "Superficial contentment masking cognitive denial of accountability.",
    core_bn: "নিশ্চয়ই সে তার পরিবারে আনন্দে মগ্ন ছিল,",
    core_en: "Indeed, he was among his people joyful in ignorance,"
  },
  14: {
    bn: "সে নিশ্চিত মনে ধারণা করত যে, তাকে কখনোই পুনরুত্থানে ফিরে যেতে হবে না (ইন্নাহূ যান্না আল্লাই ইয়াহূর - innahū ẓanna al lay yaḥūr),",
    en: "He falsely presumed that he would never return to undergo accounting (innahū ẓanna al lay yaḥūr),",
    lexicon: "Root ح-و-ر (ḥ-w-r): cyclical return, returning to origin.",
    core_bn: "সে ভাবত যে সে কখনোই ফিরে যাবে না,",
    core_en: "Indeed, he thought he would never return to God,"
  },
  15: {
    bn: "হ্যাঁ, অবশ্যই! নিশ্চয়ই তার প্রতিপালক তার সমস্ত কর্মকাণ্ডের উপর পূর্ণ পর্যবেক্ষণশীল ছিলেন (বালা- ইন্না রাব্বাহূ কা-না বিহী বাসীরা- - balā inna rabbahū kāna bihī baṣīrā)।",
    en: "Yea indeed! Verily his Sustaining Lord was ever watchful and observant of him (balā inna rabbahū kāna bihī baṣīrā).",
    lexicon: "Root ب-ص-ر (b-ṣ-r): absolute, uninterrupted empirical surveillance.",
    core_bn: "অবশ্যই! নিশ্চয়ই তার রব তার প্রতি পূর্ণ দৃষ্টি রাখছিলেন।",
    core_en: "Yes! Indeed, his Lord was ever seeing of him."
  },
  16: {
    bn: "অতএব আমি শপথ করছি সূর্যাস্তের রক্তিম সন্ধ্যারাগের (ফা-লা- উকসিমু বিশ-শাফাক - fa-lā uqsimu bish-shafaq),",
    en: "So I call to witness the radiant twilight afterglow of sunset (fa-lā uqsimu bish-shafaq),",
    lexicon: "Root ش-ف-ق (sh-f-q): twilight glow, optical atmospheric scattering at dusk.",
    core_bn: "অতএব আমি শপথ করছি সন্ধ্যার রক্তিম আভাময় আলোর,",
    core_en: "So I swear by the twilight glow,"
  },
  17: {
    bn: "এবং শপথ রজনীর এবং তা যা কিছু অন্ধকার দিয়ে একত্রিত ও আবৃত করে (ওয়াল-লাইলি ওয়া-মা- ওয়াকাক - wal-layli wa-mā wasaq),",
    en: "And by the night and all the nocturnal entities and forces it gathers together (wal-layli wa-mā wasaq),",
    lexicon: "Root و-س-ق (w-s-q): assembling, gathering into cohesion under nocturnal cover.",
    core_bn: "এবং রাতের এবং তা যা কিছু সমবেত করে,",
    core_en: "And by the night and what it envelops,"
  },
  18: {
    bn: "এবং শপথ চন্দ্রের, যখন তা পূর্ণিমার আলোয় পরিপূর্ণ ও সমাবৃত হয় (ওয়াল-কামারি ইযাত তাসাখ - wal-qamari idhā ttasaq),",
    en: "And by the moon when it reaches its full phase of illuminated alignment (wal-qamari idhā ttasaq),",
    lexicon: "Root و-س-ق (w-s-q): attaining fullness and astronomical coherence.",
    core_bn: "এবং চাঁদের যখন তা পূর্ণতায় রূপ নেয়,",
    core_en: "And by the moon when it becomes full,"
  },
  19: {
    bn: "তোমরা অবশ্যই স্তরে স্তরে এক পর্যায় হতে পরবর্তী উচ্চতর বা রূপান্তরের ধাপে ধাপে আরোহণ করবে (লাতারকাবুন্না তাবাকান ‘আন তাবাক - la-tarkabunna ṭabaqan ‘an ṭabaq)।",
    en: "You shall surely embark upon and traverse phase after phase, stratum upon stratum across physical, biological, and existential stages (la-tarkabunna ṭabaqan ‘an ṭabaq).",
    lexicon: "Root ر-ك-ب (r-k-b): mounting, traversing transitions; ط-ب-ق (ṭ-b-q): sequential evolutionary and cosmic stages.",
    core_bn: "তোমরা অবশ্যই ধাপে ধাপে এক স্তর থেকে অন্য স্তরে আরোহণ করবে।",
    core_en: "That you will surely embark upon stage after stage."
  },
  20: {
    bn: "অতএব তাদের কী হয়েছে যে তারা মহাজাগতিক ও ঐশী সত্যে বিশ্বাস স্থাপন করে না (ফা-মা- লাহুম লা- ইউ’মিনূন - fa-mā lahum lā yu’minūn)?",
    en: "What then ails them that they do not acknowledge and embrace empirical and spiritual faith (fa-mā lahum lā yu’minūn)?",
    lexicon: "Root أ-م-ن ('-m-n): cognitive conviction and alignment with truth.",
    core_bn: "তাদের কী হল যে তারা ঈমান আনে না?",
    core_en: "So what is with them that they do not believe?"
  },
  21: {
    bn: "এবং যখন তাদের সম্মুখে কুরআন পাঠ করা হয়, তখন তারা বিনম্র শ্রদ্ধায় সিজদায় অবনত হয় না (ওয়া-ইযা- কুরিয়া ‘আলাইহিমুল কুরআন লা- ইয়াসজুদূন - wa-idhā quri’a ‘alayhimu l-qur’ānu lā yasjudūn)?",
    en: "And when the Quran is recited unto them, they do not bow down in humble prostration and submission (wa-idhā quri’a ‘alayhimu l-qur’ānu lā yasjudūn)?",
    lexicon: "Root س-ج-د (s-j-d): total ontological and physical submission to the Creator.",
    core_bn: "এবং তাদের কাছে যখন কুরআন পাঠ করা হয় তখন তারা সিজদা করে না?",
    core_en: "And when the Quran is recited to them, they do not prostrate?"
  },
  22: {
    bn: "বরং যারা সত্যপ্রত্যাখ্যানকারী কাফির, তারা চরম অস্বীকৃতিতে মেতে থাকে (বালিল লাযীনা কাফারূ ইউকায্যিবূন - bali lladhīna kafarū yukadhdhibūn)।",
    en: "Nay, but those who disbelieve persist in active denial and repudiation (bali lladhīna kafarū yukadhdhibūn).",
    lexicon: "Root ك-ف-ر (k-f-r): covering truth; ك-ذ-ب (k-dh-b): denial.",
    core_bn: "বরং কাফিররা সত্যকে মিথ্যা প্রতিপন্ন করে।",
    core_en: "Nay, those who disbelieve persist in denial."
  },
  23: {
    bn: "অথচ আল্লাহ সম্যকভাবে অবগত রয়েছেন তারা তাদের অন্তরে কী গোপন করে সঞ্চয় করে রাখে (ওয়াল্লা-হু আ‘লামু বিমা- ইউ‘ঊন - wallāhu a‘lamu bi-mā yū‘ūn)।",
    en: "And Allah possesses exhaustive knowledge of all the internal motives and malice they harbor within (wallāhu a‘lamu bi-mā yū‘ūn).",
    lexicon: "Root و-ع-ي (w-'-y): storing in mental or emotional vessels.",
    core_bn: "অথচ আল্লাহ ভালো করেই জানেন তারা অন্তরে কী জমা করে রাখে।",
    core_en: "And Allah is most knowing of what they keep within."
  },
  24: {
    bn: "অতএব তাদের এক অতীব বেদনাদায়ক ও মর্মন্তুদ শাস্তির সংবাদ ঘোষণা করুন (ফা-বাশশিরহুম বি-‘আযা-বিন আলীম - fa-bashshirhum bi-‘adhābin alīm),",
    en: "So announce unto them a grievous, agonizing retribution (fa-bashshirhum bi-‘adhābin alīm),",
    lexicon: "Root ب-ش-ر (b-sh-r): formal pronouncement; أ-ل-م ('-l-m): intense suffering.",
    core_bn: "কাজেই তাদের যন্ত্রণাদায়ক শাস্তির সংবাদ দাও,",
    core_en: "So give them tidings of a painful punishment,"
  },
  25: {
    bn: "কিন্তু যারা ঈমান এনেছে এবং সৎকর্ম সম্পাদন করেছে, তাদের জন্য রয়েছে এক নিরবচ্ছিন্ন ও চিরন্তন পুরস্কার (ইল্লাল লাযীনা আ-মানূ ওয়া-‘আমিলুস সা-লিহা-তি লাহুম আজরুন গাইরু মামনূন - illā lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti lahum ajrun ghayru mamnūn)।",
    en: "Except those who attain faith and perform righteous harmonizing deeds; for them is an uninterrupted, never-ending reward (illā lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti lahum ajrun ghayru mamnūn).",
    lexicon: "Root م-ن-ن (m-n-n): curtailment or interruption; reward that is perpetual and without diminishing.",
    core_bn: "তবে যারা ঈমান আনে ও সৎকাজ করে তাদের জন্য রয়েছে কখনো শেষ না হওয়া নিরবচ্ছিন্ন পুরস্কার।",
    core_en: "Except for those who believe and do righteous deeds; for them is a reward uninterrupted."
  }
};

updateSurah(81, s81);
updateSurah(82, s82);
updateSurah(83, s83);
updateSurah(84, s84);

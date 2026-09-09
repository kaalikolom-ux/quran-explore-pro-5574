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
// Surah 85: Al-Buruj (22 ayahs)
// ==========================================
const s85 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে বিশাল নক্ষত্রমণ্ডল ও গ্যালাকটিক তারকারাজিসম্পন্ন আকাশমণ্ডল (ওয়াস-সামা-ই যা-তিল বুরূজ - wal-samā’i dhāti l-burūj),",
    en: "By the cosmic sky possessing towering constellations, stellar clusters and galactic fortresses (wal-samā’i dhāti l-burūj),",
    lexicon: "Root ب-ر-ج (b-r-j): high cosmic structures, zodiacal constellations and galactic towers.",
    core_bn: "শপথ নক্ষত্ররাজিশোভিত আকাশের,",
    core_en: "By the sky containing great stars,"
  },
  2: {
    bn: "এবং সাক্ষ্য সেই অবধারিত প্রতিশ্রুতিবদ্ধ বিচারের দিন (ওয়াল-ইয়াওমিল মাও‘ঊদ - wal-yawmi l-maw‘ūd),",
    en: "And by the promised, deterministically appointed Day of Ultimate Reckoning (wal-yawmi l-maw‘ūd),",
    lexicon: "Root و-ع-د (w-'-d): calibrated divine decree, immutable timeline.",
    core_bn: "এবং শপথ সেই প্রতিশ্রুত দিবসের,",
    core_en: "And by the promised Day,"
  },
  3: {
    bn: "এবং সাক্ষ্য প্রত্যক্ষকারী সচেতন পর্যবেক্ষক এবং প্রত্যক্ষকৃত বাস্তব সত্য (ওয়া-শা-হিদিওঁ ওয়া-মাশহূদ - wa-shāhidin wa-mashhūd)।",
    en: "And by the conscious observer that witnesses and the objective reality that is witnessed (wa-shāhidin wa-mashhūd).",
    lexicon: "Root ش-ه-د (sh-h-d): conscious observation, quantum and empirical verification.",
    core_bn: "এবং শপথ প্রত্যক্ষকারীর এবং যা প্রত্যক্ষ করা হয়।",
    core_en: "And by the witness and what is witnessed."
  },
  4: {
    bn: "ধ্বংস ও লয়প্রাপ্ত হয়েছে সেই ঐতিহাসিক পরিখা ও অগ্নিকুণ্ডের খননকারীরা (কুতিলা আসহা-বুল উখদূদ - qutila aṣḥābu l-ukhdūd),",
    en: "Destroyed and condemned were the tyrants who dug the trench of fiery persecution (qutila aṣḥābu l-ukhdūd),",
    lexicon: "Root خ-د-د (kh-d-d): deep linear trench; systemic ideological persecution.",
    core_bn: "ধ্বংস হয়েছিল গর্তের অধিপতিরা,",
    core_en: "Cursed were the companions of the trench,"
  },
  5: {
    bn: "প্রচুর জ্বালানি ও দহনশীল উপাদানে প্রজ্বলিত মহা অগ্নিকুণ্ড (আন্-না-রি যা-তিল ওয়াকূদ - an-nāri dhāti l-waqūd),",
    en: "The high-energy fire fueled with continuous combustible materials (an-nāri dhāti l-waqūd),",
    lexicon: "Root و-ق-د (w-q-d): combustion fuel, intense thermodynamic release.",
    core_bn: "প্রচুর ইন্ধনযুক্ত লেলিহান অগ্নিকুণ্ডের,",
    core_en: "The fire full of fuel,"
  },
  6: {
    bn: "যখন তারা সেই অগ্নিকুণ্ডের চারিপাশে অহমিকায় উপবিষ্ট ছিল (ইয হুম ‘আলাইহা- কু‘ঊদ - idh hum ‘alayhā qu‘ūd),",
    en: "When they sat casually around its perimeter observing (idh hum ‘alayhā qu‘ūd),",
    lexicon: "Root ق-ع-দ (q-'-d): sitting in unfeeling observation, desensitization to cruelty.",
    core_bn: "যখন তারা তার কিনারায় বসে ছিল,",
    core_en: "When they were sitting over it,"
  },
  7: {
    bn: "এবং মু’মিনদের সাথে তারা যা কিছু বর্বরোচিত আচরণ করছিল তা স্বচক্ষে প্রত্যক্ষ করছিল (ওয়া-হুম ‘আলা- মা- ইয়াফ‘আলূনা বিল-মু’মিনীনা শুহূদ - wa-hum ‘alā mā yaf‘alūna bil-mu’minīna shuhūd)।",
    en: "And were themselves active eyewitnesses to the horrific atrocities they inflicted upon the faithful believers (wa-hum ‘alā mā yaf‘alūna bil-mu’minīna shuhūd).",
    lexicon: "Direct cognitive and legal culpability through deliberate observation.",
    core_bn: "এবং তারা মুমিনদের সাথে যা করছিল তা স্বচক্ষে দেখছিল।",
    core_en: "And they, over what they were doing to the believers, were witnesses."
  },
  8: {
    bn: "আর তারা মু’মিনদের কেবল এই কারণেই নির্যাতন করেছিল যে, তারা মহাপরাক্রমশালী, সর্বপ্রশংসিত আল্লাহর প্রতি অবিচল ঈমান এনেছিল (ওয়া-মা- নাকামূ মিনহুম ইল্লা- আই ইউ’মিনূ বিল্লা-হিল ‘আযীযিল হামীদ - wa-mā naqamū minhum illā ay yu’minū billāhi l-‘azīzi l-ḥamīd),",
    en: "And they resented and persecuted them for no other reason than that they embraced faith in Allah, the Almighty Sovereign, the All-Praiseworthy (wa-mā naqamū minhum illā ay yu’minū billāhi l-‘azīzi l-ḥamīd),",
    lexicon: "Root ن-ق-م (n-q-m): deep-seated resentment against moral integrity; ع-ز-ز ('-z-z): absolute sovereignty.",
    core_bn: "তারা তাদের কেবল এজন্যই নির্যাতন করেছিল যে তারা পরাক্রমশালী প্রশংসিত আল্লাহর প্রতি ঈমান এনেছিল,",
    core_en: "And they resented them not except that they believed in Allah, the Exalted in Might, the Praiseworthy,"
  },
  9: {
    bn: "যাঁর রয়েছে সমগ্র আকাশমণ্ডল ও পৃথিবীর সার্বভৌম মালিকানা ও শাসনক্ষমতা; এবং আল্লাহ প্রতিটি বস্তুর উপর প্রত্যক্ষ সাক্ষী ও পরিদর্শক (আল্লাযী লাহূ মুলকুস সামা-ওয়া-তি ওয়াল-আরদি ওয়াল্লা-হু ‘আলা- কুল্লি শাই’ইন শাহীদ - alladhī lahū mulku s-samāwāti wal-arḍi wallāhu ‘alā kulli shay’in shahīd)।",
    en: "Unto Whom belongs the absolute sovereignty of the heavens and the earth; and Allah is an all-encompassing Witness over all existence (alladhī lahū mulku s-samāwāti wal-arḍi wallāhu ‘alā kulli shay’in shahīd).",
    lexicon: "Universal ontological jurisdiction and immutable surveillance.",
    core_bn: "আসমান ও জমিনের সার্বভৌমত্ব যাঁর; এবং আল্লাহ সবকিছুর উপর প্রত্যক্ষদর্শী।",
    core_en: "To Whom belongs the dominion of the heavens and the earth; and Allah is Witness over all things."
  },
  10: {
    bn: "নিশ্চয়ই যারা বিশ্বাসী পুরুষ ও বিশ্বাসী নারীদের নিপীড়ন ও নির্যাতন করেছে অতঃপর অনুশোচনায় তওবা করেনি, তাদের জন্য রয়েছে জাহান্নামের শাস্তি এবং তাদের জন্য রয়েছে চরম দহনকারী অগ্নির দণ্ড (ইন্নাল্লাযীনা ফাতানুল মু’মিনীনা ওয়াল-মু’মিনা-তি ছুম্মা লাম ইয়াতূবূ ফালাহুম ‘আযা-বু জাহান্নামা ওয়া-লাহুম ‘আযা-বুল হারীক - inna lladhīna fatanū l-mu’minīna wal-mu’mināti thumma lam yatūbū fa-lahum ‘adhābu jahannama wa-lahum ‘adhābu l-ḥarīq),",
    en: "Indeed, those who persecuted the believing men and believing women and then did not repent, for them is the retribution of Hell, and for them is the penalty of the Scorching Inferno (inna lladhīna fatanū l-mu’minīna wal-mu’mināti thumma lam yatūbū fa-lahum ‘adhābu jahannama wa-lahum ‘adhābu l-ḥarīq),",
    lexicon: "Root ف-ت-ن (f-t-n): violent persecution, smelting under torture; ح-ر-ق (ḥ-r-q): scorching combustion.",
    core_bn: "যারা বিশ্বাসী নর-নারীকে নির্যাতন করেছে ও তওবা করেনি, তাদের জন্য জাহান্নামের ও দহনের শাস্তি রয়েছে,",
    core_en: "Indeed, those who have tortured the believing men and women and not repented will have the punishment of Hell and the Burning Fire,"
  },
  11: {
    bn: "নিশ্চয়ই যারা ঈমান এনেছে এবং পরিশুদ্ধ কর্ম সম্পাদন করেছে, তাদের জন্য রয়েছে এমন জান্নাত যার তলদেশে প্রবহমান নদীমালা; এটিই হলো মহাসাফল্য (ইন্নাল্লাযীনা আ-মানূ ওয়া-‘আমিলুস সা-লিহা-তি লাহুম জান্না-তুন তাজরী মিন তাহতিহাল আনহা-রু যা-লিকাল ফাওযুল কাবীর - inna lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti lahum jannātun tajrī min taḥtihā l-anhāru dhālika l-fawzu l-kabīr)।",
    en: "Indeed, those who attained faith and performed righteous harmonizing deeds, for them are lush gardens beneath which rivers flow; that is the supreme and monumental achievement (inna lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti lahum jannātun tajrī min taḥtihā l-anhāru dhālika l-fawzu l-kabīr).",
    lexicon: "Root ف-و-ز (f-w-z): ultimate victory, lasting equilibrium in the celestial biosphere.",
    core_bn: "নিশ্চয়ই যারা ঈমান এনেছে ও সৎকাজ করেছে তাদের জন্য রয়েছে নদীপ্রবাহী জান্নাত; এটিই মহাসাফল্য।",
    core_en: "Indeed, those who have believed and done righteous deeds will have gardens beneath which rivers flow. That is the great attainment."
  },
  12: {
    bn: "নিশ্চয়ই তোমার প্রতিপালকের পাকড়াও এবং বিচারিক কর্তৃত্ব অত্যন্ত কঠোর ও অপ্রতিরোধ্য (ইন্না বাতশা রাব্বিকা লাশাদীদ - inna baṭsha rabbika la-shadīd)।",
    en: "Indeed, the sovereign seizure and systemic retribution of your Sustainer is immensely powerful and unyielding (inna baṭsha rabbika la-shadīd).",
    lexicon: "Root ب-ط-ش (b-ṭ-sh): decisive irresistible grasp; ش-د-د (sh-d-d): supreme intensity.",
    core_bn: "নিশ্চয়ই তোমার রবের পাকড়াও অত্যন্ত কঠিন।",
    core_en: "Indeed, the seizure of your Lord is severe."
  },
  13: {
    bn: "নিশ্চয়ই তিনি প্রথমবার সৃষ্টির সূচনা ঘটান এবং তিনিই পুনরায় তার আবর্তন ও পুনরুত্থান সাধন করেন (ইন্নাহূ হুওয়া ইউবদি’উ ওয়া-ইউ‘ঈদ - innahū huwa yubdi’u wa-yu‘īd),",
    en: "Indeed, it is He who originates all physical creation from non-existence, and He who continuously reconstitutes and repeats it (innahū huwa yubdi’u wa-yu‘īd),",
    lexicon: "Root ب-د-أ (b-d-'): initial genesis; ع-و-د ('-w-d): cyclical reconstitution, resurrection.",
    core_bn: "নিশ্চয়ই তিনিই প্রথম সৃষ্টি করেন এবং তিনিই পুনরাবৃত্তি ঘটান,",
    core_en: "Indeed, it is He who originates creation and repeats it,"
  },
  14: {
    bn: "এবং তিনি পরম ক্ষমাশীল, অপার ভালোবাসাময় ও পরম স্নেহশীল (ওয়া-হুওয়াল গাফূরুল ওয়াদূদ - wa-huwa l-ghafūru l-wadūd),",
    en: "And He is the All-Forgiving, the Boundlessly Loving and Affectionate (wa-huwa l-ghafūru l-wadūd),",
    lexicon: "Root غ-ف-ر (gh-f-r): protective shielding; ও-د-د (w-d-d): active nurturing love.",
    core_bn: "এবং তিনি পরম ক্ষমাশীল, পরম প্রেমময়,",
    core_en: "And He is the Forgiving, the Affectionate,"
  },
  15: {
    bn: "মহিমান্বিত মহাজাগতিক আরশ ও সার্বভৌম কর্তৃত্বের অধিপতি (যুল-‘আরশিল মাজীদ - dhu l-‘arshi l-majīd),",
    en: "Lord of the Majestic Cosmic Throne and Supreme Sovereignty (dhu l-‘arshi l-majīd),",
    lexicon: "Root ع-ر-ش ('-r-sh): throne of cosmic governance; م-ج-দ (m-j-d): boundless glory.",
    core_bn: "সম্মানিত আরশের মালিক,",
    core_en: "Owner of the Throne, the Glorious,"
  },
  16: {
    bn: "তিনি যা কিছু ইচ্ছা করেন, তা অনায়াসে সুসম্পাদনকারী (ফা‘‘আ-লুল লিমা- ইউরীদ - fa‘‘ālul limā yurīd)।",
    en: "The Unhindered Executor of whatever He determines and wills (fa‘‘ālul limā yurīd).",
    lexicon: "Root ف-ع-ل (f-'-l): absolute execution without physical impediment.",
    core_bn: "তিনি যা চান তা-ই পুরোপুরি বাস্তবায়নকারী।",
    core_en: "Effecter of what He intends."
  },
  17: {
    bn: "তোমার নিকট কি সেই উদ্ধত বিদ্রোহী সেনাদলের ঐতিহাসিক সংবাদ পৌঁছেছে (হাল আতা-কা হাদীছুল জুনূদ - hal atāka ḥadīthu l-junūd),",
    en: "Has there reached you the historic account of the arrogant mobilized forces (hal atāka ḥadīthu l-junūd),",
    lexicon: "Root ج-ن-দ (j-n-d): mobilized armies arrayed against natural and divine truth.",
    core_bn: "তোমার কাছে কি সৈন্যবাহিনীর সংবাদ এসেছে?",
    core_en: "Has there reached you the story of the soldiers -"
  },
  18: {
    bn: "স্বৈরাচারী ফেরাউন এবং ধ্বংসপ্রাপ্ত সামূদ জাতির (ফির‘আউনা ওয়া-ছামূদ - fir‘awna wa-thamūd)?",
    en: "Of Pharaoh and Thamud (fir‘awna wa-thamūd)?",
    lexicon: "Archetypes of imperial authoritarianism and technological arrogance meeting ruin.",
    core_bn: "ফেরাউন ও সামূদ জাতির?",
    core_en: "Of Pharaoh and Thamud?"
  },
  19: {
    bn: "বরং যারা সত্যপ্রত্যাখ্যানকারী কাফির, তারা অন্ধ অস্বীকৃতি ও হঠকারিতায় লিপ্ত রয়েছে (বালিল লাযীনা কাফারূ ফী তাকযীব - bali lladhīna kafarū fī takdhīb),",
    en: "Nay, but those who disbelieve are persistently immersed in denial and cognitive resistance (bali lladhīna kafarū fī takdhīb),",
    lexicon: "Root ك-ذ-ب (k-dh-b): perpetual refusal of verified evidence.",
    core_bn: "বরং কাফিররা সত্য অস্বীকারে নিমগ্ন রয়েছে,",
    core_en: "But they who disbelieve are in persistent denial,"
  },
  20: {
    bn: "অথচ আল্লাহ তাদের অলক্ষ্য হতে চতুর্দিক থেকে সম্পূর্ণ পরিবেষ্টন করে রেখেছেন (ওয়াল্লা-হু মিওঁ ওয়ারা-ইহিম মুহীত - wallāhu miw warā’ihim muḥīṭ)।",
    en: "While Allah encompasses and contains them from behind their awareness on all dimensional fronts (wallāhu miw warā’ihim muḥīṭ).",
    lexicon: "Root ح-و-ط (ḥ-w-ṭ): comprehensive geometric and ontological containment.",
    core_bn: "অথচ আল্লাহ তাদের পেছন থেকে সম্পূর্ণরূপে পরিবেষ্টন করে আছেন।",
    core_en: "While Allah encompasses them from behind."
  },
  21: {
    bn: "বস্তুত এটি এক পরম সম্মানিত ও মহিমান্বিত চিরন্তন কুরআন (বাল হুওয়া কুরআনুম মাজীদ - bal huwa qur’ānum majīd),",
    en: "Nay, this is an Exalted, Glorious Quran of timeless wisdom (bal huwa qur’ānum majīd),",
    lexicon: "Root ق-ر-أ (q-r-'): timeless recited truth; م-ج-د (m-j-d): supreme nobility.",
    core_bn: "বরং এটি এক সম্মানিত কুরআন,",
    core_en: "But this is an honored Quran,"
  },
  22: {
    bn: "যা সংরক্ষিত ফলকে এক অবিনশ্বর, সুরক্ষিত মাস্টার ম্যাট্রিক্সে লিপিবদ্ধ রয়েছে (ফী লাওহিম মাহফূয - fī lawhim maḥfūẓ)।",
    en: "Preserved in the Invariant Protected Tablet, an unalterable cosmic archetype (fī lawhim maḥfūẓ).",
    lexicon: "Root ل-و-ح (l-w-ḥ): permanent tablet/matrix; ح-ف-ظ (ḥ-f-ẓ): absolute immutable security from entropy.",
    core_bn: "সুরক্ষিত ফলকে সংরক্ষিত।",
    core_en: "In a Preserved Slate."
  }
};

// ==========================================
// Surah 86: At-Tariq (17 ayahs)
// ==========================================
const s86 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে অনন্ত মহাকাশ এবং রজনীতে মহাজাগতিক অন্ধকার ভেদ করে আবির্ভূত স্পন্দনশীল নক্ষত্র (ওয়াস-সামা-ই ওয়াত-তা-রিক - wal-samā’i waṭ-ṭāriq),",
    en: "By the cosmic sky and the nocturnal piercing pulsar that strikes through the dark void (wal-samā’i waṭ-ṭāriq),",
    lexicon: "Root ط-ر-ق (ṭ-r-q): striking rhythmically, pulsating knock; astronomical pulsar.",
    core_bn: "শপথ আসমানের এবং রাতে আগমনকারীর,",
    core_en: "By the sky and the night comer -"
  },
  2: {
    bn: "এবং কিসে তোমাকে উপলব্ধি করাবে সেই স্পন্দনশীল রাতের মহাজাগতিক বস্তু কী (ওয়া-মা- আদরা-কা মাত-তা-রিক - wa-mā adrāka maṭ-ṭāriq)?",
    en: "And what can convey to you the profound reality of that nocturnal striker (wa-mā adrāka maṭ-ṭāriq)?",
    lexicon: "Interrogation highlighting extraordinary astrophysical phenomenon.",
    core_bn: "কিসে তোমাকে জানাবে রাতে আগমনকারী কী?",
    core_en: "And what can make you know what is the night comer?"
  },
  3: {
    bn: "তা হলো তীব্র বিকিরণে অন্ধকার ভেদকারী এক প্রদীপ্ত তীক্ষ্ণ নক্ষত্র (আন্-নাজমুস সা-কিব - an-najmu th-thāqib)! ",
    en: "It is the piercing star emitting high-intensity radiation that penetrates cosmic darkness (an-najmu th-thāqib)!",
    lexicon: "Root ث-ق-ب (th-q-b): piercing, drilling through matter/space; focused beam of radiation.",
    core_bn: "তা এক তীব্র উজ্জ্বল আলোকময় নক্ষত্র!",
    core_en: "It is the piercing star!"
  },
  4: {
    bn: "প্রতিটি মানবসত্তার উপরই নিশ্চয়ই এক অতন্দ্র সার্বক্ষণিক তত্ত্বাবধায়ক ও সংরক্ষক নিয়োজিত রয়েছে (ইন কুল্লু নাফসিল লাম্মা- ‘আলাইহা- হা-ফিয - in kullu nafsin lammā ‘alayhā ḥāfiẓ)।",
    en: "There is not a single conscious soul but has over it an appointed, vigilant guardian and recorder (in kullu nafsin lammā ‘alayhā ḥāfiẓ).",
    lexicon: "Root ح-ف-ظ (ḥ-f-ẓ): continuous data retention and ethical preservation of every conscious life.",
    core_bn: "প্রত্যেক আত্মার উপরই একজন সংরক্ষক রয়েছে।",
    core_en: "There is no soul but that it has over it a protector."
  },
  5: {
    bn: "অতএব মানুষ যেন গভীর বৈজ্ঞানিক দৃষ্টিতে পর্যবেক্ষণ করে তাকে কী মৌলিক উপাদান হতে সৃষ্টি করা হয়েছে (ফালয়ানযুরিল ইনসা-নু মিম্মা খুলিক - fal-yanẓuri l-insānu mimma khuliq);",
    en: "So let the human being scrutinize with empirical reflection from what basic substance he was synthesized (fal-yanẓuri l-insānu mimma khuliq);",
    lexicon: "Root ن-ظ-ر (n-ẓ-r): analytical and biological investigation; خ-ل-ق (kh-l-q): somatic synthesis.",
    core_bn: "অতএব মানুষ লক্ষ্য করুক কী থেকে তাকে সৃষ্টি করা হয়েছে;",
    core_en: "So let man observe from what he was created;"
  },
  6: {
    bn: "তাকে সৃষ্টি করা হয়েছে প্রবল শক্তিতে সবেগে উৎক্ষিপ্ত তরল হতে (খুলিকা মিম মা-ইন দা-ফিক - khuliqa mim mā’in dāfiq),",
    en: "He was created from an energetically propelled, gushing fluid (khuliqa mim mā’in dāfiq),",
    lexicon: "Root د-ف-ق (d-f-q): forcefully ejected, ejaculated gamete-bearing fluid.",
    core_bn: "তাকে সৃষ্টি করা হয়েছে সবেগে নির্গত তরল থেকে,",
    core_en: "He was created from a fluid, ejected,"
  },
  7: {
    bn: "যা নির্গত হয় মেরুদণ্ডীয় কশেরুকা এবং বক্ষপঞ্জরের মধ্যবর্তী প্রজনন অক্ষ হতে (ইয়াখরুজু মিম বাইনিস সুলবি ওয়াত-তারা-ইব - yakhruju mim bayni ṣ-ṣulbi wat-tarā’ib)।",
    en: "Originating through developmental pathways traversing between the spinal column and the thoracic-pelvic ribs (yakhruju mim bayni ṣ-ṣulbi wat-tarā’ib).",
    lexicon: "Root ص-ل-ب (ṣ-l-b): vertebral column; ت-ر-ب (t-r-b): ribcage/pelvic arch; embryonic descent of gonadal vascular and neural pathways.",
    core_bn: "যা নির্গত হয় মেরুদণ্ড ও বক্ষপঞ্জরের মধ্যস্থল থেকে।",
    core_en: "Emerging from between the backbone and the ribs."
  },
  8: {
    bn: "নিশ্চয়ই তিনি তাকে মৃত্যুর পর পুনরায় স্বরূপে ফিরিয়ে আনতে সম্পূর্ণভাবে সক্ষম (ইন্নাহূ ‘আলা- রাজ‘ইহী লাকা-দির - innahū ‘alā raj‘ihī la-qādir),",
    en: "Indeed, He is fully capable of reconstituting and resurrecting him back to life (innahū ‘alā raj‘ihī la-qādir),",
    lexicon: "Root ر-ج-ع (r-j-'): return, reconstitution; ق-د-ر (q-d-r): absolute capacity.",
    core_bn: "নিশ্চয়ই তিনি তাকে পুনরায় ফিরিয়ে আনতে পুরোপুরি সক্ষম,",
    core_en: "Indeed, Allah, to return him to life, is Able,"
  },
  9: {
    bn: "যেদিন যাবতীয় গোপন রহস্য, উদ্দেশ্য ও অভ্যন্তরীণ তথ্য পুঙ্খানুপুঙ্খভাবে উন্মোচিত ও পরীক্ষিত হবে (ইয়াওমা তুবলাস সারা-ইর - yawma tublā s-sarā’ir),",
    en: "The Day when all internal secrets, concealed motives and hidden intentions shall be forensically scrutinized and unveiled (yawma tublā s-sarā’ir),",
    lexicon: "Root ب-ل-و (b-l-w): rigorous testing, forensic exposure; س-ر-ر (s-r-r): internal psychological data.",
    core_bn: "যেদিন সমস্ত গোপন বিষয় উন্মোচিত ও যাচাই করা হবে,",
    core_en: "The Day when secrets will be put on trial,"
  },
  10: {
    bn: "তখন মানুষের নিজের কোনো প্রতিরোধমূলক শক্তি থাকবে না এবং থাকবে না কোনো সাহায্যকারী (ফা-মা- লাহূ মিন কুওওয়াতিওঁ ওয়া-লা- না-সির - fa-mā lahū min quwwatin wa-lā nāṣir)।",
    en: "Then the human shall possess neither intrinsic kinetic strength to resist nor any external savior to assist him (fa-mā lahū min quwwatin wa-lā nāṣir).",
    lexicon: "Total loss of personal autonomy and external leverage before universal justice.",
    core_bn: "তখন তার কোনো শক্তি থাকবে না এবং কোনো সাহায্যকারীও থাকবে না।",
    core_en: "Then he will have no power and no helper."
  },
  11: {
    bn: "সাক্ষ্য দিচ্ছে চক্রাকারে আবর্তনশীল বৃষ্টি ও বাষ্পচক্রের অধিকারী বায়ুমণ্ডলীয় আকাশ (ওয়াস-সামা-ই যা-তির রাজ‘ - wal-samā’i dhāti r-raj‘),",
    en: "By the atmospheric sky endowed with cyclical return, precipitation and thermodynamic recurrence (wal-samā’i dhāti r-raj‘),",
    lexicon: "Root ر-ج-ع (r-j-'): cyclical atmospheric return; evaporation, condensation, precipitation cycle.",
    core_bn: "শপথ চক্রাকারে ফিরে আসা বৃষ্টিবাহী আকাশের,",
    core_en: "By the sky which returns rain,"
  },
  12: {
    bn: "এবং সাক্ষ্য বৃক্ষলতার অঙ্কুরোদগম ও ভূত্বকীয় ফল্টলাইনে বিদীর্ণ হওয়ার ক্ষমতাসম্পন্ন পৃথিবী (ওয়াল-আরদি যা-তিস সাদ‘ - wal-arḍi dhāti ṣ-ṣad‘),",
    en: "And by the terrestrial earth endowed with cleaving faultlines, fissures and seed-germinating fractures (wal-arḍi dhāti ṣ-ṣad‘),",
    lexicon: "Root ص-د-ع (ṣ-d-'): cleaving open soil crust for shoots; geological plate boundaries and seismic faulting.",
    core_bn: "এবং শপথ বিদীর্ণ হওয়ার ক্ষমতাসম্পন্ন জমিনের,",
    core_en: "And by the earth which cracks open,"
  },
  13: {
    bn: "নিশ্চয়ই এই কুরআন সত্য ও মিথ্যার চূড়ান্ত পার্থক্যকারী এক অকাট্য সিদ্ধান্তকারী বাণী (ইন্নাহূ লাকাওলুন ফাসল - innahū la-qawlun faṣl),",
    en: "Indeed, this revelation is a definitive, decisive discourse separating truth from falsehood (innahū la-qawlun faṣl),",
    lexicon: "Root ف-ص-ل (f-ṣ-l): categorical demarcation, immutable truth criteria.",
    core_bn: "নিশ্চয়ই এটি এক চূড়ান্ত ফয়সালাকারী বাণী,",
    core_en: "Indeed, the Quran is a decisive statement,"
  },
  14: {
    bn: "এবং এটি কোনো অর্থহীন হাসি-ঠাট্টা বা তুচ্ছ তামাশা নয় (ওয়া-মা- হুওয়া বিল-হাযল - wa-mā huwa bil-hazl)।",
    en: "And it is not a matter of frivolous jesting or casual amusement (wa-mā huwa bil-hazl).",
    lexicon: "Root ه-ز-ল (h-z-l): triviality, entropy of serious meaning.",
    core_bn: "এবং এটি কোনো অর্থহীন তামাশা নয়।",
    core_en: "And it is not amusement."
  },
  15: {
    bn: "নিশ্চয়ই তারা সত্যকে স্তব্ধ করার জন্য জটিল ষড়যন্ত্র ও কৌশল আঁটছে (ইন্নাহুম ইয়াকীদূনা কাইদা- - innahum yakīdūna kaydā),",
    en: "Indeed, they are actively contriving intricate plots to suppress reality (innahum yakīdūna kaydā),",
    lexicon: "Root ك-ي-د (k-y-d): deceptive strategic conspiracy against truth.",
    core_bn: "নিশ্চয়ই তারা জটিল চক্রান্ত করছে,",
    core_en: "Indeed, they are planning a plan,"
  },
  16: {
    bn: "আর আমিও তাদের মোকাবেলায় অমোঘ মহাজাগতিক পরিকল্পনা ও কৌশল কার্যকর করছি (ওয়া-আকীদু কাইদা- - wa-akīdu kaydā)।",
    en: "And I am executing a decisive cosmic counter-plan that ensures truth prevails (wa-akīdu kaydā).",
    lexicon: "Divine deterministic countermeasures dismantling falsehood.",
    core_bn: "আর আমিও সুদৃঢ় কৌশল অবলম্বন করছি।",
    core_en: "But I am planning a plan."
  },
  17: {
    bn: "অতএব সত্যপ্রত্যাখ্যানকারী কাফিরদের অবকাশ দিন; তাদের কিছুটা সময়ের জন্য ছাড় দিন (ফামাহ্হিলিল কা-ফিরীনা আমহিলহুম রুওয়াইদা- - fa-mahhili l-kāfirīna amhilhum ruwaydā)।",
    en: "So grant respite to the obstinate deniers of truth; concede them a momentary, transient reprieve (fa-mahhili l-kāfirīna amhilhum ruwaydā).",
    lexicon: "Root م-ه-ل (m-h-l): temporary delay, allowing entropy to expose itself.",
    core_bn: "কাজেই কাফিরদের অবকাশ দাও, তাদের সামান্য সময়ের জন্য ছাড় দাও।",
    core_en: "So allow time for the disbelievers. Leave them awhile."
  }
};

// ==========================================
// Surah 87: Al-A'la (19 ayahs)
// ==========================================
const s87 = {
  1: {
    bn: "তুমি তোমার সর্বোচ্চ ও সর্বশ্রেষ্ঠ প্রতিপালকের নামের মহিমা ও পবিত্রতা ঘোষণা কর (সাব্বিহিসমা রাব্বিকাল আ‘লা- - sabbiḥi sma rabbika l-a‘lā),",
    en: "Glorify the exalted name of your Sustaining Lord, the Most High (sabbiḥi sma rabbika l-a‘lā),",
    lexicon: "Root س-ب-ح (s-b-ḥ): declaring absolute perfection, transcending all flaws; ع-ل-و ('-l-w): supreme ontological elevation.",
    core_bn: "তোমার সর্বোচ্চ রবের নামের পবিত্রতা ঘোষণা কর,",
    core_en: "Exalt the name of your Lord, the Most High,"
  },
  2: {
    bn: "যিনি সমগ্র সৃষ্টিকে অনস্তিত্ব হতে অস্তিত্বে এনেছেন, অতঃপর তাকে সুষম গঠন ও ভারসাম্যে সুবিন্যস্ত করেছেন (আল্লাযী খালাকা ফাসাওওয়া- - alladhī khalaqa fa-sawwā),",
    en: "Who originated all creation, then proportioned, calibrated, and perfected its physical structure (alladhī khalaqa fa-sawwā),",
    lexicon: "Root خ-ل-ق (kh-l-q): foundational genesis; س-و-ي (s-w-y): symmetrical equilibration across all systems.",
    core_bn: "যিনি সৃষ্টি করেছেন এবং সুষমভাবে বিন্যস্ত করেছেন,",
    core_en: "Who created and proportioned,"
  },
  3: {
    bn: "এবং যিনি প্রতিটি অস্তিত্বের পরিমাপ ও ভৌত বৈশিষ্ট্য সুনির্দিষ্টভাবে নির্ধারণ করেছেন, অতঃপর তাকে তার বিকাশের পথে পরিচালিত করেছেন (ওয়াল্লাযী কাদ্দারা ফাহাদা- - walladhī qaddara fa-hadā),",
    en: "And Who precisely calibrated the quantitative laws and capacities of all entities, then guided each to its functional purpose (walladhī qaddara fa-hadā),",
    lexicon: "Root ق-د-ر (q-d-r): mathematical determination of physical constants; ه-د-ي (h-d-y): innate teleological guidance.",
    core_bn: "এবং যিনি পরিমাপ নির্ধারণ করেছেন অতঃপর পথনির্দেশ দিয়েছেন,",
    core_en: "And Who destined and then guided,"
  },
  4: {
    bn: "এবং যিনি সবুজ চারণভূমি ও বনস্পতি উদ্গত করেছেন (ওয়াল্লাযী আখরাজাল মার‘আ- - walladhī akhraja l-mar‘ā),",
    en: "And Who brings forth the flourishing green pastures and botanical ecosystems (walladhī akhraja l-mar‘ā),",
    lexicon: "Root ر-ع-ي (r-'-y): vegetative biomass sustaining herbivorous and planetary life.",
    core_bn: "এবং যিনি চারণভূমি ও সবুজ উদ্ভিদ উৎপন্ন করেছেন,",
    core_en: "And Who brings out the pasture,"
  },
  5: {
    bn: "অতঃপর চক্রাকারে তাকে কালচে ও শুষ্ক খড়কুটোয় রূপান্তরিত করেছেন (ফাজা‘আলাহূ গুছা-আন আহওয়া- - fa-ja‘alahū ghuthā’an aḥwā)।",
    en: "Then transforms it into dark, decaying organic humus and withered stubble (fa-ja‘alahū ghuthā’an aḥwā).",
    lexicon: "Root غ-ث-و (gh-th-w): dry withered debris; ح-و-ي (ḥ-w-y): dark coloration from biochemical decomposition.",
    core_bn: "অতঃপর তাকে রূপ দিয়েছেন শুকনো কালচে খড়কুটোয়।",
    core_en: "And then makes it black stubble."
  },
  6: {
    bn: "আমি অচিরেই তোমাকে এই কুরআন আত্মস্থ করাব, ফলে তুমি তা কখনোই ভুলে যাবে না (সানুক্রি’উকা ফালা- তানসা- - sanuqri’uka fa-lā tansā),",
    en: "We shall cause you to recite and assimilate this revelation, so you shall not forget (sanuqri’uka fa-lā tansā),",
    lexicon: "Root ق-ر-أ (q-r-'): neural cognitive encoding; ن-س-ي (n-s-y): protection from memory decay.",
    core_bn: "আমি তোমাকে পড়াব, ফলে তুমি ভুলবে না,",
    core_en: "We will make you recite, and you will not forget,"
  },
  7: {
    bn: "কেবল তা ব্যতীত যা আল্লাহ ইচ্ছা করেন; নিশ্চয়ই তিনি প্রকাশ্য আলোক-উজ্জ্বল বাস্তবতা এবং যা অতি সূক্ষ্ম ও গোপন থাকে তা সম্যক অবগত (ইল্লা- মা- শা-আল্লা-হু ইন্নাহূ ইয়া‘লামুল জাহরা ওয়া-মা- ইয়াখফা- - illā mā shā’allāhu innahū ya‘lamu l-jahra wa-mā yakhfā)।",
    en: "Except what Allah wills; indeed, He knows what is manifestly apparent and whatever remains subatomic, subtle, and concealed (illā mā shā’allāhu innahū ya‘lamu l-jahra wa-mā yakhfā).",
    lexicon: "Root ج-ه-ر (j-h-r): manifest photons/audible signals; خ-ف-ي (kh-f-y): microscopic hidden states.",
    core_bn: "আল্লাহ যা ইচ্ছা করেন তা ছাড়া; নিশ্চয়ই তিনি প্রকাশ্য ও গোপন সবকিছু জানেন।",
    core_en: "Except what Allah should will. Indeed, He knows what is declared and what is hidden."
  },
  8: {
    bn: "এবং আমি তোমার জন্য সহজ ও ভারসাম্যপূর্ণ কল্যাণময় জীবনবিধানের পথকে অত্যন্ত সুগম করে দেব (ওয়া-নুয়াসসিরুকা লিল-ইউসরা- - wa-nuyassiruka lil-yusrā)।",
    en: "And We shall facilitate for you the path of natural harmony, virtue and ease (wa-nuyassiruka lil-yusrā).",
    lexicon: "Root ي-س-ر (y-s-r): frictionless alignment with moral and universal ease.",
    core_bn: "এবং আমি তোমার জন্য সহজ পথকে সুগম করে দেব।",
    core_en: "And We will ease you toward ease."
  },
  9: {
    bn: "অতএব তুমি উপদেশ দিতে থাক, যদি এই উপদেশ কোনো উপকারে আসে (ফাযাক্কির ইন নাফা‘আতিয যিকরা- - fa-dhakkir in nafa‘ati dh-dhikrā)।",
    en: "So remind continuously, so long as the reminder brings cognitive and spiritual benefit (fa-dhakkir in nafa‘ati dh-dhikrā).",
    lexicon: "Root ذ-ك-ر (dh-k-r): activating conscience; ن-ف-ع (n-f-'): tangible constructive utility.",
    core_bn: "কাজেই উপদেশ দাও যদি উপদেশ উপকারে আসে।",
    core_en: "So remind, if the reminder should benefit;"
  },
  10: {
    bn: "অচিরেই সেই ব্যক্তি এই উপদেশ গ্রহণ করবে, যে অন্তরে পরম স্রষ্টার ভয় ও সচেতন শ্রদ্ধা পোষণ করে (সাইয়াযযাক্কারু মাই ইয়াক্শা- - sayadhdhakkaru may yakhshā),",
    en: "He who harbors reverent awe of his Creator will readily heed the reminder and reflect (sayadhdhakkaru may yakhshā),",
    lexicon: "Root خ-ش-ي (kh-sh-y): intellectual and spiritual reverence.",
    core_bn: "যে ভয় করে সে উপদেশ গ্রহণ করবে,",
    core_en: "He who fears will be reminded,"
  },
  11: {
    bn: "এবং তা হতে সম্পূর্ণ দূরে সরে থাকবে চরম হতভাগ্য ও দুর্ভাগা ব্যক্তি (ওয়া-ইয়াতাজান্নাবুহাল আশকা- - wa-yatajannabuhā l-ashqā),",
    en: "While the wretched rebel who willfully debases himself will avoid it (wa-yatajannabuhā l-ashqā),",
    lexicon: "Root শ-ক-و (sh-q-w): wretchedness born of moral obstinacy.",
    core_bn: "এবং সবচেয়ে হতভাগা তা এড়িয়ে চলবে,",
    core_en: "But the wretched one will avoid it -"
  },
  12: {
    bn: "যে ব্যক্তি প্রবেশ করবে মহাধ্বংসী তীব্র প্রজ্বলিত মহা অগ্নিকুণ্ডে (আল্লাযী ইয়াসলান না-রাল কুবরা- - alladhī yaṣla n-nāra l-kubrā),",
    en: "He who shall enter to burn in the Supreme Fire of intense thermonuclear degradation (alladhī yaṣla n-nāra l-kubrā),",
    lexicon: "Root ص-ل-ي (ṣ-l-y): full exposure to thermal combustion; ك-ب-ر (k-b-r): superlative greatness.",
    core_bn: "যে মহা আগুনে প্রবেশ করবে,",
    core_en: "He who will enter and burn in the greatest Fire,"
  },
  13: {
    bn: "অতঃপর সেখানে সে না লাভ করবে চিরন্তন মৃত্যু, আর না লাভ করবে স্বস্তিময় জীবন (ছুম্মা লা- ইয়ামূতু ফীহা- ওয়া-লা- ইয়াহইয়া- - thumma lā yamūtu fīhā wa-lā yaḥyā)।",
    en: "Wherein he shall neither die so as to end his suffering, nor live a life of comfort and consciousness (thumma lā yamūtu fīhā wa-lā yaḥyā).",
    lexicon: "Existential suspension between terminal cessation and meaningful vitality.",
    core_bn: "অতঃপর সেখানে সে মরবেও না, বাঁচবেও না।",
    core_en: "Neither dying therein nor living."
  },
  14: {
    bn: "নিশ্চয়ই পরম সাফল্য ও মুক্তি অর্জন করেছে সেই ব্যক্তি, যে নিজেকে আত্মিক ও নৈতিকভাবে পরিশুদ্ধ করেছে (কাদ আফলাহা মান তাযাক্কা- - qad aflaḥa man tazakkā),",
    en: "He has certainly achieved true success and ultimate flourish who purifies his moral and spiritual consciousness (qad aflaḥa man tazakkā),",
    lexicon: "Root ف-ل-ح (f-l-ḥ): blossoming into ultimate prosperity; ز-ك-و (z-k-w): eliminating cognitive and moral toxins.",
    core_bn: "নিশ্চয়ই সফল হয়েছে সেই ব্যক্তি যে নিজেকে পরিশুদ্ধ করেছে,",
    core_en: "He has certainly succeeded who purifies himself,"
  },
  15: {
    bn: "এবং আপন প্রতিপালকের নাম স্মরণ করেছে, অতঃপর একনিষ্ঠভাবে সালাত কায়েম করেছে (ওয়া-যাকারাসমা রাব্বিহী ফাসাল্লা- - wa-dhakara sma rabbihī fa-ṣallā)।",
    en: "And remembers the name of his Sustaining Lord, and aligns himself in prayer and conscious connection (wa-dhakara sma rabbihī fa-ṣallā).",
    lexicon: "Root ص-ل-و (ṣ-l-w): continuous connection, prayers restoring neural and spiritual alignment.",
    core_bn: "এবং তার রবের নাম স্মরণ করে সালাত আদায় করেছে।",
    core_en: "And mentions the name of his Lord and prays."
  },
  16: {
    bn: "বরং তোমরা পার্থিব ক্ষণস্থায়ী জীবনকেই নির্বোধের ন্যায় অগ্রাধিকার প্রদান করছ (বাল তু’ছিরূনাল হায়া-তাদ দুনিয়া- - bal tu’thirūna l-ḥayāta d-dunyā),",
    en: "Nay, but you foolishly prefer the ephemeral, immediate baseline of worldly existence (bal tu’thirūna l-ḥayāta d-dunyā),",
    lexicon: "Root أ-ث-ر ('-th-r): short-sighted preference for temporary low-entropy payoffs.",
    core_bn: "বরং তোমরা পার্থিব জীবনকেই প্রাধান্য দাও,",
    core_en: "But you prefer the worldly life,"
  },
  17: {
    bn: "অথচ পরকালীন জীবনই হলো সর্বশ্রেষ্ঠ এবং অনন্তকাল স্থায়ী (ওয়াল-আ-খিরাতু খাইরুওঁ ওয়া-আবকা- - wal-ākhiratu khayruw wa-abqā)।",
    en: "While the Hereafter is incomparably superior in excellence and eternally enduring (wal-ākhiratu khayruw wa-abqā).",
    lexicon: "Root ب-ق-ي (b-q-y): non-decaying, thermodynamic perpetuity.",
    core_bn: "অথচ আখেরাতই উত্তম এবং চিরস্থায়ী।",
    core_en: "While the Hereafter is better and more enduring."
  },
  18: {
    bn: "নিশ্চয়ই এই একই চিরন্তন সত্য পূর্ববর্তী প্রাচীন সহীফাসমূহেও লিপিবদ্ধ ছিল (ইন্না হা-যা- লাফিস সুহুফিল ঊলা- - inna hādhā la-fī ṣ-ṣuḥufi l-ūlā),",
    en: "Indeed, this invariant moral truth was inscribed in the primordial ancient revelations (inna hādhā la-fī ṣ-ṣuḥufi l-ūlā),",
    lexicon: "Root ص-ح-ف (ṣ-ḥ-f): archival scriptures; universal continuity of divine law.",
    core_bn: "নিশ্চয়ই এটি পূর্ববর্তী গ্রন্থাবলীতেও ছিল,",
    core_en: "Indeed, this is in the former scriptures,"
  },
  19: {
    bn: "ইব্রাহীম এবং মূসার অবতীর্ণ ঐশী সহীফাসমূহে (সুহুফি ইবরা-হীমা ওয়া-মূসা- - ṣuḥufi ibrāhīma wa-mūsā)।",
    en: "The scriptures of Abraham and Moses (ṣuḥufi ibrāhīma wa-mūsā).",
    lexicon: "Cross-epochal doctrinal unity across prophetic traditions.",
    core_bn: "ইবরাহীম ও মূসার কিতাবসমূহে।",
    core_en: "The scriptures of Abraham and Moses."
  }
};

// ==========================================
// Surah 88: Al-Ghashiyah (26 ayahs)
// ==========================================
const s88 = {
  1: {
    bn: "তোমার নিকট কি সেই সর্বগ্রাসী মহাবিপর্যয় ও কিয়ামতের নিশ্চিত সংবাদ পৌঁছেছে (হাল আতা-কা হাদীছুল গা-শিয়াহ - hal atāka ḥadīthu l-ghāshiyah)?",
    en: "Has there reached you the momentous account of the Overwhelming Universal Cataclysm (hal atāka ḥadīthu l-ghāshiyah)?",
    lexicon: "Root غ-ش-ي (gh-sh-y): covering completely, engulfing all terrestrial parameters.",
    core_bn: "তোমার কাছে কি আচ্ছন্নকারী মহাপ্রলয়ের সংবাদ পৌঁছেছে?",
    core_en: "Has there reached you the report of the Overwhelming Event?"
  },
  2: {
    bn: "কতক মুখমণ্ডল সেই চরম দিনে হবে অবনমিত ও চরমভাবে লাঞ্ছিত (উজূহুই ইয়াওমাইযিন খা-শি‘আহ - wujūhuy yawma’idhin khāshi‘ah),",
    en: "Some countenances on that Day shall be cast down in sheer humiliation and terror (wujūhun yawma’idhin khāshi‘ah),",
    lexicon: "Root خ-ش-ع (kh-sh-'): downcast, crushed by cognitive guilt.",
    core_bn: "কতক মুখ সেদিন হবে অবনমিত ও লাঞ্ছিত,",
    core_en: "Some faces, that Day, will be humbled,"
  },
  3: {
    bn: "ক্লান্ত-পরিশ্রান্ত এবং নিস্ফল পরিশ্রমে অবসন্ন ( ‘আ-মিলাতুন না-সিবাহ - ‘āmilatun nāṣibah),",
    en: "Laboring exhausted under futile endeavors, heavily burdened (ʿāmilatun nāṣibah),",
    lexicon: "Root ن-ص-ب (n-ṣ-b): exhaustion without constructive fruit.",
    core_bn: "ক্লান্ত ও অবসন্ন,",
    core_en: "Laboring and exhausted,"
  },
  4: {
    bn: "তারা প্রবেশ করবে চরম উত্তপ্ত প্রজ্বলিত অগ্নিকুণ্ডে (তাসলা- না-রান হা-মিয়াহ - taṣlā nāran ḥāmiyah),",
    en: "Entering to burn in a furiously scorched, high-energy thermodynamic inferno (taṣlā nāran ḥāmiyah),",
    lexicon: "Root ح-م-ي (ḥ-m-y): intensely heated thermal state.",
    core_bn: "তারা জ্বলন্ত আগুনে দগ্ধ হবে,",
    core_en: "They will enter to burn in an intensely hot Fire,"
  },
  5: {
    bn: "তাদের পান করানো হবে তীব্র স্ফুটনাঙ্কের ফুটন্ত উষ্ণ প্রস্রবণ হতে (তুসকা- মিন ‘আইনিন আ-নিয়াহ - tusqā min ‘aynin āniyah),",
    en: "They are given to drink from a boiling, scalding hydrothermal spring at maximum thermal limit (tusqā min ‘aynin āniyah),",
    lexicon: "Root أ-ن-ي ('-n-y): boiling water that has reached its extreme temperature peak.",
    core_bn: "তাদের ফুটন্ত ঝর্ণা থেকে পান করানো হবে,",
    core_en: "They will be given drink from a boiling spring,"
  },
  6: {
    bn: "বিষাক্ত কাঁটাযুক্ত শুষ্ক ঝোপ ছাড়া তাদের জন্য কোনো আহার্য থাকবে না (লাইসা লাহুম তা‘আ-মুন ইল্লা- মিন দারী‘ - laysa lahum ṭa‘āmun illā min ḍarī‘),",
    en: "No food shall there be for them except a bitter, thorny botanical growth devoid of nutrition (laysa lahum ṭa‘āmun illā min ḍarī‘),",
    lexicon: "Root ض-ر-ع (ḍ-r-'): toxic desert thorns repellent even to livestock.",
    core_bn: "কাঁটাময় শুকনো ঝোপ ছাড়া তাদের কোনো খাদ্য থাকবে না,",
    core_en: "For them there will be no food except from a poisonous, thorny plant,"
  },
  7: {
    bn: "যা না কোনো পুষ্টিসাধন করবে, আর না ক্ষুৎপিপাসার ক্ষুধা নিবৃত্ত করবে (লা- ইউসমিনু ওয়া-লা- ইউগনী মিন জূ‘ - lā yusminu wa-lā yughnī min jū‘)।",
    en: "Which provides no biological nourishment whatsoever nor alleviates bodily starvation (lā yusminu wa-lā yughnī min jū‘).",
    lexicon: "Root س-م-ن (s-m-n): metabolic nourishment; জ-و-ع (j-w-'): severe starvation.",
    core_bn: "যা তাদের পুষ্টিও জোগাবে না এবং ক্ষুধাও মেটাবে না।",
    core_en: "Which neither nourishes nor avails against hunger."
  },
  8: {
    bn: "অন্যান্য বহু মুখমণ্ডল সেই দিনে হবে পরম প্রফুল্ল ও আনন্দোজ্জ্বল (উজূহুই ইয়াওমাইযিন না-‘ইমাহ - wujūhuy yawma’idhin nā‘imah),",
    en: "Other countenances on that Day shall be radiant, blissful and blooming with felicity (wujūhun yawma’idhin nā‘imah),",
    lexicon: "Root ن-ع-م (n-'-m): exquisite well-being and sensory delight.",
    core_bn: "অন্য কতক মুখ সেদিন হবে আনন্দিত ও লাবণ্যময়,",
    core_en: "Other faces, that Day, will be joyful,"
  },
  9: {
    bn: "তারা তাদের পার্থিব জীবনের ত্যাগ ও নেক প্রচেষ্টার জন্য পরম সন্তুষ্ট (লিসা‘য়িহা- রা-দিয়াহ - li-sa‘yihā rāḍiyah),",
    en: "Utterly satisfied with the enduring outcome of their lifetime striving (li-sa‘yihā rāḍiyah),",
    lexicon: "Root س-ع-ي (s-'-y): purposeful striving yielding perfect equilibrium.",
    core_bn: "নিজেদের সাধনা ও প্রচেষ্টার জন্য সন্তুষ্ট,",
    core_en: "With their effort satisfied,"
  },
  10: {
    bn: "পরম মর্যাদাপূর্ণ ও সমুন্নত জান্নাতে (ফী জান্নাতিন ‘আ-লিয়াহ - fī jannatin ‘āliyah),",
    en: "Residing in an exalted, sublime celestial sanctuary (fī jannatin ‘āliyah),",
    lexicon: "Root ع-ل-و ('-l-w): high cosmic grade and status.",
    core_bn: "সুউচ্চ জান্নাতে,",
    core_en: "In an elevated garden,"
  },
  11: {
    bn: "তারা সেখানে কোনো অসার, অর্থহীন বা অপ্রয়োজনীয় বাক্য শ্রবণ করবে না (লা- তাসমা‘উ ফীহা- লা-গিয়াহ - lā tasma‘u fīhā lāghiyah),",
    en: "Wherein they shall hear no frivolous discourse, verbal entropy, or deception (lā tasma‘u fīhā lāghiyah),",
    lexicon: "Root ل-غ-و (l-gh-w): informational noise, empty vanity.",
    core_bn: "সেখানে তারা কোনো অসার কথা শুনবে না,",
    core_en: "Wherein they will hear no unsuitable speech,"
  },
  12: {
    bn: "তাতে থাকবে চিরপ্রবহমান স্বচ্ছ মিষ্টি পানির ঝর্ণাধারা (ফীহা- ‘আইনুন জা-রিয়াহ - fīhā ‘aynun jāriyah),",
    en: "Therein are pristine, continuously flowing springs (fīhā ‘aynun jāriyah),",
    lexicon: "Root ج-ر-ي (j-r-y): perpetual kinetic flow of pure hydrological streams.",
    core_bn: "সেখানে থাকবে বহমান ঝর্ণা,",
    core_en: "Within it is a flowing spring,"
  },
  13: {
    bn: "তাতে থাকবে সমুন্নত ও সুসজ্জিত আসনসমূহ (ফীহা- সুরু রুম মারফূ‘আহ - fīhā sururum marfū‘ah),",
    en: "Therein are elevated, ceremonial couches of supreme comfort (fīhā sururum marfū‘ah),",
    lexicon: "Root س-ر-ر (s-r-r): resting couches; ر-ف-ع (r-f-'): elevated stations.",
    core_bn: "সেখানে থাকবে সমুন্নত আসনসমূহ,",
    core_en: "Within it are couches raised high,"
  },
  14: {
    bn: "এবং সারিবদ্ধভাবে প্রস্তুত রাখা পানপাত্রসমূহ (ওয়া-আকওয়া-বুম মাওদূ‘আহ - wa-akwābum mawḍū‘ah),",
    en: "And refined goblets placed conveniently in readiness (wa-akwābum mawḍū‘ah),",
    lexicon: "Root ك-و-ب (k-w-b): goblets ready for intake.",
    core_bn: "এবং প্রস্তুত রাখা পানপাত্রসমূহ,",
    core_en: "And cups put in place,"
  },
  15: {
    bn: "এবং সুবিন্যস্ত সারিবদ্ধ গদি ও বালিশসমূহ (ওয়া-নামা-রিকু মাসফূফাহ - wa-namāriqu maṣfūfah),",
    en: "And cushions aligned in precise, symmetrical rows (wa-namāriqu maṣfūfah),",
    lexicon: "Root ن-م-ر-ق (n-m-r-q): soft luxury cushions; ص-ف-ف (ṣ-f-f): geometric alignment.",
    core_bn: "এবং সারিবদ্ধ কুশনসমূহ,",
    core_en: "And cushions lined up,"
  },
  16: {
    bn: "এবং চতুর্দিকে সুসজ্জিতভাবে বিস্তৃত রেশমি গালিচাসমূহ (ওয়া-যারা-বিয়্যু মাবছূছাহ - wa-zarābiyyu mabthūthah)।",
    en: "And fine carpets spread out in abundance (wa-zarābiyyu mabthūthah).",
    lexicon: "Root ز-ر-ب-ي (z-r-b-y): rich textiles; ب-ث-ث (b-th-th): widespread deployment.",
    core_bn: "এবং চতুর্দিকে বিছানো মূল্যবান গালিচাসমূহ।",
    core_en: "And carpets spread around."
  },
  17: {
    bn: "তবে কি তারা গভীর বৈজ্ঞানিক দৃষ্টিতে উটের শারীরিক গঠন ও বায়োমেকানিক্সের দিকে লক্ষ্য করে না, কীভাবে তাকে প্রতিকূল পরিবেশে বেঁচে থাকার আশ্চর্য কুশলতায় সৃষ্টি করা হয়েছে (আফালা- ইয়ানযুরূনা ইলাল ইবিলি কাইফা খুলিকাত - a-fa-lā yanẓurūna ila l-ibili kayfa khuliqat)?",
    en: "Do they not then observe with biological and anatomical scrutiny the camel, how ingeniously it was created for extreme metabolic resilience (a-fa-lā yanẓurūna ila l-ibili kayfa khuliqat)?",
    lexicon: "Root ن-ظ-ر (n-ẓ-r): biological observation; إ-ب-ل (i-b-l): dromedary biomechanics, water storage, desert homeostasis.",
    core_bn: "তারা কি উটের দিকে লক্ষ্য করে না কীভাবে তা সৃষ্টি করা হয়েছে?",
    core_en: "Then do they not look at the camels - how they are created?"
  },
  18: {
    bn: "এবং আকাশমণ্ডলের দিকে, কীভাবে তাকে অসীম উচ্চতায় সমুন্নত ও মহাশূন্যে বিস্তৃত করা হয়েছে (ওয়া-ইলাস সামা-ই কাইফা রুফি‘আত - wa-ila s-samā’i kayfa rufi‘at)?",
    en: "And at the celestial sky, how it was elevated and expanded in cosmic architecture (wa-ila s-samā’i kayfa rufi‘at)?",
    lexicon: "Root ر-ف-ع (r-f-'): cosmic expansion without physical pillars.",
    core_bn: "এবং আকাশের দিকে কীভাবে তা সমুন্নত করা হয়েছে?",
    core_en: "And at the sky - how it is raised?"
  },
  19: {
    bn: "এবং পর্বতমালা ও পর্বতশ্রেণির দিকে, কীভাবে তাদের ভূত্বকের গভীরে সুদৃঢ়ভাবে প্রোথিত ও প্রতিষ্ঠিত করা হয়েছে (ওয়া-ইলাল জিবা-লি কাইফা নুসিবাত - wa-ila l-jibāli kayfa nuṣibat)?",
    en: "And at the mountain systems, how firmly they are anchored into the planetary crust to maintain tectonic equilibrium (wa-ila l-jibāli kayfa nuṣibat)?",
    lexicon: "Root ن-ص-ب (n-ṣ-b): tectonic erection and deep isostatic roots.",
    core_bn: "এবং পর্বতসমূহের দিকে কীভাবে তা প্রতিষ্ঠিত করা হয়েছে?",
    core_en: "And at the mountains - how they are erected?"
  },
  20: {
    bn: "এবং পৃথিবীর দিকে, কীভাবে তাকে জীবের জন্য সুগম ও সমতল পৃষ্ঠদেশে প্রসারিত করা হয়েছে (ওয়া-ইলাল আরদি কাইফা সুতিহাত - wa-ila l-arḍi kayfa suṭiḥat)?",
    en: "And at the terrestrial earth, how smoothly it was spread out and calibrated for biological life (wa-ila l-arḍi kayfa suṭiḥat)?",
    lexicon: "Root س-ط-ح (s-ṭ-ḥ): spreading the outer planetary crust into a habitable living surface.",
    core_bn: "এবং জমিনের দিকে কীভাবে তা বিছিয়ে দেওয়া হয়েছে?",
    core_en: "And at the earth - how it is spread out?"
  },
  21: {
    bn: "অতএব তুমি অবিরাম উপদেশ দিয়ে যাও; তুমি তো মূলত একজন উপদেশদাতা ও সতর্ককারী মাত্র (ফাযাক্কির ইন্নামা- আনতা মুযাক্কির - fa-dhakkir innamā anta mudhakkir),",
    en: "So remind continuously; you are only a biological and spiritual reminder (fa-dhakkir innamā anta mudhakkir),",
    lexicon: "Root ذ-ك-ر (dh-k-r): persistent guidance appealing to rational faculty.",
    core_bn: "কাজেই তুমি উপদেশ দাও, তুমি তো কেবল একজন উপদেশদাতা,",
    core_en: "So remind, you are only a reminder."
  },
  22: {
    bn: "তুমি তাদের উপর কোনো স্বৈরাচারী বলপ্রয়োগকারী বা জবরদস্তিকারী নও (লাস্তা ‘আলাইহিম বিমুসাইতির - lasta ‘alayhim bi-muṣayṭir),",
    en: "You possess no autocratic dominance or coercive control over their free wills (lasta ‘alayhim bi-muṣayṭir),",
    lexicon: "Root س-ط-ر (ṣ-ṭ-r): coercive domination; affirmation of human moral freedom.",
    core_bn: "তুমি তাদের উপর জবরদস্তিকারী নও।",
    core_en: "You are not over them a controller."
  },
  23: {
    bn: "তবে যে ব্যক্তি সত্য হতে মুখ ফিরিয়ে নেয় এবং ইচ্ছাকৃতভাবে সত্যকে অস্বীকার করে (ইল্লা- মান তাওয়াল্লা- ওয়া-কাফার - illā man tawallā wa-kafar),",
    en: "Except whoever turns away in arrogance and repudiates the truth (illā man tawallā wa-kafar),",
    lexicon: "Root و-ل-ي (w-l-y): turning away; ك-ف-ر (k-f-r): covering up reality.",
    core_bn: "তবে যে মুখ ফিরিয়ে নেয় এবং কুফরি করে,",
    core_en: "However, he who turns away and disbelieves -"
  },
  24: {
    bn: "অতঃপর আল্লাহ তাকে মহাজাগতিক মহাশাস্তি দ্বারা চরমভাবে শাস্তি দেবেন (ফাউ‘আযযিবুহুল্লা-হুল ‘আযা-বাল আকবার - fa-yu‘adhdhibuhu l-lāhu l-‘adhāba l-akbar)।",
    en: "Then Allah will penalize him with the supreme, ultimate retribution (fa-yu‘adhdhibuhu l-lāhu l-‘adhāba l-akbar).",
    lexicon: "Root ع-ذ-ব ('-dh-b): penalty; ك-ب-ر (k-b-r): superlative gravity.",
    core_bn: "আল্লাহ তাকে মহাশাস্তিতে দণ্ডিত করবেন।",
    core_en: "Then Allah will punish him with the greatest punishment."
  },
  25: {
    bn: "নিশ্চয়ই আমারই সমীপে তাদের চূড়ান্ত প্রত্যাবর্তন অবশ্যম্ভাবী (ইন্না ইলাইনা- ইয়্যা-বাহুম - inna ilaynā iyābahum),",
    en: "Indeed, unto Us alone is their ultimate and deterministic return (inna ilaynā iyābahum),",
    lexicon: "Root أ-و-ب ('-w-b): returning to origin in the universal source.",
    core_bn: "নিশ্চয়ই আমার কাছেই তাদের ফিরে আসতে হবে,",
    core_en: "Indeed, to Us is their return,"
  },
  26: {
    bn: "অতঃপর নিশ্চয়ই তাদের যাবতীয় কর্মের পুঙ্খানুপুঙ্খ হিসাব নেওয়া একান্তই আমারই দায়িত্ব (ছুম্মা ইন্না ‘আলাইনা- হিসা-বাহুম - thumma inna ‘alaynā ḥisābahum)।",
    en: "Then indeed, upon Us alone rests the rigorous, quantitative audit of all their deeds (thumma inna ‘alaynā ḥisābahum).",
    lexicon: "Root ح-س-ب (ḥ-s-b): mathematically exact reckoning and systemic closure.",
    core_bn: "অতঃপর তাদের হিসাব নেওয়া তো আমারই কাজ।",
    core_en: "Then indeed, upon Us is their account."
  }
};

updateSurah(85, s85);
updateSurah(86, s86);
updateSurah(87, s87);
updateSurah(88, s88);

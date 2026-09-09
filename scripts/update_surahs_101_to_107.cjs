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
// Surah 101: Al-Qari'ah (11 ayahs)
// ==========================================
const s101 = {
  1: {
    bn: "সেই আকস্মিক আঘাতকারী মহাপ্রলয়ঙ্করী মহাবিপর্যয় (আল-কা-রি‘আহ - al-qāri‘ah)!",
    en: "The Sudden Striking Calamity that shatters the cosmic order (al-qāri‘ah)!",
    lexicon: "Root ق-ر-ع (q-r-'): violent percussive impact, sudden shockwave fracturing equilibrium.",
    core_bn: "সেই মহাপ্রলয়ঙ্কর আঘাতকারী বিপদ!",
    core_en: "The Striking Calamity!"
  },
  2: {
    bn: "কী সেই আকস্মিক আঘাতকারী মহাবিপর্যয় (মাল কা-রি‘আহ - mā l-qāri‘ah)?",
    en: "What is that Sudden Striking Calamity (mā l-qāri‘ah)?",
    lexicon: "Interrogation highlighting supreme ontological disruption.",
    core_bn: "কী সেই আঘাতকারী বিপদ?",
    core_en: "What is the Striking Calamity?"
  },
  3: {
    bn: "এবং কিসে তোমাকে উপলব্ধি করাবে সেই আঘাতকারী মহাবিপর্যয় কী (ওয়া-মা- আদরা-কা মাল কা-রি‘আহ - wa-mā adrāka mā l-qāri‘ah)?",
    en: "And what can convey to you the monumental reality of the Striking Calamity (wa-mā adrāka mā l-qāri‘ah)?",
    lexicon: "Cognitive prompt defining universal cataclysm.",
    core_bn: "কিসে তোমাকে জানাবে আঘাতকারী বিপদ কী?",
    core_en: "And what can make you know what is the Striking Calamity?"
  },
  4: {
    bn: "যেদিন সমগ্র মানবজাতি হবে আলোড়িত হয়ে ইতস্তত বিক্ষিপ্ত পতঙ্গের ন্যায় দিশেহারা (ইয়াওমা ইয়াকূনুন না-সু কাল-ফারা-শিল মাবছূছ - yawma yakūnu n-nāsu kal-farāshi l-mabthūth),",
    en: "The Day when human beings shall be like scattered, dispersed moths in chaotic bewilderment (yawma yakūnu n-nāsu kal-farāshi l-mabthūth),",
    lexicon: "Root ف-ر-ش (f-r-sh): moths; ب-ث-ث (b-th-th): chaotic kinetic dispersal devoid of navigation.",
    core_bn: "সেদিন মানুষ হবে বিক্ষিপ্ত পতঙ্গের মতো,",
    core_en: "It is the Day when people will be like moths, dispersed,"
  },
  5: {
    bn: "এবং পর্বতমালা পরিণত হবে ধুনিত ও শূন্যে উড়ন্ত রঙিন পশমের আঁশের ন্যায় (ওয়া-তাকূনুল জিবা-লু কাল-‘ইহনিল মানফূশ - wa-takūnu l-jibālu kal-‘ihni l-manfūsh)।",
    en: "And the immense mountains shall be like carded, pulverized wool fibers floating weightless in space (wa-takūnu l-jibālu kal-‘ihni l-manfūsh).",
    lexicon: "Root ع-ه-ن ('-h-n): dyed wool; ن-ف-ش (n-f-sh): carded fibers losing cohesive structural density.",
    core_bn: "এবং পর্বতগুলো হবে ধুনিত রঙিন পশমের মতো।",
    core_en: "And the mountains will be like wool, fluffed up."
  },
  6: {
    bn: "অতঃপর যার সৎকর্মের মহাজাগতিক ও নৈতিক ওজন ভারী হবে (ফা-আম্মা- মান ছাকুলাত মাওয়া-যীনুহ - fa-ammā man thaqulat mawāzīnuh),",
    en: "Then as for him whose scales of righteous deeds and moral mass are heavy (fa-ammā man thaqulat mawāzīnuh),",
    lexicon: "Root ث-ق-ل (th-q-l): density of constructive moral value; و-ز-ن (w-z-n): cosmic calibration scales.",
    core_bn: "যার নেক আমলের পাল্লা ভারী হবে,",
    core_en: "Then as for he whose scales are heavy [with good deeds],"
  },
  7: {
    bn: "সে অবস্থান করবে পরম সন্তুষ্টি ও অনাবিল আনন্দের চিরশান্তিময় জীবনে (ফাহুওয়া ফী ‘ঈশাতির রা-দিয়াহ - fa-huwa fī ‘īshatir rāḍiyah)।",
    en: "He shall abide in a homeostatically joyful, completely pleasing state of existence (fa-huwa fī ‘īshatir rāḍiyah).",
    lexicon: "Root ع-ي-ش ('-y-sh): living state; ر-ض-و (r-ḍ-w): complete subjective and objective contentment.",
    core_bn: "সে সন্তোষজনক আরামদায়ক জীবনে থাকবে।",
    core_en: "He will be in a pleasant life."
  },
  8: {
    bn: "আর যার সৎকর্মের নৈতিক ওজন অতি হালকা ও ভরহীন হবে (ওয়া-আম্মা- মান খাফ্ফাত মাওয়া-যীনুহ - wa-ammā man khaffat mawāzīnuh),",
    en: "While as for him whose scales of moral value are light and insubstantial (wa-ammā man khaffat mawāzīnuh),",
    lexicon: "Root خ-ف-ف (kh-f-f): devoid of substance, entropic deficit in lifetime deeds.",
    core_bn: "আর যার পাল্লা হালকা হবে,",
    core_en: "But as for he whose scales are light,"
  },
  9: {
    bn: "তার চূড়ান্ত আশ্রয় ও ঠিকানা হবে অতলস্পর্শী অন্ধকার গহ্বর ‘হাবিয়া’ (ফা-উম্মুহূ হা-উইয়াহ - fa-ummuhū hāwiyah)।",
    en: "His deterministic mother-abode and final collapse shall be the bottomless abyss of Hawiyah (fa-ummuhū hāwiyah).",
    lexicon: "Root أ-م-م (immense cradle/abode); ه-و-ي (h-w-y): bottomless gravitational pit/abyss.",
    core_bn: "তার মূল ঠিকানা হবে অতল হাবিয়া।",
    core_en: "His refuge will be an abyss."
  },
  10: {
    bn: "এবং কিসে তোমাকে উপলব্ধি করাবে সেই ‘হাবিয়া’ কী (ওয়া-মা- আদরা-কা মা- হিয়াহ - wa-mā adrāka mā hiyah)?",
    en: "And what can convey to you the terrifying reality of what Hawiyah is (wa-mā adrāka mā hiyah)?",
    lexicon: "Cognitive prompt on extreme entropic collapse.",
    core_bn: "কিসে তোমাকে জানাবে তা কী?",
    core_en: "And what can make you know what that is?"
  },
  11: {
    bn: "তা হলো চরমভাবে প্রজ্বলিত ও উত্তপ্ত এক অগ্নিকুণ্ড (না-রুন হা-মিয়াহ - nārun ḥāmiyah)! ",
    en: "It is a fiercely blazing thermodynamic fire at maximum destructive heat (nārun ḥāmiyah)!",
    lexicon: "Root ح-م-ي (ḥ-m-y): extreme thermal peak, unyielding combustion.",
    core_bn: "তা এক প্রজ্বলিত জ্বলন্ত আগুন!",
    core_en: "It is a Fire, intensely hot."
  }
};

// ==========================================
// Surah 102: At-Takathur (8 ayahs)
// ==========================================
const s102 = {
  1: {
    bn: "পার্থিব সম্পদ ও ক্ষমতার পারস্পরিক প্রাচুর্যের প্রতিযোগিতা তোমাদের সত্যের গভীর উপলব্ধি হতে উদাসীন ও মোহগ্রস্ত করে রেখেছে (আলহা-কুমুত তাকা-ছুর - alhākumu t-takāthur),",
    en: "The obsessive rivalry for mutual multiplication of wealth, status, and material assets has distracted you from transcendent reality (alhākumu t-takāthur),",
    lexicon: "Root ل-ه-و (l-h-w): cognitive distraction; ك-ث-ر (k-th-r): consumerist quantitative hoarding.",
    core_bn: "প্রাচুর্যের প্রতিযোগিতা তোমাদের উদাসীন রেখেছে,",
    core_en: "Competition in [worldly] increase diverts you"
  },
  2: {
    bn: "এমনকি তোমরা ভূগর্ভস্থ সমাধিস্থলসমূহে গিয়ে উপস্থিত হও (হাত্তা- যুরতুমুল মাকা-বির - ḥattā zurtumu l-maqābir)।",
    en: "Until you visit and enter the subterranean graves in physical demise (ḥattā zurtumu l-maqābir).",
    lexicon: "Root ز-و-ر (z-w-r): transient visit to graves prior to final resurrection; ق-ب-ر (q-b-r): burial sites.",
    core_bn: "যতক্ষণ না তোমরা কবরে উপস্থিত হও।",
    core_en: "Until you visit the graveyards."
  },
  3: {
    bn: "কখনোই নয়! অচিরেই তোমরা প্রত্যক্ষ বাস্তবতা জানতে পারবে (কাল্লা- সাওফা তা‘লামূন - kallā sawfa ta‘lamūn);",
    en: "Nay! You shall soon come to comprehend the manifest truth with absolute certainty (kallā sawfa ta‘lamūn);",
    lexicon: "Root ع-ل-ম ('-l-m): experiential cognitive realization.",
    core_bn: "কখনোই নয়, শীঘ্রই তোমরা জানতে পারবে;",
    core_en: "No! You are going to know."
  },
  4: {
    bn: "অতঃপর আবারও বলছি, কখনোই নয়! অচিরেই তোমরা তা সম্যক অবগত হবে (ছুম্মা কাল্লা- সাওফা তা‘লামূন - thumma kallā sawfa ta‘lamūn)।",
    en: "Again nay! You shall unequivocally come to realize your catastrophic error (thumma kallā sawfa ta‘lamūn).",
    lexicon: "Empirical reinforcement of unavoidable reckoning.",
    core_bn: "আবারও বলি কখনোই নয়, শীঘ্রই তোমরা জানতে পারবে।",
    core_en: "Then no! You are going to know."
  },
  5: {
    bn: "কখনোই এমন নয়! যদি তোমরা অকাট্য নিশ্চিত জ্ঞানের ভিত্তিতে জানতে (কাল্লা- লাও তা‘লামূনা ‘ইলমাল ইয়াকীন - kallā law ta‘lamūna ‘ilma l-yaqīn)!",
    en: "Nay, if you only comprehended reality with the certainty of reasoned scientific and spiritual knowledge (‘ilma l-yaqīn)!",
    lexicon: "‘Ilm al-Yaqīn: theoretical, deductive and evidential certainty of absolute truth.",
    core_bn: "কখনোই নয়, যদি তোমরা নিশ্চিত জ্ঞানে জানতে!",
    core_en: "No! If you only knew with knowledge of certainty..."
  },
  6: {
    bn: "তোমরা অবশ্যই প্রজ্বলিত জাহান্নামের অগ্নিকুণ্ডকে প্রত্যক্ষ করবে (লাতারাউন্নাল জাহীম - la-tarawunna l-jaḥīm),",
    en: "You shall surely observe with direct perception the raging thermodynamic inferno (la-tarawunna l-jaḥīm),",
    lexicon: "Root ر-أ-ي (r-'-y): visual empirical perception of Hellfire.",
    core_bn: "তোমরা অবশ্যই জাহান্নাম দেখতে পাবে,",
    core_en: "You will surely see the Hellfire."
  },
  7: {
    bn: "অতঃপর তোমরা তা চাক্ষুষ প্রত্যক্ষদর্শনের নিশ্চিত বাস্তবতায় দেখতে পাবে (ছুম্মা লাতারাউন্নাহা- ‘আইনাল ইয়াকীন - thumma la-tarawunnahā ‘ayna l-yaqīn)।",
    en: "Then you shall surely behold it with the ocular, undeniable certainty of direct eyewitness inspection (‘ayna l-yaqīn).",
    lexicon: "‘Ayn al-Yaqīn: sensory, direct visual empirical verification.",
    core_bn: "অতঃপর তোমরা তা চাক্ষুষ দর্শনে দেখতে পাবে।",
    core_en: "Then you will surely see it with the eye of certainty."
  },
  8: {
    bn: "অতঃপর সেই মহা বিচারের দিনে তোমাদের অবশ্যই প্রতিটি প্রদত্ত অনুগ্রহ, নিয়ামত ও সামর্থ্য সম্পর্কে জবাবদিহি করা হবে (ছুম্মা লাতুস’আলুন্না ইয়াওমাইযিন ‘আনিন না‘ঈম - thumma la-tus’alunna yawma’idhin ‘ani n-na‘īm)।",
    en: "Then, on that Day, you shall surely be exhaustively audited concerning every bestowed luxury, resource, and life faculty (thumma la-tus’alunna yawma’idhin ‘ani n-na‘īm).",
    lexicon: "Root س-أ-ল (s-'-l): quantitative audit; ن-ع-ম (n-'-m): cognitive faculties, health, sustenance, and ecological privileges.",
    core_bn: "অতঃপর সেদিন তোমাদের প্রতিটি নিয়ামত সম্পর্কে অবশ্যই জিজ্ঞাসা করা হবে।",
    core_en: "Then you will surely be asked that Day about pleasure."
  }
};

// ==========================================
// Surah 103: Al-'Asr (3 ayahs)
// ==========================================
const s103 = {
  1: {
    bn: "সাক্ষ্য দিচ্ছে মহাকালের বহমান ধারা এবং সময়ের অবধারিত ক্ষয় ও এন্ট্রপি (ওয়াল-‘আসর - wal-‘aṣr),",
    en: "By the cosmic dimension of time, historical epochs, and temporal entropy (wal-‘aṣr),",
    lexicon: "Root ع-ص-ر ('-ṣ-r): pressing out time; irreversible flow of entropy.",
    core_bn: "কালের শপথ,",
    core_en: "By time,"
  },
  2: {
    bn: "নিশ্চয়ই সমগ্র মানবজাতি এক চরম ক্ষয় ও অনিবার্য ক্ষতির মধ্যে নিমজ্জিত রয়েছে (ইন্নাল ইনসা-না লাফী খুসর - inna l-insāna la-fī khusr),",
    en: "Indeed, the human species is inherently immersed in systemic deficit and spiritual loss (inna l-insāna la-fī khusr),",
    lexicon: "Root خ-س-ر (kh-s-r): thermodynamic, cognitive and moral loss when life energy decays without purpose.",
    core_bn: "নিশ্চয়ই মানুষ চরম ক্ষতির মধ্যে রয়েছে,",
    core_en: "Indeed, mankind is in loss,"
  },
  3: {
    bn: "কেবল তারা ব্যতীত যারা পরম সত্যে ঈমান এনেছে, পরিশুদ্ধ ও সুষম সৎকর্ম সম্পাদন করেছে, এবং পরস্পরকে সত্যের অবিচল উপদেশ দিয়েছে এবং পরস্পরকে ধৈর্য ও সহনশীলতার তাগিদ দিয়েছে (ইল্লাল্লাযীনা আ-মানূ ওয়া-‘আমিলুস সা-লিহা-তি ওয়া-তাওয়া-সাও বিল-হাক্কি ওয়া-তাওয়া-সাও বিস-সাবর - illā lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti wa-tawāṣaw bil-ḥaqqi wa-tawāṣaw biṣ-ṣabr)।",
    en: "Except those who attain verified faith, perform righteous harmonizing deeds, mutually counsel one another to objective truth, and mutually counsel one another to steadfast perseverance and resilience (illā lladhīna āmanū wa-‘amilu ṣ-ṣāliḥāti wa-tawāṣaw bil-ḥaqqi wa-tawāṣaw biṣ-ṣabr).",
    lexicon: "The four universal pillars defying human entropy: faith (amānū), constructive action (ṣāliḥāt), truth integrity (ḥaqq), and systemic resilience (ṣabr).",
    core_bn: "তবে তারা ছাড়া যারা ঈমান এনেছে, সৎকাজ করেছে এবং পরস্পরকে সত্যের ও ধৈর্যের উপদেশ দিয়েছে।",
    core_en: "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience."
  }
};

// ==========================================
// Surah 104: Al-Humazah (9 ayahs)
// ==========================================
const s104 = {
  1: {
    bn: "চরম ধ্বংস ও দুর্ভোগ এমন প্রত্যেক ব্যক্তির জন্য, যে সম্মুখে গীবত-নিন্দা করে এবং পশ্চাতে কুৎসা রটনা করে চরিত্রহনন করে (ওয়াইলুল লি-কুল্লি হুমাযাতিল লুমাযাহ - waylul li-kulli humazatil lumazah),",
    en: "Woe to every habitual slanderer who maliciously defames in person and backbites behind backs (waylul li-kulli humazatil lumazah),",
    lexicon: "Root ه-م-ز (h-m-z): direct verbal defamation; ل-م-ز (l-m-z): insidious indirect mocking and character assassination.",
    core_bn: "দুর্ভোগ এমন প্রত্যেকের জন্য যে পেছনে নিন্দা করে ও সামনে কটাক্ষ করে,",
    core_en: "Woe to every scorner and mocker,"
  },
  2: {
    bn: "যে ব্যক্তি অন্ধের মতো কেবল ধন-সম্পদ পুঞ্জীভূত করে এবং তা বারবার গণনা করে অহংকারে মত্ত থাকে (আল্লাযী জামা‘আ মা-লাওঁ ওয়া-‘আদ্দাদাহ - alladhī jama‘a mālaw wa-‘addadah),",
    en: "Who continuously amasses wealth and obsessively tallies it in narcissistic hoarding (alladhī jama‘a mālaw wa-‘addadah),",
    lexicon: "Root ج-م-ع (j-m-'): hoarding capital; ع-د-د ('-d-d): repetitive counting, measuring human worth purely by numeric capital.",
    core_bn: "যে সম্পদ পুঞ্জীভূত করে ও তা বারবার গণনা করে,",
    core_en: "Who collects wealth and [continuously] counts it."
  },
  3: {
    bn: "সে আত্মপ্রবঞ্চনায় ধারণা করে যে, তার পুঞ্জীভূত ধন-সম্পদ তাকে পার্থিব জীবনে চিরস্থায়ী ও অমর করে রাখবে (ইয়াহসাবু আন্না মা-লাহূ আখলাদাহ - yaḥsabu anna mālahū akhladah)!",
    en: "He falsely presumes that his accumulated financial assets render him biologically immortal (yaḥsabu anna mālahū akhladah)!",
    lexicon: "Root خ-ل-د (kh-l-d): illusion of immortality through capital accumulation.",
    core_bn: "সে ভাবে যে তার সম্পদ তাকে অমর করে রাখবে!",
    core_en: "He thinks that his wealth will make him immortal."
  },
  4: {
    bn: "কখনোই নয়! তাকে অবশ্যই চূর্ণবিচূর্ণকারী মহাপ্রজ্বলিত অগ্নিকুণ্ড ‘হুতামাহ’-তে নিক্ষেপ করা হবে (কাল্লা- লায়ুমবাযান্না ফিল-হুতামাহ - kallā la-yumbadhanna fī l-ḥuṭamah),",
    en: "Nay! He shall surely be violently hurled into the Crushing Disintegrator of Hutamah (kallā la-yumbadhanna fī l-ḥuṭamah),",
    lexicon: "Root ن-ب-ذ (n-b-dh): contemptuous casting away; ح-ط-م (ḥ-ṭ-m): molecular crushing, disintegrating organic structure.",
    core_bn: "কখনোই নয়! তাকে অবশ্যই চূর্ণকারী হুতামায় নিক্ষেপ করা হবে,",
    core_en: "No! He will surely be thrown into the Crusher."
  },
  5: {
    bn: "এবং কিসে তোমাকে উপলব্ধি করাবে সেই চূর্ণবিচূর্ণকারী ‘হুতামাহ’ কী (ওয়া-মা- আদরা-কা মাল হুতামাহ - wa-mā adrāka ma l-ḥuṭamah)?",
    en: "And what can convey to you what that Crushing Disintegrator truly is (wa-mā adrāka ma l-ḥuṭamah)?",
    lexicon: "Cognitive prompt revealing the depth of judicial punishment.",
    core_bn: "কিসে তোমাকে জানাবে হুতামা কী?",
    core_en: "And what can make you know what is the Crusher?"
  },
  6: {
    bn: "তা হলো আল্লাহরই প্রজ্বলিত পরম অগ্নিকুণ্ড (না-রুল্লা-হিল মূকাদাহ - nārullāhi l-mūqadah),",
    en: "It is the ignited thermodynamic Fire of Allah stoked to perpetual combustion (nārullāhi l-mūqadah),",
    lexicon: "Root و-ق-د (w-q-d): fueled with inescapable intensity under divine law.",
    core_bn: "তা আল্লাহর প্রজ্বলিত আগুন,",
    core_en: "It is the fire of Allah, [eternally] fueled,"
  },
  7: {
    bn: "যা মাংস ভেদ করে সরাসরি অন্তরের গভীরে—চিন্তা ও মানসিক সংবেদনের কেন্দ্রবিন্দু পর্যন্ত আরোহণ করে দগ্ধ করে (আল্লাতী তাত্তালি‘উ ‘আলাল আফ’ইদাহ - allatī taṭṭali‘u ‘alā l-af’idah),",
    en: "Which ascends penetratingly through physical tissue directly into the neural and emotional seats of consciousness (allatī taṭṭali‘u ‘alā l-af’idah),",
    lexicon: "Root ط-ل-ع (ṭ-l-'): mounting, penetrating deeply; ف-أ-د (f-'-d): the emotional, moral, and neural core of the soul.",
    core_bn: "যা হৃদয় পর্যন্ত পৌঁছে যাবে,",
    core_en: "Which mounts directed at the hearts."
  },
  8: {
    bn: "নিশ্চয়ই তা তাদের উপর চতুর্দিক হতে অবরুদ্ধ ও সিলমোহর করে আবদ্ধ রাখা হবে (ইন্নাহা- ‘আলাইহিম মু’সাদাহ - innahā ‘alayhim mu’ṣadah),",
    en: "Indeed, it shall be vaulted closed and sealed over them on all perimeters (innahā ‘alayhim mu’ṣadah),",
    lexicon: "Root أ-ص-দ ('-ṣ-d): sealed enclosure preventing escape of energy or entities.",
    core_bn: "তা তাদের চতুর্দিক থেকে অবরুদ্ধ করে রাখবে,",
    core_en: "Indeed, Hellfire will be closed down upon them"
  },
  9: {
    bn: "সুদীর্ঘ, দুর্ভেদ্য ও সুউচ্চ অগ্নিস্তম্ভসমূহের মাঝে (ফী ‘আমাদিম মুমাদ্দাদাহ - fī ‘amadim mumaddadah)।",
    en: "In extended, towering monolithic structural columns of punishment (fī ‘amadim mumaddadah).",
    lexicon: "Root ع-م-দ ('-m-d): structural pillars; م-د-দ (m-d-d): extensively elongated containment.",
    core_bn: "উঁচু উঁচু বিস্তৃত স্তম্ভে।",
    core_en: "In extended columns."
  }
};

// ==========================================
// Surah 105: Al-Fil (5 ayahs)
// ==========================================
const s105 = {
  1: {
    bn: "তুমি কি অনুধাবন করনি তোমার প্রতিপালক সেই হস্তীবাহিনীর আগ্রাসী সামরিক বাহিনীর সাথে কী আচরণ করেছিলেন (আলাম তারা কাইফা ফা‘আলা রাব্বুকা বি-আসহা-বিল ফীল - alam tara kayfa fa‘ala rabbuka bi-aṣḥābi l-fīl)?",
    en: "Have you not observed how your Sustaining Lord dealt with the militarized expedition of the Elephant (alam tara kayfa fa‘ala rabbuka bi-aṣḥābi l-fīl)?",
    lexicon: "Historical analysis of asymmetrical warfare dismantled by environmental and airborne vector strikes.",
    core_bn: "তুমি কি দেখনি তোমার রব হাতিওয়ালাদের সাথে কী করেছিলেন?",
    core_en: "Have you not considered how your Lord dealt with the companions of the elephant?"
  },
  2: {
    bn: "তিনি কি তাদের ধ্বংসাত্মক ষড়যন্ত্র ও রণকৌশলকে সম্পূর্ণ ব্যর্থ ও বিভ্রান্তিতে পর্যবসিত করেননি (আলাম ইয়াজ‘আল কাইদাহুম ফী তাদলীল - alam yaj‘al kaydahum fī taḍlīl)?",
    en: "Did He not plunge their strategic military plot into complete disarray and utter ruin (alam yaj‘al kaydahum fī taḍlīl)?",
    lexicon: "Root ض-ل-ل (ḍ-l-l): causing complex aggressive plans to disintegrate in futility.",
    core_bn: "তিনি কি তাদের চক্রান্ত ব্যর্থ করে দেননি?",
    core_en: "Did He not make their plan into misguidance?"
  },
  3: {
    bn: "এবং তিনি তাদের উপর প্রেরণ করেছিলেন সুশৃঙ্খল ঝাঁকে ঝাঁকে বোমাবর্ষণকারী পাখির দল (ওয়া-আরসালা ‘আলাইহিম তাইরান আবা-বীল - wa-arsala ‘alayhim ṭayran abābīl),",
    en: "And dispatched against them coordinated swarms of projectile-bearing birds in successive waves (wa-arsala ‘alayhim ṭayran abābīl),",
    lexicon: "Root ط-ي-ر (ṭ-y-r): airborne vectors; أ-ب-ل (a-b-l): organized aerial squadrons attacking in successive cohorts.",
    core_bn: "এবং তাদের বিরুদ্ধে পাঠিয়েছিলেন ঝাঁকে ঝাঁকে পাখি,",
    core_en: "And He sent against them birds in flocks,"
  },
  4: {
    bn: "যারা তাদের উপর নিক্ষেপ করছিল পোড়ামাটির ক্ষুদ্র অথচ অতিভেদী কঠিন প্রস্তরখণ্ড (তারমীহিম বিহিজি-রাতিম মিন সিজ্জীল - tarmīhim bi-ḥijāratim min sijjīl),",
    en: "Striking them with ballistic pellets of dense, petrified projectile clay (tarmīhim bi-ḥijāratim min sijjīl),",
    lexicon: "Root ر-م-ي (r-m-y): ballistic projection; س-ج-ل (s-j-l): hardened, petrified mineral projectiles.",
    core_bn: "যারা তাদের উপর পোড়ামাটির পাথর নিক্ষেপ করছিল,",
    core_en: "Striking them with stones of hard clay,"
  },
  5: {
    bn: "ফলে তিনি তাদের পরিণত করলেন গবাদিপশুর ভক্ষিত ও চিবানো খড়কুটো-ভুষির ন্যায় ছিন্নভিন্ন অবস্থায় (ফাজা‘আলাহুম কা‘আসফিম মা’কূল - fa-ja‘alahum ka-‘aṣfim ma’kūl)।",
    en: "And rendered them completely pulverized like devoured, chewed agricultural chaff and organic residue (fa-ja‘alahum ka-‘aṣfim ma’kūl).",
    lexicon: "Root ع-ص-ف ('-ṣ-f): dry plant debris; أ-ك-ل ('-k-l): mechanical and biological fragmentation into masticated chaff.",
    core_bn: "অতঃপর তিনি তাদের ভক্ষিত তৃণ-ভুষির মতো করে দিলেন।",
    core_en: "And He made them like eaten straw."
  }
};

// ==========================================
// Surah 106: Quraysh (4 ayahs)
// ==========================================
const s106 = {
  1: {
    bn: "কুরাইশদের ভূ-রাজনৈতিক ঐক্য, নিরাপত্তা ও বাণিজ্যিক বন্ধনের সুরক্ষার কারণে (লি-ঈলা-ফি কুরাইশ - li-īlāfi quraysh),",
    en: "For the familiar security, commercial covenant, and geopolitical cohesion of Quraysh (li-īlāfi quraysh),",
    lexicon: "Root أ-ل-ف ('-l-f): mutual familiarity, international treaties and commercial solidarity.",
    core_bn: "কুরাইশের আসক্তির কারণে,",
    core_en: "For the accustomed security of the Quraysh -"
  },
  2: {
    bn: "শীতকালে দক্ষিণ দিকে ও গ্রীষ্মকালে উত্তর দিকে তাদের নিয়মিত বাণিজ্য কাফেলার নিরাপদ যাতায়াতের সুরক্ষায় (ঈলা-ফিহিম রিহলাতাশ শিতা-ই ওয়াস-সাইফ - īlāfihim riḥlata sh-shitā’i waṣ-ṣayf),",
    en: "Their established security along the trade expeditions of winter (to Yemen) and summer (to the Levant) (īlāfihim riḥlata sh-shitā’i waṣ-ṣayf),",
    lexicon: "Root ر-ح-ل (r-ḥ-l): long-distance trade caravans traversing regional biomes.",
    core_bn: "শীত ও গ্রীষ্মকালীন বাণিজ্যে তাদের অভ্যাসের সুরক্ষায়,",
    core_en: "Their accustomed security in the caravan of winter and summer -"
  },
  3: {
    bn: "অতএব তাদের উচিত এই পবিত্র গৃহের (কাবা শরীফের) প্রতিপালকেরই একমাত্র ইবাদত করা (ফালইয়া‘বুদূ রাব্বা হা-যাল বাইত - fal-ya‘budū rabba hādhā l-bayt),",
    en: "Let them therefore worship and serve the Sustaining Lord of this Consecrated Sanctuary House (fal-ya‘budū rabba hādhā l-bayt),",
    lexicon: "Root ب-ي-ت (b-y-t): foundational monotheistic sanctuary anchoring regional stability.",
    core_bn: "অতএব তাদের উচিত এই ঘরের রবের ইবাদত করা,",
    core_en: "Let them worship the Lord of this House,"
  },
  4: {
    bn: "যিনি চরম দুর্ভিক্ষের মাঝেও তাদের ক্ষুধা নিবারণে পর্যাপ্ত খাদ্য দান করেছেন এবং যাবতীয় যুদ্ধ ও সামাজিক ভয়ভীতি হতে তাদের সম্পূর্ণ নিরাপদ করেছেন (আল্লাযী আত‘আমাহুম মিন জূ‘ইওঁ ওয়া-আ-মানাহুম মিন খাওফ - alladhī aṭ‘amahum min jū‘iw wa-āmanahum min khawf)।",
    en: "Who has nourished them against starvation with sustainable food security, and safeguarded them from existential fear and warfare (alladhī aṭ‘amahum min jū‘iw wa-āmanahum min khawf).",
    lexicon: "The two universal sociological foundations of civilizational stability: food security (ṭa'ām min jū') and psychological/physical security (amān min khawf).",
    core_bn: "যিনি তাদের ক্ষুধায় অন্ন দিয়েছেন এবং ভয় থেকে নিরাপদ করেছেন।",
    core_en: "Who has fed them, [saving them] from hunger and made them safe, [saving them] from fear."
  }
};

// ==========================================
// Surah 107: Al-Ma'un (7 ayahs)
// ==========================================
const s107 = {
  1: {
    bn: "তুমি কি তাকে প্রত্যক্ষ করেছ যে চূড়ান্ত কর্মফল ও বিচার দিবসকে মিথ্যা বলে অস্বীকার করে (আরা’আইতাল লাযী ইউকায্যিবু বিদ-দীন - ara’ayta lladhī yukadhdhibu bid-dīn)?",
    en: "Have you observed him who persistently denies the Day of Moral Accountability and Final Judgment (ara’ayta lladhī yukadhdhibu bid-dīn)?",
    lexicon: "Root د-ي-ন (d-y-n): systematic divine retribution; identifying spiritual denial through moral sociopathy.",
    core_bn: "তুমি কি তাকে দেখেছ যে বিচার দিবসকে অস্বীকার করে?",
    core_en: "Have you seen the one who denies the Recompense?"
  },
  2: {
    bn: "সে তো সেই ব্যক্তি, যে পিতা-মাতাহীন নিঃস্ব এতিমকে নির্মমভাবে তাড়িয়ে দেয় ও অবজ্ঞাভরে ধাক্কা দেয় (ফাযা-লিকাল লাযী ইয়াদু‘‘উল ইয়াতীম - fa-dhālika lladhī yadu‘‘u l-yatīm),",
    en: "For that is the very one who harshly repulses the vulnerable orphan with cruel indifference (fa-dhālika lladhī yadu‘‘u l-yatīm),",
    lexicon: "Root د-ع-ع (d-'-'): violent, contemptuous physical and social rejection.",
    core_bn: "সে তো সেই যে এতিমকে ধাক্কা দিয়ে তাড়িয়ে দেয়,",
    core_en: "For that is the one who drives away the orphan,"
  },
  3: {
    bn: "এবং সমাজের নিঃস্ব-দরিদ্রদের খাদ্যদানে নিজে তো দেয়ই না, অন্যদেরও উৎসাহিত করতে এগিয়ে আসে না (ওয়া-লা- ইয়াহুদ্দু ‘আলা- তা‘আ-মিল মিসকীন - wa-lā yaḥuḍḍu ‘alā ṭa‘āmi l-miskīn)।",
    en: "And does not encourage or mobilize society toward the systemic feeding of the destitute (wa-lā yaḥuḍḍu ‘alā ṭa‘āmi l-miskīn).",
    lexicon: "Root ح-ض-ض (ḥ-ḍ-ḍ): failure of active social solidarity and poverty alleviation.",
    core_bn: "এবং মিসকিনকে খাদ্যদানে উৎসাহিত করে না।",
    core_en: "And does not encourage the feeding of the poor."
  },
  4: {
    bn: "অতএব চরম দুর্ভোগ ও ধ্বংস সেই সকল সালাত আদায়কারীদের জন্য (ফাওয়াইলুল লিল-মুসাল্লীন - fa-waylul lil-muṣallīn),",
    en: "So woe to those ritual performers of prayer (fa-waylul lil-muṣallīn),",
    lexicon: "Critique of empty ritualism detached from ethical transformation.",
    core_bn: "কাজেই দুর্ভোগ সেইসব সালাত আদায়কারীর জন্য,",
    core_en: "So woe to those who pray,"
  },
  5: {
    bn: "যারা তাদের সালাতের প্রকৃত উদ্দেশ্য ও নৈতিক চেতনা সম্পর্কে সম্পূর্ণ উদাসীন ও অসচেতন (আল্লাযীনা হুম ‘আন সালা-তিহিম সা-হূন - alladhīna hum ‘an ṣalātihim sāhūn),",
    en: "Those who are heedless of the true moral discipline and transformative essence of their prayers (alladhīna hum ‘an ṣalātihim sāhūn),",
    lexicon: "Root س-ه-و (s-h-w): neglecting the core substance while maintaining empty mechanics.",
    core_bn: "যারা তাদের সালাতে উদাসীন,",
    core_en: "[But] who are heedless of their prayer -"
  },
  6: {
    bn: "যারা কেবল লোকদেখানো প্রদর্শনী ও আত্মম্ভরিতা প্রদর্শন করে (আল্লাযীনা হুম ইউরা-ঊন - alladhīna hum yurā’ūn),",
    en: "Those who perform their deeds solely for public ostentation and social vanity (alladhīna hum yurā’ūn),",
    lexicon: "Root ر-أ-ي (r-'-y): hypocrisy, acting for superficial praise rather than divine alignment.",
    core_bn: "যারা কেবল লোকদেখানোর জন্য তা করে,",
    core_en: "Those who make a show [of their deeds],"
  },
  7: {
    bn: "এবং যারা নিত্যপ্রয়োজনীয় ক্ষুদ্র সাধারণ সাহায্য ও গৃহসামগ্রী প্রদানেও বাধা দেয় ও কৃপণতা করে (ওয়া-ইয়ামনা‘ঊনাল মা-‘ঊন - wa-yamna‘ūna l-mā‘ūn)।",
    en: "And withhold even the smallest common neighborly assistance and basic utilities from others (wa-yamna‘ūna l-mā‘ūn).",
    lexicon: "Root ম-ع-ن (m-'-n): basic household tools, water, mutual aid and foundational civic cooperation.",
    core_bn: "এবং সাধারণ নিত্যপ্রয়োজনীয় সাহায্য প্রদানেও বিরত থাকে।",
    core_en: "And withhold [simple] assistance."
  }
};

updateSurah(101, s101);
updateSurah(102, s102);
updateSurah(103, s103);
updateSurah(104, s104);
updateSurah(105, s105);
updateSurah(106, s106);
updateSurah(107, s107);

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
      if (u.meta_bn) a.meta_bn = u.meta_bn;
      if (u.meta_en) a.meta_en = u.meta_en;
      if (u.lexicon) a.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.core_meaning_bn = u.core_bn;
      if (u.core_en) a.core_meaning_en = u.core_en;
      if (!a.metadata) a.metadata = {};
      a.metadata.consistency_4_82 = true;
      if (u.meta_en) a.metadata.theme = u.meta_en;
      if (u.lexicon) a.metadata.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.metadata.core_meaning_bn = u.core_bn;
      if (u.core_en) a.metadata.core_meaning_en = u.core_en;
      count++;
    }
  });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Surah ${surahNum}: updated ${count} ayahs.`);
}

// Surah 52 (At-Tur)
updateSurah(52, {
  1: {
    bn: "মহাজাগতিক সাক্ষ্য দিচ্ছে তুর পর্বত (ওয়াত্ব-ত্বূর - waṭ-Ṭūr),",
    en: "Cosmic witness is borne by Mount Sinai (waṭ-Ṭūr),",
    lexicon: "وَالطُّورِ: by the sacred mountain of At-Tur, locus of historic prophetic communion.",
    core_bn: "তূর পর্বতের মহিমান্বিত সাক্ষ্য।",
    core_en: "Cosmic attestation of Mount Sinai."
  },
  3: {
    bn: "উন্মুক্ত ও বিস্তৃত লিপিপত্রে লিপিবদ্ধ গ্রন্থের সাক্ষ্য (ফী রাক্কিম মানশূর - fī raqqim manshūr),",
    en: "Cosmic witness is borne by the inscribed cosmic decree on an unrolled parchment (fī raqqim manshūr),",
    lexicon: "فِي رَقٍّ مَّنشُورٍ: recorded upon open, unfurled parchment of cosmic records.",
    core_bn: "বিস্তৃত লিপিপত্রে লিপিবদ্ধ গ্রন্থের সাক্ষ্য।",
    core_en: "Attestation of the written scripture in an unfolded parchment."
  },
  4: {
    bn: "আবাদকৃত সদা-মুখরিত কেন্দ্রীয় তীর্থ আল-বায়তুল মামুরের সাক্ষ্য (ওয়াল-বাইতিল মা‘মূর - wal-bayti l-ma‘mūr),",
    en: "Cosmic witness is borne by the populated and continuously frequented celestial sanctuary (wal-bayti l-ma‘mūr),",
    lexicon: "وَالْبَيْتِ الْمَعْمُورِ: by the populated, bustling celestial and terrestrial shrine of cosmic alignment.",
    core_bn: "সদা আবাদ আল-বায়তুল মামুরের সাক্ষ্য।",
    core_en: "Attestation of the frequented house."
  },
  5: {
    bn: "এবং সমুন্নত মহাজাগতিক ছাদ ও আকাশমণ্ডলীর সাক্ষ্য (ওয়াস-সাক্বফিল মারফূ‘ - was-saqfi l-marfū‘),",
    en: "And by the elevated cosmic dome and atmospheric ceiling (was-saqfi l-marfū‘),",
    lexicon: "وَالسَّقْفِ الْمَرْفُوعِ: and by the elevated atmospheric and cosmic ceiling safeguarding terrestrial life.",
    core_bn: "সমুন্নত মহাজাগতিক ছাদের সাক্ষ্য।",
    core_en: "Attestation of the elevated ceiling of the cosmos."
  },
  6: {
    bn: "এবং ভূগর্ভস্থ তাপে উত্তাল ও পূর্ণাঙ্গ সমুদ্রের সাক্ষ্য (ওয়াল-বাহরিল মাসজূর - wal-baḥri l-masjūr)—",
    en: "And by the swelling, thermal-surging ocean (wal-baḥri l-masjūr)—",
    lexicon: "وَالْبَحْرِ الْمَسْجُورِ: and by the ocean brimming, swollen, and energized by submarine hydrothermal vents.",
    core_bn: "উত্তাল ও পূর্ণাঙ্গ সমুদ্রের সাক্ষ্য।",
    core_en: "Attestation of the swelling and burning ocean."
  }
});

// Surah 53 (An-Najm)
updateSurah(53, {
  1: {
    bn: "মহাজাগতিক সাক্ষ্য দিচ্ছে নক্ষত্র—যখন তা কক্ষপথে অস্তমিত বা অপসৃত হয় (ওয়ান-নাজমি ইযা- হাওয়া- - wan-najmi idhā hawā)—",
    en: "Cosmic witness is borne by the celestial star when it descends or transitions along its orbital trajectory (wan-najmi idhā hawā)—",
    lexicon: "وَالنَّجْمِ إِذَا هَوَىٰ: by the star when it sinks, sets, or transitions in orbital movement.",
    core_bn: "নক্ষত্রের সাক্ষ্য যখন তা অস্তমিত হয়।",
    core_en: "Attestation of the celestial star as it sets."
  },
  2: {
    bn: "তোমাদের দীর্ঘদিনের বিশ্বস্ত সঙ্গী কখনোই পথভ্রষ্ট হননি (মা- দ্বাল্লা সা-হিবুকুম - mā ḍalla ṣāḥibukum) এবং কখনো কোনো ভ্রান্তিতেও পড়েননি (ওয়া মা- গাওয়া- - wa-mā ghawā)।",
    en: "Your companion and lifelong emissary (ṣāḥibukum) has neither deviated from the verified path of foundational truth (mā ḍalla) nor has he erred under aberrant delusion (wa-mā ghawā).",
    lexicon: "مَا ضَلَّ صَاحِبُكُمْ وَمَا غَوَىٰ: your companion has not strayed from the objective truth nor followed error.",
    core_bn: "তোমাদের সঙ্গী বিভ্রান্ত হননি এবং ভুল পথেও পরিচালিত হননি।",
    core_en: "Your companion has not strayed, nor has he erred."
  },
  41: {
    bn: "অতঃপর তাকে সম্পূর্ণ ও নিখুঁত কর্মফল প্রদান করা হবে (ছুম্মা ইউঝঝা-হুল জাযা-আল আওফা- - thumma yujzāhu l-jazā'a l-awfā),",
    en: "Then he will be recompensed with the complete and consummate recompense (thumma yujzāhu l-jazā'a l-awfā),",
    lexicon: "الْجَزَاءَ الْأَوْفَىٰ: the most fully realized, exact recompense according to absolute justice.",
    core_bn: "অতঃপর তাকে দেওয়া হবে পূর্ণাঙ্গ কর্মফল।",
    core_en: "Then he will be recompensed with the fullest recompense."
  },
  43: {
    bn: "এবং তিনিই পরম সত্তা যিনি হাসির আনন্দ দান করেন এবং কান্নার শোক সৃষ্টি করেন (ওয়া আন্নাহূ হুওয়া আদহাকা ওয়া আবকা- - wa-annahū huwa aḍḥaka wa-abkā),",
    en: "And that it is He alone Who grants the joy of laughter and causes the sorrow of weeping (wa-annahū huwa aḍḥaka wa-abkā),",
    lexicon: "أَضْحَكَ وَأَبْكَىٰ: He generates the emotional spectrum of mirth and profound sorrow in consciousness.",
    core_bn: "তিনিই হাসির কারণ ঘটান এবং তিনিই কান্নার কারণ ঘটান।",
    core_en: "And that it is He who makes one laugh and makes one weep."
  },
  44: {
    bn: "এবং তিনিই পরম সত্তা যিনি মৃত্যু ঘটান এবং পুনর্জীবন দান করেন (ওয়া আন্নাহূ হুওয়া আমা-তা ওয়া আহইয়া- - wa-annahū huwa amāta wa-aḥyā),",
    en: "And that it is He alone Who causes biological death and restores vital life (wa-annahū huwa amāta wa-aḥyā),",
    lexicon: "أَمَاتَ وَأَحْيَا: He terminates somatic biological life and institutes revivification.",
    core_bn: "তিনিই মৃত্যু দেন এবং তিনিই জীবন দান করেন।",
    core_en: "And that it is He who causes death and gives life."
  },
  56: {
    bn: "এই বার্তাবাহক হলেন পূর্ববর্তী প্রাচীন সতর্ককারীদেরই অন্যতম এক সতর্ককারী (হা-যা- নাযীরুম মিনান-নুযুরিল ঊলা- - hādhā nadhīrum mina n-nudhuri l-ūlā)।",
    en: "This emissary is an authentic warner of the same pedigree as the ancient warners of old (hādhā nadhīrum mina n-nudhuri l-ūlā).",
    lexicon: "نَذِيرٌ مِّنَ النُّذُرِ الْأُولَىٰ: an authentic warner directly continuing the ancestral warning lineage.",
    core_bn: "এই রসূল প্রাচীন সতর্ককারীদের মতোই এক সতর্ককারী।",
    core_en: "This is a warner from the sequence of earlier warners."
  },
  60: {
    bn: "অথচ তোমরা বিস্ময়ে হাসছ আর বিদ্রুপ করছ এবং অনুশোচনায় অশ্রুপাত করছ না (ওয়া তাদ্বহাকূনা ওয়া লা- তাবকূন - wa-taḍḥakūna wa-lā tabkūn)?",
    en: "Yet you laugh in mocking derision and do not weep in solemn reflection (wa-taḍḥakūna wa-lā tabkūn)?",
    lexicon: "وَتَضْحَكُونَ وَلَا تَبْكُونَ: scoffing in misplaced levity instead of weeping in serious self-reckoning.",
    core_bn: "আর তোমরা উপহাসে হাসছ এবং অনুশোচনায় ক্রন্দন করছ না?",
    core_en: "And you laugh and do not weep?"
  },
  62: {
    bn: "অতএব তোমরা আল্লাহর প্রতি পরম সমর্পণে সিজদায় অবনত হও (ফাসজুদূ লিল্লা-হি - fasjudū lillāh) এবং তাঁরই সার্বজনীন ইবাদত করো (ওয়া‘বুদূ - wa‘budū)!",
    en: "Therefore, bow in total prostration unto Allah (fasjudū lillāh) and dedicate your servitude exclusively unto Him (wa‘budū)!",
    lexicon: "فَاسْجُدُوا لِلَّهِ وَاعْبُدُوا: prostrate in complete existential submission unto Allah and serve Him faithfully.",
    core_bn: "অতএব আল্লাহর উদ্দেশ্যে সিজদা করো এবং তাঁরই ইবাদত করো।",
    core_en: "So fall you down in prostration to Allah and serve Him!"
  }
});

// Surah 54 (Al-Qamar)
updateSurah(54, {
  5: {
    bn: "এ হলো এক সুদূরপ্রসারী পরম প্রজ্ঞা (হিকমাতুম বা-লিগাহ - ḥikmatum bālighah); তবুও এই সতর্কবার্তা অবাধ্যদের কোনো উপকারে আসছে না (ফামা- তুগনিন-নুযুর - fa-mā tughni n-nudhur)।",
    en: "This is consummate and exhaustive wisdom (ḥikmatum bālighah); yet warnings avail nothing to those who choose wilful blindness (fa-mā tughni n-nudhur).",
    lexicon: "حِكْمَةٌ بَالِغَةٌ: consummate, mature, reaching the pinnacle of intellectual and moral clarity.",
    core_bn: "পরিপূর্ণ প্রজ্ঞাময় বাণী; কিন্তু সতর্কবাণী তাদের কোনো উপকারে আসছে না।",
    core_en: "Profound wisdom—yet warners do not avail."
  },
  16: {
    bn: "অতএব কেমন কঠোর ছিল আমার শাস্তি এবং আমার সতর্কবাণীর পরিণতি (ফাকাইফা কা-না ‘আযা-বী ওয়া নুযুর - fa-kayfa kāna ‘adhābī wa-nudhur)!",
    en: "How formidable then was My retribution and the verification of My warnings (fa-kayfa kāna ‘adhābī wa-nudhur)!",
    lexicon: "فَكَيْفَ كَانَ عَذَابِي وَنُذُرِ: how devastating was My retribution and the realization of My warnings.",
    core_bn: "কেমন ছিল আমার শাস্তি ও সতর্কবাণী!",
    core_en: "How terrible was My punishment and My warnings."
  },
  21: {
    bn: "অতএব কেমন কঠোর ছিল আমার শাস্তি এবং আমার সতর্কবাণীর পরিণতি (ফাকাইফা কা-না ‘আযা-বী ওয়া নুযুর - fa-kayfa kāna ‘adhābī wa-nudhur)!",
    en: "How formidable then was My retribution and the execution of My warnings (fa-kayfa kāna ‘adhābī wa-nudhur)!",
    lexicon: "فَكَيْفَ كَانَ عَذَابِي وَنُذُرِ: witness how absolute was My retributive punishment when defied.",
    core_bn: "কেমন ছিল আমার শাস্তি ও সতর্কবাণী!",
    core_en: "How terrible was My punishment and My warnings."
  },
  30: {
    bn: "অতএব কেমন কঠোর ছিল আমার শাস্তি এবং আমার সতর্কবাণীর পরিণতি (ফাকাইফা কা-না ‘আযা-বী ওয়া নুযুর - fa-kayfa kāna ‘adhābī wa-nudhur)!",
    en: "How formidable then was My retribution and the realization of My warnings (fa-kayfa kāna ‘adhābī wa-nudhur)!",
    lexicon: "فَكَيْفَ كَانَ عَذَابِي وَنُذُرِ: reflecting on the severity of the consequence following rejected reminders.",
    core_bn: "কেমন ছিল আমার শাস্তি ও সতর্কবাণী!",
    core_en: "How terrible was My punishment and My warnings."
  },
  39: {
    bn: "অতএব তোমরা আমার শাস্তি এবং আমার সতর্কবাণীর পরিণতি আস্বাদন করো (ফাযূক্বূ ‘আযা-বী ওয়া নুযুর - fa-dhūqū ‘adhābī wa-nudhur)!",
    en: "'Taste then My retribution and the consequence of My warnings!' (fa-dhūqū ‘adhābī wa-nudhur)!",
    lexicon: "فَذُوقُوا عَذَابِي وَنُذُرِ: taste directly the painful reality of My punishment and disregarded warnings.",
    core_bn: "সুতরাং আস্বাদন করো আমার শাস্তি এবং আমার সতর্কবাণীর ফল!",
    core_en: "Taste you then My punishment and My warnings!"
  },
  50: {
    bn: "এবং আমার আদেশ তো এক পলকের মতো ক্ষিপ্র—চোখের পলকের ন্যায় তাৎক্ষণিক (ওয়া মা- আমরুনা- ইল্লা- ওয়াহিদাতুন কালামহিম বিল-বাসার - wa-mā amrunā illā wāḥidatun ka-lamḥim bil-baṣar)।",
    en: "And Our command is executed as a singular instantaneous impulse—like the blink of an eye (wa-mā amrunā illā wāḥidatun ka-lamḥim bil-baṣar).",
    lexicon: "كَلَمْحٍ بِالْبَصَرِ: instantaneous manifestation, operating in Planck-scale immediacy.",
    core_bn: "আর আমার আদেশ তো মাত্র একটি কথার মতো, চোখের পলকের ন্যায় দ্রুত।",
    core_en: "And Our command is but one, like the glancing of the eye."
  }
});

// Surah 55 (Ar-Rahman)
updateSurah(55, {
  1: {
    bn: "পরম করুণাময় ও সার্বজনীন দয়াবান আল্লাহ (আর-রাহমা-ন - ar-Raḥmān),",
    en: "The All-Merciful, Sovereign of Universal Grace (ar-Raḥmān),",
    lexicon: "الرَّحْمَٰنُ: the Supreme Source of expansive, boundless, and all-encompassing grace.",
    core_bn: "পরম দয়াময় রহমান—",
    core_en: "The Most Merciful (Ar-Rahman)—"
  },
  7: {
    bn: "এবং তিনি আকাশমণ্ডলকে সমুন্নত করেছেন এবং মহাজাগতিক ভারসাম্যের পরিমাপদণ্ড স্থাপন করেছেন (ওয়াস-সামা-আ রাফা‘আহা- ওয়া ওয়াদা‘আল মীযা-ন - was-samā'a rafa‘ahā wa-waḍa‘a l-mīzān),",
    en: "And the celestial canopy He elevated, establishing the universal cosmic equilibrium and balance (was-samā'a rafa‘ahā wa-waḍa‘a l-mīzān),",
    lexicon: "وَوَضَعَ الْمِيزَانَ: established the immutable mathematical balance and physical constants of nature.",
    core_bn: "তিনি আকাশকে সুউচ্চ করেছেন এবং স্থাপন করেছেন ভারসাম্য ও ন্যায়ের পরিমাপদণ্ড।",
    core_en: "And the heaven He raised and imposed the balance."
  },
  20: {
    bn: "উভয়ের মাঝে রয়েছে এক অলঙ্ঘনীয় প্রাকৃতিক ব্যবধান ও সারফেস টেনশন—যা তারা অতিক্রম করে মিশে যায় না (বাইনাহুমা- বারযাখুল লা- ইয়াবগিয়া-ন - baynahumā barzakhul lā yabghiyān)।",
    en: "Between them is an impassable natural barrier and thermohaline transition zone which neither transgresses (baynahumā barzakhul lā yabghiyān).",
    lexicon: "بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ: a physical surface-tension, salinity, and density gradient preventing total homogenization.",
    core_bn: "তাদের উভয়ের মাঝে রয়েছে একটি অন্তরাল, যা তারা অতিক্রম করে না।",
    core_en: "Between them is a barrier which neither of them transgresses."
  },
  27: {
    bn: "এবং চিরন্তন ও অবিনশ্বর থাকবে কেবল তোমার প্রতিপালকের মহিমান্বিত সত্তা (ওয়া ইয়াবক্বা- ওয়াজহু রাব্বিকা - wa-yabqā wajhu rabbika), যিনি পরম মর্যাদা ও সম্মানের অধিকারী (যুল-জালা-লি ওয়াল-ইকরা-ম - dhu l-jalāli wal-ikrām)।",
    en: "And there shall abide eternally the Majestic Essence of your Sustainer (wa-yabqā wajhu rabbika), Possessor of Glory and Boundless Honor (dhu l-jalāli wal-ikrām).",
    lexicon: "وَيَبْقَىٰ وَجْهُ رَبِّكَ: invariant and eternal persists the Divine Face and transcendent Reality.",
    core_bn: "আর অবশিষ্ট থাকবে তোমার রবের মহিমান্বিত ও পরম সম্মানিত চেহারা বা সত্তা।",
    core_en: "And there will remain the Face of your Lord, Owner of Majesty and Honor."
  },
  58: {
    bn: "তারা যেন স্বচ্ছ লাল পদ্মরাগ মণি ও শুভ্র রক্তপ্রবাল (কা-আন্নাহুন্নাল ইয়া-ক্বূতু ওয়াল-মারজা-ন - ka-annahunna l-yāqūtu wal-marjān)।",
    en: "Radiant in beauty, as if they were lustrous rubies and pristine coral (ka-annahunna l-yāqūtu wal-marjān).",
    lexicon: "كَأَنَّهُنَّ الْيَاقُوتُ وَالْمَرْجَانُ: possessing the radiant crystalline beauty of rubies and precious corals.",
    core_bn: "তারা যেন উজ্জ্বল পদ্মরাগ ও প্রবালসম সুন্দর।",
    core_en: "As if they were rubies and coral."
  },
  62: {
    bn: "এবং এই প্রধান দুটি উদ্যান ছাড়াও রয়েছে আরও দুটি বিশেষ উদ্যান (ওয়া মিন দূনিহিমা- জান্নাতা-ন - wa-min dūnihimā jannatān),",
    en: "And besides those two primary gardens are two additional luxuriant garden tiers (wa-min dūnihimā jannatān),",
    lexicon: "وَمِن دُونِهِمَا جَنَّتَانِ: and below/besides those two primary paradises are two further splendid gardens.",
    core_bn: "এবং এই দুটি ছাড়াও রয়েছে আরও দুটি বিশেষ উদ্যান।",
    core_en: "And besides them are two gardens."
  },
  74: {
    bn: "যাদেরকে তাদের পূর্বে কোনো মানব কিংবা জিন স্পর্শ করেনি (লাম ইয়াত্বমিছহুন্না ইনসুন ক্বাবলাহুম ওয়া লা- জা-ন্ন - lam yaṭmith-hunna insun qablahum wa-lā jānn),",
    en: "Untouched before them by any human being or subtle jinn (lam yaṭmith-hunna insun qablahum wa-lā jānn),",
    lexicon: "لَمْ يَطْمِثْهُنَّ إِنسٌ قَبْلَهُمْ وَلَا جَانٌّ: pure, untouched by mortal human or jinn entity before them.",
    core_bn: "যাদের ইতিপূর্বে কোনো মানুষ কিংবা জিন স্পর্শ করেনি।",
    core_en: "Untouched before them by human or jinn."
  },
  76: {
    bn: "তারা হেলান দিয়ে বিশ্রাম নেবে সবুজ গালিচা ও অপূর্ব কারুকার্যময় সুসজ্জিত আসনে (মুত্তাকি'ঈনা ‘আলা- রাফরাফিন খুদরিন ওয়া ‘আবক্বারিয়্যিন হিসা-ন - muttaki'īna ‘alā rafrafin khuḍriw wa-‘abqariyyin ḥisān)।",
    en: "Reclining serenely upon green silken cushions and exquisitely crafted, beautiful couches (muttaki'īna ‘alā rafrafin khuḍriw wa-‘abqariyyin ḥisān).",
    lexicon: "رَفْرَفٍ خُضْرٍ وَعَبْقَرِيٍّ حِسَانٍ: adorned upon emerald cushions and masterpieces of fine upholstery.",
    core_bn: "তারা সবুজ মসনদ এবং চমৎকার মহামূল্যবান কার্পেটে হেলান দিয়ে থাকবে।",
    core_en: "Reclining on green cushions and beautiful fine carpets."
  }
});

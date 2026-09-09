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
// Surah 108: Al-Kawthar (3 ayahs)
// ==========================================
const s108 = {
  1: {
    bn: "নিশ্চয়ই আমি তোমাকে দান করেছি ‘কাওসার’—এক অফুরন্ত প্রাচুর্যময় মহাকল্যাণ, সীমাহীন জ্ঞান ও জান্নাতের অমর প্রস্রবণ (ইন্না- আ‘তাইনা-কাল কাওছার - innā a‘ṭaynāka l-kawthar),",
    en: "Indeed, We have bestowed upon you Al-Kawthar—an inexhaustible abundance of divine wisdom, virtue, and the celestial fountain of eternal life (innā a‘ṭaynāka l-kawthar),",
    lexicon: "Root ك-ث-ر (k-th-r): superlative abundance of good, knowledge, and spiritual vitality.",
    core_bn: "নিশ্চয়ই আমি তোমাকে কাউসার দান করেছি,",
    core_en: "Indeed, We have granted you, [O Muhammad], al-Kawthar."
  },
  2: {
    bn: "অতএব তুমি তোমার প্রতিপালকের উদ্দেশ্যে নিষ্ঠাভরে সালাত কায়েম কর এবং তাঁরই সন্তুষ্টিতে আত্মত্যাগ ও কোরবানি কর (ফাসাল্লি লি-রাব্বিকা ওয়ানহার - fa-ṣalli li-rabbika wanḥar),",
    en: "So dedicate your prayers consciously unto your Sustaining Lord, and sacrifice in His name with selfless devotion (fa-ṣalli li-rabbika wanḥar),",
    lexicon: "Root ص-ل-و (ṣ-l-w): prayer/connection; ن-ح-ر (n-ḥ-r): sacrificial offering, channeling physical sustenance to the needy.",
    core_bn: "অতএব তোমার রবের উদ্দেশ্যে সালাত আদায় কর ও কোরবানি কর,",
    core_en: "So pray to your Lord and sacrifice [to Him alone]."
  },
  3: {
    bn: "নিশ্চয়ই তোমার প্রতি চরম বিদ্বেষ পোষণকারী অপপ্রচারকই হবে উত্তরাধিকারহীন ও নামনিশানাহীনভাবে সমূলে নিশ্চিহ্ন (ইন্না শা-নি’আকা হুওয়াল আবতার - inna shāni’aka huwa l-abtar)।",
    en: "Indeed, your malicious, hateful antagonist is the one severed from legacy, continuity, and lasting remembrance (inna shāni’aka huwa l-abtar).",
    lexicon: "Root ش-ن-أ (sh-n-'): deep malice; ب-ت-ر (b-t-r): severed from historical and eternal continuity.",
    core_bn: "নিশ্চয়ই তোমার প্রতি বিদ্বেষ পোষণকারীই নামচিহ্নহীন নির্মূল।",
    core_en: "Indeed, your enemy is the one cut off."
  }
};

// ==========================================
// Surah 109: Al-Kafirun (6 ayahs)
// ==========================================
const s109 = {
  1: {
    bn: "ঘোষণা কর: 'হে সত্যপ্রত্যাখ্যানকারী কাফির সম্প্রদায় (কুল ইয়া-আইয়্যুহাল কা-ফিরূন - qul yā-ayyuhā l-kāfirūn)!",
    en: "Proclaim: 'O you who stubbornly reject and cover up the manifest truth (qul yā-ayyuhā l-kāfirūn)!",
    lexicon: "Root ك-ف-ر (k-f-r): covering up verified empirical and spiritual reality.",
    core_bn: "বলো: হে কাফিররা!",
    core_en: "Say, 'O disbelievers,"
  },
  2: {
    bn: "আমি কখনোই তার দাসত্ব ও ইবাদত করি না যার পূজা ও দাসত্ব তোমরা করছ (লা- আ‘বুদু মা- তা‘বুদূন - lā a‘budu mā ta‘budūn),",
    en: "I do not worship or align with that which you idolize and serve (lā a‘budu mā ta‘budūn),",
    lexicon: "Root ع-ب-দ ('-b-d): conscious submission and servitude.",
    core_bn: "তোমরা যার ইবাদত কর আমি তার ইবাদত করি না,",
    core_en: "I do not worship what you worship."
  },
  3: {
    bn: "এবং তোমরাও তাঁর ইবাদতকারী নও যাঁর ইবাদত আমি একাগ্রচিত্তে করি (ওয়া-লা- আনতুম ‘আ-বিদূনা মা- আ‘বুদ - wa-lā antum ‘ābidūna mā a‘bud),",
    en: "Nor are you true servants of Whom I worship with uncompromising monotheism (wa-lā antum ‘ābidūna mā a‘bud),",
    lexicon: "Categorical epistemic demarcation between monotheism and polytheistic constructs.",
    core_bn: "আর আমি যার ইবাদত করি তোমরা তার ইবাদতকারী নও,",
    core_en: "Nor are you worshippers of what I worship."
  },
  4: {
    bn: "এবং আমি কখনোই তার উপাসনা করব না যার উপাসনা তোমরা আজীবন করে এসেছ (ওয়া-লা- আনা ‘আ-বিদুম মা- ‘আবাওতুম - wa-lā anā ‘ābidum mā ‘abattum),",
    en: "Nor will I ever be an adherent of that which you have worshipped in falsehood (wa-lā anā ‘ābidum mā ‘abattum),",
    lexicon: "Permanent ethical integrity rejecting theological compromise.",
    core_bn: "এবং আমি তার ইবাদতকারী নই যার ইবাদত তোমরা করেছ,",
    core_en: "Nor will I be a worshipper of what you worship."
  },
  5: {
    bn: "এবং তোমরাও তাঁর ইবাদতকারী হতে প্রস্তুত নও যাঁর ইবাদত আমি একনিষ্ঠভাবে করি (ওয়া-লা- আনতুম ‘আ-বিদূনা মা- আ‘বুদ - wa-lā antum ‘ābidūna mā a‘bud)।",
    en: "Nor are you willing to be servants of Whom I worship with pure devotion (wa-lā antum ‘ābidūna mā a‘bud).",
    lexicon: "Affirmation of irreconcilable divergence in foundational worldview.",
    core_bn: "এবং আমি যার ইবাদত করি তোমরা তার ইবাদতকারী নও।",
    core_en: "Nor will you be worshippers of what I worship."
  },
  6: {
    bn: "তোমাদের জন্য তোমাদের গৃহীত জীবনাদর্শ ও কর্মপদ্ধতি, আর আমার জন্য আমারই পরম সত্য জীবনবিধান (লাকুম দীনুকুম ওয়ালিয়া দীন - lakum dīnukum wa-liya dīn)।'",
    en: "For you is your chosen doctrine and its systemic consequences, and for me is my authentic divine religion of truth!' (lakum dīnukum wa-liya dīn).",
    lexicon: "Root د-ي-ن (d-y-n): worldview, legal framework and existential accountability; universal freedom of conscious conviction without coercion.",
    core_bn: "তোমাদের পথ তোমাদের জন্য, আর আমার পথ আমার জন্য।",
    core_en: "For you is your religion, and for me is my religion.'"
  }
};

// ==========================================
// Surah 110: An-Nasr (3 ayahs)
// ==========================================
const s110 = {
  1: {
    bn: "যখন আবির্ভূত হবে আল্লাহর অবধারিত সাহায্য এবং সত্যের চূড়ান্ত মহাবিজয় ও দ্বার উন্মোচন (ইযা- জা-আ নাসরুল্লা-হি ওয়াল-ফাতহ - idhā jā’a naṣrullāhi wal-fatḥ),",
    en: "When there arrives the decisive victory of Allah and the historic breakthrough of truth (idhā jā’a naṣrullāhi wal-fatḥ),",
    lexicon: "Root ن-ص-ر (n-ṣ-r): divine assistance; ف-ت-ح (f-t-ḥ): opening of hearts, cities, and cognitive horizons.",
    core_bn: "যখন আসবে আল্লাহর সাহায্য ও মহা বিজয়,",
    core_en: "When the victory of Allah has come and the conquest,"
  },
  2: {
    bn: "এবং তুমি সমগ্র মানবজাতিকে দলে দলে সারিবদ্ধ হয়ে আল্লাহর জীবনবিধানে প্রবেশ করতে প্রত্যক্ষ করবে (ওয়া-রাআইতান না-সা ইয়াদখুলূনা ফী দীনিল্লা-হি আফওয়া-জা- - wa-ra’ayta n-nāsa yadkhulūna fī dīnillāhi afwājā),",
    en: "And you behold humanity entering the divine system of Allah in surging, organized cohorts (wa-ra’ayta n-nāsa yadkhulūna fī dīnillāhi afwājā),",
    lexicon: "Root ف-و-ج (f-w-j): mass convergence of nations embracing universal monotheism.",
    core_bn: "এবং তুমি মানুষকে দেখবে দলে দলে আল্লাহর দীনে প্রবেশ করছে,",
    core_en: "And you see the people entering into the religion of Allah in multitudes,"
  },
  3: {
    bn: "তখন তুমি তোমার প্রতিপালকের সপ্রশংস মহিমা ও পবিত্রতা ঘোষণা কর এবং বিনীতভাবে তাঁরই নিকট ক্ষমা প্রার্থনা কর; নিশ্চয়ই তিনি পরম ক্ষমাশীল ও বারবার তওবা কবুলকারী (ফাসাব্বিহ বিহামদি রাব্বিকা ওয়াসতাগফিরহু, ইন্নাহূ কা-না তাওওয়া-বা- - fa-sabbiḥ bi-ḥamdi rabbika wastaghfirh, innahū kāna tawwābā)।",
    en: "Then glorify the praise of your Sustaining Lord, declare His absolute perfection, and seek His forgiveness; indeed, He is ever Relenting and restorative of equilibrium (fa-sabbiḥ bi-ḥamdi rabbika wastaghfirh, innahū kāna tawwābā).",
    lexicon: "Root س-ب-ح (s-b-ḥ): glorification of transcendent order; ত-و-ب (t-w-b): divine restoration of moral homeostasis.",
    core_bn: "তখন তোমার রবের প্রশংসা সহকারে পবিত্রতা ঘোষণা কর ও ক্ষমা চাও; নিশ্চয়ই তিনি তওবা কবুলকারী।",
    core_en: "Then exalt [Him] with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance."
  }
};

// ==========================================
// Surah 111: Al-Masad (5 ayahs)
// ==========================================
const s111 = {
  1: {
    bn: "ধ্বংস ও নিশ্চিহ্ন হোক সত্যবিরোধী আবু লাহাবের দুই উদ্ধত হস্ত, এবং সে নিজেও সম্পূর্ণ ধ্বংস হোক (তাব্বাত ইয়াদা- আবী লাহাবিওঁ ওয়া-তাব্ব - tabbat yadā abī lahabiw wa-tabb),",
    en: "Ruin and destruction seize both hands of the arch-oppressor Abu Lahab, and ruined is he himself (tabbat yadā abī lahabiw wa-tabb),",
    lexicon: "Root ت-ب-ب (t-b-b): progressive destruction, total bankruptcy of power; ل-ه-ب (l-h-b): flaming rage and hubris.",
    core_bn: "ধ্বংস হোক আবু লাহাবের দুই হাত এবং সে নিজেও ধ্বংস হোক,",
    core_en: "May the hands of Abu Lahab be ruined, and ruined is he."
  },
  2: {
    bn: "তার পুঞ্জীভূত ধন-সম্পদ এবং যা কিছু সে ক্ষমতা ও প্রভাব অর্জন করেছিল তা তার কোনো কাজেই আসল না (মা- আগনা- ‘আনহু মা-লুহূ ওয়া-মা- কাসাব - mā aghnā ‘anhu māluhū wa-mā kasab),",
    en: "Of no benefit unto him was all his accumulated wealth and all the worldly power he acquired (mā aghnā ‘anhu māluhū wa-mā kasab),",
    lexicon: "Root غ-ن-ي (gh-n-y): total failure of material capital to protect from moral collapse.",
    core_bn: "তার ধনসম্পদ ও তার অর্জন তার কোনো কাজে আসেনি,",
    core_en: "His wealth will not avail him or that which he gained."
  },
  3: {
    bn: "অচিরেই সে দগ্ধ ও পতিত হবে তীব্র লেলিহান শিখাবিশিষ্ট প্রজ্বলিত আগুনে (সাইয়াসলা- না-রান যা-তা লাহাব - sayaslā nāran dhāta lahab),",
    en: "He shall enter to burn in a thermodynamic inferno of raging, blazing flames (sayaslā nāran dhāta lahab),",
    lexicon: "Root ص-ل-ي (ṣ-l-y): full exposure to thermal agony matching his violent rage.",
    core_bn: "শীঘ্রই সে লেলিহান আগুনে দগ্ধ হবে,",
    core_en: "He will [enter to] burn in a Fire of [blazing] flame"
  },
  4: {
    bn: "এবং তার সহযোগী কুৎসিত স্ত্রীও—যে সমাজে হিংসা ও শত্রুতার বিষাক্ত কাঁটা ও কাষ্ঠ বহন করত (ওয়ামরা’আতুহূ হাম্মা-লাতাল হাতাব - wamra’atuhū ḥammālata l-ḥaṭab),",
    en: "And his conspirator wife as well—the carrier of fuel, instigating malicious discord and conflict (wamra’atuhū ḥammālata l-ḥaṭab),",
    lexicon: "Root ح-ط-ব (ḥ-ṭ-b): carrying fuel for social enmity, sowing toxic hostility.",
    core_bn: "এবং তার স্ত্রীও, যে লাকড়ি বহনকারিণী,",
    core_en: "And his wife [as well] - the carrier of firewood."
  },
  5: {
    bn: "তার গ্রীবাদেশে থাকবে শক্তভাবে পাকানো খড়খড়ে খেজুরের আঁশের দড়ি (ফী জীদিহা- হাবলুম মিম মাসাদ - fī jīdihā ḥablum mim masad)।",
    en: "Around her neck shall be an inescapable collar of tightly twisted palm-fiber rope (fī jīdihā ḥablum mim masad).",
    lexicon: "Root م-س-দ (m-s-d): tightly twisted coarse fibers; symbolic of deterministic karmic entanglement.",
    core_bn: "তার গলায় থাকবে পাকানো রশি।",
    core_en: "Around her neck is a rope of [twisted] fiber."
  }
};

// ==========================================
// Surah 112: Al-Ikhlas (4 ayahs)
// ==========================================
const s112 = {
  1: {
    bn: "ঘোষণা কর: 'তিনিই আল্লাহ—পরম অদ্বিতীয়, অবিভাজ্য ও একক সত্তা (কুল হুওয়াল্লা-হু আহাদ - qul huwa l-lāhu aḥad),",
    en: "Proclaim: 'He is Allah, the Absolute Singularity, the Indivisible, Unique One (qul huwa l-lāhu aḥad),",
    lexicon: "Root أ-ح-দ (a-ḥ-d): ontological singularity, absolute uniqueness without parts or composition.",
    core_bn: "বলো: তিনিই আল্লাহ, অদ্বিতীয় একক,",
    core_en: "Say, 'He is Allah, [who is] One,"
  },
  2: {
    bn: "আল্লাহ হলেন আস-সামাদ—যাঁর উপর সমগ্র সৃষ্টি নিরবচ্ছিন্নভাবে নির্ভরশীল, অথচ তিনি স্বয়ংসম্পূর্ণ ও কারও মুখাপেক্ষী নন (আল্লা-হুস সামাদ - allāhu ṣ-ṣamad),",
    en: "Allah is As-Samad: the Absolute, Eternal Sustainer upon Whom all reality continuously depends, while He is self-subsisting and independent of all (allāhu ṣ-ṣamad),",
    lexicon: "Root ص-م-দ (ṣ-m-d): universal baseline constant, absolute independent ground of all existence.",
    core_bn: "আল্লাহ অমুখাপেক্ষী ও সকলের আশ্রয়,",
    core_en: "Allah, the Eternal Refuge."
  },
  3: {
    bn: "তিনি কাউকে জন্ম দেননি এবং তিনিও কারও থেকে জন্ম নেননি (লাম ইয়ালিদ ওয়া-লাম ইয়ূলাদ - lam yalid wa-lam yūlad),",
    en: "He neither begets offspring, nor is He begotten from any prior cause or entity (lam yalid wa-lam yūlad),",
    lexicon: "Root و-ل-দ (w-l-d): complete transcendence above biological reproduction and temporal origination.",
    core_bn: "তিনি কাউকে জন্ম দেননি এবং তাকেও জন্ম দেওয়া হয়নি,",
    core_en: "He neither begets nor is born,"
  },
  4: {
    bn: "এবং সমগ্র মহাবিশ্বে কেউই তাঁর সমকক্ষ, সমতুল্য বা সদৃশ নয় (ওয়া-লাম ইয়াকুল লাহূ কুফুওয়ান আহাদ - wa-lam yakul lahū kufuwan aḥad)।'",
    en: "And there has never existed any entity equal, comparable, or commensurate unto Him!' (wa-lam yakul lahū kufuwan aḥad).",
    lexicon: "Root ك-ف-أ (k-f-'): equivalence, symmetry or peer; absolute incomparability.",
    core_bn: "এবং তাঁর সমতুল্য কেউই নেই।",
    core_en: "Nor is there to Him any equivalent.'"
  }
};

// ==========================================
// Surah 113: Al-Falaq (5 ayahs)
// ==========================================
const s113 = {
  1: {
    bn: "ঘোষণা কর: 'আমি আশ্রয় প্রার্থনা করছি সেই প্রভাতকালের প্রতিপালকের সমীপে—যিনি মহাশূন্যে মহাজাগতিক সৃষ্টির সূচনা বিদীর্ণ করে অস্তিত্বে এনেছেন (কুল আ‘ঊযু বি-রাব্বিল ফালাক - qul a‘ūdhu bi-rabbi l-falaq),",
    en: "Proclaim: 'I seek refuge and systemic sanctuary with the Lord of the Daybreak and Expanding Singularity (qul a‘ūdhu bi-rabbi l-falaq),",
    lexicon: "Root ف-ل-ق (f-l-q): splitting open the void at the Big Bang; dawn cleaving night.",
    core_bn: "বলো: আমি প্রভাতের রবের আশ্রয় চাই,",
    core_en: "Say, 'I seek refuge in the Lord of daybreak"
  },
  2: {
    bn: "তিনি যা কিছু সৃষ্টি করেছেন তার যাবতীয় অনিষ্ট ও নেতিবাচক প্রতিক্রিয়া হতে (মিন শাররি মা- খালাক - min sharri mā khalaq),",
    en: "From the entropic harm and negative potential inherent across created matter (min sharri mā khalaq),",
    lexicon: "Root ش-ر-ر (sh-r-r): entropic disorder, destructive potential in physical systems.",
    core_bn: "তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে,",
    core_en: "From the evil of that which He created"
  },
  3: {
    bn: "এবং ঘন অন্ধকারময় রজনীর অনিষ্ট হতে, যখন তা চতুর্দিক থেকে নিবিড় হয়ে গ্রাস করে (ওয়া-মিন শাররি গা-সিকিন ইযা- ওয়াকাব - wa-min sharri ghāsiqin idhā waqab),",
    en: "And from the harm of engulfing nocturnal darkness when it descends and covers all parameters (wa-min sharri ghāsiqin idhā waqab),",
    lexicon: "Root غ-س-ق (gh-s-q): intense nocturnal dark; ও-ق-ব (w-q-b): penetrative enveloping.",
    core_bn: "এবং রাতের অন্ধকারের অনিষ্ট থেকে যখন তা ছেয়ে যায়,",
    core_en: "And from the evil of darkness when it settles"
  },
  4: {
    bn: "এবং সামাজিক ও মানসিক সম্পর্কের দৃঢ় গ্রন্থিতে ফুৎকার দিয়ে বিষবাষ্প ছড়ানো কুচক্রীদের অনিষ্ট হতে (ওয়া-মিন শাররিন নাফ্ফা-ছা-তি ফিল-‘উকাদ - wa-min sharri n-naffāthāti fī l-‘uqad),",
    en: "And from the destructive forces that blow upon psychological and social knots to disrupt human harmony (wa-min sharri n-naffāthāti fī l-‘uqad),",
    lexicon: "Root ن-ف-ث (n-f-th): spitting/blowing malice; ع-ق-দ ('-q-d): emotional, communal, and psychological bonds.",
    core_bn: "এবং গ্রন্থিতে ফুৎকারকারিণীদের অনিষ্ট থেকে,",
    core_en: "And from the evil of the blowers in knots"
  },
  5: {
    bn: "এবং হিংসুকের অনিষ্ট ও বিষাক্ত নেতিবাচক প্রভাব হতে, যখন সে সক্রিয়ভাবে হিংসা ও পরশ্রীকাতরতা প্রকাশ করে (ওয়া-মিন শাররি হা-সিদিন ইযা- হাসাদ - wa-min sharri ḥāsidin idhā ḥasad)।'",
    en: "And from the destructive malice of the envier when he actively harbors and acts upon jealousy!' (wa-min sharri ḥāsidin idhā ḥasad).",
    lexicon: "Root ح-س-দ (ḥ-s-d): destructive envy projecting hostility against another's well-being.",
    core_bn: "এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।",
    core_en: "And from the evil of an envier when he envies.'"
  }
};

// ==========================================
// Surah 114: An-Nas (6 ayahs)
// ==========================================
const s114 = {
  1: {
    bn: "ঘোষণা কর: 'আমি আশ্রয় প্রার্থনা করছি সমগ্র মানবজাতির প্রতিপালক ও সার্বিক বিকাশদাতার সমীপে (কুল আ‘ঊযু বি-রাব্বিন না-স - qul a‘ūdhu bi-rabbi n-nās),",
    en: "Proclaim: 'I seek refuge with the Sustaining Evolver and Preserver of all humanity (qul a‘ūdhu bi-rabbi n-nās),",
    lexicon: "Root ر-ب-ব (r-b-b): universal nurturing and continuous evolutionary development of human consciousness.",
    core_bn: "বলো: আমি মানুষের প্রতিপালকের আশ্রয় চাই,",
    core_en: "Say, 'I seek refuge in the Lord of mankind,"
  },
  2: {
    bn: "সমগ্র মানবজাতির সার্বভৌম অধিপতি ও প্রকৃত রাজার সমীপে (মালিকিন না-স - maliki n-nās),",
    en: "The Sovereign King and absolute Ruler of all humanity (maliki n-nās),",
    lexicon: "Root م-ل-ك (m-l-k): supreme legitimate jurisdiction over human societies.",
    core_bn: "মানুষের অধিপতির,",
    core_en: "The Sovereign of mankind,"
  },
  3: {
    bn: "সমগ্র মানবজাতির একমাত্র সত্য উপাস্য ও পরম বিধাতার সমীপে (ইলা-হিন না-স - ilāhi n-nās),",
    en: "The True Ultimate God and Sole Entity worthy of human worship (ilāhi n-nās),",
    lexicon: "Root أ-ل-ه ('-l-h): singular focal point of human devotion and transcendent purpose.",
    core_bn: "মানুষের একমাত্র ইলাহর,",
    core_en: "The God of mankind,"
  },
  4: {
    bn: "আত্মগোপনকারী সেই বারংবার ফিরে আসা কুমন্ত্রণাদাতার ধূর্ত প্ররোচনা ও অনিষ্ট হতে (মিন শাররিল ওয়াসওয়া-সিল খান্না-স - min sharri l-waswāsi l-khannās),",
    en: "From the insidious harm of the retreating whisperer that injects subliminal doubt (min sharri l-waswāsi l-khannās),",
    lexicon: "Root ও-س-ও-س (w-s-w-s): subliminal cognitive suggestion; خ-ن-س (kh-n-s): retreating into shadows when confronted with truth.",
    core_bn: "বারবার আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট থেকে,",
    core_en: "From the evil of the retreating whisperer -"
  },
  5: {
    bn: "যে মানবজাতির মানসিক ভাবনা ও অন্তরের গভীরে ক্ষতিকর বিভ্রান্তির কুমন্ত্রণা বিস্তার করে (আল্লাযী ইউওয়াসউইসু ফী সুদূরিন না-স - alladhī yuwaswisu fī ṣudūri n-nās),",
    en: "Who whispers insidious, destructive thoughts into the neural consciousness and chests of humanity (alladhī yuwaswisu fī ṣudūri n-nās),",
    lexicon: "Root ص-د-ر (ṣ-d-r): seat of human cognitive processing, emotions, and moral agency.",
    core_bn: "যে মানুষের অন্তরে কুমন্ত্রণা দেয়,",
    core_en: "Who whispers [evil] into the breasts of mankind -"
  },
  6: {
    bn: "অদৃশ্য জ্বিন জাতির মধ্য হতে কিংবা প্রকাশ্য মানবজাতির মধ্য হতে (মিনাল জিন্নাতি ওয়ান-না-স - mina l-jinnati wan-nās)।'",
    en: "From among the unseen subtle entities (jinn) and from among mortal humans!' (mina l-jinnati wan-nās).",
    lexicon: "Dual vector of social and cognitive manipulation across invisible and visible agents.",
    core_bn: "জ্বিন এবং মানুষের মধ্য থেকে।",
    core_en: "From among the jinn and mankind.'"
  }
};

updateSurah(108, s108);
updateSurah(109, s109);
updateSurah(110, s110);
updateSurah(111, s111);
updateSurah(112, s112);
updateSurah(113, s113);
updateSurah(114, s114);

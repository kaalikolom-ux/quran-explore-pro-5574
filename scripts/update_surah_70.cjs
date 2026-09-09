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

const s70 = {
  1: {
    bn: "একজন প্রশ্নকারী এক আসন্ন ও অবশ্যম্ভাবী শাস্তির জন্য আবেদন করেছিল (সা'আলা সা-য়িলুম বি‘আযা-বিঁও ওয়া-ক্বি‘ - sa’ala sā’ilum bi-‘adhābiw wāqi‘),",
    en: "A questioning skeptic demanded the imminent, inevitable retribution (sa’ala sā’ilum bi-‘adhābiw wāqi‘),",
    lexicon: "سَأَلَ سَائِلٌ: defiant empirical challenge demanding the immediate descent of divine judgment; عَذَابٍ وَاقِعٍ: an inevitable, deterministic physical retribution.",
    core_bn: "এক প্রশ্নকারী আসন্ন শাস্তি দাবি করেছিল,",
    core_en: "A questioner asked about a punishment bound to happen"
  },
  2: {
    bn: "সত্য অস্বীকারকারী কাফিরদের জন্য, যা প্রতিহত করার বা রদ করার ক্ষমতা কারও নেই (লিলকা-ফিরীনা লাইসা লাহূ দা-ফি‘ - lil-kāfirīna laysa lahū dāfi‘),",
    en: "For the truth-deniers, which none can avert or deflect (laysa lahū dāfi‘),",
    lexicon: "لَيْسَ لَهُ دَافِعٌ: irreversible cosmic execution devoid of counteracting resistance.",
    core_bn: "কাফিরদের জন্য, যা প্রতিরোধ করার কেউ নেই,",
    core_en: "To the disbelievers; of it there is no preventer."
  },
  3: {
    bn: "যা আসবে সুউচ্চ মহাজাগতিক সোপান ও মাত্রাগুলোর অধিপতি আল্লাহর নিকট থেকে (মিনাল্লা-হি যিল মা‘অা-রিজ - minallāhi dhi l-ma‘ārij);",
    en: "From Allah, the Sovereign Possessor of the ascending stairways and multi-dimensional celestial gradients (dhi l-ma‘ārij);",
    lexicon: "ذِي الْمَعَارِجِ: the Lord of higher dimensions, celestial tiers, and metaphysical ascension paths.",
    core_bn: "সুউচ্চ সোপানের অধিপতি আল্লাহর পক্ষ থেকে;",
    core_en: "[It is] from Allah, owner of the ways of ascent."
  },
  4: {
    bn: "ফেরেশতামণ্ডলী এবং রূহ তাঁর সমীপে ঊর্ধ্বগমন করে এমন এক দিবসে, যার পরিমাপ পার্থিব গণনায় পঞ্চাশ হাজার বছর (তা‘রুজুল মালা-ইকাতু ওয়ার-রূহু ইলাইহি ফী ইয়াওমিন কা-না মিক্বদা-রুহূ খামসীনা আলফা সানাহ - ta‘ruju l-malā’ikatu war-rūḥu ilayhi fī yawmin kāna miqdāruhū khamsīna alfa sanah)।",
    en: "The angels and the Spirit ascend unto Him across dimensional vectors in a Day the relativistic measure whereof is fifty thousand earth years (khamsīna alfa sanah).",
    lexicon: "تَعْرُجُ: multi-dimensional non-linear ascension; خَمْسِينَ أَلْفَ سَنَةٍ: relativistic time dilation spanning fifty thousand years of terrestrial time within a single divine/celestial frame.",
    core_bn: "ফেরেশতা ও রূহ তাঁর দিকে ঊর্ধ্বগমন করে এমন এক দিনে যার পরিমাণ পঞ্চাশ হাজার বছর।",
    core_en: "The angels and the Spirit will ascend to Him during a Day the extent of which is fifty thousand years."
  },
  5: {
    bn: "অতএব তুমি পরম ধৈর্য ও সুন্দর সৌজন্যপূর্ণ অবিচলতা অবলম্বন করো (ফাসবির সাবরান জামীলা- - fa-ṣbir ṣabran jamīlā)।",
    en: "So endure with dignified, beautiful patience devoid of despair or complaint (fa-ṣbir ṣabran jamīlā).",
    lexicon: "صَبْرًا جَمِيلًا: serene emotional resilience anchored in unwavering ontological certitude.",
    core_bn: "অতএব আপনি সুন্দর ধৈর্য ধারণ করুন।",
    core_en: "So be patient with gracious patience."
  },
  6: {
    bn: "নিশ্চয়ই তারা সেই দিবসকে সুদূর ও অসম্ভব মনে করে (ইন্নাহুম ইয়ারাওনাহূ বা‘ঈদা- - innahum yarawnahū ba‘īdā),",
    en: "Indeed, they perceive it as far-fetched, distant, and impossible (yarawnahū ba‘īdā),",
    lexicon: "بَعِيدًا: cognitively remote due to myopic empirical horizons.",
    core_bn: "তারা একে সুদূর মনে করে,",
    core_en: "Indeed, they see it as distant,"
  },
  7: {
    bn: "অথচ আমরা তা প্রত্যক্ষ করছি অতীব সন্নিকটে (ওয়া নারা-হু ক্বারীবান - wa-narāhu qarībā)।",
    en: "While We perceive it as immediately imminent and inevitable (wa-narāhu qarībā).",
    lexicon: "قَرِيبًا: structurally imminent in the overarching cosmic timeline.",
    core_bn: "আর আমি তা দেখছি অতি নিকটে।",
    core_en: "But We see it as near."
  },
  8: {
    bn: "যেদিন আকাশমণ্ডল হয়ে পড়বে গলিত ধাতব তামা ও তেলের তলানির মতো (ইয়াওমা তাকূনূস-সামা-উ কালমুহল - yawma takūnu s-samā’u kal-muhl),",
    en: "On the Day when the celestial canopy will become like molten copper, brass, and liquefied dross (kal-muhl),",
    lexicon: "كَالْمُهْلِ: liquid molten metal boiling under catastrophic plasma energy.",
    core_bn: "সেদিন আকাশ হবে গলিত ধাতুর মতো,",
    core_en: "The Day that the sky will be like murky oil,"
  },
  9: {
    bn: "এবং পাহাড়-পর্বতসমূহ হয়ে যাবে ধুনিত ও বিক্ষিপ্ত রঙিন পশমের মতো (ওয়া তাকূনুল জিবা-লু কাল‘ইহন - wa-takūnu l-jibālu kal-‘ihn),",
    en: "And the tectonic mountains will become like disintegrated, weightless flakes of carded wool (kal-‘ihn),",
    lexicon: "كَالْعِهْنِ: disintegrated rock mass stripped of cohesion and floating like pulverized wool.",
    core_bn: "এবং পর্বতগুলো হবে ধুনিত পশমের মতো,",
    core_en: "And the mountains will be like wool,"
  },
  10: {
    bn: "আর কোনো অন্তরঙ্গ বন্ধু কোনো বন্ধুর খোঁজখবর বা জিজ্ঞাসাবাদ করবে না (ওয়া লা- ইয়াস'আলু হামীমুন হামীমা- - wa-lā yas’alu ḥamīmun ḥamīmā),",
    en: "And no intimate, loyal friend will ask after another intimate friend (wa-lā yas’alu ḥamīmun ḥamīmā),",
    lexicon: "حَمِيمٌ حَمِيمًا: total breakdown of social alliances under existential terror.",
    core_bn: "বন্ধু বন্ধুর খোঁজ নেবে না,",
    core_en: "And no friend will ask anything of a friend,"
  },
  11: {
    bn: "যদিও তাদেরকে একে অপরের চোখের সামনে স্পষ্ট দেখানো হবে (ইউবাসসারূনাহুম - yubaṣṣarūnahum); অপরাধী পাপাচারী সেদিনের শাস্তির হাত থেকে বাঁচতে মুক্তিপণ হিসেবে দিতে চাইবে তার নিজের সন্তান-সন্ততিকে (ইয়ায়াদ্দুল মুজরিমু লাও ইয়াফতাদী মিন ‘আযা-বি ইয়াওমা'ইযিম বিবানীহ - yawaddu l-mujrimu law yaftadī min ‘adhābi yawma’idhim bi-banīh),",
    en: "Though they will be placed in full ocular view of one another (yubaṣṣarūnahum); the guilty criminal would willingly ransom himself from the retribution of that Day by trading his own children (bi-banīh),",
    lexicon: "يُبَصَّرُونَهُمْ: forced optical recognition of peers; يَفْتَدِي: desperate attempt to purchase systemic immunity by sacrificing loved ones.",
    core_bn: "যদিও তাদের একে অপরের সামনে দেখানো হবে; অপরাধী সেদিনের শাস্তির বিনিময়ে দিতে চাইবে তার সন্তানকে,",
    core_en: "They will be made to see each other. The criminal will wish that he could be ransomed from the punishment of that Day by his children"
  },
  12: {
    bn: "এবং তার সহধর্মিণী ও তার সহোদর ভাইকে (ওয়া সা-হিবাতিহী ওয়া আখীহ - wa-ṣāḥibatihī wa-akhīh),",
    en: "And his spouse and his own brother (wa-ṣāḥibatihī wa-akhīh),",
    lexicon: "صَاحِبَتِهِ وَأَخِيهِ: forsaking the closest biological and emotional bonds.",
    core_bn: "তার স্ত্রী ও তার ভাইকে,",
    core_en: "And his wife and his brother"
  },
  13: {
    bn: "এবং তার আশ্রয়দাতা নিকটাত্মীয় বংশ ও গোষ্ঠীকে (ওয়া ফাসীলাতিহিল্লাতী তু'বীহ - wa-faṣīlatihi llatī tu’wīh),",
    en: "And his protective kinship clan and sheltering tribe (wa-faṣīlatihi llatī tu’wīh),",
    lexicon: "فَصِيلَتِهِ: the foundational socio-tribal refuge guaranteeing physical security.",
    core_bn: "এবং তার আশ্রয়দানকারী গোষ্ঠীকে,",
    core_en: "And his nearest kindred who shelter him"
  },
  14: {
    bn: "এবং সমগ্র পৃথিবীর সমস্ত মানবজাতিকে—যদি তা তাকে কোনোভাবে উদ্ধার করতে পারত (ওয়া মান ফিল আরদ্বি জামী‘আন ছুম্মা ইউনজীহ - wa-man fī l-arḍi jamī‘an thumma yunjīh)! ",
    en: "And absolutely everyone upon the earth combined, if only it could rescue him (thumma yunjīh)!",
    lexicon: "مَن فِي الْأَرْضِ جَمِيعًا: willing to annihilate all humanity to secure individual exemption.",
    core_bn: "এবং দুনিয়ার সবাইকে, যদি তা তাকে রক্ষা করতে পারত!",
    core_en: "And all who are on earth entirely - then it would save him."
  },
  15: {
    bn: "কখনোই নয়! নিশ্চয়ই তা লেলিহান অগ্নিশিখা (কাল্লা- ইন্নাহা- লাযা- - kallā innahā laẓā),",
    en: "By no means! Indeed, it is the raging, blazing Fire of Hell (innahā laẓā),",
    lexicon: "لَظَىٰ: fierce roaring thermal plasma devouring corrupt matter.",
    core_bn: "কখনোই নয়! নিশ্চয়ই তা জ্বলন্ত অগ্নিশিখা,",
    core_en: "No! Indeed, it is the Flame of Hell"
  },
  16: {
    bn: "যা গায়ের ত্বক ও খুলির চামড়াকে উপড়ে ছিনিয়ে নিয়ে ভস্ম করবে (নায্যা-‘অাতাল লিশ-শাওয়া- - nazzā‘atal lish-shawā),",
    en: "Eagerly stripping and tearing away the outer epidermal layers and scalp (nazzā‘atal lish-shawā),",
    lexicon: "نَزَّاعَةً لِّلشَّوَىٰ: severe dermal ablation and instantaneous peeling of somatic tissue under extreme heat.",
    core_bn: "যা গায়ের চামড়া খসিয়ে দেবে,",
    core_en: "A remover of exteriors."
  },
  17: {
    bn: "যা নিজের দিকে আহ্বান করবে সেই ব্যক্তিকে যে সত্য থেকে পশ্চাদপসরণ করেছিল এবং মুখ ফিরিয়ে নিয়েছিল (তাদ‘ঊ মান আদবারা ওয়া তাওয়াল্লা- - tad‘ū man adbara wa-tawallā),",
    en: "Summoning magnetically whoever retreated from truth and turned away in obstinate denial (tad‘ū man adbara wa-tawallā),",
    lexicon: "تَدْعُو: gravitational and retributive attraction drawing the denier.",
    core_bn: "যা ডাকবে তাকে যে পৃষ্ঠপ্রদর্শন করেছিল ও মুখ ফিরিয়ে নিয়েছিল,",
    core_en: "Inviting him who turned his back and fled,"
  },
  18: {
    bn: "এবং যে ধন-সম্পদ পুঞ্জীভূত করেছিল অতঃপর তা সিন্দুকে আগলে রেখেছিল (ওয়া জামা‘আ ফা-আও‘আ- - wa-jama‘a fa-aw‘ā)।",
    en: "And who hoarded wealth selfishly and locked it away from societal benefit (wa-jama‘a fa-aw‘ā).",
    lexicon: "جَمَعَ فَأَوْعَىٰ: compulsive hoarding and capital stagnation depriving vulnerable communities.",
    core_bn: "এবং ধন-সম্পদ জমা করে আগলে রেখেছিল।",
    core_en: "And collected wealth and hoarded."
  },
  19: {
    bn: "নিশ্চয়ই মানুষকে সৃষ্টি করা হয়েছে স্বভাবগতভাবে অধৈর্য, চঞ্চল ও অতিমাত্রায় সংবেদনশীল করে (ইন্নাল ইনসা-না খুলিক্বা হালূ‘আ- - inna l-insāna khuliqa halū‘ā);",
    en: "Indeed, the human being was created inherently impatient, volatile, and prone to extreme emotional fluctuation (khuliqa halū‘ā);",
    lexicon: "هَلُوعًا: psychological instability oscillating wildly between despair and greedy arrogance.",
    core_bn: "মানুষকে সৃষ্টি করা হয়েছে চঞ্চলমতি ও অধৈর্য স্বভাবের করে;",
    core_en: "Indeed, mankind was created anxious:"
  },
  20: {
    bn: "যখন তাকে কোনো বিপদ বা অনিষ্ট স্পর্শ করে, তখন সে চরম আতঙ্কগ্রস্ত ও হতাশ হয়ে পড়ে (ইযা- মাসসাহুশ-শাররু জাযূ‘আ- - idhā massahu sh-sharru jazū‘ā),",
    en: "When adversity or difficulty touches him, he becomes utterly despondent and panicked (jazū‘ā),",
    lexicon: "جَزُوعًا: extreme acute anxiety, lack of coping resilience.",
    core_bn: "বিপদ স্পর্শ করলে সে আতঙ্কগ্রস্ত হয়ে পড়ে,",
    core_en: "When evil touches him, impatient,"
  },
  21: {
    bn: "আর যখন কল্যাণ ও প্রাচুর্য তাকে স্পর্শ করে, তখন সে অতিমাত্রায় কৃপণ ও পরশ্রীকাতর হয়ে ওঠে (ওয়া ইযা- মাসসাহুল খাইরু মানূ‘আ- - wa-idhā massahu l-khayru manū‘ā);",
    en: "And when prosperity and abundance touch him, he becomes miserly and withholding from others (manū‘ā);",
    lexicon: "مَنُوعًا: structural refusal to share resources, driven by scarcity mindset.",
    core_bn: "এবং কল্যাণ স্পর্শ করলে সে কৃপণ হয়ে যায়;",
    core_en: "And when good touches him, withholding [of it],"
  },
  22: {
    bn: "তবে তারা নয় যারা আন্তরিকভাবে সালাত প্রতিষ্ঠাকারী (ইল্লাল মুসাল্লীন - illā l-muṣallīn),",
    en: "Except those dedicated to establishing prayer and divine connection (illā l-muṣallīn),",
    lexicon: "الْمُصَلِّينَ: conscious individuals maintaining daily spiritual coherence and equilibrium.",
    core_bn: "তবে নামাযিরা এর ব্যতিক্রম,",
    core_en: "Except the observers of prayer -"
  },
  23: {
    bn: "যারা তাদের সালাতে সর্বদা একনিষ্ঠ ও অবিচল থাকে (আল্লাযীনা হুম ‘অালা- সালা-তিহিম দা-ইমূন - alladhīna hum ‘alā ṣalātihim dā’imūn),",
    en: "Those who are steadfast and perpetual in their prayers and spiritual discipline (dā’imūn),",
    lexicon: "دَائِمُونَ: neuro-spiritual consistency and lifelong regular practice.",
    core_bn: "যারা তাদের সালাতে সদানিষ্ঠাবান,",
    core_en: "Those who are to their prayer constantly dutiful"
  },
  24: {
    bn: "এবং যাদের ধন-সম্পদে রয়েছে এক সুনির্দিষ্ট ও স্বীকৃত অধিকার (ওয়াল্লাযীনা ফী- আমওয়া-লিহিম হাক্বক্বুম মা‘লূম - walladhīna fī amwālihim ḥaqqum ma‘lūm),",
    en: "And in whose wealth there is a recognized, institutionalized right (ḥaqqum ma‘lūm),",
    lexicon: "حَقٌّ مَّعْلُومٌ: mandatory systemic economic allocation through Zakat and welfare.",
    core_bn: "এবং যাদের ধন-সম্পদে নির্ধারিত অধিকার রয়েছে,",
    core_en: "And those within whose wealth is a known right"
  },
  25: {
    bn: "যাঞ্চাকারী প্রার্থনাকারী এবং বঞ্চিত নিঃস্বদের জন্য (লিস-সা-য়িলি ওয়াল মাহরূম - lis-sā’ili wal-maḥrūm);",
    en: "For the asking petitioner and the deprived who does not ask (lis-sā’ili wal-maḥrūm);",
    lexicon: "السَّائِلِ وَالْمَحْرُومِ: addressing both visible vocal poverty and silent invisible systemic poverty.",
    core_bn: "প্রার্থী এবং বঞ্চিতদের জন্য;",
    core_en: "For the petitioner and the deprived -"
  },
  26: {
    bn: "এবং যারা শেষ বিচার দিবসকে দৃঢ়ভাবে সত্যায়ন করে (ওয়াল্লাযীনা ইউসাদ্দিক্বূনা বি-ইয়াওমিদ-দীন - walladhīna yuṣaddiqūna bi-yawmi d-dīn),",
    en: "And who validate and authenticate the reality of the Day of Judgment through ethical action (bi-yawmi d-dīn),",
    lexicon: "يُصَدِّقُونَ بِيَوْمِ الدِّينِ: active verification of cosmic accountability through deeds.",
    core_bn: "এবং যারা প্রতিফল দিবসকে সত্য বলে বিশ্বাস করে,",
    core_en: "And those who accept the truth of the Day of Recompense"
  },
  27: {
    bn: "এবং যারা তাদের প্রতিপালকের শাস্তির ব্যাপারে সতর্ক ও ভীতসন্ত্রস্ত থাকে (ওয়াল্লাযীনা হুম মিন ‘আযা-বি রাব্বিহিম মুশফিক্বূন - walladhīna hum min ‘adhābi rabbihim mushfiqūn),",
    en: "And who are reverently apprehensive of the retribution of their Sustainer (mushfiqūn),",
    lexicon: "مُشْفِقُونَ: living with vigilant moral caution rather than reckless presumption.",
    core_bn: "এবং যারা তাদের রবের শাস্তির ব্যাপারে সতর্ক,",
    core_en: "And those who are fearful of the punishment of their Lord -"
  },
  28: {
    bn: "নিশ্চয়ই তাদের প্রতিপালকের শাস্তি এমন নয় যা থেকে কেউ নিজেকে সম্পূর্ণ ঝুঁকিমুক্ত মনে করতে পারে (ইন্না ‘আযা-বা রাব্বিহিম গাইরু মা'মূন - inna ‘adhāba rabbihim ghayru ma’mūn);",
    en: "Indeed, the retribution of their Sustainer is something none can feel complacently secure from (ghayru ma’mūn);",
    lexicon: "غَيْرُ مَأْمُونٍ: preventing spiritual entitlement and arrogance.",
    core_bn: "নিশ্চয়ই তাদের রবের শাস্তি এমন যা থেকে নিরাপদ থাকা যায় না;",
    core_en: "Indeed, the punishment of their Lord is not that from which one is safe -"
  },
  29: {
    bn: "এবং যারা তাদের যৌনাঙ্গ ও চরিত্রকে সুরক্ষিত রাখে (ওয়াল্লাযীনা হুম লিফুরূজিহিম হা-ফিযূন - walladhīna hum li-furūjihim ḥāfiẓūn),",
    en: "And who conscientiously guard their private parts and sexual chastity (ḥāfiẓūn),",
    lexicon: "حَافِظُونَ: rigorous maintenance of biological, emotional, and social chastity.",
    core_bn: "এবং যারা তাদের লজ্জাস্থানের হেফাজত করে,",
    core_en: "And those who guard their private parts"
  },
  30: {
    bn: "তাদের বৈধ সহধর্মিণী অথবা তাদের অধীনস্থ অধিকারভুক্ত ছাড়া, কেননা এতে তারা তিরস্কৃত হবে না (ইল্লা- ‘অালা- আযওয়া-জিহিম আও মা- মালাকাত আইমা-নুহুম ফা-ইন্নাহুম গাইরু মালূমীন - illā ‘alā azwājihim aw mā malakat aymānuhum fa-innahum ghayru malūmīn);",
    en: "Except with their lawful spouses or those whom their rightful agreements possess, for then they are free from blame (ghayru malūmīn);",
    lexicon: "غَيْرُ مَلُومِينَ: lawful moral fulfillment within sanctioned ethical structures.",
    core_bn: "তাদের স্ত্রী অথবা অধিকারভুক্ত ছাড়া, এতে তারা নিন্দিত হবে না;",
    core_en: "Except from their wives or those their right hands possess, for indeed, they are not to be blamed -"
  },
  31: {
    bn: "অতএব যে ব্যক্তি এর বাইরে অন্য কোনো উপায় অন্বেষণ করবে, তারাই হবে সুস্পষ্ট সীমালঙ্ঘনকারী (ফামানিাবতাগা- ওয়ারা-আ যা-লিকা ফা-উলা-ইকা হুমুল ‘অা-দূন - famani btaghā warā’a dhālika fa-ulā’ika humu l-‘ādūn);",
    en: "But whoever seeks beyond that perimeter—it is they who are the transgressors (humu l-‘ādūn);",
    lexicon: "الْعَادُونَ: crossing clear systemic biological and legal boundaries.",
    core_bn: "কিন্তু এর বাইরে যে কিছু খুঁজবে তারাই সীমালঙ্ঘনকারী;",
    core_en: "But whoever seeks beyond that, then they are the transgressors -"
  },
  32: {
    bn: "এবং যারা তাদের আমানত ও প্রতিশ্রুতির যথাযথ সংরক্ষণকারী (ওয়াল্লাযীনা হুম লি-অামা-না-তিহিম ওয়া ‘আহদিহিম রা-‘ঊন - walladhīna hum li-amānātihim wa-‘ahdihim rā‘ūn),",
    en: "And who are rigorously faithful to their societal trusts and their covenants (rā‘ūn),",
    lexicon: "رَاعُونَ: active stewardship protecting relational, social, and contractual integrity.",
    core_bn: "এবং যারা তাদের আমানত ও অঙ্গীকার রক্ষা করে,",
    core_en: "And those who are to their trusts and their promises attentive"
  },
  33: {
    bn: "এবং যারা তাদের সাক্ষ্যদানে সত্যের ওপর অটল ও সুপ্রতিষ্ঠিত (ওয়াল্লাযীনা হুম বিশাহা-দা-তিহিম ক্বা-ইমূন - walladhīna hum bi-shahādātihim qā’imūn),",
    en: "And who stand resolute and unwavering in their testimonies of truth (bi-shahādātihim qā’imūn),",
    lexicon: "بِشَهَادَاتِهِمْ قَائِمُونَ: upholding objective truth and judicial integrity without distortion.",
    core_bn: "এবং যারা সাক্ষ্যদানে অবিচল থাকে,",
    core_en: "And those who are in their testimonies upright"
  },
  34: {
    bn: "এবং যারা তাদের সালাতের সার্বিক সুরক্ষায় অতীব যত্নবান (ওয়াল্লাযীনা হুম ‘অালা- সালা-তিহিম ইউহা-ফিযূন - walladhīna hum ‘alā ṣalātihim yuḥāfiẓūn);",
    en: "And who meticulously safeguard their prayers in timing, focus, and holistic excellence (yuḥāfiẓūn);",
    lexicon: "يُحَافِظُونَ: perpetual safeguarding of the core axis connecting creature to Creator.",
    core_bn: "এবং যারা তাদের সালাতে যত্নবান;",
    core_en: "And those who carefully maintain their prayer:"
  },
  35: {
    bn: "তারাই জান্নাতের উদ্যানে পরম মর্যাদায় অধিষ্ঠিত হবে (উলা-ইকা ফী জান্না-তিম মুকরামূন - ulā’ika fī jannātim mukramūn)।",
    en: "It is they who will abide in gardens of paradise, honored with highest dignity (mī jannātim mukramūn).",
    lexicon: "مُّكْرَمُونَ: rewarded with transcendent honor and supreme cosmic elevation.",
    core_bn: "তারাই জান্নাতে সম্মানিত হবে।",
    core_en: "They will be in gardens, honored."
  },
  36: {
    bn: "তবে সত্য অস্বীকারকারী কাফিরদের কী হয়েছে যে তারা তোমার দিকে উদগ্রীব হয়ে ছুটে আসছে (ফামা-লিল্লাযীনা কাফারূ ক্বিবালাকা মুহত্বি‘ঈন - famā lilladhīna kafarū qibalaka muhṭi‘īn),",
    en: "So what is the matter with those who disbelieve, that they rush headlong toward you with outstretched necks (muhṭi‘īn),",
    lexicon: "مُهْطِعِينَ: surging forward in agitated curiosity or mocking anticipation.",
    core_bn: "কাফিরদের কী হলো যে তারা আপনার দিকে ছুটে আসছে,",
    core_en: "So what is [the matter] with those who disbelieve, hastening before you,"
  },
  37: {
    bn: "ডান ও বাম দিক থেকে দলে দলে বিভক্ত হয়ে ( ‘আনিল ইয়ামীনি ওয়া ‘অানিশ-শিমা-লি ‘ইযীন - ‘ani l-yamīni wa-‘ani sh-shimāli ‘izīn)?",
    en: "From the right and from the left in disparate gathering factions (‘izīn)?",
    lexicon: "عِزِينَ: fragmented partisan clusters uniting only in mockery.",
    core_bn: "ডান ও বাম দিক থেকে দলে দলে?",
    core_en: "From the right and from the left, in separate groups?"
  },
  38: {
    bn: "তাদের প্রত্যেকেই কি লোভ ও আশা পোষণ করে যে তাকে নিয়ামতপূর্ণ জান্নাতে প্রবেশ করানো হবে (আইয়াত্বমা‘উ কুল্লুমরি'ইম মিনহুম আইঁ ইয়ুদখালা জান্নাতা না‘ঈম - a-yaṭma‘u kullu mri’im minhum ay yudkhala jannata na‘īm)?",
    en: "Does every single one of them aspire and greedily hope that he will be admitted into a garden of bliss without faith and deeds (ay yudkhala jannata na‘īm)?",
    lexicon: "أَيَطْمَعُ: baseless entitlement expecting divine paradise without moral alignment.",
    core_bn: "তাদের প্রত্যেকে কি আশা করে যে তাকে নিয়ামতের জান্নাতে দাখিল করা হবে?",
    core_en: "Does every person among them hope to enter a garden of pleasure?"
  },
  39: {
    bn: "কখনোই নয়! নিশ্চয়ই আমরা তাদেরকে সৃষ্টি করেছি এমন বস্তু থেকে যা তারা খুব ভালোভাবেই জানে (কাল্লা- ইন্না- খালাক্বনা-হুম মিম্মা- ইয়া‘লামূন - kallā innā khalaqnāhum mimmā ya‘lamūn)।",
    en: "By no means! Indeed, We created them from that humble fluid which they know well (mimmā ya‘lamūn).",
    lexicon: "مِمَّا يَعْلَمُونَ: embryonic origin from humble seminal fluid, reminding them of biological frailty and divine dependence.",
    core_bn: "কখনোই নয়! আমি তাদের সৃষ্টি করেছি এমন বস্তু থেকে যা তারা জানে।",
    core_en: "No! Indeed, We have created them from that which they know."
  },
  40: {
    bn: "অতএব আমি শপথ করছি সকল উদয়স্থল ও অস্তাচলসমূহের প্রতিপালকের—নিশ্চয়ই আমরা পূর্ণরূপে ক্ষমতাবান (ফালা- উক্বসিমু বিরাব্বিল মাশা-রিক্বি ওয়াল মাগা-রিবি ইন্না- লাক্বা-দিরূন - falā uqsimu bi-rabbi l-mashāriqi wal-maghāribi innā la-qādirūn),",
    en: "So nay! I swear by the Sustainer of all points of eastern sunrises and western sunsets across cosmic axes (bi-rabbi l-mashāriqi wal-maghārib)—that We are fully capable (la-qādirūn),",
    lexicon: "الْمَشَارِقِ وَالْمَغَارِبِ: the multiple orbital sunrises and sunsets resulting from planetary rotation and axial tilt; لَقَادِرُونَ: supreme capacity to reconfigure matter.",
    core_bn: "আমি শপথ করছি পূর্ব ও পশ্চিমের রবের—আমি অবশ্যই সক্ষম,",
    core_en: "So I swear by the Lord of [all] risings and settings that indeed We are able"
  },
  41: {
    bn: "তাদের পরিবর্তে তাদের চেয়ে উৎকৃষ্ট ও উত্তম জাতির প্রতিস্থাপন করতে ( ‘অালা- আন নুবাত্তিলা খাইরাম মিনহুম - ‘alā an nubaddila khayram minhum); আর আমরা কোনোভাবেই পরাভূত বা অপারগ নই (ওয়া মা- নাহনু বিমাসবূক্বীন - wa-mā naḥnu bi-masbūqīn)।",
    en: "To substitute for them a society far superior and better than they (khayram minhum); and We can never be outstripped or thwarted (bi-masbūqīn).",
    lexicon: "نُبَدِّلَ خَيْرًا مِّنْهُمْ: civilizational replacement when corruption exceeds thresholds; بِمَسْبُوقِينَ: impossible to outrun or defeat divine deterministic will.",
    core_bn: "তাদের চেয়ে উত্তম জাতি পরিবর্তন করতে; এবং আমি অপারগ নই।",
    core_en: "To replace them with better than them; and We are not to be outrun."
  },
  42: {
    bn: "অতএব তুমি তাদের ছেড়ে দাও, তারা মত্ত থাকুক তাদের অসার বিতর্ক ও খেল-তামাশায় (ফাযারহুম ইয়াখূদূ ওয়া ইয়াল‘আবূ - fadharhum yakhūḍū wa-yal‘abū), যতক্ষণ না তারা সেই দিবসের মুখোমুখি হয় যার প্রতিশ্রুতি তাদের দেওয়া হচ্ছে (হাত্তা- ইউলা-ক্বূ ইয়াওমাহুমুল্লাযী ইউ‘অাদূন - ḥattā yulāqū yawmahumu lladhī yū‘adūn)।",
    en: "So leave them to indulge in their vain disputation and frivolous amusements (yakhūḍū wa-yal‘abū) until they encounter their appointed Day which they are promised (yū‘adūn).",
    lexicon: "يَخُوضُوا وَيَلْعَبُوا: ephemeral distractions shielding conscious minds from ultimate reckoning.",
    core_bn: "তাদের ছেড়ে দিন, তারা মেতে থাকুক খেল-তামাশায় যতক্ষণ না সেই দিবসের মুখোমুখি হয় যার প্রতিশ্রুতি দেওয়া হয়েছে।",
    core_en: "So leave them to converse vainly and amuse themselves until they meet their Day which they are promised -"
  },
  43: {
    bn: "যেদিন তারা কবর থেকে দ্রুতবেগে বেরিয়ে আসবে (ইয়াওমা ইয়াকরুজূনা মিনাল আজদা-ছি সিরা-‘আন - yawma yakhrujūna mina l-ajdāthi sirā‘ā), যেন তারা কোনো সুনির্দিষ্ট লক্ষ্যস্থলের দিকে দৌড়াচ্ছে (কা-আন্নাহুম ইলা- নুসুবিয়ঁ ইউফিদূন - ka-annahum ilā nuṣubiy yūfiḍūn);",
    en: "The Day they will surge forth from their graves with rapid urgency (sirā‘ā), as if they were racing toward an appointed beacon or assembly point (ka-annahum ilā nuṣubiy yūfiḍūn);",
    lexicon: "مِنَ الْأَجْدَاثِ سِرَاعًا: rapid biological resurrection from geophysical sepulchers; يُوفِضُونَ: rushing in coordinated trajectory under inexorable cosmic summons.",
    core_bn: "সেদিন তারা কবর থেকে দ্রুত বের হয়ে আসবে যেন কোনো নির্দিষ্ট লক্ষ্যের দিকে ছুটছে;",
    core_en: "The Day they will emerge from the graves rapidly as if they were, toward an erected idol, hastening."
  },
  44: {
    bn: "তাদের দৃষ্টি হবে অপরাধবোধে অবনমিত, চরম অপমান ও লাঞ্ছনা তাদের ঢেকে ফেলবে (খা-শি‘আতান আবসা-রুহুম তারহাক্বুহুম যিল্লাহ - khāshi‘atan abṣāruhum tarhaquhum dhillah); এটিই সেই দিন যার অঙ্গীকার তাদের দেওয়া হচ্ছিল (যা-লিকাল ইয়াওমুল্লাযী কা-নূ ইউ‘অাদূন - dhālika l-yawmu lladhī kānū yū‘adūn)।",
    en: "Their eyes downcast in horror, humiliation and disgrace enveloping them (tarhaquhum dhillah); that is the definitive Day which they were persistently promised (dhālika l-yawmu lladhī kānū yū‘adūn).",
    lexicon: "خَاشِعَةً أَبْصَارُهُمْ تَرْهَقُهُمْ ذِلَّةٌ: the irreversible psychological and somatic manifestation of ultimate defeat; ذَٰلِكَ الْيَوْمُ: the actualization of cosmic truth.",
    core_bn: "তাদের দৃষ্টি অবনত থাকবে, লাঞ্ছনা তাদের ঘিরে ফেলবে; এটিই সেই দিন যার প্রতিশ্রুতি তাদের দেওয়া হচ্ছিল।",
    core_en: "Their eyes humbled, humiliation will cover them. That is the Day which they had been promised."
  }
};

updateSurah(70, s70);

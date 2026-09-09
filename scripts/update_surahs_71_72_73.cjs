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
// Surah 71: Nuh (28 ayahs)
// ==========================================
const s71 = {
  1: {
    bn: "নিশ্চয়ই আমরা নূহকে তার সম্প্রদায়ের নিকট প্রেরণ করেছিলাম এই নির্দেশসহ (ইন্না- আরসালনা- নূহান ইলা- ক্বাওমিহী - innā arsalnā nūḥan ilā qawmih) যে, ‘তুমি তোমার সম্প্রদায়কে সতর্ক করো তাদের ওপর এক যন্ত্রণাদায়ক শাস্তি নেমে আসার পূর্বেই’ (আন আনযির ক্বাওমাকা মিন ক্বাবলি আইঁ ইয়া'তিয়াহুম ‘আযা-বুন আলীম - an andhir qawmaka min qabli ay ya’tiyahum ‘adhābun alīm)।",
    en: "Indeed, We sent Noah unto his people, commanding: 'Warn your people before an agonizing retribution strikes them' (an andhir qawmaka min qabli ay ya’tiyahum ‘adhābun alīm).",
    lexicon: "أَرْسَلْنَا نُوحًا: prophetic commission for civilizational awakening; عَذَابٌ أَلِيمٌ: painful consequence of moral and environmental transgressions.",
    core_bn: "আমি নূহকে তার কওমের নিকট পাঠিয়েছিলাম এই বলে যে, তাদের কাছে যন্ত্রণাদায়ক শাস্তি আসার আগেই সতর্ক করো।",
    core_en: "Indeed, We sent Noah to his people, [saying], 'Warn your people before there comes to them a painful punishment.'"
  },
  2: {
    bn: "সে বলল, ‘হে আমার সম্প্রদায়, নিশ্চয়ই আমি তোমাদের জন্য এক সুস্পষ্ট ও প্রকাশ্য সতর্ককারী (ক্বা-লা ইয়া- ক্বাওমি ইন্নী লাকুম নাযীরুম মুবীন - qāla yā-qawmi innī lakum nadhīrum mubīn),",
    en: "He said: 'O my people, indeed I am an explicit, clear warner unto you' (innī lakum nadhīrum mubīn),",
    lexicon: "نَذِيرٌ مُّبِينٌ: unequivocal communicator of objective existential consequences.",
    core_bn: "সে বলল, ‘হে আমার কওম, আমি তোমাদের জন্য এক স্পষ্ট সতর্ককারী;",
    core_en: "He said, 'O my people, indeed I am to you a clear warner,'"
  },
  3: {
    bn: "‘যাতে তোমরা কেবল আল্লাহরই দাসত্ব ও আনুগত্য করো (আনি‘বুদুল্লা-হা - ani ‘budullāh), তাঁকে ভয় করে চলো (ওয়াত্তাক্বূহু - wat-taqūh) এবং আমার নির্দেশ মেনে চলো (ওয়া আতী‘ঊন - wa-aṭī‘ūn);",
    en: "'That you serve and worship Allah alone, maintain reverent consciousness of Him, and obey my prophetic guidance' (ani ‘budullāha wat-taqūhu wa-aṭī‘ūn);",
    lexicon: "اعْبُدُوا اللَّهَ: align your total behavior with the laws of the Sovereign Creator.",
    core_bn: "‘তোমরা আল্লাহর ইবাদত করো, তাঁকে ভয় করো এবং আমার আনুগত্য করো;",
    core_en: "'[Saying], Worship Allah, fear Him and obey me.'"
  },
  4: {
    bn: "‘তাহলে তিনি তোমাদের পাপসমূহ ক্ষমা করে দেবেন (ইয়াগফির লাকুম মিন যুনূবিকুম - yaghfir lakum min dhunūbikum) এবং তোমাদেরকে এক নির্ধারিত মেয়াদ পর্যন্ত অবকাশ দেবেন (ওয়া ইউআখ্খিরকুম ইলা- আজালিম মুসাম্মা- - wa-yu’akhkhirkum ilā ajalim musammā); নিশ্চয়ই আল্লাহর নির্ধারিত সময়কাল যখন উপস্থিত হয়, তখন তা কোনোভাবেই বিলম্বিত হয় না (ইন্না আজালাল্লা-হি ইযা- জা-আ লা- ইউআখ্খার - inna ajalallāhi idhā jā’a lā yu’akhkhar), যদি তোমরা তা জানতে ও উপলব্ধি করতে’ (লাও কুনতুম তা‘লামূন - law kuntum ta‘lamūn)।",
    en: "'He will forgive you of your sins and defer your term until an appointed time (ilā ajalim musammā); indeed, when the decreed deadline of Allah arrives, it cannot be postponed, if only you knew' (law kuntum ta‘lamūn).",
    lexicon: "أَجَلٍ مُّسَمًّى: the deterministic lifespan and civilizational timeline; لَا يُؤَخَّرُ: irreversible cosmic deadlines.",
    core_bn: "‘তিনি তোমাদের পাপ ক্ষমা করবেন এবং এক নির্ধারিত সময় পর্যন্ত অবকাশ দেবেন; আল্লাহর নির্ধারিত সময় এলে তা পেছানো হয় না।’",
    core_en: "'Allah will forgive you of your sins and delay you for a specified term. Indeed, the time of Allah when it comes cannot be delayed.'"
  },
  5: {
    bn: "সে বলল, ‘হে আমার প্রতিপালক, নিশ্চয়ই আমি আমার সম্প্রদায়কে রাত-দিন অবিরাম আহ্বান জানিয়েছি (ক্বা-লা রাব্বি ইন্নী দা‘আওতু ক্বাওমী লাইলাঁও ওয়া নাহা-রা- - qāla rabbi innī da‘awtu qawmī laylaw wa-nahārā),",
    en: "He said: 'My Sustainer, indeed I have called my people night and day without ceasing' (laylaw wa-nahārā),",
    lexicon: "دَعَوْتُ قَوْمِي: tireless communication across all temporal cycles.",
    core_bn: "সে বলল, ‘হে আমার রব, আমি আমার কওমকে রাত-দিন ডেকেছি,",
    core_en: "He said, 'My Lord, indeed I invited my people night and day.'"
  },
  6: {
    bn: "‘কিন্তু আমার আহ্বান তাদের কেবল সত্য থেকে পলায়ন ও দূরত্বকেই বৃদ্ধি করেছে (ফালাম ইয়াযিদহুম দু‘আ-য়ী- ইল্লা- ফিরা-রা- - falam yazid’hum du‘ā’ī illā firārā);",
    en: "'Yet my call only increased them in evasion, aversion, and flight' (illā firārā);",
    lexicon: "فِرَارًا: psychological flight from cognitive dissonance and moral duty.",
    core_bn: "‘কিন্তু আমার ডাক তাদের সত্য থেকে কেবল দূরে পালানোকেই বাড়িয়ে দিয়েছে;",
    core_en: "'But my invitation increased them not except in flight.'"
  },
  7: {
    bn: "‘আর যখনই আমি তাদের আহ্বান করেছি যাতে আপনি তাদের ক্ষমা করেন (ওয়া ইন্নী কুলামা- দা‘আওতুহুম লিতাগফিরা লাহুম - wa-innī kullamā da‘awtuhum li-taghfira lahum), তখনই তারা নিজেদের কানে আঙুল ঢুকিয়ে দিয়েছে (জা‘আলূ- আসা-বি‘আহুম ফী- আ-যা-নিহিম - ja‘alū aṣābi‘ahum fī ādhānihim), নিজেদের পোশাকে নিজেদের মুখাবয়ব ঢেকে নিয়েছে (ওয়াসতাগশাও ছিয়া-বাহুম - wa-staghshaw thiyābahum), হঠকারিতায় অটল থেকেছে (ওয়া আসাররূ - wa-aṣarrū) এবং চরম অহংকারে ঔদ্ধত্য প্রকাশ করেছে’ (ওয়াসতাকবারুসতিকবা-রা- - wa-stakbarū stikbārā)।",
    en: "'And whenever I called them that You might forgive them, they thrust their fingers into their ears, covered themselves with their garments, stubbornly persisted, and magnified themselves in insolent arrogance' (wa-stakbarū stikbārā).",
    lexicon: "أَصَابِعَهُمْ فِي آذَانِهِمْ: intentional physical blockage of sensory input; اسْتَكْبَرُوا اسْتِكْبَارًا: supreme psychological barrier of vanity.",
    core_bn: "‘আমি যখনই ক্ষমা প্রার্থনার জন্য ডেকেছি, তারা কানে আঙুল দিয়েছে, পোশাকে মুখ ঢেকেছে এবং চরম অহংকার করেছে।’",
    core_en: "'And indeed, every time I invited them that You might forgive them, they put their fingers in their ears, covered themselves with their garments, persisted, and were arrogant with great arrogance.'"
  },
  8: {
    bn: "‘অতঃপর আমি তাদের প্রকাশ্যে ও উচ্চকণ্ঠে আহ্বান করেছি (ছুম্মা ইন্নী দা‘আওতুহুম জিহা-রা- - thumma innī da‘awtuhum jihārā),",
    en: "'Then indeed, I called them publicly and openly' (thumma innī da‘awtuhum jihārā),",
    lexicon: "جِهَارًا: public discourse and transparent intellectual engagement.",
    core_bn: "‘তারপর আমি তাদের প্রকাশ্যে ডেকেছি,",
    core_en: "'Then I invited them publicly.'"
  },
  9: {
    bn: "‘তারপর আমি তাদের সাথে প্রকাশ্যে ঘোষণা দিয়েছি এবং তাদের নির্জনে গোপনেও বুঝিয়েছি (ছুম্মা ইন্নী- আ‘লানতু লাহুম ওয়া আসারারতু লাহুম ইসরা-রা- - thumma innī a‘lantu lahum wa-asrartu lahum isrārā);",
    en: "'Then I proclaimed to them openly and appealed to them privately in confidential dialogue' (wa-asrartu lahum isrārā);",
    lexicon: "أَعْلَنتُ / أَسْرَرْتُ: comprehensive multi-channel pedagogy combining collective addresses with intimate counseling.",
    core_bn: "‘তারপর আমি প্রকাশ্যেও বলেছি এবং গোপনে নিভৃতেও বুঝিয়েছি;",
    core_en: "'Then I announced to them and [also] confided to them secretly.'"
  },
  10: {
    bn: "‘অতঃপর আমি বলেছি: তোমরা তোমাদের প্রতিপালকের সমীপে ক্ষমা প্রার্থনা করো (ফাক্বুলতুসতাগফিরূ রাব্বাকুম - fa-qultu staghfirū rabbakum); নিশ্চয়ই তিনি পরম ক্ষমাশীল (ইন্নাহূ কা-না গাফ্ফা-রা- - innahū kāna ghaffārā);",
    en: "'And I said: Seek forgiveness from your Sustainer; indeed, He is Ever-Forgiving' (innahū kāna ghaffārā);",
    lexicon: "اسْتَغْفِرُوا رَبَّكُمْ: ethical and cognitive realignment dissipating systemic guilt.",
    core_bn: "‘অতঃপর আমি বলেছি, তোমাদের রবের কাছে ক্ষমা চাও; নিশ্চয়ই তিনি পরম ক্ষমাশীল;",
    core_en: "'And said, Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver.'"
  },
  11: {
    bn: "‘তিনি তোমাদের ওপর আকাশ থেকে প্রচুর বারিধারা ও বৃষ্টি বর্ষণ করবেন (ইউরসিলাস-সামা-আ ‘আলাইকুম মিদরা-রা- - yursili s-samā’a ‘alaykum midrārā),",
    en: "'He will send down the rain from the sky upon you in abundant and fertile torrents' (yursili s-samā’a ‘alaykum midrārā),",
    lexicon: "مِّدْرَارًا: continuous, well-calibrated hydrological precipitation sustaining agriculture and aquifers.",
    core_bn: "‘তিনি তোমাদের ওপর আকাশ থেকে প্রচুর বৃষ্টি পাঠাবেন,",
    core_en: "'He will send [rain from] the sky upon you in continuing showers'"
  },
  12: {
    bn: "‘এবং তোমাদের ধন-সম্পদ ও সন্তান-সন্ততির মাধ্যমে সমৃদ্ধি দান করবেন (ওয়া ইউমদিদকুম বি-আমওয়া-লিঁও ওয়া বানীন - wa-yumdidkum bi-amwāliw wa-banīn), আর তোমাদের জন্য প্রস্তুত করবেন ফলবান বাগানসমূহ এবং প্রবাহিত করবেন নদ-নদী’ (ওয়া ইয়াজ‘আল লাকুম জান্না-তিঁও ওয়া ইয়াজ‘আল লাকুম আনহা-রা- - wa-yaj‘al lakum jannātiw wa-yaj‘al lakum anhārā)।",
    en: "'And supply you abundantly with wealth and children, and appoint for you luxuriant gardens and make for you flowing rivers' (wa-yaj‘al lakum anhārā).",
    lexicon: "أَمْوَالٍ وَبَنِينَ / جَنَّاتٍ وَأَنْهَارًا: integrated socio-economic prosperity and ecological abundance grounded in moral harmony.",
    core_bn: "‘এবং ধন-সম্পদ ও সন্তান দিয়ে সাহায্য করবেন এবং তোমাদের জন্য উদ্যান ও নদীমালা সৃষ্টি করবেন।’",
    core_en: "'And give you increase in wealth and children and provide for you gardens and provide for you rivers.'"
  },
  13: {
    bn: "‘তোমাদের কী হয়েছে যে তোমরা আল্লাহর মহিমা, শ্রেষ্ঠত্ব ও সার্বজনীন কর্তৃত্বকে যথার্থ সমীহ করো না (মা- লাকুম লা- তারজূনা লিল্লা-হি ওয়াক্বা-রা- - mā lakum lā tarjūna lillāhi waqārā)?",
    en: "'What is the matter with you that you do not attribute to Allah the transcendent majesty and sovereign reverence due unto Him (lā tarjūna lillāhi waqārā)?",
    lexicon: "وَقَارًا: profound ontological reverence, awe, and submission to the Absolute Sovereign.",
    core_bn: "‘তোমাদের কী হলো যে তোমরা আল্লাহর শ্রেষ্ঠত্বের পরোয়া করছ না?",
    core_en: "'What is [the matter] with you that you do not attribute to Allah [due] grandeur'"
  },
  14: {
    bn: "‘অথচ তিনি তোমাদেরকে পর্যায়ক্রমে বিভিন্ন রূপান্তর ও স্তরে স্তরে সৃষ্টি করেছেন (ওয়া ক্বাদ খালাক্বাকুম আত্বওয়া-রা- - wa-qad khalaqakum aṭwārā)!’",
    en: "'While He has created you in progressive stages, developmental phases, and intricate ontological tiers (wa-qad khalaqakum aṭwārā)!'",
    lexicon: "أَطْوَارًا: embryonic development, cellular differentiation, and evolutionary biological stages.",
    core_bn: "‘অথচ তিনিই তো তোমাদের ধাপে ধাপে ও স্তরে স্তরে সৃষ্টি করেছেন!’",
    core_en: "'While He has created you in stages?'"
  },
  15: {
    bn: "‘তোমরা কি লক্ষ্য করোনি আল্লাহ কীভাবে সুবিন্যস্ত সপ্ত আসমানকে স্তরে স্তরে একটার ওপর আরেকটা সৃষ্টি করেছেন (আলাম তারাও কাইফা খালাক্বাল্লা-হু সাব‘আ সামা-ওয়া-তিন ত্বিবা-ক্বা- - alam taraw kayfa khalaqallāhu sab‘a samāwātin ṭibāqā),",
    en: "'Do you not observe how Allah created seven heavens in layered harmony and stratified tiers (sab‘a samāwātin ṭibāqā),",
    lexicon: "طِبَاقًا: concentric, harmonic celestial layers calibrated with mathematical precision.",
    core_bn: "‘তোমরা কি দেখোনি আল্লাহ কীভাবে সাত আসমান স্তরে স্তরে সৃষ্টি করেছেন,",
    core_en: "'Do you not consider how Allah has created seven heavens in layers'"
  },
  16: {
    bn: "‘এবং সেখানে চাঁদকে করেছেন এক প্রতিফলিত আলোকোজ্জ্বল জ্যোতি (ওয়া জা‘আলাল ক্বামারা ফীহিন্না নূরা- - wa-ja‘ala l-qamara fīhinna nūrā) এবং সূর্যকে করেছেন এক প্রদীপ্ত ভাস্বর প্রদীপ’ (ওয়া জা‘আলাশ-শামসা সিরা-জা- - wa-ja‘ala sh-shamsa sirājā)?",
    en: "'And made the moon therein a reflective light (nūrā) and made the sun a radiant, thermonuclear lamp (sirājā)?'",
    lexicon: "نُورًا: passive reflective light (albedo of the lunar body); سِرَاجًا: active thermonuclear light source generating its own photons.",
    core_bn: "‘এবং সেখানে চাঁদকে বানিয়েছেন জ্যোতি ও সূর্যকে বানিয়েছেন প্রদীপ?’",
    core_en: "'And made the moon therein a reflected light and made the sun a burning lamp?'"
  },
  17: {
    bn: "‘আর আল্লাহই তোমাদেরকে ভূমি থেকে উদ্ভিদের মতো ধাপে ধাপে উদ্গত ও বিকশিত করেছেন (ওয়াল্লা-হু আমবাতাকুম মিনাল আরদ্বি নাবা-তা- - wallāhu ambatakum mina l-arḍi nabātā);",
    en: "'And Allah has caused you to sprout and grow from the organic elements of the earth like vegetation (mina l-arḍi nabātā);",
    lexicon: "أَنبَتَكُم مِّنَ الْأَرْضِ نَبَاتًا: human physical biology originating organically from soil minerals, biochemical evolution, and agricultural sustenance.",
    core_bn: "‘আল্লাহই তোমাদের মাটি থেকে উদ্ভিদের মতো উদগত করেছেন;",
    core_en: "'And Allah has caused you to grow from the earth a [progressive] growth.'"
  },
  18: {
    bn: "‘অতঃপর তিনি তোমাদের আবার সেখানেই ফিরিয়ে নেবেন (ছুম্মা ইউ‘ঈদুকুম ফীহা- - thumma yu‘īdukum fīhā) এবং সেখান থেকে তোমাদের এক নতুন পুনরুত্থানে পুনরায় বের করে আনবেন’ (ওয়া ইউখরিজুকুম ইখরা-জা- - wa-yukhrijukum ikhrājā)।",
    en: "'Then He will return you into it, and will extract you forth again in biological and conscious resurrection' (wa-yukhrijukum ikhrājā).",
    lexicon: "يُعِيدُكُمْ فِيهَا / يُخْرِجُكُمْ إِخْرَاجًا: thermodynamic recycling of elements followed by miraculous bodily reconstitution.",
    core_bn: "‘তারপর তাতে ফিরিয়ে নেবেন এবং পুনরায় তোমাদের বের করবেন।’",
    core_en: "'Then He will return you into it and extract you [another] extraction.'"
  },
  19: {
    bn: "‘আর আল্লাহই তোমাদের জন্য জমিনকে এক বিস্তৃত ও উন্মুক্ত শয্যা স্বরূপ বানিয়েছেন (ওয়াল্লা-হু জা‘আলা লাকুমুল আরদ্বা বিসা-ত্বা- - wallāhu ja‘ala lakumu l-arḍa bisāṭā),",
    en: "'And Allah has made the earth an expansive and hospitable carpet for you (bisāṭā),",
    lexicon: "بِسَاطًا: geophysically stable, expansive planetary surface enabling civilization.",
    core_bn: "‘আল্লাহই জমিনকে তোমাদের জন্য বিছানা বানিয়েছেন,",
    core_en: "'And Allah has made for you the earth an expanse'"
  },
  20: {
    bn: "‘যাতে তোমরা তার মধ্যে দিয়ে প্রশস্ত উপত্যকা ও গিরিপথে অবাধে চলাচল করতে পারো’ (লিতাসলুকূ মিনহা- সুবুলান ফিজা-জা- - li-taslukū minhā subulan fijājā)।",
    en: "'That you may traverse therein along wide ravines, vast highways, and spacious passes' (subulan fijājā).",
    lexicon: "سُبُلًا فِجَاجًا: natural topographical arteries connecting continents and geographic biomes.",
    core_bn: "‘যাতে তোমরা তার প্রশস্ত পথে বিচরণ করতে পারো।’",
    core_en: "'That you may follow therein roads of passage.'"
  },
  21: {
    bn: "নূহ বলল, ‘হে আমার প্রতিপালক, নিশ্চয়ই তারা আমার অবাধ্যতা করেছে (ক্বা-লা নূহুর রাব্বি ইন্নাহুম ‘আসাওনী - qāla nūḥur rabbi innahum ‘aṣawnī) এবং এমন ব্যক্তির অনুসরণ করেছে যার ধন-সম্পদ ও সন্তান-সন্ততি তার ক্ষতি ও বিনাশ ছাড়া আর কিছুই বৃদ্ধি করেনি (ওয়াত্তাবা‘ঊ মাল লাম ইয়াযিদহু মা-লুহূ ওয়া ওয়ালাদুহূ- ইল্লা- খাসা-রা- - wat-taba‘ū mal lam yazid’hu māluhū wa-waladuhū illā khasārā);",
    en: "Noah said: 'My Sustainer, indeed they have rebelled against me and followed those whose wealth and children have added nothing to them except ruin and entropy' (illā khasārā);",
    lexicon: "عَصَوْنِي: defiance of divine prophetic order; خَسَارًا: moral and systemic bankruptcy despite accumulating material capital.",
    core_bn: "নূহ বলল, ‘হে রব, তারা আমার অবাধ্য হয়েছে এবং এমন লোকের অনুসরণ করেছে যার ধন ও সন্তান তার ক্ষতি ছাড়া বাড়ায়নি;",
    core_en: "Noah said, 'My Lord, indeed they have disobeyed me and followed him whose wealth and children will not increase him except in loss.'"
  },
  22: {
    bn: "‘এবং তারা এক মহাপরিকল্পিত চক্রান্ত ও ষড়যন্ত্রে লিপ্ত হয়েছে (ওয়া মাকারূ মাকরান কুব্বা-রা- - wa-makarū makran kubbārā);",
    en: "'And they concocted an immense, monumental conspiracy against truth' (makran kubbārā);",
    lexicon: "مَكْرًا كُبَّارًا: entrenched systemic conspiracy constructed by corrupt power structures.",
    core_bn: "‘এবং তারা এক মহা ষড়যন্ত্র করেছে;",
    core_en: "'And they conspired an immense conspiracy.'"
  },
  23: {
    bn: "‘আর তারা বলেছে: তোমরা তোমাদের উপাস্য দেব-দেবীগুলোকে কখনোই পরিত্যাগ কোরো না (ওয়া ক্বা-লূ লা- তাযারুন্না আ-লিহাতাকুম - wa-qālū lā tadharunna ālihatakum); আর তোমরা কিছুতেই ত্যাগ কোরো না ওয়াদ্দ, সুওয়া‘, ইয়াগূছ, ইয়া‘ঊক্ব ও নাসরকে’ (ওয়া লা- তাযারুন্না ওয়াদ্দাঁও ওয়া লা- সুওয়া-‘অাঁও ওয়া লা- ইয়াগূছা ওয়া ইয়া‘ঊক্বা ওয়া নাসরা- - wa-lā tadharunna waddaw wa-lā suwā‘aw wa-lā yaghūtha wa-ya‘ūqa wa-nasrā)।",
    en: "'And they declared: Do not abandon your deities, nor abandon Wadd, nor Suwa', nor Yaghuth, and Ya'uq, and Nasr' (wa-lā tadharunna waddā...);",
    lexicon: "وَلا تَذَرُنَّ آلِهَتَكُمْ: institutionalized anthropomorphic idolatry resisting ethical monotheism.",
    core_bn: "‘এবং বলেছে, তোমাদের উপাস্যদের ছাড়বে না; ওয়াদ, সুওয়া, ইয়াগূস, ইয়াঊক ও নাসরকে কখনো ছাড়বে না;’",
    core_en: "'And said, Never leave your gods and never leave Wadd or Suwa' or Yaghuth and Ya'uq and Nasr.'"
  },
  24: {
    bn: "‘অথচ এই মিথ্যা উপাস্যগুলো বহু লোককে বিপথগামী ও বিভ্রান্ত করেছে (ওয়া ক্বাদ আদ্বাল্লূ কাছীরা- - wa-qad aḍallū kathīrā); অতএব আপনি এই অত্যাচারী পাপাচারীদের বিভ্রান্তি ও ক্ষতি ছাড়া আর কিছুই বৃদ্ধি করবেন না’ (ওয়া লা- তাযিদিয-যা-লিমীনা ইল্লা- দ্বালা-লা- - wa-lā tazidi ẓ-ẓālimīna illā ḍalālā)।",
    en: "'And they have indeed led astray countless multitudes; so grant the unjust oppressors nothing except increased delusion and ruin' (illā ḍalālā).",
    lexicon: "ضَلَالًا: leaving unrepentant tyrants to the chaotic entropic outcomes of their choices.",
    core_bn: "‘তারা বহু লোককে পথভ্রষ্ট করেছে; অতএব যালেমদের বিভ্রান্তি ছাড়া আর কিছু বাড়াবেন না।’",
    core_en: "'And already they have misled many. And, [my Lord], do not increase the wrongdoers except in error.'"
  },
  25: {
    bn: "তাদের ধারাবাহিক পাপ ও অপরাধের কারণেই তাদেরকে মহাপ্লাবনে নিমজ্জিত করা হয়েছিল (মিম্মা- খাত্বী'আ-তিহিম উগরিক্বূ - mimmā khaṭī’ātihim ughriqū), অতঃপর তাদেরকে প্রবেশ করানো হয়েছিল আগুনে (ফা-উদখিলূ না-রান - fa-udkhilū nārā); ফলে তারা আল্লাহর মোকাবেলায় নিজেদের কোনো সাহায্যকারী পায়নি (ফালাম ইয়াজিদূ লাহুম মিন দূনিল্লা-হি আনসা-রা- - falam yajidū lahum min dūnillāhi anṣārā)।",
    en: "Because of their chronic sins and systemic crimes they were drowned in the catastrophic deluge (ughriqū), then instantly admitted into fire; and they found no allies to rescue them against Allah (falam yajidū lahum min dūnillāhi anṣārā).",
    lexicon: "أُغْرِقُوا فَأُدْخِلُوا نَارًا: geophysical drowning followed immediately by metaphysical thermal reckoning.",
    core_bn: "তাদের অপরাধের কারণেই তাদের ডুবিয়ে দেওয়া হয়েছিল এবং আগুনে প্রবেশ করানো হয়েছিল; ফলে আল্লাহর বিপরীতে তারা কোনো সাহায্যকারী পায়নি।",
    core_en: "Because of their sins they were drowned and put into the Fire, and they found not for themselves besides Allah [any] helpers."
  },
  26: {
    bn: "আর নূহ প্রার্থনা করে বলল, ‘হে আমার প্রতিপালক, আপনি পৃথিবীর বুকে সত্য অস্বীকারকারী কাফিরদের একজন বাসিন্দাকেও অবশিষ্ট রাখবেন না (ওয়া ক্বা-লা নূহুর রাব্বি লা- তাযার ‘অালাল আরদ্বি মিনাল কা-ফিরীনা দাইয়্যা-রা- - wa-qāla nūḥur rabbi lā tadhar ‘ala l-arḍi mina l-kāfirīna dayyārā);",
    en: "And Noah prayed: 'My Sustainer, leave not upon the face of the earth a single inhabitant from among the unyielding truth-deniers' (mina l-kāfirīna dayyārā);",
    lexicon: "دَيَّارًا: total ecological and civilizational cleansing of irredeemably corrupt lineages.",
    core_bn: "নূহ বলল, ‘হে আমার রব, জমিনে কাফিরদের মধ্য থেকে কাউকে অবশিষ্ট রাখবেন না;",
    core_en: "And Noah said, 'My Lord, do not leave upon the earth from among the disbelievers an inhabitant.'"
  },
  27: {
    bn: "‘কারণ আপনি যদি তাদের অবশিষ্ট রাখেন, তবে তারা আপনার বান্দাদের বিভ্রান্ত করবে (ইন্নাকা ইন তাযারহুম ইউদ্বিল্লূ ‘ইবা-দাকা - innaka in tadharhum yuḍillū ‘ibādak) এবং তারা কেবল পাপাচারী ও চরম সত্য অস্বীকারকারী ছাড়া আর কোনো বংশধর জন্ম দেবে না’ (ওয়া লা- ইয়ালিদূ- ইল্লা- ফা-জিরান কাফ্ফা-রা- - wa-lā yalidū illā fājiran kaffārā)।",
    en: "'For if You leave them, they will lead Your servants astray and will generate none but insolent transgressors and chronic deniers of truth' (illā fājiran kaffārā).",
    lexicon: "فَاجِرًا كَفَّارًا: cultural, educational, and genetic replication of systemic toxicity across generations.",
    core_bn: "‘যদি আপনি তাদের ছাড়েন তবে তারা আপনার বান্দাদের পথভ্রষ্ট করবে এবং কেবল পাপাচারী ও কাফিরই জন্ম দেবে।’",
    core_en: "'Indeed, if You leave them, they will mislead Your servants and not beget except [every] wicked one and [confirmed] disbeliever.'"
  },
  28: {
    bn: "‘হে আমার প্রতিপালক, আমাকে ক্ষমা করুন (রাব্বিগফির লী - rabbi ghfir lī), আমার পিতা-মাতাকে ক্ষমা করুন (ওয়া লিওয়া-লিদাইয়্যা - wa-li-wālidayy), যে ব্যক্তি ঈমান নিয়ে আমার ঘরে প্রবেশ করে তাকে ক্ষমা করুন (ওয়া লিমান দাখালা বাইতিয়া মু'মিনান - wa-liman dakhala baytiya mu’minā), এবং সমস্ত মুমিন পুরুষ ও মুমিন নারীদের ক্ষমা করুন (ওয়া লিলমু'মিনীনা ওয়াল মু'মিনা-ত - wa-lil-mu’minīna wal-mu’mināt); আর অত্যাচারী পাপাচারীদের জন্য কেবল বিনাশ ও ধ্বংসই বৃদ্ধি করুন’ (ওয়া লা- তাযিদিয-যা-লিমীনা ইল্লা- তাবা-রা- - wa-lā tazidi ẓ-ẓālimīna illā tabārā)।",
    en: "'My Sustainer, forgive me (rabbi ghfir lī), and my parents, and whoever enters my household in faith, and all believing men and believing women; and grant the unjust oppressors nothing except total destruction and collapse' (illā tabārā).",
    lexicon: "تَبَارًا: complete civilizational entropy, dismantling corrupt oppressive dynasties.",
    core_bn: "‘হে আমার রব, আমাকে, আমার বাবা-মাকে, যে ঈমানদার হয়ে আমার ঘরে ঢোকে তাকে এবং সকল মুমিন নর-নারীকে ক্ষমা করুন; আর যালেমদের ধ্বংস ছাড়া কিছু বাড়াবেন না।’",
    core_en: "'My Lord, forgive me and my parents and whoever enters my house a believer and the believing men and believing women. And do not increase the wrongdoers except in destruction.'"
  }
};

// ==========================================
// Surah 72: Al-Jinn (28 ayahs)
// ==========================================
const s72 = {
  1: {
    bn: "বলো, ‘আমার প্রতি ওহী অবতীর্ণ করা হয়েছে যে, নিশ্চয়ই একদল জ্বিন মনোযোগ দিয়ে বাণী শ্রবণ করেছে (ক্বুল ঊহিয়া ইলাইয়্যা আন্নাহুসতামা‘আ নাফারুম মিনাল জিন্নি - qul ūḥiya ilayya annahu stama‘a nafarum mina l-jinn), অতঃপর তারা ফিরে গিয়ে বলল: আমরা এক অতি বিস্ময়কর পাঠ ও কুরআন শুনেছি (ফাক্বা-লূ- ইন্না- সামি‘না- ক্বুরআ-নান ‘আজাবা- - fa-qālū innā sami‘nā qur’ānan ‘ajabā),",
    en: "Say: 'It has been revealed unto me that a company of the Jinn listened attentively (qul ūḥiya ilayya annahu stama‘a nafarum mina l-jinn), and they proclaimed: Indeed, we have heard an astounding recitative Discourse' (qur’ānan ‘ajabā),",
    lexicon: "نَفَرٌ مِّنَ الْجِنِّ: an energetic/unseen conscious contingent investigating celestial frequencies; قُرْآنًا عَجَبًا: a magnificent discourse of unparalleled cognitive and linguistic elegance.",
    core_bn: "বলুন, আমার প্রতি ওহী পাঠানো হয়েছে যে একদল জ্বিন মনোযোগ দিয়ে শুনেছে এবং বলেছে, ‘আমরা এক বিস্ময়কর কুরআন শুনেছি,",
    core_en: "Say, [O Muhammad], 'It has been revealed to me that a group of the jinn listened and said, Indeed, we have heard an amazing Qur'an.'"
  },
  2: {
    bn: "‘যা পরম সত্য ও সঠিক পথের দিশা প্রদর্শন করে (ইয়াহদী- ইলার-রুশদি - yahdī ila r-rushd); অতএব আমরা এতে আন্তরিক বিশ্বাস স্থাপন করেছি (ফা-আ-মান্না- বিহী - fa-āmannā bih); আর আমরা কখনই আমাদের প্রতিপালকের সাথে কাউকে অংশীদার সাব্যস্ত করব না (ওয়া লান নুশরিকা বিরাব্বিনা- আহাদা- - wa-lan nushrika bi-rabbinā aḥadā);",
    en: "'Which guides toward intellectual rectitude and truth (yahdī ila r-rushd); so we have attained faith therein, and never shall we associate any partner with our Sustainer' (wa-lan nushrika bi-rabbinā aḥadā);",
    lexicon: "الرُّشْدِ: intellectual maturity, sound judgment, and moral integrity; لَن نُّشْرِكَ: absolute unyielding monotheism.",
    core_bn: "‘যা সঠিক পথের দিশা দেয়, ফলে আমরা তাতে ঈমান এনেছি এবং আমরা কখনো আমাদের রবের সাথে শরিক করব না;",
    core_en: "'It guides to the right course, and we have believed in it. And we will never associate with our Lord anyone.'"
  },
  3: {
    bn: "‘এবং নিশ্চয়ই আমাদের প্রতিপালকের মহিমা ও সার্বভৌম পরাক্রম সুউচ্চ ও সমুন্নত (ওয়া আন্নাহূ তা‘আ-লা- জাদ্দু রাব্বিনা- - wa-annahū ta‘ālā jaddu rabbinā); তিনি কোনো সঙ্গিনী গ্রহণ করেননি এবং কোনো সন্তানও গ্রহণ করেননি (মাত্তাকাযা সা-হিবাতাঁও ওয়া লা- ওয়ালাদা- - ma-ttakhadha ṣāḥibataw wa-lā waladā);",
    en: "'And Exalted is the supreme Majesty and Grandeur of our Sustainer (ta‘ālā jaddu rabbinā); He has taken neither a consort nor offspring' (ma-ttakhadha ṣāḥibataw wa-lā waladā);",
    lexicon: "جَدُّ رَبِّنَا: transcendent ontological supremacy, free from physical biological reproduction or anthropomorphic needs.",
    core_bn: "‘এবং আমাদের রবের মর্যাদা অতি উচ্চ; তিনি কোনো স্ত্রী বা সন্তান গ্রহণ করেননি;",
    core_en: "'And [it teaches] that exalted is the nobleness of our Lord; He has not taken a wife or a son'"
  },
  4: {
    bn: "‘অথচ আমাদের মধ্যকার মূর্খ ও বিবেকহীনরা আল্লাহর ব্যাপারে চরম অযৌক্তিক ও মিথ্যা অপবাদ রচনা করত (ওয়া আন্নাহূ কা-না ইয়াক্বূলু সাফীহুনা- ‘অালাল্লা-হি শাত্বাত্বা- - wa-annahū kāna yaqūlu safīhunā ‘alallāhi shaṭaṭā);",
    en: "'And that the foolish and erratic minds among us used to utter outrageous blasphemies and falsehoods concerning Allah' (yaqūlu safīhunā ‘alallāhi shaṭaṭā);",
    lexicon: "شَطَطًا: extravagant falsehoods, deviating drastically from logical reality.",
    core_bn: "‘অথচ আমাদের মধ্যে নির্বোধরা আল্লাহর প্রতি চরম মিথ্যা অপবাদ বলত;",
    core_en: "'And that our foolish one has been saying about Allah an excessive transgression.'"
  },
  5: {
    bn: "‘অথচ আমরা পূর্বে মনে করতাম যে মানুষ ও জ্বিন জাতি আল্লাহর নামে কখনই মিথ্যা কথা বলতে পারে না (ওয়া আন্না- যানান্না- আল লান তাক্বূলাল ইনসু ওয়াল জিন্নু ‘অালাল্লা-হি কাযিবা- - wa-annā ẓanannā an lan taqūla l-insu wal-jinnu ‘alallāhi kadhibā);",
    en: "'And we had assumed that neither humans nor the Jinn could ever fabricate a lie against Allah' (an lan taqūla l-insu wal-jinnu ‘alallāhi kadhibā);",
    lexicon: "ظَنَنَّا: naive epistemic assumption that conscious beings would not fabricate cosmic falsehoods.",
    core_bn: "‘অথচ আমরা ভাবতাম মানুষ ও জ্বিন কখনো আল্লাহর নামে মিথ্যা বলতে পারে না;",
    core_en: "'And we had thought that mankind and the jinn would never speak about Allah a lie.'"
  },
  6: {
    bn: "‘এবং মানুষের মধ্য থেকে কিছু লোক জ্বিনদের কিছু সত্তার আশ্রয় গ্রহণ করত (ওয়া আন্নাহূ কা-না রিজা-লুম মিনাল ইনসি ইয়া‘ঊযূনা বিরিজা-লিম মিনাল জিন্নি - wa-annahū kāna rijālum mina l-insi ya‘ūdhūna bi-rijālim mina l-jinn), ফলে তা জ্বিনদের ঔদ্ধত্য ও পথভ্রষ্টতাকেই আরও বাড়িয়ে দিয়েছিল (ফাযা-দূহুম রাহাক্বা- - fa-zādūhum rahaqā);",
    en: "'And there were men from among humanity who used to seek refuge in entities from among the Jinn (ya‘ūdhūna bi-rijālim mina l-jinn), which only increased them in compounding transgression and delusion' (fa-zādūhum rahaqā);",
    lexicon: "يَعُوذُونَ: irrational occult subservience; رَهَقًا: escalating transgression, panic, and psychological manipulation.",
    core_bn: "‘এবং মানবজাতির কিছু লোক জ্বিনদের আশ্রয় নিত, ফলে তা তাদের ঔদ্ধত্যই বাড়িয়ে দিয়েছিল;",
    core_en: "'And there were men from the human race who took refuge with men from the jinn, so they [only] increased them in burden.'"
  },
  7: {
    bn: "‘আর মানুষও ধারণা করেছিল, যেমন তোমরা ধারণা করেছিলে, যে আল্লাহ কাউকেই পুনরুত্থিত করবেন না (ওয়া আন্নাহুম যান্নূ কামা- যানানতুম আল লাইঁ ইয়াব‘আছাল্লা-হু আহাদা- - wa-annahum ẓannū kamā ẓanantum al lay yab‘athallāhu aḥadā);",
    en: "'And humans conjectured, just as you conjectured, that Allah would never resurrect anyone' (al lay yab‘athallāhu aḥadā);",
    lexicon: "لَن يَبْعَثَ اللَّهُ أَحَدًا: the shared cognitive delusion across human and energetic species denying accountability.",
    core_bn: "‘এবং মানুষ ধারণা করেছিল, যেমন তোমরাও ভেবেছিলে, যে আল্লাহ কাউকেই পুনরুত্থিত করবেন না;",
    core_en: "'And they had thought as you thought, that Allah would never send anyone [as a messenger].'"
  },
  8: {
    bn: "‘আর আমরা মহাকাশের উচ্চতর তথ্যস্তর স্পর্শ ও অনুসন্ধান করতে চেয়েছিলাম (ওয়া আন্না- লামাসনাস-সামা-আ - wa-annā lamasnā s-samā’), কিন্তু আমরা তা দেখতে পেলাম সুদৃঢ় মহাশক্তিধর প্রহরী এবং প্রজ্বলিত উল্কাপিন্ড ও প্লাজমাশিখা দ্বারা পরিপূর্ণ (ফাওয়াজাদনা-হা- মুলি'আত হারাসান শাদীদাঁও ওয়া শুহুবা- - fa-wajadnāhā muli’at ḥarasan shadīdaw wa-shuhubā);",
    en: "'And we probed the celestial heights (lamasnā s-samā’), but found it fortified with powerful guardians and piercing, incandescent photonic flares' (ḥarasan shadīdaw wa-shuhubā);",
    lexicon: "لَمَسْنَا السَّمَاءَ: probing celestial communication frequencies; حَرَسًا شَدِيدًا: formidable energetic shielding and monitoring fields; شُهُبًا: high-velocity incendiary plasma flares repelling eavesdropping.",
    core_bn: "‘আমরা আকাশের তথ্য সন্ধান করতে চেয়েছিলাম, কিন্তু দেখলাম তা কঠোর প্রহরী ও জ্বলন্ত উল্কাপিণ্ডে পরিপূর্ণ;",
    core_en: "'And we have sought [to reach] the heaven but found it filled with powerful guards and burning stars.'"
  },
  9: {
    bn: "‘অথচ আমরা পূর্বে তথ্য শ্রবণের জন্য তার বিভিন্ন পর্যবেক্ষণ ঘাঁটিতে বসতে পারতাম (ওয়া আন্না- কুন্না- নাক্ব‘উদু মিনহা- মাক্বা-‘ইদা লিসসাম‘ - wa-annā kunnā naq‘udu minhā maqā‘ida lis-sam‘); কিন্তু এখন যে কেউ শুনতে চাইবে, সে তার জন্য ওঁৎ পেতে থাকা এক বিধ্বংসী অগ্নিশিখাকেই প্রস্তুত দেখতে পাবে’ (ফামাইঁ ইয়াসতামি‘ইল আ-না ইয়াজিদ লাহূ শিহা-বার রাসাversionদা- - famay yastami‘i l-āna yajid lahū shihābar raṣadā)।",
    en: "'And we used formerly to sit in observation stations to intercept data (maqā‘ida lis-sam‘); but whoever attempts to eavesdrop now will find a tracking, blazing projectile lying in wait for him' (shihābar raṣadā).",
    lexicon: "مَقَاعِدَ لِلسَّمْعِ: cosmic vantage points for intercepting planetary and orbital data; شِهَابًا رَّصَدًا: precisely targeted ballistic energy intercepting unauthorized incursions.",
    core_bn: "‘আগে আমরা সংবাদ শুনতে বিভিন্ন ঘাঁটিতে বসতাম, কিন্তু এখন যে শুনতে চাইবে সে তার জন্য ওঁৎ পেতে থাকা জ্বলন্ত উল্কা পাবে;’",
    core_en: "'And we used to sit therein in positions for hearing, but whoever listens now will find a burning spark lying in wait for him.'"
  },
  10: {
    bn: "‘আর আমরা জানি না যে পৃথিবীর বাসিন্দাদের জন্য কোনো অমঙ্গলের ইচ্ছা করা হয়েছে (ওয়া আন্না- লা- নাদরী- আশাররুন উরীদা বিমান ফিল আরদ্বি - wa-annā lā nadrī a-sharrun urīda bi-man fī l-arḍ), নাকি তাদের প্রতিপালক তাদের জন্য কোনো কল্যাণ ও সঠিক পথনির্দেশের ইচ্ছা করেছেন’ (আম আরা-দা বিহিম রাব্বুহুম রাশাদা- - am arāda bihim rabbuhum rashadā)।",
    en: "'And we do not discern whether adversity is intended for those upon the earth, or whether their Sustainer intends for them guidance and rectified enlightenment' (am arāda bihim rabbuhum rashadā).",
    lexicon: "رَشَدًا: spiritual guidance, civilizational progress, and moral salvation.",
    core_bn: "‘আমরা জানি না জমিনের অধিবাসীদের জন্য কোনো অকল্যাণ চাওয়া হয়েছে, নাকি তাদের রব তাদের জন্য কল্যাণের ইচ্ছা করেছেন;’",
    core_en: "'And we do not know whether evil is intended for those on earth or whether their Lord intends for them a right course.'"
  },
  11: {
    bn: "‘আর আমাদের মধ্যে কতক তো পুণ্যবান ও সৎকর্মশীল (ওয়া আন্না- মিন্নাস-সা-লিহূনা - wa-annā minna ṣ-ṣāliḥūn), আবার আমাদের মধ্যে কতক এর বিপরীত ভিন্ন প্রকৃতির (ওয়া মিন্না- দূনা যা-লিকা - wa-minnā dūna dhālik); আমরা বিভিন্ন মতাদর্শ ও ভিন্ন ভিন্ন দলে বিভক্ত ছিলাম’ (কুন্না- ত্বারা-য়িক্বা ক্বিদাversionদা- - kunnā ṭarā’iqa qidadā)।",
    en: "'And among us are the righteous, and among us are those far below that standard; we have been of diverse ideological paths and divergent factions' (ṭarā’iqa qidadā).",
    lexicon: "طَرَائِقَ قِدَدًا: ideological fragmentation and moral diversity among non-human conscious species.",
    core_bn: "‘আমাদের মধ্যে কেউ সৎকর্মশীল, আর কেউ অন্যরকম; আমরা নানা মত ও দলে বিভক্ত ছিলাম;’",
    core_en: "'And among us are the righteous, and among us are [others] below that; we were [of] divided ways.'"
  },
  12: {
    bn: "‘আর আমরা নিশ্চিত উপলব্ধি করেছি যে আমরা কখনই জমিনে আল্লাহকে অপারগ ও পরাভূত করতে পারব না (ওয়া আন্না- যানান্না- আল লান নু‘জিযাল্লা-হা ফিল আরদ্বি - wa-annā ẓanannā al lan nu‘jizallāha fī l-arḍ), এবং পলায়ন করেও কখনই তাঁকে ফাঁকি দিতে পারব না’ (ওয়া লান নু‘জিযাহূ ফিরা-রা- - wa-lan nu‘jizahū firārā)।",
    en: "'And we have realized with certainty that we can never thwart Allah upon the earth, nor can we ever escape Him by physical flight' (wa-lan nu‘jizahū firārā).",
    lexicon: "لَن نُّعْجِزَ اللَّهَ: inescapable cosmic determinism governing physical and energetic matter.",
    core_bn: "‘আমরা নিশ্চিত বুঝতে পেরেছি যে জমিনে আমরা আল্লাহকে পরাস্ত করতে পারব না এবং পালিয়েও তাঁকে অপারগ করতে পারব না;’",
    core_en: "'And we have become certain that we will never cause failure to Allah upon earth, nor can we escape Him by flight.'"
  },
  13: {
    bn: "‘আর আমরা যখনই সেই পথনির্দেশক বাণী শ্রবণ করলাম, তখনই আমরা তাতে ঈমান আনলাম (ওয়া আন্না- লাম্মা- সামি‘নাল হুদা- আ-মান্না- বিহী - wa-annā lammā sami‘nā l-hudā āmannā bih); অতএব যে ব্যক্তি তার প্রতিপালকের প্রতি ঈমান আনে, সে কোনো ক্ষতির বা কোনো অবিচারের ভয় করে না’ (ফামাইঁ ইউ'মিম বিরাব্বিহী ফালা- ইয়াকা-ফু বাখসাঁও ওয়া লা- রাহাক্বা- - famay yu’mim bi-rabbihī falā yakhāfu bakhsaw wa-lā rahaqā)।",
    en: "'And when we heard the authentic Guidance, we believed in it; and whoever believes in their Sustainer needs fear neither diminishment of reward nor the oppression of injustice' (bakhsaw wa-lā rahaqā).",
    lexicon: "بَخْسًا: reduction of lawful due; رَهَقًا: burden of systemic oppression or extortion.",
    core_bn: "‘আমরা যখন হিদায়াত শুনলাম তাতে ঈমান আনলাম; যে তার রবের প্রতি ঈমান আনে সে ক্ষতি ও জুলুমের ভয় করে না;’",
    core_en: "'And when we heard the guidance, we believed in it. And whoever believes in his Lord will not fear deprivation or burden.'"
  },
  14: {
    bn: "‘আর আমাদের মধ্যে কতক তো আত্মসমর্পণকারী মুসলিম (ওয়া আন্না- মিন্নাল মুসলিমূনা - wa-annā minna l-muslimūn), আর কতক সত্যত্যাগী অন্যায়কারী (ওয়া মিন্নাল ক্বা-সিতূন - wa-minna l-qāsiṭūn); অতএব যারা আত্মসমর্পণ করেছে, তারাই সঠিক ও আলোকিত পথ বেছে নিয়েছে’ (ফামান আসলামা ফা-উলা-ইকা তাহarrayয়াও রাশাদা- - faman aslama fa-ulā’ika taḥarraw rashadā)।",
    en: "'And among us are Muslims who peacefully submit, and among us are unjust transgressors; and whoever submits peacefully—it is they who have sought out the path of upright rectitude' (taḥarraw rashadā).",
    lexicon: "الْقَاسِطُونَ: those who consciously swerve from justice; تَحَرَّوْا رَشَدًا: deliberate cognitive pursuit of righteousness.",
    core_bn: "‘আমাদের কতক মুসলিম এবং কতক অন্যায়কারী; যারা আত্মসমর্পণ করেছে তারা সৎপথ বেছে নিয়েছে;’",
    core_en: "'And among us are Muslims, and among us are the unjust. And whoever has become Muslim - those have sought out the right course.'"
  },
  15: {
    bn: "‘আর যারা অন্যায়কারী সীমালঙ্ঘক ছিল, তারা তো জাহান্নামেরই জ্বালানি কাঠ’ (ওয়া আম্মাল ক্বা-সিতূনা ফাকা-নূ লিজাহান্নামা হাত্বাবা- - wa-ammā l-qāsiṭūna fa-kānū li-jahannama ḥaṭabā)।",
    en: "'And as for the unjust transgressors, they will be fuel for the furnace of Hell' (li-jahannama ḥaṭabā).",
    lexicon: "حَطَبًا: raw consumable fuel feeding retributive thermal entropy.",
    core_bn: "‘আর যারা অন্যায়কারী তারা হবে জাহান্নামের জ্বালানি।’",
    core_en: "'But as for the unjust, they will be, for Hell, firewood.'"
  },
  16: {
    bn: "আর মানুষের ওপর এ নির্দেশ অবতীর্ণ যে, তারা যদি সত্যের সরল রাজপথে অবিচল থাকত (ওয়া আল্লাবিসতাক্বা-মূ ‘অালাত্ব-ত্বারীক্বাতি - wa-alla-wistaqāmū ‘ala ṭ-ṭarīqah), তবে আমরা অবশ্যই তাদের প্রচুর ও সুপেয় বারিধারা দ্বারা সিক্ত করতাম (লা-আসক্বাইনা-হুম মা-আন গাদাক্বা- - la-asqaynāhum mā’an ghadaqā),",
    en: "And if they had remained steadfast upon the straight trajectory of truth (istaqāmū ‘ala ṭ-ṭarīqah), We would surely have showered them with abundant, refreshing rainfall and water resources (mā’an ghadaqā),",
    lexicon: "مَاءً غَدَقًا: copious precipitation and hydro-ecological balance bestowed as a blessing upon ethical societies.",
    core_bn: "আর তারা যদি সত্য পথে প্রতিষ্ঠিত থাকত, তবে আমি তাদের প্রচুর বৃষ্টি দিতাম,",
    core_en: "'And [Allah revealed] that if they had remained straight on the way, We would have given them abundant water'"
  },
  17: {
    bn: "যাতে আমরা এর মাধ্যমে তাদের পরীক্ষা করতে পারি (লিনাফতিনাহুম ফীহ - linaftinahum fīh); আর যে ব্যক্তি তার প্রতিপালকের স্মরণ ও বিধান থেকে মুখ ফিরিয়ে নেয়, তিনি তাকে এক ক্রমবর্ধনশীল ও তীব্র শাস্তিতে নিমজ্জিত করবেন (ওয়া মাইঁ ইউ‘রিদ ‘আন যিকরি রাব্বিহী ইয়াসলুকহু ‘আযা-বান সা‘অাদা- - wa-man yu‘riḍ ‘an dhikri rabbihī yasluk’hu ‘adhāban ṣa‘adā)।",
    en: "That We might test them thereby; and whoever turns away from the remembrance and principles of his Sustainer, He will plunge him into an escalating, suffocating retribution (yasluk’hu ‘adhāban ṣa‘adā).",
    lexicon: "عَذَابًا صَعَدًا: escalating, relentless punishment mounting like an unbearable uphill ascent.",
    core_bn: "যাতে এ দিয়ে তাদের পরীক্ষা করি; যে তার রবের স্মরণ থেকে মুখ ফিরিয়ে নেবে তিনি তাকে এক ক্রমবর্ধমান শাস্তিতে ফেলবেন।",
    core_en: "'That We might test them therein. And whoever turns away from the remembrance of his Lord He will put into arduous punishment.'"
  },
  18: {
    bn: "আর নিশ্চয়ই সেজদাহ ও উপাসনার স্থানগুলো কেবলমাত্র আল্লাহরই উদ্দেশ্যে নিবেদিত (ওয়া আন্নাল মাসা-জিদা লিল্লা-হি - wa-anna l-masājida lillāh); অতএব তোমরা আল্লাহর সাথে অন্য কাউকে আহ্বান কোরো না (ফালা- তাদ‘ঊ মা‘আল্লা-হি আহাদা- - falā tad‘ū ma‘allāhi aḥadā)।",
    en: "And indeed, the places of worship and prostration belong exclusively to Allah (al-masājida lillāh); so invoke not anyone alongside Allah (falā tad‘ū ma‘allāhi aḥadā).",
    lexicon: "الْمَسَاجِدَ لِلَّهِ: consecrated sanctuaries and somatic prostration faculties reserved exclusively for the Absolute Creator.",
    core_bn: "নিশ্চয়ই মসজিদসমূহ আল্লাহরই জন্য; অতএব আল্লাহর সাথে অন্য কাউকে ডেকো না।",
    core_en: "'And [He revealed] that the mosques are for Allah, so do not invoke with Allah anyone.'"
  },
  19: {
    bn: "আর যখনই আল্লাহর বান্দা মুহাম্মদ তাঁর সমীপে প্রার্থনায় দণ্ডায়মান হলেন (ওয়া আন্নাহূ লাম্মা- ক্বা-মা ‘আবদুল্লা-হি ইয়াদ‘ঊহু - wa-annahū lammā qāma ‘abdullāhi yad‘ūh), তখন সত্য অস্বীকারকারী ও অবাধ্য সত্তাগুলো তাঁর ওপর পুঞ্জীভূত হয়ে ঘিরে ধরতে উদ্যত হয়েছিল (কা-দূ ইয়াকূনূনা ‘আলাইহি লিবাversionদা- - kādū yakūnūna ‘alayhi libadā)।",
    en: "And when the servant of Allah, Muhammad, stood up invoking Him (qāma ‘abdullāhi yad‘ūh), they almost swarmed around him in dense, oppressive crowds (kādū yakūnūna ‘alayhi libadā).",
    lexicon: "لِبَدًا: dense, compacted throngs converging to suppress or observe divine transmission.",
    core_bn: "যখন আল্লাহর বান্দা তাঁর সমীপে প্রার্থনায় দাঁড়ালেন, তারা যেন তার ওপর ভিড় জমিয়ে ফেলার উপক্রম হলো।",
    core_en: "And that when the Servant of Allah stood up supplicating Him, they almost became upon him a compacted mass."
  },
  20: {
    bn: "বলো, ‘আমি তো কেবল আমার প্রতিপালককেই ডাকি (ক্বুল ইন্নামা- আদ‘ঊ রাব্বী - qul innamā ad‘ū rabbī), আর তাঁর সাথে কাউকে অংশীদার সাব্যস্ত করি না’ (ওয়া লা- উশরিকু বিহী- আহাদা- - wa-lā ushriku bihī aḥadā)।",
    en: "Say: 'I only invoke my Sustainer, and I ascribe no partners unto Him whatsoever' (qul innamā ad‘ū rabbī wa-lā ushriku bihī aḥadā).",
    lexicon: "إِنَّمَا أَدْعُو رَبِّي: uncompromising monotheistic invocation.",
    core_bn: "বলুন, ‘আমি তো কেবল আমার রবকে ডাকি এবং তাঁর সাথে কাউকে শরিক করি না।’",
    core_en: "Say, [O Muhammad], 'I only invoke my Lord and do not associate with Him anyone.'"
  },
  21: {
    bn: "বলো, ‘নিশ্চয়ই আমি তোমাদের কোনো ক্ষতিসাধন কিংবা সৎপথে পরিচালিত করার নিজস্ব কোনো ক্ষমতার মালিক নই’ (ক্বুল ইন্নী লা- আমলিকু লাকুম দ্বcolumnাররাঁও ওয়া লা- রাশাদা- - qul innī lā amliku lakum ḍarraw wa-lā rashadā)।",
    en: "Say: 'Indeed, I possess no independent power to cause you harm nor to direct you to right guidance' (qul innī lā amliku lakum ḍarraw wa-lā rashadā).",
    lexicon: "لَا أَمْلِكُ: human and prophetic lack of independent ontological agency over benefit or harm.",
    core_bn: "বলুন, ‘আমি তোমাদের কোনো ক্ষতি বা কল্যাণের মালিক নই।’",
    core_en: "Say, 'Indeed, I do not possess for you [the power of] harm or right direction.'"
  },
  22: {
    bn: "বলো, ‘আল্লাহর ফয়সালার মোকাবেলায় কেউই আমাকে আশ্রয় দিতে পারবে না (ক্বুল ইন্নী লাইঁ ইউঝীরানী মিনাল্লা-হি আহাদুঁও - qul innī lay yujīranī minallāhi aḥad), এবং তিনি ছাড়া আমি কখনই কোনো আশ্রয়স্থল খুঁজে পাব না (ওয়া লান আজিদা মিন দূনিহী মুলতাহাদা- - wa-lan ajida min dūnihī multaḥadā);",
    en: "Say: 'Indeed, none could ever protect me from Allah, nor could I ever find apart from Him any sanctuary or refuge' (wa-lan ajida min dūnihī multaḥadā);",
    lexicon: "مُلْتَحَدًا: impenetrable fortress or refuge outside the divine domain.",
    core_bn: "বলুন, ‘আল্লাহর বিপরীতে আমাকে কেউ রক্ষা করতে পারবে না এবং তিনি ছাড়া কোনো আশ্রয় পাব না;",
    core_en: "Say, 'Indeed, there will never protect me from Allah anyone [if I should disobey], nor will I find in other than Him a refuge.'"
  },
  23: {
    bn: "‘কেবল আল্লাহর পক্ষ থেকে সত্যের সুস্পষ্ট প্রচার এবং তাঁর প্রেরিত বার্তাসমূহ পৌঁছে দেওয়া ছাড়া (ইল্লা- বালা-গাম মিনাল্লা-হি ওয়া রিসা-লা-তিহী - illā balāgham minallāhi wa-risālātih); আর যে ব্যক্তি আল্লাহ ও তাঁর রাসূলের অবাধ্যতা করে, তবে নিশ্চয়ই তার জন্য রয়েছে জাহান্নামের আগুন, সেখানে তারা চিরকাল থাকবে’ (খা-লিদীনা ফীহা- আবাদা- - khālidīna fīhā abadā)।",
    en: "'Except the conveyance of truth from Allah and His authoritative messages (illā balāgham minallāhi wa-risālātih); and whoever disobeys Allah and His Messenger—indeed, for him is the Fire of Hell, wherein they will abide eternally' (khālidīna fīhā abadā).",
    lexicon: "بَلَاغًا مِّنَ اللَّهِ: pure, unambiguous transmission of divine messages without distortion.",
    core_bn: "‘কেবল আল্লাহর বাণী ও বার্তা পৌঁছে দেওয়া ছাড়া; যে আল্লাহ ও তাঁর রাসূলকে অমান্য করবে তার জন্য জাহান্নামের আগুন, সেখানে সে চিরকাল থাকবে।’",
    core_en: "'Except [my duty is] notification from Allah, and His messages.' And whoever disobeys Allah and His Messenger - then indeed, for him is the fire of Hell; they will abide therein forever."
  },
  24: {
    bn: "অবশেষে তারা যখন দেখতে পাবে সেই বিষয় যার প্রতিশ্রুতি তাদের দেওয়া হচ্ছে (হাত্তা- ইযা- রাআও মা- ইউ‘অাদূন - ḥattā idhā ra’aw mā yū‘adūn), তখন তারা নিশ্চিতভাবে জানতে পারবে কার সাহায্যকারী দুর্বল এবং কার লোকবল সংখ্যায় নগণ্য (ফাসায়া‘লামূনা মান আদ‘আফু না-সিরাঁও ওয়া আক্বাল্লু ‘অাদাদা- - fasaya‘lamūna man aḍ‘afu nāṣiraw wa-aqallu ‘adadā)।",
    en: "Until when they witness that which they were promised (mā yū‘adūn), they will know with certainty who is weaker in allies and fewer in numerical count (man aḍ‘afu nāṣiraw wa-aqallu ‘adadā).",
    lexicon: "أَضْعَفُ نَاصِرًا وَأَقَلُّ عَدَدًا: collapse of military factions and quantitative numbers when cosmic justice manifests.",
    core_bn: "যখন তারা প্রতিশ্রুত শাস্তি দেখবে তখন তারা জানবে কার সাহায্যকারী দুর্বল এবং কার সংখ্যা কম।",
    core_en: "[The disbelievers continue] until, when they see that which they are promised, then they will know who is weaker in helpers and less in number."
  },
  25: {
    bn: "বলো, ‘আমি জানি না তোমাদের যে প্রতিশ্রুতি দেওয়া হচ্ছে তা কি অতি নিকটবর্তী (ক্বুল ইন আদ্রী- আক্বারীবুম মা- তূ‘অাদূন - qul in adrī a-qarībum mā tū‘adūn), নাকি আমার প্রতিপালক এর জন্য কোনো সুদীর্ঘ মেয়াদ নির্ধারণ করবেন’ (আম ইয়াজ‘আলু লাহূ রাব্বী- আমাদা- - am yaj‘alu lahū rabbī amadā)।",
    en: "Say: 'I do not know whether that which you are promised is near (a-qarībum mā tū‘adūn), or whether my Sustainer has appointed for it a distant temporal span' (am yaj‘alu lahū rabbī amadā).",
    lexicon: "أَمَدًا: extensive chronological span known only to divine omniscience.",
    core_bn: "বলুন, ‘আমি জানি না প্রতিশ্রুত শাস্তি নিকটবর্তী নাকি আমার রব এর জন্য দীর্ঘ সময় রেখেছেন;’",
    core_en: "Say, 'I do not know if what you are promised is near or if my Lord will grant for it a [long] period.'"
  },
  26: {
    bn: "তিনিই অদৃশ্য ও অদৃশ্যের সম্যক পরিজ্ঞাত ( ‘অা-লিমুল গাইবি - ‘ālimu l-ghayb); অতএব তিনি তাঁর অদৃশ্য জগতের পরম জ্ঞান কারও কাছে উন্মুক্ত করেন না (ফালা- ইউযহিরু ‘অালা- গাইবিহী- আহাদা- - falā yuẓhiru ‘alā ghaybihī aḥadā),",
    en: "He is the Knower of the unseen dimensions (‘ālimu l-ghayb), and He reveals not His secrets of the unseen to anyone (falā yuẓhiru ‘alā ghaybihī aḥadā),",
    lexicon: "عَالِمُ الْغَيْبِ: exclusive possessor of quantum and metaphysical parameters of reality.",
    core_bn: "তিনিই অদৃশ্যের জ্ঞাতা, তিনি কারও কাছে তাঁর অদৃশ্যের জ্ঞান প্রকাশ করেন না,",
    core_en: "[He is] Knower of the unseen, and He does not disclose His [knowledge of the] unseen to anyone"
  },
  27: {
    bn: "কেবল তাঁর মনোনীত কোনো রাসূল ব্যতীত (ইল্লা- মানিরতাদ্বা- মির রাসূল - illā mani rtaḍā mir rasūl); তখন নিশ্চয়ই তিনি সেই রাসূলের সম্মুখভাগে এবং তার পশ্চাদ্ভাগে সদা-জাগ্রত প্রহরী মোতায়েন করেন (ফা-ইন্নাহূ ইয়াসলুকূ মিম বাইনি ইয়াদাইহি ওয়া মিন খালফিহী রাসাদা- - fa-innahū yasluku mim bayni yadayhi wa-min khalfihī raṣadā),",
    en: "Except to an Emissary whom He has chosen and approved (illā mani rtaḍā mir rasūl); whereupon He dispatches before him and behind him vigilant celestial guardians (yasluku mim bayni yadayhi wa-min khalfihī raṣadā),",
    lexicon: "رَصَدًا: incorruptible angelic security preserving revelation from distortion.",
    core_bn: "তাঁর মনোনীত রাসূল ছাড়া; তখন তিনি রাসূলের সামনে ও পেছনে প্রহরী নিযুক্ত করেন,",
    core_en: "Except whom He has approved of messengers, and indeed, He sends before each messenger and behind him observers"
  },
  28: {
    bn: "যাতে তিনি নিশ্চিত করেন যে তারা তাদের প্রতিপালকের বার্তাসমূহ যথাযথভাবে পৌঁছে দিয়েছে (লিয়া‘লামা আন ক্বাদ আবলাগূ রিসা-লা-তি রাব্বিহিম - li-ya‘lama an qad ablaghū risālāti rabbihim); আর তাদের কাছে যা কিছু আছে তা তিনি তাঁর জ্ঞানে পরিবেষ্টন করে রেখেছেন (ওয়া আহা-ত্বা বিমা- লাদাইহিম - wa-aḥāṭa bimā ladayhim) এবং তিনি প্রতিটি বস্তুর পুঙ্খানুপুঙ্খ গাণিতিক হিসাব সংরক্ষণ করে রেখেছেন (ওয়া আহসা- কুল্লা শাইয়িন ‘অাদাদা- - wa-aḥṣā kulla shay’in ‘adadā)।",
    en: "That He may verify that they have accurately conveyed the authoritative messages of their Sustainer; and He has encompassed in knowledge all that is with them, and has calculated and enumerated everything in precise numerical count (wa-aḥṣā kulla shay’in ‘adadā).",
    lexicon: "أَحَاطَ: total epistemic containment; أَحْصَىٰ كُلَّ شَيْءٍ عَدَدًا: absolute mathematical encoding and quantitative registry of all matter, energy, and events.",
    core_bn: "যাতে তিনি নিশ্চিত করেন যে তারা তাদের রবের বার্তা পৌঁছে দিয়েছে; তাদের সবকিছু তাঁর জ্ঞানে পরিবেষ্টিত এবং তিনি সবকিছুর নিখুঁত হিসাব রেখেছেন।",
    core_en: "That He may know that they have conveyed the messages of their Lord; and He has encompassed whatever is with them and has enumerated all things in number."
  }
};

// ==========================================
// Surah 73: Al-Muzzammil (20 ayahs)
// ==========================================
const s73 = {
  1: {
    bn: "হে চাদরাবৃত মহামানব (ইয়া-আইয়ুহাল মুযযাম্মিল - yā-ayyuhā l-muzzammil)!",
    en: "O you wrapped in garments of contemplation and reflection (yā-ayyuhā l-muzzammil)!",
    lexicon: "الْمُزَّمِّلُ: wrapped and composed in cloak during deep contemplation before cosmic mission.",
    core_bn: "হে চাদরাবৃত!",
    core_en: "O you who wraps himself [in clothing],"
  },
  2: {
    bn: "রাতের কিয়দংশ ব্যতীত সালাতে দণ্ডায়মান হও (ক্বুমিল লাইলা ইল্লা- ক্বালীলা- - qumi l-layla illā qalīlā),",
    en: "Stand in nocturnal prayer and vigil except a little (qumi l-layla illā qalīlā),",
    lexicon: "قُمِ اللَّيْلَ: nocturnal meditative vigil fostering neurological resilience and spiritual focus.",
    core_bn: "রাতে সালাতে দাঁড়ান, সামান্য অংশ ছাড়া,",
    core_en: "Arise [to pray] the night, except for a little -"
  },
  3: {
    bn: "রাতের অর্ধেক সময় (নিসফাহূ- - niṣfah), অথবা তার চেয়ে কিছুটা কম (আবিংক্বুস মিনহু ক্বালীলা- - awi nquṣ minhu qalīlā),",
    en: "Half of it, or subtract from it a little (awi nquṣ minhu qalīlā),",
    lexicon: "نِّصْفَهُ: proportional calibration of sleep versus conscious contemplation.",
    core_bn: "অর্ধেক রাত অথবা তার চেয়ে কিছুটা কম,",
    core_en: "Half of it - or lessen it a little"
  },
  4: {
    bn: "কিংবা তার সাথে কিছুটা বৃদ্ধি করো (আও যিদ ‘আলাইহি - aw zid ‘alayh); আর কুরআন পাঠ করো ধীরে ধীরে, সুস্পষ্টভাবে ও অর্থপূর্ণ পরিমিতিতে (ওয়া রাত্তিলিল ক্বুরআ-না তারতীলা- - wa-rattili l-qur’āna tartīlā)।",
    en: "Or add unto it a little; and recite the Quran in slow, measured, and rhythmic articulation (wa-rattili l-qur’āna tartīlā).",
    lexicon: "رَتِّلِ الْقُرْآنَ تَرْتِيلًا: acoustically measured, phonetically precise, and cognitively reflective recitation.",
    core_bn: "অথবা তার চেয়ে বাড়ান; আর কুরআন পাঠ করুন ধীরে ধীরে সুস্পষ্টভাবে।",
    core_en: "Or add to it, and recite the Qur'an with measured recitation."
  },
  5: {
    bn: "নিশ্চয়ই আমরা তোমার ওপর এক অতীব ভারী, মর্যাদাপূর্ণ ও গুরুদায়িত্বপূর্ণ বাণী অবতীর্ণ করব (ইন্না- সানুলক্বী ‘আলাইকা ক্বাওলান ছাক্বীলা- - innā sanulqī ‘alayka qawlan thaqīlā)।",
    en: "Indeed, We are about to impart unto you an epistemologically, ontologically, and morally weighty Word (qawlan thaqīlā).",
    lexicon: "قَوْلًا ثَقِيلًا: an immensely dense informational discourse carrying profound cosmic responsibility.",
    core_bn: "নিশ্চয়ই আমি আপনার ওপর এক গুরুভার বাণী অবতীর্ণ করব।",
    core_en: "Indeed, We will cast upon you a heavy word."
  },
  6: {
    bn: "নিশ্চয়ই রাতের জাগরণ আত্মসংযম ও মানসিক একাগ্রতার জন্য সর্বাধিক গভীর ও কার্যকর (ইন্না না-শি'আতাল লাইলি হিয়া আশাদ্দু ওয়াত্ব'আঁও - inna nāshi’ata l-layli hiya ashaddu waṭ’ā), এবং স্পষ্ট নির্ভুল উচ্চারণের জন্য সর্বাধিক অনুকূল (ওয়া আক্বওয়ামু ক্বীলা- - wa-aqwamu qīlā)।",
    en: "Indeed, rising at night is most potent for synchronizing soul and mind (ashaddu waṭ’ā), and most conducive for clear, articulate contemplation and speech (wa-aqwamu qīlā).",
    lexicon: "نَاشِئَةَ اللَّيْلِ: nocturnal awakening when cognitive sensory noise drops; أَشَدُّ وَطْئًا: optimal mental convergence; أَقْوَمُ قِيلًا: optimal articulation without worldly distraction.",
    core_bn: "নিশ্চয়ই রাতে ওঠা আত্মসংযমের জন্য গভীর এবং স্পষ্ট উচ্চারণের জন্য অনুকূল।",
    core_en: "Indeed, the hours of the night are more effective for concurrence [of heart and tongue] and more suitable for words."
  },
  7: {
    bn: "নিশ্চয়ই দিনের বেলায় তোমার জন্য রয়েছে দীর্ঘ কর্মব্যস্ততা ও বিবিধ দায়িত্বের বিস্তার (ইন্না লাকা ফিন-নাহা-রি সাবহান ত্বাবীলা- - inna laka fī n-nahāri sabḥan ṭawīlā)।",
    en: "Indeed, during daylight hours you have prolonged occupation, extensive societal transit, and duties (sabḥan ṭawīlā).",
    lexicon: "سَبْحًا طَوِيلًا: dynamic movement through the stream of daily social responsibilities.",
    core_bn: "দিনের বেলায় আপনার রয়েছে দীর্ঘ কর্মব্যস্ততা।",
    core_en: "Indeed, for you by day is prolonged occupation."
  },
  8: {
    bn: "কাজেই তুমি তোমার প্রতিপালকের নাম স্মরণ করো (ওয়াযকুরিসমা রাব্বিকা - wadhkuri sma rabbika) এবং সমস্ত কিছু থেকে নিবিষ্ট হয়ে একাগ্রচিত্তে তাঁর প্রতি নিমগ্ন হও (ওয়া তাবাত্তাল ইলাইহি তাবতীলা- - wa-tabattal ilayhi tabtīlā)।",
    en: "So remember the Name of your Sustainer (wadhkuri sma rabbik), and devote yourself unto Him with absolute, undivided dedication (wa-tabattal ilayhi tabtīlā).",
    lexicon: "تَبَتَّلْ إِلَيْهِ تَبْتِيلًا: detached concentration focusing human consciousness wholly upon the Divine.",
    core_bn: "অতএব আপনার রবের নাম স্মরণ করুন এবং একাগ্রভাবে তাঁর প্রতি নিমগ্ন হোন।",
    core_en: "And remember the name of your Lord and devote yourself to Him with [complete] devotion."
  },
  9: {
    bn: "তিনিই পূর্ব ও পশ্চিমের সমগ্র দিগন্তের সার্বভৌম প্রতিপালক (রাব্বুল মাশরিক্বি ওয়াল মাগরিবি - rabbu l-mashriqi wal-maghrib), তিনি ব্যতীত কোনো সত্য উপাস্য নেই (লা- ইলা-হা ইল্লা- হুওয়া - lā ilāha illā hū); অতএব তাঁকেই একমাত্র কর্মবিধায়ক ও অভিভাবকরূপে গ্রহণ করো (ফাত্তাখিযহু ওয়াকীলা- - fa-ttakhidh’hu wakīlā)।",
    en: "He is the Sustainer of the East and the West (rabbu l-mashriqi wal-maghrib); there is no deity except Him, so take Him as your sole Trustee and Guardian (fa-ttakhidh’hu wakīlā).",
    lexicon: "رَبُّ الْمَشْرِقِ وَالْمَغْرِبِ: Lord of all celestial coordinates; وَكِيلًا: ultimate Trustee assuring cosmic alignment and psychological safety.",
    core_bn: "তিনি পূর্ব ও পশ্চিমের রব, তিনি ছাড়া কোনো সত্য ইলাহ নেই; অতএব তাঁকেই অভিভাবক বানান।",
    core_en: "[He is] the Lord of the East and the West; there is no deity except Him, so take Him as Disposer of affairs."
  },
  10: {
    bn: "আর তারা যা কিছু কটূক্তি করে সে ব্যাপারে ধৈর্য ধারণ করো (ওয়াসবির ‘অালা- মা- ইয়াক্বূলূনা - wa-ṣbir ‘alā mā yaqūlūn) এবং সৌজন্যমূলকভাবে মার্জিত দূরত্ব বজায় রেখে তাদের এড়িয়ে চলো (ওয়াহজুরহুম হাজরান জামীলা- - wa-hjur’hum hajran jamīlā)।",
    en: "And endure with patience whatever they say (wa-ṣbir ‘alā mā yaqūlūn), and withdraw from them with dignified, courteous detachment (wa-hjur’hum hajran jamīlā).",
    lexicon: "هَجْرًا جَمِيلًا: non-violent, constructive strategic disengagement without bitterness.",
    core_bn: "তারা যা বলে তাতে ধৈর্য ধরুন এবং সৌজন্যের সাথে তাদের এড়িয়ে চলুন।",
    core_en: "And be patient over what they say and avoid them with gracious avoidance."
  },
  11: {
    bn: "আর আমাকে এবং প্রাচুর্য ও ভোগ-বিলাসের অধিকারী সত্য অস্বীকারকারীদের ছেড়ে দাও (ওয়া যারনী ওয়াল মুকাযযিবীনা উলিন-না‘মাতি - wa-dharnī wal-mukadhdhibīna ulī n-na‘mah), এবং তাদেরকে সামান্য কিছু অবকাশ দাও (ওয়া মাহহিলহুম ক্বালীলা- - wa-mahhil’hum qalīlā)।",
    en: "And leave Me to deal with the truth-deniers who possess luxury and worldly ease (ulī n-na‘mah), and grant them brief temporal respite (wa-mahhil’hum qalīlā).",
    lexicon: "أُولِي النَّعْمَةِ: elite beneficiaries of affluent systems blinded by luxury.",
    core_bn: "আমাকে ও বিলাসী অস্বীকারকারীদের ছেড়ে দিন এবং তাদের কিছুটা অবকাশ দিন।",
    core_en: "And leave Me with [the matter of] the deniers, those of ease [in life], and allow them a little [time]."
  },
  12: {
    bn: "নিশ্চয়ই আমাদের নিকট প্রস্তুত রয়েছে ভারী লৌহশৃংখল ও জ্বলন্ত অগ্নিশিখা (ইন্না লাদাইনা- আনকা-লাঁও ওয়া জাহীমা- - inna ladaynā ankālaw wa-jaḥīmā),",
    en: "Indeed, with Us are heavy fetters of restraint and a roaring blazing inferno (ankālaw wa-jaḥīmā),",
    lexicon: "أَنكَالًا: heavy cosmological and somatic bonds of detention.",
    core_bn: "নিশ্চয়ই আমার কাছে রয়েছে বেড়ি ও জ্বলন্ত জাহান্নাম,",
    core_en: "Indeed, with Us [for them] are shackles and burning fire"
  },
  13: {
    bn: "এবং এমন খাদ্য যা গলায় আটকে যায় (ওয়া ত্বা‘অা-মান যা- গুসসাতিঁও - wa-ṭa‘āman dhā ghuṣṣatin) এবং এক যন্ত্রণাদায়ক মর্মন্তুদ শাস্তি (ওয়া ‘আযা-বান আলীমা- - wa-‘adhāban alīmā);",
    en: "And food that chokes the throat (dhā ghuṣṣatin) and an excruciating retribution (wa-‘adhāban alīmā);",
    lexicon: "ذَا غُصَّةٍ: repulsive, unswallowable matter clogging the digestive system.",
    core_bn: "এবং গলায় আটকে যাওয়ার মতো খাদ্য ও যন্ত্রণাদায়ক শাস্তি;",
    core_en: "And food that chokes and a painful punishment -"
  },
  14: {
    bn: "যেদিন পৃথিবী ও পর্বতমালা প্রকম্পিত ও দোলায়িত হবে (ইয়াওমা তারজুফুল আরদ্বু ওয়াল জিবা-লু - yawma tarjufu l-arḍu wal-jibāl), আর পর্বতসমূহ পরিণত হবে প্রবাহমান বালুকাস্তূপে (ওয়া কা-নাতিল জিবা-লু কাছীবাম মাহীলা- - wa-kānati l-jibālu kathībam mahīlā)।",
    en: "On the Day when the earth and the tectonic mountains will seismically convulse (tarjufu l-arḍu wal-jibāl), and the mountains will become a crumbling, flowing mound of sand (kathībam mahīlā).",
    lexicon: "تَرْجُفُ: intense tectonic shockwave and vibration; كَثِيبًا مَّهِيلًا: solid rock masses liquifying and crumbling into weightless sand drifts.",
    core_bn: "সেদিন পৃথিবী ও পর্বত প্রকম্পিত হবে এবং পর্বতগুলো হবে বালুর স্তূপ।",
    core_en: "On the Day the earth and the mountains will convulse and the mountains will become a heap of sand pouring down."
  },
  15: {
    bn: "নিশ্চয়ই আমরা তোমাদের নিকট একজন রাসূলকে তোমাদের ওপর সাক্ষীরূপে প্রেরণ করেছি (ইন্না- আরসালনা- ইলাইকুম রাসূলা- শাহিদান ‘আলাইকুম - innā arsalnā ilaykum rasūlan shāhidan ‘alaykum), যেমন আমরা ফেরাউনের নিকট একজন রাসূল প্রেরণ করেছিলাম (কামা- আরসালনা- ইলা- ফির‘আওনা রাসূলা- - kamā arsalnā ilā fir‘awna rasūlā)।",
    en: "Indeed, We have sent unto you an Emissary as a witness over you (shāhidan ‘alaykum), just as We sent unto Pharaoh a messenger (kamā arsalnā ilā fir‘awna rasūlā).",
    lexicon: "شَاهِدًا: forensic moral witness establishing evidential liability.",
    core_bn: "আমি তোমাদের কাছে এক রাসূলকে সাক্ষী বানিয়ে পাঠিয়েছি যেমন ফেরাউনের কাছে পাঠিয়েছিলাম।",
    core_en: "Indeed, We have sent to you a Messenger as a witness upon you just as We sent to Pharaoh a messenger."
  },
  16: {
    bn: "অতঃপর ফেরাউন সেই রাসূলের অবাধ্য হলো (ফা‘আসা- ফির‘আওনুর-রাসূলা - fa-‘aṣā fir‘awnu r-rasūl), ফলে আমরা তাকে এক অত্যন্ত কঠোর ও ধ্বংসাত্মক পাকড়াওয়ে পাকড়াও করলাম (ফা-আখাযনা-হু আখযাঁও ওয়াবীলা- - fa-akhadhnāhu akhdhaw wabīlā)।",
    en: "But Pharaoh rebelled against the messenger, so We seized him with a crushing, ruinous grip of retribution (akhdhaw wabīlā).",
    lexicon: "أَخْذًا وَبِيلًا: disastrous systemic ruin drowning tyrannical arrogance.",
    core_bn: "কিন্তু ফেরাউন রাসূলকে অমান্য করল, ফলে আমি তাকে কঠোরভাবে পাকড়াও করলাম।",
    core_en: "But Pharaoh disobeyed the messenger, so We seized him with a ruinous seizure."
  },
  17: {
    bn: "অতএব তোমরা যদি সত্য অস্বীকার করো, তবে কীভাবে নিজেদের রক্ষা করবে সেই দিবসের হাত থেকে যা শিশুদেরকে পরিণত করবে বৃদ্ধ বয়সে (ফাকাইফা তাত্তাক্বূনা ইন কাফারতুম ইয়াওমাইঁ ইয়াজ‘আলুল উইলদা-না শীবা- - fa-kayfa tattaqūna in kafartum yawmay yaj‘alu l-wildāna shībā)?",
    en: "Then how will you safeguard yourselves, if you deny the truth, against a Day that will turn children grey-haired with shock (yaj‘alu l-wildāna shībā)?",
    lexicon: "يَجْعَلُ الْوِلْدَانَ شِيبًا: extreme somatic stress-induced neuro-biological aging resulting from cosmic terror.",
    core_bn: "অতএব তোমরা কুফরি করলে কীভাবে সেই দিন থেকে বাঁচবে যা শিশুকে বৃদ্ধ বানিয়ে দেবে?",
    core_en: "Then how can you fear, if you should disbelieve, a Day that will make the children white-haired?"
  },
  18: {
    bn: "যার তীব্রতায় মহাজাগতিক আকাশ বিদীর্ণ ও ছিন্নভিন্ন হয়ে পড়বে (আস-সামা-উ মুনফাত্বিরুম বিহী - as-samā’u munfaṭirum bih); আল্লাহর প্রতিশ্রুতি চিরকালই বাস্তবায়িত হয়ে থাকে (কা-না ওয়া‘দুহূ মাফ‘ঊলা- - kāna wa‘duhū maf‘ūlā)।",
    en: "Whereby the celestial sky will split apart; His promise is bound to be fulfilled (kāna wa‘duhū maf‘ūlā).",
    lexicon: "مُنفَطِرٌ بِهِ: cosmic fabric ripped open under irresistible forces.",
    core_bn: "যার কারণে আকাশ বিদীর্ণ হবে; তাঁর প্রতিশ্রুতি বাস্তবায়িত হবেই।",
    core_en: "Whereby the heaven will break apart. Its promise is ever to be fulfilled."
  },
  19: {
    bn: "নিশ্চয়ই এটি এক চিরন্তন স্মারক ও উপদেশ (ইন্না হা-যিহী তাযকিরাহ - inna hādhihī tadhkirah); অতএব যার ইচ্ছা সে তার প্রতিপালকের দিকে প্রত্যাবর্তনের পথ গ্রহণ করুক (ফামান শা-আত্তাকাযা ইলা- রাব্বিহী সাবীলা- - faman shā’a ttakhadha ilā rabbihī sabīlā)।",
    en: "Indeed, this is a universal reminder and message (tadhkirah); so whoever wills, let him adopt a path unto his Sustainer (sabīlā).",
    lexicon: "تَذْكِرَةٌ: awakening moral consciousness without coercion.",
    core_bn: "নিশ্চয়ই এটি এক উপদেশ; অতএব যার ইচ্ছা সে রবের পথ অবলম্বন করুক।",
    core_en: "Indeed, this is a reminder, so whoever wills may take to his Lord a way."
  },
  20: {
    bn: "নিশ্চয়ই তোমার প্রতিপালক অবগত যে তুমি সালাতে দণ্ডায়মান হও কখনও রাতের প্রায় দুই-তৃতীয়াংশ (ইন্না রাব্বাকা ইয়া‘লামু আন্নাকা তাক্বূমু আদনা- মিন ছুলুছাইয়িল লাইলি - inna rabbaka ya‘lamu annaka taqūmu adnā min thuluthayi l-layl), কখনও তার অর্ধাংশ এবং কখনও তার এক-তৃতীয়াংশ (ওয়া নিসফাহূ ওয়া ছুলুছাহূ - wa-niṣfahū wa-thuluthah), এবং তোমার সাথে যারা রয়েছে তাদের একটি দলও (ওয়া ত্বা-য়িফাতুম মিনাল্লাযীনা মা‘আক - wa-ṭā’ifatum mina lladhīna ma‘ak); আর আল্লাহই রাত ও দিনের সঠিক পরিমাপ নির্ধারণ করেন (ওয়াল্লা-হু ইউক্বাদ্দিরুল লাইলা ওয়ান-নাহা-র - wallāhu yuqaddiru l-layla wan-nahār); তিনি জানেন যে তোমরা এই হিসাব পুরোপুরি রক্ষা করতে সমর্থ হবে না ( ‘অালিমা আল লান তুহসূহু - ‘alima al lan tuḥṣūh), তাই তিনি তোমাদের প্রতি অনুকম্পা প্রদর্শন করেছেন (ফাতা-বা ‘আলাইকুম - fa-tāba ‘alaykum); অতএব তোমরা কুরআন থেকে যতটুকু সহজ ও স্বাচ্ছন্দ্যপূর্ণ ততটুকু পাঠ করো (ফাক্বরা'ঊ মা- তায়াসসারা মিনাল ক্বুরআ-ন - faqra’ū mā tayassara mina l-qur’ān); তিনি অবগত যে তোমাদের মধ্যে অনেকে অসুস্থ হবে ( ‘অালিমা আন সাইয়াকূনূ মিনকুম মারদ্বা- - ‘alima an sayakūnu minkum marḍā), অনেকে আল্লাহর অনুগ্রহ ও রিযিক সন্ধানে পৃথিবীতে পরিভ্রমণ করবে (ওয়া আ-খারূনা ইয়াদ্বরিবূনা ফিল আরদ্বি ইয়াবতাগূনা মিন ফাদ্বলিল্লা-হ - wa-ākharūna yaḍribūna fī l-arḍi yabtaghūna min faḍlillāh), আর অনেকে আল্লাহর পথে সংগ্রাম করবে (ওয়া আ-খারূনা ইউক্বা-তিলূনা ফী সাবীলিল্লা-হ - wa-ākharūna yuqātilūna fī sabīlillāh); অতএব তোমরা কুরআন থেকে যতটুকু সহজ ততটুকু পাঠ করো (ফাক্বরা'ঊ মা- তায়াসসারা মিনহু - faqra’ū mā tayassara minh), সালাত প্রতিষ্ঠা করো (ওয়া আক্বীমূস-সালা-তা - wa-aqīmu ṣ-ṣalāh), যাকাত প্রদান করো (ওয়া আ-তুয-যাকা-তা - wa-ātu z-zakāh) এবং আল্লাহকে দাও এক উত্তম ঋণ (ওয়া আক্বরিদ্বুল্লা-হা ক্বারদ্বান হাসানা- - wa-aqriḍullāha qarḍan ḥasanā); আর তোমরা তোমাদের নিজেদের কল্যাণের জন্য যা কিছু অগ্রিম প্রেরণ করবে, তোমরা তা আল্লাহর সমীপে প্রাপ্ত হবে আরও উৎকৃষ্ট ও মহিমান্বিত পুরস্কার হিসেবে (ওয়া মা- তুক্বাদ্দিমূ লি-আনফুসিকুম মিন খাইরিন তাজিদূহু ‘ইনদাল্লা-হি হুওয়া খাইরাঁও ওয়া আ‘যামা আজরা- - wa-mā tuqaddimū li-anfusikum min khayrin tajidūhu ‘indallāhi huwa khayraw wa-a‘ẓama ajrā); আর তোমরা আল্লাহর নিকট ক্ষমা প্রার্থনা করো (ওয়াসতাগফিরুল্লা-হ - wa-staghfirullāh); নিশ্চয়ই আল্লাহ পরম ক্ষমাশীল ও পরম দয়ালু (ইন্নাল্লা-হা গাফূরুর রাহীম - innallāha ghafūrur raḥīm)।",
    en: "Indeed, your Sustainer knows that you stand in prayer nearly two-thirds of the night, and half of it, and a third of it, along with a group of those with you (wa-ṭā’ifatum mina lladhīna ma‘ak); and Allah determines and measures the night and the day (wallāhu yuqaddiru l-layla wan-nahār). He knows that you cannot keep precise temporal count of it, so He has turned unto you in gracious mitigation; recite, therefore, whatever is comfortably feasible of the Quran (faqra’ū mā tayassara mina l-qur’ān). He knows that there will be among you the sick, and others traveling throughout the earth seeking the bounties of Allah, and others striving in the cause of Allah. So recite what is easy from it, establish prayer, render the purifying welfare (zakāh), and lend Allah a goodly loan (qarḍan ḥasanā). Whatever good you send ahead for your own souls, you will find it with Allah far greater and magnified in reward; and seek forgiveness of Allah; indeed, Allah is Most Forgiving, Merciful (innallāha ghafūrur raḥīm).",
    lexicon: "يُقَدِّرُ اللَّيْلَ وَالنَّهَارَ: calibrated astronomical measurement of diurnal and nocturnal cycles; مَا تَيَسَّرَ مِنَ الْقُرْآنِ: divine mercy balancing spiritual discipline with human physiological and vocational realities; قَرْضًا حَسَنًا: selfless economic sacrifice yielding optimal cosmic rewards.",
    core_bn: "আপনার রব জানেন আপনি রাতের প্রায় দুই-তৃতীয়াংশ বা অর্ধেক বা এক-তৃতীয়াংশ দাঁড়ান এবং সঙ্গীদের একটি দলও; আল্লাহ রাত ও দিন পরিমাপ করেন এবং জানেন তোমরা তা পুরো রাখতে পারবে না; তাই সহজটুকু পড়ো, সালাত কায়েম করো, যাকাত দাও ও উত্তম ঋণ দাও; যা ভালো পাঠাবে আল্লাহর কাছে তা উত্তমভাবে পাবে; এবং ক্ষমা চাও, আল্লাহ ক্ষমাশীল ও দয়ালু।",
    core_en: "Indeed, your Lord knows, [O Muhammad], that you stand [in prayer] almost two thirds of the night or half of it or a third of it, and [so do] a group of those with you. And Allah determines the night and the day. He has known that you will not be able to keep it, so He has turned to you in forgiveness, so recite what is easy [for you] of the Qur'an..."
  }
};

updateSurah(71, s71);
updateSurah(72, s72);
updateSurah(73, s73);

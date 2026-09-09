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

const s69 = {
  1: {
    bn: "নিশ্চিত অনিবার্য মহাঘটনা ও বাস্তব সত্য (আল-হাক্বক্বাহ - al-ḥāqqah)!",
    en: "The Inevitable Reality and Absolute Truth (al-ḥāqqah)!",
    lexicon: "الْحَاقَّةُ: the irrevocable ontological reality and cosmic event that actualizes universal justice.",
    core_bn: "নিশ্চিত অনিবার্য সত্য!",
    core_en: "The Inevitable Reality -"
  },
  2: {
    bn: "কী সেই অনিবার্য বাস্তব সত্য (মাল হাক্বক্বাহ - ma l-ḥāqqah)?",
    en: "What is the Inevitable Reality (ma l-ḥāqqah)?",
    lexicon: "مَا الْحَاقَّةُ: rhetorical cosmic emphasis on the magnitude of the day.",
    core_bn: "কী সেই অনিবার্য সত্য?",
    core_en: "What is the Inevitable Reality?"
  },
  3: {
    bn: "আর কিসে তোমাকে উপলব্ধি করাবে যে সেই অনিবার্য বাস্তব সত্য কী (ওয়া মা- আদরা-কা মাল হাক্বক্বাহ - wa-mā adrāka ma l-ḥāqqah)?",
    en: "And what will impart unto you the full comprehension of what the Inevitable Reality is (wa-mā adrāka ma l-ḥāqqah)?",
    lexicon: "وَمَا أَدْرَاكَ: transcendent epistemic inquiry into events beyond worldly human calculation.",
    core_bn: "আর কিসে আপনাকে জানাবে সেই অনিবার্য সত্য কী?",
    core_en: "And what can make you know what is the Inevitable Reality?"
  },
  4: {
    bn: "ছামূদ ও ‘আদ সম্প্রদায় সেই মহাপ্রলয়ংকর আঘাত ও মহাবিপদকে অস্বীকার করেছিল (কাযযাবাত ছামূদু ওয়া ‘অা-দুম বিলক্বা-রি‘আহ - kadhdhabat thamūdu wa-‘ādum bil-qāri‘ah)।",
    en: "The civilizations of Thamud and 'Ad denied the shattering cosmic catastrophe and pounding shock (bil-qāri‘ah).",
    lexicon: "الْقَارِعَةِ: the catastrophic concussive blast striking panic and physical rupture into existence.",
    core_bn: "সামূদ ও আদ জাতি সেই মহাবিপদকে অস্বীকার করেছিল।",
    core_en: "Thamud and 'Aad denied the Striking Calamity."
  },
  5: {
    bn: "অতঃপর ছামূদ সম্প্রদায়কে ধ্বংস করা হয়েছিল এক প্রচণ্ডতম সীমালঙ্ঘনকারী বজ্রনাদ ও বিস্ফোরণ দ্বারা (ফা-আম্মা- ছামূদু ফা-উহলিকূ বিত্ব-ত্বা-গিয়াহ - fa-ammā thamūdu fa-uhlikū biṭ-ṭāghiyah)।",
    en: "As for Thamud, they were utterly annihilated by a supersonic, overwhelming thunderous blast and shockwave (biṭ-ṭāghiyah).",
    lexicon: "الطَّاغِيَةِ: seismic acoustic rupture and concussive shockwave exceeding biological endurance thresholds.",
    core_bn: "অতঃপর সামূদ জাতিকে ধ্বংস করা হয়েছিল প্রচণ্ড বিস্ফোরণ দ্বারা।",
    core_en: "So as for Thamud, they were destroyed by the overpowering blast."
  },
  6: {
    bn: "আর ‘আদ সম্প্রদায়কে ধ্বংস করা হয়েছিল এক উন্মত্ত, প্রচণ্ড শীতল ও গর্জনশীল ঘূর্ণিঝড় দ্বারা (ওয়া আম্মা- ‘অা-দুন ফা-উহলিকূ বিরীহিন সারসারিন ‘অা-তিয়াহ - wa-ammā ‘ādun fa-uhlikū bi-rīḥin ṣarṣarin ‘ātiyah),",
    en: "And as for 'Ad, they were devastated by a howling, fiercely freezing, and unyielding cyclonic windstorm (bi-rīḥin ṣarṣarin ‘ātiyah),",
    lexicon: "صَرْصَرٍ عَاتِيَةٍ: high-velocity sub-zero gale force winds shattering atmospheric equilibrium.",
    core_bn: "আর আদ সম্প্রদায়কে ধ্বংস করা হয়েছিল তীব্র গর্জনশীল ঝড়ো হাওয়া দ্বারা,",
    core_en: "And as for 'Aad, they were destroyed by a screaming, violent wind"
  },
  7: {
    bn: "যা তিনি তাদের ওপর অবিরত নিয়োজিত রেখেছিলেন সাত রাত ও আট দিনব্যাপী (সাখখারাহা- ‘আলাইহিম সাব‘আ লায়া-লিঁও ওয়া ছামা-নিয়াতা আইয়্যা-মিন হুসূমা- - sakhkharahā ‘alayhim sab‘a layāliw wa-thamāniyata ayyāmin ḥusūmā); তখন তুমি সেই সম্প্রদায়কে দেখতে পেতে সেখানে মাটিতে লুটিয়ে পড়ে আছে, যেন তারা অন্তঃসারশূন্য উপড়ে ফেলা খেজুর গাছের গুঁড়ি (ফাতারাল ক্বাওমা ফীহা- সার‘আ- কা-আন্নাহুম আ‘জা-যু নাখলিন খা-বিয়াহ - fatara l-qawma fīhā ṣar‘ā ka-annahum a‘jāzu nakhlin khāwiyah)।",
    en: "Which He unleashed upon them for seven consecutive nights and eight days without interruption (ḥusūmā); so that you would have seen the people lying overturned therein as though they were hollow, uprooted trunks of fallen palm trees (a‘jāzu nakhlin khāwiyah).",
    lexicon: "حُسُومًا: relentlessly continuous, eradicating all resistance; أَعْجَازُ نَخْلٍ خَاوِيَةٍ: metaphor for decaying, hollow biological husks devoid of vital force.",
    core_bn: "যা তিনি টানা সাত রাত ও আট দিন তাদের ওপর চালু রেখেছিলেন; ফলে দেখতে পেতে তারা সেখানে যেন উপড়ে ফেলা খেজুর গাছের গুঁড়ির মতো পড়ে আছে।",
    core_en: "Which Allah imposed upon them for seven nights and eight days in succession, so you would see the people therein fallen as if they were hollow trunks of palm trees."
  },
  8: {
    bn: "তুমি কি তাদের কোনো অবশিষ্ট অস্তিত্ব দেখতে পাও (ফাহাল তারা- লাহুম মিম বা-ক্বিয়াহ - fahal tarā lahum mim bāqiyah)?",
    en: "Do you perceive of them any remaining remnant or trace whatsoever (fahal tarā lahum mim bāqiyah)?",
    lexicon: "بَاقِيَةٍ: absolute historical extinction leaving zero descendants.",
    core_bn: "আপনি কি তাদের কোনো অস্তিত্ব অবশিষ্ট দেখতে পান?",
    core_en: "Then do you see of them any remains?"
  },
  9: {
    bn: "আর ফেরাউন, তার পূর্ববর্তীরা এবং উল্টে দেওয়া জনপদসমূহও একই মহাপাপাচারে লিপ্ত হয়েছিল (ওয়া জা-আ ফির‘আওনু ওয়া মান ক্বাবলাহূ ওয়াল মু'তাফিকা-তু বিলখা-ত্বি'আহ - wa-jā’a fir‘awnu wa-man qablahū wal-mu’tafikātu bil-khāṭi’ah)।",
    en: "And Pharaoh and those before him and the overturned cities of Sodom committed systemic transgressions and moral outrages (bil-khāṭi’ah).",
    lexicon: "الْمُؤْتَفِكَاتُ: inverted geophysical civilizations overthrown for chronic corruption.",
    core_bn: "ফেরাউন, তার পূর্ববর্তীরা এবং উল্টে দেওয়া জনপদও পাপকাজে লিপ্ত ছিল।",
    core_en: "And there came Pharaoh and those before him and the overturned cities with sin."
  },
  10: {
    bn: "তারা তাদের প্রতিপালকের রাসূলের অবাধ্য হয়েছিল, ফলে তিনি তাদেরকে পাকড়াও করেছিলেন এক তীব্র ও মারাত্মক কঠোর পাকড়াওয়ে (ফা‘আসাও রাসূলা রাব্বিহিম ফা-আখাযাহুম আখযাতার রা-বিয়াহ - fa-‘aṣaw rasūla rabbihim fa-akhadhahum akhdhatar rābiyah)।",
    en: "And they disobeyed the messenger of their Sustainer, so He seized them with an escalating, catastrophic retribution (akhdhatar rābiyah).",
    lexicon: "أَخْذَةً رَّابِيَةً: severe exponential punishment swelling beyond all normal bounds.",
    core_bn: "তারা তাদের রবের রাসূলের অবাধ্য হলো, ফলে তিনি তাদের কঠোরভাবে পাকড়াও করলেন।",
    core_en: "And they disobeyed the messenger of their Lord, so He seized them with an exceeding seizure."
  },
  11: {
    bn: "নিশ্চয়ই যখন মহাপ্লাবনের পানি সকল সীমা অতিক্রম করে উথলে উঠেছিল (ইন্না- লাম্মা- ত্বাগাল মা-উ - innā lammā ṭagha l-mā’), তখন আমরা তোমাদের পূর্বপুরুষদের সেই চলমান নৌযানে আরোহণ করিয়ে রক্ষা করেছিলাম (হামালনা-কুম ফিল জা-রিয়াহ - ḥamalnākum fī l-jāriyah),",
    en: "Indeed, when the floodwaters rose violently and surged beyond all bounds (ṭagha l-mā’), We carried your ancestors safely upon the floating Ark (fil-jāriyah),",
    lexicon: "طَغَى الْمَاءُ: extreme hydrological deluge breaching topographical limits; الْجَارِيَةِ: the buoyant vessel navigating hydro-dynamic chaos.",
    core_bn: "যখন পানি উপচে উঠেছিল, তখন আমি তোমাদের নৌযানে আরোহণ করিয়েছিলাম,",
    core_en: "Indeed, when the water overflowed, We carried your ancestors in the sailing ship"
  },
  12: {
    bn: "যাতে আমরা এ ঘটনাটিকে তোমাদের জন্য এক চিরন্তন শিক্ষাপ্রদ স্মারক করে রাখি এবং সংরক্ষণকারী সচেতন কান তা ধারণ করে রাখে (লিনাজ‘আলাহা- লাকুম তাযকিরাতাঁও ওয়া তা‘ইয়াহা- উযুনুঁও ওয়া-‘ইয়াহ - linaj‘alahā lakum tadhkirataw wa-ta‘iyahā udhunuw wā‘iyah)।",
    en: "That We might make it a lasting reminder for you, and that conscious, retentive ears might absorb and retain it (udhunuw wā‘iyah).",
    lexicon: "أُذُنٌ وَاعِيَةٌ: analytical cognitive faculty actively processing historical evidence and ethical lessons.",
    core_bn: "যাতে একে তোমাদের জন্য এক স্মারক বানাই এবং ধারণকারী কান তা সংরক্ষণ করে।",
    core_en: "That We might make it for you a reminder and that a conscious ear would be conscious of it."
  },
  13: {
    bn: "অতঃপর যখন শিংগায় এক মহাপ্রলয়ংকর ফুৎকার দেওয়া হবে—মাত্র একটি একক ফুৎকার (ফা-ইযা- নুফিখা ফিস-সূরি নাফখাতুঁও ওয়া-হিদাহ - fa-idhā nufikha fī ṣ-ṣūri nafkhatuw wāḥidah),",
    en: "Then when the Trumpet of cosmic termination is blown with a single decisive blast (nafkhatuw wāḥidah),",
    lexicon: "نَفْخَةٌ وَاحِدَةٌ: single catastrophic acoustic/energetic vibration instantly shattering physical coherence.",
    core_bn: "অতঃপর যখন শিংগায় ফুঁ দেওয়া হবে—একটিমাত্র ফুঁ,",
    core_en: "Then when the Horn is blown with one blast"
  },
  14: {
    bn: "এবং পৃথিবী ও পর্বতমালাকে তাদের স্থান থেকে উৎক্ষিপ্ত করা হবে এবং মাত্র একটি একক আঘাতে তাদের চূর্ণ-বিচূর্ণ করে গুঁড়িয়ে দেওয়া হবে (ওয়া হুমিলাতিল আরদ্বু ওয়াল জিবা-লু ফাদুক্কাতা- দাক্কাতাঁও ওয়া-হিদাহ - wa-ḥumilati l-arḍu wal-jibālu fadukkatā dakkataw wāḥidah);",
    en: "And the earth and the tectonic mountains are lifted and pulverized with a single crushing collision and concussive shock (fadukkatā dakkataw wāḥidah);",
    lexicon: "دُكَّتَا دَكَّةً وَاحِدَةً: complete geophysical disaggregation into atomic and mineral dust in a single impact.",
    core_bn: "এবং পৃথিবী ও পাহাড়সমূহকে তুলে এক ধাক্কায় চূর্ণ-বিচূর্ণ করে দেওয়া হবে;",
    core_en: "And the earth and the mountains are lifted and crushed with a single blow -"
  },
  15: {
    bn: "সেদিন বাস্তবায়িত হবে সেই অবশ্যম্ভাবী মহাপ্রলয় (ফায়াওমা'ইযিঁও ওয়াক্বা‘অাতিল ওয়া-ক্বি‘আহ - fa-yawma’idhin waqa‘ati l-wāqi‘ah),",
    en: "Then on that Day the Inevitable Cosmic Event will occur (waqa‘ati l-wāqi‘ah),",
    lexicon: "الْوَاقِعَةُ: the definitive occurrence of universal entropy and ontological reality.",
    core_bn: "সেদিন ঘটবে সেই সংঘটিতব্য মহাঘটনা,",
    core_en: "Then on that Day, the Occurrence will occur,"
  },
  16: {
    bn: "এবং মহাজাগতিক আকাশ বিদীর্ণ ও ছিন্নভিন্ন হয়ে পড়বে, ফলে সেদিন তা হবে সম্পূর্ণ শক্তিহীন, ভঙ্গুর ও শিথিল (ওয়ানশাক্বক্বাতিস-সামা-উ ফাহিয়া ইয়াওমা'ইযিঁও ওয়া-হিয়াহ - wa-nshaqqati s-samā’u fa-hiya yawma’idhin wāhiyah),",
    en: "And the celestial fabric of the heavens will split apart, for on that Day it will be frail, structurally ruptured, and collapsing (wāhiyah),",
    lexicon: "وَاهِيَةٌ: stripped of structural cohesion, gravitational tensile strength, and equilibrium.",
    core_bn: "এবং আকাশ বিদীর্ণ হয়ে যাবে, ফলে সেদিন তা হবে শক্তিহীন ও ভঙ্গুর,",
    core_en: "And the heaven will split, for that Day it is frail."
  },
  17: {
    bn: "আর ফেরেশতামণ্ডলী অবস্থান করবে তার প্রান্তসীমায় (ওয়াল মালাকু ‘অালা- আরজা-য়িহা- - wal-malaku ‘alā arjā’ihā); আর তোমার প্রতিপালকের আরশ ও সার্বভৌম ক্ষমতার প্রতীককে সেদিন তাদের ঊর্ধ্বে বহন করবে আটজন ফেরেশতা (ওয়া ইয়াহমিলু ‘আরশা রাব্বিকা ফাওক্বাহুম ইয়াওমা'ইযিন ছামা-নিয়াহ - wa-yaḥmilu ‘arsha rabbika fawqahum yawma’idhin thamāniyah)।",
    en: "And the angels will be at its extremities and outer horizons (wal-malaku ‘alā arjā’ihā); and eight formidable entities will on that Day bear the Throne of your Sustainer above them (thamāniyah).",
    lexicon: "أَرْجَائِهَا: the spatial peripheries of collapsing spacetime; عَرْشَ رَبِّكَ: the cosmic nexus of absolute sovereign governance.",
    core_bn: "ফেরেশতারা থাকবে আকাশের প্রান্তে এবং আটজন ফেরেশতা সেদিন রবের আরশকে ঊর্ধ্বে বহন করবে।",
    core_en: "And the angels are at its edges. And there will bear the Throne of your Lord above them, that Day, eight [of them]."
  },
  18: {
    bn: "সেদিন তোমাদেরকে পুঙ্খানুপুঙ্খ হিসাবের জন্য পেশ করা হবে (ইয়াওমা'ইযিন তু‘রাদূন - yawma’idhin tu‘raḍūn); তোমাদের কোনো গোপন বিষয়ই আর গোপন থাকবে না (লা- তাখফা- মিনকুম খা-ফিয়াহ - lā takhfā minkum khāfiyah)।",
    en: "That Day you will be exhibited for comprehensive forensic inspection (tu‘raḍūn); not a single concealed secret of yours will remain hidden (lā takhfā minkum khāfiyah).",
    lexicon: "تُعْرَضُونَ: complete forensic transparency stripping all biological, cryptographic, and social secrecy.",
    core_bn: "সেদিন তোমাদের উপস্থিত করা হবে; তোমাদের কোনো গোপন বিষয়ই গোপন থাকবে না।",
    core_en: "That Day, you will be exhibited; not evident of you will be any concealment."
  },
  19: {
    bn: "অতঃপর যার আমলনামা ও রেকর্ড তার ডান হাতে দেওয়া হবে (ফা-আম্মা- মান ঊতিয়া কিতা-বাহূ বিইয়ামীনিহী - fa-ammā man ūtiya kitābahū bi-yamīnih), সে আনন্দে উৎফুল্ল হয়ে বলবে, ‘এসো, তোমরা আমার এই আমলনামা পড়ে দেখো (ফাইয়াক্বূলু হা-উমুক্বরা'ঊ কিতা-বিয়াহ - fa-yaqūlu hā’umu qra’ū kitābiyah)!",
    en: "Then as for one who is given his forensic record in his right hand (bi-yamīnih), he will exclaim with jubilation: 'Here! Come, read my record!' (hā’umu qra’ū kitābiyah).",
    lexicon: "كِتَابَهُ بِيَمِينِهِ: forensic record marked with approval, righteousness, and systemic vindication; هَاؤُمُ اقْرَءُوا: exuberant invitation to inspect verifiable evidence.",
    core_bn: "যার আমলনামা ডান হাতে দেওয়া হবে সে বলবে, ‘এই নাও, আমার আমলনামা পড়ে দেখো!’",
    core_en: "So as for he who is given his record in his right hand, he will say, 'Here, read my record!'"
  },
  20: {
    bn: "‘আমি তো নিশ্চিত বিশ্বাস রাখতাম যে আমাকে অবশ্যই আমার হিসাব ও ফয়সালার মুখোমুখি হতে হবে’ (ইন্নী যানানতু আন্নী মুলা-ক্বিন হিসা-বিয়াহ - innī ẓanantu annī mulāqin ḥisābiyah)।",
    en: "'Indeed, I was certain in conviction that I would inevitably encounter my final audit and accounting' (annī mulāqin ḥisābiyah).",
    lexicon: "مُلَاقٍ حِسَابِيَهْ: living with unwavering consciousness of moral accountability and forensic judgment.",
    core_bn: "‘আমি নিশ্চিত জানতাম যে আমাকে হিসাবের মুখোমুখি হতে হবে।’",
    core_en: "'Indeed, I was certain that I would be meeting my account.'"
  },
  21: {
    bn: "সুতরাং সে থাকবে পরম আনন্দ ও সন্তোষজনক জীবনে (ফাহুওয়া ফী ‘ঈশাতির রা-দ্বিয়াহ - fahuwa fī ‘īshatir rāḍiyah),",
    en: "So he will abide in a life of supreme felicity and joyous contentment (fī ‘īshatir rāḍiyah),",
    lexicon: "عِيشَةٍ رَّاضِيَةٍ: high-entropy to zero-entropy transition into optimal spiritual and somatic delight.",
    core_bn: "অতএব সে থাকবে সন্তোষজনক জীবনে,",
    core_en: "So he will be in a pleasant life -"
  },
  22: {
    bn: "সুউচ্চ ও মর্যাদাপূর্ণ উদ্যানে (ফী জান্নাতিন ‘অা-লিয়াহ - fī jannatin ‘āliyah),",
    en: "In a sublime, elevated garden of supreme status (fī jannatin ‘āliyah),",
    lexicon: "جَنَّةٍ عَالِيَةٍ: lofty celestial biosphere of limitless scope.",
    core_bn: "সুউচ্চ জান্নাতে,",
    core_en: "In an elevated garden,"
  },
  23: {
    bn: "যার ফলসমূহ ও নেয়ামতসমূহ থাকবে হাতের কাছেই অতি সন্নিকটে (ক্বুতূফুহা- দা-নিয়াহ - quṭūfuhā dāniyah)।",
    en: "Its fruit clusters hanging within effortless and immediate reach (quṭūfuhā dāniyah).",
    lexicon: "قُطُوفُهَا دَانِيَةٌ: instant effortless physical availability of sustenance.",
    core_bn: "যার ফলসমূহ থাকবে নাগালের মধ্যে।",
    core_en: "Its clusters of fruit hanging low and near."
  },
  24: {
    bn: "তাদের বলা হবে, ‘পরিপূর্ণ তৃপ্তি ও স্বাচ্ছন্দ্যের সাথে আহার ও পান করো (কুলূ ওয়াশরাবূ হানী'আম - kulū wash-rabū hanī’ā), বিগত দিনগুলোতে তোমরা যা অগ্রিম সঞ্চয় ও সম্পাদন করেছিলে তার প্রতিদানস্বরূপ’ (বিমা- আসলাফতুম ফিল আইয়্যা-মিল খা-লিয়াহ - bimā aslaftum fī l-ayyāmi l-khāliyah)।",
    en: "Eat and drink with wholesome satisfaction and joy (kulū wash-rabū hanī’ā) for all that you sent ahead in bygone days of worldly existence (bimā aslaftum fī l-ayyāmi l-khāliyah).",
    lexicon: "بِمَا أَسْلَفْتُمْ: the exact causal fruit of previous moral and ethical investments.",
    core_bn: "বলা হবে, ‘তৃপ্তির সাথে খাও ও পান করো অতীত দিনগুলোতে যা করেছিলে তার বিনিময়ে।’",
    core_en: "Eat and drink in satisfaction for what you put forth in the days past."
  },
  25: {
    bn: "আর যার আমলনামা তার বাম হাতে দেওয়া হবে (ওয়া আম্মা- মান ঊতিয়া কিতা-বাহূ বিশিমা-লিহী - wa-ammā man ūtiya kitābahū bi-shimālih), সে হাহাকার করে বলবে, ‘হায় আফসোস! আমাকে যদি আমার এই আমলনামা দেওয়াই না হতো (ফাইয়াক্বূলু ইয়া-লাইতানী লাম ঊতা কিতা-বিয়াহ - fa-yaqūlu yā-laytanī lam ūta kitābiyah)!",
    en: "But as for one who is given his forensic record in his left hand (bi-shimālih), he will lament in despair: 'Oh, would that I had never been given my record!' (yā-laytanī lam ūta kitābiyah).",
    lexicon: "بِشِمَالِهِ: index of moral failure, corruption, and systemic bankruptcy.",
    core_bn: "যার আমলনামা বাম হাতে দেওয়া হবে সে বলবে, ‘হায়, আমাকে যদি আমার আমলনামা না দেওয়া হতো!",
    core_en: "But as for he who is given his record in his left hand, he will say, 'Oh, I wish I had not been given my record'"
  },
  26: {
    bn: "‘এবং আমি যদি কখনই না জানতাম আমার হিসাব কী ছিল (ওয়া লাম আদরি মা- হিসা-বিয়াহ - wa-lam adri mā ḥisābiyah)!",
    en: "'And that I had never known what was my audit and account!' (wa-lam adri mā ḥisābiyah).",
    lexicon: "مَا حِسَابِيَهْ: terror of confronting undeniable quantified forensic guilt.",
    core_bn: "‘এবং আমি যদি না জানতাম আমার হিসাব কী!",
    core_en: "'And had not known what is my account.'"
  },
  27: {
    bn: "‘হায়! আমার সেই পার্থিব মৃত্যুই যদি আমার অস্তিত্বের চূড়ান্ত সমাপ্তি হতো (ইয়া-লাইতাহা- কা-নাতিল ক্বা-দ্বিয়াহ - yā-laytahā kānati l-qāḍiyah)!",
    en: "'Oh, would that my worldly death had been the definitive end of my consciousness!' (yā-laytahā kānati l-qāḍiyah).",
    lexicon: "الْقَاضِيَةَ: yearning for absolute annihilation rather than eternal conscious accountability.",
    core_bn: "‘হায়, মৃত্যুই যদি আমার শেষ অবস্থা হতো!",
    core_en: "'I wish my death had been an end of me.'"
  },
  28: {
    bn: "‘আমার সঞ্চিত ধন-সম্পদ আজ আমার কোনো কাজেই আসল না (মা- আগনা- ‘অান্নী মা-লিয়াহ - mā aghnā ‘annī māliyah);",
    en: "'My accumulated wealth has availed me nothing!' (mā aghnā ‘annī māliyah).",
    lexicon: "مَا أَغْنَىٰ: absolute collapse of purchasing power and material leverage in the divine court.",
    core_bn: "‘আমার ধন-সম্পদ আমার কোনো কাজে আসল না;",
    core_en: "'My wealth has not availed me.'"
  },
  29: {
    bn: "‘আমার সমুদয় কর্তৃত্ব ও আধিপত্য আমার থেকে চিরতরে বিনষ্ট হয়ে গেছে’ (হালাকা ‘অান্নী সুলত্বা-নিয়াহ - halaka ‘annī sulṭāniyah)!",
    en: "'Gone from me is all my authority, leverage, and power!' (halaka ‘annī sulṭāniyah).",
    lexicon: "هَلَكَ عَنِّي سُلْطَانِيَهْ: total evaporation of political power, status, and control.",
    core_bn: "‘আমার ক্ষমতাও ধ্বংস হয়ে গেছে!’",
    core_en: "'Gone from me is my authority.'"
  },
  30: {
    bn: "হুকুম দেওয়া হবে, ‘তাকে পাকড়াও করো এবং গলায় শৃংখল পরিয়ে দাও (খুযূহু ফাগুল্লূহ - khudhūhu fa-ghullūh),",
    en: "The command will issue: 'Seize him and bind him in chains of restraint!' (khudhūhu fa-ghullūh),",
    lexicon: "فَغُلُّوهُ: physical and energetic immobilization of the unrepentant tyrant.",
    core_bn: "বলা হবে, ‘তাকে ধরো এবং গলায় শৃঙ্খল পরাও,",
    core_en: "The angels will be told, 'Seize him and shackle him.'"
  },
  31: {
    bn: "‘অতঃপর তাকে নিক্ষেপ করো জাহান্নামের প্রজ্বলিত আগুনে (ছুম্মাল জাহীমা সাল্লূহ - thumma l-jaḥīma ṣallūh),",
    en: "'Then cast him into the blazing inferno to burn!' (thumma l-jaḥīma ṣallūh),",
    lexicon: "الْجَحِيمَ صَلُّوهُ: immersive exposure to catastrophic thermal retribution.",
    core_bn: "‘তারপর তাকে জাহান্নামে নিক্ষেপ করো,",
    core_en: "'Then into Hellfire drive him.'"
  },
  32: {
    bn: "‘তারপর তাকে বেঁধে ফেলো এমন এক শিকলে যার পরিমাপ হবে সত্তর হাত’ (ছুম্মা ফী সিলসিলাতিন যার‘উহা- সাব‘ঊনা যিরা-‘আন ফাসলুকূহ - thumma fī silsilatin dhar‘uhā sab‘ūna dhirā‘an fa-slukūh)।",
    en: "'Then bind him securely in a chain measuring seventy cubits in length!' (thumma fī silsilatin dhar‘uhā sab‘ūna dhirā‘an fa-slukūh).",
    lexicon: "سِلْسِلَةٍ ذَرْعُهَا سَبْعُونَ ذِرَاعًا: overwhelming dimensional restraint restricting all movement.",
    core_bn: "‘তারপর তাকে সত্তর হাত দীর্ঘ শিকলে বেঁধে ফেলো।’",
    core_en: "'Then into a chain whose length is seventy cubits insert him.'"
  },
  33: {
    bn: "নিশ্চয়ই সে মহান আল্লাহর প্রতি আন্তরিক বিশ্বাস স্থাপন করেনি (ইন্নাহূ কা-না লা- ইউ'মিনু বিল্লা-হিল ‘অাযীম - innahū kāna lā yu’minu billāhi l-‘aẓīm),",
    en: "Indeed, he persistently refused to believe in Allah, the Most Magnificent (lā yu’minu billāhi l-‘aẓīm),",
    lexicon: "لَا يُؤْمِنُ بِاللَّهِ الْعَظِيمِ: foundational epistemic arrogance rejecting the Ultimate Source of reality.",
    core_bn: "নিশ্চয়ই সে মহান আল্লাহর প্রতি ঈমান আনত না,",
    core_en: "Indeed, he did not used to believe in Allah, the Most Great,"
  },
  34: {
    bn: "এবং সে ক্ষুধার্ত ও অভাবগ্রস্তকে খাদ্যদানে উৎসাহিত করত না (ওয়া লা- ইয়াহুদ্দু ‘অালা- ত্বা‘অা-মিল মিসকীন - wa-lā yaḥuḍḍu ‘alā ṭa‘āmi l-miskīn)।",
    en: "Nor did he encourage or participate in feeding the destitute and vulnerable (wa-lā yaḥuḍḍu ‘alā ṭa‘āmi l-miskīn).",
    lexicon: "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ: systemic socio-economic apathy and refusal to alleviate human misery.",
    core_bn: "এবং অভাবীকে খাদ্যদানে উৎসাহ দিত না।",
    core_en: "Nor did he encourage the feeding of the poor."
  },
  35: {
    bn: "কাজেই আজ এখানে তার জন্য কোনো সহানুভূতিশীল অন্তরঙ্গ বন্ধু নেই (ফালাইসা লাহুল ইয়াওমা হা-হুনা- হামীম - fa-laysa lahu l-yawma hāhunā ḥamīm),",
    en: "So today he has no loyal, protective friend here (fa-laysa lahu l-yawma hāhunā ḥamīm),",
    lexicon: "حَمِيمٌ: intimate relational ally able to intercede or provide solace.",
    core_bn: "অতএব আজ এখানে তার কোনো অন্তরঙ্গ বন্ধু নেই,",
    core_en: "So there is not for him here this Day any devoted friend"
  },
  36: {
    bn: "আর ক্ষতের নিঃসৃত দূষিত পুঁজ ছাড়া তার কোনো খাদ্য নেই (ওয়া লা- ত্বা‘অা-মুন ইল্লা- মিন গিসলীন - wa-lā ṭa‘āmun illā min ghis-līn),",
    en: "Nor any food except the discharge of septic wounds (min ghis-līn),",
    lexicon: "غِسْلِينٍ: noxious repulsive discharges reflecting corrupt biological and spiritual deeds.",
    core_bn: "আর ক্ষতের পুঁজ ছাড়া তার কোনো খাদ্য নেই,",
    core_en: "Nor any food except from the discharge of wounds;"
  },
  37: {
    bn: "যা কেবল ইচ্ছাকৃত পথভ্রষ্ট অপরাধীরাই ভক্ষণ করবে (লা- ইয়া'কুলুহূ- ইল্লাল খা-ত্বি'ঊন - lā ya’kuluhū illā l-khāṭi’ūn)।",
    en: "None shall consume it except the deliberate, habitual wrongdoers (illā l-khāṭi’ūn).",
    lexicon: "الْخَاطِئُونَ: those who deliberately commit systemic injustices and transgressions.",
    core_bn: "অপরাধীরা ছাড়া অন্য কেউ তা খাবে না।",
    core_en: "None will eat it except the sinners."
  },
  38: {
    bn: "অতএব আমি শপথ করছি যা কিছু তোমরা চাক্ষুষ পর্যবেক্ষণ করো (ফালা- উক্বসিমু বিমা- তুবসিরূন - falā uqsimu bimā tubṣirūn),",
    en: "So nay! I swear by all that you visibly observe (falā uqsimu bimā tubṣirūn),",
    lexicon: "فَلَا أُقْسِمُ بِمَا تُبْصِرُونَ: solemn oath encompassing the manifest physical, macroscopic universe.",
    core_bn: "আমি শপথ করছি যা তোমরা দেখতে পাও,",
    core_en: "So I swear by what you see"
  },
  39: {
    bn: "এবং যা কিছু তোমরা দেখতে পাও না (ওয়া মা- লা- তুবসিরূন - wa-mā lā tubṣirūn),",
    en: "And by all that you cannot see in the unmanifest quantum and metaphysical domains (wa-mā lā tubṣirūn),",
    lexicon: "وَمَا لَا تُبْصِرُونَ: all subatomic, dark matter, cosmological, and transcendent unseen dimensions.",
    core_bn: "এবং যা তোমরা দেখতে পাও না,",
    core_en: "And what you do not see"
  },
  40: {
    bn: "নিশ্চয়ই এই কুরআন এক পরম সম্মানিত রাসূলের বহন করে আনা ঐশী বাণী (ইন্নাহূ লাক্বাওলু রাসূলিন কারীম - innahū la-qawlu rasūlin karīm);",
    en: "That indeed, this Quran is the authoritative speech conveyed by a noble, venerable Emissary (innahū la-qawlu rasūlin karīm);",
    lexicon: "قَوْلُ رَسُولٍ كَرِيمٍ: the divine transmission articulated faithfully by the noble angel Gabriel and the Prophet Muhammad.",
    core_bn: "নিশ্চয়ই এই কুরআন এক সম্মানিত রাসূলের বাণী;",
    core_en: "That indeed, the Qur'an is the word of a noble Messenger."
  },
  41: {
    bn: "এবং এটি কোনো কবির কাল্পনিক রচনা নয়; অথচ তোমরা খুব সামান্যই বিশ্বাস স্থাপন করো (ওয়া মা- হুওয়া বিক্বাওলি শা-‘ইর ক্বালীলাম মা- তু'মিনূন - wa-mā huwa bi-qawli shā‘ir qalīlam mā tu’minūn);",
    en: "And it is not the poetic fabrication of a poet; how little do you believe (wa-mā huwa bi-qawli shā‘irin qalīlam mā tu’minūn);",
    lexicon: "بِقَوْلِ شَاعِرٍ: subjective emotional verse; the Quran is objective divine ontological reality.",
    core_bn: "তা কোনো কবির কথা নয়, তোমরা খুব কমই বিশ্বাস করো;",
    core_en: "And it is not the word of a poet; little what you believe."
  },
  42: {
    bn: "কিংবা এটি কোনো গণকের ভবিষ্যদ্বাণী নয়; অথচ তোমরা খুব কমই শিক্ষা ও উপদেশ গ্রহণ করো (ওয়া লা- বিক্বাওলি কা-হিন ক্বালীলাম মা- তাযাক্কারূন - wa-lā bi-qawli kāhinin qalīlam mā tadhakkarūn)।",
    en: "Nor is it the utterance of a diviner or soothsayer; how little do you reflect and take heed (wa-lā bi-qawli kāhinin qalīlam mā tadhakkarūn).",
    lexicon: "بِقَوْلِ كَاهِنٍ: occult conjectures and vague prognostications of fortune-tellers.",
    core_bn: "এবং কোনো গণকের কথাও নয়, তোমরা খুব কমই উপদেশ গ্রহণ করো।",
    core_en: "Nor the word of a soothsayer; little what you remember."
  },
  43: {
    bn: "এটি সমগ্র বিশ্বজগতের প্রতিপালক আল্লাহর নিকট থেকে পর্যায়ক্রমে অবতীর্ণ (তানযীলুম মির রাব্বিল ‘অা-লামীন - tanzīlum mir rabbi l-‘ālamīn)।",
    en: "It is a revelation sent down from the Sustainer of all existence and the worlds (tanzīlum mir rabbi l-‘ālamīn).",
    lexicon: "تَنزِيلٌ مِّن رَّبِّ الْعَالَمِينَ: descending origin from the Sovereign Architect of all realities.",
    core_bn: "এটি বিশ্বজগতের রবের নিকট থেকে অবতীর্ণ।",
    core_en: "It is a revelation from the Lord of the worlds."
  },
  44: {
    bn: "আর সে নবী যদি নিজে বানিয়ে আমাদের নামে কোনো কথা রচনা করত (ওয়া লাও তাক্বাওওয়ালা ‘আলাইনা- বা‘দ্বাল আক্বা-ウィীল - wa-law taqawwala ‘alaynā ba‘ḍa l-aqāwīl),",
    en: "And if he had fabricated against Us any false statements whatsoever (wa-law taqawwala ‘alaynā ba‘ḍa l-aqāwīl),",
    lexicon: "تَقَوَّلَ عَلَيْنَا: fraudulent attribution of human speech to divine revelation.",
    core_bn: "সে যদি বানিয়ে আমার নামে কোনো কথা বলত,",
    core_en: "And if Muhammad had made up about Us some false sayings,"
  },
  45: {
    bn: "তবে আমরা অবশ্যই তাকে ডান হাতে পাকড়াও করতাম এবং চূড়ান্ত শক্তিতে দমিত করতাম (লা-আখাযনা- মিনহু বিলইয়ামীন - la-akhadhnā minhu bil-yamīn),",
    en: "We would have seized him with decisive power and sovereign force (la-akhadhnā minhu bil-yamīn),",
    lexicon: "بِالْيَمِينِ: seizing with undeniable absolute sovereignty and kinetic force.",
    core_bn: "আমি অবশ্যই তার ডান হাত ধরে পাকড়াও করতাম,",
    core_en: "We would have seized him by the right hand;"
  },
  46: {
    bn: "অতঃপর আমরা অবশ্যই তার জীবন-ধমনী ও হৃদপিণ্ডের প্রধান শিরা কেটে ছিন্নভিন্ন করে দিতাম (ছুম্মা লাক্বাত্বা‘না- মিনহুল ওয়াতীন - thumma la-qaṭa‘nā minhu l-watīn),",
    en: "Then We would have severed his vital aorta and life-artery (thumma la-qaṭa‘nā minhu l-watīn),",
    lexicon: "الْوَتِينَ: the principal cardiovascular aorta essential for biological survival.",
    core_bn: "তারপর অবশ্যই তার হৃদপিণ্ডের শিরা কেটে দিতাম,",
    core_en: "Then We would have cut from him the aorta."
  },
  47: {
    bn: "অতঃপর তোমাদের মধ্যে এমন কেউই থাকত না যে তাকে রক্ষা করতে প্রতিরোধ গড়ে তুলতে পারত (ফামা- মিনকুম মিন আহাদিন ‘আনহু হা-জিযীন - famā minkum min aḥadin ‘anhu ḥājizīn)।",
    en: "And none of you could have intervened to shield or protect him from Us (famā minkum min aḥadin ‘anhu ḥājizīn).",
    lexicon: "حَاجِزِينَ: establishing an impenetrable barrier against divine justice.",
    core_bn: "অতঃপর তোমাদের মধ্যে এমন কেউ ছিল না যে তাকে রক্ষা করতে পারত।",
    core_en: "And there is no one of you who could prevent Us from him."
  },
  48: {
    bn: "আর নিশ্চয়ই এই কুরআন মুত্তাকী ও সচেতনদের জন্য এক সার্বজনীন মহাজ্ঞান ও উপদেশ (ওয়া ইন্নাহূ লাতাযকিরাতুল লিলমুত্তাক্বীন - wa-innahū la-tadhkiratul lil-muttaqīn)।",
    en: "And indeed, this Quran is an illuminating reminder and source of wisdom for the reverent and conscious (la-tadhkiratul lil-muttaqīn).",
    lexicon: "تَذْكِرَةٌ لِّلْمُتَّقِينَ: cosmic catalyst awakening latent moral and intellectual consciousness in the upright.",
    core_bn: "আর নিশ্চয়ই এটি মুত্তাকীদের জন্য এক উপদেশ।",
    core_en: "And indeed, the Qur'an is a reminder for the righteous."
  },
  49: {
    bn: "আর আমরা অবশ্যই জানি যে তোমাদের মধ্যে কতক লোক একে অস্বীকার করবে (ওয়া ইন্না- লানা‘লামু আন্না মিনকুম মুকাযযিবীন - wa-innā la-na‘lamu anna minkum mukadhdhibīn)।",
    en: "And We certainly know that among you are persistent deniers and rejecters (anna minkum mukadhdhibīn).",
    lexicon: "مُكَذِّبِينَ: willful deniers resisting incontrovertible rational and moral evidence.",
    core_bn: "আমি অবশ্যই জানি যে তোমাদের মধ্যে কতক অস্বীকারকারী রয়েছে।",
    core_en: "And indeed, We know that among you are deniers."
  },
  50: {
    bn: "আর নিশ্চয়ই এই অস্বীকার কাফিরদের জন্য চরম আক্ষেপ ও অনুশোচনার কারণ হবে (ওয়া ইন্নাহূ লাহাসরাতুন ‘অালাল কা-ফিরীন - wa-innahū la-ḥasratun ‘ala l-kāfirīn)।",
    en: "And indeed, this rejection will be a cause of agonizing grief and irreparable regret for the disbelievers (la-ḥasratun ‘ala l-kāfirīn).",
    lexicon: "حَسْرَةً: intense psychological remorse upon witnessing the inescapable truth they mocked.",
    core_bn: "আর নিশ্চয়ই এটি কাফিরদের জন্য চরম আক্ষেপের কারণ হবে।",
    core_en: "And indeed, it will be an anguish upon the disbelievers."
  },
  51: {
    bn: "আর নিঃসন্দেহে এই কুরআন হলো অবিসংবাদিত ও পরম নিশ্চিত সত্য (ওয়া ইন্নাহূ লাহাক্বক্বুল ইয়াক্বীন - wa-innahū la-ḥaqqu l-yaqīn)।",
    en: "And indeed, it is the absolute, indisputable certainty of ultimate truth (la-ḥaqqu l-yaqīn).",
    lexicon: "حَقُّ الْيَقِينِ: the supreme epistemic state of indubitable, verifiable, experiential truth.",
    core_bn: "আর এটি নিশ্চিত সত্য।",
    core_en: "And indeed, it is the truth of certainty."
  },
  52: {
    bn: "অতএব তুমি তোমার মহান ও সুউচ্চ প্রতিপালকের নামের পবিত্রতা ও মহিমা ঘোষণা করো (ফাসাব্বিহ বিসমি রাব্বিকাল ‘অাযীম - fa-sabbiḥ bi-smi rabbika l-‘aẓīm)।",
    en: "So glorify and celebrate with sacred reverence the Name of your Sustainer, the Supreme and Magnificent (fa-sabbiḥ bi-smi rabbika l-‘aẓīm).",
    lexicon: "فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ: attuning conscious existence with the boundless transcendent majesty of the Creator.",
    core_bn: "অতএব আপনি আপনার মহান রবের নামের পবিত্রতা ঘোষণা করুন।",
    core_en: "So exalt the name of your Lord, the Most Great."
  }
};

updateSurah(69, s69);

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

const s68 = {
  1: {
    bn: "নূন (নূন - nūn); শপথ কলমের এবং যা কিছু তারা সারিবদ্ধভাবে লিপিবদ্ধ ও ধারণ করে (ওয়াল ক্বালামি ওয়া মা- ইয়াসতুরূন - wal-qalami wa-mā yasṭurūn);",
    en: "Nun (nūn). By the pen and the instruments of inscription, and whatever data and knowledge they record in lines (wal-qalami wa-mā yasṭurūn);",
    lexicon: "ن: mystical primordial letter; الْقَلَمِ: the foundational instrument of information storage and scientific recording; يَسْطُرُونَ: systematic inscription and codification of knowledge.",
    core_bn: "নূন; শপথ কলমের এবং যা তারা লিপিবদ্ধ করে।",
    core_en: "Nun. By the pen and what they write."
  },
  2: {
    bn: "তোমার প্রতিপালকের অনুগ্রহ ও প্রজ্ঞার বদৌলতে তুমি কোনোভাবেই অপ্রকৃতিস্থ বা মানসিক ভারসাম্যহীন নও (মা- আনতা বিনি‘মাতি রাব্বিকা বিমাজনূন - mā anta bi-ni‘mati rabbika bi-majnūn)।",
    en: "By the grace and cognitive favor of your Sustainer, you are by no means mentally deranged or deluded (mā anta bi-ni‘mati rabbika bi-majnūn).",
    lexicon: "بِمَجْنُونٍ: free from neuro-psychiatric delusion or cognitive distortion; guided by supreme divine clarity.",
    core_bn: "আপনার রবের অনুগ্রহে আপনি উন্মাদ নন।",
    core_en: "You are not, by the favor of your Lord, a madman."
  },
  3: {
    bn: "আর নিশ্চয়ই তোমার জন্য রয়েছে এক নিরবচ্ছিন্ন ও চিরন্তন পুরস্কার (ওয়া ইন্না লাকা লা-আজরান গাইরা মামনূন - wa-inna laka la-ajran ghayra mamnūn)।",
    en: "And indeed, for you is an unending, uninterrupted, and immense reward (la-ajran ghayra mamnūn).",
    lexicon: "غَيْرَ مَمْنُونٍ: continuous without cessation, diminution, or reproach.",
    core_bn: "নিশ্চয়ই আপনার জন্য রয়েছে অবিরাম পুরস্কার।",
    core_en: "And indeed, for you is an uninterrupted reward."
  },
  4: {
    bn: "আর নিঃসন্দেহে তুমি সর্বোত্তম ও সুমহান চারিত্রিক মর্যাদায় অধিষ্ঠিত (ওয়া ইন্নাকা লা‘অালা- খুলুক্বিন ‘অাযীম - wa-innaka la-‘alā khuluqin ‘aẓīm)।",
    en: "And indeed, you are established upon a sublime, monumental standard of moral character and ethical excellence (la-‘alā khuluqin ‘aẓīm).",
    lexicon: "خُلُقٍ عَظِيمٍ: supreme ethical architecture embodying justice, compassion, truth, and psychological equilibrium.",
    core_bn: "এবং আপনি অবশ্যই মহান চরিত্রের ওপর প্রতিষ্ঠিত।",
    core_en: "And indeed, you are of a great moral character."
  },
  5: {
    bn: "অতএব অচিরেই তুমি প্রত্যক্ষ করবে এবং তারাও দেখতে পাবে (ফাসাতুবসিরু ওয়া ইয়ুবসিরূন - fasatubṣiru wa-yubṣirūn),",
    en: "So you will soon see, and they too will perceive (fasatubṣiru wa-yubṣirūn),",
    lexicon: "فَسَتُبْصِرُ: imminent empirical and historical vindication of prophetic truth.",
    core_bn: "শীঘ্রই আপনি দেখবেন এবং তারাও দেখবে,",
    core_en: "So you will see and they will see,"
  },
  6: {
    bn: "তোমাদের মধ্যে কে প্রকৃত বিভ্রান্ত ও বিকারগ্রস্ত ছিল (বি-আইয়িকুমুল মাফতূন - bi-ayyikumu l-maftūn)।",
    en: "Which of you was truly afflicted with madness, trial, and cognitive delusion (bi-ayyikumu l-maftūn).",
    lexicon: "الْمَفْتُونُ: afflicted by psychological dementia, trial, or spiritual aberration.",
    core_bn: "তোমাদের কার মধ্যে বিকারগ্রস্ততা ছিল।",
    core_en: "Which of you is the afflicted by a devil."
  },
  7: {
    bn: "নিশ্চয়ই তোমার প্রতিপালক সম্যক পরিজ্ঞাত কে তাঁর সত্যের পথ থেকে বিচ্যুত হয়েছে (ইন্না রাব্বাকা হুওয়া আ‘লামু বিমান দ্বাল্লা ‘আন সাবীলিহী - inna rabbaka huwa a‘lamu bi-man ḍalla ‘an sabīlih); আর তিনিই সর্বাধিক অবগত কারা সৎপথের সঠিক অনুসারী (ওয়া হুওয়া আ‘লামু বিল-মুহতাদীন - wa-huwa a‘lamu bil-muhtadīn)।",
    en: "Indeed, your Sustainer knows best who has strayed from His path (ḍalla ‘an sabīlih), and He knows best who are the genuinely guided (bil-muhtadīn).",
    lexicon: "أَعْلَمُ بِالْمُهْتَدِينَ: absolute omniscience evaluating psychological motivations and adherence to truth.",
    core_bn: "আপনার রবই ভালো জানেন কে পথভ্রষ্ট হয়েছে এবং কে সঠিক পথে রয়েছে।",
    core_en: "Indeed, your Lord is most knowing of who has strayed from His way, and He is most knowing of the guided."
  },
  8: {
    bn: "অতএব তুমি সত্য অস্বীকারকারী অসত্যবাদীদের আনুগত্য কোরো না (ফালা- তুত্বি‘ইল মুকাযযিবীন - falā tuṭi‘i l-mukadhdhibīn)।",
    en: "So do not yield to or obey the persistent falsifiers and truth-deniers (falā tuṭi‘i l-mukadhdhibīn).",
    lexicon: "الْمُكَذِّبِينَ: systemic deniers of objective reality and prophetic ethics.",
    core_bn: "অতএব আপনি সত্য অস্বীকারকারীদের আনুগত্য করবেন না।",
    core_en: "Then do not obey the deniers."
  },
  9: {
    bn: "তারা কামনা করে যে তুমি যদি কিছুটা নমনীয় বা আপসকামী হও, তবে তারাও তোমার প্রতি নমনীয় হবে (ওয়াদ্দূ লাও তুদহিনু ফাইয়ুদহিনূন - waddū law tud’hinu fa-yud’hinūn)।",
    en: "They yearn that you would compromise and soften your stance, so that they too might soften and compromise their hostility (law tud’hinu fa-yud’hinūn).",
    lexicon: "تُدْهِنُ: ethical compromise, dilution of fundamental truth for political expediency.",
    core_bn: "তারা চায় আপনি আপস করুন তবে তারাও আপস করবে।",
    core_en: "They wish that you would soften in your position, so they would soften toward you."
  },
  10: {
    bn: "আর তুমি এমন কোনো ব্যক্তির অনুসরণ কোরো না যে কথায় কথায় শপথকারী ও চরিত্রহীন লাঞ্ছিত (ওয়া লা- তুত্বি‘ কুল্লা হাল্লা-ফিম মাহীন - wa-lā tuṭi‘ kulla ḥallāfim mahīn),",
    en: "And do not yield to any contemptible, habitual swearer of frivolous oaths (kulla ḥallāfim mahīn),",
    lexicon: "حَلَّافٍ مَّهِينٍ: compulsive oath-swearer masking ethical bankruptcy and deceit.",
    core_bn: "আপনি অনুসরণ করবেন না এমন ব্যক্তির যে কথায় কথায় শপথকারী ও হীন,",
    core_en: "And do not obey every worthless habitual swearer,"
  },
  11: {
    bn: "যে পেছনে অপবাদ রটনাকারী এবং পরনিন্দায় চুগলখোরি করে বেড়ায় (হাম্মাযিম মাশশা-য়িম বিনামীম - hammāzim mashshā’im bi-namīm),",
    en: "A habitual defamer, backbiter, and peddler of malicious slander and gossip (hammāzim mashshā’im bi-namīm),",
    lexicon: "هَمَّازٍ: character assassin mocking and defaming others; مَّشَّاءٍ بِنَمِيمٍ: malicious spreading of interpersonal discord.",
    core_bn: "যে পশ্চাতে নিন্দুক এবং চুগলখোরি করে বেড়ায়,",
    core_en: "Scorner, going about with malicious gossip,"
  },
  12: {
    bn: "কল্যাণকর কাজে চরম বাধাদানকারী, সীমালঙ্ঘনকারী ও ঘোর পাপাচারী (মান্না-‘ইল লিলখাইরি মু‘তাদিন আছীম - mannā‘il lil-khayri mu‘tadin athīm),",
    en: "A stubborn preventer of good, an aggressive transgressor, and an habitual sinner (mannā‘il lil-khayri mu‘tadin athīm),",
    lexicon: "مَنَّاعٍ لِّلْخَيْرِ: actively obstructing systemic charity, social progress, and equitable welfare.",
    core_bn: "কল্যাণকর কাজে বাধাদানকারী, সীমালঙ্ঘনকারী ও পাপাচারী,",
    core_en: "A preventer of good, an aggressive transgressor, and sinful,"
  },
  13: {
    bn: "নিষ্ঠুর ও রূঢ় স্বভাবের এবং তদুপরি জারজ ও কুখ্যাত ( ‘উতুল্লিম বা‘দা যা-লিকা যানীম - ‘utullim ba‘da dhālika zanīm),",
    en: "Cruel, arrogant, coarse in temperament, and notoriously base and intrusive ( ‘utullim ba‘da dhālika zanīm),",
    lexicon: "عُتُلٍّ: coarse, callous, and brutal demeanor; زَنِيمٍ: infamous for depravity and unprincipled aggression.",
    core_bn: "কঠোর স্বভাবের এবং তদুপরি কুখ্যাত,",
    core_en: "Cruel, moreover an illegitimate pretender,"
  },
  14: {
    bn: "কেবল এজন্য যে সে প্রচুর ধন-সম্পদ ও সন্তান-সন্ততির অধিকারী (আন কা-না যা- মা-লিঁও ওয়া বানীন - an kāna dhā māliw wa-banīn)।",
    en: "Just because he happens to possess abundant wealth and sons (an kāna dhā māliw wa-banīn).",
    lexicon: "ذَا مَالٍ وَبَنِينَ: intoxicated by material privilege and socio-political leverage.",
    core_bn: "শুধু এজন্য যে সে ধন-সম্পদ ও বহু সন্তানের মালিক।",
    core_en: "Because he is a possessor of wealth and children."
  },
  15: {
    bn: "যখন তার নিকট আমাদের সুস্পষ্ট আয়াতসমূহ তিলাওয়াত করা হয়, তখন সে উদ্ধত হয়ে বলে, ‘এগুলো তো পূর্ববর্তীদের রূপকথা বা কল্পকাহিনী মাত্র’ (ইযা- তুতলা- ‘আলাইহি আ-য়া-তুনা- ক্বা-লা আসা-ত্বীরুল আওয়ালীন - idhā tutlā ‘alayhi āyātunā qāla asāṭīru l-awwalīn)।",
    en: "When Our verses are recited unto him, he dismisses them with arrogance, saying: 'Fables and archaic myths of the ancients!' (asāṭīru l-awwalīn).",
    lexicon: "أَسَاطِيرُ الْأَوَّلِينَ: dismissing rigorous divine ontological truth as mere ancient mythology.",
    core_bn: "তার কাছে যখন আমার আয়াত তিলাওয়াত করা হয়, সে বলে ‘এ তো সেকালের রূপকথা।’",
    core_en: "When Our verses are recited to him, he says, 'Legends of the former peoples.'"
  },
  16: {
    bn: "আমরা অচিরেই তার নাসিকা ও অহংকারী মুখাবয়বে অপমানের স্থায়ী দাগ বা ব্র্যান্ড চিহ্নিত করে দেব (সানাসিমুহূ ‘অালাল খুরতূম - sanasimuhū ‘ala l-khurṭūm)।",
    en: "We shall soon brand him indelibly upon his snout and arrogant facial feature with public ignominy (sanasimuhū ‘ala l-khurṭūm).",
    lexicon: "سَنَسِمُهُ: forensic indelible branding; الْخُرْطُومِ: the snout, stripping human dignity from tyrannical oppressors.",
    core_bn: "আমি শীঘ্রই তার নাসিকায় স্থায়ী দাগ মেরে দেব।",
    core_en: "We will brand him upon the snout."
  },
  17: {
    bn: "নিশ্চয়ই আমরা তাদের পরীক্ষা করেছি যেমন পরীক্ষা করেছিলাম বাগানটির মালিকদেরকে (ইন্না- বালাইনা-হুম কামা- বালাইনা- আসহা-বাল জান্নাহ - innā balawnāhum kamā balawnā aṣḥāba l-jannah); যখন তারা শপথ করেছিল যে তারা ভোরেই তার ফসল আহরণ করবে (ইয আক্বসামূ লাইয়াসরিমুন্নাহা- মুসবিহীন - idh aqsamū la-yaṣrimunnahā muṣbiḥīn),",
    en: "Indeed, We have tested them as We tested the owners of the orchard (aṣḥāba l-jannah), when they swore an oath that they would surely harvest its fruits early at daybreak (la-yaṣrimunnahā muṣbiḥīn),",
    lexicon: "بَلَوْنَاهُمْ: systemic diagnostic trial of human wealth stewardship; لَيَصْرِمُنَّهَا: harvesting fruits to hoard selfishly away from the needy.",
    core_bn: "আমি তাদের পরীক্ষা করেছি যেমন পরীক্ষা করেছিলাম বাগানওয়ালাদের, যখন তারা কসম করেছিল ভোরেই ফসল কাটবে,",
    core_en: "Indeed, We have tried them as We tried the companions of the garden, when they swore to cut its fruit in the morning,"
  },
  18: {
    bn: "এবং তারা কোনো ব্যতিক্রম রাখেনি বা আল্লাহর ইচ্ছার ওপর ছেড়ে দেয়নি (ওয়া লা- ইয়াসতাছনূন - wa-lā yastathnūn)।",
    en: "Without making any reservation or saying 'if Allah wills' (wa-lā yastathnūn).",
    lexicon: "لَا يَسْتَثْنُونَ: failing to acknowledge divine sovereignty through In sha Allah or excluding the poor.",
    core_bn: "এবং তারা ‘ইনশাআল্লাহ’ বলেনি।",
    core_en: "Without making exception."
  },
  19: {
    bn: "অতঃপর তোমার প্রতিপালকের পক্ষ থেকে এক আকস্মিক বিপর্যয়কারী মহাজাগতিক অগ্নিঝড় তার ওপর আবর্তিত হলো (ফাতা-ফা ‘আলাইহা- ত্বা-ইফুম মির রাব্বিকা - fa-ṭāfa ‘alayhā ṭā’ifum mir rabbika), যখন তারা গভীর নিদ্রায় আচ্ছন্ন ছিল (ওয়া হুম না-ইমূন - wa-hum nā’imūn)।",
    en: "So a sudden catastrophic blight from your Sustainer swept over it (ṭā’ifum mir rabbika) while they were asleep (wa-hum nā’imūn).",
    lexicon: "طَائِفٌ مِّن رَّبِّكَ: sudden nocturnal atmospheric catastrophe, frost or fire consuming vegetation.",
    core_bn: "অতঃপর আপনার রবের পক্ষ থেকে এক বিপর্যয় তাতে ছড়িয়ে পড়ল যখন তারা ঘুমে ছিল।",
    core_en: "So there came upon the garden an affliction from your Lord while they were asleep."
  },
  20: {
    bn: "ফলে বাগানটি পুড়ে ছাই হয়ে ভস্মীভূত অন্ধকার রাতের মতো বিবর্ণ হয়ে গেল (ফা-আসবাহাত কাসসারীম - fa-aṣbaḥat kaṣ-ṣarīm)।",
    en: "And it became by morning like a charred and harvested wasteland stripped bare (kaṣ-ṣarīm).",
    lexicon: "كَالصَّرِيمِ: black, charred, totally stripped of agricultural productivity like dark night.",
    core_bn: "ফলে তা পুড়ে কালচে ভস্মে পরিণত হলো।",
    core_en: "And it became as though reaped."
  },
  21: {
    bn: "অতঃপর তারা প্রত্যুষে একে অন্যকে ডেকে বলল (ফাতানা-দাও মুসবিহীন - fa-tanādaw muṣbiḥīn),",
    en: "Then they called out to one another at daybreak (fa-tanādaw muṣbiḥīn):",
    lexicon: "فَتَنَادَوْا: morning summons driven by material greed.",
    core_bn: "সকালে তারা একে অন্যকে ডেকে বলল,",
    core_en: "And they called one another at morning,"
  },
  22: {
    bn: "‘যদি তোমরা ফল আহরণ করতে চাও, তবে সকাল সকাল তোমাদের ফসলের জমিতে চলো’ (আনিগদূ ‘অালা- হারছিকুম ইন কুনতুম সা-রিমীন - ani ghdū ‘alā ḥarthikum in kuntum ṣārimīn)।",
    en: "'Go early to your agricultural field if you intend to harvest!' (ani ghdū ‘alā ḥarthikum in kuntum ṣārimīn).",
    lexicon: "اغْدُوا: advance rapidly in early morning.",
    core_bn: "‘তোমরা যদি ফল কাটতে চাও তবে সকাল সকাল ক্ষেতে চলো।’",
    core_en: "'Go early to your crop if you would cut the fruit.'"
  },
  23: {
    bn: "অতঃপর তারা চলল এবং পরস্পরের মধ্যে ফিসফিস করে কথা বলতে লাগল (ফান্তালাক্বূ ওয়া হুম ইয়াতাখা-ফাতূন - fa-nṭalaqū wa-hum yatakhāfatūn),",
    en: "So they departed, whispering furtively to one another (yatakhāfatūn):",
    lexicon: "يَتَخَافَتُونَ: conspiratorial whispering to evade social responsibility.",
    core_bn: "অতঃপর তারা চুপিচুপি কথা বলতে বলতে রওনা হলো,",
    core_en: "So they set out, while lowering their voices,"
  },
  24: {
    bn: "‘আজ যেন কোনো নিঃস্ব ও অভাবগ্রস্ত ব্যক্তি কোনোভাবেই তোমাদের বাগানে প্রবেশ করতে না পারে’ (আল্লা- ইয়াদখুলান্নাহাল ইয়াওমা ‘আলাইকুম মিসকীন - allā yadkhulannahal-yawma ‘alaykum miskīn)।",
    en: "'No destitute pauper shall enter upon you there this day!' (allā yadkhulannahal-yawma ‘alaykum miskīn).",
    lexicon: "مِسْكِينٌ: the vulnerable destitute systematically deprived by hoarding elites.",
    core_bn: "‘আজ যেন কোনো অভাবী তোমাদের কাছে বাগানে ঢুকতে না পারে।’",
    core_en: "'No poor person will enter upon you today [within it].'"
  },
  25: {
    bn: "এবং তারা বঞ্চনা ও কঠোরতার সংকল্প নিয়ে ভোরে দ্রুত রওনা হলো (ওয়া গাদাও ‘অালা- হারদিন ক্বা-দিরীন - wa-ghadaw ‘alā ḥardin qādirīn)।",
    en: "And they went early, confident in their power to enforce their selfish restriction (wa-ghadaw ‘alā ḥardin qādirīn).",
    lexicon: "حَرْدٍ: spiteful stinginess and malicious intent to withhold rights.",
    core_bn: "এবং তারা বঞ্চিত করার সংকল্প নিয়ে ভোরে রওনা হলো।",
    core_en: "And they went early with determination, thinking themselves able."
  },
  26: {
    bn: "অতঃপর যখন তারা সেটিকে ধ্বংসপ্রাপ্ত অবস্থায় দেখল, তখন হতবাক হয়ে বলল, ‘নিশ্চয়ই আমরা পথ হারিয়ে ফেলেছি’ (ফালাম্মা- রাআওহা- ক্বা-লূ- ইন্না- লাদ্বা-ল্লূন - falammā ra’awhā qālū innā la-ḍāllūn)!",
    en: "Then when they saw it totally devastated, they cried out: 'Surely we have lost our way!' (innā la-ḍāllūn).",
    lexicon: "ضَالُّونَ: cognitive disarray, assuming they had arrived at the wrong coordinates.",
    core_bn: "যখন তারা বাগান দেখল তখন বলল, ‘আমরা নিশ্চয় পথ ভুলে এসেছি!’",
    core_en: "But when they saw it, they said, 'Indeed, we are lost;'"
  },
  27: {
    bn: "‘বরং আমরা তো সামগ্রিক উৎপাদন ও প্রাপ্তি থেকে সম্পূর্ণরূপে বঞ্চিত হয়ে পড়েছি’ (বাল নাহনু মাহরূমূন - bal naḥnu maḥrūmūn)।",
    en: "'Nay, rather we have been utterly ruined and deprived of all harvest!' (bal naḥnu maḥrūmūn).",
    lexicon: "مَحْرُومُونَ: stripped of wealth and ecological sustenance by divine retribution.",
    core_bn: "‘বরং আমরা বঞ্চিত হয়ে গেছি।’",
    core_en: "'Rather, we have been deprived.'"
  },
  28: {
    bn: "তাদের মধ্যে সবচেয়ে বিচক্ষণ ও পরিমিতিবোধসম্পন্ন ব্যক্তি বলল, ‘আমি কি তোমাদের বলিনি—কেন তোমরা আল্লাহর পবিত্রতা ও মহিমা ঘোষণা করো না’ (ক্বা-লা আওসাত্বুহুম আলাম আক্বুল লাকুম লাওলা- তুসাব্বিহূন - qāla awsaṭuhum alam aqul lakum lawlā tusabbiḥūn)?",
    en: "The most balanced and moderate among them said: 'Did I not tell you: Why do you not glorify Allah and acknowledge His sovereignty?' (lawlā tusabbiḥūn).",
    lexicon: "أَوْسَطُهُمْ: the most judicious, ethically centered individual in the group.",
    core_bn: "তাদের মধ্যে শ্রেষ্ঠ লোকটি বলল, ‘আমি কি তোমাদের বলিনি কেন তোমরা আল্লাহর মহিমা ঘোষণা করছ না?’",
    core_en: "The most moderate of them said, 'Did I not say to you, Why do you not exalt Allah?'"
  },
  29: {
    bn: "তারা বলল, ‘আমাদের প্রতিপালকের পবিত্রতা ও মহিমা ঘোষণা করছি! নিশ্চয়ই আমরা অন্যায়কারী ও সীমালঙ্ঘনকারী ছিলাম’ (ক্বা-লূ সুবহা-না রাব্বিনা- ইন্না- কুন্না- যা-লিমীন - qālū subḥāna rabbinā innā kunnā ẓālimīn)।",
    en: "They said: 'Glory be to our Sustainer! Indeed, we were unjust wrongdoers!' (innā kunnā ẓālimīn).",
    lexicon: "سُبْحَانَ رَبِّنَا: spontaneous repentance and ontological restitution.",
    core_bn: "তারা বলল, ‘আমাদের রবের মহিমা! নিশ্চয়ই আমরা যালেম ছিলাম।’",
    core_en: "They said, 'Exalted is our Lord! Indeed, we were wrongdoers.'"
  },
  30: {
    bn: "অতঃপর তারা একে অপরের মুখোমুখি হয়ে পরস্পরকে দোষারোপ করতে লাগল (ফা-আক্ববালা বা‘দ্বুহুম ‘অালা- বা‘দ্বিঁই ইয়াতালা-ওয়ামূন - fa-aqbala ba‘ḍuhum ‘alā ba‘ḍiy yatalāwamūn)।",
    en: "Then they turned toward one another, exchanging mutual recriminations and blame (yatalāwamūn).",
    lexicon: "يَتَلَاوَمُونَ: psychological projection of guilt among co-conspirators in defeat.",
    core_bn: "অতঃপর তারা একে অন্যের মুখোমুখি হয়ে পরস্পরকে দোষারোপ করতে লাগল।",
    core_en: "Then they approached one another, blaming each other."
  },
  31: {
    bn: "তারা বলল, ‘হায় আমাদের দুর্ভাগ্য! নিশ্চয়ই আমরা চরম অবাধ্য ও সীমালঙ্ঘনকারী ছিলাম’ (ক্বা-লূ ইয়া-ওয়াইলানা- ইন্না- কুন্না- ত্বা-গীন - qālū yā-waylanā innā kunnā ṭāghīn)।",
    en: "They cried: 'Woe to us! Indeed, we were insolently rebellious and transgressing all bounds!' (innā kunnā ṭāghīn).",
    lexicon: "طَاغِينَ: crossing all ethical and socio-economic limits.",
    core_bn: "তারা বলল, ‘হায় দুর্ভোগ আমাদের, আমরা ছিলাম অবাধ্য সীমালঙ্ঘনকারী!’",
    core_en: "They said, 'O woe to us; indeed we were transgressors.'"
  },
  32: {
    bn: "‘হতে পারে আমাদের প্রতিপালক এর পরিবর্তে আমাদের এর চেয়ে উত্তম বাগান দান করবেন; নিশ্চয়ই আমরা আমাদের প্রতিপালকের দিকেই বিনীতভাবে প্রত্যাবর্তনকারী’ ( ‘অাসা- রাব্বুনা- আইঁ ইউবদিালানা- খাইরাম মিনহা- ইন্না- ইলা- রাব্বিনা- রা-গিবূন - ‘asā rabbunā ay yubdilanā khayram minhā innā ilā rabbinā rāghibūn)।",
    en: "'Perhaps our Sustainer will substitute for us a garden better than it; indeed, unto our Sustainer do we turn with sincere yearning' (innā ilā rabbinā rāghibūn).",
    lexicon: "رَاغِبُونَ: desperate sincere longing directed to the Divine after vanity collapses.",
    core_bn: "‘সম্ভবত আমাদের রব এর চেয়ে উত্তম কিছু দেবেন; আমরা আমাদের রবের দিকেই মুখ ফেরাচ্ছি।’",
    core_en: "Perhaps our Lord will substitute for us [one] better than it. Indeed, we are toward our Lord desirous."
  },
  33: {
    bn: "পার্থিব শাস্তি এভাবেই নেমে আসে; আর পরকালের শাস্তি নিশ্চয়ই আরও বহুগুণে ভয়াবহ, যদি তারা তা জানত ও উপলব্ধি করত (কাযা-লিকাল ‘আযা-ব ওয়া লা‘আযা-বুল আ-খিরাতি আকবারু লাও কা-নূ ইয়া‘লামূন - kadhālika l-‘adhābu wa-la‘adhābu l-ākhirati akbaru law kānū ya‘lamūn)।",
    en: "Such is the earthly retribution; but the retribution of the Hereafter is far greater, if only they comprehended with rational awareness (law kānū ya‘lamūn).",
    lexicon: "الْعَذَابُ: earthly loss of ecological wealth as a warning of cosmic catastrophe.",
    core_bn: "শাস্তি এভাবেই আসে; আর পরকালের শাস্তি আরও বড় যদি তারা জানত!",
    core_en: "Such is the punishment; and the punishment of the Hereafter is greater, if they only knew."
  },
  34: {
    bn: "নিশ্চয়ই যারা মুত্তাকী ও সচেতন, তাদের জন্য তাদের প্রতিপালকের সান্নিধ্যে রয়েছে পরম নিয়ামতে পরিপূর্ণ জান্নাত (ইন্না লিলমুত্তাক্বীনা ‘ইনদা রাব্বিহিম জান্না-তিন-না‘ঈম - inna lil-muttaqīna ‘inda rabbihim jannāti n-na‘īm)।",
    en: "Indeed, for those conscious of their Sustainer are gardens of sublime bliss in the divine presence (jannāti n-na‘īm).",
    lexicon: "جَنَّاتِ النَّعِيمِ: ecological states of perpetual abundance and spiritual delight.",
    core_bn: "মুত্তাকীদের জন্য তাদের রবের কাছে রয়েছে নিয়ামতের জান্নাত।",
    core_en: "Indeed, for the righteous with their Lord are the Gardens of Pleasure."
  },
  35: {
    bn: "তবে কি আমরা আত্মসমর্পণকারী মুসলিমদেরকে পাপাচারী অপরাধীদের সমতুল্য গণ্য করব (আফানাজ‘আলুল মুসলিমীনা কালমুজরিমীন - a-fanaj‘alu l-muslimīna kal-mujrimīn)?",
    en: "Shall We then treat those who peacefully submit as though they were habitual criminals and corrupters (kal-mujrimīn)?",
    lexicon: "أَفَنَجْعَلُ الْمُسْلِمِينَ كَالْمُجْرِمِينَ: the fundamental ontological impossibility of moral equivalence between righteousness and crime.",
    core_bn: "আমি কি আত্মসমর্পণকারীদের অপরাধীদের মতো গণ্য করব?",
    core_en: "Then will We treat the Muslims like the criminals?"
  },
  36: {
    bn: "তোমাদের কী হয়েছে? তোমরা কীভাবে এমন অযৌক্তিক বিচার ও ফয়সালা করছ (মা- লাকুম কাইফা তাহকুমূন - mā lakum kayfa taḥkumūn)?",
    en: "What is wrong with you? How do you judge and evaluate with such flawed reasoning (kayfa taḥkumūn)?",
    lexicon: "كَيْفَ تَحْكُمُونَ: piercing critique of corrupted subjective jurisprudence.",
    core_bn: "তোমাদের কী হয়েছে? তোমরা কীভাবে বিচার করছ?",
    core_en: "What is [the matter with] you? How do you judge?"
  },
  37: {
    bn: "নাকি তোমাদের কাছে এমন কোনো প্রামাণিক কিতাব রয়েছে যাতে তোমরা অধ্যয়ন করো (আম লাকুম কিতা-বুন ফীহি তাদরুসূন - am lakum kitābun fīhi tadrusūn),",
    en: "Or do you possess an authoritative scripture wherein you study (kitābun fīhi tadrusūn),",
    lexicon: "كِتَابٌ فِيهِ تَدْرُسُونَ: epistemic challenge demanding empirical textual revelation.",
    core_bn: "তোমাদের কাছে কি কোনো কিতাব আছে যা তোমরা পড়ো,",
    core_en: "Or do you have a scripture in which you learn,"
  },
  38: {
    bn: "যে তাতে তোমাদের জন্য নিশ্চিত করা হয়েছে যা কিছু তোমরা নিজেদের ইচ্ছামতো বেছে নাও (ইন্না লাকুম ফীহি লামা- তাখাইয়্যারূন - inna lakum fīhi lamā takhayyarūn)?",
    en: "That in it you shall have whatever you choose according to your arbitrary whims (lamā takhayyarūn)?",
    lexicon: "تَخَيَّرُونَ: subjective cherry-picking without objective ethical foundation.",
    core_bn: "যে সেখানে তোমাদের জন্য তাই আছে যা তোমরা বেছে নাও?",
    core_en: "That indeed for you is whatever you choose?"
  },
  39: {
    bn: "নাকি আমাদের ওপর তোমাদের এমন কোনো অলঙ্ঘনীয় শপথ বা চুক্তি আছে যা কিয়ামত দিবস পর্যন্ত কার্যকর থাকবে—যে তোমরা যা দাবি ও ফয়সালা করবে তাই পাবে (আম লাকুম আইমা-নুন ‘আলাইনা- বা-লিগাতুন ইলা- ইয়াওমিল ক্বিয়া-মাতি ইন্না লাকুম লামা- তাহকুমূন - am lakum aymānun ‘alaynā bālighatun ilā yawmi l-qiyāmah)?",
    en: "Or do you hold solemn binding covenants from Us extending until the Day of Resurrection, that you will indeed have whatever you decree (lamā taḥkumūn)?",
    lexicon: "أَيْمَانٌ عَلَيْنَا بَالِغَةٌ: enforceable legal contract binding the Sovereign Creator.",
    core_bn: "নাকি কিয়ামত পর্যন্ত আমার ওপর তোমাদের কোনো চুক্তি রয়েছে যে তোমরা যা ইচ্ছা দাবি করবে?",
    core_en: "Or do you have oaths from Us binding until the Day of Resurrection that indeed for you is whatever you judge?"
  },
  40: {
    bn: "তুমি তাদের জিজ্ঞেস করো—তাদের মধ্যে কে এ দাবির জামিনদার বা নিশ্চয়তাদানকারী (সালহুম আইয়্যুহুম বিযা-লিকা যা‘ঈম - salhum ayyuhum bi-dhālika za‘īm)?",
    en: "Ask them which of them will stand guarantor and underwriter for such an absurd claim (bi-dhālika za‘īm)?",
    lexicon: "زَعِيمٌ: forensic guarantor or sponsor legally liable for truth claims.",
    core_bn: "তাদের জিজ্ঞেস করুন, এ দাবির কে জামিনদার?",
    core_en: "Ask them which of them, for that, is responsible."
  },
  41: {
    bn: "নাকি তাদের এমন কোনো অংশীদার উপাস্য আছে? থাকলে তারা যেন তাদের অংশীদারদের হাজির করে, যদি তারা সত্যবাদী হয়ে থাকে (আম লাহুম শুরাকা-উ ফালইয়াতূ বিশুরাকা-ইহিম ইন কা-নূ সা-দিক্বীন - am lahum shurakā’u falyatū bi-shurakā’ihim in kānū ṣādiqīn)।",
    en: "Or do they possess corporate partners and false deities? Then let them bring forth their associates, if they are truthful (falyatū bi-shurakā’ihim in kānū ṣādiqīn).",
    lexicon: "شُرَكَاءُ: illicit ontological associates fabricated against the One Absolute Creator.",
    core_bn: "নাকি তাদের শরিক উপাস্য আছে? থাকলে তাদের শরিকদের নিয়ে আসুক যদি সত্যবাদী হয়।",
    core_en: "Or do they have partners? Then let them bring their partners, if they should be truthful."
  },
  42: {
    bn: "যেদিন পায়ের গোছা উন্মোচিত হবে অর্থাৎ সত্যের চূড়ান্ত রূপ প্রকাশিত ও তীব্র সংকট ঘনীভূত হবে (ইয়াওমা ইয়ুকশাফু ‘আন সা-ক্বিঁও - yawma yukshafu ‘an sāq), এবং তাদেরকে সিজদা করার জন্য আহ্বান জানানো হবে, কিন্তু তারা তা করতে সক্ষম হবে না (ওয়া ইয়ুদ‘আওনা ইলাস-সুজূদি ফালা- ইয়াসতাত্বী‘ঊন - wa-yud‘awna ila s-sujūdi falā yastaṭī‘ūn);",
    en: "On the Day when the reality is laid bare in supreme cosmic intensity and all pretenses are stripped away (yawma yukshafu ‘an sāq), and they are summoned to prostrate before the Sovereign Truth, but they will be physically and structurally unable to do so (falā yastaṭī‘ūn);",
    lexicon: "يُكْشَفُ عَن سَاقٍ: classical Arabic idiom for extreme peril, cosmic crisis, and total stripping of concealment; لَا يَسْتَطِيعُونَ: neuromuscular and spiritual paralysis when rebellious vanity is shattered.",
    core_bn: "সেদিন সংকট তীব্র হবে এবং তাদের সিজদা করতে বলা হবে কিন্তু তারা সক্ষম হবে না।",
    core_en: "The Day the shin will be uncovered and they are invited to prostration but the disbelievers will not be able."
  },
  43: {
    bn: "তাদের দৃষ্টি অবনমিত থাকবে এবং তীব্র অপমান ও লাঞ্ছনা তাদের আচ্ছন্ন করবে (খা-শি‘আতান আবসা-রুহুম তারহাক্বুহুম যিল্লাহ - khāshi‘atan abṣāruhum tarhaquhum dhillah); অথচ যখন তারা সুস্থ ও নিরাপদ ছিল তখনই তাদের সিজদার দিকে আহ্বান করা হতো কিন্তু তারা তা প্রত্যাখ্যান করত (ওয়া ক্বাদ কা-নূ ইয়ুদ‘আওনা ইলাস-সুজূদি ওয়া হুম সা-লিমূন - wa-qad kānū yud‘awna ila s-sujūdi wa-hum sālimūn)।",
    en: "Their eyes will be downcast, and humiliation will envelop them completely (tarhaquhum dhillah); whereas they used to be called to prostrate while they were healthy, sound, and capable in their worldly life (wa-hum sālimūn).",
    lexicon: "خَاشِعَةً أَبْصَارُهُمْ: physiological and ocular signs of absolute guilt and defeat; وَهُمْ سَالِمُونَ: possessing neuro-muscular integrity and temporal opportunity which they arrogantly squandered.",
    core_bn: "তাদের দৃষ্টি অবনত থাকবে এবং লাঞ্ছনা গ্রাস করবে; অথচ যখন তারা সুস্থ ছিল তখনও তাদের সিজদা করতে ডাকা হতো।",
    core_en: "Their eyes humbled, humiliation will cover them. And they used to be invited to prostration while they were sound."
  },
  44: {
    bn: "অতএব আমাকে এবং যে ব্যক্তি এই বাণীকে মিথ্যা প্রতিপন্ন করে তাকে ছেড়ে দাও (ফাযারনী ওয়া মাইঁ ইউকাযযিবু বিহা-যাল হাদীছ - fadharnī wa-man yukadhdhibu bi-hādhā l-ḥadīth); আমরা তাদেরকে ধাপে ধাপে এমনভাবে ধ্বংসের দিকে নিয়ে যাব যা তারা ধারণাও করতে পারবে না (সানাসতাদরিজুহুম মিন হাইছু লা- ইয়া‘লামূন - sanastadrijuhum min ḥaythu lā ya‘lamūn)।",
    en: "So leave Me alone to deal with whoever denies this authoritative Discourse (fadharnī wa-man yukadhdhibu bi-hādhā l-ḥadīth); We shall entice them gradually toward ruin in stages through mechanisms they cannot perceive (sanastadrijuhum min ḥaythu lā ya‘lamūn).",
    lexicon: "سَنَسْتَدْرِجُهُم: systemic gradual entrapment through escalating material luxury masking existential vulnerability.",
    core_bn: "আমাকে ও এই বাণী অস্বীকারকারীদের ছেড়ে দিন; আমি তাদের অজ্ঞাতসারে ধীরে ধীরে ধ্বংসের দিকে নিয়ে যাব।",
    core_en: "So leave Me, with the one who denies this discourse. We will progressively lead them from where they do not know."
  },
  45: {
    bn: "আর আমি তাদের সময় ও অবকাশ প্রদান করছি (ওয়া উমলী লাহুম - wa-umlī lahum); নিশ্চয়ই আমার কৌশল ও পরিকল্পনা অতীব সুদৃঢ় ও অপ্রতিরোধ্য (ইন্না কাইদী মাতীন - inna kaydī matīn)।",
    en: "And I grant them temporal respite (wa-umlī lahum); indeed, My strategic planning and cosmic design are inexorable and firm (inna kaydī matīn).",
    lexicon: "أُمْلِي لَهُمْ: calibrated temporal deferral; كَيْدِي مَتِينٌ: insurmountable deterministic justice woven into the laws of cause and effect.",
    core_bn: "আমি তাদের অবকাশ দিচ্ছি; নিশ্চয়ই আমার কৌশল অত্যন্ত দৃঢ়।",
    core_en: "And I will give them time. Indeed, My plan is firm."
  },
  46: {
    bn: "তুমি কি তাদের কাছে কোনো আর্থিক পারিশ্রমিক দাবি করছ যার দেনার ভারে তারা ন্যুব্জ হয়ে পড়েছে (আম তাস'আলুহুম আজরান ফাহুম মিম মাগরামিম মুছক্বালূন - am tas’aluhum ajran fahum mim maghramim muthqalūn)?",
    en: "Or do you ask them for a financial fee so that they are overburdened with debt (mim maghramim muthqalūn)?",
    lexicon: "مَغْرَمٍ مُّثْقَلُونَ: burdened by financial taxation, showing the messengers preach without pecuniary self-interest.",
    core_bn: "আপনি কি তাদের কাছে কোনো পারিশ্রমিক চাইছেন যে তারা দেনার ভারে ন্যুব্জ?",
    core_en: "Or do you ask of them a payment, so they are by debt burdened down?"
  },
  47: {
    bn: "নাকি তাদের নিকট অদৃশ্য জগতের কোনো তথ্যভাণ্ডার রয়েছে যা থেকে তারা তা লিপিবদ্ধ করে (আম ‘ইনদাহুমুল গাইবু ফাহুম ইয়াকতুবূন - am ‘indahumu l-ghaybu fahum yaktubūn)?",
    en: "Or is the archive of the unseen realm in their possession, so that they can write it down with certainty (am ‘indahumu l-ghaybu fahum yaktubūn)?",
    lexicon: "الْغَيْبُ: the unmanifest reality beyond empirical access, reserved solely for the Divine.",
    core_bn: "নাকি তাদের কাছে অদৃশ্য জগতের জ্ঞান আছে যা তারা লিখে রাখে?",
    core_en: "Or is the unseen with them, so they write [it] down?"
  },
  48: {
    bn: "কাজেই তুমি তোমার প্রতিপালকের ফয়সালার জন্য দৃঢ়তার সাথে ধৈর্য ধারণ করো (ফাসবির লিহুকমি রাব্বিকা - fa-ṣbir li-ḥukmi rabbika) এবং মাছের সঙ্গী ইউনুসের মতো অধৈর্য হয়ো না (ওয়া লা- তাকুন কা-সা-হিবিল হূতি - wa-lā takun ka-ṣāḥibi l-ḥūt), যখন সে তীব্র ক্ষোভ ও যন্ত্রণায় রুদ্ধশ্বাসে কাতর হয়ে তাঁর প্রতিপালককে ডেকেছিল (ইয না-দা- ওয়া হুওয়া মাকযূম - idh nādā wa-huwa makẓūm)।",
    en: "So await with patient endurance for the decree of your Sustainer (fa-ṣbir li-ḥukmi rabbika), and be not impatient like the companion of the fish, Jonah (ka-ṣāḥibi l-ḥūt), when he called out while choked and suffocated with sorrow (wa-huwa makẓūm).",
    lexicon: "كَصَاحِبِ الْحُوتِ: the Prophet Yunus (Jonah) swallowed by the marine creature; مَكْظُومٌ: overwhelmed by restrained anguish and somatic distress.",
    core_bn: "আপনার রবের ফয়সালার জন্য ধৈর্য ধরুন এবং মাছের সঙ্গী ইউনুসের মতো হবেন না, যখন সে ক্ষোভে রুদ্ধশ্বাসে ডেকেছিল।",
    core_en: "Then be patient for the decision of your Lord and be not like the companion of the fish when he called out while he was distressed."
  },
  49: {
    bn: "তার প্রতিপালকের পক্ষ থেকে অনুগ্রহ যদি তার নিকট না পৌঁছাত (লাওলা- আন তাদা-রাকাহূ নি‘মাতুম মির রাব্বিহী - lawlā an tadārakahū ni‘matum mir rabbih), তবে সে অবশ্যই লাঞ্ছিত ও নিন্দিত অবস্থায় উন্মুক্ত মরুপ্রান্তরে নিক্ষিপ্ত হতো (লানুবিযা বিল-‘অারা-য়ি ওয়া হুওয়া মাযমূম - la-nubidha bil-‘arā’i wa-huwa madhmūm)।",
    en: "Had not grace and favor from his Sustainer reached him in time (lawlā an tadārakahū ni‘matum mir rabbih), he would have been cast onto the desolate barren shore condemned and disgraced (wa-huwa madhmūm).",
    lexicon: "تَدَارَكَهُ نِعْمَةٌ: timely divine intervention rescuing from physical and spiritual annihilation; بِالْعَرَاءِ: bare, exposed, vegetation-free coast.",
    core_bn: "তাঁর রবের অনুগ্রহ না পৌঁছালে তিনি নিন্দিত হয়ে খোলা তীরে নিক্ষিপ্ত হতেন।",
    core_en: "If not that a favor from his Lord overtook him, he would have been thrown onto the naked shore while he was censured."
  },
  50: {
    bn: "অতঃপর তার প্রতিপালক তাকে মনোনীত করলেন এবং তাকে পুণ্যবান সৎকর্মশীলদের অন্তর্ভুক্ত করে নিলেন (ফাজতাবা-হু রাব্বুহূ ফাজা‘আলাহূ মিনাস-সা-লিহীন - fa-jtabāhu rabbuhū fa-ja‘alahū mina ṣ-ṣāliḥīn)।",
    en: "So his Sustainer selected and restored him (fa-jtabāhu rabbuh), and placed him among the genuinely righteous (mina ṣ-ṣāliḥīn).",
    lexicon: "اجْتَبَاهُ: selective elevation and moral rehabilitation.",
    core_bn: "অতঃপর তাঁর রব তাঁকে মনোনীত করলেন এবং সৎকর্মশীলদের অন্তর্ভুক্ত করলেন।",
    core_en: "And his Lord chose him and made him of the righteous."
  },
  51: {
    bn: "আর সত্য অস্বীকারকারীরা যখনই এই উপদেশবাণী ও কুরআন শ্রবণ করে, তখন তারা তাদের তীব্র বিদ্বেষপূর্ণ দৃষ্টির আঘাতে যেন তোমাকে আছড়ে ফেলবে (ওয়া ইঁই ইয়াকা-দুল্লাযীনা কাফারূ লাইউযলিক্বূনাকা বি-আবসা-রিহিম লাম্মা- সামি‘উয-যিকরা - wa-in yakādu lladhīna kafarū la-yuzliqūnaka bi-abṣārihim lammā sami‘u dh-dhikr); আর তারা বলে, ‘সে তো নিশ্চিত এক উন্মাদ’ (ওয়া ইয়াক্বূলূনা ইন্নাহূ লামাজনূন - wa-yaqūlūna innahū la-majnūn)।",
    en: "And those who disbelieve would almost strike you down with their hostile, piercing glances when they hear the Reminding Quran (lamā sami‘u dh-dhikr), and they venomously allege: 'Indeed, he is surely mad!' (wa-yaqūlūna innahū la-majnūn).",
    lexicon: "لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ: intense hostile eye fixation seeking psychological demolition; الذِّكْرَ: the foundational Quranic reminder.",
    core_bn: "কাফিররা যখন কুরআন শোনে তখন তীব্র দৃষ্টিতে আপনাকে যেন ধরাশায়ী করবে এবং বলে ‘সে তো পাগল।’",
    core_en: "And indeed, those who disbelieve would almost make you slip with their eyes when they hear the message, and they say, 'Indeed, he is mad.'"
  },
  52: {
    bn: "অথচ এই কুরআন সমগ্র বিশ্বজগতের জন্য এক সার্বজনীন উপদেশ ও পথনির্দেশ ছাড়া আর কিছুই নয় (ওয়া মা- হুওয়া ইল্লা- যিকরুল লিল‘অা-লামীন - wa-mā huwa illā dhikrul lil-‘ālamīn)।",
    en: "Yet this Quran is nothing less than a universal reminder, an illuminating code of cosmic remembrance and guidance for all conscious worlds (wa-mā huwa illā dhikrul lil-‘ālamīn).",
    lexicon: "ذِكْرٌ لِّلْعَالَمِينَ: cosmic universal beacon of truth, consciousness, and moral reality for all humanity and existence.",
    core_bn: "অথচ এটি বিশ্বজগতের জন্য এক সার্বজনীন উপদেশ বৈ নয়।",
    core_en: "But it is not except a reminder to the worlds."
  }
};

updateSurah(68, s68);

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
// Surah 74: Al-Muddaththir (56 ayahs)
// ==========================================
const s74 = {
  1: {
    bn: "হে চাদরাবৃত মহামানব (ইয়া-আইয়ুহাল মুদ্দাসসির - yā-ayyuhā l-muddaththir)!",
    en: "O you enveloped in your mantle and cloaked in solemn duty (yā-ayyuhā l-muddaththir)!",
    lexicon: "الْمُدَّثِّرُ: cloaked in contemplative retirement before the active manifestation of universal mission.",
    core_bn: "হে চাদরাবৃত!",
    core_en: "O you who covers himself [with a garment],"
  },
  2: {
    bn: "উঠো এবং মানবজাতিকে সত্যের সুস্পষ্ট সতর্কবাণী প্রদান করো (ক্বুম ফা-আনযির - qum fa-andhir),",
    en: "Arise and deliver explicit, uncompromising warning unto humanity (qum fa-andhir),",
    lexicon: "قُمْ فَأَنذِرْ: divine imperative transitioning from contemplative solitude to decisive historical agency.",
    core_bn: "উঠুন এবং সতর্ক করুন,",
    core_en: "Arise and warn"
  },
  3: {
    bn: "আর তোমার প্রতিপালকের শ্রেষ্ঠত্ব ও সার্বজনীন মহিমা ঘোষণা করো (ওয়া রাব্বাকা ফাকাব্বির - wa-rabbaka fa-kabbir),",
    en: "And your Sustainer alone magnify and declare transcendent above all (wa-rabbaka fa-kabbir),",
    lexicon: "فَكَبِّرْ: proclaim absolute ontological greatness of the Creator alone.",
    core_bn: "এবং আপনার রবের শ্রেষ্ঠত্ব ঘোষণা করুন,",
    core_en: "And your Lord glorify"
  },
  4: {
    bn: "আর তোমার পোশাক-পরিচ্ছদ ও আত্মিক সত্তাকে পবিত্র ও নিষ্কলুষ রাখো (ওয়া ছিয়া-বাকা ফাত্বাহ্হির - wa-thiyābaka fa-ṭahhir),",
    en: "And keep your outer garments, behavior, and inner consciousness meticulously purified (wa-thiyābaka fa-ṭahhir),",
    lexicon: "فَطَهِّرْ: comprehensive somatic, moral, and psychological sanitation.",
    core_bn: "এবং আপনার পোশাক পবিত্র রাখুন,",
    core_en: "And your clothing purify"
  },
  5: {
    bn: "আর সমস্ত অপবিত্রতা, পাপাচার ও কুসংস্কারকে বর্জন করে চলো (ওয়ার-রুজযা ফাহজুর - war-rujza fahjur),",
    en: "And shun and stay entirely detached from all moral defilement, idolatry, and cognitive corruption (war-rujza fahjur),",
    lexicon: "الرُّجْزَ فَاهْجُرْ: categorical abandonment of ideological falsehood and behavioral depravity.",
    core_bn: "এবং অপবিত্রতা পরিহার করে চলুন,",
    core_en: "And uncleanliness avoid"
  },
  6: {
    bn: "আর অধিক প্রতিদানের প্রত্যাশায় কারও প্রতি কোনো অনুগ্রহ বা দান কোরো না (ওয়া লা- তামনুন তাসতাকছির - wa-lā tamnun tastakthir),",
    en: "And do not bestow favors or dispense charity seeking personal gain or worldly magnification (wa-lā tamnun tastakthir),",
    lexicon: "تَسْتَكْثِرُ: giving with calculation to extract greater economic or social returns.",
    core_bn: "এবং অধিক পাওয়ার আশায় কোনো দান করবেন না,",
    core_en: "And do not confer favor to acquire more"
  },
  7: {
    bn: "আর তোমার প্রতিপালকের সন্তুষ্টির উদ্দেশ্যে অবিচল ধৈর্য ধারণ করো (ওয়া লিরাব্বিকা ফাসবির - wa-li-rabbika fa-ṣbir)।",
    en: "And for the sake of your Sustainer, maintain steadfast, resolute patience (wa-li-rabbika fa-ṣbir).",
    lexicon: "فَاصْبِرْ: unyielding endurance anchored in devotion to the Sovereign Lord.",
    core_bn: "এবং আপনার রবের জন্য ধৈর্য ধারণ করুন।",
    core_en: "And for your Lord be patient."
  },
  8: {
    bn: "অতঃপর যখন সেই শিংগায় মহাবিপদ সংকেত ফুৎকার দেওয়া হবে (ফা-ইযা- নুক্বিরা ফিন-না-ক্বূর - fa-idhā nuqira fī n-nāqūr),",
    en: "Then when the Trumpet of cosmic termination is decisively sounded (nuqira fī n-nāqūr),",
    lexicon: "النَّاقُورِ: the acoustic/energetic trumpet initiating catastrophic universal reckoning.",
    core_bn: "অতঃপর যখন শিংগায় ফুঁ দেওয়া হবে,",
    core_en: "And when the trumpet is blown,"
  },
  9: {
    bn: "সেদিনটি হবে এক পরম সংকটময় ও কঠিন দিবস (ফাযা-লিকা ইয়াওমা'ইযিঁও ইয়াওমুন ‘আসির - fa-dhālika yawma’idhiw yawmun ‘asīr),",
    en: "That Day will be an intensely strenuous, severe, and catastrophic Day (yawmun ‘asīr),",
    lexicon: "يَوْمٌ عَسِيرٌ: a phase of insurmountable systemic reckoning.",
    core_bn: "সেদিনটি হবে এক অতি কঠিন দিন,",
    core_en: "That Day will be a difficult day"
  },
  10: {
    bn: "সত্য অস্বীকারকারী কাফিরদের জন্য যা কোনোভাবেই সহজসাধ্য হবে না ( ‘অালাল কা-ফিরীনা গাইরু ইয়াসীর - ‘ala l-kāfirīna ghayru yasīr)।",
    en: "For the truth-deniers, anything but easy or tolerable (ghayru yasīr).",
    lexicon: "غَيْرُ يَسِيرٍ: offering no mitigation or escape for rebellious entities.",
    core_bn: "কাফিরদের জন্য তা সহজ হবে না।",
    core_en: "For the disbelievers - not easy."
  },
  11: {
    bn: "আমাকে এবং সেই ব্যক্তিকে ছেড়ে দাও যাকে আমি একা সৃষ্টি করেছি (যারনী ওয়া মান খালাক্বতু ওয়াহীদা- - dharnī wa-man khalaqtu waḥīdā),",
    en: "Leave Me alone to deal with him whom I created solitary and companionless (dharnī wa-man khalaqtu waḥīdā),",
    lexicon: "وَحِيدًا: born alone without wealth, allies, or leverage, underscoring human vulnerability.",
    core_bn: "আমাকে ও তাকে ছেড়ে দিন যাকে আমি একা সৃষ্টি করেছি,",
    core_en: "Leave Me with the one I created alone"
  },
  12: {
    bn: "এবং যাকে আমি দান করেছিলাম বিপুল ও প্রভূত ধন-সম্পদ (ওয়া জা‘আলতু লাহূ মা-লাম মামদূদা- - wa-ja‘altu lahū mālam mamdūdā),",
    en: "And for whom I appointed extensive, abundant wealth and material resources (mālam mamdūdā),",
    lexicon: "مَالًا مَّمْدُودًا: vast sprawling economic assets and continuous revenues.",
    core_bn: "এবং যাকে আমি প্রচুর ধন-সম্পদ দিয়েছি,",
    core_en: "And to whom I granted extensive wealth"
  },
  13: {
    bn: "এবং সদা-উপস্থিত কর্মক্ষম ও প্রভাবশালী সন্তান-সন্ততি (ওয়া বানীনা শুহূদা- - wa-banīna shuhūdā),",
    en: "And prominent sons continually present by his side in status and solidarity (banīna shuhūdā),",
    lexicon: "شُهُودًا: influential sons providing immediate socio-political leverage.",
    core_bn: "এবং সর্বক্ষণ উপস্থিত সন্তানাদি দিয়েছি,",
    core_en: "And children present [with him]"
  },
  14: {
    bn: "এবং যার জন্য আমি সুযোগ ও প্রাচুর্যের পথ পুরোপুরি উন্মুক্ত ও সুগম করে দিয়েছিলাম (ওয়া মাহ্হাত্তু লাহূ তামহীদা- - wa-mahhadtu lahū tamhīdā),",
    en: "And for whom I smoothed and prepared life's avenues with limitless ease and comfort (tamhīdā),",
    lexicon: "مَهَّدتُّ لَهُ تَمْهِيدًا: clearing every socio-economic pathway for human thriving.",
    core_bn: "এবং যার জীবনকে আমি পুরোপুরি সুগম করে দিয়েছিলাম;",
    core_en: "And spread [everything] before him, easing [his life]."
  },
  15: {
    bn: "এরপরও সে লোভ ও আশা পোষণ করে যে আমি তাকে আরও বাড়িয়ে দেব (ছুম্মা ইয়াত্বমা‘উ আন আযীদ - thumma yaṭma‘u an azīd)!",
    en: "Yet after all that, he greedily aspires that I should increase him still more (an azīd)!",
    lexicon: "يَطْمَعُ أَنْ أَزِيدَ: unquenchable greed and pathological entitlement.",
    core_bn: "তবুও সে লোভ করে যে আমি তাকে আরও বাড়িয়ে দেব!",
    core_en: "Then he desires that I should add more."
  },
  16: {
    bn: "কখনোই নয়! নিশ্চয়ই সে আমাদের নিদর্শনাবলীর প্রতি চরম উদ্ধত ও শত্রুভাবাপন্ন ছিল (কাল্লা- ইন্নাহূ কা-না লি-আ-য়া-তিনা- ‘আনীদা- - kallā innahū kāna li-āyātinā ‘anīdā);",
    en: "By no means! Indeed, he has been stubbornly hostile and obstinately defiant toward Our signs (li-āyātinā ‘anīdā);",
    lexicon: "عَنِيدًا: arrogant rejection of empirical, rational, and divine evidence despite knowing truth.",
    core_bn: "কখনোই নয়! সে ছিল আমার নিদর্শনসমূহের চরম বিরুদ্ধাচরণকারী;",
    core_en: "No! Indeed, he has been toward Our verses obstinate."
  },
  17: {
    bn: "আমি অচিরেই তাকে এক অতীব দুঃসাধ্য ও শ্বাসরুদ্ধকর শাস্তির চড়াইয়ে আরোহণ করাব (সা-উরহিক্বুহূ সা‘ঊদা- - sa-urhiquhū ṣa‘ūdā)।",
    en: "I shall soon compel him to climb an insurmountable, exhausting, and agonizing summit of retribution (sa-urhiquhū ṣa‘ūdā).",
    lexicon: "صَعُودًا: a steep, relentless ascent of compounding torment stripping all stamina.",
    core_bn: "আমি শীঘ্রই তাকে এক দুঃসহ শাস্তির চড়াইয়ে চড়াব।",
    core_en: "I will cover him with arduous torment."
  },
  18: {
    bn: "নিশ্চয়ই সে ভেবেছিল এবং কুটিলভাবে পরিমাপ ও পরিকল্পনা করেছিল (ইন্নাহূ ফাক্কারা ওয়া ক্বাদ্দার - innahū fakkara wa-qaddar);",
    en: "Indeed, he deliberated, plotted, and calculated with malicious intent (fakkara wa-qaddar);",
    lexicon: "فَكَّرَ وَقَدَّرَ: perverse intellectual computation deployed to rationalize falsehood.",
    core_bn: "নিশ্চয়ই সে ভেবেছিল এবং এক কুটিল পরিকল্পনা করেছিল;",
    core_en: "Indeed, he thought and deliberated."
  },
  19: {
    bn: "অতএব ধ্বংস হোক সে! কীভাবে সে এমন কুৎসিত পরিকল্পনা করেছিল (ফাক্বুতিলা কাইফা ক্বাদ্দার - fa-qutila kayfa qaddar)?",
    en: "So ruined and cursed is he! How maliciously he calculated and planned (kayfa qaddar)?",
    lexicon: "فَقُتِلَ كَيْفَ قَدَّرَ: severe condemnation of intellectual perversion.",
    core_bn: "ধ্বংস হোক সে! কীভাবে সে এমন পরিকল্পনা করল?",
    core_en: "So may he be destroyed [for] how he deliberated."
  },
  20: {
    bn: "আবারও ধ্বংস হোক সে! কীভাবে সে এমন চক্রান্ত এঁটেছিল (ছুম্মা ক্বুতিলা কাইফা ক্বাদ্দার - thumma qutila kayfa qaddar)!",
    en: "Again, ruined and cursed is he! How wickedly he calculated (thumma qutila kayfa qaddar)!",
    lexicon: "ثُمَّ قُتِلَ: reiteration of absolute ethical and systemic condemnation.",
    core_bn: "আবারও ধ্বংস হোক সে! কীভাবে সে এমন চক্রান্ত করল!",
    core_en: "Then may he be destroyed [for] how he deliberated."
  },
  21: {
    bn: "অতঃপর সে পর্যবেক্ষণ করল ও দৃষ্টি নিক্ষেপ করল (ছুম্মা নাযারা - thumma naẓar),",
    en: "Then he surveyed his audience and deliberated further (thumma naẓar),",
    lexicon: "ثُمَّ نَظَرَ: theatrical socio-psychological pause seeking peer approval.",
    core_bn: "তারপর সে তাকাল,",
    core_en: "Then he considered [again];"
  },
  22: {
    bn: "তারপর সে ভ্রুকুটি করল এবং মুখ বিকৃত করল (ছুম্মা ‘আবাসা ওয়া বাসার - thumma ‘abasa wa-basar),",
    en: "Then he frowned with hostility and scowled in deep contempt (thumma ‘abasa wa-basar),",
    lexicon: "عَبَسَ وَبَسَرَ: neuro-facial manifestation of malice and haughty aversion.",
    core_bn: "তারপর ভ্রুকুটি করল ও মুখ বিকৃত করল,",
    core_en: "Then he frowned and scowled;"
  },
  23: {
    bn: "অতঃপর সে অহংকারে পৃষ্ঠপ্রদর্শন করল এবং মুখ ফিরিয়ে নিল (ছুম্মা আদবারা ওয়াসতাকবার - thumma adbara wa-stakbar),",
    en: "Then he turned his back in haughty defiance and magnified himself in pride (wa-stakbar),",
    lexicon: "أَدْبَرَ وَاسْتَكْبَرَ: turning away from truth under the sway of egotistical hubris.",
    core_bn: "তারপর পৃষ্ঠপ্রদর্শন করল এবং অহংকার করল,",
    core_en: "Then he turned back and was arrogant"
  },
  24: {
    bn: "এবং সে দাম্ভিক হয়ে বলল, ‘এ তো প্রাচীনকাল থেকে প্রচলিত জাদু ছাড়া আর কিছুই নয় (ফাক্বা-লা ইন হা-যা- ইল্লা- সিহরুইঁ ইউ'ছার - fa-qāla in hādhā illā siḥruy yu’thar);",
    en: "And he asserted: 'This is nothing but sorcery transmitted from the ancients (siḥruy yu’thar);",
    lexicon: "سِحْرٌ يُؤْثَرُ: dismissing empirical divine revelation as inherited psychological enchantment.",
    core_bn: "এবং বলল, ‘এ তো সেকালের জাদু ছাড়া কিছুই নয়;",
    core_en: "And said, 'This is not but magic imitated [from others].'"
  },
  25: {
    bn: "‘এ তো কেবল একজন সাধারণ মানুষেরই মনগড়া কথা’ (ইন হা-যা- ইল্লা- ক্বাওলুল বাশার - in hādhā illā qawlu l-bashar)!",
    en: "'This is nothing but the fabricated speech of a mere mortal human being' (qawlu l-bashar)!",
    lexicon: "قَوْلُ الْبَشَرِ: attempting to reduce divine transcendent revelation to mortal invention.",
    core_bn: "‘এ তো কেবল মানুষেরই কথা!’",
    core_en: "'This is not but the word of a human.'"
  },
  26: {
    bn: "আমি অচিরেই তাকে নিক্ষেপ করব ‘সাক্বার’ নামক লেলিহান জাহান্নামের অগ্নিগর্ভে (সা-উসলীহি সাক্বার - sa-uṣlīhi saqar)।",
    en: "I shall soon plunge him into Saqar, the blazing furnace of Hell (sa-uṣlīhi saqar).",
    lexicon: "سَقَرَ: a specific extreme dimension of intense thermal and informational disintegration.",
    core_bn: "আমি শীঘ্রই তাকে সাক্বারে নিক্ষেপ করব।",
    core_en: "I will drive him into Saqar."
  },
  27: {
    bn: "আর কিসে তোমাকে উপলব্ধি করাবে যে ‘সাক্বার’ কী (ওয়া মা- আদরা-কা মা- সাক্বার - wa-mā adrāka mā saqar)?",
    en: "And what will impart unto you the reality of what Saqar is (wa-mā adrāka mā saqar)?",
    lexicon: "وَمَا أَدْرَاكَ مَا سَقَرُ: transcendent interrogation indicating its unprecedented ontological severity.",
    core_bn: "আর কিসে আপনাকে জানাবে সাক্বার কী?",
    core_en: "And what can make you know what is Saqar?"
  },
  28: {
    bn: "তা কাউকে অবশিষ্টও রাখে না এবং কাউকে রেহাইও দেয় না (লা- তুবক্বী ওয়া লা- তাযার - lā tubqī wa-lā tadhar);",
    en: "It spares nothing and leaves nothing unconsumed (lā tubqī wa-lā tadhar);",
    lexicon: "لَا تُبْقِي وَلَا تَذَرُ: total thermodynamic consumption leaving no atomic remnant immune.",
    core_bn: "তা কাউকে রেহাই দেয় না এবং কাউকে ছেড়েও দেয় না;",
    core_en: "It lets nothing remain and leaves nothing [unburned],"
  },
  29: {
    bn: "যা মানুষের গায়ের চামড়া ও আকৃতিকে প্রচণ্ড উত্তাপে সম্পূর্ণ ঝলসে ও পরিবর্তন করে দেয় (লাওওয়া-হাতুল লিলবাশার - lawwāḥatul lil-bashar),",
    en: "Scorching, darkening, and violently altering the epidermal tissues of human flesh (lawwāḥatul lil-bashar),",
    lexicon: "لَوَّاحَةٌ لِّلْبَشَرِ: severe thermal ablation constantly altering and charring biological skins.",
    core_bn: "যা মানুষের ত্বককে ঝলসে বিবর্ণ করে দেয়,",
    core_en: "Blackening the skins."
  },
  30: {
    bn: "তার ওপর নিয়োজিত রয়েছে উনিশজন মহাশক্তিধর প্রহরী ( ‘আলাইহা- তিস‘আতা ‘আশার - ‘alayhā tis‘ata ‘ashar)।",
    en: "Over it are appointed nineteen formidable guardians and overseers (‘alayhā tis‘ata ‘ashar).",
    lexicon: "تِسْعَةَ عَشَرَ: a precise numerical coefficient of custodial entities governing the dimensional barrier.",
    core_bn: "তার ওপর নিয়োজিত রয়েছে উনিশজন প্রহরী।",
    core_en: "Over it are nineteen [angels]."
  },
  31: {
    bn: "আর আমরা জাহান্নামের প্রহরী হিসেবে কেবলমাত্র ফেরেশতাদেরই নিযুক্ত করেছি (ওয়া মা- জা‘আলনা- আসহা-বান না-রি ইল্লা- মালা-য়িকাতান - wa-mā ja‘alnā aṣḥāba n-nāri illā malā’ikah); আর তাদের এই সংখ্যাটিকে আমরা নির্ধারণ করেছি কেবল সত্য অস্বীকারকারীদের জন্য এক মহাপরীক্ষা স্বরূপ (ওয়া মা- জা‘আলনা- ‘ইদ্দাতাহুম ইল্লা- ফিতনাতাল লিল্লাযীনা কাফারূ - wa-mā ja‘alnā ‘iddatahhum illā fitnatal lilladhīna kafarū), যাতে কিতাবধারীরা দৃঢ় বিশ্বাস লাভ করে (লিইয়াসতাইক্বিনাল্লাযীনা ঊতুল কিতা-বা - li-yastayqina lladhīna ūtu l-kitāb), এবং যারা ঈমান এনেছে তাদের ঈমান আরও বৃদ্ধি পায় (ওয়া ইয়াযদা-দাল্লাযীনা আ-মানূ- ঈমা-নান - wa-yazdāda lladhīna āmanū īmānā), আর কিতাবধারী ও মুমিনগণ যেন কোনো সন্দেহে পতিত না হয় (ওয়া লা- ইয়ারতা-বাল্লাযীনা ঊতুল কিতা-বা ওয়াল মু'মিনূনা - wa-lā yartāba lladhīna ūtu l-kitāba wal-mu’minūn), আর যাদের অন্তরে ব্যাধি রয়েছে তারা এবং সত্য অস্বীকারকারী কাফিররা যেন বলে: ‘আল্লাহ এই সংখ্যা ও দৃষ্টান্ত দিয়ে কী বোঝাতে চেয়েছেন’ (ওয়া লিয়াক্বূলাল্লাযীনা ফী ক্বুলূবিহিম মারাদুঁও ওয়াল কা-ফিরূনা মা-যা- আরা-দাল্লা-হু বিহা-যা- মাছালা- - wa-li-yaqūla lladhīna fī qulūbihim maraḍuw wal-kāfirūna mādhā arādallāhu bi-hādhā mathalā)? এভাবেই আল্লাহ যাকে ইচ্ছা বিভ্রান্তিতে রাখেন এবং যাকে ইচ্ছা সঠিক পথ প্রদর্শন করেন (কাযা-লিকা ইউদ্বিল্লুল্লা-হু মাইঁ ইয়াশা-উ ওয়া ইয়াহদী মাইঁ ইয়াশা- - kadhālika yuḍillullāhu may yashā’u wa-yahdī may yashā’); আর তোমার প্রতিপালকের বাহিনীসমূহের সৈন্যসংখ্যা তিনি ব্যতীত আর কেউই জানে না (ওয়া মা- ইয়া‘লামু জুনূদা রাব্বিকা ইল্লা- হু - wa-mā ya‘lamu junūda rabbika illā hū); আর এটি মানবজাতির জন্য এক চিরন্তন উপদেশ ও স্মারক ছাড়া কিছুই নয় (ওয়া মা- হিয়া ইল্লা- যিকরা- লিলবাশার - wa-mā hiya illā dhikrā lil-bashar)।",
    en: "And We have appointed none but angels as keepers of the Fire; and We have made their number only as a diagnostic trial for those who disbelieve—that those given the Scripture may be convinced of certainty, and those who believe may increase in faith, and that the people of the Scripture and the believers may not doubt; and that those in whose hearts is disease and the disbelievers may ask: 'What does Allah intend by this number as an example?' Thus does Allah leave to stray whom He wills and guide whom He wills. And none knows the hosts of your Sustainer except Him; and this is nothing less than a universal reminder for all humanity (dhikrā lil-bashar).",
    lexicon: "فِتْنَةً لِّلَّذِينَ كَفَرُوا: numerical diagnostic separating sincere rational inquiry from cynical mockery; جُنُودَ رَبِّكَ: limitless cosmic forces, angelic hosts, and physical laws known solely to divine omniscience.",
    core_bn: "আমি আগুনের প্রহরী কেবল ফেরেশতাদের বানিয়েছি এবং তাদের সংখ্যাকে কাফিরদের জন্য পরীক্ষা বানিয়েছি যাতে কিতাবিরা নিশ্চিত হয় ও মুমিনদের ঈমান বাড়ে; আপনার রবের বাহিনী কেবল তিনিই জানেন এবং এটি মানুষের জন্য এক উপদেশ।",
    core_en: "And We have not made the keepers of the Fire except angels. And We have not made their number except as a trial for those who disbelieve..."
  },
  32: {
    bn: "কখনোই নয়! শপথ উজ্জ্বল চাঁদের (কাল্লা- ওয়াল ক্বামার - kallā wal-qamar),",
    en: "Nay! By the illuminating moon (wal-qamar),",
    lexicon: "وَالْقَمَرِ: swearing by the orbital satellite reflecting celestial light.",
    core_bn: "কখনোই নয়! শপথ চাঁদের,",
    core_en: "No! By the moon"
  },
  33: {
    bn: "এবং রাতের, যখন তা অপসৃত ও বিদায় নেয় (ওয়াল লাইলি ইয আদবার - wal-layli idh adbar),",
    en: "And by the night when it retreats and withdraws (wal-layli idh adbar),",
    lexicon: "إِذْ أَدْبَرَ: the dynamic transition of planetary shadow and nocturnal recession.",
    core_bn: "এবং রাতের, যখন তা চলে যায়,",
    core_en: "And [by] the night when it departs"
  },
  34: {
    bn: "এবং প্রভাতের, যখন তা আলোকোজ্জ্বল হয়ে উদ্ভাসিত হয় (ওয়াস-সুবহি ইযা- আসফার - waṣ-ṣubḥi idhā asfar),",
    en: "And by the morning dawn as it radiates and shines forth (idhā asfar),",
    lexicon: "إِذَا أَسْفَرَ: the scattering of solar photons dispersing atmospheric darkness.",
    core_bn: "এবং সকালের, যখন তা আলোকিত হয়;",
    core_en: "And [by] the morning when it brightens,"
  },
  35: {
    bn: "নিশ্চয়ই এই জাহান্নাম ও মহাপ্রলয় হলো মহাবিপদসমূহের অন্যতম একটি মহাঘটনা (ইন্নাহা- লা-ইহদাল কুবার - innahā la-iḥda l-kubar),",
    en: "Indeed, it is surely one of the greatest and most monumental cosmic realities (la-iḥda l-kubar),",
    lexicon: "إِحْدَى الْكُبَرِ: a monumentally significant reality among universal disruptions.",
    core_bn: "নিশ্চয়ই তা মহা বিপদগুলোর অন্যতম;",
    core_en: "Indeed, the Fire is of the greatest [afflictions]"
  },
  36: {
    bn: "সমগ্র মানবজাতির জন্য এক সুস্পষ্ট সতর্কবার্তা (নাযীরাল লিলবাশার - nadhīral lil-bashar),",
    en: "A clear, profound warning unto all human beings (nadhīral lil-bashar),",
    lexicon: "نَذِيرًا لِّلْبَشَرِ: universal ethical warning spanning all human epochs.",
    core_bn: "মানবজাতির জন্য এক সতর্কবার্তা,",
    core_en: "As a warning to humanity -"
  },
  37: {
    bn: "তোমাদের মধ্যে যে ব্যক্তি সত্য ও সৎকর্মে অগ্রগামী হতে চায় কিংবা পিছিয়ে থাকতে চায় তার জন্য (লিমান শা-আ মিনকুম আইঁ ইয়াতাক্বাদ্দামা আও ইয়াতা'আখ্খার - liman shā’a minkum ay yataqaddama aw yata’akhkhar)।",
    en: "For whoever among you chooses to advance forward in righteousness or choose to lag behind in moral decay (ay yataqaddama aw yata’akhkhar).",
    lexicon: "يَتَقَدَّمَ أَوْ يَتَأَخَّرَ: human existential agency: there is no moral neutrality; one either progresses or retrogresses.",
    core_bn: "তোমাদের যে এগিয়ে যেতে চায় অথবা পিছিয়ে থাকতে চায় তার জন্য।",
    core_en: "To whoever will among you to proceed or stay behind."
  },
  38: {
    bn: "প্রত্যেক ব্যক্তিই তার নিজ কৃতকর্মের দায়ে আবদ্ধ ও বন্ধকস্বরূপ (কুল্লু নাফসিঁম বিমা- কাসাবাত রাহীনাহ - kullu nafsim bimā kasabat rahīnah),",
    en: "Every conscious human soul is held hostage to its own earned deeds and moral liabilities (kullu nafsim bimā kasabat rahīnah),",
    lexicon: "رَهِينَةٌ: held in escrow or pledge, bound by the deterministic consequences of its actions.",
    core_bn: "প্রত্যেক ব্যক্তি তার কৃতকর্মের দায়ে বন্ধক;",
    core_en: "Every soul, for what it has earned, will be retained"
  },
  39: {
    bn: "কেবল ডান পাশের পুণ্যবান সৌভাগ্যশালীরা ব্যতীত (ইল্লা- আসহা-বাল ইয়ামীন - illā aṣḥāba l-yamīn);",
    en: "Except the redeemed companions of the right hand (aṣḥāba l-yamīn);",
    lexicon: "أَصْحَابَ الْيَمِينِ: the righteous liberated through faith, charity, and ethical alignment.",
    core_bn: "ডানদিকের লোকেরা ছাড়া;",
    core_en: "Except the companions of the right,"
  },
  40: {
    bn: "তারা জান্নাতের সুরম্য উদ্যানে অবস্থান করবে এবং পরস্পরকে জিজ্ঞাসাবাদ করবে (ফী জান্না-তিঁই ইয়াতাসা-আলূন - fī jannātiy yatasā’alūn),",
    en: "They will be in gardens of bliss, inquiring among themselves (fī jannātiy yatasā’alūn),",
    lexicon: "يَتَسَاءَلُونَ: mutual forensic reflection and conversation across celestial vistas.",
    core_bn: "তারা জান্নাতে থাকবে এবং পরস্পরে জিজ্ঞাসা করবে,",
    core_en: "[Who will be] in gardens, questioning each other"
  },
  41: {
    bn: "সেই পাপাচারী অপরাধীদের সম্পর্কে ( ‘অানিল মুজরিমীন - ‘ani l-mujrimīn),",
    en: "Concerning the condition of the persistent criminals and transgressors ( ‘ani l-mujrimīn):",
    lexicon: "الْمُجْرِمِينَ: willful violators of divine and universal laws.",
    core_bn: "অপরাধীদের সম্পর্কে:",
    core_en: "About the criminals,"
  },
  42: {
    bn: "তারা তাদের জিজ্ঞেস করবে: ‘কিসে তোমাদেরকে এই ‘সাক্বার’ নামক আগুনে নিক্ষেপ করল’ (মা- সালাকাকুম ফী সাক্বার - mā salakakum fī saqar)?",
    en: "They will ask them: 'What drove and dragged you into the furnace of Saqar?' (mā salakakum fī saqar).",
    lexicon: "مَا سَلَكَكُمْ: the causal chain of behaviors terminating in retributive combustion.",
    core_bn: "‘কিসে তোমাদের সাক্বারে নিয়ে গেল?’",
    core_en: "[And asking them], 'What put you into Saqar?'"
  },
  43: {
    bn: "তারা বলবে: ‘আমরা সালাত আদায়কারী ও একনিষ্ঠ আনুগত্যকারীদের অন্তর্ভুক্ত ছিলাম না (ক্বা-লূ লাম নাকু মিনাল মুসাল্লীন - qālū lam naku mina l-muṣallīn),",
    en: "They will reply: 'We were not among those who established prayer and maintained divine connection (lam naku mina l-muṣallīn),",
    lexicon: "الْمُصَلِّينَ: individuals maintaining vertical spiritual synchronization with the Creator.",
    core_bn: "তারা বলবে, ‘আমরা সালাত আদায়কারী ছিলাম না,",
    core_en: "They will say, 'We were not of those who prayed,'"
  },
  44: {
    bn: "‘এবং আমরা নিঃস্ব ও অভাবগ্রস্তকে খাদ্যদানে অংশগ্রহণ করতাম না (ওয়া লাম নাকু নুত্ব‘ইমুল মিসকীন - wa-lam naku nuṭ‘imu l-miskīn),",
    en: "'Nor did we ever feed or sustain the destitute and hungry (wa-lam naku nuṭ‘imu l-miskīn),",
    lexicon: "نُطْعِمُ الْمِسْكِينَ: failure in basic systemic horizontal empathy and economic justice.",
    core_bn: "‘এবং আমরা অভাবীকে খাবার দিতাম না,",
    core_en: "'Nor did we used to feed the poor.'"
  },
  45: {
    bn: "‘আর আমরা অসার ও মিথ্যা সমালোচকদের সাথে ভিত্তিহীন বিতর্কে লিপ্ত হতাম (ওয়া কুন্না- নাখূদু মা‘আল খা-য়িদ্বীন - wa-kunnā nakhūḍu ma‘a l-khā’iḍīn),",
    en: "'And we used to indulge in vain, cynical disputation with frivolous prattlers (wa-kunnā nakhūḍu ma‘a l-khā’iḍīn),",
    lexicon: "نَخُوضُ مَعَ الْخَائِضِينَ: intellectual conformity with fashionable nihilism and mockery.",
    core_bn: "‘এবং আমরা সমালোচকদের সাথে অসার আলোচনায় মেতে থাকতাম,",
    core_en: "'And we used to enter into vain discourse with those who engaged [in it],'"
  },
  46: {
    bn: "‘এবং আমরা শেষ প্রতিদান ও বিচার দিবসকে মিথ্যা মনে করতাম ও অস্বীকার করতাম (ওয়া কুন্না- নুকাযযিবু বি-ইয়াওমিদ-দীন - wa-kunnā nukadhdhibu bi-yawmi d-dīn),",
    en: "'And we used to deny and falsify the reality of the Day of Judgment (nukadhdhibu bi-yawmi d-dīn),",
    lexicon: "نُكَذِّبُ بِيَوْمِ الدِّينِ: persistent rejection of ultimate cosmic accountability.",
    core_bn: "‘এবং আমরা প্রতিফল দিবসকে অস্বীকার করতাম,",
    core_en: "'And we used to deny the Day of Recompense'"
  },
  47: {
    bn: "‘যতক্ষণ না আমাদের নিকট নিশ্চিত বাস্তবতা ও মৃত্যু উপস্থিত হলো’ (হাত্তা- আতা-নাল ইয়াক্বীন - ḥattā atāna l-yaqīn)।",
    en: "'Until there arrived unto us the indubitable, absolute certainty of death and reckoning' (ḥattā atāna l-yaqīn).",
    lexicon: "الْيَقِينُ: irreversible empirical reality of death and cosmic confrontation.",
    core_bn: "‘যতক্ষণ না আমাদের কাছে নিশ্চিত সত্য মৃত্যু এসে উপস্থিত হলো।’",
    core_en: "'Until there came to us the certainty.'"
  },
  48: {
    bn: "অতএব কোনো সুপারিশকারীর সুপারিশই তখন তাদের কোনো উপকারে আসবে না (ফামা- তানফা‘উহুম শাফা-‘আতুশ-শা-ফি‘ঈন - famā tanfa‘uhum shafā‘atu sh-shāfi‘īn)।",
    en: "So no intercession of any intercessors will avail them in the least (famā tanfa‘uhum shafā‘atu sh-shāfi‘īn).",
    lexicon: "شَفَاعَةُ الشَّافِعِينَ: failure of all external patronage systems when individual moral guilt is established.",
    core_bn: "অতএব কোনো সুপারিশকারীর সুপারিশ তাদের কোনো কাজে আসবে না।",
    core_en: "So there will not benefit them the intercession of [any] intercessors."
  },
  49: {
    bn: "তাদের কী হয়েছে যে তারা এই উপদেশ ও সত্যবাণী থেকে মুখ ফিরিয়ে নিচ্ছে (ফামা- লাহুম ‘অনিত-তাযকিরাতি মু‘রিদ্বীন - famā lahum ‘ani t-tadhkirati mu‘riḍīn),",
    en: "Then what is the matter with them that they turn away from the universal Reminder in obstinate aversion (mu‘riḍīn),",
    lexicon: "مُعْرِضِينَ: active psychological resistance against self-evident truth.",
    core_bn: "তাদের কী হয়েছে যে তারা উপদেশ থেকে মুখ ফিরিয়ে নেয়,",
    core_en: "Then what is [the matter] with them that they are, from the reminder, turning away"
  },
  50: {
    bn: "যেন তারা একপাল ভীত-সন্ত্রস্ত বুনো গাধা (কা-আন্নাহুম হুমুরুম মুসতানফিরাহ - ka-annahum ḥumurum mustanfirah),",
    en: "As though they were panicked, frightened wild asses (ḥumurum mustanfirah),",
    lexicon: "حُمُرٌ مُّسْتَنفِرَةٌ: vivid animal behavioral metaphor: unthinking, stampeding panic devoid of reason.",
    core_bn: "যেন তারা ভীতসন্ত্রস্ত বুনো গাধা,",
    core_en: "As if they were alarmed donkeys"
  },
  51: {
    bn: "যা ধাবমান হিংস্র শিকারী সিংহের সামনে থেকে প্রাণভয়ে পলায়ন করছে (ফাররাত মিন ক্বাসওয়ারাহ - farrat min qaswarah)!",
    en: "Fleeing desperately from the pursuit of a fierce predatory lion (farrat min qaswarah)!",
    lexicon: "قَسْوَرَةٍ: a formidable predator causing frantic, unreasoning scattering.",
    core_bn: "যা সিংহের সামনে থেকে পালাচ্ছে!",
    core_en: "Fleeing from a lion?"
  },
  52: {
    bn: "বরং তাদের প্রত্যেকেই কামনা করে যে তাকে উন্মুক্ত কিতাব ও স্বতন্ত্র স্বর্গীয় দলিল প্রদান করা হোক (বাল ইউরীদু কুল্লুমরি'ইম মিনহুম আইঁ ইউ'তা- সুহুফাম মুনাসশারাহ - bal yurīdu kullu mri’im minhum ay yu’tā ṣuḥufam munashsharah)!",
    en: "Nay, every single individual among them arrogantly demands that he personally be granted unfolded celestial scrolls and scriptures (ṣuḥufam munashsharah)!",
    lexicon: "صُحُفًا مُّنَشَّرَةً: egotistical demand for individualized revelation bypassing verified prophetic transmission.",
    core_bn: "বরং তাদের প্রত্যেকেই চায় তাকে উন্মুক্ত দলিলপত্র দেওয়া হোক!",
    core_en: "Rather, every person among them desires that he would be given scriptures spread about."
  },
  53: {
    bn: "কখনোই নয়! বরং আসল কথা হলো তারা আখেরাত ও পরকালীন বিচারকে বিন্দুমাত্র ভয় করে না (কাল্লা- বাল লা- ইয়াকা-ফূনাল আ-খিরাহ - kallā bal lā yakhāfūna l-ākhirah)।",
    en: "By no means! The stark reality is that they simply do not fear the Hereafter or its forensic accountability (lā yakhāfūna l-ākhirah).",
    lexicon: "لَّا يَخَافُونَ الْآخِرَةَ: foundational diagnosis of arrogance: absence of fear regarding final justice.",
    core_bn: "কখনোই নয়! বরং তারা আখেরাতকে ভয় করে না।",
    core_en: "No! But they do not fear the Hereafter."
  },
  54: {
    bn: "কখনোই নয়! নিশ্চয়ই এই কুরআন এক পরম উপদেশ ও স্মারক (কাল্লা- ইন্নাহূ তাযকিরাহ - kallā innahū tadhkirah);",
    en: "Nay, indeed! This Quran is surely an authoritative, profound reminder (innahū tadhkirah);",
    lexicon: "تَذْكِرَةٌ: universal intellectual and moral awakening.",
    core_bn: "কখনোই নয়! নিশ্চয়ই এটি এক উপদেশ;",
    core_en: "No! Indeed, the Qur'an is a reminder"
  },
  55: {
    bn: "অতএব যার ইচ্ছা সে এ থেকে শিক্ষা ও উপদেশ গ্রহণ করুক (ফামান শা-আ যাকারাাহ - faman shā’a dhakarah)।",
    en: "So whoever wills, let him take heed and absorb its guidance (faman shā’a dhakarah).",
    lexicon: "فَمَن شَاءَ ذَكَرَهُ: preservation of voluntary moral free will.",
    core_bn: "অতএব যার ইচ্ছা সে উপদেশ গ্রহণ করুক।",
    core_en: "Then whoever wills will remember it."
  },
  56: {
    bn: "আর তারা কোনো উপদেশ গ্রহণ করবে না যদি না আল্লাহ ইচ্ছা করেন (ওয়া মা- ইয়াযকুরূনা ইল্লা- আইঁ ইয়াশা-আল্লা-হ - wa-mā yadhkurūna illā ay yashā’allāh); তিনিই পরম ভীতি ও ভক্তির যোগ্য (হুওয়া আহলুত-তাক্বওয়া- - huwa ahlu t-taqwā) এবং তিনিই ক্ষমার একমাত্র মালিক (ওয়া আহলুল মাগফিরাহ - wa-ahlu l-maghfirah)।",
    en: "And they will not take heed unless Allah wills; He alone is Worthy of reverent awe and conscious devotion (ahlu t-taqwā), and He alone is the Author of comprehensive forgiveness (ahlu l-maghfirah).",
    lexicon: "أَهْلُ التَّقْوَىٰ: the sole entity worthy of supreme reverent consciousness; أَهْلُ الْمَغْفِرَةِ: the sole fountainhead of ultimate pardon and mercy.",
    core_bn: "আর আল্লাহর ইচ্ছা ছাড়া কেউ উপদেশ গ্রহণ করবে না; তিনিই ভক্তির যোগ্য এবং তিনিই ক্ষমার মালিক।",
    core_en: "And they will not remember except that Allah wills. He is worthy of fear and adequate for [granting] forgiveness."
  }
};

// ==========================================
// Surah 75: Al-Qiyamah (40 ayahs)
// ==========================================
const s75 = {
  1: {
    bn: "আমি শপথ করছি মহাপ্রলয় ও কিয়ামত দিবসের (লা- উক্বসিমু বি-ইয়াওমিল ক্বিয়া-মাহ - lā uqsimu bi-yawmi l-qiyāmah),",
    en: "Nay, I swear by the Day of Universal Resurrection and Ultimate Uprightness (lā uqsimu bi-yawmi l-qiyāmah),",
    lexicon: "يَوْمِ الْقِيَامَةِ: the Day of ontological resurrection and universal rising to judgment.",
    core_bn: "আমি শপথ করছি কিয়ামত দিবসের,",
    core_en: "I swear by the Day of Resurrection"
  },
  2: {
    bn: "এবং আমি শপথ করছি আত্ম-সমালোচনাকারী ও অনুশোচনাপরায়ণ বিবেকবান আত্মার (ওয়া লা- উক্বসিমু বিন-নাফসিল লাওওয়া-মাহ - wa-lā uqsimu bin-nafsi l-lawwāmah);",
    en: "And I swear by the self-reproaching conscious soul that persistently critiques its own moral shortcomings (an-nafsi l-lawwāmah);",
    lexicon: "النَّفْسِ اللَّوَّامَةِ: the vigilant conscience continually auditing the ego and demanding ethical rectitude.",
    core_bn: "এবং শপথ করছি আত্ম-তিরস্কারকারী বিবেকের;",
    core_en: "And I swear by the reproaching soul [to the certainty of resurrection]."
  },
  3: {
    bn: "মানুষ কি ধারণা করে যে আমরা তার বিশ্লিষ্ট হাড়গুলোকে পুনরায় একত্রিত করতে পারব না (আইয়াহসাবুল ইনসা-নু আল লান নাজমা‘আ ‘ইযা-মাহ - a-yaḥsabu l-insānu al lan najma‘a ‘iẓāmah)?",
    en: "Does the human being assume that We shall never be able to reassemble his disintegrated skeletal bones (al lan najma‘a ‘iẓāmah)?",
    lexicon: "نَجْمَعَ عِظَامَهُ: forensic reassembly of scattered skeletal mineral remains.",
    core_bn: "মানুষ কি মনে করে যে আমি তার হাড়গুলো একত্র করতে পারব না?",
    core_en: "Does man think that We will not assemble his bones?"
  },
  4: {
    bn: "অবশ্যই হ্যাঁ! আমরা তার আঙুলের সূক্ষ্ম অগ্রভাগ ও রেখাগুলো পর্যন্ত নিখুঁতভাবে পুনর্বিন্যাস করতে পূর্ণ সক্ষম (বালা- ক্বা-দিরীনা ‘অালা- আন নুসাউইয়্যা বানা-নাহ - balā qādirīna ‘alā an nusawwiya banānah)।",
    en: "Yes indeed! We are fully capable of restoring with microscopic precision even his unique fingertips and epidermal ridge patterns (an nusawwiya banānah).",
    lexicon: "بَنَانَهُ: the individualized biometric dermatoglyphics (fingerprints) unique to every single human being.",
    core_bn: "অবশ্যই, আমি তার আঙুলের ডগা পর্যন্ত সঠিকভাবে পুনর্বিন্যস্ত করতে সক্ষম।",
    core_en: "Yes. [We are] Able [even] to proportion his fingertips."
  },
  5: {
    bn: "বরং মানুষ তার অনাগত দিনগুলোতেও সীমালঙ্ঘন ও স্বেচ্ছাচারিতা চালিয়ে যেতে চায় (বাল ইউরীদুল ইনসা-নু লিইয়াফজুরা আমা-মাহ - bal yurīdu l-insānu li-yafjura amāmah);",
    en: "Nay, but man desires to continue sinning and living in moral defiance in what lies ahead of him (li-yafjura amāmah);",
    lexicon: "لِيَفْجُرَ أَمَامَهُ: rationalizing continuous moral rebellion to indulge present hedonistic desires.",
    core_bn: "বরং মানুষ তার সামনের দিনগুলোতেও পাপকাজ করে যেতে চায়;",
    core_en: "But man desires to continue in sin."
  },
  6: {
    bn: "সে বিদ্রূপভরে প্রশ্ন করে: ‘কখন আসবে সেই কিয়ামত দিবস’ (ইয়াস'আলু আইয়্যা-না ইয়াওমুল ক্বিয়া-মাহ - yas’alu ayyāna yawmu l-qiyāmah)?",
    en: "He asks skeptically: 'When is this Day of Resurrection?' (ayyāna yawmu l-qiyāmah).",
    lexicon: "أَيَّانَ: skeptical temporal interrogation dismissing the inevitable.",
    core_bn: "সে জিজ্ঞেস করে, ‘কবে আসবে কিয়ামতের দিন?’",
    core_en: "He asks, 'When is the Day of Resurrection?'"
  },
  7: {
    bn: "অতঃপর যখন তীব্র আলোকে ও বিস্ময়ে দৃষ্টি ধাঁধিয়ে যাবে (ফা-ইযা- বারিক্বাল বাসার - fa-idhā bariqa l-baṣar),",
    en: "So when the eyesight is dazzled and confounded by cosmic brilliance and shock (bariqa l-baṣar),",
    lexicon: "بَرِقَ الْبَصَرُ: visual blinding and neurological overload under sudden astrophysical irradiance.",
    core_bn: "যখন চোখ ধাঁধিয়ে যাবে,",
    core_en: "So when vision is dazzled"
  },
  8: {
    bn: "এবং চাঁদ আলোহীন ও তিমিরাচ্ছন্ন হয়ে পড়বে (ওয়া খাসাফল ক্বামার - wa-khasafa l-qamar),",
    en: "And the moon is eclipsed, extinguished, and loses its luminance (khasafa l-qamar),",
    lexicon: "خَسَفَ الْقَمَرُ: lunar orbital cessation, total eclipse, and loss of reflective capacity.",
    core_bn: "এবং চাঁদ আলোহীন হয়ে যাবে,",
    core_en: "And the moon darkens"
  },
  9: {
    bn: "এবং সূর্য ও চাঁদকে একত্রিত ও বিলীন করা হবে (ওয়া জুমি‘আশ-শামসু ওয়াল ক্বামার - wa-jumi‘a sh-shamsu wal-qamar),",
    en: "And the sun and the moon are joined together in gravitational collapse or celestial convergence (jumi‘a sh-shamsu wal-qamar),",
    lexicon: "جُمِعَ الشَّمْسُ وَالْقَمَرُ: astrophysical alignment, orbital collapse, or terminal fusion of planetary and stellar systems.",
    core_bn: "এবং সূর্য ও চাঁদকে এক করে দেওয়া হবে,",
    core_en: "And the sun and the moon are joined,"
  },
  10: {
    bn: "সেদিন মানুষ আর্তনাদ করে বলবে: ‘আজ পলায়নের পথ কোথায়’ (ইয়াক্বূলুল ইনসা-নু ইয়াওমা'ইযিন আইনাল মাফারর - yaqūlu l-insānu yawma’idhin ayna l-mafarr)?",
    en: "On that Day man will cry in panic: 'Where is the place of escape?' (ayna l-mafarr).",
    lexicon: "أَيْنَ الْمَفَرُّ: futile search for an escape vector outside physical space.",
    core_bn: "সেদিন মানুষ বলবে, ‘আজ পালানোর পথ কোথায়?’",
    core_en: "Man will say on that Day, 'Where is the [place of] escape?'"
  },
  11: {
    bn: "কখনোই নয়! আশ্রয়ের কোনো নিরাপদ স্থান নেই (কাল্লা- লা- ওয়াযার - kallā lā wazar);",
    en: "By no means! There is no shelter, fortress, or refuge whatsoever (lā wazar);",
    lexicon: "لَا وَزَرَ: absence of any spatial hideout or gravitational sanctuary.",
    core_bn: "কখনোই নয়! আশ্রয়ের কোনো স্থান নেই;",
    core_en: "No! There is no refuge."
  },
  12: {
    bn: "সেদিন চূড়ান্ত গন্তব্য ও স্থিতি হবে কেবল তোমার প্রতিপালকেরই সমীপে (ইলা- রাব্বিকা ইয়াওমা'ইযিনিল মুসতাক্বারর - ilā rabbika yawma’idhini l-mustaqarr)।",
    en: "Unto your Sustainer alone on that Day is the final arrival and definitive destination (al-mustaqarr).",
    lexicon: "الْمُسْتَقَرُّ: the definitive resting state of all cosmic matter and conscious souls.",
    core_bn: "সেদিন তোমার রবের কাছেই হবে চূড়ান্ত আশ্রয়।",
    core_en: "To your Lord, that Day, is the [place of] permanence."
  },
  13: {
    bn: "সেদিন মানুষকে সম্পূর্ণ অবহিত করা হবে সে যা কিছু অগ্রিম পাঠিয়েছে এবং যা কিছু পেছনে ফেলে এসেছে (ইউনাব্বা'উল ইনসা-নু ইয়াওমা'ইযিম বিমা- ক্বাদ্দামা ওয়া আখ্খার - yunabba’u l-insānu yawma’idhim bimā qaddama wa-akhkhar)।",
    en: "Man will on that Day be fully appraised of all that he put forward and all that he deferred or left behind of consequences (bimā qaddama wa-akhkhar).",
    lexicon: "بِمَا قَدَّمَ وَأَخَّرَ: forensic balance sheet detailing direct deeds and downstream cultural/social impacts.",
    core_bn: "সেদিন মানুষকে জানিয়ে দেওয়া হবে সে কী আগে পাঠিয়েছে এবং কী পেছনে রেখে এসেছে।",
    core_en: "Man will be informed that Day of what he put forth and kept back."
  },
  14: {
    bn: "বরং মানুষ নিজেই নিজের সামগ্রিক অবস্থা সম্পর্কে এক সুস্পষ্ট চাক্ষুষ সাক্ষী ও সম্যক প্রত্যক্ষকারী (বালিল ইনসা-নু ‘অালা- নাফসিহী বাসীরাহ - bali l-insānu ‘alā nafsihī baṣīrah),",
    en: "Nay, but the human being is an insightful, indisputable witness against his own soul (bali l-insānu ‘alā nafsihī baṣīrah),",
    lexicon: "بَصِيرَةٌ: self-transparent neurological and moral consciousness verifying personal culpability.",
    core_bn: "বরং মানুষ নিজেই নিজের সম্পর্কে স্পষ্ট অবগত,",
    core_en: "Rather, man, against himself, will be a witness,"
  },
  15: {
    bn: "যদিও সে তার বহুবিধ অজুহাত ও ওজর পেশ করে থাকে (ওয়া লাও আলক্বা- মা‘আ-যী রাহ - wa-law alqā ma‘ādhīrah)।",
    en: "Even though he puts forth his elaborate rationalizations and defensive excuses (wa-law alqā ma‘ādhīrah).",
    lexicon: "مَعَاذِيرَهُ: psychological defense mechanisms and post-hoc rationalizations.",
    core_bn: "যদিও সে নানা অজুহাত পেশ করে।",
    core_en: "Even if he presents his excuses."
  },
  16: {
    bn: "তা দ্রুত মুখস্থ করার জন্য তাড়াহুড়ো করে তোমার জিহ্বা নাড়িও না (লা- তুহাররিক বিহী লিসা-নাকা লিতা‘জালা বিহ - lā tuḥarrik bihī lisānaka li-ta‘jala bih);",
    en: "Do not move your tongue in anxious haste to anticipate or memorize the revelation prematurely (lā tuḥarrik bihī lisānaka li-ta‘jala bih);",
    lexicon: "لَا تُحَرِّكْ بِهِ لِسَانَكَ: divine pedagogy assuring the biological processor of the Prophet.",
    core_bn: "তাড়াহুড়ো করে মুখস্থ করার জন্য আপনার জিহ্বা নাড়াবেন না;",
    core_en: "Move not your tongue with it, [O Muhammad], to hasten with recitation of the Qur'an."
  },
  17: {
    bn: "নিশ্চয়ই এর সুসংবদ্ধ সংরক্ষণ এবং এর নির্ভুল পাঠ ও কুরআন হিসেবে উপস্থাপন আমাদের দায়িত্ব (ইন্না ‘আলাইনা- জাম‘আহূ ওয়া ক্বুরআ-নাহ - inna ‘alaynā jam‘ahū wa-qur’ānah);",
    en: "Indeed, upon Us is its systematic cognitive compilation and its authentic recitation (jam‘ahū wa-qur’ānah);",
    lexicon: "جَمْعَهُ وَقُرْآنَهُ: infallible divine encryption, preservation, and transmission.",
    core_bn: "নিশ্চয়ই এর সংরক্ষণ ও পাঠ করানোর দায়িত্ব আমারই;",
    core_en: "Indeed, upon Us is its collection [in your heart] and [to make possible] its recitation."
  },
  18: {
    bn: "অতএব যখন আমরা তা পাঠ করি, তখন তুমি তার পাঠের ধারাবাহিকতা নিষ্ঠার সাথে অনুসরণ করো (ফা-ইযা- ক্বারা'না-হু ফাত্তাবি‘ ক্বুরআ-নাহ - fa-idhā qara’nāhu fa-ttabi‘ qur’ānah),",
    en: "So when We have recited it through Our messenger Gabriel, follow its recitation with disciplined attention (fa-ttabi‘ qur’ānah),",
    lexicon: "فَاتَّبِعْ قُرْآنَهُ: auditory reception before articulatory reproduction.",
    core_bn: "কাজেই যখন আমি তা পাঠ করি, তখন আপনি সে পাঠ অনুসরণ করুন;",
    core_en: "So when We have recited it [through Gabriel], then follow its recitation."
  },
  19: {
    bn: "অতঃপর নিশ্চয়ই এর অন্তর্নিহিত গভীর অর্থ ও প্রজ্ঞাময় ব্যাখ্যা সুস্পষ্ট করে বুঝিয়ে দেওয়াও আমাদেরই দায়িত্ব (ছুম্মা ইন্না ‘আলাইনা- বায়া-নাহ - thumma inna ‘alaynā bayānah)।",
    en: "Then indeed, upon Us is its clear exposition and philosophical elucidation (thumma inna ‘alaynā bayānah).",
    lexicon: "بَيَانَهُ: clear semantic, hermeneutical, and philosophical explanation.",
    core_bn: "তারপর এর সুস্পষ্ট ব্যাখ্যা দানও আমার দায়িত্ব।",
    core_en: "Then upon Us is its clarification [to you]."
  },
  20: {
    bn: "কখনোই নয়! বরং তোমরা ক্ষণস্থায়ী পার্থিব জীবনকেই ভালোবাসো ও আঁকড়ে ধরে থাকো (কাল্লা- বাল তুহিব্বূনাল ‘অা-জিলাহ - kallā bal tuḥibbūna l-‘ājilah),",
    en: "Nay! But you human beings passionately love this ephemeral, immediate worldly existence (al-‘ājilah),",
    lexicon: "الْعَاجِلَةَ: temporal, immediate material gratifications.",
    core_bn: "কখনোই নয়! বরং তোমরা ক্ষণস্থায়ী জীবন ভালোবাসো,",
    core_en: "No! But you love the fleeting life"
  },
  21: {
    bn: "এবং তোমরা চিরন্তন আখেরাত ও চূড়ান্ত পরিণতিকে সম্পূর্ণ অবহেলা ও উপেক্ষা করো (ওয়া তাযারূনাল আ-খিরাহ - wa-tadharūna l-ākhirah)।",
    en: "And you neglect, abandon, and ignore the eternal Hereafter (wa-tadharūna l-ākhirah).",
    lexicon: "تَذَرُونَ الْآخِرَةَ: tragic discounting of long-term cosmic reality in favor of instant gratification.",
    core_bn: "এবং আখেরাতকে উপেক্ষা করো।",
    core_en: "And leave the Hereafter."
  },
  22: {
    bn: "সেদিন অনেক মুখমণ্ডল হবে পরম আনন্দে আলোকোজ্জ্বল, প্রফুল্ল ও বিকশিত (উজূহুঁই ইয়াওমা'ইযিন না-দ্বিরাহ - wujūhuy yawma’idhin nāḍirah),",
    en: "Some faces on that Day will be radiant, luminous, and blossoming with supreme joy (nāḍirah),",
    lexicon: "نَّاضِرَةٌ: bio-spiritual luminance reflecting absolute felicity and peace.",
    core_bn: "অনেক মুখ সেদিন উজ্জ্বল ও আনন্দময় হবে,",
    core_en: "[Some] faces, that Day, will be radiant,"
  },
  23: {
    bn: "তারা তাদের প্রতিপালকের সান্নিধ্য ও মহিমার দিকে অনিমেষ নয়নে তাকিয়ে থাকবে (ইলা- রাব্বিহা- না-যিরাহ - ilā rabbihā nāẓirah);",
    en: "Looking upon the transcendent majesty of their Sustainer with unveiled perception (ilā rabbihā nāẓirah);",
    lexicon: "إِلَىٰ رَبِّهَا نَاظِرَةٌ: direct contemplative perception of divine majesty.",
    core_bn: "তারা তাদের রবের দিকে তাকিয়ে থাকবে;",
    core_en: "Looking at their Lord."
  },
  24: {
    bn: "আর সেদিন অনেক মুখমণ্ডল হবে চরম বিষাদগ্রস্ত, কুঁচকানো ও মলিন (ওয়া উজূহুঁই ইয়াওমা'ইযিম বা-সিরাহ - wa-wujūhuy yawma’idhim bāsirah),",
    en: "And other faces on that Day will be grim, contorted, and darkened with desolation (bāsirah),",
    lexicon: "بَاسِرَةٌ: severe facial manifestation of despair and terror.",
    core_bn: "আর অনেক মুখ সেদিন হবে বিষাদগ্রস্ত ও মলিন,",
    core_en: "And [some] faces, that Day, will be contorted,"
  },
  25: {
    bn: "তারা আশঙ্কা করবে যে তাদের সাথে এক চরম বিপর্যয়কারী ও কোমর-ভাঙা শাস্তি সংঘটিত হতে যাচ্ছে (তাযুন্নু আইঁ ইউফ‘আলা বিহা- ফা-ক্বিরাহ - taẓunnu ay yuf‘ala bihā fāqirah)।",
    en: "Certain that a catastrophic, spine-shattering calamity is about to be inflicted upon them (fāqirah).",
    lexicon: "فَاقِرَةٌ: a back-breaking, structure-shattering catastrophe.",
    core_bn: "তারা বুঝবে যে তাদের ওপর এক কোমর-ভাঙা বিপর্যয় নেমে আসছে।",
    core_en: "Expecting that there will be done to them [something] backbreaking."
  },
  26: {
    bn: "কখনোই নয়! যখন মানুষের প্রাণ ও শ্বাস কন্ঠনালী ও হাড়ের খাঁচায় এসে পৌঁছাবে (কাল্লা- ইযা- বালাগাতিত-তারা-ক্বী - kallā idhā balaghati t-tarāqī),",
    en: "Nay! When the terminal life-breath reaches the collarbones and clavicles in death (balaghati t-tarāqī),",
    lexicon: "التَّرَاقِيَ: the clavicle bones, marking irreversible clinical respiratory cessation.",
    core_bn: "কখনোই নয়! যখন প্রাণ কণ্ঠনালীতে এসে ঠেকবে,",
    core_en: "No! When the soul has reached the collar bones"
  },
  27: {
    bn: "এবং উপস্থিত সকলে চিৎকার করে বলবে: ‘কোনো চিকিৎসক বা উদ্ধারকারী আছে কি যে একে বাঁচাতে পারে’ (ওয়া ক্বীলা মান রা-ক্ব - wa-qīla man rāq)?",
    en: "And it is desperately uttered: 'Who is there of healers or experts that can reverse this?' (wa-qīla man rāq).",
    lexicon: "مَنْ رَاقٍ: the futile human cry for medical or esoteric intervention at the biological threshold of death.",
    core_bn: "এবং বলা হবে, ‘কোনো ঝাড়ফুঁককারী বা চিকিৎসক আছে কি?’",
    core_en: "And it is said, 'Who will cure [him]?'"
  },
  28: {
    bn: "আর সে মুমূর্ষু ব্যক্তি নিশ্চিত উপলব্ধি করবে যে এটিই পার্থিব জগতের সাথে তার চূড়ান্ত চিরবিদায় (ওয়া যান্না আন্নাহুল ফিরা-ক্ব - wa-ẓanna annahu l-firāq),",
    en: "And he realizes with chilling conviction that this is the final, irreversible parting (annahu l-firāq),",
    lexicon: "الْفِرَاقُ: the definitive severance of consciousness from terrestrial corporeal reality.",
    core_bn: "এবং সে নিশ্চিত বুঝবে যে এটিই বিদায়ের সময়;",
    core_en: "And the dying one is certain that it is the [time of] separation"
  },
  29: {
    bn: "এবং মৃত্যুযন্ত্রণায় এক পায়ের নলা আরেক পায়ের নলার সাথে জড়িয়ে আচ্ছন্ন হয়ে যাবে (ওয়ালতাফ্ফাতিস-সা-ক্বু বিস-সা-ক্ব - wal-taffati s-sāqu bis-sāq),",
    en: "And the agony of one shriveling leg intertwines with the other in neuromuscular collapse (wal-taffati s-sāqu bis-sāq),",
    lexicon: "وَالْتَفَّتِ السَّاقُ بِالسَّاقِ: clinical muscular rigidity, vascular collapse, and the intertwining of worldly exit with afterlife onset.",
    core_bn: "এবং এক পায়ের নলার সাথে আরেক পায়ের নলা জড়িয়ে যাবে;",
    core_en: "And the leg is wound about the leg,"
  },
  30: {
    bn: "সেদিন সমস্ত যাত্রা ও মহাজাগতিক টান হবে কেবল তোমার প্রতিপালকেরই দরবারে (ইলা- রাব্বিকা ইয়াওমা'ইযিনিল মাসা-ক্ব - ilā rabbika yawma’idhini l-masāq)।",
    en: "Unto your Sustainer on that Day is the driving, inexorable summons and transit (al-masāq).",
    lexicon: "الْمَسَاقُ: irresistible spiritual momentum drawing all consciousness before the Ultimate Sovereign.",
    core_bn: "সেদিন যাত্রা হবে তোমার রবের দরবারে।",
    core_en: "To your Lord, that Day, will be the procession."
  },
  31: {
    bn: "অথচ সে পার্থিব জীবনে সত্যকে বিশ্বাস করেনি এবং সালাতও কায়েম করেনি (ফালা- সাদ্দাক্বা ওয়া লা- সাল্লা- - falā ṣaddaqa wa-lā ṣallā),",
    en: "For he neither verified the truth nor established prayerful devotion (falā ṣaddaqa wa-lā ṣallā),",
    lexicon: "فَلَا صَدَّقَ وَلَا صَلَّىٰ: total failure in both cognitive truth-verification and behavioral practice.",
    core_bn: "সে সত্যকে বিশ্বাস করেনি এবং সালাতও পড়েনি,",
    core_en: "And the disbeliever had not believed, nor had he prayed."
  },
  32: {
    bn: "বরং সে সত্যকে প্রত্যাখ্যান করেছিল এবং অহংকারে মুখ ফিরিয়ে নিয়েছিল (ওয়া লা-কিন কাযযাবা ওয়া তাওয়াল্লা- - wa-lākin kadhdhaba wa-tawallā),",
    en: "But he denied and falsified the truth and turned away in insolent rejection (kadhdhaba wa-tawallā),",
    lexicon: "كَذَّبَ وَتَوَلَّىٰ: systemic rejection coupled with proud detachment.",
    core_bn: "বরং সে অস্বীকার করেছিল এবং মুখ ফিরিয়ে নিয়েছিল;",
    core_en: "But [instead], he denied and turned away."
  },
  33: {
    bn: "তারপর সে অহংকারে বুক ফুলিয়ে দম্ভভরে তার পরিবারবর্গের নিকট ফিরে গিয়েছিল (ছুম্মা যাহাবা ইলা- আহলিহী ইয়াতামাত্ত্বা- - thumma dhahaba ilā ahlihī yatamaṭṭā)।",
    en: "Then he strutted back to his household in arrogant conceit, puffed up with vanity (yatamaṭṭā).",
    lexicon: "يَتَمَطَّىٰ: swaggering physiological gait revealing deeply entrenched narcissism.",
    core_bn: "তারপর সে দম্ভভরে তার পরিবারের কাছে ফিরে গেল।",
    core_en: "Then he went to his people, swaggering [in pride]."
  },
  34: {
    bn: "দুর্ভোগ তোমার জন্য, দুর্ভোগ (আওলা- লাকা ফা-আওলা- - awlā laka fa-awlā)!",
    en: "Woe unto you, compounding woe unto you (awlā laka fa-awlā)!",
    lexicon: "أَوْلَىٰ لَكَ: imminent impending disaster matching arrogant conduct.",
    core_bn: "দুর্ভোগ তোমার জন্য, দুর্ভোগ!",
    core_en: "Woe to you, and woe!"
  },
  35: {
    bn: "অতঃপর আবারও দুর্ভোগ তোমার জন্য, সীমাহীন দুর্ভোগ (ছুম্মা আওলা- লাকা ফা-আওলা- - thumma awlā laka fa-awlā)!",
    en: "Again, woe unto you, and multiplied catastrophe upon you (thumma awlā laka fa-awlā)!",
    lexicon: "ثُمَّ أَوْلَىٰ: reiterative warning of absolute systemic ruin.",
    core_bn: "আবারও দুর্ভোগ তোমার জন্য, দুর্ভোগ!",
    core_en: "Then woe to you, and woe!"
  },
  36: {
    bn: "মানুষ কি মনে করে যে তাকে উদ্দেশ্যহীন, নিয়ন্ত্রণহীন ও অনর্থক এমনিতেই ছেড়ে দেওয়া হবে (আইয়াহসাবুল ইনসা-নু আইঁ ইউতরাকা সুদা- - a-yaḥsabu l-insānu ay yutraka sudā)?",
    en: "Does the human being assume that he will be left purposeless, unaccountable, and unregulated (ay yutraka sudā)?",
    lexicon: "سُدًى: purposeless, unmonitored entropy; the universe is strictly teleological and accountable.",
    core_bn: "মানুষ কি মনে করে যে তাকে এমনিতেই উদ্দেশ্যহীন ছেড়ে দেওয়া হবে?",
    core_en: "Does man think that he will be left neglected?"
  },
  37: {
    bn: "সে কি এক শুক্রবিন্দু ছিল না, যা ফোঁটা ফোঁটা বীর্যের আকারে স্খলিত হয়েছিল (আলাম ইয়াকু নুতফাতাম মিম মানিয়্যিঁই ইউমনা- - alam yaku nuṭfatam mim maniyyiy yumnā)?",
    en: "Was he not a microscopic drop of emitted seminal fluid (nuṭfatam mim maniyyiy yumnā)?",
    lexicon: "نُطْفَةً مِّن مَّنِيٍّ يُمْنَىٰ: cellular gametic origin originating from microscopic sperm cells.",
    core_bn: "সে কি স্খলিত শুক্রের এক বিন্দু ছিল না?",
    core_en: "Had he not been a sperm from semen emitted?"
  },
  38: {
    bn: "অতঃপর সে পরিণত হয়েছিল এক সংযুক্ত ঝুলন্ত ভ্রূণে (ছুম্মা কা-না ‘অালাক্বাতান - thumma kāna ‘alaqatan); তারপর আল্লাহ তাকে পূর্ণ রূপ দান করলেন এবং সুষম সুবিন্যস্ত গঠনে রূপায়িত করলেন (ফাখালাক্বা ফাসাউওয়া- - fa-khalaqa fa-sawwā),",
    en: "Then he became an implanted, clinging embryonic blastocyst (‘alaqah); whereupon Allah fashioned his morphology and balanced his biological proportions (fa-sawwā),",
    lexicon: "عَلَقَةً: the cellular blastocyst clinging/embedding in the uterine wall; فَسَوَّىٰ: symmetrical cellular differentiation and anatomical optimization.",
    core_bn: "তারপর সে ঝুলন্ত ভ্রূণ হলো; অতঃপর তিনি তাকে সৃষ্টি করলেন এবং সুষম করলেন;",
    core_en: "Then he was an embryo, and [Allah] created [him] and proportioned [him]"
  },
  39: {
    bn: "অতঃপর তা থেকে তিনি সৃষ্টি করলেন দুটি পরিপূরক জোড়া—পুরুষ ও নারী (ফাজা‘আলা মিনহুয-যাওজাইনিয-যাকারা ওয়াল উনছা- - fa-ja‘ala minhu z-zawjayni dh-dhakara wal-unthā)।",
    en: "And created from it the complementary biological binary pair: the male and the female (adh-dhakara wal-unthā).",
    lexicon: "الزَّوْجَيْنِ الذَّكَرَ وَالْأُنثَىٰ: sexual chromosomal differentiation generating complementary reproductive polarities.",
    core_bn: "অতঃপর তা থেকে সৃষ্টি করলেন জোড়া—পুরুষ ও নারী।",
    core_en: "And made of him two mates, the male and the female."
  },
  40: {
    bn: "তবে কি এহেন মহান স্রষ্টা মৃতকে পুনরায় জীবিত করতে পূর্ণরূপে সক্ষম নন (আলাইসা যা-লিকা বিক্বা-দিরিন ‘অালা- আইঁ ইউহইইয়াল মাওতা- - a-laysa dhālika bi-qādirin ‘alā ay yuḥyiya l-mawtā)?",
    en: "Is not Such a sovereign Designer fully capable of bringing the disintegrated dead back to life (bi-qādirin ‘alā ay yuḥyiya l-mawtā)?",
    lexicon: "بِقَادِرٍ عَلَىٰ أَن يُحْيِيَ الْمَوْتَىٰ: irrefutable ontological deduction: originating life from microscopic matter proves absolute power to reconstitute life.",
    core_bn: "তিনি কি মৃতকে পুনরায় জীবিত করতে সক্ষম নন?",
    core_en: "Is not that [Creator] Able to give life to the dead?"
  }
};

updateSurah(74, s74);
updateSurah(75, s75);

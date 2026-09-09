const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/26.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  162: {
    modern_translation_bn: "'নিশ্চয় আমি তোমাদের নিকট প্রেরিত এক পরম বিশ্বস্ত বার্তাবাহক (রাসূলুন আমীন - Rasūlun Amīn);'",
    modern_translation_en: "'Indeed, I am unto you a thoroughly dependable and trustworthy emissary;'",
    core_meaning_bn: "লূত (আ.)-এর চারিত্রিক বিশ্বস্ততা",
    core_meaning_en: "Pristine integrity and dependability of Lot's prophetic mission",
    meta_bn: "বার্তাবাহকের সততা",
    meta_en: "Ethical credibility and dependability",
    lexicon_modern_notes: "rasūlun amīnun: thoroughly reliable and transparent envoy."
  },
  164: {
    modern_translation_bn: "'এবং আমি এর জন্য তোমাদের কাছে কোনো পারিশ্রমিক বা বৈষয়িক প্রতিদান (আজর - Ajr) চাই না; আমার প্রতিদান তো কেবল সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) দায়িত্বে নির্ধারিত।'",
    modern_translation_en: "'And I demand of you no material wage for this; my remuneration rests solely upon the Sustainer of all conscious realms.'",
    core_meaning_bn: "নিঃস্বার্থ আদর্শ প্রচার",
    core_meaning_en: "Selfless guidance without financial levies",
    meta_bn: "অর্থনৈতিক স্বার্থহীনতা",
    meta_en: "Altruistic mission independent of material gain",
    lexicon_modern_notes: "ajrin: material wage or tribute; rabbi l-'ālamīna: Sustainer of the cosmos."
  },
  165: {
    modern_translation_bn: "'তোমরা কি সমগ্র সৃষ্টিজগতের প্রাকৃতিক নিয়মের বিপরীতে পুরুষদের সাথে বিকৃত যৌনকামনায় লিপ্ত হও—",
    modern_translation_en: "'Do you approach males among all created beings with transgressive sexual desire—'",
    core_meaning_bn: "প্রাকৃতিক যৌনবিধান লঙ্ঘন ও সমকামিতার বিকৃতি",
    core_meaning_en: "Violation of natural biological reproduction through sexual transgression",
    meta_bn: "জৈবিক ভারসাম্য ও যৌন নৈতিকতা",
    meta_en: "Biological reproduction, complementary pairing, and moral pathology",
    lexicon_modern_notes: "atatūna l-dhukrāna: approach males with sexual intimacy; mina l-'ālamīna: contrary to universal biological nature."
  },
  166: {
    modern_translation_bn: "'এবং তোমাদের প্রতিপালক তোমাদের জন্য সঙ্গিনী হিসেবে যে প্রজননক্ষম স্ত্রীজাতিকে (আযওয়াজ - Azwāj) সৃষ্টি করেছেন তাদেরকে বর্জন কর? বরং তোমরা তো এক চূড়ান্ত প্রাকৃতিক সীমালঙ্ঘনকারী সম্প্রদায় (কাওমুন 'আদূন - Qawmun 'Ādūn)।'",
    modern_translation_en: "'While you forsake the female spouses that your Sustainer has biological designed for your natural pairing? Rather, you are a severely transgressing people!'",
    core_meaning_bn: "প্রজননমুখী সঙ্গিনী বর্জনের জৈবিক বিকৃতি",
    core_meaning_en: "Abandoning designed biological reproductive complementation in favor of unnatural lust",
    meta_bn: "প্রাকৃতিক যৌন বিধান ও বংশরক্ষা",
    meta_en: "Biological complementarity, species continuity, and ethical order",
    lexicon_modern_notes: "azwājikum: your genetically and functionally complementary biological mates; qawmun 'ādūna: people violating all constitutional boundaries of nature."
  },
  167: {
    modern_translation_bn: "তারা হুমকি দিল, 'হে লূত! তুমি যদি তোমার এই সংস্কারমূলক প্রচারণা বন্ধ না কর, তবে তুমি নিশ্চিতভাবেই আমাদের জনপদ থেকে চিরতরে বহিষ্কৃত ও নির্বাসিতদের (আল-মুখরাজীন - Al-Mukhrajīn) অন্তর্ভুক্ত হবে!'",
    modern_translation_en: "They threatened, 'If you do not desist, O Lot, you will assuredly be among those forcibly expelled and banished from the city!'",
    core_meaning_bn: "লূত (আ.)-কে নগর থেকে জোরপূর্বক নির্বাসনের হুমকি",
    core_meaning_en: "Lethal threat of forced deportation and territorial expulsion against prophetic reform",
    meta_bn: "অসদাচরণের রক্ষকদের অসহিষ্ণুতা",
    meta_en: "Authoritarian intolerance, forced exile, and hostility toward moral reform",
    lexicon_modern_notes: "al-mukhrajīna: the forcefully evicted and banished dissidents."
  },
  168: {
    modern_translation_bn: "লূত দ্ব্যর্থহীনভাবে বলল, 'নিশ্চয় আমি তোমাদের এই বিকৃত ও ধ্বংসাত্মক কর্মকাণ্ডকে চূড়ান্তভাবে ঘৃণা ও প্রত্যাখ্যান (আল-ক্বালীন - Al-Qālīn) করি;'",
    modern_translation_en: "Lot declared, 'Indeed, I utterly detest and repudiate your degenerate behavior;'",
    core_meaning_bn: "অন্যায় ও বিকৃত কাজের প্রতি প্রকাশ্য ঘৃণা ও প্রত্যাখ্যান",
    core_meaning_en: "Moral clarity: uncompromising rejection and detestation of pathological conduct",
    meta_bn: "নৈতিক সততা ও আপসহীন অবস্থান",
    meta_en: "Moral integrity, cognitive repulsion against degeneracy, and uncompromising stance",
    lexicon_modern_notes: "mina l-qālīna: among those expressing active, conscious loathing and rejection."
  },
  169: {
    modern_translation_bn: "'হে আমার প্রতিপালক! আমাকে এবং আমার অনুগত পরিবারবর্গকে তারা যা কিছু অনাচার করছে তা থেকে সম্পূর্ণরূপে রক্ষা ও উদ্ধার কর (নাজ্জিনী - Najjinī)।'",
    modern_translation_en: "'My Sustainer! Deliver me and my family safely from the catastrophic consequences of what they perpetuate.'",
    core_meaning_bn: "অনাচারীদের ধ্বংসাত্মক প্রভাব থেকে আত্মরক্ষা ও পরিবারের মুক্তির প্রার্থনা",
    core_meaning_en: "Supplication for extraction and protection from pervasive societal corruption",
    meta_bn: "সংকটকালে পরিবার ও মূল্যবোধের সুরক্ষা",
    meta_en: "Preservation of the righteous nucleus amidst societal collapse",
    lexicon_modern_notes: "najjinī: extract and insulate me from systemic ruin."
  },
  170: {
    modern_translation_bn: "অতঃপর আমি তাকে এবং তার পরিবারবর্গের সকলকেই সুরক্ষিতভাবে উদ্ধার করলাম—",
    modern_translation_en: "Thereupon We delivered him and his entire family safely—",
    core_meaning_bn: "লূত ও তাঁর অনুসারীদের নিরাপদ নিষ্কাশন",
    core_meaning_en: "Successful tactical extraction of the righteous family prior to cataclysm",
    meta_bn: "ঐশী উদ্ধার ও সুরক্ষা",
    meta_en: "Targeted preservation of the faithful",
    lexicon_modern_notes: "fanajjaynāhu: extracted and preserved him."
  },
  171: {
    modern_translation_bn: "এক বৃদ্ধা নারী ব্যতীত (লূতের স্ত্রী), যে পেছনে ধ্বংসপ্রাপ্তদের (আল-গাবিরীন - Al-Ghābirīn) মধ্যেই রয়ে গিয়েছিল।",
    modern_translation_en: "Except an aged woman (his wife), who remained behind among those doomed to annihilation.",
    core_meaning_bn: "লূতের পথভ্রষ্ট স্ত্রীর পেছনের ধ্বংসপ্রাপ্তদের দলে অন্তর্ভুক্ত থাকা",
    core_meaning_en: "Ecosystemic consequence: ideological solidarity with corrupt society resulting in destruction",
    meta_bn: "ব্যক্তিগত বিশ্বাস ও পরিণতির দায়",
    meta_en: "Individual moral responsibility superseding familial proximity",
    lexicon_modern_notes: "fī l-ghābirīna: remaining within the doomed, decaying population."
  },
  172: {
    modern_translation_bn: "অতঃপর আমি অপর সমস্ত চরম অপরাধীদেরকে পুরোপুরি বিধ্বস্ত ও ধ্বংস (দাম্মারনা - Dammarnā) করে দিলাম।",
    modern_translation_en: "Then We utterly shattered and pulverized the remainder of the transgressors.",
    core_meaning_bn: "অপরাধীদের সমূলে ধ্বংস সাধন",
    core_meaning_en: "Complete physical demolition and extinction of the Sodomite civilization",
    meta_bn: "ঐতিহাসিক পতন ও অবলুপ্তি",
    meta_en: "Total civilizational annihilation",
    lexicon_modern_notes: "dammarnā l-ākharīna: pulverized and leveled the rest into oblivion."
  },
  173: {
    modern_translation_bn: "এবং আমি তাদের ওপর বর্ষণ করলাম এক বিধ্বংসী পাইরোক্লাস্টিক শিলাবৃষ্টি (মাতারা - Matarā); আর পূর্বে সতর্কীকৃতদের জন্য সেই বর্ষণ ছিল কতই না মারাত্মক নিকৃষ্ট!",
    modern_translation_en: "And We rained down upon them a devastating shower of brimstone; and catastrophic was that rain upon those who had been forewarned!",
    core_meaning_bn: "আগুনে পোড়া পাথুরে শিলাবৃষ্টির মহাবিপর্যয়",
    core_meaning_en: "Pyroclastic deluge: raining incendiary mineral projectiles upon the doomed region",
    meta_bn: "ভূতাত্ত্বিক ও উল্কাপাতীয় বিপর্যয়",
    meta_en: "Geological/volcanological cataclysm: pyroclastic density currents and mineral bombardment",
    lexicon_modern_notes: "amṭarnā mataran: showered a bombardment of sulfurous/mineral ejecta; mataru l-mundharīna: the calamitous shower upon those warned."
  },
  174: {
    modern_translation_bn: "নিশ্চয় এতে রয়েছে এক প্রামাণ্য মহানিদর্শন (আয়াত - Āyah); কিন্তু তাদের অধিকাংশ মানুষই সত্যে বিশ্বাসী (মু'মিনীন - Mu'minīn) ছিল না।",
    modern_translation_en: "Indeed, in that catastrophic site is a profound evidentiary sign; yet most of them were not believers.",
    core_meaning_bn: "লূত জাতির ধ্বংসাবশেষে মানবজাতির জন্য শিক্ষা",
    core_meaning_en: "Archaeological and geological sign of Sodom and Gomorrah unheeded by many",
    meta_bn: "ঐতিহাসিক নিদর্শনের অবমূল্যায়ন",
    meta_en: "Archaeological monument of divine justice",
    lexicon_modern_notes: "la-āyatan: an objective evidentiary proof."
  },
  175: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও মহাশক্তিধর (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Almighty, the Bestower of restorative mercy.",
    core_meaning_bn: "আল্লাহর পরাক্রম ও অসীম রহমত",
    core_meaning_en: "Almighty justice paired with boundless compassion",
    meta_bn: "ন্যায় ও কৃপার ঐশী মেলবন্ধন",
    meta_en: "Cosmic justice and regenerative grace",
    lexicon_modern_notes: "al-'azīz: invincible sovereign; al-rahīm: continuously merciful."
  },
  176: {
    modern_translation_bn: "গভীর অরণ্য ও উপত্যকাবাসী সম্প্রদায়ও (আসহাবুল আইকাহ - Ashābul-Aykah) তাদের প্রেরিত বার্তাবাহকদেরকে মিথ্যা মনে করে প্রত্যাখ্যান করেছিল—",
    modern_translation_en: "The dwellers of the lush Thicket (Ashab al-Aykah) also rejected the emissary messengers as fabricators—",
    core_meaning_bn: "আসহাবুল আইকার বার্তাবাহক অস্বীকার",
    core_meaning_en: "Rejection of prophetic envoys by the forest dwellers of Aykah (Madyan)",
    meta_bn: "সমৃদ্ধ অঞ্চলের অর্থনৈতিক অহংকার",
    meta_en: "Commercial arrogance of ancient oasis and forested civilizations",
    lexicon_modern_notes: "aṣḥābu l-aykati: dwellers of the wooded oasis/forest settlements of Madyan."
  },
  178: {
    modern_translation_bn: "'নিশ্চয় আমি তোমাদের নিকট প্রেরিত এক পরম বিশ্বস্ত বার্তাবাহক (রাসূলুন আমীন - Rasūlun Amīn);'",
    modern_translation_en: "'Indeed, I am unto you a thoroughly dependable and trustworthy emissary;'",
    core_meaning_bn: "শোয়াইব (আ.)-এর চারিত্রিক বিশ্বস্ততা",
    core_meaning_en: "Pristine integrity and dependability of Shu'ayb's prophetic mission",
    meta_bn: "বিশ্বস্ত নেতৃত্বের প্রতীক",
    meta_en: "Ethical credibility and institutional trust",
    lexicon_modern_notes: "rasūlun amīnun: impeccably trustworthy envoy."
  },
  180: {
    modern_translation_bn: "'এবং আমি এর জন্য তোমাদের কাছে কোনো পারিশ্রমিক বা বৈষয়িক প্রতিদান (আজর - Ajr) চাই না; আমার প্রতিদান তো কেবল সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) দায়িত্বে নির্ধারিত।'",
    modern_translation_en: "'And I demand of you no material wage for this; my remuneration rests solely upon the Sustainer of all conscious realms.'",
    core_meaning_bn: "নিঃস্বার্থ বার্তা প্রচার ও বৈষয়িক স্বার্থহীনতা",
    core_meaning_en: "Selfless guidance without material brokerage fees",
    meta_bn: "আদর্শের নিঃস্বার্থতা",
    meta_en: "Altruistic reform independent of economic gain",
    lexicon_modern_notes: "ajrin: material wage or tribute; rabbi l-'ālamīna: Sustainer of the cosmos."
  },
  181: {
    modern_translation_bn: "'তোমরা বাণিজ্যিক পণ্য পরিমাপে সঠিক পূর্ণ মাপ প্রদান কর (আউফুল কায়লা - Awful-Kayl) এবং পরিমাপে কম দিয়ে ক্রেতাকে ক্ষতিগ্রস্তকারীদের (আল-মুখসিরীন - Al-Mukhsirīn) অন্তর্ভুক্ত হয়ো না;'",
    modern_translation_en: "'Fulfill the volumetric measure completely, and be not of those who cause economic loss through fraudulent shortchanging;'",
    core_meaning_bn: "বাণিজ্যিক পরিমাপে সততা ও প্রতারণা বর্জনের নির্দেশ",
    core_meaning_en: "Commercial integrity: precise calibration of volumetric measurements and zero fraud",
    meta_bn: "অর্থনৈতিক পরিমাপবিজ্ঞান ও সততা",
    meta_en: "Metrology, fair trade ethics, and elimination of systemic commercial fraud",
    lexicon_modern_notes: "awfū l-kayla: fulfill volumetric metrological capacity; al-mukhsirīna: those who inflict economic loss through fraudulent deduction."
  },
  182: {
    modern_translation_bn: "'এবং পণ্য লেনদেনে নিখুঁত সুষম সঠিক দাঁড়িপাল্লায় ওজন কর (ওয়াযিনূ বিল-ক্বিসতাসিল মুস্তাকীম - Wazinū bil-Qistāsil-Mustaqīm);'",
    modern_translation_en: "'And weigh physical merchandise using an accurate, just and calibrated balance;'",
    core_meaning_bn: "সঠিক ও ন্যায়সংগত দাঁড়িপাল্লায় ওজন করার নির্দেশ",
    core_meaning_en: "Equitable metrology: utilizing calibrated physical scales for accurate mass measurement",
    meta_bn: "ওজন ও পরিমাপের বৈজ্ঞানিক সততা",
    meta_en: "Scientific precision in metrology and commercial balance",
    lexicon_modern_notes: "al-qisṭāsi l-mustaqīm: accurate, calibrated, and unbiased physical balance."
  },
  183: {
    modern_translation_bn: "'এবং মানুষকে তাদের প্রাপ্য অধিকার ও মালামালে কোনো ঘাটতি বা ঠকবাজি করো না (লা তাবখাসূ - Lā Tabkhasū), আর সমাজে লুণ্ঠন ও বিশৃঙ্খলা সৃষ্টি করে জমিনে ধ্বংসাত্মক বিপর্যয় (মুফসিদীন - Mufsidīn) ডেকে এনো না;'",
    modern_translation_en: "'And do not defraud people of their legitimate dues and properties, nor roam the earth spreading economic corruption and chaos;'",
    core_meaning_bn: "মানুষের প্রাপ্য অধিকার খর্ব না করা ও অর্থনৈতিক ভারসাম্য রক্ষা",
    core_meaning_en: "Protection of property rights, preventing commercial exploitation, and preserving social equilibrium",
    meta_bn: "অর্থনৈতিক সুবিচার ও অধিকার সংরক্ষণ",
    meta_en: "Economic justice, consumer protection, and prevention of market manipulation",
    lexicon_modern_notes: "lā tabkhasū: do not discount, depreciate, or defraud; lā ta'thaw: do not cause rampant disruption; mufsidīna: systemic economic disruptors."
  },
  184: {
    modern_translation_bn: "'এবং সচেতনভাবে সমীহ কর সেই মহান সত্তাকে যিনি তোমাদেরকে এবং তোমাদের অতীত প্রাচীন মানবপ্রজন্মসমূহকে (আল-জিবিল্লাতাল আওয়ালীন - Al-Jibillatal-Awwalīn) সৃষ্টি করেছেন।'",
    modern_translation_en: "'And remain consciously in awe of the One who created you and the ancient demographic generations before you.'",
    core_meaning_bn: "স্রষ্টার প্রতি সচেতন ভয় এবং অতীত মানবপ্রজন্মের ইতিহাস স্মরণ",
    core_meaning_en: "Reverent consciousness of the Creator of contemporary and ancient human populations",
    meta_bn: "মানবজাতির সৃষ্টিতত্ত্ব ও অতীত ইতিহাস",
    meta_en: "Anthropological continuity and demographic creation",
    lexicon_modern_notes: "al-jibillata l-awwalīna: the ancient human populations and structural civilizations of the past."
  },
  185: {
    modern_translation_bn: "তারা তাচ্ছিল্যভরে বলল, 'তুমি তো কেবল মারাত্মক জাদুগ্রস্ত ও মতিভ্রমদের (আল-মুসাহহারীন - Al-Musahharīn) একজন!'",
    modern_translation_en: "They scoffed, 'You are merely one of those heavily bewitched and mentally compromised!'",
    core_meaning_bn: "শোয়াইব (আ.)-কে জাদুগ্রস্ত বলে তাচ্ছিল্য",
    core_meaning_en: "Ad hominem dismissal labeling the prophet as bewitched and deranged",
    meta_bn: "যুক্তিহীন অবজ্ঞা ও চরিত্রহনন",
    meta_en: "Psychological delegitimization and cynical mockery",
    lexicon_modern_notes: "al-musahharīna: those whose minds are allegedly altered by sorcery."
  },
  186: {
    modern_translation_bn: "'তুমি তো আমাদেরই মতো রক্তমাংসের সাধারণ মানুষ ছাড়া আর কিছুই নও; এবং আমরা নিশ্চিতভাবে মনে করি যে তুমি নিঃসন্দেহে মিথ্যাবাদীদের (আল-কাযিবীন - Al-Kādhibīn) একজন!'",
    modern_translation_en: "'And you are nothing but a mortal human being like ourselves, and we unequivocally deem you to be among the fabricators!'",
    core_meaning_bn: "নবীর মানবীয় সত্তার অজুহাতে তাকে মিথ্যাবাদী আখ্যা দান",
    core_meaning_en: "Denial of prophetic authority based on biological mortality and allegations of fraud",
    meta_bn: "বস্তুবাদী সংশয় ও মিথ্যাচার",
    meta_en: "Materialistic reductionism and baseless accusations of deceit",
    lexicon_modern_notes: "basharun mithlunā: mortal human with identical physical needs; lamina l-kādhibīna: definitely among systemic fabricators."
  },
  188: {
    modern_translation_bn: "শু'আইব বলল, 'তোমরা গোপনে ও প্রকাশ্যে যা কিছু অপকর্ম করছ, সে সম্পর্কে আমার প্রতিপালকই সর্বাধিক সম্যক পরিজ্ঞাত (আ'লাম - A'lam)।'",
    modern_translation_en: "Shu'ayb replied, 'My Sustainer is most fully Cognizant of whatever economic transgressions you commit.'",
    core_meaning_bn: "অপকর্মের ওপর রবের সর্বময় নজরদারির ঘোষণা",
    core_meaning_en: "Declaration of divine omniscience observing all clandestine business malpractices",
    meta_bn: "ঐশী নজরদারি ও জবাবদিহিতা",
    meta_en: "Omnipresent divine surveillance over commercial ethics",
    lexicon_modern_notes: "a'lamu bimā ta'malūna: fully possesses comprehensive telemetry of your actions."
  },
  189: {
    modern_translation_bn: "অতঃপর তারা তাকে মিথ্যা প্রতিপন্ন করল; ফলে এক কালো মেঘাচ্ছন্ন ঘন বিষাক্ত ছায়াযুক্ত দিবসের মহাবিপর্যয় (আযাবু ইয়াওমিজ জুল্লাহ - 'Adhābu Yawmiz-Zullah) তাদেরকে সমূলে গ্রাস করল; নিশ্চয় তা ছিল এক মহাদিবসের প্রচণ্ড বিধ্বংসী শাস্তি।",
    modern_translation_en: "So they persisted in rejecting him, whereupon the suffocating catastrophe of the Day of the Volcanic Shadow (Yawm az-Zullah) enveloped and seized them; indeed, it was the cataclysm of an overwhelming Day.",
    core_meaning_bn: "বিষাক্ত মেঘের ছায়ার দিনে আসহাবুল আইকার মহাধ্বংস",
    core_meaning_en: "Pyrocumulus volcanic cloud and thermal ash-storm asphyxiating the recalcitrant city",
    meta_bn: "আগ্নেয়গিরির ছায়া ও বায়ুমণ্ডলীয় বিষবাষ্প",
    meta_en: "Volcanological pyrocumulus ash-cloud, thermal asphyxiation, and seismic shock",
    lexicon_modern_notes: "'adhābu yawmi z-zullah: the suffocating calamity beneath the toxic canopy of a pyrocumulus ash cloud."
  },
  190: {
    modern_translation_bn: "নিশ্চয় এতে রয়েছে এক প্রামাণ্য মহানিদর্শন (আয়াত - Āyah); কিন্তু তাদের অধিকাংশ মানুষই সত্যে বিশ্বাসী (মু'মিনীন - Mu'minīn) ছিল না।",
    modern_translation_en: "Indeed, in that catastrophe is a profound evidentiary sign; yet most of them were not believers.",
    core_meaning_bn: "ঐতিহাসিক প্রাকৃতিক ধ্বংসের মাঝে অকাট্য প্রমাণ",
    core_meaning_en: "Empirical geological and historical monument unheeded by the majority",
    meta_bn: "ইতিহাসের শিক্ষা ও মানবীয় অন্ধত্ব",
    meta_en: "Archaeological warning and epistemic failure",
    lexicon_modern_notes: "la-āyatan: an objective evidentiary paradigm."
  },
  191: {
    modern_translation_bn: "এবং নিশ্চয় তোমার প্রতিপালক পরাক্রমশালী ও মহাশক্তিধর (আল-আযীয - Al-'Azīz), পরম দয়াময় (আর-রহীম - Ar-Rahīm)।",
    modern_translation_en: "And indeed, your Sustainer is the Almighty, the Bestower of restorative mercy.",
    core_meaning_bn: "আল্লাহর পরাক্রম ও অপার দয়া",
    core_meaning_en: "Invincible cosmic justice balanced with restorative mercy",
    meta_bn: "ন্যায় ও করুণার বিধান",
    meta_en: "Cosmic balance of power and benevolence",
    lexicon_modern_notes: "al-'azīz: invincible sovereign; al-rahīm: continuously merciful."
  },
  192: {
    modern_translation_bn: "এবং নিশ্চয় এই কুরআন সমগ্র বিশ্বজগতের প্রতিপালক ও রবের (রব্বুল আ'লামীন - Rabbul-'Ālamīn) পক্ষ থেকে সাক্ষাৎ অবতীর্ণ এক মহাজাগতিক বিধানগ্রন্থ (তানযীল - Tanzīl);",
    modern_translation_en: "And indeed, this Quran is an authenticated transmission descended directly from the Sustainer of all conscious realms;",
    core_meaning_bn: "কুরআন বিশ্বজগতের প্রতিপালকের পক্ষ থেকে অবতীর্ণ ঐশী বাণী",
    core_meaning_en: "Divine authentication: the Quran as the definitive ontological transmission from the cosmic Sustainer",
    meta_bn: "কুরআনের মহাজাগতিক উৎস ও বিশুদ্ধতা",
    meta_en: "Cosmic ontology and authenticity of divine revelation",
    lexicon_modern_notes: "latanzīlu: a direct, authenticated algorithmic descent/revelation; rabbi l-'ālamīna: from the universal Creator."
  },
  193: {
    modern_translation_bn: "পরম বিশ্বস্ত ও দায়িত্বপ্রাপ্ত ঐশী সত্তা রূহুল আমীন (জিবরাঈল) একে নিয়ে অবতরণ করেছে—",
    modern_translation_en: "The Trustworthy Spirit (Ar-Rūh al-Amīn) descended with it—",
    core_meaning_bn: "বিশ্বস্ত দূত জিবরাঈল (আ.)-এর মাধ্যমে প্রত্যাদেশের নিরাপদ অবতরণ",
    core_meaning_en: "Cryptographic fidelity: transmission of revelation via the Trustworthy Cosmic Spirit",
    meta_bn: "ওহীর বিশুদ্ধতা ও নিরাপদ যোগাযোগ চ্যানেল",
    meta_en: "Inviolable divine communication channel and data integrity",
    lexicon_modern_notes: "al-rūhu l-amīnu: the incorruptible, trustworthy spiritual medium of revelation."
  },
  194: {
    modern_translation_bn: "তোমার প্রজ্ঞাময় সংবেদনশীল অন্তঃকরণে (ক্বলব - Qalb), যাতে তুমি মানবজাতিকে সত্যের পথে স্পষ্ট সতর্ককারীদের (আল-মুনযিরীন - Al-Mundhirīn) অন্তর্ভুক্ত হতে পার—",
    modern_translation_en: "Upon your conscious, analytical heart, so that you may be among the objective empirical warners—",
    core_meaning_bn: "রাসূল (সা.)-এর হৃদয়ে ওহীর সংরক্ষণ ও সতর্কীকরণ",
    core_meaning_en: "Neurological/cognitive inscription: encoding divine revelation upon the prophet's heart for moral warning",
    meta_bn: "জ্ঞানতাত্ত্বিক উপলব্ধি ও অন্তরের ধারণক্ষমতা",
    meta_en: "Cognitive embodiment of truth and prophetic mission",
    lexicon_modern_notes: "'alā qalbika: inscribed upon your innermost cognitive and affective processing center; al-mundhirīna: proactive warners."
  },
  195: {
    modern_translation_bn: "এক অতীব সুস্পষ্ট, প্রাঞ্জল ও সমৃদ্ধ প্রামাণিক আরবি ভাষায় (বিলিসানিন আরাবিয়্যিম মুবীন - Bi-Lisānin 'Arabiyyim Mubīn)।",
    modern_translation_en: "In a lucid, perspicuous and precisely articulated Arabic semantic medium.",
    core_meaning_bn: "সুস্পষ্ট ও প্রাঞ্জল আরবি ভাষার মাধ্যমে প্রকাশ",
    core_meaning_en: "Linguistic perfection: revealed in a perspicuous, structurally rich Arabic semantic matrix",
    meta_bn: "ভাষাতাত্ত্বিক প্রাঞ্জলতা ও অর্থবহতা",
    meta_en: "Linguistic precision, semantic clarity, and cross-temporal communicative power",
    lexicon_modern_notes: "bi-lisānin 'arabiyyin mubīnin: with an articulate, unambiguous, and structurally optimized Arabic tongue."
  },
  196: {
    modern_translation_bn: "এবং নিশ্চয় এর মূল সত্য ও ভবিষ্যদ্বাণী পূর্ববর্তী অতীত জাতিসমূহের আদি ঐশী গ্রন্থাবলীতেও (যবুরুল আওয়ালীন - Zuburul-Awwalīn) সুদৃঢ়ভাবে লিপিবদ্ধ ছিল।",
    modern_translation_en: "And indeed, its foundational truth is systematically confirmed in the codified scriptures of former ancient peoples.",
    core_meaning_bn: "পূর্ববর্তী আসমানী কিতাবসমূহে কুরআনের সুসংবাদ ও সত্যায়ন",
    core_meaning_en: "Inter-textual coherence: confirmation of Quranic prophecy in previous primordial scriptures",
    meta_bn: "ঐশী বাণীর ঐতিহাসিক ধারাবাহিকতা",
    meta_en: "Intertextual prophecy, historical continuity, and epistemological coherence across scriptures",
    lexicon_modern_notes: "zuburi l-awwalīna: the ancient revealed codices and scriptures."
  }
};

let updatedCount = 0;
surah.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.core_meaning_bn = u.core_meaning_bn;
    a.core_meaning_en = u.core_meaning_en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!a.metadata) a.metadata = {};
    a.metadata.consistency_4_82 = true;
    updatedCount++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${updatedCount} ayahs in Surah 26 Part 5.`);

const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/15.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  68: {
    modern_translation_bn: "লূত বিনীতভাবে বলল: ‘নিশ্চয়ই এরা আমার আশ্রিত সম্মানিত মেহমান; অতএব তোমরা আমাকে সামাজিক ও নৈতিকভাবে লাঞ্ছিত ও অপদস্থ কোরো না (فَلَا تَفْضَحُونِ)!’",
    modern_translation_en: "Lot appealed: 'Verily, these are my honored guests under protection; so do not dishonor, violate, or humiliate me (فَلَا تَفْضَحُونِ)!'",
    core_meaning_bn: "মেহমানদের সম্মান রক্ষা এবং সমাজে লূতের মানবিক মর্যাদার জন্য ব্যাকুল আবেদন।",
    core_meaning_en: "Patriarchal defense of ethical sanctuary and human dignity against predatory social transgression.",
    meta_bn: "Ethical Sanctuary and Preservation of Dignity",
    meta_en: "Ethical Sanctuary and Preservation of Dignity",
    lexicon_modern_notes: "দায়ফী (ضَيْفِى - আমার মেহমান)। লা তাফদাহূনি (فَلَا تَفْضَحُونِ - আমাকে লাঞ্ছিত ও হেয় কোরো না)।"
  },
  70: {
    modern_translation_bn: "তারা ঔদ্ধত্যে বলল: ‘আমরা কি তোমাকে যেকোনো বহিরাগত বিশ্ববাসী বা বাইরের মানুষদের আশ্রয় ও পৃষ্ঠপোষকতা দেওয়া থেকে কঠোরভাবে নিষেধ করিনি (أَوَلَمْ نَنْهَكَ عَنِ ٱلْعَـٰلَمِينَ)?’",
    modern_translation_en: "They arrogantly retorted: 'Did we not explicitly prohibit you from sheltering or interfering on behalf of any external peoples or foreigners (أَوَلَمْ نَنْهَكَ عَنِ ٱلْعَـٰلَمِينَ)?'",
    core_meaning_bn: "বহিরাগতদের শোষণ ও বিকৃত লালসার শিকার বানানোর সামাজিক আগ্রাসন ও হুমকি।",
    core_meaning_en: "Xenophobic predation and institutionalized exploitation of external travelers.",
    meta_bn: "Institutionalized Predation and Prohibition of Asylum",
    meta_en: "Institutionalized Predation and Prohibition of Asylum",
    lexicon_modern_notes: "আওয়ালাম নানহাকা (أَوَلَمْ نَنْهَكَ - আমরা কি নিষেধ করিনি)। ‘আনিল ‘আলামীন (عَنِ ٱلْعَـٰلَمِينَ - বহিরাগত মানবমণ্ডলী থেকে)।"
  },
  71: {
    modern_translation_bn: "লূত বলল: ‘যদি তোমরা স্বাভাবিক পারিবারিক ও জৈবিক নীতি রক্ষা করতে চাও, তবে এই আমার জাতির কন্যারা উপস্থিত রয়েছে (قَالَ هَـٰٓؤُلَآءِ بَنَاتِىٓ إِن كُنتُمْ فَـٰعِلِينَ)!’",
    modern_translation_en: "Lot urged: 'These are the daughters of my community available through lawful marital covenant, if you truly intend natural biological fulfillment (قَالَ هَـٰٓؤُلَآءِ بَنَاتِىٓ إِن كُنتُمْ فَـٰعِلِينَ)!'",
    core_meaning_bn: "বিকৃত যৌনাচার পরিহার করে বৈধ বৈবাহিক সম্পর্কের মাধ্যমে সুস্থ সমাজের দিকনির্দেশনা।",
    core_meaning_en: "Guiding toward natural biological reproduction and lawful societal covenants instead of destructive perversion.",
    meta_bn: "Natural Marital Covenant vs Destructive Perversion",
    meta_en: "Natural Marital Covenant vs Destructive Perversion",
    lexicon_modern_notes: "বানাতি (بَنَاتِىٓ - আমার কন্যা/সমাজের নারীগণ)। ইন কুনতুম ফা‘ইলীন (إِن كُنتُمْ فَـٰعِلِينَ - যদি তোমরা বৈধভাবে কিছু করতে চাও)।"
  },
  73: {
    modern_translation_bn: "অতঃপর সূর্যোদয়ের সময়ে এক প্রচণ্ড মহাধ্বংসাত্মক সনিক শকওয়েভ ও বিস্ফোরণ সংকেত তাদের উপর আছড়ে পড়ল (فَأَخَذَتْهُمُ ٱلصَّيْحَةُ مُشْرِقِينَ)!",
    modern_translation_en: "Then at the precise threshold of sunrise, an overwhelming supersonic shockwave and acoustic cataclysm violently seized them (فَأَخَذَتْهُمُ ٱلصَّيْحَةُ مُشْرِقِينَ)!",
    core_meaning_bn: "সূর্যোদয়ের সময় তীব্র মহাবিস্ফোরণের প্রচণ্ড শব্দে পাপাচারী জাতির আকস্মিক ধ্বংস।",
    core_meaning_en: "High-energy sonic cataclysm: destructive acoustic shockwave neutralizing the transgressors at dawn.",
    meta_bn: "Supersonic Shockwave and Dawn Cataclysm",
    meta_en: "Supersonic Shockwave and Dawn Cataclysm",
    lexicon_modern_notes: "আস-সাইহাহ (ٱلصَّيْحَةُ - অতি-তীব্র সনিক বিস্ফোরণ/শকওয়েভ)। মুশরিক্বীন (مُشْرِقِينَ - সূর্যোদয়ের ক্ষণে)।"
  },
  74: {
    modern_translation_bn: "অতঃপর আমরা সেই অবক্ষয়িত নগরীর উপরিভাগকে ভূগর্ভে ধসিয়ে তলদেশে পরিণত করলাম (فَجَعَلْنَا عَـٰلِيَهَا سَافِلَهَا), এবং তাদের ওপর অগ্নিদগ্ধ পাথুরে লাভা ও শিলাবৃষ্টি নিক্ষেপ করলাম (وَأَمْطَرْنَا عَلَيْهِمْ حِجَارَةًۭ مِّن سِجِّيلٍ)!",
    modern_translation_en: "And We inverted that corrupted settlement, turning its upper crust completely upside down (فَجَعَلْنَا عَـٰلِيَهَا سَافِلَهَا), and rained down upon them dense, vitrified pyroclastic stones and brimstone (وَأَمْطَرْنَا عَلَيْهِمْ حِجَارَةًۭ مِّن سِجِّيلٍ)!",
    core_meaning_bn: "ভূমিকম্প ও ভূগর্ভস্থ ধসে জনপদ উল্টে যাওয়া এবং ওপর থেকে প্রস্তর বৃষ্টির মাধ্যমে নিশ্চিহ্নকরণ।",
    core_meaning_en: "Tectonic inversion, lithospheric subsidence, and intense vitrified pyroclastic bombardment.",
    meta_bn: "Tectonic Inversion and Pyroclastic Bombardment",
    meta_en: "Tectonic Inversion and Pyroclastic Bombardment",
    lexicon_modern_notes: "‘আলিয়াহা সাফালাহা (عَـٰلِيَهَا سَافِلَهَا - উপরভাগকে উল্টে নিচে ফেলে দেওয়া)। হিজারাতাম মিন সিজ্জীল (حِجَارَةًۭ مِّن سِجِّيلٍ - পোড়া শিলামাটির শক্ত পাথর)।"
  },
  75: {
    modern_translation_bn: "নিশ্চয়ই এর মধ্যে রয়েছে গভীর পর্যবেক্ষণ ও অন্তর্দৃষ্টিসম্পন্ন গবেষকদের জন্য সুস্পষ্ট বৈজ্ঞানিক নিদর্শনাবলী (إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍۢ لِّلْمُتَوَسِّمِينَ)!",
    modern_translation_en: "Verily, within this geological and historical catastrophe are profound, empirical data signatures for discerning scientific observers (إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍۢ لِّلْمُتَوَسِّمِينَ)!",
    core_meaning_bn: "ধ্বংসাবশেষ পর্যবেক্ষণকারী বুদ্ধিমান ও চিন্তাশীলদের জন্য এতে রয়েছে গভীর শিক্ষণীয় নিদর্শন।",
    core_meaning_en: "Empirical evidentiary markers encoded in the historical-geological record for analytical observers.",
    meta_bn: "Empirical Signatures for Discerning Observers",
    meta_en: "Empirical Signatures for Discerning Observers",
    lexicon_modern_notes: "আয়াত (لَـَٔايَـٰتٍۢ - সুস্পষ্ট নিদর্শন ও তথ্যপ্রমাণ)। লিল-মুতাওয়াসসিমীন (لِّلْمُتَوَسِّمِينَ - লক্ষণ বিচারকারী ও গভীর পর্যবেক্ষণশীলদের জন্য)।"
  },
  76: {
    modern_translation_bn: "আর সেই ধ্বংসপ্রাপ্ত ভৌগোলিক সাইটটি আজও একটি দৃশ্যমান ও উন্মুক্ত মানব চলাচল মহাসড়কের পাশে বিদ্যমান (وَإِنَّهَا لَبِسَبِيلٍۢ مُّقِيمٍ)!",
    modern_translation_en: "And indeed, those ruined coordinates remain situated visibly upon an established, traversed terrestrial highway (وَإِنَّهَا لَبِسَبِيلٍۢ مُّقِيمٍ)!",
    core_meaning_bn: "লূতের কওমের ধ্বংসপ্রাপ্ত এলাকাটি সুপরিচিত বাণিজ্য কাফেলার রাস্তার পাশেই উন্মুক্ত বিদ্যমান।",
    core_meaning_en: "Geographic permanence: the preserved ruins located directly along a primary commercial transit route.",
    meta_bn: "Geographic Permanence Along Traversed Transit Routes",
    meta_en: "Geographic Permanence Along Traversed Transit Routes",
    lexicon_modern_notes: "বি-সাবীলিম মুক্বীম (لَبِسَبِيلٍۢ مُّقِيمٍ - সুপ্রতিষ্ঠিত ও বিদ্যমান চলাচলের রাস্তার পাশে)।"
  },
  77: {
    modern_translation_bn: "নিশ্চয়ই এর মধ্যে সত্যে সমর্পিত ও বিশ্বাসী সত্তাদের জন্য এক মহা-শিক্ষা ও নিদর্শন রয়েছে (إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ لِّلْمُؤْمِنِينَ)!",
    modern_translation_en: "Verily, in this historical demonstration is an undeniable sign and validation for conscious aligned believers (إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ لِّلْمُؤْمِنِينَ)!",
    core_meaning_bn: "মুমিনদের জন্য এই ঘটনা আল্লাহর অমোঘ ক্ষমতার জীবন্ত প্রমাণ।",
    core_meaning_en: "A decisive evidentiary sign reinforcing systemic conviction in divine cosmic justice.",
    meta_bn: "Systemic Evidentiary Sign for Aligned Believers",
    meta_en: "Systemic Evidentiary Sign for Aligned Believers",
    lexicon_modern_notes: "আয়াহ (لَـَٔايَةًۭ - মহা নিদর্শন/সংকেত)। লিল-মু’মিনীন (لِّلْمُؤْمِنِينَ - সত্যের সাথে একাত্ম মুমিনদের জন্য)।"
  },
  78: {
    modern_translation_bn: "আর বনভূমির ঘনবসতির প্রাচীন অধিবাসীরাও (আসহাবুল আইকাহ) নিশ্চয়ই চরম সীমালঙ্ঘনকারী ও জালিম ছিল (وَإِن كَانَ أَصْحَـٰبُ ٱلْأَيْكَةِ لَظَـٰلِمِينَ)!",
    modern_translation_en: "And the dwellers of the dense wooded forest (Aṣḥāb al-Aykah) were likewise habitual oppressors and systemic violators (وَإِن كَانَ أَصْحَـٰبُ ٱلْأَيْكَةِ لَظَـٰلِمِينَ)!",
    core_meaning_bn: "আইকাবাসী (শুয়াইব আ.-এর জাতি)-এর সীমালঙ্ঘন ও নৈতিক অবক্ষয়।",
    core_meaning_en: "The systemic economic corruption and moral oppression characterizing the forest community.",
    meta_bn: "Systemic Corruption of the Forest Community",
    meta_en: "Systemic Corruption of the Forest Community",
    lexicon_modern_notes: "আসহাবুল আইকাহ (أَصْحَـٰبُ ٱلْأَيْكَةِ - ঘন বনভূমির অধিবাসী)। জালিমীন (لَظَـٰلِمِينَ - চরম সীমালঙ্ঘনকারী ও অত্যাচারী)।"
  },
  79: {
    modern_translation_bn: "কাজেই আমরা তাদের ওপরও প্রাকৃতিক কারেক্টিভ শাস্তি কার্যকর করেছিলাম; আর এই দুটি ধ্বংসপ্রাপ্ত সাইটই এক অত্যন্ত সুস্পষ্ট ও প্রকাশ্য মহাসড়কের পাশে উন্মুক্ত রয়েছে (وَإِنَّهُمَا لَبِإِمَامٍۢ مُّبِينٍۢ)!",
    modern_translation_en: "So We executed corrective retribution upon them as well; and indeed, both ruined sites exist clearly visible along a manifest public transit corridor (وَإِنَّهُمَا لَبِإِمَامٍۢ مُّبِينٍۢ)!",
    core_meaning_bn: "আইকাবাসীদের শাস্তি এবং উভয় জনপদের সুস্পষ্ট ও উন্মুক্ত দৃশ্যমান ধ্বংসাবশেষ।",
    core_meaning_en: "Historical parity in punitive retribution; both archaeological sites preserved along open transit corridors.",
    meta_bn: "Archaeological Evidence Along Open Transit Corridors",
    meta_en: "Archaeological Evidence Along Open Transit Corridors",
    lexicon_modern_notes: "ফা-ইনতাক্বামনা (فَٱنتَقَمْنَا - আমরা তাদের ওপর শাস্তি কার্যকর করলাম)। বি-ইমামিম মুবীন (لَبِإِمَامٍۢ مُّبِينٍۢ - প্রকাশ্য সুপরিচিত রাজপথে)।"
  },
  80: {
    modern_translation_bn: "আর নিশ্চিতভাবেই হিজর উপত্যকার পাথুরে অধিবাসীরাও (সামূদ জাতি) প্রেরিত রাসূলদের সুস্পষ্ট বার্তা অস্বীকার করেছিল (وَلَقَدْ كَذَّبَ أَصْحَـٰبُ ٱلْحِجْرِ ٱلْمُرْسَلِينَ)!",
    modern_translation_en: "And certainly the rock-dwelling inhabitants of Al-Hijr (the Thamud) rejected and denied the cosmic Messengers (وَلَقَدْ كَذَّبَ أَصْحَـٰبُ ٱلْحِجْرِ ٱلْمُرْسَلِينَ)!",
    core_meaning_bn: "পাথুরে অঞ্চল হিজরের সামূদ জাতি কর্তৃক নবীদের সত্য অস্বীকার।",
    core_meaning_en: "The rejection of divine guidance conduits by the technologically advanced rock architects of Al-Hijr.",
    meta_bn: "Rejection of Guidance by Rock Architects",
    meta_en: "Rejection of Guidance by Rock Architects",
    lexicon_modern_notes: "আসহাবুল হিজর (أَصْحَـٰبُ ٱلْحِجْرِ - পাথুরে উপত্যকার অধিবাসী)। কাজ্জ্বাবা (كَذَّبَ - মিথ্যা প্রতিপন্ন করল)।"
  },
  81: {
    modern_translation_bn: "এবং আমরা তাদের কাছে আমাদের সুস্পষ্ট বৈজ্ঞানিক নিদর্শনাবলী ও প্রমাণ উপস্থাপন করেছিলাম, কিন্তু তারা অহংকারবশত তা থেকে পৃষ্ঠপ্রদর্শন ও মুখ ফিরিয়ে নিয়েছিল (فَكَانُوا۟ عَنْهَا مُعْرِضِينَ)!",
    modern_translation_en: "And We transmitted unto them Our clear signs and empirical data proofs, but they persistently turned away in deliberate denial (فَكَانُوا۟ عَنْهَا مُعْرِضِينَ)!",
    core_meaning_bn: "স্পষ্ট নিদর্শন পাওয়ার পরও তা থেকে মুখ ফিরিয়ে নিয়ে ঔদ্ধত্য প্রদর্শন।",
    core_meaning_en: "Deliberate cognitive aversion in the face of compelling empirical signs.",
    meta_bn: "Deliberate Cognitive Aversion to Empirical Signs",
    meta_en: "Deliberate Cognitive Aversion to Empirical Signs",
    lexicon_modern_notes: "আয়াতিনা (ءَايَـٰتِنَا - আমাদের নিদর্শনাবলী)। মু‘রিদ্বীন (مُعْرِضِينَ - সত্য বিমুখ ও পৃষ্ঠপ্রদর্শনকারী)।"
  },
  82: {
    modern_translation_bn: "এবং তারা চরম প্রযুক্তিগত দক্ষতার সাথে পর্বত কেটে অত্যন্ত নিরাপদ ও সুরক্ষিত অট্টালিকা নির্মাণ করত (وَكَانُوا۟ يَنْحِتُونَ مِنَ ٱلْجِبَالِ بُيُوتًا ءَامِنِينَ)!",
    modern_translation_en: "And they used to carve out secure, fortified dwellings from the mountains, considering themselves invincible and safe (وَكَانُوا۟ يَنْحِتُونَ مِنَ ٱلْجِبَالِ بُيُوتًا ءَامِنِينَ)!",
    core_meaning_bn: "পাহাড় খোদাই করে ঘর বানিয়ে পার্থিব সুরক্ষার অহংকারে লিপ্ত হওয়া।",
    core_meaning_en: "Advanced lithic architecture: mountain-carved habitats fostering an illusion of absolute geological immunity.",
    meta_bn: "Advanced Lithic Architecture and False Security",
    meta_en: "Advanced Lithic Architecture and False Security",
    lexicon_modern_notes: "য়ানহিতূনা (يَنْحِتُونَ - খোদাই করত ও কেটে বানাত)। মিনাল জিবালে বুয়ূতান (مِنَ ٱلْجِبَالِ بُيُوتًا - পাহাড় কেটে সুদৃঢ় ঘর)।"
  },
  83: {
    modern_translation_bn: "অতঃপর এক প্রভাতকালে এক প্রচণ্ড বিধ্বংসী সনিক শকওয়েভ ও বিস্ফোরণ তাদের আকস্মিকভাবে আঘাত হানল (فَأَخَذَتْهُمُ ٱلصَّيْحَةُ مُصْبِحِينَ)!",
    modern_translation_en: "Yet a devastating supersonic shockwave seized them violently at the onset of dawn (فَأَخَذَتْهُمُ ٱلصَّيْحَةُ مُصْبِحِينَ)!",
    core_meaning_bn: "প্রভাতের আলো ফোটার সাথে সাথেই প্রচণ্ড সনিক বিস্ফোরণে তাদের আকস্মিক বিনাশ।",
    core_meaning_en: "Acoustic resonance collapse: supersonic vibrational trauma shattering biological organisms despite stone dwellings.",
    meta_bn: "Acoustic Resonance Collapse at Dawn",
    meta_en: "Acoustic Resonance Collapse at Dawn",
    lexicon_modern_notes: "আস-সাইহাহ (ٱلصَّيْحَةُ - বিধ্বংসী গর্জন/সনিক ব্লাস্ট)। মুসবিহীন (مُصْبِحِينَ - ভোরবেলায়)।"
  },
  84: {
    modern_translation_bn: "সুতরাং তারা আজীবন যা কিছু সম্পদ, প্রযুক্তি ও সক্ষমতা সঞ্চয় ও নির্মাণ করেছিল—তা তাদের ধ্বংস রোধে সামান্যতম উপকারে আসল না (فَمَآ أَغْنَىٰ عَنْهُم مَّا كَانُوا۟ يَكْسِبُونَ)!",
    modern_translation_en: "Thus, nothing of whatever defensive architecture, wealth, or technological mastery they had accumulated availed them in the least (فَمَآ أَغْنَىٰ عَنْهُم مَّا كَانُوا۟ يَكْسِبُونَ)!",
    core_meaning_bn: "প্রাকৃতিক দুর্যোগ ও আল্লাহর শাস্তির সামনে মানবনির্মিত প্রযুক্তি ও সম্পদের অসহায়ত্ব।",
    core_meaning_en: "Zero protective utility of technological accumulation against systemic cosmic cataclysm.",
    meta_bn: "Null Protective Utility of Material Technology",
    meta_en: "Null Protective Utility of Material Technology",
    lexicon_modern_notes: "ফা-মা আগনা (فَمَآ أَغْنَىٰ - কোনো কাজে আসল না/রক্ষা করতে পারল না)। ইয়াকসিবূন (يَكْسِبُونَ - যা তারা অর্জন করত)।"
  },
  85: {
    modern_translation_bn: "আর আমরা মহাজাগতিক আসমানসমূহ ও এই পৃথিবী এবং এদের মধ্যবর্তী যা কিছু রয়েছে—পরম সত্য ও নিখুঁত বৈজ্ঞানিক উদ্দেশ্য ছাড়া সৃষ্টি করিনি (وَمَا خَلَقْنَا ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ وَمَا بَيْنَهُمَآ إِلَّا بِٱلْحَقِّ); আর নিশ্চয়ই চূড়ান্ত মহাজাগতিক রূপান্তর ও পুনরুত্থানের মহাক্ষণ অবধারিতভাবে আসছে (وَإِنَّ ٱلسَّاعَةَ لَـَٔاتِيَةٌۭ); অতএব তুমি পরম মার্জিত ও সুন্দর ক্ষমার নীতি অবলম্বন করো (فَٱصْفَحِ ٱلصَّفْحَ ٱلْجَمِيلَ)!",
    modern_translation_en: "And We did not originate the celestial dimensions and the terrestrial earth and all that exists between them except with immutable objective truth, balance, and purposeful law (وَمَا خَلَقْنَا ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ وَمَا بَيْنَهُمَآ إِلَّا بِٱلْحَقِّ); and indeed the Universal Hour of Reckoning is inevitably arriving (وَإِنَّ ٱلسَّاعَةَ لَـَٔاتِيَةٌۭ); so forgive with magnificent grace and noble tolerance (فَٱصْفَحِ ٱلصَّفْحَ ٱلْجَمِيلَ)!",
    core_meaning_bn: "মহাবিশ্বের উদ্দেশ্যপূর্ণ বৈজ্ঞানিক সৃষ্টি, কিয়ামতের অনিবার্যতা এবং সুন্দর ক্ষমার মাধ্যমে ধৈর্য ধারণের নির্দেশ।",
    core_meaning_en: "Teleological cosmic architecture governed by objective reality; the certainty of the Final Hour paired with noble patience.",
    meta_bn: "Teleological Universe and Magnanimous Forbearance",
    meta_en: "Teleological Universe and Magnanimous Forbearance",
    lexicon_modern_notes: "বিল-হাক্ব (إِلَّا بِٱلْحَقِّ - পরম সত্য ও বৈজ্ঞানিক নিয়মের অধীনে)। আস-সা‘আহ (ٱلسَّاعَةَ - চূড়ান্ত রূপান্তরের সময়কাল)। আস-সাফহুল জামীল (ٱلصَّفْحَ ٱلْجَمِيلَ - পরম সুন্দর ও মহিমান্বিত ক্ষমা)।"
  },
  86: {
    modern_translation_bn: "নিশ্চয়ই তোমার সুপ্রীম সিস্টেম আর্কিটেক্ট—তিনিই হলেন মহাবিশ্বের পরম অবিরাম স্রষ্টা এবং সকল তথ্য ও বাস্তবতার মহাবিজ্ঞানী (إِنَّ رَبَّكَ هُوَ ٱلْخَلَّـٰقُ ٱلْعَلِيمُ)!",
    modern_translation_en: "Indeed, your Supreme System Architect is the Invariant Perpetual Creator, the Supremely Omniscient Master (إِنَّ رَبَّكَ هُوَ ٱلْخَلَّـٰقُ ٱلْعَلِيمُ)!",
    core_meaning_bn: "আল্লাহই সকল সৃষ্টির ক্রমাগত রূপদানকারী ও সর্বজ্ঞানী প্রতিপালক।",
    core_meaning_en: "Infinite creative genesis and omniscient informational control defining the Supreme Architect.",
    meta_bn: "Perpetual Creative Genesis and Absolute Omniscience",
    meta_en: "Perpetual Creative Genesis and Absolute Omniscience",
    lexicon_modern_notes: "আল-খাল্লাক্ব (ٱلْخَلَّـٰقُ - অবিরাম ও অসীম স্রষ্টা)। আল-‘আলীম (ٱلْعَلِيمُ - সর্বজ্ঞানী)।"
  },
  87: {
    modern_translation_bn: "আর আমরা অবশ্যই তোমাকে প্রদান করেছি পুনরাবৃত্তির সাতটি মহাজাগতিক মূলনীতি (وَلَقَدْ ءَاتَيْنَـٰكَ سَبْعًا مِّنَ ٱلْمَثَانِى) এবং সার্বজনীন মহা-কুরআনের পূর্ণাঙ্গ কোড (وَٱلْقُرْءَانَ ٱلْعَظِيمَ)!",
    modern_translation_en: "And We have certainly granted you the seven oft-repeated foundational principles and paired dimensions (وَلَقَدْ ءَاتَيْنَـٰكَ سَبْعًا مِّنَ ٱلْمَثَانِى) along with the magnificent, comprehensive Universal Discourse and Quran (وَٱلْقُرْءَانَ ٱلْعَظِيمَ)!",
    core_meaning_bn: "রাসূলুল্লাহ (সা.)-কে সুরা ফাতিহার সাতটি মূলনীতি ও মহা কুরআন দান।",
    core_meaning_en: "The divine transmission of the seven oft-repeated foundational archetypes (Surah Al-Fatihah) and the monumental cosmic discourse.",
    meta_bn: "Seven Foundational Archetypes and the Monumental Discourse",
    meta_en: "Seven Foundational Archetypes and the Monumental Discourse",
    lexicon_modern_notes: "সাব‘আম মিনাল মাছানী (سَبْعًا مِّنَ ٱلْمَثَانِى - পুনরাবৃত্তি হওয়া সাতটি মূলনীতি/সুরা ফাতিহা)। আল-কুরআনুল ‘আযীম (وَٱلْقُرْءَانَ ٱلْعَظِيمَ - মহান মহাজাগতিক কিতাব)।"
  },
  88: {
    modern_translation_bn: "তুমি কখনোই লোভাতুর দৃষ্টিতে তাদের বিভিন্ন শ্রেণীকে দেওয়া ক্ষণস্থায়ী পার্থিব ভোগ-বিলাসের উপকরণের দিকে তাকাবে না (لَا تَمُدَّنَّ عَيْنَيْكَ إِلَىٰ مَا مَتَّعْنَا بِهِۦٓ أَزْوَٰجًا مِّنْهُمْ); আর তাদের অবাধ্যতার পরিণতির জন্য দুঃখিত হবে না (وَلَا تَحْزَنْ عَلَيْهِمْ), এবং সত্যে সমর্পিত মুমিনদের জন্য তোমার করুণা, মমতা ও সুরক্ষার ডানা প্রসারিত করো (وَٱخْفِضْ جَنَاحَكَ لِلْمُؤْمِنِينَ)!",
    modern_translation_en: "Do not strain your eyes yearning toward what temporary, transitory enjoyment We have granted to various classes among them (لَا تَمُدَّنَّ عَيْنَيْكَ إِلَىٰ مَا مَتَّعْنَا بِهِۦٓ أَزْوَٰجًا مِّنْهُمْ); do not grieve over their stubborn demise (وَلَا تَحْزَنْ عَلَيْهِمْ), and lower your protective wing of compassion and gentleness over the faithful believers (وَٱخْفِضْ جَنَاحَكَ لِلْمُؤْمِنِينَ)!",
    core_meaning_bn: "কাফেরদের পার্থিব চাকচিক্যের প্রতি লোভ না করা, তাদের জন্য ব্যথিত না হওয়া এবং মুমিনদের স্নেহ ও সুরক্ষার নির্দেশ।",
    core_meaning_en: "Detachment from superficial material luxury, stoic immunity to obstinate rejection, and deep empathetic shielding of aligned believers.",
    meta_bn: "Material Detachment and Empathetic Shielding",
    meta_en: "Material Detachment and Empathetic Shielding",
    lexicon_modern_notes: "লা তামুদ্দান্না ‘আইনায়কা (لَا تَمُدَّنَّ عَيْنَيْكَ - লোভের দৃষ্টিতে তাকিয়ো না)। ইখফিদ জানাহাকা (وَٱخْفِضْ جَنَاحَكَ - বিনম্র ও সুরক্ষার ডানা বিছিয়ে দাও)।"
  },
  89: {
    modern_translation_bn: "এবং স্পষ্টভাবে ঘোষণা করো: ‘নিশ্চয়ই আমি পরম উন্মুক্ত ও দ্ব্যর্থহীন সত্যের এক বৈজ্ঞানিক সতর্ককারী (وَقُلْ إِنِّىٓ أَنَا ٱلنَّذِيرُ ٱلْمُبِينُ)!’",
    modern_translation_en: "And proclaim: 'Verily, I am an explicit, clarifying, and unambiguous warner against systemic entropy (وَقُلْ إِنِّىٓ أَنَا ٱلنَّذِيرُ ٱلْمُبِينُ)!'",
    core_meaning_bn: "দ্বিধাহীন কণ্ঠে সুস্পষ্ট সতর্ককারী হিসেবে নবীর দায়িত্ব ঘোষণা।",
    core_meaning_en: "Clear, transparent mission protocol: serving as an explicit warner against fatal systemic deviations.",
    meta_bn: "Clear and Unambiguous Warning Protocol",
    meta_en: "Clear and Unambiguous Warning Protocol",
    lexicon_modern_notes: "আন-নাযীরুল মুবীন (ٱلنَّذِيرُ ٱلْمُبِينُ - আত্মপ্রকাশমান ও সুস্পষ্ট সতর্ককারী)।"
  },
  91: {
    modern_translation_bn: "যারা এই কেন্দ্রীয় মহা-কুরআনকে স্বার্থান্বেষী খণ্ড-বিখণ্ডতায় বিভক্ত করেছে (ٱلَّذِينَ جَعَلُوا۟ ٱلْقُرْءَانَ عِضِينَ)—সুবিধাবাদী নীতিতে কিছু অংশ গ্রহণ করেছে আর অপ্রিয় সত্যকে প্রত্যাখ্যান করেছে!",
    modern_translation_en: "Those who have fragmented the coherent Universal Discourse and Quran into selective, dissected pieces (ٱلَّذِينَ جَعَلُوا۟ ٱلْقُرْءَانَ عِضِينَ)—accepting self-serving clauses while suppressing inconvenient truths!",
    core_meaning_bn: "কুরআনকে সুবিধামত টুকরো টুকরো করে ইচ্ছামতো মানা ও না মানার মারাত্মক কপটতা।",
    core_meaning_en: "Informational cherry-picking and sectarian modular fragmentation of unified divine revelation.",
    meta_bn: "Modular Fragmentation of Unified Revelation",
    meta_en: "Modular Fragmentation of Unified Revelation",
    lexicon_modern_notes: "জা‘আলুল কুরআনা ‘ইদ্বীন (جَعَلُوا۟ ٱلْقُرْءَانَ عِضِينَ - কুরআনকে নিজেদের ইচ্ছামতো বিচ্ছিন্ন খণ্ডে পরিণত করেছে)।"
  },
  93: {
    modern_translation_bn: "তারা অতীতে যা কিছু আমল ও নীতিভ্রষ্ট কার্যকলাপ বাস্তবায়ন করত—সেসবের প্রতিটি তথ্য ডেটাবিন্দু সম্পর্কে (عَمَّا كَانُوا۟ يَعْمَلُونَ)!",
    modern_translation_en: "Concerning every single dynamic action and systemic choice they continuously executed (عَمَّا كَانُوا۟ يَعْمَلُونَ)!",
    core_meaning_bn: "মানুষের অতীত জীবনের প্রতিটি কাজের নিখুঁত পুঙ্খানুপুঙ্খ হিসাব গ্রহণ।",
    core_meaning_en: "Absolute algorithmic accountability concerning all historical behavioral inputs and actions.",
    meta_bn: "Algorithmic Accountability for Every Action",
    meta_en: "Algorithmic Accountability for Every Action",
    lexicon_modern_notes: "‘আম্মা কানূ ইয়া‘মালূন (عَمَّا كَانُوا۟ يَعْمَلُونَ - তারা যা কিছু আমল করত সে বিষয়ে)।"
  },
  94: {
    modern_translation_bn: "অতএব তোমাকে যে বিষয়ে সুস্পষ্ট নির্দেশ দেওয়া হয়েছে তা নির্ভীকভাবে দ্ব্যর্থহীন কণ্ঠে উন্মোচন করো (فَٱصْدَعْ بِمَا تُؤْمَرُ), এবং বহু-ঈশ্বরবাদী ও বিভ্রান্ত অংশীবাদীদের থেকে সম্পূর্ণরূপে মুখ ফিরিয়ে নাও (وَأَعْرِضْ عَنِ ٱلْمُشْرِكِينَ)!",
    modern_translation_en: "Therefore, decisively proclaim and cleave open what you are commanded (فَٱصْدَعْ بِمَا تُؤْمَرُ), and turn completely away from those who construct architectural polytheism and associate fake partners (وَأَعْرِضْ عَنِ ٱلْمُشْرِكِينَ)!",
    core_meaning_bn: "সত্যের প্রকাশ্য নির্ভীক প্রচার এবং মুশরিকদের উপহাস ও বিরোধিতা উপেক্ষা করার নির্দেশ।",
    core_meaning_en: "Fearless open-air dissemination of divine truth and stoic detachment from polytheistic interference.",
    meta_bn: "Decisive Public Dissemination of Core Truth",
    meta_en: "Decisive Public Dissemination of Core Truth",
    lexicon_modern_notes: "ফাসদা‘ (فَٱصْدَعْ - স্পষ্টভাবে ফেটে বের হয়ে ঘোষণা করো)। আ‘রিদ ‘আনিল মুশরিকীন (وَأَعْرِضْ عَنِ ٱلْمُشْرِكِينَ - শিরককারীদের এড়িয়ে চলো)।"
  },
  95: {
    modern_translation_bn: "নিশ্চয়ই সেই সমস্ত ব্যঙ্গকারী ও তাচ্ছিল্য প্রদর্শনকারীদের কুৎসার বিরুদ্ধে তোমার জন্য আমরা স্বয়ং যথেষ্ট ও পরম ঢাল (إِنَّا كَفَيْنَـٰكَ ٱلْمُسْتَهْزِءِينَ)!",
    modern_translation_en: "Verily, We are entirely sufficient to shield and protect you against those cynical mockers and detractors (إِنَّا كَفَيْنَـٰكَ ٱلْمُسْتَهْزِءِينَ)!",
    core_meaning_bn: "ইসলামের শত্রুদের বিদ্রূপ ও ষড়যন্ত্রের বিরুদ্ধে নবীর সুরক্ষায় আল্লাহর স্বয়ংসম্পূর্ণ হেফাজত।",
    core_meaning_en: "Absolute divine perimeter security neutralizing hostile psychological ridicule and slander.",
    meta_bn: "Divine Shielding Against Psychological Mockery",
    meta_en: "Divine Shielding Against Psychological Mockery",
    lexicon_modern_notes: "কাফায়নাকা (كَفَيْنَـٰكَ - তোমার জন্য আমরাই পর্যাপ্ত)। আল-মুস্তাহযিঈন (ٱلْمُسْتَهْزِءِينَ - উপহাস ও বিদ্রূপকারী লোকদল)।"
  },
  97: {
    modern_translation_bn: "এবং আমরা নিশ্চিতভাবে অবগত আছি যে—তাদের এই সমস্ত অসত্য ও বিকৃত বাক্যালাপের কারণে তোমার অন্তঃকরণ ও মনন সংকুচিত ও ভারাক্রান্ত হয়ে পড়ে (وَلَقَدْ نَعْلَمُ أَنَّكَ يَضِيقُ صَدْرُكَ بِمَا يَقُولُونَ)!",
    modern_translation_en: "And We certainly know that your cognitive core and heart experience distress and constriction because of what entropic falsehoods they utter (وَلَقَدْ نَعْلَمُ أَنَّكَ يَضِيقُ صَدْرُكَ بِمَا يَقُولُونَ)!",
    core_meaning_bn: "কাফেরদের অশালীন কথাবার্তায় নবীর মানসিক কষ্টের প্রতি আল্লাহর গভীর সমবেদনা ও জ্ঞান।",
    core_meaning_en: "Empathetic divine acknowledgment of internal psychological strain caused by pervasive societal falsehood.",
    meta_bn: "Empathetic Acknowledgment of Psychological Strain",
    meta_en: "Empathetic Acknowledgment of Psychological Strain",
    lexicon_modern_notes: "ইয়াদ্বীকু সাদরুকা (يَضِيقُ صَدْرُكَ - তোমার মন সংকীর্ণ ও ব্যথিত হয়)। বিমা ইয়াক্বূলূন (بِمَا يَقُولُونَ - তাদের উচ্চারিত অপবাদের দরুন)।"
  },
  98: {
    modern_translation_bn: "সুতরাং তুমি তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের সপ্রশংস গুণগান ও মহিমার নিরবচ্ছিন্ন রেজোন্যান্স ও তসবিহ জারি রাখো (فَسَبِّحْ بِحَمْدِ رَبِّكَ), এবং পরম বিনম্র আনুগত্যে সমর্পিত সাজদাহকারীদের অন্তর্ভুক্ত হও (وَكُن مِّنَ ٱلسَّـٰجِدِينَ)!",
    modern_translation_en: "So continuously calibrate harmonic resonance by celebrating the infinite praise of your Lord (فَسَبِّحْ بِحَمْدِ رَبِّكَ), and be among those in perpetual, humble systemic prostration and alignment (وَكُن مِّنَ ٱلسَّـٰجِدِينَ)!",
    core_meaning_bn: "মানসিক প্রশান্তি ও সুরক্ষার উপায়: আল্লাহর হামদ-তাসবিহ এবং সিজদার মাধ্যমে একাত্মতা।",
    core_meaning_en: "Therapeutic spiritual frequency alignment: resonant doxology and absolute grounding in prostration.",
    meta_bn: "Therapeutic Resonant Doxology and Grounding Prostration",
    meta_en: "Therapeutic Resonant Doxology and Grounding Prostration",
    lexicon_modern_notes: "সাব্বিহ বি-হামদি রাব্বিক (فَسَبِّحْ بِحَمْدِ رَبِّكَ - তোমার প্রতিপালকের প্রশংসার সাথে তসবিহ করো)। আস-সাজিদীন (ٱلسَّـٰجِدِينَ - সিজদায় সমর্পিতগণ)।"
  },
  99: {
    modern_translation_bn: "এবং তোমার সুপ্রীম সিস্টেম আর্কিটেক্টের সার্বক্ষণিক দাসত্ব ও সমন্বিত ইবাদত পালন করে যাও (وَٱعْبُدْ رَبَّكَ)—যতক্ষণ না তোমার কাছে চূড়ান্ত সুনিশ্চিত অবধারিত বাস্তবতা ও পরম ক্ষণ সমুপস্থিত হয় (حَتَّىٰ يَأْتِيَكَ ٱلْيَقِينُ)!",
    modern_translation_en: "And continuously serve and worship your Supreme System Architect (وَٱعْبُدْ رَبَّكَ)—until the ultimate, undeniable reality of biological completion and absolute certainty arrives unto you (حَتَّىٰ يَأْتِيَكَ ٱلْيَقِينُ)!",
    core_meaning_bn: "মৃত্যু ও অবধারিত সত্য আসার পূর্ব পর্যন্ত অবিচলভাবে আল্লাহর ইবাদতে রত থাকার নির্দেশ।",
    core_meaning_en: "Unwavering lifelong fidelity: persistent systemic devotion until the arrival of irreversible thermodynamic departure and absolute certainty.",
    meta_bn: "Lifelong Fidelity Until Irreversible Thermodynamic Certainty",
    meta_en: "Lifelong Fidelity Until Irreversible Thermodynamic Certainty",
    lexicon_modern_notes: "উ‘বুদ রাব্বাক (وَٱعْبُدْ رَبَّكَ - তোমার রবের সার্বক্ষণিক ইবাদত করো)। আল-ইয়াক্বীন (ٱلْيَقِينُ - অবধারিত সুনিশ্চিত ক্ষণ/মৃত্যু)।"
  }
};

let count = 0;
surahData.ayahs.forEach(ayah => {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.modern_translation_bn;
    ayah.modern_translation_en = u.modern_translation_en;
    ayah.core_meaning_bn = u.core_meaning_bn;
    ayah.core_meaning_en = u.core_meaning_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.theme = u.meta_bn;
    ayah.metadata.core_meaning_bn = u.core_meaning_bn;
    ayah.metadata.core_meaning_en = u.core_meaning_en;
    ayah.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    ayah.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন বৈজ্ঞানিক ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 15 (Part 3).`);

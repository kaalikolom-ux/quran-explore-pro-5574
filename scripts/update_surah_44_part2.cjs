const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/44.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  31: {
    bn: "ফেরাউনের হাত থেকে; নিশ্চয় সে ছিল এক চরম উদ্ধত স্বৈরাচারী এবং সীমালঙ্ঘনকারীদের অন্তর্ভুক্ত ('আলিয়াম মিনাল মুসরিফীন - 'āliyam mina l-musrifīn)।",
    en: "From Pharaoh; indeed, he was an arrogant, tyrannical autocrat from among the chronic transgressors.",
    core_bn: "স্বৈরশাসনের পতন ও উদ্ধত অহংকারের অবসান",
    core_en: "Liberation from autocratic totalitarianism and systemic transgression",
    meta_bn: "স্বৈরাচারী শাসকেরা যখন নিজেদের আইনের ঊর্ধ্বে মনে করে এবং সীমা অতিক্রম করে, তখনই তাদের অনিবার্য পতনের সূচনা হয়।",
    meta_en: "Sociological pathology: autocratic hegemony ('Aliyan) and systemic excess (Musrifin) produce structural fragility.",
    lexicon: "مِن فِرْعَوْنَ: from Pharaoh; عَالِيًا (āliyan): haughty, arrogant despot; الْمُسْرِفِينَ (al-musrifīn): the transgressors."
  },
  32: {
    bn: "আর নিশ্চয় আমরা সুনির্দিষ্ট জ্ঞানের ভিত্তিতে তাদেরকে তৎকালীন সমগ্র বিশ্বের মানবগোষ্ঠীর ওপর অগ্রাধিকার দিয়ে নির্বাচন করেছিলাম (ওয়া লাক্বাদিখ তারনাহুম 'আলা 'ইলমিন 'আলাল 'আলামীন - wa-laqad ikhtarnāhum 'alā 'ilmin 'ala l-'ālamīn);",
    en: "And We deliberately chose and distinguished them based on comprehensive knowledge over the contemporary civilizations of the world;",
    core_bn: "জ্ঞানের ভিত্তিতে জাতি নির্বাচন ও ঐতিহাসিক দায়িত্ব",
    core_en: "Informed meritocratic selection over contemporary populations based on divine knowledge",
    meta_bn: "কোনো জাতিকে নির্বাচন কোনো অন্ধ পক্ষপাতিত্ব নয়, বরং সুনির্দিষ্ট জ্ঞান ও দায়িত্বের ভিত্তিতে করা হয়; কিন্তু তারা পরে পথভ্রষ্ট হয়েছিল।",
    meta_en: "Epistemic selection: historical mandates are conferred deliberately based on comprehensive criteria ('Ala 'Ilm), demanding high systemic fidelity.",
    lexicon: "اخْتَرْنَاهُمْ (ikhtarnāhum): We chose/selected them; عَلَىٰ عِلْمٍ ('alā 'ilm): based on verified knowledge; عَلَى الْعَالَمِينَ: over the worlds/contemporary nations."
  },
  33: {
    bn: "এবং আমরা তাদেরকে এমন বহু অলৌকিক ও স্পষ্ট নিদর্শন দান করেছিলাম যাতে সুস্পষ্ট পরীক্ষা নিহিত ছিল (মা ফীহি বালা'উম মুবীন - mā fīhi balā'um mubīn)।",
    en: "And We presented unto them of the empirical signs that which constituted a manifest, rigorous test.",
    core_bn: "ঐশী নিদর্শনসমূহের মাধ্যমে জাতির নৈতিক পরীক্ষা",
    core_en: "Pedagogical signs serving as manifest ethical and empirical auditions",
    meta_bn: "অলৌকিক সাহায্য ও প্রাচুর্য আসলে আনুগত্যের কঠিন পরীক্ষা; ক্ষমতার সাথে সাথে জবাবদিহিতাও বহুগুণ বেড়ে যায়।",
    meta_en: "Auditing protocols: extraordinary signs (Ayat) function as stress-tests (Bala'un Mubin) evaluating civilizational fidelity.",
    lexicon: "مَا فِيهِ بَلَاءٌ مُّبِينٌ: wherein was a clear trial/test/audition."
  },
  34: {
    bn: "নিশ্চয় এই মক্কার মুশরিকরা দাম্ভিকতার সাথে বলে থাকে (ইন্না হাউলা'ই লাইয়াক্বূলূন - inna hā'ulā'i la-yaqūlūn):",
    en: "Indeed, these contemporary polytheists audaciously declare:",
    core_bn: "অবিশ্বাসীদের অজ্ঞতাপ্রসূত যুক্তিহীন বক্তব্য",
    core_en: "Materialist reductionism: dogmatic denial of metaphysical continuity",
    meta_bn: "বস্তুবাদী চিন্তাধারা সবসময় পার্থিব জীবনের সীমাবদ্ধ অভিজ্ঞতার বাইরে কোনো বাস্তবতা মানতে অস্বীকার করে।",
    meta_en: "Dogmatic closure: reductive materialists extrapolate from immediate physical senses to deny higher-dimensional existential phases.",
    lexicon: "إِنَّ هَـٰٓؤُلَاءِ (inna hā'ulā'): surely these people; لَيَقُولُونَ (layaqūlūn): surely say."
  },
  35: {
    bn: "'আমাদের এই পার্থিব প্রথম মৃত্যুই তো একমাত্র সমাপ্তি (ইন হিয়া ইল্লা মাওতাতুনাল ঊলা - in hiya illā mawtatuna l-ūlā), আর আমাদের কখনোই পুনরায় পুনরুত্থিত করা হবে না (ওয়া মা নাহনু বিমুনশারীন - wa-mā naḥnu bimunsharīn)।",
    en: "'There is nothing beyond our initial physical biological death, and we shall never be resurrected into new life!",
    core_bn: "পুনরুত্থান অস্বীকার ও বস্তুবাদী মৃত্যুভাবনা",
    core_en: "Terminal biological nihilism: denying resurrection and conservation of consciousness",
    meta_bn: "মানুষ যখন মৃত্যুর পর জবাবদিহিতাকে অস্বীকার করে, তখন সে নৈতিক দায়িত্ব এড়িয়ে নিজের স্বেচ্ছাচারী প্রবৃত্তির দাসত্বে মেতে ওঠে।",
    meta_en: "Nihilistic rationalization: assuming biological termination (al-Mawtatu al-Ula) is absolute allows agents to bypass ethical accountability.",
    lexicon: "مَوْتَتُنَا الْأُولَىٰ (mawtatuna l-ūlā): our first/singular death; بِمُنشَرِينَ (bimunsharīn): resurrected, brought back to life."
  },
  36: {
    bn: "অতএব তোমরা যদি তোমাদের দাবিতে সত্যবাদী হয়ে থাকো তবে আমাদের অতীত পূর্বপুরুষদেরকে জীবিত করে ফিরিয়ে নিয়ে এসো (ফা'তূ বি'আবা'ইনা ইন কুনতুম সাদিক্বীন - fa'tū bi-ābā'inā in kuntum ṣādiqīn)!'",
    en: "Bring back our deceased ancestors, then, if you are truthful in your claims!'",
    core_bn: "অবিশ্বাসীদের অসম্ভব ও হঠকারী দাবি",
    core_en: "Cynical demand for immediate local resurrection of ancestors",
    meta_bn: "ঐশী নিয়ম অনুযায়ী পরকাল নির্দিষ্ট সময়ের পর সমগ্র সৃষ্টিজগতের জন্য একযোগে সংঘটিত হবে; ব্যক্তিগত ইচ্ছায় কোনো পরীক্ষাগারের প্রদর্শন নয়।",
    meta_en: "Category error: demanding on-demand localized resurrection of ancestors confuses the deterministic global timeline of universal resurrection.",
    lexicon: "فَأْتُوا بِـَٔابَائِنَا: then bring our fathers/ancestors; صَادِقِينَ (ṣādiqīn): truthful."
  },
  37: {
    bn: "এরা কি শ্রেষ্ঠ নাকি তুব্বা'র পরাক্রমশালী জাতি ও তাদের পূর্ববর্তীরা অধিকতর শক্তিশালী ছিল (আহুম খাইরুন আম ক্বাওমু তুব্বা'ইও ওয়াল্লাযীনা মিন ক্বাবলিহিম - ahum khayrun am qawmu tubba'iw wal-ladhīna min qablihim)? আমরা তাদের সকলকেই বিনাশ করেছি; কারণ নিশ্চয় তারা ছিল চরম অপরাধী (আহলাকনাহুম ইন্নাহুম কানূ মুজরিমীন - ahlaknāhum innahum kānū mujrimīn)।",
    en: "Are they superior, or was the mighty civilization of Tubba and those before them? We utterly obliterated them; surely they were entrenched in systemic criminality.",
    core_bn: "অতীতের মহাশক্তিধর তুব্বা জাতির ধ্বংস ও শিক্ষা",
    core_en: "Historical vulnerability: catastrophic ruin of the advanced Tubba civilization",
    meta_bn: "প্রাচীন ইয়েমেনের শক্তিশালী তুব্বা সাম্রাজ্যের ধ্বংস প্রমাণ করে যে অপরাধ ও অবিচার অব্যাহত রাখলে কোনো সভ্যতাই টিকে থাকতে পারে না।",
    meta_en: "Comparative geopolitical collapse: historical powerhouses (Tubba) wielding vast resources suffered total annihilation upon moral bankruptcy.",
    lexicon: "قَوْمُ تُبَّعٍ (qawmu tubba'): the people of Tubba (ancient Himyarite empire); أَهْلَكْنَاهُمْ: We destroyed them; كَانُوا مُجْرِمِينَ: they were criminals."
  },
  38: {
    bn: "আর আমরা এই মহাজাগতিক স্তরসমূহ, পৃথিবী এবং এই উভয়ের মধ্যবর্তী কোনো কিছুই অনর্থক খেলাচ্ছলে সৃষ্টি করিনি (ওয়া মা খালাক্বনাস সামাওয়াতি ওয়াল আরদ়া ওয়া মা বায়নাহুমা লা'ইবীন - wa-mā khalaqnā s-samāwāti wal-arḍa wa-mā baynahumā lā'ibīn);",
    en: "And We did not engineer the celestial layers, the terrestrial earth, and all existing between them in purposeless sport or frivolous play;",
    core_bn: "মহাবিশ্বের সৃষ্টিতে পরম উদ্দেশ্যময়তা ও তাৎপর্য",
    core_en: "Cosmic teleology: universe engineered with profound purpose, devoid of randomness or play",
    meta_bn: "মহাবিশ্বের সুনিপুণ পদার্থবিজ্ঞান ও মহাজাগতিক ভারসাম্য প্রমাণ করে যে সৃষ্টির পেছনে এক সুনির্দিষ্ট নৈতিক ও অস্তিত্বের উদ্দেশ্য রয়েছে।",
    meta_en: "Universal teleology: cosmic constants, physical laws, and planetary ecosystems are calibrated with deliberate mathematical intent (not La'ibin).",
    lexicon: "مَا خَلَقْنَا (mā khalaqnā): We did not create; لَاعِبِينَ (lā'ibīn): in play, sport, frivolous diversion."
  },
  39: {
    bn: "আমরা এই উভয়কে কেবল অকাট্য সত্য ও পরম বিজ্ঞানসম্মত উদ্দেশ্যের ভিত্তিতেই সৃষ্টি করেছি (মা খালাক্বনাহুমা ইল্লা বিল হাক্ক - mā khalaqnāhumā illā bil-ḥaqq); কিন্তু তাদের অধিকাংশ মানুষই এই সত্য জানে না ও উপলব্ধি করে না (ওয়া লাকিন্না আকছারাহুম লা ইয়া'লামূন - wa-lākinna aktharahum lā ya'lamūn)।",
    en: "We engineered them both strictly in objective cosmic truth and profound scientific purpose; yet the vast majority of human beings do not possess empirical knowledge.",
    core_bn: "সত্যের ওপর প্রতিষ্ঠিত বিশ্বসৃষ্টি ও মানুষের অজ্ঞতা",
    core_en: "Cosmological genesis anchored in absolute truth and scientific purpose (Bil-Haqq)",
    meta_bn: "সৃষ্টিজগত কোনো দুর্ঘটনা নয়; তা পরম সত্য (আল-হক) এর ওপর প্রতিষ্ঠিত। এই বৈজ্ঞানিক সত্য অনুধাবন করতে গভীর গবেষণার প্রয়োজন।",
    meta_en: "Ontological grounding (Bil-Haqq): reality is fundamentally structured upon conservation of information and dynamic coherence; human ignorance stems from superficial observation.",
    lexicon: "إِلَّا بِالْحَقِّ (illā bil-ḥaqq): only in truth, justice, objective reality; أَكْثَرَهُمْ لَا يَعْلَمُونَ: most of them do not know."
  },
  40: {
    bn: "নিশ্চয় চূড়ান্ত ফয়সালা ও সত্য-মিথ্যা পৃথকীকরণের দিনটিই তাদের সকলের জন্য নির্ধারিত মুহূর্ত (ইন্না ইয়াওমাল ফাসলি মীক্বাতুহুম আজমা'ঈন - inna yawma l-faṣli mīqātuhum ajma'īn);",
    en: "Indeed, the Day of Final Demarcation and Sorting is the appointed convergence limit for all of them together—",
    core_bn: "চূড়ান্ত বিচার দিবস ও সত্য-মিথ্যার চূড়ান্ত পৃথকীকরণ",
    core_en: "Yawm al-Fasl: the appointed temporal singularity of universal sorting and demarcation",
    meta_bn: "এই দিনে ন্যায়ের সাথে অন্যায়ের, সত্যের সাথে মিথ্যার চিরতরে বিভাজন ঘটবে; সৃষ্টির পরম পরিণতি সুনির্দিষ্ট সময়ের জন্য নির্ধারিত।",
    meta_en: "Algorithmic sorting (Yawm al-Fasl): the universal timeline converges on a scheduled phase where entropic mixtures are definitively separated.",
    lexicon: "يَوْمَ الْفَصْلِ (yawma l-faṣl): the Day of Sorting/Demarcation/Decision; مِيقَاتُهُمْ أَجْمَعِينَ: their appointed gathering time all together."
  },
  41: {
    bn: "সেই দিনে কোনো মিত্র বা বন্ধু অপর বন্ধুর বিন্দুমাত্র কোনো উপকারে আসবে না (ইয়াওমা লা ইউগনী মাওলান 'আম মাওলান শাই'আ - yawma lā yughnī mawlan 'am mawlan shay'ā), আর না তাদের কোনো প্রকার সাহায্য করা হবে (ওয়া লা হুম ইউনসারূন - wa-lā hum yunṣarūn);",
    en: "The Day when an associate or protector will avail an associate nothing whatsoever, nor will they receive any external assistance;",
    core_bn: "ব্যক্তিগত জবাবদিহিতা ও সকল পক্ষপাতিত্বের অবসান",
    core_en: "Total breakdown of worldly alliances: zero proxy mitigation or external rescue",
    meta_bn: "পরকালে প্রতিটি মানুষ নিজের কর্মের মুখোমুখি হবে; রাজনৈতিক প্রভাব, পারিবারিক সম্পর্ক বা ধনসম্পদের কোনো সুপারিশ সেখানে চলবে না।",
    meta_en: "Zero systemic intermediation: sociopolitical patronage networks collapse entirely; consciousness faces raw deterministic audit in total isolation.",
    lexicon: "لَا يُغْنِي مَوْلًى عَن مَّوْلًى: an ally/patron cannot avail another ally at all; لَا هُمْ يُنصَرُونَ: nor will they be aided/rescued."
  },
  42: {
    bn: "তবে সেই ব্যক্তি ব্যতীত যাকে আল্লাহ অনুগ্রহ ও রহমত করবেন (ইল্লা মার রাহিমাল্লাহ - illā mar-raḥimallāh); নিশ্চয় তিনি মহাপরাক্রমশালী ও পরম দয়ালু (ইন্নাহূ হুওয়াল 'আযীযুর রাহীম - innahū huwa l-'azīzu r-raḥīm)।",
    en: "Except those upon whom Allah bestows His sovereign mercy; indeed, He alone is the Almighty Sovereign, the Source of all mercy.",
    core_bn: "ঐশী করুণার মুক্তি ও স্রষ্টার মহাশক্তি ও দয়া",
    core_en: "Divine mercy as singular salvation protocol backed by absolute sovereignty",
    meta_bn: "মহাজাগতিক বিচারের মুখোমুখি একমাত্র রক্ষাকবচ হলো স্রষ্টার অপার অনুকম্পা, যা তিনি সত্যনিষ্ঠ ও ন্যায়পরায়ণ বান্দাদের দান করবেন।",
    meta_en: "Sovereign exception: divine mercy (Rahmah) represents the singular non-linear parameter capable of overriding retributive physical consequence.",
    lexicon: "إِلَّا مَن رَّحِمَ اللَّهُ: except upon whom Allah has mercy; الْعَزِيزُ الرَّحِيمُ: the Almighty, the Constantly Merciful."
  },
  43: {
    bn: "নিশ্চয় সেই বিষাক্ত ও মারাত্মক যাক্কুম বৃক্ষ (ইন্না শাজারাতায যাক্কূম - inna shajarata z-zaqqūm),",
    en: "Indeed, the infernal, toxic botanical organism of Zaqqum,",
    core_bn: "জাহান্নামের বিষাক্ত যাক্কুম উদ্ভিদের বিবরণ",
    core_en: "Toxic bio-degradative flora: the botanical organism of Zaqqum",
    meta_bn: "জাহান্নামের তীব্র তাপে উৎপন্ন এই উদ্ভিদ কোনো পুষ্টি দেবে না, বরং পাপীদের জন্য চরম শারীরিক যন্ত্রণার কারণ হবে।",
    meta_en: "Entropic biochemistry: Zaqqum represents an extreme bio-toxic organism thriving within hyper-thermal environments.",
    lexicon: "شَجَرَتَ الزَّقُّومِ (shajarata z-zaqqūm): the tree of Zaqqum, bitter and toxic flora."
  },
  44: {
    bn: "তা হবে মহাপাপী ও চরম অপরাধীদের খাদ্য (তা'আমুল আছীম - ṭa'āmu l-athīm);",
    en: "Shall be the nourishment forced upon the chronic transgressor and criminal;",
    core_bn: "অপরাধীদের জন্য বরাদ্দকৃত যন্ত্রণাদায়ক পুষ্টিহীন খাদ্য",
    core_en: "Dietary retribution engineered for chronic ethical violators",
    meta_bn: "যারা দুনিয়ায় অন্যায্য ভোগবিলাস ও জুলুমে অভ্যস্ত ছিল, আখিরাতে তাদের খাদ্য হবে অত্যন্ত বিষাক্ত ও অবমাননাকর।",
    meta_en: "Nutritional penalty: forced metabolic intake of degradative matter matching the sinner's chronic ethical toxicity (Athim).",
    lexicon: "طَعَامُ الْأَثِيمِ (ṭa'āmu l-athīm): food of the habitual/hardened sinner."
  },
  45: {
    bn: "গলিত ধাতুর তরল লাভার মতো (কালমুহলি - kal-muhl), যা তাদের পেটের অভ্যন্তরে তীব্রভাবে ফুটতে থাকবে (য়াগলী ফিল বুতূন - yaghlī fil-buṭūn),",
    en: "Viscous like boiling molten metal, erupting violently within the abdominal viscera,",
    core_bn: "গলিত ধাতুর মতো পেটের অভ্যন্তরে স্ফুটন",
    core_en: "Internal thermodynamic agitation: molten visceral boiling",
    meta_bn: "উত্তপ্ত তরল ধাতুর মতো তীব্র দাহ্য পদার্থ শরীরের ভেতরে রাসায়নিক ও তাপীয় প্রক্রিয়ায় প্রচণ্ড প্রতিক্রিয়া সৃষ্টি করবে।",
    meta_en: "Viscous thermodynamic burn: high thermal conductivity of molten metallic compounds (al-Muhl) inducing excruciating abdominal phase reactions.",
    lexicon: "كَالْمُهْلِ (kal-muhl): like molten metal/dregs/lava; يَغْلِي فِي الْبُطُونِ: boils violently in the bellies."
  },
  46: {
    bn: "যেমন তীব্র উত্তপ্ত ফুটন্ত পানি প্রচণ্ড তাপে বুদবুদ তুলে ফুটে ওঠে (কাগালয়িল হামীম - kagalyi l-ḥamīm)!",
    en: "Like the chaotic boiling of scalding, superheated liquid!",
    core_bn: "ফুটন্ত পানির তীব্র তাপীয় স্ফুটন",
    core_en: "Superheated hydrothermal turbulence and kinetic phase agitation",
    meta_bn: "ফুটন্ত তরল পদার্থের বুদবুদ এবং তীব্র তাপমাত্রার মতো পাপীদের অন্তর্দাহের চিত্র তুলে ধরা হয়েছে।",
    meta_en: "Hydrothermal agitation: superheated fluid kinetics under hyperbaric thermal constraints (al-Hamim).",
    lexicon: "كَغَلْيِ الْحَمِيمِ (kagalyi l-ḥamīm): like the boiling of boiling/scalding water."
  },
  47: {
    bn: "নির্দেশ দেওয়া হবে: 'তাকে পাকড়াও করো এবং টেনেহিঁচড়ে নিয়ে যাও (খুযূহু ফা'তিলূহু - khudhūhu fa'tilūhu) জাহান্নামের জ্বলন্ত অগ্নিকুণ্ডের একেবারে কেন্দ্রস্থলে (ইলা সাওয়া'ইল জাহীম - ilā sawā'i l-jaḥīm);'",
    en: "It will be commanded: 'Seize him and drag him violently into the absolute epicenter of the blaze of the Thermal Retributive Zone (Jahim);'",
    core_bn: "জাহান্নামের কেন্দ্রস্থলে অপরাধীকে টেনে নিয়ে যাওয়ার নির্দেশ",
    core_en: "Forcible kinetic transfer into the epicenter of the hyper-thermal retributive zone",
    meta_bn: "দাম্ভিক অপরাধীদের অহংকার চূর্ণ করে তাদেরকে অপমানজনকভাবে আগুনের গভীরে নিক্ষেপ করা হবে।",
    meta_en: "Kinetic subjection: coercive physical transport ('Atala) directly into the core thermal vortex (Sawa' al-Jahim) destroys all arrogant posturing.",
    lexicon: "خُذُوهُ فَاعْتِلُوهُ: seize him and drag him forcibly; سَوَاءِ الْجَحِيمِ: the midpoint/epicenter of the blazing fire."
  },
  48: {
    bn: "'অতঃপর তার মাথার ওপর ঢেলে দাও ফুটন্ত অতি-উত্তপ্ত পানির মহাযন্ত্রণা (ছুম্মা সুব্বূ ফাওক্বা রা'সিহী মিন 'আযাবিল হামীম - thumma ṣubbū fawqa ra'sihī min 'adhābi l-ḥamīm)!'",
    en: "'Then pour over his head the agonizing consequence of scalding, superheated fluid!'",
    core_bn: "মাথার ওপর ফুটন্ত তরল ঢালার তীব্র শারীরিক শাস্তি",
    core_en: "Thermal downpour: cascading superheated fluid inflicting cranial devastation",
    meta_bn: "মাথা যা ছিল মানুষের অহংকার ও দাম্ভিকতার প্রতীক, তার ওপরই উত্তপ্ত তরল ঢেলে মানুষের অহংবোধকে চিরতরে নিশ্চিহ্ন করা হবে।",
    meta_en: "Cranial thermal shock: the application of superheated fluid onto the cephalic region systematically punishes the anatomical nexus of cognitive arrogance.",
    lexicon: "صُبُّوا (ṣubbū): pour down; فَوْقَ رَأْسِهِ: over his head; مِنْ عَذَابِ الْحَمِيمِ: from the torment of boiling water."
  },
  49: {
    bn: "তাকে বিদ্রূপ করে বলা হবে: 'স্বাদ গ্রহণ করো! তুমি তো দুনিয়ায় নিজেকে মহা পরাক্রমশালী ও সম্মানিত গণ্য করতে (যুক ইন্নাকা আনতাল 'আযীযুল কারীম - dhuq innaka anta l-'azīzu l-karīm)!'",
    en: "It will be declared in scathing irony: 'Taste this! You were indeed the mighty, the noble personage!'",
    core_bn: "অপরাধীর কৃত্রিম ক্ষমতার অবসান ও কঠোর বিদ্রূপ",
    core_en: "Scathing psychological irony unmasking the illusion of earthly elitism",
    meta_bn: "ক্ষমতা ও আভিজাত্যের মোহে যারা দুনিয়ায় অসহায় মানুষের ওপর অত্যাচার করেছিল, তাদের অহংকারকে এই তিরস্কারের মাধ্যমে ধুলায় মিশিয়ে দেওয়া হবে।",
    meta_en: "Psychological inversion: exposing the complete vanity of worldly power ('Aziz, Karim) through devastating experiential reality.",
    lexicon: "ذُقْ (dhuq): taste, experience; الْعَزِيزُ الْكَرِيمُ: the mighty, the noble (used in severe irony)."
  },
  50: {
    bn: "বলা হবে: 'নিশ্চয় এ-ই তো সেই বাস্তবতা যা নিয়ে তোমরা দুনিয়ায় অহেতুক সন্দেহ ও বিতর্ক করতে (ইন্না হাযা মা কুনতুম বিহী তামতারূন - inna hādhā mā kuntum bihī tamtarūn)!'",
    en: "'Indeed, this is precisely that objective reality concerning which you were persistently skeptical and disputing!'",
    core_bn: "সন্দেহের অবসান ও অকাট্য বাস্তবতার চাক্ষুষ রূপ",
    core_en: "Vindication of prophecy: empirical manifestation dispelling subjective skepticism",
    meta_bn: "যে পরকাল ও শাস্তিকে মানুষ অবাস্তব গল্প বা যুক্তিহীন মনে করত, সেদিন তা চাক্ষুষ ও শারীরিক সত্য হিসেবে তাদের সামনে উপস্থিত হবে।",
    meta_en: "Epistemic resolution: observable thermodynamic reality conclusively refutes theoretical skepticism (Tamtarun).",
    lexicon: "مَا كُنتُم بِهِ تَمْتَرُونَ: that which you used to dispute/doubt."
  },
  51: {
    bn: "নিশ্চয় সচেতন ও সংযমী মুত্তাকিরা অবস্থান করবে এক পরম নিরাপদ ও সুরক্ষিত আবাসে (ইন্নাল মুত্তাক্বীনা ফী মাক্বামিন আমীন - inna l-muttaqīna fī maqāmin amīn);",
    en: "Indeed, the firewall-protected, conscientiously disciplined entities (Al-Muttaqin) shall abide in an utterly secure, fortified sanctuary;",
    core_bn: "মুত্তাকিদের জন্য পরম নিরাপদ ও সুরক্ষিত স্থান",
    core_en: "Protected ontological sanctuary (Maqamin Amin) for firewall-protected entities",
    meta_bn: "মুত্তাকিদের আবাস হবে এমন এক স্থান যেখানে কোনো ভয়, বিপদ, মৃত্যু বা নিরাপত্তাহীনতা কখনোই স্পর্শ করতে পারবে না।",
    meta_en: "Absolute systemic security: Maqamin Amin provides an invariant sanctuary shielded against all thermodynamic degradation and entropy.",
    lexicon: "إِنَّ الْمُتَّقِينَ: indeed, the firewall-protected/righteous; فِي مَقَامٍ أَمِينٍ (fī maqāmin amīn): in a secure, serene, tranquil station."
  },
  52: {
    bn: "অনন্ত শ্যামলিমাময় উদ্যানমালা এবং সুবিশাল প্রবহমান ঝর্ণাধারার মাঝে (ফী জান্নাতিও ওয়া 'উয়ূন - fī jannātiw wa-'uyūn);",
    en: "Amidst boundless lush botanical reserves and flowing freshwater aquifers;",
    core_bn: "শ্যামল উদ্যান ও প্রবহমান ঝর্ণাধারা",
    core_en: "Lush botanical ecosystems and hydro-geological springs",
    meta_bn: "জান্নাতের প্রাকৃতিক সৌন্দর্য মানুষের মনস্তাত্ত্বিক প্রশান্তি এবং জীবনের পরম সজীবতার প্রকাশ।",
    meta_en: "Ecosystemic perfection: serene hydro-botanical biospheres optimized for perceptual tranquility.",
    lexicon: "جَنَّاتٍ وَعُيُونٍ: gardens and springs/aquifers."
  },
  53: {
    bn: "তারা পরিধান করবে মিহি রেশম ও ঘন কারুকার্যখচিত জমকালো পোশাক (সুন্দুসিও ওয়া ইস্তাবরাক্ব - sundusiw wa-istabraq), এবং বসবে মুখোমুখি সৌহার্দ্যপূর্ণ সম্মিলনে (মুতাক্বাবিলীন - mutaqābilīn)।",
    en: "Attired in robes of fine woven silk and rich brocade, seated face-to-face in mutual harmony and honor.",
    core_bn: "উন্নত রেশমি পোশাক ও সৌহার্দ্যপূর্ণ সামনাসামনি সম্মিলন",
    core_en: "Exquisite apparel and harmonious face-to-face egalitarian socialization",
    meta_bn: "জান্নাতে মানুষের সামাজিক মিথস্ক্রিয়া হবে কোনো অহংকার বা কৃত্রিমতা ছাড়া—একে অপরের প্রতি সম্পূর্ণ আন্তরিক ও সৌহার্দ্যপূর্ণ।",
    meta_en: "Optimal sociological interaction: symmetric face-to-face seating (Mutaqabilin) signifies absolute egalitarian resonance and mutual transparency.",
    lexicon: "سُندُسٍ وَإِسْتَبْرَقٍ (sundusin wa-istabraq): fine silk and thick heavy brocade; مُّتَقَابِلِينَ (mutaqābilīn): facing each other in fellowship."
  },
  54: {
    bn: "এমনই হবে তাদের মর্যাদা! আর আমরা তাদেরকে সঙ্গিনী হিসেবে মিলিয়ে দেব উজ্জ্বল, ডাগর ও সুন্দর চোখবিশিষ্ট পুতপবিত্র সহচরীদের (হুউরিন 'ঈন - ḥūrin 'īn)।",
    en: "Thus shall it be! And We shall unite them in companionship with radiant, wide-eyed pure counterparts of immaculate beauty.",
    core_bn: "জান্নাতবাসীদের পুতপবিত্র ও উজ্জ্বল সহচরীর সঙ্গ",
    core_en: "Sublime companionship: unified pairing with radiant, wide-eyed celestial consorts",
    meta_bn: "জান্নাতের সঙ্গীরা হবে নিখুঁত নির্মলতা, প্রজ্ঞা ও মানসিক সৌন্দর্যে অনন্য, যা আত্মিক ভালোবাসাকে পূর্ণতা দান করবে।",
    meta_en: "Harmonic relational complementarity: pairing with pristine companions (Hurin 'In) delivers the pinnacle of intellectual, emotional, and sensory fulfillment.",
    lexicon: "زَوَّجْنَاهُم (zawwajnāhum): We paired/united them; بِحُورٍ عِينٍ (bi-ḥūrin 'īn): with companions of lustrous, large radiant eyes."
  },
  55: {
    bn: "সেখানে তারা পরম শান্তি, প্রশান্তি ও নিরাপত্তার সাথে সকল প্রকার সুস্বাদু ফলমূল পরিবেশনের আহ্বান জানাবে (ইয়াদ'ঊনা ফীহা বিকুল্লি ফাকিহাতিন আমিনীন - yad'ūna fīhā bikulli fākihatin āminīn)।",
    en: "They will call therein for every variety of wholesome fruit in absolute security and serenity.",
    core_bn: "সকল প্রকার খাদ্যের অফুরন্ত প্রাপ্যতা ও পরম নিরাপত্তা",
    core_en: "Total security of demand: on-demand access to diverse nourishment in absolute peace",
    meta_bn: "জান্নাতের কোনো কিছু ফুরিয়ে যাওয়ার বা কোনো ক্ষতি হওয়ার কোনো ভয় থাকবে না; প্রতিটি ইচ্ছা তাৎক্ষণিকভাবে বাস্তবায়িত হবে।",
    meta_en: "Frictionless resource access: the consumption matrix operates under zero scarcity constraints in absolute ontological security (Aminin).",
    lexicon: "يَدْعُونَ (yad'ūn): they call for, request; كُلِّ فَاكِهَةٍ: every fruit/variety; ءَامِنِينَ (āminīn): completely safe, secure."
  },
  56: {
    bn: "তারা সেখানে পার্থিব জীবনের সেই প্রথম মৃত্যু ছাড়া আর কখনোই মৃত্যুর স্বাদ গ্রহণ করবে না (লা ইয়াযূক্বূনা ফীহাল মাওতা ইল্লাল মাওতাতাল ঊলা - lā yadhūqūna fīha l-mawta illā l-mawtata l-ūlā), এবং তিনি তাদেরকে জাহান্নামের অগ্নির মহা শাস্তি থেকে সম্পূর্ণ রক্ষা করেছেন (ওয়া ওয়াক্বাহুম 'আযাবাল জাহীম - wa-waqāhum 'adhāba l-jaḥīm);",
    en: "They shall not taste physical death therein except that first initial mortality; and He will have shielded them from the torment of the blazing fire;",
    core_bn: "মৃত্যুর অবসান, অনন্ত অমরত্ব এবং জাহান্নাম থেকে পূর্ণ মুক্তি",
    core_en: "Eradication of biological death: eternal conservation of consciousness shielded from entropy",
    meta_bn: "মৃত্যুহীন অনন্ত জীবনই মানুষের পরম আকাঙ্ক্ষা; জান্নাতে বার্ধক্য বা বিলুপ্তির কোনো অস্তিত্ব থাকবে না।",
    meta_en: "Terminal cessation of biological entropy: after the singular terrestrial transition (al-Mawtatu al-Ula), consciousness enters perpetual phase conservation.",
    lexicon: "لَا يَذُوقُونَ فِيهَا الْمَوْتَ: they taste not death therein; إِلَّا الْمَوْتَةَ الْأُولَىٰ: except the initial death; وَوَقَاهُمْ: and He preserved/shielded them."
  },
  57: {
    bn: "এ সবই আপনার প্রতিপালকের এক অপার অনুগ্রহ ও দানস্বরূপ (ফাদ়লাম মির রাব্বিক - faḍlam mir-rabbik); এটাই তো সেই মহাসাফল্য (যালিকা হুয়াল ফাওযুল 'আজ়ীম - dhālika huwa l-fawzu l-'aẓīm)।",
    en: "As an abundant grace and bounty proceeding from your Sustainer; that is indeed the supreme, ultimate triumph!",
    core_bn: "ঐশী অনুগ্রহ ও পরম মহাসাফল্য",
    core_en: "The supreme existential triumph (al-Fawz al-Azim) bestowed by divine grace",
    meta_bn: "মানুষের সমস্ত সাধনা ও পরিশ্রমের সার্থকতা অর্জিত হয় জান্নাতের চিরস্থায়ী মুক্তির মাধ্যমে; এটাই মানব অস্তিত্বের সর্বোচ্চ প্রাপ্তি।",
    meta_en: "Ultimate optimization vector: al-Fawz al-Azim represents the realization of total systemic potential under divine benevolent sponsorship.",
    lexicon: "فَضْلًا مِّن رَّبِّكَ (faḍlam mir-rabbik): as grace/bounty from your Sustainer; الْفَوْزُ الْعَظِيمُ (al-fawzu l-'aẓīm): the supreme, monumental triumph."
  },
  58: {
    bn: "কাজেই আমরা আপনার ভাষায় এই কুরআনকে অত্যন্ত সহজ ও প্রাঞ্জল করে দিয়েছি (ফাইন্নামা ইয়াস্সারনাহু বিলিসানিকা - fa-innamā yassarnāhu bi-lisānika), যাতে তারা গভীর অনুধাবনের মাধ্যমে উপদেশ গ্রহণ করতে পারে (লা'আল্লাহুম ইয়াতাযাক্কারূন - la'allahum yatadhakkarūn)।",
    en: "And We have rendered this Qur'an lucid and accessible in your articulate language so that they might contemplate deeply and take admonition.",
    core_bn: "কুরআনের ভাষার প্রাঞ্জলতা ও বোধগম্যতা",
    core_en: "Linguistic optimization of divine text for deep cognitive accessibility and contemplation",
    meta_bn: "কুরআন জটিল দর্শনের দুর্বোধ্য কোনো বই নয়; এটি মানুষের বোধগম্য ভাষায় সহজ করে উপস্থাপিত যাতে যে কেউ সত্য উপলব্ধি করতে পারে।",
    meta_en: "Cognitive ergonomics: linguistic simplification (Yassarnahu) optimizes cognitive bandwidth for truth extraction and moral integration.",
    lexicon: "يَسَّرْنَاهُ (yassarnāhu): We made it easy, accessible; بِلِسَانِكَ (bi-lisānika): in your language; يَتَذَكَّرُونَ (yatadhakkarūn): they may remember/take heed."
  },
  59: {
    bn: "অতএব আপনি ধৈর্যসহকারে অপেক্ষা করুন (ফারতাক্বিব - fartaqib); নিশ্চয় তারাও প্রতীক্ষা করছে (ইন্নাহুম মুরতাক্বিবূন - innahum murtaqibūn)।",
    en: "Therefore watch vigilantly with patience; indeed, they too are watching and anticipating.",
    core_bn: "ধৈর্যশীল সতর্কতা ও ঐতিহাসিক পরিণতির প্রতীক্ষা",
    core_en: "Strategic surveillance and vigilant anticipation of the unfolding cosmic deterministic balance",
    meta_bn: "সত্যের জয় এবং মিথ্যার পরাভব সময়ের ব্যাপার; মুমিনকে অবিচল থেকে পরম ফলাফলের জন্য ধৈর্যশীল হতে হয়।",
    meta_en: "Vigilant timeline monitoring: patient observation (Fartaqib) while cosmic deterministic laws advance toward immutable historical settlement.",
    lexicon: "فَارْتَقِبْ (fartaqib): so watch, wait vigilantly; مُّرْتَقِبُونَ (murtaqibūn): they are also watching/waiting."
  }
};

let count = 0;
for (const [ayahNumStr, u] of Object.entries(updates)) {
  const aNum = parseInt(ayahNumStr, 10);
  const ayah = surah.ayahs.find(a => a.ayah === aNum);
  if (ayah) {
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    ayah.core_meaning_bn = u.core_bn;
    ayah.core_meaning_en = u.core_en;
    ayah.meta_bn = u.meta_bn;
    ayah.meta_en = u.meta_en;
    ayah.lexicon_modern_notes = u.lexicon;
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

// Clean any bracket remnants across all ayahs in Surah 44
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 44 (Part 2).`);
